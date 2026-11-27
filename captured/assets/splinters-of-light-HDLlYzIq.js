const __vite__mapDeps = (i, m = __vite__mapDeps, d = (m.f || (m.f = ["assets/panel-CxTzOoWH.js", "assets/post-BYBL58dV.js", "assets/codevember-DZnWM2p0.js", "assets/codevember-BYR8F-_s.css", "assets/webgpu-CSyF2qM9.js", "assets/rng-CXptGRYr.js", "assets/BufferGeometryUtils-CCLN_Tpk.js", "assets/three.module-DuJ7aB0h.js", "assets/lens-BuN8v8Zo.js", "assets/panel-CekO1Wok.js", "assets/values-BVj0PxuC.js", "assets/panel-BSmx9Qao.css"]))) => i.map(i => d[i]);
var O = Object.defineProperty;
var M = (o, e, i) => e in o ? O(o, e, {
  enumerable: !0,
  configurable: !0,
  writable: !0,
  value: i
}) : o[e] = i;
var c = (o, e, i) => M(o, typeof e != "symbol" ? e + "" : e, i);
import {
  a6 as y,
  aU as x,
  h as j,
  a as R,
  f as P,
  b as N,
  w as T,
  j as r,
  s as F,
  r as m,
  aV as _,
  aW as A,
  bb as C,
  bN as I,
  aY as Y
} from "./codevember-DZnWM2p0.js";
import {
  i as X
} from "./device-BjAlnH9D.js";
import {
  b as z,
  D,
  L as H,
  M as B
} from "./post-BYBL58dV.js";
import {
  P as U
} from "./resolution-DeMJQy0C.js";
import "./webgpu-CSyF2qM9.js";
import "./rng-CXptGRYr.js";
import "./BufferGeometryUtils-CCLN_Tpk.js";
import "./three.module-DuJ7aB0h.js";
import "./lens-BuN8v8Zo.js";
const W = 38,
  S = X(),
  k = S ? 1.5 : 2,
  V = 4,
  G = 24,
  K = .0012,
  q = .0016;
