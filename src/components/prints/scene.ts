import * as T from "three";

/**
 * A round, dark room. Prints hang on the wall under soft light, a few visitors stand still in front of them.
 * All light is painted into textures, so nothing here needs real-time lighting.
 */
export type Piece = { id: string; ratio: number; url: string };
type Hooks = { onFocus: (i: number) => void; onPick: (i: number) => void };

/** The room grows with the collection, so frames never crowd each other. */
let R = 10;
const WALL = 5, EYE = 1.62, HANG = 1.85, AREA = 3.1;
const TAU = Math.PI * 2;

function canvasTexture(w: number, h: number, draw: (c: CanvasRenderingContext2D) => void) {
  const c = document.createElement("canvas"); c.width = w; c.height = h;
  draw(c.getContext("2d")!);
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4;
  return t;
}

/* Visitors, seen from behind. Drawn in a 200 x 500 box per person. */
const MAN = "M88 58L88 74C74 82 54 86 48 106C41 140 38 196 40 244C41 258 52 260 55 248C58 220 60 190 63 160C62 200 60 250 60 296L65 462C60 467 58 473 60 476L92 476L95 330L100.500 304L106 330L109 476L141 476C143 473 141 467 136 462L141 296C141 250 140 200 138 160C141 190 143 220 146 248C149 260 160 258 161 244C163 196 160 140 153 106C147 86 127 82 113 74L113 58Z";
const WOMAN = "M90 60L89 78C78 85 64 89 60 106C54 136 52 176 54 226C54 240 63 242 66 230C68 206 70 180 74 164C75 186 73 200 70 218C60 270 54 330 50 398C66 406 82 408 86 408L84 462C80 468 79 474 82 476L98 476L99 410L104 410L105 476L121 476C124 474 123 468 119 462L117 408C124 408 138 406 153 398C149 330 142 270 132 218C129 200 127 186 128 164C132 180 134 206 136 230C139 242 148 240 148 226C150 176 148 136 142 106C138 89 124 85 113 78L112 60Z";
type Figure = { kind: "man" | "woman"; x: number; s: number; extra?: "hat" | "pack" | "bun" | "long" };
function drawFigure(c: CanvasRenderingContext2D, f: Figure) {
  c.save(); c.translate(f.x, 490 - 480 * f.s); c.scale(f.s, f.s);
  const g = c.createLinearGradient(0, 0, 0, 480);
  g.addColorStop(0, "#161c17"); g.addColorStop(0.24, "#0a0e0b"); g.addColorStop(0.7, "#050706"); g.addColorStop(1, "#020302");
  c.fillStyle = g;
  c.fill(new Path2D(f.kind === "man" ? MAN : WOMAN));
  c.beginPath(); c.ellipse(100.5, 38, 18.5, 24, 0, 0, TAU); c.fill();
  c.beginPath(); c.ellipse(81.5, 41, 3.2, 6, 0.1, 0, TAU); c.ellipse(119.5, 41, 3.2, 6, -0.1, 0, TAU); if (f.extra !== "long") c.fill();
  if (f.extra === "long") c.fill(new Path2D("M100 11C78 11 74 30 76 52C77 84 72 108 76 134C88 142 114 142 125 134C129 108 124 84 125 52C127 30 122 11 100 11Z"));
  if (f.extra === "bun") { c.beginPath(); c.arc(100.5, 11, 11, 0, TAU); c.fill(); }
  if (f.extra === "hat") c.fill(new Path2D("M80 28C80 4 121 4 121 28C131 31 137 36 135 40C118 46 83 46 66 40C64 36 70 31 80 28Z"));
  if (f.extra === "pack") {
    c.fillStyle = "#121813"; c.beginPath(); c.roundRect(69, 96, 63, 108, 20); c.fill();
    c.strokeStyle = "#232c25"; c.lineWidth = 2; c.beginPath(); c.roundRect(79, 146, 43, 44, 9); c.moveTo(90, 98); c.quadraticCurveTo(100, 84, 111, 98); c.stroke();
  }
  c.restore();
}
const GROUPS: { w: number; people: Figure[] }[] = [
  { w: 200, people: [{ kind: "man", x: 0, s: 1, extra: "hat" }] },
  { w: 310, people: [{ kind: "woman", x: 0, s: 0.94, extra: "long" }, { kind: "man", x: 105, s: 1.01 }] },
  { w: 200, people: [{ kind: "woman", x: 0, s: 0.95, extra: "bun" }] },
  { w: 200, people: [{ kind: "man", x: 0, s: 0.99, extra: "pack" }] },
  { w: 270, people: [{ kind: "woman", x: 0, s: 0.95, extra: "long" }, { kind: "man", x: 122, s: 0.66 }] },
];

