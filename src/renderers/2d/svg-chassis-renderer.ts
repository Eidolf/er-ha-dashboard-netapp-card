import { NetAppClusterDiscovery } from "../../types";
import { TelemetryEngine } from "../../services/telemetry-engine";
import { TELEMETRY_COLORS } from "../../constants";

export class SvgChassisRenderer {
  /**
   * Generous, uncompressed 2D SVG NetApp rack visualization with readable text, 3.5" FSAS and 2.5" SAS shelves.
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
      { id: 0, name: "Chassis 0 (FSAS Primary)", model: "DS460C (4U Primary with Controllers)", height_u: 4, form_factor: '3.5"' as const, disk_count: 24, disks: [], is_internal: true },
      { id: 1, name: "Shelf 1 (SAS Expansion)", model: "DS224C (2U SAS Expansion Shelf)", height_u: 2, form_factor: '2.5"' as const, disk_count: 24, disks: [], is_internal: false }
    ];

    // Build spacious layout: 640px viewBox width for clean margins
    let curY = 90;
    let shelfSvgBlocks = "";

    shelves.forEach((shelf) => {
      const is35 = shelf.form_factor === '3.5"';
      const diskLabel = is35 ? '3.5" FSAS High-Capacity Drives' : '2.5" SAS Performance Drives';
      const shelfHeight = is35 ? 135 : 120;

      // 24 Disks layout in 2 rows of 12
      let disksSvg = "";
      for (let i = 0; i < 24; i++) {
        const row = Math.floor(i / 12);
        const col = i % 12;
        const dx = 80 + col * 40;
        const dy = curY + 30 + row * (is35 ? 48 : 42);
        const diskObj = shelf.disks[i] || { name: `${shelf.id}.${i}`, state: "present", type: is35 ? "HDD" : "SAS" };
        const isSpare = diskObj.state === "spare";
        const isBroken = diskObj.state === "broken";
        const ledColor = isBroken ? TELEMETRY_COLORS.ledRed : (isSpare ? TELEMETRY_COLORS.ledAmber : TELEMETRY_COLORS.ledGreen);

        disksSvg += `
          <g class="interactive-elem drive-bay" data-type="disk" data-shelf="${shelf.id}" data-bay="${i}" style="cursor: pointer;">
            <!-- Drive Caddy -->
            <rect x="${dx}" y="${dy}" width="34" height="${is35 ? 42 : 36}" rx="3" fill="#1e293b" stroke="#38bdf8" stroke-opacity="0.3" stroke-width="1"/>
            <rect x="${dx + 3}" y="${dy + 14}" width="28" height="3" rx="1" fill="#0f172a"/>
            <rect x="${dx + 3}" y="${dy + 22}" width="28" height="3" rx="1" fill="#0f172a"/>
            <rect x="${dx + 4}" y="${dy + (is35 ? 32 : 27)}" width="26" height="4" rx="1" fill="#090d16"/>
            
            <!-- Activity & Power LEDs -->
            <circle cx="${dx + 8}" cy="${dy + 7}" r="2.4" fill="${ledColor}" ${!isBroken ? 'class="led-blink"' : ''}/>
            <circle cx="${dx + 16}" cy="${dy + 7}" r="1.8" fill="#38bdf8"/>
            
            <!-- Bay Number -->
            <text x="${dx + 30}" y="${dy + 9}" fill="#94a3b8" font-size="7" font-family="monospace" text-anchor="end">${i}</text>
          </g>
        `;
      }

      shelfSvgBlocks += `
        <!-- Shelf Block ${shelf.id} -->
        <g class="interactive-elem shelf-enclosure" data-type="shelf" data-shelf="${shelf.id}">
          <rect x="60" y="${curY}" width="520" height="${shelfHeight}" rx="6" fill="#0b1120" stroke="#1e293b" stroke-width="1.5"/>
          <text x="75" y="${curY + 18}" fill="#38bdf8" font-size="10" font-weight="bold" font-family="sans-serif">${shelf.name.toUpperCase()} • ${shelf.model}</text>
          <text x="565" y="${curY + 18}" fill="#94a3b8" font-size="9" font-family="sans-serif" text-anchor="end">${diskLabel}</text>
          ${disksSvg}
        </g>
      `;

      curY += shelfHeight + 16;
    });

    // Controllers section Y
    const ctrlAY = curY;
    const ctrlBY = curY + 68;
    const totalSvgHeight = ctrlBY + 105;

    // Ethernet & Fibre Channel Ports
    let portsSvg = "";
    if (showNetwork) {
      const portList = discovery.ports.length > 0 ? discovery.ports.slice(0, 7) : [
        { name: "e0a", type: "ethernet", state: "up", speed_gbps: 25 },
        { name: "e0b", type: "ethernet", state: "up", speed_gbps: 25 },
        { name: "e0c", type: "ethernet", state: "up", speed_gbps: 25 },
        { name: "e0d", type: "ethernet", state: "up", speed_gbps: 25 },
        { name: "e0M", type: "ethernet", state: "up", speed_gbps: 1 },
        { name: "0a", type: "fc", state: "up", speed_gbps: 32 },
        { name: "0b", type: "fc", state: "up", speed_gbps: 32 }
      ];

      portList.forEach((p, idx) => {
        const px = 145 + idx * 28;
        const pyA = ctrlAY + 22;
        const pyB = ctrlBY + 22;
        const isUp = p.state === "up";
        const isFc = p.type === "fc";
        const portLed = isUp ? "#22c55e" : "#ef4444";

        portsSvg += `
          <!-- Port ${p.name} on Controller A -->
          <g class="interactive-elem" data-type="port" data-name="${p.name}" data-node="${nodeA.name}" style="cursor: pointer;">
            <rect x="${px}" y="${pyA}" width="22" height="18" rx="3" fill="#090d16" stroke="${isFc ? "#8b5cf6" : "#0284c7"}" stroke-width="1.2"/>
            <circle cx="${px + 6}" cy="${pyA + 7}" r="2" fill="${portLed}" ${isUp ? 'class="led-blink"' : ''}/>
            <text x="${px + 11}" y="${pyA + 28}" fill="#94a3b8" font-size="7" font-family="sans-serif" text-anchor="middle">${p.name}</text>
          </g>
          <!-- Port ${p.name} on Controller B -->
          <g class="interactive-elem" data-type="port" data-name="${p.name}" data-node="${nodeB.name}" style="cursor: pointer;">
            <rect x="${px}" y="${pyB}" width="22" height="18" rx="3" fill="#090d16" stroke="${isFc ? "#8b5cf6" : "#0284c7"}" stroke-width="1.2"/>
            <circle cx="${px + 6}" cy="${pyB + 7}" r="2" fill="${portLed}" ${isUp ? 'class="led-blink"' : ''}/>
            <text x="${px + 11}" y="${pyB + 28}" fill="#94a3b8" font-size="7" font-family="sans-serif" text-anchor="middle">${p.name}</text>
          </g>
        `;
      });
    }

    return `
      <svg viewBox="0 0 640 ${totalSvgHeight}" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" style="max-height: 560px;">
        <defs>
          <linearGradient id="chassisGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#243048"/>
            <stop offset="100%" stop-color="#0f172a"/>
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
            .interactive-elem:hover { opacity: 0.9; filter: brightness(1.2); }
            @keyframes blink { 0%, 100% { opacity: 1; } 50% { opacity: 0.3; } }
          </style>
        </defs>

        <!-- 19-inch Server Rack Mounting Rails Left & Right -->
        <rect x="10" y="10" width="34" height="${totalSvgHeight - 20}" rx="4" fill="url(#metalBezel)" stroke="#0f172a"/>
        <rect x="596" y="10" width="34" height="${totalSvgHeight - 20}" rx="4" fill="url(#metalBezel)" stroke="#0f172a"/>

        <!-- Rack Screws -->
        ${[25, 85, 145, 205, 265, 325, 385, 445, 505].map((sy) => `
          <circle cx="27" cy="${sy}" r="4.5" fill="#0f172a" stroke="#94a3b8" stroke-width="1.5"/>
          <line x1="24" y1="${sy}" x2="30" y2="${sy}" stroke="#94a3b8"/>
          <circle cx="613" cy="${sy}" r="4.5" fill="#0f172a" stroke="#94a3b8" stroke-width="1.5"/>
          <line x1="610" y1="${sy}" x2="616" y2="${sy}" stroke="#94a3b8"/>
        `).join("")}

        <!-- Main Enclosure Outer Chassis Frame -->
        <rect x="48" y="15" width="544" height="${totalSvgHeight - 30}" rx="8" fill="url(#chassisGrad)" stroke="#38bdf8" stroke-width="1.5" stroke-opacity="0.5"/>

        <!-- Top Header Bezel: Hardware & Firmware Info -->
        <path d="M 48 24 Q 48 15 56 15 L 584 15 Q 592 15 592 24 L 592 75 L 48 75 Z" fill="#0f172a" stroke="#1e293b" stroke-width="1"/>
        
        <g class="interactive-elem" data-type="cluster" style="cursor: pointer;">
          <rect x="65" y="24" width="34" height="34" rx="6" fill="#0284c7"/>
          <text x="82" y="47" fill="#ffffff" font-size="18" font-weight="900" font-family="sans-serif" text-anchor="middle">N</text>
          <text x="110" y="38" fill="#f8fafc" font-size="15" font-weight="700" font-family="sans-serif">NetApp ${nodeA.model}</text>
          <text x="110" y="54" fill="#38bdf8" font-size="10" font-family="monospace">FW: ${discovery.version} • ${discovery.disks.length} Drives (${discovery.shelves.length} Shelves)</text>
        </g>

        <!-- Chassis Aggregate Capacity Bar -->
        <g class="interactive-elem" data-type="aggregate" transform="translate(365, 24)" style="cursor: pointer;">
          <text x="0" y="12" fill="#94a3b8" font-size="9" font-weight="bold" font-family="sans-serif">STORAGE CAPACITY (${capPercent}%)</text>
          <rect x="0" y="18" width="210" height="12" rx="5" fill="#090d16" stroke="#334155" stroke-width="1"/>
          <rect x="0" y="18" width="${(capPercent / 100) * 210}" height="12" rx="5" fill="url(#capBarGrad)"/>
        </g>

        <!-- Physical Drive Shelves -->
        ${shelfSvgBlocks}

        <!-- Controller Module A -->
        <g class="interactive-elem" data-type="node" data-node="${nodeA.name}" transform="translate(60, ${ctrlAY})" style="cursor: pointer;">
          <rect x="0" y="0" width="520" height="58" rx="5" fill="#0f172a" stroke="${isHealthyA ? "#1e293b" : "#ef4444"}" stroke-width="1.5"/>
          <rect x="6" y="6" width="24" height="46" rx="3" fill="#1e293b"/>
          <text x="18" y="34" fill="#38bdf8" font-size="12" font-weight="bold" font-family="sans-serif" text-anchor="middle">A</text>
          
          <text x="38" y="20" fill="#f1f5f9" font-size="11" font-weight="bold" font-family="sans-serif">Controller A: ${nodeA.name} (${nodeA.model})</text>
          <text x="38" y="36" fill="#94a3b8" font-size="9" font-family="sans-serif">FW: ${nodeA.firmware_version || discovery.version} | CPU: ${cpuA}% | MEM: ${nodeA.memory_used_percent || 42}%</text>
          <circle cx="130" cy="16" r="3.5" fill="${isHealthyA ? TELEMETRY_COLORS.ledGreen : TELEMETRY_COLORS.ledRed}" class="led-blink"/>
          
          <!-- Thermal Heat Load Bar -->
          <rect x="350" y="15" width="155" height="10" rx="4" fill="#1e293b"/>
          <rect x="350" y="15" width="${(cpuA / 100) * 155}" height="10" rx="4" fill="url(#heatGradA)"/>
          <text x="350" y="38" fill="#64748b" font-size="8" font-family="sans-serif">CPU HEAT LOAD (${cpuA}%)</text>
        </g>

        <!-- Controller Module B -->
        <g class="interactive-elem" data-type="node" data-node="${nodeB.name}" transform="translate(60, ${ctrlBY})" style="cursor: pointer;">
          <rect x="0" y="0" width="520" height="58" rx="5" fill="#0f172a" stroke="${isHealthyB ? "#1e293b" : "#ef4444"}" stroke-width="1.5"/>
          <rect x="6" y="6" width="24" height="46" rx="3" fill="#1e293b"/>
          <text x="18" y="34" fill="#38bdf8" font-size="12" font-weight="bold" font-family="sans-serif" text-anchor="middle">B</text>
          
          <text x="38" y="20" fill="#f1f5f9" font-size="11" font-weight="bold" font-family="sans-serif">Controller B: ${nodeB.name} (${nodeB.model})</text>
          <text x="38" y="36" fill="#94a3b8" font-size="9" font-family="sans-serif">FW: ${nodeB.firmware_version || discovery.version} | CPU: ${cpuB}% | MEM: ${nodeB.memory_used_percent || 40}%</text>
          <circle cx="130" cy="16" r="3.5" fill="${isHealthyB ? TELEMETRY_COLORS.ledGreen : TELEMETRY_COLORS.ledRed}" class="led-blink"/>
          
          <!-- Thermal Heat Load Bar -->
          <rect x="350" y="15" width="155" height="10" rx="4" fill="#1e293b"/>
          <rect x="350" y="15" width="${(cpuB / 100) * 155}" height="10" rx="4" fill="url(#heatGradB)"/>
          <text x="350" y="38" fill="#64748b" font-size="8" font-family="sans-serif">CPU HEAT LOAD (${cpuB}%)</text>
        </g>

        <!-- Ethernet & FC Port Matrix -->
        ${portsSvg}

        <!-- Status Footer -->
        <g transform="translate(60, ${totalSvgHeight - 25})">
          <text x="10" y="12" fill="#64748b" font-size="9" font-family="monospace">IOPS: ${TelemetryEngine.formatMetric(discovery.total_iops)}</text>
          <text x="140" y="12" fill="#64748b" font-size="9" font-family="monospace">LATENCY: ${discovery.avg_latency_ms} ms</text>
          <text x="270" y="12" fill="#64748b" font-size="9" font-family="monospace">THROUGHPUT: ${TelemetryEngine.formatThroughput(discovery.total_throughput_bps)}</text>
          <text x="440" y="12" fill="#38bdf8" font-size="9" font-family="monospace">STATUS: OPERATIONAL</text>
        </g>
      </svg>
    `;
  }
}
