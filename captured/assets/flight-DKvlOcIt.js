var G = Object.defineProperty;
var V = (h, t, s) => t in h ? G(h, t, {
  enumerable: !0,
  configurable: !0,
  writable: !0,
  value: s
}) : h[t] = s;
var a = (h, t, s) => V(h, typeof t != "symbol" ? t + "" : t, s);
import {
  a6 as m,
  C as I,
  cr as $,
  cs as H,
  bf as U,
  ae as W,
  W as j,
  b6 as X,
  u as q,
  Q as K,
  v as Y,
  aU as d,
  aJ as Z,
  be as J,
  r as y,
  aV as Q,
  j as f,
  aW as tt,
  b$ as st,
  bZ as A,
  dn as et,
  aX as it,
  dp as nt
} from "./codevember-DZnWM2p0.js";
import {
  i as ot
} from "./device-BjAlnH9D.js";
import {
  C as at
} from "./cloud-sea-BCK2p5ns.js";
import "./cloud-noise-7u1VXvl-.js";
const T = ot(),
  ht = 1,
  O = 0,
  rt = 15,
  E = 2.4,
  z = 14.2,
  P = 8.5,
  F = 2.3,
  D = 58,
  ct = 6,
  B = 3,
  lt = 4.5,
  ut = .03,
  pt = .35,
  dt = .5,
  C = 110,
  u = (h, t = 1) => new I(h).multiplyScalar(t),
  R = (h, t) => new m(Math.cos(h) * Math.sin(t), Math.sin(h), Math.cos(h) * Math.cos(t)),
  M = [{
    name: "Day",
    light: {
      sun: R(.85, -.7),
      sunColour: u("#fff1dc", 2.5),
      zenith: u("#2a67cc"),
      horizon: u("#a9cdf0"),
      under: u("#5c85b8"),
      skyLight: u("#a3bfe8", 1.05),
      bounce: u("#93a5c4", .75)
    }
  }, {
    name: "Dusk",
    light: {
      sun: R(.1, -.5),
      sunColour: u("#ff7436", 3.6),
      zenith: u("#27286b"),
      horizon: u("#e88a58"),
      under: u("#4b3b6a"),
      skyLight: u("#a088c0", .8),
      bounce: u("#a8627c", .5)
    }
  }, {
    name: "Night",
    stars: 1,
    light: {
      sun: R(.62, 2.3),
      sunColour: u("#b9c8ff", 1.25),
      zenith: u("#060a22"),
      horizon: u("#1d2a55"),
      under: u("#0a1030"),
      skyLight: u("#3a4a8c", .5),
      bounce: u("#1c2550", .4)
    }
  }, {
    name: "Dawn",
    light: {
      sun: R(.17, .55),
      sunColour: u("#ff9a78", 3.4),
      zenith: u("#2c4aa8"),
      horizon: u("#f4b79c"),
      under: u("#5a5788"),
      skyLight: u("#7f8fdc", .8),
      bounce: u("#a888b4", .5)
    }
  }],
  L = (() => {
    const h = typeof location > "u" ? NaN : Number(new URLSearchParams(location.search).get("time") ?? NaN);
    return h >= 0 && h < 4 ? Math.floor(h) : 0
  })(),
  ft = 4.5;

