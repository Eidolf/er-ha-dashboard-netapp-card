export type HardwareFocusTarget =
  | { kind: "back" }
  | { kind: "enclosure"; enclosureId: string };

export function focusHardwareTarget(root: ParentNode, target: HardwareFocusTarget): boolean {
  const element =
    target.kind === "back"
      ? root.querySelector<HTMLElement>("[data-hardware-back]")
      : Array.from(root.querySelectorAll<SVGElement>("g.enclosure[role='button'][data-enclosure-id]")).find(
          (candidate) => candidate.getAttribute("data-enclosure-id") === target.enclosureId,
        );
  if (!element) return false;
  element.focus();
  return true;
}
