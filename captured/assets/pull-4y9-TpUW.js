var Ks = Object.defineProperty;
var Us = (o, s, e) => s in o ? Ks(o, s, {
  enumerable: !0,
  configurable: !0,
  writable: !0,
  value: e
}) : o[s] = e;
var P = (o, s, e) => Us(o, typeof s != "symbol" ? s + "" : s, e);
import {
  u as S,
  C as Ys,
  a6 as Qe,
  F as re,
  I as Le,
  ak as y,
  n as B,
  i as w,
  l as qt,
  bs as Zs,
  bu as Qs,
  bv as ls,
  bw as Js,
  aF as rs,
  E as Xs,
  bx as ea,
  aI as ta,
  U as We,
  av as ot,
  bz as ae,
  ab as ge,
  a5 as Oe,
  a7 as ze,
  m as F,
  v as be,
  g as me,
  aM as sa,
  A as Re,
  bA as Pe,
  bB as bt,
  x as $,
  bq as wt,
  Y as aa,
  as as ie,
  y as O,
  aw as ut,
  z as Ee,
  c0 as ss,
  q as xt,
  ar as $t,
  a_ as Et,
  bo as Ms,
  bp as Es,
  o as Ze,
  p as na,
  j as l,
  r as oe,
  bc as qe,
  bd as St,
  bb as dt,
  aV as oa,
  aW as ia,
  bZ as cs,
  b as la,
  h as as
} from "./codevember-DZnWM2p0.js";
import {
  p as ra,
  S as tt,
  l as ca,
  P as $e,
  W as ha,
  a as da,
  b as ua,
  d as ma,
  c as pa,
  e as ga,
  f as js,
  s as fa
} from "./scene-BFmPzd3Y.js";
import {
  S as ya,
  a as ba,
  d as hs,
  T as wa
} from "./woodblock-DR7Rb7Hz.js";
import {
  P as K,
  I as ka,
  a as va,
  b as xa,
  c as Sa,
  S as Ta,
  d as Ma,
  C as Ea,
  l as ja,
  e as ds,
  i as Ls,
  f as La,
  T as Ia
} from "./incal-hunjqHQb.js";
import {
  a as us
} from "./tour-world-DBxwXE8r.js";
import {
  d as Pa
} from "./panel-CekO1Wok.js";
import "./settle-CtqUkAcO.js";
import "./rng-CXptGRYr.js";
import "./sites-D4o6zQ1Z.js";
import "./BufferGeometryUtils-CCLN_Tpk.js";
import "./three.module-DuJ7aB0h.js";
import "./cloud-volume-DnOXOMsP.js";
import "./cloud-noise-7u1VXvl-.js";
import "./data-url-C7upSYRT.js";
import "./values-BVj0PxuC.js";
const Je = ["hokusai", "moebius", "vangogh", "monet", "picasso", "lichtenstein"],
  Aa = ["vangogh", "monet", "picasso", "lichtenstein"];

function za(o, s) {
  let e = Math.imul((o | 0) ^ 2654435769, 2246822507);
  return e ^= Math.imul((s | 0) + 1, 3266489909), e ^= e >>> 15, e = Math.imul(e, 668265263), e ^= e >>> 13, e >>> 0
}
const Bt = o => o.length ? o : Je;

function es(o, s, e = Je) {
  const t = Bt(e);
  return t[(za(o, s) >>> 8) % t.length]
}

function Na(o = Je, s = Math.random) {
  const e = Aa.filter(n => Bt(o).includes(n)),
    t = e.length ? e : Bt(o);
  return t[Math.min(t.length - 1, Math.floor(s() * t.length))]
}

function Oa(o, s = Je, e = Math.random) {
  const t = Bt(s).filter(n => n !== o);
  return t.length ? t[Math.min(t.length - 1, Math.floor(e() * t.length))] : o
}
const qa = (o, s, e, t = Je) => o === "random" ? es(s, e, t) : o,
  ts = .15,
  Tt = .72;

function Zt(o, s, e = 1) {
  const t = Math.max(.05, e),
    n = [],
    a = [];
  let i = 0,
    h = 0;
  for (const u of o) {
    const g = u.seconds / t;
    if (a.push(g), s.has(u.id)) {
      n.push(1 / 0);
      continue
    }
    n.push(i), h = Math.max(h, i + g), i += g * Tt + ts / t
  }
  return {
    start: n,
    seconds: a,
    end: h
  }
}

function _a(o, s) {
  return s.start.map((e, t) => Number.isFinite(e) ? Math.min(1, Math.max(0, (o - e) / s.seconds[t])) : 0)
}

function Ca(o, s) {
  let e = -1;
  return s.start.forEach((t, n) => {
    Number.isFinite(t) && o >= t && o < t + s.seconds[n] * Tt && (e = n)
  }), e
}

function Ra() {
  return {
    pace: 1,
    hold: 6,
    ready: 1.2
  }
}
class Wa {
  constructor(s) {
    P(this, "settings", Ra());
    P(this, "phase", "blank");
    P(this, "t", 0);
    P(this, "omitted", new Set);
    P(this, "u");
    P(this, "playing", !0);
    P(this, "ready", !1);
    P(this, "plan");
    P(this, "onPhase", () => {});
    this.blocks = s, this.u = s.map(() => 0), this.plan = Zt(s, new Set)
  }
  useBlocks(s) {
    this.blocks = s, this.u.length = s.length, this.u.fill(0), this.plan = Zt(s, this.omitted, this.settings.pace)
  }
  get pressing() {
    return this.phase === "pressing" ? Ca(this.t, this.plan) : this.phase === "held" ? this.u.findIndex((s, e) => !this.omitted.has(this.blocks[e].id) && s > 0 && s < Tt) : -1
  }
  get progress() {
    return this.phase === "blank" ? 0 : this.phase !== "pressing" ? 1 : Math.min(1, this.t / Math.max(.01, this.plan.end))
  }
  blank() {
    this.to("blank"), this.ready = !1, this.u.fill(0)
  }
  lift() {
    this.to("lifting"), this.u.fill(0)
  }
  toggle(s) {
    this.omitted.has(s) ? this.omitted.delete(s) : this.omitted.add(s), this.phase === "pressing" && (this.plan = this.reschedule())
  }
  reschedule() {
    const s = this.plan,
      e = Math.max(.05, this.settings.pace),
      t = h => Number.isFinite(s.start[h]) && s.start[h] <= this.t,
      n = [];
    let a = this.t;
    this.blocks.forEach((h, u) => {
      t(u) && (a = Math.max(a, s.start[u] + s.seconds[u] * Tt + ts / e))
    });
    let i = 0;
    return this.blocks.forEach((h, u) => {
      t(u) ? n.push(s.start[u]) : this.omitted.has(h.id) ? n.push(1 / 0) : (n.push(a), a += s.seconds[u] * Tt + ts / e), Number.isFinite(n[u]) && (i = Math.max(i, n[u] + s.seconds[u]))
    }), {
      start: n,
      seconds: s.seconds,
      end: i
    }
  }
  update(s) {
    const e = this.settings;
    if (!(!this.playing && this.phase !== "held")) {
      if (this.t += s, this.phase === "blank") this.u.fill(0), this.ready && this.t >= e.ready && (this.plan = Zt(this.blocks, this.omitted, e.pace), this.to("pressing"));
      else if (this.phase === "pressing") {
        const t = _a(this.t, this.plan);
        for (let n = 0; n < t.length; n++) this.u[n] = t[n];
        this.t >= this.plan.end && this.to("held")
      } else if (this.phase === "held")
        for (let t = 0; t < this.blocks.length; t++) {
          const n = this.omitted.has(this.blocks[t].id),
            a = this.blocks[t].seconds / Math.max(.05, e.pace);
          this.u[t] = n ? Math.max(0, this.u[t] - s / .6) : Math.min(1, this.u[t] + s / a)
        }
    }
  }
  get left() {
    const s = this.settings.hold;
    return this.phase !== "held" || s <= 0 || !this.playing ? null : Math.max(0, s - this.t)
  }
  to(s) {
    this.phase = s, this.t = 0, this.onPhase(s)
  }
}

function Ha(o) {
  const s = o.distance * Math.cos(o.pitch);
  return [o.x + Math.sin(o.yaw) * s, o.y + o.distance * Math.sin(o.pitch), o.z + Math.cos(o.yaw) * s]
}

function Ba(o, s, {
  over: e = 6,
  steps: t = 32
} = {}) {
  const [n, a, i] = Ha(o);
  if (a < s.height(n, i) + s.canopy(n, i) * .9) return 1;
  const h = o.x,
    u = o.z,
    g = o.y + e;
  let m = 0,
    p = 0;
  for (let r = 0; r <= t; r++) {
    const b = .04 + r / t * .84,
      f = n + (h - n) * b,
      d = i + (u - i) * b,
      L = a + (g - a) * b;
    p++, L < s.height(f, d) + s.canopy(f, d) * .85 && m++
  }
  return m / p
}
const Fa = ["vangogh", "monet", "picasso", "lichtenstein"],
  De = o => Fa.includes(o),
  c = {
    sky: 0,
    meadow: 1,
    grass: 2,
    forest: 3,
    tree: 4,
    field: 5,
    path: 6,
    wall: 7,
    roof: 8,
    water: 9,
    rock: 10,
    far: 11,
    mist: 12,
    cloud: 13,
    sun: 14,
    cypress: 15
  },
  kt = 16;

function Va() {
  return {
    shadeBelow: S(.7),
    shadeWobble: S(.2),
    faceBelow: S(.2),
    lush: S(2.25),
    silhouette: S(.035),
    farHigh: S(.035),
    mistRim: S(260),
    mistHigh: S(28),
    order: S(.72),
    stroke: S(11),
    weave: S(.05),
    debug: S(0)
  }
}
const Be = o => {
    const s = ze(be(o.x, o.y, o.x).mul(.1031)).toVar();
    return s.addAssign(me(s, s.yzx.add(33.33))), ze(s.x.add(s.y).mul(s.z))
  },
  se = o => {
    const s = Oe(o),
      e = ze(o),
      t = e.mul(e).mul(e.mul(-2).add(3)),
      n = Be(s),
      a = Be(s.add(y(1, 0))),
      i = Be(s.add(y(0, 1))),
      h = Be(s.add(y(1, 1)));
    return F(F(n, a, t.x), F(i, h, t.x), t.y)
  },
  Gt = o => o.sin().atan(o.cos()),
  Ft = o => me(o, be(.2126, .7152, .0722));

function it(o, s, e, t, n, a) {
  const i = y(1, 0).toVar();
  return Le(e.lessThan(1), () => {
    const h = n.x.div(n.y),
      u = t.mul(2.39996).add(.7),
      g = y(u.cos(), u.sin()),
      m = ge().sub(.5).mul(y(h, 1)),
      p = h.mul(g.x.abs()).add(g.y.abs()).mul(.5),
      r = me(m, g).div(p).mul(.5).add(.5),
      b = t.mul(1.618).add(.3),
      f = y(b.cos(), b.sin()),
      d = a.div($(s.stroke, 1)),
      L = y(me(d, f).div(3), me(d, y(f.y.negate(), f.x))),
      x = Oe(L.y),
      j = Oe(y(L.x.add(Be(y(x, t)).mul(3)), x)),
      k = Be(j.add(t.mul(17.13))),
      M = se(a.mul(.7).add(t.mul(31))).sub(.5),
      v = ie(F(r, k, s.order).add(M.mul(o.tooth)), 0, 1).mul(w(1).sub(o.soft)),
      _ = e.div(.7),
      N = O(v, v.add(o.soft), _),
      A = N.mul(w(1).sub(O(0, .4, _.sub(v))));
    i.assign(y(N, A))
  }), i
}

function Da(o, s, e, t, n) {
  const a = ae(e),
    i = it(o, s, o.plates.element(a), o.blocks.element(a), t, n),
    h = it(o, s, o.shade, w(tt.shade), t, n),
    u = it(o, s, o.marks, w(tt.marks), t, n),
    g = it(o, s, o.bokashi, w(tt.bokashi), t, n);
  return {
    cB: i.x,
    wB: i.y,
    cS: h.x,
    wS: h.y,
    cM: u.x,
    wM: u.y,
    cK: g.x,
    wK: g.y
  }
}
const Dt = class Dt {
  constructor(s, e, t) {
    P(this, "base", Va());
    P(this, "pull", ra(kt));
    P(this, "style", {
      palette: ""
    });
    P(this, "pigments");
    P(this, "tint");
    P(this, "heights", null);
    P(this, "eye");
    P(this, "world");
    P(this, "projectionInverse");
    P(this, "sun", S(new Qe(.5, .7, .3)));
    P(this, "tanHalf", S(.27));
    P(this, "looking", S(0));
    P(this, "pins", [0, 1].map(() => ({
      eye: S(new Qe),
      view: S(new sa),
      tanHalf: S(.27),
      aspect: S(1.5)
    })));
    P(this, "toSecond", S(0));
    P(this, "pinAspect", S(1.5));
    P(this, "dissolving", 0);
    P(this, "onTinted", () => {});
    P(this, "picture", s => {
      var ke;
      const e = this.patch.view,
        t = this.patch.board;
      if (!e || !t) return re(this.tint.canvas, 1);
      const n = this.base,
        a = this.pull,
        i = this.tint,
        h = e.maps(),
        u = t.size;
      (ke = this.heights) == null || ke.dispose();
      const g = e.heightSide,
        m = new Zs(e.heights, g, g, Qs, ls);
      m.minFilter = m.magFilter = Js, m.needsUpdate = !0, this.heights = m;
      const p = rs(m);
      s.setMRT(Xs({
        output: ta,
        albedo: ea
      }));
      const r = s.getTextureNode("output"),
        b = s.getTextureNode("albedo"),
        f = s.getTextureNode("depth"),
        d = E => {
          const D = g - 1,
            Y = ie(E.div(u), 0, 1).mul(D),
            G = xt(Oe(Y), y(D - 1)),
            Q = Y.sub(G),
            te = (he, fe) => p.load(Pe(G.add(y(he, fe)))).level(ae(0)).r;
          return F(F(te(0, 0), te(1, 0), Q.x), F(te(0, 1), te(1, 1), Q.x), Q.y)
        },
        L = (E, D) => rs(E, D).level(w(0)),
        x = E => E.div(h.cellM).add(y(h.corner[0] + .5, h.corner[1] + .5)).div(h.size),
        j = E => {
          const D = wt(be(E.x.mul(.0011), .37, E.y.mul(.0011))).add(wt(be(E.x.mul(.004), 4.1, E.y.mul(.004))).mul(.3)).mul(.6),
            Y = xt(xt(E.x, E.y), xt(w(u).sub(E.x), w(u).sub(E.y)));
          return n.mistRim.mul(D.mul(.6).add(1)).sub(Y).div(n.mistRim)
        },
        k = (E, D) => {
          const Y = f.load(E).level(ae(0)).r,
            G = bt(y(E).add(.5).div(D), Y, this.projectionInverse);
          return this.world.mul(re(G, 1)).xyz
        },
        M = We(() => {
          const E = y(f.size(ae(0))),
            D = Pe(ge().mul(E)),
            Y = f.load(D).level(ae(0)).r,
            G = Y.greaterThanEqual(.99999),
            Q = bt(ge(), Y, this.projectionInverse),
            te = this.world.mul(re(Q, 1)).xyz,
            he = qt(Q),
            fe = Re(te.sub(this.eye)),
            ne = te.xz,
            Te = ne.x.greaterThan(0).and(ne.y.greaterThan(0)).and(ne.x.lessThan(u)).and(ne.y.lessThan(u)),
            je = d(ne),
            Me = te.y.sub(je),
            I = x(ne),
            T = L(h.keep, I).r,
            X = L(h.cover, I).a,
            de = L(h.use, ne.div(u)).xy,
            ye = ne.div(u).mul(h.riseSize - 1).add(.5).div(h.riseSize),
            ve = L(h.rise, ye).r.sub(h.table),
            ee = r.sample(ge()).rgb,
            Fe = b.sample(ge()).rgb,
            Ge = Ft(ee).div($(Ft(Fe), .015)),
            Ke = wt(be(ne.x.mul(.02), te.y.mul(.02), ne.y.mul(.02))),
            lt = k(D.add(Pe(1, 0)), E).sub(te),
            rt = k(D.add(Pe(0, 1)), E).sub(te),
            pe = Re(aa(lt, rt)),
            Ie = B(me(pe, this.eye.sub(te)).lessThan(0), pe.negate(), pe),
            _e = me(Ie, this.sun),
            Ne = 4,
            Ve = ie(qt(y(d(ne.add(y(Ne, 0))).sub(d(ne.sub(y(Ne, 0)))), d(ne.add(y(0, Ne))).sub(d(ne.sub(y(0, Ne)))))).div(2 * Ne).mul(2.2), 0, 1),
            {
              bearing: He,
              rising: Ce,
              s: Ue
            } = this.skyOf(fe),
            Xe = n.farHigh.mul(wt(be(He.mul(5.5), .5, .2)).mul(.5).add(wt(be(He.mul(16), 1.5, .7)).mul(.16)).add(.6)),
            Ye = ie(Ce.div($(Xe, 1e-4)), 0, 1),
            et = $(w(1.6), he.mul(.0025)),
            st = Me.greaterThan(et),
            jt = Fe.g.greaterThan(Fe.r.mul(1.02)).and(Fe.g.greaterThan(Fe.b)),
            ue = w(c.meadow).toVar();
          Le(G.or(Te.not()), () => {
            ue.assign(c.sky)
          }).ElseIf(ve.lessThan(0).and(st.not()), () => {
            ue.assign(c.water)
          }).ElseIf(st.and(jt.or(T.greaterThan(.35))), () => {
            ue.assign(B(T.greaterThan(.35), w(c.forest), w(c.tree)))
          }).ElseIf(st, () => {
            ue.assign(B(Ie.y.greaterThan(.55), w(c.roof), w(c.wall)))
          }).ElseIf(T.greaterThan(.45), () => {
            ue.assign(c.forest)
          }).ElseIf(de.y.greaterThan(.45), () => {
            ue.assign(c.path)
          }).ElseIf(de.x.greaterThan(.5), () => {
            ue.assign(c.field)
          }).ElseIf(X.greaterThan(.5), () => {
            ue.assign(c.rock)
          }).ElseIf(Fe.g.div($(Fe.r, .01)).greaterThan(n.lush.add(Ke.mul(.25))), () => {
            ue.assign(c.grass)
          });
          const at = G.and(Ce.lessThan(Xe)).and(Ce.greaterThan(-.04));
          Le(at, () => {
            ue.assign(c.far)
          });
          const Lt = j(ne).greaterThan(0).and(Me.lessThan(n.mistHigh)),
            It = fe.y.lessThan(-.02),
            ct = Te.not().and(G.not().or(It));
          Le(Lt.or(ct).and(ue.notEqual(c.sky).or(ct)).and(at.not()), () => {
            ue.assign(c.mist)
          });
          const gt = this.stoodIn(te, G, fe);
          Le(gt.own, () => {
            ue.assign(c.cypress)
          }), this.refine({
            plate: ue,
            sky: G,
            s: Ue,
            bearing: He,
            rising: Ce,
            px: ge().mul(E),
            unit: E.y.div(1e3)
          });
          const Pt = ue.equal(c.wall).or(ue.equal(c.roof)),
            nt = Ke.mul(n.shadeWobble),
            At = B(Pt, B(_e.add(Ke.mul(.1)).lessThan(n.faceBelow), w(1), w(0)), B(Ge.add(nt).lessThan(n.shadeBelow), w(1), w(0))),
            ft = B(Pt, O(n.faceBelow.sub(.25), n.faceBelow.add(.45), _e), O(n.shadeBelow.sub(.35), n.shadeBelow.add(.55), Ge.add(nt))),
            Kt = ge().mul(E),
            Ut = E.y.div(1e3),
            ht = this.pinsOf(gt.p, gt.sky, fe),
            yt = this.chosen(ht, ue),
            zt = Da(a, n, ue, E, yt),
            Yt = it(a, n, a.key, w(tt.key), E, yt),
            Bs = {
              P: i,
              B: n,
              U: a,
              plate: ue,
              sky: G,
              p: te,
              xz: ne,
              dist: he,
              ray: fe,
              above: Me,
              deep: ve.negate(),
              slope: Ve,
              energy: Ge,
              shade: At,
              lit: ft,
              sunward: _e,
              facing: Ie,
              albedo: Fe,
              carve: Ke,
              bearing: He,
              rising: Ce,
              s: Ue,
              farUp: Ye,
              px: Kt,
              size: E,
              unit: Ut,
              pin: yt,
              pins: ht,
              imp: zt,
              keyed: Yt,
              W: i.canvas,
              lay: (Fs, Vs, Ds, $s, Gs) => ca(a, Fs, Vs, Ds, $s, Gs)
            },
            is = be(this.lay(Bs)).toVar();
          return Le(n.debug.greaterThan(1.5), () => {
            is.assign(B(n.debug.lessThan(2.5), be(Ge.div(4)), be(ue.div(kt - 1))))
          }), re(is, ue.mul(2).add(At).add(.5).div(kt * 2))
        })(),
        v = ot(M, null, null, {
          type: ut
        }),
        _ = We(() => {
          const E = y(f.size(ae(0))),
            D = Pe(ge().mul(E)),
            Y = f.load(D).level(ae(0)).r,
            G = bt(ge(), Y, this.projectionInverse),
            Q = this.world.mul(re(G, 1)).xyz,
            te = Re(Q.sub(this.eye)),
            he = this.stoodIn(Q, Y.greaterThanEqual(.99999), te);
          return this.pinsOf(he.p, he.sky, te)
        })(),
        N = ot(_, null, null, {
          type: ls
        }),
        A = y(f.size(ae(0))),
        C = E => Oe(Oe(E.mul(kt * 2)).mul(.5)),
        W = E => {
          const D = Oe(E.mul(kt * 2));
          return D.sub(Oe(D.mul(.5)).mul(2))
        },
        z = (E, D) => Pe(ie(y(E), y(0), D.sub(1))),
        q = E => {
          const D = y(f.size(ae(0))),
            Y = z(E, D),
            G = f.load(Y).level(ae(0)).r,
            Q = bt(y(Y).add(.5).div(D), G, this.projectionInverse);
          return B(G.greaterThanEqual(.99999), w(1e9), Q.z.negate())
        },
        V = E => {
          const D = y(f.size(ae(0)));
          return k(z(E, D), D)
        },
        U = E => {
          const D = bt(E, w(0), this.projectionInverse);
          return Re(this.world.mul(re(D, 1)).xyz.sub(this.eye))
        },
        R = (E, D) => {
          const Y = y(f.size(ae(0))),
            G = v.load(z(E, Y)).level(ae(0)),
            Q = C(G.a),
            te = q(E),
            he = B(Q.equal(c.mist), w(0), w(1));
          let fe = w(0);
          for (const [ne, Te] of [
              [1, 0],
              [-1, 0],
              [0, 1],
              [0, -1]
            ]) {
            const je = E.add(y(ne, Te).mul(D)),
              Me = v.load(z(je, Y)).level(ae(0)),
              I = C(Me.a),
              T = Ee(.5, I.sub(Q)),
              X = Ee(n.silhouette, q(je).sub(te).div($(te, 1))).mul(he);
            fe = $(fe, $(T, X))
          }
          return B(Q.lessThan(.5), w(0), fe)
        },
        H = ge().mul(A),
        Z = E => N.load(z(E, A)).level(ae(0)),
        le = E => this.chosen(Z(E), C(v.load(z(E, A)).level(ae(0)).a)),
        ce = le(H),
        J = We(() => {
          const E = ce.mul(.9),
            D = E.x.mul(Math.PI).sin(),
            Y = E.y.mul(Math.PI).sin(),
            G = Ee(.5, ze(Oe(E.x).add(Oe(E.y)).mul(.5))),
            Q = O(1.6, .7, ss(E).length());
          return F(D.abs(), Y.abs(), G).mul(2).sub(1).add(se(ce.mul(y(.05, .4))).sub(.5).mul(.6)).mul(Q)
        })(),
        we = this.hand({
          P: i,
          B: n,
          U: a,
          laid: v,
          size: A,
          unit: A.y.div(1e3),
          here: H,
          pin: ce,
          pinAt: le,
          pinsAt: Z,
          toSecond: this.toSecond,
          plateOf: C,
          shadeOf: W,
          zAt: q,
          pointAt: V,
          rayAt: U,
          skyOf: E => this.skyOf(E),
          edges: R,
          keyed: We(() => it(a, n, a.key, w(tt.key), A, ce))(),
          weave: J,
          stage: (E, D) => it(a, n, E, w(D), A, ce)
        });
      return We(() => {
        const E = re(we).toVar();
        return Le(n.debug.greaterThan(.5), () => {
          E.assign(re(v.sample(ge()).rgb, 1))
        }), E
      })()
    });
    this.patch = s, this.defaults = e, this.palettes = t, this.pigments = {
      ...e
    }, this.tint = Object.fromEntries(Object.entries(e).map(([a, i]) => [a, S(new Ys(i))])), this.style.palette = Object.keys(t)[0];
    const n = s.stage.camera;
    this.eye = S(n.position), this.world = S(n.matrixWorld), this.projectionInverse = S(n.projectionMatrixInverse)
  }
  get order() {
    return Object.keys(this.palettes)
  }
  paletteOf(s) {
    const e = this.order[0];
    return {
      ...this.defaults,
      ...(this.palettes[s] ?? this.palettes[e]).pigments
    }
  }
  tinted(s) {
    this.tint[s].value.set(this.pigments[s]), this.onTinted()
  }
  usePalette(s) {
    this.style.palette = this.palettes[s] ? s : this.order[0], Object.assign(this.pigments, this.paletteOf(this.style.palette));
    for (const e of Object.keys(this.pigments)) this.tint[e].value.set(this.pigments[e]);
    this.onTinted()
  }
  seedPalette(s) {
    const e = this.order,
      t = e.length;
    return e[((Math.round(s) - 36) % t + t) % t]
  }
  heightsChanged() {
    this.heights && (this.heights.needsUpdate = !0)
  }
  update() {
    const s = this.patch.view;
    if (!s) return;
    const e = s.sun;
    this.sun.value.copy(e.position).sub(e.target.position).normalize();
    const t = this.patch.stage.camera;
    this.tanHalf.value = Math.tan(t.fov * Math.PI / 360)
  }
  compose(s, e) {
    s.updateMatrixWorld();
    const t = s.matrixWorld.elements,
      n = Math.atan2(-t[8], -t[10]);
    this.looking.value = n;
    const a = new Qe(Math.sin(n), 0, Math.cos(n)).multiplyScalar(1e5).add(s.position).project(s),
      i = Math.min(1, Math.max(0, (1 - a.y) / 2)),
      h = new Qe,
      u = (g, m) => {
        const p = Math.min(.98, m * i);
        return h.set(g * 2 - 1, 1 - p * 2, .5).unproject(s).sub(s.position).normalize(), {
          bearing: Math.atan2(h.x, h.z),
          rising: Math.asin(Math.max(-1, Math.min(1, h.y)))
        }
      };
    this.placeSky(u, e, i)
  }
  setPin(s, e) {
    e.updateMatrixWorld();
    const t = this.pins[s];
    t.eye.value.copy(e.position), t.view.value.copy(e.matrixWorldInverse), t.tanHalf.value = Math.tan(e.fov * Math.PI / 360), t.aspect.value = e.aspect, this.pinAspect.value = e.aspect
  }
  pin(s) {
    this.setPin(0, s), this.setPin(1, s), this.dissolving = 0, this.toSecond.value = 0
  }
  follow(s, e, t) {
    const n = Dt.DISSOLVE;
    if (this.dissolving > 0) {
      if (this.dissolving = Math.max(0, this.dissolving - e), this.toSecond.value = 1 - this.dissolving / n, this.dissolving === 0) {
        const [i, h] = this.pins;
        i.eye.value.copy(h.eye.value), i.view.value.copy(h.view.value), i.tanHalf.value = h.tanHalf.value, i.aspect.value = h.aspect.value, this.toSecond.value = 0
      }
      return
    }
    const a = this.pins[0].eye.value;
    s.position.distanceTo(a) <= t || (this.setPin(1, s), this.dissolving = n)
  }
  pinsOf(s, e, t) {
    const n = h => {
        const u = this.pins[h],
          g = B(e, t, Re(s.sub(u.eye))),
          m = u.view.mul(re(g, 0)).xyz,
          p = m.x.atan(m.z.negate()),
          r = m.y.clamp(-1, 1).asin().negate(),
          b = u.tanHalf.mul(2);
        return y(p.div(b).add(u.aspect.mul(.5)), r.div(b).add(.5)).mul(1e3)
      },
      a = n(0),
      i = re(a, a).toVar();
    return Le(this.toSecond.greaterThan(0), () => {
      i.assign(re(a, n(1)))
    }), i
  }
  chosen(s, e) {
    const t = Be(y(e.mul(7.31).add(1.7), 3.9));
    return B(t.lessThan(this.toSecond), s.zw, s.xy)
  }
  placeSky(s, e, t) {}
  refine(s) {}
  standIn(s) {
    return w(-1)
  }
  stoodIn(s, e, t) {
    const n = this.standIn(t),
      a = n.greaterThan(0).and(e.or(n.lessThan(qt(s.sub(this.eye)))));
    return {
      own: a,
      p: B(a, this.eye.add(t.mul(n)), s),
      sky: e.and(a.not())
    }
  }
  skyOf(s) {
    const e = s.x.atan(s.z),
      t = s.y.clamp(-1, 1).asin(),
      n = y(Gt(e.sub(this.looking)).mul(t.cos()), t).div(this.tanHalf);
    return {
      bearing: e,
      rising: t,
      s: n
    }
  }
  dispose() {
    var s;
    (s = this.heights) == null || s.dispose(), this.heights = null
  }
};
P(Dt, "DISSOLVE", .5);
let pt = Dt;
const _t = (o, s) => o.mul(o).div(w(s).mul(s)).negate().exp(),
  Is = {
    canvas: "#e6dcc2",
    skyDeep: "#0c1f58",
    sky: "#1d4797",
    skyLow: "#4f7cb4",
    swirl: "#8fb3d6",
    swirlLight: "#dfe8c4",
    star: "#f2d64e",
    starCore: "#fffbe2",
    halo: "#c9d88a",
    moon: "#f0b02e",
    moonHalo: "#e6c457",
    far: "#2a4c8a",
    farShade: "#172c62",
    hills: "#1a3756",
    hillsLight: "#4f8088",
    hillsShade: "#111f42",
    grass: "#1c3b4a",
    grassLight: "#5d8a74",
    grassShade: "#10243a",
    wood: "#1a3542",
    woodLight: "#3f6a66",
    woodShade: "#0a1a2b",
    cypress: "#14211a",
    cypressLight: "#43532a",
    cypressShade: "#050a08",
    cypressRust: "#4a301c",
    field: "#4b5a3e",
    fieldLight: "#a89a52",
    wall: "#7d95b8",
    wallLight: "#bccbd6",
    wallShade: "#384e7b",
    roof: "#25325a",
    roofLight: "#9a6a3a",
    window: "#ffc93a",
    path: "#7a8aa8",
    pathShade: "#40507a",
    water: "#21468a",
    waterLight: "#e8c550",
    rock: "#596e93",
    rockShade: "#2c3a61",
    mist: "#3a5a8b",
    contour: "#0a132e"
  },
  Ps = {
    "starry-night": {
      title: "The Starry Night (1889)",
      pigments: {}
    },
    "over-the-rhone": {
      title: "Starry Night over the Rhône (1888)",
      pigments: {
        skyDeep: "#0a2540",
        sky: "#16507a",
        skyLow: "#2f7c95",
        swirl: "#5e9ab0",
        swirlLight: "#bcd8c8",
        star: "#f6e27a",
        halo: "#a9d3c0",
        moon: "#f4cf5a",
        moonHalo: "#d8d58a",
        far: "#1e4f6c",
        hills: "#24566f",
        hillsLight: "#4e8c94",
        grass: "#2a6a62",
        water: "#123f63",
        waterLight: "#f3a93b",
        window: "#ffb93a",
        wall: "#5f7f96",
        roof: "#1e3248",
        contour: "#081a26"
      }
    },
    "cafe-terrace": {
      title: "Café Terrace at Night (1888)",
      pigments: {
        skyDeep: "#0f1f5e",
        sky: "#24479c",
        skyLow: "#3a64b0",
        swirl: "#5f86c4",
        star: "#f7e7a2",
        moon: "#f9e39a",
        hills: "#d4a23a",
        hillsLight: "#f2cf5a",
        hillsShade: "#8a5a2a",
        grass: "#7a8c3a",
        grassLight: "#d8c45a",
        field: "#c98f36",
        fieldLight: "#f2d062",
        path: "#e0a24a",
        pathShade: "#8a5a3a",
        wall: "#e7b84a",
        wallLight: "#f8e08a",
        wallShade: "#7a6a8a",
        roof: "#2a3a7a",
        roofLight: "#e88a3a",
        window: "#ffef9a",
        water: "#22428a",
        waterLight: "#f6c64a",
        rock: "#9a7a5a"
      }
    }
  };

