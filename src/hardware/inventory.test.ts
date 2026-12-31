import { describe, expect, it } from "vitest";
import { NetAppDisk, NetAppOntapCardConfig } from "../types";
import { makeDisk, makeDiscovery, makeNode } from "./test-fixtures";
import { buildInventory, inventorySignature } from "./inventory";
import { frontLayout, rearLayout } from "./layout";
import { layoutRack } from "./rack-layout";
import { findHardwareSpec, RACK_UNIT_MM } from "./specs";

function shelfDisks(shelf: string, count: number, node: string): NetAppDisk[] {
  return Array.from({ length: count }, (_, bay) => makeDisk(`${shelf}.${bay}`, node));
}

const config = (extra: Partial<NetAppOntapCardConfig> = {}): NetAppOntapCardConfig => ({ type: "custom:netapp-ontap-card", ...extra });

describe("buildInventory", () => {
  it("separates a FAS2554 controller chassis from two additional DS4246 shelves", () => {
    const discovery = makeDiscovery({
      nodes: [makeNode("node-01", "FAS2554", "node-02"), makeNode("node-02", "FAS2554", "node-01")],
      disks: [...shelfDisks("1.0", 24, "node-01"), ...shelfDisks("1.1", 24, "node-01"), ...shelfDisks("1.2", 20, "node-02")],
    });
    const inventory = buildInventory(discovery, config({ shelf_models: { "1.1": "DS4246", "1.2": "DS4246" } }));

    expect(inventory.enclosures.map((enclosure) => enclosure.id)).toEqual(["controller:node-01+node-02", "shelf:1.1", "shelf:1.2"]);
    const [controller, shelf1, shelf2] = inventory.enclosures;
    expect(controller.kind).toBe("controller-chassis");
    expect(controller.spec?.id).toBe("FAS2554");
    expect(controller.shelfIds).toEqual(["1.0"]);
    expect(controller.evidence.map((item) => item.code)).toEqual(
      expect.arrayContaining(["model-reported", "ha-pair-reported", "internal-shelf-documented", "controller-slots-not-reported"]),
    );
    expect(controller.bays.filter((bay) => bay.disk)).toHaveLength(24);

    expect(shelf1.kind).toBe("disk-shelf");
    expect(shelf1.spec?.id).toBe("DS4246");
    expect(shelf1.identification).toBe("configured");
    expect(shelf2.bays).toHaveLength(24);
    expect(shelf2.bays.filter((bay) => bay.disk)).toHaveLength(20);
    expect(shelf2.bays.find((bay) => bay.bay === 23)?.disk).toBeUndefined();
  });

  it("keeps an unknown controller model generic and unverified", () => {
    const inventory = buildInventory(makeDiscovery({ nodes: [makeNode("n1", "FAS9999")] }), config());
    const [enclosure] = inventory.enclosures;
    expect(enclosure.spec).toBeNull();
    expect(enclosure.identification).toBe("unidentified");
    expect(enclosure.rackUnitsVerified).toBe(false);
    expect(enclosure.evidence.map((item) => item.code)).toContain("model-not-in-registry");
  });

  it("never infers a shelf model from the disk count", () => {
    const inventory = buildInventory(
      makeDiscovery({ nodes: [makeNode("n1", "FAS9999")], disks: shelfDisks("2.3", 24, "n1") }),
      config(),
    );
    const shelf = inventory.enclosures.find((enclosure) => enclosure.id === "shelf:2.3")!;
    expect(shelf.spec).toBeNull();
    expect(shelf.baysFromSpec).toBe(false);
    expect(shelf.bays).toHaveLength(24);
    expect(shelf.evidence.map((item) => item.code)).toContain("model-not-reported");
    expect(findHardwareSpec("24 disks")).toBeNull();
  });

  it("groups two FAS2554 nodes into one chassis when HA partners are not reported", () => {
    const inventory = buildInventory(makeDiscovery({ nodes: [makeNode("a", "FAS2554"), makeNode("b", "FAS2554")] }), config());
    expect(inventory.enclosures).toHaveLength(1);
    expect(inventory.enclosures[0].evidence.map((item) => item.code)).toContain("ha-pair-inferred");
  });

  it("does not infer an HA pair when HA is disabled", () => {
    const nodes = ["a", "b"].map((name) => ({ ...makeNode(name, "FAS2554"), ha_enabled: false }));
    expect(buildInventory(makeDiscovery({ nodes }), config()).enclosures.map((item) => item.id)).toEqual(["controller:a", "controller:b"]);
  });

  it("prefers a configured internal shelf over the documented shelf ID", () => {
    const discovery = makeDiscovery({
      nodes: [makeNode("a", "FAS2554", "b"), makeNode("b", "FAS2554", "a")],
      disks: [...shelfDisks("1.0", 2, "a"), ...shelfDisks("2.5", 3, "a")],
    });
    const inventory = buildInventory(discovery, config({ internal_shelf: "2.5" }));
    expect(inventory.enclosures[0].shelfIds).toEqual(["2.5"]);
    expect(inventory.enclosures.map((enclosure) => enclosure.id)).toContain("shelf:1.0");
  });

  it("reports disks whose bay is outside the model's range instead of dropping them", () => {
    const inventory = buildInventory(
      makeDiscovery({ nodes: [makeNode("a", "FAS2554")], disks: [makeDisk("1.4.30", "a")] }),
      config({ shelf_models: { "1.4": "DS4246" } }),
    );
    const shelf = inventory.enclosures.find((enclosure) => enclosure.id === "shelf:1.4")!;
    expect(shelf.unmappedDisks.map((disk) => disk.name)).toEqual(["1.4.30"]);
    expect(shelf.evidence.map((item) => item.code)).toContain("bays-out-of-range");
  });

  it("keeps shelf records with distinct UIDs separate when names and disk locations are absent", () => {
    const inventory = buildInventory(makeDiscovery({
      nodes: [makeNode("a", "Unknown model")],
      shelves: [
        { id: "0", uid: "uid-a", model: "DS4246", state: "healthy" },
        { id: "0", uid: "uid-b", model: "DS4246", state: "healthy" },
      ],
    }), config());
    const shelves = inventory.enclosures.filter((enclosure) => enclosure.kind === "disk-shelf");
    expect(shelves).toHaveLength(2);
  });

  it("does not overwrite qualified shelf names when UIDs differ and merges repeated UIDs", () => {
    const inventory = buildInventory(makeDiscovery({
      nodes: [makeNode("a", "Unknown model")],
      shelves: [
        { id: "0", name: "1.0", uid: "uid-a", model: "DS4246", state: "healthy" },
        { id: "0", name: "1.0", uid: "uid-b", model: "DS4246", state: "degraded" },
        { id: "0", name: "1.0", uid: "uid-a", model: "DS4246", state: "error" },
      ],
    }), config());
    const shelves = inventory.enclosures.filter((enclosure) => enclosure.kind === "disk-shelf");
    expect(shelves).toHaveLength(2);
  });

  it("keeps qualified shelves with distinct UIDs unresolved when their collision-safe IDs differ", () => {
    const inventory = buildInventory(makeDiscovery({
      nodes: [makeNode("a", "FAS2554")],
      shelves: [
        { id: "0", name: "1.0", uid: "uid-a", model: "DS4246", state: "healthy" },
        { id: "0", name: "1.0", uid: "uid-b", model: "DS4246", state: "healthy" },
      ],
    }), config());

    expect(inventory.enclosures.map((enclosure) => enclosure.id)).toEqual(["controller:a"]);
    expect(inventory.enclosures[0].shelfIds).toEqual([]);
    expect(inventory.unassignedInternalShelves).toEqual(["1.0", "1.0:uid-b"]);
  });

  it("keeps duplicate unnamed reported shelf IDs ambiguous for model guidance and configuration", () => {
    const discovery = makeDiscovery({
      nodes: [makeNode("a", "FAS2554")],
      shelves: [
        { id: "0", uid: "uid-a", model: "DS4246", state: "healthy" },
        { id: "0", uid: "uid-b", model: "DS4246", state: "healthy" },
      ],
    });

    for (const options of [config(), config({ internal_shelf: "0" })]) {
      const inventory = buildInventory(discovery, options);
      expect(inventory.enclosures.map((enclosure) => enclosure.id)).toEqual(["controller:a"]);
      expect(inventory.enclosures[0].shelfIds).toEqual([]);
      expect(inventory.unassignedInternalShelves).toEqual(["0", "0:uid-b"]);
    }

    const explicitlySelected = buildInventory(discovery, config({ internal_shelf: "0:uid-b" }));
    expect(explicitlySelected.enclosures.map((enclosure) => enclosure.id)).toEqual(["controller:a", "shelf:0"]);
    expect(explicitlySelected.enclosures[0].shelfIds).toEqual(["0:uid-b"]);
  });

  it("does not complete bay occupancy when a reported occupied bay is outside the modeled range", () => {
    const inventory = buildInventory(makeDiscovery({
      nodes: [makeNode("a", "FAS2554")],
      disks: [makeDisk("1.1.1", "a")],
      shelves: [{
        id: "1.1", model: "DS4246", state: "healthy", disk_count: 1,
        bays: [{ id: 30, has_disk: true }],
      }],
    }), config());
    const shelf = inventory.enclosures.find((enclosure) => enclosure.id === "shelf:1.1")!;
    expect(shelf.diskMappingKnown).toBe(false);
    expect(shelf.bays.slice(0, 3).map((bay) => bay.occupancy)).toEqual(["unknown", "occupied", "unknown"]);
    expect(shelf.evidence.map((item) => item.code)).toContain("bays-out-of-range");
  });

  it("requires all occupied shelf bays to be mapped even when all modeled bays have reported occupancy", () => {
    const bays = Array.from({ length: 24 }, (_, id) => ({ id, has_disk: id === 1 }));
    const discovery = makeDiscovery({
      shelves: [{ id: "1.1", model: "DS4246", state: "unknown", bays: [...bays, { id: 30, has_disk: true }] }],
    });
    const shelf = buildInventory(discovery, config()).enclosures[0];
    expect(shelf.bays[1].occupancy).toBe("occupied");
    expect(shelf.diskMappingKnown).toBe(false);

    discovery.shelves[0].bays![24].has_disk = false;
    expect(buildInventory(discovery, config()).enclosures[0].diskMappingKnown).toBe(true);
  });

  it("uses model guidance for a controller that has no configured internal-shelf match", () => {
    const inventory = buildInventory(makeDiscovery({
      nodes: [
        makeNode("a", "FAS2554", "b"),
        makeNode("b", "FAS2554", "a"),
        makeNode("c", "FAS2554", "d"),
        makeNode("d", "FAS2554", "c"),
      ],
      disks: [...shelfDisks("1.0", 2, "a"), ...shelfDisks("2.0", 2, "c")],
    }), config({ internal_shelf: "1.0" }));
    expect(inventory.enclosures.find((enclosure) => enclosure.id === "controller:a+b")?.shelfIds).toEqual(["1.0"]);
    expect(inventory.enclosures.find((enclosure) => enclosure.id === "controller:c+d")?.shelfIds).toEqual(["2.0"]);
  });

  it("retains ambiguous internal-shelf candidates as unresolved", () => {
    const inventory = buildInventory(makeDiscovery({
      nodes: [makeNode("a", "FAS2554")],
      disks: [...shelfDisks("1.0", 2, "a"), ...shelfDisks("2.0", 2, "a")],
    }), config());
    expect(inventory.enclosures.map((enclosure) => enclosure.id)).toEqual(["controller:a"]);
    expect(inventory.enclosures[0].shelfIds).toEqual([]);
    expect(inventory.unassignedInternalShelves).toEqual(["1.0", "2.0"]);
  });

  it("keeps two ambiguous model-guided candidates unresolved instead of treating either as external", () => {
    const inventory = buildInventory(makeDiscovery({
      nodes: [makeNode("a", "FAS2554")],
      disks: [...shelfDisks("1.0", 2, "a"), ...shelfDisks("2.0", 2, "a")],
      shelves: [
        { id: "1", name: "1.0", state: "healthy" },
        { id: "2", name: "2.0", state: "healthy" },
      ],
    }), config({ internal_shelf: "not-a-match" }));
    expect(inventory.enclosures.map((enclosure) => enclosure.id)).toEqual(["controller:a"]);
    expect(inventory.unassignedInternalShelves).toEqual(["1.0", "2.0"]);
  });

  it("lists disks without a reported location separately", () => {
    const unplaced: NetAppDisk = { name: "NET-1.1", uid: "u1", state: "spare" };
    const inventory = buildInventory(makeDiscovery({ nodes: [makeNode("a", "FAS2554")], disks: [unplaced] }), config());
    expect(inventory.unplacedDisks).toEqual([unplaced]);
    expect(inventory.enclosures).toHaveLength(1);
  });

  it("treats an embedded IOM12E shelf record as controller-internal storage", () => {
    const discovery = makeDiscovery({
      nodes: [makeNode("a", "FAS2554", "b"), makeNode("b", "FAS2554", "a")],
      disks: shelfDisks("3.7", 4, "a"),
      shelves: [{ id: "7", model: "FAS2554", module_type: "IOM12E", state: "healthy" }],
    });
    const inventory = buildInventory(discovery, config());
    expect(inventory.enclosures).toHaveLength(1);
    expect(inventory.enclosures[0].shelfIds).toEqual(["3.7"]);
    expect(inventory.enclosures[0].evidence.map((item) => item.code)).toContain("internal-shelf-reported");
  });

  it("attaches reported internal storage to an unidentified controller without inventing a second enclosure", () => {
    const inventory = buildInventory(makeDiscovery({
      nodes: [makeNode("a", "Unknown model")],
      disks: [makeDisk("2.7.9", "a")],
      shelves: [{ id: "7", name: "2.7", internal: true, state: "degraded" }],
    }), config());
    expect(inventory.enclosures).toHaveLength(1);
    expect(inventory.enclosures[0]).toMatchObject({
      id: "controller:a", spec: null, shelfIds: ["2.7"], hardwareHealth: "degraded",
      bays: [{ bay: 9, disk: { name: "2.7.9" } }],
    });
    expect(inventory.enclosures[0].evidence.map((item) => item.code)).toContain("internal-shelf-reported");
  });

  it("never absorbs an explicitly external shelf 0, even with conflicting configuration", () => {
    const discovery = makeDiscovery({
      nodes: [makeNode("a", "FAS2554")],
      disks: [makeDisk("1.0.3", "a")],
      shelves: [{ id: "0", name: "1.0", model: "DS4246", internal: false, state: "error" }],
    });
    for (const options of [config(), config({ internal_shelf: "1.0" })]) {
      const inventory = buildInventory(discovery, options);
      expect(inventory.enclosures.map((item) => item.id)).toEqual(["controller:a", "shelf:1.0"]);
      expect(inventory.enclosures[0]).toMatchObject({ shelfIds: [], hardwareHealth: "healthy", diskMappingKnown: false });
      expect(inventory.enclosures[1].bays[3].disk?.name).toBe("1.0.3");
    }
  });

  it("distinguishes IOM6E embedded storage from an IOM6 shelf with the same product and shelf number", () => {
    const inventory = buildInventory(makeDiscovery({
      nodes: [makeNode("a", "FAS2554")],
      disks: [makeDisk("1.0.0", "a"), makeDisk("2.0.5", "a")],
      shelves: [
        { id: "0", name: "1.0", model: "DS4246", module_type: "iom6", state: "healthy" },
        { id: "0", name: "2.0", model: "DS4246", module_type: "iom6e", state: "healthy" },
      ],
    }), config());
    expect(inventory.enclosures.map((item) => item.shelfIds)).toEqual([["2.0"], ["1.0"]]);
    expect(inventory.enclosures[0].bays[5].disk?.name).toBe("2.0.5");
  });

  it("does not assign embedded storage to the first of several possible chassis", () => {
    const inventory = buildInventory(makeDiscovery({
      nodes: [makeNode("a", "FAS2554"), makeNode("b", "Other")],
      disks: [makeDisk("2.1.5", "b")],
      shelves: [
        { id: "1", name: "2.1", internal: true, state: "healthy" },
        { id: "2", name: "2.2", internal: true, state: "unknown" },
      ],
    }), config());
    expect(inventory.enclosures.map((item) => item.shelfIds)).toEqual([[], ["2.1"]]);
    expect(inventory.unassignedInternalShelves).toEqual(["2.2"]);
  });

  it("requires shelf-level evidence to call unreported bays empty, including on the controller", () => {
    const discovery = makeDiscovery({
      nodes: [makeNode("a", "FAS2554")],
      disks: [makeDisk("1.0.0", "a"), makeDisk("1.1.4", "a"), makeDisk("1.4.31", "a")],
      shelves: [
        { id: "1.0", internal: true, state: "healthy" },
        { id: "1.1", model: "DS4246", state: "healthy", disk_count: 3 },
        { id: "1.2", model: "DS4246", state: "unknown" },
        { id: "1.3", model: "DS4246", state: "healthy", disk_count: 0 },
        { id: "1.4", model: "DS4246", state: "healthy", disk_count: 1 },
      ],
    });
    const partial = buildInventory(discovery, config());
    expect(partial.enclosures.map((item) => item.diskMappingKnown)).toEqual([false, false, false, true, false]);
    expect(partial.enclosures.map((item) => item.bays[1].occupancy)).toEqual(["unknown", "unknown", "unknown", "empty", "unknown"]);
    expect(partial.enclosures[1].bays[4].disk?.name).toBe("1.1.4");

    discovery.shelves[1].disk_count = 1;
    const complete = buildInventory(discovery, config());
    expect(complete.enclosures[1].bays[1].occupancy).toBe("empty");
    expect(inventorySignature(complete)).not.toBe(inventorySignature(partial));
  });

  it("does not turn conflicting bay locations into confirmed occupancy or healthy shelf telemetry", () => {
    const inventory = buildInventory(makeDiscovery({
      disks: [makeDisk("1.1.0", "a"), makeDisk("1.1.1", "a")],
      shelves: [{ id: "1.1", model: "DS4246", state: "unknown", disk_count: 1, bays: [{ id: 0, has_disk: false }] }],
    }), config());
    const [shelf] = inventory.enclosures;
    expect(shelf.health).toBe("unknown");
    expect(shelf.unmappedDisks.map((disk) => disk.name)).toEqual(["1.1.0"]);
    expect(shelf.bays.slice(0, 3).map((bay) => bay.occupancy)).toEqual(["unknown", "occupied", "unknown"]);
  });
});

