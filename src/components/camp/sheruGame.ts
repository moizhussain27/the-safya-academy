/* Sheru Bhai's runner: a small canvas game with three worlds. It knows nothing
   about React; the page listens through the callbacks. Units: the stage is
   always 500 high, and as wide as its shape allows. */

export const WORLD_IDS = ["scratch", "python", "roblox"] as const;
export type WorldId = (typeof WORLD_IDS)[number];
export type GameEvent = "jump" | "coin" | "hit";
/** Coins to collect in each world, in the order of WORLD_IDS. */
export const COINS = [5, 8, 12];

interface Callbacks {
  onEvent: (e: GameEvent) => void;
  onCoins: (inWorld: number) => void;
  onWorld: (i: number) => void;
  onWin: () => void;
}

type Item = { kind: "coin" | "monster"; x: number; y: number; done?: boolean };
type Bit = { x: number; y: number; vx: number; vy: number; life: number; color: string; size: number; text?: string };

const A = "/assets/camp/";
const GROUND = 410;
const SPEED = [265, 300, 335];
const JUMP = 830;
const GRAVITY = 2050;
const CONFETTI = ["#FFD43B", "#FF7A1A", "#1D5BF0", "#5FE39A", "#FFFFFF"];

const SRC: Record<WorldId, Record<"stand" | "run" | "run2" | "fly" | "monster" | "world", string>> = {
  scratch: { stand: "sheru-scratch-stand.svg", run: "sheru-scratch-run.svg", run2: "sheru-scratch-run2.svg", fly: "sheru-scratch-fly.svg", monster: "monster-scratch.svg", world: "world-scratch.svg" },
  python: { stand: "sheru-python-stand.webp", run: "sheru-python-run.webp", run2: "sheru-python-run.webp", fly: "sheru-python-fly.webp", monster: "monster-python.svg", world: "world-python.svg" },
  roblox: { stand: "sheru-roblox-stand.webp", run: "sheru-roblox-run.webp", run2: "sheru-roblox-run2.webp", fly: "sheru-roblox-fly.webp", monster: "monster-roblox.svg", world: "world-roblox.svg" },
};

export class SheruGame {
  private ctx: CanvasRenderingContext2D;
  private img: Record<string, HTMLImageElement> = {};
  private raf = 0;
  private last = 0;
  private w = 800;
  private scale = 1;
  private mode: "idle" | "run" | "win" = "idle";
  private world = 0;
  private t = 0;
  private dist = 0;
  private y = 0; // height above the ground
  private vy = 0;
  private coins = 0;
  private hurt = 0;
  private calm = 0; // no new items right after a world change
  private next = 0;
  private turn = 0;
  private items: Item[] = [];
  private bits: Bit[] = [];

  constructor(private canvas: HTMLCanvasElement, private cb: Callbacks, private still: boolean) {
    this.ctx = canvas.getContext("2d")!;
    this.resize();
  }

  /** Fetches the pictures. Called when the game is close to the screen, so the page itself opens light. */
  loadArt() {
    for (const id of WORLD_IDS) this.load(id);
  }

  private load(id: WorldId) {
    for (const file of Object.values(SRC[id])) {
      if (this.img[file]) continue;
      const im = new Image();
      im.onload = () => { if (!this.raf) this.draw(); };
      im.src = A + file;
      this.img[file] = im;
    }
  }

  resize() {
    const r = this.canvas.getBoundingClientRect();
    if (!r.height) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    this.canvas.width = Math.round(r.width * dpr);
    this.canvas.height = Math.round(r.height * dpr);
    this.scale = this.canvas.height / 500;
    this.w = this.canvas.width / this.scale;
    this.draw();
  }

  /** Runs only while the stage is on screen. */
  setVisible(on: boolean) {
    cancelAnimationFrame(this.raf);
    this.raf = 0;
    if (!on || (this.still && this.mode === "idle")) { this.draw(); return; }
    this.last = performance.now();
    const loop = (now: number) => {
      this.step(Math.min(0.033, (now - this.last) / 1000));
      this.last = now;
      this.draw();
      this.raf = requestAnimationFrame(loop);
    };
    this.raf = requestAnimationFrame(loop);
  }

  destroy() { cancelAnimationFrame(this.raf); }

  start() {
    this.mode = "run";
    this.bits = [];
    this.enter(this.world);
    this.setVisible(true);
  }

  enter(i: number) {
    this.world = i;
    this.items = [];
    this.coins = 0;
    this.calm = this.mode === "run" ? 1.1 : 0;
    this.next = 0;
    if (this.mode === "win") this.mode = "idle";
    this.cb.onCoins(0);
    if (!this.raf) this.draw();
  }

  jump() {
    if (this.mode !== "run" || this.y > 0) return;
    this.vy = JUMP;
    this.y = 0.1;
    this.cb.onEvent("jump");
  }

  private get px() { return Math.max(96, this.w * 0.24); }