function $a() {
  return {
    bands: S(5.2),
    swirls: S(.75),
    vortex: S(.36),
    stars: S(1),
    halo: S(3.4),
    strokeLength: S(30),
    strokeWidth: S(6.5),
    streak: S(1),
    impasto: S(1),
    variety: S(1),
    rhythm: S(1.1),
    bandHeight: S(9),
    contour: S(2.4),
    contourInk: S(.85),
    windows: S(1),
    cypress: S(1)
  }
}
const vt = 12;
class Ga extends pt {
  constructor(e) {
    super(e, Is, Ps);
    P(this, "id", "vangogh");
    P(this, "look", $a());
    P(this, "things", $t(Array.from({
      length: vt
    }, () => new Et(0, .2, 0, 0)), "vec4"));
    P(this, "cypressFoot", S(new Et(0, 0, 0, 0)));
    P(this, "cypressSeed", S(0));
    P(this, "cypressInward", S(1));
    this.base.farHigh.value = .03, this.base.order.value = .78, this.base.stroke.value = 9
  }
  compose(e, t) {
    super.compose(e, t), this.placeCypress(e, t)
  }
  placeCypress(e, t) {
    const n = this.cypressFoot.value;
    n.set(0, 0, 0, 0);
    const a = this.patch.view;
    if (!a) return;
    const i = C => {
      const W = Math.sin((t + C) * 91.7) * 43758.5453;
      return W - Math.floor(W)
    };
    e.updateMatrixWorld();
    const h = e.position,
      g = -(t < .5 ? -1 : 1) * (.6 + i(60) * .2),
      m = new Qe(g, -1.12, .5).unproject(e).sub(h).normalize();
    let p = 0,
      r = -1;
    for (let C = 0; C < 160 && p < 420; C++)
      if (p += 3 + p * .04, h.y + m.y * p <= a.groundAt(h.x + m.x * p, h.z + m.z * p)[0]) {
        r = p;
        break
      } const b = Math.min(r > 0 ? r : 420, 240),
      f = h.x + m.x * b,
      d = h.z + m.z * b,
      L = a.groundAt(f, d)[0],
      x = new Qe(g, .52 + i(61) * .3, .5).unproject(e).sub(h).normalize(),
      j = Math.hypot(f - h.x, d - h.z),
      M = h.y + x.y * (j / Math.max(Math.hypot(x.x, x.z), .001)) - L;
    if (M < 4) return;
    n.set(f, L - 1.5, d, M), this.cypressSeed.value = i(62) * 6.283;
    const v = (f - h.x) / Math.max(j, .001),
      _ = (d - h.z) / Math.max(j, .001),
      N = e.matrixWorld.elements,
      A = -_ * N[0] + v * N[2];
    this.cypressInward.value = Math.sign(g < 0 ? A : -A) || 1
  }
  cypressOf(e) {
    const t = this.cypressFoot,
      n = t.w.mul(this.look.cypress),
      a = n.mul(.125),
      i = this.eye,
      h = y(t.x, t.z).sub(i.xz),
      u = Re(h.add(y(1e-4, 0))),
      g = me(e.xz, u),
      m = h.length().div($(g, 1e-4)),
      p = i.add(e.mul(m)),
      r = y(u.y.negate(), u.x),
      b = me(p.xz.sub(y(t.x, t.z)), r).div($(a, .001)),
      f = p.y.sub(t.y).div($(n, .001)),
      d = this.cypressSeed,
      L = f.mul(2.4).add(d).sin().sub(d.sin()).mul(.32),
      x = b.sub(L),
      j = (W, z) => w(1).add(W.mul(23).add(d.mul(5)).add(B(z.greaterThan(0), 1.9, 0)).sin().mul(.2)).add(W.mul(57).add(d.mul(3)).sin().mul(.09)).add(W.mul(131).add(d.mul(7)).sin().mul(.045)),
      k = w(1).sub(f).max(0).pow(.62).mul(F(.74, 1, O(0, .2, f))),
      M = x.abs().lessThan(k.mul(j(f, x))),
      v = f.div(.76),
      _ = x.sub(this.cypressInward.mul(w(.62).add(v.mul(.12)))),
      N = w(1).sub(v).max(0).pow(.6).mul(.52),
      A = _.abs().lessThan(N.mul(j(v.add(.37), _))),
      C = M.or(A).and(f.greaterThan(0)).and(f.lessThan(1)).and(g.greaterThan(0)).and(n.greaterThan(1));
    return {
      t: B(C, m, w(-1)),
      x,
      y: f,
      across: r,
      n: u
    }
  }
  standIn(e) {
    return this.cypressOf(e).t
  }
  placeSky(e, t) {
    const n = p => {
        const r = Math.sin((t + p) * 91.7) * 43758.5453;
        return r - Math.floor(r)
      },
      a = t < .5 ? -1 : 1,
      i = this.things.array,
      h = (p, r, b, f) => {
        const {
          bearing: d,
          rising: L
        } = e(r, b);
        i[p].set(d, L, f, 0)
      },
      u = .5 - a * (.06 + n(1) * .1);
    h(0, u - .12, .52 + n(2) * .1, 1), h(1, u + .14, .44 + n(3) * .1, -.8), h(2, .5 + a * (.36 + n(4) * .06), .2 + n(5) * .08, .065);
    const g = [
      [i[0].x, i[0].y],
      [i[2].x, i[2].y]
    ];
    let m = 3;
    for (let p = 0; p < 60 && m < vt; p++) {
      const r = .05 + n(10 + p * 2) * .9,
        b = .08 + n(11 + p * 2) * .62,
        {
          bearing: f,
          rising: d
        } = e(r, b);
      g.some(([x, j]) => Math.hypot(Ka(f - x), d - j) < .085) || (g.push([f, d]), i[m].set(f, d, .034 + n(40 + m) * .034, 0), m++)
    }
    for (; m < vt; m++) i[m].set(0, -2, 0, 0)
  }
  skyThing(e, t, n) {
    const a = this.things.element(ae(e));
    return {
      d: y(Gt(t.sub(a.x)).mul(n.cos()), n.sub(a.y)).div(this.tanHalf),
      size: a.z,
      t: a
    }
  }
  psi(e, t, n) {
    const a = this.look;
    let i = n.y.add(n.x.mul(2.6).add(1.3).sin().mul(.12)).add(n.x.mul(5.1).sub(n.y.mul(3)).add(.4).sin().mul(.05));
    for (const h of [0, 1]) {
      const {
        d: u,
        size: g
      } = this.skyThing(h, e, t);
      i = i.add(_t(u.length(), a.vortex).mul(g).mul(.42))
    }
    for (let h = 3; h < vt; h++) {
      const {
        d: u,
        size: g
      } = this.skyThing(h, e, t);
      i = i.add(_t(u.length(), g.mul(a.stars).mul(3.2).max(.001)).mul(B(g.greaterThan(0), .09, 0)))
    }
    return i
  }
  lay(e) {
    const {
      P: t,
      imp: n,
      plate: a
    } = e, i = this.look, {
      cB: h,
      wB: u,
      cS: g,
      wS: m,
      cM: p,
      wM: r,
      cK: b,
      wK: f
    } = n, d = be(t.canvas).toVar(), L = se(e.pin.div(i.strokeWidth.mul(1.6))), x = se(e.pin.div(i.strokeWidth.mul(1.1)).add(19.7)), j = O(.55, .75, L), k = O(.62, .8, x), M = e.p.y.div($(i.bandHeight, .5)).add(se(e.xz.div(150)).mul(2.4)).add(se(e.xz.div(46).add(3.1)).mul(.6)), v = O(.45, .12, ss(M)), _ = M.mul(Math.PI * 2).sin().mul(v).mul(i.rhythm), N = (z, q, V, U = !0) => {
      const R = U ? _ : w(0),
        H = e.lay(e.W, F(F(z, q, e.lit.mul(.12).add(R.max(0).mul(.5))), V, R.negate().max(0).mul(.62)), w(1), h, u),
        Z = e.lay(H, V, e.shade.mul(.8), g, m),
        le = e.lay(Z, q, j.mul(.6), p, r);
      return e.lay(le, V, k.mul(.55), p, r)
    }, A = this.skyColour(e), C = this.windows(e), W = this.cypressColour(e);
    return Le(a.equal(c.sky), () => {
      d.assign(A)
    }).ElseIf(a.equal(c.cypress), () => {
      d.assign(W)
    }).ElseIf(a.equal(c.far), () => {
      d.assign(N(F(t.far, t.farShade, e.farUp.mul(.5)), t.hills, t.farShade, !1))
    }).ElseIf(a.equal(c.mist), () => {
      d.assign(N(t.mist, t.far, t.farShade, !1))
    }).ElseIf(a.equal(c.meadow).or(a.equal(c.rock)), () => {
      d.assign(B(a.equal(c.rock), N(t.rock, t.hillsLight, t.rockShade), N(t.hills, t.hillsLight, t.hillsShade)))
    }).ElseIf(a.equal(c.grass), () => {
      d.assign(N(t.grass, t.grassLight, t.grassShade))
    }).ElseIf(a.equal(c.field), () => {
      d.assign(N(t.field, t.fieldLight, t.hillsShade))
    }).ElseIf(a.equal(c.forest), () => {
      d.assign(N(t.wood, t.woodLight, t.woodShade, !1))
    }).ElseIf(a.equal(c.tree), () => {
      d.assign(N(t.cypress, t.cypressLight, t.cypressShade, !1))
    }).ElseIf(a.equal(c.path), () => {
      d.assign(N(t.path, t.wallLight, t.pathShade, !1))
    }).ElseIf(a.equal(c.wall), () => {
      const z = N(t.wall, t.wallLight, t.wallShade, !1);
      d.assign(e.lay(z, t.window, C, b, f))
    }).ElseIf(a.equal(c.roof), () => {
      d.assign(N(t.roof, t.roofLight, t.contour, !1))
    }).Else(() => {
      const z = N(t.water, t.sky, t.skyDeep, !1),
        q = e.pin,
        V = O(.7, .85, se(y(q.x.div(14), q.y.div(2.2)))).mul(O(0, 600, e.dist).mul(.6).add(.4));
      d.assign(e.lay(z, t.waterLight, V.mul(.85), b, f))
    }), d
  }
  cypressColour(e) {
    const {
      P: t,
      imp: n
    } = e, {
      cB: a,
      wB: i,
      cS: h,
      wS: u,
      cM: g,
      wM: m
    } = n, p = this.cypressOf(e.ray), r = p.x.div(.8).clamp(-1, 1), b = p.across.mul(r).sub(p.n.mul(w(1).sub(r.mul(r)).sqrt())), f = this.sun, d = O(-.35, .6, me(b, y(f.x, f.z)).add(f.y.mul(.2))), L = p.y.mul(10).add(p.x.mul(.9)).add(se(y(p.x.mul(1.4), p.y.mul(6)).add(this.cypressSeed)).mul(1.8)).mul(Math.PI * 2).sin(), x = e.lay(e.W, F(t.cypress, t.cypressLight, d.mul(.05).add(L.max(0).mul(d.add(.25)).mul(.2))), w(1), a, i), j = e.lay(x, t.cypressShade, w(1).sub(d).mul(.6).add(L.negate().max(0).mul(.42)).min(1), h, u), k = y(p.x.mul(6.5).add(p.y.mul(14).add(this.cypressSeed).sin().mul(.6)), p.y.mul(7)), M = O(.66, .82, se(k.add(this.cypressSeed))), v = O(.6, .8, se(k.add(y(17.3, 3.1)))), _ = e.lay(j, t.cypressRust, M.mul(.5), g, m);
    return e.lay(_, t.cypressLight, v.mul(d.add(.2)).mul(.4), g, m)
  }
  skyColour(e) {
    const {
      P: t,
      imp: n,
      s: a,
      bearing: i,
      rising: h
    } = e, u = this.look, {
      cB: g,
      wB: m,
      cM: p,
      wM: r,
      cK: b,
      wK: f
    } = n, d = F(F(t.skyLow, t.sky, O(0, .4, a.y)), t.skyDeep, O(.45, 1.25, a.y)), L = e.lay(e.W, d, w(1), g, m), x = this.psi(i, h, a);
    let j = w(.38);
    for (const q of [0, 1]) {
      const {
        d: V
      } = this.skyThing(q, i, h);
      j = j.add(_t(V.length(), u.vortex.mul(1.5)).mul(.9))
    }
    const k = x.mul(u.bands).mul(Math.PI * 2).sin().mul(.5).add(.5),
      M = e.lay(L, t.swirl, O(.35, .8, k).mul(ie(j, 0, 1)).mul(u.swirls), p, r),
      v = e.lay(M, t.swirlLight, O(.72, .95, k).mul(ie(j.sub(.2), 0, 1)).mul(u.swirls), p, r),
      _ = this.skyThing(2, i, h),
      N = _.d.length(),
      A = _.size.mul(u.stars),
      C = O(A, A.mul(.92), N),
      W = O(A.mul(.84), A.mul(.74), _.d.sub(y(A.mul(.42), A.mul(.22))).length());
    let z = this.halo(e, v, N, A, t.moonHalo, t.moon);
    z = e.lay(z, t.moon, C.mul(.7), b, f), z = e.lay(z, F(t.star, t.starCore, .45), C.mul(w(1).sub(W)), b, f);
    for (let q = 3; q < vt; q++) {
      const V = this.skyThing(q, i, h),
        U = V.size.mul(u.stars).max(1e-4),
        R = V.d.length(),
        H = B(V.size.greaterThan(0), 1, 0);
      z = F(z, this.halo(e, z, R, U, t.halo, t.swirlLight), H), z = e.lay(z, t.star, O(U, U.mul(.85), R).mul(H), b, f), z = e.lay(z, t.starCore, O(U.mul(.55), U.mul(.35), R).mul(H), b, f)
    }
    return z
  }
  halo(e, t, n, a, i, h) {
    const u = this.look,
      {
        cK: g,
        wK: m
      } = e.imp,
      p = a.mul(u.halo),
      r = O(a.mul(1.55), a.mul(1.4), n).mul(.9),
      b = n.sub(a.mul(1.55)).div(a.mul(.72)),
      f = Oe(b),
      d = ze(b),
      L = O(.1, .24, d).mul(O(.9, .74, d)).mul(Ee(0, b)).mul(O(p, p.mul(.55), n)),
      x = f.sub(Oe(f.mul(.5)).mul(2)),
      j = e.lay(t, F(i, h, x), L.mul(w(.8).sub(f.mul(.12))), g, m);
    return e.lay(j, F(i, h, .35), r, g, m)
  }
  windows(e) {
    const t = y(e.xz.x.add(e.xz.y).mul(.42), e.p.y.mul(.55)),
      n = t.floor(),
      a = t.fract(),
      i = Ee(.55, Be(n.add(3.7))),
      h = Ee(.3, a.x).mul(Ee(a.x, .62)).mul(Ee(.35, a.y)).mul(Ee(a.y, .7)),
      u = O(1800, 500, e.dist);
    return h.mul(i).mul(u).mul(this.look.windows)
  }
  contours(e, t, n) {
    const {
      laid: a,
      size: i
    } = e, h = b => B(b.equal(c.grass).or(b.equal(c.field)).or(b.equal(c.path)).or(b.equal(c.rock)), w(c.meadow), B(b.equal(c.tree), w(c.forest), b)), u = b => a.load(Pe(ie(b, y(0), i.sub(1)))).level(ae(0)), g = h(e.plateOf(u(t).a)), m = e.zAt(t), p = g.equal(c.meadow).or(g.equal(c.wall)).or(g.equal(c.roof));
    let r = w(0);
    for (const [b, f] of [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1]
      ]) {
      const d = t.add(y(b, f).mul(n)),
        L = h(e.plateOf(u(d).a)),
        x = Ee(.5, L.sub(g)),
        j = Ee(this.base.silhouette, e.zAt(d).sub(m).div($(m, 1))).mul(B(p, w(1), w(0)));
      r = $(r, $(x, j))
    }
    return B(g.lessThan(.5), w(0), r)
  }
  hand(e) {
    const t = this.look,
      {
        P: n,
        laid: a,
        size: i,
        unit: h
      } = e,
      u = We(() => {
        const r = i,
          b = ge().mul(r),
          f = a.load(Pe(b)).level(ae(0)),
          d = e.plateOf(f.a),
          L = y(1, 0).toVar(),
          x = e.rayAt(ge()),
          j = e.skyOf(x),
          k = w(2).div(r),
          M = e.skyOf(e.rayAt(ge().add(y(k.x, 0)))),
          v = e.skyOf(e.rayAt(ge().add(y(0, k.y)))),
          _ = this.psi(j.bearing, j.rising, j.s),
          N = this.psi(M.bearing, M.rising, M.s).sub(_),
          A = this.psi(v.bearing, v.rising, v.s).sub(_),
          C = e.pointAt(b),
          W = e.pointAt(b.add(y(3, 0))),
          z = e.pointAt(b.add(y(0, 3))),
          q = W.y.sub(C.y),
          V = z.y.sub(C.y),
          U = e.pinAt(b),
          R = se(U.div(40)).sub(.5),
          H = se(U.div(110).add(5.3)).sub(.5),
          Z = e.zAt(b).mul(this.tanHalf.mul(2)).div(r.y).max(.001),
          le = this.cypressOf(x),
          ce = le.y.mul(14).add(le.x.mul(2.2)).add(this.cypressSeed).sin().mul(.5);
        Le(d.equal(c.sky).or(d.equal(c.far)), () => {
          L.assign(y(A, N.negate()))
        }).ElseIf(d.equal(c.cypress), () => {
          L.assign(y(ce.add(R.mul(.5)), 1))
        }).ElseIf(d.equal(c.forest).or(d.equal(c.tree)), () => {
          L.assign(y(R.mul(1.1), 1))
        }).ElseIf(d.equal(c.wall), () => {
          L.assign(y(.08, 1))
        }).ElseIf(d.equal(c.roof), () => {
          L.assign(y(q, V))
        }).ElseIf(d.equal(c.water), () => {
          L.assign(y(1, R.mul(.15)))
        }).Else(() => {
          const we = y(q, V),
            Se = O(.04, .3, we.length().div(Z.mul(3))),
            ke = Re(y(V, q.negate()).add(y(1e-6, 0))),
            E = Re(y(1, R.mul(.6).add(H.mul(1.1)))),
            D = y(ke.x.mul(ke.x).sub(ke.y.mul(ke.y)), ke.x.mul(ke.y).mul(2)),
            Y = y(E.x.mul(E.x).sub(E.y.mul(E.y)), E.x.mul(E.y).mul(2)),
            G = F(Y, D, Se),
            Q = G.y.atan(G.x).mul(.5);
          L.assign(y(Q.cos(), Q.sin()))
        });
        const J = Re(L.add(y(1e-6, 0)));
        return re(J.x.mul(J.x).sub(J.y.mul(J.y)), J.x.mul(J.y).mul(2), 0, 1)
      })(),
      g = ot(u, null, null, {
        type: ut,
        resolutionScale: .5
      }),
      m = r => {
        const b = g.sample(r.div(i)).xy,
          f = b.y.atan(b.x).mul(.5);
        return y(f.cos(), f.sin())
      };
    return We(() => {
      const r = e.here,
        b = a.load(Pe(r)).level(ae(0)),
        f = e.plateOf(b.a),
        d = B(f.equal(c.sky), w(1.15), B(f.equal(c.wall).or(f.equal(c.roof)), w(.42), B(f.equal(c.far).or(f.equal(c.path)), w(.7), w(1)))),
        L = B(f.equal(c.cypress), w(1.5), B(f.equal(c.forest).or(f.equal(c.tree)), w(1.2), B(f.equal(c.meadow).or(f.equal(c.grass)).or(f.equal(c.field)).or(f.equal(c.rock)), w(1.3), w(1)))),
        x = $(t.strokeWidth.mul(d), 1),
        j = $(t.strokeLength.mul(d).mul(L), x),
        k = 6,
        M = j.mul(h).div(k * 2),
        v = x.mul(2),
        _ = x.mul(.5),
        N = Ms(e.pin).clamp(-4, 4),
        A = Es(e.pin).clamp(-4, 4),
        C = pe => e.pin.add(N.mul(pe.x.sub(r.x))).add(A.mul(pe.y.sub(r.y))),
        W = N.x.mul(A.y).sub(A.x.mul(N.y)),
        z = pe => B(Ze(W).greaterThan(1e-6), y(A.y.mul(pe.x).sub(A.x.mul(pe.y)), N.x.mul(pe.y).sub(N.y.mul(pe.x))).div(W), pe.mul(h)),
        q = be(b.rgb).toVar(),
        V = w(1).toVar(),
        U = m(r),
        R = w(-1).toVar(),
        H = y(r).toVar(),
        Z = w(0).toVar(),
        le = w(0).toVar(),
        ce = w(0).toVar(),
        J = w(0).toVar(),
        we = Re(y(-.7, -.7)),
        Se = (pe, Ie, _e, Ne, Ve, He, Ce) => {
          const Ue = Ce * .5,
            Xe = Oe(Ie.div(v).add(Ue)),
            Ye = Be(Xe.add(y(Ce * 71.3, .5))),
            et = ze(Ye.mul(67.31)),
            st = ze(Ye.mul(137.9)),
            jt = ze(Ye.mul(251.3)),
            ue = Xe.add(.5).add(y(Ye, et).sub(.5).mul(.5)).sub(Ue).mul(v),
            at = Ie.sub(pe),
            Lt = $(me(at, at), 1e-6),
            It = ie(me(ue.sub(pe), at).div(Lt), 0, 1),
            ct = pe.add(at.mul(It)).sub(ue),
            gt = _e.add(It.mul(Lt.sqrt())),
            Pt = j.mul(jt.mul(.45).add(.55)).mul(.5),
            nt = gt.div(Pt),
            At = nt.mul(nt).mul(nt),
            ft = _.mul(st.mul(.3).add(.85)).mul(w(1).sub(At).max(0).sqrt()),
            Kt = He.greaterThan(.5).and(me(ct, ct).lessThan(ft.mul(ft))).and(st.greaterThan(R)),
            Ut = Ne.add(z(ue.sub(Ie))),
            ht = y(Ve.y.negate(), Ve.x),
            yt = Re(N.mul(ht.x).add(A.mul(ht.y)).add(y(1e-6, 0))),
            zt = me(ct, yt).div($(ft, .001)),
            Yt = me(ht, we);
          Le(Kt, () => {
            R.assign(st), H.assign(Ut), Z.assign(zt.abs()), le.assign(zt.mul(Yt).negate()), ce.assign(nt), J.assign(jt)
          })
        },
        ke = U;
      Se(e.pin, e.pin, w(0), r, ke, w(1), 0), Se(e.pin, e.pin, w(0), r, ke, w(1), 1);
      for (const pe of [1, -1]) {
        const Ie = y(r).toVar(),
          _e = ke.mul(pe).toVar(),
          Ne = w(1).toVar(),
          Ve = y(e.pin).toVar(),
          He = w(0).toVar();
        for (let Ce = 1; Ce <= k; Ce++) {
          Ie.addAssign(_e.mul(M));
          const Ue = m(Ie);
          _e.assign(B(me(Ue, _e).lessThan(0), Ue.negate(), Ue));
          const Xe = a.load(Pe(ie(Ie, y(0), i.sub(1)))).level(ae(0));
          Ne.mulAssign(B(e.plateOf(Xe.a).equal(f), w(1), w(0)));
          const Ye = Ne.mul(1 - Ce / (k + 1));
          q.addAssign(Xe.rgb.mul(Ye)), V.addAssign(Ye);
          const et = C(Ie);
          Se(Ve, et, He, Ie, _e, Ne, 0), Se(Ve, et, He, Ie, _e, Ne, 1), He.addAssign(et.sub(Ve).length()), Ve.assign(et)
        }
      }
      const D = se(y(Z.mul(5).add(J.mul(37)), J.mul(13))).greaterThan(O(.55, 1, ce).mul(.85)),
        Y = a.load(Pe(ie(H, y(0), i.sub(1)))).level(ae(0)),
        G = B(e.plateOf(Y.a).equal(f), Y.rgb, b.rgb),
        Q = ze(J.mul(7.31).add(.13)),
        te = G.mul(be(1.34, 1.42, 1.52)),
        he = G.mul(.66),
        fe = G.mul(J.sub(.5).mul(.24).add(1)),
        ne = pe => O(.03, .14, pe.sub(n.canvas).length()),
        Te = F(G, B(Q.greaterThan(.83), te, B(Q.lessThan(.14), he, fe)), t.variety.mul(ne(G))),
        je = q.div(V),
        Me = je.mul(w(1).sub(ne(je).mul(.26))),
        I = R.greaterThanEqual(0).and(D),
        T = be(B(I, Te, Me)).toVar(),
        X = ne(T),
        de = Z.clamp(0, 1),
        ye = se(y(de.mul(7).add(J.mul(53)), 3.3)),
        ve = B(I, X, w(0));
      T.mulAssign(w(1).add(ye.sub(.5).mul(.34).mul(t.streak).mul(ve)));
      const ee = le.clamp(-1, 1).add(ye.sub(.5).mul(.5)).mul(t.impasto).mul(.3).mul(ve);
      T.mulAssign(w(1).add(ie(ee, -.3, .3))), T.mulAssign(w(1).sub(O(.7, 1, de).mul(.2).mul(t.impasto).mul(ve)));
      const Fe = y(se(e.pin.mul(.05)), se(e.pin.mul(.05).add(7.7))).sub(.5).mul(h.mul(2.4)),
        Ge = this.contours(e, r.add(Fe), $(t.contour.mul(h), 1)),
        Ke = e.keyed,
        rt = F(T, be(n.contour).mul(w(1).sub(e.U.wet.mul(Ke.y))), Ge.mul(t.contourInk).mul(Ke.x)).mul(w(1).add(e.weave.mul(e.B.weave).mul(X.oneMinus().add(1))));
      return re(rt, 1)
    })()
  }
}

