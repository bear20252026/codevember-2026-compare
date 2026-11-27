var ye = Object.defineProperty;
var ge = (n, o, i) => o in n ? ye(n, o, {
  enumerable: !0,
  configurable: !0,
  writable: !0,
  value: i
}) : n[o] = i;
var E = (n, o, i) => ge(n, typeof o != "symbol" ? o + "" : o, i);
import {
  bf as ve,
  dI as ce,
  i as Se,
  W as Ee,
  aR as ke,
  b9 as be,
  aq as Le,
  u as ze,
  dJ as Te,
  dK as Me,
  r as d,
  aV as Pe,
  j as h,
  aW as Re,
  bZ as _,
  bb as X,
  bc as H,
  bd as T,
  b_ as je,
  c$ as Ie,
  s as ue
} from "./codevember-DZnWM2p0.js";
import {
  T as he,
  S as Ce,
  V as Fe,
  M as De,
  d as Ae,
  B as Oe
} from "./voxel-scene-Czw5idom.js";
import "./OrbitControls-DcJEWO65.js";
import "./cloud-noise-7u1VXvl-.js";
import "./three.module-DuJ7aB0h.js";
import "./data-url-C7upSYRT.js";
import "./device-BjAlnH9D.js";
const Ge = () => ze(.4),
  Ke = [
    [1, 0],
    [-1, 0],
    [0, 1],
    [0, -1]
  ];

function Xe() {
  const n = new Te;
  n.moveTo(-.45, .5), n.lineTo(.05, 0), n.lineTo(-.45, -.5), n.lineTo(-.2, -.5), n.lineTo(.35, 0), n.lineTo(-.2, .5), n.closePath();
  const o = new Me(n, {
    depth: .14,
    bevelEnabled: !0,
    bevelThickness: .05,
    bevelSize: .05,
    bevelSegments: 3
  });
  return o.translate(0, 0, -.07), o.rotateX(-Math.PI / 2), o
}
class Be {
  constructor(o, i = 9, a = 18) {
    E(this, "group", new ke);
    E(this, "arrows", []);
    E(this, "geometry", Xe());
    E(this, "materials", []);
    E(this, "ray", new be);
    E(this, "hovered", null);
    E(this, "held", null);
    E(this, "time", 0);
    E(this, "inviting", !0);
    this.half = o, this.size = i, this.off = a, Ke.forEach((f, g) => {
      const k = Ge(),
        m = new ve({
          roughness: .35,
          metalness: 0,
          transparent: !0
        });
      m.colorNode = ce("#e6f4ea"), m.emissiveNode = ce("#86c995").mul(k), m.opacityNode = Se(.92), this.materials.push(m);
      const p = new Ee(this.geometry, m);
      p.scale.setScalar(this.size), p.rotation.y = -Math.atan2(f[1], f[0]), p.userData.index = g, this.group.add(p), this.arrows.push({
        mesh: p,
        way: f,
        glow: k,
        lift: 0
      })
    })
  }
  pick(o, i, a, f) {
    const g = a.getBoundingClientRect(),
      k = new Le((o - g.left) / g.width * 2 - 1, -((i - g.top) / g.height) * 2 + 1);
    this.ray.setFromCamera(k, f);
    const m = this.ray.intersectObjects(this.arrows.map(p => p.mesh), !1)[0];
    return m ? this.arrows[m.object.userData.index].way : null
  }
  set(o, i) {
    this.hovered = o, this.held = i
  }
  update(o) {
    this.time += o;
    const i = this.time;
    this.arrows.forEach((a, f) => {
      const g = a.way === this.hovered || a.way === this.held;
      a.lift += ((g ? 1 : 0) - a.lift) * Math.min(1, o * 10);
      const k = (Math.sin(i * 2.6 + f * .8) * .5 + .5) * (this.inviting ? 2.2 : 1),
        m = this.half + this.off + k + a.lift * 1.5;
      a.mesh.position.set(a.way[0] * m, 3 + Math.sin(i * 1.7 + f * 1.3) * .6 + a.lift * 2.5, a.way[1] * m), a.mesh.scale.setScalar(this.size * (1 + a.lift * .18));
      const p = this.inviting ? .35 + .25 * (Math.sin(i * 2.6 + f * .8) * .5 + .5) : .35;
      a.glow.value = a.way === this.held ? 2.2 : p + a.lift * 1.3
    })
  }
  dispose() {
    this.geometry.dispose();
    for (const o of this.materials) o.dispose();
    this.group.removeFromParent()
  }
}
const Ye = n => Math.round(n).toLocaleString("en-GB"),
  de = (n, o, i) => `${Math.abs(n).toFixed(1)}° ${n>=0?o:i}`,
  I = 2,
  Ne = 1,
  Ve = 8,
  q = {
    face: 2,
    x: 358,
    y: 468
  },
  $e = {
    seed: 15,
    exaggeration: 1.3
  },
  J = .35,
  We = [{
    keys: ["drag"],
    does: "On the land: move it"
  }, {
    keys: ["scroll"],
    does: "On the land: zoom"
  }, {
    keys: ["drag"],
    touch: [],
    does: "Round it: turn it"
  }, {
    keys: ["Shift"],
    does: "Swaps the two"
  }, {
    keys: ["W", "A", "S", "D"],
    does: "Glide"
  }],
  Ze = he.map(n => n.name);

