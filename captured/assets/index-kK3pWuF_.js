const __vite__mapDeps = (i, m = __vite__mapDeps, d = (m.f || (m.f = ["assets/panel-BN19C9a2.js", "assets/panel-CekO1Wok.js", "assets/values-BVj0PxuC.js", "assets/panel-BSmx9Qao.css", "assets/codevember-DZnWM2p0.js", "assets/codevember-BYR8F-_s.css", "assets/device-BjAlnH9D.js", "assets/lens-BuN8v8Zo.js", "assets/three.module-DuJ7aB0h.js"]))) => i.map(i => d[i]);
var Ms = Object.defineProperty;
var Ss = (l, t, s) => t in l ? Ms(l, t, {
  enumerable: !0,
  configurable: !0,
  writable: !0,
  value: s
}) : l[t] = s;
var o = (l, t, s) => Ss(l, typeof t != "symbol" ? t + "" : t, s);
import {
  u,
  a6 as y,
  a_ as St,
  U as pt,
  o as ct,
  l as ss,
  m as E,
  F as G,
  v as V,
  i as L,
  a5 as bs,
  as as Q,
  ak as J,
  g as H,
  x as U,
  n as es,
  q as mt,
  aM as dt,
  aq as ft,
  C as W,
  ar as zs,
  y as Z,
  p as at,
  ab as is,
  A as xt,
  a7 as ks,
  bV as Ls,
  aH as Fs,
  a0 as As,
  I as et,
  a$ as Es,
  B as Dt,
  e as It,
  at as Wt,
  aU as x,
  aF as Vs,
  z as it,
  av as os,
  aw as bt,
  bR as Rs,
  aB as Os,
  L as Ts,
  h as Ns,
  a as Ps,
  f as _s,
  b as Ds,
  w as Is,
  r as D,
  aV as Ws,
  j as K,
  aW as Hs,
  aX as Us,
  bZ as Ht,
  b_ as js,
  b$ as qs,
  aY as Cs
} from "./codevember-DZnWM2p0.js";
import {
  i as Gs
} from "./device-BjAlnH9D.js";
import {
  L as Bs
} from "./lens-BuN8v8Zo.js";
import "./three.module-DuJ7aB0h.js";
const zt = {
  cell: [1, 1, 1],
  swell: 1.2,
  fold: 1,
  twist: 0,
  tube: 0,
  thickness: 0,
  shift: [0, 0, 0],
  inside: 0,
  level: 0
};

function Ks(l, t, s) {
  const e = (n, a) => n + (a - n) * s,
    i = (n, a) => [e(n[0], a[0]), e(n[1], a[1]), e(n[2], a[2])];
  return {
    cell: i(l.cell, t.cell),
    swell: e(l.swell, t.swell),
    fold: e(l.fold, t.fold),
    twist: e(l.twist, t.twist),
    tube: e(l.tube, t.tube),
    thickness: e(l.thickness, t.thickness),
    shift: i(l.shift, t.shift),
    inside: e(l.inside, t.inside),
    level: e(l.level, t.level)
  }
}

function $s(l) {
  const t = {
    cell: [0, 0, 0],
    swell: 0,
    fold: 0,
    twist: 0,
    tube: 0,
    thickness: 0,
    shift: [0, 0, 0],
    inside: 0,
    level: 0
  };
  for (const [s, e] of l) {
    for (let i = 0; i < 3; i++) t.cell[i] += s.cell[i] * e, t.shift[i] += s.shift[i] * e;
    t.swell += s.swell * e, t.fold += s.fold * e, t.twist += s.twist * e, t.tube += s.tube * e, t.thickness += s.thickness * e, t.inside += s.inside * e, t.level += s.level * e
  }
  return t
}
class ns {
  constructor(t = zt, s = 8) {
    o(this, "cell", u(new y(1, 1, 1)));
    o(this, "shape", u(new St(1.2, 1, 0, 0)));
    o(this, "more", u(new St(1, 0, 0, 0)));
    o(this, "shift", u(new y));
    o(this, "form", {
      ...zt
    });
    o(this, "rounds");
    this.rounds = s, this.set(t)
  }
  set(t) {
    this.form = t, this.cell.value.set(...t.cell), this.shape.value.set(t.swell, t.fold, t.tube, t.thickness), this.more.value.set(Math.cos(t.twist), Math.sin(t.twist), t.inside, t.level), this.shift.value.set(...t.shift)
  }
  distance(t, s, e, i, n = 1 / 0) {
    const a = this.form,
      [h, r, d] = a.cell,
      c = h * a.fold,
      v = r * a.fold,
      g = d * a.fold,
      p = Math.cos(a.twist),
      f = Math.sin(a.twist),
      [m, w, z] = a.shift;
    let M = 1,
      P = 1e9,
      S = 1e9,
      R = 1e9,
      b = 1e9;
    for (let F = 0; F < this.rounds; F++) {
      t -= 2 * h * Math.floor(t / (2 * h) + .5), s -= 2 * r * Math.floor(s / (2 * r) + .5), e -= 2 * d * Math.floor(e / (2 * d) + .5), t = 2 * Math.min(Math.max(t, -c), c) - t, s = 2 * Math.min(Math.max(s, -v), v) - s, e = 2 * Math.min(Math.max(e, -g), g) - e;
      const _ = p * t - f * e;
      e = f * t + p * e, t = _;
      const N = t * t + s * s + e * e,
        j = Math.max(a.swell / Math.max(N, 1e-8), a.inside);
      t *= j, s *= j, e *= j, M *= j, t += m, s += w, e += z, i && (F > 0 && M / j <= n && (P = Math.min(P, Math.abs(N - a.swell) / a.swell)), S = Math.min(S, Math.abs(t)), R = Math.min(R, Math.abs(e)), b = Math.min(b, N))
    }
    i && (i[0] = P, i[1] = S, i[2] = R, i[3] = b);
    const A = Math.abs(s - a.level) - a.thickness,
      B = Math.sqrt(t * t + e * e) - a.thickness;
    return .25 * (A + (B - A) * a.tube) / M
  }
  distanceNode(t) {
    return Ct(this.rounds).distance(t, this.cell, this.shift, this.shape, this.more)
  }
  trapNode(t, s) {
    return Ct(this.rounds).trap(t, this.cell, this.shift, this.shape, this.more, s)
  }
}
const Ut = [{
  name: "p",
  type: "vec3"
}, {
  name: "cell",
  type: "vec3"
}, {
  name: "shift",
  type: "vec3"
}, {
  name: "shape",
  type: "vec4"
}, {
  name: "more",
  type: "vec4"
}];

