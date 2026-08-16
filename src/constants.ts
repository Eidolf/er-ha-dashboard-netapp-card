export const CARD_VERSION = "1.0.0";
export const CARD_NAME = "er-ha-netapp-ontap-card";
export const CARD_TYPE = "custom:netapp-ontap-card";

export const DEFAULT_CONFIG = {
  mode: "3d" as const,
  auto_discovery: true,
  show_header: true,
  show_topology: true,
  show_performance: true,
  show_capacity: true,
  show_health: true,
  show_network: true,
  show_alerts: true,
  camera_preset: "isometric" as const,
  animation_speed: 1.0,
  particle_density: 1.0,
  particle_stream_type: "mixed" as const,
  enable_glow: true,
  enable_heat_overlay: true,
  enable_particles: true,
  theme_mode: "auto" as const,
};

export const TELEMETRY_COLORS = {
  read: "#38bdf8",       // Vibrant Cyan / Blue
  write: "#fb923c",      // Warm Amber / Orange
  snapmirror: "#c084fc", // Purple / Violet
  nfs: "#4ade80",        // Bright Green
  smb: "#22d3ee",        // Pure Cyan
  san: "#f87171",        // Coral Red
  healthy: "#10b981",    // Emerald
  warning: "#f59e0b",    // Amber
  critical: "#ef4444",   // Ruby Red
  rackMetal: "#1e293b",
  chassisDark: "#0f172a",
  chassisAccent: "#0284c7",
  ledGreen: "#22c55e",
  ledAmber: "#eab308",
  ledRed: "#ef4444",
  ledBlue: "#3b82f6",
};

export const STORAGE_PROTOCOLS = ["NFS", "CIFS/SMB", "iSCSI", "FCP", "NVMe/TCP", "S3"] as const;
