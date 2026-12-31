// أطلس، أسد الأطلس — شخصية 3D أصلية مرسومة ومحرّكة بـ WebGL مباشرة داخل المنصة
// (بدون مكتبات خارجية). الحالات: ترحيب/تفكير/تشجيع/احتفال/تركيز، مع لمس وسحب للتدوير،
// واحترام تقليل الحركة، وبديل SVG واضح إذا تعذّر WebGL.
import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";

export type LionMood = "welcome" | "thinking" | "encourage" | "celebrate" | "focus";

/* ============================ رياضيات مصفوفات صغيرة ============================ */
type Mat = Float32Array;
const ident = (): Mat => new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]);
function mul(a: Mat, b: Mat): Mat {
  const o = new Float32Array(16);
  for (let c = 0; c < 4; c++)
    for (let r = 0; r < 4; r++) {
      let s = 0;
      for (let k = 0; k < 4; k++) s += (a[k * 4 + r] ?? 0) * (b[c * 4 + k] ?? 0);
      o[c * 4 + r] = s;
    }
  return o;
}
const mT = (x: number, y: number, z: number): Mat => {
  const m = ident(); m[12] = x; m[13] = y; m[14] = z; return m;
};
const mRx = (a: number): Mat => {
  const c = Math.cos(a), s = Math.sin(a);
  return new Float32Array([1, 0, 0, 0, 0, c, s, 0, 0, -s, c, 0, 0, 0, 0, 1]);
};
const mRy = (a: number): Mat => {
  const c = Math.cos(a), s = Math.sin(a);
  return new Float32Array([c, 0, -s, 0, 0, 1, 0, 0, s, 0, c, 0, 0, 0, 0, 1]);
};
const mRz = (a: number): Mat => {
  const c = Math.cos(a), s = Math.sin(a);
  return new Float32Array([c, s, 0, 0, -s, c, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]);
};
const mS = (x: number, y: number, z: number): Mat =>
  new Float32Array([x, 0, 0, 0, 0, y, 0, 0, 0, 0, z, 0, 0, 0, 0, 1]);
interface TRS { x?: number; y?: number; z?: number; rx?: number; ry?: number; rz?: number; sx?: number; sy?: number; sz?: number }
function trs(t: TRS): Mat {
  let m = mT(t.x ?? 0, t.y ?? 0, t.z ?? 0);
  if (t.rz) m = mul(m, mRz(t.rz));
  if (t.ry) m = mul(m, mRy(t.ry));
  if (t.rx) m = mul(m, mRx(t.rx));
  const sx = t.sx ?? 1, sy = t.sy ?? t.sx ?? 1, sz = t.sz ?? t.sx ?? 1;
  if (sx !== 1 || sy !== 1 || sz !== 1) m = mul(m, mS(sx, sy, sz));
  return m;
}
function perspective(fov: number, aspect: number, near: number, far: number): Mat {
  const f = 1 / Math.tan(fov / 2), nf = 1 / (near - far);
  return new Float32Array([f / aspect, 0, 0, 0, 0, f, 0, 0, 0, 0, (far + near) * nf, -1, 0, 0, 2 * far * near * nf, 0]);
}

