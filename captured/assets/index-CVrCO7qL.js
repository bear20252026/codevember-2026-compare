const __vite__mapDeps = (i, m = __vite__mapDeps, d = (m.f || (m.f = ["assets/panel-DrGfmI8B.js", "assets/post-BYBL58dV.js", "assets/codevember-DZnWM2p0.js", "assets/codevember-BYR8F-_s.css", "assets/webgpu-CSyF2qM9.js", "assets/rng-CXptGRYr.js", "assets/BufferGeometryUtils-CCLN_Tpk.js", "assets/three.module-DuJ7aB0h.js", "assets/lens-BuN8v8Zo.js", "assets/panel-CekO1Wok.js", "assets/values-BVj0PxuC.js", "assets/panel-BSmx9Qao.css", "assets/device-BjAlnH9D.js", "assets/resolution-DeMJQy0C.js"]))) => i.map(i => d[i]);
var Bn = Object.defineProperty;
var Gn = (i, t, s) => t in i ? Bn(i, t, {
  enumerable: !0,
  configurable: !0,
  writable: !0,
  value: s
}) : i[t] = s;
var l = (i, t, s) => Gn(i, typeof t != "symbol" ? t + "" : t, s);
import {
  aR as ft,
  aZ as Dn,
  aM as as,
  W as Ft,
  aQ as J,
  a6 as U,
  u as T,
  a_ as Wn,
  C as st,
  am as Ot,
  X as Jt,
  A as Os,
  d as Ve,
  c as He,
  v as W,
  l as ce,
  i as B,
  al as Ue,
  g as Q,
  o as V,
  p as jt,
  x as X,
  a$ as Vn,
  n as de,
  y as fs,
  m as R,
  b0 as Hn,
  q as ue,
  B as Un,
  Q as gt,
  b1 as $n,
  O as Kn,
  J as Yn,
  af as Xn,
  F as nt,
  z as gs,
  a3 as Vt,
  aL as ts,
  aF as fe,
  $ as $e,
  R as Ke,
  b2 as qs,
  b3 as Zn,
  b4 as Qn,
  b5 as Jn,
  b6 as ti,
  b7 as si,
  b8 as ei,
  aU as Z,
  b9 as ni,
  ba as ii,
  aq as ai,
  j as u,
  s as oi,
  h as ri,
  a as li,
  f as hi,
  b as ci,
  w as di,
  bb as Es,
  bc as os,
  bd as ui,
  r as S,
  aV as fi,
  aW as gi,
  aY as pi
} from "./codevember-DZnWM2p0.js";
import {
  i as mi
} from "./device-BjAlnH9D.js";
import {
  F as Ye,
  w as wi,
  s as Ht,
  f as ge,
  a as xi,
  r as Bs,
  b as bi,
  D as ki,
  L as yi
} from "./post-BYBL58dV.js";
import {
  P as Mi
} from "./resolution-DeMJQy0C.js";
import {
  R as yt
} from "./rng-CXptGRYr.js";
import "./three.module-DuJ7aB0h.js";
const ss = 8,
  E = -6.4,
  O = 6.4,
  $ = -6.4,
  j = 5.4,
  ht = .24,
  pe = 1.9,
  xt = 6.9,
  ct = 6.3,
  Xe = .34,
  tt = .14,
  Et = .12,
  vi = .16,
  F = {
    w: 1,
    d: .42,
    height: .3,
    gapX: .12,
    gapZ: .14
  },
  zi = .36,
  Mt = {
    x: .09,
    z: .07
  },
  Ti = 11,
  Ni = $ + 1.2,
  Ps = {
    width: .3,
    height: .28
  };

function Si() {
  const {
    width: i,
    height: t
  } = Ps, s = xt + .6 - ($ - i), e = (xt + .6 + $ - i) / 2;
  return [{
    x: E - i / 2,
    z: e,
    w: i,
    d: s,
    yaw: 0,
    height: t
  }, {
    x: O + i / 2,
    z: e,
    w: i,
    d: s,
    yaw: 0,
    height: t
  }, {
    x: 0,
    z: $ - i / 2,
    w: O - E,
    d: i,
    yaw: 0,
    height: t
  }]
}
const Pt = [{
    name: "Bands",
    rows: ["ddddddddddd", "ggggggggggg", "ggfgggggfgg", "ggggggggggg", "ggggggggggg"]
  }, {
    name: "Lantern",
    rows: [".....d.....", "....ggg....", "...ggdgg...", "..gggpggg..", "...ggdgg...", "....ggg....", ".....d....."]
  }, {
    name: "Colonnade",
    rows: ["ddddddddddd", "g.g.g.g.g.g", "g.f.g.p.g.f", "g.g.g.g.g.g", "s...s.s...s"]
  }, {
    name: "Gate",
    rows: ["gggpgggpggg", "gdgdgdgdgdg", "ggggggggggg", "...........", "sss..s..sss"]
  }, {
    name: "Prism",
    rows: ["ggggggggggg", ".ggggggggg.", "..gdgdgdg..", "...ggggg...", "....ggg....", ".....f....."]
  }, {
    name: "Lattice",
    rows: ["d.d.d.d.d.d", ".g.g.g.g.g.", "g.f.g.g.f.g", ".g.f.g.f.g.", "g.g.g.g.g.g", ".d.d.d.d.d."]
  }, {
    name: "Keep",
    rows: ["g.ddddddd.g", "g.ggggggg.g", "s.gg...gg.s", "..gg.p.gg..", "s.ggggggg.s", "sss.....sss"]
  }, {
    name: "Hourglass",
    rows: ["ddddddddddd", ".ggggggggg.", "...ggsgg...", "....gfg....", "...ggsgg...", ".ggggggggg.", "ggggggggggg"]
  }, {
    name: "Weave",
    rows: ["dgdgdgdgdgd", "gdgdgdgdgdg", "dgdgdgdgdgd", "...........", "s.s.s.s.s.s"]
  }, {
    name: "Fuse",
    rows: ["ddddddddddd", "fgggggggggf", "gfgggggggfg", "ggfgggggfgg", "gggfgggfggg", "ggggfgfgggg", "gggggfggggg"]
  }, {
    name: "Fireflies",
    rows: ["p...d.d...p", ".g.g.g.g.g.", "..s..p..s..", ".g.g.g.g.g.", "g.p.g.g.p.g"]
  }, {
    name: "Kiln",
    rows: ["ddfdddddfdd", "ggggggggggg", "sgsfsgsfsgs", "ggggggggggg", "gpgggfgggpg", "ggggggggggg"]
  }],
  ps = [640, 400, 720, 500, 420, 560, 660],
  Ze = 460;

function vt(i) {
  const t = (i - 1) % Pt.length;
  return {
    ...Pt[t],
    round: Math.floor((i - 1) / Pt.length)
  }
}

function me(i, t = i) {
  const {
    rows: s,
    round: e
  } = vt(i), a = new yt(t * 7919 + 13).int(0, ps.length - 1), o = [];
  return s.forEach((r, c) => {
    const h = ps[(c + a) % ps.length];
    [...r].forEach((d, g) => {
      let p = d === "g" ? "glass" : d === "d" ? "double" : d === "f" ? "flare" : d === "p" ? "spark" : d === "s" ? "solid" : null;
      if (!p) return;
      e > 0 && c === 0 && p === "glass" && (p = "double");
      const m = (g - (Ti - 1) / 2) * (F.w + F.gapX),
        w = Ni + c * (F.d + F.gapZ);
      o.push({
        id: o.length,
        kind: p,
        row: c,
        column: g,
        x: m,
        z: w,
        w: F.w,
        d: F.d,
        height: p === "solid" ? zi : F.height,
        film: p === "double" ? Ze : h,
        innerFilm: h,
        layers: p === "double" ? 2 : 1,
        rise: 0
      })
    })
  }), o
}
const Zt = i => i.kind !== "solid" && i.layers > 0,
  Qe = (i, t) => i.filter(s => s !== t && Zt(s) && Math.abs(s.row - t.row) <= 1 && Math.abs(s.column - t.column) <= 1);

function bt(i) {
  const t = i.kind === "double" && i.layers === 1;
  return {
    x: i.x,
    z: i.z,
    w: t ? i.w - Mt.x * 2 : i.w,
    d: t ? i.d - Mt.z * 2 : i.d
  }
}
const z = {
    prism: {
      name: "Prism",
      says: "The light splits in three",
      colour: "#c7f0ff",
      lasts: 0,
      weight: 3
    },
    laser: {
      name: "Laser",
      says: "Hold to fire",
      colour: "#ff3b5c",
      lasts: 10,
      weight: 3
    },
    wide: {
      name: "Wide",
      says: "A wider paddle",
      colour: "#58d7ff",
      lasts: 14,
      weight: 3
    },
    slow: {
      name: "Slow",
      says: "The light slows",
      colour: "#9cff7a",
      lasts: 10,
      weight: 2
    },
    hold: {
      name: "Hold",
      says: "The paddle holds the light: click to send it",
      colour: "#ffd23f",
      lasts: 15,
      weight: 2
    },
    lance: {
      name: "Lance",
      says: "The light burns through the glass",
      colour: "#ffffff",
      lasts: 7,
      weight: 2
    },
    burst: {
      name: "Burst",
      says: "The next three hits break their neighbours too",
      colour: "#ff8a2b",
      lasts: 0,
      goes: 3,
      weight: 2
    },
    spectrum: {
      name: "Spectrum",
      says: "The light turns through every colour · points doubled",
      colour: "#d45bff",
      lasts: 12,
      weight: 2
    },
    spare: {
      name: "Spare light",
      says: "A light more",
      colour: "#fff1c9",
      lasts: 0,
      weight: 1
    },
    pane: {
      name: "Pane",
      says: "A pane of glass behind the paddle sends the light back, once",
      colour: "#a8ffe6",
      lasts: 0,
      goes: 1,
      weight: 1.6
    },
    shrink: {
      name: "Shrink",
      says: "A narrower paddle",
      colour: "#6b5bff",
      lasts: 10,
      weight: 1.5,
      bad: !0
    },
    fog: {
      name: "Fog",
      says: "A fog comes in",
      colour: "#8aa0b4",
      lasts: 10,
      weight: 1.5,
      bad: !0
    }
  },
  Ai = Object.keys(z).filter(i => i in z),
  ji = .2,
  Li = 3,
  _t = 2.6,
  et = .17;

function Oi(i, t) {
  const s = Ai.filter(a => a !== t),
    e = s.reduce((a, o) => a + z[o].weight, 0);
  let n = i.next() * e;
  for (const a of s)
    if (n -= z[a].weight, n <= 0) return a;
  return s[s.length - 1]
}
const Ut = {
    rising: 1.6,
    lost: 1.4,
    cleared: 1.8
  },
  kt = {
    first: 5.6,
    wall: .35,
    hit: .05,
    most: 10.5
  },
  _s = 3,
  we = 5,
  Ei = 2.9,
  Pi = 1.25,
  _i = .62,
  Gs = 62 * Math.PI / 180,
  xe = .3,
  Ri = 13,
  Fi = .05,
  Ci = 17,
  Ii = .28,
  qi = 4,
  be = 9,
  Bi = .11,
  Gi = 100,
  ke = {
    broken: 200,
    clean: 300
  },
  ms = 5e3,
  Di = 3,
  Wi = 14;
class Vi {
  constructor(t = {}) {
    l(this, "phase", "rising");
    l(this, "since", 0);
    l(this, "wall", 1);
    l(this, "score", 0);
    l(this, "lights", _s);
    l(this, "bricks");
    l(this, "balls", [Hi()]);
    l(this, "pace", kt.first);
    l(this, "paddle", {
      x: 0,
      want: 0,
      w: pe
    });
    l(this, "chain", 0);
    l(this, "drops", []);
    l(this, "bolts", []);
    l(this, "active", new Map);
    l(this, "events", []);
    l(this, "paused", !1);
    l(this, "dropChance", ji);
    l(this, "wallAfter", t => t + 1);
    l(this, "broken", 0);
    l(this, "walls", 0);
    l(this, "clean", !0);
    l(this, "glass");
    l(this, "longest", 0);
    l(this, "fuses", []);
    l(this, "keys", 0);
    l(this, "trigger", !1);
    l(this, "reload", 0);
    l(this, "heldFor", 0);
    l(this, "seed");
    l(this, "rng");
    l(this, "dropId", 0);
    l(this, "lastDrop");
    l(this, "nextLight", ms);
    l(this, "freed", 0);
    l(this, "few", 0);
    l(this, "helped", !1);
    this.seed = t.seed ?? 1, this.rng = new yt(this.seed * 31 + 7), this.wall = Math.max(1, t.wall ?? 1), this.bricks = me(this.wall, this.seed + this.wall), this.glass = this.left, this.pace = ye(this.wall), this.events.push({
      kind: "wall",
      n: this.wall,
      name: vt(this.wall).name,
      fresh: !0
    }), this.sitOnPaddle()
  }
  get ball() {
    return this.balls[0]
  }
  get speed() {
    return this.pace * (this.has("slow") ? _i : 1)
  }
  has(t) {
    return (this.active.get(t) ?? 0) > 0
  }
  restart(t = 1) {
    this.recount(), this.nextWall(t, !0)
  }
  recount() {
    this.score = 0, this.lights = _s, this.broken = 0, this.walls = 0, this.longest = 0, this.nextLight = ms
  }
  aim(t) {
    this.paddle.want = Me(t, this.paddle.w)
  }
  press() {
    if (this.phase === "over") {
      this.since > .8 && this.restart();
      return
    }
    this.phase === "ready" ? this.launch() : this.phase === "play" && this.letGo()
  }
  launch() {
    if (this.phase !== "ready") return;
    const t = this.ball,
      s = nn(this.paddle.x);
    t.dx = s.dx, t.dz = s.dz, t.held = null, this.go("play"), this.chain = 0, this.events.push({
      kind: "launched"
    })
  }
  get left() {
    return this.bricks.filter(Zt).length
  }
  step(t) {
    if (!(this.paused || t <= 0)) {
      switch (t = Math.min(t, 1 / 20), this.since += t, this.movePaddle(t), this.phase) {
        case "rising": {
          for (const s of this.bricks) {
            const e = s.row * .12;
            s.rise = it((this.since - e) / (Ut.rising - .75), 0, 1)
          }
          if (this.sitOnPaddle(), this.since >= Ut.rising) {
            for (const s of this.bricks) s.rise = 1;
            this.go("ready")
          }
          break
        }
        case "ready":
          this.sitOnPaddle();
          break;
        case "play":
          this.countDown(t), this.fire(t), this.flyBolts(t), this.roll(t), this.fly(t), this.burn(t), this.help(t);
          break;
        case "lost":
          this.ball.x += this.ball.dx * this.speed * t, this.ball.z += this.ball.dz * this.speed * t, this.since >= Ut.lost && (this.lights > 0 ? (this.go("ready"), this.sitOnPaddle()) : (this.go("over"), this.events.push({
            kind: "over"
          })));
          break;
        case "cleared":
          this.roll(t), this.since >= Ut.cleared && this.nextWall(this.wallAfter(this.wall));
          break;
        case "over":
          this.sitOnPaddle();
          break
      }
      for (; this.score >= this.nextLight;) this.nextLight += ms, !(this.lights >= we || this.phase === "over") && (this.lights += 1, this.events.push({
        kind: "light"
      }))
    }
  }
  nextWall(t, s = !1) {
    this.wall = t, this.bricks = me(t, this.seed + t), this.glass = this.left, this.pace = ye(t), this.chain = 0, this.clean = !0, this.few = 0, this.helped = !1, this.clearPlay(), this.go("rising"), this.sitOnPaddle(), this.events.push({
      kind: "wall",
      n: t,
      name: vt(t).name,
      fresh: s
    })
  }
  clearPlay() {
    this.balls = [this.ball], this.ball.hue = 0, this.bolts = [], this.drops = [], this.fuses = [], this.active.clear()
  }
  go(t) {
    this.phase = t, this.since = 0
  }
  get paddleWidth() {
    return this.has("wide") && !this.has("shrink") ? Ei : this.has("shrink") && !this.has("wide") ? Pi : pe
  }
  movePaddle(t) {
    const s = this.paddle;
    s.w += (this.paddleWidth - s.w) * (1 - Math.exp(-t * 8)), this.keys !== 0 && (s.want += this.keys * Ri * t), s.want = Me(s.want, s.w), s.x += (s.want - s.x) * (1 - Math.exp(-t * 22))
  }
  sitOnPaddle() {
    const t = this.ball;
    t.x = this.paddle.x, t.z = ws(), t.dx = 0, t.dz = 0, t.held = 0
  }
  countDown(t) {
    for (const [s, e] of this.active) {
      if (z[s].goes) continue;
      const n = e - t;
      n <= 0 ? this.active.delete(s) : this.active.set(s, n)
    }
  }
  letGo() {
    let t = !1;
    for (const s of this.balls) {
      if (s.held === null) continue;
      const e = en(s.held, this.paddle.w);
      s.dx = e.dx, s.dz = e.dz, s.held = null, t = !0
    }
    this.heldFor = 0, t && this.events.push({
      kind: "launched"
    })
  }
  fire(t) {
    if (this.reload = Math.max(0, this.reload - t), !this.trigger || !this.has("laser") || this.reload > 0 || this.balls.some(a => a.held !== null)) return;
    const s = this.paddle,
      e = j - ht / 2,
      n = [{
        x: s.x - s.w / 2 + .14,
        z: e
      }, {
        x: s.x + s.w / 2 - .14,
        z: e
      }];
    this.bolts.push(...n), this.reload = Ii, this.events.push({
      kind: "fired",
      bolts: n
    })
  }
  flyBolts(t) {
    const s = [];
    for (const e of this.bolts) {
      if (e.z -= Ci * t, e.z < $) continue;
      const n = this.bricks.find(a => a.layers > 0 && a.rise >= 1 && Ui(e.x, e.z, bt(a)));
      if (!n) {
        s.push(e);
        continue
      }
      if (n.kind !== "solid" && this.breakBox(n, e.x, e.z, 0, -1), this.phase !== "play") return
    }
    this.bolts = s
  }
  roll(t) {
    const s = this.paddle,
      e = [];
    for (const n of this.drops) n.z += _t * t, n.roll += _t * t / et, this.phase === "play" && Math.abs(n.z - j) < ht / 2 + et && Math.abs(n.x - s.x) < s.w / 2 + et ? this.take(n.kind, n.x) : n.z < xt + .5 && e.push(n);
    this.drops = e
  }
  take(t, s) {
    const e = z[t];
    if (this.events.push({
        kind: "caught",
        power: t,
        x: s
      }), this.score += 30, t === "prism") {
      this.split();
      return
    }
    if (t === "spare") {
      this.lights = Math.min(we, this.lights + 1);
      return
    }
    t === "wide" && this.active.delete("shrink"), t === "shrink" && this.active.delete("wide"), this.active.set(t, e.goes ?? e.lasts)
  }
  split() {
    const t = this.balls.find(e => e.held === null) ?? this.balls[0],
      s = [];
    for (const [e, n] of [
        [.42, 1],
        [-.42, 2]
      ]) {
      if (this.balls.length + s.length >= be) break;
      let a = t.dx * Math.cos(e) - t.dz * Math.sin(e),
        o = t.dx * Math.sin(e) + t.dz * Math.cos(e);
      t.held !== null && (a = Math.sin(e), o = -Math.cos(e)), s.push({
        x: t.x,
        z: t.z,
        dx: a,
        dz: o,
        held: null,
        hue: n
      })
    }
    this.balls.push(...s), this.events.push({
      kind: "split"
    })
  }
  fly(t) {
    const s = this.speed,
      e = Math.max(1, Math.ceil(s * t / Fi)),
      n = t / e;
    for (let a = 0; a < e; a++) {
      for (const r of this.balls) {
        if (r.held !== null) {
          r.x = this.paddle.x + r.held, r.z = ws();
          continue
        }
        if (r.x += r.dx * s * n, r.z += r.dz * s * n, this.offRails(r), this.offPaddle(r), this.offPane(r), this.offBricks(r), this.phase !== "play") return
      }
      const o = this.balls.filter(r => r.z > xt);
      if (o.length === this.balls.length) {
        this.lights -= 1, this.clean = !1, this.balls = [o[0]], this.bolts = [], this.drops = [], this.fuses = [], this.active.clear(), this.go("lost"), this.events.push({
          kind: "lost"
        });
        return
      }
      o.length && (this.balls = this.balls.filter(r => r.z <= xt))
    }
    this.balls.some(a => a.held !== null) && (this.heldFor += t, this.heldFor > qi && this.letGo())
  }
  offRails(t) {
    tn(t) && this.events.push({
      kind: "bounce",
      on: "rail",
      x: t.x,
      z: t.z
    })
  }
  offPaddle(t) {
    const s = this.paddle;
    if (t.dz <= 0) return;
    const e = ns(t.x, t.z, tt, {
      x: s.x,
      z: j,
      w: s.w,
      d: ht
    });
    if (e) {
      if (e.nz < -.5)
        if (this.has("hold")) t.held = it(t.x - s.x, -s.w / 2, s.w / 2), t.z = ws(), t.dx = 0, t.dz = 0;
        else {
          const n = sn((t.x - s.x) / es(s.w), t.x);
          t.dx = n.dx, t.dz = n.dz, t.z = dt
        }
      else Rt(t, e);
      this.chain = 0, this.events.push({
        kind: "bounce",
        on: "paddle",
        x: t.x,
        z: t.z
      })
    }
  }
  offPane(t) {
    if (t.dz <= 0 || t.z < ct - tt || !this.has("pane")) return;
    const s = this.speed;
    this.events.push({
      kind: "pane",
      x: t.x,
      vx: t.dx * s,
      vz: t.dz * s
    }), t.z = ct - tt, t.dz = -t.dz, Je(t), this.active.delete("pane")
  }
  offBricks(t) {
    let s = null;
    for (const o of this.bricks) {
      if (o.layers <= 0 || o.rise < 1) continue;
      const r = ns(t.x, t.z, tt, bt(o));
      r && (!s || r.depth > s.hit.depth) && (s = {
        brick: o,
        hit: r
      })
    }
    if (!s) return;
    const {
      brick: e,
      hit: n
    } = s;
    if (t.dx * n.nx + t.dz * n.nz >= 0) return;
    const a = {
      dx: t.dx,
      dz: t.dz
    };
    if (e.kind === "solid") {
      Rt(t, n), this.events.push({
        kind: "bounce",
        on: "solid",
        x: t.x,
        z: t.z
      });
      return
    }
    this.has("lance") || Rt(t, n), this.pace = Math.min(kt.most, this.pace + kt.hit), this.breakBox(e, t.x, t.z, a.dx, a.dz)
  }
  breakBox(t, s, e, n, a) {
    this.shatter(t, s, e, n, a, !1), this.maybeDrop(t.x, t.z);
    const o = this.active.get("burst") ?? 0;
    o > 0 && (o <= 1 ? this.active.delete("burst") : this.active.set("burst", o - 1), this.setOff(t)), this.settle()
  }
  shatter(t, s, e, n, a, o) {
    this.chain += 1, this.longest = Math.max(this.longest, this.chain);
    const r = o ? 0 : Math.min(Gi, 10 * (this.chain - 1)),
      c = bt(t),
      h = t.kind === "double" && t.layers === 2 ? t.film : t.innerFilm;
    t.layers -= 1, this.broken += 1;
    const g = ((t.kind === "double" && t.layers === 1 ? 80 : 50) + r) * (this.has("spectrum") ? 2 : 1);
    this.score += g;
    const p = this.speed;
    this.events.push({
      kind: "broke",
      brick: t,
      film: h,
      box: c,
      x: s,
      z: e,
      vx: n * p,
      vz: a * p,
      points: g,
      fused: o
    }), t.kind === "flare" ? (this.setOff(t), this.events.push({
      kind: "flared",
      x: t.x,
      z: t.z,
      film: h
    })) : t.kind === "spark" && this.free(t)
  }
  setOff(t) {
    for (const s of Qe(this.bricks, t)) this.fuses.some(e => e.brick === s) || this.fuses.push({
      brick: s,
      from: t,
      left: Bi
    })
  }
  burn(t) {
    if (!this.fuses.length) return;
    for (const e of this.fuses) e.left -= t;
    const s = this.fuses.filter(e => e.left <= 0);
    this.fuses = this.fuses.filter(e => e.left > 0);
    for (const {
        brick: e,
        from: n
      }
      of s) {
      if (!Zt(e)) continue;
      const a = e.x - n.x,
        o = e.z - n.z,
        r = Math.hypot(a, o) || 1;
      this.shatter(e, e.x - a / r * .3, e.z - o / r * .3, a / r, o / r, !0)
    }
    this.settle()
  }
  free(t) {
    if (this.events.push({
        kind: "freed",
        x: t.x,
        z: t.z
      }), this.balls.length >= be) return;
    const s = (this.rng.next() * 2 - 1) * .8;
    this.balls.push({
      x: t.x,
      z: t.z,
      dx: Math.sin(s),
      dz: Math.cos(s),
      held: null,
      hue: 1 + this.freed++ % 2
    })
  }
  settle() {
    if (this.phase !== "play" || this.left > 0) return;
    this.balls = [this.balls[0]], this.fuses = [], this.walls += 1;
    const t = ke.broken + (this.clean ? ke.clean : 0);
    this.score += t, this.go("cleared"), this.events.push({
      kind: "cleared",
      bonus: t,
      clean: this.clean
    })
  }
  help(t) {
    if (this.helped || this.phase !== "play") return;
    const s = this.bricks.filter(Zt);
    if (s.length > Di || (this.few += t, this.few < Wi || this.has("laser"))) return;
    this.helped = !0;
    const e = s[0];
    if (!e) return;
    const n = {
      id: this.dropId++,
      kind: "laser",
      x: e.x,
      z: e.z,
      roll: 0
    };
    this.drops.push(n), this.events.push({
      kind: "dropped",
      drop: n
    })
  }
  maybeDrop(t, s) {
    if (this.drops.length >= Li || this.rng.next() > this.dropChance) return;
    const e = Oi(this.rng, this.lastDrop);
    this.lastDrop = e;
    const n = {
      id: this.dropId++,
      kind: e,
      x: t,
      z: s,
      roll: 0
    };
    this.drops.push(n), this.events.push({
      kind: "dropped",
      drop: n
    })
  }
}

