import { html, nothing, TemplateResult } from "lit";
import { HardwareInventory, InventoryEnclosure } from "../hardware/inventory";
import { rearLayout } from "../hardware/layout";
import { RackLayout, RackPlacement } from "../hardware/rack-layout";
import { localize, localizeParams } from "../localize/localize";
import { DISK_COLORS, HEALTH_COLORS, PORT_COLORS } from "../renderers/status-colors";
import { DiskState, HealthState, NetAppDisk, NetAppNode, NetAppPort } from "../types";

export interface HardwareSelection {
  enclosureId: string;
  bay?: number;
  moduleId?: string;
}

export type HardwareFace = "front" | "rear";

export interface PanelContext {
  lang: string;
  inventory: HardwareInventory;
  rack: RackLayout;
  ports: NetAppPort[];
  selection: HardwareSelection | null;
  showHealth: boolean;
  showNetwork: boolean;
  select: (selection: HardwareSelection | null) => void;
}

type Fact = [label: string, value: string | number | undefined | null | TemplateResult];

const t = (key: string, lang: string, params?: Record<string, string | number>) => localizeParams(`hardware.${key}`, lang, params);

export function enclosureName(enclosure: InventoryEnclosure, lang: string): string {
  if (enclosure.spec) return enclosure.spec.displayName;
  if (enclosure.model) return t("unverified_model", lang, { model: enclosure.model });
  return t(enclosure.kind === "controller-chassis" ? "unidentified_controller" : "unidentified_shelf", lang);
}

export function placementText(placement: RackPlacement | undefined): string {
  if (!placement) return "—";
  const top = placement.bottomU + placement.heightU - 1;
  return placement.heightU > 1 ? `U${placement.bottomU}–U${top}` : `U${placement.bottomU}`;
}

export function enclosureSubtitle(enclosure: InventoryEnclosure, placement: RackPlacement | undefined, lang: string): string {
  const kind = t(enclosure.kind === "controller-chassis" ? "controller_chassis" : "disk_shelf", lang);
  const members = enclosure.kind === "controller-chassis"
    ? enclosure.nodes.map((node) => node.name).join(", ")
    : `${t("shelf", lang)} ${enclosure.shelfIds.join(", ")}`;
  return [placementText(placement), kind, members].filter(Boolean).join(" · ");
}

/** Notes shown above the enclosure drawing whenever the drawn arrangement is not verified. */
export function enclosureNotes(enclosure: InventoryEnclosure, face: HardwareFace, lang: string): string[] {
  const notes: string[] = [];
  if (face === "front") {
    const schematicBays = enclosure.spec ? !enclosure.spec.bays.grid || Boolean(enclosure.spec.bays.drawers) : enclosure.bays.length > 0;
    if (schematicBays) notes.push(t("schematic_bays", lang));
    if (enclosure.bays.some((bay) => bay.occupancy === "unknown")) notes.push(t("bay_assignment_unknown", lang));
  } else {
    const rear = rearLayout(enclosure.spec, enclosure.rackUnits);
    if (rear.modules.length) notes.push(t(rear.arrangementVerified ? "documented_rear" : "schematic_rear", lang));
    if (enclosure.kind === "controller-chassis" && enclosure.nodes.length) notes.push(t("ports_schematic", lang));
  }
  return notes;
}

export function evidenceText(enclosure: InventoryEnclosure, lang: string): string[] {
  return enclosure.evidence.map((item) => t(`evidence_codes.${item.code}`, lang, item.params));
}

function healthChip(state: HealthState, lang: string, showHealth: boolean): TemplateResult | typeof nothing {
  if (!showHealth) return nothing;
  const label = state === "healthy"
    ? localize("common.healthy", "", "", lang)
    : state === "degraded"
      ? localize("common.warning", "", "", lang)
      : state === "error"
        ? localize("common.critical", "", "", lang)
        : localize("common.unknown", "", "", lang);
  return html`<span class="chip" style="--chip-color:${HEALTH_COLORS[state]}"><span class="dot"></span>${label}</span>`;
}

function facts(items: Fact[]): TemplateResult {
  const visible = items.filter(([, value]) => value !== undefined && value !== null && value !== "");
  return html`<dl class="facts">${visible.map(([label, value]) => html`<dt>${label}</dt><dd>${value}</dd>`)}</dl>`;
}

