import {
  HealthState,
  NetAppClusterDiscovery,
  NetAppDisk,
  NetAppNode,
  NetAppOntapCardConfig,
  NetAppShelf,
} from "../types";
import { embeddedShelfModule, EnclosureKind, findHardwareSpec, HardwareSpec } from "./specs";

/**
 * How the enclosure model was established:
 * - `reported`: ONTAP reported a model that matches the verified registry
 * - `configured`: the model comes from the card configuration
 * - `unidentified`: no model, or a model without a verified hardware definition
 */
export type Identification = "reported" | "configured" | "unidentified";

export type EvidenceCode =
  | "model-reported"
  | "model-configured"
  | "model-not-in-registry"
  | "model-not-reported"
  | "ha-pair-reported"
  | "ha-pair-inferred"
  | "ha-pairing-not-reported"
  | "internal-shelf-reported"
  | "internal-shelf-configured"
  | "internal-shelf-documented"
  | "internal-shelf-unknown"
  | "shelf-reported"
  | "shelf-from-disk-names"
  | "bays-out-of-range"
  | "controller-slots-not-reported";

export interface Evidence {
  code: EvidenceCode;
  params?: Record<string, string | number>;
}

export interface InventoryBay {
  bay: number;
  occupancy: "occupied" | "empty" | "unknown";
  disk?: NetAppDisk;
}

export interface InventoryEnclosure {
  id: string;
  kind: EnclosureKind;
  spec: HardwareSpec | null;
  identification: Identification;
  /** Model string reported by ONTAP or configured, even if not in the registry. */
  model?: string;
  nodes: NetAppNode[];
  /** `stack.shelf` IDs whose disks are installed in this enclosure. */
  shelfIds: string[];
  shelf?: NetAppShelf;
  rackUnits: number;
  rackUnitsVerified: boolean;
  bays: InventoryBay[];
  /** False when bay numbers come only from reported disks (model bay count unknown). */
  baysFromSpec: boolean;
  /** True only when this enclosure's bay occupancy is fully accounted for. */
  diskMappingKnown: boolean;
  /** Records with conflicting locations or bays outside the model's range. */
  unmappedDisks: NetAppDisk[];
  /** Health of the enclosure hardware itself (nodes, controller telemetry, shelf state). */
  hardwareHealth: HealthState;
  /** Worst known state of the hardware and the installed disks. */
  health: HealthState;
  evidence: Evidence[];
}

export interface HardwareInventory {
  enclosures: InventoryEnclosure[];
  unassignedInternalShelves: string[];
  /** Disks whose physical enclosure cannot be determined. */
  unplacedDisks: NetAppDisk[];
  diskInventoryReported: boolean;
}

const HEALTH_RANK: Record<HealthState, number> = { unknown: -1, healthy: 0, degraded: 1, error: 2 };

export function worstHealth(states: HealthState[]): HealthState {
  return states.reduce<HealthState>((worst, state) => (HEALTH_RANK[state] > HEALTH_RANK[worst] ? state : worst), "unknown");
}

function controllerTelemetryHealth(node: NetAppNode): HealthState[] {
  const controller = node.controller;
  if (!controller) return [];
  const states: HealthState[] = [];
  const temperature = controller.over_temperature?.toLowerCase();
  if (temperature === "over") states.push("error");
  if (temperature === "normal") states.push("healthy");
  if (controller.failed_fan_count !== undefined) states.push(controller.failed_fan_count > 0 ? "degraded" : "healthy");
  if (controller.failed_power_supply_count !== undefined) states.push(controller.failed_power_supply_count > 0 ? "degraded" : "healthy");
  return states;
}

export function diskHealth(disk: NetAppDisk): HealthState {
  switch (disk.state) {
    case "present":
    case "spare":
    case "transitional":
      return "healthy";
    case "degraded":
      return "degraded";
    case "broken":
      return "error";
    default:
      return "unknown";
  }
}

function enclosureDiskHealth(disks: NetAppDisk[]): HealthState {
  const worst = worstHealth(disks.map(diskHealth));
  // A disk fault degrades the enclosure, but a working disk cannot establish shelf health.
  return worst === "error" || worst === "degraded" ? "degraded" : "unknown";
}

