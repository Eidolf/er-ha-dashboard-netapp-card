import * as THREE from "three";
import { NetAppClusterDiscovery, NetAppOntapCardConfig } from "../../types";
import { RackAndChassisModel } from "./rack-model";

export class SceneManager {
  private container: HTMLElement;
  private renderer!: THREE.WebGLRenderer;
  private scene!: THREE.Scene;
  private camera!: THREE.PerspectiveCamera;
  private rackModel!: RackAndChassisModel;
  private animFrameId: number | null = null;
  private isInteracting = false;
  private targetRotationY = 0.35;
  private targetRotationX = 0.12;
  private config!: NetAppOntapCardConfig;
  private discovery!: NetAppClusterDiscovery;
  private raycaster = new THREE.Raycaster();
  private pointer = new THREE.Vector2();
  private onObjectClickCallback?: (data: any) => void;

  constructor(container: HTMLElement, onObjectClick?: (data: any) => void) {
    this.container = container;
    this.onObjectClickCallback = onObjectClick;
  }

  public init(config: NetAppOntapCardConfig, discovery: NetAppClusterDiscovery) {
    this.config = config;
    this.discovery = discovery;

    const width = this.container.clientWidth || 500;
    const height = this.container.clientHeight || 420;

    // 1. Scene Setup
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x0a0f1d);

    // 2. Camera Setup
    this.camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    this.applyCameraPreset(config.camera_preset || "isometric");

    // 3. Renderer Setup
    this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    this.renderer.setSize(width, height);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    this.container.innerHTML = "";
    this.renderer.domElement.className = "viewport-canvas";
    this.container.appendChild(this.renderer.domElement);

    // 4. Bright Studio Lighting for enhanced Rack contrast
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.95);
    this.scene.add(ambientLight);

    const dirLight1 = new THREE.DirectionalLight(0x93c5fd, 1.8);
    dirLight1.position.set(5, 8, 6);
    this.scene.add(dirLight1);

    const dirLight2 = new THREE.DirectionalLight(0x38bdf8, 1.2);
    dirLight2.position.set(-5, 4, -6);
    this.scene.add(dirLight2);

    const floorLight = new THREE.DirectionalLight(0x475569, 0.8);
    floorLight.position.set(0, -5, 0);
    this.scene.add(floorLight);

    // 5. Build 3D Models
    const modelGroup = new THREE.Group();
    this.rackModel = new RackAndChassisModel();
    this.rackModel.build(discovery, config.rack_brightness || 1.3);
    modelGroup.add(this.rackModel.group);
    this.scene.add(modelGroup);

    // 6. Setup Interactivity and Click Picking
    this.setupInteractivity();

    // 7. Start Animation Loop
    this.animate(0);
  }

  public setCameraPreset(preset: "default" | "isometric" | "front" | "rear" | "top") {
    this.applyCameraPreset(preset);
  }

  private applyCameraPreset(preset: string) {
    this.camera.position.set(0, 0.4, 9.0);
    this.targetRotationX = 0;

    switch (preset) {
      case "front":
        this.targetRotationY = 0;
        this.targetRotationX = 0;
        break;
      case "rear":
        this.targetRotationY = Math.PI;
        this.targetRotationX = 0;
        break;
      case "top":
        this.targetRotationY = 0;
        this.targetRotationX = 0.85;
        break;
      case "isometric":
      default:
        this.targetRotationY = 0.35;
        this.targetRotationX = 0.12;
        break;
    }
    this.camera.lookAt(0, 0, 0);
  }

  private setupInteractivity() {
    let startX = 0;
    let startY = 0;
    let clickStartX = 0;
    let clickStartY = 0;
    let dragTimeout: any = null;

    const canvas = this.renderer.domElement;

    const onPointerDown = (e: PointerEvent) => {
      startX = e.clientX;
      startY = e.clientY;
      clickStartX = e.clientX;
      clickStartY = e.clientY;

      // Only switch cursor to grabbing if held down for dragging
      dragTimeout = setTimeout(() => {
        canvas.classList.add("is-dragging");
      }, 120);

      this.isInteracting = true;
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

    const onPointerUp = (e: PointerEvent) => {
      if (dragTimeout) clearTimeout(dragTimeout);
      canvas.classList.remove("is-dragging");
      this.isInteracting = false;
      const moveDist = Math.hypot(e.clientX - clickStartX, e.clientY - clickStartY);
      // If minimal drag, treat as click event for object picking
      if (moveDist < 6) {
        this.handleClick(e);
      }
    };

    canvas.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
  }

  private handleClick(e: PointerEvent) {
    if (!this.rackModel || !this.onObjectClickCallback) return;
    const rect = this.renderer.domElement.getBoundingClientRect();
    this.pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    this.pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

    this.raycaster.setFromCamera(this.pointer, this.camera);
    const intersects = this.raycaster.intersectObjects(this.rackModel.interactiveObjects, true);

    if (intersects.length > 0) {
      const topObj = intersects[0].object;
      const userData = (topObj as any).userData;
      if (userData && userData.type) {
        this.onObjectClickCallback(userData);
      }
    }
  }

  public updateData(discovery: NetAppClusterDiscovery) {
    this.discovery = discovery;
    if (this.rackModel) {
      this.rackModel.group.clear();
      this.rackModel.build(discovery, this.config.rack_brightness || 1.3);
    }
  }

  private animate = (timestamp: number) => {
    this.animFrameId = requestAnimationFrame(this.animate);
    const time = timestamp * 0.001;
    const speed = this.config.animation_speed || 1.0;

    if (this.rackModel) {
      // Smoothly rotate the rack model towards target rotation
      this.rackModel.group.rotation.y += (this.targetRotationY - this.rackModel.group.rotation.y) * 0.08;
      this.rackModel.group.rotation.x += (this.targetRotationX - this.rackModel.group.rotation.x) * 0.08;
      this.rackModel.update(time, speed);
    }

    this.renderer.render(this.scene, this.camera);
  };

  public resize() {
    if (!this.container || !this.renderer || !this.camera) return;
    const width = this.container.clientWidth || 500;
    const height = this.container.clientHeight || 420;
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(width, height);
  }

  public destroy() {
    if (this.animFrameId) {
      cancelAnimationFrame(this.animFrameId);
    }
    if (this.renderer) {
      this.renderer.dispose();
    }
  }
}
