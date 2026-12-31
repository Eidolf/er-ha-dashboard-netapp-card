import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { HardwareInventory, inventorySignature } from "../../hardware/inventory";
import { RackLayout } from "../../hardware/rack-layout";
import { NetAppPort } from "../../types";
import { EnclosureTexts, PickInfo } from "./enclosure-model";
import { Face, RackModel, Selection } from "./rack-model";
import { createFloorTexture } from "./textures";

export type CameraPreset = "default" | "isometric" | "front" | "top";

const FLOOR_SIZE = 5;

export interface SceneData {
  inventory: HardwareInventory;
  layout: RackLayout;
  ports: NetAppPort[];
  showHealth: boolean;
  texts?: EnclosureTexts;
}

export interface SceneOptions {
  cameraPreset?: CameraPreset | string;
  onSelect?: (pick: PickInfo | null) => void;
  ariaLabel?: string;
}

interface CameraTween {
  fromPosition: THREE.Vector3;
  toPosition: THREE.Vector3;
  fromTarget: THREE.Vector3;
  toTarget: THREE.Vector3;
  start: number;
  duration: number;
}

const OVERVIEW_DIRECTIONS: Record<string, THREE.Vector3> = {
  isometric: new THREE.Vector3(0.36, 0.25, 1),
  default: new THREE.Vector3(0.36, 0.25, 1),
  front: new THREE.Vector3(0, 0.06, 1),
  top: new THREE.Vector3(0.35, 1.5, 1),
};

const CLICK_TOLERANCE_PX = 5;

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

export interface PointerClickState {
  pointerId: number;
  x: number;
  y: number;
}

export interface PointerSession {
  activePointers: Set<number>;
  click: PointerClickState | null;
}

export function createPointerSession(): PointerSession {
  return { activePointers: new Set<number>(), click: null };
}

export function pointerSessionDown(
  session: PointerSession,
  event: Pick<PointerEvent, "pointerId" | "clientX" | "clientY">,
): void {
  session.activePointers.add(event.pointerId);
  if (session.activePointers.size === 1) {
    session.click = { pointerId: event.pointerId, x: event.clientX, y: event.clientY };
  } else {
    session.click = null;
  }
}

export function pointerSessionUp(
  session: PointerSession,
  event: Pick<PointerEvent, "pointerId" | "button" | "clientX" | "clientY">,
): boolean {
  const click = session.click;
  session.activePointers.delete(event.pointerId);
  if (!click || click.pointerId !== event.pointerId) return false;
  session.click = null;
  return isPointerClickRelease(click, event);
}

export function pointerSessionCancel(session: PointerSession, pointerId: number): void {
  session.activePointers.delete(pointerId);
  if (session.click?.pointerId === pointerId) session.click = null;
}

export function pointerSessionLeave(session: PointerSession): void {
  session.activePointers.clear();
  session.click = null;
}

export function pointerMoveCancelsClick(
  start: PointerClickState | null,
  event: Pick<PointerEvent, "pointerId" | "clientX" | "clientY">,
): boolean {
  return !!start
    && start.pointerId === event.pointerId
    && Math.hypot(event.clientX - start.x, event.clientY - start.y) > CLICK_TOLERANCE_PX;
}

export function isPointerClickRelease(
  start: PointerClickState | null,
  event: Pick<PointerEvent, "pointerId" | "button" | "clientX" | "clientY">,
): boolean {
  return !!start
    && start.pointerId === event.pointerId
    && event.button === 0
    && Math.hypot(event.clientX - start.x, event.clientY - start.y) <= CLICK_TOLERANCE_PX;
}

export function sceneSignature(data: SceneData): string {
  return [
    inventorySignature(data.inventory),
    data.inventory.enclosures.map((enclosure) => `${enclosure.id}:${enclosure.diskMappingKnown}`).join(","),
    data.layout.rackUnits,
    data.layout.placements.map((placement) => `${placement.enclosureId}@${placement.bottomU}`).join(","),
    data.ports.map((port) => `${port.node_name}/${port.name}/${port.uuid}`).sort().join(","),
    data.showHealth,
    data.texts ? Object.values(data.texts).join("/") : "",
  ].join("|");
}

