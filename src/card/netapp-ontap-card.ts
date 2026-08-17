import { LitElement, html, TemplateResult, PropertyValues } from "lit";
import { property, state } from "lit/decorators.js";
import { unsafeHTML } from "lit/directives/unsafe-html.js";
import {
  HomeAssistant,
  NetAppOntapCardConfig,
  NetAppClusterDiscovery,
  CardViewMode,
  TopologyViewMode,
  ModalOverlayData,
} from "../types";
import { DEFAULT_CONFIG } from "../constants";
import { DiscoveryService } from "../services/discovery";
import { TelemetryEngine } from "../services/telemetry-engine";
import { SvgChassisRenderer } from "../renderers/2d/svg-chassis-renderer";
import { SceneManager } from "../renderers/3d/scene-manager";
import { localize } from "../localize/localize";
import { cardStyles } from "./styles";

export class NetAppOntapCard extends LitElement {
  @property({ attribute: false }) public hass!: HomeAssistant;
  @state() private _config!: NetAppOntapCardConfig;
  @state() private _discovery: NetAppClusterDiscovery | null = null;
  @state() private _viewMode: CardViewMode = "3d";
  @state() private _topologyMode: TopologyViewMode = "physical";
  @state() private _isTopologyExpanded = false;
  @state() private _activeModal: ModalOverlayData | null = null;

  private sceneManager: SceneManager | null = null;
  private resizeObserver: ResizeObserver | null = null;

  static styles = cardStyles;

  public static async getConfigElement(): Promise<HTMLElement> {
    await import("../editor/netapp-ontap-card-editor");
    return document.createElement("netapp-ontap-card-editor");
  }

  public static getStubConfig(): Partial<NetAppOntapCardConfig> {
    return {
      type: "custom:netapp-ontap-card",
      title: "NetApp ONTAP Storage",
      mode: "3d",
      show_header: true,
      show_performance: true,
      show_capacity: true,
      show_health: true,
      show_network: true,
      show_topology: true,
      show_alerts: true,
      auto_discovery: true,
    };
  }

  public setConfig(config: NetAppOntapCardConfig): void {
    if (!config) throw new Error("Invalid configuration");
    this._config = { ...DEFAULT_CONFIG, ...config };
    this._viewMode = this._config.mode || "3d";
  }

  public getCardSize(): number {
    return 7;
  }

  protected updated(changedProperties: PropertyValues): void {
    super.updated(changedProperties);

    if (changedProperties.has("hass") && this.hass) {
      const disc = DiscoveryService.discover(this.hass, this._config);
      if (disc) {
        this._discovery = disc;
        if (this.sceneManager && this._viewMode === "3d") {
          this.sceneManager.updateData(disc);
        }
      }
    }

    if (changedProperties.has("_viewMode") || changedProperties.has("_config")) {
      this.setup3DScene();
    }
  }

  protected firstUpdated(): void {
    this.setup3DScene();
    this.setupResizeObserver();
    this.setup2DInteractions();
  }

  public disconnectedCallback(): void {
    super.disconnectedCallback();
    if (this.sceneManager) {
      this.sceneManager.destroy();
      this.sceneManager = null;
    }
    if (this.resizeObserver) {
      this.resizeObserver.disconnect();
      this.resizeObserver = null;
    }
  }

  private setupResizeObserver(): void {
    const wrapper = this.shadowRoot?.querySelector(".viewport-wrapper") as HTMLElement;
    if (wrapper && window.ResizeObserver) {
      this.resizeObserver = new ResizeObserver(() => {
        if (this.sceneManager && this._viewMode === "3d") {
          this.sceneManager.resize();
        }
      });
      this.resizeObserver.observe(wrapper);
    }
  }

  private setup3DScene(): void {
    if (this._viewMode !== "3d" || !this._discovery) {
      if (this.sceneManager) {
        this.sceneManager.destroy();
        this.sceneManager = null;
      }
      return;
    }

    requestAnimationFrame(() => {
      const container = this.shadowRoot?.querySelector("#three-viewport") as HTMLElement;
      if (!container) return;

      if (!this.sceneManager) {
        this.sceneManager = new SceneManager(container, (data) => this.handle3DObjectClick(data));
      }
      this.sceneManager.init(this._config, this._discovery!);
    });
  }

