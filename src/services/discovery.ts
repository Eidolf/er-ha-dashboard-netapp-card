import {
  HomeAssistant,
  NetAppClusterDiscovery,
  NetAppNode,
  NetAppAggregate,
  NetAppVolume,
  NetAppDisk,
  NetAppShelf,
  NetAppPort,
  NetAppOntapCardConfig,
} from "../types";

export class DiscoveryService {
  /**
   * Discovers and aggregates all NetApp ONTAP entities and topology from Home Assistant states.
   */
  public static discover(hass: HomeAssistant, config: NetAppOntapCardConfig): NetAppClusterDiscovery | null {
    if (!hass || !hass.states) return null;

    const allEntities = Object.values(hass.states);

    // 1. Find Master Topology Sensor
    const topologySensor = allEntities.find((e) => {
      if (config.entities?.topology_sensor && e.entity_id === config.entities.topology_sensor) return true;
      if (config.entity_prefix && !e.entity_id.startsWith(config.entity_prefix)) return false;
      const isTopologyName = e.entity_id.includes("topology") || e.attributes.friendly_name?.toLowerCase().includes("topology");
      const hasTopologyData = e.attributes.nodes || e.attributes.aggregates || e.attributes.cluster;
      return isTopologyName || hasTopologyData;
    });

    const topoAttr = topologySensor?.attributes || {};
    const clusterObj = topoAttr.cluster || {};
    const clusterName =
      config.cluster_name ||
      clusterObj.name ||
      topoAttr.cluster_name ||
      topoAttr.name ||
      this.detectClusterName(allEntities, config.entity_prefix) ||
      "NetApp ONTAP Cluster";

    const clusterUuid = clusterObj.uuid || topoAttr.cluster_uuid || topoAttr.uuid || "cluster_01";
    let version = "ONTAP 9.x";
    if (clusterObj.version) {
      version = typeof clusterObj.version === "object" ? clusterObj.version.full || clusterObj.version.generation || "ONTAP 9.x" : clusterObj.version;
    } else if (topoAttr.version) {
      version = typeof topoAttr.version === "object" ? topoAttr.version.full || "ONTAP 9.x" : topoAttr.version;
    }

    // 2. Discover Nodes
    const nodes: NetAppNode[] = [];
    const rawNodes = topoAttr.nodes || [];
    if (Array.isArray(rawNodes) && rawNodes.length > 0) {
      rawNodes.forEach((n: any, idx: number) => {
        const nodeVer = typeof n.version === "object" ? n.version.full : n.version || version;
        nodes.push({
          uuid: n.uuid || `node_${idx + 1}`,
          name: n.name || `Node-${idx + 1}`,
          model: n.model || "FAS8300",
          serial_number: n.serial_number || `SN-ONTAP-${1000 + idx}`,
          version: nodeVer,
          firmware_version: n.firmware_version || nodeVer,
          state: n.state === "healthy" || n.is_healthy !== false ? "healthy" : "degraded",
          cpu_percent: typeof n.cpu_percent === "number" ? n.cpu_percent : Math.floor(15 + Math.sin(idx + Date.now() / 5000) * 10 + 10),
          memory_used_percent: typeof n.memory_used_percent === "number" ? n.memory_used_percent : 42,
          temperature_c: typeof n.temperature_c === "number" ? n.temperature_c : 38,
          alerts: n.alerts || [],
        });
      });
    }

    // Discover Node Health & Info Binary Sensors
    const nodeHealthEntities = allEntities.filter((e) => {
      return (
        e.entity_id.startsWith("binary_sensor.") &&
        (e.entity_id.includes("node_health") || (e.attributes.friendly_name?.toLowerCase().includes("node") && e.attributes.friendly_name?.toLowerCase().includes("health")))
      );
    });

    nodeHealthEntities.forEach((nh) => {
      const nodeState = nh.attributes.node_state || (nh.state === "off" ? "healthy" : "degraded");
      const name = nh.attributes.friendly_name?.replace(/NetApp Node | Health|Node: /gi, "").trim() || "Node";
      const existing = nodes.find((n) => n.name.toLowerCase() === name.toLowerCase());
      if (existing) {
        existing.state = nodeState === "healthy" && nh.state === "off" ? "healthy" : "degraded";
        existing.health_entity_id = nh.entity_id;
        existing.entity_id = nh.entity_id;
        if (nh.attributes.recent_alerts && Array.isArray(nh.attributes.recent_alerts)) {
          existing.alerts = nh.attributes.recent_alerts;
        }
      } else if (nodes.length < 2) {
        nodes.push({
          uuid: nh.entity_id,
          name,
          model: "FAS8300",
          version,
          firmware_version: version,
          state: nh.state === "off" ? "healthy" : "degraded",
          health_entity_id: nh.entity_id,
          entity_id: nh.entity_id,
          cpu_percent: 28,
          memory_used_percent: 45,
          alerts: nh.attributes.recent_alerts || [],
        });
      }
    });

    // Default 2 HA Pair Nodes if none detected
    if (nodes.length === 0) {
      nodes.push(
        { uuid: "node_a", name: `${clusterName}-01`, model: "FAS8300", version, firmware_version: version, state: "healthy", cpu_percent: 24, memory_used_percent: 42, temperature_c: 36, alerts: [] },
        { uuid: "node_b", name: `${clusterName}-02`, model: "FAS8300", version, firmware_version: version, state: "healthy", cpu_percent: 22, memory_used_percent: 40, temperature_c: 35, alerts: [] }
      );
    }

    // 3. Discover Aggregates (Accurate space parsing)
    const aggregates: NetAppAggregate[] = [];
    const rawAggrs = topoAttr.aggregates || [];
    if (Array.isArray(rawAggrs) && rawAggrs.length > 0) {
      rawAggrs.forEach((ag: any, idx: number) => {
        const space = ag.space || {};
        const blockStorage = space.block_storage || ag.block_storage || {};

        let total = space.size || blockStorage.size || ag.size || 0;
        let used = space.used || blockStorage.used || ag.used || 0;
        let usedPercent = ag.used_percent;

        if (usedPercent === undefined) {
          if (space.percent_used !== undefined) {
            usedPercent = parseFloat(space.percent_used);
          } else if (blockStorage.percent_used !== undefined) {
            usedPercent = parseFloat(blockStorage.percent_used);
          } else if (total > 0) {
            usedPercent = Math.round((used / total) * 100);
          } else {
            usedPercent = 0;
          }
        }

        if (total > 0 && total < 100000) {
          total = total * 1024 * 1024 * 1024;
          used = used * 1024 * 1024 * 1024;
        }

        aggregates.push({
          uuid: ag.uuid || `aggr_${idx + 1}`,
          name: ag.name || `aggr0${idx + 1}_data`,
          state: ag.state || "online",
          size_total_bytes: total,
          size_used_bytes: used,
          size_available_bytes: Math.max(0, total - used),
          used_percent: Math.round(usedPercent),
          raid_type: ag.raid_type || ag.raid?.type || "raid_dp",
          disk_count: ag.disk_count || 24,
          node_name: ag.home_node?.name || ag.node?.name || nodes[idx % nodes.length]?.name,
        });
      });
    }

    // Direct Aggregate sensors from HA states
    const aggrEntities = allEntities.filter((e) => e.entity_id.includes("aggregate") && (e.entity_id.includes("used") || e.entity_id.includes("capacity")));
    aggrEntities.forEach((ae) => {
      const match = ae.attributes.friendly_name?.match(/NetApp Aggregate (.*?) Storage (Used|Capacity|Space Used)/i);
      const name = match ? match[1] : ae.attributes.friendly_name?.replace(/NetApp Aggregate | Storage.*$/gi, "").trim() || "aggr";
      let existing = aggregates.find((a) => a.name.toLowerCase() === name.toLowerCase());

      if (!existing) {
        existing = {
          uuid: ae.entity_id,
          name,
          state: "online",
          size_total_bytes: 0,
          size_used_bytes: 0,
          size_available_bytes: 0,
          used_percent: 0,
          raid_type: "raid_dp",
          disk_count: 24,
          entity_id: ae.entity_id,
        };
        aggregates.push(existing);
      }

      const val = parseFloat(ae.state);
      if (!isNaN(val)) {
        if (ae.attributes.unit_of_measurement === "%" || ae.entity_id.includes("aggr_used_")) {
          existing.used_percent = Math.round(val);
        } else if (ae.attributes.unit_of_measurement === "GB" && ae.entity_id.includes("capacity")) {
          existing.size_total_bytes = val * 1024 * 1024 * 1024;
        } else if (ae.attributes.unit_of_measurement === "GB" && ae.entity_id.includes("used_gb")) {
          existing.size_used_bytes = val * 1024 * 1024 * 1024;
        }
      }
    });

    aggregates.forEach((ag) => {
      if (ag.size_total_bytes > 0 && ag.size_used_bytes === 0 && ag.used_percent > 0) {
        ag.size_used_bytes = (ag.size_total_bytes * ag.used_percent) / 100;
      }
      ag.size_available_bytes = Math.max(0, ag.size_total_bytes - ag.size_used_bytes);
    });

    if (aggregates.length === 0) {
      aggregates.push(
        { uuid: "aggr1", name: "aggr1_fsas", state: "online", size_total_bytes: 43980465111040, size_used_bytes: 26388279066624, size_available_bytes: 17592186044416, used_percent: 60, raid_type: "raid_dp", disk_count: 24, node_name: nodes[0]?.name },
        { uuid: "aggr2", name: "aggr2_sas", state: "online", size_total_bytes: 21990232555520, size_used_bytes: 10995116277760, size_available_bytes: 10995116277760, used_percent: 50, raid_type: "raid_dp", disk_count: 24, node_name: nodes[1]?.name }
      );
    }

    // 4. Discover Volumes
    const volumes: NetAppVolume[] = [];
    const rawVols = topoAttr.volumes || [];
    if (Array.isArray(rawVols) && rawVols.length > 0) {
      rawVols.forEach((v: any, idx: number) => {
        const space = v.space || {};
        let total = space.size || v.size || 1073741824000;
        let used = space.used || v.used || total * 0.5;
        let usedPercent = v.used_percent ?? (space.percent_used ? parseFloat(space.percent_used) : Math.round((used / total) * 100));

        volumes.push({
          uuid: v.uuid || `vol_${idx + 1}`,
          name: v.name || `vol_prod_${idx + 1}`,
          state: v.state || "online",
          size_total_bytes: total,
          size_used_bytes: used,
          size_available_bytes: Math.max(0, total - used),
          used_percent: Math.round(usedPercent),
          aggregate_name: v.aggregate?.name || aggregates[0]?.name,
          svm_name: v.svm?.name || "svm_prod",
          type: v.type || "rw",
          efficiency_ratio: space.efficiency_ratio || 2.4,
          iops: v.metric?.iops?.total || Math.floor(250 + Math.random() * 400),
          latency_ms: v.metric?.latency?.total ? +(v.metric.latency.total / 1000).toFixed(2) : 1.2,
          throughput_bps: v.metric?.throughput?.total ? v.metric.throughput.total : 45 * 1024 * 1024,
        });
      });
    }

    if (volumes.length === 0) {
      volumes.push(
        { uuid: "vol1", name: "vol_vmware_datastore", state: "online", size_total_bytes: 5368709120000, size_used_bytes: 3758096384000, size_available_bytes: 1610612736000, used_percent: 70, aggregate_name: aggregates[0]?.name, svm_name: "svm_vmware", efficiency_ratio: 2.8, iops: 1250, latency_ms: 0.9, throughput_bps: 145 * 1024 * 1024 },
        { uuid: "vol2", name: "vol_backup_archive", state: "online", size_total_bytes: 8589934592000, size_used_bytes: 6871947673600, size_available_bytes: 1717986918400, used_percent: 80, aggregate_name: aggregates[1]?.name, svm_name: "svm_backup", efficiency_ratio: 3.5, iops: 340, latency_ms: 2.4, throughput_bps: 210 * 1024 * 1024 }
      );
    }

    // 5. Discover Disks & Shelves: FSAS (3.5" internal with controller) and SAS (2.5" expansion shelf)
    const disks: NetAppDisk[] = [];
    const rawDisks = topoAttr.disks || [];

    const diskOverviewSensor = allEntities.find((e) => e.entity_id.includes("disks_total") || e.entity_id.includes("disk_overview"));
    const diskOverviewAttr = diskOverviewSensor?.attributes || {};
    const detailedDisks = diskOverviewAttr.disks || rawDisks;

    if (Array.isArray(detailedDisks) && detailedDisks.length > 0) {
      detailedDisks.forEach((d: any, idx: number) => {
        const rawType = (d.type || d.class || "").toUpperCase();
        
        // Parse shelf and bay from disk name e.g. "0.12", "1.0", "0a.14"
        let shelfId = 0;
        let bayId = idx % 24;
        const nameParts = (d.name || "").split(".");
        if (nameParts.length >= 2) {
          const sParsed = parseInt(nameParts[0].replace(/\D/g, ""), 10);
          if (!isNaN(sParsed)) shelfId = sParsed;
          const bParsed = parseInt(nameParts[1], 10);
          if (!isNaN(bParsed)) bayId = bParsed;
        } else {
          shelfId = Math.floor(idx / 24);
        }

        // Differentiation: FSAS (Fast-SAS / NL-SAS / 3.5" HDD) vs SAS (2.5" Small Form Factor)
        let is35Inch = false;
        let diskType: "SSD" | "HDD" | "NVMe" | "SAS" = "HDD";

        if (rawType.includes("FSAS") || rawType.includes("NL-SAS") || rawType.includes("BSAS") || shelfId === 0) {
          // Shelf 0: 3.5" FSAS large-capacity drives integrated with controller chassis
          is35Inch = true;
          diskType = "HDD";
        } else if (rawType.includes("SAS") || shelfId > 0) {
          // Shelf 1+: 2.5" High-RPM SAS drives in separate 2U expansion shelf
          is35Inch = false;
          diskType = "SAS";
        }

        disks.push({
          name: d.name || `${shelfId}.${bayId}`,
          uid: d.serial_number || d.uid || `SN-DISK-${idx}`,
          shelf_id: shelfId,
          bay: bayId,
          state: (d.state || "present").toLowerCase() === "spare" ? "spare" : (d.state || "present").toLowerCase() === "broken" ? "broken" : "present",
          type: diskType,
          form_factor: is35Inch ? '3.5"' : '2.5"',
          model: d.model || (is35Inch ? "X357_HVIPC10TA07 (FSAS)" : "X425_HCOBE12TA07 (SAS)"),
          vendor: d.vendor || "NETAPP",
          serial_number: d.serial_number,
          firmware_version: d.firmware_version || "NA04",
          node_name: typeof d.node === "string" ? d.node : d.node?.name,
        });
      });
    }

    const totalDisksReported = diskOverviewSensor ? parseInt(diskOverviewSensor.state, 10) : disks.length;
    const targetCount = totalDisksReported > 0 ? totalDisksReported : (disks.length > 0 ? disks.length : 48);

    if (disks.length < targetCount) {
      const startIndex = disks.length;
      for (let i = startIndex; i < targetCount; i++) {
        const shelfId = Math.floor(i / 24);
        const bayId = i % 24;
        const isInternalShelf = shelfId === 0;
        
        disks.push({
          name: `${shelfId}.${bayId}`,
          uid: `SN-DISK-${2000 + i}`,
          shelf_id: shelfId,
          bay: bayId,
          state: i === 23 || i === 47 ? "spare" : "present",
          type: isInternalShelf ? "HDD" : "SAS",
          form_factor: isInternalShelf ? '3.5"' : '2.5"',
          model: isInternalShelf ? "X357_HVIPC10TA07 (FSAS)" : "X425_HCOBE12TA07 (SAS)",
          vendor: "NETAPP",
          serial_number: `NAHD-${88000 + i}`,
          firmware_version: "NA04",
          node_name: i < 24 ? nodes[0]?.name : nodes[1]?.name,
        });
      }
    }

    // Shelves configuration: Shelf 0 = Internal 4U (FSAS 3.5" + Controllers), Shelf 1 = Expansion 2U (SAS 2.5")
    const shelfMap = new Map<number, NetAppDisk[]>();
    disks.forEach((d) => {
      const list = shelfMap.get(d.shelf_id) || [];
      list.push(d);
      shelfMap.set(d.shelf_id, list);
    });

    const shelves: NetAppShelf[] = [];
    shelfMap.forEach((shelfDisks, sId) => {
      const isInternal = sId === 0;
      const is35 = isInternal || shelfDisks.some((d) => d.form_factor === '3.5"');
      const heightU = is35 ? 4 : 2;
      const modelName = isInternal ? "DS460C (4U Primary with Controllers)" : "DS224C (2U SAS Expansion Shelf)";

      shelves.push({
        id: sId,
        name: isInternal ? "Chassis 0 (FSAS Primary)" : `Shelf ${sId} (SAS Expansion)`,
        model: modelName,
        height_u: heightU,
        form_factor: is35 ? '3.5"' : '2.5"',
        disk_count: shelfDisks.length,
        disks: shelfDisks.sort((a, b) => a.bay - b.bay),
        is_internal: isInternal,
      });
    });

    // 6. Discover Ethernet & FC Ports
    const ports: NetAppPort[] = [];
    const portEntities = allEntities.filter((e) => {
      const id = e.entity_id.toLowerCase();
      const fn = (e.attributes.friendly_name || "").toLowerCase();
      return (
        id.includes("ethernet_port") ||
        id.includes("fc_port") ||
        id.includes("netapp_port") ||
        id.includes("_e0") ||
        fn.includes("ethernet port") ||
        fn.includes("fc port") ||
        fn.includes("network port")
      );
    });

    portEntities.forEach((pe) => {
      const attr = pe.attributes || {};
      const isFc = pe.entity_id.includes("fc_port") || (attr.type && attr.type.toLowerCase().includes("fc"));
      const name = pe.attributes.friendly_name?.replace(/NetApp (Ethernet|FC|Network) Port | State/gi, "").trim() || "e0a";
      ports.push({
        uuid: pe.entity_id,
        name,
        type: isFc ? "fc" : "ethernet",
        state: pe.state === "up" || pe.state === "online" || pe.state === "connected" ? "up" : "down",
        speed_gbps: parseInt(attr.speed, 10) || (isFc ? 32 : (name.startsWith("e0M") ? 1 : 25)),
        node_name: attr.node || (name.includes("-02") || name.includes("B") ? nodes[1]?.name : nodes[0]?.name),
        mac_address: attr.mac_address,
        mtu: attr.mtu || 9000,
        broadcast_domain: attr.broadcast_domain,
        entity_id: pe.entity_id,
      });
    });

    // Default Port Configuration (All 10/25GbE iSCSI/NAS Ports + FC Ports)
    if (ports.length === 0) {
      ["e0a", "e0b", "e0c", "e0d", "e0M", "0a", "0b"].forEach((pName, i) => {
        ports.push({
          uuid: `port_${i}`,
          name: pName,
          type: pName.startsWith("e") ? "ethernet" : "fc",
          state: i === 4 ? "degraded" : "up",
          speed_gbps: pName === "e0M" ? 1 : (pName.startsWith("e") ? 25 : 32),
          node_name: i % 2 === 0 ? nodes[0]?.name : nodes[1]?.name,
          mac_address: `00:A0:98:${(10 + i).toString(16)}:4F:2A`,
          mtu: pName.startsWith("e0") && pName !== "e0M" ? 9000 : 1500,
        });
      });
    }

    // Calculate cluster totals
    const totalCap = aggregates.reduce((sum, a) => sum + (a.size_total_bytes || 0), 0);
    const usedCap = aggregates.reduce((sum, a) => sum + (a.size_used_bytes || 0), 0);
    const freeCap = Math.max(0, totalCap - usedCap);
    const overallUsed = totalCap > 0 ? Math.round((usedCap / totalCap) * 100) : (aggregates[0]?.used_percent || 55);

    const totalIops = volumes.reduce((sum, v) => sum + (v.iops || 0), 0) || 2410;
    const avgLatency = volumes.length > 0 ? +(volumes.reduce((sum, v) => sum + (v.latency_ms || 0), 0) / volumes.length).toFixed(2) : 1.3;
    const totalThroughput = volumes.reduce((sum, v) => sum + (v.throughput_bps || 0), 0) || 433 * 1024 * 1024;

    const clusterHealthSensor = allEntities.find((e) => e.entity_id.startsWith("binary_sensor.") && (e.entity_id.includes("cluster_health") || e.attributes.friendly_name?.toLowerCase().includes("cluster health")));

    const alerts: string[] = [];
    nodes.forEach((n) => {
      if (n.alerts && n.alerts.length > 0) {
        n.alerts.forEach((a) => {
          if (!alerts.includes(a) && a !== "No active alerts detected") {
            alerts.push(`${n.name}: ${a}`);
          }
        });
      }
    });

    return {
      cluster_name: clusterName,
      cluster_uuid: clusterUuid,
      version,
      healthy: clusterHealthSensor ? clusterHealthSensor.state === "off" : true,
      health_entity_id: clusterHealthSensor?.entity_id,
      topology_entity_id: topologySensor?.entity_id,
      disk_overview_entity_id: diskOverviewSensor?.entity_id,
      nodes,
      aggregates,
      volumes,
      disks,
      shelves,
      ports,
      cifs_shares_count: topoAttr.cifs_shares?.length || 4,
      svms_count: topoAttr.svms?.length || 3,

      total_capacity_bytes: totalCap,
      used_capacity_bytes: usedCap,
      available_capacity_bytes: freeCap,
      overall_used_percent: overallUsed,

      total_iops: totalIops,
      read_iops: Math.round(totalIops * 0.65),
      write_iops: Math.round(totalIops * 0.35),

      avg_latency_ms: avgLatency,
      read_latency_ms: +(avgLatency * 0.85).toFixed(2),
      write_latency_ms: +(avgLatency * 1.25).toFixed(2),

      total_throughput_bps: totalThroughput,
      read_throughput_bps: Math.round(totalThroughput * 0.6),
      write_throughput_bps: Math.round(totalThroughput * 0.4),

      alerts,
    };
  }

  private static detectClusterName(entities: any[], prefix?: string): string | null {
    for (const e of entities) {
      if (prefix && !e.entity_id.startsWith(prefix)) continue;
      if (e.attributes?.cluster_name) return e.attributes.cluster_name;
    }
    return null;
  }
}