export class SceneManager {
  private renderer: THREE.WebGLRenderer | null = null;
  private scene: THREE.Scene | null = null;
  private camera: THREE.PerspectiveCamera | null = null;
  private controls: OrbitControls | null = null;
  private environment: THREE.Texture | null = null;
  private floor: THREE.Mesh | null = null;
  private keyLight: THREE.DirectionalLight | null = null;
  private rack: RackModel | null = null;
  private signature = "";
  private animFrameId: number | null = null;
  private listeners: AbortController | null = null;
  private tween: CameraTween | null = null;
  private selection: Selection | null = null;
  private face: Face = "front";
  private hovered: PickInfo | null = null;
  private pointerSession = createPointerSession();
  /** True once the user orbits/zooms manually; automatic re-framing on resize is then skipped. */
  private userMoved = false;
  private readonly raycaster = new THREE.Raycaster();
  private readonly pointer = new THREE.Vector2();
  private options: SceneOptions = {};

  constructor(private readonly container: HTMLElement) {}

  public init(data: SceneData, options: SceneOptions = {}): void {
    this.destroy();
    this.pointerSession = createPointerSession();
    this.options = options;
    const { width, height } = this.size();

    this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "default" });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.setSize(width, height);
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.05;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.shadowMap.autoUpdate = false;
    this.renderer.domElement.className = "viewport-canvas";
    this.container.appendChild(this.renderer.domElement);

    this.scene = new THREE.Scene();
    this.scene.background = null;
    const pmrem = new THREE.PMREMGenerator(this.renderer);
    const room = new RoomEnvironment();
    this.environment = pmrem.fromScene(room, 0.04).texture;
    room.traverse((object) => {
      const mesh = object as THREE.Mesh;
      mesh.geometry?.dispose();
      const material = mesh.material as THREE.Material | undefined;
      material?.dispose();
    });
    pmrem.dispose();
    this.scene.environment = this.environment;
    this.scene.environmentIntensity = 0.55;

    this.camera = new THREE.PerspectiveCamera(32, width / height, 0.02, 30);

    this.keyLight = new THREE.DirectionalLight(0xffffff, 1.9);
    this.keyLight.castShadow = true;
    this.keyLight.shadow.mapSize.set(2048, 2048);
    this.keyLight.shadow.radius = 4;
    this.keyLight.shadow.bias = -0.0004;
    this.keyLight.shadow.normalBias = 0.02;
    this.scene.add(this.keyLight, this.keyLight.target);
    const fill = new THREE.DirectionalLight(0xdceaff, 2.1);
    fill.position.set(1.3, 1.4, -2.8);
    this.scene.add(fill, new THREE.HemisphereLight(0xe2e8f0, 0x0b0f14, 0.35));

    const floorTexture = createFloorTexture(FLOOR_SIZE);
    this.floor = new THREE.Mesh(
      new THREE.PlaneGeometry(FLOOR_SIZE, FLOOR_SIZE),
      new THREE.MeshStandardMaterial({ map: floorTexture, transparent: true, roughness: 0.92, metalness: 0, depthWrite: false }),
    );
    this.floor.rotation.x = -Math.PI / 2;
    this.floor.receiveShadow = true;
    this.scene.add(this.floor);

    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.09;
    this.controls.screenSpacePanning = true;
    this.controls.minDistance = 0.18;
    this.controls.maxDistance = 7;
    this.controls.maxPolarAngle = Math.PI * 0.62;
    this.controls.rotateSpeed = 0.7;
    this.controls.zoomSpeed = 0.9;
    this.controls.addEventListener("change", this.requestRender);
    this.controls.addEventListener("start", () => {
      this.tween = null;
      this.userMoved = true;
    });

    this.build(data);
    this.setupInteraction();
    this.resetView(false);
  }

  private size(): { width: number; height: number } {
    return { width: this.container.clientWidth || 500, height: this.container.clientHeight || 420 };
  }

  private build(data: SceneData): void {
    if (!this.scene) return;
    this.rack?.dispose();
    this.rack = new RackModel(data.inventory, data.layout, data.ports, data.showHealth, data.texts);
    this.scene.add(this.rack.group);
    this.signature = sceneSignature(data);
    this.hovered = null;
    this.rack.setSelection(this.selection, this.face);
    this.updateShadowFrustum();
  }

  private updateShadowFrustum(): void {
    if (!this.keyLight || !this.rack || !this.renderer) return;
    const height = this.rack.rackHeight;
    this.keyLight.position.set(1.6, height + 1.8, 2.4);
    this.keyLight.target.position.set(0, height / 2, 0);
    const shadowCamera = this.keyLight.shadow.camera;
    const extent = Math.max(1.2, height * 0.9);
    shadowCamera.left = -extent;
    shadowCamera.right = extent;
    shadowCamera.top = extent;
    shadowCamera.bottom = -extent;
    shadowCamera.near = 0.5;
    shadowCamera.far = height + 6;
    shadowCamera.updateProjectionMatrix();
    this.renderer.shadowMap.needsUpdate = true;
  }

  /** Rebuilds geometry only when the detected hardware changes; otherwise recolors status indicators. */
  public update(data: SceneData): void {
    if (!this.scene) return;
    if (sceneSignature(data) !== this.signature) {
      this.build(data);
      if (this.selection?.enclosureId && !this.rack?.targetBox(this.selection)) this.selection = null;
      if (!this.userMoved) this.focus(this.selection, this.face, false);
    } else {
      this.rack?.updateStatus(data.inventory, data.ports);
    }
    this.requestRender();
  }

  private setupInteraction(): void {
    if (!this.renderer) return;
    this.listeners = new AbortController();
    const signal = this.listeners.signal;
    const canvas = this.renderer.domElement;
    canvas.tabIndex = 0;
    canvas.setAttribute("role", "img");
    canvas.setAttribute("aria-label", this.options.ariaLabel || "NetApp storage rack. Drag to rotate, scroll to zoom, click hardware to inspect.");

    canvas.addEventListener("pointerdown", (event) => {
      pointerSessionDown(this.pointerSession, event);
      if (canvas.setPointerCapture) canvas.setPointerCapture(event.pointerId);
    }, { signal });
    canvas.addEventListener("pointerup", (event) => {
      if (pointerSessionUp(this.pointerSession, event)) this.options.onSelect?.(this.pick(event));
      if (canvas.hasPointerCapture?.(event.pointerId)) canvas.releasePointerCapture(event.pointerId);
    }, { signal });
    canvas.addEventListener("pointercancel", (event) => {
      pointerSessionCancel(this.pointerSession, event.pointerId);
      if (canvas.hasPointerCapture?.(event.pointerId)) canvas.releasePointerCapture(event.pointerId);
    }, { signal });
    canvas.addEventListener("pointermove", (event) => {
      if (this.pointerSession.click) {
        if (pointerMoveCancelsClick(this.pointerSession.click, event)) this.pointerSession.click = null;
        return;
      }
      if (event.pointerType === "touch") return;
      const pick = this.pick(event);
      const changed = JSON.stringify(pick) !== JSON.stringify(this.hovered);
      if (!changed) return;
      this.hovered = pick;
      canvas.style.cursor = pick ? "pointer" : "grab";
      this.rack?.setHover(pick);
      this.requestRender();
    }, { signal });
    canvas.addEventListener("pointerleave", () => {
      pointerSessionLeave(this.pointerSession);
      if (!this.hovered) return;
      this.hovered = null;
      this.rack?.setHover(null);
      this.requestRender();
    }, { signal });
    canvas.addEventListener("keydown", (event) => this.handleKey(event), { signal });
  }

  private handleKey(event: KeyboardEvent): void {
    if (!this.camera || !this.controls) return;
    const step = event.shiftKey ? 0.25 : 0.1;
    const offset = this.camera.position.clone().sub(this.controls.target);
    const spherical = new THREE.Spherical().setFromVector3(offset);
    if (event.key === "ArrowLeft") spherical.theta -= step;
    else if (event.key === "ArrowRight") spherical.theta += step;
    else if (event.key === "ArrowUp") spherical.phi = Math.max(0.15, spherical.phi - step);
    else if (event.key === "ArrowDown") spherical.phi = Math.min(this.controls.maxPolarAngle, spherical.phi + step);
    else if (event.key === "+" || event.key === "=") spherical.radius = Math.max(this.controls.minDistance, spherical.radius * 0.88);
    else if (event.key === "-") spherical.radius = Math.min(this.controls.maxDistance, spherical.radius * 1.12);
    else return;
    event.preventDefault();
    this.tween = null;
    this.userMoved = true;
    this.camera.position.copy(this.controls.target).add(new THREE.Vector3().setFromSpherical(spherical));
    this.controls.update();
    this.requestRender();
  }

  private pick(event: PointerEvent | MouseEvent): PickInfo | null {
    if (!this.renderer || !this.camera || !this.rack) return null;
    const rect = this.renderer.domElement.getBoundingClientRect();
    this.pointer.set(((event.clientX - rect.left) / rect.width) * 2 - 1, -((event.clientY - rect.top) / rect.height) * 2 + 1);
    this.raycaster.setFromCamera(this.pointer, this.camera);
    const hits = this.raycaster.intersectObjects([...this.rack.pickables, ...this.rack.occluders()], false);
    for (const hit of hits) {
      const data = hit.object.userData;
      if (data.occluder) return null;
      if (hit.instanceId !== undefined && Array.isArray(data.pickInstances)) {
        const info = data.pickInstances[hit.instanceId] as PickInfo | undefined;
        if (info) return info;
      }
      if (data.pick) return data.pick as PickInfo;
    }
    return null;
  }

  /** Highlights a selection and animates the camera to inspect it. */
  public focus(selection: Selection | null, face: Face = "front", animate = true): void {
    this.selection = selection;
    this.face = face;
    this.rack?.setSelection(selection, face);
    if (!selection?.enclosureId) {
      this.resetView(animate);
      return;
    }
    const box = this.rack?.targetBox(selection);
    if (!box || !this.camera) {
      this.requestRender();
      return;
    }
    const size = box.getSize(new THREE.Vector3());
    const center = box.getCenter(new THREE.Vector3());
    const isRear = face === "rear" || Boolean(selection.moduleId);
    const faceZ = isRear ? center.z - size.z / 2 : center.z + size.z / 2;
    const target = new THREE.Vector3(center.x, center.y, faceZ);
    const isBay = selection.bay !== undefined;
    const component = isBay || selection.moduleId !== undefined;
    const frameW = component ? Math.max(size.x * (isBay ? 3 : 1.7), 0.18) : size.x;
    const frameH = component ? Math.max(size.y * (isBay ? 5 : 2.2), 0.1) : size.y;
    const distance = this.fitDistance(frameW, frameH, component ? 1.15 : 1.12);
    const direction = new THREE.Vector3(isRear ? -0.16 : 0.16, 0.1, isRear ? -1 : 1).normalize();
    this.moveCamera(target.clone().add(direction.multiplyScalar(distance)), target, animate);
  }

  public resetView(animate = true): void {
    if (!this.camera || !this.rack) return;
    this.selection = null;
    this.rack.setSelection(null, this.face);
    const box = this.rack.rackBox();
    const center = box.getCenter(new THREE.Vector3());
    const sphere = box.getBoundingSphere(new THREE.Sphere());
    const vFov = THREE.MathUtils.degToRad(this.camera.fov);
    const hFov = 2 * Math.atan(Math.tan(vFov / 2) * this.camera.aspect);
    const distance = (sphere.radius / Math.sin(Math.min(vFov, hFov) / 2)) * 0.98;
    const preset = String(this.options.cameraPreset || "isometric");
    const direction = (OVERVIEW_DIRECTIONS[preset] || OVERVIEW_DIRECTIONS.isometric).clone().normalize();
    this.moveCamera(center.clone().add(direction.multiplyScalar(distance)), center, animate);
  }

  /** Applies a camera-preset change made while the 3D scene remains mounted. */
  public setCameraPreset(preset: CameraPreset | string | undefined): void {
    this.options.cameraPreset = preset || "isometric";
    if (!this.selection?.enclosureId) this.resetView(true);
  }

  private fitDistance(width: number, height: number, margin: number): number {
    if (!this.camera) return 1;
    const vFov = THREE.MathUtils.degToRad(this.camera.fov);
    const byHeight = height / 2 / Math.tan(vFov / 2);
    const byWidth = width / 2 / (Math.tan(vFov / 2) * this.camera.aspect);
    return Math.max(byHeight, byWidth) * margin;
  }

  private moveCamera(position: THREE.Vector3, target: THREE.Vector3, animate: boolean): void {
    if (!this.camera || !this.controls) return;
    this.userMoved = false;
    if (!animate) {
      this.tween = null;
      this.camera.position.copy(position);
      this.controls.target.copy(target);
      this.controls.update();
      this.requestRender();
      return;
    }
    this.tween = {
      fromPosition: this.camera.position.clone(),
      toPosition: position,
      fromTarget: this.controls.target.clone(),
      toTarget: target,
      start: performance.now(),
      duration: 750,
    };
    this.requestRender();
  }

  private readonly requestRender = (): void => {
    if (this.animFrameId === null && this.renderer) this.animFrameId = requestAnimationFrame(this.renderFrame);
  };

  private readonly renderFrame = (): void => {
    this.animFrameId = null;
    if (!this.renderer || !this.scene || !this.camera || !this.controls) return;
    let active = false;

    if (this.tween) {
      const t = Math.min(1, (performance.now() - this.tween.start) / this.tween.duration);
      const k = easeInOutCubic(t);
      this.camera.position.lerpVectors(this.tween.fromPosition, this.tween.toPosition, k);
      this.controls.target.lerpVectors(this.tween.fromTarget, this.tween.toTarget, k);
      if (t >= 1) this.tween = null;
      else active = true;
    }
    if (this.rack?.tick()) {
      active = true;
      this.renderer.shadowMap.needsUpdate = true;
    }
    const damping = this.controls.update();
    if (this.rack?.updateView(this.camera)) {
      active = true;
      this.renderer.shadowMap.needsUpdate = true;
    }
    this.renderer.render(this.scene, this.camera);
    if (active || damping) this.requestRender();
  };

  public resize(): void {
    if (!this.renderer || !this.camera) return;
    const { width, height } = this.size();
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(width, height);
    if (!this.userMoved) this.focus(this.selection, this.face, Boolean(this.tween));
    this.requestRender();
  }

  public destroy(): void {
    if (this.animFrameId !== null) cancelAnimationFrame(this.animFrameId);
    this.animFrameId = null;
    this.listeners?.abort();
    this.listeners = null;
    this.controls?.removeEventListener("change", this.requestRender);
    this.controls?.dispose();
    this.controls = null;
    this.rack?.dispose();
    this.rack = null;
    if (this.floor) {
      this.floor.geometry.dispose();
      const floorMaterial = this.floor.material as THREE.MeshStandardMaterial;
      floorMaterial.map?.dispose();
      floorMaterial.dispose();
      this.floor = null;
    }
    this.keyLight?.shadow.map?.dispose();
    this.keyLight = null;
    this.environment?.dispose();
    this.environment = null;
    this.scene = null;
    this.camera = null;
    this.tween = null;
    this.hovered = null;
    this.signature = "";
    if (this.renderer) {
      this.renderer.dispose();
      this.renderer.forceContextLoss();
      this.renderer.domElement.remove();
      this.renderer = null;
    }
  }
}