function jt(l, [t, s, e, i, n], a) {
  const h = V(t).toVar(),
    r = L(1).toVar(),
    d = s.mul(2),
    c = s.mul(i.y),
    v = n.x,
    g = n.y;
  for (let p = 0; p < l; p++) {
    h.subAssign(d.mul(bs(h.div(d).add(.5)))), h.assign(Q(h, c.negate(), c).mul(2).sub(h)), h.xz.assign(J(v.mul(h.x).sub(g.mul(h.z)), g.mul(h.x).add(v.mul(h.z))));
    const f = H(h, h),
      m = U(i.x.div(U(f, 1e-8)), n.z);
    if (h.mulAssign(m), r.mulAssign(m), h.addAssign(e), a) {
      const w = r.div(m).lessThanEqual(a.finest),
        z = p > 0 ? es(w, ct(f.sub(i.x)).div(i.x), 1e9) : 1e9;
      a.into.assign(mt(a.into, G(z, ct(h.x), ct(h.z), f)))
    }
  }
  return {
    p: h,
    scale: r
  }
}
const qt = new Map;

function Ct(l) {
  let t = qt.get(l);
  if (!t) {
    const s = pt(i => {
        const n = [...i],
          {
            p: a,
            scale: h
          } = jt(l, n, null),
          r = n[3],
          d = ct(a.y.sub(n[4].w)).sub(r.w),
          c = ss(a.xz).sub(r.w);
        return E(d, c, r.z).mul(.25).div(h)
      }).setLayout({
        name: `fractalDistance${l}`,
        type: "float",
        inputs: Ut
      }),
      e = pt(i => {
        const n = [...i],
          a = G(1e9).toVar();
        return jt(l, n.slice(0, 5), {
          into: a,
          finest: n[5]
        }), a
      }).setLayout({
        name: `fractalTrap${l}`,
        type: "vec4",
        inputs: [...Ut, {
          name: "finest",
          type: "float"
        }]
      });
    t = {
      distance: (...i) => s(...i),
      trap: (...i) => e(...i)
    }, qt.set(l, t)
  }
  return t
}
const q = l => new W(l),
  Mt = 4;
class Ys {
  constructor(t, s = 160) {
    o(this, "eye", u(new y));
    o(this, "toWorld", u(new dt));
    o(this, "tanHalf", u(.4));
    o(this, "aspect", u(1.5));
    o(this, "pixel", u(.001));
    o(this, "jitter", u(new ft));
    o(this, "size", u(new ft(1, 1)));
    o(this, "seed", u(0));
    o(this, "detail", u(1));
    o(this, "stride", u(.9));
    o(this, "far", u(12));
    o(this, "reach", u(.05));
    o(this, "body", u(new W));
    o(this, "mottle", u(new W));
    o(this, "rim", u(new W));
    o(this, "glow", u(new W));
    o(this, "glowStrength", u(1));
    o(this, "lantern", u(new W));
    o(this, "lanternStrength", u(1));
    o(this, "lanternsAt", Array.from({
      length: Mt
    }, () => new St(0, 0, 0, 0)));
    o(this, "lanterns", zs(this.lanternsAt, "vec4"));
    o(this, "lanternReach", u(.08));
    o(this, "lanternSize", u(.012));
    o(this, "hazeLit", u(new W));
    o(this, "hazeDeep", u(new W));
    o(this, "haze", u(.3));
    o(this, "depth", u(3));
    o(this, "debug", u(0));
    o(this, "light", u(new W));
    o(this, "lightStrength", u(1));
    o(this, "lightFrom", u(new y(0, 1, 0)));
    o(this, "lightGlow", u(1));
    o(this, "skyFill", u(new W));
    o(this, "groundFill", u(new W));
    o(this, "shine", u(.5));
    o(this, "rimWidth", u(.06));
    o(this, "metal", u(.5));
    o(this, "occlusion", u(.8));
    this.field = t, this.steps = s
  }
  setLook(t) {
    this.body.value.copy(q(t.body)), this.mottle.value.copy(q(t.mottle)), this.rim.value.copy(q(t.rim)), this.glow.value.copy(q(t.glow)), this.glowStrength.value = t.glowStrength, this.lantern.value.copy(q(t.lantern)), this.lanternStrength.value = t.lanternStrength, this.hazeLit.value.copy(q(t.hazeLit)), this.hazeDeep.value.copy(q(t.hazeDeep)), this.haze.value = t.haze, this.depth.value = t.hazeDepth, this.light.value.copy(q(t.light)), this.lightStrength.value = t.lightStrength, this.lightFrom.value.set(...t.lightFrom).normalize(), this.lightGlow.value = t.lightGlow, this.skyFill.value.copy(q(t.skyFill)), this.groundFill.value.copy(q(t.groundFill)), this.shine.value = t.shine, this.occlusion.value = t.occlusion, this.metal.value = t.metal, this.rimWidth.value = t.rimWidth
  }
  follow(t, s, e) {
    t.updateMatrixWorld(), this.eye.value.setFromMatrixPosition(t.matrixWorld), this.toWorld.value.copy(t.matrixWorld), this.tanHalf.value = Math.tan(t.fov * Math.PI / 360), this.aspect.value = t.aspect, this.size.value.set(s, e), this.pixel.value = 2 * this.tanHalf.value / Math.max(1, e)
  }
  hazeAlong(t, s) {
    const e = U(H(t, this.lightFrom), 0),
      i = t.y.mul(-.5).add(.5),
      n = Q(Z(0, this.depth, s).mul(.75).add(i.mul(.45)), 0, 1);
    return E(this.hazeLit, this.hazeDeep, n).add(this.light.mul(at(e, 6).mul(.25).mul(this.lightGlow))).add(this.light.mul(at(e, 40).mul(.5).mul(this.lightGlow)))
  }
  march() {
    const t = e => this.field.distanceNode(e),
      s = this.steps;
    return pt(() => {
      const e = is().add(this.jitter.div(this.size)),
        i = J(e.x.mul(2).sub(1), L(1).sub(e.y.mul(2))),
        n = V(i.x.mul(this.tanHalf).mul(this.aspect), i.y.mul(this.tanHalf), -1),
        a = xt(this.toWorld.mul(G(n, 0)).xyz),
        h = this.eye,
        r = L(1).div(n.length()),
        d = ks(Ls(Fs.xy).add(this.seed)),
        c = L(0).toVar(),
        v = t(h).mul(d.mul(.5)).toVar();
      c.assign(v);
      const g = L(0).toVar(),
        p = L(0).toVar();
      As(s, () => {
        v.assign(t(h.add(a.mul(c)))), et(v.lessThan(c.mul(this.pixel).mul(this.detail)), () => {
          g.assign(1), Wt()
        }), c.addAssign(v.mul(this.stride)), p.addAssign(1), et(c.greaterThan(this.far), () => {
          Wt()
        })
      });
      const f = V(this.hazeAlong(a, this.far)).toVar();
      et(g.greaterThan(.5), () => {
        const S = h.add(a.mul(c)),
          R = U(c.mul(this.pixel), 1e-6),
          b = J(1, -1).mul(.5773).mul(R),
          A = xt(b.xyy.mul(t(S.add(b.xyy))).add(b.yyx.mul(t(S.add(b.yyx)))).add(b.yxy.mul(t(S.add(b.yxy)))).add(b.xxx.mul(t(S.add(b.xxx))))),
          B = mt(this.reach, c.mul(.3)),
          F = L(0).toVar();
        for (let O = 1; O <= 5; O++) {
          const st = B.mul(O / 5);
          F.addAssign(st.sub(t(S.add(A.mul(st)))).mul(Math.pow(.7, O)))
        }
        const _ = Q(L(1).sub(F.div(B).mul(2.2)), 0, 1),
          N = E(L(1), _.mul(_), this.occlusion),
          j = this.field.trapNode(S, L(1).div(c.mul(this.pixel).mul(6))),
          Vt = Z(.02, .5, mt(j.y, j.z)),
          lt = Z(this.rimWidth, this.rimWidth.mul(.3), j.x),
          wt = E(E(this.body, this.mottle, Vt), this.rim, lt.mul(.8)),
          yt = this.lightFrom,
          Rt = U(H(A, yt), 0),
          rs = E(this.groundFill, this.skyFill, A.y.mul(.5).add(.5)),
          cs = U(H(A, yt.negate()), 0).mul(.15),
          ds = xt(yt.sub(a)),
          us = Q(L(1).add(H(a, A)), 0, 1),
          ps = at(us, 4),
          ms = at(U(H(A, ds), 0), 48).mul(Rt).mul(this.shine).mul(E(.25, 1, lt)),
          fs = ps.mul(this.shine).mul(.6),
          Ot = E(V(1), wt.mul(1.6), this.metal),
          gs = wt.mul(this.light.mul(Rt.mul(this.lightStrength)).mul(E(.35, 1, N)).add(rs.mul(N)).add(this.light.mul(cs).mul(N))).add(Ot.mul(this.light).mul(ms.mul(this.lightStrength)).mul(N)).add(Ot.mul(this.hazeAlong(Es(a, A), c)).mul(fs).mul(N)),
          Tt = lt.mul(Z(.2, .9, L(1).sub(_))),
          ws = this.glow.mul(Tt.mul(this.glowStrength)).mul(E(.4, 1, L(1).sub(_))),
          Nt = V(0).toVar(),
          Pt = this.lanternReach.mul(this.lanternReach);
        for (let O = 0; O < Mt; O++) {
          const st = this.lanterns.element(O),
            vt = st.xyz.sub(S),
            _t = H(vt, vt),
            xs = U(H(A, vt.div(Dt(_t).add(1e-6))), 0);
          Nt.addAssign(xs.mul(st.w).mul(Pt.div(_t.add(Pt.mul(.02)))))
        }
        const ys = wt.mul(this.lantern).mul(Nt.mul(this.lanternStrength).mul(E(.5, 1, N)));
        f.assign(gs.add(ws).add(ys));
        const vs = L(1).sub(It(c.mul(this.haze).negate()));
        f.assign(E(f, this.hazeAlong(a, c), vs)), et(this.debug.greaterThan(.5), () => {
          const O = V(0).toVar();
          et(this.debug.lessThan(1.5), () => {
            O.assign(A.mul(.5).add(.5))
          }).ElseIf(this.debug.lessThan(2.5), () => {
            O.assign(V(N))
          }).ElseIf(this.debug.lessThan(3.5), () => {
            O.assign(V(Dt(j.w)))
          }).ElseIf(this.debug.lessThan(4.5), () => {
            O.assign(V(lt, Vt, Tt))
          }).Else(() => {
            O.assign(V(p.div(s)))
          }), f.assign(O)
        })
      });
      const m = Z(s * .25, s, p).mul(L(1).sub(g));
      f.addAssign(this.hazeLit.mul(m.mul(.15)));
      const w = E(this.far, c, g),
        z = this.lanternSize.mul(this.lanternSize),
        M = L(0).toVar();
      for (let S = 0; S < Mt; S++) {
        const R = this.lanterns.element(S),
          b = Q(H(R.xyz.sub(h), a), 0, w),
          A = R.xyz.sub(h.add(a.mul(b))),
          B = H(A, A),
          F = z.div(B.add(z));
        M.addAssign(R.w.mul(F.mul(.6).add(F.mul(F).mul(2))).mul(It(b.mul(this.haze).negate())))
      }
      f.addAssign(this.lantern.mul(M.mul(this.lanternStrength)));
      const P = E(this.far.mul(4), c, g).mul(r);
      return G(f, P)
    })()
  }
}
const Xs = [
    [0, 1],
    [12, 8],
    [26, 10],
    [44, 12],
    [66, 10],
    [90, 8]
  ],
  Zs = .18,
  Qs = 2.2,
  Js = 1.1,
  Gt = .75,
  te = 1.7,
  Bt = .3,
  se = 30,
  ee = 2.5,
  ie = .25,
  k = new y,
  T = new y,
  I = new y,
  Kt = new y,
  ot = new y,
  C = new y,
  $ = new y,
  ht = new y;
