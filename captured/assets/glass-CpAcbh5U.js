var de = Object.defineProperty;
var me = (t, e, i) => e in t ? de(t, e, {
  enumerable: !0,
  configurable: !0,
  writable: !0,
  value: i
}) : t[e] = i;
var n = (t, e, i) => me(t, typeof e != "symbol" ? e + "" : e, i);
import {
  ds as ue,
  dB as fe,
  C as D,
  dC as pe,
  a6 as x,
  dD as ke,
  cr as J,
  dE as ge,
  r as M,
  aV as ye,
  b as we,
  dF as T,
  j as m,
  aW as be,
  bb as j,
  bc as I,
  bd as O,
  bZ as ve,
  c$ as Se
} from "./codevember-DZnWM2p0.js";
import {
  i as oe
} from "./device-BjAlnH9D.js";
import {
  c as xe
} from "./surface-maker-Ckf5nmvY.js";
const Me = t => {
    let e = t * 2654435761 >>> 0 || 1;
    return () => {
      e = e + 1831565813 >>> 0;
      let i = e;
      return i = Math.imul(i ^ i >>> 15, i | 1), i ^= i + Math.imul(i ^ i >>> 7, i | 61), ((i ^ i >>> 14) >>> 0) / 4294967296
    }
  },
  $ = ["magma", "water", "ink", "mercury", "acid", "honey", "oil"],
  Q = {
    magma: 3,
    water: 3,
    ink: 2,
    mercury: 1.5,
    acid: 1.5,
    honey: 1,
    oil: 1
  },
  Fe = [
    ["mercury", "water"],
    ["water", "oil"],
    ["mercury", "magma"],
    ["honey", "water"],
    ["honey", "oil"],
    ["acid", "ink"],
    ["acid", "oil"],
    ["mercury", "honey", "oil"],
    ["mercury", "water", "oil"],
    ["honey", "water", "oil"],
    ["mercury", "acid", "ink"],
    ["honey", "acid", "oil"]
  ],
  Ce = {
    magma: "#ff6a24",
    water: "#2fb7d6",
    mercury: "#d9dee7",
    acid: "#8cff4a",
    honey: "#f0a22a",
    oil: "#3a3550"
  },
  Ee = {
    magma: "#5a1a10",
    water: "#0e3a5c",
    mercury: "#2a3446",
    acid: "#16401a",
    honey: "#4a2a0a",
    oil: "#241c3a"
  },
  Ne = {
    magma: "Molten rock in a shell of glass, crusting over as it cools and splitting open where it turns.",
    water: "A small sea sealed in glass. Shake it and the waves run round the hollow; it settles level whichever way it’s turned.",
    mercury: "Quicksilver: heavy, quick and bright, holding the room’s lights in its surface.",
    acid: "Something that glows, bubbles rising through it, lighting the glass green.",
    honey: "Thick, slow and warm. Turn the glass and it barely moves, then creeps back to level long after.",
    oil: "Black oil, a rainbow in its surface where the light lies on it."
  },
  Z = [{
    name: "Clear",
    tint: "#ffffff",
    absorb: [4, 8]
  }, {
    name: "Clear",
    tint: "#f4fbff",
    absorb: [3, 6]
  }, {
    name: "Sea glass",
    tint: "#9fe8d8",
    absorb: [.8, 1.6]
  }, {
    name: "Smoke",
    tint: "#9aa0aa",
    absorb: [.9, 1.6]
  }, {
    name: "Amber",
    tint: "#ffc77a",
    absorb: [.9, 1.8]
  }, {
    name: "Cobalt",
    tint: "#7fa4ff",
    absorb: [.8, 1.5]
  }, {
    name: "Rose",
    tint: "#ffb0c8",
    absorb: [1, 2]
  }, {
    name: "Uranium",
    tint: "#d8ff8a",
    absorb: [1, 2]
  }],
  ze = ["Vi", "Lu", "Sil", "Ae", "Cry", "O", "Thal", "Ne", "Ky", "Mer", "Ib", "Sol", "Fen", "Ar"],
  Te = ["tra", "me", "ri", "la", "so", "pha", "ne", "ca", "lo", "ve", "thy", "ra"],
  je = ["n", "a", "is", "on", "ae", "yx", "el", "ine", "us", "ia", "or"],
  K = t => t === "ink" ? "water" : t,
  Ie = {
    magma: 1,
    water: 1,
    acid: .9,
    honey: .85,
    mercury: .45,
    oil: .4
  },
  ee = [{
    name: "Mist",
    tint: "#f2f5f8",
    density: .9,
    fill: .5,
    swatch: "#e6ebf0"
  }, {
    name: "Soot",
    tint: "#5a5e66",
    density: 1.2,
    fill: .5,
    swatch: "#4a4e57"
  }, {
    name: "Violet smoke",
    tint: "#c7b2ff",
    density: .9,
    fill: .5,
    swatch: "#a88cff"
  }, {
    name: "Sea fog",
    tint: "#b5ecec",
    density: .85,
    fill: .5,
    swatch: "#7fd3d3"
  }],
  Ae = {
    name: "Ember smoke",
    tint: "#6a5a55",
    density: 1.1,
    glow: "#ff5a1c",
    swatch: "#ff6a24"
  },
  Re = {
    n: 0,
    name: "Merel",
    epithet: "Frosted glass · molten · ember smoke",
    about: "Molten rock in a shell of glass, crusting over as it cools and splitting open where it turns. Ember smoke settles over it.",
    look: {
      tint: "#ffb0c8",
      absorb: 1.03,
      ior: 1.57,
      dispersion: 1.38,
      roughness: .006,
      frost: 0,
      iridescence: 0,
      hollow: .795,
      layers: [{
        kind: "magma",
        share: .2
      }],
      core: .293,
      smoke: {
        tint: "#6a5a55",
        density: 1.1,
        fill: .8,
        glow: "#ff5a1c"
      }
    },
    crust: {
      kind: "barren",
      seed: 32879,
      faceSize: 96,
      hydrologySize: 24,
      landFraction: .56,
      relief: .0424,
      mountainHeight: 1997
    },
    core: {
      kind: "lava",
      seed: 50397,
      faceSize: 64,
      hydrologySize: 24,
      meshSize: 64,
      landFraction: .6,
      relief: .04
    },
    accent: "#5a1a10",
    glassName: "Frosted",
    swatch: "#ff6a24",
    caustics: 1,
    smokeName: "Ember smoke"
  },
  se = [9, 68, 11, 2159, 4, 3885, 2048, 1453, 1198, 2097, 1682, 1352, 785, 740, 2195, 290, 524, 3561, 2441, 120, 3873, 271, 458, 2063, 1556, 1372, 98, 2763, 1916, 3451, 2492, 573, 2104, 3278, 3542, 634];

