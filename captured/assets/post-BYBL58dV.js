var $s = Object.defineProperty;
var Js = (a, t, s) => t in a ? $s(a, t, {
  enumerable: !0,
  configurable: !0,
  writable: !0,
  value: s
}) : a[t] = s;
var o = (a, t, s) => Js(a, typeof t != "symbol" ? t + "" : t, s);
import {
  u as M,
  S as Ht,
  k as dt,
  o as R,
  y as gt,
  n as O,
  x as I,
  i as d,
  p as yt,
  as as bt,
  B as Qs,
  a4 as ds,
  v as F,
  m as it,
  A as pt,
  a3 as mt,
  au as Ss,
  ak as rt,
  bz as st,
  a5 as ts,
  a0 as ls,
  q as Nt,
  a1 as ht,
  I as lt,
  at as ps,
  g as G,
  bO as Ks,
  aw as rs,
  aC as Fs,
  U as jt,
  V as xt,
  bP as te,
  F as K,
  bQ as se,
  l as wt,
  aF as At,
  az as ee,
  bR as ae,
  C as Ps,
  bS as ne,
  a$ as ns,
  Z as oe,
  be as Ot,
  Q as Lt,
  ae as ie,
  R as qs,
  X as ws,
  aP as ce,
  bC as le,
  ad as re,
  c as ms,
  W as Bt,
  a7 as It,
  aJ as os,
  bT as he,
  d as Rs,
  al as Cs,
  b1 as ue,
  O as de,
  J as me,
  af as ge,
  a6 as Yt,
  aq as Vt,
  bU as Vs,
  e as Wt,
  a8 as pe,
  ab as fe,
  aa as xe,
  ac as be,
  aM as Os,
  bB as we,
  L as is,
  bV as ye,
  aH as ze,
  t as Me,
  aR as Gs,
  aQ as Hs,
  bW as Ws,
  b9 as ke,
  ba as ve,
  aU as et,
  av as Ns,
  aB as Ae
} from "./codevember-DZnWM2p0.js";
import {
  f as Te,
  i as Se
} from "./webgpu-CSyF2qM9.js";
import {
  m as Fe
} from "./BufferGeometryUtils-CCLN_Tpk.js";
import {
  R as Ve
} from "./rng-CXptGRYr.js";
import {
  L as Oe
} from "./lens-BuN8v8Zo.js";
const Ne = -1,
  Be = a => a.film < 0,
  ca = -1,
  Us = a => a.peak < 0;

function ss(a, t, s) {
  const e = Math.cos(a.yaw),
    n = Math.sin(a.yaw);
  return {
    x: a.x + t * e - s * n,
    z: a.z + t * n + s * e
  }
}

function Ie(a) {
  const t = a.w / 2,
    s = a.d / 2,
    e = [ss(a, -t, -s), ss(a, t, -s), ss(a, t, s), ss(a, -t, s)];
  return e.map((n, i) => {
    const c = e[(i + 1) % 4];
    return {
      ax: n.x,
      az: n.z,
      bx: c.x,
      bz: c.z,
      film: Ne,
      height: a.height,
      peak: .5,
      jag: 0
    }
  })
}

function fs(a, t, s, e) {
  const n = t - a.x,
    i = s - a.z,
    c = Math.cos(a.yaw),
    h = Math.sin(a.yaw),
    r = n * c + i * h,
    l = -n * h + i * c;
  return Math.abs(r) < a.w / 2 + e && Math.abs(l) < a.d / 2 + e
}
const ys = a => [...a.shards, ...a.walls],
  hs = .14,
  js = a => a < .5 ? (a + 1) / 2 : a / 2;

function xs(a, t) {
  const {
    peak: s,
    height: e,
    jag: n
  } = a;
  if (Be(a) || Us(a)) return e;
  const i = t < s ? t / Math.max(.001, s) : (1 - t) / Math.max(.001, 1 - s),
    c = Math.pow(Math.min(1, Math.max(0, i)), .75),
    h = n * Math.max(0, 1 - Math.abs(t - js(s)) / hs);
  return e * c * (1 - h)
}

function Ut(a, t = {
  x: 0,
  z: 0
}, s = 1) {
  return t.x = 2.75 * s * Math.sin(a), t.z = 1.55 * s * Math.sin(2 * a), t
}
const zs = a => Math.min(1.2, a / 6);

function es(a, t, s) {
  let e = 1 / 0;
  const n = {
    x: 0,
    z: 0
  };
  for (let i = 0; i < 256; i++) Ut(i / 256 * Math.PI * 2, n, s), e = Math.min(e, (n.x - a) ** 2 + (n.z - t) ** 2);
  return Math.sqrt(e)
}

function De(a, t, s) {
  const e = (l, u, b, p, m, y) => (b - l) * (y - u) - (p - u) * (m - l),
    n = e(a.ax, a.az, a.bx, a.bz, t.ax, t.az),
    i = e(a.ax, a.az, a.bx, a.bz, t.bx, t.bz),
    c = e(t.ax, t.az, t.bx, t.bz, a.ax, a.az),
    h = e(t.ax, t.az, t.bx, t.bz, a.bx, a.bz);
  if (n * i < 0 && c * h < 0) return !0;
  const r = (l, u, b) => {
    const p = b.bx - b.ax,
      m = b.bz - b.az,
      y = Math.max(0, Math.min(1, ((l - b.ax) * p + (u - b.az) * m) / (p * p + m * m)));
    return Math.hypot(b.ax + p * y - l, b.az + m * y - u)
  };
  return Math.min(r(a.ax, a.az, t), r(a.bx, a.bz, t), r(t.ax, t.az, a), r(t.bx, t.bz, a)) < s
}
const at = {
  count: 260,
  spacing: .24,
  strays: .37,
  blocks: 8,
  fewestBlocks: 4,
  blockSize: .55,
  blockHeight: .6
};

function Le(a) {
  const {
    seed: t,
    count: s = at.count,
    halfSize: e = 6,
    lane: n = .3,
    spacing: i = at.spacing,
    strays: c = at.strays,
    blocks: h = at.blocks,
    fewestBlocks: r = at.fewestBlocks,
    blockSize: l = at.blockSize,
    blockHeight: u = at.blockHeight
  } = a, b = new Ve(t), p = b.fork("clusters"), m = e * .72, y = zs(e), z = Array.from({
    length: p.int(5, 8)
  }, (S, C) => {
    const g = p.range(0, Math.PI * 2),
      T = C === 0 ? p.range(0, .6) : p.range(1.2, m);
    return {
      x: Math.cos(g) * T,
      z: Math.sin(g) * T * .85,
      radius: p.range(.9, 2),
      weight: C === 0 ? 1.4 : p.range(.5, 1.2)
    }
  }), j = z.reduce((S, C) => S + C.weight, 0), L = e - .6, N = Math.max(0, Math.round(h)), B = b.fork("block count").int(Math.min(Math.max(0, Math.round(r)), N), N), w = b.fork("blocks"), V = [];
  for (let S = 0; S < B; S++)
    for (let C = 0; C < 40; C++) {
      const g = w.range(0, Math.PI * 2),
        T = Math.sqrt(w.next()) * m,
        v = {
          x: Math.cos(g) * T,
          z: Math.sin(g) * T * .85,
          w: l * w.range(.6, 1.5),
          d: l * w.range(.6, 1.5),
          yaw: w.range(0, Math.PI),
          height: u * w.range(.7, 1.35)
        },
        W = Math.hypot(v.w, v.d) / 2;
      if (Math.max(Math.abs(v.x), Math.abs(v.z)) + W < L && es(v.x, v.z, y) > n + W && !V.some(E => Math.hypot(E.x - v.x, E.z - v.z) < W + Math.hypot(E.w, E.d) / 2 + .3)) {
        V.push(v);
        break
      }
    }
  const k = b.fork("shards"),
    H = [];
  for (let S = 0; S < s; S++)
    for (let C = 0; C < 60; C++) {
      let g = 0,
        T = 0;
      if (k.next() < c) {
        const P = k.range(0, Math.PI * 2),
          A = Math.sqrt(k.next()) * (m + .6);
        g = Math.cos(P) * A, T = Math.sin(P) * A * .85
      } else {
        let P = k.next() * j,
          A = z[0];
        for (const $ of z)
          if (A = $, P -= $.weight, P <= 0) break;
        const X = k.range(0, Math.PI * 2),
          U = Math.sqrt(k.next()) * A.radius;
        g = A.x + Math.cos(X) * U, T = A.z + Math.sin(X) * U
      }
      const v = .08 + k.next() * .22,
        W = k.range(0, Math.PI),
        f = Math.cos(W) * v,
        E = Math.sin(W) * v,
        D = {
          ax: g - f,
          az: T - E,
          bx: g + f,
          bz: T + E,
          film: k.range(380, 720),
          height: .1 + Math.pow(k.next(), 1.5) * .4,
          peak: k.range(.2, .8),
          jag: k.next() < .6 ? k.range(.12, .45) : 0
        };
      if (Math.max(Math.abs(g) + v, Math.abs(T) + v) < L && es(D.ax, D.az, y) > n && es(D.bx, D.bz, y) > n && es(g, T, y) > n && !H.some(P => De(P, D, i)) && !V.some(P => fs(P, D.ax, D.az, i) || fs(P, D.bx, D.bz, i) || fs(P, g, T, i))) {
        H.push(D);
        break
      }
    }
  return {
    seed: t,
    shards: H,
    blocks: V,
    walls: V.flatMap(Ie),
    halfSize: e,
    lane: n
  }
}
const as = .05;

