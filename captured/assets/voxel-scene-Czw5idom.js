var ct = Object.defineProperty;
var lt = (g, t, s) => t in g ? ct(g, t, {
  enumerable: !0,
  configurable: !0,
  writable: !0,
  value: s
}) : g[t] = s;
var r = (g, t, s) => lt(g, typeof t != "symbol" ? t + "" : t, s);
import {
  cU as mt,
  cr as ut,
  cs as dt,
  W as $,
  aJ as K,
  aR as Z,
  a6 as P,
  u as B,
  b9 as ft,
  aq as gt,
  bg as pt,
  C as I,
  bf as nt,
  i as E,
  c as O,
  cZ as q,
  m as N,
  X as G,
  al as X,
  aF as xt,
  o as J,
  a3 as wt,
  cY as Mt,
  dL as Y,
  dM as Q,
  be as F,
  dN as vt,
  dO as zt,
  aB as bt,
  y as kt,
  l as yt,
  L as At,
  F as Tt,
  dP as St,
  bs as Ct,
  co as Ft,
  bv as Lt,
  bw as tt
} from "./codevember-DZnWM2p0.js";
import {
  V as Pt,
  O as Bt,
  d as Rt
} from "./OrbitControls-DcJEWO65.js";
import {
  d as Dt
} from "./data-url-C7upSYRT.js";
import {
  i as Wt
} from "./device-BjAlnH9D.js";

function It(g = "/planet") {
  const t = new Worker(new URL("./diorama.worker-DxuLrjez.js", import.meta.url), {
      type: "module"
    }),
    s = new Map;
  let e = 0;
  return t.onmessage = o => {
    const i = s.get(o.data.id);
    i && (s.delete(o.data.id), "error" in o.data ? i.reject(new Error(o.data.error)) : i.resolve(o.data.diorama))
  }, {
    make(o, i) {
      return new Promise((a, n) => {
        const c = e++;
        s.set(c, {
          resolve: a,
          reject: n
        });
        const f = {
          id: c,
          base: g,
          site: o,
          options: i
        };
        t.postMessage(f)
      })
    },
    dispose() {
      t.terminate(), s.clear()
    }
  }
}
const _ = {
    distance: B(300),
    range: B(140)
  },
  Xt = [{
    name: "Dawn",
    at: .05
  }, {
    name: "Day",
    at: .4
  }, {
    name: "Dusk",
    at: .95
  }],
  Jt = [{
    name: "Clear",
    cover: .16
  }, {
    name: "Fair",
    cover: .28
  }, {
    name: "Heavy",
    cover: .7
  }];

function Yt(g) {
  const t = g.getTextureNode("output"),
    s = Rt(t, g.getViewZNode(), _.distance, _.range, 1.2),
    e = bt(t, .55, .45, .9),
    o = N(E(1), E(.62), kt(.35, .95, yt(At.sub(.5)).mul(1.35)));
  return Tt(s.rgb.add(e.rgb).mul(o), 1)
}
const U = Wt(),
  Qt = U ? 1.5 : 2,
  Et = "#1b1e27",
  R = B(0),
  j = B(0),
  Vt = B(new I(Et)),
  rt = 7,
  ht = St(128, rt),
  Ot = (() => {
    const t = new Float32Array(65536);
    for (let e = 0; e < 16384; e++) t.set(ht.top.subarray(e * 3, e * 3 + 3), e * 4), t[e * 4 + 3] = 1;
    const s = new Ct(t, 128, 128, Ft, Lt);
    return s.minFilter = tt, s.magFilter = tt, s.needsUpdate = !0, s
  })(),
  st = B(1),
  et = B(new I("#ffc98a")),
  D = (g, t, s) => {
    const e = Math.max(0, Math.min(1, (s - g) / (t - g)));
    return e * e * (3 - 2 * e)
  };