function Ka(o) {
  return Math.atan2(Math.sin(o), Math.cos(o))
}
const As = {
    canvas: "#f3eee2",
    skyHigh: "#8db0dc",
    sky: "#b6cfe8",
    skyWarm: "#f2dccb",
    cloud: "#fcf7ec",
    cloudShade: "#beb4d8",
    sun: "#f7ecd2",
    far: "#a8b4d8",
    farLight: "#d7d5eb",
    meadow: "#a3b65a",
    meadowLight: "#e3dc8c",
    meadowShade: "#8a90bc",
    grass: "#7aa556",
    grassLight: "#c8da74",
    grassShade: "#6a7cae",
    forest: "#5a8a50",
    forestLight: "#b6c870",
    forestShade: "#5d679a",
    field: "#ddc26b",
    fieldLight: "#f6e39b",
    poppy: "#d8432f",
    path: "#dcc2a0",
    pathShade: "#9d90c0",
    wall: "#f2e4cf",
    wallShade: "#a8a0cc",
    roof: "#c9653f",
    roofShade: "#8f5b8d",
    water: "#7ea7cf",
    waterLight: "#fcf2d3",
    waterShade: "#4a6aa7",
    rock: "#bdae96",
    rockShade: "#8c85ae",
    mist: "#d6d6ea",
    haze: "#dbd8ec"
  },
  zs = {
    poppies: {
      title: "Poppy Field near Argenteuil (1873)",
      pigments: {}
    },
    sunrise: {
      title: "Impression, Sunrise (1872)",
      pigments: {
        canvas: "#d9dcd8",
        skyHigh: "#7e95a8",
        sky: "#a3b2b8",
        skyWarm: "#e8b48c",
        cloud: "#c9c3c0",
        cloudShade: "#8d98aa",
        sun: "#f2652a",
        far: "#8195a8",
        farLight: "#b1b9c2",
        meadow: "#7f9a8e",
        meadowLight: "#c5a98a",
        meadowShade: "#4e6683",
        grass: "#64877e",
        grassLight: "#a8b09a",
        grassShade: "#3f5a77",
        forest: "#3d5d6a",
        forestLight: "#7d948c",
        forestShade: "#2b3f5e",
        field: "#a8a088",
        fieldLight: "#d6b48c",
        poppy: "#e4703a",
        water: "#6e8da6",
        waterLight: "#f08a46",
        waterShade: "#3d5675",
        haze: "#b9bfc6",
        mist: "#aab3bd",
        roof: "#8a6a6a",
        wall: "#c2bcb4"
      }
    },
    haystacks: {
      title: "Haystacks, end of summer (1891)",
      pigments: {
        skyHigh: "#c2b6d8",
        sky: "#e5c8c4",
        skyWarm: "#f6d3a2",
        cloud: "#fbe7cf",
        cloudShade: "#c9a2b8",
        sun: "#fbe2a6",
        far: "#b79cc4",
        farLight: "#e3c6cc",
        meadow: "#d9b45a",
        meadowLight: "#f4d68a",
        meadowShade: "#9672a6",
        grass: "#b5a456",
        grassLight: "#e9cf7c",
        grassShade: "#7d6c9c",
        forest: "#7f7a52",
        forestLight: "#d0a95e",
        forestShade: "#5d4c86",
        field: "#e8b45a",
        fieldLight: "#f8d98e",
        poppy: "#e26a3a",
        roof: "#d47a44",
        roofShade: "#9a5c88",
        water: "#b0a6cf",
        waterLight: "#fbe3b2",
        haze: "#e9cfd6",
        mist: "#e2cbd8"
      }
    },
    "water-lilies": {
      title: "Water Lilies (1906)",
      pigments: {
        skyHigh: "#7fa3c4",
        sky: "#a9c7d6",
        skyWarm: "#e6d8d6",
        meadow: "#7fa86a",
        meadowLight: "#c8d68a",
        meadowShade: "#5d6aa6",
        grass: "#5d9a6a",
        grassLight: "#a8cf7a",
        forest: "#3f6f5a",
        forestLight: "#86b06a",
        forestShade: "#3a4a86",
        field: "#a9bf6a",
        poppy: "#e08aa6",
        water: "#4f8fa8",
        waterLight: "#e9b8c8",
        waterShade: "#2f5a8a",
        haze: "#cfd6e6"
      }
    }
  };

function Ua() {
  return {
    radius: S(6.5),
    hardness: S(8),
    sharpness: S(8),
    alpha: S(1),
    dab: S(7),
    stroke: S(1.3),
    dabTone: S(.1),
    impasto: S(.5),
    bristle: S(2.6),
    bristles: S(1),
    hazeFrom: S(500),
    hazeTo: S(5200),
    haze: S(.6),
    flecks: S(1),
    poppies: S(1),
    clouds: S(.6),
    sun: S(1)
  }
}
const Ya = (() => {
    const n = (.33 + Math.cos(.58)) / Math.sin(.58) ** 2,
      a = [];
    for (let i = 0; i <= 3; i++)
      for (let h = -3; h <= 3; h++) {
        if (i === 0 && h <= 0) continue;
        const u = h / 3.5,
          g = i / 3.5;
        if (u * u + g * g > 1) continue;
        const m = u / 2,
          p = g / 2,
          r = new Array(8).fill(0),
          b = M => Math.max(0, M) ** 2;
        let f = .33 - n * m * m,
          d = .33 - n * p * p;
        r[0] = b(p + f), r[2] = b(-m + d), r[4] = b(-p + f), r[6] = b(m + d);
        const L = Math.SQRT1_2 * (m - p),
          x = Math.SQRT1_2 * (m + p);
        f = .33 - n * L * L, d = .33 - n * x * x, r[1] = b(x + f), r[3] = b(-L + d), r[5] = b(-x + f), r[7] = b(L + d);
        const j = r.reduce((M, v) => M + v, 0),
          k = Math.exp(-3.125 * (m * m + p * p)) / j;
        a.push({
          v: [u, g],
          w: r.map(M => M * k)
        })
      }
    return a
  })(),
  ms = o => {
    const s = o.x.div($(o.length(), 1e-6)),
      e = o.y.div($(o.length(), 1e-6));
    return Re(B(s.greaterThanEqual(0), y(s.add(1), e), y(e, w(1).sub(s))))
  },
  Qt = 6,
  Ct = 3,
  ps = 1.2,
  gs = (() => {
    const o = Array.from({
        length: Ct + 1
      }, (e, t) => Math.exp(-(t * t) / 5.120000000000001)),
      s = o[0] + 2 * o.slice(1).reduce((e, t) => e + t, 0);
    return o.map(e => e / s)
  })();