/* ============================ توليد المجسّمات ============================ */
interface Geom { pos: number[]; nor: number[]; idx: number[] }
const geom = (): Geom => ({ pos: [], nor: [], idx: [] });
function quad(g: Geom, a: number, b: number, c: number, d: number) {
  g.idx.push(a, b, c, a, c, d);
}
function sphereGeom(w = 26, h = 19): Geom {
  const g = geom();
  for (let j = 0; j <= h; j++) {
    const v = (j / h) * Math.PI, y = Math.cos(v), r = Math.sin(v);
    for (let i = 0; i <= w; i++) {
      const u = (i / w) * Math.PI * 2, x = r * Math.cos(u), z = r * Math.sin(u);
      g.pos.push(x, y, z); g.nor.push(x, y, z);
    }
  }
  for (let j = 0; j < h; j++)
    for (let i = 0; i < w; i++) {
      const a = j * (w + 1) + i, b = a + w + 1;
      quad(g, a, b, b + 1, a + 1);
    }
  return g;
}
function coneGeom(seg = 12): Geom {
  const g = geom();
  for (let i = 0; i < seg; i++) {
    const a0 = (i / seg) * Math.PI * 2, a1 = ((i + 1) / seg) * Math.PI * 2;
    const base = g.pos.length / 3;
    const nx = Math.cos((a0 + a1) / 2) * 0.8, nz = Math.sin((a0 + a1) / 2) * 0.8;
    g.pos.push(Math.cos(a0), -0.5, Math.sin(a0), Math.cos(a1), -0.5, Math.sin(a1), 0, 0.5, 0);
    g.nor.push(nx, 0.6, nz, nx, 0.6, nz, nx, 0.6, nz);
    g.idx.push(base, base + 1, base + 2);
    const c = g.pos.length / 3;
    g.pos.push(0, -0.5, 0, Math.cos(a1), -0.5, Math.sin(a1), Math.cos(a0), -0.5, Math.sin(a0));
    g.nor.push(0, -1, 0, 0, -1, 0, 0, -1, 0);
    g.idx.push(c, c + 1, c + 2);
  }
  return g;
}
function capsuleGeom(radius: number, len: number, seg = 16): Geom {
  const profile: { r: number; y: number; nr: number; ny: number }[] = [];
  const steps = 7;
  for (let i = 0; i <= steps; i++) {
    const th = -Math.PI / 2 + (i / steps) * (Math.PI / 2);
    profile.push({ r: Math.cos(th) * radius, y: -len / 2 + Math.sin(th) * radius, nr: Math.cos(th), ny: Math.sin(th) });
  }
  profile.push({ r: radius, y: len / 2, nr: 1, ny: 0 });
  for (let i = 1; i <= steps; i++) {
    const th = (i / steps) * (Math.PI / 2);
    profile.push({ r: Math.cos(th) * radius, y: len / 2 + Math.sin(th) * radius, nr: Math.cos(th), ny: Math.sin(th) });
  }
  const g = geom();
  for (const p of profile)
    for (let i = 0; i <= seg; i++) {
      const u = (i / seg) * Math.PI * 2, cu = Math.cos(u), su = Math.sin(u);
      g.pos.push(p.r * cu, p.y, p.r * su);
      g.nor.push(p.nr * cu, p.ny, p.nr * su);
    }
  for (let j = 0; j < profile.length - 1; j++)
    for (let i = 0; i < seg; i++) {
      const a = j * (seg + 1) + i, b = a + seg + 1;
      quad(g, a, b, b + 1, a + 1);
    }
  return g;
}
function torusGeom(R: number, r: number, arcStart = 0, arcLen = Math.PI * 2, uSeg = 36, vSeg = 12): Geom {
  const g = geom();
  for (let j = 0; j <= uSeg; j++) {
    const u = arcStart + (j / uSeg) * arcLen, cu = Math.cos(u), su = Math.sin(u);
    for (let i = 0; i <= vSeg; i++) {
      const v = (i / vSeg) * Math.PI * 2, cv = Math.cos(v), sv = Math.sin(v);
      const cx = R * cu, cy = R * su;
      const nx = cv * cu, ny = cv * su, nz = sv;
      g.pos.push(cx + r * nx, cy + r * ny, r * nz);
      g.nor.push(nx, ny, nz);
    }
  }
  for (let j = 0; j < uSeg; j++)
    for (let i = 0; i < vSeg; i++) {
      const a = j * (vSeg + 1) + i, b = a + vSeg + 1;
      quad(g, a, b, b + 1, a + 1);
    }
  return g;
}
function boxGeom(): Geom {
  const g = geom();
  const faces: { n: number[]; c: number[][] }[] = [
    { n: [0, 0, 1], c: [[-0.5, -0.5, 0.5], [0.5, -0.5, 0.5], [0.5, 0.5, 0.5], [-0.5, 0.5, 0.5]] },
    { n: [0, 0, -1], c: [[0.5, -0.5, -0.5], [-0.5, -0.5, -0.5], [-0.5, 0.5, -0.5], [0.5, 0.5, -0.5]] },
    { n: [1, 0, 0], c: [[0.5, -0.5, 0.5], [0.5, -0.5, -0.5], [0.5, 0.5, -0.5], [0.5, 0.5, 0.5]] },
    { n: [-1, 0, 0], c: [[-0.5, -0.5, -0.5], [-0.5, -0.5, 0.5], [-0.5, 0.5, 0.5], [-0.5, 0.5, -0.5]] },
    { n: [0, 1, 0], c: [[-0.5, 0.5, 0.5], [0.5, 0.5, 0.5], [0.5, 0.5, -0.5], [-0.5, 0.5, -0.5]] },
    { n: [0, -1, 0], c: [[-0.5, -0.5, -0.5], [0.5, -0.5, -0.5], [0.5, -0.5, 0.5], [-0.5, -0.5, 0.5]] },
  ];
  for (const f of faces) {
    const base = g.pos.length / 3;
    for (const c of f.c) { g.pos.push(c[0] ?? 0, c[1] ?? 0, c[2] ?? 0); g.nor.push(f.n[0] ?? 0, f.n[1] ?? 0, f.n[2] ?? 0); }
    quad(g, base, base + 1, base + 2, base + 3);
  }
  return g;
}
function starGeom(points = 8): Geom {
  // نجمة زليج ثمانية مسطّحة بعمق صغير
  const g = geom();
  const ring: number[][] = [];
  for (let i = 0; i < points * 2; i++) {
    const r = i % 2 === 0 ? 1 : 0.55;
    const a = (i / (points * 2)) * Math.PI * 2 - Math.PI / 2;
    ring.push([r * Math.cos(a), r * Math.sin(a)]);
  }
  const d = 0.16;
  for (const z of [d, -d]) {
    const center = g.pos.length / 3;
    g.pos.push(0, 0, z); g.nor.push(0, 0, z > 0 ? 1 : -1);
    for (const p of ring) { g.pos.push(p[0] ?? 0, p[1] ?? 0, z); g.nor.push(0, 0, z > 0 ? 1 : -1); }
    for (let i = 0; i < ring.length; i++) {
      const a = center + 1 + i, b = center + 1 + ((i + 1) % ring.length);
      if (z > 0) g.idx.push(center, a, b); else g.idx.push(center, b, a);
    }
  }
  for (let i = 0; i < ring.length; i++) {
    const p = ring[i] ?? [0, 0], q = ring[(i + 1) % ring.length] ?? [0, 0];
    const base = g.pos.length / 3;
    const mx = ((p[0] ?? 0) + (q[0] ?? 0)) / 2, my = ((p[1] ?? 0) + (q[1] ?? 0)) / 2;
    const ml = Math.hypot(mx, my) || 1;
    g.pos.push(p[0] ?? 0, p[1] ?? 0, d, q[0] ?? 0, q[1] ?? 0, d, q[0] ?? 0, q[1] ?? 0, -d, p[0] ?? 0, p[1] ?? 0, -d);
    for (let k = 0; k < 4; k++) g.nor.push(mx / ml, my / ml, 0);
    quad(g, base, base + 1, base + 2, base + 3);
  }
  return g;
}
function discGeom(seg = 28): Geom {
  const g = geom();
  g.pos.push(0, 0, 0); g.nor.push(0, 0, 1);
  for (let i = 0; i <= seg; i++) {
    const a = (i / seg) * Math.PI * 2;
    g.pos.push(Math.cos(a), Math.sin(a), 0); g.nor.push(0, 0, 1);
  }
  for (let i = 0; i < seg; i++) g.idx.push(0, i + 1, i + 2);
  return g;
}
function tubeGeom(pts: number[][], radius: number, seg = 10, samples = 26): Geom {
  // منحنى Catmull-Rom للذيل
  const curve: number[][] = [];
  const P = (i: number) => pts[Math.max(0, Math.min(pts.length - 1, i))] ?? [0, 0, 0];
  for (let s = 0; s <= samples; s++) {
    const t = (s / samples) * (pts.length - 1);
    const i = Math.min(pts.length - 2, Math.floor(t)), f = t - i;
    const p0 = P(i - 1), p1 = P(i), p2 = P(i + 1), p3 = P(i + 2);
    const out: number[] = [];
    for (let k = 0; k < 3; k++) {
      const a = p0[k] ?? 0, b = p1[k] ?? 0, c = p2[k] ?? 0, d = p3[k] ?? 0;
      out.push(0.5 * (2 * b + (-a + c) * f + (2 * a - 5 * b + 4 * c - d) * f * f + (-a + 3 * b - 3 * c + d) * f * f * f));
    }
    curve.push(out);
  }
  const g = geom();
  for (let s = 0; s < curve.length; s++) {
    const p = curve[s] ?? [0, 0, 0];
    const q = curve[Math.min(curve.length - 1, s + 1)] ?? p;
    const prev = curve[Math.max(0, s - 1)] ?? p;
    let tx = (q[0] ?? 0) - (prev[0] ?? 0), ty = (q[1] ?? 0) - (prev[1] ?? 0), tz = (q[2] ?? 0) - (prev[2] ?? 0);
    const tl = Math.hypot(tx, ty, tz) || 1; tx /= tl; ty /= tl; tz /= tl;
    // N = cross(T, Z) ، B = cross(T, N)
    let nx = ty * 1 - tz * 0, ny = tz * 0 - tx * 1, nz = 0;
    const nl = Math.hypot(nx, ny, nz);
    if (nl < 0.01) { nx = 1; ny = 0; nz = 0; } else { nx /= nl; ny /= nl; nz /= nl; }
    const bx = ty * nz - tz * ny, by = tz * nx - tx * nz, bz = tx * ny - ty * nx;
    const taper = 1 - (s / (curve.length - 1)) * 0.35;
    for (let i = 0; i <= seg; i++) {
      const a = (i / seg) * Math.PI * 2, ca = Math.cos(a), sa = Math.sin(a);
      const ox = nx * ca + bx * sa, oy = ny * ca + by * sa, oz = nz * ca + bz * sa;
      g.pos.push((p[0] ?? 0) + ox * radius * taper, (p[1] ?? 0) + oy * radius * taper, (p[2] ?? 0) + oz * radius * taper);
      g.nor.push(ox, oy, oz);
    }
  }
  for (let s = 0; s < curve.length - 1; s++)
    for (let i = 0; i < seg; i++) {
      const a = s * (seg + 1) + i, b = a + seg + 1;
      quad(g, a, b, b + 1, a + 1);
    }
  return g;
}

