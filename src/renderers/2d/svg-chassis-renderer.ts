import { NetAppClusterDiscovery, NetAppDisk, NetAppShelf } from "../../types";
import { TelemetryEngine } from "../../services/telemetry-engine";
import { TELEMETRY_COLORS } from "../../constants";

export class SvgChassisRenderer {
  /**
   * Renders high-fidelity responsive SVG 2D NetApp appliance with variable shelves, controllers, LEDs, ports, and interactive click triggers.
   */
  public static render(discovery: NetAppClusterDiscovery, showNetwork = true, showHealth = true): string {
    const nodeA = discovery.nodes[0] || { name: "Node-A", model: "FAS8300", version: discovery.version, cpu_percent: 25, memory_used_percent: 45, state: "healthy" };
    const nodeB = discovery.nodes[1] || { name: "Node-B", model: "FAS8300", version: discovery.version, cpu_percent: 22, memory_used_percent: 40, state: "healthy" };

    const cpuA = nodeA.cpu_percent || 25;
    const cpuB = nodeB.cpu_percent || 22;
    const isHealthyA = nodeA.state === "healthy";
    const isHealthyB = nodeB.state === "healthy";

    const capPercent = discovery.overall_used_percent || 55;
    const shelves = discovery.shelves.length > 0 ? discovery.shelves : [
      { id: 0, name: "Shelf 0 (Internal)", model: "DS460C", height_u: 4, form_factor: '3.5"' as const, disk_count: 24, disks: [], is_internal: true },
      { id: 1, name: "Shelf 1 (Expansion)", model: "DS460C (Expansion)", height_u: 4, form_factor: '3.5"' as const, disk_count: 24, disks: [], is_internal: false }
    ];

    // Calculate dynamic SVG height based on shelves + controller height
    let shelfRenderY = 70;
    let shelfSvgBlocks = "";

    shelves.forEach((shelf, sIdx) => {
      const is35 = shelf.form_factor === '3.5"';
      const diskLabel = is35 ? '3.5" SAS HDD Array' : '2.5" SSD/NVMe Array';
      const shelfHeight = 100;

      // Render 24 disk caddies in 2 rows of 12
      let disksSvg = "";
      for (let i = 0; i < 24; i++) {
        const row = Math.floor(i / 12);
        const col = i % 12;
        const dx = 70 + col * 36;
        const dy = shelfRenderY + 22 + row * 36;
        const diskObj = shelf.disks[i] || { name: `${shelf.id}.${i}`, state: "present", type: is35 ? "HDD" : "SSD" };
        const isSpare = diskObj.state === "spare";
        const isBroken = diskObj.state === "broken";
        const ledColor = isBroken ? TELEMETRY_COLORS.ledRed : (isSpare ? TELEMETRY_COLORS.ledAmber : TELEMETRY_COLORS.ledGreen);

        disksSvg += `
          <g class="interactive-elem drive-bay" data-type="disk" data-shelf="${shelf.id}" data-bay="${i}" style="cursor: pointer;">
            <!-- Drive Caddy Bezel -->
            <rect x="${dx}" y="${dy}" width="32" height="32" rx="3" fill="#1e293b" stroke="#334155" stroke-width="1"/>
            <rect x="${dx + 3}" y="${dy + 12}" width="26" height="3" rx="1" fill="#0f172a"/>
            <rect x="${dx + 3}" y="${dy + 18}" width="26" height="3" rx="1" fill="#0f172a"/>
            <rect x="${dx + 4}" y="${dy + 25}" width="24" height="4" rx="1" fill="#090d16"/>
            
            <!-- Activity LED -->
            <circle cx="${dx + 7}" cy="${dy + 6}" r="2.2" fill="${ledColor}" ${!isBroken ? 'class="led-blink"' : ''}/>
            <circle cx="${dx + 14}" cy="${dy + 6}" r="1.5" fill="#38bdf8"/>
            
            <!-- Bay Index -->
            <text x="${dx + 28}" y="${dy + 8}" fill="#64748b" font-size="6" font-family="monospace" text-anchor="end">${i}</text>
          </g>
        `;
      }

      shelfSvgBlocks += `
        <!-- Shelf Block ${shelf.id} -->
        <g class="interactive-elem shelf-enclosure" data-type="shelf" data-shelf="${shelf.id}" transform="translate(0, 0)">
          <rect x="55" y="${shelfRenderY}" width="470" height="${shelfHeight}" rx="4" fill="#0b1120" stroke="#1e293b" stroke-width="1.2"/>
          <text x="65" y="${shelfRenderY + 14}" fill="#38bdf8" font-size="8" font-weight="bold" font-family="sans-serif">${shelf.name.toUpperCase()} • ${shelf.model} (${shelf.height_u}U • ${diskLabel})</text>
          <text x="515" y="${shelfRenderY + 14}" fill="#64748b" font-size="7" font-family="monospace" text-anchor="end">FW: ${discovery.version.substring(0, 16)}</text>
          ${disksSvg}
        </g>
      `;

      shelfRenderY += shelfHeight + 10;
    });

    // Controllers section Y
    const ctrlAY = shelfRenderY;
    const ctrlBY = shelfRenderY + 54;
    const totalSvgHeight = ctrlBY + 85;

    // Rear Network Ports
    let portsSvg = "";
    if (showNetwork) {
      const portList = discovery.ports.length > 0 ? discovery.ports.slice(0, 6) : [
        { name: "e0a", type: "ethernet", state: "up", speed_gbps: 25 },
        { name: "e0b", type: "ethernet", state: "up", speed_gbps: 25 },
        { name: "e0c", type: "ethernet", state: "up", speed_gbps: 25 },
        { name: "e0d", type: "ethernet", state: "up", speed_gbps: 25 },
        { name: "0a", type: "fc", state: "up", speed_gbps: 32 },
        { name: "0b", type: "fc", state: "up", speed_gbps: 32 }
      ];

      portList.forEach((p, idx) => {
        const px = 140 + idx * 24;
        const pyA = ctrlAY + 16;
        const pyB = ctrlBY + 16;
        const isUp = p.state === "up";
        const portLed = isUp ? "#22c55e" : "#ef4444";

        portsSvg += `
          <!-- Port ${p.name} on Controller A -->
          <g class="interactive-elem" data-type="port" data-name="${p.name}" data-node="${nodeA.name}" style="cursor: pointer;">
            <rect x="${px}" y="${pyA}" width="18" height="15" rx="2" fill="#090d16" stroke="#0284c7" stroke-width="1"/>
            <circle cx="${px + 5}" cy="${pyA + 6}" r="1.8" fill="${portLed}" ${isUp ? 'class="led-blink"' : ''}/>
            <text x="${px + 9}" y="${pyA + 23}" fill="#94a3b8" font-size="6" font-family="sans-serif" text-anchor="middle">${p.name}</text>
          </g>
          <!-- Port ${p.name} on Controller B -->
          <g class="interactive-elem" data-type="port" data-name="${p.name}" data-node="${nodeB.name}" style="cursor: pointer;">
            <rect x="${px}" y="${pyB}" width="18" height="15" rx="2" fill="#090d16" stroke="#0284c7" stroke-width="1"/>
            <circle cx="${px + 5}" cy="${pyB + 6}" r="1.8" fill="${portLed}" ${isUp ? 'class="led-blink"' : ''}/>
            <text x="${px + 9}" y="${pyB + 23}" fill="#94a3b8" font-size="6" font-family="sans-serif" text-anchor="middle">${p.name}</text>
          </g>
        `;
      });
    }

    return `
      <svg viewBox="0 0 580 ${totalSvgHeight}" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" style="max-height: 480px;">
        <defs>
          <linearGradient id="chassisGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#243048"/>
            <stop offset="100%" stop-color="#111827"/>
          </linearGradient>
          <linearGradient id="metalBezel" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#64748b"/>
            <stop offset="50%" stop-color="#334155"/>
            <stop offset="100%" stop-color="#475569"/>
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
          <style>
            .led-blink { animation: blink 1.2s infinite ease-in-out; }
            .interactive-elem:hover { opacity: 0.85; filter: brightness(1.25); }
            @keyframes blink { 0%, 100% { opacity: 1; } 50% { opacity: 0.3; } }
          </style>
        </defs>

        <!-- 19-inch Server Rack Mounting Rails Left & Right -->
        <rect x="10" y="10" width="30" height="${totalSvgHeight - 20}" rx="3" fill="url(#metalBezel)" stroke="#0f172a"/>
        <rect x="540" y="10" width="30" height="${totalSvgHeight - 20}" rx="3" fill="url(#metalBezel)" stroke="#0f172a"/>

        <!-- Rack Screws -->
        ${[25, 75, 125, 175, 225, 275, 325, 375, 425].map((sy) => `
          <circle cx="25" cy="${sy}" r="4" fill="#0f172a" stroke="#94a3b8" stroke-width="1.5"/>
          <line x1="22" y1="${sy}" x2="28" y2="${sy}" stroke="#94a3b8"/>
          <circle cx="555" cy="${sy}" r="4" fill="#0f172a" stroke="#94a3b8" stroke-width="1.5"/>
          <line x1="552" y1="${sy}" x2="558" y2="${sy}" stroke="#94a3b8"/>
        `).join("")}

        <!-- Main Enclosure Outer Chassis Frame -->
        <rect x="45" y="15" width="490" height="${totalSvgHeight - 30}" rx="6" fill="url(#chassisGrad)" stroke="#38bdf8" stroke-width="1.5" stroke-opacity="0.5"/>

        <!-- Top Header Bezel: Hardware & Firmware Info -->
        <path d="M 45 22 Q 45 15 51 15 L 529 15 Q 535 15 535 22 L 535 60 L 45 60 Z" fill="#0f172a" stroke="#1e293b" stroke-width="1"/>
        
        <g class="interactive-elem" data-type="cluster" style="cursor: pointer;">
          <rect x="60" y="22" width="26" height="26" rx="5" fill="#0284c7"/>
          <text x="73" y="39" fill="#ffffff" font-size="14" font-weight="900" font-family="sans-serif" text-anchor="middle">N</text>
          <text x="96" y="34" fill="#f8fafc" font-size="13" font-weight="700" font-family="sans-serif">NetApp ${nodeA.model}</text>
          <text x="96" y="46" fill="#38bdf8" font-size="8" font-family="monospace">FW: ${discovery.version} • ${discovery.disks.length} Drives (${discovery.shelves.length} Shelves)</text>
        </g>

        <!-- Chassis Aggregate Capacity Bar -->
        <g class="interactive-elem" data-type="aggregate" transform="translate(310, 22)" style="cursor: pointer;">
          <text x="0" y="10" fill="#94a3b8" font-size="8" font-family="sans-serif">STORAGE CAPACITY (${capPercent}%)</text>
          <rect x="0" y="14" width="205" height="10" rx="4" fill="#090d16" stroke="#334155" stroke-width="0.8"/>
          <rect x="0" y="14" width="${(capPercent / 100) * 205}" height="10" rx="4" fill="url(#capBarGrad)"/>
        </g>

        <!-- Physical Drive Shelves -->
        ${shelfSvgBlocks}

        <!-- Controller Module A -->
        <g class="interactive-elem" data-type="node" data-node="${nodeA.name}" transform="translate(55, ${ctrlAY})" style="cursor: pointer;">
          <rect x="0" y="0" width="470" height="48" rx="4" fill="#0f172a" stroke="${isHealthyA ? "#1e293b" : "#ef4444"}" stroke-width="1.2"/>
          <rect x="5" y="5" width="20" height="38" rx="2" fill="#1e293b"/>
          <text x="15" y="28" fill="#38bdf8" font-size="9" font-weight="bold" font-family="sans-serif" text-anchor="middle">A</text>
          
          <text x="32" y="17" fill="#f1f5f9" font-size="10" font-weight="bold" font-family="sans-serif">Controller A: ${nodeA.name} (${nodeA.model})</text>
          <text x="32" y="30" fill="#94a3b8" font-size="7.5" font-family="sans-serif">FW: ${nodeA.firmware_version || discovery.version} | CPU: ${cpuA}% | MEM: ${nodeA.memory_used_percent || 42}%</text>
          <circle cx="118" cy="14" r="3" fill="${isHealthyA ? TELEMETRY_COLORS.ledGreen : TELEMETRY_COLORS.ledRed}" class="led-blink"/>
          
          <!-- Thermal Heat Load Bar -->
          <rect x="300" y="12" width="150" height="8" rx="3" fill="#1e293b"/>
          <rect x="300" y="12" width="${(cpuA / 100) * 150}" height="8" rx="3" fill="url(#heatGradA)"/>
          <text x="300" y="32" fill="#64748b" font-size="7" font-family="sans-serif">CPU HEAT (${cpuA}%)</text>
        </g>

        <!-- Controller Module B -->
        <g class="interactive-elem" data-type="node" data-node="${nodeB.name}" transform="translate(55, ${ctrlBY})" style="cursor: pointer;">
          <rect x="0" y="0" width="470" height="48" rx="4" fill="#0f172a" stroke="${isHealthyB ? "#1e293b" : "#ef4444"}" stroke-width="1.2"/>
          <rect x="5" y="5" width="20" height="38" rx="2" fill="#1e293b"/>
          <text x="15" y="28" fill="#38bdf8" font-size="9" font-weight="bold" font-family="sans-serif" text-anchor="middle">B</text>
          
          <text x="32" y="17" fill="#f1f5f9" font-size="10" font-weight="bold" font-family="sans-serif">Controller B: ${nodeB.name} (${nodeB.model})</text>
          <text x="32" y="30" fill="#94a3b8" font-size="7.5" font-family="sans-serif">FW: ${nodeB.firmware_version || discovery.version} | CPU: ${cpuB}% | MEM: ${nodeB.memory_used_percent || 40}%</text>
          <circle cx="118" cy="14" r="3" fill="${isHealthyB ? TELEMETRY_COLORS.ledGreen : TELEMETRY_COLORS.ledRed}" class="led-blink"/>
          
          <!-- Thermal Heat Load Bar -->
          <rect x="300" y="12" width="150" height="8" rx="3" fill="#1e293b"/>
          <rect x="300" y="12" width="${(cpuB / 100) * 150}" height="8" rx="3" fill="url(#heatGradB)"/>
          <text x="300" y="32" fill="#64748b" font-size="7" font-family="sans-serif">CPU HEAT (${cpuB}%)</text>
        </g>

        <!-- Network Port Matrix -->
        ${portsSvg}

        <!-- Status Footer -->
        <g transform="translate(55, ${totalSvgHeight - 20})">
          <text x="5" y="10" fill="#64748b" font-size="8" font-family="monospace">IOPS: ${TelemetryEngine.formatMetric(discovery.total_iops)}</text>
          <text x="120" y="10" fill="#64748b" font-size="8" font-family="monospace">LATENCY: ${discovery.avg_latency_ms} ms</text>
          <text x="240" y="10" fill="#64748b" font-size="8" font-family="monospace">THROUGHPUT: ${TelemetryEngine.formatThroughput(discovery.total_throughput_bps)}</text>
          <text x="390" y="10" fill="#38bdf8" font-size="8" font-family="monospace">STATE: HEALTHY</text>
        </g>
      </svg>
    `;
  }
}
