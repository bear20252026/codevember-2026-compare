var B = Object.defineProperty;
var C = (l, t, s) => t in l ? B(l, t, {
  enumerable: !0,
  configurable: !0,
  writable: !0,
  value: s
}) : l[t] = s;
var o = (l, t, s) => C(l, typeof t != "symbol" ? t + "" : t, s);
import {
  u as r,
  o as I,
  i as u,
  K,
  F as b,
  U as N,
  ab as w,
  bV as U,
  aH as Z,
  a0 as $,
  x as j,
  y as D,
  as as S,
  av as J,
  ak as d,
  m as f,
  q as T,
  z as k,
  B as Q,
  a4 as R,
  a3 as W
} from "./codevember-DZnWM2p0.js";
const X = 2.39996323;
class tt {
  constructor(t = 40) {
    o(this, "focus", r(1.5));
    o(this, "aperture", r(.03));
    o(this, "cap", r(.02));
    o(this, "beyond", r(1e6));
    o(this, "tanHalf", r(.13));
    o(this, "aspect", r(1.6));
    o(this, "near", r(.01));
    o(this, "far", r(100));
    o(this, "pixel", r(.001));
    this.samples = t
  }
  blurAt(t) {
    return this.aperture.div(this.tanHalf.mul(4)).mul(I(u(1).div(this.focus).sub(u(1).div(t))))
  }
  follow(t, s) {
    this.tanHalf.value = Math.tan(t.fov * Math.PI / 360), this.aspect.value = t.aspect, this.near.value = t.near, this.far.value = t.far, this.pixel.value = 1 / Math.max(1, s)
  }
  picture(t) {
    return this.through(t.getTextureNode("output"), t.getTextureNode("depth"))
  }
  through(t, s) {
    return this.by(t, e => K(s.sample(e).r, this.near, this.far).negate())
  }
  throughDistances(t) {
    return this.of(s => t.sample(s))
  }
  by(t, s) {
    return this.of(e => b(t.sample(e).rgb, s(e)))
  }
  of(t) {
    const s = a => T(this.blurAt(a), this.cap).mul(k(a, this.beyond)),
      e = this.samples,
      E = N(() => {
        const a = w(),
          m = t(a).toVar(),
          h = m.a,
          n = s(h),
          i = m.rgb.toVar(),
          p = u(1).toVar(),
          g = u(0).toVar(),
          F = U(Z.xy).mul(6.2832),
          x = this.cap.mul(.9 / Math.sqrt(e));
        $(e, ({
          i: O
        }) => {
          const V = u(O).add(.5),
            v = Q(V.div(e)).mul(this.cap),
            y = V.mul(X).add(F),
            P = S(a.add(d(R(y).div(this.aspect), W(y)).mul(v)), .001, .999),
            A = t(P).toVar(),
            M = A.a,
            L = k(h, M),
            q = s(M),
            z = f(q, T(q, n.mul(2)), L),
            H = D(v.sub(x), v.add(x), z);
          i.addAssign(f(i.div(p), A.rgb, H)), p.addAssign(1), g.addAssign(H.mul(u(1).sub(L)))
        });
        const G = j(D(this.pixel.mul(.75), this.pixel.mul(3), n), S(g.div(e).mul(5), 0, 1));
        return b(i.div(p), G)
      }),
      c = J(E(), null, null, {
        resolutionScale: .5
      });
    return N(() => {
      const a = w(),
        m = t(a),
        h = c.sample(a),
        n = this.cap.mul(.75 / Math.sqrt(e)).mul(h.a).mul(d(u(1).div(this.aspect), 1)),
        i = h.mul(2).add(c.sample(a.add(n.mul(d(1, .4))))).add(c.sample(a.add(n.mul(d(-.4, 1))))).add(c.sample(a.add(n.mul(d(-1, -.4))))).add(c.sample(a.add(n.mul(d(.4, -1))))).div(6);
      return b(f(m.rgb, i.rgb, i.a), 1)
    })()
  }
}
export {
  tt as L
};