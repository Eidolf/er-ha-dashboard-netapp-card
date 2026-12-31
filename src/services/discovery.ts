import {
  DiskState,
  HealthState,
  HomeAssistant,
  HomeAssistantEntityState,
  NetAppAggregate,
  NetAppClusterDiscovery,
  NetAppControllerTelemetry,
  NetAppDisk,
  NetAppDiskLocation,
  NetAppNode,
  NetAppOntapCardConfig,
  NetAppPort,
  NetAppShelf,
  NetAppVolume,
} from "../types";

type Attributes = Record<string, unknown>;

function asRecord(value: unknown): Attributes {
  return value !== null && typeof value === "object" && !Array.isArray(value) ? (value as Attributes) : {};
}

function asArray(value: unknown): unknown[] {
  return Array.isArray(value) ? value : [];
}

function asString(value: unknown): string | undefined {
  if (typeof value === "number" && Number.isFinite(value)) return String(value);
  return typeof value === "string" && value.trim() ? value.trim() : undefined;
}

function asNumber(value: unknown): number | null {
  if (typeof value === "number") return Number.isFinite(value) ? value : null;
  if (typeof value !== "string" || value.trim() === "") return null;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : null;
}

function optionalNumber(...values: unknown[]): number | undefined {
  for (const value of values) {
    const parsed = asNumber(value);
    if (parsed !== null) return parsed;
  }
  return undefined;
}

function optionalBoolean(value: unknown): boolean | undefined {
  return typeof value === "boolean" ? value : undefined;
}

function sensorThroughputToBps(value: number, unit: unknown): number | null {
  const normalized = asString(unit)?.replace(/\s+/g, "");
  if (!normalized) return value;
  const bytes = normalized?.match(/^([kKMGT]?)(i?)B(?:\/s|ps)$/);
  if (bytes) {
    const power = { "": 0, k: 1, m: 2, g: 3, t: 4 }[bytes[1].toLowerCase() as "" | "k" | "m" | "g" | "t"];
    return value * (bytes[2] ? 1024 : 1000) ** power;
  }
  const bits = normalized.match(/^([kKMGT]?)(?:b|bit)(?:\/s|ps)$/);
  if (bits) {
    const power = { "": 0, k: 1, m: 2, g: 3, t: 4 }[bits[1].toLowerCase() as "" | "k" | "m" | "g" | "t"];
    return value * 1000 ** power / 8;
  }
  return null;
}

function stringList(value: unknown): string[] {
  return asArray(value).filter((item): item is string => typeof item === "string" && item.trim() !== "");
}

/** Name of a nested ONTAP reference (`{ name: "x" }`) or a plain string. */
function refName(value: unknown): string | undefined {
  return asString(value) ?? asString(asRecord(value).name);
}

/** Generic health mapping for flat/legacy attributes and binary problem sensors. */
function healthState(value: unknown): HealthState {
  if (typeof value === "boolean") return value ? "healthy" : "degraded";
  if (typeof value !== "string") return "unknown";
  switch (value.toLowerCase()) {
    case "healthy":
    case "online":
    case "ok":
    case "normal":
    case "off":
    case "up":
      return "healthy";
    case "degraded":
    case "warning":
    case "booting":
    case "waiting_for_giveback":
      return "degraded";
    case "error":
    case "critical":
    case "failed":
    case "offline":
    case "on":
    case "down":
    case "taken_over":
      return "error";
    default:
      return "unknown";
  }
}

/** Maps the ONTAP node `state` enum (`up`, `booting`, `down`, `taken_over`, `waiting_for_giveback`, `degraded`, `unknown`). */
export function nodeHealthFromOntapState(value: unknown): HealthState {
  const state = asString(value)?.toLowerCase();
  switch (state) {
    case "up":
      return "healthy";
    case "booting":
    case "waiting_for_giveback":
    case "degraded":
      return "degraded";
    case "down":
    case "taken_over":
      return "error";
    default:
      return healthState(value);
  }
}

/** Maps the ONTAP disk `state` enum to a display category. The raw state is preserved separately. */
export function diskStateFromOntap(value: unknown): DiskState {
  const state = asString(value)?.toLowerCase();
  switch (state) {
    case "present":
    case "partner":
      return "present";
    case "spare":
      return "spare";
    case "broken":
    case "removed":
    case "failed":
    case "unresponsive":
      return "broken";
    case "reconstructing":
    case "maintenance":
    case "unfail":
      return "degraded";
    case "copy":
    case "pending":
    case "zeroing":
      return "transitional";
    default:
      return "unknown";
  }
}