function Bs(a, t, s = 32) {
  const e = Array.from({
      length: s * s
    }, () => []),
    n = r => Math.max(0, Math.min(s - 1, Math.floor((r + t) / (2 * t) * s)));
  a.forEach((r, l) => {
    const u = n(Math.min(r.ax, r.bx) - as),
      b = n(Math.max(r.ax, r.bx) + as),
      p = n(Math.min(r.az, r.bz) - as),
      m = n(Math.max(r.az, r.bz) + as);
    for (let y = p; y <= m; y++)
      for (let z = u; z <= b; z++) e[y * s + z].push(l)
  });
  const i = new Uint32Array(s * s * 2),
    c = [];
  e.forEach((r, l) => {
    i[l * 2] = c.length, i[l * 2 + 1] = r.length, c.push(...r)
  });
  const h = new Uint32Array(Math.max(1, c.length));
  return h.set(c), {
    dim: s,
    halfSize: t,
    cells: i,
    indices: h
  }
}
const Dt = 1.65,
  Ys = [650, 510, 460];

function la(a, t) {
  const s = Math.max(0, 1 - a * a),
    e = Math.sqrt(Math.max(.001, 1 - s / (Dt * Dt))),
    n = 2 * Dt * t * e,
    i = Math.min(1, Math.max(0, a)),
    c = .22 + .76 * Math.pow(1 - i, 3);
  return Ys.map(h => {
    const r = .5 + .5 * Math.cos(2 * Math.PI * n / h),
      l = Math.min(1, Math.max(0, (r - .12) / .76)),
      u = l * l * (3 - 2 * l);
    return u * .88 + (1 - u * .88) * c * .45
  })
}
const Ee = 12;
class Pe {
  constructor(t, s, e) {
    o(this, "capacity");
    o(this, "dim");
    o(this, "halfSize");
    o(this, "count", M(0, "uint"));
    o(this, "feetData");
    o(this, "looksData");
    o(this, "cellsData");
    o(this, "indicesData");
    o(this, "feetAttr");
    o(this, "looksAttr");
    o(this, "cellsAttr");
    o(this, "indicesAttr");
    o(this, "feet");
    o(this, "looks");
    o(this, "cells");
    o(this, "indices");
    this.capacity = t, this.dim = s, this.halfSize = e, this.feetData = new Float32Array(t * 4), this.looksData = new Float32Array(t * 4), this.cellsData = new Uint32Array(s * s * 2), this.indicesData = new Uint32Array(t * Ee), this.feetAttr = new Ht(this.feetData, 4), this.looksAttr = new Ht(this.looksData, 4), this.cellsAttr = new Ht(this.cellsData, 2), this.indicesAttr = new Ht(this.indicesData, 1), this.feet = dt(this.feetAttr, "vec4", t).toReadOnly(), this.looks = dt(this.looksAttr, "vec4", t).toReadOnly(), this.cells = dt(this.cellsAttr, "uvec2", s * s).toReadOnly(), this.indices = dt(this.indicesAttr, "uint", this.indicesData.length).toReadOnly()
  }
  write(t, s) {
    if (s.dim !== this.dim || t.halfSize !== this.halfSize) throw new Error("The grid was made for another floor.");
    const e = ys(t),
      n = e.length;
    if (n > this.capacity) throw new Error(`${n} shards, past the ${this.capacity} room is kept for.`);
    if (s.indices.length > this.indicesData.length) throw new Error(`The grid lists ${s.indices.length} shards, past the ${this.indicesData.length} room is kept for.`);
    this.feetData.fill(0), this.looksData.fill(0);
    for (let i = 0; i < n; i++) {
      const c = e[i];
      this.feetData.set([c.ax, c.az, c.bx, c.bz], i * 4), this.looksData.set([c.film, c.height, c.peak, c.jag], i * 4)
    }
    this.cellsData.set(s.cells), this.indicesData.fill(0), this.indicesData.set(s.indices), this.count.value = n;
    for (const i of [this.feetAttr, this.looksAttr, this.cellsAttr, this.indicesAttr]) i.needsUpdate = !0
  }
}
const kt = (a, t) => a.x.mul(t.y).sub(a.y.mul(t.x));

function bs(a, t) {
  const s = t.z,
    e = O(a.lessThan(s), a.div(I(s, .001)), d(1).sub(a).div(I(d(1).sub(s), .001))),
    n = yt(bt(e, 0, 1), .75),
    i = O(s.lessThan(.5), s.add(1).mul(.5), s.mul(.5)),
    c = t.w.mul(I(d(1).sub(R(a.sub(i)).div(hs)), 0));
  return O(t.x.lessThan(0).or(s.lessThan(0)), t.y, t.y.mul(n).mul(d(1).sub(c)))
}

function Mt(a, t, s, e) {
  const n = s.sub(a),
    i = kt(t, e);
  return {
    t: kt(n, e).div(i),
    u: kt(n, t).div(i)
  }
}
const qe = (a, t) => {
  const s = t.mul(.5);
  return gt(s.negate(), s, a).mul(d(1).sub(gt(d(1).sub(s), s.add(1), a)))
};

function us(a, t, s, e, n) {
  const i = bs(a, s),
    c = e.mul(.5),
    r = R(bs(a.add(c), s).sub(bs(a.sub(c), s))).mul(.5).add(n);
  return gt(t.sub(r), t.add(r), i).mul(qe(a, e))
}

function Ms(a, t, s, e, n) {
  const i = t.length().max(1e-5),
    c = R(kt(t.div(i), s)).max(1e-4),
    h = n.mul(a.max(0));
  return {
    soft: h.div(c).max(.004),
    softHeight: e.mul(h).div(i).max(.0015)
  }
}
const Is = (a, t, s, e) => bt(d(1).sub(a).mul(R(kt(t, s)).div(s.length().max(1e-6))).div(e), 0, 1);

function Xt(a, t) {
  const s = I(d(1).sub(a.mul(a)), 0),
    n = Qs(I(d(1).sub(s.div(Dt * Dt)), .001)).mul(t).mul(2 * Dt),
    i = ds(F(n).mul(2 * Math.PI).div(F(...Ys))).mul(.5).add(.5),
    c = gt(F(.12), F(.88), i),
    h = bt(a, 0, 1),
    r = yt(d(1).sub(h), 3).mul(.76).add(.22);
  return it(c.mul(.88), F(1), r.mul(.45))
}
const Xs = a => bt(F(1).sub(a.mul(.92)), F(.07), F(1));