function Rt(i, t) {
  const s = i.dx * t.nx + i.dz * t.nz;
  s < 0 && (i.dx -= 2 * s * t.nx, i.dz -= 2 * s * t.nz), i.x += t.nx * (t.depth + .001), i.z += t.nz * (t.depth + .001), Je(i)
}

function Je(i) {
  const t = Math.hypot(i.dx, i.dz) || 1;
  let s = i.dx / t,
    e = i.dz / t;
  Math.abs(e) < xe && (e = Math.sign(e || -1) * xe, s = Math.sign(s || 1) * Math.sqrt(1 - e * e)), i.dx = s, i.dz = e
}

function tn(i) {
  const t = tt;
  let s = !1;
  return i.x < E + t && i.dx < 0 ? (i.x = E + t, i.dx = -i.dx, s = !0) : i.x > O - t && i.dx > 0 && (i.x = O - t, i.dx = -i.dx, s = !0), i.z < $ + t && i.dz < 0 && (i.z = $ + t, i.dz = -i.dz, s = !0), s
}
const dt = j - ht / 2 - tt,
  es = i => i / 2 + tt;

function sn(i, t = 1) {
  const s = it(i, -1, 1),
    e = Math.sign(s || t || 1) * Math.max(.1, Math.abs(s) * Gs);
  return {
    dx: Math.sin(e),
    dz: -Math.cos(e)
  }
}

function en(i, t) {
  const e = (it(i / es(t), -1, 1) || .15) * Gs;
  return {
    dx: Math.sin(e),
    dz: -Math.cos(e)
  }
}

function nn(i) {
  const s = (it(i / (O - E), -.25, .25) + .12) * Gs * 1.4;
  return {
    dx: Math.sin(s),
    dz: -Math.cos(s)
  }
}
const Hi = () => ({
    x: 0,
    z: 0,
    dx: 0,
    dz: 0,
    held: 0,
    hue: 0
  }),
  ws = () => dt - .03,
  ye = i => Math.min(kt.most, kt.first + kt.wall * (i - 1)),
  it = (i, t, s) => Math.max(t, Math.min(s, i)),
  Me = (i, t) => it(i, E + t / 2, O - t / 2),
  Ui = (i, t, s) => Math.abs(i - s.x) <= s.w / 2 && Math.abs(t - s.z) <= s.d / 2;

function ns(i, t, s, e) {
  const n = e.w / 2,
    a = e.d / 2,
    o = i - e.x,
    r = t - e.z,
    c = it(o, -n, n),
    h = it(r, -a, a),
    d = o - c,
    g = r - h,
    p = d * d + g * g;
  if (p > s * s) return null;
  if (p > 1e-12) {
    const f = Math.sqrt(p);
    return {
      nx: d / f,
      nz: g / f,
      depth: s - f
    }
  }
  const m = n - Math.abs(o),
    w = a - Math.abs(r);
  return m < w ? {
    nx: Math.sign(o || 1),
    nz: 0,
    depth: m + s
  } : {
    nx: 0,
    nz: Math.sign(r || 1),
    depth: w + s
  }
}
const $i = 3,
  xs = 2.4,
  bs = .08,
  ve = 9,
  ze = .82,
  Ki = .09,
  $t = 17,
  Yi = .06,
  Xi = [.5, 1.1],
  Zi = .35,
  Qi = 1.6,
  ks = j - ht / 2 - et,
  Te = .15,
  Ji = .12,
  ta = .14,
  sa = 2.6;
class ea {
  constructor(t = 1) {
    l(this, "rng");
    l(this, "clock", 0);
    l(this, "seen", new WeakMap);
    l(this, "plan", null);
    l(this, "acting", null);
    l(this, "hand", 0);
    l(this, "launch", null);
    l(this, "carry", null);
    l(this, "want", 0);
    this.rng = new yt(t * 977 + 3)
  }
  pickWall(t) {
    for (;;) {
      const s = this.rng.int(0, Pt.length - 1),
        n = (s < 3 || this.rng.next() < .55 ? 1 : 0) * Pt.length + s + 1;
      if (n !== t) return n
    }
  }
  drive(t, s) {
    if (!(t.paused || s <= 0)) {
      switch (this.clock += s, t.trigger = t.phase === "play" && t.has("laser"), t.phase) {
        case "ready":
          this.ready(t);
          break;
        case "play":
          this.play(t);
          break;
        case "over":
          t.since > sa && t.restart(this.pickWall(t.wall)), this.toward(0, t, s);
          return;
        default:
          this.launch = null, this.plan = this.acting = null, this.want = this.want * .98;
          break
      }
      this.toward(this.want, t, s)
    }
  }
  toward(t, s, e) {
    const n = $t * e;
    this.hand += Math.max(-n, Math.min(n, t - this.hand)), s.aim(this.hand), s.keys = 0
  }
  ready(t) {
    if (this.plan = this.acting = null, !this.launch) {
      let s = {
        x: 0,
        score: -1 / 0
      };
      for (let a = -4.5; a <= 4.5; a += 1.5) {
        const o = nn(a),
          r = Yt({
            x: a,
            z: dt,
            ...o
          }, t.speed, Kt(t.bricks), !1, xs),
          c = r.broke + (r.behind ? 2 : 0) + this.rng.next();
        c > s.score && (s = {
          x: a,
          score: c
        })
      }
      const [e, n] = Xi;
      this.launch = {
        x: s.x,
        at: this.clock + e + this.rng.next() * (n - e)
      }
    }
    this.want = this.launch.x, this.clock > this.launch.at && Math.abs(t.paddle.x - this.launch.x) < .15 && (t.press(), this.launch = null)
  }
  play(t) {
    var r;
    this.launch = null;
    let s = null;
    for (const c of t.balls) {
      if (c.held !== null) continue;
      const h = `${c.dx.toFixed(4)} ${c.dz.toFixed(4)} ${t.left}`;
      let d = this.seen.get(c);
      if (!d || d.key !== h || !Number.isFinite(d.path.t) && this.clock - d.at > .4) {
        const p = Kt(t.bricks),
          m = Yt(c, t.speed, p, t.has("lance"));
        d = {
          key: h,
          path: m,
          glass: p,
          at: this.clock
        }, this.seen.set(c, d)
      }
      const g = d.path.t - (this.clock - d.at);
      (!s || g < s.t) && (s = {
        ball: c,
        t: g,
        seen: d
      })
    }
    let e = 1 / 0;
    if (s && Number.isFinite(s.t)) {
      const {
        ball: c,
        t: h,
        seen: d
      } = s;
      e = h, (!this.plan || this.plan.key !== d.key) && (this.plan = {
        key: d.key,
        x: d.path.x,
        off: this.choose(t, c.dx, d.path.x, h, d.glass),
        at: this.clock
      }), this.clock - this.plan.at >= Ki && (this.acting = this.plan)
    } else this.plan = this.acting = null;
    const n = t.paddle;
    let a = this.acting ? this.acting.x - this.acting.off * es(n.w) : t.has("laser") ? this.underGlass(t) : t.ball.x * .6;
    const o = ((r = t.balls.find(c => c.held !== null)) == null ? void 0 : r.held) ?? null;
    if (o !== null) {
      this.carry || (this.carry = {
        x: this.sendFrom(t, o),
        since: this.clock
      });
      const c = this.clock - this.carry.since;
      e < 1 || c > Qi || c > Zi && Math.abs(n.x - this.carry.x) < .15 ? (t.press(), this.carry = null) : a = this.carry.x
    } else this.carry = null;
    a = this.catchOnTheWay(t, a, e), this.want = this.stepRound(t, a, e)
  }
  catchOnTheWay(t, s, e) {
    const n = t.paddle.w / 2 - Ji;
    let a = null;
    for (const o of t.drops) {
      if (z[o.kind].bad) continue;
      const r = (ks - o.z) / _t;
      if (r < 0) continue;
      const c = o.x + Math.max(-n, Math.min(n, s - o.x)),
        h = Math.abs(c - this.hand) / $t,
        d = Math.abs(s - c) / $t;
      h > r + .05 || r + d + Te > e || (!a || r < a.t) && (a = {
        x: c,
        t: r
      })
    }
    return a ? a.x : s
  }
  stepRound(t, s, e) {
    const n = t.paddle,
      a = o => o - n.w / 2 >= E && o + n.w / 2 <= O;
    for (const o of t.drops) {
      if (!z[o.kind].bad) continue;
      const r = (ks - o.z) / _t,
        c = n.w / 2 + et + .12;
      if (r < -.1 || r > 1.4 || Math.abs(s - o.x) >= c) continue;
      const h = [o.x - c, o.x + c].filter(a).sort((d, g) => Math.abs(d - s) - Math.abs(g - s))[0];
      h !== void 0 && (r + .2 + Math.abs(s - h) / $t + Te > e || (s = h))
    }
    return s
  }
  underGlass(t) {
    const s = t.paddle,
      e = s.w / 2 - ta;
    let n = null;
    for (const a of t.bricks)
      if (!(a.kind === "solid" || a.layers <= 0 || a.rise < 1) && na(t.bricks, a.x) === a)
        for (const o of [a.x - e, a.x + e]) {
          if (o - s.w / 2 < E || o + s.w / 2 > O) continue;
          (n === null || Math.abs(o - this.hand) < Math.abs(n - this.hand)) && (n = o)
        }
    return n ?? t.ball.x * .6
  }
  sendFrom(t, s) {
    const e = t.paddle,
      n = en(s, e.w);
    let a = {
      x: e.x,
      score: -1 / 0
    };
    for (let o = E + e.w / 2; o <= O - e.w / 2; o += .8) {
      const r = Yt({
          x: o + s,
          z: dt,
          ...n
        }, t.speed, Kt(t.bricks), t.has("lance"), xs),
        c = r.broke + (r.behind ? 2.5 : 0) - Math.abs(o - e.x) * .05 + this.rng.next() * .4;
      c > a.score && (a = {
        x: o,
        score: c
      })
    }
    return a.x
  }
  choose(t, s, e, n, a) {
    const o = t.paddle,
      r = es(o.w),
      c = Math.max(-ze, (e - (O - o.w / 2)) / r),
      h = Math.min(ze, (e - (E + o.w / 2)) / r);
    if (c > h) return (c + h) / 2;
    const d = t.has("lance");
    let g = {
      off: 0,
      score: -1 / 0
    };
    for (let p = 0; p < ve; p++) {
      const m = c + (h - c) * p / (ve - 1),
        w = sn(m, s),
        f = Yt({
          x: e,
          z: dt,
          ...w
        }, t.speed, Kt(a), d, xs);
      let x = f.broke + (f.behind ? 2.5 : 0) - (f.broke === 0 ? Math.min(f.nearest, 8) * .25 : 0) - m * m * .8 + this.rng.next() * .6;
      x += this.marbles(t, e - m * r, o.w, n), x > g.score && (g = {
        off: m,
        score: x
      })
    }
    return g.off + (this.rng.next() * 2 - 1) * Yi
  }
  marbles(t, s, e, n) {
    let a = 0;
    for (const o of t.drops) {
      const r = (ks - o.z) / _t;
      Math.abs(o.x - s) > e / 2 + et + .1 || (z[o.kind].bad ? r > -.1 && r < n + .4 && (a -= 5) : Math.abs(r - n) < .45 && (a += 3))
    }
    return a
  }
}

function na(i, t) {
  let s = null;
  for (const e of i) {
    if (e.layers <= 0 || e.rise < 1) continue;
    const n = bt(e);
    Math.abs(t - n.x) > n.w / 2 || (!s || e.z > s.z) && (s = e)
  }
  return s
}
const Kt = i => i.filter(t => t.layers > 0 && t.rise >= 1).map(t => ({
  ...t
}));

function Yt(i, t, s, e, n = $i) {
  const a = {
      x: i.x,
      z: i.z,
      dx: i.dx,
      dz: i.dz
    },
    o = tt;
  let r = -1 / 0,
    c = 1 / 0;
  for (const m of s) r = Math.max(r, m.z + m.d / 2), c = Math.min(c, m.z - m.d / 2);
  const h = bs / Math.max(t, .1);
  let d = 0,
    g = !1,
    p = 1 / 0;
  for (let m = 0; m < n; m += h) {
    if (a.x += a.dx * bs, a.z += a.dz * bs, tn(a), a.z - o < r) {
      a.z + o < c && (g = !0);
      let w = null;
      for (const f of s) {
        if (f.layers <= 0) continue;
        f.kind !== "solid" && (p = Math.min(p, Math.hypot(a.x - f.x, a.z - f.z)));
        const x = ns(a.x, a.z, o, bt(f));
        x && (!w || x.depth > w.touch.depth) && (w = {
          brick: f,
          touch: x
        })
      }
      w && a.dx * w.touch.nx + a.dz * w.touch.nz < 0 && (w.brick.kind === "solid" ? Rt(a, w.touch) : (e || Rt(a, w.touch), w.brick.layers -= 1, d += 1, w.brick.kind === "flare" && (d += Qe(s, w.brick).length)))
    }
    if (a.dz > 0 && a.z >= dt) {
      const w = (a.z - dt) / a.dz;
      return {
        t: m,
        x: a.x - a.dx * w,
        broke: d,
        behind: g,
        nearest: p
      }
    }
  }
  return {
    t: 1 / 0,
    x: a.x,
    broke: d,
    behind: g,
    nearest: p
  }
}
const Ne = 36,
  ia = 4.2,
  ys = 23,
  aa = .22,
  Se = 90,
  Ae = .6,
  je = .42,
  oa = .04,
  ra = 4,
  zt = .04,
  la = 1 / 120,
  ha = .5,
  ca = 48;
