var _t = Object.defineProperty;
var Yt = (n, t, e) => t in n ? _t(n, t, {
  enumerable: !0,
  configurable: !0,
  writable: !0,
  value: e
}) : n[t] = e;
var m = (n, t, e) => Yt(n, typeof t != "symbol" ? t + "" : t, e);
import {
  d as Jt,
  f as Zt
} from "./panel-CekO1Wok.js";
import {
  $ as Qt,
  r as at,
  g as Xt,
  a as bt,
  f as Ut,
  b as es,
  c as ts,
  v as ss,
  d as as,
  T as kt,
  t as ns,
  B as os,
  i as is,
  j as rs,
  P as hs,
  G as ls
} from "./tour-world-DBxwXE8r.js";
import {
  u as g,
  ar as yt,
  bz as U,
  i as r,
  I as B,
  ab as ee,
  bq as C,
  v as T,
  ak as p,
  m as ae,
  g as ke,
  a3 as zt,
  as as be,
  y as q,
  C as ds,
  a6 as cs,
  F as we,
  bs as us,
  bu as ms,
  bv as ps,
  bw as gs,
  aF as vt,
  E as fs,
  bx as ws,
  aI as bs,
  U as St,
  bA as le,
  bB as Le,
  l as nt,
  A as ot,
  x as O,
  Y as ks,
  n as S,
  p as it,
  a7 as qe,
  z as Pe,
  a5 as rt,
  av as ys,
  aw as vs,
  q as De,
  bk as Mt,
  bG as Ss,
  b as Ts
} from "./codevember-DZnWM2p0.js";
import {
  s as xs
} from "./settle-CtqUkAcO.js";

function Es(n) {
  return {
    plates: yt(Array.from({
      length: n
    }, () => 1), "float"),
    blocks: yt(Array.from({
      length: n
    }, (t, e) => e), "float"),
    key: g(1),
    shade: g(1),
    marks: g(1),
    bokashi: g(1),
    blotch: g(.45),
    soft: g(.05),
    tooth: g(.09),
    wet: g(.14),
    rub: g(0),
    peakTurn: g(0)
  }
}
const Ve = {
  key: 19,
  shade: 20,
  marks: 21,
  bokashi: 22
};

function Ce(n, t, e, a) {
  const s = p(1, 0).toVar();
  return B(t.lessThan(1), () => {
    const o = a.x.div(a.y),
      i = e.mul(2.39996).add(.7),
      u = p(i.cos(), i.sin()),
      c = ee().sub(.5).mul(p(o, 1)),
      b = o.mul(u.x.abs()).add(u.y.abs()).mul(.5),
      H = ke(c, u).div(b).mul(.5).add(.5),
      k = ke(c, p(u.y.negate(), u.x)),
      R = zt(k.mul(34).add(e.mul(1.7))).mul(.03),
      h = C(T(c.mul(4.5), e.mul(3.1))).mul(.6).add(C(T(c.mul(19), e.mul(1.3).add(7))).mul(.3)).mul(.5).add(.5),
      W = ee().mul(a),
      A = C(T(W.mul(.55), e.mul(5.3))).mul(.7).add(C(T(W.mul(1.7), e.mul(2.9).add(3))).mul(.3)),
      _ = be(ae(H.add(R), h, n.blotch).add(A.mul(n.tooth)), 0, 1).mul(r(1).sub(n.soft)),
      N = t.div(.7),
      F = q(_, _.add(n.soft), N),
      te = F.mul(r(1).sub(q(0, .4, N.sub(_))));
    s.assign(p(F, te))
  }), s
}

function Is(n, t, e, a, s, o) {
  return ae(t, e.mul(r(1).sub(n.wet.mul(o))), a.mul(s))
}

function zs(n, t, e) {
  const a = U(t),
    s = Ce(n, n.plates.element(a), n.blocks.element(a), e),
    o = Ce(n, n.shade, r(Ve.shade), e),
    i = Ce(n, n.marks, r(Ve.marks), e),
    u = Ce(n, n.bokashi, r(Ve.bokashi), e),
    c = r(1).toVar();
  return B(n.rub.greaterThan(0), () => {
    const b = ee().mul(e),
      H = C(T(b.mul(p(.07, .16)), 2.2)).mul(.6).add(C(T(b.mul(.012), 6.4)).mul(.4)).mul(.5).add(.5);
    c.assign(r(1).sub(n.rub.mul(H)))
  }), {
    cB: s.x.mul(c),
    wB: s.y,
    cS: o.x,
    wS: o.y,
    cM: i.x,
    wM: i.y,
    cK: u.x.mul(c),
    wK: u.y
  }
}

