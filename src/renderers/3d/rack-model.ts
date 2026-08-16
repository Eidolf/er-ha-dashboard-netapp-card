import * as THREE from "three";
import { NetAppClusterDiscovery } from "../../types";
import { TELEMETRY_COLORS } from "../../constants";

export class RackAndChassisModel {
  public group: THREE.Group;
  private diskLeds: THREE.Mesh[] = [];
  private controllerMeshes: THREE.Mesh[] = [];
  private capacityFillMesh!: THREE.Mesh;

  constructor() {
    this.group = new THREE.Group();
  }

  public build(discovery: NetAppClusterDiscovery) {
    // 1. Server Rack Outer Frame (19-inch 42U stylized rack)
    const rackMaterial = new THREE.MeshStandardMaterial({
      color: 0x111827,
      metalness: 0.85,
      roughness: 0.35,
    });

    const railMaterial = new THREE.MeshStandardMaterial({
      color: 0x374151,
      metalness: 0.9,
      roughness: 0.2,
    });

    // Rack Posts (4 corners)
    const postGeo = new THREE.BoxGeometry(0.12, 6.0, 0.12);
    const postPositions = [
      [-2.1, 0, -1.2],
      [2.1, 0, -1.2],
      [-2.1, 0, 1.2],
      [2.1, 0, 1.2],
    ];

    postPositions.forEach((pos) => {
      const post = new THREE.Mesh(postGeo, railMaterial);
      post.position.set(pos[0], pos[1], pos[2]);
      this.group.add(post);
    });

    // Rack Base & Top Plates
    const plateGeo = new THREE.BoxGeometry(4.35, 0.15, 2.55);
    const topPlate = new THREE.Mesh(plateGeo, rackMaterial);
    topPlate.position.set(0, 3.0, 0);
    const basePlate = new THREE.Mesh(plateGeo, rackMaterial);
    basePlate.position.set(0, -3.0, 0);
    this.group.add(topPlate);
    this.group.add(basePlate);

    // 2. NetApp AFF A400 Main Chassis (4U)
    const chassisGeo = new THREE.BoxGeometry(3.9, 1.8, 2.2);
    const chassisMat = new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      metalness: 0.7,
      roughness: 0.3,
    });
    const chassis = new THREE.Mesh(chassisGeo, chassisMat);
    chassis.position.set(0, 0.4, 0);
    this.group.add(chassis);

    // Front Bezel Trim
    const bezelGeo = new THREE.BoxGeometry(4.0, 1.9, 0.08);
    const bezelMat = new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      metalness: 0.8,
      roughness: 0.2,
    });
    const bezel = new THREE.Mesh(bezelGeo, bezelMat);
    bezel.position.set(0, 0.4, 1.14);
    this.group.add(bezel);

    // NetApp Cyan Accent Strip
    const stripGeo = new THREE.BoxGeometry(3.9, 0.06, 0.04);
    const stripMat = new THREE.MeshBasicMaterial({
      color: 0x0284c7,
    });
    const strip = new THREE.Mesh(stripGeo, stripMat);
    strip.position.set(0, 1.28, 1.18);
    this.group.add(strip);

    // 3. 24x NVMe Drive Bays with dynamic illuminated LEDs
    const driveGeo = new THREE.BoxGeometry(0.24, 0.42, 0.05);
    const driveMat = new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      metalness: 0.6,
      roughness: 0.4,
    });

    const ledGeo = new THREE.BoxGeometry(0.04, 0.04, 0.02);
    const ledMat = new THREE.MeshBasicMaterial({
      color: 0x10b981,
    });

    for (let row = 0; row < 2; row++) {
      for (let col = 0; col < 12; col++) {
        const dx = -1.65 + col * 0.3;
        const dy = 0.95 - row * 0.48;

        const drive = new THREE.Mesh(driveGeo, driveMat);
        drive.position.set(dx, dy, 1.18);
        this.group.add(drive);

        const led = new THREE.Mesh(ledGeo, ledMat.clone());
        led.position.set(dx - 0.08, dy + 0.14, 1.21);
        this.group.add(led);
        this.diskLeds.push(led);
      }
    }

    // 4. Dual Controller Modules (Controller A & Controller B at bottom of chassis)
    const ctrlGeo = new THREE.BoxGeometry(1.85, 0.45, 0.06);
    const ctrlMatA = new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      metalness: 0.5,
      roughness: 0.5,
      emissive: discovery.nodes[0]?.state === "healthy" ? 0x0284c7 : 0xef4444,
      emissiveIntensity: 0.2,
    });
    const ctrlMatB = new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      metalness: 0.5,
      roughness: 0.5,
      emissive: discovery.nodes[1]?.state === "healthy" ? 0x0284c7 : 0xef4444,
      emissiveIntensity: 0.2,
    });

    const ctrlA = new THREE.Mesh(ctrlGeo, ctrlMatA);
    ctrlA.position.set(-0.95, -0.2, 1.18);
    this.group.add(ctrlA);
    this.controllerMeshes.push(ctrlA);

    const ctrlB = new THREE.Mesh(ctrlGeo, ctrlMatB);
    ctrlB.position.set(0.95, -0.2, 1.18);
    this.group.add(ctrlB);
    this.controllerMeshes.push(ctrlB);

    // 5. Dynamic Illuminated Capacity Level Block (Rear Internal Storage Fill)
    const capGeo = new THREE.BoxGeometry(3.6, 0.8, 1.6);
    const capMat = new THREE.MeshStandardMaterial({
      color: 0x0284c7,
      transparent: true,
      opacity: 0.45,
      emissive: 0x0284c7,
      emissiveIntensity: 0.5,
    });
    this.capacityFillMesh = new THREE.Mesh(capGeo, capMat);
    this.capacityFillMesh.position.set(0, 0.5, -0.1);
    const fillScaleX = Math.max(0.05, (discovery.overall_used_percent || 65) / 100);
    this.capacityFillMesh.scale.set(fillScaleX, 1, 1);
    this.group.add(this.capacityFillMesh);

    // 6. External Expansion Drive Shelf (DS224C, 2U below main chassis)
    const shelfGeo = new THREE.BoxGeometry(3.9, 0.9, 2.0);
    const shelfMat = new THREE.MeshStandardMaterial({
      color: 0x111827,
      metalness: 0.7,
      roughness: 0.4,
    });
    const shelf = new THREE.Mesh(shelfGeo, shelfMat);
    shelf.position.set(0, -1.2, 0);
    this.group.add(shelf);
  }

  public update(time: number, speedMultiplier = 1.0) {
    // LED blinking pulse effect for active disk activity
    this.diskLeds.forEach((led, idx) => {
      if (idx % 3 === 0) {
        const pulse = Math.sin(time * 6 * speedMultiplier + idx) * 0.5 + 0.5;
        (led.material as THREE.MeshBasicMaterial).opacity = 0.3 + pulse * 0.7;
      }
    });

    // Controller breathing light pulse
    this.controllerMeshes.forEach((mesh, idx) => {
      const pulse = Math.sin(time * 2 * speedMultiplier + idx) * 0.15 + 0.25;
      (mesh.material as THREE.MeshStandardMaterial).emissiveIntensity = pulse;
    });
  }
}