class oe {
  constructor(t, s, e = 1) {
    o(this, "position", new y);
    o(this, "velocity", new y);
    o(this, "forward", new y(0, 0, -1));
    o(this, "up", new y(0, 1, 0));
    o(this, "bank", 0);
    o(this, "speed", 0);
    o(this, "throttle", 1);
    o(this, "look", {
      yaw: 0,
      pitch: 0
    });
    o(this, "held", !1);
    o(this, "clear", 1);
    o(this, "here", 1);
    o(this, "options");
    o(this, "distance");
    o(this, "worldUp");
    o(this, "wish", new y(0, 0, -1));
    o(this, "aim", new y(0, 0, -1));
    o(this, "room", 1);
    o(this, "spin", new y);
    o(this, "lastHere", 1);
    o(this, "closing", 0);
    o(this, "closeFor", 0);
    o(this, "time", 0);
    o(this, "seed");
    o(this, "slope", 1);
    o(this, "rescues", 0);
    o(this, "pressure", 0);
    o(this, "onWrap", null);
    o(this, "wrapped", new y);
    this.distance = t, this.options = s, this.worldUp = new y(...s.up ?? [0, 1, 0]).normalize(), this.seed = e, this.time = e * 37.1
  }
  start(t, s, e = 600) {
    let i = -1,
      n = this.seed * 9301 + 49297;
    const a = () => (n = n * 16807 % 2147483647, n / 2147483647);
    for (let h = 0; h < e; h++) {
      k.set(a() - .5, a() - .5, a() - .5).multiplyScalar(2 * s).add(t);
      const r = this.distance(k.x, k.y, k.z);
      r > i && (i = r, this.position.copy(k))
    }
    return this.forward.copy(this.clearestWay(this.forward, 0, 0, this.ahead())), this.aim.copy(this.forward), this.up.copy(this.worldUp), this.levelUp(1), this.velocity.set(0, 0, 0), this.speed = 0, this.room = i, this.lastHere = i, this.closing = 0, this.closeFor = 0, i
  }
  free(t, s, e) {
    const i = this.options.clearance,
      n = this.distance(t.x, t.y, t.z),
      a = Math.min(i * .6, n * .8);
    let h = 0;
    for (let r = 0; r < 48 && h < e; r++) {
      const d = this.distance(t.x + s.x * h, t.y + s.y * h, t.z + s.z * h);
      if (d < a) return h;
      h += Math.max(d * .9, i * .15)
    }
    return Math.min(h, e)
  }
  gradient(t, s) {
    const e = this.options.clearance * .3,
      i = this.distance;
    t.set(i(s.x + e, s.y, s.z) - i(s.x - e, s.y, s.z), i(s.x, s.y + e, s.z) - i(s.x, s.y - e, s.z), i(s.x, s.y, s.z + e) - i(s.x, s.y, s.z - e));
    const n = t.length();
    return this.slope = n / (2 * e), n > 1e-12 ? t.divideScalar(n) : t.set(0, 1, 0)
  }
  ahead() {
    const t = this.options.clearance;
    return Math.max(t * (this.options.lookahead ?? 14), this.speed * Qs)
  }
  clearestWay(t, s, e, i) {
    I.crossVectors(t, this.up), I.lengthSq() < 1e-6 && I.set(1, 0, 0).cross(t), I.normalize(), Kt.crossVectors(I, t).normalize();
    const n = this.time * .7,
      a = [];
    let h = -1 / 0;
    for (const [d, c] of Xs) {
      const v = x.degToRad(d);
      for (let g = 0; g < c; g++) {
        const p = n + g / c * Math.PI * 2;
        T.copy(t).multiplyScalar(Math.cos(v)).addScaledVector(I, Math.sin(v) * Math.cos(p)).addScaledVector(Kt, Math.sin(v) * Math.sin(p)).normalize();
        const f = this.free(this.position, T, i) / i;
        d === 0 && (this.clear = f);
        const m = f * 1.6 + T.dot(this.wish) * s + T.dot(t) * e - Math.abs(T.dot(this.worldUp)) * .25;
        a.push({
          x: T.x,
          y: T.y,
          z: T.z,
          score: m
        }), h = Math.max(h, m)
      }
    }
    const r = new y;
    for (const d of a) {
      const c = Math.exp((d.score - h) / Zs);
      r.x += d.x * c, r.y += d.y * c, r.z += d.z * c
    }
    return r.lengthSq() > 1e-12 ? r.normalize() : r.copy(t)
  }
  wrap() {
    var i, n, a;
    const t = (n = (i = this.options).period) == null ? void 0 : n.call(i);
    if (!t) return;
    const s = this.position,
      e = this.wrapped.set(t[0] * Math.round(s.x / t[0]), t[1] * Math.round(s.y / t[1]), t[2] * Math.round(s.z / t[2]));
    e.lengthSq() !== 0 && (s.sub(e), (a = this.onWrap) == null || a.call(this, e))
  }
  rescue() {
    this.rescues++, this.pressure = 0;
    const t = this.options.clearance,
      s = ot.copy(this.position);
    let e = -1 / 0;
    for (const i of [2, 4, 8, 16]) {
      for (let n = 0; n < 48; n++) {
        const a = 1 - 2 * (n + .5) / 48,
          h = Math.sqrt(1 - a * a),
          r = n * 2.399963 + this.time;
        T.set(Math.cos(r) * h, a, Math.sin(r) * h).multiplyScalar(i * t).add(s);
        const d = this.distance(T.x, T.y, T.z);
        d > e && (e = d, this.position.copy(T))
      }
      if (e > t * .8) break
    }
    this.velocity.multiplyScalar(.3), this.room = e
  }
  levelUp(t) {
    k.copy(this.worldUp).addScaledVector(this.forward, -this.worldUp.dot(this.forward));
    const s = k.length();
    s > .05 && (k.divideScalar(s), this.up.lerp(k, Math.min(1, t * s))), this.up.addScaledVector(this.forward, -this.up.dot(this.forward)), this.up.normalize()
  }
  update(t) {
    if (t <= 0) return;
    this.time += t;
    const s = this.options,
      e = s.clearance,
      i = this.time;
    this.wish.set(Math.sin(i * .043 + 1.3) + .6 * Math.sin(i * .101 + 4.1), .45 * Math.sin(i * .031 + 2.2), Math.cos(i * .037 + .4) + .6 * Math.cos(i * .089 + 2.6)).normalize(), this.held && this.wish.lerp(this.lookWay(k), .85).normalize();
    const n = this.distance(this.position.x, this.position.y, this.position.z);
    this.here = n;
    const a = (this.lastHere - n) / t;
    this.lastHere = n, this.closing = x.damp(this.closing, a, 10, t);
    const h = this.closing > 1e-6 ? n / this.closing : 1 / 0,
      r = Math.max(x.smoothstep(-n, -e * ee, -e * .5), x.smoothstep(-h, -.7, -.7 * .2));
    this.closeFor = n < e ? this.closeFor + t : 0;
    const d = x.smoothstep(this.closeFor, .25, .6);
    (r > 0 || d > 0) && this.gradient(ht, this.position);
    const c = this.speed > e * .05 ? ot.copy(this.velocity).divideScalar(this.speed) : ot.copy(this.forward),
      v = this.clearestWay(c, (this.held ? 1.4 : .45) * (1 - d), .6 * (1 - d), this.ahead());
    d > 0 && v.lerp(ht, d * .6).normalize();
    const g = Math.max(1 - this.clear, r);
    this.aim.lerp(v, 1 - Math.exp(-t / x.lerp(.6, .15, g))).normalize(), this.room = x.damp(this.room, n, 3, t);
    const p = Math.min(this.room / e, .6 + this.clear * 5),
      f = this.clear * this.ahead(),
      m = Math.min(s.pace * e * x.clamp(p, .35, 5) * this.throttle, f / Js + e) * (1 - .6 * r);
    C.copy(this.aim).multiplyScalar(m).sub(this.velocity), C.multiplyScalar(1 / x.lerp(.7, .3, g));
    const w = s.pace * e * (1.2 + g * 4) + e;
    if (C.length() > w && C.setLength(w), this.speed > e * .05) {
      k.copy(this.velocity).divideScalar(this.speed);
      const F = C.dot(k);
      $.copy(C).addScaledVector(k, -F);
      const _ = this.speed * x.lerp(Gt, Gt * 2.2, g);
      $.length() > _ && $.setLength(_), C.copy(k).multiplyScalar(F).add($)
    }
    if (r > 0) {
      const F = -this.velocity.dot(ht),
        _ = Math.max(0, this.closing) + e * 2 + Math.max(0, F);
      C.addScaledVector(ht, r * _ / ie)
    }
    this.velocity.addScaledVector(C, t), this.position.addScaledVector(this.velocity, t), this.speed = this.velocity.length(), this.wrap();
    const z = this.distance(this.position.x, this.position.y, this.position.z);
    let M = z;
    const P = Math.max(z < e * .35 ? 1 : 0, x.smoothstep(-z, -e * .8, -e * .4));
    this.pressure = x.damp(this.pressure, P, P > this.pressure ? 14 : 1.2, t);
    for (let F = 0; F < 6 && M < e * .35; F++) {
      this.gradient($, this.position);
      const _ = Math.min((e * .35 - M) / Math.max(this.slope, .1), e);
      this.position.addScaledVector($, _);
      const N = this.velocity.dot($);
      N < 0 && this.velocity.addScaledVector($, -N), M = this.distance(this.position.x, this.position.y, this.position.z)
    }
    M < e * .34 && this.rescue(), ot.copy(this.forward);
    const S = x.smoothstep(this.speed, e, e * 6);
    this.speed > e * .05 ? k.copy(this.velocity).divideScalar(this.speed) : k.copy(this.aim), k.lerp(this.aim, 1 - .85 * S).normalize();
    const R = te;
    this.spin.addScaledVector(T.copy(k).sub(this.forward), R * R * t).multiplyScalar(Math.max(0, 1 - 2 * R * t)), this.spin.addScaledVector(this.forward, -this.spin.dot(this.forward));
    const b = x.degToRad(se);
    this.spin.length() > b && this.spin.setLength(b), this.forward.addScaledVector(this.spin, t).normalize(), I.crossVectors(this.forward, this.up).normalize();
    const A = ot.sub(this.forward).dot(I) / t,
      B = x.clamp(A * .6, -Bt, Bt);
    this.bank = x.damp(this.bank, B, .9, t), this.levelUp(t * .6), this.held || (this.look.yaw = x.damp(this.look.yaw, 0, .8, t), this.look.pitch = x.damp(this.look.pitch, 0, .8, t))
  }
  lookWay(t) {
    return I.crossVectors(this.forward, this.up).normalize(), t.copy(this.forward), t.applyAxisAngle(this.up, this.look.yaw), I.applyAxisAngle(this.up, this.look.yaw), t.applyAxisAngle(I, this.look.pitch), t.normalize()
  }
  place(t) {
    t.position.copy(this.position);
    const s = this.lookWay(k);
    t.up.copy(this.up).applyAxisAngle(s, this.bank).normalize(), t.lookAt(T.copy(this.position).add(s))
  }
}
const $t = Array.from({
  length: 16
}, (l, t) => [Yt(t + 1, 2) - .5, Yt(t + 1, 3) - .5]);

