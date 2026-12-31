import { LitElement, html, TemplateResult } from "lit";
import { property, state } from "lit/decorators.js";
import { HomeAssistant, NetAppOntapCardConfig } from "../types";
import { DEFAULT_CONFIG } from "../constants";
import { localize } from "../localize/localize";
import { editorStyles } from "./editor-styles";

export class NetAppOntapCardEditor extends LitElement {
  @property({ attribute: false }) public hass!: HomeAssistant;
  @state() private _config!: NetAppOntapCardConfig;

  static styles = editorStyles;

  public setConfig(config: NetAppOntapCardConfig): void {
    this._config = { ...DEFAULT_CONFIG, ...config };
  }

  private _valueChanged(ev: CustomEvent | Event): void {
    if (!this._config || !this.hass) return;
    const target = ev.target as (HTMLInputElement | HTMLSelectElement) & { configValue?: string };
    const configValue = target.configValue;
    if (!configValue) return;

    let val: string | boolean | number = target instanceof HTMLInputElement && target.type === "checkbox" ? target.checked : target.value;
    if (target.type === "range" || target.type === "number") {
      val = parseFloat(target.value);
    }

    if (configValue.startsWith("entities.")) {
      const entityKey = configValue.slice("entities.".length);
      this._config = {
        ...this._config,
        entities: { ...this._config.entities, [entityKey]: val },
      };
    } else {
      this._config = {
        ...this._config,
        [configValue]: val,
      };
    }

    const event = new CustomEvent("config-changed", {
      detail: { config: this._config },
      bubbles: true,
      composed: true,
    });
    this.dispatchEvent(event);
  }

