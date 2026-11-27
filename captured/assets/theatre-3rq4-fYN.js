var Ue = Object.defineProperty;
var $e = (h, o, t) => o in h ? Ue(h, o, {
  enumerable: !0,
  configurable: !0,
  writable: !0,
  value: t
}) : h[o] = t;
var w = (h, o, t) => $e(h, typeof o != "symbol" ? o + "" : o, t);
import {
  i as D,
  m as et,
  as as ot,
  v as it,
  x as X,
  o as Q,
  y as Et,
  a7 as Ct,
  l as bt,
  z as ct,
  bq as zt,
  a5 as Ye,
  I as jt,
  ak as nt,
  aE as Se,
  q as pt,
  n as dt,
  aG as Qe,
  aF as Wt,
  F as Jt,
  c1 as te,
  U as Fe,
  ab as Xe,
  u as G,
  a_ as Bt,
  a6 as st,
  aq as Mt,
  bR as It,
  aC as Pe,
  aD as Le,
  ax as Nt,
  c2 as Ze,
  bE as Qt,
  aZ as qe,
  aU as q,
  j as M,
  bc as Ot,
  bJ as Je,
  bZ as Ft,
  bb as Rt,
  bd as he,
  r as Z,
  aV as ts,
  aW as es,
  c3 as ss,
  c4 as ns,
  h as je
} from "./codevember-DZnWM2p0.js";
import {
  i as Kt
} from "./device-BjAlnH9D.js";
import {
  W as is,
  e as os
} from "./scene-BFmPzd3Y.js";
import {
  g as rt,
  a as as,
  h as rs,
  I as hs,
  c as Ie,
  b as ls,
  S as cs,
  l as us,
  e as le,
  i as ds,
  f as ps,
  u as fs,
  C as ms,
  t as gs
} from "./incal-hunjqHQb.js";
import {
  b as ce,
  a as yt
} from "./tour-world-DBxwXE8r.js";
import {
  P as ws
} from "./pick-CFzEyvS4.js";
import "./panel-CekO1Wok.js";
import "./values-BVj0PxuC.js";
import "./settle-CtqUkAcO.js";
import "./rng-CXptGRYr.js";
import "./sites-D4o6zQ1Z.js";
import "./BufferGeometryUtils-CCLN_Tpk.js";
import "./three.module-DuJ7aB0h.js";
import "./cloud-volume-DnOXOMsP.js";
import "./cloud-noise-7u1VXvl-.js";
import "./data-url-C7upSYRT.js";
const ys = it(.32, .6, .86),
  Ne = it(.2, .43, .76),
  kt = .1,
  Oe = 1.15,
  Ae = 1.05,
  xs = .32,
  Ce = -.12,
  _e = .3,
  vs = [{
    horizon: .36,
    vanish: .62,
    planet: [.24, .42]
  }, {
    horizon: .44,
    vanish: .36,
    planet: [.8, .4]
  }, {
    horizon: .86,
    vanish: .5,
    tower: !0
  }, {
    horizon: .14,
    vanish: .55
  }, {
    horizon: .5,
    vanish: .34,
    hull: !0
  }, {
    horizon: .5,
    vanish: .64,
    planet: [.3, .45]
  }, {
    horizon: .42,
    vanish: .5,
    planet: [.74, .5]
  }],
  ue = 6;

function Pt(h) {
  const o = h + kt,
    t = o + Oe,
    e = 1 + kt,
    s = e + Ae,
    i = h * Ce,
    n = h * _e;
  return [
    [-t, i, e, s],
    [i + kt, t, e, s],
    [-t, -o, -1, 1],
    [o, t, -1, 1],
    [-t, n, -s, -e],
    [n + kt, t, -s, -e]
  ]
}

function Re(h, o, t, e, s, i) {
  const n = vs[h],
    a = zt(it(o.mul(2.2), t.mul(2.2), h * 1.7)).mul(.012),
    r = t.add(a).sub(s.mul(n.horizon)),
    l = o.sub(e.mul(n.vanish)),
    c = rt(Q(r).div(i), 1.5),
    d = 8,
    f = bt(nt(l, r)),
    x = l.atan(r),
    u = rt(Q(Ct(x.mul(d / Math.PI)).sub(.5)).mul(Math.PI / d).mul(f).div(i), 1.15).mul(ct(0, r)).mul(Et(s.mul(.05), s.mul(.16), f)),
    m = X(r, 1e-4).div(s.mul(.035)),
    b = Se(m),
    v = Q(Ct(b.add(.5)).sub(.5)),
    y = rt(v.mul(r).mul(Math.LN2).div(i), 1.15).mul(ct(1, m));
  let T = X(c, X(u.mul(.6), y.mul(.5)));
  if (n.planet) {
    const [p, g] = n.planet, z = pt(s.mul(n.horizon * .22), e.mul(.07)), E = nt(o.sub(e.mul(p)), t.sub(s.mul(n.horizon * g))), k = rt(Q(bt(E).sub(z)).div(i), 1), L = bt(nt(E.x.mul(.94).add(E.y.mul(.3)), E.y.mul(3.2))), S = rt(Q(L.sub(z.mul(1.7))).mul(.45).div(i), .9).mul(X(ct(z, bt(E)), ct(0, E.y)));
    T = X(T, X(k, S).mul(.75))
  }
  if (n.tower) {
    const p = ot(t.div(s.mul(n.horizon)), 0, 1),
      g = e.mul(et(.11, .2, p)),
      z = Q(Q(o.sub(e.mul(.5))).sub(g)),
      E = ct(s.mul(.14), t).mul(ct(t, s.mul(n.horizon))),
      k = rt(Q(bt(nt(o.sub(e.mul(.5)).div(1.6), t.sub(s.mul(.14)))).sub(e.mul(.16))).div(i), 1).mul(ct(t, s.mul(.14)));
    T = X(T, X(rt(z.div(i), 1.15).mul(E), k).mul(.75))
  }
  if (n.hull) {
    const p = nt(o.sub(e.mul(.42)), t.sub(s.mul(n.horizon + .2))),
      g = bt(nt(p.x, p.y.mul(5.5))),
      z = rt(Q(g.sub(e.mul(.24))).mul(.3).div(i), 1).mul(ct(p.y, 0));
    T = X(T, z.mul(.75))
  }
  return T
}

function Ve(h, o, t, e, s, i, n) {
  const a = Ct(t.div(s).mul(.7).add(e.div(i).mul(.3)).sub(n.time.mul(.28)).add(o * .37)),
    r = Et(.22, 0, Q(a.sub(.5)));
  return h.mul(D(1).add(n.drawing.mul(r.mul(1.3).sub(.35))))
}

function De(h, o) {
  const t = zt(it(h.mul(.9), 2.2)).mul(.6).add(zt(it(h.mul(3.7), 6.1)).mul(.4));
  return et(o.paper, et(o.paper, o.sandShade, .35), t.mul(.07).add(.03))
}

function bs(h, o, t, e, s, i) {
  const n = o.mul(2),
    a = D(2),
    r = h.x.add(o),
    l = D(1).sub(h.y);
  let c = Re(ue, r, l, n, a, t);
  return i && (c = Ve(c, ue, r, l, n, a, i)), et(De(h, e), Ne, ot(c.mul(.72), 0, 1)).mul(D(1).add(s))
}

function Ms(h, o, t, e, s, i, n = null) {
  const a = it(e.paper).toVar(),
    r = o.add(kt),
    l = r.add(Oe),
    c = D(1 + kt),
    d = c.add(Ae),
    f = D(xs),
    x = X(Q(h.x).sub(l.add(f)).div(l.add(f)), Q(h.y).sub(d.add(f)).div(d.add(f))),
    u = De(h, e).mul(D(1).sub(Et(-.5, 0, x).mul(.1))).toVar(),
    m = Q(Q(h.x).sub(o.add(.03))),
    b = Q(Q(h.y).sub(1.03)),
    v = X(rt(m.div(t), 1.1), rt(b.div(t), 1.1)),
    y = h.y.atan(h.x),
    T = rt(Q(Ct(y.mul(12 / Math.PI)).sub(.5)).mul(Math.PI / 12).mul(bt(h)).div(t), 1).mul(ct(.1, zt(it(bt(h).mul(2.3), Ye(y.mul(12 / Math.PI)), 1.3))));
  u.assign(et(u, ys, X(v.mul(.5), T.mul(.22)).mul(s))), a.assign(u);
  const p = (j, I, _, H) => h.x.greaterThan(j).and(h.x.lessThan(I)).and(h.y.greaterThan(_)).and(h.y.lessThan(H)),
    g = (j, I, _, H, V = D(0)) => {
      const O = pt(h.x.sub(j), I.sub(h.x)),
        Y = pt(h.y.sub(_), H.sub(h.y));
      return rt(pt(O, Y).div(t), D(.034).mul(V.mul(.7).add(1)).div(t))
    },
    z = (j, I) => et(j, e.ink, I.mul(.88)),
    E = (j, I, _, H, V, O, Y, N, C) => {
      const B = j.slots[_],
        J = Y.sub(O).div(C.sub(N)),
        F = B.z.mul(j.size.x).div(X(B.w.mul(j.size.y), 1e-6)),
        tt = pt(J.div(X(F, 1e-6)), 1),
        mt = pt(F.div(J), 1),
        Tt = H.sub(.5).mul(tt).add(.5),
        at = V.sub(.5).mul(mt).add(.5),
        xt = B.w.mul(j.size.y).mul(mt).div(C.sub(N)).mul(t),
        gt = ot(Se(X(xt, 1e-4)), 0, 6),
        K = nt(Qe(gt).mul(.5)).div(j.size),
        W = nt(ot(B.x.add(Tt.mul(B.z)), B.x.add(K.x), B.x.add(B.z).sub(K.x)), ot(B.y.add(at.mul(B.w)), B.y.add(K.y), B.y.add(B.w).sub(K.y))),
        $ = Wt(I, W).level(gt);
      return Jt(te($.rgb), $.a)
    },
    k = (j, I, _, H, V, O) => E(j, j.album, I, h.x.sub(_).div(H.sub(_)), O.sub(h.y).div(O.sub(V)), _, H, V, O).rgb,
    L = (j, I, _, H, V, O) => {
      const Y = j.lit[I],
        N = H.sub(_).mul(.5),
        C = O.sub(V).mul(.5),
        B = h.x.sub(_).div(H.sub(_)),
        J = O.sub(h.y).div(O.sub(V)),
        F = j.depth.mul(Y),
        tt = Y,
        mt = at => {
          const xt = F.mul(at / (j.layers.length - 1)).add(1),
            gt = D(1).div(xt).sub(1),
            K = B.add(j.peek.x.mul(gt).div(N.mul(2))),
            W = J.sub(j.peek.y.mul(gt).div(C.mul(2))),
            $ = X(X(K.negate(), K.sub(1)), 0),
            ht = at < j.layers.length - 1,
            ut = ht ? dt($.greaterThan(0), dt(K.lessThan(.5), $.mul(.7), D(1).sub($.mul(.7))), K) : ot(K, 0, 1),
            wt = ot(ht ? W.sub($.mul(.09)) : W, 0, 1);
          return E(j, j.layers[at], I, ut, wt, _, H, V, O)
        },
        Tt = mt(j.layers.length - 1).rgb.toVar();
      for (let at = j.layers.length - 2; at >= 0; at--) {
        const xt = mt(at),
          gt = ot(xt.a.sub(D(.5).mul(D(1).sub(tt))).div(.5), 0, 1);
        Tt.assign(et(Tt, xt.rgb, gt))
      }
      return Tt
    },
    S = o.mul(Ce),
    P = o.mul(_e);
  [
    [l.negate(), S, c, d],
    [S.add(kt), l, c, d],
    [l.negate(), r.negate(), D(-1), D(1)],
    [r, l, D(-1), D(1)],
    [l.negate(), P, d.negate(), c.negate()],
    [P.add(kt), l, d.negate(), c.negate()]
  ].forEach(([j, I, _, H], V) => {
    jt(p(j, I, _, H), () => {
      const O = I.sub(j),
        Y = H.sub(_),
        N = h.x.sub(j),
        C = H.sub(h.y);
      let B = Re(V, N, C, O, Y, t);
      n && (B = Ve(B, V, N, C, O, Y, n));
      const J = et(u, Ne, ot(B.mul(.72), 0, 1)).toVar();
      if (n) {
        const F = n.shown[V].mul(ct(1e-6, n.slots[V].z)),
          tt = it(0).toVar();
        jt(n.layered[V].mul(n.lit[V]).greaterThan(.002), () => {
          tt.assign(L(n, V, j, I, _, H))
        }).Else(() => {
          tt.assign(k(n, V, j, I, _, H))
        });
        const mt = et(tt, u, D(.1).mul(D(1).sub(n.lit[V])));
        J.assign(et(J, mt, F))
      }
      a.assign(z(J, g(j, I, _, H, n ? n.lit[V] : D(0))))
    })
  });
  const R = X(Q(h.x).sub(l.add(f)), Q(h.y).sub(d.add(f)));
  return jt(R.greaterThan(0), () => {
    const j = et(e.ink, e.mesaShade, .35),
      I = zt(it(h.x.mul(.6), h.y.mul(9), 1.1));
    a.assign(et(j, e.ink, ot(I.mul(.12).add(Et(.14, 0, R).mul(.4)), 0, 1)))
  }).Else(() => {
    a.assign(a.mul(D(1).add(i)))
  }), a
}

function ks() {
  return {
    eye: G(new st),
    win: G(new Bt(0, 0, 1, 1)),
    aspect: G(1),
    screen: G(900),
    cutTan: G(Math.tan(15 * Math.PI / 180)),
    cutAspect: G(1),
    front: G(1),
    back: G(2),
    rim: G(0),
    shade: G(0),
    light: G(new st(-.35, .55, 1).normalize()),
    shadow: G(.32),
    soft: G(4),
    mount: G(.03),
    hatch: G(1),
    guides: G(1),
    grain: G(.05),
    door: G(new Bt(0, 0, 0, 0)),
    doorShown: G(0),
    doorRule: G(0),
    blank: G(0)
  }
}

