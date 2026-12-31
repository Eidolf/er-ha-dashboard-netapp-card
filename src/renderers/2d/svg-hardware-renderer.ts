import { InventoryEnclosure } from "../../hardware/inventory";
import { controllerPortLayout, FrontLayout, frontLayout, Rect, rearLayout } from "../../hardware/layout";
import { RackLayout, RackPlacement } from "../../hardware/rack-layout";
import { RACK_UNIT_MM } from "../../hardware/specs";
import { HealthState, NetAppDisk, NetAppNode, NetAppPort } from "../../types";
import { ACCENT_COLOR, DISK_COLORS, HEALTH_COLORS, PORT_COLORS } from "../status-colors";

export type SvgFace = "front" | "rear";

export interface SvgSelection {
  enclosureId?: string;
  bay?: number;
  moduleId?: string;
}

export interface RackSvgOptions {
  showHealth: boolean;
  selection?: SvgSelection | null;
  /** Omits the callout column (for narrow cards, where the enclosure list carries the names). */
  compact?: boolean;
  /** Pre-localized texts. */
  labels: {
    title: string;
    layoutNote: string;
    enclosureName: (enclosure: InventoryEnclosure) => string;
    enclosureSub: (enclosure: InventoryEnclosure, placement: RackPlacement) => string;
    /** Text drawn on an enclosure face without bays (e.g. no disk locations reported). */
    noBays: (enclosure: InventoryEnclosure) => string;
  };
}

export interface EnclosureSvgOptions {
  showHealth: boolean;
  showNetwork: boolean;
  face: SvgFace;
  ports: NetAppPort[];
  selection?: SvgSelection | null;
  labels: {
    title: string;
    notes: string[];
    noBays: string;
    rearUnverified: string;
    bay: string;
    drawer: string;
    occupied: string;
    empty: string;
    unknown: string;
  };
}

const OFF_LED = "#1e293b";
const RACK_WIDTH_MM = 600;
const RAIL_WIDTH_MM = 40;
const LABEL_COLUMN_MM = 430;
const PLINTH_MM = 60;

export function escapeXml(value: string): string {
  return value.replace(/[&<>"']/g, (character) => {
    switch (character) {
      case "&": return "&amp;";
      case "<": return "&lt;";
      case ">": return "&gt;";
      case '"': return "&quot;";
      default: return "&apos;";
    }
  });
}

function healthColor(state: HealthState, showHealth: boolean): string {
  return showHealth && state !== "unknown" ? HEALTH_COLORS[state] : OFF_LED;
}

function diskColor(disk: NetAppDisk | undefined, showHealth: boolean): string {
  return showHealth ? DISK_COLORS[disk?.state ?? "unknown"] : "#64748b";
}

function n(value: number): string {
  return Number(value.toFixed(2)).toString();
}

function rect(r: Rect, attributes: string): string {
  return `<rect x="${n(r.x)}" y="${n(r.y)}" width="${n(r.w)}" height="${n(r.h)}" ${attributes}/>`;
}

function diskTitle(disk: NetAppDisk): string {
  return [disk.name, disk.raw_state ?? disk.state, disk.type, disk.capacity_gb === undefined ? undefined : `${disk.capacity_gb} GB`]
    .filter(Boolean)
    .join(" · ");
}

function sortedNodes(enclosure: InventoryEnclosure): NetAppNode[] {
  return [...enclosure.nodes].sort((a, b) => a.name.localeCompare(b.name));
}