function Ms(n, t) {
  return Ce(n, n.key, r(Ve.key), t)
}
const He = {
    paper: "#f3ead0",
    meadow: "#efd24c",
    meadowWarm: "#e9b844",
    meadowShade: "#d6a93a",
    grass: "#5f9e3e",
    grassShade: "#2f6b44",
    stipple: "#2f5a33",
    forest: "#3f8b3e",
    forestShade: "#1e5548",
    tree: "#58a046",
    field: "#d9d256",
    fieldRow: "#4d9744",
    path: "#86798a",
    pathShade: "#5f5468",
    thatch: "#dca04c",
    thatchShade: "#a46c2c",
    water: "#2b62b3",
    waterDeep: "#132c6e",
    rock: "#7d7f9c",
    rockShade: "#4b4d73",
    mistEdge: "#f0a07c",
    mist: "#f6edd3",
    skyTop: "#0d1645",
    peak: "#2f3b6c",
    peakFoot: "#7d93bf",
    snow: "#fbf7ec",
    waterLine: "#a9c8ec",
    skyBlue: "#3c6fb4",
    ink: "#1c1b22"
  },
  Ae = {
    shimomeguro: {
      title: "Shimomeguro",
      pigments: {}
    },
    "great-wave": {
      title: "The Great Wave",
      pigments: {
        paper: "#e8dcc0",
        meadow: "#e2cf9f",
        meadowWarm: "#d9bf8a",
        meadowShade: "#b49b6e",
        stipple: "#2a3d5c",
        grass: "#7c98a8",
        grassShade: "#3f5d7a",
        forest: "#2c4f78",
        forestShade: "#162f52",
        tree: "#4b6f94",
        field: "#d6c79a",
        fieldRow: "#3d6690",
        path: "#8a8396",
        pathShade: "#5d5970",
        thatch: "#d2ad5c",
        thatchShade: "#9a7a3a",
        water: "#1f4a86",
        waterDeep: "#0e2350",
        waterLine: "#f1ead8",
        rock: "#6f7f99",
        rockShade: "#3c4a6a",
        mistEdge: "#c9b9a0",
        mist: "#ece2cc",
        skyTop: "#3b3a44",
        skyBlue: "#9a958a",
        peak: "#304d7a",
        ink: "#14213a"
      }
    },
    "fine-wind": {
      title: "Fine Wind, Clear Morning",
      pigments: {
        paper: "#d8e3e8",
        meadow: "#cf5f3a",
        meadowWarm: "#d9733f",
        meadowShade: "#9a3a26",
        stipple: "#4a2a1e",
        grass: "#3f6a3a",
        grassShade: "#1f3f2c",
        forest: "#2f5a36",
        forestShade: "#163525",
        tree: "#4c7a40",
        field: "#d58a4c",
        fieldRow: "#7a3a22",
        path: "#7e6a6a",
        pathShade: "#55444a",
        thatch: "#e0a35a",
        thatchShade: "#a3662e",
        water: "#2a5fa8",
        waterDeep: "#163a7a",
        waterLine: "#e6eef2",
        rock: "#a0503a",
        rockShade: "#6a2e22",
        mistEdge: "#9fbbd2",
        mist: "#f4f6f2",
        skyTop: "#16306a",
        skyBlue: "#3f72b0",
        peak: "#b8442c",
        peakFoot: "#d77a4c",
        ink: "#2a1a16"
      }
    },
    kajikazawa: {
      title: "Kajikazawa (aizuri-e, all blue)",
      pigments: {
        paper: "#efe8d6",
        meadow: "#c6d6df",
        meadowWarm: "#b6cad8",
        meadowShade: "#86a6bf",
        stipple: "#2a4f78",
        grass: "#8fb0c8",
        grassShade: "#4f7aa0",
        forest: "#4a77a0",
        forestShade: "#24456f",
        tree: "#6b93b6",
        field: "#bcd0dc",
        fieldRow: "#5c86ab",
        path: "#9db3c4",
        pathShade: "#6d8aa6",
        thatch: "#a9c1d2",
        thatchShade: "#6f90ae",
        water: "#2f63a0",
        waterDeep: "#183e72",
        waterLine: "#e9f0f2",
        rock: "#7f9cb6",
        rockShade: "#45698e",
        mistEdge: "#a9c3d6",
        mist: "#f0ecdf",
        skyTop: "#1d3f73",
        skyBlue: "#7aa0c2",
        peak: "#5a85ad",
        peakFoot: "#a9c3d6",
        snow: "#f6f3ea",
        ink: "#152b4d"
      }
    },
    kirifuri: {
      title: "Kirifuri Waterfall (autumn)",
      pigments: {
        paper: "#efe3c4",
        meadow: "#e3b64a",
        meadowWarm: "#e0923c",
        meadowShade: "#c26a2c",
        stipple: "#2c5232",
        grass: "#79a64a",
        grassShade: "#3c6e3a",
        forest: "#4f9150",
        forestShade: "#2a5a3c",
        tree: "#d9682c",
        field: "#e9c35a",
        fieldRow: "#6c9a3e",
        path: "#8d7f7a",
        pathShade: "#62575a",
        thatch: "#c9783a",
        thatchShade: "#8e4d24",
        water: "#2058a8",
        waterDeep: "#163a7c",
        waterLine: "#f4f1e6",
        rock: "#5e6f8f",
        rockShade: "#36456a",
        mistEdge: "#e9a06a",
        skyTop: "#24427a",
        skyBlue: "#6f95c0",
        ink: "#1f1b1a"
      }
    },
    bullfinch: {
      title: "Bullfinch (indigo night)",
      pigments: {
        paper: "#26398a",
        meadow: "#c9b98a",
        meadowWarm: "#b9a676",
        meadowShade: "#7d7a72",
        stipple: "#1d2a5a",
        grass: "#6f8f86",
        grassShade: "#3c5466",
        forest: "#3f5f6a",
        forestShade: "#1f2f4f",
        tree: "#5f8a7a",
        field: "#b8ad86",
        fieldRow: "#4d6a6a",
        path: "#6a6a86",
        pathShade: "#45456a",
        thatch: "#b08a5c",
        thatchShade: "#6e5640",
        water: "#1b2f73",
        waterDeep: "#0f1a4a",
        waterLine: "#c9d3ec",
        rock: "#5a6290",
        rockShade: "#343a66",
        mistEdge: "#8a96c8",
        mist: "#d9d6e6",
        skyTop: "#14215a",
        skyBlue: "#2e4a9a",
        peak: "#1d2a66",
        peakFoot: "#4a5a9a",
        snow: "#f3f1ea",
        ink: "#0f1630"
      }
    }
  },
  Tt = Object.keys(Ae);

function Lt(n) {
  const t = Tt.length;
  return Tt[(Math.round(n) % t + t) % t]
}
const Pt = n => ({
    ...He,
    ...(Ae[n] ?? Ae.shimomeguro).pigments
  }),
  l = {
    sky: 0,
    meadow: 1,
    grass: 10,
    peak: 11,
    snow: 12,
    forest: 2,
    tree: 3,
    field: 4,
    path: 5,
    thatch: 6,
    water: 7,
    rock: 8,
    mist: 9,
    cut: 14,
    clear: 15
  },
  D = 16;

