var J = Object.defineProperty;
var Y = (o, t, e) => t in o ? J(o, t, {
  enumerable: !0,
  configurable: !0,
  writable: !0,
  value: e
}) : o[t] = e;
var l = (o, t, e) => Y(o, typeof t != "symbol" ? t + "" : t, e);
import {
  cs as Z,
  dr as Q,
  C as p,
  aR as z,
  cU as tt,
  dm as F,
  cr as st,
  ds as et,
  dt as ot,
  a6 as b,
  aU as y,
  du as nt,
  dv as at,
  dw as it,
  dx as rt,
  W as lt,
  dy as B,
  bf as ct,
  X as O,
  p as ht,
  v as ut,
  m as I,
  i as m,
  y as dt,
  dz as pt,
  c as mt,
  d as ft,
  dA as gt,
  u as wt,
  aJ as yt,
  be as A,
  bT as Mt,
  r as v,
  aV as St,
  j as M,
  aW as xt,
  bb as vt,
  bc as kt,
  bd as G,
  bZ as bt,
  aX as Dt,
  c$ as Lt
} from "./codevember-DZnWM2p0.js";
import {
  s as Tt,
  A as It
} from "./bodies-B2v3WFcI.js";
import {
  O as Nt
} from "./orbit-camera-BVCv3fTx.js";
import {
  i as At
} from "./device-BjAlnH9D.js";

function Et(o, t = "/planet", e = () => {}) {
  const s = new Worker(new URL("./voxel-planet.worker-B3zFaJcs.js", import.meta.url), {
      type: "module"
    }),
    n = new Promise((i, u) => {
      s.onmessage = d => {
        if ("progress" in d.data) {
          e(d.data.progress);
          return
        }
        s.terminate(), "error" in d.data ? u(new Error(d.data.error)) : i(d.data.planet)
      }, s.onerror = d => {
        s.terminate(), u(new Error(d.message))
      }
    }),
    a = {
      base: t,
      options: o
    };
  return s.postMessage(a), {
    planet: n,
    cancel: () => s.terminate()
  }
}
const L = At(),
  Pt = L ? 1.5 : 2,
  _ = L ? 186 : 248,
  h = gt(_),
  D = new b(-.402, -.237, .884).normalize(),
  W = [{
    name: "Dawn",
    elevation: .19,
    bearing: .25
  }, {
    name: "Day",
    elevation: .95,
    bearing: -.9
  }, {
    name: "Dusk",
    elevation: .19,
    bearing: Math.PI - .25
  }],
  zt = 1,
  Ft = 2.6;

function H(o, t) {
  const e = new b(0, 1, 0).cross(o);
  e.lengthSq() < 1e-6 && e.set(1, 0, 0), e.normalize();
  const s = o.clone().cross(e),
    n = e.multiplyScalar(Math.cos(t.bearing)).add(s.multiplyScalar(Math.sin(t.bearing)));
  return o.clone().multiplyScalar(Math.sin(t.elevation)).add(n.multiplyScalar(Math.cos(t.elevation))).normalize()
}
const k = H(D, W[zt]),
  Ot = 9,
  U = h * 4.2,
  E = 95,
  Gt = .5,
  Ut = new p("#7fb2e8"),
  C = {
    sun: new p("#ff9a78"),
    skyLight: new p("#8f96d6"),
    water: new p("#ffae8c"),
    sky: new p("#e2a08e")
  },
  Ct = {
    sun: new p("#ff7436"),
    skyLight: new p("#a088c0"),
    water: new p("#ff9a3c"),
    sky: new p("#d98263")
  },
  P = {
    sun: new p("#fff1de"),
    skyLight: new p("#d2ddff"),
    water: new p("#e6f0ff")
  },
  K = wt(new p("#ffffff")),
  R = o => o < .5 ? 4 * o * o * o : 1 - Math.pow(-2 * o + 2, 3) / 2;

function Rt(o) {
  const t = new yt;
  t.setAttribute("position", new A(o.positions, 4, !0)), t.setAttribute("normal", new A(o.normals, 4, !0)), t.setAttribute("tint", new A(o.colours, 4, !0)), t.setIndex(new A(o.index, 1));
  const e = 32767 / B;
  return t.boundingSphere = new Mt(new b(...o.centre).divideScalar(e), o.radius / e), t
}