/* ============================ الألوان والوضعيات ============================ */
type RGB = [number, number, number];
const hex = (h: string): RGB => [
  parseInt(h.slice(1, 3), 16) / 255, parseInt(h.slice(3, 5), 16) / 255, parseInt(h.slice(5, 7), 16) / 255,
];
const C = {
  fur: hex("#eda964"), furLight: hex("#f6c887"), cream: hex("#fbeed3"),
  maneA: hex("#c0562f"), maneB: hex("#9c4525"), maneGold: hex("#d9a441"),
  dark: hex("#8a3b1e"), eye: hex("#2e1c0e"), white: hex("#ffffff"),
  green: hex("#14532d"), greenDark: hex("#0e3b26"), gold: hex("#d9a441"),
  mouth: hex("#7a2e1a"), tongue: hex("#e88a7a"), pad: hex("#e8a07a"),
  cheek: hex("#f0a56e"), shadow: hex("#0a2a1b"), page: hex("#fff8ea"),
};

interface Pose {
  headTiltZ: number; headTiltX: number; headY: number; bodyY: number; bodyTiltZ: number;
  armRz: number; armLz: number; armRx: number; armLx: number;
  browY: number; browAngle: number; browAsym: number;
  eyeScaleY: number; eyeOffX: number; eyeOffY: number;
  glasses: number; book: number; bubble: number; confetti: number;
  tailAmp: number; breathAmp: number;
}
const REST: Pose = {
  headTiltZ: 0, headTiltX: 0, headY: 0, bodyY: 0, bodyTiltZ: 0,
  armRz: 0.18, armLz: -0.18, armRx: -0.08, armLx: -0.08,
  browY: 0, browAngle: -0.06, browAsym: 0,
  eyeScaleY: 1, eyeOffX: 0, eyeOffY: 0,
  glasses: 0, book: 0, bubble: 0, confetti: 0, tailAmp: 1, breathAmp: 1,
};
type Mouth = "smile" | "open" | "flat" | "o";
function poseFor(mood: LionMood, t: number, tap: boolean): { pose: Pose; mouth: Mouth } {
  const p: Pose = { ...REST };
  let mouth: Mouth = "smile";
  if (tap && mood !== "focus") {
    p.bodyY = Math.abs(Math.sin(t * 6.2)) * 0.34;
    p.armRz = 2.72 + Math.sin(t * 8) * 0.34;
    p.armLz = -2.72 - Math.sin(t * 8 + 1) * 0.34;
    p.headTiltZ = Math.sin(t * 6.2) * 0.07;
    p.eyeScaleY = 0.22; p.browY = 0.07; p.confetti = 0.7; p.tailAmp = 1.6;
    return { pose: p, mouth: "open" };
  }
  switch (mood) {
    case "welcome":
      p.armRz = 2.7 + Math.sin(t * 6.5) * 0.36;
      p.bodyY = 0.03 + Math.sin(t * 2.4) * 0.035;
      p.headTiltZ = Math.sin(t * 1.8) * 0.05;
      p.browY = 0.04;
      break;
    case "thinking":
      p.headTiltZ = 0.17; p.headTiltX = -0.06; p.headY = 0.02;
      p.armRz = 2.95; p.armRx = -0.3;
      p.eyeOffX = 0.035; p.eyeOffY = 0.04; p.eyeScaleY = 0.85;
      p.browAngle = 0.12; p.browAsym = 0.09; p.bubble = 1; p.tailAmp = 0.55;
      mouth = "o";
      break;
    case "encourage":
      p.headTiltX = 0.1 + Math.sin(t * 2.1) * 0.055;
      p.armRz = 0.68 + Math.sin(t * 2.1) * 0.07;
      p.armLz = -0.68 - Math.sin(t * 2.1) * 0.07;
      p.armRx = -0.55; p.armLx = -0.55;
      p.browAngle = -0.3; p.browY = 0.05;
      p.bodyY = Math.sin(t * 2.1) * 0.02;
      break;
    case "celebrate":
      p.bodyY = Math.abs(Math.sin(t * 5.2)) * 0.4;
      p.armRz = 2.75 + Math.sin(t * 7.2) * 0.32;
      p.armLz = -2.75 - Math.sin(t * 7.2 + 1.2) * 0.32;
      p.headTiltZ = Math.sin(t * 5.2) * 0.08;
      p.eyeScaleY = 0.2; p.browY = 0.08; p.confetti = 1; p.tailAmp = 1.7;
      mouth = "open";
      break;
    case "focus":
      p.headTiltX = 0.08; p.headY = -0.02;
      p.armRz = 0.28; p.armLz = -0.28; p.armRx = -0.78; p.armLx = -0.78;
      p.browAngle = 0.45; p.browY = -0.03;
      p.glasses = 1; p.book = 1; p.tailAmp = 0.3; p.breathAmp = 0.55;
      if (tap) p.headTiltX += Math.sin(t * 9) * 0.05;
      mouth = "flat";
      break;
  }
  return { pose: p, mouth };
}