class Za extends pt {
  constructor(e) {
    super(e, As, zs);
    P(this, "id", "monet");
    P(this, "look", Ua());
    P(this, "sunAt", $t([new Et(0, .05, .06, 0)], "vec4"));
    this.base.farHigh.value = .028, this.base.order.value = .8, this.base.stroke.value = 8, this.base.weave.value = .045
  }
  placeSky(e, t) {
    const n = t < .5 ? -1 : 1,
      {
        bearing: a,
        rising: i
      } = e(.5 + n * (.2 + t * 7 % .15), .72);
    this.sunAt.array[0].set(a, i, .055, 0)
  }
  lay(e) {
    const {
      P: t,
      imp: n,
      plate: a
    } = e, i = this.look, {
      cB: h,
      wB: u,
      cS: g,
      wS: m,
      cM: p,
      wM: r,
      cK: b,
      wK: f
    } = n, d = e.lit, L = i.dab, x = O(.58, .78, se(e.pin.div(L.mul(y(3.2, 1.15))))).mul(i.flecks).mul(d.mul(.6).add(.4)), j = O(1400, 250, e.dist), k = O(.83, .9, se(e.pin.div(L.mul(1.1)).add(3.3))).mul(j).mul(i.poppies), M = O(i.hazeFrom, i.hazeTo, e.dist).mul(i.haze), v = (W, z, q, V, U) => {
      const R = F(q, F(W, z, d.mul(.6)), d),
        H = e.lay(e.W, F(e.W, R, .45), w(1), e.keyed.x, e.keyed.y),
        Z = e.lay(H, F(W, z, d.mul(d).mul(.65)), w(1), h, u),
        le = e.lay(Z, q, w(1).sub(d).mul(.62), g, m),
        ce = e.lay(le, V, U, p, r);
      return e.lay(ce, t.haze, M, b, f)
    }, _ = this.skyColour(e), N = e.pin.div(L), A = O(.66, .8, se(y(N.x.div(2.6), N.y.mul(1.4)))).mul(i.flecks).mul(d.mul(.7).add(.3)), C = be(t.canvas).toVar();
    return Le(a.equal(c.sky), () => {
      C.assign(_)
    }).ElseIf(a.equal(c.far).or(a.equal(c.mist)), () => {
      const W = F(t.far, t.farLight, e.farUp.oneMinus().mul(.3));
      C.assign(v(W, t.farLight, t.far, t.farLight, x.mul(.3)))
    }).ElseIf(a.equal(c.meadow), () => {
      C.assign(v(t.meadow, t.meadowLight, t.meadowShade, B(k.greaterThan(.5), t.poppy, t.meadowLight), $(x, k)))
    }).ElseIf(a.equal(c.grass), () => {
      C.assign(v(t.grass, t.grassLight, t.grassShade, B(k.greaterThan(.5), t.poppy, t.grassLight), $(x, k.mul(.8))))
    }).ElseIf(a.equal(c.field), () => {
      C.assign(v(t.field, t.fieldLight, t.meadowShade, t.poppy, $(k.mul(1.4), x.mul(.4)).min(1)))
    }).ElseIf(a.equal(c.forest).or(a.equal(c.tree)), () => {
      C.assign(v(t.forest, t.forestLight, t.forestShade, t.forestLight, x))
    }).ElseIf(a.equal(c.path).or(a.equal(c.rock)), () => {
      C.assign(B(a.equal(c.rock), v(t.rock, t.wall, t.rockShade, t.meadowLight, x.mul(.5)), v(t.path, t.wall, t.pathShade, t.meadowLight, x.mul(.5))))
    }).ElseIf(a.equal(c.wall), () => {
      C.assign(v(t.wall, t.wall, t.wallShade, t.skyWarm, x.mul(.4)))
    }).ElseIf(a.equal(c.roof), () => {
      C.assign(v(t.roof, t.meadowLight, t.roofShade, t.poppy, x.mul(.4)))
    }).Else(() => {
      const W = F(t.water, t.sky, O(150, 2e3, e.dist).mul(.55));
      C.assign(v(W, t.skyWarm, t.waterShade, t.waterLight, A))
    }), C
  }
  skyColour(e) {
    const {
      P: t,
      imp: n,
      s: a,
      bearing: i,
      rising: h
    } = e, u = this.look, {
      cB: g,
      wB: m,
      cM: p,
      wM: r,
      cK: b,
      wK: f
    } = n, d = F(F(t.skyWarm, t.sky, O(0, .35, a.y)), t.skyHigh, O(.35, 1.2, a.y)), L = e.lay(e.W, F(e.W, d, .45), w(1), e.keyed.x, e.keyed.y), x = e.lay(L, d, w(1), g, m), j = a.mul(y(1.4, 2.8)), M = se(j.add(y(3.1, .7))).mul(.58).add(se(j.mul(2.3).add(8.2)).mul(.28)).add(se(j.mul(5.1).add(1.9)).mul(.14)).add(a.y.mul(.18)).sub(.06), v = O(.52, .66, M).mul(O(.02, .16, a.y)).mul(u.clouds.mul(1.6).min(1)), _ = O(.66, .54, M).add(O(.25, .05, a.y)).min(1), N = e.lay(x, F(t.cloud, t.cloudShade, _.mul(.7)), v, p, r), A = this.sunAt.element(ae(0)), C = y(Gt(i.sub(A.x)).mul(h.cos()), h.sub(A.y)).div(this.tanHalf).length(), W = A.z, z = _t(C, W.mul(3)).mul(.45).add(O(W, W.mul(.85), C));
    return e.lay(N, t.sun, z.mul(u.sun).min(1), b, f)
  }
  hand(e) {
    const t = this.look,
      {
        laid: n,
        size: a,
        unit: i
      } = e,
      h = We(() => {
        const x = y(2).div(a),
          j = (V, U) => ie(n.sample(ge().add(x.mul(y(V, U)))).rgb, 0, 1),
          k = j(-1, -1),
          M = j(0, -1),
          v = j(1, -1),
          _ = j(-1, 0),
          N = j(1, 0),
          A = j(-1, 1),
          C = j(0, 1),
          W = j(1, 1),
          z = v.add(N.mul(2)).add(W).sub(k).sub(_.mul(2)).sub(A).div(4),
          q = A.add(C.mul(2)).add(W).sub(k).sub(M.mul(2)).sub(v).div(4);
        return re(me(z, z), me(q, q), me(z, q), 1)
      })(),
      u = ot(h, null, null, {
        type: ut,
        resolutionScale: .5
      }),
      g = We(() => {
        const x = y(2).div(a),
          j = be(0).toVar();
        let k = 0;
        for (let R = -2; R <= 2; R++)
          for (let H = -2; H <= 2; H++) {
            const Z = Math.exp(-(H * H + R * R) / 3.9199999999999995);
            k += Z, j.addAssign(u.sample(ge().add(x.mul(y(H, R)))).xyz.mul(Z))
          }
        const M = j.div(k),
          v = M.x,
          _ = M.y,
          N = M.z,
          A = v.sub(_).mul(v.sub(_)).add(N.mul(N).mul(4)).max(0).sqrt(),
          C = v.add(_).add(A).mul(.5),
          W = v.add(_).sub(A).mul(.5),
          z = y(C.sub(v), N.negate()),
          q = B(z.length().greaterThan(1e-7), z.normalize(), y(1, 0)),
          V = C.sub(W).div(C.add(W).add(.0015)),
          U = y(q.x.mul(q.x).sub(q.y.mul(q.y)), q.x.mul(q.y).mul(2));
        return re(U, V, 1)
      })(),
      m = ot(g, null, null, {
        type: ut,
        resolutionScale: .5
      }),
      p = We(() => {
        const x = m.sample(ge()),
          j = ie(x.z, 0, 1),
          k = ge().mul(a),
          M = (z, q) => e.plateOf(n.load(Pe(ie(k.add(y(z, q)), y(0), a.sub(1)))).level(ae(0)).a),
          v = M(0, 0),
          _ = M(4, 0).notEqual(v).or(M(-4, 0).notEqual(v)).or(M(0, 4).notEqual(v)).or(M(0, -4).notEqual(v)),
          N = v.equal(c.water).or(v.equal(c.meadow)).or(v.equal(c.grass)).or(v.equal(c.field)).or(v.equal(c.path)).or(v.equal(c.far)).or(v.equal(c.mist)),
          A = B(v.equal(c.sky), O(.5, .9, j), O(.04, .3, j).mul(B(N.and(_.not()), w(0), w(1)))),
          C = se(e.pinAt(k).div(70)).sub(.5).mul(.7),
          W = y(C.mul(2).cos(), C.mul(2).sin());
        return re(F(W, x.xy, A), 0, 1)
      })(),
      r = ot(p, null, null, {
        type: ut,
        resolutionScale: .5
      }),
      b = x => ms(r.sample(x.div(a)).xy),
      f = We(() => {
        const x = m.sample(ge()),
          j = ie(x.z, 0, 1),
          k = ms(x.xy),
          M = $(t.radius.mul(i), 1.5),
          v = M.mul(ie(t.alpha.add(j).div(t.alpha), .1, 2)),
          _ = M.mul(ie(t.alpha.div(t.alpha.add(j)), .1, 2)),
          N = y(k.y.negate(), k.x),
          A = Array.from({
            length: 8
          }, () => re(0).toVar()),
          C = Array.from({
            length: 8
          }, () => be(0).toVar()),
          W = ie(n.sample(ge()).rgb, 0, 1);
        for (let q = 0; q < 8; q++) A[q].addAssign(re(W.mul(1 / 8), w(1 / 8))), C[q].addAssign(W.mul(W).mul(1 / 8));
        for (const {
            v: q,
            w: V
          }
          of Ya) {
          const R = k.mul(v.mul(q[0])).add(N.mul(_.mul(q[1]))).div(a),
            H = ie(n.sample(ge().add(R)).rgb, 0, 1),
            Z = ie(n.sample(ge().sub(R)).rgb, 0, 1),
            le = H.mul(H),
            ce = Z.mul(Z);
          for (let J = 0; J < 8; J++) {
            const we = V[J];
            if (we < 1e-4) continue;
            A[J].addAssign(re(H.mul(we), w(we))), C[J].addAssign(le.mul(we));
            const Se = J + 4 & 7;
            A[Se].addAssign(re(Z.mul(we), w(we))), C[Se].addAssign(ce.mul(we))
          }
        }
        let z = re(0);
        for (let q = 0; q < 8; q++) {
          const V = A[q].xyz.div(A[q].w),
            U = C[q].div(A[q].w).sub(V.mul(V)).abs(),
            R = U.x.add(U.y).add(U.z),
            H = w(1).div(w(1).add(na(t.hardness.mul(1e3).mul(R), t.sharpness.mul(.5))));
          z = z.add(re(V.mul(H), H))
        }
        return re(z.xyz.div(z.w), 1)
      })(),
      d = ot(f, null, null, {
        type: ut
      });
    return We(() => {
      const x = e.here,
        j = m.sample(ge()),
        k = ie(j.z, 0, 1),
        M = b(x),
        v = e.plateOf(n.load(Pe(x)).level(ae(0)).a),
        _ = B(v.equal(c.sky), w(1.3), B(v.equal(c.wall).or(v.equal(c.roof)), w(.45), w(1))),
        N = $(t.dab, 1).mul(_),
        A = N.mul(t.stroke).mul(F(.8, 1.4, k)),
        C = i.mul(ps),
        W = A.sub(ps * Ct).max(0).mul(i).div(Qt - Ct),
        z = Ms(e.pin).clamp(-4, 4),
        q = Es(e.pin).clamp(-4, 4),
        V = Te => e.pin.add(z.mul(Te.x.sub(x.x))).add(q.mul(Te.y.sub(x.y))),
        U = $(t.bristle, .5),
        R = y(M.y.negate(), M.x),
        H = Re(z.mul(R.x).add(q.mul(R.y)).add(y(1e-6, 0))).mul(.5).toVar(),
        Z = N.mul(1.6),
        le = be(0).toVar(),
        ce = w(0).toVar(),
        J = w(0).toVar(),
        we = w(0).toVar(),
        Se = (Te, je, Me) => {
          Me > 0 && le.addAssign(d.sample(Te.div(a)).rgb.mul(Me));
          const I = je.div(U);
          ce.addAssign(se(I.add(H))), J.addAssign(se(I.sub(H))), we.addAssign(se(je.div(Z).add(7.7)))
        };
      Se(x, e.pin, gs[0]);
      for (const Te of [1, -1]) {
        const je = y(x).toVar(),
          Me = M.mul(Te).toVar();
        for (let I = 1; I <= Qt; I++) {
          je.addAssign(Me.mul(I <= Ct ? C : W));
          const T = b(je);
          Me.assign(B(me(T, Me).lessThan(0), T.negate(), T)), Se(je, V(je), gs[I] ?? 0)
        }
      }
      const ke = 1 / (2 * Qt + 1),
        E = ce.add(J).mul(ke * .5).sub(.5),
        D = ce.sub(J).mul(ke),
        Y = we.mul(ke).sub(.5),
        G = O(.9, 1.8, U.mul(i)),
        Q = O(.02, .07, Y).sub(O(-.02, -.07, Y)),
        te = be(.07, .035, -.07).mul(Q.mul(.5)).mul(t.dabTone.mul(10)),
        he = me(R, Re(y(-.7, -.7))),
        ne = le.add(te).mul(w(1).add(E.mul(t.dabTone.mul(t.bristles).mul(4)).mul(G))).mul(w(1).add(D.mul(he).mul(t.impasto).mul(.5).mul(G))).mul(w(1).add(e.weave.mul(e.B.weave)));
      return re(ne, 1)
    })()
  }
}
const Ns = {
    canvas: "#e2d6ba",
    charcoal: "#211c17",
    umber: "#5c442c",
    sienna: "#93633a",
    ochre: "#b48f57",
    ochreLight: "#dcc48e",
    grey: "#8b887c",
    greyLight: "#cdc7b3",
    greyDark: "#4e4a42",
    green: "#878d66",
    greenDark: "#4b5439",
    slate: "#6a737c",
    slateLight: "#a9b0b0"
  },
  Os = {
    horta: {
      title: "Houses on the Hill, Horta de Ebro (1909)",
      pigments: {}
    },
    cadaques: {
      title: "Cadaqués (1910)",
      pigments: {
        canvas: "#dcd6c6",
        umber: "#4f4a40",
        sienna: "#7c6a54",
        ochre: "#a49a80",
        ochreLight: "#d4cdb6",
        green: "#7f8574",
        greenDark: "#484e44",
        slate: "#5e6872",
        slateLight: "#a3abae"
      }
    },
    accordionist: {
      title: "The Accordionist (1911)",
      pigments: {
        canvas: "#d9c49a",
        charcoal: "#1c140c",
        umber: "#4e3420",
        sienna: "#8a5a30",
        ochre: "#b4884a",
        ochreLight: "#dcbd7e",
        grey: "#8a7a62",
        greyLight: "#c8b490",
        greyDark: "#4a3a2a",
        green: "#8a805a",
        greenDark: "#4e4630",
        slate: "#6a6458",
        slateLight: "#b0a48a"
      }
    }
  };

function Qa() {
  return {
    spread: S(.26),
    reach: S(.42),
    shift: S(.035),
    detail: S(.45),
    passage: S(1),
    fall: S(42),
    patchwork: S(.26),
    hue: S(.28),
    edge: S(1.4),
    edgeInk: S(.7),
    scaffold: S(.75),
    hatchGap: S(5.5),
    hatch: S(.55),
    traces: S(.55),
    margin: S(.8)
  }
}
const Mt = 30,
  fs = 5,
  Ja = Array.from({
    length: Mt
  }, (o, s) => {
    const e = Math.sin((s + 1) * 12.9898) * 43758.5453;
    return e - Math.floor(e)
  }),
  Xa = Array.from({
    length: Mt
  }, (o, s) => Math.sin((s + 3) * 78.233) > 0 ? 1 : -1);
class en extends pt {
  constructor(e) {
    super(e, Ns, Os);
    P(this, "id", "picasso");
    P(this, "look", Qa());
    P(this, "lines", $t(Array.from({
      length: Mt
    }, () => new Et(.5, .5, 0, 0)), "vec4"));
    this.base.farHigh.value = .04, this.base.order.value = .85, this.base.stroke.value = 14, this.base.weave.value = .04
  }
  placeSky(e, t) {
    let n = Math.floor(t * 1e6) + 7;
    const a = () => (n = n * 16807 % 2147483647, n / 2147483647),
      i = this.look,
      h = i.spread.value,
      u = i.reach.value,
      g = this.lines.array;
    for (let m = 0; m < Mt; m++) {
      const p = () => (a() + a() + a() - 1.5) * h * 1.6,
        r = Math.min(.97, Math.max(.03, .5 + p() * 1.2)),
        b = Math.min(.97, Math.max(.03, .5 + p())),
        f = a(),
        d = f < .38 ? Math.PI / 2 + (a() - .5) * .14 : f < .53 ? (a() - .5) * .1 : f < .8 ? (a() < .5 ? 1 : -1) * (.95 + a() * .2) : (a() < .5 ? 1 : -1) * (.7 + a() * .15),
        L = m < fs ? 2.4 : u * (.35 + a() * 1.1);
      g[m].set(r, b, d, L)
    }
  }
  lay(e) {
    const {
      P: t,
      imp: n,
      plate: a
    } = e, {
      cB: i,
      wB: h,
      cS: u,
      wS: g
    } = n, m = (r, b, f) => {
      const d = e.lay(e.W, F(r, b, e.lit.mul(.5)), w(1), i, h);
      return e.lay(d, f, e.shade.mul(.7), u, g)
    }, p = be(t.canvas).toVar();
    return Le(a.equal(c.sky).or(a.equal(c.mist)), () => {
      p.assign(m(F(t.slateLight, t.greyLight, O(0, .8, e.s.y)), t.greyLight, t.grey))
    }).ElseIf(a.equal(c.far), () => {
      p.assign(m(t.grey, t.greyLight, t.greyDark))
    }).ElseIf(a.equal(c.meadow).or(a.equal(c.field)), () => {
      p.assign(m(t.ochre, t.ochreLight, t.umber))
    }).ElseIf(a.equal(c.grass), () => {
      p.assign(m(t.green, t.ochreLight, t.greenDark))
    }).ElseIf(a.equal(c.forest).or(a.equal(c.tree)), () => {
      p.assign(m(t.greenDark, t.green, t.charcoal))
    }).ElseIf(a.equal(c.path).or(a.equal(c.rock)), () => {
      p.assign(m(t.grey, t.greyLight, t.greyDark))
    }).ElseIf(a.equal(c.wall), () => {
      p.assign(m(t.ochreLight, t.canvas, t.ochre))
    }).ElseIf(a.equal(c.roof), () => {
      p.assign(m(t.sienna, t.ochre, t.umber))
    }).Else(() => {
      p.assign(m(t.slate, t.slateLight, t.greyDark))
    }), p
  }
  hand(e) {
    const t = this.look,
      {
        P: n,
        laid: a,
        size: i,
        unit: h
      } = e;
    return We(() => {
      const u = e.here,
        g = this.pinAspect,
        m = $(t.fall, 2),
        p = $(t.edge, .6),
        r = I => {
          let T = w(0),
            X = w(0),
            de = w(0),
            ye = w(0);
          for (let ve = 0; ve < Mt; ve++) {
            const ee = this.lines.element(ae(ve)),
              Fe = y(ee.x.mul(g), ee.y),
              Ge = y(ee.z.cos(), ee.z.sin()),
              Ke = I.sub(Fe),
              lt = me(Ke, y(Ge.y.negate(), Ge.x)),
              rt = Ze(me(Ke, Ge)),
              pe = ee.w.mul(.5),
              Ie = Ee(rt, pe.mul(1.3));
            T = T.add(Ee(0, lt).mul(Ie).mul(Ja[ve]));
            const _e = O(pe, pe.mul(.75), rt),
              Ne = Ze(lt).mul(1e3),
              Ve = Ne.div(m).negate().exp().mul(_e),
              He = Ee(0, lt.mul(Xa[ve]));
            X = X.add(Ve.mul(He)), de = de.add(Ve.mul(He.oneMinus()));
            const Ce = O(p, p.mul(.3), Ne).mul(_e);
            ye = $(ye, Ce.mul(ve < fs ? t.scaffold : 1))
          }
          return {
            id: T,
            shade: X,
            light: de,
            drawn: ye
          }
        },
        b = e.pinsAt(u),
        f = r(b.xy.div(1e3)),
        d = w(f.id).toVar(),
        L = w(f.shade).toVar(),
        x = w(f.light).toVar(),
        j = w(f.drawn).toVar(),
        k = y(b.xy).toVar();
      Le(e.toSecond.greaterThan(0), () => {
        const I = Be(y(ze(f.id).mul(61.3), 7.7));
        Le(I.lessThan(e.toSecond), () => {
          const T = r(b.zw.div(1e3));
          d.assign(T.id), L.assign(T.shade), x.assign(T.light), j.assign(T.drawn), k.assign(b.zw)
        })
      });
      const M = k.div(1e3),
        v = ze(d),
        _ = Be(y(v.mul(91.7), 3.1)),
        N = Be(y(v.mul(37.3), 8.9)),
        A = Be(y(v.mul(53.9), 1.7)),
        C = y(_, N).sub(.5).mul(t.shift).mul(i.y).mul(2),
        W = I => a.load(Pe(ie(I, y(0), i.sub(1)))).level(ae(0)),
        z = u.add(C),
        q = W(z),
        V = m.mul(h).mul(.6),
        U = W(z.add(y(V, 0))).add(W(z.sub(y(V, 0)))).add(W(z.add(y(0, V)))).add(W(z.sub(y(0, V)))).mul(.25),
        R = F(U.rgb, q.rgb, t.detail),
        H = e.stage(e.U.shade, tt.shade).x,
        Z = ie(Ft(R).mul(w(1).sub(ie(L, 0, 1.4).mul(t.passage).mul(.42).mul(H)).add(ie(x, 0, 1).mul(t.passage).mul(.22).mul(H))).add(A.sub(.5).mul(t.patchwork).mul(H)), 0, 1),
        ce = F((I => {
          const T = F(n.charcoal, n.umber, O(0, .22, I)),
            X = F(T, n.ochre, O(.22, .45, I)),
            de = F(X, n.ochreLight, O(.45, .7, I));
          return F(de, n.canvas, O(.7, .95, I))
        })(Z), R.mul(Z.div($(Ft(R), .02))), t.hue).toVar(),
        J = e.stage(e.U.marks, tt.marks).x,
        we = Oe(N.mul(4)).mul(.5).add(.8),
        Se = y(we.cos(), we.sin()),
        ke = $(t.hatchGap, 2),
        E = me(k, Se).div(ke),
        D = me(k, y(Se.y.negate(), Se.x)).div(ke.mul(4)),
        Y = O(.34, .12, Ze(ze(E).sub(.5))).mul(Ee(.42, se(y(Oe(E).mul(.37), D)))),
        G = Ee(A, t.hatch);
      ce.assign(F(ce, B(Z.lessThan(.5), n.charcoal, n.umber), Y.mul(G).mul(.28).mul(J)));
      const Q = e.keyed,
        te = F(ce, n.charcoal, j.mul(t.edgeInk).mul(Q.x)).toVar(),
        he = e.edges(u, $(h.mul(1.2), 1));
      te.assign(F(te, n.charcoal, he.mul(t.traces).mul(Q.x)));
      const fe = O(.5, 1.02, qt(M.div(y(g, 1)).sub(.5).mul(y(1.35, 1.7)))).mul(t.margin),
        ne = e.stage(e.U.bokashi, tt.bokashi).x,
        Te = F(te, F(te, n.canvas, .62), fe.mul(ne)),
        Me = F(Te, Te.mul(be(1.04, 1, .9)), ne.mul(.6)).mul(w(1).add(e.weave.mul(e.B.weave)));
      return re(Me, 1)
    })()
  }
}
const qs = {
    canvas: "#f7f3e8",
    white: "#fbfaf4",
    black: "#131313",
    yellow: "#f6d11b",
    red: "#dc2c25",
    blue: "#1c5db3",
    sky: "#cfe4f5",
    dot: "#2a72c5",
    green: "#2c9a4e",
    greenDark: "#16653a"
  },
  _s = {
    primary: {
      title: "Landscape with Figures (1965)",
      pigments: {}
    },
    "sinking-sun": {
      title: "Sinking Sun (1964)",
      pigments: {
        sky: "#fbe68a",
        dot: "#e8a417",
        yellow: "#f6c51b",
        blue: "#17489a",
        green: "#1f7f9a",
        greenDark: "#13466e"
      }
    },
    seascape: {
      title: "Seascape (1965)",
      pigments: {
        sky: "#d9ecf6",
        dot: "#3a8fd0",
        yellow: "#ffe14a",
        red: "#e8452e",
        blue: "#1f6fc0",
        green: "#46b0a0",
        greenDark: "#1f7a72"
      }
    }
  };

function tn() {
  return {
    dot: S(10),
    dotSize: S(.34),
    graded: S(.55),
    stripe: S(9),
    stripeWidth: S(.3),
    black: S(.35),
    line: S(6),
    clouds: S(.55),
    sun: S(1),
    rays: S(1)
  }
}
class sn extends pt {
  constructor(e) {
    super(e, qs, _s);
    P(this, "id", "lichtenstein");
    P(this, "look", tn());
    P(this, "sunAt", $t([new Et(0, .1, .12, 0)], "vec4"));
    this.base.farHigh.value = .05, this.base.order.value = .35, this.base.stroke.value = 26, this.base.weave.value = .015, this.pull.blotch.value = .15, this.pull.tooth.value = .02
  }
  placeSky(e, t) {
    const n = t < .5 ? -1 : 1,
      {
        bearing: a,
        rising: i
      } = e(.5 + n * (.24 + t * 5 % .12), .58);
    this.sunAt.array[0].set(a, i, .13, 0)
  }
  sunOf(e, t) {
    const n = this.sunAt.element(ae(0));
    return {
      d: y(Gt(e.sub(n.x)).mul(t.cos()), t.sub(n.y)).div(this.tanHalf),
      r: n.z
    }
  }
  refine(e) {
    const t = this.look,
      n = e.s.mul(y(1.2, 3.4)),
      i = se(n.add(y(5.1, 2.3))).mul(.65).add(se(n.mul(2.1).add(1.7)).mul(.35)).add(e.s.y.mul(.08)).greaterThan(w(.8).sub(t.clouds.mul(.25))).and(e.s.y.greaterThan(.08)).and(t.clouds.greaterThan(0)),
      {
        d: h,
        r: u
      } = this.sunOf(e.bearing, e.rising),
      g = h.length().lessThan(u).and(t.sun.greaterThan(0));
    Le(e.plate.equal(c.sky), () => {
      Le(g, () => {
        e.plate.assign(c.sun)
      }).ElseIf(i, () => {
        e.plate.assign(c.cloud)
      })
    })
  }
  dots(e, t, n, a) {
    const i = y(e.x.add(e.y), e.y.sub(e.x)).mul(Math.SQRT1_2).div(t),
      u = ze(i).sub(.5).length().mul(t),
      g = n.mul(t).mul(.5),
      m = O(g.add(a), g.sub(a), u),
      p = n.mul(n).mul(Math.PI / 4);
    return F(m, p, O(.2, .45, a.div(t)))
  }
  lay(e) {
    const {
      P: t,
      imp: n,
      plate: a
    } = e, i = this.look, {
      cB: h,
      wB: u,
      cS: g,
      wS: m,
      cM: p,
      wM: r,
      cK: b,
      wK: f
    } = n, d = e.pin, L = ss(d).length().mul(.6).max(.05), x = $(i.dot, 2), j = this.dots(d, x, i.dotSize, L), k = this.dots(d, x, i.dotSize.add(O(0, 1.1, e.s.y).mul(i.graded).mul(b)).min(.95), L), M = $(i.stripe, 2), v = O(i.stripeWidth.mul(.5).add(.05), i.stripeWidth.mul(.5).sub(.05), Ze(ze(d.x.add(d.y).div(M)).sub(.5))), _ = H => e.lay(e.W, H, w(1), h, u), {
      d: N,
      r: A
    } = this.sunOf(e.bearing, e.rising), C = N.y.atan(N.x), W = Ze(ze(C.mul(14 / (Math.PI * 2))).sub(.5)).mul(Math.PI * 2 / 14).mul(N.length()).mul(e.size.y.mul(.5)), z = $(i.line.mul(e.unit).mul(.45), 1.5), q = O(z.add(.8), z.sub(.8), W).mul(O(A.mul(1.15), A.mul(1.3), N.length())).mul(O(A.mul(3.2), A.mul(2.6), N.length())).mul(i.rays).mul(i.sun), V = d, U = O(.12, .05, Ze(ze(V.y.div(11).add(V.x.div(60).sin().mul(.18)).add(se(V.div(80)).mul(.6))).sub(.5))).mul(Ee(.35, se(V.mul(y(.02, .1))))), R = be(t.canvas).toVar();
    return Le(a.equal(c.sky), () => {
      const H = _(t.sky),
        Z = e.lay(H, t.dot, k, p, r);
      R.assign(e.lay(Z, t.black, q, b, f))
    }).ElseIf(a.equal(c.cloud), () => {
      R.assign(_(t.white))
    }).ElseIf(a.equal(c.sun), () => {
      R.assign(_(t.yellow))
    }).ElseIf(a.equal(c.far), () => {
      const H = _(t.sky);
      R.assign(e.lay(H, t.blue, this.dots(d, x, w(.62), L), p, r))
    }).ElseIf(a.equal(c.mist), () => {
      R.assign(e.lay(_(t.white), t.dot, j.mul(.8), p, r))
    }).ElseIf(a.equal(c.meadow), () => {
      R.assign(e.lay(_(t.yellow), t.black, v.mul(e.shade), g, m))
    }).ElseIf(a.equal(c.field), () => {
      const H = e.lay(_(t.yellow), t.red, j, p, r);
      R.assign(e.lay(H, t.black, v.mul(e.shade), g, m))
    }).ElseIf(a.equal(c.grass), () => {
      R.assign(e.lay(_(t.green), t.greenDark, e.shade, g, m))
    }).ElseIf(a.equal(c.forest).or(a.equal(c.tree)), () => {
      const H = B(e.lit.lessThan(i.black), w(1), w(0)),
        Z = e.lay(_(t.green), t.greenDark, e.shade.mul(v.max(.4)), g, m);
      R.assign(e.lay(Z, t.black, H, g, m))
    }).ElseIf(a.equal(c.path), () => {
      R.assign(e.lay(_(t.white), t.black, v.mul(e.shade), g, m))
    }).ElseIf(a.equal(c.wall), () => {
      R.assign(e.lay(_(t.white), t.dot, j.mul(e.shade), g, m))
    }).ElseIf(a.equal(c.roof), () => {
      R.assign(e.lay(_(t.red), t.black, v.mul(e.shade), g, m))
    }).ElseIf(a.equal(c.rock), () => {
      const H = e.lay(_(t.white), t.black, this.dots(d, x, w(.3), L), p, r);
      R.assign(e.lay(H, t.black, v.mul(e.shade), g, m))
    }).Else(() => {
      R.assign(e.lay(_(t.blue), t.white, U, p, r))
    }), R
  }
  hand(e) {
    const t = this.look,
      {
        P: n,
        laid: a,
        size: i,
        unit: h
      } = e;
    return We(() => {
      const u = e.here,
        g = a.load(Pe(u)).level(ae(0)),
        m = e.plateOf(g.a),
        p = e.zAt(u),
        r = $(t.line.mul(h).mul(.5), 1);
      let b = w(0);
      for (const x of [.4, .7, 1]) {
        let j = w(0);
        for (let k = 0; k < 8; k++) {
          const M = k / 8 * Math.PI * 2,
            v = u.add(y(Math.cos(M), Math.sin(M)).mul(r.mul(x))),
            _ = a.load(Pe(ie(v, y(0), i.sub(1)))).level(ae(0)),
            N = Ee(.5, Ze(e.plateOf(_.a).sub(m))),
            A = e.zAt(v),
            C = xt(A, p),
            W = e.plateOf(_.a),
            z = m.greaterThan(2.5).and(m.lessThan(4.5)).and(W.greaterThan(2.5)).and(W.lessThan(4.5)),
            q = m.equal(c.mist).and(W.equal(c.mist)),
            V = B(z.or(q), w(0), Ee(e.B.silhouette, Ze(A.sub(p)).div($(C, 1))));
          j = $(j, $(N, V))
        }
        b = b.add(j.div(3))
      }
      const f = e.keyed,
        L = F(g.rgb, n.black, ie(b, 0, 1).mul(f.x)).mul(w(1).add(e.weave.mul(e.B.weave)));
      return re(L, 1)
    })()
  }
}
const xe = {
    vangogh: {
      id: "vangogh",
      title: "Van Gogh",
      painter: "Vincent van Gogh",
      after: "The Starry Night (June 1889)",
      series: "Starry Nights over a Patch of Earth",
      medium: "Oil on canvas",
      defaults: Is,
      palettes: Ps,
      make: o => new Ga(o),
      theme: "wb",
      vars: [
        ["--wb-paper", "canvas"],
        ["--wb-ink", "contour"],
        ["--wb-indigo", "sky"],
        ["--wb-seal", "moon"],
        ["--wb-peak", "far"],
        ["--wb-snow", "starCore"],
        ["--wb-mist-edge", "moonHalo"]
      ],
      paper: "canvas",
      swatch: ["sky", "star", "cypress"]
    },
    monet: {
      id: "monet",
      title: "Monet",
      painter: "Claude Monet",
      after: "Impressionism (1872–91)",
      series: "Impressions of a Patch of Earth",
      medium: "Oil on canvas",
      defaults: As,
      palettes: zs,
      make: o => new Za(o),
      theme: "wb",
      vars: [
        ["--wb-paper", "canvas"],
        ["--wb-ink", "forestShade"],
        ["--wb-indigo", "waterShade"],
        ["--wb-seal", "poppy"],
        ["--wb-peak", "far"],
        ["--wb-snow", "cloud"],
        ["--wb-mist-edge", "skyWarm"]
      ],
      paper: "canvas",
      swatch: ["sky", "meadow", "poppy"]
    },
    picasso: {
      id: "picasso",
      title: "Picasso",
      painter: "Pablo Picasso",
      after: "Analytical Cubism (1909–12)",
      series: "Houses on a Patch of Earth",
      medium: "Oil on canvas",
      defaults: Ns,
      palettes: Os,
      make: o => new en(o),
      theme: "wb",
      vars: [
        ["--wb-paper", "canvas"],
        ["--wb-ink", "charcoal"],
        ["--wb-indigo", "umber"],
        ["--wb-seal", "sienna"],
        ["--wb-peak", "grey"],
        ["--wb-snow", "ochreLight"],
        ["--wb-mist-edge", "ochre"]
      ],
      paper: "canvas",
      swatch: ["ochre", "greyLight", "umber"]
    },
    lichtenstein: {
      id: "lichtenstein",
      title: "Lichtenstein",
      painter: "Roy Lichtenstein",
      after: "Pop Art (1964–65)",
      series: "Pop Views of a Patch of Earth",
      medium: "Oil and Magna on canvas",
      defaults: qs,
      palettes: _s,
      make: o => new sn(o),
      theme: "ic",
      vars: [
        ["--ic-paper", "white"],
        ["--ic-ink", "black"],
        ["--ic-sky-top", "blue"],
        ["--ic-sky", "dot"],
        ["--ic-horizon", "sky"],
        ["--ic-sand", "red"],
        ["--ic-glow", "yellow"]
      ],
      paper: "canvas",
      swatch: ["sky", "yellow", "red"]
    }
  },
  Cs = [...new Set(Object.values(xe).flatMap(o => o.vars.map(([s]) => s)))],
  ns = o => Object.keys(xe[o].palettes);

