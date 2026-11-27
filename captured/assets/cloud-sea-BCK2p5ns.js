var ns = Object.defineProperty;
var us = (x, s, a) => s in x ? ns(x, s, {
  enumerable: !0,
  configurable: !0,
  writable: !0,
  value: a
}) : x[s] = a;
var n = (x, s, a) => us(x, typeof s != "symbol" ? s + "" : s, a);
import {
  u as r,
  a6 as y,
  t as ds,
  $ as ls,
  Q,
  H as $,
  A as V,
  c as j,
  d as G,
  W as J,
  m as w,
  p as C,
  as as g,
  y as l,
  n as X,
  x as p,
  g as R,
  i as t,
  e as W,
  a7 as O,
  a3 as rs,
  v as c,
  I as M,
  U as cs,
  q as _,
  K as hs,
  dq as ms,
  L as ps,
  M as bs,
  N as vs,
  P as fs,
  aH as ys,
  ak as ws,
  a0 as gs,
  F as ks,
  at as Ts
} from "./codevember-DZnWM2p0.js";
import {
  f as zs,
  l as As
} from "./cloud-noise-7u1VXvl-.js";
const Cs = 9,
  xs = 23.5,
  Ls = 150,
  Es = 330,
  Is = 34,
  Ns = 2.3,
  Ss = 2.2,
  Y = .28,
  Fs = .7;