function Yt(l, t) {
  let s = 1,
    e = 0;
  for (; l > 0;) s /= t, e += s * (l % t), l = Math.floor(l / t);
  return e
}
class ne {
  constructor(t, s, e) {
    o(this, "keep", u(.9));
    o(this, "picture");
    o(this, "history", new Rs(1, 1, {
      type: bt
    }));
    o(this, "then", u(new dt));
    o(this, "now", new dt);
    o(this, "fresh", u(1));
    o(this, "texel", u(new ft(1, 1)));
    o(this, "frame", 0);
    o(this, "cut", !0);
    o(this, "moved", new dt);
    this.view = t;
    const i = t,
      n = pt(() => {
        const a = is(),
          h = s.sample(a).toVar(),
          r = V(h.rgb).toVar(),
          d = V(h.rgb).toVar();
        for (const [S, R] of [
            [1, 0],
            [-1, 0],
            [0, 1],
            [0, -1],
            [1, 1],
            [-1, 1],
            [1, -1],
            [-1, -1]
          ]) {
          const b = s.sample(a.add(this.texel.mul(J(S, R)))).rgb;
          r.assign(mt(r, b)), d.assign(U(d, b))
        }
        const c = J(a.x.mul(2).sub(1), L(1).sub(a.y.mul(2))),
          v = V(c.x.mul(i.tanHalf).mul(i.aspect), c.y.mul(i.tanHalf), -1),
          g = i.eye.add(i.toWorld.mul(G(v, 0)).xyz.mul(h.a)),
          p = this.then.mul(G(g, 1)),
          f = p.xy.div(p.w),
          m = J(f.x.mul(.5).add(.5), L(.5).sub(f.y.mul(.5))),
          w = Vs(this.history.texture, m).rgb,
          z = Q(w, r, d),
          M = it(0, m.x).mul(it(m.x, 1)).mul(it(0, m.y)).mul(it(m.y, 1)).mul(it(0, p.w)),
          P = es(this.fresh.greaterThan(.5), L(0), this.keep.mul(M));
        return G(E(h.rgb, z, P), h.a)
      });
    this.picture = os(n(), null, null, {
      resolutionScale: e,
      type: bt
    })
  }
  shift(t) {
    this.then.value.multiply(this.moved.makeTranslation(t.x, t.y, t.z))
  }
  reset() {
    this.cut = !0
  }
  before(t) {
    const s = this.picture.renderTarget;
    !s || s.width < 2 || (this.texel.value.set(1 / s.width, 1 / s.height), this.history.width !== s.width || this.history.height !== s.height ? (this.history.setSize(s.width, s.height), t.initRenderTarget(this.history), this.cut = !0) : this.cut || t.copyTextureToTexture(s.texture, this.history.texture), this.fresh.value = this.cut ? 1 : 0, this.cut = !1, this.then.value.copy(this.now))
  }
  aim(t) {
    const [s, e] = $t[this.frame++ % $t.length];
    this.view.jitter.value.set(s, e), this.view.seed.value = this.frame * .618034 % 1, t.updateMatrixWorld(), this.now.multiplyMatrices(t.projectionMatrix, t.matrixWorldInverse)
  }
  dispose() {
    this.history.dispose()
  }
}
const Y = new y,
  Xt = new y,
  Zt = new y;