/** Front face of an enclosure in millimetres (origin top-left of the 19" panel). */
function frontFace(
  enclosure: InventoryEnclosure,
  layout: FrontLayout,
  showHealth: boolean,
  detail: boolean,
  selection: SvgSelection | null | undefined,
  noBaysText: string,
  bayLabels?: EnclosureSvgOptions["labels"],
): string {
  const parts: string[] = [];
  const { ears, body } = layout;
  parts.push(rect(body, 'fill="#20242b" stroke="#3a4049" stroke-width="0.8" rx="1.5"'));
  parts.push(rect({ x: body.x + 1, y: layout.bayArea.y - 0.5, w: body.w - 2, h: layout.bayArea.h + 1 }, 'fill="#0f1216"'));
  ears.forEach((ear, index) => {
    parts.push(rect(ear, 'fill="#3b4149" stroke="#4b525c" stroke-width="0.6" rx="1.2"'));
    const cx = ear.x + ear.w / 2;
    // Left ear: screws around the centre (LED and shelf ID sit at the top). Right ear: screws near the ends, clear of the model label.
    const offset = index === 0 ? Math.min(18, ear.h / 2 - 8) : ear.h / 2 - Math.min(12, ear.h * 0.15);
    [ear.h / 2 - offset, ear.h / 2 + offset].forEach((cy) => parts.push(`<circle cx="${n(cx)}" cy="${n(cy)}" r="3.2" fill="#aeb5bd"/>`));
  });

  const left = ears[0];
  parts.push(`<circle class="status-led" cx="${n(left.x + left.w / 2)}" cy="9" r="2.6" fill="${healthColor(enclosure.hardwareHealth, showHealth)}"/>`);
  const shelfNumber = enclosure.kind === "disk-shelf" ? enclosure.shelfIds[0]?.split(".").pop() : undefined;
  if (shelfNumber !== undefined && layout.height > 60) {
    parts.push(rect({ x: left.x + 2.5, y: 17, w: left.w - 5, h: 15 }, 'fill="#14090a" rx="1"'));
    parts.push(`<text x="${n(left.x + left.w / 2)}" y="28.5" fill="#ff8a3d" font-size="11" font-family="Courier New, monospace" font-weight="700" text-anchor="middle">${escapeXml(shelfNumber.slice(-2))}</text>`);
  }
  const right = ears[1];
  const modelText = enclosure.spec?.displayName ?? (enclosure.model ? `${enclosure.model}?` : "?");
  parts.push(`<text x="${n(right.x + right.w / 2 + 2.5)}" y="${n(layout.height / 2)}" fill="#d1d5db" font-size="${layout.height > 60 ? 7 : 5.5}" font-weight="600" text-anchor="middle" transform="rotate(-90 ${n(right.x + right.w / 2 + 2.5)} ${n(layout.height / 2)})">${escapeXml(modelText)}</text>`);

  if (layout.drawers.length) {
    layout.drawers.forEach((drawer, index) => {
      parts.push(rect(drawer, 'fill="#30353d" stroke="#454c55" stroke-width="0.6" rx="1"'));
      parts.push(rect({ x: drawer.x + drawer.w * 0.25, y: drawer.y + drawer.h * 0.12, w: drawer.w * 0.5, h: drawer.h * 0.16 }, 'fill="#8c939b" rx="1"'));
      if (detail) parts.push(`<text x="${n(drawer.x + 4)}" y="${n(drawer.y + drawer.h * 0.3)}" fill="#cbd5e1" font-size="6">${index + 1}</text>`);
    });
  }

  layout.bays.forEach((bayRect) => {
    const bay = enclosure.bays.find((candidate) => candidate.bay === bayRect.bay);
    const disk = bay?.disk;
    const selected = selection?.enclosureId === enclosure.id && selection.bay === bayRect.bay;
    const occupancy = bay?.occupancy === "occupied"
      ? bayLabels?.occupied ?? "Bay occupied"
      : bay?.occupancy === "empty"
        ? bayLabels?.empty ?? "Empty bay"
        : bayLabels?.unknown ?? "Occupancy unknown";
    const bayName = bayRect.drawer !== undefined
      ? `${bayLabels?.drawer ?? "Drawer"} ${bayRect.drawer}, ${bayLabels?.bay ?? "Bay"} ${bayRect.bay}: ${occupancy}`
      : `${bayLabels?.bay ?? "Bay"} ${bayRect.bay}: ${occupancy}`;
    const common = `data-enclosure-id="${escapeXml(enclosure.id)}" data-bay="${bayRect.bay}"${detail ? ` aria-label="${escapeXml(bayName)}" tabindex="0" role="button"` : ""}`;
    const inset = { x: bayRect.x + 0.4, y: bayRect.y + 0.4, w: bayRect.w - 0.8, h: bayRect.h - 0.8 };
    const vertical = layout.orientation === "vertical";
    if (bay?.occupancy !== "occupied") {
      const empty = bay?.occupancy === "empty";
      parts.push(
        `<g class="${empty ? "bay-empty" : "bay-unknown"}${selected ? " selected" : ""}" ${common}>` +
          rect(inset, empty ? 'fill="#0b0d10" stroke="#1c2026" stroke-width="0.4" rx="0.9"' : 'fill="url(#bay-unknown-hatch)" stroke="#2b313a" stroke-width="0.4" rx="0.9"') +
          (detail && !layout.drawers.length ? `<text x="${n(inset.x + 2.5)}" y="${n(inset.y + Math.min(8, inset.h * 0.42))}" fill="#64748b" font-size="${vertical ? 4.5 : 6}">${bayRect.bay}</text>` : "") +
          "</g>",
      );
      return;
    }
    parts.push(`<g class="drive-bay${selected ? " selected" : ""}" ${common}>`);
    if (disk) parts.push(`<title>${escapeXml(diskTitle(disk))}</title>`);
    if (layout.drawers.length) {
      parts.push(rect(inset, `fill="${diskColor(disk, showHealth)}" rx="0.6"`));
    } else {
      const handle = vertical
        ? { x: inset.x + inset.w * 0.29, y: inset.y + inset.h * 0.2, w: inset.w * 0.42, h: inset.h * 0.62 }
        : { x: inset.x + inset.w * 0.1, y: inset.y + inset.h * 0.48, w: inset.w * 0.64, h: inset.h * 0.3 };
      const led = vertical
        ? { x: inset.x + inset.w / 2 - 1.3, y: inset.y + 1.5, w: 2.6, h: 2.6 }
        : { x: inset.x + inset.w - 7, y: inset.y + inset.h * 0.2, w: 2.8, h: 2.8 };
      parts.push(
        rect(inset, 'fill="url(#carrier-vent)" stroke="#4d535c" stroke-width="0.4" rx="0.9"') +
          rect(handle, 'fill="#a4abb3" stroke="#20242b" stroke-width="0.7" rx="1.4"') +
          rect({ x: handle.x + handle.w * 0.12, y: handle.y + handle.h * 0.22, w: handle.w * 0.76, h: handle.h * 0.56 }, 'fill="#626c77" rx="0.9"') +
          rect(led, `class="bay-led" fill="${diskColor(disk, showHealth)}" rx="0.4"`) +
          (detail ? `<text x="${n(inset.x + 2.5)}" y="${n(inset.y + Math.min(8, inset.h * 0.42))}" fill="#e5e7eb" font-size="${vertical ? 4.5 : 6}" font-weight="600">${bayRect.bay}</text>` : ""),
      );
    }
    parts.push("</g>");
  });

  if (!layout.bays.length && !layout.drawers.length) {
    parts.push(`<text x="${n(layout.width / 2)}" y="${n(layout.height / 2 + 3)}" fill="#94a3b8" font-size="${detail ? 9 : 8}" text-anchor="middle">${escapeXml(noBaysText)}</text>`);
  }
  return parts.join("");
}