function zs(h, o, t, e = null, s = null) {
  return Fe(() => {
    const i = Xe(),
      n = i.x.mul(2).sub(1),
      a = D(1).sub(i.y.mul(2)),
      r = o.win,
      l = o.eye,
      c = it(r.x.add(n.mul(r.z)), r.y.add(a.mul(r.w)), o.front.negate()).sub(l),
      d = pt(c.z, D(-1e-5)),
      f = o.cutTan,
      x = o.cutAspect,
      u = K => K.mul(r.w).mul(2).div(o.screen),
      m = K => zt(it(K.mul(.7), 3.3)).mul(.5).add(zt(it(K.mul(.45), 9.1)).mul(.5)),
      b = (K, W, $, ht) => {
        const ut = Q(Ct(K.div(W).add(ht)).sub(.5)).mul(W);
        return Et($, $.mul(.35), ut)
      },
      v = o.front.negate().sub(l.z).div(d),
      y = l.add(c.mul(v)),
      T = o.front.mul(f),
      p = T.mul(x),
      g = K => K.div(T).mul(450),
      z = Q(y.x).lessThanEqual(p).and(Q(y.y).lessThanEqual(T)).and(v.greaterThan(0)),
      E = o.mount.mul(T),
      k = Q(y.x).lessThanEqual(p.add(E)).and(Q(y.y).lessThanEqual(T.add(E))).and(v.greaterThan(0)),
      L = it(0).toVar(),
      S = D(0).toVar(),
      P = o.light,
      A = K => G(K.place),
      R = h.map(A),
      j = (K, W) => {
        const ht = R[K].x.mul(f),
          ut = ht.mul(x);
        return nt(W.x.div(ut.mul(2)).add(.5).sub(R[K].y), D(.5).sub(W.y.div(ht.mul(2))))
      },
      I = (K, W) => {
        if (h[K].kind !== "land") return ot(W, 0, 1);
        const $ = X(X(W.x.negate(), W.x.sub(1)), 0);
        return nt(dt($.greaterThan(0), dt(W.x.lessThan(.5), $.mul(.7), D(1).sub($.mul(.7))), W.x), ot(W.y.add($.mul(.09)), 0, 1))
      },
      _ = (K, W) => {
        const $ = X(W.x.negate(), W.x.sub(1));
        return dt($.greaterThan(0), ct($, 1).mul(D(1).sub(Et(0, .12, Q(R[K].y)))), D(1))
      },
      H = (K, W, $) => {
        const [ht, ut] = h[K].textures, wt = Wt(ht, W).level($);
        if (!ut) return wt;
        const Ut = Wt(ut, W).level($);
        return et(wt, Ut, Et(0, 1, h[K].blend))
      },
      V = K => ot(K.sub(D(.5).mul(D(1).sub(o.rim))).div(.5), 0, 1);
    h.forEach((K, W) => {
      const $ = R[W],
        ht = $.x.negate().sub(l.z).div(d),
        ut = l.add(c.mul(ht)),
        wt = j(W, ut),
        Ut = ht.greaterThanEqual(v).and(z),
        ne = H(W, I(W, wt), $.z),
        ie = V(ne.a).mul($.w).mul(_(W, wt)).mul(dt(Ut, 1, 0)),
        $t = te(ne.rgb).toVar();
      if (W > 0) {
        const oe = R[W - 1],
          We = $.x.sub(oe.x),
          Be = ut.add(P.mul(We.div(X(P.z, .05)))),
          ae = j(W - 1, Be),
          Ke = H(W - 1, I(W - 1, ae), o.soft),
          re = V(Ke.a).mul(oe.w).mul(_(W - 1, ae)).mul(o.shade),
          Yt = nt(wt.x.mul(x), wt.y).mul(900),
          Ge = b(Yt.x.mul(.47).add(Yt.y.mul(.88)), D(5.5), D(.9), zt(it(Yt.mul(.02), 1.7)).mul(.3)).mul(ct(.3, re)).mul(o.hatch).mul(.55);
        $t.assign(et($t.mul(D(1).sub(re.mul(o.shadow))), t.ink, Ge))
      }
      L.addAssign($t.mul(ie.mul(D(1).sub(S)))), S.addAssign(ie.mul(D(1).sub(S)))
    });
    const O = et(t.horizon, t.sky, .5).mul(D(1).add(m(g(nt(y.x, y.y))).mul(o.grain))).toVar();
    jt(o.blank.greaterThan(0), () => {
      O.assign(et(O, bs(nt(y.x, y.y).div(T), x, u(v).div(T), t, m(i.mul(nt(o.aspect, 1)).mul(900)).mul(o.grain), e), o.blank))
    });
    const Y = L.add(O.mul(D(1).sub(S))),
      N = it(t.ink),
      C = u(v),
      B = it(t.paper).toVar();
    jt(z.not().and(k.not()), () => {
      B.assign(Ms(nt(y.x, y.y).div(T), x, C.div(T), t, o.guides.mul(dt(v.greaterThan(0), 1, 0)), m(i.mul(nt(o.aspect, 1)).mul(900)).mul(o.grain), e))
    });
    const J = dt(z, Y, dt(k, N, B));
    if (!s) return Jt(J, 1);
    const F = o.door,
      tt = n.greaterThan(F.x).and(n.lessThan(F.z)).and(a.greaterThan(F.y)).and(a.lessThan(F.w)).and(o.doorShown.greaterThan(0)),
      mt = te(Wt(s, i).level(D(0)).rgb),
      Tt = pt(pt(n.sub(F.x), F.z.sub(n)).mul(o.aspect), pt(a.sub(F.y), F.w.sub(a))),
      at = o.screen.mul(.5),
      xt = rt(Tt.mul(at), o.doorRule.mul(at)).mul(ot(o.doorRule.mul(at), 0, 1)),
      gt = et(et(J, mt, o.doorShown), t.ink, xt.mul(.88));
    return Jt(dt(tt, gt, J), 1)
  })()
}

function de(h, o, {
  cols: t = 64,
  rows: e = 36,
  from: s = 1,
  to: i = 2e4
} = {}) {
  const n = new Float32Array(t * e).fill(NaN),
    {
      eye: a,
      ahead: r,
      right: l,
      up: c,
      tanHalf: d,
      aspect: f
    } = h,
    x = o.size;
  for (let u = 0; u < e; u++) {
    const m = (1 - (u + .5) / e * 2) * d;
    for (let b = 0; b < t; b++) {
      const v = ((b + .5) / t * 2 - 1) * d * f,
        y = r[0] + l[0] * v + c[0] * m,
        T = r[1] + l[1] * v + c[1] * m,
        p = r[2] + l[2] * v + c[2] * m;
      let g = s,
        z = !0,
        E = g;
      for (; g < i;) {
        const S = a[0] + y * g,
          P = a[2] + p * g,
          A = a[1] + T * g;
        if (A > o.highest && T >= 0) break;
        const R = S < 0 || P < 0 || S > x || P > x;
        if (R && (S < 0 && y <= 0 || S > x && y >= 0 || P < 0 && p <= 0 || P > x && p >= 0)) break;
        if (!R && A < o.top(S, P)) {
          z = !1;
          break
        }
        E = g, g += Math.max(1.5, g * .012)
      }
      if (z) continue;
      let k = E,
        L = g;
      for (let S = 0; S < 8; S++) {
        const P = (k + L) / 2,
          A = a[0] + y * P,
          R = a[2] + p * P;
        a[1] + T * P < o.top(A, R) ? L = P : k = P
      }
      n[u * t + b] = (k + L) / 2
    }
  }
  return n
}
const Ts = {
  sheets: 5,
  least: .07,
  gap: .012
};

function pe(h, o = {}, {
  from: t = 20,
  to: e = 6e3
} = {}) {
  const s = {
      ...Ts,
      ...o
    },
    i = Math.max(0, Math.round(s.sheets) - 1),
    n = [];
  for (let u = 0; u < h.length; u++) {
    const m = h[u];
    Number.isFinite(m) && m > 0 && n.push(Math.log(m))
  }
  n.sort((u, m) => u - m);
  let a = Math.log(t),
    r = Math.log(e);
  n.length >= 2 && n[n.length - 1] - n[0] > .05 && (a = n[0], r = n[n.length - 1]);
  const l = r - a,
    c = s.least * l,
    d = [],
    f = u => u - a >= c && r - u >= c && d.every(m => Math.abs(m - u) >= c),
    x = [];
  for (let u = 1; u < n.length; u++) {
    const m = n[u] - n[u - 1];
    m >= s.gap * l && x.push({
      at: (n[u] + n[u - 1]) / 2,
      wide: m
    })
  }
  x.sort((u, m) => m.wide - u.wide);
  for (const u of x) {
    if (d.length >= i) break;
    f(u.at) && d.push(u.at)
  }
  for (; d.length < i;) {
    const u = [a, ...[...d].sort((b, v) => b - v), r];
    let m = 0;
    for (let b = 1; b < u.length - 1; b++) u[b + 1] - u[b] > u[m + 1] - u[m] && (m = b);
    d.push((u[m] + u[m + 1]) / 2)
  }
  return d.sort((u, m) => u - m).map(u => Math.exp(u))
}
class Xt {
  constructor(o, t, e, s, i = 1) {
    w(this, "targets");
    w(this, "side", 0);
    w(this, "blend", G(0));
    w(this, "place", new Bt(2, 0, 0, 1));
    w(this, "view", -1);
    w(this, "dirty", !0);
    this.kind = o, this.index = t, this.targets = Array.from({
      length: i
    }, (n, a) => {
      const r = new It(e, s, {
        type: Nt,
        depthBuffer: !1,
        generateMipmaps: !0,
        minFilter: Le,
        magFilter: Pe
      });
      return r.texture.name = `paper-theatre ${o} ${t}${a?` (${a})`:""}`, r
    })
  }
  get target() {
    return this.targets[this.side]
  }
  get textures() {
    return this.targets.map(o => o.texture)
  }
}
class Es {
  constructor(o, t, e, s = 2560) {
    w(this, "all");
    w(this, "land");
    w(this, "size", new Mt(1, 1));
    w(this, "buffer", new Mt);
    this.stage = o, this.print = t, this.widest = s, this.fit();
    const {
      x: i,
      y: n
    } = this.size;
    this.land = Array.from({
      length: e
    }, (a, r) => new Xt("land", r, i, n)), this.all = [...this.land, new Xt("peak", e, i, n), new Xt("sky", e + 1, i, n, 2)]
  }
  fit() {
    const o = this.stage.renderer.getDrawingBufferSize(this.buffer),
      t = Math.min(1, this.widest / Math.max(1, o.x)),
      e = Math.max(1, Math.round(o.x * t)),
      s = Math.max(1, Math.round(o.y * t));
    return e === this.size.x && s === this.size.y ? !1 : (this.size.set(e, s), !0)
  }
  get stale() {
    const o = this.stage.renderer.getDrawingBufferSize(this.buffer),
      t = Math.min(1, this.widest / Math.max(1, o.x));
    return Math.round(o.x * t) !== this.size.x || Math.round(o.y * t) !== this.size.y
  }
  resize() {
    this.fit();
    for (const o of this.all) {
      for (const t of o.targets) t.setSize(this.size.x, this.size.y);
      o.blend.value = o.side, o.dirty = !0
    }
  }
  cut(o, t, e = !1) {
    o.targets.length > 1 && (o.blend.value = o.side, e && (o.side = 1 - o.side));
    const s = this.stage.camera,
      i = s.near,
      n = this.print.sheet;
    if (o.kind === "land") {
      const a = o.index;
      a > 0 && (s.near = t.cuts[a - 1]), n.kind.value = 1, n.to.value = a < t.cuts.length ? t.cuts[a] : 1e9
    } else s.near = s.far * .96, n.kind.value = o.kind === "peak" ? 2 : 3, n.to.value = 1e9;
    s.updateProjectionMatrix(), this.stage.capture(o.target), s.near = i, s.updateProjectionMatrix(), n.kind.value = 0, o.view = t.id, o.dirty = !1
  }
  draft(o) {
    this.print.sheet.kind.value = 0, this.stage.capture(o.target), o.dirty = !0
  }
  fade(o, t) {
    const e = o / Math.max(.001, t);
    for (const s of this.all) {
      const i = s.blend.value;
      i !== s.side && (s.blend.value = s.side > i ? Math.min(s.side, i + e) : Math.max(s.side, i - e))
    }
  }
  dispose() {
    for (const o of this.all)
      for (const t of o.targets) t.dispose()
  }
}
const vt = 16,
  At = 3,
  fe = h => {
    const o = new It(1, 1, {
      type: Nt,
      depthBuffer: !1,
      generateMipmaps: !0,
      minFilter: Le,
      magFilter: Pe
    });
    return o.texture.name = h, o
  };
class Ss {
  constructor() {
    w(this, "target", fe("paper-theatre album"));
    w(this, "layers", Array.from({
      length: At
    }, (o, t) => fe(`paper-theatre album, layer ${t}`)));
    w(this, "slotValues", Array.from({
      length: 6
    }, () => new Bt(0, 0, 0, 0)));
    w(this, "slots", this.slotValues.map(o => G(o)));
    w(this, "sizeValue", new Mt(1, 1));
    w(this, "size", G(this.sizeValue));
    w(this, "shownU", Array.from({
      length: 6
    }, () => G(0)));
    w(this, "shown", this.shownU);
    w(this, "timeU", G(0));
    w(this, "drawingU", G(0));
    w(this, "time", this.timeU);
    w(this, "drawing", this.drawingU);
    w(this, "litU", Array.from({
      length: 6
    }, () => G(0)));
    w(this, "lit", this.litU);
    w(this, "layeredU", Array.from({
      length: 6
    }, () => G(0)));
    w(this, "layered", this.layeredU);
    w(this, "peekValue", new Mt);
    w(this, "peek", G(this.peekValue));
    w(this, "peekGoal", new Mt);
    w(this, "depth", G(.6));
    w(this, "crops", []);
    w(this, "planned", {
      W: 0,
      H: 0,
      asp: 0
    })
  }
  has(o) {
    return this.slotValues[o].z > 0
  }
  fits(o, t, e) {
    const s = this.planned;
    return s.H ? Math.abs(Math.log(e / s.asp)) < .12 && Math.abs(Math.log(t / s.H)) < .25 && o <= s.W * 1.3 : !1
  }
  plan(o, t, e, s) {
    this.planned = {
      W: t,
      H: e,
      asp: s
    };
    const i = e / 2,
      n = Pt(s).map(([g, z, E, k]) => ({
        w: Math.max(8, Math.min(t, Math.round((z - g) * i))),
        h: Math.max(8, Math.min(e, Math.round((k - E) * i)))
      })),
      [a, r, l, c, d, f] = n,
      x = Math.max(a.w + vt + r.w, d.w + vt + f.w),
      m = Math.max(a.h, r.h) + vt,
      b = x + vt,
      v = [
        [0, 0],
        [a.w + vt, 0],
        [b, 0],
        [b + l.w + vt, 0],
        [0, m],
        [d.w + vt, m]
      ];
    this.crops = n.map((g, z) => ({
      ...g,
      x: v[z][0],
      y: v[z][1]
    }));
    const y = b + l.w + vt + c.w,
      T = Math.max(m + Math.max(d.h, f.h), l.h, c.h);
    this.sizeValue.set(y, T);
    for (const g of this.slotValues) g.set(0, 0, 0, 0);
    for (const g of this.layeredU) g.value = 0;
    const p = o.getRenderTarget();
    for (const g of [this.target, ...this.layers]) g.setSize(y, T), o.setRenderTarget(g), o.clear();
    o.setRenderTarget(p)
  }
  crop(o) {
    return this.crops[o]
  }
  sizedFor(o, t) {
    return this.planned.W === o && this.planned.H === t
  }
  put(o, t, e) {
    if (!this.copy(o, t, this.target.texture, e)) return;
    const s = this.crops[e],
      [i, n] = [this.sizeValue.x, this.sizeValue.y];
    s && this.slotValues[e].set(s.x / i, s.y / n, s.w / i, s.h / n), this.layeredU[e].value = 0
  }
  putLayer(o, t, e, s) {
    const i = this.layers[s];
    !i || !this.copy(o, t, i.texture, e) || s === At - 1 && (this.layeredU[e].value = 1)
  }
  copy(o, t, e, s) {
    const i = this.crops[s];
    if (!i) return !1;
    const {
      W: n,
      H: a
    } = this.planned, r = Math.floor((n - i.w) / 2), l = Math.floor((a - i.h) / 2);
    return o.copyTextureToTexture(t, e, new Ze(new Mt(r, l), new Mt(r + i.w, l + i.h)), new Mt(i.x, i.y)), !0
  }
  tick(o, t, e, s) {
    const i = Math.min(o, .03333333333333333),
      n = 1 - Math.exp(-i * 3.2);
    this.shownU.forEach((l, c) => {
      const d = this.has(c) && !t ? 1 : 0;
      l.value += (d - l.value) * n
    });
    const a = 1 - Math.exp(-i * 12);
    this.litU.forEach((l, c) => {
      l.value += ((c === s ? 1 : 0) - l.value) * a
    });
    const r = 1 - Math.exp(-i * 5);
    this.peekValue.x += (this.peekGoal.x - this.peekValue.x) * r, this.peekValue.y += (this.peekGoal.y - this.peekValue.y) * r, this.timeU.value += i, this.drawingU.value += ((e ? 1 : 0) - this.drawingU.value) * n
  }
  get faded() {
    return this.shownU.every(o => o.value < .02)
  }
  dispose() {
    this.target.dispose();
    for (const o of this.layers) o.dispose()
  }
}
const Lt = ["star-gateway", null, null, "golden-cavern", null, "sun-spire"],
  _t = Math.PI / 180;