function j(o) {
  const t = new ct,
    e = O("tint", "vec4"),
    s = e.a,
    n = ht(e.rgb, ut(2.2));
  if (o) t.colorNode = n.mul(I(m(.72), m(1), s)), t.roughnessNode = m(1), t.emissiveNode = n.mul(.1), t.opacityNode = dt(m(3), m(12), pt(mt, ft)), t.alphaHash = !0;
  else {
    const a = O("normal", "vec4").w,
      i = I(n, n.mul(K), a.mul(.55));
    t.colorNode = i.mul(I(m(.42), m(1), s)), t.aoNode = I(m(.6), m(1), s), t.roughnessNode = I(m(.9), m(.16), a)
  }
  return t.metalnessNode = m(0), t
}
class jt {
  constructor(t, e) {
    l(this, "stage");
    l(this, "events");
    l(this, "planet", null);
    l(this, "controls");
    l(this, "focus");
    l(this, "sun");
    l(this, "skyLight", new Z("#bcd2ff", "#5b4c34", 1));
    l(this, "fog", new Q("#000000", 1e5, 2e5));
    l(this, "skyColour", new p);
    l(this, "sunMove", null);
    l(this, "low", C);
    l(this, "daylight", 1);
    l(this, "air", null);
    l(this, "airTop", 1 / 0);
    l(this, "land", new z);
    l(this, "sky", new z);
    l(this, "meshes", []);
    l(this, "clouds", []);
    l(this, "materials", [j(!1), j(!0)]);
    l(this, "glide", null);
    l(this, "down", !1);
    l(this, "factsIn", 0);
    l(this, "cancel");
    l(this, "stopFrame");
    l(this, "owned", []);
    l(this, "paused", !1);
    this.stage = t, this.events = e;
    const {
      scene: s,
      camera: n,
      canvas: a,
      renderer: i
    } = t;
    i.shadowMap.enabled = !0, i.shadowMap.type = tt;
    const u = Tt(6e3, 3e3);
    s.add(u), F.value.copy(k).multiplyScalar(1e5), this.sun = new st("#fff1dc", 3.1), this.sun.position.copy(k).multiplyScalar(h * 3), this.sun.castShadow = !0, this.sun.shadow.mapSize.setScalar(L ? 2048 : 4096), this.sun.shadow.bias = -3e-4, this.sun.shadow.normalBias = .02, this.sun.shadow.radius = 2, s.add(this.sun, this.sun.target), s.add(new et("#a9b6d2", .18)), s.add(this.skyLight), s.fog = this.fog, s.add(this.land, this.sky), this.focus = {
      centre: c => c.set(0, 0, 0),
      radius: h,
      nearest: E,
      farthest: h * 7
    }, this.controls = new Nt(n, a, this.focus, {
      yaw: Math.atan2(D.x, D.z) - .5,
      pitch: Math.asin(D.y) + .12,
      height: U
    }), this.controls.idleSpin = .01, this.controls.onInput = () => {
      this.glide && (this.glide = null), this.events.onInput()
    };
    const d = Et({
      columns: _,
      exaggeration: 3,
      trees: 1,
      clouds: L ? 0 : .3,
      seed: 7
    });
    this.cancel = d.cancel;
    const r = performance.now();
    d.planet.then(c => this.show(c, (performance.now() - r) / 1e3), c => this.events.onError(c.message)), this.stopFrame = t.onFrame(c => this.frame(c))
  }
  show(t, e) {
    this.planet = t;
    const s = (i, u, d, r, c) => {
      for (const g of i) {
        const S = Rt(g);
        this.owned.push(S);
        const w = new lt(S, d);
        w.scale.setScalar(32767 / B), w.castShadow = !0, w.receiveShadow = c, u.add(w), r.push({
          mesh: w,
          centre: new b(...g.centre),
          radius: g.radius
        })
      }
    };
    s(t.ground, this.land, this.materials[0], this.meshes, !0), s(t.clouds, this.sky, this.materials[1], this.clouds, !1);
    const n = t.cloudTop + 4,
      a = this.sun.shadow.camera;
    a.left = -n, a.right = n, a.top = n, a.bottom = -n, a.near = h * 3 - n - 2, a.far = h * 3 + n + 2, a.updateProjectionMatrix(), L || this.makeAir(t), this.events.onMade({
      voxels: t.stats.voxels,
      trees: t.stats.trees,
      quads: t.stats.quads,
      metresPerVoxel: t.stats.metresPerVoxel,
      radius: h,
      seconds: e
    }), this.goDown(!0)
  }
  makeAir(t) {
    this.airTop = t.cloudTop + 6, this.air = new It({
      colour: [.22, .48, 1],
      height: (t.cloudTop + 6 - h) / h,
      strength: .9
    }, h, Math.max(0, t.highest) / h, .12, Gt), this.owned.push(...this.air.owned), this.stage.scene.add(this.air.group)
  }
  goDown(t) {
    const e = this.controls.goal;
    t && (e.yaw = Math.atan2(D.x, D.z), e.pitch = Math.asin(D.y)), this.glide = {
      from: Math.log(e.height),
      to: Math.log(t ? E : U),
      t: 0
    }, this.down = t, this.events.onDown(t)
  }
  get isDown() {
    return this.down
  }
  zoom(t) {
    this.glide = null, this.controls.zoom(t)
  }
  top(t, e = 1) {
    var n;
    const s = (n = this.planet) == null ? void 0 : n.map;
    return s ? ot(s, t.x, t.y, t.z, e) : 0
  }
  setTime(t) {
    const e = this.controls.goal,
      s = new b(Math.cos(e.pitch) * Math.sin(e.yaw), Math.sin(e.pitch), Math.cos(e.pitch) * Math.cos(e.yaw));
    this.sunMove = {
      from: k.clone(),
      to: H(s, W[t]),
      t: 0
    }
  }
  placeSun(t, e) {
    const s = this.sunMove;
    s && (s.t = Math.min(1, s.t + t / Ft), k.copy(s.from).lerp(s.to, R(s.t)).normalize(), s.t >= 1 && (this.sunMove = null)), F.value.copy(k).multiplyScalar(1e5), this.sun.position.copy(k).multiplyScalar(h * 3);
    const n = e.dot(k),
      a = y.smoothstep(n, .06, .6),
      u = new b(0, 1, 0).cross(e).dot(k) >= 0 ? C : Ct;
    this.low = u, this.daylight = a, this.sun.color.copy(u.sun).lerp(P.sun, a), this.sun.intensity = 2 + 1.4 * y.smoothstep(n, 0, .55), this.skyLight.color.copy(u.skyLight).lerp(P.skyLight, a), this.skyLight.groundColor.set("#3a3036").lerp(new p("#4a3e2c"), a), K.value.copy(u.water).lerp(P.water, a * .85)
  }
  frame(t) {
    const {
      camera: e
    } = this.stage;
    if (this.glide) {
      const r = this.glide;
      r.t = Math.min(1, r.t + t / Ot);
      const c = R(r.t);
      this.controls.goal.height = Math.exp(r.from + (r.to - r.from) * c), r.t >= 1 && (this.glide = null)
    }
    const s = this.controls.goal,
      n = new b(Math.cos(s.pitch) * Math.sin(s.yaw), Math.sin(s.pitch), Math.cos(s.pitch) * Math.cos(s.yaw));
    this.placeSun(t, n);
    const a = h + this.top(n) - 1;
    if (this.focus.radius += (a - this.focus.radius) * (1 - Math.exp(-t * 5)), !this.glide) {
      const r = this.controls.goal.height,
        c = this.down ? r < E * 2 : r < E * 1.3;
      c !== this.down && (this.down = c, this.events.onDown(c))
    }
    this.controls.update(t);
    const i = e.position,
      u = h + this.top(i.clone().normalize(), 3),
      d = u + 3;
    if (i.length() < d && (i.setLength(d), e.updateMatrixWorld()), e.near = y.clamp((i.length() - u) * .3, .05, 1), e.updateProjectionMatrix(), this.light(i), this.paused || (this.sky.rotation.y += t * .006), this.controls.idleSpin = this.paused ? 0 : .01, this.air) {
      this.air.update(i), this.air.group.visible = i.length() > this.airTop;
      const r = i.length() - h;
      this.air.fade.value = y.smoothstep(r, h * .1, h * .3)
    }
    if (this.cull(i), this.factsIn -= t, this.factsIn <= 0 && this.planet) {
      this.factsIn = .2;
      const r = this.planet.map,
        c = nt(r, n.x, n.y, n.z),
        g = at(r, n.x, n.y, n.z),
        S = this.planet.stats.metresPerVoxel,
        w = 180 / Math.PI,
        N = c * S / (c < 0 ? 1.8 : 3);
      this.events.onFacts({
        lat: Math.asin(y.clamp(n.y, -1, 1)) * w,
        lon: Math.atan2(n.x, n.z) * w,
        ground: it[g],
        height: g === rt.Sea ? Math.min(0, N) : N,
        altitude: (i.length() - h) * S / 1e3
      })
    }
  }
  light(t) {
    const e = t.clone().normalize(),
      s = e.dot(k),
      n = y.smoothstep(s, -.15, .35),
      a = t.length() - h,
      i = 1 - y.smoothstep(a, h * .06, h * .4),
      u = this.low.sky.clone().lerp(Ut, y.smoothstep(s, .08, .5));
    this.skyColour.set("#000000").lerp(u, i * n), this.stage.scene.background = this.skyColour, this.fog.color.copy(this.skyColour);
    const d = y.lerp(h * 6, h * 1.5, i);
    this.fog.near = d * .3, this.fog.far = i > .01 ? d : 1e6, this.skyLight.position.copy(e), this.skyLight.intensity = (1.15 - .5 * this.daylight) * y.smoothstep(s, -.12, .08)
  }
  cull(t) {
    const e = t.length(),
      s = h - 1,
      n = Math.acos(Math.min(1, s / e)),
      a = new b,
      i = (u, d) => {
        for (const r of u) {
          a.copy(r.centre), d && a.applyAxisAngle(new b(0, 1, 0), d);
          const c = a.length(),
            g = a.angleTo(t),
            S = n + Math.acos(Math.min(1, s / (c + r.radius))) + Math.asin(Math.min(1, r.radius / Math.max(c, 1)));
          r.mesh.visible = g <= S
        }
      };
    i(this.meshes, 0), i(this.clouds, this.sky.rotation.y)
  }
  dispose() {
    this.stopFrame(), this.cancel(), this.controls.dispose();
    for (const t of this.owned) t.dispose();
    for (const t of this.materials) t.dispose();
    this.stage.scene.remove(this.land, this.sky)
  }
}
const V = (o, t, e) => `${Math.abs(o).toFixed(1)}° ${o>=0?t:e}`,
  $ = o => o >= 1e6 ? `${(o/1e6).toFixed(1)} million` : Math.round(o).toLocaleString("en-GB"),
  Vt = [{
    keys: ["drag"],
    does: "Turn the planet"
  }, {
    keys: ["scroll"],
    does: "Come down, go up"
  }, {
    keys: ["rdrag", "or", "Shift"],
    does: "Tilt"
  }, {
    keys: ["D", "U"],
    does: "Down, up"
  }, {
    keys: ["Space"],
    does: "Pause"
  }];