const NEAR_FOV = 42, FAR_FOV = 54;
const ease = (t: number) => t * t * (3 - 2 * t);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

export class Museum {
  private renderer: T.WebGLRenderer; private scene = new T.Scene(); private cam = new T.PerspectiveCamera(42, 1, 0.1, 60);
  private step: number; private at = 0; private to = 0; private near = 0; private nearTo = 0;
  private frames: T.Mesh[] = []; private people: T.Mesh[] = []; private prints: T.MeshBasicMaterial[] = []; private asked = new Set<number>();
  private raf = 0; private last = 0; private visible = true; private focus = -1; private trash: { dispose(): void }[] = [];
  private ro: ResizeObserver; private io: IntersectionObserver; private off = new AbortController(); private w = 1; private h = 1;
  private slow = 0; private sharp = Math.min(devicePixelRatio, 1.75);

  constructor(private box: HTMLElement, private pieces: Piece[], private hooks: Hooks) {
    this.step = TAU / pieces.length; R = Math.max(10, (pieces.length * 3.9) / TAU);
    this.renderer = new T.WebGLRenderer({ antialias: true, powerPreference: "low-power" });
    this.renderer.setPixelRatio(this.sharp);
    this.renderer.setClearColor("#050706");
    const el = this.renderer.domElement; el.style.cssText = "display:block;width:100%;height:100%"; el.setAttribute("aria-hidden", "true");
    box.appendChild(el);
    this.build();
    this.ro = new ResizeObserver(() => this.resize()); this.ro.observe(box);
    this.io = new IntersectionObserver(([e]) => { this.visible = e.isIntersecting; if (this.visible) this.run(); }); this.io.observe(box);
    this.resize(); this.pointer();
  }

  private keep<X extends { dispose(): void }>(x: X) { this.trash.push(x); return x; }