  private setup2DInteractions(): void {
    const svgContainer = this.shadowRoot?.querySelector(".viewport-wrapper");
    if (!svgContainer) return;

    svgContainer.addEventListener("click", (e: Event) => {
      const target = (e.target as HTMLElement).closest(".interactive-elem") as HTMLElement;
      if (!target || !this._discovery) return;

      const type = target.dataset.type;
      if (type === "disk") {
        const shelfId = parseInt(target.dataset.shelf || "0", 10);
        const bayId = parseInt(target.dataset.bay || "0", 10);
        const shelf = this._discovery.shelves.find((s) => s.id === shelfId);
        const disk = shelf?.disks.find((d) => d.bay === bayId) || {
          name: `${shelfId}.${bayId}`,
          uid: `SN-${shelfId}-${bayId}`,
          state: "present" as const,
          type: "HDD" as const,
          form_factor: '3.5"' as const,
          shelf_id: shelfId,
          bay: bayId,
        };
        this.openDiskModal(disk);
      } else if (type === "node") {
        const nodeName = target.dataset.node;
        const node = this._discovery.nodes.find((n) => n.name === nodeName) || this._discovery.nodes[0];
        if (node) this.openNodeModal(node);
      } else if (type === "port") {
        const portName = target.dataset.name;
        const port = this._discovery.ports.find((p) => p.name === portName) || {
          uuid: "port",
          name: portName || "e0a",
          type: "ethernet" as const,
          state: "up" as const,
          speed_gbps: 25,
        };
        this.openPortModal(port);
      } else if (type === "cluster" || type === "aggregate") {
        this.openClusterModal();
      }
    });
  }

  private handle3DObjectClick(userData: any): void {
    if (!userData || !this._discovery) return;

    if (userData.type === "disk") {
      const disk = userData.disk || {
        name: `${userData.shelf_id}.${userData.bay}`,
        uid: `SN-${userData.shelf_id}-${userData.bay}`,
        state: "present" as const,
        type: "HDD" as const,
        form_factor: '3.5"' as const,
        shelf_id: userData.shelf_id,
        bay: userData.bay,
      };
      this.openDiskModal(disk);
    } else if (userData.type === "node") {
      this.openNodeModal(userData.node || this._discovery.nodes[0]);
    } else if (userData.type === "port") {
      this.openPortModal(userData.port);
    } else if (userData.type === "shelf") {
      const shelf = this._discovery.shelves.find((s) => s.id === userData.shelf_id);
      if (shelf) this.openShelfModal(shelf);
    }
  }

  private openDiskModal(disk: any): void {
    this._activeModal = {
      title: `Disk: ${disk.name}`,
      subtitle: `${disk.form_factor || '3.5"'} ${disk.type || "HDD"} Drive Bay`,
      type: "disk",
      status: disk.state.toUpperCase(),
      statusClass: disk.state === "broken" ? "critical" : disk.state === "spare" ? "warning" : "healthy",
      entity_id: disk.entity_id,
      attributes: [
        { label: "Bay Number", value: disk.bay },
        { label: "Shelf Enclosure", value: `Shelf ${disk.shelf_id}` },
        { label: "Drive Type", value: disk.type },
        { label: "Form Factor", value: disk.form_factor || '3.5"' },
        { label: "Hardware Model", value: disk.model || "X357_HVIPC10TA07" },
        { label: "Vendor", value: disk.vendor || "NETAPP" },
        { label: "Firmware Version", value: disk.firmware_version || "NA04" },
        { label: "Serial Number", value: disk.serial_number || disk.uid },
        { label: "Assigned Controller", value: disk.node_name || (this._discovery?.nodes[0]?.name || "N/A") },
      ],
    };
  }

  private openNodeModal(node: any): void {
    this._activeModal = {
      title: `Controller: ${node.name}`,
      subtitle: `Hardware Node & Engine`,
      type: "node",
      status: node.state.toUpperCase(),
      statusClass: node.state === "healthy" ? "healthy" : "critical",
      entity_id: node.health_entity_id || node.entity_id,
      attributes: [
        { label: "Model Architecture", value: node.model || "FAS8300" },
        { label: "ONTAP Firmware", value: node.firmware_version || node.version || this._discovery?.version || "ONTAP 9.x" },
        { label: "Serial Number", value: node.serial_number || "SN-ONTAP-01" },
        { label: "CPU Utilization", value: `${node.cpu_percent || 24}%` },
        { label: "Memory Load", value: `${node.memory_used_percent || 42}%` },
        { label: "Thermal Sensor", value: `${node.temperature_c || 36} °C` },
        { label: "Active Alerts", value: (node.alerts && node.alerts.length > 0) ? node.alerts.join(", ") : "None (Optimal)" },
      ],
    };
  }

