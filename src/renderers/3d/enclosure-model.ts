import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { InventoryEnclosure } from "../../hardware/inventory";
import { BayRect, controllerPortLayout, enclosureDepthMm, FrontLayout, frontLayout, Rect, RearLayout, rearLayout, RearModuleRect } from "../../hardware/layout";
import { HealthState, NetAppNode, NetAppPort } from "../../types";
import { DISK_COLORS, HEALTH_COLORS, PORT_COLORS } from "../status-colors";
import { createDigitDisplayTexture, createLabelTexture, createUnknownBayTexture } from "./textures";

const MM = 0.001;
const OFF_LED = "#1e293b";

export type PickType = "enclosure" | "bay" | "module";

export interface PickInfo {
  type: PickType;
  enclosureId: string;
  bay?: number;
  /** `<kind>:<id>`, e.g. `controller:A`, `psu:1`, `iom:B`. */
  moduleId?: string;
}

export interface EnclosureMaterials {
  chassis: THREE.MeshStandardMaterial;
  face: THREE.MeshStandardMaterial;
  ear: THREE.MeshStandardMaterial;
  carrier: THREE.MeshStandardMaterial;
  carrierHandle: THREE.MeshStandardMaterial;
  blank: THREE.MeshStandardMaterial;
  unknownBay: THREE.MeshStandardMaterial;
  module: THREE.MeshStandardMaterial;
  moduleHandle: THREE.MeshStandardMaterial;
  vent: THREE.MeshStandardMaterial;
  port: THREE.MeshStandardMaterial;
  screw: THREE.MeshStandardMaterial;
  drawer: THREE.MeshStandardMaterial;
  led: THREE.MeshBasicMaterial;
}

export function createEnclosureMaterials(perforation: THREE.Texture): EnclosureMaterials {
  const vent = perforation.clone();
  vent.repeat.set(8, 6);
  vent.needsUpdate = true;
  const carrierVent = perforation.clone();
  carrierVent.repeat.set(10, 3);
  carrierVent.needsUpdate = true;
  return {
    chassis: new THREE.MeshStandardMaterial({ color: "#2b3038", metalness: 0.65, roughness: 0.42 }),
    face: new THREE.MeshStandardMaterial({ color: "#14171c", metalness: 0.3, roughness: 0.6 }),
    ear: new THREE.MeshStandardMaterial({ color: "#3b4149", metalness: 0.75, roughness: 0.32 }),
    carrier: new THREE.MeshStandardMaterial({ color: "#3a3f47", metalness: 0.35, roughness: 0.5, map: carrierVent }),
    carrierHandle: new THREE.MeshStandardMaterial({ color: "#a4abb3", metalness: 0.7, roughness: 0.3 }),
    blank: new THREE.MeshStandardMaterial({ color: "#0d0f12", metalness: 0.2, roughness: 0.8 }),
    unknownBay: new THREE.MeshStandardMaterial({ color: "#39424e", metalness: 0.2, roughness: 0.85, map: createUnknownBayTexture() }),
    module: new THREE.MeshStandardMaterial({ color: "#464e59", metalness: 0.4, roughness: 0.55 }),
    moduleHandle: new THREE.MeshStandardMaterial({ color: "#8c939b", metalness: 0.75, roughness: 0.3 }),
    vent: new THREE.MeshStandardMaterial({ color: "#4a515a", metalness: 0.6, roughness: 0.45, map: vent }),
    port: new THREE.MeshStandardMaterial({ color: "#07080a", metalness: 0.4, roughness: 0.5 }),
    screw: new THREE.MeshStandardMaterial({ color: "#c3c9cf", metalness: 0.9, roughness: 0.25 }),
    drawer: new THREE.MeshStandardMaterial({ color: "#30353d", metalness: 0.55, roughness: 0.4 }),
    led: new THREE.MeshBasicMaterial({ color: "#ffffff", toneMapped: false }),
  };
}

interface LocalBox {
  center: THREE.Vector3;
  size: THREE.Vector3;
}

function healthLed(state: HealthState, showHealth: boolean): string {
  if (!showHealth || state === "unknown") return OFF_LED;
  return HEALTH_COLORS[state];
}

function nodeLed(node: NetAppNode | undefined, showHealth: boolean): string {
  return healthLed(node?.state ?? "unknown", showHealth);
}