function Ps(h) {
  let o = h >>> 0 || 1;
  return () => {
    o = o + 1831565813 >>> 0;
    let t = o;
    return t = Math.imul(t ^ t >>> 15, t | 1), t ^= t + Math.imul(t ^ t >>> 7, t | 61), ((t ^ t >>> 14) >>> 0) / 4294967296
  }
}
const ft = h => [Math.sin(h), Math.cos(h)],
  Ls = (h, o) => Math.abs(Math.atan2(Math.sin(h - o), Math.cos(h - o)));
class js {
  constructor(o, t = 0) {
    w(this, "n");
    w(this, "step");
    w(this, "wet");
    w(this, "trees");
    w(this, "toWater");
    this.land = o, this.keep = t, this.n = 96, this.step = o.size / (this.n - 1);
    const e = this.n * this.n;
    this.wet = new Uint8Array(e), this.trees = new Uint8Array(e), this.toWater = new Float32Array(e);
    for (let r = 0; r < this.n; r++)
      for (let l = 0; l < this.n; l++) {
        const c = r * this.n + l,
          d = l * this.step,
          f = r * this.step;
        this.wet[c] = this.isWet(d, f) ? 1 : 0, this.trees[c] = o.canopy(d, f) > 1 ? 1 : 0, this.toWater[c] = this.wet[c] ? 0 : 1e9
      }
    const s = this.n,
      i = this.step,
      n = i * Math.SQRT2,
      a = this.toWater;
    for (let r = 0; r < s; r++)
      for (let l = 0; l < s; l++) {
        const c = r * s + l;
        l > 0 && (a[c] = Math.min(a[c], a[c - 1] + i)), r > 0 && (a[c] = Math.min(a[c], a[c - s] + i)), l > 0 && r > 0 && (a[c] = Math.min(a[c], a[c - s - 1] + n)), l < s - 1 && r > 0 && (a[c] = Math.min(a[c], a[c - s + 1] + n))
      }
    for (let r = s - 1; r >= 0; r--)
      for (let l = s - 1; l >= 0; l--) {
        const c = r * s + l;
        l < s - 1 && (a[c] = Math.min(a[c], a[c + 1] + i)), r < s - 1 && (a[c] = Math.min(a[c], a[c + s] + i)), l < s - 1 && r < s - 1 && (a[c] = Math.min(a[c], a[c + s + 1] + n)), l > 0 && r < s - 1 && (a[c] = Math.min(a[c], a[c + s - 1] + n))
      }
  }
  isWet(o, t) {
    return this.land.lake(o, t) || this.land.river(o, t) < 4
  }
  wetNear(o, t) {
    const e = this.n,
      s = Math.min(e - 1, Math.max(0, Math.round(o / this.step))),
      i = Math.min(e - 1, Math.max(0, Math.round(t / this.step)));
    return this.wet[i * e + s] === 1
  }* points() {
    for (let o = 0; o < this.n; o++)
      for (let t = 0; t < this.n; t++) yield [t * this.step, o * this.step, o * this.n + t]
  }
  inside(o, t, e) {
    const s = this.land.size;
    return o > e && t > e && o < s - e && t < s - e
  }
  open(o, t) {
    return !this.isWet(o, t) && this.land.canopy(o, t) <= 1
  }
  slope(o, t, e = 12) {
    const s = (i, n) => this.land.height(i, n);
    return Math.hypot((s(o + e, t) - s(o - e, t)) / (2 * e), (s(o, t + e) - s(o, t - e)) / (2 * e))
  }
  top(o, t, e) {
    let s = -1 / 0;
    for (const [i, n] of [
        [0, 0],
        [e, 0],
        [-e, 0],
        [0, e],
        [0, -e]
      ]) s = Math.max(s, this.land.height(o + i, t + n) + this.land.canopy(o + i, t + n));
    return s
  }
}
const se = (h, o, t, e) => t.every(([s, i]) => Math.hypot(h - s, o - i) > e);

function Is(h, o) {
  const t = h.land,
    e = t.size,
    s = e / 2,
    i = Math.max(Math.min(650, e * .12) + 150, h.keep);
  let n = {
    score: -1 / 0,
    bearing: 0
  };
  for (let m = 0; m < 16; m++) {
    const b = m / 16 * Math.PI * 2 + o() * .1,
      [v, y] = ft(b),
      T = s - v * (e / 2 - i),
      p = s - y * (e / 2 - i),
      g = [];
    let z = 0;
    for (let S = 1; S <= 12; S++) {
      const P = 250 + S / 12 * 1600;
      for (const A of [-.3, 0, .3]) {
        const R = T + v * P - y * A * P,
          j = p + y * P + v * A * P;
        g.push(t.height(R, j)), h.isWet(R, j) && z++
      }
    }
    const E = g.reduce((S, P) => S + P, 0) / g.length,
      L = Math.sqrt(g.reduce((S, P) => S + (P - E) ** 2, 0) / g.length) + z / g.length * 300 + o() * 15;
    L > n.score && (n = {
      score: L,
      bearing: b
    })
  }
  const [a, r] = ft(n.bearing), l = s - a * (e / 2 - i), c = s - r * (e / 2 - i), d = h.top(l, c, 220) + 130, f = 1150, x = l + a * f, u = c + r * f;
  return {
    panel: 0,
    name: "From on high, by night",
    eye: [l, d, c],
    at: [x, t.height(x, u), u],
    fov: 21,
    palette: Lt[0],
    roll: o(),
    stand: null
  }
}

function me(h, o, t, e, {
  lift: s,
  fov: i,
  not: n
}) {
  const a = h.land,
    r = [];
  for (const [x, u, m] of h.points()) {
    const b = h.toWater[m];
    h.wet[m] || b < 20 || b > 120 || !h.inside(x, u, 300) || r.push([x, u])
  }
  for (let x = r.length - 1; x > 0; x--) {
    const u = Math.floor(o() * (x + 1));
    [r[x], r[u]] = [r[u], r[x]]
  }
  let l = {
    score: -1 / 0,
    x: 0,
    z: 0,
    y: 0,
    b: 0
  };
  for (const [x, u] of r.slice(0, 180)) {
    if (!h.open(x, u)) continue;
    const m = a.height(x, u) + s;
    for (let b = 0; b < 24; b++) {
      const v = b / 24 * Math.PI * 2;
      if (n && Math.hypot(x - n.eye[0], u - n.eye[2]) < 900 && Ls(v, n.bearing) < 70 * _t) continue;
      const [y, T] = ft(v);
      let p = 0,
        g = !1,
        z = !1,
        E = !1,
        k = !1;
      for (let S = 30; S <= 2400; S += 30) {
        const P = x + y * S,
          A = u + T * S;
        if (!h.inside(P, A, 40)) {
          E = S < 1600;
          break
        }
        const R = h.wetNear(P, A);
        R && S <= 1600 && (p += 30), R ? k = !0 : k && S > 350 && (g = !0);
        const j = a.height(P, A) + a.canopy(P, A);
        if (S < 500 && j > m - 2 - S * .015) {
          z = !0;
          break
        }
      }
      if (z || E || p < 300) continue;
      const L = p + (g ? 500 : 0) + o() * 60;
      h.inside(x, u, h.keep) && L > l.score && (l = {
        score: L,
        x,
        z: u,
        y: m,
        b: v
      })
    }
  }
  if (l.score === -1 / 0) return null;
  const [c, d] = ft(l.b), f = 1200;
  return {
    panel: t,
    name: e,
    eye: [l.x, l.y, l.z],
    at: [l.x + c * f, l.y - f * Math.tan(2.2 * _t), l.z + d * f],
    fov: i,
    palette: Lt[t],
    roll: o(),
    stand: null,
    bearing: l.b
  }
}

function Gt(h, o, t, e, s) {
  const i = h.land,
    n = i.size / 2;
  let a = {
    score: -1 / 0,
    x: n,
    z: n
  };
  for (const [x, u, m] of h.points()) {
    if (h.wet[m] || !h.inside(x, u, 500) || o() < .7 || !h.inside(x, u, h.keep)) continue;
    const b = i.height(x, u) + o() * 20;
    b > a.score && (a = {
      score: b,
      x,
      z: u
    })
  }
  const r = Math.atan2(n - a.x, n - a.z) + (o() - .5) * .8,
    [l, c] = ft(r),
    d = h.top(a.x, a.z, 40) + 25,
    f = 1400;
  return {
    panel: t,
    name: e,
    eye: [a.x, d, a.z],
    at: [a.x + l * f, d - f * Math.tan(3 * _t), a.z + c * f],
    fov: s,
    palette: Lt[t],
    roll: o(),
    stand: null
  }
}

function Ns(h, o, t) {
  const e = h.land,
    s = 110 + o() * 45,
    i = 1.3 * s,
    n = [];
  for (const [r, l, c] of h.points()) h.wet[c] || h.trees[c] || h.toWater[c] < 60 || !h.inside(r, l, 350) || !se(r, l, t, 300) || n.push([r, l]);
  for (let r = n.length - 1; r > 0; r--) {
    const l = Math.floor(o() * (r + 1));
    [n[r], n[l]] = [n[l], n[r]]
  }
  const a = o() * Math.PI * 2;
  for (const [r, l] of n) {
    if (!h.open(r, l) || h.slope(r, l, 20) > .12) continue;
    const c = e.height(r, l);
    for (let d = 0; d < 12; d++) {
      const f = a + d / 12 * Math.PI * 2,
        [x, u] = ft(f),
        m = r - x * i,
        b = l - u * i;
      if (!h.inside(m, b, Math.max(200, h.keep)) || !h.open(m, b)) continue;
      const v = e.height(m, b);
      if (Math.abs(v - c) > 12 || h.slope(m, b) > .2) continue;
      let y = !1;
      for (let T = .2; T < .9 && !y; T += .1) y = e.height(m + x * i * T, b + u * i * T) + e.canopy(m + x * i * T, b + u * i * T) > v + 4;
      if (!y) return {
        panel: 2,
        name: "Under the rock",
        eye: [m, v + 2.2, b],
        at: [r, c + s * .55, l],
        fov: 62,
        palette: Lt[2],
        roll: o(),
        stand: {
          kind: "tower",
          at: [r, c - s * .02, l],
          yaw: o() * Math.PI * 2,
          scale: [s * .55, s, s * .55 * (.8 + o() * .3)]
        }
      }
    }
  }
  return Gt(h, o, 2, "Under the rock", 62)
}

function Os(h, o, t, e) {
  const s = h.land,
    i = s.size / 2,
    n = t.filter(I => h.inside(I.x, I.z, 400)).sort((I, _) => _.homes - I.homes),
    a = (() => {
      const _ = n.find(O => se(O.x, O.z, e, 250)) ?? n[0];
      if (_) return [_.x, _.z];
      let H = [i, i],
        V = 0;
      for (const [O, Y, N] of h.points())
        if (h.wet[N] && h.inside(O, Y, 500)) {
          let C = 1 / 0;
          for (let B = 0; B < 8; B++) {
            const [J, F] = ft(B / 8 * Math.PI * 2);
            for (let tt = 30; tt < 600; tt += 30)
              if (!h.wetNear(O + J * tt, Y + F * tt)) {
                C = Math.min(C, tt);
                break
              }
          }
          C < 1 / 0 && C > V && (V = C, H = [O, Y])
        } return H
    })(),
    [r, l] = a,
    c = s.height(r, l),
    d = 480;
  let f = {
    h: -1 / 0,
    x: r,
    z: l + d
  };
  const x = o() * Math.PI * 2;
  for (let I = 0; I < 16; I++) {
    const [_, H] = ft(x + I / 16 * Math.PI * 2), V = r + _ * d, O = l + H * d;
    if (!h.inside(V, O, 250)) continue;
    const Y = h.top(V, O, 60) + o() * 8;
    h.inside(V, O, h.keep) && Y > f.h && (f = {
      h: Y,
      x: V,
      z: O
    })
  }
  const u = s.size,
    m = Math.min(h.keep, u / 2);
  f.x = Math.min(u - m, Math.max(m, f.x)), f.z = Math.min(u - m, Math.max(m, f.z));
  const b = r - f.x,
    v = l - f.z,
    y = Math.hypot(b, v) || 1,
    [T, p] = [b / y, v / y],
    g = Math.max(h.top(f.x, f.z, 60) + 60, c + d * Math.tan(30 * _t)),
    z = 9,
    E = 7,
    k = 1.3;
  let L = 160,
    S = f.x,
    P = f.z,
    A = s.height(S, P);
  for (let I = 0; I < 4; I++) {
    const _ = .54 * k * L - z;
    S = f.x - T * _, P = f.z - p * _, A = s.height(S, P), L = Math.min(260, Math.max(80, (g - E - A) / .96))
  }
  const R = A + L * .96 + E,
    j = Math.atan2(R - c, d) - 6 * _t;
  return {
    panel: 3,
    name: "Down on the town",
    eye: [f.x, R, f.z],
    at: [f.x + T * 1e3, R - 1e3 * Math.tan(j), f.z + p * 1e3],
    fov: 58,
    near: 2.5,
    palette: Lt[3],
    roll: o(),
    stand: {
      kind: "butte",
      at: [S, A - L * .04, P],
      yaw: o() * Math.PI * 2,
      scale: [k * L, L, k * L],
      rim: {
        edge: z,
        above: E,
        figure: !0
      }
    }
  }
}

function As(h, o, t) {
  const e = h.land,
    s = [];
  for (const [n, a, r] of h.points()) {
    const l = h.toWater[r];
    h.wet[r] || h.trees[r] || l < 15 || l > 90 || !h.inside(n, a, 350) || !se(n, a, t, 250) || s.push([n, a])
  }
  for (let n = s.length - 1; n > 0; n--) {
    const a = Math.floor(o() * (n + 1));
    [s[n], s[a]] = [s[a], s[n]]
  }
  const i = 115;
  for (const [n, a] of s) {
    let r = null,
      l = 1 / 0;
    for (let p = 0; p < 24; p++) {
      const g = p / 24 * Math.PI * 2,
        [z, E] = ft(g);
      for (let k = 5; k <= 160; k += 5)
        if (h.isWet(n + z * k, a + E * k)) {
          k < l && (l = k, r = g);
          break
        }
    }
    if (r === null) continue;
    const [c, d] = ft(r), f = l - 45, x = n + c * f, u = a + d * f;
    if (!h.open(x, u) || h.slope(x, u, 15) > .15) continue;
    const m = e.height(x, u),
      b = x - c * i,
      v = u - d * i;
    if (!h.inside(b, v, Math.max(200, h.keep)) || !h.open(b, v)) continue;
    const y = e.height(b, v);
    if (y < m - 4 || y > m + 14) continue;
    let T = !1;
    for (let p = .15; p < .85 && !T; p += .1) {
      const g = b + c * i * p,
        z = v + d * i * p;
      T = e.height(g, z) + e.canopy(g, z) > y + 3
    }
    if (!T) return {
      panel: 4,
      name: "At the water's edge",
      eye: [b, y + 5, v],
      at: [x, m + 4, u],
      fov: 15,
      palette: Lt[4],
      roll: o(),
      stand: {
        kind: "wreck",
        at: [x, m - 2.5, u],
        yaw: r + Math.PI / 2 + (o() - .5) * .6,
        scale: [1, 1, 1]
      }
    }
  }
  return Gt(h, o, 4, "At the water's edge", 15)
}

function Cs(h, o, t, e, s = 0) {
  const i = new js(h, Math.min(s, h.size * .3)),
    n = Ps(o * 2654435761 + 97),
    a = Is(i, n),
    r = me(i, n, 1, "Along the shore", {
      lift: 18,
      fov: 14,
      not: null
    }) ?? Gt(i, n, 1, "Along the shore", 14),
    l = Ns(i, n, t),
    c = Os(i, n, e, t),
    d = As(i, n, [...t, [r.eye[0], r.eye[2]]]),
    f = me(i, n, 5, "Across the lake at dusk", {
      lift: 10,
      fov: 18,
      not: "bearing" in r ? {
        eye: r.eye,
        bearing: r.bearing
      } : null
    }) ?? Gt(i, n, 5, "Across the lake at dusk", 18),
    x = u => ({
      panel: u.panel,
      name: u.name,
      eye: u.eye,
      at: u.at,
      fov: u.fov,
      near: u.near,
      palette: u.palette,
      roll: u.roll,
      stand: u.stand
    });
  return [a, r, l, c, d, f].map(x)
}