function os(o, s) {
  const e = xe[o],
    t = ns(o)[0];
  return {
    ...e.defaults,
    ...(e.palettes[s] ?? e.palettes[t]).pigments
  }
}

function Rs(o, s) {
  const e = ns(o),
    t = e.length;
  return e[((Math.round(s) - 36) % t + t) % t]
}
const an = [{
    id: "key",
    name: "Key block",
    prints: "The lines, in sumi",
    stage: "key",
    pigment: "ink",
    seconds: 2.4
  }, {
    id: "yellow",
    name: "Yellow",
    prints: "The hills, the fields",
    plates: [$e.meadow, $e.field],
    pigment: "meadow",
    seconds: 2
  }, {
    id: "ochre",
    name: "Ochre",
    prints: "Thatch",
    plates: [$e.thatch],
    pigment: "thatch",
    seconds: 1.4
  }, {
    id: "violet",
    name: "Grey violet",
    prints: "Roads and yards",
    plates: [$e.path],
    pigment: "path",
    seconds: 1.4
  }, {
    id: "greens",
    name: "Greens",
    prints: "Grass, trees, the forest",
    plates: [$e.grass, $e.forest, $e.tree],
    pigment: "forest",
    seconds: 2
  }, {
    id: "indigo",
    name: "Indigo grey",
    prints: "Rock, the far peak (its snow the paper)",
    plates: [$e.rock, $e.peak, $e.snow],
    pigment: "rock",
    seconds: 1.5
  }, {
    id: "blue",
    name: "Blue",
    prints: "Water",
    plates: [$e.water],
    pigment: "water",
    seconds: 1.7
  }, {
    id: "shade",
    name: "Shade blocks",
    prints: "Each plate’s darker pigment",
    stage: "shade",
    pigment: "forestShade",
    fade: "meadowShade",
    seconds: 2
  }, {
    id: "marks",
    name: "Marks",
    prints: "The stipple, the fields’ rows, the water’s lines",
    stage: "marks",
    pigment: "stipple",
    seconds: 1.8
  }, {
    id: "bokashi",
    name: "Bokashi",
    prints: "The sky’s band, the deep water, the mist’s edge, the peak’s top",
    stage: "bokashi",
    pigment: "skyTop",
    fade: "mistEdge",
    seconds: 2.6
  }],
  nn = [{
    id: "key",
    name: "Pen line",
    prints: "The ligne claire, the black plate",
    stage: "key",
    pigment: "ink",
    seconds: 2.4
  }, {
    id: "sky",
    name: "Sky",
    prints: "The sky’s bands, the clouds, the ringed planet, the far range",
    plates: [K.sky, K.cloud, K.moon, K.ring, K.range, K.rangeShade],
    pigment: "sky",
    fade: "horizon",
    seconds: 2
  }, {
    id: "sand",
    name: "Sand",
    prints: "The sands, the fields",
    plates: [K.sand, K.field],
    pigment: "sand",
    seconds: 2
  }, {
    id: "greens",
    name: "Jungle",
    prints: "The jungle, trees, moss",
    plates: [K.jungle, K.tree, K.moss],
    pigment: "jungle",
    seconds: 1.8
  }, {
    id: "rock",
    name: "Rock",
    prints: "Rock, roads, the buttes",
    plates: [K.rock, K.road, K.mesa, K.mesaShade],
    pigment: "mesa",
    seconds: 1.6
  }, {
    id: "walls",
    name: "Walls and craft",
    prints: "Walls and roofs, domes, masts, the craft and their puffs, the wreck, crystals, bones, the traveller",
    plates: [K.building, K.buildingShade, K.roof, K.roofShade, K.crystal, K.crystalShade, K.bone, K.boneShade, K.cloak, K.cloakShade, K.craft, K.craftShade, K.glass, K.mast, K.mastShade, K.dome, K.domeShade, K.wreck, K.wreckShade, K.puff, K.glow],
    pigment: "domeShade",
    seconds: 1.6
  }, {
    id: "water",
    name: "Water",
    prints: "Water, its depths",
    plates: [K.water],
    pigment: "water",
    seconds: 1.6
  }, {
    id: "shade",
    name: "Shade",
    prints: "Each colour’s shade, a hue apart",
    stage: "shade",
    pigment: "sandShade",
    fade: "buildingShade",
    seconds: 2
  }, {
    id: "marks",
    name: "Hatching",
    prints: "The pen’s hatching, the stipple, pebbles, glints, windows",
    stage: "marks",
    pigment: "ink",
    seconds: 1.8
  }, {
    id: "bokashi",
    name: "Haze",
    prints: "The far haze, the land paling into it",
    stage: "bokashi",
    pigment: "haze",
    fade: "horizon",
    seconds: 2.4
  }],
  on = [{
    id: "key",
    name: "Contours",
    prints: "The drawing, in dark blue strokes",
    stage: "key",
    pigment: "contour",
    seconds: 2.2
  }, {
    id: "sky",
    name: "Night sky",
    prints: "The sky’s blues, ultramarine to cobalt",
    plates: [c.sky],
    pigment: "sky",
    fade: "skyLow",
    seconds: 2
  }, {
    id: "far",
    name: "Far hills",
    prints: "The hills along the horizon, the haze at the edge",
    plates: [c.far, c.mist],
    pigment: "far",
    seconds: 1.4
  }, {
    id: "hills",
    name: "Hills and fields",
    prints: "The hills, the grass, the fields, rock",
    plates: [c.meadow, c.grass, c.field, c.rock],
    pigment: "hills",
    seconds: 2
  }, {
    id: "cypress",
    name: "Cypresses",
    prints: "The trees, the forest, flames of near-black green",
    plates: [c.forest, c.tree, c.cypress],
    pigment: "cypress",
    seconds: 1.8
  }, {
    id: "village",
    name: "Village",
    prints: "The walls, the roofs, the lanes",
    plates: [c.wall, c.roof, c.path],
    pigment: "wall",
    seconds: 1.6
  }, {
    id: "water",
    name: "Water",
    prints: "The water, deep blue",
    plates: [c.water],
    pigment: "water",
    seconds: 1.4
  }, {
    id: "shade",
    name: "Shadows",
    prints: "Each colour’s shadow, deeper blue",
    stage: "shade",
    pigment: "hillsShade",
    fade: "wallShade",
    seconds: 1.8
  }, {
    id: "marks",
    name: "Swirls",
    prints: "The sky’s swirls, the strokes’ light and dark",
    stage: "marks",
    pigment: "swirl",
    seconds: 2.4
  }, {
    id: "bokashi",
    name: "Stars and moon",
    prints: "The stars, the moon, their halos, the lit windows",
    stage: "bokashi",
    pigment: "star",
    fade: "moon",
    seconds: 2.4
  }],
  ln = [{
    id: "key",
    name: "Ébauche",
    prints: "The whole laid in thin and pale",
    stage: "key",
    pigment: "haze",
    seconds: 2
  }, {
    id: "sky",
    name: "Sky",
    prints: "The sky, warm at the horizon, the sun",
    plates: [c.sky],
    pigment: "sky",
    fade: "skyWarm",
    seconds: 1.8
  }, {
    id: "far",
    name: "Far hills",
    prints: "The far hills, almost sky",
    plates: [c.far, c.mist],
    pigment: "far",
    seconds: 1.2
  }, {
    id: "meadows",
    name: "Meadows",
    prints: "The meadows, the grass, the fields",
    plates: [c.meadow, c.grass, c.field],
    pigment: "meadow",
    seconds: 2
  }, {
    id: "trees",
    name: "Trees",
    prints: "The trees, the woods",
    plates: [c.forest, c.tree],
    pigment: "forest",
    seconds: 1.8
  }, {
    id: "water",
    name: "Water",
    prints: "The water, the sky in it",
    plates: [c.water],
    pigment: "water",
    seconds: 1.5
  }, {
    id: "houses",
    name: "Houses and paths",
    prints: "The walls, the roofs, the paths, rock",
    plates: [c.wall, c.roof, c.path, c.rock],
    pigment: "roof",
    seconds: 1.5
  }, {
    id: "shade",
    name: "Coloured shadows",
    prints: "Shade in blue and violet, no black",
    stage: "shade",
    pigment: "forestShade",
    fade: "meadowShade",
    seconds: 1.8
  }, {
    id: "marks",
    name: "Broken colour",
    prints: "Flecks of pure colour side by side, the poppies, the sparkle",
    stage: "marks",
    pigment: "poppy",
    seconds: 2.2
  }, {
    id: "bokashi",
    name: "Enveloppe",
    prints: "The air between, the land paling into it",
    stage: "bokashi",
    pigment: "haze",
    fade: "sun",
    seconds: 2.2
  }],
  rn = [{
    id: "key",
    name: "Scaffold",
    prints: "The charcoal grid the planes hang on, their edges",
    stage: "key",
    pigment: "charcoal",
    seconds: 2
  }, {
    id: "sky",
    name: "Sky planes",
    prints: "The sky, the far hills, the haze, in greys",
    plates: [c.sky, c.far, c.mist],
    pigment: "slateLight",
    seconds: 1.6
  }, {
    id: "hills",
    name: "Hill planes",
    prints: "The hills, the fields, in ochre",
    plates: [c.meadow, c.field],
    pigment: "ochre",
    seconds: 1.8
  }, {
    id: "rock",
    name: "Rock and road",
    prints: "Rock, the roads, in grey",
    plates: [c.rock, c.path],
    pigment: "grey",
    seconds: 1.4
  }, {
    id: "trees",
    name: "Trees",
    prints: "The trees, the grass, grey-green",
    plates: [c.forest, c.tree, c.grass],
    pigment: "greenDark",
    seconds: 1.5
  }, {
    id: "houses",
    name: "Houses",
    prints: "The houses on the hill, their roofs",
    plates: [c.wall, c.roof],
    pigment: "ochreLight",
    seconds: 1.6
  }, {
    id: "water",
    name: "Reservoir",
    prints: "The water, slate",
    plates: [c.water],
    pigment: "slate",
    seconds: 1.3
  }, {
    id: "shade",
    name: "Passage",
    prints: "Each plane dark at one edge, light at the other, sliding into the next",
    stage: "shade",
    pigment: "umber",
    fade: "ochreLight",
    seconds: 1.8
  }, {
    id: "marks",
    name: "Hatching",
    prints: "Short brushed strokes, a few ways only",
    stage: "marks",
    pigment: "umber",
    seconds: 1.8
  }, {
    id: "bokashi",
    name: "Glaze",
    prints: "The ochre over all, the margins thinning to bare ground",
    stage: "bokashi",
    pigment: "ochre",
    fade: "canvas",
    seconds: 2
  }],
  cn = [{
    id: "marks",
    name: "Dots",
    prints: "The Ben-Day dots, through a stencil",
    stage: "marks",
    pigment: "dot",
    seconds: 1.8
  }, {
    id: "yellow",
    name: "Yellow",
    prints: "The hills, the fields, the sun",
    plates: [c.meadow, c.field, c.sun],
    pigment: "yellow",
    seconds: 1.4
  }, {
    id: "red",
    name: "Red",
    prints: "The roofs",
    plates: [c.roof],
    pigment: "red",
    seconds: 1.1
  }, {
    id: "blue",
    name: "Blue",
    prints: "The water, the far mountains",
    plates: [c.water, c.far],
    pigment: "blue",
    seconds: 1.4
  }, {
    id: "sky",
    name: "Sky",
    prints: "The sky’s pale blue, the haze",
    plates: [c.sky, c.mist],
    pigment: "sky",
    seconds: 1.4
  }, {
    id: "green",
    name: "Green",
    prints: "The grass, the trees",
    plates: [c.grass, c.forest, c.tree],
    pigment: "green",
    seconds: 1.4
  }, {
    id: "white",
    name: "White",
    prints: "The walls, the roads, rock, the clouds",
    plates: [c.wall, c.path, c.rock, c.cloud],
    pigment: "white",
    seconds: 1.2
  }, {
    id: "shade",
    name: "Stripes",
    prints: "The shade: black, and stripes across",
    stage: "shade",
    pigment: "black",
    fade: "yellow",
    seconds: 1.6
  }, {
    id: "bokashi",
    name: "Graded dots",
    prints: "The dots bigger up the sky, the sun’s rays",
    stage: "bokashi",
    pigment: "dot",
    fade: "sky",
    seconds: 1.6
  }, {
    id: "key",
    name: "Black line",
    prints: "The heavy outline, painted last",
    stage: "key",
    pigment: "black",
    seconds: 2
  }],
  Ae = {
    hokusai: {
      title: "Hokusai",
      blocks: an,
      series: "Thirty-six Views of a Patch of Earth"
    },
    moebius: {
      title: "Mœbius",
      blocks: nn,
      series: "Thirty-six Views of the Waste Sands"
    },
    vangogh: {
      title: xe.vangogh.title,
      blocks: on,
      series: xe.vangogh.series
    },
    monet: {
      title: xe.monet.title,
      blocks: ln,
      series: xe.monet.series
    },
    picasso: {
      title: xe.picasso.title,
      blocks: rn,
      series: xe.picasso.series
    },
    lichtenstein: {
      title: xe.lichtenstein.title,
      blocks: cn,
      series: xe.lichtenstein.series
    }
  },
  mt = [...Je, "random"],
  Rt = {
    hokusai: Ae.hokusai.title,
    moebius: Ae.moebius.title,
    vangogh: Ae.vangogh.title,
    monet: Ae.monet.title,
    picasso: Ae.picasso.title,
    lichtenstein: Ae.lichtenstein.title,
    random: "Random"
  },
  hn = o => mt.includes(o),
  ys = {
    pressing: "Pressing",
    laying: "Laying a sheet",
    lifting: "Lifting the sheet",
    done: "the print",
    own: "your own print",
    pulled: "Pulled",
    blank: "washi on the block",
    lifted: "Lifted"
  },
  Nt = {
    pressing: "Painting",
    laying: "A fresh canvas",
    lifting: "Off the easel",
    done: "the painting",
    own: "your own painting",
    pulled: "Finished",
    blank: "canvas on the easel",
    lifted: "Taken down"
  },
  dn = {
    hokusai: ys,
    moebius: {
      ...ys,
      blank: "board on the bench"
    },
    vangogh: Nt,
    monet: Nt,
    picasso: Nt,
    lichtenstein: Nt
  },
  un = 1.15,
  mn = 1,
  bs = "cubic-bezier(0.5, 0, 0.2, 1)",
  ws = {
    transform: "translate(0px, 0px) scale(1)",
    clipPath: "inset(0px 0px)"
  };
class pn {
  constructor(s) {
    P(this, "sheet", () => null);
    P(this, "fov");
    P(this, "anim", null);
    P(this, "cover", null);
    P(this, "gone", !1);
    this.stage = s, this.fov = s.camera.fov
  }
  get box() {
    return this.stage.canvas.parentElement
  }
  get page() {
    var s;
    return ((s = this.box) == null ? void 0 : s.parentElement) ?? null
  }
  fit() {
    const s = this.sheet(),
      e = this.page;
    if (!s || !e || s.width < 1 || s.height < 1) return null;
    const t = e.getBoundingClientRect(),
      n = Math.max(1, t.width),
      a = Math.max(1, t.height),
      i = s.width / s.height,
      h = n / a,
      u = h >= i,
      g = u ? s.height / a : s.width / n,
      m = u ? this.fov : 2 * Math.atan(Math.tan(this.fov * Math.PI / 360) * i / h) * 180 / Math.PI,
      p = s.width / g,
      r = s.height / g,
      b = {
        x: (n - p) / 2,
        y: (a - r) / 2,
        w: p,
        h: r
      },
      f = s.left + s.width / 2 - t.left - g * n / 2,
      d = s.top + s.height / 2 - t.top - g * a / 2;
    return {
      fov: m,
      transform: `translate(${f}px, ${d}px) scale(${g})`,
      clipPath: `inset(${Math.max(0,b.y)}px ${Math.max(0,b.x)}px)`,
      crop: b
    }
  }
  keep() {
    const s = this.fit();
    s && this.view(s.fov)
  }
  view(s) {
    const e = this.stage.camera;
    Math.abs(e.fov - s) < 1e-4 || (e.fov = s, e.updateProjectionMatrix())
  }
  async grow() {
    const s = this.box,
      e = this.page;
    if (!s || !e || (await this.afterDraw(() => {
        const n = this.sheet(),
          a = this.stage.canvas;
        if (!n) return;
        this.lay(n, a, 0, 0, a.width, a.height), e.classList.add("pl-full");
        const i = this.fit();
        i && (this.view(i.fov), s.style.transformOrigin = "0 0", s.style.transform = i.transform, s.style.clipPath = i.clipPath)
      }), await this.drawnAtSize(2), this.gone)) return;
    const t = {
      transform: s.style.transform,
      clipPath: s.style.clipPath
    };
    s.style.transform = "", s.style.clipPath = "", this.unlay(.3), this.anim = s.animate([t, ws], {
      duration: un * 1e3,
      easing: bs
    }), await this.finished()
  }
  async shrink() {
    const s = this.box,
      e = this.page,
      t = this.fit();
    !s || !e || !t || (s.style.transformOrigin = "0 0", this.anim = s.animate([ws, {
      transform: t.transform,
      clipPath: t.clipPath
    }], {
      duration: mn * 1e3,
      easing: bs,
      fill: "forwards"
    }), await this.finished(), !this.gone && (await this.afterDraw(() => {
      var h;
      const n = this.sheet(),
        a = this.stage.canvas,
        i = this.fit() ?? t;
      if (n) {
        const u = a.width / Math.max(1, a.clientWidth);
        this.lay(n, a, i.crop.x * u, i.crop.y * u, i.crop.w * u, i.crop.h * u)
      }
      e.classList.remove("pl-full"), (h = this.anim) == null || h.cancel(), this.anim = null, s.style.transformOrigin = "", this.view(this.fov)
    }), await this.drawnAtSize(2), this.unlay(.2)))
  }
  lay(s, e, t, n, a, i) {
    var m, p;
    const h = this.page;
    if (!h) return;
    (m = this.cover) == null || m.remove();
    const u = h.getBoundingClientRect(),
      g = document.createElement("canvas");
    g.className = "pl-cover", g.width = Math.max(1, Math.round(a)), g.height = Math.max(1, Math.round(i)), (p = g.getContext("2d")) == null || p.drawImage(e, t, n, a, i, 0, 0, g.width, g.height), Object.assign(g.style, {
      left: `${s.left-u.left}px`,
      top: `${s.top-u.top}px`,
      width: `${s.width}px`,
      height: `${s.height}px`
    }), h.appendChild(g), this.cover = g
  }
  unlay(s) {
    const e = this.cover;
    if (this.cover = null, !e) return;
    const t = e.animate([{
        opacity: 1
      }, {
        opacity: 0
      }], {
        duration: s * 1e3,
        fill: "forwards"
      }),
      n = () => e.remove();
    t.finished.then(n, n), setTimeout(n, s * 1e3 + 500)
  }
  async finished() {
    const s = this.anim;
    s && await Promise.race([s.finished.catch(() => {}), new Promise(e => setTimeout(e, 4e3))])
  }
  afterDraw(s) {
    return new Promise(e => {
      const t = this.stage.onFrame(() => {
        t(), queueMicrotask(() => {
          this.gone || s(), e()
        })
      })
    })
  }
  drawnAtSize(s) {
    return new Promise(e => {
      let t = 0,
        n = 0;
      const a = this.stage.onFrame(() => {
        const i = this.stage.canvas,
          h = this.stage.renderer.getPixelRatio(),
          u = Math.abs(i.width - Math.floor(i.clientWidth * h)) <= 1 && Math.abs(i.height - Math.floor(i.clientHeight * h)) <= 1;
        (this.gone || u && ++t > s || ++n > 40) && (a(), queueMicrotask(e))
      })
    })
  }
  dispose() {
    var e, t, n;
    this.gone = !0, (e = this.anim) == null || e.cancel(), (t = this.cover) == null || t.remove(), (n = this.page) == null || n.classList.remove("pl-full");
    const s = this.box;
    s && (s.style.transform = "", s.style.clipPath = "", s.style.transformOrigin = ""), this.view(this.fov)
  }
}
const Jt = Math.PI / 180,
  Vt = 36,
  gn = 1.5,
  fn = 40,
  yn = [{
    pitch: 6,
    out: 380,
    turn: 0
  }, {
    pitch: 12,
    out: 640,
    turn: .95
  }, {
    pitch: 4.5,
    out: 260,
    turn: -.95
  }, {
    pitch: 9,
    out: 520,
    turn: 1.9
  }, {
    pitch: 15,
    out: 820,
    turn: -1.9
  }],
  bn = .9,
  wn = .06;

