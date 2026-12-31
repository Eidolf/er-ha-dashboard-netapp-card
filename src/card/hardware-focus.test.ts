import { describe, expect, it, vi } from "vitest";
import { focusHardwareTarget } from "./hardware-focus";

describe("focusHardwareTarget", () => {
  it("moves focus to the detail back control", () => {
    const back = { focus: vi.fn() };
    const root = {
      querySelector: vi.fn().mockReturnValue(back),
      querySelectorAll: vi.fn(),
    } as unknown as ParentNode;

    expect(focusHardwareTarget(root, { kind: "back" })).toBe(true);
    expect(back.focus).toHaveBeenCalledOnce();
    expect(root.querySelector).toHaveBeenCalledWith("[data-hardware-back]");
  });

  it("restores focus to the selected enclosure after returning to the rack", () => {
    const other = { getAttribute: () => "shelf:0.1", focus: vi.fn() };
    const selected = { getAttribute: () => "controller:node1", focus: vi.fn() };
    const root = {
      querySelector: vi.fn(),
      querySelectorAll: vi.fn().mockReturnValue([other, selected]),
    } as unknown as ParentNode;

    expect(focusHardwareTarget(root, { kind: "enclosure", enclosureId: "controller:node1" })).toBe(true);
    expect(other.focus).not.toHaveBeenCalled();
    expect(selected.focus).toHaveBeenCalledOnce();
  });

  it("does not claim to focus a control that is missing", () => {
    const root = {
      querySelector: vi.fn().mockReturnValue(null),
      querySelectorAll: vi.fn().mockReturnValue([]),
    } as unknown as ParentNode;

    expect(focusHardwareTarget(root, { kind: "back" })).toBe(false);
    expect(focusHardwareTarget(root, { kind: "enclosure", enclosureId: "missing" })).toBe(false);
  });
});
