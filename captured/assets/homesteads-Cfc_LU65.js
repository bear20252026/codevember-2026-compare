const __vite__mapDeps = (i, m = __vite__mapDeps, d = (m.f || (m.f = ["assets/trace-bXEyNT3K.js", "assets/codevember-DZnWM2p0.js", "assets/codevember-BYR8F-_s.css", "assets/path-trace-uVngd3iX.js", "assets/three.module-DuJ7aB0h.js", "assets/MeshBVH-CMp-pX4V.js", "assets/data-url-C7upSYRT.js"]))) => i.map(i => d[i]);
var vs = Object.defineProperty;
var bs = (i, s, a) => s in i ? vs(i, s, {
  enumerable: !0,
  configurable: !0,
  writable: !0,
  value: a
}) : i[s] = a;
var u = (i, s, a) => bs(i, typeof s != "symbol" ? s + "" : s, a);
import {
  cU as js,
  cr as Ss,
  cs as _s,
  cX as Ls,
  bf as Ns,
  i as ss,
  c as A,
  X as ns,
  y as ts,
  a3 as Ts,
  cY as Ps,
  cZ as Cs,
  m as es,
  z as Is,
  aM as rs,
  aY as Es,
  C as j,
  aJ as As,
  be as I,
  W as zs,
  a6 as W,
  c_ as Z,
  Q as hs,
  F as as,
  aL as cs,
  aQ as ls,
  aB as Fs,
  l as Rs,
  L as Ds,
  u as T,
  j as t,
  r as k,
  aV as Os,
  aW as Bs,
  cV as Hs,
  bb as ds,
  bc as J,
  b_ as us,
  c$ as Us,
  d0 as $s,
  b as Vs,
  s as is
} from "./codevember-DZnWM2p0.js";
import {
  V as Ks,
  O as Ws,
  d as Gs
} from "./OrbitControls-DcJEWO65.js";
import {
  i as Ys
} from "./device-BjAlnH9D.js";
import {
  T as Xs
} from "./trace-pill-DLFFPGr3.js";
import "./cloud-noise-7u1VXvl-.js";
import "./three.module-DuJ7aB0h.js";

function qs() {
  const i = new Worker(new URL("./homestead-diorama.worker-Cby-3bkH.js", import.meta.url), {
      type: "module"
    }),
    s = new Map;
  let a = 0;
  return i.onmessage = e => {
    const n = s.get(e.data.id);
    n && (s.delete(e.data.id), "error" in e.data ? n.reject(new Error(e.data.error)) : n.resolve(e.data.diorama))
  }, {
    make(e) {
      return new Promise((n, o) => {
        const h = a++;
        s.set(h, {
          resolve: n,
          reject: o
        });
        const c = {
          id: h,
          options: e
        };
        i.postMessage(c)
      })
    },
    dispose() {
      i.terminate(), s.clear()
    }
  }
}
const F = {
    distance: T(300),
    range: T(160)
  },
  G = [{
    name: "Dawn",
    at: .06
  }, {
    name: "Day",
    at: .38
  }, {
    name: "Dusk",
    at: .95
  }, {
    name: "Night",
    at: 1.35
  }],
  D = [{
    name: "Clear",
    cover: 0
  }, {
    name: "Fair",
    cover: .14
  }, {
    name: "Heavy",
    cover: .24
  }],
  N = Ys(),
  Zs = N ? 1.5 : 2,
  ys = "#1b1e27";

function Js(i) {
  const s = i.getTextureNode("output"),
    a = Gs(s, i.getViewZNode(), F.distance, F.range, 1),
    e = Fs(s, .5, .4, .92),
    n = es(ss(1), ss(.64), ts(.35, .95, Rs(Ds.sub(.5)).mul(1.35)));
  return as(a.rgb.add(e.rgb).mul(n), 1)
}
const L = (i, s, a) => {
    const e = Math.max(0, Math.min(1, (a - i) / (s - i)));
    return e * e * (3 - 2 * e)
  },
  U = T(0),
  ms = T(new j("#ffb060")),
  fs = T(new j("#bcd8e8")),
  P = T(1e5),
  z = T(0),
  Qs = T(new j("#ffc27a")),
  st = .9,
  tt = 1,
  et = 2.4,
  $ = typeof matchMedia < "u" && matchMedia("(prefers-reduced-motion: reduce)").matches,
  V = i => i < .5 ? 4 * i * i * i : 1 - Math.pow(-2 * i + 2, 3) / 2;