class Q {
  constructor(e, i, s) {
    c(this, "field");
    c(this, "rig");
    c(this, "post", new z(void 0, S ? 24 : 36));
    c(this, "focusPace", 3);
    c(this, "focusNow", 0);
    c(this, "dofOn", !0);
    c(this, "orbit", {
      turn: .35,
      tilt: .46,
      distance: 15
    });
    c(this, "wantOrbit", {
      ...this.orbit
    });
    c(this, "seed");
    c(this, "wheelLifts", !1);
    c(this, "resolution");
    c(this, "stage");
    c(this, "stops", []);
    c(this, "gone", !1);
    c(this, "ahead", new y);
    c(this, "toLamp", new y);
    this.stage = e, this.seed = s.seed;
    const {
      renderer: a,
      scene: l,
      camera: d,
      canvas: w
    } = e;
    this.field = new D(a, {
      seed: s.seed,
      count: 350,
      capacity: 480,
      halfSize: 10.5,
      gridDim: 56,
      mapSize: S ? 768 : 1536,
      blocks: 18,
      fewestBlocks: 10,
      blockHeight: 1.74
    }), this.lookAsChosen(), l.add(this.field.group), this.rig = new H({
      halfSize: this.field.halfSize
    }), this.rig.keepOff(() => this.field.field.blocks), this.resolution = new U(a, {
      adaptiveResolution: !0,
      pixelRatio: k,
      minPixelRatio: 1
    }, {
      byMean: !0
    }), this.drawPost(), d.near = .05, d.far = 80, d.updateProjectionMatrix(), this.placeCamera(1), this.listen(w);
    let g = this.rig.free;
    const p = new y;
    this.stops.push(e.onFrame((u, b) => {
      this.resolution.frame(), this.rig.update(u), this.rig.write(this.field.light), this.field.update(a, u, b), this.placeCamera(u, p), this.field.haze.follow(d), this.followFocus(u), this.rig.free !== g && (g = this.rig.free, i.onFree(g))
    })), this.field.warm(a).then(() => {
      this.gone || i.onReady()
    })
  }
  play() {
    this.rig.letGo()
  }
  lookAsChosen() {
    const {
      light: e,
      beams: i,
      haze: s,
      dust: a
    } = this.field;
    e.power.value = 1.6, i.strength.value = 1.43, s.height.value = .4, s.patchy.value = .31, s.patch.value = 2.1, s.stir.value = 1.8, a.size.value = .02
  }
  reseed(e) {
    this.field.reseed(e), this.seed = e
  }
  get bounces() {
    return this.field.beams.count.value
  }
  set bounces(e) {
    this.field.bounces = e
  }
  get dof() {
    return this.dofOn
  }
  set dof(e) {
    e !== this.dofOn && (this.dofOn = e, this.drawPost())
  }
  drawPost() {
    this.stage.setPost(e => this.post.node(e, this.field.haze, this.dofOn))
  }
  followFocus(e) {
    const {
      camera: i,
      renderer: s
    } = this.stage, a = this.field.light.at.value;
    i.getWorldDirection(this.ahead);
    const l = Math.max(.5, this.ahead.dot(this.toLamp.copy(a).sub(i.position)));
    this.focusNow = this.focusNow <= 0 ? l : x.damp(this.focusNow, l, this.focusPace, e), this.post.lens.focus.value = this.focusNow, this.post.lens.follow(i, s.domElement.height)
  }
  get exposure() {
    return this.stage.renderer.toneMappingExposure
  }
  set exposure(e) {
    this.stage.renderer.toneMappingExposure = e
  }
  placeCamera(e, i = new y) {
    const s = this.orbit,
      a = this.wantOrbit;
    s.turn = x.damp(s.turn, a.turn, 6, e), s.tilt = x.damp(s.tilt, a.tilt, 6, e), s.distance = x.damp(s.distance, a.distance, 6, e);
    const {
      camera: l
    } = this.stage, d = Math.cos(s.tilt) * s.distance;
    l.position.set(Math.sin(s.turn) * d, Math.sin(s.tilt) * s.distance, Math.cos(s.turn) * d), l.lookAt(i.set(0, 0, .3))
  }
  listen(e) {
    let i = !1,
      s = null,
      a = null;
    const l = new Map,
      d = t => {
        const h = e.getBoundingClientRect(),
          n = (t.clientX - h.left) / h.width * 2 - 1,
          v = -((t.clientY - h.top) / h.height) * 2 + 1,
          E = this.rig.pointAt(this.stage.camera, n, v);
        E && this.rig.aimAt(E.x, E.z)
      },
      w = (t, h) => {
        const n = this.wantOrbit;
        n.turn -= t * .005, n.tilt = x.clamp(n.tilt + h * .004, .22, 1.35)
      },
      g = t => {
        if (t.pointerType === "touch") {
          l.set(t.pointerId, {
            x: t.clientX,
            y: t.clientY
          }), l.size === 1 && d(t);
          return
        }
        s = {
          x: t.clientX,
          y: t.clientY
        }, i = !1, e.setPointerCapture(t.pointerId)
      },
      p = t => {
        if (t.pointerType === "touch") {
          const n = l.get(t.pointerId);
          if (!n) return;
          l.size >= 2 ? w((t.clientX - n.x) / 2, (t.clientY - n.y) / 2) : d(t), l.set(t.pointerId, {
            x: t.clientX,
            y: t.clientY
          });
          return
        }
        if (s) {
          const n = t.clientX - s.x,
            v = t.clientY - s.y;
          if (!i && Math.hypot(n, v) > 4 && (i = !0), i) {
            w(t.movementX, t.movementY);
            return
          }
        }
        const h = a;
        a = {
          x: t.clientX,
          y: t.clientY
        }, !(!h || h.x === t.clientX && h.y === t.clientY) && d(t)
      },
      u = t => {
        l.delete(t.pointerId), s && !i && d(t), s = null, i = !1
      },
      b = t => {
        const h = this.wantOrbit;
        h.distance = x.clamp(h.distance * Math.exp(t), V, G)
      },
      f = t => {
        if (t.preventDefault(), t.ctrlKey) {
          b(t.deltaY * .01);
          return
        }
        const h = (t.deltaY || t.deltaX) * (t.deltaMode === 1 ? 16 : 1);
        t.shiftKey !== this.wheelLifts ? this.rig.lift(-h * q) : b(h * K)
      };
    e.addEventListener("pointerdown", g), e.addEventListener("pointermove", p), e.addEventListener("pointerup", u), e.addEventListener("pointercancel", u), e.addEventListener("wheel", f, {
      passive: !1
    }), this.stops.push(() => {
      e.removeEventListener("pointerdown", g), e.removeEventListener("pointermove", p), e.removeEventListener("pointerup", u), e.removeEventListener("pointercancel", u), e.removeEventListener("wheel", f)
    })
  }
  dispose() {
    this.gone = !0;
    for (const e of this.stops) e();
    this.field.dispose()
  }
}
const Z = "splinters-of-light",
  L = new Set(["seed", "bounces"]),
  J = o => Number.isInteger(o) && o >= 0 && o <= B ? o : void 0;

function $() {
  const o = new URLSearchParams(j()),
    e = Number(o.get("seed")),
    i = Number(o.get("bounces") ?? NaN),
    s = R(o, L);
  return {
    seed: Number.isInteger(e) && e > 0 ? e : void 0,
    bounces: J(i),
    settings: s
  }
}

