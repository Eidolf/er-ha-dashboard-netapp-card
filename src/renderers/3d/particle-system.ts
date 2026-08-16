import * as THREE from "three";
import { NetAppClusterDiscovery } from "../../types";
import { TELEMETRY_COLORS } from "../../constants";
import { TelemetryEngine } from "../../services/telemetry-engine";

export class ParticleStreamSystem {
  private particlesGroup: THREE.Group;
  private particleStreams: {
    points: THREE.Points;
    geometry: THREE.BufferGeometry;
    positions: Float32Array;
    speeds: Float32Array;
    type: string;
  }[] = [];

  constructor(parent: THREE.Group) {
    this.particlesGroup = new THREE.Group();
    parent.add(this.particlesGroup);
  }

  public init(discovery: NetAppClusterDiscovery, streamType = "mixed", densityMultiplier = 1.0) {
    // Clear old streams
    this.destroy();

    const streams = [
      { name: "read", color: TELEMETRY_COLORS.read, count: 80, startZ: -4, endZ: 4, y: 0.8 },
      { name: "write", color: TELEMETRY_COLORS.write, count: 60, startZ: 4, endZ: -4, y: 0.4 },
      { name: "nfs", color: TELEMETRY_COLORS.nfs, count: 50, startZ: -3.5, endZ: 3.5, y: -0.2 },
      { name: "smb", color: TELEMETRY_COLORS.smb, count: 40, startZ: -3.5, endZ: 3.5, y: -0.6 },
      { name: "snapmirror", color: TELEMETRY_COLORS.snapmirror, count: 30, startZ: 4, endZ: -4, y: -1.0 },
    ];

    streams.forEach((s) => {
      const adjustedCount = Math.round(s.count * densityMultiplier);
      const geometry = new THREE.BufferGeometry();
      const positions = new Float32Array(adjustedCount * 3);
      const speeds = new Float32Array(adjustedCount);

      for (let i = 0; i < adjustedCount; i++) {
        positions[i * 3 + 0] = (Math.random() - 0.5) * 3.5; // X
        positions[i * 3 + 1] = s.y + (Math.random() - 0.5) * 0.3; // Y
        positions[i * 3 + 2] = THREE.MathUtils.lerp(s.startZ, s.endZ, Math.random()); // Z
        speeds[i] = 0.02 + Math.random() * 0.04;
      }

      geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));

      // Circular glowing particle texture
      const canvas = document.createElement("canvas");
      canvas.width = 32;
      canvas.height = 32;
      const ctx = canvas.getContext("2d")!;
      const grad = ctx.createRadialGradient(16, 16, 0, 16, 16, 16);
      grad.addColorStop(0, "#ffffff");
      grad.addColorStop(0.4, s.color);
      grad.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 32, 32);

      const texture = new THREE.CanvasTexture(canvas);

      const material = new THREE.PointsMaterial({
        size: 0.18,
        map: texture,
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        opacity: 0.85,
      });

      const points = new THREE.Points(geometry, material);
      this.particlesGroup.add(points);

      this.particleStreams.push({
        points,
        geometry,
        positions,
        speeds,
        type: s.name,
      });
    });
  }

  public update(speedMultiplier = 1.0) {
    this.particleStreams.forEach((stream) => {
      const pos = stream.positions;
      const len = stream.speeds.length;
      const isReverse = stream.type === "write" || stream.type === "snapmirror";

      for (let i = 0; i < len; i++) {
        if (!isReverse) {
          pos[i * 3 + 2] += stream.speeds[i] * speedMultiplier;
          if (pos[i * 3 + 2] > 4.5) {
            pos[i * 3 + 2] = -4.5;
          }
        } else {
          pos[i * 3 + 2] -= stream.speeds[i] * speedMultiplier;
          if (pos[i * 3 + 2] < -4.5) {
            pos[i * 3 + 2] = 4.5;
          }
        }
      }
      stream.geometry.attributes.position.needsUpdate = true;
    });
  }

  public destroy() {
    this.particleStreams.forEach((s) => {
      this.particlesGroup.remove(s.points);
      s.geometry.dispose();
      (s.points.material as THREE.Material).dispose();
    });
    this.particleStreams = [];
  }
}