function gt() {
  const h = [0, 0, .62],
    t = [0, .02, -.5],
    s = [0, -.2, -.46],
    i = [.46, .08, -.5],
    n = [-.46, .08, -.5],
    e = [.05, -.03, -.5],
    o = [-.05, -.03, -.5],
    c = [h, e, i, h, n, o, h, t, e, h, o, t, h, s, e, h, o, s].flat(),
    l = new Z;
  return l.setAttribute("position", new J(new Float32Array(c), 3)), l.computeVertexNormals(), l
}
class mt {
  constructor(t, s) {
    a(this, "paused", !1);
    a(this, "stage");
    a(this, "cb");
    a(this, "sea");
    a(this, "plane");
    a(this, "sunLight");
    a(this, "skyLight");
    a(this, "rings", []);
    a(this, "ringGeometry");
    a(this, "owned", []);
    a(this, "removers", []);
    a(this, "stop");
    a(this, "at", new m(0, 7.2, 0));
    a(this, "before", new m(0, 7.2, 0));
    a(this, "yaw", .15);
    a(this, "pitch", 0);
    a(this, "roll", 0);
    a(this, "turn", 0);
    a(this, "speed", P);
    a(this, "steer", {
      x: 0,
      y: 0
    });
    a(this, "keys", new Set);
    a(this, "pointerOn", !1);
    a(this, "clock", 0);
    a(this, "count", 0);
    a(this, "lay", {
      at: new m,
      heading: 0
    });
    a(this, "seed", 12);
    a(this, "light");
    a(this, "from");
    a(this, "to");
    a(this, "turning", 1);
    a(this, "time", L);
    a(this, "starsFrom", 0);
    a(this, "boost", 0);
    a(this, "missedAt", -10);
    a(this, "factsIn", 0);
    a(this, "eye", new m);
    a(this, "fore", new m);
    a(this, "tmp", new m);
    a(this, "tmp2", new m);
    this.stage = t, this.cb = s;
    const {
      scene: i,
      camera: n,
      canvas: e
    } = t;
    i.background = new I("#000000"), n.near = .08, n.far = 1200, n.updateProjectionMatrix(), this.sea = new at({
      base: O,
      top: rt,
      steps: T ? 36 : 52,
      reach: T ? 120 : 160,
      sunSteps: T ? 3 : 4,
      detail: !T
    }), this.sea.onReady = () => s.onReady(), i.add(this.sea.sky, this.sea.clouds);
    const o = r => ({
      sun: r.sun.clone(),
      sunColour: r.sunColour.clone(),
      zenith: r.zenith.clone(),
      horizon: r.horizon.clone(),
      under: r.under.clone(),
      skyLight: r.skyLight.clone(),
      bounce: r.bounce.clone()
    });
    this.light = o(M[L].light), this.from = o(this.light), this.to = M[L].light, this.sunLight = new $("#ffffff", 1), this.skyLight = new H("#ffffff", "#ffffff", 1), i.add(this.sunLight, this.sunLight.target, this.skyLight);
    const c = new U({
        color: new I("#fffaf2"),
        roughness: .85,
        metalness: 0,
        side: W,
        flatShading: !0
      }),
      l = gt();
    this.owned.push(l, c), this.plane = new j(l, c), this.plane.scale.setScalar(.95), this.plane.rotation.order = "YXZ", i.add(this.plane), this.ringGeometry = new X(F, .065, 10, 96), this.owned.push(this.ringGeometry), this.lay.at.copy(this.at), this.lay.heading = this.yaw;
    for (let r = 0; r < ct; r++) this.rings.push(this.ring());
    this.rings.forEach((r, p) => this.string(r, p === 0 ? 26 : void 0)), this.sea.stars.value = M[L].stars ?? 0, this.applyLight(), this.place(1), this.listen(e), this.stop = t.onFrame(r => this.frame(r))
  }
  random() {
    return this.seed = this.seed * 1664525 + 1013904223 >>> 0, this.seed / 4294967296
  }
  ring() {
    const t = q(1),
      s = new K({
        transparent: !0
      });
    s.colorNode = Y(1, .78, .42).mul(t.mul(2.4).add(1.4)), s.opacityNode = t.min(1), this.owned.push(s);
    const i = new j(this.ringGeometry, s);
    return this.stage.scene.add(i), {
      mesh: i,
      at: new m,
      way: new m,
      taken: -1,
      glow: t
    }
  }
  string(t, s) {
    const i = this.lay;
    i.heading += (this.random() - .5) * .6;
    const n = s ?? (42 + this.random() * 16) * (1 + this.boost / 20),
      e = d.clamp(i.at.y + (this.random() - .5) * 3.4, E + 1.4, z - 2.5),
      o = this.tmp.set(Math.sin(i.heading), 0, Math.cos(i.heading)).multiplyScalar(n).add(i.at);
    o.y = e, t.way.copy(o).sub(i.at).normalize(), t.at.copy(o), i.at.copy(o), t.taken = -1, t.glow.value = 1, t.mesh.position.copy(t.at), t.mesh.scale.setScalar(1), t.mesh.lookAt(this.tmp2.copy(t.at).add(t.way))
  }
  restring() {
    this.lay.at.copy(this.at), this.lay.heading = this.yaw, this.rings.forEach((t, s) => this.string(t, s === 0 ? 30 : void 0))
  }
  setTime(t) {
    this.from = {
      sun: this.light.sun.clone(),
      sunColour: this.light.sunColour.clone(),
      zenith: this.light.zenith.clone(),
      horizon: this.light.horizon.clone(),
      under: this.light.under.clone(),
      skyLight: this.light.skyLight.clone(),
      bounce: this.light.bounce.clone()
    }, this.to = M[t].light, this.starsFrom = this.sea.stars.value, this.time = t, this.turning = 0, this.cb.onTime(t)
  }
  applyLight() {
    const t = this.light;
    this.sea.setLight(t), this.sunLight.color.copy(t.sunColour), this.sunLight.intensity = 1.5, this.skyLight.color.copy(t.skyLight), this.skyLight.groundColor.copy(t.bounce), this.skyLight.intensity = 2.4
  }
  moveLight(t) {
    if (this.turning >= 1) return;
    this.turning = Math.min(1, this.turning + t / ft);
    const s = d.smootherstep(this.turning, 0, 1),
      i = this.light,
      n = d.smoothstep(this.from.sun.angleTo(this.to.sun), .5, 1.1);
    this.sea.glare.value = 1 - n * Math.sin(Math.PI * s) ** .6, this.sea.stars.value = d.lerp(this.starsFrom, M[this.time].stars ?? 0, s), i.sun.copy(this.from.sun).lerp(this.to.sun, s).normalize();
    for (const e of ["sunColour", "zenith", "horizon", "under", "skyLight", "bounce"]) i[e].copy(this.from[e]).lerp(this.to[e], s);
    this.applyLight()
  }
  listen(t) {
    const s = (e, o, c) => {
        e.addEventListener(o, c), this.removers.push(() => e.removeEventListener(o, c))
      },
      i = e => {
        const o = t.getBoundingClientRect(),
          c = o.left + o.width / 2,
          l = o.top + o.height * .42,
          r = Math.min(o.width, o.height) * .42,
          p = g => Math.sign(g) * d.smoothstep(Math.abs(g), .05, 1);
        this.steer.x = p(d.clamp((e.clientX - c) / r, -1, 1)), this.steer.y = p(d.clamp((e.clientY - l) / r, -1, 1)), this.pointerOn = !0
      };
    s(t, "pointerdown", e => {
      t.setPointerCapture(e.pointerId), i(e)
    }), s(t, "pointermove", e => {
      (e.pointerType === "mouse" || e.buttons !== 0) && i(e)
    });
    const n = e => {
      e.pointerType === "mouse" && e.type === "pointerup" || (this.pointerOn = !1)
    };
    s(t, "pointerup", n), s(t, "pointercancel", n), s(t, "pointerleave", n), s(window, "keydown", e => {
      if (e.target instanceof HTMLInputElement) return;
      const o = e.key.toLowerCase();
      /^(arrow(left|right|up|down)|[wasd])$/.test(o) && (e.preventDefault(), this.keys.add(o))
    }), s(window, "keyup", e => this.keys.delete(e.key.toLowerCase())), s(window, "blur", () => this.keys.clear())
  }
  asked() {
    const t = (...e) => e.some(o => this.keys.has(o));
    let s = 0,
      i = 0;
    t("arrowleft", "a") && (s -= 1), t("arrowright", "d") && (s += 1), t("arrowup", "w") && (i += 1), t("arrowdown", "s") && (i -= 1);
    const n = s || i ? {
      x: s,
      y: i * .8
    } : this.pointerOn ? {
      x: this.steer.x,
      y: -this.steer.y
    } : null;
    if (n) {
      const e = this.next();
      if (!e) return n;
      const o = this.tmp.copy(e.at).sub(this.at),
        c = o.length(),
        l = 1 + this.boost / 14,
        r = o.dot(this.fore) / (c || 1),
        p = dt * (1 - d.smoothstep(c / l, 10, 34)) * d.smoothstep(r, .55, .9);
      if (p <= 0) return n;
      const g = this.towardsRing(1);
      return {
        x: d.lerp(n.x, g.x, p),
        y: d.lerp(n.y, g.y, p)
      }
    }
    return this.towardsRing(.55 + Math.min(.45, this.boost / 40))
  }
  towardsRing(t) {
    const s = this.next();
    if (!s) return {
      x: 0,
      y: 0
    };
    const i = this.tmp.copy(s.at).sub(this.at),
      n = Math.hypot(i.x, i.z) || 1;
    let e = Math.atan2(i.x, i.z) - this.yaw;
    e = Math.atan2(Math.sin(e), Math.cos(e));
    const o = Math.atan2(i.y, n) - this.pitch;
    return {
      x: d.clamp(-e * 1.6, -t, t),
      y: d.clamp(o * 2.2, -t, t)
    }
  }
  next() {
    let t = null,
      s = 1 / 0;
    for (const i of this.rings) {
      if (i.taken >= 0 || this.tmp2.copy(this.at).sub(i.at).dot(i.way) > 2) continue;
      const e = i.at.distanceToSquared(this.at);
      e < s && (s = e, t = i)
    }
    return t
  }
  fly(t) {
    const s = this.asked(),
      i = 1 - Math.exp(-t * 3.2),
      n = 1 + this.boost / 26;
    this.turn += (-s.x * .95 * n - this.turn) * i;
    let e = s.y * .5;
    this.at.y > z - 1.5 && (e = Math.min(e, (z - this.at.y) * .35)), this.at.y < E + 1.5 && (e = Math.max(e, (E - this.at.y) * .35 + .02)), this.pitch += (e - this.pitch) * (1 - Math.exp(-t * 2.4)), this.yaw += this.turn * t;
    const o = d.clamp(-this.turn * .95, -1.15, 1.15);
    this.roll += (o - this.roll) * (1 - Math.exp(-t * 4));
    const c = P - Math.sin(this.pitch) * 7;
    this.speed += (c - this.speed) * (1 - Math.exp(-t * 1.2)), this.before.copy(this.at), this.fore.set(Math.sin(this.yaw) * Math.cos(this.pitch), Math.sin(this.pitch), Math.cos(this.yaw) * Math.cos(this.pitch)), this.boost *= Math.exp(-t * ut), this.at.addScaledVector(this.fore, (this.speed + this.boost) * t)
  }
  place(t) {
    const s = this.stage.camera;
    this.fore.set(Math.sin(this.yaw) * Math.cos(this.pitch), Math.sin(this.pitch), Math.cos(this.yaw) * Math.cos(this.pitch));
    const i = Math.sin(this.clock * 2.3) * .02;
    this.plane.position.copy(this.at), this.plane.position.y += Math.sin(this.clock * 1.3) * .05, this.plane.rotation.set(-this.pitch + i, this.yaw, -this.roll);
    const n = this.tmp.set(Math.sin(this.yaw) * Math.cos(this.pitch * .5), Math.sin(this.pitch * .5), Math.cos(this.yaw) * Math.cos(this.pitch * .5)),
      e = this.tmp2.copy(this.at).addScaledVector(n, -3.3 - Math.min(this.boost, 16) * .05).add(new m(0, .95, 0));
    this.eye.lerp(e, t), s.position.copy(this.eye);
    const o = D + Math.min(this.boost, 22) * .75;
    Math.abs(s.fov - o) > .01 && (s.fov = o, s.updateProjectionMatrix()), s.up.set(0, 1, 0).applyAxisAngle(this.fore, -this.roll * .3), s.lookAt(this.tmp.copy(this.at).addScaledVector(this.fore, 5))
  }
  thread(t) {
    let s = !0;
    for (const n of this.rings) {
      if (n.taken >= 0) {
        n.taken += t;
        const c = Math.min(1, n.taken / .7);
        n.mesh.scale.setScalar(1 + c * 1.6), n.glow.value = (1 - c) * 3, c >= 1 && this.string(n);
        continue
      }
      const e = this.tmp.copy(this.before).sub(n.at).dot(n.way),
        o = this.tmp2.copy(this.at).sub(n.at).dot(n.way);
      if (e < 0 && o >= 0) {
        const c = e / (e - o),
          l = this.tmp.copy(this.before).lerp(this.at, c).sub(n.at);
        if (l.length() < F * 1.2) {
          n.taken = 0, this.count++, this.boost += lt, this.cb.onRing(this.count), this.count % B === 0 && this.setTime((this.time + 1) % M.length);
          continue
        }
        if (l.length() < 16) {
          this.missed(), this.string(n);
          continue
        }
      }
      o > 30 && (this.missed(), this.string(n)), n.at.distanceTo(this.at) < 190 * (1 + this.boost / 20) * 2 && (s = !1)
    }
    s && this.restring();
    const i = this.next();
    for (const n of this.rings) {
      if (n.taken >= 0) continue;
      const e = n === i ? 1 + .35 * Math.sin(this.clock * 4) : .55;
      n.glow.value += (e - n.glow.value) * Math.min(1, t * 6)
    }
    return i
  }
  missed() {
    this.clock - this.missedAt < 2 || (this.missedAt = this.clock, this.boost *= pt, this.count !== 0 && (this.count = 0, this.cb.onRing(0)))
  }
  mark(t) {
    if (!t) return;
    const s = this.stage.camera,
      i = this.stage.canvas,
      n = i.clientWidth,
      e = i.clientHeight,
      o = this.tmp.copy(t.at).applyMatrix4(s.matrixWorldInverse),
      c = o.z > 0;
    o.applyMatrix4(s.projectionMatrix);
    let l = o.x,
      r = o.y;
    c && (l = -l, r = -r);
    const p = .86,
      g = c || Math.abs(l) > p || Math.abs(r) > p;
    if (g) {
      const S = p / Math.max(Math.abs(l), Math.abs(r), .001),
        v = c ? Math.max(S, 1e3) : S;
      l = d.clamp(l * v, -p, p), r = d.clamp(r * v, -p, p)
    }
    this.cb.onMarker({
      x: (l * .5 + .5) * n,
      y: (-r * .5 + .5) * e,
      off: g,
      angle: Math.atan2(-r, l),
      distance: t.at.distanceTo(this.at) * C
    })
  }
  frame(t) {
    const s = this.paused ? 0 : t;
    this.clock += s, this.moveLight(t), s > 0 && this.fly(s), this.place(s > 0 ? 1 - Math.exp(-s * 5) : 0);
    const i = this.thread(s);
    this.stage.camera.updateMatrixWorld(), this.mark(i), this.sunLight.position.copy(this.at).addScaledVector(this.light.sun, 50), this.sunLight.target.position.copy(this.at), this.sea.update(s, this.stage.camera.position, this.stage.camera.far), this.factsIn -= t, this.factsIn <= 0 && (this.factsIn = .2, this.cb.onFacts({
      height: (this.at.y - O) * C,
      speed: (this.speed + this.boost) * C * 3.6 * .02,
      rings: this.count
    }))
  }
  dispose() {
    this.stop();
    for (const t of this.removers) t();
    this.sea.dispose();
    for (const t of this.owned) t.dispose()
  }
}
const _ = (h, t) => (Math.round(h / t) * t).toLocaleString("en-GB"),
  yt = [{
    keys: ["move"],
    touch: ["swipe"],
    does: "Steer"
  }, {
    keys: [],
    art: f.jsx("svg", {
      className: "glyph glyph--ring",
      viewBox: "0 0 28 28",
      children: f.jsx("circle", {
        cx: "14",
        cy: "14",
        r: "10"
      })
    }),
    does: "Thread a ring for a boost"
  }, {
    keys: ["Space"],
    does: "Pause"
  }],
  wt = M.map(h => h.name);

