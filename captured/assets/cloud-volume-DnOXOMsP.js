var ht = Object.defineProperty;
var dt = (z, s, t) => s in z ? ht(z, s, {
  enumerable: !0,
  configurable: !0,
  writable: !0,
  value: t
}) : z[s] = t;
var u = (z, s, t) => dt(z, typeof s != "symbol" ? s + "" : s, t);
import {
  u as l,
  a6 as F,
  Q as rt,
  H as mt,
  A as Ts,
  c as gt,
  d as ft,
  W as pt,
  $ as bt,
  B as X,
  e as C,
  i as a,
  n as J,
  v,
  U as ks,
  x as R,
  a0 as Xs,
  g as j,
  p as ms,
  m as E,
  y as I,
  cl as Us,
  as,
  q as _,
  bq as xs,
  a5 as yt,
  aa as ss,
  l as As,
  a7 as st,
  C as es,
  aM as xt,
  t as vt,
  I as ts,
  cW as is,
  ab as Gs,
  bA as U,
  aH as Is,
  bB as Mt,
  F as us,
  ak as Y,
  bz as Rs,
  at as zt,
  K as tt,
  aF as wt
} from "./codevember-DZnWM2p0.js";
import {
  l as Tt,
  f as At
} from "./cloud-noise-7u1VXvl-.js";
const It = [.0464, .108, .265],
  Rt = .025,
  ns = 8,
  os = 1.2,
  B = 6360,
  Ys = 1.11,
  Zs = [.0098, .028, .0013].map(z => z / .108),
  $s = 60,
  W = It.map(z => z / ns),
  vs = Rt / os,
  Ms = 16,
  zs = [.62, .78, 1.25],
  Hs = .1,
  kt = .25,
  ws = (z, s, t) => {
    const n = (B + z) / t,
      o = Math.sqrt(1.5707963 * n),
      e = o * Math.exp(-z / t);
    if (s >= 0) return t * e / ((o - 1) * s + 1);
    const i = Math.sqrt(1 - s * s) * n,
      c = Math.sqrt(1.5707963 * i);
    return t * (2 * c * Math.exp(B / t - i) - e / (1 - (o - 1) * s))
  };
