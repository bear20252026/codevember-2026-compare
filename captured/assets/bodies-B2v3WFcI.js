var Q = Object.defineProperty;
var T = (o, t, s) => t in o ? Q(o, t, {
  enumerable: !0,
  configurable: !0,
  writable: !0,
  value: s
}) : o[t] = s;
var i = (o, t, s) => T(o, typeof t != "symbol" ? t + "" : t, s);
import {
  a8 as X,
  cP as W,
  am as P,
  l as Z,
  ab as _,
  i as U,
  y as Y,
  ac as k,
  aR as G,
  d_ as tt,
  d$ as st,
  e0 as et,
  e1 as nt,
  e2 as ot,
  W as C,
  aJ as q,
  be as S,
  bf as H,
  df as j,
  cZ as D,
  dI as E,
  X as at,
  u as J,
  a6 as z,
  e3 as it,
  e4 as rt,
  e5 as ct,
  de as lt,
  e6 as ut,
  e7 as R,
  af as ht,
  H as dt,
  $ as K,
  C as x,
  aM as ft,
  aL as wt,
  aK as pt,
  bE as gt,
  b7 as mt,
  b5 as bt
} from "./codevember-DZnWM2p0.js";
const N = (o = 24) => new K(1, o);
class L {
  constructor(t, s, r = 0, e = .5, c = 1) {
    i(this, "group", new G);
    i(this, "front");
    i(this, "back");
    i(this, "outer");
    i(this, "at", new z);
    i(this, "owned", []);
    i(this, "fade", J(1));
    this.outer = s * (1 + t.height);
    const a = N(16),
      u = R(t, s, ht, s, 1, this.fade, c),
      h = R(t, s, dt, s * (1 + r * .3), e, this.fade);
    this.owned.push(a, u, h), this.front = new C(a, u), this.back = new C(a, h);
    for (const d of [this.front, this.back]) d.scale.setScalar(this.outer), d.renderOrder = 3, d.frustumCulled = !1, this.group.add(d);
    this.back.visible = !1
  }
  update(t) {
    const s = this.group.getWorldPosition(this.at).distanceTo(t) < this.outer * 1.002;
    this.front.visible = !s, this.back.visible = s
  }
}

function Mt(o) {
  const t = [],
    s = new mt(.06, .09, .5, 5, 1, !0);
  if (s.translate(0, .25, 0), t.push(s), o)
    for (const [l, v, p] of [
        [.42, .7, .55],
        [.32, .6, .85],
        [.2, .5, 1.12]
      ]) {
      const w = new bt(l, v, 7, 1);
      w.translate(0, p, 0), t.push(w)
    } else {
      const l = new K(.42, 1);
      l.scale(1, .85, 1), l.translate(0, .78, 0), t.push(l)
    }
  const r = new x("#5a4030"),
    e = new x("#ffffff");
  let c = 0;
  const a = l => l.index ? l.toNonIndexed() : l;
  for (const l of t) c += a(l).attributes.position.count;
  const u = new Float32Array(c * 3),
    h = new Float32Array(c * 3),
    d = new Float32Array(c * 3);
  let b = 0;
  t.forEach((l, v) => {
    const p = a(l);
    p.computeVertexNormals();
    const w = p.attributes.position.count;
    u.set(p.attributes.position.array, b * 3), h.set(p.attributes.normal.array, b * 3);
    const g = v === 0 ? r : e;
    for (let n = 0; n < w; n++) d.set([g.r, g.g, g.b], (b + n) * 3);
    b += w, p.dispose(), l.dispose()
  });
  const f = new q;
  return f.setAttribute("position", new S(u, 3)), f.setAttribute("normal", new S(h, 3)), f.setAttribute("color", new S(d, 3)), f
}