function Ls() {
  return {
    shadeBelow: g(.7),
    shadeWobble: g(.25),
    faceBelow: g(.2),
    stipple: g(1),
    lush: g(2.25),
    lineWidth: g(1),
    lineInk: g(.92),
    silhouette: g(.035),
    mistRim: g(260),
    mistHigh: g(28),
    kento: g(.6),
    grain: g(.08),
    waterFar: g(5e3),
    peakBearing: g(-.5),
    peakHigh: g(.075),
    peakWide: g(.3),
    debug: g(0)
  }
}
const ht = n => qe(zt(ke(n, p(127.1, 311.7))).mul(43758.5453));
class Ps {
  constructor(t) {
    m(this, "look", Ls());
    m(this, "pull", Es(D));
    m(this, "style", {
      palette: "shimomeguro"
    });
    m(this, "pigments", {
      ...He
    });
    m(this, "tint", Object.fromEntries(Object.entries(He).map(([t, e]) => [t, g(new ds(e))])));
    m(this, "heights", null);
    m(this, "eye");
    m(this, "world");
    m(this, "projectionInverse");
    m(this, "sun", g(new cs(.5, .7, .3)));
    m(this, "sheet", {
      kind: g(0),
      to: g(1e9),
      rim: g(2)
    });
    m(this, "onTinted", () => {});
    m(this, "picture", t => {
      var Be;
      const e = this.patch.view,
        a = this.patch.board;
      if (!e || !a) return we(this.tint.paper, 1);
      const s = this.look,
        o = e.maps(),
        i = a.size;
      (Be = this.heights) == null || Be.dispose();
      const u = e.heightSide,
        c = new us(e.heights, u, u, ms, ps);
      c.minFilter = c.magFilter = gs, c.needsUpdate = !0, this.heights = c;
      const b = vt(c);
      t.setMRT(fs({
        output: bs,
        albedo: ws
      }));
      const H = t.getTextureNode("output"),
        k = t.getTextureNode("albedo"),
        R = t.getTextureNode("depth"),
        h = this.tint,
        W = f => {
          const E = u - 1,
            V = be(f.div(i), 0, 1).mul(E),
            $ = De(rt(V), p(E - 1)),
            j = V.sub($),
            P = (z, Y) => b.load(le($.add(p(z, Y)))).level(U(0)).r;
          return ae(ae(P(0, 0), P(1, 0), j.x), ae(P(0, 1), P(1, 1), j.x), j.y)
        },
        A = (f, E) => vt(f, E).level(r(0)),
        _ = f => f.div(o.cellM).add(p(o.corner[0] + .5, o.corner[1] + .5)).div(o.size),
        N = f => ke(f, T(.2126, .7152, .0722)),
        F = f => {
          const E = C(T(f.x.mul(.0011), .37, f.y.mul(.0011))).add(C(T(f.x.mul(.004), 4.1, f.y.mul(.004))).mul(.3)).mul(.6),
            V = De(De(f.x, f.y), De(r(i).sub(f.x), r(i).sub(f.y)));
          return s.mistRim.mul(E.mul(.6).add(1)).sub(V).div(s.mistRim)
        },
        te = this.pull,
        x = (f, E, V, $, j) => Is(te, f, E, V, $, j),
        $e = St(() => {
          const f = R.size(U(0)),
            E = le(ee().mul(p(f))),
            V = R.load(E).level(U(0)).r,
            $ = V.greaterThanEqual(.99999),
            j = Le(ee(), V, this.projectionInverse),
            P = this.world.mul(we(j, 1)).xyz,
            z = nt(j),
            Y = ot(P.sub(this.eye)),
            y = P.xz,
            Re = y.x.greaterThan(0).and(y.y.greaterThan(0)).and(y.x.lessThan(i)).and(y.y.lessThan(i)),
            de = W(y),
            ce = P.y.sub(de),
            Se = _(y),
            ue = A(o.keep, Se).r,
            We = A(o.cover, Se).a,
            Fe = A(o.use, y.div(i)).xy,
            Ke = y.div(i).mul(o.riseSize - 1).add(.5).div(o.riseSize),
            ne = A(o.rise, Ke).r.sub(o.table),
            je = p(s.kento, s.kento.mul(-.6)).div(p(f)),
            Te = H.sample(ee().add(je)).rgb,
            K = k.sample(ee().add(je)).rgb,
            me = N(Te).div(O(N(K), .015)),
            oe = C(T(y.x.mul(.02), P.y.mul(.02), y.y.mul(.02))),
            Ge = me.add(oe.mul(s.shadeWobble)).lessThan(s.shadeBelow),
            M = w => {
              const v = R.load(w).level(U(0)).r,
                L = Le(p(w).add(.5).div(p(f)), v, this.projectionInverse);
              return this.world.mul(we(L, 1)).xyz
            },
            J = M(E.add(le(1, 0))).sub(P),
            Z = M(E.add(le(0, 1))).sub(P),
            G = ot(ks(J, Z)),
            xe = S(ke(G, this.eye.sub(P)).lessThan(0), G.negate(), G),
            _e = ke(xe, this.sun),
            ie = 4,
            Ye = be(nt(p(W(y.add(p(ie, 0))).sub(W(y.sub(p(ie, 0)))), W(y.add(p(0, ie))).sub(W(y.sub(p(0, ie)))))).div(2 * ie).mul(2.2), 0, 1),
            qt = q(.05, .3, A(o.keep, _(y)).r),
            Ct = O(r(1.6), z.mul(.0025)),
            Je = ce.greaterThan(Ct),
            Ht = K.g.greaterThan(K.r.mul(1.02)).and(K.g.greaterThan(K.b)),
            d = r(l.meadow).toVar(),
            I = T(h.meadow).toVar();
          B($.or(Re.not()), () => {
            d.assign(l.sky)
          }).ElseIf(ne.lessThan(0).and(Je.not()), () => {
            d.assign(l.water)
          }).ElseIf(Je.and(Ht.or(ue.greaterThan(.35))), () => {
            d.assign(S(ue.greaterThan(.35), r(l.forest), r(l.tree)))
          }).ElseIf(Je, () => {
            d.assign(l.thatch)
          }).ElseIf(ue.greaterThan(.45), () => {
            d.assign(l.forest)
          }).ElseIf(Fe.y.greaterThan(.45), () => {
            d.assign(l.path)
          }).ElseIf(Fe.x.greaterThan(.5), () => {
            d.assign(l.field)
          }).ElseIf(We.greaterThan(.5), () => {
            d.assign(l.rock)
          }).ElseIf(K.g.div(O(K.r, .01)).greaterThan(s.lush.add(oe.mul(.25))), () => {
            d.assign(l.grass)
          });
          const dt = Y.x.atan(Y.z).sub(s.peakBearing.add(te.peakTurn)),
            ct = dt.sin().atan(dt.cos()).abs(),
            Ee = Y.y.asin(),
            At = s.peakHigh.mul(it(O(r(0), r(1).sub(ct.div(s.peakWide))), 1.25)),
            ut = $.and(Ee.lessThan(At)).and(Ee.greaterThan(-.04)),
            Bt = s.peakHigh.mul(r(.6).add(C(T(ct.mul(60), 1.3, .5)).mul(.08)));
          B(ut, () => {
            d.assign(S(Ee.greaterThan(Bt), r(l.snow), r(l.peak)))
          });
          const Rt = F(y).greaterThan(0).and(ce.lessThan(s.mistHigh)),
            Wt = Y.y.lessThan(-.02),
            mt = Re.not().and($.not().or(Wt)),
            Ft = Rt.or(mt).and(d.notEqual(l.sky).or(mt)).and(ut.not().or(Ee.lessThan(s.peakHigh.mul(.12))));
          B(Ft, () => {
            d.assign(l.mist)
          });
          const Ie = this.sheet,
            pt = r(0).toVar();
          pt.assign(d);
          const jt = Le(ee(), r(0), this.projectionInverse),
            Q = this.world.mul(we(jt, 1)).xyz,
            Oe = r(0).toVar(),
            Ze = r(0).toVar(),
            Qe = r(0).toVar();
          B(Ie.kind.greaterThan(.5).and(Ie.kind.lessThan(1.5)), () => {
            Oe.assign(W(Q.xz));
            const w = A(o.rise, Q.xz.div(i).mul(o.riseSize - 1).add(.5).div(o.riseSize)).r.sub(o.table);
            Ze.assign(S(Q.y.lessThan(Oe), 1, 0)), Qe.assign(S(w.lessThan(0).and(Q.y.lessThan(Oe.sub(w))), 1, 0));
            const v = Q.x.greaterThan(0).and(Q.z.greaterThan(0)).and(Q.x.lessThan(i)).and(Q.z.lessThan(i));
            B(v.and(Ze.add(Qe).greaterThan(.5)), () => {
              d.assign(l.cut)
            }).ElseIf($.or(j.z.negate().greaterThanEqual(Ie.to)), () => {
              d.assign(l.clear)
            })
          }).ElseIf(Ie.kind.lessThan(2.5), () => {
            B(Ie.kind.greaterThan(1.5).and(d.notEqual(l.peak)).and(d.notEqual(l.snow)), () => {
              d.assign(l.clear)
            })
          }).Else(() => {
            B(d.equal(l.peak).or(d.equal(l.snow)), () => {
              d.assign(l.sky)
            })
          });
          const {
            cB: ze,
            wB: Me,
            cS: gt,
            wS: ft,
            cM: Xe,
            wM: Ue,
            cK: pe,
            wK: ge
          } = zs(te, d, p(f)), re = h.mist, fe = r(1), he = (w, v, L) => x(x(re, w, fe, ze, Me), v, L, gt, ft), se = S(d.equal(l.thatch), S(_e.add(oe.mul(.1)).lessThan(s.faceBelow), r(1), r(0)), S(Ge, r(1), r(0)));
          return B(d.equal(l.meadow), () => {
            const w = q(.1, .5, C(T(y.x.mul(.0016), 2.7, y.y.mul(.0016))));
            I.assign(he(ae(h.meadow, h.meadowWarm, w.mul(.7)), h.meadowShade, se))
          }).ElseIf(d.equal(l.grass), () => {
            I.assign(he(h.grass, h.grassShade, se))
          }).ElseIf(d.equal(l.forest), () => {
            I.assign(he(h.forest, h.forestShade, se))
          }).ElseIf(d.equal(l.tree), () => {
            I.assign(he(h.tree, h.forestShade, se))
          }).ElseIf(d.equal(l.field), () => {
            const w = qe(P.y.mul(.45).add(oe.mul(.3))),
              v = q(2500, 600, z),
              L = q(.55, .62, w).mul(v),
              X = x(x(re, h.field, fe, ze, Me), h.fieldRow, L, Xe, Ue);
            I.assign(x(X, h.meadowShade, se.mul(.6), gt, ft))
          }).ElseIf(d.equal(l.path), () => {
            I.assign(he(h.path, h.pathShade, se))
          }).ElseIf(d.equal(l.thatch), () => {
            I.assign(he(h.thatch, h.thatchShade, se))
          }).ElseIf(d.equal(l.water), () => {
            const w = O(r(0), ne.negate()),
              v = x(x(re, h.water, fe, ze, Me), h.waterDeep, be(q(.5, 8, w).mul(.45).add(q(300, s.waterFar, z).mul(.7)), 0, 1), pe, ge),
              L = qe(w.add(1).log2().mul(2.4).add(oe.mul(.15))),
              X = q(.1, .04, L).mul(Pe(.15, w)).mul(q(2600, 900, z));
            I.assign(x(v, h.waterLine, X.mul(.85), Xe, Ue))
          }).ElseIf(d.equal(l.peak), () => {
            I.assign(x(x(re, h.peakFoot, fe, ze, Me), h.peak, q(0, s.peakHigh.mul(.75), Ee), pe, ge))
          }).ElseIf(d.equal(l.snow), () => {
            I.assign(x(re, h.snow, fe, ze, Me))
          }).ElseIf(d.equal(l.rock), () => {
            I.assign(he(h.rock, h.rockShade, se))
          }).ElseIf(d.equal(l.cut), () => {
            const w = _(Q.xz),
              v = T(h.meadowShade).toVar();
            B(Qe.greaterThan(.5).and(Ze.lessThan(.5)), () => {
              v.assign(h.waterDeep)
            }).ElseIf(A(o.keep, w).r.greaterThan(.45), () => {
              v.assign(h.forestShade)
            }).ElseIf(A(o.cover, w).a.greaterThan(.5), () => {
              v.assign(h.rockShade)
            });
            const L = q(0, 90, Oe.sub(Q.y));
            I.assign(ae(v, h.ink, L.mul(.3)))
          }).ElseIf(d.equal(l.mist), () => {
            const w = ot(p(Y.x, Y.z).add(p(1e-5, 0))),
              v = O(r(25), z.mul(.035));
            let L = r(0);
            for (const X of [1, 2, 3]) {
              const et = y.add(w.mul(v.mul(X)));
              L = L.add(Pe(F(et), r(0)).mul(1 / 3))
            }
            I.assign(x(re, h.mistEdge, it(L, .8).mul(.85), pe, ge))
          }).Else(() => {
            const w = ee().y.oneMinus(),
              v = q(.82, .97, w),
              L = q(.7, .9, w),
              X = x(re, h.paper, fe, pe, ge);
            I.assign(x(x(X, h.skyBlue, L.mul(.55), pe, ge), h.skyTop, v, pe, ge))
          }), B(d.equal(l.meadow).or(d.equal(l.field)).or(d.equal(l.grass)), () => {
            const w = O(r(0), z.mul(.0045).log2()),
              v = rt(w),
              L = qe(w),
              X = Ot => {
                const Dt = it(r(2), Ot).mul(3.2),
                  wt = y.div(Dt),
                  tt = rt(wt),
                  Nt = qe(wt),
                  Vt = ht(tt),
                  $t = p(ht(tt.add(17.3)), ht(tt.add(41.9))).mul(.6).add(.2),
                  st = Nt.sub($t),
                  Kt = p(st.x.add(st.y.mul(.6)), st.y).mul(p(1.9, 1)),
                  Gt = ae(.3, .7, O(se, Ye)).add(qt.mul(.25)).mul(s.stipple);
                return Pe(Vt, Gt).mul(q(.3, .22, nt(Kt)))
              },
              et = ae(X(v), X(v.add(1)), L).mul(q(6e3, 1500, z));
            I.assign(x(I, S(d.equal(l.grass), h.ink, h.stipple), et.mul(.85), Xe, Ue))
          }), B(s.debug.greaterThan(.5), () => {
            const w = s.debug;
            I.assign(S(w.lessThan(1.5), T(me.div(4)), S(w.lessThan(2.5), K, S(w.lessThan(3.5), Te, T(d.div(D - 1))))))
          }), we(S(d.equal(l.clear), T(pt.add(.5).div(D)), I), d.add(.5).div(D))
        })(),
        ye = ys($e, null, null, {
          type: vs
        });
      return St(() => {
        const f = p(R.size(U(0))),
          E = ee().mul(f),
          V = p(C(T(E.mul(.045), 0)), C(T(E.mul(.045), 7.7))).mul(.6),
          $ = (M, J) => {
            const Z = be(E.add(V).add(p(M, J).mul(s.lineWidth)), p(0), f.sub(1));
            return le(Z)
          },
          j = le(E),
          P = ye.load(j).level(U(0)),
          z = P.a,
          Y = this.sheet,
          y = (l.clear + .5) / D,
          Re = (l.cut + .5) / D,
          de = M => M.greaterThan(y - .5 / D),
          ce = M => M.sub(Re).abs().lessThan(.25 / D),
          Se = Le(p(.5), r(0), this.projectionInverse).z.negate(),
          ue = M => {
            const J = R.load(M).level(U(0)).r,
              Z = Le(p(M).add(.5).div(f), J, this.projectionInverse);
            return S(J.greaterThanEqual(.99999), r(1e9), Z.z.negate())
          },
          We = S(ce(z), Se, ue(j)),
          Fe = (l.mist + .5) / D,
          Ke = S(z.sub(Fe).abs().lessThan(.25 / D), r(0), r(1));
        let ne = r(0);
        for (const [M, J] of [
            [1, 0],
            [-1, 0],
            [0, 1],
            [0, -1]
          ]) {
          const Z = $(M, J),
            G = ye.load(Z).level(U(0)),
            xe = S(de(G.a), G.r, S(ce(G.a), z, G.a)),
            _e = Pe(.5 / D, xe.sub(z)),
            ie = S(ce(G.a), Se, ue(Z)),
            Ye = Pe(s.silhouette, ie.sub(We).div(O(We, 1))).mul(Ke);
          ne = O(ne, O(_e, Ye))
        }
        const je = z.lessThan(.5 / D * 1.5).or(de(z));
        ne = S(je, r(0), ne);
        const Te = Ms(te, f),
          K = x(P.rgb, h.ink, ne.mul(s.lineInk), Te.x, Te.y).toVar(),
          me = r(1).toVar();
        B(de(z), () => {
          me.assign(0);
          let M = r(0);
          for (const [J, Z] of [
              [1, 0],
              [-1, 0],
              [0, 1],
              [0, -1],
              [.7, .7],
              [-.7, .7],
              [.7, -.7],
              [-.7, -.7]
            ]) {
            const G = le(be(E.add(p(J, Z).mul(Y.rim)), p(0), f.sub(1))),
              xe = ye.load(G).level(U(0));
            M = O(M, S(de(xe.a), r(0), r(1)))
          }
          me.assign(M.mul(.5)), K.assign(h.mist)
        });
        const oe = C(T(E.mul(p(.9, .12)), 3.3)).mul(.5).add(C(T(E.mul(.6), 9.1)).mul(.5)),
          Ge = K.mul(r(1).add(oe.mul(s.grain)));
        return we(Ge, me)
      })()
    });
    this.patch = t;
    const e = t.stage.camera;
    this.eye = g(e.position), this.world = g(e.matrixWorld), this.projectionInverse = g(e.projectionMatrixInverse)
  }
  tintOf(t) {
    return this.tint[t]
  }
  tinted(t) {
    this.tint[t].value.set(this.pigments[t]), this.onTinted()
  }
  usePalette(t) {
    this.style.palette = Ae[t] ? t : "shimomeguro", Object.assign(this.pigments, Pt(this.style.palette));
    for (const e of Object.keys(this.pigments)) this.tinted(e)
  }
  seedPalette(t) {
    return Lt(t)
  }
  heightsChanged() {
    this.heights && (this.heights.needsUpdate = !0)
  }
  update() {
    const t = this.patch.view;
    if (!t) return;
    const e = t.sun;
    this.sun.value.copy(e.position).sub(e.target.position).normalize()
  }
  dispose() {
    var t;
    (t = this.heights) == null || t.dispose(), this.heights = null
  }
}
const qs = [{
    id: "print",
    title: "Print",
    hint: "The palette, the plates, the lines, the mist, the far peak"
  }, {
    id: "pigments",
    title: "Pigments",
    hint: "Each plate’s colour (its default the palette’s)"
  }, {
    id: "tour",
    title: "Tour",
    hint: "How it flies, how long at each place, when it goes on"
  }, {
    id: "Camera",
    title: "Camera",
    hint: "How it moves by hand, how far in from the edges it keeps"
  }, {
    id: "land",
    title: "Land",
    hint: "The hour, the settling"
  }],
  xt = {
    paper: "paper (sky)",
    meadow: "hills",
    meadowWarm: "hills, warm",
    meadowShade: "hills, shade",
    stipple: "stipple",
    grass: "grass",
    grassShade: "grass, shade",
    forest: "forest",
    forestShade: "forest, shade",
    tree: "trees in the open",
    field: "fields",
    fieldRow: "fields’ rows",
    path: "roads",
    pathShade: "roads, shade",
    thatch: "buildings",
    thatchShade: "buildings, shade",
    water: "water",
    waterDeep: "water, deep",
    waterLine: "water’s lines",
    rock: "rock",
    rockShade: "rock, shade",
    mistEdge: "mist, far edge",
    mist: "mist",
    skyTop: "sky’s band",
    skyBlue: "sky’s blue",
    peak: "far peak",
    peakFoot: "far peak’s foot",
    snow: "snow",
    ink: "sumi ink"
  },
  Et = Math.PI / 180;

