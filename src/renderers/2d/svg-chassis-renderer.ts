import { NetAppClusterDiscovery } from "../../types";
import { TelemetryEngine } from "../../services/telemetry-engine";
import { TELEMETRY_COLORS } from "../../constants";

export class SvgChassisRenderer {
  /**
   * Renders high-fidelity responsive SVG 2D NetApp appliance with shelves, controllers, LEDs and capacity meters
   */
  public static render(discovery: NetAppClusterDiscovery, showNetwork = true, showHealth = true): string {
    const nodeA = discovery.nodes[0] || { name: "Node-A", cpu_percent: 25, memory_used_percent: 45, state: "healthy" };
    const nodeB = discovery.nodes[1] || { name: "Node-B", cpu_percent: 22, memory_used_percent: 40, state: "healthy" };

    const cpuA = nodeA.cpu_percent || 25;
    const cpuB = nodeB.cpu_percent || 22;
    const isHealthyA = nodeA.state === "healthy";
    const isHealthyB = nodeB.state === "healthy";

    const capPercent = discovery.overall_used_percent || 65;
    const capWidth = (capPercent / 100) * 440;

    // Disks layout: 24 drive bays (2 rows of 12)
    let driveBaysSvg = "";
    for (let i = 0; i < 24; i++) {
      const row = Math.floor(i / 12);
      const col = i % 12;
      const x = 70 + col * 36;
      const y = 80 + row * 45;
      const isBlinking = i % 3 === 0;
      const ledColor = showHealth ? (isBlinking ? TELEMETRY_COLORS.ledGreen : "#059669") : "#059669";

      driveBaysSvg += `
        <g class="drive-bay" data-bay="${i}">
          <!-- Drive Caddy -->
          <rect x="${x}" y="${y}" width="30" height="40" rx="3" fill="#1e293b" stroke="#334155" stroke-width="1.2"/>
          <line x1="${x + 4}" y1="${y + 20}" x2="${x + 26}" y2="${y + 20}" stroke="#0f172a" stroke-width="1.5"/>
          <line x1="${x + 4}" y1="${y + 25}" x2="${x + 26}" y2="${y + 25}" stroke="#0f172a" stroke-width="1.5"/>
          <rect x="${x + 4}" y="${y + 32}" width="22" height="4" rx="1" fill="#0f172a"/>
          
          <!-- Activity LED -->
          <circle cx="${x + 8}" cy="${y + 8}" r="2" fill="${ledColor}" ${isBlinking ? 'class="led-blink"' : ""}/>
          <circle cx="${x + 15}" cy="${y + 8}" r="1.5" fill="#38bdf8"/>
          
          <!-- Bay Number -->
          <text x="${x + 26}" y="${y + 9}" fill="#64748b" font-size="6" font-family="monospace" text-anchor="end">${i}</text>
        </g>
      `;
    }

    // Ports layout
    let portsSvg = "";
    if (showNetwork) {
      const portList = ["e0a", "e0b", "e0c", "e0d", "0a", "0b"];
      portList.forEach((p, idx) => {
        const px = 140 + idx * 24;
        const pyA = 210;
        const pyB = 260;
        portsSvg += `
          <!-- Port ${p} on Controller A -->
          <g>
            <rect x="${px}" y="${pyA}" width="16" height="12" rx="2" fill="#0f172a" stroke="#0284c7" stroke-width="1"/>
            <circle cx="${px + 4}" cy="${pyA + 6}" r="1.5" fill="#22c55e" class="led-blink"/>
            <text x="${px + 8}" y="${pyA + 19}" fill="#94a3b8" font-size="5" font-family="sans-serif" text-anchor="middle">${p}</text>
          </g>
          <!-- Port ${p} on Controller B -->
          <g>
            <rect x="${px}" y="${pyB}" width="16" height="12" rx="2" fill="#0f172a" stroke="#0284c7" stroke-width="1"/>
            <circle cx="${px + 4}" cy="${pyB + 6}" r="1.5" fill="#22c55e" class="led-blink"/>
            <text x="${px + 8}" y="${pyB + 19}" fill="#94a3b8" font-size="5" font-family="sans-serif" text-anchor="middle">${p}</text>
          </g>
        `;
      });
    }

    return `
      <svg viewBox="0 0 580 340" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" style="max-height: 380px;">
        <defs>
          <linearGradient id="chassisGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#1e293b"/>
            <stop offset="100%" stop-color="#0f172a"/>
          </linearGradient>
          <linearGradient id="metalBezel" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#475569"/>
            <stop offset="50%" stop-color="#1e293b"/>
            <stop offset="100%" stop-color="#334155"/>
          </linearGradient>
          <linearGradient id="capBarGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#0284c7"/>
            <stop offset="70%" stop-color="#38bdf8"/>
            <stop offset="100%" stop-color="#f59e0b"/>
          </linearGradient>
          <linearGradient id="heatGradA" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#0284c7"/>
            <stop offset="${cpuA}%" stop-color="#38bdf8"/>
            <stop offset="100%" stop-color="#1e293b"/>
          </linearGradient>
          <linearGradient id="heatGradB" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#0284c7"/>
            <stop offset="${cpuB}%" stop-color="#38bdf8"/>
            <stop offset="100%" stop-color="#1e293b"/>
          </linearGradient>
          <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
          <style>
            .led-blink { animation: blink 1.2s infinite ease-in-out; }
            @keyframes blink { 0%, 100% { opacity: 1; } 50% { opacity: 0.3; } }
          </style>
        </defs>

        <!-- 19-inch Server Rack Rails Left & Right -->
        <rect x="10" y="10" width="30" height="320" rx="3" fill="url(#metalBezel)" stroke="#0f172a"/>
        <rect x="540" y="10" width="30" height="320" rx="3" fill="url(#metalBezel)" stroke="#0f172a"/>
        
        <!-- Rack Mount Screws (U-Markers) -->
        ${[25, 60, 95, 130, 165, 200, 235, 270, 305].map((sy) => `
          <circle cx="25" cy="${sy}" r="4" fill="#0f172a" stroke="#64748b" stroke-width="1.5"/>
          <line x1="22" y1="${sy}" x2="28" y2="${sy}" stroke="#64748b"/>
          <circle cx="555" cy="${sy}" r="4" fill="#0f172a" stroke="#64748b" stroke-width="1.5"/>
          <line x1="552" y1="${sy}" x2="558" y2="${sy}" stroke="#64748b"/>
        `).join("")}

        <!-- Main 4U NetApp FAS/AFF Storage Chassis -->
        <rect x="45" y="20" width="490" height="300" rx="6" fill="url(#chassisGrad)" stroke="#38bdf8" stroke-width="1.5" stroke-opacity="0.4"/>

        <!-- Chassis Top Bezel Header -->
        <path d="M 45 26 Q 45 20 51 20 L 529 20 Q 535 20 535 26 L 535 55 L 45 55 Z" fill="#090d16" stroke="#1e293b" stroke-width="1"/>
        
        <!-- NetApp Embossed Logo Badge -->
        <rect x="60" y="27" width="22" height="22" rx="4" fill="#0284c7"/>
        <text x="71" y="42" fill="#ffffff" font-size="12" font-weight="900" font-family="sans-serif" text-anchor="middle">N</text>
        <text x="90" y="38" fill="#f8fafc" font-size="12" font-weight="700" font-family="sans-serif">NetApp</text>
        <text x="90" y="47" fill="#38bdf8" font-size="8" font-family="monospace" letter-spacing="1">AFF A400 • ONTAP</text>

        <!-- Chassis Overall Capacity Bar -->
        <g transform="translate(240, 26)">
          <text x="0" y="10" fill="#94a3b8" font-size="8" font-family="sans-serif">CHASSIS CAPACITY (${capPercent}%)</text>
          <rect x="0" y="14" width="280" height="8" rx="4" fill="#0f172a" stroke="#334155" stroke-width="0.8"/>
          <rect x="0" y="14" width="${(capPercent / 100) * 280}" height="8" rx="4" fill="url(#capBarGrad)"/>
        </g>

        <!-- Shelf 0: 24-Bay NVMe Storage Section -->
        <rect x="55" y="65" width="470" height="120" rx="4" fill="#0b1120" stroke="#1e293b" stroke-width="1"/>
        <text x="65" y="76" fill="#64748b" font-size="8" font-weight="bold" font-family="sans-serif">SHELF 00: 24x NVMe SSD ARRAYS</text>
        ${driveBaysSvg}

        <!-- Dual Controller / HA Node Modules (Controller A & B) -->
        <!-- Controller A -->
        <g transform="translate(55, 195)">
          <rect x="0" y="0" width="470" height="48" rx="4" fill="#0f172a" stroke="${isHealthyA ? "#1e293b" : "#ef4444"}" stroke-width="1.2"/>
          <rect x="5" y="5" width="20" height="38" rx="2" fill="#1e293b"/>
          <text x="15" y="28" fill="#38bdf8" font-size="9" font-weight="bold" font-family="sans-serif" text-anchor="middle">A</text>
          
          <!-- Controller A Info -->
          <text x="35" y="18" fill="#f1f5f9" font-size="10" font-weight="bold" font-family="sans-serif">${nodeA.name}</text>
          <text x="35" y="32" fill="#94a3b8" font-size="8" font-family="sans-serif">CPU: ${cpuA}% | MEM: ${nodeA.memory_used_percent || 42}%</text>
          <circle cx="120" cy="15" r="3" fill="${isHealthyA ? TELEMETRY_COLORS.ledGreen : TELEMETRY_COLORS.ledRed}" class="led-blink"/>
          
          <!-- Heat indicator -->
          <rect x="300" y="12" width="150" height="8" rx="3" fill="#1e293b"/>
          <rect x="300" y="12" width="${(cpuA / 100) * 150}" height="8" rx="3" fill="url(#heatGradA)"/>
          <text x="300" y="32" fill="#64748b" font-size="7" font-family="sans-serif">THERMAL LOAD (${cpuA}%)</text>
        </g>

        <!-- Controller B -->
        <g transform="translate(55, 250)">
          <rect x="0" y="0" width="470" height="48" rx="4" fill="#0f172a" stroke="${isHealthyB ? "#1e293b" : "#ef4444"}" stroke-width="1.2"/>
          <rect x="5" y="5" width="20" height="38" rx="2" fill="#1e293b"/>
          <text x="15" y="28" fill="#38bdf8" font-size="9" font-weight="bold" font-family="sans-serif" text-anchor="middle">B</text>
          
          <!-- Controller B Info -->
          <text x="35" y="18" fill="#f1f5f9" font-size="10" font-weight="bold" font-family="sans-serif">${nodeB.name}</text>
          <text x="35" y="32" fill="#94a3b8" font-size="8" font-family="sans-serif">CPU: ${cpuB}% | MEM: ${nodeB.memory_used_percent || 40}%</text>
          <circle cx="120" cy="15" r="3" fill="${isHealthyB ? TELEMETRY_COLORS.ledGreen : TELEMETRY_COLORS.ledRed}" class="led-blink"/>
          
          <!-- Heat indicator -->
          <rect x="300" y="12" width="150" height="8" rx="3" fill="#1e293b"/>
          <rect x="300" y="12" width="${(cpuB / 100) * 150}" height="8" rx="3" fill="url(#heatGradB)"/>
          <text x="300" y="32" fill="#64748b" font-size="7" font-family="sans-serif">THERMAL LOAD (${cpuB}%)</text>
        </g>

        <!-- Port matrix overlay -->
        ${portsSvg}

        <!-- Status Bar Footer -->
        <g transform="translate(55, 305)">
          <text x="5" y="10" fill="#64748b" font-size="8" font-family="monospace">IOPS: ${TelemetryEngine.formatMetric(discovery.total_iops)}</text>
          <text x="110" y="10" fill="#64748b" font-size="8" font-family="monospace">LATENCY: ${discovery.avg_latency_ms} ms</text>
          <text x="230" y="10" fill="#64748b" font-size="8" font-family="monospace">THROUGHPUT: ${TelemetryEngine.formatThroughput(discovery.total_throughput_bps)}</text>
          <text x="380" y="10" fill="#38bdf8" font-size="8" font-family="monospace">SYSTEM: OPTIMAL</text>
        </g>
      </svg>
    `;
  }
}
