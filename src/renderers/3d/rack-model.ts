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

    // 1. High-Visibility Rack Outer Frame & Posts (Lighter Brushed Steel / Dark Anthracite)
    const baseColor = new THREE.Color(0x273549).multiplyScalar(rackBrightness);
    const rackMaterial = new THREE.MeshStandardMaterial({
      color: baseColor,
      metalness: 0.65,
      roughness: 0.35,
    });

    const railMaterial = new THREE.MeshStandardMaterial({
      color: new THREE.Color(0x4b5563).multiplyScalar(rackBrightness),
      metalness: 0.8,
      roughness: 0.25,
    });

    // 4 Corner Posts
    const postGeo = new THREE.BoxGeometry(0.14, 7.2, 0.14);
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

    // Top & Bottom Panels
    const plateGeo = new THREE.BoxGeometry(4.4, 0.16, 2.75);
    const topPlate = new THREE.Mesh(plateGeo, rackMaterial);
    topPlate.position.set(0, 3.6, 0);
    const basePlate = new THREE.Mesh(plateGeo, rackMaterial);
    basePlate.position.set(0, -3.6, 0);
    this.group.add(topPlate);
    this.group.add(basePlate);

    // Dynamic Shelves (Shelf 0, Shelf 1, etc.)
    const shelves = discovery.shelves.length > 0 ? discovery.shelves : [
      { id: 0, name: "Shelf 0", model: "DS460C", height_u: 4, form_factor: '3.5"' as const, disk_count: 24, disks: [], is_internal: true },
      { id: 1, name: "Shelf 1", model: "DS460C (Expansion)", height_u: 4, form_factor: '3.5"' as const, disk_count: 24, disks: [], is_internal: false },
    ];

    let currentY = 2.0;

    shelves.forEach((shelf) => {
      const is35 = shelf.form_factor === '3.5"';
      const shelfHeight = is35 ? 1.6 : 1.1;

      // Shelf Enclosure Box
      const shelfGeo = new THREE.BoxGeometry(3.9, shelfHeight, 2.3);
      const shelfMat = new THREE.MeshStandardMaterial({
        color: new THREE.Color(0x182234).multiplyScalar(rackBrightness),
        metalness: 0.6,
        roughness: 0.4,
      });
      const shelfMesh = new THREE.Mesh(shelfGeo, shelfMat);
      shelfMesh.position.set(0, currentY, 0);
      (shelfMesh as any).userData = { type: "shelf", shelf_id: shelf.id };
      this.group.add(shelfMesh);
      this.interactiveObjects.push(shelfMesh);

      // Bezel Frame
      const bezelGeo = new THREE.BoxGeometry(4.0, shelfHeight + 0.05, 0.08);
      const bezelMat = new THREE.MeshStandardMaterial({
        color: 0x334155,
        metalness: 0.7,
        roughness: 0.3,
      });
      const bezel = new THREE.Mesh(bezelGeo, bezelMat);
      bezel.position.set(0, currentY, 1.18);
      this.group.add(bezel);

      // FRONT FACE: 24 Physical Drive Bays (2 rows of 12)
      const driveGeo = new THREE.BoxGeometry(0.25, is35 ? 0.45 : 0.32, 0.06);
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
          const dy = currentY + (is35 ? 0.35 : 0.22) - row * (is35 ? 0.52 : 0.36);

          const diskObj = shelf.disks[bayIndex];
          const isBroken = diskObj?.state === "broken";
          const isSpare = diskObj?.state === "spare";

          const drive = new THREE.Mesh(driveGeo, driveMat);
          drive.position.set(dx, dy, 1.22);
          (drive as any).userData = { type: "disk", shelf_id: shelf.id, bay: bayIndex, disk: diskObj };
          this.group.add(drive);
          this.interactiveObjects.push(drive);

          const ledMat = new THREE.MeshBasicMaterial({
            color: isBroken ? 0xef4444 : (isSpare ? 0xf59e0b : 0x10b981),
          });
          const led = new THREE.Mesh(ledGeo, ledMat);
          led.position.set(dx - 0.08, dy + (is35 ? 0.16 : 0.1), 1.25);
          this.group.add(led);
          this.diskLeds.push(led);
        }
      }

      currentY -= shelfHeight + 0.3;
    });

    // CONTROLLER MODULES A & B (Positioned at bottom of rack)
    const ctrlHeight = 1.2;
    const ctrlY = currentY - 0.2;

    const ctrlEnclosureGeo = new THREE.BoxGeometry(3.9, ctrlHeight, 2.3);
    const ctrlEnclosureMat = new THREE.MeshStandardMaterial({
      color: 0x182234,
      metalness: 0.7,
      roughness: 0.3,
    });
    const ctrlEnclosure = new THREE.Mesh(ctrlEnclosureGeo, ctrlEnclosureMat);
    ctrlEnclosure.position.set(0, ctrlY, 0);
    this.group.add(ctrlEnclosure);

    // Front: Dual Hot-Swappable Controllers
    const nodeA = discovery.nodes[0] || { name: "Node-A", state: "healthy" };
    const nodeB = discovery.nodes[1] || { name: "Node-B", state: "healthy" };

    const cGeo = new THREE.BoxGeometry(1.85, 0.95, 0.08);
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
    cMeshA.position.set(-0.95, ctrlY, 1.2);
    (cMeshA as any).userData = { type: "node", node: nodeA, index: 0 };
    this.group.add(cMeshA);
    this.interactiveObjects.push(cMeshA);
    this.controllerMeshes.push(cMeshA);

    const cMeshB = new THREE.Mesh(cGeo, cMatB);
    cMeshB.position.set(0.95, ctrlY, 1.2);
    (cMeshB as any).userData = { type: "node", node: nodeB, index: 1 };
    this.group.add(cMeshB);
    this.interactiveObjects.push(cMeshB);
    this.controllerMeshes.push(cMeshB);

    // REAR FACE: High-Density Network Interface Cards (Ethernet & FC Ports)
    const rearBezelGeo = new THREE.BoxGeometry(3.9, ctrlHeight, 0.08);
    const rearBezelMat = new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      metalness: 0.8,
      roughness: 0.3,
    });
    const rearBezel = new THREE.Mesh(rearBezelGeo, rearBezelMat);
    rearBezel.position.set(0, ctrlY, -1.18);
    this.group.add(rearBezel);

    // Add 8 Network/FC Ports per controller on the back
    const portGeo = new THREE.BoxGeometry(0.18, 0.12, 0.06);
    const portMat = new THREE.MeshStandardMaterial({ color: 0x0284c7, metalness: 0.9 });
    const portLedGeo = new THREE.BoxGeometry(0.03, 0.03, 0.02);

    const portList = discovery.ports.length > 0 ? discovery.ports : [
      { name: "e0a", type: "ethernet", state: "up" },
      { name: "e0b", type: "ethernet", state: "up" },
      { name: "e0c", type: "ethernet", state: "up" },
      { name: "e0d", type: "ethernet", state: "up" },
      { name: "0a", type: "fc", state: "up" },
      { name: "0b", type: "fc", state: "up" },
    ];

    portList.forEach((port, pIdx) => {
      // Controller A Ports (Rear Left)
      const pxA = -1.6 + (pIdx % 4) * 0.35;
      const pyA = ctrlY + 0.2 - Math.floor(pIdx / 4) * 0.35;

      const pMeshA = new THREE.Mesh(portGeo, portMat);
      pMeshA.position.set(pxA, pyA, -1.22);
      (pMeshA as any).userData = { type: "port", port, node: nodeA };
      this.group.add(pMeshA);
      this.interactiveObjects.push(pMeshA);

      const pLedA = new THREE.Mesh(portLedGeo, new THREE.MeshBasicMaterial({ color: port.state === "up" ? 0x22c55e : 0xef4444 }));
      pLedA.position.set(pxA, pyA + 0.08, -1.24);
      this.group.add(pLedA);
      this.portLeds.push(pLedA);

      // Controller B Ports (Rear Right)
      const pxB = 0.4 + (pIdx % 4) * 0.35;
      const pyB = ctrlY + 0.2 - Math.floor(pIdx / 4) * 0.35;

      const pMeshB = new THREE.Mesh(portGeo, portMat);
      pMeshB.position.set(pxB, pyB, -1.22);
      (pMeshB as any).userData = { type: "port", port, node: nodeB };
      this.group.add(pMeshB);
      this.interactiveObjects.push(pMeshB);

      const pLedB = new THREE.Mesh(portLedGeo, new THREE.MeshBasicMaterial({ color: port.state === "up" ? 0x22c55e : 0xef4444 }));
      pLedB.position.set(pxB, pyB + 0.08, -1.24);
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