/* ============================ محرّك WebGL ============================ */
const VERT = `
attribute vec3 aPos; attribute vec3 aNor;
uniform mat4 uMVP; uniform mat3 uNorMat;
varying vec3 vNor; varying vec3 vPos;
void main(){ vNor = uNorMat * aNor; vec4 p = uMVP * vec4(aPos,1.0); vPos = p.xyz; gl_Position = p; }`;
const FRAG = `
precision mediump float;
uniform vec3 uColor; uniform float uAlpha;
varying vec3 vNor; varying vec3 vPos;
void main(){
  vec3 n = normalize(vNor);
  vec3 L = normalize(vec3(-0.45, 0.75, 0.85));
  float diff = max(dot(n, L), 0.0);
  float hemi = 0.5 + 0.5 * n.y;
  vec3 V = vec3(0.0, 0.0, 1.0);
  vec3 H = normalize(L + V);
  float spec = pow(max(dot(n, H), 0.0), 28.0) * 0.16;
  float rim = pow(1.0 - max(dot(n, V), 0.0), 3.0) * 0.14;
  vec3 col = uColor * (0.52 + 0.34 * hemi + 0.55 * diff) + spec + rim * vec3(1.0, 0.85, 0.6);
  gl_FragColor = vec4(col, uAlpha);
}`;
const PVERT = `
attribute vec3 aPos; attribute vec3 aCol;
uniform mat4 uMVP; uniform float uSize;
varying vec3 vCol;
void main(){ vCol = aCol; vec4 p = uMVP * vec4(aPos,1.0); gl_PointSize = uSize / max(0.1,-p.z) * 7.0; gl_Position = p; }`;
const PFRAG = `
precision mediump float;
uniform float uAlpha; varying vec3 vCol;
void main(){ vec2 d = gl_PointCoord - 0.5; if (dot(d,d) > 0.25) discard; gl_FragColor = vec4(vCol, uAlpha); }`;

interface Mesh { vbo: WebGLBuffer; nbo: WebGLBuffer; ibo: WebGLBuffer; count: number }
interface Part { mesh: Mesh; color: RGB; mat: Mat; alpha: number }

class LionScene {
  private gl: WebGLRenderingContext;
  private prog: WebGLProgram;
  private pprog: WebGLProgram;
  private loc: Record<string, number | WebGLUniformLocation | null> = {};
  private ploc: Record<string, number | WebGLUniformLocation | null> = {};
  private meshes: Record<string, Mesh> = {};
  private raf = 0;
  private running = true;
  private visible = true;
  private last = performance.now();
  private start = performance.now();
  mood: LionMood = "welcome";
  private pose: Pose = { ...REST };
  private mouth: Mouth = "smile";
  private tapUntil = 0;
  private dragTarget = 0;
  private dragCurrent = 0;
  dragging = false;
  private reduced: boolean;
  private confettiPos: Float32Array;
  private confettiCol: Float32Array;
  private confettiSpeed: Float32Array;
  private confettiVbo: WebGLBuffer | null = null;
  private confettiCbo: WebGLBuffer | null = null;
  private sizePx = 150;
  onFail: () => void = () => undefined;