function formatUptime(seconds: number | undefined): string | undefined {
  if (seconds === undefined) return undefined;
  const days = Math.floor(seconds / 86400);
  const hours = Math.floor((seconds % 86400) / 3600);
  return days ? `${days} d ${hours} h` : `${hours} h ${Math.floor((seconds % 3600) / 60)} min`;
}

function percent(value: number | undefined): string | undefined {
  return value === undefined ? undefined : `${value}%`;
}

function controllerModules(enclosure: InventoryEnclosure): { moduleId: string; node: NetAppNode }[] {
  const nodes = [...enclosure.nodes].sort((a, b) => a.name.localeCompare(b.name));
  return rearLayout(enclosure.spec, enclosure.rackUnits).modules
    .filter((module) => module.kind === "controller")
    .map((module, index) => ({ moduleId: `controller:${module.id}`, node: nodes[index] }))
    .filter((entry): entry is { moduleId: string; node: NetAppNode } => Boolean(entry.node));
}

function nodeFacts(node: NetAppNode, lang: string): TemplateResult {
  const controller = node.controller;
  return facts([
    [t("model", lang), node.model],
    [t("serial", lang), node.serial_number],
    [t("system_id", lang), node.system_id],
    [t("version", lang), node.version],
    [t("state", lang), node.operational_state],
    [t("uptime", lang), formatUptime(node.uptime_seconds)],
    [localize("metrics.cpu_load", "", "", lang), percent(node.cpu_percent)],
    [localize("metrics.mem_load", "", "", lang), percent(node.memory_used_percent)],
    [localize("metrics.temperature", "", "", lang), node.temperature_c === undefined ? undefined : `${node.temperature_c} °C`],
    [t("ha_partner", lang), node.ha_partner_names?.join(", ")],
    [t("takeover", lang), node.takeover_state],
    [t("giveback", lang), node.giveback_state],
    [t("location", lang), node.location],
    [t("over_temperature", lang), controller?.over_temperature],
    [t("failed_fans", lang), controller?.failed_fan_count === undefined ? undefined : `${controller.failed_fan_count}${controller.failed_fan_message ? ` – ${controller.failed_fan_message}` : ""}`],
    [t("failed_psus", lang), controller?.failed_power_supply_count === undefined ? undefined : `${controller.failed_power_supply_count}${controller.failed_power_supply_message ? ` – ${controller.failed_power_supply_message}` : ""}`],
    [t("nvram_battery", lang), controller?.nvram_battery_state],
    [t("service_processor", lang), controller?.service_processor_state],
    [t("frus", lang), controller?.frus?.length ? controller.frus.map((fru) => [fru.id, fru.type, fru.state].filter(Boolean).join(" · ")).join("; ") : undefined],
  ]);
}

function diskFacts(disk: NetAppDisk, lang: string): Fact[] {
  const location = disk.location;
  return [
    [t("disk", lang), disk.name],
    [t("state", lang), disk.raw_state ?? disk.state],
    [t("type", lang), disk.type],
    [t("class", lang), disk.class],
    [t("container", lang), disk.container_type],
    [t("capacity", lang), disk.capacity_gb === undefined ? undefined : `${disk.capacity_gb} GB`],
    [t("model", lang), disk.model],
    [t("vendor", lang), disk.vendor],
    [t("serial", lang), disk.serial_number],
    [t("firmware", lang), disk.firmware_version],
    [t("rpm", lang), disk.rpm],
    [t("aggregate", lang), disk.aggregate_names?.join(", ")],
    [t("owner", lang), disk.node_name],
    [t("home_node", lang), disk.home_node_name],
    [t("location_source", lang), location ? t(location.source === "reported" ? "location_reported" : "location_disk_name", lang) : undefined],
  ];
}

function portFacts(port: NetAppPort, lang: string): TemplateResult {
  return facts([
    [t("state", lang), port.state],
    [t("type", lang), port.type],
    [t("port_type", lang), port.port_type],
    [t("speed", lang), port.speed_gbps === undefined ? undefined : `${port.speed_gbps} Gbps`],
    [t("mtu", lang), port.mtu],
    [t("mac", lang), port.mac_address],
    [t("broadcast_domain", lang), port.broadcast_domain],
    [t("owner", lang), port.node_name],
  ]);
}