function Xt(o, s) {
  const e = o.blocks.array;
  s.forEach((t, n) => {
    for (const a of t.plates ?? []) e[a] = n + 1
  }), o.rub.value = wn
}
class kn extends ha {
  constructor(e, t, n, a = null, i = "random", h = null) {
    super(e, t, n, null);
    P(this, "pull");
    P(this, "style");
    P(this, "mode");
    P(this, "incal", null);
    P(this, "props", null);
    P(this, "paintings", {});
    P(this, "pool", [...Je]);
    P(this, "opening");
    P(this, "onStyle", () => {});
    P(this, "views", []);
    P(this, "at", 0);
    P(this, "slug", "impressions");
    P(this, "shotName", "impressions");
    P(this, "asked");
    P(this, "frames", 0);
    P(this, "lifting", null);
    P(this, "blankIn", 0);
    P(this, "liftT", 0);
    P(this, "after", null);
    P(this, "turned", new Map);
    P(this, "within", null);
    P(this, "doorway");
    P(this, "roamed", null);
    P(this, "backIn", 0);
    this.pullEvents = t, this.asked = a, this.mode = i, this.opening = i === "random" ? h : null;
    const u = this.opening ?? (i === "random" ? es(n, a ?? 0) : i);
    this.style = u, this.pull = new Wa(Ae[u].blocks), this.tour.settings.vary = 0, this.tour.settings.stops = Vt, Xt(this.print.pull, Ae.hokusai.blocks), u !== "hokusai" && (this.clouds.picture = this.printOf(u).picture), this.pull.onPhase = g => this.phased(g), this.amounts(), this.doorway = new pn(e), this.hand()
  }
  get active() {
    return this.style === "moebius" && this.incal ? this.incal : De(this.style) ? this.paintings[this.style] ?? this.print : this.print
  }
  printOf(e) {
    return e === "moebius" ? this.madeIncal() : De(e) ? this.madePainting(e) : this.print
  }
  madePainting(e) {
    const t = this.paintings[e];
    if (t) return t;
    const n = xe[e].make(this);
    return n.usePalette(n.seedPalette(this.seed)), Xt(n.pull, Ae[e].blocks), this.paintings[e] = n, n
  }
  madeIncal() {
    if (this.incal) return this.incal;
    const e = new ka(this);
    return e.usePalette(e.seedPalette(this.seed)), Xt(e.pull, Ae.moebius.blocks), this.incal = e, this.props = new va(this.stage.scene), this.props.group.visible = !1, e
  }
  useStyle(e) {
    this.style = e;
    const t = this.printOf(e);
    this.clouds.picture = t.picture, this.board && this.clouds.compose(), this.props && (this.props.group.visible = !1), this.pull.useBlocks(Ae[e].blocks), this.amounts(), this.onStyle(e), this.events.onChange()
  }
  styleAt(e) {
    if (this.mode === "random") {
      const t = this.turned.get(e);
      return t || es(this.seed, e, this.pool)
    }
    return this.mode
  }
  setMode(e) {
    if (e === this.mode || this.within) return;
    this.mode = e, this.turned.clear(), this.events.onChange();
    const t = this.views.length ? this.at : this.asked ?? 0,
      n = this.styleAt(t);
    if (!this.settled || !this.views.length) {
      n !== this.style && this.useStyle(n);
      return
    }
    this.lifting || this.pull.phase === "lifting" || n !== this.style && this.liftFor(this.roamed ? {
      kind: "roamed",
      style: n
    } : {
      kind: "view",
      to: this.at
    })
  }
  heightsChanged() {
    var e;
    super.heightsChanged(), (e = this.incal) == null || e.heightsChanged();
    for (const t of Object.values(this.paintings)) t.heightsChanged()
  }
  listen() {}
  get current() {
    return this.roamed ?? this.views[this.at] ?? null
  }
  begin() {
    if (this.tour.stop(), this.views = this.makeViews(), this.turned.clear(), this.roamed = null, !this.views.length) {
      this.events.onError("Nothing settled to look at: settle anew.");
      return
    }
    const t = this.asked;
    this.asked = null;
    const n = this.views.length,
      a = t !== null ? (t % n + n) % n : 0;
    this.opening && this.mode === "random" && this.turned.set(a, this.opening), this.opening = null;
    const i = this.styleAt(a);
    i !== this.style && this.useStyle(i), this.standAt(a), this.pull.blank(), this.events.onChange()
  }
  makeViews() {
    const e = this.tour.places(),
      t = [];
    for (const n of yn)
      for (const a of e) {
        if (t.length >= Vt) return t;
        const i = this.poseOf(a, n);
        i && t.push({
          sight: a,
          pose: i,
          peak: 0
        })
      }
    return t
  }
  poseOf(e, t) {
    const n = this.board,
      a = this.camera;
    if (!n || !a) return null;
    const i = us(n),
      h = n.size,
      u = Math.max(this.tour.settings.inland, a.settings.inland);
    let g = null,
      m = 1 / 0;
    for (const p of [0, 5, 11]) {
      const r = this.tour.groundView(e, {
        pitch: (t.pitch + p) * Jt,
        out: t.out * (1 + p / 14)
      });
      if (!r) return null;
      const b = r.distance * Math.cos(r.pitch);
      for (const f of [0, .5, -.5, 1, -1, 1.6, -1.6, Math.PI]) {
        const d = r.yaw + t.turn + f,
          L = r.x + Math.sin(d) * b,
          x = r.z + Math.cos(d) * b;
        if (Math.min(L, x, h - L, h - x) < u) continue;
        const j = {
            ...r,
            yaw: d
          },
          k = Ba(j, i);
        if (k <= .08) return j;
        k < m && (m = k, g = j)
      }
    }
    return m < .35 ? g : null
  }
  standAt(e) {
    const t = this.views[e];
    !t || !this.camera || (this.at = e, this.roamed = null, this.standView(t, e, !0, !0))
  }
  standView(e, t, n, a) {
    var b, f;
    const i = this.camera;
    if (!i) return;
    this.held = !1, i.snap(e.pose);
    const h = this.stage.camera;
    h.updateMatrixWorld();
    const u = h.matrixWorld.elements,
      g = Math.atan2(-u[8], -u[10]),
      m = Math.abs(Math.sin((this.seed * 31 + t * 17 + 3) * 12.9898) * 43758.5453) % 1;
    if (n) {
      const d = m < .5 ? -1 : 1,
        L = Math.atan(Math.tan(h.fov * Jt / 2) * h.aspect);
      e.peak = g + d * L * (.35 + .4 * (m * 2 % 1))
    }
    this.print.pull.peakTurn.value = e.peak - this.print.look.peakBearing.value;
    const p = this.props,
      r = this.board;
    if (a && this.style === "moebius" && this.incal && p && r) {
      const d = new Qe(-u[8], -u[9], -u[10]);
      this.incal.compose(Math.atan2(d.x, d.z), m), p.group.visible = !0, p.place({
        eye: h.position.clone(),
        ahead: d,
        right: new Qe(u[0], u[1], u[2]),
        up: new Qe(u[4], u[5], u[6]),
        tanHalf: Math.tan(h.fov * Jt / 2),
        aspect: h.aspect,
        subject: e.pose.distance
      }, us(r), this.seed * 101 + t)
    } else a && p && (p.group.visible = !1);
    a && De(this.style) && ((b = this.paintings[this.style]) == null || b.compose(h, m)), De(this.style) && ((f = this.paintings[this.style]) == null || f.pin(h)), this.frames = 0
  }
  steer(e) {
    const t = this.within;
    if ((t == null ? void 0 : t.phase) === "in") {
      this.doorway.keep(), this.controls.update(e);
      const a = De(this.style) ? this.paintings[this.style] : null,
        i = this.camera;
      a && i && a.follow(this.stage.camera, e, Math.max(20, i.pose.distance * .12))
    }
    this.pull.phase === "lifting" && (this.liftT += e, this.liftT >= gn && this.lifted()), this.pull.update(e), this.backIn > 0 && this.pull.playing && (this.backIn -= e, this.backIn <= 0 && (this.backIn = 0, this.liftFor({
      kind: "roamed",
      style: this.style
    })));
    const n = this.pull.left;
    n !== null && n <= 0 && !this.lifting && !t && this.backIn <= 0 && this.next(), this.amounts()
  }
  drawn() {
    var t;
    super.drawn(), (t = this.incal) == null || t.update();
    for (const n of Object.values(this.paintings)) n.update();
    if (!this.settled || !this.current) return;
    this.held || (this.frames++, this.frames >= fn && this.pull.phase === "blank" && (this.pull.ready = !0)), this.blankIn > 0 && --this.blankIn === 0 && this.pullEvents.onBlank();
    const e = this.lifting;
    e && (this.lifting = null, queueMicrotask(() => this.liftNow(e)))
  }
  amounts() {
    const e = this.active.pull,
      t = this.pull.u,
      n = e.plates.array;
    n.fill(1), this.pull.blocks.forEach((a, i) => {
      for (const h of a.plates ?? []) n[h] = t[i];
      a.stage && (e[a.stage].value = t[i])
    })
  }
  phased(e) {
    e === "pressing" && (this.held = !0), e === "held" && this.say(!0), this.events.onChange()
  }
  say(e) {
    const t = this.current;
    this.pullEvents.onCaption(e && t ? {
      from: 0,
      to: 1e9,
      title: t.sight.title,
      note: t.sight.note
    } : null)
  }
  next() {
    if (!this.settled || !this.views.length || this.within) return;
    const e = this.at + 1;
    this.liftFor(e >= this.views.length ? {
      kind: "settle"
    } : {
      kind: "view",
      to: e
    })
  }
  again() {
    if (!this.settled || !this.views.length || this.within || this.lifting || this.pull.phase === "lifting") return;
    const e = Oa(this.style, this.pool);
    if (this.roamed) {
      this.liftFor({
        kind: "roamed",
        style: this.mode === "random" ? e : this.mode
      });
      return
    }
    this.mode === "random" && this.turned.set(this.at, e), this.liftFor({
      kind: "view",
      to: this.at
    })
  }
  async resettle(e) {
    !this.settled || this.within || this.liftFor({
      kind: "settle",
      seed: e
    })
  }
  liftFor(e) {
    this.lifting || this.pull.phase === "lifting" || (this.backIn = 0, this.pull.phase === "blank" ? this.go(e) : this.lifting = e)
  }
  liftNow(e) {
    var a;
    const t = this.stage.canvas,
      n = document.createElement("canvas");
    if (n.width = t.width, n.height = t.height, (a = n.getContext("2d")) == null || a.drawImage(t, 0, 0), this.pullEvents.onLift(n), this.blankIn = 2, this.say(!1), this.pull.lift(), this.amounts(), this.after = e, this.liftT = 0, e.kind === "view") {
      const i = this.styleAt(e.to);
      i !== this.style && this.useStyle(i), this.standAt(e.to)
    } else e.kind === "roamed" && this.standRoamed(e.style)
  }
  standRoamed(e) {
    const t = this.roamed;
    if (!t) return;
    const n = e !== this.style;
    n && this.useStyle(e), this.standView(t, this.at, !1, n), this.frames = 0
  }
  lifted() {
    const e = this.after;
    this.after = null, this.pull.blank(), e && this.go(e, e.kind === "view" && this.styleAt(e.to) !== this.style)
  }
  go(e, t = !0) {
    var n;
    if (this.say(!1), e.kind === "settle") {
      this.roamed = null, this.pull.blank();
      const a = e.seed ?? Math.floor(Math.random() * 1e6) + 1;
      super.resettle(a), (n = this.incal) == null || n.usePalette(this.incal.seedPalette(a));
      for (const i of Object.values(this.paintings)) i.usePalette(i.seedPalette(a));
      this.props && (this.props.group.visible = !1)
    } else if (e.kind === "roamed") t && this.standRoamed(e.style), this.pull.blank();
    else {
      if (t) {
        const a = this.styleAt(e.to);
        a !== this.style && this.useStyle(a), this.standAt(e.to)
      }
      this.pull.blank()
    }
    this.events.onChange()
  }
  address() {
    return [
      ["seed", String(this.seed)],
      ["n", String(this.at + 1)], ...this.mode !== "random" ? [
        ["style", this.mode]
      ] : []
    ]
  }
  step() {
    this.within ? this.within.phase === "in" && this.stepOut() : this.stepIn()
  }
  get canStepIn() {
    return this.settled && !this.within && !!this.current && this.pull.phase === "held" && !this.lifting
  }
  stepIn() {
    if (!this.canStepIn) return;
    const e = {
      phase: "growing"
    };
    this.within = e, this.backIn = 0, this.say(!1), this.events.onChange(), this.doorway.grow().then(() => {
      var t;
      this.within === e && ((t = this.camera) == null || t.catch(), this.held = !1, e.phase = "in", this.events.onChange())
    })
  }
  stepOut() {
    var h, u;
    const e = this.camera,
      t = this.within;
    if (!t || t.phase !== "in" || !e) return;
    this.held = !0, e.catch(), this.controls.leave();
    const n = {
      ...e.pose
    };
    let a = ((h = this.current) == null ? void 0 : h.sight) ?? null,
      i = 1 / 0;
    for (const g of this.views) {
      const m = Math.hypot(g.sight.x - n.x, g.sight.z - n.z);
      m < i && (i = m, a = g.sight)
    }
    a && (this.roamed = {
      sight: a,
      pose: n,
      peak: ((u = this.current) == null ? void 0 : u.peak) ?? 0
    }, t.phase = "shrinking", this.events.onChange(), this.doorway.shrink().then(() => {
      this.within === t && (this.within = null, this.say(!0), this.backIn = bn, this.events.onChange())
    }))
  }
  hand() {
    const e = this.stage.canvas,
      t = e.parentElement,
      n = () => {
        var p;
        return ((p = this.within) == null ? void 0 : p.phase) === "in"
      },
      a = p => {
        if (n()) {
          try {
            e.setPointerCapture(p.pointerId)
          } catch {}
          this.controls.press(p)
        }
      },
      i = p => {
        n() && this.controls.move(p)
      },
      h = p => {
        n() && this.controls.release(p)
      },
      u = () => {
        n() && this.controls.leave()
      },
      g = p => p.preventDefault(),
      m = p => {
        n() || p.stopPropagation()
      };
    e.addEventListener("pointerdown", a), e.addEventListener("pointermove", i), e.addEventListener("pointerup", h), e.addEventListener("pointercancel", h), e.addEventListener("pointerleave", u), e.addEventListener("contextmenu", g), t == null || t.addEventListener("wheel", m, {
      capture: !0
    }), this.stops.push(() => {
      e.removeEventListener("pointerdown", a), e.removeEventListener("pointermove", i), e.removeEventListener("pointerup", h), e.removeEventListener("pointercancel", h), e.removeEventListener("pointerleave", u), e.removeEventListener("contextmenu", g), t == null || t.removeEventListener("wheel", m, {
        capture: !0
      })
    })
  }
  dispose() {
    var e, t;
    this.doorway.dispose(), super.dispose(), (e = this.incal) == null || e.dispose(), (t = this.props) == null || t.dispose();
    for (const n of Object.values(this.paintings)) n.dispose()
  }
  toggle(e) {
    this.pull.toggle(e), this.events.onChange()
  }
}

function vn({
  id: o,
  gone: s,
  series: e = "Impressions"
}) {
  const t = xe[o];
  return l.jsx("div", {
    className: `pt-cover pt-cover--${o}${s?" is-gone":""}`,
    "aria-hidden": "true",
    children: l.jsxs("div", {
      className: "pt-cover__title",
      children: [l.jsx("span", {
        className: "pt-cover__series",
        children: e
      }), l.jsxs("span", {
        className: "pt-cover__name",
        children: ["After ", t.painter]
      }), l.jsx("span", {
        className: "pt-cover__after",
        children: t.after
      })]
    })
  })
}

function xn({
  id: o,
  name: s
}) {
  const e = os(o, s),
    [t, n, a] = xe[o].swatch.map(i => e[i]);
  return l.jsxs("svg", {
    viewBox: "0 0 20 20",
    "aria-hidden": "true",
    children: [l.jsx("path", {
      d: "M2 10a8 8 0 0 1 16 0z",
      fill: t,
      stroke: "none"
    }), l.jsx("path", {
      d: "M2 10a8 8 0 0 0 8 8v-8z",
      fill: n,
      stroke: "none"
    }), l.jsx("path", {
      d: "M10 18a8 8 0 0 0 8-8h-8z",
      fill: a,
      stroke: "none"
    }), l.jsx("circle", {
      cx: "10",
      cy: "10",
      r: "8.2",
      strokeWidth: "1.2"
    })]
  })
}

function Sn({
  id: o,
  shown: s,
  n: e,
  title: t,
  note: n
}) {
  const a = xe[o];
  return l.jsxs("div", {
    className: `pt-label${s?" is-shown":""}`,
    role: "status",
    children: [l.jsx("span", {
      className: "pt-label__title",
      children: t
    }), l.jsxs("span", {
      className: "pt-label__after",
      children: ["After ", a.painter, ", ", a.after]
    }), n && l.jsx("span", {
      className: "pt-label__note",
      children: n
    }), l.jsxs("span", {
      className: "pt-label__series",
      children: [a.series, " · No. ", e, " · ", a.medium]
    })]
  })
}
const ks = {
    hokusai: l.jsx(qe, {
      children: l.jsx("path", {
        d: "M3 15c2.5 0 3-3.5 6-3.5 1.6 0 2 1.4 3.2 1.4M8 8.5 10.5 5 13 8.5M3 17.5h14"
      })
    }),
    moebius: l.jsxs(qe, {
      children: [l.jsx("circle", {
        cx: "10",
        cy: "10",
        r: "4"
      }), l.jsx("path", {
        d: "M3.5 12.5c1.5 1.6 11.5-1.2 13-4.3"
      })]
    }),
    vangogh: l.jsxs(qe, {
      children: [l.jsx("path", {
        d: "M10 4.5a5.5 5.5 0 1 1-5.4 6.5M10 7.5a2.5 2.5 0 1 1-2.4 3.1"
      }), l.jsx("circle", {
        cx: "10",
        cy: "10",
        r: "0.9",
        className: "fill"
      })]
    }),
    monet: l.jsx(qe, {
      children: l.jsx("path", {
        d: "M4 7.5h3M9 5.5h3.5M14 8h2M5 11h2.5M10 10.5h3M5.5 14.5h3M11 14h4"
      })
    }),
    picasso: l.jsx(qe, {
      children: l.jsx("path", {
        d: "M4 4.5h12v11H4zM4 4.5l6 5 6-5M10 9.5v6M4 15.5l6-6"
      })
    }),
    lichtenstein: l.jsx(qe, {
      children: [5, 10, 15].flatMap(o => [5, 10, 15].map(s => l.jsx("circle", {
        cx: o,
        cy: s,
        r: "1.5",
        className: "fill"
      }, `${o},${s}`)))
    }),
    random: l.jsxs(qe, {
      children: [l.jsx("path", {
        d: "M3.5 6.5 9 4l2.5 5.5L6 12zM11 9.5l5-1.5 1 5-5 1.5z"
      }), l.jsx("circle", {
        cx: "7.2",
        cy: "8",
        r: "0.7",
        className: "fill"
      }), l.jsx("circle", {
        cx: "14.2",
        cy: "12",
        r: "0.7",
        className: "fill"
      })]
    })
  },
  Tn = {
    hokusai: "Woodblock print",
    moebius: "The Incal, in ink",
    vangogh: "The Starry Night",
    monet: "Impressionism",
    picasso: "Analytical Cubism",
    lichtenstein: "Pop Art",
    random: "Each view its own"
  };

function Mn(o) {
  return De(o) ? ns(o).map(s => ({
    name: s,
    title: xe[o].palettes[s].title,
    swatch: l.jsx(xn, {
      id: o,
      name: s
    })
  })) : o === "moebius" ? xa.map(s => ({
    name: s,
    title: Sa[s].title,
    swatch: l.jsx(Ta, {
      name: s
    })
  })) : da.map(s => ({
    name: s,
    title: ua[s].title,
    swatch: l.jsx(ya, {
      name: s
    })
  }))
}
const Ot = 8;