class ae {
  constructor(t, s, e) {
    o(this, "all");
    o(this, "time", 0);
    o(this, "seed", 7);
    o(this, "distance");
    o(this, "pilot");
    o(this, "out");
    this.distance = t, this.pilot = s, this.out = e, this.all = e.map((i, n) => ({
      at: new y,
      drift: new y,
      lit: 0,
      going: !1,
      phase: n * 2.3
    })), this.all.forEach((i, n) => {
      this.place(i), i.lit = -n * .6
    })
  }
  random() {
    return this.seed = this.seed * 16807 % 2147483647, this.seed / 2147483647
  }
  place(t) {
    const s = this.pilot.options.clearance,
      e = this.pilot;
    Xt.crossVectors(e.forward, e.up).normalize(), Zt.copy(e.up);
    const i = Math.max(s * 5, e.speed * 1.2),
      n = Math.max(s * 9, e.speed * 2.5);
    for (let a = 0; a < 12 && (t.at.copy(e.position).addScaledVector(e.forward, i + this.random() * n).addScaledVector(Xt, s * (this.random() - .5) * 8).addScaledVector(Zt, s * (this.random() - .5) * 5), !(this.distance(t.at.x, t.at.y, t.at.z) > s * .4)); a++);
    t.drift.set(this.random() - .5, this.random() - .5, this.random() - .5), t.going = !1, t.lit = 0
  }
  shift(t) {
    for (const s of this.all) s.at.sub(t)
  }
  update(t) {
    this.time += t;
    const s = this.pilot.options.clearance,
      e = this.pilot;
    this.all.forEach((i, n) => {
      const a = this.time * .35 + i.phase;
      Y.set(Math.sin(a * 1.3), Math.sin(a * .9 + 1.7), Math.cos(a * 1.1)), i.drift.lerp(Y, 1 - Math.exp(-t * .4)).normalize(), i.at.addScaledVector(i.drift, s * .35 * t);
      const h = this.distance(i.at.x, i.at.y, i.at.z);
      h < s * .3 && (e.gradient(Y, i.at), i.at.addScaledVector(Y, (s * .3 - h) * Math.min(1, t * 3))), Y.copy(i.at).sub(e.position);
      const r = Y.dot(e.forward),
        d = Math.max(s * 30, e.speed * 5);
      !i.going && (r < -s * 2 || Y.length() > d) && (i.going = !0), i.lit = x.clamp(i.lit + (i.going ? -t : t) * .6, -1, 1), i.going && i.lit <= 0 && this.place(i), this.out[n].set(i.at.x, i.at.y, i.at.z, Math.max(0, i.lit) ** 2)
    })
  }
}
const kt = {
    copper: {
      title: "Copper",
      body: "#b45a3a",
      mottle: "#7a2e26",
      rim: "#f2c06a",
      glow: "#ffc35a",
      glowStrength: 1.1,
      lantern: "#ffb85a",
      lanternStrength: 1.2,
      hazeLit: "#c49a92",
      hazeDeep: "#1d4b8f",
      haze: .28,
      hazeDepth: 2.2,
      light: "#ffe2c4",
      lightStrength: 2.2,
      lightFrom: [-.5, .8, .35],
      lightGlow: 1,
      skyFill: "#8aa6d8",
      groundFill: "#5a3040",
      shine: .7,
      occlusion: .85,
      metal: .5,
      rimWidth: .06,
      aperture: .05,
      bloom: .55,
      contrast: 1.2,
      saturation: 1.15,
      page: ["#1b2234", "#07090f"]
    },
    bone: {
      title: "Bone",
      body: "#d9ccab",
      mottle: "#6e5a34",
      rim: "#c9a54e",
      glow: "#ffae4a",
      glowStrength: 1.4,
      lantern: "#ffa040",
      lanternStrength: 1.4,
      hazeLit: "#b9cbbd",
      hazeDeep: "#47665f",
      haze: .35,
      hazeDepth: 3,
      light: "#fff2dc",
      lightStrength: 2,
      lightFrom: [.3, .9, -.2],
      lightGlow: 1,
      skyFill: "#9fb8ae",
      groundFill: "#2e2c24",
      shine: .45,
      occlusion: .95,
      metal: .5,
      rimWidth: .05,
      aperture: .04,
      bloom: .4,
      contrast: 1.22,
      saturation: 1,
      page: ["#202824", "#0a0d0c"]
    },
    vein: {
      title: "Vein",
      body: "#a0b43a",
      mottle: "#4a5a18",
      rim: "#c0161a",
      glow: "#ff3a1a",
      glowStrength: .18,
      lantern: "#fff0b0",
      lanternStrength: 1.8,
      hazeLit: "#5a4420",
      hazeDeep: "#0c0805",
      haze: .4,
      hazeDepth: 2,
      light: "#ffd890",
      lightStrength: 3.6,
      lightFrom: [.1, .4, .9],
      lightGlow: .6,
      skyFill: "#8a7a40",
      groundFill: "#2a1a0c",
      shine: .5,
      occlusion: .9,
      metal: .9,
      rimWidth: .12,
      aperture: .05,
      bloom: .7,
      contrast: 1.15,
      saturation: 1.2,
      page: ["#1a0e0a", "#050303"]
    }
  },
  gt = ["copper", "bone", "vein"],
  Lt = "bone",
  X = {
    ...zt,
    cell: [1.85, 1.82, 1.85],
    fold: .48,
    swell: 1.15,
    inside: 1,
    level: .4
  },
  Et = [{
    name: "Lace",
    form: X
  }, {
    name: "Portals",
    form: {
      ...X,
      cell: [1.85, 1.1, 1.85],
      swell: 1,
      fold: .5
    }
  }, {
    name: "Ribs",
    form: {
      ...X,
      twist: .06,
      fold: .46
    }
  }, {
    name: "Vaults",
    form: {
      ...X,
      swell: 1,
      fold: .5,
      level: .6
    }
  }, {
    name: "Weave",
    form: {
      ...X,
      cell: [1.66, 1.37, 2.06],
      swell: .96,
      fold: .45
    }
  }],
  as = 9,
  ls = 1,
  le = 4,
  rt = Et.filter(l => l.form.twist === 0);

