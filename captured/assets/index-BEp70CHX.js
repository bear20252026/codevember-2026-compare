const __vite__mapDeps = (i, m = __vite__mapDeps, d = (m.f || (m.f = ["assets/panel-4llGLikt.js", "assets/panel-CekO1Wok.js", "assets/values-BVj0PxuC.js", "assets/panel-BSmx9Qao.css", "assets/codevember-DZnWM2p0.js", "assets/codevember-BYR8F-_s.css", "assets/tour-world-DBxwXE8r.js", "assets/cloud-volume-DnOXOMsP.js", "assets/cloud-noise-7u1VXvl-.js", "assets/rng-CXptGRYr.js", "assets/data-url-C7upSYRT.js", "assets/three.module-DuJ7aB0h.js", "assets/BufferGeometryUtils-CCLN_Tpk.js", "assets/sites-D4o6zQ1Z.js", "assets/bar-BISbbY9N.js", "assets/bar-6Bpps3vF.css", "assets/resolution-DeMJQy0C.js", "assets/list-C0AetvxT.js", "assets/settle-CtqUkAcO.js", "assets/pick-CFzEyvS4.js"]))) => i.map(i => d[i]);
var nl = Object.defineProperty;
var al = (a, t, e) => t in a ? nl(a, t, {
  enumerable: !0,
  configurable: !0,
  writable: !0,
  value: e
}) : a[t] = e;
var b = (a, t, e) => al(a, typeof t != "symbol" ? t + "" : t, e);
import {
  u as O,
  v as Q,
  aJ as fi,
  be as As,
  Q as pi,
  R as ol,
  F as pe,
  i as v,
  X as zs,
  W as gi,
  bf as wi,
  C as Jt,
  aR as Ze,
  a6 as pt,
  bg as sa,
  b9 as il,
  bh as rl,
  bi as Ja,
  bj as ll,
  f as dn,
  bk as cl,
  w as hl,
  a_ as Xa,
  aq as na,
  x as tt,
  ae as dl,
  y as U,
  c as ul,
  d as ml,
  am as Qa,
  J as fl,
  bl as pl,
  bm as gl,
  b1 as to,
  O as wl,
  m as nt,
  n as H,
  bn as bl,
  l as re,
  ak as D,
  bo as yl,
  bp as kl,
  a7 as ut,
  a3 as vl,
  g as bt,
  aE as bi,
  a5 as dt,
  p as ns,
  o as st,
  as as ie,
  bq as rt,
  I as _t,
  z as ct,
  q as Dt,
  A as Ht,
  Y as un,
  br as eo,
  bs as so,
  bt as xl,
  aw as no,
  aC as Ml,
  bu as Sl,
  bv as $l,
  bw as Tl,
  aF as ao,
  E as jl,
  aI as El,
  bx as yi,
  G as zl,
  by as _l,
  U as Cs,
  bz as Zt,
  ab as ge,
  bA as Me,
  bB as Nn,
  av as Ll,
  e as Nl,
  aG as ki,
  bC as Al,
  P as Pl,
  bD as Hl,
  aM as Cl,
  bE as Rl,
  bF as Il,
  aL as Fl,
  az as Ol,
  bG as Bl,
  ay as ql,
  bH as Dl,
  r as V,
  j as f,
  bb as Xt,
  bc as Lt,
  bI as Wl,
  b as Gl,
  h as vi,
  bJ as Kl,
  bK as Ul,
  bL as Vl,
  aY as oo,
  aV as Yl,
  aW as Zl,
  bM as Jl
} from "./codevember-DZnWM2p0.js";
import {
  p as Xl,
  W as An,
  m as Ql,
  t as tc,
  a as ec,
  v as sc,
  b as nc,
  r as ac,
  c as oc,
  f as ic,
  d as rc,
  T as io,
  B as ya,
  e as lc,
  h as cc,
  g as hc,
  i as dc,
  j as uc,
  k as mc,
  K as mn,
  s as ka,
  L as fc,
  l as ro,
  n as _s,
  o as lo,
  F as xe,
  R as xi,
  S as Ps,
  q as Ys,
  u as pc,
  w as gc,
  x as Mi,
  y as Pn,
  z as wc,
  A as bc,
  C as yc,
  D as kc,
  E as ys,
  P as vc,
  G as xc,
  H as Mc,
  I as Hn,
  J as Sc,
  M as as,
  N as $c,
  O as Yt,
  Q as Cn,
  U as Rn,
  V as In,
  X as co,
  Y as Tc,
  Z as jc,
  _ as Ec,
  $ as zc,
  a0 as _c,
  a1 as fn,
  a2 as Lc,
  a3 as Nc,
  a4 as Ac
} from "./tour-world-DBxwXE8r.js";
import {
  K as va,
  t as Pc,
  P as Ve,
  g as Hc,
  r as Se,
  c as Cc,
  o as Rc,
  a as Ic,
  b as Si,
  f as Fc
} from "./sites-D4o6zQ1Z.js";
import {
  u as aa,
  G as Oc,
  a as ks,
  P as xa,
  g as Bc,
  V as qc,
  T as Dc,
  N as Wc
} from "./bar-BISbbY9N.js";
import {
  P as Gc
} from "./resolution-DeMJQy0C.js";
import {
  f as Kc
} from "./values-BVj0PxuC.js";
import {
  S as Uc
} from "./list-C0AetvxT.js";
import {
  s as Vc
} from "./settle-CtqUkAcO.js";
import {
  P as Yc
} from "./pick-CFzEyvS4.js";
const os = [{
  name: "As the land says",
  style: {
    kind: "land"
  }
}, {
  name: "By a river",
  style: {
    kind: "place",
    place: "river"
  }
}, {
  name: "On a lake shore",
  style: {
    kind: "place",
    place: "lake"
  }
}, {
  name: "On the plains",
  style: {
    kind: "place",
    place: "plains"
  }
}, {
  name: "In the forest",
  style: {
    kind: "place",
    place: "forest"
  }
}, {
  name: "On a mesa",
  style: {
    kind: "place",
    place: "mesa"
  }
}];

function $i(a) {
  const t = JSON.stringify(a);
  return Math.max(0, os.findIndex(e => JSON.stringify(e.style) === t))
}
const Zs = 128;

function ho(...a) {
  let t = 2166136261;
  for (const e of a) t = Math.imul(t ^ (e | 0), 16777619), t ^= t >>> 15, t = Math.imul(t, 739982445), t ^= t >>> 12;
  return t >>> 0
}
class Zc {
  constructor(t) {
    b(this, "ring");
    b(this, "radius", 160);
    b(this, "spacing", 230);
    b(this, "frontage", 150);
    b(this, "style", {
      kind: "land"
    });
    b(this, "note", null);
    b(this, "board");
    b(this, "colour", O(Q(1, .85, .55)));
    this.board = t;
    const e = new fi,
      s = (Zs + 1) * 2;
    e.setAttribute("position", new As(new Float32Array(s * 3), 3));
    const n = new Float32Array(s);
    for (let r = 0; r < s; r++) n[r] = r % 2;
    e.setAttribute("side", new As(n, 1));
    const o = [];
    for (let r = 0; r < Zs; r++) {
      const l = r * 2;
      o.push(l, l + 1, l + 2, l + 1, l + 3, l + 2)
    }
    e.setIndex(o);
    const i = new pi({
      transparent: !0,
      depthTest: !1,
      depthWrite: !1,
      blending: ol
    });
    i.colorNode = pe(this.colour, v(.15).add(zs("side", "float").mul(.75))), this.ring = new gi(e, i), this.ring.frustumCulled = !1, this.ring.renderOrder = 6, this.ring.visible = !1
  }
  setTool(t) {
    const e = t === "erase" ? [1, .45, .35] : t === "forest" ? [.55, 1, .5] : t === "road" ? [.95, .75, .5] : t === "town" ? [.7, .85, 1] : [1, .85, .55];
    this.colour.value.set(e[0], e[1], e[2])
  }
  show(t, e, s = this.radius) {
    if (this.ring.visible = !!t, !t) return;
    const n = this.ring.geometry.attributes.position,
      o = this.board;
    for (let i = 0; i <= Zs; i++) {
      const r = i / Zs * Math.PI * 2;
      for (let l = 0; l < 2; l++) {
        const c = s - (1 - l) * e,
          d = t[0] + Math.cos(r) * c,
          h = t[1] + Math.sin(r) * c,
          m = (d >= 0 && h >= 0 && d <= o.size && h <= o.size ? o.height(d, h) : 0) + 1.5;
        n.setXYZ(i * 2 + l, d, m, h)
      }
    }
    n.needsUpdate = !0
  }
  homesteads(t, e, s, n, o, i) {
    const r = this.board,
      l = Math.min(300, Math.max(10, Math.round(Math.PI * this.radius ** 2 / 900))),
      c = [],
      d = new Map,
      h = 110;
    for (let g = 0; g < l; g++) {
      const y = this.radius * Math.sqrt((g + .5) / l),
        w = g * 2.39996323;
      let p = t + Math.cos(w) * y,
        k = e + Math.sin(w) * y;
      if (p < h || k < h || p > r.size - h || k > r.size - h) continue;
      const x = o.nearest(p, k);
      if (x.point && x.far < this.frontage) {
        const j = p - x.point[0],
          $ = k - x.point[1],
          E = Math.hypot(j, $) || 1,
          C = 70;
        p = x.point[0] + j / E * C, k = x.point[1] + $ / E * C
      }
      if (i(p, k)) {
        d.set("built on", (d.get("built on") ?? 0) + 1);
        continue
      }
      const T = r.cellAt(p, k),
        S = s.judgeCell(T.face, T.i, T.j);
      if (!S) {
        const j = s.whyCell(T.face, T.i, T.j) ?? "no room";
        d.set(j, (d.get(j) ?? 0) + 1);
        continue
      }
      const M = ho(r.land.planet.spec.seed, Math.round(p), Math.round(k)) & 2147483647,
        z = (ho(M, 7) & 16777215) / 16777215;
      c.push({
        x: p,
        z: k,
        seed: M,
        place: this.style.kind === "place" ? this.style.place : S.place,
        character: this.style.kind === "people" ? this.style.character : void 0,
        key: Math.pow(Math.max(z, 1e-9), 1 / Math.max(S.quality, .05))
      })
    }
    c.sort((g, y) => y.key - g.key);
    const u = [...n.steads.values()].filter(g => !g.going).map(g => [g.x, g.z]),
      m = [];
    for (const g of c) u.some(([y, w]) => Math.hypot(y - g.x, w - g.z) < this.spacing) || (u.push([g.x, g.z]), m.push(g));
    if (m.length) this.note = null;
    else {
      const g = [...d.entries()].sort((y, w) => w[1] - y[1])[0];
      this.note = c.length ? "Too near the homesteads there" : g ? `No room: ${g[0]}` : null
    }
    return m
  }
  dispose() {
    this.ring.geometry.dispose(), this.ring.material.dispose()
  }
}

function uo(a) {
  for (let t = a; t; t = t.parent)
    if (!t.visible) return !1;
  return !0
}

function Jc(a, t) {
  const e = a.intersectObjects(t.filter(s => uo(s)), !0);
  for (const s of e)
    if (uo(s.object)) return s.point;
  return null
}
const Rs = ["look", "rotate"],
  Ti = {
    pace: 1,
    stop: 8,
    stops: 12,
    height: 1,
    captions: !0,
    hourMoves: !0,
    hoursAMinute: 1,
    loop: !1,
    back: !1
  };

function Xc(a, t = Ti, e = "Camera") {
  a.section(e, "Film").bind(t, "pace", {
    label: "pace",
    range: {
      min: .25,
      max: 3,
      step: .05
    },
    doc: "How fast the film (K, or the dock’s button) plays, × its own pace. Takes effect as it plays."
  }).bind(t, "stop", {
    label: "seconds a stop",
    range: {
      min: 3,
      max: 30,
      step: .5
    },
    doc: "How long it stays at each place (a town a little more, a homestead less). For the next film."
  }).bind(t, "stops", {
    label: "most stops",
    range: {
      min: 2,
      max: 24,
      step: 1
    },
    doc: "The most places it goes to: the towns and villages first, the lake, the river, the highest hill, then the rest. For the next film."
  }).bind(t, "height", {
    label: "height",
    range: {
      min: .6,
      max: 2.5,
      step: .05
    },
    doc: "How high it flies, × each shot’s own height (it keeps clear of the ground and the trees whatever this is). For the next film."
  }).bind(t, "captions", {
    label: "captions",
    doc: "Each place’s name and what it is, as the film comes to it."
  }).bind(t, "hourMoves", {
    label: "hour moves",
    doc: "The day goes on while the film plays, slowing into the golden hour (17:18) and staying there; started later, or by night, the hour stands. Off: it always stands."
  }).bind(t, "hoursAMinute", {
    label: "hours a minute",
    range: {
      min: 0,
      max: 6,
      step: .05
    },
    doc: "How fast the day goes on while the film plays."
  }).bind(t, "loop", {
    label: "plays again",
    doc: "At its end the film plays again, from the whole board (off: it ends there)."
  }).bind(t, "back", {
    label: "goes back after",
    doc: "When the film stops, the camera and the hour go back to where they were (off: they stay as they’re seen)."
  })
}
const Qc = {
  hull: {
    color: 14248266,
    roughness: .6,
    metalness: .1
  },
  glass: {
    color: 8373449,
    roughness: .15,
    metalness: .3
  },
  metal: {
    color: 9080726,
    roughness: .45,
    metalness: .7
  },
  shell: {
    color: 15655884,
    roughness: .9,
    metalness: 0
  },
  rust: {
    color: 7031356,
    roughness: .95,
    metalness: .2
  },
  smoke: {
    color: 16052714,
    roughness: 1,
    metalness: 0
  },
  light: {
    color: 16767370,
    roughness: .6,
    metalness: 0,
    glow: 2.5
  },
  stone: {
    color: 13214332,
    roughness: 1,
    metalness: 0
  },
  crystal: {
    color: 10475752,
    roughness: .1,
    metalness: .2,
    glow: .15
  },
  bone: {
    color: 15525072,
    roughness: .85,
    metalness: 0
  },
  cloth: {
    color: 4872844,
    roughness: 1,
    metalness: 0
  },
  accent: {
    color: 13124666,
    roughness: .85,
    metalness: 0
  },
  plant: {
    color: 7314026,
    roughness: .9,
    metalness: 0
  },
  hide: {
    color: 11111018,
    roughness: 1,
    metalness: 0
  }
};

function th(a = {}) {
  const t = new Map;
  return Object.assign(s => {
    let n = t.get(s);
    if (!n) {
      const o = {
        ...Qc[s],
        ...a[s]
      };
      n = new wi({
        roughness: o.roughness,
        metalness: o.metalness
      }), n.color = new Jt(o.color), o.glow && (n.emissive = new Jt(o.color), n.emissiveIntensity = o.glow), n.name = `kit ${s}`, t.set(s, n)
    }
    return n
  }, {
    dispose() {
      for (const s of t.values()) s.dispose();
      t.clear()
    }
  })
}
const Js = [{
  name: "craft",
  share: .3,
  size: [14, 22],
  lift: [55, 120]
}, {
  name: "skiff",
  share: .24,
  size: [9, 14],
  lift: [25, 70]
}, {
  name: "floating-rock",
  share: .22,
  size: [28, 55],
  lift: [70, 150]
}, {
  name: "airship",
  share: .17,
  size: [55, 90],
  lift: [130, 210]
}, {
  name: "barge",
  share: .07,
  size: [120, 180],
  lift: [260, 340]
}];

function ji() {
  return {
    spacing: 320,
    reach: 220,
    size: 1,
    lift: 1,
    roam: 1,
    pace: 1
  }
}
class Ei {
  constructor(t, e = ji(), s) {
    b(this, "group", new Ze);
    b(this, "kit");
    b(this, "ownPaint", null);
    b(this, "flyers", new Map);
    b(this, "lengths", new Map);
    b(this, "next", 1);
    b(this, "time", 0);
    b(this, "v", new pt);
    this.height = t, this.settings = e, s || (this.ownPaint = th()), this.kit = new va(s ?? this.ownPaint), this.group.name = "the air over the land"
  }
  get count() {
    let t = 0;
    for (const e of this.flyers.values()) e.going || t++;
    return t
  }
  specs() {
    const t = [];
    for (const e of this.flyers.values()) e.going || t.push({
      ...e.spec
    });
    return t
  }
  add(t) {
    const e = this.kit.make(t.name, t.k),
      s = this.lengthOf(t.name, t.k);
    e.userData.size = t.size / s, e.scale.setScalar(.001), this.group.add(e), e.traverse(o => {
      o.castShadow = !0
    });
    const n = this.next++;
    return this.flyers.set(n, {
      id: n,
      spec: t,
      group: e,
      grown: 0,
      going: !1
    }), {
      id: n
    }
  }
  remove(t) {
    const e = this.flyers.get(t);
    e && (e.going = !0)
  }
  get(t) {
    const e = this.flyers.get(t);
    return e && !e.going ? e.spec : void 0
  }
  near(t, e, s) {
    const n = [];
    for (const o of this.flyers.values()) !o.going && Math.hypot(o.spec.x - t, o.spec.z - e) < s && n.push(o.id);
    return n
  }
  clear() {
    for (const t of this.flyers.values()) t.group.removeFromParent();
    this.flyers.clear()
  }
  paint(t, e, s) {
    const n = this.settings,
      o = Se(s),
      i = o() * Math.PI * 2,
      r = Math.sqrt(o()) * n.reach * .35,
      l = t + Math.sin(i) * r,
      c = e + Math.cos(i) * r;
    for (const u of this.flyers.values())
      if (!u.going && Math.hypot(u.spec.x - l, u.spec.z - c) < n.spacing) return null;
    let d = o(),
      h = Js[0];
    for (const u of Js)
      if ((d -= u.share) < 0) {
        h = u;
        break
      } return this.specOf(h.name, l, c, o)
  }
  specOf(t, e, s, n) {
    const o = this.settings,
      i = Js.find(l => l.name === t) ?? Js[0],
      r = ([l, c]) => l + n() * (c - l);
    return {
      name: i.name,
      k: Math.floor(n() * 64),
      x: e,
      z: s,
      lift: r(i.lift) * o.lift,
      yaw: n() * Math.PI * 2,
      size: r(i.size) * o.size,
      seed: n()
    }
  }
  update(t) {
    this.time += t;
    const e = this.settings;
    for (const s of [...this.flyers.values()]) {
      if (s.grown = s.going ? Math.max(0, s.grown - t / .6) : Math.min(1, s.grown + t / 1.1), s.going && s.grown <= 0) {
        s.group.removeFromParent(), this.flyers.delete(s.id);
        continue
      }
      const {
        spec: n,
        group: o
      } = s, i = this.time * e.pace + n.seed * 100, r = e.roam, [l, c] = this.along(n, i, r);
      let d = n.yaw,
        h = 0,
        u = 0;
      if (n.name === "floating-rock") u = Math.sin(i * .35) * 3.5 * Math.max(r, .2), d += i * .01 * r;
      else {
        const [y, w] = this.along(n, i + .5, r), [p, k] = this.along(n, i + 1, r);
        if (Math.hypot(y - l, w - c) > .001) {
          d = Math.atan2(y - l, w - c);
          const x = Math.atan2(p - y, k - w) - d,
            T = Math.atan2(Math.sin(x), Math.cos(x));
          h = Math.max(-.3, Math.min(.3, -T * 6))
        }
        u = Math.sin(i * (n.name === "craft" ? .7 : .3)) * 1.5
      }
      const m = Math.max(this.height(l, c), 0);
      o.position.set(l, m + n.lift + u, c), (n.name === "barge" || n.name === "airship") && (h *= .3), o.rotation.set(0, d, 0), o.rotateZ(h);
      const g = s.grown;
      o.scale.setScalar(o.userData.size * (1 - (1 - g) ** 3))
    }
    Pc(this.group, t * e.pace)
  }
  along(t, e, s) {
    const n = {
        craft: [45 + t.seed * 45, 45 + t.seed * 45, .12 + t.seed * .06],
        skiff: [120, 45, .05],
        airship: [200, 70, .018],
        barge: [280, 90, .01]
      },
      [o, i, r] = n[t.name] ?? [0, 0, 0],
      l = e * r + t.seed * 6,
      c = Math.cos(l) * o * s,
      d = Math.sin(l) * i * s,
      h = Math.sin(t.yaw),
      u = Math.cos(t.yaw);
    return [t.x + h * c + u * d, t.z + u * c - h * d]
  }
  lengthOf(t, e) {
    const s = `${t}:${e%Ve[t].variants}`;
    let n = this.lengths.get(s);
    if (n === void 0) {
      const o = new sa;
      for (const i of Hc(this.kit.shape(t, e))) i.computeBoundingBox(), i.boundingBox && o.union(i.boundingBox);
      o.getSize(this.v), n = Math.max(this.v.x, this.v.y, this.v.z, .01), this.lengths.set(s, n)
    }
    return n
  }
  dispose() {
    var t;
    this.clear(), this.kit.dispose(), (t = this.ownPaint) == null || t.dispose()
  }
}
const eh = {
  town: {
    most: 2,
    chance: .85,
    kinds: ["airship", "craft", "craft", "floating-rock"],
    out: [80, 260]
  },
  village: {
    most: 1,
    chance: .6,
    kinds: ["craft", "skiff", "floating-rock"],
    out: [60, 200]
  },
  hamlet: {
    most: 1,
    chance: .35,
    kinds: ["skiff", "floating-rock"],
    out: [60, 180]
  },
  homestead: {
    most: 1,
    chance: .14,
    kinds: ["floating-rock", "skiff"],
    out: [50, 140]
  }
};

function sh() {
  return {
    share: 1
  }
}
class nh {
  constructor(t, e, s) {
    b(this, "air");
    b(this, "settings", sh());
    b(this, "made", new Map);
    b(this, "wait", 0);
    this.air = new Ei(t, e, s), this.air.group.name = "the air about the places"
  }
  reset() {
    this.air.clear(), this.made.clear()
  }
  update(t, e) {
    this.wait -= t, this.wait <= 0 && (this.wait = .5, this.sync(e)), this.air.update(t)
  }
  sync(t) {
    const e = new Set;
    for (const s of t) {
      if (e.add(s.id), this.made.has(s.id)) continue;
      const n = [],
        o = eh[s.kind];
      if (o) {
        const i = Se(Math.round(s.x) * 73856093 ^ Math.round(s.z) * 19349663 ^ s.id);
        for (let r = 0; r < o.most; r++) {
          if (i() > o.chance * this.settings.share) continue;
          const l = o.kinds[Math.floor(i() * o.kinds.length)],
            c = i() * Math.PI * 2,
            [d, h] = o.out,
            u = d + i() * (h - d),
            m = this.air.specOf(l, s.x + Math.sin(c) * u, s.z + Math.cos(c) * u, i);
          n.push(this.air.add(m).id)
        }
      }
      this.made.set(s.id, n)
    }
    for (const [s, n] of this.made)
      if (!e.has(s)) {
        for (const o of n) this.air.remove(o);
        this.made.delete(s)
      }
  }
  dispose() {
    this.air.dispose()
  }
}
const zi = {
    camp: Ic,
    outpost: Rc,
    caravan: Cc
  },
  _i = a => Object.prototype.hasOwnProperty.call(zi, a),
  is = [{
    kind: "camp",
    name: "Camp",
    share: .14,
    size: [.9, 1.15],
    across: 40
  }, {
    kind: "outpost",
    name: "Outpost",
    share: .08,
    size: [.9, 1.1],
    across: 80
  }, {
    kind: "caravan",
    name: "Caravan",
    share: .06,
    size: [.9, 1.1],
    across: 40
  }, {
    kind: "dome",
    name: "Dome",
    share: .05,
    size: [.8, 1.2],
    across: 18
  }, {
    kind: "stilt-pod",
    name: "Pod on stilts",
    share: .04,
    size: [.85, 1.15],
    across: 12
  }, {
    kind: "bubble-habitat",
    name: "Bubble habitat",
    share: .04,
    size: [.6, .9],
    across: 87
  }, {
    kind: "stone-ring",
    name: "Stone ring",
    share: .08,
    size: [.8, 1.2],
    across: 55
  }, {
    kind: "crystals",
    name: "Crystals",
    share: .08,
    size: [.8, 1.3],
    across: 22
  }, {
    kind: "bones",
    name: "Bones",
    share: .07,
    size: [.7, 1.1],
    across: 75
  }, {
    kind: "wreck",
    name: "Wreck",
    share: .06,
    size: [.8, 1.2],
    across: 72
  }, {
    kind: "colossus-head",
    name: "Colossus’s head",
    share: .04,
    size: [.8, 1.1],
    across: 55
  }, {
    kind: "ring-gate",
    name: "Ring gate",
    share: .04,
    size: [.8, 1.1],
    across: 58
  }, {
    kind: "arch",
    name: "Arch",
    share: .04,
    size: [.7, 1],
    across: 102
  }, {
    kind: "rock-tower",
    name: "Rock tower",
    share: .04,
    size: [.5, .8],
    across: 134
  }, {
    kind: "colossus",
    name: "Colossus",
    share: .03,
    size: [.8, 1.1],
    across: 46
  }, {
    kind: "butte",
    name: "Butte",
    share: .02,
    size: [.5, .75],
    across: 367
  }, {
    kind: "spire-city",
    name: "City of spires",
    share: .02,
    size: [.45, .65],
    across: 336
  }],
  oa = new Map(is.map(a => [a.kind, a])),
  ah = a => {
    var t;
    return ((t = oa.get(a)) == null ? void 0 : t.name) ?? a
  },
  Li = a => is.some(t => t.kind === a);

function Ni() {
  return {
    spacing: 260,
    reach: 200,
    size: 1
  }
}
const oh = 3,
  ih = new pt(0, -1, 0);
class rh {
  constructor(t, e = Ni(), s) {
    b(this, "group", new Ze);
    b(this, "kit");
    b(this, "all", new Map);
    b(this, "next", 1);
    b(this, "ray", new il);
    b(this, "origin", new pt);
    b(this, "choice", null);
    this.height = t, this.settings = e, this.kit = new va(s), this.group.name = "what’s strewn about the land"
  }
  get count() {
    let t = 0;
    for (const e of this.all.values()) e.going || t++;
    return t
  }
  specs() {
    const t = [];
    for (const e of this.all.values()) e.going || t.push({
      ...e.spec
    });
    return t
  }
  add(t) {
    const e = new Ze;
    e.name = t.kind;
    const s = [],
      {
        pieces: n,
        figure: o
      } = this.stand(t),
      i = new sa;
    for (const l of n) i.expandByObject(l);
    for (const l of n) s.push(l.scale.clone()), l.scale.setScalar(.001), e.add(l);
    this.group.add(e);
    const r = this.next++;
    return this.all.set(r, {
      id: r,
      spec: t,
      group: e,
      full: s,
      across: this.acrossOf(t),
      top: i.isEmpty() ? this.height(t.x, t.z) : i.max.y,
      middle: this.middleOf(i, t),
      figure: o,
      grown: 0,
      going: !1
    }), {
      id: r
    }
  }
  remove(t) {
    const e = this.all.get(t);
    e && (e.going = !0)
  }
  get(t) {
    const e = this.all.get(t);
    return e && !e.going ? e.spec : void 0
  }
  middleOf(t, e) {
    if (t.isEmpty()) return [e.x, this.height(e.x, e.z), e.z];
    const s = (t.min.x + t.max.x) / 2,
      n = (t.min.z + t.max.z) / 2,
      o = Math.max(t.min.y, this.height(s, n));
    return [s, (o + Math.max(o, t.max.y)) / 2, n]
  }
  acrossOf(t) {
    var e;
    return (((e = oa.get(t.kind)) == null ? void 0 : e.across) ?? 40) * t.size
  }
  marks() {
    const t = [];
    for (const e of this.all.values()) {
      if (e.going) continue;
      const {
        kind: s,
        x: n,
        z: o
      } = e.spec;
      t.push({
        kind: s,
        x: n,
        z: o,
        across: e.across,
        top: e.top,
        middle: e.middle,
        figure: e.figure
      })
    }
    return t
  }
  near(t, e, s) {
    const n = [];
    for (const o of this.all.values()) !o.going && Math.hypot(o.spec.x - t, o.spec.z - e) < s && n.push(o.id);
    return n
  }
  clear() {
    for (const t of this.all.values()) t.group.removeFromParent();
    this.all.clear()
  }
  paint(t, e, s, n) {
    const o = this.settings,
      i = Se(s),
      r = i() * Math.PI * 2,
      l = Math.sqrt(i()) * o.reach * .35,
      c = t + Math.sin(r) * l,
      d = e + Math.cos(r) * l,
      h = this.pick(i),
      [u, m] = h.size,
      g = (u + i() * (m - u)) * o.size,
      y = h.across * g;
    for (const w of this.all.values()) {
      if (w.going) continue;
      const p = Math.max(o.spacing, (w.across + y) / 2 * 1.25);
      if (Math.hypot(w.spec.x - c, w.spec.z - d) < p) return "crowded"
    }
    return n(c, d, y / 2) ? {
      kind: h.kind,
      k: Math.floor(i() * 4096),
      x: c,
      z: d,
      yaw: i() * Math.PI * 2,
      size: g
    } : "unfit"
  }
  update(t) {
    for (const e of [...this.all.values()]) {
      if (e.grown = e.going ? Math.max(0, e.grown - t / .6) : Math.min(1, e.grown + t / 1.1), e.going && e.grown <= 0) {
        e.group.removeFromParent(), this.all.delete(e.id);
        continue
      }
      const s = Math.max(1 - (1 - e.grown) ** 3, .001);
      e.group.children.forEach((n, o) => {
        n.scale.copy(e.full[o]).multiplyScalar(s)
      })
    }
  }
  dispose() {
    this.clear(), this.kit.dispose()
  }
  pick(t) {
    const e = this.choice && oa.get(this.choice);
    if (e) return e;
    let s = 0;
    for (const o of is) s += o.share;
    let n = t() * s;
    for (const o of is)
      if ((n -= o.share) < 0) return o;
    return is[0]
  }
  stand(t) {
    const e = (r, l) => this.height(r, l),
      s = t.kind;
    if (_i(s)) return {
      pieces: this.kit.lay(zi[s](t.k), {
        x: t.x,
        z: t.z,
        yaw: t.yaw,
        scale: t.size
      }, e),
      figure: null
    };
    const n = this.kit.make(s, t.k, !0);
    if (n.scale.multiplyScalar(t.size), n.position.set(t.x, 0, t.z), n.rotation.set(0, t.yaw, 0), n.position.y = Si(this.kit.foot(n), n, e).lo, s !== "butte") return {
      pieces: [n],
      figure: null
    };
    const o = this.lookout(n, t);
    if (!o) return {
      pieces: [n],
      figure: null
    };
    const i = this.kit.make("traveller", t.k, !0);
    return i.scale.multiplyScalar(oh), i.position.set(...o), i.rotation.set(0, t.yaw, 0), {
      pieces: [n, i],
      figure: o
    }
  }
  lookout(t, e) {
    t.updateMatrixWorld(!0);
    const s = new sa().setFromObject(t),
      n = s.max.y - (s.max.y - s.min.y) / 6,
      o = (s.min.x + s.max.x) / 2,
      i = (s.min.z + s.max.z) / 2,
      r = Math.max(s.max.x - s.min.x, s.max.z - s.min.z) / 2,
      l = s.max.y + 20,
      c = [];
    for (let k = 0; k <= 9; k++)
      for (let x = 0; x < (k ? 18 : 1); x++) {
        const T = x / 18 * Math.PI * 2 + k * .17,
          S = o + Math.sin(T) * r * (k / 10),
          M = i + Math.cos(T) * r * (k / 10),
          z = this.down(t, S, M, l);
        z !== null && z > n && c.push([S, z, M])
      }
    if (!c.length) return null;
    let d = 0,
      h = 0;
    for (const [k, , x] of c) d += k / c.length, h += x / c.length;
    const u = Math.sin(e.yaw),
      m = Math.cos(e.yaw);
    let g = c[0];
    for (const k of c)(k[0] - d) * u + (k[2] - h) * m > (g[0] - d) * u + (g[2] - h) * m && (g = k);
    const y = d + (g[0] - d) * .85,
      w = h + (g[2] - h) * .85,
      p = this.down(t, y, w, l);
    return p !== null && p > n ? [y, p, w] : g
  }
  down(t, e, s, n) {
    this.ray.set(this.origin.set(e, n, s), ih);
    const o = this.ray.intersectObject(t, !0)[0];
    return o ? o.point.y : null
  }
}
const lh = 25,
  mo = 4,
  fo = 6,
  Ai = {
    camp: ["A camp", "tents about a fire"],
    dome: ["A dome", "on open ground"],
    "stilt-pod": ["A pod on stilts", "a ladder down"],
    "bubble-habitat": ["A bubble habitat", "a town under glass"],
    "stone-ring": ["A stone ring", "standing stones about an altar"],
    crystals: ["Crystals", "thrust up out of the ground"],
    bones: ["Bones", "the ribs and skull of some great beast"],
    wreck: ["A wreck", "a great hull half sunk"],
    "colossus-head": ["A colossus’s head", "fallen, and its hand"],
    "ring-gate": ["A ring gate", "a gate that is one great ring"],
    arch: ["An arch", "of stone"],
    "rock-tower": ["A rock tower", "weathered, capped"],
    colossus: ["A colossus", "robed, holding a light"],
    butte: ["A butte", "sheer, flat on top"],
    "spire-city": ["A city of spires", "on a great plinth"]
  },
  ch = new Set(["ziggurat", "landing-pad", "mast", "spire-city", "colossus", "colossus-head", "butte", "ring-gate", "arch", "rock-tower", "wreck", "stone-ring", "bubble-habitat", "caravan", "outpost"]),
  hh = new Set(["block-house", "step-house", "slab-house", "pylon"]);

function po(a, t = 1) {
  return hh.has(a) ? 0 : ch.has(a) || a === "tower-house" && t >= 1 ? 2 : 1
}
const dh = {
  ziggurat: "a stepped temple",
  "landing-pad": "a landing pad",
  mast: "a mast",
  "tower-house": "a bulb tower",
  dome: "a dome",
  "stilt-pod": "a pod on stilts",
  "pod-house": "gourd houses",
  tent: "tents",
  "wind-catcher": "a wind catcher",
  tank: "a tank",
  "pump-house": "a pump house",
  obelisk: "an obelisk",
  cairn: "a cairn",
  banner: "a banner",
  beast: "a beast of burden",
  dish: "a dish",
  walker: "a walker",
  campfire: "a campfire",
  "bulb-plant": "strange plants",
  "stalk-tree": "strange plants",
  "paddle-plant": "strange plants"
};

function uh(a, t, e) {
  const s = [];
  for (const n of a) {
    const o = Xl(e, n.x, n.z, 700),
      i = o && Math.hypot(o.x - n.x, o.z - n.z) < o.reach,
      r = o != null && o.name ? ` ${i?"in":"by"} ${o.name}` : "",
      l = Math.min(.3, n.across / 1e3);
    if (n.kind === "caravan" || n.kind === "outpost") {
      const c = n.kind === "caravan";
      s.push({
        kind: n.kind,
        x: n.middle[0],
        z: n.middle[2],
        reach: n.across / 2,
        title: c ? `A caravan${r}` : `An outpost${r}`,
        note: c ? "beasts and their riders, in line" : "gourd houses round a tall one",
        weight: An[n.kind] + l,
        top: n.top + mo,
        aim: n.middle[1]
      })
    } else if (n.kind === "butte" && n.figure) {
      const [c, d, h] = n.figure;
      s.push({
        kind: "lookout",
        x: c,
        z: h,
        reach: 30,
        title: "A traveller on the butte",
        note: `looking out, ${Ql(d-t.height(c,h))} over the land`,
        weight: An.lookout + l,
        top: d + fo,
        aim: d + fo / 2
      })
    } else {
      const c = Ai[n.kind];
      if (!c) continue;
      s.push({
        kind: "curio",
        x: n.middle[0],
        z: n.middle[2],
        reach: Math.min(n.across / 2, 200),
        title: `${c[0]}${r}`,
        note: c[1],
        weight: An.curio + l,
        top: n.top + mo,
        aim: n.middle[1]
      })
    }
  }
  return s
}
const go = new Set(["town", "village", "hamlet"]),
  mh = new Set(["curio", "caravan", "outpost", "lookout"]),
  fh = 250,
  ph = 60;

function gh(a, t, e, s) {
  const n = (i, r, l) => s.some(c => c.kind !== "fields" && Math.hypot(c.x - i, c.z - r) < c.reach + l + fh),
    o = i => {
      var u;
      const r = i.reach + ph;
      let l = 0,
        c = 0,
        d = "";
      const h = (m, g) => {
        l += m, m > c && g && (c = m, d = g)
      };
      for (const m of t) Math.hypot(m.x - i.x, m.z - i.z) <= r && h(po(m.name, m.tall), dh[m.name]);
      for (const m of e) Math.hypot(m.x - i.x, m.z - i.z) <= r + m.across / 2 && h(po(m.kind), (u = Ai[m.kind]) == null ? void 0 : u[0].toLowerCase());
      return {
        quirk: l,
        named: d
      }
    };
  return a.map(i => {
    let r = 0,
      l = 0,
      c = i.note;
    if (mh.has(i.kind)) r = n(i.x, i.z, i.reach) ? 4 : 3;
    else if (go.has(i.kind) || i.kind === "homestead") {
      const h = o(i);
      l = h.quirk, h.named && (c = `${c}, ${h.named}`), r = go.has(i.kind) ? 2 : l >= 1 ? 1 : 0
    }
    const d = r * 100 + 8 * (1 - Math.exp(-l / 4));
    return d ? {
      ...i,
      note: c,
      weight: i.weight + d
    } : i
  })
}

function wh(a, t) {
  const e = t.filter(s => !_i(s.kind) && s.top - a.height(s.x, s.z) > lh).map(s => ({
    x: s.x,
    z: s.z,
    r: s.across / 2 * .85,
    top: s.top
  }));
  return e.length ? {
    ...a,
    height(s, n) {
      let o = a.height(s, n);
      for (const i of e)(s - i.x) ** 2 + (n - i.z) ** 2 < i.r * i.r && (o = Math.max(o, i.top));
      return o
    }
  } : a
}

function bh(a) {
  const e = a.some(n => n.kind !== "hill") ? a.filter(n => n.kind !== "hill") : a,
    s = Math.min(...e.filter(n => n.kind !== "river").map(n => n.weight));
  return e.map(n => n.kind === "river" && Number.isFinite(s) ? {
    ...n,
    weight: Math.min(n.weight, s - 1)
  } : n)
}
const yh = 250;

function kh(a, t) {
  const e = a.filter(s => Math.min(s.x, s.z, t - s.x, t - s.z) >= mc(s) + yh);
  return e.length ? e : a
}
const ia = "K",
  vh = 6,
  xh = 2.5,
  Mh = 16,
  Sh = 14,
  Xs = 1.6,
  wo = Math.PI / 180,
  $h = a => a instanceof HTMLInputElement || a instanceof HTMLTextAreaElement || a instanceof HTMLSelectElement || a instanceof HTMLElement && a.isContentEditable;
class Th {
  constructor(t, e) {
    b(this, "settings", Ti);
    b(this, "version", 0);
    b(this, "planMs", 0);
    b(this, "now", null);
    b(this, "before", null);
    b(this, "returning", null);
    b(this, "listeners", new Set);
    b(this, "root");
    b(this, "title");
    b(this, "note");
    b(this, "caption");
    b(this, "hint");
    b(this, "pin");
    b(this, "at", new pt);
    b(this, "stops", []);
    b(this, "subscribe", t => (this.listeners.add(t), () => {
      this.listeners.delete(t)
    }));
    this.scene = t;
    const s = (l, c = "div") => {
      const d = document.createElement(c);
      return d.className = l, d
    };
    this.root = s("pm-film"), this.caption = s("pm-film__caption"), this.caption.setAttribute("role", "status"), this.title = s("pm-film__title", "span"), this.note = s("pm-film__note", "span"), this.caption.append(this.title, this.note), this.hint = s("pm-film__hint"), this.pin = s("pm-film__pin"), this.root.append(this.pin, this.caption, this.hint), e == null || e.appendChild(this.root);
    const n = l => {
        if (l.key === "Escape") {
          this.now && this.stop();
          return
        }
        l.metaKey || l.ctrlKey || l.altKey || l.repeat || $h(l.target) || l.key.toUpperCase() === ia && (l.preventDefault(), this.toggle())
      },
      o = l => {
        this.now && (l.preventDefault(), l.stopPropagation(), this.stop())
      },
      i = l => {
        this.now && (l.preventDefault(), l.stopPropagation())
      },
      r = () => {
        this.now && (this.now.hint = Math.max(this.now.hint, xh))
      };
    window.addEventListener("keydown", n), window.addEventListener("pointerdown", o, !0), window.addEventListener("wheel", i, {
      capture: !0,
      passive: !1
    }), window.addEventListener("pointermove", r), this.stops.push(() => {
      window.removeEventListener("keydown", n), window.removeEventListener("pointerdown", o, !0), window.removeEventListener("wheel", i, !0), window.removeEventListener("pointermove", r)
    })
  }
  changed() {
    this.version++;
    for (const t of this.listeners) t()
  }
  get playing() {
    return !!this.now
  }
  get ready() {
    return !!this.scene.board && !!this.scene.camera && !this.scene.held
  }
  get state() {
    const t = this.now;
    return t ? {
      t: t.t,
      plan: t.plan,
      sights: t.sights
    } : null
  }
  toggle() {
    this.now ? this.stop() : this.start()
  }
  seek(t) {
    const e = this.now;
    e && (e.t = Math.min(e.plan.length - .001, Math.max(0, t)))
  }
  summary() {
    return tc(this.scene, "A Patch of Mœbius")
  }
  plan(t, e) {
    const s = performance.now(),
      n = ec(t),
      o = this.settings,
      i = e.camera.position,
      r = e.pose,
      l = sc([i.x, i.y, i.z], [r.x, r.y + e.lift, r.z]),
      c = y => Math.min(t.size, Math.max(0, y)),
      d = nc(this.scene),
      h = this.scene.strewn.marks(),
      u = ac(oc(gh(bh(kh([...ic(n, d), ...uh(h, n, d.groups)], t.size)), this.scene.dress.pieces(), h, d.groups), Math.round(o.stops)), [c(i.x), c(i.z)]),
      m = wh(n, h),
      g = rc(m, u, l, ya.startPose(t), this.summary(), {
        ...io,
        stop: o.stop,
        height: o.height,
        clearance: Math.max(io.clearance, e.settings.clearance + 6)
      });
    return this.planMs = performance.now() - s, {
      plan: g,
      sights: u,
      land: m,
      pinned: -1
    }
  }
  start() {
    const t = this.scene,
      {
        board: e,
        camera: s
      } = t;
    if (this.now || !e || !s || t.held) return;
    s.catch(), this.returning = null, this.before = {
      pose: {
        ...s.pose
      },
      hour: t.hour,
      hourRate: t.hourRate,
      tool: t.tool,
      photo: t.photo
    }, this.now = {
      board: e,
      ...this.plan(e, s),
      t: 0,
      caption: null,
      hint: vh
    }, Rs.includes(t.tool) || t.setTool("look"), t.hourRate = 0, document.documentElement.classList.add("pm-filming"), t.setPhoto(!0);
    const n = matchMedia("(hover: none)").matches;
    this.hint.textContent = n ? "Tap to stop" : "Esc to stop", this.changed()
  }
  stop() {
    const t = this.scene,
      e = this.before;
    if (!this.now || !e) return;
    this.now = null, this.before = null, document.documentElement.classList.remove("pm-filming", "pm-filming--idle"), this.caption.classList.remove("is-shown"), this.hint.classList.remove("is-shown"), this.pin.classList.remove("is-shown"), t.photo && !e.photo && t.setPhoto(!1), t.tool === "look" && e.tool !== "look" && t.setTool(e.tool), t.hourRate = e.hourRate;
    const s = t.camera;
    this.settings.back && s && !t.held && (t.instruments.views.glideTo(s, e.pose, Xs), this.returning = {
      from: t.hour,
      to: e.hour,
      t: 0
    }), this.changed()
  }
  update(t) {
    const e = this.scene,
      s = this.returning;
    if (s) {
      s.t = Math.min(Xs, s.t + t);
      const c = s.t / Xs,
        d = c < .5 ? 4 * c * c * c : 1 - Math.pow(-2 * c + 2, 3) / 2,
        h = lc(s.from / 24 * 2 * Math.PI, s.to / 24 * 2 * Math.PI),
        u = s.from + h / (2 * Math.PI) * 24 * d;
      e.setHour((u % 24 + 24) % 24), s.t >= Xs && (this.returning = null)
    }
    const n = this.now;
    if (!n) return;
    const o = e.camera;
    if (!o || e.board !== n.board || e.held || !e.photo) {
      this.stop();
      return
    }
    const i = this.settings,
      r = Math.min(t, .1);
    if (n.t += r * i.pace, n.t >= n.plan.length) {
      if (!i.loop) {
        o.snap(this.pose(n, o, n.plan.length)), this.stop();
        return
      }
      Object.assign(n, this.plan(n.board, o), {
        t: 0,
        caption: null
      })
    }
    o.snap(this.pose(n, o, n.t)), i.hourMoves && i.hoursAMinute > 0 && (e.hour = cc(e.hour, r, i.hoursAMinute));
    const l = i.captions ? hc(n.plan, n.t) : null;
    l !== n.caption && (n.caption = l, l && (this.title.textContent = l.title, this.note.textContent = l.note), this.caption.classList.toggle("is-shown", !!l)), this.pinName(n, o), n.hint = Math.max(0, n.hint - r), this.hint.classList.toggle("is-shown", n.hint > 0), document.documentElement.classList.toggle("pm-filming--idle", n.hint <= 0)
  }
  pinName(t, e) {
    const s = t.plan.shots;
    let n = -1;
    for (let m = 0; m < s.length && m < t.sights.length; m++) t.t >= s[m].from - .6 && t.t < s[m].to - .4 && (n = m);
    const o = this.pin;
    if (n !== t.pinned && (t.pinned = n, n >= 0 && (o.textContent = t.sights[n].title.replace(/ by .*$/, ""))), n < 0) {
      o.classList.remove("is-shown");
      return
    }
    const i = t.sights[n],
      r = e.camera;
    r.updateMatrixWorld();
    const l = i.top ?? t.land.height(i.x, i.z) + Mh,
      c = this.at.set(i.x, l, i.z);
    c.project(r);
    const d = c.z < 1 && Math.abs(c.x) < 1.1 && Math.abs(c.y) < 1.1;
    if (o.classList.toggle("is-shown", d), !d) return;
    const h = this.root.clientWidth,
      u = this.root.clientHeight;
    o.style.transform = `translate(${(c.x+1)/2*h}px, ${(1-c.y)/2*u}px) translate(-50%, calc(-100% - ${Sh}px))`
  }
  pose(t, e, s) {
    return dc(uc(t.plan, s), t.board.size, e.settings.pitchLeast * wo, e.settings.pitchMost * wo)
  }
  dispose() {
    this.now && this.stop();
    for (const t of this.stops) t();
    this.stops = [], this.listeners.clear(), this.root.remove(), document.documentElement.classList.remove("pm-filming", "pm-filming--idle"), window.__moebiusFilm === this && delete window.__moebiusFilm
  }
}
const bo = a => ({
  points: a.points.slice(),
  heights: a.heights.slice(),
  bridge: a.bridge.slice(),
  joined: a.joined.slice(),
  kind: a.kind,
  name: a.name,
  ...a.first ? {
    first: a.first
  } : {}
});
class jh {
  constructor() {
    b(this, "done", []);
    b(this, "undone", []);
    b(this, "recording", null);
    b(this, "densityBefore", null);
    b(this, "forestBefore", null);
    b(this, "replaying", !1);
    b(this, "parts", null);
    b(this, "steadAdd", null);
    b(this, "steadRemove", null);
    b(this, "roadAdd", null);
    b(this, "roadRemove", null);
    b(this, "air", null);
    b(this, "strewn", null);
    b(this, "most", 100);
    b(this, "dropped", 0);
    b(this, "revision", 0)
  }
  watch(t) {
    this.parts = t, this.done = [], this.undone = [], this.recording = null, this.dropped = 0;
    const {
      steads: e,
      roads: s
    } = t;
    this.air = this.wrap(t.air, this.air, l => l.air, l => l.goneAir), this.strewn = this.wrap(t.strewn, this.strewn, l => l.strewn, l => l.goneStrewn);
    const n = e.add.bind(e),
      o = e.remove.bind(e),
      i = s.add.bind(s),
      r = s.remove.bind(s);
    Object.assign(this, {
      steadAdd: n,
      steadRemove: o,
      roadAdd: i,
      roadRemove: r
    }), e.add = l => {
      var d;
      const c = n(l);
      return (d = this.recording) == null || d.steads.push({
        what: {
          ...l
        },
        id: c.id
      }), c
    }, e.remove = l => {
      const c = e.steads.get(l);
      if (c && !c.going && this.recording) {
        const {
          x: d,
          z: h,
          seed: u,
          place: m,
          character: g,
          metres: y,
          fieldsOnly: w,
          set: p
        } = c, {
          plots: k,
          frame: x,
          hut: T
        } = c;
        this.recording.goneSteads.push({
          what: {
            x: d,
            z: h,
            seed: u,
            place: m,
            character: g,
            metres: y,
            fieldsOnly: w,
            set: p,
            plots: k,
            frame: x,
            hut: T
          },
          id: null
        })
      }
      o(l)
    }, s.add = (l, c = "road", d = {}) => {
      const h = i(l, c, d);
      return h && this.recording && this.recording.roads.push({
        what: bo(h),
        id: h.id
      }), h
    }, s.remove = l => {
      const c = s.roads.get(l);
      c && !c.going && this.recording && this.recording.goneRoads.push({
        what: bo(c),
        id: null
      }), r(l)
    }
  }
  wrap(t, e, s, n) {
    const o = e ?? {
      add: t.add.bind(t),
      remove: t.remove.bind(t)
    };
    return t.add = i => {
      const r = o.add(i);
      return this.recording && s(this.recording).push({
        what: {
          ...i
        },
        id: r.id
      }), r
    }, t.remove = i => {
      const r = t.get(i);
      r && this.recording && n(this.recording).push({
        what: {
          ...r
        },
        id: null
      }), o.remove(i)
    }, o
  }
  begin(t = "") {
    this.replaying || !this.parts || (this.recording = {
      label: "",
      named: !1,
      tool: t,
      steads: [],
      roads: [],
      goneSteads: [],
      goneRoads: [],
      groupsAdded: [],
      groupsGone: [],
      air: [],
      goneAir: [],
      strewn: [],
      goneStrewn: [],
      density: null,
      forest: null
    }, this.densityBefore = this.parts.towns.density.slice(), this.forestBefore = this.parts.land.forest[this.parts.face].slice())
  }
  grouped(t, e = !1) {
    this.recording && (e ? this.recording.groupsGone : this.recording.groupsAdded).push(t)
  }
  end() {
    const t = this.recording,
      e = this.parts;
    if (this.recording = null, !t || !e) return;
    const s = e.towns.density;
    this.densityBefore && !yo(this.densityBefore, s) && (t.density = {
      before: this.densityBefore,
      after: s.slice()
    });
    const n = e.land.forest[e.face];
    if (this.forestBefore && !yo(this.forestBefore, n) && (t.forest = {
        face: e.face,
        before: this.forestBefore,
        after: n.slice()
      }), !(!t.steads.length && !t.roads.length && !t.goneSteads.length && !t.goneRoads.length && !t.air.length && !t.goneAir.length && !t.strewn.length && !t.goneStrewn.length && !t.density && !t.forest)) {
      for (t.label = this.labelFor(t), this.done.push(t), this.revision++; this.done.length > this.most;) this.done.shift(), this.dropped++;
      this.undone = []
    }
  }
  get steps() {
    return {
      done: this.done.length,
      undone: this.undone.length
    }
  }
  entries() {
    const t = (s, n) => (s.named || (s.label = this.labelFor(s)), {
        label: s.label,
        tool: s.tool,
        done: n
      }),
      e = (s, n) => s.map(o => t(o, n));
    return [...e(this.done, !0), ...e(this.undone.slice().reverse(), !1)]
  }
  get position() {
    return this.done.length
  }
  get fromStart() {
    return this.dropped === 0
  }
  goTo(t) {
    const e = Math.max(0, Math.min(t, this.done.length + this.undone.length));
    for (; this.done.length > e;) this.undo();
    for (; this.done.length < e && this.undone.length;) this.redo()
  }
  labelFor(t) {
    var l;
    const e = (l = this.parts) == null ? void 0 : l.describe,
      s = t.groupsAdded.map(c => e == null ? void 0 : e(c)).filter(c => !!c),
      n = c => c.charAt(0).toUpperCase() + c.slice(1),
      o = c => {
        let d = 0;
        for (const h of c) {
          if (h.what.kind === "track") continue;
          const u = h.what.points;
          for (let m = 1; m < u.length; m++) d += Math.hypot(u[m][0] - u[m - 1][0], u[m][1] - u[m - 1][1])
        }
        return d
      },
      i = c => c >= 1e3 ? `${(c/1e3).toFixed(1)} km` : `${Math.round(c/10)*10} m`,
      r = (c, d, h = `${d}s`) => `${c} ${c===1?d:h}`;
    switch (t.named = !(s.length === 1 && !s[0].name), t.tool) {
      case "road": {
        const c = o(t.roads);
        return c > 0 ? `Road · ${i(c)}` : "Road"
      }
      case "connect":
        return `Joined by road · ${i(o(t.roads))}`;
      case "fields": {
        const c = t.steads.reduce((d, h) => {
          var u;
          return d + (((u = h.what.plots) == null ? void 0 : u.length) ?? 0)
        }, 0);
        return c ? `Fields · ${r(c,"plot")}` : "Fields"
      }
      case "erase": {
        const c = [],
          d = t.goneSteads.filter(m => !m.what.fieldsOnly).length,
          h = t.goneSteads.length - d,
          u = t.goneRoads.filter(m => m.what.kind !== "track");
        return t.groupsGone.length > 1 || d > 1 ? c.push(r(Math.max(d, t.groupsGone.length), "home")) : d && c.push("a home"), h && c.push("fields"), u.length && c.push(r(u.length, "road")), t.forest && c.push("forest"), t.goneAir.length && c.push(r(t.goneAir.length, "flyer")), t.goneStrewn.length && c.push(r(t.goneStrewn.length, "piece")), t.density && !d && c.push("town"), c.length ? `Erased ${c.join(", ")}` : "Erased"
      }
      case "air":
        return t.goneAir.length && !t.air.length ? `Air cleared · ${r(t.goneAir.length,"flyer")}` : `Air · ${r(t.air.length,"flyer")}`;
      case "kit": {
        if (t.goneStrewn.length && !t.strewn.length) return `Kit cleared · ${r(t.goneStrewn.length,"piece")}`;
        const d = new Set(t.strewn.map(h => h.what.kind)).size === 1 ? ah(t.strewn[0].what.kind) : "";
        return t.strewn.length === 1 && d ? `Kit · ${d}` : `Kit · ${r(t.strewn.length,"piece")}`
      }
      case "woods":
        return "Forest planted";
      case "fell":
        return "Forest felled";
      default: {
        const c = s[0];
        return s.length === 1 && c.name ? `${n(c.kind)} · ${c.name}` : s.length > 1 ? r(s.length, c.kind) : t.density ? n(t.tool || "town") : t.steads.length ? r(t.steads.length, "homestead") : n(t.tool || "step")
      }
    }
  }
  get canUndo() {
    return this.done.length > 0
  }
  get canRedo() {
    return this.undone.length > 0
  }
  undo() {
    const t = this.done.pop();
    t && (this.play(t, !1), this.undone.push(t), this.revision++)
  }
  redo() {
    const t = this.undone.pop();
    t && (this.play(t, !0), this.done.push(t), this.revision++)
  }
  play(t, e) {
    const s = this.parts;
    if (!s || !this.steadAdd || !this.steadRemove || !this.roadAdd || !this.roadRemove || !this.air || !this.strewn) return;
    const n = this.air,
      o = this.strewn;
    this.replaying = !0;
    const i = d => {
        for (const h of d) h.id = this.steadAdd(h.what).id
      },
      r = d => {
        for (const h of d) h.id !== null && this.steadRemove(h.id)
      },
      l = d => {
        var h;
        for (const u of d) {
          const m = u.what;
          u.id = ((h = this.roadAdd(m.points, m.kind, {
            name: m.name,
            laid: {
              points: m.points,
              heights: m.heights,
              bridge: m.bridge,
              joined: m.joined,
              first: m.first
            }
          })) == null ? void 0 : h.id) ?? null
        }
      },
      c = d => {
        for (const h of d) h.id !== null && this.roadRemove(h.id)
      };
    if (e) {
      l(t.roads), i(t.steads), c(t.goneRoads), r(t.goneSteads), Qs(n, t.air), tn(n, t.goneAir), Qs(o, t.strewn), tn(o, t.goneStrewn);
      for (const d of t.groupsAdded) s.addGroup(d);
      for (const d of t.groupsGone) s.removeGroup(d)
    } else {
      r(t.steads), c(t.roads), l(t.goneRoads), i(t.goneSteads), tn(n, t.air), Qs(n, t.goneAir), tn(o, t.strewn), Qs(o, t.goneStrewn);
      for (const d of t.groupsAdded) s.removeGroup(d);
      for (const d of t.groupsGone) s.addGroup(d)
    }
    t.density && s.towns.density.set(e ? t.density.after : t.density.before), t.forest && (s.land.forest[t.forest.face].set(e ? t.forest.after : t.forest.before), s.land.restamp(t.forest.face, 0, 0, mn - 1, mn - 1)), s.towns.layout(), this.replaying = !1
  }
}

function yo(a, t) {
  if (a.length !== t.length) return !1;
  for (let e = 0; e < a.length; e++)
    if (a[e] !== t[e]) return !1;
  return !0
}

function Qs(a, t) {
  for (const e of t) e.id = a.add(e.what).id
}

function tn(a, t) {
  for (const e of t) e.id !== null && a.remove(e.id)
}
const ls = ["clear", "mist", "fog"],
  Os = ls.length - 1,
  Pi = {
    clear: "clear sky",
    mist: "low valley mist",
    fog: "fog"
  };

function Eh() {
  return {
    clear: {
      mist: 0,
      thick: 20,
      haze: 1,
      near: 1
    },
    mist: {
      mist: 22,
      thick: 35,
      haze: 1.1,
      near: .85
    },
    fog: {
      mist: 50,
      thick: 40,
      haze: 1.9,
      near: .3
    }
  }
}
const zh = ["mist", "thick", "haze", "near"],
  Bs = a => Math.min(Os, Math.max(0, Number.isFinite(a) ? a : 0));

function _h(a, t, e = {}) {
  const s = Bs(a),
    n = Math.min(Os - 1, Math.floor(s)),
    o = s - n,
    i = o * o * (3 - 2 * o),
    r = t[ls[n]],
    l = t[ls[n + 1]];
  for (const c of zh) e[c] = r[c] * (1 - i) + l[c] * i;
  return e
}

function Lh(a) {
  return Pi[ls[Math.round(Bs(a))]]
}

function Nh(a, t) {
  const e = Math.min(t.windMost, Math.max(0, a / Math.max(t.windRef, .1))),
    s = Math.min(2, Math.max(.4, 1 + t.windPace * (e - 1)));
  return {
    push: e,
    pace: s
  }
}
const Hi = {
    on: !0,
    viewButtons: !0,
    arc: !0,
    arcReadout: !0,
    arcGhost: !0,
    arcDetents: !0,
    arcGates: !0,
    arcLower: !0,
    arcTicks: !0,
    arcSnap: !0,
    arcSkySun: !1,
    arcSize: 1,
    arcFaint: .45,
    arcGlide: 1.2,
    frame: !0,
    frameRails: !0,
    frameCursor: !0,
    frameCoords: !0,
    frameCardinals: !0,
    frameProfile: !0,
    frameWaterTable: !0,
    frameCorners: !0,
    frameGap: .035,
    frameMinor: 4,
    frameBack: .3,
    frameLineWidth: 1,
    frameProfileKind: "skyline",
    frameProfileScale: 2,
    frameProfileFill: .14,
    frameMeasure: "off",
    frameTableLow: -20,
    frameTableHigh: 30,
    compassTurns: !0,
    ivory: "#f4ecd8",
    windDrives: !0,
    windCalm: .5,
    windBrisk: 18,
    windRef: 9,
    windMost: 2.2,
    windPace: .5,
    weather: 0,
    weatherDrives: !0,
    weatherDetent: .06,
    weatherStops: Eh(),
    strength: .8,
    line: "#3a3150",
    warm: "#d8643a",
    cool: "#2f8fb0"
  },
  Ci = "pm-instruments-changed";

function Ah(a, t = Hi, e = "view") {
  a.section(e, "Map instruments", !0).bind(t, "on", {
    label: "instruments",
    doc: "The cartographic instruments round the board: the day’s arc and the frame."
  }).bind(t, "strength", {
    label: "strength",
    range: {
      min: 0,
      max: 1,
      step: .01
    },
    doc: "How strongly the instruments show."
  }).bind(t, "line", {
    label: "line colour",
    doc: "Their hairlines’ colour."
  }).bind(t, "warm", {
    label: "warm colour",
    doc: "The warm accent: the sun, the wind."
  }).bind(t, "cool", {
    label: "cool colour",
    doc: "The cool accent: the water, the weather."
  }), a.section(e, "Views", !0).bind(t, "viewButtons", {
    label: "dock buttons",
    doc: "The dock’s buttons for the views: frame the board (B), plan view (U), measure (M), photo mode (P). Their keys and the frame’s corners work either way."
  }), a.section(e, "Day arc").bind(t, "arc", {
    label: "arc",
    doc: "The day as a ring round the board, the orb on it."
  }).bind(t, "arcReadout", {
    label: "readout",
    doc: "The hour and the sun’s height by the orb while it’s touched."
  }).bind(t, "arcGhost", {
    label: "ghost orb",
    doc: "The other orb, waiting under the horizon."
  }).bind(t, "arcDetents", {
    label: "detents",
    doc: "Dawn, noon and dusk marked on the ring."
  }).bind(t, "arcGates", {
    label: "horizon gates",
    doc: "Where the ring meets the horizon: dragged, they tilt it."
  }).bind(t, "arcLower", {
    label: "lower track",
    doc: "The faint dashed half of the ring under the slab."
  }).bind(t, "arcTicks", {
    label: "ticks",
    doc: "Degree ticks along the upper track (every 5°, the hours longer)."
  }).bind(t, "arcSnap", {
    label: "snap",
    doc: "The detents pull the orb to them as it’s dragged by."
  }).bind(t, "arcSkySun", {
    label: "sky’s sun too",
    doc: "The sky’s own sun disc in the black as well (off: the orb is the sun while the arc’s shown, so there aren’t two)."
  }).bind(t, "arcSize", {
    label: "size",
    range: {
      min: .6,
      max: 1.6,
      step: .01
    },
    doc: "The ring’s size, × half the board (1: through its east and west borders)."
  }).bind(t, "arcFaint", {
    label: "lower strength",
    range: {
      min: 0,
      max: 1,
      step: .01
    },
    doc: "How strongly the dashed lower track shows."
  }).bind(t, "arcGlide", {
    label: "glide (s)",
    range: {
      min: .2,
      max: 4,
      step: .05
    },
    doc: "How long a click on the track takes to glide there (the ghost’s flip half as long again)."
  }), a.section(e, "Frame").bind(t, "frame", {
    label: "frame",
    doc: "The perimeter frame round the board."
  }).bind(t, "frameRails", {
    label: "rails",
    doc: "The surveyor rails and their ticks."
  }).bind(t, "frameCursor", {
    label: "mouse on rails",
    doc: "A small mark on each rail where the mouse is over the board."
  }).bind(t, "frameCoords", {
    label: "coordinates",
    doc: "The grid’s coordinates along the rails."
  }).bind(t, "frameCardinals", {
    label: "cardinal letters",
    doc: "N, E, S and W past the rails (east where the sun rises): a click turns the camera to look that way."
  }).bind(t, "frameProfile", {
    label: "profile",
    doc: "The land’s profile along the front edges."
  }).bind(t, "frameWaterTable", {
    label: "water table",
    doc: "The water-table line and its handle (drag it up or down; a double click puts it back)."
  }).bind(t, "frameCorners", {
    label: "corners",
    doc: "The corners’ registration marks: the front frames the board, the left is photo mode, the right the measurements, the back the plan view."
  }).bind(t, "frameGap", {
    label: "rails out",
    range: {
      min: .005,
      max: .12,
      step: .001
    },
    doc: "How far outside the borders the rails start, a share of the board."
  }).bind(t, "frameMinor", {
    label: "minor ticks",
    range: {
      min: 0,
      max: 10,
      step: 1
    },
    doc: "Minor ticks between the major ones (one at each of the grid’s cells)."
  }).bind(t, "frameBack", {
    label: "back rails",
    range: {
      min: 0,
      max: 1,
      step: .01
    },
    doc: "How much the rails along the back borders show."
  }).bind(t, "frameLineWidth", {
    label: "line width",
    range: {
      min: .5,
      max: 3,
      step: .05
    },
    doc: "The frame’s hairlines’ width (px)."
  }).bind(t, "frameProfileKind", {
    label: "profile shows",
    choices: {
      skyline: "skyline",
      "edge cut": "edge",
      section: "section"
    },
    doc: "The skyline (the highest ground across the board: its whole relief), the cut at the border, or the section through the middle of the view."
  }).bind(t, "frameProfileScale", {
    label: "profile height",
    range: {
      min: .5,
      max: 5,
      step: .05
    },
    doc: "The profile’s heights × this (the water-table line’s with them)."
  }).bind(t, "frameProfileFill", {
    label: "profile fill",
    range: {
      min: 0,
      max: .6,
      step: .01
    },
    doc: "How strongly the profile’s fill shows (0: the line alone)."
  }).bind(t, "frameMeasure", {
    label: "measure",
    choices: {
      none: "off",
      span: "span",
      km: "km"
    },
    doc: "The edge measurements (the right-hand corner mark steps through them): the span and highest point, or a kilometre’s ticks."
  }).bind(t, "frameTableLow", {
    label: "table lowest",
    range: {
      min: -60,
      max: 0,
      step: 1
    },
    doc: "The lowest the handle takes the water table (m)."
  }).bind(t, "frameTableHigh", {
    label: "table highest",
    range: {
      min: 0,
      max: 80,
      step: 1
    },
    doc: "The highest the handle takes the water table (m)."
  }), a.section(e, "North").bind(t, "compassTurns", {
    label: "turns",
    doc: "The dock’s sky glyphs turn with the camera (off: north always up)."
  }).bind(t, "ivory", {
    label: "wind colour",
    doc: "The wind’s colour in the dock’s card."
  }), a.section(e, "Compass wind").bind(t, "windDrives", {
    label: "one wind",
    doc: "The needle’s wind (the clouds’) bends the trees and the grass its way too (off: each keeps its own)."
  }).bind(t, "windCalm", {
    label: "calm",
    range: {
      min: 0,
      max: 5,
      step: .1
    },
    doc: "The needle’s least speed (m/s)."
  }).bind(t, "windBrisk", {
    label: "brisk",
    range: {
      min: 5,
      max: 60,
      step: .5
    },
    doc: "The needle’s most speed (m/s)."
  }).bind(t, "windRef", {
    label: "as set at",
    range: {
      min: 1,
      max: 30,
      step: .5
    },
    doc: "At this speed (m/s) the trees and grass sway as their own settings have them."
  }).bind(t, "windMost", {
    label: "most sway",
    range: {
      min: 1,
      max: 5,
      step: .05
    },
    doc: "The most the trees and grass sway, × their own."
  }).bind(t, "windPace", {
    label: "quickens",
    range: {
      min: 0,
      max: 1,
      step: .01
    },
    doc: "How much quicker the sway comes and goes in a brisk wind."
  }), a.section(e, "Compass weather").bind(t, "weatherDrives", {
    label: "changes the print",
    doc: "The weather changes the print: its mist and its haze (off: the print as the Print tab has it)."
  }).bind(t, "weatherDetent", {
    label: "detents",
    range: {
      min: 0,
      max: .25,
      step: .01
    },
    doc: "The bead rests at each stop within this much of it."
  });
  for (const s of ls) {
    const n = t.weatherStops[s];
    a.section(e, `Weather: ${Pi[s]}`).bind(n, "mist", {
      label: "mist depth",
      range: {
        min: 0,
        max: 400,
        step: 1
      },
      doc: "How deep the mist lies over the valleys’ floor (m; 0, none): the floor runs under the slopes, so the low land’s in it and the ridges stand out."
    }).bind(n, "thick", {
      label: "seen through",
      range: {
        min: 2,
        max: 600,
        step: 1
      },
      doc: "How much of the mist (m) the eye looks through before what’s in it is mostly hidden: less, thicker."
    }).bind(n, "haze", {
      label: "haze",
      range: {
        min: 0,
        max: 3,
        step: .01
      },
      doc: "The haze far off, × the Print tab’s."
    }).bind(n, "near", {
      label: "haze nearer",
      range: {
        min: .05,
        max: 2,
        step: .01
      },
      doc: "Where the haze begins and thickens, × the Print tab’s (less: nearer)."
    })
  }
}
const Ri = new Set(["seed", "hour", "pace", "tool", "at", "cam", "film", "s", "debug", "dev"]),
  se = 1 / 60;

function Ma(a) {
  var c, d, h;
  const t = new URLSearchParams(a),
    s = {
      settings: rl(t, Ri)
    },
    n = Number(t.get("seed"));
  Number.isInteger(n) && n > 0 && (s.seed = n);
  const o = (c = Ja(t.get("hour"), 1)) == null ? void 0 : c[0];
  o !== void 0 && (s.hour = o >= 0 && o < 24 ? o : (o % 24 + 24) % 24);
  const i = (d = Ja(t.get("pace"), 1)) == null ? void 0 : d[0];
  i !== void 0 && i >= 0 && (s.hourRate = i * se);
  const r = (h = t.get("tool")) == null ? void 0 : h.trim();
  r && (s.tool = r);
  const l = ll(t);
  return l && (s.camera = l), s
}

function Fn(a, t = []) {
  const e = [];
  a.seed !== null && e.push(["seed", String(a.seed)]), a.hour !== null && e.push(["hour", dn(a.hour, 3)]), a.hourRate !== null && e.push(["pace", dn(a.hourRate / se, 3)]), a.tool !== null && e.push(["tool", a.tool]), a.camera && e.push(...cl(a.camera));
  for (const [s, n] of t) Ri.has(s) || e.push([s, n]);
  return hl(e)
}
const Ii = [1, 8, 32],
  Ph = ka;

function Hs(a) {
  const t = Math.floor((a % 24 + 24) % 24),
    e = Math.floor((a - Math.floor(a)) * 60);
  return `${String(t).padStart(2,"0")}:${String(e).padStart(2,"0")}`
}

function Fi(a, t) {
  const e = Ph(a, t),
    s = (a % 24 + 24) % 24,
    n = s > 12;
  return e < -.16 ? "Night" : e < .02 ? n ? "Dusk" : "Dawn" : e < .28 ? n ? "Golden hour" : "Morning" : s < 11 ? "Morning" : s < 14.5 ? "Midday" : "Afternoon"
}

function Hh(a) {
  const t = 24 / (se * a);
  return t >= 60 ? `${Math.round(t/60)} min` : `${Math.round(t)} s`
}
const Ch = "http://www.w3.org/2000/svg",
  vs = Math.PI / 180,
  We = 30,
  Ft = 24 * We,
  cn = [{
    ring: 6.05,
    day: "Dawn",
    night: "Dusk"
  }, {
    ring: 12,
    day: "Noon",
    night: "Midnight"
  }, {
    ring: 17.95,
    day: "Dusk",
    night: "Dawn"
  }],
  On = .45,
  ko = .15,
  Be = {
    orb: 19,
    ghost: 15,
    gate: 13,
    track: 7
  },
  vo = 4,
  Rh = 380,
  Ih = .25,
  Fh = 10,
  Oh = 90,
  Bh = 3.5,
  qh = 7,
  Dh = 450,
  xo = 5,
  Mo = a => a < .5 ? 2 * a * a : 1 - (-2 * a + 2) ** 2 / 2,
  Bn = a => (a % 24 + 24) % 24,
  en = a => ((a - 6) % 24 + 24) % 24 + 6,
  St = a => (Math.abs(a) < 1e5 ? a : Math.sign(a) * 1e5).toFixed(1),
  Wh = `
<defs>
  <radialGradient id="pm-arc-sun" cx="42%" cy="38%" r="65%">
    <stop offset="0" stop-color="#fff1c9"/>
    <stop offset="0.35" stop-color="#ffc874"/>
    <stop offset="0.75" stop-color="#e48a45"/>
    <stop offset="1" stop-color="#a9532a"/>
  </radialGradient>
  <radialGradient id="pm-arc-sun-glow">
    <stop offset="0" stop-color="#ffb468" stop-opacity="0.5"/>
    <stop offset="0.45" stop-color="#ff9a52" stop-opacity="0.16"/>
    <stop offset="1" stop-color="#ff8a40" stop-opacity="0"/>
  </radialGradient>
  <radialGradient id="pm-arc-moon" cx="40%" cy="36%" r="70%">
    <stop offset="0" stop-color="#ffffff"/>
    <stop offset="0.55" stop-color="#dfe5ee"/>
    <stop offset="1" stop-color="#9aa6b8"/>
  </radialGradient>
  <radialGradient id="pm-arc-moon-glow">
    <stop offset="0" stop-color="#dfe8ff" stop-opacity="0.3"/>
    <stop offset="1" stop-color="#dfe8ff" stop-opacity="0"/>
  </radialGradient>
</defs>
<g class="pm-arc__lower"><path class="pm-arc__dashes-edge"/><path class="pm-arc__dashes"/></g>
<g class="pm-arc__upper">
  <path class="pm-arc__edge"/>
  <path class="pm-arc__line"/>
  <path class="pm-arc__ticks"/>
</g>
<g class="pm-arc__gates">
  <g class="pm-arc__gate"><path/></g>
  <g class="pm-arc__gate"><path/></g>
</g>
<g class="pm-arc__detents">
  ${cn.map(()=>'<g class="pm-arc__detent"><path class="pm-arc__diamond" d="M0 -3.4L3.4 0L0 3.4L-3.4 0Z"/><text class="pm-arc__name"></text></g>').join("")}
</g>
${["moon","sun"].map(a=>`<g class="pm-arc__orb pm-arc__orb--${a}">
  <g class="pm-arc__body">
    <circle class="pm-arc__glow" r="${a==="sun"?30:22}" fill="url(#pm-arc-${a}-glow)"/>
    <circle class="pm-arc__ghost-ring" r="${a==="sun"?15:13}"/>
    <circle class="pm-arc__ring pm-arc__ring--inner" r="${a==="sun"?15:13.5}"/>
    ${a==="sun"?'<circle class="pm-arc__ring pm-arc__ring--outer" r="21"/><circle class="pm-arc__ring pm-arc__ring--marks" r="21"/>':""}
    <circle class="pm-arc__disc" r="${a==="sun"?9.5:8}" fill="url(#pm-arc-${a})"/>
    ${a==="moon"?'<circle class="pm-arc__mare" cx="-2.4" cy="1.6" r="2.3"/><circle class="pm-arc__mare" cx="2.2" cy="-2" r="1.5"/><circle class="pm-arc__mare" cx="2.6" cy="2.9" r="1"/>':""}
  </g>
</g>`).join("")}
<text class="pm-arc__readout"></text>
`;
class Gh {
  constructor() {
    b(this, "svg", null);
    b(this, "els", null);
    b(this, "written", new Map);
    b(this, "look", "");
    b(this, "canvas", null);
    b(this, "size", {
      w: 1,
      h: 1
    });
    b(this, "resize", null);
    b(this, "leave", () => this.setHover(null));
    b(this, "discShown", null);
    b(this, "centre", new pt);
    b(this, "radius", 1);
    b(this, "west", new pt);
    b(this, "noon", new pt);
    b(this, "vx", new Float64Array(Ft));
    b(this, "vy", new Float64Array(Ft));
    b(this, "vz", new Float64Array(Ft));
    b(this, "sx", new Float64Array(Ft));
    b(this, "sy", new Float64Array(Ft));
    b(this, "front", new Uint8Array(Ft));
    b(this, "near", xo);
    b(this, "camera", null);
    b(this, "p", new pt);
    b(this, "q", new pt);
    b(this, "at", {
      sun: {
        x: 0,
        y: 0,
        front: !1
      },
      moon: {
        x: 0,
        y: 0,
        front: !1
      },
      gates: [{
        x: 0,
        y: 0,
        front: !1
      }, {
        x: 0,
        y: 0,
        front: !1
      }],
      active: "sun",
      shown: !1
    });
    b(this, "hover", null);
    b(this, "hold", null);
    b(this, "glide", null);
    b(this, "lastClick", -1e9);
    b(this, "seenUntil", 0);
    b(this, "note", null);
    b(this, "lastRing", null);
    b(this, "lastOrb", null);
    b(this, "drawn", new Float64Array(40));
    b(this, "drawnState", "");
    b(this, "keys", new WeakMap);
    b(this, "nextKey", 1)
  }
  update(t, e) {
    const s = e.settings,
      n = e.scene,
      o = s.on && s.arc && !n.photo;
    if (this.discShown = n.sky.discShown, this.discShown.value = o && !s.arcSkySun ? 0 : 1, !o) {
      this.svg && this.show(this.svg, !1), this.hold = null, this.glide = null, this.setHover(null), this.at.shown = !1;
      return
    }
    this.mount(e), this.show(this.svg, !0);
    const i = this.glide;
    i && (i.t = Math.min(1, i.t + t / i.seconds), n.setHour(Bn(i.from + i.span * Mo(i.t))), i.t >= 1 && (this.glide = null)), !this.unchanged(e) && (this.frame(e), this.draw(e))
  }
  unchanged(t) {
    var m, g;
    const {
      camera: e,
      scene: s,
      settings: n
    } = t, o = s.sky.settings;
    e.updateMatrixWorld();
    const i = performance.now();
    this.note && i > this.note.until && (this.note = null);
    const r = this.drawn;
    let l = !0;
    const c = (y, w) => {
        r[y] !== w && (r[y] = w, l = !1)
      },
      d = e.matrixWorld.elements,
      h = e.projectionMatrix.elements;
    for (let y = 0; y < 16; y++) c(y, d[y]), c(16 + y, h[y]);
    c(32, s.hour), c(33, o.lean), c(34, o.turn), c(35, this.size.w), c(36, this.size.h), c(37, s.hourRate), c(38, t.board.size);
    const u = [this.hover, ((m = this.hold) == null ? void 0 : m.kind) ?? "", i < this.seenUntil, ((g = this.note) == null ? void 0 : g.text) ?? "", n.strength, n.line, n.warm, n.cool, n.arcSize, n.arcFaint, n.arcLower, n.arcTicks, n.arcGhost, n.arcGates, n.arcDetents, n.arcReadout].join("|");
    return u !== this.drawnState && (this.drawnState = u, l = !1), l
  }
  frame(t) {
    const {
      board: e,
      scene: s,
      settings: n
    } = t, o = s.sky, i = e.size / 2;
    o.sunAt(18, this.west), o.sunAt(12, this.noon);
    const r = Math.max(Math.abs(this.west.x), Math.abs(this.west.z), .5);
    this.radius = i * n.arcSize / r, this.centre.set(i, 0, i);
    const l = t.camera;
    this.camera = l, this.near = Math.max(l.near * 1.05, xo);
    const c = l.matrixWorldInverse.elements;
    for (let d = 0; d < Ft; d++) {
      this.ringPoint(6 + d / We, this.p);
      const {
        x: h,
        y: u,
        z: m
      } = this.p, g = c[0] * h + c[4] * u + c[8] * m + c[12], y = c[1] * h + c[5] * u + c[9] * m + c[13], w = c[2] * h + c[6] * u + c[10] * m + c[14];
      this.vx[d] = g, this.vy[d] = y, this.vz[d] = w;
      const p = w < -this.near;
      if (this.front[d] = p ? 1 : 0, p) {
        const k = this.toScreen(g, y, w);
        this.sx[d] = k.x, this.sy[d] = k.y
      }
    }
  }
  ringPoint(t, e) {
    const s = (t - 6) / 12 * Math.PI;
    return e.copy(this.west).multiplyScalar(-Math.cos(s)).addScaledVector(this.noon, Math.sin(s)).multiplyScalar(this.radius).add(this.centre)
  }
  toScreen(t, e, s) {
    const n = this.camera.projectionMatrix.elements,
      o = n[0] * t + n[4] * e + n[8] * s + n[12],
      i = n[1] * t + n[5] * e + n[9] * s + n[13],
      r = n[3] * t + n[7] * e + n[11] * s + n[15];
    return {
      x: (o / r + 1) / 2 * this.size.w,
      y: (1 - i / r) / 2 * this.size.h
    }
  }
  screen(t) {
    const e = this.camera.matrixWorldInverse.elements,
      s = e[0] * t.x + e[4] * t.y + e[8] * t.z + e[12],
      n = e[1] * t.x + e[5] * t.y + e[9] * t.z + e[13],
      o = e[2] * t.x + e[6] * t.y + e[10] * t.z + e[14];
    return o >= -this.near ? {
      x: 0,
      y: 0,
      front: !1
    } : {
      ...this.toScreen(s, n, o),
      front: !0
    }
  }
  ringScreen(t) {
    return this.screen(this.ringPoint(t, this.q))
  }
  outward(t, e) {
    this.ringPoint(t, this.p);
    const s = this.q.copy(this.p).sub(this.centre).multiplyScalar(.03).add(this.p),
      n = this.screen(s);
    let o = n.x - e.x,
      i = n.y - e.y,
      r = Math.hypot(o, i);
    if (!n.front || r < .5) {
      const l = this.ringScreen(t - .05),
        c = this.ringScreen(t + .05);
      if (o = c.y - l.y, i = -(c.x - l.x), r = Math.hypot(o, i), r < 1e-6) return {
        x: 0,
        y: -1
      };
      i > 0 && (o = -o, i = -i)
    }
    return {
      x: o / r,
      y: i / r
    }
  }
  trace(t, e, s) {
    let n = "",
      o = !1;
    const i = this.near;
    for (let r = t; r < e; r++) {
      if (s && (r - t) % (s[0] + s[1]) >= s[0]) {
        o = !1;
        continue
      }
      const l = r % Ft,
        c = (r + 1) % Ft,
        d = this.front[l],
        h = this.front[c];
      if (!d && !h) {
        o = !1;
        continue
      }
      let u = this.sx[l],
        m = this.sy[l],
        g = this.sx[c],
        y = this.sy[c];
      if (!d || !h) {
        const w = (-i - this.vz[l]) / (this.vz[c] - this.vz[l]),
          p = this.toScreen(this.vx[l] + (this.vx[c] - this.vx[l]) * w, this.vy[l] + (this.vy[c] - this.vy[l]) * w, -i);
        d ? (g = p.x, y = p.y) : (u = p.x, m = p.y, o = !1)
      }
      o || (n += `M${St(u)} ${St(m)}`), n += `L${St(g)} ${St(y)}`, o = !!h
    }
    return n
  }
  draw(t) {
    var ot, ht, B, X;
    const e = this.els,
      s = t.settings,
      n = t.scene,
      o = n.sky.settings.lean,
      i = n.hour,
      r = performance.now(),
      l = `${s.strength}|${s.line}|${s.warm}|${s.cool}|${s.arcFaint}`;
    if (l !== this.look) {
      this.look = l;
      const _ = this.svg.style;
      _.opacity = String(s.strength), _.setProperty("--pm-arc-line", s.line), _.setProperty("--pm-arc-warm", s.warm), _.setProperty("--pm-arc-cool", s.cool), _.setProperty("--pm-arc-faint", String(s.arcFaint))
    }
    const c = Ft / 2,
      d = this.trace(0, c);
    this.attr(e.line, "d", d), this.attr(e.edge, "d", d);
    const h = s.arcLower ? this.trace(c, Ft, [4, 4]) : "";
    this.attr(e.dashes, "d", h), this.attr(e.dashesEdge, "d", h), this.show(e.lower, s.arcLower);
    let u = "";
    if (s.arcTicks)
      for (let _ = 10; _ < c; _ += 10) {
        if (!this.front[_]) continue;
        const P = 6 + _ / We;
        if (s.arcDetents && cn.some(G => Math.abs(G.ring - P) < .2)) continue;
        const R = {
            x: this.sx[_],
            y: this.sy[_],
            front: !0
          },
          q = this.outward(P, R),
          W = _ % We === 0 ? qh : Bh;
        u += `M${St(R.x+q.x*1.5)} ${St(R.y+q.y*1.5)}l${St(q.x*W)} ${St(q.y*W)}`
      }
    this.attr(e.ticks, "d", u);
    const m = ka(i, o),
      y = (((ot = this.hold) == null ? void 0 : ot.kind) === "orb" ? this.hold.orb : null) ?? (m >= 0 ? "sun" : "moon");
    this.at.active = y, this.at.sun = this.ringScreen(i), this.at.moon = this.ringScreen(i + 12);
    const w = n.hourRate > 0;
    for (const _ of ["sun", "moon"]) {
      const P = e.orbs[_],
        R = this.at[_],
        q = _ === y,
        W = R.front && (q || s.arcGhost);
      if (this.show(P, W), !W) continue;
      this.attr(P, "transform", `translate(${St(R.x)} ${St(R.y)})`);
      const G = q ? "orb" : "ghost";
      this.attr(P, "class", `pm-arc__orb pm-arc__orb--${_} ${q?"is-active":"is-ghost"}${this.hover===G?" is-hover":""}${q&&((ht=this.hold)==null?void 0:ht.kind)==="orb"?" is-held":""}${q&&w?" is-live":""}`)
    }
    this.show(e.gates, s.arcGates);
    for (const _ of [0, 1]) {
      const P = _ === 0 ? 6 : 18,
        R = this.ringScreen(P);
      this.at.gates[_] = R;
      const q = e.gate[_];
      if (!s.arcGates || !R.front) {
        this.show(q, !1);
        continue
      }
      this.show(q, !0);
      const W = this.ringScreen(P - .05),
        G = this.ringScreen(P + .05),
        et = Math.atan2(G.y - W.y, G.x - W.x),
        F = 9,
        Y = 40 * vs;
      let lt = "";
      for (const kt of [1, -1]) {
        const vt = et + kt * Math.PI / 2,
          jt = Math.cos(vt - Y) * F,
          Tt = Math.sin(vt - Y) * F,
          Ct = Math.cos(vt + Y) * F,
          Rt = Math.sin(vt + Y) * F;
        lt += `M${St(jt)} ${St(Tt)}A${F} ${F} 0 0 1 ${St(Ct)} ${St(Rt)}`
      }
      this.attr(q, "transform", `translate(${St(R.x)} ${St(R.y)})`), this.attr(q.firstElementChild, "d", lt);
      const K = this.hover === `gate${_}` || ((B = this.hold) == null ? void 0 : B.kind) === "gate" && this.hold.which === _;
      this.attr(q, "class", `pm-arc__gate${K?" is-hover":""}`)
    }
    const p = ((X = this.hold) == null ? void 0 : X.kind) === "gate" ? this.hold.which : null,
      k = this.hover === "gate0" ? 0 : this.hover === "gate1" ? 1 : null,
      x = p ?? k,
      T = x === null ? null : x === 0 ? 6 : 18,
      S = !!this.hover || !!this.hold;
    this.show(e.detents, s.arcDetents);
    const M = en(y === "sun" ? i : i + 12);
    let z = null;
    s.arcDetents && cn.forEach((_, P) => {
      const R = e.detent[P],
        q = this.ringScreen(_.ring);
      if (!q.front) {
        this.show(R, !1);
        return
      }
      this.show(R, !0), this.attr(R, "transform", `translate(${St(q.x)} ${St(q.y)})`);
      const W = this.outward(_.ring, q),
        G = e.names[P];
      this.attr(G, "x", St(W.x * 15)), this.attr(G, "y", St(W.y * 15 + 3)), this.attr(G, "text-anchor", W.x > .35 ? "start" : W.x < -.35 ? "end" : "middle");
      const et = y === "sun" ? _.day : _.night;
      G.textContent !== et && (G.textContent = et);
      const F = Math.abs(M - _.ring) < .9 || T !== null && Math.abs(T - _.ring) < .5;
      Math.abs(M - _.ring) < .2 && (z = et), this.attr(R, "class", `pm-arc__detent${S&&!F?" is-named":""}`);
      const Y = this.lastRing;
      Y !== null && this.lastOrb === y && Math.abs(M - Y) < 3 && (Y - _.ring) * (M - _.ring) < 0 && e.diamonds[P].animate([{
        transform: "scale(2.6)",
        opacity: 1
      }, {
        transform: "scale(1)",
        opacity: .85
      }], {
        duration: 650,
        easing: "cubic-bezier(.2,.7,.3,1)"
      })
    }), this.lastRing = M, this.lastOrb = y;
    const j = e.readout;
    (this.hold && this.hold.kind !== "ghost" || this.hover === "orb" || this.hover === "track" || x !== null || this.glide) && (this.seenUntil = r + Dh), this.note && r > this.note.until && (this.note = null);
    const $ = s.arcReadout && (r < this.seenUntil || !!this.note);
    let E = "",
      C = this.at[y],
      J = M;
    if (x !== null && T !== null) {
      const _ = 90 - Math.atan(Math.abs(o)) / vs,
        P = _ >= 58 ? " · SUMMER" : _ <= 32 ? " · WINTER" : "";
      E = `NOON ${Math.round(_)}°${P}`, C = this.at.gates[x], J = T
    } else {
      const _ = Math.asin(Math.max(-1, Math.min(1, y === "sun" ? m : -m))) / vs;
      E = `${z?`${z.toUpperCase()} · `:""}${Hs(i)} · ${Math.round(_)}°`, this.note && (E += ` · ${this.note.text}`)
    }
    if (C.front && E) {
      const _ = this.outward(J, C),
        P = x !== null ? 18 : y === "sun" ? 30 : 22;
      this.attr(j, "x", St(C.x + _.x * P)), this.attr(j, "y", St(C.y + _.y * P + 3.5)), this.attr(j, "text-anchor", _.x > .3 ? "start" : _.x < -.3 ? "end" : "middle"), j.textContent !== E && (j.textContent = E)
    }
    this.attr(j, "class", `pm-arc__readout${$&&C.front?" is-shown":""}`), this.at.shown = !0
  }
  attr(t, e, s) {
    const n = `${this.keyOf(t)}:${e}`;
    this.written.get(n) !== s && (this.written.set(n, s), t.setAttribute(e, s))
  }
  show(t, e) {
    const s = `${this.keyOf(t)}:display`,
      n = e ? "" : "none";
    this.written.get(s) !== n && (this.written.set(s, n), t.style.display = n)
  }
  keyOf(t) {
    let e = this.keys.get(t);
    return e || (e = this.nextKey++, this.keys.set(t, e)), e
  }
  mount(t) {
    if (this.svg) return;
    const e = document.createElementNS(Ch, "svg");
    e.setAttribute("class", "pm-arc"), e.setAttribute("aria-hidden", "true"), e.innerHTML = Wh, t.overlay.appendChild(e), this.svg = e;
    const s = r => e.querySelector(r),
      n = r => [...e.querySelectorAll(r)];
    this.els = {
      dashes: s(".pm-arc__dashes"),
      dashesEdge: s(".pm-arc__dashes-edge"),
      edge: s(".pm-arc__edge"),
      line: s(".pm-arc__line"),
      ticks: s(".pm-arc__ticks"),
      lower: s(".pm-arc__lower"),
      gates: s(".pm-arc__gates"),
      gate: n(".pm-arc__gate"),
      detents: s(".pm-arc__detents"),
      detent: n(".pm-arc__detent"),
      names: n(".pm-arc__name"),
      diamonds: n(".pm-arc__diamond"),
      orbs: {
        sun: s(".pm-arc__orb--sun"),
        moon: s(".pm-arc__orb--moon")
      },
      readout: s(".pm-arc__readout")
    };
    const o = t.stage.canvas;
    this.canvas = o;
    const i = () => {
      this.size = {
        w: Math.max(1, o.clientWidth),
        h: Math.max(1, o.clientHeight)
      }
    };
    i(), this.resize = new ResizeObserver(i), this.resize.observe(o), o.addEventListener("pointerleave", this.leave)
  }
  local(t) {
    const e = this.canvas ?? t.target;
    if (!e) return {
      x: -1e6,
      y: -1e6
    };
    const s = e.getBoundingClientRect();
    return {
      x: t.clientX - s.left,
      y: t.clientY - s.top
    }
  }
  partAt(t, e, s) {
    if (!this.at.shown || !this.canvas) return null;
    const n = s.settings,
      o = this.at.active,
      i = [
        ["orb", this.at[o], Be.orb, !0],
        ["ghost", this.at[o === "sun" ? "moon" : "sun"], Be.ghost, n.arcGhost],
        ["gate0", this.at.gates[0], Be.gate, n.arcGates],
        ["gate1", this.at.gates[1], Be.gate, n.arcGates]
      ];
    let r = null,
      l = 1;
    for (const [c, d, h, u] of i) {
      if (!u || !d.front) continue;
      const m = Math.hypot(d.x - t, d.y - e) / h;
      m <= l && (l = m, r = c)
    }
    if (r === "orb" && n.arcGates) {
      const c = this.at[o];
      for (const d of [0, 1]) {
        const h = this.at.gates[d];
        if (h.front && Math.hypot(h.x - c.x, h.y - c.y) < 8 && Math.hypot(c.x - t, c.y - e) > 10 && Math.hypot(h.x - t, h.y - e) <= Be.gate + 4) return d === 0 ? "gate0" : "gate1"
      }
    }
    return r || (this.nearestRing(t, e, 6, 18, Be.track) !== null ? "track" : null)
  }
  nearestRing(t, e, s, n, o = 1 / 0) {
    let i = o * o,
      r = null;
    const l = Math.floor((s - 6) * We),
      c = Math.ceil((n - 6) * We);
    for (let d = l; d < c; d++) {
      const h = (d % Ft + Ft) % Ft,
        u = (h + 1) % Ft;
      if (!this.front[h] || !this.front[u]) continue;
      const m = this.sx[h],
        g = this.sy[h],
        y = this.sx[u] - m,
        w = this.sy[u] - g,
        p = y * y + w * w,
        k = p > 1e-9 ? Math.max(0, Math.min(1, ((t - m) * y + (e - g) * w) / p)) : 0,
        x = m + y * k - t,
        T = g + w * k - e,
        S = x * x + T * T;
      S < i && (i = S, r = 6 + (d + k) / We)
    }
    return r
  }
  snap(t, e) {
    const s = e.settings;
    if (!s.arcDetents || !s.arcSnap) return t;
    for (const n of cn) {
      const o = en(t) - n.ring;
      if (Math.abs(o) >= On) continue;
      const i = Math.max(0, Math.abs(o) - ko) * (On / (On - ko));
      return t - o + Math.sign(o) * i
    }
    return t
  }
  setHover(t) {
    this.hover = t
  }
  cursor(t, e = !1) {
    const s = this.canvas;
    s && (s.style.cursor = t === "orb" ? e ? "grabbing" : "grab" : t === "gate0" || t === "gate1" ? "ns-resize" : t ? "pointer" : "")
  }
  press(t, e) {
    if (t.button !== 0 || !e.settings.arc || e.scene.photo) return !1;
    const {
      x: s,
      y: n
    } = this.local(t), o = this.partAt(s, n, e);
    if (!o) return !1;
    const i = e.scene;
    if (o !== "ghost" && (this.glide = null), o === "orb") this.hold = {
      kind: "orb",
      orb: this.at.active,
      x: s,
      y: n,
      moved: !1,
      rate: i.hourRate,
      ring: en(this.at.active === "sun" ? i.hour : i.hour + 12),
      track: !1
    };
    else if (o === "ghost") this.hold = {
      kind: "ghost",
      x: s,
      y: n,
      moved: !1
    };
    else if (o === "gate0" || o === "gate1") {
      const r = i.sky.settings.lean;
      this.hold = {
        kind: "gate",
        which: o === "gate0" ? 0 : 1,
        y: n,
        noon: 90 - Math.atan(Math.abs(r)) / vs,
        sign: r < 0 ? -1 : 1
      }
    } else {
      const r = this.nearestRing(s, n, 6, 18, Be.track);
      if (r === null) return !1;
      const l = this.at.active,
        c = this.snap(r, e),
        d = c !== r ? c : Math.round(r * 12) / 12;
      this.hold = {
        kind: "orb",
        orb: l,
        x: s,
        y: n,
        moved: !1,
        rate: i.hourRate,
        ring: d,
        track: !0
      };
      const h = l === "sun" ? d : d - 12;
      let u = Bn(h - i.hour);
      u > 12 && (u -= 24), this.glide = {
        from: i.hour,
        span: u,
        t: 0,
        seconds: e.settings.arcGlide
      }
    }
    return this.hover = o === "track" ? "orb" : o, this.cursor(this.hover, !0), !0
  }
  move(t, e) {
    var d;
    if (!e.settings.arc || e.scene.photo) return this.setHover(null), !1;
    const {
      x: s,
      y: n
    } = this.local(t), o = this.hold, i = e.scene;
    if (!o) {
      const h = this.partAt(s, n, e);
      return this.setHover(h), h && this.cursor(h), !!h
    }
    if (o.kind === "gate") {
      const h = Math.max(Fh, Math.min(Oh, o.noon + (o.y - n) * Ih)),
        u = i.sky;
      return u.settings.lean = o.sign * Math.tan((90 - h) * vs), (d = i.view) == null || d.setHour(i.hour), i.setHour(i.hour), !0
    }
    if (o.kind === "ghost") return Math.hypot(s - o.x, n - o.y) > vo && (o.moved = !0), !0;
    if (!o.moved && Math.hypot(s - o.x, n - o.y) <= vo) return !0;
    o.moved || (o.moved = !0, this.glide = null, i.hourRate = 0);
    const r = this.nearestRing(s, n, o.ring - 4, o.ring + 4) ?? o.ring,
      l = this.snap(r, e);
    o.ring = en(l);
    const c = o.orb === "sun" ? l : l - 12;
    return i.setHour(Bn(c)), !0
  }
  release(t, e) {
    const s = this.hold;
    this.hold = null;
    const n = e.scene;
    if (!s) return;
    if (s.kind === "orb") {
      if (s.moved) n.hourRate = s.rate, n.setHour(n.hour);
      else if (!s.track) {
        const l = performance.now();
        if (l - this.lastClick < Rh) {
          this.lastClick = -1e9;
          const c = n.hourRate > 0;
          n.hourRate = c ? 0 : se * n.lastSpeed, n.setHour(n.hour), this.note = {
            text: c ? "STUDIO" : "LIVE",
            until: l + 1400
          }
        } else this.lastClick = l
      }
    } else if (s.kind === "gate") window.dispatchEvent(new Event(Ci));
    else if (s.kind === "ghost" && !s.moved) {
      const l = this.glide,
        c = l ? l.from + l.span * Mo(l.t) : n.hour,
        d = (l ? l.from + l.span : n.hour) + 12;
      this.glide = {
        from: c,
        span: d - c,
        t: 0,
        seconds: e.settings.arcGlide * 1.5
      }
    }
    const {
      x: o,
      y: i
    } = this.local(t), r = this.partAt(o, i, e);
    this.setHover(r), this.cursor(r)
  }
  dispose() {
    var t, e, s;
    this.discShown && (this.discShown.value = 1), (t = this.resize) == null || t.disconnect(), (e = this.canvas) == null || e.removeEventListener("pointerleave", this.leave), (s = this.svg) == null || s.remove(), this.svg = null, this.els = null
  }
}
const Oi = Math.PI / 180;

function Kh(a = 0) {
  const t = a * Oi;
  return [-Math.sin(t), Math.cos(t)]
}

function Uh(a, t = 0) {
  return ((a + t + 90) % 360 + 360) % 360
}

function Vh(a, t = 0) {
  return ((a - t - 90) % 360 + 360) % 360
}

function Bi(a, t = 0) {
  return ((a / Oi + t + 180) % 360 + 360) % 360
}
const Yh = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];

function qi(a) {
  const t = (a % 360 + 360) % 360;
  return Yh[Math.round(t / 45) % 8]
}
const mt = -70,
  ts = 8,
  So = Math.PI / 180,
  Ls = .012,
  Di = .02,
  Zh = .048,
  Jh = .13,
  sn = .004,
  Xh = 4,
  $o = [
    [0, -1],
    [1, 0],
    [0, 1],
    [-1, 0]
  ],
  Qh = [0, 1, 3, 0],
  td = [1, 2, 2, 3],
  Ge = [
    [0, 0],
    [1, 0],
    [1, 1],
    [0, 1]
  ];

function yt(a, t, e, s, n, o) {
  switch (a) {
    case 0:
      return o.set(e, n, -s);
    case 1:
      return o.set(t + s, n, e);
    case 2:
      return o.set(e, n, t + s);
    default:
      return o.set(-s, n, e)
  }
}
const xs = (a, t, e) => {
  const s = Math.min(1, Math.max(0, (e - a) / (t - a)));
  return s * s * (3 - 2 * s)
};

function ra(a = 0) {
  const t = Kh(a),
    e = [-t[1], t[0]];
  return {
    north: t,
    east: e,
    south: [-t[0], -t[1]],
    west: [-e[0], -e[1]]
  }
}

function Wi(a, t) {
  return Math.atan2(-a, -t)
}
class ed extends bl {
  setupDiffuseColor(t) {
    const e = this.transparent;
    this.transparent = !1, super.setupDiffuseColor(t), this.transparent = e
  }
}
const To = (a, t) => H(t.lessThan(.5), a.x, H(t.lessThan(1.5), a.y, H(t.lessThan(2.5), a.z, H(t.lessThan(3.5), a.w, v(1)))));
class sd {
  constructor(t) {
    b(this, "line", O(new Jt));
    b(this, "cool", O(new Jt));
    b(this, "strength", O(1));
    b(this, "rails", O(new Xa(1, 1, 1, 1)));
    b(this, "front", O(new Xa(1, 1, 1, 1)));
    b(this, "fill", O(.14));
    b(this, "near", O(new na(700, 2100)));
    b(this, "railLines");
    b(this, "frontLines");
    b(this, "curtain");
    const e = tt(v(t), .05),
      s = i => {
        const r = zs("frameTone", "vec2"),
          l = zs("frameSide", "float"),
          c = new ed({
            linewidth: 1,
            transparent: !0,
            depthTest: !0,
            depthWrite: !1,
            worldUnits: !1,
            alphaToCoverage: !1,
            fog: !1
          });
        return c.blending = fl, c.blendEquation = pl, c.blendSrc = gl, c.blendDst = to, c.blendSrcAlpha = wl, c.blendDstAlpha = to, c.colorNode = nt(this.line, this.cool, r.x).div(e), c.opacityNode = r.y.mul(To(i, l)).mul(this.strength).min(1), c
      };
    this.railLines = s(this.rails), this.frontLines = s(this.front);
    const n = new pi({
      transparent: !0,
      depthTest: !0,
      depthWrite: !1,
      side: dl,
      fog: !1
    });
    n.colorNode = this.line.div(e);
    const o = U(this.near.x, this.near.y, ul.distance(ml));
    n.opacityNode = zs("frameAlpha", "float").mul(this.fill).mul(o).mul(To(this.front, zs("frameSide", "float"))).mul(this.strength).min(1), this.curtain = n
  }
  setWidth(t, e) {
    this.railLines.linewidth = t * e, this.frontLines.linewidth = t * 1.15 * e
  }
  dispose() {
    this.railLines.dispose(), this.frontLines.dispose(), this.curtain.dispose()
  }
}
class Ms {
  constructor(t, e, s) {
    b(this, "mesh");
    b(this, "geometry");
    b(this, "ends");
    b(this, "buffer");
    b(this, "tone");
    b(this, "side");
    b(this, "cap", 0);
    b(this, "n", 0);
    this.mesh = new fc(new ro, t), this.mesh.frustumCulled = !1, this.mesh.renderOrder = s, this.mesh.visible = !1, this.reserve(e)
  }
  reserve(t) {
    var s;
    if (t <= this.cap) return;
    (s = this.geometry) == null || s.dispose();
    const e = new ro;
    this.ends = new Float32Array(t * 6), e.setPositions(this.ends), this.buffer = e.attributes.instanceStart.data, this.tone = new Qa(new Float32Array(t * 2), 2), this.side = new Qa(new Float32Array(t), 1), e.setAttribute("frameTone", this.tone), e.setAttribute("frameSide", this.side), e.instanceCount = 0, this.geometry = e, this.mesh.geometry = e, this.cap = t, this.n = 0
  }
  begin() {
    this.n = 0
  }
  add(t, e, s, n, o = 0) {
    if (this.n >= this.cap) return;
    const i = this.n++;
    this.ends.set([t.x, t.y, t.z, e.x, e.y, e.z], i * 6), this.tone.array[i * 2] = o, this.tone.array[i * 2 + 1] = n, this.side.array[i] = s
  }
  get count() {
    return this.geometry.instanceCount
  }
  end() {
    const t = this.n;
    this.geometry.instanceCount = t, t && (this.buffer.clearUpdateRanges(), this.buffer.addUpdateRange(0, t * 6), this.buffer.needsUpdate = !0, this.tone.clearUpdateRanges(), this.tone.addUpdateRange(0, t * 2), this.tone.needsUpdate = !0, this.side.clearUpdateRanges(), this.side.addUpdateRange(0, t), this.side.needsUpdate = !0)
  }
  dispose() {
    this.geometry.dispose()
  }
}

function Ss(a, t, e = "") {
  const s = document.createElement("div");
  return s.className = t, e && (s.textContent = e), s.style.opacity = "0", a.appendChild(s), {
    el: s,
    x: -1e4,
    y: -1e4,
    shown: 0,
    wx: NaN,
    wy: NaN,
    wo: -1
  }
}
const qn = ["off", "span", "km"],
  nd = ["N", "E", "S", "W"];
class ad {
  constructor() {
    b(this, "group", new Ze);
    b(this, "look", null);
    b(this, "rails", null);
    b(this, "profileLines", null);
    b(this, "tableLines", null);
    b(this, "measureLines", null);
    b(this, "cursorLines", null);
    b(this, "pointer", null);
    b(this, "cursorShown", 0);
    b(this, "cursorAt", {
      x: 0,
      z: 0
    });
    b(this, "builtCursor", "");
    b(this, "lastDt", 0);
    b(this, "curtain", null);
    b(this, "curtainGeometry", null);
    b(this, "builtRails", "");
    b(this, "builtProfile", "");
    b(this, "builtTable", "");
    b(this, "builtMeasure", "");
    b(this, "profile", []);
    b(this, "highest", []);
    b(this, "profileStep", 0);
    b(this, "heights", null);
    b(this, "side", 0);
    b(this, "landVersion", -1);
    b(this, "sinceRead", 0);
    b(this, "sectionAt", "");
    b(this, "readKind", "");
    b(this, "curtainSide", 0);
    b(this, "curtainPosition", null);
    b(this, "root", null);
    b(this, "cardinals", []);
    b(this, "coords", []);
    b(this, "corners", []);
    b(this, "cornerTips", []);
    b(this, "table", null);
    b(this, "tableLabel", null);
    b(this, "measureLabels", []);
    b(this, "colours", {
      line: "",
      cool: ""
    });
    b(this, "roles", ["frame", "measure", "photo", "plan"]);
    b(this, "frontCorner", 2);
    b(this, "ways", ra());
    b(this, "waysKey", "");
    b(this, "hover", null);
    b(this, "pressed", null);
    b(this, "drag", null);
    b(this, "lastTablePress", 0);
    b(this, "pendingTable", null);
    b(this, "readoutUntil", 0);
    b(this, "clock", 0);
    b(this, "full", !0);
    b(this, "scene", null);
    b(this, "stops", []);
    b(this, "v", new pt);
    b(this, "w", new pt);
    b(this, "o", new pt);
    b(this, "d", new pt);
    b(this, "reads", 0);
    b(this, "heightSum", 0);
    b(this, "labelled", []);
    b(this, "facing", [0, 0, 0, 0]);
    b(this, "railFade", [1, 1, 1, 1]);
    b(this, "frontFade", [1, 1, 1, 1])
  }
  update(t, e) {
    this.clock += t, this.lastDt = t, this.ready(e);
    const s = e.settings,
      n = e.scene,
      o = n.photo;
    if (this.pendingTable !== null) {
      const c = this.pendingTable;
      this.pendingTable = null, c !== n.waterTable && n.setWaterTable(c)
    }
    const i = s.on && s.frame;
    this.full = i;
    const r = i || this.alone(s);
    this.group.visible = r && !o;
    const l = this.root;
    if (l.classList.toggle("is-photo", o), !r && !o) {
      l.hidden = !0;
      return
    }
    l.hidden = !1, this.colour(s), this.compass(e), this.read(t, e), this.build(e), this.fade(e), this.place(t, e)
  }
  alone(t) {
    return t.frameMeasure !== "off"
  }
  board(t) {
    this.ready(t), this.landVersion = -1, this.heights = null, this.builtRails = this.builtProfile = this.builtTable = "", this.builtMeasure = "", this.builtCursor = ""
  }
  ready(t) {
    if (this.scene = t.scene, this.look) return;
    const e = new sd(t.scene.sky.exposureNow);
    this.look = e, this.rails = new Ms(e.railLines, 512, 8), this.profileLines = new Ms(e.frontLines, 2600, 8.1), this.tableLines = new Ms(e.frontLines, 512, 8.2), this.measureLines = new Ms(e.frontLines, 160, 8.1), this.cursorLines = new Ms(e.railLines, 16, 8.05), this.curtainGeometry = new fi, this.curtain = new gi(this.curtainGeometry, e.curtain), this.curtain.frustumCulled = !1, this.curtain.renderOrder = 7.9, this.curtain.visible = !1, this.group.add(this.curtain, this.rails.mesh, this.profileLines.mesh, this.tableLines.mesh, this.measureLines.mesh, this.cursorLines.mesh), this.makeScreen(t.overlay);
    const s = t.stage.canvas,
      n = () => this.pointer = null;
    s.addEventListener("pointerleave", n), this.stops.push(() => s.removeEventListener("pointerleave", n))
  }
  makeScreen(t) {
    const e = document.createElement("div");
    e.className = "pm-frame", t.appendChild(e), this.root = e;
    for (let o = 0; o < 4; o++) {
      const i = [];
      for (let r = 0; r < ts; r++) i.push(Ss(e, "pm-frame__coord"));
      this.coords.push(i)
    }
    for (const o of nd) this.cardinals.push(Ss(e, "pm-frame__cardinal", o));
    for (let o = 0; o < 4; o++) {
      const i = Ss(e, "pm-frame__corner");
      i.el.innerHTML = '<svg viewBox="0 0 22 22" aria-hidden="true"><path d="M11 3v16M3 11h16"/></svg>';
      const r = document.createElement("span");
      r.className = "pm-frame__tip", i.el.appendChild(r), this.cornerTips.push(r), this.corners.push(i)
    }
    const s = Ss(e, "pm-frame__table");
    s.el.innerHTML = '<span class="pm-frame__diamond"></span>';
    const n = document.createElement("span");
    n.className = "pm-frame__table-label", n.textContent = "W.T.", s.el.appendChild(n), this.table = s, this.tableLabel = n
  }
  colour(t) {
    var o, i;
    const e = this.look,
      s = this.colours;
    s.line !== t.line && (s.line = t.line, aa(new Jt(t.line), e.line.value), this.root.style.setProperty("--pm-frame-line", t.line)), s.cool !== t.cool && (s.cool = t.cool, aa(new Jt(t.cool), e.cool.value), this.root.style.setProperty("--pm-frame-cool", t.cool)), e.strength.value = t.strength, e.fill.value = t.frameProfileFill;
    const n = ((i = (o = this.scene) == null ? void 0 : o.board) == null ? void 0 : i.size) ?? 4800;
    e.near.value.set(n * .3, n * .75)
  }
  compass(t) {
    const e = ra(t.scene.sky.settings.turn),
      s = e.east.map(c => c.toFixed(4)).join();
    if (s === this.waysKey) return;
    this.waysKey = s, this.ways = e;
    const [n, o] = e.east, [i, r] = e.north, l = Math.abs(n) >= Math.abs(o);
    for (let c = 0; c < 4; c++) {
      const d = c % 2 === 0,
        h = d === l,
        u = h ? (d ? n : o) < 0 : (d ? i : r) > 0;
      this.coords[c].forEach((m, g) => {
        const y = u ? ts - 1 - g : g;
        m.el.textContent = h ? "ABCDEFGH" [y] : String(y + 1).padStart(2, "0")
      })
    }
  }
  read(t, e) {
    const s = e.scene.view;
    if (!s) return;
    const n = e.settings.frameProfileKind;
    this.sinceRead += t;
    const o = e.board.land.version;
    let i = this.heights !== s.heights;
    o !== this.landVersion && this.sinceRead > .3 && (this.landVersion = o, this.sinceRead = 0, jo(s.heights) !== this.heightSum && (i = !0));
    const r = s.heightSide,
      l = e.board.size;
    let c = "";
    if (n === "section") {
      const m = e.rig.centre,
        g = l / (r - 1),
        y = Math.round(Math.min(l, Math.max(0, m.x)) / g / 2) * 2,
        w = Math.round(Math.min(l, Math.max(0, m.z)) / g / 2) * 2;
      c = `${y},${w}`
    }
    if (n !== this.readKind && (i = !0), !i && c === this.sectionAt) return;
    this.readKind = n, this.landVersion = o, this.heights = s.heights, this.heightSum = jo(s.heights), this.side = r, this.sectionAt = c;
    const d = s.heights,
      h = (m, g) => d[g * r + m],
      u = [0, 1, 2, 3].map(() => new Float32Array(r));
    if (n === "edge")
      for (let m = 0; m < r; m++) u[0][m] = h(m, 0), u[2][m] = h(m, r - 1), u[1][m] = h(r - 1, m), u[3][m] = h(0, m);
    else if (n === "section") {
      const [m, g] = c.split(",").map(Number), y = Math.min(r - 1, m), w = Math.min(r - 1, g);
      for (let p = 0; p < r; p++) u[0][p] = u[2][p] = h(p, w), u[1][p] = u[3][p] = h(y, p)
    } else {
      const m = u[0],
        g = u[1];
      m.fill(-1 / 0), g.fill(-1 / 0);
      for (let y = 0; y < r; y++) {
        const w = y * r;
        let p = -1 / 0;
        for (let k = 0; k < r; k++) {
          const x = d[w + k];
          x > p && (p = x), x > m[k] && (m[k] = x)
        }
        g[y] = p
      }
      u[2].set(m), u[3].set(g)
    }
    this.profile = u, this.profileStep = l / (r - 1), this.highest = u.map(m => {
      let g = 0;
      for (let y = 1; y < m.length; y++) m[y] > m[g] && (g = y);
      return {
        u: g * this.profileStep,
        h: m[g]
      }
    }), this.reads++
  }
  build(t) {
    const e = t.board.size,
      s = t.settings,
      n = t.stage.renderer.getPixelRatio();
    this.look.setWidth(s.frameLineWidth, n);
    const o = s.frameGap * e,
      i = Ls * e,
      r = this.v,
      l = this.w,
      c = `${e}|${s.frameGap}|${s.frameMinor}`;
    if (c !== this.builtRails) {
      this.builtRails = c;
      const x = this.rails,
        T = Math.max(0, Math.round(s.frameMinor));
      x.reserve(4 * (2 + ts * (T + 1) + 1)), x.begin();
      for (let S = 0; S < 4; S++) {
        for (const z of [o, o + i]) x.add(yt(S, e, 0, z, mt, r), yt(S, e, e, z, mt, l), S, .55);
        const M = T + 1;
        for (let z = 0; z <= ts * M; z++) {
          const j = z / (ts * M) * e,
            $ = z % M === 0;
          x.add(yt(S, e, j, o, mt, r), yt(S, e, j, o + i * ($ ? 1 : .45), mt, l), S, $ ? .6 : .36)
        }
      }
      x.end()
    }
    const d = this.full;
    this.rails.mesh.visible = d && s.frameRails && this.rails.count > 0;
    const h = s.frameProfileScale,
      u = sn * e,
      m = `${s.frameProfileKind}|${e}|${h}|${this.reads}`;
    m !== this.builtProfile && this.profile.length && (this.builtProfile = m, this.buildProfile(e, h, u));
    const g = d && s.frameProfile && this.profileLines.count > 0;
    this.profileLines.mesh.visible = g, this.curtain.visible = g && s.frameProfileFill > 0;
    const y = `${e}`;
    if (y !== this.builtTable) {
      this.builtTable = y;
      const x = this.tableLines,
        T = e / 150,
        S = e / 260;
      x.reserve(4 * Math.ceil(e / (T + S) + 2)), x.begin();
      for (let M = 0; M < 4; M++)
        for (let z = 0; z < e; z += T + S) x.add(yt(M, e, z, u, 0, r), yt(M, e, Math.min(e, z + T), u, 0, l), M, .85, 1);
      x.end()
    }
    const w = t.scene.waterTable;
    this.tableLines.mesh.position.y = Math.max(mt, w * h), this.tableLines.mesh.visible = d && s.frameWaterTable && this.tableLines.count > 0;
    const p = s.frameMeasure,
      k = `${p}|${e}|${s.frameGap}|${this.frontCorner}|${h}|${this.reads}|${d&&s.frameProfile}`;
    k !== this.builtMeasure && (this.builtMeasure = k, this.buildMeasure(t, p)), this.measureLines.mesh.visible = p !== "off" && this.measureLines.count > 0, this.buildCursor(t, o, i)
  }
  buildCursor(t, e, s) {
    const n = t.settings,
      o = t.board.size,
      i = this.cursorLines,
      r = this.pointer,
      l = !!r && r.x >= 0 && r.z >= 0 && r.x <= o && r.z <= o,
      c = this.full && n.frameCursor && n.frameRails && l ? 1 : 0,
      d = Math.min(.1, this.lastDt);
    this.cursorShown += (c - this.cursorShown) * Math.min(1, d * 10), c && r && (this.cursorAt = {
      x: r.x,
      z: r.z
    });
    const h = this.cursorShown < .01 ? 0 : this.cursorShown,
      {
        x: u,
        z: m
      } = this.cursorAt,
      g = `${h.toFixed(2)}|${u.toFixed(1)}|${m.toFixed(1)}|${o}|${e}`;
    if (g !== this.builtCursor) {
      this.builtCursor = g;
      const y = this.v,
        w = this.w;
      if (i.begin(), h > 0) {
        const p = s * .32,
          k = e + s;
        for (let x = 0; x < 4; x++) {
          const T = x === 0 || x === 2 ? u : m;
          i.add(yt(x, o, T, e - s * .25, mt, y), yt(x, o, T, k + s * .25, mt, w), x, .85 * h, .45);
          for (const S of [-1, 1]) i.add(yt(x, o, T, k + s * .4, mt, y), yt(x, o, T + S * p, k + s * .4 + p * 1.1, mt, w), x, .6 * h, .45)
        }
      }
      i.end()
    }
    i.mesh.visible = h > 0 && i.count > 0
  }
  buildProfile(t, e, s) {
    const n = this.profileLines,
      o = this.side,
      i = this.profileStep,
      r = this.v,
      l = this.w;
    n.reserve(4 * o), n.begin();
    const c = this.curtainGeometry;
    if (this.curtainSide !== o || !this.curtainPosition) {
      const h = 4 * o * 2,
        u = new Float32Array(h),
        m = new Float32Array(h),
        g = [];
      for (let y = 0; y < 4; y++)
        for (let w = 0; w < o; w++) {
          const p = (y * o + w) * 2;
          if (u[p] = 1, m[p] = m[p + 1] = y, w > 0) {
            const k = p - 2;
            g.push(k, k + 1, p, p, k + 1, p + 1)
          }
        }
      this.curtainPosition = new As(new Float32Array(h * 3), 3), c.setAttribute("position", this.curtainPosition), c.setAttribute("frameAlpha", new As(u, 1)), c.setAttribute("frameSide", new As(m, 1)), c.setIndex(g), this.curtainSide = o
    }
    const d = this.curtainPosition.array;
    for (let h = 0; h < 4; h++) {
      const u = this.profile[h];
      for (let m = 0; m < o; m++) {
        const g = Math.max(mt, u[m] * e);
        if (yt(h, t, m * i, s, g, r), m > 0) {
          const w = Math.max(mt, u[m - 1] * e);
          yt(h, t, (m - 1) * i, s, w, l), n.add(l, r, h, .7)
        }
        const y = (h * o + m) * 2;
        d.set([r.x, r.y, r.z], y * 3), yt(h, t, m * i, s, mt, l), d.set([l.x, l.y, l.z], (y + 1) * 3)
      }
    }
    n.end(), this.curtainPosition.needsUpdate = !0
  }
  buildMeasure(t, e) {
    const s = t.board.size,
      n = t.settings,
      o = this.measureLines,
      i = this.v,
      r = this.w,
      c = n.frameGap * s + Ls * s,
      d = c + Zh * s,
      h = .007 * s;
    for (const u of this.measureLabels) u.el.remove();
    if (this.measureLabels = [], this.labelled = [], o.begin(), e === "span") {
      const u = s / 1e3,
        m = u >= 10 ? `${u.toFixed(1)} km` : `${u.toFixed(2)} km`;
      for (let g = 0; g < 4; g++) {
        o.add(yt(g, s, 0, d, mt, i), yt(g, s, s, d, mt, r), g, .5);
        for (const w of [0, s]) o.add(yt(g, s, w, d - h, mt, i), yt(g, s, w, d + h, mt, r), g, .6), o.add(yt(g, s, w - h * .8, d - h * .8, mt, i), yt(g, s, w + h * .8, d + h * .8, mt, r), g, .6);
        this.label(g, "pm-frame__measure", m, s / 2, d + .011 * s, mt);
        const y = this.highest[g];
        if (y && this.full && n.frameProfile) {
          const w = Math.max(mt, y.h * n.frameProfileScale),
            p = sn * s;
          o.add(yt(g, s, y.u, p, w, i), yt(g, s, y.u, p, w + .012 * s, r), g, .55), this.label(g, "pm-frame__measure pm-frame__measure--height", `▲ ${Math.round(y.h)} m`, y.u, p, w + .016 * s)
        }
      }
    } else if (e === "km") {
      const u = s < 2500 ? 500 : 1e3,
        m = this.frontCorner;
      for (let g = 0; g < 4; g++) {
        const y = Eo(Qh[g], m) <= Eo(td[g], m);
        for (let w = 0; w <= s + 1e-6; w += u) {
          const p = y ? w : s - w;
          o.add(yt(g, s, p, c, mt, i), yt(g, s, p, d - h * .6, mt, r), g, .6);
          const k = w === 0 ? "0" : u < 1e3 ? `${w} m` : `${w/1e3} km`;
          this.label(g, "pm-frame__measure", k, p, d + .012 * s, mt)
        }
      }
    }
    o.end()
  }
  label(t, e, s, n, o, i) {
    const r = Ss(this.root, e, s);
    this.measureLabels.push(r), this.labelled.push({
      e: t,
      p: yt(t, this.boardSize(), n, o, i, new pt)
    })
  }
  boardSize() {
    var t, e;
    return ((e = (t = this.scene) == null ? void 0 : t.board) == null ? void 0 : e.size) ?? 1
  }
  fade(t) {
    const e = t.rig.pose.yaw,
      s = Math.sin(e),
      n = Math.cos(e),
      o = t.settings.frameBack;
    for (let d = 0; d < 4; d++) {
      const h = $o[d][0] * s + $o[d][1] * n;
      this.facing[d] = h, this.railFade[d] = o + (1 - o) * xs(-.35, .3, h), this.frontFade[d] = xs(-.04, .38, h)
    }
    const i = this.look;
    i.rails.value.set(...this.railFade), i.front.value.set(...this.frontFade);
    const r = s > 0 ? 1 : 0,
      l = n > 0 ? 1 : 0,
      c = Ge.findIndex(([d, h]) => d === r && h === l);
    c !== this.frontCorner && Math.abs(s) > .06 && Math.abs(n) > .06 && (this.frontCorner = c)
  }
  place(t, e) {
    var X;
    const s = e.settings,
      n = e.board.size,
      o = e.camera,
      i = e.stage.canvas,
      r = i.clientWidth,
      l = i.clientHeight,
      c = o.position,
      d = 1 - Math.exp(-t * 10),
      h = e.scene.photo,
      u = this.full,
      g = s.frameGap * n + Ls * n,
      y = this.o,
      w = (_, P, R) => {
        const q = this.project(P, o, r, l, _),
          W = q ? this.hidden(P, c, n) : !0,
          G = q && !W ? R : 0;
        _.shown += (G - _.shown) * d, Math.abs(_.shown - G) < .004 && (_.shown = G), od(_)
      },
      p = s.strength,
      k = xs(68 * So, 80 * So, e.rig.pose.pitch);
    for (let _ = 0; _ < 4; _++) {
      const P = !h && u && s.frameCoords ? p * .8 * Math.max(k, xs(-.2, .25, this.facing[_])) : 0;
      this.coords[_].forEach((R, q) => {
        yt(_, n, (q + .5) / ts * n, g + Di * n, mt, y), w(R, y, P)
      })
    }
    const x = n / 2 + g + Jh * n,
      T = [this.ways.north, this.ways.east, this.ways.south, this.ways.west],
      S = e.rig.pose.yaw,
      M = Math.sin(S),
      z = Math.cos(S);
    T.forEach(([_, P], R) => {
      var Y;
      const q = this.cardinals[R],
        W = x / Math.max(Math.abs(_), Math.abs(P));
      y.set(n / 2 + _ * W, mt, n / 2 + P * W);
      const G = _ * M + P * z,
        et = ((Y = this.hover) == null ? void 0 : Y.kind) === "cardinal" && this.hover.i === R,
        F = !h && u && s.frameCardinals ? p * (et ? 1 : .55 + .4 * xs(-.6, .4, G)) : 0;
      q.el.classList.toggle("is-hover", et), w(q, y, F)
    }), this.assignRoles(e);
    const j = g - Ls * n * .5;
    Ge.forEach(([_, P], R) => {
      var lt;
      const q = this.corners[R];
      y.set(_ ? n + j : -j, mt, P ? n + j : -j);
      const W = this.roles[R],
        G = ((lt = this.hover) == null ? void 0 : lt.kind) === "corner" && this.hover.i === R;
      let et = 0;
      h ? et = W === "photo" ? G ? .9 : .3 : 0 : u && s.frameCorners && (et = p * (G ? 1 : .5)), q.el.classList.toggle("is-hover", G), q.el.classList.toggle("is-photo", W === "photo"), q.el.dataset.role = W;
      const F = this.cornerTips[R],
        Y = e.views.tip(W);
      F.textContent !== Y && (F.textContent = Y), w(q, y, et)
    });
    const $ = this.table,
      E = Ge[this.frontCorner],
      C = sn * n,
      J = e.scene.waterTable;
    y.set(E[0] ? n + C : -C, Math.max(mt, J * s.frameProfileScale), E[1] ? n + C : -C);
    const ot = !!this.drag || ((X = this.hover) == null ? void 0 : X.kind) === "table";
    ot && (this.readoutUntil = this.clock + 1.2);
    const B = this.clock < this.readoutUntil ? `W.T. ${J>=0?"+":"−"}${Math.abs(J).toFixed(1)} m` : "W.T.";
    this.tableLabel.textContent !== B && (this.tableLabel.textContent = B), $.el.classList.toggle("is-hover", ot), $.el.classList.toggle("is-left", $.x < r * .5), w($, y, !h && u && s.frameWaterTable ? p * (ot ? 1 : .85) : 0), this.measureLabels.forEach((_, P) => {
      const {
        e: R,
        p: q
      } = this.labelled[P], W = !h && s.frameMeasure !== "off" ? p * .9 * this.frontFade[R] : 0;
      w(_, q, W)
    })
  }
  project(t, e, s, n, o) {
    const i = this.d.copy(t).project(e);
    return i.z > 1 || i.z < -1 ? !1 : (o.x = (i.x + 1) / 2 * s, o.y = (1 - i.y) / 2 * n, !0)
  }
  hidden(t, e, s) {
    const n = t.x - e.x,
      o = t.y - e.y,
      i = t.z - e.z;
    let r = 0,
      l = 1;
    for (const [c, d] of [
        [e.x, n],
        [e.z, i]
      ]) {
      if (Math.abs(d) < 1e-9) {
        if (c < 0 || c > s) return !1;
        continue
      }
      let h = (0 - c) / d,
        u = (s - c) / d;
      h > u && ([h, u] = [u, h]), r = Math.max(r, h), l = Math.min(l, u)
    }
    if (l <= r) return !1;
    for (let c = 1; c <= 6; c++) {
      const d = r + (l - r) * c / 6;
      if (e.y + o * d < this.groundAt(e.x + n * d, e.z + i * d, s)) return !0
    }
    return !1
  }
  groundAt(t, e, s) {
    const n = this.heights,
      o = this.side;
    if (!n || o < 2) return 0;
    const i = Math.round(Math.min(s, Math.max(0, t)) / s * (o - 1)),
      r = Math.round(Math.min(s, Math.max(0, e)) / s * (o - 1));
    return Math.max(0, n[r * o + i])
  }
  assignRoles(t) {
    const e = t.board.size,
      s = t.rig.pose.yaw,
      n = Math.sin(s),
      o = Math.cos(s),
      i = t.camera,
      r = Ge.map(([g, y]) => (g - .5) * n + (y - .5) * o),
      l = this.frontCorner;
    let c = 0;
    for (let g = 1; g < 4; g++) r[g] < r[c] && (c = g);
    c === l && (c = (l + 2) % 4);
    const d = [0, 1, 2, 3].filter(g => g !== l && g !== c),
      h = d.map(g => {
        const [y, w] = Ge[g];
        return this.v.set(y * e, mt, w * e).project(i).x
      }),
      [u, m] = h[0] <= h[1] ? d : [d[1], d[0]];
    this.roles[l] = "frame", this.roles[c] = "plan", this.roles[u] = "photo", this.roles[m] = "measure"
  }
  hitAt(t, e, s) {
    const n = (o, i) => o.shown > .12 && Math.hypot(o.x - t, o.y - e) < i;
    if (s) {
      const o = this.roles.indexOf("photo");
      return o >= 0 && n(this.corners[o], 16) ? {
        kind: "corner",
        i: o
      } : null
    }
    if (this.table && n(this.table, 14)) return {
      kind: "table"
    };
    for (let o = 0; o < 4; o++)
      if (n(this.corners[o], 15)) return {
        kind: "corner",
        i: o
      };
    for (let o = 0; o < 4; o++)
      if (n(this.cardinals[o], 17)) return {
        kind: "cardinal",
        i: o
      };
    return null
  }
  local(t, e) {
    const s = e.stage.canvas.getBoundingClientRect();
    return {
      x: t.clientX - s.left,
      y: t.clientY - s.top
    }
  }
  press(t, e) {
    if (t.button !== 0 || !this.root) return !1;
    const s = e.settings,
      n = e.scene.photo;
    if (!n && !s.frame) return !1;
    const {
      x: o,
      y: i
    } = this.local(t, e), r = this.hitAt(o, i, n);
    if (!r) return !1;
    if (this.pressed = {
        hit: r,
        x: o,
        y: i
      }, this.hover = r, r.kind === "table") {
      const l = performance.now();
      if (l - this.lastTablePress < 350) return this.pendingTable = 0, this.lastTablePress = 0, this.drag = null, !0;
      this.lastTablePress = l, this.drag = {
        level: e.scene.waterTable,
        y: t.clientY,
        rate: this.pxPerMetre(e)
      }
    }
    return !0
  }
  move(t, e) {
    if (!this.root) return !1;
    const s = e.stage.canvas;
    if (e.settings.frameCursor) {
      const c = e.scene.pick(t.clientX, t.clientY);
      this.pointer = c ? {
        x: c.x,
        z: c.z
      } : null
    }
    if (this.pressed) {
      if (this.drag) {
        const c = e.settings,
          d = (this.drag.y - t.clientY) / this.drag.rate,
          h = Math.min(c.frameTableLow, c.frameTableHigh),
          u = Math.max(c.frameTableLow, c.frameTableHigh),
          m = Math.min(u, Math.max(h, this.drag.level + d));
        this.pendingTable = Math.round(m * 10) / 10
      }
      return !0
    }
    if (t.buttons !== 0) return this.hover = null, !1;
    const n = e.scene.photo,
      o = e.settings,
      {
        x: i,
        y: r
      } = this.local(t, e),
      l = n || o.on && o.frame ? this.hitAt(i, r, n) : null;
    return this.hover = l, l ? (s.style.cursor = l.kind === "table" ? "ns-resize" : "pointer", !0) : !1
  }
  release(t, e) {
    const s = this.pressed;
    if (this.pressed = null, this.drag = null, (s == null ? void 0 : s.hit.kind) !== "table" && (this.hover = null), !s || s.hit.kind === "table") return;
    const {
      x: n,
      y: o
    } = this.local(t, e);
    if (Math.hypot(n - s.x, o - s.y) > 10) return;
    const i = s.hit;
    if (i.kind === "cardinal") {
      const [r, l] = [this.ways.north, this.ways.east, this.ways.south, this.ways.west][i.i];
      this.face(e, r, l)
    } else e.views.run(this.roles[i.i])
  }
  pxPerMetre(t) {
    const e = t.board.size,
      s = t.settings.frameProfileScale,
      n = Ge[this.frontCorner],
      o = sn * e,
      i = n[0] ? e + o : -o,
      r = n[1] ? e + o : -o,
      l = Math.max(mt, t.scene.waterTable * s),
      c = t.stage.canvas.clientHeight,
      h = this.o.set(i, l, r).project(t.camera).y,
      u = this.d.set(i, l + s, r).project(t.camera);
    return Math.max(Xh, (u.y - h) / 2 * c)
  }
  face(t, e, s) {
    const n = t.rig,
      o = {
        ...n.pose,
        yaw: Wi(e, s)
      },
      i = Math.abs(Math.atan2(Math.sin(o.yaw - n.pose.yaw), Math.cos(o.yaw - n.pose.yaw)));
    t.views.glideTo(n, o, .45 + .55 * (i / Math.PI))
  }
  dispose() {
    var t, e, s, n, o, i, r, l;
    for (const c of this.stops) c();
    this.stops = [], (t = this.rails) == null || t.dispose(), (e = this.profileLines) == null || e.dispose(), (s = this.tableLines) == null || s.dispose(), (n = this.measureLines) == null || n.dispose(), (o = this.cursorLines) == null || o.dispose(), (i = this.curtainGeometry) == null || i.dispose(), (r = this.look) == null || r.dispose(), (l = this.root) == null || l.remove(), this.group.removeFromParent()
  }
}

function jo(a) {
  let t = 0;
  for (let e = 0; e < a.length; e++) t += a[e] * (1 + (e & 7));
  return t
}

function Eo(a, t) {
  const e = Math.abs(a - t);
  return Math.min(e, 4 - e)
}

function od(a) {
  const t = a.shown;
  (Math.abs(t - a.wo) > .003 || t === 0 != (a.wo === 0)) && (a.wo = t, a.el.style.opacity = t.toFixed(3), a.el.style.visibility = t > .004 ? "" : "hidden"), !(t <= .004) && (Math.abs(a.x - a.wx) <= .2 && Math.abs(a.y - a.wy) <= .2 || (a.wx = a.x, a.wy = a.y, a.el.style.transform = `translate(${a.x.toFixed(1)}px, ${a.y.toFixed(1)}px)`))
}
const zo = {
    mist: 0,
    thick: 20,
    haze: 1,
    near: 1
  },
  _o = _s.wind.value.clone();
class id {
  constructor() {
    b(this, "look", {
      ...zo
    });
    b(this, "drovWind", !1)
  }
  update(t, e) {
    const s = e.settings,
      n = e.scene,
      o = n.clouds;
    if (s.windDrives) {
      const l = o.settings.wind * Math.PI / 180,
        {
          push: c,
          pace: d
        } = Nh(o.settings.speed, s);
      _s.wind.value.set(Math.cos(l) * c, Math.sin(l) * c), _s.time.value += t * (d - 1), n.grass && (n.grass.drive = {
        turn: l,
        push: c
      }), this.drovWind = !0
    } else this.drovWind && (_s.wind.value.copy(_o), n.grass && (n.grass.drive = null), this.drovWind = !1);
    const i = s.weatherDrives ? _h(s.weather, s.weatherStops, this.look) : Object.assign(this.look, zo),
      r = n.print.weather;
    r.mist.value = i.mist, r.thick.value = i.thick, r.haze.value = i.haze, r.near.value = i.near
  }
  dispose() {
    this.drovWind && _s.wind.value.copy(_o)
  }
}

function rd() {
  const a = [];
  return a.push(new Gh), a.push(new ad), a.push(new id), a
}
const vn = [{
    view: "frame",
    name: "Frame the board",
    key: "B"
  }, {
    view: "plan",
    name: "Plan view",
    key: "U"
  }, {
    view: "measure",
    name: "Measure",
    key: "M"
  }, {
    view: "photo",
    name: "Photo mode",
    key: "P"
  }],
  ld = a => vn.find(t => t.view === a).name,
  Lo = a => vn.find(t => t.view === a).key,
  No = {
    off: "none",
    span: "span",
    km: "km"
  },
  Ao = a => qn[(qn.indexOf(a) + 1) % qn.length],
  cd = Math.PI / 180,
  Po = .03,
  hd = a => a < .5 ? 4 * a * a * a : 1 - Math.pow(-2 * a + 2, 3) / 2,
  Ho = (a, t) => Math.atan2(Math.sin(t - a), Math.cos(t - a)),
  dd = a => a instanceof HTMLInputElement || a instanceof HTMLTextAreaElement || a instanceof HTMLSelectElement || a instanceof HTMLElement && a.isContentEditable;
class ud {
  constructor(t, e, s, n) {
    b(this, "version", 0);
    b(this, "listeners", new Set);
    b(this, "glide", null);
    b(this, "plan", null);
    b(this, "photoTool", null);
    b(this, "toast");
    b(this, "toastTimer", 0);
    b(this, "stops", []);
    b(this, "subscribe", t => (this.listeners.add(t), () => {
      this.listeners.delete(t)
    }));
    this.scene = t, this.settings = e, this.context = s;
    const o = document.createElement("div");
    o.className = "pm-views-toast", o.setAttribute("role", "status"), n == null || n.appendChild(o), this.toast = o;
    const i = l => {
        if (l.key === "Escape") {
          this.scene.photo && (l.preventDefault(), this.setPhoto(!1));
          return
        }
        if (l.metaKey || l.ctrlKey || l.altKey || l.repeat || dd(l.target)) return;
        const c = l.key.toUpperCase(),
          d = vn.find(h => h.key === c);
        d && (l.preventDefault(), this.run(d.view))
      },
      r = l => {
        const c = l.target;
        !this.scene.photo || !(c instanceof Element) || c.closest(".panel-gear, .panel__close--gear") && (l.preventDefault(), l.stopPropagation(), l.type === "click" && this.setPhoto(!1))
      };
    window.addEventListener("keydown", i), document.addEventListener("pointerdown", r, !0), document.addEventListener("click", r, !0), this.stops.push(() => {
      window.removeEventListener("keydown", i), document.removeEventListener("pointerdown", r, !0), document.removeEventListener("click", r, !0)
    })
  }
  changed() {
    this.version++;
    for (const t of this.listeners) t()
  }
  get ready() {
    return !!this.context()
  }
  run(t) {
    switch (t) {
      case "frame":
        this.frameBoard();
        break;
      case "plan":
        this.togglePlan();
        break;
      case "measure":
        this.stepMeasure();
        break;
      case "photo":
        this.setPhoto(!this.scene.photo);
        break
    }
  }
  isOn(t) {
    return t === "plan" ? this.inPlan : t === "measure" ? this.measure !== "off" : t === "photo" ? this.scene.photo : !1
  }
  tip(t, e = !1) {
    const s = e ? ` · ${Lo(t)}` : "";
    if (t === "photo" && this.scene.photo) return `Leave photo mode${s}`;
    if (t === "plan" && this.inPlan) return `Back from plan view${s}`;
    if (t === "measure") {
      const n = this.measure,
        o = No[Ao(n)];
      return n === "off" ? `Measure${s}` : `Measure: ${No[n]}, next ${o}${s}`
    }
    return `${ld(t)}${s}`
  }
  frameBoard() {
    const t = this.context();
    if (!t) return;
    const e = t.rig,
      s = {
        ...ya.startPose(t.board),
        yaw: e.pose.yaw
      };
    s.distance = this.fit(t, s), this.plan && (this.plan = null, this.changed()), this.glideTo(e, s, .9)
  }
  get inPlan() {
    return !!this.plan
  }
  togglePlan() {
    var c;
    const t = this.context();
    if (!t) return;
    const e = t.rig;
    if (this.plan) {
      const d = this.plan.before;
      this.plan = null, this.glideTo(e, d, .9), this.changed();
      return
    }
    const s = t.board,
      n = s.size,
      [o, i] = ra(t.scene.sky.settings.turn).north,
      r = {
        x: n / 2,
        y: s.height(n / 2, n / 2),
        z: n / 2,
        distance: 1,
        yaw: Wi(o, i),
        pitch: e.settings.pitchMost * cd
      };
    r.distance = this.fit(t, r);
    const l = ((c = this.glide) == null ? void 0 : c.rig) === e ? this.glide.to : e.pose;
    this.plan = {
      before: {
        ...l
      },
      pose: r
    }, this.glideTo(e, r, 1.1), this.changed()
  }
  get measure() {
    return this.settings.frameMeasure
  }
  stepMeasure() {
    this.settings.frameMeasure = Ao(this.measure), window.dispatchEvent(new Event(Ci)), this.changed()
  }
  setPhoto(t) {
    const e = this.scene;
    if (e.photo === t) return;
    t && (this.photoTool = e.tool, Rs.includes(e.tool) || e.setTool("look")), e.setPhoto(t), !t && this.photoTool && (e.tool === "look" && e.setTool(this.photoTool), this.photoTool = null);
    const s = this.toast;
    if (clearTimeout(this.toastTimer), t) {
      const n = matchMedia("(hover: none)").matches;
      s.textContent = n ? "Photo mode · the gear brings everything back" : `Photo mode · Esc or ${Lo("photo")} brings everything back`, this.toastTimer = window.setTimeout(() => s.classList.remove("is-shown"), 2600)
    }
    s.classList.toggle("is-shown", t), this.changed()
  }
  glideTo(t, e, s) {
    t.catch();
    const n = {
      ...t.pose
    };
    this.glide = {
      rig: t,
      from: n,
      to: e,
      t: 0,
      time: s,
      last: n
    }
  }
  fit(t, e) {
    const s = t.board.size,
      n = t.settings,
      o = n.on && n.frame,
      i = s * ((o ? n.frameGap + Ls + Di : 0) + .012),
      r = t.board.height(s / 2, s / 2) + 120,
      l = [];
    for (const [y, w] of Ge) l.push(new pt(y ? s + i : -i, mt, w ? s + i : -i)), l.push(new pt(y * s, r, w * s));
    const c = t.camera.clone(),
      d = new pt(e.x, e.y, e.z),
      h = new pt,
      u = y => (c.position.set(e.x + Math.sin(e.yaw) * Math.cos(e.pitch) * y, e.y + Math.sin(e.pitch) * y, e.z + Math.cos(e.yaw) * Math.cos(e.pitch) * y), c.lookAt(d), c.updateMatrixWorld(), l.every(w => (h.copy(w).project(c), h.z < 1 && Math.abs(h.x) < .94 && Math.abs(h.y) < .86)));
    let m = s * .2,
      g = s * 12;
    for (let y = 0; y < 28; y++) {
      const w = Math.sqrt(m * g);
      u(w) ? g = w : m = w
    }
    return Math.min(g, t.rig.settings.farthest)
  }
  update(t, e) {
    var n;
    this.stepGlide(t);
    const s = this.plan;
    if (s) {
      const o = e.rig.pose,
        i = ((n = this.glide) == null ? void 0 : n.to) === s.pose,
        r = Math.abs(o.pitch - s.pose.pitch) < Po && Math.abs(Ho(o.yaw, s.pose.yaw)) < Po;
      !i && !r ? (this.plan = null, this.changed()) : r && e.rig.poke()
    }
    this.scene.photo && (this.scene.controls.gizmo.group.visible = !1)
  }
  board() {
    this.glide = null, this.plan && (this.plan = null, this.changed())
  }
  stepGlide(t) {
    const e = this.glide;
    if (!e) return;
    const s = e.rig.pose,
      n = e.last;
    if (e.rig !== this.scene.camera || Math.abs(s.x - n.x) > .01 || Math.abs(s.z - n.z) > .01 || Math.abs(s.distance - n.distance) > .01 || Math.abs(s.yaw - n.yaw) > 1e-5 || Math.abs(s.pitch - n.pitch) > 1e-5) {
      this.glide = null;
      return
    }
    e.t = Math.min(e.time, e.t + t);
    const o = hd(e.t / e.time),
      {
        from: i,
        to: r
      } = e,
      l = Ho(i.yaw, r.yaw);
    e.rig.snap({
      x: i.x + (r.x - i.x) * o,
      y: i.y + (r.y - i.y) * o,
      z: i.z + (r.z - i.z) * o,
      distance: i.distance * Math.pow(r.distance / i.distance, o),
      yaw: i.yaw + l * o,
      pitch: i.pitch + (r.pitch - i.pitch) * o
    }), e.last = {
      ...e.rig.pose
    }, e.t >= e.time && (this.glide = null)
  }
  dispose() {
    clearTimeout(this.toastTimer);
    for (const t of this.stops) t();
    this.stops = [], this.listeners.clear(), this.toast.remove()
  }
}
class md {
  constructor(t, e) {
    b(this, "group", new Ze);
    b(this, "overlay");
    b(this, "settings", Hi);
    b(this, "views");
    b(this, "parts");
    b(this, "holding", null);
    var s;
    this.stage = t, this.scene = e, this.overlay = document.createElement("div"), this.overlay.className = "pm-instruments", (s = t.canvas.parentElement) == null || s.appendChild(this.overlay), this.views = new ud(e, this.settings, () => this.context(), t.canvas.parentElement), this.parts = rd();
    for (const n of this.parts) n.group && this.group.add(n.group)
  }
  context() {
    const {
      scene: t
    } = this;
    return !t.board || !t.camera ? null : {
      scene: t,
      stage: this.stage,
      camera: this.stage.camera,
      rig: t.camera,
      board: t.board,
      overlay: this.overlay,
      settings: this.settings,
      views: this.views
    }
  }
  update(t) {
    const e = this.context(),
      s = this.settings,
      n = s.on || this.parts.some(o => {
        var i;
        return (i = o.alone) == null ? void 0 : i.call(o, s)
      });
    if (this.group.visible = n && !!e && !this.scene.photo, this.overlay.hidden = !n, !!e) {
      this.views.update(t, e);
      for (const o of this.parts) o.update(t, e)
    }
  }
  boardShown() {
    var e;
    this.views.board();
    const t = this.context();
    if (t)
      for (const s of this.parts)(e = s.board) == null || e.call(s, t)
  }
  press(t) {
    var s;
    const e = this.context();
    if (!e || !this.settings.on) return !1;
    for (const n of this.parts)
      if ((s = n.press) != null && s.call(n, t, e)) return this.holding = n, !0;
    return !1
  }
  move(t) {
    var n, o, i;
    const e = this.context();
    if (!e || !this.settings.on) return !1;
    if (this.holding) return (o = (n = this.holding).move) == null || o.call(n, t, e), !0;
    let s = !1;
    for (const r of this.parts)(i = r.move) != null && i.call(r, t, e) && (s = !0);
    return s
  }
  release(t) {
    var n;
    const e = this.context(),
      s = this.holding;
    return this.holding = null, s && e && ((n = s.release) == null || n.call(s, t, e)), !!s
  }
  dispose() {
    this.views.dispose();
    for (const t of this.parts) t.dispose();
    this.overlay.remove(), this.group.removeFromParent()
  }
}

function fd() {
  return {
    on: !0,
    ghosts: !0,
    build: "#ffd9a0",
    town: "#ffc884",
    shop: "#86e0ff",
    work: "#c9d67a",
    civic: "#ffffff",
    road: "#fff1da",
    woods: "#b8f29a",
    fell: "#ffaa70",
    erase: "#ff7462",
    bad: "#ff4c3c",
    width: 1.6,
    edge: 2.8,
    edgeShade: .72,
    brightness: 1,
    fill: .07,
    rim: 1.4,
    ghostFill: .16,
    secondary: .5,
    badFill: .3,
    pulse: .35,
    pulseRate: .45,
    fade: 16,
    moveMetres: 4,
    movePixels: 3,
    every: .06,
    routeEvery: .15
  }
}

function pd(a, t, e = "steads") {
  const s = t;
  a.section(e, "Brush and ghosts").bind(s, "on", {
    label: "brush",
    doc: "The brush and what a press would add, shown as the pointer goes over the board."
  }).bind(s, "ghosts", {
    label: "ghosts",
    doc: "What a press would add (homesteads, plots, lots, roads), not only the brush."
  }).bind(s, "width", {
    label: "line width",
    range: {
      min: .5,
      max: 5,
      step: .1
    },
    doc: "The lines’ width (px)."
  }).bind(s, "edge", {
    label: "edge width",
    range: {
      min: 1,
      max: 6,
      step: .1
    },
    doc: "Their dark edge, as many times wider."
  }).bind(s, "edgeShade", {
    label: "edge shade",
    range: {
      min: 0,
      max: 1,
      step: .01
    },
    doc: "How dark the edge holds the ground under it."
  }).bind(s, "brightness", {
    range: {
      min: .3,
      max: 3,
      step: .01
    },
    doc: "The lines’ and fills’ brightness."
  }).bind(s, "fill", {
    label: "brush fill",
    range: {
      min: 0,
      max: .5,
      step: .01
    },
    doc: "How strongly the brush’s disc is filled."
  }).bind(s, "rim", {
    label: "rim glow",
    range: {
      min: 0,
      max: 4,
      step: .05
    },
    doc: "How much brighter the brush’s fill is at its rim."
  }).bind(s, "ghostFill", {
    label: "ghost fill",
    range: {
      min: 0,
      max: .6,
      step: .01
    },
    doc: "How strongly a ghost’s clearing, plot or lot is filled."
  }).bind(s, "secondary", {
    label: "lesser lines",
    range: {
      min: 0,
      max: 1,
      step: .01
    },
    doc: "How strongly tracks, joining roads and a homestead’s square show."
  }).bind(s, "badFill", {
    label: "won’t do",
    range: {
      min: 0,
      max: 1,
      step: .01
    },
    doc: "How strongly the ground where nothing would go is tinted red."
  }).bind(s, "pulse", {
    range: {
      min: 0,
      max: 1,
      step: .01
    },
    doc: "A ripple going out across the brush, and the lines breathing with it (0: none)."
  }).bind(s, "pulseRate", {
    label: "pulse rate",
    range: {
      min: .05,
      max: 2,
      step: .01
    },
    doc: "Its beats a second."
  }).bind(s, "fade", {
    range: {
      min: 1,
      max: 60,
      step: .5
    },
    doc: "How quickly the brush comes and goes (1/s)."
  }).bind(s, "moveMetres", {
    label: "again after (m)",
    range: {
      min: .5,
      max: 50,
      step: .5
    },
    doc: "What a press would add is worked out again once the pointer has moved this far."
  }).bind(s, "movePixels", {
    label: "again after (px)",
    range: {
      min: .5,
      max: 30,
      step: .5
    },
    doc: "Or this many pixels, far off."
  }).bind(s, "every", {
    label: "at most every (s)",
    range: {
      min: 0,
      max: .5,
      step: .01
    },
    doc: "And not more often than this."
  }).bind(s, "routeEvery", {
    label: "route every (s)",
    range: {
      min: 0,
      max: 1,
      step: .01
    },
    doc: "A road being drawn is routed not more often than this."
  }), a.section(e, "Brush colours").bind(s, "build", {
    doc: "Building: homesteads, hamlets, fields (CSS)."
  }).bind(s, "town", {
    doc: "A village’s and a town’s homes (CSS)."
  }).bind(s, "shop", {
    doc: "A village’s and a town’s shops and stalls (CSS)."
  }).bind(s, "work", {
    doc: "Its workshops, warehouses, granaries and mill (CSS)."
  }).bind(s, "civic", {
    doc: "Its green or market, its inn, hall, temple, meeting house and well (CSS)."
  }).bind(s, "road", {
    doc: "Roads, tracks and Connect (CSS)."
  }).bind(s, "woods", {
    doc: "Planting woods (CSS)."
  }).bind(s, "fell", {
    doc: "Felling woods, with Alt (CSS)."
  }).bind(s, "erase", {
    doc: "Erasing, and what it takes away (CSS)."
  }).bind(s, "bad", {
    label: "won’t do",
    doc: "Where a press would make nothing, and why (CSS)."
  })
}
const Dn = .17;

function qe(...a) {
  let t = 2166136261;
  for (const e of a) t = Math.imul(t ^ (e | 0), 16777619), t ^= t >>> 15, t = Math.imul(t, 739982445), t ^= t >>> 12;
  return t >>> 0
}
const nn = a => (a & 16777215) / 16777215;
class gd {
  constructor(t, e, s = fd()) {
    b(this, "group", new Ze);
    b(this, "settings");
    b(this, "scene");
    b(this, "inside");
    b(this, "look");
    b(this, "live");
    b(this, "ghosts");
    b(this, "board", null);
    b(this, "shown", 0);
    b(this, "clock", 0);
    b(this, "colours", new Map);
    b(this, "liveKey", "");
    b(this, "last", {
      x: NaN,
      z: NaN,
      mpp: 1,
      key: "",
      time: -1 / 0,
      snap: ""
    });
    b(this, "bad", !1);
    b(this, "noted");
    b(this, "routes", new Map);
    b(this, "drawn", {
      length: 0,
      time: -1 / 0,
      way: null
    });
    b(this, "townsLast", null);
    b(this, "townsTick", 0);
    b(this, "cost", 0);
    b(this, "rehearsed", null);
    b(this, "nearest", (t, e) => {
      const s = this.scene.roads.nearest(t, e);
      return {
        point: s.point,
        far: s.far
      }
    });
    this.scene = t, this.inside = e, this.settings = s, this.look = new Oc(t.sky.exposureNow), this.ghosts = new ks(this.look, {
      segments: 24e3,
      vertices: 4e4
    }), this.live = new ks(this.look, {
      segments: 600,
      vertices: 1200
    }, 8.05), this.group.add(this.ghosts.group, this.live.group), this.group.visible = !1
  }
  update(t, e) {
    const s = this.settings,
      n = this.scene;
    this.clock += t, (!s.on || Rs.includes(n.tool)) && (e = null);
    const o = e ? 1 : 0;
    this.shown += (o - this.shown) * (1 - Math.exp(-t * s.fade)), !e && this.shown < .01 && (this.shown = 0);
    const i = this.look;
    i.shown.value = this.shown * this.shown * (3 - 2 * this.shown), i.brightness.value = s.brightness, i.edgeShade.value = s.edgeShade, i.fill.value = 1, i.rim.value = s.rim, i.pulse.value = s.pulse, i.beat(t, s.pulseRate), i.setWidth(s.width, s.edge, n.stage.renderer.getPixelRatio()), this.group.visible = this.shown > 0;
    const r = n.brush;
    if (!e) {
      r && this.noted !== void 0 && r.note === this.noted && (r.note = null), this.noted = void 0;
      return
    }
    if (n.board !== this.board && (this.board = n.board, this.live.board = this.ghosts.board = n.board, this.routes.clear(), this.last.key = "", this.ghosts.begin(), this.ghosts.end()), !this.board) return;
    const l = n.stage.camera,
      d = l.position.distanceTo(e) * 2 * Math.tan(l.fov / 2 * Math.PI / 180) / Math.max(n.stage.canvas.clientHeight, 1);
    if (this.drawBrush(e.x, e.z, d), !s.ghosts) {
      this.last.key !== "none" && (this.ghosts.begin(), this.ghosts.end(), this.bad = !1, this.last.key = "none");
      return
    }
    const h = this.stateKey(),
      u = Math.hypot(e.x - this.last.x, e.z - this.last.z),
      m = Math.abs(Math.log(d / this.last.mpp)) > .25,
      g = n.tool === "village" || n.tool === "town",
      y = g ? `${lo(e.x)},${lo(e.z)}` : "";
    (h !== this.last.key || m || y !== this.last.snap || !g && !(u <= Math.max(s.moveMetres, s.movePixels * d))) && this.clock - this.last.time >= s.every && (this.last = {
      x: e.x,
      z: e.z,
      mpp: d,
      key: h,
      time: this.clock,
      snap: y
    }, this.work(e.x, e.z, d))
  }
  stateKey() {
    var l, c, d, h, u;
    const t = this.scene,
      e = this.settings,
      s = t.brush,
      n = [0, 0, 0];
    for (const m of ((l = t.steads) == null ? void 0 : l.steads.values()) ?? []) n[m.going ? 2 : m.plan ? 1 : 0]++;
    const o = [0, 0];
    for (const m of ((c = t.roads) == null ? void 0 : c.roads.values()) ?? []) o[m.going ? 1 : 0]++;
    ((d = t.towns) == null ? void 0 : d.last) !== this.townsLast && (this.townsLast = ((h = t.towns) == null ? void 0 : h.last) ?? null, this.townsTick++);
    const i = this.inside.connectFrom(),
      r = this.inside.drawing();
    return [t.tool, t.reach(), s == null ? void 0 : s.radius, s == null ? void 0 : s.spacing, s == null ? void 0 : s.frontage, s && JSON.stringify(s.style), t.altHeld, n, o, this.townsTick, (u = t.board) == null ? void 0 : u.land.version, [...this.inside.groups()].length, i == null ? void 0 : i.id, r == null ? void 0 : r.length, this.inside.pressing(), e.build, e.town, e.shop, e.work, e.civic, e.road, e.erase, e.bad, e.ghostFill, e.secondary, e.badFill, JSON.stringify(t.settings), JSON.stringify(xe)].join("|")
  }
  colour(t) {
    let e = this.colours.get(t);
    if (!e) {
      const s = new Jt;
      s.set(t), e = {
        raw: s,
        shown: aa(s, new Jt)
      }, this.colours.size > 64 && this.colours.clear(), this.colours.set(t, e)
    }
    return e
  }
  tone(t, e = 1) {
    const s = this.colour(t).shown;
    return {
      r: s.r,
      g: s.g,
      b: s.b,
      a: e
    }
  }
  wash(t, e) {
    const {
      raw: s,
      shown: n
    } = this.colour(t), o = Math.min(1, Math.max(0, e));
    return {
      r: s.r + (n.r - s.r) * o,
      g: s.g + (n.g - s.g) * o,
      b: s.b + (n.b - s.b) * o,
      a: e
    }
  }
  toolColour(t = this.scene.tool) {
    const e = this.settings;
    switch (t) {
      case "village":
      case "town":
        return e.town;
      case "road":
      case "connect":
        return e.road;
      case "woods":
        return this.scene.altHeld ? e.fell : e.woods;
      case "erase":
        return e.erase;
      default:
        return e.build
    }
  }
  dash(t) {
    return [Math.max(4, 7 * t), Math.max(3, 5 * t)]
  }
  drawBrush(t, e, s) {
    var h;
    const n = this.scene,
      o = this.settings,
      i = n.tool,
      r = this.inside.drawing(),
      l = [i, t.toFixed(2), e.toFixed(2), s.toFixed(3), n.reach(), this.bad, n.altHeld, r == null ? void 0 : r.length, (h = r == null ? void 0 : r[0]) == null ? void 0 : h.join(), this.toolColour(), o.bad, o.fill].join("|");
    if (l === this.liveKey) return;
    this.liveKey = l;
    const c = this.live;
    c.begin();
    const d = this.bad ? o.bad : this.toolColour();
    if (i === "road" || i === "connect") {
      if (i === "road" && (r != null && r.length)) {
        const [g, y] = this.snap(r[0][0], r[0][1]);
        this.marker(c, g, y, s, d, g !== r[0][0])
      }
      const [u, m] = i === "road" ? this.snap(t, e) : [t, e];
      this.marker(c, u, m, s, d, u !== t)
    } else {
      const u = n.reach(i);
      c.disc(t, e, u, this.wash(d, o.fill), {
        rim: !0,
        rings: 6,
        segments: 96
      }), c.circle(t, e, u, this.tone(d, 1), {
        segments: 128
      }), c.cross(t, e, Math.min(u * .12, 5 * s), this.tone(d, .8))
    }
    c.end()
  }
  marker(t, e, s, n, o, i) {
    const r = Math.max(3, 8 * n);
    t.circle(e, s, r, this.tone(o, 1), {
      segments: 32
    }), t.disc(e, s, Math.max(1.2, 2.4 * n), this.wash(o, .9), {
      rings: 1,
      segments: 12
    }), i && t.circle(e, s, r * 1.7, this.tone(o, this.settings.secondary), {
      segments: 40,
      dash: [r * .5, r * .35]
    })
  }
  snap(t, e) {
    var n;
    const s = (n = this.scene.roads) == null ? void 0 : n.nearest(t, e);
    return s != null && s.point && s.far < xi.reach ? [s.point[0], s.point[1]] : [t, e]
  }
  work(t, e, s) {
    const n = this.scene,
      o = this.ghosts;
    o.begin(), this.bad = !1;
    let i;
    if (n.board && n.steads && n.roads && n.towns && n.judge && n.brush) switch (n.tool) {
      case "homestead":
        i = this.homesteads(t, e, s);
        break;
      case "hamlet":
        i = this.hamlet(t, e, s);
        break;
      case "fields":
        i = this.fields(t, e, s);
        break;
      case "village":
      case "town":
        i = this.settlement(t, e, s, n.tool);
        break;
      case "road":
        this.road(s);
        break;
      case "connect":
        this.connect(t, e, s);
        break;
      case "erase":
        this.erase(t, e, s);
        break
    }
    o.end();
    const r = n.brush;
    r && i !== void 0 && !this.inside.pressing() && (r.note = i, this.noted = i)
  }
  homesteads(t, e, s) {
    const n = this.scene,
      o = this.settings,
      i = n.brush,
      r = n.steads,
      l = n.roads,
      c = n.judge,
      d = n.board,
      h = i.note,
      u = i.homesteads(t, e, c, r, l, (S, M) => this.inside.builtNear(S, M, 60)),
      m = i.note;
    i.note = h;
    const g = i.radius,
      y = r.near(t, e, g + i.spacing + 10),
      w = n.towns,
      p = {
        face: 0,
        i: 0,
        j: 0
      };
    if (this.badGround(t, e, g, (S, M) => {
        for (const z of y)
          if (Math.hypot(z.x - S, z.z - M) < i.spacing) return !0;
        return w.densityAt(S, M) > .4 ? !0 : (d.cellAt(S, M, p), !c.judgeCell(p.face, p.i, p.j))
      }), !u.length) return this.bad = !0, m;
    const k = o.build,
      x = this.dash(s),
      T = [];
    for (const S of u) {
      const M = l.nearest(S.x, S.z),
        z = M.point && M.far < i.frontage ? Math.atan2(M.point[1] - S.z, M.point[0] - S.x) : nn(qe(S.seed, 3)) * Math.PI * 2;
      this.stead(S.x, S.z, Ps, S.seed, z, k), M.point && M.far <= n.settings.trackReach && M.far >= 8 && this.ghosts.path([
        [S.x, S.z],
        [M.point[0], M.point[1]]
      ], this.tone(o.road, o.secondary), {
        dash: x,
        step: 10
      }), this.joinFrom(S.x, S.z, T, void 0, x), T.push({
        x: S.x,
        z: S.z
      })
    }
    return m
  }
  stead(t, e, s, n, o, i) {
    const r = this.ghosts,
      l = this.settings,
      c = s * Dn;
    r.disc(t, e, c, this.wash(i, l.ghostFill), {
      rings: 2,
      segments: 36
    }), r.circle(t, e, c, this.tone(i, .95), {
      segments: 48
    }), this.corners(t, e, s, this.tone(i, l.secondary * .5)), r.house(t, e, 9, 7, o, this.tone(i, 1), 3, 2.6);
    const d = o + 1.9 + nn(qe(n, 5)) * .8;
    r.house(t + Math.cos(d) * 15, e + Math.sin(d) * 15, 4.5, 3.6, o + Math.PI / 2, this.tone(i, .85), 2.3, 1.5)
  }
  corners(t, e, s, n) {
    const o = s / 2,
      i = s * .12;
    for (const r of [-1, 1])
      for (const l of [-1, 1]) {
        const c = t + r * o,
          d = e + l * o;
        this.ghosts.path([
          [c - r * i, d],
          [c, d],
          [c, d - l * i]
        ], n, {
          step: 12
        })
      }
  }
  joinFrom(t, e, s, n, o, i) {
    const r = this.scene;
    if (!r.settings.autoJoin) return;
    const l = (y, w) => ({
      id: 0,
      kind: "homestead",
      x: y,
      z: w,
      steads: [],
      joined: new Set
    });
    let c = null,
      d = r.settings.joinReach;
    for (const y of this.inside.groups()) {
      if (y.id === i || n != null && n.has(y.id)) continue;
      const w = Math.hypot(y.x - t, y.z - e);
      w < d && w > 120 && (d = w, c = y)
    }
    for (const y of s) {
      const w = Math.hypot(y.x - t, y.z - e);
      w < d && w > 120 && (d = w, c = l(y.x, y.z))
    }
    if (!c) return;
    const h = {
        nearest: this.nearest,
        settings: r.settings
      },
      u = l(t, e),
      m = Ys(h, u, c),
      g = Ys(h, c, u);
    pc(r.roads.lines(), m, g) || this.ghosts.path([m, g], this.tone(this.settings.road, this.settings.secondary), {
      dash: o,
      step: 20
    })
  }
  end(t, e) {
    const s = this.scene.roads.nearest(t, e);
    return s.point && s.far < 160 ? s.point : [t, e]
  }
  hamlet(t, e, s) {
    const n = this.scene,
      o = this.settings,
      i = this.hamletHomes(t, e),
      r = this.dash(s);
    if (i.length < 2) {
      this.bad = !0;
      for (const [h, u] of i) this.ghosts.circle(h, u, 150 * Dn, this.tone(o.bad, .9));
      return "No room for a hamlet here"
    }
    const l = qe(n.board.land.planet.spec.seed, Math.round(t), Math.round(e), 5),
      [c, d] = i[0];
    return i.forEach(([h, u], m) => {
      const g = m === 0 ? nn(qe(l, 9)) * Math.PI * 2 : Math.atan2(d - u, c - h);
      this.stead(h, u, 150, qe(l, m), g, o.build), m > 0 && this.ghosts.path([
        [c, d],
        [h, u]
      ], this.tone(o.road, o.secondary), {
        dash: r,
        step: 10
      })
    }), this.joinFrom(t, e, [], void 0, r), null
  }
  hamletHomes(t, e) {
    const s = this.scene,
      n = s.board,
      o = s.judge,
      i = qe(n.land.planet.spec.seed, Math.round(t), Math.round(e), 5),
      {
        hamletFewest: r,
        hamletMost: l,
        hamletApart: c
      } = s.settings,
      d = r + i % (l - r + 1),
      h = [],
      u = c;
    for (let m = 0; m < 40 && h.length < d; m++) {
      const g = i % 628 / 100 + m * 2.39996,
        y = m === 0 ? 0 : u * (.8 + m % 3 * .35),
        w = t + Math.cos(g) * y,
        p = e + Math.sin(g) * y;
      if (h.some(([x, T]) => Math.hypot(x - w, T - p) < u * .93) || this.inside.builtNear(w, p, 60)) continue;
      const k = n.cellAt(w, p);
      o.judgeCell(k.face, k.i, k.j) && h.push([w, p])
    }
    return h
  }
  fields(t, e, s) {
    const n = this.scene,
      o = this.settings,
      i = this.ghosts,
      r = n.farmland(t, e);
    this.bad = !r.plots.length;
    const l = o.build;
    for (const d of r.plots) this.plot(d, l, o.ghostFill * .8);
    const c = r.hut;
    return c && (i.polygon(c.yard, this.wash(l, o.ghostFill * .5)), i.house(c.x, c.z, 5, 4, c.angle, this.tone(l, 1), 2.4, 1.6)), r.plots.length && !r.from && this.joinFrom((c == null ? void 0 : c.x) ?? t, (c == null ? void 0 : c.z) ?? e, [], void 0, this.dash(s)), r.note
  }
  plot(t, e, s) {
    const n = this.ghosts,
      o = this.settings;
    n.polygon(t.outline, this.wash(e, s)), n.path(t.outline, this.tone(e, .75), {
      closed: !0,
      step: 16
    });
    const [i, r, l, c] = t.outline, d = Math.abs(Math.sin(t.rows - Math.atan2(r[1] - i[1], r[0] - i[0]))) < .5, h = (u, m, g) => [u[0] + (m[0] - u[0]) * g, u[1] + (m[1] - u[1]) * g];
    for (const u of [.25, .5, .75]) n.path(d ? [h(i, c, u), h(r, l, u)] : [h(i, r, u), h(c, l, u)], this.tone(e, o.secondary * .5), {
      step: 16
    })
  }
  settlement(t, e, s, n) {
    var j;
    const o = this.scene,
      i = this.settings,
      r = o.towns,
      l = o.steads,
      c = [];
    for (const $ of l.steads.values()) $.going || c.push(l.house($));
    const d = performance.now(),
      h = new gc({
        patch: o.board,
        roads: o.roads,
        towns: r,
        settings: o.settings,
        groups: this.inside.groups(),
        houses: c
      }),
      u = Mi(h, n, t, e, !0);
    this.cost = performance.now() - d;
    const m = this.ghosts,
      g = this.dash(s),
      y = i.bad;
    if (u.why) return this.bad = !0, u.through && m.path3(u.through.points, u.through.heights, this.tone(y, .6)), u.plan && m.circle(u.plan.at[0], u.plan.at[1], 12, this.tone(y, .9), {
      dash: g
    }), u.why;
    const w = r.last,
      p = new Set(w == null ? void 0 : w.lots.map($ => $.key)),
      k = new Set(w == null ? void 0 : w.squares.map($ => $.key)),
      x = h.last,
      T = ((j = u.plan) == null ? void 0 : j.key) ?? "\0";
    for (const $ of h.made())
      if ($.kind === "road" && $.way) {
        const E = $.way !== u.through;
        m.path3($.way.points, $.way.heights, this.tone(i.road, E ? i.secondary : .95))
      } else $.name.startsWith(T) ? m.path($.points, this.tone(i.road, .95), {
        step: 12
      }) : m.path($.points, this.tone(i.road, i.secondary), {
        dash: g,
        step: 10
      });
    this.rehearsed = {
      at: u.at,
      lots: ((x == null ? void 0 : x.lots) ?? []).filter($ => !p.has($.key)).map($ => $.key),
      squares: ((x == null ? void 0 : x.squares) ?? []).filter($ => !k.has($.key)).map($ => $.key),
      roads: h.made().map($ => $.name),
      farms: h.farms.map($ => $.at)
    };
    for (const $ of h.farms) this.farmland($.at[0], $.at[1], $.metres, i.build);
    let S = 0;
    for (const $ of (x == null ? void 0 : x.squares) ?? []) k.has($.key) || (S++, this.square($, s));
    for (const $ of (x == null ? void 0 : x.lots) ?? []) p.has($.key) || (S++, this.lot($, s));
    const M = this.unbuilt(h, u, s);
    if (S) return null;
    this.bad = !0;
    const z = [...M.entries()].sort(($, E) => E[1] - $[1])[0];
    return z ? `No room for lots: ${z[0]}` : "Built up as far as it goes here"
  }
  lot(t, e) {
    const s = this.ghosts,
      n = this.settings,
      o = this.useColour(t.use);
    t.frontage / e > 8 && s.path(ks.corners(t.plot[0], t.plot[1], t.frontage - .6, t.depth, t.angle), this.tone(o, n.secondary * .35), {
      closed: !0,
      step: 10
    }), Pn(t).forEach((r, l) => {
      s.polygon(ks.corners(r.at[0], r.at[1], r.width, r.depth, r.angle), this.wash(o, n.ghostFill * (l ? 1 : 1.5))), s.house(r.at[0], r.at[1], r.width, r.depth, r.angle, this.tone(o, l ? .75 : 1), r.wall, r.roof.rise)
    });
    const i = t.garden;
    if (i && i.width / e > 4) {
      const r = Math.cos(i.angle),
        l = Math.sin(i.angle);
      for (let c = -1; c <= 1; c++) {
        const d = c * i.width / 3,
          h = i.depth / 2 - .6;
        s.path([
          [i.at[0] - h * r - d * l, i.at[1] - h * l + d * r],
          [i.at[0] + h * r - d * l, i.at[1] + h * l + d * r]
        ], this.tone(n.woods, n.secondary * .8), {
          step: 6
        })
      }
    }
    for (const r of t.trees) s.circle(r.at[0], r.at[1], r.crown, this.tone(n.woods, n.secondary), {
      segments: 10
    })
  }
  square(t, e) {
    const s = this.ghosts,
      n = this.settings,
      o = t.kind === "junction" ? n.town : n.civic;
    s.circle(t.at[0], t.at[1], t.radius, this.tone(o, .85), {
      dash: this.dash(e)
    });
    for (const i of t.stalls) s.house(i.at[0], i.at[1], i.width, i.depth, i.angle, this.tone(n.shop, .95), i.wall, i.roof.rise);
    for (const i of t.marks) {
      if (i.plan === "round" && i.roof.form === "none") {
        s.circle(i.at[0], i.at[1], i.width / 2 + .3, this.tone(o, 1), {
          segments: 14
        });
        continue
      }
      s.polygon(ks.corners(i.at[0], i.at[1], i.width, i.depth, i.angle), this.wash(o, n.ghostFill * 1.5)), s.house(i.at[0], i.at[1], i.width, i.depth, i.angle, this.tone(o, 1), i.wall, i.roof.rise)
    }
    for (const i of t.trees) s.circle(i.at[0], i.at[1], i.crown, this.tone(n.woods, .8), {
      segments: 20
    })
  }
  farmland(t, e, s, n) {
    const o = this.ghosts,
      i = this.settings,
      r = s / 2;
    o.path([
      [t - r, e - r],
      [t + r, e - r],
      [t + r, e + r],
      [t - r, e + r]
    ], this.tone(n, .85), {
      closed: !0,
      step: 16
    });
    const l = 6,
      c = 3,
      d = 2,
      h = (s - l * (c + 1)) / c,
      u = (s - l * (d + 1)) / d;
    for (let m = 0; m < c; m++)
      for (let g = 0; g < d; g++) {
        const y = t - r + l + m * (h + l),
          w = e - r + l + g * (u + l),
          p = [
            [y, w],
            [y + h, w],
            [y + h, w + u],
            [y, w + u]
          ];
        o.polygon(p, this.wash(n, i.ghostFill * .6));
        for (let k = 1; k < 4; k++) {
          const x = y + h * k / 4;
          o.path([
            [x, w + 3],
            [x, w + u - 3]
          ], this.tone(n, i.secondary * .45), {
            step: 16
          })
        }
      }
  }
  useColour(t) {
    const e = this.settings;
    switch (t) {
      case "shop":
        return e.shop;
      case "inn":
      case "civic":
        return e.civic;
      case "work":
      case "store":
      case "mill":
        return e.work;
      default:
        return e.town
    }
  }
  unbuilt(t, e, s) {
    const n = this.scene,
      o = this.settings,
      i = n.towns,
      r = n.board,
      l = i.settings,
      c = r.land.planet.spec.seed,
      d = Math.max(2, 2.4 * s),
      h = l.front / s > 7,
      u = new Map,
      m = n.steads,
      g = e.reach;
    for (const y of t.streets()) {
      if (!y.points.some(([p, k]) => Math.hypot(p - e.at[0], k - e.at[1]) < g + 20)) continue;
      const w = y.name ? wc(y.name) : y.id;
      bc(y.points, l.front).forEach(({
        at: p,
        dir: k
      }, x) => {
        const T = x + (y.first ?? 0);
        if (!(Math.hypot(p[0] - e.at[0], p[1] - e.at[1]) > g))
          for (const S of [-1, 1]) {
            const M = l.thresholdLow + nn(qe(c, w, T, S)) * l.thresholdSpread;
            if (yc(t.density, r.size, p[0], p[1]) < M || i.densityAt(p[0], p[1]) >= M) continue;
            const j = y.half + l.setback + 4.5,
              $ = p[0] - k[1] * S * j,
              E = p[1] + k[0] * S * j;
            if (t.free($, E)) continue;
            h && this.ghosts.cross($, E, d, this.tone(o.bad, .75));
            const C = this.lotWhy($, E, m);
            u.set(C, (u.get(C) ?? 0) + 1)
          }
      })
    }
    return u
  }
  lotWhy(t, e, s) {
    const n = this.scene.board;
    if (t < 20 || e < 20 || t > n.size - 20 || e > n.size - 20) return "the board’s edge";
    for (const r of s.steads.values()) {
      if (r.going) continue;
      const l = (r.metres ?? Ps) * .42;
      if (Math.hypot(r.x - t, r.z - e) < l) return "a homestead’s land"
    }
    const o = 6;
    return Math.hypot(n.landHeightAt(t + o, e) - n.landHeightAt(t - o, e), n.landHeightAt(t, e + o) - n.landHeightAt(t, e - o)) / (2 * o) > .25 ? "too steep" : "wet ground or rock"
  }
  remember(t, e) {
    if (this.routes.size > 48) {
      const s = this.routes.keys().next().value;
      s !== void 0 && this.routes.delete(s)
    }
    this.routes.set(t, e)
  }
  plan(t, e) {
    const s = this.scene.roads,
      n = s.ways(t, e);
    return !n.length && !s.way(t, e) ? null : {
      points: n.flatMap(o => o.points),
      heights: n.flatMap(o => o.heights),
      pieces: n.map(o => ({
        points: o.points,
        heights: o.heights
      }))
    }
  }
  drawWay(t, e) {
    for (const s of t.pieces ?? [t]) this.ghosts.path3(s.points, s.heights, e)
  }
  road(t) {
    const e = this.settings,
      s = this.inside.drawing();
    if (!s || s.length < 2) {
      this.drawn = {
        length: 0,
        time: -1 / 0,
        way: null
      };
      return
    }
    const n = this.ghosts,
      o = this.dash(t);
    s.length !== this.drawn.length && this.clock - this.drawn.time >= e.routeEvery ? this.drawn = {
      length: s.length,
      time: this.clock,
      way: this.plan(s, "road")
    } : s.length !== this.drawn.length && (this.last.key = "");
    const i = this.drawn.way;
    n.path(s, this.tone(i ? e.road : e.bad, e.secondary * .7), {
      dash: o,
      step: 10
    }), i ? this.drawWay(i, this.tone(e.road, 1)) : this.bad = !0
  }
  connect(t, e, s) {
    const n = this.settings,
      o = this.inside.connectFrom();
    let i = null,
      r = 260;
    for (const h of this.inside.groups()) {
      const u = Math.hypot(h.x - t, h.z - e);
      u < r && (r = u, i = h)
    }
    const l = this.dash(s);
    if (o && this.highlight(o, n.road, l), i && i.id !== (o == null ? void 0 : o.id) && this.highlight(i, n.build, l), !o) return;
    const c = {
      nearest: this.nearest,
      settings: this.scene.settings
    };
    let d = this.end(o.x, o.z);
    if (i && i.id !== o.id) {
      d = Ys(c, o, i);
      const h = Ys(c, i, o),
        u = `c${o.id}-${i.id}`;
      let m = this.routes.get(u);
      if (m === void 0 && (m = this.plan([d, h], "road"), this.remember(u, m)), m) {
        this.drawWay(m, this.tone(n.road, 1));
        return
      }
      this.bad = !0
    }
    this.ghosts.path([d, [t, e]], this.tone(this.bad ? n.bad : n.road, n.secondary), {
      dash: l,
      step: 20
    })
  }
  highlight(t, e, s) {
    var l, c, d;
    const n = this.scene,
      o = this.settings,
      i = this.ghosts;
    if (t.kind === "village" || t.kind === "town") {
      const h = t.reach ?? (t.kind === "town" ? n.settings.townReach : n.settings.villageReach);
      i.circle(t.x, t.z, h, this.tone(e, .9), {
        dash: s
      });
      for (const u of ((c = (l = n.towns) == null ? void 0 : l.last) == null ? void 0 : c.lots) ?? [])
        if (!(Math.hypot(u.at[0] - t.x, u.at[1] - t.z) > h))
          for (const m of Pn(u)) i.house(m.at[0], m.at[1], m.width, m.depth, m.angle, this.tone(e, .8), m.wall, m.roof.rise);
      return
    }
    let r = 0;
    for (const h of t.steads) {
      const u = (d = n.steads) == null ? void 0 : d.steads.get(h);
      !u || u.going || (this.standing(u, e, !0), r = Math.max(r, Math.hypot(u.x - t.x, u.z - t.z)))
    }
    t.steads.length > 1 && i.circle(t.x, t.z, r + 60, this.tone(e, o.secondary), {
      dash: s
    })
  }
  standing(t, e, s) {
    const n = this.ghosts,
      o = this.settings,
      i = t.metres ?? Ps,
      r = t.plan;
    if (t.plots) {
      for (const d of t.plots) this.plot(d, e, o.ghostFill * .6);
      return
    }
    if (!r) {
      n.circle(t.x, t.z, i * Dn, this.tone(e, .9));
      return
    }
    const l = (d, h) => [t.x + d - i / 2, t.z + h - i / 2],
      c = r.clearing.outline.map(([d, h]) => l(d, h));
    if (n.polygon(c, this.wash(e, o.ghostFill)), n.path(c, this.tone(e, .95), {
        closed: !0,
        step: 12
      }), !!s)
      for (const d of r.buildings) {
        const [h, u] = l(d.at[0], d.at[1]);
        n.house(h, u, d.width, d.depth, d.angle, this.tone(e, .85), d.wall, d.roof.rise)
      }
  }
  erase(t, e, s) {
    const n = this.scene,
      o = this.settings,
      i = this.ghosts,
      r = n.reach("erase"),
      l = o.erase;
    for (const m of n.steads.near(t, e, r)) m.plots || this.standing(m, l, !0);
    for (const m of kc(n.steads, t, e, r)) this.plot(m, l, o.ghostFill * .6);
    for (const m of n.roads.near(t, e, r)) i.path3(m.points, m.heights, this.tone(l, .95));
    const c = n.towns,
      d = c.last;
    if (!d) return;
    const h = c.settings,
      u = (m, g) => {
        const y = Math.hypot(m - t, g - e) / r;
        return y >= 1 ? 1 / 0 : c.densityAt(m, g) * y * y
      };
    for (const m of d.lots) {
      const g = u(m.front[0], m.front[1]);
      if (!(g === 1 / 0 || g >= m.threshold))
        for (const y of Pn(m)) i.house(y.at[0], y.at[1], y.width, y.depth, y.angle, this.tone(l, .9), y.wall, y.roof.rise)
    }
    for (const m of d.squares) u(m.at[0], m.at[1]) >= h.squareFrom || i.circle(m.at[0], m.at[1], m.radius, this.tone(l, .85), {
      dash: this.dash(s)
    })
  }
  badGround(t, e, s, n) {
    const o = this.settings;
    if (o.badFill <= 0) return;
    const i = Math.min(40, Math.max(8, 2 ** Math.round(Math.log2(s / 10)))),
      r = Math.floor((t - s) / i) * i,
      l = Math.floor((e - s) / i) * i,
      c = Math.ceil((t + s - r) / i),
      d = Math.ceil((e + s - l) / i),
      h = new Float32Array((c + 1) * (d + 1));
    let u = !1;
    for (let m = 0; m <= d; m++)
      for (let g = 0; g <= c; g++) {
        const y = r + g * i,
          w = l + m * i,
          p = Math.hypot(y - t, w - e);
        if (p > s || !n(y, w)) continue;
        const k = Math.min(1, (s - p) / i);
        h[m * (c + 1) + g] = o.badFill * k, u = !0
      }
    u && this.ghosts.grid(r, l, i, c, d, h, this.wash(o.bad, o.badFill), !0)
  }
  dispose() {
    this.ghosts.dispose(), this.live.dispose(), this.look.dispose()
  }
}
const Co = {
  homestead: [900, 1800],
  hamlet: [1400, 2600],
  village: [2400, 4200],
  town: [4e3, 7e3]
};
class wd {
  constructor(t) {
    b(this, "shown", !0);
    b(this, "reach", 1);
    b(this, "root");
    b(this, "items", new Map);
    b(this, "canvas");
    b(this, "v", new pt);
    var e;
    this.canvas = t.canvas, this.root = document.createElement("div"), this.root.className = "pm-labels", (e = t.canvas.parentElement) == null || e.appendChild(this.root)
  }
  update(t, e) {
    const s = new Set,
      n = this.canvas.clientWidth,
      o = this.canvas.clientHeight;
    for (const i of t) {
      s.add(i.id);
      let r = this.items.get(i.id);
      r || (r = document.createElement("div"), r.className = `pm-label pm-label--${i.kind}`, this.root.appendChild(r), this.items.set(i.id, r)), r.textContent !== i.name && (r.textContent = i.name);
      const l = this.v.set(i.x, i.y + 30, i.z),
        c = l.distanceTo(e.position);
      l.project(e);
      const [d, h] = Co[i.kind] ?? Co.homestead, u = this.shown && l.z < 1 ? 1 - bd(d * this.reach, h * this.reach, c) : 0;
      r.style.opacity = u.toFixed(3), r.style.transform = `translate(${(l.x+1)/2*n}px, ${(1-l.y)/2*o}px) translate(-50%, -100%)`
    }
    for (const [i, r] of this.items) s.has(i) || (r.remove(), this.items.delete(i))
  }
  dispose() {
    this.root.remove()
  }
}

function bd(a, t, e) {
  const s = Math.min(1, Math.max(0, (e - a) / (t - a)));
  return s * s * (3 - 2 * s)
}
const ft = a => ut(vl(bt(a, D(127.1, 311.7))).mul(43758.5453)),
  es = a => tt(re(D(yl(a), kl(a))), 1e-6);

function me(a, t, e, s, n = 0) {
  const o = tt(bi(t.mul(e).div(s)).add(n), 0),
    i = dt(o),
    r = ns(v(2), i).mul(s),
    l = a.div(r),
    c = dt(l.add(.5)),
    d = st(l.sub(c)).mul(r).div(t),
    h = ut(c.mul(.5)).mul(2),
    u = v(1).sub(h.mul(U(.1, .9, ut(o))));
  return {
    near: d,
    idx: c,
    keep: u,
    gap: r
  }
}

function fe(a, t, e, s, n = 3, o = 0) {
  const i = ie(rt(Q(t.div(a.gap.mul(n)), a.idx.mul(1.37).add(o))).mul(.9).add(.5), 0, 1),
    r = v(1).sub(v(e).mul(a.keep)),
    l = U(r, r.add(.14), i),
    c = v(s).mul(.5).mul(l);
  return v(1).sub(U(c.sub(.35), c.add(.65), a.near)).mul(U(0, .25, l))
}
const le = (a, t) => {
    const e = v(t).mul(.5);
    return v(1).sub(U(e.sub(.35), e.add(.65), a))
  },
  Ro = Math.PI * 2;

function yd(a) {
  const {
    ray: t,
    bearing: e,
    rising: s,
    flat: n,
    pxR: o,
    P: i,
    L: r,
    Q: l,
    PLATE: c
  } = a, d = p => bt(p, Q(.2126, .7152, .0722)), h = (p, k, x) => rt(Q(n.x.mul(p), s.mul(p * k).add(x), n.y.mul(p))), u = v(c.sky).toVar(), m = nt(nt(i.horizon, i.sky, U(-.005, .045, s)), i.skyTop, U(.05, .17, s)).toVar(), g = v(0).toVar(), y = v(0).toVar(), w = U(.07, .02, d(i.skyTop));
  return _t(a.on, () => {
    {
      const k = o.mul(5.5),
        x = dt(s.div(k)),
        T = st(ut(s.div(k)).sub(.5)).mul(5.5),
        S = rt(Q(n.x.mul(34), x.mul(.83), n.y.mul(34))),
        M = nt(v(-.12), v(.55), U(0, .085, s)),
        z = U(M, M.add(.12), S),
        j = le(T, z.mul(1.1)).mul(U(0, .2, z)).mul(ct(.002, s)),
        $ = o.mul(7),
        E = D(e, s).div($),
        C = dt(E),
        J = ut(E),
        ot = D(ft(C.add(3.3)), ft(C.add(9.1))).mul(.6).add(.2),
        ht = U(.05, .19, s).mul(.5).mul(v(1).sub(w)),
        B = ct(ft(C), ht).mul(U(.2, .11, re(J.sub(ot))));
      y.assign(tt(j.mul(.75), B.mul(.7)).mul(r.air))
    }
    _t(w.greaterThan(.01), () => {
      const k = D(e, s).mul(170),
        x = dt(k),
        T = ut(k).sub(.5),
        S = ft(x),
        M = ct(.982, S).mul(U(.16, .06, re(T))),
        z = D(e, s).mul(46),
        j = dt(z),
        $ = ut(z).sub(.5),
        E = ct(.9, ft(j.add(7.7))),
        C = U(.035, 0, st($.x).mul(st($.y)).mul(18)).mul(U(.42, .05, re($))).mul(E),
        J = tt(M, C).mul(U(.01, .06, s)).mul(w);
      m.assign(nt(m, i.moon, J)), y.assign(y.mul(v(1).sub(J)))
    });
    {
      const k = D(e.mul(64), s.mul(64).sub(1.3)),
        x = dt(k),
        T = ut(k).sub(.5),
        S = U(.1, .5, h(3.1, 4, 5.7)),
        M = ct(v(.99).sub(S.mul(.13)), ft(x.add(5.1))).mul(ct(.02, s)).mul(r.birds),
        z = T.sub(D(ft(x.add(1.7)), ft(x.add(2.9))).sub(.5).mul(.5)),
        j = st(z.x),
        $ = st(z.y.add(j.mul(.55)).sub(j.mul(j).mul(1.6)).add(.02)),
        E = U(.035, .012, $).mul(ct(j, .16)).mul(M);
      g.assign(tt(g, E.mul(.9)))
    }
    const p = (k, x, T, S) => {
      const M = Q(k.sin().mul(x.cos()), x.sin(), k.cos().mul(x.cos())),
        z = Ht(un(Q(0, 1, 0), M)),
        j = un(M, z),
        $ = bt(t, z).div(T),
        E = bt(t, j).div(T),
        C = bt(t, M).greaterThan(0),
        J = $.mul($).add(E.mul(E)),
        ot = J.lessThan(1).and(C),
        ht = v(1).sub(Dt(J, 1)).sqrt(),
        B = bt(Q($, E, ht), Ht(Q(-.55, .35, .6))),
        X = o.div(T),
        _ = Math.cos(.32),
        P = Math.sin(.32),
        R = $.mul(_).add(E.mul(P)),
        q = E.mul(_).sub($.mul(P));
      if (_t(ot, () => {
          u.assign(c.moon);
          const W = U(.02, -.06, B);
          let G;
          if (S) {
            const Y = q.sub(ht.mul(.27)).div(.96),
              lt = Y.mul(4.2).add(rt(Q(R.mul(1.3), Y.mul(2), 3.7)).mul(.25)),
              K = U(-.05, .05, rt(Q(dt(lt).mul(1.71), .3, 7.1))),
              kt = le(st(ut(lt).sub(.5)).sub(.5).abs().div(4.2).div(X), 1);
            G = nt(nt(i.moon, i.moonShade, K.mul(.4)), i.moonShade, W), g.assign(tt(g, kt.mul(.3).mul(v(1).sub(W))))
          } else {
            const Y = U(.35, .45, rt(Q($.mul(3.1), E.mul(3.1), T.mul(97))));
            G = nt(nt(i.moon, i.moonShade, Y.mul(.45)), i.moonShade, W)
          }
          m.assign(G);
          const et = $.mul(.8).add(E.mul(.6)).div(X.mul(4.5)),
            F = le(st(ut(et).sub(.5)).mul(4.5), 1).mul(U(.2, -.12, B));
          g.assign(tt(g, F.mul(.55))), y.assign(0)
        }), S) {
        const W = D(R, q.mul(3.6)).length(),
          G = W.greaterThan(1.32).and(W.lessThan(2.2)).and(C).and(ot.not().or(q.lessThan(0)));
        _t(G, () => {
          const et = st(W.sub(1.58)),
            F = st(W.sub(1.9)),
            Y = Dt(et, F.add(.025)).lessThan(.035);
          _t(Y.not(), () => {
            u.assign(c.ring);
            const lt = R.mul(-.75).add(q.mul(.2)).greaterThan(.2).and(st(q.mul(3.6).add(R.mul(.5))).lessThan(.95)).and(q.greaterThan(0));
            m.assign(nt(nt(i.moon, i.moonShade, U(1.4, 2.2, W).mul(.75)), i.moonShade, H(lt, v(.85), v(0)))), y.assign(0)
          })
        })
      }
    };
    p(l.moonBearing, l.moonHigh, r.moonSize, !0), p(l.moonBearing.add(r.moonSize.mul(4.2)), l.moonHigh.add(r.moonSize.mul(1.6)), r.moonSize.mul(r.moonSmall), !1);
    {
      const k = r.cloudTall.mul(.3),
        x = dt(v(Ro).div(k.mul(.95)).add(.5)),
        T = v(Ro).div(x),
        S = e.add(Math.PI).div(T),
        M = dt(S),
        z = r.cloudBase,
        j = a.sunBear.sub(e).sin().sign(),
        $ = s.sub(z),
        E = v(9).toVar(),
        C = v(9).toVar(),
        J = v(0).toVar(),
        ot = [];
      for (let B = -2; B <= 2; B++) {
        const X = M.add(B).mod(x),
          _ = X.add(.5).mul(T).sub(Math.PI),
          P = rt(Q(_.sin().mul(2.6), 3.1, _.cos().mul(2.6))).add(rt(Q(_.sin().mul(7.3), 8.4, _.cos().mul(7.3))).mul(.45)).add(r.clouds.sub(.5).mul(1.3)),
          R = U(.02, .4, P).toVar(),
          q = ft(D(X, 1.3)),
          W = ft(D(X, 4.7)),
          G = ft(D(X, 8.2)),
          et = k.mul(q.mul(.5).add(.6)).mul(R.mul(.55).add(.45)),
          F = v(B).add(.5).add(W.sub(.5).mul(.5)).sub(ut(S));
        [
          [et, F.mul(T), et.mul(.42), v(0)],
          [et.mul(.8), F.mul(T).add(G.sub(.5).mul(et).mul(.9)), et.mul(1.2), v(.34)],
          [et.mul(.62), F.mul(T).add(q.sub(.5).mul(et).mul(.9)), et.mul(2), v(.66)]
        ].forEach(([lt, K, kt, vt], jt) => {
          const Tt = U(vt, vt.add(.12), R),
            Ct = tt(lt.mul(Tt), 1e-5),
            Rt = K.negate(),
            Gt = $.sub(kt),
            he = re(D(Rt, Gt)).div(Ct).toVar();
          ot.push({
            d: he,
            r: Ct,
            dx: Rt,
            dy: Gt,
            id: X.add(jt * 31.7)
          }), E.assign(Dt(E, he));
          const $e = re(D(Rt.add(j.mul(Ct).mul(.3)), Gt.add(Ct.mul(1.15)))).div(Ct);
          C.assign(Dt(C, $e))
        })
      }
      const ht = E.lessThan(1).and($.greaterThan(0));
      for (const B of ot) {
        const X = le(st(B.d.sub(1)).mul(B.r).div(o), 1.1),
          _ = D(B.dx, B.dy).div(tt(B.d.mul(B.r), 1e-6)),
          P = U(.25, .5, bt(_, Ht(D(ft(D(B.id, 5.5)).sub(.5).mul(1.6), .8))));
        J.assign(tt(J, X.mul(P).mul(ct(E, B.d.sub(.06)))))
      }
      _t(ht, () => {
        u.assign(c.cloud);
        const B = C.lessThan(1);
        m.assign(H(B, i.cloudShade, i.cloud)), g.assign(J.mul(.8)), y.assign(0)
      })
    }
  }), {
    colour: m,
    plate: u,
    ink: g,
    tint: y
  }
}
const kd = [
  [0, 1, 1],
  [1.95, .55, .74],
  [-1.7, .72, .56],
  [3.3, .24, .92],
  [-3.25, .42, .36]
];

function vd(a) {
  const {
    bearing: t,
    rising: e,
    pxR: s
  } = a, n = t.sub(a.mesaBearing), o = n.sin().atan(n.cos()), i = a.sunBear.sub(t).sin(), r = H(i.greaterThan(0), v(1), v(-1));
  let l = v(-1),
    c = v(0),
    d = v(9),
    h = v(1),
    u = v(1),
    m = v(0);
  for (const [Mt, ne, Fe] of kd) {
    const Kt = o.sub(a.mesaWide.mul(Mt)),
      je = a.mesaWide.mul(ne),
      ee = a.mesaHigh.mul(Fe),
      be = st(Kt).div(je).add(rt(Q(Kt.mul(230), 1.3, Mt * 7.1)).mul(.035)),
      Je = dt(rt(Q(Kt.div(je).mul(2.3), 4.2, Mt * 3.3)).mul(2.6).add(.5)).mul(.04),
      us = ee.mul(v(1).add(Je)),
      Mn = ee.mul(.46).mul(ns(ie(v(1).sub(be.sub(1).div(.95)), 0, 1), 1.5)),
      Xe = H(be.lessThan(.7), us, H(be.lessThan(.86), ee.mul(.8), H(be.lessThan(1), ee.mul(.52), Mn))),
      Ut = Xe.greaterThan(l);
    c = H(Ut, Kt, c), d = H(Ut, be, d), h = H(Ut, je, h), u = H(Ut, ee, u), m = H(Ut, v(Mt * 5.3 + 1), m), l = tt(l, Xe)
  }
  const g = e.lessThan(l).and(e.greaterThanEqual(0)),
    y = e.div(tt(u, 1e-5)),
    w = v(.2).add(rt(Q(c.div(h).mul(4.5), 2.2, m)).mul(.07)),
    p = d.lessThan(1).and(y.greaterThan(w)),
    k = p.and(d.lessThan(.7)).and(y.greaterThan(.87)),
    x = c.mul(r).greaterThan(h.mul(-.22)),
    T = v(8.5).div(h),
    S = c.mul(T).add(rt(Q(c.mul(T).mul(.6), 9.1, m)).mul(.55)).add(y.mul(.25)),
    M = dt(S),
    z = ut(S),
    j = ft(D(M, m)).mul(.22).add(.2),
    E = H(r.greaterThan(0), z, v(1).sub(z)).lessThan(j).and(p).and(k.not()),
    C = x.and(E.not()),
    J = le(Dt(z, v(1).sub(z)).div(T).div(s), 1).mul(ct(-.15, rt(Q(M.mul(5.3), y.mul(5.5), m.add(2))))).mul(H(p.and(k.not()), v(1), v(0))),
    ot = y.mul(9).add(rt(Q(c.div(h).mul(3.1), .4, m)).mul(.3)),
    ht = le(st(ut(ot.add(.5)).sub(.5)).div(9).mul(u).div(s), 1).mul(ct(.02, rt(Q(c.mul(T).mul(.9), dt(ot.add(.5)).mul(3.1), m)))).mul(H(p, v(1), v(0))),
    B = le(st(y.sub(.87)).mul(u).div(s), 1.6).mul(H(p.and(d.lessThan(.7)), v(1), v(0))),
    X = s.mul(6),
    _ = D(t, e).div(X),
    P = dt(_),
    R = D(ft(P.add(3.3)), ft(P.add(9.1))).mul(.6).add(.2),
    q = ct(ft(P), v(.42).sub(y.mul(.9)).max(.06)).mul(U(.2, .11, ut(_).sub(R).length())).mul(H(p, v(0), v(1))),
    W = t.sub(a.spireBearing),
    G = W.sin().atan(W.cos()),
    et = tt(a.spireHigh, 1e-4),
    F = e.div(et),
    Y = tt(U(.02, 0, st(F.sub(.56))), U(.015, 0, st(F.sub(.74)))),
    lt = v(.0042).mul(ns(ie(v(1).sub(F), 0, 1), .85)).add(v(.007).mul(ns(ie(v(1).sub(F.mul(9)), 0, 1), 2))).add(Y.mul(.0016)),
    K = st(G).lessThan(lt).and(e.lessThan(a.spireHigh)).and(e.greaterThanEqual(0)).and(a.spireHigh.greaterThan(.001)),
    kt = G.mul(r).greaterThan(lt.mul(-.15)),
    vt = le(st(ut(F.mul(14).add(.5)).sub(.5)).div(14).mul(et).div(s), 1).mul(ct(F, .5)),
    jt = t.sin(),
    Tt = t.cos(),
    Ct = rt(Q(jt.mul(5.5), .7, Tt.mul(5.5))),
    Rt = rt(Q(jt.mul(23), 3.9, Tt.mul(23))),
    Gt = a.rangeHigh.mul(v(.4).add(tt(Ct, 0).mul(1.1)).add(st(Rt).mul(.32)).add(dt(Rt.mul(3)).mul(.05))),
    he = e.lessThan(Gt).and(e.greaterThanEqual(0)),
    $e = rt(Q(jt.mul(23).add(r.mul(.35)), 3.9, Tt.mul(23))).abs().greaterThan(st(Rt).sub(.02)),
    ds = le(st(ut(e.div(s.mul(5)).add(.5)).sub(.5)).mul(5), 1).mul(ct(.18, rt(Q(jt.mul(60), dt(e.div(s.mul(5))).mul(1.7), Tt.mul(60))))).mul(ct(e, Gt.mul(.8))),
    Te = g.or(K),
    Ce = H(K.and(g.not()), kt, C),
    Re = H(g, v(1), v(0)),
    te = H(K.and(g.not()), v(1), v(0)),
    Ie = tt(tt(J.mul(.7), B.mul(.9)).mul(Re), vt.mul(.5).mul(te)),
    Et = tt(tt(ht.mul(.75), q.mul(.8)).mul(Re), H(Te, v(0), ds.mul(.5)));
  return {
    mesa: Te,
    lit: Ce,
    faceLit: H(K.and(g.not()), kt, x),
    range: he,
    rangeLit: $e,
    ink: Ie,
    tone: Et
  }
}

function an(a, t, e, s, n, o = 1) {
  for (let i = 0; i < e; i++)
    for (let r = 0; r < e; r++) {
      let l = 1 / 0;
      const c = Math.max(0, r - s),
        d = Math.min(e - 1, r + s);
      for (let h = c; h <= d; h++) {
        const u = o * (n ? a[i * e + h] : a[h * e + i]);
        u < l && (l = u)
      }
      t[n ? i * e + r : r * e + i] = o * l
    }
}

function Ne(a, t, e, s, n) {
  for (let o = 0; o < e; o++)
    for (let i = 0; i < e; i++) {
      let r = 0;
      const l = Math.max(0, i - s),
        c = Math.min(e - 1, i + s);
      for (let d = l; d <= c; d++) r += n ? a[o * e + d] : a[d * e + o];
      t[n ? o * e + i : i * e + o] = r / (c - l + 1)
    }
}

function xd(a, t, e, s = 300, n = 4) {
  const o = t - 1,
    i = Math.ceil(o / n) + 1,
    r = new Float32Array(i * i),
    l = Math.ceil(n / 2);
  for (let w = 0; w < i; w++)
    for (let p = 0; p < i; p++) {
      const k = Math.max(0, p * n - l),
        x = Math.min(o, p * n + l),
        T = Math.max(0, w * n - l),
        S = Math.min(o, w * n + l);
      let M = 1 / 0;
      for (let z = T; z <= S; z++)
        for (let j = k; j <= x; j++) {
          const $ = a[z * t + j];
          $ < M && (M = $)
        }
      r[w * i + p] = M
    }
  const c = e / o * n,
    d = Math.max(1, Math.round(s / c)),
    h = Math.max(1, Math.floor(d / 2) - 1),
    u = new Float32Array(r.length),
    m = new Float32Array(r.length);
  an(r, u, i, d, !0), an(u, m, i, d, !1), Ne(m, u, i, h, !0), Ne(u, m, i, h, !1), Ne(m, u, i, h, !0), Ne(u, m, i, h, !1);
  const g = new Float32Array(r.length),
    y = new Float32Array(r.length);
  an(r, g, i, d * 2, !0, -1), an(g, y, i, d * 2, !1, -1), Ne(y, g, i, h, !0), Ne(g, y, i, h, !1), Ne(y, g, i, h, !0), Ne(g, y, i, h, !1);
  for (let w = 0; w < y.length; w++) y[w] = Math.max(0, y[w] - m[w]);
  return {
    heights: m,
    hollow: y,
    side: i
  }
}

function Io(a, t, e, s, n = "heights") {
  const o = a.side - 1,
    i = Math.min(o - 1e-4, Math.max(0, e / t * o)),
    r = Math.min(o - 1e-4, Math.max(0, s / t * o)),
    l = Math.floor(i),
    c = Math.floor(r),
    d = i - l,
    h = r - c,
    u = a[n],
    m = a.side,
    g = u[c * m + l] * (1 - d) + u[c * m + l + 1] * d,
    y = u[(c + 1) * m + l] * (1 - d) + u[(c + 1) * m + l + 1] * d;
  return g * (1 - h) + y * h
}
const Is = {
    paper: "#f4ecd8",
    ink: "#1b1820",
    skyTop: "#1f5fae",
    sky: "#4f9ad6",
    horizon: "#bfe3e6",
    cloud: "#fdfbf4",
    cloudShade: "#9cb4d8",
    moon: "#f3e2c0",
    moonShade: "#c48e7a",
    sand: "#e07a48",
    sandWarm: "#eb9a58",
    sandShade: "#a8475e",
    stipple: "#6e2834",
    moss: "#c2a94c",
    mossShade: "#7d6438",
    jungle: "#3a9c8c",
    jungleShade: "#1f5866",
    tree: "#58b49c",
    field: "#ecc75e",
    fieldRow: "#b5822f",
    road: "#d4b49a",
    roadShade: "#94707e",
    building: "#efe4cf",
    buildingShade: "#8f93bd",
    window: "#2a3f6e",
    water: "#2fb6c8",
    waterDeep: "#17689a",
    glint: "#effcff",
    rock: "#c0705e",
    rockShade: "#6f3550",
    haze: "#eec7a6",
    mesa: "#c9603f",
    mesaShade: "#7b3550",
    craft: "#ece6d6",
    craftShade: "#7b8cb2",
    glass: "#56d2e0",
    mast: "#cfc8dc",
    dome: "#f2ead6",
    domeShade: "#a09ac4",
    wreck: "#8e5a48",
    wreckShade: "#4f2c3c",
    glow: "#ffd84a",
    crystal: "#8fe3d6",
    crystalShade: "#3c8fa6",
    bone: "#f1e6cc",
    boneShade: "#b59a8c",
    cloak: "#d8343c",
    cloakShade: "#7d1f3c",
    roof: "#f0cfa0",
    roofShade: "#b98a86"
  },
  cs = {
    "waste-sands": {
      title: "Waste Sands",
      pigments: {}
    },
    "suicide-alley": {
      title: "Suicide Alley",
      pigments: {
        paper: "#f2ecdc",
        ink: "#141a30",
        skyTop: "#163f98",
        sky: "#3f7fd0",
        horizon: "#b8dcf2",
        cloud: "#ffffff",
        cloudShade: "#8fb0e0",
        moon: "#fff2c0",
        moonShade: "#e0a060",
        sand: "#ecd56a",
        sandWarm: "#f2bd5c",
        sandShade: "#5c84c4",
        stipple: "#1d3a78",
        moss: "#8fc0a0",
        mossShade: "#3f78a0",
        jungle: "#3aa6b0",
        jungleShade: "#2a5a9a",
        tree: "#6cc8c0",
        field: "#f0e08a",
        fieldRow: "#5c84c4",
        road: "#ea8ca6",
        roadShade: "#9a5a92",
        building: "#f4ead0",
        buildingShade: "#6f90d2",
        window: "#ffd86a",
        water: "#3cc4dc",
        waterDeep: "#2563b0",
        glint: "#ffffff",
        rock: "#9ab0d8",
        rockShade: "#4a5ea0",
        haze: "#cfe2f4",
        mesa: "#7a9ad6",
        mesaShade: "#3d55a0",
        craft: "#f2643c",
        craftShade: "#a23a4a",
        glass: "#bff0ff",
        mast: "#f4ead0",
        dome: "#fff4d8",
        domeShade: "#7f9ad6",
        wreck: "#6a6aa0",
        wreckShade: "#2f3570",
        glow: "#ffe060",
        crystal: "#bff0ff",
        crystalShade: "#4a7fd0",
        bone: "#f4ead0",
        boneShade: "#7f9ad6",
        cloak: "#f2643c",
        cloakShade: "#a23a4a",
        roof: "#f6d88a",
        roofShade: "#7f8fd0"
      }
    },
    "sun-spire": {
      title: "The Sun-Spire",
      pigments: {
        paper: "#f6ecd6",
        ink: "#2a1a1c",
        skyTop: "#e2643a",
        sky: "#f29a52",
        horizon: "#fde4a4",
        cloud: "#fff6e0",
        cloudShade: "#f0a882",
        moon: "#fffbe8",
        moonShade: "#e6a07a",
        sand: "#f1c27c",
        sandWarm: "#ecaa62",
        sandShade: "#bc6c5c",
        stipple: "#7a3a2e",
        moss: "#c9b26a",
        mossShade: "#8a6a4a",
        jungle: "#8aa05e",
        jungleShade: "#55604c",
        tree: "#a9b86a",
        field: "#f6d88a",
        fieldRow: "#c08a4a",
        road: "#e7c9a8",
        roadShade: "#a8787a",
        building: "#fcf0dc",
        buildingShade: "#c78e8e",
        window: "#7a3a3e",
        water: "#64b6c4",
        waterDeep: "#3a7a9c",
        glint: "#fffbe8",
        rock: "#d8936a",
        rockShade: "#8c4c4c",
        haze: "#f8d6aa",
        mesa: "#dc8c5e",
        mesaShade: "#8e4a4c",
        craft: "#fbf3e4",
        craftShade: "#b88a9a",
        glass: "#9adce4",
        mast: "#fff2dc",
        dome: "#fdf2de",
        domeShade: "#d29a92",
        wreck: "#9a5a4a",
        wreckShade: "#5a2e34",
        glow: "#fff6c0",
        crystal: "#bfe8dc",
        crystalShade: "#6aa0a8",
        bone: "#fdf2de",
        boneShade: "#c9958a",
        cloak: "#b8404a",
        cloakShade: "#6e2a3a",
        roof: "#f4c98a",
        roofShade: "#c0807a"
      }
    },
    "techno-city": {
      title: "Techno-City Rooftops",
      pigments: {
        paper: "#f4f0e6",
        ink: "#22222e",
        skyTop: "#7fb0d8",
        sky: "#a9d0e8",
        horizon: "#e6f2f2",
        cloud: "#ffffff",
        cloudShade: "#c0cfe6",
        moon: "#fff8ea",
        moonShade: "#d0c0d8",
        sand: "#e6d6b8",
        sandWarm: "#eac8a6",
        sandShade: "#a89ac0",
        stipple: "#5a5070",
        moss: "#b6cfa8",
        mossShade: "#7a9a90",
        jungle: "#8cc0a8",
        jungleShade: "#5a8a90",
        tree: "#a8d4b4",
        field: "#eee0a8",
        fieldRow: "#b0a070",
        road: "#c8bcd8",
        roadShade: "#8e84a8",
        building: "#f6ecdc",
        buildingShade: "#b4a6d0",
        window: "#5e7ab0",
        water: "#7ac8d8",
        waterDeep: "#4a8ab8",
        glint: "#ffffff",
        rock: "#c6b0c8",
        rockShade: "#8a7aa4",
        haze: "#e2e8ee",
        mesa: "#c4b4d4",
        mesaShade: "#8a80a8",
        craft: "#e8b25c",
        craftShade: "#a8764a",
        glass: "#c8f0f8",
        mast: "#f0e8f0",
        dome: "#e8f2f0",
        domeShade: "#a4b8cc",
        wreck: "#a08a9a",
        wreckShade: "#5e5070",
        glow: "#ffe6a0",
        crystal: "#c8f0f8",
        crystalShade: "#7aa8cc",
        bone: "#f4ece0",
        boneShade: "#b0a4c4",
        cloak: "#e8805c",
        cloakShade: "#9a5a6a",
        roof: "#e8d4c0",
        roofShade: "#a89ac0"
      }
    },
    "underwater-abodes": {
      title: "Underwater Abodes",
      pigments: {
        paper: "#eef0e4",
        ink: "#0e2226",
        skyTop: "#0c4252",
        sky: "#1f7a84",
        horizon: "#8ed2c0",
        cloud: "#c8f0e0",
        cloudShade: "#5aa8a0",
        moon: "#e8fff0",
        moonShade: "#7ab8a8",
        sand: "#a6cc9c",
        sandWarm: "#c4d49c",
        sandShade: "#3c7a7c",
        stipple: "#14464a",
        moss: "#6cb486",
        mossShade: "#2e6a64",
        jungle: "#2e8c6c",
        jungleShade: "#164848",
        tree: "#5cb88c",
        field: "#c8d8a0",
        fieldRow: "#4a8a70",
        road: "#d0c49a",
        roadShade: "#7a907e",
        building: "#b0e4dc",
        buildingShade: "#4c8c9c",
        window: "#f0f8c0",
        water: "#1fa0b4",
        waterDeep: "#0f5a74",
        glint: "#e6fff8",
        rock: "#7ab0a8",
        rockShade: "#2c5c6a",
        haze: "#9ad0c4",
        mesa: "#3c8484",
        mesaShade: "#1c4c5c",
        craft: "#f0a050",
        craftShade: "#a4604a",
        glass: "#e8fff4",
        mast: "#c8eae0",
        dome: "#bff0e4",
        domeShade: "#4c9aa4",
        wreck: "#5a7a6a",
        wreckShade: "#2a4448",
        glow: "#f0ffb0",
        crystal: "#e8fff4",
        crystalShade: "#4cb0a8",
        bone: "#d8f0dc",
        boneShade: "#5a9c94",
        cloak: "#f0a050",
        cloakShade: "#a4604a",
        roof: "#c8e8c0",
        roofShade: "#4c8c8c"
      }
    },
    "golden-cavern": {
      title: "The Golden Cavern",
      pigments: {
        paper: "#f0eee6",
        ink: "#161626",
        skyTop: "#18284a",
        sky: "#2c587a",
        horizon: "#86c0c8",
        cloud: "#e6f6ff",
        cloudShade: "#7c98c0",
        moon: "#ffe8a0",
        moonShade: "#c0904a",
        sand: "#e8bf4e",
        sandWarm: "#f2d470",
        sandShade: "#5a6a8c",
        stipple: "#342c4e",
        moss: "#a8c070",
        mossShade: "#4a6a7a",
        jungle: "#46aeb8",
        jungleShade: "#284f78",
        tree: "#9ae2e2",
        field: "#f0d880",
        fieldRow: "#8a7a40",
        road: "#c4a8d8",
        roadShade: "#6a5a90",
        building: "#e2d2f2",
        buildingShade: "#7866a2",
        window: "#ffd040",
        water: "#3ccccc",
        waterDeep: "#1a6a8a",
        glint: "#fff8d0",
        rock: "#a48cc4",
        rockShade: "#56467c",
        haze: "#9cc0c8",
        mesa: "#7c8cb4",
        mesaShade: "#3a3a6c",
        craft: "#f2d064",
        craftShade: "#9a7a3e",
        glass: "#bff8ff",
        mast: "#d8c8f0",
        dome: "#f6e8a8",
        domeShade: "#a08a5a",
        wreck: "#6c6a9a",
        wreckShade: "#34305c",
        glow: "#fff0a0",
        crystal: "#bff8ff",
        crystalShade: "#4a8ab8",
        bone: "#f6e8c0",
        boneShade: "#8a7aa0",
        cloak: "#e8563c",
        cloakShade: "#8a2e4a",
        roof: "#f2d470",
        roofShade: "#7866a2"
      }
    },
    "star-gateway": {
      title: "The Star-Gateway",
      pigments: {
        paper: "#ebe6ee",
        ink: "#0b0816",
        skyTop: "#0e0826",
        sky: "#2c1a52",
        horizon: "#b45a8e",
        cloud: "#e2b8dc",
        cloudShade: "#7a4a8a",
        moon: "#f2eaff",
        moonShade: "#8a7ab0",
        sand: "#6c5c9c",
        sandWarm: "#8c68a8",
        sandShade: "#2a2052",
        stipple: "#100a28",
        moss: "#4c6a9a",
        mossShade: "#22305a",
        jungle: "#2a6a8c",
        jungleShade: "#14284a",
        tree: "#4a9ab4",
        field: "#8a7ab0",
        fieldRow: "#3a3070",
        road: "#9a7ab4",
        roadShade: "#4a3a72",
        building: "#e4d6f2",
        buildingShade: "#6656a0",
        window: "#ffd25a",
        water: "#3a5cb4",
        waterDeep: "#1a2466",
        glint: "#d8c8ff",
        rock: "#5c4c8c",
        rockShade: "#2c2058",
        haze: "#7a5a9a",
        mesa: "#4a3a7a",
        mesaShade: "#22184a",
        craft: "#e8e0f4",
        craftShade: "#7a6ab0",
        glass: "#7af0ff",
        mast: "#c8bce4",
        dome: "#e8dcf4",
        domeShade: "#6a5aa4",
        wreck: "#4a3a6a",
        wreckShade: "#22183c",
        glow: "#ffe27a",
        crystal: "#7af0ff",
        crystalShade: "#3a5cb4",
        bone: "#e4d6f2",
        boneShade: "#6656a0",
        cloak: "#ffd25a",
        cloakShade: "#b4783c",
        roof: "#c8b0e8",
        roofShade: "#5a4a98"
      }
    }
  },
  la = Object.keys(cs);

function Gi(a) {
  const t = la.length;
  return la[((Math.round(a) - 36) % t + t) % t]
}
const xn = a => ({
    ...Is,
    ...(cs[a] ?? cs["waste-sands"]).pigments
  }),
  Ki = 32,
  wt = {
    craft: 1,
    glass: 2,
    mast: 3,
    dome: 4,
    wreck: 5,
    puff: 6,
    glow: 7,
    rock: 8,
    crystal: 9,
    bone: 10,
    cloak: 11,
    accent: 12,
    plant: 13,
    hide: 14
  },
  Pe = 160,
  Ui = -10,
  Vi = a => ct(0, a).mul(2).sub(1),
  Md = Cs(() => {
    const a = Pl,
      t = Ht(un(a.dFdx(), a.dFdy())),
      e = H(bt(t, a).greaterThan(0), t.negate(), t),
      s = Hl.mul(pe(e, 0)).xyz,
      n = s.div(st(s.x).add(st(s.y)).add(st(s.z))),
      o = H(n.y.lessThan(0), D(1).sub(st(n.zx)).mul(Vi(n.xz)), n.xz),
      i = Dt(dt(o.mul(.5).add(.5).mul(Pe)), D(Pe - 1)),
      r = i.x.add(i.y.mul(Pe)),
      l = dt(r.div(1024)),
      c = r.sub(l.mul(1024));
    return ki(l.add(Ui)).mul(c.div(1024).add(1))
  }),
  Sd = Cs(a => {
    var t;
    return (t = a.material) != null && t.transparent ? yi.a : Md()
  }),
  $d = a => {
    const t = dt(bi(tt(a, 1e-6)).add(5e-4)),
      e = a.div(ki(t)).sub(1).mul(1024),
      s = Al(e),
      n = t.sub(Ui).mul(1024).add(s),
      o = dt(n.add(.5).div(Pe)),
      i = D(n.sub(o.mul(Pe)), o).add(.5).div(Pe).mul(2).sub(1),
      r = v(1).sub(st(i.x)).sub(st(i.y)),
      l = H(r.lessThan(0), D(1).sub(st(i.yx)).mul(Vi(i)), i),
      c = a.greaterThan(0).and(st(e.sub(s)).lessThan(.02)).and(n.lessThan(Pe * Pe - .5));
    return {
      n: Ht(Q(l.x, r, l.y)),
      whole: c
    }
  },
  Td = .75,
  jd = new Set(["glow", "moon", "moonShade", "glint", "window"]),
  Ed = {
    skyTop: ["#4a3a8c", "#070b24"],
    sky: ["#9a5aa6", "#141c48"],
    horizon: ["#ffb070", "#3a3466"],
    cloud: ["#ffd2b0", "#5a5a8a"],
    cloudShade: ["#8a5a9a", "#262a54"],
    haze: ["#f0a888", "#2a2c56"]
  },
  Ae = {
    a: new Jt,
    b: new Jt,
    lamp: new Jt
  },
  zd = 450,
  gt = (a, t, e) => nt(a, t, e),
  L = {
    sky: 0,
    sand: 1,
    jungle: 2,
    tree: 3,
    field: 4,
    road: 5,
    building: 6,
    buildingShade: 7,
    water: 8,
    rock: 9,
    haze: 10,
    moss: 11,
    cloud: 12,
    mesa: 13,
    mesaShade: 14,
    craft: 15,
    craftShade: 16,
    glass: 17,
    mast: 18,
    mastShade: 19,
    dome: 20,
    domeShade: 21,
    wreck: 22,
    wreckShade: 23,
    puff: 24,
    glow: 25,
    moon: 26,
    ring: 27,
    crystal: 28,
    crystalShade: 29,
    bone: 30,
    boneShade: 31,
    cloak: 32,
    cloakShade: 33,
    roof: 34,
    roofShade: 35,
    range: 36,
    rangeShade: 37,
    cut: 38,
    clear: 39
  },
  De = 40;

function _d() {
  return {
    shadeBelow: O(.7),
    deepBelow: O(.5),
    shadeWobble: O(.12),
    faceBelow: O(.15),
    lush: O(2.25),
    stipple: O(1),
    pebbles: O(1),
    hatch: O(1),
    hatchGap: O(4.2),
    hatchInk: O(.6),
    lineWidth: O(1.15),
    outline: O(1.9),
    lineInk: O(.95),
    silhouette: O(.035),
    hazeFrom: O(900),
    hazeTo: O(6e3),
    haze: O(.45),
    mistRim: O(260),
    mistHigh: O(28),
    mistPale: O(.45),
    mistTint: O(.75),
    mistSteps: O(3),
    mistWander: O(.6),
    mistDrift: O(.25),
    mistOpen: O(.2),
    mistHollow: O(60),
    waterFar: O(5e3),
    glintGap: O(12),
    glints: O(.3),
    glintLong: O(.35),
    clouds: O(.52),
    cloudBase: O(.012),
    cloudTall: O(.07),
    moonSize: O(.027),
    moonSmall: O(.32),
    mesaScale: O(1),
    mesaWide: O(.05),
    spireHigh: O(.16),
    birds: O(1),
    air: O(1),
    rangeHigh: O(.013),
    form: O(1),
    formGap: O(2.3),
    leaves: O(1),
    understory: O(.4),
    floorLeaves: O(.4),
    kento: O(.4),
    grain: O(.045),
    debug: O(0)
  }
}
class Ld {
  constructor(t) {
    b(this, "look", _d());
    b(this, "style", {
      palette: "waste-sands"
    });
    b(this, "pigments", {
      ...Is
    });
    b(this, "tint", Object.fromEntries(Object.entries(Is).map(([t, e]) => [t, O(new Jt(e))])));
    b(this, "heights", null);
    b(this, "eye");
    b(this, "world");
    b(this, "projectionInverse");
    b(this, "sun", O(new pt(.5, .7, .3)));
    b(this, "placed", {
      moonBearing: O(.2),
      moonHigh: O(.06),
      mesaBearing: O(-.25),
      mesaHigh: O(.05),
      spireBearing: O(-.12),
      grain: O(new na(0, 1))
    });
    b(this, "tanHalf", O(.27));
    b(this, "reach", O(1));
    b(this, "lightScale", O(1));
    b(this, "weather", {
      mist: O(0),
      thick: O(20),
      haze: O(1),
      near: O(1)
    });
    b(this, "floor", null);
    b(this, "floorTex", null);
    b(this, "floorBase", O(0));
    b(this, "floorDue", 0);
    b(this, "floorTable", 0);
    b(this, "eyeOverMist", O(1e4));
    b(this, "drift", O(new na));
    b(this, "dusk", -1);
    b(this, "night", -1);
    b(this, "onTinted", () => {});
    b(this, "picture", t => {
      var X, _;
      const e = this.patch.view,
        s = this.patch.board;
      if (!e || !s) return pe(this.tint.paper, 1);
      const n = this.look,
        o = {
          ...this.placed,
          mesaHigh: this.placed.mesaHigh.mul(n.mesaScale)
        },
        i = e.maps(),
        r = s.size;
      (X = this.heights) == null || X.dispose();
      const l = e.heightSide,
        c = new so(e.heights, l, l, Sl, $l);
      c.minFilter = c.magFilter = Tl, c.needsUpdate = !0, this.heights = c;
      const d = ao(c);
      this.makeFloor();
      const h = this.floorTex,
        u = ((_ = this.floor) == null ? void 0 : _.side) ?? 2,
        m = jl({
          output: El,
          albedo: pe(yi.rgb, Sd())
        });
      m.setBlendMode("albedo", new zl(_l)), t.setMRT(m);
      const g = t.getTextureNode("output"),
        y = t.getTextureNode("albedo"),
        w = t.getTextureNode("depth"),
        p = this.tint,
        k = P => {
          const R = l - 1,
            q = ie(P.div(r), 0, 1).mul(R),
            W = Dt(dt(q), D(R - 1)),
            G = q.sub(W),
            et = (F, Y) => d.load(Me(W.add(D(F, Y)))).level(Zt(0)).r;
          return nt(nt(et(0, 0), et(1, 0), G.x), nt(et(0, 1), et(1, 1), G.x), G.y)
        },
        x = (P, R) => ao(P, R).level(v(0)),
        T = P => P.div(i.cellM).add(D(i.corner[0] + .5, i.corner[1] + .5)).div(i.size),
        S = P => bt(P, Q(.2126, .7152, .0722)),
        M = P => {
          const R = rt(Q(P.x.mul(.0011), .37, P.y.mul(.0011))).add(rt(Q(P.x.mul(.004), 4.1, P.y.mul(.004))).mul(.3)).mul(.6),
            q = Dt(Dt(P.x, P.y), Dt(v(r).sub(P.x), v(r).sub(P.y)));
          return n.mistRim.mul(R.mul(.6).add(1)).sub(q).div(n.mistRim)
        },
        z = this.weather,
        j = (P, R) => {
          const q = ie(P.div(r), 0, 1).mul(u - 1).add(.5).div(u),
            W = x(h, q),
            G = W.r.add(this.floorBase),
            et = z.mist.mul(nt(n.mistOpen, v(1), U(0, tt(n.mistHollow, 1), W.g))),
            F = G.add(et.mul(n.mistWander.add(1))).toVar();
          return _t(this.eyeOverMist.lessThan(0).or(R.lessThan(F)), () => {
            const Y = P.sub(this.drift),
              lt = rt(Q(Y.x.mul(.0032), 2.7, Y.y.mul(.0032))).mul(.7).add(rt(Q(Y.x.mul(.011), 8.1, Y.y.mul(.011))).mul(.3));
            F.assign(G.add(et.mul(tt(lt.mul(n.mistWander).add(1), 0))))
          }), F
        },
        $ = 2e4,
        E = (P, R, q, W) => {
          const G = this.eyeOverMist,
            et = this.eye.y.sub(G),
            F = H(R, this.eye.y.add(W.y.mul($)), P.y),
            Y = F.sub(H(R, et, j(P.xz, F))),
            lt = H(R, v($), q),
            K = G.sub(Y),
            kt = G.div(H(st(K).lessThan(1e-4), v(1e-4), K)),
            vt = H(G.lessThan(0), H(Y.lessThan(0), v(1), kt), H(Y.lessThan(0), v(1).sub(kt), v(0))),
            jt = Dt(G, 0).add(Dt(Y, 0)).mul(-.5),
            Tt = vt.mul(lt).mul(jt.div(tt(z.mist, 1))).div(tt(z.thick, .5));
          return v(1).sub(Nl(Tt.negate()))
        },
        C = P => U(n.hazeFrom.mul(this.reach).mul(z.near), n.hazeTo.mul(this.reach).mul(z.near), P).mul(Dt(n.haze.mul(z.haze), .95)),
        J = ie(dt(n.mistSteps.add(.5)), 1, 4),
        ot = Cs(() => {
          const P = w.size(Zt(0)),
            R = ge().mul(D(P)),
            q = Me(R),
            W = w.load(q).level(Zt(0)).r,
            G = W.greaterThanEqual(.99999),
            et = Nn(ge(), W, this.projectionInverse),
            F = this.world.mul(pe(et, 1)).xyz,
            Y = re(et),
            lt = Ht(F.sub(this.eye)),
            K = F.xz,
            kt = K.x.greaterThan(0).and(K.y.greaterThan(0)).and(K.x.lessThan(r)).and(K.y.lessThan(r)),
            vt = k(K).toVar(),
            jt = F.y.sub(vt),
            Tt = Y.mul(this.tanHalf).mul(2).div(P.y),
            Ct = this.tanHalf.mul(2).div(P.y),
            Rt = T(K),
            Gt = x(i.keep, Rt).r,
            he = x(i.cover, Rt).a,
            $e = x(i.use, K.div(r)).xy,
            ds = K.div(r).mul(i.riseSize - 1).add(.5).div(i.riseSize),
            Te = x(i.rise, ds).r.sub(i.table),
            Ce = D(n.kento, n.kento.mul(-.6)).div(D(P)),
            Re = g.sample(ge().add(Ce)).rgb,
            te = y.sample(ge().add(Ce)).rgb,
            Ie = y.sample(ge()).rgb,
            Et = S(Re).div(tt(S(te), .015)).div(this.lightScale),
            Mt = rt(Q(K.x.mul(.02), F.y.mul(.02), K.y.mul(.02))),
            ne = Et.add(Mt.mul(n.shadeWobble)),
            Fe = ne.lessThan(n.shadeBelow),
            Kt = ie(n.shadeBelow.sub(ne).div(tt(n.shadeBelow.mul(n.deepBelow), .01)), 0, 1),
            je = U(n.shadeBelow.mul(1.7), n.shadeBelow, ne),
            ee = (I, Z) => {
              const at = y.sample(ge().add(Ce).add(D(I, Z).div(D(P)))).rgb;
              return at.g.div(tt(at.r, .01))
            },
            be = te.g.div(tt(te.r, .01)).add(ee(7, 0)).add(ee(-7, 0)).add(ee(0, 5)).add(ee(0, -5)).div(5),
            Je = I => {
              const Z = w.load(I).level(Zt(0)).r,
                at = Nn(D(I).add(.5).div(D(P)), Z, this.projectionInverse);
              return this.world.mul(pe(at, 1)).xyz
            },
            us = Je(q.add(Me(1, 0))).sub(F),
            Mn = Je(q.add(Me(0, 1))).sub(F),
            Xe = Ht(un(us, Mn)),
            Ut = H(bt(Xe, this.eye.sub(F)).lessThan(0), Xe.negate(), Xe),
            ms = (I, Z) => y.load(q.add(Me(I, Z))).level(Zt(0)).a,
            fs = ms(0, 0),
            {
              n: Ea,
              whole: xr
            } = $d(fs),
            Mr = fs.equal(ms(1, 0)).or(fs.equal(ms(-1, 0))).and(fs.equal(ms(0, 1)).or(fs.equal(ms(0, -1)))),
            Oe = H(xr.and(Mr).and(bt(Ea, Ut).greaterThan(.9)), Ea, Ut),
            qs = bt(Oe, this.sun).add(Mt.mul(.08)).lessThan(n.faceBelow),
            za = k(K.add(D(4, 0))).sub(k(K.sub(D(4, 0)))).div(8),
            _a = k(K.add(D(0, 4))).sub(k(K.sub(D(0, 4)))).div(8),
            Sr = ie(re(D(za, _a)).mul(2.2), 0, 1),
            $r = bt(Ht(Q(za.negate(), 1, _a.negate())), this.sun).sub(this.sun.y),
            Sn = rt(Q(K.x.mul(.045), 1.9, K.y.mul(.045))).mul(.5).add(rt(Q(K.x.mul(.17), 6.3, K.y.mul(.17))).mul(.14)),
            Ds = o.grain,
            La = bt(K, Ds).add(vt.add(Sn).mul(3)).toVar(),
            Tr = es(La).toVar(),
            Na = bt(K, D(Ds.y, Ds.x.negate())).add(vt.mul(1.5)).add(Sn.mul(2)).toVar(),
            jr = es(Na).toVar(),
            $n = F.y.add(rt(Q(F.x.mul(.035), F.y.mul(.11), F.z.mul(.035))).mul(1.3)).toVar(),
            Aa = es($n).toVar(),
            ps = bt(F.xz, D(.83, .56)).add(rt(Q(F.mul(.09))).mul(1.4)).toVar(),
            Ws = es(ps).toVar(),
            Pa = F.y.toVar(),
            Er = es(Pa).toVar(),
            zr = vt.sub(Te),
            Ha = this.eye.xz.add(lt.xz.mul(zr.sub(this.eye.y).div(Dt(lt.y, -1e-4)))).toVar(),
            Ca = bt(Ha, Ds).toVar(),
            _r = es(Ca).toVar(),
            Ra = this.world.mul(pe(1, 0, 0, 0)).xyz,
            Lr = Ht(Ra.mul(H(bt(this.sun, Ra).greaterThan(0), v(1), v(-1))).add(Q(0, .75, 0)).add(Ht(this.eye.sub(F)).mul(.25))),
            Nr = tt(v(1.6), Y.mul(.0025)),
            Tn = jt.greaterThan(Nr),
            Ar = te.g.greaterThan(te.r.mul(1.02)).and(te.g.greaterThan(te.b)),
            Pr = Ie.g.lessThan(.03).and(Ie.b.greaterThan(.97)),
            Vt = dt(Ie.r.mul(Ki).add(.5)),
            ye = Pr.and(G.not()),
            gs = G,
            A = v(L.sand).toVar();
          _t(gs.or(kt.not().and(ye.not())), () => {
            A.assign(L.sky)
          }).ElseIf(ye, () => {
            const I = H(qs, v(1), v(0));
            _t(Vt.equal(wt.craft), () => {
              A.assign(v(L.craft).add(I))
            }).ElseIf(Vt.equal(wt.glass), () => {
              A.assign(L.glass)
            }).ElseIf(Vt.equal(wt.mast), () => {
              A.assign(v(L.mast).add(I))
            }).ElseIf(Vt.equal(wt.dome), () => {
              A.assign(v(L.dome).add(I))
            }).ElseIf(Vt.equal(wt.wreck), () => {
              A.assign(v(L.wreck).add(I))
            }).ElseIf(Vt.equal(wt.puff), () => {
              A.assign(L.puff)
            }).ElseIf(Vt.equal(wt.rock), () => {
              A.assign(v(L.mesa).add(H(bt(Oe, Lr).add(Mt.mul(.06)).lessThan(.12), v(1), v(0))))
            }).ElseIf(Vt.equal(wt.crystal), () => {
              A.assign(v(L.crystal).add(I))
            }).ElseIf(Vt.equal(wt.bone), () => {
              A.assign(v(L.bone).add(I))
            }).ElseIf(Vt.equal(wt.cloak), () => {
              A.assign(v(L.cloak).add(I))
            }).ElseIf(Vt.equal(wt.accent), () => {
              A.assign(v(L.roof).add(I))
            }).ElseIf(Vt.equal(wt.plant), () => {
              A.assign(L.tree)
            }).ElseIf(Vt.equal(wt.hide), () => {
              A.assign(L.road)
            }).Else(() => {
              A.assign(L.glow)
            })
          }).ElseIf(Te.lessThan(0).and(Tn.not()), () => {
            A.assign(L.water)
          }).ElseIf(Tn.and(Ar.or(Gt.greaterThan(.35))), () => {
            A.assign(L.tree)
          }).ElseIf(Tn, () => {
            const I = H(qs, v(1), v(0));
            A.assign(H(Oe.y.greaterThan(.5), v(L.roof), v(L.building)).add(I))
          }).ElseIf(Gt.greaterThan(.45), () => {
            A.assign(L.jungle)
          }).ElseIf($e.y.greaterThan(.45), () => {
            A.assign(L.road)
          }).ElseIf($e.x.greaterThan(.5), () => {
            A.assign(L.field)
          }).ElseIf(he.greaterThan(.5), () => {
            A.assign(L.rock)
          }).ElseIf(be.greaterThan(n.lush.add(Mt.mul(.25))), () => {
            A.assign(L.moss)
          });
          const Ia = lt.x.atan(lt.z),
            jn = lt.y.asin(),
            Hr = Ht(D(lt.x, lt.z).add(D(1e-6, 0))),
            Fa = this.sun.x.atan(this.sun.z),
            Cr = gs.or(kt.not()),
            Gs = yd({
              ray: lt,
              bearing: Ia,
              rising: jn,
              flat: Hr,
              pxR: Ct,
              on: Cr,
              sunBear: Fa,
              P: p,
              L: n,
              Q: o,
              PLATE: L
            }),
            Ee = vd({
              bearing: Ia,
              rising: jn,
              pxR: Ct,
              sunBear: Fa,
              mesaBearing: o.mesaBearing,
              mesaHigh: o.mesaHigh,
              spireBearing: o.spireBearing,
              mesaWide: n.mesaWide,
              spireHigh: n.spireHigh,
              rangeHigh: n.rangeHigh
            }),
            Oa = Gs.plate,
            En = gs.and(Ee.mesa),
            Rr = gs.and(Ee.range).and(En.not()),
            Ir = gs.and(jn.lessThan(0));
          _t(En, () => {
            A.assign(H(Ee.lit, v(L.mesa), v(L.mesaShade)))
          }).ElseIf(Rr, () => {
            Oa.assign(H(Ee.rangeLit, v(L.range), v(L.rangeShade)))
          });
          const Fr = M(K).greaterThan(0).and(jt.lessThan(n.mistHigh)).and(ye.not()),
            Or = lt.y.lessThan(-.02),
            Ba = kt.not().and(G.not().or(Or)),
            Br = Fr.or(Ba.and(ye.not())).and(A.notEqual(L.sky).or(Ba)).and(En.not()).or(Ir);
          _t(Br, () => {
            A.assign(L.haze)
          }), _t(A.equal(L.sky), () => {
            A.assign(Oa)
          });
          const Ks = v(0).toVar();
          _t(this.weather.mist.greaterThan(.05), () => {
            Ks.assign(dt(E(F, G, Y, lt).mul(J).add(.5)))
          });
          const ws = Ks.greaterThanEqual(J).and(A.notEqual(L.glow)).toVar();
          _t(ws, () => {
            A.assign(L.haze)
          });
          const qa = H(ws.or(A.equal(L.glow)), v(0), Ks.div(J)).toVar(),
            Da = nt(p.haze, p.cloud, n.mistPale),
            qr = A.equal(L.sky).or(A.equal(L.cloud)).or(A.equal(L.moon)).or(A.equal(L.ring)).or(A.equal(L.range)).or(A.equal(L.rangeShade)),
            ke = p.paper,
            zt = v(1),
            At = (I, Z, at) => gt(gt(ke, I, zt), Z, at),
            it = Q(p.sand).toVar(),
            It = H(ye, H(qs, v(1), v(0)), H(Fe, v(1), v(0))),
            Wa = H(ye, v(.45), Kt),
            Ot = v(0).toVar(),
            ve = v(0).toVar(),
            ze = Q(p.stipple).toVar(),
            de = v(0).toVar(),
            zn = v(0).toVar(),
            ue = n.lineWidth.mul(.9),
            _e = n.hatchGap.mul(n.formGap),
            Dr = () => {
              const I = rt(Q(K.x.mul(.05), F.y.mul(.05), K.y.mul(.05)));
              de.assign(It.mul(ct(.18, Wa.add(I.mul(.22))))), zn.assign(It.mul(ct(.72, Wa.add(I.mul(.2)))))
            },
            bs = (I, Z = .9) => {
              const at = me(La, Tr, _e, .6, It.negate()),
                xt = fe(at, K, nt(v(I).add(je.mul(.25)), v(Z), It).mul(n.form), ue, 1.4, 0),
                Pt = me(Na, jr, _e, .6, -1),
                Nt = fe(Pt, K, It.mul(U(.5, .8, Kt)).mul(.85).mul(n.form), ue, 1.4, 5.1);
              Ot.assign(tt(Ot, tt(xt, Nt)))
            },
            Ga = (I, Z) => {
              const at = me($n, Aa, _e, .7),
                xt = fe(at, K.add(F.y), I, ue, 1.8, 3.3),
                Pt = me(ps, Ws, _e.mul(1.5), .9),
                Nt = fe(Pt, D(F.y, K.x.add(K.y)), Z, ue, 1.3, 9.9);
              Ot.assign(tt(Ot, tt(xt, Nt).mul(n.form)))
            },
            Ka = I => {
              const Z = tt(Tt.mul(24).div(.9).log2(), 0),
                at = dt(Z),
                xt = Nt => {
                  const Bt = ns(v(2), Nt).mul(.9),
                    ae = K.add(D(.52, .86).mul(F.y).mul(1.4)).div(Bt),
                    oe = dt(ae),
                    Qe = ut(ae).sub(D(ft(oe.add(17.3)), ft(oe.add(41.9))).mul(.36).add(.32)),
                    Le = re(Qe),
                    Us = ft(oe.add(5.9)).mul(.1).add(.22);
                  return le(st(Le.sub(Us)).mul(Bt).div(Tt), ue).mul(U(.1, .4, bt(Qe, D(.52, .86)).div(tt(Le, 1e-4)))).mul(ct(ft(oe.add(71.3)), nt(v(.34), v(.7), It)))
                },
                Pt = nt(xt(at), xt(at.add(1)), ut(Z)).mul(v(1).sub(U(2.4, 3.4, Z)));
              Ot.assign(tt(Ot, Pt.mul(I).mul(n.leaves)))
            };
          _t(A.equal(L.sand), () => {
            const I = U(.05, .5, rt(Q(K.x.mul(.0016), 2.7, K.y.mul(.0016)))),
              Z = ct(.085, $r.add(Mt.mul(.05)).add(Sn.mul(.03)));
            it.assign(At(nt(nt(p.sand, p.sandWarm, I.mul(.75)), nt(p.sandWarm, p.paper, .24), Z), p.sandShade, It)), bs(.2)
          }).ElseIf(A.equal(L.moss), () => {
            it.assign(At(p.moss, p.mossShade, It)), bs(.34)
          }).ElseIf(A.equal(L.jungle), () => {
            it.assign(At(nt(p.jungle, p.jungleShade, n.understory), p.jungleShade, It)), Ka(n.floorLeaves), bs(.1, .8)
          }).ElseIf(A.equal(L.tree), () => {
            it.assign(At(p.tree, p.jungleShade, It)), Ka(1), Dr()
          }).ElseIf(A.equal(L.field), () => {
            const I = ut(F.y.mul(.45).add(Mt.mul(.3))),
              Z = U(2500, 600, Y),
              at = U(.55, .62, I).mul(Z),
              xt = gt(gt(ke, p.field, zt), p.fieldRow, at);
            it.assign(gt(xt, p.sandShade, It.mul(.6))), bs(.06, .7)
          }).ElseIf(A.equal(L.road), () => {
            it.assign(At(p.road, p.roadShade, It)), bs(.05, .75)
          }).ElseIf(A.equal(L.building).or(A.equal(L.buildingShade)), () => {
            const I = A.equal(L.buildingShade),
              Z = At(p.building, p.buildingShade, H(I, zt, v(0))).toVar(),
              at = st(Oe.y).lessThan(.45),
              xt = st(Oe.z).greaterThan(st(Oe.x)),
              Pt = D(H(xt, F.x, F.z).div(2.4), F.y.div(3)),
              Nt = ut(Pt),
              Bt = dt(Pt),
              ae = ct(.38, ft(Bt.add(D(3.7, 1.1)))),
              oe = ct(st(Nt.x.sub(.5)), .2).mul(ct(st(Nt.y.sub(.55)), .2)).mul(ae).mul(U(4, 8, v(2.4).div(Tt))).mul(H(at, v(1), v(0)));
            Z.assign(gt(Z, p.window, oe)), it.assign(Z), de.assign(H(I, v(.6), v(0)))
          }).ElseIf(A.equal(L.roof).or(A.equal(L.roofShade)), () => {
            const I = A.equal(L.roofShade);
            it.assign(At(p.roof, p.roofShade, H(I, zt, v(0))));
            const Z = me(Pa, Er, n.hatchGap.mul(1.25), .3);
            ve.assign(fe(Z, K, .8, ue, 5, 2.2).mul(U(.02, .2, v(1).sub(Ut.y)))), ze.assign(H(I, nt(p.roofShade, p.ink, .45), p.roofShade))
          }).ElseIf(A.equal(L.water), () => {
            const I = tt(v(0), Te.negate()),
              Z = gt(gt(ke, p.water, zt), p.waterDeep, ie(U(.5, 8, I).mul(.4).add(U(300, n.waterFar.mul(this.reach), Y).mul(.7)), 0, 1)),
              at = me(Ca, _r, n.glintGap, .15),
              xt = fe(at, Ha, n.glints, 1.1, n.glintLong, 7.7).mul(U(3200, 900, Y)),
              Pt = ut(I.add(1).log2().mul(2.4).add(Mt.mul(.15))),
              Nt = U(.08, .03, Pt).mul(ct(.15, I)).mul(ct(I, 2.5)).mul(U(2600, 900, Y));
            it.assign(gt(Z, p.glint, tt(xt, Nt.mul(.6))))
          }).ElseIf(A.equal(L.rock), () => {
            it.assign(At(p.rock, p.rockShade, It)), Ga(nt(v(.42), v(.85), It), .22)
          }).ElseIf(A.equal(L.mesa).or(A.equal(L.mesaShade)), () => {
            const I = A.equal(L.mesaShade),
              Z = H(I, zt, v(0)),
              at = At(p.mesa, p.mesaShade, Z);
            ze.assign(H(I, nt(p.mesaShade, p.ink, .5), p.mesaShade)), _t(ye, () => {
              it.assign(at), Ga(nt(v(.5), v(.7), Z), H(st(Oe.y).lessThan(.6), v(.3), v(0))), ve.assign(Ot), Ot.assign(0), de.assign(Z.mul(.22))
            }).Else(() => {
              it.assign(gt(at, p.haze, v(.12))), Ot.assign(Ee.ink), ve.assign(Ee.tone), de.assign(H(Ee.faceLit, v(0), v(.75)))
            })
          }).ElseIf(A.equal(L.range).or(A.equal(L.rangeShade)), () => {
            const I = A.equal(L.rangeShade);
            it.assign(gt(gt(ke, nt(p.mesa, p.haze, .55), zt), nt(p.mesaShade, p.haze, .45), H(I, zt, v(0)))), ve.assign(Ee.tone), ze.assign(nt(p.mesaShade, p.haze, .25))
          }).ElseIf(A.equal(L.craft).or(A.equal(L.craftShade)), () => {
            const I = A.equal(L.craftShade);
            it.assign(At(p.craft, p.craftShade, H(I, zt, v(0))));
            const Z = me(ps, Ws, _e.mul(2.2), 1.6);
            ve.assign(fe(Z, D(F.y, K.x.add(K.y)), .55, ue, 4, 1.9)), ze.assign(H(I, nt(p.craftShade, p.ink, .5), p.craftShade)), de.assign(H(I, v(.5), v(0)))
          }).ElseIf(A.equal(L.glass), () => {
            const I = Ht(this.eye.sub(F)),
              Z = U(.82, .9, bt(Ut, Ht(this.sun.add(I))));
            it.assign(gt(ke, nt(p.glass, p.glint, Z), zt))
          }).ElseIf(A.equal(L.mast).or(A.equal(L.mastShade)), () => {
            const I = A.equal(L.mastShade);
            it.assign(At(p.mast, nt(p.mast, p.buildingShade, .8), H(I, zt, v(0)))), de.assign(H(I, v(.5), v(0)))
          }).ElseIf(A.equal(L.dome).or(A.equal(L.domeShade)), () => {
            const I = A.equal(L.domeShade),
              Z = U(.06, 0, st(ut(Ut.x.atan(Ut.z).mul(12 / Math.PI)).sub(.5)).sub(.44)).mul(U(6, 14, v(1).div(Tt))),
              at = At(p.dome, p.domeShade, H(I, zt, v(0)));
            it.assign(gt(at, p.domeShade, Z.mul(.6))), de.assign(H(I, v(.6), v(0)))
          }).ElseIf(A.equal(L.wreck).or(A.equal(L.wreckShade)), () => {
            const I = A.equal(L.wreckShade),
              Z = U(.1, .4, rt(Q(F.x.mul(.15), F.y.mul(.15), F.z.mul(.15)))),
              at = At(nt(p.wreck, p.sandShade, Z.mul(.4)), p.wreckShade, H(I, zt, v(0)));
            it.assign(at);
            const xt = me(ps, Ws, _e.mul(1.6), 1.2);
            Ot.assign(fe(xt, D(F.y, K.x.add(K.y)), .5, ue, 3, 6.1)), de.assign(H(I, v(1), v(0))), zn.assign(H(I, v(1), v(0)).mul(Z))
          }).ElseIf(A.equal(L.crystal).or(A.equal(L.crystalShade)), () => {
            const I = A.equal(L.crystalShade),
              Z = H(I, zt, v(0)),
              at = Ht(this.eye.sub(F)),
              xt = U(.5, .56, bt(Ut, Ht(this.sun.add(at)))),
              Pt = At(nt(p.crystal, p.glint, xt), p.crystalShade, Z),
              Nt = bt(R, D(.8, .6)).div(9),
              Bt = le(st(ut(Nt).sub(.5)).mul(9), 1.6).mul(ct(.28, rt(Q(R.mul(.017), 3.3))));
            it.assign(gt(Pt, nt(p.glint, p.crystal, Z), Bt.mul(.85)))
          }).ElseIf(A.equal(L.bone).or(A.equal(L.boneShade)), () => {
            const I = A.equal(L.boneShade),
              Z = H(I, zt, v(0));
            it.assign(At(p.bone, p.boneShade, Z));
            const at = me($n, Aa, _e.mul(1.4), .5);
            ve.assign(fe(at, K.add(F.y), .35, ue, 2.5, 4.4)), ze.assign(H(I, nt(p.boneShade, p.ink, .5), p.boneShade)), de.assign(Z.mul(.4))
          }).ElseIf(A.equal(L.cloak).or(A.equal(L.cloakShade)), () => {
            const I = A.equal(L.cloakShade),
              Z = H(I, zt, v(0));
            it.assign(At(p.cloak, p.cloakShade, Z));
            const at = me(ps, Ws, _e.mul(.9), .12);
            ve.assign(fe(at, D(F.y, K.x.add(K.y)), .5, ue, 5, 7.7)), ze.assign(H(I, nt(p.cloakShade, p.ink, .5), p.cloakShade))
          }).ElseIf(A.equal(L.puff), () => {
            it.assign(gt(ke, H(qs, p.cloudShade, p.cloud), zt))
          }).ElseIf(A.equal(L.glow), () => {
            it.assign(gt(ke, p.glow, zt))
          }).ElseIf(A.equal(L.haze), () => {
            const I = dt(R.y.div(9)),
              Z = R.x.div(60).add(ft(D(I, 4.1)).mul(17)),
              at = ft(D(dt(Z), I)),
              xt = ct(.7, at).mul(ct(st(ut(R.y.div(9)).sub(.5)).mul(9), .5)).mul(ct(ut(Z), at.sub(.55)));
            it.assign(gt(gt(ke, H(ws, Da, nt(p.haze, p.horizon, .25)), zt), p.sandShade, xt.mul(H(ws, v(.2), v(.35)))))
          }).Else(() => {
            it.assign(gt(ke, Gs.colour, zt)), Ot.assign(Gs.ink), ve.assign(Gs.tint), ze.assign(nt(p.skyTop, p.ink, .28))
          }), _t(A.equal(L.sand).or(A.equal(L.moss)).or(A.equal(L.field)).or(A.equal(L.rock)), () => {
            const I = tt(v(0), Y.mul(.0045).log2()),
              Z = dt(I),
              at = ut(I),
              xt = Jr => {
                const Xr = ns(v(2), Jr).mul(2.6),
                  Za = K.div(Xr),
                  Ln = dt(Za),
                  Qr = ut(Za),
                  tl = ft(Ln),
                  el = D(ft(Ln.add(17.3)), ft(Ln.add(41.9))).mul(.6).add(.2),
                  sl = nt(.14, .7, tt(tt(It, Sr), je.mul(.85))).mul(n.stipple);
                return ct(tl, sl).mul(U(.17, .11, re(Qr.sub(el))))
              },
              Pt = nt(xt(Z), xt(Z.add(1)), at).mul(U(6e3, 1500, Y));
            it.assign(gt(it, p.stipple, Pt.mul(.8)));
            const Nt = v(7),
              Bt = K.div(Nt),
              ae = dt(Bt),
              oe = ut(Bt),
              Qe = D(ft(ae.add(3.1)), ft(ae.add(7.7))).mul(.6).add(.2),
              Le = ft(ae.add(11.3)).mul(.13).add(.09),
              Us = oe.sub(Qe),
              Vs = re(Us.mul(D(1, 1.3))).div(Le),
              Kr = Le.mul(Nt).div(Tt),
              _n = ct(ft(ae.add(23.9)), n.pebbles.mul(.3)).mul(U(2.5, 5, Kr)).mul(H(A.equal(L.field).or(A.equal(L.rock)), v(0), v(1))),
              Ur = bt(Us, Ht(this.sun.xz.add(D(1e-5, 0)))).greaterThan(0),
              Vr = H(Ur, p.rock, p.rockShade),
              Ya = Tt.mul(.75).div(Le.mul(Nt)),
              Yr = ct(Vs, 1).mul(_n),
              Zr = U(Ya.mul(1.5), Ya.mul(.5), st(Vs.sub(1))).mul(_n);
            it.assign(gt(gt(it, Vr, Yr), p.ink, Zr.mul(n.lineInk))), Ot.assign(Ot.mul(v(1).sub(ct(Vs, 1.15).mul(_n))))
          });
          const Ua = qr.not().and(A.notEqual(L.mesa).or(ye)).and(A.notEqual(L.mesaShade).or(ye)).and(A.notEqual(L.haze)).and(A.notEqual(L.glow)),
            Va = C(Y),
            Wr = H(Ua, Va, v(0));
          _t(Ua, () => {
            it.assign(gt(it, p.haze, Va))
          }), it.assign(gt(it, Da, qa.mul(n.mistTint)));
          {
            const I = v(1).sub(Wr.mul(.7)).mul(v(1).sub(qa.mul(.85)));
            it.assign(gt(it, ze, ve.mul(I)));
            const Z = rt(Q(R.mul(.018), 5.5)).mul(.5),
              at = (Bt, ae) => {
                const oe = bt(R, D(Math.cos(Bt), Math.sin(Bt))).div(n.hatchGap).add(Z),
                  Qe = st(ut(oe).sub(.5)).mul(n.hatchGap),
                  Le = U(-.45, -.2, rt(Q(bt(R, D(-Math.sin(Bt), Math.cos(Bt))).mul(.045), dt(oe).mul(1.7), ae)));
                return v(1).sub(U(.15, .95, Qe)).mul(Le)
              },
              xt = at(1.08, 1.1).mul(de),
              Pt = at(-.42, 6.6).mul(zn),
              Nt = tt(xt, Pt).mul(n.hatch).mul(n.hatchInk);
            it.assign(gt(it, p.ink, tt(Nt, Ot.mul(.82)).mul(I)))
          }
          _t(n.debug.greaterThan(.5), () => {
            const I = n.debug;
            it.assign(H(I.lessThan(1.5), Q(Et.div(4)), H(I.lessThan(2.5), te, H(I.lessThan(3.5), Re, Q(A.div(De - 1))))))
          });
          const Gr = H(ws, J, H(A.equal(L.glow), v(0), Ks));
          return pe(it, A.add(.5).div(De).add(Gr))
        })(),
        ht = Ll(ot, null, null, {
          type: no
        });
      return Cs(() => {
        const P = D(w.size(Zt(0))),
          R = ge().mul(P),
          q = D(rt(Q(R.mul(.03), 0)), rt(Q(R.mul(.03), 7.7))).mul(.3),
          W = v(1).add(rt(Q(R.mul(.009), 4.4)).mul(.2)),
          G = (Et, Mt, ne) => {
            const Fe = ie(R.add(q).add(D(Et, Mt).mul(ne)), D(0), P.sub(1));
            return Me(Fe)
          },
          et = Me(R),
          F = ht.load(et).level(Zt(0)),
          Y = ut(F.a),
          lt = dt(F.a).div(J),
          K = 1 / De,
          kt = (Et, Mt) => st(Et.sub((Mt + .5) / De)).lessThan(.25 / De),
          vt = Et => {
            const Mt = w.load(Et).level(Zt(0)).r,
              ne = Nn(D(Et).add(.5).div(P), Mt, this.projectionInverse);
            return H(Mt.greaterThanEqual(.99999), v(1e9), ne.z.negate())
          },
          jt = vt(et),
          Tt = Y.lessThan(K),
          Ct = Et => kt(Et, L.sand).or(kt(Et, L.moss)),
          Rt = Et => kt(Et, L.range).or(kt(Et, L.rangeShade));
        let Gt = v(0),
          he = v(0);
        for (const [Et, Mt] of [
            [1, 0],
            [.75, .75],
            [0, 1],
            [-.75, .75],
            [-1, 0],
            [-.75, -.75],
            [0, -1],
            [.75, -.75]
          ]) {
          const ne = G(Et, Mt, n.lineWidth.mul(W)),
            Fe = ht.load(ne).level(Zt(0)),
            Kt = ut(Fe.a),
            je = ct(.5 / De, st(Kt.sub(Y))),
            ee = Ct(Kt).and(Ct(Y)).or(Rt(Kt).and(Rt(Y))),
            be = H(Kt.lessThan(K), je, ct(.5 / De, Kt.sub(Y)));
          Gt = Gt.add(H(ee, v(0), be));
          const Je = G(Et, Mt, n.lineWidth.mul(n.outline).mul(W)),
            us = vt(Je);
          he = he.add(ct(n.silhouette, us.sub(jt).div(tt(jt, 1))))
        }
        const $e = kt(Y, L.haze),
          ds = tt(U(.4, 2.2, Gt), U(.4, 2.2, he).mul(ct(lt, .999)).mul(H($e, v(0), v(1)))),
          Te = H(Tt, v(0), ds),
          Ce = C(jt),
          Re = nt(p.ink, F.rgb.mul(.42), tt(Ce.mul(.85), lt.mul(.8))),
          te = gt(F.rgb, Re, Te.mul(n.lineInk).mul(v(1).sub(lt.mul(.3)))),
          Ie = rt(Q(R.mul(D(.7, .7)), 3.3)).mul(.5).add(rt(Q(R.mul(.45), 9.1)).mul(.5));
        return pe(te.mul(v(1).add(Ie.mul(n.grain))), 1)
      })()
    });
    this.patch = t;
    const e = t.stage.camera;
    this.eye = O(e.position), this.world = O(e.matrixWorld), this.projectionInverse = O(e.projectionMatrixInverse)
  }
  tintOf(t) {
    return this.tint[t]
  }
  tinted(t) {
    this.grade(t), this.onTinted()
  }
  usePalette(t) {
    this.style.palette = cs[t] ? t : "waste-sands", Object.assign(this.pigments, xn(this.style.palette));
    for (const e of Object.keys(this.pigments)) this.grade(e);
    this.onTinted()
  }
  seedPalette(t) {
    return Gi(t)
  }
  grade(t) {
    const e = this.tint[t].value;
    e.set(this.pigments[t]);
    const s = Math.max(0, this.dusk),
      n = Math.max(0, this.night);
    if (s <= 0 && n <= 0) return;
    if (jd.has(t)) {
      t === "window" && e.lerp(Ae.lamp.set(this.pigments.glow), n);
      return
    }
    const o = Ed[t];
    if (o) {
      e.lerp(Ae.a.set(o[0]), s * .7), e.lerp(Ae.b.set(o[1]), n);
      return
    }
    if (e.multiply(Ae.a.setRGB(1, 1 - .14 * s, 1 - .3 * s)), n > 0) {
      const i = e.r * .2126 + e.g * .7152 + e.b * .0722;
      Ae.b.setRGB(i, i, i), e.lerp(Ae.b, .35 * n), e.multiply(Ae.a.setRGB(1 - .78 * n, 1 - .74 * n, 1 - .5 * n)), e.lerp(Ae.b.set("#1c2350"), .3 * n)
    }
  }
  heightsChanged() {
    this.heights && (this.heights.needsUpdate = !0), this.floorSoon()
  }
  floorSoon() {
    this.floorDue = performance.now() + 300
  }
  makeFloor() {
    const t = this.patch.view,
      e = this.patch.board;
    if (!t || !e) return;
    this.floorDue = 0, this.floorTable = t.water.table;
    const s = xd(t.surface(), t.heightSide, e.size);
    this.floor = s;
    let n = 1 / 0;
    for (const l of s.heights) n = Math.min(n, l);
    this.floorBase.value = n;
    const o = this.floorTex,
      i = o && o.image.width === s.side ? o.image.data : new Uint16Array(s.side * s.side * 2);
    for (let l = 0; l < s.heights.length; l++) i[l * 2] = eo.toHalfFloat(s.heights[l] - n), i[l * 2 + 1] = eo.toHalfFloat(s.hollow[l]);
    if (o && o.image.data === i) {
      o.needsUpdate = !0;
      return
    }
    o == null || o.dispose();
    const r = new so(i, s.side, s.side, xl, no);
    r.minFilter = r.magFilter = Ml, r.generateMipmaps = !1, r.needsUpdate = !0, this.floorTex = r
  }
  compose(t, e) {
    const s = this.placed,
      n = e < .5 ? -1 : 1,
      o = i => {
        const r = Math.sin((e + i) * 91.7) * 43758.5453;
        return r - Math.floor(r)
      };
    s.moonBearing.value = t + n * (.12 + o(1) * .12), s.moonHigh.value = .032 + o(2) * .022, s.mesaBearing.value = t - n * (.08 + o(3) * .18), s.spireBearing.value = s.mesaBearing.value + n * (.04 + o(4) * .08), s.mesaHigh.value = .035 + o(5) * .03, s.grain.value.set(Math.sin(t), Math.cos(t))
  }
  update(t = 0) {
    const e = this.patch.view;
    if (!e) return;
    const s = e.sun,
      n = this.sun.value.copy(s.position).sub(s.target.position).normalize(),
      o = u => u.r * .2126 + u.g * .7152 + u.b * .0722,
      i = (o(s.color) * s.intensity * Math.max(n.y, 0) + o(e.sky.color) * e.sky.intensity) / Math.PI;
    this.lightScale.value = Math.min(2, Math.max(.02, i / Td));
    const r = this.patch.sky,
      l = 1 - Math.min(1, Math.max(0, r.sunUp / .26)),
      c = r.night;
    if (Math.abs(l - this.dusk) > .004 || Math.abs(c - this.night) > .004) {
      this.dusk = l, this.night = c;
      for (const u of Object.keys(this.pigments)) this.grade(u)
    }
    const d = this.patch.stage.camera;
    this.tanHalf.value = Math.tan(d.fov * Math.PI / 360);
    const h = this.patch.board;
    if (h) {
      const u = x => Math.min(Math.max(x, 0), h.size),
        m = d.position.y - h.height(u(d.position.x), u(d.position.z));
      this.reach.value = Math.max(1, m / zd);
      const g = performance.now();
      Math.abs(e.water.table - this.floorTable) > .05 && !this.floorDue && this.floorSoon(), this.floorDue && g >= this.floorDue && this.makeFloor();
      const y = this.patch.clouds.settings,
        w = y.wind * Math.PI / 180,
        p = y.speed * this.look.mistDrift.value * t,
        k = this.drift.value;
      if (k.x = (k.x + Math.cos(w) * p) % 1e5, k.y = (k.y + Math.sin(w) * p) % 1e5, this.floor) {
        const x = u(d.position.x),
          T = u(d.position.z),
          S = this.look,
          M = S.mistOpen.value,
          z = Math.min(1, Io(this.floor, h.size, x, T, "hollow") / Math.max(1, S.mistHollow.value)),
          j = z * z * (3 - 2 * z),
          $ = Io(this.floor, h.size, x, T) + this.weather.mist.value * (M + (1 - M) * j);
        this.eyeOverMist.value = d.position.y - $
      }
    }
  }
  dispose() {
    var t, e;
    (t = this.heights) == null || t.dispose(), this.heights = null, (e = this.floorTex) == null || e.dispose(), this.floorTex = null, this.floor = null
  }
}
const Yi = {
  adaptiveResolution: !0,
  pixelRatio: 1.25,
  minPixelRatio: .75
};
class Nd extends Gc {
  constructor(t) {
    super(t, Yi, {
      byMean: !0
    })
  }
}
const Ad = {
  hull: wt.craft,
  glass: wt.glass,
  metal: wt.mast,
  shell: wt.dome,
  rust: wt.wreck,
  smoke: wt.puff,
  light: wt.glow,
  stone: wt.rock,
  crystal: wt.crystal,
  bone: wt.bone,
  cloth: wt.cloak,
  accent: wt.accent,
  plant: wt.plant,
  hide: wt.hide
};

function hn() {
  const a = new Map;
  return t => {
    const e = Ad[t];
    let s = a.get(e);
    return s || (s = new wi({
      roughness: 1,
      metalness: 0
    }), s.color = new Jt().setRGB(e / Ki, 0, 1), a.set(e, s)), s
  }
}
const Wn = {
  "Square blocks": "blocks",
  "Gourd houses": "pods",
  Domes: "domes",
  "Pods on stilts": "stilts",
  Tents: "tents",
  "A mix": "mixed"
};

function Pd() {
  return {
    mix: .3,
    apart: 130,
    crowd: 45,
    most: 2,
    steadHomes: "mixed",
    villageHomes: "mixed",
    townHomes: "mixed",
    size: 1.15,
    townTowers: 2,
    villageTowers: 1,
    towers: 1.5,
    room: 150,
    works: !0,
    marks: !0,
    pylons: 320,
    plants: .3,
    plantSize: .8,
    by: .25,
    squares: 1
  }
}
const $s = 100,
  Fo = [
    ["block-house", .34],
    ["step-house", .27],
    ["slab-house", .17],
    ["pod-house", .07],
    ["tent", .07],
    ["dome", .04],
    ["stilt-pod", .02],
    ["tower-house", .02]
  ],
  Hd = 6,
  Cd = {
    blocks: "block-house",
    pods: "pod-house",
    domes: "dome",
    stilts: "stilt-pod",
    tents: "tent"
  },
  Oo = [
    ["banner", 1.2],
    ["beast", 1],
    ["dish", .6],
    ["cairn", 1.3],
    ["walker", .8],
    ["campfire", 1],
    ["bulb-plant", 1.4]
  ],
  Rd = {
    banner: [2, 1.2],
    beast: [4, 1],
    walker: [5, .8]
  },
  Id = .6,
  Fd = new Set(["granary", "store", "seedStore", "mill", "kiln", "cookhouse", "smokehouse", "pressShed"]),
  Bo = a => 1 - (1 - Math.min(1, Math.max(0, a))) ** 3;
class Od {
  constructor(t) {
    b(this, "group", new Ze);
    b(this, "settings", Pd());
    b(this, "kit", new va(hn()));
    b(this, "owners", new Map);
    b(this, "batches", new Map);
    b(this, "radii", new Map);
    b(this, "dirty", !0);
    b(this, "roadsVersion", -1);
    b(this, "layout", null);
    b(this, "towers", new Map);
    b(this, "squares", new Map);
    b(this, "claims", new Map);
    b(this, "grid", new Map);
    b(this, "m", new Cl);
    b(this, "q", new Rl);
    b(this, "p", new pt);
    b(this, "s", new pt);
    b(this, "up", new pt(0, 1, 0));
    b(this, "probe", new Il);
    this.height = t, this.group.name = "the kit on the board"
  }
  redress() {
    this.owners.clear(), this.claims.clear(), this.grid.clear(), this.layout = null, this.roadsVersion = -1, this.dirty = !0
  }
  regrade() {
    for (const t of this.owners.values())
      for (const e of t.stands) e.y = this.groundFor(e);
    this.dirty = !0
  }
  steadTakes(t, e, s) {
    return !!this.steadClaim(t, e, s).piece
  }
  townTakes(t, e, s, n) {
    return !!this.townClaim(t, e, s, n).piece
  }
  steadClaim(t, e, s) {
    const n = t.metres ?? Ps,
      o = t.x + e.at[0] - n / 2,
      i = t.z + e.at[1] - n / 2;
    return this.claim(`s${t.id}`, s, o, i, this.share(e, 1), r => this.pieceFor(e, this.settings.steadHomes, r, !!t.fieldsOnly))
  }
  townClaim(t, e, s, n) {
    var h;
    this.planFor(t);
    const o = this.settings,
      i = `t${e.key}`,
      [r, l] = s.at,
      c = e.lot,
      d = e.square;
    if (c) {
      const u = c.density >= 2.5,
        m = u ? o.townHomes : o.villageHomes,
        g = this.towers.get(c.key);
      if (n === 0 && g !== void 0) {
        const y = Math.max(1, u ? o.townTowers : o.villageTowers),
          w = o.towers * (u ? 1.15 - .35 * g / y : .85);
        return this.claim(i, n, r, l, 1, p => ["tower-house", Math.floor(p() * 64), w], !0)
      }
      return this.claim(i, n, r, l, this.share(s, Id), y => n === 0 && c.use !== "home" && c.use !== "terrace" ? this.lotPiece(c.use, m, y) : this.pieceFor(s, m, y, !1))
    }
    if (d) {
      const u = d.stalls.length,
        m = n === u && ((h = this.squares.get(d.key)) == null ? void 0 : h.centre);
      return m ? this.claim(i, n, r, l, 1, () => [m, n, 1], !0) : this.claim(i, n, r, l, this.share(s, .5), g => n < u ? ["tent", Math.floor(g() * 64), 1] : [g() < .6 ? "obelisk" : "cairn", Math.floor(g() * 64), 1])
    }
    return {
      piece: null,
      x: r,
      z: l
    }
  }
  share(t, e) {
    const s = this.settings.mix;
    return Fd.has(t.kind) ? Math.min(1, s * 1.5) : t.kind === "shrine" ? Math.min(1, s * 1.8) : s * e
  }
  claim(t, e, s, n, o, i, r = !1) {
    const l = `${t}:${e}`,
      c = this.claims.get(l);
    if (c) return c;
    let d = null;
    if (r || rn(on(t), e, 3) < o) {
      const u = i(Se(on(l)));
      (r || this.roomFor(u[0], s, n)) && (d = u)
    }
    const h = {
      piece: d,
      x: s,
      z: n
    };
    if (this.claims.set(l, h), d) {
      const u = `${Math.floor(s/$s)},${Math.floor(n/$s)}`;
      let m = this.grid.get(u);
      m || this.grid.set(u, m = []), m.push({
        name: d[0],
        x: s,
        z: n
      })
    }
    return h
  }
  roomFor(t, e, s) {
    const n = this.settings,
      o = Math.max(n.apart, n.crowd),
      i = Math.floor(e / $s),
      r = Math.floor(s / $s),
      l = Math.ceil(o / $s);
    let c = 0;
    for (let d = i - l; d <= i + l; d++)
      for (let h = r - l; h <= r + l; h++)
        for (const u of this.grid.get(`${d},${h}`) ?? []) {
          const m = Math.hypot(u.x - e, u.z - s);
          if (u.name === t && m < n.apart || m < n.crowd && ++c >= n.most) return !1
        }
    return !0
  }
  takesTree(t, e) {
    return rn(Math.round(t * 10), Math.round(e * 10), 7) < this.settings.plants
  }
  update(t, e, s) {
    for (const o of this.owners.values()) o.seen = !1;
    let n = !1;
    if (s.version !== this.roadsVersion) {
      if (this.roadsVersion = s.version, this.owners.clear(), this.settings.pylons > 0)
        for (const o of s.roads.values()) {
          if (o.kind !== "road") continue;
          const i = this.forRoad(o.points, o.bridge);
          i.stands.length && this.owners.set(`r${o.id}`, i)
        }
      this.dirty = !0
    }
    if (e.last !== this.layout) {
      this.planFor(e);
      for (const o of [...this.owners.keys()]) o.startsWith("t") && this.owners.delete(o)
    }
    for (const o of t.steads.values()) {
      if (!o.plan) continue;
      const i = `s${o.id}`;
      let r = this.owners.get(i);
      r || (r = this.forStead(o, t), this.owners.set(i, r)), r.seen = !0;
      const l = t.grownAt(o);
      r.grow = d => Bo((l - d.at) / d.rise);
      let c = 0;
      for (const d of r.stands) c = Math.max(c, d.at + d.rise);
      (o.going || l < c) && (n = !0)
    }
    for (const {
        spot: o,
        grown: i
      }
      of e.standing()) {
      const r = `t${o.key}`;
      let l = this.owners.get(r);
      l || (l = this.forSpot(o, e, s), this.owners.set(r, l)), l.seen = !0, l.grow = c => Bo(i * 1.6 - c.at), i < 1 && (n = !0)
    }
    for (const [o, i] of this.owners) i.seen || o.startsWith("r") || (this.owners.delete(o), this.dirty = !0);
    (n || this.dirty) && this.draw()
  }
  count() {
    let t = 0;
    for (const e of this.owners.values()) t += e.stands.length;
    return t
  }
  pieces() {
    const t = [];
    for (const [e, s] of this.owners)
      if (!e.startsWith("r"))
        for (const n of s.stands) t.push({
          name: n.name,
          x: n.x,
          z: n.z,
          tall: n.tall
        });
    return t
  }
  planFor(t) {
    var c, d;
    if (t.last === this.layout) return;
    this.layout = t.last, this.towers.clear(), this.squares.clear();
    const e = this.settings,
      s = e.room,
      n = [],
      o = (h, u, m = s) => n.every(([g, y]) => Math.hypot(g - h, y - u) >= m),
      i = ((c = t.last) == null ? void 0 : c.lots) ?? [],
      r = ((d = t.last) == null ? void 0 : d.squares) ?? [],
      l = [...t.places()].sort((h, u) => h.kind === u.kind ? 0 : h.kind === "town" ? -1 : 1);
    for (const h of l) {
      const u = h.kind === "town",
        [m, g] = h.at,
        y = M => Math.hypot(M[0] - m, M[1] - g),
        w = i.filter(M => M.place === h.key && Bd(M)).sort((M, z) => y(M.at) - y(z.at)),
        p = u ? e.townTowers : e.villageTowers;
      let k = 0;
      for (const M of w) {
        if (k >= p || y(M.at) > h.reach * .5) break;
        o(M.at[0], M.at[1], s * .5) && (this.towers.set(M.key, k++), n.push([M.at[0], M.at[1]]))
      }
      if (!e.marks) continue;
      const x = r.filter(M => y(M.at) < h.reach).sort((M, z) => y(M.at) - y(z.at)),
        T = x.find(M => M.kind === "market");
      u && T && o(T.at[0], T.at[1], s * .6) && (this.squares.set(T.key, {
        centre: "ziggurat",
        pad: 0
      }), n.push([T.at[0], T.at[1]]));
      const S = x.find(M => M !== T && o(M.at[0], M.at[1], s * .8));
      S && !u && (this.squares.set(S.key, {
        mast: 0
      }), n.push([S.at[0], S.at[1]]))
    }
  }
  forStead(t, e) {
    const s = t.plan,
      n = t.metres ?? Ps,
      o = Se(t.id * 7919 + 13),
      i = this.settings,
      r = [],
      l = (c, d) => [t.x + c - n / 2, t.z + d - n / 2];
    if (s.buildings.forEach((c, d) => {
        const {
          piece: h,
          x: u,
          z: m
        } = this.steadClaim(t, c, d);
        h && r.push(this.stand(h, u, m, this.yawOf(c, o), c, h[2], o, {
          at: ys.first + d * ys.each
        }))
      }), s.house && rn(t.id, 11, 5) < i.by) {
      const [c, d] = l(s.house[0], s.house[1]), h = s.buildings.map(g => l(g.at[0], g.at[1]));
      let u = null,
        m = 0;
      for (let g = 0; g < 8; g++) {
        const y = g / 8 * Math.PI * 2 + o() * .4,
          w = 12 + o() * 8,
          p = c + Math.sin(y) * w,
          k = d + Math.cos(y) * w;
        let x = 1 / 0;
        for (const [T, S] of h) x = Math.min(x, Math.hypot(T - p, S - k));
        x > m && ([u, m] = [
          [p, k], x
        ])
      }
      if (u && m > 7) {
        const [g, y] = Oo[Math.floor(o() * Oo.length)], w = Ve[g].natural;
        r.push(this.stand([g, Math.floor(o() * 64), 1], u[0], u[1], o() * Math.PI * 2, null, 1, o, {
          at: ys.first + s.buildings.length * ys.each,
          scale: y * 1
        }))
      }
    }
    return t.trees.forEach((c, d) => {
      c.cut || !this.takesTree(c.x, c.z) || r.push(this.plant(c.x, c.z, c.height, c.turn, o, {
        at: e.treesFrom(t, d),
        rise: .7
      }))
    }), {
      stands: r,
      seen: !0,
      grow: () => 1
    }
  }
  forSpot(t, e, s) {
    const n = Se(on(t.key)),
      o = [],
      i = t.lot;
    i && [i.building, ...i.extras].forEach((c, d) => {
      const {
        piece: h
      } = this.townClaim(e, t, c, d);
      h && o.push(this.stand(h, c.at[0], c.at[1], this.yawOf(c, n), c, h[2], n, {
        at: d * .12
      }))
    });
    for (const l of t.trees) {
      const [c, d] = l.at;
      this.takesTree(c, d) && (s.covers(c, d, Math.min(2, l.crown * .4)) || o.push(this.plant(c, d, l.height, c * .37, n, {
        at: .2 + n() * .3
      })))
    }
    const r = t.square;
    return r && (this.squarePieces(t, r, e, n, o), this.squareLife(r, s, o)), {
      stands: o,
      seen: !0,
      grow: () => 1
    }
  }
  squarePieces(t, e, s, n, o) {
    const i = this.squares.get(e.key),
      r = e.stalls.length;
    [...e.stalls, ...e.marks].forEach((h, u) => {
      const {
        piece: m
      } = this.townClaim(s, t, h, u);
      if (!m) return;
      const g = u < r || u === r && !!(i != null && i.centre);
      o.push(this.stand(m, h.at[0], h.at[1], this.yawOf(h, n), g ? h : null, 1, n, {
        at: u < r ? n() * .3 : .1 + (u - r) * .1,
        scale: g ? void 0 : 1.2
      }))
    });
    const [l, c] = e.at, d = n() * Math.PI * 2;
    if ((i == null ? void 0 : i.pad) !== void 0) {
      const h = e.radius * .75;
      o.push(this.stand(["landing-pad", 0, 1], l + Math.sin(d) * h, c + Math.cos(d) * h, d, null, 1, n, {
        at: .3,
        scale: 1
      }))
    }
    if ((i == null ? void 0 : i.mast) !== void 0) {
      const h = e.radius * .4;
      o.push(this.stand(["mast", 0, 1], l + Math.sin(d) * h, c + Math.cos(d) * h, d, null, 1, n, {
        at: .3,
        scale: .85
      }))
    }
  }
  squareLife(t, e, s) {
    const n = this.settings.squares;
    if (n <= 0) return;
    const o = Se(on(`${t.key}:life`)),
      [i, r] = t.at,
      l = u => {
        const m = u * n;
        return Math.floor(m) + (o() < m % 1 ? 1 : 0)
      },
      c = t.kind === "market" ? [
        ["banner", l(2)],
        ["beast", l(1.6)],
        ["walker", l(.35)]
      ] : t.kind === "green" ? [
        ["banner", l(1)],
        ["beast", l(.7)]
      ] : [
        ["banner", l(.35)]
      ],
      d = [...[...t.stalls, ...t.marks].map(u => [u.at[0], u.at[1], Math.max(u.width, u.depth) / 2 + 3]), ...t.props.map(u => [u.at[0], u.at[1], 3]), ...t.trees.map(u => [u.at[0], u.at[1], Math.max(2, u.crown * .5)]), ...s.map(u => [u.x, u.z, 6])],
      h = (u, m, g, y) => (y || !e.covers(u, m, g)) && d.every(([w, p, k]) => Math.hypot(w - u, p - m) > k + g);
    for (const [u, m] of c) {
      const [g, y] = Rd[u];
      for (let w = 0; w < m; w++) {
        const p = u === "banner";
        for (let k = 0; k < 16; k++) {
          const x = o() * Math.PI * 2,
            T = t.radius * (p ? .88 + o() * .17 : .25 + o() * .55),
            S = i + Math.sin(x) * T,
            M = r + Math.cos(x) * T;
          if (!h(S, M, g, !p)) continue;
          const z = u === "walker" ? x + Math.PI : x + Math.PI / 2;
          s.push(this.stand([u, Math.floor(o() * 64), 1], S, M, z + (o() - .5) * .4, null, 1, o, {
            at: .45 + o() * .35,
            scale: y
          })), d.push([S, M, g]);
          break
        }
      }
    }
  }
  forRoad(t, e) {
    var r;
    const s = this.settings.pylons,
      n = [],
      o = Se(t.length * 31 + Math.round(((r = t[0]) == null ? void 0 : r[0]) ?? 0));
    let i = s * .5;
    for (let l = 1; l < t.length; l++) {
      const [c, d] = t[l - 1], [h, u] = t[l], m = Math.hypot(h - c, u - d);
      if (i += m, i < s || e[l] || e[l - 1]) continue;
      i = 0;
      const g = -(u - d) / (m || 1),
        y = (h - c) / (m || 1);
      n.push(this.stand(["pylon", 0, 1], h + g * 11, u + y * 11, Math.atan2(g, y), null, 1, o, {
        at: 0,
        scale: .55
      }))
    }
    return {
      stands: n,
      seen: !0,
      grow: () => 1
    }
  }
  pieceFor(t, e, s, n) {
    const o = Math.floor(s() * 64),
      i = this.settings.works;
    switch (t.kind) {
      case "house":
      case "verandaHouse":
      case "longhouse":
      case "roundhouse":
        return this.home(e, s);
      case "stiltHouse":
      case "raftHouse":
      case "treeHouse":
        return s() < .3 ? ["stilt-pod", o, 1] : ["step-house", o, 1];
      case "mill":
        return i ? ["wind-catcher", 0, 1] : ["tent", o, 1];
      case "granary":
      case "store":
      case "seedStore":
        return i ? s() < .4 ? ["tank", 0, 1] : ["block-house", o, .8] : ["tent", o, 1];
      case "smokehouse":
      case "kiln":
        return i ? ["pump-house", o, 1] : ["tent", o, 1];
      case "cookhouse":
      case "pressShed":
        return ["block-house", o, .75];
      case "lookout":
      case "canopyPlatform":
        return ["dish", 0, 1];
      case "nursery":
      case "researchHut":
        return s() < .4 ? ["dome", 0, 1] : ["slab-house", o, .7];
      case "shrine":
        return s() < .5 ? ["obelisk", o, 1] : ["cairn", o, 1];
      case "shelter":
        return n && i ? ["wind-catcher", 0, 1] : ["tent", o, 1];
      default:
        return ["tent", o, 1]
    }
  }
  lotPiece(t, e, s) {
    const n = Math.floor(s() * 64),
      o = this.settings.works,
      i = s();
    switch (t) {
      case "work":
        return o ? i < .2 ? ["pump-house", n, 1] : i < .45 ? ["wind-catcher", 0, 1] : ["block-house", n, .9] : ["tent", n, 1];
      case "store":
        return o ? i < .4 ? ["tank", 0, 1] : ["step-house", n, .85] : ["tent", n, 1];
      case "mill":
        return o ? ["wind-catcher", 0, 1] : ["tent", n, 1];
      case "civic":
        return i < .3 ? ["dome", 0, 1.2] : ["slab-house", n, 1.1];
      default:
        return this.home(e, s)
    }
  }
  home(t, e) {
    const s = Math.floor(e() * 64);
    let n;
    if (t !== "mixed" && e() < .72) n = Cd[t];
    else {
      let o = e();
      n = Fo[0][0];
      for (const [i, r] of Fo)
        if ((o -= r) < 0) {
          n = i;
          break
        }
    }
    return [n, s, n === "tower-house" ? .45 + e() * .2 : 1]
  }
  yawOf(t, e) {
    return Math.PI / 2 - t.angle + (e() - .5) * .25
  }
  stand([t, e], s, n, o, i, r, l, c) {
    const d = Ve[t].natural,
      h = typeof d == "number" ? d : d[0];
    let u = h * (c.scale ?? 1);
    if (i) {
      const g = Math.max(i.width, i.depth) / 2 * this.settings.size,
        y = this.radiusOf(t, e);
      u = Math.min(Math.max(g / y, h * .55), h * 2.4), u *= .88 + l() * .24
    }
    const m = {
      name: t,
      k: e,
      x: s,
      z: n,
      y: 0,
      yaw: o,
      scale: u,
      tall: r,
      at: c.at,
      rise: c.rise ?? ys.rise,
      smokes: t === "campfire" || rn(Math.round(s), Math.round(n), 13) < 1 / Hd
    };
    return m.y = this.groundFor(m), m
  }
  plant(t, e, s, n, o, i) {
    const r = o(),
      l = r < .45 ? "stalk-tree" : r < .8 ? "bulb-plant" : "paddle-plant",
      c = Math.floor(o() * 64),
      d = this.kit.foot(l, c).tall || 1,
      h = Math.min(Math.max(s * this.settings.plantSize / d, .3), 6) * (.85 + o() * .3),
      u = {
        name: l,
        k: c,
        x: t,
        z: e,
        y: 0,
        yaw: n,
        scale: h,
        tall: 1,
        at: i.at,
        rise: i.rise ?? .7,
        smokes: !1
      };
    return u.y = this.groundFor(u), u
  }
  radiusOf(t, e) {
    const s = `${t}:${e%Ve[t].variants}`;
    let n = this.radii.get(s);
    if (n === void 0) {
      const o = this.kit.foot(t, e);
      n = 0;
      for (const [i, r] of o.rim) n = Math.max(n, Math.hypot(i, r));
      n > .01 || (n = 1), this.radii.set(s, n)
    }
    return n
  }
  groundFor(t) {
    const e = this.probe;
    return e.position.set(t.x, 0, t.z), e.rotation.set(0, t.yaw, 0), e.scale.setScalar(t.scale), Si(this.kit.foot(t.name, t.k), e, this.height).lo
  }
  batchFor(t, e, s) {
    const n = e % Ve[t].variants,
      o = `${t}:${n}${s?"":":still"}`;
    let i = this.batches.get(o);
    return i || (i = {
      roles: Object.entries(Fc(this.kit.shape(t, n))).filter(([l]) => s || l !== "smoke"),
      meshes: []
    }, this.batches.set(o, i)), i
  }
  draw() {
    this.dirty = !1;
    const t = new Map;
    for (const e of this.owners.values())
      for (const s of e.stands) {
        const n = e.grow(s);
        if (n <= .002) continue;
        const o = this.batchFor(s.name, s.k, s.smokes);
        let i = t.get(o);
        i || t.set(o, i = []), i.push({
          s,
          g: n
        })
      }
    for (const e of this.batches.values()) {
      const s = t.get(e) ?? [];
      if (!e.meshes.length || e.meshes[0].instanceMatrix.count < s.length) {
        const n = Math.max(16, 2 ** Math.ceil(Math.log2(s.length + 1)));
        for (const o of e.meshes) o.removeFromParent(), o.dispose();
        e.meshes = e.roles.map(([o, i]) => {
          const r = new Fl(i, this.kit.dress(o), n);
          return r.castShadow = !0, r.receiveShadow = !0, r.frustumCulled = !1, this.group.add(r), r
        })
      }
      s.forEach(({
        s: n,
        g: o
      }, i) => {
        const r = n.scale * (.55 + .45 * o);
        this.s.set(r, n.scale * n.tall * o, r), this.q.setFromAxisAngle(this.up, n.yaw), this.m.compose(this.p.set(n.x, n.y, n.z), this.q, this.s);
        for (const l of e.meshes) l.setMatrixAt(i, this.m)
      });
      for (const n of e.meshes) n.count = s.length, n.visible = s.length > 0, n.instanceMatrix.needsUpdate = !0
    }
  }
  dispose() {
    for (const t of this.batches.values()) {
      for (const e of t.meshes) e.dispose();
      for (const [, e] of t.roles) e.dispose()
    }
    this.batches.clear(), this.kit.dispose()
  }
}

function Bd(a) {
  return a.use === "home" || a.use === "terrace" || a.use === "inn"
}

function on(a) {
  let t = 2166136261;
  for (let e = 0; e < a.length; e++) t = Math.imul(t ^ a.charCodeAt(e), 16777619);
  return t >>> 0
}

function rn(a, t, e) {
  let s = Math.imul(a ^ 2654435769, 2246822507) ^ Math.imul(t + 1663821227, 3266489909);
  return s = Math.imul(s ^ s >>> 15, 739982445) ^ Math.imul(e + 668265263, 374761393), s ^= s >>> 13, s = Math.imul(s, 1540483477), s ^= s >>> 15, (s >>> 0) / 4294967296
}
const qo = {
  woods: {
    groves: 2,
    size: 240,
    hills: .32,
    hillFrom: 70,
    hillFull: 130,
    patches: .38
  },
  forest: {
    open: .22
  }
};

function qd() {
  const a = {
      ...Yt
    },
    t = {
      open: Cn.open
    };
  return Object.assign(Yt, qo.woods), Object.assign(Cn, qo.forest), () => {
    Object.assign(Yt, a), Object.assign(Cn, t)
  }
}
const Dd = .6 * Math.PI / 180,
  Wd = ["look", "rotate", "road", "homestead", "hamlet", "fields", "village", "town", "woods", "air", "kit", "connect", "erase"],
  Do = {
    look: "look",
    rotate: "look",
    road: "road",
    connect: "road",
    homestead: "homesteads",
    hamlet: "homesteads",
    fields: "homesteads",
    village: "town",
    town: "town",
    woods: "forest",
    air: "forest",
    kit: "forest",
    erase: "erase"
  };
class Gd extends vc {
  constructor(e, s) {
    const n = qd();
    super(e, s);
    b(this, "brush", null);
    b(this, "print");
    b(this, "over", new Ol);
    b(this, "heightsDirty", !1);
    b(this, "sunWas", new pt);
    b(this, "sunShadowed", new pt);
    b(this, "sunNow", new pt);
    b(this, "moreTrees");
    b(this, "dress");
    b(this, "aloft");
    b(this, "about");
    b(this, "strewn");
    b(this, "controls");
    b(this, "ghosts");
    b(this, "tool", "look");
    b(this, "instruments");
    b(this, "film");
    b(this, "resolution");
    b(this, "history", new jh);
    b(this, "forestBrush", {
      each: .1
    });
    b(this, "labels");
    b(this, "lastSpeed", 1);
    b(this, "sizing", {
      until: 0,
      at: null
    });
    b(this, "spaceHeld", !1);
    b(this, "altHeld", !1);
    b(this, "connectFrom", null);
    b(this, "hover", null);
    b(this, "stroke", null);
    b(this, "drawing", null);
    b(this, "paletteSeed", null);
    b(this, "photo", !1);
    this.moreTrees = n, e.renderer.toneMapping = Bl, this.air.settings.on = !1, this.sky.setFog(!1), this.clouds.settings.on = !1, this.over.name = "over the print", this.print = new Ld(this), this.resolution = new Nd(e.renderer), this.dress = new Od((o, i) => {
      var r;
      return ((r = this.board) == null ? void 0 : r.height(o, i)) ?? 0
    }), e.scene.add(this.dress.group), this.aloft = new Ei((o, i) => {
      var r;
      return ((r = this.board) == null ? void 0 : r.height(o, i)) ?? 0
    }, ji(), hn()), e.scene.add(this.aloft.group), this.about = new nh((o, i) => {
      var r;
      return ((r = this.board) == null ? void 0 : r.height(o, i)) ?? 0
    }, this.aloft.settings, hn()), e.scene.add(this.about.air.group), this.strewn = new rh((o, i) => {
      var r;
      return ((r = this.board) == null ? void 0 : r.height(o, i)) ?? 0
    }, Ni(), hn()), e.scene.add(this.strewn.group), this.clouds.picture = o => this.picture(o), this.controls = new xc({
      canvas: e.canvas,
      camera: () => this.camera,
      looking: () => this.tool === "look" || this.spaceHeld,
      rotating: () => this.tool === "rotate" && !this.spaceHeld,
      pixelRatio: () => e.renderer.getPixelRatio(),
      pick: o => Jc(o, [this.strewn.group, this.dress.group])
    }), this.over.add(this.controls.gizmo.group), this.labels = new wd(e), this.ghosts = new gd(this, {
      groups: () => this.groups.values(),
      connectFrom: () => this.connectFrom,
      drawing: () => this.drawing,
      builtNear: (o, i, r) => this.builtNear(o, i, r),
      pressing: () => !!this.stroke || !!this.drawing
    }), this.over.add(this.ghosts.group), this.instruments = new md(e, this), this.over.add(this.instruments.group), this.film = new Th(this, e.canvas.parentElement), this.listen()
  }
  steer(e) {
    this.film.update(e), !this.held && !this.film.playing && this.controls.update(e)
  }
  drawn(e) {
    this.resolution.frame(), this.showBrush(e), this.labels.update(this.labelled(), this.stage.camera), this.instruments.update(e), this.heightsDirty && (this.heightsDirty = !1, this.print.heightsChanged(), this.dress.regrade());
    const {
      steads: s,
      towns: n,
      roads: o
    } = this;
    s && n && o && this.dress.update(s, n, o), this.aloft.update(e), this.about.update(e, this.groups.values()), this.strewn.update(e), this.print.update(e), this.holdShadows()
  }
  boardShown() {
    var m;
    const {
      steads: e,
      roads: s,
      towns: n,
      judge: o,
      board: i
    } = this;
    if (!e || !s || !n || !o || !i) return;
    this.aloft.clear(), this.about.reset(), this.strewn.clear(), this.history.watch({
      steads: e,
      roads: s,
      towns: n,
      air: this.aloft,
      strewn: this.strewn,
      land: i.land,
      face: i.spec.face,
      addGroup: g => {
        const y = g;
        this.groups.set(y.id, y)
      },
      removeGroup: g => this.groups.delete(g.id),
      describe: g => {
        const y = g;
        return {
          kind: y.kind,
          name: this.nameOf(y)
        }
      }
    });
    const r = new Zc(i);
    this.brush && (this.over.remove(this.brush.ring), r.radius = this.brush.radius, r.spacing = this.brush.spacing, r.frontage = this.brush.frontage, r.style = this.brush.style, this.brush.dispose()), r.setTool(Do[this.tool]), this.brush = r, this.over.add(r.ring), this.instruments.boardShown();
    const l = s.onGrade;
    s.onGrade = g => {
      l == null || l(g), this.heightsDirty = !0
    };
    const c = this.dress;
    e.drawsOwn = (g, y, w) => !c.steadTakes(g, y, w), e.drawsTree = (g, y) => !c.takesTree(g, y), n.drawsOwn = (g, y, w) => !c.townTakes(n, g, y, w), c.redress();
    const d = this.seedOf(),
      h = this.paletteSeed;
    (h === null || h !== -1 && h !== d) && this.print.usePalette(this.ownPalette()), this.paletteSeed = d;
    const u = (m = this.camera) == null ? void 0 : m.pose;
    this.print.compose(u ? u.yaw + Math.PI : 0, this.seedOf() % 97 / 97), this.clouds.compose()
  }
  declareSky(e) {
    Mc(e, this.sky, () => {
      var s;
      return (s = this.view) == null ? void 0 : s.setHour(this.hour)
    })
  }
  redress() {
    var e, s;
    this.dress.redress(), (e = this.steads) == null || e.remake(), (s = this.towns) == null || s.remake()
  }
  holdShadows() {
    var i;
    const e = (i = this.view) == null ? void 0 : i.sun;
    if (!e) return;
    const s = e.shadow;
    s.autoUpdate = !1;
    const n = this.sunNow.copy(e.position).sub(e.target.position).normalize(),
      o = n.angleTo(this.sunWas) > 1e-6;
    this.sunWas.copy(n), (!o || n.angleTo(this.sunShadowed) > Dd) && (s.needsUpdate = !0, this.sunShadowed.copy(n))
  }
  seedOf() {
    var e;
    return ((e = this.board) == null ? void 0 : e.land.planet.spec.seed) ?? 0
  }
  choosePalette(e) {
    this.print.usePalette(e), this.paletteSeed = this.board ? this.seedOf() : -1, this.events.onChange()
  }
  ownPalette() {
    return Gi(this.seedOf())
  }
  picture(e) {
    const s = this.print.picture(e),
      n = ql(this.over, this.stage.camera),
      o = n.getTextureNode("output"),
      i = n.getTextureNode("depth"),
      r = e.getTextureNode("depth");
    return Cs(() => {
      const l = r.size(Zt(0)),
        c = Me(ge().mul(D(l))),
        d = r.load(c).level(Zt(0)).r,
        h = i.size(Zt(0)),
        u = i.load(Me(ge().mul(D(h)))).level(Zt(0)).r,
        m = u.lessThanEqual(d.add(2e-6)).or(u.greaterThanEqual(.99999)),
        g = o.sample(ge()),
        y = H(m, g.a, 0),
        w = g.rgb.div(tt(g.a, 1e-4)),
        p = Dl(w, this.sky.exposureNow);
      return pe(s.rgb.mul(y.oneMinus()).add(p.mul(y)), v(1))
    })()
  }
  grouped(e, s = !1) {
    this.history.grouped(e, s)
  }
  setPhoto(e) {
    this.photo = e, document.documentElement.classList.toggle("pm-photo", e), this.events.onChange()
  }
  setTool(e) {
    this.tool = e, this.connectFrom = null, this.brush && (this.brush.setTool(Do[e]), this.brush.note = null), this.events.onChange()
  }
  takesKit(e, s, n) {
    const {
      board: o,
      roads: i
    } = this;
    if (!o) return !1;
    for (const [r, l] of [
        [0, 0],
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1]
      ]) {
      const c = e + r * n * .8,
        d = s + l * n * .8;
      if (c < 0 || d < 0 || c > o.size || d > o.size || o.wet(c, d)) return !1
    }
    return i != null && i.near(e, s, n).length ? !1 : !this.builtNear(e, s, n + 30)
  }
  strew(e, s, n) {
    const {
      board: o,
      strewn: i
    } = this;
    if (!o) return "unfit";
    const r = i.paint(e, s, n, (l, c, d) => this.takesKit(l, c, d));
    return typeof r == "string" || (Hn(o, r.x, r.z, i.acrossOf(r) / 2, -1, !0), i.add(r)), r
  }
  reach(e = this.tool) {
    var n;
    const s = ((n = this.brush) == null ? void 0 : n.radius) ?? 160;
    switch (e) {
      case "hamlet":
        return 180;
      case "village":
        return this.settings.villageReach;
      case "town":
        return this.settings.townReach;
      case "fields":
        return this.settings.fieldsReach;
      case "connect":
      case "road":
        return 18;
      case "woods":
        return this.settings.woodsReach;
      case "erase":
        return this.settings.eraseReach;
      case "air":
        return this.aloft.settings.reach;
      case "kit":
        return this.strewn.settings.reach;
      default:
        return s
    }
  }
  dab(e, s, n) {
    var m, g, y;
    const {
      brush: o,
      steads: i,
      judge: r,
      roads: l,
      towns: c,
      forest: d,
      board: h
    } = this;
    if (!o || !i || !r || !l || !c || !d || !h) return;
    const u = (w, p) => this.builtNear(w, p, 60);
    switch (this.tool) {
      case "homestead": {
        const w = o.homesteads(e, s, r, i, l, u);
        for (const p of w) {
          const k = this.group("homestead", p.x, p.z),
            x = i.add({
              ...p,
              set: k.id
            });
          k.steads.push(x.id), this.joinNearest(k)
        }
        break
      }
      case "hamlet": {
        n && (o.note = this.hamlet(e, s));
        break
      }
      case "fields": {
        const w = this.farmland(e, s);
        if (o.note = w.note, !w.plots.length) break;
        const p = (m = w.from) == null ? void 0 : m.set;
        let k = p === void 0 ? void 0 : this.groups.get(p);
        const x = !k;
        k ?? (k = this.group("fields", ((g = w.hut) == null ? void 0 : g.x) ?? e, ((y = w.hut) == null ? void 0 : y.z) ?? s));
        const T = as(h.land.planet.spec.seed, Math.round(e), Math.round(s), 11);
        for (const S of $c(w, T, k.id)) k.steads.push(i.add(S).id);
        x && this.joinNearest(k);
        break
      }
      case "village":
      case "town": {
        const w = this.engine();
        if (!w) break;
        const p = Mi(w, this.tool, e, s, n);
        n && (o.note = p.why);
        break
      }
      case "woods": {
        const w = this.forestBrush.each;
        Hn(h, e, s, this.reach(), this.altHeld ? -.4 : w), this.altHeld || d.plant(e, s, this.reach(), !0);
        break
      }
      case "air": {
        const w = this.aloft;
        if (this.altHeld)
          for (const p of w.near(e, s, this.reach())) w.remove(p);
        else {
          const p = w.paint(e, s, as(e | 0, s | 0, w.count, 77));
          p ? w.add(p) : n && (o.note = "Too near another: they keep apart")
        }
        break
      }
      case "kit": {
        const w = this.strewn;
        if (this.altHeld) {
          for (const k of w.near(e, s, this.reach())) w.remove(k);
          break
        }
        const p = this.strew(e, s, as(e | 0, s | 0, w.count, 91));
        typeof p == "string" && n && (o.note = p === "crowded" ? "Too near another: they keep apart" : "No room there: water, a road or what’s built");
        break
      }
      case "erase": {
        const w = this.reach();
        this.settings.eraseFells && Hn(h, e, s, w, -1, !0), Sc(i, e, s, w);
        for (const p of i.near(e, s, w)) p.plots || i.remove(p.id);
        for (const p of l.near(e, s, w)) l.remove(p.id);
        for (const p of this.aloft.near(e, s, w)) this.aloft.remove(p);
        for (const p of this.strewn.near(e, s, w)) this.strewn.remove(p);
        c.paint(e, s, w, 0);
        for (const [p, k] of this.groups) Math.hypot(k.x - e, k.z - s) < w && (this.groups.delete(p), this.history.grouped(k, !0));
        break
      }
    }
    this.events.onChange()
  }
  showBrush(e) {
    var l;
    const s = this.brush;
    if (!s) return;
    s.show(null, 0);
    const n = this.hover,
      o = !Rs.includes(this.tool) && !this.spaceHeld && !this.controls.busy;
    let i = n && o ? this.pick(n.x, n.y) : null;
    !i && o && performance.now() < this.sizing.until && (i = ((l = this.camera) == null ? void 0 : l.groundAt(0, 0)) ?? null), this.sizing.at = i;
    const r = s.note;
    this.ghosts.update(e, i), s.note !== r && this.events.onChange()
  }
  pick(e, s) {
    const n = this.camera;
    if (!n) return null;
    const o = this.stage.canvas.getBoundingClientRect();
    return n.groundAt((e - o.left) / o.width * 2 - 1, -((s - o.top) / o.height) * 2 + 1)
  }
  screenshot() {
    var n;
    const e = ((n = this.board) == null ? void 0 : n.land.planet.spec.seed) ?? 0;
    this.resolution.full = !0;
    const s = this.stage.onFrame(() => {
      s(), queueMicrotask(() => {
        this.resolution.full = !1;
        const o = document.createElement("a");
        o.download = `patch-of-moebius-${e}.png`, o.href = this.stage.canvas.toDataURL("image/png"), o.click()
      })
    })
  }
  listen() {
    const e = this.stage.canvas,
      s = new Map,
      n = h => h.button === 0 && !this.spaceHeld && !h.shiftKey && !Rs.includes(this.tool),
      o = h => {
        if (e.setPointerCapture(h.pointerId), this.instruments.press(h) || this.controls.press(h)) return;
        const u = n(h);
        if (!u || (s.set(h.pointerId, {
            x: h.clientX,
            y: h.clientY,
            tool: u
          }), s.size > 1)) return;
        const m = this.pick(h.clientX, h.clientY);
        this.stroke = m, m && (this.history.begin(this.tool === "woods" && this.altHeld ? "fell" : this.tool), this.brush && (this.brush.note = null), this.tool === "road" ? this.drawing = [
          [m.x, m.z]
        ] : this.tool === "connect" ? this.pickToConnect(m.x, m.z) : this.dab(m.x, m.z, !0))
      },
      i = h => {
        var m;
        if (this.hover = {
            x: h.clientX,
            y: h.clientY
          }, this.altHeld = h.altKey, this.instruments.move(h) || this.controls.move(h)) return;
        const u = s.get(h.pointerId);
        if (!(!u || !this.camera) && (u.x = h.clientX, u.y = h.clientY, u.tool)) {
          const g = this.pick(h.clientX, h.clientY);
          if (!g) return;
          if (this.tool === "road") {
            const w = this.drawing;
            if (!w) return;
            const p = w[w.length - 1];
            Math.hypot(g.x - p[0], g.z - p[1]) > 12 && (w.push([g.x, g.z]), (m = this.roads) == null || m.preview(w));
            return
          }
          if (this.tool === "connect") return;
          const y = Math.max(20, this.reach() / 3);
          (!this.stroke || Math.hypot(this.stroke.x - g.x, this.stroke.z - g.z) > y) && (this.stroke = g, this.dab(g.x, g.z, !1));
          return
        }
      },
      r = h => {
        var u;
        if (!this.instruments.release(h) && (this.controls.release(h), !!s.delete(h.pointerId))) {
          if (this.stroke = null, this.drawing) {
            const m = this.drawing;
            this.drawing = null, (u = this.roads) == null || u.preview(null), m.length > 1 && this.layRoad(m)
          }
          this.history.end(), this.events.onChange()
        }
      },
      l = () => {
        this.hover = null, this.controls.leave()
      },
      c = h => h.preventDefault(),
      d = h => {
        if (h.code === "Space") {
          this.spaceHeld = h.type === "keydown";
          const u = h.target;
          u instanceof HTMLInputElement || u instanceof HTMLTextAreaElement || h.preventDefault()
        }
        if (this.altHeld = h.altKey, h.type === "keydown" && (h.metaKey || h.ctrlKey) && !this.held) {
          const u = h.key.toLowerCase();
          (u === "z" || u === "y") && (h.preventDefault(), u === "y" || h.shiftKey ? this.redo() : this.undo())
        }
      };
    e.addEventListener("pointerdown", o), e.addEventListener("pointermove", i), e.addEventListener("pointerup", r), e.addEventListener("pointercancel", r), e.addEventListener("pointerleave", l), e.addEventListener("contextmenu", c), window.addEventListener("keydown", d), window.addEventListener("keyup", d), this.stops.push(() => {
      e.removeEventListener("pointerdown", o), e.removeEventListener("pointermove", i), e.removeEventListener("pointerup", r), e.removeEventListener("pointercancel", r), e.removeEventListener("pointerleave", l), e.removeEventListener("contextmenu", c), window.removeEventListener("keydown", d), window.removeEventListener("keyup", d)
    })
  }
  goTo(e) {
    this.history.goTo(e), this.events.onChange()
  }
  undo() {
    this.history.undo(), this.events.onChange()
  }
  redo() {
    this.history.redo(), this.events.onChange()
  }
  layRoad(e) {
    var s, n;
    if (this.roads) {
      this.roads.addAll(e, "road");
      for (const o of ((s = this.steads) == null ? void 0 : s.steads.values()) ?? []) this.trackFor(o);
      (n = this.towns) == null || n.layout(), this.events.onChange()
    }
  }
  pickToConnect(e, s) {
    const n = this.brush,
      o = this.nearGroup(e, s, 260);
    o ? this.connectFrom ? o.id !== this.connectFrom.id && (this.connect(this.connectFrom, o), this.connectFrom = null, n && (n.note = null)) : (this.connectFrom = o, n && (n.note = "Now pick where it goes to")) : n && (n.note = "Pick a homestead, a hamlet, a village or a town"), this.events.onChange()
  }
  dispose() {
    var e;
    this.labels.dispose(), this.film.dispose(), this.instruments.dispose(), document.documentElement.classList.remove("pm-photo"), this.controls.dispose(), (e = this.brush) == null || e.dispose(), this.ghosts.dispose(), this.print.dispose(), this.dress.dispose(), this.aloft.dispose(), this.strewn.dispose(), this.about.dispose(), this.moreTrees(), super.dispose()
  }
}
const ce = {
    homestead: {
      min: 40,
      max: 800,
      name: "Homestead"
    },
    fields: {
      min: 30,
      max: 600,
      name: "Fields"
    },
    village: {
      min: 80,
      max: 800,
      name: "Village"
    },
    town: {
      min: 80,
      max: 1e3,
      name: "Town"
    },
    woods: {
      min: 20,
      max: 800,
      name: "Forest"
    },
    air: {
      min: 60,
      max: 900,
      name: "Air"
    },
    kit: {
      min: 60,
      max: 900,
      name: "Kit"
    },
    erase: {
      min: 15,
      max: 600,
      name: "Erase"
    }
  },
  pn = 1.25,
  Kd = 900,
  Ud = 1.07,
  Ue = a => Object.prototype.hasOwnProperty.call(ce, a);

function gn(a) {
  return a < 100 ? Math.round(a) : a < 300 ? Math.round(a / 5) * 5 : Math.round(a / 10) * 10
}
const Zi = (a, t) => Math.min(ce[a].max, Math.max(ce[a].min, t)),
  ca = Zi,
  Ns = (a, t) => a.reach(t);

function Wo(a, t, e) {
  const s = gn(ca(t, e)),
    n = a.settings;
  switch (t) {
    case "homestead":
      a.brush && (a.brush.radius = s);
      break;
    case "fields":
      n.fieldsReach = s;
      break;
    case "village":
      n.villageReach = s;
      break;
    case "town":
      n.townReach = s;
      break;
    case "woods":
      n.woodsReach = s;
      break;
    case "air":
      a.aloft.settings.reach = s;
      break;
    case "kit":
      a.strewn.settings.reach = s;
      break;
    case "erase":
      n.eraseReach = s;
      break
  }
  return s
}

function ha(a, t, e) {
  const s = gn(ca(a, t * e));
  return s !== t ? s : gn(ca(a, t + (e > 1 ? 1 : -1) * (t < 100 ? 1 : 5)))
}

function Ji(a) {
  const {
    min: t,
    max: e
  } = ce[a];
  return Math.max(8, Math.round(Math.log(e / t) / Math.log(Ud)))
}

function Xi(a, t) {
  const {
    min: e,
    max: s
  } = ce[a];
  return Math.min(1, Math.max(0, Math.log(t / e) / Math.log(s / e)))
}

function Vd(a, t) {
  const {
    min: e,
    max: s
  } = ce[a];
  return e * Math.pow(s / e, t / Ji(a))
}

function wn(a) {
  return a >= 1e3 ? `${(a/1e3).toFixed(1)} km` : `${Math.round(a)} m`
}

function da(a) {
  const t = Math.PI * a * a / 1e4;
  return t < 10 ? `${t.toFixed(1)} ha` : t < 100 ? `${Math.round(t)} ha` : `${(t/100).toFixed(1)} km²`
}

function He(a, t = "brief") {
  const e = a.sizing;
  t === "hold" ? e.until = 1 / 0 : (t === "release" || e.until !== 1 / 0) && (e.until = performance.now() + Kd)
}

function Qi(a, t, e = !1) {
  const s = a.ghosts.settings;
  switch (t) {
    case "village":
    case "town":
      return s.town;
    case "woods":
      return e ? s.fell : s.woods;
    case "erase":
      return s.erase;
    default:
      return s.build
  }
}

function Yd(a, t) {
  const e = t.settings,
    s = i => ({
      min: ce[i].min,
      max: ce[i].max,
      step: 1
    }),
    n = i => () => {
      t.tool === i && He(t)
    },
    o = a.section("build", "Brush sizes", !0);
  t.brush && o.bind(t.brush, "radius", {
    label: "homesteads",
    id: "homesteads.brush-size",
    range: s("homestead"),
    doc: "How far round (m) the Homestead brush reaches ([ and ], or Alt and scroll).",
    change: n("homestead")
  }), o.bind(e, "fieldsReach", {
    label: "fields",
    range: s("fields"),
    doc: "How far round (m) the Fields brush lays plots (each plot whose middle’s in it).",
    change: n("fields")
  }).bind(e, "woodsReach", {
    label: "forest",
    range: s("woods"),
    doc: "How far round (m) the Forest brush plants (or, with Alt, fells).",
    change: n("woods")
  }).bind(t.aloft.settings, "reach", {
    label: "air",
    id: "air.brush-size",
    range: s("air"),
    doc: "How far round (m) the Air brush reaches: where it puts a thing down (a little way off the pointer), and, with Alt, what it takes away.",
    change: n("air")
  }).bind(t.strewn.settings, "reach", {
    label: "kit",
    id: "kit.brush-size",
    range: s("kit"),
    doc: "How far round (m) the Kit brush reaches: where it puts a piece down (a little way off the pointer), and, with Alt, what it takes away.",
    change: n("kit")
  }).bind(e, "eraseReach", {
    label: "eraser",
    range: s("erase"),
    doc: "How far round (m) the eraser takes away what’s built (and the forest, as set under Eraser).",
    change: n("erase")
  })
}
const Zd = typeof navigator < "u" && /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent),
  Go = Zd ? "⌥" : "Alt",
  Jd = `Brush size: how far round it reaches
[ and ] · ${Go} and scroll · ${Go} and right-drag on the land`,
  Xd = .0015,
  Qd = .01;

function tu(a) {
  return a instanceof HTMLInputElement ? !a.closest(".pm-size") : a instanceof HTMLTextAreaElement || a instanceof HTMLSelectElement || a instanceof HTMLElement && a.isContentEditable
}
const eu = a => a >= 1e3 ? `${(a/1e3).toFixed(a%1e3?1:0)}k` : String(a);

function su({
  scene: a,
  tool: t,
  changed: e
}) {
  const [, s] = V.useState(0), [n, o] = V.useState(!1), i = V.useRef(null), r = V.useRef(e);
  r.current = e;
  const l = V.useRef(0),
    c = V.useCallback(() => {
      s(w => w + 1), l.current || (l.current = window.setTimeout(() => {
        l.current = 0, r.current()
      }, 120))
    }, []);
  V.useEffect(() => () => clearTimeout(l.current), []), V.useEffect(() => {
    if (!a) return;
    const w = a.stage.canvas,
      p = (E, C) => {
        Wo(a, E, C), c()
      },
      k = E => {
        if (E.key !== "[" && E.key !== "]" || E.metaKey || E.ctrlKey || E.altKey || tu(E.target)) return;
        const C = a.tool;
        if (!Ue(C)) return;
        E.preventDefault();
        const J = E.key === "]" ? pn : 1 / pn;
        p(C, ha(C, Ns(a, C), J)), He(a)
      };
    let x = {
      tool: "",
      m: 0
    };
    const T = E => {
      if (!E.altKey || E.target !== w) return;
      const C = a.tool;
      if (!Ue(C) || !a.board) return;
      E.preventDefault(), E.stopPropagation();
      const J = E.deltaMode === 1 ? 16 : E.deltaMode === 2 ? 400 : 1,
        ot = (Math.abs(E.deltaY) >= Math.abs(E.deltaX) ? E.deltaY : E.deltaX) * J,
        ht = Ns(a, C),
        B = x.tool === C && gn(x.m) === ht ? x.m : ht,
        X = E.ctrlKey ? Qd : Xd;
      x = {
        tool: C,
        m: Zi(C, B * Math.exp(-ot * X))
      }, p(C, x.m), He(a)
    };
    let S = null;
    const M = E => {
        if (S || E.target !== w || !E.altKey) return;
        const C = E.button === 2 || E.button === 0 && E.ctrlKey,
          J = a.tool;
        if (!C || !Ue(J) || a.spaceHeld) return;
        const ot = a.sizing.at ?? a.pick(E.clientX, E.clientY);
        if (!ot) return;
        E.preventDefault(), E.stopPropagation(), w.setPointerCapture(E.pointerId);
        const ht = a.stage.camera,
          X = ht.position.distanceTo(ot) * 2 * Math.tan(ht.fov * Math.PI / 360) / Math.max(w.clientHeight, 1);
        S = {
          id: E.pointerId,
          x: E.clientX,
          px: Ns(a, J) / X,
          mpp: X,
          tool: J,
          cursor: w.style.cursor
        }, w.style.cursor = "ew-resize", He(a, "hold")
      },
      z = E => {
        if (!S || E.pointerId !== S.id) return;
        E.stopPropagation();
        const C = Math.max(1, S.px + E.clientX - S.x);
        p(S.tool, C * S.mpp)
      },
      j = E => {
        !S || E.pointerId !== S.id || (E.stopPropagation(), w.hasPointerCapture(E.pointerId) && w.releasePointerCapture(E.pointerId), w.style.cursor = S.cursor, S = null, He(a, "release"))
      },
      $ = {
        capture: !0,
        passive: !1
      };
    return window.addEventListener("keydown", k), window.addEventListener("wheel", T, $), window.addEventListener("pointerdown", M, !0), window.addEventListener("pointermove", z, !0), window.addEventListener("pointerup", j, !0), window.addEventListener("pointercancel", j, !0), () => {
      window.removeEventListener("keydown", k), window.removeEventListener("wheel", T, $), window.removeEventListener("pointerdown", M, !0), window.removeEventListener("pointermove", z, !0), window.removeEventListener("pointerup", j, !0), window.removeEventListener("pointercancel", j, !0), S && (w.style.cursor = S.cursor)
    }
  }, [a, c]);
  const d = Ue(t);
  if (V.useEffect(() => {
      d || o(!1)
    }, [d]), V.useEffect(() => {
      if (!n) return;
      const w = k => {
          var x;
          (x = i.current) != null && x.contains(k.target) || o(!1)
        },
        p = k => {
          k.key === "Escape" && o(!1)
        };
      return window.addEventListener("pointerdown", w), window.addEventListener("keydown", p), () => {
        window.removeEventListener("pointerdown", w), window.removeEventListener("keydown", p)
      }
    }, [n]), !a || !Ue(t) || !a.brush) return null;
  const h = Ns(a, t),
    u = Xi(t, h),
    m = (w, p = "brief") => {
      Wo(a, t, w), He(a, p), c()
    },
    g = f.jsx(nu, {
      scene: a,
      tool: t,
      m: h,
      apply: m
    }),
    y = {
      "--tint": Qi(a, t),
      "--t": u
    };
  return f.jsxs("div", {
    className: "pm-size",
    style: y,
    children: [f.jsx("div", {
      className: "pm-size__full",
      children: g
    }), f.jsxs("div", {
      className: "pm-size__chip",
      ref: i,
      children: [f.jsxs("button", {
        type: "button",
        className: `ctl pm-size__open${n?" is-open":""}`,
        "aria-expanded": n,
        "aria-label": `Brush size: ${wn(h)}`,
        onClick: () => o(w => !w),
        children: [f.jsx("svg", {
          viewBox: "0 0 20 20",
          "aria-hidden": "true",
          children: f.jsx("circle", {
            cx: "10",
            cy: "10",
            r: 2.2 + 5.8 * u
          })
        }), f.jsx("span", {
          children: eu(h)
        })]
      }), n && f.jsx("div", {
        className: "pm-size__pop pane",
        role: "dialog",
        "aria-label": "Brush size",
        children: g
      })]
    })]
  })
}

function nu({
  scene: a,
  tool: t,
  m: e,
  apply: s
}) {
  const n = V.useRef(!1),
    o = Ji(t),
    i = Math.round(Xi(t, e) * o),
    r = l => {
      const c = l.currentTarget;
      n.current = !0, He(a, "hold");
      const d = () => {
        n.current = !1, He(a, "release"), c.blur(), window.removeEventListener("pointerup", d, !0), window.removeEventListener("pointercancel", d, !0)
      };
      window.addEventListener("pointerup", d, !0), window.addEventListener("pointercancel", d, !0)
    };
  return f.jsxs(f.Fragment, {
    children: [f.jsxs("div", {
      className: "pm-size__head",
      children: [f.jsx("span", {
        className: "pm-row__label",
        children: "Brush"
      }), f.jsxs("span", {
        className: "pm-size__value",
        children: [f.jsx("b", {
          children: wn(e)
        }), f.jsx("small", {
          children: da(e)
        })]
      })]
    }), f.jsxs("div", {
      className: "pm-size__row",
      children: [f.jsx(Xt, {
        icon: f.jsx(Lt, {
          children: f.jsx("circle", {
            cx: "10",
            cy: "10",
            r: "2.6"
          })
        }),
        tip: "Smaller ( [ )",
        disabled: e <= ce[t].min,
        onClick: () => s(ha(t, e, 1 / pn))
      }), f.jsx("span", {
        className: "pm-size__track",
        "data-tip": Jd,
        children: f.jsx("input", {
          type: "range",
          className: "pm-size__slider",
          min: 0,
          max: o,
          step: 1,
          value: i,
          "aria-label": `${ce[t].name} brush size`,
          "aria-valuetext": `${wn(e)} round, ${da(e)}`,
          onPointerDown: r,
          onChange: l => s(Vd(t, Number(l.currentTarget.value)), n.current ? "hold" : "brief")
        })
      }), f.jsx(Xt, {
        icon: f.jsx(Lt, {
          children: f.jsx("circle", {
            cx: "10",
            cy: "10",
            r: "6.4"
          })
        }),
        tip: "Bigger ( ] )",
        disabled: e >= ce[t].max,
        onClick: () => s(ha(t, e, pn))
      })]
    })]
  })
}

function au({
  scene: a
}) {
  const t = V.useRef(null);
  return V.useEffect(() => {
    const e = t.current;
    if (!a || !e) return;
    const s = [...e.querySelectorAll("line")],
      n = e.querySelector(".pm-size-readout__pill"),
      o = n.querySelector("b"),
      i = n.querySelector("small"),
      r = new pt,
      l = new pt,
      c = new pt;
    let d = !1,
      h = "",
      u = "";
    return a.stage.onFrame(() => {
      const m = a.sizing.at,
        g = a.tool,
        y = !!m && Ue(g) && performance.now() < a.sizing.until;
      if (y !== d && (d = y, e.classList.toggle("is-on", d)), !m || !Ue(g) || !y) return;
      const w = Ns(a, g);
      `${w}` !== h && (h = `${w}`, o.textContent = wn(w), i.textContent = da(w));
      const p = Qi(a, g, a.altHeld);
      p !== u && (u = p, e.style.setProperty("--tint", p));
      const k = a.stage.camera;
      c.set(1, 0, 0).applyQuaternion(k.quaternion).setY(0), c.lengthSq() < 1e-8 && c.set(1, 0, 0), c.normalize();
      const x = a.board,
        T = m.x + c.x * w,
        S = m.z + c.z * w,
        z = x && T >= 0 && S >= 0 && T <= x.size && S <= x.size ? x.height(T, S) : m.y,
        j = a.stage.canvas.getBoundingClientRect();
      r.set(m.x, m.y, m.z).project(k), l.set(T, z, S).project(k);
      const $ = j.left + (r.x + 1) / 2 * j.width,
        E = j.top + (1 - r.y) / 2 * j.height;
      let C = j.left + (l.x + 1) / 2 * j.width,
        J = j.top + (1 - l.y) / 2 * j.height;
      const ot = l.z > 1;
      ot && (C = $, J = E);
      for (const R of s) R.setAttribute("x1", $.toFixed(1)), R.setAttribute("y1", E.toFixed(1)), R.setAttribute("x2", C.toFixed(1)), R.setAttribute("y2", J.toFixed(1));
      const ht = Math.hypot(C - $, J - E) > 90,
        B = n.offsetWidth,
        X = n.offsetHeight;
      let _ = ht ? ($ + C) / 2 - B / 2 : C + 12,
        P = ht ? (E + J) / 2 - X - 8 : J - X / 2;
      ot && (_ = $ - B / 2, P = E - X - 18), _ = Math.min(window.innerWidth - B - 8, Math.max(8, _)), P = Math.min(window.innerHeight - X - 8, Math.max(8, P)), n.style.transform = `translate(${_.toFixed(1)}px, ${P.toFixed(1)}px)`
    })
  }, [a]), f.jsxs("div", {
    className: "pm-size-readout",
    ref: t,
    "aria-hidden": "true",
    children: [f.jsxs("svg", {
      children: [f.jsx("line", {
        className: "pm-size-readout__edge"
      }), f.jsx("line", {
        className: "pm-size-readout__line"
      })]
    }), f.jsxs("span", {
      className: "pm-size-readout__pill",
      children: [f.jsx("b", {}), f.jsx("small", {})]
    })]
  })
}

function ou(a) {
  return a < 1.5 ? "calm" : a < 5 ? "light air" : a < 11 ? "breeze" : "brisk breeze"
}

function iu(a, t) {
  const e = Math.max(t.windBrisk - t.windCalm, .1);
  return Math.min(1, Math.max(0, (a - t.windCalm) / e))
}

function ru(a, t) {
  const e = Math.min(1, Math.max(0, a));
  return Math.round((t.windCalm + e * (t.windBrisk - t.windCalm)) * 10) / 10
}
const Sa = (a, t = 0) => Vh(a, t),
  tr = (a, t = 0) => (Sa(a, t) + 180) % 360;

function Ko(a, t = 0) {
  let e = Uh(a, t);
  return e > 180 && (e -= 360), Math.round(e * 10) / 10
}

function er(a, t, e = 0) {
  const s = ou(t),
    n = qi(tr(a, e));
  return s === "calm" ? `calm, ${t.toFixed(1)} m/s` : `${s} from the ${n}, ${t.toFixed(1)} m/s`
}
const lu = ["Clear", "Mist", "Fog"],
  sr = a => Math.round(Bs(a));

function ua(a) {
  const t = Lh(a);
  return t.charAt(0).toUpperCase() + t.slice(1)
}

function cu(a, t) {
  let e = Bs(a);
  const s = Math.round(e);
  return Math.abs(e - s) < t && (e = s), Math.round(e * 1e3) / 1e3
}

function hu(a, t) {
  const e = ls[sr(a)];
  return e !== "clear" ? e : t ? "clear-night" : "clear-day"
}
const du = a => Bs(a) / Os,
  rs = {
    "clear-day": "M10 6.6a3.4 3.4 0 1 0 0 6.8 3.4 3.4 0 0 0 0-6.8zM10 2.6v1.5M10 15.9v1.5M2.6 10h1.5M15.9 10h1.5M4.8 4.8l1 1M14.2 14.2l1 1M15.2 4.8l-1 1M5.8 14.2l-1 1",
    "clear-night": "M16.2 11.9A6.6 6.6 0 0 1 8.1 3.8a6.6 6.6 0 1 0 8.1 8.1z",
    mist: "M2.4 12.8 6.4 6.6l2.9 4.2 2.4-3 5.9 5M7 12.6h6M4.2 15.4h11.6M2.6 18h14.8",
    fog: "M3 5.2h8.4M14 5.2h3M5 8.6h12M3 12h4.2M9.8 12h7.2M5 15.4h10.4"
  };

function uu({
  weather: a,
  night: t
}) {
  return f.jsx(Lt, {
    d: rs[hu(a, t)]
  })
}
const Ke = [{
    title: "Dawn",
    hour: 6.05,
    d: "M2.6 15.4h14.8M5.6 15.4a4.4 4.4 0 0 1 8.8 0M10 8.6V3.4M7.6 5.8 10 3.4l2.4 2.4"
  }, {
    title: "Day",
    hour: 12,
    d: rs["clear-day"]
  }, {
    title: "Dusk",
    hour: 17.95,
    d: "M2.6 15.4h14.8M5.6 15.4a4.4 4.4 0 0 1 8.8 0M10 3.4v5.2M7.6 6.2 10 8.6l2.4-2.4"
  }, {
    title: "Night",
    hour: 23.5,
    d: rs["clear-night"]
  }],
  mu = [rs["clear-day"], rs.mist, rs.fog],
  nr = f.jsxs(Lt, {
    children: [f.jsx("path", {
      d: "M3.6 13.4a6.4 6.4 0 0 1 12.8 0M16.4 13.4l-1.9-2M16.4 13.4l1.8-2.2M2.4 16.6h15.2"
    }), f.jsx("circle", {
      cx: "5.5",
      cy: "8.9",
      r: "2.4",
      className: "fill"
    })]
  }),
  ar = f.jsx(Lt, {
    d: "M7.4 5v10M12.6 5v10"
  }),
  fu = .7,
  pu = () => matchMedia("(prefers-reduced-motion: reduce)").matches,
  gu = a => (a.charAt(0).toUpperCase() + a.slice(1)).replace(/, (?=[^,]*$)/, " · "),
  ma = a => a.currentTarget.blur();

function Gn({
  name: a,
  value: t,
  children: e
}) {
  return f.jsxs("section", {
    className: "bd-skycard__part",
    "aria-label": a,
    children: [f.jsxs("div", {
      className: "bd-skycard__head",
      children: [f.jsx("span", {
        children: a
      }), f.jsx("b", {
        children: t
      })]
    }), e]
  })
}

function wu({
  scene: a,
  changed: t,
  speed: e,
  playing: s,
  glide: n,
  setRate: o
}) {
  const i = a.instruments.settings,
    r = a.clouds.settings,
    l = a.sky.settings,
    c = a.hour,
    d = V.useRef(null),
    h = V.useRef(!1),
    u = () => {
      d.current !== null && cancelAnimationFrame(d.current), d.current = null
    },
    m = M => {
      i.weather = M, t()
    },
    g = M => {
      u();
      const z = i.weather;
      if (pu() || Math.abs(M - z) < .01) {
        m(M);
        return
      }
      const j = performance.now(),
        $ = E => {
          const C = Math.min(1, (E - j) / (fu * 1e3)),
            J = C * C * (3 - 2 * C);
          m(Math.round((z + (M - z) * J) * 1e3) / 1e3), d.current = C < 1 ? requestAnimationFrame($) : null
        };
      d.current = requestAnimationFrame($)
    },
    y = M => {
      var $;
      const z = (($ = a.camera) == null ? void 0 : $.pose.yaw) ?? 0,
        j = i.compassTurns ? Bi(z, l.turn) : 0;
      r.wind = Ko(M - j, l.turn), t()
    },
    w = M => {
      const z = M.currentTarget.getBoundingClientRect(),
        j = M.clientX - (z.left + z.width / 2),
        $ = M.clientY - (z.top + z.height / 2);
      Math.hypot(j, $) < 4 || y(Math.atan2(j, -$) * 180 / Math.PI)
    },
    p = M => {
      const z = M.key === "ArrowRight" || M.key === "ArrowUp" ? 1 : M.key === "ArrowLeft" || M.key === "ArrowDown" ? -1 : 0;
      if (!z) return;
      M.preventDefault();
      const j = Sa(r.wind, l.turn);
      r.wind = Ko(j + z * (M.shiftKey ? 45 : 5), l.turn), t()
    },
    k = sr(i.weather),
    x = iu(r.speed, i),
    T = tr(r.wind, l.turn),
    S = (M, z) => ({
      "--tint": M,
      "--t": z
    });
  return f.jsxs(f.Fragment, {
    children: [f.jsxs(Gn, {
      name: "Time of day",
      value: `${Hs(c)} · ${Fi(c,l.lean)}`,
      children: [f.jsx("div", {
        className: "bd-skycard__stops",
        role: "group",
        "aria-label": "Jump to",
        children: Ke.map(M => f.jsxs("button", {
          type: "button",
          className: "ctl bd-skycard__stop",
          "aria-label": `Jump to ${M.title.toLowerCase()}`,
          onClick: () => n(M.hour),
          children: [f.jsx(Lt, {
            d: M.d
          }), f.jsx("span", {
            children: M.title
          })]
        }, M.title))
      }), f.jsxs("div", {
        className: "bd-skycard__row",
        children: [f.jsx(Xt, {
          solid: !0,
          className: "bd-skycard__play",
          icon: s ? ar : nr,
          label: s ? "Stop the day" : "Let the day go on",
          held: s,
          onClick: () => o(s ? 0 : se * e)
        }), f.jsx("div", {
          className: "bd-seg",
          role: "radiogroup",
          "aria-label": "The day’s speed",
          children: Ii.map(M => f.jsxs("button", {
            type: "button",
            role: "radio",
            "aria-checked": e === M,
            className: `ctl bd-seg__one${e===M?" is-on":""}`,
            "data-tip": `A day in ${Hh(M)}`,
            onClick: () => {
              a.lastSpeed = M, o(se * M)
            },
            children: [M, "×"]
          }, M))
        })]
      })]
    }), f.jsxs(Gn, {
      name: "Weather",
      value: ua(i.weather),
      children: [f.jsx("div", {
        className: "bd-skycard__stops",
        role: "group",
        "aria-label": "Weather",
        children: lu.map((M, z) => f.jsxs("button", {
          type: "button",
          className: `ctl bd-skycard__stop${k===z?" is-near":""}`,
          "aria-pressed": Math.abs(i.weather - z) < .005,
          onClick: () => g(z),
          children: [f.jsx(Lt, {
            d: mu[z]
          }), f.jsx("span", {
            children: M
          })]
        }, M))
      }), f.jsx("div", {
        className: "bd-skycard__between",
        children: f.jsx("input", {
          type: "range",
          className: "bd-range",
          min: 0,
          max: Os,
          step: .01,
          value: i.weather,
          "aria-label": "Weather, from clear to fog",
          "aria-valuetext": ua(i.weather),
          style: S(i.cool, du(i.weather)),
          onPointerUp: ma,
          onChange: M => {
            u(), m(cu(Number(M.target.value), i.weatherDetent))
          }
        })
      })]
    }), f.jsx(Gn, {
      name: "Wind",
      value: gu(er(r.wind, r.speed, l.turn)),
      children: f.jsxs("div", {
        className: "bd-skycard__wind",
        children: [f.jsx("span", {
          className: "bd-dial",
          role: "slider",
          tabIndex: 0,
          "aria-label": "Where the wind blows from",
          "aria-valuemin": 0,
          "aria-valuemax": 360,
          "aria-valuenow": Math.round(T),
          "aria-valuetext": `from the ${qi(T)}`,
          "data-tip": "Drag round to turn the wind",
          style: {
            "--tint": i.ivory
          },
          onPointerDown: M => {
            M.button === 0 && (M.currentTarget.setPointerCapture(M.pointerId), h.current = !0, w(M))
          },
          onPointerMove: M => {
            h.current && w(M)
          },
          onPointerUp: () => h.current = !1,
          onPointerCancel: () => h.current = !1,
          onKeyDown: p,
          children: f.jsxs("svg", {
            viewBox: "-32 -32 64 64",
            "aria-hidden": "true",
            children: [f.jsx("circle", {
              r: "27",
              className: "bd-dial__ring"
            }), f.jsxs("g", {
              className: "bd-dial__rose",
              children: [f.jsx("path", {
                className: "pm-dial__ticks",
                d: "M0-27v5M0 27v-5M-27 0h5M27 0h-5M19.1-19.1l-2.2 2.2M19.1 19.1l-2.2-2.2M-19.1 19.1l2.2-2.2M-19.1-19.1l2.2 2.2"
              }), f.jsx("text", {
                className: "bd-dial__north",
                y: "-14.5",
                children: "N"
              })]
            }), f.jsx("g", {
              className: "bd-dial__arrow",
              children: f.jsx("path", {
                d: "M0 15V-17M-5.5-11.5 0-17l5.5 5.5"
              })
            })]
          })
        }), f.jsxs("label", {
          className: "bd-skycard__strength",
          children: [f.jsx("span", {
            children: "Strength"
          }), f.jsx("input", {
            type: "range",
            className: "bd-range",
            min: i.windCalm,
            max: i.windBrisk,
            step: .1,
            value: Math.min(i.windBrisk, Math.max(i.windCalm, r.speed)),
            "aria-valuetext": `${r.speed.toFixed(1)} metres a second`,
            style: S(i.ivory, x),
            onPointerUp: ma,
            onChange: M => {
              r.speed = ru((Number(M.target.value) - i.windCalm) / Math.max(i.windBrisk - i.windCalm, .1), i), t()
            }
          }), f.jsxs("span", {
            className: "bd-skycard__ends",
            children: [f.jsx("i", {
              children: "Calm"
            }), f.jsx("i", {
              children: "Brisk"
            })]
          })]
        })]
      })
    }), f.jsx("p", {
      className: "bd-skycard__foot",
      children: "The compass on the board sets these too: its needle is the wind, its bead the weather."
    })]
  })
}
const bu = 1.2,
  yu = 9,
  ku = 4,
  ln = 16,
  vu = 60,
  Ts = [
    [-14, 255, 255, 255, .1],
    [-4, 214, 200, 190, .22],
    [2, 232, 196, 146, .6],
    [14, 241, 226, 188, .8],
    [40, 241, 240, 224, .9]
  ],
  or = ka;

function xu(a) {
  const t = Ts.findIndex(o => o[0] > a);
  if (t <= 0) return Ts[t < 0 ? Ts.length - 1 : 0].slice(1);
  const e = Ts[t - 1],
    s = Ts[t],
    n = (a - e[0]) / (s[0] - e[0]);
  return e.slice(1).map((o, i) => o + (s[i + 1] - o) * n)
}

function Mu(a) {
  const t = [];
  for (let e = 0; e <= 48; e++) {
    const s = e / 2,
      n = Math.asin(or(s, a)) * 180 / Math.PI,
      [o, i, r, l] = xu(n);
    t.push(`rgba(${Math.round(o)}, ${Math.round(i)}, ${Math.round(r)}, ${l.toFixed(2)}) ${(s/24*100).toFixed(2)}%`)
  }
  return `linear-gradient(90deg, ${t.join(", ")})`
}

function Su(a) {
  const t = a.instruments.settings,
    e = a.clouds.settings;
  return [Math.floor(a.hour * 60), a.hourRate, t.weather.toFixed(2), t.windCalm, t.windBrisk, e.wind.toFixed(0), e.speed.toFixed(1), a.sky.settings.lean, a.sky.settings.turn].join("|")
}

function $u({
  scene: a,
  changed: t
}) {
  const [, e] = V.useState(0), [s, n] = V.useState(!1), [o, i] = V.useState(null), r = V.useRef(null), l = V.useRef(null), c = V.useRef(null), d = V.useRef(null), h = V.useRef(null), u = (a == null ? void 0 : a.hour) ?? 15.5, m = (a == null ? void 0 : a.hourRate) ?? 0, g = (a == null ? void 0 : a.sky.settings.lean) ?? .35, y = (a == null ? void 0 : a.sky.settings.turn) ?? 0, w = (a == null ? void 0 : a.instruments.settings.weather) ?? 0, p = (a == null ? void 0 : a.clouds.settings.wind) ?? 35, k = (a == null ? void 0 : a.clouds.settings.speed) ?? 9, x = m > 0, T = Ii.find(B => Math.abs(m / se - B) < .01) ?? (x ? 1 : (a == null ? void 0 : a.lastSpeed) ?? 1);
  V.useEffect(() => {
    if (!a) return;
    let B = 0,
      X = "",
      _ = 0,
      P = "";
    const R = q => {
      var F;
      B = requestAnimationFrame(R);
      const W = r.current,
        G = (F = a.camera) == null ? void 0 : F.pose.yaw;
      if (W && G !== void 0) {
        const Y = a.instruments.settings,
          lt = a.sky.settings.turn,
          K = Y.compassTurns ? Bi(G, lt) : 0,
          kt = K + Sa(a.clouds.settings.wind, lt),
          vt = Tt => (Math.round(Tt * 2) / 2).toFixed(1),
          jt = `${vt(K)},${vt(kt)}`;
        jt !== P && (P = jt, W.style.setProperty("--north", `${vt(K)}deg`), W.style.setProperty("--wind", `${vt(kt)}deg`))
      }
      const et = Su(a);
      et === X || q - _ < vu || (X = et, _ = q, e(Y => Y + 1))
    };
    return B = requestAnimationFrame(R), () => cancelAnimationFrame(B)
  }, [a]), V.useEffect(() => () => {
    h.current !== null && cancelAnimationFrame(h.current)
  }, []);
  const S = B => {
      a == null || a.setHour((B % 24 + 24) % 24), t(), e(X => X + 1)
    },
    M = B => {
      a && (a.hourRate = B, t(), e(X => X + 1))
    },
    z = B => {
      if (!a) return;
      h.current !== null && cancelAnimationFrame(h.current);
      const X = a.hour;
      let _ = ((B - X) % 24 + 24) % 24;
      if (_ > 12 && !x && (_ -= 24), matchMedia("(prefers-reduced-motion: reduce)").matches) {
        S(X + _);
        return
      }
      const P = performance.now(),
        R = q => {
          const W = Math.min(1, (q - P) / (bu * 1e3)),
            G = W < .5 ? 2 * W * W : 1 - (-2 * W + 2) ** 2 / 2;
          S(X + _ * G), h.current = W < 1 ? requestAnimationFrame(R) : null
        };
      h.current = requestAnimationFrame(R)
    },
    j = (B, X) => ln / 2 + B / 24 * Math.max(0, X - ln),
    $ = B => `calc(${ln/2}px + ${B/24} * (100% - ${ln}px))`,
    E = B => {
      var R;
      const X = ((R = c.current) == null ? void 0 : R.clientWidth) ?? 0;
      let _ = -1,
        P = yu;
      return Ke.forEach((q, W) => {
        const G = Math.abs(j(q.hour, X) - B);
        G <= P && (P = G, _ = W)
      }), _
    },
    C = B => {
      var X;
      return B.clientX - (((X = c.current) == null ? void 0 : X.getBoundingClientRect().left) ?? 0)
    },
    J = or(u, g) < -.08,
    ot = Fi(u, g),
    ht = `${Hs(u)}, ${ot.toLowerCase()}; ${ua(w).toLowerCase()}; ${er(p,k,y)}`;
  return f.jsxs("div", {
    className: `bd-sky${J?" is-night":""}`,
    role: "group",
    "aria-label": "Time of day and weather",
    ref: r,
    children: [f.jsx(Xt, {
      className: "pm-sky__play",
      icon: x ? ar : nr,
      tip: x ? "Stop the day" : "Let the day go on",
      held: x,
      onClick: () => M(x ? 0 : se * T)
    }), f.jsxs("span", {
      className: "bd-day__track",
      ref: c,
      onPointerDown: B => {
        d.current = {
          x: C(B)
        }
      },
      onPointerMove: B => {
        const X = C(B),
          _ = E(X);
        i(_ >= 0 ? {
          at: $(Ke[_].hour),
          k: _
        } : null)
      },
      onPointerLeave: () => i(null),
      onPointerUp: B => {
        const X = d.current;
        if (d.current = null, !X || Math.abs(C(B) - X.x) > ku) return;
        const _ = E(C(B));
        _ >= 0 && z(Ke[_].hour)
      },
      children: [Ke.map(B => f.jsx("i", {
        className: "bd-day__mark",
        style: {
          left: $(B.hour)
        }
      }, B.title)), o && f.jsxs("span", {
        className: "bd-day__tip",
        style: {
          left: o.at
        },
        children: [f.jsx(Lt, {
          d: Ke[o.k].d
        }), f.jsx("span", {
          children: Ke[o.k].title
        })]
      }), f.jsx("input", {
        type: "range",
        className: "bd-range bd-day__slider",
        min: 0,
        max: 24,
        step: 1 / 12,
        value: u,
        "aria-label": "Time of day",
        "aria-valuetext": `${Hs(u)}, ${ot}`,
        style: {
          "--day": Mu(g)
        },
        onPointerUp: ma,
        onChange: B => {
          h.current !== null && cancelAnimationFrame(h.current), h.current = null, S(Number(B.target.value))
        }
      })]
    }), f.jsxs("span", {
      className: "bd-pop-anchor",
      ref: l,
      children: [f.jsxs("button", {
        type: "button",
        className: `ctl bd-sky__chip${s?" is-open":""}`,
        "aria-expanded": s,
        "aria-haspopup": "dialog",
        "aria-label": `Day and weather: ${ht}`,
        "data-tip": s ? void 0 : "Day and weather",
        disabled: !a,
        onClick: () => n(B => !B),
        children: [f.jsx(uu, {
          weather: w,
          night: J
        }), f.jsxs("span", {
          className: "bd-sky__time",
          children: [f.jsx("b", {
            children: Hs(u)
          }), f.jsx("small", {
            children: ot
          })]
        }), x && T > 1 && f.jsxs("i", {
          className: "bd-sky__pace",
          children: [T, "×"]
        })]
      }), s && a && f.jsx(xa, {
        anchor: l,
        onClose: () => n(!1),
        label: "Day and weather",
        title: "Day and weather",
        className: "bd-skycard",
        children: f.jsx(wu, {
          scene: a,
          changed: () => {
            t(), e(B => B + 1)
          },
          speed: T,
          playing: x,
          glide: z,
          setRate: M
        })
      })]
    })]
  })
}
const ir = "time.hour",
  rr = "time.day-speed",
  Tu = "compass-weather.weather",
  ju = "clouds.wind-from",
  Eu = "clouds.wind-speed";

function zu(a) {
  return {
    get speed() {
      return Math.round(a.hourRate / se * 1e4) / 1e4
    },
    set speed(t) {
      a.hourRate = Math.max(0, t) * se
    }
  }
}

function _u(a, t, e, s, n = "sky") {
  a.section(n, "Time", !0).bind(t, "hour", {
    label: "hour",
    id: ir,
    range: {
      min: 0,
      max: 24,
      step: .01
    },
    doc: "The time of day (the dock’s slider; the sun dragged round the day’s arc)."
  }).bind(zu(t), "speed", {
    label: "day speed",
    id: rr,
    range: {
      min: 0,
      max: 120,
      step: 1
    },
    doc: "How fast the day goes on, × the dock’s 1× (a day in 24 minutes): 0, it stands still; 8 and 32 are the dock’s other speeds."
  }), a.section(n, "Weather", !0).bind(e, "weather", {
    label: "weather",
    id: Tu,
    range: {
      min: 0,
      max: Os,
      step: .01
    },
    doc: "0 a clear sky, 1 a low valley mist (it fills the valleys’ floors; the ridges stand out of it), 2 a fog (the low land under it, the haze come in close); between, a mix. The compass’s bead and the dock’s Day and weather card set the same. (The View tab’s Compass weather has each one’s mist and haze.)"
  }).bind(s, "wind", {
    label: "wind direction",
    id: ju,
    range: {
      min: -180,
      max: 180,
      step: 1
    },
    doc: "Which way the wind blows (degrees round from the board’s x towards its z): the mist’s wisps drift that way, the trees and the grass lean. The compass’s needle and the dock’s card show it by the compass’s points."
  }).bind(s, "speed", {
    label: "wind strength",
    id: Eu,
    range: {
      min: 0,
      max: 60,
      step: .5
    },
    doc: "How hard it blows (m/s): how fast the mist drifts, how much the trees and the grass sway. The needle and the card keep it between calm and brisk (the View tab’s Compass wind)."
  })
}
const Uo = {
  paper: "paper",
  ink: "ink",
  skyTop: "sky, top",
  sky: "sky",
  horizon: "sky, horizon",
  cloud: "clouds",
  cloudShade: "clouds, shade",
  moon: "planet",
  moonShade: "planet, shade",
  sand: "sand",
  sandWarm: "sand, warm",
  sandShade: "sand, shade",
  stipple: "stipple",
  moss: "moss",
  mossShade: "moss, shade",
  jungle: "forest floor",
  jungleShade: "forest, shade",
  tree: "trees",
  field: "fields",
  fieldRow: "fields’ rows",
  road: "roads",
  roadShade: "roads, shade",
  building: "buildings",
  buildingShade: "buildings, shade",
  window: "windows",
  water: "water",
  waterDeep: "water, deep",
  glint: "water’s glints",
  rock: "rock, pebbles",
  rockShade: "rock, shade",
  haze: "haze",
  mesa: "buttes",
  mesaShade: "buttes, shade",
  craft: "craft",
  craftShade: "craft, shade",
  glass: "canopies",
  mast: "masts",
  dome: "domes",
  domeShade: "domes, shade",
  wreck: "wreck",
  wreckShade: "wreck, shade",
  glow: "beacons, engines",
  crystal: "crystals",
  crystalShade: "crystals, shade",
  bone: "bones",
  boneShade: "bones, shade",
  cloak: "the traveller’s cloak",
  cloakShade: "cloak, shade",
  roof: "roofs",
  roofShade: "roofs, shade"
};

function Lu(a, t, e, s) {
  const n = t.look,
    o = {
      get value() {
        return t.style.palette
      },
      set value(l) {
        s(l)
      }
    };
  a.section("print", "Palette", !0).bind(o, "value", {
    label: "palette",
    id: "palette",
    base: e,
    choices: Object.fromEntries(Object.entries(cs).map(([l, c]) => [c.title, l])),
    doc: "The colours, after panels of Mœbius’s Incal: Waste Sands, Suicide Alley, The Sun-Spire, Techno-City Rooftops, Underwater Abodes, The Golden Cavern, The Star-Gateway (a night, with stars). Each world has its own; new land brings its own with it. The swatches in the bar choose too; each colour can be changed after, in Pigments."
  }), a.section("print", "Shade and the pen", !0).uniform(n.shadeBelow, "shade below", {
    min: .1,
    max: 2.5,
    step: .01
  }, {
    doc: "The ground’s light over its colour below which it’s in shade (cast shadows, slopes away from the sun). Higher, more shade."
  }).uniform(n.deepBelow, "deepest", {
    min: .1,
    max: 1,
    step: .01
  }, {
    doc: "How far into the shade (× its threshold) it’s the deepest, cross-hatched."
  }).uniform(n.shadeWobble, "shade wobble", {
    min: 0,
    max: 1,
    step: .01
  }, {
    doc: "How far the shade’s edge wavers."
  }).uniform(n.faceBelow, "standing shade", {
    min: -.6,
    max: .9,
    step: .01
  }, {
    doc: "For what stands (buildings, craft, masts, domes): facing the sun less than this (its cosine) is its shade, lined apart from its lit side."
  }).uniform(n.hatch, "hatching", {
    min: 0,
    max: 1.5,
    step: .01
  }, {
    doc: "The pen’s hatching in the shade, crossed in the deepest (0: none)."
  }).uniform(n.hatchGap, "hatching’s gap", {
    min: 2,
    max: 12,
    step: .1
  }, {
    doc: "How far apart (px) the hatching’s strokes are."
  }).uniform(n.hatchInk, "hatching’s ink", {
    min: 0,
    max: 1,
    step: .01
  }, {
    doc: "How dark the hatching’s strokes are."
  }).uniform(n.form, "strokes along the form", {
    min: 0,
    max: 1.4,
    step: .01
  }, {
    doc: "The pen’s strokes that follow the land’s form: level across flat ground, bending over every rise, a few short ones in the light, long and close in shade; rock’s beds and cracks (0: none)."
  }).uniform(n.formGap, "strokes’ gap", {
    min: 1,
    max: 5,
    step: .05
  }, {
    doc: "How far apart those strokes lie (× the hatching’s gap)."
  }).uniform(n.leaves, "leaves", {
    min: 0,
    max: 1.5,
    step: .01
  }, {
    doc: "The little arcs of leaves scattered over the trees’ crowns and the jungle (0: none)."
  }).uniform(n.understory, "floor’s darkness", {
    min: 0,
    max: 1,
    step: .01
  }, {
    doc: "How far the forest’s floor is printed toward the jungle’s shade, so the trees’ crowns stand out of it (0: the jungle’s own flat, as the crowns were once)."
  }).uniform(n.floorLeaves, "leaves on the floor", {
    min: 0,
    max: 1,
    step: .01
  }, {
    doc: "How many of the leaves’ arcs lie on the forest’s floor (× leaves): fewer than on the crowns, so the floor doesn’t read as more crowns."
  }).uniform(n.stipple, "stipple", {
    min: 0,
    max: 2,
    step: .01
  }, {
    doc: "How thick the dots are on the sand and the moss (more in shade and on slopes)."
  }).uniform(n.pebbles, "pebbles", {
    min: 0,
    max: 3,
    step: .01
  }, {
    doc: "How many pebbles lie about the sand near the camera, each inked."
  }).uniform(n.lush, "moss over sand", {
    min: 1,
    max: 4,
    step: .05
  }, {
    doc: "How green the land’s own meadow must be (green over red) to print as moss, not sand. Lower, more moss."
  }).uniform(n.kento, "off true", {
    min: 0,
    max: 3,
    step: .05
  }, {
    doc: "How far (px) the colours are printed off the lines, as a comic’s colour plates slip."
  }).uniform(n.grain, "paper grain", {
    min: 0,
    max: .4,
    step: .01
  }, {
    doc: "The paper’s tooth through the colours."
  }), a.section("print", "Lines").uniform(n.lineWidth, "line width", {
    min: .5,
    max: 3,
    step: .05
  }, {
    doc: "How wide the pen’s line is (px) where two colours meet."
  }).uniform(n.outline, "outline", {
    min: 1,
    max: 4,
    step: .05
  }, {
    doc: "How much heavier the line round a silhouette is (× the line)."
  }).uniform(n.lineInk, "ink", {
    min: 0,
    max: 1,
    step: .01
  }, {
    doc: "How dark the lines are (0: none)."
  }).uniform(n.silhouette, "silhouette", {
    min: .005,
    max: .2,
    step: .001
  }, {
    doc: "How big a jump in depth (× how far off it is) is a silhouette. Lower, more lines."
  }), a.section("print", "Haze").uniform(n.haze, "how much", {
    min: 0,
    max: 1,
    step: .01
  }, {
    doc: "How far the land (and its lines) pale into the haze far off."
  }).uniform(n.hazeFrom, "from", {
    min: 0,
    max: 4e3,
    step: 10
  }, {
    doc: "Where (m) the haze begins."
  }).uniform(n.hazeTo, "thickest at", {
    min: 500,
    max: 12e3,
    step: 50
  }, {
    doc: "Where (m) it’s thickest."
  }).uniform(n.mistRim, "round the edge", {
    min: 0,
    max: 900,
    step: 5
  }, {
    doc: "How far in from the board’s edge (m) the haze lies over the land (pinned to the land)."
  }).uniform(n.mistHigh, "how high", {
    min: 0,
    max: 150,
    step: 1
  }, {
    doc: "How high it lies over the ground there (m)."
  }).uniform(n.waterFar, "water deepest at", {
    min: 500,
    max: 12e3,
    step: 50
  }, {
    doc: "How far off (m) the water’s at its deepest."
  }).uniform(n.glints, "glints", {
    min: 0,
    max: 1,
    step: .01
  }, {
    doc: "How much of each row of white dashes on the water is inked (0 none). They’re pinned to the water, so they keep their place on it as the camera moves."
  }).uniform(n.glintGap, "glints’ rows", {
    min: 4,
    max: 30,
    step: .5
  }, {
    doc: "How far apart (px) the glints’ rows are on the picture; far off they halve in the water as they close up."
  }).uniform(n.glintLong, "glints’ length", {
    min: .05,
    max: 2,
    step: .01
  }, {
    doc: "How long a dash runs (× its rows’ gap, in the water): the same on the water, so longer on the picture far off, where it’s foreshortened."
  }), a.section("print", "Mist").uniform(n.mistPale, "pale", {
    min: 0,
    max: 1,
    step: .01
  }, {
    doc: "The weather’s mist’s colour: 0 the haze’s, 1 the clouds’. (How deep it lies and how thick it is are the weather’s: the View tab’s Compass weather.)"
  }).uniform(n.mistTint, "tint", {
    min: 0,
    max: 1,
    step: .01
  }, {
    doc: "How strongly each step of thin mist tints what’s in it (the last step hides it under the mist’s own flat colour, lined round)."
  }).uniform(n.mistSteps, "steps", {
    min: 1,
    max: 4,
    step: 1
  }, {
    doc: "How many flat steps the mist’s printed in, from clear to hidden."
  }).uniform(n.mistWander, "wander", {
    min: 0,
    max: 1.5,
    step: .01
  }, {
    doc: "How much its top rises and falls over the land (× its depth): its edge in wisps, not the land’s contour."
  }).uniform(n.mistDrift, "drift", {
    min: 0,
    max: 1,
    step: .01
  }, {
    doc: "How fast its wisps drift with the wind (× the wind’s speed; 0 still)."
  }).uniform(n.mistOpen, "in the open", {
    min: 0,
    max: 1,
    step: .01
  }, {
    doc: "How much of its depth lies over open land, a broad plain or a plateau (1: as deep as in a valley)."
  }).uniform(n.mistHollow, "held in by", {
    min: 5,
    max: 300,
    step: 1
  }, {
    doc: "How deep a hollow (m: the high ground round it over its floor) holds all of the mist’s depth; shallower, less of it."
  }), a.section("print", "Sky").uniform(n.clouds, "clouds", {
    min: 0,
    max: 1,
    step: .01
  }, {
    doc: "How much of the sky the cumulus fill (flat bottoms, puffed tops)."
  }).uniform(n.cloudBase, "clouds’ bottoms", {
    min: -.02,
    max: .1,
    step: .001
  }, {
    doc: "How high (radians over the horizon) their flat bottoms lie."
  }).uniform(n.cloudTall, "clouds’ height", {
    min: .01,
    max: .2,
    step: .001
  }, {
    doc: "How tall they rise (radians)."
  }).uniform(n.moonSize, "planet", {
    min: 0,
    max: .12,
    step: .001
  }, {
    doc: "How big the ringed planet is (radians; 0 none). It stands to one side of the way the board was first looked at."
  }).uniform(n.moonSmall, "its moon", {
    min: 0,
    max: 1,
    step: .01
  }, {
    doc: "How big its moon is (× the planet)."
  }).uniform(n.mesaScale, "buttes", {
    min: 0,
    max: 3,
    step: .01
  }, {
    doc: "How high the far buttes stand (0 none): flat tops, sheer walls in strata, over scree."
  }).uniform(n.mesaWide, "buttes’ width", {
    min: .01,
    max: .2,
    step: .001
  }, {
    doc: "How wide the tallest is (radians)."
  }).uniform(n.spireHigh, "spire", {
    min: 0,
    max: .4,
    step: .001
  }, {
    doc: "How high the needle spire by them rises (radians; 0 none)."
  }).uniform(n.birds, "birds", {
    min: 0,
    max: 1,
    step: 1
  }, {
    doc: "A flock of birds, far off."
  }).uniform(n.air, "the pen’s air", {
    min: 0,
    max: 1.5,
    step: .01
  }, {
    doc: "The pen in the sky itself: fine level strokes over the horizon, and a stipple that thickens toward the top, in a darker shade of the sky (0: none)."
  }).uniform(n.rangeHigh, "far range", {
    min: 0,
    max: .05,
    step: .001
  }, {
    doc: "How high the far range of worn hills stands behind the buttes, all round the horizon (radians; 0 none)."
  }), a.section("print", "Look under it").bind(n.debug, "value", {
    label: "show",
    id: "debug",
    choices: {
      "the print": 0,
      "light over colour": 1,
      "the colour": 2,
      "the scene as lit": 3,
      "the plates": 4
    },
    doc: "What the print’s made from, in place of it."
  });
  const i = {};
  for (const l of Object.keys(Is)) Object.defineProperty(i, l, {
    enumerable: !0,
    get: () => t.pigments[l],
    set: c => {
      t.pigments[l] = c, t.tinted(l)
    }
  });
  const r = a.section("pigments", "Pigments", !0);
  for (const l of Object.keys(Is)) r.bind(i, l, {
    label: Uo[l],
    id: `pigment.${l}`,
    base: () => xn(t.style.palette)[l],
    doc: `The ${Uo[l]} colour. Its default is the palette’s.`
  })
}

function Nu(a, t, e) {
  var j, $, E;
  const s = t.settings,
    n = () => t.relayTowns(),
    o = () => e(n, "Laying the villages and towns out");
  Lu(a, t.print, () => t.ownPalette(), C => t.choosePalette(C));
  const i = t.dress.settings,
    r = () => e(() => t.redress(), "Standing the kit again");
  a.section("kit", "The mix", !0).bind(i, "mix", {
    label: "the kit’s share",
    range: {
      min: 0,
      max: 1,
      step: .01
    },
    doc: "How much of what’s built is the kit’s, where there’s room for it (0: all the plans’ own buildings). Each building’s the same each time; the working buildings and shrines are the kit’s a little more often; a town’s towers at its heart and its temple always.",
    change: r
  }).bind(i, "apart", {
    label: "same piece apart",
    range: {
      min: 0,
      max: 600,
      step: 10
    },
    doc: "How far apart (m) two of the same piece of the kit stand: nearer, the plan’s own building stands instead (the kit sparingly, so it doesn’t repeat).",
    change: r
  }).bind(i, "crowd", {
    label: "room round each",
    range: {
      min: 0,
      max: 200,
      step: 5
    },
    doc: "How far round (m) a piece of the kit looks for others: no more than “at most” of the kit’s stand that near each other.",
    change: r
  }).bind(i, "most", {
    label: "at most",
    range: {
      min: 1,
      max: 12,
      step: 1
    },
    doc: "How many of the kit’s may stand that near each other.",
    change: r
  }).bind(i, "plants", {
    label: "strange plants",
    range: {
      min: 0,
      max: 1,
      step: .01
    },
    doc: "How many of a homestead’s and a town’s own trees (its orchard, its shade trees, the scrub round its clearing) are strange plants: thin stalks with a ball at each arm’s tip, bulbs grown one on another, paddles out of paddles. The woods stay trees.",
    change: r
  }).bind(i, "by", {
    label: "by a homestead",
    range: {
      min: 0,
      max: 1,
      step: .01
    },
    doc: "How many homesteads have something of the kit’s by them: a banner, a beast of burden, a dish, a cairn, a walking machine, a fire.",
    change: r
  }), a.section("kit", "Homes", !0).bind(i, "steadHomes", {
    label: "homesteads",
    choices: Wn,
    doc: "What the kit’s homes mostly are at a homestead (and a hamlet): gourd houses with a painted hat of a roof, domes, pods up on stilts, tents, or a mix. Now and then another, so they don’t repeat.",
    change: r
  }).bind(i, "villageHomes", {
    label: "villages",
    choices: Wn,
    doc: "What they mostly are in a village.",
    change: r
  }).bind(i, "townHomes", {
    label: "towns",
    choices: Wn,
    doc: "What they mostly are in a town (round its towers).",
    change: r
  }).bind(i, "size", {
    label: "size",
    range: {
      min: .5,
      max: 2.5,
      step: .05
    },
    doc: "How big each piece stands, × the footprint of the building the plan has there.",
    change: r
  }).bind(i, "plantSize", {
    label: "plants’ size",
    range: {
      min: .3,
      max: 2,
      step: .05
    },
    doc: "How tall the strange plants stand, × the trees they’re in place of.",
    change: r
  }), a.section("kit", "The big pieces", !0).bind(i, "townTowers", {
    label: "towers in a town",
    range: {
      min: 0,
      max: 8,
      step: 1
    },
    doc: "How many bulb towers stand at a town’s heart, its central pieces: on the lots nearest its middle, well apart, the middlemost the tallest; its houses and domes round them.",
    change: r
  }).bind(i, "villageTowers", {
    label: "towers in a village",
    range: {
      min: 0,
      max: 4,
      step: 1
    },
    doc: "How many stand at a village’s.",
    change: r
  }).bind(i, "towers", {
    label: "their height",
    range: {
      min: .4,
      max: 3,
      step: .05
    },
    doc: "How tall the towers stand (× their own).",
    change: r
  }).bind(i, "marks", {
    label: "temples, pads, masts",
    doc: "A stepped temple in a town’s market and a landing pad by it; a mast with its beacon at a village’s green.",
    change: r
  }).bind(i, "room", {
    label: "room round them",
    range: {
      min: 40,
      max: 600,
      step: 10
    },
    doc: "How far apart (m) the big pieces stand: towers, temples, pads, masts.",
    change: r
  }), a.section("kit", "Works", !0).bind(i, "works", {
    label: "works",
    doc: "The working buildings the kit has as works: a granary a tank on its legs, a mill a wind catcher, a kiln or a smokehouse a pump house and its stack (off: tents).",
    change: r
  }).bind(i, "pylons", {
    label: "pylons",
    range: {
      min: 0,
      max: 800,
      step: 10
    },
    doc: "Pylons in a row along the roads, one every so many metres (0: none).",
    change: r
  }).bind(i, "squares", {
    label: "life in the squares",
    range: {
      min: 0,
      max: 3,
      step: .05
    },
    doc: "A little of the kit in the villages’ and towns’ squares: a market’s banners at its edge, a beast of burden or two by its stalls, now and then a walker; a green’s banner and a beast (1: a few; 0: none).",
    change: r
  });
  const l = t.aloft.settings;
  a.section("kit", "In the air", !0).bind(l, "spacing", {
    label: "apart",
    range: {
      min: 80,
      max: 1500,
      step: 10
    },
    doc: "The least distance (m) between two things in the air: the Air brush (F) puts one down a press, and as it’s dragged one each time there’s that much room."
  }).bind(l, "size", {
    label: "size",
    range: {
      min: .3,
      max: 3,
      step: .05
    },
    doc: "How big the next put down are, × each kind’s own (a craft about 18 m, an airship 70, a barge 150)."
  }).bind(l, "lift", {
    label: "height",
    range: {
      min: .2,
      max: 4,
      step: .05
    },
    doc: "How high the next put down fly, × each kind’s own (a skiff low over the land, a barge high)."
  }).bind(l, "roam", {
    label: "roam",
    range: {
      min: 0,
      max: 3,
      step: .05
    },
    doc: "How far they wander from where they were put (a craft round a ring, a skiff and an airship to and fro; 0: they hang still)."
  }).bind(t.about.settings, "share", {
    label: "about the places",
    id: "air.about-places",
    range: {
      min: 0,
      max: 2,
      step: .05
    },
    doc: "A few things in the air about the places, of themselves: over a town an airship or a craft or two, over a village perhaps a craft or a skiff, by a homestead now and then a rock that floats (1: as many as that; 0: none).",
    change: () => t.about.reset()
  }).bind(l, "pace", {
    label: "pace",
    range: {
      min: 0,
      max: 4,
      step: .05
    },
    doc: "How fast they go about it, their screws and sails with them."
  });
  const c = t.strewn.settings;
  a.section("kit", "On the ground", !0).bind(c, "spacing", {
    label: "apart",
    range: {
      min: 60,
      max: 1500,
      step: 10
    },
    doc: "The least distance (m) between two of the kit’s pieces put down by hand: the Kit brush (D) puts one down a press, and as it’s dragged one each time there’s that much room (the big ones keep their own breadth from the rest too)."
  }).bind(c, "size", {
    label: "size",
    range: {
      min: .3,
      max: 2.5,
      step: .05
    },
    doc: "How big the next put down are, × each kind’s own (a camp about 40 m across, a colossus 100 m high, a city of spires 200)."
  }), Yd(a, t);
  const d = t.brush;
  if (d) {
    const C = {
      get where() {
        return $i(d.style)
      },
      set where(J) {
        var ot;
        d.style = ((ot = os[J]) == null ? void 0 : ot.style) ?? os[0].style
      }
    };
    a.section("build", "Homesteads", !0).bind(d, "spacing", {
      label: "spacing",
      range: {
        min: 60,
        max: 1e3,
        step: 5
      },
      doc: "The least distance (m) between two homesteads (the big planet’s: 32 acres, about 2 km)."
    }).bind(d, "frontage", {
      label: "frontage",
      range: {
        min: 0,
        max: 400,
        step: 5
      },
      doc: "A homestead brushed this near a road (m) is put back from it, to front onto it."
    }).bind(C, "where", {
      label: "where they go",
      choices: Object.fromEntries(os.map((J, ot) => [J.name, ot])),
      doc: "Where the homesteads are built: as the land says, or all by a river, on a lake shore, the plains, in the forest, on a mesa."
    })
  }
  pd(a, t.ghosts.settings, "build"), a.section("build", "Hamlets").bind(s, "hamletFewest", {
    label: "fewest homes",
    range: {
      min: 2,
      max: 12,
      step: 1
    },
    doc: "The fewest homes a hamlet has."
  }).bind(s, "hamletMost", {
    label: "most homes",
    range: {
      min: 2,
      max: 16,
      step: 1
    },
    doc: "The most homes a hamlet has."
  }).bind(s, "hamletApart", {
    label: "apart",
    range: {
      min: 30,
      max: 200,
      step: 1
    },
    doc: "How far apart (m) a hamlet’s homes are."
  }), a.section("build", "Fields").bind(xe, "length", {
    label: "plot length",
    range: {
      min: 16,
      max: 200,
      step: 1
    },
    doc: "How long a plot is (m), along its rows."
  }).bind(xe, "width", {
    label: "plot width",
    range: {
      min: 10,
      max: 80,
      step: 1
    },
    doc: "How wide a plot’s strip is (m)."
  }).bind(xe, "gap", {
    label: "headland",
    range: {
      min: 2,
      max: 20,
      step: .5
    },
    doc: "The grass left between plots (m), hedges along some."
  }).bind(xe, "split", {
    label: "split plots",
    range: {
      min: 0,
      max: 1,
      step: .01
    },
    doc: "The share of plots split in two, each half its own crop."
  }).bind(xe, "steepest", {
    label: "steepest",
    range: {
      min: .02,
      max: .6,
      step: .01
    },
    doc: "The steepest ground (rise over run) a plot is laid on."
  }).bind(xe, "paddyReach", {
    label: "paddies within",
    range: {
      min: 0,
      max: 300,
      step: 5
    },
    doc: "How near the water (m) a flat plot can be a rice paddy."
  }).bind(xe, "paddies", {
    label: "paddies",
    range: {
      min: 0,
      max: 1,
      step: .01
    },
    doc: "The share of plots near the water, on flat ground, that are paddies."
  }).bind(xe, "hedges", {
    label: "hedges",
    range: {
      min: 0,
      max: 1,
      step: .01
    },
    doc: "The share of headlands with a hedge along them (a strip’s side; fewer across its ends)."
  });
  const h = (j = t.towns) == null ? void 0 : j.settings,
    u = a.section("build", "Villages and towns").bind(s, "villageReach", {
      label: "village brush",
      range: {
        min: 80,
        max: 800,
        step: 5
      },
      doc: "How far round (m) a village is built: its brush."
    }).bind(s, "townReach", {
      label: "town brush",
      range: {
        min: 80,
        max: 1e3,
        step: 5
      },
      doc: "How far round (m) a town is built: its brush (its fields lie past it)."
    }).bind(s, "townSlope", {
      label: "steepest lot",
      range: {
        min: .05,
        max: 1,
        step: .01
      },
      doc: "The steepest ground (rise over run) a lot is built on: it’s levelled.",
      change: o
    });
  h && u.bind(h, "front", {
    label: "lot frontage",
    range: {
      min: 8,
      max: 40,
      step: .5
    },
    doc: "Metres along a street from one lot to the next.",
    change: o
  }).bind(h, "setback", {
    label: "setback",
    range: {
      min: 0,
      max: 15,
      step: .5
    },
    doc: "Metres from the street’s edge to a building’s front.",
    change: o
  }).bind(h, "square", {
    label: "square size",
    range: {
      min: 8,
      max: 60,
      step: .5
    },
    doc: "How far from where streets meet (m) the lots give way to its square.",
    change: o
  }).bind(h, "squareFrom", {
    label: "squares from",
    range: {
      min: 0,
      max: 3,
      step: .05
    },
    doc: "How built up (0..3: a hamlet, a village, a town) a junction is before it has a square.",
    change: o
  }).bind(h, "stallsFrom", {
    label: "stalls from",
    range: {
      min: 0,
      max: 3,
      step: .05
    },
    doc: "How built up (0..3) before a square has market stalls.",
    change: o
  }).bind(h, "sideFrom", {
    label: "side streets from",
    range: {
      min: 0,
      max: 3,
      step: .05
    },
    doc: "How built up (0..3) before side streets run off the roads.",
    change: o
  }).bind(h, "sideEvery", {
    label: "side street every",
    range: {
      min: 2,
      max: 20,
      step: 1
    },
    doc: "A side street at most every so many lots along a road.",
    change: o
  }).bind(h, "thresholdLow", {
    label: "lots from",
    range: {
      min: 0,
      max: 2,
      step: .05
    },
    doc: "How built up (0..3) a place is before its first lots come.",
    change: o
  }).bind(h, "thresholdSpread", {
    label: "lots fill by",
    range: {
      min: 0,
      max: 4,
      step: .05
    },
    doc: "How much more built up it gets before every lot along the street is taken.",
    change: o
  }).bind(h, "green", {
    label: "green size",
    range: {
      min: 10,
      max: 50,
      step: .5
    },
    doc: "A village green’s radius (m): its well, shade tree, shrine and meeting house.",
    change: o
  }).bind(h, "market", {
    label: "market size",
    range: {
      min: 12,
      max: 60,
      step: .5
    },
    doc: "A town market’s radius (m): its stalls, hall, temple and well.",
    change: o
  }).bind(h, "stallsMost", {
    label: "market stalls",
    range: {
      min: 0,
      max: 24,
      step: 1
    },
    doc: "The most stalls a town’s market has.",
    change: o
  }).bind(h, "core", {
    label: "middle",
    range: {
      min: 0,
      max: 1,
      step: .01
    },
    doc: "The share of a place’s reach that’s its middle: shops, terraced rows, the inn.",
    change: o
  }).bind(h, "edge", {
    label: "outskirts from",
    range: {
      min: 0,
      max: 1,
      step: .01
    },
    doc: "The share of its reach past which it’s the outskirts: workshops, warehouses, granaries, a mill.",
    change: o
  }).bind(h, "shops", {
    label: "shops",
    range: {
      min: 0,
      max: 1,
      step: .01
    },
    doc: "The share of a middle’s lots that are shops (fewer further out).",
    change: o
  }).bind(h, "terraces", {
    label: "terraced rows",
    range: {
      min: 0,
      max: 1,
      step: .01
    },
    doc: "How much of a town’s middle is terraced rows of houses.",
    change: o
  }).bind(h, "workshops", {
    label: "workshops",
    range: {
      min: 0,
      max: 1,
      step: .01
    },
    doc: "The share of the outskirts’ lots that are workshops and stores.",
    change: o
  }).bind(h, "gardens", {
    label: "gardens",
    range: {
      min: 0,
      max: 1,
      step: .01
    },
    doc: "The share of homes with a kitchen garden behind.",
    change: o
  }).bind(h, "yardTrees", {
    label: "fruit trees",
    range: {
      min: 0,
      max: 1,
      step: .01
    },
    doc: "The share of lots with a fruit tree or two in the yard.",
    change: o
  });
  const m = ($ = t.towns) == null ? void 0 : $.plan;
  m && u.bind(m, "lanes", {
    label: "village lanes",
    range: {
      min: 0,
      max: 6,
      step: 1
    },
    doc: "How many lanes run off a village’s main street."
  }).bind(m, "laneLength", {
    label: "lane length",
    range: {
      min: 30,
      max: 250,
      step: 1
    },
    doc: "How far (m) a village’s lane runs."
  }).bind(m, "laneApart", {
    label: "lanes apart",
    range: {
      min: 25,
      max: 150,
      step: 1
    },
    doc: "How far apart (m) a village’s lanes leave its main street."
  }).bind(m, "onRoad", {
    label: "on its road within",
    range: {
      min: 0,
      max: 140,
      step: 1
    },
    doc: "Put this near a road (m), a place is on it; further off, a main street of its own runs to it from the road."
  }).bind(m, "ownStreet", {
    label: "own street past",
    range: {
      min: 20,
      max: 300,
      step: 5
    },
    doc: "How far (m) that main street runs on past its middle (a town’s twice)."
  }).bind(m, "crossLength", {
    label: "cross street",
    range: {
      min: 50,
      max: 500,
      step: 5
    },
    doc: "How far (m) each way a town’s cross street runs through its middle."
  }).bind(m, "block", {
    label: "block",
    range: {
      min: 50,
      max: 300,
      step: 5
    },
    doc: "How far (m) along its main street a town’s next cross streets are."
  }).bind(m, "backStreet", {
    label: "back streets",
    range: {
      min: 30,
      max: 200,
      step: 1
    },
    doc: "How far (m) off its main street a town’s back streets run, closing its blocks."
  }).bind(m, "bridge", {
    label: "bridges up to",
    range: {
      min: 0,
      max: 150,
      step: 1
    },
    doc: "The longest river crossing (m) a town’s street bridges (0: none)."
  }).bind(m, "apart", {
    label: "streets apart",
    range: {
      min: 10,
      max: 80,
      step: 1
    },
    doc: "How far (m) its streets keep from others alongside."
  }).bind(m, "grade", {
    label: "steepest street",
    range: {
      min: .02,
      max: .6,
      step: .01
    },
    doc: "The steepest a place’s street climbs (rise over run)."
  }).bind(m, "fieldsMost", {
    label: "town fields",
    range: {
      min: 0,
      max: 16,
      step: 1
    },
    doc: "The most squares of farmland round a town’s edge."
  }).bind(m, "fieldsSize", {
    label: "field size",
    range: {
      min: 80,
      max: 260,
      step: 5
    },
    doc: "Each square of a town’s farmland (m across)."
  }).bind(m, "fieldsOut", {
    label: "fields out",
    range: {
      min: 0,
      max: 300,
      step: 5
    },
    doc: "How far (m) past a town’s reach its fields lie."
  });
  const g = () => t.retrack();
  a.section("build", "Joining up").bind(s, "autoJoin", {
    label: "join by road",
    doc: "Each new group (a homestead, a hamlet, a village…) joined by road to the nearest other."
  }).bind(s, "joinReach", {
    label: "join within",
    range: {
      min: 200,
      max: 5e3,
      step: 10
    },
    doc: "How far (m) a new group looks for another to join."
  }).bind(s, "trackReach", {
    label: "tracks within",
    range: {
      min: 0,
      max: 800,
      step: 5
    },
    doc: "A homestead this near a road (m) has a track to it.",
    change: () => e(g, "Laying the tracks again")
  });
  const y = () => t.redrawRoads(),
    w = () => e(y, "Drawing the roads again");
  a.section("build", "Roads").bind(Rn, "road", {
    label: "road width",
    range: {
      min: 1,
      max: 14,
      step: .1
    },
    doc: "How wide a road is (m).",
    change: w
  }).bind(Rn, "street", {
    label: "street width",
    range: {
      min: 1,
      max: 14,
      step: .1
    },
    doc: "How wide a town’s side street is (m).",
    change: w
  }).bind(Rn, "track", {
    label: "track width",
    range: {
      min: .5,
      max: 8,
      step: .1
    },
    doc: "How wide a track to a homestead is (m).",
    change: w
  }).bind(In, "road", {
    label: "road clearing",
    range: {
      min: 0,
      max: 20,
      step: .5
    },
    doc: "How far past a road’s edge (m) the forest’s cut back.",
    change: w
  }).bind(In, "street", {
    label: "street clearing",
    range: {
      min: 0,
      max: 20,
      step: .5
    },
    doc: "How far past a street’s edge (m) the forest’s cut back.",
    change: w
  }).bind(In, "track", {
    label: "track clearing",
    range: {
      min: 0,
      max: 20,
      step: .5
    },
    doc: "How far past a track’s edge (m) the forest’s cut back.",
    change: w
  }).bind(co, "grade", {
    label: "hills cost",
    range: {
      min: 0,
      max: 300,
      step: 1
    },
    doc: "What a steep step costs a road (× its length, by the grade squared): more, and roads go round the hills and zigzag up them. For the roads laid from now on."
  }).bind(co, "bridge", {
    label: "bridge cost",
    range: {
      min: 0,
      max: 20,
      step: .1
    },
    doc: "What crossing a river costs a road (acres of road): more, and it crosses once, further round. For the roads laid from now on."
  }).bind(xi, "reach", {
    label: "joins within",
    range: {
      min: 0,
      max: 120,
      step: 1
    },
    doc: "A road begun or ended this near another (m) joins it there. For the roads laid from now on."
  });
  const p = s;
  typeof p.eraseFells == "boolean" && a.section("build", "Eraser").bind(p, "eraseFells", {
    label: "fells the forest",
    doc: "The Erase tool fells the forest under it too, as well as taking away what’s built (off: only what’s built)."
  }), a.section("build", "Building").bind(s, "buildSpeed", {
    label: "build speed",
    range: {
      min: .1,
      max: 10,
      step: .1
    },
    doc: "How fast what’s put down builds itself: roads laid, homesteads and lots grown (× their own pace)."
  }).bind(t.history, "most", {
    label: "undo steps",
    range: {
      min: 5,
      max: 300,
      step: 1
    },
    doc: "How many steps undo (⌘Z) and the history (Y) keep."
  }), t.view && Bc(a, t.view, t.grass, "land"), t.view && Tc(a, t.view.waterLook, "land", t), t.plants && jc(a, t.plants, "land");
  const k = () => {
      var C;
      return (C = t.forest) == null ? void 0 : C.refresh()
    },
    x = () => t.rewood(),
    T = () => e(k, "Standing the forest again"),
    S = () => {
      x(), T()
    };
  a.section("trees", "Woods", !0).bind(t.forestBrush, "each", {
    label: "brush lays",
    range: {
      min: .02,
      max: 1,
      step: .01
    },
    doc: "How much forest the Forest brush lays each time it passes (of a whole wood): a little, so a stroke plants a scatter of trees and each stroke over it more."
  }).bind(Yt, "groves", {
    label: "groves",
    range: {
      min: 0,
      max: 16,
      step: 1
    },
    doc: "How many groves the bare land starts with (the rest is meadow till the forest brush plants it). Made again, what was planted is let go.",
    change: S
  }).bind(Yt, "size", {
    label: "grove size",
    range: {
      min: 80,
      max: 900,
      step: 5
    },
    doc: "How big a grove is across (m), give or take.",
    change: S
  }).bind(Yt, "seed", {
    label: "grove seed",
    range: {
      min: 1,
      max: 99,
      step: 1
    },
    doc: "Which groves (with the world’s own seed).",
    change: S
  }).bind(Yt, "hills", {
    label: "hill forest",
    range: {
      min: 0,
      max: 1,
      step: .01
    },
    doc: "How much forest the hills start with (high or steep ground; the flats stay open to build on).",
    change: S
  }).bind(Yt, "hillFrom", {
    label: "hills from",
    range: {
      min: 0,
      max: 250,
      step: 1
    },
    doc: "How high (m over the board’s sea level) the hill forest starts.",
    change: S
  }).bind(Yt, "hillFull", {
    label: "hills full",
    range: {
      min: 1,
      max: 300,
      step: 1
    },
    doc: "How high (m) the hills are all forest.",
    change: S
  }).bind(Yt, "steepFrom", {
    label: "steep from",
    range: {
      min: 0,
      max: 1.5,
      step: .01
    },
    doc: "How steep (rise over run) a slope starts to be forest, whatever its height.",
    change: S
  }).bind(Yt, "steepFull", {
    label: "steep full",
    range: {
      min: .01,
      max: 2,
      step: .01
    },
    doc: "How steep a slope is all forest.",
    change: S
  }).bind(Yt, "patches", {
    label: "hill patches",
    range: {
      min: 0,
      max: 1,
      step: .01
    },
    doc: "Patches of whole forest on the hills, among the hill forest (0: none; 0.3 about a tenth of the hills, 0.4 a quarter, 0.5 half, 1 all of them).",
    change: S
  }).bind(Yt, "patchSize", {
    label: "patch size",
    range: {
      min: 60,
      max: 900,
      step: 10
    },
    doc: "How big a patch of hill forest is across (m), give or take.",
    change: S
  }), Ec(a, {
    refresh: T
  }, "trees"), _u(a, t, t.instruments.settings, t.clouds.settings), t.declareSky(a), zc(a, t.cameraSettings), _c(a, t.controls.gizmo.settings), Xc(a), Ah(a, t.instruments.settings);
  const M = () => t.showParts();
  a.section("view", "Show", !0).bind(t.shown, "trees", {
    label: "trees",
    doc: "The forest’s trees (off: the ground under them).",
    change: M
  }).bind(t.shown, "roads", {
    label: "roads",
    doc: "The roads, streets and tracks, and their bridges.",
    change: M
  }).bind(t.shown, "homesteads", {
    label: "homesteads",
    doc: "The homesteads: their buildings, fields, trees and plants.",
    change: M
  }).bind(t.shown, "towns", {
    label: "villages and towns",
    doc: "The villages’ and towns’ lots and squares.",
    change: M
  }).bind(t.labels, "shown", {
    label: "names",
    doc: "The groups’ names over them."
  }).bind(t.labels, "reach", {
    label: "names carry",
    range: {
      min: .2,
      max: 4,
      step: .05
    },
    doc: "How far the names are read from, × each kind’s own (a town’s carries furthest)."
  }), a.section("view", "Resolution").bind(t.resolution.settings, "adaptiveResolution", {
    label: "adaptive",
    doc: "Draw at a lower resolution while frames run slow, and back up when they’re quick again (off: always full)."
  }).bind(t.resolution.settings, "minPixelRatio", {
    label: "floor",
    range: {
      min: .4,
      max: 1.25,
      step: .05
    },
    doc: "The lowest it drops to, in pixels drawn per screen pixel: below 0.75 the pen’s dots and hairlines smear."
  });
  const z = (E = t.view) == null ? void 0 : E.sun.shadow;
  z && a.section("view", "Shadows").bind(z, "bias", {
    label: "bias",
    range: {
      min: -.005,
      max: .002,
      step: 1e-4
    },
    doc: "The sun’s shadow map’s depth bias: more negative, less acne, but shadows come away from what casts them."
  }).bind(z, "normalBias", {
    label: "normal bias",
    range: {
      min: 0,
      max: 3,
      step: .01
    },
    doc: "How far (m) along the surface’s normal the shadow’s looked up: more, less acne on slopes."
  })
}
const fa = ir,
  pa = rr,
  Au = new Set([fa, pa]),
  ss = new Map,
  Pu = 150,
  Vo = 300,
  Hu = 350,
  Cu = 1e3,
  Kn = a => a ? [a.x, a.y, a.z, a.distance, a.yaw, a.pitch].map(t => t.toFixed(3)).join(",") : "";
class Ru {
  constructor(t, e) {
    b(this, "scene");
    b(this, "link");
    b(this, "list");
    b(this, "work", new Set);
    b(this, "boards", 0);
    b(this, "timer", 0);
    b(this, "seen", {
      code: "",
      since: 0
    });
    b(this, "kept", null);
    b(this, "written", {
      query: "\0",
      rest: "",
      hour: null,
      camera: "",
      at: -1 / 0
    });
    this.scene = t, this.link = e, this.list = this.declare()
  }
  base(t) {
    return ss.get(t) ?? this.list.base(t)
  }
  start() {
    this.list.restore(this.given()), this.flush();
    const t = this.link.tool;
    return this.scene.setTool(t && Wd.includes(t) ? t : "look"), this.link.seed
  }
  boarded() {
    var s;
    const t = this.list;
    if (this.list = this.declare(), this.boards++ === 0) {
      this.list.restore(this.given(), new Set(t.keys()));
      const n = this.link.camera;
      n && ((s = this.scene.camera) == null || s.snap(n))
    } else this.list.apply(new Map(t.changes(!0)));
    this.flush();
    const e = this.scene.camera;
    this.kept = e ? this.pose(e) : null, this.seen = {
      code: Kn(this.kept),
      since: performance.now()
    }
  }
  put(t) {
    return this.link = Ma(t), this.list.restore(this.given()), this.link
  }
  keep() {
    clearInterval(this.timer), this.timer = window.setInterval(() => this.look(), Pu)
  }
  href() {
    const t = this.scene.camera,
      e = this.query(t && !t.atStart ? t.pose : null);
    return `${location.origin}${Wl("patch-of-moebius",e)}`
  }
  dispose() {
    clearInterval(this.timer)
  }
  declare() {
    const t = new Uc(e => ss.get(e));
    Nu(t, this.scene, e => this.work.add(e));
    for (const [e, s] of t.bases()) ss.has(e) || ss.set(e, s);
    return t
  }
  flush() {
    const t = [...this.work];
    this.work.clear();
    for (const e of t) e()
  }
  given() {
    const t = new Map(this.link.settings);
    return this.link.hour !== void 0 && t.set(fa, this.link.hour), this.link.hourRate !== void 0 && t.set(pa, this.link.hourRate / se), t
  }
  view(t) {
    var i;
    const e = this.scene,
      s = ((i = e.board) == null ? void 0 : i.land.planet.spec.seed) ?? fn.seed,
      n = Number(ss.get(fa) ?? 15.5),
      o = Number(ss.get(pa) ?? 0) * se;
    return {
      seed: s === fn.seed ? null : s,
      hour: dn(e.hour, 3) === dn(n, 3) ? null : e.hour,
      hourRate: Math.abs(e.hourRate - o) < 1e-9 ? null : e.hourRate,
      tool: e.tool === "look" ? null : e.tool,
      camera: t
    }
  }
  settings() {
    return this.list.changes().filter(([t]) => !Au.has(t)).map(([t, e]) => [t, Kc(e)])
  }
  query(t) {
    return Fn(this.view(t), this.settings())
  }
  pose(t) {
    return t.atStart ? null : {
      ...t.pose
    }
  }
  look() {
    const t = this.scene,
      e = t.camera;
    if (!t.board || !e || t.film.playing) return;
    const s = performance.now(),
      n = this.pose(e),
      o = Kn(n);
    o !== this.seen.code && (this.seen = {
      code: o,
      since: s
    });
    const i = s - this.seen.since >= Vo,
      r = !i && e.idle >= Vo / 1e3;
    (i || r) && (this.kept = n);
    const l = this.view(this.kept),
      c = this.settings(),
      d = Fn(l, c),
      h = this.written;
    if (d === h.query) return;
    const u = Fn({
        ...l,
        hour: null,
        camera: null
      }, c),
      m = Kn(this.kept),
      g = t.hourRate > 0,
      y = u !== h.rest || !g && l.hour !== h.hour || i && m !== h.camera;
    s - h.at < (y ? Hu : Cu) || Gl("patch-of-moebius", d) && (this.written = {
      query: d,
      rest: u,
      hour: l.hour,
      camera: m,
      at: s
    })
  }
}
const Iu = 1.5,
  Fu = () => () => {};

function Ou({
  scene: a,
  busy: t
}) {
  const e = (a == null ? void 0 : a.film) ?? null;
  V.useSyncExternalStore((e == null ? void 0 : e.subscribe) ?? Fu, () => (e == null ? void 0 : e.version) ?? 0);
  const s = V.useRef(null);
  s.current ?? (s.current = new URLSearchParams(vi()).has("film"));
  const n = !!(e != null && e.ready) && !t;
  return V.useEffect(() => {
    if (!s.current || !n || !e) return;
    const o = window.setTimeout(() => {
      s.current = !1, e.start()
    }, Iu * 1e3);
    return () => clearTimeout(o)
  }, [n, e]), !a || !e ? null : f.jsx(Kl, {
    className: "pm-dock-film",
    playing: e.playing,
    tip: e.playing ? `Stop the tour · ${ia}` : `Fly round the board’s places · ${ia}`,
    disabled: !n && !e.playing,
    onClick: () => e.toggle()
  })
}
const Bu = [{
    keys: ["drag"],
    does: "Use the tool"
  }, {
    keys: ["rdrag"],
    touch: [],
    does: "Turn and tilt"
  }, {
    keys: ["Space", "drag"],
    touch: [],
    does: "Move over the land"
  }, {
    keys: ["scroll"],
    touch: ["pinch"],
    does: "Come in"
  }],
  qu = "Draw a road, set down a homestead or a town, paint a craft into the sky, and watch it build",
  Du = f.jsxs(f.Fragment, {
    children: [f.jsx("h3", {
      children: "What’s on the screen"
    }), f.jsxs("div", {
      className: "coach__cols",
      children: [f.jsxs("section", {
        children: [f.jsx("h4", {
          children: "Moving"
        }), f.jsxs("p", {
          children: ["Drag ", f.jsx("kbd", {
            children: "V"
          }), " moves over the land, Rotate ", f.jsx("kbd", {
            children: "Q"
          }), " turns and tilts it. With any tool, Space and drag moves, the right button turns, and scrolling comes in, down among the houses."]
        })]
      }), f.jsxs("section", {
        children: [f.jsx("h4", {
          children: "Building"
        }), f.jsxs("p", {
          children: ["Homestead ", f.jsx("kbd", {
            children: "H"
          }), ", Hamlet ", f.jsx("kbd", {
            children: "A"
          }), ", Fields ", f.jsx("kbd", {
            children: "G"
          }), ", Village ", f.jsx("kbd", {
            children: "L"
          }), " and Town ", f.jsx("kbd", {
            children: "T"
          }), " go where you press. A ghost shows what a press would add, red with the reason where it can’t. Each place is named, and joined to the rest by road."]
        })]
      }), f.jsxs("section", {
        children: [f.jsx("h4", {
          children: "Roads, forest, the air, the kit"
        }), f.jsxs("p", {
          children: ["Road ", f.jsx("kbd", {
            children: "R"
          }), ": press and draw it, laid round the hills, bridged over the rivers. Connect ", f.jsx("kbd", {
            children: "C"
          }), " joins two places. Forest", " ", f.jsx("kbd", {
            children: "W"
          }), " plants woods, or fells them with ", f.jsx("kbd", {
            children: "⌥"
          }), ". Air", " ", f.jsx("kbd", {
            children: "F"
          }), " puts a craft, a skiff, an airship or a floating rock in the sky, sparingly; ", f.jsx("kbd", {
            children: "⌥"
          }), " takes them away. Kit ", f.jsx("kbd", {
            children: "D"
          }), " ", "puts the kit’s other pieces about the land, a few at a time: a camp, an outpost, a wreck, a stone ring, a colossus now and then (choose one under the tools, or a mix); ", f.jsx("kbd", {
            children: "⌥"
          }), " takes them away. Erase ", f.jsx("kbd", {
            children: "E"
          }), " clears; ", f.jsx("kbd", {
            children: "["
          }), " ", f.jsx("kbd", {
            children: "]"
          }), " size the brush."]
        })]
      }), f.jsxs("section", {
        children: [f.jsx("h4", {
          children: "The day and the weather"
        }), f.jsx("p", {
          children: "The slider in the bar is the hour, and play lets the day go on: the print warms at dusk and goes blue by night, the windows lit, the stars out. The chip beside it has the weather and the wind; the sun’s orb round the board sets the hour too."
        })]
      }), f.jsxs("section", {
        children: [f.jsx("h4", {
          children: "The tour, palettes and views"
        }), f.jsxs("p", {
          children: ["Tour ", f.jsx("kbd", {
            children: "K"
          }), " flies you round what’s on the land. Palette", " ", f.jsx("kbd", {
            children: "S"
          }), " has seven after the Incal’s panels (", f.jsx("kbd", {
            children: "↑"
          }), " ", f.jsx("kbd", {
            children: "↓"
          }), " step through them). Frame the board ", f.jsx("kbd", {
            children: "B"
          }), ", plan view ", f.jsx("kbd", {
            children: "U"
          }), ", photo mode ", f.jsx("kbd", {
            children: "P"
          }), ", the edge’s measurements ", f.jsx("kbd", {
            children: "M"
          }), ". Undo ", f.jsx("kbd", {
            children: "⌘Z"
          }), ", the history", " ", f.jsx("kbd", {
            children: "Y"
          }), "."]
        })]
      }), f.jsxs("section", {
        children: [f.jsx("h4", {
          children: "Projects and settings"
        }), f.jsxs("p", {
          children: ["What you build is saved as you go: ", f.jsx("kbd", {
            children: "O"
          }), " has your projects, new land and files to share (A Patch of Earth’s open here too). Top right, everything that makes it: the print, the kit, the land;", " ", f.jsx("kbd", {
            children: "`"
          }), " opens it, ", f.jsx("kbd", {
            children: "/"
          }), " searches, and the link copies this view with what you’ve changed."]
        })]
      })]
    }), f.jsx("h3", {
      children: "How it’s made"
    }), f.jsxs("div", {
      className: "coach__cols",
      children: [f.jsxs("section", {
        children: [f.jsx("h4", {
          children: "The land"
        }), f.jsx("p", {
          children: "A Patch of Earth’s: a square 4.8 km across, cut from a small planet’s face and laid flat, its hills, rivers and lakes the planet’s own. New land grows another, and brings its own palette."
        })]
      }), f.jsxs("section", {
        children: [f.jsx("h4", {
          children: "The print"
        }), f.jsx("p", {
          children: "Each pixel’s plate read off the board’s own maps (sand, moss, jungle, field, road, roof, water, rock), printed flat in its pigment, a shade of it out of the light; the pen’s strokes along the land’s form, stipple and pebbles, then a clean line where two plates meet: ligne claire, as the Mœbius strip prints."
        })]
      }), f.jsxs("section", {
        children: [f.jsx("h4", {
          children: "The places"
        }), f.jsx("p", {
          children: "Planned as A Patch of Earth plans them, lot by lot; a share of what stands is the kit’s, sparingly and never the same piece close together: blocks stacked crooked, terraces, slab houses, tanks, wind catchers, a town’s bulb towers at its heart, a stepped temple, masts, pylons down the roads, strange plants in the orchards."
        })]
      }), f.jsxs("section", {
        children: [f.jsx("h4", {
          children: "The kit"
        }), f.jsx("p", {
          children: "The Mœbius strip’s pieces, kept as a kit of plain shapes by role (hull, glass, shell, stone…), each role made in a key colour the print reads back as its plate. Drawn many at once, one instanced mesh a piece’s role."
        })]
      }), f.jsxs("section", {
        children: [f.jsx("h4", {
          children: "The sky"
        }), f.jsx("p", {
          children: "The print’s own: bands from the horizon up, cumulus of round puffs, a ringed planet, buttes far off, stars by night. The board’s clouds still drift over and their shadows print as shade."
        })]
      }), f.jsxs("section", {
        children: [f.jsx("h4", {
          children: "The picture"
        }), f.jsx("p", {
          children: "three.js on WebGPU, its shaders in TSL. The brush, its ghosts and the map’s instruments are drawn over the print, not in it, where nothing of the land is nearer."
        })]
      })]
    }), f.jsxs("p", {
      className: "coach__credits",
      children: ["After Jean Giraud, Mœbius, and his Incal with Alejandro Jodorowsky: inspired by, none of it copied. Drawn with", " ", f.jsx("a", {
        href: "https://threejs.org",
        children: "three.js"
      }), "."]
    })]
  }),
  lr = "homesteader-project",
  ga = 1;
class $t extends Error {}
const cr = a => Math.round(a * 1e3);

function Yo(a, t = 1) {
  const e = new Array(a.length),
    s = new Array(t).fill(0);
  for (let n = 0; n < a.length; n++) {
    const o = cr(a[n]);
    e[n] = o - s[n % t], s[n % t] = o
  }
  return e
}

function Zo(a, t = 1) {
  const e = new Array(a.length),
    s = new Array(t).fill(0);
  for (let n = 0; n < a.length; n++) {
    const o = s[n % t] + a[n];
    s[n % t] = o, e[n] = o / 1e3
  }
  return e
}

function Wu(a) {
  const t = [];
  let e = !1,
    s = 0;
  for (const n of a) n === e ? s++ : (t.push(s), e = n, s = 1);
  return (s || t.length) && t.push(s), t
}

function Gu(a, t) {
  const e = [];
  let s = !1;
  for (const n of a) {
    for (let o = 0; o < n && e.length < t; o++) e.push(s);
    s = !s
  }
  for (; e.length < t;) e.push(!1);
  return e
}

function Jo(a, t) {
  for (; t >= 128;) a.push(t & 127 | 128), t = Math.floor(t / 128);
  a.push(t)
}

function Ku(a, t) {
  if (a.length !== t.length) throw new Error("layers of two sizes");
  const e = [],
    s = t.length;
  let n = 0,
    o = !1;
  for (; n < s;) {
    const i = n;
    for (; n < s && a[n] === t[n];) n++;
    if (n >= s) break;
    const r = n - i,
      l = n;
    let c = n;
    for (; c < s;) {
      if (a[c] !== t[c]) {
        c++;
        continue
      }
      let d = c;
      for (; d < s && d - c < 4 && a[d] === t[d];) d++;
      if (d - c >= 4 || d >= s) break;
      c = d
    }
    Jo(e, r), Jo(e, c - l);
    for (let d = l; d < c; d++) e.push(t[d]);
    o = !0, n = c
  }
  return o ? Uint8Array.from(e) : null
}

function Uu(a, t) {
  let e = 0,
    s = 0;
  const n = () => {
    let o = 0,
      i = 1;
    for (;;) {
      if (e >= a.length) throw new $t("The forest is cut short");
      const r = a[e++];
      if (o += (r & 127) * i, r < 128) return o;
      i *= 128
    }
  };
  for (; e < a.length;) {
    s += n();
    const o = n();
    if (s + o > t.length || e + o > a.length) throw new $t("The forest doesn’t fit the land");
    t.set(a.subarray(e, e + o), s), e += o, s += o
  }
  return t
}

function bn(a) {
  let t = "";
  for (let e = 0; e < a.length; e += 32768) t += String.fromCharCode(...a.subarray(e, e + 32768));
  return btoa(t)
}

function hr(a) {
  const t = atob(a),
    e = new Uint8Array(t.length);
  for (let s = 0; s < t.length; s++) e[s] = t.charCodeAt(s);
  return e
}
async function dr(a, t) {
  const e = new Response(new Blob([a]).stream().pipeThrough(t));
  return new Uint8Array(await e.arrayBuffer())
}
async function ur(a) {
  if (typeof CompressionStream > "u") return {
    bytes: a,
    deflated: !1
  };
  try {
    return {
      bytes: await dr(a, new CompressionStream("deflate-raw")),
      deflated: !0
    }
  } catch {
    return {
      bytes: a,
      deflated: !1
    }
  }
}
async function mr(a) {
  if (typeof DecompressionStream > "u") throw new $t("This browser can’t read a packed save");
  try {
    return await dr(a, new DecompressionStream("deflate-raw"))
  } catch {
    throw new $t("The save is damaged")
  }
}
async function Xo(a) {
  const t = await ur(a);
  return `${t.deflated?"z":"r"}:${bn(t.bytes)}`
}
async function Qo(a) {
  const t = a.slice(0, 2);
  let e;
  try {
    e = hr(a.slice(2))
  } catch {
    throw new $t("The save is damaged")
  }
  if (t === "z:") return mr(e);
  if (t === "r:") return e;
  throw new $t("The save is damaged")
}
const Vu = a => ({
    k: a.kind,
    n: a.name,
    p: Yo(a.points.flat(), 2),
    h: Yo(a.heights),
    b: Wu(a.bridge),
    j: a.joined.flat().map(t => cr(t) / 1e3),
    ...a.first ? {
      f: a.first
    } : {}
  }),
  ti = a => {
    const t = [];
    for (let e = 0; e + 1 < a.length; e += 2) t.push([a[e], a[e + 1]]);
    return t
  };

function Yu(a) {
  if (!a || !Array.isArray(a.p) || !Array.isArray(a.h) || !["road", "street", "track"].includes(a.k)) return null;
  const t = ti(Zo(a.p, 2));
  if (t.length < 2) return null;
  const e = Zo(a.h);
  return e.length !== t.length ? null : {
    kind: a.k,
    name: String(a.n ?? ""),
    points: t,
    heights: e,
    bridge: Gu(Array.isArray(a.b) ? a.b : [], t.length),
    joined: ti(Array.isArray(a.j) ? a.j.map(Number) : []),
    ...Number.isInteger(a.f) && a.f > 0 ? {
      first: a.f
    } : {}
  }
}
const fr = a => a && a.some(t => t !== 0) ? new Uint8Array(a.buffer, a.byteOffset, a.byteLength) : null;

function pr(a, t, e, s) {
  var n, o;
  return {
    format: lr,
    version: ga,
    name: a.name,
    seed: a.seed,
    view: a.view,
    saved: a.saved,
    board: {
      face: t.face,
      groups: t.groups,
      nextGroup: t.nextGroup,
      steads: t.steads,
      roads: t.roads.map(Vu),
      tracks: t.tracks,
      density: e,
      forest: s,
      planted: t.planted,
      ...(n = t.air) != null && n.length ? {
        air: t.air
      } : {},
      ...(o = t.strewn) != null && o.length ? {
        strewn: t.strewn
      } : {}
    }
  }
}
async function Un(a, t) {
  const e = fr(t.density);
  return pr(a, t, e ? await Xo(e) : null, t.forest ? await Xo(t.forest) : null)
}

function Zu(a, t) {
  const e = fr(t.density);
  return pr(a, t, e ? `r:${bn(e)}` : null, t.forest ? `r:${bn(t.forest)}` : null)
}
const Vn = {},
  qt = a => typeof a == "number" && Number.isFinite(a),
  Ju = ["homestead", "hamlet", "fields", "village", "town"];
async function Yn(a) {
  var y;
  if (!a || typeof a != "object") throw new $t("That isn’t a Homesteader project");
  const t = a;
  if (t.format !== lr) throw new $t("That isn’t a Homesteader project");
  let e = Number(t.version);
  if (!Number.isInteger(e) || e < 1) throw new $t("That project’s version can’t be read");
  if (e > ga) throw new $t("That project was saved by a newer Homesteader: reload the page to read it");
  for (; e < ga;)(y = Vn[e]) == null || y.call(Vn, t), e++;
  const s = Number(t.seed);
  if (!Number.isInteger(s) || s <= 0) throw new $t("That project has no land");
  const n = t.board ?? {},
    o = (Array.isArray(n.steads) ? n.steads : []).filter(w => !!w && qt(w.x) && qt(w.z) && qt(w.seed)),
    i = (Array.isArray(n.roads) ? n.roads : []).map(Yu).filter(w => !!w),
    r = (Array.isArray(n.groups) ? n.groups : []).filter(w => !!w && qt(w.id) && qt(w.x) && qt(w.z) && Ju.includes(w.kind)).map(w => ({
      id: w.id,
      kind: w.kind,
      x: w.x,
      z: w.z,
      ...qt(w.reach) ? {
        reach: w.reach
      } : {},
      steads: (Array.isArray(w.steads) ? w.steads : []).filter(p => Number.isInteger(p) && p >= 0 && p < o.length),
      joined: (Array.isArray(w.joined) ? w.joined : []).filter(qt)
    })),
    l = (Array.isArray(n.tracks) ? n.tracks : []).filter(w => Array.isArray(w) && Number.isInteger(w[0]) && Number.isInteger(w[1]) && w[0] >= 0 && w[0] < o.length && w[1] >= -1 && w[1] < i.length);
  let c = null;
  if (typeof n.density == "string") {
    const w = await Qo(n.density);
    if (w.byteLength % 4) throw new $t("The towns are damaged");
    c = new Float32Array(w.buffer.slice(w.byteOffset, w.byteOffset + w.byteLength))
  }
  const d = typeof n.forest == "string" ? await Qo(n.forest) : null,
    h = (Array.isArray(n.planted) ? n.planted : []).filter(w => Array.isArray(w) && w.every(qt) && (w.length === 3 || w.length === 4 && w[3] === 1)),
    u = (Array.isArray(n.air) ? n.air : []).filter(w => !!w && Object.prototype.hasOwnProperty.call(Ve, w.name) && Ve[w.name].stands === "air" && [w.k, w.x, w.z, w.lift, w.yaw, w.size, w.seed].every(qt)),
    m = (Array.isArray(n.strewn) ? n.strewn : []).filter(w => !!w && Li(w.kind) && [w.k, w.x, w.z, w.yaw, w.size].every(qt)),
    g = Math.max(qt(n.nextGroup) ? n.nextGroup : 1, ...r.map(w => w.id + 1));
  return {
    meta: {
      name: typeof t.name == "string" ? t.name : "A project",
      seed: s,
      view: typeof t.view == "string" ? t.view : "",
      saved: qt(t.saved) ? t.saved : Date.now()
    },
    board: {
      face: qt(n.face) ? n.face : 0,
      groups: r,
      nextGroup: g,
      steads: o,
      roads: i,
      tracks: l,
      density: c,
      forest: d,
      planted: h,
      air: u,
      strewn: m
    }
  }
}
async function ei(a) {
  const t = new TextEncoder().encode(JSON.stringify(a));
  return ur(t)
}
async function Xu(a, t) {
  const e = t ? await mr(a) : a;
  try {
    return JSON.parse(new TextDecoder().decode(e))
  } catch {
    throw new $t("The save is damaged")
  }
}

function Qu(a) {
  const t = a.board;
  return t ? t.land.forest[t.spec.face].slice() : null
}

function si(a, t) {
  const e = a.projectParts();
  if (!e) return null;
  const s = new Map,
    n = [];
  for (const u of e.steads.steads.values()) {
    if (u.going) continue;
    s.set(u.id, n.length);
    const {
      x: m,
      z: g,
      seed: y,
      place: w,
      character: p,
      metres: k,
      fieldsOnly: x,
      set: T
    } = u, {
      plots: S,
      frame: M,
      hut: z
    } = u, j = {
      x: m,
      z: g,
      seed: y,
      place: w
    };
    p !== void 0 && (j.character = p), k !== void 0 && (j.metres = k), x && (j.fieldsOnly = !0), T !== void 0 && (j.set = T), S && (j.plots = S), M && (j.frame = M), z !== void 0 && (j.hut = z), n.push(j)
  }
  const o = new Map,
    i = [];
  for (const u of e.roads.roads.values()) u.going || (o.set(u.id, i.length), i.push({
    kind: u.kind,
    name: u.name,
    points: u.points.map(([m, g]) => [m, g]),
    heights: u.heights.slice(),
    bridge: u.bridge.slice(),
    joined: u.joined.map(([m, g]) => [m, g]),
    ...u.first ? {
      first: u.first
    } : {}
  }));
  const r = [];
  for (const u of e.groups.values()) {
    const m = u.steads.map(g => s.get(g)).filter(g => g !== void 0);
    n.forEach((g, y) => {
      g.set === u.id && !m.includes(y) && m.push(y)
    }), r.push({
      id: u.id,
      kind: u.kind,
      x: u.x,
      z: u.z,
      ...u.reach !== void 0 ? {
        reach: u.reach
      } : {},
      steads: m,
      joined: [...u.joined]
    })
  }
  const l = [];
  for (const [u, m] of e.tracks) {
    const g = s.get(u);
    g !== void 0 && l.push([g, o.get(m) ?? -1])
  }
  const c = e.towns.density.some(u => u !== 0) ? e.towns.density.slice() : null,
    d = e.board.spec.face,
    h = t ? Ku(t, e.board.land.forest[d]) : null;
  return {
    face: d,
    groups: r,
    nextGroup: e.nextGroup(),
    steads: n,
    roads: i,
    tracks: l,
    density: c,
    forest: h,
    planted: e.forest.plantings.map(u => [...u]),
    air: a.aloft.specs(),
    strewn: a.strewn.specs()
  }
}

function ni(a) {
  var t, e;
  return !a.groups.length && !a.steads.length && !a.roads.length && !a.density && !a.forest && !a.planted.length && !((t = a.air) != null && t.length) && !((e = a.strewn) != null && e.length)
}

function ai(a, t) {
  const e = a.projectParts();
  if (!e) return !1;
  const {
    board: s,
    roads: n,
    steads: o,
    towns: i,
    forest: r
  } = e;
  for (const [h, u, m, g] of t.planted) r.plant(h, u, m, g === 1);
  const l = t.roads.map(h => {
      const u = n.add(h.points, h.kind, {
        name: h.name,
        laid: {
          points: h.points,
          heights: h.heights,
          bridge: h.bridge,
          joined: h.joined,
          first: h.first
        }
      });
      return u && (u.age = 1e4), (u == null ? void 0 : u.id) ?? -1
    }),
    c = t.steads.map(h => o.add({
      ...h,
      grown: !0
    }).id);
  for (const h of t.groups) {
    const u = {
      id: h.id,
      kind: h.kind,
      x: h.x,
      z: h.z,
      steads: h.steads.map(m => c[m]).filter(m => m !== void 0),
      joined: new Set(h.joined)
    };
    h.reach !== void 0 && (u.reach = h.reach), e.groups.set(h.id, u)
  }
  e.setNextGroup(Math.max(e.nextGroup(), t.nextGroup, ...t.groups.map(h => h.id + 1)));
  for (const [h, u] of t.tracks) {
    const m = c[h];
    m !== void 0 && e.tracks.set(m, u >= 0 ? l[u] : -1)
  }
  t.density && t.density.length === i.density.length && i.density.set(t.density);
  const d = s.spec.face;
  t.forest && t.face === d && (tm(t.forest, s.land.forest[d]), s.land.restamp(d, 0, 0, mn - 1, mn - 1));
  for (const h of t.air ?? []) a.aloft.add(h);
  for (const h of t.strewn ?? []) a.strewn.add(h);
  return i.layout(), !0
}

function tm(a, t) {
  const e = t.slice();
  try {
    Uu(a, e), t.set(e)
  } catch (s) {
    console.warn("Homesteader project: the forest", s)
  }
}
const wa = "patch-of-moebius.projects",
  Fs = a => `patch-of-moebius.picture.${a}`,
  yn = a => `patch-of-moebius.save.${a}`;

function Qt() {
  try {
    return window.localStorage ?? null
  } catch {
    return null
  }
}

function em() {
  var t;
  const a = {
    version: 1,
    last: null,
    projects: []
  };
  try {
    const e = (t = Qt()) == null ? void 0 : t.getItem(wa);
    if (!e) return a;
    const s = JSON.parse(e);
    return Array.isArray(s.projects) ? {
      version: 1,
      last: typeof s.last == "string" ? s.last : null,
      projects: s.projects.filter(n => !!n && typeof n.id == "string" && typeof n.name == "string")
    } : a
  } catch {
    return a
  }
}

function sm(a, t) {
  var s;
  const e = JSON.stringify({
    version: 1,
    last: a,
    projects: t
  });
  try {
    const n = Qt();
    return n ? (n.setItem(wa, e), !0) : !1
  } catch {
    if (am(t)) try {
      return (s = Qt()) == null || s.setItem(wa, e), !0
    } catch {
      return !1
    }
    return !1
  }
}

function nm(a) {
  var t;
  try {
    return ((t = Qt()) == null ? void 0 : t.getItem(Fs(a))) ?? null
  } catch {
    return null
  }
}

function ba(a, t) {
  const e = Qt();
  if (!e) return !1;
  try {
    return t ? e.setItem(Fs(a), t) : e.removeItem(Fs(a)), !0
  } catch {
    return !1
  }
}

function am(a) {
  const t = Qt();
  if (!t) return !1;
  const e = a.slice().sort((n, o) => n.changed - o.changed).slice(0, Math.max(1, Math.floor(a.length / 3)));
  let s = !1;
  for (const n of e) try {
    t.getItem(Fs(n.id)) !== null && (t.removeItem(Fs(n.id)), s = !0)
  } catch {}
  return s
}
const om = "patch-of-moebius",
  kn = "saves";
let oi = null;

function $a() {
  return oi ?? (oi = new Promise(a => {
    let t = !1;
    const e = s => {
      t || (t = !0, a(s))
    };
    setTimeout(() => e(null), 4e3);
    try {
      const s = indexedDB.open(om, 1);
      s.onupgradeneeded = () => {
        s.result.objectStoreNames.contains(kn) || s.result.createObjectStore(kn)
      }, s.onsuccess = () => e(s.result), s.onerror = () => e(null), s.onblocked = () => e(null)
    } catch {
      e(null)
    }
  })), oi
}

function Ta(a, t, e) {
  return new Promise((s, n) => {
    try {
      const o = a.transaction(kn, t),
        i = e(o.objectStore(kn));
      o.oncomplete = () => s(i.result), o.onerror = () => n(o.error ?? i.error), o.onabort = () => n(o.error ?? new Error("aborted"))
    } catch (o) {
      n(o)
    }
  })
}
async function Zn(a, t) {
  var s;
  const e = await $a();
  if (e) try {
    await Ta(e, "readwrite", n => n.put(t, a));
    try {
      (s = Qt()) == null || s.removeItem(yn(a))
    } catch {}
    return "db"
  } catch {}
  try {
    const n = Qt();
    return n ? (n.setItem(yn(a), `${t.deflated?"z":"r"}:${bn(t.bytes)}`), "local") : null
  } catch {
    return null
  }
}
async function ii(a, t) {
  var e;
  if (t === "db") {
    const s = await $a();
    if (!s) return null;
    try {
      const n = await Ta(s, "readonly", o => o.get(a));
      return n && n.bytes instanceof Uint8Array ? n : null
    } catch {
      return null
    }
  }
  try {
    const s = (e = Qt()) == null ? void 0 : e.getItem(yn(a));
    return s ? {
      bytes: hr(s.slice(2)),
      deflated: s[0] === "z"
    } : null
  } catch {
    return null
  }
}
async function im(a) {
  var e;
  try {
    (e = Qt()) == null || e.removeItem(yn(a))
  } catch {}
  ba(a, null);
  const t = await $a();
  if (t) try {
    await Ta(t, "readwrite", s => s.delete(a))
  } catch {}
}

function Jn() {
  return `${Date.now().toString(36)}${Math.random().toString(36).slice(2,7)}`
}
const ja = "patch-of-moebius.rescue";

function rm(a, t, e) {
  var s;
  try {
    return (s = Qt()) == null || s.setItem(ja, JSON.stringify({
      id: a,
      saved: t,
      file: e
    })), !0
  } catch {
    return !1
  }
}

function lm() {
  var a;
  try {
    const t = (a = Qt()) == null ? void 0 : a.getItem(ja);
    if (!t) return null;
    const e = JSON.parse(t);
    return typeof e.id != "string" || typeof e.saved != "number" ? null : {
      id: e.id,
      saved: e.saved,
      file: e.file
    }
  } catch {
    return null
  }
}

function Xn() {
  var a;
  try {
    (a = Qt()) == null || a.removeItem(ja)
  } catch {}
}
const ri = 700,
  cm = 1500,
  hm = 400,
  dm = 2e3,
  um = ["at", "cam", "hour", "pace", "tool"],
  Qn = "Can’t save here: this window keeps nothing (a private window?) or it’s full. Export to keep a copy.";

function js(a) {
  const t = new URLSearchParams(a);
  for (const e of um) t.delete(e);
  return t.toString()
}

function mm(a) {
  let t = 0;
  for (const s of a.roads)
    if (s.kind !== "track")
      for (let n = 1; n < s.points.length; n++) {
        const [o, i] = s.points[n - 1], [r, l] = s.points[n];
        t += Math.hypot(r - o, l - i)
      }
  const e = s => a.groups.filter(n => n.kind === s);
  return {
    homes: a.steads.filter(s => !s.fieldsOnly).length,
    km: Math.round(t / 10) / 100,
    hamlets: e("hamlet").length,
    villages: e("village").length,
    towns: e("town").length,
    fields: a.steads.reduce((s, n) => {
      var o;
      return s + (((o = n.plots) == null ? void 0 : o.length) ?? 0)
    }, 0)
  }
}
class fm {
  constructor(t, e) {
    b(this, "entries", []);
    b(this, "current", null);
    b(this, "state", "fresh");
    b(this, "problem", null);
    b(this, "toast", null);
    b(this, "opening", null);
    b(this, "version", 0);
    b(this, "scene");
    b(this, "links", null);
    b(this, "hooks");
    b(this, "listeners", new Set);
    b(this, "base", null);
    b(this, "seen", "");
    b(this, "savedAt", "");
    b(this, "seenLand", "");
    b(this, "timer", 0);
    b(this, "poll", 0);
    b(this, "viewWritten", 0);
    b(this, "queue", Promise.resolve());
    b(this, "lastId", null);
    b(this, "continuing", null);
    b(this, "early", null);
    b(this, "rescue", null);
    b(this, "restoring", !1);
    b(this, "pictures", new Map);
    b(this, "planets", new Map);
    b(this, "stops", []);
    this.scene = t, this.hooks = e;
    const s = em();
    this.entries = s.projects.sort((r, l) => l.changed - r.changed), this.lastId = s.last;
    const n = lm();
    n && this.entries.some(r => r.id === n.id) ? this.rescue = n : n && Xn(), this.poll = window.setInterval(() => this.look(), hm);
    const o = () => {
        this.dirty() && (this.keepNow(), this.save("leave"))
      },
      i = () => {
        document.visibilityState === "hidden" && o()
      };
    addEventListener("pagehide", o), document.addEventListener("visibilitychange", i), this.stops.push(() => {
      removeEventListener("pagehide", o), document.removeEventListener("visibilitychange", i)
    })
  }
  subscribe(t) {
    return this.listeners.add(t), () => {
      this.listeners.delete(t)
    }
  }
  emit() {
    this.version++;
    for (const t of this.listeners) t()
  }
  say(t, e = !1) {
    this.toast = {
      text: t,
      at: performance.now(),
      bad: e
    }, this.emit()
  }
  picture(t) {
    return this.pictures.has(t) || this.pictures.set(t, nm(t)), this.pictures.get(t) ?? null
  }
  get coming() {
    return this.opening ? this.entries.find(t => t.id === this.opening) ?? null : this.continuing
  }
  get none() {
    return !this.entries.length && !this.current && !this.continuing && !this.opening && !this.restoring
  }
  laid() {
    this.seen = this.signature(), this.soon(ri)
  }
  get bytes() {
    return this.entries.reduce((t, e) => t + (e.bytes || 0), 0)
  }
  start(t) {
    const e = this.entries.find(r => r.id === this.lastId) ?? null;
    if (!e) return t;
    const s = Ma(t),
      n = s.seed === void 0 && !s.camera && s.hour === void 0 && s.hourRate === void 0 && !s.tool && s.settings.size === 0,
      o = s.seed ?? fn.seed;
    if (!n && o !== e.seed || (this.continuing = e, this.early = this.load(e), this.early.catch(() => {}), !n)) return t;
    const i = Ul(new URLSearchParams(t));
    return [e.view, i].filter(Boolean).join("&")
  }
  follow(t) {
    this.links = t
  }
  boarded() {
    const t = this.scene.board;
    if (this.base = Qu(this.scene), t && this.remember(t.land.planet.spec.seed, t.land.planet), this.restoring) return;
    const e = this.continuing;
    if (e && e.seed === (t == null ? void 0 : t.land.planet.spec.seed)) {
      this.bringBack(e);
      return
    }
    this.continuing = null, this.early = null, this.current = null, this.state = "fresh", this.settle(), this.emit()
  }
  async bringBack(t) {
    var n;
    this.restoring = !0;
    const e = this.scene.board;
    let s = !1;
    try {
      const o = await (this.early ?? this.load(t));
      if (this.scene.board !== e) return;
      if (!ai(this.scene, o.board)) throw new Error("no board");
      this.current = t, this.state = "saved", this.lastId = t.id, s = !0, this.say(`Back where you left off · ${t.name}`)
    } catch (o) {
      console.warn("Homesteader: the last project", o), this.current = null, this.state = "fresh", this.say(o instanceof $t ? `Couldn’t bring back ${t.name}: ${o.message}` : `Couldn’t bring back ${t.name}`, !0)
    } finally {
      const o = ((n = this.rescue) == null ? void 0 : n.id) === t.id;
      this.early = null, this.continuing = null, this.restoring = !1, this.settle(), s && o && this.save("auto"), this.hooks.changed(), this.emit()
    }
  }
  leave() {
    this.restoring || this.dirty() && this.save("leave")
  }
  dispose() {
    clearInterval(this.poll), clearTimeout(this.timer), this.dirty() && this.save("leave");
    for (const t of this.stops) t();
    this.listeners.clear()
  }
  signature() {
    const t = this.scene.projectParts();
    return t ? [this.scene.history.revision, t.roads.version, t.steads.steads.size, t.forest.plantings.length].join(":") : ""
  }
  view() {
    var e;
    const t = ((e = this.links) == null ? void 0 : e.href()) ?? "";
    return Vl(t)
  }
  settle() {
    this.seen = this.savedAt = this.signature(), this.seenLand = js(this.view())
  }
  dirty() {
    if (!this.scene.board || this.restoring) return !1;
    if (this.signature() !== this.savedAt) return !0;
    const t = this.current;
    return !!t && js(this.view()) !== js(t.view)
  }
  look() {
    if (this.restoring || this.opening || !this.scene.board) return;
    const t = this.signature();
    t !== this.seen && (this.seen = t, t !== this.savedAt && this.soon(ri));
    const e = this.current,
      s = this.view(),
      n = js(s);
    if (n !== this.seenLand && (this.seenLand = n, e && n !== js(e.view) && this.soon(cm)), !e || s === e.view || this.timer) return;
    const o = performance.now();
    o - this.viewWritten < dm || (this.viewWritten = o, e.view = s, this.writeList())
  }
  soon(t) {
    clearTimeout(this.timer), this.timer = window.setTimeout(() => {
      this.timer = 0, this.save("auto")
    }, t), this.state !== "failed" && (this.state = "waiting"), this.emit()
  }
  writeList() {
    return this.current && (this.lastId = this.current.id), sm(this.lastId, this.entries)
  }
  nameNow() {
    var s;
    const t = this.scene.projectParts(),
      e = ((s = this.scene.board) == null ? void 0 : s.land.planet.spec.seed) ?? 0;
    if (t) {
      const n = [...t.groups.values()];
      for (const o of ["town", "village", "hamlet", "homestead"])
        for (const i of n) {
          if (i.kind !== o) continue;
          const r = t.nameOf(i);
          if (r) return r
        }
    }
    return `${Lc(e,"village").split(" ")[0]} Valley`
  }
  countsNow() {
    const t = this.scene.counts(),
      e = this.scene.projectParts(),
      s = n => e ? [...e.groups.values()].filter(o => o.kind === n).length : 0;
    return {
      homes: t.homes + t.buildings,
      km: Math.round(t.km * 100) / 100,
      hamlets: s("hamlet"),
      villages: s("village"),
      towns: s("town"),
      fields: t.fields
    }
  }
  entryNow() {
    const t = this.scene.board;
    if (!t) return null;
    const e = t.land.planet.spec.seed,
      s = Date.now(),
      n = this.current ?? {
        id: Jn(),
        name: "",
        named: !1,
        seed: e,
        created: s,
        changed: s,
        counts: this.countsNow(),
        view: "",
        bytes: 0,
        where: "db"
      };
    return this.current = n, n.view = this.view(), n.changed = s, n.seed = e, n.counts = this.countsNow(), n.named || (n.name = this.freeName(this.nameNow(), n)), n
  }
  metaOf(t) {
    return {
      name: t.name,
      seed: t.seed,
      view: t.view,
      saved: t.changed
    }
  }
  save(t = "auto") {
    clearTimeout(this.timer), this.timer = 0;
    const e = this.scene;
    if (this.restoring || !e.board) return Promise.resolve(!1);
    const s = si(e, this.base);
    if (!s) return Promise.resolve(!1);
    const n = this.signature();
    if (!this.current && ni(s) && t !== "asked") return this.savedAt = n, this.state = "fresh", this.emit(), Promise.resolve(!1);
    const o = this.entryNow();
    if (!o) return Promise.resolve(!1);
    const i = this.metaOf(o);
    return this.savedAt = n, this.state = "saving", this.emit(), this.enqueue(async () => {
      var l;
      let r = null;
      try {
        const c = await ei(await Un(i, s));
        r = await Zn(o.id, c), r && (o.where = r, o.bytes = c.bytes.length)
      } catch (c) {
        console.warn("Homesteader: saving", c)
      }
      if (!r) return this.current === o && (this.savedAt = "", this.state = "failed"), this.problem = Qn, this.emit(), !1;
      if (this.problem = null, ((l = this.rescue) == null ? void 0 : l.id) === o.id && this.rescue.saved <= i.saved && (this.rescue = null, Xn()), this.entries.includes(o) || this.entries.unshift(o), this.entries.sort((c, d) => d.changed - c.changed), t !== "leave") {
        const c = await this.grab();
        c && ba(o.id, c) && this.pictures.set(o.id, c)
      }
      return this.writeList() || (this.problem = Qn), this.current === o && (this.state = this.timer ? "waiting" : "saved"), this.emit(), !0
    })
  }
  keepNow() {
    const t = si(this.scene, this.base);
    if (!t || !this.current && ni(t)) return;
    const e = this.entryNow();
    if (!e) return;
    const s = Zu(this.metaOf(e), t);
    rm(e.id, e.changed, s) && (this.rescue = {
      id: e.id,
      saved: e.changed,
      file: s
    }, this.entries.includes(e) || this.entries.unshift(e), this.writeList())
  }
  async saveNow() {
    var e;
    await this.save("asked") ? this.say(`Saved · ${((e=this.current)==null?void 0:e.name)??""}`) : this.problem && this.say(this.problem, !0)
  }
  async flush() {
    (this.dirty() || this.timer) && await this.save("auto"), await this.queue
  }
  enqueue(t) {
    const e = this.queue.then(t, t);
    return this.queue = e.catch(() => {}), e
  }
  grab() {
    const {
      stage: t
    } = this.scene;
    return document.hidden ? Promise.resolve(null) : new Promise(e => {
      let s = !1;
      const n = i => {
          s || (s = !0, e(i))
        },
        o = t.onFrame(() => {
          o(), queueMicrotask(() => {
            try {
              const i = t.canvas,
                r = 240,
                l = 150,
                c = document.createElement("canvas");
              c.width = r, c.height = l;
              const d = c.getContext("2d");
              if (!d || !i.width || !i.height) return n(null);
              const h = Math.max(r / i.width, l / i.height),
                u = r / h,
                m = l / h;
              d.drawImage(i, (i.width - u) / 2, (i.height - m) / 2, u, m, 0, 0, r, l), n(c.toDataURL("image/jpeg", .72))
            } catch {
              n(null)
            }
          })
        });
      setTimeout(() => {
        o(), n(null)
      }, 2e3)
    })
  }
  async load(t) {
    const e = this.rescue;
    if ((e == null ? void 0 : e.id) === t.id) try {
      return await Yn(e.file)
    } catch (n) {
      console.warn("Homesteader: the copy kept as the page went", n)
    }
    const s = await ii(t.id, t.where);
    if (!s) throw new $t("its save isn’t here any more");
    return Yn(await Xu(s.bytes, s.deflated))
  }
  remember(t, e) {
    for (this.planets.delete(t), this.planets.set(t, e); this.planets.size > 3;) this.planets.delete(this.planets.keys().next().value)
  }
  landFor(t) {
    const e = this.planets.get(t);
    return e ? Promise.resolve(e) : Nc(Ac(t)).catch(() => this.scene.make(t))
  }
  async open(t) {
    var n, o, i;
    const e = this.entries.find(r => r.id === t);
    if (!e || this.opening || e === this.current) return;
    this.opening = t, this.emit(), await this.flush(), this.hooks.busy(`Opening ${e.name}`);
    let s = !1;
    try {
      const r = await this.load(e),
        l = await this.landFor(r.meta.seed);
      this.hooks.busy(`Opening ${e.name}`), this.restoring = !0;
      const c = (n = this.links) == null ? void 0 : n.put(e.view || r.meta.view);
      if (this.current = null, this.state = "fresh", this.scene.show(l), !ai(this.scene, r.board)) throw new $t("there was no board to put it on");
      const d = this.scene.board;
      d && ((o = this.scene.camera) == null || o.snap((c == null ? void 0 : c.camera) ?? ya.startPose(d))), this.current = e, this.state = "saved", this.writeList(), this.say(`Opened · ${e.name}`), s = !0
    } catch (r) {
      console.warn("Homesteader: opening a project", r), this.say(r instanceof $t ? `Couldn’t open ${e.name}: ${r.message}` : `Couldn’t open ${e.name}`, !0)
    } finally {
      this.restoring = !1, this.opening = null, this.settle(), s && ((i = this.rescue) == null ? void 0 : i.id) === e.id && this.save("auto"), this.hooks.busy(null), this.hooks.changed(), this.emit()
    }
  }
  async newLand() {
    await this.flush(), await this.scene.newWorld()
  }
  async startAgain() {
    var e;
    const t = (e = this.scene.board) == null ? void 0 : e.land.planet;
    t && (await this.flush(), this.scene.show(t), this.say("A bare board, on the same land"))
  }
  rename(t, e) {
    const s = this.entries.find(o => o.id === t),
      n = e.trim().slice(0, 80);
    !s || !n || n === s.name || (s.name = n, s.named = !0, this.writeList(), this.emit())
  }
  freeName(t, e) {
    const s = new Set(this.entries.filter(o => o !== e).map(o => o.name));
    if (!s.has(t)) return t;
    const n = t.replace(/ \d+$/, "");
    for (let o = 2;; o++)
      if (!s.has(`${n} ${o}`)) return `${n} ${o}`
  }
  async duplicate(t) {
    const e = this.entries.find(l => l.id === t);
    if (!e) return;
    e === this.current && await this.flush();
    const s = await ii(e.id, e.where),
      n = Date.now(),
      o = {
        ...e,
        counts: {
          ...e.counts
        },
        id: Jn(),
        name: this.freeName(`${e.name} copy`),
        named: !0,
        created: n,
        changed: n
      },
      i = s ? await Zn(o.id, s) : null;
    if (!i) {
      this.say(`Couldn’t copy ${e.name}`, !0);
      return
    }
    o.where = i;
    const r = this.picture(e.id);
    r && ba(o.id, r) && this.pictures.set(o.id, r), this.entries.unshift(o), this.writeList(), this.say(`Copied · ${o.name}`)
  }
  async remove(t) {
    var n, o;
    const e = this.entries.find(i => i.id === t);
    if (!e) return;
    const s = e === this.current;
    if (s && (clearTimeout(this.timer), this.timer = 0), await this.queue, this.entries = this.entries.filter(i => i !== e), this.pictures.delete(t), this.lastId === t && (this.lastId = null), ((n = this.rescue) == null ? void 0 : n.id) === t && (this.rescue = null, Xn()), e === this.current && (this.current = null, this.savedAt = this.signature()), this.writeList(), this.emit(), await im(t), s) {
      const i = (o = this.scene.board) == null ? void 0 : o.land.planet;
      i && this.scene.show(i)
    }
    this.say(`Deleted · ${e.name}`)
  }
  async fileText(t) {
    const e = this.entries.find(o => o.id === t);
    if (!e) throw new $t("That project isn’t here");
    e === this.current && await this.flush();
    const s = await this.load(e),
      n = await Un({
        ...s.meta,
        name: e.name,
        view: e.view || s.meta.view
      }, s.board);
    return {
      name: e.name,
      text: JSON.stringify(n)
    }
  }
  async exportFile(t) {
    try {
      const {
        name: e,
        text: s
      } = await this.fileText(t), n = URL.createObjectURL(new Blob([s], {
        type: "application/json"
      })), o = document.createElement("a");
      o.download = `${e.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")||"project"}.homesteader.json`, o.href = n, o.click(), setTimeout(() => URL.revokeObjectURL(n), 4e3), this.say(`Exported · ${e}`)
    } catch (e) {
      this.say(e instanceof $t ? `Couldn’t export: ${e.message}` : "Couldn’t export", !0)
    }
  }
  async importText(t, e = "that file") {
    try {
      let s;
      try {
        s = JSON.parse(t)
      } catch {
        throw new $t("That isn’t a Homesteader project")
      }
      const n = await Yn(s),
        o = Date.now(),
        i = {
          id: Jn(),
          name: this.freeName(n.meta.name.trim().slice(0, 80) || "A project"),
          named: !0,
          seed: n.meta.seed,
          created: o,
          changed: o,
          counts: mm(n.board),
          view: n.meta.view,
          bytes: 0,
          where: "db"
        },
        r = await ei(await Un({
          ...n.meta,
          name: i.name
        }, n.board)),
        l = await Zn(i.id, r);
      if (!l) throw new $t(Qn);
      return i.where = l, i.bytes = r.bytes.length, this.entries.unshift(i), this.writeList(), this.emit(), await this.open(i.id), !0
    } catch (s) {
      return console.warn("Homesteader: importing", e, s), this.say(s instanceof $t ? s.message : `Couldn’t read ${e} as a project`, !0), !1
    }
  }
  async importFile(t) {
    return t.size > 64 * 1024 * 1024 ? (this.say("That file’s too big to be a project", !0), !1) : this.importText(await t.text(), t.name)
  }
}
const we = {
  folder: "M3 6.2c0-.9.7-1.6 1.6-1.6h3.2l1.6 1.8h6c.9 0 1.6.7 1.6 1.6v6.6c0 .9-.7 1.6-1.6 1.6H4.6c-.9 0-1.6-.7-1.6-1.6zM3 8.6h14",
  land: "M2.5 15.5 7.5 8l3 4 2-2.5 5 6M13 5.5h.01M13 3.2v1M15.3 5.5h-1",
  again: "M4.5 10a5.5 5.5 0 1 0 1.6-3.9M4.5 3.5v3h3",
  import: "M10 3.5v9M6 8.5l4 4 4-4M4 13.5v2h12v-2",
  rename: "M12.5 4.5l3 3-8 8H4.5v-3zM11 6l3 3",
  copy: "M7.5 7.5h8v8h-8zM12.5 7.5v-3h-8v8h3",
  export: "M10 12.5v-9M6 7.5l4-4 4 4M4 13.5v2h12v-2",
  remove: "M4.5 6h11M8 6V4.5h4V6M6 6l.8 9.5h6.4L14 6M8.7 8.5v5M11.3 8.5v5"
};

function pm(a) {
  const t = V.useCallback(e => (a == null ? void 0 : a.subscribe(e)) ?? (() => {}), [a]);
  return V.useSyncExternalStore(t, () => (a == null ? void 0 : a.version) ?? 0)
}

function gr(a, t = Date.now()) {
  const e = (t - a) / 1e3;
  return e < 45 ? "just now" : e < 3600 ? `${Math.max(1,Math.round(e/60))} min ago` : e < 86400 ? `${Math.round(e/3600)} h ago` : e < 172800 ? "yesterday" : new Date(a).toLocaleDateString(void 0, {
    day: "numeric",
    month: "short"
  })
}

function gm(a) {
  if (!a) return "";
  const t = (s, n, o = `${n}s`) => `${s} ${s===1?n:o}`,
    e = [];
  return a.homes && e.push(t(a.homes, "home")), a.km >= .05 && e.push(`${a.km.toFixed(1)} km of road`), a.towns && e.push(t(a.towns, "town")), a.villages && e.push(t(a.villages, "village")), a.hamlets && e.push(t(a.hamlets, "hamlet")), a.fields && e.push(t(a.fields, "field")), e.slice(0, 4).join(" · ") || "Forest and land"
}
const wr = a => a < 1024 * 1024 ? `${Math.max(1,Math.round(a/1024))} kB` : `${(a/1024/1024).toFixed(1)} MB`,
  wm = a => a instanceof HTMLInputElement || a instanceof HTMLTextAreaElement || a instanceof HTMLSelectElement || a instanceof HTMLElement && a.isContentEditable;

function bm({
  projects: a
}) {
  var h;
  pm(a);
  const [t, e] = V.useState(!1), [s, n] = V.useState(!1), o = V.useRef(null);
  V.useEffect(() => {
    const u = m => {
      if (a) {
        if ((m.metaKey || m.ctrlKey) && !m.altKey && m.key.toLowerCase() === "s") {
          m.preventDefault(), a.saveNow();
          return
        }
        wm(m.target) || m.metaKey || m.ctrlKey || m.altKey || (m.key === "o" || m.key === "O") && e(g => !g)
      }
    };
    return window.addEventListener("keydown", u), () => window.removeEventListener("keydown", u)
  }, [a]), V.useEffect(() => {
    let u = 0;
    const m = k => !!k.dataTransfer && [...k.dataTransfer.types].includes("Files"),
      g = k => {
        m(k) && (u++, n(!0))
      },
      y = k => {
        m(k) && (k.preventDefault(), k.dataTransfer && (k.dataTransfer.dropEffect = "copy"))
      },
      w = k => {
        m(k) && (u = Math.max(0, u - 1), u || n(!1))
      },
      p = k => {
        var T;
        if (!m(k)) return;
        k.preventDefault(), u = 0, n(!1);
        const x = (T = k.dataTransfer) == null ? void 0 : T.files[0];
        x && a && a.importFile(x)
      };
    return window.addEventListener("dragenter", g), window.addEventListener("dragover", y), window.addEventListener("dragleave", w), window.addEventListener("drop", p), () => {
      window.removeEventListener("dragenter", g), window.removeEventListener("dragover", y), window.removeEventListener("dragleave", w), window.removeEventListener("drop", p)
    }
  }, [a]);
  const i = (a == null ? void 0 : a.current) ?? null,
    r = (a == null ? void 0 : a.state) ?? "fresh",
    l = (a == null ? void 0 : a.coming) ?? null,
    c = ((h = l ?? i) == null ? void 0 : h.name) ?? "Projects",
    d = l ? "Opening…" : r === "saving" || r === "waiting" ? "Saving…" : r === "failed" ? "Not saved" : i ? "Saved" : "";
  return f.jsxs("span", {
    className: "bd-pop-anchor pm-projects-anchor",
    ref: o,
    children: [f.jsxs("button", {
      type: "button",
      className: `ctl ctl--both bd-projects-button${t?" is-open":""}`,
      "data-tip": t ? void 0 : "Projects · O",
      "aria-label": `Projects: ${c}${d?`, ${d}`:""}`,
      "aria-expanded": t,
      "aria-haspopup": "dialog",
      disabled: !a,
      onClick: () => e(u => !u),
      children: [f.jsx(Lt, {
        d: we.folder
      }), f.jsx("span", {
        className: "ctl__label bd-projects-button__name",
        children: c
      }), (l || i) && f.jsx("span", {
        className: `bd-projects-dot is-${l?"waiting":r}`
      })]
    }), t && a && f.jsx(km, {
      projects: a,
      anchor: o,
      onClose: () => e(!1)
    }), a && f.jsx(ym, {
      projects: a
    }), s && f.jsx("div", {
      className: "pm-drop",
      "aria-hidden": "true",
      children: f.jsxs("div", {
        className: "pm-drop__card pane",
        children: [f.jsx(Lt, {
          d: we.import
        }), "Drop to bring the project in"]
      })
    })]
  })
}

function ym({
  projects: a
}) {
  const t = a.toast,
    [e, s] = V.useState(null);
  return V.useEffect(() => {
    if (!t) return;
    s(t);
    const n = setTimeout(() => s(null), t.bad ? 5200 : t.text.length > 30 ? 3400 : 2200);
    return () => clearTimeout(n)
  }, [t]), e ? f.jsx("span", {
    className: `bd-projects-word pane${e.bad?" is-bad":""}`,
    role: "status",
    children: e.text
  }, e.at) : null
}

function km({
  projects: a,
  anchor: t,
  onClose: e
}) {
  const s = V.useRef(null),
    [, n] = V.useState(0);
  V.useEffect(() => {
    const u = setInterval(() => n(m => m + 1), 3e4);
    return () => clearInterval(u)
  }, []);
  const {
    entries: o,
    current: i,
    state: r,
    problem: l,
    opening: c,
    coming: d
  } = a, h = d ? `Opening ${d.name}…` : r === "saving" || r === "waiting" ? "Saving…" : r === "failed" ? "Not saved" : i ? `Saved ${gr(i.changed)}` : "Nothing built yet";
  return f.jsxs(xa, {
    anchor: t,
    onClose: e,
    label: "Projects",
    title: "Projects",
    aside: f.jsx("span", {
      className: `pm-projects__status is-${r}`,
      children: h
    }),
    closeTip: "Close · O",
    className: "pm-projects",
    children: [f.jsxs("div", {
      className: "pm-projects__actions",
      children: [f.jsx(Xt, {
        icon: f.jsx(Lt, {
          d: we.land
        }),
        label: "New land",
        solid: !0,
        tip: "A new project on a new valley (a few seconds)",
        disabled: !!d,
        onClick: () => {
          e(), a.newLand()
        }
      }), f.jsx(Xt, {
        icon: f.jsx(Lt, {
          d: we.again
        }),
        label: "Bare board",
        tip: "A new project on this same land, nothing on it",
        disabled: !!d,
        onClick: () => {
          e(), a.startAgain()
        }
      }), f.jsx(Xt, {
        icon: f.jsx(Lt, {
          d: we.import
        }),
        label: "Import",
        tip: "A project’s file (or drop one on the page)",
        onClick: () => {
          var u;
          return (u = s.current) == null ? void 0 : u.click()
        }
      }), f.jsx("input", {
        ref: s,
        type: "file",
        accept: ".json,application/json",
        hidden: !0,
        onChange: u => {
          var g;
          const m = (g = u.target.files) == null ? void 0 : g[0];
          u.target.value = "", m && a.importFile(m)
        }
      })]
    }), l && f.jsx("p", {
      className: "pm-projects__problem",
      children: l
    }), o.length ? f.jsx("ul", {
      className: "pm-projects__list",
      children: o.map(u => f.jsx(vm, {
        projects: a,
        entry: u,
        open: u === i,
        opening: c === u.id,
        onOpened: e
      }, u.id))
    }) : f.jsx("p", {
      className: "pm-projects__empty",
      children: "What you build is kept here as you go: put something down, and it’s your first project."
    }), f.jsxs("div", {
      className: "pm-projects__foot",
      children: [f.jsxs("span", {
        children: ["Kept in this browser", a.bytes ? ` · ${wr(a.bytes)}` : ""]
      }), f.jsxs("span", {
        children: [f.jsx("kbd", {
          children: "⌘S"
        }), " saves now"]
      })]
    })]
  })
}

function vm({
  projects: a,
  entry: t,
  open: e,
  opening: s,
  onOpened: n
}) {
  const [o, i] = V.useState(!1), [r, l] = V.useState(!1), c = a.picture(t.id), d = V.useRef(!1), h = () => {
    d.current = !1, i(!0)
  }, u = g => {
    d.current || (d.current = !0, g !== null && a.rename(t.id, g), i(!1))
  }, m = g => {
    g.stopPropagation(), g.key === "Enter" ? u(g.currentTarget.value) : g.key === "Escape" && u(null)
  };
  return f.jsxs("li", {
    className: `pm-pcard${e?" is-open":""}${s?" is-opening":""}`,
    children: [f.jsxs("div", {
      className: "pm-pcard__main",
      role: "button",
      tabIndex: 0,
      "aria-label": e ? `${t.name} (open)` : `Open ${t.name}`,
      onClick: () => {
        o || r || e || a.open(t.id).then(n)
      },
      onKeyDown: g => {
        g.target === g.currentTarget && (g.key === "Enter" || g.key === " ") && (g.preventDefault(), g.currentTarget.click())
      },
      children: [f.jsxs("span", {
        className: "pm-pcard__picture",
        children: [c ? f.jsx("img", {
          src: c,
          alt: "",
          draggable: !1
        }) : f.jsx(Lt, {
          d: we.land
        }), e && f.jsx("span", {
          className: "pm-pcard__badge",
          children: "Open"
        }), s && f.jsx("span", {
          className: "pm-pcard__badge",
          children: "Opening…"
        })]
      }), f.jsxs("span", {
        className: "pm-pcard__text",
        children: [o ? f.jsx("input", {
          className: "pm-pcard__rename",
          defaultValue: t.name,
          "aria-label": "The project’s name",
          maxLength: 80,
          autoFocus: !0,
          onFocus: g => g.currentTarget.select(),
          onClick: g => g.stopPropagation(),
          onKeyDown: m,
          onKeyUp: g => g.stopPropagation(),
          onBlur: g => u(g.currentTarget.value)
        }) : f.jsx("span", {
          className: "pm-pcard__name",
          title: e ? "Double press to rename" : void 0,
          onDoubleClick: g => {
            e && (g.stopPropagation(), h())
          },
          children: t.name
        }), f.jsx("span", {
          className: "pm-pcard__what",
          children: gm(t.counts)
        }), f.jsxs("span", {
          className: "pm-pcard__when",
          children: [gr(t.changed), t.bytes ? ` · ${wr(t.bytes)}` : ""]
        })]
      })]
    }), r ? f.jsxs("div", {
      className: "pm-pcard__ask",
      role: "alertdialog",
      children: [f.jsxs("span", {
        children: ["Delete “", t.name, "”? It can’t be undone", e ? ", and the board’s cleared" : "", "."]
      }), f.jsx(Xt, {
        label: "Delete",
        className: "pm-pcard__delete",
        onClick: () => {
          l(!1), a.remove(t.id)
        }
      }), f.jsx(Xt, {
        label: "Keep",
        solid: !0,
        onClick: () => l(!1)
      })]
    }) : o ? null : f.jsx("span", {
      className: "pm-pcard__tools",
      children: [
        ["Rename", we.rename, h],
        ["Make a copy", we.copy, () => a.duplicate(t.id)],
        ["Export as a file", we.export, () => a.exportFile(t.id)],
        ["Delete", we.remove, () => l(!0)]
      ].map(([g, y, w]) => f.jsx(Xt, {
        icon: f.jsx(Lt, {
          d: y
        }),
        title: g,
        "aria-label": g,
        onClick: () => void w()
      }, g))
    })]
  })
}
const br = "patch-of-moebius.first",
  xm = 24,
  Mm = 1100,
  Sm = {
    towns: [1, 1],
    villages: [0, 0],
    hamlets: [0, 0],
    homesteads: [0, 0],
    fields: [0, 0]
  },
  $m = ["colossus-head", "ring-gate", "crystals", "outpost", "stone-ring", "arch"],
  li = 3,
  Tm = [{
    name: "airship",
    out: .3,
    turn: Math.PI
  }, {
    name: "floating-rock",
    out: 1.9,
    turn: Math.PI * .45
  }];

function yr() {
  try {
    return window.localStorage ?? null
  } catch {
    return null
  }
}

function jm() {
  var a;
  try {
    return ((a = yr()) == null ? void 0 : a.getItem(br)) === "1"
  } catch {
    return !1
  }
}

function Em() {
  var a;
  try {
    (a = yr()) == null || a.setItem(br, "1")
  } catch {}
}

function zm(a, t) {
  return !jm() && t.none && a.seedOf() === fn.seed && a.placed.size === 0
}
async function _m(a, t) {
  zm(a, t) && (Em(), await Lm(a) && t.laid())
}
async function Lm(a, t = xm) {
  var c;
  const e = a.board;
  if (await Vc(a, t, Sm, void 0, Mm), a.board !== e || !e) return !1;
  const s = [...a.placed.values()].find(d => d.kind === "town");
  if (!s) return !1;
  const n = a.settings.townReach,
    o = as(t, 3) % 360 * (Math.PI / 180),
    i = a.strewn,
    r = i.choice;
  let l = 0;
  for (const d of $m) {
    if (l === li) break;
    i.choice = d;
    const h = o + l * Math.PI * 2 / li;
    t: for (const u of [1.5, 1.9, 2.4])
      for (let m = 0; m < 8; m++) {
        const g = h + (m % 2 ? 1 : -1) * Math.ceil(m / 2) * .3,
          y = s.x + Math.cos(g) * n * u,
          w = s.z + Math.sin(g) * n * u;
        if (typeof a.strew(y, w, as(t, l, m, 91)) != "string") {
          l++;
          break t
        }
      }
  }
  i.choice = r;
  for (const [d, {
      name: h,
      out: u,
      turn: m
    }] of Tm.entries()) {
    const g = o + m,
      y = s.x + Math.cos(g) * n * u,
      w = s.z + Math.sin(g) * n * u,
      p = a.aloft;
    p.add(p.specOf(h, y, w, Se(as(t, d, 77))))
  }
  return (c = a.towns) == null || c.layout(), !0
}
const Ye = 1600,
  Wt = 566;

function hs(a) {
  let t = a;
  return () => (t = t * 16807 % 2147483647, t / 2147483647)
}
const N = a => a.toFixed(1),
  Nm = (() => {
    const a = hs(11);
    let t = "";
    for (let e = Wt - 8; e > 230; e -= 7 + a() * 5) {
      const s = (Wt - e) / 330,
        n = Math.round(11 * Math.pow(1 - s, 1.7) + a() * 1.4);
      for (let o = 0; o < n; o++) t += `M${N(a()*Ye)} ${N(e)}h${N(26+a()*170*(1-s*.6))}`
    }
    return t
  })(),
  Am = (() => {
    const a = hs(23);
    let t = "";
    for (let e = 0; e < 560; e++) t += `M${N(a()*Ye)} ${N(Math.pow(a(),2.1)*330)}h0.01`;
    return t
  })(),
  ta = (() => {
    const a = hs(7),
      t = ["", "", ""];
    for (let n = 0; n < 640; n++) {
      const o = Wt + 14 + Math.pow(a(), 1.5) * 320;
      t[Math.min(2, Math.floor((o - Wt) / 110))] += `M${N(a()*Ye)} ${N(o)}h0.01`
    }
    let e = "";
    for (let n = Wt + 12; n < 900; n += 5 + (n - Wt) * .075) {
      const o = 5 + Math.floor(a() * 5);
      for (let i = 0; i < o; i++) e += `M${N(a()*Ye)} ${N(n+(a()-.5)*3)}h${N((14+(n-Wt)*.3)*(.4+a()))}`
    }
    const s = [];
    for (let n = 0; n < 30; n++) {
      const o = Wt + 40 + Math.pow(a(), 1.3) * 290;
      s.push([a() * Ye, o, 2.6 + (o - Wt) / 26])
    }
    return {
      dots: t,
      strokes: e,
      pebbles: s
    }
  })();

function kr(a, t, e, s, n) {
  const o = hs(n),
    i = [],
    r = (a + t) / 2,
    l = (t - a) / 2;
  for (let c = a; c <= t; c += s * .3) {
    const d = 1 - Math.pow(Math.abs(c - r) / l, 2),
      h = s * (.24 + o() * .16) * (.55 + .45 * d);
    i.push([c + (o() - .5) * 10, e - h * .45, h]), d > .35 && i.push([c + (o() - .5) * h, e - h * 1.25, h * .8]), d > .7 && o() < .8 && i.push([c + (o() - .5) * h, e - h * 2, h * .62])
  }
  return i
}

function ci({
  id: a,
  puffs: t,
  base: e
}) {
  return f.jsxs("g", {
    clipPath: `url(#${a}-base)`,
    children: [f.jsx("clipPath", {
      id: `${a}-base`,
      children: f.jsx("rect", {
        x: "0",
        y: "0",
        width: Ye,
        height: e
      })
    }), f.jsx("clipPath", {
      id: `${a}-puffs`,
      children: t.map(([s, n, o], i) => f.jsx("circle", {
        cx: s,
        cy: n,
        r: o
      }, i))
    }), t.map(([s, n, o], i) => f.jsx("circle", {
      className: "mb-c-outline",
      cx: s,
      cy: n,
      r: o
    }, i)), t.map(([s, n, o], i) => f.jsx("circle", {
      className: "mb-f-cloud mb-none",
      cx: s,
      cy: n,
      r: o
    }, i)), f.jsxs("g", {
      clipPath: `url(#${a}-puffs)`,
      children: [t.map(([s, n, o], i) => f.jsx("circle", {
        className: "mb-f-cloud-shade mb-none",
        cx: s + o * .3,
        cy: n + o * 1.15,
        r: o
      }, i)), t.map(([s, n, o], i) => i % 2 ? f.jsx("path", {
        className: "mb-pen mb-pen--fine",
        d: `M${N(s-o*.8)} ${N(n-o*.6)}A${N(o)} ${N(o)} 0 0 1 ${N(s+o*.5)} ${N(n-o*.87)}`
      }, i) : null)]
    }), f.jsx("path", {
      className: "mb-pen",
      d: `M0 ${e-1.2}H${Ye}`
    })]
  })
}

function ea({
  x: a,
  w: t,
  h: e,
  seed: s
}) {
  const n = hs(s),
    o = Wt + 4,
    i = o - e,
    r = i + e * (.02 + n() * .04),
    l = t * .36,
    c = o - e * .8,
    d = o - e * .5,
    h = `M${N(a-t)} ${o}L${N(a-t*.5)} ${N(d)}L${N(a-t*.47)} ${N(c)}L${N(a-l)} ${N(c-2)}L${N(a-l+4)} ${N(r)}L${N(a-l*.2)} ${N(r-2)}L${N(a-l*.16)} ${N(i)}L${N(a+l*.7)} ${N(i+3)}L${N(a+l*.74)} ${N(r+4)}L${N(a+l)} ${N(r+6)}L${N(a+l+3)} ${N(c+3)}L${N(a+t*.46)} ${N(c+5)}L${N(a+t*.52)} ${N(d+4)}L${N(a+t)} ${o}Z`,
    u = a + l * .42,
    m = `M${N(u)} ${N(i+2)}L${N(a+l*.7)} ${N(i+3)}L${N(a+l*.74)} ${N(r+4)}L${N(a+l)} ${N(r+6)}L${N(a+l+3)} ${N(c+3)}L${N(a+t*.46)} ${N(c+5)}L${N(a+t*.52)} ${N(d+4)}L${N(a+t)} ${o}L${N(u+t*.2)} ${o}L${N(u+6)} ${N(d+8)}Z`;
  let g = "",
    y = "";
  for (let k = a - l + 8; k < a + l - 4; k += t * (.045 + n() * .05)) {
    const x = r + e * .13 + n() * 6,
      T = d - n() * e * .2;
    g += `M${N(k)} ${N(x)}L${N(k+(n()-.5)*3)} ${N(T)}`, k < u - 8 && n() < .75 && (y += `M${N(k+1)} ${N(x+3)}h${N(2.5+n()*4)}V${N(T-4)}h${N(-2.5-n()*3)}Z`)
  }
  let w = "";
  for (const k of [.3, .44, .58, .7]) {
    const x = o - e * k;
    for (let T = a - t * .46; T < a + t * .44; T += 18 + n() * 40) {
      const S = 10 + n() * 34;
      x > d && Math.abs(T - a) > l * 1.2 || (w += `M${N(T)} ${N(x+(n()-.5)*2)}h${N(S)}`)
    }
  }
  let p = "";
  for (let k = 0; k < t * .5; k++) {
    const x = n(),
      T = n() < .5 ? -1 : 1,
      S = a + T * t * (.5 + x * .48),
      M = o - (1 - x) * e * .5 * n();
    p += `M${N(S)} ${N(M)}h0.01`
  }
  return f.jsxs("g", {
    children: [f.jsx("path", {
      className: "mb-f-mesa",
      d: h
    }), f.jsx("path", {
      className: "mb-f-mesa-shade mb-none",
      d: m
    }), f.jsx("path", {
      className: "mb-f-mesa-shade mb-none",
      d: y
    }), f.jsx("path", {
      className: "mb-pen mb-pen--fine",
      d: g
    }), f.jsx("path", {
      className: "mb-pen mb-pen--tone",
      d: w
    }), f.jsx("path", {
      className: "mb-pen",
      d: `M${N(a-l+4)} ${N(r+e*.12)}H${N(a+l)}`
    }), f.jsx("path", {
      className: "mb-dots mb-dots--1",
      d: p
    }), f.jsx("path", {
      className: "mb-pen mb-pen--bold",
      d: h
    })]
  })
}

function Pm({
  x: a,
  y: t,
  h: e,
  r: s
}) {
  const n = hs(91),
    o = n() * 6,
    i = n() * 6,
    r = w => {
      const p = 1 - w;
      if (p < .035) return 1.2 * Math.sqrt(p / .035) * .8;
      const k = Math.sin(w * 19 + o) + .6 * Math.sin(w * 43 + i),
        x = 1 + .08 * Math.sign(k) * Math.min(1, Math.abs(k) * 3),
        T = .62 + .42 * Math.pow(p, 1.4),
        S = .75 * Math.pow(Math.max(0, 1 - w / .14), 2),
        M = 1 - .46 * Math.exp(-(((w - .76) / .06) ** 2)),
        z = w > .82 ? 1.32 : 1;
      return (T * M * z + S) * x
    },
    l = 64,
    c = w => 18 * w * w + 5 * Math.sin(w * 5),
    d = [],
    h = [],
    u = [];
  for (let w = 0; w <= l; w++) {
    const p = w / l,
      k = r(p) * s,
      x = a + c(p),
      T = t - p * e;
    d.push(`${N(x+k)} ${N(T)}`), h.push(`${N(x-k*.94)} ${N(T)}`), u.push(`${N(x+k*.22)} ${N(T)}`)
  }
  const m = `M${h.join("L")}L${[...d].reverse().join("L")}Z`,
    g = `M${u.join("L")}L${[...d].reverse().join("L")}Z`;
  let y = "";
  for (let w = 3; w < l - 3; w += 2 + Math.floor(n() * 3)) {
    const p = w / l,
      k = r(p) * s,
      x = a + c(p),
      T = t - p * e,
      S = x - k * .94 + n() * k * .5,
      M = x + k - n() * k * .6;
    y += `M${N(S)} ${N(T)}Q${N((S+M)/2)} ${N(T+5)} ${N(M)} ${N(T)}`
  }
  return f.jsxs("g", {
    children: [f.jsx("path", {
      className: "mb-f-mesa",
      d: m
    }), f.jsx("path", {
      className: "mb-f-mesa-shade mb-none",
      d: g
    }), f.jsx("path", {
      className: "mb-pen mb-pen--fine",
      d: y
    }), f.jsx("path", {
      className: "mb-pen mb-pen--bold",
      d: m
    })]
  })
}

function Es({
  x: a,
  y: t,
  long: e,
  wide: s,
  turn: n
}) {
  const o = s / 2;
  return f.jsxs("g", {
    transform: `translate(${a} ${t}) rotate(${n})`,
    children: [f.jsx("path", {
      className: "mb-f-crystal",
      d: `M${-o} 0L${-o} ${-e*.8}L0 ${-e}L${o} ${-e*.8}L${o} 0Z`
    }), f.jsx("path", {
      className: "mb-f-crystal-shade mb-none",
      d: `M${o*.15} 0L${o*.15} ${-e*.82}L0 ${-e}L${o} ${-e*.8}L${o} 0Z`
    }), f.jsx("path", {
      className: "mb-pen mb-pen--fine",
      d: `M${o*.15} 0L${o*.15} ${-e*.82}L0 ${-e}M${o*.15} ${-e*.82}L${o} ${-e*.8}M${o*.15} ${-e*.82}L${-o} ${-e*.8}`
    }), f.jsx("path", {
      className: "mb-glint",
      d: `M${-o*.55} ${-e*.2}V${-e*.66}M${-o*.25} ${-e*.34}V${-e*.52}`
    }), f.jsx("path", {
      className: "mb-pen mb-pen--bold",
      d: `M${-o} 0L${-o} ${-e*.8}L0 ${-e}L${o} ${-e*.8}L${o} 0`
    })]
  })
}

function Hm({
  x: a,
  y: t
}) {
  const e = [];
  for (let s = 0; s < 7; s++) {
    const n = 15 + (s < 3 ? s * 3 : (6 - s) * 2.6),
      o = 58 - Math.abs(s - 2.5) * 7,
      i = a + s * 30,
      r = `M${N(i-n)} ${t+6}C${N(i-n*.9)} ${N(t-o*1.25)} ${N(i+n*1.5)} ${N(t-o*1.2)} ${N(i+n*1.4)} ${t+5}`;
    e.push(f.jsxs("g", {
      children: [f.jsx("path", {
        className: "mb-rib mb-rib--edge",
        d: r
      }), f.jsx("path", {
        className: "mb-rib",
        d: r
      })]
    }, s))
  }
  return f.jsxs("g", {
    children: [f.jsx("path", {
      className: "mb-f-sand-shade mb-none",
      d: `M${a-30} ${t+8}C${a+60} ${t+26} ${a+220} ${t+22} ${a+300} ${t+6}L${a+260} ${t+2}H${a-20}Z`
    }), e, f.jsx("path", {
      className: "mb-f-bone",
      d: `M${a+214} ${t-14}C${a+226} ${t-44} ${a+268} ${t-46} ${a+296} ${t-26}C${a+322} ${t-22} ${a+338} ${t-8} ${a+334} ${t+4}C${a+300} ${t+10} ${a+250} ${t+8} ${a+214} ${t+4}Z`
    }), f.jsx("path", {
      className: "mb-f-bone-shade mb-none",
      d: `M${a+222} ${t-6}C${a+262} ${t+2} ${a+306} ${t-2} ${a+333} ${t-4}L${a+334} ${t+4}C${a+300} ${t+10} ${a+250} ${t+8} ${a+214} ${t+4}Z`
    }), f.jsx("ellipse", {
      className: "mb-f-ink",
      cx: a + 268,
      cy: t - 22,
      rx: "8",
      ry: "6"
    }), f.jsx("path", {
      className: "mb-f-bone",
      d: `M${a+232} ${t-34}C${a+214} ${t-60} ${a+196} ${t-66} ${a+176} ${t-64}C${a+196} ${t-56} ${a+208} ${t-44} ${a+220} ${t-26}Z`
    })]
  })
}

function Cm({
  x: a,
  y: t
}) {
  return f.jsxs("g", {
    className: "mb-cover__traveller",
    children: [f.jsx("path", {
      className: "mb-f-sand-shade mb-none",
      d: `M${a-30} ${t+2}C${a+20} ${t+16} ${a+150} ${t+30} ${a+206} ${t+20}C${a+150} ${t+6} ${a+80} ${t-2} ${a+30} ${t-4}Z`
    }), f.jsx("path", {
      className: "mb-hatch-fill mb-none",
      d: `M${a-30} ${t+2}C${a+20} ${t+16} ${a+150} ${t+30} ${a+206} ${t+20}C${a+150} ${t+6} ${a+80} ${t-2} ${a+30} ${t-4}Z`
    }), f.jsx("path", {
      className: "mb-staff",
      d: `M${a+44} ${t+3}L${a+52} ${t-176}`
    }), f.jsx("circle", {
      className: "mb-f-glow mb-cover__lamp",
      cx: a + 52.5,
      cy: t - 184,
      r: "8"
    }), f.jsx("path", {
      className: "mb-f-cloak",
      d: `M${a-13} ${t-112}C${a-30} ${t-74} ${a-42} ${t-34} ${a-46} ${t}Q${a-22} ${t+7} ${a-6} ${t+1}T${a+36} ${t+3}C${a+32} ${t-40} ${a+24} ${t-80} ${a+14} ${t-112}Z`
    }), f.jsx("path", {
      className: "mb-f-cloak-shade mb-none",
      d: `M${a+3} ${t-110}C${a+6} ${t-70} ${a+8} ${t-30} ${a+6} ${t+2}Q${a+22} ${t+6} ${a+36} ${t+3}C${a+32} ${t-40} ${a+24} ${t-80} ${a+14} ${t-112}Z`
    }), f.jsx("path", {
      className: "mb-pen mb-pen--fine",
      d: `M${a-18} ${t-78}C${a-24} ${t-50} ${a-28} ${t-26} ${a-30} ${t-4}M${a-4} ${t-60}C${a-6} ${t-40} ${a-8} ${t-20} ${a-8} ${t-2}M${a+16} ${t-70}C${a+20} ${t-46} ${a+22} ${t-24} ${a+22} ${t}`
    }), f.jsx("rect", {
      className: "mb-f-mesa-shade",
      x: a - 13,
      y: t - 108,
      width: "28",
      height: "40",
      rx: "6"
    }), f.jsx("path", {
      className: "mb-pen mb-pen--fine",
      d: `M${a-13} ${t-90}h28M${a+1} ${t-108}v40`
    }), f.jsx("circle", {
      className: "mb-f-dome",
      cx: a,
      cy: t - 122,
      r: "11"
    }), f.jsx("ellipse", {
      className: "mb-f-dome-shade",
      cx: a,
      cy: t - 130,
      rx: "35",
      ry: "8.5"
    }), f.jsx("path", {
      className: "mb-f-dome-shade",
      d: `M${a-15} ${t-132}C${a-8} ${t-150} ${a} ${t-166} ${a+7} ${t-178}C${a+10} ${t-160} ${a+13} ${t-146} ${a+16} ${t-132}Z`
    })]
  })
}
const Rm = kr(40, 470, Wt - 6, 150, 5),
  Im = kr(980, 1560, Wt - 4, 120, 9);

function Fm() {
  return f.jsxs("svg", {
    className: "mb-cover__view",
    viewBox: "0 0 1600 900",
    preserveAspectRatio: "xMidYMid slice",
    children: [f.jsxs("defs", {
      children: [f.jsxs("linearGradient", {
        id: "mb-cover-sky",
        x1: "0",
        y1: "0",
        x2: "0",
        y2: "1",
        children: [f.jsx("stop", {
          offset: "0",
          className: "mb-stop--top"
        }), f.jsx("stop", {
          offset: "0.5",
          className: "mb-stop--sky"
        }), f.jsx("stop", {
          offset: "0.86",
          className: "mb-stop--horizon"
        })]
      }), f.jsx("pattern", {
        id: "mb-cover-hatch",
        width: "6.5",
        height: "6.5",
        patternUnits: "userSpaceOnUse",
        patternTransform: "rotate(62)",
        children: f.jsx("line", {
          x1: "0",
          y1: "0",
          x2: "0",
          y2: "6.5",
          className: "mb-hatch"
        })
      }), f.jsx("clipPath", {
        id: "mb-cover-globe",
        children: f.jsx("circle", {
          cx: "1180",
          cy: "214",
          r: "118"
        })
      })]
    }), f.jsx("rect", {
      className: "mb-cover__sky",
      x: "0",
      y: "0",
      width: "1600",
      height: "640"
    }), f.jsx("path", {
      className: "mb-air",
      d: Nm
    }), f.jsx("path", {
      className: "mb-dots mb-dots--sky",
      d: Am
    }), f.jsxs("g", {
      className: "mb-cover__planet",
      children: [f.jsxs("g", {
        transform: "rotate(-17 1180 214)",
        children: [f.jsx("ellipse", {
          className: "mb-ring mb-ring--edge",
          cx: "1180",
          cy: "214",
          rx: "232",
          ry: "52"
        }), f.jsx("ellipse", {
          className: "mb-ring",
          cx: "1180",
          cy: "214",
          rx: "232",
          ry: "52"
        }), f.jsx("ellipse", {
          className: "mb-ring mb-ring--gap",
          cx: "1180",
          cy: "214",
          rx: "226",
          ry: "50"
        })]
      }), f.jsx("circle", {
        className: "mb-f-moon",
        cx: "1180",
        cy: "214",
        r: "118"
      }), f.jsx("g", {
        clipPath: "url(#mb-cover-globe)",
        transform: "rotate(-17 1180 214)",
        children: [-84, -46, -12, 26, 58, 92].map((a, t) => f.jsx("ellipse", {
          className: "mb-band",
          cx: "1180",
          cy: 214 + a - 26,
          rx: "150",
          ry: "38",
          strokeWidth: t % 2 ? 9 : 17
        }, t))
      }), f.jsx("path", {
        className: "mb-f-moon-shade mb-none",
        d: "M1180 96A118 118 0 0 1 1180 332A84 118 0 0 0 1180 96Z"
      }), f.jsx("path", {
        className: "mb-hatch-fill mb-none",
        d: "M1180 96A118 118 0 0 1 1180 332A100 118 0 0 0 1180 96Z"
      }), f.jsx("circle", {
        className: "mb-pen mb-pen--bold",
        cx: "1180",
        cy: "214",
        r: "118"
      }), f.jsxs("g", {
        transform: "rotate(-17 1180 214)",
        children: [f.jsx("path", {
          className: "mb-ring mb-ring--edge",
          d: "M948 214A232 52 0 0 0 1412 214"
        }), f.jsx("path", {
          className: "mb-ring",
          d: "M948 214A232 52 0 0 0 1412 214"
        }), f.jsx("path", {
          className: "mb-ring mb-ring--gap",
          d: "M954 214A226 50 0 0 0 1406 214"
        })]
      }), f.jsx("circle", {
        className: "mb-f-moon",
        cx: "962",
        cy: "112",
        r: "27"
      }), f.jsx("path", {
        className: "mb-f-moon-shade mb-none",
        d: "M962 85A27 27 0 0 1 962 139A18 27 0 0 0 962 85Z"
      }), f.jsx("path", {
        className: "mb-pen mb-pen--fine",
        d: "M950 104a5 4 0 1 0 0.1 0M958 122a3.4 2.6 0 1 0 0.1 0"
      })]
    }), f.jsx("path", {
      className: "mb-f-range",
      d: "M0 566V540L46 532L88 541L150 522L196 530L262 516L318 534L402 526L470 540L560 528L640 541L720 530L800 542L905 524L960 536L1040 520L1110 538L1196 528L1270 541L1360 522L1420 534L1500 518L1560 532L1600 526V566Z"
    }), f.jsx(ci, {
      id: "mb-cloud-a",
      puffs: Rm,
      base: Wt - 6
    }), f.jsx(ci, {
      id: "mb-cloud-b",
      puffs: Im,
      base: Wt - 4
    }), f.jsx(ea, {
      x: 1010,
      w: 92,
      h: 74,
      seed: 41
    }), f.jsx(ea, {
      x: 560,
      w: 190,
      h: 150,
      seed: 17
    }), f.jsx(ea, {
      x: 800,
      w: 120,
      h: 104,
      seed: 29
    }), f.jsx("path", {
      className: "mb-f-mesa",
      d: "M664 570L677 150L680 96L683 150L694 570Z"
    }), f.jsx("path", {
      className: "mb-f-mesa-shade mb-none",
      d: "M680 96L683 150L694 570H682Z"
    }), f.jsx("path", {
      className: "mb-pen mb-pen--fine",
      d: "M671 330h18M669 392h21M674 250h11M667 470h25M666 520h27"
    }), f.jsx("ellipse", {
      className: "mb-f-mesa",
      cx: "680",
      cy: "286",
      rx: "13",
      ry: "5"
    }), f.jsx("ellipse", {
      className: "mb-f-mesa",
      cx: "680",
      cy: "356",
      rx: "16",
      ry: "6"
    }), f.jsx("path", {
      className: "mb-f-sand",
      d: "M0 566C260 552 520 578 800 566S1300 550 1600 568V900H0Z"
    }), f.jsx("path", {
      className: "mb-f-sand-light mb-none",
      d: "M120 612C240 596 420 600 520 616C430 632 250 636 120 612ZM860 640C980 620 1180 622 1290 640C1180 664 960 664 860 640ZM520 742C640 716 860 720 960 748C880 782 620 780 520 742Z"
    }), f.jsx("path", {
      className: "mb-f-sand-shade",
      d: "M0 770C200 716 430 730 590 800S860 900 930 900H0Z"
    }), f.jsx("path", {
      className: "mb-hatch-fill mb-none",
      d: "M0 770C200 716 430 730 590 800S860 900 930 900H0Z"
    }), f.jsx("path", {
      className: "mb-f-sand-shade mb-none",
      d: "M1040 596C1180 584 1420 590 1600 606V626C1420 612 1200 606 1040 596Z"
    }), f.jsx("path", {
      className: "mb-pen mb-pen--fine",
      d: ta.strokes
    }), ta.dots.map((a, t) => f.jsx("path", {
      className: `mb-dots mb-dots--${t}`,
      d: a
    }, t)), ta.pebbles.map(([a, t, e], s) => f.jsxs("g", {
      children: [f.jsx("ellipse", {
        className: "mb-f-pebble",
        cx: a,
        cy: t,
        rx: e * 1.7,
        ry: e
      }), f.jsx("path", {
        className: "mb-f-pebble-shade mb-none",
        d: `M${N(a-e*1.7)} ${N(t)}A${N(e*1.7)} ${N(e)} 0 0 0 ${N(a+e*1.7)} ${N(t)}Z`
      })]
    }, s)), f.jsx("path", {
      className: "mb-f-dome",
      d: "M1380 640A52 44 0 0 1 1484 640Z"
    }), f.jsx("path", {
      className: "mb-f-dome-shade mb-none",
      d: "M1444 600A52 44 0 0 1 1484 640H1450Z"
    }), f.jsx("path", {
      className: "mb-pen mb-pen--fine",
      d: "M1400 640C1404 614 1418 600 1432 596M1432 596V640M1432 596C1448 602 1458 618 1462 640"
    }), f.jsx("path", {
      className: "mb-staff",
      d: "M1432 596V574"
    }), f.jsx("circle", {
      className: "mb-f-glow",
      cx: "1432",
      cy: "571",
      r: "4.5"
    }), f.jsx("path", {
      className: "mb-staff",
      d: "M1294 628V470"
    }), f.jsx("ellipse", {
      className: "mb-f-dome",
      cx: "1294",
      cy: "520",
      rx: "22",
      ry: "5"
    }), f.jsx("ellipse", {
      className: "mb-f-dome",
      cx: "1294",
      cy: "494",
      rx: "13",
      ry: "4"
    }), f.jsx("ellipse", {
      className: "mb-f-dome-shade",
      cx: "1294",
      cy: "507",
      rx: "7",
      ry: "10"
    }), f.jsx("circle", {
      className: "mb-f-glow mb-cover__lamp",
      cx: "1294",
      cy: "466",
      r: "5"
    }), f.jsx(Hm, {
      x: 880,
      y: 660
    }), f.jsx(Pm, {
      x: 300,
      y: 712,
      h: 300,
      r: 50
    }), f.jsx(Es, {
      x: 128,
      y: 842,
      long: 120,
      wide: 30,
      turn: -24
    }), f.jsx(Es, {
      x: 204,
      y: 850,
      long: 96,
      wide: 26,
      turn: 22
    }), f.jsx(Es, {
      x: 164,
      y: 856,
      long: 190,
      wide: 40,
      turn: -3
    }), f.jsx(Es, {
      x: 112,
      y: 862,
      long: 64,
      wide: 22,
      turn: -52
    }), f.jsx(Es, {
      x: 222,
      y: 866,
      long: 58,
      wide: 20,
      turn: 48
    }), f.jsx("g", {
      className: "mb-cover__craft",
      children: f.jsxs("g", {
        transform: "translate(318 236) rotate(-6)",
        children: [f.jsx("circle", {
          className: "mb-f-cloud",
          cx: "-176",
          cy: "9",
          r: "7"
        }), f.jsx("circle", {
          className: "mb-f-cloud",
          cx: "-150",
          cy: "8",
          r: "10"
        }), f.jsx("circle", {
          className: "mb-f-cloud",
          cx: "-118",
          cy: "6",
          r: "14"
        }), f.jsx("circle", {
          className: "mb-f-cloud",
          cx: "-80",
          cy: "4",
          r: "18"
        }), f.jsx("path", {
          className: "mb-f-craft",
          d: "M-30 6L44 6L12 36L-42 36Z"
        }), f.jsx("path", {
          className: "mb-f-craft",
          d: "M-54 -4L-80 -34L-46 -30L-26 -8Z"
        }), f.jsx("ellipse", {
          className: "mb-f-craft",
          cx: "0",
          cy: "0",
          rx: "76",
          ry: "21"
        }), f.jsx("path", {
          className: "mb-f-craft-shade",
          d: "M-76 0A76 21 0 0 0 76 0Z"
        }), f.jsx("path", {
          className: "mb-pen mb-pen--fine",
          d: "M-40 -17V17M-8 -21V21M30 -19V19M-70 4H70"
        }), f.jsx("ellipse", {
          className: "mb-f-glass",
          cx: "24",
          cy: "-13",
          rx: "27",
          ry: "13"
        }), f.jsx("path", {
          className: "mb-glint",
          d: "M10 -20L20 -8M20 -22L26 -14"
        }), f.jsx("circle", {
          className: "mb-f-glow",
          cx: "-70",
          cy: "4",
          r: "6.5"
        })]
      })
    }), f.jsx("path", {
      className: "mb-pen mb-pen--fine",
      d: "M700 250q7 -8 12 0q5 -8 12 0M748 232q6 -7 10 0q4 -7 10 0M664 222q5 -6 9 0q4 -6 9 0M790 262q5 -6 9 0q4 -6 9 0M730 196q4 -5 7 0q3 -5 7 0"
    }), f.jsx(Cm, {
      x: 1236,
      y: 822
    })]
  })
}
const vr = [
  ["--mb-paper", "paper"],
  ["--mb-ink", "ink"],
  ["--mb-sky-top", "skyTop"],
  ["--mb-sky", "sky"],
  ["--mb-horizon", "horizon"],
  ["--mb-cloud", "cloud"],
  ["--mb-cloud-shade", "cloudShade"],
  ["--mb-moon", "moon"],
  ["--mb-moon-shade", "moonShade"],
  ["--mb-sand", "sand"],
  ["--mb-sand-warm", "sandWarm"],
  ["--mb-sand-shade", "sandShade"],
  ["--mb-stipple", "stipple"],
  ["--mb-mesa", "mesa"],
  ["--mb-mesa-shade", "mesaShade"],
  ["--mb-haze", "haze"],
  ["--mb-craft", "craft"],
  ["--mb-craft-shade", "craftShade"],
  ["--mb-glass", "glass"],
  ["--mb-glow", "glow"],
  ["--mb-dome", "dome"],
  ["--mb-dome-shade", "domeShade"],
  ["--mb-rock", "rock"],
  ["--mb-rock-shade", "rockShade"],
  ["--mb-glint", "glint"],
  ["--mb-crystal", "crystal"],
  ["--mb-crystal-shade", "crystalShade"],
  ["--mb-bone", "bone"],
  ["--mb-bone-shade", "boneShade"],
  ["--mb-cloak", "cloak"],
  ["--mb-cloak-shade", "cloakShade"]
];

function Om(a, t, e = 4.5) {
  const s = hi(t);
  let n = hi(a);
  const [o, i, r] = Dm(n);
  for (let l = o; qm(n, s) < e && l > 0; l -= .01)
    for (let c = 1; c > 0 && (n = Wm([l, i * c, r * c]), !n.every(d => d >= -1e-4 && d <= 1 + 1e-4)); c -= .02);
  return Bm(n)
}
const hi = a => [1, 3, 5].map(t => {
    const e = parseInt(a.slice(t, t + 2), 16) / 255;
    return e <= .04045 ? e / 12.92 : ((e + .055) / 1.055) ** 2.4
  }),
  Bm = a => "#" + a.map(t => {
    const e = Math.min(1, Math.max(0, t)),
      s = e <= .0031308 ? 12.92 * e : 1.055 * e ** (1 / 2.4) - .055;
    return Math.round(s * 255).toString(16).padStart(2, "0")
  }).join(""),
  qm = (a, t) => {
    const e = ([o, i, r]) => .2126 * o + .7152 * i + .0722 * r,
      [s, n] = [e(a), e(t)];
    return (Math.max(s, n) + .05) / (Math.min(s, n) + .05)
  },
  Dm = ([a, t, e]) => {
    const s = Math.cbrt(.4122214708 * a + .5363325363 * t + .0514459929 * e),
      n = Math.cbrt(.2119034982 * a + .6806995451 * t + .1073969566 * e),
      o = Math.cbrt(.0883024619 * a + .2817188376 * t + .6299787005 * e);
    return [.2104542553 * s + .793617785 * n - .0040720468 * o, 1.9779984951 * s - 2.428592205 * n + .4505937099 * o, .0259040371 * s + .7827717662 * n - .808675766 * o]
  },
  Wm = ([a, t, e]) => {
    const s = (a + .3963377774 * t + .2158037573 * e) ** 3,
      n = (a - .1055613458 * t - .0638541728 * e) ** 3,
      o = (a - .0894841775 * t - 1.291485548 * e) ** 3;
    return [4.0767416621 * s - 3.3077115913 * n + .2309699292 * o, -1.2684380046 * s + 2.6097574011 * n - .3413193965 * o, -.0041960863 * s - .7034186147 * n + 1.707614701 * o]
  };

function di(a) {
  const t = document.documentElement;
  for (const [e, s] of vr) t.style.setProperty(e, a[s]);
  t.style.setProperty("--mb-sand-ink", Om(a.sand, a.paper))
}

function Gm() {
  const a = document.documentElement;
  for (const [t] of vr) a.style.removeProperty(t);
  a.style.removeProperty("--mb-sand-ink")
}

function Km() {
  const a = "mb-lettering";
  if (document.getElementById(a)) return;
  const t = document.createElement("link");
  t.id = a, t.rel = "stylesheet", t.href = "https://fonts.googleapis.com/css2?family=Comic+Neue:wght@400;700&display=swap", document.head.appendChild(t)
}

function Um({
  name: a
}) {
  const t = xn(a);
  return f.jsxs("svg", {
    viewBox: "0 0 20 20",
    "aria-hidden": "true",
    children: [f.jsx("path", {
      d: "M2 10a8 8 0 0 1 16 0z",
      fill: t.sky,
      stroke: "none"
    }), f.jsx("path", {
      d: "M2 10a8 8 0 0 0 16 0z",
      fill: t.sand,
      stroke: "none"
    }), f.jsx("path", {
      d: "M11 10V6.5h3.5V10z",
      fill: t.mesa,
      stroke: "none"
    }), f.jsx("circle", {
      cx: "6.5",
      cy: "6",
      r: "1.8",
      fill: t.moon,
      stroke: "none"
    }), f.jsx("circle", {
      cx: "10",
      cy: "10",
      r: "8.2",
      strokeWidth: "1.2"
    })]
  })
}

function Vm({
  gone: a,
  series: t = "A Patch of Mœbius",
  name: e = "A land after Mœbius"
}) {
  return f.jsx("div", {
    className: `mb-cover${a?" is-gone":""}`,
    "aria-hidden": "true",
    children: f.jsxs("div", {
      className: "mb-cover__panel",
      children: [f.jsx(Fm, {}), f.jsxs("div", {
        className: "mb-cover__title",
        children: [f.jsx("span", {
          className: "mb-cover__series",
          children: t
        }), f.jsx("span", {
          className: "mb-cover__name",
          children: e
        })]
      })]
    })
  })
}
const ui = [{
    tool: "look",
    name: "Drag",
    key: "V",
    icon: "M7 10.5V5.8a1.2 1.2 0 0 1 2.4 0V10M9.4 9.5V4.8a1.2 1.2 0 0 1 2.4 0v4.7M11.8 9.6V6a1.2 1.2 0 0 1 2.4 0v5.5c0 3-2 4.8-4.6 4.8-2 0-3-1-4-2.4L3.9 11.3a1.2 1.2 0 0 1 2-1.3L7 11.4"
  }, {
    tool: "rotate",
    name: "Rotate",
    key: "Q",
    icon: "M16 10a6 6 0 1 1-1.9-4.4M16.4 3.2v3.3h-3.3M10 10h.01"
  }, {
    tool: "road",
    name: "Road",
    key: "R",
    icon: "M7 3.5 4.5 16.5M13 3.5l2.5 13M10 4v2M10 9v2M10 14v2"
  }, {
    tool: "homestead",
    name: "Homestead",
    key: "H",
    icon: "M3.5 10 10 4.5l6.5 5.5M5.5 8.5v7h9v-7M8.5 15.5v-4h3v4"
  }, {
    tool: "hamlet",
    name: "Hamlet",
    key: "A",
    icon: "M2.5 11 6 8l3.5 3M3.5 10v5h5v-5M10.5 9l4-3.5 4 3.5M11.5 8v7h6V8"
  }, {
    tool: "fields",
    name: "Fields",
    key: "G",
    icon: "M3 15.5 7 4.5M7.5 15.5l3-11M12 15.5l2-11M16.5 15.5l1-11M3 10h14"
  }, {
    tool: "village",
    name: "Village",
    key: "L",
    icon: "M2.5 16V9l3-2.5 3 2.5v7M8.5 16v-5l3-2.5 3 2.5v5M14.5 16v-6l2-1.5 2 1.5v6M1.5 16h17"
  }, {
    tool: "town",
    name: "Town",
    key: "T",
    icon: "M2.5 16V8h4v8M6.5 16V5h4v11M10.5 16V9h3v7M13.5 16V6.5h4V16M1.5 16h17"
  }, {
    tool: "woods",
    name: "Forest",
    key: "W",
    icon: "M6.5 16.5V13M6.5 4c2.4 0 3.6 2 3.6 3.8s-1.6 3.4-3.6 3.4-3.6-1.5-3.6-3.4S4.1 4 6.5 4zM14 16.5v-4M14 6c2 0 3 1.6 3 3.1s-1.4 2.9-3 2.9-3-1.3-3-2.9S12 6 14 6z"
  }, {
    tool: "air",
    name: "Air",
    key: "F",
    icon: "M3 9.5c2.5-1.6 5-1.6 7.5 0s5 1.6 7.5 0M5.5 13.5c1.8-1 3.6-1 5.4 0M12 5.5h4l1.5 1.5-1.5 1.5h-4zM12 7h-2"
  }, {
    tool: "kit",
    name: "Kit",
    key: "D",
    icon: "M3 16.5h14M5.5 16.5V10a4.5 4.5 0 0 1 9 0v6.5M8.5 16.5v-5a1.5 1.5 0 0 1 3 0v5"
  }, {
    tool: "connect",
    name: "Connect",
    key: "C",
    icon: "M5 14.5a2 2 0 1 0 0-.01M15 5.5a2 2 0 1 0 0-.01M6.5 13l7-6"
  }, {
    tool: "erase",
    name: "Erase",
    key: "E",
    icon: "m8 15.5-4-4 7.5-7.5 4.5 4.5-6 6.5M8 15.5h8M6 9.5l4.5 4.5"
  }],
  Ym = la.map(a => ({
    name: a,
    title: cs[a].title,
    icon: f.jsx(Um, {
      name: a
    })
  })),
  Zm = [{
    title: "Move",
    tools: ["look", "rotate"]
  }, {
    title: "Draw",
    tools: ["road", "connect"]
  }, {
    title: "Build",
    tools: ["homestead", "hamlet", "fields", "village", "town"]
  }, {
    title: "Land",
    tools: ["woods", "air", "kit", "erase"]
  }];
let mi = null;

function Jm() {
  var z;
  mi ?? (mi = oo(() => import("./panel-4llGLikt.js"), __vite__mapDeps([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19])));
  const [a, t] = V.useState("Forming the land"), [e, s] = V.useState(null), [, n] = V.useState(0), [o, i] = V.useState(!1), r = V.useRef(null), l = V.useRef(null), c = V.useRef(null), d = V.useRef(null), h = V.useCallback(() => n(j => j + 1), []), [u, m] = V.useState(!1);
  V.useLayoutEffect(() => {
    const j = document.documentElement;
    return j.classList.add("mb-theme"), Km(), di(xn("waste-sands")), () => {
      j.classList.remove("mb-theme", "mb-ready"), Gm()
    }
  }, []), V.useEffect(() => {
    document.documentElement.classList.toggle("mb-ready", u)
  }, [u]);
  const g = () => {
      var j;
      return (j = c.current) == null ? void 0 : j.sync()
    },
    {
      mount: y,
      error: w
    } = Yl({
      fov: 30,
      bloom: {
        strength: 0,
        radius: 0,
        threshold: 1
      },
      exposure: 1,
      maxPixelRatio: Yi.pixelRatio,
      background: "#f4ecd8"
    }, j => {
      const $ = new Gd(j, {
        onBusy: t,
        onError: s,
        onChange: h
      });
      l.current = $, $.print.onTinted = () => di($.print.pigments);
      const E = new fm($, {
        busy: t,
        changed: h
      });
      d.current = E;
      const C = new Ru($, Ma(E.start(vi())));
      E.follow(C), h();
      const J = C.start();
      $.onBoard = () => {
        var ht;
        m(!0), C.boarded(), (ht = c.current) == null || ht.boarded(), E.boarded(), _m($, E)
      }, $.onLeave = () => E.leave(), C.keep();
      let ot = !1;
      return $.open(J), (mi ?? (mi = oo(() => import("./panel-4llGLikt.js"), __vite__mapDeps([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19])))).then(({
        homesteaderPanel: ht
      }) => {
        ot || (c.current = ht($, C, h))
      }), () => {
        var ht;
        ot = !0, E.dispose(), d.current = null, C.dispose(), $.onBoard = () => {}, $.onLeave = () => {}, (ht = c.current) == null || ht.dispose(), c.current = null, $.dispose(), l.current = null, window.__moebius === $ && delete window.__moebius, window.__moebiusLinks === C && delete window.__moebiusLinks, window.__moebiusProjects === E && delete window.__moebiusProjects
      }
    });
  V.useEffect(() => {
    const j = () => {
      Jl() === "patch-of-moebius" && location.reload()
    };
    return addEventListener("hashchange", j), () => removeEventListener("hashchange", j)
  }, []), V.useEffect(() => {
    const j = $ => {
      if ($.target instanceof HTMLInputElement) return;
      const E = l.current;
      if (!E || E.held) return;
      if ($.key.toLowerCase() === "y" && !$.metaKey && !$.ctrlKey) {
        i(J => !J);
        return
      }
      const C = ui.find(J => J.key === $.key.toUpperCase());
      C && !$.metaKey && !$.ctrlKey && E.setTool(C.tool)
    };
    return window.addEventListener("keydown", j), () => window.removeEventListener("keydown", j)
  }, [h]);
  const p = l.current,
    k = (p == null ? void 0 : p.tool) ?? "look",
    x = p == null ? void 0 : p.counts(),
    T = (z = p == null ? void 0 : p.brush) == null ? void 0 : z.note,
    S = p == null ? void 0 : p.brush,
    M = S ? $i(S.style) : 0;
  return f.jsxs(Zl, {
    slug: "patch-of-moebius",
    stage: y,
    error: w ?? e,
    loading: a,
    loadingAt: "middle",
    controls: Bu,
    coachFoot: qu,
    coachMore: Du,
    coachAt: "middle",
    quiet: !0,
    hud: T ? f.jsx("span", {
      className: "pm-note pane",
      children: T
    }) : null,
    dock: f.jsxs(f.Fragment, {
      children: [f.jsx("div", {
        className: "bd-bar__row bd-bar__row--sky",
        children: f.jsx("span", {
          className: "bd-bar__group",
          children: f.jsx($u, {
            scene: p,
            changed: g
          })
        })
      }), f.jsxs("div", {
        className: "bd-bar__row bd-bar__row--main",
        children: [f.jsx("span", {
          className: "bd-bar__group",
          children: f.jsx(Ou, {
            scene: p,
            busy: !!a
          })
        }), f.jsxs("span", {
          className: "bd-bar__group",
          children: [f.jsx(Yc, {
            label: "Palette",
            items: Ym,
            chosen: (p == null ? void 0 : p.print.style.palette) ?? "waste-sands",
            hotkey: "S",
            disabled: !p,
            onChoose: j => {
              p == null || p.choosePalette(j), g()
            }
          }), f.jsx(qc, {
            views: p != null && p.instruments.settings.viewButtons ? p.instruments.views : null,
            list: vn
          })]
        }), f.jsxs("span", {
          className: "bd-bar__group",
          role: "group",
          "aria-label": "Undo and history",
          children: [f.jsx(Xt, {
            icon: f.jsx(Lt, {
              d: "M7.5 6 4 9.5 7.5 13M4.5 9.5h7a4 4 0 0 1 0 8H9"
            }),
            tip: "Undo · ⌘Z",
            disabled: !(p != null && p.history.canUndo),
            onClick: () => p == null ? void 0 : p.undo()
          }), f.jsx(Xt, {
            icon: f.jsx(Lt, {
              d: "M12.5 6 16 9.5 12.5 13M15.5 9.5h-7a4 4 0 0 0 0 8H11"
            }),
            tip: "Redo · ⇧⌘Z",
            disabled: !(p != null && p.history.canRedo),
            onClick: () => p == null ? void 0 : p.redo()
          }), f.jsxs("span", {
            className: "bd-pop-anchor",
            ref: r,
            children: [f.jsx(Xt, {
              className: o ? "is-open" : void 0,
              icon: f.jsx(Lt, {
                d: "M10 5.5v4.5l3 2M3.6 10a6.4 6.4 0 1 0 1.9-4.6M3.5 3.5v2.8h2.8"
              }),
              tip: o ? void 0 : "History · Y",
              "aria-label": "History",
              "aria-haspopup": "dialog",
              "aria-expanded": o,
              disabled: !p,
              onClick: () => i(j => !j)
            }), o && p && f.jsx(Xm, {
              scene: p,
              anchor: r,
              onClose: () => i(!1)
            })]
          })]
        }), f.jsxs("span", {
          className: "bd-bar__group",
          role: "group",
          "aria-label": "Project",
          children: [f.jsx(bm, {
            projects: d.current
          }), f.jsx(Dc, {
            counts: x
          }), f.jsx(Wc, {
            disabled: !!a,
            onClick: () => {
              var j;
              return void((j = d.current) == null ? void 0 : j.newLand())
            }
          })]
        })]
      })]
    }),
    children: [f.jsxs("nav", {
      className: "pm-palette pane",
      "aria-label": "What to put down",
      children: [Zm.map(j => f.jsxs("div", {
        className: "pm-palette__set",
        children: [f.jsx("div", {
          className: "pm-palette__title",
          children: j.title
        }), j.tools.map($ => {
          const E = ui.find(C => C.tool === $);
          return f.jsxs("button", {
            type: "button",
            className: `ctl pm-tool${k===E.tool?" is-on":""}`,
            "aria-pressed": k === E.tool,
            onClick: () => p == null ? void 0 : p.setTool(E.tool),
            children: [f.jsx(Lt, {
              d: E.icon
            }), f.jsx("span", {
              className: "pm-tool__name",
              children: E.name
            }), f.jsx("kbd", {
              children: E.key
            })]
          }, E.tool)
        })]
      }, j.title)), f.jsx(su, {
        scene: p,
        tool: k,
        changed: g
      }), k === "homestead" && S && f.jsx("div", {
        className: "pm-palette__more",
        children: f.jsx("select", {
          className: "pm-select",
          "aria-label": "Where they're built",
          value: M,
          onChange: j => {
            S.style = os[Number(j.target.value)].style, h(), g()
          },
          children: os.map((j, $) => f.jsx("option", {
            value: $,
            children: j.name
          }, j.name))
        })
      }), k === "kit" && p && f.jsx("div", {
        className: "pm-palette__more",
        children: f.jsxs("select", {
          className: "pm-select",
          "aria-label": "What the Kit brush puts down",
          value: p.strewn.choice ?? "",
          onChange: j => {
            const $ = j.target.value;
            p.strewn.choice = Li($) ? $ : null, h()
          },
          children: [f.jsx("option", {
            value: "",
            children: "A mix"
          }), is.map(j => f.jsx("option", {
            value: j.kind,
            children: j.name
          }, j.kind))]
        })
      })]
    }), f.jsx(au, {
      scene: p
    }), f.jsx(Vm, {
      gone: u,
      series: "A Patch of Mœbius",
      name: "A land to settle"
    })]
  })
}

function Xm({
  scene: a,
  anchor: t,
  onClose: e
}) {
  const s = a.history,
    n = s.entries(),
    o = s.position,
    i = V.useRef(null);
  return V.useEffect(() => {
    var l;
    const r = (l = i.current) == null ? void 0 : l.querySelector(".is-now");
    r == null || r.scrollIntoView({
      block: "nearest"
    })
  }, [o, n.length]), f.jsxs(xa, {
    anchor: t,
    onClose: e,
    label: "History",
    title: "History",
    aside: n.length ? `${o} of ${n.length}` : void 0,
    closeTip: "Close · Y",
    className: "bd-history",
    stays: !0,
    children: [f.jsxs("ol", {
      className: "bd-history__list",
      ref: i,
      children: [f.jsx("li", {
        children: f.jsxs("button", {
          type: "button",
          className: `bd-history__row${o===0?" is-now":""}`,
          onClick: () => a.goTo(0),
          children: [f.jsx("span", {
            className: "bd-history__dot"
          }), s.fromStart ? "The land as it was" : "Earlier"]
        })
      }), n.map((r, l) => f.jsx("li", {
        children: f.jsxs("button", {
          type: "button",
          className: `bd-history__row${l+1===o?" is-now":""}${r.done?"":" is-undone"}`,
          onClick: () => a.goTo(l + 1),
          children: [f.jsx("span", {
            className: "bd-history__dot"
          }), r.label]
        })
      }, l))]
    }), !n.length && f.jsx("p", {
      className: "bd-history__empty",
      children: "What you draw and build shows here."
    })]
  })
}
const hf = Object.freeze(Object.defineProperty({
  __proto__: null,
  default: Jm
}, Symbol.toStringTag, {
  value: "Module"
}));
export {
  Ci as I, Nu as d, hf as i
};