function En({
  mode: o,
  style: s,
  palette: e,
  within: t,
  onMode: n,
  onPalette: a
}) {
  const [i, h] = oe.useState(!1), u = oe.useRef(null), g = oe.useRef(null);
  oe.useEffect(() => {
    if (!i) return;
    const r = f => {
        var d;
        (d = u.current) != null && d.contains(f.target) || h(!1)
      },
      b = f => {
        f.key === "Escape" && h(!1)
      };
    return addEventListener("pointerdown", r, !0), addEventListener("keydown", b), () => {
      removeEventListener("pointerdown", r, !0), removeEventListener("keydown", b)
    }
  }, [i]), oe.useLayoutEffect(() => {
    const r = g.current;
    if (!i || !r) return;
    const b = () => {
      r.style.setProperty("--shift", "0px");
      const f = r.getBoundingClientRect(),
        d = f.left < Ot ? Ot - f.left : f.right > innerWidth - Ot ? innerWidth - Ot - f.right : 0;
      r.style.setProperty("--shift", `${Math.round(d)}px`)
    };
    return b(), addEventListener("resize", b), () => removeEventListener("resize", b)
  }, [i, s]);
  const m = Mn(s),
    p = m.find(r => r.name === e);
  return l.jsxs("span", {
    className: "pl-pick",
    ref: u,
    children: [l.jsxs("button", {
      type: "button",
      className: `ctl ctl--both pl-pick__btn${i?" is-held":""}`,
      "aria-haspopup": "menu",
      "aria-expanded": i,
      "aria-label": `Style: ${Rt[o]}`,
      "data-tip": i ? void 0 : "Style and palette · S",
      onClick: () => h(r => !r),
      children: [ks[o], l.jsx("span", {
        className: "ctl__label",
        children: Rt[o]
      }), l.jsx("span", {
        className: "pl-pick__caret",
        children: l.jsx(qe, {
          d: i ? St.down : St.up
        })
      })]
    }), i && l.jsxs("div", {
      className: "pl-pick__card pane",
      ref: g,
      children: [l.jsxs("div", {
        className: "pl-pick__head",
        children: ["Style", t && l.jsx("span", {
          className: "pl-pick__aside",
          children: "at the bench"
        })]
      }), l.jsx("div", {
        className: "pl-pick__list",
        role: "menu",
        "aria-label": "Style",
        children: mt.map(r => l.jsxs("button", {
          type: "button",
          role: "menuitemradio",
          "aria-checked": r === o,
          className: `ctl pl-pick__item${r===o?" is-on":""}`,
          disabled: t && r !== o,
          onClick: () => {
            n(r), h(!1)
          },
          children: [ks[r], l.jsx("span", {
            className: "pl-pick__name",
            children: Rt[r]
          }), l.jsx("span", {
            className: "pl-pick__about",
            children: Tn[r]
          })]
        }, r))
      }), l.jsxs("div", {
        className: "pl-pick__head",
        children: ["Palette", l.jsx("span", {
          className: "pl-pick__aside",
          children: p == null ? void 0 : p.title
        })]
      }), l.jsx("span", {
        className: "wb-swatches pl-pick__swatches",
        role: "group",
        "aria-label": "Palette",
        children: m.map(r => l.jsx(dt, {
          className: `wb-swatch${s==="hokusai"?"":" ic-swatch"}`,
          icon: r.swatch,
          tip: r.title,
          on: e === r.name,
          onClick: () => a(r.name)
        }, r.name))
      })]
    })]
  })
}
const jn = {
    vangogh: [
      ["The sky", [{
        key: "bands",
        label: "swirl bands",
        min: 1,
        max: 12,
        step: .1,
        doc: "How many pale bands the swirls have (the stream function’s level lines across the sky)."
      }, {
        key: "swirls",
        label: "swirls",
        min: 0,
        max: 1.5,
        step: .01,
        doc: "How strongly the swirls are painted (0: none, the sky’s blues alone)."
      }, {
        key: "vortex",
        label: "vortex size",
        min: .1,
        max: 1,
        step: .01,
        doc: "How big the two great vortices are (half view heights): the double spiral across the middle of the sky."
      }, {
        key: "stars",
        label: "stars’ size",
        min: 0,
        max: 2.5,
        step: .01,
        doc: "How big the stars and the moon are (× each one’s own; 0: none)."
      }, {
        key: "halo",
        label: "halos",
        min: 1,
        max: 6,
        step: .05,
        doc: "How far their rings of halo reach (× their size): a glow, then two or three broad rings, the strokes going round them."
      }]],
      ["The strokes", [{
        key: "strokeLength",
        label: "length",
        min: 4,
        max: 60,
        step: .5,
        doc: "How long a stroke is at most (px at 1000 tall; each its own length, a half to all of this; the sky’s a little longer, the village’s much shorter, the trees’ and the cypress’s longer, in flames)."
      }, {
        key: "strokeWidth",
        label: "width",
        min: 1.5,
        max: 14,
        step: .1,
        doc: "How wide a stroke is (px at 1000 tall). Each stroke a dab of one colour, its middle scattered in a grid of cells twice its width."
      }, {
        key: "streak",
        label: "bristles",
        min: 0,
        max: 3,
        step: .01,
        doc: "How much each stroke’s streaked along its length by the brush’s bristles."
      }, {
        key: "impasto",
        label: "impasto",
        min: 0,
        max: 3,
        step: .01,
        doc: "How thick the paint stands: each stroke a ridge lit from the upper left, grooved at its edges."
      }, {
        key: "variety",
        label: "variety",
        min: 0,
        max: 2,
        step: .01,
        doc: "How far each stroke’s colour strays from its neighbours’ (one in six lighter and cooler, one in seven darker, the rest a little either way; 0: each the colour laid there)."
      }, {
        key: "rhythm",
        label: "land’s rhythm",
        min: 0,
        max: 2,
        step: .01,
        doc: "How strongly the land’s banded light and dark along its own contours (where it’s flat, wandering over it), for the strokes to run along, as his hills are."
      }, {
        key: "bandHeight",
        label: "band height",
        min: 2,
        max: 40,
        step: .5,
        doc: "The height between two of the land’s bands (m)."
      }, {
        key: "cypress",
        label: "cypress",
        min: 0,
        max: 1.5,
        step: .01,
        doc: "The cypress rising at the side of the picture, on the other side from the moon (× how tall each view has it; 0: none). It stands in the land: step in and it’s there."
      }, {
        key: "contour",
        label: "contour width",
        min: 0,
        max: 6,
        step: .05,
        doc: "How wide his dark blue contours are (px at 1000 tall)."
      }, {
        key: "contourInk",
        label: "contour ink",
        min: 0,
        max: 1,
        step: .01,
        doc: "How dark the contours are (0: none)."
      }, {
        key: "windows",
        label: "lit windows",
        min: 0,
        max: 1,
        step: .01,
        doc: "The village’s lit windows (0: none)."
      }]]
    ],
    monet: [
      ["Kuwahara", [{
        key: "radius",
        label: "radius",
        min: 1,
        max: 16,
        step: .1,
        doc: "The anisotropic Kuwahara’s radius (px at 1000 tall): how big the dabs it makes are."
      }, {
        key: "hardness",
        label: "hardness",
        min: 1,
        max: 100,
        step: .5,
        doc: "How strongly the evenest of the eight sectors wins (higher: crisper dabs, sharper edges)."
      }, {
        key: "sharpness",
        label: "sharpness",
        min: 1,
        max: 18,
        step: .1,
        doc: "How sharply the sectors’ weights fall off with their variance."
      }, {
        key: "alpha",
        label: "stretch",
        min: .1,
        max: 4,
        step: .01,
        doc: "How little the ellipse stretches along an edge (lower: dabs drawn out further along the forms)."
      }]],
      ["The touch", [{
        key: "dab",
        label: "dab size",
        min: 2,
        max: 20,
        step: .1,
        doc: "How big a dab of broken colour is (px at 1000 tall)."
      }, {
        key: "dabTone",
        label: "dab tone",
        min: 0,
        max: .4,
        step: .005,
        doc: "How much one dab’s lighter or darker than the next."
      }, {
        key: "stroke",
        label: "stroke length",
        min: .3,
        max: 3,
        step: .01,
        doc: "How far each way a touch is drawn out along the forms (× the dab size): level in the meadows, the water and the sky, round a cloud or the sun, along the edges elsewhere."
      }, {
        key: "bristle",
        label: "bristle width",
        min: 1,
        max: 8,
        step: .1,
        doc: "How wide the bristles’ marks in a touch are (px at 1000 tall; let go where finer than a pixel and a half)."
      }, {
        key: "bristles",
        label: "bristles",
        min: 0,
        max: 3,
        step: .01,
        doc: "How strongly the bristles streak a touch (× the dab tone; 0: none)."
      }, {
        key: "impasto",
        label: "impasto",
        min: 0,
        max: 2,
        step: .01,
        doc: "How thick the touches stand: each bristle’s ridge lit from the upper left."
      }, {
        key: "flecks",
        label: "broken colour",
        min: 0,
        max: 2,
        step: .01,
        doc: "Flecks of lighter, warmer colour laid beside the paint (0: none)."
      }, {
        key: "poppies",
        label: "poppies",
        min: 0,
        max: 2,
        step: .01,
        doc: "Poppies in the fields and the grass near (0: none)."
      }]],
      ["The air", [{
        key: "haze",
        label: "enveloppe",
        min: 0,
        max: 1,
        step: .01,
        doc: "How much the land pales into the air with distance."
      }, {
        key: "hazeFrom",
        label: "from",
        min: 0,
        max: 3e3,
        step: 10,
        doc: "Where the air begins (m)."
      }, {
        key: "hazeTo",
        label: "to",
        min: 500,
        max: 12e3,
        step: 50,
        doc: "Where it’s at its thickest (m)."
      }, {
        key: "clouds",
        label: "clouds",
        min: 0,
        max: 1,
        step: .01,
        doc: "How much of the sky is cloud."
      }, {
        key: "sun",
        label: "sun",
        min: 0,
        max: 1,
        step: .01,
        doc: "The sun, low in the sky (strongest in Impression, Sunrise’s palette)."
      }]]
    ],
    picasso: [
      ["The planes", [{
        key: "spread",
        label: "gathered",
        min: .08,
        max: .6,
        step: .01,
        doc: "How close about the middle the lines that cut the planes gather (lower: closer). From the next view."
      }, {
        key: "reach",
        label: "line length",
        min: .1,
        max: 1.2,
        step: .01,
        doc: "How long those lines are (× the picture’s height). From the next view."
      }, {
        key: "shift",
        label: "viewpoints",
        min: 0,
        max: .15,
        step: .001,
        doc: "How far each plane’s piece of the land is shifted (× the picture’s height): the several viewpoints."
      }, {
        key: "detail",
        label: "detail",
        min: 0,
        max: 1,
        step: .01,
        doc: "How much of the land’s own detail shows in each plane (0: its tone alone)."
      }, {
        key: "passage",
        label: "passage",
        min: 0,
        max: 2,
        step: .01,
        doc: "How strongly the shade falls off one side of each line (and the light off the other): planes dark at one edge, fading across into the next."
      }, {
        key: "fall",
        label: "passage width",
        min: 5,
        max: 150,
        step: 1,
        doc: "How far it falls off (px at 1000 tall)."
      }, {
        key: "patchwork",
        label: "patchwork",
        min: 0,
        max: .6,
        step: .01,
        doc: "How much lighter or darker one plane is than the next."
      }, {
        key: "hue",
        label: "colour kept",
        min: 0,
        max: 1,
        step: .01,
        doc: "How much of each thing’s own hue is kept (0: the ochres and greys alone)."
      }]],
      ["The drawing", [{
        key: "edge",
        label: "line width",
        min: 0,
        max: 5,
        step: .05,
        doc: "How wide the lines are drawn (px at 1000 tall), each along its own length only."
      }, {
        key: "edgeInk",
        label: "line ink",
        min: 0,
        max: 1,
        step: .01,
        doc: "How dark they are."
      }, {
        key: "scaffold",
        label: "scaffold",
        min: 0,
        max: 1,
        step: .01,
        doc: "The long lines right across the picture, the grid the planes hang on (0: not drawn)."
      }, {
        key: "hatchGap",
        label: "hatching gap",
        min: 2,
        max: 16,
        step: .1,
        doc: "How far apart the hatching’s strokes are (px at 1000 tall)."
      }, {
        key: "hatch",
        label: "hatched",
        min: 0,
        max: 1,
        step: .01,
        doc: "How many planes are hatched."
      }, {
        key: "traces",
        label: "the land’s edges",
        min: 0,
        max: 1,
        step: .01,
        doc: "The land’s own edges kept faintly, so the houses read (0: none)."
      }, {
        key: "margin",
        label: "margins",
        min: 0,
        max: 1,
        step: .01,
        doc: "How much the picture thins to bare ground at its margins."
      }]]
    ],
    lichtenstein: [
      ["Dots and stripes", [{
        key: "dot",
        label: "dot gap",
        min: 4,
        max: 30,
        step: .1,
        doc: "How far apart the Ben-Day dots are (px at 1000 tall)."
      }, {
        key: "dotSize",
        label: "dot size",
        min: .05,
        max: .95,
        step: .01,
        doc: "How big a dot is (of the gap)."
      }, {
        key: "graded",
        label: "graded",
        min: 0,
        max: .8,
        step: .01,
        doc: "How much bigger the sky’s dots grow up it."
      }, {
        key: "stripe",
        label: "stripe gap",
        min: 3,
        max: 30,
        step: .1,
        doc: "How far apart the shade’s stripes are (px at 1000 tall)."
      }, {
        key: "stripeWidth",
        label: "stripe width",
        min: .05,
        max: .9,
        step: .01,
        doc: "How wide a stripe is (of the gap)."
      }, {
        key: "black",
        label: "solid black below",
        min: 0,
        max: 1,
        step: .01,
        doc: "Below this light the trees’ shade is solid black (the comic’s blacks)."
      }]],
      ["Line and sky", [{
        key: "line",
        label: "outline",
        min: 0,
        max: 10,
        step: .05,
        doc: "How heavy the black outline is (px at 1000 tall)."
      }, {
        key: "clouds",
        label: "clouds",
        min: 0,
        max: 1,
        step: .01,
        doc: "How much of the sky is his flat white cloud (0: none)."
      }, {
        key: "sun",
        label: "sun",
        min: 0,
        max: 1,
        step: 1,
        doc: "The yellow sun (0: none)."
      }, {
        key: "rays",
        label: "sun’s rays",
        min: 0,
        max: 1,
        step: .01,
        doc: "The lines going out of it."
      }]]
    ]
  },
  vs = o => o.replace(/([A-Z])/g, " $1").toLowerCase();

function Ln(o, s, e) {
  const t = s.id,
    n = xe[t],
    a = s.base,
    i = {
      get value() {
        return s.style.palette
      },
      set value(m) {
        s.usePalette(m), o.refresh()
      }
    };
  o.section("print", "Palette", !0).bind(i, "value", {
    label: "palette",
    id: "palette",
    base: () => Rs(t, e.seed),
    choices: Object.fromEntries(Object.entries(n.palettes).map(([m, p]) => [p.title, m])),
    doc: `The painting’s pigments, after ${n.painter}’s own pictures. Each seed has its own; the swatches in the bar choose too; each pigment can be changed after, in Pigments.`
  });
  const h = s.look;
  for (const [m, p] of jn[t]) {
    const r = o.section("print", m, !0);
    for (const b of p) {
      const f = h[b.key];
      f && r.uniform(f, b.label, {
        min: b.min,
        max: b.max,
        step: b.step
      }, {
        doc: b.doc,
        id: `${t}.${b.key}`
      })
    }
  }
  o.section("print", "The land").uniform(a.shadeBelow, "shade below", {
    min: .1,
    max: 2.5,
    step: .01
  }, {
    doc: "The ground’s light over its colour below which it’s in shade. Higher, more shade."
  }).uniform(a.shadeWobble, "shade wobble", {
    min: 0,
    max: 1,
    step: .01
  }, {
    doc: "How far the shade’s edge wavers."
  }).uniform(a.faceBelow, "buildings’ shade", {
    min: -.6,
    max: .9,
    step: .01
  }, {
    doc: "For what stands: facing the sun less than this (its cosine) is its shade."
  }).uniform(a.lush, "grass over meadow", {
    min: 1,
    max: 4,
    step: .05
  }, {
    doc: "How green the land’s own meadow must be (green over red) to be painted as grass. Lower, more grass."
  }).uniform(a.farHigh, "far hills", {
    min: 0,
    max: .15,
    step: .001
  }, {
    doc: "How high the far hills stand on the horizon (radians of the view; 0: none). Beyond everything, so they stay put as the camera moves."
  }).uniform(a.mistRim, "edge haze", {
    min: 0,
    max: 900,
    step: 5
  }, {
    doc: "How far in from the board’s edge (m) its haze lies."
  }).uniform(a.silhouette, "silhouette", {
    min: .005,
    max: .2,
    step: .001
  }, {
    doc: "How big a jump in depth (× how far off it is) is an outline."
  }), o.section("print", "Laying on").uniform(a.order, "stroke order", {
    min: 0,
    max: 1,
    step: .01
  }, {
    doc: "How a layer’s strokes go on: 0 a sweep across the canvas, 1 each stroke at its own moment, all over."
  }).uniform(a.stroke, "stroke size", {
    min: 2,
    max: 60,
    step: .5
  }, {
    doc: "How big a stroke a layer’s laid on in is (px at 1000 tall)."
  }).uniform(a.weave, "canvas weave", {
    min: 0,
    max: .3,
    step: .005
  }, {
    doc: "The canvas’s weave through the paint (0: none)."
  }), o.section("print", "Look under it").bind(a.debug, "value", {
    label: "show",
    id: "debug",
    choices: {
      "the painting": 0,
      "the laying in": 1,
      "light over colour": 2,
      "the plates": 3
    },
    doc: "What it’s made from, in place of it: the colours as laid in before the painter’s hand goes over them, the light over the colour (÷ 4), or the plates by number."
  });
  const u = {};
  for (const m of Object.keys(n.defaults)) Object.defineProperty(u, m, {
    enumerable: !0,
    get: () => s.pigments[m],
    set: p => {
      s.pigments[m] = p, s.tinted(m)
    }
  });
  const g = o.section("pigments", "Pigments", !0);
  for (const m of Object.keys(n.defaults)) g.bind(u, m, {
    label: vs(m),
    id: `pigment.${m}`,
    base: () => os(t, s.style.palette)[m],
    doc: `The ${vs(m)} pigment. Its default is the palette’s.`
  })
}
const In = [{
  id: "pull",
  title: "Pull",
  hint: "The style, the pace, the blocks, the impression"
}, {
  id: "print",
  title: "Print",
  hint: "The palette, the plates, the lines, the mist, the far peak"
}, {
  id: "pigments",
  title: "Pigments",
  hint: "Each plate’s colour (its default the palette’s)"
}, {
  id: "land",
  title: "Land",
  hint: "The hour, the settling"
}];

function Pn(o, s) {
  const e = o.pull.settings,
    t = o.style,
    n = o.active.pull,
    a = Pa({
      title: `Impressions · ${Ae[t].title}`,
      store: "codevember-pulling-the-print-panel",
      accent: "#f0a07c",
      first: "closed",
      tabs: In,
      gear: "always",
      screenshot: () => o.screenshot(),
      linkParams: () => ({
        seed: String(o.seed),
        n: String(o.at + 1),
        ...o.mode !== "random" ? {
          style: o.mode
        } : {}
      }),
      onChange: s
    }),
    i = r => setTimeout(r, 0),
    h = {
      get value() {
        return o.mode
      },
      set value(r) {
        r !== o.mode && i(() => {
          o.setMode(r), s()
        })
      }
    },
    u = a.section("pull", "Style", !0).bind(h, "value", {
      label: "style",
      id: "style",
      base: () => "random",
      choices: Object.fromEntries(mt.map(r => [Rt[r], r])),
      doc: "Which style each view’s pulled in: Random gives each its own (the first, as the page opens, a painter’s: Van Gogh, Monet, Picasso or Lichtenstein), any other is every view’s. The bar’s selector and S choose too."
    });
  for (const r of Je) {
    const b = {
        get value() {
          return o.pool.includes(r)
        },
        set value(d) {
          const L = o.pool.includes(r);
          d && !L ? o.pool = Je.filter(x => x === r || o.pool.includes(x)) : !d && L && (o.pool = o.pool.filter(x => x !== r))
        }
      },
      f = De(r) ? xe[r] : null;
    u.bind(b, "value", {
      label: `draw ${Ae[r].title}`,
      id: `draw.${r}`,
      base: () => !0,
      doc: f ? `Whether the random draw may give ${f.painter}’s style (after ${f.after}). Off for all, any may come.` : `Whether the random draw may give ${Ae[r].title}’s style. Off for all, any may come.`
    })
  }
  a.section("pull", "Printing", !0).bind(e, "pace", {
    range: {
      min: .25,
      max: 4,
      step: .05
    },
    doc: "How fast the blocks are pressed, × their own pace (about seventeen seconds a sheet at 1). From the next sheet."
  }).bind(e, "hold", {
    label: "held for",
    range: {
      min: 0,
      max: 30,
      step: .5
    },
    doc: "Seconds the finished print holds before the sheet’s lifted and the next view pulled (0: till Next view)."
  }).bind(e, "ready", {
    label: "blank for",
    range: {
      min: .3,
      max: 6,
      step: .1
    },
    doc: "Seconds at least the blank sheet waits at a new view, for the land there to come in (the trees, the grass), before the key block’s pressed."
  });
  const g = a.section("pull", "Blocks", !0);
  for (const r of Ae[t].blocks) {
    const b = {
      get value() {
        return !o.pull.omitted.has(r.id)
      },
      set value(f) {
        f === o.pull.omitted.has(r.id) && o.toggle(r.id)
      }
    };
    g.bind(b, "value", {
      label: r.name.toLowerCase(),
      id: `block.${r.id}`,
      base: () => !0,
      doc: `${r.name}: ${r.prints}. Off, it’s left out of the print (the row of blocks under the sheet does the same).`
    })
  }
  a.section("pull", "Impression").uniform(n.blotch, "patches", {
    min: 0,
    max: 1,
    step: .01
  }, {
    doc: "How patchy the pigment comes up (0: one clean sweep along the baren’s way)."
  }).uniform(n.soft, "front", {
    min: .01,
    max: .5,
    step: .01
  }, {
    doc: "How soft the pigment’s front is as it comes up (of the way across the sheet)."
  }).uniform(n.tooth, "tooth", {
    min: 0,
    max: .4,
    step: .005
  }, {
    doc: "How much the paper’s tooth breaks the pigment’s front into specks (0: a smooth front)."
  }).uniform(n.wet, "wet", {
    min: 0,
    max: .5,
    step: .01
  }, {
    doc: "How much darker a pigment is while it’s wet, before it dries back."
  }).uniform(n.rub, "rubbed", {
    min: 0,
    max: .3,
    step: .005
  }, {
    doc: "The baren’s rubbing left in the flat pigment once it’s dry (0: none, as the woodblock tour prints)."
  });
  const m = o.incal,
    p = o.active;
  return t === "moebius" && m ? Ma(a, {
    print: m,
    get seed() {
      return o.seed
    }
  }) : De(t) && p !== o.print ? Ln(a, p, o) : ma(a, o), pa(a, o), o.onSettle = () => a.refresh(), a.finish(), a
}
const An = [{
    keys: ["click"],
    does: "A block: leave it out, put it back"
  }, {
    keys: ["1", "…", "0"],
    touch: [],
    does: "The blocks, in order"
  }, {
    keys: ["Space"],
    touch: [],
    does: "Hold it, or go on"
  }, {
    keys: ["N"],
    touch: [],
    does: "The next view"
  }, {
    keys: ["R"],
    touch: [],
    does: "Pull this one again"
  }, {
    keys: ["S"],
    touch: [],
    does: "The style: Hokusai, Mœbius, Van Gogh, Monet, Picasso, Lichtenstein, or at random"
  }, {
    keys: ["E"],
    touch: [],
    does: "Step into the print, back to the bench"
  }, {
    keys: ["drag"],
    does: "In the print: move about"
  }, {
    keys: ["rdrag"],
    touch: [],
    does: "In the print: turn and tilt"
  }, {
    keys: ["scroll"],
    touch: ["pinch"],
    does: "In the print: come in, draw back"
  }],
  zn = "The view’s the printer’s, the blocks are yours; step in, and a view of your own’s pulled as you come out",
  Nn = l.jsxs(l.Fragment, {
    children: [l.jsx("h3", {
      children: "How such a print’s made"
    }), l.jsxs("div", {
      className: "coach__cols",
      children: [l.jsxs("section", {
        children: [l.jsx("h4", {
          children: "The key block"
        }), l.jsx("p", {
          children: "The artist’s drawing is pasted face down on a block of cherry and the carver cuts away everything but its lines. Printed in sumi, its proofs are where each colour’s drawn, one block a colour."
        })]
      }), l.jsxs("section", {
        children: [l.jsx("h4", {
          children: "The registration"
        }), l.jsxs("p", {
          children: ["Every block has the same two marks cut in its margin, the", " ", l.jsx("em", {
            children: "kagi"
          }), " at a corner and the ", l.jsx("em", {
            children: "hikitsuke"
          }), " along the foot: the sheet’s laid against them each time, so each colour falls where the last left it (or a hair off)."]
        })]
      }), l.jsxs("section", {
        children: [l.jsx("h4", {
          children: "Light to dark"
        }), l.jsx("p", {
          children: "Each block’s brushed with pigment and rice paste, the damp sheet laid on and rubbed through with the baren. The pale colours first, the deep ones over them; last the bokashi, a gradation wiped on the block by hand for each pull."
        })]
      })]
    }), l.jsx("h3", {
      children: "How this one’s made"
    }), l.jsxs("div", {
      className: "coach__cols",
      children: [l.jsxs("section", {
        children: [l.jsx("h4", {
          children: "The land"
        }), l.jsx("p", {
          children: "The woodblock tour’s: A Patch of Earth’s square of a small planet, settled by itself from a seed, towns, villages, fields and homesteads. Each of its places looked at from the ground, then again from higher and other sides: thirty-six views, then a new seed."
        })]
      }), l.jsxs("section", {
        children: [l.jsx("h4", {
          children: "The blocks"
        }), l.jsx("p", {
          children: "The print already knows each pixel’s plate (forest, field, road, water, rock) from the land’s own maps. Each block says how much of its plates is printed: ten numbers, run from nought by a small sequencer while the view and the world stand still."
        })]
      }), l.jsxs("section", {
        children: [l.jsx("h4", {
          children: "The impression"
        }), l.jsx("p", {
          children: "Not a fade: the pigment comes up along the baren’s way across the sheet, rubbed side to side, in patches, catching in specks on the paper’s tooth, a touch darker while it’s wet."
        })]
      }), l.jsxs("section", {
        children: [l.jsx("h4", {
          children: "Six styles"
        }), l.jsx("p", {
          children: "Hokusai’s woodblock, the Mœbius strip’s panel after his Incal, and four painters: Van Gogh, Monet, Picasso, Lichtenstein. Random, the default, gives each view its own (the first, as the page opens, a painter’s), Pull again another; the settings’ Style fixes one, or leaves any out of the draw."
        })]
      }), l.jsxs("section", {
        children: [l.jsx("h4", {
          children: "Mœbius’s blocks"
        }), l.jsx("p", {
          children: "A comic’s page isn’t cut in wood, but it’s laid in the same way: the pen’s line, the black plate, first; the flat colours as a colourist lays them, the big light ones first; the shade; the hatching and the stipple; the haze last."
        })]
      }), l.jsxs("section", {
        children: [l.jsx("h4", {
          children: "Van Gogh’s night"
        }), l.jsx("p", {
          children: "After The Starry Night: the sky’s swirls are the level lines of a stream function (a slow wave, two vortices, an eddy round each star), and every stroke is laid along its flow; on the land, along the ground’s own contours, banded light and dark, upright in the trees. Each stroke a dab of one colour laid whole, streaked by the bristles and standing as impasto; a cypress rising at the side like a flame (it’s there when you step in); then his dark blue contours."
        })]
      }), l.jsxs("section", {
        children: [l.jsx("h4", {
          children: "Monet’s light"
        }), l.jsx("p", {
          children: "Shade as colour (violet, blue, never black), flecks of broken colour, poppies, the air paling the land; then an anisotropic Kuwahara filter: an ellipse laid along each pixel’s edges, cut into eight sectors, the evenest winning, so the picture turns to dabs drawn out along the forms with their edges kept."
        })]
      }), l.jsxs("section", {
        children: [l.jsx("h4", {
          children: "Picasso’s planes"
        }), l.jsx("p", {
          children: "Analytical Cubism: the picture cut by straight lines gathered about its middle (uprights, diagonals, a few levels), each plane showing the land from a little to one side, shaded off its edges (passage), hatched, in ochre and grey, thinning at the margins."
        })]
      }), l.jsxs("section", {
        children: [l.jsx("h4", {
          children: "Lichtenstein’s panel"
        }), l.jsx("p", {
          children: "Flat primaries, Ben-Day dots at 45° (graded up the sky), black or stripes for shade, flat clouds and a rayed sun, and the heavy black outline round everything, painted last, as he did; the narration in a caption box."
        })]
      }), l.jsxs("section", {
        children: [l.jsx("h4", {
          children: "Stepping in"
        }), l.jsx("p", {
          children: "Once it’s pulled, the picture grows off the sheet to the page and the land’s yours to go about in, in the print, the wind back in the trees; the blocks still yours there. Come out wherever you like: the picture goes back onto the sheet from there, and a fresh sheet’s pulled of that view. In a painting the paint goes with the land: strokes, dabs, planes and dots are pinned to what they paint, repainted plate by plate when you’ve walked far enough for them to stretch."
        })]
      }), l.jsxs("section", {
        children: [l.jsx("h4", {
          children: "The sheet"
        }), l.jsx("p", {
          children: "The lifted sheet is the picture as it stood, copied, going up off the block. three.js on WebGPU, its shaders in TSL: the print’s own two passes, the plates and the key block, each told how much of each block’s printed."
        })]
      })]
    }), l.jsxs("p", {
      className: "coach__credits",
      children: ["After Katsushika Hokusai’s Thirty-six Views of Mount Fuji (c. 1830–32) and the printers who pulled them, Mœbius’s", " ", l.jsx("em", {
        children: "The Incal"
      }), " (1980–88), Vincent van Gogh’s", " ", l.jsx("em", {
        children: "The Starry Night"
      }), " (1889), Claude Monet’s Impressionism (1872–91), Pablo Picasso’s Analytical Cubism (1909–12) and Roy Lichtenstein’s Pop landscapes (1964–65); the Kuwahara after Kyprianidis, Kang and Döllner (2009); drawn with", " ", l.jsx("a", {
        href: "https://threejs.org",
        children: "three.js"
      }), "."]
    })]
  }),
  On = l.jsx(qe, {
    children: l.jsx("path", {
      d: "M7 5v10l8-5z",
      className: "fill"
    })
  }),
  qn = l.jsx(qe, {
    children: l.jsx("path", {
      d: "M5 4.5h7.5l2.5 2.5v8.5H5zM12.5 4.5V7H15"
    })
  }),
  _n = l.jsx(qe, {
    children: l.jsx("path", {
      d: "M4 17V4h9v13M9.5 10.5h7M14 8l2.5 2.5L14 13"
    })
  }),
  Cn = l.jsx(qe, {
    children: l.jsx("path", {
      d: "M3.5 5h13v10h-13zM12 10H6.5M9 7.5 6.5 10 9 12.5"
    })
  });

