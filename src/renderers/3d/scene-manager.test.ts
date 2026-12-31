import { describe, expect, it } from "vitest";
import { buildInventory } from "../../hardware/inventory";
import { layoutRack } from "../../hardware/rack-layout";
import { makeDiscovery, makeNode } from "../../hardware/test-fixtures";
import { NetAppOntapCardConfig } from "../../types";
import {
  createPointerSession,
  pointerSessionCancel,
  pointerSessionDown,
  pointerSessionLeave,
  pointerSessionUp,
  pointerMoveCancelsClick,
  sceneSignature,
} from "./scene-manager";

const config = (): NetAppOntapCardConfig => ({ type: "custom:netapp-ontap-card" });

describe("scene rebuild signature", () => {
  it("changes when disk mapping becomes known for an otherwise empty shelf", () => {
    const shelf = { id: "1.1", model: "Unregistered Shelf", state: "unknown" as const };
    const unknown = buildInventory(makeDiscovery({
      nodes: [makeNode("a", "FAS2554")],
      shelves: [shelf],
    }), config());
    const known = buildInventory(makeDiscovery({
      nodes: [makeNode("a", "FAS2554")],
      shelves: [{ ...shelf, disk_count: 0 }],
    }), config());
    const scene = (inventory: typeof unknown) => ({
      inventory,
      layout: layoutRack(inventory.enclosures, config()),
      ports: [],
      showHealth: true,
      texts: undefined,
    });

    const shelfMapping = (inventory: typeof unknown) =>
      inventory.enclosures.find((enclosure) => enclosure.id === "shelf:1.1")?.diskMappingKnown;
    expect(shelfMapping(unknown)).toBe(false);
    expect(shelfMapping(known)).toBe(true);
    expect(sceneSignature(scene(unknown))).not.toBe(sceneSignature(scene(known)));
  });
});

describe("pointer selection tracking", () => {
  it("cancels a multi-touch gesture and never restarts on a later pointer", () => {
    const session = createPointerSession();
    pointerSessionDown(session, { pointerId: 1, clientX: 100, clientY: 100 });
    pointerSessionDown(session, { pointerId: 2, clientX: 110, clientY: 100 });
    pointerSessionDown(session, { pointerId: 3, clientX: 120, clientY: 100 });

    expect(pointerSessionUp(session, {
      pointerId: 2,
      button: 0,
      clientX: 110,
      clientY: 100,
    })).toBe(false);
    expect(pointerSessionUp(session, {
      pointerId: 1,
      button: 0,
      clientX: 100,
      clientY: 100,
    })).toBe(false);
    pointerSessionDown(session, { pointerId: 4, clientX: 130, clientY: 100 });
    expect(session.click).toBeNull();
  });

  it("unrelated pointerup does not cancel the tracked pointer", () => {
    const session = createPointerSession();
    pointerSessionDown(session, { pointerId: 1, clientX: 100, clientY: 100 });
    expect(pointerSessionUp(session, {
      pointerId: 2,
      button: 0,
      clientX: 100,
      clientY: 100,
    })).toBe(false);
    expect(session.click?.pointerId).toBe(1);
  });

  it("cancels touch movement beyond the click tolerance", () => {
    const start = { pointerId: 1, x: 100, y: 100 };
    expect(pointerMoveCancelsClick(start, {
      pointerId: 1,
      clientX: 106,
      clientY: 100,
    })).toBe(true);
  });

  it("preserves a single stationary tap", () => {
    const session = createPointerSession();
    pointerSessionDown(session, { pointerId: 1, clientX: 100, clientY: 100 });
    expect(pointerSessionUp(session, {
      pointerId: 1,
      button: 0,
      clientX: 103,
      clientY: 101,
    })).toBe(true);
  });

  it("clears all pending pointers on cancel and leave", () => {
    const session = createPointerSession();
    pointerSessionDown(session, { pointerId: 1, clientX: 100, clientY: 100 });
    pointerSessionDown(session, { pointerId: 2, clientX: 110, clientY: 100 });
    pointerSessionCancel(session, 1);
    expect(session.activePointers.size).toBe(1);
    pointerSessionLeave(session);
    expect(session.activePointers.size).toBe(0);
    expect(session.click).toBeNull();

    pointerSessionDown(session, { pointerId: 3, clientX: 120, clientY: 100 });
    expect(session.click?.pointerId).toBe(3);
  });
});