function at(i, s) {
  const a = i.size / 2,
    e = i.size * 2.1,
    [n, o, h] = i.focus,
    c = n - a,
    r = h - a,
    l = Math.hypot(c, r) > i.size * .08 ? Math.atan2(r, c) : Math.PI / 4,
    m = [
      [c, o + 3, r]
    ];
  for (let p = 0; p < 6; p++) {
    const y = p / 6 * Math.PI * 2;
    m.push([c + Math.cos(y) * 14, o + 1, r + Math.sin(y) * 14])
  }
  const x = (p, y) => {
    const w = Math.floor(p + a),
      S = Math.floor(y + a);
    return w < 0 || S < 0 || w >= i.size || S >= i.size ? -1e9 : i.tops[S * i.size + w]
  };
  let f = {
    score: 1 / 0,
    round: l + .45,
    up: 30
  };
  const v = s === void 0 ? Array.from({
    length: 24
  }, (p, y) => y / 24 * Math.PI * 2) : Array.from({
    length: 10
  }, (p, y) => s - .5 + y / 9 * 1.25);
  for (const p of v)
    for (const y of [24, 30, 38, 46]) {
      const w = y * Math.PI / 180,
        S = [Math.cos(w) * Math.cos(p), Math.sin(w), Math.cos(w) * Math.sin(p)];
      let _ = 0;
      for (const [Y, E, X] of m)
        for (let g = 2; g < e; g += 1.5) {
          const B = Y + S[0] * g,
            d = X + S[2] * g;
          if (Math.abs(B) > a || Math.abs(d) > a) break;
          const b = x(B, d) - (E + S[1] * g);
          b > 0 && (_ += Math.min(b, 6))
        }
      let C = p - (l + .45);
      C = Math.abs(Math.atan2(Math.sin(C), Math.cos(C)));
      const O = _ + C * (s === void 0 ? 6 : 1) + Math.abs(y - 30) * .8;
      O < f.score && (f = {
        score: O,
        round: p,
        up: y
      })
    }
  const M = f.up * Math.PI / 180;
  return new W(Math.cos(M) * Math.cos(f.round), Math.sin(M), Math.cos(M) * Math.sin(f.round)).multiplyScalar(e)
}
const ps = T(new j("#d8d8dc")),
  K = 9,
  it = N ? 0 : 8,
  gs = 46,
  R = !N && typeof navigator < "u" && !!navigator.gpu;