function Zs(a, t, s, e, n) {
  const {
    dim: i,
    halfSize: c
  } = a, h = i / (2 * c), r = t.add(c).mul(h), l = s.sub(t).mul(h), u = d(i - 1), b = (T, v) => O(R(v).greaterThan(1e-6), Nt(d(0).sub(T).div(v), d(i).sub(T).div(v)), d(-1e6)), p = I(I(b(r.x, l.x), b(r.y, l.y)), 0), m = r.add(l.mul(p)), y = st(bt(ts(m.x), 0, u)).toVar(), z = st(bt(ts(m.y), 0, u)).toVar(), j = st(bt(ts(r.x.add(l.x)), 0, u)), L = st(bt(ts(r.y.add(l.y)), 0, u)), N = l.x.greaterThanEqual(0), B = l.y.greaterThanEqual(0), w = O(N, st(1), st(-1)), V = O(B, st(1), st(-1)), k = O(R(l.x).greaterThan(1e-6), d(1).div(R(l.x)), d(1e6)), H = O(R(l.y).greaterThan(1e-6), d(1).div(R(l.y)), d(1e6)), S = O(N, d(y).add(1).sub(m.x), m.x.sub(d(y))).mul(k).add(p).toVar(), C = O(B, d(z).add(1).sub(m.y), m.y.sub(d(z))).mul(H).add(p).toVar(), g = p.toVar();
  ls(i * 2 + 2, () => {
    const T = Nt(Nt(S, C), 1),
      v = a.cells.element(ht(z.mul(i).add(y))),
      W = v.x;
    ls(v.y, ({
      i: f
    }) => {
      e(a.indices.element(W.add(ht(f))), g, T)
    }), n && lt(n, () => ps()), lt(y.equal(j).and(z.equal(L)), () => ps()), lt(S.lessThan(C), () => {
      g.assign(S), S.addAssign(k), y.addAssign(w)
    }).Else(() => {
      g.assign(C), C.addAssign(H), z.addAssign(V)
    }), lt(y.lessThan(0).or(y.greaterThanEqual(i)).or(z.lessThan(0)).or(z.greaterThanEqual(i)), () => ps())
  })
}
const Ds = (a, t, s) => rt(a.x.mul(t).sub(a.y.mul(s)), a.x.mul(s).add(a.y.mul(t)));

function cs(a, t, s, e, n, i, c, h) {
  const r = F(1).toVar(),
    l = s.sub(t),
    u = pt(l),
    b = i ? ds(i) : null,
    p = i ? mt(i) : null;
  return Zs(a, t, s, (m, y, z) => {
    lt(st(m).notEqual(n), () => {
      const j = a.feet.element(m),
        L = a.looks.element(m),
        N = j.xy,
        B = j.zw.sub(j.xy);
      lt(R(kt(l, B)).greaterThan(1e-9), () => {
        const w = Mt(t, l, N, B);
        lt(w.t.greaterThanEqual(y).and(w.t.lessThan(z)).and(w.t.greaterThan(.002)).and(w.t.lessThan(1)), () => {
          const V = Ms(w.t, l, B, e, c),
            k = W => us(W.u, e.mul(d(1).sub(W.t)), L, V.soft, V.softHeight),
            H = k(w),
            S = L.x.lessThan(0),
            C = (b && p ? O(S, F(H), F(k(Mt(t, Ds(l, b, p), N, B)), H, k(Mt(t, Ds(l, b, p.negate()), N, B)))) : F(H)).mul(Is(w.t, l, B, c)),
            g = pt(rt(B.y.negate(), B.x)),
            T = Xt(R(G(u, g)), L.x),
            v = O(S, F(0), Xs(T));
          if (r.mulAssign(it(F(1), v, C)), h) {
            const W = us(w.u, e.add(h.rise.sub(e).mul(w.t)), L, V.soft, V.softHeight).mul(Is(w.t, l, B, c));
            h.pass.mulAssign(d(1).sub(O(S, W, d(0))))
          }
        })
      })
    })
  }), r
}

function Re(a, t, s, e) {
  const n = d(-1).toVar(),
    i = d(1).toVar(),
    c = Ss(!1).toVar(),
    h = s.sub(t);
  return Zs(a, t, s, (r, l, u) => {
    lt(st(r).notEqual(e), () => {
      const b = a.feet.element(r),
        p = b.zw.sub(b.xy);
      lt(R(kt(h, p)).greaterThan(1e-9), () => {
        const m = Mt(t, h, b.xy, p);
        lt(m.t.greaterThanEqual(l).and(m.t.lessThan(u)).and(m.t.greaterThan(.002)).and(m.t.lessThan(i)).and(m.u.greaterThanEqual(0)).and(m.u.lessThanEqual(1)), () => {
          i.assign(m.t), n.assign(d(r)), c.assign(Ss(!0))
        })
      })
    })
  }, c), rt(n, i)
}
class Ce {
  constructor(t, s, e) {
    o(this, "map");
    o(this, "compute");
    o(this, "airHeight", M(.25));
    o(this, "spread", M(.029));
    o(this, "light");
    o(this, "halfSize");
    o(this, "size");
    this.light = s, this.halfSize = t.halfSize, this.size = e, this.map = new Ks(e, e), this.map.type = rs, this.map.magFilter = Fs, this.map.minFilter = Fs, this.map.generateMipmaps = !1;
    const n = t.halfSize;
    this.compute = jt(() => {
      const i = xt.mod(e),
        c = xt.div(e),
        h = rt(i, c).add(.5).div(e).mul(2).sub(1).mul(n),
        r = s.origin(h),
        l = d(1).toVar(),
        b = cs(t, r, h, s.at.y, st(-1), this.spread, d(2 * n / e), {
          rise: I(this.airHeight, s.at.y),
          pass: l
        }).mul(s.reach(h.sub(s.at.xz))).mul(s.colour);
      te(this.map, se(i, c), K(b, l)).toWriteOnly()
    })().compute(e * e, [64])
  }
  reaching(t, s = !1) {
    const {
      light: e,
      halfSize: n,
      size: i
    } = this, h = e.origin(t).sub(t), r = t.add(h.div(I(wt(h), 1e-4)).mul(3 * 2 * n / i)), l = At(this.map, r.div(n * 2).add(.5)), u = (s ? l.level(d(0)) : l).a;
    return F(u).mul(e.colour)
  }
  dispose() {
    this.map.dispose()
  }
}
const Ls = a => pt(rt(a.y.negate(), a.x)),
  Es = (a, t, s) => rt(a.x.mul(t).sub(a.y.mul(s)), a.x.mul(s).add(a.y.mul(t))),
  Ft = 5,
  Ge = (a, t) => O(t.lessThan(.5), a.x, O(t.lessThan(1.5), a.y, O(t.lessThan(2.5), a.z, a.w)));