function St() {
  const h = y.useRef(null),
    t = y.useRef(null),
    [s, i] = y.useState(!1),
    [n, e] = y.useState(null),
    [o, c] = y.useState(0),
    [l, r] = y.useState(L),
    [p, g] = y.useState(!1),
    {
      mount: S,
      error: v
    } = Q({
      bloom: {
        strength: .3,
        radius: .6,
        threshold: 1.5
      },
      fov: D,
      far: 1200,
      maxPixelRatio: ht
    }, b => {
      const k = new mt(b, {
        onReady: () => i(!0),
        onFacts: e,
        onRing: c,
        onTime: r,
        onMarker: w => {
          const x = t.current;
          if (!x) return;
          x.style.transform = `translate(${w.x}px, ${w.y}px)`, x.classList.toggle("is-off", w.off), x.style.setProperty("--turn", `${w.angle}rad`);
          const N = x.lastElementChild;
          N && (N.textContent = `${_(w.distance,10)} m`)
        }
      });
      return h.current = k, () => {
        k.dispose(), h.current = null
      }
    });
  return y.useEffect(() => {
    h.current && (h.current.paused = p)
  }, [p, s]), y.useEffect(() => {
    const b = k => {
      k.target instanceof HTMLInputElement || k.key === " " && (k.preventDefault(), g(w => !w))
    };
    return addEventListener("keydown", b), () => removeEventListener("keydown", b)
  }, []), f.jsx(tt, {
    slug: "flight",
    stage: S,
    error: v,
    loading: s ? null : "Raising the clouds",
    hud: f.jsx(nt, {
      n: o,
      unit: ["ring", "rings"],
      run: B
    }),
    controls: yt,
    coachFoot: "Three rings in a row and the day moves on",
    quiet: !0,
    dockLabel: "Cloud flight",
    dock: f.jsxs(f.Fragment, {
      children: [f.jsx(st, {
        items: [
          ["Height", n ? `${_(n.height,10)} m` : "…"],
          ["Speed", n ? `${Math.round(n.speed)} km/h` : "…"]
        ]
      }), f.jsx(A, {}), f.jsx(et, {
        label: "Time of day",
        steps: wt,
        at: l
      }), f.jsx(A, {}), f.jsx(it, {
        paused: p,
        onToggle: () => g(b => !b)
      })]
    }),
    children: f.jsxs("div", {
      className: "flight__marker",
      ref: t,
      "aria-hidden": "true",
      children: [f.jsxs("svg", {
        viewBox: "0 0 28 28",
        children: [f.jsx("circle", {
          cx: "14",
          cy: "14",
          r: "9",
          className: "flight__ring"
        }), f.jsx("path", {
          d: "M22 14l-5-4v8z",
          className: "flight__arrow"
        })]
      }), f.jsx("span", {})]
    })
  })
}
export {
  St as
  default
};