function rearFace(enclosure: InventoryEnclosure, options: EnclosureSvgOptions): string {
  const layout = rearLayout(enclosure.spec, enclosure.rackUnits);
  const parts: string[] = [rect(layout.body, 'fill="#20242b" stroke="#3a4049" stroke-width="0.8" rx="1.5"')];
  if (!layout.modules.length) {
    parts.push(`<text x="${n(layout.width / 2)}" y="${n(layout.height / 2 + 3)}" fill="#94a3b8" font-size="9" text-anchor="middle">${escapeXml(options.labels.rearUnverified)}</text>`);
    return parts.join("");
  }
  const nodes = sortedNodes(enclosure);
  const controllerIds = layout.modules.filter((module) => module.kind === "controller").map((module) => module.id);
  const portsByNode = new Map<string, NetAppPort[]>();
  options.ports.forEach((port) => {
    const key = port.node_name?.toLowerCase();
    if (key) portsByNode.set(key, [...(portsByNode.get(key) || []), port]);
  });

  layout.modules.forEach((module) => {
    const moduleId = `${module.kind}:${module.id}`;
    const selected = options.selection?.enclosureId === enclosure.id && options.selection.moduleId === moduleId;
    const node = module.kind === "controller" ? nodes[controllerIds.indexOf(module.id)] : undefined;
    const inset = { x: module.x + 0.6, y: module.y + 0.6, w: module.w - 1.2, h: module.h - 1.2 };
    const ledColor = module.kind === "controller" ? healthColor(node?.state ?? "unknown", options.showHealth) : OFF_LED;
    const unreported = module.kind === "controller" && !node;
    const label = node ? `${module.label} · ${node.name}` : unreported ? `${module.label} ?` : module.label;
    const group: string[] = [
      `<g class="rear-module${selected ? " selected" : ""}" data-enclosure-id="${escapeXml(enclosure.id)}" data-module="${escapeXml(moduleId)}" tabindex="0" role="button">`,
      `<title>${escapeXml(label)}</title>`,
      rect(inset, `fill="${unreported ? "url(#bay-unknown-hatch)" : "#353b43"}" stroke="#4b525c" stroke-width="0.6" rx="1.2"`),
      `<circle cx="${n(inset.x + inset.w - 6)}" cy="${n(inset.y + 6)}" r="2.2" fill="${ledColor}"/>`,
      `<text x="${n(inset.x + 4)}" y="${n(inset.y + Math.min(11, inset.h * 0.3))}" fill="#e2e8f0" font-size="${module.kind === "psu" ? 6 : 8}" font-weight="600">${escapeXml(module.kind === "psu" ? module.label : label)}</text>`,
    ];
    if (module.kind === "psu") {
      const radius = Math.min(inset.w, inset.h) * 0.3;
      group.push(`<circle cx="${n(inset.x + inset.w / 2)}" cy="${n(inset.y + inset.h * 0.56)}" r="${n(radius)}" fill="url(#vent-pattern)" stroke="#5b636d" stroke-width="0.6"/>`);
    } else if (!unreported) {
      group.push(rect({ x: inset.x + inset.w * 0.66, y: inset.y + inset.h * 0.2, w: inset.w * 0.28, h: inset.h * 0.6 }, 'fill="url(#vent-pattern)"'));
      group.push(rect({ x: inset.x + inset.w * 0.25, y: inset.y + inset.h - Math.min(inset.h * 0.14, 8) - 1.5, w: inset.w * 0.5, h: Math.min(inset.h * 0.14, 8) }, 'fill="#8c939b" rx="1"'));
    }
    group.push("</g>");
    parts.push(group.join(""));

    if (module.kind === "controller" && node && options.showNetwork) {
      const ports = [...(portsByNode.get(node.name.toLowerCase()) || [])].sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true }));
      const sockets = controllerPortLayout(module, ports.length);
      ports.forEach((port, index) => {
        const { x, y, w: portW, h: portH } = sockets[index];
        const portSelected = options.selection?.moduleId === `port:${port.uuid}`;
        parts.push(
          `<g class="port${portSelected ? " selected" : ""}" data-enclosure-id="${escapeXml(enclosure.id)}" data-module="${escapeXml(`port:${port.uuid}`)}" tabindex="0" role="button">` +
            `<title>${escapeXml(`${port.name} · ${port.state}${port.speed_gbps === undefined ? "" : ` · ${port.speed_gbps} Gbps`}`)}</title>` +
            rect(sockets[index], 'fill="#07080a" stroke="#929ba5" stroke-width="0.8" rx="0.6"') +
            `<circle cx="${n(x + portW - 1.8)}" cy="${n(y - 1.8)}" r="1.2" fill="${options.showHealth ? PORT_COLORS[port.state] : OFF_LED}"/>` +
            (portH >= 6 ? `<text x="${n(x + portW / 2)}" y="${n(y + portH + 4.2)}" fill="#cbd5e1" font-size="3.4" text-anchor="middle">${escapeXml(port.name)}</text>` : "") +
            "</g>",
        );
      });
    }
  });
  return parts.join("");
}