function yt(o, t) {
  const s = new G,
    r = [],
    e = [
      [new x("#2f6a2c"), new x("#4f8a36")],
      [new x("#1f4a2a"), new x("#36633a")]
    ],
    c = new z(0, 1, 0),
    a = new z,
    u = new gt,
    h = new z,
    d = new ft,
    b = new x;
  for (const f of [0, 1]) {
    let l = 0;
    for (let n = 4; n < o.length; n += 6) o[n] === f && l++;
    if (!l) continue;
    const v = Mt(f === 1),
      p = new H({
        roughness: .95,
        metalness: 0,
        vertexColors: !0
      });
    r.push(v, p);
    const w = new wt(v, p, l);
    w.instanceMatrix.setUsage(pt);
    let g = 0;
    for (let n = 0; n < o.length; n += 6) {
      if (o[n + 4] !== f) continue;
      a.set(o[n], o[n + 1], o[n + 2]), u.setFromUnitVectors(c, a.clone().normalize());
      const m = t * o[n + 3];
      h.set(m, m * (f ? 1.25 : 1), m), d.compose(a, u, h), w.setMatrixAt(g, d);
      const [M, y] = e[f];
      b.copy(M).lerp(y, o[n + 5]), w.setColorAt(g, b), g++
    }
    w.computeBoundingSphere(), s.add(w)
  }
  return {
    group: s,
    owned: r
  }
}
class At {
  constructor(t) {
    i(this, "group", new G);
    i(this, "spinner", new G);
    i(this, "radius");
    i(this, "look");
    i(this, "stats", null);
    i(this, "forming");
    i(this, "surface", null);
    i(this, "air", null);
    i(this, "reveal", 1);
    i(this, "owned", []);
    var e;
    this.look = t, this.radius = t.radius;
    const s = t.radius;
    this.group.rotation.z = t.tilt ?? 0, this.group.add(this.spinner);
    const r = tt(t.forming);
    if (this.forming = this.mesh(N(8), r), this.forming.scale.setScalar(s), this.group.add(this.forming), t.sea) {
      const c = t.sea === "lava" ? st(((e = t.recolour) == null ? void 0 : e.turn) ?? 0) : t.sea === "ice" ? et() : nt(t.seaColour),
        a = this.mesh(N(32), c);
      a.scale.setScalar(s), a.visible = !1, a.name = "sea", this.spinner.add(a)
    }
    if (t.clouds) {
      const c = this.mesh(N(24), ot(t.clouds));
      c.scale.setScalar(s * (1 + t.surface.relief * .9 + .006)), c.renderOrder = 2, c.visible = !1, c.name = "clouds", this.spinner.add(c)
    }
    t.air && (this.air = new L(t.air, s, t.surface.relief), this.owned.push(...this.air.owned), this.group.add(this.air.group))
  }
  mesh(t, s) {
    return this.owned.push(t, s), new C(t, s)
  }
  get ready() {
    return this.surface !== null
  }
  setSurface(t) {
    const s = new q;
    s.setAttribute("position", new S(t.positions, 3)), s.setAttribute("normal", new S(t.normals, 3)), s.setAttribute("color", new S(t.colours, 3)), s.setAttribute("glow", new S(t.glow, 1)), s.setIndex(new S(t.index, 1)), s.computeBoundingSphere();
    const r = new H({
        roughness: .92,
        metalness: 0
      }),
      e = this.look.recolour,
      c = e != null && e.turn ? j(D(), U(e.turn)) : D();
    if (r.colorNode = e != null && e.tint ? c.mul(E(e.tint)) : c, this.look.sea === "lava") {
      const u = E("#ff6a20");
      r.emissiveNode = (e != null && e.turn ? j(u, U(e.turn)) : u).mul(at("glow", "float")).mul(1.4)
    }
    const a = this.mesh(s, r);
    if (a.scale.setScalar(this.radius), this.spinner.add(a), this.surface = a, t.trees.length) {
      const u = yt(t.trees, .0019);
      u.group.scale.setScalar(this.radius), this.owned.push(...u.owned), this.spinner.add(u.group)
    }
    for (const u of ["sea", "clouds"]) {
      const h = this.spinner.getObjectByName(u);
      h && (h.visible = !0)
    }
    this.stats = t.stats, this.reveal = 0
  }
  update(t, s) {
    var r;
    if (s && ((r = this.air) == null || r.update(s)), this.spinner.rotation.y += (this.look.spin ?? .05) * t, this.reveal < 1) {
      this.reveal = Math.min(1, this.reveal + t / .9);
      const e = 1 - Math.pow(1 - this.reveal, 3);
      this.spinner.scale.setScalar(.85 + .15 * e), this.forming.scale.setScalar(this.radius * (1 + .04 * e)), this.forming.visible = this.reveal < 1
    }
  }
  dispose() {
    for (const t of this.owned) t.dispose()
  }
}
class xt {
  constructor(t) {
    i(this, "group", new G);
    i(this, "spinner", new G);
    i(this, "radius");
    i(this, "spec");
    i(this, "air", null);
    i(this, "owned", []);
    this.spec = t, this.radius = t.radius, this.group.rotation.z = t.tilt ?? 0, this.group.add(this.spinner);
    const s = N(32),
      r = ct(t.look);
    this.owned.push(s, r);
    const e = new C(s, r);
    if (e.scale.setScalar(t.radius), this.spinner.add(e), t.rings) {
      const {
        inner: c,
        outer: a
      } = t.rings, u = new lt(c * t.radius, a * t.radius, 256, 1), h = ut(c * t.radius, a * t.radius, t.radius, t.rings.tint);
      this.owned.push(u, h);
      const d = new C(u, h);
      d.rotation.x = -Math.PI / 2 + (t.rings.tilt ?? 0), d.renderOrder = 1, this.group.add(d)
    }
    t.air && (this.air = new L(t.air, t.radius), this.owned.push(...this.air.owned), this.group.add(this.air.group))
  }
  update(t, s) {
    var r;
    s && ((r = this.air) == null || r.update(s)), this.spinner.rotation.y += (this.spec.spin ?? .08) * t
  }
  dispose() {
    for (const t of this.owned) t.dispose()
  }
}
class Gt {
  constructor(t, s = "#ffb35a") {
    i(this, "group", new G);
    i(this, "radius");
    i(this, "tint", J(new z(1, 1, 1)));
    i(this, "owned", []);
    i(this, "face");
    this.radius = t;
    const r = N(32),
      e = it(this.tint),
      c = rt(s, this.tint);
    this.owned.push(r, e, c), this.face = new C(r, e), this.face.scale.setScalar(t), this.group.add(this.face);
    const a = new k(c);
    a.scale.setScalar(t * 9), a.renderOrder = 4, this.group.add(a)
  }
  update(t) {
    this.face.rotation.y += .02 * t
  }
  dispose() {
    for (const t of this.owned) t.dispose()
  }
}

