# AI Development Handoff – er-ha-dashboard-netapp-card

Read this file before changing the project. Keep it concise and factual and update it after each major phase.

- **Target:** 1.0.0 stable.
  - `package.json` and `CARD_VERSION` already read `1.0.0`; tags `v1.0.0-pre1..3` exist.
  - **Do not tag or publish 1.0.0** until the owner asks.
- **Status:** the rack and shelf-evidence refinements are implemented and validated locally, not in a live HA installation.
- Review follow-up updates the 3D camera preset in an existing scene, restores the narrow-card viewport height, and labels selectable 2D bays with localized occupancy.
- Discovery honors explicit health and disk mappings, normalizes legacy usage names, limits automatic performance candidates by scope, and converts reported throughput sensor units to bytes/s.
- Throughput units distinguish decimal bytes, binary bytes and decimal bits. The integration at `64a7974` labels volume throughput `MB/s` while dividing by 1024²; runtime state does not unambiguously identify that sensor. An explicit compatibility option applies binary scaling only to the mapped sensor; otherwise reported units are used.
- When no topology entity is available, discovery prefers controller-bearing inventory over disk-only inventory.
- Review follow-up preserves distinct shelf UIDs and ambiguous internal candidates, checks out-of-range occupancy, bounds configured rack positions, and improves 2D focus, editor labels, theme colors and 3D pointer handling.
- Shelf model guidance uses reported shelf numbers independently of unique grouping keys; duplicate identifiers remain unresolved.

## 1. Data source (verified against `Eidolf/er-ha-integration-netapp` @ `64a7974`)

| Item | Integration behaviour | Card consequence |
| --- | --- | --- |
| Nodes | `GET /api/cluster/nodes?fields=*` → model, serial, HA, controller FRU/fan/PSU/NVRAM telemetry | Controller model is **reported** and used for identification |
| Node health | The integration checks `state != "healthy"` even for `up` | Card prefers the raw `node_state` attribute, including `unknown` |
| Disks | Only at detail level `advanced`/`all`. Fields: `name,uid,serial_number,state,type,class,model,vendor,rpm,firmware_version,node.name`. No `bay`/`shelf`/`drawer` | Location is parsed from the disk name `stack.shelf.bay`; explicit fields win if the integration ever sends them |
| Shelves | `/api/storage/shelves` is **not polled** | Disk locations identify shelf groups. `shelf_models` can supply a missing model, not create a shelf. Hardware health stays unknown; disk faults can still indicate degradation |
| Rack positions | Not available in ONTAP | Automatic layout unless `rack_positions` is configured |

## 2. Architecture

```
hass.states ─► services/discovery.ts ─► hardware/inventory.ts ─► hardware/rack-layout.ts
                                         (enclosures + evidence)   (U positions, warnings)
                                                   │
                     ┌─────────────────────────────┼──────────────────────────────┐
                     ▼                             ▼                              ▼
   renderers/2d/svg-hardware-renderer.ts    renderers/3d/* (three.js)    card/hardware-panel.ts
                     └─────── both use hardware/layout.ts (shared mm geometry) ───┘
```

**Hardware model (`src/hardware/`)**

- `specs.ts` – the verified hardware registry: FAS2554, FAS2552, FAS2520, DS4246, DS4243, DS2246, DS224C, DS212C and DS460C.
  - Each spec has `sources` (URLs) and an `unverified` list.
  - Only add values that are backed by a manufacturer source.
- `layout.ts` – physical component layout in millimetres: front bays and rear controllers/IOMs/PSUs.
  - Unverified bay grids are drawn as a `schematic` grid.
  - Rear modules are always approximate; `arrangementVerified` is set when NetApp documents the arrangement.
  - Shared by 2D and 3D, so both views show the same hardware.