function diskStateCounts(enclosure: InventoryEnclosure, lang: string): string | undefined {
  const disks = enclosure.bays.map((bay) => bay.disk).filter((disk): disk is NetAppDisk => Boolean(disk)).concat(enclosure.unmappedDisks);
  if (!disks.length) return undefined;
  const counts = new Map<DiskState, number>();
  disks.forEach((disk) => counts.set(disk.state, (counts.get(disk.state) || 0) + 1));
  const parts = [...counts.entries()].map(([state, count]) => `${count} ${t(`disk_states.${state}`, lang)}`);
  return `${disks.length} (${parts.join(", ")})`;
}

export function renderLegend(lang: string, showHealth: boolean): TemplateResult {
  if (!showHealth) return html``;
  const states: DiskState[] = ["present", "spare", "transitional", "degraded", "broken", "unknown"];
  return html`
    <div class="legend" aria-label=${t("legend", lang)}>
      ${states.map((state) => html`<span><i style="background:${DISK_COLORS[state]}"></i>${t(`disk_states.${state}`, lang)}</span>`)}
      <span><i class="empty"></i>${t("legend_empty", lang)}</span>
      <span><i class="unknown"></i>${t("legend_unknown_bay", lang)}</span>
    </div>
  `;
}

/** Level 1: list of detected enclosures, layout warnings and disks without a physical location. */
export function renderOverviewPanel(ctx: PanelContext): TemplateResult {
  const { lang, inventory, rack } = ctx;
  const placementFor = (id: string) => rack.placements.find((placement) => placement.enclosureId === id);
  return html`
    <div class="hardware-panel">
      <div class="panel-heading">${t("enclosures", lang)}</div>
      ${inventory.enclosures.length
        ? html`<div class="enclosure-list">
            ${[...inventory.enclosures]
              .sort((a, b) => (placementFor(b.id)?.bottomU ?? 0) - (placementFor(a.id)?.bottomU ?? 0))
              .map((enclosure) => html`
                <button class="enclosure-item" @click=${() => ctx.select({ enclosureId: enclosure.id })}>
                  <span class="enclosure-dot" style="background:${ctx.showHealth ? HEALTH_COLORS[enclosure.health] : HEALTH_COLORS.unknown}"></span>
                  <span class="enclosure-text">
                    <strong>${enclosureName(enclosure, lang)}</strong>
                    <small>${enclosureSubtitle(enclosure, placementFor(enclosure.id), lang)}</small>
                  </span>
                  <span class="enclosure-chevron">›</span>
                </button>
              `)}
          </div>`
        : html`<div class="panel-note">${t("no_enclosures", lang)}</div>`}
      ${rack.warnings.map((warning) => html`<div class="panel-warning">${t(`warnings.${warning.code}`, lang, { id: warning.enclosureId ?? "" })}</div>`)}
      ${inventory.unassignedInternalShelves.map((shelf) => html`<div class="panel-warning">${t("internal_unassigned", lang, { shelf })}</div>`)}
      ${!inventory.diskInventoryReported ? html`<div class="panel-note">${t("disk_inventory_not_reported", lang)}</div>` : nothing}
      ${inventory.unplacedDisks.length
        ? html`
            <details class="unplaced">
              <summary>${t("unplaced_disks", lang)} (${inventory.unplacedDisks.length})</summary>
              <ul>
                ${inventory.unplacedDisks.map((disk) => html`
                  <li>
                    <span class="enclosure-dot" style="background:${ctx.showHealth ? DISK_COLORS[disk.state] : HEALTH_COLORS.unknown}"></span>
                    <span>${disk.name}</span>
                    <small>${[disk.raw_state ?? disk.state, disk.type, disk.node_name, disk.location?.shelf ?? t("physical_location_not_reported", lang)].filter(Boolean).join(" · ")}</small>
                  </li>
                `)}
              </ul>
            </details>
          `
        : nothing}
    </div>
  `;
}