function portState(value: unknown): NetAppPort["state"] {
  const state = asString(value)?.toLowerCase();
  switch (state) {
    case "up":
    case "online":
      return "up";
    case "down":
    case "offline":
    case "link_not_connected":
    case "link_disconnected":
    case "linked_down":
      return "down";
    case "degraded":
      return "degraded";
    default:
      return "unknown";
  }
}

function shelfState(value: unknown): HealthState {
  const state = asString(value)?.toLowerCase();
  switch (state) {
    case "ok":
      return "healthy";
    case "error":
      return "error";
    default:
      return healthState(value);
  }
}

function percentage(total: number | undefined, used: number | undefined): number | null {
  if (total === undefined || total <= 0 || used === undefined) return null;
  return Math.round((used / total) * 100);
}

function makeEntityName(entity: HomeAssistantEntityState, fallback: string): string {
  const attributes = asRecord(entity.attributes);
  return asString(attributes.friendly_name) || fallback;
}

function legacyUsageEntityName(entity: HomeAssistantEntityState, kind: "Aggregate" | "Volume"): string {
  const friendly = makeEntityName(entity, kind);
  return friendly
    .replace(new RegExp(`^netapp\\s+${kind}\\s+`, "i"), "")
    .replace(new RegExp(`^${kind}\\s+`, "i"), "")
    .replace(/\s+(usage|used percent|percent|used)$/i, "")
    .trim() || kind;
}

const DISK_NAME_LOCATION = /^(\d+)\.(\d+)\.(\d+)$/;

/**
 * Resolves a physical disk location. Explicit ONTAP `shelf`/`bay` fields win; otherwise the
 * clustered ONTAP `stack.shelf.bay` disk name convention is parsed. Names that do not follow
 * the convention (for example simulator disks such as `NET-1.1`) yield no location.
 */
export function resolveDiskLocation(raw: Attributes, name: string, shelves: NetAppShelf[] = []): NetAppDiskLocation | undefined {
  const reportedBay = optionalNumber(raw.bay);
  const shelfValue = raw.shelf;
  const shelfRecord = asRecord(shelfValue);
  const uid = asString(shelfRecord.uid);
  const shelf = uid ? shelves.find((candidate) => candidate.uid === uid) : undefined;
  const reportedShelf = shelf?.name ?? asString(shelfRecord.name) ?? asString(shelfValue) ?? asString(shelfRecord.id) ?? shelf?.id;
  const parsed = DISK_NAME_LOCATION.exec(name);
  if (!parsed && (reportedShelf === undefined || reportedBay === undefined)) return undefined;
  const shelfId = parsed && !reportedShelf?.includes(".") ? `${parsed[1]}.${reportedShelf ?? parsed[2]}` : reportedShelf;
  const bay = reportedBay ?? (parsed ? Number(parsed[3]) : undefined);
  if (!shelfId || bay === undefined || !Number.isSafeInteger(bay) || bay < 0) return undefined;
  return {
    stack: shelfId.includes(".") ? shelfId.split(".")[0] : undefined,
    shelf: shelfId,
    bay,
    drawer: optionalNumber(asRecord(raw.drawer).id),
    shelf_uid: uid,
    source: reportedShelf !== undefined && reportedBay !== undefined ? "reported" : "disk-name",
  };
}

function parseController(raw: Attributes): NetAppControllerTelemetry | undefined {
  const controller = asRecord(raw.controller);
  const failedFan = asRecord(controller.failed_fan);
  const failedPsu = asRecord(controller.failed_power_supply);
  const cpu = asRecord(controller.cpu);
  const frus = asArray(controller.frus)
    .map((value) => asRecord(value))
    .map((fru) => ({ id: asString(fru.id) || "", type: asString(fru.type), state: asString(fru.state) }))
    .filter((fru) => fru.id);
  const telemetry: NetAppControllerTelemetry = {
    over_temperature: asString(controller.over_temperature),
    failed_fan_count: optionalNumber(failedFan.count),
    failed_fan_message: asString(asRecord(failedFan.message).message),
    failed_power_supply_count: optionalNumber(failedPsu.count),
    failed_power_supply_message: asString(asRecord(failedPsu.message).message),
    frus: frus.length ? frus : undefined,
    nvram_battery_state: asString(asRecord(raw.nvram).battery_state),
    service_processor_state: asString(asRecord(raw.service_processor).state),
    cpu_count: optionalNumber(cpu.count),
    cpu_processor: asString(cpu.processor),
    board: asString(controller.board),
  };
  return Object.values(telemetry).some((value) => value !== undefined) ? telemetry : undefined;
}