class He {
  constructor(t, s, e, n) {
    o(this, "target");
    o(this, "compute");
    o(this, "reach", M(16));
    o(this, "count", M(3));
    o(this, "gain", M(.83));
    o(this, "strength", M(.97));
    o(this, "scene", new ee);
    o(this, "camera");
    o(this, "geometry");
    o(this, "material");
    const i = t.capacity,
      c = i * Ft,
      h = t.halfSize,
      r = d(2 * h / e);
    this.target = new ae(e, e, {
      type: rs,
      depthBuffer: !1
    }), this.scene.background = new Ps(0, 0, 0), this.camera = new ne(-h, h, h, -h, .1, 10), this.camera.position.set(0, 5, 0), this.camera.up.set(0, 0, -1), this.camera.lookAt(0, 0, 0), this.camera.updateMatrixWorld();
    const l = () => new Ht(new Float32Array(c * 4), 4),
      u = l(),
      b = l(),
      p = l(),
      m = dt(u, "vec4", c),
      y = dt(b, "vec4", c),
      z = dt(p, "vec4", c),
      j = dt(u, "vec4", c).toReadOnly(),
      L = dt(b, "vec4", c).toReadOnly(),
      N = dt(p, "vec4", c).toReadOnly(),
      B = s.at.xz,
      w = s.at.y,
      V = f => R(G(f.sub(B), s.heading)),
      k = f => f.xy.add(f.zw).mul(.5),
      H = f => Ls(f.zw.sub(f.xy)),
      S = f => O(this.count.greaterThanEqual(f.sub(.5)), this.strength.mul(yt(this.gain, f.sub(1))), d(0));
    this.compute = jt(() => {
      const f = xt,
        E = t.feet.element(f),
        D = t.looks.element(f),
        Y = k(E),
        P = H(E),
        A = O(G(Y.sub(B), s.heading).greaterThanEqual(0), s.heading, s.heading.negate()),
        X = ns(A, P),
        U = f.lessThan(t.count).and(D.x.greaterThanEqual(0)).and(R(G(A, P)).greaterThan(.02)).and(V(Y).lessThan(h * 3)),
        $ = cs(t, s.origin(Y), Y, w, st(f), null, r);
      m.element(f).assign(K(X, d(f), 1)), y.element(f).assign(K($, O(U, S(d(1)), d(0)))), z.element(f).assign(K(-1));
      const q = I(V(Y), .001),
        tt = J => w.sub(w.sub(D.y.mul(.8)).mul(J.div(q))).greaterThan(.01),
        x = {
          shard: d(f).toVar(),
          comes: A.toVar(),
          goes: X.toVar(),
          at: Y.toVar(),
          n: P.toVar(),
          film: D.x.toVar(),
          height: D.y.toVar(),
          tint: $.toVar(),
          lit: U.toVar(),
          far: q.toVar()
        },
        Z = K(-1).toVar();
      ls({
        start: st(2),
        end: st(Ft + 1),
        type: "int"
      }, ({
        i: J
      }) => {
        const _ = d(J),
          ct = x.at.add(x.goes.mul(this.reach)),
          ot = Re(t, x.at, ct, st(x.shard)).toVar(),
          ut = ht(I(ot.x, 0)),
          vt = t.feet.element(ut),
          nt = t.looks.element(ut),
          ft = H(vt).toVar(),
          zt = it(x.at, ct, ot.y).toVar(),
          Et = x.far.add(wt(zt.sub(x.at))).toVar(),
          Zt = cs(t, x.at, zt, x.height.mul(.5), st(x.shard), null, r),
          Tt = x.tint.mul(Xt(R(G(x.comes, x.n)), x.film)).mul(Zt).toVar(),
          Pt = x.lit.and(ot.x.greaterThanEqual(0)).and(nt.x.greaterThanEqual(0)).and(tt(Et)).toVar(),
          qt = ns(x.goes, ft).toVar(),
          _t = _.sub(2),
          St = (Ct, $t) => O(_t.greaterThan(Ct - .5).and(_t.lessThan(Ct + .5)), x.shard, $t);
        Z.assign(K(St(0, Z.x), St(1, Z.y), St(2, Z.z), St(3, Z.w)));
        const Rt = f.add(ht(J).sub(1).mul(i));
        m.element(Rt).assign(K(qt, ot.x, _)), y.element(Rt).assign(K(Tt, O(Pt, S(_), d(0)))), z.element(Rt).assign(Z), x.shard.assign(ot.x), x.comes.assign(x.goes), x.goes.assign(qt), x.at.assign(zt), x.n.assign(ft), x.film.assign(nt.x), x.height.assign(nt.y), x.tint.assign(Tt), x.lit.assign(Pt), x.far.assign(Et)
      })
    })().compute(i, [64]);
    const C = new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]);
    this.geometry = new oe, this.geometry.setAttribute("corner", new Ot(C, 2)), this.geometry.setAttribute("position", new Ot(new Float32Array(12), 3)), this.geometry.setIndex([0, 1, 2, 2, 1, 3]), this.geometry.instanceCount = c;
    const g = new Lt({
        transparent: !0,
        blending: qs,
        depthTest: !1,
        depthWrite: !1,
        side: ie
      }),
      T = n.mul(1.6);
    {
      const f = j.element(xt),
        E = N.element(xt),
        D = L.element(xt).w,
        Y = t.feet.element(ht(f.z)),
        P = t.looks.element(ht(f.z)),
        A = ws("corner", "vec2"),
        X = f.xy,
        U = it(Y.xy, Y.zw, A.x),
        $ = k(Y),
        q = [E.x, E.y, E.z, E.w].map(nt => k(t.feet.element(ht(I(nt, 0)))));
      let tt = V(U),
        x = V(q[0]);
      for (let nt = 2; nt <= Ft; nt++) {
        const ft = q[nt - 2],
          zt = x.add(wt(U.sub(ft)));
        tt = O(f.w.greaterThan(nt - .5), zt, tt), nt < Ft && (x = x.add(wt(q[nt - 1].sub(ft))))
      }
      const Z = P.y,
        J = O(w.greaterThan(Z.add(.005)), tt.mul(Z).div(I(w.sub(Z), 1e-4)), d(1e4)),
        _ = Nt(J, this.reach).mul(A.y).mul(1.02),
        ct = rt(X.y.negate(), X.x),
        ot = ce(G(U.sub($), ct)),
        ut = U.add(X.mul(_)).add(ct.mul(ot.mul(_).mul(T))),
        vt = O(D.greaterThan(.001), ut, rt(0));
      g.positionNode = F(vt.x, 0, vt.y)
    }
    const v = ht(le(re(d(xt))));
    g.colorNode = jt(() => {
      const f = j.element(v),
        E = L.element(v),
        D = N.element(v),
        Y = ht(f.z),
        P = t.feet.element(Y),
        A = t.looks.element(Y),
        X = ms.xz,
        U = P.xy,
        $ = P.zw.sub(U),
        q = this.reach.add(4),
        tt = f.xy.negate().mul(q),
        x = Mt(X, tt, U, $),
        Z = x.t.mul(q),
        J = X.add(tt.mul(x.t)),
        _ = J.toVar(),
        ct = f.xy.toVar(),
        ot = P.toVar(),
        ut = d(0).toVar(),
        vt = [];
      for (let Q = 1; Q < Ft; Q++) {
        const Jt = f.w.greaterThan(Q + .5),
          Qt = Ge(D, f.w.sub(1 + Q)),
          Kt = t.feet.element(ht(I(Qt, 0))),
          ks = Kt.zw.sub(Kt.xy),
          vs = ns(ct, H(ot)),
          gs = vs.negate().mul(q),
          Gt = Mt(_, gs, Kt.xy, ks),
          As = Ms(d(1), gs, ks, w, r),
          _s = Gt.t.mul(q),
          Ts = {
            on: Jt.toVar(),
            u: Gt.u.toVar(),
            hops: ut.add(_s).toVar(),
            soft: As.soft.toVar(),
            softHeight: As.softHeight.toVar(),
            look: t.looks.element(ht(I(Qt, 0))).toVar(),
            ok: Gt.t.greaterThan(.001).and(Gt.t.lessThan(1)).toVar()
          };
        vt.push(Ts), lt(Jt, () => {
          _.assign(_.add(gs.mul(Gt.t))), ct.assign(vs), ot.assign(Kt), ut.assign(Ts.hops)
        })
      }
      const nt = V(_).add(ut),
        ft = nt.add(Z),
        zt = s.band(_.sub(B)).toVar();
      for (const Q of vt) {
        const Jt = w.mul(Q.hops.add(Z)).div(I(ft, 1e-4)),
          Qt = O(Q.ok, us(Q.u, Jt, Q.look, Q.soft, Q.softHeight), d(0));
        zt.mulAssign(O(Q.on, Qt, d(1)))
      }
      const Et = Q => w.mul(Q.mul(q)).div(I(nt.add(Q.mul(q)), 1e-4)),
        Zt = Ms(d(1), tt, $, w, r),
        Tt = Q => us(Q.u, Et(Q.t), A, Zt.soft, Zt.softHeight),
        Pt = ds(n),
        qt = mt(n),
        _t = x.t.mul(R(kt(tt, $)).div(I(wt($), 1e-6))).div(r).clamp(0, 1),
        St = F(Tt(Mt(X, Es(tt, Pt, qt), U, $)), Tt(x), Tt(Mt(X, Es(tt, Pt, qt.negate()), U, $))).mul(O(x.t.greaterThan(0).and(x.t.lessThan(1)), _t, d(0))),
        Rt = Xt(R(G(f.xy, Ls($))), A.x),
        Ct = St.mul(Rt).mul(E.rgb).mul(E.w.mul(zt)).mul(s.falloff(ft.mul(ft))),
        $t = F(0).toVar();
      return lt(G(Ct, F(1)).greaterThan(.004), () => {
        const Q = cs(t, J, X, Et(x.t), st(Y), null, r);
        $t.assign(Ct.mul(Q).mul(s.colour))
      }), K($t, 1)
    })(), this.material = g;
    const W = new Bt(this.geometry, g);
    W.frustumCulled = !1, this.scene.add(W)
  }
  set bounces(t) {
    this.count.value = Math.max(0, Math.min(Ft, t))
  }
  draw(t) {
    const s = t.getRenderTarget();
    t.setRenderTarget(this.target), t.render(this.scene, this.camera), t.setRenderTarget(s)
  }
  clear(t) {
    const s = t.getRenderTarget();
    t.setRenderTarget(this.target), t.clear(), t.setRenderTarget(s)
  }
  dispose() {
    this.target.dispose(), this.geometry.dispose(), this.material.dispose()
  }
}
class We {
  constructor(t, s, e) {
    o(this, "material");
    o(this, "albedo", M(0));
    o(this, "ambient", M(.004));
    const n = ms.xz,
      i = n.div(e * 2).add(.5),
      c = At(t, i).rgb.add(At(s, i).rgb),
      h = It(mt(G(n.mul(180), rt(12.9898, 78.233))).mul(43758.5453)),
      r = this.albedo.mul(it(d(.93), d(1.03), h)),
      l = I(R(n.x), R(n.y)),
      u = gt(d(e), d(e * .82), l);
    this.material = new Lt, this.material.colorNode = K(c.mul(r).add(F(this.ambient)).mul(u), 1)
  }
  dispose() {
    this.material.dispose()
  }
}
const Ue = .012,
  je = 22;

