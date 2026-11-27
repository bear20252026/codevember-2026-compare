const __vite__mapDeps = (i, m = __vite__mapDeps, d = (m.f || (m.f = ["assets/trace-Cv7EjIhL.js", "assets/codevember-DZnWM2p0.js", "assets/codevember-BYR8F-_s.css", "assets/path-trace-uVngd3iX.js", "assets/three.module-DuJ7aB0h.js", "assets/MeshBVH-CMp-pX4V.js", "assets/data-url-C7upSYRT.js", "assets/cloud-volume-DnOXOMsP.js", "assets/cloud-noise-7u1VXvl-.js", "assets/rng-CXptGRYr.js", "assets/BufferGeometryUtils-CCLN_Tpk.js", "assets/lens-BuN8v8Zo.js", "assets/device-BjAlnH9D.js", "assets/values-BVj0PxuC.js", "assets/list-C0AetvxT.js", "assets/trace-pill-DLFFPGr3.js", "assets/panel-C1w75NFu.js", "assets/panel-CekO1Wok.js", "assets/panel-BSmx9Qao.css"]))) => i.map(i => d[i]);
var en = Object.defineProperty;
var sn = (c, t, e) => t in c ? en(c, t, {
  enumerable: !0,
  configurable: !0,
  writable: !0,
  value: e
}) : c[t] = e;
var y = (c, t, e) => sn(c, typeof t != "symbol" ? t + "" : t, e);
import {
  U as pe,
  an as nn,
  cB as $t,
  ak as it,
  i as F,
  bz as Ot,
  ab as at,
  F as lt,
  bV as on,
  aH as an,
  a0 as Re,
  m as N,
  cC as rn,
  cD as cn,
  a6 as M,
  aJ as Wt,
  be as X,
  bE as Lt,
  u as R,
  t as $e,
  as as ut,
  bX as hn,
  bu as ln,
  ax as Ts,
  aC as Ce,
  cE as Is,
  ae as qe,
  aM as We,
  $ as un,
  bs as dn,
  co as mn,
  bY as pn,
  aD as gn,
  cF as fn,
  cG as wn,
  bf as oe,
  X as et,
  y as E,
  bo as _e,
  bp as De,
  A as dt,
  cH as yn,
  cI as bn,
  P as He,
  v as _,
  g as tt,
  cJ as Fs,
  l as St,
  x as U,
  q as Gt,
  cK as xn,
  I as Ht,
  al as Ze,
  c as mt,
  z as gt,
  cL as Ls,
  aN as xe,
  c0 as Ps,
  B as ve,
  bq as Nt,
  a3 as Z,
  cM as Ke,
  am as ee,
  aL as vn,
  o as bt,
  a7 as Me,
  p as xt,
  D as Vs,
  a4 as ke,
  d as ze,
  cN as js,
  cO as Mn,
  aF as It,
  Y as Je,
  aP as Ns,
  ai as kn,
  n as ge,
  at as zn,
  cP as An,
  a8 as Sn,
  R as Tn,
  ac as In,
  C as Ut,
  cQ as Fn,
  cR as Ln,
  e as de,
  cm as Pn,
  aq as zt,
  bh as Vn,
  bi as Fe,
  cS as Es,
  f as Ct,
  cT as fe,
  w as jn,
  cU as Nn,
  cr as En,
  cs as Bn,
  aR as Rn,
  bR as Cn,
  aw as _n,
  av as _t,
  aB as Dn,
  bH as Hn,
  cn as Gn,
  aY as Bs,
  W as Zt,
  bv as On,
  bI as Un,
  b as qn,
  r as Y,
  aV as Wn,
  j as V,
  aW as Xn,
  cV as Yn,
  bZ as Qe,
  b_ as $n,
  bb as ts,
  bc as es,
  bM as Zn
} from "./codevember-DZnWM2p0.js";
import {
  C as Kn,
  A as Jn,
  n as Qn,
  d as to,
  u as ss
} from "./cloud-volume-DnOXOMsP.js";
import {
  R as ft,
  s as vt
} from "./rng-CXptGRYr.js";
import {
  a as eo
} from "./BufferGeometryUtils-CCLN_Tpk.js";
import {
  M as so
} from "./MeshBVH-CMp-pX4V.js";
import {
  L as no
} from "./lens-BuN8v8Zo.js";
import {
  i as ne
} from "./device-BjAlnH9D.js";
import {
  f as oo
} from "./values-BVj0PxuC.js";
import {
  S as ao
} from "./list-C0AetvxT.js";
import {
  T as io
} from "./trace-pill-DLFFPGr3.js";
const ro = pe(([c, t = {}]) => {
    c = nn(c);
    const e = $t(t.center) || it(.5, .5),
      s = $t(t.weight) || F(.9),
      n = $t(t.decay) || F(.95),
      o = $t(t.count) || Ot(32),
      a = $t(t.exposure) || F(5),
      i = t.premultipliedAlpha || !1,
      l = w => {
        const f = c.sample(w);
        return i ? cn(f) : f
      },
      r = it(c.uvNode || at()),
      h = l(r).toConst(),
      m = lt().toVar(),
      u = e.sub(r).div(o).toConst(),
      d = F(s).toVar(),
      p = on(an);
    r.addAssign(u.mul(p)), Re({
      start: Ot(0),
      end: Ot(o),
      type: "int",
      condition: "<"
    }, () => {
      r.addAssign(u);
      const w = l(r);
      m.addAssign(w.mul(d)), d.mulAssign(n)
    }), m.divAssign(o), m.mulAssign(a);
    const g = N(m, h.mul(2), .5);
    return i ? rn(g) : g
  }),
  co = [
    [1, 1, 0],
    [-1, 1, 0],
    [1, -1, 0],
    [-1, -1, 0],
    [1, 0, 1],
    [-1, 0, 1],
    [1, 0, -1],
    [-1, 0, -1],
    [0, 1, 1],
    [0, -1, 1],
    [0, 1, -1],
    [0, -1, -1]
  ],
  Le = c => c * c * c * (c * (c * 6 - 15) + 10),
  Vt = (c, t, e) => c + (t - c) * e;
class Xe {
  constructor(t) {
    y(this, "perm", new Uint8Array(512));
    const e = new ft(t),
      s = new Uint8Array(256);
    for (let n = 0; n < 256; n++) s[n] = n;
    for (let n = 255; n > 0; n--) {
      const o = Math.floor(e.next() * (n + 1)),
        a = s[n];
      s[n] = s[o], s[o] = a
    }
    for (let n = 0; n < 512; n++) this.perm[n] = s[n & 255]
  }
  grad(t, e, s, n) {
    const o = co[t % 12];
    return o[0] * e + o[1] * s + o[2] * n
  }
  at(t, e, s) {
    const n = this.perm,
      o = Math.floor(t),
      a = Math.floor(e),
      i = Math.floor(s);
    t -= o, e -= a, s -= i;
    const l = o & 255,
      r = a & 255,
      h = i & 255,
      m = Le(t),
      u = Le(e),
      d = Le(s),
      p = n[l] + r,
      g = n[p] + h,
      w = n[p + 1] + h,
      f = n[l + 1] + r,
      x = n[f] + h,
      b = n[f + 1] + h;
    return Vt(Vt(Vt(this.grad(n[g], t, e, s), this.grad(n[x], t - 1, e, s), m), Vt(this.grad(n[w], t, e - 1, s), this.grad(n[b], t - 1, e - 1, s), m), u), Vt(Vt(this.grad(n[g + 1], t, e, s - 1), this.grad(n[x + 1], t - 1, e, s - 1), m), Vt(this.grad(n[w + 1], t, e - 1, s - 1), this.grad(n[b + 1], t - 1, e - 1, s - 1), m), u), d)
  }
  fbm(t, e, s, n = 4) {
    let o = 0,
      a = .5,
      i = 1;
    for (let l = 0; l < n; l++) o += this.at(t * i, e * i, s * i) * a, i *= 2.03, a *= .5;
    return o
  }
  ridged(t, e, s, n = 4) {
    let o = 0,
      a = .5,
      i = 1;
    for (let l = 0; l < n; l++) {
      const r = 1 - Math.abs(this.at(t * i, e * i, s * i));
      o += r * r * a, i *= 2.1, a *= .5
    }
    return o
  }
}
const ho = (c, t, e, s, n, o) => {
  const a = n * n,
    i = a * n,
    l = (r, h, m, u) => .5 * (2 * h + (-r + m) * n + (2 * r - 5 * h + 4 * m - u) * a + (-r + 3 * h - 3 * m + u) * i);
  return o.set(l(c.x, t.x, e.x, s.x), l(c.y, t.y, e.y, s.y), l(c.z, t.z, e.z, s.z))
};
class Rs {
  constructor() {
    y(this, "positions", []);
    y(this, "normals", []);
    y(this, "tangents", []);
    y(this, "uvs", []);
    y(this, "extras", []);
    y(this, "growth", []);
    y(this, "indices", [])
  }
  get vertexCount() {
    return this.positions.length / 3
  }
  add(t) {
    const {
      sides: e,
      perSpan: s
    } = t, n = t.points.length, o = t.tail ? [...t.points, ...t.tail.points] : t.points, a = t.tail ? [...t.radii, ...t.tail.radii] : t.radii, i = t.vScale ?? 1, l = [], r = [], h = o.length;
    for (let L = 0; L < h - 1; L++) {
      const G = o[Math.max(L - 1, 0)],
        D = o[L],
        q = o[L + 1],
        H = o[Math.min(L + 2, h - 1)];
      for (let J = 0; J < s; J++) {
        const Q = J / s;
        l.push(ho(G, D, q, H, Q, new M)), r.push(a[L] + (a[L + 1] - a[L]) * Q)
      }
    }
    l.push(o[h - 1].clone()), r.push(a[h - 1]);
    const m = t.sink ? 3 : 0;
    if (m) {
      const L = l[0].clone().sub(l[1]).normalize();
      for (let G = 1; G <= m; G++) l.unshift(l[G - 1].clone().addScaledVector(L, t.sink / m)), r.unshift(r[0])
    }
    const u = l.length,
      d = [0];
    for (let L = 1; L < u; L++) d.push(d[L - 1] + l[L].distanceTo(l[L - 1]));
    for (let L = 0; L < u; L++) d[L] -= d[m] ?? 0;
    const p = Math.max(d[m + (n - 1) * s], 1e-6),
      g = [];
    for (let L = 0; L < u; L++) {
      const G = l[Math.max(L - 1, 0)],
        D = l[Math.min(L + 1, u - 1)];
      g.push(new M().subVectors(D, G).normalize())
    }
    const w = g[0],
      f = new M(0, 1, 0);
    Math.abs(w.y) > .9 && f.set(1, 0, 0), f.sub(w.clone().multiplyScalar(f.dot(w))).normalize();
    const x = [],
      b = [];
    for (let L = 0; L < u; L++) {
      const G = g[L];
      f.sub(G.clone().multiplyScalar(f.dot(G))).normalize(), x.push(f.clone()), b.push(new M().crossVectors(G, f).normalize())
    }
    const A = [];
    for (let L = 0; L < u; L++) {
      const G = g[Math.max(L - 1, 0)],
        D = g[Math.min(L + 1, u - 1)],
        q = Math.acos(Math.min(1, Math.max(-1, G.dot(D)))),
        H = d[Math.min(L + 1, u - 1)] - d[Math.max(L - 1, 0)];
      A.push(q > 1e-4 ? H / q : 1 / 0)
    }
    const S = A.map((L, G) => {
        let D = 1 / 0;
        for (let q = Math.max(0, G - 2); q <= Math.min(u - 1, G + 2); q++) D = Math.min(D, A[q]);
        return D * .85
      }),
      I = [0];
    for (let L = 1; L < u; L++) {
      const G = d[L] - d[L - 1],
        D = Math.PI * (r[L] + r[L - 1]);
      I.push(t.vAround ? I[L - 1] + G * t.vAround / Math.max(D, 1e-4) : d[L] * i)
    }
    const z = I[m];
    for (let L = 0; L < u; L++) I[L] -= z;
    const v = e + 1,
      T = [],
      P = [],
      k = [0, 0, 0],
      j = this.vertexCount;
    for (let L = 0; L < u; L++) {
      const G = Math.min(1, Math.max(0, d[L]) / p);
      for (let D = 0; D <= e; D++) {
        const q = D / e,
          H = q - (t.twist ?? 0) * G,
          J = H * Math.PI * 2,
          Q = x[L].clone().multiplyScalar(Math.cos(J)).addScaledVector(b[L], Math.sin(J)),
          ot = Math.min(t.shape ? t.shape(r[L], H, G, Math.max(0, d[L])) : r[L], S[L]);
        T.push(l[L].clone().addScaledVector(Q, ot)), P.push(Q), this.uvs.push(q, I[L]), t.extra && t.extra(H, G, k), this.extras.push(k[0], k[1], k[2]), this.growth.push((t.from ?? 0) + d[L])
      }
    }
    const B = new M,
      C = new M,
      O = new M,
      W = new M,
      rt = new M;
    for (let L = 0; L < u; L++)
      for (let G = 0; G <= e; G++) {
        const D = G % e,
          q = T[L * v + D],
          H = T[L * v + (D + 1) % e],
          J = T[L * v + (D - 1 + e) % e],
          Q = T[Math.min(L + 1, u - 1) * v + D],
          ot = T[Math.max(L - 1, 0) * v + D];
        B.subVectors(H, J), C.subVectors(Q, ot), O.crossVectors(B, C), O.lengthSq() < 1e-14 && O.copy(P[L * v + D]), O.normalize(), O.dot(P[L * v + D]) < .05 && O.lerp(P[L * v + D], .8).normalize(), this.positions.push(q.x, q.y, q.z), this.normals.push(O.x, O.y, O.z), W.copy(B).addScaledVector(O, -B.dot(O)), W.lengthSq() < 1e-14 && W.copy(b[L]), W.normalize();
        const ht = rt.crossVectors(O, W).dot(C) < 0 ? -1 : 1;
        this.tangents.push(W.x, W.y, W.z, ht)
      }
    for (let L = 0; L < u - 1; L++)
      for (let G = 0; G < e; G++) {
        const D = j + L * v + G,
          q = D + v;
        this.indices.push(D, D + 1, q, D + 1, q + 1, q)
      }
  }
  build() {
    const t = new Wt;
    t.setAttribute("position", new X(new Float32Array(this.positions), 3)), t.setAttribute("normal", new X(new Float32Array(this.normals), 3)), t.setAttribute("uv", new X(new Float32Array(this.uvs), 2)), t.setAttribute("tangent", new X(new Float32Array(this.tangents), 4)), t.setAttribute("extra", new X(new Float32Array(this.extras), 3)), t.setAttribute("growth", new X(new Float32Array(this.growth), 1));
    const e = this.vertexCount;
    return t.setIndex(new X(e > 65535 ? new Uint32Array(this.indices) : new Uint16Array(this.indices), 1)), t.computeBoundingSphere(), t.computeBoundingBox(), t
  }
}
const Cs = {
    seed: "kaze",
    height: 3.3,
    trunkThickness: .36,
    tapering: .62,
    branchTwist: 1.4,
    gnarliness: .55,
    gravityBend: .55,
    lean: .85,
    branches: 7,
    depth: 3,
    padSize: 1,
    autumn: .25
  },
  yt = new M(0, 1, 0),
  lo = .42;
class Kt {
  constructor(t, e = 16) {
    y(this, "values", []);
    for (let s = 0; s < e + 3; s++) this.values.push(t.range(-1, 1))
  }
  at(t) {
    const e = Math.max(0, Math.min(.9999, t)) * (this.values.length - 3),
      s = Math.floor(e),
      n = e - s,
      o = n * n * (3 - 2 * n);
    return this.values[s] + (this.values[s + 1] - this.values[s]) * o
  }
}
class uo {
  constructor(t = {}) {
    y(this, "params");
    y(this, "limbs", []);
    y(this, "pads", []);
    y(this, "wood");
    y(this, "woodStarts", []);
    y(this, "needles");
    y(this, "leaves");
    y(this, "foot", new M);
    y(this, "crown", new M);
    y(this, "reach", 0);
    y(this, "rng");
    y(this, "noise");
    this.params = {
      ...Cs,
      ...t
    };
    const e = vt(this.params.seed);
    this.rng = new ft(e), this.noise = new Xe(e ^ 1540483477), this.growSkeleton(), this.wood = this.buildWood();
    const {
      needles: s,
      leaves: n
    } = this.buildFoliage();
    this.needles = s, this.leaves = n
  }
  growSkeleton() {
    const t = this.params,
      e = this.rng.fork("trunk"),
      s = e.range(0, Math.PI * 2),
      n = new M(Math.cos(s), 0, Math.sin(s)),
      o = new M().crossVectors(yt, n),
      a = new Kt(e, 8),
      i = new Kt(e, 8),
      l = e.range(-.3, .3),
      r = 34,
      h = [new M],
      m = new M,
      u = new M;
    for (let z = 1; z <= r; z++) {
      const v = z / r,
        T = t.gnarliness,
        P = Math.cos(Math.PI * (v * 2.3 + l)) * t.lean * 2 * (1 - .4 * v),
        k = Math.sin(Math.PI * (v * 1.7 + l)) * t.lean * .6,
        j = ie(.02, .2, v);
      m.copy(yt).addScaledVector(n, (P + a.at(v) * T * .9) * j).addScaledVector(o, (k + i.at(v) * T * .9) * j).normalize(), u.addScaledVector(m, 1), h.push(u.clone())
    }
    const d = h[r].y,
      p = t.height * .84 / d;
    for (const z of h) z.multiplyScalar(p);
    const g = h.map((z, v) => this.trunkRadius(v / r)),
      w = {
        points: h,
        radii: g,
        level: 0,
        dead: !1,
        from: 0
      };
    this.limbs.push(w), this.crown.copy(h[r]), this.growRoots();
    const f = this.rng.fork("limbs"),
      x = t.branches;
    let b = f.range(0, Math.PI * 2);
    const A = Math.floor(f.range(0, Math.min(3, x)));
    for (let z = 0; z < x; z++) {
      const v = .3 + .62 * (z + f.range(.2, .8)) / x;
      b += 2.39996 + f.range(-.4, .4);
      const {
        point: T,
        tangent: P
      } = this.along(w, v), k = new M(Math.cos(b), 0, Math.sin(b));
      k.addScaledVector(P, -k.dot(P)).normalize(), k.y += -.25 + v * .35, k.normalize();
      const j = z === A && f.next() < .85,
        B = j ? t.height * f.range(.12, .2) : t.height * (.78 - .5 * v) * f.range(.8, 1.15),
        C = this.trunkRadius(v) * (j ? .42 : .55);
      this.growLimb(T, k, B, C, 1, j, f.fork(`l${z}`), this.lengthTo(w, v))
    }
    const S = this.rng.fork("apex");
    for (let z = 0; z < 4; z++) {
      const v = S.range(.86, .97),
        {
          point: T
        } = this.along(w, v),
        P = z / 4 * Math.PI * 2 + S.range(-.5, .5),
        k = new M(Math.cos(P), .25, Math.sin(P)).normalize();
      this.growLimb(T, k, t.height * S.range(.12, .2), this.trunkRadius(v) * .5, t.depth, !1, S.fork(`a${z}`), this.lengthTo(w, v), lo)
    }
    const I = this.addPad(this.crown.clone(), t.height * .2, S, this.lengthTo(w, 1));
    this.endIn(w, I)
  }
  trunkRadius(t) {
    const e = this.params,
      s = Math.pow(1 - t, e.tapering * .85) * .72 + .16,
      n = 1 + .75 * Math.exp(-t * 13),
      o = 1 + e.gnarliness * .12 * this.noise.at(t * 7, 3.1, .7);
    return e.trunkThickness * s * n * o
  }
  lengthTo(t, e) {
    const s = t.points,
      n = Math.min(1, Math.max(0, e)) * (s.length - 1);
    let o = t.from;
    for (let i = 0; i < Math.floor(n); i++) o += s[i].distanceTo(s[i + 1]);
    const a = Math.min(Math.floor(n), s.length - 2);
    return o + s[a].distanceTo(s[a + 1]) * (n - Math.floor(n))
  }
  along(t, e) {
    const s = t.points,
      n = Math.min(.9999, Math.max(0, e)) * (s.length - 1),
      o = Math.floor(n),
      a = n - o,
      i = s[o].clone().lerp(s[o + 1], a),
      l = s[o + 1].clone().sub(s[o]).normalize(),
      r = t.radii[o] + (t.radii[o + 1] - t.radii[o]) * a;
    return {
      point: i,
      tangent: l,
      radius: r
    }
  }
  growRoots() {
    const t = this.params,
      e = this.rng.fork("roots"),
      s = e.int(4, 6),
      n = e.range(0, Math.PI * 2);
    for (let o = 0; o < s; o++) {
      const a = n + o / s * Math.PI * 2 + e.range(-.35, .35),
        i = new M(Math.cos(a), 0, Math.sin(a)),
        l = i.clone().multiplyScalar(t.trunkThickness * .4).add(new M(0, t.trunkThickness * .5, 0)),
        r = t.trunkThickness * e.range(2.6, 4.4),
        h = 9,
        m = [l],
        u = [t.trunkThickness * e.range(.42, .6)],
        d = i.clone().add(new M(0, -.5, 0)).normalize(),
        p = new Kt(e, 5);
      for (let g = 1; g <= h; g++) {
        const w = g / h;
        d.y = -.12 - w * .45;
        const f = p.at(w) * .5 * t.gnarliness;
        d.applyAxisAngle(yt, f * .25).normalize(), m.push(m[g - 1].clone().addScaledVector(d, r / h)), u.push(u[0] * Math.pow(1 - w, 1.3) * .9 + .006)
      }
      this.limbs.push({
        points: m,
        radii: u,
        level: -1,
        dead: !1,
        from: 0
      })
    }
  }
  growLimb(t, e, s, n, o, a, i, l, r = 1) {
    const h = this.params,
      u = Math.max(4, Math.min(22, Math.round(s / (o === 1 ? .13 : .09)))),
      d = e.clone(),
      p = [t.clone()],
      g = [n],
      w = new Kt(i, 10),
      f = new Kt(i, 10),
      x = new M,
      b = a ? .55 : .18 + (1 - h.tapering) * .3;
    for (let v = 1; v <= u; v++) {
      const T = v / u,
        P = h.gravityBend * (o === 1 ? .16 : .1);
      if (d.y += -P * (1 - T) * 1.1 + P * 1.6 * T * T, x.crossVectors(d, yt), x.lengthSq() < 1e-6 && x.set(1, 0, 0), x.normalize(), d.addScaledVector(x, w.at(T) * h.gnarliness * .32).addScaledVector(yt, f.at(T) * h.gnarliness * .18).normalize(), Math.abs(d.y) > r) {
        const k = Math.hypot(d.x, d.z),
          j = k > 1e-6 ? Math.sqrt(1 - r ** 2) / k : 0;
        d.set(d.x * j, Math.sign(d.y) * r, d.z * j), j === 0 && d.set(x.x, 0, x.z).normalize()
      }
      p.push(p[v - 1].clone().addScaledVector(d, s / u)), g.push(n * (1 - T * (1 - b) * (.6 + h.tapering * .4)))
    }
    if (a) {
      g[u] = n * .15, this.limbs.push({
        points: p,
        radii: g,
        level: o,
        dead: !0,
        from: l
      });
      return
    }
    this.limbs.push({
      points: p,
      radii: g,
      level: o,
      dead: !1,
      from: l
    });
    const A = this.limbs[this.limbs.length - 1],
      S = this.lengthTo(A, 1);
    if (o >= h.depth) {
      this.endIn(A, this.addPad(p[u], s * .55 + .12, i, S));
      return
    }
    const I = o === 1 ? i.int(3, 5) : i.int(2, 3);
    let z = i.next() < .5 ? 1 : -1;
    for (let v = 0; v < I; v++) {
      const T = .3 + .62 * (v + i.range(.2, .8)) / I,
        P = this.along(A, T);
      z = -z;
      const k = P.tangent.clone().applyAxisAngle(yt, z * i.range(.55, 1.15));
      k.y = k.y * .3 + i.range(-.05, .15), k.normalize();
      const j = s * i.range(.42, .6) * (1 - T * .35);
      this.growLimb(P.point, k, j, P.radius * .62, o + 1, !1, i.fork(`c${v}`), this.lengthTo(A, T))
    }
    this.endIn(A, this.addPad(p[u], s * .32 + .12, i, S))
  }
  endIn(t, e) {
    const s = t.points,
      n = s.length - 1,
      o = s[n],
      a = o.clone().sub(s[n - 1]).normalize(),
      i = new M(a.x, Math.max(0, a.y), a.z);
    i.lengthSq() < 1e-6 && i.copy(yt), i.normalize();
    const l = e.centre.clone().addScaledVector(i, e.radius * .15),
      r = o.clone().addScaledVector(a, e.radius * .15),
      h = u => o.clone().multiplyScalar((1 - u) * (1 - u)).addScaledVector(r, 2 * (1 - u) * u).addScaledVector(l, u * u),
      m = t.radii[n];
    t.pad = e, t.tail = {
      points: [h(.5), h(1)],
      radii: [m * .85, m * .6]
    }
  }
  addPad(t, e, s, n) {
    this.reach = Math.max(this.reach, n);
    const o = this.params,
      a = Math.min(e, .62) * o.padSize * s.range(.85, 1.15),
      i = s.next() < o.autumn,
      l = t.clone().add(new M(0, a * .22, 0)),
      r = {
        centre: l,
        radius: a,
        height: a * s.range(.42, .55),
        turned: i,
        growth: n
      };
    this.pads.push(r);
    const h = this.pads.length - 1,
      m = a > .25 ? s.int(2, 4) : 1;
    for (let w = 0; w < m; w++) {
      const f = s.range(0, Math.PI * 2),
        x = s.range(.35, .75) * a,
        b = a * s.range(.4, .65);
      this.pads.push({
        centre: l.clone().add(new M(Math.cos(f) * x, s.range(-.1, .35) * a, Math.sin(f) * x)),
        radius: b,
        height: b * s.range(.55, .75),
        turned: i,
        growth: n + s.range(.05, .25)
      })
    }
    const u = this.pads.slice(h);
    let d = 0,
      p = 0;
    for (const w of u) {
      const f = w.centre.x - l.x,
        x = w.centre.z - l.z;
      d = Math.max(d, Math.sqrt(f * f + x * x) + w.radius), p = Math.max(p, Math.abs(w.centre.y - l.y) + w.height)
    }
    const g = {
      centre: l.clone(),
      radius: d,
      height: p
    };
    for (const w of u) w.mass = g;
    return r
  }
  buildWood() {
    const t = this.params,
      e = new Rs,
      s = this.noise,
      n = this.rng.fork("shari").range(0, 1);
    return this.woodStarts = [], this.limbs.forEach((o, a) => {
      this.woodStarts[a] = e.vertexCount;
      const i = o.level === 0,
        l = o.level === -1,
        r = i ? 5 : 3,
        h = i ? 7 : l ? 4 : 5,
        m = h * (i ? 6 : l || o.level === 1 ? 4 : o.level === 2 ? 2 : 1),
        u = i ? .15 + t.gnarliness * .18 : l ? .08 : o.dead ? .12 : .05,
        d = i ? t.branchTwist : t.branchTwist * .3,
        p = a * 7.31,
        g = o.points.length;
      e.add({
        points: o.points,
        radii: o.radii,
        tail: o.tail,
        from: o.from,
        sides: m,
        perSpan: r,
        twist: d,
        vAround: h,
        sink: i ? t.trunkThickness : void 0,
        shape: (w, f, x) => {
          const b = (f + d * x) * h,
            A = Math.pow(Math.abs(Math.sin(Math.PI * b)), .45) - .62,
            S = s.fbm(Math.cos(f * 6.283) * .9 + p, x * g * .35, Math.sin(f * 6.283) * .9, 3) * (i ? .5 : .22),
            I = i || o.level === 1 ? Math.pow(Math.max(0, s.at(Math.cos(f * 6.283) * 1.6 + p * 2, x * g * .22 + 4.1, Math.sin(f * 6.283) * 1.6) - .25), 2) * (i ? 1.3 : .8) : 0,
            z = o.level > 0 ? 1 + .3 * Math.exp(-x * 14) : 1;
          return w * z * (1 + A * u + S * t.gnarliness + I)
        },
        extra: (w, f, x) => {
          let b = o.dead ? 1 : 0;
          if (i) {
            const A = Math.cos(Math.PI * 2 * (w + d * f * .9 - n));
            b = ie(.72, .9, A) * ie(.06, .18, f) * (1 - ie(.6, .78, f))
          }
          x[0] = b, x[1] = i ? 0 : l ? .1 : o.level / 4, x[2] = (w + d * f) * h
        }
      })
    }), e.build()
  }
  buildFoliage() {
    const t = this.rng.fork("foliage"),
      e = [
        [],
        [],
        [],
        [],
        [],
        [],
        []
      ],
      s = [
        [],
        [],
        [],
        [],
        [],
        [],
        []
      ],
      n = new Lt,
      o = new M,
      a = new M,
      i = new M,
      l = new Lt;
    for (const h of this.pads) {
      const m = h.radius * h.radius,
        u = Math.round(260 * m) + 10;
      for (let d = 0; d < u; d++) {
        const p = t.range(0, Math.PI * 2),
          g = Math.pow(t.next(), .6) * 1.15 - .25,
          w = Math.pow(t.next(), .35),
          f = Math.sqrt(Math.max(0, 1 - g * g));
        a.set(Math.cos(p) * f, g, Math.sin(p) * f), o.set(a.x * h.radius, a.y * h.height, a.z * h.radius).multiplyScalar(w).add(h.centre);
        const x = new M(a.x / h.radius, a.y / h.height + .6 / h.height, a.z / h.radius).normalize();
        i.copy(x).lerp(yt, .45).normalize(), n.setFromUnitVectors(yt, i), l.setFromAxisAngle(yt, t.range(0, Math.PI * 2)), n.multiply(l);
        const b = h.turned && t.next() < .3,
          A = b ? s : e,
          S = b ? t.range(.12, .17) * (.7 + h.radius * .6) : t.range(.16, .26) * (.75 + h.radius * .5);
        A[0].push(o.x, o.y, o.z), A[1].push(n.x, n.y, n.z, n.w), A[2].push(S), A[3].push(x.x, x.y, x.z), A[4].push(1 - w, t.next()), A[5].push(h.growth + w * .25 * h.radius);
        const I = h.mass;
        I ? A[6].push(I.centre.x, I.centre.y, I.centre.z, I.radius, I.height) : A[6].push(0, 0, 0, 0, 0)
      }
    }
    const r = h => ({
      count: h[2].length,
      position: new Float32Array(h[0]),
      rotation: new Float32Array(h[1]),
      scale: new Float32Array(h[2]),
      padNormal: new Float32Array(h[3]),
      shade: new Float32Array(h[4]),
      growth: new Float32Array(h[5]),
      mass: new Float32Array(h[6])
    });
    for (const h of this.limbs) this.reach = Math.max(this.reach, this.lengthTo(h, 1));
    return {
      needles: r(e),
      leaves: r(s)
    }
  }
  dispose() {
    this.wood.dispose()
  }
}