function _s(h, o, t, e) {
  return [(t.x + h * t.z) / e, (t.y + o * t.w) / e]
}

function Rs(h, o) {
  const t = Pt(o);
  for (let e = 0; e < t.length; e++) {
    const [s, i, n, a] = t[e];
    if (h[0] > s && h[0] < i && h[1] > n && h[1] < a) return e
  }
  return null
}

function ge(h, o) {
  const [t, e, s, i] = Pt(o)[h];
  return [(t + e) / 2, (s + i) / 2]
}

function Vs(h, o, t) {
  const [e, s, i, n] = Pt(o)[h], a = (s - e) / 2 / t, r = (n - i) / 2;
  return [-a, -r, a, r]
}

function Ds(h, o, t, e, s, i) {
  if (h < s || o < s || h > i - s || o > i - s) return 0;
  let n = 1 / 0;
  return t > 1e-9 ? n = Math.min(n, (i - s - h) / t) : t < -1e-9 && (n = Math.min(n, (s - h) / t)), e > 1e-9 ? n = Math.min(n, (i - s - o) / e) : e < -1e-9 && (n = Math.min(n, (s - o) / e)), n
}
const Vt = Math.PI / 180,
  Hs = 3;
class Ws {
  constructor() {
    w(this, "yaw", 0);
    w(this, "pitch", 0);
    w(this, "live", !1);
    w(this, "asked", !1);
    w(this, "now", new Qt);
    w(this, "ref", new Qt);
    w(this, "rel", new Qt);
    w(this, "e", new qe);
    w(this, "v", new st);
    w(this, "heard", o => {
      o.beta === null || o.gamma === null || (this.e.set(o.beta * Vt, o.gamma * Vt, (o.alpha ?? 0) * Vt, "ZXY"), this.now.setFromEuler(this.e), this.live || this.ref.copy(this.now), this.live = !0)
    });
    window.addEventListener("deviceorientation", this.heard)
  }
  ask() {
    if (this.asked) return;
    this.asked = !0;
    const o = typeof DeviceOrientationEvent > "u" ? null : DeviceOrientationEvent;
    o != null && o.requestPermission && o.requestPermission().catch(() => {})
  }
  update(o) {
    if (!this.live) return;
    this.ref.slerp(this.now, 1 - Math.exp(-o / Hs)), this.rel.copy(this.now).invert().multiply(this.ref);
    const t = this.v.set(0, 0, 1).applyQuaternion(this.rel),
      e = this.turned() * Vt,
      s = Math.cos(e),
      i = Math.sin(e),
      n = t.x * s + t.y * i,
      a = -t.x * i + t.y * s,
      r = Math.max(.2, t.z);
    this.yaw = q.clamp(Math.atan2(n, r), -1, 1), this.pitch = q.clamp(Math.atan2(a, r), -1, 1)
  }
  turned() {
    const o = screen.orientation;
    if (o && typeof o.angle == "number") return o.angle;
    const t = window.orientation;
    return typeof t == "number" ? t : 0
  }
  dispose() {
    window.removeEventListener("deviceorientation", this.heard)
  }
}
const U = Math.PI / 180,
  Bs = typeof matchMedia == "function" && matchMedia("(hover: hover)").matches,
  Zt = 5,
  St = 1;

function Ks() {
  return {
    spread: 1,
    depth: 1,
    frame: Kt() ? 1 : .8,
    underPointer: Bs,
    drift: 9,
    driftOver: 3.5,
    driftEvery: 18,
    over: 2,
    rest: 6,
    peer: 22,
    peerOver: 14,
    peerUnder: 8,
    tilt: 1.2,
    focus: .2,
    focusMost: .9,
    pitch: 7,
    props: !0,
    shots: !Kt(),
    panelsDepth: .6,
    panelsPeek: .5
  }
}
const we = 24,
  lt = h => {
    const o = q.clamp(h, 0, 1);
    return o * o * o * (o * (o * 6 - 15) + 10)
  },
  Gs = 1.1,
  He = 1.6,
  Us = He + 1.4,
  $s = 1.9,
  qt = .32,
  ye = .75,
  Ys = 1.2,
  Qs = 1.4,
  xe = .25,
  ve = .7,
  Fs = 1.6,
  Xs = .034 * 1.7,
  Zs = 250,
  qs = 600,
  Dt = 2.9,
  be = .75,
  Me = .9,
  ke = 1.2,
  ze = .09,
  Js = 1.5,
  tn = 1.1,
  en = 1,
  sn = 1.2;
