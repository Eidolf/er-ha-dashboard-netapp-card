import { css } from "lit";

export const cardStyles = css`
  :host {
    --ontap-primary: #0284c7;
    --ontap-primary-dark: #0369a1;
    --ontap-accent: #38bdf8;
    --ontap-bg-dark: #090d16;
    --ontap-bg-card: rgba(15, 23, 42, 0.9);
    --ontap-border: rgba(56, 189, 248, 0.25);
    --ontap-healthy: #10b981;
    --ontap-warning: #f59e0b;
    --ontap-critical: #ef4444;
    --ontap-text-main: #f8fafc;
    --ontap-text-muted: #94a3b8;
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
    box-shadow: 0 10px 30px -10px rgba(0, 0, 0, 0.6), inset 0 1px 0 rgba(255, 255, 255, 0.08);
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
    gap: 14px;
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
    cursor: pointer;
  }

  .netapp-logo-badge {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 40px;
    height: 40px;
    border-radius: 10px;
    background: linear-gradient(135deg, #0284c7, #0369a1);
    box-shadow: 0 4px 12px rgba(2, 132, 199, 0.4);
    color: white;
    font-weight: 900;
    font-size: 19px;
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
    font-weight: 500;
    display: flex;
    gap: 8px;
    align-items: center;
  }

  .fw-badge {
    background: rgba(56, 189, 248, 0.15);
    color: var(--ontap-accent);
    padding: 1px 6px;
    border-radius: 4px;
    font-family: monospace;
    font-size: 10px;
    border: 1px solid rgba(56, 189, 248, 0.3);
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
    cursor: pointer;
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
    cursor: pointer;
    transition: transform 0.2s ease, border-color 0.2s ease;
  }

  .metric-card:hover {
    transform: translateY(-2px);
    border-color: rgba(56, 189, 248, 0.4);
    background: rgba(255, 255, 255, 0.06);
  }

  .metric-card::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 2px;
    background: linear-gradient(90deg, transparent, var(--ontap-accent), transparent);
    opacity: 0.5;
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
    color: #fff;
    letter-spacing: -0.3px;
  }

  .metric-sub {
    font-size: 10px;
    color: var(--ontap-text-muted);
    display: flex;
    justify-content: space-between;
  }

  /* Viewport canvas */
  .viewport-wrapper {
    position: relative;
    width: 100%;
    min-height: 420px;
    border-radius: 12px;
    background: #080d1a;
    overflow: hidden;
    border: 1px solid rgba(255, 255, 255, 0.1);
    display: flex;
    justify-content: center;
    align-items: center;
  }

  .viewport-canvas {
    width: 100%;
    height: 100%;
    display: block;
    cursor: pointer;
  }

  .viewport-canvas.is-dragging {
    cursor: grabbing !important;
  }

  /* Viewport Controls Overlay */
  .viewport-overlay {
    position: absolute;
    bottom: 12px;
    right: 12px;
    display: flex;
    gap: 6px;
    background: rgba(15, 23, 42, 0.85);
    backdrop-filter: blur(8px);
    padding: 4px 8px;
    border-radius: 20px;
    border: 1px solid rgba(255, 255, 255, 0.1);
    font-size: 11px;
    color: var(--ontap-text-muted);
  }

  .view-btn {
    background: rgba(255, 255, 255, 0.08);
    border: none;
    color: var(--ontap-text-main);
    border-radius: 12px;
    padding: 3px 8px;
    font-size: 11px;
    cursor: pointer;
    font-weight: 600;
    transition: background 0.2s;
  }

  .view-btn:hover {
    background: var(--ontap-primary);
  }

  /* Hardware Info Floating Overlay */
  .hw-info-banner {
    position: absolute;
    top: 12px;
    left: 12px;
    display: flex;
    flex-direction: column;
    gap: 2px;
    background: rgba(15, 23, 42, 0.85);
    backdrop-filter: blur(8px);
    padding: 6px 10px;
    border-radius: 8px;
    border: 1px solid rgba(255, 255, 255, 0.12);
    font-size: 10px;
    pointer-events: none;
  }

  .hw-info-title {
    font-weight: 700;
    color: var(--ontap-accent);
    font-size: 11px;
  }

  /* Modal Overlay Dialog */
  .sensor-overlay-backdrop {
    position: absolute;
    inset: 0;
    background: rgba(0, 0, 0, 0.7);
    backdrop-filter: blur(6px);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 100;
    padding: 16px;
    animation: fadeIn 0.2s ease;
  }

  .sensor-modal {
    background: #0f172a;
    border: 1px solid var(--ontap-accent);
    border-radius: 14px;
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.8);
    width: 100%;
    max-width: 440px;
    overflow: hidden;
    display: flex;
    flex-direction: column;
  }

  .modal-header {
    background: rgba(2, 132, 199, 0.15);
    border-bottom: 1px solid rgba(255, 255, 255, 0.1);
    padding: 12px 16px;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .modal-title-wrap {
    display: flex;
    flex-direction: column;
  }

  .modal-title {
    font-size: 15px;
    font-weight: 700;
    color: #fff;
  }

  .modal-sub {
    font-size: 11px;
    color: var(--ontap-text-muted);
  }

  .modal-close-btn {
    background: transparent;
    border: none;
    color: var(--ontap-text-muted);
    font-size: 20px;
    cursor: pointer;
    line-height: 1;
    padding: 4px;
  }

  .modal-close-btn:hover {
    color: #fff;
  }

  .modal-body {
    padding: 16px;
    display: flex;
    flex-direction: column;
    gap: 12px;
    max-height: 340px;
    overflow-y: auto;
  }

  .modal-status-pill {
    align-self: flex-start;
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 4px 10px;
    border-radius: 12px;
    font-size: 11px;
    font-weight: 700;
    text-transform: uppercase;
  }

  .modal-status-pill.healthy {
    background: rgba(16, 185, 129, 0.2);
    color: var(--ontap-healthy);
    border: 1px solid rgba(16, 185, 129, 0.4);
  }

  .modal-status-pill.warning {
    background: rgba(245, 158, 11, 0.2);
    color: var(--ontap-warning);
    border: 1px solid rgba(245, 158, 11, 0.4);
  }

  .modal-status-pill.critical {
    background: rgba(239, 68, 68, 0.2);
    color: var(--ontap-critical);
    border: 1px solid rgba(239, 68, 68, 0.4);
  }

  .attr-table {
    width: 100%;
    border-collapse: collapse;
    font-size: 12px;
  }

  .attr-table tr {
    border-bottom: 1px solid rgba(255, 255, 255, 0.06);
  }

  .attr-table td {
    padding: 6px 0;
  }

  .attr-label {
    color: var(--ontap-text-muted);
    font-weight: 500;
  }

  .attr-val {
    color: #fff;
    font-weight: 600;
    text-align: right;
  }

  .more-info-btn {
    margin-top: 8px;
    background: var(--ontap-primary);
    border: none;
    color: white;
    padding: 8px 12px;
    border-radius: 8px;
    font-size: 12px;
    font-weight: 600;
    cursor: pointer;
    transition: background 0.2s;
  }

  .more-info-btn:hover {
    background: var(--ontap-primary-dark);
  }

  @keyframes fadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
  }

  /* Topology section */
  .topology-section {
    background: rgba(255, 255, 255, 0.02);
    border: 1px solid rgba(255, 255, 255, 0.06);
    border-radius: 10px;
    padding: 12px;
  }

  .topology-title {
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
    cursor: pointer;
  }

  .tree-node:hover {
    color: var(--ontap-accent);
  }
`;