describe("layoutRack", () => {
  const discovery = makeDiscovery({
    nodes: [makeNode("node-01", "FAS2554", "node-02"), makeNode("node-02", "FAS2554", "node-01")],
    disks: [...shelfDisks("1.0", 1, "node-01"), ...shelfDisks("1.1", 1, "node-01"), ...shelfDisks("1.2", 1, "node-01")],
  });
  const shelfModels = { "1.1": "DS4246", "1.2": "DS4246" };

  it("places detected enclosures automatically and sizes the rack", () => {
    const inventory = buildInventory(discovery, config({ shelf_models: shelfModels }));
    const rack = layoutRack(inventory.enclosures, config());
    expect(rack.mode).toBe("automatic");
    expect(rack.placements.map((placement) => [placement.enclosureId, placement.bottomU, placement.heightU])).toEqual([
      ["controller:node-01+node-02", 2, 4],
      ["shelf:1.1", 6, 4],
      ["shelf:1.2", 10, 4],
    ]);
    expect(rack.rackUnits).toBe(18);
  });

  it("uses configured positions and warns about invalid or overlapping ones", () => {
    const inventory = buildInventory(discovery, config({ shelf_models: shelfModels }));
    const rack = layoutRack(
      inventory.enclosures,
      config({ rack_units: 24, rack_positions: { "controller:node-01+node-02": 10, "shelf:1.1": 12, "shelf:1.2": 40 } }),
    );
    expect(rack.mode).toBe("mixed");
    expect(rack.rackUnits).toBe(24);
    expect(rack.placements.find((placement) => placement.enclosureId === "controller:node-01+node-02")).toMatchObject({ bottomU: 10, source: "configured" });
    expect(rack.warnings).toEqual([
      { code: "position-overlap", enclosureId: "shelf:1.1" },
      { code: "position-invalid", enclosureId: "shelf:1.2" },
    ]);
    const automatic = rack.placements.filter((placement) => placement.source === "automatic");
    automatic.forEach((placement) => expect(placement.bottomU + placement.heightU <= 10 || placement.bottomU >= 14).toBe(true));
  });

  it("rejects excessive configured positions when rack height is automatic", () => {
    const inventory = buildInventory(discovery, config({ shelf_models: shelfModels }));
    const rack = layoutRack(
      inventory.enclosures,
      config({ rack_positions: { "controller:node-01+node-02": 1000000 } }),
    );
    expect(rack.warnings).toEqual([
      { code: "position-invalid", enclosureId: "controller:node-01+node-02" },
    ]);
    expect(rack.rackUnits).toBeLessThanOrEqual(60);
  });
});