class ot {
  constructor(s, a) {
    u(this, "paused", !1);
    u(this, "maker", qs());
    u(this, "controls");
    u(this, "sun");
    u(this, "sky");
    u(this, "material");
    u(this, "clouds");
    u(this, "land", null);
    u(this, "smoke", null);
    u(this, "flies", null);
    u(this, "lampLights", []);
    u(this, "lit", 0);
    u(this, "diorama", null);
    u(this, "asked", 0);
    u(this, "time", -1);
    u(this, "timeTo", .38);
    u(this, "touched", !1);
    u(this, "stop");
    u(this, "matrix", new rs);
    u(this, "trace", null);
    u(this, "traced", R);
    u(this, "relightDue", !1);
    u(this, "seen", new rs);
    u(this, "phase", "still");
    u(this, "phaseFor", 0);
    u(this, "waiting", null);
    u(this, "timeLater", !1);
    u(this, "traceDue", !1);
    u(this, "glide", null);
    this.stage = s, this.on = a;
    const {
      scene: e,
      camera: n,
      canvas: o,
      renderer: h
    } = s;
    h.shadowMap.enabled = !0, h.shadowMap.type = js, n.near = 2, n.far = 4e3, n.position.set(260, 190, 300), n.updateProjectionMatrix(), this.sun = new Ss("#ffe3bd", 3.2), this.sun.castShadow = !0, this.sun.shadow.mapSize.setScalar(N ? 2048 : 4096);
    const c = this.sun.shadow.camera;
    c.left = c.bottom = -260, c.right = c.top = 260, c.near = 1, c.far = 1400, this.sun.shadow.bias = -4e-4, this.sun.shadow.normalBias = .3, this.sun.shadow.radius = 4, this.sky = new _s("#d2ddff", "#4a3e2c", 1.7), e.add(this.sun, this.sun.target, this.sky);
    for (let v = 0; v < it; v++) {
      const M = new Ls("#ffae58", 0, 34, 1.8);
      M.position.set(0, -1e4, 0), this.lampLights.push(M), e.add(M)
    }
    this.clouds = new Ks({
      size: 8,
      base: 20,
      top: 50,
      tops: new Float32Array(64)
    }, {
      cover: D[1].cover,
      rayleigh: .0017,
      mie: .0036
    }), this.clouds.mesh.visible = !1, e.add(this.clouds.mesh);
    const r = new Ns({
        roughness: .9,
        metalness: 0
      }),
      l = N ? ss(1) : this.clouds.shadow(A),
      m = ns("glow", "float"),
      x = ts(.6, .9, m),
      f = Ts(Ps.mul(1.2).add(A.x.mul(.31)).add(A.z.mul(.23))).mul(.18).add(1);
    r.colorNode = Cs().rgb.mul(es(.45, 1, l)), r.aoNode = ns("ao", "float"), r.emissiveNode = es(fs.mul(m).mul(.55).mul(f), ms.mul(U), x).add(Qs.mul(z).mul(ts(P.sub(2.2), P, A.y))), r.opacityNode = Is(A.y, P), r.alphaTest = .5, this.material = r, this.controls = new Ws(n, o), this.controls.enableDamping = !0, this.controls.dampingFactor = .08, this.controls.enablePan = !1, this.controls.minDistance = 40, this.controls.maxDistance = 900, this.controls.maxPolarAngle = Math.PI * .47, this.controls.autoRotate = !0, this.controls.autoRotateSpeed = .45, this.controls.addEventListener("start", () => {
      this.touched || this.on.input(), this.touched = !0, this.glide = null, this.controls.autoRotate = !1
    }), this.stop = s.onFrame(v => this.frame(v)), R && this.loadTrace()
  }
  async loadTrace() {
    const {
      HomesteadTrace: s
    } = await Es(async () => {
      const {
        HomesteadTrace: n
      } = await import("./trace-bXEyNT3K.js");
      return {
        HomesteadTrace: n
      }
    }, __vite__mapDeps([0, 1, 2, 3, 4, 5, 6])), a = this.stage.canvas.parentElement;
    if (!a || this.asked < 0) return;
    const e = await s.create(a, this.stage.camera, new j(ys), this.clouds.mesh, n => {
      var o, h;
      this.traced && ((h = (o = this.on).traced) == null || h.call(o, n))
    });
    if (e) {
      if (this.asked < 0) {
        e.dispose();
        return
      }
      this.trace = e, this.diorama && this.phase === "still" ? e.show(this.diorama, this.traceLight()) : this.diorama && (this.traceDue = !0), this.land && e.follow(this.land, [this.smoke, this.flies])
    }
  }
  picture() {
    return new Promise((s, a) => {
      const e = this.stage.onFrame(() => {
        e(), queueMicrotask(() => {
          var n;
          try {
            const o = this.stage.canvas,
              h = document.createElement("canvas");
            h.width = o.width, h.height = o.height;
            const c = h.getContext("2d");
            if (!c) throw new Error("No 2D canvas");
            c.drawImage(o, 0, 0);
            const r = (n = this.trace) == null ? void 0 : n.view;
            if (r && this.traced) {
              const l = Number(getComputedStyle(r.canvas).opacity);
              l > 0 && (c.globalAlpha = l, c.drawImage(r.canvas, 0, 0, h.width, h.height))
            }
            h.toBlob(l => l ? s(l) : a(new Error("No image")), "image/png")
          } catch (o) {
            a(o)
          }
        })
      })
    })
  }
  setTraced(s) {
    var a, e, n;
    this.traced = s && R, this.traced || ((a = this.trace) == null || a.frame(!0, this.stage.camera.position.distanceTo(this.controls.target)), (n = (e = this.on).traced) == null || n.call(e, null))
  }
  traceLight() {
    return {
      sun: this.sun,
      sky: this.sky,
      lamps: this.lampLights,
      lit: this.lit,
      glow: U.value,
      glowColour: ms.value
    }
  }
  show(s) {
    const a = ++this.asked;
    this.land && !$ && this.phase !== "melt" && this.phase !== "wait" && (this.phase = "melt", this.phaseFor = 0, this.smoke && (this.smoke.visible = !1), this.flies && (this.flies.visible = !1)), this.maker.make({
      seed: s,
      voxel: N ? .75 : .5
    }).then(e => {
      a === this.asked && (this.phase === "melt" ? this.waiting = e : this.arrive(e), this.on.made({
        plan: e.plan,
        ground: e.ground,
        stats: e.stats,
        size: e.size,
        voxel: e.voxel
      }))
    }).catch(e => {
      a === this.asked && this.on.failed(e instanceof Error ? e.message : String(e))
    })
  }
  arrive(s) {
    this.waiting = null, this.timeLater && (this.timeLater = !1, this.light(this.time = this.timeTo)), this.phase = $ ? "still" : "build", this.swap(s), !$ && (this.phaseFor = 0, P.value = -1, z.value = 1, this.smoke && (this.smoke.visible = !1), this.flies && (this.flies.visible = !1))
  }
  swap(s) {
    var p, y;
    const {
      scene: a,
      camera: e
    } = this.stage, n = !this.land;
    this.drop(), this.diorama = s;
    const o = new As;
    o.setAttribute("position", new I(s.mesh.positions, 3)), o.setAttribute("normal", new I(s.mesh.normals, 3)), o.setAttribute("color", new I(s.mesh.colours, 3)), o.setAttribute("ao", new I(s.mesh.ao, 1)), o.setAttribute("glow", new I(s.mesh.glow, 1)), o.setIndex(new I(s.mesh.index, 1)), o.computeBoundingSphere(), this.land = new zs(o, this.material), this.land.castShadow = !0, this.land.receiveShadow = !0, a.add(this.land);
    const h = s.size / 2,
      c = new W(0, s.focus[1] + 6, 0),
      r = e.position.clone().sub(this.controls.target),
      l = at(s, n ? void 0 : Math.atan2(r.z, r.x) + tt);
    n || $ ? (this.controls.target.copy(c), e.position.copy(c).add(l)) : this.glide = {
      target: [this.controls.target.clone(), c],
      from: [new Z().setFromVector3(e.position.clone().sub(this.controls.target)), new Z().setFromVector3(l)]
    }, this.controls.maxDistance = s.size * 3, this.controls.update();
    const m = this.sun.shadow.camera;
    m.left = m.bottom = -s.size * .86, m.right = m.top = s.size * .86, m.far = s.size * 4, m.updateProjectionMatrix(), this.sun.target.position.set(0, s.focus[1], 0);
    const x = 1 / s.voxel;
    this.clouds.setZoom(x), this.clouds.setCeiling(s.size * 1.3), this.clouds.setBounds({
      size: s.size,
      base: s.groundHigh / x + 34,
      top: s.groundHigh / x + 62,
      tops: Float32Array.from(s.tops, w => w / x),
      ground: s.groundLow / x
    }), this.clouds.mesh.visible = !N;
    const f = s.lights.length / 3;
    this.lit = Math.min(f, this.lampLights.length), this.lampLights.forEach((w, S) => {
      if (S >= this.lit) return w.position.set(0, -1e4, 0);
      const _ = Math.floor(S * f / this.lit) * 3;
      w.position.set(s.lights[_] - h, s.lights[_ + 1] + 1, s.lights[_ + 2] - h)
    }), this.light(this.time < 0 ? this.timeTo : this.time), this.phase === "still" ? (p = this.trace) == null || p.show(s, this.traceLight()) : this.traceDue = !0;
    const v = s.smokes.length / 3;
    if (v) {
      const w = new hs({
        transparent: !0
      });
      w.colorNode = as(ps, .3), w.depthWrite = !1, this.smoke = new cs(new ls(1, 1, 1), w, v * K), this.smoke.frustumCulled = !1, a.add(this.smoke)
    }
    const M = new hs;
    M.colorNode = as(2.4, 3, .9, 1), this.flies = new cs(new ls(.5, .5, .5), M, gs), this.flies.frustumCulled = !1, a.add(this.flies), (y = this.trace) == null || y.follow(this.land, [this.smoke, this.flies])
  }
  drop() {
    const {
      scene: s
    } = this.stage;
    for (const a of [this.land, this.smoke, this.flies]) a && (s.remove(a), a.geometry.dispose(), a !== this.land && a.material.dispose());
    this.land = this.smoke = this.flies = null
  }
  setCover(s) {
    this.clouds.look.cover = s
  }
  setTime(s) {
    this.time < 0 && this.light(this.time = s), this.timeTo = s, (this.phase === "melt" || this.phase === "wait") && (this.timeLater = !0)
  }
  glideTo(s) {
    const a = this.glide;
    if (!a) return;
    const [e, n] = a.from;
    let o = n.theta - e.theta;
    o = Math.atan2(Math.sin(o), Math.cos(o));
    const h = new Z(e.radius + (n.radius - e.radius) * s, e.phi + (n.phi - e.phi) * s, e.theta + o * s);
    this.controls.target.lerpVectors(a.target[0], a.target[1], s), this.stage.camera.position.setFromSpherical(h).add(this.controls.target), s >= 1 && (this.glide = null)
  }
  change(s) {
    var e, n;
    if (this.phase === "still") return;
    this.phaseFor += s;
    const a = (((e = this.diorama) == null ? void 0 : e.top) ?? 120) + 3;
    if (this.phase === "melt") {
      const o = Math.min(1, this.phaseFor / st);
      P.value = a + (-1 - a) * V(o), z.value = L(0, .25, o), this.clouds.setOpacity(1 - V(o)), o >= 1 && (this.phase = "wait", this.waiting && this.arrive(this.waiting))
    } else if (this.phase === "wait") P.value = -1, this.clouds.setOpacity(0), this.waiting && this.arrive(this.waiting);
    else {
      const o = Math.min(1, this.phaseFor / et);
      P.value = -1 + (a + 1) * V(o), this.glideTo(V(o)), z.value = 1 - L(.75, 1, o), this.clouds.setOpacity(L(.6, 1, o)), o >= 1 && (this.phase = "still", P.value = 1e5, z.value = 0, this.smoke && (this.smoke.visible = !0), this.flies && (this.flies.visible = !0), this.traceDue && this.diorama && (this.traceDue = !1, (n = this.trace) == null || n.show(this.diorama, this.traceLight())))
    }
  }
  light(s) {
    var w;
    this.relightDue = !0;
    const a = s > 1.08,
      e = 1 - L(1, 1.08, s),
      n = L(1.08, 1.3, s),
      o = L(1.02, 1.3, s),
      h = Math.min(s, 1),
      c = Math.max(0, Math.sin(Math.PI * h)),
      r = (5 + 56 * c) * Math.PI / 180,
      l = (h - .5) * 200 * Math.PI / 180,
      m = a ? new W(-.5, .72, .48).normalize() : new W(Math.cos(r) * Math.sin(l), Math.sin(r), -Math.cos(r) * Math.cos(l)),
      x = (((w = this.diorama) == null ? void 0 : w.size) ?? 300) * 1.6;
    this.sun.position.copy(m).multiplyScalar(x).add(this.sun.target.position);
    const f = L(.08, .75, c),
      v = new j(h < .5 ? "#ff9a78" : "#ff7436"),
      M = a ? new j("#9db6ff") : v.clone().lerp(new j("#fff1de"), f);
    this.sun.color.copy(M), this.sun.intensity = a ? .9 * n : (2 + 1.5 * L(0, .6, c)) * e, this.clouds.sun.value.copy(m), this.clouds.sunColour.value.set(M.r, M.g, M.b).multiplyScalar(a ? .4 * n : (1.1 + .4 * f) * e), this.sky.color.set(h < .5 ? "#8f96d6" : "#a088c0").lerp(new j("#d2ddff"), f).lerp(new j("#3c4c8c"), o), this.sky.groundColor.set("#3a3036").lerp(new j("#4a3e2c"), f).lerp(new j("#14161f"), o), this.sky.intensity = (1.45 + .3 * f) * (1 - .5 * o);
    const p = this.sky.color;
    this.clouds.skyColour.value.set(p.r, p.g, p.b).multiplyScalar((.25 + .12 * f) * (1 - .55 * o));
    const y = 1 - L(.25, .7, f);
    U.value = (3.2 + 1.2 * o) * y, this.lampLights.forEach((S, _) => {
      S.intensity = _ < this.lit ? (26 + 30 * o) * y : 0
    }), fs.value.set(h < .5 ? "#ffb89a" : "#ffa050").lerp(new j("#cfe6f4"), f * .9).multiplyScalar(.3 + .7 * f).lerp(new j("#3a4a78"), o), ps.value.set("#6a6470").lerp(new j("#dcdce0"), f).lerp(new j("#3a3c4a"), o)
  }
  frame(s) {
    const {
      camera: a
    } = this.stage;
    if (this.change(s), !this.timeLater && this.time >= 0 && Math.abs(this.timeTo - this.time) > 1e-4 && (this.time += (this.timeTo - this.time) * (1 - Math.exp(-s * 2.2)), this.light(this.time)), this.controls.autoRotate = !this.touched && !this.paused && !this.traced, !this.paused && !N && this.clouds.update(s), this.controls.update(s), this.clouds.setEye(a.position, a.near), this.trace && this.traced) {
      a.updateMatrixWorld();
      const c = Math.abs(this.timeTo - this.time) > .001 || this.phase !== "still",
        r = !a.matrixWorld.equals(this.seen) || c;
      this.seen.copy(a.matrixWorld), !c && this.relightDue && (this.relightDue = !1, this.trace.relight(this.traceLight())), this.trace.frame(r, a.position.distanceTo(this.controls.target))
    }
    F.distance.value = a.position.distanceTo(this.controls.target), F.range.value = F.distance.value * .55;
    const e = this.diorama;
    if (!e) return;
    const n = e.size / 2,
      o = performance.now() / 1e3,
      h = this.matrix;
    if (this.smoke) {
      const c = e.smokes.length / 3;
      for (let r = 0; r < c; r++)
        for (let l = 0; l < K; l++) {
          const m = (o * .16 + l / K + r * .37) % 1,
            x = (.9 + m * 2.2) * (1 - L(.7, 1, m));
          h.makeScale(x, x, x), h.setPosition(e.smokes[r * 3] - n + m * 9 + Math.sin(o + l * 2.1) * .8, e.smokes[r * 3 + 1] + m * 26, e.smokes[r * 3 + 2] - n + Math.cos(o * .8 + l) * .8), this.smoke.setMatrixAt(r * K + l, h)
        }
      this.smoke.instanceMatrix.needsUpdate = !0
    }
    if (this.flies) {
      const c = U.value > 1.2 ? 1 : 0;
      for (let r = 0; r < gs; r++) {
        const l = r * 2.399,
          m = 14 + r * 37 % 60,
          x = Math.sin(o * (1.4 + r % 5 * .3) + r) > .2 ? c : 0;
        h.makeScale(x, x, x), h.setPosition(e.focus[0] - n + Math.cos(l + o * .07) * m + Math.sin(o * .6 + r) * 3, e.focus[1] + 4 + r * 13 % 9 + Math.sin(o * .9 + r * 1.7) * 1.5, e.focus[2] - n + Math.sin(l + o * .07) * m + Math.cos(o * .5 + r) * 3), this.flies.setMatrixAt(r, h)
      }
      this.flies.instanceMatrix.needsUpdate = !0
    }
  }
  dispose() {
    var s;
    this.stop(), this.asked = -1, (s = this.trace) == null || s.dispose(), this.trace = null, this.drop(), this.material.dispose(), this.stage.scene.remove(this.clouds.mesh), this.clouds.dispose(), this.controls.dispose(), this.maker.dispose()
  }
}
const ks = ({
    r1: i,
    r2: s,
    n: a = 8
  }) => t.jsx("g", {
    className: "sky__rays",
    children: Array.from({
      length: a
    }, (e, n) => {
      const o = n / a * Math.PI * 2;
      return t.jsx("line", {
        x1: 10 + Math.cos(o) * i,
        y1: 10 + Math.sin(o) * i,
        x2: 10 + Math.cos(o) * s,
        y2: 10 + Math.sin(o) * s
      }, n)
    })
  }),
  ws = ({
    kind: i
  }) => t.jsxs("svg", {
    viewBox: "0 0 20 20",
    className: `sky sky--${i}`,
    "aria-hidden": "true",
    children: [t.jsx("defs", {
      children: t.jsx("clipPath", {
        id: `sky-above-${i}`,
        children: t.jsx("rect", {
          x: "0",
          y: "0",
          width: "20",
          height: "13.5"
        })
      })
    }), t.jsx("g", {
      className: "sky__rise",
      clipPath: `url(#sky-above-${i})`,
      children: t.jsxs("g", {
        transform: "translate(0 3.5)",
        children: [t.jsx(ks, {
          r1: 6,
          r2: 8.2,
          n: 10
        }), t.jsx("circle", {
          className: "sky__sun",
          cx: "10",
          cy: "10",
          r: "4.2"
        })]
      })
    }), t.jsx("line", {
      className: "sky__ground",
      x1: "2",
      y1: "14.5",
      x2: "18",
      y2: "14.5"
    }), t.jsx("line", {
      className: "sky__ground sky__ground--far",
      x1: "5",
      y1: "17",
      x2: "15",
      y2: "17"
    })]
  }),
  os = ({
    className: i = ""
  }) => t.jsxs("g", {
    className: `sky__sunny ${i}`,
    children: [t.jsx(ks, {
      r1: 5.8,
      r2: 8
    }), t.jsx("circle", {
      className: "sky__sun",
      cx: "10",
      cy: "10",
      r: "3.8"
    })]
  }),
  Q = "M5.5 15.5h9.2a3.3 3.3 0 0 0 .3-6.6 4.5 4.5 0 0 0-8.6-1A3.8 3.8 0 0 0 5.5 15.5z",
  nt = [t.jsx(ws, {
    kind: "dawn"
  }, "dawn"), t.jsx("svg", {
    viewBox: "0 0 20 20",
    className: "sky sky--day",
    "aria-hidden": "true",
    children: t.jsx(os, {})
  }, "day"), t.jsx(ws, {
    kind: "dusk"
  }, "dusk"), t.jsxs("svg", {
    viewBox: "0 0 20 20",
    className: "sky sky--night",
    "aria-hidden": "true",
    children: [t.jsx("path", {
      className: "sky__moon",
      d: "M13.8 13.9A6 6 0 0 1 8 3.4a6.4 6.4 0 1 0 8.4 8.6 6 6 0 0 1-2.6 1.9z"
    }), t.jsx("path", {
      className: "sky__star",
      d: "M15 2.6l.6 1.5 1.5.6-1.5.6-.6 1.5-.6-1.5-1.5-.6 1.5-.6z"
    }), t.jsx("circle", {
      className: "sky__star sky__star--2",
      cx: "17.4",
      cy: "9",
      r: "0.7"
    })]
  }, "night")],
  rt = [t.jsx("svg", {
    viewBox: "0 0 20 20",
    className: "sky sky--clear",
    "aria-hidden": "true",
    children: t.jsx(os, {})
  }, "clear"), t.jsxs("svg", {
    viewBox: "0 0 20 20",
    className: "sky sky--fair",
    "aria-hidden": "true",
    children: [t.jsx("g", {
      transform: "translate(3 -3) scale(0.78)",
      children: t.jsx(os, {})
    }), t.jsx("g", {
      className: "sky__drift",
      children: t.jsx("path", {
        className: "sky__cloud",
        d: Q,
        transform: "translate(-1.5 1.5)"
      })
    })]
  }, "fair"), t.jsxs("svg", {
    viewBox: "0 0 20 20",
    className: "sky sky--heavy",
    "aria-hidden": "true",
    children: [t.jsx("path", {
      className: "sky__cloud sky__cloud--back",
      d: Q,
      transform: "translate(3 -3.5) scale(0.85)"
    }), t.jsx("path", {
      className: "sky__cloud sky__cloud--dark",
      d: Q,
      transform: "translate(-1.5 1.5)"
    }), t.jsxs("g", {
      className: "sky__drops",
      children: [t.jsx("line", {
        x1: "7",
        y1: "18",
        x2: "6.4",
        y2: "19.6"
      }), t.jsx("line", {
        x1: "10.5",
        y1: "18",
        x2: "9.9",
        y2: "19.6"
      }), t.jsx("line", {
        x1: "14",
        y1: "18",
        x2: "13.4",
        y2: "19.6"
      })]
    })]
  }, "heavy")],
  ht = [{
    keys: ["drag"],
    does: "Turn"
  }, {
    keys: ["scroll"],
    does: "Come closer"
  }, {
    keys: ["R"],
    does: "Roll another homestead"
  }],
  ct = G.map(i => i.name),
  lt = D.map(i => i.name),
  dt = is(),
  ut = `${dt}?lat=0.9862&lon=154.8613&alt=2.1&tilt=-19.7&heading=-21.5&sun=150`,
  mt = "M10 2.8l1.7 5.5 5.5 1.7-5.5 1.7-1.7 5.5-1.7-5.5-5.5-1.7 5.5-1.7z",
  ft = "M10 3.5v9M6 8.5l4 4 4-4M4.5 15.5h11",
  pt = "M10 3.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13M3.5 10h13M10 3.5c-2 2-2.6 4.4-2.6 6.5s.6 4.5 2.6 6.5M10 3.5c2 2 2.6 4.4 2.6 6.5s-.6 4.5-2.6 6.5",
  gt = t.jsxs(t.Fragment, {
    children: [t.jsx("h3", {
      children: "How it’s made"
    }), t.jsxs("div", {
      className: "coach__cols",
      children: [t.jsxs("section", {
        children: [t.jsx("h4", {
          children: "From a number"
        }), t.jsx("p", {
          children: "The planet’s own homestead generator lays each one out from its number: the ground, the house by the water, the clearing, fields and paths, and a kit of 26 buildings. A worker builds it in half-metre voxels."
        })]
      }), t.jsxs("section", {
        children: [t.jsx("h4", {
          children: "Drawn live"
        }), t.jsx("p", {
          children: "three.js on WebGPU, its shaders in TSL: a sun with soft shadows, and the planet’s own cloud model marched through the air over the block."
        })]
      }), t.jsxs("section", {
        children: [t.jsx("h4", {
          children: "Path-traced"
        }), t.jsxs("p", {
          children: ["Hold still on a desktop and it’s traced, light bouncing for real, by", " ", t.jsx("a", {
            href: "https://github.com/gkjohnson/three-gpu-pathtracer",
            children: "three-gpu-pathtracer"
          }), ", then cleaned up by Open Image Denoise. The clouds, smoke and fireflies go on moving over it."]
        })]
      })]
    }), t.jsxs("p", {
      className: "coach__links",
      children: [t.jsx("a", {
        href: is("docs.html#/homesteads"),
        children: "The homestead docs"
      }), t.jsx("a", {
        href: is("docs.html#/path-tracer"),
        children: "Path-traced stills"
      })]
    }), t.jsxs("p", {
      className: "coach__credits",
      children: ["Path tracing by", " ", t.jsx("a", {
        href: "https://github.com/gkjohnson/three-gpu-pathtracer",
        children: "three-gpu-pathtracer"
      }), " ", "and", " ", t.jsx("a", {
        href: "https://github.com/gkjohnson/three-mesh-bvh",
        children: "three-mesh-bvh"
      }), ", both by ", t.jsx("a", {
        href: "https://github.com/gkjohnson",
        children: "Garrett Johnson"
      }), "; denoising by", " ", t.jsx("a", {
        href: "https://github.com/pissang/oidn-webgpu",
        children: "oidn-webgpu"
      }), " (", t.jsx("a", {
        href: "https://github.com/pissang",
        children: "pissang"
      }), "), on Intel’s Open Image Denoise; drawn with ", t.jsx("a", {
        href: "https://threejs.org",
        children: "three.js"
      }), "."]
    })]
  }),
  Ms = "codevember.homesteads.clouds";

