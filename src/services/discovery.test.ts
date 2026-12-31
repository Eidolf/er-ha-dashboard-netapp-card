import { describe, expect, it } from "vitest";
import { DiscoveryService } from "./discovery";
import { HomeAssistant, NetAppOntapCardConfig } from "../types";

function hass(states: HomeAssistant["states"]): HomeAssistant {
  return { states, language: "en", callService: async () => undefined };
}

describe("DiscoveryService", () => {
  it("prefers controller inventory over an earlier disk-only fallback", () => {
    const result = DiscoveryService.discover(hass({
      "sensor.lab_total_physical_disks": {
        entity_id: "sensor.lab_total_physical_disks",
        state: "1",
        attributes: { disks: [{ name: "1.1.0", state: "present" }] },
      },
      "sensor.lab_inventory": {
        entity_id: "sensor.lab_inventory",
        state: "online",
        attributes: { nodes: [{ name: "node-01", model: "FAS2554" }] },
      },
    }), { type: "custom:netapp-ontap-card" });
    expect(result?.nodes[0]).toMatchObject({ name: "node-01", model: "FAS2554" });
    expect(result?.disks[0].name).toBe("1.1.0");
  });

  it("does not create a cluster from unrelated Home Assistant entities", () => {
    const result = DiscoveryService.discover(hass({
      "sensor.room_temperature": {
        entity_id: "sensor.room_temperature",
        state: "21",
        attributes: { friendly_name: "Room temperature" },
      },
    }), { type: "custom:netapp-ontap-card" });

    expect(result).toBeNull();
  });

  it("keeps absent topology, health, and telemetry values unknown", () => {
    const result = DiscoveryService.discover(hass({
      "sensor.ontap_topology": {
        entity_id: "sensor.ontap_topology",
        state: "online",
        attributes: {
          cluster_name: "lab-cluster",
          nodes: [{ name: "node-01", model: "FAS2554" }],
          disks: [{ name: "0a.1", shelf: "0a", bay: 1, state: "present" }],
        },
      },
    }), { type: "custom:netapp-ontap-card" });

    expect(result).not.toBeNull();
    expect(result?.cluster_name).toBe("lab-cluster");
    expect(result?.nodes).toHaveLength(1);
    expect(result?.nodes[0].state).toBe("unknown");
    expect(result?.healthy).toBeNull();
    expect(result?.total_iops).toBeNull();
    expect(result?.total_capacity_bytes).toBeNull();
    expect(result?.disks[0].bay).toBe(1);
    expect(result?.disks).toHaveLength(1);
  });

  it("uses explicit mappings and preserves observed zero values", () => {
    const config: NetAppOntapCardConfig = {
      type: "custom:netapp-ontap-card",
      auto_discovery: false,
      entities: {
        topology_sensor: "sensor.topology",
        cluster_health: "binary_sensor.cluster_health",
        performance_iops: "sensor.cluster_iops",
        disk_overview: "sensor.disk_count",
      },
    };
    const result = DiscoveryService.discover(hass({
      "sensor.topology": {
        entity_id: "sensor.topology",
        state: "online",
        attributes: { cluster_name: "mapped-cluster", aggregates: [{ name: "aggr1", size_total_bytes: 1024, size_used_bytes: 0 }] },
      },
      "binary_sensor.cluster_health": {
        entity_id: "binary_sensor.cluster_health",
        state: "off",
        attributes: {},
      },
      "sensor.cluster_iops": {
        entity_id: "sensor.cluster_iops",
        state: "0",
        attributes: {},
      },
      "sensor.disk_count": {
        entity_id: "sensor.disk_count",
        state: "0",
        attributes: {},
      },
    }), config);

    expect(result?.healthy).toBe(true);
    expect(result?.total_iops).toBe(0);
    expect(result?.used_capacity_bytes).toBe(0);
    expect(result?.overall_used_percent).toBe(0);
    expect(result?.disk_count).toBe(0);
    expect(result?.disks).toHaveLength(0);
  });

  it("does not derive total IOPS by inventing read/write proportions", () => {
    const result = DiscoveryService.discover(hass({
      "sensor.ontap_read_iops": {
        entity_id: "sensor.ontap_read_iops",
        state: "64",
        attributes: {},
      },
      "sensor.ontap_write_iops": {
        entity_id: "sensor.ontap_write_iops",
        state: "36",
        attributes: {},
      },
    }), { type: "custom:netapp-ontap-card" });

    expect(result?.read_iops).toBe(64);
    expect(result?.write_iops).toBe(36);
    expect(result?.total_iops).toBeNull();
  });

  it("honors explicit cluster health and disk overview entity IDs", () => {
    const result = DiscoveryService.discover(hass({
      "sensor.topology": {
        entity_id: "sensor.topology",
        state: "online",
        attributes: { cluster_name: "lab-cluster", disks: [] },
      },
      "binary_sensor.cluster_health_auto": {
        entity_id: "binary_sensor.cluster_health_auto",
        state: "on",
        attributes: { friendly_name: "Cluster Health" },
      },
      "binary_sensor.health_override": {
        entity_id: "binary_sensor.health_override",
        state: "off",
        attributes: {},
      },
      "sensor.disk_auto": {
        entity_id: "sensor.disk_auto",
        state: "99",
        attributes: { friendly_name: "Total Physical Disks" },
      },
      "sensor.disk_override": {
        entity_id: "sensor.disk_override",
        state: "7",
        attributes: {},
      },
    }), {
      type: "custom:netapp-ontap-card",
      entities: {
        topology_sensor: "sensor.topology",
        cluster_health: "binary_sensor.health_override",
        disk_overview: "sensor.disk_override",
      },
    });

    expect(result?.healthy).toBe(true);
    expect(result?.health_entity_id).toBe("binary_sensor.health_override");
    expect(result?.disk_count).toBe(7);
  });

  it("sums volume metrics as fallback rather than auto-discovering per-volume sensors", () => {
    const result = DiscoveryService.discover(hass({
      "sensor.lab_volume_vol1_iops": {
        entity_id: "sensor.lab_volume_vol1_iops", state: "12", attributes: {},
      },
      "sensor.lab_volume_vol1_throughput": {
        entity_id: "sensor.lab_volume_vol1_throughput", state: "2048", attributes: {},
      },
      "sensor.lab_volume_vol1_latency": {
        entity_id: "sensor.lab_volume_vol1_latency", state: "8", attributes: {},
      },
      "sensor.lab_read_iops": {
        entity_id: "sensor.lab_read_iops", state: "5", attributes: { volume_name: "vol-legacy" },
      },
      "sensor.lab_read_latency": {
        entity_id: "sensor.lab_read_latency", state: "6", attributes: { friendly_name: "Volume vol-legacy read latency" },
      },
      "sensor.lab_vol1_iops": {
        entity_id: "sensor.lab_vol1_iops", state: "12", attributes: {},
      },
      "sensor.lab_vol1_throughput": {
        entity_id: "sensor.lab_vol1_throughput", state: "2048", attributes: {},
      },
      "sensor.lab_vol1_latency": {
        entity_id: "sensor.lab_vol1_latency", state: "9", attributes: {},
      },
      "sensor.topology": {
        entity_id: "sensor.topology",
        state: "online",
        attributes: {
          cluster_name: "lab-cluster",
          aggregates: [{ name: "aggr-a", node_name: "lab-01" }],
          volumes: [{
            name: "vol-legacy",
            aggregates: [{ name: "aggr-a" }],
            svm_name: "svm-legacy",
            iops: 12,
            throughput_bps: 2048,
          }, {
            name: "vol-18",
            aggregate_name: "aggr-a",
            svm_name: "svm-legacy",
            iops: 18,
            throughput_bps: 1024,
          }],
        },
      },
    }), { type: "custom:netapp-ontap-card" });

    expect(result?.aggregates[0].name).toBe("aggr-a");
    expect(result?.volumes[0]).toMatchObject({
      name: "vol-legacy",
      aggregate_name: "aggr-a",
      svm_name: "svm-legacy",
      iops: 12,
      throughput_bps: 2048,
    });
    expect(result?.total_iops).toBe(30);
    expect(result?.total_throughput_bps).toBe(3072);
    expect(result?.avg_latency_ms).toBeNull();
    expect(result?.read_iops).toBeNull();
    expect(result?.read_latency_ms).toBeNull();
  });

  it("matches legacy aggregate and volume usage friendly names", () => {
    const result = DiscoveryService.discover(hass({
      "sensor.topology": {
        entity_id: "sensor.topology",
        state: "online",
        attributes: {
          cluster_name: "lab-cluster",
          aggregates: [{ name: "aggr-a" }],
          volumes: [{ name: "vol-legacy" }],
        },
      },
      "sensor.netapp_aggregate_aggr_a_usage": {
        entity_id: "sensor.netapp_aggregate_aggr_a_usage",
        state: "25",
        attributes: { friendly_name: "NetApp Aggregate aggr-a Usage" },
      },
      "sensor.netapp_volume_vol_legacy_usage": {
        entity_id: "sensor.netapp_volume_vol_legacy_usage",
        state: "40",
        attributes: { friendly_name: "NetApp Volume vol-legacy Usage" },
      },
    }), { type: "custom:netapp-ontap-card" });

    expect(result?.aggregates[0].used_percent).toBe(25);
    expect(result?.volumes[0].used_percent).toBe(40);
  });

  it("prefers cluster metrics over summed per-volume metrics", () => {
    const result = DiscoveryService.discover(hass({
      "sensor.topology": {
        entity_id: "sensor.topology",
        state: "online",
        attributes: {
          cluster: {
            name: "lab-cluster",
            metric: {
              iops: { total: 99 },
              throughput: { total: 4096 },
            },
          },
          volumes: [
            { name: "vol-1", iops: 12, throughput_bps: 2048 },
            { name: "vol-2", iops: 18, throughput_bps: 1024 },
          ],
        },
      },
    }), { type: "custom:netapp-ontap-card" });

    expect(result?.total_iops).toBe(99);
    expect(result?.total_throughput_bps).toBe(4096);
  });

  it("uses identified cluster sensors rather than earlier ambiguous sensors", () => {
    const result = DiscoveryService.discover(hass({
      "sensor.lab_vol1_iops": { entity_id: "sensor.lab_vol1_iops", state: "12", attributes: {} },
      "sensor.lab_vol1_latency": { entity_id: "sensor.lab_vol1_latency", state: "3", attributes: {} },
      "sensor.lab_cluster_iops": { entity_id: "sensor.lab_cluster_iops", state: "30", attributes: {} },
      "sensor.lab_cluster_latency": { entity_id: "sensor.lab_cluster_latency", state: "7", attributes: {} },
    }), { type: "custom:netapp-ontap-card" });

    expect(result?.total_iops).toBe(30);
    expect(result?.avg_latency_ms).toBe(7);
  });

  it("converts Home Assistant throughput sensor units to bytes per second", () => {
    const result = DiscoveryService.discover(hass({
      "sensor.topology": {
        entity_id: "sensor.topology",
        state: "online",
        attributes: { cluster_name: "lab-cluster" },
      },
      "sensor.cluster_throughput": {
        entity_id: "sensor.cluster_throughput",
        state: "1",
        attributes: { unit_of_measurement: "MB/s" },
      },
    }), {
      type: "custom:netapp-ontap-card",
      entities: {
        topology_sensor: "sensor.topology",
        performance_throughput: "sensor.cluster_throughput",
      },
    });

    expect(result?.total_throughput_bps).toBe(1000000);
  });

  it("distinguishes bits from bytes in sensor throughput units", () => {
    const config: NetAppOntapCardConfig = {
      type: "custom:netapp-ontap-card",
      entities: { performance_throughput: "sensor.rate" },
    };
    const discoverRate = (unit: string) => DiscoveryService.discover(hass({
      "sensor.rate": { entity_id: "sensor.rate", state: "1", attributes: { unit_of_measurement: unit } },
    }), config)?.total_throughput_bps;
    expect(discoverRate("B/s")).toBe(1);
    expect(discoverRate("kB/s")).toBe(1000);
    expect(discoverRate("MBps")).toBe(1000000);
    expect(discoverRate("GB/s")).toBe(1000000000);
    expect(discoverRate("TB/s")).toBe(1000000000000);
    expect(discoverRate("KiB/s")).toBe(1024);
    expect(discoverRate("MiB/s")).toBe(1048576);
    expect(discoverRate("GiBps")).toBe(1073741824);
    expect(discoverRate("TiB/s")).toBe(1099511627776);
    expect(discoverRate("Mbps")).toBe(125000);
    expect(discoverRate("Mbit/s")).toBe(125000);
    expect(discoverRate("Gbit/s")).toBe(125000000);
    expect(discoverRate("Mib/s")).toBeNull();
    expect(discoverRate("MBPS")).toBeNull();
  });

  it("uses the reported unit even for explicitly mapped volume-named sensors", () => {
    const result = DiscoveryService.discover(hass({
      "sensor.netapp_volume_vol1_throughput": {
        entity_id: "sensor.netapp_volume_vol1_throughput",
        state: "1",
        attributes: { friendly_name: "NetApp Volume vol1 Throughput", unit_of_measurement: "MB/s" },
      },
    }), {
      type: "custom:netapp-ontap-card",
      entities: { performance_throughput: "sensor.netapp_volume_vol1_throughput" },
    });
    expect(result?.total_throughput_bps).toBe(1000000);
  });

  it("applies the legacy opt-in only to the explicitly mapped MB/s sensor", () => {
    const config: NetAppOntapCardConfig = {
      type: "custom:netapp-ontap-card",
      legacy_volume_throughput_mb_s_is_mib_s: true,
      entities: { performance_throughput: "sensor.rate" },
    };
    const rate = (unit: string, setting = true) => DiscoveryService.discover(hass({
      "sensor.rate": { entity_id: "sensor.rate", state: "2", attributes: { unit_of_measurement: unit } },
    }), { ...config, legacy_volume_throughput_mb_s_is_mib_s: setting })?.total_throughput_bps;

    expect(rate("MB/s")).toBe(2097152);
    expect(rate("MB/s", false)).toBe(2000000);
    expect(rate("MBps")).toBe(2000000);
    expect(rate("GB/s")).toBe(2000000000);
    expect(rate("MiB/s")).toBe(2097152);
    expect(rate("Mbps")).toBe(250000);
    expect(rate("unknown")).toBeNull();

    const nativeUnit = DiscoveryService.discover(hass({
      "sensor.rate": { entity_id: "sensor.rate", state: "1", attributes: { native_unit_of_measurement: "MB/s" } },
    }), config);
    expect(nativeUnit?.total_throughput_bps).toBe(1048576);
  });

  it("does not apply the legacy opt-in to auto-discovered or topology throughput", () => {
    const config: NetAppOntapCardConfig = {
      type: "custom:netapp-ontap-card",
      legacy_volume_throughput_mb_s_is_mib_s: true,
    };
    const autoSensor = {
      entity_id: "sensor.cluster_throughput", state: "1", attributes: { unit_of_measurement: "MB/s" },
    };
    const readSensor = {
      entity_id: "sensor.cluster_read_throughput", state: "1", attributes: { unit_of_measurement: "MB/s" },
    };
    const auto = DiscoveryService.discover(hass({
      [autoSensor.entity_id]: autoSensor,
      [readSensor.entity_id]: readSensor,
    }), config);
    expect(auto?.total_throughput_bps).toBe(1000000);
    expect(auto?.read_throughput_bps).toBe(1000000);

    const mappedRead = DiscoveryService.discover(hass({
      [readSensor.entity_id]: readSensor,
    }), { ...config, entities: { performance_throughput: readSensor.entity_id } });
    expect(mappedRead?.total_throughput_bps).toBe(1048576);
    expect(mappedRead?.read_throughput_bps).toBe(1000000);

    const topology = DiscoveryService.discover(hass({
      "sensor.topology": {
        entity_id: "sensor.topology", state: "online", attributes: { total_throughput_bps: 42 },
      },
      [autoSensor.entity_id]: autoSensor,
    }), { ...config, entities: { topology_sensor: "sensor.topology", performance_throughput: autoSensor.entity_id } });
    expect(topology?.total_throughput_bps).toBe(42);
  });
});

