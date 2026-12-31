/**
 * Verified NetApp hardware registry.
 *
 * Every value here must come from a cited NetApp-authored source. Aspects that could not be
 * verified are left undefined and listed in `unverified`; renderers then draw a clearly
 * labelled schematic instead of claiming a physical arrangement.
 */

export type EnclosureKind = "controller-chassis" | "disk-shelf";
export type DriveFormFactor = "2.5" | "3.5";

export interface SourceRef {
  title: string;
  url: string;
}

export interface BayGridSpec {
  rows: number;
  columns: number;
  /** Carrier orientation as seen from the front. */
  orientation: "horizontal" | "vertical";
  /** Bays are numbered left-to-right, then top-to-bottom, starting at `firstBay`. */
  numbering: "row-major";
  firstBay: number;
}

export interface BaySpec {
  count: number;
  formFactor?: DriveFormFactor;
  /** Verified carrier orientation when the full grid is not verified. */
  orientation?: "horizontal" | "vertical";
  /** Front-accessed drawers (DS460C). Bays are not visible from the front in this case. */
  drawers?: { count: number; slotsPerDrawer: number; firstDrawer: number };
  /** Verified front grid. Undefined when the physical arrangement is not verified. */
  grid?: BayGridSpec;
}

export type RearModuleKind = "controller" | "iom" | "psu";

/**
 * Verified rear arrangement (topology only; NetApp sources do not give module dimensions):
 * - `central-stack`: controllers / IOMs stacked in the centre, power supplies on both sides
 * - `controllers-above-psus`: controllers side by side above side-by-side power supplies
 */
export interface RearSpec {
  arrangement: "central-stack" | "controllers-above-psus";
  /** Number of power supply bays. The installed count may be lower and is not reported. */
  psuSlots?: number;
  /** Whether the central module letters (A on top) are verified. */
  moduleLettersVerified?: boolean;
}

export interface HardwareSpec {
  id: string;
  displayName: string;
  family: string;
  kind: EnclosureKind;
  /** Model strings as reported by ONTAP (compared case-insensitively, whitespace ignored). */
  modelNames: string[];
  rackUnits: number;
  /** External dimensions in millimetres when verified. */
  dimensionsMm?: { height: number; width: number; depth: number };
  bays: BaySpec;
  controllers?: { count: number; haPairInChassis: boolean };
  /**
   * Shelf number (the middle part of `stack.shelf.bay`) of the disks inside a controller chassis,
   * only when documented by NetApp.
   */
  internalShelfNumber?: string;
  ioModules?: { count: number; type: string };
  powerSupplies?: { count: number };
  rear?: RearSpec;
  sources: SourceRef[];
  unverified: string[];
}

const INCH = 25.4;

const SOURCES = {
  fas2500Datasheet: {
    title: "NetApp FAS2500 Series datasheet (p. 4)",
    url: "https://www.zones.com/images/pdf/ds-netapp-fas2500-series.pdf",
  },
  fas2500Specs: {
    title: "NetApp FAS2500 technical specifications (archived netapp.com)",
    url: "https://web.archive.org/web/20181112194956id_/https://www.netapp.com/us/products/storage-systems/hybrid-flash-array/fas2500.aspx",
  },
  fas2554Poster: {
    title: "NetApp FAS2554 installation and setup instructions (poster)",
    url: "https://www.manua.ls/netapp/fas2554/manual?p=2",
  },
  fas2552Poster: {
    title: "NetApp FAS2552 installation and setup instructions (poster)",
    url: "https://www.manua.ls/netapp/fas2552/manual?p=2",
  },
  fas2520Poster: {
    title: "NetApp FAS2520 installation and setup instructions (poster)",
    url: "https://www.manua.ls/netapp/fas2520/manual?p=2",
  },
  internalShelfId: {
    title: "NetApp KB: best practices of shelf numbering (internal shelf is ID 0)",
    url: "https://kb.netapp.com/on-prem/ontap/OHW/OHW-KBs/What_are_the_best_practices_of_shelf_numbering_for_attaching_SAS_shelves_to_a_storage_system",
  },
  shelfSpecs: {
    title: "NetApp disk shelf specifications (DS212C, DS224C, DS460C, DS2246, DS4246)",
    url: "https://hwstoragesolution.com/uploads/DS212C,%20DS224C%20%26%20DS460C.pdf",
  },
  diskShelfOverview: {
    title: "NetApp DS2246 disk shelf overview",
    url: "https://docs.netapp.com/p/ontap-systems/platforms/Disk-Shelf-Overview.pdf",
  },
  ds424xOverview: {
    title: "NetApp DS4243 and DS4246 disk shelf overview",
    url: "https://docs.netapp.com/p/ontap-systems/platforms/Ds4243-And-Ds4246-Disk-Shelf-Overview.pdf",
  },
  sas3Leds: {
    title: "NetApp SAS3 shelves: monitor LEDs",
    url: "https://docs.netapp.com/us-en/ontap-systems/sas3/service-monitor-leds.html",
  },
  sas3Psu: {
    title: "NetApp SAS3 shelves: hot-swap a power supply",
    url: "https://docs.netapp.com/us-en/ontap-systems/sas3/service-hot-swap-power-supply.html",
  },
  ds2xxcDrive: {
    title: "NetApp DS224C/DS212C: hot-swap a drive",
    url: "https://docs.netapp.com/us-en/ontap-systems/sas3/service-hot-swap-drive-ds224c-ds212c.html",
  },
  ds460cDrive: {
    title: "NetApp DS460C: hot-swap a drive",
    url: "https://docs.netapp.com/us-en/ontap-systems/sas3/service-hot-swap-drive-ds460c.html",
  },
  shelfProductIds: {
    title: "NetApp KB: shelf product IDs and modules in ONTAP",
    url: "https://kb.netapp.com/on-prem/ontap/OHW/OHW-KBs/How_do_shelf_product_IDs_and_modules_in_ONTAP_map_to_a_model_of_a_shelf_or_storage_system_with_embedded_storage",
  },
} satisfies Record<string, SourceRef>;