class nn extends is {
  constructor(t, e, s, i = null) {
    super(t, e, s, null);
    w(this, "theatre", Ks());
    w(this, "guide", new rs(this));
    w(this, "box", ks());
    w(this, "sheets");
    w(this, "props");
    w(this, "shots", []);
    w(this, "album", new Ss);
    w(this, "shooting", null);
    w(this, "reshoot", null);
    w(this, "pageOut", !1);
    w(this, "blank", 0);
    w(this, "making", "Forming the land");
    w(this, "startAt", 0);
    w(this, "rehold", 0);
    w(this, "views", []);
    w(this, "built", null);
    w(this, "at", 0);
    w(this, "ready", !1);
    w(this, "caption", null);
    w(this, "within", null);
    w(this, "slug", "moebius-strip");
    w(this, "shotName", "moebius-strip");
    w(this, "asked");
    w(this, "nextId", 1);
    w(this, "opening", 0);
    w(this, "holdFor", 0);
    w(this, "spreadNow", 0);
    w(this, "change", null);
    w(this, "roamed", null);
    w(this, "closeK", 0);
    w(this, "eyeShown", {
      yaw: 0,
      pitch: 0,
      lean: 0,
      breath: 0
    });
    w(this, "eyeHeld", null);
    w(this, "focusNow", null);
    w(this, "outT", null);
    w(this, "move", null);
    w(this, "cutQueued", !1);
    w(this, "calm", 0);
    w(this, "autoK", 1);
    w(this, "driftT", 0);
    w(this, "tilt", new Ws);
    w(this, "panel", 1);
    w(this, "onPanel", !1);
    w(this, "overPanel", !1);
    w(this, "alive", 1);
    w(this, "press", null);
    w(this, "push", null);
    w(this, "handOver", null);
    w(this, "hovered", null);
    w(this, "door", new It(1, 1, {
      type: Nt,
      depthBuffer: !1,
      generateMipmaps: !1
    }));
    w(this, "waitFrames", 0);
    w(this, "resizeIn", 0);
    w(this, "peering", {
      yaw: 0,
      pitch: 0,
      lean: 0
    });
    w(this, "peerGoal", {
      yaw: 0,
      pitch: 0,
      lean: 0
    });
    w(this, "drag", null);
    w(this, "idle", 1 / 0);
    w(this, "highest", 0);
    w(this, "v", new st);
    w(this, "lastTile", null);
    this.theatreEvents = e, this.asked = i, this.tour.settings.vary = 0, this.cameraSettings.inlandStops = !0, this.cameraSettings.inland = 0, this.props = new as(t.scene), this.sheets = new Es(t, this.print, Zt, Kt() ? 1536 : 2560);
    const n = r => this.print.tintOf(r);
    t.setShown(zs(this.sheets.all, this.box, {
      paper: n("paper"),
      ink: n("ink"),
      sky: n("sky"),
      skyTop: n("skyTop"),
      horizon: n("horizon"),
      sand: n("sand"),
      sandShade: n("sandShade"),
      mesa: n("mesa"),
      mesaShade: n("mesaShade"),
      moon: n("moon"),
      moonShade: n("moonShade"),
      glow: n("glow"),
      water: n("water"),
      waterDeep: n("waterDeep"),
      building: n("building"),
      window: n("window")
    }, this.theatre.shots ? {
      album: this.album.target.texture,
      slots: this.album.slots,
      shown: this.album.shown,
      size: this.album.size,
      time: this.album.time,
      drawing: this.album.drawing,
      lit: this.album.lit,
      layers: this.album.layers.map(r => r.texture),
      layered: this.album.layered,
      peek: this.album.peek,
      depth: this.album.depth
    } : null, this.theatre.shots ? this.door.texture : null));
    const a = this.print.onTinted;
    this.print.onTinted = () => {
      a(), this.recutAll("following")
    }, this.hand()
  }
  makePrint() {
    return new hs(this)
  }
  listen() {}
  begin() {
    const t = this.tour;
    t.stop();
    const e = t.places();
    this.views = [];
    const s = this.cutLand();
    for (const c of e) {
      if (c.kind === "hill") continue;
      const d = t.groundView(c, {
        pitch: this.theatre.pitch * U,
        clear: f => this.clearAhead(f, s)
      });
      d && this.views.push({
        sight: c,
        pose: d,
        plan: null
      })
    }
    const i = this.board;
    if (i) {
      let c = 0;
      const d = 96;
      for (let f = 0; f <= d; f++)
        for (let x = 0; x <= d; x++) c = Math.max(c, s.top(x / d * i.size, f / d * i.size));
      this.highest = c + 5
    }
    const n = this.asked;
    this.asked = null;
    const a = n !== null && this.views.length ? (n % this.views.length + this.views.length) % this.views.length : 0;
    if (!this.views.length) {
      this.events.onError("Nothing settled to look at: settle anew.");
      return
    }
    this.findPageShots();
    const r = this.shots.map(c => c.panel),
      l = this.change;
    this.ready ? l != null && l.settling ? (l.to = a, l.settling = !1, this.shoot(r, !0, "change") || this.doing("Finding the view")) : this.next(a) : (this.startAt = a, this.shoot(r, !0, "first") || this.firstView(a))
  }
  findPageShots() {
    this.shots = [];
    const t = this.board;
    if (!t || !this.theatre.shots) return;
    const e = ce(this).groups.filter(s => s.kind === "town" || s.kind === "village" || s.kind === "hamlet").map(s => ({
      x: s.x,
      z: s.z,
      homes: s.homes
    }));
    this.shots = Cs(yt(t), this.seed, this.views.map(s => [s.sight.x, s.sight.z]), e, this.cameraSettings.inland + Zs)
  }
  shoot(t, e, s = null, i = !1) {
    if (!t.length || !this.shots.length || this.shooting) return !1;
    const {
      x: n,
      y: a
    } = this.sheets.size, r = this.stage.camera.aspect;
    return e || (i || !this.album.fits(n, a, r)) && (this.album.plan(this.stage.renderer, n, a, r), t = this.shots.map(l => l.panel), this.pageOut = !1), this.shooting = {
      draft: e,
      queue: t,
      k: 0,
      stood: !1,
      frames: 0,
      layer: -1,
      cut: 0,
      then: s,
      scratch: new It(n, a, {
        type: Nt,
        depthBuffer: !1,
        generateMipmaps: !1
      }),
      fov: this.stage.camera.fov,
      near: this.stage.camera.near
    }, !0
  }
  shootNext() {
    const t = this.shooting;
    if (!t || !this.settled) return;
    const e = t.queue[t.k],
      s = this.shots.find(i => i.panel === e);
    if (!s) {
      ++t.k >= t.queue.length && this.shot();
      return
    }
    if (!t.stood) {
      t.draft && this.doing(`Pencilling the page · ${t.k+1} of ${t.queue.length}`), this.standShot(s), t.stood = !0, t.frames = t.draft ? 0 : we, t.layer = -1;
      return
    }
    if (!(t.frames-- > 0)) {
      if (t.layer < 0)
        if (this.print.sheet.kind.value = 0, t.draft) this.stage.capture(t.scratch);
        else {
          this.print.inPalette(s.palette, () => this.stage.capture(t.scratch)), this.album.put(this.stage.renderer, t.scratch.texture, e), t.layer = 0, t.cut = this.panelCut(s.stand);
          return
        }
      else {
        const i = t.layer;
        if (this.print.inPalette(s.palette, () => this.cutLayer(t.scratch, i, t.cut)), this.album.putLayer(this.stage.renderer, t.scratch.texture, e, i), ++t.layer < At) return
      }
      t.stood = !1, ++t.k >= t.queue.length && this.shot()
    }
  }
  standShot(t, e = !1) {
    var y, T, p;
    const s = this.stage.camera,
      i = this.sheets.size.y;
    this.held = !1;
    const n = Math.tan(t.fov * U / 2),
      [, , a, r] = Pt(((T = (y = this.current) == null ? void 0 : y.plan) == null ? void 0 : T.aspect) ?? s.aspect)[t.panel],
      l = e ? (r - a) * i / 2 : this.cropHigh(t.panel);
    s.fov = 2 * Math.atan(n * i / l) / U, s.near = Math.min(t.near ?? 1 / 0, ((p = this.shooting) == null ? void 0 : p.near) ?? s.near);
    const c = new st(...t.eye),
      d = new st(...t.at),
      f = t.stand;
    let x = null,
      u = 0;
    if (f != null && f.rim) {
      this.props.stand(f.kind, f.at, f.yaw, f.scale, this.board ? yt(this.board) : null);
      const g = d.clone().sub(c).setY(0).normalize(),
        z = f.at[1] + f.scale[1],
        E = this.props.rimOf(z - f.scale[1] * .04, [g.x, g.z]);
      if (E) {
        const k = E.clone().addScaledVector(g, -f.rim.edge).setY(z + f.rim.above).sub(c);
        if (c.add(k), d.add(k), f.rim.figure) {
          const L = E.clone().addScaledVector(g, -1.2).add(new st(-g.z, 0, g.x).multiplyScalar(1.5)).setY(z - .1);
          if (u = Math.atan2(d.x - c.x, d.z - c.z) + .25, x = this.props.standOnTop(L, u, Dt), x) {
            const S = x.clone().sub(L).setY(0);
            c.add(S), d.add(S)
          }
        }
      }
    }
    s.position.copy(c), s.up.set(0, 1, 0), s.lookAt(d), s.updateProjectionMatrix(), s.updateMatrixWorld();
    const m = s.matrixWorld.elements,
      b = new st(-m[8], -m[9], -m[10]);
    this.print.compose(Math.atan2(b.x, b.z), t.roll), this.props.group.visible = !0;
    const v = this.board;
    v && this.theatre.props ? this.props.place({
      eye: s.position.clone(),
      ahead: b,
      right: new st(m[0], m[1], m[2]),
      up: new st(m[4], m[5], m[6]),
      tanHalf: Math.tan(s.fov * U / 2),
      aspect: s.aspect,
      subject: s.position.distanceTo(d)
    }, yt(v), this.seed * 101 + 1e3 + t.panel, this.builtOn()) : this.props.hide(), f && this.props.stand(f.kind, f.at, f.yaw, f.scale, v ? yt(v) : null), x && this.props.stand("traveller", [x.x, x.y, x.z], u, [Dt, Dt, Dt])
  }
  panelCut(t) {
    var r;
    const e = this.stage.camera;
    e.updateMatrixWorld();
    const s = e.matrixWorld.elements,
      i = [e.position.x, e.position.y, e.position.z],
      n = [-s[8], -s[9], -s[10]];
    if (t) {
      const l = this.props.standBox(t.kind);
      (r = t.rim) != null && r.figure && l.union(this.props.standBox("traveller"));
      let c = 0;
      for (const d of [l.min.x, l.max.x])
        for (const f of [l.min.y, l.max.y])
          for (const x of [l.min.z, l.max.z]) c = Math.max(c, (d - i[0]) * n[0] + (f - i[1]) * n[1] + (x - i[2]) * n[2]);
      if (c > e.near) return c + 10
    }
    const a = de({
      eye: i,
      right: [s[0], s[1], s[2]],
      up: [s[4], s[5], s[6]],
      ahead: n,
      tanHalf: Math.tan(e.fov * U / 2),
      aspect: e.aspect
    }, this.cutLand(), {
      from: Math.max(e.near, 1)
    });
    return Math.max(e.near + 1, pe(a, {
      sheets: 2
    })[0] ?? 250)
  }
  cutLayer(t, e, s) {
    const i = this.stage.camera,
      n = i.near,
      a = this.print.sheet;
    e < At - 1 ? (e > 0 && (i.near = Math.max(n, s)), a.kind.value = 1, a.to.value = e === 0 ? s : 1e9) : (i.near = i.far * .96, a.kind.value = 4, a.to.value = 1e9), i.updateProjectionMatrix(), this.stage.capture(t), i.near = n, i.updateProjectionMatrix(), a.kind.value = 0
  }
  cropHigh(t) {
    const {
      x: e,
      y: s
    } = this.sheets.size, i = this.album.crop(t);
    if (i && this.album.fits(e, s, this.stage.camera.aspect)) return i.h;
    const [, , n, a] = Pt(this.stage.camera.aspect)[t];
    return Math.max(8, Math.min(s, Math.round((a - n) * s / 2)))
  }
  shot() {
    const t = this.shooting;
    if (!t) return;
    this.shooting = null, t.scratch.dispose();
    const e = this.stage.camera;
    e.fov = t.fov, e.near = t.near, e.updateProjectionMatrix(), t.draft ? (this.reshoot = {
      in: 0,
      panels: new Set(this.shots.map(s => s.panel)),
      fresh: !0
    }, t.then === "first" && this.firstView(this.startAt)) : this.putBack(), this.events.onChange()
  }
  putBack() {
    const t = this.views[this.at];
    t && this.standView(t, this.at), this.roamed && this.standView(this.roamed, null), this.rehold = 30
  }
  stopShooting() {
    const t = this.shooting;
    if (!t || t.draft) return;
    this.shooting = null, t.scratch.dispose();
    const e = this.stage.camera;
    e.fov = t.fov, e.near = t.near, e.updateProjectionMatrix(), this.putBack();
    const s = t.queue.slice(t.k),
      i = this.reshoot;
    this.reshoot = {
      in: 1.5,
      panels: new Set([...(i == null ? void 0 : i.panels) ?? [], ...s]),
      fresh: (i == null ? void 0 : i.fresh) ?? !1
    }
  }
  reshootPage() {
    return this.ready ? (this.stopShooting(), this.findPageShots(), this.reshoot = {
      in: 0,
      panels: new Set(this.shots.map(t => t.panel)),
      fresh: !0
    }, !0) : !1
  }
  get current() {
    return this.roamed ?? this.views[this.at] ?? null
  }
  firstView(t) {
    this.doing("Finding the view"), this.at = t, this.roamed = null, this.standAt(t);
    for (const e of this.sheets.all) e.dirty = !0;
    this.waitFrames = 40, this.change = null, this.opening = 0, this.spreadNow = 0
  }
  next(t = this.at + 1) {
    var s;
    if (!this.ready || !this.views.length || this.change || this.within || (s = this.shooting) != null && s.draft) return;
    this.stopShooting();
    const e = this.views.length;
    this.changeTo((t % e + e) % e, !1)
  }
  changeTo(t, e) {
    this.say(null), e && (this.pageOut = !0, this.reshoot = null, this.doing("Clearing the panel")), this.doorway(!1);
    const s = new Map;
    [this.sheets.all[Zt], ...[...this.sheets.land].reverse()].forEach((n, a) => s.set(n, {
      delay: a * ze,
      side: a % 2 ? 1 : -1
    })), this.change = {
      phase: "out",
      t: 0,
      flats: s,
      to: t,
      settling: e,
      anew: e,
      gone: null,
      stood: !1,
      drafts: 0
    }, this.events.onChange()
  }
  standAt(t) {
    const e = this.views[t];
    e && this.standView(e, t)
  }
  standView(t, e) {
    const s = this.camera;
    if (!s) return;
    this.held = !1, s.snap(t.pose);
    const i = this.stage.camera;
    i.updateMatrixWorld();
    const n = i.matrixWorld.elements,
      a = de({
        eye: [i.position.x, i.position.y, i.position.z],
        right: [n[0], n[1], n[2]],
        up: [n[4], n[5], n[6]],
        ahead: [-n[8], -n[9], -n[10]],
        tanHalf: Math.tan(i.fov * U / 2),
        aspect: i.aspect
      }, this.cutLand(), {
        from: Math.max(i.near, 1)
      });
    if (t.plan = {
        id: this.nextId++,
        cuts: pe(a, {
          sheets: Zt
        }),
        aspect: i.aspect,
        tanHalf: Math.tan(i.fov * U / 2)
      }, e === null) return;
    const r = new st(-n[8], -n[9], -n[10]),
      l = Math.sin((this.seed * 31 + e * 17 + 1) * 12.9898) * 43758.5453 % 1;
    this.print.compose(Math.atan2(r.x, r.z), Math.abs(l)), this.props.group.visible = this.theatre.props;
    const c = this.board;
    c && this.theatre.props && this.props.place({
      eye: i.position.clone(),
      ahead: r,
      right: new st(n[0], n[1], n[2]),
      up: new st(n[4], n[5], n[6]),
      tanHalf: Math.tan(i.fov * U / 2),
      aspect: i.aspect,
      subject: t.pose.distance
    }, yt(c), this.seed * 101 + e, this.builtOn())
  }
  builtOn() {
    var t;
    return ((t = this.built) == null ? void 0 : t.views) !== this.views && (this.built = {
      views: this.views,
      at: ce(this).groups.map(e => ({
        x: e.x,
        z: e.z,
        r: e.reach * .8
      }))
    }), this.built.at
  }
  cutLand() {
    const t = this.board;
    if (!t) return {
      size: 1,
      top: () => 0,
      highest: 0
    };
    const e = yt(t);
    return {
      size: t.size,
      top: (s, i) => e.height(s, i) + e.canopy(s, i) * .5,
      highest: this.highest || 1e5
    }
  }
  clearAhead(t, e) {
    const s = this.camera;
    if (!s) return !0;
    const i = s.eye(t, this.v);
    i.y = Math.max(i.y, s.floorAt(i.x, i.z));
    const n = t.x - i.x,
      a = t.z - i.z,
      r = Math.hypot(n, a);
    if (r < 1) return !0;
    const l = n / r,
      c = a / r,
      d = this.stage.camera,
      f = Math.tan(d.fov * U / 2) * Math.max(d.aspect, .5),
      x = 14;
    for (const u of [-1, -.5, 0, .5, 1]) {
      const m = l - c * u * f,
        b = c + l * u * f;
      for (let v = 1; v <= x; v++) {
        const y = v / x * .8,
          T = r * y,
          p = e.top(i.x + m * T, i.z + b * T);
        if (p - i.y > Math.max(18, T * .05) || u === 0 && p > i.y + (t.y - i.y) * y + 8) return !1
      }
    }
    return !0
  }
  recutAll(t = "all") {
    if (this.ready && this.shots.length) {
      const e = this.reshoot;
      this.reshoot = {
        in: .6,
        panels: new Set([...(e == null ? void 0 : e.panels) ?? [], ...this.shots.filter(s => t === "all" || s.palette === null).map(s => s.panel)]),
        fresh: (e == null ? void 0 : e.fresh) ?? !1
      }
    }
    if (!(!this.ready || this.change || !this.settled))
      for (const e of this.sheets.all) e.dirty = !0
  }
  reshootWhenStill(t) {
    const e = this.reshoot;
    e && (e.in -= t, !(e.in > 0 || !this.ready || this.change || this.within || this.shooting || this.opening < 1 || this.sheets.all.some(s => s.dirty)) && (this.reshoot = null, this.shoot([...e.panels].sort(), !1, null, e.fresh)))
  }
  say(t) {
    this.caption = t, this.theatreEvents.onCaption(t)
  }
  captionOf(t) {
    return {
      from: 0,
      to: 1e9,
      title: t.sight.title,
      note: t.sight.note
    }
  }
  steer(t) {
    this.idle += t;
    const e = this.theatre;
    this.guide.update(t), this.stepping(t), this.tilt.update(t);
    const s = this.guide.eye,
      i = !s && this.idle > e.rest && !this.drag && !this.press && !this.within,
      n = this.peerGoal;
    s ? (n.yaw = s.yaw, n.pitch = s.pitch, n.lean = s.lean) : i && (n.yaw = 0, n.pitch = 0, n.lean = 0);
    const a = this.peering,
      r = 1 - Math.exp(-t * (s ? 2.2 : i ? .9 : 6));
    a.yaw += (n.yaw - a.yaw) * r, a.pitch += (n.pitch - a.pitch) * r, a.lean += (n.lean - a.lean) * r, this.autoK += ((i ? 1 : 0) - this.autoK) * (1 - Math.exp(-t * (i ? .7 : s ? 1.2 : 5))), this.ready && this.opening < 1 && (this.holdFor > 0 ? this.holdFor -= t : this.opening = Math.min(1, this.opening + t / 2.6), this.opening >= 1 && this.current && this.events.onChange());
    const l = lt(this.opening),
      c = !e.underPointer || s || this.overPanel || this.tilt.live ? 1 : 0;
    this.alive += (c - this.alive) * (1 - Math.exp(-t * 3));
    const d = this.within,
      x = !!d && !d.visit && d.phase !== "opening" ? 0 : e.spread * l * this.alive;
    this.spreadNow += (x - this.spreadNow) * (this.opening < 1 ? 1 : 1 - Math.exp(-t * (d && !d.visit ? 4 : 2.4))), this.change && this.flats(t), this.sheets.fade(Math.min(t, 1 / 30), Js);
    const u = this.change,
      m = u != null && u.anew && u.phase !== "in" ? 1 : 0,
      b = Math.min(t, 1 / 30);
    this.blank = m > this.blank ? Math.min(1, this.blank + b / en) : Math.max(0, this.blank - b / sn), this.box.blank.value = lt(this.blank);
    const v = !!this.change || this.sheets.all.some(T => T.dirty),
      y = Math.min(t, 1 / 30);
    this.calm += ((v ? 0 : 1) - this.calm) * (1 - Math.exp(-y * (v ? 2.4 : 1.2))), this.opening > 0 && (this.driftT += y * this.calm), this.placeBox(l, y)
  }
  drawn(t = 1 / 60) {
    var s;
    super.drawn(), this.shootNext(), this.reshootWhenStill(t);
    const e = this.theatre.shots && this.shots.some(i => !this.album.has(i.panel));
    if (this.album.depth.value = this.theatre.panelsDepth, this.album.tick(t, this.pageOut, this.pageOut || e, this.within ? ((s = this.within.visit) == null ? void 0 : s.panel) ?? null : this.hovered), this.rehold > 0 && --this.rehold === 0 && !this.within && !this.change && !this.shooting && (this.held = !0), this.sheets.stale) this.resizeIn = .35, this.sheets.fit();
    else if (this.resizeIn > 0 && (this.resizeIn -= 1 / 60, this.resizeIn <= 0 && this.ready && !this.change)) {
      if (this.stopShooting(), this.sheets.resize(), !this.within) {
        const a = this.current;
        a && this.standView(a, null)
      }
      const {
        x: i,
        y: n
      } = this.sheets.size;
      this.shots.length && !this.album.fits(i, n, this.stage.camera.aspect) && (this.reshoot = {
        in: .8,
        panels: new Set(this.shots.map(a => a.panel)),
        fresh: !1
      })
    }
    this.cutNext()
  }
  cutNext() {
    const t = this.current,
      e = t == null ? void 0 : t.plan,
      s = this.change;
    if (!e || !this.settled || this.shooting || s && s.phase !== "cut") return;
    const i = this.within;
    if (i && (i.visit || i.phase !== "cutting")) return;
    if (this.waitFrames > 0) {
      this.waitFrames--;
      return
    }
    const n = this.sheets.all.find(a => a.dirty);
    if (n && i) {
      this.cutQueued || (this.cutQueued = !0, queueMicrotask(() => {
        var a;
        this.cutQueued = !1, ((a = this.within) == null ? void 0 : a.phase) === "cutting" && n.dirty && this.sheets.cut(n, e)
      }));
      return
    }
    if (n) {
      if (s != null && s.anew || !this.ready) {
        const a = this.sheets.all,
          r = a.filter(l => l.dirty).length;
        this.doing(`Cutting the sheets · ${a.length-r+1} of ${a.length}`)
      }
      this.sheets.cut(n, e, !!s && !s.anew)
    }
    if (!this.sheets.all.some(a => a.dirty)) {
      if (s) {
        s.phase = "in", s.t = 0, s.anew && this.doing(null);
        return
      }
      if (i) {
        this.held = !0, this.stage.shownOn = !0, i.phase = "opening", this.outT = 0, this.say(t ? this.captionOf(t) : null), this.events.onChange();
        return
      }
      this.held = !0, this.ready || (this.doing(null), this.ready = !0, this.holdFor = 1, this.say(t ? this.captionOf(t) : null), this.theatreEvents.onReady(), this.events.onChange())
    }
  }
  flats(t) {
    var i;
    const e = this.change;
    if (!e) return;
    e.t += Math.min(t, 1 / 30);
    const s = ze * (e.flats.size - 1);
    if (e.phase === "out") {
      for (const [n, a] of e.flats) {
        const r = lt((e.t - a.delay) / be);
        n.place.y = a.side * ke * r * r
      }
      e.t >= s + be && (e.phase = "wait", e.t = 0, (i = e.gone) == null || i.call(e), e.gone = null)
    } else if (e.phase === "wait") {
      if (e.settling) {
        this.board && this.camera && ++e.drafts % 4 === 0 && this.sheets.draft(this.sheets.land[0]);
        return
      }
      if (this.shooting || e.t < .15) return;
      if (!e.stood) {
        e.anew && this.doing("Finding the view"), this.at = e.to, this.roamed = null, this.standAt(e.to), e.stood = !0;
        return
      }
      this.sheets.draft(this.sheets.land[0]);
      for (const n of this.sheets.all) n.dirty = !0;
      this.waitFrames = 8, e.phase = "cut", e.t = 0
    } else if (e.phase === "in") {
      !this.caption && this.current && this.say(this.captionOf(this.current));
      for (const [n, a] of e.flats) {
        const r = lt((e.t - a.delay) / Me),
          l = 1 - (1 - r) * (1 - r);
        n.place.y = -a.side * ke * (1 - l)
      }
      if (e.t >= s + Me) {
        for (const n of e.flats.keys()) n.place.y = 0;
        this.change = null, this.held = !0, this.events.onChange()
      }
    }
  }
  placeBox(t, e) {
    var H, V;
    const s = this.theatre,
      i = this.box,
      n = St + s.depth;
    i.front.value = St, i.back.value = n;
    const a = this.sheets.all,
      r = a.length,
      l = this.spreadNow,
      c = this.focusSheet();
    this.focusNow = this.focusNow === null ? c : this.focusNow + (c - this.focusNow) * (1 - Math.exp(-e * 2));
    const d = this.focusNow;
    a.forEach((O, Y) => {
      const N = O.place;
      N.x = n - s.depth * l * (1 - Y / (r - 1));
      const C = Math.abs(Y - d);
      N.z = Math.min(s.focusMost, C * s.focus) * l, N.w = O.kind === "sky" ? 1 - i.blank.value : 1
    }), i.rim.value = q.smoothstep(l, .04, .4), i.shade.value = q.smoothstep(l, .02, .5);
    const f = (H = this.current) == null ? void 0 : H.plan,
      x = this.stage.camera;
    f && (i.cutAspect.value = f.aspect), i.cutTan.value = f ? f.tanHalf : Math.tan(x.fov * U / 2), i.aspect.value = x.aspect, i.screen.value = Math.max(1, this.stage.canvas.clientHeight);
    const u = t * (1 - lt(this.closeK)),
      m = Math.PI * 2 / Math.max(1, s.driftEvery),
      b = this.driftT,
      v = this.autoK * (this.tilt.live ? .5 : 1),
      y = this.peering,
      T = this.tilt,
      p = s.tilt,
      g = q.clamp(s.drift * U * Math.sin(m * b) * v + y.yaw + T.yaw * p, -s.peer * U, s.peer * U),
      z = q.clamp((s.over + s.driftOver * Math.sin(2 * m * b + .6) * v) * U + y.pitch + T.pitch * p, -s.peerUnder * U, s.peerOver * U),
      E = .06 * Math.sin(.5 * m * b + 1.3) * v,
      k = this.eyeThrough({
        yaw: g,
        pitch: z,
        lean: y.lean + this.outLean(e),
        breath: E
      }, e),
      L = q.lerp(1, s.frame, u) * Math.exp(k.lean * u),
      S = this.alive,
      P = St * Math.exp(-.5 * (k.lean + k.breath * S) * u),
      A = St * i.cutTan.value,
      R = (V = this.within) == null ? void 0 : V.visit;
    let j = 0,
      I = 0;
    if (R && f) {
      const O = lt(this.closeK),
        [Y, N] = ge(R.panel, f.aspect);
      j = Y * A * O, I = N * A * O
    }
    i.eye.value.set(j + P * Math.tan(k.yaw * u * S), I + P * Math.tan(k.pitch * u * S), P - St);
    const _ = A / L;
    i.win.value.set(j, I, _ * x.aspect, _), Math.abs(L - this.panel) > .002 && (this.panel = L, document.documentElement.style.setProperty("--ic-panel", L.toFixed(3)))
  }
  outLean(t) {
    if (this.outT === null) return 0;
    this.outT += t;
    const e = this.outT / Us;
    return e >= 1 ? (this.outT = null, 0) : -.2 * 16 * e * e * (1 - e) * (1 - e)
  }
  eyeThrough(t, e) {
    const s = this.change;
    let i = t;
    if (s && (s.phase === "wait" || s.phase === "cut")) this.eyeHeld ?? (this.eyeHeld = {
      ...this.eyeShown,
      go: 0
    }), this.eyeHeld.go = 0, i = this.eyeHeld;
    else if (this.eyeHeld) {
      const a = this.eyeHeld;
      a.go = Math.min(1, a.go + e / tn);
      const r = lt(a.go);
      i = {
        yaw: q.lerp(a.yaw, t.yaw, r),
        pitch: q.lerp(a.pitch, t.pitch, r),
        lean: q.lerp(a.lean, t.lean, r),
        breath: q.lerp(a.breath, t.breath, r)
      }, a.go >= 1 && (this.eyeHeld = null)
    }
    const n = this.eyeShown;
    return n.yaw = i.yaw, n.pitch = i.pitch, n.lean = i.lean, n.breath = i.breath, n
  }
  focusSheet() {
    var n;
    const t = this.current,
      e = (n = t == null ? void 0 : t.plan) == null ? void 0 : n.cuts;
    if (!t || !e) return 1;
    const s = t.pose.distance;
    let i = 0;
    for (; i < e.length && s > e[i];) i++;
    return i
  }
  address() {
    return [
      ["seed", String(this.seed)],
      ["view", String(this.at)]
    ]
  }
  get changing() {
    return !!this.change
  }
  get canChange() {
    var t;
    return this.ready && this.views.length > 0 && !this.change && !this.within && !((t = this.shooting) != null && t.draft)
  }
  get inLand() {
    var t;
    return ((t = this.within) == null ? void 0 : t.phase) === "in" && !this.push && !this.handOver
  }
  get moving() {
    return !!this.move
  }
  panAbout(t, e, s, i) {
    var p;
    const n = this.camera,
      a = this.board;
    if (!n || !a || ((p = this.within) == null ? void 0 : p.phase) !== "in") return !1;
    this.push = null, n.catch();
    const r = {
        ...n.pose
      },
      l = n.eye(r, new st),
      c = r.distance,
      d = {
        over: Math.max(1, t),
        eye: l,
        ahead: new st(-Math.sin(r.yaw), 0, -Math.cos(r.yaw)),
        yaw: r.yaw,
        pitch: r.pitch,
        distance: c,
        glide: c * s,
        rise: Math.min(60, c * i),
        turn: e,
        dip: 0
      },
      f = yt(a),
      x = a.size,
      u = this.cameraSettings.inland,
      m = () => {
        for (let z = 1; z <= 12; z++) {
          const E = this.panPose(d, z / 12),
            k = n.eye(E, this.v);
          if (k.x < u || k.x > x - u || k.z < u || k.z > x - u) return !1;
          const L = Math.max(k.y, n.floorAt(k.x, k.z));
          for (const S of [0, 25]) {
            const P = k.x - Math.sin(E.yaw) * S,
              A = k.z - Math.cos(E.yaw) * S;
            if (L < f.height(P, A) + f.canopy(P, A) + 10) return !1
          }
        }
        return !0
      };
    for (let g = 0; g < 5 && !m(); g++) d.glide *= .6;
    m() || (d.glide = 0);
    const b = this.cutLand(),
      v = [e, -e, e / 2, -e / 2].map(g => {
        d.turn = g;
        const z = this.panPose(d, 1);
        return {
          t: g,
          shut: this.clearAhead(z, b) ? this.shutIn(z, b) : 1 / 0
        }
      }),
      y = (g, z) => g.shut <= z.shut + 1.5 * U ? g : z;
    let T = y(v[0], v[1]);
    return Number.isFinite(T.shut) || (T = y(v[2], v[3])), d.turn = Number.isFinite(T.shut) ? T.t : 0, this.move = {
      t: 0,
      over: d.over,
      pose: g => this.panPose(d, g)
    }, !0
  }
  orbitAbout(t, e, s, i) {
    var z;
    const n = this.camera,
      a = this.board;
    if (!n || !a || ((z = this.within) == null ? void 0 : z.phase) !== "in") return !1;
    this.push = null, n.catch();
    const r = {
        ...n.pose
      },
      l = yt(a),
      c = this.cutLand(),
      d = a.size,
      f = this.cameraSettings.inland,
      x = (n.settings.pitchMost - 4) * U,
      u = new st,
      m = E => Math.max(0, n.floorAt(E.x, E.z) - E.y),
      b = m(n.eye(r, u)),
      v = E => {
        if (r.pitch + E.climb > x) return !1;
        const k = 18;
        for (let L = 1; L <= k; L++) {
          const S = this.orbitPose(E, L / k);
          if (n.eye(S, u), u.x < f || u.x > d - f || u.z < f || u.z > d - f) return !1;
          const P = m(u);
          if (P > b + 3) return !1;
          const A = u.y + P;
          if (A < l.height(u.x, u.z) + l.canopy(u.x, u.z) + 10) return !1;
          for (let R = 1; R <= 8; R++) {
            const j = R / 10,
              I = u.x + (S.x - u.x) * j,
              _ = u.z + (S.z - u.z) * j,
              H = A + (S.y + P - A) * j;
            if (c.top(I, _) > H + 3) return !1
          }
        }
        return this.clearAhead(this.orbitPose(E, 1), c)
      },
      y = E => v(E) ? this.shutIn(this.orbitPose(E, 1), c) : 1 / 0,
      T = (E, k) => E.shut <= k.shut + 1.5 * U ? E : k;
    let p = null;
    for (const [E, k] of [
        [1, 0],
        [1, 6 * U],
        [.5, 0],
        [.5, 6 * U]
      ]) {
      const [L, S] = [e, -e].map(A => {
        const R = {
          from: r,
          turn: A * E,
          climb: i + k,
          closer: s
        };
        return {
          o: R,
          shut: y(R)
        }
      }), P = T(L, S);
      if (Number.isFinite(P.shut)) {
        p = P;
        break
      }
    }
    const g = (p == null ? void 0 : p.o) ?? {
      from: r,
      turn: 0,
      climb: i,
      closer: 0
    };
    return this.move = {
      t: 0,
      over: Math.max(1, t),
      pose: E => this.orbitPose(g, E)
    }, !0
  }
  orbitPose(t, e) {
    const s = lt(e);
    return {
      ...t.from,
      yaw: t.from.yaw + t.turn * s,
      pitch: t.from.pitch + t.climb * s,
      distance: t.from.distance * (1 - t.closer * s)
    }
  }
  shutIn(t, e) {
    const s = this.camera,
      i = this.board;
    if (!s || !i) return 0;
    const n = s.eye(t, this.v),
      a = n.x,
      r = n.z,
      l = Math.max(n.y, s.floorAt(a, r)),
      c = -Math.sin(t.yaw),
      d = -Math.cos(t.yaw),
      f = this.stage.camera,
      x = Math.tan(f.fov * U / 2) * Math.max(f.aspect, .5),
      u = i.size,
      m = [-1, -.5, 0, .5, 1];
    let b = 0;
    for (const v of m) {
      const y = c - d * v * x,
        T = d + c * v * x,
        p = Math.hypot(y, T);
      let g = -Math.PI / 2,
        z = 1 / 0;
      for (let E = 1; E <= 40; E++) {
        const k = 60 * E,
          L = a + y / p * k,
          S = r + T / p * k;
        if (L < 0 || L > u || S < 0 || S > u) {
          z = k;
          break
        }
        g = Math.max(g, Math.atan2(e.top(L, S) - l, k))
      }
      b += g + (z < 1500 ? (1500 - z) / 1500 * .2 : 0)
    }
    return b / m.length
  }
  stopMove() {
    this.move = null
  }
  panPose(t, e) {
    const s = lt(e),
      i = .5 - .5 * Math.cos(Math.PI * e),
      n = lt((e - .25) / .75),
      a = t.yaw + t.turn * s,
      r = t.pitch + t.dip * n,
      l = t.eye.x + t.ahead.x * t.glide * i,
      c = t.eye.y + t.rise * n,
      d = t.eye.z + t.ahead.z * t.glide * i,
      f = Math.cos(r),
      x = Math.sin(a) * f,
      u = Math.sin(r),
      m = Math.cos(a) * f,
      b = this.board;
    let v = 1 / 0;
    if (b) {
      const T = b.size,
        p = this.cameraSettings.inland,
        g = -Math.sin(a),
        z = -Math.cos(a);
      g > 1e-6 && (v = Math.min(v, (T - p - l) / g)), g < -1e-6 && (v = Math.min(v, (p - l) / g)), z > 1e-6 && (v = Math.min(v, (T - p - d) / z)), z < -1e-6 && (v = Math.min(v, (p - d) / z))
    }
    const y = q.clamp(Math.max(0, v) * .95 / Math.max(f, .2), 30, t.distance);
    return {
      x: l - x * y,
      y: c - u * y,
      z: d - m * y,
      distance: y,
      yaw: a,
      pitch: r
    }
  }
  step() {
    this.within ? this.within.phase === "in" && this.stepOut() : this.stepIn()
  }
  get canStep() {
    var t, e;
    return this.ready && !this.change && !this.within && this.opening >= 1 && !((t = this.shooting) != null && t.draft) && !!((e = this.current) != null && e.plan) && !this.sheets.all.some(s => s.dirty)
  }
  stepIn() {
    this.canStep && (this.stopShooting(), this.within = {
      phase: "closing",
      visit: null
    }, this.outT = null, this.drag = null, this.press = null, this.doorway(!1), this.events.onChange())
  }
  stepOut() {
    var a;
    const t = this.camera,
      e = this.within;
    if (!e || e.phase !== "in" || !t) return;
    if (e.visit) {
      this.comeOut(e, e.visit);
      return
    }
    this.held = !0, t.catch();
    const s = {
      ...t.pose
    };
    let i = ((a = this.views[this.at]) == null ? void 0 : a.sight) ?? null,
      n = 1 / 0;
    for (const r of this.views) {
      const l = Math.hypot(r.sight.x - s.x, r.sight.z - s.z);
      l < n && (n = l, i = r.sight)
    }
    if (i) {
      this.push = null, this.move = null, this.roamed = {
        sight: i,
        pose: s,
        plan: null
      }, this.standView(this.roamed, null), this.held = !0;
      for (const r of this.sheets.all) r.dirty = !0;
      this.waitFrames = 2, e.phase = "cutting", this.events.onChange()
    }
  }
  roomAhead(t) {
    const e = this.camera,
      s = this.board;
    if (!e || !s) return 0;
    const i = yt(s),
      n = this.v,
      a = 16;
    for (let r = 1; r <= a; r++) {
      const l = qt * r / a,
        c = t.distance * (1 - l);
      for (const d of [0, 25]) {
        e.eye({
          ...t,
          distance: Math.max(1, c - d)
        }, n);
        const f = i.height(n.x, n.z) + i.canopy(n.x, n.z);
        if (n.y < f + 10) return qt * (r - 1) / a
      }
    }
    return qt
  }
  stepping(t) {
    var s;
    const e = this.within;
    if (e) {
      if (e.visit && e.phase !== "in") {
        this.visiting(e, e.visit, t);
        return
      }
      if (e.phase === "closing") {
        if (this.closeK = Math.min(1, this.closeK + t / Gs), this.closeK >= 1 && this.spreadNow < .002) {
          const i = this.current;
          i && ((s = this.camera) == null || s.snap(i.pose), this.push = {
            t: 0,
            from: {
              ...i.pose
            },
            room: this.roomAhead(i.pose)
          }), this.say(null), this.held = !1, this.stage.shownOn = !1, e.phase = "in", this.events.onChange()
        }
      } else if (e.phase === "in") {
        this.props.tick(Math.min(t, 1 / 30));
        const i = this.push;
        if (this.handOver) this.handing(t);
        else if (i && this.camera) {
          i.t += Math.min(t, .1);
          const n = Math.min(1, i.t / $s),
            a = 1 - Math.pow(1 - n, 3);
          this.camera.snap({
            ...i.from,
            distance: i.from.distance * (1 - i.room * a)
          }), n >= 1 && (this.push = null)
        } else if (this.move && this.camera) {
          const n = this.move;
          n.t += Math.min(t, .1);
          const a = Math.min(1, n.t / n.over);
          this.camera.snap(n.pose(a)), a >= 1 && (this.move = null)
        } else this.controls.update(t);
        e.visit && this.keepNear(e.visit)
      } else e.phase === "opening" && (this.closeK = Math.max(0, this.closeK - t / He), this.closeK <= 0 && (this.within = null, this.events.onChange()))
    }
  }
  async resettle(t) {
    var e;
    if (!this.ready) return super.resettle(t);
    this.change || this.within || (e = this.shooting) != null && e.draft || (this.stopShooting(), this.changeTo(0, !0), await new Promise(s => {
      this.change ? this.change.gone = s : s()
    }), this.held = !1, this.doing("Forming the land"), await super.resettle(t))
  }
  busy(t) {
    super.busy(t ?? this.making)
  }
  doing(t) {
    this.making = t, super.busy(t)
  }
  canEnter(t) {
    return this.theatre.shots && this.canStep && this.album.has(t) && this.shots.some(e => e.panel === t)
  }
  get tileHovered() {
    var e;
    const t = this.hovered;
    return t === null ? null : ((e = this.shots.find(s => s.panel === t)) == null ? void 0 : e.name) ?? null
  }
  get visitName() {
    var t, e;
    return ((e = (t = this.within) == null ? void 0 : t.visit) == null ? void 0 : e.shot.name) ?? null
  }
  get shownPalette() {
    var t, e;
    return ((e = (t = this.within) == null ? void 0 : t.visit) == null ? void 0 : e.shot.palette) ?? this.print.style.palette
  }
  get canPalette() {
    var t;
    return !((t = this.within) != null && t.visit) || this.within.phase === "in"
  }
  choosePalette(t) {
    var s, i;
    const e = (s = this.within) == null ? void 0 : s.visit;
    if (!e) {
      this.print.usePalette(t);
      return
    }((i = this.within) == null ? void 0 : i.phase) !== "in" || !Ie[t] || (e.shot.palette = t, e.repainted = !0, this.print.hold(t), this.events.onChange())
  }
  enterTile() {
    var i;
    const t = this.shots.map(n => n.panel).filter(n => this.canEnter(n)),
      e = t.filter(n => n !== this.lastTile),
      s = e.length ? e : t;
    return s.length ? (this.enter(s[Math.floor(Math.random() * s.length)]), !!((i = this.within) != null && i.visit)) : !1
  }
  enter(t) {
    const e = this.camera,
      s = this.shots.find(n => n.panel === t);
    if (!this.canEnter(t) || !s || !e) return;
    this.stopShooting(), this.lastTile = t;
    const i = this.stage.camera;
    this.within = {
      phase: "closing",
      visit: {
        panel: t,
        shot: s,
        frames: we,
        drawn: !1,
        shown: 0,
        spill: 0,
        fov: i.fov,
        near: i.near,
        pitchLeast: e.settings.pitchLeast,
        shotNear: i.near,
        moved: !1,
        repainted: !1
      }
    }, this.outT = null, this.drag = null, this.press = null, this.doorway(!1), this.hover(null), this.say(null), this.standShot(s, !0), this.within.visit && (this.within.visit.shotNear = i.near), this.events.onChange()
  }
  visiting(t, e, s) {
    const i = Math.min(s, .05);
    t.phase === "closing" ? (this.closeK = Math.min(1, this.closeK + i / Ys), !e.drawn && this.settled && e.frames-- <= 0 && (this.drawDoor(e.shot.palette), e.drawn = !0), e.drawn && this.closeK >= 1 && (e.shown < 1 ? e.shown = Math.min(1, e.shown + i / xe) : e.spill = Math.min(1, e.spill + i / ve)), this.placeDoor(e), e.spill >= 1 && this.wentIn(t, e)) : t.phase === "opening" && (e.spill > 0 ? e.spill = Math.max(0, e.spill - i / ve) : e.shown > 0 ? e.shown = Math.max(0, e.shown - i / xe) : this.closeK = Math.max(0, this.closeK - i / Qs), this.placeDoor(e), e.shown <= 0 && this.closeK <= 0 && (this.within = null, this.box.doorShown.value = 0, this.box.doorRule.value = 0, this.events.onChange()))
  }
  drawDoor(t) {
    const {
      x: e,
      y: s
    } = this.sheets.size;
    (this.door.width !== e || this.door.height !== s) && this.door.setSize(e, s), this.print.sheet.kind.value = 0, this.print.inPalette(t, () => this.stage.capture(this.door))
  }
  placeDoor(t) {
    var d, f;
    const e = this.box,
      s = ((f = (d = this.current) == null ? void 0 : d.plan) == null ? void 0 : f.aspect) ?? this.stage.camera.aspect,
      [i, n, a, r] = Vs(t.panel, s, e.aspect.value),
      l = lt(t.spill);
    e.door.value.set(q.lerp(i, -1, l), q.lerp(n, -1, l), q.lerp(a, 1, l), q.lerp(r, 1, l)), e.doorShown.value = t.shown, e.doorRule.value = Xs * (1 - l) * t.shown
  }
  wentIn(t, e) {
    const s = this.camera;
    if (!s) return;
    const i = this.stage.camera;
    i.updateMatrixWorld();
    const n = i.position.clone(),
      a = i.quaternion.clone(),
      r = i.near,
      l = i.matrixWorld.elements,
      c = new st(-l[8], -l[9], -l[10]).normalize(),
      d = e.shot,
      f = Math.hypot(d.at[0] - d.eye[0], d.at[1] - d.eye[1], d.at[2] - d.eye[2]),
      x = Ds(n.x, n.z, c.x, c.z, s.settings.inland, s.board.size),
      u = Math.max(1, Math.min(f, qs, x * .9)),
      m = n.clone().addScaledVector(c, u);
    s.settings.pitchLeast = -40, s.snap({
      x: m.x,
      y: m.y,
      z: m.z,
      distance: u,
      yaw: Math.atan2(-c.x, -c.z),
      pitch: Math.asin(q.clamp(-c.y, -1, 1))
    }), this.handOver = {
      t: 0,
      from: n,
      fromTurn: a,
      to: i.position.clone(),
      toTurn: i.quaternion.clone()
    }, i.position.copy(n), i.quaternion.copy(a), i.near = r, i.updateProjectionMatrix(), i.updateMatrixWorld(), this.print.hold(d.palette), this.held = !1, this.stage.shownOn = !1, t.phase = "in", this.say({
      from: 0,
      to: 1e9,
      title: d.name,
      note: ""
    }), this.events.onChange()
  }
  handing(t) {
    const e = this.handOver;
    if (!e) return;
    e.t += Math.min(t, .1);
    const s = Math.min(1, e.t / Fs),
      i = lt(s),
      n = this.stage.camera;
    n.position.lerpVectors(e.from, e.to, i), n.quaternion.slerpQuaternions(e.fromTurn, e.toTurn, i), n.updateMatrixWorld(), s >= 1 && this.handedOver()
  }
  handedOver() {
    var e, s;
    if (!this.handOver) return;
    this.handOver = null, (e = this.camera) == null || e.place();
    const t = (s = this.within) == null ? void 0 : s.visit;
    t && this.keepNear(t)
  }
  keepNear(t) {
    const e = this.stage.camera;
    e.near <= t.shotNear || (e.near = t.shotNear, e.updateProjectionMatrix())
  }
  handMoved() {
    var e, s;
    const t = (e = this.within) == null ? void 0 : e.visit;
    t && ((s = this.within) == null ? void 0 : s.phase) === "in" && (t.moved = !0)
  }
  comeOut(t, e) {
    const s = this.camera;
    s && (this.handedOver(), this.held = !0, s.catch(), this.push = null, this.move = null, t.phase = "cutting", this.events.onChange(), queueMicrotask(() => {
      if (this.within !== t) return;
      this.drawDoor(null);
      const {
        x: i,
        y: n
      } = this.sheets.size;
      if ((e.moved || e.repainted) && this.album.sizedFor(i, n)) {
        const l = new It(i, n, {
          type: Nt,
          depthBuffer: !1,
          generateMipmaps: !1
        });
        if (e.moved) this.album.put(this.stage.renderer, this.door.texture, e.panel);
        else {
          const d = this.stage.camera;
          this.standShot(e.shot, !0), d.near = e.shotNear, d.updateProjectionMatrix(), this.print.sheet.kind.value = 0, this.stage.capture(l), this.album.put(this.stage.renderer, l.texture, e.panel)
        }
        const c = this.panelCut(e.shot.stand);
        for (let d = 0; d < At; d++) this.cutLayer(l, d, c), this.album.putLayer(this.stage.renderer, l.texture, e.panel, d);
        l.dispose()
      }
      this.print.hold(null), s.settings.pitchLeast = e.pitchLeast;
      const a = this.stage.camera;
      a.fov = e.fov, a.near = e.near, a.updateProjectionMatrix(), this.putBack(), this.sheets.all.some(l => l.dirty) && (this.waitFrames = 30), this.stage.shownOn = !0, t.phase = "opening";
      const r = this.current;
      this.say(r ? this.captionOf(r) : null), this.events.onChange()
    }))
  }
  tileUnder(t, e) {
    var s;
    return ((s = this.tileHit(t, e)) == null ? void 0 : s.k) ?? null
  }
  tileHit(t, e) {
    var r;
    const s = (r = this.current) == null ? void 0 : r.plan;
    if (!this.theatre.shots || !s) return null;
    const i = this.box.win.value,
      n = _s(t, e, i, St * this.box.cutTan.value),
      a = Rs(n, s.aspect);
    return a !== null && this.canEnter(a) ? {
      k: a,
      q: n,
      asp: s.aspect
    } : null
  }
  hover(t) {
    t === null && this.album.peekGoal.set(0, 0), t !== this.hovered && (this.hovered = t, document.documentElement.classList.toggle("ic-tile-door", t !== null), this.events.onChange())
  }
  doorway(t) {
    t !== this.onPanel && (this.onPanel = t, document.documentElement.classList.toggle("ic-doorway", t))
  }
  pointAt(t) {
    var l;
    const e = this.stage.canvas.getBoundingClientRect(),
      s = (t.clientX - e.left) / Math.max(1, e.width) * 2 - 1,
      i = 1 - (t.clientY - e.top) / Math.max(1, e.height) * 2,
      n = (l = this.current) == null ? void 0 : l.plan,
      a = this.panel * ((n == null ? void 0 : n.aspect) ?? 1) / Math.max(.1, e.width / Math.max(1, e.height)),
      r = Math.abs(s) <= a && Math.abs(i) <= this.panel;
    return {
      u: s,
      v: i,
      on: r
    }
  }
  hand() {
    const t = this.stage.canvas,
      e = this.theatre,
      s = this.peerGoal,
      i = () => {
        var p;
        return ((p = this.within) == null ? void 0 : p.phase) === "in"
      };
    let n = null;
    const a = () => {
        this.idle = 0
      },
      r = p => q.clamp(p, -e.peer * U, e.peer * U),
      l = p => q.clamp(p, -e.peerUnder * U, e.peerOver * U),
      c = p => {
        if (!(this.within && !i())) {
          try {
            t.setPointerCapture(p.pointerId)
          } catch {}
          if (i()) {
            this.push = null, this.handedOver(), this.handMoved(), this.controls.press(p);
            return
          }
          p.pointerType !== "mouse" && this.tilt.ask(), a(), this.press = {
            x: p.clientX,
            y: p.clientY,
            id: p.pointerId,
            at: performance.now(),
            moved: !1
          }, p.pointerType !== "mouse" && (this.drag = {
            x: p.clientX,
            y: p.clientY,
            id: p.pointerId
          })
        }
      },
      d = p => {
        if (i()) {
          this.controls.move(p);
          return
        }
        if (this.within) return;
        const g = this.press;
        if ((g == null ? void 0 : g.id) === p.pointerId && Math.hypot(p.clientX - g.x, p.clientY - g.y) > 6 && (g.moved = !0), p.pointerType === "mouse") {
          const k = this.pointAt(p);
          this.overPanel = k.on, this.doorway(k.on && this.canStep);
          const L = k.on ? null : this.tileHit(k.u, k.v),
            S = (L == null ? void 0 : L.k) ?? null;
          if (this.hover(S), L) {
            const [P, A] = ge(L.k, L.asp);
            this.album.peekGoal.set((L.q[0] - P) * e.panelsPeek, (L.q[1] - A) * e.panelsPeek)
          }
          if (S !== null) {
            const P = t.getBoundingClientRect(),
              A = document.documentElement.style;
            A.setProperty("--ic-at-x", `${Math.round(p.clientX-P.left)}px`), A.setProperty("--ic-at-y", `${Math.round(p.clientY-P.top)}px`), A.setProperty("--ic-at-dx", k.u > 0 ? "calc(-100% - 18px)" : "18px"), A.setProperty("--ic-at-dy", k.v < 0 ? "calc(-100% - 14px)" : "22px")
          }
          if (this.opening < 1) return;
          a(), s.yaw = r(k.u * e.peer * U * ye), s.pitch = l(e.over * U + k.v * e.peerOver * U * ye);
          return
        }
        const z = this.drag;
        if (!z || z.id !== p.pointerId) return;
        a();
        const E = Math.max(1, t.clientHeight);
        s.yaw = r(s.yaw - (p.clientX - z.x) / E * 1.3), s.pitch = l(s.pitch + (p.clientY - z.y) / E * 1), z.x = p.clientX, z.y = p.clientY
      },
      f = p => {
        var z;
        i() && this.controls.release(p);
        const g = this.press;
        if ((g == null ? void 0 : g.id) === p.pointerId && (this.press = null, p.pointerType === "mouse" && p.button === 0 && !g.moved && performance.now() - g.at < 500 && n !== p.pointerId)) {
          const E = this.pointAt(p),
            k = E.on ? null : this.tileUnder(E.u, E.v);
          E.on ? this.stepIn() : k !== null && this.enter(k)
        }
        n === p.pointerId && (n = null), ((z = this.drag) == null ? void 0 : z.id) === p.pointerId && (this.drag = null)
      },
      x = p => {
        i() && this.controls.leave();
        const g = p.relatedTarget;
        g instanceof Element && g.closest(".ic-step") || (this.overPanel = !1), this.doorway(!1), this.hover(null), p.pointerType === "mouse" && !this.within && (s.yaw = 0, s.pitch = 0)
      },
      u = p => {
        if (p.preventDefault(), this.within) {
          this.push = null, i() && (this.handedOver(), this.handMoved());
          return
        }
        a(), s.lean = q.clamp(s.lean - p.deltaY * .0016, -.6, .7)
      },
      m = () => {
        this.within || this.stepIn()
      },
      b = p => {
        if (p.target instanceof HTMLInputElement) return;
        if (this.within) {
          p.code.startsWith("Arrow") && this.handMoved();
          return
        }
        const g = 4 * U;
        let z = !0;
        p.code === "ArrowLeft" ? s.yaw = r(s.yaw - g) : p.code === "ArrowRight" ? s.yaw = r(s.yaw + g) : p.code === "ArrowUp" ? s.pitch = l(s.pitch + g) : p.code === "ArrowDown" ? s.pitch = l(s.pitch - g) : p.code === "Equal" || p.code === "NumpadAdd" ? s.lean = Math.min(.7, s.lean + .12) : p.code === "Minus" || p.code === "NumpadSubtract" ? s.lean = Math.max(-.6, s.lean - .12) : z = !1, z && (a(), p.preventDefault())
      },
      v = p => p.preventDefault(),
      y = p => {
        const g = p.target;
        if (g instanceof Element && g.closest(".panel, .panel-gear, [data-tour]")) {
          this.guide.quiet = 0;
          return
        }
        p instanceof KeyboardEvent && (p.code === "KeyT" || p.metaKey || p.ctrlKey || p.altKey || ["Shift", "Meta", "Control", "Alt"].includes(p.key)) || (this.guide.on && p instanceof PointerEvent && (n = p.pointerId), this.guide.touched())
      },
      T = p => {
        (p.movementX || p.movementY) && (this.guide.quiet = 0)
      };
    window.addEventListener("pointerdown", y, !0), window.addEventListener("wheel", y, {
      capture: !0,
      passive: !0
    }), window.addEventListener("keydown", y, !0), window.addEventListener("pointermove", T, {
      passive: !0
    }), t.addEventListener("pointerdown", c), t.addEventListener("pointermove", d), t.addEventListener("pointerup", f), t.addEventListener("pointercancel", f), t.addEventListener("pointerleave", x), t.addEventListener("wheel", u, {
      passive: !1
    }), t.addEventListener("dblclick", m), t.addEventListener("contextmenu", v), window.addEventListener("keydown", b), this.stops.push(() => {
      t.removeEventListener("pointerdown", c), t.removeEventListener("pointermove", d), t.removeEventListener("pointerup", f), t.removeEventListener("pointercancel", f), t.removeEventListener("pointerleave", x), t.removeEventListener("wheel", u), t.removeEventListener("dblclick", m), t.removeEventListener("contextmenu", v), window.removeEventListener("keydown", b), window.removeEventListener("pointerdown", y, !0), window.removeEventListener("wheel", y, !0), window.removeEventListener("keydown", y, !0), window.removeEventListener("pointermove", T)
    })
  }
  dispose() {
    var t;
    this.tilt.dispose(), this.doorway(!1), document.documentElement.classList.remove("ic-tile-door"), document.documentElement.style.removeProperty("--ic-at-x"), document.documentElement.style.removeProperty("--ic-at-y"), document.documentElement.style.removeProperty("--ic-at-dx"), document.documentElement.style.removeProperty("--ic-at-dy"), this.door.dispose(), document.documentElement.style.removeProperty("--ic-panel"), this.stage.shownOn = !0, this.stage.setShown(null), super.dispose(), this.sheets.dispose(), (t = this.shooting) == null || t.scratch.dispose(), this.shooting = null, this.album.dispose(), this.props.dispose()
  }
}
const on = [{
    keys: ["move"],
    touch: ["tilt", "or", "swipe"],
    does: "Peer into the box"
  }, {
    keys: ["click"],
    touch: ["tap", "tap"],
    does: "Step into a panel"
  }, {
    keys: ["scroll"],
    touch: [],
    does: "Lean in, draw back"
  }, {
    keys: ["Space"],
    touch: [],
    does: "Next view"
  }, {
    keys: ["E"],
    touch: [],
    does: "Step in, step out"
  }, {
    keys: ["Esc"],
    touch: [],
    does: "Back out to the page"
  }, {
    keys: ["T"],
    touch: [],
    does: "Play the tour, stop it"
  }],
  an = "Left alone a while it tours: into the panel, a look across the land, out, the next view. Any touch takes over",
  rn = M.jsxs(M.Fragment, {
    children: [M.jsx("h3", {
      children: "What’s on the screen"
    }), M.jsxs("div", {
      className: "coach__cols",
      children: [M.jsxs("section", {
        children: [M.jsx("h4", {
          children: "The theatre"
        }), M.jsx("p", {
          children: "A view of one place, drawn as a panel of Mœbius’s Incal, then drawn back from: it’s a stack of cut-out sheets standing one behind the other in a box, as a tatebanko is, the near ground, the hills by distance, the buttes and the spire, the sky with its ringed planet."
        })]
      }), M.jsxs("section", {
        children: [M.jsx("h4", {
          children: "Peering in"
        }), M.jsxs("p", {
          children: ["The panel stays put and your eye moves: move the pointer (on a phone, turn it in your hand, or drag) and the near sheets slide across the far ones, each sheet’s land running on past its edge. Scroll leans in or draws back, till the whole page the panel’s on is seen, its other panels shots of the same land (three in palettes of their own); the arrows peer too, ", M.jsx("kbd", {
            children: "+"
          }), " ", M.jsx("kbd", {
            children: "−"
          }), " lean. Left a few seconds it drifts of itself again."]
        })]
      }), M.jsxs("section", {
        children: [M.jsx("h4", {
          children: "Stepping in"
        }), M.jsxs("p", {
          children: ["Click the panel (a double tap, the tag under it, or ", M.jsx("kbd", {
            children: "E"
          }), ") and the sheets fold back into the print and you step on into the land, live, by hand: drag to move, right-drag to turn and tilt, scroll to come in. Step out cuts the sheets from wherever you’ve got to and stands them in the box again."]
        }), M.jsxs("p", {
          children: ["On a computer the page’s other panels can be gone into too: click one and the page glides to it, its picture opens out past its rule, and you’re in that place, in its own colours. Step out (", M.jsx("kbd", {
            children: "E"
          }), " or ", M.jsx("kbd", {
            children: "Esc"
          }), ") and it folds back into its place on the page, showing where you left it."]
        })]
      }), M.jsxs("section", {
        children: [M.jsx("h4", {
          children: "The views"
        }), M.jsxs("p", {
          children: ["Next view ", M.jsx("kbd", {
            children: "Space"
          }), ": the sheets slide out to the sides as stage flats do, the next place’s slide in, named in the caption box. New land settles the land from another seed; Palette chooses another of seven, after panels of the Incal (inside one of the page’s other panels, for that panel alone)."]
        })]
      }), M.jsxs("section", {
        children: [M.jsx("h4", {
          children: "The tour"
        }), M.jsxs("p", {
          children: ["Left alone a while, or with Tour ", M.jsx("kbd", {
            children: "T"
          }), ", it goes round of itself: the next view, a look across the box, in through the panel, round the place as the camera climbs and comes nearer (or, in the settings, a pan across the land), out, and on. Any press, scroll or key takes over, wherever it is; Tour carries on from there, as does leaving it alone again."]
        })]
      })]
    }), M.jsx("h3", {
      children: "How it’s made"
    }), M.jsxs("div", {
      className: "coach__cols",
      children: [M.jsxs("section", {
        children: [M.jsx("h4", {
          children: "The land"
        }), M.jsx("p", {
          children: "The woodblock tour’s: A Patch of Earth’s land, settled by itself from a seed, each pixel coloured by what it is (sand, jungle, water, a wall), flat, the pen’s strokes following its form, the sand stippled, a clean line round everything. Flying craft, masts, domes and an old wreck are stood about each view, and the land’s own strangeness: towers of rock, crystals, a great beast’s bones, and a traveller looking out over it all."
        })]
      }), M.jsxs("section", {
        children: [M.jsx("h4", {
          children: "Cutting the sheets"
        }), M.jsx("p", {
          children: "The view’s rays are marched over the land and the sheets cut where what’s seen jumps in distance, at the ridgelines. Each sheet is the whole print drawn again with the camera’s near plane pushed out to it, so what stood behind a tree is there, and filled below its land where it’s cut through a hill."
        })]
      }), M.jsxs("section", {
        children: [M.jsx("h4", {
          children: "The box"
        }), M.jsx("p", {
          children: "Once cut, the land isn’t drawn at all: one pass stands the sheets in a box that is the view’s own frustum, so from where it was cut it’s the print exactly, each sheet shaded by the one in front and softer away from the one in focus."
        })]
      })]
    })]
  }),
  hn = ls.map(h => ({
    name: h,
    title: Ie[h].title,
    icon: M.jsx(cs, {
      name: h
    })
  })),
  ee = M.jsx(Ot, {
    children: M.jsx("path", {
      d: "M4 17V4h9v13M9.5 10.5h7M14 8l2.5 2.5L14 13"
    })
  }),
  ln = "M3.5 7.2c0-.9.7-1.6 1.6-1.6h1.8l1.2-1.8h3.8l1.2 1.8h1.8c.9 0 1.6.7 1.6 1.6v7.2c0 .9-.7 1.6-1.6 1.6H5.1c-.9 0-1.6-.7-1.6-1.6zM10 13.4a2.9 2.9 0 1 0 0-5.8 2.9 2.9 0 0 0 0 5.8z",
  cn = M.jsx(Ot, {
    children: M.jsx("path", {
      d: "M3.5 5h13v10h-13zM12 10H6.5M9 7.5 6.5 10 9 12.5"
    })
  });