describe("hardware layouts", () => {
  it("keeps a FAS2554 face inside its 4U slot and follows the documented rear arrangement", () => {
    const spec = findHardwareSpec("FAS2554")!;
    const front = frontLayout(spec, spec.rackUnits);
    expect(front.height).toBeLessThanOrEqual(4 * RACK_UNIT_MM);
    expect(front.schematic).toBe(true);
    const rear = rearLayout(spec, spec.rackUnits);
    expect(rear.arrangementVerified).toBe(true);
    expect(rear.modules.filter((module) => module.kind === "controller")).toHaveLength(2);
    expect(rear.modules.filter((module) => module.kind === "psu")).toHaveLength(4);
  });

  it("places FAS2552 controllers above the power supplies", () => {
    const spec = findHardwareSpec("FAS2552")!;
    const rear = rearLayout(spec, spec.rackUnits);
    const controllers = rear.modules.filter((module) => module.kind === "controller");
    const psus = rear.modules.filter((module) => module.kind === "psu");
    expect(controllers).toHaveLength(2);
    expect(psus).toHaveLength(2);
    expect(Math.max(...controllers.map((module) => module.y + module.h))).toBeLessThan(Math.min(...psus.map((module) => module.y)));
  });

  it("uses the verified DS4246 grid with bay 0 top-left and bay 23 bottom-right", () => {
    const spec = findHardwareSpec("DS4246")!;
    const front = frontLayout(spec, spec.rackUnits);
    expect(front.schematic).toBe(false);
    const bay0 = front.bays.find((bay) => bay.bay === 0)!;
    const bay23 = front.bays.find((bay) => bay.bay === 23)!;
    expect([bay0.row, bay0.column]).toEqual([0, 0]);
    expect([bay23.row, bay23.column]).toEqual([5, 3]);
  });
});