function ie(c, t, e) {
  const s = Math.min(1, Math.max(0, (e - c) / (t - c)));
  return s * s * (3 - 2 * s)
}

function ns(c, t, e, s) {
  const n = new hn(c, t, e, s);
  return n.format = ln, n.type = Ts, n.minFilter = Ce, n.magFilter = Ce, n.generateMipmaps = !1, n.needsUpdate = !0, n
}

function os(c) {
  return c.mergeable = !1, c
}
const Jt = 4;
class Ae {
  constructor(t) {
    y(this, "heaps", []);
    y(this, "texture");
    y(this, "min", R(new M));
    y(this, "size", R(new M(1, 1, 1)));
    y(this, "node", null);
    y(this, "morph", R(1));
    y(this, "previous", null);
    y(this, "previousNode", null);
    y(this, "previousMin", R(new M));
    y(this, "previousSize", R(new M(1, 1, 1)));
    t && this.build(t)
  }
  static bake(t) {
    const e = new Ae(t),
      n = e.texture.image;
    return {
      heaps: e.heaps.map(o => ({
        centre: [o.centre.x, o.centre.y, o.centre.z],
        radius: o.radius
      })),
      min: e.min.value.toArray(),
      size: e.size.value.toArray(),
      dims: [n.width, n.height, n.depth],
      data: n.data
    }
  }
  apply(t) {
    this.keepPrevious(), this.heaps = t.heaps.map(e => ({
      centre: new M(...e.centre),
      radius: e.radius
    })), this.min.value.fromArray(t.min), this.size.value.fromArray(t.size), this.texture = ns(t.data, ...t.dims), this.bind()
  }
  keepPrevious() {
    var e;
    const t = this.texture;
    t && ((e = this.previous) == null || e.dispose(), this.previous = t, this.previousMin.value.copy(this.min.value), this.previousSize.value.copy(this.size.value))
  }
  bind() {
    this.node ? this.node.value = this.texture : this.node = os($e(this.texture));
    const t = this.previous ?? this.texture;
    this.previous || (this.previousMin.value.copy(this.min.value), this.previousSize.value.copy(this.size.value)), this.previousNode ? this.previousNode.value = t : this.previousNode = os($e(t))
  }
  build(t) {
    this.keepPrevious(), this.heaps = [];
    const e = new ft(vt(t.seed + "/cloud"));
    this.grow(t, e);
    const [s, n, o] = t.resolution ?? [112, 72, 112], a = new M(1 / 0, 1 / 0, 1 / 0), i = new M(-1 / 0, -1 / 0, -1 / 0);
    for (const l of this.heaps) a.min(l.centre.clone().subScalar(l.radius + 1.5)), i.max(l.centre.clone().addScalar(l.radius + 1.5));
    a.y = Math.max(a.y, t.base - 1.5), this.min.value.copy(a), this.size.value.subVectors(i, a), this.texture = this.bake(s, n, o, t.base), this.bind()
  }
  extent() {
    const t = this.min.value.clone().min(this.previousMin.value),
      e = this.min.value.clone().add(this.size.value).max(this.previousMin.value.clone().add(this.previousSize.value));
    return {
      lo: t,
      hi: e
    }
  }
  grow(t, e) {
    const s = (r, h) => !(t.clear ?? []).some(m => r.distanceTo(m.centre) < m.radius + h * .7),
      n = (r, h) => Math.hypot(r - t.centre.x, h - t.centre.z) > (t.highFrom ?? 1 / 0) ? t.highCeiling ?? t.ceiling : t.ceiling,
      o = (r, h) => r.y + h * .8 <= n(r.x, r.z) && s(r, h);
    for (let r = 0; r < 7; r++) {
      const h = r / 7 * Math.PI * 2 + e.range(-.3, .3),
        m = r === 0 ? 0 : e.range(.45, .85) * t.spread,
        u = e.range(.28, .36) * t.spread;
      this.heaps.push({
        centre: new M(t.centre.x + Math.cos(h) * m, t.base + u * e.range(.35, .6), t.centre.z + Math.sin(h) * m),
        radius: u
      })
    }
    const i = t.towerCount ?? e.int(5, 7);
    for (let r = 0; r < i; r++) {
      const h = e.range(0, Math.PI * 2),
        m = e.range(t.towersFrom ?? .25 * t.spread, t.towersTo ?? .8 * t.spread);
      let u = e.range(.22, .3) * t.spread;
      const d = new M(t.centre.x + Math.cos(h) * m, t.base + u, t.centre.z + Math.sin(h) * m),
        p = t.base + (n(d.x, d.z) - t.base) * e.range(.55, 1);
      for (let g = 0; d.y + u < p && u > .4 && g < 24; g++) s(d, u) && this.heaps.push({
        centre: d.clone(),
        radius: u
      }), d.y += u * .75, d.x += e.range(-.25, .25) * u, d.z += e.range(-.25, .25) * u, u *= e.range(.78, .9)
    }
    if (t.shoulder) {
      const r = t.shoulder,
        [h, m] = r.towards,
        u = -m,
        d = h;
      let p = r.radius,
        g = t.base + p * .8;
      for (let w = 0; g < r.top && w < 30; w++) {
        const f = (g - t.base) / Math.max(r.top - t.base, .001),
          x = r.from + (r.to - r.from) * f,
          b = e.range(-.5, .5) * p;
        if (this.heaps.push({
            centre: new M(t.centre.x + h * x + u * b, g, t.centre.z + m * x + d * b),
            radius: p
          }), f < .45)
          for (const A of [-1, 1]) {
            const S = p * e.range(.7, .95);
            this.heaps.push({
              centre: new M(t.centre.x + h * x * 1.05 + u * A * p * 1.1, g - p * .2, t.centre.z + m * x * 1.05 + d * A * p * 1.1),
              radius: S
            })
          }
        g += p * .55, p = Math.max(p * e.range(.86, .93), .9)
      }
    }
    for (const r of t.towers ?? []) this.heaps.push(r);
    let l = [...this.heaps];
    for (let r = 0; r < 2; r++) {
      const h = [];
      for (const m of l) {
        const u = r === 0 ? 6 : 4;
        for (let d = 0; d < u; d++) {
          const p = e.range(.15, .95),
            g = e.range(0, Math.PI * 2),
            w = Math.sqrt(1 - p * p),
            f = new M(Math.cos(g) * w, p, Math.sin(g) * w),
            x = m.radius * e.range(.4, .55),
            b = m.centre.clone().addScaledVector(f, m.radius * e.range(.82, .95));
          o(b, x) && h.push({
            centre: b,
            radius: x
          })
        }
      }
      this.heaps.push(...h), l = h
    }
  }
  bake(t, e, s, n) {
    const o = new Float32Array(t * e * s).fill(Jt),
      a = this.min.value,
      i = this.size.value,
      l = new M(i.x / (t - 1), i.y / (e - 1), i.z / (s - 1)),
      r = .5;
    for (const m of this.heaps) {
      const u = m.radius + 1.6,
        d = Math.max(0, Math.floor((m.centre.x - u - a.x) / l.x)),
        p = Math.min(t - 1, Math.ceil((m.centre.x + u - a.x) / l.x)),
        g = Math.max(0, Math.floor((m.centre.y - u - a.y) / l.y)),
        w = Math.min(e - 1, Math.ceil((m.centre.y + u - a.y) / l.y)),
        f = Math.max(0, Math.floor((m.centre.z - u - a.z) / l.z)),
        x = Math.min(s - 1, Math.ceil((m.centre.z + u - a.z) / l.z));
      for (let b = f; b <= x; b++) {
        const A = a.z + b * l.z - m.centre.z;
        for (let S = g; S <= w; S++) {
          const I = a.y + S * l.y - m.centre.y;
          for (let z = d; z <= p; z++) {
            const v = a.x + z * l.x - m.centre.x,
              T = Math.sqrt(v * v + I * I + A * A) - m.radius,
              P = z + t * (S + e * b),
              k = o[P],
              j = Math.min(1, Math.max(0, .5 + .5 * (k - T) / r));
            o[P] = k + (T - k) * j - r * j * (1 - j)
          }
        }
      }
    }
    const h = new Uint8Array(t * e * s);
    for (let m = 0; m < s; m++)
      for (let u = 0; u < e; u++) {
        const d = n - (a.y + u * l.y);
        for (let p = 0; p < t; p++) {
          const g = p + t * (u + e * m),
            w = Math.max(o[g], d);
          h[g] = Math.round(Math.min(1, Math.max(0, (w + Jt) / (2 * Jt))) * 255)
        }
      }
    return ns(h, t, e, s)
  }
  clearance(t) {
    let e = 1 / 0;
    for (const s of this.heaps) e = Math.min(e, t.distanceTo(s.centre) - s.radius);
    return e
  }
  distanceAt(t) {
    const e = (o, a, i) => o.sample(ut(t.sub(a).div(i), 0, 1)).level(F(0)).r.mul(2 * Jt).sub(Jt),
      s = e(this.node, this.min, this.size),
      n = e(this.previousNode, this.previousMin, this.previousSize);
    return N(n, s, this.morph)
  }
  dispose() {
    var t;
    (t = this.previous) == null || t.dispose(), this.texture.dispose()
  }
}
const mo = new M(0, 1, 0),
  Pe = .011,
  as = .03;
class po {
  constructor(t, e, s) {
    y(this, "stems");
    y(this, "leaves");
    y(this, "bvh");
    y(this, "ray", new Is);
    y(this, "rows");
    y(this, "far", 0);
    y(this, "scale");
    y(this, "rng");
    y(this, "options");
    this.rng = e, this.options = s, this.bvh = new so(t, {
      indirect: !0
    }), this.rows = fo(t);
    const n = t.getAttribute("position"),
      o = new M;
    for (let i = 0; i < n.count; i++) this.centre(n.getY(i), o), this.far = Math.max(this.far, Math.hypot(n.getX(i) - o.x, n.getZ(i) - o.z));
    this.scale = s.radius / 2.1;
    const a = this.grow();
    this.stems = this.tubes(a), this.leaves = this.leaf(a)
  }
  centre(t, e) {
    const {
      y0: s,
      dy: n,
      cx: o,
      cz: a
    } = this.rows, i = Math.min(o.length - 1, Math.max(0, (t - s) / n - .5)), l = Math.floor(i), r = Math.min(o.length - 1, l + 1), h = i - l;
    return e.set(o[l] + (o[r] - o[l]) * h, t, a[l] + (a[r] - a[l]) * h)
  }
  side(t, e) {
    const s = this.centre(t, new M),
      n = new M(Math.cos(e), 0, Math.sin(e));
    return this.ray.origin.copy(s).addScaledVector(n, this.far + .6), this.ray.direction.copy(n).negate(), this.hit()
  }
  rimTop(t) {
    for (let e = .3; e > -1; e -= .01)
      if (this.side(e, t)) return e;
    return null
  }
  under(t, e) {
    return this.ray.origin.set(t, 2, e), this.ray.direction.set(0, -1, 0), this.hit()
  }
  hit() {
    const t = this.bvh.raycastFirst(this.ray, qe);
    if (!t || !t.face) return null;
    const e = t.face.normal.clone();
    return e.dot(this.ray.direction) > 0 && e.negate(), {
      point: t.point.clone(),
      normal: e
    }
  }
  grow() {
    const {
      rng: t
    } = this, e = [], s = Math.max(0, Math.round(this.options.strands));
    if (!s) return e;
    const n = Math.max(1, Math.round(s / 3.2)),
      o = t.range(0, Math.PI * 2);
    let a = 0;
    for (let i = 0; i < n && a < s; i++) {
      const l = o + (i + t.range(.15, .85)) / n * Math.PI * 2,
        r = n - i,
        h = Math.max(1, Math.min(s - a, Math.round((s - a) / r + t.range(-1, 1))));
      for (let m = 0; m < h; m++, a++) {
        const u = l + t.range(-.13, .13),
          d = this.strand({
            bearing: u,
            crack: t.next() < .25 ? t.range(.06, .5) : null,
            length: (.6 + 2.1 * Math.pow(t.next(), .7)) * this.scale,
            letGo: t.range(.2, .62),
            drift: t.range(-.1, .1),
            radius: .0066 * t.range(.85, 1.15),
            phase: t.next()
          });
        if (!d) continue;
        e.push(d);
        const p = t.next() < .25 ? 0 : t.int(1, 2);
        for (let g = 0; g < p; g++) {
          const w = this.clingingPoint(d, t.range(.15, .75));
          if (!w) continue;
          const f = this.strand({
            bearing: w.bearing,
            from: w.point,
            length: t.range(.18, .6) * this.scale,
            letGo: t.range(.3, .75),
            drift: (t.next() < .5 ? -1 : 1) * t.range(.25, .5),
            radius: d.radius * t.range(.55, .7),
            phase: t.next()
          });
          f && e.push(f)
        }
      }
    }
    return e
  }
  clingingPoint(t, e) {
    let s = 0;
    for (; s + 1 < t.points.length && t.hang[s + 1] === 0;) s++;
    if (s < 4) return null;
    const n = Math.max(2, Math.min(s - 1, Math.round(s * e))),
      o = t.points[n],
      a = this.centre(o.y, new M);
    return t.out[n].y > .6 ? null : {
      point: o.clone(),
      bearing: Math.atan2(o.z - a.z, o.x - a.x)
    }
  }
  strand(t) {
    const {
      rng: e
    } = this, s = {
      points: [],
      out: [],
      hang: [],
      arc: [],
      phase: t.phase,
      radius: t.radius
    };
    let n = 0,
      o = 0,
      a = -1;
    const i = new M,
      l = new M,
      r = new M,
      h = (b = !1) => {
        !b && s.points.length && o < as || (s.points.push(i.clone()), s.out.push(l.clone()), s.hang.push(a < 0 ? 0 : n - a), s.arc.push(n), o = 0)
      },
      m = () => {
        const b = i.distanceTo(r);
        n += b, o += b, r.copy(i)
      },
      u = [0, 1, 2].map(() => ({
        f: e.range(3, 9),
        a: e.range(.04, .12),
        o: e.range(0, Math.PI * 2)
      })),
      d = b => u.reduce((A, S) => A + Math.sin(b * S.f + S.o) * S.a, 0);
    let p = t.bearing,
      g;
    if (t.from) {
      i.copy(t.from);
      const b = this.centre(i.y, new M);
      l.set(i.x - b.x, 0, i.z - b.z).normalize(), g = i.y
    } else if (t.crack != null) {
      const b = this.rimTop(p);
      if (b == null) return null;
      g = b - t.crack;
      const A = this.side(g, p);
      if (!A) return null;
      i.copy(A.point).addScaledVector(A.normal, -.012), l.copy(A.normal)
    } else {
      let A = this.options.rim(p) * e.range(.8, .9);
      const S = new M(Math.cos(p), 0, Math.sin(p)),
        I = this.under(S.x * A, S.z * A);
      if (!I) return null;
      i.copy(I.point).addScaledVector(I.normal, -.012), l.copy(I.normal), r.copy(i), h(!0);
      for (let z = 0; z < 200 && n < t.length; z++) {
        A += .012;
        const v = this.under(S.x * A, S.z * A);
        if (!v || v.normal.y < .45) break;
        i.copy(v.point).addScaledVector(v.normal, Pe), l.copy(v.normal), m(), h()
      }
      g = i.y
    }
    s.points.length || (r.copy(i), h(!0));
    const w = l.clone();
    let f = 0,
      x = !1;
    for (let b = 0; b < 1500 && n < t.length; b++) {
      g -= .008, p += (t.drift + d(n) * .6) * .008;
      const A = this.side(g, p);
      if (!A) {
        x = !0;
        break
      }
      if (w.lerp(A.normal, .25).normalize(), f > .12 && w.y < -t.letGo) {
        x = !0;
        break
      }
      i.copy(A.point).addScaledVector(A.normal, Pe), l.copy(w);
      const S = n;
      m(), f += n - S, h()
    }
    if (x && n < t.length) {
      h(!0), a = n;
      const b = s.points.length > 1 ? s.points[s.points.length - 2] : i,
        A = i.clone().sub(b).normalize();
      A.lengthSq() < .5 && A.set(0, -1, 0);
      const S = new M,
        I = new M,
        z = e.range(.05, .1),
        v = e.range(0, Math.PI * 2);
      for (let T = 0; T < 800 && n < t.length; T++) {
        const P = n - a,
          k = 1 - Math.exp(-P / z),
          j = A.clone().multiplyScalar(1 - k).add(new M(0, -k, 0));
        j.x += (Math.sin(P * 7 + v) * .09 + Math.sin(P * 2.3 + v * 2) * .07) * k, j.z += (Math.cos(P * 5 + v) * .09 + Math.cos(P * 1.9 + v * 3) * .07) * k, i.addScaledVector(j.normalize(), .008), this.centre(i.y, S), I.set(i.x - S.x, 0, i.z - S.z);
        const B = I.length();
        I.divideScalar(Math.max(B, 1e-6));
        const C = this.side(i.y, Math.atan2(I.z, I.x));
        if (l.copy(I), C) {
          const O = Math.hypot(C.point.x - S.x, C.point.z - S.z) + Pe;
          B < O && i.set(S.x, i.y, S.z).addScaledVector(I, O)
        }
        m(), h()
      }
    }
    return o > as * .3 && h(!0), s.points.length >= 3 ? s : null
  }
  tubes(t) {
    const e = new Rs;
    for (const s of t) {
      const n = s.arc[s.arc.length - 1] || 1,
        o = s.arc.map(a => s.radius * (1 - .55 * (a / n)));
      e.add({
        points: s.points,
        radii: o,
        sides: 5,
        perSpan: 2,
        vScale: 3,
        extra: (a, i, l) => {
          l[0] = is(s, i * n), l[1] = s.phase, l[2] = i
        }
      })
    }
    return e.build()
  }
  leaf(t) {
    const {
      rng: e
    } = this, s = [
      [],
      [],
      [],
      [],
      [],
      []
    ], n = new Lt, o = new We, a = new M, i = new M, l = new M, r = new M, h = new M, m = new M, u = new M;
    for (const p of t) {
      const g = p.arc[p.arc.length - 1];
      let w = e.next() < .5 ? -1 : 1,
        f = e.range(.01, .03);
      for (let x = 0; x < 400 && f < g - .012; x++) {
        const b = f / g,
          A = is(p, f),
          S = A > 0,
          I = _s(p, f),
          z = (f - p.arc[I]) / Math.max(1e-6, p.arc[I + 1] - p.arc[I]);
        a.lerpVectors(p.points[I], p.points[I + 1], z), i.lerpVectors(p.out[I], p.out[I + 1], z).normalize(), l.subVectors(p.points[I + 1], p.points[I]).normalize(), r.crossVectors(i, l).normalize();
        const v = (S ? .05 : .04) * e.range(.85, 1.2);
        if (f += v, e.next() < .08) continue;
        const T = e.next() < (S ? .3 : .15),
          P = go(.55, 1, b),
          k = p.radius * (1 - .55 * b);
        for (const j of T ? [w, -w] : [w]) {
          h.copy(i).addScaledVector(mo, .45).addScaledVector(r, j * .25).add(new M(e.range(-.25, .25), e.range(-.2, .2), e.range(-.25, .25))).normalize(), m.set(0, -.75, 0).addScaledVector(r, j * .55).addScaledVector(i, .2).add(new M(e.range(-.2, .2), e.range(-.15, .15), e.range(-.2, .2))), m.addScaledVector(h, -m.dot(h)).normalize(), u.crossVectors(m, h), o.makeBasis(u, m, h), n.setFromRotationMatrix(o);
          const B = (.085 - .045 * P * P) * e.range(.82, 1.15) * (S ? .92 : 1) * this.scale;
          s[0].push(a.x + (r.x * j * .6 + i.x * .4) * k, a.y + (r.y * j * .6 + i.y * .4) * k, a.z + (r.z * j * .6 + i.z * .4) * k), s[1].push(n.x, n.y, n.z, n.w), s[2].push(B);
          const C = h.clone().add(i).normalize();
          s[3].push(C.x, C.y, C.z), s[4].push(S ? .05 : .15, e.next()), s[5].push(A, p.phase, b, 0, 0)
        }
        w = -w
      }
    }
    const d = s[2].length;
    return {
      count: d,
      position: new Float32Array(s[0]),
      rotation: new Float32Array(s[1]),
      scale: new Float32Array(s[2]),
      padNormal: new Float32Array(s[3]),
      shade: new Float32Array(s[4]),
      growth: new Float32Array(d),
      mass: new Float32Array(s[5])
    }
  }
}

