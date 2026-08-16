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
  camera_preset?: "default" | "isometric" | "front" | "top";
  animation_speed?: number; // 0.1 to 3.0 multiplier
  particle_density?: number; // 0.1 to 2.0 multiplier
  particle_stream_type?: "mixed" | "all" | "iops_only";
  enable_glow?: boolean;
  enable_heat_overlay?: boolean;
  enable_particles?: boolean;
  theme_mode?: "auto" | "dark" | "light" | "enterprise_blue" | "cyber_matrix";
  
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

export interface NetAppNode {
  uuid: string;
  name: string;
  model: string;
  serial_number?: string;
  version?: string;
  state: "healthy" | "degraded" | "error" | "unknown";
  uptime_seconds?: number;
  cpu_percent?: number;
  memory_used_percent?: number;
  temperature_c?: number;
  health_entity_id?: string;
  alerts?: string[];
  ports?: NetAppPort[];
}

export interface NetAppAggregate {
  uuid: string;
  name: string;
  state: string;
  size_total_bytes?: number;
  size_used_bytes?: number;
  size_available_bytes?: number;
  used_percent: number;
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
  used_percent: number;
  aggregate_name?: string;
  svm_name?: string;
  type?: string;
  efficiency_ratio?: number;
  iops?: number;
  latency_ms?: number;
  throughput_bps?: number;
}

export interface NetAppDisk {
  name: string;
  uid: string;
  shelf?: string;
  bay?: number;
  state: "present" | "broken" | "spare" | "unknown";
  type?: "SSD" | "HDD" | "NVMe";
  capacity_gb?: number;
}

export interface NetAppPort {
  uuid: string;
  name: string;
  type: "ethernet" | "fc";
  state: "up" | "down" | "degraded";
  speed_gbps?: number;
  node_name?: string;
  rx_bps?: number;
  tx_bps?: number;
}

export interface NetAppClusterDiscovery {
  cluster_name: string;
  cluster_uuid: string;
  version: string;
  healthy: boolean;
  health_entity_id?: string;
  nodes: NetAppNode[];
  aggregates: NetAppAggregate[];
  volumes: NetAppVolume[];
  disks: NetAppDisk[];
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
  
  nfs_throughput_bps: number;
  smb_throughput_bps: number;
  san_throughput_bps: number;
  snapmirror_throughput_bps: number;
  
  alerts: string[];
}