// Synthetic fixtures shaped like the netapp_ontap integration's raw ONTAP REST records.
describe("DiscoveryService with netapp_ontap integration attributes", () => {
  const topologyAttributes = {
    friendly_name: "lab Topology",
    cluster: { name: "lab-cluster", uuid: "c-1", version: { full: "NetApp Release 9.8P1" } },
    nodes: [
      {
        name: "lab-01",
        uuid: "n-1",
        model: "FAS2554",
        serial_number: "SN-A",
        state: "up",
        version: { full: "NetApp Release 9.8P1" },
        uptime: 3600,
        ha: { enabled: true, partners: [{ name: "lab-02", uuid: "n-2" }] },
        controller: { over_temperature: "normal", failed_fan: { count: 0 }, failed_power_supply: { count: 0 } },
      },
      { name: "lab-02", uuid: "n-2", model: "FAS2554", state: "taken_over", ha: { partners: [{ name: "lab-01" }] } },
    ],
    aggregates: [
      { name: "aggr1", uuid: "a-1", state: "online", home_node: { name: "lab-01" }, space: { block_storage: { size: 1000, used: 250, available: 750 } } },
    ],
    volumes: [
      { name: "vol1", uuid: "v-1", state: "online", svm: { name: "svm1" }, aggregates: [{ name: "aggr1" }], space: { size: 100, used: 40, available: 60 }, metric: { iops: { total: 12 }, latency: { total: 1500 }, throughput: { total: 2048 } } },
    ],
    ethernet_ports: [{ uuid: "p-1", name: "e0a", node: { name: "lab-01" }, state: "up", speed: 10000, type: "physical" }],
    fc_ports: [{ uuid: "f-1", name: "0c", node: { name: "lab-01" }, state: "link_not_connected" }],
    disks: [
      { name: "1.0.0", uid: "d-1", state: "present", type: "sas", node: { name: "lab-01" } },
      { name: "1.0.1", uid: "d-2", state: "spare", type: "sas", node: { name: "lab-02" } },
      { name: "1.1.5", uid: "d-3", state: "reconstructing", type: "fsas" },
      { name: "NET-1.1", uid: "d-4", state: "broken" },
    ],
  };

  it("parses nested ONTAP records from the topology sensor", () => {
    const result = DiscoveryService.discover(hass({
      "sensor.lab_total_physical_disks": {
        entity_id: "sensor.lab_total_physical_disks", state: "4", attributes: { disks: topologyAttributes.disks },
      },
      "binary_sensor.other_node_health": {
        entity_id: "binary_sensor.other_node_health", state: "on", attributes: { node_name: "other-01" },
      },
      "sensor.lab_topology": { entity_id: "sensor.lab_topology", state: "lab-cluster", attributes: topologyAttributes },
    }), { type: "custom:netapp-ontap-card" });

    expect(result?.cluster_name).toBe("lab-cluster");
    expect(result?.version).toBe("NetApp Release 9.8P1");
    expect(result?.nodes.map((node) => node.state)).toEqual(["healthy", "error"]);
    expect(result?.nodes[0].ha_partner_names).toEqual(["lab-02"]);
    expect(result?.nodes[0].uptime_seconds).toBe(3600);
    expect(result?.nodes[0].controller?.over_temperature).toBe("normal");
    expect(result?.aggregates[0]).toMatchObject({ size_total_bytes: 1000, size_used_bytes: 250, used_percent: 25, node_name: "lab-01" });
    expect(result?.volumes[0]).toMatchObject({ svm_name: "svm1", aggregate_name: "aggr1", iops: 12, latency_ms: 1.5, throughput_bps: 2048 });
    expect(result?.ports.map((port) => [port.name, port.type, port.state, port.speed_gbps])).toEqual([
      ["e0a", "ethernet", "up", 10],
      ["0c", "fc", "down", undefined],
    ]);
    expect(result?.disks.map((disk) => disk.location?.shelf)).toEqual(["1.0", "1.0", "1.1", undefined]);
    expect(result?.disks.map((disk) => disk.state)).toEqual(["present", "spare", "degraded", "broken"]);
    expect(result?.disks[2]).toMatchObject({ raw_state: "reconstructing", bay: 5, location: { source: "disk-name" } });
    expect(result?.disk_count).toBe(4);
    expect(result?.shelves).toEqual([]);
  });

  it("uses node_state instead of the inverted node health binary state", () => {
    const result = DiscoveryService.discover(hass({
      "sensor.lab_topology": { entity_id: "sensor.lab_topology", state: "lab-cluster", attributes: { cluster: { name: "lab-cluster" }, nodes: [{ name: "lab-01" }, { name: "lab-02" }] } },
      "binary_sensor.netapp_node_lab_01_health": {
        entity_id: "binary_sensor.netapp_node_lab_01_health",
        state: "on",
        attributes: { friendly_name: "NetApp Node lab-01 Health", node_state: "up", recent_alerts: ["No active alerts detected"] },
      },
      "binary_sensor.netapp_node_lab_02_health": {
        entity_id: "binary_sensor.netapp_node_lab_02_health",
        state: "on",
        attributes: { friendly_name: "NetApp Node lab-02 Health", node_state: "unknown" },
      },
      "binary_sensor.lab_cluster_health": {
        entity_id: "binary_sensor.lab_cluster_health",
        state: "off",
        attributes: { friendly_name: "lab Cluster Health" },
      },
    }), { type: "custom:netapp-ontap-card" });

    expect(result?.nodes.map((node) => node.state)).toEqual(["healthy", "unknown"]);
    expect(result?.alerts).toEqual([]);
    // ONTAP did not report `healthy`, so the sensor's default "off" is not treated as healthy.
    expect(result?.healthy).toBeNull();
  });

  it("retains explicit shelf classification, bay evidence and UID-based disk locations", () => {
    const result = DiscoveryService.discover(hass({
      "sensor.other_topology": { entity_id: "sensor.other_topology", state: "online", attributes: {} },
      "sensor.lab_topology": {
        entity_id: "sensor.lab_topology",
        state: "online",
        attributes: {
          shelves: [{
            id: 0, name: "6.0", uid: "s1", internal: false, disk_count: 1,
            bays: [{ id: 0, has_disk: false }, { id: 5, has_disk: true }, { id: 8 }, { id: -1 }],
          }],
          disks: [{ name: "unparsed", shelf: { uid: "s1" }, bay: 5 }],
        },
      },
    }), { type: "custom:netapp-ontap-card", entities: { topology_sensor: "sensor.lab_topology" } });
    expect(result?.shelves[0]).toMatchObject({
      id: "0", internal: false, disk_count: 1,
      bays: [{ id: 0, has_disk: false }, { id: 5, has_disk: true }, { id: 8, has_disk: undefined }],
    });
    expect(result?.disks[0].location).toMatchObject({ shelf: "6.0", shelf_uid: "s1", bay: 5, source: "reported" });
  });

  it("treats an empty disk list as not reported and falls back to the disk overview sensor", () => {
    const basic = DiscoveryService.discover(hass({
      "sensor.lab_topology": { entity_id: "sensor.lab_topology", state: "lab-cluster", attributes: { cluster: { name: "lab-cluster" }, disks: [], disks_count: 0 } },
    }), { type: "custom:netapp-ontap-card" });
    expect(basic?.disk_count).toBeNull();

    const withOverview = DiscoveryService.discover(hass({
      "sensor.lab_topology": { entity_id: "sensor.lab_topology", state: "lab-cluster", attributes: { cluster: { name: "lab-cluster" }, disks: [] } },
      "sensor.lab_total_physical_disks": {
        entity_id: "sensor.lab_total_physical_disks",
        state: "2",
        attributes: { friendly_name: "lab Total Physical Disks", spare_disks: 1, broken_disks: 0, disks: [{ name: "1.0.3", state: "spare" }, { name: "1.0.4", state: "present" }] },
      },
    }), { type: "custom:netapp-ontap-card" });
    expect(withOverview?.disk_count).toBe(2);
    expect(withOverview?.spare_disk_count).toBe(1);
    expect(withOverview?.disks.map((disk) => disk.location?.bay)).toEqual([3, 4]);
  });
});