function go(c, t, e) {
  const s = Math.min(1, Math.max(0, (e - c) / (t - c)));
  return s * s * (3 - 2 * s)
}

function is(c, t) {
  const e = _s(c, t),
    s = Math.min(1, Math.max(0, (t - c.arc[e]) / Math.max(1e-6, c.arc[e + 1] - c.arc[e])));
  return c.hang[e] + (c.hang[e + 1] - c.hang[e]) * s
}

function _s(c, t) {
  let e = 0,
    s = c.arc.length - 2;
  for (; e < s;) {
    const n = e + s + 1 >> 1;
    c.arc[n] <= t ? e = n : s = n - 1
  }
  return Math.max(0, Math.min(c.arc.length - 2, e))
}

function fo(c) {
  const t = c.getAttribute("position");
  let e = 1 / 0,
    s = -1 / 0;
  for (let u = 0; u < t.count; u++) e = Math.min(e, t.getY(u)), s = Math.max(s, t.getY(u));
  const n = 160,
    o = e - .01,
    a = (s + .01 - o) / n,
    i = new Float64Array(n),
    l = new Float64Array(n),
    r = new Float64Array(n);
  for (let u = 0; u < t.count; u++) {
    const d = Math.min(n - 1, Math.floor((t.getY(u) - o) / a));
    i[d] += t.getX(u), l[d] += t.getZ(u), r[d]++
  }
  const h = new Float32Array(n),
    m = new Float32Array(n);
  for (let u = 0; u < n; u++) {
    let d = 0,
      p = 0,
      g = 0;
    for (let w = -4; w <= 4; w++) {
      const f = u + w;
      f < 0 || f >= n || !r[f] || (d += i[f], p += l[f], g += r[f])
    }
    h[u] = g ? d / g : 0, m[u] = g ? p / g : 0
  }
  return {
    y0: o,
    dy: a,
    cx: h,
    cz: m
  }
}
const me = {
    seed: "kaze",
    radius: 2.1,
    depth: 1.15,
    roughness: .7,
    vines: 26,
    grass: 9e3,
    clear: .4
  },
  Qt = new M(0, 1, 0);
class wo {
  constructor(t = {}) {
    y(this, "params");
    y(this, "geometry");
    y(this, "vines");
    y(this, "vineLeaves");
    y(this, "grass");
    y(this, "moss");
    y(this, "bottom");
    y(this, "noise");
    y(this, "rng");
    y(this, "salt");
    y(this, "outline", []);
    y(this, "bend", new M);
    y(this, "topHeight");
    this.params = {
      ...me,
      ...t
    };
    const e = vt(this.params.seed + "/rock");
    this.rng = new ft(e), this.noise = new Xe(e ^ 668265261), this.salt = e & 65535;
    const s = this.rng.fork("shape");
    for (let r = 0; r < 9; r++) this.outline.push(s.range(-1, 1));
    const n = s.range(0, Math.PI * 2);
    this.bend.set(Math.cos(n), 0, Math.sin(n)).multiplyScalar(this.params.radius * s.range(.15, .4)), this.topHeight = this.params.radius * .16, this.geometry = this.buildRock();
    let o = 0;
    const a = this.geometry.getAttribute("position");
    for (let r = 0; r < a.count; r++) o = Math.min(o, a.getY(r));
    this.bottom = o, this.grass = this.scatterGrass(), this.moss = this.scatterMoss();
    const {
      vines: i,
      leaves: l
    } = this.buildVines();
    this.vines = i, this.vineLeaves = l
  }
  reach(t) {
    const e = this.outline;
    let s = 1;
    for (let n = 0; n < 3; n++) s += .09 * e[n * 3] * Math.cos((n + 1) * t + e[n * 3 + 1] * 3) * (1 / (n + 1));
    return s * this.params.radius
  }
  shapeAt(t, e) {
    const s = this.params,
      n = this.reach(Math.atan2(t.z, t.x)),
      o = Math.sqrt(Math.max(0, 1 - t.y * t.y)),
      a = this.noise;
    let i, l;
    const r = .1 * n,
      h = this.topHeight * .95 - r;
    if (t.y >= 0) {
      l = Math.pow(o, .4);
      const b = Mt(.88, 1, l);
      i = this.topHeight * (1 - .05 * l * l) - r * b * b
    } else {
      const b = -t.y;
      l = (1 - .1 * Math.min(b, .3)) * Math.pow(1 - Mt(.22, 1, b), .75), i = h - s.depth * n * b
    }
    if (e.set(t.x / Math.max(o, 1e-4) * l * n, i, t.z / Math.max(o, 1e-4) * l * n), t.y < 0) {
      const b = -t.y;
      e.addScaledVector(this.bend, b * b)
    }
    const m = t.y > 0 ? 1 - Mt(0, .2, t.y) : 1,
      u = .75 / s.radius,
      d = a.fbm(e.x * u, e.y * u, e.z * u, 3),
      p = a.ridged(e.x * u * 2.4, e.y * u * 3.1, e.z * u * 2.4, 4),
      g = yo(e.y * 2.6 + a.at(e.x * .6, 5.3, e.z * .6) * 1.4) - .5,
      w = s.radius * m * s.roughness * (.22 * d + (t.y < 0 ? .22 : .14) * (p - .5) + .06 * g),
      f = new M(e.x, e.y * .35, e.z).normalize();
    e.addScaledVector(f, w);
    const x = m * s.roughness;
    return x > .01 && (this.facet(e, f, 1.3, 1 * x), this.facet(e, f, .5, .8 * x)), t.y > 0 && (e.y += (1 - m) * .05 * a.fbm(e.x * 1.3, .5, e.z * 1.3, 3)), e.y -= this.topHeight, {
      crevice: .5 - p * .5 - d * .4,
      top: 1 - m
    }
  }
  facet(t, e, s, n) {
    const o = Math.floor(t.x / s),
      a = Math.floor(t.y / s),
      i = Math.floor(t.z / s);
    let l = 1 / 0,
      r = 0,
      h = 0,
      m = 0,
      u = 0;
    for (let b = -1; b <= 1; b++)
      for (let A = -1; A <= 1; A++)
        for (let S = -1; S <= 1; S++) {
          const I = bo(o + S, a + A, i + b, this.salt),
            z = (o + S + I[0]) * s,
            v = (a + A + I[1]) * s,
            T = (i + b + I[2]) * s,
            P = (t.x - z) ** 2 + (t.y - v) ** 2 + (t.z - T) ** 2;
          P < l && (l = P, r = z, h = v, m = T, u = I[3])
        }
    const d = .8,
      p = e.x + (Ve(u * 13.1) - .5) * d,
      g = e.y + (Ve(u * 7.7) - .5) * d,
      w = e.z + (Ve(u * 3.3) - .5) * d,
      f = Math.hypot(p, g, w),
      x = ((t.x - r) * p + (t.y - h) * g + (t.z - m) * w) / f;
    x > 0 && t.addScaledVector(new M(p, g, w), -x * n / f)
  }
  buildRock() {
    const t = new un(1, 110);
    t.deleteAttribute("uv"), t.deleteAttribute("normal");
    const e = eo(t);
    t.dispose();
    const s = e.getAttribute("position"),
      n = new M,
      o = new M,
      a = new Float32Array(s.count * 3);
    for (let r = 0; r < s.count; r++) {
      n.fromBufferAttribute(s, r).normalize();
      const {
        crevice: h,
        top: m
      } = this.shapeAt(n, o);
      s.setXYZ(r, o.x, o.y, o.z), a[r * 3] = 0, a[r * 3 + 1] = h, a[r * 3 + 2] = m
    }
    e.computeVertexNormals();
    const i = e.getAttribute("normal"),
      l = this.noise;
    for (let r = 0; r < s.count; r++) {
      const h = s.getX(r),
        m = s.getY(r),
        u = s.getZ(r),
        d = i.getY(r),
        p = l.fbm(h * 1.7, m * 1.7 + 9, u * 1.7, 3),
        g = l.fbm(h * 2.2, m * .5, u * 2.2, 2),
        w = a[r * 3 + 2],
        f = Math.max(Mt(.15, .7, d + p * .6) * Mt(-1.1, -.1, m), Mt(.05, .3, g) * Mt(-1.6, -.2, m) * Mt(-.6, .2, d), w);
      a[r * 3] = Math.min(1, f)
    }
    return e.setAttribute("extra", new X(a, 3)), e.computeBoundingSphere(), e
  }
  scatterGrass() {
    const t = this.rng.fork("grass"),
      e = this.geometry,
      s = e.getAttribute("position"),
      n = e.getAttribute("normal"),
      o = e.getIndex(),
      a = [],
      i = [];
    let l = 0;
    const r = new M,
      h = new M,
      m = new M;
    for (let f = 0; f < o.count; f += 3) {
      const x = o.getX(f),
        b = o.getX(f + 1),
        A = o.getX(f + 2),
        S = (n.getY(x) + n.getY(b) + n.getY(A)) / 3;
      if (r.fromBufferAttribute(s, x), S < .72 || r.y < -.3) continue;
      h.fromBufferAttribute(s, b).sub(r), m.fromBufferAttribute(s, A).sub(r);
      const I = h.cross(m).length() * .5;
      a.push(f), l += I, i.push(l)
    }
    const u = [
        [],
        [],
        [],
        [],
        []
      ],
      d = new Lt,
      p = new Lt,
      g = new M,
      w = new M;
    for (let f = 0; f < this.params.grass && a.length; f++) {
      const x = t.next() * l;
      let b = 0,
        A = i.length - 1;
      for (; b < A;) {
        const B = b + A >> 1;
        i[B] < x ? b = B + 1 : A = B
      }
      const S = a[b];
      let I = t.next(),
        z = t.next();
      I + z > 1 && (I = 1 - I, z = 1 - z), r.fromBufferAttribute(s, o.getX(S)), h.fromBufferAttribute(s, o.getX(S + 1)), m.fromBufferAttribute(s, o.getX(S + 2)), g.copy(r).multiplyScalar(1 - I - z).addScaledVector(h, I).addScaledVector(m, z);
      const v = Math.hypot(g.x, g.z);
      if (v < this.params.clear * t.range(.8, 1.3)) continue;
      const T = this.noise.fbm(g.x * 2.1, 3.3, g.z * 2.1, 2);
      if (t.next() > Math.min(1, Math.max(.12, .6 + T * 1.3))) continue;
      const P = Math.atan2(g.z, g.x),
        k = Mt(.8, 1, v / this.reach(P)),
        j = .15 + .5 * k;
      w.set(t.range(-.25, .25) + Math.cos(P) * j, 1, t.range(-.25, .25) + Math.sin(P) * j).normalize(), d.setFromUnitVectors(Qt, w), p.setFromAxisAngle(Qt, t.range(0, Math.PI * 2)), d.multiply(p), u[0].push(g.x, g.y - .008, g.z), u[1].push(d.x, d.y, d.z, d.w), u[2].push(t.range(.06, .12) * (1 + Math.max(0, T) * .9) * (1 + k * t.range(.3, 1.1))), u[3].push(0, 1, 0), u[4].push(t.range(0, .25), t.next())
    }
    return rs(u)
  }
  scatterMoss() {
    const t = this.rng.fork("moss"),
      e = this.geometry,
      s = e.getAttribute("position"),
      n = e.getAttribute("normal"),
      o = e.getAttribute("extra"),
      a = e.getIndex(),
      i = [],
      l = [];
    let r = 0;
    const h = new M,
      m = new M,
      u = new M;
    for (let x = 0; x < a.count; x += 3) {
      const b = a.getX(x),
        A = (o.getX(b) + o.getX(a.getX(x + 1)) + o.getX(a.getX(x + 2))) / 3;
      A < .45 || n.getY(b) < -.3 || (h.fromBufferAttribute(s, b), m.fromBufferAttribute(s, a.getX(x + 1)).sub(h), u.fromBufferAttribute(s, a.getX(x + 2)).sub(h), r += m.cross(u).length() * .5 * A, i.push(x), l.push(r))
    }
    const d = [
        [],
        [],
        [],
        [],
        []
      ],
      p = new Lt,
      g = new Lt,
      w = new M,
      f = new M;
    for (let x = 0; x < 4200 && i.length; x++) {
      const b = t.next() * r;
      let A = 0,
        S = l.length - 1;
      for (; A < S;) {
        const P = A + S >> 1;
        l[P] < b ? A = P + 1 : S = P
      }
      const I = i[A];
      let z = t.next(),
        v = t.next();
      z + v > 1 && (z = 1 - z, v = 1 - v);
      const T = a.getX(I);
      h.fromBufferAttribute(s, T), m.fromBufferAttribute(s, a.getX(I + 1)), u.fromBufferAttribute(s, a.getX(I + 2)), w.copy(h).multiplyScalar(1 - z - v).addScaledVector(m, z).addScaledVector(u, v), !(Math.hypot(w.x, w.z) < this.params.clear) && (f.fromBufferAttribute(n, T).lerp(Qt, .35).normalize(), p.setFromUnitVectors(Qt, f), g.setFromAxisAngle(Qt, t.range(0, Math.PI * 2)), p.multiply(g), d[0].push(w.x, w.y, w.z), d[1].push(p.x, p.y, p.z, p.w), d[2].push(t.range(.035, .07)), d[3].push(f.x, f.y, f.z), d[4].push(.3, t.next()))
    }
    return rs(d)
  }
  buildVines() {
    const t = new po(this.geometry, this.rng.fork("vines"), {
      strands: this.params.vines,
      rim: e => this.reach(e),
      radius: this.params.radius
    });
    return {
      vines: t.stems,
      leaves: t.leaves
    }
  }
  dispose() {
    this.geometry.dispose(), this.vines.dispose()
  }
}

function rs(c) {
  return {
    count: c[2].length,
    position: new Float32Array(c[0]),
    rotation: new Float32Array(c[1]),
    scale: new Float32Array(c[2]),
    padNormal: new Float32Array(c[3]),
    shade: new Float32Array(c[4]),
    growth: new Float32Array(c[2].length),
    mass: new Float32Array(c[2].length * 5)
  }
}

function Mt(c, t, e) {
  const s = Math.min(1, Math.max(0, (e - c) / (t - c)));
  return s * s * (3 - 2 * s)
}

function yo(c) {
  const t = c - Math.floor(c);
  return t * t * (3 - 2 * t)
}
const Ve = c => c - Math.floor(c);

function bo(c, t, e, s) {
  let n = Math.imul(c, 2376512323) ^ Math.imul(t, 3625334849) ^ Math.imul(e, 3407524639) ^ s;
  const o = [];
  for (let a = 0; a < 4; a++) n = Math.imul(n ^ n >>> 15, 739982445), n = Math.imul(n ^ n >>> 12, 695872825), n ^= n >>> 15, o.push((n >>> 0) / 4294967296);
  return o
}
const Dt = 1024,
  je = 512;

function re(c, t, e) {
  const s = new Uint8Array(c * c * 4);
  for (let o = 0; o < s.length; o += 4) s.set(e, o);
  const n = new dn(s, c, c, mn, Ts);
  return n.wrapS = n.wrapT = pn, n.magFilter = Ce, n.minFilter = gn, n.generateMipmaps = !0, n.anisotropy = 8, n.colorSpace = t ? fn : wn, n.needsUpdate = !0, n
}
let ce = null;

function Ds() {
  if (ce) return ce;
  const c = {
      colour: re(Dt, !0, [92, 72, 58, 230]),
      relief: re(Dt, !1, [128, 128, 160, 0])
    },
    t = {
      colour: re(je, !0, [170, 164, 152, 240]),
      relief: re(je, !1, [128, 128, 190, 0])
    },
    e = (a, i) => {
      a.image.data.set(i), a.needsUpdate = !0
    },
    s = (a, i = []) => new Promise(l => {
      const r = new Worker(new URL("./bark.worker-KItLbZV4.js", import.meta.url), {
        type: "module"
      });
      r.onmessage = h => {
        r.terminate(), l(h.data)
      }, r.postMessage(a, i)
    }),
    n = Math.max(1, Math.min(4, (navigator.hardwareConcurrency || 4) - 1)),
    o = {
      bark: c,
      dead: t,
      ready: Promise.resolve(),
      baked: !1
    };
  return o.ready = (async () => {
    const a = s({
        kind: "dead",
        size: je
      }).then(r => {
        e(t.colour, r.colour), e(t.relief, r.relief)
      }),
      i = await Promise.all(Array.from({
        length: n
      }, (r, h) => s({
        kind: "band",
        size: Dt,
        from: Math.round(h * Dt / n),
        to: Math.round((h + 1) * Dt / n)
      }))),
      l = await s({
        kind: "finish",
        size: Dt,
        bands: i
      }, i.flatMap(r => [r.height.buffer, r.albedo.buffer, r.fissure.buffer]));
    e(c.colour, l.colour), e(c.relief, l.relief), await a, o.baked = !0
  })(), ce = o, ce
}
const Hs = "bark";

function xo(c, t, e = [], s = []) {
  const n = c.getAttribute("position"),
    o = c.getAttribute("uv"),
    a = new Xe(vt(t) ^ 739982445),
    i = n.count,
    l = new Float32Array(i * 4);
  for (let h = 0; h < i; h++) {
    const m = n.getX(h),
      u = n.getY(h),
      d = n.getZ(h),
      p = o.getX(h) * Math.PI * 2,
      g = o.getY(h),
      w = Math.cos(p),
      f = Math.sin(p),
      x = (b, A, S) => a.at(w * b + m * .3 + S, f * b + d * .3, g * A + u * .1);
    l[h * 4] = x(1.3, .11, 0) * .55 + a.fbm(m * 2.3, u * 2.3, d * 2.3, 3) * 1.2, l[h * 4 + 1] = 1 + a.at(m * 1.3 + 3.7, u * 1.3, d * 1.3) * .16 + x(2.1, .3, 11.7) * .1, l[h * 4 + 2] = x(.8, .37, 23.1), l[h * 4 + 3] = x(.8, .37, 37.9)
  }
  const r = vo(c, e, s);
  for (let h = 0; h < i; h++) l[h * 4 + 1] *= 1 - .5 * r[h];
  c.setAttribute(Hs, new X(l, 4))
}

function vo(c, t, e) {
  const s = c.getAttribute("position"),
    n = s.count,
    o = new Float32Array(n);
  if (t.length < 2 || e.length !== t.length) return o;
  const a = t.map(h => {
      let m = 0,
        u = 0,
        d = 0;
      for (const w of h.points) m += w.x, u += w.y, d += w.z;
      const p = h.points.length;
      m /= p, u /= p, d /= p;
      let g = 0;
      return h.points.forEach((w, f) => {
        g = Math.max(g, Math.hypot(w.x - m, w.y - u, w.z - d) + h.radii[f] * 1.8)
      }), {
        x: m,
        y: u,
        z: d,
        reach: g
      }
    }),
    i = {
      d: 0,
      r: 0
    },
    l = (h, m, u, d) => {
      i.d = 1 / 0;
      for (let p = 0; p < h.points.length - 1; p++) {
        const g = h.points[p],
          w = h.points[p + 1],
          f = w.x - g.x,
          x = w.y - g.y,
          b = w.z - g.z,
          A = f * f + x * x + b * b || 1e-12,
          S = Math.min(1, Math.max(0, ((m - g.x) * f + (u - g.y) * x + (d - g.z) * b) / A)),
          I = h.radii[p] + (h.radii[p + 1] - h.radii[p]) * S,
          z = Math.hypot(m - g.x - f * S, u - g.y - x * S, d - g.z - b * S) - I;
        z < i.d && (i.d = z, i.r = I)
      }
      return i
    };
  let r = 0;
  for (let h = 0; h < n; h++) {
    for (; r + 1 < e.length && h >= e[r + 1];) r++;
    const m = s.getX(h),
      u = s.getY(h),
      d = s.getZ(h),
      p = l(t[r], m, u, d).r;
    let g = 0;
    for (let w = 0; w < t.length; w++) {
      if (w === r) continue;
      const f = a[w];
      if (Math.hypot(m - f.x, u - f.y, d - f.z) > f.reach + p) continue;
      const {
        d: x,
        r: b
      } = l(t[w], m, u, d), A = .8 * Math.min(b, p);
      if (x >= A) continue;
      const S = Math.max(0, x) / A;
      g = Math.max(g, 1 - S * S * (3 - 2 * S))
    }
    o[h] = g
  }
  return o
}
const Ge = 1.1,
  $ = {
    grown: R(1e5),
    reveal: R(1e5),
    glow: R(new M(1, .72, .42)),
    strength: R(1.1)
  },
  Mo = c => gt(c, $.grown).mul(gt(mt.y, $.reveal)),
  ko = c => E($.grown.sub(.18), $.grown, c),
  cs = () => E($.reveal.sub(.3), $.reveal, mt.y),
  Gs = c => $.glow.mul($.strength).mul(c ? U(ko(c), cs()) : cs()),
  pt = c => Me(Z(c.mul(127.1)).mul(43758.5453)),
  kt = {
    depth: R(.07),
    relief: R(1.4),
    weather: R(1),
    lichen: R(1),
    bend: R(1)
  },
  Ne = 2;

function zo(c = Ds()) {
  const t = new oe({
      roughness: .9,
      side: qe
    }),
    e = et("extra"),
    s = e.x,
    n = et(Hs),
    o = it(e.z, at().y.div(Ne)).add(n.zw.mul(it(.22, .3)).mul(kt.bend)),
    a = E(.3, .75, e.y),
    i = N(1, 2.6, a),
    l = _e(o).mul(i),
    r = De(o).mul(i),
    h = Fs,
    m = dt(yn),
    u = dt(bn),
    d = dt(He.negate()),
    p = _(tt(d, m), tt(d, u), tt(d, h)),
    g = kt.depth.mul(N(1, .35, s)).mul(N(1, .45, a)),
    w = it(St(l), St(r)).div(i),
    f = F(1).div(U(w.x, w.y).add(1e-6)),
    x = F(1).div(Gt(w.x, w.y).add(1e-6)),
    b = g.mul(E(24, 96, f)),
    A = 28,
    S = pe(() => {
      const nt = o.toVar(),
        Et = l.toVar(),
        ct = r.toVar(),
        Pt = wt => {
          const Tt = F(0).toVar();
          return Ht(s.lessThan(.01), () => {
            Tt.assign(It(c.bark.relief, wt).grad(Et, ct).b)
          }).ElseIf(s.greaterThan(.99), () => {
            Tt.assign(It(c.dead.relief, wt).grad(Et, ct).b)
          }).Else(() => {
            Tt.assign(N(It(c.bark.relief, wt).grad(Et, ct).b, It(c.dead.relief, wt).grad(Et, ct).b, s))
          }), Tt
        },
        Bt = p.xy.div(U(p.z, .25)).mul(it(1, 1 / Ne)).mul(b).negate().toVar(),
        Xt = ut(xn(St(Bt).mul(x).div(1.5)), 4, A).toVar();
      return Ht(b.greaterThan(1e-4), () => {
        const wt = F(1).div(Xt),
          Tt = Rt => F(1).sub(Pt(o.add(Bt.mul(Rt)))),
          Yt = F(0).toVar();
        Re({
          start: Ot(0),
          end: Ot(Xt),
          type: "int"
        }, () => {
          Ht(Tt(Yt).lessThanEqual(Yt), () => {
            zn()
          }), Yt.addAssign(wt)
        });
        const Te = U(Yt.sub(wt), 0).toVar(),
          Ie = Gt(Yt, 1).toVar();
        Re(5, () => {
          const Rt = Te.add(Ie).mul(.5);
          Ht(Tt(Rt).greaterThan(Rt), () => {
            Te.assign(Rt)
          }).Else(() => {
            Ie.assign(Rt)
          })
        }), nt.assign(o.add(Bt.mul(Te.add(Ie).mul(.5))))
      }), nt
    })(),
    I = nt => It(nt, S).grad(l, r),
    z = N(I(c.bark.colour), I(c.dead.colour), s),
    v = N(I(c.bark.relief), I(c.dead.relief), s),
    T = z.a,
    P = v.a.mul(F(1).sub(s)),
    k = Ze.y.mul(.5).add(.5),
    j = n.x.add(k.sub(.5).mul(.5)).sub(a.mul(.25)).add(kt.weather.sub(1).mul(.7)),
    B = E(-.3, .4, j).mul(F(1).sub(v.a)).mul(E(.12, .55, v.b)).mul(F(1).sub(s)).mul(Gt(kt.weather, 1)),
    C = tt(z.rgb, _(.3, .55, .15)),
    O = n.y.mul(N(.82, 1, k)),
    W = N(z.rgb.mul(N(_(1), _(1.1, .96, .84), a)), _(2, 1.8, 1.56).mul(C), B.mul(.85)).mul(O),
    rt = E(.22, .45, j.add(k.sub(.5).mul(.3)).add(kt.lichen.sub(1).mul(.3))).mul(F(1).sub(s)).mul(E(.5, 1.2, mt.y)).mul(gt(.001, kt.lichen)),
    L = pe(() => {
      const nt = F(-1).toVar();
      return Ht(rt.greaterThan(.001), () => {
        nt.assign(Ls(xe.mul(19), 2, 2, .5))
      }), nt
    })(),
    G = L.sub(F(1).sub(rt).mul(.35)),
    D = U(Ps(G), .02).mul(.5),
    q = E(F(.17).sub(D), F(.17).add(D), G).mul(F(1).sub(E(.45, .9, v.a))).mul(E(.05, .3, v.b).mul(.4).add(.6)).mul(Gt(kt.lichen, 1)),
    H = N(_(.33, .38, .33), _(.44, .46, .4), E(.2, .36, L)).mul(C.mul(1.6).add(.75)),
    J = N(W, H, q.mul(.7)),
    Q = E(.4, .85, Ze.y).mul(E(.9, .15, mt.y)).mul(P.mul(.75).add(.25)).mul(F(1).sub(s));
  t.colorNode = N(N(J, z.rgb, s).mul(N(1, T, .4)), _(.07, .12, .03), Q), t.aoNode = T, t.roughnessNode = N(.9, .72, s).add(P.mul(.08));
  const ot = v.xy.mul(2).sub(1).mul(it(1, 1 / Ne)).mul(kt.relief);
  t.normalNode = dt(m.mul(ot.x).add(u.mul(ot.y)).add(h.mul(ve(U(F(1).sub(tt(v.xy.mul(2).sub(1), v.xy.mul(2).sub(1))), .04)))));
  const ht = et("growth");
  return t.opacityNode = Mo(ht), t.alphaTest = .5, t.emissiveNode = Gs(ht), t
}