function enclosureDetail(ctx: PanelContext, enclosure: InventoryEnclosure): TemplateResult {
  const { lang } = ctx;
  const placement = ctx.rack.placements.find((candidate) => candidate.enclosureId === enclosure.id);
  const spec = enclosure.spec;
  const bays = spec
    ? `${spec.bays.count}${spec.bays.formFactor ? ` × ${spec.bays.formFactor}"` : ""}${spec.bays.drawers ? ` (${spec.bays.drawers.count} × ${spec.bays.drawers.slotsPerDrawer})` : ""}`
    : enclosure.bays.length
      ? t("bays_reported_only", lang, { count: enclosure.bays.length })
      : undefined;
  const shelf = enclosure.shelf;
  const controllers = controllerModules(enclosure);
  return html`
    ${facts([
      [t("enclosure_id", lang), html`<code>${enclosure.id}</code>`],
      [t("rack_position", lang), placement ? `${placementText(placement)} (${t(placement.source === "configured" ? "position_configured" : "position_automatic", lang)})` : undefined],
      [t("height", lang), `${enclosure.rackUnits}U${enclosure.rackUnitsVerified ? "" : ` (${t("height_placeholder", lang)})`}`],
      [t("bays", lang), bays],
      [t("shelf_disk_count", lang), shelf?.disk_count],
      [t("disks_reported", lang), diskStateCounts(enclosure, lang)],
      [t("shelf_id", lang), enclosure.shelfIds.join(", ") || undefined],
      [t("module_type", lang), shelf?.module_type],
      [t("serial", lang), shelf?.serial_number],
      [t("state", lang), shelf?.raw_state],
    ])}
    ${enclosure.nodes.length
      ? html`
          <div class="panel-subheading">${localize("common.controllers", "", "", lang)}</div>
          <div class="enclosure-list">
            ${[...enclosure.nodes].sort((a, b) => a.name.localeCompare(b.name)).map((node) => {
              const module = controllers.find((entry) => entry.node === node);
              if (!module) return html`<details><summary>${node.name}</summary>${nodeFacts(node, lang)}</details>`;
              return html`
                <button class="enclosure-item" @click=${() => ctx.select({ enclosureId: enclosure.id, moduleId: module.moduleId })}>
                  <span class="enclosure-dot" style="background:${ctx.showHealth ? HEALTH_COLORS[node.state] : HEALTH_COLORS.unknown}"></span>
                  <span class="enclosure-text">
                    <strong>${node.name}</strong>
                    <small>${[node.model, node.operational_state, node.version].filter(Boolean).join(" · ")}</small>
                  </span>
                  <span class="enclosure-chevron">›</span>
                </button>
              `;
            })}
          </div>
        `
      : nothing}
    ${provenance(enclosure, lang)}
  `;
}

function provenance(enclosure: InventoryEnclosure, lang: string): TemplateResult {
  const spec = enclosure.spec;
  return html`
    <div class="panel-subheading">${t("evidence", lang)}</div>
    <ul class="evidence">${evidenceText(enclosure, lang).map((line) => html`<li>${line}</li>`)}</ul>
    ${spec?.unverified.length
      ? html`<div class="panel-subheading">${t("not_verified", lang)}</div>
          <ul class="evidence muted">${spec.unverified.map((item) => html`<li>${item}</li>`)}</ul>`
      : nothing}
    ${spec?.sources.length
      ? html`<div class="panel-subheading">${t("sources", lang)}</div>
          <ul class="sources">${spec.sources.map((source) => html`<li><a href=${source.url} target="_blank" rel="noopener noreferrer">${source.title}</a></li>`)}</ul>`
      : nothing}
  `;
}

function bayDetail(ctx: PanelContext, enclosure: InventoryEnclosure, bayNumber: number): TemplateResult {
  const { lang } = ctx;
  const bay = enclosure.bays.find((candidate) => candidate.bay === bayNumber);
  const drawer = bay?.disk?.location?.drawer;
  const note = bay?.occupancy === "empty" ? "no_disk_in_bay" : bay?.occupancy === "occupied" ? "disk_no_telemetry" : "legend_unknown_bay";
  return html`
    ${facts([
      [t("bay", lang), bayNumber],
      [t("drawer", lang), drawer],
      [t("shelf_id", lang), bay?.disk?.location?.shelf ?? (enclosure.shelfIds.join(", ") || undefined)],
      ...(bay?.disk ? diskFacts(bay.disk, lang) : []),
    ])}
    ${bay?.disk
      ? nothing
      : html`<div class="panel-note">${t(note, lang)}</div>`}
  `;
}