- `inventory.ts` – builds the enclosures:
  - Controller chassis: `controller:<node names, sorted, joined by +>`.
  - Additional disk shelves: `shelf:<stack.shelf>`.
  - Internal shelf resolution: explicit `internal` (including `false`), then [documented module type](https://kb.netapp.com/on-prem/ontap/OHW/OHW-KBs/How_do_shelf_product_IDs_and_modules_in_ONTAP_map_to_a_model_of_a_shelf_or_storage_system_with_embedded_storage), then config `internal_shelf`, then model guidance for ID 0. DS4246 + IOM6E is embedded, unlike DS4246 + IOM6. Unknown controllers can have embedded storage. Unresolved internal shelves are not separate enclosures.
  - Bay occupancy is independent of telemetry. A mapped disk or [shelf `bays[].has_disk`](https://docs.netapp.com/us-en/ontap-restapi/storage_shelves_endpoint_overview.html) establishes occupancy. Missing slots stay unknown unless a consistent shelf `disk_count` accounts for every disk (including zero). A cluster-wide disk list is not sufficient.
  - Identification and internal shelf decisions are recorded as `evidence` and shown in the UI.
  - It never infers a model from the disk count.
- `rack-layout.ts`:
  - Configured positions are validated (`position-invalid`, `position-overlap`, `rack-too-small`).
  - All other enclosures are placed automatically from U2, controllers first.
  - Rack height is the smallest standard size ≥ top+2.
  - Automatic mode is labelled "Automatic layout – rack positions are not reported by ONTAP".

**2D renderer (`renderers/2d/svg-hardware-renderer.ts`)**

- `renderRackSvg`: the Level 1 rack elevation. `compact` drops the callout column when the card is narrower than 520 px.
- `renderEnclosureSvg`: Level 2 front or rear view with selectable bays and modules. Both modes share the same schematic port layout and distinguish unknown, occupied and empty bays.

**3D renderer (`renderers/3d/`)**

- `rack-model.ts` – a generic 600×1000 mm cabinet with posts and rails. Side panels and the roof fade out when they block the view.
- `enclosure-model.ts` – procedural enclosures, drive carriers, controller/IOM/PSU modules, LEDs and pick info.
- `scene-manager.ts`:
  - ACES tone mapping, a RoomEnvironment PMREM environment and PCF soft shadows (updated manually).
  - A tiled floor.
  - OrbitControls with damping, plus keyboard control: arrow keys (Shift for larger steps) and +/-.
  - Animated camera focus and occluder-aware picking.
  - `destroy()` stops frames, removes listeners and disposes rendering resources.
- `textures.ts` – canvas textures for rails, perforation, labels and the floor.

**Card (`src/card/`)**

- `netapp-ontap-card.ts`:
  - Level 1/2 state (`_selection`, `_face`) and the 2D/3D toggle.
  - WebGL failure falls back to 2D.
  - Enter/Space selects; Escape goes back.
  - The scene signature includes occupancy, rack layout, ports and labels; status-only updates recolour existing meshes.
- `hardware-panel.ts` – overview list, detail facts (reported values only), evidence and legend.

## 3. Verified decisions

- **Procedural geometry instead of GLB/glTF**, for three reasons:
  - No licence-cleared, dimensionally verified NetApp mesh is provided in this project.
  - GLB would need a loader and asset hosting in a single-file HACS bundle.
  - Layouts must be generated from the registry for any number of shelves.
- The rack cabinet is generic because ONTAP reports neither the cabinet nor the positions.
- Unknown models render as a generic chassis or shelf:
  - Labelled `"<model>?"`, showing only reported bay positions and no assumed bay count.
  - The rear view shows "Rear layout not verified".
- 2D rear coordinates are as seen from behind; 3D mirrors x to match.
- Nodes are mapped to controller slots in name order, not actual slot positions. Unreported controller slots are hatched. A two-node, same-model HA inference is labelled and skipped if HA is explicitly disabled.
- Removed in earlier work and must stay removed: fabricated hardware, synthetic telemetry and particle effects.

## 4. Completed features

- Discovery of `netapp_ontap` topology attributes, node/controller telemetry, disks, ports and optional shelf records.
- A dynamic rack with any number of controller chassis and shelves; there is no fixed count.
  - FAS2554: a 4U chassis with 24 bays, 2 controller positions and 4 PSU positions.
  - DS4246: a 4U shelf with a verified 6×4 grid (bay 0 top-left).
- Two-level navigation in both 2D and 3D:
  - Rack, then enclosure, then a bay or module (controller, IOM, PSU, port).
  - Front/rear toggle, back/overview buttons and keyboard access.
- Health LEDs come only from reported states; unknown shows a dark LED.
- Disk states are coloured in-use, spare, transitional, degraded, broken or unknown. An occupied bay without a disk record does not acquire synthetic telemetry.
- Editor hardware section: `rack_units` and `internal_shelf` (`rack_positions` and `shelf_models` via YAML). EN/DE localization.
- Responsive layout: a container query at ≤520 px and the compact 2D rack below a 520 px card width.

## 5. Test results (latest run)

- `npx tsc --noEmit -p .`: clean.
- `npm test`: 6 files, **71 tests passed**.
- `npm run build`: rebuilt the tracked HACS bundle (~829 kB, gzip ~194 kB).
- Latest review follow-up browser validation checked the ambiguous-shelf fixture in the 2D rack and a rendered 3D viewport.
- Review follow-up browser validation checked 2D keyboard focus and Escape, light-theme metric contrast, and a rendered 3D viewport.
- Review follow-up browser validation checked German 2D drawer bay names, 3D rendering, the 380 px narrow viewport, and camera preset changes without resetting on telemetry updates.
- Earlier rendered-output validation used a temporary harness outside the repo:
  - Stub `ha-card`, synthetic `hass`, and `playwright-core` driving headless Edge with `--use-angle=swiftshader --enable-unsafe-swiftshader`.
  - 3D: FAS2554 plus two shelves, automatic layout, orbit/zoom, front/rear, disk, controller and port picks. An explicitly external shelf 0 stayed separate. Changing only its reported disk count converted 21 unknown bays to empty and updated the selection.
  - 2D: matching rack, shelf, disk, module and port views. Verified mixed bay states, a generic controller with embedded storage, 420 px German UI, no disk list, repeated 2D↔3D switching and simulated WebGL failure.
- **Not yet validated** in a real Home Assistant instance with live ONTAP data.

## 6. Known limitations

- **Shelf data:**
  - Additional shelf models are known only through `shelf_models`.
  - Shelf hardware health and IOM/PSU state are unavailable because the integration does not poll shelves.
- **Disk data:**
  - Without explicit locations, names outside `stack.shelf.bay` remain unplaced. Multi-chassis ownership needs unambiguous evidence; unmatched internal shelves are listed separately.
  - Without a disk list or shelf records, only controllers are detected; model bay positions have unknown occupancy.
- **FAS2500 unverified items:** front bay grid and numbering, drive form factor, controller A/B labels, rear module proportions and PSU numbering. The front grid carries the note "Bay arrangement is schematic – not verified for this model".
- **DS4246 unverified items:** installed PSU count and rear module dimensions.
- The cabinet and the automatic placement are illustrative, not the physical installation.
- The single-file HACS bundle is not code-split.

## 7. Remaining requirements and priorities

1. **Integration (highest value):**
   - Poll `/api/storage/shelves` with `id, name, uid, model, module_type, state, internal, disk_count, bays`. Preserve `bays[].id` and `has_disk`.
   - Request the disk fields `bay, shelf.uid, drawer, home_node.name, container_type, aggregates`.
   - Check field availability against the target ONTAP version and validate the record shape with the card.
2. Validate in a real Home Assistant dashboard (FAS2554 + DS4246) against photos of the hardware. Resolve the `unverified` items using NetApp Hardware Universe and the installation guides.
3. Add AFF/FAS models (e.g. AFF A150/A250, FAS2720/2750) only with sourced specs.
4. Optional: lazy-load three.js to reduce the initial bundle size.
5. 1.0.0 release preparation (changelog, HACS validation), only when requested.

## 8. Recommended next step

Extend `er-ha-integration-netapp` to expose shelf records and the disk bay/shelf fields, then repeat the visual validation with real data.

## 9. Commands

| Command | Purpose |
| --- | --- |
| `npm install` | Install dependencies |
| `npx tsc --noEmit -p .` | Type-check (includes the test files) |
| `npm test` | Run the vitest suite |
| `npm run build` | Writes the tracked `dist/netapp-ontap-card.js`; commit it together with source changes (HACS) |