function Nt(o = 6e3, t = 2500, s = 7) {
  let r = s >>> 0;
  const e = () => {
      r = r + 1831565813 >>> 0;
      let n = r;
      return n = Math.imul(n ^ n >>> 15, n | 1), n ^= n + Math.imul(n ^ n >>> 7, n | 61), ((n ^ n >>> 14) >>> 0) / 4294967296
    },
    c = new Float32Array(o * 3),
    a = new Float32Array(o * 3),
    u = new Float32Array(o),
    h = .3,
    d = .86,
    b = .41,
    f = [
      [.7, .8, 1],
      [1, 1, 1],
      [1, .92, .8],
      [1, .78, .6]
    ];
  for (let n = 0; n < o; n++) {
    let m = e() * 2 - 1,
      M = e() * 2 - 1,
      y = e() * 2 - 1,
      A = Math.hypot(m, M, y) || 1;
    m /= A, M /= A, y /= A;
    const V = n < o * .45;
    if (V) {
      const I = m * h + M * d + y * b,
        O = 1 - .92 * (1 - Math.pow(e(), 3));
      m -= h * I * (1 - O), M -= d * I * (1 - O), y -= b * I * (1 - O), A = Math.hypot(m, M, y), m /= A, M /= A, y /= A
    }
    c.set([m * t, M * t, y * t], n * 3);
    const $ = Math.pow(e(), V ? 6 : 4),
      B = f[Math.floor(e() * f.length)],
      F = .25 + $ * 2.5;
    a.set([B[0] * F, B[1] * F, B[2] * F], n * 3), u[n] = .6 + $ * 1.8
  }
  const l = new X({
    transparent: !0,
    depthWrite: !1,
    sizeAttenuation: !1
  });
  l.positionNode = W(new P(c, 3));
  const v = W(new P(a, 3)),
    p = W(new P(u, 1));
  l.scaleNode = p.mul(.0011);
  const w = Z(_().sub(.5)).mul(2);
  l.colorNode = v, l.opacityNode = U(1).sub(Y(.2, 1, w));
  const g = new k(l);
  return g.count = o, g.frustumCulled = !1, g.renderOrder = -1, g
}
export {
  L as A, xt as G, Gt as S, At as W, Nt as s
};