function Nt() {
  const g = ht,
    t = new K;
  t.setAttribute("position", new F(g.positions, 3)), t.setAttribute("normal", new F(g.normals, 3)), t.setAttribute("color", new F(g.colours, 3)), t.setAttribute("ao", new F(g.ao, 1)), t.setIndex(new F(g.index, 1)), t.computeBoundingSphere();
  const s = new nt({
    roughness: .95,
    metalness: 0,
    vertexColors: !0
  });
  s.aoNode = G("ao");
  const e = new $(t, s);
  return e.receiveShadow = !0, e.castShadow = !0, e
}
const l = 128,
  Ut = 48,
  W = [1, 2, 4],
  H = 840,
  it = 6,
  ot = 40,
  $t = .6,
  Kt = 1.3,
  Gt = 2.5,
  at = new P(-.55, .62, -.55).normalize();
class ts {
  constructor(t, s, e = {
    sink: Kt,
    hold: $t,
    rise: Gt
  }) {
    r(this, "paused", !1);
    r(this, "group", new Z);
    r(this, "mesh", null);
    r(this, "material");
    r(this, "clipMaterial");
    r(this, "clouds");
    r(this, "controls");
    r(this, "maker", It(Dt("planet")));
    r(this, "sun");
    r(this, "rise", 1);
    r(this, "sink", 1);
    r(this, "sinking", !1);
    r(this, "flatFor", 0);
    r(this, "cloudFade", 0);
    r(this, "next", null);
    r(this, "wanted", 0);
    r(this, "stopFrame");
    r(this, "target", new P);
    r(this, "sky");
    r(this, "time", -1);
    r(this, "timeTo", .4);
    r(this, "roaming", null);
    r(this, "centre", {
      x: 0,
      z: 0
    });
    r(this, "area", null);
    r(this, "areaAsked", 0);
    r(this, "areaBuilding", !1);
    r(this, "scale", 1);
    r(this, "scaleTo", 1);
    r(this, "levelTo", null);
    r(this, "cloudK", 1);
    r(this, "walls", []);
    r(this, "topsAt", "");
    r(this, "vel", {
      x: 0,
      z: 0
    });
    r(this, "moved", {
      x: 0,
      z: 0
    });
    r(this, "buildSecs", .3);
    r(this, "clip", B(1e6));
    r(this, "windowTops", new Float32Array(l * l));
    r(this, "landTop", 0);
    r(this, "ray", new ft);
    r(this, "pointer", new gt);
    r(this, "block", new pt);
    r(this, "deckWatch", null);
    r(this, "inset", 0);
    r(this, "viewAt", "");
    this.stage = t, this.on = s, this.timing = e;
    const {
      scene: o,
      camera: i,
      canvas: a,
      renderer: n
    } = t;
    n.shadowMap.enabled = !0, n.shadowMap.type = mt, this.sun = new ut("#ffe3bd", 3.2), this.sun.position.copy(at).multiplyScalar(220), this.sun.castShadow = !0, this.sun.shadow.mapSize.setScalar(U ? 2048 : 4096);
    const c = this.sun.shadow.camera;
    c.left = -l * .85, c.right = l * .85, c.top = l * .85, c.bottom = -l * .85, c.near = 1, c.far = 600, this.sun.shadow.bias = -4e-4, this.sun.shadow.normalBias = .25, this.sun.shadow.radius = 4, o.add(this.sun, this.sun.target), this.sky = new dt("#d2ddff", "#4a3e2c", 1.7), o.add(this.sky), o.add(this.group, Nt()), this.clouds = new Pt({
      size: l,
      base: 20,
      top: 50,
      tops: new Float32Array(l * l)
    }), this.clouds.sun.value.copy(at), this.clouds.mesh.visible = !1, o.add(this.clouds.mesh), this.material = this.landMaterial(!1), this.clipMaterial = this.landMaterial(!0);
    for (const [z, m] of [
        ["x", 1],
        ["x", -1],
        ["z", 1],
        ["z", -1]
      ]) {
      const u = new $(new K, this.clipMaterial);
      u.castShadow = !0, u.receiveShadow = !0, u.visible = !1, this.group.add(u), this.walls.push({
        axis: z,
        sign: m,
        mesh: u,
        at: "",
        first: 0,
        last: -1,
        cap: 0
      })
    }
    i.fov = 24, i.near = 1, i.far = 3e3, i.updateProjectionMatrix();
    const f = l * .7,
      h = i.fov * Math.PI / 360,
      d = Math.atan(Math.tan(h) * i.aspect),
      p = f / Math.sin(Math.min(h, d));
    i.position.set(1, .9, 1.05).normalize().multiplyScalar(p), this.controls = new Bt(i, a), this.controls.enableDamping = !0, this.controls.dampingFactor = .08, this.controls.autoRotate = !0, this.controls.autoRotateSpeed = .35, this.controls.minDistance = l * .9, this.controls.maxDistance = Math.max(l * 5, p * 1.6), this.controls.maxPolarAngle = Math.PI * .46, this.controls.target.set(0, 12, 0), this.controls.addEventListener("start", () => s.input()), this.stopFrame = t.onFrame(z => this.frame(z))
  }
  show(t) {
    const s = ++this.wanted;
    this.mesh && (this.sinking = !0), this.maker.make(t, {
      voxelsPerCell: l / t.cells,
      trees: .78,
      exaggeration: 2,
      mostRelief: t.mostRelief ?? 40,
      seed: t.face * 1e3 + t.x + t.y,
      ...t.build
    }).then(e => {
      s === this.wanted && (this.next = {
        d: e,
        name: t.name
      })
    }, e => this.on.failed(e.message))
  }
  swapArea(t) {
    if (!this.mesh || !t.voxels) return;
    const s = this.mesh.visible;
    this.dropLand(), this.mesh = this.makeLand(t), this.mesh.visible = s, this.area = {
      ox: t.origin[0],
      oz: t.origin[1],
      size: t.size,
      levels: t.levels,
      voxels: t.voxels,
      tops: t.tops
    }, this.landTop = t.tops.reduce((e, o) => Math.max(e, o), 0), this.resetWalls(), this.slide()
  }
  makeLand(t) {
    const s = o => {
      const i = new K;
      i.setAttribute("position", new F(o.positions, 3)), i.setAttribute("normal", new F(o.normals, 3)), i.setAttribute("color", new F(o.colours, 3)), i.setAttribute("ao", new F(o.ao, 1)), i.setAttribute("glow", new F(o.glow, 1)), i.setIndex(new F(o.index, 1)), i.computeBoundingSphere();
      const a = new $(i, this.material);
      return a.castShadow = !0, a.receiveShadow = !0, a
    };
    let e;
    if (t.chunks) {
      e = new Z;
      for (const o of t.chunks) {
        const i = s(o.mesh);
        i.userData.columns = [o.x0, o.z0, o.x1, o.z1], e.add(i)
      }
    } else e = s(t.mesh);
    return this.group.add(e), e
  }
  dropLand() {
    this.mesh && (this.group.remove(this.mesh), this.mesh.traverse(t => {
      t instanceof $ && t.geometry.dispose()
    }), this.mesh = null)
  }
  swap(t) {
    const s = !this.mesh;
    this.dropLand(), this.mesh = this.makeLand(t), this.roaming && t.voxels && (this.area = {
      ox: t.origin[0],
      oz: t.origin[1],
      size: t.size,
      levels: t.levels,
      voxels: t.voxels,
      tops: t.tops
    }, this.landTop = t.tops.reduce((i, a) => Math.max(i, a), 0), this.resetWalls(), this.slide()), this.clouds.setBounds({
      size: this.roaming ? l : t.size,
      base: t.slab + (t.highest - t.slab) * .5,
      top: t.highest + 16,
      tops: this.roaming ? this.windowTops : t.tops,
      ground: t.slab
    }), this.clouds.mesh.visible = !U, this.target.set(0, t.slab + (t.highest - t.slab) * .3, 0), this.rise = 0;
    let e = 0,
      o = 0;
    for (let i = 0; i < t.size; i++)
      for (let a = 0; a < t.size; a++) {
        const n = Math.pow(Math.max(0, t.tops[i * t.size + a] - t.slab), 2);
        e += (a - t.size / 2) * n, o += (i - t.size / 2) * n
      }
    if (s && Math.hypot(e, o) > 0) {
      const i = Math.atan2(-o, -e),
        a = Math.PI / 2,
        n = this.roaming ? Math.round((i - a / 2) / a) * a + a / 2 + .12 : i + .35;
      this.turnCamera(n - this.azimuth())
    }
  }
  setTime(t) {
    this.time < 0 && this.light(this.time = t), this.timeTo = t
  }
  light(t) {
    const s = Math.sin(Math.PI * t),
      e = (4 + 58 * s) * Math.PI / 180,
      o = (t - .5) * 200 * Math.PI / 180,
      i = new P(Math.cos(e) * Math.sin(o), Math.sin(e), -Math.cos(e) * Math.cos(o));
    this.sun.position.copy(i).multiplyScalar(220), this.clouds.sun.value.copy(i);
    const a = D(.08, .75, s),
      c = new I(t < .5 ? "#ff9a78" : "#ff7436").clone().lerp(new I("#fff1de"), a);
    this.sun.color.copy(c), this.sun.intensity = 2 + 1.4 * D(0, .6, s), this.sky.color.set(t < .5 ? "#8f96d6" : "#a088c0").lerp(new I("#d2ddff"), a), this.sky.groundColor.set("#3a3036").lerp(new I("#4a3e2c"), a), this.sky.intensity = 1.25 + .45 * a, this.clouds.sunColour.value.set(c.r, c.g, c.b).multiplyScalar(1.1 + .4 * a);
    const h = this.sky.color;
    this.clouds.skyColour.value.set(h.r, h.g, h.b).multiplyScalar(.25 + .12 * a), st.value = 1.6 - .6 * a, et.value.set(t < .5 ? "#ffae8c" : "#ff9a3c").lerp(new I("#e6f0ff"), a * .85)
  }
  forward() {
    const t = this.stage.camera.position,
      s = this.controls.target,
      e = s.x - t.x,
      o = s.z - t.z;
    return Math.abs(e) > Math.abs(o) ? [Math.sign(e), 0] : [0, Math.sign(o)]
  }
  azimuth() {
    const t = this.stage.camera.position,
      s = this.controls.target;
    return Math.atan2(t.z - s.z, t.x - s.x)
  }
  turnCamera(t) {
    const s = this.stage.camera.position,
      e = this.controls.target,
      o = s.x - e.x,
      i = s.z - e.z,
      a = Math.cos(t),
      n = Math.sin(t);
    s.x = e.x + o * a - i * n, s.z = e.z + o * n + i * a
  }
  landMaterial(t) {
    const s = new nt({
        roughness: .88,
        metalness: 0,
        vertexColors: !1
      }),
      e = U ? E(1) : this.clouds.shadow(O),
      o = q().rgb.mul(q().rgb).mul(N(.42, 1, e)).mul(G("glow", "float").mul(-.75).add(1)),
      i = X.y.greaterThan(.5).select(E(1), E(0)),
      a = xt(Ot).sample(O.xz.add(l / 2).div(l)).rgb;
    s.colorNode = N(a.mul(i), o, R), s.aoNode = N(1, G("ao", "float"), R), s.roughnessNode = N(.95, .88, R), t && (s.maskNode = J(O.x).lessThan(this.clip).and(J(O.z).lessThan(this.clip)));
    const n = wt(Mt.mul(1.3).add(O.x.mul(.35)).add(O.z.mul(.21))).mul(.12).add(1);
    return s.emissiveNode = et.mul(G("glow")).mul(N(1.1, 2.3, e)).mul(st).mul(n).mul(j).add(Vt.mul(R.oneMinus()).mul(X.y.greaterThan(.5).select(E(0), E(1)))), s
  }
  roamTo(t, s, e, o, i) {
    this.roaming = {
      face: t,
      k: o,
      ...i
    }, this.clip.value = l / 2, this.clouds.setCeiling(l * .75), this.controls.enablePan = !1, this.centre = {
      x: s,
      z: e
    }, this.scale = 1, this.scaleTo = 1, this.levelTo = null, this.cloudK = o, this.clampCentre(), this.buildArea(!0)
  }
  turnWithShift(t) {
    this.controls.mouseButtons.LEFT = t ? Y.PAN : Y.ROTATE
  }
  get roamCentre() {
    return {
      ...this.centre
    }
  }
  glide(t, s) {
    if (!this.roaming || !this.area || this.sinking) return;
    const e = {
      ...this.centre
    };
    this.moved.x += t, this.moved.z += s, this.centre.x += t, this.centre.z += s, this.clampCentre();
    const o = this.area,
      i = o.size / 2 - l / 2 / this.scale - 1,
      a = c => c + o.size / 2;
    this.centre.x = Math.max(a(o.ox) - i, Math.min(a(o.ox) + i, this.centre.x)), this.centre.z = Math.max(a(o.oz) - i, Math.min(a(o.oz) + i, this.centre.z));
    const n = this.cloudK / this.roaming.k;
    this.clouds.shift((e.x - this.centre.x) * n, (e.z - this.centre.z) * n), this.slide()
  }
  glideScreen(t, s) {
    const {
      camera: e,
      canvas: o
    } = this.stage, i = this.controls.target, a = i.x - e.position.x, n = i.z - e.position.z, c = Math.hypot(a, n) || 1, h = 2 * e.position.distanceTo(i) * Math.tan(e.fov * Math.PI / 360) / Math.max(1, o.clientHeight), d = -n / c, p = a / c, z = a / c, m = n / c, u = Math.max(.3, Math.abs(Math.cos(this.controls.getPolarAngle()))), v = (-t * d + s * z / u) * h / this.scale, y = (-t * p + s * m / u) * h / this.scale;
    return this.glide(v, y), [v, y]
  }
  zoomBy(t) {
    const s = this.roaming;
    if (!s) return;
    const e = W[W.length - 1] * 2,
      o = W[0],
      i = s.k * this.scaleTo * t / s.k;
    this.scaleTo = Math.max(o / s.k, Math.min(e / s.k, i))
  }
  overLand(t, s) {
    const {
      camera: e,
      canvas: o
    } = this.stage, i = o.getBoundingClientRect();
    this.pointer.set((t - i.left) / i.width * 2 - 1, -((s - i.top) / i.height) * 2 + 1), this.ray.setFromCamera(this.pointer, e);
    const a = this.landTop * this.scale * this.group.scale.y;
    return this.block.min.set(-l / 2, -rt, -l / 2), this.block.max.set(l / 2, Math.max(1, a), l / 2), this.ray.ray.intersectsBox(this.block)
  }
  planetView() {
    const t = this.roaming;
    if (!t) return null;
    const s = 180 / Math.PI,
      e = this.centre.x / t.k,
      o = this.centre.z / t.k,
      i = Q(t.face, e, o),
      a = Math.asin(i[1]) * s,
      n = Math.atan2(i[0], i[2]) * s,
      c = (C, L) => {
        const w = Q(t.face, e + C, o + L);
        return new P(w[0] - i[0], w[1] - i[1], w[2] - i[2]).normalize()
      },
      f = c(1, 0),
      h = c(0, 1),
      d = new P(...i),
      p = new P(0, 1, 0).addScaledVector(d, -d.y).normalize(),
      z = new P().crossVectors(new P(0, 1, 0), d).normalize(),
      {
        camera: m
      } = this.stage,
      u = this.controls.target,
      v = f.clone().multiplyScalar(u.x - m.position.x).addScaledVector(h, u.z - m.position.z),
      y = Math.atan2(v.dot(z), v.dot(p)) * s,
      T = 490 / H / (t.k * this.scale),
      x = Math.max(1, (m.position.y - u.y) * T),
      A = this.controls.getPolarAngle() * s,
      S = ((n + 90 - this.timeTo * 180 + 180) % 360 + 360) % 360 - 180;
    return {
      lat: a,
      lon: n,
      alt: x,
      tilt: A,
      heading: y,
      sun: S
    }
  }
  get windowVoxels() {
    return l / this.scale
  }
  get voxelsPerCell() {
    var t;
    return (((t = this.roaming) == null ? void 0 : t.k) ?? 1) * this.scale
  }
  zoomStep(t) {
    const s = this.roaming;
    if (!s || !this.area) return;
    const e = this.scale;
    this.scale += (this.scaleTo - this.scale) * Math.min(1, t * 7), Math.abs(this.scaleTo - this.scale) < 1e-4 && (this.scale = this.scaleTo);
    const o = W.indexOf(s.k);
    this.scale > 2 && o < W.length - 1 ? (this.levelTo === null && this.buildLevel(W[o + 1]), this.levelTo !== null && (this.scale = Math.min(this.scale, 2))) : this.scale < 1 && o > 0 && (this.levelTo === null && this.buildLevel(W[o - 1]), this.levelTo !== null && (this.scale = Math.max(this.scale, 1))), this.scale !== e && this.glide(0, 0)
  }
  buildLevel(t) {
    const s = this.roaming;
    if (!s) return;
    this.levelTo = t;
    const e = t / s.k;
    this.buildArea(!1, t, {
      x: this.centre.x * e,
      z: this.centre.z * e
    })
  }
  clampCentre() {
    if (!this.roaming) return;
    const t = H * this.roaming.k - l / 2;
    this.centre.x = Math.max(l / 2, Math.min(t, this.centre.x)), this.centre.z = Math.max(l / 2, Math.min(t, this.centre.z))
  }
  buildArea(t, s = (o => (o = this.roaming) == null ? void 0 : o.k)() ?? 1, e = this.centre) {
    const i = this.roaming;
    if (!i) return;
    const a = l + Ut * 2,
      n = H * s - a,
      c = Math.max(0, Math.min(n, Math.round(e.x - a / 2))),
      f = Math.max(0, Math.min(n, Math.round(e.z - a / 2))),
      h = ++this.areaAsked;
    t && (this.wanted++, this.mesh && (this.sinking = !0)), this.areaBuilding = !0;
    const d = performance.now();
    this.maker.make({
      face: i.face,
      x: c / s,
      y: f / s,
      cells: a / s
    }, {
      voxelsPerCell: s,
      trees: .78,
      exaggeration: i.exaggeration,
      mostRelief: 40,
      seed: i.seed,
      steady: !0,
      keepVoxels: !0,
      chunk: 16
    }).then(p => {
      if (h !== this.areaAsked) return;
      this.areaBuilding = !1;
      const z = (performance.now() - d) / 1e3;
      if (this.buildSecs += (z - this.buildSecs) * .3, t) this.next = {
        d: p,
        name: "Roaming"
      };
      else if (this.levelTo !== null && this.roaming) {
        const m = this.levelTo / this.roaming.k;
        this.roaming.k = this.levelTo, this.levelTo = null, this.centre.x *= m, this.centre.z *= m, this.scale /= m, this.scaleTo /= m, this.swapArea(p)
      } else this.swapArea(p)
    }, p => this.on.failed(p.message))
  }
  slide() {
    var m;
    const t = this.area;
    if (!t || !this.mesh) return;
    const s = this.centre.x - (t.ox + t.size / 2),
      e = this.centre.z - (t.oz + t.size / 2),
      o = this.scale;
    this.mesh.scale.setScalar(o);
    const i = ((m = this.roaming) == null ? void 0 : m.k) ?? 1,
      a = this.cloudK / i;
    this.clouds.setZoom(o * i / this.cloudK), this.mesh.position.set(-s * o, 0, -e * o);
    const n = l / 2,
      c = (u, v) => (u - t.size / 2 - v) * o;
    for (const u of this.mesh.children) {
      if (!(u instanceof $)) continue;
      const [v, y, T, x] = u.userData.columns, A = c(v, s), S = c(T, s), C = c(y, e), L = c(x, e), w = S <= -n || A >= n || L <= -n || C >= n, b = A >= -n && S <= n && C >= -n && L <= n;
      u.visible = !w, u.material = b ? this.material : this.clipMaterial
    }
    for (const u of this.walls) this.placeWall(u, s, e, o);
    const f = `${t.ox},${t.oz},${Math.floor(s)},${Math.floor(e)},${o}`;
    if (!U && f !== this.topsAt) {
      this.topsAt = f;
      const u = t.size / 2;
      for (let v = 0; v < l; v++) {
        const y = Math.min(t.size - 1, Math.max(0, Math.floor((v - l / 2 + .5) / o + u + e)));
        for (let T = 0; T < l; T++) {
          const x = Math.min(t.size - 1, Math.max(0, Math.floor((T - l / 2 + .5) / o + u + s)));
          this.windowTops[v * l + T] = t.tops[y * t.size + x] * a
        }
      }
      this.clouds.setTops(this.windowTops)
    }
    const h = u => Math.max(-ot, Math.min(ot, u * this.buildSecs * 1.5)),
      d = h(this.vel.x),
      p = h(this.vel.z),
      z = (t.size / 2 - l / 2 / o) / 3;
    !this.areaBuilding && (Math.abs(s + d) > z || Math.abs(e + p) > z) && this.buildArea(!1, void 0, {
      x: this.centre.x + d,
      z: this.centre.z + p
    })
  }
  get mostSpeed() {
    return 35 / Math.max(.05, this.buildSecs)
  }
  resetWalls() {
    for (const t of this.walls) t.at = ""
  }
  placeWall(t, s, e, o) {
    const i = this.area;
    if (!i) return;
    const a = i.size / 2,
      n = l / 2 / o,
      {
        axis: c,
        sign: f
      } = t,
      h = c === "x" ? s : e,
      d = c === "x" ? e : s,
      p = Math.floor(f * n + a + h - (f > 0 ? 1e-4 : -1e-4)),
      z = Math.floor(-n + a + d),
      m = Math.floor(n + a + d - 1e-4),
      u = `${i.ox},${i.oz},${i.levels},${p}`;
    (u !== t.at || z < t.first || m > t.last) && (t.at = u, t.first = Math.max(0, z - it), t.last = Math.min(i.size - 1, m + it), this.buildWall(t, p));
    const v = f * (l / 2 - .002),
      y = -d * o;
    t.mesh.scale.setScalar(o), c === "x" ? t.mesh.position.set(v, 0, y) : t.mesh.position.set(y, 0, v)
  }
  buildWall(t, s) {
    const e = this.area,
      o = this.roaming;
    if (!e || !o) return;
    const {
      axis: i,
      sign: a
    } = t, n = e.size / 2, c = t.last - t.first + 1, f = s < 0 || s >= e.size ? 0 : c * e.levels;
    if (f > t.cap) {
      const x = Math.ceil(f * 1.25),
        A = new K,
        S = (b, k, M = 0) => new F(new Float32Array(b * k).fill(M), k);
      A.setAttribute("position", S(x * 4, 3)), A.setAttribute("normal", S(x * 4, 3)), A.setAttribute("color", S(x * 4, 3)), A.setAttribute("ao", S(x * 4, 1, 1)), A.setAttribute("glow", S(x * 4, 1));
      const C = new Uint32Array(x * 6),
        L = i === "x" == a > 0;
      for (let b = 0; b < x; b++) {
        const k = b * 4;
        C.set(L ? [k, k + 2, k + 1, k, k + 3, k + 2] : [k, k + 1, k + 2, k, k + 2, k + 3], b * 6)
      }
      A.setIndex(new F(C, 1));
      const w = A.getAttribute("normal").array;
      for (let b = 0; b < x * 4; b++) w[b * 3] = i === "x" ? a : 0, w[b * 3 + 2] = i === "x" ? 0 : a;
      t.mesh.geometry.dispose(), t.mesh.geometry = A, t.cap = x
    }
    const h = t.mesh.geometry,
      d = h.getAttribute("position"),
      p = h.getAttribute("color"),
      z = h.getAttribute("glow"),
      m = d.array,
      u = p.array,
      v = z.array,
      y = [0, 0, 0];
    let T = 0;
    if (f > 0)
      for (let x = t.first; x <= t.last; x++) {
        const A = i === "x" ? s : x,
          S = i === "x" ? x : s,
          C = x - n,
          L = C + 1;
        for (let w = 0; w < e.levels; w++) {
          const b = e.voxels[(w * e.size + S) * e.size + A];
          if (!b) continue;
          vt(b, e.ox + A, w, e.oz + S, o.seed, y);
          const k = zt(b),
            M = T * 12;
          i === "x" ? (m[M + 1] = w, m[M + 2] = C, m[M + 4] = w, m[M + 5] = L, m[M + 7] = w + 1, m[M + 8] = L, m[M + 10] = w + 1, m[M + 11] = C) : (m[M] = C, m[M + 1] = w, m[M + 3] = L, m[M + 4] = w, m[M + 6] = L, m[M + 7] = w + 1, m[M + 9] = C, m[M + 10] = w + 1);
          for (let V = 0; V < 4; V++) u[M + V * 3] = y[0], u[M + V * 3 + 1] = y[1], u[M + V * 3 + 2] = y[2], v[T * 4 + V] = k;
          T++
        }
      }
    d.needsUpdate = !0, p.needsUpdate = !0, z.needsUpdate = !0, h.setDrawRange(0, T * 6), h.computeBoundingSphere()
  }
  setCover(t) {
    this.clouds.look.cover = t
  }
  setDeck(t) {
    var e;
    if ((e = this.deckWatch) == null || e.disconnect(), this.deckWatch = null, this.inset = 0, !t) return;
    const s = () => {
      const o = this.stage.canvas.getBoundingClientRect(),
        i = t.getBoundingClientRect();
      this.inset = Math.max(0, o.bottom - i.top)
    };
    this.deckWatch = new ResizeObserver(s), this.deckWatch.observe(t), this.deckWatch.observe(this.stage.canvas), s()
  }
  placeView() {
    const {
      camera: t,
      canvas: s
    } = this.stage, e = s.clientWidth, o = s.clientHeight, i = e < o ? Math.round(Math.min(this.inset, o * .5) / 2) : 0, a = `${e},${o},${i}`;
    a !== this.viewAt && (this.viewAt = a, i > 0 ? t.setViewOffset(e, o, 0, i, e, o) : t.clearViewOffset())
  }
  frame(t) {
    const {
      camera: s
    } = this.stage;
    if (this.placeView(), !this.paused && !U && this.clouds.update(t), t > 0) {
      const h = Math.min(1, t * 6);
      this.vel.x += (this.moved.x / t - this.vel.x) * h, this.vel.z += (this.moved.z / t - this.vel.z) * h
    }
    if (this.moved.x = 0, this.moved.z = 0, this.time >= 0 && this.time !== this.timeTo) {
      const h = (this.timeTo - this.time) * Math.min(1, t * 2.2);
      this.time = Math.abs(this.timeTo - this.time) < .002 ? this.timeTo : this.time + h, this.light(this.time)
    }
    if (this.sinking && this.sink > 0) {
      this.sink = Math.max(0, this.sink - t / this.timing.sink);
      const h = 1 - this.sink,
        d = 1 - Math.pow(1 - h, 3);
      this.group.scale.y = Math.max(.001, 1 - d)
    }
    if (this.sinking && this.sink === 0 && (this.flatFor += t), this.next && (!this.mesh || this.flatFor >= this.timing.hold)) {
      const {
        d: h,
        name: d
      } = this.next;
      this.next = null, this.swap(h), this.sinking = !1, this.sink = 1, this.flatFor = 0, this.on.made({
        ...h.stats,
        name: d
      })
    }
    if (this.rise < 1 && !this.sinking) {
      this.rise = Math.min(1, this.rise + t / this.timing.rise);
      const h = this.rise,
        d = h * h * h * (h * (h * 6 - 15) + 10);
      this.group.scale.y = Math.max(.001, d)
    }
    this.zoomStep(t), this.clouds.setGroundScale(this.group.scale.y);
    const e = this.group.scale.y;
    R.value = this.mesh ? this.sinking ? D(.02, 1, e) : Math.min(1, Math.max(0, (e - .02) * 1.65)) : 0, this.mesh && (this.mesh.visible = e > .02);
    for (const h of this.walls) h.mesh.visible = !!this.area && e > .02;
    const o = this.rise,
      i = !this.sinking && o < 1,
      a = this.sinking ? D(.4, 1, R.value) : i ? D(.4, 1, o) : this.mesh ? 1 : 0,
      n = this.sinking ? D(0, .7, R.value) : i ? D(.33, 1, o) : this.mesh ? 1 : 0,
      c = Math.min(1, t * 12);
    this.cloudFade += (a - this.cloudFade) * c, j.value += (n - j.value) * c, this.clouds.setOpacity(this.cloudFade), this.controls.target.lerp(this.target, Math.min(1, t * 3)), this.controls.autoRotate = !this.paused, this.controls.update(t);
    const f = s.position.distanceTo(this.controls.target);
    _.distance.value = f, _.range.value = f * .9
  }
  dispose() {
    this.stopFrame(), this.setDeck(null), this.controls.dispose(), this.maker.dispose(), this.clouds.dispose(), this.dropLand();
    for (const t of this.walls) t.mesh.geometry.dispose();
    this.material.dispose(), this.clipMaterial.dispose()
  }
}
export {
  Et as B, U as L, Qt as M, Jt as S, Xt as T, ts as V, Yt as d
};