class Nt {
  constructor(s = {}) {
    u(this, "sun", l(new F(.5, .2, .3).normalize()));
    u(this, "altitude");
    u(this, "ozone");
    u(this, "rayleigh");
    u(this, "haze");
    u(this, "forward");
    u(this, "strength");
    u(this, "discSize");
    u(this, "discBright");
    u(this, "night", l(0));
    u(this, "cirrus", l(.5));
    u(this, "cirrusDrift", l(0));
    u(this, "dome");
    this.altitude = l(s.altitude ?? 2.5), this.ozone = l(s.ozone ?? 1.6), this.rayleigh = l(s.rayleigh ?? 1), this.haze = l(s.haze ?? 1), this.forward = l(s.forward ?? .76), this.strength = l(s.sun ?? 10), this.discSize = l((s.discSize ?? .9) * Math.PI / 360), this.discBright = l(s.discBright ?? 25);
    const t = new rt({
      side: mt,
      depthWrite: !1,
      depthTest: !1
    });
    t.colorNode = this.skyAt(Ts(gt.sub(ft)), !0), this.dome = new pt(new bt(1, 4), t), this.dome.renderOrder = -100, this.dome.frustumCulled = !1, this.dome.onBeforeRender = (n, o, e) => {
      this.dome.position.copy(e.position), this.dome.scale.setScalar(e.far * .9), this.dome.updateMatrixWorld()
    }
  }
  chapman(s, t, n) {
    const o = s.add(B).div(n),
      e = X(o.mul(1.5707963)),
      i = e.mul(C(s.div(-n))),
      c = i.mul(n).div(e.sub(1).mul(t).add(1)),
      p = X(a(1).sub(t.mul(t))).mul(o),
      g = X(p.mul(1.5707963)).mul(2).mul(C(a(B / n).sub(p))).sub(i.div(a(1).sub(e.sub(1).mul(t)))).mul(n);
    return J(t.greaterThanEqual(0), c, g)
  }
  extinction(s, t) {
    const n = v(...Zs).mul(this.ozone.mul(W[1]).mul(this.rayleigh));
    return v(...W).mul(this.rayleigh).add(n).mul(s).add(t.mul(this.haze.mul(vs * Ys)))
  }
  sunThrough(s = this.sun.y) {
    return C(this.extinction(this.chapman(this.altitude, s, ns), this.chapman(this.altitude, s, os)).negate())
  }
  scatter(s) {
    return ks(() => {
      const t = this.altitude.add(B),
        n = s.y,
        o = t.mul(n),
        e = o.negate().add(X(R(o.mul(o).sub(t.mul(t).sub((B + $s) ** 2)), 0))),
        i = o.mul(o).sub(t.mul(t).sub(B * B)),
        c = o.negate().sub(X(R(i, 0))),
        p = i.greaterThan(0).and(c.greaterThan(0)),
        g = J(p, c, e).div(Ms),
        d = a(0).toVar(),
        M = a(0).toVar(),
        y = v(0).toVar(),
        T = v(0).toVar();
      Xs(Ms, ({
        i: m
      }) => {
        const b = a(m).add(.5).mul(g),
          V = s.x.mul(b),
          N = s.y.mul(b).add(t),
          k = s.z.mul(b),
          D = X(V.mul(V).add(N.mul(N)).add(k.mul(k))),
          q = R(D.sub(B), 0),
          L = V.mul(this.sun.x).add(N.mul(this.sun.y)).add(k.mul(this.sun.z)).div(D),
          O = C(q.div(-ns)).mul(g),
          G = C(q.div(-os)).mul(g);
        d.addAssign(O.mul(.5)), M.addAssign(G.mul(.5));
        const K = C(this.extinction(d.add(this.chapman(q, L, ns)), M.add(this.chapman(q, L, os))).negate()).mul(I(-.08, .02, L));
        y.addAssign(K.mul(O)), T.addAssign(K.mul(G)), d.addAssign(O.mul(.5)), M.addAssign(G.mul(.5))
      });
      const f = j(s, this.sun),
        A = a(3 / (16 * Math.PI)).mul(f.mul(f).add(1)),
        w = this.forward,
        r = w.mul(w),
        x = a(3 / (8 * Math.PI)).mul(a(1).sub(r)).mul(f.mul(f).add(1)).div(r.add(2).mul(ms(R(r.add(1).sub(w.mul(f).mul(2)), 1e-4), 1.5)));
      return y.mul(v(...W).mul(this.rayleigh)).mul(A).add(T.mul(this.haze.mul(vs)).mul(x)).mul(this.strength.mul(Math.PI))
    })()
  }
  skyAt(s, t) {
    const n = Ts(v(s.x, R(s.y, .012), s.z)),
      o = this.byNight(this.scatter(n).mul(E(1, .72, I(0, -.7, s.y))), Hs);
    if (!t) return o;
    const e = this.highCloud(s, o),
      i = Us(as(j(s, this.sun), -1, 1)),
      c = this.discSize,
      p = _(i.div(c), 1),
      h = E(.55, 1, X(a(1).sub(p.mul(p)))),
      g = a(1).sub(I(c.mul(.92), c.mul(1.08), i)),
      d = R(i.sub(c), 0).div(c),
      M = C(d.mul(-.9)).mul(.3).add(C(d.mul(-.18)).mul(.04)).mul(E(1, .25, this.night)),
      y = E(1, xs(s.sub(this.sun).div(c).mul(1.3).add(7.1)).mul(.3).add(.82), this.night),
      T = this.byNight(this.sunThrough(), 1).mul(this.strength).mul(y);
    return e.colour.add(T.mul(g.mul(h).mul(this.discBright).add(M)).mul(a(1).sub(e.cover.mul(.85))))
  }
  byNight(s, t) {
    const n = j(s, v(.2126, .7152, .0722));
    return E(s, v(...zs).mul(n), this.night.mul(.8)).mul(E(1, t, this.night))
  }
  stars(s) {
    const t = s.mul(260),
      n = yt(t),
      o = j(n, v(12.9898, 78.233, 37.719)),
      e = ss(o),
      i = v(ss(o.add(1.3)), ss(o.add(2.7)), ss(o.add(4.1))).sub(.5).mul(.5),
      c = As(st(t).sub(.5).sub(i)),
      p = ms(ss(o.add(9.2)), 4).mul(6).add(.4),
      h = I(.16, 0, c).mul(I(.972, .98, e)).mul(p),
      g = E(v(.7, .82, 1), v(1, .86, .7), ss(o.add(5.5))),
      d = j(s, Ts(v(.42, .62, -.66))),
      M = C(d.mul(d).mul(-14)),
      y = xs(s.mul(5)).mul(.5).add(.5),
      T = I(-.1, .35, xs(s.mul(11).add(3.3))),
      f = M.mul(y.mul(y)).mul(T.mul(.6).add(.4)).mul(v(.75, .8, 1)),
      A = I(-.25, .3, s.y).mul(I(.03, .35, Us(as(j(s, this.sun), -1, 1))));
    return g.mul(h).add(f.mul(.35).add(M.mul(.08))).mul(this.strength.mul(kt)).mul(A).mul(this.night)
  }
  highCloud(s, t) {
    const n = R(s.y, .03),
      o = s.xz.div(n),
      e = o.x.add(this.cirrusDrift),
      i = o.y,
      c = k => xs(k).mul(.5),
      p = v(e.div(2.4), i.div(.9), .3),
      h = I(-.05, .35, c(p).add(c(p.mul(2.3).add(4.1)).mul(.5))),
      g = e.div(.55),
      d = i.div(.05).add(c(v(g.mul(.5), i.div(.05).mul(.15), 3.7)).mul(1.6)),
      M = v(g, d, 0),
      y = a(1).sub(c(M).mul(2).abs()),
      T = a(1).sub(c(M.mul(v(1.7, 2.6, 1)).add(9.3)).mul(2).abs()),
      f = I(.35, .05, s.y),
      A = E(I(.55, .97, y).mul(.75).add(I(.6, .97, T).mul(.5)), .25, f),
      w = I(0, .35, c(v(o.mul(.08), 9))),
      r = as(A.mul(1.4), 0, 1).mul(h).mul(R(this.cirrus, w.mul(.9).mul(this.cirrus))).mul(I(.02, .12, s.y)).mul(.8),
      x = j(s, this.sun),
      m = k => a(1 - k * k).div(ms(R(a(1 + k * k).sub(x.mul(2 * k)), 1e-4), 1.5)),
      b = _(E(m(.6), m(-.2), .3), 3),
      V = this.sunThrough().mul(this.strength).mul(b).mul(.05).add(t.mul(1.2));
    return {
      colour: E(t, V, r.mul(a(1).sub(f.mul(.6)))),
      cover: r
    }
  }
  extinctionJs(s, t) {
    const n = this.rayleigh.value,
      o = this.ozone.value * W[1] * n,
      e = t * this.haze.value * vs * Ys;
    return [0, 1, 2].map(i => (W[i] * n + Zs[i] * o) * s + e)
  }
  sunLight(s = new es) {
    return this.byNightJs(this.lightAt(this.sun.value.y, s), 1)
  }
  lightAt(s, t = new es) {
    const n = this.altitude.value,
      o = this.extinctionJs(ws(n, s, ns), ws(n, s, os)),
      e = this.strength.value * Qs(-.06, .04, s);
    return t.setRGB(Math.exp(-o[0]) * e, Math.exp(-o[1]) * e, Math.exp(-o[2]) * e)
  }
  byNightJs(s, t) {
    const n = this.night.value;
    if (n <= 0) return s;
    const o = .2126 * s.r + .7152 * s.g + .0722 * s.b,
      e = 1 + (t - 1) * n,
      i = n * .8;
    return s.setRGB((s.r + (zs[0] * o - s.r) * i) * e, (s.g + (zs[1] * o - s.g) * i) * e, (s.b + (zs[2] * o - s.b) * i) * e)
  }
  skyLight(s, t = new es) {
    const n = this.altitude.value + B,
      o = n * s.y,
      e = -o + Math.sqrt(Math.max(o * o - (n * n - (B + $s) ** 2), 0)),
      i = o * o - (n * n - B * B),
      c = -o - Math.sqrt(Math.max(i, 0)),
      h = (i > 0 && c > 0 ? c : e) / Ms,
      g = this.sun.value;
    let d = 0,
      M = 0;
    const y = [0, 0, 0],
      T = [0, 0, 0];
    for (let N = 0; N < Ms; N++) {
      const k = (N + .5) * h,
        D = s.x * k,
        q = s.y * k + n,
        L = s.z * k,
        O = Math.hypot(D, q, L),
        G = Math.max(O - B, 0),
        K = (D * g.x + q * g.y + L * g.z) / O,
        ls = Math.exp(-G / ns) * h,
        cs = Math.exp(-G / os) * h;
      d += ls * .5, M += cs * .5;
      const Z = this.extinctionJs(d + ws(G, K, ns), M + ws(G, K, os)),
        Vs = Qs(-.08, .02, K);
      for (let $ = 0; $ < 3; $++) {
        const gs = Math.exp(-Z[$]) * Vs;
        y[$] += gs * ls, T[$] += gs * cs
      }
      d += ls * .5, M += cs * .5
    }
    const f = s.dot(g),
      A = 3 / (16 * Math.PI) * (1 + f * f),
      w = this.forward.value,
      r = w * w,
      x = 3 / (8 * Math.PI) * (1 - r) * (1 + f * f) / ((2 + r) * Math.pow(Math.max(1 + r - 2 * w * f, 1e-4), 1.5)),
      m = this.strength.value * Math.PI,
      b = this.haze.value * vs,
      V = this.rayleigh.value;
    return t.setRGB((y[0] * W[0] * V * A + T[0] * b * x) * m, (y[1] * W[1] * V * A + T[1] * b * x) * m, (y[2] * W[2] * V * A + T[2] * b * x) * m), this.byNightJs(t, Hs)
  }
  ambient(s = new es, t = new es) {
    const n = new F,
      o = new es;
    s.setRGB(0, 0, 0), t.setRGB(0, 0, 0);
    let e = 0,
      i = 0;
    for (let c = 0; c < 8; c++) {
      const p = c / 8 * Math.PI * 2;
      for (const h of [.03, .2, .5, .9]) n.set(Math.cos(p) * Math.cos(h * 1.57), Math.sin(h * 1.57), Math.sin(p) * Math.cos(h * 1.57)), this.skyLight(n, o), s.add(o), e++, h < .25 && (t.add(o), i++)
    }
    return s.multiplyScalar(1 / e), t.multiplyScalar(1 / i), {
      up: s,
      round: t
    }
  }
  dispose() {
    this.dome.geometry.dispose(), this.dome.material.dispose()
  }
}