function Wt() {
  const o = Number(new URLSearchParams(as()).get("seed"));
  return Number.isFinite(o) && o > 0 ? Math.floor(o) : 36
}

function Ws() {
  const o = new URLSearchParams(as()).get("n"),
    s = o === null ? NaN : Number(o);
  return Number.isFinite(s) && s >= 1 ? Math.floor(s) - 1 : null
}

function Ht() {
  const o = new URLSearchParams(as()).get("style");
  return hn(o) ? o : "random"
}
const xs = o => o ?? qa(Ht(), Wt(), Ws() ?? 0),
  Ss = (o, s) => De(o) ? os(o, Rs(o, s)) : o === "moebius" ? Ls(La(s)) : js(fa(s)),
  Hs = (o, s) => De(o) ? s[xe[o].paper] : o === "moebius" ? s.paper : s.mist;

function Ts(o, s) {
  const e = document.documentElement,
    t = De(o) ? xe[o] : null,
    n = o === "moebius" || (t == null ? void 0 : t.theme) === "ic";
  e.classList.toggle("wb-theme", !n), e.classList.toggle("ic-theme", n), e.classList.toggle("pl-canvas", !!t), e.dataset.plStyle = o, n && ja();
  for (const a of Cs) e.style.removeProperty(a);
  if (t) {
    t.theme === "ic" ? ds(Ls("waste-sands")) : hs(js("shimomeguro"));
    for (const [a, i] of t.vars) e.style.setProperty(a, s[i])
  } else o === "moebius" ? ds(s) : hs(s);
  e.style.setProperty("--pl-paper", Hs(o, s))
}

function Rn() {
  const o = document.documentElement;
  o.classList.remove("wb-theme", "ic-theme", "pl-theme", "pl-canvas", "wb-ready", "ic-ready"), delete o.dataset.plStyle;
  for (const [s] of [...wa, ...Ia]) o.style.removeProperty(s);
  for (const s of Cs) o.style.removeProperty(s);
  o.style.removeProperty("--pl-paper")
}

function Wn({
  block: o,
  p: s,
  paper: e
}) {
  const t = s[o.pigment],
    n = `pl-fade-${o.id}`;
  return l.jsxs("svg", {
    viewBox: "0 0 24 24",
    "aria-hidden": "true",
    children: [o.stage === "key" ? l.jsxs(l.Fragment, {
      children: [l.jsx("rect", {
        x: "2",
        y: "2",
        width: "20",
        height: "20",
        fill: e
      }), l.jsx("path", {
        d: "M3.5 15c3-3 5-4.5 7.5-2.5s4.5-4 9-3M3.5 19.5c4-1.5 9-1.5 17 0M12.5 7l2-3 2 3",
        fill: "none",
        stroke: t,
        strokeWidth: "1.5"
      })]
    }) : o.stage === "marks" ? l.jsxs(l.Fragment, {
      children: [l.jsx("rect", {
        x: "2",
        y: "2",
        width: "20",
        height: "20",
        fill: e
      }), [
        [6, 6],
        [12, 5],
        [18, 7],
        [8, 11],
        [15, 12],
        [5, 17],
        [11, 17],
        [18, 18]
      ].map(([a, i]) => l.jsx("path", {
        d: `M${a-1.4} ${i+1}l2.8-2`,
        stroke: t,
        strokeWidth: "1.6",
        strokeLinecap: "round"
      }, `${a},${i}`))]
    }) : o.stage === "bokashi" ? l.jsxs(l.Fragment, {
      children: [l.jsx("defs", {
        children: l.jsxs("linearGradient", {
          id: n,
          x1: "0",
          y1: "0",
          x2: "0",
          y2: "1",
          children: [l.jsx("stop", {
            offset: "0",
            stopColor: t
          }), l.jsx("stop", {
            offset: "0.55",
            stopColor: t,
            stopOpacity: "0.45"
          }), l.jsx("stop", {
            offset: "1",
            stopColor: o.fade ? s[o.fade] : e
          })]
        })
      }), l.jsx("rect", {
        x: "2",
        y: "2",
        width: "20",
        height: "20",
        fill: `url(#${n})`
      })]
    }) : o.stage === "shade" ? l.jsxs(l.Fragment, {
      children: [l.jsx("rect", {
        x: "2",
        y: "2",
        width: "20",
        height: "20",
        fill: o.fade ? s[o.fade] : e
      }), l.jsx("path", {
        d: "M2 22 22 2v20z",
        fill: t
      })]
    }) : l.jsx("rect", {
      x: "2",
      y: "2",
      width: "20",
      height: "20",
      fill: t
    }), l.jsx("rect", {
      x: "2",
      y: "2",
      width: "20",
      height: "20",
      fill: "none",
      className: "pl-block__edge"
    })]
  })
}

function so() {
  var Me;
  const o = oe.useRef(null),
    s = oe.useRef(null),
    e = oe.useRef(null),
    t = oe.useRef(null),
    n = oe.useRef(null),
    [a, i] = oe.useState("Forming the land"),
    [h, u] = oe.useState(null),
    [g, m] = oe.useState(null),
    [, p] = oe.useState(0),
    r = oe.useCallback(() => p(I => I + 1), []),
    [b] = oe.useState(() => Ht() === "random" ? Na() : null);
  oe.useLayoutEffect(() => {
    document.documentElement.classList.add("pl-theme");
    const I = xs(b);
    return Ts(I, Ss(I, Wt())), Rn
  }, [b]);
  const f = oe.useRef(null);
  g && (f.current = g);
  const d = g ?? f.current,
    L = oe.useCallback(I => {
      var ve, ee;
      const T = e.current;
      if (!T) return;
      (ve = n.current) == null || ve.classList.add("is-on");
      const X = document.createElement("div");
      X.className = "pl-lift", I.className = "pl-lift__picture", X.appendChild(I);
      const de = (ee = t.current) == null ? void 0 : ee.cloneNode(!0);
      de && (de.removeAttribute("id"), de.classList.add("pl-lift__frame"), X.appendChild(de)), T.appendChild(X);
      const ye = () => X.remove();
      X.addEventListener("animationend", ye, {
        once: !0
      }), setTimeout(ye, 4e3)
    }, []),
    {
      mount: x,
      error: j
    } = oa({
      fov: 30,
      bloom: {
        strength: 0,
        radius: 0,
        threshold: 1
      },
      exposure: 1,
      maxPixelRatio: 1.5,
      background: "#f3ead0"
    }, I => {
      const T = new kn(I, {
        onBusy: i,
        onError: u,
        onChange: r,
        onCaption: m,
        onLift: L,
        onBlank: () => {
          var ee;
          return (ee = n.current) == null ? void 0 : ee.classList.remove("is-on")
        }
      }, Wt(), Ws(), Ht(), b);
      o.current = T, T.doorway.sheet = () => {
        var ee;
        return ((ee = n.current) == null ? void 0 : ee.getBoundingClientRect()) ?? null
      };
      const X = () => Ts(T.style, T.active.pigments),
        de = () => {
          X(), r()
        },
        ye = () => {
          T.print.onTinted = de, T.incal && (T.incal.onTinted = de);
          for (const ee of Object.values(T.paintings)) ee.onTinted = de
        };
      ye(), X();
      const ve = () => {
        const ee = Pn(T, r);
        s.current = ee, T.changes = () => ga(ee.carry())
      };
      return ve(), T.onStyle = () => {
        var ee;
        ye(), (ee = s.current) == null || ee.dispose(), s.current = null, T.changes = () => "", la("impressions", [`seed=${T.seed}`, `n=${T.at+1}`, ...T.mode !== "random" ? [`style=${T.mode}`] : []].join("&")), ve(), X()
      }, T.open(), () => {
        const ee = s.current;
        s.current = null, ee == null || ee.dispose(), T.dispose(), o.current = null, window.__pull === T && delete window.__pull
      }
    }),
    k = o.current,
    M = k == null ? void 0 : k.pull,
    v = (M == null ? void 0 : M.phase) ?? "blank",
    _ = !!(k != null && k.settled) && v !== "blank";
  oe.useEffect(() => {
    if (!_) return;
    const I = setInterval(r, 200);
    return () => clearInterval(I)
  }, [_, r]);
  const N = oe.useCallback(() => {
      var T;
      const I = (T = o.current) == null ? void 0 : T.pull;
      I && (I.playing = !I.playing, r())
    }, [r]),
    A = oe.useCallback(() => {
      var I;
      (I = o.current) == null || I.next(), r()
    }, [r]),
    C = oe.useCallback(() => {
      var I;
      (I = o.current) == null || I.again(), r()
    }, [r]),
    W = oe.useCallback(() => {
      var I;
      (I = o.current) == null || I.step(), r()
    }, [r]),
    z = oe.useCallback(I => {
      var T;
      (T = o.current) == null || T.toggle(I), r()
    }, [r]);
  oe.useEffect(() => {
    const I = T => {
      var X, de;
      if (!(T.target instanceof HTMLInputElement) && !(T.metaKey || T.ctrlKey || T.altKey)) {
        if (T.code === "Space") T.preventDefault(), N();
        else if (T.code === "KeyE") W();
        else if ((X = o.current) != null && X.within && !/^Digit\d$/.test(T.code)) return;
        if (T.code === "KeyN" || T.code === "ArrowRight") A();
        else if (T.code === "KeyR") C();
        else if (T.code === "KeyS") {
          const ye = o.current;
          ye && ye.setMode(mt[(mt.indexOf(ye.mode) + 1) % mt.length]), r()
        } else {
          const ye = /^Digit(\d)$/.exec(T.code);
          if (!ye) return;
          const ve = (Number(ye[1]) + 9) % 10,
            ee = (de = o.current) == null ? void 0 : de.pull.blocks[ve];
          ee && z(ee.id)
        }
      }
    };
    return window.addEventListener("keydown", I), () => window.removeEventListener("keydown", I)
  }, [N, A, C, z, W]);
  const q = I => {
      var T, X;
      (T = o.current) == null || T.active.usePalette(I), (X = s.current) == null || X.refresh(), r()
    },
    V = () => {
      const I = o.current;
      !I || !I.settled || (I.resettle(Math.floor(Math.random() * 1e6) + 1), r())
    },
    U = oe.useRef(!1);
  k != null && k.settled && (U.current = !0);
  const R = U.current;
  oe.useEffect(() => {
    document.documentElement.classList.toggle("wb-ready", R), document.documentElement.classList.toggle("ic-ready", R)
  }, [R]);
  const H = (k == null ? void 0 : k.style) ?? xs(b),
    Z = De(H) ? H : null,
    le = dn[H],
    ce = (k == null ? void 0 : k.mode) ?? Ht(),
    J = Ae[H],
    we = (k == null ? void 0 : k.pull.blocks) ?? J.blocks,
    Se = k ? k.active.pigments : Ss(H, Wt()),
    ke = Hs(H, Se),
    E = k == null ? void 0 : k.active.style.palette,
    D = (M == null ? void 0 : M.pressing) ?? -1,
    Y = (M == null ? void 0 : M.playing) ?? !0,
    G = (M == null ? void 0 : M.left) ?? null,
    Q = k ? k.at + 1 : 1,
    te = k != null && k.views.length ? Math.min(Vt, k.views.length) : Vt,
    he = ((Me = k == null ? void 0 : k.within) == null ? void 0 : Me.phase) ?? null,
    fe = he === "in",
    ne = he ? fe ? "In the print" : he === "growing" ? "Stepping in" : "Back to the bench" : Y ? v === "pressing" ? le.pressing : v === "held" ? G !== null ? `Lifting in ${Math.ceil(G)} s` : "Held" : v === "lifting" ? le.lifting : le.laying : "Waiting",
    Te = D >= 0 ? we[D] : null,
    je = I => {
      var T;
      (T = o.current) == null || T.setMode(I), r()
    };
  return l.jsxs(ia, {
    slug: "impressions",
    stage: x,
    error: j ?? h,
    loading: a,
    loadingAt: "middle",
    controls: An,
    coachFoot: zn,
    coachMore: Nn,
    coachAt: "middle",
    quiet: !0,
    split: !0,
    dockLabel: "The printing",
    dock: l.jsxs(l.Fragment, {
      children: [l.jsx(En, {
        mode: ce,
        style: H,
        palette: E,
        within: !!he,
        onMode: je,
        onPalette: q
      }), l.jsx(cs, {}), l.jsx(dt, {
        className: "pl-status",
        solid: !0,
        icon: Y ? l.jsx(qe, {
          d: St.pause
        }) : On,
        label: ne,
        tip: Y ? "Hold it where it is · Space" : "Go on · Space",
        held: !Y && !he,
        disabled: !(k != null && k.settled) || !!he,
        onClick: N
      }), l.jsx(dt, {
        className: "pl-act pl-again",
        icon: qn,
        label: "Pull again",
        tip: ce === "random" ? "This view again, in another style · R" : "This view again, on a fresh sheet · R",
        disabled: !(k != null && k.settled) || !!he,
        onClick: C
      }), l.jsx(dt, {
        className: "pl-act pl-next",
        icon: l.jsx(qe, {
          d: St.next
        }),
        label: "Next view",
        tip: "Lift the sheet: the next view · N",
        disabled: !(k != null && k.settled) || !!he,
        onClick: A
      }), l.jsx(dt, {
        className: "pl-act pl-step",
        icon: fe ? Cn : _n,
        label: fe ? "Step out" : "Step in",
        tip: fe ? "Back to the bench: a fresh sheet pulled of where you are · E" : "Into the print, once it’s pulled: go about the land by hand · E",
        held: fe,
        disabled: !(fe || k != null && k.canStepIn),
        onClick: W
      }), l.jsx(cs, {}), l.jsx(dt, {
        className: "pl-act pl-settle",
        icon: l.jsx(qe, {
          d: St.turn
        }),
        label: "Settle anew",
        tip: "The same land, settled from another seed",
        disabled: !(k != null && k.settled) || !!he,
        onClick: V
      })]
    }),
    children: [l.jsx("div", {
      className: "pl-paper",
      "aria-hidden": "true"
    }), l.jsx("div", {
      className: "pl-kagi",
      "aria-hidden": "true"
    }), l.jsx("div", {
      className: "pl-hiki",
      "aria-hidden": "true"
    }), l.jsx("div", {
      className: "pl-blank",
      ref: n,
      "aria-hidden": "true"
    }), l.jsx("div", {
      className: "pl-frame",
      ref: t,
      "aria-hidden": !g,
      children: Z ? l.jsxs(l.Fragment, {
        children: [l.jsx(vn, {
          id: Z,
          gone: R && v !== "blank" && v !== "lifting"
        }), xe[Z].theme === "ic" ? l.jsxs("div", {
          className: `ic-caption pl-caption pt-caption${g?" is-shown":""}`,
          role: "status",
          children: [l.jsxs("span", {
            className: "ic-caption__series",
            children: [J.series, " · No. ", Q]
          }), l.jsxs("span", {
            className: "ic-caption__title",
            children: ["Meanwhile, at ", d == null ? void 0 : d.title, "…"]
          })]
        }) : l.jsx(Sn, {
          id: Z,
          shown: !!g,
          n: Q,
          title: d == null ? void 0 : d.title,
          note: d == null ? void 0 : d.note
        })]
      }) : H === "moebius" ? l.jsxs(l.Fragment, {
        children: [l.jsx(Ea, {
          gone: R,
          series: "Impressions",
          name: "A land after Mœbius"
        }), l.jsxs("div", {
          className: `ic-caption pl-caption${g?" is-shown":""}`,
          role: "status",
          children: [l.jsxs("span", {
            className: "ic-caption__series",
            children: [J.series, " · No. ", Q]
          }), l.jsx("span", {
            className: "ic-caption__title",
            children: d == null ? void 0 : d.title
          }), (d == null ? void 0 : d.note) && l.jsx("span", {
            className: "ic-caption__note",
            children: d.note
          })]
        })]
      }) : l.jsxs(l.Fragment, {
        children: [l.jsx(ba, {
          gone: R,
          series: "Impressions",
          name: "Thirty-six impressions"
        }), l.jsxs("div", {
          className: `wb-cartouche pl-cartouche${g?" is-shown":""}`,
          role: "status",
          children: [l.jsxs("span", {
            className: "wb-cartouche__series",
            children: [J.series, " · No. ", Q]
          }), l.jsx("span", {
            className: "wb-cartouche__title",
            children: d == null ? void 0 : d.title
          }), (d == null ? void 0 : d.note) && l.jsx("span", {
            className: "wb-cartouche__note",
            children: d.note
          })]
        }), l.jsxs("svg", {
          className: `wb-seal pl-seal${g?" is-stamped":""}`,
          viewBox: "0 0 40 52",
          "aria-hidden": "true",
          children: [l.jsx("rect", {
            x: "2",
            y: "2",
            width: "36",
            height: "48",
            rx: "4"
          }), l.jsx("path", {
            d: "M11 12h18M20 12v10M12 22h16M14 30h12v12H14zM14 36h12"
          })]
        })]
      })
    }), l.jsx("div", {
      className: "pl-lifts",
      ref: e,
      "aria-hidden": "true"
    }), l.jsxs("div", {
      className: "pl-bench pane",
      role: "group",
      "aria-label": "The blocks",
      children: [l.jsxs("span", {
        className: "pl-bench__count",
        children: ["No. ", Q, " ", l.jsxs("i", {
          children: ["of ", te]
        })]
      }), l.jsx("span", {
        className: "pl-blocks",
        children: we.map((I, T) => {
          const X = !!(M != null && M.omitted.has(I.id)),
            de = (M == null ? void 0 : M.u[T]) ?? 0,
            ye = ["pl-block", T === D ? "is-pressing" : "", X ? "is-out" : de >= .7 ? "is-printed" : ""].filter(Boolean).join(" ");
          return l.jsxs("button", {
            type: "button",
            className: ye,
            "aria-pressed": !X,
            "aria-label": `${T+1}. ${I.name}: ${I.prints}`,
            "data-tip": `${(T+1)%10} · ${I.name}: ${I.prints}. ${X?"Put it back":"Leave it out"}`,
            onClick: () => z(I.id),
            children: [l.jsx(Wn, {
              block: I,
              p: Se,
              paper: ke
            }), l.jsx("span", {
              className: "pl-block__n",
              children: (T + 1) % 10
            })]
          }, I.id)
        })
      }), l.jsx("span", {
        className: "pl-bench__now",
        "aria-live": "polite",
        children: Te ? l.jsxs(l.Fragment, {
          children: [l.jsx("b", {
            children: Te.name
          }), " ", Te.prints.toLowerCase()]
        }) : v === "held" ? l.jsxs(l.Fragment, {
          children: [l.jsx("b", {
            children: le.pulled
          }), " ", M != null && M.omitted.size ? le.own : le.done]
        }) : l.jsxs(l.Fragment, {
          children: [l.jsx("b", {
            children: v === "lifting" ? le.lifted : "Blank"
          }), " ", le.blank]
        })
      })]
    })]
  })
}
export {
  so as
  default
};