/** Localized texts printed onto enclosure faces. */
export interface EnclosureTexts {
  noDiskLocations: string;
  bayLayoutUnknown: string;
  rearUnverified: string;
}

export const DEFAULT_ENCLOSURE_TEXTS: EnclosureTexts = {
  noDiskLocations: "No disk locations reported",
  bayLayoutUnknown: "Bay layout unknown",
  rearUnverified: "Rear layout not verified",
};

export class EnclosureModel {
  public readonly group = new THREE.Group();
  public readonly pickables: THREE.Object3D[] = [];
  public readonly width: number;
  public readonly height: number;
  public readonly depth: number;

  private readonly front: FrontLayout;
  private readonly rear: RearLayout;
  private readonly bayLookup = new Map<number, BayRect>();
  private readonly moduleLookup = new Map<string, RearModuleRect>();
  private bayLeds: THREE.InstancedMesh | null = null;
  private bayLedOrder: number[] = [];
  private statusLed: THREE.Mesh | null = null;
  private readonly moduleLeds = new Map<string, THREE.Mesh>();
  private readonly portLeds = new Map<string, THREE.Mesh>();
  private readonly controllerNodes = new Map<string, NetAppNode>();

  constructor(
    private enclosure: InventoryEnclosure,
    private readonly materials: EnclosureMaterials,
    private readonly portsByNode: Map<string, NetAppPort[]>,
    private readonly showHealth: boolean,
    private readonly texts: EnclosureTexts = DEFAULT_ENCLOSURE_TEXTS,
  ) {
    const bayNumbers = enclosure.baysFromSpec ? undefined : enclosure.bays.map((bay) => bay.bay);
    this.front = frontLayout(enclosure.spec, enclosure.rackUnits, bayNumbers);
    this.rear = rearLayout(enclosure.spec, enclosure.rackUnits);
    this.front.bays.forEach((bay) => this.bayLookup.set(bay.bay, bay));
    this.rear.modules.forEach((module) => this.moduleLookup.set(`${module.kind}:${module.id}`, module));
    this.width = this.front.width * MM;
    this.height = this.front.height * MM;
    this.depth = enclosureDepthMm(enclosure.spec).depth * MM;

    const sortedNodes = [...enclosure.nodes].sort((a, b) => a.name.localeCompare(b.name));
    this.rear.modules.filter((module) => module.kind === "controller").forEach((module, index) => {
      if (sortedNodes[index]) this.controllerNodes.set(module.id, sortedNodes[index]);
    });

    this.group.name = enclosure.id;
    this.buildChassis();
    this.buildEars();
    if (this.front.drawers.length) this.buildDrawers();
    else this.buildBays();
    this.buildRear();
  }

  public nodeForController(moduleId: string): NetAppNode | undefined {
    return this.controllerNodes.get(moduleId);
  }

  private frontPosition(rect: Rect, z: number): THREE.Vector3 {
    return new THREE.Vector3(
      (rect.x + rect.w / 2 - this.front.width / 2) * MM,
      (this.front.height / 2 - rect.y - rect.h / 2) * MM,
      z,
    );
  }

  private rearPosition(rect: Rect, z: number): THREE.Vector3 {
    return new THREE.Vector3(
      -(rect.x + rect.w / 2 - this.rear.width / 2) * MM,
      (this.rear.height / 2 - rect.y - rect.h / 2) * MM,
      z,
    );
  }