function Ks(n, t) {
  const e = Jt({
    title: "Thirty-six Views",
    store: "codevember-woodblock-panel",
    accent: "#f0a07c",
    first: Zt(),
    tabs: qs,
    gear: "always",
    screenshot: () => n.screenshot(),
    linkParams: () => {
      const s = {
          seed: String(n.seed)
        },
        o = n.camera;
      if (o)
        for (const [i, u] of Mt(o.pose)) s[i] = u;
      return s
    },
    onChange: t
  });
  Cs(e, n);
  const a = n.tour.settings;
  return e.section("tour", "Tour", !0).bind(a, "pace", {
    range: {
      min: .25,
      max: 3,
      step: .05
    },
    doc: "How fast it plays, × its own pace."
  }).bind(a, "stop", {
    label: "seconds a stop",
    range: {
      min: 3,
      max: 30,
      step: .5
    },
    doc: "How long it stays at each place (a town a little more, a homestead less). From the next leg."
  }).bind(a, "stops", {
    label: "stops a round",
    range: {
      min: 2,
      max: 20,
      step: 1
    },
    doc: "The most places a round goes to, the most worth seeing first. From the next round."
  }).bind(a, "height", {
    range: {
      min: .5,
      max: 2.5,
      step: .05
    },
    doc: "How high it flies, × each shot’s own height (it keeps clear of the ground and the trees whatever this is). From the next leg."
  }).bind(a, "climb", {
    range: {
      min: 0,
      max: 1.5,
      step: .05
    },
    doc: "How much higher it climbs on the way between two places far apart (0: as low as the places themselves). From the next leg."
  }).bind(a, "resumeAfter", {
    label: "goes on after",
    range: {
      min: 0,
      max: 60,
      step: 1
    },
    doc: "Seconds left alone, once you’ve taken the camera, before the tour goes on from where you are (0: only with Tour or Space)."
  }).bind(a, "vary", {
    label: "variety",
    range: {
      min: 0,
      max: 1,
      step: .05
    },
    doc: "How much each round’s choice of places is left to chance (0: always the most worth seeing)."
  }).bind(a, "inland", {
    label: "keeps inland",
    range: {
      min: 0,
      max: 1500,
      step: 10
    },
    doc: "How far in from the board’s edges (m) the tour keeps its camera, and the places it goes to. From the next leg."
  }).button("A new round from here", () => n.tour.start()), Qt(e, n.cameraSettings), e.section("Camera", "Kept inland").bind(n.cameraSettings, "inland", {
    label: "from the edges",
    range: {
      min: 0,
      max: 1500,
      step: 10
    },
    doc: "How far in from the board’s edges (m) the eye and the point it looks at keep, by hand."
  }), Hs(e, n), n.onSettle = () => e.refresh(), e.finish(), e
}