function wt() {
  try {
    const i = D.findIndex(s => s.name === localStorage.getItem(Ms));
    if (i >= 0) return i
  } catch {}
  return 1
}
const xt = [.2, .4, .25, .15];

function yt(i) {
  let s = Math.random();
  for (let a = 0; a < i.length; a++)
    if ((s -= i[a]) < 0) return a;
  return i.length - 1
}
const kt = [
  [
    [10, 10]
  ],
  [
    [6.5, 6.5],
    [13.5, 13.5]
  ],
  [
    [6, 6],
    [10, 10],
    [14, 14]
  ],
  [
    [6.5, 6.5],
    [13.5, 6.5],
    [6.5, 13.5],
    [13.5, 13.5]
  ],
  [
    [6, 6],
    [14, 6],
    [10, 10],
    [6, 14],
    [14, 14]
  ],
  [
    [6.5, 5.5],
    [13.5, 5.5],
    [6.5, 10],
    [13.5, 10],
    [6.5, 14.5],
    [13.5, 14.5]
  ]
];

function Mt({
  seed: i,
  busy: s,
  onRoll: a
}) {
  const e = k.useRef(i),
    n = kt[i % 6];
  return t.jsxs("button", {
    type: "button",
    className: `roll${s?" is-busy":""}`,
    "data-tip": "Another homestead · R",
    onClick: a,
    children: [t.jsx("span", {
      className: "roll__die",
      "data-rolled": i !== e.current,
      children: t.jsxs("svg", {
        viewBox: "0 0 20 20",
        "aria-hidden": "true",
        children: [t.jsx("rect", {
          x: "1.5",
          y: "1.5",
          width: "17",
          height: "17",
          rx: "4.5"
        }), n.map(([o, h]) => t.jsx("circle", {
          cx: o,
          cy: h,
          r: "1.7"
        }, `${o},${h}`))]
      })
    }, i), t.jsx("span", {
      className: "roll__label",
      children: "Random homestead"
    })]
  })
}
const vt = {
  riverside: "Riverside smallholding",
  stilt: "Stilt house on the flood plain",
  terraces: "Hillside terraces",
  forestGarden: "Forest garden",
  stripFarm: "Farm of long strips",
  compound: "Family compound",
  keepers: "Forest keepers’ station"
};