function Ye(a, t = je, s) {
  const e = a.shards.map(m => Xe(m, t)),
    n = e.reduce((m, y) => m + (y.length - 1) * 18, 0),
    i = new Float32Array(n * 3),
    c = new Float32Array(n * 3),
    h = new Float32Array(n),
    r = new Float32Array(n);
  let l = 0,
    u = null;
  const b = (m, y, z, j) => {
    if (u) {
      const [L, N, B] = m, [w, V, k] = y;
      i[l * 3] = u[0] * L + u[4] * N + u[8] * B + u[12], i[l * 3 + 1] = u[1] * L + u[5] * N + u[9] * B + u[13], i[l * 3 + 2] = u[2] * L + u[6] * N + u[10] * B + u[14], c[l * 3] = u[0] * w + u[4] * V + u[8] * k, c[l * 3 + 1] = u[1] * w + u[5] * V + u[9] * k, c[l * 3 + 2] = u[2] * w + u[6] * V + u[10] * k
    } else i[l * 3] = m[0], i[l * 3 + 1] = m[1], i[l * 3 + 2] = m[2], c[l * 3] = y[0], c[l * 3 + 1] = y[1], c[l * 3 + 2] = y[2];
    h[l] = z, r[l] = j, l++
  };
  a.shards.forEach((m, y) => {
    var C;
    const z = m.bx - m.ax,
      j = m.bz - m.az,
      L = Math.hypot(z, j),
      N = z / L,
      B = j / L,
      w = -B,
      V = N,
      k = Ue / 2,
      H = e[y];
    u = ((C = s == null ? void 0 : s[y]) == null ? void 0 : C.elements) ?? null;
    const S = (g, T, v) => {
      const W = v ? xs(m, g) : 0;
      return [m.ax + z * g + w * k * T, W, m.az + j * g + V * k * T]
    };
    for (let g = 0; g < H.length - 1; g++) {
      const T = H[g],
        v = H[g + 1];
      for (const q of [1, -1]) {
        const tt = [w * q, 0, V * q],
          x = S(T, q, !1),
          Z = S(v, q, !1),
          J = S(T, q, !0),
          _ = S(v, q, !0),
          ct = q > 0 ? [x, Z, J, Z, _, J] : [x, J, Z, Z, J, _];
        for (const ot of ct) b(ot, tt, 0, m.film)
      }
      const W = xs(m, T),
        f = xs(m, v),
        E = (v - T) * L,
        D = f - W,
        Y = Math.hypot(E, D) || 1,
        P = [-D / Y * N, E / Y, -D / Y * B],
        A = S(T, 1, !0),
        X = S(v, 1, !0),
        U = S(T, -1, !0),
        $ = S(v, -1, !0);
      for (const q of [A, X, U, X, $, U]) b(q, P, 1, m.film)
    }
  });
  const p = new os;
  return p.setAttribute("position", new Ot(i, 3)), p.setAttribute("normal", new Ot(c, 3)), p.setAttribute("edge", new Ot(h, 1)), p.setAttribute("film", new Ot(r, 1)), n ? p.computeBoundingSphere() : p.boundingSphere = new he, p
}