function Qs(z, s, t) {
  const n = Math.min(1, Math.max(0, (t - z) / (s - z)));
  return n * n * (3 - 2 * n)
}
class Pt {
  constructor(s, t = {}) {
    u(this, "density", l(9));
    u(this, "sun", l(new F(.5, .3, .2).normalize()));
    u(this, "sunColour", l(new F(8, 6, 4)));
    u(this, "skyUp", l(new F(.6, .8, 1.2)));
    u(this, "skyRound", l(new F(.8, .8, .9)));
    u(this, "horizon", l(new F(1, .9, .8)));
    u(this, "airReach", l(160));
    u(this, "haze", l(.035));
    u(this, "hazeForward", l(.72));
    u(this, "hazeLobe", l(.3));
    u(this, "fog", l(0));
    u(this, "fogBase", l(-3));
    u(this, "fogTop", l(1.5));
    u(this, "shafts", l(1));
    u(this, "age", l(0));
    u(this, "presence", l(1));
    u(this, "floor", l(-12));
    u(this, "crown", l(1));
    u(this, "settle", l(0));
    u(this, "lastViewProjection", l(new xt));
    u(this, "fill", l(0));
    u(this, "selfShade", l(1));
    u(this, "warp", l(.7));
    u(this, "frame", l(0));
    u(this, "noise", At());
    u(this, "noiseNode", vt(this.noise));
    u(this, "options");
    u(this, "disposed", !1);
    u(this, "onReady", () => {});
    u(this, "boundsMin", l(new F(-10, -10, -10)));
    u(this, "boundsMax", l(new F(10, 10, 10)));
    this.field = s, this.options = {
      steps: 110,
      reach: 220,
      nearStep: .22,
      hazeCentre: new F,
      hazeRadius: 10,
      grow: .02,
      fill: !1,
      ...t
    }, this.fill.value = this.options.fill ? 1 : 0, Tt(n => {
      if (this.disposed) {
        n.dispose();
        return
      }
      this.noise.dispose(), this.noise = n, this.noiseNode.value = n, this.onReady()
    })
  }
  setBounds(s, t) {
    this.boundsMin.value.copy(s), this.boundsMax.value.copy(t)
  }
  update(s) {
    this.age.value += s, this.frame.value = (this.frame.value + 1) % 4096
  }
  read(s) {
    return this.noiseNode.sample(s).level(a(0))
  }
  cloudAt(s, t) {
    const n = a(0).toVar(),
      o = this.field(s, this.age),
      {
        size: e,
        at: i,
        skin: c,
        thickness: p
      } = o,
      h = o.cover.mul(this.presence);
    return ts(h.greaterThan(.001), () => {
      const g = i.div(e),
        d = this.read(g.mul(.23).add(v(.13, .71, .37))).r.sub(.5).mul(this.warp),
        M = g.add(v(d, d.mul(.5), d.negate())),
        y = this.read(M),
        T = this.read(M.mul(.41).add(.37)).r,
        f = a(1).sub(y.g.mul(.7).add(y.b.mul(.3))),
        A = y.r.mul(.2).add(f.mul(.42)).add(T.mul(.38)),
        w = as(A.sub(.3).div(.4), 0, 1),
        r = c ? E(1, w, c) : w;
      n.assign(as(r.sub(a(1).sub(h)).div(R(h, .001)), 0, 1)), t && ts(n.greaterThan(0).and(t.greaterThan(.02)), () => {
        const x = this.read(g.mul(2.6).sub(v(0, this.age.mul(.02), 0))),
          b = x.g.mul(.6).add(x.b.mul(.4)).mul(.4).mul(t).mul(c ?? 1);
        n.assign(as(n.sub(b).div(a(1).sub(b)), 0, 1))
      })
    }), p ? n.mul(p) : n
  }
  towardsSun(s, t) {
    let n = a(0),
      o = 0;
    for (const e of [.12, .35, .8, 1.7, 3.4]) n = n.add(this.cloudAt(s.add(this.sun.mul(t.mul(e))), null).mul(e - o)), o = e;
    return n.mul(t).mul(this.density).mul(.5).mul(this.selfShade)
  }
  march(s, t, n, o = null) {
    const {
      steps: e,
      reach: i,
      nearStep: c,
      grow: p,
      hazeRadius: h
    } = this.options, g = l(this.options.hazeCentre), d = l(t.position), M = l(t.matrixWorld), y = l(t.projectionMatrixInverse);
    is("near", "float", t), is("far", "float", t);
    const T = f => {
      if (!n || !n.shadow.map) return a(1);
      const w = l(n.shadow.matrix).mul(us(f, 1)),
        r = w.xyz.div(w.w),
        x = v(r.x, r.y.oneMinus(), r.z),
        m = x.x.greaterThan(0).and(x.x.lessThan(1)).and(x.y.greaterThan(0)).and(x.y.lessThan(1)).and(x.z.lessThan(1)),
        b = wt(n.shadow.map.depthTexture, x.xy).compare(x.z).r;
      return J(m, b, a(1))
    };
    return ks(() => {
      const f = Gs(),
        A = s.load(U(Is.xy)).r,
        w = Mt(f, A, y),
        x = M.mul(us(w, 1)).xyz.sub(d),
        m = Ts(x),
        b = A.greaterThanEqual(.99999),
        V = J(b, a(1e9), As(x)),
        N = S => J(S.abs().lessThan(1e-5), a(1e-5), S),
        k = v(1).div(v(N(m.x), N(m.y), N(m.z))),
        D = this.boundsMin.sub(d).mul(k),
        q = this.boundsMax.sub(d).mul(k),
        L = _(D, q),
        O = R(D, q),
        G = R(R(L.x, L.y), R(L.z, 0)),
        K = _(_(O.x, O.y), O.z),
        ls = d.sub(g),
        cs = st(ss(Is.x.add(Is.y.mul(2048))).add(this.frame.mul(.61803399))),
        Z = _(_(V, K), i),
        Vs = R(G, c * 4),
        $ = Math.max(4, e - 8),
        gs = ms(R(Z.div(Vs), 1), 1 / $).sub(1).mul(this.fill),
        Ds = S => R(a(c).mul(S.sub(G).mul(p).add(1)), S.mul(gs)),
        hs = G.add(Ds(G).mul(cs)).toVar(),
        H = a(1).toVar(),
        Ss = v(0).toVar(),
        Es = Z.toVar(),
        fs = j(m, this.sun),
        ps = (S, Q) => {
          const P = typeof S == "number" ? a(S) : S;
          return a(1).sub(P.mul(P)).div(ms(R(a(1).add(P.mul(P)).sub(Q.mul(P).mul(2)), 1e-4), 1.5)).div(4 * Math.PI)
        },
        Ns = S => _(E(ps(.6 * S, fs), ps(-.25 * S, fs), .3), 2.6).mul(4 * Math.PI),
        nt = [{
          reach: 1,
          phase: Ns(1),
          weight: 1
        }, {
          reach: .35,
          phase: Ns(.5),
          weight: .6
        }, {
          reach: .12,
          phase: Ns(.25),
          weight: .36
        }],
        ot = E(ps(.2, fs), ps(this.hazeForward, fs), this.hazeLobe).mul(4 * Math.PI);
      Xs(e, () => {
        ts(hs.greaterThanEqual(Z).or(H.lessThan(.01)), () => {
          zt()
        });
        const S = _(Ds(hs), Z.sub(hs)),
          Q = hs.add(S.mul(.5)),
          P = d.add(m.mul(Q)),
          Ks = As(P.sub(g)),
          Ws = Ks.lessThan(h),
          ut = a(1).sub(I(20, 45, Q)),
          Ps = this.cloudAt(P, ut).mul(I(.5, 4, Q)),
          Bs = J(Ws, T(P), a(1));
        ts(Ps.greaterThan(.002), () => {
          const {
            size: Cs
          } = this.field(P, this.age), bs = this.towardsSun(P, Cs);
          let rs = a(0);
          for (const Ls of nt) rs = rs.add(C(bs.mul(-Ls.reach)).mul(Ls.phase).mul(Ls.weight));
          const _s = C(bs.negate()).mul(Bs),
            ys = this.sunColour.mul(rs).mul(Bs).mul(.65),
            qs = Ps.mul(.6).add(a(1).sub(_s).mul(.4)),
            it = I(this.floor, this.crown, P.y),
            lt = E(this.skyRound.mul(.55), this.skyUp, it).mul(E(1, .45, qs)).mul(1.15),
            ct = E(this.horizon, ys.add(lt), C(Q.div(this.airReach).negate())),
            js = a(1).sub(C(Ps.mul(this.density).mul(S).negate()));
          Ss.addAssign(ct.mul(js).mul(H)), H.mulAssign(a(1).sub(js)), ts(H.lessThan(.8).and(Es.greaterThanEqual(Z)), () => {
            Es.assign(Q)
          })
        }), ts(Ws, () => {
          const Cs = a(1).sub(I(h * .55, h, Ks)),
            bs = I(this.fogBase, this.fogBase.add(.8), P.y).mul(a(1).sub(I(this.fogTop.sub(1.2), this.fogTop, P.y))),
            rs = this.read(P.mul(.09).add(v(this.age.mul(.004), .3, this.age.mul(.002)))).r,
            _s = this.fog.mul(bs).mul(I(.35, .7, rs)),
            ys = this.haze.add(_s).mul(Cs).mul(S),
            qs = this.sunColour.mul(ot).mul(Bs).mul(this.shafts).add(this.skyRound.mul(.5));
          Ss.addAssign(qs.mul(ys).mul(H)), H.mulAssign(C(ys.negate()))
        }), hs.addAssign(S)
      });
      const Os = us(Ss, H);
      if (!o) return Os;
      const at = _(Es, _(V, As(ls))),
        Fs = this.lastViewProjection.mul(us(d.add(m.mul(at)), 1)),
        Js = Fs.xy.div(Fs.w),
        ds = Y(Js.x.mul(.5).add(.5), Js.y.mul(-.5).add(.5)),
        et = ds.x.greaterThan(0).and(ds.x.lessThan(1)).and(ds.y.greaterThan(0)).and(ds.y.lessThan(1));
      return E(Os, o.sample(ds), J(et, this.settle, a(0)))
    })()
  }
  dispose() {
    this.disposed = !0, this.noise.dispose()
  }
}