function parseNode(value: unknown, index: number): NetAppNode {
  const raw = asRecord(value);
  const name = asString(raw.name) || `Node ${index + 1}`;
  const ha = asRecord(raw.ha);
  const partners = asArray(ha.partners).map(refName).filter((partner): partner is string => Boolean(partner));
  const explicitState = raw.state ?? raw.health ?? raw.is_healthy;
  const metric = asRecord(raw.metric);
  return {
    uuid: asString(raw.uuid) || asString(raw.id) || `node-${index + 1}`,
    name,
    model: asString(raw.model) || "Unknown model",
    serial_number: asString(raw.serial_number),
    system_id: asString(raw.system_id),
    location: asString(raw.location),
    version: asString(raw.version) ?? asString(asRecord(raw.version).full),
    state: typeof explicitState === "string" ? nodeHealthFromOntapState(explicitState) : healthState(explicitState),
    operational_state: asString(raw.state),
    uptime_seconds: optionalNumber(raw.uptime_seconds, raw.uptime),
    cpu_percent: optionalNumber(raw.cpu_percent, metric.processor_utilization),
    memory_used_percent: optionalNumber(raw.memory_used_percent),
    temperature_c: optionalNumber(raw.temperature_c),
    alerts: stringList(raw.alerts),
    ha_enabled: optionalBoolean(ha.enabled),
    ha_partner_names: partners.length ? partners : undefined,
    takeover_state: asString(asRecord(ha.takeover).state),
    giveback_state: asString(asRecord(ha.giveback).state),
    controller: parseController(raw),
  };
}

function parseDisk(value: unknown, index: number, shelves: NetAppShelf[]): NetAppDisk {
  const raw = asRecord(value);
  const name = asString(raw.name) || `Disk ${index + 1}`;
  const rawState = asString(raw.state);
  const location = resolveDiskLocation(raw, name, shelves);
  const aggregateNames = asArray(raw.aggregates).map(refName).filter((item): item is string => Boolean(item));
  const capacityBytes = optionalNumber(raw.usable_size, raw.physical_size);
  return {
    name,
    uid: asString(raw.uid) || asString(raw.serial_number) || name,
    shelf: location?.shelf ?? asString(raw.shelf),
    bay: location?.bay ?? optionalNumber(raw.bay),
    state: diskStateFromOntap(rawState),
    raw_state: rawState,
    type: asString(raw.type),
    class: asString(raw.class),
    container_type: asString(raw.container_type),
    capacity_gb: optionalNumber(raw.capacity_gb) ?? (capacityBytes !== undefined ? capacityBytes / 1e9 : undefined),
    model: asString(raw.model),
    vendor: asString(raw.vendor),
    serial_number: asString(raw.serial_number),
    firmware_version: asString(raw.firmware_version),
    rpm: optionalNumber(raw.rpm),
    node_name: refName(raw.node),
    home_node_name: refName(raw.home_node),
    aggregate_names: aggregateNames.length ? aggregateNames : undefined,
    location,
  };
}

function parsePort(value: unknown, index: number, defaultType: NetAppPort["type"]): NetAppPort {
  const raw = asRecord(value);
  const rawType = asString(raw.type)?.toLowerCase();
  const type: NetAppPort["type"] = defaultType !== "unknown"
    ? defaultType
    : rawType === "ethernet" || rawType === "fc" ? rawType : "unknown";
  const speedRecord = asRecord(raw.speed);
  const speedMbps = type === "ethernet" ? asNumber(raw.speed) : null;
  const fcSpeed = type === "fc" ? asNumber(speedRecord.configured) : null;
  return {
    uuid: asString(raw.uuid) || asString(raw.id) || `${type}-port-${index + 1}`,
    name: asString(raw.name) || `Port ${index + 1}`,
    type,
    state: portState(raw.state),
    speed_gbps: optionalNumber(raw.speed_gbps) ?? (speedMbps !== null ? speedMbps / 1000 : fcSpeed ?? undefined),
    node_name: asString(raw.node_name) ?? refName(raw.node),
    rx_bps: optionalNumber(raw.rx_bps),
    tx_bps: optionalNumber(raw.tx_bps),
    port_type: defaultType === "ethernet" ? rawType : undefined,
    mac_address: asString(raw.mac_address),
    mtu: optionalNumber(raw.mtu),
    enabled: optionalBoolean(raw.enabled),
    broadcast_domain: refName(raw.broadcast_domain),
  };
}

