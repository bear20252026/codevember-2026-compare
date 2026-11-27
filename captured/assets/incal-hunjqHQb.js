var Ba = Object.defineProperty;
var Aa = (s, e, t) => e in s ? Ba(s, e, {
  enumerable: !0,
  configurable: !0,
  writable: !0,
  value: t
}) : s[e] = t;
var F = (s, e, t) => Aa(s, typeof e != "symbol" ? e + "" : e, t);
import {
  i as l,
  y as H,
  x as K,
  l as Qe,
  ak as j,
  bo as Oa,
  bp as Ra,
  a7 as ue,
  a3 as Wa,
  g as ge,
  aE as Jt,
  a5 as de,
  p as Cs,
  o as Y,
  as as Xe,
  bq as ne,
  v as A,
  m as ee,
  I as ke,
  z as ie,
  q as Je,
  A as Le,
  n as S,
  Y as Js,
  u as V,
  C as ea,
  a6 as zs,
  aq as Za,
  F as ps,
  bs as _a,
  bu as Fa,
  bv as Ga,
  bw as Ua,
  aF as Zt,
  E as Da,
  aI as Ka,
  bx as Ya,
  U as kt,
  bz as Ze,
  ab as ys,
  bA as fs,
  bB as Rs,
  av as Xa,
  aw as Qa,
  P as Ja,
  bD as eo,
  aG as sa,
  bC as so,
  j as h,
  aR as to,
  bf as ao,
  bg as oo,
  b9 as _t,
  aU as Hs
} from "./codevember-DZnWM2p0.js";
import {
  K as no,
  P as io,
  t as co,
  b as ft,
  o as lo,
  a as ro,
  d as ho,
  e as uo,
  c as mo,
  h as fo,
  r as pt,
  w as po,
  i as go
} from "./sites-D4o6zQ1Z.js";
import {
  d as bo
} from "./panel-CekO1Wok.js";
import {
  p as xo,
  i as wo,
  l as Ft,
  k as ko,
  c as yo
} from "./scene-BFmPzd3Y.js";
const he = s => ue(Wa(ge(s, j(127.1, 311.7))).mul(43758.5453)),
  Es = s => K(Qe(j(Oa(s), Ra(s))), 1e-6);

function is(s, e, t, a, o = 0) {
  const n = K(Jt(e.mul(t).div(a)).add(o), 0),
    d = de(n),
    c = Cs(l(2), d).mul(a),
    m = s.div(c),
    I = de(m.add(.5)),
    R = Y(m.sub(I)).mul(c).div(e),
    X = ue(I.mul(.5)).mul(2),
    _ = l(1).sub(X.mul(H(.1, .9, ue(n))));
  return {
    near: R,
    idx: I,
    keep: _,
    gap: c
  }
}

function cs(s, e, t, a, o = 3, n = 0) {
  const d = Xe(ne(A(e.div(s.gap.mul(o)), s.idx.mul(1.37).add(n))).mul(.9).add(.5), 0, 1),
    c = l(1).sub(l(t).mul(s.keep)),
    m = H(c, c.add(.14), d),
    I = l(a).mul(.5).mul(m);
  return l(1).sub(H(I.sub(.35), I.add(.65), s.near)).mul(H(0, .25, m))
}
const es = (s, e) => {
    const t = l(e).mul(.5);
    return l(1).sub(H(t.sub(.35), t.add(.65), s))
  },
  Gt = Math.PI * 2;

function $o(s) {
  const {
    ray: e,
    bearing: t,
    rising: a,
    flat: o,
    pxR: n,
    P: d,
    L: c,
    Q: m,
    PLATE: I
  } = s, R = G => ge(G, A(.2126, .7152, .0722)), X = (G, M, z) => ne(A(o.x.mul(G), a.mul(G * M).add(z), o.y.mul(G))), _ = l(I.sky).toVar(), se = ee(ee(d.horizon, d.sky, H(-.005, .045, a)), d.skyTop, H(.05, .17, a)).toVar(), u = l(0).toVar(), O = l(0).toVar(), v = H(.07, .02, R(d.skyTop));
  return ke(s.on, () => {
    {
      const M = n.mul(5.5),
        z = de(a.div(M)),
        y = Y(ue(a.div(M)).sub(.5)).mul(5.5),
        C = ne(A(o.x.mul(34), z.mul(.83), o.y.mul(34))),
        N = ee(l(-.12), l(.55), H(0, .085, a)),
        k = H(N, N.add(.12), C),
        b = es(y, k.mul(1.1)).mul(H(0, .2, k)).mul(ie(.002, a)),
        p = n.mul(7),
        E = j(t, a).div(p),
        Q = de(E),
        U = ue(E),
        ce = j(he(Q.add(3.3)), he(Q.add(9.1))).mul(.6).add(.2),
        P = H(.05, .19, a).mul(.5).mul(l(1).sub(v)),
        B = ie(he(Q), P).mul(H(.2, .11, Qe(U.sub(ce))));
      O.assign(K(b.mul(.75), B.mul(.7)).mul(c.air))
    }
    ke(v.greaterThan(.01), () => {
      const M = j(t, a).mul(170),
        z = de(M),
        y = ue(M).sub(.5),
        C = he(z),
        N = ie(.982, C).mul(H(.16, .06, Qe(y))),
        k = j(t, a).mul(46),
        b = de(k),
        p = ue(k).sub(.5),
        E = ie(.9, he(b.add(7.7))),
        Q = H(.035, 0, Y(p.x).mul(Y(p.y)).mul(18)).mul(H(.42, .05, Qe(p))).mul(E),
        U = K(N, Q).mul(H(.01, .06, a)).mul(v);
      se.assign(ee(se, d.moon, U)), O.assign(O.mul(l(1).sub(U)))
    });
    {
      const M = j(t.mul(64), a.mul(64).sub(1.3)),
        z = de(M),
        y = ue(M).sub(.5),
        C = H(.1, .5, X(3.1, 4, 5.7)),
        N = ie(l(.99).sub(C.mul(.13)), he(z.add(5.1))).mul(ie(.02, a)).mul(c.birds),
        k = y.sub(j(he(z.add(1.7)), he(z.add(2.9))).sub(.5).mul(.5)),
        b = Y(k.x),
        p = Y(k.y.add(b.mul(.55)).sub(b.mul(b).mul(1.6)).add(.02)),
        E = H(.035, .012, p).mul(ie(b, .16)).mul(N);
      u.assign(K(u, E.mul(.9)))
    }
    const G = (M, z, y, C) => {
      const N = A(M.sin().mul(z.cos()), z.sin(), M.cos().mul(z.cos())),
        k = Le(Js(A(0, 1, 0), N)),
        b = Js(N, k),
        p = ge(e, k).div(y),
        E = ge(e, b).div(y),
        Q = ge(e, N).greaterThan(0),
        U = p.mul(p).add(E.mul(E)),
        ce = U.lessThan(1).and(Q),
        P = l(1).sub(Je(U, 1)).sqrt(),
        B = ge(A(p, E, P), Le(A(-.55, .35, .6))),
        re = n.div(y),
        i = Math.cos(.32),
        r = Math.sin(.32),
        $ = p.mul(i).add(E.mul(r)),
        q = E.mul(i).sub(p.mul(r));
      if (ke(ce, () => {
          _.assign(I.moon);
          const T = H(.02, -.06, B);
          let W;
          if (C) {
            const te = q.sub(P.mul(.27)).div(.96),
              ae = te.mul(4.2).add(ne(A($.mul(1.3), te.mul(2), 3.7)).mul(.25)),
              xe = H(-.05, .05, ne(A(de(ae).mul(1.71), .3, 7.1))),
              me = es(Y(ue(ae).sub(.5)).sub(.5).abs().div(4.2).div(re), 1);
            W = ee(ee(d.moon, d.moonShade, xe.mul(.4)), d.moonShade, T), u.assign(K(u, me.mul(.3).mul(l(1).sub(T))))
          } else {
            const te = H(.35, .45, ne(A(p.mul(3.1), E.mul(3.1), y.mul(97))));
            W = ee(ee(d.moon, d.moonShade, te.mul(.45)), d.moonShade, T)
          }
          se.assign(W);
          const Z = p.mul(.8).add(E.mul(.6)).div(re.mul(4.5)),
            J = es(Y(ue(Z).sub(.5)).mul(4.5), 1).mul(H(.2, -.12, B));
          u.assign(K(u, J.mul(.55))), O.assign(0)
        }), C) {
        const T = j($, q.mul(3.6)).length(),
          W = T.greaterThan(1.32).and(T.lessThan(2.2)).and(Q).and(ce.not().or(q.lessThan(0)));
        ke(W, () => {
          const Z = Y(T.sub(1.58)),
            J = Y(T.sub(1.9)),
            te = Je(Z, J.add(.025)).lessThan(.035);
          ke(te.not(), () => {
            _.assign(I.ring);
            const ae = $.mul(-.75).add(q.mul(.2)).greaterThan(.2).and(Y(q.mul(3.6).add($.mul(.5))).lessThan(.95)).and(q.greaterThan(0));
            se.assign(ee(ee(d.moon, d.moonShade, H(1.4, 2.2, T).mul(.75)), d.moonShade, S(ae, l(.85), l(0)))), O.assign(0)
          })
        })
      }
    };
    G(m.moonBearing, m.moonHigh, c.moonSize, !0), G(m.moonBearing.add(c.moonSize.mul(4.2)), m.moonHigh.add(c.moonSize.mul(1.6)), c.moonSize.mul(c.moonSmall), !1);
    {
      const M = c.cloudTall.mul(.3),
        z = de(l(Gt).div(M.mul(.95)).add(.5)),
        y = l(Gt).div(z),
        C = t.add(Math.PI).div(y),
        N = de(C),
        k = c.cloudBase,
        b = s.sunBear.sub(t).sin().sign(),
        p = a.sub(k),
        E = l(9).toVar(),
        Q = l(9).toVar(),
        U = l(0).toVar(),
        ce = [];
      for (let B = -2; B <= 2; B++) {
        const re = N.add(B).mod(z),
          i = re.add(.5).mul(y).sub(Math.PI),
          r = ne(A(i.sin().mul(2.6), 3.1, i.cos().mul(2.6))).add(ne(A(i.sin().mul(7.3), 8.4, i.cos().mul(7.3))).mul(.45)).add(c.clouds.sub(.5).mul(1.3)),
          $ = H(.02, .4, r).toVar(),
          q = he(j(re, 1.3)),
          T = he(j(re, 4.7)),
          W = he(j(re, 8.2)),
          Z = M.mul(q.mul(.5).add(.6)).mul($.mul(.55).add(.45)),
          J = l(B).add(.5).add(T.sub(.5).mul(.5)).sub(ue(C));
        [
          [Z, J.mul(y), Z.mul(.42), l(0)],
          [Z.mul(.8), J.mul(y).add(W.sub(.5).mul(Z).mul(.9)), Z.mul(1.2), l(.34)],
          [Z.mul(.62), J.mul(y).add(q.sub(.5).mul(Z).mul(.9)), Z.mul(2), l(.66)]
        ].forEach(([ae, xe, me, ve], Se) => {
          const we = H(ve, ve.add(.12), $),
            je = K(ae.mul(we), 1e-5),
            Ee = xe.negate(),
            ye = p.sub(me),
            qe = Qe(j(Ee, ye)).div(je).toVar();
          ce.push({
            d: qe,
            r: je,
            dx: Ee,
            dy: ye,
            id: re.add(Se * 31.7)
          }), E.assign(Je(E, qe));
          const Ss = Qe(j(Ee.add(b.mul(je).mul(.3)), ye.add(je.mul(1.15)))).div(je);
          Q.assign(Je(Q, Ss))
        })
      }
      const P = E.lessThan(1).and(p.greaterThan(0));
      for (const B of ce) {
        const re = es(Y(B.d.sub(1)).mul(B.r).div(n), 1.1),
          i = j(B.dx, B.dy).div(K(B.d.mul(B.r), 1e-6)),
          r = H(.25, .5, ge(i, Le(j(he(j(B.id, 5.5)).sub(.5).mul(1.6), .8))));
        U.assign(K(U, re.mul(r).mul(ie(E, B.d.sub(.06)))))
      }
      ke(P, () => {
        _.assign(I.cloud);
        const B = Q.lessThan(1);
        se.assign(S(B, d.cloudShade, d.cloud)), u.assign(U.mul(.8)), O.assign(0)
      })
    }
  }), {
    colour: se,
    plate: _,
    ink: u,
    tint: O
  }
}
const So = [
  [0, 1, 1],
  [1.95, .55, .74],
  [-1.7, .72, .56],
  [3.3, .24, .92],
  [-3.25, .42, .36]
];