function groupNodes(nodes: NetAppNode[]): { nodes: NetAppNode[]; evidence: Evidence[] }[] {
  const byName = new Map(nodes.map((node) => [node.name.toLowerCase(), node]));
  const parent = new Map<NetAppNode, NetAppNode>(nodes.map((node) => [node, node]));
  const root = (node: NetAppNode): NetAppNode => {
    let current = node;
    while (parent.get(current) !== current) current = parent.get(current)!;
    return current;
  };
  nodes.forEach((node) => {
    node.ha_partner_names?.forEach((partnerName) => {
      const partner = byName.get(partnerName.toLowerCase());
      if (partner) parent.set(root(partner), root(node));
    });
  });

  const groups = new Map<NetAppNode, NetAppNode[]>();
  nodes.forEach((node) => {
    const key = root(node);
    groups.set(key, [...(groups.get(key) || []), node]);
  });

  const result: { nodes: NetAppNode[]; evidence: Evidence[] }[] = [];
  const noHaData = nodes.every((node) => !node.ha_partner_names?.length && node.ha_enabled !== false);
  const singleSpec = nodes.length === 2 ? findHardwareSpec(nodes[0].model) : null;
  if (
    noHaData &&
    singleSpec?.controllers?.haPairInChassis &&
    singleSpec.controllers.count === 2 &&
    findHardwareSpec(nodes[1].model) === singleSpec
  ) {
    return [{ nodes: [...nodes], evidence: [{ code: "ha-pair-inferred", params: { nodes: nodes.map((node) => node.name).join(", ") } }] }];
  }

  groups.forEach((members) => {
    const spec = findHardwareSpec(members[0].model);
    const sameModel = members.every((member) => findHardwareSpec(member.model) === spec);
    if (members.length > 1 && spec?.controllers?.haPairInChassis && sameModel && members.length <= spec.controllers.count) {
      result.push({ nodes: members, evidence: [{ code: "ha-pair-reported", params: { nodes: members.map((node) => node.name).join(", ") } }] });
      return;
    }
    members.forEach((member) => {
      result.push({
        nodes: [member],
        evidence: member.ha_partner_names?.length ? [] : [{ code: "ha-pairing-not-reported" }],
      });
    });
  });
  return result;
}

function shelfNumber(shelfId: string): string {
  const parts = shelfId.split(".");
  return parts[parts.length - 1];
}

interface ShelfGroup {
  id: string;
  reportedShelfNumber?: string;
  reportedIdentifiers: Set<string>;
  disks: NetAppDisk[];
  record?: NetAppShelf;
  internal?: boolean;
}

function shelfGroupNumber(shelf: ShelfGroup): string {
  return shelf.reportedShelfNumber ?? shelfNumber(shelf.id);
}