function U(t) {
  return t === 0 ? structuredClone(Re) : t <= se.length ? {
    ...te(se[t - 1]),
    n: t
  } : te(t)
}

function te(t) {
  const e = Me(t * 97 + 13),
    i = d => d[Math.floor(e() * d.length)],
    s = (d, p) => d + (p - d) * e();
  let a;
  const o = t >= 1 && t <= $.length;
  if (o) a = [{
    kind: K($[t - 1]),
    share: s(.38, .6)
  }];
  else if (e() < .32) {
    const d = i(Fe),
      p = s(.42, .68) / d.length;
    a = d.map(g => ({
      kind: K(g),
      share: p * s(.7, 1.3)
    }))
  } else {
    const d = Object.values(Q).reduce((v, z) => v + z, 0);
    let p = e() * d,
      g = "water";
    for (const v of $)
      if (p -= Q[v], p <= 0) {
        g = K(v);
        break
      } a = [{
      kind: g,
      share: s(.22, .68)
    }]
  }
  const l = a[a.length - 1].kind,
    u = t === 1 || t === 2 ? Z[0] : i(Z),
    y = t === 11 ? "Crystal" : u.name,
    w = e() < .18,
    h = w ? s(.18, .32) : s(0, .05),
    f = s(.74, .86),
    b = !o && e() < .3,
    A = i(["magma", "ink", "acid", "mercury"].filter(d => d !== a[0].kind)),
    P = A !== "ink" ? A : a[0].kind === "mercury" ? "magma" : "mercury",
    F = t === 8 || !o && !b && e() < .28 ? {
      kind: P,
      radius: s(.2, .3)
    } : void 0;
  if (F) {
    const d = a.reduce((g, v) => g + v.share, 0),
      p = s(.3, .46);
    if (d > p)
      for (const g of a) g.share *= p / d
  }
  const c = b ? s(.26, .36) : void 0,
    r = e();
  (t === 2 || t === 3 || r < .22 || r > .7 && l !== "honey") && (e(), e());
  const k = {
    tint: u.tint,
    absorb: s(...u.absorb),
    ior: s(1.35, 1.75),
    dispersion: e() < .75 ? s(3, 9) : s(.5, 2),
    roughness: h,
    frost: !w && e() < .35 ? s(.15, .4) : 0,
    iridescence: e() < .16 ? s(.5, 1) : 0,
    hollow: f,
    layers: a,
    core: c,
    liquidCore: F
  };
  t === 11 && (k.layers[0].share = .54, Object.assign(k, {
    tint: "#eef5fa",
    absorb: 2.6,
    ior: 1.6,
    dispersion: 6.5,
    roughness: 0,
    frost: 0,
    iridescence: .2,
    ripple: .04,
    bubbles: .9,
    polish: 1
  }));
  const E = {
      kind: "barren",
      seed: Math.floor(e() * 1e5),
      faceSize: 96,
      hydrologySize: 24,
      landFraction: s(.3, .6),
      relief: t === 11 ? s(.005, .007) : s(.003, .045),
      mountainHeight: s(1200, 2400)
    },
    R = a.some(d => d.kind === "magma"),
    ne = b ? {
      kind: R ? "lava" : l === "water" ? "temperate" : "barren",
      seed: Math.floor(e() * 1e5),
      faceSize: 64,
      hydrologySize: 24,
      meshSize: 64,
      landFraction: .6,
      relief: .08
    } : null,
    ae = i(ze) + (e() < .6 ? i(Te) : "") + i(je),
    _ = e(),
    re = ee[Math.floor(e() * ee.length)],
    le = s(.3, .7),
    X = t === 12 || t > $.length && t !== 11 && _ < .55,
    N = X && (t === 12 || _ < .27);
  let S = null,
    B = null;
  if (X) {
    const p = !N && a.some(g => g.kind === "magma") ? Ae : re;
    if (k.smoke = {
        tint: p.tint,
        density: p.density,
        fill: le,
        glow: p.glow
      }, S = p.name, B = p.swatch, N) k.layers = [];
    else {
      const g = a.reduce((z, he) => z + he.share, 0),
        v = s(.14, .24);
      k.layers = a.map(z => ({
        ...z,
        share: z.share * v / g
      }))
    }
  }
  if (t !== 11) {
    const d = k.layers.reduce((g, v) => g + v.share, 0),
      p = Math.min(1.22, .76 / Math.max(d, .01));
    p > 1 && (k.layers = k.layers.map(g => ({
      ...g,
      share: g.share * p
    })))
  }
  const L = k.layers.map(d => d.kind),
    ce = {
      magma: "molten",
      water: "sea",
      mercury: "quicksilver",
      acid: "glowing",
      honey: "honeyed",
      oil: "oil"
    };
  let H = L.length > 1 ? `${y} glass · ${L.length===2?"two":"three"} liquids` : `${w?"Frosted":y} glass · ${ce[l]}`,
    G = Ne[l];
  L.length > 1 && (G = `${L.length===2?"Two":"Three"} liquids that won’t mix, the lighter floating on the heavier; the nearer two are in weight, the slower and higher their boundary rolls.`), N && S ? (H = `${w?"Frosted":y} glass · ${S.toLowerCase()}`, G = "Filled with smoke, heavy as dry-ice fog: it settles low, swings as the glass turns and churns when it’s shaken.") : S && (H += ` · ${S.toLowerCase()}`);
  const W = S && !N ? `${S} settles over it.` : F ? `At its heart, a ball of ${F.kind==="mercury"?"quicksilver":F.kind==="magma"?"magma":"glowing acid"} that heaves when shaken.` : b ? "A small world turns inside it." : null;
  return W && (G += ` ${W}`), {
    n: t,
    name: ae,
    epithet: H,
    about: G,
    look: k,
    crust: E,
    core: ne,
    accent: Ee[l],
    glassName: w ? "Frosted" : y,
    swatch: N && B ? B : Ce[l],
    caustics: N ? .7 : Ie[l],
    smokeName: S
  }
}
const V = oe(),
  Y = 5.6,
  Le = 1.15,
  Ge = V ? .55 : 2.3 / Y,
  De = 9 / Y,
  Oe = t => 1 - Math.pow(1 - t, 3),
  $e = t => 1 + (1.5 + 1) * Math.pow(t - 1, 3) + 1.5 * Math.pow(t - 1, 2);