function tt(l, t, s) {
  let e = l * 374761393 + t * 668265263 + s * 2246822519 >>> 0;
  return e = Math.imul(e ^ e >>> 13, 1274126177) >>> 0, ((e ^ e >>> 16) >>> 0) / 4294967296
}

function Ft(l, t) {
  const s = `${l}:${t}`;
  let e = nt.get(s);
  return e || (e = he(l, t), nt.set(s, e), nt.size > 400 && nt.delete(nt.keys().next().value)), e
}
const nt = new Map;

function he(l, t) {
  if (t === 0) return Et[0];
  if (t % le === 0) return rt[Math.floor(tt(l, t, 99) * rt.length)];
  for (let s = 0; s < 8; s++) {
    const e = (a, h, r) => h + (r - h) * tt(l, t, a + s * 20),
      i = {
        ...X,
        cell: [e(1, 1.4, 2.3), e(2, 1.1, 2.4), e(3, 1.4, 2.3)],
        swell: e(4, .92, 1.3),
        fold: e(5, .38, .55),
        level: e(6, .3, .72),
        thickness: e(9, 0, .04),
        shift: [e(10, -.12, .12), e(11, -.06, .06), e(12, -.12, .12)]
      };
    i.fold = Math.min(i.fold, hs(i));
    const n = Ft(l, t - 1).form;
    if (Qt(i) && Qt(Ks(n, i, .5))) return {
      name: de(i),
      form: i
    }
  }
  return rt[Math.floor(tt(l, t, 98) * rt.length)]
}

function Qt(l) {
  Jt.set(l);
  const t = [];
  let s = 0;
  for (let e = 0; e < ts; e++) {
    const i = Jt.distance((tt(7, e, 1) * 2 - 1) * l.cell[0], (tt(7, e, 2) * 2 - 1) * l.cell[1], (tt(7, e, 3) * 2 - 1) * l.cell[2]);
    t.push(i), s = Math.max(s, i)
  }
  return t.sort((e, i) => i - e), t[Math.floor(ts / 10)] >= re && s >= ce
}
const Jt = new ns(X),
  ts = 240,
  re = .11,
  ce = .2,
  hs = l => me * Math.sqrt(l.swell) / Math.max(...l.cell);

function de(l) {
  return l.cell[1] < 1.35 ? "Portals" : l.level > .55 ? "Vaults" : l.fold < .465 ? "Weave" : l.swell > 1.2 ? "Bloom" : l.cell[1] > 2 ? "Halls" : "Lace"
}
const ue = [
  ["swell", .05, .47, 0],
  ["level", .1, .31, 1.1],
  ["cell.y", .12, .19, 3.1],
  ["cell.x", .08, .23, 4.4],
  ["shift.y", .02, .37, 2.3]
];