  constructor(private canvas: HTMLCanvasElement, reduced: boolean) {
    this.reduced = reduced;
    const gl = canvas.getContext("webgl", { alpha: true, antialias: true, depth: true });
    if (!gl) throw new Error("no webgl");
    this.gl = gl;
    canvas.addEventListener("webglcontextlost", (e) => { e.preventDefault(); this.onFail(); });
    this.prog = this.makeProgram(VERT, FRAG);
    this.pprog = this.makeProgram(PVERT, PFRAG);
    for (const n of ["aPos", "aNor"]) this.loc[n] = gl.getAttribLocation(this.prog, n);
    for (const n of ["uMVP", "uNorMat", "uColor", "uAlpha"]) this.loc[n] = gl.getUniformLocation(this.prog, n);
    for (const n of ["aPos", "aCol"]) this.ploc[n] = gl.getAttribLocation(this.pprog, n);
    for (const n of ["uMVP", "uSize", "uAlpha"]) this.ploc[n] = gl.getUniformLocation(this.pprog, n);
    this.meshes = {
      sphere: this.upload(sphereGeom()),
      cone: this.upload(coneGeom()),
      arm: this.upload(capsuleGeom(0.19, 0.66)),
      brow: this.upload(capsuleGeom(0.045, 0.2, 10)),
      flatMouth: this.upload(capsuleGeom(0.032, 0.16, 10)),
      scarf: this.upload(torusGeom(0.8, 0.185, 0, Math.PI * 2, 40, 14)),
      glasses: this.upload(torusGeom(0.245, 0.033, 0, Math.PI * 2, 32, 10)),
      smile: this.upload(torusGeom(0.17, 0.034, Math.PI, Math.PI, 24, 10)),
      oMouth: this.upload(torusGeom(0.07, 0.03, 0, Math.PI * 2, 20, 10)),
      box: this.upload(boxGeom()),
      star: this.upload(starGeom()),
      disc: this.upload(discGeom()),
      tail: this.upload(tubeGeom([[0, 0, 0], [0.62, 0.12, -0.06], [0.94, 0.72, 0], [0.88, 1.32, 0.06]], 0.095)),
    };
    const N = 46;
    this.confettiPos = new Float32Array(N * 3);
    this.confettiCol = new Float32Array(N * 3);
    this.confettiSpeed = new Float32Array(N);
    const palette = [C.gold, C.maneA, C.green, C.cream, C.maneGold];
    for (let i = 0; i < N; i++) {
      this.confettiPos[i * 3] = (Math.random() * 2 - 1) * 1.85;
      this.confettiPos[i * 3 + 1] = -1.2 + Math.random() * 3.9;
      this.confettiPos[i * 3 + 2] = 0.7 + Math.random() * 0.9;
      const c = palette[i % palette.length] ?? C.gold;
      this.confettiCol[i * 3] = c[0]; this.confettiCol[i * 3 + 1] = c[1]; this.confettiCol[i * 3 + 2] = c[2];
      this.confettiSpeed[i] = 0.45 + Math.random() * 0.7;
    }
    this.confettiVbo = gl.createBuffer();
    this.confettiCbo = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, this.confettiCbo);
    gl.bufferData(gl.ARRAY_BUFFER, this.confettiCol, gl.STATIC_DRAW);
    gl.enable(gl.DEPTH_TEST);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
    this.loop = this.loop.bind(this);
    this.raf = requestAnimationFrame(this.loop);
  }
  private makeProgram(vs: string, fs: string): WebGLProgram {
    const gl = this.gl;
    const compile = (type: number, src: string) => {
      const sh = gl.createShader(type);
      if (!sh) throw new Error("shader");
      gl.shaderSource(sh, src); gl.compileShader(sh);
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(sh) ?? "shader");
      return sh;
    };
    const prog = gl.createProgram();
    if (!prog) throw new Error("program");
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, vs));
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, fs));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error("link");
    return prog;
  }
  private upload(g: Geom): Mesh {
    const gl = this.gl;
    const mk = (data: Float32Array | Uint16Array, target: number) => {
      const buf = gl.createBuffer();
      if (!buf) throw new Error("buffer");
      gl.bindBuffer(target, buf);
      gl.bufferData(target, data, gl.STATIC_DRAW);
      return buf;
    };
    return {
      vbo: mk(new Float32Array(g.pos), gl.ARRAY_BUFFER),
      nbo: mk(new Float32Array(g.nor), gl.ARRAY_BUFFER),
      ibo: mk(new Uint16Array(g.idx), gl.ELEMENT_ARRAY_BUFFER),
      count: g.idx.length,
    };
  }
  resize(sizePx: number) {
    this.sizePx = sizePx;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const px = Math.max(2, Math.round(sizePx * dpr));
    if (this.canvas.width !== px || this.canvas.height !== px) {
      this.canvas.width = px; this.canvas.height = px;
    }
    this.gl.viewport(0, 0, px, px);
    if (this.reduced) this.render(0.8, 0);
  }
  setMood(m: LionMood) {
    this.mood = m;
    if (this.reduced) { this.snapPose(); this.render(0.8, 0); }
  }
  tap() {
    this.tapUntil = performance.now() + 1150;
    if (this.reduced) {
      this.snapPose(true); this.render(0.8, 0);
      window.setTimeout(() => { this.tapUntil = 0; this.snapPose(); this.render(0.8, 0); }, 900);
    }
  }
  setDrag(y: number) {
    this.dragTarget = Math.max(-0.78, Math.min(0.78, y));
    if (this.reduced) { this.dragCurrent = this.dragTarget; this.render(0.8, 0); }
  }
  releaseDrag() {
    this.dragging = false;
    this.dragTarget = 0;
    if (this.reduced) { this.dragCurrent = 0; this.render(0.8, 0); }
  }
  setVisible(v: boolean) { this.visible = v; }
  dispose() {
    this.running = false;
    cancelAnimationFrame(this.raf);
    const gl = this.gl;
    for (const m of Object.values(this.meshes)) {
      gl.deleteBuffer(m.vbo); gl.deleteBuffer(m.nbo); gl.deleteBuffer(m.ibo);
    }
    gl.deleteBuffer(this.confettiVbo); gl.deleteBuffer(this.confettiCbo);
    gl.getExtension("WEBGL_lose_context")?.loseContext();
  }
  private snapPose(tap = false) {
    const { pose, mouth } = poseFor(this.mood, 0.8, tap);
    this.pose = pose; this.mouth = mouth;
  }
  private loop(now: number) {
    if (!this.running) return;
    this.raf = requestAnimationFrame(this.loop);
    const dt = Math.min(0.05, (now - this.last) / 1000);
    this.last = now;
    if (!this.visible || this.reduced) return;
    const t = (now - this.start) / 1000;
    const tap = now < this.tapUntil;
    const { pose: target, mouth } = poseFor(this.mood, t, tap);
    this.mouth = mouth;
    const k = 1 - Math.exp(-dt * 9);
    const cur = this.pose as unknown as Record<string, number>;
    const tgt = target as unknown as Record<string, number>;
    for (const key of Object.keys(tgt)) cur[key] = (cur[key] ?? 0) + ((tgt[key] ?? 0) - (cur[key] ?? 0)) * k;
    const dk = 1 - Math.exp(-dt * (this.dragging ? 18 : 5));
    this.dragCurrent += (this.dragTarget - this.dragCurrent) * dk;
    this.render(t, dt);
  }
  private render(t: number, dt: number) {
    const gl = this.gl;
    const p = this.pose;
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    const proj = perspective(0.63, 1, 0.1, 30);
    const view = mT(0, -0.02, -7.3);
    const vp = mul(proj, view);
    const root = mul(trs({ y: p.bodyY, ry: this.dragCurrent, rz: p.bodyTiltZ }), ident());
    const parts: Part[] = [];
    const M = this.meshes;
    const add = (mesh: Mesh | undefined, color: RGB, local: TRS, parent: Mat = root, alpha = 1) => {
      if (mesh) parts.push({ mesh, color, mat: mul(parent, trs(local)), alpha });
    };
    const breath = 1 + Math.sin(t * 1.9) * 0.016 * p.breathAmp;
    const blinkPhase = t % 3.6;
    const blink = blinkPhase > 3.42 ? Math.max(0.08, Math.abs(blinkPhase - 3.51) / 0.09) : 1;
    const earTwitch = (() => { const ph = t % 4.9; return ph < 0.28 ? Math.sin((ph / 0.28) * Math.PI) * 0.2 : 0; })();

    // الظل الأرضي
    const shadowScale = 1.55 - p.bodyY * 0.55;
    parts.push({
      mesh: M.disc as Mesh, color: C.shadow, alpha: 0.2 - p.bodyY * 0.12,
      mat: trs({ y: -2.1, rx: -Math.PI / 2, sx: shadowScale, sy: 0.52, sz: 1 }),
    });
    // الذيل
    const tailG = mul(root, trs({ x: 0.72, y: -1.62, z: -0.28, rz: Math.sin(t * 2.1) * 0.13 * p.tailAmp }));
    add(M.tail, C.maneB, {}, tailG);
    add(M.cone, C.dark, { x: 0.88, y: 1.48, z: 0.06, sx: 0.2, sy: 0.42, sz: 0.2, rz: -0.15 }, tailG);
    // الجسم والبطن
    add(M.sphere, C.fur, { y: -1.0, z: -0.05, sx: 0.98 * breath, sy: 1.08, sz: 0.78 });
    add(M.sphere, C.cream, { y: -1.14, z: 0.48, sx: 0.6, sy: 0.82, sz: 0.36 });
    // الكفوف الخلفية
    for (const s of [1, -1]) {
      add(M.sphere, C.fur, { x: 0.88 * s, y: -1.9, z: 0.38, sx: 0.35, sy: 0.2, sz: 0.47 });
      add(M.sphere, C.pad, { x: 0.88 * s, y: -1.93, z: 0.8, sx: 0.17, sy: 0.1, sz: 0.07 });
    }
    // الوشاح المغربي الأخضر + الطرف المتدلي بنجمة زليج
    add(M.scarf, C.green, { y: -0.14, z: 0.16, rx: 1.22, sx: 1, sy: 1, sz: 1 });
    const flap = mul(root, trs({ x: 0.46, y: -0.34, z: 0.74, rz: 0.1 + Math.sin(t * 2.3) * 0.05 + p.bodyY * 0.25 }));
    add(M.box, C.green, { y: -0.36, sx: 0.37, sy: 0.82, sz: 0.1 }, flap);
    add(M.box, C.gold, { y: -0.66, z: 0.01, sx: 0.37, sy: 0.07, sz: 0.11 }, flap);
    add(M.box, C.gold, { y: -0.77, z: 0.01, sx: 0.37, sy: 0.05, sz: 0.11 }, flap);
    add(M.star, C.gold, { y: -0.28, z: 0.07, sx: 0.14 }, flap);
    // الذراعان
    const arm = (side: 1 | -1, rz: number, rx: number) => {
      const g = mul(root, trs({ x: 0.72 * side, y: -0.5, z: 0.42, rz, rx }));
      add(M.arm, C.fur, { y: -0.48 }, g);
      add(M.sphere, C.furLight, { y: -1.04, z: 0.02, sx: 0.25, sy: 0.2, sz: 0.31 }, g);
      add(M.sphere, C.pad, { y: -1.06, z: 0.27, sx: 0.14, sy: 0.17, sz: 0.07 }, g);
    };
    arm(1, p.armRz, p.armRx);
    arm(-1, p.armLz, p.armLx);
    // الكتاب في وضع التركيز
    if (p.book > 0.02) {
      const book = mul(root, trs({ y: -1.38, z: 1.02, rx: -0.28, sx: p.book }));
      for (const s of [1, -1]) {
        add(M.box, C.greenDark, { x: 0.31 * s, ry: -0.3 * s, sx: 0.64, sy: 0.82, sz: 0.055 }, book);
        add(M.box, C.page, { x: 0.3 * s, z: 0.035, ry: -0.3 * s, sx: 0.56, sy: 0.74, sz: 0.04 }, book);
      }
      add(M.star, C.gold, { z: 0.09, sx: 0.16 }, book);
    }
    // الرأس
    const head = mul(root, trs({
      y: 0.55 + p.headY + Math.sin(t * 1.9) * 0.014 * p.breathAmp, z: 0.1,
      rz: p.headTiltZ, rx: p.headTiltX,
    }));
    const manePulse = 1 + Math.sin(t * 1.9) * 0.008 * p.breathAmp;
    add(M.sphere, C.maneB, { y: 0.28, z: -0.3, sx: 1.34 * manePulse, sy: 1.34 * manePulse, sz: 0.42 }, head);
    const petals = 18;
    for (let i = 0; i < petals; i++) {
      const a = (i / petals) * Math.PI * 2;
      add(M.cone, i % 2 ? C.maneB : C.maneA, {
        x: Math.cos(a) * 1.24 * manePulse, y: 0.28 + Math.sin(a) * 1.24 * manePulse, z: -0.16,
        rz: a - Math.PI / 2, sx: 0.36, sy: 0.98, sz: 0.2,
      }, head);
      const a2 = a + Math.PI / petals;
      add(M.cone, C.maneGold, {
        x: Math.cos(a2) * 1.02 * manePulse, y: 0.28 + Math.sin(a2) * 1.02 * manePulse, z: -0.02,
        rz: a2 - Math.PI / 2, sx: 0.3, sy: 0.74, sz: 0.18,
      }, head);
    }
    // الأذنان
    for (const s of [1, -1]) {
      const tw = s === 1 ? earTwitch : 0;
      add(M.sphere, C.fur, { x: 0.8 * s, y: 1.06, z: -0.02, rz: -0.25 * s - tw, sx: 0.27, sy: 0.3, sz: 0.16 }, head);
      add(M.sphere, C.cream, { x: 0.8 * s, y: 1.06, z: 0.1, rz: -0.25 * s - tw, sx: 0.15, sy: 0.17, sz: 0.08 }, head);
    }
    // الوجه
    add(M.sphere, C.fur, { y: 0.22, z: 0.12, sx: 0.94, sy: 0.9, sz: 0.8 }, head);
    for (const s of [1, -1])
      add(M.sphere, C.cheek, { x: 0.52 * s, y: -0.1, z: 0.52, sx: 0.3, sy: 0.26, sz: 0.22 }, head);
    add(M.sphere, C.cream, { y: -0.16, z: 0.64, sx: 0.55, sy: 0.38, sz: 0.37 }, head);
    add(M.sphere, C.dark, { y: 0.04, z: 0.97, sx: 0.23, sy: 0.15, sz: 0.13 }, head);
    add(M.star, C.green, { y: 0.9, z: 0.72, sx: 0.15 }, head);
    // الفم حسب الحالة
    if (this.mouth === "smile") add(M.smile, C.dark, { y: -0.2, z: 0.96 }, head);
    else if (this.mouth === "open") {
      add(M.sphere, C.mouth, { y: -0.32, z: 0.9, sx: 0.21, sy: 0.24, sz: 0.1 }, head);
      add(M.sphere, C.tongue, { y: -0.42, z: 0.96, sx: 0.13, sy: 0.09, sz: 0.06 }, head);
    } else if (this.mouth === "flat") add(M.flatMouth, C.dark, { y: -0.28, z: 0.97, rz: Math.PI / 2 }, head);
    else add(M.oMouth, C.dark, { x: 0.06, y: -0.3, z: 0.96 }, head);
    // العينان والحواجب
    const eyeSY = Math.max(0.06, p.eyeScaleY * blink);
    for (const s of [1, -1]) {
      const ex = 0.37 * s + p.eyeOffX, ey = 0.37 + p.eyeOffY;
      add(M.sphere, C.eye, { x: ex, y: ey, z: 0.82, sx: 0.105, sy: 0.135 * eyeSY, sz: 0.07 }, head);
      if (eyeSY > 0.3)
        add(M.sphere, C.white, { x: ex + 0.04, y: ey + 0.05, z: 0.885, sx: 0.036 }, head);
      const browLift = s === -1 ? p.browAsym : 0;
      add(M.brow, C.dark, {
        x: 0.38 * s, y: 0.63 + p.browY + browLift, z: 0.84,
        rz: (Math.PI / 2) + p.browAngle * s, sx: 1,
      }, head);
    }
    // نظارة التركيز
    if (p.glasses > 0.02) {
      for (const s of [1, -1])
        add(M.glasses, C.greenDark, { x: 0.37 * s, y: 0.37, z: 0.94, sx: p.glasses }, head);
      add(M.flatMouth, C.greenDark, { y: 0.4, z: 0.94, rz: Math.PI / 2, sx: p.glasses, sy: p.glasses * 1.6 }, head);
    }
    // فقاعة التفكير
    if (p.bubble > 0.02) {
      const bob = Math.sin(t * 2.6) * 0.04;
      const bs = p.bubble;
      add(M.sphere, C.white, { x: 1.02, y: 1.12 + bob, z: 0.3, sx: 0.13 * bs }, head);
      add(M.sphere, C.white, { x: 1.32, y: 1.42 + bob, z: 0.3, sx: 0.3 * bs, sy: 0.27 * bs, sz: 0.2 * bs }, head);
      for (let i = -1; i <= 1; i++)
        add(M.sphere, C.maneA, { x: 1.32 + i * 0.15, y: 1.42 + bob + Math.sin(t * 4 + i) * 0.02, z: 0.52, sx: 0.045 * bs }, head);
    }

    // الرسم: المعتم أولًا ثم الشفاف
    gl.useProgram(this.prog);
    const aPos = this.loc.aPos as number, aNor = this.loc.aNor as number;
    gl.enableVertexAttribArray(aPos);
    gl.enableVertexAttribArray(aNor);
    const drawPart = (part: Part) => {
      const mvp = mul(vp, part.mat);
      gl.uniformMatrix4fv(this.loc.uMVP as WebGLUniformLocation, false, mvp);
      const m = part.mat;
      const norMat = new Float32Array([m[0] ?? 1, m[1] ?? 0, m[2] ?? 0, m[4] ?? 0, m[5] ?? 1, m[6] ?? 0, m[8] ?? 0, m[9] ?? 0, m[10] ?? 1]);
      gl.uniformMatrix3fv(this.loc.uNorMat as WebGLUniformLocation, false, norMat);
      gl.uniform3f(this.loc.uColor as WebGLUniformLocation, part.color[0], part.color[1], part.color[2]);
      gl.uniform1f(this.loc.uAlpha as WebGLUniformLocation, part.alpha);
      gl.bindBuffer(gl.ARRAY_BUFFER, part.mesh.vbo);
      gl.vertexAttribPointer(aPos, 3, gl.FLOAT, false, 0, 0);
      gl.bindBuffer(gl.ARRAY_BUFFER, part.mesh.nbo);
      gl.vertexAttribPointer(aNor, 3, gl.FLOAT, false, 0, 0);
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, part.mesh.ibo);
      gl.drawElements(gl.TRIANGLES, part.mesh.count, gl.UNSIGNED_SHORT, 0);
    };
    gl.depthMask(true);
    for (const part of parts) if (part.alpha >= 1) drawPart(part);
    gl.depthMask(false);
    for (const part of parts) if (part.alpha < 1) drawPart(part);
    gl.depthMask(true);
    gl.disableVertexAttribArray(aPos);
    gl.disableVertexAttribArray(aNor);

    // قصاصات الاحتفال
    if (p.confetti > 0.03) {
      const N = this.confettiSpeed.length;
      for (let i = 0; i < N; i++) {
        let y = (this.confettiPos[i * 3 + 1] ?? 0) - dt * (this.confettiSpeed[i] ?? 0.6);
        if (y < -1.6) y = 2.7;
        this.confettiPos[i * 3 + 1] = y;
        this.confettiPos[i * 3] = (this.confettiPos[i * 3] ?? 0) + Math.sin(t * 3 + i * 1.7) * dt * 0.25;
      }
      gl.useProgram(this.pprog);
      const pa = this.ploc.aPos as number, pc = this.ploc.aCol as number;
      gl.enableVertexAttribArray(pa);
      gl.enableVertexAttribArray(pc);
      gl.uniformMatrix4fv(this.ploc.uMVP as WebGLUniformLocation, false, mul(vp, root));
      gl.uniform1f(this.ploc.uSize as WebGLUniformLocation, this.sizePx * 0.11);
      gl.uniform1f(this.ploc.uAlpha as WebGLUniformLocation, Math.min(1, p.confetti));
      gl.bindBuffer(gl.ARRAY_BUFFER, this.confettiVbo);
      gl.bufferData(gl.ARRAY_BUFFER, this.confettiPos, gl.DYNAMIC_DRAW);
      gl.vertexAttribPointer(pa, 3, gl.FLOAT, false, 0, 0);
      gl.bindBuffer(gl.ARRAY_BUFFER, this.confettiCbo);
      gl.vertexAttribPointer(pc, 3, gl.FLOAT, false, 0, 0);
      gl.depthMask(false);
      gl.drawArrays(gl.POINTS, 0, N);
      gl.depthMask(true);
      gl.disableVertexAttribArray(pa);
      gl.disableVertexAttribArray(pc);
    }
  }
}