function Cs(n, t) {
  const e = t.print,
    a = e.look,
    s = {
      get value() {
        return e.style.palette
      },
      set value(c) {
        e.usePalette(c), n.refresh()
      }
    };
  n.section("print", "Palette", !0).bind(s, "value", {
    label: "palette",
    id: "palette",
    base: () => Lt(t.seed),
    choices: Object.fromEntries(Object.entries(Ae).map(([c, b]) => [b.title, c])),
    doc: "The print’s pigments, after a Hokusai print: Shimomeguro, The Great Wave, Fine Wind, Clear Morning, Kajikazawa (all in Prussian blue), Kirifuri Waterfall (autumn), Bullfinch (an indigo night). Each seed has its own (the first page’s is Shimomeguro); settled anew, the new seed’s comes with it. The swatches in the bar choose too; each pigment can be changed after, in Pigments."
  }), n.section("print", "Plates", !0).uniform(a.shadeBelow, "shade below", {
    min: .1,
    max: 2.5,
    step: .01
  }, {
    doc: "The ground’s light over its colour below which it’s printed in its shade plate (cast shadows, slopes away from the sun). Higher, more shade."
  }).uniform(a.shadeWobble, "shade wobble", {
    min: 0,
    max: 1,
    step: .01
  }, {
    doc: "How far the shade’s edge wavers, as a carved line rather than a smooth one."
  }).uniform(a.faceBelow, "buildings’ shade", {
    min: -.6,
    max: .9,
    step: .01
  }, {
    doc: "For what stands (the buildings): facing the sun less than this (its cosine) is its shade plate."
  }).uniform(a.lush, "grass over yellow", {
    min: 1,
    max: 4,
    step: .05
  }, {
    doc: "How green the land’s own meadow must be (green over red) to print as the grass plate, not the yellow. Lower, more grass."
  }).uniform(a.stipple, "stipple", {
    min: 0,
    max: 2,
    step: .01
  }, {
    doc: "How thick the little tufts are on the hills and the grass (0: none). More in shade and on slopes."
  }).uniform(a.waterFar, "water deepest at", {
    min: 500,
    max: 12e3,
    step: 50
  }, {
    doc: "How far off (m) the water’s at its deepest blue."
  }).uniform(a.kento, "off true", {
    min: 0,
    max: 3,
    step: .05
  }, {
    doc: "How far (px) the colour plates are printed off the key block’s lines, as a woodblock’s registration (kento) slips."
  }).uniform(a.grain, "paper grain", {
    min: 0,
    max: .4,
    step: .01
  }, {
    doc: "The washi’s fibres and tooth through the pigments."
  }), n.section("print", "Key block").uniform(a.lineWidth, "line width", {
    min: .5,
    max: 3,
    step: .05
  }, {
    doc: "How wide the sumi lines are (px): where two plates meet and round every silhouette."
  }).uniform(a.lineInk, "ink", {
    min: 0,
    max: 1,
    step: .01
  }, {
    doc: "How dark the lines are (0: none)."
  }).uniform(a.silhouette, "silhouette", {
    min: .005,
    max: .2,
    step: .001
  }, {
    doc: "How big a jump in depth (× how far off it is) is a silhouette, and lined. Lower, more lines."
  }), n.section("print", "Mist").uniform(a.mistRim, "round the edge", {
    min: 0,
    max: 900,
    step: 5
  }, {
    doc: "How far in from the board’s edge (m) the kasumi lies (pinned to the land, never to the camera)."
  }).uniform(a.mistHigh, "how high", {
    min: 0,
    max: 150,
    step: 1
  }, {
    doc: "How high it stands over the ground (m): what’s taller stands up out of it."
  });
  const o = {
    get value() {
      return Math.round(a.peakBearing.value / Et * 10) / 10
    },
    set value(c) {
      a.peakBearing.value = c * Et
    }
  };
  n.section("print", "Far peak").bind(o, "value", {
    label: "bearing",
    id: "peak.bearing",
    range: {
      min: -180,
      max: 180,
      step: .5
    },
    doc: "Which way the far peak stands (degrees round from the board’s +z). It’s beyond everything, so it stays put as the camera moves, as the moon would."
  }).uniform(a.peakHigh, "height", {
    min: 0,
    max: .3,
    step: .001
  }, {
    doc: "How high it stands (radians of the view; 0: none)."
  }).uniform(a.peakWide, "width", {
    min: .05,
    max: 1,
    step: .005
  }, {
    doc: "Half its width at its foot (radians of the view)."
  }), n.section("print", "Look under it").bind(a.debug, "value", {
    label: "show",
    id: "debug",
    choices: {
      "the print": 0,
      "light over colour": 1,
      "the colour": 2,
      "the scene as lit": 3,
      "the plates": 4
    },
    doc: "What the print’s made from, in place of it: the light over the colour (the shade plates’ guide, ÷ 4), the scene’s own colours, as it’s lit, or the plates by number."
  });
  const i = {};
  for (const c of Object.keys(He)) Object.defineProperty(i, c, {
    enumerable: !0,
    get: () => e.pigments[c],
    set: b => {
      e.pigments[c] = b, e.tinted(c)
    }
  });
  const u = n.section("pigments", "Pigments", !0);
  for (const c of Object.keys(He)) u.bind(i, c, {
    label: xt[c],
    id: `pigment.${c}`,
    base: () => Pt(e.style.palette)[c],
    doc: `The ${xt[c]} plate’s pigment. Its default is the palette’s.`
  })
}