function groupShelves(disks: NetAppDisk[], shelves: NetAppShelf[]): ShelfGroup[] {
  const groups = new Map<string, ShelfGroup>();
  const group = (id: string): ShelfGroup => {
    if (!groups.has(id)) groups.set(id, { id, reportedIdentifiers: new Set(), disks: [] });
    return groups.get(id)!;
  };
  const uidGroups = new Map<string, ShelfGroup>();
  const reusableMatch = (match: ShelfGroup, record: NetAppShelf): boolean =>
    !record.uid || !match.record?.uid || match.record.uid === record.uid;
  disks.forEach((disk) => {
    if (disk.location) group(disk.location.shelf).disks.push(disk);
  });
  // A numeric shelf ID is only unique within an HA pair. Prefer UID and stack-qualified names.
  const diskGroups = [...groups.values()];
  shelves.forEach((record) => {
    const name = record.name?.includes(".") ? record.name : record.id;
    const reportedShelfNumber = shelfNumber(name);
    const uidMatch = record.uid && diskGroups.find((item) => item.disks.some((disk) => disk.location?.shelf_uid === record.uid));
    const candidates = name.includes(".") ? [] : diskGroups.filter((item) => shelfGroupNumber(item) === name);
    let match: ShelfGroup | undefined;
    if (record.uid) match = uidGroups.get(record.uid);
    if (uidMatch && reusableMatch(uidMatch, record)) match = uidMatch;
    if (!match) {
      const namedMatch = name.includes(".") ? groups.get(name) : undefined;
      if (namedMatch && reusableMatch(namedMatch, record)) match = namedMatch;
    }
    if (!match && candidates.length === 1 && reusableMatch(candidates[0], record)) match = candidates[0];
    if (!match) {
      const baseKey = name.includes(".") ? name : record.id;
      if (record.uid) {
        match = uidGroups.get(record.uid);
        if (!match) {
          let key = baseKey;
          if (groups.has(key) && groups.get(key)?.record?.uid !== record.uid) {
            key = `${baseKey}:${record.uid}`;
            let suffix = 2;
            while (groups.has(key)) key = `${baseKey}:${record.uid}:${suffix++}`;
          }
          match = group(key);
        }
      } else {
        match = candidates.length === 1 ? candidates[0] : group(baseKey);
      }
    }
    if (record.uid) uidGroups.set(record.uid, match);
    match.reportedShelfNumber = reportedShelfNumber;
    match.reportedIdentifiers.add(record.id);
    if (record.name) match.reportedIdentifiers.add(record.name);
    match.record = record;
    match.internal = record.internal ?? embeddedShelfModule(record.module_type);
  });
  return [...groups.values()];
}

function buildBays(spec: HardwareSpec | null, shelf?: ShelfGroup) {
  const record = shelf?.record;
  const disks = shelf?.disks ?? [];
  const slots = new Map<number, InventoryBay>();
  const baysFromSpec = Boolean(spec?.bays.count);
  let reportedBayOutOfRange = 0;
  const first = spec?.bays.grid?.firstBay ?? 0;
  for (let index = 0; index < (spec?.bays.count ?? 0); index += 1) {
    slots.set(first + index, { bay: first + index, occupancy: "unknown" });
  }
  const slotFor = (bay: number) => {
    if (!baysFromSpec && !slots.has(bay)) slots.set(bay, { bay, occupancy: "unknown" });
    return slots.get(bay);
  };
  record?.bays?.forEach(({ id, has_disk }) => {
    const slot = slotFor(id);
    if (baysFromSpec && !slots.has(id)) reportedBayOutOfRange += 1;
    if (slot && has_disk !== undefined) slot.occupancy = has_disk ? "occupied" : "empty";
  });
  const unmappedDisks: NetAppDisk[] = [];
  const conflicts = new Set<number>();
  disks.forEach((disk) => {
    const bay = disk.location!.bay;
    const slot = slotFor(bay);
    if (!slot || conflicts.has(bay)) {
      unmappedDisks.push(disk);
    } else if (slot.disk || slot.occupancy === "empty") {
      if (slot.disk) unmappedDisks.push(slot.disk);
      unmappedDisks.push(disk);
      conflicts.add(bay);
      slot.disk = undefined;
      slot.occupancy = "unknown";
    } else {
      slot.disk = disk;
      slot.occupancy = "occupied";
    }
  });
  const bays = [...slots.values()].sort((a, b) => a.bay - b.bay);
  const occupied = bays.filter((bay) => bay.occupancy === "occupied").length;
  // Only a complete, consistent count for this shelf can turn missing records into empty slots.
  const rejectedOccupied = record?.bays?.some(({ id, has_disk }) => has_disk && !slots.has(id)) ?? false;
  const countMatches = record?.disk_count === occupied && !unmappedDisks.length && !rejectedOccupied;
  if (countMatches) {
    bays.forEach((bay) => {
      if (bay.occupancy === "unknown") bay.occupancy = "empty";
    });
  }
  const diskMappingKnown = countMatches || (baysFromSpec && !unmappedDisks.length && !rejectedOccupied &&
    record?.disk_count === undefined && bays.every((bay) => bay.occupancy !== "unknown"));
  return { bays, baysFromSpec, diskMappingKnown, unmappedDisks, reportedBayOutOfRange };
}