  private build() {
    const room = new T.Group();
    const wallTex = this.keep(canvasTexture(8, 256, (c) => {
      const g = c.createLinearGradient(0, 0, 0, 256);
      [[0, "#050706"], [0.2, "#0c120e"], [0.5, "#1c2820"], [0.9, "#141d17"], [0.965, "#0f1612"], [0.97, "#060907"], [1, "#060907"]].forEach(([o, k]) => g.addColorStop(o as number, k as string));
      c.fillStyle = g; c.fillRect(0, 0, 8, 256);
    }));
    const wall = new T.Mesh(this.keep(new T.CylinderGeometry(R, R, WALL, 160, 1, true)), this.keep(new T.MeshBasicMaterial({ map: wallTex, side: T.BackSide })));
    wall.position.y = WALL / 2; room.add(wall);

    const glowTex = this.keep(canvasTexture(256, 320, (c) => {
      c.setTransform(1, 0, 0, 1.22, 0, 0);
      const g = c.createRadialGradient(128, 104, 4, 128, 128, 126);
      g.addColorStop(0, "rgba(226,232,212,.7)"); g.addColorStop(0.42, "rgba(170,190,160,.3)"); g.addColorStop(1, "rgba(120,145,118,0)");
      c.fillStyle = g; c.fillRect(0, 0, 256, 320); c.setTransform(1, 0, 0, 1, 0, 0);
      const top = c.createLinearGradient(0, 0, 0, 90); top.addColorStop(0, "rgba(0,0,0,1)"); top.addColorStop(1, "rgba(0,0,0,0)");
      c.globalCompositeOperation = "destination-out"; c.fillStyle = top; c.fillRect(0, 0, 256, 90);
    }));
    const glowMat = this.keep(new T.MeshBasicMaterial({ map: glowTex, transparent: true, blending: T.AdditiveBlending, depthWrite: false, side: T.BackSide }));
    const arc = 5 / R;
    const glowGeo = this.keep(new T.CylinderGeometry(R - 0.02, R - 0.02, 4.4, 14, 1, true, Math.PI - arc / 2, arc));
    const black = this.keep(new T.MeshBasicMaterial({ color: "#060807" })), mount = this.keep(new T.MeshBasicMaterial({ color: "#dfe1d6" }));
    const lamp = this.keep(new T.MeshBasicMaterial({ color: "#1b231d" })), bulb = this.keep(new T.MeshBasicMaterial({ color: "#f2f3e4" }));
    const lampGeo = this.keep(new T.CylinderGeometry(0.045, 0.06, 0.26, 12)), bulbGeo = this.keep(new T.CircleGeometry(0.048, 16));
    const boxGeo = this.keep(new T.BoxGeometry(1, 1, 1)), plane = this.keep(new T.PlaneGeometry(1, 1));

    this.pieces.forEach((p, i) => {
      const a = i * this.step, g = new T.Group();
      g.position.set(Math.sin(a) * (R - 0.09), HANG, -Math.cos(a) * (R - 0.09)); g.rotation.y = -a;
      const { w, h } = this.size(p), pad = 0.15, rim = 0.045;
      const frame = new T.Mesh(boxGeo, black); frame.scale.set(w + (pad + rim) * 2, h + (pad + rim) * 2, 0.09); frame.userData.i = i;
      const mat = new T.Mesh(plane, mount); mat.scale.set(w + pad * 2, h + pad * 2, 1); mat.position.z = 0.047;
      const m = this.keep(new T.MeshBasicMaterial({ color: "#1a241d" })); const art = new T.Mesh(plane, m); art.scale.set(w, h, 1); art.position.z = 0.05;
      this.prints.push(m); this.frames.push(frame); g.add(frame, mat, art);
      const glow = new T.Mesh(glowGeo, glowMat); glow.position.y = 2.25; glow.rotation.y = -a; glow.renderOrder = 1;
      const l = new T.Group(); l.position.set(Math.sin(a) * (R - 1.7), 4.35, -Math.cos(a) * (R - 1.7)); l.rotation.y = -a;
      const tilt = new T.Group(); tilt.rotation.x = 0.62; const body = new T.Mesh(lampGeo, lamp), b = new T.Mesh(bulbGeo, bulb); b.rotation.x = Math.PI / 2; b.position.y = -0.135; tilt.add(body, b); l.add(tilt);
      room.add(g, glow, l);
    });
    const rail = new T.Mesh(this.keep(new T.TorusGeometry(R - 1.7, 0.018, 6, 128)), lamp); rail.rotation.x = Math.PI / 2; rail.position.y = 4.48; room.add(rail);

    const n = this.pieces.length;
    const spots = [0.52, 2.46, 4.5, 6.55, 9.48, 11.5, 13.53].map((s) => (s / 16) * n);
    spots.forEach((s, k) => {
      const def = GROUPS[k % GROUPS.length];
      const tex = this.keep(canvasTexture(def.w * 2, 1000, (c) => { c.scale(2, 2); def.people.forEach((f) => drawFigure(c, f)); }));
      const mesh = new T.Mesh(plane, this.keep(new T.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false })));
      const H = 1.79, a = s * this.step, r = R - [1.5, 2.5, 1.9][k % 3];
      mesh.scale.set((H * def.w) / 500, H, 1); mesh.position.set(Math.sin(a) * r, H / 2 - 0.02, -Math.cos(a) * r); mesh.renderOrder = 10; mesh.userData.k = k;
      this.people.push(mesh); room.add(mesh);
    });

    // The polished floor: the same room upside down, seen through dark glass.
    const mirror = room.clone(); mirror.scale.y = -1;
    mirror.traverse((o) => { if (o.renderOrder === 10) { o.renderOrder = 2; this.people.push(o as T.Mesh); } });
    const floorTex = this.keep(canvasTexture(256, 256, (c) => {
      const g = c.createRadialGradient(128, 128, 20, 128, 128, 128);
      g.addColorStop(0, "rgba(6,9,7,.96)"); g.addColorStop(0.7, "rgba(7,11,8,.84)"); g.addColorStop(1, "rgba(10,16,12,.5)");
      c.fillStyle = g; c.fillRect(0, 0, 256, 256);
    }));
    const floor = new T.Mesh(this.keep(new T.CircleGeometry(R, 96)), this.keep(new T.MeshBasicMaterial({ map: floorTex, transparent: true, depthWrite: false })));
    floor.rotation.x = -Math.PI / 2; floor.renderOrder = 5;
    this.scene.add(room, mirror, floor);
  }

  private size(p: Piece) { const h = Math.min(Math.sqrt(AREA / p.ratio), 2.05); return { w: h * p.ratio, h }; }

  private load(i: number) {
    const n = this.pieces.length, k = ((i % n) + n) % n;
    if (this.asked.has(k)) return; this.asked.add(k);
    new T.TextureLoader().load(this.pieces[k].url, (t) => {
      if (this.off.signal.aborted) { t.dispose(); return; }
      t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; this.keep(t);
      const m = this.prints[k]; m.map = t; m.color.set("#ffffff"); m.needsUpdate = true; this.run();
    });
  }

  private resize() {
    this.w = this.box.clientWidth || 1; this.h = this.box.clientHeight || 1;
    this.renderer.setSize(this.w, this.h, false); this.cam.aspect = this.w / this.h; this.run();
  }

  private pointer() {
    const o = { signal: this.off.signal }; let down: { x: number; at: number; moved: number } | null = null;
    const el = this.box;
    el.addEventListener("pointerdown", (e) => { if (e.button) return; down = { x: e.clientX, at: this.to, moved: 0 }; }, o);
    addEventListener("pointermove", (e) => {
      if (!down) return; const dx = e.clientX - down.x; down.moved = Math.max(down.moved, Math.abs(dx));
      if (down.moved > 6 && !this.nearTo) { this.to = down.at - (dx / Math.min(this.w, 900)) * 2.6; this.run(); }
    }, o);
    const up = (e: PointerEvent) => {
      if (!down) return; const d = down; down = null;
      if (d.moved > 6) { if (this.nearTo && Math.abs(e.clientX - d.x) > 50) this.go(e.clientX < d.x ? 1 : -1); else this.to = Math.round(this.to); this.run(); return; }
      if (e.type === "pointercancel") return;
      const r = el.getBoundingClientRect(); const ray = new T.Raycaster();
      ray.setFromCamera(new T.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, 1 - ((e.clientY - r.top) / r.height) * 2), this.cam);
      const hit = ray.intersectObjects(this.frames)[0];
      if (hit) { this.toIndex(hit.object.userData.i); this.hooks.onPick(hit.object.userData.i); }
    };
    addEventListener("pointerup", up, o); addEventListener("pointercancel", up, o);
    el.addEventListener("wheel", (e) => { if (Math.abs(e.deltaX) > Math.abs(e.deltaY) && !this.nearTo) { e.preventDefault(); this.to += e.deltaX / 420; clearTimeout(this.settle); this.settle = setTimeout(() => { this.to = Math.round(this.to); this.run(); }, 160); this.run(); } }, { ...o, passive: false });
  }
  private settle: ReturnType<typeof setTimeout> | undefined;

  go(d: number) { this.to = Math.round(this.to) + d; this.run(); }
  toIndex(i: number) { const n = this.pieces.length, c = Math.round(this.to); let d = (((i - c) % n) + n) % n; if (d > n / 2) d -= n; this.to = c + d; this.run(); }
  /** Go straight to a print, without walking past the others. */
  jump(i: number) { this.toIndex(i); this.at = this.to; }
  closer(on: boolean) { this.nearTo = on ? 1 : 0; this.run(); }

  private run() { if (!this.raf) { this.last = performance.now(); this.raf = requestAnimationFrame(this.frame); } }

  private frame = (now: number) => {
    this.raf = 0; const gap = now - this.last, dt = Math.min(gap / 1000, 0.1); this.last = now;
    // Slower device: draw fewer pixels rather than fewer frames.
    if (gap > 26 && gap < 400) this.slow++; else if (this.slow > 0) this.slow--;
    if (this.slow > 14 && this.sharp > 0.8) { this.slow = 0; this.sharp = Math.max(0.8, this.sharp * 0.75); this.renderer.setPixelRatio(this.sharp); this.renderer.setSize(this.w, this.h, false); }
    this.at = lerp(this.at, this.to, 1 - Math.exp(-dt * 3.4)); this.near = lerp(this.near, this.nearTo, 1 - Math.exp(-dt * 3.2));
    if (Math.abs(this.to - this.at) < 0.0004) this.at = this.to; if (Math.abs(this.nearTo - this.near) < 0.0005) this.near = this.nearTo;

    const n = this.pieces.length, k = ((Math.round(this.at) % n) + n) % n;
    if (k !== this.focus) { this.focus = k; this.hooks.onFocus(k); for (let i = -5; i <= 6; i++) this.load(k + i); }

    const a = this.at * this.step, z = ease(this.near), tall = this.cam.aspect < 0.9;
    const s = this.size(this.pieces[k]), half = Math.tan((NEAR_FOV * Math.PI) / 360);
    const panel = matchMedia("(min-width: 64rem)").matches; // order details beside the print, otherwise below it
    const fit = Math.max((s.h + 0.7) / (2 * half * (panel ? 0.92 : 0.55)), (s.w + 0.6) / (2 * half * this.cam.aspect * (panel ? 0.62 : 0.94)));
    const rest = R - (tall ? 7.8 : 6.9); // how far from the middle the visitor stands
    const lag = lerp(Math.asin((tall ? 0.86 : 2.33) / rest), 0, z), rc = lerp(rest, R - fit, z);
    this.cam.position.set(Math.sin(a - lag) * rc, lerp(EYE, HANG, z), -Math.cos(a - lag) * rc);
    const look = a + lerp((tall ? 0.2 : 1) / R, 0, z);
    this.cam.lookAt(Math.sin(look) * R, lerp(1.75, HANG, z), -Math.cos(look) * R);
    this.cam.setViewOffset(this.w, this.h, panel ? this.w * 0.15 * z : 0, panel ? 0 : this.h * 0.17 * z, this.w, this.h);
    this.cam.fov = lerp(tall ? 60 : FAR_FOV, NEAR_FOV, z); this.cam.updateProjectionMatrix();
    for (const p of this.people) {
      p.rotation.y = Math.atan2(this.cam.position.x - p.position.x, this.cam.position.z - p.position.z);
      (p.material as T.MeshBasicMaterial).opacity = 1 - z * 0.85;
    }
    this.renderer.render(this.scene, this.cam);
    // Rest when nothing is moving.
    const moving = this.at !== this.to || this.near !== this.nearTo;
    if (moving && this.visible && !this.off.signal.aborted) this.raf = requestAnimationFrame(this.frame);
  };

  dispose() {
    this.off.abort(); cancelAnimationFrame(this.raf); clearTimeout(this.settle); this.ro.disconnect(); this.io.disconnect();
    this.trash.forEach((t) => t.dispose()); this.renderer.dispose(); this.renderer.domElement.remove();
  }
}
