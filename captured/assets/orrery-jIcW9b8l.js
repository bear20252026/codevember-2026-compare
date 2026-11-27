var R = Object.defineProperty;
var z = (l, t, e) => t in l ? R(l, t, {
  enumerable: !0,
  configurable: !0,
  writable: !0,
  value: e
}) : l[t] = e;
var f = (l, t, e) => z(l, typeof t != "symbol" ? t + "" : t, e);
import {
  a6 as F,
  cX as B,
  ds as O,
  aR as A,
  aU as G,
  aJ as H,
  _ as D,
  dG as U,
  dH as X,
  r as b,
  aV as Y,
  j as d,
  aW as V,
  bb as L,
  bc as I,
  bd as _,
  bZ as J,
  aX as K,
  c$ as Z
} from "./codevember-DZnWM2p0.js";
import {
  P as k,
  S as N
} from "./planets-CRzqTkK0.js";
import {
  c as q
} from "./surface-maker-Ckf5nmvY.js";
import {
  s as Q,
  S as tt,
  W as C,
  G as et
} from "./bodies-B2v3WFcI.js";
import {
  O as st
} from "./orbit-camera-BVCv3fTx.js";
const W = {
  centre: l => l.set(0, 0, 0),
  radius: 0,
  nearest: 14,
  farthest: 260
};
class ot {
  constructor(t, e) {
    f(this, "placed", []);
    f(this, "sun");
    f(this, "selected", -1);
    f(this, "speed", 1);
    f(this, "paused", !1);
    f(this, "rate", 1);
    f(this, "spin", 1);
    f(this, "controls");
    f(this, "stage");
    f(this, "events");
    f(this, "stop");
    f(this, "maker", q());
    f(this, "focusFor", []);
    f(this, "projected", k.map(() => ({
      x: 0,
      y: 0,
      px: 0,
      visible: !1
    })));
    f(this, "v", new F);
    f(this, "hover", t => {
      if (t.buttons) return;
      const e = this.stage.canvas.getBoundingClientRect(),
        o = this.pick(t.clientX - e.left, t.clientY - e.top);
      this.stage.canvas.style.cursor = o !== null ? "pointer" : "grab"
    });
    this.stage = t, this.events = e;
    const {
      scene: o,
      camera: n,
      canvas: h
    } = t;
    o.add(Q(7e3, 3e3)), this.sun = new tt(N.radius), o.add(this.sun.group);
    const r = new B("#fff0d8", 3.4, 0, 0);
    o.add(r, new O("#9aaad0", .38)), k.forEach((s, c) => {
      const i = new A;
      i.rotation.x = s.orbit.incline, o.add(i);
      const w = s.type === "world" ? new C(s.look) : new et(s.giant);
      i.add(w.group);
      const {
        line: y,
        mat: j
      } = nt(s.orbit.distance);
      i.add(y);
      const T = {
        def: s,
        body: w,
        plane: i,
        angle: s.orbit.phase * Math.PI * 2,
        line: y,
        lineMat: j
      };
      if (s.type === "world" && s.moon) {
        const x = new C(s.moon.look);
        i.add(x.group), T.moon = {
          world: x,
          angle: 1.2,
          distance: s.moon.distance,
          period: s.moon.period
        }
      }
      this.placed.push(T);
      const S = w.radius,
        u = s.type === "world" ? s.look.surface.relief : .01;
      this.focusFor[c] = {
        centre: x => w.group.getWorldPosition(x),
        radius: S,
        nearest: S * (u + .012),
        farthest: S * 14
      }
    }), this.place(0), this.placed.map((s, c) => c).sort((s, c) => Number(this.hasTrees(c)) - Number(this.hasTrees(s))).forEach(s => {
      const c = this.placed[s];
      if (c.body instanceof C) {
        const i = c.body;
        this.maker.make(i.look.surface).then(w => {
          i.setSurface(w), this.events.onMade(s, w.stats)
        })
      }
    });
    for (const s of this.placed)
      if (s.moon) {
        const c = s.moon.world;
        this.maker.make(c.look.surface).then(i => c.setSurface(i))
      } this.controls = new st(n, h, W, {
      yaw: .5,
      pitch: .5,
      height: 120
    }), this.controls.onTap = (s, c) => {
      const i = this.pick(s, c);
      i !== null ? this.select(i) : this.selected >= 0 && !this.onSelected(s, c) && this.select(-1)
    }, this.controls.onInput = () => this.events.onInput(), h.addEventListener("pointermove", this.hover), this.stop = t.onFrame(s => this.frame(s))
  }
  select(t) {
    if (t === this.selected && !this.controls.flying) return;
    const e = this.selected;
    if (this.selected = t, t < 0) this.controls.flyTo(W, {
      height: 120,
      pitch: .5
    }, 2.6);
    else {
      const o = this.focusFor[t],
        n = o.radius,
        h = o.centre(new F),
        r = Math.atan2(-h.x, -h.z) + .55;
      this.controls.flyTo(o, {
        height: n * 3.3,
        yaw: r,
        pitch: .28
      }, e < 0 ? 2.4 : 2.8)
    }
    this.events.onSelect(t)
  }
  place(t) {
    for (const e of this.placed) {
      e.angle += t * Math.PI * 2 / e.def.orbit.period;
      const o = e.def.orbit.distance;
      if (e.body.group.position.set(Math.cos(e.angle) * o, 0, -Math.sin(e.angle) * o), e.moon) {
        const n = e.moon;
        n.angle += t * Math.PI * 2 / n.period, n.world.group.position.set(Math.cos(n.angle) * n.distance, Math.sin(n.angle) * n.distance * .12, -Math.sin(n.angle) * n.distance).add(e.body.group.position)
      }
    }
  }
  hasTrees(t) {
    const e = this.placed[t].def;
    return e.type === "world" && !!e.look.surface.trees
  }
  onSelected(t, e) {
    const o = this.projected[this.selected];
    return this.controls.lowness < 1.5 ? !0 : o.visible && Math.hypot(o.x - t, o.y - e) < o.px * 1.25 + 12
  }
  frame(t) {
    const {
      camera: e
    } = this.stage, o = this.paused ? 0 : this.selected < 0 ? this.speed : this.speed * .08;
    this.rate += (o - this.rate) * (1 - Math.exp(-t * 2.5)), this.place(t * this.rate), this.spin += ((this.paused ? 0 : 1) - this.spin) * (1 - Math.exp(-t * 2.5));
    const n = t * this.spin;
    this.sun.update(n), this.placed.forEach((h, r) => {
      var s;
      h.body.update(n, e.position), (s = h.moon) == null || s.world.update(n, e.position);
      const m = this.selected < 0 ? .13 : r === this.selected ? .05 : .03;
      h.lineMat.opacity += (m - h.lineMat.opacity) * (1 - Math.exp(-t * 4))
    }), this.controls.update(t), this.project()
  }
  project() {
    const {
      camera: t,
      canvas: e
    } = this.stage, o = e.clientWidth, n = e.clientHeight, h = n / 2 / Math.tan(G.degToRad(t.fov) / 2);
    this.placed.forEach((r, m) => {
      const s = r.body.group.getWorldPosition(this.v),
        c = s.distanceTo(t.position);
      s.project(t);
      const i = this.projected[m];
      i.x = (s.x * .5 + .5) * o, i.y = (-s.y * .5 + .5) * n, i.px = r.body.radius / Math.max(1e-6, c) * h, i.visible = s.z < 1 && s.z > -1 && i.x > -40 && i.x < o + 40 && i.y > -40 && i.y < n + 40
    }), this.events.onProject(this.projected)
  }
  pick(t, e) {
    let o = null,
      n = 1 / 0;
    const {
      camera: h
    } = this.stage;
    if (this.projected.forEach((r, m) => {
        if (!r.visible || m === this.selected) return;
        const s = Math.max(r.px * 1.15, 22);
        if (Math.hypot(r.x - t, r.y - e) > s) return;
        const i = this.placed[m].body.group.getWorldPosition(this.v).distanceTo(h.position);
        i < n && (n = i, o = m)
      }), o === null && this.selected >= 0) {
      const r = this.v.set(0, 0, 0).project(h);
      if (r.z < 1) {
        const {
          canvas: m
        } = this.stage, s = (r.x * .5 + .5) * m.clientWidth, c = (-r.y * .5 + .5) * m.clientHeight;
        Math.hypot(s - t, c - e) < 40 && (o = -1)
      }
    }
    return o
  }
  zoom(t) {
    this.controls.zoom(t)
  }
  dispose() {
    var t;
    this.stop(), this.stage.canvas.removeEventListener("pointermove", this.hover), this.controls.dispose(), this.maker.dispose(), this.sun.dispose();
    for (const e of this.placed) e.body.dispose(), (t = e.moon) == null || t.world.dispose(), e.line.geometry.dispose(), e.lineMat.dispose()
  }
}