// NetApp's shelfProductIds table: the same product (e.g. DS4246) can have
// an external IOM6 or an embedded IOM6E. The product ID alone is not enough.
const EMBEDDED_MODULES = new Set(["IOM6E", "IOM12E", "IOM12F", "IOM12G", "NSM8E", "NSM16E", "PSM3E"]);
const EXTERNAL_MODULES = new Set(["IOM3", "IOM6", "IOM12", "IOM12B", "NSM100", "NSM100B", "NSM140"]);

export function embeddedShelfModule(moduleType: string | undefined): boolean | undefined {
  const type = moduleType?.trim().toUpperCase();
  if (!type) return undefined;
  if (EMBEDDED_MODULES.has(type)) return true;
  if (EXTERNAL_MODULES.has(type)) return false;
  return undefined;
}

const DS424X_GRID: BayGridSpec = { rows: 6, columns: 4, orientation: "horizontal", numbering: "row-major", firstBay: 0 };
const DS2246_GRID: BayGridSpec = { rows: 1, columns: 24, orientation: "vertical", numbering: "row-major", firstBay: 0 };
const FAS2500_FRONT_UNVERIFIED = ["drive form factor", "front bay grid and numbering", "controller A/B position labels", "rear module dimensions"];

export const HARDWARE_SPECS: HardwareSpec[] = [
  {
    id: "FAS2554",
    displayName: "NetApp FAS2554",
    family: "FAS2500",
    kind: "controller-chassis",
    modelNames: ["FAS2554"],
    rackUnits: 4,
    dimensionsMm: { height: 179, width: 447, depth: 560 },
    bays: { count: 24 },
    controllers: { count: 2, haPairInChassis: true },
    internalShelfNumber: "0",
    powerSupplies: { count: 4 },
    rear: { arrangement: "central-stack", psuSlots: 4 },
    sources: [SOURCES.fas2500Datasheet, SOURCES.fas2500Specs, SOURCES.fas2554Poster, SOURCES.internalShelfId, SOURCES.shelfProductIds],
    unverified: [...FAS2500_FRONT_UNVERIFIED, "power supply numbering", "FAS2500-specific internal shelf ID (general NetApp guidance: ID 0)"],
  },
  {
    id: "FAS2552",
    displayName: "NetApp FAS2552",
    family: "FAS2500",
    kind: "controller-chassis",
    modelNames: ["FAS2552"],
    rackUnits: 2,
    dimensionsMm: { height: 85, width: 447, depth: 480 },
    bays: { count: 24 },
    controllers: { count: 2, haPairInChassis: true },
    internalShelfNumber: "0",
    powerSupplies: { count: 2 },
    rear: { arrangement: "controllers-above-psus", psuSlots: 2 },
    sources: [SOURCES.fas2500Datasheet, SOURCES.fas2500Specs, SOURCES.fas2552Poster, SOURCES.internalShelfId],
    unverified: [...FAS2500_FRONT_UNVERIFIED, "FAS2500-specific internal shelf ID (general NetApp guidance: ID 0)"],
  },
  {
    id: "FAS2520",
    displayName: "NetApp FAS2520",
    family: "FAS2500",
    kind: "controller-chassis",
    modelNames: ["FAS2520"],
    rackUnits: 2,
    dimensionsMm: { height: 87.6, width: 447, depth: 508 },
    bays: { count: 12 },
    controllers: { count: 2, haPairInChassis: true },
    internalShelfNumber: "0",
    powerSupplies: { count: 2 },
    rear: { arrangement: "controllers-above-psus", psuSlots: 2 },
    sources: [SOURCES.fas2500Datasheet, SOURCES.fas2500Specs, SOURCES.fas2520Poster, SOURCES.internalShelfId],
    unverified: [...FAS2500_FRONT_UNVERIFIED, "FAS2500-specific internal shelf ID (general NetApp guidance: ID 0)"],
  },
  {
    id: "DS4246",
    displayName: "NetApp DS4246",
    family: "DS424x",
    kind: "disk-shelf",
    modelNames: ["DS4246"],
    rackUnits: 4,
    dimensionsMm: { height: 7 * INCH, width: 19 * INCH, depth: 24 * INCH },
    bays: { count: 24, formFactor: "3.5", grid: DS424X_GRID },
    ioModules: { count: 2, type: "IOM6" },
    rear: { arrangement: "central-stack", psuSlots: 4, moduleLettersVerified: true },
    sources: [SOURCES.shelfSpecs, SOURCES.ds424xOverview],
    unverified: ["installed power supply count (four PSU bays)", "rear module dimensions"],
  },
  {
    id: "DS4243",
    displayName: "NetApp DS4243",
    family: "DS424x",
    kind: "disk-shelf",
    modelNames: ["DS4243"],
    rackUnits: 4,
    bays: { count: 24, grid: DS424X_GRID },
    ioModules: { count: 2, type: "IOM3" },
    rear: { arrangement: "central-stack", psuSlots: 4, moduleLettersVerified: true },
    sources: [SOURCES.ds424xOverview],
    unverified: [
      "dimensions",
      "drive form factor",
      "installed power supply count (ships with two or four; two-PSU configurations use bays 1 and 4)",
      "rear module dimensions",
    ],
  },
  {
    id: "DS2246",
    displayName: "NetApp DS2246",
    family: "DS2246",
    kind: "disk-shelf",
    modelNames: ["DS2246"],
    rackUnits: 2,
    dimensionsMm: { height: 3.4 * INCH, width: 19 * INCH, depth: 19.1 * INCH },
    bays: { count: 24, formFactor: "2.5", grid: DS2246_GRID },
    ioModules: { count: 2, type: "IOM6" },
    sources: [SOURCES.shelfSpecs, SOURCES.diskShelfOverview],
    unverified: ["rear module arrangement", "power supply count"],
  },
  {
    id: "DS224C",
    displayName: "NetApp DS224C",
    family: "DS2xxC",
    kind: "disk-shelf",
    modelNames: ["DS224C", "DS224-12"],
    rackUnits: 2,
    dimensionsMm: { height: 3.4 * INCH, width: 19 * INCH, depth: 19.1 * INCH },
    bays: { count: 24, formFactor: "2.5", orientation: "vertical" },
    ioModules: { count: 2, type: "IOM12" },
    powerSupplies: { count: 2 },
    sources: [SOURCES.shelfSpecs, SOURCES.ds2xxcDrive, SOURCES.sas3Leds, SOURCES.sas3Psu, SOURCES.shelfProductIds],
    unverified: ["front bay grid and numbering direction", "rear module arrangement"],
  },
  {
    id: "DS212C",
    displayName: "NetApp DS212C",
    family: "DS2xxC",
    kind: "disk-shelf",
    modelNames: ["DS212C", "DS212-12"],
    rackUnits: 2,
    dimensionsMm: { height: 3.4 * INCH, width: 19 * INCH, depth: 19.1 * INCH },
    bays: { count: 12, formFactor: "3.5", orientation: "horizontal" },
    ioModules: { count: 2, type: "IOM12" },
    powerSupplies: { count: 2 },
    sources: [SOURCES.shelfSpecs, SOURCES.ds2xxcDrive, SOURCES.sas3Leds, SOURCES.sas3Psu, SOURCES.shelfProductIds],
    unverified: ["front bay grid and numbering", "rear module arrangement"],
  },
  {
    id: "DS460C",
    displayName: "NetApp DS460C",
    family: "DS460C",
    kind: "disk-shelf",
    modelNames: ["DS460C", "DS46012", "DS460-12"],
    rackUnits: 4,
    dimensionsMm: { height: 7 * INCH, width: 19 * INCH, depth: 36 * INCH },
    bays: { count: 60, drawers: { count: 5, slotsPerDrawer: 12, firstDrawer: 1 } },
    ioModules: { count: 2, type: "IOM12" },
    powerSupplies: { count: 2 },
    sources: [SOURCES.shelfSpecs, SOURCES.ds460cDrive, SOURCES.shelfProductIds],
    unverified: ["slot ordering inside drawers", "rear module arrangement"],
  },
];

function normalizeModel(model: string): string {
  return model.replace(/\s+/g, "").toUpperCase();
}

/** Exact model lookup. Never infers a model from bay or disk counts. */
export function findHardwareSpec(model: string | undefined | null): HardwareSpec | null {
  if (!model) return null;
  const normalized = normalizeModel(model);
  return HARDWARE_SPECS.find((spec) => spec.modelNames.some((name) => normalizeModel(name) === normalized)) ?? null;
}

export const RACK_UNIT_MM = 44.45;
export const RACK_PANEL_WIDTH_MM = 482.6;
