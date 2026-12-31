import { LitElement, html, nothing, TemplateResult, PropertyValues } from "lit";
import { property, state } from "lit/decorators.js";
import { unsafeHTML } from "lit/directives/unsafe-html.js";
import { HomeAssistant, NetAppOntapCardConfig, NetAppClusterDiscovery, CardViewMode } from "../types";
import { DEFAULT_CONFIG } from "../constants";
import { DiscoveryService } from "../services/discovery";
import { TelemetryEngine } from "../services/telemetry-engine";
import { buildInventory, HardwareInventory, InventoryEnclosure } from "../hardware/inventory";
import { layoutRack, RackLayout } from "../hardware/rack-layout";
import { renderEnclosureSvg, renderRackSvg } from "../renderers/2d/svg-hardware-renderer";
import { SceneData, SceneManager } from "../renderers/3d/scene-manager";
import { PickInfo } from "../renderers/3d/enclosure-model";
import { localize, localizeParams } from "../localize/localize";
import { focusHardwareTarget, HardwareFocusTarget } from "./hardware-focus";
import {
  enclosureName,
  enclosureNotes,
  enclosureSubtitle,
  HardwareFace,
  HardwareSelection,
  PanelContext,
  renderDetailPanel,
  renderLegend,
  renderOverviewPanel,
  selectionTitle,
} from "./hardware-panel";
import { cardStyles } from "./styles";

const COMPACT_WIDTH_PX = 520;

export class NetAppOntapCard extends LitElement {
  @property({ attribute: false }) public hass!: HomeAssistant;
  @state() private _config!: NetAppOntapCardConfig;
  @state() private _viewMode: CardViewMode = "3d";
  @state() private _isTopologyExpanded = false;
  @state() private _webglUnavailable = false;
  /** Level 1 (rack overview) when null; level 2 (hardware detail) otherwise. */
  @state() private _selection: HardwareSelection | null = null;
  @state() private _face: HardwareFace = "front";
  /** Narrow card (for example a single dashboard column): the 2D rack omits its callout column. */
  @state() private _compact = false;