function pe(l, t = as, s = ls, e = 1) {
  const i = Math.max(0, l) / t,
    n = Math.floor(i),
    a = i - n,
    h = g => Ft(e, Math.max(0, g)).form,
    r = a * a,
    d = r * a,
    c = $s([
      [h(n - 1), -.5 * d + r - .5 * a],
      [h(n), 1.5 * d - 2.5 * r + 1],
      [h(n + 1), -1.5 * d + 2 * r + .5 * a],
      [h(n + 2), .5 * d - .5 * r]
    ]),
    v = s * Math.min(1, l / 4);
  for (const [g, p, f, m] of ue) {
    const w = v * p * Math.sin(l * f + m);
    g === "cell.y" ? c.cell[1] += w : g === "cell.x" ? c.cell[0] += w : g === "shift.y" ? c.shift[1] += w : c[g] += w
  }
  return c.cell[1] = Math.max(c.cell[1], 1.1), c.fold = Math.min(c.fold, hs(c)), {
    ...c,
    name: Ft(e, Math.round(i)).name
  }
}
const me = .93,
  fe = {
    clearance: .035,
    pace: 5.2
  },
  ge = l => ({
    ...fe,
    period: () => {
      const [t, s, e] = l.form.cell;
      return [2 * t, 2 * s, 2 * e]
    }
  }),
  we = new y(.3, .6, .2),
  ye = 1.5,
  ve = 3,
  xe = (l, t) => l * (1 - .92 * t),
  ut = Gs(),
  At = 62,
  Me = ut ? .4 : .5,
  Se = 2,
  be = [
    [0, 0],
    [.22, 0],
    [-.22, 0],
    [0, .22],
    [0, -.22],
    [.16, .16],
    [-.16, .16],
    [.16, -.16],
    [-.16, -.16]
  ];
class ze {
  constructor(t, s = {}, e = {}) {
    o(this, "field", new ns(Et[0].form, ut ? 7 : 8));
    o(this, "view", new Ys(this.field, ut ? 110 : 160));
    o(this, "lens", new Bs(ut ? 24 : 36));
    o(this, "pilot");
    o(this, "lanterns");
    o(this, "paused", !1);
    o(this, "morphing", !0);
    o(this, "clock", 0);
    o(this, "pinned", null);
    o(this, "pinnedName", "");
    o(this, "perForm", as);
    o(this, "breath", ls);
    o(this, "look", Lt);
    o(this, "seed");
    o(this, "focus", .3);
    o(this, "bloomStrength", u(.5));
    o(this, "contrast", u(1.15));
    o(this, "saturation", u(1.1));
    o(this, "stops", []);
    o(this, "shown", {
      ...kt[Lt]
    });
    o(this, "aperture", {
      value: .05
    });
    o(this, "size", new ft);
    o(this, "aim", new y);
    o(this, "steady", null);
    o(this, "marched", null);
    o(this, "detail", Me);
    this.stage = t, this.on = s;
    const {
      camera: i,
      canvas: n
    } = t;
    this.seed = e.seed ?? ve, this.look = e.look ?? this.look, i.fov = At, i.near = .001, i.far = 100, i.updateProjectionMatrix(), this.pilot = new oe((p, f, m) => this.field.distance(p, f, m), ge(this.field), this.seed), this.field.set(this.formNow()), this.pilot.start(we, ye), this.lanterns = new ae((p, f, m) => this.field.distance(p, f, m), this.pilot, this.view.lanternsAt), this.pilot.onWrap = p => {
      var f;
      this.lanterns.shift(p), (f = this.steady) == null || f.shift(p)
    }, this.setLook(this.look), this.compose();
    let a = null;
    const h = p => {
        p.button === 0 && (n.setPointerCapture(p.pointerId), a = {
          x: p.clientX,
          y: p.clientY,
          yaw: this.pilot.look.yaw,
          pitch: this.pilot.look.pitch
        }, this.pilot.held = !0)
      },
      r = p => {
        if (!a) return;
        const f = At * Math.PI / 180 / n.clientHeight;
        this.pilot.look.yaw = x.clamp(a.yaw - (p.clientX - a.x) * f, -1.4, 1.4), this.pilot.look.pitch = x.clamp(a.pitch - (p.clientY - a.y) * f, -1.1, 1.1)
      },
      d = () => {
        a = null, this.pilot.held = !1
      },
      c = p => {
        p.preventDefault(), this.pilot.throttle = x.clamp(this.pilot.throttle * Math.exp(-p.deltaY * .0015), .15, 4)
      };
    n.addEventListener("pointerdown", h), n.addEventListener("pointermove", r), n.addEventListener("pointerup", d), n.addEventListener("pointercancel", d), n.addEventListener("wheel", c, {
      passive: !1
    }), this.stops.push(() => {
      n.removeEventListener("pointerdown", h), n.removeEventListener("pointermove", r), n.removeEventListener("pointerup", d), n.removeEventListener("pointercancel", d), n.removeEventListener("wheel", c)
    });
    let v = !0,
      g = 0;
    this.stops.push(t.onFrame(p => {
      var m, w, z, M;
      const f = this.paused ? 0 : p;
      this.morphing && (this.clock += xe(f, this.pilot.pressure)), (m = this.steady) == null || m.before(t.renderer), this.field.set(this.formNow()), this.swingLight(), this.pilot.update(f), this.lanterns.update(f), this.pilot.place(i), (w = this.steady) == null || w.aim(i), this.follow(p), v && (v = !1, requestAnimationFrame(() => {
        var P, S;
        return (S = (P = this.on).onReady) == null ? void 0 : S.call(P)
      })), g -= p, g <= 0 && (g = .25, (M = (z = this.on).onFacts) == null || M.call(z, {
        speed: this.pilot.speed / this.pilot.options.clearance,
        clear: this.pilot.clear,
        form: this.pinned ? this.pinnedName : this.formNow().name
      }))
    }))
  }
  formNow() {
    return this.pinned ? {
      ...this.pinned,
      name: this.pinnedName
    } : pe(this.clock, this.perForm, this.breath, this.seed)
  }
  pin(t, s = "Held") {
    this.pinned = t, this.pinnedName = s
  }
  get byHand() {
    return this.pinned !== null && this.pinnedName === "Held"
  }
  setLook(t) {
    this.look = t, this.apply({
      ...kt[t]
    })
  }
  tweak(t) {
    return this.apply({
      ...this.shown,
      ...t
    }), this.shown
  }
  apply(t) {
    var e;
    this.shown = t, (e = this.steady) == null || e.reset(), this.view.setLook(t), this.bloomStrength.value = t.bloom, this.contrast.value = t.contrast, this.saturation.value = t.saturation, this.aperture.value = t.aperture;
    const s = this.stage.canvas.closest(".demo");
    s == null || s.style.setProperty("--fil-haze", t.hazeLit), s == null || s.style.setProperty("--fil-deep", t.hazeDeep), s == null || s.style.setProperty("--fil-page", t.page[0]), s == null || s.style.setProperty("--fil-page-edge", t.page[1])
  }
  swingLight() {
    const [t, s, e] = this.shown.lightFrom, i = this.clock, n = i * .035 + .9 * Math.sin(i * .043), a = Math.cos(n), h = Math.sin(n);
    this.view.lightFrom.value.set(t * a - e * h, s + .3 * Math.sin(i * .031 + 1), t * h + e * a).normalize()
  }
  follow(t) {
    var c;
    const {
      camera: s,
      renderer: e
    } = this.stage, i = e.getDrawingBufferSize(this.size), n = this.detail / e.getPixelRatio();
    this.marched && this.marched.getResolutionScale() !== n && (this.marched.setResolutionScale(n), (c = this.steady) == null || c.picture.setResolutionScale(n));
    const a = Math.max(1, Math.floor(i.x * n)),
      h = Math.max(1, Math.floor(i.y * n));
    this.view.follow(s, a, h);
    const r = this.pilot.options.clearance;
    this.view.reach.value = r * 1.4, this.view.lanternReach.value = r * 2.5, this.view.lanternSize.value = r * .3, this.lens.follow(s, i.y);
    const d = this.distanceAhead();
    this.focus = x.damp(this.focus, d, 2.5, t), this.lens.focus.value = this.focus, this.lens.aperture.value = this.focus * this.aperture.value
  }
  distanceAhead() {
    const t = this.stage.camera,
      s = [];
    for (const [e, i] of be) this.aim.set(e, i, .5).unproject(t).sub(t.position), s.push(this.trace(t.position, this.aim.normalize()));
    return s.sort((e, i) => e - i), s[2]
  }
  trace(t, s) {
    let e = 0;
    for (let i = 0; i < 90; i++) {
      const n = this.field.distance(t.x + s.x * e, t.y + s.y * e, t.z + s.z * e);
      if (n < e * .002 || (e += n, e > 3)) break
    }
    return x.clamp(e, this.pilot.options.clearance, 3)
  }
  get steadiness() {
    return this.steady.keep
  }
  screenshot() {
    const t = this.stage.onFrame(() => {
      t(), queueMicrotask(() => {
        const s = document.createElement("a");
        s.download = `fractal-voids-${this.look}.png`, s.href = this.stage.canvas.toDataURL("image/png"), s.click()
      })
    })
  }
  compose() {
    const t = this.detail / this.stage.renderer.getPixelRatio(),
      s = os(this.view.march(), null, null, {
        resolutionScale: t,
        type: bt
      });
    this.marched = s, this.steady = new ne(this.view, s, t);
    const e = this.steady.picture,
      i = this.lens.throughDistances(e),
      n = Os(G(e.rgb, 1), 1, .55, 1.1),
      a = E(1, .55, Z(.35, 1.05, ss(Ts.sub(.5)).mul(1.4))),
      h = U(i.rgb.add(n.rgb.mul(this.bloomStrength)).mul(a), 0),
      r = .18,
      d = at(h.div(r), V(this.contrast)).mul(r),
      c = H(d, V(.2126, .7152, .0722)),
      v = U(E(V(c), d, this.saturation), 0);
    this.stage.setShown(G(v, 1))
  }
  dispose() {
    var t;
    for (const s of this.stops) s();
    this.stage.setShown(null), (t = this.steady) == null || t.dispose()
  }
}
const ke = "fractal-voids",
  Le = new Set(["look", "seed"]);

