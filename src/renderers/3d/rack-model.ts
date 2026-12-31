import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { HardwareInventory } from "../../hardware/inventory";
import { RackLayout } from "../../hardware/rack-layout";
import { RACK_UNIT_MM } from "../../hardware/specs";
import { NetAppPort } from "../../types";
import { ACCENT_COLOR } from "../status-colors";
import { createEnclosureMaterials, EnclosureMaterials, EnclosureModel, EnclosureTexts, PickInfo } from "./enclosure-model";
import { createPerforationTexture, createRailTexture } from "./textures";

const U = RACK_UNIT_MM / 1000;
/** Generic 600 mm wide, 1000 mm deep four-post cabinet. The cabinet itself is not reported by ONTAP. */
export const RACK_WIDTH = 0.6;
export const RACK_DEPTH = 1.0;
const PLINTH_HEIGHT = 0.07;
const FIRST_U_Y = PLINTH_HEIGHT + 0.02;
const RAIL_HOLE_SPACING = 0.4651;
const FRONT_RAIL_Z = 0.405;
const REAR_RAIL_Z = -0.36;
const SLIDE_OUT = 0.095;

export type Face = "front" | "rear";

export interface Selection {
  enclosureId?: string;
  bay?: number;
  moduleId?: string;
}

export function portsByNode(ports: NetAppPort[]): Map<string, NetAppPort[]> {
  const map = new Map<string, NetAppPort[]>();
  ports.forEach((port) => {
    if (!port.node_name) return;
    const key = port.node_name.toLowerCase();
    map.set(key, [...(map.get(key) || []), port]);
  });
  return map;
}

export class RackModel {
  public readonly group = new THREE.Group();
  public readonly pickables: THREE.Object3D[] = [];
  public readonly rackHeight: number;
  private readonly enclosures = new Map<string, EnclosureModel>();
  private readonly slideTargets = new Map<string, number>();
  private readonly materials: EnclosureMaterials;
  private readonly frameMaterial: THREE.MeshStandardMaterial;
  private readonly selectionOutline: THREE.LineSegments;
  private readonly hoverOutline: THREE.LineSegments;
  /** Cabinet panels that fade out when they would hide the hardware from the current camera angle. */
  private readonly panels: { mesh: THREE.Mesh; material: THREE.MeshStandardMaterial; side: "left" | "right" | "top" }[] = [];