  private box(w: number, h: number, d: number, material: THREE.Material, position: THREE.Vector3, shadows = false): THREE.Mesh {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material);
    mesh.position.copy(position);
    mesh.castShadow = shadows;
    mesh.receiveShadow = shadows;
    this.group.add(mesh);
    return mesh;
  }

  private label(texture: THREE.Texture, w: number, h: number, position: THREE.Vector3, rotationY = 0): THREE.Mesh {
    const mesh = new THREE.Mesh(
      new THREE.PlaneGeometry(w, h),
      new THREE.MeshBasicMaterial({ map: texture, transparent: true, toneMapped: false }),
    );
    mesh.position.copy(position);
    mesh.rotation.y = rotationY;
    this.group.add(mesh);
    return mesh;
  }

  private led(color: string, size: number, position: THREE.Vector3): THREE.Mesh {
    const material = this.materials.led.clone();
    material.color.set(color);
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(size, size, 0.0015), material);
    mesh.position.copy(position);
    this.group.add(mesh);
    return mesh;
  }

  private buildChassis(): void {
    const body = this.front.body;
    const chassis = new THREE.Mesh(
      new RoundedBoxGeometry(body.w * MM, this.height - 0.0006, this.depth - 0.004, 2, 0.0015),
      this.materials.chassis,
    );
    chassis.position.set(0, 0, -this.depth / 2 - 0.002);
    chassis.castShadow = true;
    chassis.receiveShadow = true;
    chassis.userData.pick = { type: "enclosure", enclosureId: this.enclosure.id } satisfies PickInfo;
    this.group.add(chassis);
    this.pickables.push(chassis);

    const face = this.box(body.w * MM, this.height - 0.001, 0.002, this.materials.face, new THREE.Vector3(0, 0, -0.003));
    face.userData.pick = { type: "enclosure", enclosureId: this.enclosure.id } satisfies PickInfo;
    this.pickables.push(face);

    const lipHeight = Math.max(this.front.bayArea.y - 0.6, 1.5) * MM;
    [1, -1].forEach((sign) => {
      this.box(body.w * MM, lipHeight, 0.006, this.materials.chassis, new THREE.Vector3(0, sign * (this.height / 2 - lipHeight / 2), -0.001));
    });
  }

  private buildEars(): void {
    const [left, right] = this.front.ears;
    [left, right].forEach((ear, index) => {
      const mesh = this.box(ear.w * MM, ear.h * MM - 0.0006, 0.004, this.materials.ear, this.frontPosition(ear, -0.001), true);
      mesh.userData.pick = { type: "enclosure", enclosureId: this.enclosure.id } satisfies PickInfo;
      this.pickables.push(mesh);
      const screwGeometry = new THREE.CylinderGeometry(0.0034, 0.0034, 0.003, 16);
      const halfHeight = (ear.h * MM) / 2;
      // Same placement as the 2D renderer: right-ear screws sit near the ends, clear of the model label.
      const offset = index === 0 ? Math.min(0.018, halfHeight - 0.008) : halfHeight - Math.min(0.012, ear.h * MM * 0.15);
      [offset, -offset].forEach((dy) => {
        const screw = new THREE.Mesh(screwGeometry, this.materials.screw);
        screw.rotation.x = Math.PI / 2;
        const position = this.frontPosition(ear, 0.0025);
        screw.position.set(position.x, position.y + dy, position.z);
        this.group.add(screw);
      });
    });

    const leftCenter = this.frontPosition(left, 0.0012);
    const top = this.height / 2;
    this.statusLed = this.led(healthLed(this.enclosure.hardwareHealth, this.showHealth), 0.0035, new THREE.Vector3(leftCenter.x, top - 0.012, leftCenter.z));

    const shelfNumber = this.enclosure.kind === "disk-shelf" ? this.enclosure.shelfIds[0]?.split(".").pop() : undefined;
    if (shelfNumber !== undefined && this.height > 0.06) {
      this.label(createDigitDisplayTexture(shelfNumber), 0.011, 0.016, new THREE.Vector3(leftCenter.x, top - 0.034, 0.0012));
    }

    const modelText = this.enclosure.spec?.displayName ?? (this.enclosure.model ? `${this.enclosure.model}?` : "?");
    this.label(
      createLabelTexture([modelText], { width: 64, height: 512, vertical: true, color: "#e5e7eb" }),
      0.0125,
      Math.max(this.height * 0.5, Math.min(this.height - 0.03, 0.1)),
      this.frontPosition(right, 0.0012),
    );
  }

  private bayColor(bayNumber: number): string {
    const bay = this.enclosure.bays.find((candidate) => candidate.bay === bayNumber);
    if (bay?.occupancy === "empty") return "#0b0d10";
    if (bay?.occupancy !== "occupied") return "#39424e";
    return this.showHealth ? DISK_COLORS[bay.disk?.state ?? "unknown"] : "#64748b";
  }

  private buildBays(): void {
    const bays = this.front.bays;
    if (!bays.length) {
      if (this.enclosure.kind === "disk-shelf" || this.enclosure.spec === null) {
        const text = this.enclosure.diskMappingKnown ? this.texts.noDiskLocations : this.texts.bayLayoutUnknown;
        this.label(createLabelTexture([text], { width: 512, height: 64, color: "#94a3b8" }), this.front.bayArea.w * MM * 0.6, 0.012, new THREE.Vector3(0, 0, 0.0005));
      }
      return;
    }
    const sample = bays[0];
    const vertical = this.front.orientation === "vertical";
    const w = (sample.w - 0.8) * MM;
    const h = (sample.h - 0.8) * MM;
    const occupancy = new Map(this.enclosure.bays.map((bay) => [bay.bay, bay.occupancy]));
    const occupied = bays.filter((bay) => occupancy.get(bay.bay) === "occupied");
    const matrix = new THREE.Matrix4();

    if (occupied.length) {
      const carriers = new THREE.InstancedMesh(new RoundedBoxGeometry(w, h, 0.014, 2, Math.min(w, h) * 0.08), this.materials.carrier, occupied.length);
      const gripW = w * (vertical ? 0.42 : 0.64);
      const gripH = h * (vertical ? 0.62 : 0.3);
      const handles = new THREE.InstancedMesh(new RoundedBoxGeometry(gripW, gripH, 0.003, 1, 0.001), this.materials.carrierHandle, occupied.length);
      const insets = new THREE.InstancedMesh(new THREE.BoxGeometry(gripW * 0.76, gripH * 0.56, 0.001), this.materials.module, occupied.length);
      const leds = new THREE.InstancedMesh(new THREE.BoxGeometry(0.0026, 0.0026, 0.0012), this.materials.led, occupied.length);
      occupied.forEach((bay, index) => {
        const center = this.frontPosition(bay, -0.005);
        matrix.makeTranslation(center.x, center.y, center.z);
        carriers.setMatrixAt(index, matrix);
        const handleX = center.x - (vertical ? 0 : w * 0.08);
        const handleY = center.y - h * (vertical ? 0.01 : 0.13);
        matrix.makeTranslation(handleX, handleY, 0.0035);
        handles.setMatrixAt(index, matrix);
        matrix.makeTranslation(handleX, handleY, 0.0051);
        insets.setMatrixAt(index, matrix);
        const ledOffset = vertical ? new THREE.Vector3(0, h / 2 - 0.004, 0) : new THREE.Vector3(w / 2 - 0.006, h * 0.18, 0);
        matrix.makeTranslation(center.x + ledOffset.x, center.y + ledOffset.y, 0.0026);
        leds.setMatrixAt(index, matrix);
        leds.setColorAt(index, new THREE.Color(this.bayColor(bay.bay)));
      });
      carriers.castShadow = false;
      carriers.receiveShadow = true;
      carriers.userData.pickInstances = occupied.map((bay) => ({ type: "bay", enclosureId: this.enclosure.id, bay: bay.bay }) satisfies PickInfo);
      leds.userData.pickInstances = carriers.userData.pickInstances;
      this.group.add(carriers, handles, insets, leds);
      this.pickables.push(carriers, leds);
      this.bayLeds = leds;
      this.bayLedOrder = occupied.map((bay) => bay.bay);
    }

    for (const state of ["empty", "unknown"] as const) {
      const slots = bays.filter((bay) => occupancy.get(bay.bay) === state);
      if (!slots.length) continue;
      const material = state === "empty" ? this.materials.blank : this.materials.unknownBay;
      const blanks = new THREE.InstancedMesh(new THREE.BoxGeometry(w, h, 0.004), material, slots.length);
      slots.forEach((bay, index) => {
        const center = this.frontPosition(bay, state === "empty" ? -0.0035 : -0.002);
        matrix.makeTranslation(center.x, center.y, center.z);
        blanks.setMatrixAt(index, matrix);
      });
      blanks.receiveShadow = true;
      blanks.userData.pickInstances = slots.map((bay) => ({ type: "bay", enclosureId: this.enclosure.id, bay: bay.bay }) satisfies PickInfo);
      this.group.add(blanks);
      this.pickables.push(blanks);
    }
  }

  private buildDrawers(): void {
    this.front.drawers.forEach((drawer) => {
      const mesh = this.box((drawer.w - 0.8) * MM, (drawer.h - 0.8) * MM, 0.01, this.materials.drawer, this.frontPosition(drawer, -0.004), true);
      mesh.userData.pick = { type: "enclosure", enclosureId: this.enclosure.id } satisfies PickInfo;
      this.pickables.push(mesh);
      const handle = this.frontPosition(drawer, 0.003);
      this.box(drawer.w * 0.5 * MM, drawer.h * 0.16 * MM, 0.006, this.materials.moduleHandle, new THREE.Vector3(handle.x, handle.y + drawer.h * 0.22 * MM, handle.z));
    });
    const slots = this.front.bays;
    if (!slots.length) return;
    const slot = slots[0];
    const leds = new THREE.InstancedMesh(new THREE.BoxGeometry((slot.w - 0.6) * MM, Math.min(slot.h, 4) * MM, 0.0015), this.materials.led, slots.length);
    const matrix = new THREE.Matrix4();
    slots.forEach((bay, index) => {
      const center = this.frontPosition(bay, 0.0018);
      matrix.makeTranslation(center.x, center.y, center.z);
      leds.setMatrixAt(index, matrix);
      leds.setColorAt(index, new THREE.Color(this.bayColor(bay.bay)));
    });
    leds.userData.pickInstances = slots.map((bay) => ({ type: "bay", enclosureId: this.enclosure.id, bay: bay.bay }) satisfies PickInfo);
    this.group.add(leds);
    this.pickables.push(leds);
    this.bayLeds = leds;
    this.bayLedOrder = slots.map((bay) => bay.bay);
  }

  private buildRear(): void {
    const backZ = -this.depth;
    const back = this.box(this.front.body.w * MM, this.height - 0.001, 0.002, this.materials.face, new THREE.Vector3(0, 0, backZ - 0.0005));
    back.userData.pick = { type: "enclosure", enclosureId: this.enclosure.id } satisfies PickInfo;
    this.pickables.push(back);

    if (!this.rear.modules.length) {
      this.label(
        createLabelTexture([this.texts.rearUnverified], { width: 512, height: 64, color: "#94a3b8" }),
        0.22,
        0.026,
        new THREE.Vector3(0, 0, backZ - 0.002),
        Math.PI,
      );
      return;
    }

    this.rear.modules.forEach((module) => {
      const moduleId = `${module.kind}:${module.id}`;
      const w = (module.w - 1.2) * MM;
      const h = (module.h - 1.2) * MM;
      const center = this.rearPosition(module, backZ - 0.003);
      const node = module.kind === "controller" ? this.controllerNodes.get(module.id) : undefined;
      const unreported = module.kind === "controller" && !node;
      const housing = new THREE.Mesh(new RoundedBoxGeometry(w, h, 0.008, 2, 0.0012), unreported ? this.materials.unknownBay : this.materials.module);
      housing.position.copy(center);
      housing.castShadow = true;
      housing.receiveShadow = true;
      housing.userData.pick = { type: "module", enclosureId: this.enclosure.id, moduleId } satisfies PickInfo;
      this.group.add(housing);
      this.pickables.push(housing);
      const faceZ = backZ - 0.0072;
      const label = node ? `${module.label} · ${node.name}` : unreported ? `${module.label} ?` : module.label;
      const labelWidth = Math.min(w * 0.68, 0.15);
      const labelHeight = Math.min(h * 0.2, 0.012);
      this.label(
        createLabelTexture([label], { width: Math.round(64 * labelWidth / labelHeight), height: 64, align: "left" }),
        labelWidth, labelHeight,
        new THREE.Vector3(center.x + (w - labelWidth) / 2 - 0.003, center.y + (h - labelHeight) / 2 - 0.002, faceZ - 0.0008),
        Math.PI,
      );
      if (unreported) return;
      this.moduleLeds.set(moduleId, this.led(nodeLed(node, this.showHealth), 0.0034, new THREE.Vector3(center.x - w / 2 + 0.006, center.y + h / 2 - 0.006, faceZ - 0.001)));

      if (module.kind === "psu") {
        const fanRadius = Math.min(w, h) * 0.32;
        const fan = new THREE.Mesh(new THREE.CircleGeometry(fanRadius, 32), this.materials.vent);
        fan.position.set(center.x, center.y - h * 0.06, faceZ);
        fan.rotation.y = Math.PI;
        this.group.add(fan);
        this.box(w * 0.09, h * 0.5, 0.008, this.materials.moduleHandle, new THREE.Vector3(center.x + w * 0.4, center.y - h * 0.1, faceZ - 0.004));
        return;
      }

      const vent = new THREE.Mesh(new THREE.PlaneGeometry(w * 0.28, h * 0.62), this.materials.vent);
      vent.position.set(center.x - w * 0.3, center.y, faceZ);
      vent.rotation.y = Math.PI;
      this.group.add(vent);
      this.box(w * 0.5, Math.min(h * 0.14, 0.008), 0.01, this.materials.moduleHandle, new THREE.Vector3(center.x, center.y - h / 2 + Math.min(h * 0.12, 0.008), faceZ - 0.005));

      if (node) this.buildPorts(this.portsByNode.get(node.name.toLowerCase()) ?? [], module, faceZ);
    });
  }

  /** Reported ports drawn in name order. Physical port positions are not reported, so this row is schematic. */
  private buildPorts(ports: NetAppPort[], module: RearModuleRect, faceZ: number): void {
    if (!ports.length) return;
    const sorted = [...ports].sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true }));
    const sockets = controllerPortLayout(module, sorted.length);
    sorted.forEach((port, index) => {
      const rect = sockets[index];
      const portW = rect.w * MM;
      const portH = rect.h * MM;
      const position = this.rearPosition(rect, faceZ - 0.0015);
      this.box(portW + 0.0016, portH + 0.0016, 0.003, this.materials.screw, position);
      const socket = this.box(portW, portH, 0.004, this.materials.port, position);
      socket.userData.pick = { type: "module", enclosureId: this.enclosure.id, moduleId: `port:${port.uuid}` } satisfies PickInfo;
      this.pickables.push(socket);
      this.portLeds.set(port.uuid, this.led(this.showHealth ? PORT_COLORS[port.state] : OFF_LED, 0.0022, new THREE.Vector3(position.x - portW / 2 + 0.0018, position.y + portH / 2 + 0.0024, faceZ - 0.001)));
    });
  }

  /** Recolors status indicators without rebuilding geometry. */
  public updateStatus(enclosure: InventoryEnclosure, portsByNode: Map<string, NetAppPort[]>): void {
    this.enclosure = enclosure;
    const sortedNodes = [...enclosure.nodes].sort((a, b) => a.name.localeCompare(b.name));
    [...this.controllerNodes.keys()].forEach((moduleId, index) => {
      if (sortedNodes[index]) this.controllerNodes.set(moduleId, sortedNodes[index]);
    });
    if (this.statusLed) (this.statusLed.material as THREE.MeshBasicMaterial).color.set(healthLed(enclosure.hardwareHealth, this.showHealth));
    if (this.bayLeds) {
      this.bayLedOrder.forEach((bay, index) => this.bayLeds!.setColorAt(index, new THREE.Color(this.bayColor(bay))));
      if (this.bayLeds.instanceColor) this.bayLeds.instanceColor.needsUpdate = true;
    }
    this.controllerNodes.forEach((node, moduleId) => {
      const led = this.moduleLeds.get(`controller:${moduleId}`);
      if (led) (led.material as THREE.MeshBasicMaterial).color.set(nodeLed(node, this.showHealth));
    });
    portsByNode.forEach((ports) => ports.forEach((port) => {
      const led = this.portLeds.get(port.uuid);
      if (led) (led.material as THREE.MeshBasicMaterial).color.set(this.showHealth ? PORT_COLORS[port.state] : OFF_LED);
    }));
  }

  public enclosureBox(): LocalBox {
    return { center: new THREE.Vector3(0, 0, -this.depth / 2), size: new THREE.Vector3(this.width, this.height, this.depth) };
  }

  public bayBox(bay: number): LocalBox | null {
    const rect = this.bayLookup.get(bay);
    if (!rect) return null;
    return { center: this.frontPosition(rect, 0.001), size: new THREE.Vector3(rect.w * MM, rect.h * MM, 0.016) };
  }

  public moduleBox(moduleId: string): LocalBox | null {
    if (moduleId.startsWith("port:")) {
      const target = this.pickables.find((object) => (object.userData.pick as PickInfo | undefined)?.moduleId === moduleId);
      if (!target) return null;
      return { center: target.position.clone(), size: new THREE.Vector3(0.014, 0.012, 0.008) };
    }
    const rect = this.moduleLookup.get(moduleId);
    if (!rect) return null;
    return { center: this.rearPosition(rect, -this.depth - 0.003), size: new THREE.Vector3(rect.w * MM, rect.h * MM, 0.012) };
  }
}