function defs(): string {
  return `<defs>
    <pattern id="bay-unknown-hatch" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <rect width="4" height="4" fill="#1c2128"/><rect width="1.4" height="4" fill="#2a313a"/>
    </pattern>
    <pattern id="vent-pattern" width="3" height="3" patternUnits="userSpaceOnUse">
      <rect width="3" height="3" fill="#4a515a"/><circle cx="1.5" cy="1.5" r="0.9" fill="#0b0d10"/>
    </pattern>
    <pattern id="carrier-vent" width="2.6" height="2.6" patternUnits="userSpaceOnUse">
      <rect width="2.6" height="2.6" fill="#3a3f47"/><circle cx="1.3" cy="1.3" r="0.72" fill="#15191e"/>
    </pattern>
  </defs>`;
}

/** Front elevation of the whole rack. Built from the same inventory and rack layout as the 3D view. */
export function renderRackSvg(enclosures: InventoryEnclosure[], rack: RackLayout, options: RackSvgOptions): string {
  const compact = options.compact === true;
  const header = compact ? 44 : 70;
  const usable = rack.rackUnits * RACK_UNIT_MM;
  const top = header + 24;
  const height = top + usable + 24 + PLINTH_MM + 16;
  const width = RACK_WIDTH_MM + (compact ? 0 : LABEL_COLUMN_MM) + 20;
  const rackX = 10;
  const panelX = rackX + (RACK_WIDTH_MM - 482.6) / 2;
  const parts: string[] = [defs()];

  parts.push(`<text x="${rackX}" y="30" fill="var(--primary-text-color, #f8fafc)" font-size="24" font-weight="700">${escapeXml(options.labels.title)}</text>`);
  if (!compact) parts.push(`<text x="${rackX}" y="58" fill="var(--secondary-text-color, #94a3b8)" font-size="17">${escapeXml(options.labels.layoutNote)}</text>`);

  parts.push(rect({ x: rackX, y: top - 24, w: RACK_WIDTH_MM, h: usable + 48 + PLINTH_MM }, 'fill="#15181c" stroke="#2b3038" stroke-width="2" rx="4"'));
  parts.push(rect({ x: rackX + 22, y: top, w: RACK_WIDTH_MM - 44, h: usable }, 'fill="#090b0e"'));
  parts.push(rect({ x: rackX, y: top + usable + 24, w: RACK_WIDTH_MM, h: PLINTH_MM }, 'fill="#0e1013" rx="3"'));
  [rackX + 22, rackX + RACK_WIDTH_MM - 22 - RAIL_WIDTH_MM].forEach((railX, side) => {
    parts.push(rect({ x: railX, y: top, w: RAIL_WIDTH_MM, h: usable }, 'fill="#8d949c"'));
    for (let u = 0; u < rack.rackUnits; u += 1) {
      const uTop = top + u * RACK_UNIT_MM;
      parts.push(`<line x1="${n(railX)}" x2="${n(railX + RAIL_WIDTH_MM)}" y1="${n(uTop + RACK_UNIT_MM)}" y2="${n(uTop + RACK_UNIT_MM)}" stroke="#6b737b" stroke-width="0.6"/>`);
      [0.17, 0.5, 0.83].forEach((fraction) => {
        parts.push(rect({ x: railX + (side === 0 ? 24 : 6), y: uTop + fraction * RACK_UNIT_MM - 4.5, w: 9, h: 9 }, 'fill="#0b0d10"'));
      });
      if (side === 0) {
        parts.push(`<text x="${n(railX + 11)}" y="${n(uTop + RACK_UNIT_MM / 2 + 5)}" fill="#f8fafc" font-size="14" font-weight="700" text-anchor="middle">${rack.rackUnits - u}</text>`);
      }
    }
  });

  rack.placements.forEach((placement) => {
    const enclosure = enclosures.find((candidate) => candidate.id === placement.enclosureId);
    if (!enclosure) return;
    const layout = frontLayout(enclosure.spec, enclosure.rackUnits, enclosure.baysFromSpec ? undefined : enclosure.bays.map((bay) => bay.bay));
    const slotTop = top + (rack.rackUnits - (placement.bottomU + placement.heightU - 1)) * RACK_UNIT_MM;
    const y = slotTop + (placement.heightU * RACK_UNIT_MM - layout.height) / 2;
    const selected = options.selection?.enclosureId === enclosure.id;
    const name = options.labels.enclosureName(enclosure);
    parts.push(
      `<g class="enclosure${selected ? " selected" : ""}" data-enclosure-id="${escapeXml(enclosure.id)}" tabindex="0" role="button" aria-label="${escapeXml(name)}" transform="translate(${n(panelX)} ${n(y)})">` +
        `<title>${escapeXml(name)}</title>` +
        frontFace(enclosure, layout, options.showHealth, false, null, options.labels.noBays(enclosure)) +
        (selected ? rect({ x: -3, y: -3, w: layout.width + 6, h: layout.height + 6 }, `fill="none" stroke="${ACCENT_COLOR}" stroke-width="3" rx="3"`) : "") +
        "</g>",
    );

    if (compact) return;
    const labelX = rackX + RACK_WIDTH_MM + 24;
    const centerY = slotTop + (placement.heightU * RACK_UNIT_MM) / 2;
    const rows = enclosure.rackUnits >= 3 ? 2 : 1;
    const textY = rows === 2 ? centerY - 4 : centerY + 7;
    parts.push(`<line x1="${n(rackX + RACK_WIDTH_MM + 2)}" x2="${n(labelX - 6)}" y1="${n(centerY)}" y2="${n(centerY)}" stroke="#475569" stroke-width="1.2" stroke-dasharray="4 3"/>`);
    parts.push(`<circle cx="${n(labelX + 7)}" cy="${n(textY - 7)}" r="6" fill="${healthColor(enclosure.health, options.showHealth)}"/>`);
    parts.push(
      `<text class="enclosure-label" data-enclosure-id="${escapeXml(enclosure.id)}" x="${n(labelX + 20)}" y="${n(textY)}" fill="var(--primary-text-color, #f8fafc)" font-size="19" font-weight="700">${escapeXml(name)}</text>`,
    );
    if (rows === 2) {
      parts.push(`<text x="${n(labelX + 20)}" y="${n(textY + 24)}" fill="var(--secondary-text-color, #94a3b8)" font-size="15">${escapeXml(options.labels.enclosureSub(enclosure, placement))}</text>`);
    }
  });

  return `<svg class="rack-svg" viewBox="0 0 ${n(width)} ${n(height)}" width="100%" role="group" aria-label="${escapeXml(options.labels.title)}">${parts.join("")}</svg>`;
}