function hs(c = 9, t = .95) {
  const e = [],
    s = [],
    n = [],
    o = [];
  for (let l = 0; l < c; l++) {
    const r = l === 0 ? .05 : t * (.35 + .65 * (l * .618 % 1)),
      h = l * 2.39996,
      m = new M(Math.sin(r) * Math.cos(h), Math.cos(r), Math.sin(r) * Math.sin(h)),
      u = new M(-Math.sin(h), 0, Math.cos(h)),
      d = new M().crossVectors(u, m).normalize(),
      p = .03,
      g = .42,
      w = .75 + .25 * (l * .37 % 1),
      f = m.clone().multiplyScalar(w),
      x = e.length / 3,
      b = [u.clone().multiplyScalar(-p), u.clone().multiplyScalar(p), f.clone().addScaledVector(u, -g), f.clone().addScaledVector(u, g)],
      A = [
        [0, 0],
        [1, 0],
        [0, 1],
        [1, 1]
      ];
    for (let S = 0; S < 4; S++) e.push(b[S].x, b[S].y, b[S].z), s.push(d.x, d.y, d.z), n.push(A[S][0], A[S][1]);
    o.push(x, x + 1, x + 2, x + 1, x + 3, x + 2)
  }
  const i = new Wt;
  return i.setAttribute("position", new X(new Float32Array(e), 3)), i.setAttribute("normal", new X(new Float32Array(s), 3)), i.setAttribute("uv", new X(new Float32Array(n), 2)), i.setIndex(o), i
}

function Ao(c = 9, t = 3) {
  const e = [],
    s = [],
    n = [],
    o = [],
    a = (d, p) => {
      const g = Math.sin(d * 12.9898 + p * 78.233) * 43758.5453;
      return g - Math.floor(g)
    },
    i = new M,
    l = new M,
    r = new M,
    h = new M,
    m = new M;
  for (let d = 0; d < c; d++) {
    const p = d * 2.39996 + a(d, 1) * .8,
      g = Math.sqrt(a(d, 2)) * .22,
      w = .55 + .45 * a(d, 3),
      f = .06 + .32 * a(d, 4),
      x = .2 + .7 * a(d, 5) * a(d, 5),
      b = p + (a(d, 6) - .5) * 1.4,
      A = .035 + .035 * a(d, 7),
      S = (a(d, 8) - .5) * 1.6,
      I = T => f + x * T * T;
    i.set(Math.cos(p) * g, 0, Math.sin(p) * g);
    const z = e.length / 3;
    for (let T = 0; T <= t; T++) {
      const P = T / t;
      if (T > 0) {
        const B = I((T - .5) / t),
          C = w / t;
        i.x += Math.sin(B) * Math.cos(b) * C, i.y += Math.cos(B) * C, i.z += Math.sin(B) * Math.sin(b) * C
      }
      const k = I(P);
      l.set(Math.sin(k) * Math.cos(b), Math.cos(k), Math.sin(k) * Math.sin(b));
      const j = b + Math.PI / 2 + S * P;
      if (r.set(Math.cos(j), 0, Math.sin(j)), r.addScaledVector(l, -r.dot(l)).normalize(), h.crossVectors(r, l).normalize(), T < t) {
        const B = A * Math.pow(1 - P, .9) * .5;
        for (const C of [-1, 1]) e.push(i.x + r.x * B * C, i.y + r.y * B * C, i.z + r.z * B * C), m.copy(h).addScaledVector(r, C * .6).normalize(), s.push(m.x, m.y, m.z), n.push(d + (C > 0 ? .999 : 0), P)
      } else e.push(i.x, i.y, i.z), s.push(h.x, h.y, h.z), n.push(d + .5, 1)
    }
    for (let T = 0; T < t - 1; T++) {
      const P = z + T * 2;
      o.push(P, P + 1, P + 2, P + 1, P + 3, P + 2)
    }
    const v = z + (t - 1) * 2;
    o.push(v, v + 1, v + 2)
  }
  const u = new Wt;
  return u.setAttribute("position", new X(new Float32Array(e), 3)), u.setAttribute("normal", new X(new Float32Array(s), 3)), u.setAttribute("uv", new X(new Float32Array(n), 2)), u.setIndex(o), u
}

function So() {
  const c = new Wt;
  return c.setAttribute("position", new X(new Float32Array([-.5, 0, 0, .5, 0, 0, -.5, 1, 0, .5, 1, 0]), 3)), c.setAttribute("normal", new X(new Float32Array([0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1]), 3)), c.setAttribute("uv", new X(new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), 2)), c.setIndex([0, 1, 2, 1, 3, 2]), c
}

function te(c, t, e) {
  const s = c.clone();
  s.setAttribute("padNormal", new ee(t.padNormal, 3));
  const n = new Float32Array(t.count * 4),
    o = new Float32Array(t.count * 3);
  for (let u = 0; u < t.count; u++) n[u * 4] = t.shade[u * 2], n[u * 4 + 1] = t.shade[u * 2 + 1], n[u * 4 + 2] = t.mass[u * 5 + 3], n[u * 4 + 3] = t.mass[u * 5 + 4], o[u * 3] = t.mass[u * 5], o[u * 3 + 1] = t.mass[u * 5 + 1], o[u * 3 + 2] = t.mass[u * 5 + 2];
  s.setAttribute("shade", new ee(n, 4)), s.setAttribute("massCentre", new ee(o, 3));
  const a = new Float32Array(t.count * 4);
  for (let u = 0; u < t.count; u++) a[u * 4] = t.position[u * 3], a[u * 4 + 1] = t.position[u * 3 + 1], a[u * 4 + 2] = t.position[u * 3 + 2], a[u * 4 + 3] = t.growth[u];
  s.setAttribute("seat", new ee(a, 4));
  const i = new vn(s, e, Math.max(t.count, 1));
  i.count = t.count;
  const l = new We,
    r = new M,
    h = new Lt,
    m = new M;
  for (let u = 0; u < t.count; u++) r.fromArray(t.position, u * 3), h.fromArray(t.rotation, u * 4), m.setScalar(t.scale[u]), i.setMatrixAt(u, l.compose(r, h, m));
  return i.instanceMatrix.needsUpdate = !0, i.computeBoundingSphere(), i.castShadow = !0, i.receiveShadow = !0, i
}

function ae(c, t, e, s, n, o, a = null) {
  const i = dt(et("padNormal")),
    l = et("shade"),
    r = l.x,
    h = l.y,
    m = dt(kn.mul(lt(i, 0)).xyz),
    u = E(.3, -.6, i.y),
    d = N(1, .3, r).mul(N(1, .55, u)),
    p = et("seat"),
    g = p.xyz,
    w = ut($.grown.sub(p.w).div(Ge), 0, 1),
    f = F(1).sub(r).mul(.45).add(h.mul(.15)),
    x = E(f, f.add(.38), w),
    b = E(f.add(.08), f.add(.5), w),
    A = E(f.add(.25), f.add(.85), w),
    S = N(c, _(.3, .42, .1), .65),
    I = N(S, c, A),
    z = {
      side: qe,
      roughness: .75
    };
  let v;
  if (o) {
    const {
      kind: B
    } = o;
    v = o.light.material({
      colour: I,
      thickness: B.thickness,
      shape: B.shape,
      forward: B.forward,
      mass: B.inMass ? {
        centre: et("massCentre"),
        radii: _(l.z, l.w, l.z)
      } : null,
      spin: h.mul(Math.PI * 2)
    }, z)
  } else {
    v = new oe(z);
    const B = dt(mt.sub(ze)),
      C = xt(U(tt(B, e.sun), 0), 3);
    v.emissiveNode = c.mul(e.colour).mul(C.mul(s).mul(F(1).sub(r.mul(.8)))).mul(E(-.05, .1, e.sun.y))
  }
  v.normalNode = m, v.colorNode = I.mul(d);
  const T = t.mul(gt(mt.y, $.reveal)).mul(E(0, .6, x));
  v.opacityNode = T, v.alphaTest = .45, o && (v.maskShadowNode = T.greaterThan(v.alphaTest));
  const P = N(.02, 1, x).mul(N(.65, 1, b)),
    k = xe.sub(g),
    j = g.add(k.mul(P));
  if (v.alphaToCoverage = !0, n > 0 || a) {
    const B = R(0);
    let C = j;
    if (n > 0) {
      const O = k.y.mul(P),
        W = Z(B.mul(1.3).add(h.mul(2.5))).mul(.7).add(Z(B.mul(2.9).add(h.mul(6))).mul(.3));
      C = C.add(_(0, 0, W.mul(O).mul(n).mul(4)))
    }
    a && (C = C.add(a(B))), v.positionNode = C, v.userData.time = B
  } else v.positionNode = j;
  return v
}

function To(c, t = null) {
  const e = at(),
    s = et("shade").y,
    n = e.x.sub(.5).div(N(.08, 1, e.y)).add(.5),
    o = 11,
    a = n.mul(o).floor(),
    i = bt(Me(n.mul(o)).sub(.5)),
    l = Ps(n.mul(o)).max(.001),
    r = F(1).sub(E(.12, l.add(.12).add(.1), i)),
    h = pt(a.add(s.mul(91))).mul(.4).add(.6),
    m = F(1).sub(E(h.sub(.06), h, e.y)).mul(E(-.02, .02, n).mul(E(1.02, .98, n))),
    u = r.mul(m),
    d = N(_(.03, .075, .02), _(.1, .17, .035), pt(s.mul(13.7))),
    p = N(d, _(.2, .26, .06), xt(e.y, 2).mul(.7)),
    g = ve(U(F(1).sub(i.div(.17).mul(i.div(.17))), 0)),
    w = F(1).mul(N(.5, 1, g)).mul(N(1, .65, E(0, h, e.y)));
  return ae(p, u, c, .9, .03, t && {
    light: t,
    kind: {
      shape: "round",
      thickness: w,
      forward: .15,
      inMass: !0
    }
  })
}
const Os = {
  sway: R(1)
};

function Io(c, t = null) {
  const e = at(),
    s = e.x.floor(),
    n = e.y,
    o = et("shade").y,
    a = et("seat").xyz,
    i = pt(s.add(o.mul(57))),
    l = pt(s.mul(1.7).add(o.mul(91)).add(3.3)),
    r = E(.15, .65, Nt(a.mul(1.4))),
    h = N(N(_(.05, .09, .02), _(.15, .2, .04), o), _(.2, .21, .06), r.mul(.45)).mul(N(.8, 1.2, i)),
    m = gt(.92, l),
    u = U(N(.1, .65, l).add(r.mul(.3)).mul(E(.35, 1, n)), m.mul(.85)),
    d = N(h, _(.36, .33, .12), u).mul(N(.4, 1, E(0, .6, n))),
    p = F(.35).mul(N(1, .6, n)),
    g = ae(d, F(1), c, .7, 0, t && {
      light: t,
      kind: {
        shape: "flat",
        thickness: p,
        forward: .25,
        inMass: !1
      }
    }, f => {
      const x = a.x.mul(2.3).add(a.z.mul(1.7)),
        b = Z(f.mul(1.6).sub(x)).mul(.65).add(Z(f.mul(2.9).sub(x.mul(1.8)).add(o.mul(6))).mul(.35));
      return _(we.x, 0, we.z).mul(b.mul(n.mul(n)).mul(.012).mul(Os.sway).mul(F(1).sub(qt.calm)))
    }),
    w = g.normalNode;
  return g.normalNode = dt(N(w, js.mul(Mn), .5)), g
}

function Fo(c, t = null) {
  const e = at(),
    s = et("shade").y,
    n = e.x.sub(.5).div(N(.2, 1, e.y)).add(.5),
    o = 7,
    a = n.mul(o).floor(),
    i = bt(Me(n.mul(o)).sub(.5)),
    l = F(1).sub(E(.2, .42, i.add(e.y.mul(.15)))),
    r = pt(a.add(s.mul(31))).mul(.5).add(.5),
    h = l.mul(F(1).sub(E(r.sub(.1), r, e.y))).mul(E(-.02, .02, n).mul(E(1.02, .98, n))),
    m = N(N(_(.035, .06, .012), _(.08, .12, .02), pt(s.mul(5.3))), _(.24, .3, .06), xt(e.y, 1.5).mul(.8)),
    u = F(.45).mul(N(1, .65, E(0, r, e.y)));
  return ae(m, h, c, .9, 0, t && {
    light: t,
    kind: {
      shape: "round",
      thickness: u,
      forward: .15,
      inMass: !1
    }
  })
}

function Lo(c = 5) {
  const t = [],
    e = [],
    s = [],
    n = [];
  for (let a = 0; a < c; a++) {
    const i = a / c * Math.PI * 2 + a * .37 % 1 * .5,
      l = 1 + a * .61 % 1 * .35,
      r = new M(Math.sin(l) * Math.cos(i), Math.cos(l), Math.sin(l) * Math.sin(i)),
      h = new M(-Math.sin(i), 0, Math.cos(i)),
      m = new M().crossVectors(h, r).normalize(),
      u = r.clone().multiplyScalar(.06),
      d = .85 + a * .43 % 1 * .3,
      p = t.length / 3,
      g = [u.clone().addScaledVector(h, -.5 * d), u.clone().addScaledVector(h, .5 * d), u.clone().addScaledVector(r, d).addScaledVector(h, -.5 * d), u.clone().addScaledVector(r, d).addScaledVector(h, .5 * d)],
      w = [
        [0, 0],
        [1, 0],
        [0, 1],
        [1, 1]
      ];
    for (let f = 0; f < 4; f++) t.push(g[f].x, g[f].y, g[f].z), e.push(m.x, m.y, m.z), s.push(w[f][0], w[f][1]);
    n.push(p, p + 1, p + 2, p + 1, p + 3, p + 2)
  }
  const o = new Wt;
  return o.setAttribute("position", new X(new Float32Array(t), 3)), o.setAttribute("normal", new X(new Float32Array(e), 3)), o.setAttribute("uv", new X(new Float32Array(s), 2)), o.setIndex(n), o
}

function Po(c, t = null) {
  const e = at(),
    s = et("shade").y,
    n = e.sub(it(.5, .3)).mul(it(2, 1.6)),
    o = St(n),
    a = Vs(n.x, n.y),
    i = [
      [0, .98],
      [.85, .86],
      [-.85, .86],
      [1.7, .5],
      [-1.7, .5]
    ];
  let l = F(.16),
    r = F(0),
    h = F(0);
  for (const [I, z] of i) {
    const v = a.sub(I),
      T = xt(U(ke(v.mul(2.1)), 0), 3).mul(z);
    l = U(l, T);
    const P = bt(Z(v)).mul(o),
      k = E(z, 0, o);
    r = U(r, F(1).sub(E(0, .025, P)).mul(k)), h = U(h, F(1).sub(E(0, .07, P)).mul(k))
  }
  const m = F(1).sub(bt(Z(a.mul(26))).mul(.07)),
    u = l.mul(m),
    d = F(1).sub(E(u.sub(.03), u, o)),
    p = F(1).sub(E(.012, .028, bt(e.x.sub(.5)))).mul(F(1).sub(E(.26, .3, e.y))),
    g = U(d, p),
    w = pt(s.mul(17.3)),
    f = N(_(.62, .3, .04), _(.7, .42, .06), w),
    x = N(_(.5, .1, .02), _(.6, .2, .03), w),
    b = o.div(U(u, .2)),
    A = N(f, x, E(.1, .8, b)).mul(N(1, .7, r)).mul(N(.8, 1.05, pt(s.mul(3.9)))),
    S = F(.55).mul(F(1).add(h.mul(2.2)).add(p.mul(3))).mul(N(1, .7, E(.55, 1, b)));
  return ae(A, g, c, .7, .012, t && {
    light: t,
    kind: {
      shape: "flat",
      thickness: S,
      forward: .3,
      inMass: !0
    }
  })
}
const qt = {
    sway: R(1),
    calm: R(0)
  },
  we = new M(1, 0, .4).normalize(),
  ls = new M(-.4, 0, 1).normalize();

function Us(c, t, e) {
  const s = Gt(xt(c.div(.8), 1.4), 2.2),
    n = c.mul(1.4),
    o = t.mul(Math.PI * 2),
    a = Z(e.mul(.23).add(t.mul(1.7))).mul(.35).add(.65),
    i = Z(e.mul(1.1).add(o).sub(n)),
    l = Z(e.mul(.71).add(o.mul(1.3)).sub(n.mul(.8))),
    r = s.mul(a).mul(.02).mul(qt.sway).mul(F(1).sub(qt.calm));
  return _(we.x, 0, we.z).mul(i).add(_(ls.x, 0, ls.z).mul(l.mul(.45))).mul(r)
}
const K = [
    [0, 1],
    [.55, .5],
    [1.15, .72],
    [1.65, .42],
    [2.15, .5],
    [2.75, .22],
    [Math.PI, .06]
  ],
  Vo = K.filter((c, t) => t % 2 === 0 && t < 6),
  he = [.5, .3],
  jo = .66;

function No(c, t) {
  const [, e] = K[c], s = Math.max(K[c - 1][1], K[c + 1][1]);
  return e + (1 - t) * (s - e)
}

function _a(c, t = 1) {
  const e = Math.abs(c),
    s = n => n === 1 || n === 3 ? No(n, t) : K[n][1];
  for (let n = 0; n < K.length - 1; n++) {
    const [o] = K[n], [a] = K[n + 1];
    if (e <= a) return s(n) + (s(n + 1) - s(n)) * ((e - o) / (a - o))
  }
  return K[K.length - 1][1]
}

function Eo(c, t) {
  const e = bt(c),
    s = o => {
      if (o !== 1 && o !== 3) return F(K[o][1]);
      const [, a] = K[o], i = Math.max(K[o - 1][1], K[o + 1][1]);
      return F(1).sub(t).mul(i - a).add(a)
    };
  let n = s(K.length - 1);
  for (let o = K.length - 2; o >= 0; o--) {
    const [a] = K[o], [i] = K[o + 1], l = ut(e.sub(a).div(i - a), 0, 1);
    n = ge(e.lessThanEqual(i), N(s(o), s(o + 1), l), n)
  }
  return n
}

function Bo(c, t = null) {
  const e = at(),
    s = et("shade").y,
    n = et("massCentre"),
    o = n.x,
    a = n.y,
    i = n.z,
    l = e.sub(it(he[0], he[1])).div(jo),
    r = St(l),
    h = Vs(l.x, l.y),
    m = Eo(h, N(.5, 1, pt(s.mul(5.7))));
  let u = F(0),
    d = F(0);
  for (const [z, v] of Vo.flatMap(([T, P]) => T ? [
      [T, P],
      [-T, P]
    ] : [
      [T, P]
    ])) {
    const T = h.sub(z),
      P = bt(Z(T)).mul(r),
      k = E(v, 0, r).mul(gt(0, ke(T)));
    u = U(u, F(1).sub(E(0, .02, P)).mul(k)), d = U(d, F(1).sub(E(0, .035, P)).mul(k))
  }
  const p = F(1).sub(E(m.sub(.03), m, r)),
    g = F(1).sub(E(.012, .024, bt(e.x.sub(.5)))).mul(F(1).sub(E(he[1] - .02, he[1] + .02, e.y))),
    w = U(p, g),
    f = E(.55, 1, i),
    x = N(_(.026, .056, .016), _(.056, .1, .024), pt(s.mul(9.9))),
    b = _(.12, .19, .045).mul(N(.85, 1.1, pt(s.mul(3.1)))),
    A = N(x, b, f.mul(.85)).add(_(.05, .05, .035).mul(u.mul(F(1).sub(f)))).add(_(.03, .02, .01).mul(g)),
    S = N(.45, .28, f).mul(F(1).add(d.mul(.5)).add(g.mul(2))).mul(N(1, .8, E(.6, 1, r.div(U(m, .1))))),
    I = ae(A, w, c, .8, .025, t && {
      light: t,
      kind: {
        shape: "flat",
        thickness: S,
        forward: .15,
        inMass: !1
      }
    }, z => Us(o, a, z));
  return I.roughness = .45, I
}

function Ro(c, t = null) {
  const e = et("extra"),
    s = e.x,
    n = e.y,
    o = e.z,
    a = N(_(.07, .052, .034), _(.075, .13, .03), E(.3, .95, o)),
    i = {
      roughness: .7
    };
  let l;
  if (t) l = t.material({
    colour: a,
    thickness: N(F(3.2), F(1.1), o),
    shape: "round",
    forward: .2,
    mass: null,
    spin: n.mul(Math.PI * 2)
  }, i);
  else {
    l = new oe(i);
    const h = dt(mt.sub(ze)),
      m = xt(U(tt(h, c.sun), 0), 3);
    l.emissiveNode = a.mul(c.colour).mul(m.mul(.3).mul(o)).mul(E(-.05, .1, c.sun.y))
  }
  l.colorNode = a;
  const r = R(0);
  return l.positionNode = xe.add(Us(s, n, r)), l.userData.time = r, l.opacityNode = gt(mt.y, $.reveal), l.alphaTest = .5, l
}

function Co(c, t) {
  const e = Fs,
    s = _e(He),
    n = De(He),
    o = Je(n, e),
    a = Je(e, s),
    i = tt(s, o),
    l = _e(c).mul(o).add(De(c).mul(a)).mul(Ns(i));
  return dt(bt(i).mul(e).sub(l.mul(t)))
}

function _o() {
  const c = new oe({
      roughness: .93
    }),
    t = et("extra"),
    e = t.x,
    s = t.y,
    n = t.z,
    o = xe,
    a = Ls(o.mul(3.2), 4, 2, .5),
    i = Nt(o.mul(18)),
    l = Z(o.y.mul(13).add(Nt(o.mul(.9)).mul(4))).mul(.5).add(.5),
    r = Ke(o.mul(2.2)),
    h = Ke(o.mul(6.5)),
    m = F(1).sub(E(0, .07, r.y.sub(r.x))).max(F(1).sub(E(0, .05, h.y.sub(h.x))).mul(.5)),
    u = E(.05, .55, Nt(_(o.x.mul(3), o.y.mul(.45), o.z.mul(3)))),
    d = E(.45, .62, Nt(o.mul(7.5).add(3.3))),
    p = N(_(.05, .05, .05), _(.24, .235, .225), ut(a.mul(.9).add(.45).add(l.mul(.15)).add(i.mul(.08)), 0, 1)).mul(N(1, .4, E(.1, .6, s))).mul(N(1, .55, u)).mul(N(1, .35, m)),
    g = N(p, _(.3, .31, .25), d.mul(.5)),
    w = N(_(.06, .09, .02), _(.17, .22, .05), ut(i.mul(.5).add(a).add(.5), 0, 1)),
    f = N(_(.09, .08, .04), _(.14, .18, .05), ut(a.add(.6), 0, 1)),
    x = E(.35, .75, e.add(i.mul(.25)));
  c.colorNode = N(N(g, w, x), f, E(.6, .95, n)), c.roughnessNode = N(.85, 1, x);
  const b = m.mul(-.025).add(i.mul(.008)).add(Nt(o.mul(40)).mul(.002)).mul(F(1).sub(x.mul(.8))).add(Nt(o.mul(24)).mul(.006).mul(x));
  return c.normalNode = Co(b, 1), c.opacityNode = gt(mt.y, $.reveal), c.alphaTest = .5, c.emissiveNode = Gs(null), c
}