/* ============================ مكوّن أطلس ============================ */
export function Lion({ mood, size = 150 }: { mood: LionMood; size?: number }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sceneRef = useRef<LionScene | null>(null);
  const dragRef = useRef<{ startX: number; startY: number; rot: number; moved: boolean; at: number } | null>(null);
  const rotRef = useRef(0);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;
    let scene: LionScene;
    try {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      scene = new LionScene(canvas, reduced);
    } catch {
      setFailed(true);
      return;
    }
    scene.onFail = () => setFailed(true);
    sceneRef.current = scene;
    scene.setMood(mood);
    scene.resize(size);
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) scene.setVisible(e.isIntersecting);
    }, { threshold: 0.02 });
    io.observe(wrap);
    return () => {
      io.disconnect();
      scene.dispose();
      sceneRef.current = null;
    };
    // تُبنى الشخصية مرة واحدة؛ الحالة والحجم يُحدَّثان في تأثيرات منفصلة
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => { sceneRef.current?.setMood(mood); }, [mood]);
  useEffect(() => { sceneRef.current?.resize(size); }, [size]);

  if (failed) return <LionSvg mood={mood} size={size} />;

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    dragRef.current = { startX: e.clientX, startY: e.clientY, rot: rotRef.current, moved: false, at: performance.now() };
    const scene = sceneRef.current;
    if (scene) scene.dragging = true;
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const d = dragRef.current;
    if (!d) return;
    const dx = e.clientX - d.startX;
    if (Math.abs(dx) > 6) d.moved = true;
    if (d.moved) {
      rotRef.current = Math.max(-0.78, Math.min(0.78, d.rot + dx * 0.009));
      sceneRef.current?.setDrag(rotRef.current);
    }
  };
  const endPointer = (e: PointerEvent<HTMLDivElement>, cancelled: boolean) => {
    const d = dragRef.current;
    dragRef.current = null;
    const scene = sceneRef.current;
    if (!d || !scene) return;
    if (!cancelled && !d.moved && performance.now() - d.at < 450) scene.tap();
    rotRef.current = 0;
    scene.releaseDrag();
    void e;
  };
  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const scene = sceneRef.current;
    if (!scene) return;
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      scene.tap();
    } else if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
      e.preventDefault();
      rotRef.current = e.key === "ArrowLeft" ? -0.6 : 0.6;
      scene.dragging = true;
      scene.setDrag(rotRef.current);
      window.setTimeout(() => { rotRef.current = 0; scene.releaseDrag(); }, 1100);
    }
  };

  return (
    <div
      ref={wrapRef}
      role="button"
      tabIndex={0}
      aria-label="أطلس، أسد الأطلس ثلاثي الأبعاد ومرشدك في التحضير. المسه ليتفاعل معك، أو اسحبه يمينًا ويسارًا لتدويره"
      className="shrink-0 cursor-grab touch-pan-y select-none rounded-full outline-none focus-visible:ring-4 focus-visible:ring-[var(--gold)] active:cursor-grabbing"
      style={{ width: size, height: size, WebkitTapHighlightColor: "transparent" }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={(e) => endPointer(e, false)}
      onPointerCancel={(e) => endPointer(e, true)}
      onKeyDown={onKeyDown}
    >
      <canvas ref={canvasRef} aria-hidden="true" className="block h-full w-full" />
    </div>
  );
}