class da {
  constructor(t = {}) {
    l(this, "loose", []);
    l(this, "glints", []);
    l(this, "landed", []);
    l(this, "clinks", []);
    l(this, "most");
    l(this, "changed", !0);
    l(this, "rng");
    this.rng = new yt(t.seed ?? 5), this.most = t.most ?? 200
  }
  get skidding() {
    return this.loose.some(t => t.down)
  }
  burst(t, s, e, n) {
    const a = this.rng,
      o = Math.hypot(n.vx, n.vz) || 1,
      r = n.vx / o,
      c = n.vz / o,
      h = t.x - t.w / 2,
      d = t.x + t.w / 2,
      g = t.z - t.d / 2,
      p = t.z + t.d / 2,
      m = [{
        ax: h,
        az: g,
        bx: d,
        bz: g,
        nx: 0,
        nz: -1
      }, {
        ax: d,
        az: g,
        bx: d,
        bz: p,
        nx: 1,
        nz: 0
      }, {
        ax: h,
        az: p,
        bx: d,
        bz: p,
        nx: 0,
        nz: 1
      }, {
        ax: h,
        az: g,
        bx: h,
        bz: p,
        nx: -1,
        nz: 0
      }];
    for (const w of m) {
      const f = Math.hypot(w.bx - w.ax, w.bz - w.az);
      for (const [x, y] of ua(f, a)) {
        const v = (x + y) / 2 / f,
          _ = w.ax + (w.bx - w.ax) * v,
          D = w.az + (w.bz - w.az) * v,
          Y = 1 / (1 + Math.hypot(_ - n.x, D - n.z) * 1.6),
          N = a.range(.7, 1.9),
          C = a.range(1.2, 3.4) * Y,
          at = (y - x) / 2 * a.range(.86, .96),
          b = Math.atan2(w.bz - w.az, w.bx - w.ax),
          A = -Math.sin(b) * r + Math.cos(b) * c;
        this.loose.push({
          half: at,
          height: s * a.range(.72, 1),
          peak: a.next() < .5 ? a.range(.06, .26) : a.range(.74, .94),
          jag: a.next() < .45 ? a.range(.1, .32) : 0,
          film: e + a.range(-10, 10),
          x: _,
          y: 0,
          z: D,
          vx: w.nx * N + r * C + a.range(-.4, .4),
          vy: a.range(1.4, 2.6) + Y * 1.3,
          vz: w.nz * N + c * C + a.range(-.4, .4),
          yaw: b,
          tilt: 0,
          roll: 0,
          spinYaw: a.range(-3, 3) / (.5 + at * 3),
          spinTilt: A * 1.6 * Y + a.range(-1.4, 1.4),
          spinRoll: a.range(-1.2, 1.2),
          down: !1,
          age: 0,
          calm: 0,
          going: !1
        })
      }
    }
    for (let w = 0; w < 22; w++) {
      const f = a.range(0, Math.PI * 2),
        x = a.range(.6, 3);
      this.glints.push({
        x: t.x + a.range(-.5, .5) * t.w,
        y: a.range(.05, s),
        z: t.z + a.range(-.5, .5) * t.d,
        vx: Math.cos(f) * x + r * a.range(.5, 2.5),
        vy: a.range(2.5, 7),
        vz: Math.sin(f) * x + c * a.range(.5, 2.5),
        age: 0,
        life: a.range(.35, .85),
        film: e + a.range(-40, 40)
      })
    }
  }
  scatter(t, s, e, n = 11) {
    const a = new yt(n);
    for (let o = 0; o < t; o++) {
      const r = .08 + Math.pow(a.next(), 1.3) * .2,
        c = a.range(0, Math.PI),
        h = a.range(E + .4, O - .4),
        d = a.range(s, e);
      this.landed.push({
        shard: Ms(h, d, c, r, {
          height: .1 + Math.pow(a.next(), 1.5) * .34,
          peak: a.range(.2, .8),
          jag: a.next() < .5 ? a.range(.12, .4) : 0,
          film: a.range(390, 710)
        }),
        sink: 0,
        going: !1,
        broken: !1
      })
    }
    this.changed = !0
  }
  sweep() {
    for (const t of this.loose) t.going = !0;
    for (const t of this.landed) t.broken && (t.going = !0)
  }
  unscatter() {
    this.landed = this.landed.filter(t => t.broken), this.changed = !0
  }
  clear() {
    this.loose = [], this.glints = [], this.landed = [], this.clinks = [], this.changed = !0
  }
  step(t, s = []) {
    if (t <= 0) return;
    const e = Math.min(8, Math.ceil(t / la)),
      n = t / e;
    for (let c = 0; c < e; c++)
      for (const h of this.loose) this.move(h, n, s);
    const a = [];
    for (const c of this.loose) c.calm > .12 || c.age > ra ? this.stand(c) : a.push(c);
    this.loose = a, this.glint(t);
    let o = this.landed.filter(c => !c.going).length - this.most;
    for (const c of this.landed) {
      if (o <= 0) break;
      !c.broken || c.going || (c.going = !0, o--)
    }
    let r = !1;
    for (const c of this.landed) c.going && (c.sink = Math.min(1, c.sink + t * 1.2), r = !0);
    r && (this.landed = this.landed.filter(c => c.sink < 1), this.changed = !0)
  }
  move(t, s, e) {
    if (t.age += s, !t.down) t.vy -= Ne * s, t.y += t.vy * s, t.tilt += t.spinTilt * s, t.roll += t.spinRoll * s, t.y <= 0 && t.vy < 0 && this.meetFloor(t);
    else {
      const n = Math.hypot(t.vx, t.vz);
      let a = 0,
        o = 0;
      if (n > 0) {
        const d = Math.min(n, ia * s),
          g = t.vx / n,
          p = t.vz / n;
        if (t.vx -= g * d, t.vz -= p * d, d < n) {
          const m = Math.cos(t.yaw),
            w = Math.sin(t.yaw);
          a = Se * (-w * g + m * p), o = Se * .6 * (m * g + w * p)
        }
      }
      const r = ys * ys,
        c = 2 * aa * ys;
      t.spinTilt += (a - r * t.tilt - c * t.spinTilt) * s, t.spinRoll += (o - r * t.roll - c * t.spinRoll) * s, t.tilt += t.spinTilt * s, t.roll += t.spinRoll * s, t.spinYaw *= Math.exp(-7 * s);
      const h = n < oa && Math.abs(t.tilt) < .012 && Math.abs(t.roll) < .012 && Math.abs(t.spinTilt) < .2 && Math.abs(t.spinRoll) < .2;
      t.calm = h ? t.calm + s : 0
    }
    t.yaw += t.spinYaw * s, Math.abs(t.tilt) > Ae && (t.tilt = Math.sign(t.tilt) * Ae, t.spinTilt *= -.3), Math.abs(t.roll) > je && (t.roll = Math.sign(t.roll) * je, t.spinRoll *= -.3), t.x += t.vx * s, t.z += t.vz * s, this.knock(t, e)
  }
  meetFloor(t) {
    t.y = 0, this.clink(t, -t.vy);
    const s = Math.cos(t.yaw),
      e = Math.sin(t.yaw),
      n = -e * t.vx + s * t.vz,
      a = s * t.vx + e * t.vz;
    t.spinTilt += n * 2.2, t.spinRoll += a * 1.2, t.vy < -1.6 ? (t.vy *= -.28, t.vx *= .7, t.vz *= .7, t.spinYaw *= .55) : (t.vy = 0, t.down = !0)
  }
  knock(t, s) {
    for (const a of s) {
      const o = ns(t.x, t.z, zt, a);
      if (!o) continue;
      t.x += o.nx * o.depth, t.z += o.nz * o.depth;
      const r = t.vx * o.nx + t.vz * o.nz;
      r < 0 && (this.clink(t, -r), t.vx -= 1.3 * r * o.nx, t.vz -= 1.3 * r * o.nz, t.spinYaw += r * (this.rng.next() - .5) * 6)
    }
    const e = E + zt,
      n = O - zt;
    (t.x < e || t.x > n) && (t.x = Math.max(e, Math.min(n, t.x)), t.vx *= -.3), t.z < $ + zt && (t.z = $ + zt, t.vz *= -.3)
  }
  clink(t, s) {
    s < ha || (this.clinks.length >= ca && this.clinks.shift(), this.clinks.push({
      x: t.x,
      z: t.z,
      hard: s,
      film: t.film
    }))
  }
  stand(t) {
    const s = ss - .2;
    Math.abs(t.x) > s || Math.abs(t.z) > s || (this.landed.push({
      shard: Ms(t.x, t.z, t.yaw, t.half, t),
      sink: 0,
      going: t.going,
      broken: !0
    }), this.changed = !0)
  }
  glint(t) {
    const s = [];
    for (const e of this.glints) e.age += t, !(e.age >= e.life) && (e.vy -= Ne * t, e.x += e.vx * t, e.y += e.vy * t, e.z += e.vz * t, e.y < 0 && (e.y = 0, e.vy *= -.3, e.vx *= .6, e.vz *= .6), s.push(e));
    this.glints = s
  }
  shards() {
    return this.landed.map(({
      shard: t,
      sink: s
    }) => s > 0 ? {
      ...t,
      height: t.height * (1 - s)
    } : t)
  }
  skiddingShards() {
    return this.loose.filter(t => t.down).map(t => Ms(t.x, t.z, t.yaw, t.half, {
      ...t,
      height: t.height * Math.cos(t.tilt) * Math.cos(t.roll)
    }))
  }
}

function ua(i, t) {
  const s = i < .6 ? t.next() < .4 ? 1 : 0 : t.next() < .6 ? 1 : 2,
    e = [0];
  for (let a = 1; a < s; a++) e.push(i * (a + t.range(-.22, .22)) / s);
  e.push(i);
  const n = [];
  for (let a = 0; a < s; a++) n.push([e[a], e[a + 1]]);
  return n
}

function Ms(i, t, s, e, n) {
  const a = Math.cos(s) * e,
    o = Math.sin(s) * e;
  return {
    ax: i - a,
    az: t - o,
    bx: i + a,
    bz: t + o,
    film: n.film,
    height: n.height,
    peak: n.peak,
    jag: n.jag
  }
}
const Ds = i => 1 - Math.pow(1 - i, 3);

function vs(i, t, s) {
  const e = i.x - i.w / 2,
    n = i.x + i.w / 2,
    a = i.z - i.d / 2,
    o = i.z + i.d / 2,
    r = (c, h, d, g) => ({
      ax: c,
      az: h,
      bx: d,
      bz: g,
      film: s,
      height: t,
      peak: Ye,
      jag: 0
    });
  return [r(e, a, n, a), r(n, a, n, o), r(n, o, e, o), r(e, o, e, a)]
}

function fa(i) {
  if (i.kind === "solid" || i.layers <= 0) return [];
  const t = i.height * Ds(i.rise);
  if (t <= .002) return [];
  const s = {
    x: i.x,
    z: i.z,
    w: i.w - Mt.x * 2,
    d: i.d - Mt.z * 2
  };
  if (i.kind === "double") {
    const e = vs(s, t * .86, i.innerFilm);
    return i.layers === 2 ? [...vs(i, t, i.film), ...e] : e
  }
  return vs(i, t, i.film)
}
const Rs = 520,
  Le = {
    ax: E,
    az: ct,
    bx: O,
    bz: ct,
    film: Rs,
    height: Xe,
    peak: Ye,
    jag: 0
  };

function ga(i) {
  return i.filter(t => t.kind === "solid").map(t => ({
    x: t.x,
    z: t.z,
    w: t.w,
    d: t.d,
    yaw: 0,
    height: Math.max(.002, t.height * Ds(t.rise))
  }))
}
const pa = Si(),
  an = 760;

function ma(i, t, s, e = [], n = []) {
  const a = [...i.flatMap(fa), ...n],
    o = s.flatMap(wi),
    r = Math.max(0, an - a.length - o.length);
  return {
    seed: 0,
    shards: [...a, ...[...t, ...e].slice(0, r)],
    blocks: s,
    walls: o,
    halfSize: ss,
    lane: 0
  }
}
const zs = i => [...pa, ...ga(i)],
  wa = .74,
  xa = -.84,
  Oe = .95;

function Tt(i, t, s, e, n) {
  const a = Math.sin(s.tilt),
    o = Math.cos(s.tilt),
    r = -a * s.distance,
    c = t - (o * s.distance + s.at),
    h = -a * r - o * c,
    d = Math.tan(e / 2 * Math.PI / 180);
  return {
    x: i / h / (d * n),
    y: (o * r - a * c) / h / d
  }
}

function ba(i, t, s) {
  const e = $ - Ps.width,
    n = j + .3,
    a = Math.max(O, -E) + Ps.width,
    o = (d, g) => {
      const p = {
          tilt: i,
          distance: d,
          at: g
        },
        m = Tt(0, e, p, t, s),
        w = Tt(a, n, p, t, s),
        f = Tt(a, e, p, t, s);
      return m.y <= wa && Tt(0, n, p, t, s).y >= xa && w.x <= Oe && f.x <= Oe && Tt(0, xt, p, t, s).y > -10
    },
    r = d => {
      let g = 1 / 0,
        p = -1 / 0;
      for (let m = -3; m <= 4; m += .05) o(d, m) && (g = Math.min(g, m), p = Math.max(p, m));
      return g <= p ? (g + p) / 2 : null
    };
  let c = 4,
    h = 80;
  for (let d = 0; d < 24; d++) {
    const g = (c + h) / 2;
    r(g) === null ? c = g : h = g
  }
  return {
    distance: h,
    at: r(h) ?? 0
  }
}
const Ee = 8;
class ka {
  constructor(t) {
    l(this, "group", new ft);
    l(this, "standing");
    l(this, "moving");
    l(this, "sheet");
    l(this, "turn", new Dn(0, 0, 0, "YXZ"));
    l(this, "matrices", []);
    const s = t.glass.material,
      e = () => {
        const n = new Ft(Ht({
          shards: []
        }), s);
        return n.renderOrder = 1, n.visible = !1, this.group.add(n), n
      };
    this.standing = e(), this.moving = e(), this.sheet = e()
  }
  showSheet(t) {
    this.put(this.sheet, Ht({
      shards: t ? [t] : []
    }, 1))
  }
  showStanding(t) {
    this.put(this.standing, Ht({
      shards: t
    }, Ee))
  }
  showMoving(t) {
    if (!t.length && !this.moving.visible) return;
    for (; this.matrices.length < t.length;) this.matrices.push(new as);
    const s = t.map((e, n) => {
      const a = e.half * Math.abs(Math.sin(e.roll));
      return this.turn.set(e.tilt, -e.yaw, -e.roll), this.matrices[n].makeRotationFromEuler(this.turn).setPosition(e.x, e.y + a, e.z), {
        ax: -e.half,
        az: 0,
        bx: e.half,
        bz: 0,
        film: e.film,
        height: e.height,
        peak: e.peak,
        jag: e.jag
      }
    });
    this.put(this.moving, Ht({
      shards: s
    }, Ee, this.matrices))
  }
  put(t, s) {
    t.geometry.dispose(), t.geometry = s, t.visible = s.getAttribute("position").count > 0
  }
  dispose() {
    for (const t of [this.standing, this.moving, this.sheet]) t.geometry.dispose();
    this.group.removeFromParent()
  }
}
const Nt = new U;

function q(i, t, s, e, n, a) {
  const o = 2 * Math.PI * n / 4,
    r = Math.max(a - 2 * n, 0),
    c = Math.PI / 4;
  Nt.copy(t), Nt[e] = 0, Nt.normalize();
  const h = .5 * o / (o + r),
    d = 1 - Nt.angleTo(i) / c;
  return Math.sign(Nt[s]) === 1 ? d * h : r / (o + r) + h + h * (1 - d)
}
class Ws extends J {
  constructor(t = 1, s = 1, e = 1, n = 2, a = .1) {
    const o = n * 2 + 1;
    if (a = Math.min(t / 2, s / 2, e / 2, a), super(1, 1, 1, o, o, o), this.type = "RoundedBoxGeometry", this.parameters = {
        width: t,
        height: s,
        depth: e,
        segments: n,
        radius: a
      }, o === 1) return;
    const r = this.toNonIndexed();
    this.index = null, this.attributes.position = r.attributes.position, this.attributes.normal = r.attributes.normal, this.attributes.uv = r.attributes.uv;
    const c = new U,
      h = new U,
      d = new U(t, s, e).divideScalar(2).subScalar(a),
      g = this.attributes.position.array,
      p = this.attributes.normal.array,
      m = this.attributes.uv.array,
      w = g.length / 6,
      f = new U,
      x = .5 / o;
    for (let y = 0, v = 0; y < g.length; y += 3, v += 2) switch (c.fromArray(g, y), h.copy(c), h.x -= Math.sign(h.x) * x, h.y -= Math.sign(h.y) * x, h.z -= Math.sign(h.z) * x, h.normalize(), g[y + 0] = d.x * Math.sign(c.x) + h.x * a, g[y + 1] = d.y * Math.sign(c.y) + h.y * a, g[y + 2] = d.z * Math.sign(c.z) + h.z * a, p[y + 0] = h.x, p[y + 1] = h.y, p[y + 2] = h.z, Math.floor(y / w)) {
      case 0:
        f.set(1, 0, 0), m[v + 0] = q(f, h, "z", "y", a, e), m[v + 1] = 1 - q(f, h, "y", "z", a, s);
        break;
      case 1:
        f.set(-1, 0, 0), m[v + 0] = 1 - q(f, h, "z", "y", a, e), m[v + 1] = 1 - q(f, h, "y", "z", a, s);
        break;
      case 2:
        f.set(0, 1, 0), m[v + 0] = 1 - q(f, h, "x", "z", a, t), m[v + 1] = q(f, h, "z", "x", a, e);
        break;
      case 3:
        f.set(0, -1, 0), m[v + 0] = 1 - q(f, h, "x", "z", a, t), m[v + 1] = 1 - q(f, h, "z", "x", a, e);
        break;
      case 4:
        f.set(0, 0, 1), m[v + 0] = 1 - q(f, h, "x", "y", a, t), m[v + 1] = 1 - q(f, h, "y", "x", a, s);
        break;
      case 5:
        f.set(0, 0, -1), m[v + 0] = q(f, h, "x", "y", a, t), m[v + 1] = 1 - q(f, h, "y", "x", a, s);
        break
    }
  }
  static fromJSON(t) {
    return new Ws(t.width, t.height, t.depth, t.segments, t.radius)
  }
}
const mt = 96,
  ya = .028;