  private spawn() {
    // Coins first, then a monster with a coin above it, and so on.
    const x = this.w + 60;
    if (this.turn++ % 2 === 0) {
      for (let k = 0; k < 3; k++) this.items.push({ kind: "coin", x: x + k * 74, y: 74 });
      this.next = 520;
    } else {
      this.items.push({ kind: "monster", x, y: 0 }, { kind: "coin", x, y: 232 });
      this.next = 430;
    }
  }

  private burst(x: number, y: number, n: number, colors: string[], text?: string) {
    for (let k = 0; k < n; k++) {
      const a = Math.random() * 6.28, v = 90 + Math.random() * 220;
      this.bits.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 120, life: 0.7, color: colors[k % colors.length], size: 5 + Math.random() * 6 });
    }
    if (text) this.bits.push({ x, y: y - 20, vx: 0, vy: -90, life: 0.8, color: "#fff", size: 34, text });
  }

  private step(dt: number) {
    this.t += dt;
    for (const b of this.bits) { b.x += b.vx * dt; b.y += b.vy * dt; if (!b.text) b.vy += 520 * dt; b.life -= dt; }
    this.bits = this.bits.filter((b) => b.life > 0);
    if (this.mode === "win" && !this.still && Math.random() < 0.35) {
      this.bits.push({ x: Math.random() * this.w, y: -10, vx: 30 - Math.random() * 60, vy: 60, life: 1.6, color: CONFETTI[(this.t * 60) % 5 | 0], size: 10 });
    }
    if (this.y > 0) {
      this.y += this.vy * dt;
      this.vy -= GRAVITY * dt;
      if (this.y <= 0) { this.y = 0; this.vy = 0; }
    }
    if (this.mode !== "run") return;

    const move = SPEED[this.world] * dt;
    this.dist += move;
    this.hurt = Math.max(0, this.hurt - dt);
    if (this.calm > 0) this.calm -= dt;
    else if ((this.next -= move) <= 0) this.spawn();

    for (const it of this.items) {
      it.x -= move;
      if (it.done) continue;
      const dx = Math.abs(it.x - this.px);
      if (it.kind === "coin" && dx < 62 && it.y > this.y - 10 && it.y < this.y + 190) {
        it.done = true;
        this.coins++;
        this.burst(it.x, GROUND - it.y, 7, ["#FFD43B", "#FFF1B0"], "+1");
        this.cb.onEvent("coin");
        this.cb.onCoins(this.coins);
        if (this.coins >= COINS[this.world]) { this.levelUp(); return; }
      } else if (it.kind === "monster" && dx < 52 && this.y < 66 && this.hurt <= 0) {
        it.done = true;
        this.hurt = 1;
        this.coins = Math.max(0, this.coins - 1);
        this.burst(it.x, GROUND - 60, 10, ["#8A2BE2", "#fff"], "-1");
        this.cb.onEvent("hit");
        this.cb.onCoins(this.coins);
      }
    }
    this.items = this.items.filter((it) => it.x > -90 && !(it.done && it.kind === "coin"));
  }

  private levelUp() {
    this.burst(this.px, GROUND - 120, this.still ? 0 : 40, CONFETTI);
    if (this.world === WORLD_IDS.length - 1) {
      this.mode = "win";
      this.items = [];
      this.cb.onWin();
      return;
    }
    this.enter(this.world + 1);
    this.cb.onWorld(this.world);
  }

  /* ---------- Drawing ---------- */
  private draw() {
    const { ctx, w } = this;
    const id = WORLD_IDS[this.world];
    ctx.setTransform(this.scale, 0, 0, this.scale, 0, 0);
    ctx.clearRect(0, 0, w, 500);

    // Sky: every second Roblox tile is mirrored, so the joins never show. The
    // other two join by themselves, and mirrored code could not be read.
    const sky = this.img[SRC[id].world];
    if (sky?.complete && sky.naturalWidth) {
      const off = this.dist * 0.22;
      for (let k = Math.floor(off / 800); k * 800 - off < w; k++) {
        ctx.save();
        ctx.translate(k * 800 - off, 0);
        if (k % 2 && id === "roblox") { ctx.translate(800, 0); ctx.scale(-1, 1); }
        ctx.drawImage(sky, 0, 0, 801, 500);
        ctx.restore();
      }
    }
    this.ground(id);

    for (const it of this.items) {
      if (it.kind === "coin") { if (!it.done) this.coin(it.x, GROUND - it.y, id); } else {
        const m = this.img[SRC[id].monster];
        if (!m?.naturalWidth) continue;
        const h = 94, mw = (h * m.naturalWidth) / m.naturalHeight;
        const hop = it.done ? 0 : Math.abs(Math.sin(this.t * 7)) * 7;
        ctx.globalAlpha = it.done ? 0.35 : 1;
        ctx.drawImage(m, it.x - mw / 2, GROUND + 4 - h - hop, mw, h);
        ctx.globalAlpha = 1;
      }
    }
    this.sheru(id);

    for (const b of this.bits) {
      ctx.globalAlpha = Math.min(1, b.life * 2.5);
      ctx.fillStyle = b.color;
      if (b.text) {
        ctx.font = `800 ${b.size}px ${getComputedStyle(this.canvas).fontFamily}`;
        ctx.textAlign = "center";
        ctx.lineWidth = 7; ctx.lineJoin = "round"; ctx.strokeStyle = "#0F1B3D";
        ctx.strokeText(b.text, b.x, b.y); ctx.fillText(b.text, b.x, b.y);
      } else ctx.fillRect(b.x, b.y, b.size, b.size);
    }
    ctx.globalAlpha = 1;
  }

  private ground(id: WorldId) {
    const { ctx, w, dist } = this;
    const rows = (gap: number, f: (x: number) => void) => { for (let x = -(dist % gap) - gap; x < w + gap; x += gap) f(x); };
    const rect = (c: string, x: number, y: number, a: number, b: number) => { ctx.fillStyle = c; ctx.fillRect(x, y, a, b); };
    if (id === "scratch") {
      rect("#4FA83D", 0, GROUND, w, 90); rect("#A5E27C", 0, GROUND, w, 13);
      rows(130, (x) => { rect("#3F8F30", x, 446, 46, 9); rect("#3F8F30", x + 64, 470, 30, 9); });
    } else if (id === "python") {
      rect("#0A1040", 0, GROUND, w, 90); rect("#3DE8FF", 0, GROUND - 2, w, 5);
      ctx.strokeStyle = "rgba(61,232,255,.5)"; ctx.lineWidth = 2; ctx.beginPath();
      for (const y of [428, 454]) { ctx.moveTo(0, y); ctx.lineTo(w, y); }
      rows(90, (x) => { ctx.moveTo(x, GROUND); ctx.lineTo(x + (x - w / 2) * 0.45, 500); });
      ctx.stroke();
    } else {
      rect("#6FE0A0", 0, GROUND - 18, w, 24); rect("#2FA968", 0, GROUND + 6, w, 84);
      rows(150, (x) => { rect("#FFB02E", x, GROUND + 34, 70, 10); rect("#FF5A1F", x, GROUND + 44, 70, 46); });
    }
  }

  private coin(x: number, y: number, id: WorldId) {
    const { ctx } = this;
    const turn = this.still ? 1 : Math.max(0.2, Math.abs(Math.cos(this.t * 4 + x * 0.004)));
    ctx.save();
    ctx.translate(x, y);
    if (id === "roblox") { ctx.fillStyle = "#B87900"; ctx.beginPath(); ctx.ellipse(6, 2, 20 * turn, 20, 0, 0, 7); ctx.fill(); }
    ctx.scale(turn, 1);
    ctx.beginPath(); ctx.arc(0, 0, 20, 0, 7);
    ctx.fillStyle = "#FFD43B"; ctx.fill();
    ctx.lineWidth = 5; ctx.strokeStyle = id === "roblox" ? "#E39A00" : id === "python" ? "#FFF6C9" : "#0F1B3D"; ctx.stroke();
    ctx.restore();
  }

  private sheru(id: WorldId) {
    const { ctx, t } = this;
    const air = this.y > 0;
    const run = this.mode === "run" && !air;
    const beat = Math.sin(t * 15);
    const file = air ? SRC[id].fly : run ? (beat > 0 ? SRC[id].run : SRC[id].run2) : SRC[id].stand;
    const im = this.img[file];
    if (!im?.naturalWidth) return;

    const flat = id === "python" && air; // his flying art is drawn lying down
    const h = flat ? 108 : (run ? 172 : 180) * (id === "roblox" ? 1.12 : 1);
    const w = (h * im.naturalWidth) / im.naturalHeight;
    const centre = this.mode === "run" ? this.px : this.w / 2;
    const up = this.y + (run ? Math.abs(beat) * 9 : this.still || this.mode === "run" ? 0 : Math.abs(Math.sin(t * 2.4)) * (this.mode === "win" ? 34 : 5));

    const shade = Math.max(0.35, 1 - this.y / 320);
    ctx.fillStyle = "rgba(15,27,61,.28)";
    ctx.beginPath(); ctx.ellipse(centre, GROUND + 5, 52 * shade, 8 * shade, 0, 0, 7); ctx.fill();

    ctx.save();
    if (this.hurt > 0 && Math.floor(t * 14) % 2) ctx.globalAlpha = 0.35;
    ctx.translate(centre, GROUND + 5 - up - (flat ? 70 : h / 2));
    if (flat) ctx.rotate((-this.vy / JUMP) * 0.42);
    else if (run && id === "python") ctx.rotate(beat * 0.05);
    ctx.drawImage(im, -w / 2, -h / 2, w, h);
    ctx.restore();
  }
}