function Kt() {
  const o = v.useRef(null),
    [t, e] = v.useState(null),
    [s, n] = v.useState(null),
    [a, i] = v.useState(null),
    [u, d] = v.useState(!1),
    [r, c] = v.useState(!1),
    [g, S] = v.useState(!1),
    {
      mount: w,
      error: N
    } = St({
      bloom: {
        strength: .12,
        radius: .4,
        threshold: 1.6
      },
      fov: 40,
      maxPixelRatio: Pt
    }, x => {
      const f = new jt(x, {
        onMade: e,
        onFacts: n,
        onInput: () => S(!0),
        onError: i,
        onDown: d
      });
      return o.current = f, () => {
        f.dispose(), o.current = null
      }
    });
  v.useEffect(() => {
    o.current && (o.current.paused = r)
  }, [r, t]), v.useEffect(() => {
    const x = f => {
      if (f.target instanceof HTMLInputElement) return;
      const T = o.current;
      T && (f.key === " " ? (f.preventDefault(), c(q => !q)) : f.key === "d" || f.key === "u" ? T.goDown(!T.isDown) : f.key === "+" || f.key === "=" ? T.zoom(.8) : f.key === "-" && T.zoom(1.25))
    };
    return addEventListener("keydown", x), () => removeEventListener("keydown", x)
  }, []);
  const X = a ?? N;
  return M.jsx(xt, {
    slug: "green-voxel",
    stage: w,
    error: X,
    loading: t ? null : "Building the planet in voxels",
    controls: Vt,
    touched: g,
    info: M.jsx(Lt, {
      swatch: "#5c9a3c",
      name: s ? s.ground : "This Green Earth",
      epithet: s ? `${V(s.lat,"N","S")} · ${V(s.lon,"E","W")}` : "In voxels",
      about: M.jsxs(M.Fragment, {
        children: ["The front page’s planet made small: its seas, forests, rivers and hills in ", t ? $(t.voxels) : "millions of", " voxels, a tree for every patch of canopy", L ? "." : ", the clouds in voxels too."]
      }),
      facts: [
        ["Ground", s ? `${Math.round(s.height).toLocaleString("en-GB")} m` : "…"],
        ["Altitude", s ? s.altitude >= 10 ? `${Math.round(s.altitude).toLocaleString("en-GB")} km` : `${s.altitude.toFixed(1)} km` : "…"],
        ["A voxel", t ? `${Math.round(t.metresPerVoxel)} m` : "…"],
        ["Trees", t ? $(t.trees) : "…"]
      ]
    }),
    dockLabel: "This Green Voxel",
    dock: M.jsxs(M.Fragment, {
      children: [M.jsx(vt, {
        solid: !0,
        icon: M.jsx(kt, {
          d: u ? G.rise : G.fall
        }),
        label: u ? "Up to space" : "To the ground",
        tip: u ? "Up to space · U" : "Down to the ground · D",
        onClick: () => {
          var x;
          return (x = o.current) == null ? void 0 : x.goDown(!u)
        },
        disabled: !t
      }), M.jsx(bt, {}), M.jsx(Dt, {
        paused: r,
        onToggle: () => c(x => !x)
      })]
    })
  })
}
export {
  Kt as
  default
};