class Ma {
  constructor(t) {
    l(this, "group", new ft);
    l(this, "own", T(.022));
    l(this, "glow", T(.8));
    l(this, "through", T(.6));
    l(this, "inside", T(.14));
    l(this, "rim", T(.65));
    l(this, "edge", T(.12));
    l(this, "far", T(.5));
    l(this, "farFall", T(.03));
    l(this, "edgeOwn", T(.6));
    l(this, "edgeReach", T(.05));
    l(this, "pool", T(.15));
    l(this, "caught", T(1));
    l(this, "time", T(0));
    l(this, "knee", T(.6));
    l(this, "bounced", T(1));
    l(this, "near", T(2));
    l(this, "nearFall", T(1.2));
    l(this, "flash", T(new Wn(0, 0, 0, 0)));
    l(this, "flashColour", T(new st));
    l(this, "outer");
    l(this, "inner");
    l(this, "films");
    l(this, "lights", new Ot(new Float32Array(mt * 2), 2));
    l(this, "parts", []);
    l(this, "matrix", new as);
    const s = new Ot(new Float32Array(mt), 1),
      e = new Ot(new Float32Array(mt), 1);
    this.films = {
      outer: s,
      inner: e
    };
    const n = (c, h, d) => {
        const g = new Ws(c, h, d, 3, ya);
        return g.translate(0, h / 2, 0), this.parts.push(g), g
      },
      a = {
        w: F.w,
        h: F.height,
        d: F.d
      },
      o = {
        w: F.w - Mt.x * 2,
        h: F.height * .86,
        d: F.d - Mt.z * 2
      },
      r = (c, h, d) => {
        const g = n(c.w, c.h, c.d);
        g.setAttribute("film", h), d && g.setAttribute("caught", d);
        const p = this.makeMaterial(t, c, !!d);
        this.parts.push(p);
        const m = new ts(g, p, mt);
        return m.count = 0, m.renderOrder = 1, m.frustumCulled = !1, this.group.add(m), m
      };
    this.outer = r(a, s, this.lights), this.inner = r(o, e)
  }
  makeMaterial(t, s, e) {
    const n = t.light,
      a = t.halfSize,
      o = Jt("film", "float"),
      r = He,
      c = Ue,
      h = Os(Ve.sub(r)),
      d = n.origin(r.xz),
      g = Os(W(d.x, n.at.y, d.y).sub(r)),
      p = t.direct.map,
      m = t.beams.target.texture,
      w = qn => {
        const he = qn.div(a * 2).add(.5);
        return fe(p, he).rgb.add(fe(m, he).rgb.mul(this.bounced))
      },
      f = ce(n.at.sub(r)),
      x = B(1).add(this.near.div(f.mul(f).mul(this.nearFall).add(1))),
      y = w(r.xz.add(c.xz.mul(.05))).mul(x),
      v = w(r.xz.sub(c.xz.mul(.07))).mul(x),
      _ = Q(g, c),
      D = ge(V(_), o),
      Y = V(Q(h, c)),
      N = ge(Y, o),
      C = xi(N),
      at = jt(B(1).sub(Y), 5).mul(.96).add(.04),
      b = D.mul(D).mul(1.4),
      A = X(Q(Vn(g.negate(), c), h), 0),
      pt = jt(A, 64).mul(6).add(jt(A, 14).mul(.35)).mul(at.mul(2).add(.3)),
      I = de(_.greaterThan(0), b.mul(pt).mul(y), W(0)),
      gn = jt(X(Q(g, h.negate()), 0), 10),
      pn = de(_.lessThan(0), C.mul(v).mul(gn.mul(1.5)), W(0)),
      Ys = n.band(r.xz.sub(n.at.xz)),
      mn = v.mul(Ys).mul(Ys).mul(C),
      wn = X(X(V(c.x), V(c.y)), V(c.z)),
      Ct = B(1).sub(fs(.86, .995, wn)),
      It = N.mul(N),
      xn = R(v, y, .5).mul(R(W(1), C, .5)).mul(this.rim),
      Xs = It.mul(this.own.mul(3)),
      bn = xn.add(Xs).mul(Ct),
      ot = Hn,
      rs = V(c),
      kn = B(s.w / 2).sub(V(ot.x)).add(rs.x),
      yn = B(s.h).sub(ot.y).add(rs.y),
      Mn = B(s.d / 2).sub(V(ot.z)).add(rs.z),
      ls = X(ue(ue(kn, yn), Mn), 0).div(this.edgeReach).negate().exp().mul(B(1).sub(Ct)),
      hs = n.at.xz.sub(r.xz.sub(ot.xz)),
      Zs = Q(hs, hs),
      cs = hs.div(Un(Zs).max(.001)),
      vn = V(cs.x).mul(s.w / 2).add(V(cs.y).mul(s.d / 2)),
      Qs = Q(ot.xz, cs).div(vn),
      zn = fs(-.25, 1, Qs),
      ds = fs(-.25, 1, Qs.negate()),
      Tn = n.colour.mul(n.power).mul(this.far.div(Zs.mul(this.farFall).add(1))),
      Nn = R(v, y, .5).mul(this.edge).add(Tn),
      Js = C.mul(C),
      Sn = Nn.mul(It.mul(zn).add(Js.mul(ds)).mul(ls).add(Js.mul(ds.mul(ds)).mul(this.pool))).mul(this.rim).add(Xs.mul(this.edgeOwn).mul(ls)),
      te = this.flash,
      se = ce(te.xyz.sub(r)),
      An = this.flashColour.mul(te.w.div(se.mul(se).mul(7).add(1))).mul(R(It, W(1), .5)),
      qt = It.mul(this.own.mul(at.mul(4))).add(I.mul(this.glow)).add(pn.mul(this.through)).add(mn.mul(this.inside)).add(bn).add(Sn).add(An),
      Bt = new gt({
        transparent: !0,
        depthWrite: !1,
        side: Xn,
        blending: Yn,
        blendSrc: Kn,
        blendDst: $n
      }),
      jn = X(X(qt.x, qt.y), qt.z),
      ee = qt.div(jn.mul(this.knee).add(1)),
      ne = R(B(.03), B(.16), Ct);
    if (!e) return Bt.colorNode = nt(ee, ne), Bt;
    const Gt = Jt("caught", "vec2"),
      Ln = gs(.5, Gt.x).mul(gs(Gt.x, 1.5)),
      K = gs(1.5, Gt.x),
      us = W(r.x.sub(ot.x), s.h * .5, r.z.sub(ot.z)),
      Dt = us.x.mul(3.1).add(us.z.mul(5.3)),
      Wt = this.time,
      On = W(Vt(Wt.mul(1.3).add(Dt)).mul(s.w / 2 - .2), Vt(Wt.mul(2.9).add(Dt.mul(1.7))).mul(.03), Vt(Wt.mul(2.1).add(Dt.mul(2.3))).mul(s.d / 2 - .14)).mul(K),
      ie = us.add(On).sub(r),
      ae = h.negate(),
      oe = ie.sub(ae.mul(X(Q(ie, ae), 0))),
      re = Q(oe, oe),
      le = Gt.y,
      En = Vt(Wt.mul(R(1.7, 7, K)).add(Dt.mul(4))).mul(R(.16, .1, K)).add(1),
      Pn = re.div(R(45e-5, 3e-4, K)).negate().exp(),
      _n = re.div(R(B(.006), B(.0035), K).mul(le.mul(3).add(1))).negate().exp(),
      Rn = R(W(1, .86, .64), W(.82, .94, 1), K),
      Fn = R(W(1, .5, .16), W(.3, .62, 1), K),
      Cn = ls.add(Ct).mul(R(.07, .045, K)),
      In = Rn.mul(Pn.mul(.85)).add(Fn.mul(_n.mul(R(.11, .08, K)).add(Cn))).mul(En).mul(le.mul(2.2).add(1)).mul(X(Ln, K)).mul(this.caught);
    return Bt.colorNode = nt(ee.add(In), ne), Bt
  }
  flashAt(t, s, e, n, a) {
    this.flash.value.set(t, s, e, Math.max(this.flash.value.w, n)), this.flashColour.value.copy(a)
  }
  fade(t) {
    const s = this.flash.value;
    s.w > 0 && (s.w = Math.max(0, s.w - t * s.w * 6 - t * .2))
  }
  show(t, s) {
    let e = 0,
      n = 0;
    for (const a of t) {
      if (a.kind === "solid" || a.layers <= 0) continue;
      const o = Ds(a.rise);
      if (o <= .01) continue;
      this.matrix.makeScale(1, o, 1).setPosition(a.x, 0, a.z);
      const r = a.kind === "double";
      if (!r || a.layers === 2) {
        if (e >= mt) continue;
        this.outer.setMatrixAt(e, this.matrix), this.films.outer.setX(e, a.film), this.lights.setXY(e, a.kind === "flare" ? 1 : a.kind === "spark" ? 2 : 0, s.has(a) ? 1 : 0), e++
      }
      r && n < mt && (this.inner.setMatrixAt(n, this.matrix), this.films.inner.setX(n, a.innerFilm), n++)
    }
    this.outer.count = e, this.inner.count = n, this.outer.instanceMatrix.needsUpdate = !0, this.inner.instanceMatrix.needsUpdate = !0, this.films.outer.needsUpdate = !0, this.films.inner.needsUpdate = !0, this.lights.needsUpdate = !0
  }
  dispose() {
    for (const t of this.parts) t.dispose();
    this.outer.dispose(), this.inner.dispose(), this.group.removeFromParent()
  }
}
const Ts = 400;
class va {
  constructor() {
    l(this, "group", new ft);
    l(this, "glow", T(5));
    l(this, "mesh");
    l(this, "colours", new Ot(new Float32Array(Ts * 3), 3));
    l(this, "matrix", new as);
    l(this, "parts", []);
    const t = new $e(.016, 0);
    t.setAttribute("glint", this.colours);
    const s = new gt({
      transparent: !0,
      depthWrite: !1,
      blending: Ke
    });
    s.colorNode = nt(Jt("glint", "vec3").mul(this.glow), 1), this.mesh = new ts(t, s, Ts), this.mesh.count = 0, this.mesh.frustumCulled = !1, this.mesh.renderOrder = 2, this.group.add(this.mesh), this.parts.push(t, s)
  }
  show(t) {
    if (!t.length && this.mesh.count === 0) return;
    let s = 0;
    for (const e of t) {
      if (s >= Ts) break;
      const n = 1 - e.age / e.life,
        a = .55 + .45 * Math.sin(e.age * 47 + e.film),
        o = n * n * a,
        r = .5 + n * .7;
      this.matrix.makeScale(r, r, r).setPosition(e.x, e.y, e.z), this.mesh.setMatrixAt(s, this.matrix);
      const [c, h, d] = Bs(.85, e.film);
      this.colours.setXYZ(s, c * o, h * o, d * o), s++
    }
    this.mesh.count = s, this.mesh.instanceMatrix.needsUpdate = !0, this.colours.needsUpdate = !0
  }
  dispose() {
    for (const t of this.parts) t.dispose();
    this.mesh.dispose(), this.group.removeFromParent()
  }
}

function za(i) {
  switch (i) {
    case "prism":
      return new ei(.08);
    case "laser":
      return new si(.018, .018, .17, 8);
    case "wide":
      return new J(.2, .035, .05);
    case "slow":
      return new ti(.06, .017, 8, 20);
    case "hold":
      return new J(.09, .09, .09);
    case "lance":
      return new Jn(.04, .17, 10);
    case "burst":
      return new $e(.075);
    case "spectrum":
      return new Qn(.085);
    case "spare":
      return new qs(.06, 16, 10);
    case "pane":
      return new J(.19, .12, .014);
    case "shrink":
      return new J(.08, .025, .025);
    case "fog":
      return new Zn(.07)
  }
}
class Ta {
  constructor() {
    l(this, "group", new ft);
    l(this, "glow", T(3.2));
    l(this, "shell", new qs(et, 28, 18));
    l(this, "shellMaterials", new Map);
    l(this, "coreMaterials", new Map);
    l(this, "cores", new Map);
    l(this, "shown", new Map)
  }
  show(t, s) {
    const e = new Set;
    for (const n of t) {
      e.add(n.id);
      let a = this.shown.get(n.id);
      a || (a = this.make(n.kind), this.shown.set(n.id, a), this.group.add(a.group)), a.group.position.set(n.x, et, n.z), a.group.rotation.x = n.roll, a.core.rotation.y = s * a.spin, a.core.rotation.z = s * a.spin * .6
    }
    for (const [n, a] of this.shown) e.has(n) || (a.group.removeFromParent(), this.shown.delete(n))
  }
  make(t) {
    const s = new ft,
      e = new Ft(this.shell, this.shellOf(t));
    e.renderOrder = 2;
    let n = this.cores.get(t);
    n || (n = za(t), this.cores.set(t, n));
    const a = new Ft(n, this.coreOf(t));
    return s.add(a, e), {
      group: s,
      core: a,
      spin: t === "slow" ? .8 : 2.4
    }
  }
  shellOf(t) {
    let s = this.shellMaterials.get(t);
    if (s) return s;
    const e = new st(z[t].colour),
      n = Os(Ve.sub(He)),
      a = jt(B(1).sub(V(Q(n, Ue))), 2.4);
    return s = new gt({
      transparent: !0,
      depthWrite: !1,
      blending: Ke
    }), s.colorNode = nt(T(e.lerp(new st(1, 1, 1), .45)).mul(a.mul(1.3).add(.03)), 1), this.shellMaterials.set(t, s), s
  }
  coreOf(t) {
    let s = this.coreMaterials.get(t);
    return s || (s = new gt, s.colorNode = nt(T(new st(z[t].colour)).mul(this.glow), 1), this.coreMaterials.set(t, s), s)
  }
  dispose() {
    this.shell.dispose();
    for (const t of this.cores.values()) t.dispose();
    for (const t of this.shellMaterials.values()) t.dispose();
    for (const t of this.coreMaterials.values()) t.dispose();
    this.group.removeFromParent()
  }
}
const Pe = ["#fff4e6", "#ff4a5e", "#4a7dff"],
  Ns = 12,
  _e = 40;
class Na {
  constructor() {
    l(this, "group", new ft);
    l(this, "glow", T(7));
    l(this, "sparks");
    l(this, "bolts");
    l(this, "hues", new Ot(new Float32Array(Ns * 3), 3));
    l(this, "matrix", new as);
    l(this, "parts", []);
    const t = new qs(.075, 16, 10);
    t.setAttribute("hue", this.hues);
    const s = new gt;
    s.colorNode = nt(Jt("hue", "vec3").mul(this.glow), 1), this.sparks = new ts(t, s, Ns);
    const e = new J(.025, .025, .55),
      n = new gt;
    n.colorNode = nt(T(new st("#ff3b5c")).mul(this.glow), 1), this.bolts = new ts(e, n, _e);
    for (const a of [this.sparks, this.bolts]) a.count = 0, a.frustumCulled = !1, this.group.add(a);
    this.parts.push(t, s, e, n)
  }
  show(t, s) {
    const e = new st;
    let n = 0;
    for (let o = 1; o < t.length && n < Ns; o++) {
      const r = t[o];
      this.matrix.makeTranslation(r.x, Et, r.z), this.sparks.setMatrixAt(n, this.matrix), e.set(Pe[r.hue] ?? Pe[0]), this.hues.setXYZ(n, e.r, e.g, e.b), n++
    }
    this.sparks.count = n, this.sparks.instanceMatrix.needsUpdate = !0, this.hues.needsUpdate = !0;
    let a = 0;
    for (const o of s) {
      if (a >= _e) break;
      this.matrix.makeTranslation(o.x, Et, o.z), this.bolts.setMatrixAt(a++, this.matrix)
    }
    this.bolts.count = a, this.bolts.instanceMatrix.needsUpdate = !0
  }
  dispose() {
    for (const t of this.parts) t.dispose();
    this.sparks.dispose(), this.bolts.dispose(), this.group.removeFromParent()
  }
}
const Ss = .11;
class Sa {
  constructor(t) {
    l(this, "group", new ft);
    l(this, "glow", T(3));
    l(this, "body");
    l(this, "strip");
    l(this, "parts", []);
    l(this, "flash", 0);
    const s = new J(1, Ss, ht);
    s.translate(0, Ss / 2, 0), this.body = new Ft(s, t.blocks.material);
    const e = new J(1, .014, .016);
    e.translate(0, Ss + .004, -ht / 2 + .012);
    const n = new gt;
    n.colorNode = nt(t.light.colour.mul(this.glow), 1), this.strip = new Ft(e, n), this.group.add(this.body, this.strip), this.group.position.z = j, this.parts.push(s, e, n)
  }
  struck() {
    this.flash = 1
  }
  place(t, s, e) {
    this.group.position.x = t, this.body.scale.x = s, this.strip.scale.x = s - .06, this.flash = Math.max(0, this.flash - e * 3), this.glow.value = 3 + this.flash * 9
  }
  dispose() {
    for (const t of this.parts) t.dispose();
    this.group.removeFromParent()
  }
}
const Aa = 38,
  Fs = mi(),
  on = Fs ? 1.5 : 2,
  ja = .55,
  La = 1.6,
  Oa = 80,
  Ea = .0012,
  As = {
    pace: .3,
    for: .9
  },
  Pa = 45,
  Re = {
    behind: .9,
    above: 1.32
  },
  rn = "codevember-breaking-light-best";
