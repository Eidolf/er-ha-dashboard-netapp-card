export interface HomeAssistantEntityState {
  entity_id: string;
  state: string;
  attributes: Record<string, any>;
  last_changed?: string;
  last_updated?: string;
}

export interface HomeAssistant {
  states: Record<string, HomeAssistantEntityState>;
  language: string;
  themes?: any;
  callService: (domain: string, service: string, serviceData?: any) => Promise<void>;
  formatEntityState?: (stateObj: any) => string;
  formatEntityAttributeValue?: (stateObj: any, attribute: string) => string;
}

export interface LovelaceCardConfig {
  type: string;
  [key: string]: any;
}

export type CardViewMode = "2d" | "3d";
export type TopologyViewMode = "physical" | "logical";

export interface NetAppOntapCardConfig extends LovelaceCardConfig {
  type: "custom:netapp-ontap-card";
  title?: string;
  mode?: CardViewMode;
  cluster_name?: string;
  entity_prefix?: string;
  auto_discovery?: boolean;
  /** Interpret an explicitly mapped legacy volume throughput sensor's MB/s as MiB/s. */
  legacy_volume_throughput_mb_s_is_mib_s?: boolean;
  
  // Layer visibility toggles
  show_header?: boolean;
  show_topology?: boolean;
  show_performance?: boolean;
  show_capacity?: boolean;
  show_health?: boolean;
  show_network?: boolean;
  show_alerts?: boolean;
  
  // Legacy options are retained so existing YAML remains accepted.
  camera_preset?: "default" | "isometric" | "front" | "top";
  animation_speed?: number;
  particle_density?: number;
  particle_stream_type?: "mixed" | "all" | "iops_only";
  enable_glow?: boolean;
  enable_heat_overlay?: boolean;
  enable_particles?: boolean;
  theme_mode?: "auto" | "dark" | "light" | "enterprise_blue" | "cyber_matrix";

  /**
   * Physical rack configuration. ONTAP does not report rack positions, so they
   * can only come from the user. Without them the card uses an automatic layout.
   */
  rack_units?: number;
  /** Bottom rack unit (1-based) per enclosure ID, e.g. `{ "controller:node-a": 10, "shelf:1.1": 12 }`. */
  rack_positions?: Record<string, number>;
  /** Shelf model per shelf ID (`stack.shelf`) when the integration does not report shelf models. */
  shelf_models?: Record<string, string>;
  /** Shelf ID (`stack.shelf`) of the disks installed inside the controller chassis. */
  internal_shelf?: string;
  
  // Manual entity overrides if auto-discovery is partial
  entities?: {
    topology_sensor?: string;
    cluster_health?: string;
    node_health?: string[];
    disk_overview?: string;
    performance_iops?: string;
    performance_latency?: string;
    performance_throughput?: string;
  };
}

export type HealthState = "healthy" | "degraded" | "error" | "unknown";

export interface NetAppFru {
  id: string;
  type?: string;
  state?: string;
}

/** Controller hardware telemetry exactly as reported by ONTAP (`/api/cluster/nodes`). */
export interface NetAppControllerTelemetry {
  over_temperature?: string;
  failed_fan_count?: number;
  failed_fan_message?: string;
  failed_power_supply_count?: number;
  failed_power_supply_message?: string;
  frus?: NetAppFru[];
  nvram_battery_state?: string;
  service_processor_state?: string;
  cpu_count?: number;
  cpu_processor?: string;
  board?: string;
}

export interface NetAppNode {
  uuid: string;
  name: string;
  model: string;
  serial_number?: string;
  system_id?: string;
  location?: string;
  version?: string;
  state: HealthState;
  /** Raw ONTAP node state such as `up`, `down`, `taken_over`. */
  operational_state?: string;
  uptime_seconds?: number;
  cpu_percent?: number;
  memory_used_percent?: number;
  temperature_c?: number;
  health_entity_id?: string;
  alerts?: string[];
  ports?: NetAppPort[];
  ha_enabled?: boolean;
  ha_partner_names?: string[];
  takeover_state?: string;
  giveback_state?: string;
  controller?: NetAppControllerTelemetry;
}

