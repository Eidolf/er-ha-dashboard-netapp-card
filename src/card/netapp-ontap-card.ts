import { LitElement, html, TemplateResult, PropertyValues } from "lit";
import { property, state } from "lit/decorators.js";
import { unsafeHTML } from "lit/directives/unsafe-html.js";
import { HomeAssistant, NetAppOntapCardConfig, NetAppClusterDiscovery, CardViewMode, TopologyViewMode } from "../types";
import { DEFAULT_CONFIG, CARD_VERSION, TELEMETRY_COLORS } from "../constants";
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
    if (!config) {
      throw new Error("Invalid configuration");
    }
    this._config = { ...DEFAULT_CONFIG, ...config };
    this._viewMode = this._config.mode || "3d";
  }

  public getCardSize(): number {
    return 6;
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

    // Defer to next animation frame to ensure DOM container is attached
    requestAnimationFrame(() => {
      const container = this.shadowRoot?.querySelector("#three-viewport") as HTMLElement;
      if (!container) return;

      if (!this.sceneManager) {
        this.sceneManager = new SceneManager(container);
      }
      this.sceneManager.init(this._config, this._discovery!);
    });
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
                  <div class="header-left">
                    <div class="netapp-logo-badge">N</div>
                    <div class="cluster-meta">
                      <h2 class="cluster-title">${title}</h2>
                      <span class="cluster-sub">${discovery.version} • ${discovery.nodes.length} Nodes</span>
                    </div>
                  </div>

                  <div class="header-controls">
                    <div class="health-pill ${isHealthy ? "healthy" : "critical"}">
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
                  <div class="metric-card">
                    <span class="metric-label">${localize("common.iops", "", "", lang)}</span>
                    <span class="metric-value">${TelemetryEngine.formatMetric(discovery.total_iops)}</span>
                    <div class="metric-sub">
                      <span>R: ${TelemetryEngine.formatMetric(discovery.read_iops)}</span>
                      <span>W: ${TelemetryEngine.formatMetric(discovery.write_iops)}</span>
                    </div>
                  </div>

                  <div class="metric-card">
                    <span class="metric-label">${localize("common.latency", "", "", lang)}</span>
                    <span class="metric-value">${discovery.avg_latency_ms} ms</span>
                    <div class="metric-sub">
                      <span>R: ${discovery.read_latency_ms}ms</span>
                      <span>W: ${discovery.write_latency_ms}ms</span>
                    </div>
                  </div>

                  <div class="metric-card">
                    <span class="metric-label">${localize("common.throughput", "", "", lang)}</span>
                    <span class="metric-value">${TelemetryEngine.formatThroughput(discovery.total_throughput_bps)}</span>
                    <div class="metric-sub">
                      <span>R: ${TelemetryEngine.formatThroughput(discovery.read_throughput_bps)}</span>
                      <span>W: ${TelemetryEngine.formatThroughput(discovery.write_throughput_bps)}</span>
                    </div>
                  </div>

                  <div class="metric-card">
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

          <!-- 3. Active EMS Alerts Banner -->
          ${this._config.show_alerts !== false && discovery.alerts.length > 0
            ? html`
                <div class="alert-banner">
                  <span>⚠️</span>
                  <span>${discovery.alerts[0]}</span>
                </div>
              `
            : ""}

          <!-- 4. Interactive Dual Viewport (3D WebGL Digital Twin or 2D SVG Rack) -->
          <div class="viewport-wrapper">
            ${this._viewMode === "3d"
              ? html`
                  <div id="three-viewport" class="viewport-canvas"></div>
                  <!-- Telemetry Stream Legend -->
                  <div class="telemetry-legend">
                    <div class="legend-item">
                      <span class="legend-dot" style="background: ${TELEMETRY_COLORS.read}; box-shadow: 0 0 6px ${TELEMETRY_COLORS.read};"></span>
                      <span>Read IOPS</span>
                    </div>
                    <div class="legend-item">
                      <span class="legend-dot" style="background: ${TELEMETRY_COLORS.write}; box-shadow: 0 0 6px ${TELEMETRY_COLORS.write};"></span>
                      <span>Write IOPS</span>
                    </div>
                    <div class="legend-item">
                      <span class="legend-dot" style="background: ${TELEMETRY_COLORS.nfs}; box-shadow: 0 0 6px ${TELEMETRY_COLORS.nfs};"></span>
                      <span>NFS Streams</span>
                    </div>
                    <div class="legend-item">
                      <span class="legend-dot" style="background: ${TELEMETRY_COLORS.smb}; box-shadow: 0 0 6px ${TELEMETRY_COLORS.smb};"></span>
                      <span>SMB Streams</span>
                    </div>
                  </div>
                  <div class="viewport-overlay">
                    <span>🎮 Drag to Rotate • 3D Digital Twin</span>
                  </div>
                `
              : html`
                  <div style="width: 100%; height: 100%; display: flex; align-items: center; justify-content: center;">
                    ${unsafeHTML(SvgChassisRenderer.render(discovery, this._config.show_network !== false, this._config.show_health !== false))}
                  </div>
                `}
          </div>

          <!-- 5. Logical Topology Section Drawer -->
          ${this._config.show_topology !== false
            ? html`
                <div class="topology-section">
                  <div class="topology-title" style="cursor: pointer; display: flex; justify-content: space-between;" @click=${this.toggleTopology}>
                    <span>🗂️ ${localize("views.logical", "", "", lang)}</span>
                    <span>${this._isTopologyExpanded ? "▲" : "▼"}</span>
                  </div>

                  ${this._isTopologyExpanded
                    ? html`
                        <div style="margin-top: 10px; display: flex; flex-direction: column; gap: 6px;">
                          <!-- Cluster Root -->
                          <div style="font-weight: 700; color: #38bdf8;">🌐 Cluster: ${discovery.cluster_name}</div>
                          
                          <!-- Nodes -->
                          ${discovery.nodes.map(
                            (node) => html`
                              <div class="tree-node">
                                <span>🖥️ Node: ${node.name} (${node.model})</span>
                                <span style="color: ${node.state === "healthy" ? "#10b981" : "#ef4444"}; font-weight: 600;">${node.state.toUpperCase()}</span>
                              </div>
                            `
                          )}

                          <!-- Aggregates -->
                          ${discovery.aggregates.map(
                            (aggr) => html`
                              <div class="tree-node">
                                <span>🗄️ Aggregate: ${aggr.name} (${aggr.raid_type})</span>
                                <span>${aggr.used_percent}% used (${TelemetryEngine.formatBytes(aggr.size_total_bytes || 0)})</span>
                              </div>
                            `
                          )}

                          <!-- Volumes -->
                          ${discovery.volumes.map(
                            (vol) => html`
                              <div class="tree-node" style="margin-left: 24px;">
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
      </ha-card>
    `;
  }
}