function nt(l) {
  const t = [];
  for (let h = 0; h <= 256; h++) {
    const r = h / 256 * Math.PI * 2;
    t.push(Math.cos(r) * l, 0, Math.sin(r) * l)
  }
  const o = new H;
  o.setAttribute("position", new D(t, 3));
  const n = new U({
    color: "#cfe0ff",
    transparent: !0,
    opacity: .13,
    depthWrite: !1
  });
  return {
    line: new X(o, n),
    mat: n
  }
}
const at = l => Math.round(l).toLocaleString("en-GB"),
  it = [{
    keys: ["drag"],
    does: "Turn"
  }, {
    keys: ["scroll"],
    does: "Come down"
  }, {
    keys: ["click"],
    does: "Fly to a world"
  }, {
    keys: ["←", "→"],
    does: "Step through"
  }, {
    keys: ["Esc"],
    does: "Back out"
  }, {
    keys: ["Space"],
    does: "Pause"
  }];

function ut() {
  const l = b.useRef(null),
    t = b.useRef([]),
    [e, o] = b.useState(-1),
    [n, h] = b.useState(() => k.map(() => null)),
    [r, m] = b.useState(!1),
    [s, c] = b.useState(!1),
    {
      mount: i,
      error: w
    } = Y({
      bloom: {
        strength: .85,
        radius: .55,
        threshold: 1.1
      },
      fov: 38
    }, p => {
      const a = new ot(p, {
        onMade: (g, v) => h(M => M.map((E, P) => P === g ? v : E)),
        onSelect: o,
        onInput: () => c(!0),
        onProject: g => {
          g.forEach((v, M) => {
            const E = t.current[M];
            if (!E) return;
            const P = v.visible && M !== a.selected;
            E.style.opacity = P ? a.selected < 0 ? "1" : "0.55" : "0", E.style.pointerEvents = P ? "auto" : "none", E.style.transform = `translate(${v.x}px, ${v.y+Math.max(v.px,3)+6}px) translateX(-50%)`
          })
        }
      });
      return l.current = a, () => {
        a.dispose(), l.current = null
      }
    }),
    y = b.useCallback(p => {
      var a;
      (a = l.current) == null || a.select(p), c(!0)
    }, []),
    j = b.useCallback(p => {
      const a = k.length + 1,
        g = ((e + 1 + p) % a + a) % a - 1;
      y(g)
    }, [e, y]);
  b.useEffect(() => {
    const p = a => {
      var g, v;
      if (!(a.target instanceof HTMLInputElement)) {
        if (a.key === "ArrowRight") j(1);
        else if (a.key === "ArrowLeft") j(-1);
        else if (a.key === "Escape") y(-1);
        else if (a.key === " ") a.preventDefault(), m(M => !M);
        else if (a.key === "+" || a.key === "=")(g = l.current) == null || g.zoom(.7);
        else if (a.key === "-")(v = l.current) == null || v.zoom(1.4);
        else if (/^[0-9]$/.test(a.key)) {
          const M = Number(a.key) - 1;
          M < k.length && y(M)
        }
      }
    };
    return addEventListener("keydown", p), () => removeEventListener("keydown", p)
  }, [j, y]), b.useEffect(() => {
    l.current && (l.current.paused = r)
  }, [r]);
  const T = n.filter(Boolean).length,
    S = k.filter(p => p.type === "world").length,
    u = e >= 0 ? k[e] : null,
    x = e >= 0 ? n[e] : null,
    $ = u ? [
      ["Year", `${Math.round(u.orbit.period/80*365)} days`],
      ["Day", `${u.dayHours} h`], ...u.type === "world" ? [
        ["Land", x ? `${Math.round(x.land*100)}%` : "…"],
        ["Highest", x ? `${at(x.highest)} m` : "…"],
        ["Seed", u.look.surface.seed],
        ["Air", u.look.air ? u.look.air.strength > .9 ? "Thick" : "Thin" : "None"]
      ] : [
        ["Rings", "Ice"],
        ["Made by", "Shader"]
      ]
    ] : [
      ["Worlds", k.length],
      ["Generated", S],
      ["Moons", 1]
    ];
  return d.jsx(V, {
    slug: "orrery",
    stage: i,
    error: w,
    loading: T < S ? `Forming worlds · ${T} of ${S}` : null,
    controls: it,
    coachFoot: "Click a world to fly to it; empty space to come back out",
    touched: s,
    info: d.jsx(Z, {
      id: e,
      swatch: u ? u.swatch : "#ffc46b",
      name: u ? u.name : N.name,
      epithet: u ? u.epithet : N.epithet,
      about: u ? u.about : d.jsx(d.Fragment, {
        children: "Six worlds round a star. Five were grown by the big planet’s own generator, each from its own seed: plates, uplift, rivers cutting valleys. Pick one to fly there."
      }),
      facts: $
    }),
    dockLabel: "Worlds",
    dock: d.jsxs(d.Fragment, {
      children: [d.jsx(L, {
        icon: d.jsx(I, {
          d: _.prev
        }),
        tip: "The one before · ←",
        onClick: () => j(-1)
      }), d.jsxs("ul", {
        className: "chips",
        children: [d.jsx("li", {
          children: d.jsx(L, {
            on: e < 0,
            onClick: () => y(-1),
            icon: d.jsx("span", {
              className: "ctl__dot ctl__dot--sun"
            }),
            label: N.name,
            className: "chip"
          })
        }), k.map((p, a) => d.jsx("li", {
          children: d.jsx(L, {
            on: e === a,
            onClick: () => y(a),
            icon: d.jsx("span", {
              className: "ctl__dot",
              style: {
                background: p.swatch
              }
            }),
            label: p.name,
            className: p.type === "world" && !n[a] ? "chip is-forming" : "chip"
          })
        }, p.id))]
      }), d.jsx(L, {
        icon: d.jsx(I, {
          d: _.next
        }),
        tip: "The next · →",
        onClick: () => j(1)
      }), d.jsx(J, {}), d.jsx(K, {
        paused: r,
        onToggle: () => m(p => !p)
      })]
    }),
    children: d.jsx("div", {
      className: "orrery__labels",
      children: k.map((p, a) => d.jsx("button", {
        type: "button",
        className: "orrery__label",
        ref: g => {
          t.current[a] = g
        },
        onClick: () => y(a),
        style: {
          opacity: 0
        },
        children: p.name
      }, p.id))
    })
  })
}
export {
  ut as
  default
};