  private openPortModal(port: any): void {
    this._activeModal = {
      title: `Port: ${port.name}`,
      subtitle: `${port.type.toUpperCase()} Network Interface`,
      type: "port",
      status: port.state.toUpperCase(),
      statusClass: port.state === "up" ? "healthy" : "critical",
      entity_id: port.entity_id,
      attributes: [
        { label: "Interface Type", value: port.type === "fc" ? "Fibre Channel (FC)" : "Ethernet 10/25GbE" },
        { label: "Link Speed", value: `${port.speed_gbps || 25} Gbps` },
        { label: "MAC Address", value: port.mac_address || "00:A0:98:2D:4F:1A" },
        { label: "MTU Frame Size", value: port.mtu || 9000 },
        { label: "Host Controller", value: port.node_name || (this._discovery?.nodes[0]?.name || "Node-A") },
      ],
    };
  }

  private openShelfModal(shelf: any): void {
    this._activeModal = {
      title: `${shelf.name}: ${shelf.model}`,
      subtitle: `${shelf.height_u}U Drive Enclosure (${shelf.form_factor})`,
      type: "cluster",
      status: "ONLINE",
      statusClass: "healthy",
      attributes: [
        { label: "Enclosure Model", value: shelf.model },
        { label: "Chassis Height", value: `${shelf.height_u} HE / Rack Units` },
        { label: "Drive Form Factor", value: shelf.form_factor },
        { label: "Physical Drive Count", value: `${shelf.disk_count} Installed Disks` },
        { label: "Shelf Enclosure Type", value: shelf.is_internal ? "Internal (Primary)" : "External Expansion SAS Shelf" },
        { label: "Cluster Firmware", value: this._discovery?.version || "ONTAP 9.x" },
      ],
    };
  }

  private openClusterModal(): void {
    if (!this._discovery) return;
    this._activeModal = {
      title: `Cluster: ${this._discovery.cluster_name}`,
      subtitle: `NetApp High-Availability Storage Array`,
      type: "cluster",
      status: this._discovery.healthy ? "HEALTHY" : "ATTENTION",
      statusClass: this._discovery.healthy ? "healthy" : "critical",
      entity_id: this._discovery.topology_entity_id || this._discovery.health_entity_id,
      attributes: [
        { label: "ONTAP Release", value: this._discovery.version },
        { label: "Total Disks", value: `${this._discovery.disks.length} Drives (${this._discovery.shelves.length} Shelves)` },
        { label: "Controllers", value: `${this._discovery.nodes.length} High-Availability Nodes` },
        { label: "Aggregates", value: `${this._discovery.aggregates.length} Storage Pools` },
        { label: "Total Capacity", value: TelemetryEngine.formatBytes(this._discovery.total_capacity_bytes) },
        { label: "Space Used", value: `${this._discovery.overall_used_percent}% (${TelemetryEngine.formatBytes(this._discovery.used_capacity_bytes)})` },
        { label: "Space Available", value: TelemetryEngine.formatBytes(this._discovery.available_capacity_bytes) },
      ],
    };
  }

  private closeModal(): void {
    this._activeModal = null;
  }

  private openMoreInfo(entityId?: string): void {
    if (!entityId) return;
    const event = new CustomEvent("hass-more-info", {
      detail: { entityId },
      bubbles: true,
      composed: true,
    });
    this.dispatchEvent(event);
    this.closeModal();
  }

  private setCameraView(preset: "front" | "rear" | "isometric"): void {
    if (this.sceneManager) {
      this.sceneManager.setCameraPreset(preset);
    }
  }

  private toggleViewMode(): void {
    this._viewMode = this._viewMode === "3d" ? "2d" : "3d";
  }

  private toggleTopology(): void {
    this._isTopologyExpanded = !this._isTopologyExpanded;
  }