function ee(o, e, i) {
  const s = [
    ["seed", String(o)],
    ["bounces", String(e)]
  ];
  for (const [a, l] of Object.entries(i)) L.has(a) || s.push([a, typeof l == "number" ? P(l, 4) : String(l)]);
  N(Z, T(s))
}
const te = "Carry the lamp through the glass: two beams out of its sides, the light worked out shard by shard",
  se = r.jsxs(r.Fragment, {
    children: [r.jsx("h3", {
      children: "How it’s made"
    }), r.jsxs("div", {
      className: "coach__cols",
      children: [r.jsxs("section", {
        children: [r.jsx("h4", {
          children: "Through the glass"
        }), r.jsx("p", {
          children: "Every point of the floor walks a grid back to the lamp, and each shard it passes filters the light in the colour its film lets through at that angle, so the shadows turn colour as the lamp swings round."
        })]
      }), r.jsxs("section", {
        children: [r.jsx("h4", {
          children: "Glass to glass"
        }), r.jsx("p", {
          children: "Each shard is a coloured mirror too: its reflection is followed to the next shard and on, up to five bounces, each shadowed by the glass in its way."
        })]
      }), r.jsxs("section", {
        children: [r.jsx("h4", {
          children: "In the air"
        }), r.jsx("p", {
          children: "The haze is marched pixel by pixel and lit by the same light, so the beams show as shafts and the glass’s shadows run through them. The lamp stirs it as it sweeps."
        })]
      })]
    }), r.jsx("p", {
      className: "coach__links",
      children: r.jsx("a", {
        href: F("docs.html#/dichroic-field"),
        children: "How it’s made, in full (the docs)"
      })
    }), r.jsx("h3", {
      children: "After"
    }), r.jsxs("p", {
      children: [r.jsx("a", {
        href: "https://www.studiosvensauer.com/en/deviation",
        target: "_blank",
        rel: "noreferrer",
        children: "DEVIATION"
      }), " ", "by Sven Sauer (Studio Sven Sauer): 1,200 shards of glass, each aligned by hand, and a train carrying a light through them, after texts and studies by Rutger Bregman (", r.jsx("em", {
        children: "Humankind"
      }), "), shown at The Dark Rooms Exhibition. Train modification, Helldorfer Engineering; electronics, Lukas Esser; creative coding, Markus Graf; production, Sevval Gür and Martin Hussain; music, Theatre of Delays; video, Frank Sauer."]
    })]
  }),
  ie = [{
    keys: ["move"],
    touch: ["drag"],
    does: "Carry the lamp"
  }, {
    keys: ["scroll"],
    touch: [],
    does: "Come nearer, further"
  }, {
    keys: ["Shift", "scroll"],
    touch: [],
    does: "Raise, lower the lamp"
  }, {
    keys: ["drag"],
    touch: ["two fingers"],
    does: "Walk round the table"
  }],
  oe = () => 1 + Math.floor(Math.random() * 99999);

function ge() {
  const o = m.useRef(null),
    e = m.useRef(null),
    i = m.useMemo($, []),
    [s, a] = m.useState(!1),
    [l, d] = m.useState(!0),
    [w, g] = m.useState(null),
    p = m.useCallback(() => {
      var t;
      const f = o.current;
      f && ee(f.seed, f.bounces, ((t = e.current) == null ? void 0 : t.carry()) ?? i.settings)
    }, [i]),
    {
      mount: u,
      error: b
    } = _({
      bloom: null,
      fov: W,
      maxPixelRatio: k,
      background: "#040507"
    }, f => {
      let t;
      try {
        t = new Q(f, {
          onReady: () => a(!0),
          onFree: d
        }, {
          seed: i.seed ?? oe()
        })
      } catch (n) {
        g(n instanceof Error ? n.message : String(n));
        return
      }
      o.current = t, t.bounces = i.bounces ?? 3;
      let h = !1;
      return Y(async () => {
        const {
          fieldPanel: n
        } = await import("./panel-CxTzOoWH.js");
        return {
          fieldPanel: n
        }
      }, __vite__mapDeps([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11])).then(({
        fieldPanel: n
      }) => {
        h || (e.current = n(t, i.settings, p), p())
      }), () => {
        var n;
        h = !0, (n = e.current) == null || n.dispose(), e.current = null, t.dispose(), o.current = null
      }
    });
  return m.useEffect(() => {
    s && p()
  }, [s, p]), r.jsx(A, {
    slug: "splinters-of-light",
    stage: u,
    error: b ?? w,
    loading: s ? null : "Cutting the glass",
    controls: ie,
    coachFoot: te,
    coachMore: se,
    coachAt: "middle",
    quiet: !0,
    dockLabel: "Splinters of Light",
    dock: s && !l && r.jsx(C, {
      solid: !0,
      icon: I,
      label: "Let go",
      tip: "Let the lamp go round on its own",
      onClick: () => {
        var f;
        return (f = o.current) == null ? void 0 : f.play()
      }
    })
  })
}
export {
  ge as
  default
};