function moduleDetail(ctx: PanelContext, enclosure: InventoryEnclosure, moduleId: string): TemplateResult {
  const { lang } = ctx;
  if (moduleId.startsWith("port:")) {
    const port = ctx.ports.find((candidate) => `port:${candidate.uuid}` === moduleId);
    return port
      ? html`${portFacts(port, lang)}<div class="panel-note">${t("ports_schematic", lang)}</div>`
      : html`<div class="panel-note">—</div>`;
  }
  const controller = controllerModules(enclosure).find((entry) => entry.moduleId === moduleId);
  if (controller) {
    const ports = ctx.showNetwork
      ? ctx.ports
          .filter((port) => port.node_name?.toLowerCase() === controller.node.name.toLowerCase())
          .sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true }))
      : [];
    return html`
      ${nodeFacts(controller.node, lang)}
      ${ports.length
        ? html`
            <div class="panel-subheading">${localize("common.ports", "", "", lang)}</div>
            <div class="port-grid">
              ${ports.map((port) => html`
                <button class="port-chip" @click=${() => ctx.select({ enclosureId: enclosure.id, moduleId: `port:${port.uuid}` })}>
                  <span class="enclosure-dot" style="background:${ctx.showHealth ? PORT_COLORS[port.state] : HEALTH_COLORS.unknown}"></span>
                  ${port.name}<small>${port.speed_gbps === undefined ? port.state : `${port.speed_gbps} Gbps`}</small>
                </button>
              `)}
            </div>
            <div class="panel-note">${t("ports_schematic", lang)}</div>
          `
        : nothing}
      ${enclosure.evidence.some((item) => item.code === "controller-slots-not-reported")
        ? html`<div class="panel-note">${t("evidence_codes.controller-slots-not-reported", lang)}</div>`
        : nothing}
    `;
  }
  return html`<div class="panel-note">${t("module_no_telemetry", lang)}</div>`;
}

export function selectionTitle(ctx: PanelContext, enclosure: InventoryEnclosure): string {
  const selection = ctx.selection;
  if (!selection) return enclosureName(enclosure, ctx.lang);
  if (selection.bay !== undefined) return `${t("bay", ctx.lang)} ${selection.bay}`;
  if (selection.moduleId) {
    if (selection.moduleId.startsWith("port:")) {
      return ctx.ports.find((port) => `port:${port.uuid}` === selection.moduleId)?.name ?? selection.moduleId;
    }
    const module = rearLayout(enclosure.spec, enclosure.rackUnits).modules.find((candidate) => `${candidate.kind}:${candidate.id}` === selection.moduleId);
    const node = controllerModules(enclosure).find((entry) => entry.moduleId === selection.moduleId)?.node;
    return [module?.label ?? selection.moduleId, node?.name].filter(Boolean).join(" · ");
  }
  return enclosureName(enclosure, ctx.lang);
}

/** Level 2: details of the selected enclosure or component. Only reported data is shown. */
export function renderDetailPanel(ctx: PanelContext): TemplateResult {
  const selection = ctx.selection;
  const enclosure = selection ? ctx.inventory.enclosures.find((candidate) => candidate.id === selection.enclosureId) : undefined;
  if (!selection || !enclosure) return renderOverviewPanel(ctx);
  const { lang } = ctx;
  const component = selection.bay !== undefined || selection.moduleId !== undefined;
  const health = selection.bay !== undefined
    ? undefined
    : selection.moduleId?.startsWith("controller:")
      ? controllerModules(enclosure).find((entry) => entry.moduleId === selection.moduleId)?.node.state
      : component ? undefined : enclosure.health;
  return html`
    <div class="hardware-panel">
      <div class="detail-header">
        <div>
          <div class="detail-title">${selectionTitle(ctx, enclosure)}</div>
          <div class="detail-sub">
            ${component ? enclosureName(enclosure, lang) : t(enclosure.kind === "controller-chassis" ? "controller_chassis" : "disk_shelf", lang)}
            · ${t(`identification_${enclosure.identification}`, lang)}
          </div>
        </div>
        ${health ? healthChip(health, lang, ctx.showHealth) : nothing}
      </div>
      ${selection.bay !== undefined
        ? bayDetail(ctx, enclosure, selection.bay)
        : selection.moduleId
          ? moduleDetail(ctx, enclosure, selection.moduleId)
          : enclosureDetail(ctx, enclosure)}
    </div>
  `;
}
