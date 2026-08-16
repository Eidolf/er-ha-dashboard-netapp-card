import * as THREE from "three";
import { NetAppClusterDiscovery, NetAppOntapCardConfig } from "../../types";
import { RackAndChassisModel } from "./rack-model";
import { ParticleStreamSystem } from "./particle-system";

export class SceneManager {
  private container: HTMLElement;
  private renderer!: THREE.WebGLRenderer;
  private scene!: THREE.Scene;
  private camera!: THREE.PerspectiveCamera;
  private rackModel!: RackAndChassisModel;
  private particleSystem!: ParticleStreamSystem;
  private animFrameId: number | null = null;
  private isInteracting = false;
  private mouseX = 0;
  private mouseY = 0;
  private targetRotationY = 0.35;
  private targetRotationX = 0.15;
  private config!: NetAppOntapCardConfig;
  private discovery!: NetAppClusterDiscovery;
  private isThrottled = false;

  constructor(container: HTMLElement) {
    this.container = container;
  }

  public init(config: NetAppOntapCardConfig, discovery: NetAppClusterDiscovery) {
    this.config = config;
    this.discovery = discovery;

    const width = this.container.clientWidth || 500;
    const height = this.container.clientHeight || 380;

    // 1. Scene Setup
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x060911);

    // 2. Camera Setup
    this.camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    this.applyCameraPreset(config.camera_preset || "isometric");

    // 3. Renderer Setup with antialiasing and high pixel ratio
    this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    this.renderer.setSize(width, height);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    // Clear previous canvas
    this.container.innerHTML = "";
    this.renderer.domElement.className = "viewport-canvas";
    this.container.appendChild(this.renderer.domElement);

    // 4. Studio Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    this.scene.add(ambientLight);

    const dirLight1 = new THREE.DirectionalLight(0x38bdf8, 1.4);
    dirLight1.position.set(5, 8, 5);
    this.scene.add(dirLight1);

    const dirLight2 = new THREE.DirectionalLight(0x0284c7, 0.8);
    dirLight2.position.set(-5, -2, -5);
    this.scene.add(dirLight2);

    const pointLight = new THREE.PointLight(0x38bdf8, 2, 10);
    pointLight.position.set(0, 0, 3);
    this.scene.add(pointLight);

    // 5. Build 3D Models
    const modelGroup = new THREE.Group();
    this.rackModel = new RackAndChassisModel();
    this.rackModel.build(discovery);
    modelGroup.add(this.rackModel.group);
    this.scene.add(modelGroup);

    // 6. Init Live Telemetry Streams
    if (config.enable_particles !== false) {
      this.particleSystem = new ParticleStreamSystem(this.scene);
      this.particleSystem.init(discovery, config.particle_stream_type, config.particle_density);
    }

    // 7. Event listeners for interactive orbit
    this.setupInteractivity();

    // 8. Start Rendering Loop
    this.animate(0);
  }

  private applyCameraPreset(preset: string) {
    switch (preset) {
      case "front":
        this.camera.position.set(0, 0, 8);
        this.targetRotationY = 0;
        this.targetRotationX = 0;
        break;
      case "top":
        this.camera.position.set(0, 7, 5);
        this.targetRotationY = 0;
        this.targetRotationX = 0.8;
        break;
      case "isometric":
      default:
        this.camera.position.set(0, 0.5, 7.8);
        this.targetRotationY = 0.35;
        this.targetRotationX = 0.15;
        break;
    }
    this.camera.lookAt(0, 0, 0);
  }

  private setupInteractivity() {
    let startX = 0;
    let startY = 0;

    const onPointerDown = (e: PointerEvent) => {
      this.isInteracting = true;
      startX = e.clientX;
      startY = e.clientY;
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!this.isInteracting) return;
      const deltaX = (e.clientX - startX) * 0.005;
      const deltaY = (e.clientY - startY) * 0.005;
      this.targetRotationY += deltaX;
      this.targetRotationX = Math.max(-0.6, Math.min(0.8, this.targetRotationX + deltaY));
      startX = e.clientX;
      startY = e.clientY;
    };

    const onPointerUp = () => {
      this.isInteracting = false;
    };

    this.renderer.domElement.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
  }

  public updateData(discovery: NetAppClusterDiscovery) {
    this.discovery = discovery;
    if (this.particleSystem && this.config.enable_particles !== false) {
      this.particleSystem.init(discovery, this.config.particle_stream_type, this.config.particle_density);
    }
  }

  private animate = (timestamp: number) => {
    this.animFrameId = requestAnimationFrame(this.animate);

    const time = timestamp * 0.001;
    const speed = this.config.animation_speed || 1.0;

    // Smooth rotational damping
    if (this.rackModel) {
      this.rackModel.group.rotation.y += (this.targetRotationY - this.rackModel.group.rotation.y) * 0.08;
      this.rackModel.group.rotation.x += (this.targetRotationX - this.rackModel.group.rotation.x) * 0.08;
      this.rackModel.update(time, speed);
    }

    if (this.particleSystem && this.config.enable_particles !== false) {
      this.particleSystem.update(speed);
    }

    this.renderer.render(this.scene, this.camera);
  };

  public resize() {
    if (!this.container || !this.renderer || !this.camera) return;
    const width = this.container.clientWidth || 500;
    const height = this.container.clientHeight || 380;
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(width, height);
  }

  public destroy() {
    if (this.animFrameId) {
      cancelAnimationFrame(this.animFrameId);
    }
    if (this.particleSystem) {
      this.particleSystem.destroy();
    }
    if (this.renderer) {
      this.renderer.dispose();
    }
  }
}
