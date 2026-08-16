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
    const target = (ev.target as any);
    const configValue = target.configValue;
    if (!configValue) return;

    let val = target.type === "checkbox" ? target.checked : target.value;
    if (target.type === "range" || target.type === "number") {
      val = parseFloat(val);
    }

    this._config = {
      ...this._config,
      [configValue]: val,
    };

    const event = new CustomEvent("config-changed", {
      detail: { config: this._config },
      bubbles: true,
      composed: true,
    });
    this.dispatchEvent(event);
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
              <option value="3d">3D WebGL Digital Twin</option>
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

          <div class="form-row">
            <label>${localize("editor.animation_speed", "", "", lang)}</label>
            <div class="range-row">
              <input
                type="range"
                min="0.2"
                max="2.5"
                step="0.1"
                .value=${this._config.animation_speed ?? 1.0}
                .configValue=${"animation_speed"}
                @input=${this._valueChanged}
              />
              <span class="range-val">${this._config.animation_speed ?? 1.0}x</span>
            </div>
          </div>

          <div class="form-row">
            <label>${localize("editor.particle_density", "", "", lang)}</label>
            <div class="range-row">
              <input
                type="range"
                min="0.2"
                max="2.0"
                step="0.1"
                .value=${this._config.particle_density ?? 1.0}
                .configValue=${"particle_density"}
                @input=${this._valueChanged}
              />
              <span class="range-val">${this._config.particle_density ?? 1.0}x</span>
            </div>
          </div>

          <div class="checkbox-grid">
            <label class="checkbox-item">
              <input
                type="checkbox"
                .checked=${this._config.enable_particles !== false}
                .configValue=${"enable_particles"}
                @change=${this._valueChanged}
              />
              ${localize("editor.enable_particles", "", "", lang)}
            </label>

            <label class="checkbox-item">
              <input
                type="checkbox"
                .checked=${this._config.enable_glow !== false}
                .configValue=${"enable_glow"}
                @change=${this._valueChanged}
              />
              ${localize("editor.enable_glow", "", "", lang)}
            </label>

            <label class="checkbox-item">
              <input
                type="checkbox"
                .checked=${this._config.enable_heat_overlay !== false}
                .configValue=${"enable_heat_overlay"}
                @change=${this._valueChanged}
              />
              ${localize("editor.enable_heat_overlay", "", "", lang)}
            </label>
          </div>
        </div>
      </div>
    `;
  }
}