class qe {
  constructor(e, i) {
    n(this, "stage");
    n(this, "events");
    n(this, "world", null);
    n(this, "recipe", null);
    n(this, "next", null);
    n(this, "grow", 1);
    n(this, "shrink", -1);
    n(this, "maker", xe(2));
    n(this, "made", new Map);
    n(this, "env");
    n(this, "ambient", new ue("#8090b0", .12));
    n(this, "sky", fe({
      value: new D("#0e3a5c")
    }));
    n(this, "skyGoal", new D("#0e3a5c"));
    n(this, "shadow", pe());
    n(this, "causticGoal", new D("#ffffff"));
    n(this, "stopFrame");
    n(this, "removers", []);
    n(this, "held", !1);
    n(this, "pending", new x);
    n(this, "spin", new x(.05, .18, 0));
    n(this, "idleFor", 0);
    n(this, "place", new x);
    n(this, "placeSpeed", new x);
    n(this, "push", new x);
    n(this, "lastPointer", {
      x: 0,
      y: 0
    });
    n(this, "fingers", new Map);
    n(this, "pinchSpan", 0);
    n(this, "zoomNow", 1);
    n(this, "zoomGoal", 1);
    n(this, "clock", 0);
    n(this, "shaking", 0);
    n(this, "shakeDir", 0);
    this.stage = e, this.events = i;
    const {
      scene: s,
      camera: a,
      renderer: o
    } = e;
    this.env = ke(o), s.environment = this.env, s.environmentIntensity = 1, s.add(this.sky.mesh, this.shadow.mesh);
    const l = new J("#fff3e6", 2);
    l.position.set(-3, 4, 3);
    const u = new J("#9cc4ff", 1.6);
    u.position.set(3, 1, -4), s.add(l, u, this.ambient), a.position.set(0, .35, this.framed()), a.lookAt(0, 0, 0), this.listen(e.canvas), this.stopFrame = e.onFrame(y => this.frame(y))
  }
  get current() {
    return this.recipe
  }
  show(e) {
    const i = U(e);
    this.make(i), this.world ? (this.next = i, this.shrink < 0 && (this.shrink = 0)) : this.build(i), this.make(U(e + 1))
  }
  shake() {
    var e;
    this.shaking = .9, (e = this.world) == null || e.kick(.75), this.shakeDir = Math.random() * Math.PI, this.spin.add(new x(Math.random() - .5, Math.random() - .5, Math.random() - .5).multiplyScalar(6)), this.idleFor = 0, this.events.onInput()
  }
  turnOver() {
    this.spin.set(4.2, this.spin.y * .3, 0), this.idleFor = 0, this.events.onInput()
  }
  zoom(e) {
    this.zoomGoal = Math.min(De, Math.max(Ge, this.zoomGoal * e))
  }
  framed() {
    const e = this.stage.camera.aspect || 1;
    return Y / Math.min(1, e) * (V ? Le : 1)
  }
  key(e) {
    return JSON.stringify(e)
  }
  surface(e) {
    const i = this.key(e);
    let s = this.made.get(i);
    if (!s && (s = this.maker.make(e), this.made.set(i, s), this.made.size > 12)) {
      const a = this.made.keys().next().value;
      this.made.delete(a)
    }
    return s
  }
  make(e) {
    this.surface(e.crust), e.core && this.surface(e.core)
  }
  build(e) {
    var a, o;
    (a = this.world) == null || a.group.removeFromParent(), (o = this.world) == null || o.dispose();
    const i = !/[?&]sim=0/.test(location.hash),
      s = new ge(e.look, i ? this.stage.renderer : void 0, {
        lite: V
      });
    if (s.spinner.quaternion.random(), s.spin.copy(this.spin), this.world = s, this.recipe = e, this.stage.scene.add(s.group), this.skyGoal.set(e.swatch), this.causticGoal.set(e.swatch).lerp(new D("#ffffff"), .12), this.shadow.strength.value = e.caustics, this.grow = 0, s.group.scale.setScalar(.001), this.surface(e.crust).then(l => {
        this.world === s && (s.setCrust(l), this.events.onReady(e.n, l.stats))
      }), e.core) {
      const l = e.core.kind === "lava";
      this.surface(e.core).then(u => {
        this.world === s && s.setCore(u, l)
      })
    }
  }
  frame(e) {
    var w;
    this.clock += e;
    const i = this.world;
    let s = 1;
    if (this.shrink >= 0) {
      if (this.shrink = Math.min(1, this.shrink + e / .35), s = 1 - Oe(this.shrink), this.shrink >= 1 && this.next) {
        const h = this.next;
        this.next = null, this.shrink = -1, this.build(h), s = .001
      }
    } else this.grow < 1 && (this.grow = Math.min(1, this.grow + e / .8), s = Math.max(.001, $e(this.grow)));
    if (this.held) {
      const h = this.pending.clone().divideScalar(Math.max(e, .004166666666666667));
      this.spin.lerp(h, 1 - Math.exp(-e * 30)), this.pending.set(0, 0, 0), this.idleFor = 0
    } else {
      this.idleFor += e;
      const h = new x(.04, .16, 0),
        f = this.idleFor > 2.5 ? .6 : .9;
      this.spin.lerp(h, 1 - Math.exp(-e * f))
    }
    const a = new x(0, Math.sin(this.clock * .8) * .04, 0);
    if (this.shaking > 0) {
      this.shaking = Math.max(0, this.shaking - e);
      const h = Math.min(1, this.shaking / .3);
      (w = this.world) == null || w.rattle(h, e);
      const f = this.shakeDir + this.clock * 3,
        b = Math.sin(this.clock * 24) * .2 * h;
      a.x += Math.cos(f) * b, a.y += Math.sin(this.clock * 17) * .1 * h, a.z += Math.sin(f) * b * .5
    }
    const o = a.sub(this.place).multiplyScalar(70);
    o.addScaledVector(this.placeSpeed, -5), this.push.copy(o), this.placeSpeed.addScaledVector(o, e), this.place.addScaledVector(this.placeSpeed, e), i && (i.spin.copy(this.spin), i.group.position.copy(this.place), i.group.scale.setScalar(s), i.update(e, this.push)), this.sky.tint.value.lerp(this.skyGoal, 1 - Math.exp(-e * 2)), this.shadow.caustic.value.lerp(this.causticGoal, 1 - Math.exp(-e * 2)), i && (this.shadow.clock.value = i.waveClock);
    const l = this.shadow.mesh;
    l.position.set(this.place.x, -1.32, this.place.z), l.scale.setScalar(1.25 * Math.max(.001, s)), this.shadow.shade.value = Math.max(0, 1 - (this.place.y + .04) * 1.5), this.zoomNow += (this.zoomGoal - this.zoomNow) * (1 - Math.exp(-e * 6));
    const u = this.framed() * this.zoomNow,
      y = this.stage.camera;
    y.position.set(0, u * .08, u), y.lookAt(0, -u * .055, 0)
  }
  listen(e) {
    const i = (o, l, u) => {
        e.addEventListener(o, l, u), this.removers.push(() => e.removeEventListener(o, l))
      },
      s = () => {
        const [o, l] = [...this.fingers.values()];
        return Math.hypot(o.x - l.x, o.y - l.y)
      };
    i("pointerdown", o => {
      o.button === 0 && (e.setPointerCapture(o.pointerId), this.fingers.set(o.pointerId, {
        x: o.clientX,
        y: o.clientY
      }), this.fingers.size === 2 ? (this.held = !1, this.pinchSpan = s()) : this.fingers.size === 1 && (this.held = !0, this.lastPointer = {
        x: o.clientX,
        y: o.clientY
      }), this.events.onInput())
    }), i("pointermove", o => {
      const l = this.fingers.get(o.pointerId);
      if (l && (l.x = o.clientX, l.y = o.clientY), this.fingers.size === 2) {
        const h = s();
        this.pinchSpan > 0 && h > 0 && this.zoom(this.pinchSpan / h), this.pinchSpan = h;
        return
      }
      if (!this.held) return;
      const u = o.clientX - this.lastPointer.x,
        y = o.clientY - this.lastPointer.y;
      this.lastPointer = {
        x: o.clientX,
        y: o.clientY
      };
      const w = 2.6 / Math.max(300, e.clientHeight) * this.zoomNow;
      this.pending.x += y * w, this.pending.y += u * w
    });
    const a = o => {
      this.fingers.delete(o.pointerId), this.held = !1, this.pinchSpan = 0
    };
    i("pointerup", a), i("pointercancel", a), i("wheel", o => {
      o.preventDefault(), this.zoom(Math.exp(o.deltaY * .0012)), this.events.onInput()
    }, {
      passive: !1
    })
  }
  dispose() {
    var e;
    this.stopFrame();
    for (const i of this.removers) i();
    (e = this.world) == null || e.dispose(), this.maker.dispose(), this.env.dispose(), this.sky.mesh.geometry.dispose(), this.shadow.dispose(), this.sky.mesh.material.dispose()
  }
}
const ie = () => {
    const t = /[?&]n=(-?\d+)/.exec(location.hash),
      e = t ? Number(t[1]) : 0;
    return Number.isFinite(e) && e >= 1 ? Math.floor(e) : 0
  },
  Pe = [{
    keys: ["drag"],
    does: "Turn the glass"
  }, {
    keys: ["scroll"],
    does: "Come closer"
  }, {
    keys: ["←", "→"],
    does: "Another world"
  }, {
    keys: ["Space"],
    does: "Shake"
  }, {
    keys: ["F"],
    does: "Turn it over"
  }, {
    keys: ["R"],
    does: "Any world"
  }],
  Be = m.jsxs(I, {
    children: [m.jsx("rect", {
      x: "4",
      y: "4",
      width: "12",
      height: "12",
      rx: "2.5"
    }), m.jsx("circle", {
      cx: "7.5",
      cy: "7.5",
      r: "0.9",
      className: "fill"
    }), m.jsx("circle", {
      cx: "12.5",
      cy: "12.5",
      r: "0.9",
      className: "fill"
    }), m.jsx("circle", {
      cx: "10",
      cy: "10",
      r: "0.9",
      className: "fill"
    })]
  });