class _a {
  constructor(t, s, e = {}) {
    l(this, "field");
    l(this, "rig");
    l(this, "game");
    l(this, "pilot");
    l(this, "splinters");
    l(this, "glass");
    l(this, "bricks");
    l(this, "paddle");
    l(this, "marbles", new Ta);
    l(this, "sparks", new Na);
    l(this, "glints", new va);
    l(this, "post", new bi(void 0, Fs ? 24 : 36));
    l(this, "resolution");
    l(this, "orbit", {
      turn: 0,
      tilt: Re.behind,
      distance: 20,
      at: 0
    });
    l(this, "viewNow", "behind");
    l(this, "zoom", 1);
    l(this, "framed", {
      key: "",
      framing: {
        distance: 20,
        at: 0
      }
    });
    l(this, "focusPace", 3);
    l(this, "focusNow", 0);
    l(this, "dofOn", !0);
    l(this, "basePower");
    l(this, "baseColour");
    l(this, "lensGlow", 21);
    l(this, "flash", 0);
    l(this, "flashColour", new st);
    l(this, "dim", 1);
    l(this, "caught", null);
    l(this, "hazeThickness");
    l(this, "fog", 0);
    l(this, "blocks");
    l(this, "bricksChanged", !0);
    l(this, "paneUp", !1);
    l(this, "lit", new Set);
    l(this, "bonus", null);
    l(this, "standing", []);
    l(this, "wasSkidding", !1);
    l(this, "best");
    l(this, "bestBefore");
    l(this, "modeNow");
    l(this, "lastFilm", 640);
    l(this, "pops", []);
    l(this, "popId", 0);
    l(this, "projected", new U);
    l(this, "stage");
    l(this, "sound");
    l(this, "stops", []);
    l(this, "gone", !1);
    l(this, "scatteredCount", Oa);
    l(this, "spectrum", new st);
    l(this, "ahead", new U);
    l(this, "toLamp", new U);
    l(this, "target", new U);
    l(this, "ray", new ni);
    l(this, "floor", new ii(new U(0, 1, 0), -Et));
    l(this, "hit", new U);
    l(this, "ndc", new ai);
    this.stage = t, this.sound = e.sound ?? null;
    const {
      renderer: n,
      scene: a,
      camera: o,
      canvas: r
    } = t;
    this.field = new ki(n, {
      seed: 1,
      count: 0,
      blocks: 0,
      fewestBlocks: 0,
      capacity: an,
      halfSize: ss,
      gridDim: 48,
      mapSize: Fs ? 768 : 1024,
      drawGlass: !1
    }), a.add(this.field.group), this.basePower = this.field.light.power.value, this.baseColour = this.field.light.colour.value.clone(), this.glass = new ka(this.field), this.bricks = new Ma(this.field), this.paddle = new Sa(this.field), a.add(this.glass.group, this.bricks.group, this.paddle.group, this.marbles.group, this.sparks.group, this.glints.group), this.hazeThickness = this.field.haze.density.value, this.field.light.spill.value = .4, this.field.light.spillFall.value = .3, this.field.glass.fromLamp.value = 1, this.field.glass.near.value = 3, this.field.glass.nearFall.value = .6, this.field.glass.glow.value = 1, this.field.glass.rim.value = 1.4, this.field.lamp.length = vi, this.rig = new yi({
      halfSize: ss,
      height: Et
    }), this.rig.setHeight(Et), this.rig.turnPace = 5, this.pilot = new ea(e.seed), this.modeNow = e.wall ? "play" : "title", this.game = new Vi({
      wall: e.wall ?? this.pilot.pickWall(),
      seed: e.seed
    }), this.modeNow !== "play" && (this.game.wallAfter = h => this.pilot.pickWall(h)), this.splinters = new da({
      seed: e.seed ?? 5
    }), this.scatter(), this.blocks = zs(this.game.bricks), this.best = Ra(), this.bestBefore = this.best, this.resolution = new Mi(n, {
      adaptiveResolution: !0,
      pixelRatio: on,
      minPixelRatio: 1
    }, {
      byMean: !0
    }), this.drawPost(), o.near = .05, o.far = 90, o.updateProjectionMatrix(), this.placeCamera(0), this.orbit.distance = this.framed.framing.distance, this.orbit.at = this.framed.framing.at, this.placeCamera(0), this.listen(r);
    let c = "";
    this.stops.push(t.onFrame((h, d) => {
      var x;
      this.resolution.frame(), this.modeNow !== "play" ? this.pilot.drive(this.game, h) : this.game.phase === "over" && this.game.since > Pa && this.attract(), this.game.step(h), this.read(h);
      const g = this.game,
        p = g.phase === "cleared" && g.since < As.for ? As.pace : 1,
        m = g.paused ? 0 : h * p;
      this.splinters.step(m, this.standing), this.bricks.fade(m), this.bricks.time.value = d, this.lit.clear();
      for (const y of g.fuses) this.lit.add(y.brick);
      this.keepField(), this.glass.showMoving(this.splinters.loose), this.glints.show(this.splinters.glints), this.marbles.show(this.game.drops, d), this.sparks.show(this.game.balls, this.game.bolts), this.light(h, d), this.field.update(n, h, d), this.paddle.place(this.game.paddle.x, this.game.paddle.w, h), this.placeCamera(h), this.field.haze.follow(o), this.followFocus(h), r.style.cursor = this.modeNow !== "play" || this.game.phase === "over" || this.game.paused ? "" : "none", this.pops.length && ((x = s.onPops) == null || x.call(s, this.pops), this.pops = []);
      const w = this.facts(),
        f = JSON.stringify(w);
      f !== c && (c = f, s.onFacts(w))
    })), this.field.warm(n).then(() => {
      this.gone || s.onReady()
    })
  }
  newGame() {
    this.play(!0)
  }
  get mode() {
    return this.modeNow
  }
  attract() {
    this.modeNow = "title", this.caught = null, this.game.paused = !1, this.pilotOn(), this.game.restart(this.pilot.pickWall(this.game.wall))
  }
  watch() {
    this.modeNow = "watch", this.game.paused = !1, this.pilotOn(), this.game.phase === "over" && this.game.restart(this.pilot.pickWall(this.game.wall))
  }
  play(t) {
    this.modeNow = "play", this.caught = null;
    const s = this.game;
    s.paused = !1, s.wallAfter = e => e + 1, s.trigger = !1, t || s.phase === "over" ? s.restart() : s.recount(), this.bestBefore = this.best
  }
  pilotOn() {
    this.game.wallAfter = t => this.pilot.pickWall(t)
  }
  wake() {
    this.modeNow === "title" ? this.play(!0) : this.modeNow === "watch" && this.play(!1)
  }
  get scattered() {
    return this.scatteredCount
  }
  set scattered(t) {
    const s = Math.max(0, Math.round(t));
    s !== this.scatteredCount && (this.scatteredCount = s, this.splinters.unscatter(), this.scatter())
  }
  scatter() {
    this.splinters.scatter(this.scatteredCount, -.6, j - 1.1)
  }
  get bounces() {
    return this.field.beams.count.value
  }
  set bounces(t) {
    this.field.bounces = Math.round(t)
  }
  get view() {
    return this.viewNow
  }
  set view(t) {
    this.viewNow = t, this.zoom = 1
  }
  get dof() {
    return this.dofOn
  }
  set dof(t) {
    t !== this.dofOn && (this.dofOn = t, this.drawPost())
  }
  facts() {
    const t = this.game,
      s = this.modeNow === "play";
    return s && t.score > this.best && (this.best = t.score, Fa(t.score)), {
      mode: this.modeNow,
      paused: t.paused,
      phase: t.phase,
      score: t.score,
      best: this.best,
      lights: t.lights,
      wall: t.wall,
      wallName: vt(t.wall).name,
      left: t.left,
      whole: t.glass,
      powers: [...t.active].map(([e, n]) => ({
        kind: e,
        name: z[e].name,
        left: z[e].goes ? n : Math.ceil(n),
        bad: z[e].bad ?? !1
      })),
      caught: this.caught ? {
        kind: this.caught.kind,
        name: z[this.caught.kind].name,
        says: z[this.caught.kind].says,
        colour: z[this.caught.kind].colour,
        bad: z[this.caught.kind].bad ?? !1
      } : null,
      chain: t.chain,
      chainFilm: this.lastFilm,
      broken: t.broken,
      walls: t.walls,
      longest: t.longest,
      newBest: s && t.score > this.bestBefore && this.bestBefore > 0,
      bonus: t.phase === "cleared" ? this.bonus : null
    }
  }
  pop(t, s, e, n) {
    const a = this.projected.set(t, s, e).project(this.stage.camera);
    a.z > 1 || this.pops.push({
      id: this.popId++,
      x: (a.x + 1) / 2,
      y: (1 - a.y) / 2,
      ...n
    })
  }
  read(t) {
    const s = this.game;
    this.hear(t), this.caught && (this.caught.for -= t) <= 0 && (this.caught = null);
    for (const n of s.events) switch (n.kind) {
      case "broke": {
        const a = n.box.w < n.brick.w - .01,
          o = n.brick.height * (a ? .86 : 1);
        this.splinters.burst(n.box, o, n.film, n), this.flashOf(n.film, 1), this.lastFilm = n.film, n.fused || this.pop(n.box.x, o + .25, n.box.z, {
          text: `+${n.points}`,
          film: n.film,
          big: n.points > 60
        }), this.bricks.flashAt(n.box.x, o / 2, n.box.z, 1.8, this.flashColour), this.bricksChanged = !0;
        break
      }
      case "bounce":
        n.on === "paddle" && this.paddle.struck();
        break;
      case "wall":
        n.fresh ? (this.splinters.clear(), this.scatter()) : this.splinters.sweep(), this.blocks = zs(s.bricks), this.bricksChanged = !0;
        break;
      case "caught":
        this.caught = {
          kind: n.power,
          for: 2.6
        }, this.pop(n.x, .5, j - .4, {
          text: z[n.power].name,
          colour: z[n.power].colour,
          big: !0
        }), this.flashColour.set(z[n.power].colour), this.flash = Math.max(this.flash, 1.2), this.paddle.struck();
        break;
      case "fired":
        this.paddle.struck();
        break;
      case "split":
        this.flashOf(460, 1.4);
        break;
      case "flared":
        this.flashColour.set("#ffb056"), this.flash = Math.max(this.flash, 1.5), this.bricks.flashAt(n.x, .15, n.z, 3.2, this.flashColour);
        break;
      case "freed":
        this.flashOf(460, 1.1);
        break;
      case "pane": {
        for (const a of [-3.2, 0, 3.2]) {
          const o = Z.clamp(n.x + a, E + 1.2, O - 1.2);
          this.splinters.burst({
            x: o,
            z: ct,
            w: 2.2,
            d: .05
          }, Xe, Rs, {
            x: n.x,
            z: ct - .2,
            vx: n.vx * .4,
            vz: n.vz * .4
          })
        }
        this.flashOf(Rs, 1.3), this.pop(n.x, .5, ct - .3, {
          text: "Saved",
          colour: z.pane.colour,
          big: !0
        });
        break
      }
      case "light":
        this.pop(s.paddle.x, .5, j - .9, {
          text: "A light more",
          colour: z.spare.colour,
          big: !0
        }), this.flashColour.set(z.spare.colour), this.flash = Math.max(this.flash, 1.2);
        break;
      case "cleared":
        this.bonus = {
          points: n.bonus,
          clean: n.clean
        }, this.flashOf(560, 1.6);
        break
    }
    s.events.length = 0, s.phase === "rising" && (this.blocks = zs(s.bricks), this.bricksChanged = !0);
    const e = s.has("pane");
    e !== this.paneUp && (this.paneUp = e, this.glass.showSheet(e ? Le : null), this.bricksChanged = !0)
  }
  hear(t) {
    const s = this.game,
      e = this.splinters.clinks;
    if (this.sound) {
      const n = s.ball;
      this.sound.hear(s.events, e, {
        dt: t,
        slow: s.phase === "cleared" && s.since < As.for,
        paddle: {
          x: s.paddle.x,
          w: s.paddle.w
        },
        ball: {
          x: n.x,
          z: n.z
        },
        powers: [...s.active.keys()],
        mode: this.modeNow,
        paused: s.paused,
        moving: s.phase === "play" && n.held === null,
        speed: s.speed
      })
    }
    e.length = 0
  }
  keepField() {
    const t = this.splinters.changed,
      s = this.splinters.skidding;
    if (!this.bricksChanged && !t && !s && !this.wasSkidding) return;
    const e = this.game.bricks,
      n = this.splinters.shards();
    this.field.show(ma(e, n, this.blocks, this.splinters.skiddingShards(), this.paneUp ? [Le] : [])), this.bricksChanged && (this.bricks.show(e, this.lit), this.standing = e.filter(a => a.layers > 0 && a.rise > .5).map(bt)), t && this.glass.showStanding(n), this.bricksChanged = !1, this.splinters.changed = !1, this.wasSkidding = s
  }
  flashOf(t, s) {
    const [e, n, a] = Bs(.9, t);
    this.flashColour.setRGB(e, n, a), this.flash = Math.max(this.flash, s)
  }
  light(t, s) {
    const e = this.game,
      n = e.ball,
      o = Math.hypot(n.x - this.rig.x, n.z - this.rig.z) > .6 ? 1 - Math.exp(-t * 12) : 1;
    this.rig.carry(this.rig.x + (n.x - this.rig.x) * o, this.rig.z + (n.z - this.rig.z) * o, t), this.rig.write(this.field.light);
    const r = e.phase === "lost" && e.since > .15;
    this.dim = Z.damp(this.dim, r ? 0 : 1, r ? 3.5 : 2.5, t), this.flash = Math.max(0, this.flash - t * 4);
    const c = this.field.light;
    c.power.value = this.basePower * this.dim * (1 + this.flash * .8);
    const h = c.colour.value.copy(this.baseColour);
    e.has("spectrum") && (this.spectrum.setHSL(s * .35 % 1, .85, .62), h.lerp(this.spectrum, .85)), h.lerp(this.flashColour, Math.min(.5, this.flash * .45)), this.field.lamp.glow.value = this.lensGlow * Math.max(.02, this.dim), this.fog = Z.damp(this.fog, e.has("fog") ? 1 : 0, 1.5, t), this.field.haze.density.value = this.hazeThickness * (1 + this.fog * 2.2)
  }
  drawPost() {
    this.stage.setPost(t => this.post.node(t, this.field.haze, this.dofOn))
  }
  followFocus(t) {
    const {
      camera: s,
      renderer: e
    } = this.stage, n = this.field.light.at.value;
    s.getWorldDirection(this.ahead);
    const a = Math.max(.5, this.ahead.dot(this.toLamp.copy(n).sub(s.position)));
    this.focusNow = this.focusNow <= 0 ? a : Z.damp(this.focusNow, a, this.focusPace, t), this.post.lens.focus.value = this.focusNow, this.post.lens.follow(s, e.domElement.height)
  }
  get exposure() {
    return this.stage.renderer.toneMappingExposure
  }
  set exposure(t) {
    this.stage.renderer.toneMappingExposure = t
  }
  placeCamera(t) {
    const s = this.orbit,
      {
        camera: e
      } = this.stage,
      n = Re[this.viewNow],
      a = `${n} ${e.aspect.toFixed(3)} ${e.fov}`;
    a !== this.framed.key && (this.framed = {
      key: a,
      framing: ba(n, e.fov, e.aspect)
    });
    const o = this.framed.framing,
      r = this.modeNow === "title" ? Math.sin(performance.now() / 1e3 * .16) * .16 : this.viewNow === "behind" ? -this.game.paddle.x * .012 : 0;
    s.turn = Z.damp(s.turn, r, 4, t), s.tilt = Z.damp(s.tilt, n, 3, t), s.distance = Z.damp(s.distance, o.distance * this.zoom, 4, t), s.at = Z.damp(s.at, o.at, 3, t);
    const c = Math.cos(s.tilt) * s.distance;
    e.position.set(Math.sin(s.turn) * c, Math.sin(s.tilt) * s.distance, Math.cos(s.turn) * c + s.at), e.lookAt(this.target.set(0, 0, s.at))
  }
  listen(t) {
    const s = this.game,
      e = f => {
        if (this.modeNow !== "play") return;
        const x = t.getBoundingClientRect();
        this.ndc.set((f.clientX - x.left) / x.width * 2 - 1, -((f.clientY - x.top) / x.height) * 2 + 1), this.ray.setFromCamera(this.ndc, this.stage.camera);
        const y = this.ray.ray.intersectPlane(this.floor, this.hit);
        y && s.aim(y.x)
      };
    let n = null;
    const a = f => {
        if (f.button === 0) {
          if (this.modeNow !== "play") {
            this.wake(), e(f);
            return
          }
          n = {
            x: f.clientX,
            y: f.clientY,
            t: performance.now()
          }, e(f), f.pointerType !== "touch" && s.press(), s.trigger = !0
        }
      },
      o = f => e(f),
      r = f => {
        this.modeNow === "play" && (n && f.pointerType === "touch" && Math.hypot(f.clientX - n.x, f.clientY - n.y) < 12 && performance.now() - n.t < 350 && s.press(), n = null, s.trigger = !1)
      },
      c = f => {
        f.preventDefault();
        const x = (f.deltaY || f.deltaX) * (f.deltaMode === 1 ? 16 : 1) * (f.ctrlKey ? 8 : 1);
        this.zoom = Z.clamp(this.zoom * Math.exp(x * Ea), ja, La)
      },
      h = new Set,
      d = () => {
        s.keys = (h.has("right") ? 1 : 0) - (h.has("left") ? 1 : 0)
      },
      g = f => f === "ArrowLeft" || f === "a" || f === "A" ? "left" : f === "ArrowRight" || f === "d" || f === "D" ? "right" : null,
      p = f => {
        if (f.target instanceof HTMLInputElement || f.metaKey || f.ctrlKey || f.altKey) return;
        const x = g(f.key);
        if (this.modeNow !== "play") {
          x || f.key === " " || f.key === "ArrowUp" ? (f.preventDefault(), f.repeat || this.wake()) : this.modeNow === "watch" && (f.key === "p" || f.key === "P" || f.key === "Escape") && (s.paused = !s.paused);
          return
        }
        x ? (h.add(x), d(), f.preventDefault()) : f.key === " " || f.key === "ArrowUp" ? (f.preventDefault(), f.repeat || s.press(), s.trigger = !0) : (f.key === "p" || f.key === "P" || f.key === "Escape") && (s.paused = !s.paused)
      },
      m = f => {
        const x = g(f.key);
        x && (h.delete(x), d()), (f.key === " " || f.key === "ArrowUp") && (s.trigger = !1)
      },
      w = () => {
        h.clear(), d(), s.trigger = !1
      };
    t.addEventListener("pointerdown", a), t.addEventListener("pointermove", o), t.addEventListener("pointerup", r), t.addEventListener("pointercancel", r), t.addEventListener("wheel", c, {
      passive: !1
    }), addEventListener("keydown", p), addEventListener("keyup", m), addEventListener("blur", w), this.stops.push(() => {
      t.removeEventListener("pointerdown", a), t.removeEventListener("pointermove", o), t.removeEventListener("pointerup", r), t.removeEventListener("pointercancel", r), t.removeEventListener("wheel", c), removeEventListener("keydown", p), removeEventListener("keyup", m), removeEventListener("blur", w), t.style.cursor = ""
    })
  }
  dispose() {
    this.gone = !0;
    for (const t of this.stops) t();
    this.glass.dispose(), this.bricks.dispose(), this.marbles.dispose(), this.sparks.dispose(), this.glints.dispose(), this.paddle.dispose(), this.field.dispose()
  }
}

function Ra() {
  try {
    return Number(localStorage.getItem(rn)) || 0
  } catch {
    return 0
  }
}

function Fa(i) {
  try {
    localStorage.setItem(rn, String(i))
  } catch {}
}
const Ca = "Send the light into the wall of glass: each box it breaks bursts into splinters that stand where they land",
  Ia = u.jsxs(u.Fragment, {
    children: [u.jsx("h3", {
      children: "How it’s made"
    }), u.jsxs("div", {
      className: "coach__cols",
      children: [u.jsxs("section", {
        children: [u.jsx("h4", {
          children: "The light for a ball"
        }), u.jsx("p", {
          children: "The ball is Splinters of Light’s lamp, two beams out of its sides. They swing round as it bounces, so every row of the wall throws its colours across the floor and through the haze as the light goes by."
        })]
      }), u.jsxs("section", {
        children: [u.jsx("h4", {
          children: "Bricks of glass"
        }), u.jsx("p", {
          children: "Each brick is a box of four flat panes of dichroic glass, its film its row’s colour; the silvery ones are a box in a box, two hits. The dark blocks never break. The light’s shadows and reflections are worked out through every pane, and each block catches the ball’s light at its edges wherever it is: the colour its film throws back on the side towards the ball, the colour it lets through on the far side."
        })]
      }), u.jsxs("section", {
        children: [u.jsx("h4", {
          children: "Glass that does more"
        }), u.jsx("p", {
          children: "A box with a warm ember in it is a flare: broken, it goes off, and a beat later the glass round it breaks too, a flare among it going off in its turn, so a run of them is a fuse. A box with a cool point going to and fro in it holds a spark: break it out and it’s a ball more. Neither light is a thing drawn: each is worked out inside its glass, along the eye’s line through the block."
        })]
      }), u.jsxs("section", {
        children: [u.jsx("h4", {
          children: "What a game’s worth"
        }), u.jsx("p", {
          children: "Each box since the paddle is worth a little more. A wall broken is worth a bonus, more if no light was lost on it, and its last box breaks in slow motion; every 5,000 points is a light more. A Pane marble stands a sheet of glass behind the paddle that sends the light back, once. A wall down to its last three boxes for a while drops a laser to finish it with."
        })]
      }), u.jsxs("section", {
        children: [u.jsx("h4", {
          children: "Splinters"
        }), u.jsx("p", {
          children: "A box the light breaks cracks into a few big pieces of its glass, which skid, rock and stand where they stop, glass in the optics like the rest (their light goes with them as they skid): break the wall and a field of splinters grows on the table."
        })]
      }), u.jsxs("section", {
        children: [u.jsx("h4", {
          children: "The autopilot"
        }), u.jsx("p", {
          children: "Behind the title, and whenever it’s switched on, the game plays itself on one of the later, harder walls: it follows each ball ahead by the game’s own bounces to where it’ll come down, and meets it where the light it sends back breaks the most glass. A click or the space bar takes the game over where it stands."
        })]
      })]
    }), u.jsx("p", {
      className: "coach__links",
      children: u.jsx("a", {
        href: oi("docs.html#/dichroic-field"),
        children: "How the glass works, in full (the docs)"
      })
    }), u.jsx("h3", {
      children: "After"
    }), u.jsxs("p", {
      children: ["The brick-breaking games, Breakout and those after it; and for its glass,", " ", u.jsx("a", {
        href: "https://www.studiosvensauer.com/en/deviation",
        target: "_blank",
        rel: "noreferrer",
        children: "DEVIATION"
      }), " ", "by Sven Sauer (Studio Sven Sauer), a train carrying a light through 1,200 shards of hand-aligned glass, as Splinters of Light is."]
    })]
  }),
  qa = "breaking-light",
  ln = new Set(["wall"]);

function Ba() {
  const i = new URLSearchParams(ri()),
    t = Number(i.get("wall"));
  return {
    wall: Number.isInteger(t) && t > 0 ? t : void 0,
    settings: li(i, ln)
  }
}

function Ga(i, t) {
  const s = i ? [
    ["wall", String(i)]
  ] : [];
  for (const [e, n] of Object.entries(t)) ln.has(e) || s.push([e, typeof n == "number" ? hi(n, 4) : String(n)]);
  ci(qa, di(s))
}
const Fe = new Map;

function Vs(i) {
  let t = Fe.get(i);
  if (!t) {
    const [s, e, n] = i === Ze ? [.86, .9, .96] : Bs(.9, i), a = o => Math.round(255 * Math.pow(o, .8));
    t = `rgb(${a(s)} ${a(e)} ${a(n)})`, Fe.set(i, t)
  }
  return t
}
const Da = u.jsx(os, {
    children: u.jsx("path", {
      d: "M3.5 10a6.5 6.5 0 1 0 13 0 6.5 6.5 0 1 0-13 0M8.4 10a1.6 1.6 0 1 0 3.2 0 1.6 1.6 0 1 0-3.2 0M3.8 9h4.6M11.6 9h4.6M10 11.6v4.7"
    })
  }),
  Wa = u.jsx(os, {
    children: u.jsx("path", {
      d: "M7 5v10l8-5z",
      className: "fill"
    })
  }),
  Qt = i => ({
    "--c": i
  });

