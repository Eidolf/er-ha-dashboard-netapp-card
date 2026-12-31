import { describe, expect, it } from "vitest";
import { buildInventory } from "../../hardware/inventory";
import { layoutRack } from "../../hardware/rack-layout";
import { makeDisk, makeDiscovery, makeNode } from "../../hardware/test-fixtures";
import { NetAppOntapCardConfig } from "../../types";
import { EnclosureSvgOptions, RackSvgOptions, renderEnclosureSvg, renderRackSvg } from "./svg-hardware-renderer";

const config = (extra: Partial<NetAppOntapCardConfig> = {}): NetAppOntapCardConfig => ({ type: "custom:netapp-ontap-card", ...extra });

const rackOptions: RackSvgOptions = {
  showHealth: true,
  labels: {
    title: "Rack",
    layoutNote: "Automatic layout",
    enclosureName: (enclosure) => enclosure.spec?.displayName ?? enclosure.model ?? "Unidentified",
    enclosureSub: () => "",
    noBays: (enclosure) => (enclosure.diskMappingKnown ? "No disk locations reported" : "Bay layout unknown"),
  },
};

const detailOptions = (face: "front" | "rear"): EnclosureSvgOptions => ({
  showHealth: true,
  showNetwork: true,
  face,
  ports: [],
  labels: {
    title: "Detail",
    notes: [],
    noBays: "No disk locations reported",
    rearUnverified: "Rear layout not verified",
    bay: "Bay",
    drawer: "Drawer",
    occupied: "Bay occupied",
    empty: "Empty bay",
    unknown: "Occupancy unknown",
  },
});

function fas2554WithShelves() {
  const discovery = makeDiscovery({
    nodes: [makeNode("node-01", "FAS2554", "node-02"), makeNode("node-02", "FAS2554", "node-01")],
    disks: [makeDisk("1.0.0", "node-01"), makeDisk("1.1.0", "node-01"), makeDisk("1.1.23", "node-01", "broken"), makeDisk("1.2.5", "node-02")],
    shelves: [{ id: "1.1", state: "unknown", disk_count: 2 }],
  });
  const inventory = buildInventory(discovery, config({ shelf_models: { "1.1": "DS4246", "1.2": "DS4246" } }));
  return { inventory, rack: layoutRack(inventory.enclosures, config()) };
}

