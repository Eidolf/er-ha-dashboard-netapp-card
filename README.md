# NetApp ONTAP Storage Card for Home Assistant (`er-ha-netapp-ontap-card`)

[![hacs_badge](https://img.shields.io/badge/HACS-Custom-41BDF5.svg)](https://github.com/hacs/default)
[![GitHub release](https://img.shields.io/github/v/release/Eidolf/er-ha-dashboard-netapp-card)](https://github.com/Eidolf/er-ha-dashboard-netapp-card/releases)

A Home Assistant Lovelace custom card for monitoring **NetApp ONTAP** clusters. It renders the detected storage hardware as an interactive 3D server rack (three.js) and as matching 2D SVG elevations.

---

## 🌟 Key Features

- 🗄️ **3D server rack**: Every detected controller chassis and disk shelf is mounted as its own enclosure in a rack. You can rotate, zoom, select enclosures and inspect drive bays, controllers, IOMs and power supplies. It uses PBR materials, soft shadows and smooth camera transitions, and side panels fade out when they block the view.
- 📐 **2D rack elevation**: SVG front/rear views built from the same hardware model, so 2D and 3D always show the same configuration.
- 🧭 **Two levels**: *Rack overview* (all enclosures) → *Hardware detail* (front/rear face, individual disks and modules with their reported telemetry). Use the back/overview buttons or press `Escape` to return.
- 🧩 **Model-specific hardware**: The registry is built from verified NetApp documentation and covers FAS2554, FAS2552, FAS2520, DS4246, DS4243, DS2246, DS224C, DS212C and DS460C. A FAS2554 with two DS4246 shelves appears as three enclosures. Unknown models use a clearly labelled generic fallback.
- 📊 **Observed data only**: Health, disk states and capacity/performance metrics are shown only when the integration reports them. Missing data is shown as unknown, never as a sample value.
- 🔍 **Entity discovery and mapping**: Reads the `netapp_ontap` topology attributes and recognized sensors. Manual entity ID overrides are available.
- 🎨 **Visual GUI Editor** and 🌐 **English / German** localization.

> **What the card can and cannot know:** ONTAP does not report rack positions, so the card uses an automatic layout and labels it as such. To show your real installation, configure `rack_positions`.
>
> The [NetApp integration](https://github.com/Eidolf/er-ha-integration-netapp/tree/64a79743e96e7b5f5fa6893121b3efc953e68b0d) provides disk names at `advanced`/`all` detail levels. The card uses `stack.shelf.bay` names when explicit locations are missing. At lower detail levels a controller can still be detected, but no additional shelves are created from configuration alone.
>
> The integration does not currently poll shelves. Configure missing models with `shelf_models`; otherwise detected shelves remain generic. A reported internal/external flag takes precedence over module type, configuration and the shelf 0 convention. A DS4246 product ID alone does not tell you whether the storage is embedded or external.
>
> **Unknown is not empty.** A mapped disk or explicit shelf bay report establishes occupancy. Unreported bays stay unknown unless the shelf's own disk count matches the located population. A cluster-wide count or disk list cannot prove a bay is empty. Schematic arrangements and unverified heights are identified in the detail view.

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

### 3D Overview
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
```

### 2D SVG Rack Elevation
```yaml
type: custom:netapp-ontap-card
title: Datacenter Rack 04
mode: 2d
show_network: true
show_health: true
show_topology: true
```

### Physical rack layout (FAS2554 + two DS4246 shelves)

Enclosure IDs are `controller:<node names joined by +>` (sorted) and `shelf:<stack.shelf>`. They are shown in the hardware detail panel.

```yaml
type: custom:netapp-ontap-card
rack_units: 42
rack_positions:
  "controller:node-01+node-02": 10   # bottom rack unit (1-based)
  "shelf:1.1": 14
  "shelf:1.2": 18
shelf_models:
  "1.1": DS4246
  "1.2": DS4246
internal_shelf: "1.0"   # only needed when the controller's internal shelf is not shelf ID 0
```

### Manual entity mapping

Use explicit entity IDs when automatic discovery does not match your integration's naming:

```yaml
type: custom:netapp-ontap-card
auto_discovery: false
entities:
  topology_sensor: sensor.ontap_topology
  cluster_health: binary_sensor.ontap_cluster_health
  performance_iops: sensor.ontap_iops
  performance_latency: sensor.ontap_latency
  performance_throughput: sensor.ontap_throughput
```

For a **known legacy NetApp integration volume throughput sensor** that reports
`MB/s` after dividing by 1024², opt in explicitly:

```yaml
type: custom:netapp-ontap-card
entities:
  performance_throughput: sensor.netapp_volume_example_throughput
legacy_volume_throughput_mb_s_is_mib_s: true
```

The card cannot reliably identify that legacy sensor from its state or name.
This option affects only the mapped throughput sensor when its reported unit is
`MB/s`; other units and automatically discovered sensors are unchanged.
Reported topology metrics still take precedence over the mapped sensor. The
legacy integration rounds its sensor value, so the original precision cannot be
recovered.

---

## 🛠️ Configuration Options

| Option | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `type` | string | **Required** | `custom:netapp-ontap-card` |
| `title` | string | `NetApp ONTAP Cluster` | Custom card header title |
| `mode` | string | `3d` | Rendering mode: `3d` (WebGL rack) or `2d` (SVG rack elevation). Falls back to `2d` when WebGL is unavailable |
| `cluster_name` | string | *optional* | Filter for multi-cluster environments |
| `entity_prefix` | string | *optional* | Filter entity IDs starting with this prefix |
| `auto_discovery` | boolean | `true` | Automatically map integration entities |
| `legacy_volume_throughput_mb_s_is_mib_s` | boolean | `false` | Interpret `MB/s` as MiB/s only for the explicitly mapped legacy volume throughput sensor |
| `show_performance`| boolean | `true` | Show IOPS, Latency, and Throughput KPIs |
| `show_topology` | boolean | `true` | Toggle expandable logical storage hierarchy tree |
| `show_network` | boolean | `true` | Display reported network ports |
| `show_alerts` | boolean | `true` | Display EMS event notifications & hardware alarms |
| `camera_preset` | string | `isometric` | 3D overview camera direction (`isometric`, `front`, `top`) |
| `rack_units` | number | *automatic* | Rack height in U (4–60). Default: smallest standard size that fits |
| `rack_positions` | map | *optional* | Bottom rack unit per enclosure ID. Invalid or overlapping positions are reported and placed automatically |
| `shelf_models` | map | *optional* | Shelf model per shelf ID (`stack.shelf`), used when the integration does not report shelf models |
| `internal_shelf` | string | *optional* | Identify an observed internal shelf (`stack.shelf`) when its role isn't reported. Cannot override an explicitly external shelf |
| `entities.topology_sensor` | string | *optional* | Explicit topology sensor entity ID |
| `entities.cluster_health` | string | *optional* | Explicit cluster health entity ID |
| `entities.disk_overview` | string | *optional* | Explicit disk count entity ID |
| `entities.performance_iops` | string | *optional* | Explicit total IOPS sensor entity ID |
| `entities.performance_latency` | string | *optional* | Explicit latency sensor entity ID |
| `entities.performance_throughput` | string | *optional* | Explicit throughput sensor entity ID |

`show_capacity` controls capacity display. Legacy particle, animation, glow, and theme options are accepted in existing YAML for compatibility, but are not used.

---

## 🧑‍💻 Development

```bash
npm install
npx tsc --noEmit -p .   # type-check
npm test                # vitest
npm run build           # writes dist/netapp-ontap-card.js
```

See [docs/AI-DEVELOPMENT-HANDOFF.md](docs/AI-DEVELOPMENT-HANDOFF.md) for the architecture, verified decisions and known limitations.

---

## 📄 License
MIT