/** Detailed front or rear view of one enclosure. */
export function renderEnclosureSvg(enclosure: InventoryEnclosure, options: EnclosureSvgOptions): string {
  const layout = frontLayout(enclosure.spec, enclosure.rackUnits, enclosure.baysFromSpec ? undefined : enclosure.bays.map((bay) => bay.bay));
  const margin = 12;
  const header = 26 + options.labels.notes.length * 11;
  const width = layout.width + margin * 2;
  const height = header + layout.height + margin * 2;
  const face = options.face === "front"
    ? frontFace(enclosure, layout, options.showHealth, true, options.selection, options.labels.noBays, options.labels)
    : rearFace(enclosure, options);
  const notes = options.labels.notes
    .map((note, index) => `<text x="${margin}" y="${30 + index * 11}" fill="#f59e0b" font-size="8">${escapeXml(note)}</text>`)
    .join("");
  return `<svg class="enclosure-svg" viewBox="0 0 ${n(width)} ${n(height)}" width="100%" role="group" aria-label="${escapeXml(options.labels.title)}">
    ${defs()}
    <text x="${margin}" y="17" fill="var(--primary-text-color, #f8fafc)" font-size="11" font-weight="700">${escapeXml(options.labels.title)}</text>
    ${notes}
    <g transform="translate(${margin} ${n(header + margin)})">${face}</g>
  </svg>`;
}