function Va({
  facts: i,
  onPilot: t,
  onPause: s
}) {
  const e = i.mode === "watch";
  return u.jsxs("div", {
    className: "bl-top",
    children: [u.jsxs("div", {
      className: "bl-score bl-glass",
      children: [u.jsx("span", {
        className: "bl-lamps",
        role: "img",
        "aria-label": `${i.lights} lights left`,
        children: Array.from({
          length: Math.max(_s, i.lights)
        }, (n, a) => u.jsx("i", {
          className: a < i.lights ? "is-on" : "is-out"
        }, a))
      }), u.jsxs("span", {
        className: "bl-score__count",
        children: [u.jsx("strong", {
          className: `bl-score__n${i.newBest?" is-best":""}`,
          "aria-live": "polite",
          "aria-label": i.newBest ? `${i.score.toLocaleString("en-GB")}, a new best` : void 0,
          children: i.score.toLocaleString("en-GB")
        }, i.score), i.chain >= 2 && u.jsxs("b", {
          className: "bl-chain",
          style: Qt(Vs(i.chainFilm)),
          "aria-label": `A chain of ${i.chain}`,
          children: ["×", i.chain]
        }, i.chain)]
      }), e ? u.jsxs("span", {
        className: "bl-score__side",
        children: ["Playing ", u.jsx("em", {
          className: "bl-pilot-tag",
          children: "Autopilot"
        })]
      }) : u.jsxs("span", {
        className: "bl-score__side",
        children: ["Wall", u.jsxs("span", {
          className: "bl-score__wall",
          children: [u.jsx("b", {
            children: i.wall
          }), u.jsx("i", {
            className: "bl-meter",
            style: {
              "--left": i.whole > 0 ? i.left / i.whole : 0
            },
            role: "img",
            "aria-label": `${i.left} of ${i.whole} boxes of glass left`
          })]
        })]
      }), u.jsxs("span", {
        className: "bl-score__tools",
        children: [u.jsx(Es, {
          icon: Da,
          tip: e ? "Take over · click" : "Autopilot",
          held: e,
          onClick: t
        }), u.jsx(Es, {
          icon: i.paused ? Wa : u.jsx(os, {
            d: ui.pause
          }),
          tip: i.paused ? "Play · P" : "Pause · P",
          held: i.paused,
          onClick: s
        })]
      })]
    }), i.caught ? u.jsxs("p", {
      className: `bl-caught${i.caught.bad?" is-bad":""}`,
      style: Qt(i.caught.colour),
      children: [u.jsx("i", {
        className: "bl-marble"
      }), u.jsx("b", {
        children: i.caught.name
      }), u.jsx("span", {
        children: i.caught.says
      })]
    }, i.caught.kind + i.score) : i.powers.length > 0 && u.jsx("ul", {
      className: "bl-powers",
      children: i.powers.map(n => {
        const a = z[n.kind],
          o = a.goes ?? a.lasts;
        return u.jsxs("li", {
          className: n.bad ? "is-bad" : "",
          style: {
            ...Qt(a.colour),
            "--left": o > 0 ? Math.min(1, n.left / o) : 1
          },
          "data-tip": a.says,
          children: [u.jsx("i", {
            className: "bl-marble bl-marble--ringed"
          }), u.jsx("span", {
            children: n.name
          }), u.jsx("b", {
            children: a.goes ? `×${n.left}` : n.left
          })]
        }, n.kind)
      })
    })]
  })
}
const Hs = 640,
  Us = 460,
  Ha = 420;

function ut({
  film: i,
  onClick: t,
  children: s,
  hint: e
}) {
  return u.jsxs("button", {
    type: "button",
    className: "bl-brick",
    style: Qt(Vs(i)),
    onClick: t,
    children: [u.jsx("span", {
      children: s
    }), e && u.jsx("kbd", {
      children: e
    })]
  })
}

function Ua() {
  return u.jsx("h2", {
    className: "bl-logo",
    "data-text": "Breaking Light",
    children: u.jsx("span", {
      children: "Breaking Light"
    })
  })
}

function $a(i) {
  const t = vt(i).rows.join("");
  return {
    flares: t.includes("f"),
    sparks: t.includes("p")
  }
}

function Ka({
  facts: i,
  onPlay: t,
  onWatch: s
}) {
  return u.jsxs("section", {
    className: "bl-card bl-title bl-glass",
    "aria-label": "Breaking Light",
    children: [u.jsx("p", {
      className: "bl-kicker",
      children: "A game of light and glass"
    }), u.jsx(Ua, {}), u.jsx("p", {
      className: "bl-title__tag",
      children: "Send a ball of light into a wall of dichroic glass, and break it."
    }), u.jsxs("div", {
      className: "bl-card__go",
      children: [u.jsx(ut, {
        film: Hs,
        onClick: t,
        hint: "Space",
        children: "Play"
      }), u.jsx(ut, {
        film: Us,
        onClick: s,
        children: "Autopilot"
      })]
    }), i && u.jsxs("p", {
      className: "bl-card__foot",
      children: [i.best > 0 && u.jsxs(u.Fragment, {
        children: ["Best ", u.jsx("b", {
          children: i.best.toLocaleString("en-GB")
        }), u.jsx("span", {
          className: "bl-dot"
        })]
      }), "The autopilot’s on wall ", i.wall, ", ", i.wallName]
    })]
  })
}

function Ya({
  facts: i,
  view: t,
  onView: s,
  onResume: e,
  onNew: n,
  onPilot: a
}) {
  const o = i.mode === "watch";
  return u.jsxs("section", {
    className: "bl-card bl-glass",
    "aria-label": "Paused",
    children: [u.jsxs("p", {
      className: "bl-kicker",
      children: ["Wall ", i.wall, " · ", i.wallName]
    }), u.jsx("h2", {
      className: "bl-card__title",
      children: "Paused"
    }), u.jsxs("div", {
      className: "bl-card__go",
      children: [u.jsx(ut, {
        film: Hs,
        onClick: e,
        hint: "P",
        children: "Play on"
      }), u.jsx(ut, {
        film: Ha,
        onClick: n,
        children: "New game"
      }), u.jsx(ut, {
        film: Us,
        onClick: a,
        children: o ? "Take over" : "Autopilot"
      })]
    }), u.jsxs("div", {
      className: "bl-card__row",
      children: [u.jsx("span", {
        className: "bl-card__label",
        children: "View"
      }), u.jsx("span", {
        className: "bl-switch",
        role: "radiogroup",
        "aria-label": "View",
        children: ["behind", "above"].map(r => u.jsx("button", {
          type: "button",
          role: "radio",
          "aria-checked": t === r,
          className: t === r ? "is-on" : "",
          onClick: () => s(r),
          children: r === "behind" ? "Behind" : "Above"
        }, r))
      }), u.jsx("kbd", {
        children: "V"
      })]
    })]
  })
}

function Xa({
  facts: i,
  onAgain: t,
  onPilot: s
}) {
  return u.jsxs("section", {
    className: "bl-card bl-over bl-glass",
    "aria-label": "The game's over",
    children: [u.jsx("p", {
      className: "bl-kicker",
      children: "The light’s out"
    }), u.jsx("strong", {
      className: "bl-over__score",
      children: i.score.toLocaleString("en-GB")
    }), i.newBest ? u.jsx("p", {
      className: "bl-best-tag",
      children: "A new best"
    }) : u.jsxs("p", {
      className: "bl-card__foot",
      children: ["Best ", u.jsx("b", {
        children: i.best.toLocaleString("en-GB")
      })]
    }), u.jsxs("dl", {
      className: "bl-over__facts",
      children: [u.jsxs("div", {
        children: [u.jsx("dt", {
          children: "Walls broken"
        }), u.jsx("dd", {
          children: i.walls
        })]
      }), u.jsxs("div", {
        children: [u.jsx("dt", {
          children: "Glass broken"
        }), u.jsx("dd", {
          children: i.broken
        })]
      }), u.jsxs("div", {
        children: [u.jsx("dt", {
          children: "Longest chain"
        }), u.jsxs("dd", {
          children: ["×", i.longest]
        })]
      }), u.jsxs("div", {
        children: [u.jsx("dt", {
          children: "Reached"
        }), u.jsxs("dd", {
          children: ["Wall ", i.wall]
        })]
      })]
    }), u.jsxs("div", {
      className: "bl-card__go",
      children: [u.jsx(ut, {
        film: Hs,
        onClick: t,
        hint: "Space",
        children: "Again"
      }), u.jsx(ut, {
        film: Us,
        onClick: s,
        children: "Autopilot"
      })]
    })]
  })
}

function Za({
  facts: i
}) {
  const {
    round: t
  } = vt(i.wall);
  return u.jsxs("div", {
    className: "bl-call",
    role: "status",
    children: [u.jsxs("span", {
      className: "bl-call__n",
      children: ["Wall ", String(i.wall).padStart(2, "0")]
    }), u.jsx("span", {
      className: "bl-call__name",
      children: i.wallName
    }), u.jsx("i", {
      className: "bl-call__beam",
      "aria-hidden": "true"
    }), t > 0 && u.jsxs("span", {
      className: "bl-call__round",
      children: ["Round ", t + 1, " · faster"]
    })]
  }, i.wall)
}

function Qa({
  facts: i
}) {
  return i.phase === "cleared" ? u.jsxs("div", {
    className: "bl-moment is-cleared",
    role: "status",
    children: ["Wall broken", i.bonus && u.jsxs("small", {
      className: "bl-moment__more",
      children: [u.jsxs("b", {
        children: ["+", i.bonus.points]
      }), i.bonus.clean && " · not a light lost"]
    })]
  }) : i.phase === "lost" ? u.jsx("div", {
    className: "bl-moment is-lost",
    role: "status",
    children: i.lights > 0 ? "Light lost" : "The last light"
  }) : null
}

function Ja({
  facts: i
}) {
  if (i.paused) return null;
  if (i.mode === "watch") return u.jsxs("p", {
    className: "bl-prompt is-pilot",
    children: [u.jsx("span", {
      className: "bl-pilot-tag",
      children: "Autopilot"
    }), "Click or press ", u.jsx("kbd", {
      children: "Space"
    }), " to take over"]
  });
  if (i.mode === "play" && i.phase === "ready") {
    const {
      flares: t,
      sparks: s
    } = $a(i.wall);
    return u.jsxs(u.Fragment, {
      children: [(t || s) && u.jsxs("p", {
        className: "bl-glass-in",
        children: [t && u.jsxs("span", {
          children: [u.jsx("i", {
            className: "bl-box"
          }), "A flare sets off the glass round it"]
        }), s && u.jsxs("span", {
          children: [u.jsx("i", {
            className: "bl-box is-spark"
          }), "A spark freed is a ball more"]
        })]
      }, i.wall), u.jsxs("p", {
        className: "bl-prompt",
        children: ["Click or press ", u.jsx("kbd", {
          children: "Space"
        }), " to send the light"]
      }, i.lights)]
    })
  }
  return null
}

function to() {
  const [i, t] = S.useState([]), s = S.useCallback(n => t(a => [...a, ...n].slice(-24)), []), e = S.useCallback(n => t(a => a.filter(o => o.id !== n)), []);
  return {
    pops: i,
    add: s,
    done: e
  }
}

function so({
  pops: i,
  done: t
}) {
  return u.jsx("div", {
    className: "bl-pops",
    "aria-hidden": "true",
    children: i.map(s => u.jsx("span", {
      className: `bl-pop${s.big?" is-big":""}${s.colour?" is-power":""}`,
      style: {
        left: `${(s.x*100).toFixed(2)}%`,
        top: `${(s.y*100).toFixed(2)}%`,
        "--c": s.colour ?? (s.film ? Vs(s.film) : "#fff")
      },
      onAnimationEnd: () => t(s.id),
      children: s.text
    }, s.id))
  })
}
const eo = 2600;

function no({
  on: i,
  level: t
}) {
  const s = i ? Math.min(3, Math.ceil(t * 3)) : 0;
  return u.jsxs(os, {
    children: [u.jsx("path", {
      d: "M3.6 8h2.6l3.6-3.1v10.2L6.2 12H3.6z"
    }), s > 0 ? u.jsxs(u.Fragment, {
      children: [u.jsx("path", {
        d: "M12.3 8.3a2.4 2.4 0 0 1 0 3.4"
      }), s > 1 && u.jsx("path", {
        d: "M14.2 6.6a4.8 4.8 0 0 1 0 6.8"
      }), s > 2 && u.jsx("path", {
        d: "M16.1 4.9a7.2 7.2 0 0 1 0 10.2"
      })]
    }) : u.jsx("path", {
      d: "M12.8 8.2l3.6 3.6M16.4 8.2l-3.6 3.6"
    })]
  })
}

function io({
  sound: i
}) {
  const {
    on: t,
    level: s
  } = S.useSyncExternalStore(i.subscribe, i.read), [e, n] = S.useState(!1), a = S.useRef(t);
  S.useEffect(() => {
    if (t === a.current) return;
    if (a.current = t, !t) {
      n(!1);
      return
    }
    n(!0);
    const r = setTimeout(() => n(!1), eo);
    return () => clearTimeout(r)
  }, [t]);
  const o = t && s > 0;
  return u.jsxs("div", {
    className: `bl-sound bl-glass${o?" is-on":""}${e?" is-open":""}`,
    children: [u.jsx(Es, {
      icon: u.jsx(no, {
        on: t,
        level: s
      }),
      tip: t ? "Sound off · M" : "Sound on · M",
      held: t,
      onClick: () => i.toggle(),
      onMouseDown: r => r.preventDefault()
    }), u.jsx("span", {
      className: "bl-sound__level",
      children: u.jsx("input", {
        type: "range",
        min: 0,
        max: 1,
        step: .01,
        value: t ? s : 0,
        "aria-label": "Sound level",
        style: {
          "--level": t ? s : 0
        },
        onChange: r => {
          i.level = Number(r.currentTarget.value)
        },
        onPointerUp: r => r.currentTarget.blur()
      })
    })]
  })
}
const ao = [0, 2, 4, 7, 9],
  oo = 440;

function k(i) {
  const t = Math.floor(i / 5),
    s = ao[i - t * 5];
  return oo * 2 ** ((t * 12 + s) / 12)
}
const hn = 3,
  ro = hn + 9,
  Ce = [13, 19],
  Ie = [5, 14],
  lo = 4,
  ho = 9,
  qe = 5,
  co = 22,
  uo = 3,
  $s = i => Math.max(-1, Math.min(1, i / O)) * .75,
  fo = i => Math.max(0, Math.min(1, (j - i) / (j - $))),
  go = i => Math.max(0, Math.min(1, (700 - i) / 260)),
  P = (i, t) => ({
    pan: $s(i),
    far: fo(t)
  });
class po {
  constructor(t = 7) {
    l(this, "chain", 0);
    l(this, "rng");
    l(this, "clinkRoom", qe);
    l(this, "on", new Set);
    l(this, "shots", 0);
    this.rng = new yt(t)
  }
  follow(t, s) {
    for (const e of t) this.count(e);
    this.on = new Set(s.powers)
  }
  of(t, s, e) {
    const n = [];
    let a = -1;
    t.some(d => d.kind === "cleared") && t.forEach((d, g) => {
      d.kind === "broke" && (a = g)
    });
    let o = 0;
    t.forEach((d, g) => {
      switch (this.count(d), d.kind) {
        case "broke": {
          if (o++, o > ho) return;
          const p = P(d.box.x, d.box.z),
            m = go(d.film),
            w = o > 1 ? this.rng.range(.004, .03) : 0;
          if (d.fused || o > lo) {
            n.push({
              kind: "chime",
              pitch: k(this.rng.int(Ie[0], Ie[1])),
              bright: m,
              delay: w,
              ...p
            });
            return
          }
          const f = k(Math.min(ro, hn + Math.max(0, this.chain - 1))),
            x = d.brick.kind === "double" && d.box.w >= d.brick.w - .01;
          n.push(x ? {
            kind: "crack",
            pitch: f,
            bright: m,
            delay: w,
            ...p
          } : {
            kind: "shatter",
            pitch: f,
            bright: m,
            slow: g === a,
            delay: w,
            ...p
          });
          return
        }
        case "bounce": {
          const p = P(d.x, d.z);
          if (d.on === "paddle") {
            const m = Math.max(.1, e.paddle.w / 2),
              w = Math.max(-1, Math.min(1, (d.x - e.paddle.x) / m));
            n.push({
              kind: "paddle",
              off: w,
              delay: 0,
              ...p
            })
          } else n.some(m => m.kind === d.on) || n.push({
            kind: d.on,
            delay: 0,
            ...p
          });
          return
        }
        case "launched":
          n.push({
            kind: "launch",
            delay: 0,
            ...P(e.ball.x, j)
          });
          return;
        case "lost":
          n.push({
            kind: "lost",
            delay: 0,
            ...P(e.ball.x, j)
          });
          return;
        case "over":
          n.push({
            kind: "over",
            delay: .15,
            pan: 0,
            far: .4
          });
          return;
        case "cleared":
          n.push({
            kind: "cleared",
            clean: d.clean,
            delay: a >= 0 ? .35 : .05,
            pan: 0,
            far: .6
          });
          return;
        case "wall":
          n.push({
            kind: "rise",
            fresh: d.fresh,
            delay: 0,
            pan: 0,
            far: .8
          });
          return;
        case "flared":
          n.push({
            kind: "flare",
            delay: 0,
            ...P(d.x, d.z)
          });
          return;
        case "freed":
          n.push({
            kind: "freed",
            delay: .02,
            ...P(d.x, d.z)
          });
          return;
        case "pane":
          n.push({
            kind: "pane",
            delay: 0,
            ...P(d.x, j + .9)
          });
          return;
        case "light":
          n.push({
            kind: "light",
            delay: .1,
            ...P(e.paddle.x, j)
          });
          return;
        case "dropped":
          n.push({
            kind: "drop",
            delay: .03,
            ...P(d.drop.x, d.drop.z)
          });
          return;
        case "caught":
          n.push({
            kind: "caught",
            power: d.power,
            bad: z[d.power].bad ?? !1,
            delay: 0,
            ...P(d.x, j)
          });
          return;
        case "fired":
          n.push({
            kind: "laser",
            shot: this.shots++,
            bolts: d.bolts.map(p => $s(p.x)),
            delay: 0,
            ...P(e.paddle.x, j)
          });
          return;
        case "split":
          n.push({
            kind: "split",
            delay: 0,
            ...P(e.ball.x, e.ball.z)
          });
          return;
        default:
          return
      }
    });
    const r = t.some(d => d.kind === "wall" || d.kind === "lost"),
      c = new Set(e.powers);
    for (const d of this.on) c.has(d) || r || z[d].goes || z[d].lasts === 0 || n.push({
      kind: "ended",
      power: d,
      bad: z[d].bad ?? !1,
      delay: 0,
      ...P(e.paddle.x, j)
    });
    this.on = c, this.clinkRoom = Math.min(qe, this.clinkRoom + e.dt * co);
    let h = 0;
    for (const d of s) {
      if (this.clinkRoom < 1 || h >= uo) break;
      this.clinkRoom -= 1, h++, n.push({
        kind: "clink",
        pitch: k(this.rng.int(Ce[0], Ce[1])),
        gain: Math.max(.15, Math.min(1, d.hard / 5)),
        slow: e.slow,
        delay: this.rng.range(0, .02),
        ...P(d.x, d.z)
      })
    }
    return n
  }
  count(t) {
    t.kind === "broke" ? this.chain++ : (t.kind === "launched" || t.kind === "wall" || t.kind === "bounce" && t.on === "paddle") && (this.chain = 0)
  }
}
const cn = 2e4,
  mo = .7,
  js = {
    count: 192,
    at: 600,
    q: .5
  },
  Be = {
    gap: .09,
    gains: [1, .42, .18]
  },
  wo = 1800,
  xo = 380;
async function bo(i = cn, t = 4) {
  const s = ko(i);
  for (;;) {
    const e = performance.now();
    let n = s.next();
    for (; !n.done && performance.now() - e < t;) n = s.next();
    if (n.done) return n.value;
    await new Promise(a => setTimeout(a, 0))
  }
}