function Ye() {
  const t = M.useRef(null),
    [e, i] = M.useState(ie),
    [s, a] = M.useState(null),
    [o, l] = M.useState(!1),
    u = M.useRef(e),
    {
      mount: y,
      error: w
    } = ye({
      bloom: {
        strength: .1,
        radius: .3,
        threshold: 2.2
      },
      fov: 34,
      maxPixelRatio: oe() ? 1.25 : 2
    }, c => {
      const r = new qe(c, {
        onReady: (k, C) => a({
          n: k,
          stats: C
        }),
        onInput: () => l(!0)
      });
      return r.show(u.current), t.current = r, () => {
        r.dispose(), t.current = null
      }
    }),
    h = M.useCallback(c => {
      var E;
      const r = Math.max(0, c);
      u.current = r, i(r), (E = t.current) == null || E.show(r);
      const k = /[?&]sim=0/.test(location.hash) ? "sim=0" : "",
        C = [r ? `n=${r}` : "", k].filter(Boolean).join("&");
      we("glass", C)
    }, []);
  M.useEffect(() => {
    const c = () => {
      const r = ie();
      r !== u.current && h(r)
    };
    return addEventListener("hashchange", c), () => removeEventListener("hashchange", c)
  }, [h]), M.useEffect(() => {
    const c = r => {
      var k, C, E, R;
      r.target instanceof HTMLInputElement || (r.key === "ArrowRight" ? h(u.current + 1) : r.key === "ArrowLeft" ? h(u.current - 1) : r.key === " " || r.key === "s" ? (r.preventDefault(), (k = t.current) == null || k.shake()) : r.key === "f" || r.key === "o" ? (C = t.current) == null || C.turnOver() : r.key === "r" ? h(8 + Math.floor(Math.random() * 99990)) : r.key === "+" || r.key === "=" ? (E = t.current) == null || E.zoom(.8) : r.key === "-" && ((R = t.current) == null || R.zoom(1.25)))
    };
    return addEventListener("keydown", c), () => removeEventListener("keydown", c)
  }, [h]);
  const f = U(e),
    b = s && s.n === e ? s.stats : null,
    q = [...f.look.layers].sort((c, r) => T[c.kind].density - T[r.kind].density),
    A = [f.smokeName, ...q.map(c => T[c.kind].name)].filter(Boolean).join(" on "),
    P = q.map(c => T[c.kind].density.toFixed(T[c.kind].density < 10 ? 2 : 1)).join(" / ") || "—",
    F = Math.round(f.look.layers.reduce((c, r) => c + r.share, 0) * 100);
  return m.jsx(be, {
    slug: "glass",
    stage: y,
    error: w,
    loading: b ? null : m.jsx(m.Fragment, {
      children: "Raising the glass’s mountains"
    }),
    controls: Pe,
    coachFoot: "Turn it and the liquid stays level",
    touched: o,
    info: m.jsx(Se, {
      id: e,
      swatch: f.swatch,
      name: f.name,
      epithet: f.epithet,
      about: f.about,
      facts: [
        ["Liquid", A],
        ["Density g/cm³", P],
        ["Filled", f.look.layers.length ? `${F}%` : "—"],
        ["Glass", f.glassName],
        ["Index", f.look.ior.toFixed(2)],
        ["Dispersion", f.look.dispersion.toFixed(1)],
        ["Highest", b ? `${Math.round(b.highest).toLocaleString("en-GB")} m` : "…"]
      ]
    }),
    dockLabel: "Glass worlds",
    dock: m.jsxs(m.Fragment, {
      children: [m.jsx(j, {
        icon: m.jsx(I, {
          d: O.prev
        }),
        tip: "The world before · ←",
        onClick: () => h(e - 1),
        disabled: e === 0
      }), m.jsxs("span", {
        className: "dock__count",
        children: [m.jsx("span", {
          className: "ctl__dot",
          style: {
            background: f.swatch
          }
        }), "No. ", e]
      }), m.jsx(j, {
        icon: m.jsx(I, {
          d: O.next
        }),
        tip: "The next world · →",
        onClick: () => h(e + 1)
      }), m.jsx(ve, {}), m.jsx(j, {
        solid: !0,
        icon: m.jsx(I, {
          d: O.shake
        }),
        label: "Shake",
        tip: "Shake · Space",
        onClick: () => {
          var c;
          return (c = t.current) == null ? void 0 : c.shake()
        }
      }), m.jsx(j, {
        solid: !0,
        icon: m.jsx(I, {
          d: O.turn
        }),
        label: "Turn over",
        tip: "Turn it over · F",
        onClick: () => {
          var c;
          return (c = t.current) == null ? void 0 : c.turnOver()
        }
      }), m.jsx(j, {
        solid: !0,
        icon: Be,
        label: "Any",
        tip: "Any world · R",
        onClick: () => h(8 + Math.floor(Math.random() * 99990))
      })]
    })
  })
}
export {
  Ye as
  default
};