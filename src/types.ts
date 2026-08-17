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
  
  // Layer visibility toggles
  show_header?: boolean;
  show_topology?: boolean;
  show_performance?: boolean;
  show_capacity?: boolean;
  show_health?: boolean;
  show_network?: boolean;
  show_alerts?: boolean;
  
  // 3D Engine configuration
  camera_preset?: "default" | "isometric" | "front" | "rear" | "top";
  animation_speed?: number; // 0.1 to 3.0 multiplier
  rack_brightness?: number; // 0.2 to 2.0
  theme_mode?: "auto" | "dark" | "light" | "enterprise_blue";
  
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

export interface NetAppPort {
  uuid: string;
  name: string;
  type: "ethernet" | "fc";
  state: "up" | "down" | "degraded";
  speed_gbps?: number;
  node_name?: string;
  mac_address?: string;
  mtu?: number;
  broadcast_domain?: string;
  rx_bps?: number;
  tx_bps?: number;
  entity_id?: string;
}

export interface NetAppNode {
  uuid: string;
  name: string;
  model: string;
  serial_number?: string;
  version?: string;
  firmware_version?: string;
  state: "healthy" | "degraded" | "error" | "unknown";
  uptime_seconds?: number;
  cpu_percent?: number;
  memory_used_percent?: number;
  temperature_c?: number;
  health_entity_id?: string;
  entity_id?: string;
  alerts?: string[];
  ports?: NetAppPort[];
}

export interface NetAppAggregate {
  uuid: string;
  name: string;
  state: string;
  size_total_bytes: number;
  size_used_bytes: number;
  size_available_bytes: number;
  used_percent: number;
  raid_type?: string;
  disk_count?: number;
  node_name?: string;
  entity_id?: string;
}

export interface NetAppVolume {
  uuid: string;
  name: string;
  state: string;
  size_total_bytes: number;
  size_used_bytes: number;
  size_available_bytes: number;
  used_percent: number;
  aggregate_name?: string;
  svm_name?: string;
  type?: string;
  efficiency_ratio?: number;
  iops?: number;
  latency_ms?: number;
  throughput_bps?: number;
  entity_id?: string;
}

export interface NetAppDisk {
  name: string;
  uid: string;
  shelf_id: number;
  bay: number;
  state: "present" | "spare" | "broken" | "unknown";
  type: "SSD" | "HDD" | "NVMe" | "SAS";
  form_factor: '2.5"' | '3.5"';
  model?: string;
  vendor?: string;
  serial_number?: string;
  firmware_version?: string;
  capacity_gb?: number;
  node_name?: string;
  entity_id?: string;
}

export interface NetAppShelf {
  id: number;
  name: string;
  model: string; // e.g. DS460C (4U 3.5"), DS224C (2U 2.5"), DS212C (2U 3.5")
  height_u: number; // 2U or 4U
  form_factor: '2.5"' | '3.5"';
  disk_count: number;
  disks: NetAppDisk[];
  is_internal?: boolean;
}

export interface NetAppClusterDiscovery {
  cluster_name: string;
  cluster_uuid: string;
  version: string;
  healthy: boolean;
  health_entity_id?: string;
  topology_entity_id?: string;
  disk_overview_entity_id?: string;
  nodes: NetAppNode[];
  aggregates: NetAppAggregate[];
  volumes: NetAppVolume[];
  disks: NetAppDisk[];
  shelves: NetAppShelf[];
  ports: NetAppPort[];
  cifs_shares_count: number;
  svms_count: number;
  
  // Aggregate Metrics
  total_capacity_bytes: number;
  used_capacity_bytes: number;
  available_capacity_bytes: number;
  overall_used_percent: number;
  
  total_iops: number;
  read_iops: number;
  write_iops: number;
  
  avg_latency_ms: number;
  read_latency_ms: number;
  write_latency_ms: number;
  
  total_throughput_bps: number;
  read_throughput_bps: number;
  write_throughput_bps: number;
  
  alerts: string[];
}

export interface ModalOverlayData {
  title: string;
  subtitle?: string;
  type: "node" | "disk" | "port" | "aggregate" | "volume" | "cluster";
  status: string;
  statusClass: "healthy" | "warning" | "critical";
  attributes: { label: string; value: string | number }[];
  entity_id?: string;
}