function Hs(n, t) {
  n.section("land", "Light", !0).bind(t, "hour", {
    range: {
      min: 5.5,
      max: 18.5,
      step: .05
    },
    doc: "The hour the sun’s at (it stands still: the print’s light doesn’t move). The shade plates follow it."
  });
  const e = {
      seed: t.seed
    },
    a = n.section("land", "Settling", !0).readout("seed", () => String(t.seed));
  a.folder.addBinding(e, "seed", {
    label: "settle seed",
    step: 1
  }), a.button("Settle with that seed", () => {
    e.seed > 0 && t.resettle(Math.round(e.seed))
  }).button("Settle anew, at random", () => void t.resettle()).readout("places", () => {
    const s = t.counts().places;
    return `${s.town} towns, ${s.village} villages, ${s.hamlet} hamlets, ${s.homestead} homesteads`
  })
}

function Gs(n) {
  return Object.keys(n).length ? btoa(JSON.stringify(n)).replace(/=+$/, "") : ""
}
const Ne = Math.PI / 180;

function As() {
  return {
    pace: 1,
    stop: 8,
    stops: 9,
    height: 1,
    resumeAfter: 12,
    vary: .35,
    inland: 0,
    reveal: !0,
    climb: 1
  }
}
const lt = n => `${n.kind}:${Math.round(n.x)},${Math.round(n.z)}`;
class Bs {
  constructor(t, e, a = {}, s = 1) {
    m(this, "settings");
    m(this, "playing", !1);
    m(this, "waiting", !1);
    m(this, "caption", null);
    m(this, "onCaption", () => {});
    m(this, "onChange", () => {});
    m(this, "planMs", 0);
    m(this, "round", 0);
    m(this, "leg", null);
    m(this, "chosen", []);
    m(this, "shown", new Set);
    m(this, "random");
    this.world = t, this.title = e, this.settings = {
      ...As(),
      ...a
    };
    let o = s >>> 0 || 1;
    this.random = () => (o = Math.imul(o ^ o >>> 15, 739982445) + 2654435769 >>> 0, o ^= o >>> 13, (o >>> 0) / 4294967296)
  }
  get state() {
    const t = this.leg;
    return t ? {
      t: t.t,
      plan: t.plan,
      sights: t.sights,
      shown: [...this.shown]
    } : null
  }
  get progress() {
    return this.chosen.length ? this.shown.size / this.chosen.length : 0
  }
  groundStart() {
    const t = this.world.board;
    if (!t) return null;
    const e = t.size / 2;
    this.newRound();
    const a = at(this.chosen, [e, e])[0];
    return a ? this.groundView(a) : null
  }
  places() {
    const t = this.world.board;
    if (!t) return [];
    const e = t.size / 2;
    return this.newRound(), at(this.chosen, [e, e])
  }
  groundView(t, {
    pitch: e = 5.5 * Ne,
    out: a = 380,
    clear: s
  } = {}) {
    const {
      board: o,
      camera: i
    } = this.world;
    if (!o || !i) return null;
    const u = o.size,
      c = u / 2,
      b = t,
      H = Math.max(i.settings.pitchLeast * Ne, e),
      k = b.reach + a,
      R = k * Math.cos(H),
      h = Math.max(this.settings.inland, i.settings.inland),
      W = N => ({
        x: b.x,
        y: o.height(b.x, b.z),
        z: b.z,
        distance: k,
        yaw: N,
        pitch: H
      });
    let A = null,
      _ = -1 / 0;
    for (let N = 0; N < 24; N++) {
      const F = N / 24 * Math.PI * 2,
        te = b.x + Math.sin(F) * R,
        x = b.z + Math.cos(F) * R;
      if (Math.min(te, x, u - te, u - x) < h || s && !s(W(F))) continue;
      const $e = -Math.sin(F),
        ye = -Math.cos(F);
      let ve = 1 / 0;
      for (const [Be, f] of [
          [b.x, $e],
          [b.z, ye]
        ]) Math.abs(f) < 1e-9 || (ve = Math.min(ve, ((f > 0 ? u : 0) - Be) / f));
      ve > _ && (_ = ve, A = F)
    }
    return A === null && s ? null : W(A ?? Math.atan2(c - b.x, c - b.z))
  }
  wait() {
    this.chosen.length || this.newRound(), this.playing = !1, this.waiting = !0, this.leg = null, this.say(null), this.onChange()
  }
  start() {
    const {
      board: t,
      camera: e
    } = this.world;
    !t || !e || (this.newRound(), this.go(e))
  }
  interrupt() {
    var t;
    this.playing && (this.markShown(), this.playing = !1, this.waiting = !0, this.leg = null, this.say(null), (t = this.world.camera) == null || t.catch(), this.onChange())
  }
  resume() {
    const t = this.world.camera;
    this.playing || !t || !this.world.board || (this.chosen.length || this.newRound(), this.go(t))
  }
  stop() {
    this.playing && this.markShown(), this.playing = !1, this.waiting = !1, this.leg = null, this.say(null), this.onChange()
  }
  update(t) {
    const e = this.world.camera,
      a = this.world.board;
    if (!e || !a) return;
    if (this.waiting) {
      const i = this.settings.resumeAfter;
      i > 0 && !e.holding && e.idle > i && this.resume();
      return
    }
    const s = this.leg;
    if (!this.playing || !s) return;
    if (e.board !== a) {
      this.chosen = [], this.start();
      return
    }
    if (s.t += Math.min(t, .1) * this.settings.pace, s.t >= s.plan.length) {
      for (const i of s.sights) this.shown.add(lt(i));
      this.newRound(), this.go(e);
      return
    }
    e.snap(this.pose(s, e, s.t)), this.markShown();
    const o = Xt(s.plan, s.t);
    o !== this.caption && this.say(o)
  }
  newRound() {
    const t = this.world.board;
    if (!t) return;
    const e = bt(t),
      a = this.settings.vary,
      s = Ut(e, es(this.world)).map(u => ({
        ...u,
        weight: u.weight * (1 - a / 2 + a * this.random())
      })),
      o = this.settings.inland,
      i = s.filter(u => o <= 0 || Math.min(u.x, u.z, t.size - u.x, t.size - u.z) > o + Math.min(u.reach, 300) * .5);
    this.chosen = ts(i, Math.round(this.settings.stops)), this.shown.clear(), this.round++
  }
  go(t) {
    const e = this.world.board;
    if (!e) return;
    const a = performance.now(),
      s = bt(e),
      o = t.camera.position,
      i = t.pose,
      u = ss([o.x, o.y, o.z], [i.x, i.y + t.lift, i.z]),
      c = h => Math.min(e.size, Math.max(0, h));
    let b = this.chosen.filter(h => !this.shown.has(lt(h)));
    b.length || (this.newRound(), b = this.chosen);
    const H = at(b, [c(o.x), c(o.z)]),
      k = this.settings,
      R = as(s, H, u, k.reveal ? os.startPose(e) : null, ns(this.world, this.title), {
        ...kt,
        stop: k.stop,
        height: k.height,
        inland: k.inland,
        climb: k.climb,
        clearance: Math.max(kt.clearance, t.settings.clearance + 6)
      });
    this.planMs = performance.now() - a, this.leg = {
      plan: R,
      sights: H,
      t: 0
    }, this.playing = !0, this.waiting = !1, this.onChange()
  }
  markShown() {
    const t = this.leg;
    t && t.sights.forEach((e, a) => {
      const s = t.plan.shots[a];
      s && t.t >= (s.from + s.to) / 2 && this.shown.add(lt(e))
    })
  }
  say(t) {
    this.caption = t, this.onCaption(t)
  }
  pose(t, e, a) {
    return is(rs(t.plan, a), e.board.size, e.settings.pitchLeast * Ne, e.settings.pitchMost * Ne, this.settings.inland)
  }
}
const It = 650,
  Rs = 950,
  Ws = 700,
  Fs = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Equal", "Minus", "NumpadAdd", "NumpadSubtract"]);