describe("renderRackSvg", () => {
  it("draws one enclosure group per detected enclosure", () => {
    const { inventory, rack } = fas2554WithShelves();
    const svg = renderRackSvg(inventory.enclosures, rack, rackOptions);
    const ids = [...svg.matchAll(/<g class="enclosure[^"]*" data-enclosure-id="([^"]+)"/g)].map((match) => match[1]);
    expect(ids).toEqual(["controller:node-01+node-02", "shelf:1.1", "shelf:1.2"]);
    expect(svg).toContain("NetApp FAS2554");
    expect(svg.match(/NetApp DS4246/g)?.length).toBeGreaterThanOrEqual(2);
  });

  it("omits the callout column in compact mode but keeps every enclosure", () => {
    const { inventory, rack } = fas2554WithShelves();
    const full = renderRackSvg(inventory.enclosures, rack, rackOptions);
    const compact = renderRackSvg(inventory.enclosures, rack, { ...rackOptions, compact: true });
    expect(full).toContain('class="enclosure-label"');
    expect(compact).not.toContain('class="enclosure-label"');
    expect(compact.match(/<g class="enclosure[^"]*" data-enclosure-id=/g)).toHaveLength(3);
    expect(Number(/viewBox="0 0 (\d+)/.exec(compact)?.[1])).toBeLessThan(Number(/viewBox="0 0 (\d+)/.exec(full)?.[1]));
  });

  it("escapes entity-provided text", () => {
    const discovery = makeDiscovery({ nodes: [makeNode("<script>alert(1)</script>", "<b>X</b>")] });
    const inventory = buildInventory(discovery, config());
    const svg = renderRackSvg(inventory.enclosures, layoutRack(inventory.enclosures, config()), rackOptions);
    expect(svg).not.toContain("<script>");
    expect(svg).not.toContain("<b>X</b>");
    expect(svg).toContain("&lt;b&gt;X&lt;/b&gt;");
  });
});

describe("renderEnclosureSvg", () => {
  it("draws occupied, empty and failed DS4246 bays at their reported positions", () => {
    const { inventory } = fas2554WithShelves();
    const shelf = inventory.enclosures.find((enclosure) => enclosure.id === "shelf:1.1")!;
    const svg = renderEnclosureSvg(shelf, detailOptions("front"));
    expect(svg.match(/class="drive-bay[^"]*"/g)).toHaveLength(2);
    expect(svg.match(/class="bay-empty[^"]*"/g)).toHaveLength(22);
    expect(svg).toMatch(/class="drive-bay" data-enclosure-id="shelf:1.1" data-bay="23"/);
    expect(svg).toContain("1.1.23 · broken");
  });

  it("does not claim drive bays when no disk locations are reported", () => {
    const discovery = makeDiscovery({ nodes: [makeNode("a", "FAS2554")], disks: [{ name: "NET-1.1", uid: "u", state: "present" }] });
    const [controller] = buildInventory(discovery, config()).enclosures;
    const svg = renderEnclosureSvg(controller, detailOptions("front"));
    expect(svg).not.toContain('class="drive-bay');
    expect(svg).toContain('class="bay-unknown"');
    expect(svg).toContain("url(#bay-unknown-hatch)");
  });

  it.each(["DS4246", "DS460C"])("keeps unreported %s slots unknown alongside explicit occupancy and individual disks", (model) => {
    const discovery = makeDiscovery({
      disks: [makeDisk("1.1.2", "a")],
      shelves: [{ id: "1.1", model, state: "unknown", bays: [{ id: 0, has_disk: false }, { id: 1, has_disk: true }] }],
    });
    const [shelf] = buildInventory(discovery, config()).enclosures;
    const svg = renderEnclosureSvg(shelf, detailOptions("front"));
    expect(svg).toMatch(/class="bay-empty" [^>]*data-bay="0"/);
    expect(svg).toMatch(/class="drive-bay" [^>]*data-bay="1"/);
    expect(svg).toContain("1.1.2 · present");
    expect(svg).toMatch(/class="bay-unknown" [^>]*data-bay="3"/);
    expect(svg.match(/class="bay-empty"/g)).toHaveLength(1);
  });

  it("names drawer bays accessibly in the detailed DS460C view", () => {
    const discovery = makeDiscovery({
      disks: [makeDisk("1.1.2", "a")],
      shelves: [{ id: "1.1", model: "DS460C", state: "unknown", bays: [{ id: 0, has_disk: false }, { id: 1, has_disk: true }] }],
    });
    const [shelf] = buildInventory(discovery, config()).enclosures;
    const svg = renderEnclosureSvg(shelf, detailOptions("front"));
    expect(svg).toContain('aria-label="Drawer 1, Bay 0: Empty bay"');
    expect(svg).toContain('aria-label="Drawer 1, Bay 1: Bay occupied"');
    expect(svg).toContain('aria-label="Drawer 1, Bay 2: Bay occupied"');
    expect(svg).toContain('aria-label="Drawer 1, Bay 3: Occupancy unknown"');
  });

  it("does not add bay aria-labels to the rack overview", () => {
    const { inventory, rack } = fas2554WithShelves();
    const svg = renderRackSvg(inventory.enclosures, rack, rackOptions);
    expect(svg).not.toMatch(/aria-label="(?:Drawer|Bay) /);
  });

  it("shows unknown health instead of a healthy LED when health is not reported", () => {
    const discovery = makeDiscovery({ nodes: [{ ...makeNode("a", "FAS2554"), state: "unknown" }] });
    const [controller] = buildInventory(discovery, config()).enclosures;
    const svg = renderEnclosureSvg(controller, detailOptions("front"));
    expect(svg).toMatch(/class="status-led"[^>]*fill="#1e293b"/);
  });

  it("draws the documented FAS2554 rear arrangement with selectable modules", () => {
    const { inventory } = fas2554WithShelves();
    const controller = inventory.enclosures[0];
    const svg = renderEnclosureSvg(controller, detailOptions("rear"));
    expect(svg).toContain('data-module="controller:A"');
    expect(svg).toContain('data-module="controller:B"');
    expect(svg.match(/data-module="psu:\d"/g)).toHaveLength(4);
    expect(svg).toContain("Controller 1 · node-01");
  });

  it("labels unidentified hardware without inventing bays", () => {
    const discovery = makeDiscovery({ nodes: [makeNode("a", "FAS9999")] });
    const [controller] = buildInventory(discovery, config()).enclosures;
    const front = renderEnclosureSvg(controller, detailOptions("front"));
    const rear = renderEnclosureSvg(controller, detailOptions("rear"));
    expect(front).not.toContain("data-bay");
    expect(front).toContain("FAS9999?");
    expect(rear).toContain("Rear layout not verified");
  });
});