function Xe(a, t) {
  if (Us(a)) return [0, 1];
  const s = js(a.peak),
    e = new Set;
  for (let n = 0; n <= t; n++) e.add(n / t);
  if (e.add(a.peak), a.jag > 0)
    for (const n of [s - hs, s, s + hs]) n > 0 && n < 1 && e.add(n);
  return [...e].sort((n, i) => n - i)
}
class Ze {
  constructor(t, s) {
    o(this, "material");
    o(this, "glow", M(.5));
    o(this, "rim", M(2.3));
    o(this, "own", M(0));
    o(this, "fromLamp", M(0));
    o(this, "near", M(0));
    o(this, "nearFall", M(1.2));
    const e = ms,
      n = Cs,
      i = t.origin(e.xz),
      c = t.at.sub(e),
      h = d(1).sub(t.beamed(e.xz.sub(t.at.xz))),
      r = it(F(i.x, t.at.y, i.y).sub(e), c, this.fromLamp.mul(h)),
      l = pt(r),
      u = pt(Rs.sub(e)),
      b = ws("film", "float"),
      p = ws("edge", "float"),
      m = G(l, n),
      y = R(m),
      z = Xt(y, b),
      j = Xs(z),
      L = d(1).add(this.near.div(G(c, c).mul(this.nearFall).add(1))),
      N = s(e.xz).mul(t.reach(e.xz.sub(t.at.xz))).mul(I(d(1).sub(wt(r).mul(.05)), .4)).mul(L),
      B = m.mul(G(u, n)).greaterThan(0),
      w = O(m.greaterThan(0), n, n.negate()),
      V = yt(I(G(ns(l.negate(), w), u), 0), 40),
      k = z.mul(V.mul(4).add(.3)),
      H = yt(I(G(l, u.negate()), 0), 12),
      S = j.mul(H.mul(3).add(.2)),
      C = O(B, k, S).mul(N).mul(this.glow),
      g = it(z, F(1), .3).mul(N).mul(this.rim).mul(p),
      T = yt(d(1).sub(R(G(u, n))), 4).mul(.05),
      W = Xt(R(G(u, n)), b).mul(this.own).mul(it(d(.18), d(1), p)),
      f = C.add(g).add(j.mul(T)).add(W),
      E = it(d(.08), d(.35), p);
    this.material = new Lt({
      transparent: !0,
      depthWrite: !1,
      side: ge,
      blending: me,
      blendSrc: de,
      blendDst: ue
    }), this.material.colorNode = K(f, E)
  }
  dispose() {
    this.material.dispose()
  }
}
class _e {
  constructor() {
    o(this, "at", M(new Yt(0, .25, 0)));
    o(this, "heading", M(new Vt(1, 0)));
    o(this, "width", M(.05));
    o(this, "edge", M(.41));
    o(this, "spill", M(.08));
    o(this, "spillFall", M(0));
    o(this, "power", M(.85));
    o(this, "colour", M(new Ps("#fff4e6")));
    o(this, "wake", M(new Vt));
    o(this, "last", new Vt(NaN, NaN))
  }
  track(t) {
    if (t <= 0) return;
    const s = this.at.value,
      e = Number.isNaN(this.last.x) ? new Vt : new Vt(s.x - this.last.x, s.z - this.last.y).divideScalar(t);
    this.last.set(s.x, s.z);
    const n = this.wake.value,
      i = 1 - Math.exp(-t * (e.length() > n.length() ? 8 : 1.2));
    n.lerp(e.clampLength(0, 4), i)
  }
  get across() {
    return rt(this.heading.y.negate(), this.heading.x)
  }
  origin(t) {
    const s = this.across;
    return this.at.xz.add(s.mul(G(t.sub(this.at.xz), s)))
  }
  reach(t) {
    const s = G(t, this.heading);
    return this.band(t).mul(this.falloff(s.mul(s)))
  }
  band(t) {
    const s = this.spill.div(G(t, t).mul(this.spillFall).add(1));
    return it(s, d(1), this.beamed(t))
  }
  beamed(t) {
    const s = R(G(t, this.across));
    return d(1).sub(gt(this.width, this.width.add(this.edge), s))
  }
  falloff(t) {
    return this.power.div(t.mul(.06).add(1))
  }
}
class $e {
  constructor(t, s, e, n, i, c = {}) {
    o(this, "sprite");
    o(this, "compute");
    o(this, "brightness", M(3.3));
    o(this, "size", M(.018));
    o(this, "time", M(0));
    o(this, "step", M(1 / 60));
    o(this, "material");
    const h = c.count ?? 4096,
      r = c.reach ?? n * .75,
      l = c.top ?? 1,
      u = new Float32Array(h * 4);
    for (let A = 0; A < h; A++) u.set([(Math.random() * 2 - 1) * r, .01 + Math.pow(Math.random(), 1.6) * l, (Math.random() * 2 - 1) * r, Math.random()], A * 4);
    const b = Vs(u, "vec4"),
      p = Vs(h, "vec4");
    this.compute = jt(() => {
      const A = b.element(xt),
        X = p.element(xt),
        U = this.time,
        $ = F(mt(A.z.mul(1.7).add(U.mul(.13))).add(mt(A.y.mul(3.1).add(U.mul(.21))).mul(.5)), mt(A.x.mul(2.3).add(U.mul(.17))).mul(.3), ds(A.x.mul(1.9).sub(U.mul(.11))).add(mt(A.y.mul(2.7).add(U.mul(.19))).mul(.5))).mul(.025),
        q = A.xyz.sub(t.at),
        tt = Wt(G(q, q).mul(-4)),
        x = F(t.wake.x, 0, t.wake.y).mul(tt).mul(2.5),
        Z = it(X.xyz, $, this.step.mul(.8).min(1)).add(x.mul(this.step));
      X.xyz.assign(Z);
      const J = A.xyz.add(Z.mul(this.step)),
        _ = r * 2,
        ct = It(J.x.add(r).div(_)).mul(_).sub(r),
        ot = It(J.z.add(r).div(_)).mul(_).sub(r),
        ut = It(J.y.sub(.01).div(l)).mul(l).add(.01);
      A.xyz.assign(F(ct, ut, ot))
    })().compute(h, [64]);
    const m = new pe({
        transparent: !0,
        depthWrite: !1,
        blending: qs
      }),
      y = b.toAttribute(),
      z = y.xyz,
      j = y.w,
      L = t.at,
      N = t.origin(z.xz),
      B = z.xz.sub(N),
      w = A => A.div(n * 2).add(.5),
      V = L.y.sub(z.y),
      k = N.add(B.mul(L.y.div(I(V, .001)))),
      H = V.greaterThan(.002).and(R(k.x).lessThan(n)).and(R(k.y).lessThan(n)),
      S = At(s, w(k)).rgb.div(I(t.reach(k.sub(L.xz)), 1e-4)).min(F(2)),
      g = O(H, S, i(z.xz)).mul(t.reach(z.xz.sub(L.xz))),
      T = At(e, w(z.xz)).rgb.mul(d(1).sub(gt(.05, .5, z.y))),
      v = pt(z.sub(F(N.x, L.y, N.y))),
      W = pt(Rs.sub(z)),
      f = yt(I(G(v, W), 0), 6).mul(3).add(.4),
      E = mt(this.time.mul(it(1.5, 4, j)).add(j.mul(60))).mul(.35).add(.65),
      D = wt(fe().sub(.5)).mul(2),
      Y = yt(bt(d(1).sub(D), 0, 1), 2),
      P = g.add(T.mul(.5)).mul(f).mul(E).mul(this.brightness).mul(Y);
    m.positionNode = z, m.scaleNode = this.size.mul(it(.6, 1.4, xe(j.mul(997)))), m.colorNode = K(P, 1), this.material = m, this.sprite = new be(m), this.sprite.count = h, this.sprite.frustumCulled = !1, this.sprite.renderOrder = 3
  }
  update(t, s) {
    this.time.value = s, this.step.value = Math.min(t, .05)
  }
  dispose() {
    this.material.dispose()
  }
}
class Je {
  constructor(t, s, e, n, i, c = 24) {
    o(this, "density", M(.7));
    o(this, "height", M(1));
    o(this, "glow", M(4.9));
    o(this, "forward", M(.3));
    o(this, "top", M(.25));
    o(this, "patchy", M(.11));
    o(this, "patch", M(.8));
    o(this, "stir", M(1.25));
    o(this, "steps");
    o(this, "eye", M(new Yt));
    o(this, "toWorld", M(new Os));
    o(this, "unproject", M(new Os));
    o(this, "drift", M(new Yt));
    o(this, "noise", Te());
    this.light = t, this.direct = s, this.beams = e, this.halfSize = n, this.reaching = i, this.steps = c
  }
  update(t) {
    this.drift.value.x += t * .045, this.drift.value.y += t * .012, this.drift.value.z -= t * .03
  }
  dispose() {
    this.noise.dispose()
  }
  follow(t) {
    t.updateMatrixWorld(), this.eye.value.setFromMatrixPosition(t.matrixWorld), this.toWorld.value.copy(t.matrixWorld), this.unproject.value.copy(t.projectionMatrixInverse)
  }
  node(t) {
    const {
      light: s,
      halfSize: e
    } = this, n = s.at, i = c => c.div(e * 2).add(.5);
    return jt(() => {
      const c = we(is, t, this.unproject),
        h = this.toWorld.mul(K(c, 1)).xyz,
        r = this.eye,
        l = h.sub(r),
        u = pt(l),
        b = O(t.greaterThanEqual(.99999), d(60), wt(l)),
        p = O(R(u.y).greaterThan(1e-5), u.y, d(1e-5)),
        m = this.top.sub(r.y).div(p),
        y = r.y.negate().div(p),
        z = I(Nt(m, y), 0),
        j = Nt(I(m, y), b),
        N = I(j.sub(z), 0).div(this.steps),
        B = ye(ze),
        w = this.forward,
        V = w.mul(w),
        k = F(0).toVar(),
        H = d(0).toVar();
      return ls(this.steps, ({
        i: S
      }) => {
        const C = z.add(d(S).add(B).mul(N)),
          g = r.add(u.mul(C)),
          T = Wt(G(g.xz.sub(n.xz), g.xz.sub(n.xz)).mul(-1.6)),
          v = g.sub(F(s.wake.x, 0, s.wake.y).mul(T.mul(this.stir).mul(.35))),
          W = Me(this.noise, v.div(this.patch).add(this.drift)).level(d(0)).r,
          f = gt(.25, .75, W).mul(2).sub(1).mul(this.patchy).add(1),
          E = this.density.mul(Wt(g.y.max(0).negate().div(this.height))).mul(f.max(0)),
          D = s.origin(g.xz),
          Y = g.xz.sub(D),
          P = n.y.sub(g.y),
          A = D.add(Y.mul(n.y.div(I(P, .001)))),
          X = P.greaterThan(.002).and(R(A.x).lessThan(e)).and(R(A.y).lessThan(e)),
          U = At(this.direct, i(A)).level(d(0)).rgb.div(I(s.reach(A.sub(n.xz)), 1e-4)).min(F(2)),
          $ = O(X, U, this.reaching(g.xz, !0)),
          q = G(pt(g.sub(F(D.x, n.y, D.y))), u.negate()),
          tt = V.oneMinus().div(yt(V.add(1).sub(w.mul(q).mul(2)), 1.5)).mul(1 / (4 * Math.PI)),
          x = $.mul(s.reach(g.xz.sub(n.xz))).mul(tt),
          Z = d(1).sub(gt(0, n.y.mul(1.5).add(.06), g.y)),
          J = At(this.beams, i(g.xz)).level(d(0)).rgb.mul(Z).mul(.08),
          _ = Wt(H.negate());
        k.addAssign(x.add(J).mul(E).mul(N).mul(_)), H.addAssign(E.mul(N))
      }), K(k.mul(this.glow), Wt(H.negate()))
    })()
  }
}
class Qe {
  constructor(t) {
    o(this, "group", new Gs);
    o(this, "glow", M(21));
    o(this, "length", null);
    o(this, "parts", []);
    o(this, "body");
    o(this, "lenses", []);
    const s = new Hs(.07, .05, 1),
      e = new Lt;
    e.colorNode = K(F(.014, .014, .016), 1), this.body = new Bt(s, e);
    const n = new Ws(1, .03),
      i = new Lt;
    i.colorNode = K(t.colour.mul(this.glow), 1), i.polygonOffset = !0, i.polygonOffsetFactor = -1, i.polygonOffsetUnits = -4;
    for (const c of [1, -1]) {
      const h = new Bt(n, i);
      h.rotation.y = c * Math.PI / 2, h.position.x = c * .0355, this.group.add(h), this.lenses.push(h)
    }
    this.group.add(this.body), this.parts.push(s, e, n, i)
  }
  place(t) {
    const s = t.at.value,
      e = t.heading.value;
    this.group.position.copy(s), this.group.rotation.y = -Math.atan2(e.y, e.x);
    const n = this.length === null ? Math.max(.06, t.width.value * 2 + t.edge.value) : Math.max(.02, this.length - .04);
    for (const i of this.lenses) i.scale.x = n;
    this.body.scale.z = this.length === null ? Math.max(.3, n + .08) : this.length
  }
  dispose() {
    for (const t of this.parts) t.dispose()
  }
}