function Do(c, t) {
  const e = c.userData.time;
  e && (e.value = t)
}
const le = {
  x: 8,
  y: 6,
  z: 8,
  base: -1
};
class Ho {
  constructor(t, e, s) {
    y(this, "sprite");
    y(this, "time", R(0));
    y(this, "brightness", R(1));
    y(this, "night", R(0));
    y(this, "material");
    const n = new ft(7177),
      o = new Float32Array(t * 4);
    for (let S = 0; S < t; S++) o.set([n.next(), n.next(), n.next(), n.next()], S * 4);
    const a = An(new ee(o, 4)),
      i = this.time,
      l = Me(a.y.add(i.mul(a.w.mul(.012).add(.006)))),
      r = _(Z(i.mul(.21).add(a.w.mul(30))), Z(i.mul(.17).add(a.x.mul(25))).mul(.5), Z(i.mul(.19).add(a.z.mul(28)))).mul(.35),
      h = _(a.x.sub(.5).mul(le.x), l.mul(le.y).add(le.base), a.z.sub(.5).mul(le.z)).add(r),
      m = new Sn({
        transparent: !0,
        depthWrite: !1,
        blending: Tn
      });
    m.positionNode = h, m.scaleNode = xt(a.w, 3).mul(.05).add(.018);
    const u = dt(h.sub(ze)),
      d = U(tt(u, e), 0),
      p = xt(d, 8).mul(9).add(xt(d, 2).mul(.6)).add(.05).mul(Z(i.mul(a.y.mul(3).add(1)).add(a.x.mul(60))).mul(.4).add(.6)).mul(E(-.05, .1, e.y)),
      g = E(0, .1, l).mul(E(1, .85, l)),
      w = St(at().sub(.5)).mul(2),
      f = Z(i.mul(a.x.mul(1.5).add(.6)).add(a.z.mul(40))).mul(.5).add(.5),
      x = _(.35, 1, .12).mul(f.mul(f).mul(1.6).add(.25)).mul(a.y.mul(.8).add(.4)).mul(1.6);
    m.colorNode = x.add(s.mul(.06).mul(p)).mul(this.brightness).mul(N(1, 3, this.night));
    const b = F(1).sub(E(0, .35, w)),
      A = F(1).sub(E(.1, 1, w)).mul(.12);
    m.opacityNode = U(b, A).mul(g), this.material = m, this.sprite = new In(m), this.sprite.count = t, this.sprite.frustumCulled = !1, this.sprite.renderOrder = 5
  }
  update(t) {
    this.time.value = t
  }
  dispose() {
    this.material.dispose()
  }
}
const Go = .55,
  us = Array.from({
    length: 4
  }, (c, t) => {
    const e = Math.sqrt((t + .5) / 4),
      s = t * 2.399963;
    return [e * Math.cos(s), e * Math.sin(s)]
  });

function Oo(c, t) {
  const e = ut(c, .004, .96),
    s = e.mul(e),
    n = F(1).div(e).sub(e).mul(.5),
    o = de(Gt(n.mul(t), 30));
  return F(1).sub(s).div(o.sub(s.div(o)))
}

function Uo(c, t) {
  return F((1 - c * c) / (4 * Math.PI)).div(xt(U(F(1 + c * c).sub(t.mul(2 * c)), 1e-4), 1.5))
}

function ds(c, t, e, s) {
  const n = U(s, _(.001)),
    o = c.sub(e).div(n),
    a = t.div(n),
    i = tt(a, a),
    l = tt(o, a),
    r = tt(o, o).sub(1),
    h = l.mul(l).sub(i.mul(r)),
    m = ve(U(h, 0)),
    u = l.negate().sub(m).div(i),
    d = l.negate().add(m).div(i),
    p = gt(0, h).mul(gt(.001, s.x));
  return {
    length: U(d.sub(U(u, 0)), 0).mul(p),
    out: U(d, 0).mul(p)
  }
}
class qo {
  constructor(t, e, s) {
    y(this, "strength", R(1));
    y(this, "thickness", R(1));
    y(this, "forward", R(1));
    y(this, "interior", R(1));
    y(this, "density", R(5));
    y(this, "sky", R(1));
    y(this, "sun");
    y(this, "sunColour", R(new Ut));
    y(this, "skyUp", R(new Ut));
    y(this, "skyDown", R(new Ut));
    y(this, "shadowMatrix");
    y(this, "shadowDepth");
    y(this, "shadowBias", R(0));
    y(this, "shadowWidth", R(10));
    this.light = t, this.skyLight = e, this.sun = s;
    const n = t.shadow.map;
    if (!(n != null && n.depthTexture)) throw new Error("LeafLight: the sun’s shadow map must exist (render once first)");
    this.shadowMatrix = R(t.shadow.matrix), this.shadowDepth = It(n.depthTexture), this.update()
  }
  update() {
    var o;
    const t = this.light;
    this.sunColour.value.copy(t.color).multiplyScalar(t.intensity);
    const e = this.skyLight;
    this.skyUp.value.copy(e.color).multiplyScalar(e.intensity), this.skyDown.value.copy(e.groundColor).multiplyScalar(e.intensity), this.shadowBias.value = t.shadow.bias;
    const s = t.shadow.camera;
    this.shadowWidth.value = Math.max(.001, s.right - s.left);
    const n = (o = t.shadow.map) == null ? void 0 : o.depthTexture;
    n && this.shadowDepth.value !== n && (this.shadowDepth.value = n)
  }
  material(t, e = {}) {
    return new Wo(this, t, e)
  }
  sunAt(t, e, s) {
    const n = this.shadowMatrix.mul(lt(t, 1)),
      o = n.xyz.div(n.w),
      a = it(o.x, F(1).sub(o.y)),
      i = o.z.add(this.shadowBias),
      l = e.div(this.shadowWidth),
      r = ke(s),
      h = Z(s);
    let m = F(0);
    for (const [d, p] of us) {
      const g = it(r.mul(d).sub(h.mul(p)), h.mul(d).add(r.mul(p))).mul(l);
      m = m.add(this.shadowDepth.sample(a.add(g)).compare(i).r)
    }
    const u = a.x.greaterThan(0).and(a.x.lessThan(1)).and(a.y.greaterThan(0)).and(a.y.lessThan(1)).and(i.lessThan(1));
    return ge(u, m.div(us.length), F(1))
  }
  skyFrom(t) {
    return N(this.skyDown, this.skyUp, t.y.mul(.5).add(.5))
  }
  get sunLight() {
    return this.sunColour
  }
}
class Wo extends oe {
  constructor(t, e, s = {}) {
    super(s), this.leafLight = t, this.tissue = e
  }
  setupLightingModel() {
    return new Xo(this.leafLight, this.tissue)
  }
}
class Xo extends Fn {
  constructor(e, s) {
    super();
    y(this, "passes", null);
    this.leaf = e, this.tissue = s
  }
  through() {
    return this.passes || (this.passes = Oo(this.tissue.colour, this.tissue.thickness.mul(this.leaf.thickness)).toVar()), this.passes
  }
  direct(e, s) {
    super.direct(e, s);
    const n = e.lightColor,
      o = e.reflectedLight.directDiffuse,
      {
        leaf: a,
        tissue: i
      } = this,
      l = this.through(),
      r = e.lightDirection,
      h = Ln,
      m = tt(h, r);
    let u;
    if (i.shape === "flat") {
      const C = js,
        O = tt(C, r);
      u = bt(O).mul(gt(O.mul(tt(C, h)), 0))
    } else u = F(1).sub(m).mul(.5 * .785);
    const d = ut(a.forward.mul(i.forward), 0, 1),
      p = F(1).sub(d).div(Math.PI).add(d.mul(2).mul(Uo(Go, m.negate())));
    o.addAssign(n.mul(l).mul(u).mul(p).mul(a.strength));
    const g = i.mass;
    if (!g) return;
    const w = ut(i.colour, 0, .96),
      f = mt,
      x = a.sun,
      b = ds(f, x, g.centre, g.radii),
      A = b.length,
      S = f.add(x.mul(b.out.add(.12))),
      I = ut(A.mul(.6), .04, .3),
      z = a.sunAt(S, I, i.spin),
      v = ut(w.add(l), .01, .98),
      T = a.density,
      P = T.mul(ve(F(1).sub(v))),
      k = T.sub(P),
      j = v.mul(T).mul(de(P.mul(A).negate())).mul(F(1).sub(de(k.mul(A).negate()))).div(k),
      B = w.mul(F(1).add(m)).add(l.mul(F(1).sub(m))).mul(.5 / Math.PI);
    o.addAssign(a.sunLight.mul(z).mul(j).mul(B).mul(a.interior).mul(a.strength))
  }
  indirect(e) {
    super.indirect(e);
    const {
      leaf: s,
      tissue: n
    } = this, {
      reflectedLight: o
    } = e.context, a = o.indirectDiffuse, i = this.through(), l = dt(ze.sub(mt));
    let r;
    if (n.shape === "flat") {
      const m = Pn;
      r = m.mul(Ns(tt(m, l))).negate()
    } else r = l.negate();
    let h = F(1);
    if (n.mass) {
      const m = ds(mt, r, n.mass.centre, n.mass.radii);
      h = de(s.density.mul(m.length).negate())
    }
    a.addAssign(s.skyFrom(r).mul(i).mul(h).mul(1 / Math.PI).mul(s.sky).mul(s.strength))
  }
}

function Yo(c, t, e, s) {
  const n = new M,
    o = new M,
    a = c.distanceSqToSegment(t, e, n, o);
  return a > s * s ? 1 / 0 : c.origin.distanceTo(n) - Math.sqrt(Math.max(0, s * s - a))
}

function ms(c, t, e, s) {
  const n = c.origin.clone().sub(t),
    o = c.direction,
    a = n.x / e,
    i = n.y / s,
    l = n.z / e,
    r = o.x / e,
    h = o.y / s,
    m = o.z / e,
    u = r * r + h * h + m * m,
    d = a * r + i * h + l * m,
    p = a * a + i * i + l * l - 1,
    g = d * d - u * p;
  if (g < 0) return 1 / 0;
  const w = (-d - Math.sqrt(g)) / u;
  return w > 0 ? w : 1 / 0
}
const $o = [new zt(0, 0), new zt(.06, 0), new zt(-.06, 0), new zt(0, .08), new zt(0, -.08)];

function Zo(c, t) {
  let e = 1 / 0;
  const s = new Is,
    n = new M;
  for (const o of $o) {
    n.set(o.x, o.y, .5).unproject(c), s.origin.copy(c.position), s.direction.copy(n).sub(c.position).normalize();
    for (const r of t.pads) e = Math.min(e, ms(s, r.centre, r.radius, r.height));
    for (const r of t.limbs)
      for (let h = 0; h < r.points.length - 1; h++) {
        const m = Math.max(r.radii[h], r.radii[h + 1]) * 1.2;
        e = Math.min(e, Yo(s, r.points[h], r.points[h + 1], m))
      }
    const a = t.rock,
      i = -a.bottom / 2,
      l = ms(s, new M(0, -i, 0), a.radius, i);
    if (l < 1 / 0) {
      if (s.origin.y + s.direction.y * l <= .05) e = Math.min(e, l);
      else if (s.direction.y < 0) {
        const h = (0 - s.origin.y) / s.direction.y,
          m = s.origin.x + s.direction.x * h,
          u = s.origin.z + s.direction.z * h;
        Math.hypot(m, u) < a.radius && (e = Math.min(e, h))
      }
    }
  }
  return e < 1 / 0 ? e : null
}
const st = [{
    name: "Dawn",
    elevation: 2.2,
    azimuth: -150,
    exposure: .5,
    night: 0
  }, {
    name: "Golden",
    elevation: 6.5,
    azimuth: -140,
    exposure: .36,
    night: 0
  }, {
    name: "Day",
    elevation: 38,
    azimuth: -120,
    exposure: .26,
    night: 0
  }, {
    name: "Dusk",
    elevation: .6,
    azimuth: -135,
    exposure: .65,
    night: 0
  }, {
    name: "Night",
    elevation: 24,
    azimuth: -140,
    exposure: .2,
    night: 1
  }],
  Ko = 1;

function ye(c) {
  const t = new ft(vt(c + "/time")).next(),
    e = [.2, .32, .2, .16, .12];
  let s = 0;
  for (let n = 0; n < st.length; n++)
    if (s += e[n], t < s) return n;
  return st.length - 1
}
const qs = new Set(["seed", "time", "cam", "sun", "clock", "trace", "s", "debug", "dev", "demo"]),
  be = Math.PI / 180;

function Jo(c) {
  if (c == null) return;
  const t = c.trim().toLowerCase(),
    e = st.findIndex(s => s.name.toLowerCase() === t);
  if (e >= 0) return e;
  if (/^\d+$/.test(t) && Number(t) < st.length) return Number(t)
}

function Qo(c) {
  var h;
  const t = new URLSearchParams(c),
    e = Vn(t, qs),
    s = {
      settings: e
    },
    n = (h = t.get("seed") ?? e.get("tree.seed")) == null ? void 0 : h.trim();
  n && (s.seed = n);
  const o = Jo(t.get("time"));
  o !== void 0 && (s.hour = o);
  const a = Fe(t.get("cam"), 3);
  a && a[2] > 0 && (s.camera = {
    yaw: a[0] * be,
    pitch: a[1] * be,
    distance: a[2]
  });
  const i = Fe(t.get("sun"), 2);
  i && (s.sun = {
    elevation: i[0],
    azimuth: i[1]
  });
  const l = Fe(t.get("clock"), 1);
  l && l[0] >= 0 && (s.clock = l[0]);
  const r = Es(t.get("trace"));
  return r !== void 0 && (s.trace = r), s
}

function ta(c, t = []) {
  const e = [
      ["seed", c.seed],
      ["time", st[c.hour].name.toLowerCase()]
    ],
    s = c.camera;
  s && e.push(["cam", [Ct(fe(s.yaw / be)), Ct(s.pitch / be), Ct(s.distance)].join(",")]);
  const n = c.sun;
  n && e.push(["sun", `${Ct(n.elevation)},${Ct(fe(n.azimuth))}`]), c.clock !== null && e.push(["clock", Ct(c.clock, 1)]), c.trace && e.push(["trace", "on"]);
  for (const [o, a] of t) qs.has(o) || e.push([o, a]);
  return jn(e)
}
const Ws = {
  spread: 10,
  base: -10,
  ceiling: .4,
  shoulder: !1,
  shoulderTop: .2,
  shoulderRadius: 2.6,
  shoulderFrom: 7,
  shoulderTo: 6,
  shoulderTurn: 0,
  climb: !0,
  wreath: 14,
  treeBillows: 16,
  treeBillowsHigh: .62,
  treeBillowSize: .45
};

function ea(c, t) {
  const e = new ft(vt(c + "/shoulder")).range(-.35, .35),
    s = Math.atan2(-.97, .26) + e + t.shoulderTurn * Math.PI / 180;
  return [Math.cos(s), Math.sin(s)]
}
const sa = (c, t, e, s) => ({
  seed: c,
  centre: new M(0, 0, 0),
  spread: s.spread,
  base: s.base,
  ceiling: s.ceiling,
  towerCount: 0,
  highCeiling: Math.max(s.ceiling, s.shoulderTop + 3.1),
  highFrom: 4.5,
  shoulder: s.shoulder ? {
    towards: ea(c, s),
    from: s.shoulderFrom,
    to: s.shoulderTo,
    top: s.shoulderTop,
    radius: s.shoulderRadius
  } : void 0,
  clear: [{
    centre: new M(0, -.4, 0),
    radius: 2.4
  }, {
    centre: new M(0, -2, 0),
    radius: 1.3
  }],
  towers: [{
    centre: new M(.3, -5.6, -.2),
    radius: 3.3
  }, ...s.climb ? [{
    centre: new M(t.x * 1.15, -2.3, t.z * 1.15),
    radius: 1.35
  }, {
    centre: new M(t.x * 1.05, t.y - 1.5, t.z * 1.05),
    radius: 1
  }, {
    centre: new M(t.x * .95, t.y - .65, t.z * .95),
    radius: .6
  }] : [], ...e]
});

function na(c, t, e, s) {
  const n = new ft(vt(c + "/wreath")),
    o = Math.atan2(t.y, t.x),
    a = [];
  let i = 0;
  for (const h of e.pads) i = Math.max(i, h.centre.y);
  const l = Math.max(.5, i * s.treeBillowsHigh),
    r = new M;
  for (let h = 0, m = 0; h < 600 && m < s.treeBillows; h++) {
    const u = o + n.range(-1, 1) * n.range(.4, 2.6),
      d = n.range(.9, 3.2),
      p = n.range(.65, 1.3) * s.treeBillowSize;
    r.set(Math.cos(u) * d, n.range(.4, l), Math.sin(u) * d), !e.pads.some(w => {
      const f = (r.x - w.centre.x) / (w.radius + p * .6),
        x = (r.y - w.centre.y) / (w.height + p * .6),
        b = (r.z - w.centre.z) / (w.radius + p * .6);
      return f * f + x * x + b * b < 1
    }) && (a.push({
      centre: r.clone(),
      radius: p
    }), m++)
  }
  for (let h = 0; h < s.wreath; h++) {
    const m = o + n.range(-1, 1) * n.range(.6, 2.2),
      u = n.range(.7, 2.1);
    a.push({
      centre: new M(Math.cos(m) * u, n.range(-.15, .55), Math.sin(m) * u),
      radius: n.range(.32, .62)
    })
  }
  return a
}

function Ye(c) {
  let t = c[0],
    e = -1 / 0;
  for (const s of c) {
    const o = Math.hypot(s.centre.x, s.centre.z) * .6 + s.radius - s.centre.y * 1.2;
    s.radius > .2 && o > e && (e = o, t = s)
  }
  return t.centre.clone()
}

function Xs(c, t, e = 12, s = .8, n = Ws) {
  var P;
  const o = t.tree.pads;
  let a = 1,
    i = 0,
    l = 0;
  const r = [1 / 0, .15, 1 / 0],
    h = [-1 / 0, -1 / 0, -1 / 0];
  for (const k of o) {
    a = Math.max(a, Math.hypot(k.centre[0], k.centre[2]) + k.radius), i = Math.max(i, k.centre[1] + k.height), l = Math.max(l, k.centre[1]);
    for (let j = 0; j < 3; j++) r[j] = Math.min(r[j], k.centre[j] - k.radius), h[j] = Math.max(h[j], k.centre[j] + k.radius)
  }
  r[1] = .15;
  const m = Ye(Ys(t)),
    u = Math.max(m.y + .15, l * n.treeBillowsHigh + .5),
    d = [0, 1, 2].map(k => (r[k] + h[k]) / 2),
    p = [1.3, 1.25, 1.3].map((k, j) => (h[j] - r[j]) / 2 * k),
    g = (k, j, B) => j > u && ((k - d[0]) / p[0]) ** 2 + ((j - d[1]) / p[1]) ** 2 + ((B - d[2]) / p[2]) ** 2 < 1.2,
    w = [];
  for (const k of o) {
    const [j, B, C] = k.centre, O = k.radius * .75;
    w.push([j, B, C], [j, B + k.height * .6, C], [j, B - k.height * .6, C]);
    for (let W = 0; W < 8; W++) {
      const rt = W / 8 * Math.PI * 2;
      w.push([j + Math.cos(rt) * O, B, C + Math.sin(rt) * O])
    }
  }
  const f = ((P = t.tree.limbs[0]) == null ? void 0 : P.points) ?? [];
  for (let k = 0; k + 2 < f.length; k += 3) f[k + 1] > .2 && w.push([f[k], f[k + 1], f[k + 2]]);
  const x = t.cloud.heaps.map(k => ({
      x: k.centre[0],
      y: k.centre[1],
      z: k.centre[2],
      r: k.radius + .35
    })),
    b = 72,
    A = new Float64Array(b),
    S = new Float64Array(b);
  for (let k = 0; k < b; k++) {
    const j = k / b * Math.PI * 2,
      B = Math.sin(j),
      C = Math.cos(j),
      O = -B * e,
      W = -C * e;
    let rt = !1;
    for (const H of x) {
      const J = H.x * B + H.z * C,
        Q = H.x * C - H.z * B,
        ot = H.x - O,
        ht = H.y - s,
        nt = H.z - W;
      ot * ot + ht * ht + nt * nt < (H.r + 1) ** 2 && (rt = !0), J > .25 && Math.abs(Q) < a + H.r && H.y + H.r > -.3 && H.y < i + .5 && !g(H.x, H.y, H.z) && (A[k] += H.r * H.r, S[k] += H.r * H.r * Q)
    }
    if (rt) {
      A[k] -= 1e3;
      continue
    }
    const L = Math.min(s, .2),
      G = Math.max(s, i),
      D = x.filter(H => {
        const J = H.x * B + H.z * C,
          Q = H.x * C - H.z * B;
        return J < a && J > -e && Math.abs(Q) < a + H.r && H.y + H.r > L && H.y - H.r < G
      });
    let q = 0;
    for (const [H, J, Q] of w) {
      const ot = H - O,
        ht = J - s,
        nt = Q - W,
        Et = ot * ot + ht * ht + nt * nt;
      for (const ct of D) {
        const Pt = ((ct.x - O) * ot + (ct.y - s) * ht + (ct.z - W) * nt) / Et;
        if (Pt <= 0 || Pt >= .97) continue;
        const Bt = O + ot * Pt,
          Xt = s + ht * Pt,
          wt = W + nt * Pt;
        if (!((ct.x - Bt) ** 2 + (ct.y - Xt) ** 2 + (ct.z - wt) ** 2 > ct.r * ct.r || g(Bt, Xt, wt))) {
          q++;
          break
        }
      }
    }
    A[k] -= 40 * (q / Math.max(1, w.length))
  }
  const I = Array.from(A, (k, j) => (A[(j + b - 1) % b] + 2 * k + A[(j + 1) % b]) / 4),
    z = Math.max(...I),
    v = I.flatMap((k, j) => k >= z - Math.abs(z) / 12 ? [j] : []),
    T = v[Math.floor(new ft(vt(c + "/aim")).next() * v.length)];
  return {
    look: T / b * Math.PI * 2,
    cloudSide: Math.sign(S[T]) || 1
  }
}

function Ee(c) {
  const t = {};
  for (const [s, n] of Object.entries(c.attributes)) t[s] = {
    array: n.array,
    size: n.itemSize
  };
  const e = c.getIndex();
  return {
    attributes: t,
    index: e ? e.array : null
  }
}

function Be(c) {
  const t = new Wt;
  for (const [e, s] of Object.entries(c.attributes)) t.setAttribute(e, new X(s.array, s.size));
  return c.index && t.setIndex(new X(c.index, 1)), t.computeBoundingSphere(), t
}

function ps(c) {
  const {
    seed: t,
    shape: e
  } = c, s = new uo({
    ...c.tree,
    seed: t
  });
  xo(s.wood, t, s.limbs, s.woodStarts);
  const n = Ye(s.pads),
    o = na(t, new zt(n.x, n.z).normalize(), s, e),
    a = Ae.bake(sa(t, n, o, e)),
    i = new wo({
      ...c.rock,
      seed: t,
      clear: s.params.trunkThickness * 1.6
    }),
    l = {
      seed: t,
      tree: {
        wood: Ee(s.wood),
        needles: s.needles,
        leaves: s.leaves,
        pads: s.pads.map(r => ({
          centre: [r.centre.x, r.centre.y, r.centre.z],
          radius: r.radius,
          height: r.height
        })),
        reach: s.reach,
        trunkThickness: s.params.trunkThickness,
        limbs: s.limbs.map(r => ({
          points: r.points.flatMap(h => [h.x, h.y, h.z]),
          radii: [...r.radii]
        }))
      },
      rock: {
        geometry: Ee(i.geometry),
        vines: Ee(i.vines),
        vineLeaves: i.vineLeaves,
        grass: i.grass,
        moss: i.moss,
        bottom: i.bottom,
        radius: i.params.radius
      },
      cloud: a
    };
  return c.view && (l.aim = Xs(t, l, c.view.distance, c.view.eye, e)), l
}

function Ys(c) {
  return c.tree.pads.map(t => ({
    centre: new M(...t.centre),
    radius: t.radius,
    height: t.height,
    turned: !1,
    growth: 0
  }))
}
const Se = 34;

function $s(c, t, e, s, n) {
  const o = new ft(vt(c + "/view")),
    {
      pitch: a,
      distance: i,
      stand: l
    } = Zs(o, s),
    r = e.aim ?? Xs(c, e, l.distance, l.eye),
    h = r.look + o.range(-.06, .06),
    m = Math.atan(Math.tan(Se * Math.PI / 360) * n) * 180 / Math.PI,
    u = o.range(.38, .68) * m * -r.cloudSide;
  let p = (w => w - 2 * Math.PI * Math.round(w / (2 * Math.PI)))(h - Math.PI - t);
  const g = o.next() < .5 ? -1 : 1;
  return Math.sign(p) !== g && 2 * Math.PI - Math.abs(p) < 3.4 && (p -= Math.sign(p) * 2 * Math.PI), {
    yaw: t + p,
    pitch: a,
    distance: i,
    spin: o.next() < .5 ? -1 : 1,
    sunBeside: u
  }
}

function Zs(c, t) {
  const e = c.range(3, 11),
    s = Math.min(.22, Math.max(-.15, (e - t) * Math.PI / 180)),
    n = c.range(10, 15.5);
  return {
    pitch: s,
    distance: n,
    stand: {
      distance: n * Math.cos(s),
      eye: At.y + n * Math.sin(s)
    }
  }
}