  /** Optional settings are removed from the config when cleared so that automatic behaviour applies. */
  private _optionalChanged(key: "rack_units" | "internal_shelf", raw: string, numeric: boolean): void {
    if (!this._config || !this.hass) return;
    const value = raw.trim();
    const next: Record<string, unknown> = { ...this._config };
    const parsed = numeric ? Number.parseInt(value, 10) : value;
    if (value === "" || (numeric && !Number.isFinite(parsed))) delete next[key];
    else next[key] = parsed;
    this._config = next as unknown as NetAppOntapCardConfig;
    this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: this._config }, bubbles: true, composed: true }));
  }

  protected render(): TemplateResult {
    if (!this.hass || !this._config) return html``;
    const lang = this.hass.language || "en";

    return html`
      <div class="editor-container">
        <!-- Section 1: General & Mode Selection -->
        <div class="editor-section">
          <div class="section-title">⚙️ ${localize("editor.general", "", "", lang)}</div>
          
          <div class="form-row">
            <label>${localize("editor.title", "", "", lang)}</label>
            <input
              type="text"
              .value=${this._config.title || ""}
              .configValue=${"title"}
              @input=${this._valueChanged}
              placeholder="NetApp Cluster"
            />
          </div>

          <div class="form-row">
            <label>${localize("editor.mode", "", "", lang)}</label>
            <select .value=${this._config.mode || "3d"} .configValue=${"mode"} @change=${this._valueChanged}>
              <option value="3d">3D WebGL Overview</option>
              <option value="2d">2D SVG Rack View</option>
            </select>
          </div>

          <div class="form-row">
            <label>${localize("editor.cluster_name", "", "", lang)}</label>
            <input
              type="text"
              .value=${this._config.cluster_name || ""}
              .configValue=${"cluster_name"}
              @input=${this._valueChanged}
              placeholder="e.g. cluster01 (optional filter)"
            />
          </div>

          <div class="form-row">
            <label>${localize("editor.entity_prefix", "", "", lang)}</label>
            <input
              type="text"
              .value=${this._config.entity_prefix || ""}
              .configValue=${"entity_prefix"}
              @input=${this._valueChanged}
              placeholder="e.g. sensor.netapp_ (optional)"
            />
          </div>

          <div class="form-row">
            <label for="topology-sensor">${localize("editor.topology_sensor", "", "", lang)}</label>
            <input id="topology-sensor" type="text" .value=${this._config.entities?.topology_sensor || ""} .configValue=${"entities.topology_sensor"} @input=${this._valueChanged} />
          </div>

          <div class="form-row">
            <label for="cluster-health">${localize("editor.cluster_health", "", "", lang)}</label>
            <input id="cluster-health" type="text" .value=${this._config.entities?.cluster_health || ""} .configValue=${"entities.cluster_health"} @input=${this._valueChanged} />
          </div>

          <div class="form-row">
            <label for="disk-overview">${localize("editor.disk_overview", "", "", lang)}</label>
            <input id="disk-overview" type="text" .value=${this._config.entities?.disk_overview || ""} .configValue=${"entities.disk_overview"} @input=${this._valueChanged} />
          </div>

          <div class="form-row">
            <label for="performance-iops">${localize("editor.performance_iops", "", "", lang)}</label>
            <input id="performance-iops" type="text" .value=${this._config.entities?.performance_iops || ""} .configValue=${"entities.performance_iops"} @input=${this._valueChanged} />
          </div>

          <div class="form-row">
            <label for="performance-latency">${localize("editor.performance_latency", "", "", lang)}</label>
            <input id="performance-latency" type="text" .value=${this._config.entities?.performance_latency || ""} .configValue=${"entities.performance_latency"} @input=${this._valueChanged} />
          </div>

          <div class="form-row">
            <label for="performance-throughput">${localize("editor.performance_throughput", "", "", lang)}</label>
            <input id="performance-throughput" type="text" .value=${this._config.entities?.performance_throughput || ""} .configValue=${"entities.performance_throughput"} @input=${this._valueChanged} />
          </div>
        </div>

        <!-- Section 2: Visible Layers Toggles -->
        <div class="editor-section">
          <div class="section-title">📊 ${localize("editor.layers", "", "", lang)}</div>
          <div class="checkbox-grid">
            <label class="checkbox-item">
              <input
                type="checkbox"
                .checked=${this._config.show_header !== false}
                .configValue=${"show_header"}
                @change=${this._valueChanged}
              />
              ${localize("editor.show_header", "", "", lang)}
            </label>

            <label class="checkbox-item">
              <input
                type="checkbox"
                .checked=${this._config.show_performance !== false}
                .configValue=${"show_performance"}
                @change=${this._valueChanged}
              />
              ${localize("editor.show_performance", "", "", lang)}
            </label>

            <label class="checkbox-item">
              <input
                type="checkbox"
                .checked=${this._config.show_topology !== false}
                .configValue=${"show_topology"}
                @change=${this._valueChanged}
              />
              ${localize("editor.show_topology", "", "", lang)}
            </label>

            <label class="checkbox-item">
              <input
                type="checkbox"
                .checked=${this._config.show_capacity !== false}
                .configValue=${"show_capacity"}
                @change=${this._valueChanged}
              />
              ${localize("editor.show_capacity", "", "", lang)}
            </label>

            <label class="checkbox-item">
              <input
                type="checkbox"
                .checked=${this._config.show_health !== false}
                .configValue=${"show_health"}
                @change=${this._valueChanged}
              />
              ${localize("editor.show_health", "", "", lang)}
            </label>

            <label class="checkbox-item">
              <input
                type="checkbox"
                .checked=${this._config.show_network !== false}
                .configValue=${"show_network"}
                @change=${this._valueChanged}
              />
              ${localize("editor.show_network", "", "", lang)}
            </label>

            <label class="checkbox-item">
              <input
                type="checkbox"
                .checked=${this._config.show_alerts !== false}
                .configValue=${"show_alerts"}
                @change=${this._valueChanged}
              />
              ${localize("editor.show_alerts", "", "", lang)}
            </label>

            <label class="checkbox-item">
              <input
                type="checkbox"
                .checked=${this._config.auto_discovery !== false}
                .configValue=${"auto_discovery"}
                @change=${this._valueChanged}
              />
              ${localize("editor.auto_discovery", "", "", lang)}
            </label>
          </div>
        </div>

        <!-- Section 3: 3D Visualization & Telemetry Streams -->
        <div class="editor-section">
          <div class="section-title">✨ ${localize("editor.rendering_3d", "", "", lang)}</div>

          <div class="form-row">
            <label>${localize("editor.camera_preset", "", "", lang)}</label>
            <select .value=${this._config.camera_preset || "isometric"} .configValue=${"camera_preset"} @change=${this._valueChanged}>
              <option value="isometric">Isometric 3D</option>
              <option value="front">Direct Front View</option>
              <option value="top">Top Down View</option>
            </select>
          </div>

        </div>

        <div class="editor-section">
          <div class="section-title">🗄️ ${localize("editor.hardware", "", "", lang)}</div>

          <div class="form-row">
            <label for="rack-units">${localize("editor.rack_units", "", "", lang)}</label>
            <input
              id="rack-units"
              type="number"
              min="4"
              max="60"
              step="1"
              .value=${this._config.rack_units === undefined ? "" : String(this._config.rack_units)}
              aria-describedby="rack-units-hint"
              @change=${(ev: Event) => this._optionalChanged("rack_units", (ev.target as HTMLInputElement).value, true)}
            />
            <span class="form-hint" id="rack-units-hint">${localize("editor.rack_units_hint", "", "", lang)}</span>
          </div>

          <div class="form-row">
            <label for="internal-shelf">${localize("editor.internal_shelf", "", "", lang)}</label>
            <input
              id="internal-shelf"
              type="text"
              .value=${this._config.internal_shelf || ""}
              placeholder="1.0"
              aria-describedby="internal-shelf-hint"
              @change=${(ev: Event) => this._optionalChanged("internal_shelf", (ev.target as HTMLInputElement).value, false)}
            />
            <span class="form-hint" id="internal-shelf-hint">${localize("editor.internal_shelf_hint", "", "", lang)}</span>
          </div>

          <span class="form-hint">${localize("editor.yaml_hint", "", "", lang)}</span>
        </div>
      </div>
    `;
  }
}