function Fe() {
  const l = new URLSearchParams(Ns()),
    t = l.get("look"),
    s = Number(l.get("seed")),
    e = Ps(l, Le);
  return {
    look: t && gt.includes(t) ? t : void 0,
    seed: Number.isInteger(s) && s > 0 ? s : void 0,
    settings: e
  }
}

function Ae(l, t, s) {
  const e = [
    ["look", l],
    ["seed", String(t)]
  ];
  for (const [i, n] of Object.entries(s)) e.push([i, typeof n == "number" ? _s(n, 4) : String(n)]);
  Ds(ke, Is(e))
}
const Ee = [{
    keys: ["drag"],
    does: "Look, and steer"
  }, {
    keys: ["scroll"],
    does: "Faster, slower"
  }, {
    keys: ["Space"],
    does: "Pause"
  }],
  Ve = gt.map(l => kt[l].title);

function Re() {
  const l = D.useRef(null),
    t = D.useRef(null),
    [s, e] = D.useState(!1),
    [i, n] = D.useState(!1),
    a = D.useMemo(Fe, []),
    h = D.useMemo(() => a.seed ?? 1 + Math.floor(Math.random() * 9999), [a]),
    [r, d] = D.useState(a.look ?? Lt),
    [c, v] = D.useState(null),
    g = D.useCallback(() => {
      var w;
      const m = l.current;
      m && Ae(m.look, h, ((w = t.current) == null ? void 0 : w.carry()) ?? a.settings)
    }, [h, a]),
    {
      mount: p,
      error: f
    } = Ws({
      bloom: null,
      fov: At,
      maxPixelRatio: Se
    }, m => {
      const w = new ze(m, {
        onReady: () => e(!0),
        onFacts: v
      }, {
        look: a.look,
        seed: h
      });
      l.current = w, g();
      let z = !1;
      return Cs(async () => {
        const {
          voidsPanel: M
        } = await import("./panel-BN19C9a2.js");
        return {
          voidsPanel: M
        }
      }, __vite__mapDeps([0, 1, 2, 3, 4, 5, 6, 7, 8])).then(({
        voidsPanel: M
      }) => {
        z || (t.current = M(w, a.settings, g), g())
      }), () => {
        var M;
        z = !0, (M = t.current) == null || M.dispose(), t.current = null, w.dispose(), l.current = null
      }
    });
  return D.useEffect(() => {
    l.current && (l.current.paused = i)
  }, [i, s]), D.useEffect(() => {
    var w;
    const m = l.current;
    !m || m.look === r || (m.setLook(r), (w = t.current) == null || w.refresh(), g())
  }, [r, s, g]), D.useEffect(() => {
    const m = w => {
      w.target instanceof HTMLInputElement || w.key === " " && (w.preventDefault(), n(z => !z))
    };
    return addEventListener("keydown", m), () => removeEventListener("keydown", m)
  }, []), K.jsx(Hs, {
    slug: "fractal-voids",
    stage: p,
    error: f,
    loading: s ? null : "Folding the space",
    controls: Ee,
    quiet: !0,
    dockLabel: "Fractal Voids",
    dock: K.jsxs(K.Fragment, {
      children: [K.jsx(Us, {
        paused: i,
        onToggle: () => n(m => !m)
      }), K.jsx(Ht, {}), K.jsx(js, {
        label: "Look",
        options: Ve,
        value: gt.indexOf(r),
        onChange: m => d(gt[m])
      }), K.jsx(Ht, {}), K.jsx(qs, {
        items: [
          ["Form", (c == null ? void 0 : c.form) ?? "…"],
          ["Pace", c ? `${c.speed.toFixed(1)}×` : "…"]
        ]
      })]
    })
  })
}
const De = Object.freeze(Object.defineProperty({
  __proto__: null,
  default: Re
}, Symbol.toStringTag, {
  value: "Module"
}));
export {
  Et as F, kt as L, De as i
};