function gs(c, t = ye(c)) {
  const e = new ft(vt(c + "/view"));
  return Zs(e, st[t].elevation).stand
}
const Ks = c => c < .5 ? 4 * c * c * c : 1 - Math.pow(-2 * c + 2, 3) / 2,
  Ft = (c, t, e) => Ks(Math.min(1, Math.max(0, (e - c) / (t - c)))),
  fs = st.filter(c => !c.night).reduce((c, t) => t.elevation < c.elevation ? t : c),
  ws = .45;

function oa(c, t, e, s) {
  const n = Math.min(fs.elevation, t.elevation, e.elevation),
    o = new Ut,
    a = g => {
      const w = c.lightAt(Math.sin(g * Math.PI / 180), o);
      return Math.log(Math.max(1e-6, .2126 * w.r + .7152 * w.g + .0722 * w.b))
    },
    i = g => {
      let w = n,
        f = 90;
      for (let x = 0; x < 24; x++) {
        const b = (w + f) / 2;
        a(b) < g ? w = b : f = b
      }
      return (w + f) / 2
    },
    l = a(n),
    r = Math.max(0, a(t.elevation) - l),
    h = Math.max(0, a(e.elevation) - l),
    m = (1 - ws) * (r / Math.max(1e-6, r + h)),
    u = m + ws,
    d = Math.max(t.exposure, e.exposure, fs.exposure);
  if (s < m) {
    const g = Ft(0, m, s);
    return {
      elevation: i(l + r * (1 - g)),
      night: t.night,
      exposure: t.exposure * Math.pow(d / t.exposure, g)
    }
  }
  if (s < u) {
    const g = Ft(m, u, s);
    return {
      elevation: n,
      night: t.night + (e.night - t.night) * g,
      exposure: d
    }
  }
  const p = Ft(u, 1, s);
  return {
    elevation: i(l + h * p),
    night: e.night,
    exposure: d * Math.pow(e.exposure / d, p)
  }
}
const ue = ["kaze", "mori", "yama", "kumo", "sora", "hoshi", "tsuki", "kawa", "iwa", "hana", "yuki", "ame", "kiri", "mizu", "take", "matsu"],
  At = new M(0, .8, 0),
  ys = .004,
  bs = {
    needles: 1,
    leaves: 2,
    grass: 4,
    vines: 5,
    ivy: 6,
    moss: 7
  };

function xs(c, t) {
  return {
    needles: To(c, t),
    leaves: Po(c, t),
    grass: Io(c, t),
    vines: Ro(c, t),
    ivy: Bo(c, t),
    moss: Fo(c, t)
  }
}
class aa {
  constructor(t, e) {
    y(this, "yaw", .35);
    y(this, "pitch", -.02);
    y(this, "distance", 14);
    y(this, "goal", {
      yaw: .35,
      pitch: -.02,
      distance: 14
    });
    y(this, "idle", 10);
    y(this, "drag", null);
    y(this, "down", t => {
      this.hold || (this.drag = {
        x: t.clientX,
        y: t.clientY
      }, this.idle = 0, this.placed = !1)
    });
    y(this, "move", t => {
      if (!this.drag) return;
      const e = t.clientX - this.drag.x,
        s = t.clientY - this.drag.y;
      this.drag = {
        x: t.clientX,
        y: t.clientY
      }, this.goal.yaw -= e * .005, this.goal.pitch = Math.max(-.45, Math.min(.9, this.goal.pitch + s * .004)), this.idle = 0
    });
    y(this, "up", () => {
      this.drag && (this.drag = null, this.choose())
    });
    y(this, "wheel", t => {
      t.preventDefault(), this.goal.distance = Math.max(5, Math.min(22, this.goal.distance * Math.exp(t.deltaY * .001))), this.idle = 0, this.placed = !1, this.choose()
    });
    y(this, "chosen", null);
    y(this, "onChosen", () => {});
    y(this, "hold", null);
    y(this, "look", new M);
    y(this, "clearance", () => 1 / 0);
    y(this, "still", !1);
    y(this, "placed", !1);
    y(this, "spin", .025);
    y(this, "way", 1);
    y(this, "lift", 0);
    this.camera = t, this.element = e, e.addEventListener("pointerdown", this.down), window.addEventListener("pointermove", this.move), window.addEventListener("pointerup", this.up), e.addEventListener("wheel", this.wheel, {
      passive: !1
    })
  }
  choose(t = this.goal) {
    this.chosen = {
      yaw: t.yaw,
      pitch: t.pitch,
      distance: t.distance
    }, this.onChosen()
  }
  put(t) {
    this.yaw = this.goal.yaw = t.yaw, this.pitch = this.goal.pitch = t.pitch, this.distance = this.goal.distance = t.distance, this.lift = this.liftNeeded(), this.placed = !0, this.choose()
  }
  get resting() {
    return {
      ...this.goal
    }
  }
  update(t) {
    var n;
    this.idle += t, this.hold && (this.yaw = this.goal.yaw = this.hold.yaw, this.pitch = this.goal.pitch = this.hold.pitch, this.distance = this.goal.distance = this.hold.distance, this.idle = 0), !this.drag && this.idle > 4 && !this.still && !this.placed && (this.goal.yaw += t * this.spin * this.way);
    const e = 1 - Math.exp(-t * 6);
    this.yaw += (this.goal.yaw - this.yaw) * e, this.pitch += (this.goal.pitch - this.pitch) * e, this.distance += (this.goal.distance - this.distance) * e;
    const s = this.liftNeeded();
    this.lift += (s - this.lift) * (1 - Math.exp(-t * (s > this.lift ? 8 : 2))), this.place(this.pitch + this.lift), this.camera.lookAt(this.look.copy(At).setY(At.y + (((n = this.hold) == null ? void 0 : n.look) ?? 0)))
  }
  liftNeeded() {
    let t = 0;
    for (; t < 1.3 && (this.place(this.pitch + t), !(this.clearance(this.camera.position) > 1.2)); t += .05);
    return t
  }
  place(t) {
    const e = Math.cos(t);
    this.camera.position.set(At.x + Math.sin(this.yaw) * e * this.distance, At.y + Math.sin(t) * this.distance, At.z + Math.cos(this.yaw) * e * this.distance)
  }
  dispose() {
    this.element.removeEventListener("pointerdown", this.down), window.removeEventListener("pointermove", this.move), window.removeEventListener("pointerup", this.up), this.element.removeEventListener("wheel", this.wheel)
  }
}
const ia = (c, t) => (e, s) => {
    const n = E(.45, -.7, c.distanceAt(e)),
      o = St(e.sub(t.centre).div(t.radii)),
      a = U(E(1, 1.3, o), E(t.low.add(.5), t.low.sub(.3), e.y)),
      i = n.mul(a),
      l = s.mul(.006),
      r = ke(l),
      h = Z(l),
      m = _(e.x.mul(r).sub(e.z.mul(h)), e.y.sub(s.mul(.03)), e.x.mul(h).add(e.z.mul(r))),
      u = E(-1.4, -.2, e.y).mul(F(1).sub(E(3, 4.5, St(e.xz)))),
      d = E(3.5, 6.5, St(e.xz)),
      p = N(N(.5, .32, d), .75, u),
      g = N(N(1.7, 3.2, d), .9, u),
      w = N(1, .45, u);
    return {
      cover: i,
      size: g,
      at: m,
      skin: p,
      thickness: w
    }
  },
  se = class se {
    constructor(t, e) {
      y(this, "air", new Jn({
        altitude: 2.4,
        sun: 10,
        rayleigh: .6
      }));
      y(this, "sunLight", new En("#ffffff", 1));
      y(this, "skyLight", new Bn("#8899bb", "#776655", 1));
      y(this, "clouds");
      y(this, "motes");
      y(this, "light", {
        sun: R(new M(0, 1, 0)),
        colour: R(new M(1, 1, 1))
      });
      y(this, "tree");
      y(this, "treeParams", {
        ...Cs
      });
      y(this, "rockParams", {
        ...me,
        grass: ne() ? me.grass / 3 : me.grass
      });
      y(this, "shape", {
        ...Ws
      });
      y(this, "sunAngles", {
        elevation: 6.5,
        azimuth: -140
      });
      y(this, "raysScale", R(1));
      y(this, "stopDown", .4);
      y(this, "bloomNode", null);
      y(this, "crownClear", {
        centre: R(new M(0, 2, 0)),
        radii: R(new M(3, 2, 3)),
        low: R(.5),
        climb: R(new zt(1, 0))
      });
      y(this, "sculpt");
      y(this, "rock");
      y(this, "group", new Rn);
      y(this, "turntable");
      y(this, "materials", []);
      y(this, "leafLight", null);
      y(this, "plainFoliage");
      y(this, "litFoliage", null);
      y(this, "leavesLit", !1);
      y(this, "stopFrame");
      y(this, "time", Ko);
      y(this, "elapsed", 0);
      y(this, "exposure", R(1));
      y(this, "marchedSize", R(new zt(1, 1)));
      y(this, "seed");
      y(this, "onReady", () => {});
      y(this, "untraced", new Gn);
      y(this, "traced", It(this.untraced));
      y(this, "tracedMix", R(0));
      y(this, "headroom", R(2.5));
      y(this, "fade", R(1));
      y(this, "traceGain", R(1.3));
      y(this, "bark", kt);
      y(this, "vines", qt);
      y(this, "grass", Os);
      y(this, "trace", null);
      y(this, "tracing", !1);
      y(this, "onTrace", () => {});
      y(this, "lens", (() => {
        const t = new no(32);
        return t.aperture.value = .22, t.cap.value = .018, t
      })());
      y(this, "focusShift", 0);
      y(this, "aperture", .22);
      y(this, "focusAim", 14);
      y(this, "focusNow", 14);
      y(this, "focusIn", 0);
      y(this, "onMarched", () => {});
      y(this, "sunScreen", R(new zt(.5, .5)));
      y(this, "aspect", R(1));
      y(this, "baseExposure", .36);
      y(this, "rays", R(0));
      y(this, "disposeHistory", () => {});
      y(this, "lastLook", new M);
      y(this, "lastEye", new M);
      y(this, "viewProjection", new We);
      y(this, "grower", null);
      y(this, "growing", 0);
      y(this, "crownFrom", null);
      y(this, "crownTo", {
        centre: new M,
        radii: new M,
        low: 0
      });
      y(this, "director", null);
      y(this, "travel", null);
      y(this, "onTime", () => {});
      y(this, "sunTurned", !1);
      this.stage = t;
      const {
        scene: s,
        camera: n,
        renderer: o,
        canvas: a
      } = t;
      this.seed = e, o.shadowMap.enabled = !0, o.shadowMap.type = Nn, n.fov = Se, n.near = .1, n.far = 800, n.updateProjectionMatrix(), s.background = new Ut(0, 0, 0), s.add(this.group, this.sunLight, this.sunLight.target, this.skyLight);
      const i = this.sunLight.shadow;
      i.mapSize.set(2048, 2048), i.camera.left = -5, i.camera.right = 5, i.camera.top = 5, i.camera.bottom = -5, i.camera.near = 1, i.camera.far = 40, i.bias = -5e-4, i.normalBias = .02, i.radius = 3, this.sunLight.castShadow = !0, this.sunLight.target.position.copy(At), this.plainFoliage = xs(this.light, null);
      const l = this.plainFoliage;
      this.materials = [zo(), l.needles, l.leaves, _o(), l.grass, l.vines, l.ivy, l.moss], this.grow(e), this.motes = new Ho(260, this.light.sun, this.light.colour), s.add(this.motes.sprite), this.clouds = new Kn(ia(this.sculpt, this.crownClear), {
        steps: 140,
        reach: 90,
        hazeCentre: new M(0, .5, 0),
        hazeRadius: 12,
        nearStep: .25,
        grow: .035
      }), this.clouds.haze.value = .001, this.clouds.fog.value = .04, this.clouds.fogBase.value = -4, this.clouds.fogTop.value = 1.2, this.clouds.floor.value = -10, this.clouds.crown.value = .5, this.fitBounds(), this.fitCrown(), this.clouds.onReady = () => this.onReady(), this.turntable = new aa(n, a), this.turntable.clearance = h => this.sculpt.clearance(h), this.setTime(this.time), this.turntable.update(1), o.render(s, n), o.backend.isWebGPUBackend && !ne() && this.sunLight.shadow.map && (this.leafLight = new qo(this.sunLight, this.skyLight, this.light.sun), this.litFoliage = xs(this.light, this.leafLight), this.setLeafLight(!0)), this.compose(), this.stopFrame = t.onFrame(h => this.frame(h))
    }
    compose() {
      const {
        camera: t
      } = this.stage;
      this.stage.setPost(e => {
        const s = e.getTextureNode("output"),
          n = e.getTextureNode("depth"),
          o = new Cn(1, 1, {
            type: _n
          }),
          a = this.stage.renderer,
          i = _t(Qn(n, a.samples), null, null, {
            resolutionScale: .5,
            type: On
          }),
          l = _t(this.clouds.march(i, t, this.sunLight, It(o.texture)), null, null, {
            resolutionScale: .5
          });
        let r = !1;
        this.onMarched = () => {
          const D = l.renderTarget;
          if (!(!D || D.width < 2)) {
            if (this.marchedSize.value.set(D.width, D.height), o.width !== D.width || o.height !== D.height) {
              o.setSize(D.width, D.height), a.initRenderTarget(o), r = !1, this.clouds.settle.value = 0;
              return
            }
            r && a.copyTextureToTexture(D.texture, o.texture), r = !0
          }
        }, this.disposeHistory = () => o.dispose();
        const h = it(at().x.mul(2).sub(1), F(1).sub(at().y.mul(2))),
          m = R(t.projectionMatrixInverse).mul(lt(h, 1, 1)),
          u = R(t.matrixWorld).mul(lt(m.xyz.div(m.w), 0)).xyz.normalize(),
          d = to(n, a.samples, t),
          p = ss(l, i, t, this.marchedSize, d.near),
          g = pe(() => {
            const D = p.toVar();
            return Ht(d.farShare.greaterThan(0).and(d.farShare.lessThan(1)), () => {
              D.assign(ss(l, i, t, this.marchedSize, d.far, !0))
            }), D
          })(),
          w = F(1).sub(d.skyShare),
          f = F(1).sub(d.farShare),
          x = d.farShare.sub(d.skyShare),
          b = ge(w.greaterThan(.001), f.mul(p.a).add(x.mul(g.a)).div(U(w, .001)), g.a),
          A = N(s.rgb, this.traced.sample(at()).rgb.mul(this.traceGain), this.tracedMix.mul(w)),
          S = _t(lt(this.air.skyAt(u, !0), 1), null, null, {
            resolutionScale: .5
          }).rgb,
          I = _t(lt(A.mul(b).add(p.rgb.mul(f)).add(g.rgb.mul(d.farShare)).add(S.mul(g.a).mul(d.skyShare)).mul(this.exposure), g.a.mul(d.skyShare))),
          z = I.rgb,
          v = Dn(lt(z, 1), .18, .45, 1.4);
        this.bloomNode = v;
        const T = F(1).sub(E(.02, .45, at().sub(this.sunScreen).mul(it(this.aspect, 1)).length())),
          P = n.sample(at()).r.greaterThanEqual(.99999),
          k = z.sub(1.1).max(0).mul(ge(P, T, F(0))),
          j = _t(lt(k, 1), null, null, {
            resolutionScale: .5
          }),
          B = ro(j, {
            center: this.sunScreen,
            weight: F(.9),
            decay: F(.965),
            count: Ot(48),
            exposure: F(.05)
          }).rgb.mul(this.rays.mul(this.raysScale)),
          C = _t(lt(z.add(v.rgb).add(B), 1)),
          O = this.lens.through(C, n),
          W = this.air.stars(u).mul(I.a).mul(this.exposure),
          rt = at().sub(.5),
          L = F(1).sub(rt.dot(rt).mul(.9)),
          G = O.rgb.add(W).mul(L);
        return this.stage.hdr ? lt(Hn(G.div(this.headroom), F(1)).mul(this.headroom).mul(this.fade), 1) : lt(G.mul(this.fade), 1)
      })
    }
    async setTraced(t) {
      var e;
      if (this.tracing = t, this.turntable.still = t, !t) {
        this.tracedMix.value = 0, this.traced.value = this.untraced, (e = this.trace) == null || e.frame(!0, this.stage.camera), this.onTrace(null);
        return
      }
      if (!this.trace) {
        const {
          BonsaiTrace: s
        } = await Bs(async () => {
          const {
            BonsaiTrace: n
          } = await import("./trace-Cv7EjIhL.js");
          return {
            BonsaiTrace: n
          }
        }, __vite__mapDeps([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15]));
        if (!this.tracing || this.trace) return;
        if (this.trace = s.create(this.stage.renderer, n => {
            this.tracing && this.onTrace(n)
          }), !this.trace) {
          this.onTrace({
            stage: "failed",
            samples: 0,
            of: 0,
            detail: "no WebGPU"
          });
          return
        }
        this.trace.onBark = () => this.retrace()
      }
      this.retrace()
    }
    retrace() {
      const t = this.trace;
      !t || !this.tracing || this.travel || t.show(this.group).then(e => {
        !e || t !== this.trace || !this.tracing || this.travel || (t.relight(this.sunLight, this.skyLight, this.air), t.retissue(this.traceLeafLight()), t.build(this.stage.camera))
      })
    }
    traceLeafLight() {
      const t = this.leafLight;
      return !t || !this.leavesLit ? null : {
        strength: t.strength.value,
        thickness: t.thickness.value,
        forward: t.forward.value
      }
    }
    grow(t) {
      this.seed = t, this.apply(ps(this.growInput(t)))
    }
    growInput(t) {
      return {
        seed: t,
        tree: {
          ...this.treeParams
        },
        rock: {
          ...this.rockParams
        },
        shape: {
          ...this.shape
        }
      }
    }
    apply(t) {
      this.seed = t.seed;
      for (const b of [...this.group.children]) this.group.remove(b), b instanceof Zt && b.geometry.dispose();
      const [e, s, n, o, a, i, l, r] = this.materials;
      this.tree = {
        pads: Ys(t),
        reach: t.tree.reach,
        trunkThickness: t.tree.trunkThickness,
        limbs: t.tree.limbs.map(b => {
          const A = [];
          for (let S = 0; S < b.points.length; S += 3) A.push(new M(b.points[S], b.points[S + 1], b.points[S + 2]));
          return {
            points: A,
            radii: b.radii
          }
        })
      }, this.rock = {
        bottom: t.rock.bottom,
        radius: t.rock.radius
      }, this.sculpt || (this.sculpt = new Ae), this.sculpt.apply(t.cloud), this.fitBounds(), this.fitCrown(!!this.travel), this.travel || queueMicrotask(() => this.retrace());
      const h = new Zt(Be(t.tree.wood), e),
        m = new Zt(Be(t.rock.geometry), o),
        u = new Zt(Be(t.rock.vines), i);
      h.name = "wood", m.name = "rock", u.name = "vines";
      const d = (b, A) => (b.name = A, b);
      for (const b of [h, m, u]) b.castShadow = !0, b.receiveShadow = !0;
      const p = hs(),
        g = hs(5, .6),
        w = Ao(),
        f = So(),
        x = Lo();
      this.group.add(h, m, u, d(te(p, t.tree.needles, s), "needles"), d(te(x, t.tree.leaves, n), "leaves"), d(te(w, t.rock.grass, a), "grass"), d(te(f, t.rock.vineLeaves, l), "ivy"), d(te(g, t.rock.moss, r), "moss")), p.dispose(), g.dispose(), w.dispose(), f.dispose(), x.dispose()
    }
    growAway(t, e, s) {
      this.grower || (this.grower = new Worker(new URL("./grow.worker-DhzNvf_O.js", import.meta.url), {
        type: "module"
      }));
      const n = ++this.growing,
        o = {
          ...this.growInput(t),
          view: s
        };
      this.grower.onmessage = a => {
        a.data.id === n && e(a.data.grown)
      }, this.grower.onerror = () => e(ps(o)), this.grower.postMessage({
        ...o,
        id: n
      })
    }
    fitBounds() {
      if (!this.clouds) return;
      const {
        lo: t,
        hi: e
      } = this.sculpt.extent();
      t.min(new M(-7, -3, -7)), e.max(new M(7, 4.5, 7)), this.clouds.setBounds(t, e)
    }
    climbUnder() {
      return Ye(this.tree.pads)
    }
    easeCrown(t) {
      const e = this.crownClear,
        s = this.crownTo,
        n = this.crownFrom;
      if (!n || t >= 1) {
        e.centre.value.copy(s.centre), e.radii.value.copy(s.radii), e.low.value = s.low, t >= 1 && (this.crownFrom = null);
        return
      }
      e.centre.value.lerpVectors(n.centre, s.centre, t), e.radii.value.lerpVectors(n.radii, s.radii, t), e.low.value = n.low + (s.low - n.low) * t
    }
    fitCrown(t = !1) {
      const e = this.crownClear;
      this.crownFrom = t ? {
        centre: e.centre.value.clone(),
        radii: e.radii.value.clone(),
        low: e.low.value
      } : null, this.fitCrownTo(), this.easeCrown(t ? 0 : 1)
    }
    fitCrownTo() {
      const t = this.crownTo,
        e = this.climbUnder();
      let s = 0;
      for (const a of this.tree.pads) s = Math.max(s, a.centre.y);
      t.low = Math.max(e.y + .15, s * this.shape.treeBillowsHigh + .5), this.crownClear.climb.value.set(e.x, e.z).normalize();
      const n = new M(1 / 0, .15, 1 / 0),
        o = new M(-1 / 0, -1 / 0, -1 / 0);
      for (const a of this.tree.pads) n.min(a.centre.clone().subScalar(a.radius)), o.max(a.centre.clone().addScalar(a.radius));
      n.y = .15, t.centre.addVectors(n, o).multiplyScalar(.5), t.radii.subVectors(o, n).multiplyScalar(.5).multiply(new M(1.3, 1.25, 1.3))
    }
    another() {
      const t = ue.indexOf(this.seed),
        e = ue[(t + 1 + Math.floor(Math.random() * (ue.length - 1))) % ue.length],
        s = e === this.seed ? `${e}-${Date.now()%1e3}` : e;
      return this.travelTo(s), s
    }
    travelTo(t, e = {}) {
      var a;
      if (this.travel) return;
      const s = this.turntable,
        n = e.hour ?? ye(t),
        o = {
          seed: t,
          t: 0,
          come: 0,
          from: {
            yaw: s.yaw,
            pitch: s.pitch,
            distance: s.distance,
            look: ((a = s.hold) == null ? void 0 : a.look) ?? 0
          },
          to: null,
          aimed: 0,
          ready: e.place ?? null,
          applied: !1,
          view: e.view ?? null,
          light: {
            from: {
              elevation: this.sunAngles.elevation,
              azimuth: this.sunAngles.azimuth,
              exposure: this.baseExposure,
              night: this.air.night.value
            },
            to: {
              ...st[n],
              ...e.light
            },
            time: n
          }
        };
      this.travel = o, this.time = o.light.time, this.onTime(o.light.time), e.place || this.growAway(t, i => {
        o.ready = i
      }, gs(t, n))
    }
    growAhead(t, e = ye(t)) {
      return new Promise(s => this.growAway(t, s, gs(t, e)))
    }
    putHidden(t) {
      this.apply(t), this.comeIn(0)
    }
    comeIn(t) {
      const s = this.rock.bottom - .5;
      $.reveal.value = t < .32 ? s + (.4 - s) * Ft(0, .32, t) : 1e5, $.grown.value = t < .22 ? 0 : (this.tree.reach + Ge) * Ft(.22, 1, t), t >= 1 && ($.grown.value = 1e5, $.reveal.value = 1e5)
    }
    get pictureAspect() {
      return this.stage.camera.aspect
    }
    stepTravel(t) {
      var w;
      const e = this.travel;
      if (!e) return;
      const s = this.turntable;
      e.t += Math.min(t, 1 / 20);
      const {
        OUT: n,
        IN: o
      } = se, {
        from: a
      } = e, i = Math.min(1, (Math.min(e.t, n) + e.come) / (n + o));
      if (!e.to && e.ready) {
        const f = e.view ?? $s(e.seed, a.yaw, e.ready, e.light.to.elevation, this.stage.camera.aspect),
          x = 180 / Math.PI,
          b = e.light.from.azimuth,
          S = (I => I - 360 * Math.round(I / 360))(b - (a.yaw + Math.PI) * x);
        e.light.to.azimuth = b + (f.yaw - a.yaw) * x + (f.sunBeside - S), e.to = f, e.aimed = i, this.sunTurned = !0
      }
      const l = e.to ? Ks(Math.min(1, (i - e.aimed) / Math.max(1e-6, 1 - e.aimed))) : 0,
        r = e.light,
        h = (f, x) => f + (x - f) * l;
      if (this.sunAngles.azimuth = h(r.from.azimuth, r.to.azimuth), r.from.night !== r.to.night) {
        const f = oa(this.air, r.from, r.to, i);
        this.sunAngles.elevation = f.elevation, this.air.night.value = f.night, this.setSun(f.elevation, this.sunAngles.azimuth, f.exposure)
      } else this.sunAngles.elevation = h(r.from.elevation, r.to.elevation), this.air.night.value = h(r.from.night, r.to.night), this.setSun(this.sunAngles.elevation, this.sunAngles.azimuth, h(r.from.exposure, r.to.exposure));
      const m = e.to ?? {
          ...a
        },
        u = Math.sin(Math.PI * l);
      s.hold = {
        yaw: a.yaw + (m.yaw - a.yaw) * l,
        pitch: a.pitch + (m.pitch - a.pitch) * l + .1 * u,
        distance: a.distance + (m.distance - a.distance) * l + 2 * u,
        look: a.look + ((m.look ?? 0) - a.look) * l
      };
      const d = .4,
        p = this.rock.bottom - .5;
      if (e.t < n) {
        const f = e.t / n;
        $.grown.value = (this.tree.reach + Ge) * (1 - Ft(0, .55, f)), $.reveal.value = f < .4 ? 1e5 : d + (p - d) * Ft(.4, 1, f);
        return
      }
      if (!e.applied) {
        if ($.grown.value = 0, $.reveal.value = p, !e.ready) return;
        e.applied = !0, this.apply(e.ready), e.ready = null, $.reveal.value = this.rock.bottom - .5, this.sculpt.morph.value = 0;
        return
      }
      e.come += Math.min(t, 1 / 20);
      const g = Math.min(1, e.come / o);
      this.sculpt.morph.value = Ft(0, .75, g), this.easeCrown(this.sculpt.morph.value), this.comeIn(g), g >= 1 && (this.sculpt.morph.value = 1, this.easeCrown(1), s.hold = null, s.way = ((w = e.to) == null ? void 0 : w.spin) ?? 1, this.travel = null, this.sunAngles.elevation = r.to.elevation, this.sunAngles.azimuth = r.to.azimuth, this.air.night.value = r.to.night, this.setSun(r.to.elevation, r.to.azimuth, r.to.exposure), this.retrace(), e.to && s.choose(e.to))
    }
    setTime(t) {
      this.time = t;
      const e = st[t];
      this.sunAngles.elevation = e.elevation, this.sunTurned || (this.sunAngles.azimuth = e.azimuth), this.air.night.value = e.night, this.setSun(e.elevation, this.sunAngles.azimuth, e.exposure)
    }
    setSun(t, e, s = this.baseExposure) {
      var h;
      const n = t * Math.PI / 180,
        o = e * Math.PI / 180,
        a = new M(Math.cos(n) * Math.sin(o), Math.sin(n), Math.cos(n) * Math.cos(o)).normalize();
      this.air.sun.value.copy(a), this.light.sun.value.copy(a), this.clouds.sun.value.copy(a);
      const i = this.air.sunLight(new Ut),
        {
          up: l,
          round: r
        } = this.air.ambient();
      this.sunLight.color.copy(i).multiplyScalar(.55), this.sunLight.position.copy(At).addScaledVector(a, 15), this.skyLight.color.copy(l).multiplyScalar(1.6), this.skyLight.groundColor.copy(r).multiplyScalar(.9).add(i.clone().multiplyScalar(.05 * Math.max(a.y, .05))), this.light.colour.value.set(i.r, i.g, i.b).multiplyScalar(.12), this.clouds.sunColour.value.set(i.r, i.g, i.b).multiplyScalar(.32), this.clouds.skyUp.value.set(l.r, l.g, l.b).multiplyScalar(1.3), this.clouds.skyRound.value.set(r.r, r.g, r.b), this.clouds.horizon.value.set(r.r, r.g, r.b).multiplyScalar(1.05), this.exposure.value = s, (h = this.leafLight) == null || h.update(), this.motes.night.value = this.air.night.value, this.trace && this.tracing && !this.travel && this.trace.relight(this.sunLight, this.skyLight, this.air) && this.trace.restartLit(), this.baseExposure = s
    }
    exposureNow() {
      return this.baseExposure
    }
    get hour() {
      return this.time
    }
    get pictureExposure() {
      return this.travel ? this.travel.light.to.exposure : this.baseExposure
    }
    set pictureExposure(t) {
      this.setSun(this.sunAngles.elevation, this.sunAngles.azimuth, t)
    }
    relight() {
      this.setSun(this.sunAngles.elevation, this.sunAngles.azimuth)
    }
    placeSun(t, e) {
      this.sunAngles.elevation = t, this.sunAngles.azimuth = e, Math.abs(fe(e - st[this.time].azimuth)) > .001 && (this.sunTurned = !0), this.relight()
    }
    placeCamera(t) {
      this.turntable.put(t)
    }
    get placedCamera() {
      return this.travel ? this.view.camera : this.turntable.chosen
    }
    get view() {
      const t = this.travel;
      if (t) return {
        seed: t.seed,
        hour: t.light.time,
        camera: t.to ? {
          yaw: t.to.yaw,
          pitch: t.to.pitch,
          distance: t.to.distance
        } : null,
        sun: t.to ? {
          elevation: t.light.to.elevation,
          azimuth: t.light.to.azimuth
        } : null
      };
      const {
        yaw: e,
        pitch: s,
        distance: n
      } = this.turntable.resting;
      return {
        seed: this.seed,
        hour: this.time,
        camera: {
          yaw: e,
          pitch: s,
          distance: n
        },
        sun: {
          ...this.sunAngles
        }
      }
    }
    get pathTraced() {
      return this.tracing
    }
    get clock() {
      return this.elapsed
    }
    set clock(t) {
      this.elapsed = t, this.clouds.age.value = t, this.air.cirrusDrift.value = t * ys
    }
    setLeafLight(t) {
      const e = t && this.litFoliage ? this.litFoliage : this.plainFoliage;
      this.leavesLit = e === this.litFoliage;
      for (const s of Object.keys(bs)) this.materials[bs[s]] = e[s];
      for (const s of this.group.children) {
        const n = e[s.name];
        n && s instanceof Zt && (s.material = n)
      }
    }
    get leafLit() {
      return this.leavesLit
    }
    set leafLit(t) {
      this.setLeafLight(t)
    }
    allMaterials() {
      const t = new Set(this.materials);
      for (const e of [this.plainFoliage, this.litFoliage])
        if (e)
          for (const s of Object.values(e)) t.add(s);
      return t
    }
    get hdr() {
      return this.stage.hdr
    }
    get changing() {
      return this.travel !== null
    }
    screenshot() {
      const t = this.stage.onFrame(() => {
        t(), queueMicrotask(() => {
          const e = document.createElement("a");
          e.download = `bonsai-${this.seed}.png`, e.href = this.stage.canvas.toDataURL("image/png"), e.click()
        })
      })
    }
    regrow() {
      this.grow(this.seed)
    }
    frame(t) {
      var u;
      this.elapsed += t, this.stepTravel(t), (u = this.director) == null || u.call(this, t), this.turntable.update(t), this.clouds.update(t), this.air.cirrusDrift.value += t * ys, qt.calm.value += ((this.tracing ? 1 : 0) - qt.calm.value) * (1 - Math.exp(-t * 3)), this.motes.update(this.elapsed);
      for (const d of this.allMaterials()) Do(d, this.elapsed);
      const e = this.stage.camera;
      this.clouds.lastViewProjection.value.copy(this.viewProjection), e.updateMatrixWorld(), this.viewProjection.multiplyMatrices(e.projectionMatrix, e.matrixWorldInverse);
      const s = e.getWorldDirection(new M),
        n = s.angleTo(this.lastLook),
        o = e.position.distanceTo(this.lastEye) / Math.max(e.position.length(), 1);
      this.lastLook.copy(s), this.lastEye.copy(e.position);
      const a = (n + o) * (this.marchedSize.value.y / .6);
      if (this.clouds.settle.value = .9 * Math.max(0, Math.min(1, 1 - a / 40)), this.onMarched(), this.trace && this.tracing) {
        const d = n + o > 1e-5 || !!this.travel;
        !this.travel && this.trace.retissue(this.traceLeafLight()) && this.trace.restartMaterials(), this.travel || this.trace.frame(d, e);
        const p = this.trace.view.texture;
        p && (this.traced.value = p), this.tracedMix.value = d ? 0 : this.trace.view.mix
      }
      this.focusIn -= t, this.focusIn <= 0 && this.tree && (this.focusIn = .1, this.focusAim = Zo(e, {
        limbs: this.tree.limbs,
        pads: this.tree.pads,
        rock: this.rock
      }) ?? e.position.distanceTo(At)), this.focusNow += (this.focusAim - this.focusNow) * (1 - Math.exp(-t / .18));
      const i = Math.max(1, this.focusNow + this.focusShift);
      this.lens.focus.value = i, this.lens.aperture.value = this.aperture * (i / 14), this.lens.follow(e, this.stage.renderer.domElement.height);
      const l = this.air.sun.value.clone().multiplyScalar(500).add(e.position).project(e);
      this.sunScreen.value.set(l.x * .5 + .5, .5 - l.y * .5), this.aspect.value = e.aspect;
      const r = e.getWorldDirection(new M).dot(this.air.sun.value),
        h = Math.max(Math.abs(l.x), Math.abs(l.y)),
        m = Math.max(0, r);
      this.exposure.value = this.baseExposure * (1 - this.stopDown * m * m), this.rays.value = .45 * Math.max(0, Math.min(1, r * 3)) * (1 - Math.max(0, Math.min(1, (h - 1) / .8)))
    }
    dispose() {
      var t, e;
      this.stopFrame(), this.turntable.dispose(), (t = this.grower) == null || t.terminate(), (e = this.trace) == null || e.dispose();
      for (const s of this.allMaterials()) s.dispose();
      this.motes.dispose(), this.clouds.dispose(), this.sculpt.dispose(), this.disposeHistory(), this.air.dispose()
    }
  };