class _s extends hs {
  constructor(e, a, s, o = null) {
    super(e, a);
    m(this, "controls");
    m(this, "tour");
    m(this, "print");
    m(this, "seed");
    m(this, "settled", !1);
    m(this, "settling", null);
    m(this, "heightsDirty", !1);
    m(this, "linked");
    m(this, "kept", {
      query: "",
      at: 0
    });
    m(this, "slug", "woodblock");
    m(this, "shotName", "thirty-six-views");
    m(this, "onSettle", () => {});
    m(this, "changes", () => "");
    this.seed = s, this.linked = o, e.renderer.toneMapping = Ss, this.hour = 10.2, this.hourRate = 0, this.clouds.settings.on = !1, this.air.settings.on = !1, this.sky.setFog(!1);
    const i = this.cameraSettings;
    i.idleSpin = 0, i.inland = It, i.farthest = 2600, i.pitchLeast = 3, this.controls = new ls({
      canvas: e.canvas,
      camera: () => this.camera,
      looking: () => !0,
      pixelRatio: () => e.renderer.getPixelRatio()
    }), this.controls.gizmo.group.visible = !1, this.tour = new Bs(this, "A Patch of Earth", {
      inland: It,
      reveal: !1,
      climb: .45,
      height: .8
    }, s), this.tour.onCaption = u => a.onCaption(u), this.tour.onChange = () => a.onChange(), this.print = this.makePrint(), this.print.usePalette(this.print.seedPalette(s)), this.clouds.picture = this.print.picture, this.listen()
  }
  makePrint() {
    return new Ps(this)
  }
  steer(e) {
    this.tour.update(e), this.tour.playing || this.controls.update(e)
  }
  drawn() {
    this.controls.gizmo.group.visible = !1, this.keepAddress(), this.heightsDirty && (this.heightsDirty = !1, this.heightsChanged()), this.print.update()
  }
  heightsChanged() {
    this.print.heightsChanged()
  }
  boardShown() {
    const e = this.roads;
    if (e) {
      const s = e.onGrade;
      e.onGrade = o => {
        s == null || s(o), this.heightsDirty = !0
      }
    }
    this.clouds.compose();
    const a = this.board;
    if (a && this.camera) {
      const s = a.size / 2;
      this.camera.snap(this.linked ?? {
        x: s,
        y: a.height(s, s),
        z: s,
        distance: 900,
        yaw: .6,
        pitch: 6 * (Math.PI / 180)
      })
    }
    this.settled = !1, this.settling = this.settleNow()
  }
  async settleNow() {
    const e = this.settings.buildSpeed;
    this.settings.buildSpeed = 400;
    try {
      await xs(this, this.seed, void 0, s => this.busy(s === "Settled" ? null : s), Rs)
    } catch (s) {
      this.events.onError(s instanceof Error ? s.message : String(s))
    }
    await new Promise(s => setTimeout(s, 600)), this.settings.buildSpeed = e, this.settled = !0, this.busy(null);
    const a = this.linked;
    this.linked = null, this.begin(a), this.events.onChange()
  }
  busy(e) {
    this.events.onBusy(e)
  }
  begin(e) {
    var a, s;
    if (e)(a = this.camera) == null || a.snap(e), this.tour.wait();
    else {
      const o = this.tour.groundStart();
      o && ((s = this.camera) == null || s.snap(o)), this.tour.start()
    }
  }
  screenshot() {
    const e = this.stage.onFrame(() => {
      e(), queueMicrotask(() => {
        const a = document.createElement("a");
        a.download = `${this.shotName}-${this.seed}.png`, a.href = this.stage.canvas.toDataURL("image/png"), a.click()
      })
    })
  }
  async resettle(e = Math.floor(Math.random() * 1e6)) {
    this.settling && await this.settling, this.tour.stop(), this.seed = e, this.print.usePalette(this.print.seedPalette(e)), this.onSettle(), this.clear(), this.settled = !1, this.settling = this.settleNow(), this.events.onChange()
  }
  keepAddress() {
    if (!this.camera || !this.settled) return;
    const a = performance.now();
    if (a - this.kept.at < Ws) return;
    const s = this.address(),
      o = this.changes();
    o && s.push(["s", o]);
    const i = s.map(([u, c]) => `${u}=${c}`).join("&");
    i !== this.kept.query && Ts(this.slug, i) && (this.kept = {
      query: i,
      at: a
    })
  }
  address() {
    const e = this.camera;
    return [
      ["seed", String(this.seed)], ...e ? Mt(e.pose) : []
    ]
  }
  listen() {
    const e = this.stage.canvas,
      a = () => {
        this.tour.playing && this.tour.interrupt()
      },
      s = k => {
        a();
        try {
          e.setPointerCapture(k.pointerId)
        } catch {}
        this.controls.press(k)
      },
      o = k => {
        this.controls.move(k)
      },
      i = k => {
        this.controls.release(k)
      },
      u = () => this.controls.leave(),
      c = k => k.preventDefault(),
      b = () => a(),
      H = k => {
        Fs.has(k.code) && a()
      };
    e.addEventListener("pointerdown", s), e.addEventListener("pointermove", o), e.addEventListener("pointerup", i), e.addEventListener("pointercancel", i), e.addEventListener("pointerleave", u), e.addEventListener("contextmenu", c), e.addEventListener("wheel", b, {
      capture: !0,
      passive: !0
    }), window.addEventListener("keydown", H, !0), this.stops.push(() => {
      e.removeEventListener("pointerdown", s), e.removeEventListener("pointermove", o), e.removeEventListener("pointerup", i), e.removeEventListener("pointercancel", i), e.removeEventListener("pointerleave", u), e.removeEventListener("contextmenu", c), e.removeEventListener("wheel", b, !0), window.removeEventListener("keydown", H, !0)
    })
  }
  dispose() {
    this.tour.stop(), this.controls.dispose(), this.print.dispose(), super.dispose()
  }
}
export {
  l as P, Ve as S, _s as W, Tt as a, Ae as b, Hs as c, Cs as d, Gs as e, Pt as f, zs as i, Ms as k, Is as l, Es as p, Lt as s, Ks as w
};