function Ke(a) {
  if (!a.blocks.length) return null;
  const t = a.blocks.map(e => {
      const n = new Hs(e.w, e.height, e.d);
      return n.rotateY(-e.yaw), n.translate(e.x, e.height / 2, e.z), n
    }),
    s = Fe(t);
  for (const e of t) e.dispose();
  return s
}
class ta {
  constructor(t, s, e) {
    o(this, "material");
    o(this, "albedo", M(.2));
    const n = ms,
      i = t.origin(n.xz),
      c = pt(F(i.x, t.at.y, i.y).sub(n)),
      h = e(n.xz).mul(t.reach(n.xz.sub(t.at.xz))).mul(I(G(Cs, c), 0));
    this.material = new Lt, this.material.colorNode = K(h.add(F(s)).mul(this.albedo), 1)
  }
  dispose() {
    this.material.dispose()
  }
}
class ra {
  constructor(t, s) {
    o(this, "group", new Gs);
    o(this, "light", new _e);
    o(this, "halfSize");
    o(this, "field");
    o(this, "buffers");
    o(this, "direct");
    o(this, "beams");
    o(this, "floor");
    o(this, "glass");
    o(this, "blocks");
    o(this, "dust");
    o(this, "haze");
    o(this, "reflections", !0);
    o(this, "lamp");
    o(this, "shardsMesh");
    o(this, "blocksMesh");
    o(this, "drawGlass");
    o(this, "disposables", []);
    o(this, "warming", null);
    o(this, "layout");
    if (!Se(t)) throw new Error("The dichroic field needs WebGPU (compute shaders).");
    const e = s.halfSize ?? 6,
      n = s.mapSize ?? 1024;
    this.halfSize = e, this.drawGlass = s.drawGlass ?? !0, this.layout = {
      count: s.count ?? at.count,
      spacing: s.spacing ?? at.spacing,
      strays: s.strays ?? at.strays,
      blocks: s.blocks ?? at.blocks,
      fewestBlocks: s.fewestBlocks ?? at.fewestBlocks,
      blockSize: s.blockSize ?? at.blockSize,
      blockHeight: s.blockHeight ?? at.blockHeight
    };
    const i = s.capacity ?? (s.count ?? at.count) + 4 * (s.blocks ?? at.blocks);
    this.buffers = new Pe(i, s.gridDim ?? 32, e), this.field = this.deal(s.seed, s.lane), this.buffers.write(this.field, Bs(ys(this.field), e, this.buffers.dim)), this.direct = new Ce(this.buffers, this.light, n), this.beams = new He(this.buffers, this.light, n, this.direct.spread), this.floor = new We(this.direct.map, this.beams.target.texture, e);
    const c = l => this.direct.reaching(l);
    this.glass = new Ze(this.light, c), this.blocks = new ta(this.light, this.floor.ambient, c), this.haze = new Je(this.light, this.direct.map, this.beams.target.texture, e, (l, u) => this.direct.reaching(l, u)), this.dust = new $e(this.light, this.direct.map, this.beams.target.texture, e, c);
    const h = new Ws(e * 2, e * 2);
    h.rotateX(-Math.PI / 2);
    const r = new Bt(h, this.floor.material);
    r.renderOrder = -1, this.shardsMesh = new Bt(this.glassOf(this.field), this.glass.material), this.shardsMesh.renderOrder = 1, this.shardsMesh.visible = this.drawGlass, this.blocksMesh = new Bt(new os, this.blocks.material), this.placeBlocks(), this.lamp = new Qe(this.light), this.group.add(r, this.blocksMesh, this.shardsMesh, this.lamp.group, this.dust.sprite), this.disposables.push(h, this.lamp, this.direct, this.beams, this.floor, this.glass, this.blocks, this.dust, this.haze)
  }
  set bounces(t) {
    this.reflections = t > 0, this.beams.bounces = t
  }
  deal(t, s) {
    const e = Math.max(0, Math.round(this.layout.blocks)),
      n = Math.max(0, this.buffers.capacity - 4 * e);
    return Le({
      seed: t,
      ...this.layout,
      blocks: Math.min(e, Math.floor(this.buffers.capacity / 4)),
      count: Math.min(Math.round(this.layout.count), n),
      halfSize: this.halfSize,
      lane: s
    })
  }
  reseed(t) {
    this.show(this.deal(t, this.field.lane))
  }
  show(t) {
    const s = t.blocks !== this.field.blocks;
    this.field = t, this.buffers.write(t, Bs(ys(t), this.halfSize, this.buffers.dim)), this.drawGlass && (this.shardsMesh.geometry.dispose(), this.shardsMesh.geometry = this.glassOf(t)), s && this.placeBlocks()
  }
  glassOf(t) {
    return this.drawGlass ? Ye(t) : new os
  }
  placeBlocks() {
    const t = Ke(this.field);
    this.blocksMesh.geometry.dispose(), this.blocksMesh.geometry = t ?? new os, this.blocksMesh.visible = t !== null
  }
  update(t, s = 1 / 60, e = 0) {
    this.warming || (this.light.track(s), this.haze.update(s), this.dust.update(s, e), this.dust.sprite.visible && t.compute(this.dust.compute), this.lamp.place(this.light), t.compute(this.direct.compute), this.reflections ? (t.compute(this.beams.compute), this.beams.draw(t)) : this.beams.clear(t))
  }
  warm(t) {
    return this.warming ?? (this.warming = (async () => {
      try {
        await t.compileComputeAsync(this.direct.compute), await t.compileComputeAsync(this.beams.compute), await t.compileComputeAsync(this.dust.compute)
      } finally {
        this.warming = null
      }
    })()), this.warming
  }
  dispose() {
    this.shardsMesh.geometry.dispose(), this.blocksMesh.geometry.dispose();
    for (const t of this.disposables) t.dispose();
    this.group.removeFromParent()
  }
}
class ha {
  constructor(t) {
    o(this, "x", 0);
    o(this, "z", 0);
    o(this, "y");
    o(this, "heading", 0);
    o(this, "focus", 0);
    o(this, "auto", 1);
    o(this, "held", !1);
    o(this, "idleAfter");
    o(this, "laneSpeed");
    o(this, "beamRest", .05);
    o(this, "beamSwept", .2);
    o(this, "clearance", .25);
    o(this, "turnPace", 3);
    o(this, "options");
    o(this, "aim", {
      x: 0,
      z: 0
    });
    o(this, "wantY");
    o(this, "idle", 1 / 0);
    o(this, "lane", 0);
    o(this, "vx", 0);
    o(this, "vz", 0);
    o(this, "ray", new ke);
    o(this, "plane", new ve(new Yt(0, 1, 0), 0));
    o(this, "hit", new Yt);
    o(this, "ndc", new Vt);
    o(this, "onLane", {
      x: 0,
      z: 0
    });
    o(this, "blocks", () => []);
    this.options = {
      height: .08,
      lowest: .08,
      highest: 1.1,
      idleAfter: 5,
      laneSpeed: .8,
      ...t
    }, this.idleAfter = this.options.idleAfter, this.laneSpeed = this.options.laneSpeed, this.y = this.wantY = this.options.height, Ut(0, this.onLane, zs(this.options.halfSize)), this.x = this.onLane.x, this.z = this.onLane.z
  }
  get height() {
    return this.wantY
  }
  aimAt(t, s) {
    const e = this.options.halfSize - .3;
    this.aim.x = et.clamp(t, -e, e), this.aim.z = et.clamp(s, -e, e), this.idle = 0
  }
  pointAt(t, s, e) {
    this.ndc.set(s, e), this.ray.setFromCamera(this.ndc, t), this.plane.constant = -this.y;
    const n = this.ray.ray.intersectPlane(this.plane, this.hit);
    return n ? {
      x: n.x,
      z: n.z
    } : null
  }
  lift(t) {
    const {
      lowest: s,
      highest: e
    } = this.options;
    this.wantY = et.clamp(this.wantY * Math.exp(t), s, e)
  }
  setHeight(t) {
    const {
      lowest: s,
      highest: e
    } = this.options;
    this.wantY = et.clamp(t, s, e)
  }
  keepOff(t) {
    this.blocks = t
  }
  outOfBlocks(t) {
    for (const s of this.blocks()) {
      if (this.y > s.height + this.clearance) continue;
      const e = Math.cos(s.yaw),
        n = Math.sin(s.yaw),
        i = t.x - s.x,
        c = t.z - s.z;
      let h = i * e + c * n,
        r = -i * n + c * e;
      const l = s.w / 2 + this.clearance,
        u = s.d / 2 + this.clearance;
      Math.abs(h) >= l || Math.abs(r) >= u || (l - Math.abs(h) < u - Math.abs(r) ? h = Math.sign(h || 1) * l : r = Math.sign(r || 1) * u, t.x = s.x + h * e - r * n, t.z = s.z + h * n + r * e)
    }
    return t
  }
  letGo() {
    this.idle = 1 / 0
  }
  get free() {
    return this.idle > this.idleAfter
  }
  update(t) {
    if (this.held || t <= 0) return;
    this.idle += t;
    const s = this.idle > this.idleAfter;
    this.auto = et.damp(this.auto, s ? 1 : 0, s ? .6 : 6, t);
    const e = zs(this.options.halfSize),
      n = Ut(this.lane, {
        x: 0,
        z: 0
      }, e),
      i = Ut(this.lane + .001, {
        x: 0,
        z: 0
      }, e),
      c = Math.hypot(i.x - n.x, i.z - n.z) / .001;
    this.lane = (this.lane + this.laneSpeed * t * this.auto / Math.max(c, .1)) % (Math.PI * 2), Ut(this.lane, this.onLane, e);
    const h = this.outOfBlocks({
        x: et.lerp(this.aim.x, this.onLane.x, this.auto),
        z: et.lerp(this.aim.z, this.onLane.z, this.auto)
      }),
      r = this.x,
      l = this.z,
      u = this.outOfBlocks({
        x: et.damp(this.x, h.x, 8.5, t),
        z: et.damp(this.z, h.z, 8.5, t)
      });
    this.x = u.x, this.z = u.z, this.y = et.damp(this.y, this.wantY, 6, t), this.steer(r, l, t)
  }
  carry(t, s, e) {
    if (e <= 0) return;
    const n = this.x,
      i = this.z;
    this.x = t, this.z = s, this.y = et.damp(this.y, this.wantY, 6, e), this.auto = 0, this.steer(n, i, e)
  }
  steer(t, s, e) {
    this.vx = et.damp(this.vx, (this.x - t) / e, 6, e), this.vz = et.damp(this.vz, (this.z - s) / e, 6, e);
    const n = Math.hypot(this.vx, this.vz);
    if (n > .08) {
      let h = (Math.atan2(this.vz, this.vx) + Math.PI / 2 - this.heading) % Math.PI;
      h > Math.PI / 2 && (h -= Math.PI), h < -Math.PI / 2 && (h += Math.PI), this.heading += h * (1 - Math.exp(-e * Math.min(this.turnPace, n * 2.5)))
    }
    const i = et.smoothstep(n, .1, 2.5);
    this.focus = et.damp(this.focus, i, 2.5, e)
  }
  write(t) {
    t.at.value.set(this.x, this.y, this.z), t.heading.value.set(Math.cos(this.heading), Math.sin(this.heading)), t.width.value = et.lerp(this.beamRest, this.beamSwept, this.focus)
  }
}
class ua {
  constructor(t = {
    strength: .93,
    radius: .5,
    threshold: 1
  }, s = 36) {
    o(this, "vignette", M(2));
    o(this, "lens");
    o(this, "bloomNode", null);
    this.look = t, this.lens = new Oe(s), this.lens.aperture.value = .18, this.lens.cap.value = .02
  }
  node(t, s, e = !1) {
    const n = t.getTextureNode("output"),
      i = s ? Ns(s.node(t.getTextureNode("depth").r), null, null, {
        type: rs,
        resolutionScale: .5
      }) : null,
      c = i ? K(n.rgb.mul(i.a).add(i.rgb), 1) : n,
      h = e ? this.lens.through(Ns(c, null, null, {
        type: rs
      }), t.getTextureNode("depth")) : c,
      r = Ae(h, this.look.strength, this.look.radius, this.look.threshold);
    r.smoothWidth.value = .25, this.bloomNode = r;
    const l = wt(is.sub(.5)),
      u = gt(.22, .95, l).mul(this.vignette).oneMinus(),
      b = It(mt(G(is, rt(12.9898, 78.233))).mul(43758.5453)),
      p = It(mt(G(is, rt(93.9898, 67.345))).mul(24634.6345)),
      m = b.add(p).sub(1).div(255);
    return K(h.rgb.add(r.rgb).mul(u).add(m), 1)
  }
  get strength() {
    return this.look.strength
  }
  set strength(t) {
    this.look.strength = t, this.bloomNode && (this.bloomNode.strength.value = t)
  }
}
export {
  ra as D, ca as F, ha as L, Ft as M, Xs as a, ua as b, Xt as f, la as r, Ye as s, Ie as w
};