y(se, "OUT", 2.4), y(se, "IN", 3.8);
let Oe = se;
const Js = "codevember.bonsai.hdr",
  ra = () => typeof navigator < "u" && "gpu" in navigator && !ne();

function ca(c, t, {
  regrow: e,
  relight: s
}) {
  const n = c.treeParams;
  t.section("scene", "Tree", !0).bind(c, "seed", {
    id: "seed",
    doc: "Any word: the same word grows the same tree",
    change: e
  }).bind(n, "height", {
    range: {
      min: 1.5,
      max: 5,
      step: .05
    },
    doc: "How tall, to the crown’s top",
    change: e
  }).bind(n, "trunkThickness", {
    label: "trunk",
    range: {
      min: .1,
      max: .7,
      step: .01
    },
    doc: "The trunk’s radius at its foot",
    change: e
  }).bind(n, "tapering", {
    range: {
      min: 0,
      max: 1,
      step: .01
    },
    doc: "How fast the limbs thin, barely (0) to a point (1)",
    change: e
  }).bind(n, "branchTwist", {
    label: "twist",
    range: {
      min: 0,
      max: 4,
      step: .05
    },
    doc: "Turns the bark’s ridges make up the trunk",
    change: e
  }).bind(n, "gnarliness", {
    range: {
      min: 0,
      max: 1,
      step: .01
    },
    doc: "How crooked the wood is",
    change: e
  }).bind(n, "gravityBend", {
    label: "sag",
    range: {
      min: 0,
      max: 1,
      step: .01
    },
    doc: "How far limbs dip under their weight before turning up",
    change: e
  }).bind(n, "lean", {
    range: {
      min: 0,
      max: 1.5,
      step: .01
    },
    doc: "How far the trunk sweeps side to side (its S)",
    change: e
  }).bind(n, "branches", {
    range: {
      min: 2,
      max: 12,
      step: 1
    },
    doc: "Limbs off the trunk",
    change: e
  }).bind(n, "depth", {
    range: {
      min: 1,
      max: 4,
      step: 1
    },
    doc: "Levels of limbs below the trunk",
    change: e
  }).bind(n, "padSize", {
    label: "pads",
    range: {
      min: .3,
      max: 2,
      step: .01
    },
    doc: "The foliage pads’ size",
    change: e
  }).bind(n, "autumn", {
    range: {
      min: 0,
      max: 1,
      step: .01
    },
    doc: "How many pads have turned (maple leaves among the needles)",
    change: e
  });
  const o = c.bark;
  t.section("scene", "Bark").uniform(o.weather, "weathered", {
    min: 0,
    max: 2,
    step: .01
  }, {
    doc: "How far the bark has weathered to silver"
  }).uniform(o.lichen, "lichen", {
    min: 0,
    max: 1,
    step: .01
  }, {
    doc: "Pale crusts of lichen on the weathered bark"
  }).uniform(o.depth, "depth", {
    min: 0,
    max: .2,
    step: .005
  }, {
    doc: "How deep the grooves between the strips sink, close up"
  }).uniform(o.relief, "relief", {
    min: 0,
    max: 3,
    step: .05
  }, {
    doc: "How strongly the bark’s strips and fibres catch the light"
  }).uniform(o.bend, "wander", {
    min: 0,
    max: 2,
    step: .05
  }, {
    doc: "How far the bark’s pattern is bent and stretched from place to place, so it never comes round the same"
  });
  const a = c.rockParams;
  t.section("scene", "Rock").bind(a, "radius", {
    range: {
      min: 1,
      max: 4,
      step: .05
    },
    doc: "The top’s half-width",
    change: e
  }).bind(a, "depth", {
    range: {
      min: .3,
      max: 2,
      step: .01
    },
    doc: "How far it hangs below its top, × its radius",
    change: e
  }).bind(a, "roughness", {
    range: {
      min: 0,
      max: 1.5,
      step: .01
    },
    doc: "Lumps, broken faces and ledges",
    change: e
  }).bind(a, "vines", {
    range: {
      min: 0,
      max: 60,
      step: 1
    },
    doc: "Strands of ivy over the rim, clinging down the face and hanging from under it (each with its side shoots)",
    change: e
  }).uniform(c.vines.sway, "ivy sway", {
    min: 0,
    max: 3,
    step: .05
  }, {
    doc: "How far the hanging ivy sways in the breeze (0 still); it settles while the picture’s traced"
  }).bind(a, "grass", {
    range: {
      min: 0,
      max: 3e4,
      step: 100
    },
    doc: "Grass tufts tried over the top (in patches: about 70% of them grow), each a few blades",
    change: e
  }).uniform(c.grass.sway, "grass sway", {
    min: 0,
    max: 3,
    step: .05
  }, {
    doc: "How far the grass sways in the breeze (0 still); it settles while the picture’s traced"
  });
  const i = c.shape;
  t.section("scene", "Cloud shape").bind(i, "spread", {
    range: {
      min: 4,
      max: 16,
      step: .1
    },
    doc: "How wide the cloud’s body spreads",
    change: e
  }).bind(i, "base", {
    range: {
      min: -16,
      max: -4,
      step: .1
    },
    doc: "Its flat base (height)",
    change: e
  }).bind(i, "ceiling", {
    range: {
      min: -3,
      max: 3,
      step: .05
    },
    doc: "How high its heaps climb round the rock",
    change: e
  }).bind(i, "climb", {
    label: "climb into limb",
    doc: "Heaps climbing the rock’s side into the lowest limb",
    change: e
  }).bind(i, "wreath", {
    label: "wreath",
    range: {
      min: 0,
      max: 40,
      step: 1
    },
    doc: "Billows round the trunk’s foot",
    change: e
  }).bind(i, "treeBillows", {
    label: "in the tree",
    range: {
      min: 0,
      max: 60,
      step: 1
    },
    doc: "Billows in the gaps between the pads",
    change: e
  }).bind(i, "treeBillowsHigh", {
    label: "reach",
    range: {
      min: .1,
      max: 1,
      step: .01
    },
    doc: "How high the billows in the tree go, × the crown’s top",
    change: e
  }).bind(i, "treeBillowSize", {
    label: "billow size",
    range: {
      min: .15,
      max: 1.2,
      step: .01
    },
    doc: "How big the billows in the tree are",
    change: e
  }).bind(i, "shoulder", {
    doc: "The cloud heaping up on one side (off: it read as a wall)",
    change: e
  }).bind(i, "shoulderTop", {
    label: "shoulder top",
    range: {
      min: -4,
      max: 6,
      step: .05
    },
    doc: "How high the shoulder climbs",
    change: e
  }).bind(i, "shoulderRadius", {
    label: "shoulder size",
    range: {
      min: 1,
      max: 5,
      step: .05
    },
    doc: "Its heaps’ size at its root",
    change: e
  }).bind(i, "shoulderFrom", {
    label: "shoulder out",
    range: {
      min: 3,
      max: 12,
      step: .1
    },
    doc: "How far out it’s rooted",
    change: e
  }).bind(i, "shoulderTo", {
    label: "shoulder lean",
    range: {
      min: 3,
      max: 12,
      step: .1
    },
    doc: "How far out its top leans to",
    change: e
  }).bind(i, "shoulderTurn", {
    label: "shoulder turn",
    range: {
      min: -180,
      max: 180,
      step: 1
    },
    doc: "Its bearing, degrees off behind-right of the first view",
    change: e
  });
  const l = c.clouds;
  t.section("light", "Cloud look", !0).uniform(l.density, "density", {
    min: .5,
    max: 30,
    step: .1
  }, {
    doc: "How dense the cloud is: soft (low) or solid"
  }).uniform(l.floor, "dark below", {
    min: -16,
    max: 0,
    step: .1
  }, {
    doc: "Where the cloud is darkest (its base, height)"
  }).uniform(l.crown, "bright above", {
    min: -4,
    max: 6,
    step: .1
  }, {
    doc: "Where the sky lights it fully (height)"
  }), t.section("light", "Fog & shafts").uniform(l.fog, "fog", {
    min: 0,
    max: .2,
    step: .001
  }, {
    doc: "Fog lying round the rock, in banks"
  }).uniform(l.fogBase, "fog base", {
    min: -8,
    max: 2,
    step: .05
  }, {
    doc: "The fog band’s bottom (height)"
  }).uniform(l.fogTop, "fog top", {
    min: -2,
    max: 6,
    step: .05
  }, {
    doc: "The fog band’s top (height)"
  }).uniform(l.haze, "haze", {
    min: 0,
    max: .02,
    step: 2e-4
  }, {
    doc: "Thin haze all about the place"
  }).uniform(l.hazeForward, "forward g", {
    min: 0,
    max: .95,
    step: .01
  }, {
    doc: "How strongly the fog scatters towards the sun"
  }).uniform(l.hazeLobe, "forward share", {
    min: 0,
    max: 1,
    step: .01
  }, {
    doc: "Of the fog’s light, how much is in that forward lobe (the rest broad, so shafts show from the side)"
  }).uniform(l.shafts, "shafts", {
    min: 0,
    max: 4,
    step: .01
  }, {
    doc: "The sunlit fog’s brightness, × (the shafts)"
  }).uniform(c.raysScale, "god rays", {
    min: 0,
    max: 4,
    step: .01
  }, {
    doc: "Rays streaming from the sun across the screen"
  });
  const r = c.air,
    h = c.sunAngles;
  t.section("light", "Sun").bind(h, "elevation", {
    id: "sun.elevation",
    range: {
      min: -6,
      max: 80,
      step: .1
    },
    doc: "How high the sun stands (degrees)",
    change: s
  }).bind(h, "azimuth", {
    id: "sun.azimuth",
    range: {
      min: -180,
      max: 180,
      step: 1
    },
    doc: "Where round the sky it is (degrees)",
    change: s
  }).uniform(r.strength, "strength", {
    min: 1,
    max: 30,
    step: .1
  }, {
    doc: "The sun’s strength (its light, the sky’s)",
    change: s
  }).uniform(r.discBright, "disc", {
    min: 0,
    max: 100,
    step: .5
  }, {
    doc: "How bright the sun’s disc is"
  });
  const m = c.leafLight;
  m && t.section("light", "Light through leaves").bind(c, "leafLit", {
    label: "subsurface",
    id: "leaves.on",
    doc: "Light going into the leaves, scattering about in their tissue and coming out of the far side, and spreading among the leaves of a pad (off: the old glow from behind)"
  }).uniform(m.strength, "strength", {
    min: 0,
    max: 4,
    step: .01
  }, {
    doc: "All the light through the leaves, × what the tissue lets through"
  }).uniform(m.thickness, "thickness", {
    min: .1,
    max: 4,
    step: .01
  }, {
    doc: "How thick the leaves’ tissue is, × each kind’s own: thicker lets less through, and deeper in colour"
  }).uniform(m.forward, "toward sun", {
    min: 0,
    max: 4,
    step: .01
  }, {
    doc: "Of the light through, the share still going forward: the glow looking into the sun through the leaves"
  }).uniform(m.interior, "among leaves", {
    min: 0,
    max: 8,
    step: .01
  }, {
    doc: "Light scattered on from leaf to leaf inside a pad, lighting its heart a deepening green"
  }).uniform(m.density, "pad density", {
    min: .5,
    max: 20,
    step: .1
  }, {
    doc: "How thick the foliage in a pad is (leaves met a unit of light’s path): how far light gets in"
  }).uniform(m.sky, "sky through", {
    min: 0,
    max: 4,
    step: .01
  }, {
    doc: "The sky’s and the cloud’s light through the leaves"
  }), t.section("light", "Atmosphere").uniform(r.rayleigh, "rayleigh ×", {
    min: 0,
    max: 4,
    step: .01
  }, {
    doc: "The air’s Rayleigh scattering (the sky’s blue), × Earth’s",
    change: s
  }).uniform(r.haze, "mie ×", {
    min: 0,
    max: 6,
    step: .01
  }, {
    doc: "The haze’s Mie scattering (the glow round the sun, the pale horizon), × Earth’s",
    change: s
  }).uniform(r.forward, "mie g", {
    min: 0,
    max: .95,
    step: .01
  }, {
    doc: "How forward the haze scatters (how tight the glow round the sun)",
    change: s
  }).uniform(r.ozone, "ozone ×", {
    min: 0,
    max: 5,
    step: .01
  }, {
    doc: "Ozone, × Earth’s: takes the orange out of the sky overhead at sunset",
    change: s
  }).uniform(r.altitude, "altitude km", {
    min: 0,
    max: 12,
    step: .05
  }, {
    doc: "How high in the air we are",
    change: s
  }).uniform(r.cirrus, "cirrus", {
    min: 0,
    max: 1,
    step: .01
  }, {
    doc: "High cloud overhead (the planet’s cirrus)"
  });
  const u = t.section("picture", "Exposure & glow", !0).bind(c, "pictureExposure", {
      label: "exposure",
      range: {
        min: .05,
        max: 2,
        step: .01
      },
      doc: "The picture’s exposure (each time of day sets its own)",
      base: () => st[c.hour].exposure
    }).bind(c, "stopDown", {
      label: "stop down",
      range: {
        min: 0,
        max: .9,
        step: .01
      },
      doc: "How much darker it gets looking into the sun"
    }),
    d = c.bloomNode;
  d && u.uniform(d.strength, "bloom", {
    min: 0,
    max: 2,
    step: .01
  }, {
    doc: "Glow round what’s bright"
  }).uniform(d.radius, "bloom radius", {
    min: 0,
    max: 1,
    step: .01
  }, {
    doc: "How far the glow spreads"
  }).uniform(d.threshold, "bloom from", {
    min: 0,
    max: 4,
    step: .01
  }, {
    doc: "How bright something must be to glow"
  }), t.section("picture", "Lens", !0).bind(c, "aperture", {
    range: {
      min: 0,
      max: 1,
      step: .005
    },
    doc: "How wide the lens is open, at 14 units off (it opens with the focus distance, so the blur stays in proportion close in and far off)"
  }).bind(c, "focusShift", {
    label: "focus shift",
    range: {
      min: -8,
      max: 12,
      step: .05
    },
    doc: "Focus nearer (−) or further (+) than what’s under the middle of the frame (autofocus)"
  }).uniform(c.lens.cap, "blur most", {
    min: .002,
    max: .05,
    step: .001
  }, {
    doc: "The widest blur, as a share of the picture’s height"
  }), t.section("picture", "Path tracing").uniform(c.traceGain, "trace brightness", {
    min: .3,
    max: 3,
    step: .01
  }, {
    doc: "How bright the path-traced tree and rock are against the live picture (Trace, in the dock)"
  });
  const p = {
      on: c.hdr
    },
    g = typeof matchMedia < "u" && matchMedia("(dynamic-range: high)").matches;
  t.section("picture", "HDR").bind(p, "on", {
    label: "HDR",
    id: "hdr.on",
    doc: `Highlights brighter than white on an HDR screen (${g?"this one is":"this one isn’t, as far as the browser says"}). Reloads the page`,
    base: ra,
    change: () => {
      try {
        localStorage.setItem(Js, p.on ? "on" : "off")
      } catch {}
      location.reload()
    }
  }).uniform(c.headroom, "headroom", {
    min: 1,
    max: 6,
    step: .05
  }, {
    doc: "With HDR: how far above white the brightest light may go"
  }), t.section("picture", "Motes & camera").uniform(c.motes.brightness, "motes", {
    min: 0,
    max: 4,
    step: .01
  }, {
    doc: "How bright the drifting motes glow"
  }).bind(c.turntable, "spin", {
    label: "idle turn",
    range: {
      min: 0,
      max: .3,
      step: .005
    },
    doc: "How fast the view turns when left alone"
  })
}
const vs = new Set(["seed", "sun.elevation", "sun.azimuth"]),
  ha = new Set(["hdr.on"]);
