# NetApp ONTAP Storage Card for Home Assistant (`er-ha-netapp-ontap-card`)

[![hacs_badge](https://img.shields.io/badge/HACS-Custom-41BDF5.svg)](https://github.com/hacs/default)
[![GitHub release](https://img.shields.io/github/v/release/Eidolf/er-ha-dashboard-netapp-card)](https://github.com/Eidolf/er-ha-dashboard-netapp-card/releases)

A commercial-grade Home Assistant Lovelace custom card visualizing **NetApp ONTAP** storage appliances as an interactive **2D Rack Layout** and a **3D WebGL Digital Twin** with live particle telemetry streams (inspired by the Helios architecture).

---

## 🌟 Key Features

- 🧊 **3D WebGL Digital Twin**: Fully rendered 3D NetApp appliance & rack built with Three.js (interactive orbit, pan, zoom, and hardware LED indicators).
- 📐 **2D SVG Appliance View**: High-fidelity, responsive SVG front-facing rack mount view with controller modules, active drive bays, and port indicators.
- ⚡ **Live Particle Telemetry Streams**:
  - 🔵 **Read IOPS** (Blue particle streams)
  - 🟠 **Write IOPS** (Orange particle streams)
  - 🟢 **NFS Traffic** (Green particle streams)
  - 🔷 **SMB/CIFS Traffic** (Cyan particle streams)
  - 🟣 **SnapMirror Replication** (Purple streams)
  - *Particle velocity and density dynamically map to live storage throughput and IOPS!*
- 🔍 **Zero Hardcoding Auto-Discovery**: Automatically queries and discovers sensors, topology hierarchies (Cluster $\to$ Nodes $\to$ Aggregates $\to$ Volumes $\to$ Disks $\to$ Ports) and health sensors provided by the `er-ha-integration-netapp` integration.
- 🎨 **Visual GUI Editor**: Full Lovelace card editor supporting real-time configuration of layers, camera angles, themes, animation speeds, and filters.
- 🌐 **Bilingual (EN / DE)**: Full English and German localization.

---

## 🚀 Installation

### HACS (Recommended)
1. Open **HACS** in your Home Assistant instance.
2. Go to **Frontend** $\to$ click the 3 dots in the upper right $\to$ **Custom repositories**.
3. Enter repository URL: `https://github.com/Eidolf/er-ha-dashboard-netapp-card`
4. Type: **Dashboard** / **Lovelace**.
5. Click **Download**.

### Manual Installation
1. Download `dist/netapp-ontap-card.js`.
2. Place the file inside your Home Assistant `<config>/www/` directory.
3. Add the resource reference in Lovelace Dashboard configuration:
   ```yaml
   resources:
     - url: /local/netapp-ontap-card.js
       type: module
   ```

---

## 📋 Lovelace Configuration Examples

### Minimal Setup (Auto-Discovery)
```yaml
type: custom:netapp-ontap-card
```

### Advanced 3D Digital Twin Setup
```yaml
type: custom:netapp-ontap-card
title: Production NetApp SAN/NAS
mode: 3d
cluster_name: ontap-cluster-01
auto_discovery: true
show_header: true
show_performance: true
show_capacity: true
show_health: true
show_network: true
show_topology: true
show_alerts: true
camera_preset: isometric
animation_speed: 1.0
particle_density: 1.2
particle_stream_type: mixed
enable_glow: true
enable_heat_overlay: true
enable_particles: true
```

### 2D SVG Rack-Mount Layout
```yaml
type: custom:netapp-ontap-card
title: Datacenter Rack 04 - Shelf A
mode: 2d
show_network: true
show_health: true
show_topology: true
```

---

## 🛠️ Configuration Options

| Option | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `type` | string | **Required** | `custom:netapp-ontap-card` |
| `title` | string | `NetApp ONTAP Cluster` | Custom card header title |
| `mode` | string | `3d` | Rendering mode: `3d` (WebGL Digital Twin) or `2d` (SVG Rack View) |
| `cluster_name` | string | *optional* | Filter for multi-cluster environments |
| `entity_prefix` | string | *optional* | Filter entity IDs starting with this prefix |
| `auto_discovery` | boolean | `true` | Automatically map integration entities |
| `show_performance`| boolean | `true` | Show IOPS, Latency, Throughput and Capacity KPIs |
| `show_topology` | boolean | `true` | Toggle expandable logical storage hierarchy tree |
| `show_network` | boolean | `true` | Display active Ethernet & FC ports |
| `show_alerts` | boolean | `true` | Display EMS event notifications & hardware alarms |
| `camera_preset` | string | `isometric` | 3D Camera preset (`isometric`, `front`, `top`) |
| `animation_speed`| number | `1.0` | 3D particle and LED animation speed multiplier |
| `particle_density`| number | `1.0` | Particle count multiplier |
| `enable_particles`| boolean | `true` | Enable real-time telemetry stream particles |
| `enable_glow` | boolean | `true` | Enable hardware status glow effects |

---

## 📄 License
MIT © Andreas Eidolf