  constructor(inventory: HardwareInventory, layout: RackLayout, ports: NetAppPort[], showHealth: boolean, texts?: EnclosureTexts) {
    const perforation = createPerforationTexture();
    this.materials = createEnclosureMaterials(perforation);
    this.frameMaterial = new THREE.MeshStandardMaterial({ color: "#1b1e23", metalness: 0.55, roughness: 0.5 });
    this.rackHeight = FIRST_U_Y + layout.rackUnits * U + 0.06;
    this.buildFrame(layout.rackUnits, perforation);

    const nodePorts = portsByNode(ports);
    layout.placements.forEach((placement) => {
      const enclosure = inventory.enclosures.find((candidate) => candidate.id === placement.enclosureId);
      if (!enclosure) return;
      const model = new EnclosureModel(enclosure, this.materials, nodePorts, showHealth, texts);
      model.group.position.set(0, FIRST_U_Y + (placement.bottomU - 1) * U + (placement.heightU * U) / 2, FRONT_RAIL_Z + 0.004);
      model.group.userData.baseZ = model.group.position.z;
      this.group.add(model.group);
      this.enclosures.set(enclosure.id, model);
      this.pickables.push(...model.pickables);
    });

    this.selectionOutline = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.BoxGeometry(1, 1, 1)),
      new THREE.LineBasicMaterial({ color: ACCENT_COLOR, toneMapped: false }),
    );
    this.selectionOutline.visible = false;
    this.hoverOutline = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.BoxGeometry(1, 1, 1)),
      new THREE.LineBasicMaterial({ color: "#e2e8f0", transparent: true, opacity: 0.55, toneMapped: false }),
    );
    this.hoverOutline.visible = false;
    this.group.add(this.selectionOutline, this.hoverOutline);
  }

  private buildFrame(rackUnits: number, perforation: THREE.Texture): void {
    const usable = rackUnits * U;
    const frameTop = FIRST_U_Y + usable + 0.03;
    const post = 0.045;
    const halfW = RACK_WIDTH / 2 - post / 2;
    const halfD = RACK_DEPTH / 2 - post / 2;
    const add = (geometry: THREE.BufferGeometry, material: THREE.Material, x: number, y: number, z: number, shadows = true) => {
      const mesh = new THREE.Mesh(geometry, material);
      mesh.position.set(x, y, z);
      mesh.castShadow = shadows;
      mesh.receiveShadow = shadows;
      this.group.add(mesh);
      return mesh;
    };

    const postGeometry = new RoundedBoxGeometry(post, frameTop - PLINTH_HEIGHT, post, 2, 0.004);
    [-1, 1].forEach((sx) => [-1, 1].forEach((sz) => add(postGeometry, this.frameMaterial, sx * halfW, PLINTH_HEIGHT + (frameTop - PLINTH_HEIGHT) / 2, sz * halfD)));

    const sideBeam = new THREE.BoxGeometry(0.03, 0.03, RACK_DEPTH - post * 2);
    const crossBeam = new THREE.BoxGeometry(RACK_WIDTH - post * 2, 0.03, 0.03);
    [PLINTH_HEIGHT + 0.015, frameTop - 0.015].forEach((y) => {
      [-1, 1].forEach((sx) => add(sideBeam, this.frameMaterial, sx * halfW, y, 0));
      [-1, 1].forEach((sz) => add(crossBeam, this.frameMaterial, 0, y, sz * halfD));
    });

    const plinth = new THREE.MeshStandardMaterial({ color: "#121418", metalness: 0.4, roughness: 0.7 });
    add(new RoundedBoxGeometry(RACK_WIDTH, PLINTH_HEIGHT - 0.012, RACK_DEPTH, 2, 0.004), plinth, 0, (PLINTH_HEIGHT - 0.012) / 2 + 0.012, 0);
    const footGeometry = new THREE.CylinderGeometry(0.018, 0.022, 0.012, 20);
    [-1, 1].forEach((sx) => [-1, 1].forEach((sz) => add(footGeometry, this.materials.screw, sx * (halfW - 0.02), 0.006, sz * (halfD - 0.02), false)));

    const topTexture = perforation.clone();
    topTexture.repeat.set(30, 50);
    topTexture.needsUpdate = true;
    const topMaterial = new THREE.MeshStandardMaterial({ color: "#2a2e35", metalness: 0.5, roughness: 0.55, map: topTexture, transparent: true });
    const top = add(new RoundedBoxGeometry(RACK_WIDTH + 0.004, 0.02, RACK_DEPTH + 0.004, 2, 0.004), topMaterial, 0, frameTop + 0.01, 0);
    this.panels.push({ mesh: top, material: topMaterial, side: "top" });

    // Removable side panels of a closed cabinet, mounted between the corner posts.
    const panelHeight = frameTop - PLINTH_HEIGHT;
    const segments = panelHeight > 1.3 ? 2 : 1;
    const segmentHeight = panelHeight / segments;
    const panelGeometry = new RoundedBoxGeometry(0.012, segmentHeight - 0.004, RACK_DEPTH - post * 2 - 0.004, 2, 0.003);
    (["left", "right"] as const).forEach((side) => {
      const material = new THREE.MeshStandardMaterial({ color: "#1d2127", metalness: 0.35, roughness: 0.6, transparent: true });
      const x = (side === "left" ? -1 : 1) * (RACK_WIDTH / 2 - 0.008);
      for (let segment = 0; segment < segments; segment += 1) {
        const mesh = add(panelGeometry, material, x, PLINTH_HEIGHT + segmentHeight * (segment + 0.5), 0);
        mesh.userData.occluder = true;
        this.panels.push({ mesh, material, side });
      }
    });

    const railWidth = 0.0159;
    const railX = RAIL_HOLE_SPACING / 2;
    const railY = FIRST_U_Y + usable / 2;
    const railFace = (texture: THREE.Texture) => new THREE.MeshStandardMaterial({ map: texture, metalness: 0.6, roughness: 0.4 });
    const railNumbered = railFace(createRailTexture(rackUnits, true));
    const railPlain = railFace(createRailTexture(rackUnits, false));
    const flange = new THREE.MeshStandardMaterial({ color: "#7c838b", metalness: 0.7, roughness: 0.35 });
    const railGeometry = new THREE.BoxGeometry(railWidth + 0.012, usable, 0.0025);
    const flangeGeometry = new THREE.BoxGeometry(0.0025, usable, 0.05);
    const tieGeometry = new THREE.BoxGeometry(Math.abs(halfW - railX), 0.02, 0.02);
    [FRONT_RAIL_Z, REAR_RAIL_Z].forEach((z) => {
      [-1, 1].forEach((sx) => {
        const numbered = (z === FRONT_RAIL_Z && sx === -1) || (z === REAR_RAIL_Z && sx === 1);
        const face = add(railGeometry, numbered ? railNumbered : railPlain, sx * railX, railY, z, false);
        if (z === REAR_RAIL_Z) face.rotation.y = Math.PI;
        add(flangeGeometry, flange, sx * (railX + railWidth / 2 + 0.006), railY, z - Math.sign(z) * 0.025, false);
        add(tieGeometry, this.frameMaterial, (sx * (railX + halfW)) / 2, FIRST_U_Y - 0.01, z, false);
        add(tieGeometry, this.frameMaterial, (sx * (railX + halfW)) / 2, FIRST_U_Y + usable + 0.01, z, false);
      });
    });
  }

  public enclosureModel(id: string): EnclosureModel | undefined {
    return this.enclosures.get(id);
  }

  /** Opaque cabinet panels that block picking of the hardware behind them. */
  public occluders(): THREE.Object3D[] {
    return this.panels.filter((panel) => panel.side !== "top" && panel.mesh.visible && panel.material.opacity > 0.5).map((panel) => panel.mesh);
  }

  /**
   * Fades side panels and the roof when they face the camera, so the hardware stays visible
   * from every orbit angle. Returns true while panels are still fading.
   */
  public updateView(camera: THREE.Camera): boolean {
    const offset = camera.position.clone().sub(new THREE.Vector3(0, this.rackHeight / 2, 0));
    const horizontal = Math.hypot(offset.x, offset.z);
    const sideAngle = (sign: number) => Math.atan2(Math.max(0, sign * offset.x), Math.abs(offset.z));
    const elevation = Math.atan2(offset.y, horizontal);
    const targets = {
      left: 1 - 0.88 * THREE.MathUtils.smoothstep(sideAngle(-1), 0.6, 1.05),
      right: 1 - 0.88 * THREE.MathUtils.smoothstep(sideAngle(1), 0.6, 1.05),
      top: 1 - 0.85 * THREE.MathUtils.smoothstep(elevation, 0.75, 1.1),
    };
    let fading = false;
    this.panels.forEach(({ mesh, material, side }) => {
      const target = targets[side];
      const delta = target - material.opacity;
      material.opacity = Math.abs(delta) > 0.01 ? material.opacity + delta * 0.25 : target;
      if (material.opacity !== target) fading = true;
      material.depthWrite = material.opacity > 0.98;
      mesh.castShadow = material.opacity > 0.5;
    });
    return fading;
  }

  public updateStatus(inventory: HardwareInventory, ports: NetAppPort[]): void {
    const nodePorts = portsByNode(ports);
    inventory.enclosures.forEach((enclosure) => this.enclosures.get(enclosure.id)?.updateStatus(enclosure, nodePorts));
  }

  private localBox(selection: Selection) {
    const model = selection.enclosureId ? this.enclosures.get(selection.enclosureId) : undefined;
    if (!model) return null;
    const local = selection.bay !== undefined
      ? model.bayBox(selection.bay)
      : selection.moduleId
        ? model.moduleBox(selection.moduleId)
        : model.enclosureBox();
    return local ? { model, local } : null;
  }

  /** World-space bounding box of a selection target at its final (post-animation) position. */
  public targetBox(selection: Selection): THREE.Box3 | null {
    const found = this.localBox(selection);
    if (!found) return null;
    const { model, local } = found;
    const offset = model.group.position.clone();
    offset.z = (model.group.userData.baseZ as number) + (this.slideTargets.get(selection.enclosureId!) ?? 0);
    return new THREE.Box3().setFromCenterAndSize(local.center.clone().add(offset), local.size);
  }

  public rackBox(): THREE.Box3 {
    return new THREE.Box3(
      new THREE.Vector3(-RACK_WIDTH / 2, 0, -RACK_DEPTH / 2),
      new THREE.Vector3(RACK_WIDTH / 2, this.rackHeight, RACK_DEPTH / 2),
    );
  }

  private placeOutline(outline: THREE.LineSegments, selection: Selection | null, padding: number): void {
    const found = selection ? this.localBox(selection) : null;
    if (!found) {
      outline.visible = false;
      if (outline.parent !== this.group) this.group.add(outline);
      return;
    }
    found.model.group.add(outline);
    outline.position.copy(found.local.center);
    outline.scale.set(found.local.size.x + padding, found.local.size.y + padding, found.local.size.z + padding);
    outline.visible = true;
  }

  public setSelection(selection: Selection | null, face: Face): void {
    this.placeOutline(this.selectionOutline, selection, 0.004);
    this.enclosures.forEach((_model, id) => {
      const slide = selection?.enclosureId === id && face === "front" && selection.moduleId === undefined ? SLIDE_OUT : 0;
      this.slideTargets.set(id, slide);
    });
  }

  public setHover(pick: PickInfo | null): void {
    this.placeOutline(this.hoverOutline, pick ? { enclosureId: pick.enclosureId, bay: pick.bay, moduleId: pick.moduleId } : null, 0.002);
  }

  /** Advances animations. Returns true while something is still moving. */
  public tick(): boolean {
    let moving = false;
    this.enclosures.forEach((model, id) => {
      const target = (model.group.userData.baseZ as number) + (this.slideTargets.get(id) ?? 0);
      const delta = target - model.group.position.z;
      if (Math.abs(delta) > 0.0002) {
        model.group.position.z += delta * 0.16;
        moving = true;
      } else {
        model.group.position.z = target;
      }
    });
    return moving;
  }

  public dispose(): void {
    const geometries = new Set<THREE.BufferGeometry>();
    const materials = new Set<THREE.Material>();
    const textures = new Set<THREE.Texture>();
    this.group.traverse((object) => {
      const mesh = object as THREE.Mesh;
      if (mesh.geometry) geometries.add(mesh.geometry);
      const meshMaterials = Array.isArray(mesh.material) ? mesh.material : mesh.material ? [mesh.material] : [];
      meshMaterials.forEach((material) => {
        materials.add(material);
        Object.values(material).forEach((value) => {
          if (value instanceof THREE.Texture) textures.add(value);
        });
      });
      if (object instanceof THREE.InstancedMesh) object.dispose();
    });
    geometries.forEach((geometry) => geometry.dispose());
    textures.forEach((texture) => texture.dispose());
    materials.forEach((material) => material.dispose());
    this.group.removeFromParent();
  }
}