class la {
  constructor(t) {
    y(this, "list", new ao);
    y(this, "regrow", !1);
    y(this, "clockAt");
    y(this, "addressTimer", 0);
    y(this, "paused", !1);
    this.scene = t, ca(t, this.list, {
      regrow: () => {
        this.regrow = !0
      },
      relight: () => {}
    })
  }
  base(t) {
    return this.list.base(t)
  }
  apply(t) {
    const e = this.scene;
    this.regrow = !1, this.list.apply(t.settings, new Set([...vs, ...ha])), this.regrow && e.regrow(), this.regrow = !1;
    const s = (o, a) => {
        const i = Number(t.settings.get(o));
        return t.settings.has(o) && Number.isFinite(i) ? i : a
      },
      n = t.sun ?? {
        elevation: s("sun.elevation", e.sunAngles.elevation),
        azimuth: s("sun.azimuth", e.sunAngles.azimuth)
      };
    e.placeSun(n.elevation, n.azimuth), t.camera && e.placeCamera(t.camera), this.clockAt = t.clock
  }
  shown() {
    this.clockAt !== void 0 && (this.scene.clock = this.clockAt), this.clockAt = void 0
  }
  href() {
    return `${location.origin}${Un("bonsai",this.query(!0))}`
  }
  keepAddress() {
    this.addressTimer || this.paused || (this.addressTimer = window.setTimeout(() => {
      this.addressTimer = 0, qn("bonsai", this.query(!1))
    }, 250))
  }
  dispose() {
    clearTimeout(this.addressTimer)
  }
  query(t) {
    const e = this.scene,
      s = e.view,
      n = st[s.hour],
      o = s.sun && (Math.abs(s.sun.elevation - n.elevation) > .005 || Math.abs(fe(s.sun.azimuth - n.azimuth)) > .005) ? s.sun : null,
      a = this.list.changes().filter(([i]) => !vs.has(i)).map(([i, l]) => [i, oo(l)]);
    return ta({
      ...s,
      camera: t ? s.camera : e.placedCamera,
      sun: o,
      clock: t ? e.clock : null,
      trace: e.pathTraced
    }, a)
  }
}
const Ue = [{
    seed: "kumo",
    hour: 1,
    rest: 8.2,
    zoom: 1.08,
    look: -.2,
    sun: 1.7,
    exposure: 1.2,
    move: {
      round: 14,
      up: 3,
      in: .78,
      look: .2
    }
  }, {
    seed: "iwa",
    hour: 3,
    rest: 4.2,
    zoom: 1.02,
    sun: 2,
    exposure: 1.6,
    move: {
      round: -10,
      in: .92
    }
  }, {
    seed: "tsuki",
    hour: 4,
    rest: 4.2,
    zoom: 1.1,
    sun: .6,
    elevation: 16,
    exposure: 1.5,
    move: {
      round: 8,
      up: 1,
      in: .95
    }
  }],
  Ms = 1,
  ua = .8,
  da = 1,
  ma = 3.8,
  pa = 64,
  jt = Math.PI / 180;

function ga(c, t = .28) {
  const e = Math.min(1, Math.max(0, c)),
    s = n => n / 2 - t / (2 * Math.PI) * Math.sin(Math.PI * n / t);
  return e < t ? s(e) / (1 - t) : e > 1 - t ? 1 - s(1 - e) / (1 - t) : (t / 2 + (e - t)) / (1 - t)
}

function ks(c) {
  const t = Math.min(1, Math.max(0, c));
  return t * t * (3 - 2 * t)
}
const fa = (c, t, e) => ({
  yaw: c.yaw + (t.yaw - c.yaw) * e,
  pitch: c.pitch + (t.pitch - c.pitch) * e,
  distance: c.distance + (t.distance - c.distance) * e,
  look: c.look + (t.look - c.look) * e
});
class wa {
  constructor(t, e = Ue) {
    y(this, "onEnd", () => {});
    y(this, "phase", null);
    y(this, "next", null);
    y(this, "nextPlace", null);
    y(this, "stopped", !1);
    y(this, "t", 0);
    this.scene = t, this.shots = e
  }
  async play() {
    const t = this.scene,
      e = this.shots[0];
    for (t.fade.value = 0, t.setTraced(!1); t.changing && !this.stopped;) await new Promise(r => setTimeout(r, 100));
    if (this.stopped) return;
    const [s] = await Promise.all([t.growAhead(e.seed, e.hour), Ds().ready]);
    if (this.stopped) return;
    t.putHidden(s), t.setTime(e.hour), t.onTime(e.hour);
    const n = this.viewOf(e, s, t.turntable.yaw),
      o = this.lightOf(e),
      a = o.elevation ?? st[e.hour].elevation,
      i = this.sunFor(n);
    t.placeSun(a, i), o.exposure !== void 0 && t.setSun(a, i, o.exposure), t.clock = pa;
    const l = this.poseOf(n);
    this.phase = {
      kind: "rest",
      shot: 0,
      t: 0,
      from: l,
      to: this.moved(l, e)
    }, this.growNext(1), t.director = r => this.step(r)
  }
  stop() {
    var s, n;
    if (this.stopped) return;
    this.stopped = !0;
    const t = this.scene;
    t.director = null, t.fade.value = 1;
    const e = t.turntable;
    ((s = this.phase) == null ? void 0 : s.kind) !== "change" && (((n = this.phase) == null ? void 0 : n.kind) === "rest" && this.phase.shot === 0 && t.comeIn(1), e.hold = null, e.put({
      yaw: e.yaw,
      pitch: e.pitch,
      distance: e.distance
    }))
  }
  get ended() {
    var t;
    return ((t = this.phase) == null ? void 0 : t.kind) === "end"
  }
  get time() {
    return this.t
  }
  get where() {
    const t = this.phase;
    return t ? `${t.kind}${"shot"in t?` ${t.shot}`:""}` : "starting"
  }
  step(t) {
    var u;
    const e = this.scene,
      s = this.phase;
    if (!s) return;
    this.t += t;
    const n = e.turntable;
    if (s.kind === "end") {
      n.hold = {
        ...s.pose
      }, e.fade.value = 0;
      return
    }
    if (s.kind === "change") {
      if (e.changing) return;
      const d = this.shots[s.shot],
        p = {
          yaw: n.yaw,
          pitch: n.pitch,
          distance: n.distance,
          look: ((u = n.hold) == null ? void 0 : u.look) ?? d.look ?? 0
        };
      this.phase = {
        kind: "rest",
        shot: s.shot,
        t: 0,
        from: p,
        to: this.moved(p, d)
      }, this.growNext(s.shot + 1), this.step(0);
      return
    }
    const o = this.shots[s.shot],
      i = (s.shot === 0 ? Ms : 0) + o.rest;
    s.t += t, n.hold = fa(s.from, s.to, ga(s.t / i)), s.shot === 0 && e.comeIn((s.t - Ms) / ma);
    const l = s.shot === this.shots.length - 1;
    if (e.fade.value = Math.min(s.shot === 0 ? ks(s.t / ua) : 1, l ? ks((i - s.t) / da) : 1), s.t < i) return;
    const r = this.shots[s.shot + 1];
    if (!r) {
      this.phase = {
        kind: "end",
        pose: {
          ...s.to
        }
      }, this.onEnd();
      return
    }
    const h = this.nextPlace;
    if (!h) return;
    this.nextPlace = null;
    const m = this.viewOf(r, h, n.yaw);
    e.travelTo(r.seed, {
      hour: r.hour,
      light: this.lightOf(r),
      place: h,
      view: m
    }), this.phase = {
      kind: "change",
      shot: s.shot + 1
    }
  }
  growNext(t) {
    const e = this.shots[t];
    if (this.nextPlace = null, !e) return;
    const s = this.scene.growAhead(e.seed, e.hour);
    this.next = s, s.then(n => {
      this.next === s && (this.nextPlace = n)
    })
  }
  viewOf(t, e, s) {
    const n = t.elevation ?? st[t.hour].elevation,
      o = this.scene.pictureAspect,
      a = $s(t.seed, s, e, n, o),
      i = Math.atan(Math.tan(Se * jt / 2) * o) / jt;
    return {
      ...a,
      yaw: a.yaw + (t.turn ?? 0) * jt,
      pitch: Math.max(-.15, a.pitch + (t.tilt ?? 0) * jt),
      distance: a.distance * (t.zoom ?? 1),
      look: t.look ?? 0,
      sunBeside: (Math.sign(a.sunBeside) || 1) * t.sun * i
    }
  }
  lightOf(t) {
    const e = {};
    return t.elevation !== void 0 && (e.elevation = t.elevation), t.exposure !== void 0 && (e.exposure = st[t.hour].exposure * t.exposure), e
  }
  sunFor(t) {
    return (t.yaw + Math.PI) / jt + t.sunBeside
  }
  poseOf(t) {
    return {
      yaw: t.yaw,
      pitch: t.pitch,
      distance: t.distance,
      look: t.look ?? 0
    }
  }
  moved(t, e) {
    const s = e.move;
    return {
      yaw: t.yaw + (s.round ?? 0) * jt,
      pitch: Math.max(-.15, t.pitch + (s.up ?? 0) * jt),
      distance: t.distance * (s.in ?? 1),
      look: t.look + (s.look ?? 0)
    }
  }
}
const zs = typeof navigator < "u" && "gpu" in navigator && !ne(),
  Qs = "codevember.bonsai.trace";

function ya() {
  try {
    return localStorage.getItem(Qs) === "on"
  } catch {
    return !1
  }
}

function ba(c) {
  try {
    localStorage.setItem(Qs, c ? "on" : "off")
  } catch {}
}

function xa(c) {
  if (typeof navigator > "u" || !("gpu" in navigator)) return !1;
  const t = Es(c.settings.get("hdr.on"));
  if (t !== void 0) return t;
  let e = null;
  try {
    e = localStorage.getItem(Js)
  } catch {}
  return e === null ? !ne() : e === "on"
}
const va = "M10 3.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13zM10 3.5l2.6 4.6M16.3 8.4l-5.2.2M14.6 14.1l-2.7-4.4M9.9 16.5l-2.5-4.6M3.7 11.6l5.2-.2M5.4 5.9l2.7 4.4",
  Ma = "M3.5 7.2c0-.9.7-1.6 1.6-1.6h1.8l1.2-1.8h3.8l1.2 1.8h1.8c.9 0 1.6.7 1.6 1.6v7.2c0 .9-.7 1.6-1.6 1.6H5.1c-.9 0-1.6-.7-1.6-1.6zM10 13.4a2.9 2.9 0 1 0 0-5.8 2.9 2.9 0 0 0 0 5.8z";

function ka({
  seed: c,
  scene: t,
  onGrow: e
}) {
  const [s, n] = Y.useState(!1), [o, a] = Y.useState([]);
  Y.useEffect(() => {
    if (!s) return;
    const l = window.setInterval(() => {
      var r;
      (r = t.current) != null && r.changing || n(!1)
    }, 200);
    return () => window.clearInterval(l)
  }, [s, t]);
  const i = () => {
    var m;
    if (s) return;
    const l = (m = t.current) == null ? void 0 : m.another();
    if (!l) return;
    e(l), n(!0);
    const r = Date.now(),
      h = Array.from({
        length: 11
      }, (u, d) => {
        const p = -Math.PI / 2 + (d / 10 - .5) * 2.6 + (Math.random() - .5) * .3,
          g = 34 + Math.random() * 30;
        return {
          dx: Math.cos(p) * g,
          dy: Math.sin(p) * g - 8,
          turn: (Math.random() - .5) * 540,
          delay: Math.random() * .12,
          hue: Math.random()
        }
      });
    a(u => [...u, {
      key: r,
      leaves: h
    }]), window.setTimeout(() => a(u => u.filter(d => d.key !== r)), 1400)
  };
  return V.jsxs("button", {
    type: "button",
    className: `ctl ctl--both grow-btn${s?" is-growing":""}`,
    "data-tip": s ? "Growing…" : `Grow another tree (this one's grown from "${c}")`,
    "aria-label": "Grow another tree",
    "aria-busy": s,
    onClick: i,
    children: [V.jsx("span", {
      className: "grow-btn__glow",
      "aria-hidden": "true"
    }), V.jsxs("svg", {
      className: "grow-btn__sapling",
      viewBox: "0 0 20 20",
      "aria-hidden": "true",
      children: [V.jsx("path", {
        className: "grow-btn__pot",
        d: "M5.4 15.3h9.2l-1.1 2.5H6.5z"
      }), V.jsxs("g", {
        className: "grow-btn__plant",
        children: [V.jsx("path", {
          className: "grow-btn__stem",
          pathLength: 1,
          d: "M10.2 15.3c-.2-1.5-1.7-2.3-1.3-3.9.4-1.5 2.3-1.7 2.4-3.6M9.1 11.7c-.9.1-1.9-.3-2.5-.9M10.9 9.6c.9.2 1.9-.1 2.7-.8"
        }), V.jsx("ellipse", {
          className: "grow-btn__leaf grow-btn__leaf--l",
          cx: "6.2",
          cy: "10.3",
          rx: "2.5",
          ry: "1.35"
        }), V.jsx("ellipse", {
          className: "grow-btn__leaf grow-btn__leaf--r",
          cx: "13.9",
          cy: "8.6",
          rx: "2.4",
          ry: "1.25"
        }), V.jsx("ellipse", {
          className: "grow-btn__bud",
          cx: "11",
          cy: "6.3",
          rx: "3.1",
          ry: "1.7"
        })]
      })]
    }), V.jsxs("span", {
      className: "ctl__label grow-btn__label",
      children: [V.jsx("span", {
        className: "grow-btn__verb",
        children: s ? "Growing" : "Grow"
      }), V.jsx("span", {
        className: "grow-btn__seed",
        children: c
      })]
    }), o.map(l => V.jsx("span", {
      className: "grow-btn__burst",
      "aria-hidden": "true",
      children: l.leaves.map((r, h) => V.jsx("i", {
        style: {
          "--dx": `${r.dx}px`,
          "--dy": `${r.dy}px`,
          "--turn": `${r.turn}deg`,
          "--delay": `${r.delay}s`,
          "--hue": r.hue
        }
      }, h))
    }, l.key))]
  })
}
const za = V.jsxs(V.Fragment, {
    children: [V.jsx("h3", {
      children: "What’s on the screen"
    }), V.jsxs("div", {
      className: "coach__cols",
      children: [V.jsxs("section", {
        children: [V.jsx("h4", {
          children: "Grow"
        }), V.jsx("p", {
          children: "Another tree, from a new word (under the button): its rock, its cloud, its hour and the view of it all come from that word, so the same word always grows the same tree."
        })]
      }), V.jsxs("section", {
        children: [V.jsx("h4", {
          children: "Dawn to night"
        }), V.jsx("p", {
          children: "The hour: the sun and the sky go to it. By night the sun’s a moon, with stars, and the motes are fireflies."
        })]
      }), V.jsxs("section", {
        children: [V.jsx("h4", {
          children: "Picture and Share"
        }), V.jsx("p", {
          children: "The camera saves the view as a PNG. Share, bottom right, copies a link to it just as you see it: the tree’s word, the hour, the camera, and any setting you’ve changed."
        })]
      }), V.jsxs("section", {
        children: [V.jsx("h4", {
          children: "Trace"
        }), V.jsx("p", {
          children: "On a desktop with WebGPU: while the view holds still, the tree, its rock, the ivy and the grass are path-traced, the light bouncing and coming through the leaves for real, under the live cloud, fog and rays. The pill at the top counts the samples (press it for the figures), and at the end it’s denoised. Moving the view starts it again; press Trace again to stop."
        })]
      }), V.jsxs("section", {
        children: [V.jsx("h4", {
          children: "Settings"
        }), V.jsxs("p", {
          children: ["Top right: everything that makes it, in three tabs. The tree, rock and cloud grow again as you let go; the light and air, and the picture, change as you move them. ", V.jsx("kbd", {
            children: "/"
          }), " searches, ", V.jsx("kbd", {
            children: "F"
          }), " folds it,", " ", V.jsx("kbd", {
            children: "`"
          }), " shuts it."]
        })]
      })]
    }), V.jsx("h3", {
      children: "How it’s made"
    }), V.jsxs("div", {
      className: "coach__cols",
      children: [V.jsxs("section", {
        children: [V.jsx("h4", {
          children: "The tree"
        }), V.jsx("p", {
          children: "Grown limb by limb from its word: a trunk that sweeps and twists, limbs that sag and turn up, dead wood stripped silver. Every limb is swept into one mesh, its bark a texture baked as it loads; the foliage is pads of needle tufts and maple leaves."
        })]
      }), V.jsxs("section", {
        children: [V.jsx("h4", {
          children: "The sky"
        }), V.jsx("p", {
          children: "The big planet’s own air: Rayleigh, Mie and ozone worked out for the sun’s height, so the colours of dawn and dusk are the air’s own, the sun’s light coloured by it too, with cirrus high above. By night, a moon, stars and the Milky Way."
        })]
      }), V.jsxs("section", {
        children: [V.jsx("h4", {
          children: "The cloud"
        }), V.jsx("p", {
          children: "One cumulus, heaps on heaps, baked to a distance field and drawn with the planet’s cloud model, marched through at half size and carried over from frame to frame. Its fog and shafts are lit through the sun’s shadows; the god rays come from the sun itself."
        })]
      }), V.jsxs("section", {
        children: [V.jsx("h4", {
          children: "Light through the leaves"
        }), V.jsx("p", {
          children: "Each leaf lets the light through as its tissue would (Kubelka–Munk, from its own colour and thickness): against the sun the needles glow a deep green, their young tips yellow-green, the maple red-orange, and the light spreads on among the leaves of a pad."
        })]
      }), V.jsxs("section", {
        children: [V.jsx("h4", {
          children: "The rock"
        }), V.jsx("p", {
          children: "Torn from a cliff: broken faces and strata over a heavy cone, moss in its cracks, ivy laid down its face by rays against its own mesh, and grass over the top, every blade drawn, swaying in the breeze."
        })]
      }), V.jsxs("section", {
        children: [V.jsx("h4", {
          children: "The picture"
        }), V.jsx("p", {
          children: "three.js on WebGPU, its shaders in TSL: depth of field focused on what’s in the middle, HDR where the screen has it, bloom, and motes drifting in the light."
        })]
      })]
    }), V.jsxs("p", {
      className: "coach__credits",
      children: ["Path tracing by", " ", V.jsx("a", {
        href: "https://github.com/gkjohnson/three-gpu-pathtracer",
        children: "three-gpu-pathtracer"
      }), " ", "and", " ", V.jsx("a", {
        href: "https://github.com/gkjohnson/three-mesh-bvh",
        children: "three-mesh-bvh"
      }), ", both by ", V.jsx("a", {
        href: "https://github.com/gkjohnson",
        children: "Garrett Johnson"
      }), "; denoising by", " ", V.jsx("a", {
        href: "https://github.com/pissang/oidn-webgpu",
        children: "oidn-webgpu"
      }), " (", V.jsx("a", {
        href: "https://github.com/pissang",
        children: "pissang"
      }), "), on Intel’s Open Image Denoise; drawn with ", V.jsx("a", {
        href: "https://threejs.org",
        children: "three.js"
      }), "."]
    })]
  }),
  Aa = st.map(c => c.name),
  tn = () => new URLSearchParams(location.hash.split("?")[1] ?? ""),
  As = "bonsai-film",
  Ss = "bonsai-film--framed";

function Sa() {
  var e;
  const c = /^(\d+(?:\.\d+)?)[:x](\d+(?:\.\d+)?)$/.exec(((e = tn().get("demo")) == null ? void 0 : e.trim()) ?? ""),
    t = c ? Number(c[1]) / Number(c[2]) : 0;
  return t > .2 && t < 5 ? t : null
}

function Ta() {
  const c = Y.useRef(null),
    [t] = Y.useState(() => Qo(location.hash.split("?")[1] ?? "")),
    e = Y.useRef(null),
    [s, n] = Y.useState(!1),
    [o] = Y.useState(() => tn().has("demo")),
    [a, i] = Y.useState(o ? Ue[0].seed : t.seed ?? "kaze"),
    [l, r] = Y.useState(o ? Ue[0].hour : t.hour ?? ye(t.seed ?? "kaze")),
    [h, m] = Y.useState(o),
    u = Y.useRef(null),
    d = Y.useRef(() => {}),
    [p, g] = Y.useState(() => zs && (t.trace ?? ya())),
    [w, f] = Y.useState(null),
    [x, b] = Y.useState(!1),
    {
      mount: A,
      error: S
    } = Wn({
      fov: Se,
      far: 800,
      bloom: null,
      exposure: 1,
      maxPixelRatio: 1.5,
      hdr: xa(t)
    }, z => {
      const v = new Oe(z, a);
      v.setTime(l);
      const T = new la(v);
      T.apply(t), e.current = T, o && (T.paused = !0, v.comeIn(0), v.fade.value = 0), T.keepAddress(), v.onTime = k => {
        r(k), T.keepAddress()
      }, v.turntable.onChosen = () => T.keepAddress(), v.onTrace = f, v.onReady = () => {
        T.shown(), n(!0)
      }, c.current = v;
      let P = () => {};
      return Bs(async () => {
        const {
          bonsaiPanel: k
        } = await import("./panel-C1w75NFu.js");
        return {
          bonsaiPanel: k
        }
      }, __vite__mapDeps([16, 17, 13, 18, 1, 2, 7, 8, 9, 10, 4, 5, 11, 12, 14, 15])).then(({
        bonsaiPanel: k
      }) => {
        c.current === v && (P = k(v, T, () => d.current()))
      }), () => {
        var k;
        P(), (k = u.current) == null || k.stop(), u.current = null, T.dispose(), v.dispose(), c.current = null, e.current = null
      }
    });
  Y.useEffect(() => {
    var z, v;
    s && !h && ((z = c.current) == null || z.setTraced(p)), (v = e.current) == null || v.keepAddress()
  }, [p, s, h]), d.current = () => {
    var T;
    const z = c.current;
    if (!z) return;
    (T = u.current) == null || T.stop();
    const v = new wa(z);
    u.current = v, e.current && (e.current.paused = !0), m(!0), v.play()
  };
  const I = Y.useRef(() => {});
  return I.current = () => {
    var v;
    (v = u.current) == null || v.stop(), u.current = null, m(!1);
    const z = e.current;
    z && (z.paused = !1, z.keepAddress())
  }, Y.useEffect(() => {
    s && o && d.current()
  }, [s, o]), Y.useEffect(() => {
    if (!h) return;
    const z = document.documentElement;
    z.classList.add(As);
    const v = Sa();
    v && (z.classList.add(Ss), z.style.setProperty("--film-aspect", String(v)));
    const T = k => {
        var j;
        k.key === "Escape" ? I.current() : k.key === " " && ((j = u.current) != null && j.ended) && (k.preventDefault(), d.current())
      },
      P = () => {
        var k;
        (k = u.current) != null && k.ended && I.current()
      };
    return addEventListener("keydown", T), addEventListener("pointerdown", P), () => {
      z.classList.remove(As, Ss), z.style.removeProperty("--film-aspect"), removeEventListener("keydown", T), removeEventListener("pointerdown", P)
    }
  }, [h]), Y.useEffect(() => {
    const z = () => {
      Zn() === "bonsai" && location.reload()
    };
    return addEventListener("hashchange", z), () => removeEventListener("hashchange", z)
  }, []), V.jsx(Xn, {
    slug: "bonsai",
    stage: A,
    error: S,
    loading: s ? null : "Gathering the clouds",
    loadingAt: "middle",
    coachFoot: "Every word grows a different tree",
    coachMore: za,
    coachAt: "middle",
    quiet: !0,
    hud: p && w ? V.jsx(io, {
      status: w,
      open: x,
      onToggle: () => b(z => !z)
    }) : null,
    split: !0,
    dockLabel: "The tree",
    dock: V.jsxs(V.Fragment, {
      children: [V.jsx(ka, {
        seed: a,
        scene: c,
        onGrow: z => i(z)
      }), V.jsx(Qe, {}), V.jsx($n, {
        label: "Time of day",
        options: Aa,
        value: l,
        onChange: z => {
          var v, T;
          r(z), (v = c.current) == null || v.setTime(z), (T = e.current) == null || T.keepAddress()
        }
      }), V.jsx(Qe, {}), V.jsx(ts, {
        icon: V.jsx(es, {
          d: Ma
        }),
        tip: "Save a picture of it (PNG)",
        onClick: () => {
          var z;
          return (z = c.current) == null ? void 0 : z.screenshot()
        }
      }), zs && V.jsx(V.Fragment, {
        children: V.jsx(ts, {
          icon: V.jsx(es, {
            d: va
          }),
          label: "Trace",
          held: p,
          tip: p ? "Path-traced while it holds still · press to stop" : "Path-trace it (the view holds still)",
          onClick: () => {
            const z = !p;
            g(z), ba(z), z || f(null)
          }
        })
      })]
    }),
    asideLabel: "Share",
    aside: V.jsx(Yn, {
      label: "Share",
      tip: "Copy a link to this, just as you see it",
      sheet: "Bonsai in the clouds",
      link: () => {
        var z;
        return ((z = e.current) == null ? void 0 : z.href()) ?? location.href
      }
    })
  })
}
const Da = Object.freeze(Object.defineProperty({
  __proto__: null,
  default: Ta
}, Symbol.toStringTag, {
  value: "Module"
}));
export {
  kt as B, K as I, Ds as a, ca as b, Ne as c, Hs as d, he as e, jo as f, Da as g, _a as i
};