function Bt(z, s) {
  return ks(() => {
    const t = U(z.size(Rs(0))),
      n = U(Is.xy).mul(2);
    let o = a(1);
    for (const [e, i] of [
        [0, 0],
        [1, 0],
        [0, 1],
        [1, 1]
      ]) {
      const c = U(_(Y(n.add(U(e, i))), Y(t.sub(1))));
      for (let p = 0; p < Math.max(1, s); p++) o = _(o, z.load(c).level(Rs(p)).r)
    }
    return us(o, 0, 0, 1)
  })()
}

function Ct(z, s, t, n, o, e = !1) {
  const i = is("near", "float", t),
    c = is("far", "float", t);
  return ks(() => {
    const p = Gs(),
      h = n,
      g = m => tt(m, i, c).negate(),
      d = o,
      M = U(h).sub(1),
      y = p.mul(h).sub(.5),
      T = y.floor(),
      f = y.sub(T),
      A = us(0).toVar(),
      w = a(0).toVar(),
      r = a(0).toVar(),
      x = (m, b, V) => {
        const N = T.add(Y(m, b)),
          k = N.add(.5).div(h),
          D = g(s.load(U(as(N, Y(0), Y(M)))).r),
          q = a(1).div(a(.02).add(d.sub(D).abs().div(R(d, .1)))),
          L = V.mul(q).add(1e-5);
        A.addAssign(z.sample(k).mul(L)), w.addAssign(L), r.assign(R(r, q))
      };
    for (const [m, b] of [
        [0, 0],
        [1, 0],
        [0, 1],
        [1, 1]
      ]) x(m, b, (m ? f.x : f.x.oneMinus()).mul(b ? f.y : f.y.oneMinus()));
    return e && ts(r.lessThan(8), () => {
      for (let m = -1; m <= 2; m++)
        for (let b = -1; b <= 2; b++) {
          if (b >= 0 && b <= 1 && m >= 0 && m <= 1) continue;
          const V = Y(b, m).sub(f);
          x(b, m, a(.6).div(a(1).add(V.dot(V))))
        }
    }), A.div(w)
  })()
}

function _t(z, s, t) {
  const n = is("near", "float", t),
    o = is("far", "float", t),
    e = r => tt(r, n, o).negate(),
    i = Math.max(1, s),
    c = z.size(Rs(0)),
    p = U(Gs().mul(Y(c))),
    h = [];
  for (let r = 0; r < i; r++) h.push(z.load(p).level(Rs(r)).r.toVar());
  let g = h[0],
    d = h[0];
  for (const r of h.slice(1)) g = _(g, r), d = R(d, r);
  const M = e(g).toVar(),
    y = e(d).toVar(),
    T = M.add(y).mul(.5),
    f = y.greaterThan(M.mul(1.06));
  let A = a(0),
    w = a(0);
  for (const r of h) {
    const x = r.greaterThanEqual(.99999);
    A = A.add(J(f.and(e(r).greaterThan(T)).or(x), a(1), a(0))), w = w.add(J(x, a(1), a(0)))
  }
  return {
    near: M,
    far: y,
    farShare: A.div(i).toVar(),
    skyShare: w.div(i).toVar()
  }
}
export {
  Nt as A, Pt as C, os as M, Zs as O, ns as R, Ys as a, It as b, Rt as c, _t as d, Bt as n, Ct as u
};