/** Placeholder heights for unidentified enclosures. Rendered as unverified. */
const UNIDENTIFIED_RACK_UNITS: Record<EnclosureKind, number> = { "controller-chassis": 2, "disk-shelf": 2 };

function configuredInternalShelves(config: NetAppOntapCardConfig): string[] {
  const value = config.internal_shelf as unknown;
  if (typeof value === "string" && value.trim()) return value.split(",").map((item) => item.trim()).filter(Boolean);
  if (Array.isArray(value)) return value.filter((item): item is string => typeof item === "string" && item.trim() !== "");
  return [];
}

export function buildInventory(discovery: NetAppClusterDiscovery, config: NetAppOntapCardConfig): HardwareInventory {
  const disks = discovery.disks;
  const shelves = groupShelves(disks, discovery.shelves ?? []);
  const diskInventoryReported = disks.length > 0;
  const controllers = groupNodes(discovery.nodes);
  const claimedShelves = new Set<string>();
  const unassignedInternalShelves: string[] = [];
  const unplacedDisks = disks.filter((disk) => !disk.location);
  const enclosures: InventoryEnclosure[] = [];
  const configuredInternal = configuredInternalShelves(config);
  const unresolvedInternalShelves = new Set<string>();

  controllers.forEach(({ nodes, evidence }) => {
    const reportedModel = nodes.find((node) => node.model && node.model !== "Unknown model")?.model;
    const registrySpec = findHardwareSpec(reportedModel);
    const spec = registrySpec?.kind === "controller-chassis" ? registrySpec : null;
    const nodeNames = new Set(nodes.map((node) => node.name.toLowerCase()));
    const enclosureEvidence: Evidence[] = [
      spec
        ? { code: "model-reported", params: { model: reportedModel! } }
        : reportedModel
          ? { code: "model-not-in-registry", params: { model: reportedModel } }
          : { code: "model-not-reported" },
      ...evidence,
    ];

    const candidates = shelves.filter((shelf) => {
      if (shelf.internal === false || claimedShelves.has(shelf.id)) return false;
      if (controllers.length === 1) return true;
      const owners = shelf.disks.map((disk) => disk.home_node_name || disk.node_name).filter((name) => name !== undefined);
      return owners.length > 0 && owners.every((owner) => nodeNames.has(owner.toLowerCase()));
    });
    let matches = candidates.filter((shelf) => shelf.internal === true);
    let code: EvidenceCode = "internal-shelf-reported";
    if (!matches.length && configuredInternal.length) {
      matches = candidates.filter((shelf) =>
        configuredInternal.some((identifier) => shelf.id === identifier || shelf.reportedIdentifiers.has(identifier)),
      );
      code = "internal-shelf-configured";
      if (!matches.length && spec?.internalShelfNumber !== undefined) {
        matches = candidates.filter((shelf) => shelfGroupNumber(shelf) === spec.internalShelfNumber);
        code = "internal-shelf-documented";
      }
    } else if (!matches.length && spec?.internalShelfNumber !== undefined) {
      matches = candidates.filter((shelf) => shelfGroupNumber(shelf) === spec.internalShelfNumber);
      code = "internal-shelf-documented";
    }
    if (matches.length > 1) {
      matches.forEach((match) => unresolvedInternalShelves.add(match.id));
    }
    const internal = matches.length === 1 ? matches[0] : undefined;
    if (internal) {
      claimedShelves.add(internal.id);
      enclosureEvidence.push({ code, params: { shelf: internal.id } });
    } else if (spec?.bays.count && diskInventoryReported) {
      enclosureEvidence.push({ code: "internal-shelf-unknown" });
    }
    if (spec?.controllers) enclosureEvidence.push({ code: "controller-slots-not-reported" });

    const population = buildBays(spec, internal);
    if (population.unmappedDisks.length) enclosureEvidence.push({ code: "bays-out-of-range", params: { count: population.unmappedDisks.length } });
    if (population.reportedBayOutOfRange) enclosureEvidence.push({ code: "bays-out-of-range", params: { count: population.reportedBayOutOfRange } });
    const hardwareHealth = worstHealth([
      ...nodes.map((node) => node.state),
      ...nodes.flatMap(controllerTelemetryHealth),
      internal?.record?.state ?? "unknown",
    ]);
    enclosures.push({
      id: `controller:${nodes.map((node) => node.name).sort().join("+")}`,
      kind: "controller-chassis",
      spec,
      identification: spec ? "reported" : "unidentified",
      model: reportedModel,
      nodes,
      shelfIds: internal ? [internal.id] : [],
      shelf: internal?.record,
      rackUnits: spec?.rackUnits ?? UNIDENTIFIED_RACK_UNITS["controller-chassis"],
      rackUnitsVerified: Boolean(spec),
      ...population,
      hardwareHealth,
      health: worstHealth([hardwareHealth, enclosureDiskHealth(internal?.disks ?? [])]),
      evidence: enclosureEvidence,
    });
  });

  shelves.sort((a, b) => a.id.localeCompare(b.id, undefined, { numeric: true })).forEach((shelf) => {
    const { id: shelfId, disks: shelfDisks, record } = shelf;
    if (claimedShelves.has(shelfId)) return;
    if (unresolvedInternalShelves.has(shelfId)) {
      unassignedInternalShelves.push(shelfId);
      unplacedDisks.push(...shelfDisks);
      return;
    }
    if (shelf.internal === true) {
      unassignedInternalShelves.push(shelfId);
      unplacedDisks.push(...shelfDisks);
      return;
    }
    const configuredModel = config.shelf_models?.[shelfId];
    const shelfSpec = (model: string | undefined) => {
      const found = findHardwareSpec(model);
      return found?.kind === "disk-shelf" ? found : null;
    };
    const reportedSpec = shelfSpec(record?.model);
    const configuredSpec = record?.model ? null : shelfSpec(configuredModel);
    const spec = reportedSpec ?? configuredSpec;
    const model = record?.model ?? configuredModel;
    const evidence: Evidence[] = [record ? { code: "shelf-reported", params: { shelf: shelfId } } : { code: "shelf-from-disk-names", params: { shelf: shelfId } }];
    if (reportedSpec) evidence.push({ code: "model-reported", params: { model: record!.model! } });
    else if (configuredSpec) evidence.push({ code: "model-configured", params: { model: configuredModel! } });
    else if (model) evidence.push({ code: "model-not-in-registry", params: { model } });
    else evidence.push({ code: "model-not-reported" });

    const population = buildBays(spec, shelf);
    if (population.unmappedDisks.length) evidence.push({ code: "bays-out-of-range", params: { count: population.unmappedDisks.length } });
    if (population.reportedBayOutOfRange) evidence.push({ code: "bays-out-of-range", params: { count: population.reportedBayOutOfRange } });
    const hardwareHealth = record?.state ?? "unknown";
    enclosures.push({
      id: `shelf:${shelfId}`,
      kind: "disk-shelf",
      spec,
      identification: reportedSpec ? "reported" : configuredSpec ? "configured" : "unidentified",
      model,
      nodes: [],
      shelfIds: [shelfId],
      shelf: record,
      rackUnits: spec?.rackUnits ?? UNIDENTIFIED_RACK_UNITS["disk-shelf"],
      rackUnitsVerified: Boolean(spec),
      ...population,
      hardwareHealth,
      health: worstHealth([hardwareHealth, enclosureDiskHealth(shelfDisks)]),
      evidence,
    });
  });

  return {
    enclosures,
    unassignedInternalShelves,
    unplacedDisks,
    diskInventoryReported,
  };
}

/** Stable signature of the physical structure; status-only changes keep the same signature. */
export function inventorySignature(inventory: HardwareInventory): string {
  return inventory.enclosures
    .map((enclosure) => [
      enclosure.id,
      enclosure.spec?.id ?? `unidentified:${enclosure.model ?? ""}`,
      enclosure.rackUnits,
      enclosure.bays.map((bay) => `${bay.bay}:${bay.occupancy}`).join(","),
      enclosure.nodes.map((node) => node.name).join(","),
    ].join("|"))
    .join(";");
}