  private _discovery: NetAppClusterDiscovery | null = null;
  private _inventory: HardwareInventory | null = null;
  private _rack: RackLayout | null = null;
  private sceneManager: SceneManager | null = null;
  private sceneContainer: HTMLElement | null = null;
  private resizeObserver: ResizeObserver | null = null;
  private hostResizeObserver: ResizeObserver | null = null;
  private sceneSetupFrameId: number | null = null;
  private pendingHardwareFocus: HardwareFocusTarget | null = null;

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
    this._viewMode = this._webglUnavailable ? "2d" : this._config.mode || "3d";
  }

  public getCardSize(): number {
    return 12;
  }

  private get language(): string {
    return this.hass?.language || "en";
  }

  private t(key: string, params?: Record<string, string | number>): string {
    return localizeParams(`hardware.${key}`, this.language, params);
  }

  protected willUpdate(changedProperties: PropertyValues): void {
    super.willUpdate(changedProperties);
    if ((changedProperties.has("hass") || changedProperties.has("_config")) && this._config) {
      this._discovery = this.hass ? DiscoveryService.discover(this.hass, this._config) : null;
      this._inventory = this._discovery ? buildInventory(this._discovery, this._config) : null;
      this._rack = this._inventory ? layoutRack(this._inventory.enclosures, this._config) : null;
      this.validateSelection();
    }
  }

  /** Drops selections whose hardware disappeared from the reported inventory. */
  private validateSelection(): void {
    const selection = this._selection;
    if (!selection) return;
    const enclosure = this._inventory?.enclosures.find((candidate) => candidate.id === selection.enclosureId);
    if (!enclosure) {
      this._selection = null;
      this._face = "front";
      return;
    }
    const bayMissing = selection.bay !== undefined && !enclosure.bays.some((bay) => bay.bay === selection.bay);
    const portMissing = selection.moduleId?.startsWith("port:") && !this._discovery?.ports.some((port) => `port:${port.uuid}` === selection.moduleId);
    if (bayMissing || portMissing) this._selection = { enclosureId: enclosure.id };
  }

  protected updated(changedProperties: PropertyValues): void {
    super.updated(changedProperties);
    if (changedProperties.has("_selection") && this.pendingHardwareFocus) {
      if (this._viewMode === "2d") {
        const section = this.shadowRoot?.querySelector(".hardware-section");
        if (section) focusHardwareTarget(section, this.pendingHardwareFocus);
      }
      this.pendingHardwareFocus = null;
    }
    const container = this.shadowRoot?.querySelector<HTMLElement>("#three-viewport") ?? null;
    if (this._viewMode !== "3d" || !container || !this._inventory) {
      this.teardownScene();
      return;
    }
    if (!this.sceneManager || this.sceneContainer !== container) {
      if (this.sceneSetupFrameId !== null && this.sceneContainer === container) return;
      this.setupScene(container);
      return;
    }
    if (changedProperties.has("hass") || changedProperties.has("_config")) {
      this.sceneManager.update(this.sceneData());
      const previousConfig = changedProperties.get("_config") as NetAppOntapCardConfig | undefined;
      if (changedProperties.has("_config") && previousConfig?.camera_preset !== this._config.camera_preset) {
        this.sceneManager.setCameraPreset(this._config.camera_preset);
      }
    }
    if (changedProperties.has("_selection") || changedProperties.has("_face")) {
      this.sceneManager.focus(this._selection, this._face, true);
    }
  }

  public disconnectedCallback(): void {
    super.disconnectedCallback();
    this.hostResizeObserver?.disconnect();
    this.hostResizeObserver = null;
    this.teardownScene();
  }

  public connectedCallback(): void {
    super.connectedCallback();
    if (window.ResizeObserver && !this.hostResizeObserver) {
      this.hostResizeObserver = new ResizeObserver((entries) => {
        const width = entries[0]?.contentRect.width ?? 0;
        if (width > 0) this._compact = width < COMPACT_WIDTH_PX;
      });
      this.hostResizeObserver.observe(this);
    }
    if (this.hasUpdated) this.requestUpdate();
  }

  private sceneData(): SceneData {
    return {
      inventory: this._inventory!,
      layout: this._rack!,
      ports: this._config.show_network !== false ? this._discovery?.ports ?? [] : [],
      showHealth: this._config.show_health !== false,
      texts: {
        noDiskLocations: this.t("no_disk_locations"),
        bayLayoutUnknown: this.t("bay_layout_unknown"),
        rearUnverified: this.t("rear_unverified"),
      },
    };
  }

  private setupScene(container: HTMLElement): void {
    this.teardownScene();
    this.sceneContainer = container;
    // Defer one frame so the container has its final size.
    this.sceneSetupFrameId = requestAnimationFrame(() => {
      this.sceneSetupFrameId = null;
      if (!this.isConnected || this._viewMode !== "3d" || !this._inventory || !container.isConnected) return;
      const manager = new SceneManager(container);
      try {
        manager.init(this.sceneData(), {
          cameraPreset: this._config.camera_preset,
          onSelect: (pick) => this.handlePick(pick),
          ariaLabel: `${this.t("rack")}: ${this.t("hint_3d")}`,
        });
        this.sceneManager = manager;
        this._webglUnavailable = false;
        if (this._selection) manager.focus(this._selection, this._face, false);
        if (window.ResizeObserver) {
          this.resizeObserver = new ResizeObserver(() => this.sceneManager?.resize());
          this.resizeObserver.observe(container);
        }
      } catch (error) {
        manager.destroy();
        this.sceneContainer = null;
        this._webglUnavailable = true;
        this._viewMode = "2d";
        console.error("NetApp ONTAP Card could not initialize the WebGL renderer; using the 2D hardware view.", error);
      }
    });
  }

  private teardownScene(): void {
    if (this.sceneSetupFrameId !== null) {
      cancelAnimationFrame(this.sceneSetupFrameId);
      this.sceneSetupFrameId = null;
    }
    this.resizeObserver?.disconnect();
    this.resizeObserver = null;
    this.sceneManager?.destroy();
    this.sceneManager = null;
    this.sceneContainer = null;
  }

  private select(selection: HardwareSelection | null): void {
    const previous = this._selection;
    this.pendingHardwareFocus = selection
      ? { kind: "back" }
      : previous
        ? { kind: "enclosure", enclosureId: previous.enclosureId }
        : null;
    if (!selection) this._face = "front";
    else if (selection.moduleId) this._face = "rear";
    else if (selection.bay !== undefined) this._face = "front";
    else if (!previous || previous.enclosureId !== selection.enclosureId) this._face = "front";
    this._selection = selection;
  }

  /**
   * Drill-down: in the rack overview any click selects the enclosure; once an enclosure is selected,
   * clicks on its bays or modules select the component.
   */
  private handlePick(pick: PickInfo | null): void {
    if (!pick) return;
    const current = this._selection;
    if (!current || current.enclosureId !== pick.enclosureId) {
      this.select({ enclosureId: pick.enclosureId });
    } else if (pick.type === "bay" && pick.bay !== undefined) {
      this.select({ enclosureId: pick.enclosureId, bay: pick.bay });
    } else if (pick.type === "module" && pick.moduleId) {
      this.select({ enclosureId: pick.enclosureId, moduleId: pick.moduleId });
    } else {
      this.select({ enclosureId: pick.enclosureId });
    }
  }

  private back(): void {
    const selection = this._selection;
    if (!selection) return;
    this.select(selection.bay !== undefined || selection.moduleId ? { enclosureId: selection.enclosureId } : null);
  }

  private handleSvgEvent(event: Event): void {
    if (event instanceof KeyboardEvent && event.key !== "Enter" && event.key !== " ") return;
    const target = event.target as Element | null;
    const enclosureId = target?.closest("[data-enclosure-id]")?.getAttribute("data-enclosure-id");
    if (!target || !enclosureId) return;
    event.preventDefault();
    if (!this._selection) {
      this.select({ enclosureId });
      return;
    }
    const moduleId = target.closest("[data-module]")?.getAttribute("data-module");
    const bay = target.closest("[data-bay]")?.getAttribute("data-bay");
    if (moduleId) this.select({ enclosureId, moduleId });
    else if (bay !== null && bay !== undefined) this.select({ enclosureId, bay: Number(bay) });
    else this.select({ enclosureId });
  }

  private handleHardwareKeydown(event: KeyboardEvent): void {
    if (event.key === "Escape" && this._selection) {
      event.preventDefault();
      event.stopPropagation();
      this.back();
    }
  }

  private resetView(): void {
    if (!this.sceneManager) return;
    if (this._selection) this.sceneManager.focus(this._selection, this._face, true);
    else this.sceneManager.resetView(true);
  }

  private toggleViewMode(): void {
    this._viewMode = this._viewMode === "3d" ? "2d" : "3d";
  }

  private toggleTopology(): void {
    this._isTopologyExpanded = !this._isTopologyExpanded;
  }

  private panelContext(): PanelContext {
    return {
      lang: this.language,
      inventory: this._inventory!,
      rack: this._rack!,
      ports: this._discovery?.ports ?? [],
      selection: this._selection,
      showHealth: this._config.show_health !== false,
      showNetwork: this._config.show_network !== false,
      select: (selection) => this.select(selection),
    };
  }

  private noBaysText(enclosure: InventoryEnclosure): string {
    return this.t(enclosure.diskMappingKnown ? "no_disk_locations" : "bay_layout_unknown");
  }

  private renderSvg(enclosure: InventoryEnclosure | undefined): string {
    const lang = this.language;
    const showHealth = this._config.show_health !== false;
    if (enclosure && this._selection) {
      return renderEnclosureSvg(enclosure, {
        showHealth,
        showNetwork: this._config.show_network !== false,
        face: this._face,
        ports: this._discovery?.ports ?? [],
        selection: this._selection,
        labels: {
          title: `${enclosureName(enclosure, lang)} · ${this.t(this._face)}`,
          notes: this._compact ? [] : enclosureNotes(enclosure, this._face, lang),
          noBays: this.noBaysText(enclosure),
          rearUnverified: this.t("rear_unverified"),
          bay: this.t("bay"),
          drawer: this.t("drawer"),
          occupied: this.t("bay_occupied"),
          empty: this.t("no_disk_in_bay"),
          unknown: this.t("legend_unknown_bay"),
        },
      });
    }
    return renderRackSvg(this._inventory!.enclosures, this._rack!, {
      showHealth,
      selection: this._selection,
      compact: this._compact,
      labels: {
        title: this.t("rack_title"),
        layoutNote: this.t(`layout_${this._rack!.mode}`),
        enclosureName: (candidate) => enclosureName(candidate, lang),
        enclosureSub: (candidate, placement) => enclosureSubtitle(candidate, placement, lang),
        noBays: (candidate) => this.noBaysText(candidate),
      },
    });
  }

  private renderHardware(): TemplateResult {
    const ctx = this.panelContext();
    const selection = this._selection;
    const enclosure = selection ? this._inventory!.enclosures.find((candidate) => candidate.id === selection.enclosureId) : undefined;
    const component = selection && (selection.bay !== undefined || selection.moduleId !== undefined);
    const is3d = this._viewMode === "3d";
    const rack = this._rack!;
    return html`
      <section class="hardware-section" @keydown=${this.handleHardwareKeydown}>
        <div class="viewport-toolbar">
          <nav class="breadcrumb" aria-label=${this.t("rack")}>
            ${selection
              ? html`<button class="crumb" @click=${() => this.select(null)}>${this.t("rack")}</button>`
              : html`<span class="crumb current">${this.t("rack")}</span>`}
            ${enclosure
              ? html`
                  <span class="crumb-sep">›</span>
                  ${component
                    ? html`<button class="crumb" @click=${() => this.select({ enclosureId: enclosure.id })}>${enclosureName(enclosure, this.language)}</button>
                        <span class="crumb-sep">›</span>
                        <span class="crumb current">${selectionTitle(ctx, enclosure)}</span>`
                    : html`<span class="crumb current">${enclosureName(enclosure, this.language)}</span>`}
                `
              : nothing}
          </nav>
          <div class="toolbar-actions">
            ${selection
              ? html`
                  <div class="segmented" role="group">
                    ${(["front", "rear"] as HardwareFace[]).map((face) => html`
                      <button class=${this._face === face ? "active" : ""} aria-pressed=${this._face === face} @click=${() => {
                        if (this._face !== face && component) this.select({ enclosureId: selection.enclosureId });
                        this._face = face;
                      }}>
                        ${this.t(face)}
                      </button>
                    `)}
                  </div>
                  <button class="tool-btn" data-hardware-back @click=${this.back}>‹ ${this.t("back")}</button>
                `
              : nothing}
            ${is3d ? html`<button class="tool-btn" @click=${this.resetView}>${this.t("reset_view")}</button>` : nothing}
          </div>
        </div>

        <div class="viewport-wrapper ${is3d ? "mode-3d" : "mode-2d"}">
          ${is3d
            ? html`<div id="three-viewport" class="three-host"></div>`
            : html`<div class="svg-viewport ${selection ? "detail" : "overview"}" @click=${this.handleSvgEvent} @keydown=${this.handleSvgEvent}>
                ${unsafeHTML(this.renderSvg(enclosure))}
              </div>`}
          <div class="viewport-caption">
            ${rack.mode !== "configured"
              ? html`<span class="layout-badge ${rack.mode}" title=${this.t(`layout_${rack.mode}`)}>${this.t(`layout_${rack.mode}`)}</span>`
              : html`<span class="layout-badge configured">${this.t("layout_configured")}</span>`}
            <span class="viewport-hint">${is3d ? this.t("hint_3d") : this.t("hint_2d")}</span>
          </div>
          ${this._webglUnavailable && !is3d
            ? html`<div class="viewport-overlay">${localize("views.webgl_unavailable", "", "", this.language)}</div>`
            : nothing}
        </div>

        ${(is3d || this._compact) && enclosure
          ? enclosureNotes(enclosure, this._face, this.language).map((note) => html`<div class="panel-note">${note}</div>`)
          : nothing}
        ${renderLegend(this.language, this._config.show_health !== false)}
        ${selection ? renderDetailPanel(ctx) : renderOverviewPanel(ctx)}
      </section>
    `;
  }

  protected render(): TemplateResult {
    if (!this._config) return html``;
    const lang = this.language;
    const discovery = this._discovery;

    if (!discovery || !this._inventory || !this._rack) {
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
          ${this._config.show_header !== false
            ? html`
                <div class="header">
                  <div class="header-left">
                    <div class="netapp-logo-badge">N</div>
                    <div class="cluster-meta">
                      <h2 class="cluster-title">${title}</h2>
                      <span class="cluster-sub">${discovery.version || "ONTAP version unknown"} • ${discovery.nodes.length} ${localize("common.nodes", "", "", lang)}</span>
                    </div>
                  </div>

                  <div class="header-controls">
                    <div class="health-pill ${isHealthy === true ? "healthy" : isHealthy === false ? "critical" : "unknown"}">
                      <span class="pulse-dot"></span>
                      ${isHealthy === true
                        ? localize("common.healthy", "", "", lang)
                        : isHealthy === false
                          ? localize("common.critical", "", "", lang)
                          : localize("common.unknown", "", "", lang)}
                    </div>

                    <button class="mode-switch-btn" aria-label=${this._viewMode === "3d" ? "Switch to 2D view" : "Switch to 3D view"} @click=${this.toggleViewMode}>
                      ${this._viewMode === "3d" ? "📐 " + localize("views.switch_2d", "", "", lang) : "🧊 " + localize("views.switch_3d", "", "", lang)}
                    </button>
                  </div>
                </div>
              `
            : ""}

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
                    <span class="metric-value">${discovery.avg_latency_ms === null ? "—" : `${discovery.avg_latency_ms} ms`}</span>
                    <div class="metric-sub">
                      <span>R: ${discovery.read_latency_ms === null ? "—" : `${discovery.read_latency_ms}ms`}</span>
                      <span>W: ${discovery.write_latency_ms === null ? "—" : `${discovery.write_latency_ms}ms`}</span>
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

                  ${this._config.show_capacity !== false
                    ? html`
                        <div class="metric-card">
                          <span class="metric-label">${localize("common.capacity", "", "", lang)}</span>
                          <span class="metric-value">${discovery.overall_used_percent === null ? "—" : `${discovery.overall_used_percent}%`}</span>
                          <div class="metric-sub">
                            <span>${TelemetryEngine.formatBytes(discovery.used_capacity_bytes)}</span>
                            <span>/ ${TelemetryEngine.formatBytes(discovery.total_capacity_bytes)}</span>
                          </div>
                        </div>
                      `
                    : ""}
                </div>
              `
            : ""}

          ${this._config.show_alerts !== false && discovery.alerts.length > 0
            ? html`
                <div class="alert-banner">
                  <span>⚠️</span>
                  <span>${discovery.alerts[0]}</span>
                </div>
              `
            : ""}

          ${this.renderHardware()}

          ${this._config.show_topology !== false
            ? html`
                <div class="topology-section">
                  <button class="topology-title" aria-expanded=${this._isTopologyExpanded} @click=${this.toggleTopology}>
                    <span>🗂️ ${localize("views.logical", "", "", lang)}</span>
                    <span>${this._isTopologyExpanded ? "▲" : "▼"}</span>
                  </button>

                  ${this._isTopologyExpanded
                    ? html`
                        <div style="margin-top: 10px; display: flex; flex-direction: column; gap: 6px;">
                          <div style="font-weight: 700; color: #38bdf8;">🌐 Cluster: ${discovery.cluster_name}</div>
                          ${discovery.nodes.map(
                            (node) => html`
                              <div class="tree-node">
                                <span>🖥️ Node: ${node.name} (${node.model})</span>
                                <span style="color: ${node.state === "healthy" ? "#10b981" : node.state === "degraded" ? "#f59e0b" : node.state === "unknown" ? "var(--secondary-text-color, #94a3b8)" : "#ef4444"}; font-weight: 600;">${node.state.toUpperCase()}</span>
                              </div>
                            `,
                          )}
                          ${discovery.aggregates.map(
                            (aggr) => html`
                              <div class="tree-node">
                                <span>🗄️ Aggregate: ${aggr.name} (${aggr.raid_type})</span>
                                <span>${aggr.used_percent === null ? "—" : `${aggr.used_percent}%`} used (${TelemetryEngine.formatBytes(aggr.size_total_bytes)})</span>
                              </div>
                            `,
                          )}
                          ${discovery.volumes.map(
                            (vol) => html`
                              <div class="tree-node" style="margin-left: 24px;">
                                <span>📦 Volume: ${vol.name} (SVM ${vol.svm_name ?? "—"})</span>
                                <span>${vol.used_percent === null ? "—" : `${vol.used_percent}%`} used | ${TelemetryEngine.formatMetric(vol.iops)} IOPS</span>
                              </div>
                            `,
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