export interface NetAppAggregate {
  uuid: string;
  name: string;
  state: string;
  size_total_bytes?: number;
  size_used_bytes?: number;
  size_available_bytes?: number;
  used_percent: number | null;
  raid_type?: string;
  disk_count?: number;
  node_name?: string;
}

export interface NetAppVolume {
  uuid: string;
  name: string;
  state: string;
  size_total_bytes?: number;
  size_used_bytes?: number;
  size_available_bytes?: number;
  used_percent: number | null;
  aggregate_name?: string;
  svm_name?: string;
  type?: string;
  efficiency_ratio?: number;
  iops?: number;
  latency_ms?: number;
  throughput_bps?: number;
}

export type DiskState = "present" | "broken" | "spare" | "degraded" | "transitional" | "unknown";

/** Where a disk location came from. `reported` = explicit ONTAP shelf/bay fields. */
export type DiskLocationSource = "reported" | "disk-name";

export interface NetAppDiskLocation {
  /** Stack (or adapter) component of `stack.shelf.bay`. */
  stack?: string;
  /** Shelf ID including the stack, for example `1.0` (`stack.shelf`). */
  shelf: string;
  bay: number;
  drawer?: number;
  shelf_uid?: string;
  source: DiskLocationSource;
}

export interface NetAppDisk {
  name: string;
  uid: string;
  shelf?: string;
  bay?: number;
  state: DiskState;
  /** Raw ONTAP disk state (`present`, `spare`, `reconstructing`, ...). */
  raw_state?: string;
  type?: string;
  class?: string;
  container_type?: string;
  capacity_gb?: number;
  model?: string;
  vendor?: string;
  serial_number?: string;
  firmware_version?: string;
  rpm?: number;
  node_name?: string;
  home_node_name?: string;
  aggregate_names?: string[];
  location?: NetAppDiskLocation;
}

export interface NetAppPort {
  uuid: string;
  name: string;
  type: "ethernet" | "fc" | "unknown";
  state: "up" | "down" | "degraded" | "unknown";
  speed_gbps?: number;
  node_name?: string;
  rx_bps?: number;
  tx_bps?: number;
  port_type?: string;
  mac_address?: string;
  mtu?: number;
  enabled?: boolean;
  broadcast_domain?: string;
}

/** Disk shelf reported by ONTAP `/api/storage/shelves` (only when the integration provides it). */
export interface NetAppShelf {
  uid?: string;
  id: string;
  name?: string;
  model?: string;
  module_type?: string;
  serial_number?: string;
  state: HealthState;
  raw_state?: string;
  internal?: boolean;
  disk_count?: number;
  local?: boolean;
  connection_type?: string;
  bay_count?: number;
  bays?: { id: number; has_disk?: boolean }[];
  location_led?: string;
}

export interface NetAppClusterDiscovery {
  cluster_name: string;
  cluster_uuid?: string;
  version?: string;
  healthy: boolean | null;
  health_entity_id?: string;
  nodes: NetAppNode[];
  aggregates: NetAppAggregate[];
  volumes: NetAppVolume[];
  disks: NetAppDisk[];
  disk_count: number | null;
  spare_disk_count?: number | null;
  broken_disk_count?: number | null;
  shelves: NetAppShelf[];
  ports: NetAppPort[];
  cifs_shares_count: number | null;
  svms_count: number | null;
  
  // Aggregate Metrics
  total_capacity_bytes: number | null;
  used_capacity_bytes: number | null;
  available_capacity_bytes: number | null;
  overall_used_percent: number | null;
  
  total_iops: number | null;
  read_iops: number | null;
  write_iops: number | null;
  
  avg_latency_ms: number | null;
  read_latency_ms: number | null;
  write_latency_ms: number | null;
  
  total_throughput_bps: number | null;
  read_throughput_bps: number | null;
  write_throughput_bps: number | null;
  
  nfs_throughput_bps: number | null;
  smb_throughput_bps: number | null;
  san_throughput_bps: number | null;
  snapmirror_throughput_bps: number | null;
  
  alerts: string[];
}