function vo(s) {
  const {
    bearing: e,
    rising: t,
    pxR: a
  } = s, o = e.sub(s.mesaBearing), n = o.sin().atan(o.cos()), d = s.sunBear.sub(e).sin(), c = S(d.greaterThan(0), l(1), l(-1));
  let m = l(-1),
    I = l(0),
    R = l(9),
    X = l(1),
    _ = l(1),
    se = l(0);
  for (const [He, Ne, _e] of So) {
    const Pe = n.sub(s.mesaWide.mul(He)),
      ts = s.mesaWide.mul(Ne),
      as = s.mesaHigh.mul(_e),
      ls = Y(Pe).div(ts).add(ne(A(Pe.mul(230), 1.3, He * 7.1)).mul(.035)),
      Fe = de(ne(A(Pe.div(ts).mul(2.3), 4.2, He * 3.3)).mul(2.6).add(.5)).mul(.04),
      qs = as.mul(l(1).add(Fe)),
      _s = as.mul(.46).mul(Cs(Xe(l(1).sub(ls.sub(1).div(.95)), 0, 1), 1.5)),
      Vs = S(ls.lessThan(.7), qs, S(ls.lessThan(.86), as.mul(.8), S(ls.lessThan(1), as.mul(.52), _s))),
      Ms = Vs.greaterThan(m);
    I = S(Ms, Pe, I), R = S(Ms, ls, R), X = S(Ms, ts, X), _ = S(Ms, as, _), se = S(Ms, l(He * 5.3 + 1), se), m = K(m, Vs)
  }
  const u = t.lessThan(m).and(t.greaterThanEqual(0)),
    O = t.div(K(_, 1e-5)),
    v = l(.2).add(ne(A(I.div(X).mul(4.5), 2.2, se)).mul(.07)),
    G = R.lessThan(1).and(O.greaterThan(v)),
    M = G.and(R.lessThan(.7)).and(O.greaterThan(.87)),
    z = I.mul(c).greaterThan(X.mul(-.22)),
    y = l(8.5).div(X),
    C = I.mul(y).add(ne(A(I.mul(y).mul(.6), 9.1, se)).mul(.55)).add(O.mul(.25)),
    N = de(C),
    k = ue(C),
    b = he(j(N, se)).mul(.22).add(.2),
    E = S(c.greaterThan(0), k, l(1).sub(k)).lessThan(b).and(G).and(M.not()),
    Q = z.and(E.not()),
    U = es(Je(k, l(1).sub(k)).div(y).div(a), 1).mul(ie(-.15, ne(A(N.mul(5.3), O.mul(5.5), se.add(2))))).mul(S(G.and(M.not()), l(1), l(0))),
    ce = O.mul(9).add(ne(A(I.div(X).mul(3.1), .4, se)).mul(.3)),
    P = es(Y(ue(ce.add(.5)).sub(.5)).div(9).mul(_).div(a), 1).mul(ie(.02, ne(A(I.mul(y).mul(.9), de(ce.add(.5)).mul(3.1), se)))).mul(S(G, l(1), l(0))),
    B = es(Y(O.sub(.87)).mul(_).div(a), 1.6).mul(S(G.and(R.lessThan(.7)), l(1), l(0))),
    re = a.mul(6),
    i = j(e, t).div(re),
    r = de(i),
    $ = j(he(r.add(3.3)), he(r.add(9.1))).mul(.6).add(.2),
    q = ie(he(r), l(.42).sub(O.mul(.9)).max(.06)).mul(H(.2, .11, ue(i).sub($).length())).mul(S(G, l(0), l(1))),
    T = e.sub(s.spireBearing),
    W = T.sin().atan(T.cos()),
    Z = K(s.spireHigh, 1e-4),
    J = t.div(Z),
    te = K(H(.02, 0, Y(J.sub(.56))), H(.015, 0, Y(J.sub(.74)))),
    ae = l(.0042).mul(Cs(Xe(l(1).sub(J), 0, 1), .85)).add(l(.007).mul(Cs(Xe(l(1).sub(J.mul(9)), 0, 1), 2))).add(te.mul(.0016)),
    xe = Y(W).lessThan(ae).and(t.lessThan(s.spireHigh)).and(t.greaterThanEqual(0)).and(s.spireHigh.greaterThan(.001)),
    me = W.mul(c).greaterThan(ae.mul(-.15)),
    ve = es(Y(ue(J.mul(14).add(.5)).sub(.5)).div(14).mul(Z).div(a), 1).mul(ie(J, .5)),
    Se = e.sin(),
    we = e.cos(),
    je = ne(A(Se.mul(5.5), .7, we.mul(5.5))),
    Ee = ne(A(Se.mul(23), 3.9, we.mul(23))),
    ye = s.rangeHigh.mul(l(.4).add(K(je, 0).mul(1.1)).add(Y(Ee).mul(.32)).add(de(Ee.mul(3)).mul(.05))),
    qe = t.lessThan(ye).and(t.greaterThanEqual(0)),
    Ss = ne(A(Se.mul(23).add(c.mul(.35)), 3.9, we.mul(23))).abs().greaterThan(Y(Ee).sub(.02)),
    vs = es(Y(ue(t.div(a.mul(5)).add(.5)).sub(.5)).mul(5), 1).mul(ie(.18, ne(A(Se.mul(60), de(t.div(a.mul(5))).mul(1.7), we.mul(60))))).mul(ie(t, ye.mul(.8))),
    gs = u.or(xe),
    ss = S(xe.and(u.not()), me, Q),
    Ns = S(u, l(1), l(0)),
    le = S(xe.and(u.not()), l(1), l(0)),
    Te = K(K(U.mul(.7), B.mul(.9)).mul(Ns), ve.mul(.5).mul(le)),
    We = K(K(P.mul(.75), q.mul(.8)).mul(Ns), S(gs, l(0), vs.mul(.5)));
  return {
    mesa: gs,
    lit: ss,
    faceLit: S(xe.and(u.not()), me, z),
    range: qe,
    rangeLit: Ss,
    ink: Te,
    tone: We
  }
}
const Zs = {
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
  js = {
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
  Ut = Object.keys(js);

function ta(s) {
  const e = Ut.length;
  return Ut[((Math.round(s) - 36) % e + e) % e]
}
const et = s => ({
    ...Zs,
    ...(js[s] ?? js["waste-sands"]).pigments
  }),
  aa = 32,
  fe = {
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
  $s = 160,
  oa = -10,
  na = s => ie(0, s).mul(2).sub(1),
  Mo = kt(() => {
    const s = Ja,
      e = Le(Js(s.dFdx(), s.dFdy())),
      t = S(ge(e, s).greaterThan(0), e.negate(), e),
      a = eo.mul(ps(t, 0)).xyz,
      o = a.div(Y(a.x).add(Y(a.y)).add(Y(a.z))),
      n = S(o.y.lessThan(0), j(1).sub(Y(o.zx)).mul(na(o.xz)), o.xz),
      d = Je(de(n.mul(.5).add(.5).mul($s)), j($s - 1)),
      c = d.x.add(d.y.mul($s)),
      m = de(c.div(1024)),
      I = c.sub(m.mul(1024));
    return sa(m.add(oa)).mul(I.div(1024).add(1))
  }),
  zo = s => {
    const e = de(Jt(K(s, 1e-6)).add(5e-4)),
      t = s.div(sa(e)).sub(1).mul(1024),
      a = so(t),
      o = e.sub(oa).mul(1024).add(a),
      n = de(o.add(.5).div($s)),
      d = j(o.sub(n.mul($s)), n).add(.5).div($s).mul(2).sub(1),
      c = l(1).sub(Y(d.x)).sub(Y(d.y)),
      m = S(c.lessThan(0), j(1).sub(Y(d.yx)).mul(na(d)), d),
      I = s.greaterThan(0).and(Y(t.sub(a)).lessThan(.02)).and(o.lessThan($s * $s - .5));
    return {
      n: Le(A(m.x, c, m.y)),
      whole: I
    }
  },
  f = {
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
  Re = 40;

function jo() {
  return {
    shadeBelow: V(.7),
    deepBelow: V(.5),
    shadeWobble: V(.12),
    faceBelow: V(.15),
    lush: V(2.25),
    stipple: V(1),
    pebbles: V(1),
    hatch: V(1),
    hatchGap: V(4.2),
    hatchInk: V(.6),
    lineWidth: V(1.15),
    outline: V(1.9),
    lineInk: V(.95),
    silhouette: V(.035),
    hazeFrom: V(900),
    hazeTo: V(6e3),
    haze: V(.45),
    mistRim: V(260),
    mistHigh: V(28),
    waterFar: V(5e3),
    glintGap: V(12),
    glints: V(.3),
    glintLong: V(.35),
    clouds: V(.52),
    cloudBase: V(.012),
    cloudTall: V(.07),
    moonSize: V(.027),
    moonSmall: V(.32),
    mesaScale: V(1),
    mesaWide: V(.05),
    spireHigh: V(.16),
    birds: V(1),
    air: V(1),
    rangeHigh: V(.013),
    form: V(1),
    formGap: V(2.3),
    leaves: V(1),
    kento: V(.4),
    grain: V(.045),
    debug: V(0)
  }
}
class sn {
  constructor(e) {
    F(this, "look", jo());
    F(this, "pull", xo(Re));
    F(this, "style", {
      palette: "waste-sands"
    });
    F(this, "pigments", {
      ...Zs
    });
    F(this, "tint", Object.fromEntries(Object.entries(Zs).map(([e, t]) => [e, V(new ea(t))])));
    F(this, "heights", null);
    F(this, "eye");
    F(this, "world");
    F(this, "projectionInverse");
    F(this, "sun", V(new zs(.5, .7, .3)));
    F(this, "placed", {
      moonBearing: V(.2),
      moonHigh: V(.06),
      mesaBearing: V(-.25),
      mesaHigh: V(.05),
      spireBearing: V(-.12),
      grain: V(new Za(0, 1))
    });
    F(this, "tanHalf", V(.27));
    F(this, "sheet", {
      kind: V(0),
      to: V(1e9),
      rim: V(3)
    });
    F(this, "onTinted", () => {});
    F(this, "holding", null);
    F(this, "picture", e => {
      var k;
      const t = this.patch.view,
        a = this.patch.board;
      if (!t || !a) return ps(this.tint.paper, 1);
      const o = this.look,
        n = {
          ...this.placed,
          mesaHigh: this.placed.mesaHigh.mul(o.mesaScale)
        },
        d = t.maps(),
        c = a.size;
      (k = this.heights) == null || k.dispose();
      const m = t.heightSide,
        I = new _a(t.heights, m, m, Fa, Ga);
      I.minFilter = I.magFilter = Ua, I.needsUpdate = !0, this.heights = I;
      const R = Zt(I);
      e.setMRT(Da({
        output: Ka,
        albedo: ps(Ya.rgb, Mo())
      }));
      const X = e.getTextureNode("output"),
        _ = e.getTextureNode("albedo"),
        se = e.getTextureNode("depth"),
        u = this.tint,
        O = b => {
          const p = m - 1,
            E = Xe(b.div(c), 0, 1).mul(p),
            Q = Je(de(E), j(p - 1)),
            U = E.sub(Q),
            ce = (P, B) => R.load(fs(Q.add(j(P, B)))).level(Ze(0)).r;
          return ee(ee(ce(0, 0), ce(1, 0), U.x), ee(ce(0, 1), ce(1, 1), U.x), U.y)
        },
        v = (b, p) => Zt(b, p).level(l(0)),
        G = b => b.div(d.cellM).add(j(d.corner[0] + .5, d.corner[1] + .5)).div(d.size),
        M = b => ge(b, A(.2126, .7152, .0722)),
        z = b => {
          const p = ne(A(b.x.mul(.0011), .37, b.y.mul(.0011))).add(ne(A(b.x.mul(.004), 4.1, b.y.mul(.004))).mul(.3)).mul(.6),
            E = Je(Je(b.x, b.y), Je(l(c).sub(b.x), l(c).sub(b.y)));
          return o.mistRim.mul(p.mul(.6).add(1)).sub(E).div(o.mistRim)
        },
        y = kt(() => {
          const b = se.size(Ze(0)),
            p = ys().mul(j(b)),
            E = fs(p),
            Q = se.load(E).level(Ze(0)).r,
            U = Q.greaterThanEqual(.99999),
            ce = Rs(ys(), Q, this.projectionInverse),
            P = this.world.mul(ps(ce, 1)).xyz,
            B = Qe(ce),
            re = Le(P.sub(this.eye)),
            i = P.xz,
            r = i.x.greaterThan(0).and(i.y.greaterThan(0)).and(i.x.lessThan(c)).and(i.y.lessThan(c)),
            $ = O(i).toVar(),
            q = P.y.sub($),
            T = B.mul(this.tanHalf).mul(2).div(b.y),
            W = this.tanHalf.mul(2).div(b.y),
            Z = G(i),
            J = v(d.keep, Z).r,
            te = v(d.cover, Z).a,
            ae = v(d.use, i.div(c)).xy,
            xe = i.div(c).mul(d.riseSize - 1).add(.5).div(d.riseSize),
            me = v(d.rise, xe).r.sub(d.table),
            ve = j(o.kento, o.kento.mul(-.6)).div(j(b)),
            Se = X.sample(ys().add(ve)).rgb,
            we = _.sample(ys().add(ve)).rgb,
            je = _.sample(ys()).rgb,
            Ee = M(Se).div(K(M(we), .015)),
            ye = ne(A(i.x.mul(.02), P.y.mul(.02), i.y.mul(.02))),
            qe = Ee.add(ye.mul(o.shadeWobble)),
            Ss = qe.lessThan(o.shadeBelow),
            vs = Xe(o.shadeBelow.sub(qe).div(K(o.shadeBelow.mul(o.deepBelow), .01)), 0, 1),
            gs = H(o.shadeBelow.mul(1.7), o.shadeBelow, qe),
            ss = (w, L) => {
              const D = _.sample(ys().add(ve).add(j(w, L).div(j(b)))).rgb;
              return D.g.div(K(D.r, .01))
            },
            Ns = we.g.div(K(we.r, .01)).add(ss(7, 0)).add(ss(-7, 0)).add(ss(0, 5)).add(ss(0, -5)).div(5),
            le = w => {
              const L = se.load(w).level(Ze(0)).r,
                D = Rs(j(w).add(.5).div(j(b)), L, this.projectionInverse);
              return this.world.mul(ps(D, 1)).xyz
            },
            Te = le(E.add(fs(1, 0))).sub(P),
            We = le(E.add(fs(0, 1))).sub(P),
            He = Le(Js(Te, We)),
            Ne = S(ge(He, this.eye.sub(P)).lessThan(0), He.negate(), He),
            _e = (w, L) => _.load(E.add(fs(w, L))).level(Ze(0)).a,
            Pe = _e(0, 0),
            {
              n: ts,
              whole: as
            } = zo(Pe),
            ls = Pe.equal(_e(1, 0)).or(Pe.equal(_e(-1, 0))).and(Pe.equal(_e(0, 1)).or(Pe.equal(_e(0, -1)))),
            Fe = S(as.and(ls).and(ge(ts, Ne).greaterThan(.9)), ts, Ne),
            qs = ge(Fe, this.sun).add(ye.mul(.08)).lessThan(o.faceBelow),
            _s = O(i.add(j(4, 0))).sub(O(i.sub(j(4, 0)))).div(8),
            Vs = O(i.add(j(0, 4))).sub(O(i.sub(j(0, 4)))).div(8),
            Ms = Xe(Qe(j(_s, Vs)).mul(2.2), 0, 1),
            la = ge(Le(A(_s.negate(), 1, Vs.negate())), this.sun).sub(this.sun.y),
            st = ne(A(i.x.mul(.045), 1.9, i.y.mul(.045))).mul(.5).add(ne(A(i.x.mul(.17), 6.3, i.y.mul(.17))).mul(.14)),
            Fs = n.grain,
            yt = ge(i, Fs).add($.add(st).mul(3)).toVar(),
            ra = Es(yt).toVar(),
            $t = ge(i, j(Fs.y, Fs.x.negate())).add($.mul(1.5)).add(st.mul(2)).toVar(),
            da = Es($t).toVar(),
            tt = P.y.add(ne(A(P.x.mul(.035), P.y.mul(.11), P.z.mul(.035))).mul(1.3)).toVar(),
            St = Es(tt).toVar(),
            Bs = ge(P.xz, j(.83, .56)).add(ne(A(P.mul(.09))).mul(1.4)).toVar(),
            Gs = Es(Bs).toVar(),
            vt = P.y.toVar(),
            ha = Es(vt).toVar(),
            ua = $.sub(me),
            Mt = this.eye.xz.add(re.xz.mul(ua.sub(this.eye.y).div(Je(re.y, -1e-4)))).toVar(),
            zt = ge(Mt, Fs).toVar(),
            ma = Es(zt).toVar(),
            jt = this.world.mul(ps(1, 0, 0, 0)).xyz,
            fa = Le(jt.mul(S(ge(this.sun, jt).greaterThan(0), l(1), l(-1))).add(A(0, .75, 0)).add(Le(this.eye.sub(P)).mul(.25))),
            pa = K(l(1.6), B.mul(.0025)),
            Us = q.greaterThan(pa),
            ga = we.g.greaterThan(we.r.mul(1.02)).and(we.g.greaterThan(we.b)),
            ba = je.g.lessThan(.03).and(je.b.greaterThan(.97)),
            Oe = de(je.r.mul(aa).add(.5)),
            rs = ba.and(U.not()),
            Tt = this.sheet.kind.greaterThan(1.5),
            As = U.or(Tt),
            g = l(f.sand).toVar();
          ke(As.or(r.not().and(rs.not())), () => {
            g.assign(f.sky)
          }).ElseIf(rs, () => {
            const w = S(qs, l(1), l(0));
            ke(Oe.equal(fe.craft), () => {
              g.assign(l(f.craft).add(w))
            }).ElseIf(Oe.equal(fe.glass), () => {
              g.assign(f.glass)
            }).ElseIf(Oe.equal(fe.mast), () => {
              g.assign(l(f.mast).add(w))
            }).ElseIf(Oe.equal(fe.dome), () => {
              g.assign(l(f.dome).add(w))
            }).ElseIf(Oe.equal(fe.wreck), () => {
              g.assign(l(f.wreck).add(w))
            }).ElseIf(Oe.equal(fe.puff), () => {
              g.assign(f.puff)
            }).ElseIf(Oe.equal(fe.rock), () => {
              g.assign(l(f.mesa).add(S(ge(Fe, fa).add(ye.mul(.06)).lessThan(.12), l(1), l(0))))
            }).ElseIf(Oe.equal(fe.crystal), () => {
              g.assign(l(f.crystal).add(w))
            }).ElseIf(Oe.equal(fe.bone), () => {
              g.assign(l(f.bone).add(w))
            }).ElseIf(Oe.equal(fe.cloak), () => {
              g.assign(l(f.cloak).add(w))
            }).ElseIf(Oe.equal(fe.accent), () => {
              g.assign(l(f.roof).add(w))
            }).ElseIf(Oe.equal(fe.plant), () => {
              g.assign(f.tree)
            }).ElseIf(Oe.equal(fe.hide), () => {
              g.assign(f.road)
            }).Else(() => {
              g.assign(f.glow)
            })
          }).ElseIf(me.lessThan(0).and(Us.not()), () => {
            g.assign(f.water)
          }).ElseIf(Us.and(ga.or(J.greaterThan(.35))), () => {
            g.assign(S(J.greaterThan(.35), l(f.jungle), l(f.tree)))
          }).ElseIf(Us, () => {
            const w = S(qs, l(1), l(0));
            g.assign(S(Fe.y.greaterThan(.5), l(f.roof), l(f.building)).add(w))
          }).ElseIf(J.greaterThan(.45), () => {
            g.assign(f.jungle)
          }).ElseIf(ae.y.greaterThan(.45), () => {
            g.assign(f.road)
          }).ElseIf(ae.x.greaterThan(.5), () => {
            g.assign(f.field)
          }).ElseIf(te.greaterThan(.5), () => {
            g.assign(f.rock)
          }).ElseIf(Ns.greaterThan(o.lush.add(ye.mul(.25))), () => {
            g.assign(f.moss)
          });
          const Nt = re.x.atan(re.z),
            at = re.y.asin(),
            xa = Le(j(re.x, re.z).add(j(1e-6, 0))),
            qt = this.sun.x.atan(this.sun.z),
            wa = As.or(r.not()),
            Ds = $o({
              ray: re,
              bearing: Nt,
              rising: at,
              flat: xa,
              pxR: W,
              on: wa,
              sunBear: qt,
              P: u,
              L: o,
              Q: n,
              PLATE: f
            }),
            bs = vo({
              bearing: Nt,
              rising: at,
              pxR: W,
              sunBear: qt,
              mesaBearing: n.mesaBearing,
              mesaHigh: n.mesaHigh,
              spireBearing: n.spireBearing,
              mesaWide: o.mesaWide,
              spireHigh: o.spireHigh,
              rangeHigh: o.rangeHigh
            }),
            It = Ds.plate,
            ot = As.and(bs.mesa).and(this.sheet.kind.lessThan(2.5).or(this.sheet.kind.greaterThan(3.5))),
            ka = As.and(bs.range).and(ot.not()),
            ya = As.and(at.lessThan(0));
          ke(ot, () => {
            g.assign(S(bs.lit, l(f.mesa), l(f.mesaShade)))
          }).ElseIf(ka, () => {
            It.assign(S(bs.rangeLit, l(f.range), l(f.rangeShade)))
          });
          const $a = z(i).greaterThan(0).and(q.lessThan(o.mistHigh)).and(rs.not()),
            Sa = re.y.lessThan(-.02),
            Lt = r.not().and(U.not().or(Sa)),
            va = $a.or(Lt.and(rs.not())).and(g.notEqual(f.sky).or(Lt)).and(ot.not()).and(Tt.not()).or(ya);
          ke(va, () => {
            g.assign(f.haze)
          });
          const Is = this.sheet;
          ke(g.equal(f.sky), () => {
            g.assign(It)
          });
          const Et = l(0).toVar();
          Et.assign(g);
          const Ma = Rs(ys(), l(0), this.projectionInverse),
            os = this.world.mul(ps(Ma, 1)).xyz,
            Ks = l(0).toVar(),
            nt = l(0).toVar(),
            it = l(0).toVar(),
            ct = g.equal(f.sky).or(g.equal(f.cloud)).or(g.equal(f.moon)).or(g.equal(f.ring)).or(g.equal(f.range)).or(g.equal(f.rangeShade));
          ke(Is.kind.greaterThan(.5).and(Is.kind.lessThan(1.5)), () => {
            Ks.assign(O(os.xz));
            const w = v(d.rise, os.xz.div(c).mul(d.riseSize - 1).add(.5).div(d.riseSize)).r.sub(d.table);
            nt.assign(S(os.y.lessThan(Ks), 1, 0)), it.assign(S(w.lessThan(0).and(os.y.lessThan(Ks.sub(w))), 1, 0));
            const L = os.x.greaterThan(0).and(os.z.greaterThan(0)).and(os.x.lessThan(c)).and(os.z.lessThan(c));
            ke(L.and(nt.add(it).greaterThan(.5)), () => {
              g.assign(f.cut)
            }).ElseIf(U.or(ct).or(ce.z.negate().greaterThanEqual(Is.to)), () => {
              g.assign(f.clear)
            })
          }).ElseIf(Is.kind.lessThan(2.5), () => {
            ke(Is.kind.greaterThan(1.5).and(g.notEqual(f.mesa)).and(g.notEqual(f.mesaShade)).and(g.notEqual(f.haze)), () => {
              g.assign(f.clear)
            })
          }).Else(() => {
            const w = Is.kind.greaterThan(3.5).and(g.equal(f.mesa).or(g.equal(f.mesaShade)));
            ke(ct.not().and(g.notEqual(f.haze)).and(w.not()), () => {
              g.assign(f.clear)
            })
          });
          const Ht = this.pull,
            pe = (w, L, D, be, Me) => Ft(Ht, w, L, D, be, Me),
            {
              cB: ds,
              wB: hs,
              cS: lt,
              wS: rt,
              cM: Ge,
              wM: Ue,
              cK: dt,
              wK: ht
            } = wo(Ht, g, j(b)),
            us = u.paper,
            $e = l(1),
            Ie = (w, L, D) => pe(pe(us, w, $e, ds, hs), L, D, lt, rt),
            oe = A(u.sand).toVar(),
            Ce = S(rs, S(qs, l(1), l(0)), S(Ss, l(1), l(0))),
            Ct = S(rs, l(.45), vs),
            Ve = l(0).toVar(),
            ms = l(0).toVar(),
            xs = A(u.stipple).toVar(),
            De = l(0).toVar(),
            Ys = l(0).toVar(),
            ns = o.lineWidth.mul(.9),
            ws = o.hatchGap.mul(o.formGap),
            Pt = () => {
              const w = ne(A(i.x.mul(.05), P.y.mul(.05), i.y.mul(.05)));
              De.assign(Ce.mul(ie(.18, Ct.add(w.mul(.22))))), Ys.assign(Ce.mul(ie(.72, Ct.add(w.mul(.2)))))
            },
            Os = (w, L = .9) => {
              const D = is(yt, ra, ws, .6, Ce.negate()),
                be = cs(D, i, ee(l(w).add(gs.mul(.25)), l(L), Ce).mul(o.form), ns, 1.4, 0),
                Me = is($t, da, ws, .6, -1),
                ze = cs(Me, i, Ce.mul(H(.5, .8, vs)).mul(.85).mul(o.form), ns, 1.4, 5.1);
              Ve.assign(K(Ve, K(be, ze)))
            },
            Vt = (w, L) => {
              const D = is(tt, St, ws, .7),
                be = cs(D, i.add(P.y), w, ns, 1.8, 3.3),
                Me = is(Bs, Gs, ws.mul(1.5), .9),
                ze = cs(Me, j(P.y, i.x.add(i.y)), L, ns, 1.3, 9.9);
              Ve.assign(K(Ve, K(be, ze).mul(o.form)))
            },
            Bt = w => {
              const L = K(T.mul(24).div(.9).log2(), 0),
                D = de(L),
                be = ze => {
                  const Be = Cs(l(2), ze).mul(.9),
                    Ke = i.add(j(.52, .86).mul(P.y).mul(1.4)).div(Be),
                    Ye = de(Ke),
                    Ls = ue(Ke).sub(j(he(Ye.add(17.3)), he(Ye.add(41.9))).mul(.36).add(.32)),
                    ks = Qe(Ls),
                    Xs = he(Ye.add(5.9)).mul(.1).add(.22);
                  return es(Y(ks.sub(Xs)).mul(Be).div(T), ns).mul(H(.1, .4, ge(Ls, j(.52, .86)).div(K(ks, 1e-4)))).mul(ie(he(Ye.add(71.3)), ee(l(.34), l(.7), Ce)))
                },
                Me = ee(be(D), be(D.add(1)), ue(L)).mul(l(1).sub(H(2.4, 3.4, L)));
              Ve.assign(K(Ve, Me.mul(w).mul(o.leaves)))
            };
          ke(g.equal(f.sand), () => {
            const w = H(.05, .5, ne(A(i.x.mul(.0016), 2.7, i.y.mul(.0016)))),
              L = ie(.085, la.add(ye.mul(.05)).add(st.mul(.03)));
            oe.assign(Ie(ee(ee(u.sand, u.sandWarm, w.mul(.75)), ee(u.sandWarm, u.paper, .24), L), u.sandShade, Ce)), Os(.2)
          }).ElseIf(g.equal(f.moss), () => {
            oe.assign(Ie(u.moss, u.mossShade, Ce)), Os(.34)
          }).ElseIf(g.equal(f.jungle), () => {
            oe.assign(Ie(u.jungle, u.jungleShade, Ce)), Bt(1), ke(Us, () => {
              Pt()
            }).Else(() => {
              Os(.1, .8)
            })
          }).ElseIf(g.equal(f.tree), () => {
            oe.assign(Ie(u.tree, u.jungleShade, Ce)), Bt(1), Pt()
          }).ElseIf(g.equal(f.field), () => {
            const w = ue(P.y.mul(.45).add(ye.mul(.3))),
              L = H(2500, 600, B),
              D = H(.55, .62, w).mul(L),
              be = pe(pe(us, u.field, $e, ds, hs), u.fieldRow, D, Ge, Ue);
            oe.assign(pe(be, u.sandShade, Ce.mul(.6), lt, rt)), Os(.06, .7)
          }).ElseIf(g.equal(f.road), () => {
            oe.assign(Ie(u.road, u.roadShade, Ce)), Os(.05, .75)
          }).ElseIf(g.equal(f.building).or(g.equal(f.buildingShade)), () => {
            const w = g.equal(f.buildingShade),
              L = Ie(u.building, u.buildingShade, S(w, $e, l(0))).toVar(),
              D = Y(Fe.y).lessThan(.45),
              be = Y(Fe.z).greaterThan(Y(Fe.x)),
              Me = j(S(be, P.x, P.z).div(2.4), P.y.div(3)),
              ze = ue(Me),
              Be = de(Me),
              Ke = ie(.38, he(Be.add(j(3.7, 1.1)))),
              Ye = ie(Y(ze.x.sub(.5)), .2).mul(ie(Y(ze.y.sub(.55)), .2)).mul(Ke).mul(H(4, 8, l(2.4).div(T))).mul(S(D, l(1), l(0)));
            L.assign(pe(L, u.window, Ye, Ge, Ue)), oe.assign(L), De.assign(S(w, l(.6), l(0)))
          }).ElseIf(g.equal(f.roof).or(g.equal(f.roofShade)), () => {
            const w = g.equal(f.roofShade);
            oe.assign(Ie(u.roof, u.roofShade, S(w, $e, l(0))));
            const L = is(vt, ha, o.hatchGap.mul(1.25), .3);
            ms.assign(cs(L, i, .8, ns, 5, 2.2).mul(H(.02, .2, l(1).sub(Ne.y)))), xs.assign(S(w, ee(u.roofShade, u.ink, .45), u.roofShade))
          }).ElseIf(g.equal(f.water), () => {
            const w = K(l(0), me.negate()),
              L = pe(pe(us, u.water, $e, ds, hs), u.waterDeep, Xe(H(.5, 8, w).mul(.4).add(H(300, o.waterFar, B).mul(.7)), 0, 1), ds, hs),
              D = is(zt, ma, o.glintGap, .15),
              be = cs(D, Mt, o.glints, 1.1, o.glintLong, 7.7).mul(H(3200, 900, B)),
              Me = ue(w.add(1).log2().mul(2.4).add(ye.mul(.15))),
              ze = H(.08, .03, Me).mul(ie(.15, w)).mul(ie(w, 2.5)).mul(H(2600, 900, B));
            oe.assign(pe(L, u.glint, K(be, ze.mul(.6)), Ge, Ue))
          }).ElseIf(g.equal(f.rock), () => {
            oe.assign(Ie(u.rock, u.rockShade, Ce)), Vt(ee(l(.42), l(.85), Ce), .22)
          }).ElseIf(g.equal(f.mesa).or(g.equal(f.mesaShade)), () => {
            const w = g.equal(f.mesaShade),
              L = S(w, $e, l(0)),
              D = Ie(u.mesa, u.mesaShade, L);
            xs.assign(S(w, ee(u.mesaShade, u.ink, .5), u.mesaShade)), ke(rs, () => {
              oe.assign(D), Vt(ee(l(.5), l(.7), L), S(Y(Fe.y).lessThan(.6), l(.3), l(0))), ms.assign(Ve), Ve.assign(0), De.assign(L.mul(.22))
            }).Else(() => {
              oe.assign(pe(D, u.haze, l(.12), dt, ht)), Ve.assign(bs.ink), ms.assign(bs.tone), De.assign(S(bs.faceLit, l(0), l(.75)))
            })
          }).ElseIf(g.equal(f.range).or(g.equal(f.rangeShade)), () => {
            const w = g.equal(f.rangeShade);
            oe.assign(pe(pe(us, ee(u.mesa, u.haze, .55), $e, ds, hs), ee(u.mesaShade, u.haze, .45), S(w, $e, l(0)), lt, rt)), ms.assign(bs.tone), xs.assign(ee(u.mesaShade, u.haze, .25))
          }).ElseIf(g.equal(f.craft).or(g.equal(f.craftShade)), () => {
            const w = g.equal(f.craftShade);
            oe.assign(Ie(u.craft, u.craftShade, S(w, $e, l(0))));
            const L = is(Bs, Gs, ws.mul(2.2), 1.6);
            ms.assign(cs(L, j(P.y, i.x.add(i.y)), .55, ns, 4, 1.9)), xs.assign(S(w, ee(u.craftShade, u.ink, .5), u.craftShade)), De.assign(S(w, l(.5), l(0)))
          }).ElseIf(g.equal(f.glass), () => {
            const w = Le(this.eye.sub(P)),
              L = H(.82, .9, ge(Ne, Le(this.sun.add(w))));
            oe.assign(pe(us, ee(u.glass, u.glint, L), $e, ds, hs))
          }).ElseIf(g.equal(f.mast).or(g.equal(f.mastShade)), () => {
            const w = g.equal(f.mastShade);
            oe.assign(Ie(u.mast, ee(u.mast, u.buildingShade, .8), S(w, $e, l(0)))), De.assign(S(w, l(.5), l(0)))
          }).ElseIf(g.equal(f.dome).or(g.equal(f.domeShade)), () => {
            const w = g.equal(f.domeShade),
              L = H(.06, 0, Y(ue(Ne.x.atan(Ne.z).mul(12 / Math.PI)).sub(.5)).sub(.44)).mul(H(6, 14, l(1).div(T))),
              D = Ie(u.dome, u.domeShade, S(w, $e, l(0)));
            oe.assign(pe(D, u.domeShade, L.mul(.6), Ge, Ue)), De.assign(S(w, l(.6), l(0)))
          }).ElseIf(g.equal(f.wreck).or(g.equal(f.wreckShade)), () => {
            const w = g.equal(f.wreckShade),
              L = H(.1, .4, ne(A(P.x.mul(.15), P.y.mul(.15), P.z.mul(.15)))),
              D = Ie(ee(u.wreck, u.sandShade, L.mul(.4)), u.wreckShade, S(w, $e, l(0)));
            oe.assign(D);
            const be = is(Bs, Gs, ws.mul(1.6), 1.2);
            Ve.assign(cs(be, j(P.y, i.x.add(i.y)), .5, ns, 3, 6.1)), De.assign(S(w, l(1), l(0))), Ys.assign(S(w, l(1), l(0)).mul(L))
          }).ElseIf(g.equal(f.crystal).or(g.equal(f.crystalShade)), () => {
            const w = g.equal(f.crystalShade),
              L = S(w, $e, l(0)),
              D = Le(this.eye.sub(P)),
              be = H(.5, .56, ge(Ne, Le(this.sun.add(D)))),
              Me = Ie(ee(u.crystal, u.glint, be), u.crystalShade, L),
              ze = ge(p, j(.8, .6)).div(9),
              Be = es(Y(ue(ze).sub(.5)).mul(9), 1.6).mul(ie(.28, ne(A(p.mul(.017), 3.3))));
            oe.assign(pe(Me, ee(u.glint, u.crystal, L), Be.mul(.85), Ge, Ue))
          }).ElseIf(g.equal(f.bone).or(g.equal(f.boneShade)), () => {
            const w = g.equal(f.boneShade),
              L = S(w, $e, l(0));
            oe.assign(Ie(u.bone, u.boneShade, L));
            const D = is(tt, St, ws.mul(1.4), .5);
            ms.assign(cs(D, i.add(P.y), .35, ns, 2.5, 4.4)), xs.assign(S(w, ee(u.boneShade, u.ink, .5), u.boneShade)), De.assign(L.mul(.4))
          }).ElseIf(g.equal(f.cloak).or(g.equal(f.cloakShade)), () => {
            const w = g.equal(f.cloakShade),
              L = S(w, $e, l(0));
            oe.assign(Ie(u.cloak, u.cloakShade, L));
            const D = is(Bs, Gs, ws.mul(.9), .12);
            ms.assign(cs(D, j(P.y, i.x.add(i.y)), .5, ns, 5, 7.7)), xs.assign(S(w, ee(u.cloakShade, u.ink, .5), u.cloakShade))
          }).ElseIf(g.equal(f.puff), () => {
            oe.assign(pe(us, S(qs, u.cloudShade, u.cloud), $e, ds, hs))
          }).ElseIf(g.equal(f.glow), () => {
            oe.assign(pe(us, u.glow, $e, ds, hs))
          }).ElseIf(g.equal(f.cut), () => {
            const w = G(os.xz),
              L = A(u.sandShade).toVar();
            ke(it.greaterThan(.5).and(nt.lessThan(.5)), () => {
              L.assign(u.waterDeep)
            }).ElseIf(v(d.keep, w).r.greaterThan(.45), () => {
              L.assign(u.jungleShade)
            }).ElseIf(v(d.cover, w).a.greaterThan(.5), () => {
              L.assign(u.rockShade)
            });
            const D = H(0, 90, Ks.sub(os.y));
            oe.assign(ee(L, u.ink, D.mul(.25))), De.assign(1), Ys.assign(ie(.25, D))
          }).ElseIf(g.equal(f.haze), () => {
            const w = de(p.y.div(9)),
              L = p.x.div(60).add(he(j(w, 4.1)).mul(17)),
              D = he(j(de(L), w)),
              be = ie(.7, D).mul(ie(Y(ue(p.y.div(9)).sub(.5)).mul(9), .5)).mul(ie(ue(L), D.sub(.55)));
            oe.assign(pe(pe(us, ee(u.haze, u.horizon, .25), $e, dt, ht), u.sandShade, be.mul(.35), Ge, Ue))
          }).Else(() => {
            oe.assign(pe(us, Ds.colour, $e, ds, hs)), Ve.assign(Ds.ink), ms.assign(Ds.tint), xs.assign(ee(u.skyTop, u.ink, .28))
          }), ke(g.equal(f.sand).or(g.equal(f.moss)).or(g.equal(f.field)).or(g.equal(f.rock)), () => {
            const w = K(l(0), B.mul(.0045).log2()),
              L = de(w),
              D = ue(w),
              be = La => {
                const Ea = Cs(l(2), La).mul(2.6),
                  Wt = i.div(Ea),
                  mt = de(Wt),
                  Ha = ue(Wt),
                  Ca = he(mt),
                  Pa = j(he(mt.add(17.3)), he(mt.add(41.9))).mul(.6).add(.2),
                  Va = ee(.14, .7, K(K(Ce, Ms), gs.mul(.85))).mul(o.stipple);
                return ie(Ca, Va).mul(H(.17, .11, Qe(Ha.sub(Pa))))
              },
              Me = ee(be(L), be(L.add(1)), D).mul(H(6e3, 1500, B));
            oe.assign(pe(oe, u.stipple, Me.mul(.8), Ge, Ue));
            const ze = l(7),
              Be = i.div(ze),
              Ke = de(Be),
              Ye = ue(Be),
              Ls = j(he(Ke.add(3.1)), he(Ke.add(7.7))).mul(.6).add(.2),
              ks = he(Ke.add(11.3)).mul(.13).add(.09),
              Xs = Ye.sub(Ls),
              Qs = Qe(Xs.mul(j(1, 1.3))).div(ks),
              ja = ks.mul(ze).div(T),
              ut = ie(he(Ke.add(23.9)), o.pebbles.mul(.3)).mul(H(2.5, 5, ja)).mul(S(g.equal(f.field).or(g.equal(f.rock)), l(0), l(1))),
              Ta = ge(Xs, Le(this.sun.xz.add(j(1e-5, 0)))).greaterThan(0),
              Na = S(Ta, u.rock, u.rockShade),
              Rt = T.mul(.75).div(ks.mul(ze)),
              qa = ie(Qs, 1).mul(ut),
              Ia = H(Rt.mul(1.5), Rt.mul(.5), Y(Qs.sub(1))).mul(ut);
            oe.assign(pe(pe(oe, Na, qa, Ge, Ue), u.ink, Ia.mul(o.lineInk), Ge, Ue)), Ve.assign(Ve.mul(l(1).sub(ie(Qs, 1.15).mul(ut))))
          });
          const At = ct.not().and(g.notEqual(f.mesa).or(rs)).and(g.notEqual(f.mesaShade).or(rs)).and(g.notEqual(f.haze)).and(g.notEqual(f.cut)).and(g.notEqual(f.glow)),
            Ot = H(o.hazeFrom, o.hazeTo, B).mul(o.haze),
            za = S(At, Ot, l(0));
          ke(At, () => {
            oe.assign(pe(oe, u.haze, Ot, dt, ht))
          });
          {
            const w = l(1).sub(za.mul(.7));
            oe.assign(pe(oe, xs, ms.mul(w), Ge, Ue));
            const L = ne(A(p.mul(.018), 5.5)).mul(.5),
              D = (Be, Ke) => {
                const Ye = ge(p, j(Math.cos(Be), Math.sin(Be))).div(o.hatchGap).add(L),
                  Ls = Y(ue(Ye).sub(.5)).mul(o.hatchGap),
                  ks = H(-.45, -.2, ne(A(ge(p, j(-Math.sin(Be), Math.cos(Be))).mul(.045), de(Ye).mul(1.7), Ke)));
                return l(1).sub(H(.15, .95, Ls)).mul(ks)
              },
              be = D(1.08, 1.1).mul(De),
              Me = D(-.42, 6.6).mul(Ys),
              ze = K(be, Me).mul(o.hatch).mul(o.hatchInk);
            oe.assign(pe(oe, u.ink, K(ze, Ve.mul(.82)).mul(w), Ge, Ue))
          }
          return ke(o.debug.greaterThan(.5), () => {
            const w = o.debug;
            oe.assign(S(w.lessThan(1.5), A(Ee.div(4)), S(w.lessThan(2.5), we, S(w.lessThan(3.5), Se, A(g.div(Re - 1))))))
          }), ps(S(g.equal(f.clear), A(Et.add(.5).div(Re)), oe), g.add(.5).div(Re))
        })(),
        C = Xa(y, null, null, {
          type: Qa
        });
      return kt(() => {
        const b = j(se.size(Ze(0))),
          p = ys().mul(b),
          E = j(ne(A(p.mul(.03), 0)), ne(A(p.mul(.03), 7.7))).mul(.3),
          Q = l(1).add(ne(A(p.mul(.009), 4.4)).mul(.2)),
          U = (le, Te, We) => {
            const He = Xe(p.add(E).add(j(le, Te).mul(We)), j(0), b.sub(1));
            return fs(He)
          },
          ce = fs(p),
          P = C.load(ce).level(Ze(0)),
          B = P.a,
          re = this.sheet,
          i = (f.clear + .5) / Re,
          r = (f.cut + .5) / Re,
          $ = 1 / Re,
          q = le => le.greaterThan(i - .5 / Re),
          T = le => le.sub(r).abs().lessThan(.25 / Re),
          W = (le, Te) => Y(le.sub((Te + .5) / Re)).lessThan(.25 / Re),
          Z = Rs(j(.5), l(0), this.projectionInverse).z.negate(),
          J = le => {
            const Te = se.load(le).level(Ze(0)).r,
              We = Rs(j(le).add(.5).div(b), Te, this.projectionInverse);
            return S(Te.greaterThanEqual(.99999), l(1e9), We.z.negate())
          },
          te = S(T(B), Z, J(ce)),
          ae = le => S(q(le.a), le.r, S(T(le.a), B, le.a)),
          xe = B.lessThan($).or(q(B)),
          me = le => W(le, f.sand).or(W(le, f.moss)),
          ve = le => W(le, f.range).or(W(le, f.rangeShade));
        let Se = l(0),
          we = l(0);
        for (const [le, Te] of [
            [1, 0],
            [.75, .75],
            [0, 1],
            [-.75, .75],
            [-1, 0],
            [-.75, -.75],
            [0, -1],
            [.75, -.75]
          ]) {
          const We = U(le, Te, o.lineWidth.mul(Q)),
            He = C.load(We).level(Ze(0)),
            Ne = ae(He),
            _e = ie(.5 / Re, Y(Ne.sub(B))),
            Pe = me(Ne).and(me(B)).or(ve(Ne).and(ve(B))),
            ts = S(Ne.lessThan($), _e, ie(.5 / Re, Ne.sub(B)));
          Se = Se.add(S(Pe, l(0), ts));
          const as = U(le, Te, o.lineWidth.mul(o.outline).mul(Q)),
            ls = C.load(as).level(Ze(0)),
            Fe = S(T(ls.a), Z, J(as));
          we = we.add(ie(o.silhouette, Fe.sub(te).div(K(te, 1))))
        }
        const je = W(B, f.haze),
          Ee = K(H(.4, 2.2, Se), H(.4, 2.2, we).mul(S(je, l(0), l(1)))),
          ye = S(xe, l(0), Ee),
          qe = H(o.hazeFrom, o.hazeTo, te).mul(o.haze),
          Ss = ee(u.ink, P.rgb.mul(.42), qe.mul(.85)),
          vs = ko(this.pull, b),
          gs = Ft(this.pull, P.rgb, Ss, ye.mul(o.lineInk), vs.x, vs.y).toVar(),
          ss = l(1).toVar();
        ke(q(B), () => {
          ss.assign(0);
          let le = l(0),
            Te = l(0);
          for (const [We, He] of [
              [1, 0],
              [-1, 0],
              [0, 1],
              [0, -1],
              [.7, .7],
              [-.7, .7],
              [.7, -.7],
              [-.7, -.7]
            ]) {
            const Ne = fs(Xe(p.add(j(We, He).mul(re.rim)), j(0), b.sub(1))),
              _e = C.load(Ne).level(Ze(0));
            le = K(le, S(q(_e.a), l(0), l(1)));
            const Pe = fs(Xe(p.add(j(We, He).mul(K(re.rim.sub(1.2), .5))), j(0), b.sub(1))),
              ts = C.load(Pe).level(Ze(0));
            Te = K(Te, S(q(ts.a), l(0), l(1)))
          }
          ss.assign(le.mul(.5)), gs.assign(S(Te.greaterThan(.5), u.paper, u.ink))
        });
        const Ns = ne(A(p.mul(j(.7, .7)), 3.3)).mul(.5).add(ne(A(p.mul(.45), 9.1)).mul(.5));
        return ps(gs.mul(l(1).add(Ns.mul(o.grain))), ss)
      })()
    });
    this.patch = e;
    const t = e.stage.camera;
    this.eye = V(t.position), this.world = V(t.matrixWorld), this.projectionInverse = V(t.projectionMatrixInverse)
  }
  tintOf(e) {
    return this.tint[e]
  }
  tinted(e) {
    this.holding || this.tint[e].value.set(this.pigments[e]), this.onTinted()
  }
  usePalette(e) {
    this.style.palette = js[e] ? e : "waste-sands", Object.assign(this.pigments, et(this.style.palette)), this.tintAs(this.holding), this.onTinted()
  }
  hold(e) {
    this.holding = e && js[e] ? e : null, this.tintAs(this.holding)
  }
  tintAs(e) {
    const t = e ? et(e) : this.pigments;
    for (const a of Object.keys(this.pigments)) this.tint[a].value.set(t[a])
  }
  seedPalette(e) {
    return ta(e)
  }
  inPalette(e, t) {
    if (!e || !js[e]) {
      t();
      return
    }
    this.tintAs(e);
    try {
      t()
    } finally {
      this.tintAs(this.holding)
    }
  }
  heightsChanged() {
    this.heights && (this.heights.needsUpdate = !0)
  }
  compose(e, t) {
    const a = this.placed,
      o = t < .5 ? -1 : 1,
      n = d => {
        const c = Math.sin((t + d) * 91.7) * 43758.5453;
        return c - Math.floor(c)
      };
    a.moonBearing.value = e + o * (.12 + n(1) * .12), a.moonHigh.value = .032 + n(2) * .022, a.mesaBearing.value = e - o * (.08 + n(3) * .18), a.spireBearing.value = a.mesaBearing.value + o * (.04 + n(4) * .08), a.mesaHigh.value = .035 + n(5) * .03, a.grain.value.set(Math.sin(e), Math.cos(e))
  }
  update() {
    const e = this.patch.view;
    if (!e) return;
    const t = e.sun;
    this.sun.value.copy(t.position).sub(t.target.position).normalize();
    const a = this.patch.stage.camera;
    this.tanHalf.value = Math.tan(a.fov * Math.PI / 360)
  }
  dispose() {
    var e;
    (e = this.heights) == null || e.dispose(), this.heights = null
  }
}
const Ts = 1600,
  Ae = 566;

function Ps(s) {
  let e = s;
  return () => (e = e * 16807 % 2147483647, e / 2147483647)
}
const x = s => s.toFixed(1),
  To = (() => {
    const s = Ps(11);
    let e = "";
    for (let t = Ae - 8; t > 230; t -= 7 + s() * 5) {
      const a = (Ae - t) / 330,
        o = Math.round(11 * Math.pow(1 - a, 1.7) + s() * 1.4);
      for (let n = 0; n < o; n++) e += `M${x(s()*Ts)} ${x(t)}h${x(26+s()*170*(1-a*.6))}`
    }
    return e
  })(),
  No = (() => {
    const s = Ps(23);
    let e = "";
    for (let t = 0; t < 560; t++) e += `M${x(s()*Ts)} ${x(Math.pow(s(),2.1)*330)}h0.01`;
    return e
  })(),
  gt = (() => {
    const s = Ps(7),
      e = ["", "", ""];
    for (let o = 0; o < 640; o++) {
      const n = Ae + 14 + Math.pow(s(), 1.5) * 320;
      e[Math.min(2, Math.floor((n - Ae) / 110))] += `M${x(s()*Ts)} ${x(n)}h0.01`
    }
    let t = "";
    for (let o = Ae + 12; o < 900; o += 5 + (o - Ae) * .075) {
      const n = 5 + Math.floor(s() * 5);
      for (let d = 0; d < n; d++) t += `M${x(s()*Ts)} ${x(o+(s()-.5)*3)}h${x((14+(o-Ae)*.3)*(.4+s()))}`
    }
    const a = [];
    for (let o = 0; o < 30; o++) {
      const n = Ae + 40 + Math.pow(s(), 1.3) * 290;
      a.push([s() * Ts, n, 2.6 + (n - Ae) / 26])
    }
    return {
      dots: e,
      strokes: t,
      pebbles: a
    }
  })();

function ia(s, e, t, a, o) {
  const n = Ps(o),
    d = [],
    c = (s + e) / 2,
    m = (e - s) / 2;
  for (let I = s; I <= e; I += a * .3) {
    const R = 1 - Math.pow(Math.abs(I - c) / m, 2),
      X = a * (.24 + n() * .16) * (.55 + .45 * R);
    d.push([I + (n() - .5) * 10, t - X * .45, X]), R > .35 && d.push([I + (n() - .5) * X, t - X * 1.25, X * .8]), R > .7 && n() < .8 && d.push([I + (n() - .5) * X, t - X * 2, X * .62])
  }
  return d
}

function Dt({
  id: s,
  puffs: e,
  base: t
}) {
  return h.jsxs("g", {
    clipPath: `url(#${s}-base)`,
    children: [h.jsx("clipPath", {
      id: `${s}-base`,
      children: h.jsx("rect", {
        x: "0",
        y: "0",
        width: Ts,
        height: t
      })
    }), h.jsx("clipPath", {
      id: `${s}-puffs`,
      children: e.map(([a, o, n], d) => h.jsx("circle", {
        cx: a,
        cy: o,
        r: n
      }, d))
    }), e.map(([a, o, n], d) => h.jsx("circle", {
      className: "ic-c-outline",
      cx: a,
      cy: o,
      r: n
    }, d)), e.map(([a, o, n], d) => h.jsx("circle", {
      className: "ic-f-cloud ic-none",
      cx: a,
      cy: o,
      r: n
    }, d)), h.jsxs("g", {
      clipPath: `url(#${s}-puffs)`,
      children: [e.map(([a, o, n], d) => h.jsx("circle", {
        className: "ic-f-cloud-shade ic-none",
        cx: a + n * .3,
        cy: o + n * 1.15,
        r: n
      }, d)), e.map(([a, o, n], d) => d % 2 ? h.jsx("path", {
        className: "ic-pen ic-pen--fine",
        d: `M${x(a-n*.8)} ${x(o-n*.6)}A${x(n)} ${x(n)} 0 0 1 ${x(a+n*.5)} ${x(o-n*.87)}`
      }, d) : null)]
    }), h.jsx("path", {
      className: "ic-pen",
      d: `M0 ${t-1.2}H${Ts}`
    })]
  })
}

function bt({
  x: s,
  w: e,
  h: t,
  seed: a
}) {
  const o = Ps(a),
    n = Ae + 4,
    d = n - t,
    c = d + t * (.02 + o() * .04),
    m = e * .36,
    I = n - t * .8,
    R = n - t * .5,
    X = `M${x(s-e)} ${n}L${x(s-e*.5)} ${x(R)}L${x(s-e*.47)} ${x(I)}L${x(s-m)} ${x(I-2)}L${x(s-m+4)} ${x(c)}L${x(s-m*.2)} ${x(c-2)}L${x(s-m*.16)} ${x(d)}L${x(s+m*.7)} ${x(d+3)}L${x(s+m*.74)} ${x(c+4)}L${x(s+m)} ${x(c+6)}L${x(s+m+3)} ${x(I+3)}L${x(s+e*.46)} ${x(I+5)}L${x(s+e*.52)} ${x(R+4)}L${x(s+e)} ${n}Z`,
    _ = s + m * .42,
    se = `M${x(_)} ${x(d+2)}L${x(s+m*.7)} ${x(d+3)}L${x(s+m*.74)} ${x(c+4)}L${x(s+m)} ${x(c+6)}L${x(s+m+3)} ${x(I+3)}L${x(s+e*.46)} ${x(I+5)}L${x(s+e*.52)} ${x(R+4)}L${x(s+e)} ${n}L${x(_+e*.2)} ${n}L${x(_+6)} ${x(R+8)}Z`;
  let u = "",
    O = "";
  for (let M = s - m + 8; M < s + m - 4; M += e * (.045 + o() * .05)) {
    const z = c + t * .13 + o() * 6,
      y = R - o() * t * .2;
    u += `M${x(M)} ${x(z)}L${x(M+(o()-.5)*3)} ${x(y)}`, M < _ - 8 && o() < .75 && (O += `M${x(M+1)} ${x(z+3)}h${x(2.5+o()*4)}V${x(y-4)}h${x(-2.5-o()*3)}Z`)
  }
  let v = "";
  for (const M of [.3, .44, .58, .7]) {
    const z = n - t * M;
    for (let y = s - e * .46; y < s + e * .44; y += 18 + o() * 40) {
      const C = 10 + o() * 34;
      z > R && Math.abs(y - s) > m * 1.2 || (v += `M${x(y)} ${x(z+(o()-.5)*2)}h${x(C)}`)
    }
  }
  let G = "";
  for (let M = 0; M < e * .5; M++) {
    const z = o(),
      y = o() < .5 ? -1 : 1,
      C = s + y * e * (.5 + z * .48),
      N = n - (1 - z) * t * .5 * o();
    G += `M${x(C)} ${x(N)}h0.01`
  }
  return h.jsxs("g", {
    children: [h.jsx("path", {
      className: "ic-f-mesa",
      d: X
    }), h.jsx("path", {
      className: "ic-f-mesa-shade ic-none",
      d: se
    }), h.jsx("path", {
      className: "ic-f-mesa-shade ic-none",
      d: O
    }), h.jsx("path", {
      className: "ic-pen ic-pen--fine",
      d: u
    }), h.jsx("path", {
      className: "ic-pen ic-pen--tone",
      d: v
    }), h.jsx("path", {
      className: "ic-pen",
      d: `M${x(s-m+4)} ${x(c+t*.12)}H${x(s+m)}`
    }), h.jsx("path", {
      className: "ic-dots ic-dots--1",
      d: G
    }), h.jsx("path", {
      className: "ic-pen ic-pen--bold",
      d: X
    })]
  })
}

function qo({
  x: s,
  y: e,
  h: t,
  r: a
}) {
  const o = Ps(91),
    n = o() * 6,
    d = o() * 6,
    c = v => {
      const G = 1 - v;
      if (G < .035) return 1.2 * Math.sqrt(G / .035) * .8;
      const M = Math.sin(v * 19 + n) + .6 * Math.sin(v * 43 + d),
        z = 1 + .08 * Math.sign(M) * Math.min(1, Math.abs(M) * 3),
        y = .62 + .42 * Math.pow(G, 1.4),
        C = .75 * Math.pow(Math.max(0, 1 - v / .14), 2),
        N = 1 - .46 * Math.exp(-(((v - .76) / .06) ** 2)),
        k = v > .82 ? 1.32 : 1;
      return (y * N * k + C) * z
    },
    m = 64,
    I = v => 18 * v * v + 5 * Math.sin(v * 5),
    R = [],
    X = [],
    _ = [];
  for (let v = 0; v <= m; v++) {
    const G = v / m,
      M = c(G) * a,
      z = s + I(G),
      y = e - G * t;
    R.push(`${x(z+M)} ${x(y)}`), X.push(`${x(z-M*.94)} ${x(y)}`), _.push(`${x(z+M*.22)} ${x(y)}`)
  }
  const se = `M${X.join("L")}L${[...R].reverse().join("L")}Z`,
    u = `M${_.join("L")}L${[...R].reverse().join("L")}Z`;
  let O = "";
  for (let v = 3; v < m - 3; v += 2 + Math.floor(o() * 3)) {
    const G = v / m,
      M = c(G) * a,
      z = s + I(G),
      y = e - G * t,
      C = z - M * .94 + o() * M * .5,
      N = z + M - o() * M * .6;
    O += `M${x(C)} ${x(y)}Q${x((C+N)/2)} ${x(y+5)} ${x(N)} ${x(y)}`
  }
  return h.jsxs("g", {
    children: [h.jsx("path", {
      className: "ic-f-mesa",
      d: se
    }), h.jsx("path", {
      className: "ic-f-mesa-shade ic-none",
      d: u
    }), h.jsx("path", {
      className: "ic-pen ic-pen--fine",
      d: O
    }), h.jsx("path", {
      className: "ic-pen ic-pen--bold",
      d: se
    })]
  })
}

function Ws({
  x: s,
  y: e,
  long: t,
  wide: a,
  turn: o
}) {
  const n = a / 2;
  return h.jsxs("g", {
    transform: `translate(${s} ${e}) rotate(${o})`,
    children: [h.jsx("path", {
      className: "ic-f-crystal",
      d: `M${-n} 0L${-n} ${-t*.8}L0 ${-t}L${n} ${-t*.8}L${n} 0Z`
    }), h.jsx("path", {
      className: "ic-f-crystal-shade ic-none",
      d: `M${n*.15} 0L${n*.15} ${-t*.82}L0 ${-t}L${n} ${-t*.8}L${n} 0Z`
    }), h.jsx("path", {
      className: "ic-pen ic-pen--fine",
      d: `M${n*.15} 0L${n*.15} ${-t*.82}L0 ${-t}M${n*.15} ${-t*.82}L${n} ${-t*.8}M${n*.15} ${-t*.82}L${-n} ${-t*.8}`
    }), h.jsx("path", {
      className: "ic-glint",
      d: `M${-n*.55} ${-t*.2}V${-t*.66}M${-n*.25} ${-t*.34}V${-t*.52}`
    }), h.jsx("path", {
      className: "ic-pen ic-pen--bold",
      d: `M${-n} 0L${-n} ${-t*.8}L0 ${-t}L${n} ${-t*.8}L${n} 0`
    })]
  })
}

function Io({
  x: s,
  y: e
}) {
  const t = [];
  for (let a = 0; a < 7; a++) {
    const o = 15 + (a < 3 ? a * 3 : (6 - a) * 2.6),
      n = 58 - Math.abs(a - 2.5) * 7,
      d = s + a * 30,
      c = `M${x(d-o)} ${e+6}C${x(d-o*.9)} ${x(e-n*1.25)} ${x(d+o*1.5)} ${x(e-n*1.2)} ${x(d+o*1.4)} ${e+5}`;
    t.push(h.jsxs("g", {
      children: [h.jsx("path", {
        className: "ic-rib ic-rib--edge",
        d: c
      }), h.jsx("path", {
        className: "ic-rib",
        d: c
      })]
    }, a))
  }
  return h.jsxs("g", {
    children: [h.jsx("path", {
      className: "ic-f-sand-shade ic-none",
      d: `M${s-30} ${e+8}C${s+60} ${e+26} ${s+220} ${e+22} ${s+300} ${e+6}L${s+260} ${e+2}H${s-20}Z`
    }), t, h.jsx("path", {
      className: "ic-f-bone",
      d: `M${s+214} ${e-14}C${s+226} ${e-44} ${s+268} ${e-46} ${s+296} ${e-26}C${s+322} ${e-22} ${s+338} ${e-8} ${s+334} ${e+4}C${s+300} ${e+10} ${s+250} ${e+8} ${s+214} ${e+4}Z`
    }), h.jsx("path", {
      className: "ic-f-bone-shade ic-none",
      d: `M${s+222} ${e-6}C${s+262} ${e+2} ${s+306} ${e-2} ${s+333} ${e-4}L${s+334} ${e+4}C${s+300} ${e+10} ${s+250} ${e+8} ${s+214} ${e+4}Z`
    }), h.jsx("ellipse", {
      className: "ic-f-ink",
      cx: s + 268,
      cy: e - 22,
      rx: "8",
      ry: "6"
    }), h.jsx("path", {
      className: "ic-f-bone",
      d: `M${s+232} ${e-34}C${s+214} ${e-60} ${s+196} ${e-66} ${s+176} ${e-64}C${s+196} ${e-56} ${s+208} ${e-44} ${s+220} ${e-26}Z`
    })]
  })
}

function Lo({
  x: s,
  y: e
}) {
  return h.jsxs("g", {
    className: "ic-cover__traveller",
    children: [h.jsx("path", {
      className: "ic-f-sand-shade ic-none",
      d: `M${s-30} ${e+2}C${s+20} ${e+16} ${s+150} ${e+30} ${s+206} ${e+20}C${s+150} ${e+6} ${s+80} ${e-2} ${s+30} ${e-4}Z`
    }), h.jsx("path", {
      className: "ic-hatch-fill ic-none",
      d: `M${s-30} ${e+2}C${s+20} ${e+16} ${s+150} ${e+30} ${s+206} ${e+20}C${s+150} ${e+6} ${s+80} ${e-2} ${s+30} ${e-4}Z`
    }), h.jsx("path", {
      className: "ic-staff",
      d: `M${s+44} ${e+3}L${s+52} ${e-176}`
    }), h.jsx("circle", {
      className: "ic-f-glow ic-cover__lamp",
      cx: s + 52.5,
      cy: e - 184,
      r: "8"
    }), h.jsx("path", {
      className: "ic-f-cloak",
      d: `M${s-13} ${e-112}C${s-30} ${e-74} ${s-42} ${e-34} ${s-46} ${e}Q${s-22} ${e+7} ${s-6} ${e+1}T${s+36} ${e+3}C${s+32} ${e-40} ${s+24} ${e-80} ${s+14} ${e-112}Z`
    }), h.jsx("path", {
      className: "ic-f-cloak-shade ic-none",
      d: `M${s+3} ${e-110}C${s+6} ${e-70} ${s+8} ${e-30} ${s+6} ${e+2}Q${s+22} ${e+6} ${s+36} ${e+3}C${s+32} ${e-40} ${s+24} ${e-80} ${s+14} ${e-112}Z`
    }), h.jsx("path", {
      className: "ic-pen ic-pen--fine",
      d: `M${s-18} ${e-78}C${s-24} ${e-50} ${s-28} ${e-26} ${s-30} ${e-4}M${s-4} ${e-60}C${s-6} ${e-40} ${s-8} ${e-20} ${s-8} ${e-2}M${s+16} ${e-70}C${s+20} ${e-46} ${s+22} ${e-24} ${s+22} ${e}`
    }), h.jsx("rect", {
      className: "ic-f-mesa-shade",
      x: s - 13,
      y: e - 108,
      width: "28",
      height: "40",
      rx: "6"
    }), h.jsx("path", {
      className: "ic-pen ic-pen--fine",
      d: `M${s-13} ${e-90}h28M${s+1} ${e-108}v40`
    }), h.jsx("circle", {
      className: "ic-f-dome",
      cx: s,
      cy: e - 122,
      r: "11"
    }), h.jsx("ellipse", {
      className: "ic-f-dome-shade",
      cx: s,
      cy: e - 130,
      rx: "35",
      ry: "8.5"
    }), h.jsx("path", {
      className: "ic-f-dome-shade",
      d: `M${s-15} ${e-132}C${s-8} ${e-150} ${s} ${e-166} ${s+7} ${e-178}C${s+10} ${e-160} ${s+13} ${e-146} ${s+16} ${e-132}Z`
    })]
  })
}
const Eo = ia(40, 470, Ae - 6, 150, 5),
  Ho = ia(980, 1560, Ae - 4, 120, 9);

function Co() {
  return h.jsxs("svg", {
    className: "ic-cover__view",
    viewBox: "0 0 1600 900",
    preserveAspectRatio: "xMidYMid slice",
    children: [h.jsxs("defs", {
      children: [h.jsxs("linearGradient", {
        id: "ic-cover-sky",
        x1: "0",
        y1: "0",
        x2: "0",
        y2: "1",
        children: [h.jsx("stop", {
          offset: "0",
          className: "ic-stop--top"
        }), h.jsx("stop", {
          offset: "0.5",
          className: "ic-stop--sky"
        }), h.jsx("stop", {
          offset: "0.86",
          className: "ic-stop--horizon"
        })]
      }), h.jsx("pattern", {
        id: "ic-cover-hatch",
        width: "6.5",
        height: "6.5",
        patternUnits: "userSpaceOnUse",
        patternTransform: "rotate(62)",
        children: h.jsx("line", {
          x1: "0",
          y1: "0",
          x2: "0",
          y2: "6.5",
          className: "ic-hatch"
        })
      }), h.jsx("clipPath", {
        id: "ic-cover-globe",
        children: h.jsx("circle", {
          cx: "1180",
          cy: "214",
          r: "118"
        })
      })]
    }), h.jsx("rect", {
      className: "ic-cover__sky",
      x: "0",
      y: "0",
      width: "1600",
      height: "640"
    }), h.jsx("path", {
      className: "ic-air",
      d: To
    }), h.jsx("path", {
      className: "ic-dots ic-dots--sky",
      d: No
    }), h.jsxs("g", {
      className: "ic-cover__planet",
      children: [h.jsxs("g", {
        transform: "rotate(-17 1180 214)",
        children: [h.jsx("ellipse", {
          className: "ic-ring ic-ring--edge",
          cx: "1180",
          cy: "214",
          rx: "232",
          ry: "52"
        }), h.jsx("ellipse", {
          className: "ic-ring",
          cx: "1180",
          cy: "214",
          rx: "232",
          ry: "52"
        }), h.jsx("ellipse", {
          className: "ic-ring ic-ring--gap",
          cx: "1180",
          cy: "214",
          rx: "226",
          ry: "50"
        })]
      }), h.jsx("circle", {
        className: "ic-f-moon",
        cx: "1180",
        cy: "214",
        r: "118"
      }), h.jsx("g", {
        clipPath: "url(#ic-cover-globe)",
        transform: "rotate(-17 1180 214)",
        children: [-84, -46, -12, 26, 58, 92].map((s, e) => h.jsx("ellipse", {
          className: "ic-band",
          cx: "1180",
          cy: 214 + s - 26,
          rx: "150",
          ry: "38",
          strokeWidth: e % 2 ? 9 : 17
        }, e))
      }), h.jsx("path", {
        className: "ic-f-moon-shade ic-none",
        d: "M1180 96A118 118 0 0 1 1180 332A84 118 0 0 0 1180 96Z"
      }), h.jsx("path", {
        className: "ic-hatch-fill ic-none",
        d: "M1180 96A118 118 0 0 1 1180 332A100 118 0 0 0 1180 96Z"
      }), h.jsx("circle", {
        className: "ic-pen ic-pen--bold",
        cx: "1180",
        cy: "214",
        r: "118"
      }), h.jsxs("g", {
        transform: "rotate(-17 1180 214)",
        children: [h.jsx("path", {
          className: "ic-ring ic-ring--edge",
          d: "M948 214A232 52 0 0 0 1412 214"
        }), h.jsx("path", {
          className: "ic-ring",
          d: "M948 214A232 52 0 0 0 1412 214"
        }), h.jsx("path", {
          className: "ic-ring ic-ring--gap",
          d: "M954 214A226 50 0 0 0 1406 214"
        })]
      }), h.jsx("circle", {
        className: "ic-f-moon",
        cx: "962",
        cy: "112",
        r: "27"
      }), h.jsx("path", {
        className: "ic-f-moon-shade ic-none",
        d: "M962 85A27 27 0 0 1 962 139A18 27 0 0 0 962 85Z"
      }), h.jsx("path", {
        className: "ic-pen ic-pen--fine",
        d: "M950 104a5 4 0 1 0 0.1 0M958 122a3.4 2.6 0 1 0 0.1 0"
      })]
    }), h.jsx("path", {
      className: "ic-f-range",
      d: "M0 566V540L46 532L88 541L150 522L196 530L262 516L318 534L402 526L470 540L560 528L640 541L720 530L800 542L905 524L960 536L1040 520L1110 538L1196 528L1270 541L1360 522L1420 534L1500 518L1560 532L1600 526V566Z"
    }), h.jsx(Dt, {
      id: "ic-cloud-a",
      puffs: Eo,
      base: Ae - 6
    }), h.jsx(Dt, {
      id: "ic-cloud-b",
      puffs: Ho,
      base: Ae - 4
    }), h.jsx(bt, {
      x: 1010,
      w: 92,
      h: 74,
      seed: 41
    }), h.jsx(bt, {
      x: 560,
      w: 190,
      h: 150,
      seed: 17
    }), h.jsx(bt, {
      x: 800,
      w: 120,
      h: 104,
      seed: 29
    }), h.jsx("path", {
      className: "ic-f-mesa",
      d: "M664 570L677 150L680 96L683 150L694 570Z"
    }), h.jsx("path", {
      className: "ic-f-mesa-shade ic-none",
      d: "M680 96L683 150L694 570H682Z"
    }), h.jsx("path", {
      className: "ic-pen ic-pen--fine",
      d: "M671 330h18M669 392h21M674 250h11M667 470h25M666 520h27"
    }), h.jsx("ellipse", {
      className: "ic-f-mesa",
      cx: "680",
      cy: "286",
      rx: "13",
      ry: "5"
    }), h.jsx("ellipse", {
      className: "ic-f-mesa",
      cx: "680",
      cy: "356",
      rx: "16",
      ry: "6"
    }), h.jsx("path", {
      className: "ic-f-sand",
      d: "M0 566C260 552 520 578 800 566S1300 550 1600 568V900H0Z"
    }), h.jsx("path", {
      className: "ic-f-sand-light ic-none",
      d: "M120 612C240 596 420 600 520 616C430 632 250 636 120 612ZM860 640C980 620 1180 622 1290 640C1180 664 960 664 860 640ZM520 742C640 716 860 720 960 748C880 782 620 780 520 742Z"
    }), h.jsx("path", {
      className: "ic-f-sand-shade",
      d: "M0 770C200 716 430 730 590 800S860 900 930 900H0Z"
    }), h.jsx("path", {
      className: "ic-hatch-fill ic-none",
      d: "M0 770C200 716 430 730 590 800S860 900 930 900H0Z"
    }), h.jsx("path", {
      className: "ic-f-sand-shade ic-none",
      d: "M1040 596C1180 584 1420 590 1600 606V626C1420 612 1200 606 1040 596Z"
    }), h.jsx("path", {
      className: "ic-pen ic-pen--fine",
      d: gt.strokes
    }), gt.dots.map((s, e) => h.jsx("path", {
      className: `ic-dots ic-dots--${e}`,
      d: s
    }, e)), gt.pebbles.map(([s, e, t], a) => h.jsxs("g", {
      children: [h.jsx("ellipse", {
        className: "ic-f-pebble",
        cx: s,
        cy: e,
        rx: t * 1.7,
        ry: t
      }), h.jsx("path", {
        className: "ic-f-pebble-shade ic-none",
        d: `M${x(s-t*1.7)} ${x(e)}A${x(t*1.7)} ${x(t)} 0 0 0 ${x(s+t*1.7)} ${x(e)}Z`
      })]
    }, a)), h.jsx("path", {
      className: "ic-f-dome",
      d: "M1380 640A52 44 0 0 1 1484 640Z"
    }), h.jsx("path", {
      className: "ic-f-dome-shade ic-none",
      d: "M1444 600A52 44 0 0 1 1484 640H1450Z"
    }), h.jsx("path", {
      className: "ic-pen ic-pen--fine",
      d: "M1400 640C1404 614 1418 600 1432 596M1432 596V640M1432 596C1448 602 1458 618 1462 640"
    }), h.jsx("path", {
      className: "ic-staff",
      d: "M1432 596V574"
    }), h.jsx("circle", {
      className: "ic-f-glow",
      cx: "1432",
      cy: "571",
      r: "4.5"
    }), h.jsx("path", {
      className: "ic-staff",
      d: "M1294 628V470"
    }), h.jsx("ellipse", {
      className: "ic-f-dome",
      cx: "1294",
      cy: "520",
      rx: "22",
      ry: "5"
    }), h.jsx("ellipse", {
      className: "ic-f-dome",
      cx: "1294",
      cy: "494",
      rx: "13",
      ry: "4"
    }), h.jsx("ellipse", {
      className: "ic-f-dome-shade",
      cx: "1294",
      cy: "507",
      rx: "7",
      ry: "10"
    }), h.jsx("circle", {
      className: "ic-f-glow ic-cover__lamp",
      cx: "1294",
      cy: "466",
      r: "5"
    }), h.jsx(Io, {
      x: 880,
      y: 660
    }), h.jsx(qo, {
      x: 300,
      y: 712,
      h: 300,
      r: 50
    }), h.jsx(Ws, {
      x: 128,
      y: 842,
      long: 120,
      wide: 30,
      turn: -24
    }), h.jsx(Ws, {
      x: 204,
      y: 850,
      long: 96,
      wide: 26,
      turn: 22
    }), h.jsx(Ws, {
      x: 164,
      y: 856,
      long: 190,
      wide: 40,
      turn: -3
    }), h.jsx(Ws, {
      x: 112,
      y: 862,
      long: 64,
      wide: 22,
      turn: -52
    }), h.jsx(Ws, {
      x: 222,
      y: 866,
      long: 58,
      wide: 20,
      turn: 48
    }), h.jsx("g", {
      className: "ic-cover__craft",
      children: h.jsxs("g", {
        transform: "translate(318 236) rotate(-6)",
        children: [h.jsx("circle", {
          className: "ic-f-cloud",
          cx: "-176",
          cy: "9",
          r: "7"
        }), h.jsx("circle", {
          className: "ic-f-cloud",
          cx: "-150",
          cy: "8",
          r: "10"
        }), h.jsx("circle", {
          className: "ic-f-cloud",
          cx: "-118",
          cy: "6",
          r: "14"
        }), h.jsx("circle", {
          className: "ic-f-cloud",
          cx: "-80",
          cy: "4",
          r: "18"
        }), h.jsx("path", {
          className: "ic-f-craft",
          d: "M-30 6L44 6L12 36L-42 36Z"
        }), h.jsx("path", {
          className: "ic-f-craft",
          d: "M-54 -4L-80 -34L-46 -30L-26 -8Z"
        }), h.jsx("ellipse", {
          className: "ic-f-craft",
          cx: "0",
          cy: "0",
          rx: "76",
          ry: "21"
        }), h.jsx("path", {
          className: "ic-f-craft-shade",
          d: "M-76 0A76 21 0 0 0 76 0Z"
        }), h.jsx("path", {
          className: "ic-pen ic-pen--fine",
          d: "M-40 -17V17M-8 -21V21M30 -19V19M-70 4H70"
        }), h.jsx("ellipse", {
          className: "ic-f-glass",
          cx: "24",
          cy: "-13",
          rx: "27",
          ry: "13"
        }), h.jsx("path", {
          className: "ic-glint",
          d: "M10 -20L20 -8M20 -22L26 -14"
        }), h.jsx("circle", {
          className: "ic-f-glow",
          cx: "-70",
          cy: "4",
          r: "6.5"
        })]
      })
    }), h.jsx("path", {
      className: "ic-pen ic-pen--fine",
      d: "M700 250q7 -8 12 0q5 -8 12 0M748 232q6 -7 10 0q4 -7 10 0M664 222q5 -6 9 0q4 -6 9 0M790 262q5 -6 9 0q4 -6 9 0M730 196q4 -5 7 0q3 -5 7 0"
    }), h.jsx(Lo, {
      x: 1236,
      y: 822
    })]
  })
}
const ca = [
  ["--ic-paper", "paper"],
  ["--ic-ink", "ink"],
  ["--ic-sky-top", "skyTop"],
  ["--ic-sky", "sky"],
  ["--ic-horizon", "horizon"],
  ["--ic-cloud", "cloud"],
  ["--ic-cloud-shade", "cloudShade"],
  ["--ic-moon", "moon"],
  ["--ic-moon-shade", "moonShade"],
  ["--ic-sand", "sand"],
  ["--ic-sand-warm", "sandWarm"],
  ["--ic-sand-shade", "sandShade"],
  ["--ic-stipple", "stipple"],
  ["--ic-mesa", "mesa"],
  ["--ic-mesa-shade", "mesaShade"],
  ["--ic-haze", "haze"],
  ["--ic-craft", "craft"],
  ["--ic-craft-shade", "craftShade"],
  ["--ic-glass", "glass"],
  ["--ic-glow", "glow"],
  ["--ic-dome", "dome"],
  ["--ic-dome-shade", "domeShade"],
  ["--ic-rock", "rock"],
  ["--ic-rock-shade", "rockShade"],
  ["--ic-glint", "glint"],
  ["--ic-crystal", "crystal"],
  ["--ic-crystal-shade", "crystalShade"],
  ["--ic-bone", "bone"],
  ["--ic-bone-shade", "boneShade"],
  ["--ic-cloak", "cloak"],
  ["--ic-cloak-shade", "cloakShade"]
];

function Po(s, e, t = 4.5) {
  const a = Kt(e);
  let o = Kt(s);
  const [n, d, c] = Ao(o);
  for (let m = n; Bo(o, a) < t && m > 0; m -= .01)
    for (let I = 1; I > 0 && (o = Oo([m, d * I, c * I]), !o.every(R => R >= -1e-4 && R <= 1 + 1e-4)); I -= .02);
  return Vo(o)
}
const Kt = s => [1, 3, 5].map(e => {
    const t = parseInt(s.slice(e, e + 2), 16) / 255;
    return t <= .04045 ? t / 12.92 : ((t + .055) / 1.055) ** 2.4
  }),
  Vo = s => "#" + s.map(e => {
    const t = Math.min(1, Math.max(0, e)),
      a = t <= .0031308 ? 12.92 * t : 1.055 * t ** (1 / 2.4) - .055;
    return Math.round(a * 255).toString(16).padStart(2, "0")
  }).join(""),
  Bo = (s, e) => {
    const t = ([n, d, c]) => .2126 * n + .7152 * d + .0722 * c,
      [a, o] = [t(s), t(e)];
    return (Math.max(a, o) + .05) / (Math.min(a, o) + .05)
  },
  Ao = ([s, e, t]) => {
    const a = Math.cbrt(.4122214708 * s + .5363325363 * e + .0514459929 * t),
      o = Math.cbrt(.2119034982 * s + .6806995451 * e + .1073969566 * t),
      n = Math.cbrt(.0883024619 * s + .2817188376 * e + .6299787005 * t);
    return [.2104542553 * a + .793617785 * o - .0040720468 * n, 1.9779984951 * a - 2.428592205 * o + .4505937099 * n, .0259040371 * a + .7827717662 * o - .808675766 * n]
  },
  Oo = ([s, e, t]) => {
    const a = (s + .3963377774 * e + .2158037573 * t) ** 3,
      o = (s - .1055613458 * e - .0638541728 * t) ** 3,
      n = (s - .0894841775 * e - 1.291485548 * t) ** 3;
    return [4.0767416621 * a - 3.3077115913 * o + .2309699292 * n, -1.2684380046 * a + 2.6097574011 * o - .3413193965 * n, -.0041960863 * a - .7034186147 * o + 1.707614701 * n]
  };

function tn(s) {
  const e = document.documentElement;
  for (const [t, a] of ca) e.style.setProperty(t, s[a]);
  e.style.setProperty("--ic-sand-ink", Po(s.sand, s.paper))
}

function an() {
  const s = document.documentElement;
  for (const [e] of ca) s.style.removeProperty(e);
  s.style.removeProperty("--ic-sand-ink")
}

function on() {
  const s = "ic-lettering";
  if (document.getElementById(s)) return;
  const e = document.createElement("link");
  e.id = s, e.rel = "stylesheet", e.href = "https://fonts.googleapis.com/css2?family=Comic+Neue:wght@400;700&display=swap", document.head.appendChild(e)
}

function nn({
  name: s
}) {
  const e = et(s);
  return h.jsxs("svg", {
    viewBox: "0 0 20 20",
    "aria-hidden": "true",
    children: [h.jsx("path", {
      d: "M2 10a8 8 0 0 1 16 0z",
      fill: e.sky,
      stroke: "none"
    }), h.jsx("path", {
      d: "M2 10a8 8 0 0 0 16 0z",
      fill: e.sand,
      stroke: "none"
    }), h.jsx("path", {
      d: "M11 10V6.5h3.5V10z",
      fill: e.mesa,
      stroke: "none"
    }), h.jsx("circle", {
      cx: "6.5",
      cy: "6",
      r: "1.8",
      fill: e.moon,
      stroke: "none"
    }), h.jsx("circle", {
      cx: "10",
      cy: "10",
      r: "8.2",
      strokeWidth: "1.2"
    })]
  })
}

function cn({
  gone: s,
  series: e = "Mœbius strip",
  name: t = "A land after Mœbius"
}) {
  return h.jsx("div", {
    className: `ic-cover${s?" is-gone":""}`,
    "aria-hidden": "true",
    children: h.jsxs("div", {
      className: "ic-cover__panel",
      children: [h.jsx(Co, {}), h.jsxs("div", {
        className: "ic-cover__title",
        children: [h.jsx("span", {
          className: "ic-cover__series",
          children: e
        }), h.jsx("span", {
          className: "ic-cover__name",
          children: t
        })]
      })]
    })
  })
}
const Ro = 2.7,
  Yt = 1.6,
  Wo = .25,
  Zo = .15,
  Xt = .4,
  _o = .15,
  Fo = {
    hull: fe.craft,
    glass: fe.glass,
    metal: fe.mast,
    shell: fe.dome,
    rust: fe.wreck,
    smoke: fe.puff,
    light: fe.glow,
    stone: fe.rock,
    crystal: fe.crystal,
    bone: fe.bone,
    cloth: fe.cloak,
    accent: fe.accent,
    plant: fe.plant,
    hide: fe.hide
  };
class ln {
  constructor(e) {
    F(this, "group", new to);
    F(this, "materials", new Map);
    F(this, "kit", new no(e => this.material(Fo[e])));
    F(this, "crafts", []);
    F(this, "masts", []);
    F(this, "domes", []);
    F(this, "wreck");
    F(this, "barge");
    F(this, "towers", []);
    F(this, "buttes", []);
    F(this, "arch");
    F(this, "crystals", []);
    F(this, "bones");
    F(this, "traveller");
    F(this, "more", new Map);
    F(this, "v", new zs);
    this.group.name = "paper-theatre props";
    const t = (a, o = 0) => {
      const n = this.kit.make(a, o);
      return n.visible = !1, this.group.add(n), n
    };
    for (let a = 0; a < 7; a++) this.crafts.push(t("craft"));
    for (let a = 0; a < 3; a++) this.masts.push(t("mast"));
    for (let a = 0; a < 5; a++) this.domes.push(t("dome"));
    this.wreck = t("wreck"), this.barge = t("barge");
    for (let a = 0; a < 4; a++) this.towers.push(t("rock-tower", a));
    for (let a = 0; a < 2; a++) this.buttes.push(t("butte", a));
    this.arch = t("arch");
    for (let a = 0; a < 3; a++) this.crystals.push(t("crystals", a));
    this.bones = t("bones"), this.traveller = t("traveller"), e.add(this.group)
  }
  all() {
    return this.group.children
  }
  material(e) {
    let t = this.materials.get(e);
    return t || (t = new ao({
      roughness: 1,
      metalness: 0
    }), t.color = new ea().setRGB(e / aa, 0, 1), this.materials.set(e, t)), t
  }
  take(e, t = 0) {
    const a = t % io[e].variants,
      o = `${e}:${a}`;
    let n = this.more.get(o);
    n || this.more.set(o, n = {
      made: [],
      out: 0
    });
    let d = n.made[n.out];
    return d || (d = this.kit.make(e, a), n.made.push(d), this.group.add(d)), n.out++, d.visible = !0, d
  }
  tick(e) {
    this.group.visible && co(this.group, e)
  }
  place(e, t, a, o = []) {
    const n = pt(a * 7919 + 13),
      {
        eye: d,
        ahead: c,
        right: m,
        up: I,
        tanHalf: R,
        aspect: X
      } = e,
      _ = Math.max(200, e.subject),
      se = t.size,
      u = (k, b, p = 60) => k > p && b > p && k < se - p && b < se - p,
      O = (k, b) => t.lake(k, b) || t.river(k, b) < 6,
      v = (k, b) => {
        const p = c.x,
          E = c.z,
          Q = Math.hypot(p, E) || 1,
          U = m.x,
          ce = m.z,
          P = Math.hypot(U, ce) || 1,
          B = b * k * R * X,
          re = d.x + p / Q * k + U / P * B,
          i = d.z + E / Q * k + ce / P * B;
        return {
          x: re,
          z: i,
          y: t.height(re, i)
        }
      };
    this.hide();
    const G = [],
      M = 4 + Math.floor(n() * 3);
    for (let k = 0; k < M; k++) {
      const b = this.crafts[k],
        p = 150 * Math.pow(Math.min(1600, _ * 2.2) / 150, n()),
        E = (n() * 2 - 1) * .85,
        Q = .05 + n() * .6,
        U = this.v.copy(c).addScaledVector(m, E * R * X).addScaledVector(I, Q * R).multiplyScalar(p).add(d);
      if (!u(U.x, U.z, 20)) continue;
      const ce = t.height(U.x, U.z) + t.canopy(U.x, U.z) + 14 + n() * 18;
      U.y = Math.max(U.y, ce);
      const P = Math.min(42, Math.max(10, p * .024)) * (.8 + n() * .45),
        B = n() < .5 ? 1 : -1,
        re = Math.atan2(m.x * B, m.z * B) + (n() - .5) * 1.1;
      b.position.copy(U), b.rotation.set((n() - .5) * .18, re, (n() - .5) * .5, "YXZ"), b.scale.setScalar(P);
      const i = b.getObjectByName("puffs");
      i && (i.visible = n() < .75), b.visible = !0
    }
    const z = 1 + Math.floor(n() * 3);
    for (let k = 0, b = 0; k < z && b < 24; b++) {
      const p = v(_ * (.75 + n() * .6), (n() * 2 - 1) * .75);
      if (!u(p.x, p.z) || O(p.x, p.z)) continue;
      const E = this.masts[k++];
      E.position.set(p.x, p.y - 1, p.z), E.rotation.set(0, n() * Math.PI * 2, 0), E.scale.setScalar(.75 + n() * .7), this.grounded(E, t), E.visible = !0, G.push({
        x: p.x,
        z: p.z,
        r: 10
      })
    }
    const y = 2 + Math.floor(n() * 4);
    for (let k = 0, b = 0; k < y && b < 40; b++) {
      const p = v(180 + n() * _ * 1.3, (n() * 2 - 1) * .9);
      if (!u(p.x, p.z) || O(p.x, p.z) || t.canopy(p.x, p.z) > 1) continue;
      const E = this.domes[k++],
        Q = 5 + n() * 9;
      E.position.set(p.x, p.y - Q * .08, p.z), E.rotation.set(0, n() * Math.PI * 2, 0), E.scale.setScalar(Q), this.grounded(E, t), E.visible = !0, G.push({
        x: p.x,
        z: p.z,
        r: Q * 1.2
      })
    }
    const C = n() < .55;
    if (C)
      for (let k = 0; k < 30; k++) {
        const b = v(260 + n() * 700, (n() * 2 - 1) * .7);
        if (!u(b.x, b.z, 120) || O(b.x, b.z) || t.canopy(b.x, b.z) > 1) continue;
        const p = this.wreck;
        p.position.set(b.x, b.y - 2.5, b.z), p.rotation.set((n() - .5) * .25, n() * Math.PI * 2, .3 + n() * .25, "YXZ"), p.scale.setScalar(.7 + n() * .5), p.visible = !0, G.push({
          x: b.x,
          z: b.z,
          r: 42
        });
        break
      }
    if (n() < .7) {
      const k = 1700 + n() * 1200,
        b = (n() * 2 - 1) * .6,
        p = this.v.copy(c).addScaledVector(m, b * R * X).multiplyScalar(k).add(d);
      if (u(p.x, p.z, 40)) {
        p.y = Math.max(p.y + k * R * (.15 + n() * .3), t.height(p.x, p.z) + 160);
        const E = this.barge;
        E.position.copy(p);
        const Q = n() < .5 ? 1 : -1;
        E.rotation.set(0, Math.atan2(m.x * Q, m.z * Q) + (n() - .5) * .7, 0), E.scale.setScalar(1 + n() * .6), E.visible = !0
      }
    }
    const N = (k, b, p = 60) => u(k, b, p) && !O(k, b);
    this.placeLand(e, t, a, C, v, N, G), this.placeMore(e, t, a, v, N, [...G, ...o])
  }
  hide() {
    for (const e of this.all()) e.visible = !1;
    for (const e of this.more.values()) e.out = 0
  }
  grounded(e, t) {
    const a = this.kit.foot(e),
      {
        lo: o,
        hi: n
      } = ft(a, e, (I, R) => t.height(I, R)),
      d = e.scale.y,
      c = o - a.tall * d * .01,
      m = e.position.y + a.y * d;
    return m > c && (e.position.y -= m - c), n - o
  }
  groundedTall(e, t) {
    const a = this.kit.foot(e),
      {
        lo: o
      } = ft(a, e, (R, X) => t.height(R, X)),
      n = e.scale.y,
      d = e.position.y + a.y * n,
      c = d + a.tall * n,
      m = o - a.tall * n * .01;
    if (d <= m || a.tall <= 0) return;
    const I = (c - m) / a.tall;
    e.scale.y = I, e.position.y = m - a.y * I
  }
  stand(e, t, a, o, n = null) {
    const d = e === "tower" ? this.towers[0] : e === "butte" ? this.buttes[0] : e === "traveller" ? this.traveller : this.wreck;
    d.position.set(...t), d.rotation.set(e === "wreck" ? -.08 : 0, a, e === "wreck" ? .32 : 0, "YXZ"), d.scale.set(...o), d.visible = !0, n && e === "butte" ? this.groundedTall(d, n) : n && e !== "traveller" && this.grounded(d, n)
  }
  standBox(e) {
    const t = e === "tower" ? this.towers[0] : e === "butte" ? this.buttes[0] : e === "traveller" ? this.traveller : this.wreck;
    return t.updateWorldMatrix(!0, !0), new oo().setFromObject(t)
  }
  rimOf(e, t) {
    var c;
    const a = this.buttes[0];
    a.updateMatrixWorld(!0);
    const o = 3 * Math.max(a.scale.x, a.scale.z),
      n = new zs(a.position.x + t[0] * o, e, a.position.z + t[1] * o);
    return ((c = new _t(n, new zs(-t[0], 0, -t[1])).intersectObject(a, !0)[0]) == null ? void 0 : c.point) ?? null
  }
  standOnTop(e, t, a) {
    const o = this.traveller,
      n = this.buttes[0];
    n.updateMatrixWorld(!0), this.stand("traveller", [e.x, e.y, e.z], t, [a, a, a]);
    const d = this.kit.foot(o),
      c = new _t,
      m = new zs(0, -1, 0),
      I = new zs,
      R = n.position.y + n.scale.y * 4 + 1e3,
      X = (u, O) => {
        var v;
        return c.set(I.set(u, R, O), m), ((v = c.intersectObject(n, !0)[0]) == null ? void 0 : v.point.y) ?? -1 / 0
      },
      _ = new zs(n.position.x - e.x, 0, n.position.z - e.z),
      se = _.length();
    _.divideScalar(Math.max(se, 1e-6)), o.scale.set(a * Yt, a, a * Yt);
    for (let u = 0; u <= se; u += .5) {
      o.position.set(e.x + _.x * u, e.y, e.z + _.z * u);
      const {
        lo: O,
        hi: v
      } = ft(d, o, X);
      if (!(v - O > Wo)) return o.scale.setScalar(a), o.position.y = v - d.y * a - .1, o.position.clone()
    }
    return o.scale.setScalar(a), o.visible = !1, null
  }
  placeLand(e, t, a, o, n, d, c) {
    const m = pt(a * 6151 + 29),
      {
        eye: I,
        right: R
      } = e,
      X = Math.max(200, e.subject),
      _ = m() < .5 ? -1 : 1,
      se = (M, z) => t.canopy(M, z) > 1,
      u = 1 + Math.floor(m() * 3),
      O = Math.floor(m() * this.towers.length);
    for (let M = 0, z = 0; M < u && z < 40; z++) {
      const y = X * (.95 + m() * 1.5),
        C = (M % 2 ? -_ : _) * (.28 + m() * .62),
        N = n(y, C);
      if (!d(N.x, N.z, 70)) continue;
      const k = this.towers[(O + M) % this.towers.length],
        b = Math.min(170, Math.max(40, y * .085)) * (.6 + m() * .8),
        p = b * (.5 + m() * .4);
      k.position.set(N.x, N.y - b * .02, N.z), k.rotation.set(0, m() * Math.PI * 2, 0), k.scale.set(p, b, p * (.75 + m() * .5)), !(this.grounded(k, t) > b * Zo) && (M++, k.visible = !0, c.push({
        x: N.x,
        z: N.z,
        r: p * .5
      }))
    }
    const v = m() < .8 ? 1 + Math.floor(m() * 2) : 0;
    for (let M = 0, z = 0; M < v && z < 30; z++) {
      const y = X * (1.6 + m() * 1.6),
        C = (M % 2 ? _ : -_) * (.2 + m() * .7),
        N = n(y, C);
      if (!d(N.x, N.z, 160)) continue;
      const k = this.buttes[M],
        b = Math.min(190, Math.max(60, y * .06)) * (.75 + m() * .5),
        p = b * (1.1 + m() * 1.3);
      if (k.position.set(N.x, N.y - b * .04, N.z), k.rotation.set(0, m() * Math.PI * 2, 0), k.scale.set(p, b, p * (.7 + m() * .5)), this.grounded(k, t) > b * Xt) {
        const E = b * 1.1 / p;
        if (k.position.y = N.y - b * .04, k.scale.x *= E, k.scale.z *= E, this.grounded(k, t) > b * Xt) continue
      }
      M++, k.visible = !0, c.push({
        x: N.x,
        z: N.z,
        r: k.scale.x * .95
      })
    }
    if (m() < .5)
      for (let M = 0; M < 24; M++) {
        const z = X * (.7 + m() * 1.1),
          y = n(z, -_ * (.35 + m() * .5));
        if (!d(y.x, y.z, 90) || se(y.x, y.z)) continue;
        const C = Math.min(70, Math.max(18, z * .035)) * (.8 + m() * .5);
        if (this.arch.position.set(y.x, y.y - C * .12, y.z), this.arch.rotation.set(0, Math.atan2(-R.z, R.x) + (m() - .5) * .9, 0), this.arch.scale.setScalar(C), !(this.grounded(this.arch, t) > C * _o)) {
          this.arch.visible = !0, c.push({
            x: y.x,
            z: y.z,
            r: C * 1.3
          });
          break
        }
      }
    const G = 1 + Math.floor(m() * 3);
    for (let M = 0, z = 0; M < G && z < 40; z++) {
      const y = M === 0 ? 110 + m() * 160 : 200 + m() * Math.max(100, X),
        C = n(y, _ * (M % 2 ? -1 : 1) * (.22 + m() * .6));
      if (!d(C.x, C.z) || se(C.x, C.z)) continue;
      const N = this.crystals[M++],
        k = Math.min(46, Math.max(9, y * .05)) * (.7 + m() * .6);
      N.position.set(C.x, C.y, C.z), N.rotation.set(0, m() * Math.PI * 2, 0), N.scale.setScalar(k), this.grounded(N, t), N.visible = !0, c.push({
        x: C.x,
        z: C.z,
        r: k * .4
      })
    }
    if (!o && m() < .7)
      for (let M = 0; M < 30; M++) {
        const z = n(240 + m() * 600, (m() * 2 - 1) * .7);
        if (!d(z.x, z.z, 120) || se(z.x, z.z)) continue;
        const y = 55 + m() * 45;
        this.bones.position.set(z.x, z.y - y * .05, z.z), this.bones.rotation.set((m() - .5) * .12, m() * Math.PI * 2, (m() - .5) * .3, "YXZ"), this.bones.scale.setScalar(y), this.bones.visible = !0, c.push({
          x: z.x,
          z: z.z,
          r: y * .5
        });
        break
      }
    for (let M = 0; M < 60; M++) {
      const z = 50 + M * 5 + m() * 30,
        y = n(z, -_ * (.2 + m() * .42));
      if (!d(y.x, y.z, 30) || se(y.x, y.z)) continue;
      const C = this.v.set(y.x, y.y, y.z).sub(I),
        N = C.dot(e.ahead);
      if (N < 10) continue;
      const k = C.dot(e.up) / (N * e.tanHalf);
      if (k < -.78 || k > -.05) continue;
      const b = Math.min(4.6, Math.max(Ro, z * .027)),
        p = this.traveller;
      p.position.set(y.x, y.y - b * .02, y.z), p.rotation.set(0, Math.atan2(e.ahead.x, e.ahead.z) + (m() - .5) * .7, 0), p.scale.setScalar(b), this.grounded(p, t), p.visible = !0, c.push({
        x: y.x,
        z: y.z,
        r: 5
      });
      break
    }
  }
  placeMore(e, t, a, o, n, d) {
    const c = pt(a * 3571 + 41),
      {
        eye: m,
        ahead: I,
        right: R,
        up: X,
        tanHalf: _,
        aspect: se
      } = e,
      u = Math.max(200, e.subject),
      O = c() < .5 ? -1 : 1,
      v = (i, r, $) => Math.min($, Math.max(r, i)),
      G = (i, r) => t.canopy(i, r) > 1,
      M = (i, r, $) => d.every(q => Math.hypot(q.x - i, q.z - r) > q.r + $),
      z = (i, r, $) => {
        let q = t.height(i, r),
          T = q;
        for (let W = 0; W < 6; W++) {
          const Z = W / 6 * Math.PI * 2,
            J = t.height(i + Math.sin(Z) * $, r + Math.cos(Z) * $);
          q = Math.min(q, J), T = Math.max(T, J)
        }
        return {
          lo: q,
          hi: T
        }
      },
      y = (i, r) => Math.atan2(m.x - i, m.z - r),
      C = () => {
        const i = c() < .5 ? 1 : -1;
        return Math.atan2(R.x * i, R.z * i)
      },
      N = (i, r, $, q, T, W, Z) => (i.position.set(r, $, q), i.rotation.set(0, T, 0), i.scale.setScalar(W), this.grounded(i, t), Z > 0 && d.push({
        x: r,
        z: q,
        r: Z
      }), i),
      k = (i, r, $, q, T = 26, W = 60) => {
        for (let Z = 0; Z < T; Z++) {
          const J = i(),
            te = o(J, r()),
            ae = $(J);
          if (!n(te.x, te.z, W) || G(te.x, te.z)) continue;
          const xe = this.v.set(te.x, te.y, te.z).sub(m),
            me = xe.dot(I);
          if (me < 10 || xe.dot(X) / (me * _) < -.74 || !M(te.x, te.z, ae)) continue;
          const {
            lo: ve,
            hi: Se
          } = z(te.x, te.z, ae * .7);
          if (!(Se - ve > q)) return {
            ...te,
            d: J,
            lo: ve
          }
        }
        return null
      },
      b = (i, r, $, q = 0) => {
        for (const T of po(i, r)) {
          if (!n(T.x, T.z, 30) || G(T.x, T.z)) continue;
          const W = $(T) * T.scale;
          if (!M(T.x, T.z, W * .6)) continue;
          const Z = z(T.x, T.z, W * .5).lo;
          N(this.take(T.name, T.k), T.x, Z - .1 * T.scale, T.z, T.yaw, T.scale, W)
        }
        q > 0 && d.push({
          x: r.x,
          z: r.z,
          r: q * r.scale
        })
      },
      p = (i, r, $) => this.v.copy(I).addScaledVector(R, r * _ * se).addScaledVector(X, $ * _).multiplyScalar(i).add(m),
      E = (i, r, $) => i > $ && r > $ && i < t.size - $ && r < t.size - $,
      Q = c();
    if (Q < .4) {
      const i = k(() => Math.max(230, u * (.5 + c() * .6)), () => O * (.1 + c() * .5), r => 34 * v(r * .0032, 1.3, 3), 26);
      i && b(lo(a), {
        x: i.x,
        z: i.z,
        yaw: y(i.x, i.z) + (c() - .5) * 1.2,
        scale: v(i.d * .0032, 1.3, 3)
      }, r => r.name === "pod-house" ? 5 : r.name === "banner" ? 1 : 7, 44)
    } else if (Q < .6) {
      const i = k(() => 110 + c() * 200, () => O * (.1 + c() * .55), r => 16 * v(r * .011, 1.4, 3), 12);
      i && b(ro(a), {
        x: i.x,
        z: i.z,
        yaw: y(i.x, i.z) + (c() - .5) * .8,
        scale: v(i.d * .011, 1.4, 3)
      }, r => r.name === "tent" ? 3.6 : 1.5, 20)
    } else if (Q < .74) {
      const i = k(() => u * (.9 + c() * .9), () => O * (.1 + c() * .6), r => 44 * v(r * .0013, .8, 2.2), 14, 30, 110);
      if (i) {
        const r = v(i.d * .0013, .8, 2.2);
        N(this.take("bubble-habitat"), i.x, i.lo - 1.5 * r, i.z, y(i.x, i.z) + (c() - .5) * 1.4, r, 46 * r)
      }
    } else if (Q < .88) {
      const i = Math.max(160, u * (.4 + c() * .5)),
        r = o(i, O * (.1 + c() * .5)),
        $ = v(i * .004, 1.2, 3),
        q = 2 + Math.floor(c() * 3);
      for (let T = 0, W = 0; T < q && W < 24; W++) {
        const Z = c() * Math.PI * 2,
          J = T === 0 ? 0 : (16 + c() * 24) * $,
          te = r.x + Math.sin(Z) * J,
          ae = r.z + Math.cos(Z) * J;
        !E(te, ae, 60) || G(te, ae) || !M(te, ae, 7 * $) || N(this.take("stilt-pod", T++), te, z(te, ae, 6 * $).lo - .4 * $, ae, y(te, ae) + (c() - .5) * 2, $ * (.85 + c() * .3), 8 * $)
      }
    }
    const U = c(),
      ce = () => -O * (.12 + c() * .6);
    if (U < .14) {
      const i = k(() => u * (1.1 + c() * 1.2), ce, r => 30 * v(r * .001, .6, 1.6), 20, 30, 110);
      if (i) {
        const r = v(i.d * .001, .6, 1.6);
        N(this.take("colossus"), i.x, i.lo - 2 * r, i.z, y(i.x, i.z) + (c() - .5) * 1.1, r, 32 * r)
      }
    } else if (U < .26) {
      const i = k(() => 200 + c() * 500, ce, r => 34 * v(r * .0022, .6, 1.6), 16);
      if (i) {
        const r = v(i.d * .0022, .6, 1.6);
        N(this.take("colossus-head"), i.x, i.lo - 1.5 * r, i.z, y(i.x, i.z) + (c() - .5) * 1.6, r, 36 * r)
      }
    } else if (U < .4) {
      const i = k(() => u * (1.2 + c() * 1.3), ce, r => 52 * v(r * .0011, .7, 1.8), 22, 30, 130);
      if (i) {
        const r = v(i.d * .0011, .7, 1.8);
        N(this.take("ziggurat", Math.floor(c() * 3)), i.x, i.lo - 2 * r, i.z, y(i.x, i.z) + (c() - .5) * 1.3, r, 58 * r)
      }
    } else if (U < .54) {
      const i = k(() => u * (.8 + c()), ce, r => 30 * v(r * .0013, .6, 1.6), 14, 30, 90);
      if (i) {
        const r = v(i.d * .0013, .6, 1.6);
        N(this.take("ring-gate"), i.x, i.lo - 1.2 * r, i.z, y(i.x, i.z) + (c() - .5) * 1.1, r, 30 * r)
      }
    } else if (U < .66) {
      const i = k(() => 180 + c() * 400, ce, r => 30 * v(r * .003, .8, 2), 10);
      if (i) {
        const r = v(i.d * .003, .8, 2);
        N(this.take("stone-ring", Math.floor(c() * 3)), i.x, i.lo - .3 * r, i.z, c() * Math.PI * 2, r, 30 * r)
      }
    } else if (U < .8) {
      const i = k(() => u * (.6 + c() * .8), ce, r => 20 * v(r * .0022, .9, 2.2), 18);
      i && b(ho(a), {
        x: i.x,
        z: i.z,
        yaw: y(i.x, i.z) + (c() - .5) * .9,
        scale: v(i.d * .0022, .9, 2.2)
      }, () => 5)
    }
    const P = c();
    if (P < .3) {
      const i = O * (.45 + c() * .4),
        r = o(170 + c() * 180, i),
        $ = o(u * 2.6 + 600, -i * (.2 + c() * .6)),
        q = Math.hypot($.x - r.x, $.z - r.z) || 1,
        T = ($.x - r.x) / q,
        W = ($.z - r.z) / q,
        Z = 120 + c() * 50,
        J = 1.3 + c() * .7,
        te = 5 + Math.floor(c() * 4);
      for (let ae = 0; ae < te; ae++) {
        const xe = r.x + T * Z * ae,
          me = r.z + W * Z * ae;
        !n(xe, me, 40) || !M(xe, me, 6 * J) || N(this.take("pylon"), xe, z(xe, me, 3 * J).lo - .5 * J, me, Math.atan2(T, W), J, 5 * J)
      }
    } else if (P < .5) {
      const i = O * (.3 + c() * .5),
        r = 1.2 + c() * .5,
        $ = k(() => 260 + c() * 260, () => i, () => 16 * r, 10, 12);
      if ($) {
        const q = o(u * 2.4 + 500, -i * (.3 + c() * .6)),
          T = Math.hypot(q.x - $.x, q.z - $.z) || 1,
          W = (q.x - $.x) / T,
          Z = (q.z - $.z) / T,
          J = Math.atan2(W, Z),
          te = N(this.take("pump-house", Math.floor(c() * 3)), $.x, $.lo - .3 * r, $.z, J, r, 16 * r),
          ae = go * r,
          xe = 5 + Math.floor(c() * 5);
        let me = 9.6 * r,
          ve = te.position.y;
        for (let Se = 0; Se < xe; Se++) {
          const we = $.x + W * (me + ae),
            je = $.z + Z * (me + ae),
            Ee = Se === xe - 1 || !n(we + W * ae, je + Z * ae, 40);
          if (!n(we, je, 40)) break;
          const ye = t.height(we, je),
            qe = this.take("pipe-run", Ee ? 1 : 0);
          if (qe.position.set($.x + W * (me + ae / 2), (ve + ye) / 2, $.z + Z * (me + ae / 2)), qe.rotation.set(-Math.atan2(ye - ve, ae), J, 0, "YXZ"), qe.scale.setScalar(r), d.push({
              x: qe.position.x,
              z: qe.position.z,
              r: ae * .5
            }), me += ae, ve = ye, Ee) break
        }
      }
    } else if (P < .65) {
      const i = 1 + Math.floor(c() * 2);
      for (let r = 0; r < i; r++) {
        const $ = k(() => u * (.5 + c() * .8), () => O * (c() * 2 - 1) * .7, T => 12 * v(T * .0025, 1, 2.6), 10);
        if (!$) continue;
        const q = v($.d * .0025, 1, 2.6);
        N(this.take("dish"), $.x, $.lo - .4 * q, $.z, c() * Math.PI * 2, q, 12 * q)
      }
    } else if (P < .8) {
      const i = k(() => Math.max(220, u * (.45 + c() * .6)), () => -O * (.1 + c() * .6), r => 20 * v(r * .0022, .9, 2.2), 12);
      if (i) {
        const r = v(i.d * .0022, .9, 2.2),
          $ = N(this.take("landing-pad"), i.x, i.lo - .6 * r, i.z, c() * Math.PI * 2, r, 20 * r),
          q = this.take("craft"),
          T = 15 * r;
        q.position.set(i.x, $.position.y + uo * r + T * .16, i.z), q.rotation.set(0, c() * Math.PI * 2, 0), q.scale.setScalar(T);
        const W = q.getObjectByName("puffs");
        W && (W.visible = !1)
      }
    }
    if (c() < .5) {
      const i = 1 + Math.floor(c() * 3);
      for (let r = 0; r < i; r++) {
        const $ = u * (.8 + c() * 1.6),
          q = p($, (c() * 2 - 1) * .8, .1 + c() * .5);
        if (!E(q.x, q.z, 30)) continue;
        const T = v($ * .0011, .5, 1.8) * (.7 + c() * .6),
          W = t.height(q.x, q.z) + t.canopy(q.x, q.z) + 100 * T,
          Z = this.take("floating-rock", (a + r) % 4);
        Z.position.set(q.x, Math.max(q.y, W), q.z), Z.rotation.set(0, c() * Math.PI * 2, 0), Z.scale.setScalar(T)
      }
    }
    if (c() < .4) {
      const i = 500 + c() * 900,
        r = p(i, (c() * 2 - 1) * .7, .2 + c() * .45);
      if (E(r.x, r.z, 30)) {
        const $ = this.take("airship"),
          q = t.height(r.x, r.z) + t.canopy(r.x, r.z) + 70;
        $.position.set(r.x, Math.max(r.y, q), r.z), $.rotation.set(0, C() + (c() - .5) * .9, 0), $.scale.setScalar(v(i * .0011, .5, 1.4))
      }
    }
    if (c() < .45) {
      const i = 70 + c() * 130,
        r = o(i, (c() * 2 - 1) * .6);
      if (E(r.x, r.z, 30)) {
        const $ = this.take("skiff", Math.floor(c() * 4));
        $.position.set(r.x, r.y + t.canopy(r.x, r.z) + 5 + c() * 8, r.z), $.rotation.set((c() - .5) * .1, C() + (c() - .5) * .8, (c() - .5) * .3, "YXZ"), $.scale.setScalar(v(i * .013, 1.2, 2.6))
      }
    }
    if (c() < .45) {
      const i = k(() => Math.max(1400, u * (2.2 + c() * 1.6)), () => (c() * 2 - 1) * .7, r => 170 * v(r * 32e-5, .5, 1.1), 60, 30, 200);
      if (i) {
        const r = v(i.d * 32e-5, .5, 1.1);
        N(this.take("spire-city", a % 4), i.x, i.lo - 6 * r, i.z, c() * Math.PI * 2, r, 170 * r)
      }
    }
    if (c() < .55) {
      const i = k(() => 80 + c() * 160, () => O * (.05 + c() * .5), () => 10, 9, 20, 30);
      i && b(mo(a), {
        x: i.x,
        z: i.z,
        yaw: C() + (c() - .5) * .7,
        scale: v(i.d * .014, 1.3, 2.6)
      }, () => 2.2)
    }
    if (c() < .35) {
      const i = k(() => 220 + c() * 500, () => (c() * 2 - 1) * .75, r => 8 * v(r * .0035, 1, 2.6), 14);
      if (i) {
        const r = v(i.d * .0035, 1, 2.6);
        N(this.take("walker", Math.floor(c() * 3)), i.x, i.y - .1 * r, i.z, C() + (c() - .5) * .9, r, 8 * r)
      }
    }
    const B = 2 + Math.floor(c() * 3);
    for (let i = 0; i < B; i++) {
      const r = k(() => 60 + c() * c() * 600, () => (c() * 2 - 1) * .85, $ => 10 * v($ * .0075, 1, 3.4), 30, 12, 30);
      r && b(fo(a * 7 + i), {
        x: r.x,
        z: r.z,
        yaw: c() * 6.3,
        scale: v(r.d * .0075, 1, 3.4)
      }, () => 1.6)
    }
    const re = 1 + Math.floor(c() * 2);
    for (let i = 0; i < re; i++) {
      const r = k(() => 45 + c() * 90, () => (c() * 2 - 1) * .6, () => 3, 6, 12, 30);
      if (!r) continue;
      const $ = v(r.d * .02, 1, 2.4);
      N(this.take("cairn", Math.floor(c() * 5)), r.x, r.y - .1 * $, r.z, c() * 6.3, $, 2 * $)
    }
  }
  dispose() {
    this.group.removeFromParent(), this.kit.dispose();
    for (const e of this.materials.values()) e.dispose()
  }
}
const xt = Math.PI / 180;

function Go() {
  return {
    after: 15,
    look: 5,
    back: 3.5,
    inside: 11,
    move: "orbit",
    orbit: 70,
    climb: 4,
    closer: .15,
    pan: 50,
    glide: .3,
    rise: .12,
    peer: 12,
    lean: .22,
    tiles: !0
  }
}

function Uo(s, e) {
  return {
    next: "to the next view",
    look: "peering into the box",
    in: "stepping in",
    move: e.move === "orbit" ? "round the place" : "panning across the land",
    out: "back to the box",
    back: "drawing back",
    tile: "into another panel"
  } [s]
}
const wt = s => {
  const e = Hs.clamp(s, 0, 1);
  return e * e * e * (e * (e * 6 - 15) + 10)
};
class rn {
  constructor(e) {
    F(this, "settings", Go());
    F(this, "on", !1);
    F(this, "beat", "next");
    F(this, "t", 0);
    F(this, "eye", null);
    F(this, "quiet", 0);
    F(this, "stopped", null);
    F(this, "may", () => !0);
    F(this, "onChange", () => {});
    F(this, "side", 1);
    F(this, "asked", !1);
    F(this, "inTile", !1);
    F(this, "kept", null);
    this.stage = e
  }
  start() {
    var o, n;
    if (this.on || !this.stage.ready) return;
    const e = this.stage,
      t = this.kept;
    this.kept = null, this.on = !0, this.stopped = null, this.asked = !1;
    const a = (o = e.within) == null ? void 0 : o.phase;
    this.inTile = !!((n = e.within) != null && n.visit), a === "in" ? this.go("in") : a === "closing" ? this.go("in") : a ? this.go("out") : e.changing ? (this.go("next"), this.asked = !0) : t && t.at === e.at && t.beat === "look" ? this.go("look") : t && t.at === e.at && t.beat === "back" ? this.go("back") : this.go("next"), this.eye = this.eyeOf(this.beat, 0), this.onChange()
  }
  stop(e = "asked") {
    this.quiet = 0, this.on && (this.on = !1, this.stopped = e, this.kept = e === "hand" ? {
      beat: this.beat,
      at: this.stage.at
    } : null, this.eye = null, this.stage.stopMove(), this.onChange())
  }
  toggle() {
    this.on ? this.stop("asked") : this.start()
  }
  touched() {
    this.quiet = 0, this.on && this.stop("hand")
  }
  go(e) {
    this.beat = e, this.t = 0, this.asked = !1
  }
  update(e) {
    var o;
    const t = this.settings,
      a = this.stage;
    if (!this.on) {
      a.ready && (this.quiet += e), t.after > 0 && this.quiet >= t.after && a.ready && this.may() && this.start();
      return
    }
    switch (this.t += Math.min(e, 1 / 20), this.beat) {
      case "next":
        this.asked ? a.changing || this.go("look") : a.canChange && (a.next(), this.asked = !0);
        break;
      case "look":
        this.t >= t.look && a.canStep && (a.stepIn(), this.go("in"));
        break;
      case "in":
        if (!a.within) this.go("look");
        else if (a.inLand) {
          const n = t.move === "orbit",
            d = this.side * (n ? t.orbit : t.pan) * xt;
          this.side = -this.side, n ? a.orbitAbout(t.inside, d, t.closer, t.climb * xt) : a.panAbout(t.inside, d, t.glide, t.rise), this.go("move")
        }
        break;
      case "move":
        a.within ? !a.moving && a.inLand && (a.stepOut(), this.go("out")) : this.go("back");
        break;
      case "out":
        a.within ? a.within.phase === "in" && !this.asked && (a.stepOut(), this.asked = !0) : this.go("back");
        break;
      case "back":
        if (this.t < t.back) break;
        !this.inTile && t.tiles ? this.go("tile") : (this.inTile = !1, this.go("next"));
        break;
      case "tile":
        if (this.asked)((o = a.within) == null ? void 0 : o.phase) === "in" ? this.go("in") : a.within || this.go("next");
        else {
          if (!a.canStep) break;
          a.enterTile() ? (this.inTile = !0, this.asked = !0) : this.go("next")
        }
        break
    }
    this.eye = this.eyeOf(this.beat, this.t)
  }
  eyeOf(e, t) {
    const a = this.settings,
      o = a.peer * xt,
      n = -a.lean;
    switch (e) {
      case "next":
      case "tile":
        return {
          yaw: 0, pitch: 0, lean: n
        };
      case "look": {
        const d = Hs.clamp(t / Math.max(.5, a.look), 0, 1);
        return {
          yaw: -o * Math.cos(Math.PI * wt(d)),
          pitch: o * .4 * Math.sin(Math.PI * d),
          lean: Hs.lerp(n, a.lean, wt(d))
        }
      }
      case "in":
      case "move":
        return {
          yaw: o, pitch: 0, lean: a.lean
        };
      case "out":
        return {
          yaw: o * .6, pitch: 0, lean: 0
        };
      case "back": {
        const d = Hs.clamp(t / Math.max(.5, a.back), 0, 1),
          c = wt(d);
        return {
          yaw: Hs.lerp(o * .6, -o * .5, c),
          pitch: o * .3 * Math.sin(Math.PI * d),
          lean: Hs.lerp(0, n * .5, c)
        }
      }
    }
  }
}
const Do = [{
  id: "theatre",
  title: "Theatre",
  hint: "The box, the sheets, peering round, the tour, the views, inside the land"
}, {
  id: "print",
  title: "Print",
  hint: "The palette, the shade and the pen, the lines, the haze, the sky"
}, {
  id: "pigments",
  title: "Pigments",
  hint: "Each colour (its default the palette’s)"
}, {
  id: "land",
  title: "Land",
  hint: "The hour, the settling"
}];

function dn(s, e) {
  const t = s.theatre,
    a = s.box,
    o = bo({
      title: "Mœbius strip",
      store: "codevember-paper-theatre-panel",
      accent: "#e07a48",
      first: "closed",
      tabs: Do,
      gear: "always",
      screenshot: () => s.screenshot(),
      linkParams: () => ({
        seed: String(s.seed),
        view: String(s.at)
      }),
      onChange: e
    });
  o.section("theatre", "Box", !0).bind(t, "spread", {
    range: {
      min: 0,
      max: 1,
      step: .01
    },
    doc: "How far the sheets stand apart (0: flat at the back, the print as it was; 1: as far as the box is deep)."
  }).bind(t, "depth", {
    range: {
      min: .2,
      max: 2.5,
      step: .05
    },
    doc: "How deep the box is, × how far its opening is from where the view was cut."
  }).bind(t, "frame", {
    label: "panel’s share",
    range: {
      min: .4,
      max: 1,
      step: .01
    },
    doc: "How much of the screen the panel fills once open (1: all of it, the parallax within; less: the panel on its page, with the blue lines round it). It stays in the middle, facing; only the eye moves."
  }).bind(t, "underPointer", {
    label: "alive under the pointer",
    doc: "On a computer, the sheets part and the eye moves only while the pointer’s over the panel (and on the tour); elsewhere it lies flat, the print. Off: it drifts of itself, as on a phone."
  }).bind(t, "drift", {
    range: {
      min: 0,
      max: 20,
      step: .5
    },
    doc: "How far (°) the eye drifts of itself either side of face on, so the near sheets slide across the far ones (0: none)."
  }).bind(t, "driftOver", {
    label: "drift up and down",
    range: {
      min: 0,
      max: 12,
      step: .5
    },
    doc: "How far (°) it drifts up and down as it goes: a slow figure of eight."
  }).bind(t, "driftEvery", {
    label: "a round takes",
    range: {
      min: 4,
      max: 60,
      step: .5
    },
    doc: "Seconds a round of the drift takes."
  }).bind(t, "over", {
    range: {
      min: -5,
      max: 12,
      step: .5
    },
    doc: "How far over the sheets (°) it looks in from, once open."
  }).bind(t, "rest", {
    label: "drifts again after",
    range: {
      min: 1,
      max: 30,
      step: .5
    },
    doc: "Seconds without a touch before the eye eases back and drifts of itself again (never inside the land)."
  }), o.section("theatre", "Peering round").bind(t, "peer", {
    label: "either way",
    range: {
      min: 0,
      max: 45,
      step: 1
    },
    doc: "How far (°) the pointer, a drag or turning the phone peers round the box, either way."
  }).bind(t, "peerOver", {
    label: "over the top",
    range: {
      min: 0,
      max: 30,
      step: 1
    },
    doc: "How far (°) it rises to look over the top of the sheets."
  }).bind(t, "peerUnder", {
    label: "under",
    range: {
      min: 0,
      max: 15,
      step: 1
    },
    doc: "How far (°) it goes down, under where the view was cut."
  }).bind(t, "tilt", {
    label: "phone’s tilt",
    range: {
      min: 0,
      max: 4,
      step: .05
    },
    doc: "How much turning the phone in the hand peers round (× how far it’s turned; 0: not at all). Held still at any angle it comes back to looking straight in, in a few seconds."
  }), o.section("theatre", "Sheets").bind(t, "focus", {
    range: {
      min: 0,
      max: 2,
      step: .05
    },
    doc: "How soft a sheet is for each sheet it stands from the one in focus (mip levels: 0, all sharp), as a miniature’s depth of field. The one in focus is where the place looked at stands."
  }).bind(t, "focusMost", {
    label: "softest",
    range: {
      min: 0,
      max: 5,
      step: .1
    },
    doc: "The softest a sheet is (mip levels)."
  }).uniform(a.shadow, "shadows", {
    min: 0,
    max: .9,
    step: .01
  }, {
    doc: "How dark each sheet is in the shade of the one in front of it."
  }).uniform(a.soft, "shadows’ softness", {
    min: 0,
    max: 7,
    step: .1
  }, {
    doc: "How soft the shadows are (mip levels of the sheet in front)."
  }).uniform(s.print.sheet.rim, "paper rim", {
    min: 0,
    max: 6,
    step: .25
  }, {
    doc: "How wide (px) the paper rim round each cut-out is, shown as the sheets part. Cut again at once."
  }).uniform(a.mount, "panel border", {
    min: 0,
    max: .3,
    step: .005
  }, {
    doc: "How heavy the black border round the box’s opening is (× the opening’s half height), as a comic panel’s."
  }).uniform(a.hatch, "box’s hatching", {
    min: 0,
    max: 1,
    step: .01
  }, {
    doc: "The pen’s strokes in the shadows the sheets throw on one another."
  }).uniform(a.guides, "blue lines", {
    min: 0,
    max: 1,
    step: .01
  }, {
    doc: "The pencil on the page round the panel: its edges carried on across the page in pale blue, and the picture’s vanishing lines."
  }).uniform(a.grain, "paper grain", {
    min: 0,
    max: .3,
    step: .01
  }, {
    doc: "The paper’s grain on the box, its border and the page."
  });
  const n = s.guide,
    d = n.settings;
  return o.section("theatre", "Tour", !0).button("Play the tour", () => n.start()).button("Stop the tour", () => n.stop()).readout("doing", () => n.on ? Uo(n.beat, d) : d.after > 0 ? `stopped: on of itself in ${Math.max(0,Math.ceil(d.after-n.quiet))} s` : "stopped").bind(d, "after", {
    label: "of itself after",
    range: {
      min: 0,
      max: 120,
      step: 1
    },
    doc: "Seconds left alone (no press, scroll, key or pointer moving) before it tours of itself (0: only when played: Tour in the bar, or T). Any touch on the page takes over from it, but for this panel; it carries on from where it was when played again."
  }).bind(d, "look", {
    label: "a look into the box",
    range: {
      min: 1,
      max: 15,
      step: .5
    },
    doc: "Seconds at a view in the box (the eye peering across it, over the top, leaning in) before it steps in."
  }).bind(d, "inside", {
    label: "inside",
    range: {
      min: 2,
      max: 30,
      step: .5
    },
    doc: "Seconds inside the land, the camera going round the place or panning across the land, before it steps out."
  }).bind(d, "move", {
    label: "inside, it",
    choices: {
      "goes round the place": "orbit",
      "pans across": "pan"
    },
    doc: "What the camera does inside the land: goes round the place it looks at (the place stepped into stays in the middle of the picture all the way), or turns across the land from where it stands as it glides on and rises (the first tour’s). Each round the other way, unless that way’s not clear or ends the more shut in."
  }).bind(d, "orbit", {
    label: "goes round",
    range: {
      min: 0,
      max: 180,
      step: 1
    },
    doc: "How far round the place (°) the orbit goes (less, or the other way, where the way round isn’t clear: the eye kept over the ground and the crowns, nothing between it and the place, nothing tall in front of where it ends, as the box is cut from there)."
  }).bind(d, "climb", {
    label: "climbs",
    range: {
      min: 0,
      max: 30,
      step: .5
    },
    doc: "How far (°) the orbit climbs as it goes round, looking down at the place more (6° more where the way round isn’t clear lower)."
  }).bind(d, "closer", {
    label: "comes nearer",
    range: {
      min: 0,
      max: .6,
      step: .01
    },
    doc: "How much nearer the place the orbit comes as it goes round (× the way to it)."
  }).bind(d, "pan", {
    label: "pan turns",
    range: {
      min: 0,
      max: 120,
      step: 1
    },
    doc: "How far round (°) the pan turns (the other way, or less, where the view it would end on has tall land in front: the box is cut from there)."
  }).bind(d, "glide", {
    label: "glides on",
    range: {
      min: 0,
      max: .8,
      step: .01
    },
    doc: "How far on it glides as it pans (× the way to the place), kept clear over the trees’ crowns."
  }).bind(d, "rise", {
    label: "rises",
    range: {
      min: 0,
      max: .4,
      step: .01
    },
    doc: "How high it rises as it pans (× the way to the place, at most 60 m), looking down a little more as it does."
  }).bind(d, "tiles", {
    label: "into another panel",
    doc: "After the panel in the middle, into another of the page’s panels too, at random (never the same one twice running), and round in it as in the middle one; then the next view. (Where the page’s panels are shots of the land: a computer.)"
  }).bind(d, "back", {
    label: "back in the box",
    range: {
      min: .5,
      max: 15,
      step: .5
    },
    doc: "Seconds back in the box after stepping out (the eye peering back the other way, drawing back to see the page) before the next view."
  }).bind(d, "peer", {
    label: "peers across",
    range: {
      min: 0,
      max: 22,
      step: .5
    },
    doc: "How far (°) the eye peers across the box either way as it looks in."
  }).bind(d, "lean", {
    label: "leans in",
    range: {
      min: 0,
      max: .6,
      step: .01
    },
    doc: "How far the eye leans in to the panel before stepping in, and draws back after."
  }), o.section("theatre", "Views", !0).bind(t, "pitch", {
    label: "looked down at",
    range: {
      min: 3,
      max: 25,
      step: .5
    },
    doc: "How steeply (°) each place is looked down at from the ground. From the next view."
  }).bind(t, "props", {
    label: "craft & masts",
    doc: "What’s stood about each view, as in the Incal’s land: flying craft trailing puffs, masts with beacons, domes, a wreck half sunk, a great barge far off. From the next view."
  }).button("Next view", () => s.next()).readout("view", () => {
    const c = s.current;
    return c ? `${s.at+1} of ${s.views.length}: ${c.sight.title}` : ""
  }), o.section("theatre", "The page’s panels").bind(t, "panelsDepth", {
    label: "layers’ depth",
    range: {
      min: 0,
      max: 2,
      step: .05
    },
    doc: "How far apart the layers of the panel under the pointer stand (its near land, far land and sky; the back one this much further off than the front, × the front’s distance; 0: flat)."
  }).bind(t, "panelsPeek", {
    label: "eye moves",
    range: {
      min: 0,
      max: 1.5,
      step: .05
    },
    doc: "How far the eye moves over the panel under the pointer as the pointer moves across it (× how far the pointer is from its middle)."
  }), o.section("theatre", "Inside the land", !0).bind(s.cameraSettings, "inland", {
    label: "kept from the edges",
    range: {
      min: 0,
      max: 1500,
      step: 10
    },
    doc: "How far in from the board’s edges (m) the camera keeps, inside a panel: the eye and the point it looks at stop there (0: anywhere, the point looked at over the board). The page’s other panels are shot this far in and 250 m more, from the next land."
  }), Ko(o, s), yo(o, s), s.onSettle = () => o.refresh(), o.finish(), o
}
const Qt = {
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
  jungle: "jungle",
  jungleShade: "jungle, shade",
  tree: "trees in the open",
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

function Ko(s, e) {
  const t = e.print,
    a = t.look,
    o = {
      get value() {
        return t.style.palette
      },
      set value(c) {
        t.usePalette(c), s.refresh()
      }
    };
  s.section("print", "Palette", !0).bind(o, "value", {
    label: "palette",
    id: "palette",
    base: () => ta(e.seed),
    choices: Object.fromEntries(Object.entries(js).map(([c, m]) => [m.title, c])),
    doc: "The colours, after panels of Mœbius’s Incal: Waste Sands, Suicide Alley, The Sun-Spire, Techno-City Rooftops, Underwater Abodes, The Golden Cavern, The Star-Gateway (a night, with stars). Each seed has its own (the first page’s is Waste Sands); settled anew, the new seed’s comes with it. The swatches in the bar choose too; each colour can be changed after, in Pigments."
  }), s.section("print", "Shade and the pen", !0).uniform(a.shadeBelow, "shade below", {
    min: .1,
    max: 2.5,
    step: .01
  }, {
    doc: "The ground’s light over its colour below which it’s in shade (cast shadows, slopes away from the sun). Higher, more shade."
  }).uniform(a.deepBelow, "deepest", {
    min: .1,
    max: 1,
    step: .01
  }, {
    doc: "How far into the shade (× its threshold) it’s the deepest, cross-hatched."
  }).uniform(a.shadeWobble, "shade wobble", {
    min: 0,
    max: 1,
    step: .01
  }, {
    doc: "How far the shade’s edge wavers."
  }).uniform(a.faceBelow, "standing shade", {
    min: -.6,
    max: .9,
    step: .01
  }, {
    doc: "For what stands (buildings, craft, masts, domes): facing the sun less than this (its cosine) is its shade, lined apart from its lit side."
  }).uniform(a.hatch, "hatching", {
    min: 0,
    max: 1.5,
    step: .01
  }, {
    doc: "The pen’s hatching in the shade, crossed in the deepest (0: none)."
  }).uniform(a.hatchGap, "hatching’s gap", {
    min: 2,
    max: 12,
    step: .1
  }, {
    doc: "How far apart (px) the hatching’s strokes are."
  }).uniform(a.hatchInk, "hatching’s ink", {
    min: 0,
    max: 1,
    step: .01
  }, {
    doc: "How dark the hatching’s strokes are."
  }).uniform(a.form, "strokes along the form", {
    min: 0,
    max: 1.4,
    step: .01
  }, {
    doc: "The pen’s strokes that follow the land’s form: level across flat ground, bending over every rise, a few short ones in the light, long and close in shade; rock’s beds and cracks (0: none)."
  }).uniform(a.formGap, "strokes’ gap", {
    min: 1,
    max: 5,
    step: .05
  }, {
    doc: "How far apart those strokes lie (× the hatching’s gap)."
  }).uniform(a.leaves, "leaves", {
    min: 0,
    max: 1.5,
    step: .01
  }, {
    doc: "The little arcs of leaves scattered over the trees’ crowns and the jungle (0: none)."
  }).uniform(a.stipple, "stipple", {
    min: 0,
    max: 2,
    step: .01
  }, {
    doc: "How thick the dots are on the sand and the moss (more in shade and on slopes)."
  }).uniform(a.pebbles, "pebbles", {
    min: 0,
    max: 3,
    step: .01
  }, {
    doc: "How many pebbles lie about the sand near the camera, each inked."
  }).uniform(a.lush, "moss over sand", {
    min: 1,
    max: 4,
    step: .05
  }, {
    doc: "How green the land’s own meadow must be (green over red) to print as moss, not sand. Lower, more moss."
  }).uniform(a.kento, "off true", {
    min: 0,
    max: 3,
    step: .05
  }, {
    doc: "How far (px) the colours are printed off the lines, as a comic’s colour plates slip."
  }).uniform(a.grain, "paper grain", {
    min: 0,
    max: .4,
    step: .01
  }, {
    doc: "The paper’s tooth through the colours."
  }), s.section("print", "Lines").uniform(a.lineWidth, "line width", {
    min: .5,
    max: 3,
    step: .05
  }, {
    doc: "How wide the pen’s line is (px) where two colours meet."
  }).uniform(a.outline, "outline", {
    min: 1,
    max: 4,
    step: .05
  }, {
    doc: "How much heavier the line round a silhouette is (× the line)."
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
    doc: "How big a jump in depth (× how far off it is) is a silhouette. Lower, more lines."
  }), s.section("print", "Haze").uniform(a.haze, "how much", {
    min: 0,
    max: 1,
    step: .01
  }, {
    doc: "How far the land (and its lines) pale into the haze far off."
  }).uniform(a.hazeFrom, "from", {
    min: 0,
    max: 4e3,
    step: 10
  }, {
    doc: "Where (m) the haze begins."
  }).uniform(a.hazeTo, "thickest at", {
    min: 500,
    max: 12e3,
    step: 50
  }, {
    doc: "Where (m) it’s thickest."
  }).uniform(a.mistRim, "round the edge", {
    min: 0,
    max: 900,
    step: 5
  }, {
    doc: "How far in from the board’s edge (m) the haze lies over the land (pinned to the land)."
  }).uniform(a.mistHigh, "how high", {
    min: 0,
    max: 150,
    step: 1
  }, {
    doc: "How high it lies over the ground there (m)."
  }).uniform(a.waterFar, "water deepest at", {
    min: 500,
    max: 12e3,
    step: 50
  }, {
    doc: "How far off (m) the water’s at its deepest."
  }).uniform(a.glints, "glints", {
    min: 0,
    max: 1,
    step: .01
  }, {
    doc: "How much of each row of white dashes on the water is inked (0 none). They’re pinned to the water, so they keep their place on it as the camera moves."
  }).uniform(a.glintGap, "glints’ rows", {
    min: 4,
    max: 30,
    step: .5
  }, {
    doc: "How far apart (px) the glints’ rows are on the picture; far off they halve in the water as they close up."
  }).uniform(a.glintLong, "glints’ length", {
    min: .05,
    max: 2,
    step: .01
  }, {
    doc: "How long a dash runs (× its rows’ gap, in the water): the same on the water, so longer on the picture far off, where it’s foreshortened."
  }), s.section("print", "Sky").uniform(a.clouds, "clouds", {
    min: 0,
    max: 1,
    step: .01
  }, {
    doc: "How much of the sky the cumulus fill (flat bottoms, puffed tops)."
  }).uniform(a.cloudBase, "clouds’ bottoms", {
    min: -.02,
    max: .1,
    step: .001
  }, {
    doc: "How high (radians over the horizon) their flat bottoms lie."
  }).uniform(a.cloudTall, "clouds’ height", {
    min: .01,
    max: .2,
    step: .001
  }, {
    doc: "How tall they rise (radians)."
  }).uniform(a.moonSize, "planet", {
    min: 0,
    max: .12,
    step: .001
  }, {
    doc: "How big the ringed planet is (radians; 0 none). It’s placed for each view, to one side."
  }).uniform(a.moonSmall, "its moon", {
    min: 0,
    max: 1,
    step: .01
  }, {
    doc: "How big its moon is (× the planet)."
  }).uniform(a.mesaScale, "buttes", {
    min: 0,
    max: 3,
    step: .01
  }, {
    doc: "How high the far buttes stand (× each view’s own; 0 none): flat tops, sheer walls in strata, over scree."
  }).uniform(a.mesaWide, "buttes’ width", {
    min: .01,
    max: .2,
    step: .001
  }, {
    doc: "How wide the tallest is (radians)."
  }).uniform(a.spireHigh, "spire", {
    min: 0,
    max: .4,
    step: .001
  }, {
    doc: "How high the needle spire by them rises (radians; 0 none)."
  }).uniform(a.birds, "birds", {
    min: 0,
    max: 1,
    step: 1
  }, {
    doc: "A flock of birds, far off."
  }).uniform(a.air, "the pen’s air", {
    min: 0,
    max: 1.5,
    step: .01
  }, {
    doc: "The pen in the sky itself: fine level strokes over the horizon, and a stipple that thickens toward the top, in a darker shade of the sky (0: none)."
  }).uniform(a.rangeHigh, "far range", {
    min: 0,
    max: .05,
    step: .001
  }, {
    doc: "How high the far range of worn hills stands behind the buttes, all round the horizon (radians; 0 none)."
  }), s.section("print", "Look under it").bind(a.debug, "value", {
    label: "show",
    id: "debug",
    choices: {
      "the print": 0,
      "light over colour": 1,
      "the colour": 2,
      "the scene as lit": 3,
      "the plates": 4
    },
    doc: "What the print’s made from, in place of it. Cut again at once."
  });
  const n = {};
  for (const c of Object.keys(Zs)) Object.defineProperty(n, c, {
    enumerable: !0,
    get: () => t.pigments[c],
    set: m => {
      t.pigments[c] = m, t.tinted(c)
    }
  });
  const d = s.section("pigments", "Pigments", !0);
  for (const c of Object.keys(Zs)) d.bind(n, c, {
    label: Qt[c],
    id: `pigment.${c}`,
    base: () => et(t.style.palette)[c],
    doc: `The ${Qt[c]} colour. Its default is the palette’s.`
  })
}
export {
  cn as C, sn as I, f as P, nn as S, ca as T, ln as a, Ut as b, js as c, Ko as d, tn as e, ta as f, es as g, rn as h, et as i, on as l, dn as t, an as u
};