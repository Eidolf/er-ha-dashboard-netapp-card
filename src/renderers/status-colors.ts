import { DiskState, HealthState, NetAppPort } from "../types";

/** Shared status palette for 2D and 3D. Colors encode ONTAP-reported states, not physical LED behaviour. */
export const HEALTH_COLORS: Record<HealthState, string> = {
  healthy: "#22c55e",
  degraded: "#f59e0b",
  error: "#ef4444",
  unknown: "#64748b",
};

export const DISK_COLORS: Record<DiskState, string> = {
  present: "#22c55e",
  spare: "#38bdf8",
  transitional: "#a78bfa",
  degraded: "#f59e0b",
  broken: "#ef4444",
  unknown: "#94a3b8",
};

export const PORT_COLORS: Record<NetAppPort["state"], string> = {
  up: "#22c55e",
  down: "#475569",
  degraded: "#f59e0b",
  unknown: "#64748b",
};

export const ACCENT_COLOR = "#38bdf8";
