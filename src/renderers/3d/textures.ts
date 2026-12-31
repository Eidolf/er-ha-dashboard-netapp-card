import * as THREE from "three";

function canvas(width: number, height: number): { canvas: HTMLCanvasElement; ctx: CanvasRenderingContext2D } {
  const element = document.createElement("canvas");
  element.width = width;
  element.height = height;
  const ctx = element.getContext("2d");
  if (!ctx) throw new Error("2D canvas context unavailable");
  return { canvas: element, ctx };
}

function finish(texture: THREE.CanvasTexture, colorData: boolean): THREE.CanvasTexture {
  texture.colorSpace = colorData ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  texture.anisotropy = 4;
  texture.needsUpdate = true;
  return texture;
}

/** EIA-310 style mounting rail: three square holes per rack unit and U numbers. */
export function createRailTexture(rackUnits: number, withNumbers: boolean): THREE.CanvasTexture {
  const pxPerU = 48;
  const { canvas: element, ctx } = canvas(64, rackUnits * pxPerU);
  ctx.fillStyle = "#9aa1a9";
  ctx.fillRect(0, 0, element.width, element.height);
  for (let u = 0; u < rackUnits; u += 1) {
    const top = u * pxPerU;
    ctx.fillStyle = "#7d848c";
    ctx.fillRect(0, top + pxPerU - 1, element.width, 1);
    ctx.fillStyle = "#0b0d10";
    [0.17, 0.5, 0.83].forEach((fraction) => {
      const cy = top + fraction * pxPerU;
      ctx.fillRect(withNumbers ? 30 : 22, cy - 5, 11, 11);
    });
    if (withNumbers) {
      ctx.fillStyle = "#f8fafc";
      ctx.font = "bold 17px sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(String(rackUnits - u), 14, top + pxPerU / 2);
    }
  }
  return finish(new THREE.CanvasTexture(element), true);
}

/** Perforated sheet metal used for vents and rack doors. */
export function createPerforationTexture(): THREE.CanvasTexture {
  const { canvas: element, ctx } = canvas(64, 64);
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, 64, 64);
  ctx.fillStyle = "#000000";
  for (let row = 0; row < 4; row += 1) {
    for (let column = 0; column < 4; column += 1) {
      const offset = row % 2 ? 8 : 0;
      ctx.beginPath();
      ctx.arc(column * 16 + 8 + offset, row * 16 + 8, 5, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  const texture = finish(new THREE.CanvasTexture(element), false);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  return texture;
}

export function createUnknownBayTexture(): THREE.CanvasTexture {
  const { canvas: element, ctx } = canvas(64, 64);
  ctx.fillStyle = "#999999";
  ctx.fillRect(0, 0, 64, 64);
  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = 8;
  for (let x = -64; x <= 64; x += 16) {
    ctx.beginPath();
    ctx.moveTo(x, 64);
    ctx.lineTo(x + 64, 0);
    ctx.stroke();
  }
  const texture = finish(new THREE.CanvasTexture(element), false);
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(3, 1);
  return texture;
}

export interface LabelOptions {
  width?: number;
  height?: number;
  background?: string;
  color?: string;
  font?: string;
  align?: CanvasTextAlign;
  vertical?: boolean;
}

/** Printed label / silkscreen text. */
export function createLabelTexture(lines: string[], options: LabelOptions = {}): THREE.CanvasTexture {
  const width = options.width ?? 512;
  const height = options.height ?? 64;
  const { canvas: element, ctx } = canvas(width, height);
  if (options.background) {
    ctx.fillStyle = options.background;
    ctx.fillRect(0, 0, width, height);
  } else {
    ctx.clearRect(0, 0, width, height);
  }
  if (options.vertical) {
    ctx.translate(width / 2, height / 2);
    ctx.rotate(-Math.PI / 2);
    ctx.translate(-height / 2, -width / 2);
  }
  const drawWidth = options.vertical ? height : width;
  const drawHeight = options.vertical ? width : height;
  ctx.fillStyle = options.color ?? "#e2e8f0";
  ctx.font = options.font ?? `600 ${Math.round(drawHeight / (lines.length + 0.6))}px "Segoe UI", Roboto, sans-serif`;
  ctx.textAlign = options.align ?? "center";
  ctx.textBaseline = "middle";
  const x = ctx.textAlign === "left" ? drawHeight * 0.2 : ctx.textAlign === "right" ? drawWidth - drawHeight * 0.2 : drawWidth / 2;
  lines.forEach((line, index) => {
    ctx.fillText(line, x, ((index + 0.5) / lines.length) * drawHeight, drawWidth * 0.94);
  });
  return finish(new THREE.CanvasTexture(element), true);
}

/**
 * Raised datacenter floor: 600 mm tiles that fade out radially so the floor blends into the card.
 * `sizeM` is the edge length of the floor plane in metres; the rack footprint is centred on a tile seam.
 */
export function createFloorTexture(sizeM: number, tileM = 0.6): THREE.CanvasTexture {
  const px = 1024;
  const { canvas: element, ctx } = canvas(px, px);
  const scale = px / sizeM;
  ctx.fillStyle = "#1a2029";
  ctx.fillRect(0, 0, px, px);
  ctx.strokeStyle = "#2c3440";
  ctx.lineWidth = 2;
  const half = px / 2;
  for (let offset = 0; offset <= half; offset += tileM * scale) {
    [half - offset, half + offset].forEach((position) => {
      ctx.beginPath();
      ctx.moveTo(position, 0);
      ctx.lineTo(position, px);
      ctx.moveTo(0, position);
      ctx.lineTo(px, position);
      ctx.stroke();
    });
  }
  const fade = ctx.createRadialGradient(half, half, px * 0.08, half, half, half);
  fade.addColorStop(0, "rgba(0,0,0,1)");
  fade.addColorStop(0.55, "rgba(0,0,0,0.75)");
  fade.addColorStop(1, "rgba(0,0,0,0)");
  ctx.globalCompositeOperation = "destination-in";
  ctx.fillStyle = fade;
  ctx.fillRect(0, 0, px, px);
  return finish(new THREE.CanvasTexture(element), true);
}

/** Seven-segment style shelf ID display. */
export function createDigitDisplayTexture(text: string): THREE.CanvasTexture {
  const { canvas: element, ctx } = canvas(64, 96);
  ctx.fillStyle = "#14090a";
  ctx.fillRect(0, 0, 64, 96);
  ctx.fillStyle = "#ff8a3d";
  ctx.font = "bold 44px 'Courier New', monospace";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(text.slice(-2), 32, 50, 60);
  return finish(new THREE.CanvasTexture(element), true);
}
