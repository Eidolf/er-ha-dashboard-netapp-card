import { BayGridSpec, HardwareSpec, RACK_PANEL_WIDTH_MM, RACK_UNIT_MM, RearModuleKind } from "./specs";

/** Rectangle in millimetres. Origin is the top-left corner of the face, y grows downwards. */
export interface Rect {
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface BayRect extends Rect {
  bay: number;
  row: number;
  column: number;
  drawer?: number;
}

export interface FrontLayout {
  width: number;
  height: number;
  ears: [Rect, Rect];
  body: Rect;
  bayArea: Rect;
  bays: BayRect[];
  orientation: "horizontal" | "vertical";
  drawers: Rect[];
  /** True when the bay arrangement is not verified for this model. */
  schematic: boolean;
}

export interface RearModuleRect extends Rect {
  kind: RearModuleKind;
  id: string;
  label: string;
}

export interface RearLayout {
  width: number;
  height: number;
  body: Rect;
  modules: RearModuleRect[];
  /** True when module positions and sizes are not verified for this model (always drawn approximately). */
  schematic: boolean;
  /** True when the module arrangement (which module sits where) is documented by NetApp. */
  arrangementVerified: boolean;
}

/** Schematic sockets in the left part of a controller face, clear of the handle and vent. */
export function controllerPortLayout(module: RearModuleRect, count: number): Rect[] {
  if (!count) return [];
  const width = module.w * 0.58;
  const columns = Math.max(1, Math.floor(width / 16));
  const rows = Math.ceil(count / columns);
  const pitch = Math.min(17, (module.h * 0.48) / rows);
  const h = pitch * 0.5;
  const top = module.y + module.h * 0.49 - ((rows - 1) * pitch + h) / 2;
  return Array.from({ length: count }, (_, index) => ({
    x: module.x + 6 + (index % columns) * 16,
    y: top + Math.floor(index / columns) * pitch,
    w: 12,
    h,
  }));
}

export const EAR_WIDTH_MM = 17.8;
export const DEFAULT_DEPTH_MM = 610;
const BAY_GAP_MM = 1.4;

/** Drawn face height: the verified height, clamped so that adjacent enclosures never overlap. */
export function enclosureHeightMm(spec: HardwareSpec | null, rackUnits: number): number {
  const slot = rackUnits * RACK_UNIT_MM - 0.8;
  return Math.min(spec?.dimensionsMm?.height ?? rackUnits * RACK_UNIT_MM - 1.2, slot);
}

export function enclosureDepthMm(spec: HardwareSpec | null): { depth: number; verified: boolean } {
  return spec?.dimensionsMm ? { depth: spec.dimensionsMm.depth, verified: true } : { depth: DEFAULT_DEPTH_MM, verified: false };
}

/**
 * Picks a schematic grid for an unverified bay arrangement: the row count whose cell aspect
 * ratio is closest to a drive carrier (horizontal ~4:1 or vertical ~1:4). A verified carrier
 * orientation restricts the choice to that orientation.
 */
export function schematicGrid(count: number, area: { w: number; h: number }, orientation?: "horizontal" | "vertical"): BayGridSpec {
  let best: BayGridSpec = { rows: 1, columns: Math.max(1, count), orientation: orientation ?? "vertical", numbering: "row-major", firstBay: 0 };
  let bestScore = Number.POSITIVE_INFINITY;
  for (let rows = 1; rows <= Math.max(1, count); rows += 1) {
    const columns = Math.ceil(count / rows);
    if (rows * columns - count >= columns) continue;
    const aspect = area.w / columns / (area.h / rows);
    const horizontal = Math.abs(Math.log(aspect / 4));
    const vertical = Math.abs(Math.log(aspect / 0.25));
    const chosen = orientation ?? (horizontal <= vertical ? "horizontal" : "vertical");
    const score = (chosen === "horizontal" ? horizontal : vertical) + (rows * columns - count) * 0.05;
    if (score < bestScore) {
      bestScore = score;
      best = { rows, columns, orientation: chosen, numbering: "row-major", firstBay: 0 };
    }
  }
  return best;
}

/**
 * Front face layout.
 * @param bayNumbers bay numbers to lay out; defaults to the model's bay range. Unidentified
 *   enclosures pass only the reported bay numbers.
 */
export function frontLayout(spec: HardwareSpec | null, rackUnits: number, bayNumbers?: number[]): FrontLayout {
  const width = RACK_PANEL_WIDTH_MM;
  const height = enclosureHeightMm(spec, rackUnits);
  const body: Rect = { x: EAR_WIDTH_MM, y: 0, w: width - EAR_WIDTH_MM * 2, h: height };
  const ears: [Rect, Rect] = [
    { x: 0, y: 0, w: EAR_WIDTH_MM, h: height },
    { x: width - EAR_WIDTH_MM, y: 0, w: EAR_WIDTH_MM, h: height },
  ];
  const inset = Math.min(6, height * 0.07);
  const bayArea: Rect = { x: body.x + 6, y: inset, w: body.w - 12, h: height - inset * 2 };
  const numbers = bayNumbers ?? (spec ? Array.from({ length: spec.bays.count }, (_, index) => index) : []);
  const drawersSpec = spec?.bays.drawers;

  if (drawersSpec) {
    const drawerHeight = (bayArea.h - BAY_GAP_MM * (drawersSpec.count - 1)) / drawersSpec.count;
    const drawers = Array.from({ length: drawersSpec.count }, (_, index) => ({
      x: bayArea.x,
      y: bayArea.y + index * (drawerHeight + BAY_GAP_MM),
      w: bayArea.w,
      h: drawerHeight,
    }));
    const slotWidth = (bayArea.w - 24) / drawersSpec.slotsPerDrawer;
    const bays: BayRect[] = numbers.map((bay) => {
      const drawerIndex = Math.floor(bay / drawersSpec.slotsPerDrawer);
      const slot = bay % drawersSpec.slotsPerDrawer;
      const drawer = drawers[Math.min(drawerIndex, drawers.length - 1)];
      return {
        bay,
        row: drawerIndex,
        column: slot,
        drawer: drawerIndex + drawersSpec.firstDrawer,
        x: drawer.x + 12 + slot * slotWidth + 0.6,
        y: drawer.y + drawer.h * 0.55,
        w: slotWidth - 1.2,
        h: drawer.h * 0.3,
      };
    });
    return { width, height, ears, body, bayArea, bays, orientation: "vertical", drawers, schematic: true };
  }

  const verifiedGrid = spec?.bays.grid && !bayNumbers ? spec.bays.grid : undefined;
  const grid = verifiedGrid ?? schematicGrid(numbers.length, bayArea, bayNumbers ? undefined : spec?.bays.orientation);
  const cellW = (bayArea.w - BAY_GAP_MM * (grid.columns - 1)) / grid.columns;
  const cellH = (bayArea.h - BAY_GAP_MM * (grid.rows - 1)) / grid.rows;
  const ordered = verifiedGrid ? numbers : [...numbers].sort((a, b) => a - b);
  const bays: BayRect[] = ordered.map((bay, index) => {
    const position = verifiedGrid ? bay - verifiedGrid.firstBay : index;
    const row = Math.floor(position / grid.columns);
    const column = position % grid.columns;
    return {
      bay,
      row,
      column,
      x: bayArea.x + column * (cellW + BAY_GAP_MM),
      y: bayArea.y + row * (cellH + BAY_GAP_MM),
      w: cellW,
      h: cellH,
    };
  });
  return { width, height, ears, body, bayArea, bays, orientation: grid.orientation, drawers: [], schematic: !verifiedGrid };
}

/**
 * Rear face layout, drawn as seen when standing behind the rack.
 *
 * Module sizes are never verified, so the layout is always approximate. When NetApp documents
 * the arrangement (`spec.rear`) it is followed; otherwise a schematic arrangement is built only
 * from verified module counts (controllers/IOMs stacked in the centre, PSUs at the sides).
 */
export function rearLayout(spec: HardwareSpec | null, rackUnits: number): RearLayout {
  const width = RACK_PANEL_WIDTH_MM;
  const height = enclosureHeightMm(spec, rackUnits);
  const body: Rect = { x: EAR_WIDTH_MM, y: 0, w: width - EAR_WIDTH_MM * 2, h: height };
  const toRect = (x: number, y: number, w: number, h: number): Rect => ({
    x: body.x + x * body.w,
    y: body.y + y * body.h,
    w: w * body.w,
    h: h * body.h,
  });

  const modules: RearModuleRect[] = [];
  const centralCount = spec?.controllers?.count ?? spec?.ioModules?.count ?? 0;
  const centralKind: RearModuleKind = spec?.kind === "controller-chassis" ? "controller" : "iom";
  const psuCount = spec?.rear?.psuSlots ?? spec?.powerSupplies?.count ?? 0;
  const lettersVerified = spec?.rear?.moduleLettersVerified === true;
  const centralLabel = (index: number) => {
    const letter = String.fromCharCode(65 + index);
    if (centralKind === "iom") return lettersVerified ? `IOM ${letter}` : `IOM ${index + 1}`;
    return lettersVerified ? `Controller ${letter}` : `Controller ${index + 1}`;
  };
  const margin = 0.03;
  const gap = 0.04;
  const arrangement = spec?.rear?.arrangement ?? "central-stack";

  if (arrangement === "controllers-above-psus") {
    const controllerH = 0.56;
    const controllerW = centralCount ? (1 - margin * 2 - gap * (centralCount - 1)) / centralCount : 0;
    for (let index = 0; index < centralCount; index += 1) {
      modules.push({
        ...toRect(margin + index * (controllerW + gap), margin, controllerW, controllerH),
        kind: centralKind,
        id: String.fromCharCode(65 + index),
        label: centralLabel(index),
      });
    }
    const psuTop = margin + controllerH + gap;
    const psuW = psuCount ? (1 - margin * 2 - gap * (psuCount - 1)) / psuCount : 0;
    for (let index = 0; index < psuCount; index += 1) {
      modules.push({
        ...toRect(margin + index * (psuW + gap), psuTop, psuW, 1 - psuTop - margin),
        kind: "psu",
        id: String(index + 1),
        label: `PSU ${index + 1}`,
      });
    }
  } else {
    const sideWidth = psuCount ? 0.16 : 0;
    const centralX = margin + (psuCount ? sideWidth + margin : 0);
    const centralW = 1 - centralX * 2;
    const moduleH = centralCount ? (1 - margin * 2 - gap * (centralCount - 1)) / centralCount : 0;
    for (let index = 0; index < centralCount; index += 1) {
      modules.push({
        ...toRect(centralX, margin + index * (moduleH + gap), centralW, moduleH),
        kind: centralKind,
        id: String.fromCharCode(65 + index),
        label: centralLabel(index),
      });
    }
    const rows = Math.ceil(psuCount / 2);
    const psuH = rows ? (1 - margin * 2 - gap * (rows - 1)) / rows : 0;
    for (let index = 0; index < psuCount; index += 1) {
      const left = index % 2 === 0;
      const row = Math.floor(index / 2);
      modules.push({
        ...toRect(left ? margin : 1 - margin - sideWidth, margin + row * (psuH + gap), sideWidth, psuH),
        kind: "psu",
        id: String(index + 1),
        label: `PSU ${index + 1}`,
      });
    }
  }
  return { width, height, body, modules, schematic: true, arrangementVerified: Boolean(spec?.rear) };
}