  protected render(): TemplateResult {
    if (!this._config) return html``;
    const lang = this.hass?.language || "en";
    const discovery = this._discovery || DiscoveryService.discover(this.hass, this._config);

    if (!discovery) {
      return html`
        <ha-card>
          <div class="card-container" style="padding: 24px; text-align: center; color: #94a3b8;">
            <p>${localize("views.no_cluster_found", "", "", lang)}</p>
          </div>
        </ha-card>
      `;
    }

    const title = this._config.title || discovery.cluster_name;
    const isHealthy = discovery.healthy;

    return html`
      <ha-card>
        <div class="card-container">
          <!-- 1. Card Header -->
          ${this._config.show_header !== false
            ? html`
                <div class="header">
                  <div class="header-left" @click=${() => this.openClusterModal()}>
                    <div class="netapp-logo-badge">N</div>
                    <div class="cluster-meta">
                      <h2 class="cluster-title">${title}</h2>
                      <div class="cluster-sub">
                        <span class="fw-badge">FW: ${discovery.version}</span>
                        <span>• ${discovery.nodes.length} Nodes • ${discovery.disks.length} Drives</span>
                      </div>
                    </div>
                  </div>

                  <div class="header-controls">
                    <div
                      class="health-pill ${isHealthy ? "healthy" : "critical"}"
                      @click=${() => this.openClusterModal()}
                    >
                      <span class="pulse-dot"></span>
                      ${isHealthy ? localize("common.healthy", "", "", lang) : localize("common.critical", "", "", lang)}
                    </div>

                    <button class="mode-switch-btn" @click=${this.toggleViewMode}>
                      ${this._viewMode === "3d" ? "📐 " + localize("views.switch_2d", "", "", lang) : "🧊 " + localize("views.switch_3d", "", "", lang)}
                    </button>
                  </div>
                </div>
              `
            : ""}

          <!-- 2. Performance KPI Dashboard Grid -->
          ${this._config.show_performance !== false
            ? html`
                <div class="metrics-grid">
                  <div class="metric-card" @click=${() => this.openClusterModal()}>
                    <span class="metric-label">${localize("common.iops", "", "", lang)}</span>
                    <span class="metric-value">${TelemetryEngine.formatMetric(discovery.total_iops)}</span>
                    <div class="metric-sub">
                      <span>R: ${TelemetryEngine.formatMetric(discovery.read_iops)}</span>
                      <span>W: ${TelemetryEngine.formatMetric(discovery.write_iops)}</span>
                    </div>
                  </div>

                  <div class="metric-card" @click=${() => this.openClusterModal()}>
                    <span class="metric-label">${localize("common.latency", "", "", lang)}</span>
                    <span class="metric-value">${discovery.avg_latency_ms} ms</span>
                    <div class="metric-sub">
                      <span>R: ${discovery.read_latency_ms}ms</span>
                      <span>W: ${discovery.write_latency_ms}ms</span>
                    </div>
                  </div>

                  <div class="metric-card" @click=${() => this.openClusterModal()}>
                    <span class="metric-label">${localize("common.throughput", "", "", lang)}</span>
                    <span class="metric-value">${TelemetryEngine.formatThroughput(discovery.total_throughput_bps)}</span>
                    <div class="metric-sub">
                      <span>R: ${TelemetryEngine.formatThroughput(discovery.read_throughput_bps)}</span>
                      <span>W: ${TelemetryEngine.formatThroughput(discovery.write_throughput_bps)}</span>
                    </div>
                  </div>

                  <div class="metric-card" @click=${() => this.openClusterModal()}>
                    <span class="metric-label">${localize("common.capacity", "", "", lang)}</span>
                    <span class="metric-value">${discovery.overall_used_percent}%</span>
                    <div class="metric-sub">
                      <span>${TelemetryEngine.formatBytes(discovery.used_capacity_bytes)}</span>
                      <span>/ ${TelemetryEngine.formatBytes(discovery.total_capacity_bytes)}</span>
                    </div>
                  </div>
                </div>
              `
            : ""}

          <!-- 3. Active Alerts -->
          ${this._config.show_alerts !== false && discovery.alerts.length > 0
            ? html`
                <div class="alert-banner" @click=${() => this.openClusterModal()} style="cursor: pointer;">
                  <span>⚠️</span>
                  <span>${discovery.alerts[0]}</span>
                </div>
              `
            : ""}

          <!-- 4. Interactive Viewport -->
          <div class="viewport-wrapper">
            ${this._viewMode === "3d"
              ? html`
                  <div id="three-viewport" class="viewport-canvas"></div>
                  
                  <div class="hw-info-banner">
                    <span class="hw-info-title">NetApp Digital Twin</span>
                    <span>FW: ${discovery.version} • ${discovery.shelves.length} Enclosures</span>
                  </div>

                  <div class="viewport-overlay">
                    <button class="view-btn" @click=${() => this.setCameraView("front")}>💽 Front (Disks)</button>
                    <button class="view-btn" @click=${() => this.setCameraView("rear")}>🔌 Rear (Ports)</button>
                    <button class="view-btn" @click=${() => this.setCameraView("isometric")}>📐 3D Angle</button>
                  </div>
                `
              : html`
                  <div style="width: 100%; height: 100%; display: flex; align-items: center; justify-content: center;">
                    ${unsafeHTML(SvgChassisRenderer.render(discovery, this._config.show_network !== false, this._config.show_health !== false))}
                  </div>
                `}
          </div>

          <!-- 5. Logical Topology Drawer -->
          ${this._config.show_topology !== false
            ? html`
                <div class="topology-section">
                  <div
                    class="topology-title"
                    style="cursor: pointer; display: flex; justify-content: space-between;"
                    @click=${this.toggleTopology}
                  >
                    <span>🗂️ ${localize("views.logical", "", "", lang)}</span>
                    <span>${this._isTopologyExpanded ? "▲" : "▼"}</span>
                  </div>

                  ${this._isTopologyExpanded
                    ? html`
                        <div style="margin-top: 10px; display: flex; flex-direction: column; gap: 6px;">
                          <div
                            style="font-weight: 700; color: #38bdf8; cursor: pointer;"
                            @click=${() => this.openClusterModal()}
                          >
                            🌐 Cluster: ${discovery.cluster_name} (FW: ${discovery.version})
                          </div>

                          ${discovery.nodes.map(
                            (node) => html`
                              <div class="tree-node" @click=${() => this.openNodeModal(node)}>
                                <span>🖥️ Node: ${node.name} (${node.model})</span>
                                <span style="color: ${node.state === "healthy" ? "#10b981" : "#ef4444"}; font-weight: 600;">
                                  ${node.state.toUpperCase()}
                                </span>
                              </div>
                            `
                          )}

                          ${discovery.aggregates.map(
                            (aggr) => html`
                              <div class="tree-node" @click=${() => this.openClusterModal()}>
                                <span>🗄️ Aggregate: ${aggr.name} (${aggr.raid_type})</span>
                                <span>${aggr.used_percent}% used (${TelemetryEngine.formatBytes(aggr.size_total_bytes)})</span>
                              </div>
                            `
                          )}

                          ${discovery.volumes.map(
                            (vol) => html`
                              <div class="tree-node" style="margin-left: 24px;" @click=${() => this.openClusterModal()}>
                                <span>📦 Volume: ${vol.name} (${vol.svm_name || "svm"})</span>
                                <span>${vol.used_percent}% used | ${vol.iops || 0} IOPS</span>
                              </div>
                            `
                          )}
                        </div>
                      `
                    : ""}
                </div>
              `
            : ""}
        </div>

        <!-- 6. Sensor Details Interactive Modal Overlay -->
        ${this._activeModal
          ? html`
              <div class="sensor-overlay-backdrop" @click=${this.closeModal}>
                <div class="sensor-modal" @click=${(e: Event) => e.stopPropagation()}>
                  <div class="modal-header">
                    <div class="modal-title-wrap">
                      <span class="modal-title">${this._activeModal.title}</span>
                      <span class="modal-sub">${this._activeModal.subtitle}</span>
                    </div>
                    <button class="modal-close-btn" @click=${this.closeModal}>✕</button>
                  </div>

                  <div class="modal-body">
                    <div class="modal-status-pill ${this._activeModal.statusClass}">
                      <span class="pulse-dot"></span>
                      ${this._activeModal.status}
                    </div>

                    <table class="attr-table">
                      <tbody>
                        ${this._activeModal.attributes.map(
                          (attr) => html`
                            <tr>
                              <td class="attr-label">${attr.label}</td>
                              <td class="attr-val">${attr.value}</td>
                            </tr>
                          `
                        )}
                      </tbody>
                    </table>

                    ${this._activeModal.entity_id
                      ? html`
                          <button
                            class="more-info-btn"
                            @click=${() => this.openMoreInfo(this._activeModal?.entity_id)}
                          >
                            🔍 Open Home Assistant Entity Info
                          </button>
                        `
                      : ""}
                  </div>
                </div>
              </div>
            `
          : ""}
      </ha-card>
    `;
  }
}
