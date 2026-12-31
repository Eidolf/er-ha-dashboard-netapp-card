import { NetAppOntapCardConfig } from "../types";
import { InventoryEnclosure } from "./inventory";

export type PlacementSource = "configured" | "automatic";

export interface RackPlacement {
  enclosureId: string;
  /** Lowest occupied rack unit (1-based, counted from the bottom). */
  bottomU: number;
  heightU: number;
  source: PlacementSource;
}

export type RackWarningCode = "position-invalid" | "position-overlap" | "rack-too-small";

export interface RackWarning {
  code: RackWarningCode;
  enclosureId?: string;
}

export interface RackLayout {
  rackUnits: number;
  rackUnitsSource: PlacementSource;
  /** `automatic` when no position was configured: the layout is not the physical installation. */
  mode: "configured" | "automatic" | "mixed";
  placements: RackPlacement[];
  warnings: RackWarning[];
}

export const STANDARD_RACK_SIZES = [12, 18, 24, 27, 32, 37, 42, 45, 47, 48];
const AUTO_BOTTOM_U = 2;
const MAX_RENDER_RACK_UNITS = 60;

function overlaps(a: { bottomU: number; heightU: number }, b: { bottomU: number; heightU: number }): boolean {
  return a.bottomU < b.bottomU + b.heightU && b.bottomU < a.bottomU + a.heightU;
}

function validRackUnits(value: unknown): number | null {
  return typeof value === "number" && Number.isInteger(value) && value >= 4 && value <= 60 ? value : null;
}

/**
 * Places enclosures in a rack. Configured positions (`rack_positions`) are used as-is when valid;
 * all other enclosures are placed automatically (controller chassis first from the bottom, then
 * disk shelves in shelf ID order).
 */
export function layoutRack(enclosures: InventoryEnclosure[], config: NetAppOntapCardConfig): RackLayout {
  const configuredUnits = validRackUnits(config.rack_units);
  const positions = config.rack_positions || {};
  const warnings: RackWarning[] = [];
  const placements: RackPlacement[] = [];

  enclosures.forEach((enclosure) => {
    const bottomU = positions[enclosure.id];
    if (bottomU === undefined) return;
    const candidate = { enclosureId: enclosure.id, bottomU, heightU: enclosure.rackUnits, source: "configured" as const };
    const outOfRange = !Number.isInteger(bottomU) || bottomU < 1 ||
      bottomU + enclosure.rackUnits - 1 > MAX_RENDER_RACK_UNITS ||
      (configuredUnits !== null && bottomU + enclosure.rackUnits - 1 > configuredUnits);
    if (outOfRange) {
      warnings.push({ code: "position-invalid", enclosureId: enclosure.id });
      return;
    }
    if (placements.some((placement) => overlaps(placement, candidate))) {
      warnings.push({ code: "position-overlap", enclosureId: enclosure.id });
      return;
    }
    placements.push(candidate);
  });

  const automatic = enclosures
    .filter((enclosure) => !placements.some((placement) => placement.enclosureId === enclosure.id))
    .sort((a, b) => (a.kind === b.kind ? 0 : a.kind === "controller-chassis" ? -1 : 1));
  automatic.forEach((enclosure) => {
    const candidate = { enclosureId: enclosure.id, bottomU: AUTO_BOTTOM_U, heightU: enclosure.rackUnits, source: "automatic" as const };
    while (placements.some((placement) => overlaps(placement, candidate))) candidate.bottomU += 1;
    placements.push(candidate);
  });

  const topU = placements.reduce((top, placement) => Math.max(top, placement.bottomU + placement.heightU - 1), 0);
  let rackUnits = configuredUnits ?? (STANDARD_RACK_SIZES.find((size) => size >= topU + 2) ?? topU + 2);
  if (configuredUnits !== null && topU > configuredUnits) {
    warnings.push({ code: "rack-too-small" });
    rackUnits = topU;
  }

  const configuredCount = placements.filter((placement) => placement.source === "configured").length;
  return {
    rackUnits,
    rackUnitsSource: configuredUnits !== null ? "configured" : "automatic",
    mode: configuredCount === 0 ? "automatic" : configuredCount === placements.length ? "configured" : "mixed",
    placements,
    warnings,
  };
}