class Ws {
  constructor(s = {}) {
    n(this, "sky");
    n(this, "clouds");
    n(this, "base");
    n(this, "top");
    n(this, "cover", r(.5));
    n(this, "density", r(1.5));
    n(this, "sun", r(new y(.9, .2, .3).normalize()));
    n(this, "sunColour", r(new y(1.6, 1.3, 1.1)));
    n(this, "zenith", r(new y(.16, .34, .7)));
    n(this, "horizon", r(new y(.62, .75, .9)));
    n(this, "under", r(new y(.2, .3, .45)));
    n(this, "skyLight", r(new y(.5, .58, .72)));
    n(this, "bounce", r(new y(.3, .32, .4)));
    n(this, "glare", r(1));
    n(this, "stars", r(0));
    n(this, "drift", r(new y));
    n(this, "age", r(0));
    n(this, "frame", r(0));
    n(this, "noise", zs());
    n(this, "noiseNode", ds(this.noise));
    n(this, "options");
    n(this, "disposed", !1);
    n(this, "onReady", () => {});
    this.options = {
      base: 0,
      top: 15,
      steps: 64,
      reach: 170,
      sunSteps: 4,
      detail: !0,
      deck: .84,
      scale: 1,
      ...s
    }, this.base = this.options.base, this.top = this.options.top, As(u => {
      if (this.disposed) {
        u.dispose();
        return
      }
      this.noise.dispose(), this.noise = u, this.noiseNode.value = u, this.onReady()
    });
    const a = new ls(1, 3),
      e = new Q({
        side: $,
        depthTest: !1,
        depthWrite: !1
      });
    e.colorNode = this.skyAt(V(j.sub(G)), !0), this.sky = new J(a, e), this.sky.renderOrder = -10, this.sky.frustumCulled = !1;
    const o = new Q({
        side: $,
        transparent: !0,
        depthTest: !1,
        depthWrite: !1
      }),
      i = this.march();
    o.colorNode = i.xyz, o.opacityNode = i.w, this.clouds = new J(a, o), this.clouds.renderOrder = 10, this.clouds.frustumCulled = !1
  }
  setLight(s) {
    this.sun.value.copy(s.sun).normalize(), this.sunColour.value.setFromColor(s.sunColour), this.zenith.value.setFromColor(s.zenith), this.horizon.value.setFromColor(s.horizon), this.under.value.setFromColor(s.under), this.skyLight.value.setFromColor(s.skyLight), this.bounce.value.setFromColor(s.bounce)
  }
  update(s, a, e) {
    this.age.value += s, this.frame.value = (this.frame.value + 1) % 1024, this.drift.value.x += s * .35, this.drift.value.z += s * .12;
    for (const o of [this.sky, this.clouds]) o.position.copy(a), o.scale.setScalar(e * .5)
  }
  skyAt(s, a) {
    const e = s.y,
      o = w(this.horizon, this.zenith, C(g(e, 0, 1), .55)),
      i = w(this.horizon, this.under, l(0, -.35, e)),
      u = X(e.greaterThan(0), o, i),
      h = p(R(s, this.sun), 0),
      k = t(1).sub(l(0, .5, this.sun.y)),
      b = W(e.mul(e).mul(-14).mul(k)),
      T = C(h, 6).mul(.3).mul(b).add(C(h, 64).mul(.26)).mul(this.glare),
      S = u.add(this.sunColour.mul(T));
    if (!a) return S;
    const m = s.mul(170),
      v = m.floor(),
      L = O(rs(R(v, c(12.9898, 78.233, 37.719))).mul(43758.5453)),
      I = t(1).sub(l(.08, .3, m.sub(v).sub(.5).length())).mul(l(.93, 1, L)).mul(l(0, .25, e)).mul(this.stars).mul(1.6);
    return S.add(this.sunColour.mul(C(h, 3e3).mul(30)).mul(this.glare)).add(c(.85, .9, 1).mul(I))
  }
  read(s) {
    return this.noiseNode.sample(s).level(t(0))
  }
  cloudAt(s, a) {
    const e = t(0).toVar(),
      o = s.y.sub(this.base).div(this.top - this.base);
    return M(o.greaterThan(0).and(o.lessThan(1)), () => {
      const i = s.div(this.options.scale).add(this.drift),
        u = this.age,
        {
          wide: h,
          far: k,
          field: b,
          edge: T
        } = this.weather(i),
        m = l(T, T.add(.1), b).mul(.86),
        v = t(this.options.deck),
        L = this.read(c(i.x, u.mul(.15).add(11), i.z).div(Is)).g.sub(.5).mul(2),
        E = g(l(T, T.add(.2), b).mul(.82).add(.24).add(L.mul(.22)), .12, 1),
        I = l(0, .07, o).mul(t(1).sub(l(E.mul(.5), E, o))),
        f = k.mul(.1).add(.13),
        z = l(0, .035, o).mul(t(1).sub(l(f.mul(.45), f, o)));
      M(I.greaterThan(t(1).sub(m)).or(z.greaterThan(t(1).sub(v))), () => {
        const F = i.add(c(h, k.sub(.5), h.negate()).mul(Ss)),
          H = c(u.mul(.004), u.mul(.0025), 0),
          q = this.read(F.div(Cs).add(H)).r.mul(.55).add(this.read(F.div(xs).add(H.zxy).add(.37)).r.mul(.45)),
          D = g(q.sub(Y).div(Fs - Y), 0, 1),
          B = (A, d) => g(D.mul(A).sub(t(1).sub(d)).div(p(d, .001)), 0, 1);
        e.assign(p(B(I, m), B(z, v))), a && M(e.greaterThan(0).and(a.greaterThan(.02)), () => {
          const A = this.read(i.div(Ns).sub(H.mul(9))),
            d = A.g.mul(.6).add(A.b.mul(.4)),
            N = w(d, t(1).sub(d), g(o.mul(3), 0, 1)).mul(.4).mul(a);
          e.assign(g(e.sub(N).div(t(1).sub(N)), 0, 1))
        })
      })
    }), e
  }
  weather(s) {
    const a = this.age,
      e = this.read(c(s.x, a.mul(.5), s.z).div(Es)).r.sub(.5).mul(2.2),
      o = this.read(c(s.z, a.mul(.3).add(37), s.x).div(Ls)).r,
      i = e.mul(.5).add(.5).mul(.66).add(o.mul(.34)),
      u = t(.6).sub(this.cover.mul(.2));
    return {
      wide: e,
      far: o,
      field: i,
      edge: u
    }
  }
  shadowAt(s) {
    const a = this.base + (this.top - this.base) * .35,
      e = t(a).sub(s.y).div(p(this.sun.y, .12)),
      o = s.add(this.sun.mul(e)),
      {
        field: i,
        edge: u
      } = this.weather(o.div(this.options.scale).add(this.drift));
    return t(1).sub(l(u.sub(.02), u.add(.16), i).mul(.62))
  }
  hazeAt(s) {
    return this.skyAt(V(c(s.x, .03, s.z)), !1)
  }
  towardsSun(s) {
    const a = [.45, 1.4, 3.6, 8.5].slice(0, this.options.sunSteps).map(u => u * this.options.scale);
    let e = t(0),
      o = 0;
    for (const u of a) e = e.add(this.cloudAt(s.add(this.sun.mul(u)), null).mul(u - o)), o = u;
    const i = e.mul(this.density).mul(.55 / this.options.scale);
    return W(i.negate()).add(W(i.mul(-.22)).mul(.4)).div(1.4)
  }
  march() {
    const {
      steps: s,
      reach: a,
      detail: e
    } = this.options;
    return cs(() => {
      const o = G,
        i = V(j.sub(G)),
        u = X(i.y.abs().lessThan(1e-4), t(1e-4), i.y),
        h = t(this.base).sub(o.y).div(u),
        k = t(this.top).sub(o.y).div(u),
        b = p(_(h, k), 0),
        S = hs(ms(ps).x, bs, vs).div(V(fs).z),
        m = _(_(p(h, k), t(a)), S),
        v = Math.pow(a / .9, 1 / s) - 1,
        L = this.options.grow === void 0 ? t(v) : g(C(m.div(p(b, .9)), 1 / s).sub(1), this.options.grow, v),
        E = .28,
        I = O(t(52.9829189).mul(O(R(ys.xy, ws(.06711056, .00583715))))).add(this.frame.mul(.61803399)).fract(),
        f = b.add(b.mul(L).add(E).mul(I)).toVar(),
        z = t(1).toVar(),
        F = c(0).toVar(),
        H = R(i, this.sun),
        q = d => t(1 - d * d).div(C(p(t(1 + d * d).sub(H.mul(2 * d)), 1e-4), 1.5)),
        D = _(w(q(.62), q(-.25), .3), 2.6),
        B = this.skyAt(V(c(i.x, .03, i.z)), !1);
      gs(s, () => {
        M(f.greaterThanEqual(m).or(z.lessThan(.015)), () => {
          Ts()
        });
        const d = _(f.mul(L).add(E), m.sub(f)),
          P = f.add(d.mul(.5)),
          N = o.add(i.mul(P)),
          ss = e ? t(1).sub(l(6, 45, P)) : null,
          Z = this.cloudAt(N, ss).mul(l(-1.5, 5, P).mul(.75).add(.25));
        M(Z.greaterThan(.003), () => {
          const ts = this.towardsSun(N),
            U = g(N.y.sub(this.base).div(this.top - this.base), 0, 1),
            es = C(ts, 1.25),
            os = this.sunColour.mul(w(D.min(1).mul(.06), D, es)).mul(.62),
            as = w(this.bounce, this.skyLight, l(.05, .6, U)).mul(w(.5, .95, U)),
            is = w(B, os.add(as), W(P.div(-a * .55))),
            K = t(1).sub(W(Z.mul(this.density).mul(d).mul(-1 / this.options.scale)));
          F.addAssign(is.mul(K).mul(z)), z.mulAssign(t(1).sub(K))
        }), f.addAssign(d)
      });
      const A = t(1).sub(z);
      return ks(F.div(p(A, 1e-4)), A)
    })()
  }
  dispose() {
    this.disposed = !0, this.sky.geometry.dispose(), this.sky.material.dispose(), this.clouds.material.dispose(), this.noise.dispose()
  }
}
export {
  Ws as C
};