function parseShelf(value: unknown, index: number): NetAppShelf {
  const raw = asRecord(value);
  const rawState = asString(raw.state);
  const bays = asArray(raw.bays).flatMap((value) => {
    const bay = asRecord(value);
    const id = optionalNumber(bay.id);
    return id !== undefined && Number.isSafeInteger(id) && id >= 0 ? [{ id, has_disk: optionalBoolean(bay.has_disk) }] : [];
  });
  return {
    uid: asString(raw.uid),
    id: asString(raw.id) || asString(raw.name) || `shelf-${index + 1}`,
    name: asString(raw.name),
    model: asString(raw.model),
    module_type: asString(raw.module_type),
    serial_number: asString(raw.serial_number),
    state: shelfState(rawState),
    raw_state: rawState,
    internal: optionalBoolean(raw.internal),
    disk_count: optionalNumber(raw.disk_count),
    local: optionalBoolean(raw.local),
    connection_type: asString(raw.connection_type),
    bay_count: bays.length || undefined,
    bays: bays.length ? bays : undefined,
    location_led: asString(raw.location_led),
  };
}

function parseCapacity(raw: Attributes): { total?: number; used?: number; available?: number } {
  const blockStorage = asRecord(asRecord(raw.space).block_storage);
  const space = asRecord(raw.space);
  const total = optionalNumber(raw.size_total_bytes, blockStorage.size, space.size);
  const used = optionalNumber(raw.size_used_bytes, blockStorage.used, space.used);
  const available = optionalNumber(raw.size_available_bytes, blockStorage.available, space.available) ??
    (total !== undefined && used !== undefined ? Math.max(0, total - used) : undefined);
  return { total, used, available };
}