function un({
  ready: h,
  touring: o,
  inside: t,
  within: e,
  canNew: s,
  palette: i,
  canPalette: n,
  onTour: a,
  onNext: r,
  onStep: l,
  onPalette: c,
  onNew: d,
  onShot: f
}) {
  return M.jsxs(M.Fragment, {
    children: [M.jsx(Je, {
      "data-tour": "",
      playing: o,
      tip: o ? "Stop the tour (or touch anything) · T" : "Play the tour: in, a look round, out, the next view · T",
      disabled: !h,
      onClick: a
    }), M.jsx(Ft, {}), M.jsx(Rt, {
      icon: M.jsx(Ot, {
        d: he.next
      }),
      label: "Next view",
      tip: "The next place · Space",
      disabled: !h || e,
      onClick: r
    }), M.jsx(Rt, {
      icon: t ? cn : ee,
      label: t ? "Step out" : "Step in",
      tip: t ? "Back to the box, cut from here · E" : "Into the panel, to go about the land · E",
      held: t,
      disabled: !h || e && !t,
      onClick: l
    }), M.jsx(Ft, {}), M.jsx(ws, {
      label: "Palette",
      items: hn,
      chosen: i,
      hotkey: "S",
      disabled: !n,
      onChoose: c
    }), M.jsx(Rt, {
      icon: M.jsx(Ot, {
        d: he.turn
      }),
      label: "New land",
      tip: "The same land, settled anew from another seed",
      disabled: !s,
      onClick: d
    }), M.jsx(Ft, {}), M.jsx(Rt, {
      "data-tour": "",
      icon: M.jsx(Ot, {
        d: ln
      }),
      label: "Save",
      tip: "Save a screenshot of it (PNG)",
      disabled: !h,
      onClick: f
    })]
  })
}
const Te = "Mœbius strip",
  Ht = typeof matchMedia == "function" && matchMedia("(hover: hover)").matches,
  dn = {
    on: 5e3,
    over: 8e3
  };