/* ============================ بديل SVG عند تعذّر WebGL ============================ */
const MOOD_CLASS: Record<LionMood, string> = {
  welcome: "lion-bob", thinking: "lion-think", encourage: "lion-encourage",
  celebrate: "lion-celebrate", focus: "lion-focus",
};
function manePath(cx: number, cy: number, rOuter: number, rInner: number, points: number): string {
  let d = "";
  for (let i = 0; i < points * 2; i++) {
    const r = i % 2 === 0 ? rOuter : rInner;
    const a = (Math.PI * i) / points - Math.PI / 2;
    d += `${i === 0 ? "M" : "L"}${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)} `;
  }
  return d + "Z";
}
function LionSvg({ mood, size = 150 }: { mood: LionMood; size?: number }) {
  const happy = mood === "celebrate" || mood === "welcome";
  return (
    <svg width={size} height={size} viewBox="0 0 200 200" role="img"
      aria-label="أطلس، أسد الأطلس ومرشدك في التحضير" className={MOOD_CLASS[mood]} style={{ flexShrink: 0 }}>
      <g className="lion-tail">
        <path d="M168 158 Q196 150 192 118" fill="none" stroke="#c0562f" strokeWidth="7" strokeLinecap="round" />
        <circle cx="192" cy="112" r="10" fill="#8a3b1e" />
      </g>
      <path d={manePath(100, 98, 88, 72, 14)} fill="#c0562f" />
      <path d={manePath(100, 98, 76, 63, 14)} fill="#d9a441" opacity="0.85" />
      <circle cx="58" cy="52" r="15" fill="#e8a04c" stroke="#8a3b1e" strokeWidth="3" />
      <circle cx="142" cy="52" r="15" fill="#e8a04c" stroke="#8a3b1e" strokeWidth="3" />
      <ellipse cx="100" cy="102" rx="56" ry="54" fill="#f2c078" />
      <ellipse cx="100" cy="126" rx="34" ry="26" fill="#fbeed3" />
      <path d="M100 56 l3.2 6.8 6.8 3.2 -6.8 3.2 -3.2 6.8 -3.2 -6.8 -6.8 -3.2 6.8 -3.2 Z" fill="#14532d" opacity="0.8" />
      {mood === "focus" && (
        <g stroke="#8a3b1e" strokeWidth="4" strokeLinecap="round"><path d="M62 82 L86 88" /><path d="M138 82 L114 88" /></g>
      )}
      {mood === "thinking" && (
        <g stroke="#8a3b1e" strokeWidth="4" strokeLinecap="round" fill="none"><path d="M62 80 Q74 74 86 80" /><path d="M114 84 L138 84" /></g>
      )}
      {(happy || mood === "encourage") && (
        <g stroke="#8a3b1e" strokeWidth="4" strokeLinecap="round" fill="none">
          <path d="M62 82 Q74 75 86 82" /><path d="M114 82 Q126 75 138 82" />
        </g>
      )}
      {mood === "celebrate" ? (
        <g stroke="#3a2410" strokeWidth="5" strokeLinecap="round" fill="none">
          <path d="M63 100 Q74 90 85 100" /><path d="M115 100 Q126 90 137 100" />
        </g>
      ) : (
        <g className="lion-eyes">
          <ellipse cx="74" cy="98" rx="7" ry={mood === "thinking" ? 6 : 8.5} fill="#3a2410" />
          <ellipse cx="126" cy="98" rx="7" ry={mood === "thinking" ? 6 : 8.5} fill="#3a2410" />
          <circle cx="76.5" cy="95" r="2.4" fill="#fff" /><circle cx="128.5" cy="95" r="2.4" fill="#fff" />
        </g>
      )}
      <path d="M88 116 Q100 110 112 116 Q108 128 100 129 Q92 128 88 116 Z" fill="#8a3b1e" />
      {mood === "celebrate" ? (
        <path d="M84 134 Q100 152 116 134 Q100 142 84 134 Z" fill="#7a2e1a" />
      ) : mood === "thinking" ? (
        <circle cx="104" cy="140" r="4.5" fill="none" stroke="#8a3b1e" strokeWidth="3" />
      ) : mood === "focus" ? (
        <path d="M88 140 Q100 144 112 140" fill="none" stroke="#8a3b1e" strokeWidth="3.5" strokeLinecap="round" />
      ) : (
        <path d="M100 129 Q100 138 90 140 M100 129 Q100 138 110 140" fill="none" stroke="#8a3b1e" strokeWidth="3.5" strokeLinecap="round" />
      )}
      {(mood === "welcome" || mood === "celebrate") && (
        <g className="lion-paw-wave">
          <ellipse cx="166" cy="96" rx="13" ry="17" fill="#f2c078" stroke="#c0562f" strokeWidth="3" transform="rotate(24 166 96)" />
        </g>
      )}
      {mood === "focus" && (
        <g fill="none" stroke="#14532d" strokeWidth="3.5">
          <circle cx="74" cy="98" r="17" /><circle cx="126" cy="98" r="17" /><path d="M91 98 L109 98" />
        </g>
      )}
    </svg>
  );
}

export const LION_LINES: Record<LionMood, string[]> = {
  welcome: [
    "أهلًا بيك! أنا أطلس، أسد الأطلس، غادي نرافقك حتى تنجح في telc.",
    "مرحبًا! اليوم غادي نتدرّبو بحال الامتحان الحقيقي، خطوة بخطوة.",
  ],
  thinking: ["كنفكّر معاك… خد وقتك، التركيز هو السر.", "ممم… قرا السؤال مزيان قبل ما تجاوب."],
  encourage: [
    "ما شي مشكل! الخطأ هنا أحسن من الخطأ نهار الامتحان. شوف الشرح وكمل.",
    "قريب! راجع الشرح، وغادي تثبت المعلومة في دفتر الأخطاء.",
  ],
  celebrate: ["برافو عليك! هكذا كيتصنع النجاح.", "ممتاز! أطلس فخور بيك، كمل بنفس الإيقاع."],
  focus: ["وضع الامتحان: تركيز كامل، والوقت كيدور. بالتوفيق!", "أنا ساكت دابا… الامتحان الحقيقي ما فيهش مساعدة."],
};
