import * as THREE from "three";
import { NetAppClusterDiscovery } from "../../types";
import { TELEMETRY_COLORS } from "../../constants";

export class RackAndChassisModel {
  public group: THREE.Group;
  public interactiveObjects: THREE.Object3D[] = [];
  private diskLeds: THREE.Mesh[] = [];
  private portLeds: THREE.Mesh[] = [];
  private controllerMeshes: THREE.Mesh[] = [];

  constructor() {
    this.group = new THREE.Group();
  }

  public build(discovery: NetAppClusterDiscovery, rackBrightness = 1.0) {
    this.interactiveObjects = [];
    this.diskLeds = [];
    this.portLeds = [];
    this.controllerMeshes = [];

    // 1. High-Visibility Server Rack Outer Frame & Posts
    const baseColor = new THREE.Color(0x2d3e58).multiplyScalar(rackBrightness);
    const rackMaterial = new THREE.MeshStandardMaterial({
      color: baseColor,
      metalness: 0.65,
      roughness: 0.35,
    });

    const railMaterial = new THREE.MeshStandardMaterial({
      color: new THREE.Color(0x526074).multiplyScalar(rackBrightness),
      metalness: 0.8,
      roughness: 0.25,
    });

    // 4 Corner Posts (42U Server Rack)
    const postGeo = new THREE.BoxGeometry(0.14, 7.6, 0.14);
    const postPositions = [
      [-2.1, 0, -1.3],
      [2.1, 0, -1.3],
      [-2.1, 0, 1.3],
      [2.1, 0, 1.3],
    ];

    postPositions.forEach((pos) => {
      const post = new THREE.Mesh(postGeo, railMaterial);
      post.position.set(pos[0], pos[1], pos[2]);
      this.group.add(post);
    });

    // Top & Bottom Plates
    const plateGeo = new THREE.BoxGeometry(4.4, 0.16, 2.75);
    const topPlate = new THREE.Mesh(plateGeo, rackMaterial);
    topPlate.position.set(0, 3.8, 0);
    const basePlate = new THREE.Mesh(plateGeo, rackMaterial);
    basePlate.position.set(0, -3.8, 0);
    this.group.add(topPlate);
    this.group.add(basePlate);

    const nodeA = discovery.nodes[0] || { name: "Node-A", state: "healthy" };
    const nodeB = discovery.nodes[1] || { name: "Node-B", state: "healthy" };

    // 2. PRIMARY 4U ENCLOSURE: 3.5" FSAS Disks (Top Half) + Controllers A & B (Bottom Half)
    const primaryY = 1.3;
    const primaryHeight = 2.4; // 4U

    const primaryEnclosureGeo = new THREE.BoxGeometry(3.9, primaryHeight, 2.3);
    const primaryEnclosureMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(0x182438).multiplyScalar(rackBrightness),
      metalness: 0.65,
      roughness: 0.35,
    });
    const primaryEnclosure = new THREE.Mesh(primaryEnclosureGeo, primaryEnclosureMat);
    primaryEnclosure.position.set(0, primaryY, 0);
    (primaryEnclosure as any).userData = { type: "shelf", shelf_id: 0 };
    this.group.add(primaryEnclosure);
    this.interactiveObjects.push(primaryEnclosure);

    // Primary Front Bezel Trim
    const primaryBezelGeo = new THREE.BoxGeometry(4.0, primaryHeight + 0.05, 0.08);
    const primaryBezelMat = new THREE.MeshStandardMaterial({
      color: 0x334155,
      metalness: 0.7,
      roughness: 0.3,
    });
    const primaryBezel = new THREE.Mesh(primaryBezelGeo, primaryBezelMat);
    primaryBezel.position.set(0, primaryY, 1.18);
    this.group.add(primaryBezel);

    // Shelf 0: 24x 3.5" FSAS Drive Bays in Upper Section of Primary Chassis
    const shelf0 = discovery.shelves[0] || { id: 0, disks: [] };
    const drive35Geo = new THREE.BoxGeometry(0.25, 0.44, 0.06);
    const driveMat = new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      metalness: 0.5,
      roughness: 0.5,
    });
    const ledGeo = new THREE.BoxGeometry(0.04, 0.04, 0.02);

    for (let row = 0; row < 2; row++) {
      for (let col = 0; col < 12; col++) {
        const bayIndex = row * 12 + col;
        const dx = -1.65 + col * 0.3;
        const dy = primaryY + 0.82 - row * 0.5;

        const diskObj = shelf0.disks[bayIndex];
        const isBroken = diskObj?.state === "broken";
        const isSpare = diskObj?.state === "spare";

        const drive = new THREE.Mesh(drive35Geo, driveMat);
        drive.position.set(dx, dy, 1.22);
        (drive as any).userData = { type: "disk", shelf_id: 0, bay: bayIndex, disk: diskObj };
        this.group.add(drive);
        this.interactiveObjects.push(drive);

        const ledMat = new THREE.MeshBasicMaterial({
          color: isBroken ? 0xef4444 : (isSpare ? 0xf59e0b : 0x10b981),
        });
        const led = new THREE.Mesh(ledGeo, ledMat);
        led.position.set(dx - 0.08, dy + 0.16, 1.25);
        this.group.add(led);
        this.diskLeds.push(led);
      }
    }

    // Controllers A & B in Lower Section of Primary Chassis (Front Modules)
    const ctrlHeight = 0.85;
    const ctrlY = primaryY - 0.65;

    const cGeo = new THREE.BoxGeometry(1.85, ctrlHeight, 0.08);
    const cMatA = new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      metalness: 0.6,
      emissive: nodeA.state === "healthy" ? 0x0284c7 : 0xef4444,
      emissiveIntensity: 0.25,
    });
    const cMatB = new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      metalness: 0.6,
      emissive: nodeB.state === "healthy" ? 0x0284c7 : 0xef4444,
      emissiveIntensity: 0.25,
    });

    const cMeshA = new THREE.Mesh(cGeo, cMatA);
    cMeshA.position.set(-0.95, ctrlY, 1.22);
    (cMeshA as any).userData = { type: "node", node: nodeA, index: 0 };
    this.group.add(cMeshA);
    this.interactiveObjects.push(cMeshA);
    this.controllerMeshes.push(cMeshA);

    const cMeshB = new THREE.Mesh(cGeo, cMatB);
    cMeshB.position.set(0.95, ctrlY, 1.22);
    (cMeshB as any).userData = { type: "node", node: nodeB, index: 1 };
    this.group.add(cMeshB);
    this.interactiveObjects.push(cMeshB);
    this.controllerMeshes.push(cMeshB);

    // 3. EXPANSION 2U ENCLOSURE: 2.5" SAS Disks in DS224C Shelf (Below Primary Chassis)
    const shelf1 = discovery.shelves[1] || { id: 1, disks: [] };
    const expY = -1.4;
    const expHeight = 1.2; // 2U

    const expEnclosureGeo = new THREE.BoxGeometry(3.9, expHeight, 2.3);
    const expEnclosureMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(0x182438).multiplyScalar(rackBrightness),
      metalness: 0.65,
      roughness: 0.35,
    });
    const expEnclosure = new THREE.Mesh(expEnclosureGeo, expEnclosureMat);
    expEnclosure.position.set(0, expY, 0);
    (expEnclosure as any).userData = { type: "shelf", shelf_id: 1 };
    this.group.add(expEnclosure);
    this.interactiveObjects.push(expEnclosure);

    const expBezelGeo = new THREE.BoxGeometry(4.0, expHeight + 0.05, 0.08);
    const expBezel = new THREE.Mesh(expBezelGeo, primaryBezelMat);
    expBezel.position.set(0, expY, 1.18);
    this.group.add(expBezel);

    // Shelf 1: 24x 2.5" Small Form Factor SAS Drives
    const drive25Geo = new THREE.BoxGeometry(0.24, 0.34, 0.06);

    for (let row = 0; row < 2; row++) {
      for (let col = 0; col < 12; col++) {
        const bayIndex = row * 12 + col;
        const dx = -1.65 + col * 0.3;
        const dy = expY + 0.28 - row * 0.42;

        const diskObj = shelf1.disks[bayIndex];
        const isBroken = diskObj?.state === "broken";
        const isSpare = diskObj?.state === "spare";

        const drive = new THREE.Mesh(drive25Geo, driveMat);
        drive.position.set(dx, dy, 1.22);
        (drive as any).userData = { type: "disk", shelf_id: 1, bay: bayIndex, disk: diskObj };
        this.group.add(drive);
        this.interactiveObjects.push(drive);

        const ledMat = new THREE.MeshBasicMaterial({
          color: isBroken ? 0xef4444 : (isSpare ? 0xf59e0b : 0x10b981),
        });
        const led = new THREE.Mesh(ledGeo, ledMat);
        led.position.set(dx - 0.08, dy + 0.12, 1.25);
        this.group.add(led);
        this.diskLeds.push(led);
      }
    }

    // 4. REAR FACE: High-Density Ethernet (iSCSI/NAS) & Fibre Channel Ports
    const rearBezelGeo = new THREE.BoxGeometry(3.9, primaryHeight, 0.08);
    const rearBezelMat = new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      metalness: 0.8,
      roughness: 0.3,
    });
    const rearBezel = new THREE.Mesh(rearBezelGeo, rearBezelMat);
    rearBezel.position.set(0, primaryY, -1.18);
    this.group.add(rearBezel);

    // Ports Setup on Controller Rear
    const portGeo = new THREE.BoxGeometry(0.22, 0.14, 0.06);
    const ethPortMat = new THREE.MeshStandardMaterial({ color: 0x0284c7, metalness: 0.85 }); // Cyan for Ethernet
    const fcPortMat = new THREE.MeshStandardMaterial({ color: 0x8b5cf6, metalness: 0.85 });  // Purple for FC
    const portLedGeo = new THREE.BoxGeometry(0.035, 0.035, 0.02);

    const portList = discovery.ports.length > 0 ? discovery.ports : [
      { name: "e0a", type: "ethernet", state: "up", speed_gbps: 25 },
      { name: "e0b", type: "ethernet", state: "up", speed_gbps: 25 },
      { name: "e0c", type: "ethernet", state: "up", speed_gbps: 25 },
      { name: "e0d", type: "ethernet", state: "up", speed_gbps: 25 },
      { name: "e0M", type: "ethernet", state: "up", speed_gbps: 1 },
      { name: "0a", type: "fc", state: "up", speed_gbps: 32 },
      { name: "0b", type: "fc", state: "up", speed_gbps: 32 },
    ];

    portList.forEach((port, pIdx) => {
      const isFc = port.type === "fc";
      const isUp = port.state === "up";
      const pMat = isFc ? fcPortMat : ethPortMat;

      // Controller A Ports (Rear Left)
      const pxA = -1.6 + (pIdx % 4) * 0.38;
      const pyA = ctrlY + 0.25 - Math.floor(pIdx / 4) * 0.38;

      const pMeshA = new THREE.Mesh(portGeo, pMat);
      pMeshA.position.set(pxA, pyA, -1.22);
      (pMeshA as any).userData = { type: "port", port, node: nodeA };
      this.group.add(pMeshA);
      this.interactiveObjects.push(pMeshA);

      const pLedA = new THREE.Mesh(portLedGeo, new THREE.MeshBasicMaterial({ color: isUp ? 0x22c55e : 0xef4444 }));
      pLedA.position.set(pxA, pyA + 0.09, -1.24);
      this.group.add(pLedA);
      this.portLeds.push(pLedA);

      // Controller B Ports (Rear Right)
      const pxB = 0.35 + (pIdx % 4) * 0.38;
      const pyB = ctrlY + 0.25 - Math.floor(pIdx / 4) * 0.38;

      const pMeshB = new THREE.Mesh(portGeo, pMat);
      pMeshB.position.set(pxB, pyB, -1.22);
      (pMeshB as any).userData = { type: "port", port, node: nodeB };
      this.group.add(pMeshB);
      this.interactiveObjects.push(pMeshB);

      const pLedB = new THREE.Mesh(portLedGeo, new THREE.MeshBasicMaterial({ color: isUp ? 0x22c55e : 0xef4444 }));
      pLedB.position.set(pxB, pyB + 0.09, -1.24);
      this.group.add(pLedB);
      this.portLeds.push(pLedB);
    });
  }

  public update(time: number, speedMultiplier = 1.0) {
    // Disk LEDs blinking
    this.diskLeds.forEach((led, idx) => {
      if (idx % 2 === 0) {
        const pulse = Math.sin(time * 5 * speedMultiplier + idx) * 0.5 + 0.5;
        (led.material as THREE.MeshBasicMaterial).opacity = 0.3 + pulse * 0.7;
      }
    });

    // Port LEDs fast blinking for network throughput activity
    this.portLeds.forEach((led, idx) => {
      const pulse = Math.sin(time * 12 * speedMultiplier + idx) > 0 ? 1.0 : 0.3;
      (led.material as THREE.MeshBasicMaterial).opacity = pulse;
    });

    // Controller breathing pulse
    this.controllerMeshes.forEach((mesh, idx) => {
      const pulse = Math.sin(time * 2 * speedMultiplier + idx) * 0.1 + 0.25;
      (mesh.material as THREE.MeshStandardMaterial).emissiveIntensity = pulse;
    });
  }
}