function* ko(i) {
  const t = Math.round(mo * i),
    s = new Float32Array(t);
  let e = new Float32Array(t);
  e[0] = 1;
  const n = Math.exp(-2 * Math.PI * wo / i),
    a = Math.exp(-2 * Math.PI * xo / i);
  for (let h = 0; h < 2; h++) {
    let d = 0,
      g = 0;
    for (let p = 0; p < t; p++) d = e[p] + n * (d - e[p]), g = d + a * (g - d), e[p] = d - g
  }
  for (const [h, d] of Be.gains.entries()) {
    e = yield* yo(e, i);
    const g = Math.round(h * Be.gap * i),
      p = Math.exp(-2 * Math.PI * (9e3 / (1 + h * 1.6)) / i);
    let m = 0;
    for (let w = 0; w + g < t; w++) m = e[w] + p * (m - e[w]), s[w + g] += d * m
  }
  const o = Math.exp(-2 * Math.PI * 120 / i);
  let r = 0,
    c = 0;
  for (let h = 0; h < t; h++) {
    r = s[h] + o * (r - s[h]), s[h] -= r;
    const d = Math.min(1, (t - h) / (.15 * i));
    s[h] *= d, c = Math.max(c, Math.abs(s[h]))
  }
  if (c > 0)
    for (let h = 0; h < t; h++) s[h] /= c;
  return s
}

function* yo(i, t) {
  const s = 2 * Math.PI * js.at / t,
    e = Math.sin(s) / (2 * js.q),
    n = 1 + e,
    a = (1 - e) / n,
    o = -2 * Math.cos(s) / n,
    r = i.slice(),
    c = r.length;
  for (let h = 0; h < js.count; h++) {
    let d = 0,
      g = 0,
      p = 0,
      m = 0;
    for (let w = 0; w < c; w++) {
      const f = r[w],
        x = a * (f - m) + o * (d - p) + g;
      r[w] = x, g = d, d = f, m = p, p = x
    }
    yield
  }
  return r
}
class Xt {
  constructor(t, s, e) {
    l(this, "dry");
    l(this, "wet");
    this.dry = new GainNode(t), this.wet = new GainNode(t), this.dry.connect(s), this.wet.connect(e)
  }
  set(t, s, e = .08) {
    this.dry.gain.setTargetAtTime(t, s, e), this.wet.gain.setTargetAtTime(t, s, e)
  }
}
class Mo {
  constructor(t, s, e) {
    l(this, "ctx");
    l(this, "input");
    l(this, "parts");
    l(this, "live", 0);
    this.ctx = t, this.input = s, this.parts = e
  }
  hold(t) {
    this.live++, t.onended = () => {
      if (t.disconnect(), !(--this.live > 0)) {
        this.input.disconnect();
        for (const s of this.parts) s.disconnect()
      }
    }
  }
}
let Ge = null;

function vo() {
  return Ge ?? (Ge = bo()), Ge
}
const zo = 3.2;
class To {
  constructor(t) {
    l(this, "ctx");
    l(this, "master");
    l(this, "effects");
    l(this, "shards");
    l(this, "room");
    l(this, "hum");
    l(this, "echo");
    l(this, "muffle");
    l(this, "noise");
    l(this, "brown");
    l(this, "humWave");
    l(this, "blaster", null);
    l(this, "made");
    l(this, "voices", []);
    this.ctx = t;
    const s = new DynamicsCompressorNode(t, {
        threshold: -12,
        knee: 10,
        ratio: 2.5,
        attack: .006,
        release: .3
      }),
      e = new DynamicsCompressorNode(t, {
        threshold: -3,
        knee: 0,
        ratio: 20,
        attack: .001,
        release: .1
      });
    this.master = new GainNode(t, {
      gain: 0
    }), this.muffle = new BiquadFilterNode(t, {
      type: "lowpass",
      frequency: 2e4,
      Q: .5
    }), this.muffle.connect(this.master), this.master.connect(s).connect(e).connect(t.destination);
    const n = new ConvolverNode(t, {
        buffer: No(t, zo)
      }),
      a = new GainNode(t);
    this.echo = new GainNode(t, {
      gain: .8
    }), a.connect(n).connect(this.echo).connect(this.muffle), this.effects = new Xt(t, this.muffle, a), this.shards = new Xt(t, this.muffle, a), this.room = new Xt(t, this.muffle, a), this.hum = new Xt(t, this.muffle, a), this.noise = De(t, 3, !1), this.brown = De(t, 4, !0);
    const o = [0, 1, .62, .34, .16, .07, .03];
    this.made = vo().then(r => {
      const c = t.createBuffer(1, r.length, cn);
      c.copyToChannel(r, 0), this.blaster = c
    }), this.humWave = t.createPeriodicWave(new Float32Array(o.length), Float32Array.from(o))
  }
  get ringing() {
    const t = this.ctx.currentTime;
    return this.voices = this.voices.filter(s => s > t), this.voices.length
  }
  voice(t, s, e, n, a) {
    const o = this.ctx,
      r = new GainNode(o),
      c = new BiquadFilterNode(o, {
        type: "lowpass",
        frequency: 15e3 - 8500 * n.far,
        Q: .4
      }),
      h = new StereoPannerNode(o, {
        pan: n.pan
      }),
      d = new GainNode(o, {
        gain: a * (.8 + .6 * n.far)
      });
    return r.connect(c).connect(h), h.connect(t.dry), h.connect(d).connect(t.wet), this.voices.push(s + e), new Mo(o, r, [c, h, d])
  }
}

function No(i, t) {
  const s = i.sampleRate,
    e = Math.floor(s * t),
    n = i.createBuffer(2, e, s);
  for (let a = 0; a < 2; a++) {
    const o = n.getChannelData(a);
    let r = 0,
      c = 1,
      h = 1;
    const d = Math.exp(-2.2 / s),
      g = Math.exp(-5.2 / t / s);
    for (let p = 0; p < e; p++) {
      const m = .08 + .9 * c;
      r += (Math.random() * 2 - 1 - r) * m, o[p] = r * h * (1 + .6 * m), c *= d, h *= g
    }
    for (let p = 0; p < 7; p++) {
      const m = Math.floor(s * (.011 + p * .013 + Math.random() * .009));
      m < e && (o[m] += (Math.random() < .5 ? -1 : 1) * (.5 - p * .05))
    }
  }
  return n
}

function De(i, t, s) {
  const e = i.sampleRate,
    n = Math.floor(e * t),
    a = Math.floor(e * .1),
    o = new Float32Array(n + a);
  let r = 0;
  for (let h = 0; h < o.length; h++) {
    const d = Math.random() * 2 - 1;
    r = (r + .02 * d) / 1.02, o[h] = s ? r * 3.5 : d
  }
  for (let h = 0; h < a; h++) {
    const d = h / a;
    o[h] = o[h] * d + o[n + h] * (1 - d)
  }
  const c = i.createBuffer(1, n, e);
  return c.copyToChannel(o.subarray(0, n), 0), c
}
const So = [
    [110, .0036, .041],
    [164.81, .0028, .057],
    [246.94, .0021, .033],
    [329.63, .0016, .071]
  ],
  We = .032,
  St = {
    pitch: 58,
    gain: .032,
    lance: .07
  },
  At = {
    rest: 480,
    swing: 1200,
    lance: 1e3
  },
  Ao = 70,
  jo = .03;

function Ls(i, t, s, e) {
  i.cancelScheduledValues(s), i.setValueAtTime(i.value, s), i.setTargetAtTime(t, s, e)
}
class Lo {
  constructor(t) {
    l(this, "mix");
    l(this, "dark");
    l(this, "pad");
    l(this, "hum");
    l(this, "glow");
    l(this, "bend");
    l(this, "pan");
    l(this, "rush");
    l(this, "rushBand");
    l(this, "sources", []);
    l(this, "nodes", []);
    l(this, "was", {
      hum: -1,
      glow: -1,
      cents: 1e9,
      pan: 2,
      room: -1
    });
    this.mix = t;
    const s = t.ctx,
      e = s.currentTime,
      n = this.loop(t.brown),
      a = new BiquadFilterNode(s, {
        type: "lowpass",
        frequency: 170,
        Q: .4
      });
    this.dark = new GainNode(s, {
      gain: 0
    }), this.dark.gain.setTargetAtTime(We, e, 1.2), n.connect(a).connect(this.dark).connect(t.room.dry), this.pad = new GainNode(s, {
      gain: 0
    }), this.pad.gain.setTargetAtTime(1, e, 2.5);
    const o = new BiquadFilterNode(s, {
      type: "lowpass",
      frequency: 1400,
      Q: .3
    });
    this.pad.connect(o), o.connect(t.room.dry), o.connect(t.room.wet), So.forEach(([m, w, f], x) => {
      const y = new OscillatorNode(s, {
          frequency: m,
          detune: (x % 2 ? 1 : -1) * 3
        }),
        v = new GainNode(s, {
          gain: w
        }),
        _ = new OscillatorNode(s, {
          frequency: f
        }),
        D = new GainNode(s, {
          gain: w
        });
      _.connect(D).connect(v.gain), y.connect(v).connect(this.pad), this.start(y, _), this.nodes.push(v, D)
    }), this.bend = new ConstantSourceNode(s, {
      offset: 0
    });
    const r = new GainNode(s, {
        gain: .5
      }),
      c = [
        [St.pitch, .7, !0],
        [St.pitch * 1.004, .5, !0],
        [St.pitch / 2, .35, !1]
      ];
    for (const [m, w, f] of c) {
      const x = new OscillatorNode(s, {
        frequency: m
      });
      f && x.setPeriodicWave(t.humWave);
      const y = new GainNode(s, {
        gain: w
      });
      this.bend.connect(x.detune), x.connect(y).connect(r), this.start(x), this.nodes.push(y)
    }
    const h = new GainNode(s, {
        gain: .92
      }),
      d = new OscillatorNode(s, {
        frequency: .7
      }),
      g = new GainNode(s, {
        gain: .08
      });
    d.connect(g).connect(h.gain), this.start(d), this.glow = new BiquadFilterNode(s, {
      type: "lowpass",
      frequency: At.rest,
      Q: .7
    }), this.hum = new GainNode(s, {
      gain: 0
    }), this.pan = new StereoPannerNode(s), r.connect(this.glow).connect(h).connect(this.hum), this.hum.connect(this.pan), this.pan.connect(t.hum.dry), this.pan.connect(t.hum.wet);
    const p = this.loop(t.noise);
    this.rushBand = new BiquadFilterNode(s, {
      type: "bandpass",
      frequency: 900,
      Q: 1.1
    }), this.rush = new GainNode(s, {
      gain: 0
    }), p.connect(this.rushBand).connect(this.rush).connect(this.pan), this.bend.start(), this.sources.push(this.bend), this.nodes.push(a, o, r, h, g)
  }
  follow(t) {
    const s = this.mix.ctx.currentTime,
      e = t.moving && !t.paused,
      n = t.lance && e,
      a = e ? n ? St.lance : St.gain : 0,
      o = n ? At.lance : At.rest,
      r = Math.round(Math.max(0, t.speed - 5) * 9),
      c = t.paused ? .55 : 1,
      h = this.was;
    a !== h.hum && (Ls(this.hum.gain, a, s, e ? .08 : .05), h.hum = a), o !== h.glow && (Ls(this.glow.frequency, o, s, .2), h.glow = o), Math.abs(r - h.cents) >= 5 && (Ls(this.bend.offset, r, s, .3), h.cents = r), Math.abs(t.pan - h.pan) > .01 && (this.pan.pan.setTargetAtTime(t.pan, s, .04), h.pan = t.pan), c !== h.room && (this.dark.gain.setTargetAtTime(We * c, s, .3), this.pad.gain.setTargetAtTime(c, s, .3), h.room = c), e && t.swing > 0 && this.swing(t.swing, s, a, o, r)
  }
  swing(t, s, e, n, a) {
    const o = s + .05,
      r = .12,
      c = this.bend.offset;
    c.cancelScheduledValues(s), c.setValueAtTime(a, s), c.linearRampToValueAtTime(a + Ao * t, o), c.setTargetAtTime(a, o, r);
    const h = this.hum.gain;
    h.cancelScheduledValues(s), h.setValueAtTime(e, s), h.linearRampToValueAtTime(e * (1 + 1.6 * t), o), h.setTargetAtTime(e, o, r * 1.4);
    const d = this.glow.frequency;
    d.cancelScheduledValues(s), d.setValueAtTime(n, s), d.linearRampToValueAtTime(n + (At.swing - At.rest) * t, o), d.setTargetAtTime(n, o, r * 1.6);
    const g = this.rush.gain;
    g.cancelScheduledValues(s), g.setValueAtTime(0, s), g.linearRampToValueAtTime(jo * t, s + .04), g.setTargetAtTime(0, s + .04, .09);
    const p = this.rushBand.frequency;
    p.cancelScheduledValues(s), p.setValueAtTime(500, s), p.exponentialRampToValueAtTime(1800, s + .06), p.setTargetAtTime(700, s + .06, .12)
  }
  stop() {
    for (const t of this.sources) t.stop(), t.disconnect();
    for (const t of [...this.nodes, this.dark, this.pad, this.glow, this.hum, this.pan, this.rush, this.rushBand]) t.disconnect();
    this.sources = []
  }
  loop(t) {
    const s = new AudioBufferSourceNode(this.mix.ctx, {
      buffer: t,
      loop: !0
    });
    return s.start(this.mix.ctx.currentTime, Math.random() * t.duration), this.sources.push(s), s
  }
  start(...t) {
    for (const s of t) s.start(), this.sources.push(s)
  }
}

function Ks(i, t, s, e, n) {
  i.setValueAtTime(0, t), i.linearRampToValueAtTime(s, t + e), i.exponentialRampToValueAtTime(Math.max(1e-6, s * 1e-4), t + e + n)
}

function M(i, t, s) {
  const e = i.ctx,
    n = new OscillatorNode(e, {
      type: s.type ?? "sine",
      detune: s.detune ?? 0
    });
  s.from !== void 0 ? (n.frequency.setValueAtTime(s.from, t), n.frequency.exponentialRampToValueAtTime(s.freq, t + (s.glide ?? .02))) : n.frequency.setValueAtTime(s.freq, t);
  const a = s.attack ?? .004,
    o = new GainNode(e, {
      gain: 0
    });
  Ks(o.gain, t, s.gain, a, s.decay), n.connect(o).connect(i.input), n.start(t), n.stop(t + a + s.decay + .03), i.hold(n)
}

function G(i, t, s, e) {
  const n = t.ctx,
    a = e.brown ? i.brown : i.noise,
    o = new AudioBufferSourceNode(n, {
      buffer: a
    }),
    r = e.attack ?? .003,
    c = r + e.decay + .03,
    h = new BiquadFilterNode(n, {
      type: e.filter ?? "bandpass",
      Q: e.q ?? 1
    });
  h.frequency.setValueAtTime(e.freq, s), e.to !== void 0 && h.frequency.exponentialRampToValueAtTime(e.to, s + c);
  const d = new GainNode(n, {
    gain: 0
  });
  Ks(d.gain, s, e.gain, r, e.decay), o.connect(h).connect(d).connect(t.input), o.start(s, Math.random() * Math.max(0, a.duration - c)), o.stop(s + c), t.hold(o)
}

function L(i, t, s, e, n, a = .5) {
  for (const [o, r, c] of Oo) {
    const h = s * o;
    if (h > 15e3) continue;
    const d = o > 1 ? .55 + .9 * a : 1;
    M(i, t, {
      freq: h,
      gain: e * r * d,
      decay: n * c,
      attack: .003 + .002 * o
    })
  }
  M(i, t, {
    freq: s * 1.0032,
    gain: e * .45,
    decay: n * .85,
    attack: .006
  })
}
const Oo = [
  [1, 1, 1],
  [2.756, .32, .5],
  [5.404, .12, .26],
  [8.933, .05, .14]
];

function Lt(i, t, s, e, n) {
  M(i, t, {
    freq: s,
    gain: e,
    decay: n,
    attack: .002
  }), s * 2.756 < 15e3 && M(i, t, {
    freq: s * 2.756,
    gain: e * .25,
    decay: n * .5,
    attack: .002
  })
}

function rt(i, t, s, e, n, a = 1) {
  for (let o = 0; o < s; o++) {
    const r = t + e * Math.random() ** 1.6,
      c = 12 + Math.floor(Math.random() * 7);
    Lt(i, r, k(c) / a, n * (.6 + .4 * Math.random()), (.05 + .07 * Math.random()) * a)
  }
}

function wt(i, t, s, e, n, a, o = "sine") {
  s.forEach((r, c) => {
    M(i, t, {
      freq: r,
      gain: e,
      attack: n,
      decay: a,
      type: o,
      detune: (c % 2 ? 1 : -1) * 4
    })
  })
}

function lt(i, t, s, e, n, a, o = .5) {
  s.forEach((r, c) => L(i, t + c * e, k(r), n, a, o))
}
const Eo = [
  [1, .7, !0],
  [1.004, .5, !0],
  [.5, .5, !1]
];

function Cs(i, t, s, e) {
  const n = t.ctx,
    a = e.attack + e.decay,
    o = new BiquadFilterNode(n, {
      type: "lowpass",
      Q: e.q ?? .8
    });
  o.frequency.setValueAtTime(e.glowFrom, s), o.frequency.exponentialRampToValueAtTime(e.glowTo, s + a);
  const r = new GainNode(n, {
    gain: 0
  });
  Ks(r.gain, s, e.gain, e.attack, e.decay), o.connect(r).connect(t.input);
  for (const [c, h, d] of Eo) {
    const g = new OscillatorNode(n);
    d && g.setPeriodicWave(i.humWave), g.frequency.setValueAtTime(e.from * c, s), g.frequency.exponentialRampToValueAtTime(e.to * c, s + e.glide);
    const p = new GainNode(n, {
      gain: h
    });
    g.connect(p).connect(o), g.start(s), g.stop(s + a + .03), t.hold(g)
  }
}

function H(i, t, s, e, n, a = s * 1.6) {
  M(i, t, {
    freq: s,
    from: a,
    glide: .05,
    gain: e,
    decay: n,
    attack: .004
  }), M(i, t, {
    freq: s * 2,
    from: a * 2,
    glide: .05,
    gain: e * .35,
    decay: n * .6,
    attack: .004
  })
}

function Is(i, t, s, e) {
  Cs(i, t, s, {
    from: 30,
    to: 58,
    glide: .3,
    gain: e * 1.4,
    attack: .03,
    decay: .6,
    glowFrom: 140,
    glowTo: 900
  }), G(i, t, s, {
    freq: 1200,
    to: 4200,
    q: 1.2,
    gain: e * .45,
    attack: .01,
    decay: .24
  }), H(t, s, 55, e * 1.6, .35, 38)
}
const is = 3;

function Po(i, t) {
  switch (t) {
    case "clink":
      return {
        bus: i.shards, wet: .5
      };
    case "paddle":
    case "rail":
    case "solid":
      return {
        bus: i.effects, wet: .22
      };
    case "shatter":
    case "crack":
    case "chime":
    case "drop":
      return {
        bus: i.effects, wet: .42
      };
    default:
      return {
        bus: i.effects, wet: .65
      }
  }
}