function Ee() {
  const h = Number(new URLSearchParams(je()).get("seed"));
  return Number.isFinite(h) && h > 0 ? Math.floor(h) : 36
}

function pn() {
  const h = new URLSearchParams(je()).get("view"),
    o = h === null ? NaN : Number(h);
  return Number.isFinite(o) ? Math.floor(o) : null
}

function Nn() {
  var Y;
  const h = Z.useRef(null),
    o = Z.useRef(null),
    [t, e] = Z.useState("Forming the land"),
    [s, i] = Z.useState(null),
    [n, a] = Z.useState(null),
    [r, l] = Z.useState(!1),
    [, c] = Z.useState(0),
    d = Z.useCallback(() => c(N => N + 1), []),
    [f, x] = Z.useState(null);
  Z.useEffect(() => {
    if (!f) return;
    const N = setTimeout(() => x(null), dn[f]);
    return () => clearTimeout(N)
  }, [f]), Z.useLayoutEffect(() => {
    const N = document.documentElement;
    return N.classList.add("ic-theme"), us(), le(ds(ps(Ee()))), () => {
      N.classList.remove("ic-theme", "ic-ready"), fs()
    }
  }, []);
  const u = Z.useRef(null);
  n && (u.current = n);
  const m = n ?? u.current,
    {
      mount: b,
      error: v
    } = ts({
      fov: 30,
      bloom: {
        strength: 0,
        radius: 0,
        threshold: 1
      },
      exposure: 1,
      maxPixelRatio: Kt() ? 1 : 1.25,
      background: "#f4ecd8"
    }, N => {
      const C = new nn(N, {
        onBusy: e,
        onError: i,
        onChange: d,
        onCaption: a,
        onReady: () => l(!0)
      }, Ee(), pn());
      h.current = C;
      const B = C.print.onTinted,
        J = () => le(C.print.pigments);
      C.print.onTinted = () => {
        B(), J()
      }, J();
      const F = gs(C, () => {
        C.recutAll(), d()
      });
      o.current = F, C.changes = () => os(F.carry());
      const tt = C.guide;
      return tt.may = () => !document.querySelector(".demo__coach .coach:not(.is-gone)"), tt.onChange = () => {
        x(tt.on ? "on" : tt.stopped === "hand" ? "over" : null), F.refresh(), d()
      }, C.open(), () => {
        o.current = null, F.dispose(), C.dispose(), h.current = null, window.__theatre === C && delete window.__theatre
      }
    }),
    y = h.current,
    T = Z.useCallback(() => {
      var N;
      (N = h.current) == null || N.next(), d()
    }, [d]),
    p = Z.useCallback(() => {
      var N;
      (N = h.current) == null || N.step(), d()
    }, [d]),
    g = Z.useCallback(() => {
      var N;
      (N = h.current) == null || N.guide.toggle(), d()
    }, [d]);
  Z.useEffect(() => {
    const N = C => {
      var B, J;
      C.target instanceof HTMLInputElement || C.metaKey || C.ctrlKey || C.altKey || (C.code === "Space" ? (C.preventDefault(), T()) : C.code === "KeyE" || C.code === "Escape" && ((J = (B = h.current) == null ? void 0 : B.within) == null ? void 0 : J.phase) === "in" ? p() : C.code === "KeyT" && !C.repeat && g())
    };
    return window.addEventListener("keydown", N), () => window.removeEventListener("keydown", N)
  }, [T, p, g]);
  const z = N => {
      var C, B;
      (C = h.current) == null || C.choosePalette(N), (B = o.current) == null || B.refresh(), d()
    },
    E = () => {
      const N = h.current;
      !N || !N.settled || (N.resettle(Math.floor(Math.random() * 1e6) + 1), d())
    };
  Z.useEffect(() => {
    document.documentElement.classList.toggle("ic-ready", r)
  }, [r]);
  const k = ((Y = y == null ? void 0 : y.within) == null ? void 0 : Y.phase) ?? null,
    L = k === "in",
    S = (y == null ? void 0 : y.visitName) ?? null,
    P = k ? null : (y == null ? void 0 : y.tileHovered) ?? null,
    A = Z.useRef("");
  P && (A.current = P);
  const R = !!(y != null && y.guide.on),
    j = !!(y != null && y.canStep) && !R,
    I = f !== null,
    [_, H] = Z.useState(!1);
  Z.useEffect(() => {
    if (!L || R) return;
    H(!0);
    const N = setTimeout(() => H(!1), 7e3);
    return () => {
      clearTimeout(N), H(!1)
    }
  }, [L, R]);
  const V = Z.useRef("on");
  f && (V.current = f);
  const O = V.current === "over";
  return M.jsxs(es, {
    slug: "moebius-strip",
    stage: b,
    error: v ?? s,
    loading: r ? t : t ?? "Inking the panels",
    loadingAt: "middle",
    controls: on,
    coachFoot: an,
    coachMore: rn,
    coachAt: "middle",
    quiet: !0,
    split: !0,
    dockLabel: "The theatre",
    dock: M.jsx(un, {
      ready: r,
      touring: R,
      inside: L,
      within: !!k,
      canNew: !!(y != null && y.settled) && !k,
      palette: (y == null ? void 0 : y.shownPalette) ?? "",
      canPalette: (y == null ? void 0 : y.canPalette) ?? !0,
      onTour: g,
      onNext: T,
      onStep: p,
      onPalette: z,
      onNew: E,
      onShot: () => {
        var N;
        return (N = h.current) == null ? void 0 : N.screenshot()
      }
    }),
    children: [M.jsx(ms, {
      gone: r,
      series: Te,
      name: "A land after Mœbius"
    }), M.jsxs("div", {
      className: "ic-print",
      children: [M.jsxs("div", {
        className: `ic-caption${n?" is-shown":""}`,
        role: "status",
        "aria-hidden": !n,
        children: [M.jsx("span", {
          className: "ic-caption__series",
          children: Te
        }), M.jsx("span", {
          className: "ic-caption__title",
          children: m == null ? void 0 : m.title
        }), (m == null ? void 0 : m.note) && M.jsx("span", {
          className: "ic-caption__note",
          children: m.note
        })]
      }), M.jsxs("button", {
        type: "button",
        "data-tour": "",
        className: `ic-step ic-tour${I?" is-shown":""}${O?"":" is-words"}`,
        tabIndex: I && O ? 0 : -1,
        "aria-hidden": !I,
        onClick: O ? g : void 0,
        children: [O ? ss : ns, M.jsxs("span", {
          className: "ic-step__words",
          children: [M.jsx("span", {
            className: "ic-step__title",
            children: O ? "Over to you" : "On tour"
          }), M.jsx("span", {
            className: "ic-step__note",
            children: O ? Ht ? "Click here or T to carry on the tour" : "Tap here to carry on the tour" : Ht ? "Click, scroll or a key takes over" : "A touch takes over"
          })]
        })]
      }), M.jsxs("button", {
        type: "button",
        className: `ic-step${j&&!I?" is-shown":""}`,
        tabIndex: j && !I ? 0 : -1,
        "aria-hidden": !j || I,
        onClick: p,
        children: [ee, M.jsxs("span", {
          className: "ic-step__words",
          children: [M.jsx("span", {
            className: "ic-step__title",
            children: "Step in"
          }), M.jsx("span", {
            className: "ic-step__note",
            children: Ht ? "Click the panel · E" : "Or double-tap it"
          })]
        })]
      }), M.jsxs("div", {
        className: `ic-enter${P?" is-shown":""}`,
        "aria-hidden": "true",
        children: [ee, M.jsxs("span", {
          className: "ic-step__words",
          children: [M.jsx("span", {
            className: "ic-step__title",
            children: "Enter"
          }), M.jsx("span", {
            className: "ic-step__note",
            children: A.current
          })]
        })]
      }), M.jsxs("div", {
        className: `ic-caption ic-inside${_?" is-shown":""}`,
        role: "status",
        "aria-hidden": !_,
        children: [M.jsx("span", {
          className: "ic-caption__series",
          children: S ? "Inside another panel" : "Inside the panel"
        }), M.jsx("span", {
          className: "ic-caption__note",
          children: S ? "Drag to go about, right-drag to turn and tilt, scroll to come in. E, Esc or Step out takes you back to the page." : Ht ? "Drag to go about, right-drag to turn and tilt, scroll to come in. E, or Step out, cuts the sheets from where you are." : "Drag to go about, pinch to come in. Step out cuts the sheets from where you are."
        })]
      }), r && y && y.views.length > 0 && M.jsxs("div", {
        className: "ic-frame",
        "aria-hidden": "true",
        children: ["Frame ", String(y.at + 1).padStart(2, "0"), " /", " ", String(y.views.length).padStart(2, "0")]
      })]
    })]
  })
}
export {
  Nn as
  default
};