export class DiscoveryService {
  public static discover(hass: HomeAssistant, config: NetAppOntapCardConfig): NetAppClusterDiscovery | null {
    if (!hass?.states) return null;

    const entities = Object.values(hass.states);
    const configuredIds = new Set<string>([
      config.entities?.topology_sensor,
      config.entities?.cluster_health,
      config.entities?.disk_overview,
      config.entities?.performance_iops,
      config.entities?.performance_latency,
      config.entities?.performance_throughput,
      ...(config.entities?.node_health || []),
    ].filter((id): id is string => Boolean(id)));

    const inScope = (entity: HomeAssistantEntityState): boolean => {
      if (configuredIds.has(entity.entity_id)) return true;
      if (config.entity_prefix && !entity.entity_id.startsWith(config.entity_prefix)) return false;
      if (config.cluster_name) {
        const attributes = asRecord(entity.attributes);
        const entityCluster = asString(attributes.cluster_name) ?? asString(asRecord(attributes.cluster).name);
        if (entityCluster && entityCluster.toLowerCase() !== config.cluster_name.toLowerCase()) return false;
      }
      return true;
    };

    const autoDiscovery = config.auto_discovery !== false;
    // The disk overview also has a `disks` array, but lacks the controller topology.
    const isTopology = (entity: HomeAssistantEntityState) => {
      if (!autoDiscovery || !inScope(entity)) return false;
      const attributes = asRecord(entity.attributes);
      const friendlyName = asString(attributes.friendly_name)?.toLowerCase() || "";
      return (
        entity.entity_id.toLowerCase().includes("topology") ||
        friendlyName.includes("topology") ||
        (asString(asRecord(attributes.cluster).name) !== undefined && Array.isArray(attributes.nodes))
      );
    };
    const hasInventory = (entity: HomeAssistantEntityState) => {
      if (!autoDiscovery || !inScope(entity)) return false;
      const attributes = asRecord(entity.attributes);
      return (
        asString(attributes.cluster_name) !== undefined ||
        Array.isArray(attributes.nodes) ||
        Array.isArray(attributes.shelves) ||
        Array.isArray(attributes.aggregates) ||
        Array.isArray(attributes.disks) ||
        Array.isArray(attributes.volumes)
      );
    };
    const topologyEntity = config.entities?.topology_sensor
      ? hass.states[config.entities.topology_sensor]
      : entities.find(isTopology) ??
        entities.find((entity) => hasInventory(entity) && asArray(asRecord(entity.attributes).nodes).length > 0) ??
        entities.find(hasInventory);
    const topology = asRecord(topologyEntity?.attributes);
    const clusterRecord = asRecord(topology.cluster);

    const findEntity = (configuredId: string | undefined, terms: string[], domain?: string) =>
      entities.find((entity) => {
        if (configuredId && entity.entity_id === configuredId) return true;
        if (!autoDiscovery || !inScope(entity)) return false;
        if (domain && !entity.entity_id.startsWith(`${domain}.`)) return false;
        const id = entity.entity_id.toLowerCase();
        const friendlyName = asString(asRecord(entity.attributes).friendly_name)?.toLowerCase() || "";
        return terms.some((term) => id.includes(term) || friendlyName.includes(term));
      });

    const clusterHealthEntity = config.entities?.cluster_health
      ? hass.states[config.entities.cluster_health]
      : findEntity(undefined, ["cluster_health", "cluster health"], "binary_sensor");
    const nodeHealthEntities = [
      ...(config.entities?.node_health || []).map((id) => hass.states[id]).filter(Boolean),
      ...entities.filter((entity) => {
        if (!autoDiscovery || !inScope(entity) || !entity.entity_id.startsWith("binary_sensor.")) return false;
        if (config.entities?.node_health?.includes(entity.entity_id)) return false;
        const id = entity.entity_id.toLowerCase();
        const friendlyName = asString(asRecord(entity.attributes).friendly_name)?.toLowerCase() || "";
        return id.includes("node_health") || (friendlyName.includes("node") && friendlyName.includes("health"));
      }),
    ];

    const nodeNameFromHealthEntity = (entity: HomeAssistantEntityState): string =>
      asString(asRecord(entity.attributes).node_name) ||
      makeEntityName(entity, "").replace(/NetApp Node | Health|Node: /gi, "").trim();

    // The integration's node health binary sensor reports "on" for any ONTAP state other than
    // "healthy" (ONTAP reports "up"), so the raw `node_state` attribute is authoritative.
    const healthFromNodeEntity = (entity: HomeAssistantEntityState): HealthState => {
      const nodeState = asString(asRecord(entity.attributes).node_state);
      if (nodeState) return nodeHealthFromOntapState(nodeState);
      return healthState(entity.state);
    };

    const nodeRecords = asArray(topology.nodes);
    const nodes: NetAppNode[] = nodeRecords.map(parseNode);
    nodeHealthEntities.forEach((entity) => {
      const attributes = asRecord(entity.attributes);
      const name = nodeNameFromHealthEntity(entity) || "Node";
      const alerts = stringList(attributes.recent_alerts);
      const existing = nodes.find((node) => node.name.toLowerCase() === name.toLowerCase());
      if (existing) {
        const sensorHealth = healthFromNodeEntity(entity);
        if (sensorHealth !== "unknown" || existing.state === "unknown") existing.state = sensorHealth;
        existing.operational_state = existing.operational_state ?? asString(attributes.node_state);
        existing.health_entity_id = entity.entity_id;
        if (alerts.length) existing.alerts = alerts;
      } else if (!nodeRecords.length || config.entities?.node_health?.includes(entity.entity_id)) {
        nodes.push({
          uuid: entity.entity_id,
          name,
          model: "Unknown model",
          state: healthFromNodeEntity(entity),
          operational_state: asString(attributes.node_state),
          health_entity_id: entity.entity_id,
          alerts,
        });
      }
    });

    const aggregates: NetAppAggregate[] = asArray(topology.aggregates).map((value, index) => {
      const raw = asRecord(value);
      const { total, used, available } = parseCapacity(raw);
      return {
        uuid: asString(raw.uuid) || asString(raw.id) || `aggregate-${index + 1}`,
        name: asString(raw.name) || `Aggregate ${index + 1}`,
        state: asString(raw.state) || "unknown",
        size_total_bytes: total,
        size_used_bytes: used,
        size_available_bytes: available,
        used_percent: optionalNumber(raw.used_percent) ?? percentage(total, used),
        raid_type: asString(raw.raid_type) ?? asString(asRecord(asRecord(raw.block_storage).primary).raid_type),
        disk_count: optionalNumber(raw.disk_count, asRecord(asRecord(raw.block_storage).primary).disk_count),
        node_name: asString(raw.node_name) ?? refName(raw.home_node),
      };
    });

    const aggregateUsageEntities = entities.filter((entity) => {
      if (!autoDiscovery || !inScope(entity)) return false;
      const id = entity.entity_id.toLowerCase();
      return id.includes("aggregate") && (id.includes("usage") || id.includes("percent"));
    });
    aggregateUsageEntities.forEach((entity) => {
      const name = legacyUsageEntityName(entity, "Aggregate");
      const value = asNumber(entity.state);
      const existing = aggregates.find((aggregate) => aggregate.name.toLowerCase() === name.toLowerCase());
      if (existing) {
        existing.used_percent = value;
      } else {
        aggregates.push({
          uuid: entity.entity_id,
          name,
          state: "unknown",
          size_total_bytes: undefined,
          size_used_bytes: undefined,
          size_available_bytes: undefined,
          used_percent: value,
        });
      }
    });

    const volumes: NetAppVolume[] = asArray(topology.volumes).map((value, index) => {
      const raw = asRecord(value);
      const { total, used, available } = parseCapacity(raw);
      const metric = asRecord(raw.metric);
      const latencyUs = asNumber(asRecord(metric.latency).total);
      return {
        uuid: asString(raw.uuid) || asString(raw.id) || `volume-${index + 1}`,
        name: asString(raw.name) || `Volume ${index + 1}`,
        state: asString(raw.state) || "unknown",
        size_total_bytes: total,
        size_used_bytes: used,
        size_available_bytes: available,
        used_percent: optionalNumber(raw.used_percent) ?? percentage(total, used),
        aggregate_name: asString(raw.aggregate_name) ?? refName(asArray(raw.aggregates)[0]),
        svm_name: asString(raw.svm_name) ?? refName(raw.svm),
        type: asString(raw.type),
        efficiency_ratio: optionalNumber(raw.efficiency_ratio),
        iops: optionalNumber(raw.iops, asRecord(metric.iops).total),
        latency_ms: optionalNumber(raw.latency_ms) ?? (latencyUs !== null ? latencyUs / 1000 : undefined),
        throughput_bps: optionalNumber(raw.throughput_bps, asRecord(metric.throughput).total),
      };
    });

    const volumeUsageEntities = entities.filter((entity) => {
      if (!autoDiscovery || !inScope(entity)) return false;
      const id = entity.entity_id.toLowerCase();
      return id.includes("volume") && (id.includes("usage") || id.includes("percent"));
    });
    volumeUsageEntities.forEach((entity) => {
      const name = legacyUsageEntityName(entity, "Volume");
      const value = asNumber(entity.state);
      const existing = volumes.find((volume) => volume.name.toLowerCase() === name.toLowerCase());
      if (existing) {
        existing.used_percent = value;
      } else {
        volumes.push({
          uuid: entity.entity_id,
          name,
          state: "unknown",
          used_percent: value,
        });
      }
    });

    const diskOverview = config.entities?.disk_overview
      ? hass.states[config.entities.disk_overview]
      : findEntity(undefined, ["disk_overview", "disk_count", "total_physical_disks", "total physical disks"], "sensor");
    const diskOverviewAttributes = asRecord(diskOverview?.attributes);
    const topologyDisks = asArray(topology.disks);
    const diskRecords = topologyDisks.length ? topologyDisks : asArray(diskOverviewAttributes.disks);
    const shelves = asArray(topology.shelves).map(parseShelf);
    const disks = diskRecords.map((value, index) => parseDisk(value, index, shelves));

    const ports: NetAppPort[] = [
      ...asArray(topology.ports).map((value, index) => parsePort(value, index, "unknown")),
      ...asArray(topology.ethernet_ports).map((value, index) => parsePort(value, index, "ethernet")),
      ...asArray(topology.fc_ports).map((value, index) => parsePort(value, index, "fc")),
    ];

    const metric = (
      configuredId: string | undefined,
      terms: string[],
      directValues: unknown[] = [],
      excludedTerms: string[] = [],
      normalize?: (value: number, entity: HomeAssistantEntityState) => number | null,
    ): number | null => {
      const direct = directValues.map(asNumber).find((value) => value !== null);
      if (direct !== undefined) return direct;
      const entity = configuredId
        ? findEntity(configuredId, [], "sensor")
        : entities.find((candidate) => {
            if (!autoDiscovery || !inScope(candidate) || !candidate.entity_id.startsWith("sensor.")) return false;
            const id = candidate.entity_id.toLowerCase();
            const attributes = asRecord(candidate.attributes);
            const friendlyName = asString(attributes.friendly_name)?.toLowerCase() || "";
            if (/(?:^|[^a-z0-9])volumes?(?:[^a-z0-9]|$)/.test(id) ||
                /(?:^|[^a-z0-9])volumes?(?:[^a-z0-9]|$)/.test(friendlyName) ||
                attributes.volume_name != null || attributes.volume != null) return false;
            const clusterMetric = /(?:^|[^a-z0-9])cluster(?:[^a-z0-9]|$)/;
            if (!clusterMetric.test(id) && !clusterMetric.test(friendlyName) &&
                id !== "sensor.ontap_read_iops" && id !== "sensor.ontap_write_iops") return false;
            return terms.some((term) => id.includes(term) || friendlyName.includes(term)) &&
              !excludedTerms.some((term) => id.includes(term) || friendlyName.includes(term));
          });
      if (!entity) return null;
      const value = asNumber(entity.state);
      if (value === null) return null;
      return normalize ? normalize(value, entity) : value;
    };

    const clusterMetric = asRecord(clusterRecord.metric);
    const clusterLatencyUs = asNumber(asRecord(clusterMetric.latency).total);
    const totalIops = metric(config.entities?.performance_iops, ["total_iops", "iops"], [topology.total_iops, asRecord(clusterMetric.iops).total], ["read", "write"]);
    const readIops = metric(undefined, ["read_iops"], [topology.read_iops, asRecord(clusterMetric.iops).read]);
    const writeIops = metric(undefined, ["write_iops"], [topology.write_iops, asRecord(clusterMetric.iops).write]);
    const avgLatency = metric(
      config.entities?.performance_latency,
      ["average_latency", "avg_latency", "latency"],
      [topology.avg_latency_ms, topology.latency_ms, clusterLatencyUs !== null ? clusterLatencyUs / 1000 : null],
      ["read", "write"],
    );
    const throughputNormalizer = (value: number, entity: HomeAssistantEntityState): number | null => {
      const attributes = asRecord(entity.attributes);
      return sensorThroughputToBps(value, attributes.unit_of_measurement ?? attributes.native_unit_of_measurement);
    };
    const mappedThroughputNormalizer = (value: number, entity: HomeAssistantEntityState): number | null => {
      const attributes = asRecord(entity.attributes);
      const unit = attributes.unit_of_measurement ?? attributes.native_unit_of_measurement;
      if (config.legacy_volume_throughput_mb_s_is_mib_s === true &&
          config.entities?.performance_throughput === entity.entity_id &&
          asString(unit) === "MB/s") return value * 1024 ** 2;
      return throughputNormalizer(value, entity);
    };
    const totalThroughput = metric(config.entities?.performance_throughput, ["total_throughput", "throughput"], [topology.total_throughput_bps, topology.throughput_bps, asRecord(clusterMetric.throughput).total], ["read", "write", "nfs", "smb", "san", "snapmirror"], mappedThroughputNormalizer);
    const readThroughput = metric(undefined, ["read_throughput"], [topology.read_throughput_bps, asRecord(clusterMetric.throughput).read], [], throughputNormalizer);
    const writeThroughput = metric(undefined, ["write_throughput"], [topology.write_throughput_bps, asRecord(clusterMetric.throughput).write], [], throughputNormalizer);

    const clusterName = asString(topology.cluster_name) || asString(clusterRecord.name) || asString(topology.name) || config.cluster_name;

    const hasMappedData = configuredIds.size > 0 && [...configuredIds].some((id) => Boolean(hass.states[id]));
    const hasTopology = Boolean(topologyEntity);
    const hasRelevantSensor =
      Boolean(diskOverview || clusterHealthEntity || nodeHealthEntities.length || aggregateUsageEntities.length || volumeUsageEntities.length) ||
      [totalIops, readIops, writeIops, avgLatency, totalThroughput, readThroughput, writeThroughput].some((value) => value !== null) ||
      entities.some((entity) => {
        if (!autoDiscovery || !inScope(entity)) return false;
        const id = entity.entity_id.toLowerCase();
        return id.includes("netapp") || id.includes("ontap");
      });
    if (!hasTopology && !hasMappedData && !hasRelevantSensor) return null;

    const totalCapacity = aggregates.length > 0 && aggregates.every((aggregate) => aggregate.size_total_bytes !== undefined)
      ? aggregates.reduce((sum, aggregate) => sum + (aggregate.size_total_bytes || 0), 0)
      : null;
    const usedCapacity = aggregates.length > 0 && aggregates.every((aggregate) => aggregate.size_used_bytes !== undefined)
      ? aggregates.reduce((sum, aggregate) => sum + (aggregate.size_used_bytes || 0), 0)
      : null;
    const availableCapacity = totalCapacity !== null && usedCapacity !== null
      ? Math.max(0, totalCapacity - usedCapacity)
      : aggregates.length > 0 && aggregates.every((aggregate) => aggregate.size_available_bytes !== undefined)
        ? aggregates.reduce((sum, aggregate) => sum + (aggregate.size_available_bytes || 0), 0)
        : null;
    const overallUsedPercent =
      totalCapacity !== null && totalCapacity > 0 && usedCapacity !== null
        ? Math.round((usedCapacity / totalCapacity) * 100)
        : null;

    const volumeIops = volumes.length > 0 && volumes.every((volume) => volume.iops !== undefined)
      ? volumes.reduce((sum, volume) => sum + (volume.iops || 0), 0)
      : null;
    const volumeThroughput = volumes.length > 0 && volumes.every((volume) => volume.throughput_bps !== undefined)
      ? volumes.reduce((sum, volume) => sum + (volume.throughput_bps || 0), 0)
      : null;

    // The integration's cluster health sensor reports "off" when ONTAP omits `healthy`;
    // in that case "off" is not evidence of a healthy cluster.
    const clusterHealthIsUnreported =
      Object.keys(clusterRecord).length > 0 && clusterRecord.healthy === undefined && clusterHealthEntity?.state === "off";
    const clusterHealth = clusterHealthEntity && !clusterHealthIsUnreported
      ? healthState(asRecord(clusterHealthEntity.attributes).health ?? clusterHealthEntity.state)
      : healthState(clusterRecord.healthy ?? topology.healthy);
    const alerts = nodes.flatMap((node) => (node.alerts || []).map((alert) => `${node.name}: ${alert}`));

    // At the integration's "basic" detail level the disk list is an empty array: that means
    // "not polled", not "zero disks".
    const reportedDiskCount = asNumber(topology.disk_count) ??
      (disks.length ? disks.length : null) ??
      asNumber(diskOverview?.state);

    return {
      cluster_name: clusterName || "NetApp ONTAP Cluster",
      cluster_uuid: asString(topology.cluster_uuid) || asString(clusterRecord.uuid) || asString(topology.uuid),
      version: asString(topology.version) ?? asString(asRecord(clusterRecord.version).full),
      healthy: clusterHealth === "unknown" ? null : clusterHealth === "healthy",
      health_entity_id: clusterHealthEntity?.entity_id,
      nodes,
      aggregates,
      volumes,
      disks,
      disk_count: reportedDiskCount,
      spare_disk_count: asNumber(diskOverviewAttributes.spare_disks),
      broken_disk_count: asNumber(diskOverviewAttributes.broken_disks),
      shelves,
      ports,
      cifs_shares_count: asNumber(topology.cifs_shares_count) ?? (Array.isArray(topology.cifs_shares) ? topology.cifs_shares.length : null),
      svms_count: asNumber(topology.svms_count) ?? (Array.isArray(topology.svms) ? topology.svms.length : null),
      total_capacity_bytes: totalCapacity,
      used_capacity_bytes: usedCapacity,
      available_capacity_bytes: availableCapacity,
      overall_used_percent: overallUsedPercent,
      total_iops: totalIops ?? volumeIops,
      read_iops: readIops,
      write_iops: writeIops,
      avg_latency_ms: avgLatency,
      read_latency_ms: metric(undefined, ["read_latency"], [topology.read_latency_ms]),
      write_latency_ms: metric(undefined, ["write_latency"], [topology.write_latency_ms]),
      total_throughput_bps: totalThroughput ?? volumeThroughput,
      read_throughput_bps: readThroughput,
      write_throughput_bps: writeThroughput,
      nfs_throughput_bps: metric(undefined, ["nfs_throughput"], [topology.nfs_throughput_bps], [], throughputNormalizer),
      smb_throughput_bps: metric(undefined, ["smb_throughput"], [topology.smb_throughput_bps], [], throughputNormalizer),
      san_throughput_bps: metric(undefined, ["san_throughput"], [topology.san_throughput_bps], [], throughputNormalizer),
      snapmirror_throughput_bps: metric(undefined, ["snapmirror_throughput"], [topology.snapmirror_throughput_bps], [], throughputNormalizer),
      alerts: [
        ...alerts.filter((alert) => !alert.endsWith(": No active alerts detected")),
        ...stringList(topology.alerts),
      ].filter((alert, index, list) => list.indexOf(alert) === index),
    };
  }
}
