import { NetAppClusterDiscovery, NetAppDisk, NetAppNode } from "../types";

/** Test fixtures. Synthetic data for unit tests only. */
export function makeDiscovery(overrides: Partial<NetAppClusterDiscovery> = {}): NetAppClusterDiscovery {
  return {
    cluster_name: "test-cluster",
    healthy: null,
    nodes: [],
    aggregates: [],
    volumes: [],
    disks: [],
    disk_count: null,
    shelves: [],
    ports: [],
    cifs_shares_count: null,
    svms_count: null,
    total_capacity_bytes: null,
    used_capacity_bytes: null,
    available_capacity_bytes: null,
    overall_used_percent: null,
    total_iops: null,
    read_iops: null,
    write_iops: null,
    avg_latency_ms: null,
    read_latency_ms: null,
    write_latency_ms: null,
    total_throughput_bps: null,
    read_throughput_bps: null,
    write_throughput_bps: null,
    nfs_throughput_bps: null,
    smb_throughput_bps: null,
    san_throughput_bps: null,
    snapmirror_throughput_bps: null,
    alerts: [],
    ...overrides,
  };
}

export function makeNode(name: string, model: string, partner?: string): NetAppNode {
  return { uuid: `uuid-${name}`, name, model, state: "healthy", ha_partner_names: partner ? [partner] : undefined };
}

/** Disk named `stack.shelf.bay`, located the same way discovery derives it from the disk name. */
export function makeDisk(name: string, node: string, state: NetAppDisk["state"] = "present"): NetAppDisk {
  const [stack, shelf, bay] = name.split(".");
  return {
    name,
    uid: `uid-${name}`,
    state,
    node_name: node,
    home_node_name: node,
    location: { stack, shelf: `${stack}.${shelf}`, bay: Number(bay), source: "disk-name" },
  };
}
