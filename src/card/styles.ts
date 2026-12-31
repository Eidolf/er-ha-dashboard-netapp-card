import { css } from "lit";

export const cardStyles = css`
  :host {
    --ontap-primary: #0284c7;
    --ontap-primary-dark: #0369a1;
    --ontap-accent: #38bdf8;
    --ontap-bg-dark: #090d16;
    --ontap-bg-card: var(--ha-card-background, var(--card-background-color, #0f172a));
    --ontap-border: var(--divider-color, rgba(56, 189, 248, 0.2));
    --ontap-border-glow: rgba(56, 189, 248, 0.4);
    --ontap-healthy: #10b981;
    --ontap-warning: #f59e0b;
    --ontap-critical: #ef4444;
    --ontap-text-main: var(--primary-text-color, #f8fafc);
    --ontap-text-muted: var(--secondary-text-color, #94a3b8);
    --ontap-font: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    display: block;
  }

  ha-card {
    position: relative;
    overflow: hidden;
    background: var(--ontap-bg-card);
    backdrop-filter: blur(16px);
    -webkit-backdrop-filter: blur(16px);
    border: 1px solid var(--ontap-border);
    border-radius: 16px;
    box-shadow: 0 10px 30px -10px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.05);
    color: var(--ontap-text-main);
    font-family: var(--ontap-font);
    transition: all 0.3s ease;
  }

  .card-container {
    display: flex;
    flex-direction: column;
    width: 100%;
    box-sizing: border-box;
    padding: 16px;
    gap: 16px;
  }

  /* Header styles */
  .header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-bottom: 1px solid rgba(255, 255, 255, 0.08);
    padding-bottom: 12px;
  }

  .header-left {
    display: flex;
    align-items: center;
    gap: 12px;
  }

  .netapp-logo-badge {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 38px;
    height: 38px;
    border-radius: 10px;
    background: linear-gradient(135deg, #0284c7, #0369a1);
    box-shadow: 0 4px 12px rgba(2, 132, 199, 0.4);
    color: white;
    font-weight: 800;
    font-size: 18px;
    letter-spacing: -0.5px;
  }

  .cluster-meta {
    display: flex;
    flex-direction: column;
  }

  .cluster-title {
    font-size: 17px;
    font-weight: 700;
    letter-spacing: -0.2px;
    color: var(--ontap-text-main);
    margin: 0;
  }

  .cluster-sub {
    font-size: 11px;
    color: var(--ontap-text-muted);
    text-transform: uppercase;
    letter-spacing: 0.8px;
    font-weight: 500;
  }

  .header-controls {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .health-pill {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 4px 10px;
    border-radius: 20px;
    font-size: 11px;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.5px;
  }

  .health-pill.healthy {
    background: rgba(16, 185, 129, 0.15);
    color: var(--ontap-healthy);
    border: 1px solid rgba(16, 185, 129, 0.3);
  }

  .health-pill.critical {
    background: rgba(239, 68, 68, 0.15);
    color: var(--ontap-critical);
    border: 1px solid rgba(239, 68, 68, 0.3);
  }

  .health-pill.unknown {
    background: rgba(148, 163, 184, 0.12);
    color: var(--ontap-text-muted);
    border: 1px solid var(--divider-color, rgba(148, 163, 184, 0.25));
  }

  .health-pill.unknown .pulse-dot {
    animation: none;
    box-shadow: none;
  }

  .pulse-dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: currentColor;
    box-shadow: 0 0 8px currentColor;
    animation: pulseGlow 2s infinite ease-in-out;
  }

  @keyframes pulseGlow {
    0%, 100% { opacity: 1; transform: scale(1); }
    50% { opacity: 0.4; transform: scale(0.8); }
  }

  .mode-switch-btn {
    display: flex;
    align-items: center;
    gap: 6px;
    background: rgba(255, 255, 255, 0.06);
    border: 1px solid rgba(255, 255, 255, 0.12);
    color: var(--ontap-text-main);
    padding: 6px 12px;
    border-radius: 8px;
    cursor: pointer;
    font-size: 12px;
    font-weight: 600;
    transition: all 0.2s ease;
  }

  .mode-switch-btn:hover {
    background: rgba(56, 189, 248, 0.2);
    border-color: var(--ontap-accent);
  }

  /* Metric KPI Grid */
  .metrics-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(130px, 1fr));
    gap: 10px;
  }

  .metric-card {
    background: rgba(255, 255, 255, 0.03);
    border: 1px solid rgba(255, 255, 255, 0.06);
    border-radius: 10px;
    padding: 10px 12px;
    display: flex;
    flex-direction: column;
    gap: 4px;
    position: relative;
    overflow: hidden;
  }

  .metric-card::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 2px;
    background: linear-gradient(90deg, transparent, var(--ontap-accent), transparent);
    opacity: 0.4;
  }

  .metric-label {
    font-size: 10px;
    text-transform: uppercase;
    letter-spacing: 0.6px;
    color: var(--ontap-text-muted);
    font-weight: 600;
  }

  .metric-value {
    font-size: 19px;
    font-weight: 700;
    color: var(--ontap-text-main);
    letter-spacing: -0.3px;
  }

  .metric-sub {
    font-size: 10px;
    color: var(--ontap-text-muted);
    display: flex;
    justify-content: space-between;
  }

  /* Physical hardware section */
  .hardware-section {
    display: flex;
    flex-direction: column;
    gap: 10px;
    container-type: inline-size;
  }

  .viewport-toolbar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 8px;
    min-height: 32px;
  }

  .breadcrumb {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 4px;
    font-size: 13px;
    min-width: 0;
  }

  .crumb {
    background: none;
    border: 0;
    padding: 4px 6px;
    border-radius: 6px;
    color: var(--ontap-accent);
    font: inherit;
    font-weight: 600;
    cursor: pointer;
  }

  button.crumb:hover,
  button.crumb:focus-visible {
    background: rgba(56, 189, 248, 0.12);
    outline: none;
  }

  .crumb.current {
    color: var(--ontap-text-main);
    cursor: default;
  }

  .crumb-sep {
    color: var(--ontap-text-muted);
  }

  .toolbar-actions {
    display: flex;
    align-items: center;
    gap: 6px;
    flex-wrap: wrap;
  }

  .tool-btn,
  .segmented button {
    background: rgba(255, 255, 255, 0.06);
    border: 1px solid rgba(255, 255, 255, 0.12);
    color: var(--ontap-text-main);
    padding: 5px 10px;
    border-radius: 8px;
    cursor: pointer;
    font: inherit;
    font-size: 12px;
    font-weight: 600;
  }

  .tool-btn:hover,
  .segmented button:hover {
    border-color: var(--ontap-accent);
  }

  .segmented {
    display: inline-flex;
  }

  .segmented button {
    border-radius: 0;
  }

  .segmented button:first-child {
    border-radius: 8px 0 0 8px;
  }

  .segmented button:last-child {
    border-radius: 0 8px 8px 0;
    border-left: 0;
  }

  .segmented button.active {
    background: rgba(56, 189, 248, 0.22);
    border-color: var(--ontap-accent);
    color: var(--ontap-text-main);
  }

  .viewport-wrapper {
    position: relative;
    width: 100%;
    border-radius: 12px;
    background:
      radial-gradient(ellipse at 50% 35%, rgba(56, 72, 96, 0.35), transparent 70%),
      var(--secondary-background-color, #060911);
    overflow: hidden;
    border: 1px solid rgba(255, 255, 255, 0.08);
  }

  .three-host {
    width: 100%;
    height: 480px;
    position: relative;
  }

  @container (max-width: 520px) {
    .three-host {
      height: 380px;
    }

    .mode-3d .viewport-hint {
      display: none;
    }
  }

  .viewport-canvas {
    width: 100%;
    height: 100%;
    display: block;
    cursor: grab;
    touch-action: none;
    outline: none;
  }

  .viewport-canvas:focus-visible {
    box-shadow: inset 0 0 0 2px var(--ontap-accent);
  }

  .viewport-canvas:active {
    cursor: grabbing;
  }

  .svg-viewport {
    padding: 12px;
    display: flex;
    justify-content: center;
  }

  .svg-viewport svg {
    width: 100%;
    height: auto;
    display: block;
  }

  .svg-viewport svg.rack-svg {
    max-height: 560px;
  }

  .svg-viewport [role="button"] {
    cursor: pointer;
    outline: none;
  }

  .svg-viewport .enclosure:hover > rect:first-of-type,
  .svg-viewport .enclosure:focus-visible > rect:first-of-type {
    stroke: var(--ontap-accent);
  }

  .svg-viewport .drive-bay:hover rect:first-of-type,
  .svg-viewport .bay-empty:hover rect:first-of-type,
  .svg-viewport .bay-unknown:hover rect:first-of-type,
  .svg-viewport .rear-module:hover rect:first-of-type,
  .svg-viewport .port:hover rect:first-of-type,
  .svg-viewport [role="button"]:focus-visible rect:first-of-type {
    stroke: var(--ontap-accent);
    stroke-width: 1;
  }

  .svg-viewport .selected rect:first-of-type {
    stroke: #38bdf8;
    stroke-width: 1.6;
  }

  .viewport-caption {
    position: absolute;
    left: 10px;
    right: 10px;
    bottom: 10px;
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
    gap: 8px;
    pointer-events: none;
    font-size: 11px;
  }

  .mode-2d .viewport-caption {
    position: static;
    padding: 0 12px 10px;
  }

  .layout-badge,
  .viewport-hint {
    background: rgba(15, 23, 42, 0.82);
    backdrop-filter: blur(8px);
    padding: 4px 9px;
    border-radius: 14px;
    border: 1px solid rgba(255, 255, 255, 0.1);
    color: var(--ontap-text-muted);
  }

  .layout-badge.automatic,
  .layout-badge.mixed {
    color: #fbbf24;
    border-color: rgba(251, 191, 36, 0.35);
  }

  .viewport-hint {
    text-align: right;
  }

  .viewport-overlay {
    position: absolute;
    top: 10px;
    left: 50%;
    transform: translateX(-50%);
    background: rgba(15, 23, 42, 0.85);
    padding: 4px 10px;
    border-radius: 14px;
    border: 1px solid rgba(255, 255, 255, 0.1);
    font-size: 11px;
    color: var(--ontap-text-muted);
  }

  .legend {
    display: flex;
    flex-wrap: wrap;
    gap: 6px 14px;
    font-size: 11px;
    color: var(--ontap-text-muted);
  }

  .legend span {
    display: inline-flex;
    align-items: center;
    gap: 5px;
  }

  .legend i {
    width: 10px;
    height: 10px;
    border-radius: 2px;
    display: inline-block;
  }

  .legend i.empty {
    background: #0b0d10;
    border: 1px solid #2b313a;
  }

  .legend i.unknown {
    background: repeating-linear-gradient(45deg, #1c2128 0 2px, #3a424d 2px 4px);
  }

  /* Hardware panel */
  .hardware-panel {
    background: rgba(255, 255, 255, 0.02);
    border: 1px solid rgba(255, 255, 255, 0.06);
    border-radius: 10px;
    padding: 12px;
    display: flex;
    flex-direction: column;
    gap: 8px;
    font-size: 12px;
  }

  .panel-heading,
  .panel-subheading {
    font-size: 11px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.8px;
    color: var(--ontap-text-muted);
  }

  .panel-subheading {
    margin-top: 6px;
  }

  .enclosure-list {
    display: flex;
    flex-direction: column;
    gap: 6px;
  }

  .enclosure-item {
    display: flex;
    align-items: center;
    gap: 10px;
    width: 100%;
    text-align: left;
    background: rgba(255, 255, 255, 0.03);
    border: 1px solid rgba(255, 255, 255, 0.07);
    border-radius: 8px;
    padding: 8px 10px;
    color: var(--ontap-text-main);
    font: inherit;
    cursor: pointer;
  }

  .enclosure-item:hover:not([disabled]),
  .enclosure-item:focus-visible {
    border-color: var(--ontap-accent);
    outline: none;
  }

  .enclosure-item[disabled] {
    cursor: default;
  }

  .enclosure-dot {
    width: 9px;
    height: 9px;
    border-radius: 50%;
    flex: none;
  }

  .enclosure-text {
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
    flex: 1;
  }

  .enclosure-text small,
  .unplaced small {
    color: var(--ontap-text-muted);
    font-size: 11px;
  }

  .enclosure-chevron {
    color: var(--ontap-text-muted);
    font-size: 16px;
  }

  .panel-note {
    color: var(--ontap-text-muted);
    font-size: 11px;
  }

  .panel-warning {
    color: #fbbf24;
    font-size: 11px;
  }

  .unplaced summary {
    cursor: pointer;
    color: var(--ontap-text-muted);
  }

  .unplaced ul {
    list-style: none;
    padding: 0;
    margin: 6px 0 0;
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  .unplaced li {
    display: flex;
    align-items: center;
    gap: 8px;
    flex-wrap: wrap;
  }

  .detail-header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    gap: 8px;
  }

  .detail-title {
    font-size: 15px;
    font-weight: 700;
  }

  .detail-sub {
    color: var(--ontap-text-muted);
    font-size: 11px;
  }

  .chip {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    padding: 3px 9px;
    border-radius: 12px;
    font-size: 11px;
    font-weight: 600;
    color: var(--chip-color);
    border: 1px solid color-mix(in srgb, var(--chip-color) 40%, transparent);
    background: color-mix(in srgb, var(--chip-color) 14%, transparent);
    white-space: nowrap;
  }

  .chip .dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: currentColor;
  }

  .facts {
    display: grid;
    grid-template-columns: minmax(110px, max-content) 1fr;
    gap: 4px 14px;
    margin: 0;
  }

  .facts dt {
    color: var(--ontap-text-muted);
  }

  .facts dd {
    margin: 0;
    word-break: break-word;
  }

  .facts code {
    font-size: 11px;
    background: rgba(255, 255, 255, 0.06);
    padding: 1px 5px;
    border-radius: 4px;
  }

  .evidence,
  .sources {
    margin: 0;
    padding-left: 18px;
    display: flex;
    flex-direction: column;
    gap: 2px;
  }

  .evidence.muted {
    color: var(--ontap-text-muted);
  }

  .sources a {
    color: var(--ontap-accent);
  }

  .port-grid {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
  }

  .port-chip {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    background: rgba(255, 255, 255, 0.04);
    border: 1px solid rgba(255, 255, 255, 0.1);
    border-radius: 8px;
    padding: 4px 8px;
    color: var(--ontap-text-main);
    font: inherit;
    font-size: 11px;
    cursor: pointer;
  }

  .port-chip small {
    color: var(--ontap-text-muted);
  }

  .port-chip:hover {
    border-color: var(--ontap-accent);
  }
  /* Alert banner */
  .alert-banner {
    display: flex;
    align-items: center;
    gap: 8px;
    background: rgba(239, 68, 68, 0.12);
    border: 1px solid rgba(239, 68, 68, 0.3);
    border-radius: 8px;
    padding: 8px 12px;
    font-size: 12px;
    color: #fca5a5;
  }

  /* Topology drawer */
  .topology-section {
    background: rgba(255, 255, 255, 0.02);
    border: 1px solid rgba(255, 255, 255, 0.06);
    border-radius: 10px;
    padding: 12px;
  }

  .topology-title {
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 100%;
    padding: 0;
    border: 0;
    background: transparent;
    color: var(--ontap-text-muted);
    text-align: left;
    cursor: pointer;
    font-size: 12px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.8px;
    margin-bottom: 8px;
    color: var(--ontap-text-muted);
  }

  .tree-node {
    margin-left: 12px;
    padding: 4px 0;
    font-size: 12px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    border-left: 1px dashed rgba(255, 255, 255, 0.15);
    padding-left: 8px;
  }
`;
