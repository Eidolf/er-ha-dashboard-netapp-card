import { HomeAssistant } from "../types";

export class StateCache {
  private static lastStatesJson = "";
  private static cachedResult: any = null;

  /**
   * Fast shallow diffing to prevent unnecessary UI / WebGL re-renders
   */
  public static hasStateChanged(hass: HomeAssistant, entityIds: string[]): boolean {
    if (!hass || !hass.states) return false;

    // Collect states of watched entities
    const currentValues: Record<string, string> = {};
    for (const id of entityIds) {
      if (hass.states[id]) {
        currentValues[id] = `${hass.states[id].state}_${hass.states[id].last_updated}`;
      }
    }

    const currentJson = JSON.stringify(currentValues);
    if (currentJson !== this.lastStatesJson) {
      this.lastStatesJson = currentJson;
      return true;
    }
    return false;
  }
}
