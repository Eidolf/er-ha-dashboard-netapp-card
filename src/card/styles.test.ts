import { describe, expect, it } from "vitest";
import { cardStyles } from "./styles";

describe("theme-aware card text", () => {
  it("uses the card text color for metric values and the active face control", () => {
    const styles = cardStyles.cssText;

    expect(styles).toMatch(/\.metric-value\s*\{[^}]*color:\s*var\(--ontap-text-main\)/s);
    expect(styles).toMatch(/\.segmented button\.active\s*\{[^}]*color:\s*var\(--ontap-text-main\)/s);
  });
});