function _o(i, t, s) {
  const e = s + t.delay;
  if (t.kind === "split") {
    dn(i, e, t);
    return
  }
  if (t.kind === "laser") {
    Ro(i, e, t);
    return
  }
  const {
    bus: n,
    wet: a
  } = Po(i, t.kind), o = i.voice(n, e, is, t, a);
  switch (t.kind) {
    case "shatter": {
      const r = t.slow ? 2 : 1,
        c = t.slow ? 2.6 : 1;
      G(i, o, e, {
        freq: 4200 / r,
        q: .9,
        gain: .025,
        attack: .002,
        decay: .035 * c
      }), L(o, e, t.pitch / r, .042, .95 * c, t.bright), H(o, e, 85 / r, .04, .14 * c), rt(o, e + .008, 3 + Math.floor(Math.random() * 3), .13 * c, .016, r), t.slow && G(i, o, e, {
        freq: 300,
        to: 120,
        gain: .05,
        attack: .08,
        decay: 1.4,
        brown: !0,
        filter: "lowpass"
      });
      return
    }
    case "crack":
      G(i, o, e, {
        freq: 2600,
        q: 1.4,
        gain: .03,
        decay: .025
      }), L(o, e, t.pitch / 2, .045, .4, t.bright * .6), H(o, e, 95, .03, .1), rt(o, e + .01, 1, .05, .015);
      return;
    case "chime":
      L(o, e, t.pitch, .026, .75, t.bright), Math.random() < .5 && rt(o, e + .01, 1, .08, .012);
      return;
    case "clink": {
      const r = t.slow ? 1.7 : 1;
      Lt(o, e, t.pitch / r, .03 * t.gain, (.03 + .05 * Math.random()) * r);
      return
    }
    case "paddle": {
      const r = 220 * (1 + .12 * Math.abs(t.off));
      H(o, e, 62, .16, .18), M(o, e, {
        freq: r,
        from: r * 1.6,
        glide: .018,
        gain: .11,
        decay: .16,
        attack: .003
      }), Cs(i, o, e, {
        from: 90,
        to: 58,
        glide: .06,
        gain: .04,
        attack: .004,
        decay: .18,
        glowFrom: 1400,
        glowTo: 360
      }), M(o, e, {
        freq: r * 2,
        gain: .045,
        decay: .07
      }), M(o, e, {
        freq: k(10),
        gain: .018,
        decay: .12,
        attack: .003
      });
      return
    }
    case "rail":
      M(o, e, {
        freq: 1320,
        gain: .048,
        decay: .07
      }), G(i, o, e, {
        freq: 5200,
        q: 2,
        gain: .017,
        decay: .014
      });
      return;
    case "solid":
      M(o, e, {
        freq: 150,
        from: 210,
        glide: .03,
        gain: .1,
        decay: .13
      }), G(i, o, e, {
        freq: 700,
        filter: "lowpass",
        gain: .03,
        decay: .05
      }), H(o, e, 58, .08, .14);
      return;
    case "launch":
      Is(i, o, e, .065), L(o, e + .08, k(8), .014, .9, .4);
      return;
    case "lost":
      Cs(i, o, e, {
        from: 58,
        to: 22,
        glide: .6,
        gain: .1,
        attack: .01,
        decay: .75,
        glowFrom: 1e3,
        glowTo: 100
      }), M(o, e, {
        freq: 165,
        from: 660,
        glide: 1.1,
        gain: .035,
        attack: .03,
        decay: 1.5
      }), H(o, e, 42, .17, .8, 82), G(i, o, e, {
        freq: 700,
        to: 110,
        filter: "lowpass",
        gain: .08,
        attack: .06,
        decay: 1.1,
        brown: !0
      });
      return;
    case "over":
      [659.26, 523.25, 440].forEach((r, c) => L(o, e + c * .36, r, .06, 2.4, .3)), wt(o, e, [110, 164.81, 220, 261.63], .035, .7, 3.6, "triangle"), M(o, e, {
        freq: 55,
        gain: .13,
        attack: .5,
        decay: 3.4
      }), M(o, e, {
        freq: 82.41,
        gain: .04,
        attack: .6,
        decay: 3
      });
      return;
    case "cleared": {
      M(o, e, {
        freq: 55,
        from: 70,
        glide: .3,
        gain: .19,
        attack: .02,
        decay: 2.6
      }), M(o, e, {
        freq: 110,
        from: 140,
        glide: .3,
        gain: .06,
        attack: .02,
        decay: 1.4
      }), wt(o, e, [220, 329.63, 440, 554.37, 659.26], .03, .3, 3.2);
      const r = t.clean ? [5, 6, 7, 8, 9, 10, 11, 12, 13, 15] : [5, 6, 7, 8, 9, 10, 11, 12];
      lt(o, e + .08, r, .06, .035, 1.6, .6), G(i, o, e + .1, {
        freq: 7e3,
        filter: "highpass",
        gain: .012,
        attack: .4,
        decay: 1.6
      });
      return
    }
    case "rise": {
      G(i, o, e, {
        freq: 90,
        to: 420,
        filter: "lowpass",
        q: .7,
        gain: .2,
        attack: 1.1,
        decay: 1,
        brown: !0
      }), M(o, e, {
        freq: 55,
        from: 41.2,
        glide: 1.4,
        gain: .17,
        attack: 1,
        decay: 1.4
      }), M(o, e, {
        freq: 110,
        from: 82.4,
        glide: 1.4,
        gain: .045,
        attack: 1,
        decay: 1.2
      }), wt(o, e + .2, [329.63, 440, 493.88], .016, 1.1, 1.8), H(o, e + 1.5, 50, .16, .45, 74), L(o, e + 1.52, k(5), .03, 1.8, .4), t.fresh && (L(o, e + 1.52, k(0), .025, 2.2, .3), L(o, e + 1.52, k(3), .02, 2, .3));
      return
    }
    case "flare":
      H(o, e, 50, .11, .6, 125), G(i, o, e, {
        freq: 420,
        to: 1500,
        q: .8,
        gain: .036,
        attack: .04,
        decay: .45
      }), rt(o, e + .03, 4, .3, .01);
      return;
    case "freed":
      M(o, e, {
        freq: k(13),
        from: k(8),
        glide: .16,
        gain: .08,
        attack: .006,
        decay: .3
      }), rt(o, e + .08, 3, .2, .025);
      return;
    case "pane":
      G(i, o, e, {
        freq: 3400,
        q: .7,
        gain: .04,
        decay: .16
      }), L(o, e, k(0), .055, 1.8, .6), L(o, e + .01, k(3), .035, 1.4, .6), H(o, e, 52, .15, .4, 95), rt(o, e + .02, 9, .4, .016);
      return;
    case "light":
      lt(o, e, [8, 10, 11, 13], .075, .035, 1.2, .5), wt(o, e, [659.26, 880], .015, .12, 1.4);
      return;
    case "drop":
      M(o, e, {
        freq: 660,
        from: 880,
        glide: .015,
        gain: .04,
        decay: .07
      }), Lt(o, e, k(13), .065, .14), Lt(o, e + .1, k(13), .04, .11), Lt(o, e + .17, k(13), .022, .09);
      return;
    case "caught":
      H(o, e, 70, .08, .14), M(o, e, {
        freq: 330,
        from: 440,
        glide: .02,
        gain: .05,
        decay: .12
      }), Fo(i, o, e + .04, t.power);
      return;
    case "ended":
      lt(o, e, t.bad ? [5, 8] : [8, 5], .11, .022, .8, .3);
      return
  }
}

function Ro(i, t, s) {
  const e = (s.shot % 2 ? .94 : 1) * (.98 + .04 * Math.random()),
    n = s.bolts.length > 0 ? s.bolts : [s.pan],
    a = i.blaster;
  a && n.forEach((r, c) => {
    const h = i.voice(i.effects, t, is, {
        pan: r,
        far: s.far
      }, .6),
      d = new AudioBufferSourceNode(i.ctx, {
        buffer: a,
        playbackRate: e * (c % 2 ? 1.012 : 1)
      }),
      g = new GainNode(i.ctx, {
        gain: .12
      });
    d.connect(g).connect(h.input), d.start(t + c % 2 * .004), h.hold(d)
  });
  const o = i.voice(i.effects, t, is, s, .5);
  H(o, t, 46, .2, .32, 150)
}

function dn(i, t, s) {
  const e = k(8);
  [k(7), e, k(10)].forEach((n, a) => {
    const o = Math.max(-1, Math.min(1, s.pan + (a - 1) * .45)),
      r = i.voice(i.effects, t, is, {
        pan: o,
        far: s.far
      }, .7);
    M(r, t, {
      freq: n,
      from: e,
      glide: .28,
      gain: .026,
      attack: .01,
      decay: 1.1
    }), M(r, t, {
      freq: n * 2.756,
      from: e * 2.756,
      glide: .28,
      gain: .005,
      decay: .5
    })
  })
}

function Fo(i, t, s, e) {
  switch (e) {
    case "prism":
      dn(i, s, {
        pan: 0,
        far: 0
      });
      return;
    case "laser":
      Is(i, t, s, .07), lt(t, s + .1, [5, 7, 8, 10], .045, .02, .8, .8);
      return;
    case "wide":
      wt(t, s, [220, 329.63, 440, 659.26], .02, .06, 1.3), L(t, s, k(5), .025, 1.2, .4);
      return;
    case "slow":
      M(t, s, {
        freq: k(5),
        from: k(8),
        glide: .5,
        gain: .035,
        attack: .02,
        decay: 1.4
      }), M(t, s, {
        freq: k(5) * 1.003,
        from: k(8),
        glide: .55,
        gain: .02,
        attack: .02,
        decay: 1.3
      });
      return;
    case "hold":
      wt(t, s, [k(5), k(8)], .025, .1, 1.3), L(t, s, k(10), .015, .9, .5);
      return;
    case "lance":
      Is(i, t, s, .06), M(t, s, {
        freq: k(10),
        from: k(5),
        glide: .24,
        gain: .028,
        attack: .01,
        decay: .7,
        type: "triangle"
      }), L(t, s + .24, k(10), .03, 1.1, .9);
      return;
    case "burst":
      lt(t, s, [8, 8, 10], .07, .028, .7, .7), rt(t, s + .14, 4, .2, .012);
      return;
    case "spectrum":
      lt(t, s, [5, 6, 7, 8, 9, 10, 11, 12, 13, 14], .035, .02, .9, .8);
      return;
    case "spare":
      lt(t, s, [8, 10, 13], .08, .03, 1.1, .5);
      return;
    case "pane":
      L(t, s, k(0), .04, 1.6, .7), L(t, s + .05, k(5), .025, 1.3, .7);
      return;
    case "shrink":
      M(t, s, {
        freq: 659.26,
        gain: .03,
        decay: .35,
        type: "triangle"
      }), M(t, s + .16, {
        freq: 622.25,
        gain: .03,
        decay: .6,
        type: "triangle"
      });
      return;
    case "fog":
      G(i, t, s, {
        freq: 380,
        to: 160,
        filter: "lowpass",
        gain: .07,
        attack: .5,
        decay: 1.6,
        brown: !0
      }), M(t, s, {
        freq: 103.83,
        from: 110,
        glide: 1.2,
        gain: .05,
        attack: .4,
        decay: 1.6
      });
      return
  }
}
const un = "codevember-breaking-light-sound",
  fn = .7,
  Co = 1.6,
  Io = {
    title: .55,
    watch: .85,
    play: 1
  },
  qo = 56,
  Bo = 1600;
class Go {
  constructor() {
    l(this, "state");
    l(this, "ctx", null);
    l(this, "mix", null);
    l(this, "room", null);
    l(this, "cues", new po);
    l(this, "told", new Set);
    l(this, "mixLevels", {
      effects: 1,
      shards: 1,
      ambience: 1,
      hum: 1,
      echo: 1
    });
    l(this, "was", {
      pilot: -1,
      fog: !1
    });
    l(this, "hidden", () => {
      this.ctx && (document.hidden ? this.ctx.suspend() : this.state.on && this.ctx.resume())
    });
    l(this, "subscribe", t => (this.told.add(t), () => {
      this.told.delete(t)
    }));
    l(this, "read", () => this.state);
    this.state = {
      on: !1,
      level: Wo()
    }
  }
  get on() {
    return this.state.on
  }
  set on(t) {
    if (t === this.state.on) return;
    const s = t && this.state.level < .05 ? fn : this.state.level;
    this.change({
      on: t,
      level: s
    })
  }
  get level() {
    return this.state.level
  }
  set level(t) {
    const s = Math.max(0, Math.min(1, t));
    this.change({
      on: this.state.on || s > 0,
      level: s
    }), Vo(s)
  }
  toggle() {
    this.on = !this.on
  }
  get effects() {
    return this.mixLevels.effects
  }
  set effects(t) {
    this.mixLevels.effects = t, this.was.pilot = -1
  }
  get shards() {
    return this.mixLevels.shards
  }
  set shards(t) {
    this.mixLevels.shards = t, this.was.pilot = -1
  }
  get ambience() {
    return this.mixLevels.ambience
  }
  set ambience(t) {
    var s;
    this.mixLevels.ambience = t, (s = this.mix) == null || s.room.set(t, this.mix.ctx.currentTime)
  }
  get hum() {
    return this.mixLevels.hum
  }
  set hum(t) {
    var s;
    this.mixLevels.hum = t, (s = this.mix) == null || s.hum.set(t, this.mix.ctx.currentTime)
  }
  get echo() {
    return this.mixLevels.echo
  }
  set echo(t) {
    var s;
    this.mixLevels.echo = t, (s = this.mix) == null || s.echo.gain.setTargetAtTime(.8 * t, this.mix.ctx.currentTime, .1)
  }
  hear(t, s, e) {
    const {
      mix: n,
      room: a,
      ctx: o
    } = this;
    if (!n || !a || !o || !this.state.on || o.state !== "running") {
      this.cues.follow(t, e);
      return
    }
    const r = o.currentTime + .01,
      c = Io[e.mode];
    c !== this.was.pilot && (n.effects.set(this.mixLevels.effects * c, r, .3), n.shards.set(this.mixLevels.shards * c, r, .3), this.was.pilot = c);
    const h = e.powers.includes("fog");
    h !== this.was.fog && (n.muffle.frequency.setTargetAtTime(h ? Bo : 2e4, r, h ? .5 : .8), this.was.fog = h);
    const d = n.ringing > qo;
    for (const g of this.cues.of(t, s, e)) d && (g.kind === "clink" || g.kind === "chime") || _o(n, g, r);
    a.follow({
      pan: $s(e.ball.x),
      speed: e.speed,
      moving: e.moving,
      paused: e.paused,
      lance: e.powers.includes("lance"),
      swing: Do(t)
    })
  }
  close() {
    var t, s;
    this.state = {
      on: !1,
      level: this.state.level
    }, document.removeEventListener("visibilitychange", this.hidden), (t = this.room) == null || t.stop(), (s = this.ctx) == null || s.close(), this.ctx = null, this.mix = null, this.room = null
  }
  change(t) {
    this.state = t, t.on && this.start();
    const {
      ctx: s,
      mix: e
    } = this;
    if (s && e) {
      const n = s.currentTime;
      e.master.gain.cancelScheduledValues(n), e.master.gain.setTargetAtTime(t.on ? Co * t.level ** 2 : 0, n, .06), t.on ? s.resume() : setTimeout(() => {
        !this.state.on && this.ctx === s && s.suspend()
      }, 400)
    }
    for (const n of this.told) n()
  }
  start() {
    if (this.ctx) return;
    document.addEventListener("visibilitychange", this.hidden);
    const t = new AudioContext({
        latencyHint: "interactive"
      }),
      s = new To(t);
    s.room.set(this.mixLevels.ambience, t.currentTime, .01), s.hum.set(this.mixLevels.hum, t.currentTime, .01), s.echo.gain.value = .8 * this.mixLevels.echo, this.ctx = t, this.mix = s, this.room = new Lo(s), this.was.pilot = -1, this.was.fog = !1
  }
}

function Do(i) {
  let t = 0;
  for (const s of i) s.kind === "bounce" ? t = Math.max(t, s.on === "paddle" ? 1 : s.on === "rail" ? .55 : .7) : s.kind === "broke" && !s.fused && (t = Math.max(t, .8));
  return t
}

function Wo() {
  try {
    const i = JSON.parse(localStorage.getItem(un) ?? "null");
    if (typeof i == "object" && i !== null && "level" in i && typeof i.level == "number") return Math.max(0, Math.min(1, i.level))
  } catch {}
  return fn
}

function Vo(i) {
  try {
    localStorage.setItem(un, JSON.stringify({
      level: i
    }))
  } catch {}
}
const Ho = [{
  keys: ["move"],
  touch: ["drag"],
  does: "Move the paddle"
}, {
  keys: ["click"],
  touch: ["tap"],
  does: "Send the light"
}, {
  keys: ["hold"],
  touch: ["hold"],
  does: "Fire, with a laser"
}, {
  keys: ["←", "→"],
  touch: [],
  does: "Move the paddle, by the keys"
}, {
  keys: ["Space"],
  touch: [],
  does: "Send the light, by the keys"
}, {
  keys: ["scroll"],
  touch: [],
  does: "Come nearer, further"
}, {
  keys: ["P"],
  touch: [],
  does: "Pause"
}, {
  keys: ["V"],
  touch: [],
  does: "From behind, from above"
}, {
  keys: ["M"],
  touch: [],
  does: "Sound on, off"
}];

function Uo() {
  const i = S.useRef(null),
    t = S.useRef(null),
    s = S.useMemo(Ba, []),
    [e, n] = S.useState(!1),
    [a, o] = S.useState(null),
    [r, c] = S.useState(null),
    [h, d] = S.useState("behind"),
    {
      pops: g,
      add: p,
      done: m
    } = to(),
    [w] = S.useState(() => new Go);
  S.useEffect(() => () => w.close(), [w]);
  const f = S.useCallback(() => {
      var b;
      Ga(s.wall, ((b = t.current) == null ? void 0 : b.carry()) ?? s.settings)
    }, [s]),
    {
      mount: x,
      error: y
    } = fi({
      bloom: null,
      fov: Aa,
      maxPixelRatio: on,
      background: "#040507"
    }, b => {
      let A;
      try {
        A = new _a(b, {
          onReady: () => n(!0),
          onFacts: o,
          onPops: p
        }, {
          wall: s.wall,
          seed: 1 + Math.floor(Math.random() * 9999),
          sound: w
        })
      } catch (I) {
        c(I instanceof Error ? I.message : String(I));
        return
      }
      i.current = A;
      let pt = !1;
      return pi(async () => {
        const {
          breakingPanel: I
        } = await import("./panel-DrGfmI8B.js");
        return {
          breakingPanel: I
        }
      }, __vite__mapDeps([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13])).then(({
        breakingPanel: I
      }) => {
        pt || (t.current = I(A, s.settings, f), f())
      }), () => {
        var I;
        pt = !0, (I = t.current) == null || I.dispose(), t.current = null, A.dispose(), i.current = null
      }
    });
  S.useEffect(() => {
    const b = document.documentElement;
    return b.classList.add("bl-theme"), () => b.classList.remove("bl-theme")
  }, []), S.useEffect(() => {
    const b = i.current;
    b && (b.view = h)
  }, [h, e]), S.useEffect(() => {
    const b = A => {
      A.target instanceof HTMLInputElement || A.metaKey || A.ctrlKey || A.altKey || (A.key === "v" || A.key === "V" ? d(pt => pt === "behind" ? "above" : "behind") : (A.key === "m" || A.key === "M") && !A.repeat && w.toggle())
    };
    return addEventListener("keydown", b), () => removeEventListener("keydown", b)
  }, [w]);
  const v = () => {
      var b;
      return (b = i.current) == null ? void 0 : b.play(!0)
    },
    _ = () => {
      var b;
      return (b = i.current) == null ? void 0 : b.watch()
    },
    D = () => {
      const b = i.current;
      b && (b.mode === "watch" ? b.play(!1) : b.watch())
    },
    Y = () => {
      const b = i.current;
      b && (b.game.paused = !b.game.paused)
    },
    N = e ? a : null,
    C = N == null ? void 0 : N.mode,
    at = () => N ? N.mode === "title" ? u.jsx(Ka, {
      facts: N,
      onPlay: v,
      onWatch: _
    }) : N.paused ? u.jsx(Ya, {
      facts: N,
      view: h,
      onView: d,
      onResume: Y,
      onNew: v,
      onPilot: D
    }) : N.mode === "play" && N.phase === "over" ? u.jsx(Xa, {
      facts: N,
      onAgain: v,
      onPilot: _
    }) : N.phase === "rising" ? u.jsx(Za, {
      facts: N
    }) : u.jsx(Qa, {
      facts: N
    }) : null;
  return u.jsx(gi, {
    slug: "breaking-light",
    stage: x,
    error: y ?? r,
    loading: e ? null : "Cutting the glass",
    hud: N && C !== "title" && u.jsx(Va, {
      facts: N,
      onPilot: D,
      onPause: Y
    }),
    controls: Ho,
    coachFoot: Ca,
    coachMore: Ia,
    coachAt: "middle",
    quiet: !0,
    children: N && u.jsxs("div", {
      className: `bl-hud is-${C}`,
      children: [u.jsx(so, {
        pops: g,
        done: m
      }), u.jsx("div", {
        className: "bl-middle",
        children: at()
      }), C !== "title" && u.jsx(Ja, {
        facts: N
      }), u.jsx(io, {
        sound: w
      })]
    })
  })
}
const sr = Object.freeze(Object.defineProperty({
  __proto__: null,
  default: Uo
}, Symbol.toStringTag, {
  value: "Module"
}));
export {
  kt as P, sr as i
};