function bt() {
  const i = new URLSearchParams(location.hash.split("?")[1] ?? "").get("time"),
    s = G.findIndex(a => a.name.toLowerCase() === i);
  return s >= 0 ? s : 1
}

function xs(i) {
  for (const s of $s) i.delete(s);
  Vs("homesteads", String(i))
}

function jt() {
  const i = new URLSearchParams(location.hash.split("?")[1] ?? "").get("seed"),
    s = Number(i);
  return i !== null && Number.isFinite(s) ? Math.abs(Math.floor(s)) : 1
}

function It() {
  const i = k.useRef(null),
    [s, a] = k.useState(jt),
    [e, n] = k.useState(null),
    [o, h] = k.useState(null),
    [c, r] = k.useState(bt),
    [l, m] = k.useState(wt),
    [x, f] = k.useState(!1),
    [v, M] = k.useState(!1),
    [p, y] = k.useState(R),
    [w, S] = k.useState(null),
    [_, C] = k.useState(!1),
    {
      mount: O,
      error: Y
    } = Os({
      background: ys,
      post: Js,
      maxPixelRatio: Zs
    }, d => {
      const b = new ot(d, {
        made: H => {
          n(H), h(null)
        },
        failed: h,
        input: () => f(!0),
        traced: S
      });
      return i.current = b, M(!0), () => {
        M(!1), b.dispose(), i.current = null
      }
    });
  k.useEffect(() => {
    if (!i.current) return;
    n(null), i.current.show(s);
    const d = new URLSearchParams(location.hash.split("?")[1] ?? "");
    d.set("seed", String(s)), xs(d)
  }, [s, v]), k.useEffect(() => {
    const d = new URLSearchParams(location.hash.split("?")[1] ?? "");
    d.set("time", G[c].name.toLowerCase()), xs(d)
  }, [c]), k.useEffect(() => {
    var d;
    (d = i.current) == null || d.setTime(G[c].at)
  }, [c, v]), k.useEffect(() => {
    var d;
    (d = i.current) == null || d.setCover(D[l].cover);
    try {
      localStorage.setItem(Ms, D[l].name)
    } catch {}
  }, [l, v]), k.useEffect(() => {
    var d;
    (d = i.current) == null || d.setTraced(p)
  }, [p, v]);
  const E = k.useCallback(() => {
      a(Math.floor(Math.random() * 1e5)), r(yt(xt)), f(!0)
    }, []),
    X = k.useCallback(() => {
      var d;
      (d = i.current) == null || d.picture().then(b => {
        const H = URL.createObjectURL(b),
          q = document.createElement("a");
        q.href = H, q.download = `homestead-${s}.png`, q.click(), setTimeout(() => URL.revokeObjectURL(H), 1e3)
      }).catch(b => console.warn("Homesteads: no picture", b))
    }, [s]);
  k.useEffect(() => {
    const d = b => {
      b.target instanceof HTMLInputElement || b.metaKey || b.ctrlKey || b.altKey || (b.key === "r" || b.key === "R") && E()
    };
    return addEventListener("keydown", d), () => removeEventListener("keydown", d)
  }, [E]);
  const g = e == null ? void 0 : e.plan,
    B = g ? `${g.household.adults+g.household.children} (${g.household.years} years here)` : "…";
  return t.jsx(Bs, {
    slug: "homesteads",
    stage: O,
    error: Y ?? o,
    loading: e ? null : `Clearing homestead ${s}`,
    hud: p && w ? t.jsx(Xs, {
      status: w,
      open: _,
      onToggle: () => C(d => !d)
    }) : null,
    controls: ht,
    touched: x,
    notesShut: !0,
    quiet: !0,
    coachMore: gt,
    info: t.jsx(Us, {
      id: s,
      swatch: "#e0b070",
      name: (g == null ? void 0 : g.name) ?? `Homestead ${s}`,
      epithet: g ? `${vt[g.character]} · No. ${s}` : "In the forest",
      about: g ? t.jsxs(t.Fragment, {
        children: [g.about, " They live by ", g.household.living, ". Laid out from its number alone, on ground made from the same number: every one is different."]
      }) : "A clearing in the forest, laid out from a number.",
      facts: [
        ["Cleared", g ? `${g.facts.clearedAcres.toFixed(1)} acres` : "…"],
        ["Tilled", g ? `${g.facts.tilledAcres.toFixed(1)} acres` : "…"],
        ["Buildings", g ? String(g.buildings.length) : "…"],
        ["People", B]
      ]
    }),
    split: !0,
    dockLabel: "Homesteads",
    dock: t.jsxs(t.Fragment, {
      children: [t.jsx(us, {
        label: "Time of day",
        options: ct,
        icons: nt,
        value: c,
        onChange: d => {
          r(d), f(!0)
        }
      }), t.jsx(Mt, {
        seed: s,
        busy: !e,
        onRoll: E
      }), !N && t.jsx(us, {
        label: "Clouds",
        options: lt,
        icons: rt,
        value: l,
        onChange: m
      }), R && t.jsx(ds, {
        className: "traced",
        icon: t.jsx(J, {
          d: mt
        }),
        tip: p ? "Path tracing when still · on" : "Path tracing when still · off",
        held: p,
        onClick: () => y(d => !d)
      })]
    }),
    asideLabel: "Share",
    aside: t.jsxs(t.Fragment, {
      children: [t.jsx(Hs, {}), t.jsx(ds, {
        icon: t.jsx(J, {
          d: ft
        }),
        tip: "Save the picture as it is now",
        onClick: X,
        disabled: !e
      }), t.jsx("a", {
        className: "ctl ctl--icon",
        href: ut,
        "aria-label": "Homesteads on the planet itself",
        "data-tip": "Homesteads on the planet itself",
        children: t.jsx(J, {
          d: pt
        })
      })]
    })
  })
}
export {
  It as
  default
};