function nt() {
  const n = d.useRef(null),
    o = d.useRef(null),
    [i, a] = d.useState(I),
    [f, g] = d.useState(null),
    [k, m] = d.useState(null),
    [p, Q] = d.useState(!0),
    [B, fe] = d.useState(1),
    [C, ee] = d.useState(!1),
    [pe, me] = d.useState(!1),
    Y = d.useRef(null),
    N = d.useRef(() => {});
  N.current = () => {
    Y.current && (Y.current.inviting = !1), me(!0)
  };
  const M = d.useRef({
      ahead: 0,
      right: 0,
      keys: new Set
    }),
    {
      mount: we,
      error: xe
    } = Pe({
      background: Oe,
      post: Ae,
      maxPixelRatio: De
    }, t => {
      const s = new Fe(t, {
        made: e => {
          g(e), m(null)
        },
        failed: m,
        input: () => {}
      }, {
        sink: .5,
        hold: .1,
        rise: .9
      });
      n.current = s, s.roamTo(q.face, q.x * I, q.y * I, I, $e);
      let l = I;
      const A = t.onFrame(() => {
          const e = s.voxelsPerCell;
          Math.abs(e - l) > .02 && (l = e, a(e))
        }),
        w = new Be(64);
      t.scene.add(w.group);
      let c = null;
      Y.current = w;
      const V = t.onFrame(e => {
          if (w.update(e), c) {
            const z = s.windowVoxels * J * e;
            s.glide(c[0] * z, c[1] * z)
          }
          if (b !== null && ne(), b === null && (r.x || r.z)) {
            const z = s.mostSpeed,
              U = Math.hypot(r.x, r.z);
            U > z && (r.x *= z / U, r.z *= z / U), s.glide(r.x * e, r.z * e);
            const le = Math.exp(-e * 2.6);
            r.x *= le, r.z *= le, Math.hypot(r.x, r.z) < .5 && (r.x = 0, r.z = 0)
          }
          const {
            ahead: u,
            right: S
          } = M.current;
          if (!u && !S) return;
          const [y, j] = s.forward(), ae = s.windowVoxels * J * e;
          s.glide((y * u - j * S) * ae, (j * u + y * S) * ae)
        }),
        x = t.canvas,
        $ = () => N.current(),
        W = e => s.overLand(e.clientX, e.clientY) !== e.shiftKey,
        O = (e, u = !1) => {
          x.style.cursor = W(e) ? u ? "grabbing" : "grab" : ""
        };
      let te = {
          clientX: 0,
          clientY: 0,
          shiftKey: !1
        },
        b = null,
        G = {
          x: 0,
          y: 0
        };
      const r = {
        x: 0,
        z: 0
      };
      let Z = 0;
      const v = {
        x: 0,
        y: 0
      };
      let R = [];
      const ne = () => {
          if (!v.x && !v.y) return;
          const [e, u] = s.glideScreen(v.x, v.y);
          v.x = 0, v.y = 0;
          const S = performance.now();
          R.push({
            t: S,
            x: e,
            z: u
          }), R = R.filter(y => S - y.t < 120)
        },
        se = e => {
          const u = e.button === 0 ? w.pick(e.clientX, e.clientY, x, t.camera) : null;
          if (u) {
            c = u, w.set(u, u), r.x = 0, r.z = 0, $(), e.stopImmediatePropagation(), e.preventDefault();
            return
          }
          if (e.button === 0) {
            if (!W(e)) {
              s.turnWithShift(e.shiftKey);
              return
            }
            $(), r.x = 0, r.z = 0, Z = performance.now(), v.x = 0, v.y = 0, R = [], b = e.pointerId, G = {
              x: e.clientX,
              y: e.clientY
            }, x.setPointerCapture(e.pointerId), O(e, !0), e.stopImmediatePropagation(), e.preventDefault()
          }
        },
        oe = e => {
          if (b === null && !c && !e.buttons) {
            const u = w.pick(e.clientX, e.clientY, x, t.camera);
            w.set(u, null), u ? x.style.cursor = "pointer" : O(e)
          }
          te = e, e.pointerId === b && (v.x += e.clientX - G.x, v.y += e.clientY - G.y, G = {
            x: e.clientX,
            y: e.clientY
          }, Z = performance.now(), e.stopImmediatePropagation())
        },
        re = e => {
          if (c) {
            const y = s.windowVoxels * J;
            r.x = c[0] * y, r.z = c[1] * y, c = null, w.set(null, null);
            return
          }
          if (e.pointerId !== b) return;
          ne(), b = null, x.releasePointerCapture(e.pointerId), O(e);
          const u = performance.now(),
            S = R.filter(y => u - y.t < 100);
          if (r.x = 0, r.z = 0, S.length && u - Z < 80) {
            const y = Math.max(.016666666666666666, (u - S[0].t) / 1e3 + .016666666666666666);
            for (const j of S) r.x += j.x / y, r.z += j.z / y
          }
        },
        ie = e => {
          W(e) && (e.preventDefault(), e.stopImmediatePropagation(), s.zoomBy(Math.exp(-e.deltaY * .0025)), $())
        },
        K = e => {
          e.key === "Shift" && b === null && O({
            ...te,
            shiftKey: e.type === "keydown"
          })
        };
      return x.addEventListener("pointerdown", se, !0), x.addEventListener("pointermove", oe, !0), x.addEventListener("pointerup", re, !0), x.addEventListener("wheel", ie, {
        capture: !0,
        passive: !1
      }), addEventListener("keydown", K), addEventListener("keyup", K), ee(!0), () => {
        ee(!1), V(), A(), w.dispose(), x.removeEventListener("pointerdown", se, !0), x.removeEventListener("pointermove", oe, !0), x.removeEventListener("pointerup", re, !0), x.removeEventListener("wheel", ie, !0), removeEventListener("keydown", K), removeEventListener("keyup", K), s.dispose(), n.current = null
      }
    });
  d.useEffect(() => {
    n.current && (n.current.paused = p)
  }, [p, C]), d.useEffect(() => {
    var t;
    (t = n.current) == null || t.setDeck(o.current)
  }, [C]), d.useEffect(() => {
    var t;
    (t = n.current) == null || t.setTime(he[B].at)
  }, [B, C]), d.useEffect(() => {
    var t;
    (t = n.current) == null || t.setCover(Ce[0].cover)
  }, [C]);
  const F = () => {
      var l;
      const t = (l = n.current) == null ? void 0 : l.planetView();
      if (!t) return ue();
      const s = new URLSearchParams({
        lat: t.lat.toFixed(3),
        lon: t.lon.toFixed(3),
        alt: t.alt.toFixed(1),
        tilt: t.tilt.toFixed(1),
        heading: t.heading.toFixed(1),
        sun: t.sun.toFixed(1)
      });
      return ue(`?${s}`)
    },
    P = d.useCallback(t => {
      var s;
      (s = n.current) == null || s.zoomBy(t)
    }, []),
    L = d.useCallback((t, s) => {
      const l = M.current;
      s ? l.keys.add(t) : l.keys.delete(t), l.ahead = (l.keys.has("up") ? 1 : 0) - (l.keys.has("down") ? 1 : 0), l.right = (l.keys.has("right") ? 1 : 0) - (l.keys.has("left") ? 1 : 0)
    }, []);
  d.useEffect(() => {
    const t = {
        arrowup: "up",
        w: "up",
        arrowdown: "down",
        s: "down",
        arrowleft: "left",
        a: "left",
        arrowright: "right",
        d: "right"
      },
      s = w => {
        const c = w.key.toLowerCase();
        if (t[c]) L(t[c], !0), N.current();
        else if (c === "+" || c === "=") P(2);
        else if (c === "-") P(.5);
        else if (c === " ") Q(V => !V);
        else return;
        w.preventDefault()
      },
      l = w => {
        const c = w.key.toLowerCase();
        t[c] && L(t[c], !1)
      },
      A = () => {
        M.current.keys.clear(), M.current.ahead = 0, M.current.right = 0
      };
    return addEventListener("keydown", s), addEventListener("keyup", l), addEventListener("blur", A), () => {
      removeEventListener("keydown", s), removeEventListener("keyup", l), removeEventListener("blur", A)
    }
  }, [L, P]);
  const D = (t, s, l) => h.jsx(X, {
    icon: h.jsx(H, {
      d: l
    }),
    tip: s,
    onPointerDown: () => L(t, !0),
    onPointerUp: () => L(t, !1),
    onPointerLeave: () => L(t, !1),
    onPointerCancel: () => L(t, !1)
  });
  return h.jsx(Re, {
    slug: "roam",
    stage: we,
    error: xe ?? k,
    loading: f ? null : "Building",
    controls: We,
    coachFoot: "Drag the land to explore: it carries on without a seam",
    touched: pe,
    deckRef: o,
    info: h.jsx(Ie, {
      swatch: "#86c995",
      name: "Roaming",
      epithet: f ? `${de(f.lat,"N","S")} · ${de(f.lon,"E","W")}` : "On the planet",
      about: h.jsxs(h.Fragment, {
        children: ["A window on the planet, built in voxels as you move it. The land carries on without a seam. An experiment.", " ", h.jsx("a", {
          href: F(),
          onPointerEnter: t => t.currentTarget.href = F(),
          onFocus: t => t.currentTarget.href = F(),
          onPointerDown: t => t.currentTarget.href = F(),
          children: "See it on This Green Earth"
        })]
      }),
      facts: [
        ["Zoom", `${i.toFixed(1)} voxels a cell`],
        ["Across", f ? `${Ye(f.acres*128/224)} acres` : "…"]
      ]
    }),
    dockLabel: "Glide and zoom",
    dock: h.jsxs(h.Fragment, {
      children: [D("left", "Glide left · A", T.prev), D("up", "Glide away · W", T.up), D("down", "Glide towards · S", T.down), D("right", "Glide right · D", T.next), h.jsx(_, {}), h.jsx(X, {
        icon: h.jsx(H, {
          d: T.minus
        }),
        tip: "Zoom out · −",
        onClick: () => P(.5),
        disabled: i <= Ne + .01
      }), h.jsx(X, {
        icon: h.jsx(H, {
          d: T.plus
        }),
        tip: "Zoom in · +",
        onClick: () => P(2),
        disabled: i >= Ve - .01
      }), h.jsx(_, {}), h.jsx(je, {
        label: "Time of day",
        options: Ze,
        value: B,
        onChange: fe
      }), h.jsx(_, {}), h.jsx(X, {
        solid: !0,
        label: p ? "Turn" : "Still",
        tip: p ? "Set it turning · Space" : "Hold it still · Space",
        held: p,
        onClick: () => Q(t => !t)
      })]
    })
  })
}
export {
  nt as
  default
};