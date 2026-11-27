const __vite__mapDeps = (i, m = __vite__mapDeps, d = (m.f || (m.f = ["assets/photo-B1u8nwHg.js", "assets/codevember-DZnWM2p0.js", "assets/codevember-BYR8F-_s.css", "assets/path-trace-uVngd3iX.js", "assets/three.module-DuJ7aB0h.js", "assets/MeshBVH-CMp-pX4V.js", "assets/data-url-C7upSYRT.js", "assets/tour-world-DBxwXE8r.js", "assets/cloud-volume-DnOXOMsP.js", "assets/cloud-noise-7u1VXvl-.js", "assets/rng-CXptGRYr.js", "assets/BufferGeometryUtils-CCLN_Tpk.js", "assets/device-BjAlnH9D.js", "assets/bar-BISbbY9N.js", "assets/bar-6Bpps3vF.css", "assets/values-BVj0PxuC.js", "assets/list-C0AetvxT.js", "assets/panel-DRR4DHla.js", "assets/panel-CekO1Wok.js", "assets/panel-BSmx9Qao.css"]))) => i.map(i => d[i]);
var Na = Object.defineProperty;
var Ra = (a, e, t) => e in a ? Na(a, e, {
  enumerable: !0,
  configurable: !0,
  writable: !0,
  value: t
}) : a[e] = t;
var g = (a, e, t) => Ra(a, typeof e != "symbol" ? e + "" : e, t);
import {
  u as Q,
  v as Pn,
  aJ as Hn,
  be as Ce,
  Q as ys,
  R as Ca,
  F as za,
  i as ne,
  X as Le,
  W as vs,
  bh as Fa,
  bi as Ns,
  bj as Pa,
  f as pt,
  bk as Ha,
  w as Ia,
  a6 as K,
  Z as Oa,
  am as Qt,
  ae as In,
  a5 as Rs,
  a7 as Da,
  p as $t,
  d as On,
  l as Ba,
  y as ke,
  n as Re,
  x as ut,
  q as Ga,
  A as Cs,
  Y as Wa,
  ad as Et,
  m as Dn,
  o as Ua,
  aU as Ee,
  aR as xs,
  C as Fe,
  a_ as zs,
  aq as qa,
  c as Ka,
  J as Va,
  bl as Ya,
  bm as Ja,
  b1 as Fs,
  O as Xa,
  bn as Qa,
  r as j,
  j as m,
  bb as se,
  bc as V,
  bI as Za,
  b as ei,
  aY as Zt,
  c9 as ti,
  h as Bn,
  bJ as si,
  bK as ni,
  bL as ai,
  aV as ii,
  aW as oi,
  bM as ri
} from "./codevember-DZnWM2p0.js";
import {
  i as li
} from "./device-BjAlnH9D.js";
import {
  t as hi,
  a as ci,
  v as di,
  r as ui,
  c as fi,
  f as mi,
  b as pi,
  d as gi,
  T as Ps,
  B as St,
  e as wi,
  h as bi,
  g as yi,
  i as vi,
  j as xi,
  K as gt,
  s as ks,
  a6 as O,
  a7 as ki,
  a8 as Mi,
  a9 as _i,
  aa as Si,
  ab as Hs,
  n as Ke,
  L as Ti,
  l as Is,
  o as Os,
  F as de,
  R as Gn,
  S as jt,
  q as nt,
  u as Li,
  w as $i,
  x as Wn,
  y as At,
  z as Ei,
  A as ji,
  C as Ai,
  D as Ni,
  P as Ri,
  G as Ci,
  I as Ds,
  J as zi,
  M as Fi,
  N as Pi,
  U as Nt,
  V as Rt,
  X as Bs,
  Y as Hi,
  Z as Ii,
  O as pe,
  _ as Oi,
  $ as Di,
  a0 as Bi,
  a1 as es,
  a2 as Gi,
  a3 as Wi,
  a4 as Ui
} from "./tour-world-DBxwXE8r.js";
import {
  R as qi
} from "./rng-CXptGRYr.js";
import {
  u as ts,
  G as Ki,
  a as Ie,
  P as Ms,
  g as Vi,
  V as Yi,
  T as Ji,
  N as Xi
} from "./bar-BISbbY9N.js";
import {
  f as Qi
} from "./values-BVj0PxuC.js";
import {
  S as Zi
} from "./list-C0AetvxT.js";
const ze = [{
  name: "As the land says",
  style: {
    kind: "land"
  }
}, {
  name: "By a river",
  style: {
    kind: "place",
    place: "river"
  }
}, {
  name: "On a lake shore",
  style: {
    kind: "place",
    place: "lake"
  }
}, {
  name: "On the plains",
  style: {
    kind: "place",
    place: "plains"
  }
}, {
  name: "In the forest",
  style: {
    kind: "place",
    place: "forest"
  }
}, {
  name: "On a mesa",
  style: {
    kind: "place",
    place: "mesa"
  }
}];

function Un(a) {
  const e = JSON.stringify(a);
  return Math.max(0, ze.findIndex(t => JSON.stringify(t.style) === e))
}
const at = 128;

function Gs(...a) {
  let e = 2166136261;
  for (const t of a) e = Math.imul(e ^ (t | 0), 16777619), e ^= e >>> 15, e = Math.imul(e, 739982445), e ^= e >>> 12;
  return e >>> 0
}
class eo {
  constructor(e) {
    g(this, "ring");
    g(this, "radius", 160);
    g(this, "spacing", 230);
    g(this, "frontage", 150);
    g(this, "style", {
      kind: "land"
    });
    g(this, "note", null);
    g(this, "board");
    g(this, "colour", Q(Pn(1, .85, .55)));
    this.board = e;
    const t = new Hn,
      s = (at + 1) * 2;
    t.setAttribute("position", new Ce(new Float32Array(s * 3), 3));
    const n = new Float32Array(s);
    for (let o = 0; o < s; o++) n[o] = o % 2;
    t.setAttribute("side", new Ce(n, 1));
    const i = [];
    for (let o = 0; o < at; o++) {
      const h = o * 2;
      i.push(h, h + 1, h + 2, h + 1, h + 3, h + 2)
    }
    t.setIndex(i);
    const r = new ys({
      transparent: !0,
      depthTest: !1,
      depthWrite: !1,
      blending: Ca
    });
    r.colorNode = za(this.colour, ne(.15).add(Le("side", "float").mul(.75))), this.ring = new vs(t, r), this.ring.frustumCulled = !1, this.ring.renderOrder = 6, this.ring.visible = !1
  }
  setTool(e) {
    const t = e === "erase" ? [1, .45, .35] : e === "forest" ? [.55, 1, .5] : e === "road" ? [.95, .75, .5] : e === "town" ? [.7, .85, 1] : [1, .85, .55];
    this.colour.value.set(t[0], t[1], t[2])
  }
  show(e, t, s = this.radius) {
    if (this.ring.visible = !!e, !e) return;
    const n = this.ring.geometry.attributes.position,
      i = this.board;
    for (let r = 0; r <= at; r++) {
      const o = r / at * Math.PI * 2;
      for (let h = 0; h < 2; h++) {
        const l = s - (1 - h) * t,
          u = e[0] + Math.cos(o) * l,
          c = e[1] + Math.sin(o) * l,
          p = (u >= 0 && c >= 0 && u <= i.size && c <= i.size ? i.height(u, c) : 0) + 1.5;
        n.setXYZ(r * 2 + h, u, p, c)
      }
    }
    n.needsUpdate = !0
  }
  homesteads(e, t, s, n, i, r) {
    const o = this.board,
      h = Math.min(300, Math.max(10, Math.round(Math.PI * this.radius ** 2 / 900))),
      l = [],
      u = new Map,
      c = 110;
    for (let f = 0; f < h; f++) {
      const b = this.radius * Math.sqrt((f + .5) / h),
        y = f * 2.39996323;
      let w = e + Math.cos(y) * b,
        v = t + Math.sin(y) * b;
      if (w < c || v < c || w > o.size - c || v > o.size - c) continue;
      const x = i.nearest(w, v);
      if (x.point && x.far < this.frontage) {
        const S = w - x.point[0],
          M = v - x.point[1],
          L = Math.hypot(S, M) || 1,
          A = 70;
        w = x.point[0] + S / L * A, v = x.point[1] + M / L * A
      }
      if (r(w, v)) {
        u.set("built on", (u.get("built on") ?? 0) + 1);
        continue
      }
      const T = o.cellAt(w, v),
        _ = s.judgeCell(T.face, T.i, T.j);
      if (!_) {
        const S = s.whyCell(T.face, T.i, T.j) ?? "no room";
        u.set(S, (u.get(S) ?? 0) + 1);
        continue
      }
      const k = Gs(o.land.planet.spec.seed, Math.round(w), Math.round(v)) & 2147483647,
        E = (Gs(k, 7) & 16777215) / 16777215;
      l.push({
        x: w,
        z: v,
        seed: k,
        place: this.style.kind === "place" ? this.style.place : _.place,
        character: this.style.kind === "people" ? this.style.character : void 0,
        key: Math.pow(Math.max(E, 1e-9), 1 / Math.max(_.quality, .05))
      })
    }
    l.sort((f, b) => b.key - f.key);
    const d = [...n.steads.values()].filter(f => !f.going).map(f => [f.x, f.z]),
      p = [];
    for (const f of l) d.some(([b, y]) => Math.hypot(b - f.x, y - f.z) < this.spacing) || (d.push([f.x, f.z]), p.push(f));
    if (p.length) this.note = null;
    else {
      const f = [...u.entries()].sort((b, y) => y[1] - b[1])[0];
      this.note = l.length ? "Too near the homesteads there" : f ? `No room: ${f[0]}` : null
    }
    return p
  }
  dispose() {
    this.ring.geometry.dispose(), this.ring.material.dispose()
  }
}
const Qe = ["look", "rotate"],
  qn = {
    pace: 1,
    stop: 8,
    stops: 12,
    height: 1,
    captions: !0,
    hourMoves: !0,
    hoursAMinute: 1,
    loop: !1,
    back: !1
  };

function to(a, e = qn, t = "Camera") {
  a.section(t, "Film").bind(e, "pace", {
    label: "pace",
    range: {
      min: .25,
      max: 3,
      step: .05
    },
    doc: "How fast the film (K, or the dock’s button) plays, × its own pace. Takes effect as it plays."
  }).bind(e, "stop", {
    label: "seconds a stop",
    range: {
      min: 3,
      max: 30,
      step: .5
    },
    doc: "How long it stays at each place (a town a little more, a homestead less). For the next film."
  }).bind(e, "stops", {
    label: "most stops",
    range: {
      min: 2,
      max: 24,
      step: 1
    },
    doc: "The most places it goes to: the towns and villages first, the lake, the river, the highest hill, then the rest. For the next film."
  }).bind(e, "height", {
    label: "height",
    range: {
      min: .6,
      max: 2.5,
      step: .05
    },
    doc: "How high it flies, × each shot’s own height (it keeps clear of the ground and the trees whatever this is). For the next film."
  }).bind(e, "captions", {
    label: "captions",
    doc: "Each place’s name and what it is, as the film comes to it."
  }).bind(e, "hourMoves", {
    label: "hour moves",
    doc: "The day goes on while the film plays, slowing into the golden hour (17:18) and staying there; started later, or by night, the hour stands. Off: it always stands."
  }).bind(e, "hoursAMinute", {
    label: "hours a minute",
    range: {
      min: 0,
      max: 6,
      step: .05
    },
    doc: "How fast the day goes on while the film plays."
  }).bind(e, "loop", {
    label: "plays again",
    doc: "At its end the film plays again, from the whole board (off: it ends there)."
  }).bind(e, "back", {
    label: "goes back after",
    doc: "When the film stops, the camera and the hour go back to where they were (off: they stay as they’re seen)."
  })
}
const ss = "K",
  so = 6,
  no = 2.5,
  it = 1.6,
  Ws = Math.PI / 180,
  ao = a => a instanceof HTMLInputElement || a instanceof HTMLTextAreaElement || a instanceof HTMLSelectElement || a instanceof HTMLElement && a.isContentEditable;
class io {
  constructor(e, t) {
    g(this, "settings", qn);
    g(this, "version", 0);
    g(this, "planMs", 0);
    g(this, "now", null);
    g(this, "before", null);
    g(this, "returning", null);
    g(this, "listeners", new Set);
    g(this, "root");
    g(this, "title");
    g(this, "note");
    g(this, "caption");
    g(this, "hint");
    g(this, "stops", []);
    g(this, "subscribe", e => (this.listeners.add(e), () => {
      this.listeners.delete(e)
    }));
    this.scene = e;
    const s = (h, l = "div") => {
      const u = document.createElement(l);
      return u.className = h, u
    };
    this.root = s("hs-film"), this.caption = s("hs-film__caption"), this.caption.setAttribute("role", "status"), this.title = s("hs-film__title", "span"), this.note = s("hs-film__note", "span"), this.caption.append(this.title, this.note), this.hint = s("hs-film__hint"), this.root.append(this.caption, this.hint), t == null || t.appendChild(this.root);
    const n = h => {
        if (h.key === "Escape") {
          this.now && this.stop();
          return
        }
        h.metaKey || h.ctrlKey || h.altKey || h.repeat || ao(h.target) || h.key.toUpperCase() === ss && (h.preventDefault(), this.toggle())
      },
      i = h => {
        this.now && (h.preventDefault(), h.stopPropagation(), this.stop())
      },
      r = h => {
        this.now && (h.preventDefault(), h.stopPropagation())
      },
      o = () => {
        this.now && (this.now.hint = Math.max(this.now.hint, no))
      };
    window.addEventListener("keydown", n), window.addEventListener("pointerdown", i, !0), window.addEventListener("wheel", r, {
      capture: !0,
      passive: !1
    }), window.addEventListener("pointermove", o), this.stops.push(() => {
      window.removeEventListener("keydown", n), window.removeEventListener("pointerdown", i, !0), window.removeEventListener("wheel", r, !0), window.removeEventListener("pointermove", o)
    })
  }
  changed() {
    this.version++;
    for (const e of this.listeners) e()
  }
  get playing() {
    return !!this.now
  }
  get ready() {
    return !!this.scene.board && !!this.scene.camera && !this.scene.held
  }
  get state() {
    const e = this.now;
    return e ? {
      t: e.t,
      plan: e.plan,
      sights: e.sights
    } : null
  }
  toggle() {
    this.now ? this.stop() : this.start()
  }
  seek(e) {
    const t = this.now;
    t && (t.t = Math.min(t.plan.length - .001, Math.max(0, e)))
  }
  summary() {
    return hi(this.scene, "A Patch of Earth")
  }
  plan(e, t) {
    const s = performance.now(),
      n = ci(e),
      i = this.settings,
      r = t.camera.position,
      o = t.pose,
      h = di([r.x, r.y, r.z], [o.x, o.y + t.lift, o.z]),
      l = d => Math.min(e.size, Math.max(0, d)),
      u = ui(fi(mi(n, pi(this.scene)), Math.round(i.stops)), [l(r.x), l(r.z)]),
      c = gi(n, u, h, St.startPose(e), this.summary(), {
        ...Ps,
        stop: i.stop,
        height: i.height,
        clearance: Math.max(Ps.clearance, t.settings.clearance + 6)
      });
    return this.planMs = performance.now() - s, {
      plan: c,
      sights: u
    }
  }
  start() {
    const e = this.scene,
      {
        board: t,
        camera: s
      } = e;
    if (this.now || !t || !s || e.held) return;
    s.catch(), this.returning = null, this.before = {
      pose: {
        ...s.pose
      },
      hour: e.hour,
      hourRate: e.hourRate,
      tool: e.tool,
      photo: e.photo
    }, this.now = {
      board: t,
      ...this.plan(t, s),
      t: 0,
      caption: null,
      hint: so
    }, Qe.includes(e.tool) || e.setTool("look"), e.hourRate = 0, document.documentElement.classList.add("hs-filming"), e.setPhoto(!0);
    const n = matchMedia("(hover: none)").matches;
    this.hint.textContent = n ? "Tap to stop" : "Esc to stop", this.changed()
  }
  stop() {
    const e = this.scene,
      t = this.before;
    if (!this.now || !t) return;
    this.now = null, this.before = null, document.documentElement.classList.remove("hs-filming", "hs-filming--idle"), this.caption.classList.remove("is-shown"), this.hint.classList.remove("is-shown"), e.photo && !t.photo && e.setPhoto(!1), e.tool === "look" && t.tool !== "look" && e.setTool(t.tool), e.hourRate = t.hourRate;
    const s = e.camera;
    this.settings.back && s && !e.held && (e.instruments.views.glideTo(s, t.pose, it), this.returning = {
      from: e.hour,
      to: t.hour,
      t: 0
    }), this.changed()
  }
  update(e) {
    const t = this.scene,
      s = this.returning;
    if (s) {
      s.t = Math.min(it, s.t + e);
      const l = s.t / it,
        u = l < .5 ? 4 * l * l * l : 1 - Math.pow(-2 * l + 2, 3) / 2,
        c = wi(s.from / 24 * 2 * Math.PI, s.to / 24 * 2 * Math.PI),
        d = s.from + c / (2 * Math.PI) * 24 * u;
      t.setHour((d % 24 + 24) % 24), s.t >= it && (this.returning = null)
    }
    const n = this.now;
    if (!n) return;
    const i = t.camera;
    if (!i || t.board !== n.board || t.held || !t.photo) {
      this.stop();
      return
    }
    const r = this.settings,
      o = Math.min(e, .1);
    if (n.t += o * r.pace, n.t >= n.plan.length) {
      if (!r.loop) {
        i.snap(this.pose(n, i, n.plan.length)), this.stop();
        return
      }
      Object.assign(n, this.plan(n.board, i), {
        t: 0,
        caption: null
      })
    }
    i.snap(this.pose(n, i, n.t)), r.hourMoves && r.hoursAMinute > 0 && (t.hour = bi(t.hour, o, r.hoursAMinute));
    const h = r.captions ? yi(n.plan, n.t) : null;
    h !== n.caption && (n.caption = h, h && (this.title.textContent = h.title, this.note.textContent = h.note), this.caption.classList.toggle("is-shown", !!h)), n.hint = Math.max(0, n.hint - o), this.hint.classList.toggle("is-shown", n.hint > 0), document.documentElement.classList.toggle("hs-filming--idle", n.hint <= 0)
  }
  pose(e, t, s) {
    return vi(xi(e.plan, s), e.board.size, t.settings.pitchLeast * Ws, t.settings.pitchMost * Ws)
  }
  dispose() {
    this.now && this.stop();
    for (const e of this.stops) e();
    this.stops = [], this.listeners.clear(), this.root.remove(), document.documentElement.classList.remove("hs-filming", "hs-filming--idle"), window.__film === this && delete window.__film
  }
}
const Us = a => ({
  points: a.points.slice(),
  heights: a.heights.slice(),
  bridge: a.bridge.slice(),
  joined: a.joined.slice(),
  kind: a.kind,
  name: a.name,
  ...a.first ? {
    first: a.first
  } : {}
});
class oo {
  constructor() {
    g(this, "done", []);
    g(this, "undone", []);
    g(this, "recording", null);
    g(this, "densityBefore", null);
    g(this, "forestBefore", null);
    g(this, "replaying", !1);
    g(this, "parts", null);
    g(this, "steadAdd", null);
    g(this, "steadRemove", null);
    g(this, "roadAdd", null);
    g(this, "roadRemove", null);
    g(this, "most", 100);
    g(this, "dropped", 0);
    g(this, "revision", 0)
  }
  watch(e) {
    this.parts = e, this.done = [], this.undone = [], this.recording = null, this.dropped = 0;
    const {
      steads: t,
      roads: s
    } = e, n = t.add.bind(t), i = t.remove.bind(t), r = s.add.bind(s), o = s.remove.bind(s);
    Object.assign(this, {
      steadAdd: n,
      steadRemove: i,
      roadAdd: r,
      roadRemove: o
    }), t.add = h => {
      var u;
      const l = n(h);
      return (u = this.recording) == null || u.steads.push({
        what: {
          ...h
        },
        id: l.id
      }), l
    }, t.remove = h => {
      const l = t.steads.get(h);
      if (l && !l.going && this.recording) {
        const {
          x: u,
          z: c,
          seed: d,
          place: p,
          character: f,
          metres: b,
          fieldsOnly: y,
          set: w
        } = l, {
          plots: v,
          frame: x,
          hut: T
        } = l;
        this.recording.goneSteads.push({
          what: {
            x: u,
            z: c,
            seed: d,
            place: p,
            character: f,
            metres: b,
            fieldsOnly: y,
            set: w,
            plots: v,
            frame: x,
            hut: T
          },
          id: null
        })
      }
      i(h)
    }, s.add = (h, l = "road", u = {}) => {
      const c = r(h, l, u);
      return c && this.recording && this.recording.roads.push({
        what: Us(c),
        id: c.id
      }), c
    }, s.remove = h => {
      const l = s.roads.get(h);
      l && !l.going && this.recording && this.recording.goneRoads.push({
        what: Us(l),
        id: null
      }), o(h)
    }
  }
  begin(e = "") {
    this.replaying || !this.parts || (this.recording = {
      label: "",
      named: !1,
      tool: e,
      steads: [],
      roads: [],
      goneSteads: [],
      goneRoads: [],
      groupsAdded: [],
      groupsGone: [],
      density: null,
      forest: null
    }, this.densityBefore = this.parts.towns.density.slice(), this.forestBefore = this.parts.land.forest[this.parts.face].slice())
  }
  grouped(e, t = !1) {
    this.recording && (t ? this.recording.groupsGone : this.recording.groupsAdded).push(e)
  }
  end() {
    const e = this.recording,
      t = this.parts;
    if (this.recording = null, !e || !t) return;
    const s = t.towns.density;
    this.densityBefore && !qs(this.densityBefore, s) && (e.density = {
      before: this.densityBefore,
      after: s.slice()
    });
    const n = t.land.forest[t.face];
    if (this.forestBefore && !qs(this.forestBefore, n) && (e.forest = {
        face: t.face,
        before: this.forestBefore,
        after: n.slice()
      }), !(!e.steads.length && !e.roads.length && !e.goneSteads.length && !e.goneRoads.length && !e.density && !e.forest)) {
      for (e.label = this.labelFor(e), this.done.push(e), this.revision++; this.done.length > this.most;) this.done.shift(), this.dropped++;
      this.undone = []
    }
  }
  get steps() {
    return {
      done: this.done.length,
      undone: this.undone.length
    }
  }
  entries() {
    const e = (s, n) => (s.named || (s.label = this.labelFor(s)), {
        label: s.label,
        tool: s.tool,
        done: n
      }),
      t = (s, n) => s.map(i => e(i, n));
    return [...t(this.done, !0), ...t(this.undone.slice().reverse(), !1)]
  }
  get position() {
    return this.done.length
  }
  get fromStart() {
    return this.dropped === 0
  }
  goTo(e) {
    const t = Math.max(0, Math.min(e, this.done.length + this.undone.length));
    for (; this.done.length > t;) this.undo();
    for (; this.done.length < t && this.undone.length;) this.redo()
  }
  labelFor(e) {
    var h;
    const t = (h = this.parts) == null ? void 0 : h.describe,
      s = e.groupsAdded.map(l => t == null ? void 0 : t(l)).filter(l => !!l),
      n = l => l.charAt(0).toUpperCase() + l.slice(1),
      i = l => {
        let u = 0;
        for (const c of l) {
          if (c.what.kind === "track") continue;
          const d = c.what.points;
          for (let p = 1; p < d.length; p++) u += Math.hypot(d[p][0] - d[p - 1][0], d[p][1] - d[p - 1][1])
        }
        return u
      },
      r = l => l >= 1e3 ? `${(l/1e3).toFixed(1)} km` : `${Math.round(l/10)*10} m`,
      o = (l, u, c = `${u}s`) => `${l} ${l===1?u:c}`;
    switch (e.named = !(s.length === 1 && !s[0].name), e.tool) {
      case "road": {
        const l = i(e.roads);
        return l > 0 ? `Road · ${r(l)}` : "Road"
      }
      case "connect":
        return `Joined by road · ${r(i(e.roads))}`;
      case "fields": {
        const l = e.steads.reduce((u, c) => {
          var d;
          return u + (((d = c.what.plots) == null ? void 0 : d.length) ?? 0)
        }, 0);
        return l ? `Fields · ${o(l,"plot")}` : "Fields"
      }
      case "erase": {
        const l = [],
          u = e.goneSteads.filter(p => !p.what.fieldsOnly).length,
          c = e.goneSteads.length - u,
          d = e.goneRoads.filter(p => p.what.kind !== "track");
        return e.groupsGone.length > 1 || u > 1 ? l.push(o(Math.max(u, e.groupsGone.length), "home")) : u && l.push("a home"), c && l.push("fields"), d.length && l.push(o(d.length, "road")), e.forest && l.push("forest"), e.density && !u && l.push("town"), l.length ? `Erased ${l.join(", ")}` : "Erased"
      }
      case "woods":
        return "Forest planted";
      case "fell":
        return "Forest felled";
      default: {
        const l = s[0];
        return s.length === 1 && l.name ? `${n(l.kind)} · ${l.name}` : s.length > 1 ? o(s.length, l.kind) : e.density ? n(e.tool || "town") : e.steads.length ? o(e.steads.length, "homestead") : n(e.tool || "step")
      }
    }
  }
  get canUndo() {
    return this.done.length > 0
  }
  get canRedo() {
    return this.undone.length > 0
  }
  undo() {
    const e = this.done.pop();
    e && (this.play(e, !1), this.undone.push(e), this.revision++)
  }
  redo() {
    const e = this.undone.pop();
    e && (this.play(e, !0), this.done.push(e), this.revision++)
  }
  play(e, t) {
    const s = this.parts;
    if (!s || !this.steadAdd || !this.steadRemove || !this.roadAdd || !this.roadRemove) return;
    this.replaying = !0;
    const n = h => {
        for (const l of h) l.id = this.steadAdd(l.what).id
      },
      i = h => {
        for (const l of h) l.id !== null && this.steadRemove(l.id)
      },
      r = h => {
        var l;
        for (const u of h) {
          const c = u.what;
          u.id = ((l = this.roadAdd(c.points, c.kind, {
            name: c.name,
            laid: {
              points: c.points,
              heights: c.heights,
              bridge: c.bridge,
              joined: c.joined,
              first: c.first
            }
          })) == null ? void 0 : l.id) ?? null
        }
      },
      o = h => {
        for (const l of h) l.id !== null && this.roadRemove(l.id)
      };
    if (t) {
      r(e.roads), n(e.steads), o(e.goneRoads), i(e.goneSteads);
      for (const h of e.groupsAdded) s.addGroup(h);
      for (const h of e.groupsGone) s.removeGroup(h)
    } else {
      i(e.steads), o(e.roads), r(e.goneRoads), n(e.goneSteads);
      for (const h of e.groupsAdded) s.removeGroup(h);
      for (const h of e.groupsGone) s.addGroup(h)
    }
    e.density && s.towns.density.set(t ? e.density.after : e.density.before), e.forest && (s.land.forest[e.forest.face].set(t ? e.forest.after : e.forest.before), s.land.restamp(e.forest.face, 0, 0, gt - 1, gt - 1)), s.towns.layout(), this.replaying = !1
  }
}

function qs(a, e) {
  if (a.length !== e.length) return !1;
  for (let t = 0; t < a.length; t++)
    if (a[t] !== e[t]) return !1;
  return !0
}
const te = {
    strength: .5,
    width: 260,
    fall: 9,
    lean: .5,
    drops: .5,
    length: 1.1,
    size: .022,
    streaks: .55,
    reach: 40,
    ripples: 1,
    ringSize: 2.4,
    wetness: .8,
    splash: .8,
    light: 1
  },
  Ze = 4,
  ns = 3;

function Kn(a, e) {
  return a * ns ** e
}
const Vn = 1.24,
  ro = .5;

function lo(a, e) {
  return Vn * Kn(a, e)
}

function ho(a) {
  return lo(a, Ze - 1)
}

function co(a, e, t, s) {
  const n = e * Math.PI / 180,
    i = t * s;
  return [Math.cos(n) * i, -Math.max(a, .01), Math.sin(n) * i]
}

function Ct(a, e, t) {
  const s = (a + e) % t;
  return s < 0 ? s + t : s
}

function uo(a, e, t, s = 6, n = 40) {
  const i = Math.min(1, Math.max(0, e)),
    r = i > a ? s : n,
    o = 1 - Math.exp(-Math.max(t, 0) / Math.max(r, .001));
  return a + (i - a) * o
}

function fo(a, e, t, s, n = 1) {
  const i = Math.max(0, t) * .06,
    r = Math.max(0, s) * n,
    o = [.92, .96, 1];
  return [0, 1, 2].map(h => (a[h] * Math.PI * .36 + e[h] * i) * r * o[h])
}

function Ks(a, e) {
  const t = Math.floor(a / Ze);
  return Math.round(Math.min(1, Math.max(0, e)) * t) * Ze
}
const Pe = ["clear", "cumulus", "mist", "rain"],
  Yn = {
    clear: "clear sky",
    cumulus: "drifting cumulus",
    mist: "low valley mist",
    rain: "passing rain shower"
  };

function mo() {
  return {
    clear: {
      cloud: 0,
      cloudLight: 1,
      haze: .35,
      hazeHeight: 1,
      rain: 0,
      light: 1
    },
    cumulus: {
      cloud: 1,
      cloudLight: 1,
      haze: 1,
      hazeHeight: 1,
      rain: 0,
      light: 1
    },
    mist: {
      cloud: .4,
      cloudLight: .95,
      haze: 60,
      hazeHeight: .22,
      rain: 0,
      light: .94
    },
    rain: {
      cloud: 1.75,
      cloudLight: .42,
      haze: 8,
      hazeHeight: .9,
      rain: 1,
      light: .78
    }
  }
}
const po = ["cloud", "cloudLight", "haze", "hazeHeight", "rain", "light"];

function go(a, e, t = {}) {
  const s = Math.min(3, Math.max(0, Number.isFinite(a) ? a : 1)),
    n = Math.min(2, Math.floor(s)),
    i = s - n,
    r = i * i * (3 - 2 * i),
    o = e[Pe[n]],
    h = e[Pe[n + 1]];
  for (const l of po) t[l] = o[l] * (1 - r) + h[l] * r;
  return t
}

function as(a) {
  const e = Math.min(3, Math.max(0, Math.round(a)));
  return Yn[Pe[e]]
}

function wo(a, e) {
  const t = Math.min(e.windMost, Math.max(0, a / Math.max(e.windRef, .1))),
    s = Math.min(2, Math.max(.4, 1 + e.windPace * (t - 1)));
  return {
    push: t,
    pace: s
  }
}
const Jn = {
    on: !0,
    viewButtons: !0,
    arc: !0,
    arcReadout: !0,
    arcGhost: !0,
    arcDetents: !0,
    arcGates: !0,
    arcLower: !0,
    arcTicks: !0,
    arcSnap: !0,
    arcSkySun: !1,
    arcSize: 1,
    arcFaint: .45,
    arcGlide: 1.2,
    frame: !0,
    frameRails: !0,
    frameCursor: !0,
    frameCoords: !0,
    frameCardinals: !0,
    frameProfile: !0,
    frameWaterTable: !0,
    frameCorners: !0,
    frameGap: .035,
    frameMinor: 4,
    frameBack: .3,
    frameLineWidth: 1,
    frameProfileKind: "skyline",
    frameProfileScale: 2,
    frameProfileFill: .14,
    frameMeasure: "off",
    frameTableLow: -20,
    frameTableHigh: 30,
    compass: !0,
    compassWind: !0,
    compassWeather: !0,
    compassLetters: !0,
    compassReadout: !0,
    compassTurns: !0,
    compassTilt: .85,
    compassSize: 184,
    ivory: "#f4e6cb",
    heroGlide: 1.6,
    northGlide: .7,
    windDrives: !0,
    windCalm: .5,
    windBrisk: 18,
    windRef: 9,
    windMost: 2.2,
    windPace: .5,
    weather: 1,
    weatherDrives: !0,
    weatherDetent: .06,
    weatherStops: mo(),
    rainStrength: te.strength,
    rainWidth: te.width,
    rainFall: te.fall,
    rainLean: te.lean,
    rainDrops: te.drops,
    rainLength: te.length,
    rainDropSize: te.size,
    rainStreaks: te.streaks,
    rainReach: te.reach,
    rainRings: te.ripples,
    rainRingSize: te.ringSize,
    rainWet: te.wetness,
    rainSplash: te.splash,
    rainLight: te.light,
    strength: .8,
    line: "#b8c8dc",
    warm: "#f2b56b",
    cool: "#7fdcf0"
  },
  wt = "hs-instruments-changed";

function bo(a, e = Jn, t = "view") {
  a.section(t, "Map instruments", !0).bind(e, "on", {
    label: "instruments",
    doc: "The cartographic instruments round the board: the day’s arc, the frame, the compass."
  }).bind(e, "strength", {
    label: "strength",
    range: {
      min: 0,
      max: 1,
      step: .01
    },
    doc: "How strongly the instruments show."
  }).bind(e, "line", {
    label: "line colour",
    doc: "Their hairlines’ colour."
  }).bind(e, "warm", {
    label: "warm colour",
    doc: "The warm accent: the sun, the wind."
  }).bind(e, "cool", {
    label: "cool colour",
    doc: "The cool accent: the water, the weather."
  }), a.section(t, "Views", !0).bind(e, "viewButtons", {
    label: "dock buttons",
    doc: "The dock’s buttons for the views: frame the board (B), plan view (U), measure (M), photo mode (P). Their keys and the frame’s corners work either way."
  }), a.section(t, "Day arc").bind(e, "arc", {
    label: "arc",
    doc: "The day as a ring round the board, the orb on it."
  }).bind(e, "arcReadout", {
    label: "readout",
    doc: "The hour and the sun’s height by the orb while it’s touched."
  }).bind(e, "arcGhost", {
    label: "ghost orb",
    doc: "The other orb, waiting under the horizon."
  }).bind(e, "arcDetents", {
    label: "detents",
    doc: "Dawn, noon and dusk marked on the ring."
  }).bind(e, "arcGates", {
    label: "horizon gates",
    doc: "Where the ring meets the horizon: dragged, they tilt it."
  }).bind(e, "arcLower", {
    label: "lower track",
    doc: "The faint dashed half of the ring under the slab."
  }).bind(e, "arcTicks", {
    label: "ticks",
    doc: "Degree ticks along the upper track (every 5°, the hours longer)."
  }).bind(e, "arcSnap", {
    label: "snap",
    doc: "The detents pull the orb to them as it’s dragged by."
  }).bind(e, "arcSkySun", {
    label: "sky’s sun too",
    doc: "The sky’s own sun disc in the black as well (off: the orb is the sun while the arc’s shown, so there aren’t two)."
  }).bind(e, "arcSize", {
    label: "size",
    range: {
      min: .6,
      max: 1.6,
      step: .01
    },
    doc: "The ring’s size, × half the board (1: through its east and west borders)."
  }).bind(e, "arcFaint", {
    label: "lower strength",
    range: {
      min: 0,
      max: 1,
      step: .01
    },
    doc: "How strongly the dashed lower track shows."
  }).bind(e, "arcGlide", {
    label: "glide (s)",
    range: {
      min: .2,
      max: 4,
      step: .05
    },
    doc: "How long a click on the track takes to glide there (the ghost’s flip half as long again)."
  }), a.section(t, "Frame").bind(e, "frame", {
    label: "frame",
    doc: "The perimeter frame round the board."
  }).bind(e, "frameRails", {
    label: "rails",
    doc: "The surveyor rails and their ticks."
  }).bind(e, "frameCursor", {
    label: "mouse on rails",
    doc: "A small mark on each rail where the mouse is over the board."
  }).bind(e, "frameCoords", {
    label: "coordinates",
    doc: "The grid’s coordinates along the rails."
  }).bind(e, "frameCardinals", {
    label: "cardinal letters",
    doc: "N, E, S and W past the rails (east where the sun rises): a click turns the camera to look that way."
  }).bind(e, "frameProfile", {
    label: "profile",
    doc: "The land’s profile along the front edges."
  }).bind(e, "frameWaterTable", {
    label: "water table",
    doc: "The water-table line and its handle (drag it up or down; a double click puts it back)."
  }).bind(e, "frameCorners", {
    label: "corners",
    doc: "The corners’ registration marks: the front frames the board, the left is photo mode, the right the measurements, the back the plan view."
  }).bind(e, "frameGap", {
    label: "rails out",
    range: {
      min: .005,
      max: .12,
      step: .001
    },
    doc: "How far outside the borders the rails start, a share of the board."
  }).bind(e, "frameMinor", {
    label: "minor ticks",
    range: {
      min: 0,
      max: 10,
      step: 1
    },
    doc: "Minor ticks between the major ones (one at each of the grid’s cells)."
  }).bind(e, "frameBack", {
    label: "back rails",
    range: {
      min: 0,
      max: 1,
      step: .01
    },
    doc: "How much the rails along the back borders show."
  }).bind(e, "frameLineWidth", {
    label: "line width",
    range: {
      min: .5,
      max: 3,
      step: .05
    },
    doc: "The frame’s hairlines’ width (px)."
  }).bind(e, "frameProfileKind", {
    label: "profile shows",
    choices: {
      skyline: "skyline",
      "edge cut": "edge",
      section: "section"
    },
    doc: "The skyline (the highest ground across the board: its whole relief), the cut at the border, or the section through the middle of the view."
  }).bind(e, "frameProfileScale", {
    label: "profile height",
    range: {
      min: .5,
      max: 5,
      step: .05
    },
    doc: "The profile’s heights × this (the water-table line’s with them)."
  }).bind(e, "frameProfileFill", {
    label: "profile fill",
    range: {
      min: 0,
      max: .6,
      step: .01
    },
    doc: "How strongly the profile’s fill shows (0: the line alone)."
  }).bind(e, "frameMeasure", {
    label: "measure",
    choices: {
      none: "off",
      span: "span",
      km: "km"
    },
    doc: "The edge measurements (the right-hand corner mark steps through them): the span and highest point, or a kilometre’s ticks."
  }).bind(e, "frameTableLow", {
    label: "table lowest",
    range: {
      min: -60,
      max: 0,
      step: 1
    },
    doc: "The lowest the handle takes the water table (m)."
  }).bind(e, "frameTableHigh", {
    label: "table highest",
    range: {
      min: 0,
      max: 80,
      step: 1
    },
    doc: "The highest the handle takes the water table (m)."
  }), a.section(t, "Compass").bind(e, "compass", {
    label: "compass",
    doc: "The compass rose, bottom left."
  }).bind(e, "compassWind", {
    label: "wind",
    doc: "The wind’s needle on the rose."
  }).bind(e, "compassWeather", {
    label: "weather",
    doc: "The weather’s arc round the rose."
  }).bind(e, "compassLetters", {
    label: "letters",
    doc: "The cardinal letters round the rose."
  }).bind(e, "compassReadout", {
    label: "readout",
    doc: "The wind’s and the weather’s readout by the rose while they’re touched."
  }).bind(e, "compassTurns", {
    label: "turns",
    doc: "The rose turns with the camera (off: north always up)."
  }).bind(e, "compassTilt", {
    label: "lies down",
    range: {
      min: 0,
      max: 1,
      step: .01
    },
    doc: "How much the rose lies down on the board as the camera tilts (0: flat on the screen)."
  }).bind(e, "compassSize", {
    label: "size",
    range: {
      min: 110,
      max: 320,
      step: 1
    },
    doc: "The rose’s size across (px)."
  }).bind(e, "ivory", {
    label: "needle colour",
    doc: "The wind’s needle’s colour."
  }).bind(e, "heroGlide", {
    label: "home glide",
    range: {
      min: 0,
      max: 5,
      step: .05
    },
    doc: "Seconds the camera takes back to its first view (a click on the star)."
  }).bind(e, "northGlide", {
    label: "north glide",
    range: {
      min: 0,
      max: 3,
      step: .05
    },
    doc: "Seconds the camera takes round to face north (a click on the N)."
  }), a.section(t, "Compass wind").bind(e, "windDrives", {
    label: "one wind",
    doc: "The needle’s wind (the clouds’) bends the trees and the grass its way too (off: each keeps its own)."
  }).bind(e, "windCalm", {
    label: "calm",
    range: {
      min: 0,
      max: 5,
      step: .1
    },
    doc: "The needle’s least speed (m/s)."
  }).bind(e, "windBrisk", {
    label: "brisk",
    range: {
      min: 5,
      max: 60,
      step: .5
    },
    doc: "The needle’s most speed (m/s)."
  }).bind(e, "windRef", {
    label: "as set at",
    range: {
      min: 1,
      max: 30,
      step: .5
    },
    doc: "At this speed (m/s) the trees and grass sway as their own settings have them."
  }).bind(e, "windMost", {
    label: "most sway",
    range: {
      min: 1,
      max: 5,
      step: .05
    },
    doc: "The most the trees and grass sway, × their own."
  }).bind(e, "windPace", {
    label: "quickens",
    range: {
      min: 0,
      max: 1,
      step: .01
    },
    doc: "How much quicker the sway comes and goes in a brisk wind."
  }), a.section(t, "Compass weather").bind(e, "weatherDrives", {
    label: "changes the sky",
    doc: "The weather changes the sky (off: the sky as the Sky tab has it)."
  }).bind(e, "weatherDetent", {
    label: "detents",
    range: {
      min: 0,
      max: .25,
      step: .01
    },
    doc: "The bead rests at each stop within this much of it."
  }).bind(e, "rainStrength", {
    label: "rain",
    range: {
      min: 0,
      max: 1,
      step: .01
    },
    doc: "How thick the rain’s shafts are under a full shower: from afar, grey falls under the raining clouds; inside, a mist that greys what’s far."
  }).bind(e, "rainWidth", {
    label: "rain width",
    range: {
      min: 60,
      max: 700,
      step: 5
    },
    doc: "How big the shafts’ broken parts are (m): thinner and thicker in patches that go with the clouds."
  }).bind(e, "rainFall", {
    label: "rain fall",
    range: {
      min: .5,
      max: 40,
      step: .5
    },
    doc: "How fast the drops fall (m/s)."
  }).bind(e, "rainLean", {
    label: "rain lean",
    range: {
      min: 0,
      max: 1.5,
      step: .01
    },
    doc: "How much of the wind’s speed the drops drift with as they fall (0: straight down; 1: all of it). The shafts lean with them."
  }).bind(e, "rainDrops", {
    label: "drops",
    range: {
      min: 0,
      max: 1,
      step: .01
    },
    doc: "How many streaks of falling rain round the eye, a share of the most (0: none)."
  }).bind(e, "rainLength", {
    label: "drop length",
    range: {
      min: .1,
      max: 6,
      step: .05
    },
    doc: "A streak’s length (m) in the nearest shell round the eye (each drop’s blur as it falls); the farther shells’ a little longer."
  }).bind(e, "rainDropSize", {
    label: "drop width",
    range: {
      min: .002,
      max: .12,
      step: .001
    },
    doc: "A streak’s width (m) in the nearest shell. Under a pixel and a bit it shows fainter, not thinner; wider than a few pixels (too near), it fades."
  }).bind(e, "rainStreaks", {
    label: "streaks",
    range: {
      min: 0,
      max: 1.5,
      step: .01
    },
    doc: "How strongly the streaks round the eye show."
  }).bind(e, "rainReach", {
    label: "drops reach",
    range: {
      min: 5,
      max: 200,
      step: 1
    },
    doc: "How far round the eye (m) the nearest shell of streaks reaches; the other three 3, 9 and 27 times as far."
  }).bind(e, "rainRings", {
    label: "rings",
    range: {
      min: 0,
      max: 3,
      step: .01
    },
    doc: "How strongly the rain’s rings show on the water."
  }).bind(e, "rainRingSize", {
    label: "ring spacing",
    range: {
      min: .3,
      max: 8,
      step: .05
    },
    doc: "How far apart (m) the drops that make the rings fall; the rings a third of that across at most."
  }).bind(e, "rainWet", {
    label: "wet ground",
    range: {
      min: 0,
      max: 1,
      step: .01
    },
    doc: "How wet the ground looks where it’s rained (darker; glossy on the roads and yards, puddles on them): it wets in seconds and dries over a minute or so."
  }).bind(e, "rainSplash", {
    label: "splashes",
    range: {
      min: 0,
      max: 2,
      step: .01
    },
    doc: "How strongly the drops’ splashes show on the ground close to (from a hundred metres or so in)."
  }).bind(e, "rainLight", {
    label: "rain light",
    range: {
      min: .1,
      max: 3,
      step: .01
    },
    doc: "How bright the rain is, × the light the cloud over it lets through."
  });
  for (const s of Pe) {
    const n = e.weatherStops[s];
    a.section(t, `Weather: ${Yn[s]}`).bind(n, "cloud", {
      label: "cumulus",
      range: {
        min: 0,
        max: 3,
        step: .01
      },
      doc: "How much of the cumulus’s cover there is, × the Sky tab’s (past 1: fuller, denser)."
    }).bind(n, "cloudLight", {
      label: "cloud light",
      range: {
        min: .1,
        max: 2,
        step: .01
      },
      doc: "How much light the cumulus take, × theirs (less: greyer, darker bases)."
    }).bind(n, "haze", {
      label: "haze",
      range: {
        min: 0,
        max: 120,
        step: .5
      },
      doc: "The air’s haze, × the Sky tab’s."
    }).bind(n, "hazeHeight", {
      label: "haze height",
      range: {
        min: .1,
        max: 3,
        step: .01
      },
      doc: "How high the haze lies, × the Sky tab’s (less: down in the valleys)."
    }).bind(n, "rain", {
      label: "rain",
      range: {
        min: 0,
        max: 1,
        step: .01
      },
      doc: "Rain under the clouds."
    }).bind(n, "light", {
      label: "light",
      range: {
        min: .3,
        max: 1.5,
        step: .01
      },
      doc: "The light on the board, × the picture’s exposure."
    })
  }
}
const Xn = new Set(["seed", "hour", "pace", "tool", "at", "cam", "film", "s", "debug", "dev"]),
  oe = 1 / 60;

function _s(a) {
  var l, u, c;
  const e = new URLSearchParams(a),
    s = {
      settings: Fa(e, Xn)
    },
    n = Number(e.get("seed"));
  Number.isInteger(n) && n > 0 && (s.seed = n);
  const i = (l = Ns(e.get("hour"), 1)) == null ? void 0 : l[0];
  i !== void 0 && (s.hour = i >= 0 && i < 24 ? i : (i % 24 + 24) % 24);
  const r = (u = Ns(e.get("pace"), 1)) == null ? void 0 : u[0];
  r !== void 0 && r >= 0 && (s.hourRate = r * oe);
  const o = (c = e.get("tool")) == null ? void 0 : c.trim();
  o && (s.tool = o);
  const h = Pa(e);
  return h && (s.camera = h), s
}

function zt(a, e = []) {
  const t = [];
  a.seed !== null && t.push(["seed", String(a.seed)]), a.hour !== null && t.push(["hour", pt(a.hour, 3)]), a.hourRate !== null && t.push(["pace", pt(a.hourRate / oe, 3)]), a.tool !== null && t.push(["tool", a.tool]), a.camera && t.push(...Ha(a.camera));
  for (const [s, n] of e) Xn.has(s) || t.push([s, n]);
  return Ia(t)
}
const Qn = [1, 8, 32],
  yo = ks;

function Xe(a) {
  const e = Math.floor((a % 24 + 24) % 24),
    t = Math.floor((a - Math.floor(a)) * 60);
  return `${String(e).padStart(2,"0")}:${String(t).padStart(2,"0")}`
}

function Zn(a, e) {
  const t = yo(a, e),
    s = (a % 24 + 24) % 24,
    n = s > 12;
  return t < -.16 ? "Night" : t < .02 ? n ? "Dusk" : "Dawn" : t < .28 ? n ? "Golden hour" : "Morning" : s < 11 ? "Morning" : s < 14.5 ? "Midday" : "Afternoon"
}

function vo(a) {
  const e = 24 / (oe * a);
  return e >= 60 ? `${Math.round(e/60)} min` : `${Math.round(e)} s`
}
const xo = "http://www.w3.org/2000/svg",
  Oe = Math.PI / 180,
  Me = 30,
  ee = 24 * Me,
  ft = [{
    ring: 6.05,
    day: "Dawn",
    night: "Dusk"
  }, {
    ring: 12,
    day: "Noon",
    night: "Midnight"
  }, {
    ring: 17.95,
    day: "Dusk",
    night: "Dawn"
  }],
  Ft = .45,
  Vs = .15,
  be = {
    orb: 19,
    ghost: 15,
    gate: 13,
    track: 7
  },
  Ys = 4,
  ko = 380,
  Mo = .25,
  _o = 10,
  So = 90,
  To = 3.5,
  Lo = 7,
  $o = 450,
  Js = 5,
  Xs = a => a < .5 ? 2 * a * a : 1 - (-2 * a + 2) ** 2 / 2,
  Pt = a => (a % 24 + 24) % 24,
  ot = a => ((a - 6) % 24 + 24) % 24 + 6,
  U = a => (Math.abs(a) < 1e5 ? a : Math.sign(a) * 1e5).toFixed(1),
  Eo = `
<defs>
  <radialGradient id="hs-arc-sun" cx="42%" cy="38%" r="65%">
    <stop offset="0" stop-color="#fff1c9"/>
    <stop offset="0.35" stop-color="#ffc874"/>
    <stop offset="0.75" stop-color="#e48a45"/>
    <stop offset="1" stop-color="#a9532a"/>
  </radialGradient>
  <radialGradient id="hs-arc-sun-glow">
    <stop offset="0" stop-color="#ffb468" stop-opacity="0.5"/>
    <stop offset="0.45" stop-color="#ff9a52" stop-opacity="0.16"/>
    <stop offset="1" stop-color="#ff8a40" stop-opacity="0"/>
  </radialGradient>
  <radialGradient id="hs-arc-moon" cx="40%" cy="36%" r="70%">
    <stop offset="0" stop-color="#ffffff"/>
    <stop offset="0.55" stop-color="#dfe5ee"/>
    <stop offset="1" stop-color="#9aa6b8"/>
  </radialGradient>
  <radialGradient id="hs-arc-moon-glow">
    <stop offset="0" stop-color="#dfe8ff" stop-opacity="0.3"/>
    <stop offset="1" stop-color="#dfe8ff" stop-opacity="0"/>
  </radialGradient>
</defs>
<g class="hs-arc__lower"><path class="hs-arc__dashes-edge"/><path class="hs-arc__dashes"/></g>
<g class="hs-arc__upper">
  <path class="hs-arc__edge"/>
  <path class="hs-arc__line"/>
  <path class="hs-arc__ticks"/>
</g>
<g class="hs-arc__gates">
  <g class="hs-arc__gate"><path/></g>
  <g class="hs-arc__gate"><path/></g>
</g>
<g class="hs-arc__detents">
  ${ft.map(()=>'<g class="hs-arc__detent"><path class="hs-arc__diamond" d="M0 -3.4L3.4 0L0 3.4L-3.4 0Z"/><text class="hs-arc__name"></text></g>').join("")}
</g>
${["moon","sun"].map(a=>`<g class="hs-arc__orb hs-arc__orb--${a}">
  <g class="hs-arc__body">
    <circle class="hs-arc__glow" r="${a==="sun"?30:22}" fill="url(#hs-arc-${a}-glow)"/>
    <circle class="hs-arc__ghost-ring" r="${a==="sun"?15:13}"/>
    <circle class="hs-arc__ring hs-arc__ring--inner" r="${a==="sun"?15:13.5}"/>
    ${a==="sun"?'<circle class="hs-arc__ring hs-arc__ring--outer" r="21"/><circle class="hs-arc__ring hs-arc__ring--marks" r="21"/>':""}
    <circle class="hs-arc__disc" r="${a==="sun"?9.5:8}" fill="url(#hs-arc-${a})"/>
    ${a==="moon"?'<circle class="hs-arc__mare" cx="-2.4" cy="1.6" r="2.3"/><circle class="hs-arc__mare" cx="2.2" cy="-2" r="1.5"/><circle class="hs-arc__mare" cx="2.6" cy="2.9" r="1"/>':""}
  </g>
</g>`).join("")}
<text class="hs-arc__readout"></text>
`;
class jo {
  constructor() {
    g(this, "svg", null);
    g(this, "els", null);
    g(this, "written", new Map);
    g(this, "look", "");
    g(this, "canvas", null);
    g(this, "size", {
      w: 1,
      h: 1
    });
    g(this, "resize", null);
    g(this, "leave", () => this.setHover(null));
    g(this, "discShown", null);
    g(this, "centre", new K);
    g(this, "radius", 1);
    g(this, "west", new K);
    g(this, "noon", new K);
    g(this, "vx", new Float64Array(ee));
    g(this, "vy", new Float64Array(ee));
    g(this, "vz", new Float64Array(ee));
    g(this, "sx", new Float64Array(ee));
    g(this, "sy", new Float64Array(ee));
    g(this, "front", new Uint8Array(ee));
    g(this, "near", Js);
    g(this, "camera", null);
    g(this, "p", new K);
    g(this, "q", new K);
    g(this, "at", {
      sun: {
        x: 0,
        y: 0,
        front: !1
      },
      moon: {
        x: 0,
        y: 0,
        front: !1
      },
      gates: [{
        x: 0,
        y: 0,
        front: !1
      }, {
        x: 0,
        y: 0,
        front: !1
      }],
      active: "sun",
      shown: !1
    });
    g(this, "hover", null);
    g(this, "hold", null);
    g(this, "glide", null);
    g(this, "lastClick", -1e9);
    g(this, "seenUntil", 0);
    g(this, "note", null);
    g(this, "lastRing", null);
    g(this, "lastOrb", null);
    g(this, "drawn", new Float64Array(40));
    g(this, "drawnState", "");
    g(this, "keys", new WeakMap);
    g(this, "nextKey", 1)
  }
  update(e, t) {
    const s = t.settings,
      n = t.scene,
      i = s.on && s.arc && !n.photo;
    if (this.discShown = n.sky.discShown, this.discShown.value = i && !s.arcSkySun ? 0 : 1, !i) {
      this.svg && this.show(this.svg, !1), this.hold = null, this.glide = null, this.setHover(null), this.at.shown = !1;
      return
    }
    this.mount(t), this.show(this.svg, !0);
    const r = this.glide;
    r && (r.t = Math.min(1, r.t + e / r.seconds), n.setHour(Pt(r.from + r.span * Xs(r.t))), r.t >= 1 && (this.glide = null)), !this.unchanged(t) && (this.frame(t), this.draw(t))
  }
  unchanged(e) {
    var p, f;
    const {
      camera: t,
      scene: s,
      settings: n
    } = e, i = s.sky.settings;
    t.updateMatrixWorld();
    const r = performance.now();
    this.note && r > this.note.until && (this.note = null);
    const o = this.drawn;
    let h = !0;
    const l = (b, y) => {
        o[b] !== y && (o[b] = y, h = !1)
      },
      u = t.matrixWorld.elements,
      c = t.projectionMatrix.elements;
    for (let b = 0; b < 16; b++) l(b, u[b]), l(16 + b, c[b]);
    l(32, s.hour), l(33, i.lean), l(34, i.turn), l(35, this.size.w), l(36, this.size.h), l(37, s.hourRate), l(38, e.board.size);
    const d = [this.hover, ((p = this.hold) == null ? void 0 : p.kind) ?? "", r < this.seenUntil, ((f = this.note) == null ? void 0 : f.text) ?? "", n.strength, n.line, n.warm, n.cool, n.arcSize, n.arcFaint, n.arcLower, n.arcTicks, n.arcGhost, n.arcGates, n.arcDetents, n.arcReadout].join("|");
    return d !== this.drawnState && (this.drawnState = d, h = !1), h
  }
  frame(e) {
    const {
      board: t,
      scene: s,
      settings: n
    } = e, i = s.sky, r = t.size / 2;
    i.sunAt(18, this.west), i.sunAt(12, this.noon);
    const o = Math.max(Math.abs(this.west.x), Math.abs(this.west.z), .5);
    this.radius = r * n.arcSize / o, this.centre.set(r, 0, r);
    const h = e.camera;
    this.camera = h, this.near = Math.max(h.near * 1.05, Js);
    const l = h.matrixWorldInverse.elements;
    for (let u = 0; u < ee; u++) {
      this.ringPoint(6 + u / Me, this.p);
      const {
        x: c,
        y: d,
        z: p
      } = this.p, f = l[0] * c + l[4] * d + l[8] * p + l[12], b = l[1] * c + l[5] * d + l[9] * p + l[13], y = l[2] * c + l[6] * d + l[10] * p + l[14];
      this.vx[u] = f, this.vy[u] = b, this.vz[u] = y;
      const w = y < -this.near;
      if (this.front[u] = w ? 1 : 0, w) {
        const v = this.toScreen(f, b, y);
        this.sx[u] = v.x, this.sy[u] = v.y
      }
    }
  }
  ringPoint(e, t) {
    const s = (e - 6) / 12 * Math.PI;
    return t.copy(this.west).multiplyScalar(-Math.cos(s)).addScaledVector(this.noon, Math.sin(s)).multiplyScalar(this.radius).add(this.centre)
  }
  toScreen(e, t, s) {
    const n = this.camera.projectionMatrix.elements,
      i = n[0] * e + n[4] * t + n[8] * s + n[12],
      r = n[1] * e + n[5] * t + n[9] * s + n[13],
      o = n[3] * e + n[7] * t + n[11] * s + n[15];
    return {
      x: (i / o + 1) / 2 * this.size.w,
      y: (1 - r / o) / 2 * this.size.h
    }
  }
  screen(e) {
    const t = this.camera.matrixWorldInverse.elements,
      s = t[0] * e.x + t[4] * e.y + t[8] * e.z + t[12],
      n = t[1] * e.x + t[5] * e.y + t[9] * e.z + t[13],
      i = t[2] * e.x + t[6] * e.y + t[10] * e.z + t[14];
    return i >= -this.near ? {
      x: 0,
      y: 0,
      front: !1
    } : {
      ...this.toScreen(s, n, i),
      front: !0
    }
  }
  ringScreen(e) {
    return this.screen(this.ringPoint(e, this.q))
  }
  outward(e, t) {
    this.ringPoint(e, this.p);
    const s = this.q.copy(this.p).sub(this.centre).multiplyScalar(.03).add(this.p),
      n = this.screen(s);
    let i = n.x - t.x,
      r = n.y - t.y,
      o = Math.hypot(i, r);
    if (!n.front || o < .5) {
      const h = this.ringScreen(e - .05),
        l = this.ringScreen(e + .05);
      if (i = l.y - h.y, r = -(l.x - h.x), o = Math.hypot(i, r), o < 1e-6) return {
        x: 0,
        y: -1
      };
      r > 0 && (i = -i, r = -r)
    }
    return {
      x: i / o,
      y: r / o
    }
  }
  trace(e, t, s) {
    let n = "",
      i = !1;
    const r = this.near;
    for (let o = e; o < t; o++) {
      if (s && (o - e) % (s[0] + s[1]) >= s[0]) {
        i = !1;
        continue
      }
      const h = o % ee,
        l = (o + 1) % ee,
        u = this.front[h],
        c = this.front[l];
      if (!u && !c) {
        i = !1;
        continue
      }
      let d = this.sx[h],
        p = this.sy[h],
        f = this.sx[l],
        b = this.sy[l];
      if (!u || !c) {
        const y = (-r - this.vz[h]) / (this.vz[l] - this.vz[h]),
          w = this.toScreen(this.vx[h] + (this.vx[l] - this.vx[h]) * y, this.vy[h] + (this.vy[l] - this.vy[h]) * y, -r);
        u ? (f = w.x, b = w.y) : (d = w.x, p = w.y, i = !1)
      }
      i || (n += `M${U(d)} ${U(p)}`), n += `L${U(f)} ${U(b)}`, i = !!c
    }
    return n
  }
  draw(e) {
    var W, Y, N, F;
    const t = this.els,
      s = e.settings,
      n = e.scene,
      i = n.sky.settings.lean,
      r = n.hour,
      o = performance.now(),
      h = `${s.strength}|${s.line}|${s.warm}|${s.cool}|${s.arcFaint}`;
    if (h !== this.look) {
      this.look = h;
      const $ = this.svg.style;
      $.opacity = String(s.strength), $.setProperty("--hs-arc-line", s.line), $.setProperty("--hs-arc-warm", s.warm), $.setProperty("--hs-arc-cool", s.cool), $.setProperty("--hs-arc-faint", String(s.arcFaint))
    }
    const l = ee / 2,
      u = this.trace(0, l);
    this.attr(t.line, "d", u), this.attr(t.edge, "d", u);
    const c = s.arcLower ? this.trace(l, ee, [4, 4]) : "";
    this.attr(t.dashes, "d", c), this.attr(t.dashesEdge, "d", c), this.show(t.lower, s.arcLower);
    let d = "";
    if (s.arcTicks)
      for (let $ = 10; $ < l; $ += 10) {
        if (!this.front[$]) continue;
        const C = 6 + $ / Me;
        if (s.arcDetents && ft.some(D => Math.abs(D.ring - C) < .2)) continue;
        const R = {
            x: this.sx[$],
            y: this.sy[$],
            front: !0
          },
          z = this.outward(C, R),
          H = $ % Me === 0 ? Lo : To;
        d += `M${U(R.x+z.x*1.5)} ${U(R.y+z.y*1.5)}l${U(z.x*H)} ${U(z.y*H)}`
      }
    this.attr(t.ticks, "d", d);
    const p = ks(r, i),
      b = (((W = this.hold) == null ? void 0 : W.kind) === "orb" ? this.hold.orb : null) ?? (p >= 0 ? "sun" : "moon");
    this.at.active = b, this.at.sun = this.ringScreen(r), this.at.moon = this.ringScreen(r + 12);
    const y = n.hourRate > 0;
    for (const $ of ["sun", "moon"]) {
      const C = t.orbs[$],
        R = this.at[$],
        z = $ === b,
        H = R.front && (z || s.arcGhost);
      if (this.show(C, H), !H) continue;
      this.attr(C, "transform", `translate(${U(R.x)} ${U(R.y)})`);
      const D = z ? "orb" : "ghost";
      this.attr(C, "class", `hs-arc__orb hs-arc__orb--${$} ${z?"is-active":"is-ghost"}${this.hover===D?" is-hover":""}${z&&((Y=this.hold)==null?void 0:Y.kind)==="orb"?" is-held":""}${z&&y?" is-live":""}`)
    }
    this.show(t.gates, s.arcGates);
    for (const $ of [0, 1]) {
      const C = $ === 0 ? 6 : 18,
        R = this.ringScreen(C);
      this.at.gates[$] = R;
      const z = t.gate[$];
      if (!s.arcGates || !R.front) {
        this.show(z, !1);
        continue
      }
      this.show(z, !0);
      const H = this.ringScreen(C - .05),
        D = this.ringScreen(C + .05),
        Z = Math.atan2(D.y - H.y, D.x - H.x),
        X = 9,
        J = 40 * Oe;
      let me = "";
      for (const tt of [1, -1]) {
        const ce = Z + tt * Math.PI / 2,
          st = Math.cos(ce - J) * X,
          Lt = Math.sin(ce - J) * X,
          ja = Math.cos(ce + J) * X,
          Aa = Math.sin(ce + J) * X;
        me += `M${U(st)} ${U(Lt)}A${X} ${X} 0 0 1 ${U(ja)} ${U(Aa)}`
      }
      this.attr(z, "transform", `translate(${U(R.x)} ${U(R.y)})`), this.attr(z.firstElementChild, "d", me);
      const He = this.hover === `gate${$}` || ((N = this.hold) == null ? void 0 : N.kind) === "gate" && this.hold.which === $;
      this.attr(z, "class", `hs-arc__gate${He?" is-hover":""}`)
    }
    const w = ((F = this.hold) == null ? void 0 : F.kind) === "gate" ? this.hold.which : null,
      v = this.hover === "gate0" ? 0 : this.hover === "gate1" ? 1 : null,
      x = w ?? v,
      T = x === null ? null : x === 0 ? 6 : 18,
      _ = !!this.hover || !!this.hold;
    this.show(t.detents, s.arcDetents);
    const k = ot(b === "sun" ? r : r + 12);
    let E = null;
    s.arcDetents && ft.forEach(($, C) => {
      const R = t.detent[C],
        z = this.ringScreen($.ring);
      if (!z.front) {
        this.show(R, !1);
        return
      }
      this.show(R, !0), this.attr(R, "transform", `translate(${U(z.x)} ${U(z.y)})`);
      const H = this.outward($.ring, z),
        D = t.names[C];
      this.attr(D, "x", U(H.x * 15)), this.attr(D, "y", U(H.y * 15 + 3)), this.attr(D, "text-anchor", H.x > .35 ? "start" : H.x < -.35 ? "end" : "middle");
      const Z = b === "sun" ? $.day : $.night;
      D.textContent !== Z && (D.textContent = Z);
      const X = Math.abs(k - $.ring) < .9 || T !== null && Math.abs(T - $.ring) < .5;
      Math.abs(k - $.ring) < .2 && (E = Z), this.attr(R, "class", `hs-arc__detent${_&&!X?" is-named":""}`);
      const J = this.lastRing;
      J !== null && this.lastOrb === b && Math.abs(k - J) < 3 && (J - $.ring) * (k - $.ring) < 0 && t.diamonds[C].animate([{
        transform: "scale(2.6)",
        opacity: 1
      }, {
        transform: "scale(1)",
        opacity: .85
      }], {
        duration: 650,
        easing: "cubic-bezier(.2,.7,.3,1)"
      })
    }), this.lastRing = k, this.lastOrb = b;
    const S = t.readout;
    (this.hold && this.hold.kind !== "ghost" || this.hover === "orb" || this.hover === "track" || x !== null || this.glide) && (this.seenUntil = o + $o), this.note && o > this.note.until && (this.note = null);
    const M = s.arcReadout && (o < this.seenUntil || !!this.note);
    let L = "",
      A = this.at[b],
      P = k;
    if (x !== null && T !== null) {
      const $ = 90 - Math.atan(Math.abs(i)) / Oe,
        C = $ >= 58 ? " · SUMMER" : $ <= 32 ? " · WINTER" : "";
      L = `NOON ${Math.round($)}°${C}`, A = this.at.gates[x], P = T
    } else {
      const $ = Math.asin(Math.max(-1, Math.min(1, b === "sun" ? p : -p))) / Oe;
      L = `${E?`${E.toUpperCase()} · `:""}${Xe(r)} · ${Math.round($)}°`, this.note && (L += ` · ${this.note.text}`)
    }
    if (A.front && L) {
      const $ = this.outward(P, A),
        C = x !== null ? 18 : b === "sun" ? 30 : 22;
      this.attr(S, "x", U(A.x + $.x * C)), this.attr(S, "y", U(A.y + $.y * C + 3.5)), this.attr(S, "text-anchor", $.x > .3 ? "start" : $.x < -.3 ? "end" : "middle"), S.textContent !== L && (S.textContent = L)
    }
    this.attr(S, "class", `hs-arc__readout${M&&A.front?" is-shown":""}`), this.at.shown = !0
  }
  attr(e, t, s) {
    const n = `${this.keyOf(e)}:${t}`;
    this.written.get(n) !== s && (this.written.set(n, s), e.setAttribute(t, s))
  }
  show(e, t) {
    const s = `${this.keyOf(e)}:display`,
      n = t ? "" : "none";
    this.written.get(s) !== n && (this.written.set(s, n), e.style.display = n)
  }
  keyOf(e) {
    let t = this.keys.get(e);
    return t || (t = this.nextKey++, this.keys.set(e, t)), t
  }
  mount(e) {
    if (this.svg) return;
    const t = document.createElementNS(xo, "svg");
    t.setAttribute("class", "hs-arc"), t.setAttribute("aria-hidden", "true"), t.innerHTML = Eo, e.overlay.appendChild(t), this.svg = t;
    const s = o => t.querySelector(o),
      n = o => [...t.querySelectorAll(o)];
    this.els = {
      dashes: s(".hs-arc__dashes"),
      dashesEdge: s(".hs-arc__dashes-edge"),
      edge: s(".hs-arc__edge"),
      line: s(".hs-arc__line"),
      ticks: s(".hs-arc__ticks"),
      lower: s(".hs-arc__lower"),
      gates: s(".hs-arc__gates"),
      gate: n(".hs-arc__gate"),
      detents: s(".hs-arc__detents"),
      detent: n(".hs-arc__detent"),
      names: n(".hs-arc__name"),
      diamonds: n(".hs-arc__diamond"),
      orbs: {
        sun: s(".hs-arc__orb--sun"),
        moon: s(".hs-arc__orb--moon")
      },
      readout: s(".hs-arc__readout")
    };
    const i = e.stage.canvas;
    this.canvas = i;
    const r = () => {
      this.size = {
        w: Math.max(1, i.clientWidth),
        h: Math.max(1, i.clientHeight)
      }
    };
    r(), this.resize = new ResizeObserver(r), this.resize.observe(i), i.addEventListener("pointerleave", this.leave)
  }
  local(e) {
    const t = this.canvas ?? e.target;
    if (!t) return {
      x: -1e6,
      y: -1e6
    };
    const s = t.getBoundingClientRect();
    return {
      x: e.clientX - s.left,
      y: e.clientY - s.top
    }
  }
  partAt(e, t, s) {
    if (!this.at.shown || !this.canvas) return null;
    const n = s.settings,
      i = this.at.active,
      r = [
        ["orb", this.at[i], be.orb, !0],
        ["ghost", this.at[i === "sun" ? "moon" : "sun"], be.ghost, n.arcGhost],
        ["gate0", this.at.gates[0], be.gate, n.arcGates],
        ["gate1", this.at.gates[1], be.gate, n.arcGates]
      ];
    let o = null,
      h = 1;
    for (const [l, u, c, d] of r) {
      if (!d || !u.front) continue;
      const p = Math.hypot(u.x - e, u.y - t) / c;
      p <= h && (h = p, o = l)
    }
    if (o === "orb" && n.arcGates) {
      const l = this.at[i];
      for (const u of [0, 1]) {
        const c = this.at.gates[u];
        if (c.front && Math.hypot(c.x - l.x, c.y - l.y) < 8 && Math.hypot(l.x - e, l.y - t) > 10 && Math.hypot(c.x - e, c.y - t) <= be.gate + 4) return u === 0 ? "gate0" : "gate1"
      }
    }
    return o || (this.nearestRing(e, t, 6, 18, be.track) !== null ? "track" : null)
  }
  nearestRing(e, t, s, n, i = 1 / 0) {
    let r = i * i,
      o = null;
    const h = Math.floor((s - 6) * Me),
      l = Math.ceil((n - 6) * Me);
    for (let u = h; u < l; u++) {
      const c = (u % ee + ee) % ee,
        d = (c + 1) % ee;
      if (!this.front[c] || !this.front[d]) continue;
      const p = this.sx[c],
        f = this.sy[c],
        b = this.sx[d] - p,
        y = this.sy[d] - f,
        w = b * b + y * y,
        v = w > 1e-9 ? Math.max(0, Math.min(1, ((e - p) * b + (t - f) * y) / w)) : 0,
        x = p + b * v - e,
        T = f + y * v - t,
        _ = x * x + T * T;
      _ < r && (r = _, o = 6 + (u + v) / Me)
    }
    return o
  }
  snap(e, t) {
    const s = t.settings;
    if (!s.arcDetents || !s.arcSnap) return e;
    for (const n of ft) {
      const i = ot(e) - n.ring;
      if (Math.abs(i) >= Ft) continue;
      const r = Math.max(0, Math.abs(i) - Vs) * (Ft / (Ft - Vs));
      return e - i + Math.sign(i) * r
    }
    return e
  }
  setHover(e) {
    this.hover = e
  }
  cursor(e, t = !1) {
    const s = this.canvas;
    s && (s.style.cursor = e === "orb" ? t ? "grabbing" : "grab" : e === "gate0" || e === "gate1" ? "ns-resize" : e ? "pointer" : "")
  }
  press(e, t) {
    if (e.button !== 0 || !t.settings.arc || t.scene.photo) return !1;
    const {
      x: s,
      y: n
    } = this.local(e), i = this.partAt(s, n, t);
    if (!i) return !1;
    const r = t.scene;
    if (i !== "ghost" && (this.glide = null), i === "orb") this.hold = {
      kind: "orb",
      orb: this.at.active,
      x: s,
      y: n,
      moved: !1,
      rate: r.hourRate,
      ring: ot(this.at.active === "sun" ? r.hour : r.hour + 12),
      track: !1
    };
    else if (i === "ghost") this.hold = {
      kind: "ghost",
      x: s,
      y: n,
      moved: !1
    };
    else if (i === "gate0" || i === "gate1") {
      const o = r.sky.settings.lean;
      this.hold = {
        kind: "gate",
        which: i === "gate0" ? 0 : 1,
        y: n,
        noon: 90 - Math.atan(Math.abs(o)) / Oe,
        sign: o < 0 ? -1 : 1
      }
    } else {
      const o = this.nearestRing(s, n, 6, 18, be.track);
      if (o === null) return !1;
      const h = this.at.active,
        l = this.snap(o, t),
        u = l !== o ? l : Math.round(o * 12) / 12;
      this.hold = {
        kind: "orb",
        orb: h,
        x: s,
        y: n,
        moved: !1,
        rate: r.hourRate,
        ring: u,
        track: !0
      };
      const c = h === "sun" ? u : u - 12;
      let d = Pt(c - r.hour);
      d > 12 && (d -= 24), this.glide = {
        from: r.hour,
        span: d,
        t: 0,
        seconds: t.settings.arcGlide
      }
    }
    return this.hover = i === "track" ? "orb" : i, this.cursor(this.hover, !0), !0
  }
  move(e, t) {
    var u;
    if (!t.settings.arc || t.scene.photo) return this.setHover(null), !1;
    const {
      x: s,
      y: n
    } = this.local(e), i = this.hold, r = t.scene;
    if (!i) {
      const c = this.partAt(s, n, t);
      return this.setHover(c), c && this.cursor(c), !!c
    }
    if (i.kind === "gate") {
      const c = Math.max(_o, Math.min(So, i.noon + (i.y - n) * Mo)),
        d = r.sky;
      return d.settings.lean = i.sign * Math.tan((90 - c) * Oe), (u = r.view) == null || u.setHour(r.hour), r.setHour(r.hour), !0
    }
    if (i.kind === "ghost") return Math.hypot(s - i.x, n - i.y) > Ys && (i.moved = !0), !0;
    if (!i.moved && Math.hypot(s - i.x, n - i.y) <= Ys) return !0;
    i.moved || (i.moved = !0, this.glide = null, r.hourRate = 0);
    const o = this.nearestRing(s, n, i.ring - 4, i.ring + 4) ?? i.ring,
      h = this.snap(o, t);
    i.ring = ot(h);
    const l = i.orb === "sun" ? h : h - 12;
    return r.setHour(Pt(l)), !0
  }
  release(e, t) {
    const s = this.hold;
    this.hold = null;
    const n = t.scene;
    if (!s) return;
    if (s.kind === "orb") {
      if (s.moved) n.hourRate = s.rate, n.setHour(n.hour);
      else if (!s.track) {
        const h = performance.now();
        if (h - this.lastClick < ko) {
          this.lastClick = -1e9;
          const l = n.hourRate > 0;
          n.hourRate = l ? 0 : oe * n.lastSpeed, n.setHour(n.hour), this.note = {
            text: l ? "STUDIO" : "LIVE",
            until: h + 1400
          }
        } else this.lastClick = h
      }
    } else if (s.kind === "gate") window.dispatchEvent(new Event(wt));
    else if (s.kind === "ghost" && !s.moved) {
      const h = this.glide,
        l = h ? h.from + h.span * Xs(h.t) : n.hour,
        u = (h ? h.from + h.span : n.hour) + 12;
      this.glide = {
        from: l,
        span: u - l,
        t: 0,
        seconds: t.settings.arcGlide * 1.5
      }
    }
    const {
      x: i,
      y: r
    } = this.local(e), o = this.partAt(i, r, t);
    this.setHover(o), this.cursor(o)
  }
  dispose() {
    var e, t, s;
    this.discShown && (this.discShown.value = 1), (e = this.resize) == null || e.disconnect(), (t = this.canvas) == null || t.removeEventListener("pointerleave", this.leave), (s = this.svg) == null || s.remove(), this.svg = null, this.els = null
  }
}
const Ss = Math.PI / 180;

function Ao(a = 0) {
  const e = a * Ss;
  return [-Math.sin(e), Math.cos(e)]
}

function ea(a, e = 0) {
  return ((a + e + 90) % 360 + 360) % 360
}

function mt(a, e = 0) {
  return ((a - e - 90) % 360 + 360) % 360
}

function No(a, e = 0) {
  return Math.PI - (a + e) * Ss
}

function Ts(a, e = 0) {
  return ((a / Ss + e + 180) % 360 + 360) % 360
}
const Ro = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];

function bt(a) {
  const e = (a % 360 + 360) % 360;
  return Ro[Math.round(e / 45) % 8]
}

function is(a) {
  return a < 1.5 ? "calm" : a < 5 ? "light air" : a < 11 ? "breeze" : "brisk breeze"
}

function Co(a, e) {
  const t = Math.max(e.windBrisk - e.windCalm, .1);
  return Math.min(1, Math.max(0, (a - e.windCalm) / t))
}

function zo(a, e) {
  const t = Math.min(1, Math.max(0, a));
  return Math.round((e.windCalm + t * (e.windBrisk - e.windCalm)) * 10) / 10
}
const Ls = (a, e = 0) => mt(a, e),
  ta = (a, e = 0) => (Ls(a, e) + 180) % 360;

function Qs(a, e = 0) {
  let t = ea(a, e);
  return t > 180 && (t -= 360), Math.round(t * 10) / 10
}

function sa(a, e, t = 0) {
  const s = is(e),
    n = bt(ta(a, t));
  return s === "calm" ? `calm, ${e.toFixed(1)} m/s` : `${s} from the ${n}, ${e.toFixed(1)} m/s`
}
const Fo = ["Clear", "Cumulus", "Mist", "Shower"],
  na = a => Math.min(Pe.length - 1, Math.max(0, Math.round(a || 0)));

function os(a) {
  const e = as(a);
  return e.charAt(0).toUpperCase() + e.slice(1)
}

function Po(a, e) {
  let t = Math.min(3, Math.max(0, Number.isFinite(a) ? a : 1));
  const s = Math.round(t);
  return Math.abs(t - s) < e && (t = s), Math.round(t * 1e3) / 1e3
}

function Ho(a, e) {
  const t = Pe[na(a)];
  return t === "mist" || t === "rain" ? t : `${t}-${e?"night":"day"}`
}
const Io = 2,
  Oo = 1.2,
  rt = 4 * 24e3;
class Do {
  constructor(e) {
    g(this, "mesh");
    g(this, "field", O);
    g(this, "settings", {
      ...te
    });
    g(this, "clouds");
    g(this, "material");
    g(this, "geometry");
    g(this, "u", {
      reach: Q(40),
      travel: Q(new K),
      way: Q(new K(0, -1, 0)),
      forward: Q(new K(0, 0, -1)),
      length: Q(1.1),
      size: Q(.022),
      opacity: Q(.55),
      pixel: Q(5e-4)
    });
    g(this, "wet", 0);
    g(this, "map", new ki);
    g(this, "velocity", new K);
    this.clouds = e, Mi();
    const t = new Oa;
    t.setAttribute("position", new Ce(new Float32Array([-1, 0, 0, 1, 0, 0, -1, 1, 0, 1, 1, 0]), 3)), t.setIndex([0, 1, 2, 2, 1, 3]);
    const s = new Float32Array(rt * 4),
      n = new qi(9151);
    for (let i = 0; i < rt; i++) s[i * 4] = n.next(), s[i * 4 + 1] = n.next(), s[i * 4 + 2] = n.next(), s[i * 4 + 3] = i % Ze + n.range(.02, .98);
    t.setAttribute("home", new Qt(s, 4)), t.instanceCount = Ks(rt, this.settings.drops), this.geometry = t, this.material = this.makeMaterial(), this.mesh = new vs(t, this.material), this.mesh.frustumCulled = !1, this.mesh.renderOrder = 3, this.mesh.visible = !1, this.mesh.name = "rain"
  }
  fit(e) {
    O.size.value = e
  }
  makeMaterial() {
    const e = this.u,
      t = new ys({
        transparent: !0,
        depthWrite: !1,
        side: In
      });
    t.fog = !1;
    const s = Le("home", "vec4"),
      n = Le("position", "vec3"),
      i = Rs(s.w),
      r = Da(s.w),
      o = $t(ne(ns), i),
      h = e.reach.mul(o),
      l = h.mul(Vn),
      u = On,
      c = u.add(e.forward.mul(h.mul(ro))).sub(l.mul(.5)),
      d = s.xyz.mul(l).add(e.travel).sub(c),
      p = c.add(d.sub(Rs(d.div(l)).mul(l))),
      f = p.sub(u),
      b = Ba(f),
      y = ne(1).sub(ke(h.mul(.55), h, b)),
      w = h.div(ns),
      v = Re(i.greaterThan(.5), ke(w.mul(.55), w, b), ne(1)),
      x = ut(O.base.sub(p.y), 0),
      T = _i(p.xz.sub(O.lean.mul(x))),
      _ = ne(1).sub(ke(O.base.sub(30), O.base.add(20), p.y)),
      k = $t(o, .6),
      E = e.length.mul(k).mul(r.mul(.6).add(.7)),
      S = e.size.mul(k),
      M = b.mul(e.pixel),
      L = S.div(ut(M, 1e-5)),
      A = ne(1).sub(ke(3, 8, L)),
      P = $t(Ga(L.div(1.2), 1), .5),
      W = ut(S, M.mul(1.2)),
      Y = e.opacity.mul(y).mul(v).mul(T).mul(_).mul(A).mul(P).mul(r.mul(.5).add(.5)),
      N = Re(Y.greaterThan(.004), ne(1), ne(0)),
      F = e.way,
      $ = Cs(Wa(F, Cs(f.negate())).add(Pn(1e-5, 0, 0)));
    t.positionNode = p.add(F.mul(n.y.sub(.5).mul(E).mul(N))).add($.mul(n.x.mul(W).mul(.5).mul(N)));
    const C = Et(Y),
      R = Et(n.x),
      z = Et(n.y),
      H = ne(1).sub(R.mul(R)).mul(ke(0, .7, z)).mul(ne(1).sub(ke(.9, 1, z)));
    return t.colorNode = O.light.mul(Dn(ne(.75), ne(1.1), Ua(z)).mul(Oo)), t.opacityNode = C.mul(H), t
  }
  update(e, t, s, n, i, r) {
    const o = this.settings,
      h = this.clouds,
      u = h.settings.on ? Math.max(0, s) : 0;
    if (this.wet = uo(this.wet, u, e), O.wet.value = this.wet < .003 ? 0 : this.wet, O.amount.value = u > .002 ? u : 0, O.amount.value === 0 && (this.mesh.visible = !1, O.wet.value === 0)) return;
    const c = h.maps;
    O.map.value !== c.cover && (O.map.value = c.cover), O.whole.value !== c.whole && (O.whole.value = c.whole), O.travelled.value.copy(h.travelled.value), O.cover.value = h.weather.cover.value * h.volume.presence.value, O.base.value = h.uniforms.base.value, O.edgeFade.value = h.uniforms.edgeFade.value, O.time.value = (O.time.value + e) % 3600, O.veil.value = o.strength * 2, O.veilSize.value = Math.max(20, o.width), O.wetness.value = o.wetness, O.ripples.value = o.ripples, O.ringSize.value = Math.max(.2, o.ringSize), O.splash.value = o.splash;
    const [d, p, f] = co(o.fall, h.settings.wind, h.settings.speed, o.lean);
    this.velocity.set(d, p, f), O.lean.value.set(d / -p, f / -p);
    const b = t.skyUp.value,
      y = t.sunLight.value,
      [w, v, x] = fo([b.x, b.y, b.z], [y.x, y.y, y.z], t.toSun.y, h.weather.light, o.light);
    if (O.light.value.set(w, v, x).multiplyScalar(Io), O.amount.value === 0) return;
    this.map.draw(r);
    const T = this.u;
    T.reach.value = Math.max(5, o.reach);
    const _ = ho(T.reach.value),
      k = T.travel.value;
    k.set(Ct(k.x, d * e, _), Ct(k.y, p * e, _), Ct(k.z, f * e, _)), T.way.value.copy(this.velocity).normalize(), n.getWorldDirection(T.forward.value), T.length.value = o.length, T.size.value = o.size, T.opacity.value = o.streaks, T.pixel.value = 2 * Math.tan(n.fov * Math.PI / 360) / Math.max(1, i) / Math.max(n.zoom, .001), this.geometry.instanceCount = Ks(rt, o.drops);
    const E = Kn(T.reach.value, Ze - 1),
      S = n.position;
    this.mesh.visible = this.geometry.instanceCount > 0 && o.streaks > 0 && S.y - E < O.base.value + 20 && this.rainNear(S.x, S.z, E)
  }
  rainNear(e, t, s) {
    const n = this.clouds.maps.cover,
      i = n.image.data;
    if (!i) return !0;
    const r = n.image.width,
      o = O.travelled.value,
      h = O.lean.value,
      l = O.base.value + s,
      u = O.from.value / Math.max(O.cover.value, .001);
    for (let c = -2; c <= 2; c++)
      for (let d = -2; d <= 2; d++) {
        const p = e + d / 2 * s - h.x * l * .5 - o.x,
          f = t + c / 2 * s - h.y * l * .5 - o.y,
          b = (p / Hs % 1 + 1) % 1,
          y = (f / Hs % 1 + 1) % 1,
          w = Math.floor(y * r) * r + Math.floor(b * r);
        if (i[w * 4] / 255 >= u * .8) return !0
      }
    return !1
  }
  dispose() {
    this.mesh.geometry.dispose(), this.material.dispose(), this.map.dispose(), Si()
  }
}
const Zs = {
    cloud: 1,
    cloudLight: 1,
    haze: 1,
    hazeHeight: 1,
    rain: 0,
    light: 1
  },
  en = Ke.wind.value.clone();
class Bo {
  constructor() {
    g(this, "rain", null);
    g(this, "look", {
      ...Zs
    });
    g(this, "drovWind", !1)
  }
  update(e, t) {
    const s = t.settings,
      n = t.scene,
      i = n.clouds;
    if (s.windDrives) {
      const h = i.settings.wind * Math.PI / 180,
        {
          push: l,
          pace: u
        } = wo(i.settings.speed, s);
      Ke.wind.value.set(Math.cos(h) * l, Math.sin(h) * l), Ke.time.value += e * (u - 1), n.grass && (n.grass.drive = {
        turn: h,
        push: l
      }), this.drovWind = !0
    } else this.drovWind && (Ke.wind.value.copy(en), n.grass && (n.grass.drive = null), this.drovWind = !1);
    this.rain || (this.rain = new Do(i), t.stage.scene.add(this.rain.mesh)), this.rain.fit(t.board.size);
    const r = s.weatherDrives ? go(s.weather, s.weatherStops, this.look) : Object.assign(this.look, Zs);
    i.weather.cover.value = r.cloud, i.weather.light = r.cloudLight, n.air.weather.haze.value = r.haze, n.air.weather.hazeHeight.value = r.hazeHeight, n.sky.exposureNow.value *= r.light;
    const o = this.rain.settings;
    o.strength = s.rainStrength, o.width = s.rainWidth, o.fall = s.rainFall, o.lean = s.rainLean, o.drops = s.rainDrops, o.length = s.rainLength, o.size = s.rainDropSize, o.streaks = s.rainStreaks, o.reach = s.rainReach, o.ripples = s.rainRings, o.ringSize = s.rainRingSize, o.wetness = s.rainWet, o.splash = s.rainSplash, o.light = s.rainLight, this.rain.update(e, n.sky, r.rain, t.camera, t.stage.canvas.height, t.stage.renderer)
  }
  dispose() {
    var e, t;
    (e = this.rain) == null || e.mesh.removeFromParent(), (t = this.rain) == null || t.dispose(), this.rain = null, this.drovWind && Ke.wind.value.copy(en)
  }
}
const Go = "http://www.w3.org/2000/svg",
  rs = Math.PI / 180,
  ye = 112,
  ge = 66,
  tn = 58,
  Wo = 38,
  Uo = 82,
  ve = 98,
  Ve = 262,
  Ne = 236,
  sn = 3.5,
  Ht = 28,
  nn = 74,
  qo = 5,
  an = 22,
  lt = 12,
  I = (a, e = {}, t) => {
    const s = document.createElementNS(Go, a);
    for (const [n, i] of Object.entries(e)) s.setAttribute(n, String(i));
    return t == null || t.appendChild(s), s
  },
  re = (a, e) => [a * Math.sin(e * rs), -a * Math.cos(e * rs)];

function It(a, e, t) {
  const [s, n] = re(a, e), [i, r] = re(a, t), o = t > e ? 1 : 0, h = Math.abs(t - e) > 180 ? 1 : 0;
  return `M${s.toFixed(2)} ${n.toFixed(2)}A${a} ${a} 0 ${h} ${o} ${i.toFixed(2)} ${r.toFixed(2)}`
}
const De = a => Ve - a / 3 * Ne,
  Ko = {
    "true-true": "drag the needle: wind · the bead: weather",
    "true-false": "drag the needle: wind",
    "false-true": "drag the bead: weather"
  };
class Vo {
  constructor() {
    g(this, "world", new Bo);
    g(this, "root", null);
    g(this, "svg");
    g(this, "plane");
    g(this, "rose");
    g(this, "needle");
    g(this, "needleHead");
    g(this, "needleTail");
    g(this, "needleHit");
    g(this, "weather");
    g(this, "weatherLit");
    g(this, "bead");
    g(this, "letters");
    g(this, "letter", []);
    g(this, "readout");
    g(this, "ctx", null);
    g(this, "drag", null);
    g(this, "held", null);
    g(this, "glide", null);
    g(this, "hovered", null);
    g(this, "readoutFor", 0);
    g(this, "over", !1);
    g(this, "watching", null);
    g(this, "written", new Map);
    g(this, "squash", 1);
    g(this, "north", 0);
    g(this, "placeIn", 0);
    g(this, "size", 184);
    g(this, "time", 0)
  }
  update(e, t) {
    this.ctx = t, this.time += e, this.world.update(e, t), this.stepGlide(e, t);
    const s = t.settings;
    if (!(s.on && s.compass)) {
      this.root && (this.root.hidden = !0);
      return
    }
    this.root || this.build(t.overlay);
    const i = this.root;
    i.hidden = !1, this.placeIn -= e, this.placeIn <= 0 && (this.placeIn = .4, this.place(t)), this.draw(t)
  }
  build(e) {
    const t = document.createElement("div");
    t.className = "hs-compass", e.appendChild(t), this.root = t;
    const s = I("svg", {
      viewBox: `${-ye} ${-ye} ${ye*2} ${ye*2}`,
      class: "hs-compass__svg",
      "aria-label": "Compass, wind and weather",
      role: "group"
    });
    t.appendChild(s), this.svg = s;
    const n = I("defs", {}, s),
      i = I("radialGradient", {
        id: "hs-compass-back",
        r: "50%"
      }, n);
    I("stop", {
      offset: "0%",
      "stop-color": "#05080f",
      "stop-opacity": .55
    }, i), I("stop", {
      offset: "70%",
      "stop-color": "#05080f",
      "stop-opacity": .3
    }, i), I("stop", {
      offset: "100%",
      "stop-color": "#05080f",
      "stop-opacity": 0
    }, i);
    const r = I("g", {
      class: "hs-compass__plane"
    }, s);
    this.plane = r, I("circle", {
      r: ve + 10,
      class: "hs-compass__back"
    }, r);
    const o = I("g", {
      class: "hs-compass__weather"
    }, r);
    this.weather = o;
    for (let v = 0; v < 3; v++) {
      const x = De(v) - (v ? sn / 2 : 0),
        T = De(v + 1) + (v < 2 ? sn / 2 : 0);
      I("path", {
        d: It(ve, x, T),
        class: "hs-compass__track"
      }, o)
    }
    for (let v = 0; v <= 3; v++) {
      const [x, T] = re(ve + 3, De(v)), [_, k] = re(ve + 7, De(v));
      I("line", {
        x1: x,
        y1: T,
        x2: _,
        y2: k,
        class: "hs-compass__stop"
      }, o)
    }
    this.weatherLit = I("path", {
      class: "hs-compass__lit"
    }, o);
    const h = I("path", {
      d: It(ve, Ve + 6, Ve - Ne - 6),
      class: "hs-compass__hit hs-compass__hit--arc"
    }, o);
    this.bead = I("g", {
      class: "hs-compass__bead",
      tabindex: 0,
      role: "slider",
      "aria-label": "Weather",
      "aria-valuemin": 0,
      "aria-valuemax": 3
    }, o), I("circle", {
      r: 9,
      class: "hs-compass__bead-halo"
    }, this.bead), I("circle", {
      r: 4.2,
      class: "hs-compass__bead-dot"
    }, this.bead), I("circle", {
      r: 13,
      class: "hs-compass__hit"
    }, this.bead);
    const l = I("g", {
      class: "hs-compass__rose"
    }, r);
    this.rose = l, I("circle", {
      r: ge,
      class: "hs-compass__ring"
    }, l), I("circle", {
      r: ge - 9,
      class: "hs-compass__ring hs-compass__ring--faint"
    }, l), I("circle", {
      r: 26,
      class: "hs-compass__ring hs-compass__ring--faint"
    }, l), I("circle", {
      r: 16,
      class: "hs-compass__ring"
    }, l);
    let u = "";
    for (let v = 0; v < 360; v += 5) {
      const x = v % 45 === 0,
        T = v % 15 === 0,
        [_, k] = re(ge, v),
        [E, S] = re(ge - (x ? 7 : T ? 4 : 2.2), v);
      u += `M${_.toFixed(2)} ${k.toFixed(2)}L${E.toFixed(2)} ${S.toFixed(2)}`
    }
    I("path", {
      d: u,
      class: "hs-compass__ticks"
    }, l);
    const c = I("g", {
      class: "hs-compass__star"
    }, l);
    for (let v = 0; v < 8; v++) {
      const x = v * 45,
        T = v % 2 === 0,
        _ = T ? tn : Wo,
        k = T ? 8.5 : 6,
        E = re(_, x),
        S = re(k * Math.SQRT2, x - 45),
        M = re(k * Math.SQRT2, x + 45),
        L = A => `${A[0].toFixed(2)} ${A[1].toFixed(2)}`;
      I("path", {
        d: `M0 0L${L(S)}L${L(E)}Z`,
        class: `hs-compass__point hs-compass__point--lit${T?"":" hs-compass__point--short"}`
      }, c), I("path", {
        d: `M0 0L${L(E)}L${L(M)}Z`,
        class: `hs-compass__point${T?"":" hs-compass__point--short"}`
      }, c)
    }
    const d = I("g", {
      class: "hs-compass__north",
      tabindex: 0,
      role: "button",
      "aria-label": "Face north"
    }, l);
    I("path", {
      d: `M0 ${-ge-12}L-5 ${-ge-2}L5 ${-ge-2}Z`,
      class: "hs-compass__north-mark"
    }, d), I("circle", {
      cy: -ge - 6,
      r: 11,
      class: "hs-compass__hit"
    }, d), I("path", {
      d: `M0 0L-8.5 -8.5L0 ${-tn}L8.5 -8.5Z`,
      class: "hs-compass__hit"
    }, d);
    const p = I("g", {
      class: "hs-compass__needle",
      tabindex: 0,
      role: "slider",
      "aria-label": "Wind"
    }, r);
    this.needle = p, this.needleHit = I("path", {
      class: "hs-compass__hit hs-compass__hit--needle"
    }, p), this.needleTail = I("path", {
      class: "hs-compass__needle-tail"
    }, p), this.needleHead = I("path", {
      class: "hs-compass__needle-head"
    }, p);
    const f = I("g", {
      class: "hs-compass__hub",
      tabindex: 0,
      role: "button",
      "aria-label": "Back to the first view"
    }, r);
    I("ellipse", {
      rx: 4.6,
      ry: 3.4,
      class: "hs-compass__hub-dot"
    }, f), I("circle", {
      r: 12,
      class: "hs-compass__hit"
    }, f), this.letters = I("g", {
      class: "hs-compass__letters"
    }, s);
    for (const v of ["N", "E", "S", "W"]) {
      const x = I("text", {
        class: `hs-compass__letter${v==="N"?" hs-compass__letter--n":""}`
      }, this.letters);
      x.textContent = v, this.letter.push(x)
    }
    const b = document.createElement("div");
    b.className = "hs-compass__readout", t.appendChild(b), this.readout = b;
    const y = (v, x) => {
      x.addEventListener("pointerdown", T => this.take(v, T)), x.addEventListener("pointerenter", () => this.hovered = v), x.addEventListener("pointerleave", () => {
        this.hovered === v && (this.hovered = null)
      }), x.addEventListener("keydown", T => this.key(v, T))
    };
    y("needle", p), y("bead", this.bead), y("hub", f), y("north", d), h.addEventListener("pointerdown", v => this.take("bead", v)), h.addEventListener("pointerenter", () => this.hovered = "bead"), h.addEventListener("pointerleave", () => {
      this.hovered === "bead" && (this.hovered = null)
    }), s.addEventListener("pointermove", v => this.moved(v)), s.addEventListener("pointerup", v => this.released(v)), s.addEventListener("pointercancel", v => this.released(v)), s.addEventListener("wheel", v => {
      var T;
      const x = (T = this.ctx) == null ? void 0 : T.stage.canvas;
      x && (v.preventDefault(), x.dispatchEvent(new WheelEvent("wheel", v)))
    }, {
      passive: !1
    }), s.addEventListener("contextmenu", v => v.preventDefault());
    const w = v => {
      if (v.pointerType !== "mouse" || t.hidden) {
        this.over = !1;
        return
      }
      const x = t.getBoundingClientRect(),
        T = v.clientX - (x.left + x.width / 2),
        _ = v.clientY - (x.top + x.height / 2);
      this.over = Math.hypot(T, _) < x.width / 2
    };
    window.addEventListener("pointermove", w, {
      passive: !0
    }), this.watching = w
  }
  set(e, t, s) {
    this.written.get(e) !== t && (this.written.set(e, t), s(t))
  }
  draw(e) {
    var p;
    const t = e.settings,
      s = this.root,
      n = e.rig.pose,
      i = e.scene.clouds.settings,
      r = e.scene.sky.settings.turn,
      o = Math.max(Math.sin(n.pitch), .42),
      h = 1 - Ee.clamp(t.compassTilt, 0, 1) * (1 - o),
      l = t.compassTurns ? Ts(n.yaw, r) : 0;
    if (this.squash = h, this.north = l, this.set("size", String(this.size), f => {
        s.style.width = `${f}px`, s.style.height = `${f}px`
      }), this.set("opacity", String(t.strength), f => s.style.opacity = f), this.set("line", t.line, f => s.style.setProperty("--hs-line", f)), this.set("cool", t.cool, f => s.style.setProperty("--hs-cool", f)), this.set("ivory", t.ivory, f => s.style.setProperty("--hs-ivory", f)), this.set("plane", `scale(1 ${h.toFixed(4)})`, f => this.plane.setAttribute("transform", f)), this.set("rose", `rotate(${l.toFixed(2)})`, f => this.rose.setAttribute("transform", f)), this.set("letters", String(t.compassLetters), f => this.letters.setAttribute("visibility", f === "true" ? "visible" : "hidden")), t.compassLetters)
      for (let f = 0; f < 4; f++) {
        const [b, y] = re(Uo, l + f * 90), w = this.letter[f];
        this.set(`letter${f}`, `${b.toFixed(1)},${(y*h).toFixed(1)}`, () => {
          w.setAttribute("x", b.toFixed(2)), w.setAttribute("y", (y * h).toFixed(2))
        })
      }
    if (this.set("wind", String(t.compassWind), f => this.needle.setAttribute("visibility", f === "true" ? "visible" : "hidden")), t.compassWind) {
      const f = mt(i.wind, r),
        b = Ee.clamp((i.speed - t.windCalm) / Math.max(t.windBrisk - t.windCalm, .1), 0, 1),
        y = Ht + (nn - Ht) * b,
        w = y * .62,
        v = 5.2,
        x = Math.min(y * .2, 13);
      this.set("needleShape", y.toFixed(1), () => {
        this.needleHead.setAttribute("d", `M0 ${-y.toFixed(2)}L${v} ${-x}L${v*.55} 0L${-v*.55} 0L${-v} ${-x}Z`), this.needleTail.setAttribute("d", `M${v*.55} 0L${v*.8} ${x*.7}L0 ${w.toFixed(2)}L${-v*.8} ${x*.7}L${-v*.55} 0Z`), this.needleHit.setAttribute("d", `M0 ${-(y+8).toFixed(2)}L0 ${(w+6).toFixed(2)}`)
      }), this.set("needle", `rotate(${(l+f).toFixed(2)})`, T => this.needle.setAttribute("transform", T)), this.set("windValue", `${Math.round(i.speed*10)}`, () => {
        this.needle.setAttribute("aria-valuenow", i.speed.toFixed(1)), this.needle.setAttribute("aria-valuetext", `${is(i.speed)} from the ${bt(f+180)}, ${i.speed.toFixed(1)} m/s`)
      })
    }
    if (this.set("weatherShown", String(t.compassWeather), f => this.weather.setAttribute("visibility", f === "true" ? "visible" : "hidden")), t.compassWeather) {
      const f = Ee.clamp(t.weather, 0, 3),
        b = De(f);
      this.set("weather", f.toFixed(3), () => {
        this.weatherLit.setAttribute("d", f > .002 ? It(ve, Ve, b) : "");
        const [y, w] = re(ve, b);
        this.bead.setAttribute("transform", `translate(${y.toFixed(2)} ${w.toFixed(2)})`), this.bead.setAttribute("aria-valuenow", f.toFixed(2)), this.bead.setAttribute("aria-valuetext", as(f))
      })
    }
    const u = ((p = this.drag) == null ? void 0 : p.kind) ?? this.hovered;
    let c = "";
    if (u && t.compassReadout) this.readoutFor = this.time, c = this.describe(u, e);
    else if (this.over && t.compassReadout) {
      const f = Ko[`${t.compassWind}-${t.compassWeather}`];
      f && (this.readoutFor = this.time, c = f)
    }
    const d = t.compassReadout && this.time - this.readoutFor < .9;
    c && this.set("readoutText", c, f => this.readout.textContent = f), this.set("readoutOn", String(d), f => this.readout.classList.toggle("is-on", f === "true")), s.classList.toggle("is-dragging", !!this.drag)
  }
  describe(e, t) {
    const s = t.scene.clouds.settings,
      n = t.scene.sky.settings.turn;
    switch (e) {
      case "needle": {
        const i = mt(s.wind, n) + 180;
        return `wind · ${is(s.speed)} from ${bt(i)} · ${s.speed.toFixed(1)} m/s`
      }
      case "bead":
        return `weather · ${as(t.settings.weather)}`;
      case "hub":
        return "back to the first view";
      case "north":
        return "face north"
    }
  }
  place(e) {
    var l, u;
    const t = this.root,
      s = e.overlay.getBoundingClientRect(),
      n = Math.round(Math.min(e.settings.compassSize, Math.max(110, .4 * Math.min(s.width, s.height))));
    this.size = n;
    let i = an,
      r = an;
    const o = (l = document.querySelector(".dock")) == null ? void 0 : l.getBoundingClientRect();
    o && o.width && o.left - s.left < i + n + lt && (r = Math.max(r, s.bottom - o.top + lt));
    const h = (u = document.querySelector(".hs-palette")) == null ? void 0 : u.getBoundingClientRect();
    h && h.width && h.bottom > s.bottom - r - n - lt && (i = Math.max(i, h.right - s.left + lt)), this.set("place", `${i},${r}`, () => {
      t.style.left = `${i}px`, t.style.bottom = `${r}px`
    })
  }
  local(e) {
    const t = this.svg.getBoundingClientRect(),
      s = ye * 2 / Math.max(t.width, 1),
      n = (e.clientX - t.left) * s - ye,
      i = ((e.clientY - t.top) * s - ye) / Math.max(this.squash, .1),
      r = (Math.atan2(n, -i) / rs % 360 + 360) % 360;
    return {
      x: n,
      y: i,
      r: Math.hypot(n, i),
      angle: r
    }
  }
  take(e, t) {
    const s = this.ctx;
    if (!s || t.button !== 0) return;
    t.preventDefault(), t.stopPropagation();
    const n = t.currentTarget;
    n.setPointerCapture(t.pointerId), this.held = n;
    const i = this.local(t);
    if (e === "needle") {
      const r = s.scene.clouds.settings,
        o = s.settings,
        h = this.north + mt(r.wind, s.scene.sky.settings.turn);
      this.drag = {
        kind: "needle",
        id: t.pointerId,
        offset: h - i.angle,
        r0: i.r,
        norm0: Ee.clamp((r.speed - o.windCalm) / Math.max(o.windBrisk - o.windCalm, .1), 0, 1)
      }
    } else e === "bead" ? (this.drag = {
      kind: "bead",
      id: t.pointerId
    }, this.beadTo(i.angle, s)) : this.drag = {
      kind: e,
      id: t.pointerId,
      x: t.clientX,
      y: t.clientY,
      moved: !1
    }
  }
  moved(e) {
    const t = this.drag,
      s = this.ctx;
    if (!t || !s || e.pointerId !== t.id) return;
    const n = this.local(e);
    if (t.kind === "needle") {
      const i = s.settings,
        r = s.scene.clouds.settings,
        o = s.scene.sky.settings.turn,
        h = n.angle + t.offset - this.north,
        l = Ee.clamp(t.norm0 + (n.r - t.r0) / (nn - Ht), 0, 1);
      let u = ea(h, o);
      u > 180 && (u -= 360), r.wind = Math.round(u * 10) / 10, r.speed = Math.round((i.windCalm + l * (i.windBrisk - i.windCalm)) * 10) / 10
    } else t.kind === "bead" ? this.beadTo(n.angle, s) : Math.hypot(e.clientX - t.x, e.clientY - t.y) > qo && (t.moved = !0)
  }
  released(e) {
    var n;
    const t = this.drag,
      s = this.ctx;
    !t || e.pointerId !== t.id || (this.drag = null, (n = this.held) != null && n.hasPointerCapture(e.pointerId) && this.held.releasePointerCapture(e.pointerId), this.held = null, s && ((t.kind === "needle" || t.kind === "bead") && window.dispatchEvent(new Event(wt)), t.kind === "hub" && !t.moved && this.home(s), t.kind === "north" && !t.moved && this.faceNorth(s)))
  }
  beadTo(e, t) {
    const s = ((Ve - e) % 360 + 360) % 360;
    let n;
    s <= Ne ? n = s / Ne * 3 : n = s - Ne < (360 - Ne) / 2 ? 3 : 0;
    const i = Math.round(n);
    Math.abs(n - i) < t.settings.weatherDetent && (n = i), t.settings.weather = Math.round(n * 1e3) / 1e3
  }
  key(e, t) {
    const s = this.ctx;
    if (!s) return;
    const n = s.settings,
      i = s.scene.clouds.settings,
      r = t.shiftKey ? 5 : 1;
    let o = !0;
    if (e === "needle")
      if (t.key === "ArrowLeft" || t.key === "ArrowRight") {
        const h = (t.key === "ArrowRight" ? 5 : -5) * r;
        let l = i.wind - h;
        l = (l + 540) % 360 - 180, i.wind = l
      } else if (t.key === "ArrowUp" || t.key === "ArrowDown") {
      const h = (t.key === "ArrowUp" ? .5 : -.5) * r;
      i.speed = Ee.clamp(i.speed + h, n.windCalm, n.windBrisk)
    } else o = !1;
    else e === "bead" ? t.key === "ArrowRight" || t.key === "ArrowUp" ? n.weather = Math.min(3, n.weather + .05 * r) : t.key === "ArrowLeft" || t.key === "ArrowDown" ? n.weather = Math.max(0, n.weather - .05 * r) : o = !1 : t.key === "Enter" || t.key === " " ? e === "hub" ? this.home(s) : this.faceNorth(s) : o = !1;
    o && (t.preventDefault(), window.dispatchEvent(new Event(wt)), this.hovered = e, this.readoutFor = this.time)
  }
  home(e) {
    this.glideTo(St.startPose(e.board), e.settings.heroGlide, e)
  }
  faceNorth(e) {
    const t = {
      ...e.rig.pose
    };
    t.yaw = No(0, e.scene.sky.settings.turn), this.glideTo(t, e.settings.northGlide, e)
  }
  glideTo(e, t, s) {
    const n = {
        ...s.rig.pose
      },
      i = Math.atan2(Math.sin(e.yaw - n.yaw), Math.cos(e.yaw - n.yaw)),
      r = {
        ...e,
        yaw: n.yaw + i
      };
    if (t <= 0) {
      s.rig.snap(r);
      return
    }
    s.rig.catch(), this.glide = {
      from: n,
      to: r,
      t: 0,
      seconds: t,
      last: {
        ...n
      }
    }
  }
  stepGlide(e, t) {
    const s = this.glide;
    if (!s) return;
    const n = t.rig.pose,
      i = s.last;
    if (Math.abs(n.yaw - i.yaw) > 1e-5 || Math.abs(n.pitch - i.pitch) > 1e-5 || Math.abs(n.distance - i.distance) > .001 * i.distance || Math.hypot(n.x - i.x, n.z - i.z) > .001 * i.distance || t.rig.holding) {
      this.glide = null;
      return
    }
    s.t = Math.min(s.seconds, s.t + e);
    const o = s.t / s.seconds,
      h = o * o * o * (o * (o * 6 - 15) + 10),
      {
        from: l,
        to: u
      } = s,
      c = {
        x: l.x + (u.x - l.x) * h,
        y: l.y + (u.y - l.y) * h,
        z: l.z + (u.z - l.z) * h,
        distance: l.distance * Math.pow(u.distance / l.distance, h),
        yaw: l.yaw + (u.yaw - l.yaw) * h,
        pitch: l.pitch + (u.pitch - l.pitch) * h
      };
    t.rig.snap(c), s.last = {
      ...t.rig.pose
    }, o >= 1 && (this.glide = null)
  }
  dispose() {
    var e;
    this.watching && window.removeEventListener("pointermove", this.watching), this.watching = null, this.world.dispose(), (e = this.root) == null || e.remove(), this.root = null
  }
}
const B = -70,
  je = 8,
  on = Math.PI / 180,
  Ye = .012,
  aa = .02,
  Yo = .048,
  Jo = .13,
  ht = .004,
  Xo = 4,
  rn = [
    [0, -1],
    [1, 0],
    [0, 1],
    [-1, 0]
  ],
  Qo = [0, 1, 3, 0],
  Zo = [1, 2, 2, 3],
  _e = [
    [0, 0],
    [1, 0],
    [1, 1],
    [0, 1]
  ];

function G(a, e, t, s, n, i) {
  switch (a) {
    case 0:
      return i.set(t, n, -s);
    case 1:
      return i.set(e + s, n, t);
    case 2:
      return i.set(t, n, e + s);
    default:
      return i.set(-s, n, t)
  }
}
const Be = (a, e, t) => {
  const s = Math.min(1, Math.max(0, (t - a) / (e - a)));
  return s * s * (3 - 2 * s)
};

function ls(a = 0) {
  const e = Ao(a),
    t = [-e[1], e[0]];
  return {
    north: e,
    east: t,
    south: [-e[0], -e[1]],
    west: [-t[0], -t[1]]
  }
}

function ia(a, e) {
  return Math.atan2(-a, -e)
}
class er extends Qa {
  setupDiffuseColor(e) {
    const t = this.transparent;
    this.transparent = !1, super.setupDiffuseColor(e), this.transparent = t
  }
}
const ln = (a, e) => Re(e.lessThan(.5), a.x, Re(e.lessThan(1.5), a.y, Re(e.lessThan(2.5), a.z, Re(e.lessThan(3.5), a.w, ne(1)))));
class tr {
  constructor(e) {
    g(this, "line", Q(new Fe));
    g(this, "cool", Q(new Fe));
    g(this, "strength", Q(1));
    g(this, "rails", Q(new zs(1, 1, 1, 1)));
    g(this, "front", Q(new zs(1, 1, 1, 1)));
    g(this, "fill", Q(.14));
    g(this, "near", Q(new qa(700, 2100)));
    g(this, "railLines");
    g(this, "frontLines");
    g(this, "curtain");
    const t = ut(ne(e), .05),
      s = r => {
        const o = Le("frameTone", "vec2"),
          h = Le("frameSide", "float"),
          l = new er({
            linewidth: 1,
            transparent: !0,
            depthTest: !0,
            depthWrite: !1,
            worldUnits: !1,
            alphaToCoverage: !1,
            fog: !1
          });
        return l.blending = Va, l.blendEquation = Ya, l.blendSrc = Ja, l.blendDst = Fs, l.blendSrcAlpha = Xa, l.blendDstAlpha = Fs, l.colorNode = Dn(this.line, this.cool, o.x).div(t), l.opacityNode = o.y.mul(ln(r, h)).mul(this.strength).min(1), l
      };
    this.railLines = s(this.rails), this.frontLines = s(this.front);
    const n = new ys({
      transparent: !0,
      depthTest: !0,
      depthWrite: !1,
      side: In,
      fog: !1
    });
    n.colorNode = this.line.div(t);
    const i = ke(this.near.x, this.near.y, Ka.distance(On));
    n.opacityNode = Le("frameAlpha", "float").mul(this.fill).mul(i).mul(ln(this.front, Le("frameSide", "float"))).mul(this.strength).min(1), this.curtain = n
  }
  setWidth(e, t) {
    this.railLines.linewidth = e * t, this.frontLines.linewidth = e * 1.15 * t
  }
  dispose() {
    this.railLines.dispose(), this.frontLines.dispose(), this.curtain.dispose()
  }
}
class Ge {
  constructor(e, t, s) {
    g(this, "mesh");
    g(this, "geometry");
    g(this, "ends");
    g(this, "buffer");
    g(this, "tone");
    g(this, "side");
    g(this, "cap", 0);
    g(this, "n", 0);
    this.mesh = new Ti(new Is, e), this.mesh.frustumCulled = !1, this.mesh.renderOrder = s, this.mesh.visible = !1, this.reserve(t)
  }
  reserve(e) {
    var s;
    if (e <= this.cap) return;
    (s = this.geometry) == null || s.dispose();
    const t = new Is;
    this.ends = new Float32Array(e * 6), t.setPositions(this.ends), this.buffer = t.attributes.instanceStart.data, this.tone = new Qt(new Float32Array(e * 2), 2), this.side = new Qt(new Float32Array(e), 1), t.setAttribute("frameTone", this.tone), t.setAttribute("frameSide", this.side), t.instanceCount = 0, this.geometry = t, this.mesh.geometry = t, this.cap = e, this.n = 0
  }
  begin() {
    this.n = 0
  }
  add(e, t, s, n, i = 0) {
    if (this.n >= this.cap) return;
    const r = this.n++;
    this.ends.set([e.x, e.y, e.z, t.x, t.y, t.z], r * 6), this.tone.array[r * 2] = i, this.tone.array[r * 2 + 1] = n, this.side.array[r] = s
  }
  get count() {
    return this.geometry.instanceCount
  }
  end() {
    const e = this.n;
    this.geometry.instanceCount = e, e && (this.buffer.clearUpdateRanges(), this.buffer.addUpdateRange(0, e * 6), this.buffer.needsUpdate = !0, this.tone.clearUpdateRanges(), this.tone.addUpdateRange(0, e * 2), this.tone.needsUpdate = !0, this.side.clearUpdateRanges(), this.side.addUpdateRange(0, e), this.side.needsUpdate = !0)
  }
  dispose() {
    this.geometry.dispose()
  }
}

function We(a, e, t = "") {
  const s = document.createElement("div");
  return s.className = e, t && (s.textContent = t), s.style.opacity = "0", a.appendChild(s), {
    el: s,
    x: -1e4,
    y: -1e4,
    shown: 0,
    wx: NaN,
    wy: NaN,
    wo: -1
  }
}
const Ot = ["off", "span", "km"],
  sr = ["N", "E", "S", "W"];
class nr {
  constructor() {
    g(this, "group", new xs);
    g(this, "look", null);
    g(this, "rails", null);
    g(this, "profileLines", null);
    g(this, "tableLines", null);
    g(this, "measureLines", null);
    g(this, "cursorLines", null);
    g(this, "pointer", null);
    g(this, "cursorShown", 0);
    g(this, "cursorAt", {
      x: 0,
      z: 0
    });
    g(this, "builtCursor", "");
    g(this, "lastDt", 0);
    g(this, "curtain", null);
    g(this, "curtainGeometry", null);
    g(this, "builtRails", "");
    g(this, "builtProfile", "");
    g(this, "builtTable", "");
    g(this, "builtMeasure", "");
    g(this, "profile", []);
    g(this, "highest", []);
    g(this, "profileStep", 0);
    g(this, "heights", null);
    g(this, "side", 0);
    g(this, "landVersion", -1);
    g(this, "sinceRead", 0);
    g(this, "sectionAt", "");
    g(this, "readKind", "");
    g(this, "curtainSide", 0);
    g(this, "curtainPosition", null);
    g(this, "root", null);
    g(this, "cardinals", []);
    g(this, "coords", []);
    g(this, "corners", []);
    g(this, "cornerTips", []);
    g(this, "table", null);
    g(this, "tableLabel", null);
    g(this, "measureLabels", []);
    g(this, "colours", {
      line: "",
      cool: ""
    });
    g(this, "roles", ["frame", "measure", "photo", "plan"]);
    g(this, "frontCorner", 2);
    g(this, "ways", ls());
    g(this, "waysKey", "");
    g(this, "hover", null);
    g(this, "pressed", null);
    g(this, "drag", null);
    g(this, "lastTablePress", 0);
    g(this, "pendingTable", null);
    g(this, "readoutUntil", 0);
    g(this, "clock", 0);
    g(this, "full", !0);
    g(this, "scene", null);
    g(this, "stops", []);
    g(this, "v", new K);
    g(this, "w", new K);
    g(this, "o", new K);
    g(this, "d", new K);
    g(this, "reads", 0);
    g(this, "heightSum", 0);
    g(this, "labelled", []);
    g(this, "facing", [0, 0, 0, 0]);
    g(this, "railFade", [1, 1, 1, 1]);
    g(this, "frontFade", [1, 1, 1, 1])
  }
  update(e, t) {
    this.clock += e, this.lastDt = e, this.ready(t);
    const s = t.settings,
      n = t.scene,
      i = n.photo;
    if (this.pendingTable !== null) {
      const l = this.pendingTable;
      this.pendingTable = null, l !== n.waterTable && n.setWaterTable(l)
    }
    const r = s.on && s.frame;
    this.full = r;
    const o = r || this.alone(s);
    this.group.visible = o && !i;
    const h = this.root;
    if (h.classList.toggle("is-photo", i), !o && !i) {
      h.hidden = !0;
      return
    }
    h.hidden = !1, this.colour(s), this.compass(t), this.read(e, t), this.build(t), this.fade(t), this.place(e, t)
  }
  alone(e) {
    return e.frameMeasure !== "off"
  }
  board(e) {
    this.ready(e), this.landVersion = -1, this.heights = null, this.builtRails = this.builtProfile = this.builtTable = "", this.builtMeasure = "", this.builtCursor = ""
  }
  ready(e) {
    if (this.scene = e.scene, this.look) return;
    const t = new tr(e.scene.sky.exposureNow);
    this.look = t, this.rails = new Ge(t.railLines, 512, 8), this.profileLines = new Ge(t.frontLines, 2600, 8.1), this.tableLines = new Ge(t.frontLines, 512, 8.2), this.measureLines = new Ge(t.frontLines, 160, 8.1), this.cursorLines = new Ge(t.railLines, 16, 8.05), this.curtainGeometry = new Hn, this.curtain = new vs(this.curtainGeometry, t.curtain), this.curtain.frustumCulled = !1, this.curtain.renderOrder = 7.9, this.curtain.visible = !1, this.group.add(this.curtain, this.rails.mesh, this.profileLines.mesh, this.tableLines.mesh, this.measureLines.mesh, this.cursorLines.mesh), this.makeScreen(e.overlay);
    const s = e.stage.canvas,
      n = () => this.pointer = null;
    s.addEventListener("pointerleave", n), this.stops.push(() => s.removeEventListener("pointerleave", n))
  }
  makeScreen(e) {
    const t = document.createElement("div");
    t.className = "hs-frame", e.appendChild(t), this.root = t;
    for (let i = 0; i < 4; i++) {
      const r = [];
      for (let o = 0; o < je; o++) r.push(We(t, "hs-frame__coord"));
      this.coords.push(r)
    }
    for (const i of sr) this.cardinals.push(We(t, "hs-frame__cardinal", i));
    for (let i = 0; i < 4; i++) {
      const r = We(t, "hs-frame__corner");
      r.el.innerHTML = '<svg viewBox="0 0 22 22" aria-hidden="true"><path d="M11 3v16M3 11h16"/></svg>';
      const o = document.createElement("span");
      o.className = "hs-frame__tip", r.el.appendChild(o), this.cornerTips.push(o), this.corners.push(r)
    }
    const s = We(t, "hs-frame__table");
    s.el.innerHTML = '<span class="hs-frame__diamond"></span>';
    const n = document.createElement("span");
    n.className = "hs-frame__table-label", n.textContent = "W.T.", s.el.appendChild(n), this.table = s, this.tableLabel = n
  }
  colour(e) {
    var i, r;
    const t = this.look,
      s = this.colours;
    s.line !== e.line && (s.line = e.line, ts(new Fe(e.line), t.line.value), this.root.style.setProperty("--hs-frame-line", e.line)), s.cool !== e.cool && (s.cool = e.cool, ts(new Fe(e.cool), t.cool.value), this.root.style.setProperty("--hs-frame-cool", e.cool)), t.strength.value = e.strength, t.fill.value = e.frameProfileFill;
    const n = ((r = (i = this.scene) == null ? void 0 : i.board) == null ? void 0 : r.size) ?? 4800;
    t.near.value.set(n * .3, n * .75)
  }
  compass(e) {
    const t = ls(e.scene.sky.settings.turn),
      s = t.east.map(l => l.toFixed(4)).join();
    if (s === this.waysKey) return;
    this.waysKey = s, this.ways = t;
    const [n, i] = t.east, [r, o] = t.north, h = Math.abs(n) >= Math.abs(i);
    for (let l = 0; l < 4; l++) {
      const u = l % 2 === 0,
        c = u === h,
        d = c ? (u ? n : i) < 0 : (u ? r : o) > 0;
      this.coords[l].forEach((p, f) => {
        const b = d ? je - 1 - f : f;
        p.el.textContent = c ? "ABCDEFGH" [b] : String(b + 1).padStart(2, "0")
      })
    }
  }
  read(e, t) {
    const s = t.scene.view;
    if (!s) return;
    const n = t.settings.frameProfileKind;
    this.sinceRead += e;
    const i = t.board.land.version;
    let r = this.heights !== s.heights;
    i !== this.landVersion && this.sinceRead > .3 && (this.landVersion = i, this.sinceRead = 0, hn(s.heights) !== this.heightSum && (r = !0));
    const o = s.heightSide,
      h = t.board.size;
    let l = "";
    if (n === "section") {
      const p = t.rig.centre,
        f = h / (o - 1),
        b = Math.round(Math.min(h, Math.max(0, p.x)) / f / 2) * 2,
        y = Math.round(Math.min(h, Math.max(0, p.z)) / f / 2) * 2;
      l = `${b},${y}`
    }
    if (n !== this.readKind && (r = !0), !r && l === this.sectionAt) return;
    this.readKind = n, this.landVersion = i, this.heights = s.heights, this.heightSum = hn(s.heights), this.side = o, this.sectionAt = l;
    const u = s.heights,
      c = (p, f) => u[f * o + p],
      d = [0, 1, 2, 3].map(() => new Float32Array(o));
    if (n === "edge")
      for (let p = 0; p < o; p++) d[0][p] = c(p, 0), d[2][p] = c(p, o - 1), d[1][p] = c(o - 1, p), d[3][p] = c(0, p);
    else if (n === "section") {
      const [p, f] = l.split(",").map(Number), b = Math.min(o - 1, p), y = Math.min(o - 1, f);
      for (let w = 0; w < o; w++) d[0][w] = d[2][w] = c(w, y), d[1][w] = d[3][w] = c(b, w)
    } else {
      const p = d[0],
        f = d[1];
      p.fill(-1 / 0), f.fill(-1 / 0);
      for (let b = 0; b < o; b++) {
        const y = b * o;
        let w = -1 / 0;
        for (let v = 0; v < o; v++) {
          const x = u[y + v];
          x > w && (w = x), x > p[v] && (p[v] = x)
        }
        f[b] = w
      }
      d[2].set(p), d[3].set(f)
    }
    this.profile = d, this.profileStep = h / (o - 1), this.highest = d.map(p => {
      let f = 0;
      for (let b = 1; b < p.length; b++) p[b] > p[f] && (f = b);
      return {
        u: f * this.profileStep,
        h: p[f]
      }
    }), this.reads++
  }
  build(e) {
    const t = e.board.size,
      s = e.settings,
      n = e.stage.renderer.getPixelRatio();
    this.look.setWidth(s.frameLineWidth, n);
    const i = s.frameGap * t,
      r = Ye * t,
      o = this.v,
      h = this.w,
      l = `${t}|${s.frameGap}|${s.frameMinor}`;
    if (l !== this.builtRails) {
      this.builtRails = l;
      const x = this.rails,
        T = Math.max(0, Math.round(s.frameMinor));
      x.reserve(4 * (2 + je * (T + 1) + 1)), x.begin();
      for (let _ = 0; _ < 4; _++) {
        for (const E of [i, i + r]) x.add(G(_, t, 0, E, B, o), G(_, t, t, E, B, h), _, .55);
        const k = T + 1;
        for (let E = 0; E <= je * k; E++) {
          const S = E / (je * k) * t,
            M = E % k === 0;
          x.add(G(_, t, S, i, B, o), G(_, t, S, i + r * (M ? 1 : .45), B, h), _, M ? .6 : .36)
        }
      }
      x.end()
    }
    const u = this.full;
    this.rails.mesh.visible = u && s.frameRails && this.rails.count > 0;
    const c = s.frameProfileScale,
      d = ht * t,
      p = `${s.frameProfileKind}|${t}|${c}|${this.reads}`;
    p !== this.builtProfile && this.profile.length && (this.builtProfile = p, this.buildProfile(t, c, d));
    const f = u && s.frameProfile && this.profileLines.count > 0;
    this.profileLines.mesh.visible = f, this.curtain.visible = f && s.frameProfileFill > 0;
    const b = `${t}`;
    if (b !== this.builtTable) {
      this.builtTable = b;
      const x = this.tableLines,
        T = t / 150,
        _ = t / 260;
      x.reserve(4 * Math.ceil(t / (T + _) + 2)), x.begin();
      for (let k = 0; k < 4; k++)
        for (let E = 0; E < t; E += T + _) x.add(G(k, t, E, d, 0, o), G(k, t, Math.min(t, E + T), d, 0, h), k, .85, 1);
      x.end()
    }
    const y = e.scene.waterTable;
    this.tableLines.mesh.position.y = Math.max(B, y * c), this.tableLines.mesh.visible = u && s.frameWaterTable && this.tableLines.count > 0;
    const w = s.frameMeasure,
      v = `${w}|${t}|${s.frameGap}|${this.frontCorner}|${c}|${this.reads}|${u&&s.frameProfile}`;
    v !== this.builtMeasure && (this.builtMeasure = v, this.buildMeasure(e, w)), this.measureLines.mesh.visible = w !== "off" && this.measureLines.count > 0, this.buildCursor(e, i, r)
  }
  buildCursor(e, t, s) {
    const n = e.settings,
      i = e.board.size,
      r = this.cursorLines,
      o = this.pointer,
      h = !!o && o.x >= 0 && o.z >= 0 && o.x <= i && o.z <= i,
      l = this.full && n.frameCursor && n.frameRails && h ? 1 : 0,
      u = Math.min(.1, this.lastDt);
    this.cursorShown += (l - this.cursorShown) * Math.min(1, u * 10), l && o && (this.cursorAt = {
      x: o.x,
      z: o.z
    });
    const c = this.cursorShown < .01 ? 0 : this.cursorShown,
      {
        x: d,
        z: p
      } = this.cursorAt,
      f = `${c.toFixed(2)}|${d.toFixed(1)}|${p.toFixed(1)}|${i}|${t}`;
    if (f !== this.builtCursor) {
      this.builtCursor = f;
      const b = this.v,
        y = this.w;
      if (r.begin(), c > 0) {
        const w = s * .32,
          v = t + s;
        for (let x = 0; x < 4; x++) {
          const T = x === 0 || x === 2 ? d : p;
          r.add(G(x, i, T, t - s * .25, B, b), G(x, i, T, v + s * .25, B, y), x, .85 * c, .45);
          for (const _ of [-1, 1]) r.add(G(x, i, T, v + s * .4, B, b), G(x, i, T + _ * w, v + s * .4 + w * 1.1, B, y), x, .6 * c, .45)
        }
      }
      r.end()
    }
    r.mesh.visible = c > 0 && r.count > 0
  }
  buildProfile(e, t, s) {
    const n = this.profileLines,
      i = this.side,
      r = this.profileStep,
      o = this.v,
      h = this.w;
    n.reserve(4 * i), n.begin();
    const l = this.curtainGeometry;
    if (this.curtainSide !== i || !this.curtainPosition) {
      const c = 4 * i * 2,
        d = new Float32Array(c),
        p = new Float32Array(c),
        f = [];
      for (let b = 0; b < 4; b++)
        for (let y = 0; y < i; y++) {
          const w = (b * i + y) * 2;
          if (d[w] = 1, p[w] = p[w + 1] = b, y > 0) {
            const v = w - 2;
            f.push(v, v + 1, w, w, v + 1, w + 1)
          }
        }
      this.curtainPosition = new Ce(new Float32Array(c * 3), 3), l.setAttribute("position", this.curtainPosition), l.setAttribute("frameAlpha", new Ce(d, 1)), l.setAttribute("frameSide", new Ce(p, 1)), l.setIndex(f), this.curtainSide = i
    }
    const u = this.curtainPosition.array;
    for (let c = 0; c < 4; c++) {
      const d = this.profile[c];
      for (let p = 0; p < i; p++) {
        const f = Math.max(B, d[p] * t);
        if (G(c, e, p * r, s, f, o), p > 0) {
          const y = Math.max(B, d[p - 1] * t);
          G(c, e, (p - 1) * r, s, y, h), n.add(h, o, c, .7)
        }
        const b = (c * i + p) * 2;
        u.set([o.x, o.y, o.z], b * 3), G(c, e, p * r, s, B, h), u.set([h.x, h.y, h.z], (b + 1) * 3)
      }
    }
    n.end(), this.curtainPosition.needsUpdate = !0
  }
  buildMeasure(e, t) {
    const s = e.board.size,
      n = e.settings,
      i = this.measureLines,
      r = this.v,
      o = this.w,
      l = n.frameGap * s + Ye * s,
      u = l + Yo * s,
      c = .007 * s;
    for (const d of this.measureLabels) d.el.remove();
    if (this.measureLabels = [], this.labelled = [], i.begin(), t === "span") {
      const d = s / 1e3,
        p = d >= 10 ? `${d.toFixed(1)} km` : `${d.toFixed(2)} km`;
      for (let f = 0; f < 4; f++) {
        i.add(G(f, s, 0, u, B, r), G(f, s, s, u, B, o), f, .5);
        for (const y of [0, s]) i.add(G(f, s, y, u - c, B, r), G(f, s, y, u + c, B, o), f, .6), i.add(G(f, s, y - c * .8, u - c * .8, B, r), G(f, s, y + c * .8, u + c * .8, B, o), f, .6);
        this.label(f, "hs-frame__measure", p, s / 2, u + .011 * s, B);
        const b = this.highest[f];
        if (b && this.full && n.frameProfile) {
          const y = Math.max(B, b.h * n.frameProfileScale),
            w = ht * s;
          i.add(G(f, s, b.u, w, y, r), G(f, s, b.u, w, y + .012 * s, o), f, .55), this.label(f, "hs-frame__measure hs-frame__measure--height", `▲ ${Math.round(b.h)} m`, b.u, w, y + .016 * s)
        }
      }
    } else if (t === "km") {
      const d = s < 2500 ? 500 : 1e3,
        p = this.frontCorner;
      for (let f = 0; f < 4; f++) {
        const b = cn(Qo[f], p) <= cn(Zo[f], p);
        for (let y = 0; y <= s + 1e-6; y += d) {
          const w = b ? y : s - y;
          i.add(G(f, s, w, l, B, r), G(f, s, w, u - c * .6, B, o), f, .6);
          const v = y === 0 ? "0" : d < 1e3 ? `${y} m` : `${y/1e3} km`;
          this.label(f, "hs-frame__measure", v, w, u + .012 * s, B)
        }
      }
    }
    i.end()
  }
  label(e, t, s, n, i, r) {
    const o = We(this.root, t, s);
    this.measureLabels.push(o), this.labelled.push({
      e,
      p: G(e, this.boardSize(), n, i, r, new K)
    })
  }
  boardSize() {
    var e, t;
    return ((t = (e = this.scene) == null ? void 0 : e.board) == null ? void 0 : t.size) ?? 1
  }
  fade(e) {
    const t = e.rig.pose.yaw,
      s = Math.sin(t),
      n = Math.cos(t),
      i = e.settings.frameBack;
    for (let u = 0; u < 4; u++) {
      const c = rn[u][0] * s + rn[u][1] * n;
      this.facing[u] = c, this.railFade[u] = i + (1 - i) * Be(-.35, .3, c), this.frontFade[u] = Be(-.04, .38, c)
    }
    const r = this.look;
    r.rails.value.set(...this.railFade), r.front.value.set(...this.frontFade);
    const o = s > 0 ? 1 : 0,
      h = n > 0 ? 1 : 0,
      l = _e.findIndex(([u, c]) => u === o && c === h);
    l !== this.frontCorner && Math.abs(s) > .06 && Math.abs(n) > .06 && (this.frontCorner = l)
  }
  place(e, t) {
    var F;
    const s = t.settings,
      n = t.board.size,
      i = t.camera,
      r = t.stage.canvas,
      o = r.clientWidth,
      h = r.clientHeight,
      l = i.position,
      u = 1 - Math.exp(-e * 10),
      c = t.scene.photo,
      d = this.full,
      f = s.frameGap * n + Ye * n,
      b = this.o,
      y = ($, C, R) => {
        const z = this.project(C, i, o, h, $),
          H = z ? this.hidden(C, l, n) : !0,
          D = z && !H ? R : 0;
        $.shown += (D - $.shown) * u, Math.abs($.shown - D) < .004 && ($.shown = D), ar($)
      },
      w = s.strength,
      v = Be(68 * on, 80 * on, t.rig.pose.pitch);
    for (let $ = 0; $ < 4; $++) {
      const C = !c && d && s.frameCoords ? w * .8 * Math.max(v, Be(-.2, .25, this.facing[$])) : 0;
      this.coords[$].forEach((R, z) => {
        G($, n, (z + .5) / je * n, f + aa * n, B, b), y(R, b, C)
      })
    }
    const x = n / 2 + f + Jo * n,
      T = [this.ways.north, this.ways.east, this.ways.south, this.ways.west],
      _ = t.rig.pose.yaw,
      k = Math.sin(_),
      E = Math.cos(_);
    T.forEach(([$, C], R) => {
      var J;
      const z = this.cardinals[R],
        H = x / Math.max(Math.abs($), Math.abs(C));
      b.set(n / 2 + $ * H, B, n / 2 + C * H);
      const D = $ * k + C * E,
        Z = ((J = this.hover) == null ? void 0 : J.kind) === "cardinal" && this.hover.i === R,
        X = !c && d && s.frameCardinals ? w * (Z ? 1 : .55 + .4 * Be(-.6, .4, D)) : 0;
      z.el.classList.toggle("is-hover", Z), y(z, b, X)
    }), this.assignRoles(t);
    const S = f - Ye * n * .5;
    _e.forEach(([$, C], R) => {
      var me;
      const z = this.corners[R];
      b.set($ ? n + S : -S, B, C ? n + S : -S);
      const H = this.roles[R],
        D = ((me = this.hover) == null ? void 0 : me.kind) === "corner" && this.hover.i === R;
      let Z = 0;
      c ? Z = H === "photo" ? D ? .9 : .3 : 0 : d && s.frameCorners && (Z = w * (D ? 1 : .5)), z.el.classList.toggle("is-hover", D), z.el.classList.toggle("is-photo", H === "photo"), z.el.dataset.role = H;
      const X = this.cornerTips[R],
        J = t.views.tip(H);
      X.textContent !== J && (X.textContent = J), y(z, b, Z)
    });
    const M = this.table,
      L = _e[this.frontCorner],
      A = ht * n,
      P = t.scene.waterTable;
    b.set(L[0] ? n + A : -A, Math.max(B, P * s.frameProfileScale), L[1] ? n + A : -A);
    const W = !!this.drag || ((F = this.hover) == null ? void 0 : F.kind) === "table";
    W && (this.readoutUntil = this.clock + 1.2);
    const N = this.clock < this.readoutUntil ? `W.T. ${P>=0?"+":"−"}${Math.abs(P).toFixed(1)} m` : "W.T.";
    this.tableLabel.textContent !== N && (this.tableLabel.textContent = N), M.el.classList.toggle("is-hover", W), M.el.classList.toggle("is-left", M.x < o * .5), y(M, b, !c && d && s.frameWaterTable ? w * (W ? 1 : .85) : 0), this.measureLabels.forEach(($, C) => {
      const {
        e: R,
        p: z
      } = this.labelled[C], H = !c && s.frameMeasure !== "off" ? w * .9 * this.frontFade[R] : 0;
      y($, z, H)
    })
  }
  project(e, t, s, n, i) {
    const r = this.d.copy(e).project(t);
    return r.z > 1 || r.z < -1 ? !1 : (i.x = (r.x + 1) / 2 * s, i.y = (1 - r.y) / 2 * n, !0)
  }
  hidden(e, t, s) {
    const n = e.x - t.x,
      i = e.y - t.y,
      r = e.z - t.z;
    let o = 0,
      h = 1;
    for (const [l, u] of [
        [t.x, n],
        [t.z, r]
      ]) {
      if (Math.abs(u) < 1e-9) {
        if (l < 0 || l > s) return !1;
        continue
      }
      let c = (0 - l) / u,
        d = (s - l) / u;
      c > d && ([c, d] = [d, c]), o = Math.max(o, c), h = Math.min(h, d)
    }
    if (h <= o) return !1;
    for (let l = 1; l <= 6; l++) {
      const u = o + (h - o) * l / 6;
      if (t.y + i * u < this.groundAt(t.x + n * u, t.z + r * u, s)) return !0
    }
    return !1
  }
  groundAt(e, t, s) {
    const n = this.heights,
      i = this.side;
    if (!n || i < 2) return 0;
    const r = Math.round(Math.min(s, Math.max(0, e)) / s * (i - 1)),
      o = Math.round(Math.min(s, Math.max(0, t)) / s * (i - 1));
    return Math.max(0, n[o * i + r])
  }
  assignRoles(e) {
    const t = e.board.size,
      s = e.rig.pose.yaw,
      n = Math.sin(s),
      i = Math.cos(s),
      r = e.camera,
      o = _e.map(([f, b]) => (f - .5) * n + (b - .5) * i),
      h = this.frontCorner;
    let l = 0;
    for (let f = 1; f < 4; f++) o[f] < o[l] && (l = f);
    l === h && (l = (h + 2) % 4);
    const u = [0, 1, 2, 3].filter(f => f !== h && f !== l),
      c = u.map(f => {
        const [b, y] = _e[f];
        return this.v.set(b * t, B, y * t).project(r).x
      }),
      [d, p] = c[0] <= c[1] ? u : [u[1], u[0]];
    this.roles[h] = "frame", this.roles[l] = "plan", this.roles[d] = "photo", this.roles[p] = "measure"
  }
  hitAt(e, t, s) {
    const n = (i, r) => i.shown > .12 && Math.hypot(i.x - e, i.y - t) < r;
    if (s) {
      const i = this.roles.indexOf("photo");
      return i >= 0 && n(this.corners[i], 16) ? {
        kind: "corner",
        i
      } : null
    }
    if (this.table && n(this.table, 14)) return {
      kind: "table"
    };
    for (let i = 0; i < 4; i++)
      if (n(this.corners[i], 15)) return {
        kind: "corner",
        i
      };
    for (let i = 0; i < 4; i++)
      if (n(this.cardinals[i], 17)) return {
        kind: "cardinal",
        i
      };
    return null
  }
  local(e, t) {
    const s = t.stage.canvas.getBoundingClientRect();
    return {
      x: e.clientX - s.left,
      y: e.clientY - s.top
    }
  }
  press(e, t) {
    if (e.button !== 0 || !this.root) return !1;
    const s = t.settings,
      n = t.scene.photo;
    if (!n && !s.frame) return !1;
    const {
      x: i,
      y: r
    } = this.local(e, t), o = this.hitAt(i, r, n);
    if (!o) return !1;
    if (this.pressed = {
        hit: o,
        x: i,
        y: r
      }, this.hover = o, o.kind === "table") {
      const h = performance.now();
      if (h - this.lastTablePress < 350) return this.pendingTable = 0, this.lastTablePress = 0, this.drag = null, !0;
      this.lastTablePress = h, this.drag = {
        level: t.scene.waterTable,
        y: e.clientY,
        rate: this.pxPerMetre(t)
      }
    }
    return !0
  }
  move(e, t) {
    if (!this.root) return !1;
    const s = t.stage.canvas;
    if (t.settings.frameCursor) {
      const l = t.scene.pick(e.clientX, e.clientY);
      this.pointer = l ? {
        x: l.x,
        z: l.z
      } : null
    }
    if (this.pressed) {
      if (this.drag) {
        const l = t.settings,
          u = (this.drag.y - e.clientY) / this.drag.rate,
          c = Math.min(l.frameTableLow, l.frameTableHigh),
          d = Math.max(l.frameTableLow, l.frameTableHigh),
          p = Math.min(d, Math.max(c, this.drag.level + u));
        this.pendingTable = Math.round(p * 10) / 10
      }
      return !0
    }
    if (e.buttons !== 0) return this.hover = null, !1;
    const n = t.scene.photo,
      i = t.settings,
      {
        x: r,
        y: o
      } = this.local(e, t),
      h = n || i.on && i.frame ? this.hitAt(r, o, n) : null;
    return this.hover = h, h ? (s.style.cursor = h.kind === "table" ? "ns-resize" : "pointer", !0) : !1
  }
  release(e, t) {
    const s = this.pressed;
    if (this.pressed = null, this.drag = null, (s == null ? void 0 : s.hit.kind) !== "table" && (this.hover = null), !s || s.hit.kind === "table") return;
    const {
      x: n,
      y: i
    } = this.local(e, t);
    if (Math.hypot(n - s.x, i - s.y) > 10) return;
    const r = s.hit;
    if (r.kind === "cardinal") {
      const [o, h] = [this.ways.north, this.ways.east, this.ways.south, this.ways.west][r.i];
      this.face(t, o, h)
    } else t.views.run(this.roles[r.i])
  }
  pxPerMetre(e) {
    const t = e.board.size,
      s = e.settings.frameProfileScale,
      n = _e[this.frontCorner],
      i = ht * t,
      r = n[0] ? t + i : -i,
      o = n[1] ? t + i : -i,
      h = Math.max(B, e.scene.waterTable * s),
      l = e.stage.canvas.clientHeight,
      c = this.o.set(r, h, o).project(e.camera).y,
      d = this.d.set(r, h + s, o).project(e.camera);
    return Math.max(Xo, (d.y - c) / 2 * l)
  }
  face(e, t, s) {
    const n = e.rig,
      i = {
        ...n.pose,
        yaw: ia(t, s)
      },
      r = Math.abs(Math.atan2(Math.sin(i.yaw - n.pose.yaw), Math.cos(i.yaw - n.pose.yaw)));
    e.views.glideTo(n, i, .45 + .55 * (r / Math.PI))
  }
  dispose() {
    var e, t, s, n, i, r, o, h;
    for (const l of this.stops) l();
    this.stops = [], (e = this.rails) == null || e.dispose(), (t = this.profileLines) == null || t.dispose(), (s = this.tableLines) == null || s.dispose(), (n = this.measureLines) == null || n.dispose(), (i = this.cursorLines) == null || i.dispose(), (r = this.curtainGeometry) == null || r.dispose(), (o = this.look) == null || o.dispose(), (h = this.root) == null || h.remove(), this.group.removeFromParent()
  }
}

function hn(a) {
  let e = 0;
  for (let t = 0; t < a.length; t++) e += a[t] * (1 + (t & 7));
  return e
}

function cn(a, e) {
  const t = Math.abs(a - e);
  return Math.min(t, 4 - t)
}

function ar(a) {
  const e = a.shown;
  (Math.abs(e - a.wo) > .003 || e === 0 != (a.wo === 0)) && (a.wo = e, a.el.style.opacity = e.toFixed(3), a.el.style.visibility = e > .004 ? "" : "hidden"), !(e <= .004) && (Math.abs(a.x - a.wx) <= .2 && Math.abs(a.y - a.wy) <= .2 || (a.wx = a.x, a.wy = a.y, a.el.style.transform = `translate(${a.x.toFixed(1)}px, ${a.y.toFixed(1)}px)`))
}

function ir() {
  const a = [];
  return a.push(new jo), a.push(new nr), a.push(new Vo), a
}
const Tt = [{
    view: "frame",
    name: "Frame the board",
    key: "B"
  }, {
    view: "plan",
    name: "Plan view",
    key: "U"
  }, {
    view: "measure",
    name: "Measure",
    key: "M"
  }, {
    view: "photo",
    name: "Photo mode",
    key: "P"
  }],
  or = a => Tt.find(e => e.view === a).name,
  dn = a => Tt.find(e => e.view === a).key,
  un = {
    off: "none",
    span: "span",
    km: "km"
  },
  fn = a => Ot[(Ot.indexOf(a) + 1) % Ot.length],
  rr = Math.PI / 180,
  mn = .03,
  lr = a => a < .5 ? 4 * a * a * a : 1 - Math.pow(-2 * a + 2, 3) / 2,
  pn = (a, e) => Math.atan2(Math.sin(e - a), Math.cos(e - a)),
  hr = a => a instanceof HTMLInputElement || a instanceof HTMLTextAreaElement || a instanceof HTMLSelectElement || a instanceof HTMLElement && a.isContentEditable;
class cr {
  constructor(e, t, s, n) {
    g(this, "version", 0);
    g(this, "listeners", new Set);
    g(this, "glide", null);
    g(this, "plan", null);
    g(this, "photoTool", null);
    g(this, "toast");
    g(this, "toastTimer", 0);
    g(this, "stops", []);
    g(this, "subscribe", e => (this.listeners.add(e), () => {
      this.listeners.delete(e)
    }));
    this.scene = e, this.settings = t, this.context = s;
    const i = document.createElement("div");
    i.className = "hs-views-toast", i.setAttribute("role", "status"), n == null || n.appendChild(i), this.toast = i;
    const r = h => {
        if (h.key === "Escape") {
          this.scene.photo && (h.preventDefault(), this.setPhoto(!1));
          return
        }
        if (h.metaKey || h.ctrlKey || h.altKey || h.repeat || hr(h.target)) return;
        const l = h.key.toUpperCase(),
          u = Tt.find(c => c.key === l);
        u && (h.preventDefault(), this.run(u.view))
      },
      o = h => {
        const l = h.target;
        !this.scene.photo || !(l instanceof Element) || l.closest(".panel-gear, .panel__close--gear") && (h.preventDefault(), h.stopPropagation(), h.type === "click" && this.setPhoto(!1))
      };
    window.addEventListener("keydown", r), document.addEventListener("pointerdown", o, !0), document.addEventListener("click", o, !0), this.stops.push(() => {
      window.removeEventListener("keydown", r), document.removeEventListener("pointerdown", o, !0), document.removeEventListener("click", o, !0)
    })
  }
  changed() {
    this.version++;
    for (const e of this.listeners) e()
  }
  get ready() {
    return !!this.context()
  }
  run(e) {
    switch (e) {
      case "frame":
        this.frameBoard();
        break;
      case "plan":
        this.togglePlan();
        break;
      case "measure":
        this.stepMeasure();
        break;
      case "photo":
        this.setPhoto(!this.scene.photo);
        break
    }
  }
  isOn(e) {
    return e === "plan" ? this.inPlan : e === "measure" ? this.measure !== "off" : e === "photo" ? this.scene.photo : !1
  }
  tip(e, t = !1) {
    const s = t ? ` · ${dn(e)}` : "";
    if (e === "photo" && this.scene.photo) return `Leave photo mode${s}`;
    if (e === "plan" && this.inPlan) return `Back from plan view${s}`;
    if (e === "measure") {
      const n = this.measure,
        i = un[fn(n)];
      return n === "off" ? `Measure${s}` : `Measure: ${un[n]}, next ${i}${s}`
    }
    return `${or(e)}${s}`
  }
  frameBoard() {
    const e = this.context();
    if (!e) return;
    const t = e.rig,
      s = {
        ...St.startPose(e.board),
        yaw: t.pose.yaw
      };
    s.distance = this.fit(e, s), this.plan && (this.plan = null, this.changed()), this.glideTo(t, s, .9)
  }
  get inPlan() {
    return !!this.plan
  }
  togglePlan() {
    var l;
    const e = this.context();
    if (!e) return;
    const t = e.rig;
    if (this.plan) {
      const u = this.plan.before;
      this.plan = null, this.glideTo(t, u, .9), this.changed();
      return
    }
    const s = e.board,
      n = s.size,
      [i, r] = ls(e.scene.sky.settings.turn).north,
      o = {
        x: n / 2,
        y: s.height(n / 2, n / 2),
        z: n / 2,
        distance: 1,
        yaw: ia(i, r),
        pitch: t.settings.pitchMost * rr
      };
    o.distance = this.fit(e, o);
    const h = ((l = this.glide) == null ? void 0 : l.rig) === t ? this.glide.to : t.pose;
    this.plan = {
      before: {
        ...h
      },
      pose: o
    }, this.glideTo(t, o, 1.1), this.changed()
  }
  get measure() {
    return this.settings.frameMeasure
  }
  stepMeasure() {
    this.settings.frameMeasure = fn(this.measure), window.dispatchEvent(new Event(wt)), this.changed()
  }
  setPhoto(e) {
    const t = this.scene;
    if (t.photo === e) return;
    e && (this.photoTool = t.tool, Qe.includes(t.tool) || t.setTool("look")), t.setPhoto(e), !e && this.photoTool && (t.tool === "look" && t.setTool(this.photoTool), this.photoTool = null);
    const s = this.toast;
    if (clearTimeout(this.toastTimer), e) {
      const n = matchMedia("(hover: none)").matches;
      s.textContent = n ? "Photo mode · the gear brings everything back" : `Photo mode · Esc or ${dn("photo")} brings everything back`, this.toastTimer = window.setTimeout(() => s.classList.remove("is-shown"), 2600)
    }
    s.classList.toggle("is-shown", e), this.changed()
  }
  glideTo(e, t, s) {
    e.catch();
    const n = {
      ...e.pose
    };
    this.glide = {
      rig: e,
      from: n,
      to: t,
      t: 0,
      time: s,
      last: n
    }
  }
  fit(e, t) {
    const s = e.board.size,
      n = e.settings,
      i = n.on && n.frame,
      r = s * ((i ? n.frameGap + Ye + aa : 0) + .012),
      o = e.board.height(s / 2, s / 2) + 120,
      h = [];
    for (const [b, y] of _e) h.push(new K(b ? s + r : -r, B, y ? s + r : -r)), h.push(new K(b * s, o, y * s));
    const l = e.camera.clone(),
      u = new K(t.x, t.y, t.z),
      c = new K,
      d = b => (l.position.set(t.x + Math.sin(t.yaw) * Math.cos(t.pitch) * b, t.y + Math.sin(t.pitch) * b, t.z + Math.cos(t.yaw) * Math.cos(t.pitch) * b), l.lookAt(u), l.updateMatrixWorld(), h.every(y => (c.copy(y).project(l), c.z < 1 && Math.abs(c.x) < .94 && Math.abs(c.y) < .86)));
    let p = s * .2,
      f = s * 12;
    for (let b = 0; b < 28; b++) {
      const y = Math.sqrt(p * f);
      d(y) ? f = y : p = y
    }
    return Math.min(f, e.rig.settings.farthest)
  }
  update(e, t) {
    var n;
    this.stepGlide(e);
    const s = this.plan;
    if (s) {
      const i = t.rig.pose,
        r = ((n = this.glide) == null ? void 0 : n.to) === s.pose,
        o = Math.abs(i.pitch - s.pose.pitch) < mn && Math.abs(pn(i.yaw, s.pose.yaw)) < mn;
      !r && !o ? (this.plan = null, this.changed()) : o && t.rig.poke()
    }
    this.scene.photo && (this.scene.controls.gizmo.group.visible = !1)
  }
  board() {
    this.glide = null, this.plan && (this.plan = null, this.changed())
  }
  stepGlide(e) {
    const t = this.glide;
    if (!t) return;
    const s = t.rig.pose,
      n = t.last;
    if (t.rig !== this.scene.camera || Math.abs(s.x - n.x) > .01 || Math.abs(s.z - n.z) > .01 || Math.abs(s.distance - n.distance) > .01 || Math.abs(s.yaw - n.yaw) > 1e-5 || Math.abs(s.pitch - n.pitch) > 1e-5) {
      this.glide = null;
      return
    }
    t.t = Math.min(t.time, t.t + e);
    const i = lr(t.t / t.time),
      {
        from: r,
        to: o
      } = t,
      h = pn(r.yaw, o.yaw);
    t.rig.snap({
      x: r.x + (o.x - r.x) * i,
      y: r.y + (o.y - r.y) * i,
      z: r.z + (o.z - r.z) * i,
      distance: r.distance * Math.pow(o.distance / r.distance, i),
      yaw: r.yaw + h * i,
      pitch: r.pitch + (o.pitch - r.pitch) * i
    }), t.last = {
      ...t.rig.pose
    }, t.t >= t.time && (this.glide = null)
  }
  dispose() {
    clearTimeout(this.toastTimer);
    for (const e of this.stops) e();
    this.stops = [], this.listeners.clear(), this.toast.remove()
  }
}
class dr {
  constructor(e, t) {
    g(this, "group", new xs);
    g(this, "overlay");
    g(this, "settings", Jn);
    g(this, "views");
    g(this, "parts");
    g(this, "holding", null);
    var s;
    this.stage = e, this.scene = t, this.overlay = document.createElement("div"), this.overlay.className = "hs-instruments", (s = e.canvas.parentElement) == null || s.appendChild(this.overlay), this.views = new cr(t, this.settings, () => this.context(), e.canvas.parentElement), this.parts = ir();
    for (const n of this.parts) n.group && this.group.add(n.group)
  }
  context() {
    const {
      scene: e
    } = this;
    return !e.board || !e.camera ? null : {
      scene: e,
      stage: this.stage,
      camera: this.stage.camera,
      rig: e.camera,
      board: e.board,
      overlay: this.overlay,
      settings: this.settings,
      views: this.views
    }
  }
  update(e) {
    const t = this.context(),
      s = this.settings,
      n = s.on || this.parts.some(i => {
        var r;
        return (r = i.alone) == null ? void 0 : r.call(i, s)
      });
    if (this.group.visible = n && !!t && !this.scene.photo, this.overlay.hidden = !n, !!t) {
      this.views.update(e, t);
      for (const i of this.parts) i.update(e, t)
    }
  }
  boardShown() {
    var t;
    this.views.board();
    const e = this.context();
    if (e)
      for (const s of this.parts)(t = s.board) == null || t.call(s, e)
  }
  press(e) {
    var s;
    const t = this.context();
    if (!t || !this.settings.on) return !1;
    for (const n of this.parts)
      if ((s = n.press) != null && s.call(n, e, t)) return this.holding = n, !0;
    return !1
  }
  move(e) {
    var n, i, r;
    const t = this.context();
    if (!t || !this.settings.on) return !1;
    if (this.holding) return (i = (n = this.holding).move) == null || i.call(n, e, t), !0;
    let s = !1;
    for (const o of this.parts)(r = o.move) != null && r.call(o, e, t) && (s = !0);
    return s
  }
  release(e) {
    var n;
    const t = this.context(),
      s = this.holding;
    return this.holding = null, s && t && ((n = s.release) == null || n.call(s, e, t)), !!s
  }
  dispose() {
    this.views.dispose();
    for (const e of this.parts) e.dispose();
    this.overlay.remove(), this.group.removeFromParent()
  }
}

function ur() {
  return {
    on: !0,
    ghosts: !0,
    build: "#ffd9a0",
    town: "#ffc884",
    shop: "#86e0ff",
    work: "#c9d67a",
    civic: "#ffffff",
    road: "#fff1da",
    woods: "#b8f29a",
    fell: "#ffaa70",
    erase: "#ff7462",
    bad: "#ff4c3c",
    width: 1.6,
    edge: 2.8,
    edgeShade: .72,
    brightness: 1,
    fill: .07,
    rim: 1.4,
    ghostFill: .16,
    secondary: .5,
    badFill: .3,
    pulse: .35,
    pulseRate: .45,
    fade: 16,
    moveMetres: 4,
    movePixels: 3,
    every: .06,
    routeEvery: .15
  }
}

function fr(a, e, t = "steads") {
  const s = e;
  a.section(t, "Brush and ghosts").bind(s, "on", {
    label: "brush",
    doc: "The brush and what a press would add, shown as the pointer goes over the board."
  }).bind(s, "ghosts", {
    label: "ghosts",
    doc: "What a press would add (homesteads, plots, lots, roads), not only the brush."
  }).bind(s, "width", {
    label: "line width",
    range: {
      min: .5,
      max: 5,
      step: .1
    },
    doc: "The lines’ width (px)."
  }).bind(s, "edge", {
    label: "edge width",
    range: {
      min: 1,
      max: 6,
      step: .1
    },
    doc: "Their dark edge, as many times wider."
  }).bind(s, "edgeShade", {
    label: "edge shade",
    range: {
      min: 0,
      max: 1,
      step: .01
    },
    doc: "How dark the edge holds the ground under it."
  }).bind(s, "brightness", {
    range: {
      min: .3,
      max: 3,
      step: .01
    },
    doc: "The lines’ and fills’ brightness."
  }).bind(s, "fill", {
    label: "brush fill",
    range: {
      min: 0,
      max: .5,
      step: .01
    },
    doc: "How strongly the brush’s disc is filled."
  }).bind(s, "rim", {
    label: "rim glow",
    range: {
      min: 0,
      max: 4,
      step: .05
    },
    doc: "How much brighter the brush’s fill is at its rim."
  }).bind(s, "ghostFill", {
    label: "ghost fill",
    range: {
      min: 0,
      max: .6,
      step: .01
    },
    doc: "How strongly a ghost’s clearing, plot or lot is filled."
  }).bind(s, "secondary", {
    label: "lesser lines",
    range: {
      min: 0,
      max: 1,
      step: .01
    },
    doc: "How strongly tracks, joining roads and a homestead’s square show."
  }).bind(s, "badFill", {
    label: "won’t do",
    range: {
      min: 0,
      max: 1,
      step: .01
    },
    doc: "How strongly the ground where nothing would go is tinted red."
  }).bind(s, "pulse", {
    range: {
      min: 0,
      max: 1,
      step: .01
    },
    doc: "A ripple going out across the brush, and the lines breathing with it (0: none)."
  }).bind(s, "pulseRate", {
    label: "pulse rate",
    range: {
      min: .05,
      max: 2,
      step: .01
    },
    doc: "Its beats a second."
  }).bind(s, "fade", {
    range: {
      min: 1,
      max: 60,
      step: .5
    },
    doc: "How quickly the brush comes and goes (1/s)."
  }).bind(s, "moveMetres", {
    label: "again after (m)",
    range: {
      min: .5,
      max: 50,
      step: .5
    },
    doc: "What a press would add is worked out again once the pointer has moved this far."
  }).bind(s, "movePixels", {
    label: "again after (px)",
    range: {
      min: .5,
      max: 30,
      step: .5
    },
    doc: "Or this many pixels, far off."
  }).bind(s, "every", {
    label: "at most every (s)",
    range: {
      min: 0,
      max: .5,
      step: .01
    },
    doc: "And not more often than this."
  }).bind(s, "routeEvery", {
    label: "route every (s)",
    range: {
      min: 0,
      max: 1,
      step: .01
    },
    doc: "A road being drawn is routed not more often than this."
  }), a.section(t, "Brush colours").bind(s, "build", {
    doc: "Building: homesteads, hamlets, fields (CSS)."
  }).bind(s, "town", {
    doc: "A village’s and a town’s homes (CSS)."
  }).bind(s, "shop", {
    doc: "A village’s and a town’s shops and stalls (CSS)."
  }).bind(s, "work", {
    doc: "Its workshops, warehouses, granaries and mill (CSS)."
  }).bind(s, "civic", {
    doc: "Its green or market, its inn, hall, temple, meeting house and well (CSS)."
  }).bind(s, "road", {
    doc: "Roads, tracks and Connect (CSS)."
  }).bind(s, "woods", {
    doc: "Planting woods (CSS)."
  }).bind(s, "fell", {
    doc: "Felling woods, with Alt (CSS)."
  }).bind(s, "erase", {
    doc: "Erasing, and what it takes away (CSS)."
  }).bind(s, "bad", {
    label: "won’t do",
    doc: "Where a press would make nothing, and why (CSS)."
  })
}
const Dt = .17;

function xe(...a) {
  let e = 2166136261;
  for (const t of a) e = Math.imul(e ^ (t | 0), 16777619), e ^= e >>> 15, e = Math.imul(e, 739982445), e ^= e >>> 12;
  return e >>> 0
}
const ct = a => (a & 16777215) / 16777215;
class mr {
  constructor(e, t, s = ur()) {
    g(this, "group", new xs);
    g(this, "settings");
    g(this, "scene");
    g(this, "inside");
    g(this, "look");
    g(this, "live");
    g(this, "ghosts");
    g(this, "board", null);
    g(this, "shown", 0);
    g(this, "clock", 0);
    g(this, "colours", new Map);
    g(this, "liveKey", "");
    g(this, "last", {
      x: NaN,
      z: NaN,
      mpp: 1,
      key: "",
      time: -1 / 0,
      snap: ""
    });
    g(this, "bad", !1);
    g(this, "noted");
    g(this, "routes", new Map);
    g(this, "drawn", {
      length: 0,
      time: -1 / 0,
      way: null
    });
    g(this, "townsLast", null);
    g(this, "townsTick", 0);
    g(this, "cost", 0);
    g(this, "rehearsed", null);
    g(this, "nearest", (e, t) => {
      const s = this.scene.roads.nearest(e, t);
      return {
        point: s.point,
        far: s.far
      }
    });
    this.scene = e, this.inside = t, this.settings = s, this.look = new Ki(e.sky.exposureNow), this.ghosts = new Ie(this.look, {
      segments: 24e3,
      vertices: 4e4
    }), this.live = new Ie(this.look, {
      segments: 600,
      vertices: 1200
    }, 8.05), this.group.add(this.ghosts.group, this.live.group), this.group.visible = !1
  }
  update(e, t) {
    const s = this.settings,
      n = this.scene;
    this.clock += e, (!s.on || Qe.includes(n.tool)) && (t = null);
    const i = t ? 1 : 0;
    this.shown += (i - this.shown) * (1 - Math.exp(-e * s.fade)), !t && this.shown < .01 && (this.shown = 0);
    const r = this.look;
    r.shown.value = this.shown * this.shown * (3 - 2 * this.shown), r.brightness.value = s.brightness, r.edgeShade.value = s.edgeShade, r.fill.value = 1, r.rim.value = s.rim, r.pulse.value = s.pulse, r.beat(e, s.pulseRate), r.setWidth(s.width, s.edge, n.stage.renderer.getPixelRatio()), this.group.visible = this.shown > 0;
    const o = n.brush;
    if (!t) {
      o && this.noted !== void 0 && o.note === this.noted && (o.note = null), this.noted = void 0;
      return
    }
    if (n.board !== this.board && (this.board = n.board, this.live.board = this.ghosts.board = n.board, this.routes.clear(), this.last.key = "", this.ghosts.begin(), this.ghosts.end()), !this.board) return;
    const h = n.stage.camera,
      u = h.position.distanceTo(t) * 2 * Math.tan(h.fov / 2 * Math.PI / 180) / Math.max(n.stage.canvas.clientHeight, 1);
    if (this.drawBrush(t.x, t.z, u), !s.ghosts) {
      this.last.key !== "none" && (this.ghosts.begin(), this.ghosts.end(), this.bad = !1, this.last.key = "none");
      return
    }
    const c = this.stateKey(),
      d = Math.hypot(t.x - this.last.x, t.z - this.last.z),
      p = Math.abs(Math.log(u / this.last.mpp)) > .25,
      f = n.tool === "village" || n.tool === "town",
      b = f ? `${Os(t.x)},${Os(t.z)}` : "";
    (c !== this.last.key || p || b !== this.last.snap || !f && !(d <= Math.max(s.moveMetres, s.movePixels * u))) && this.clock - this.last.time >= s.every && (this.last = {
      x: t.x,
      z: t.z,
      mpp: u,
      key: c,
      time: this.clock,
      snap: b
    }, this.work(t.x, t.z, u))
  }
  stateKey() {
    var h, l, u, c, d;
    const e = this.scene,
      t = this.settings,
      s = e.brush,
      n = [0, 0, 0];
    for (const p of ((h = e.steads) == null ? void 0 : h.steads.values()) ?? []) n[p.going ? 2 : p.plan ? 1 : 0]++;
    const i = [0, 0];
    for (const p of ((l = e.roads) == null ? void 0 : l.roads.values()) ?? []) i[p.going ? 1 : 0]++;
    ((u = e.towns) == null ? void 0 : u.last) !== this.townsLast && (this.townsLast = ((c = e.towns) == null ? void 0 : c.last) ?? null, this.townsTick++);
    const r = this.inside.connectFrom(),
      o = this.inside.drawing();
    return [e.tool, e.reach(), s == null ? void 0 : s.radius, s == null ? void 0 : s.spacing, s == null ? void 0 : s.frontage, s && JSON.stringify(s.style), e.altHeld, n, i, this.townsTick, (d = e.board) == null ? void 0 : d.land.version, [...this.inside.groups()].length, r == null ? void 0 : r.id, o == null ? void 0 : o.length, this.inside.pressing(), t.build, t.town, t.shop, t.work, t.civic, t.road, t.erase, t.bad, t.ghostFill, t.secondary, t.badFill, JSON.stringify(e.settings), JSON.stringify(de)].join("|")
  }
  colour(e) {
    let t = this.colours.get(e);
    if (!t) {
      const s = new Fe;
      s.set(e), t = {
        raw: s,
        shown: ts(s, new Fe)
      }, this.colours.size > 64 && this.colours.clear(), this.colours.set(e, t)
    }
    return t
  }
  tone(e, t = 1) {
    const s = this.colour(e).shown;
    return {
      r: s.r,
      g: s.g,
      b: s.b,
      a: t
    }
  }
  wash(e, t) {
    const {
      raw: s,
      shown: n
    } = this.colour(e), i = Math.min(1, Math.max(0, t));
    return {
      r: s.r + (n.r - s.r) * i,
      g: s.g + (n.g - s.g) * i,
      b: s.b + (n.b - s.b) * i,
      a: t
    }
  }
  toolColour(e = this.scene.tool) {
    const t = this.settings;
    switch (e) {
      case "village":
      case "town":
        return t.town;
      case "road":
      case "connect":
        return t.road;
      case "woods":
        return this.scene.altHeld ? t.fell : t.woods;
      case "erase":
        return t.erase;
      default:
        return t.build
    }
  }
  dash(e) {
    return [Math.max(4, 7 * e), Math.max(3, 5 * e)]
  }
  drawBrush(e, t, s) {
    var c;
    const n = this.scene,
      i = this.settings,
      r = n.tool,
      o = this.inside.drawing(),
      h = [r, e.toFixed(2), t.toFixed(2), s.toFixed(3), n.reach(), this.bad, n.altHeld, o == null ? void 0 : o.length, (c = o == null ? void 0 : o[0]) == null ? void 0 : c.join(), this.toolColour(), i.bad, i.fill].join("|");
    if (h === this.liveKey) return;
    this.liveKey = h;
    const l = this.live;
    l.begin();
    const u = this.bad ? i.bad : this.toolColour();
    if (r === "road" || r === "connect") {
      if (r === "road" && (o != null && o.length)) {
        const [f, b] = this.snap(o[0][0], o[0][1]);
        this.marker(l, f, b, s, u, f !== o[0][0])
      }
      const [d, p] = r === "road" ? this.snap(e, t) : [e, t];
      this.marker(l, d, p, s, u, d !== e)
    } else {
      const d = n.reach(r);
      l.disc(e, t, d, this.wash(u, i.fill), {
        rim: !0,
        rings: 6,
        segments: 96
      }), l.circle(e, t, d, this.tone(u, 1), {
        segments: 128
      }), l.cross(e, t, Math.min(d * .12, 5 * s), this.tone(u, .8))
    }
    l.end()
  }
  marker(e, t, s, n, i, r) {
    const o = Math.max(3, 8 * n);
    e.circle(t, s, o, this.tone(i, 1), {
      segments: 32
    }), e.disc(t, s, Math.max(1.2, 2.4 * n), this.wash(i, .9), {
      rings: 1,
      segments: 12
    }), r && e.circle(t, s, o * 1.7, this.tone(i, this.settings.secondary), {
      segments: 40,
      dash: [o * .5, o * .35]
    })
  }
  snap(e, t) {
    var n;
    const s = (n = this.scene.roads) == null ? void 0 : n.nearest(e, t);
    return s != null && s.point && s.far < Gn.reach ? [s.point[0], s.point[1]] : [e, t]
  }
  work(e, t, s) {
    const n = this.scene,
      i = this.ghosts;
    i.begin(), this.bad = !1;
    let r;
    if (n.board && n.steads && n.roads && n.towns && n.judge && n.brush) switch (n.tool) {
      case "homestead":
        r = this.homesteads(e, t, s);
        break;
      case "hamlet":
        r = this.hamlet(e, t, s);
        break;
      case "fields":
        r = this.fields(e, t, s);
        break;
      case "village":
      case "town":
        r = this.settlement(e, t, s, n.tool);
        break;
      case "road":
        this.road(s);
        break;
      case "connect":
        this.connect(e, t, s);
        break;
      case "erase":
        this.erase(e, t, s);
        break
    }
    i.end();
    const o = n.brush;
    o && r !== void 0 && !this.inside.pressing() && (o.note = r, this.noted = r)
  }
  homesteads(e, t, s) {
    const n = this.scene,
      i = this.settings,
      r = n.brush,
      o = n.steads,
      h = n.roads,
      l = n.judge,
      u = n.board,
      c = r.note,
      d = r.homesteads(e, t, l, o, h, (_, k) => this.inside.builtNear(_, k, 60)),
      p = r.note;
    r.note = c;
    const f = r.radius,
      b = o.near(e, t, f + r.spacing + 10),
      y = n.towns,
      w = {
        face: 0,
        i: 0,
        j: 0
      };
    if (this.badGround(e, t, f, (_, k) => {
        for (const E of b)
          if (Math.hypot(E.x - _, E.z - k) < r.spacing) return !0;
        return y.densityAt(_, k) > .4 ? !0 : (u.cellAt(_, k, w), !l.judgeCell(w.face, w.i, w.j))
      }), !d.length) return this.bad = !0, p;
    const v = i.build,
      x = this.dash(s),
      T = [];
    for (const _ of d) {
      const k = h.nearest(_.x, _.z),
        E = k.point && k.far < r.frontage ? Math.atan2(k.point[1] - _.z, k.point[0] - _.x) : ct(xe(_.seed, 3)) * Math.PI * 2;
      this.stead(_.x, _.z, jt, _.seed, E, v), k.point && k.far <= n.settings.trackReach && k.far >= 8 && this.ghosts.path([
        [_.x, _.z],
        [k.point[0], k.point[1]]
      ], this.tone(i.road, i.secondary), {
        dash: x,
        step: 10
      }), this.joinFrom(_.x, _.z, T, void 0, x), T.push({
        x: _.x,
        z: _.z
      })
    }
    return p
  }
  stead(e, t, s, n, i, r) {
    const o = this.ghosts,
      h = this.settings,
      l = s * Dt;
    o.disc(e, t, l, this.wash(r, h.ghostFill), {
      rings: 2,
      segments: 36
    }), o.circle(e, t, l, this.tone(r, .95), {
      segments: 48
    }), this.corners(e, t, s, this.tone(r, h.secondary * .5)), o.house(e, t, 9, 7, i, this.tone(r, 1), 3, 2.6);
    const u = i + 1.9 + ct(xe(n, 5)) * .8;
    o.house(e + Math.cos(u) * 15, t + Math.sin(u) * 15, 4.5, 3.6, i + Math.PI / 2, this.tone(r, .85), 2.3, 1.5)
  }
  corners(e, t, s, n) {
    const i = s / 2,
      r = s * .12;
    for (const o of [-1, 1])
      for (const h of [-1, 1]) {
        const l = e + o * i,
          u = t + h * i;
        this.ghosts.path([
          [l - o * r, u],
          [l, u],
          [l, u - h * r]
        ], n, {
          step: 12
        })
      }
  }
  joinFrom(e, t, s, n, i, r) {
    const o = this.scene;
    if (!o.settings.autoJoin) return;
    const h = (b, y) => ({
      id: 0,
      kind: "homestead",
      x: b,
      z: y,
      steads: [],
      joined: new Set
    });
    let l = null,
      u = o.settings.joinReach;
    for (const b of this.inside.groups()) {
      if (b.id === r || n != null && n.has(b.id)) continue;
      const y = Math.hypot(b.x - e, b.z - t);
      y < u && y > 120 && (u = y, l = b)
    }
    for (const b of s) {
      const y = Math.hypot(b.x - e, b.z - t);
      y < u && y > 120 && (u = y, l = h(b.x, b.z))
    }
    if (!l) return;
    const c = {
        nearest: this.nearest,
        settings: o.settings
      },
      d = h(e, t),
      p = nt(c, d, l),
      f = nt(c, l, d);
    Li(o.roads.lines(), p, f) || this.ghosts.path([p, f], this.tone(this.settings.road, this.settings.secondary), {
      dash: i,
      step: 20
    })
  }
  end(e, t) {
    const s = this.scene.roads.nearest(e, t);
    return s.point && s.far < 160 ? s.point : [e, t]
  }
  hamlet(e, t, s) {
    const n = this.scene,
      i = this.settings,
      r = this.hamletHomes(e, t),
      o = this.dash(s);
    if (r.length < 2) {
      this.bad = !0;
      for (const [c, d] of r) this.ghosts.circle(c, d, 150 * Dt, this.tone(i.bad, .9));
      return "No room for a hamlet here"
    }
    const h = xe(n.board.land.planet.spec.seed, Math.round(e), Math.round(t), 5),
      [l, u] = r[0];
    return r.forEach(([c, d], p) => {
      const f = p === 0 ? ct(xe(h, 9)) * Math.PI * 2 : Math.atan2(u - d, l - c);
      this.stead(c, d, 150, xe(h, p), f, i.build), p > 0 && this.ghosts.path([
        [l, u],
        [c, d]
      ], this.tone(i.road, i.secondary), {
        dash: o,
        step: 10
      })
    }), this.joinFrom(e, t, [], void 0, o), null
  }
  hamletHomes(e, t) {
    const s = this.scene,
      n = s.board,
      i = s.judge,
      r = xe(n.land.planet.spec.seed, Math.round(e), Math.round(t), 5),
      {
        hamletFewest: o,
        hamletMost: h,
        hamletApart: l
      } = s.settings,
      u = o + r % (h - o + 1),
      c = [],
      d = l;
    for (let p = 0; p < 40 && c.length < u; p++) {
      const f = r % 628 / 100 + p * 2.39996,
        b = p === 0 ? 0 : d * (.8 + p % 3 * .35),
        y = e + Math.cos(f) * b,
        w = t + Math.sin(f) * b;
      if (c.some(([x, T]) => Math.hypot(x - y, T - w) < d * .93) || this.inside.builtNear(y, w, 60)) continue;
      const v = n.cellAt(y, w);
      i.judgeCell(v.face, v.i, v.j) && c.push([y, w])
    }
    return c
  }
  fields(e, t, s) {
    const n = this.scene,
      i = this.settings,
      r = this.ghosts,
      o = n.farmland(e, t);
    this.bad = !o.plots.length;
    const h = i.build;
    for (const u of o.plots) this.plot(u, h, i.ghostFill * .8);
    const l = o.hut;
    return l && (r.polygon(l.yard, this.wash(h, i.ghostFill * .5)), r.house(l.x, l.z, 5, 4, l.angle, this.tone(h, 1), 2.4, 1.6)), o.plots.length && !o.from && this.joinFrom((l == null ? void 0 : l.x) ?? e, (l == null ? void 0 : l.z) ?? t, [], void 0, this.dash(s)), o.note
  }
  plot(e, t, s) {
    const n = this.ghosts,
      i = this.settings;
    n.polygon(e.outline, this.wash(t, s)), n.path(e.outline, this.tone(t, .75), {
      closed: !0,
      step: 16
    });
    const [r, o, h, l] = e.outline, u = Math.abs(Math.sin(e.rows - Math.atan2(o[1] - r[1], o[0] - r[0]))) < .5, c = (d, p, f) => [d[0] + (p[0] - d[0]) * f, d[1] + (p[1] - d[1]) * f];
    for (const d of [.25, .5, .75]) n.path(u ? [c(r, l, d), c(o, h, d)] : [c(r, o, d), c(l, h, d)], this.tone(t, i.secondary * .5), {
      step: 16
    })
  }
  settlement(e, t, s, n) {
    var S;
    const i = this.scene,
      r = this.settings,
      o = i.towns,
      h = i.steads,
      l = [];
    for (const M of h.steads.values()) M.going || l.push(h.house(M));
    const u = performance.now(),
      c = new $i({
        patch: i.board,
        roads: i.roads,
        towns: o,
        settings: i.settings,
        groups: this.inside.groups(),
        houses: l
      }),
      d = Wn(c, n, e, t, !0);
    this.cost = performance.now() - u;
    const p = this.ghosts,
      f = this.dash(s),
      b = r.bad;
    if (d.why) return this.bad = !0, d.through && p.path3(d.through.points, d.through.heights, this.tone(b, .6)), d.plan && p.circle(d.plan.at[0], d.plan.at[1], 12, this.tone(b, .9), {
      dash: f
    }), d.why;
    const y = o.last,
      w = new Set(y == null ? void 0 : y.lots.map(M => M.key)),
      v = new Set(y == null ? void 0 : y.squares.map(M => M.key)),
      x = c.last,
      T = ((S = d.plan) == null ? void 0 : S.key) ?? "\0";
    for (const M of c.made())
      if (M.kind === "road" && M.way) {
        const L = M.way !== d.through;
        p.path3(M.way.points, M.way.heights, this.tone(r.road, L ? r.secondary : .95))
      } else M.name.startsWith(T) ? p.path(M.points, this.tone(r.road, .95), {
        step: 12
      }) : p.path(M.points, this.tone(r.road, r.secondary), {
        dash: f,
        step: 10
      });
    this.rehearsed = {
      at: d.at,
      lots: ((x == null ? void 0 : x.lots) ?? []).filter(M => !w.has(M.key)).map(M => M.key),
      squares: ((x == null ? void 0 : x.squares) ?? []).filter(M => !v.has(M.key)).map(M => M.key),
      roads: c.made().map(M => M.name),
      farms: c.farms.map(M => M.at)
    };
    for (const M of c.farms) this.farmland(M.at[0], M.at[1], M.metres, r.build);
    let _ = 0;
    for (const M of (x == null ? void 0 : x.squares) ?? []) v.has(M.key) || (_++, this.square(M, s));
    for (const M of (x == null ? void 0 : x.lots) ?? []) w.has(M.key) || (_++, this.lot(M, s));
    const k = this.unbuilt(c, d, s);
    if (_) return null;
    this.bad = !0;
    const E = [...k.entries()].sort((M, L) => L[1] - M[1])[0];
    return E ? `No room for lots: ${E[0]}` : "Built up as far as it goes here"
  }
  lot(e, t) {
    const s = this.ghosts,
      n = this.settings,
      i = this.useColour(e.use);
    e.frontage / t > 8 && s.path(Ie.corners(e.plot[0], e.plot[1], e.frontage - .6, e.depth, e.angle), this.tone(i, n.secondary * .35), {
      closed: !0,
      step: 10
    }), At(e).forEach((o, h) => {
      s.polygon(Ie.corners(o.at[0], o.at[1], o.width, o.depth, o.angle), this.wash(i, n.ghostFill * (h ? 1 : 1.5))), s.house(o.at[0], o.at[1], o.width, o.depth, o.angle, this.tone(i, h ? .75 : 1), o.wall, o.roof.rise)
    });
    const r = e.garden;
    if (r && r.width / t > 4) {
      const o = Math.cos(r.angle),
        h = Math.sin(r.angle);
      for (let l = -1; l <= 1; l++) {
        const u = l * r.width / 3,
          c = r.depth / 2 - .6;
        s.path([
          [r.at[0] - c * o - u * h, r.at[1] - c * h + u * o],
          [r.at[0] + c * o - u * h, r.at[1] + c * h + u * o]
        ], this.tone(n.woods, n.secondary * .8), {
          step: 6
        })
      }
    }
    for (const o of e.trees) s.circle(o.at[0], o.at[1], o.crown, this.tone(n.woods, n.secondary), {
      segments: 10
    })
  }
  square(e, t) {
    const s = this.ghosts,
      n = this.settings,
      i = e.kind === "junction" ? n.town : n.civic;
    s.circle(e.at[0], e.at[1], e.radius, this.tone(i, .85), {
      dash: this.dash(t)
    });
    for (const r of e.stalls) s.house(r.at[0], r.at[1], r.width, r.depth, r.angle, this.tone(n.shop, .95), r.wall, r.roof.rise);
    for (const r of e.marks) {
      if (r.plan === "round" && r.roof.form === "none") {
        s.circle(r.at[0], r.at[1], r.width / 2 + .3, this.tone(i, 1), {
          segments: 14
        });
        continue
      }
      s.polygon(Ie.corners(r.at[0], r.at[1], r.width, r.depth, r.angle), this.wash(i, n.ghostFill * 1.5)), s.house(r.at[0], r.at[1], r.width, r.depth, r.angle, this.tone(i, 1), r.wall, r.roof.rise)
    }
    for (const r of e.trees) s.circle(r.at[0], r.at[1], r.crown, this.tone(n.woods, .8), {
      segments: 20
    })
  }
  farmland(e, t, s, n) {
    const i = this.ghosts,
      r = this.settings,
      o = s / 2;
    i.path([
      [e - o, t - o],
      [e + o, t - o],
      [e + o, t + o],
      [e - o, t + o]
    ], this.tone(n, .85), {
      closed: !0,
      step: 16
    });
    const h = 6,
      l = 3,
      u = 2,
      c = (s - h * (l + 1)) / l,
      d = (s - h * (u + 1)) / u;
    for (let p = 0; p < l; p++)
      for (let f = 0; f < u; f++) {
        const b = e - o + h + p * (c + h),
          y = t - o + h + f * (d + h),
          w = [
            [b, y],
            [b + c, y],
            [b + c, y + d],
            [b, y + d]
          ];
        i.polygon(w, this.wash(n, r.ghostFill * .6));
        for (let v = 1; v < 4; v++) {
          const x = b + c * v / 4;
          i.path([
            [x, y + 3],
            [x, y + d - 3]
          ], this.tone(n, r.secondary * .45), {
            step: 16
          })
        }
      }
  }
  useColour(e) {
    const t = this.settings;
    switch (e) {
      case "shop":
        return t.shop;
      case "inn":
      case "civic":
        return t.civic;
      case "work":
      case "store":
      case "mill":
        return t.work;
      default:
        return t.town
    }
  }
  unbuilt(e, t, s) {
    const n = this.scene,
      i = this.settings,
      r = n.towns,
      o = n.board,
      h = r.settings,
      l = o.land.planet.spec.seed,
      u = Math.max(2, 2.4 * s),
      c = h.front / s > 7,
      d = new Map,
      p = n.steads,
      f = t.reach;
    for (const b of e.streets()) {
      if (!b.points.some(([w, v]) => Math.hypot(w - t.at[0], v - t.at[1]) < f + 20)) continue;
      const y = b.name ? Ei(b.name) : b.id;
      ji(b.points, h.front).forEach(({
        at: w,
        dir: v
      }, x) => {
        const T = x + (b.first ?? 0);
        if (!(Math.hypot(w[0] - t.at[0], w[1] - t.at[1]) > f))
          for (const _ of [-1, 1]) {
            const k = h.thresholdLow + ct(xe(l, y, T, _)) * h.thresholdSpread;
            if (Ai(e.density, o.size, w[0], w[1]) < k || r.densityAt(w[0], w[1]) >= k) continue;
            const S = b.half + h.setback + 4.5,
              M = w[0] - v[1] * _ * S,
              L = w[1] + v[0] * _ * S;
            if (e.free(M, L)) continue;
            c && this.ghosts.cross(M, L, u, this.tone(i.bad, .75));
            const A = this.lotWhy(M, L, p);
            d.set(A, (d.get(A) ?? 0) + 1)
          }
      })
    }
    return d
  }
  lotWhy(e, t, s) {
    const n = this.scene.board;
    if (e < 20 || t < 20 || e > n.size - 20 || t > n.size - 20) return "the board’s edge";
    for (const o of s.steads.values()) {
      if (o.going) continue;
      const h = (o.metres ?? jt) * .42;
      if (Math.hypot(o.x - e, o.z - t) < h) return "a homestead’s land"
    }
    const i = 6;
    return Math.hypot(n.landHeightAt(e + i, t) - n.landHeightAt(e - i, t), n.landHeightAt(e, t + i) - n.landHeightAt(e, t - i)) / (2 * i) > .25 ? "too steep" : "wet ground or rock"
  }
  remember(e, t) {
    if (this.routes.size > 48) {
      const s = this.routes.keys().next().value;
      s !== void 0 && this.routes.delete(s)
    }
    this.routes.set(e, t)
  }
  plan(e, t) {
    const s = this.scene.roads,
      n = s.ways(e, t);
    return !n.length && !s.way(e, t) ? null : {
      points: n.flatMap(i => i.points),
      heights: n.flatMap(i => i.heights),
      pieces: n.map(i => ({
        points: i.points,
        heights: i.heights
      }))
    }
  }
  drawWay(e, t) {
    for (const s of e.pieces ?? [e]) this.ghosts.path3(s.points, s.heights, t)
  }
  road(e) {
    const t = this.settings,
      s = this.inside.drawing();
    if (!s || s.length < 2) {
      this.drawn = {
        length: 0,
        time: -1 / 0,
        way: null
      };
      return
    }
    const n = this.ghosts,
      i = this.dash(e);
    s.length !== this.drawn.length && this.clock - this.drawn.time >= t.routeEvery ? this.drawn = {
      length: s.length,
      time: this.clock,
      way: this.plan(s, "road")
    } : s.length !== this.drawn.length && (this.last.key = "");
    const r = this.drawn.way;
    n.path(s, this.tone(r ? t.road : t.bad, t.secondary * .7), {
      dash: i,
      step: 10
    }), r ? this.drawWay(r, this.tone(t.road, 1)) : this.bad = !0
  }
  connect(e, t, s) {
    const n = this.settings,
      i = this.inside.connectFrom();
    let r = null,
      o = 260;
    for (const c of this.inside.groups()) {
      const d = Math.hypot(c.x - e, c.z - t);
      d < o && (o = d, r = c)
    }
    const h = this.dash(s);
    if (i && this.highlight(i, n.road, h), r && r.id !== (i == null ? void 0 : i.id) && this.highlight(r, n.build, h), !i) return;
    const l = {
      nearest: this.nearest,
      settings: this.scene.settings
    };
    let u = this.end(i.x, i.z);
    if (r && r.id !== i.id) {
      u = nt(l, i, r);
      const c = nt(l, r, i),
        d = `c${i.id}-${r.id}`;
      let p = this.routes.get(d);
      if (p === void 0 && (p = this.plan([u, c], "road"), this.remember(d, p)), p) {
        this.drawWay(p, this.tone(n.road, 1));
        return
      }
      this.bad = !0
    }
    this.ghosts.path([u, [e, t]], this.tone(this.bad ? n.bad : n.road, n.secondary), {
      dash: h,
      step: 20
    })
  }
  highlight(e, t, s) {
    var h, l, u;
    const n = this.scene,
      i = this.settings,
      r = this.ghosts;
    if (e.kind === "village" || e.kind === "town") {
      const c = e.reach ?? (e.kind === "town" ? n.settings.townReach : n.settings.villageReach);
      r.circle(e.x, e.z, c, this.tone(t, .9), {
        dash: s
      });
      for (const d of ((l = (h = n.towns) == null ? void 0 : h.last) == null ? void 0 : l.lots) ?? [])
        if (!(Math.hypot(d.at[0] - e.x, d.at[1] - e.z) > c))
          for (const p of At(d)) r.house(p.at[0], p.at[1], p.width, p.depth, p.angle, this.tone(t, .8), p.wall, p.roof.rise);
      return
    }
    let o = 0;
    for (const c of e.steads) {
      const d = (u = n.steads) == null ? void 0 : u.steads.get(c);
      !d || d.going || (this.standing(d, t, !0), o = Math.max(o, Math.hypot(d.x - e.x, d.z - e.z)))
    }
    e.steads.length > 1 && r.circle(e.x, e.z, o + 60, this.tone(t, i.secondary), {
      dash: s
    })
  }
  standing(e, t, s) {
    const n = this.ghosts,
      i = this.settings,
      r = e.metres ?? jt,
      o = e.plan;
    if (e.plots) {
      for (const u of e.plots) this.plot(u, t, i.ghostFill * .6);
      return
    }
    if (!o) {
      n.circle(e.x, e.z, r * Dt, this.tone(t, .9));
      return
    }
    const h = (u, c) => [e.x + u - r / 2, e.z + c - r / 2],
      l = o.clearing.outline.map(([u, c]) => h(u, c));
    if (n.polygon(l, this.wash(t, i.ghostFill)), n.path(l, this.tone(t, .95), {
        closed: !0,
        step: 12
      }), !!s)
      for (const u of o.buildings) {
        const [c, d] = h(u.at[0], u.at[1]);
        n.house(c, d, u.width, u.depth, u.angle, this.tone(t, .85), u.wall, u.roof.rise)
      }
  }
  erase(e, t, s) {
    const n = this.scene,
      i = this.settings,
      r = this.ghosts,
      o = n.reach("erase"),
      h = i.erase;
    for (const p of n.steads.near(e, t, o)) p.plots || this.standing(p, h, !0);
    for (const p of Ni(n.steads, e, t, o)) this.plot(p, h, i.ghostFill * .6);
    for (const p of n.roads.near(e, t, o)) r.path3(p.points, p.heights, this.tone(h, .95));
    const l = n.towns,
      u = l.last;
    if (!u) return;
    const c = l.settings,
      d = (p, f) => {
        const b = Math.hypot(p - e, f - t) / o;
        return b >= 1 ? 1 / 0 : l.densityAt(p, f) * b * b
      };
    for (const p of u.lots) {
      const f = d(p.front[0], p.front[1]);
      if (!(f === 1 / 0 || f >= p.threshold))
        for (const b of At(p)) r.house(b.at[0], b.at[1], b.width, b.depth, b.angle, this.tone(h, .9), b.wall, b.roof.rise)
    }
    for (const p of u.squares) d(p.at[0], p.at[1]) >= c.squareFrom || r.circle(p.at[0], p.at[1], p.radius, this.tone(h, .85), {
      dash: this.dash(s)
    })
  }
  badGround(e, t, s, n) {
    const i = this.settings;
    if (i.badFill <= 0) return;
    const r = Math.min(40, Math.max(8, 2 ** Math.round(Math.log2(s / 10)))),
      o = Math.floor((e - s) / r) * r,
      h = Math.floor((t - s) / r) * r,
      l = Math.ceil((e + s - o) / r),
      u = Math.ceil((t + s - h) / r),
      c = new Float32Array((l + 1) * (u + 1));
    let d = !1;
    for (let p = 0; p <= u; p++)
      for (let f = 0; f <= l; f++) {
        const b = o + f * r,
          y = h + p * r,
          w = Math.hypot(b - e, y - t);
        if (w > s || !n(b, y)) continue;
        const v = Math.min(1, (s - w) / r);
        c[p * (l + 1) + f] = i.badFill * v, d = !0
      }
    d && this.ghosts.grid(o, h, r, l, u, c, this.wash(i.bad, i.badFill), !0)
  }
  dispose() {
    this.ghosts.dispose(), this.live.dispose(), this.look.dispose()
  }
}
const gn = {
  homestead: [900, 1800],
  hamlet: [1400, 2600],
  village: [2400, 4200],
  town: [4e3, 7e3]
};
class pr {
  constructor(e) {
    g(this, "shown", !0);
    g(this, "reach", 1);
    g(this, "root");
    g(this, "items", new Map);
    g(this, "canvas");
    g(this, "v", new K);
    var t;
    this.canvas = e.canvas, this.root = document.createElement("div"), this.root.className = "hs-labels", (t = e.canvas.parentElement) == null || t.appendChild(this.root)
  }
  update(e, t) {
    const s = new Set,
      n = this.canvas.clientWidth,
      i = this.canvas.clientHeight;
    for (const r of e) {
      s.add(r.id);
      let o = this.items.get(r.id);
      o || (o = document.createElement("div"), o.className = `hs-label hs-label--${r.kind}`, this.root.appendChild(o), this.items.set(r.id, o)), o.textContent !== r.name && (o.textContent = r.name);
      const h = this.v.set(r.x, r.y + 30, r.z),
        l = h.distanceTo(t.position);
      h.project(t);
      const [u, c] = gn[r.kind] ?? gn.homestead, d = this.shown && h.z < 1 ? 1 - gr(u * this.reach, c * this.reach, l) : 0;
      o.style.opacity = d.toFixed(3), o.style.transform = `translate(${(h.x+1)/2*n}px, ${(1-h.y)/2*i}px) translate(-50%, -100%)`
    }
    for (const [r, o] of this.items) s.has(r) || (o.remove(), this.items.delete(r))
  }
  dispose() {
    this.root.remove()
  }
}

function gr(a, e, t) {
  const s = Math.min(1, Math.max(0, (t - a) / (e - a)));
  return s * s * (3 - 2 * s)
}
const wr = ["look", "rotate", "road", "homestead", "hamlet", "fields", "village", "town", "woods", "connect", "erase"],
  wn = {
    look: "look",
    rotate: "look",
    road: "road",
    connect: "road",
    homestead: "homesteads",
    hamlet: "homesteads",
    fields: "homesteads",
    village: "town",
    town: "town",
    woods: "forest",
    erase: "erase"
  };
class br extends Ri {
  constructor(t, s) {
    super(t, s);
    g(this, "brush", null);
    g(this, "controls");
    g(this, "ghosts");
    g(this, "tool", "look");
    g(this, "instruments");
    g(this, "film");
    g(this, "history", new oo);
    g(this, "labels");
    g(this, "lastSpeed", 1);
    g(this, "sizing", {
      until: 0,
      at: null
    });
    g(this, "spaceHeld", !1);
    g(this, "altHeld", !1);
    g(this, "connectFrom", null);
    g(this, "hover", null);
    g(this, "stroke", null);
    g(this, "drawing", null);
    g(this, "instrumentsHeld", !0);
    g(this, "photo", !1);
    this.controls = new Ci({
      canvas: t.canvas,
      camera: () => this.camera,
      looking: () => this.tool === "look" || this.spaceHeld,
      rotating: () => this.tool === "rotate" && !this.spaceHeld,
      pixelRatio: () => t.renderer.getPixelRatio()
    }), t.scene.add(this.controls.gizmo.group), this.labels = new pr(t), this.ghosts = new mr(this, {
      groups: () => this.groups.values(),
      connectFrom: () => this.connectFrom,
      drawing: () => this.drawing,
      builtNear: (n, i, r) => this.builtNear(n, i, r),
      pressing: () => !!this.stroke || !!this.drawing
    }), t.scene.add(this.ghosts.group), this.instruments = new dr(t, this), t.scene.add(this.instruments.group), this.film = new io(this, t.canvas.parentElement), this.listen()
  }
  steer(t) {
    this.film.update(t), !this.held && !this.film.playing && this.controls.update(t)
  }
  drawn(t) {
    this.showBrush(t), this.labels.update(this.labelled(), this.stage.camera), this.instruments.update(t), this.held && (this.ghosts.group.visible = !1, this.controls.gizmo.group.visible = !1, this.brush && (this.brush.ring.visible = !1), this.instrumentsHeld && (this.instruments.group.visible = !1))
  }
  boardShown() {
    const {
      steads: t,
      roads: s,
      towns: n,
      judge: i,
      board: r
    } = this;
    if (!t || !s || !n || !i || !r) return;
    this.history.watch({
      steads: t,
      roads: s,
      towns: n,
      land: r.land,
      face: r.spec.face,
      addGroup: h => {
        const l = h;
        this.groups.set(l.id, l)
      },
      removeGroup: h => this.groups.delete(h.id),
      describe: h => {
        const l = h;
        return {
          kind: l.kind,
          name: this.nameOf(l)
        }
      }
    });
    const o = new eo(r);
    this.brush && (this.stage.scene.remove(this.brush.ring), o.radius = this.brush.radius, o.spacing = this.brush.spacing, o.frontage = this.brush.frontage, o.style = this.brush.style, this.brush.dispose()), o.setTool(wn[this.tool]), this.brush = o, this.stage.scene.add(o.ring), this.instruments.boardShown()
  }
  grouped(t, s = !1) {
    this.history.grouped(t, s)
  }
  hold(t) {
    var s, n;
    t !== this.held && (this.held = t, t ? ((s = this.camera) == null || s.catch(), this.stroke = null, this.drawing = null, (n = this.roads) == null || n.preview(null)) : this.instrumentsHeld = !0, document.documentElement.classList.toggle("hs-tracing", t), this.events.onChange())
  }
  setPhoto(t) {
    this.photo = t, document.documentElement.classList.toggle("hs-photo", t), this.events.onChange()
  }
  setTool(t) {
    this.tool = t, this.connectFrom = null, this.brush && (this.brush.setTool(wn[t]), this.brush.note = null), this.events.onChange()
  }
  reach(t = this.tool) {
    var n;
    const s = ((n = this.brush) == null ? void 0 : n.radius) ?? 160;
    switch (t) {
      case "hamlet":
        return 180;
      case "village":
        return this.settings.villageReach;
      case "town":
        return this.settings.townReach;
      case "fields":
        return this.settings.fieldsReach;
      case "connect":
      case "road":
        return 18;
      case "woods":
        return this.settings.woodsReach;
      case "erase":
        return this.settings.eraseReach;
      default:
        return s
    }
  }
  dab(t, s, n) {
    var p, f, b;
    const {
      brush: i,
      steads: r,
      judge: o,
      roads: h,
      towns: l,
      forest: u,
      board: c
    } = this;
    if (!i || !r || !o || !h || !l || !u || !c) return;
    const d = (y, w) => this.builtNear(y, w, 60);
    switch (this.tool) {
      case "homestead": {
        const y = i.homesteads(t, s, o, r, h, d);
        for (const w of y) {
          const v = this.group("homestead", w.x, w.z),
            x = r.add({
              ...w,
              set: v.id
            });
          v.steads.push(x.id), this.joinNearest(v)
        }
        break
      }
      case "hamlet": {
        n && (i.note = this.hamlet(t, s));
        break
      }
      case "fields": {
        const y = this.farmland(t, s);
        if (i.note = y.note, !y.plots.length) break;
        const w = (p = y.from) == null ? void 0 : p.set;
        let v = w === void 0 ? void 0 : this.groups.get(w);
        const x = !v;
        v ?? (v = this.group("fields", ((f = y.hut) == null ? void 0 : f.x) ?? t, ((b = y.hut) == null ? void 0 : b.z) ?? s));
        const T = Fi(c.land.planet.spec.seed, Math.round(t), Math.round(s), 11);
        for (const _ of Pi(y, T, v.id)) v.steads.push(r.add(_).id);
        x && this.joinNearest(v);
        break
      }
      case "village":
      case "town": {
        const y = this.engine();
        if (!y) break;
        const w = Wn(y, this.tool, t, s, n);
        n && (i.note = w.why);
        break
      }
      case "woods": {
        Ds(c, t, s, this.reach(), this.altHeld ? -.4 : .4), this.altHeld || u.plant(t, s, this.reach());
        break
      }
      case "erase": {
        const y = this.reach();
        this.settings.eraseFells && Ds(c, t, s, y, -1, !0), zi(r, t, s, y);
        for (const w of r.near(t, s, y)) w.plots || r.remove(w.id);
        for (const w of h.near(t, s, y)) h.remove(w.id);
        l.paint(t, s, y, 0);
        for (const [w, v] of this.groups) Math.hypot(v.x - t, v.z - s) < y && (this.groups.delete(w), this.history.grouped(v, !0));
        break
      }
    }
    this.events.onChange()
  }
  showBrush(t) {
    var h;
    const s = this.brush;
    if (!s) return;
    s.show(null, 0);
    const n = this.hover,
      i = !Qe.includes(this.tool) && !this.spaceHeld && !this.controls.busy;
    let r = n && i ? this.pick(n.x, n.y) : null;
    !r && i && performance.now() < this.sizing.until && (r = ((h = this.camera) == null ? void 0 : h.groundAt(0, 0)) ?? null), this.sizing.at = r;
    const o = s.note;
    this.ghosts.update(t, r), s.note !== o && this.events.onChange()
  }
  pick(t, s) {
    const n = this.camera;
    if (!n) return null;
    const i = this.stage.canvas.getBoundingClientRect();
    return n.groundAt((t - i.left) / i.width * 2 - 1, -((s - i.top) / i.height) * 2 + 1)
  }
  screenshot() {
    var n;
    const t = ((n = this.board) == null ? void 0 : n.land.planet.spec.seed) ?? 0,
      s = this.stage.onFrame(() => {
        s(), queueMicrotask(() => {
          const i = document.createElement("a");
          i.download = `patch-of-earth-${t}.png`, i.href = this.stage.canvas.toDataURL("image/png"), i.click()
        })
      })
  }
  listen() {
    const t = this.stage.canvas,
      s = new Map,
      n = c => c.button === 0 && !this.spaceHeld && !c.shiftKey && !Qe.includes(this.tool),
      i = c => {
        if (t.setPointerCapture(c.pointerId), this.instruments.press(c) || this.controls.press(c)) return;
        const d = n(c);
        if (!d || (s.set(c.pointerId, {
            x: c.clientX,
            y: c.clientY,
            tool: d
          }), s.size > 1)) return;
        const p = this.pick(c.clientX, c.clientY);
        this.stroke = p, p && (this.history.begin(this.tool === "woods" && this.altHeld ? "fell" : this.tool), this.tool === "road" ? this.drawing = [
          [p.x, p.z]
        ] : this.tool === "connect" ? this.pickToConnect(p.x, p.z) : this.dab(p.x, p.z, !0))
      },
      r = c => {
        var p;
        if (this.hover = {
            x: c.clientX,
            y: c.clientY
          }, this.altHeld = c.altKey, this.instruments.move(c) || this.controls.move(c)) return;
        const d = s.get(c.pointerId);
        if (!(!d || !this.camera) && (d.x = c.clientX, d.y = c.clientY, d.tool)) {
          const f = this.pick(c.clientX, c.clientY);
          if (!f) return;
          if (this.tool === "road") {
            const y = this.drawing;
            if (!y) return;
            const w = y[y.length - 1];
            Math.hypot(f.x - w[0], f.z - w[1]) > 12 && (y.push([f.x, f.z]), (p = this.roads) == null || p.preview(y));
            return
          }
          if (this.tool === "connect") return;
          const b = Math.max(20, this.reach() / 3);
          (!this.stroke || Math.hypot(this.stroke.x - f.x, this.stroke.z - f.z) > b) && (this.stroke = f, this.dab(f.x, f.z, !1));
          return
        }
      },
      o = c => {
        var d;
        if (!this.instruments.release(c) && (this.controls.release(c), !!s.delete(c.pointerId))) {
          if (this.stroke = null, this.drawing) {
            const p = this.drawing;
            this.drawing = null, (d = this.roads) == null || d.preview(null), p.length > 1 && this.layRoad(p)
          }
          this.history.end(), this.events.onChange()
        }
      },
      h = () => {
        this.hover = null, this.controls.leave()
      },
      l = c => c.preventDefault(),
      u = c => {
        if (c.code === "Space") {
          this.spaceHeld = c.type === "keydown";
          const d = c.target;
          d instanceof HTMLInputElement || d instanceof HTMLTextAreaElement || c.preventDefault()
        }
        if (this.altHeld = c.altKey, c.type === "keydown" && (c.metaKey || c.ctrlKey) && !this.held) {
          const d = c.key.toLowerCase();
          (d === "z" || d === "y") && (c.preventDefault(), d === "y" || c.shiftKey ? this.redo() : this.undo())
        }
      };
    t.addEventListener("pointerdown", i), t.addEventListener("pointermove", r), t.addEventListener("pointerup", o), t.addEventListener("pointercancel", o), t.addEventListener("pointerleave", h), t.addEventListener("contextmenu", l), window.addEventListener("keydown", u), window.addEventListener("keyup", u), this.stops.push(() => {
      t.removeEventListener("pointerdown", i), t.removeEventListener("pointermove", r), t.removeEventListener("pointerup", o), t.removeEventListener("pointercancel", o), t.removeEventListener("pointerleave", h), t.removeEventListener("contextmenu", l), window.removeEventListener("keydown", u), window.removeEventListener("keyup", u)
    })
  }
  goTo(t) {
    this.history.goTo(t), this.events.onChange()
  }
  undo() {
    this.history.undo(), this.events.onChange()
  }
  redo() {
    this.history.redo(), this.events.onChange()
  }
  layRoad(t) {
    var s, n;
    if (this.roads) {
      this.roads.addAll(t, "road");
      for (const i of ((s = this.steads) == null ? void 0 : s.steads.values()) ?? []) this.trackFor(i);
      (n = this.towns) == null || n.layout(), this.events.onChange()
    }
  }
  pickToConnect(t, s) {
    const n = this.brush,
      i = this.nearGroup(t, s, 260);
    i ? this.connectFrom ? i.id !== this.connectFrom.id && (this.connect(this.connectFrom, i), this.connectFrom = null, n && (n.note = null)) : (this.connectFrom = i, n && (n.note = "Now pick where it goes to")) : n && (n.note = "Pick a homestead, a hamlet, a village or a town"), this.events.onChange()
  }
  dispose() {
    var t;
    this.labels.dispose(), this.film.dispose(), this.instruments.dispose(), document.documentElement.classList.remove("hs-photo"), this.controls.dispose(), (t = this.brush) == null || t.dispose(), this.ghosts.dispose(), super.dispose()
  }
}
const le = {
    homestead: {
      min: 40,
      max: 800,
      name: "Homestead"
    },
    fields: {
      min: 30,
      max: 600,
      name: "Fields"
    },
    village: {
      min: 80,
      max: 800,
      name: "Village"
    },
    town: {
      min: 80,
      max: 1e3,
      name: "Town"
    },
    woods: {
      min: 20,
      max: 800,
      name: "Forest"
    },
    erase: {
      min: 15,
      max: 600,
      name: "Erase"
    }
  },
  yt = 1.25,
  yr = 900,
  vr = 1.07,
  Te = a => Object.prototype.hasOwnProperty.call(le, a);

function vt(a) {
  return a < 100 ? Math.round(a) : a < 300 ? Math.round(a / 5) * 5 : Math.round(a / 10) * 10
}
const oa = (a, e) => Math.min(le[a].max, Math.max(le[a].min, e)),
  hs = oa,
  Je = (a, e) => a.reach(e);

function bn(a, e, t) {
  const s = vt(hs(e, t)),
    n = a.settings;
  switch (e) {
    case "homestead":
      a.brush && (a.brush.radius = s);
      break;
    case "fields":
      n.fieldsReach = s;
      break;
    case "village":
      n.villageReach = s;
      break;
    case "town":
      n.townReach = s;
      break;
    case "woods":
      n.woodsReach = s;
      break;
    case "erase":
      n.eraseReach = s;
      break
  }
  return s
}

function cs(a, e, t) {
  const s = vt(hs(a, e * t));
  return s !== e ? s : vt(hs(a, e + (t > 1 ? 1 : -1) * (e < 100 ? 1 : 5)))
}

function ra(a) {
  const {
    min: e,
    max: t
  } = le[a];
  return Math.max(8, Math.round(Math.log(t / e) / Math.log(vr)))
}

function la(a, e) {
  const {
    min: t,
    max: s
  } = le[a];
  return Math.min(1, Math.max(0, Math.log(e / t) / Math.log(s / t)))
}

function xr(a, e) {
  const {
    min: t,
    max: s
  } = le[a];
  return t * Math.pow(s / t, e / ra(a))
}

function xt(a) {
  return a >= 1e3 ? `${(a/1e3).toFixed(1)} km` : `${Math.round(a)} m`
}

function ds(a) {
  const e = Math.PI * a * a / 1e4;
  return e < 10 ? `${e.toFixed(1)} ha` : e < 100 ? `${Math.round(e)} ha` : `${(e/100).toFixed(1)} km²`
}

function we(a, e = "brief") {
  const t = a.sizing;
  e === "hold" ? t.until = 1 / 0 : (e === "release" || t.until !== 1 / 0) && (t.until = performance.now() + yr)
}

function ha(a, e, t = !1) {
  const s = a.ghosts.settings;
  switch (e) {
    case "village":
    case "town":
      return s.town;
    case "woods":
      return t ? s.fell : s.woods;
    case "erase":
      return s.erase;
    default:
      return s.build
  }
}

function kr(a, e) {
  const t = e.settings,
    s = r => ({
      min: le[r].min,
      max: le[r].max,
      step: 1
    }),
    n = r => () => {
      e.tool === r && we(e)
    },
    i = a.section("build", "Brush sizes", !0);
  e.brush && i.bind(e.brush, "radius", {
    label: "homesteads",
    id: "homesteads.brush-size",
    range: s("homestead"),
    doc: "How far round (m) the Homestead brush reaches ([ and ], or Alt and scroll).",
    change: n("homestead")
  }), i.bind(t, "fieldsReach", {
    label: "fields",
    range: s("fields"),
    doc: "How far round (m) the Fields brush lays plots (each plot whose middle’s in it).",
    change: n("fields")
  }).bind(t, "woodsReach", {
    label: "forest",
    range: s("woods"),
    doc: "How far round (m) the Forest brush plants (or, with Alt, fells).",
    change: n("woods")
  }).bind(t, "eraseReach", {
    label: "eraser",
    range: s("erase"),
    doc: "How far round (m) the eraser takes away what’s built (and the forest, as set under Eraser).",
    change: n("erase")
  })
}
const Mr = typeof navigator < "u" && /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent),
  yn = Mr ? "⌥" : "Alt",
  _r = `Brush size: how far round it reaches
[ and ] · ${yn} and scroll · ${yn} and right-drag on the land`,
  Sr = .0015,
  Tr = .01;

function Lr(a) {
  return a instanceof HTMLInputElement ? !a.closest(".hs-size") : a instanceof HTMLTextAreaElement || a instanceof HTMLSelectElement || a instanceof HTMLElement && a.isContentEditable
}
const $r = a => a >= 1e3 ? `${(a/1e3).toFixed(a%1e3?1:0)}k` : String(a);

function Er({
  scene: a,
  tool: e,
  changed: t
}) {
  const [, s] = j.useState(0), [n, i] = j.useState(!1), r = j.useRef(null), o = j.useRef(t);
  o.current = t;
  const h = j.useRef(0),
    l = j.useCallback(() => {
      s(y => y + 1), h.current || (h.current = window.setTimeout(() => {
        h.current = 0, o.current()
      }, 120))
    }, []);
  j.useEffect(() => () => clearTimeout(h.current), []), j.useEffect(() => {
    if (!a) return;
    const y = a.stage.canvas,
      w = (L, A) => {
        bn(a, L, A), l()
      },
      v = L => {
        if (L.key !== "[" && L.key !== "]" || L.metaKey || L.ctrlKey || L.altKey || Lr(L.target)) return;
        const A = a.tool;
        if (!Te(A)) return;
        L.preventDefault();
        const P = L.key === "]" ? yt : 1 / yt;
        w(A, cs(A, Je(a, A), P)), we(a)
      };
    let x = {
      tool: "",
      m: 0
    };
    const T = L => {
      if (!L.altKey || L.target !== y) return;
      const A = a.tool;
      if (!Te(A) || !a.board) return;
      L.preventDefault(), L.stopPropagation();
      const P = L.deltaMode === 1 ? 16 : L.deltaMode === 2 ? 400 : 1,
        W = (Math.abs(L.deltaY) >= Math.abs(L.deltaX) ? L.deltaY : L.deltaX) * P,
        Y = Je(a, A),
        N = x.tool === A && vt(x.m) === Y ? x.m : Y,
        F = L.ctrlKey ? Tr : Sr;
      x = {
        tool: A,
        m: oa(A, N * Math.exp(-W * F))
      }, w(A, x.m), we(a)
    };
    let _ = null;
    const k = L => {
        if (_ || L.target !== y || !L.altKey) return;
        const A = L.button === 2 || L.button === 0 && L.ctrlKey,
          P = a.tool;
        if (!A || !Te(P) || a.spaceHeld) return;
        const W = a.sizing.at ?? a.pick(L.clientX, L.clientY);
        if (!W) return;
        L.preventDefault(), L.stopPropagation(), y.setPointerCapture(L.pointerId);
        const Y = a.stage.camera,
          F = Y.position.distanceTo(W) * 2 * Math.tan(Y.fov * Math.PI / 360) / Math.max(y.clientHeight, 1);
        _ = {
          id: L.pointerId,
          x: L.clientX,
          px: Je(a, P) / F,
          mpp: F,
          tool: P,
          cursor: y.style.cursor
        }, y.style.cursor = "ew-resize", we(a, "hold")
      },
      E = L => {
        if (!_ || L.pointerId !== _.id) return;
        L.stopPropagation();
        const A = Math.max(1, _.px + L.clientX - _.x);
        w(_.tool, A * _.mpp)
      },
      S = L => {
        !_ || L.pointerId !== _.id || (L.stopPropagation(), y.hasPointerCapture(L.pointerId) && y.releasePointerCapture(L.pointerId), y.style.cursor = _.cursor, _ = null, we(a, "release"))
      },
      M = {
        capture: !0,
        passive: !1
      };
    return window.addEventListener("keydown", v), window.addEventListener("wheel", T, M), window.addEventListener("pointerdown", k, !0), window.addEventListener("pointermove", E, !0), window.addEventListener("pointerup", S, !0), window.addEventListener("pointercancel", S, !0), () => {
      window.removeEventListener("keydown", v), window.removeEventListener("wheel", T, M), window.removeEventListener("pointerdown", k, !0), window.removeEventListener("pointermove", E, !0), window.removeEventListener("pointerup", S, !0), window.removeEventListener("pointercancel", S, !0), _ && (y.style.cursor = _.cursor)
    }
  }, [a, l]);
  const u = Te(e);
  if (j.useEffect(() => {
      u || i(!1)
    }, [u]), j.useEffect(() => {
      if (!n) return;
      const y = v => {
          var x;
          (x = r.current) != null && x.contains(v.target) || i(!1)
        },
        w = v => {
          v.key === "Escape" && i(!1)
        };
      return window.addEventListener("pointerdown", y), window.addEventListener("keydown", w), () => {
        window.removeEventListener("pointerdown", y), window.removeEventListener("keydown", w)
      }
    }, [n]), !a || !Te(e) || !a.brush) return null;
  const c = Je(a, e),
    d = la(e, c),
    p = (y, w = "brief") => {
      bn(a, e, y), we(a, w), l()
    },
    f = m.jsx(jr, {
      scene: a,
      tool: e,
      m: c,
      apply: p
    }),
    b = {
      "--tint": ha(a, e),
      "--t": d
    };
  return m.jsxs("div", {
    className: "hs-size",
    style: b,
    children: [m.jsx("div", {
      className: "hs-size__full",
      children: f
    }), m.jsxs("div", {
      className: "hs-size__chip",
      ref: r,
      children: [m.jsxs("button", {
        type: "button",
        className: `ctl hs-size__open${n?" is-open":""}`,
        "aria-expanded": n,
        "aria-label": `Brush size: ${xt(c)}`,
        onClick: () => i(y => !y),
        children: [m.jsx("svg", {
          viewBox: "0 0 20 20",
          "aria-hidden": "true",
          children: m.jsx("circle", {
            cx: "10",
            cy: "10",
            r: 2.2 + 5.8 * d
          })
        }), m.jsx("span", {
          children: $r(c)
        })]
      }), n && m.jsx("div", {
        className: "hs-size__pop pane",
        role: "dialog",
        "aria-label": "Brush size",
        children: f
      })]
    })]
  })
}

function jr({
  scene: a,
  tool: e,
  m: t,
  apply: s
}) {
  const n = j.useRef(!1),
    i = ra(e),
    r = Math.round(la(e, t) * i),
    o = h => {
      const l = h.currentTarget;
      n.current = !0, we(a, "hold");
      const u = () => {
        n.current = !1, we(a, "release"), l.blur(), window.removeEventListener("pointerup", u, !0), window.removeEventListener("pointercancel", u, !0)
      };
      window.addEventListener("pointerup", u, !0), window.addEventListener("pointercancel", u, !0)
    };
  return m.jsxs(m.Fragment, {
    children: [m.jsxs("div", {
      className: "hs-size__head",
      children: [m.jsx("span", {
        className: "hs-row__label",
        children: "Brush"
      }), m.jsxs("span", {
        className: "hs-size__value",
        children: [m.jsx("b", {
          children: xt(t)
        }), m.jsx("small", {
          children: ds(t)
        })]
      })]
    }), m.jsxs("div", {
      className: "hs-size__row",
      children: [m.jsx(se, {
        icon: m.jsx(V, {
          children: m.jsx("circle", {
            cx: "10",
            cy: "10",
            r: "2.6"
          })
        }),
        tip: "Smaller ( [ )",
        disabled: t <= le[e].min,
        onClick: () => s(cs(e, t, 1 / yt))
      }), m.jsx("span", {
        className: "hs-size__track",
        "data-tip": _r,
        children: m.jsx("input", {
          type: "range",
          className: "hs-size__slider",
          min: 0,
          max: i,
          step: 1,
          value: r,
          "aria-label": `${le[e].name} brush size`,
          "aria-valuetext": `${xt(t)} round, ${ds(t)}`,
          onPointerDown: o,
          onChange: h => s(xr(e, Number(h.currentTarget.value)), n.current ? "hold" : "brief")
        })
      }), m.jsx(se, {
        icon: m.jsx(V, {
          children: m.jsx("circle", {
            cx: "10",
            cy: "10",
            r: "6.4"
          })
        }),
        tip: "Bigger ( ] )",
        disabled: t >= le[e].max,
        onClick: () => s(cs(e, t, yt))
      })]
    })]
  })
}

function Ar({
  scene: a
}) {
  const e = j.useRef(null);
  return j.useEffect(() => {
    const t = e.current;
    if (!a || !t) return;
    const s = [...t.querySelectorAll("line")],
      n = t.querySelector(".hs-size-readout__pill"),
      i = n.querySelector("b"),
      r = n.querySelector("small"),
      o = new K,
      h = new K,
      l = new K;
    let u = !1,
      c = "",
      d = "";
    return a.stage.onFrame(() => {
      const p = a.sizing.at,
        f = a.tool,
        b = !!p && Te(f) && performance.now() < a.sizing.until;
      if (b !== u && (u = b, t.classList.toggle("is-on", u)), !p || !Te(f) || !b) return;
      const y = Je(a, f);
      `${y}` !== c && (c = `${y}`, i.textContent = xt(y), r.textContent = ds(y));
      const w = ha(a, f, a.altHeld);
      w !== d && (d = w, t.style.setProperty("--tint", w));
      const v = a.stage.camera;
      l.set(1, 0, 0).applyQuaternion(v.quaternion).setY(0), l.lengthSq() < 1e-8 && l.set(1, 0, 0), l.normalize();
      const x = a.board,
        T = p.x + l.x * y,
        _ = p.z + l.z * y,
        E = x && T >= 0 && _ >= 0 && T <= x.size && _ <= x.size ? x.height(T, _) : p.y,
        S = a.stage.canvas.getBoundingClientRect();
      o.set(p.x, p.y, p.z).project(v), h.set(T, E, _).project(v);
      const M = S.left + (o.x + 1) / 2 * S.width,
        L = S.top + (1 - o.y) / 2 * S.height;
      let A = S.left + (h.x + 1) / 2 * S.width,
        P = S.top + (1 - h.y) / 2 * S.height;
      const W = h.z > 1;
      W && (A = M, P = L);
      for (const R of s) R.setAttribute("x1", M.toFixed(1)), R.setAttribute("y1", L.toFixed(1)), R.setAttribute("x2", A.toFixed(1)), R.setAttribute("y2", P.toFixed(1));
      const Y = Math.hypot(A - M, P - L) > 90,
        N = n.offsetWidth,
        F = n.offsetHeight;
      let $ = Y ? (M + A) / 2 - N / 2 : A + 12,
        C = Y ? (L + P) / 2 - F - 8 : P - F / 2;
      W && ($ = M - N / 2, C = L - F - 18), $ = Math.min(window.innerWidth - N - 8, Math.max(8, $)), C = Math.min(window.innerHeight - F - 8, Math.max(8, C)), n.style.transform = `translate(${$.toFixed(1)}px, ${C.toFixed(1)}px)`
    })
  }, [a]), m.jsxs("div", {
    className: "hs-size-readout",
    ref: e,
    "aria-hidden": "true",
    children: [m.jsxs("svg", {
      children: [m.jsx("line", {
        className: "hs-size-readout__edge"
      }), m.jsx("line", {
        className: "hs-size-readout__line"
      })]
    }), m.jsxs("span", {
      className: "hs-size-readout__pill",
      children: [m.jsx("b", {}), m.jsx("small", {})]
    })]
  })
}
const vn = "M5.9 16.2h8a3 3 0 0 0 .5-5.96A4.4 4.4 0 0 0 5.9 11a2.6 2.6 0 0 0 0 5.2z",
  Nr = "M5.9 12.2h8a3 3 0 0 0 .5-5.96A4.4 4.4 0 0 0 5.9 7a2.6 2.6 0 0 0 0 5.2z",
  $e = {
    "clear-day": "M10 6.6a3.4 3.4 0 1 0 0 6.8 3.4 3.4 0 0 0 0-6.8zM10 2.6v1.5M10 15.9v1.5M2.6 10h1.5M15.9 10h1.5M4.8 4.8l1 1M14.2 14.2l1 1M15.2 4.8l-1 1M5.8 14.2l-1 1",
    "clear-night": "M16.2 11.9A6.6 6.6 0 0 1 8.1 3.8a6.6 6.6 0 1 0 8.1 8.1z",
    "cumulus-day": `M9.6 7.3a3 3 0 0 1 5.9 1.3M13 2.4v1.3M17.6 4.3l-.9.9M18.9 8.3h-1.3M8.6 4.3l.8.8${vn}`,
    "cumulus-night": `M17.6 6.9a3.9 3.9 0 0 1-4.7-4.7 3.9 3.9 0 0 0-1.8 5.3${vn}`,
    mist: "M5.6 9.3a3.4 3.4 0 0 1 6.5-1.2 2.6 2.6 0 0 1 3.2 1.2M3.4 12.2h13.2M5.4 14.9h10.8M3.8 17.6h8.6",
    rain: `${Nr}M7.2 14.6l-.8 2.2M10.5 14.6l-.8 2.2M13.8 14.6l-.8 2.2`
  };

function Rr({
  weather: a,
  night: e
}) {
  return m.jsx(V, {
    d: $e[Ho(a, e)]
  })
}
const Se = [{
    title: "Dawn",
    hour: 6.05,
    d: "M2.6 15.4h14.8M5.6 15.4a4.4 4.4 0 0 1 8.8 0M10 8.6V3.4M7.6 5.8 10 3.4l2.4 2.4"
  }, {
    title: "Day",
    hour: 12,
    d: $e["clear-day"]
  }, {
    title: "Dusk",
    hour: 17.95,
    d: "M2.6 15.4h14.8M5.6 15.4a4.4 4.4 0 0 1 8.8 0M10 3.4v5.2M7.6 6.2 10 8.6l2.4-2.4"
  }, {
    title: "Night",
    hour: 23.5,
    d: $e["clear-night"]
  }],
  Cr = [$e["clear-day"], $e["cumulus-day"], $e.mist, $e.rain],
  ca = m.jsxs(V, {
    children: [m.jsx("path", {
      d: "M3.6 13.4a6.4 6.4 0 0 1 12.8 0M16.4 13.4l-1.9-2M16.4 13.4l1.8-2.2M2.4 16.6h15.2"
    }), m.jsx("circle", {
      cx: "5.5",
      cy: "8.9",
      r: "2.4",
      className: "fill"
    })]
  }),
  da = m.jsx(V, {
    d: "M7.4 5v10M12.6 5v10"
  }),
  zr = .7,
  Fr = () => matchMedia("(prefers-reduced-motion: reduce)").matches,
  Pr = a => (a.charAt(0).toUpperCase() + a.slice(1)).replace(/, (?=[^,]*$)/, " · "),
  us = a => a.currentTarget.blur();

function Bt({
  name: a,
  value: e,
  children: t
}) {
  return m.jsxs("section", {
    className: "bd-skycard__part",
    "aria-label": a,
    children: [m.jsxs("div", {
      className: "bd-skycard__head",
      children: [m.jsx("span", {
        children: a
      }), m.jsx("b", {
        children: e
      })]
    }), t]
  })
}

function Hr({
  scene: a,
  changed: e,
  speed: t,
  playing: s,
  glide: n,
  setRate: i
}) {
  const r = a.instruments.settings,
    o = a.clouds.settings,
    h = a.sky.settings,
    l = a.hour,
    u = j.useRef(null),
    c = j.useRef(!1),
    d = () => {
      u.current !== null && cancelAnimationFrame(u.current), u.current = null
    },
    p = k => {
      r.weather = k, e()
    },
    f = k => {
      d();
      const E = r.weather;
      if (Fr() || Math.abs(k - E) < .01) {
        p(k);
        return
      }
      const S = performance.now(),
        M = L => {
          const A = Math.min(1, (L - S) / (zr * 1e3)),
            P = A * A * (3 - 2 * A);
          p(Math.round((E + (k - E) * P) * 1e3) / 1e3), u.current = A < 1 ? requestAnimationFrame(M) : null
        };
      u.current = requestAnimationFrame(M)
    },
    b = k => {
      var M;
      const E = ((M = a.camera) == null ? void 0 : M.pose.yaw) ?? 0,
        S = r.compassTurns ? Ts(E, h.turn) : 0;
      o.wind = Qs(k - S, h.turn), e()
    },
    y = k => {
      const E = k.currentTarget.getBoundingClientRect(),
        S = k.clientX - (E.left + E.width / 2),
        M = k.clientY - (E.top + E.height / 2);
      Math.hypot(S, M) < 4 || b(Math.atan2(S, -M) * 180 / Math.PI)
    },
    w = k => {
      const E = k.key === "ArrowRight" || k.key === "ArrowUp" ? 1 : k.key === "ArrowLeft" || k.key === "ArrowDown" ? -1 : 0;
      if (!E) return;
      k.preventDefault();
      const S = Ls(o.wind, h.turn);
      o.wind = Qs(S + E * (k.shiftKey ? 45 : 5), h.turn), e()
    },
    v = na(r.weather),
    x = Co(o.speed, r),
    T = ta(o.wind, h.turn),
    _ = (k, E) => ({
      "--tint": k,
      "--t": E
    });
  return m.jsxs(m.Fragment, {
    children: [m.jsxs(Bt, {
      name: "Time of day",
      value: `${Xe(l)} · ${Zn(l,h.lean)}`,
      children: [m.jsx("div", {
        className: "bd-skycard__stops",
        role: "group",
        "aria-label": "Jump to",
        children: Se.map(k => m.jsxs("button", {
          type: "button",
          className: "ctl bd-skycard__stop",
          "aria-label": `Jump to ${k.title.toLowerCase()}`,
          onClick: () => n(k.hour),
          children: [m.jsx(V, {
            d: k.d
          }), m.jsx("span", {
            children: k.title
          })]
        }, k.title))
      }), m.jsxs("div", {
        className: "bd-skycard__row",
        children: [m.jsx(se, {
          solid: !0,
          className: "bd-skycard__play",
          icon: s ? da : ca,
          label: s ? "Stop the day" : "Let the day go on",
          held: s,
          onClick: () => i(s ? 0 : oe * t)
        }), m.jsx("div", {
          className: "bd-seg",
          role: "radiogroup",
          "aria-label": "The day’s speed",
          children: Qn.map(k => m.jsxs("button", {
            type: "button",
            role: "radio",
            "aria-checked": t === k,
            className: `ctl bd-seg__one${t===k?" is-on":""}`,
            "data-tip": `A day in ${vo(k)}`,
            onClick: () => {
              a.lastSpeed = k, i(oe * k)
            },
            children: [k, "×"]
          }, k))
        })]
      })]
    }), m.jsxs(Bt, {
      name: "Weather",
      value: os(r.weather),
      children: [m.jsx("div", {
        className: "bd-skycard__stops",
        role: "group",
        "aria-label": "Weather",
        children: Fo.map((k, E) => m.jsxs("button", {
          type: "button",
          className: `ctl bd-skycard__stop${v===E?" is-near":""}`,
          "aria-pressed": Math.abs(r.weather - E) < .005,
          onClick: () => f(E),
          children: [m.jsx(V, {
            d: Cr[E]
          }), m.jsx("span", {
            children: k
          })]
        }, k))
      }), m.jsx("div", {
        className: "bd-skycard__between",
        children: m.jsx("input", {
          type: "range",
          className: "bd-range",
          min: 0,
          max: 3,
          step: .01,
          value: r.weather,
          "aria-label": "Weather, from clear to a shower",
          "aria-valuetext": os(r.weather),
          style: _(r.cool, r.weather / 3),
          onPointerUp: us,
          onChange: k => {
            d(), p(Po(Number(k.target.value), r.weatherDetent))
          }
        })
      })]
    }), m.jsx(Bt, {
      name: "Wind",
      value: Pr(sa(o.wind, o.speed, h.turn)),
      children: m.jsxs("div", {
        className: "bd-skycard__wind",
        children: [m.jsx("span", {
          className: "bd-dial",
          role: "slider",
          tabIndex: 0,
          "aria-label": "Where the wind blows from",
          "aria-valuemin": 0,
          "aria-valuemax": 360,
          "aria-valuenow": Math.round(T),
          "aria-valuetext": `from the ${bt(T)}`,
          "data-tip": "Drag round to turn the wind",
          style: {
            "--tint": r.ivory
          },
          onPointerDown: k => {
            k.button === 0 && (k.currentTarget.setPointerCapture(k.pointerId), c.current = !0, y(k))
          },
          onPointerMove: k => {
            c.current && y(k)
          },
          onPointerUp: () => c.current = !1,
          onPointerCancel: () => c.current = !1,
          onKeyDown: w,
          children: m.jsxs("svg", {
            viewBox: "-32 -32 64 64",
            "aria-hidden": "true",
            children: [m.jsx("circle", {
              r: "27",
              className: "bd-dial__ring"
            }), m.jsxs("g", {
              className: "bd-dial__rose",
              children: [m.jsx("path", {
                className: "hs-dial__ticks",
                d: "M0-27v5M0 27v-5M-27 0h5M27 0h-5M19.1-19.1l-2.2 2.2M19.1 19.1l-2.2-2.2M-19.1 19.1l2.2-2.2M-19.1-19.1l2.2 2.2"
              }), m.jsx("text", {
                className: "bd-dial__north",
                y: "-14.5",
                children: "N"
              })]
            }), m.jsx("g", {
              className: "bd-dial__arrow",
              children: m.jsx("path", {
                d: "M0 15V-17M-5.5-11.5 0-17l5.5 5.5"
              })
            })]
          })
        }), m.jsxs("label", {
          className: "bd-skycard__strength",
          children: [m.jsx("span", {
            children: "Strength"
          }), m.jsx("input", {
            type: "range",
            className: "bd-range",
            min: r.windCalm,
            max: r.windBrisk,
            step: .1,
            value: Math.min(r.windBrisk, Math.max(r.windCalm, o.speed)),
            "aria-valuetext": `${o.speed.toFixed(1)} metres a second`,
            style: _(r.ivory, x),
            onPointerUp: us,
            onChange: k => {
              o.speed = zo((Number(k.target.value) - r.windCalm) / Math.max(r.windBrisk - r.windCalm, .1), r), e()
            }
          }), m.jsxs("span", {
            className: "bd-skycard__ends",
            children: [m.jsx("i", {
              children: "Calm"
            }), m.jsx("i", {
              children: "Brisk"
            })]
          })]
        })]
      })
    }), m.jsx("p", {
      className: "bd-skycard__foot",
      children: "The compass on the board sets these too: its needle is the wind, its bead the weather."
    })]
  })
}
const Ir = 1.2,
  Or = 9,
  Dr = 4,
  dt = 16,
  Br = 60,
  Ue = [
    [-14, 255, 255, 255, .1],
    [-4, 214, 200, 190, .22],
    [2, 232, 196, 146, .6],
    [14, 241, 226, 188, .8],
    [40, 241, 240, 224, .9]
  ],
  ua = ks;

function Gr(a) {
  const e = Ue.findIndex(i => i[0] > a);
  if (e <= 0) return Ue[e < 0 ? Ue.length - 1 : 0].slice(1);
  const t = Ue[e - 1],
    s = Ue[e],
    n = (a - t[0]) / (s[0] - t[0]);
  return t.slice(1).map((i, r) => i + (s[r + 1] - i) * n)
}

function Wr(a) {
  const e = [];
  for (let t = 0; t <= 48; t++) {
    const s = t / 2,
      n = Math.asin(ua(s, a)) * 180 / Math.PI,
      [i, r, o, h] = Gr(n);
    e.push(`rgba(${Math.round(i)}, ${Math.round(r)}, ${Math.round(o)}, ${h.toFixed(2)}) ${(s/24*100).toFixed(2)}%`)
  }
  return `linear-gradient(90deg, ${e.join(", ")})`
}

function Ur(a) {
  const e = a.instruments.settings,
    t = a.clouds.settings;
  return [Math.floor(a.hour * 60), a.hourRate, e.weather.toFixed(2), e.windCalm, e.windBrisk, t.wind.toFixed(0), t.speed.toFixed(1), a.sky.settings.lean, a.sky.settings.turn].join("|")
}

function qr({
  scene: a,
  changed: e
}) {
  const [, t] = j.useState(0), [s, n] = j.useState(!1), [i, r] = j.useState(null), o = j.useRef(null), h = j.useRef(null), l = j.useRef(null), u = j.useRef(null), c = j.useRef(null), d = (a == null ? void 0 : a.hour) ?? 15.5, p = (a == null ? void 0 : a.hourRate) ?? 0, f = (a == null ? void 0 : a.sky.settings.lean) ?? .35, b = (a == null ? void 0 : a.sky.settings.turn) ?? 0, y = (a == null ? void 0 : a.instruments.settings.weather) ?? 1, w = (a == null ? void 0 : a.clouds.settings.wind) ?? 35, v = (a == null ? void 0 : a.clouds.settings.speed) ?? 9, x = p > 0, T = Qn.find(N => Math.abs(p / oe - N) < .01) ?? (x ? 1 : (a == null ? void 0 : a.lastSpeed) ?? 1);
  j.useEffect(() => {
    if (!a) return;
    let N = 0,
      F = "",
      $ = 0,
      C = "";
    const R = z => {
      var X;
      N = requestAnimationFrame(R);
      const H = o.current,
        D = (X = a.camera) == null ? void 0 : X.pose.yaw;
      if (H && D !== void 0) {
        const J = a.instruments.settings,
          me = a.sky.settings.turn,
          He = J.compassTurns ? Ts(D, me) : 0,
          tt = He + Ls(a.clouds.settings.wind, me),
          ce = Lt => (Math.round(Lt * 2) / 2).toFixed(1),
          st = `${ce(He)},${ce(tt)}`;
        st !== C && (C = st, H.style.setProperty("--north", `${ce(He)}deg`), H.style.setProperty("--wind", `${ce(tt)}deg`))
      }
      const Z = Ur(a);
      Z === F || z - $ < Br || (F = Z, $ = z, t(J => J + 1))
    };
    return N = requestAnimationFrame(R), () => cancelAnimationFrame(N)
  }, [a]), j.useEffect(() => () => {
    c.current !== null && cancelAnimationFrame(c.current)
  }, []);
  const _ = N => {
      a == null || a.setHour((N % 24 + 24) % 24), e(), t(F => F + 1)
    },
    k = N => {
      a && (a.hourRate = N, e(), t(F => F + 1))
    },
    E = N => {
      if (!a) return;
      c.current !== null && cancelAnimationFrame(c.current);
      const F = a.hour;
      let $ = ((N - F) % 24 + 24) % 24;
      if ($ > 12 && !x && ($ -= 24), matchMedia("(prefers-reduced-motion: reduce)").matches) {
        _(F + $);
        return
      }
      const C = performance.now(),
        R = z => {
          const H = Math.min(1, (z - C) / (Ir * 1e3)),
            D = H < .5 ? 2 * H * H : 1 - (-2 * H + 2) ** 2 / 2;
          _(F + $ * D), c.current = H < 1 ? requestAnimationFrame(R) : null
        };
      c.current = requestAnimationFrame(R)
    },
    S = (N, F) => dt / 2 + N / 24 * Math.max(0, F - dt),
    M = N => `calc(${dt/2}px + ${N/24} * (100% - ${dt}px))`,
    L = N => {
      var R;
      const F = ((R = l.current) == null ? void 0 : R.clientWidth) ?? 0;
      let $ = -1,
        C = Or;
      return Se.forEach((z, H) => {
        const D = Math.abs(S(z.hour, F) - N);
        D <= C && (C = D, $ = H)
      }), $
    },
    A = N => {
      var F;
      return N.clientX - (((F = l.current) == null ? void 0 : F.getBoundingClientRect().left) ?? 0)
    },
    P = ua(d, f) < -.08,
    W = Zn(d, f),
    Y = `${Xe(d)}, ${W.toLowerCase()}; ${os(y).toLowerCase()}; ${sa(w,v,b)}`;
  return m.jsxs("div", {
    className: `bd-sky${P?" is-night":""}`,
    role: "group",
    "aria-label": "Time of day and weather",
    ref: o,
    children: [m.jsx(se, {
      className: "hs-sky__play",
      icon: x ? da : ca,
      tip: x ? "Stop the day" : "Let the day go on",
      held: x,
      onClick: () => k(x ? 0 : oe * T)
    }), m.jsxs("span", {
      className: "bd-day__track",
      ref: l,
      onPointerDown: N => {
        u.current = {
          x: A(N)
        }
      },
      onPointerMove: N => {
        const F = A(N),
          $ = L(F);
        r($ >= 0 ? {
          at: M(Se[$].hour),
          k: $
        } : null)
      },
      onPointerLeave: () => r(null),
      onPointerUp: N => {
        const F = u.current;
        if (u.current = null, !F || Math.abs(A(N) - F.x) > Dr) return;
        const $ = L(A(N));
        $ >= 0 && E(Se[$].hour)
      },
      children: [Se.map(N => m.jsx("i", {
        className: "bd-day__mark",
        style: {
          left: M(N.hour)
        }
      }, N.title)), i && m.jsxs("span", {
        className: "bd-day__tip",
        style: {
          left: i.at
        },
        children: [m.jsx(V, {
          d: Se[i.k].d
        }), m.jsx("span", {
          children: Se[i.k].title
        })]
      }), m.jsx("input", {
        type: "range",
        className: "bd-range bd-day__slider",
        min: 0,
        max: 24,
        step: 1 / 12,
        value: d,
        "aria-label": "Time of day",
        "aria-valuetext": `${Xe(d)}, ${W}`,
        style: {
          "--day": Wr(f)
        },
        onPointerUp: us,
        onChange: N => {
          c.current !== null && cancelAnimationFrame(c.current), c.current = null, _(Number(N.target.value))
        }
      })]
    }), m.jsxs("span", {
      className: "bd-pop-anchor",
      ref: h,
      children: [m.jsxs("button", {
        type: "button",
        className: `ctl bd-sky__chip${s?" is-open":""}`,
        "aria-expanded": s,
        "aria-haspopup": "dialog",
        "aria-label": `Day and weather: ${Y}`,
        "data-tip": s ? void 0 : "Day and weather",
        disabled: !a,
        onClick: () => n(N => !N),
        children: [m.jsx(Rr, {
          weather: y,
          night: P
        }), m.jsxs("span", {
          className: "bd-sky__time",
          children: [m.jsx("b", {
            children: Xe(d)
          }), m.jsx("small", {
            children: W
          })]
        }), x && T > 1 && m.jsxs("i", {
          className: "bd-sky__pace",
          children: [T, "×"]
        })]
      }), s && a && m.jsx(Ms, {
        anchor: h,
        onClose: () => n(!1),
        label: "Day and weather",
        title: "Day and weather",
        className: "bd-skycard",
        children: m.jsx(Hr, {
          scene: a,
          changed: () => {
            e(), t(N => N + 1)
          },
          speed: T,
          playing: x,
          glide: E,
          setRate: k
        })
      })]
    })]
  })
}
const fa = "time.hour",
  ma = "time.day-speed",
  Kr = "compass-weather.weather",
  Vr = "clouds.wind-from",
  Yr = "clouds.wind-speed";

function Jr(a) {
  return {
    get speed() {
      return Math.round(a.hourRate / oe * 1e4) / 1e4
    },
    set speed(e) {
      a.hourRate = Math.max(0, e) * oe
    }
  }
}

function Xr(a, e, t, s, n = "sky") {
  a.section(n, "Time", !0).bind(e, "hour", {
    label: "hour",
    id: fa,
    range: {
      min: 0,
      max: 24,
      step: .01
    },
    doc: "The time of day (the dock’s slider; the sun dragged round the day’s arc)."
  }).bind(Jr(e), "speed", {
    label: "day speed",
    id: ma,
    range: {
      min: 0,
      max: 120,
      step: 1
    },
    doc: "How fast the day goes on, × the dock’s 1× (a day in 24 minutes): 0, it stands still; 8 and 32 are the dock’s other speeds."
  }), a.section(n, "Weather", !0).bind(t, "weather", {
    label: "weather",
    id: Kr,
    range: {
      min: 0,
      max: 3,
      step: .01
    },
    doc: "0 a clear sky, 1 drifting cumulus (the clouds as set below), 2 a low valley mist, 3 a passing rain shower; between, a mix. The compass’s bead and the dock’s Day and weather card set the same."
  }).bind(s, "wind", {
    label: "wind direction",
    id: Vr,
    range: {
      min: -180,
      max: 180,
      step: 1
    },
    doc: "Which way the wind blows (degrees round from the board’s x towards its z): the clouds drift that way, the trees and the grass lean. The compass’s needle and the dock’s card show it by the compass’s points."
  }).bind(s, "speed", {
    label: "wind strength",
    id: Yr,
    range: {
      min: 0,
      max: 60,
      step: .5
    },
    doc: "How hard it blows (m/s): how fast the clouds drift, how much the trees and the grass sway. The needle and the card keep it between calm and brisk (the View tab’s Compass wind)."
  })
}
const pa = {
    Draft: 16,
    Good: 128,
    Best: 512,
    Long: 2048
  },
  ga = {
    Window: null,
    "1280 × 720": {
      width: 1280,
      height: 720
    },
    "1920 × 1080": {
      width: 1920,
      height: 1080
    },
    "2560 × 1440": {
      width: 2560,
      height: 1440
    },
    "1080 × 1080": {
      width: 1080,
      height: 1080
    },
    "1080 × 1350": {
      width: 1080,
      height: 1350
    }
  },
  fs = {
    samples: pa.Good,
    size: "Window",
    scale: 1,
    bounces: 6,
    denoise: !0,
    foliage: !0,
    foliageReach: 900,
    treeReach: 2500,
    grass: !0,
    grassReach: 340,
    meadow: !0,
    meadowDetail: 40,
    meadowReach: 12e3,
    plants: !0,
    groundTexels: 4096,
    sun: 1,
    sky: 1,
    leafLight: .5,
    brighter: 1,
    richer: 1,
    air: 1,
    water: !0,
    cloudShadows: !0,
    instruments: !1
  };

function Qr(a) {
  return ga[a.size] ?? null
}

function Zr(a, e = fs) {
  a.section("trace", "Render settings", !0).bind(e, "samples", {
    label: "samples",
    choices: pa,
    doc: "Samples a pixel before it’s denoised and done: Draft for a quick look, Good, Best, Long for the finest."
  }).bind(e, "size", {
    label: "size",
    choices: Object.fromEntries(Object.keys(ga).map(t => [t, t])),
    doc: "The picture’s size: the window’s (by pixels ×), or set (the view framed to its shape while it renders)."
  }).bind(e, "scale", {
    label: "pixels ×",
    range: {
      min: .5,
      max: 3,
      step: .25
    },
    doc: "For the window’s size: the render’s pixels a CSS pixel."
  }).bind(e, "bounces", {
    label: "bounces",
    range: {
      min: 1,
      max: 15,
      step: 1
    },
    doc: "How many times a path bounces: more, the light under the trees and in the yards fills in."
  }).bind(e, "denoise", {
    label: "denoise",
    doc: "Open Image Denoise over the finished picture."
  }).bind(e, "instruments", {
    label: "instruments in the still",
    doc: "A still’s made as photo mode has the board, the picture alone. On: the map’s instruments are comped into it as they’re shown when it starts (the frame’s rails, coordinates, letters and profiles, the day’s arc and its orb; not the panels, nor the compass). A finished still’s Adjust puts them in or takes them out after, too."
  }), a.section("trace", "Traced detail").bind(e, "foliage", {
    label: "real foliage",
    doc: "The trees near the camera in leaves (cards of leaf sprays over their crowns), not their crowns’ shapes."
  }).bind(e, "foliageReach", {
    label: "foliage to (m)",
    range: {
      min: 50,
      max: 4e3,
      step: 25
    },
    doc: "How far from the camera the trees are in leaves."
  }).bind(e, "treeReach", {
    label: "crowns to (m)",
    range: {
      min: 200,
      max: 12e3,
      step: 50
    },
    doc: "How far the trees are their whole meshes; past it, as their few triangles."
  }).bind(e, "grass", {
    label: "grass",
    doc: "The meadows’ tufts, blade by blade."
  }).bind(e, "grassReach", {
    label: "grass to (m)",
    range: {
      min: 20,
      max: 600,
      step: 5
    },
    doc: "How far from the camera the grass is traced (no further than it’s drawn: the Land tab’s grass reach), shrinking away over the last quarter."
  }).bind(e, "meadow", {
    label: "grass to the horizon",
    doc: "Grass, and the crops standing in the fields, past where the tufts and plants above reach: out to the far edge of the board, in fewer and broader blades the further off (the same cover; what’s lost is under a pixel)."
  }).bind(e, "meadowDetail", {
    label: "far grass detail",
    range: {
      min: 15,
      max: 90,
      step: 5
    },
    doc: "How finely the far grass follows the meadow’s colours and the ground: its tiles are about their distance over this a side (more: finer, slower to build)."
  }).bind(e, "meadowReach", {
    label: "far grass to (m)",
    range: {
      min: 500,
      max: 12e3,
      step: 100
    },
    doc: "How far from the camera the far grass goes."
  }).bind(e, "plants", {
    label: "crops and plants",
    doc: "The crops in their rows, the gardens, the hedges and what grows wild by the homesteads."
  }).bind(e, "groundTexels", {
    label: "ground texels",
    choices: {
      2048: 2048,
      4096: 4096,
      8192: 8192
    },
    doc: "How finely the ground’s paint is taken near the camera (texels across its square)."
  }).bind(e, "water", {
    label: "trace the water",
    doc: "The water traced: clear, the sky and the sun in it, the bed through it (off: its colour, matte)."
  }), a.section("trace", "Traced light").bind(e, "sun", {
    label: "sun",
    range: {
      min: 0,
      max: 3,
      step: .05
    },
    doc: "The sun’s light (the moon’s by night), × the live picture’s."
  }).bind(e, "sky", {
    label: "sky",
    range: {
      min: 0,
      max: 3,
      step: .05
    },
    doc: "The sky’s light, × the live picture’s."
  }).bind(e, "cloudShadows", {
    label: "cloud shadows",
    doc: "The cumulus’ shadows on the traced land, where they fall as it’s shown (the clouds over it are the live picture’s, drifting on)."
  }).bind(e, "leafLight", {
    label: "light through leaves",
    range: {
      min: 0,
      max: 1.5,
      step: .05
    },
    doc: "How much light comes through the leaves and the grass blades."
  }).bind(e, "brighter", {
    label: "brighter (×)",
    range: {
      min: .25,
      max: 4,
      step: .05
    },
    doc: "The traced picture × this under the live picture’s exposure for the hour. (A finished still’s Adjust changes it after, too.)"
  }).bind(e, "richer", {
    label: "richer",
    range: {
      min: 0,
      max: 3,
      step: .05
    },
    doc: "Its colours × their distance from grey: 1 as traced, more for richer, 0 grey."
  }).bind(e, "air", {
    label: "air over it",
    range: {
      min: 0,
      max: 1,
      step: .05
    },
    doc: "How much of the board’s air is laid over the still: 1 as live, 0 the trace’s own clear light."
  })
}

function el(a, e, t) {
  var T, _, k;
  const s = e.settings,
    n = () => e.relayTowns(),
    i = () => t(n, "Laying the villages and towns out");
  kr(a, e);
  const r = e.brush;
  if (r) {
    const E = {
      get where() {
        return Un(r.style)
      },
      set where(S) {
        var M;
        r.style = ((M = ze[S]) == null ? void 0 : M.style) ?? ze[0].style
      }
    };
    a.section("build", "Homesteads", !0).bind(r, "spacing", {
      label: "spacing",
      range: {
        min: 60,
        max: 1e3,
        step: 5
      },
      doc: "The least distance (m) between two homesteads (the big planet’s: 32 acres, about 2 km)."
    }).bind(r, "frontage", {
      label: "frontage",
      range: {
        min: 0,
        max: 400,
        step: 5
      },
      doc: "A homestead brushed this near a road (m) is put back from it, to front onto it."
    }).bind(E, "where", {
      label: "where they go",
      choices: Object.fromEntries(ze.map((S, M) => [S.name, M])),
      doc: "Where the homesteads are built: as the land says, or all by a river, on a lake shore, the plains, in the forest, on a mesa."
    })
  }
  fr(a, e.ghosts.settings, "build"), a.section("build", "Hamlets").bind(s, "hamletFewest", {
    label: "fewest homes",
    range: {
      min: 2,
      max: 12,
      step: 1
    },
    doc: "The fewest homes a hamlet has."
  }).bind(s, "hamletMost", {
    label: "most homes",
    range: {
      min: 2,
      max: 16,
      step: 1
    },
    doc: "The most homes a hamlet has."
  }).bind(s, "hamletApart", {
    label: "apart",
    range: {
      min: 30,
      max: 200,
      step: 1
    },
    doc: "How far apart (m) a hamlet’s homes are."
  }), a.section("build", "Fields").bind(de, "length", {
    label: "plot length",
    range: {
      min: 16,
      max: 200,
      step: 1
    },
    doc: "How long a plot is (m), along its rows."
  }).bind(de, "width", {
    label: "plot width",
    range: {
      min: 10,
      max: 80,
      step: 1
    },
    doc: "How wide a plot’s strip is (m)."
  }).bind(de, "gap", {
    label: "headland",
    range: {
      min: 2,
      max: 20,
      step: .5
    },
    doc: "The grass left between plots (m), hedges along some."
  }).bind(de, "split", {
    label: "split plots",
    range: {
      min: 0,
      max: 1,
      step: .01
    },
    doc: "The share of plots split in two, each half its own crop."
  }).bind(de, "steepest", {
    label: "steepest",
    range: {
      min: .02,
      max: .6,
      step: .01
    },
    doc: "The steepest ground (rise over run) a plot is laid on."
  }).bind(de, "paddyReach", {
    label: "paddies within",
    range: {
      min: 0,
      max: 300,
      step: 5
    },
    doc: "How near the water (m) a flat plot can be a rice paddy."
  }).bind(de, "paddies", {
    label: "paddies",
    range: {
      min: 0,
      max: 1,
      step: .01
    },
    doc: "The share of plots near the water, on flat ground, that are paddies."
  }).bind(de, "hedges", {
    label: "hedges",
    range: {
      min: 0,
      max: 1,
      step: .01
    },
    doc: "The share of headlands with a hedge along them (a strip’s side; fewer across its ends)."
  });
  const o = (T = e.towns) == null ? void 0 : T.settings,
    h = a.section("build", "Villages and towns").bind(s, "villageReach", {
      label: "village brush",
      range: {
        min: 80,
        max: 800,
        step: 5
      },
      doc: "How far round (m) a village is built: its brush."
    }).bind(s, "townReach", {
      label: "town brush",
      range: {
        min: 80,
        max: 1e3,
        step: 5
      },
      doc: "How far round (m) a town is built: its brush (its fields lie past it)."
    }).bind(s, "townSlope", {
      label: "steepest lot",
      range: {
        min: .05,
        max: 1,
        step: .01
      },
      doc: "The steepest ground (rise over run) a lot is built on: it’s levelled.",
      change: i
    });
  o && h.bind(o, "front", {
    label: "lot frontage",
    range: {
      min: 8,
      max: 40,
      step: .5
    },
    doc: "Metres along a street from one lot to the next.",
    change: i
  }).bind(o, "setback", {
    label: "setback",
    range: {
      min: 0,
      max: 15,
      step: .5
    },
    doc: "Metres from the street’s edge to a building’s front.",
    change: i
  }).bind(o, "square", {
    label: "square size",
    range: {
      min: 8,
      max: 60,
      step: .5
    },
    doc: "How far from where streets meet (m) the lots give way to its square.",
    change: i
  }).bind(o, "squareFrom", {
    label: "squares from",
    range: {
      min: 0,
      max: 3,
      step: .05
    },
    doc: "How built up (0..3: a hamlet, a village, a town) a junction is before it has a square.",
    change: i
  }).bind(o, "stallsFrom", {
    label: "stalls from",
    range: {
      min: 0,
      max: 3,
      step: .05
    },
    doc: "How built up (0..3) before a square has market stalls.",
    change: i
  }).bind(o, "sideFrom", {
    label: "side streets from",
    range: {
      min: 0,
      max: 3,
      step: .05
    },
    doc: "How built up (0..3) before side streets run off the roads.",
    change: i
  }).bind(o, "sideEvery", {
    label: "side street every",
    range: {
      min: 2,
      max: 20,
      step: 1
    },
    doc: "A side street at most every so many lots along a road.",
    change: i
  }).bind(o, "thresholdLow", {
    label: "lots from",
    range: {
      min: 0,
      max: 2,
      step: .05
    },
    doc: "How built up (0..3) a place is before its first lots come.",
    change: i
  }).bind(o, "thresholdSpread", {
    label: "lots fill by",
    range: {
      min: 0,
      max: 4,
      step: .05
    },
    doc: "How much more built up it gets before every lot along the street is taken.",
    change: i
  }).bind(o, "green", {
    label: "green size",
    range: {
      min: 10,
      max: 50,
      step: .5
    },
    doc: "A village green’s radius (m): its well, shade tree, shrine and meeting house.",
    change: i
  }).bind(o, "market", {
    label: "market size",
    range: {
      min: 12,
      max: 60,
      step: .5
    },
    doc: "A town market’s radius (m): its stalls, hall, temple and well.",
    change: i
  }).bind(o, "stallsMost", {
    label: "market stalls",
    range: {
      min: 0,
      max: 24,
      step: 1
    },
    doc: "The most stalls a town’s market has.",
    change: i
  }).bind(o, "core", {
    label: "middle",
    range: {
      min: 0,
      max: 1,
      step: .01
    },
    doc: "The share of a place’s reach that’s its middle: shops, terraced rows, the inn.",
    change: i
  }).bind(o, "edge", {
    label: "outskirts from",
    range: {
      min: 0,
      max: 1,
      step: .01
    },
    doc: "The share of its reach past which it’s the outskirts: workshops, warehouses, granaries, a mill.",
    change: i
  }).bind(o, "shops", {
    label: "shops",
    range: {
      min: 0,
      max: 1,
      step: .01
    },
    doc: "The share of a middle’s lots that are shops (fewer further out).",
    change: i
  }).bind(o, "terraces", {
    label: "terraced rows",
    range: {
      min: 0,
      max: 1,
      step: .01
    },
    doc: "How much of a town’s middle is terraced rows of houses.",
    change: i
  }).bind(o, "workshops", {
    label: "workshops",
    range: {
      min: 0,
      max: 1,
      step: .01
    },
    doc: "The share of the outskirts’ lots that are workshops and stores.",
    change: i
  }).bind(o, "gardens", {
    label: "gardens",
    range: {
      min: 0,
      max: 1,
      step: .01
    },
    doc: "The share of homes with a kitchen garden behind.",
    change: i
  }).bind(o, "yardTrees", {
    label: "fruit trees",
    range: {
      min: 0,
      max: 1,
      step: .01
    },
    doc: "The share of lots with a fruit tree or two in the yard.",
    change: i
  });
  const l = (_ = e.towns) == null ? void 0 : _.plan;
  l && h.bind(l, "lanes", {
    label: "village lanes",
    range: {
      min: 0,
      max: 6,
      step: 1
    },
    doc: "How many lanes run off a village’s main street."
  }).bind(l, "laneLength", {
    label: "lane length",
    range: {
      min: 30,
      max: 250,
      step: 1
    },
    doc: "How far (m) a village’s lane runs."
  }).bind(l, "laneApart", {
    label: "lanes apart",
    range: {
      min: 25,
      max: 150,
      step: 1
    },
    doc: "How far apart (m) a village’s lanes leave its main street."
  }).bind(l, "onRoad", {
    label: "on its road within",
    range: {
      min: 0,
      max: 140,
      step: 1
    },
    doc: "Put this near a road (m), a place is on it; further off, a main street of its own runs to it from the road."
  }).bind(l, "ownStreet", {
    label: "own street past",
    range: {
      min: 20,
      max: 300,
      step: 5
    },
    doc: "How far (m) that main street runs on past its middle (a town’s twice)."
  }).bind(l, "crossLength", {
    label: "cross street",
    range: {
      min: 50,
      max: 500,
      step: 5
    },
    doc: "How far (m) each way a town’s cross street runs through its middle."
  }).bind(l, "block", {
    label: "block",
    range: {
      min: 50,
      max: 300,
      step: 5
    },
    doc: "How far (m) along its main street a town’s next cross streets are."
  }).bind(l, "backStreet", {
    label: "back streets",
    range: {
      min: 30,
      max: 200,
      step: 1
    },
    doc: "How far (m) off its main street a town’s back streets run, closing its blocks."
  }).bind(l, "bridge", {
    label: "bridges up to",
    range: {
      min: 0,
      max: 150,
      step: 1
    },
    doc: "The longest river crossing (m) a town’s street bridges (0: none)."
  }).bind(l, "apart", {
    label: "streets apart",
    range: {
      min: 10,
      max: 80,
      step: 1
    },
    doc: "How far (m) its streets keep from others alongside."
  }).bind(l, "grade", {
    label: "steepest street",
    range: {
      min: .02,
      max: .6,
      step: .01
    },
    doc: "The steepest a place’s street climbs (rise over run)."
  }).bind(l, "fieldsMost", {
    label: "town fields",
    range: {
      min: 0,
      max: 16,
      step: 1
    },
    doc: "The most squares of farmland round a town’s edge."
  }).bind(l, "fieldsSize", {
    label: "field size",
    range: {
      min: 80,
      max: 260,
      step: 5
    },
    doc: "Each square of a town’s farmland (m across)."
  }).bind(l, "fieldsOut", {
    label: "fields out",
    range: {
      min: 0,
      max: 300,
      step: 5
    },
    doc: "How far (m) past a town’s reach its fields lie."
  });
  const u = () => e.retrack();
  a.section("build", "Joining up").bind(s, "autoJoin", {
    label: "join by road",
    doc: "Each new group (a homestead, a hamlet, a village…) joined by road to the nearest other."
  }).bind(s, "joinReach", {
    label: "join within",
    range: {
      min: 200,
      max: 5e3,
      step: 10
    },
    doc: "How far (m) a new group looks for another to join."
  }).bind(s, "trackReach", {
    label: "tracks within",
    range: {
      min: 0,
      max: 800,
      step: 5
    },
    doc: "A homestead this near a road (m) has a track to it.",
    change: () => t(u, "Laying the tracks again")
  });
  const c = () => e.redrawRoads(),
    d = () => t(c, "Drawing the roads again");
  a.section("build", "Roads").bind(Nt, "road", {
    label: "road width",
    range: {
      min: 1,
      max: 14,
      step: .1
    },
    doc: "How wide a road is (m).",
    change: d
  }).bind(Nt, "street", {
    label: "street width",
    range: {
      min: 1,
      max: 14,
      step: .1
    },
    doc: "How wide a town’s side street is (m).",
    change: d
  }).bind(Nt, "track", {
    label: "track width",
    range: {
      min: .5,
      max: 8,
      step: .1
    },
    doc: "How wide a track to a homestead is (m).",
    change: d
  }).bind(Rt, "road", {
    label: "road clearing",
    range: {
      min: 0,
      max: 20,
      step: .5
    },
    doc: "How far past a road’s edge (m) the forest’s cut back.",
    change: d
  }).bind(Rt, "street", {
    label: "street clearing",
    range: {
      min: 0,
      max: 20,
      step: .5
    },
    doc: "How far past a street’s edge (m) the forest’s cut back.",
    change: d
  }).bind(Rt, "track", {
    label: "track clearing",
    range: {
      min: 0,
      max: 20,
      step: .5
    },
    doc: "How far past a track’s edge (m) the forest’s cut back.",
    change: d
  }).bind(Bs, "grade", {
    label: "hills cost",
    range: {
      min: 0,
      max: 300,
      step: 1
    },
    doc: "What a steep step costs a road (× its length, by the grade squared): more, and roads go round the hills and zigzag up them. For the roads laid from now on."
  }).bind(Bs, "bridge", {
    label: "bridge cost",
    range: {
      min: 0,
      max: 20,
      step: .1
    },
    doc: "What crossing a river costs a road (acres of road): more, and it crosses once, further round. For the roads laid from now on."
  }).bind(Gn, "reach", {
    label: "joins within",
    range: {
      min: 0,
      max: 120,
      step: 1
    },
    doc: "A road begun or ended this near another (m) joins it there. For the roads laid from now on."
  });
  const p = s;
  typeof p.eraseFells == "boolean" && a.section("build", "Eraser").bind(p, "eraseFells", {
    label: "fells the forest",
    doc: "The Erase tool fells the forest under it too, as well as taking away what’s built (off: only what’s built)."
  }), a.section("build", "Building").bind(s, "buildSpeed", {
    label: "build speed",
    range: {
      min: .1,
      max: 10,
      step: .1
    },
    doc: "How fast what’s put down builds itself: roads laid, homesteads and lots grown (× their own pace)."
  }).bind(e.history, "most", {
    label: "undo steps",
    range: {
      min: 5,
      max: 300,
      step: 1
    },
    doc: "How many steps undo (⌘Z) and the history (Y) keep."
  }), e.view && Vi(a, e.view, e.grass, "land"), e.view && Hi(a, e.view.waterLook, "land", e), e.plants && Ii(a, e.plants, "land");
  const f = () => {
      var E;
      return (E = e.forest) == null ? void 0 : E.refresh()
    },
    b = () => e.rewood(),
    y = () => t(f, "Standing the forest again"),
    w = () => {
      b(), y()
    };
  a.section("trees", "Woods", !0).bind(pe, "groves", {
    label: "groves",
    range: {
      min: 0,
      max: 16,
      step: 1
    },
    doc: "How many groves the bare land starts with (the rest is meadow till the forest brush plants it). Made again, what was planted is let go.",
    change: w
  }).bind(pe, "size", {
    label: "grove size",
    range: {
      min: 80,
      max: 900,
      step: 5
    },
    doc: "How big a grove is across (m), give or take.",
    change: w
  }).bind(pe, "seed", {
    label: "grove seed",
    range: {
      min: 1,
      max: 99,
      step: 1
    },
    doc: "Which groves (with the world’s own seed).",
    change: w
  }).bind(pe, "hills", {
    label: "hill forest",
    range: {
      min: 0,
      max: 1,
      step: .01
    },
    doc: "How much forest the hills start with (high or steep ground; the flats stay open to build on).",
    change: w
  }).bind(pe, "hillFrom", {
    label: "hills from",
    range: {
      min: 0,
      max: 250,
      step: 1
    },
    doc: "How high (m over the board’s sea level) the hill forest starts.",
    change: w
  }).bind(pe, "hillFull", {
    label: "hills full",
    range: {
      min: 1,
      max: 300,
      step: 1
    },
    doc: "How high (m) the hills are all forest.",
    change: w
  }).bind(pe, "steepFrom", {
    label: "steep from",
    range: {
      min: 0,
      max: 1.5,
      step: .01
    },
    doc: "How steep (rise over run) a slope starts to be forest, whatever its height.",
    change: w
  }).bind(pe, "steepFull", {
    label: "steep full",
    range: {
      min: .01,
      max: 2,
      step: .01
    },
    doc: "How steep a slope is all forest.",
    change: w
  }), Oi(a, {
    refresh: y
  }, "trees"), Xr(a, e, e.instruments.settings, e.clouds.settings), e.declareSky(a), Di(a, e.cameraSettings), Bi(a, e.controls.gizmo.settings), to(a), bo(a, e.instruments.settings);
  const v = () => e.showParts();
  a.section("view", "Show", !0).bind(e.shown, "trees", {
    label: "trees",
    doc: "The forest’s trees (off: the ground under them).",
    change: v
  }).bind(e.shown, "roads", {
    label: "roads",
    doc: "The roads, streets and tracks, and their bridges.",
    change: v
  }).bind(e.shown, "homesteads", {
    label: "homesteads",
    doc: "The homesteads: their buildings, fields, trees and plants.",
    change: v
  }).bind(e.shown, "towns", {
    label: "villages and towns",
    doc: "The villages’ and towns’ lots and squares.",
    change: v
  }).bind(e.labels, "shown", {
    label: "names",
    doc: "The groups’ names over them."
  }).bind(e.labels, "reach", {
    label: "names carry",
    range: {
      min: .2,
      max: 4,
      step: .05
    },
    doc: "How far the names are read from, × each kind’s own (a town’s carries furthest)."
  }), Zr(a);
  const x = (k = e.view) == null ? void 0 : k.sun.shadow;
  x && a.section("view", "Shadows").bind(x, "bias", {
    label: "bias",
    range: {
      min: -.005,
      max: .002,
      step: 1e-4
    },
    doc: "The sun’s shadow map’s depth bias: more negative, less acne, but shadows come away from what casts them."
  }).bind(x, "normalBias", {
    label: "normal bias",
    range: {
      min: 0,
      max: 3,
      step: .01
    },
    doc: "How far (m) along the surface’s normal the shadow’s looked up: more, less acne on slopes."
  })
}
const ms = fa,
  ps = ma,
  tl = new Set([ms, ps]),
  Ae = new Map,
  sl = 150,
  xn = 300,
  nl = 350,
  al = 1e3,
  Gt = a => a ? [a.x, a.y, a.z, a.distance, a.yaw, a.pitch].map(e => e.toFixed(3)).join(",") : "";
class il {
  constructor(e, t) {
    g(this, "scene");
    g(this, "link");
    g(this, "list");
    g(this, "work", new Set);
    g(this, "boards", 0);
    g(this, "timer", 0);
    g(this, "seen", {
      code: "",
      since: 0
    });
    g(this, "kept", null);
    g(this, "written", {
      query: "\0",
      rest: "",
      hour: null,
      camera: "",
      at: -1 / 0
    });
    this.scene = e, this.link = t, this.list = this.declare()
  }
  base(e) {
    return Ae.get(e) ?? this.list.base(e)
  }
  start() {
    this.list.restore(this.given()), this.flush();
    const e = this.link.tool;
    return this.scene.setTool(e && wr.includes(e) ? e : "look"), this.link.seed
  }
  boarded() {
    var s;
    const e = this.list;
    if (this.list = this.declare(), this.boards++ === 0) {
      this.list.restore(this.given(), new Set(e.keys()));
      const n = this.link.camera;
      n && ((s = this.scene.camera) == null || s.snap(n))
    } else this.list.apply(new Map(e.changes(!0)));
    this.flush();
    const t = this.scene.camera;
    this.kept = t ? this.pose(t) : null, this.seen = {
      code: Gt(this.kept),
      since: performance.now()
    }
  }
  put(e) {
    return this.link = _s(e), this.list.restore(this.given()), this.link
  }
  keep() {
    clearInterval(this.timer), this.timer = window.setInterval(() => this.look(), sl)
  }
  href() {
    const e = this.scene.camera,
      t = this.query(e && !e.atStart ? e.pose : null);
    return `${location.origin}${Za("patch-of-earth",t)}`
  }
  dispose() {
    clearInterval(this.timer)
  }
  declare() {
    const e = new Zi(t => Ae.get(t));
    el(e, this.scene, t => this.work.add(t));
    for (const [t, s] of e.bases()) Ae.has(t) || Ae.set(t, s);
    return e
  }
  flush() {
    const e = [...this.work];
    this.work.clear();
    for (const t of e) t()
  }
  given() {
    const e = new Map(this.link.settings);
    return this.link.hour !== void 0 && e.set(ms, this.link.hour), this.link.hourRate !== void 0 && e.set(ps, this.link.hourRate / oe), e
  }
  view(e) {
    var r;
    const t = this.scene,
      s = ((r = t.board) == null ? void 0 : r.land.planet.spec.seed) ?? es.seed,
      n = Number(Ae.get(ms) ?? 15.5),
      i = Number(Ae.get(ps) ?? 0) * oe;
    return {
      seed: s === es.seed ? null : s,
      hour: pt(t.hour, 3) === pt(n, 3) ? null : t.hour,
      hourRate: Math.abs(t.hourRate - i) < 1e-9 ? null : t.hourRate,
      tool: t.tool === "look" ? null : t.tool,
      camera: e
    }
  }
  settings() {
    return this.list.changes().filter(([e]) => !tl.has(e)).map(([e, t]) => [e, Qi(t)])
  }
  query(e) {
    return zt(this.view(e), this.settings())
  }
  pose(e) {
    return e.atStart ? null : {
      ...e.pose
    }
  }
  look() {
    const e = this.scene,
      t = e.camera;
    if (!e.board || !t || e.film.playing) return;
    const s = performance.now(),
      n = this.pose(t),
      i = Gt(n);
    i !== this.seen.code && (this.seen = {
      code: i,
      since: s
    });
    const r = s - this.seen.since >= xn,
      o = !r && t.idle >= xn / 1e3;
    (r || o) && (this.kept = n);
    const h = this.view(this.kept),
      l = this.settings(),
      u = zt(h, l),
      c = this.written;
    if (u === c.query) return;
    const d = zt({
        ...h,
        hour: null,
        camera: null
      }, l),
      p = Gt(this.kept),
      f = e.hourRate > 0,
      b = d !== c.rest || !f && h.hour !== c.hour || r && p !== c.camera;
    s - c.at < (b ? nl : al) || ei("patch-of-earth", u) && (this.written = {
      query: u,
      rest: d,
      hour: h.hour,
      camera: p,
      at: s
    })
  }
}
const ol = a => {
    const e = Math.floor(a) % 24,
      t = Math.floor((a - Math.floor(a)) * 60);
    return `${String(e).padStart(2,"0")}:${String(t).padStart(2,"0")}`
  },
  fe = a => {
    const e = Math.max(0, Math.round(a));
    return e < 90 ? `${e} s` : `${Math.floor(e/60)} min ${e%60} s`
  },
  rl = a => a.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

function ll(a, e, t, s = "traced") {
  const n = URL.createObjectURL(a),
    i = document.createElement("a"),
    r = e.toISOString().replace(/\..*$/, "").replace(/[:T]/g, "-");
  i.href = n, i.download = `patch-of-earth-${r}-${rl(t)}-${s}.png`, i.click(), setTimeout(() => URL.revokeObjectURL(n), 1e3)
}
class hl {
  constructor(e) {
    g(this, "jobs", []);
    g(this, "settings", fs);
    g(this, "current", null);
    g(this, "held", null);
    g(this, "viewed", null);
    g(this, "runningQueue", !1);
    g(this, "photo", null);
    g(this, "onSettings", () => {});
    g(this, "regrading", 0);
    g(this, "nextId", 1);
    g(this, "listeners", new Set);
    g(this, "pageTitle", document.title);
    this.scene = e
  }
  subscribe(e) {
    return this.listeners.add(e), () => this.listeners.delete(e)
  }
  changed() {
    for (const e of this.listeners) e()
  }
  get busy() {
    return this.current !== null || this.runningQueue
  }
  get info() {
    var e;
    return ((e = this.photo) == null ? void 0 : e.info) ?? null
  }
  viewNow() {
    var r, o;
    const e = this.scene,
      t = e.camera ? {
        ...e.camera.pose
      } : null,
      s = (r = e.camera) == null ? void 0 : r.centre,
      n = s ? e.nameNear(s.x, s.z) : null,
      i = ((o = e.board) == null ? void 0 : o.land.planet.spec.seed) ?? 0;
    return {
      pose: t ?? {
        x: 0,
        y: 0,
        z: 0,
        distance: 1e3,
        yaw: 0,
        pitch: 1
      },
      hour: e.hour,
      label: `${n??`Valley ${i}`} · ${ol(e.hour)}`
    }
  }
  makeJob(e) {
    return {
      id: this.nextId++,
      view: this.viewNow(),
      options: {
        ...fs
      },
      state: "queued",
      status: null,
      thumb: null,
      picture: null,
      live: null,
      liveWith: null,
      grade: null,
      canComp: !1,
      made: null,
      when: new Date,
      seconds: 0,
      keep: e,
      timeline: [],
      rates: []
    }
  }
  lastMade() {
    return this.jobs.filter(e => e.state === "done" && e.picture).sort((e, t) => t.when.getTime() - e.when.getTime())[0]
  }
  renderNow() {
    if (this.current) return;
    this.viewed = null, this.letGo();
    const e = this.makeJob(!0);
    this.jobs.unshift(e), this.run(e)
  }
  addView() {
    const e = this.makeJob(!1);
    this.jobs.push(e), this.changed();
    const t = this.scene.stage,
      s = t.onFrame(() => {
        s(), queueMicrotask(() => {
          e.thumb ?? (e.thumb = cl(t.canvas)), this.changed()
        })
      })
  }
  async runQueue() {
    if (!(this.current || this.runningQueue)) {
      for (this.letGo(), this.viewed = null, this.runningQueue = !0, this.changed();;) {
        const e = this.jobs.find(t => t.state === "queued");
        if (!e || !this.runningQueue) break;
        await this.run(e)
      }
      this.runningQueue = !1, this.changed()
    }
  }
  stopAll() {
    this.runningQueue = !1, this.current && !this.photo && (this.current.state = "stopped"), this.letGo(), document.title = this.pageTitle, this.changed()
  }
  letGo() {
    var e;
    this.held && this.viewed === this.held && (this.viewed = null), (e = this.photo) == null || e.stop(), this.photo = null, this.held = null
  }
  view(e) {
    e.picture && (this.held && this.held !== e && !this.current && this.stopAll(), this.viewed = e, this.changed())
  }
  leaveViewer() {
    const e = this.viewed;
    this.viewed = null, e && e === this.held ? this.stopAll() : this.changed()
  }
  regrade(e, t) {
    const s = this.photo;
    e !== this.held || !s || this.current || (s.setGrade(t), e.grade = {
      ...s.grade
    }, Object.assign(this.settings, s.grade), this.onSettings(), this.changed(), clearTimeout(this.regrading), this.regrading = window.setTimeout(() => {
      (async () => {
        if (this.photo !== s || this.held !== e) return;
        const n = await s.capture();
        !n || this.photo !== s || (e.picture = n, e.made && (e.made.instruments = s.grade.instruments), e.thumb = await kn(n), this.changed())
      })()
    }, 140))
  }
  save(e, t = "render") {
    var n;
    const s = t === "render" ? e.picture : ((n = e.grade) == null ? void 0 : n.instruments) && e.liveWith || e.live;
    s && ll(s, e.when, e.view.label, t === "render" ? "traced" : "live")
  }
  saveAll() {
    for (const e of this.jobs) e.picture && this.save(e)
  }
  clear() {
    this.held && this.stopAll();
    for (let e = this.jobs.length - 1; e >= 0; e--) {
      const t = this.jobs[e].state;
      t !== "queued" && t !== "running" && this.jobs.splice(e, 1)
    }
    this.changed()
  }
  drop(e) {
    var s;
    e === this.current ? (this.runningQueue = !1, (s = this.photo) == null || s.stop()) : e === this.held && this.stopAll();
    const t = this.jobs.indexOf(e);
    t >= 0 && this.jobs.splice(t, 1), this.changed()
  }
  async goTo(e) {
    this.current || (this.photo && this.stopAll(), await this.putBack(e))
  }
  async putBack(e) {
    var s;
    const t = this.scene;
    (s = t.camera) == null || s.snap(e.pose), t.setHour(e.hour);
    for (let n = 0; n < 45; n++) await new Promise(i => requestAnimationFrame(i))
  }
  async run(e) {
    var r;
    this.current = e, e.state = "running", e.when = new Date, this.changed();
    const t = performance.now();
    e.keep || await this.putBack(e.view);
    let s;
    try {
      ({
        BoardPhoto: s
      } = await Zt(() => import("./photo-B1u8nwHg.js"), __vite__mapDeps([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16])))
    } catch (o) {
      console.error(o), e.state = "failed", e.status = {
        stage: "Failed",
        detail: "couldn’t load the path tracer’s code: reload the page",
        progress: 0,
        failed: !0
      }, this.current = null, this.changed();
      return
    }
    if (e.state !== "running") {
      this.current = null, this.changed();
      return
    }
    const n = new s(this.scene, o => {
      e.status = o, e.seconds = (performance.now() - t) / 1e3;
      const h = e.timeline[e.timeline.length - 1];
      (!h || h.stage !== o.stage) && !o.done && !o.failed && e.timeline.push({
        stage: o.stage,
        at: e.seconds
      });
      const l = n.info.rate;
      o.stage === "Tracing" && l > 0 && e.rates.push(l), o.done || (document.title = `${o.stage} · ${o.detail}`), this.changed()
    });
    this.photo = n, await n.start(e.options);
    const i = await n.ended;
    if (e.seconds = (performance.now() - t) / 1e3, i === "done") {
      e.picture = await n.capture(), e.live = n.live, e.liveWith = n.liveWith, e.grade = {
        ...n.grade
      }, e.canComp = n.canComp;
      const o = n.stats.counts;
      e.made = {
        width: n.info.width,
        height: n.info.height,
        samples: e.options.samples,
        rate: n.info.rate,
        triangles: (o == null ? void 0 : o.triangles) ?? 0,
        instances: (o == null ? void 0 : o.instances) ?? 0,
        trees: (o == null ? void 0 : o.trees) ?? [0, 0, 0],
        tufts: (o == null ? void 0 : o.tufts) ?? 0,
        meadow: (o == null ? void 0 : o.meadow) ?? 0,
        plants: (o == null ? void 0 : o.plants) ?? 0,
        buildings: (o == null ? void 0 : o.buildings) ?? 0,
        bakeMs: n.stats.bakeMs,
        buildMs: n.stats.buildMs,
        bvhMs: n.stats.bvhMs,
        instruments: n.stats.instruments
      }, e.picture && (e.thumb = await kn(e.picture)), e.state = "done", e.keep || n.stop()
    } else e.state = i;
    (e.state !== "done" || !e.keep) && (this.photo = null), this.held = this.photo ? e : null, this.held || await n.released, this.current = null, document.title = this.held ? `Traced · ${this.pageTitle}` : this.pageTitle, (r = this.held) != null && r.picture ? this.view(this.held) : this.changed()
  }
  static meta(e) {
    const t = Qr(e.options);
    return `${e.options.samples} spp · ${t?`${t.width} × ${t.height}`:`×${e.options.scale}`}${e.keep?" · rendered now":""}`
  }
  dispose() {
    var e;
    this.runningQueue = !1, (e = this.photo) == null || e.stop(), this.photo = null, this.listeners.clear()
  }
}

function cl(a) {
  try {
    const e = document.createElement("canvas");
    return e.width = 160, e.height = Math.round(160 * a.height / Math.max(a.width, 1)), e.getContext("2d").drawImage(a, 0, 0, e.width, e.height), e.toDataURL("image/jpeg", .8)
  } catch {
    return null
  }
}
async function kn(a) {
  const e = await createImageBitmap(a),
    t = document.createElement("canvas");
  return t.width = 160, t.height = Math.round(160 * e.height / e.width), t.getContext("2d").drawImage(e, 0, 0, t.width, t.height), e.close(), t.toDataURL("image/jpeg", .8)
}
const ue = a => Math.round(a).toLocaleString("en-GB"),
  dl = a => a >= 1e6 ? `${(a/1e6).toFixed(2)} M` : ue(a);

function wa(a) {
  const e = [];
  return a.width && a.height && e.push(["picture", `${a.width} × ${a.height} px`]), a.samples !== void 0 && e.push(["samples", a.of ? `${Math.floor(a.samples)} of ${a.of} a pixel` : `${a.samples} a pixel`]), a.rate && e.push(["speed", `${a.rate.toFixed(1)} samples a second`]), a.rate && a.width && a.height && e.push(["rays a second", `${(a.rate*a.width*a.height/1e6).toFixed(0)} million`]), a.seconds !== void 0 && e.push(["time", `${fe(a.seconds)}${a.left!==void 0?` · ~${fe(a.left)} to go`:""}`]), a.triangles && e.push(["triangles", dl(a.triangles)]), a.instances && e.push(["shapes", ue(a.instances)]), a.trees && e.push(["trees", `${ue(a.trees[0])} in leaves · ${ue(a.trees[1])} whole · ${ue(a.trees[2])} far`]), (a.tufts || a.meadow) && e.push(["grass", [a.tufts ? `${ue(a.tufts)} tufts` : "", a.meadow ? `${ue(a.meadow)} tiles beyond` : ""].filter(Boolean).join(" · ")]), a.plants && e.push(["plants", ue(a.plants)]), a.buildings && e.push(["buildings", `${ue(a.buildings)} places`]), a.bakeMs !== void 0 && a.buildMs !== void 0 && e.push(["made in", `held ${fe(a.bakeMs/1e3)} · scene ${fe(a.buildMs/1e3)}${a.bvhMs?` · BVHs ${fe(a.bvhMs/1e3)}`:""}`]), a.instruments !== void 0 && e.push(["instruments", a.instruments ? "comped in" : "left out"]), e
}

function ul(a, e) {
  if (!e) return a;
  const t = [a];
  return e.width && e.height && t.push(`${e.width} × ${e.height}`), e.samples && t.push(`${e.samples} spp`), e.seconds !== void 0 && t.push(fe(e.seconds)), t.join(" · ")
}

function $s(a) {
  const [, e] = j.useReducer(s => s + 1, 0);
  j.useEffect(() => {
    if (!a) return;
    const s = a.subscribe(e);
    return () => {
      s()
    }
  }, [a]);
  const t = !!(a != null && a.current);
  j.useEffect(() => {
    if (!t) return;
    const s = setInterval(e, 500);
    return () => clearInterval(s)
  }, [t])
}

function ba({
  job: a
}) {
  const e = Math.max(a.seconds, .1),
    t = [];
  a.timeline.forEach((o, h) => {
    var c;
    const l = (((c = a.timeline[h + 1]) == null ? void 0 : c.at) ?? e) - o.at,
      u = t.find(d => d.stage === o.stage);
    u ? u.seconds += l : t.push({
      stage: o.stage,
      seconds: l
    })
  });
  const s = 60,
    n = a.rates,
    i = n.length <= s ? n : Array.from({
      length: s
    }, (o, h) => {
      const l = Math.floor(h * n.length / s),
        u = Math.max(l + 1, Math.floor((h + 1) * n.length / s));
      let c = 0;
      for (let d = l; d < u; d++) c += n[d];
      return c / (u - l)
    }),
    r = Math.max(...i, .01);
  return m.jsxs(m.Fragment, {
    children: [m.jsx("div", {
      className: "hs-trace__timeline",
      children: t.map(o => m.jsx("i", {
        "data-stage": o.stage.toLowerCase(),
        style: {
          flexGrow: Math.max(o.seconds, e * .01)
        },
        title: `${o.stage}: ${fe(o.seconds)}`
      }, o.stage))
    }), m.jsx("div", {
      className: "hs-trace__stages",
      children: t.map(o => m.jsxs("span", {
        "data-stage": o.stage.toLowerCase(),
        children: [o.stage, " ", fe(o.seconds)]
      }, o.stage))
    }), i.length > 0 && m.jsx("div", {
      className: "hs-trace__rate",
      "data-label": `samples a second · ${i[i.length-1].toFixed(2)}`,
      children: i.map((o, h) => m.jsx("i", {
        style: {
          height: `${Math.max(8,o/r*100)}%`
        }
      }, h))
    })]
  })
}

function fl(a) {
  const e = a.photo,
    t = e == null ? void 0 : e.stats.counts;
  return !e || !t ? {} : {
    triangles: t.triangles,
    instances: t.instances,
    trees: t.trees,
    tufts: t.tufts,
    plants: t.plants,
    buildings: t.buildings,
    bakeMs: e.stats.bakeMs,
    buildMs: e.stats.buildMs,
    bvhMs: e.stats.bvhMs || void 0,
    instruments: e.stats.instruments
  }
}

function ya({
  rows: a
}) {
  return m.jsx("dl", {
    className: "hs-trace__figures",
    children: a.map(([e, t]) => m.jsxs("div", {
      children: [m.jsx("dt", {
        children: e
      }), m.jsx("dd", {
        children: t
      })]
    }, e))
  })
}

function ml({
  jobs: a
}) {
  var p, f, b, y;
  $s(a);
  const [e, t] = j.useState(() => {
    try {
      return localStorage.getItem("codevember.homesteader.trace-details") === "1"
    } catch {
      return !1
    }
  }), s = a.current ?? a.held, n = !!s && !(a.held && a.viewed);
  if (!s) return null;
  const i = s.status,
    r = !a.current && !!a.held,
    o = a.info,
    h = o && o.rate > 0 && o.samples < o.of ? (o.of - o.samples) / o.rate + 4 : null,
    l = a.jobs.filter(w => w.state === "queued").length,
    u = r ? "Rendered" : a.runningQueue ? `Rendering the queue${l?` · ${l} more`:""}` : "Rendering",
    c = r ? 1 : (i == null ? void 0 : i.progress) ?? 0,
    d = () => {
      const w = !e;
      t(w);
      try {
        localStorage.setItem("codevember.homesteader.trace-details", w ? "1" : "0")
      } catch {}
    };
  return m.jsxs(m.Fragment, {
    children: [m.jsx("div", {
      className: "hs-trace-veil",
      onPointerDown: w => w.stopPropagation(),
      onWheel: w => w.stopPropagation(),
      onContextMenu: w => w.preventDefault()
    }), n && m.jsxs("div", {
      className: "hs-trace-banner pane",
      role: "status",
      children: [m.jsx("b", {
        className: "hs-trace-banner__title",
        children: u
      }), m.jsx("span", {
        className: "hs-trace-banner__text",
        children: r ? "the view is held on it" : i ? `${i.stage} · ${i.detail}` : s.keep ? "Starting…" : "Going there…"
      }), m.jsxs("div", {
        className: "hs-trace-banner__progress",
        children: [m.jsx("i", {
          style: {
            width: `${Math.round(c*100)}%`
          }
        }), m.jsx("span", {
          children: r ? "done" : `${Math.round(c*100)}%${h!==null?` · ${fe(h)} left`:""}`
        })]
      }), m.jsx("button", {
        type: "button",
        className: `ctl hs-trace-banner__more${e?" is-on":""}`,
        "aria-expanded": e,
        onClick: d,
        children: "Details"
      }), r && s.picture && m.jsx("button", {
        type: "button",
        className: "ctl ctl--solid",
        onClick: () => a.save(s),
        children: "Download PNG"
      }), m.jsx("button", {
        type: "button",
        className: "ctl",
        onClick: () => a.stopAll(),
        children: r ? "Back to the board" : "Stop"
      }), e && m.jsxs("div", {
        className: "hs-trace-banner__pop pane",
        children: [m.jsx("p", {
          className: "hs-trace__note",
          children: r ? "The view is held on the render: download it, or go back to the board." : "The view can’t be moved till it’s done. Traced by three-gpu-pathtracer on WebGPU; the air and the clouds are the board’s own, over it."
        }), m.jsx(ba, {
          job: s
        }), m.jsx(ya, {
          rows: wa({
            ...s.made ?? fl(a),
            width: (o == null ? void 0 : o.width) ?? ((p = s.made) == null ? void 0 : p.width),
            height: (o == null ? void 0 : o.height) ?? ((f = s.made) == null ? void 0 : f.height),
            samples: (o == null ? void 0 : o.samples) ?? ((b = s.made) == null ? void 0 : b.samples),
            of: r || o == null ? void 0 : o.of,
            rate: (o == null ? void 0 : o.rate) ?? ((y = s.made) == null ? void 0 : y.rate),
            seconds: s.seconds,
            left: h ?? void 0
          })
        })]
      })]
    })]
  })
}
const pl = {
  brighter: 1,
  richer: 1,
  air: 1,
  cloudShadows: !0
};

function Wt(a) {
  return m.jsxs("label", {
    className: "hs-trace-adjust__row",
    children: [m.jsx("span", {
      children: a.label
    }), m.jsx("input", {
      type: "range",
      min: a.min,
      max: a.max,
      step: a.step,
      value: a.value,
      onChange: e => a.set(Number(e.target.value))
    }), m.jsx("output", {
      children: a.say(a.value)
    })]
  })
}

function gl(a) {
  const {
    grade: e,
    set: t
  } = a;
  return m.jsxs("div", {
    className: "hs-trace-banner__pop hs-trace-adjust pane",
    children: [m.jsx(Wt, {
      label: "Brighter",
      value: e.brighter,
      min: .25,
      max: 4,
      step: .05,
      say: s => `× ${s.toFixed(2)}`,
      set: s => t({
        brighter: s
      })
    }), m.jsx(Wt, {
      label: "Richer",
      value: e.richer,
      min: 0,
      max: 3,
      step: .05,
      say: s => `× ${s.toFixed(2)}`,
      set: s => t({
        richer: s
      })
    }), m.jsx(Wt, {
      label: "Air over it",
      value: e.air,
      min: 0,
      max: 1,
      step: .05,
      say: s => `${Math.round(s*100)}%`,
      set: s => t({
        air: s
      })
    }), m.jsxs("label", {
      className: "hs-trace-adjust__check",
      children: [m.jsx("input", {
        type: "checkbox",
        checked: e.cloudShadows,
        onChange: s => t({
          cloudShadows: s.target.checked
        })
      }), m.jsx("span", {
        children: "Cloud shadows"
      })]
    }), m.jsxs("label", {
      className: "hs-trace-adjust__check",
      title: a.canComp ? "The frame’s rails, letters and profiles and the day’s arc, as they were shown when it started" : "They weren’t shown when this render started (photo mode, or switched off)",
      children: [m.jsx("input", {
        type: "checkbox",
        checked: e.instruments,
        disabled: !a.canComp,
        onChange: s => t({
          instruments: s.target.checked
        })
      }), m.jsx("span", {
        children: "Instruments comped in"
      })]
    }), m.jsx("button", {
      type: "button",
      className: "ctl",
      onClick: () => t(pl),
      children: "Reset"
    })]
  })
}

function wl({
  jobs: a
}) {
  var y;
  $s(a);
  const e = a.viewed,
    [t, s] = j.useState("render"),
    [n, i] = j.useState(!1),
    [r, o] = j.useState(!1),
    [h, l] = j.useState(!1),
    u = j.useRef(null),
    c = ((y = e == null ? void 0 : e.grade) == null ? void 0 : y.instruments) && e.liveWith || (e == null ? void 0 : e.live) || null,
    d = j.useMemo(() => e ? {
      render: e.picture ? URL.createObjectURL(e.picture) : null,
      board: c ? URL.createObjectURL(c) : null
    } : null, [e, e == null ? void 0 : e.picture, c]);
  if (j.useEffect(() => () => {
      d != null && d.render && URL.revokeObjectURL(d.render), d != null && d.board && URL.revokeObjectURL(d.board)
    }, [d]), j.useEffect(() => {
      var w;
      s("render"), i(!1), o(!1), l(!1), (w = u.current) == null || w.focus()
    }, [e]), j.useEffect(() => {
      if (!e) return;
      const w = v => {
        if (v.key === "Escape") r ? o(!1) : h ? l(!1) : a.leaveViewer();
        else if (v.code === "Space" && (d != null && d.board)) s(x => x === "render" ? "board" : "render");
        else return;
        v.preventDefault(), v.stopPropagation()
      };
      return window.addEventListener("keydown", w, !0), () => window.removeEventListener("keydown", w, !0)
    }, [e, r, h, d, a]), !e || !d) return null;
  const p = e === a.held && !a.current && !!e.grade,
    f = a.current !== null ? {
      label: "Close",
      hint: "Back to the render that’s running (Esc)"
    } : {
      label: "Back to the board",
      hint: "Back to the live board (Esc). The render’s kept: View brings it back"
    },
    b = t === "board" && d.board ? d.board : d.render;
  return ti.createPortal(m.jsxs("div", {
    className: `hs-trace-viewer${n?" is-full":""}`,
    role: "dialog",
    "aria-modal": "true",
    "aria-label": "The render",
    tabIndex: -1,
    ref: u,
    children: [m.jsx("div", {
      className: "hs-trace-viewer__frame",
      onClick: () => i(w => !w),
      children: b && m.jsx("img", {
        src: b,
        alt: "",
        draggable: !1
      })
    }), m.jsxs("div", {
      className: "hs-trace-viewer__bar pane",
      children: [m.jsx("span", {
        className: "hs-trace-viewer__label",
        children: ul(e.view.label, e.made && {
          ...e.made,
          seconds: e.seconds
        })
      }), m.jsx("button", {
        type: "button",
        className: `ctl${r?" is-on":""}`,
        onClick: () => {
          o(w => !w), l(!1)
        },
        children: "Details"
      }), p && m.jsx("button", {
        type: "button",
        className: `ctl${h?" is-on":""}`,
        "aria-expanded": h,
        "data-tip": "Brighter, richer, the air over it, the instruments comped in",
        onClick: () => {
          l(w => !w), o(!1)
        },
        children: "Adjust"
      }), d.board && m.jsx("div", {
        className: "seg hs-trace-viewer__which",
        role: "group",
        "aria-label": "Show",
        children: ["render", "board"].map(w => m.jsx("button", {
          type: "button",
          className: `ctl${t===w?" is-on":""}`,
          "aria-pressed": t === w,
          "data-tip": w === "render" ? "The traced still (space flips)" : "The board’s own picture (space flips)",
          onClick: () => s(w),
          children: w === "render" ? "Render" : "Board"
        }, w))
      }), m.jsx("button", {
        type: "button",
        className: "ctl ctl--solid",
        onClick: () => a.save(e, t),
        children: "Download PNG"
      }), m.jsx("button", {
        type: "button",
        className: "ctl",
        title: f.hint,
        onClick: () => a.leaveViewer(),
        children: f.label
      }), r && m.jsxs("div", {
        className: "hs-trace-banner__pop pane",
        children: [m.jsx(ba, {
          job: e
        }), m.jsx(ya, {
          rows: wa({
            ...e.made ?? {},
            seconds: e.seconds
          })
        })]
      }), h && p && e.grade && m.jsx(gl, {
        grade: e.grade,
        canComp: e.canComp,
        set: w => a.regrade(e, w)
      })]
    })]
  }), document.body)
}
const bl = 1.5,
  yl = () => () => {};

function vl({
  scene: a,
  busy: e
}) {
  const t = (a == null ? void 0 : a.film) ?? null;
  j.useSyncExternalStore((t == null ? void 0 : t.subscribe) ?? yl, () => (t == null ? void 0 : t.version) ?? 0);
  const s = j.useRef(null);
  s.current ?? (s.current = new URLSearchParams(Bn()).has("film"));
  const n = !!(t != null && t.ready) && !e;
  return j.useEffect(() => {
    if (!s.current || !n || !t) return;
    const i = window.setTimeout(() => {
      s.current = !1, t.start()
    }, bl * 1e3);
    return () => clearTimeout(i)
  }, [n, t]), !a || !t ? null : m.jsx(si, {
    className: "hs-dock-film",
    playing: t.playing,
    tip: t.playing ? `Stop the tour · ${ss}` : `Fly round the board’s places · ${ss}`,
    disabled: !n && !t.playing,
    onClick: () => t.toggle()
  })
}
const xl = [{
    keys: ["drag"],
    does: "Use the tool"
  }, {
    keys: ["rdrag"],
    touch: [],
    does: "Turn and tilt"
  }, {
    keys: ["Space", "drag"],
    touch: [],
    does: "Move over the land"
  }, {
    keys: ["scroll"],
    touch: ["pinch"],
    does: "Come in"
  }],
  kl = "Draw a road, set down a homestead, and watch it build",
  Ml = m.jsxs(m.Fragment, {
    children: [m.jsx("h3", {
      children: "What’s on the screen"
    }), m.jsxs("div", {
      className: "coach__cols",
      children: [m.jsxs("section", {
        children: [m.jsx("h4", {
          children: "Moving"
        }), m.jsxs("p", {
          children: ["Drag ", m.jsx("kbd", {
            children: "V"
          }), " moves over the land, Rotate ", m.jsx("kbd", {
            children: "Q"
          }), " turns and tilts it. With any tool, Space and drag moves, the right button turns, and scrolling comes in, down among the houses and trees."]
        })]
      }), m.jsxs("section", {
        children: [m.jsx("h4", {
          children: "Building"
        }), m.jsxs("p", {
          children: ["Homestead ", m.jsx("kbd", {
            children: "H"
          }), ", Hamlet ", m.jsx("kbd", {
            children: "A"
          }), ", Fields ", m.jsx("kbd", {
            children: "G"
          }), ", Village ", m.jsx("kbd", {
            children: "L"
          }), " and Town ", m.jsx("kbd", {
            children: "T"
          }), " go where you press. A ghost shows what a press would add, red with the reason where it can’t. Each place is named, and joined to the rest by road."]
        })]
      }), m.jsxs("section", {
        children: [m.jsx("h4", {
          children: "Roads and forest"
        }), m.jsxs("p", {
          children: ["Road ", m.jsx("kbd", {
            children: "R"
          }), ": press and draw it, and it’s laid round the hills, bridged over the rivers. Connect ", m.jsx("kbd", {
            children: "C"
          }), ": pick two places to join. Forest ", m.jsx("kbd", {
            children: "W"
          }), " plants woods, or fells them with", " ", m.jsx("kbd", {
            children: "⌥"
          }), ". Erase ", m.jsx("kbd", {
            children: "E"
          }), " clears, and ", m.jsx("kbd", {
            children: "["
          }), " ", m.jsx("kbd", {
            children: "]"
          }), " ", "size the brush."]
        })]
      }), m.jsxs("section", {
        children: [m.jsx("h4", {
          children: "The day and the weather"
        }), m.jsx("p", {
          children: "The slider in the bar is the hour, and play lets the day go on. The chip beside it has the weather, clear to a shower, and the wind. Drag the compass’s needle for the wind, or the sun’s orb round the board for the hour."
        })]
      }), m.jsxs("section", {
        children: [m.jsx("h4", {
          children: "Views and stills"
        }), m.jsxs("p", {
          children: ["Frame the board ", m.jsx("kbd", {
            children: "B"
          }), ", plan view ", m.jsx("kbd", {
            children: "U"
          }), ", measure", " ", m.jsx("kbd", {
            children: "M"
          }), ", photo mode ", m.jsx("kbd", {
            children: "P"
          }), ". ", m.jsx("kbd", {
            children: "K"
          }), " flies through the places on the land. Trace path-traces the view as a still. Undo", " ", m.jsx("kbd", {
            children: "⌘Z"
          }), ", the history ", m.jsx("kbd", {
            children: "Y"
          }), "."]
        })]
      }), m.jsxs("section", {
        children: [m.jsx("h4", {
          children: "Projects and settings"
        }), m.jsxs("p", {
          children: ["What you build is saved as you go: ", m.jsx("kbd", {
            children: "O"
          }), " has your projects, new land and files to share, ", m.jsx("kbd", {
            children: "⌘S"
          }), " saves now. Top right, everything that makes it: ", m.jsx("kbd", {
            children: "`"
          }), " opens it, ", m.jsx("kbd", {
            children: "/"
          }), " ", "searches, and the link copies this view with what you’ve changed."]
        })]
      })]
    }), m.jsx("h3", {
      children: "How it’s made"
    }), m.jsxs("div", {
      className: "coach__cols",
      children: [m.jsxs("section", {
        children: [m.jsx("h4", {
          children: "The land"
        }), m.jsx("p", {
          children: "A square 4.8 km across, cut from a small planet’s face and laid flat: its hills, rivers and lakes are the planet’s own, its ground a point every 7.5 m, painted by height, water and slope. New land grows another."
        })]
      }), m.jsxs("section", {
        children: [m.jsx("h4", {
          children: "The places"
        }), m.jsx("p", {
          children: "Homesteads planned lot by lot, a house, sheds, a garden and a track to the road. Villages are lanes round a green; towns have cross and back streets, a market, shops, an inn, a mill by water and a belt of fields. Roads are routed over the land and bridged."
        })]
      }), m.jsxs("section", {
        children: [m.jsx("h4", {
          children: "Trees and grass"
        }), m.jsx("p", {
          children: "This Green Earth’s trees, 34 kinds, each standing where the land suits it, by its height and its water and the forest you paint. Near the camera, grass, crops, reeds and hedgerows."
        })]
      }), m.jsxs("section", {
        children: [m.jsx("h4", {
          children: "The sky"
        }), m.jsx("p", {
          children: "The big planet’s air, Rayleigh and Mie, over the board. Cumulus from its cloud model, marched at half size, fed in upwind as the wind carries them; their shadows go over the land, and the rain falls from them."
        })]
      }), m.jsxs("section", {
        children: [m.jsx("h4", {
          children: "The stills"
        }), m.jsx("p", {
          children: "Trace takes the view as it stands: the trees in leaves, the light through them, every blade of grass, the buildings and the water, path-traced and denoised, the live air and clouds laid over it. Adjust it after."
        })]
      }), m.jsxs("section", {
        children: [m.jsx("h4", {
          children: "The picture"
        }), m.jsx("p", {
          children: "three.js on WebGPU, its shaders in TSL. The map’s instruments are drawn over it: the frame and its rails, the land’s profile along the edge, the compass and the sun’s arc."
        })]
      })]
    }), m.jsxs("p", {
      className: "coach__credits",
      children: ["Path tracing by", " ", m.jsx("a", {
        href: "https://github.com/gkjohnson/three-gpu-pathtracer",
        children: "three-gpu-pathtracer"
      }), " ", "and", " ", m.jsx("a", {
        href: "https://github.com/gkjohnson/three-mesh-bvh",
        children: "three-mesh-bvh"
      }), ", both by ", m.jsx("a", {
        href: "https://github.com/gkjohnson",
        children: "Garrett Johnson"
      }), "; denoising by", " ", m.jsx("a", {
        href: "https://github.com/pissang/oidn-webgpu",
        children: "oidn-webgpu"
      }), " (", m.jsx("a", {
        href: "https://github.com/pissang",
        children: "pissang"
      }), "), on Intel’s Open Image Denoise; drawn with ", m.jsx("a", {
        href: "https://threejs.org",
        children: "three.js"
      }), "."]
    })]
  }),
  va = "homesteader-project",
  gs = 1;
class q extends Error {}
const xa = a => Math.round(a * 1e3);

function Mn(a, e = 1) {
  const t = new Array(a.length),
    s = new Array(e).fill(0);
  for (let n = 0; n < a.length; n++) {
    const i = xa(a[n]);
    t[n] = i - s[n % e], s[n % e] = i
  }
  return t
}

function _n(a, e = 1) {
  const t = new Array(a.length),
    s = new Array(e).fill(0);
  for (let n = 0; n < a.length; n++) {
    const i = s[n % e] + a[n];
    s[n % e] = i, t[n] = i / 1e3
  }
  return t
}

function _l(a) {
  const e = [];
  let t = !1,
    s = 0;
  for (const n of a) n === t ? s++ : (e.push(s), t = n, s = 1);
  return (s || e.length) && e.push(s), e
}

function Sl(a, e) {
  const t = [];
  let s = !1;
  for (const n of a) {
    for (let i = 0; i < n && t.length < e; i++) t.push(s);
    s = !s
  }
  for (; t.length < e;) t.push(!1);
  return t
}

function Sn(a, e) {
  for (; e >= 128;) a.push(e & 127 | 128), e = Math.floor(e / 128);
  a.push(e)
}

function Tl(a, e) {
  if (a.length !== e.length) throw new Error("layers of two sizes");
  const t = [],
    s = e.length;
  let n = 0,
    i = !1;
  for (; n < s;) {
    const r = n;
    for (; n < s && a[n] === e[n];) n++;
    if (n >= s) break;
    const o = n - r,
      h = n;
    let l = n;
    for (; l < s;) {
      if (a[l] !== e[l]) {
        l++;
        continue
      }
      let u = l;
      for (; u < s && u - l < 4 && a[u] === e[u];) u++;
      if (u - l >= 4 || u >= s) break;
      l = u
    }
    Sn(t, o), Sn(t, l - h);
    for (let u = h; u < l; u++) t.push(e[u]);
    i = !0, n = l
  }
  return i ? Uint8Array.from(t) : null
}

function Ll(a, e) {
  let t = 0,
    s = 0;
  const n = () => {
    let i = 0,
      r = 1;
    for (;;) {
      if (t >= a.length) throw new q("The forest is cut short");
      const o = a[t++];
      if (i += (o & 127) * r, o < 128) return i;
      r *= 128
    }
  };
  for (; t < a.length;) {
    s += n();
    const i = n();
    if (s + i > e.length || t + i > a.length) throw new q("The forest doesn’t fit the land");
    e.set(a.subarray(t, t + i), s), t += i, s += i
  }
  return e
}

function kt(a) {
  let e = "";
  for (let t = 0; t < a.length; t += 32768) e += String.fromCharCode(...a.subarray(t, t + 32768));
  return btoa(e)
}

function ka(a) {
  const e = atob(a),
    t = new Uint8Array(e.length);
  for (let s = 0; s < e.length; s++) t[s] = e.charCodeAt(s);
  return t
}
async function Ma(a, e) {
  const t = new Response(new Blob([a]).stream().pipeThrough(e));
  return new Uint8Array(await t.arrayBuffer())
}
async function _a(a) {
  if (typeof CompressionStream > "u") return {
    bytes: a,
    deflated: !1
  };
  try {
    return {
      bytes: await Ma(a, new CompressionStream("deflate-raw")),
      deflated: !0
    }
  } catch {
    return {
      bytes: a,
      deflated: !1
    }
  }
}
async function Sa(a) {
  if (typeof DecompressionStream > "u") throw new q("This browser can’t read a packed save");
  try {
    return await Ma(a, new DecompressionStream("deflate-raw"))
  } catch {
    throw new q("The save is damaged")
  }
}
async function Tn(a) {
  const e = await _a(a);
  return `${e.deflated?"z":"r"}:${kt(e.bytes)}`
}
async function Ln(a) {
  const e = a.slice(0, 2);
  let t;
  try {
    t = ka(a.slice(2))
  } catch {
    throw new q("The save is damaged")
  }
  if (e === "z:") return Sa(t);
  if (e === "r:") return t;
  throw new q("The save is damaged")
}
const $l = a => ({
    k: a.kind,
    n: a.name,
    p: Mn(a.points.flat(), 2),
    h: Mn(a.heights),
    b: _l(a.bridge),
    j: a.joined.flat().map(e => xa(e) / 1e3),
    ...a.first ? {
      f: a.first
    } : {}
  }),
  $n = a => {
    const e = [];
    for (let t = 0; t + 1 < a.length; t += 2) e.push([a[t], a[t + 1]]);
    return e
  };

function El(a) {
  if (!a || !Array.isArray(a.p) || !Array.isArray(a.h) || !["road", "street", "track"].includes(a.k)) return null;
  const e = $n(_n(a.p, 2));
  if (e.length < 2) return null;
  const t = _n(a.h);
  return t.length !== e.length ? null : {
    kind: a.k,
    name: String(a.n ?? ""),
    points: e,
    heights: t,
    bridge: Sl(Array.isArray(a.b) ? a.b : [], e.length),
    joined: $n(Array.isArray(a.j) ? a.j.map(Number) : []),
    ...Number.isInteger(a.f) && a.f > 0 ? {
      first: a.f
    } : {}
  }
}
const Ta = a => a && a.some(e => e !== 0) ? new Uint8Array(a.buffer, a.byteOffset, a.byteLength) : null;

function La(a, e, t, s) {
  return {
    format: va,
    version: gs,
    name: a.name,
    seed: a.seed,
    view: a.view,
    saved: a.saved,
    board: {
      face: e.face,
      groups: e.groups,
      nextGroup: e.nextGroup,
      steads: e.steads,
      roads: e.roads.map($l),
      tracks: e.tracks,
      density: t,
      forest: s,
      planted: e.planted
    }
  }
}
async function Ut(a, e) {
  const t = Ta(e.density);
  return La(a, e, t ? await Tn(t) : null, e.forest ? await Tn(e.forest) : null)
}

function jl(a, e) {
  const t = Ta(e.density);
  return La(a, e, t ? `r:${kt(t)}` : null, e.forest ? `r:${kt(e.forest)}` : null)
}
const qt = {},
  ie = a => typeof a == "number" && Number.isFinite(a),
  Al = ["homestead", "hamlet", "fields", "village", "town"];
async function Kt(a) {
  var p;
  if (!a || typeof a != "object") throw new q("That isn’t a Homesteader project");
  const e = a;
  if (e.format !== va) throw new q("That isn’t a Homesteader project");
  let t = Number(e.version);
  if (!Number.isInteger(t) || t < 1) throw new q("That project’s version can’t be read");
  if (t > gs) throw new q("That project was saved by a newer Homesteader: reload the page to read it");
  for (; t < gs;)(p = qt[t]) == null || p.call(qt, e), t++;
  const s = Number(e.seed);
  if (!Number.isInteger(s) || s <= 0) throw new q("That project has no land");
  const n = e.board ?? {},
    i = (Array.isArray(n.steads) ? n.steads : []).filter(f => !!f && ie(f.x) && ie(f.z) && ie(f.seed)),
    r = (Array.isArray(n.roads) ? n.roads : []).map(El).filter(f => !!f),
    o = (Array.isArray(n.groups) ? n.groups : []).filter(f => !!f && ie(f.id) && ie(f.x) && ie(f.z) && Al.includes(f.kind)).map(f => ({
      id: f.id,
      kind: f.kind,
      x: f.x,
      z: f.z,
      ...ie(f.reach) ? {
        reach: f.reach
      } : {},
      steads: (Array.isArray(f.steads) ? f.steads : []).filter(b => Number.isInteger(b) && b >= 0 && b < i.length),
      joined: (Array.isArray(f.joined) ? f.joined : []).filter(ie)
    })),
    h = (Array.isArray(n.tracks) ? n.tracks : []).filter(f => Array.isArray(f) && Number.isInteger(f[0]) && Number.isInteger(f[1]) && f[0] >= 0 && f[0] < i.length && f[1] >= -1 && f[1] < r.length);
  let l = null;
  if (typeof n.density == "string") {
    const f = await Ln(n.density);
    if (f.byteLength % 4) throw new q("The towns are damaged");
    l = new Float32Array(f.buffer.slice(f.byteOffset, f.byteOffset + f.byteLength))
  }
  const u = typeof n.forest == "string" ? await Ln(n.forest) : null,
    c = (Array.isArray(n.planted) ? n.planted : []).filter(f => Array.isArray(f) && f.length === 3 && f.every(ie)),
    d = Math.max(ie(n.nextGroup) ? n.nextGroup : 1, ...o.map(f => f.id + 1));
  return {
    meta: {
      name: typeof e.name == "string" ? e.name : "A project",
      seed: s,
      view: typeof e.view == "string" ? e.view : "",
      saved: ie(e.saved) ? e.saved : Date.now()
    },
    board: {
      face: ie(n.face) ? n.face : 0,
      groups: o,
      nextGroup: d,
      steads: i,
      roads: r,
      tracks: h,
      density: l,
      forest: u,
      planted: c
    }
  }
}
async function En(a) {
  const e = new TextEncoder().encode(JSON.stringify(a));
  return _a(e)
}
async function Nl(a, e) {
  const t = e ? await Sa(a) : a;
  try {
    return JSON.parse(new TextDecoder().decode(t))
  } catch {
    throw new q("The save is damaged")
  }
}

function Rl(a) {
  const e = a.board;
  return e ? e.land.forest[e.spec.face].slice() : null
}

function jn(a, e) {
  const t = a.projectParts();
  if (!t) return null;
  const s = new Map,
    n = [];
  for (const d of t.steads.steads.values()) {
    if (d.going) continue;
    s.set(d.id, n.length);
    const {
      x: p,
      z: f,
      seed: b,
      place: y,
      character: w,
      metres: v,
      fieldsOnly: x,
      set: T
    } = d, {
      plots: _,
      frame: k,
      hut: E
    } = d, S = {
      x: p,
      z: f,
      seed: b,
      place: y
    };
    w !== void 0 && (S.character = w), v !== void 0 && (S.metres = v), x && (S.fieldsOnly = !0), T !== void 0 && (S.set = T), _ && (S.plots = _), k && (S.frame = k), E !== void 0 && (S.hut = E), n.push(S)
  }
  const i = new Map,
    r = [];
  for (const d of t.roads.roads.values()) d.going || (i.set(d.id, r.length), r.push({
    kind: d.kind,
    name: d.name,
    points: d.points.map(([p, f]) => [p, f]),
    heights: d.heights.slice(),
    bridge: d.bridge.slice(),
    joined: d.joined.map(([p, f]) => [p, f]),
    ...d.first ? {
      first: d.first
    } : {}
  }));
  const o = [];
  for (const d of t.groups.values()) {
    const p = d.steads.map(f => s.get(f)).filter(f => f !== void 0);
    n.forEach((f, b) => {
      f.set === d.id && !p.includes(b) && p.push(b)
    }), o.push({
      id: d.id,
      kind: d.kind,
      x: d.x,
      z: d.z,
      ...d.reach !== void 0 ? {
        reach: d.reach
      } : {},
      steads: p,
      joined: [...d.joined]
    })
  }
  const h = [];
  for (const [d, p] of t.tracks) {
    const f = s.get(d);
    f !== void 0 && h.push([f, i.get(p) ?? -1])
  }
  const l = t.towns.density.some(d => d !== 0) ? t.towns.density.slice() : null,
    u = t.board.spec.face,
    c = e ? Tl(e, t.board.land.forest[u]) : null;
  return {
    face: u,
    groups: o,
    nextGroup: t.nextGroup(),
    steads: n,
    roads: r,
    tracks: h,
    density: l,
    forest: c,
    planted: t.forest.plantings.map(([d, p, f]) => [d, p, f])
  }
}

function An(a) {
  return !a.groups.length && !a.steads.length && !a.roads.length && !a.density && !a.forest && !a.planted.length
}

function Nn(a, e) {
  const t = a.projectParts();
  if (!t) return !1;
  const {
    board: s,
    roads: n,
    steads: i,
    towns: r,
    forest: o
  } = t;
  for (const [c, d, p] of e.planted) o.plant(c, d, p);
  const h = e.roads.map(c => {
      const d = n.add(c.points, c.kind, {
        name: c.name,
        laid: {
          points: c.points,
          heights: c.heights,
          bridge: c.bridge,
          joined: c.joined,
          first: c.first
        }
      });
      return d && (d.age = 1e4), (d == null ? void 0 : d.id) ?? -1
    }),
    l = e.steads.map(c => i.add({
      ...c,
      grown: !0
    }).id);
  for (const c of e.groups) {
    const d = {
      id: c.id,
      kind: c.kind,
      x: c.x,
      z: c.z,
      steads: c.steads.map(p => l[p]).filter(p => p !== void 0),
      joined: new Set(c.joined)
    };
    c.reach !== void 0 && (d.reach = c.reach), t.groups.set(c.id, d)
  }
  t.setNextGroup(Math.max(t.nextGroup(), e.nextGroup, ...e.groups.map(c => c.id + 1)));
  for (const [c, d] of e.tracks) {
    const p = l[c];
    p !== void 0 && t.tracks.set(p, d >= 0 ? h[d] : -1)
  }
  e.density && e.density.length === r.density.length && r.density.set(e.density);
  const u = s.spec.face;
  return e.forest && e.face === u && (Cl(e.forest, s.land.forest[u]), s.land.restamp(u, 0, 0, gt - 1, gt - 1)), r.layout(), !0
}

function Cl(a, e) {
  const t = e.slice();
  try {
    Ll(a, t), e.set(t)
  } catch (s) {
    console.warn("Homesteader project: the forest", s)
  }
}
const ws = "homesteader.projects",
  et = a => `homesteader.picture.${a}`,
  Mt = a => `homesteader.save.${a}`;

function ae() {
  try {
    return window.localStorage ?? null
  } catch {
    return null
  }
}

function zl() {
  var e;
  const a = {
    version: 1,
    last: null,
    projects: []
  };
  try {
    const t = (e = ae()) == null ? void 0 : e.getItem(ws);
    if (!t) return a;
    const s = JSON.parse(t);
    return Array.isArray(s.projects) ? {
      version: 1,
      last: typeof s.last == "string" ? s.last : null,
      projects: s.projects.filter(n => !!n && typeof n.id == "string" && typeof n.name == "string")
    } : a
  } catch {
    return a
  }
}

function Fl(a, e) {
  var s;
  const t = JSON.stringify({
    version: 1,
    last: a,
    projects: e
  });
  try {
    const n = ae();
    return n ? (n.setItem(ws, t), !0) : !1
  } catch {
    if (Hl(e)) try {
      return (s = ae()) == null || s.setItem(ws, t), !0
    } catch {
      return !1
    }
    return !1
  }
}

function Pl(a) {
  var e;
  try {
    return ((e = ae()) == null ? void 0 : e.getItem(et(a))) ?? null
  } catch {
    return null
  }
}

function bs(a, e) {
  const t = ae();
  if (!t) return !1;
  try {
    return e ? t.setItem(et(a), e) : t.removeItem(et(a)), !0
  } catch {
    return !1
  }
}

function Hl(a) {
  const e = ae();
  if (!e) return !1;
  const t = a.slice().sort((n, i) => n.changed - i.changed).slice(0, Math.max(1, Math.floor(a.length / 3)));
  let s = !1;
  for (const n of t) try {
    e.getItem(et(n.id)) !== null && (e.removeItem(et(n.id)), s = !0)
  } catch {}
  return s
}
const Il = "homesteader",
  _t = "saves";
let Rn = null;

function Es() {
  return Rn ?? (Rn = new Promise(a => {
    let e = !1;
    const t = s => {
      e || (e = !0, a(s))
    };
    setTimeout(() => t(null), 4e3);
    try {
      const s = indexedDB.open(Il, 1);
      s.onupgradeneeded = () => {
        s.result.objectStoreNames.contains(_t) || s.result.createObjectStore(_t)
      }, s.onsuccess = () => t(s.result), s.onerror = () => t(null), s.onblocked = () => t(null)
    } catch {
      t(null)
    }
  })), Rn
}

function js(a, e, t) {
  return new Promise((s, n) => {
    try {
      const i = a.transaction(_t, e),
        r = t(i.objectStore(_t));
      i.oncomplete = () => s(r.result), i.onerror = () => n(i.error ?? r.error), i.onabort = () => n(i.error ?? new Error("aborted"))
    } catch (i) {
      n(i)
    }
  })
}
async function Vt(a, e) {
  var s;
  const t = await Es();
  if (t) try {
    await js(t, "readwrite", n => n.put(e, a));
    try {
      (s = ae()) == null || s.removeItem(Mt(a))
    } catch {}
    return "db"
  } catch {}
  try {
    const n = ae();
    return n ? (n.setItem(Mt(a), `${e.deflated?"z":"r"}:${kt(e.bytes)}`), "local") : null
  } catch {
    return null
  }
}
async function Cn(a, e) {
  var t;
  if (e === "db") {
    const s = await Es();
    if (!s) return null;
    try {
      const n = await js(s, "readonly", i => i.get(a));
      return n && n.bytes instanceof Uint8Array ? n : null
    } catch {
      return null
    }
  }
  try {
    const s = (t = ae()) == null ? void 0 : t.getItem(Mt(a));
    return s ? {
      bytes: ka(s.slice(2)),
      deflated: s[0] === "z"
    } : null
  } catch {
    return null
  }
}
async function Ol(a) {
  var t;
  try {
    (t = ae()) == null || t.removeItem(Mt(a))
  } catch {}
  bs(a, null);
  const e = await Es();
  if (e) try {
    await js(e, "readwrite", s => s.delete(a))
  } catch {}
}

function Yt() {
  return `${Date.now().toString(36)}${Math.random().toString(36).slice(2,7)}`
}
const As = "homesteader.rescue";

function Dl(a, e, t) {
  var s;
  try {
    return (s = ae()) == null || s.setItem(As, JSON.stringify({
      id: a,
      saved: e,
      file: t
    })), !0
  } catch {
    return !1
  }
}

function Bl() {
  var a;
  try {
    const e = (a = ae()) == null ? void 0 : a.getItem(As);
    if (!e) return null;
    const t = JSON.parse(e);
    return typeof t.id != "string" || typeof t.saved != "number" ? null : {
      id: t.id,
      saved: t.saved,
      file: t.file
    }
  } catch {
    return null
  }
}

function Jt() {
  var a;
  try {
    (a = ae()) == null || a.removeItem(As)
  } catch {}
}
const Gl = 700,
  Wl = 1500,
  Ul = 400,
  ql = 2e3,
  Kl = ["at", "cam", "hour", "pace", "tool"],
  Xt = "Can’t save here: this window keeps nothing (a private window?) or it’s full. Export to keep a copy.";

function qe(a) {
  const e = new URLSearchParams(a);
  for (const t of Kl) e.delete(t);
  return e.toString()
}

function Vl(a) {
  let e = 0;
  for (const s of a.roads)
    if (s.kind !== "track")
      for (let n = 1; n < s.points.length; n++) {
        const [i, r] = s.points[n - 1], [o, h] = s.points[n];
        e += Math.hypot(o - i, h - r)
      }
  const t = s => a.groups.filter(n => n.kind === s);
  return {
    homes: a.steads.filter(s => !s.fieldsOnly).length,
    km: Math.round(e / 10) / 100,
    hamlets: t("hamlet").length,
    villages: t("village").length,
    towns: t("town").length,
    fields: a.steads.reduce((s, n) => {
      var i;
      return s + (((i = n.plots) == null ? void 0 : i.length) ?? 0)
    }, 0)
  }
}
class Yl {
  constructor(e, t) {
    g(this, "entries", []);
    g(this, "current", null);
    g(this, "state", "fresh");
    g(this, "problem", null);
    g(this, "toast", null);
    g(this, "opening", null);
    g(this, "version", 0);
    g(this, "scene");
    g(this, "links", null);
    g(this, "hooks");
    g(this, "listeners", new Set);
    g(this, "base", null);
    g(this, "seen", "");
    g(this, "savedAt", "");
    g(this, "seenLand", "");
    g(this, "timer", 0);
    g(this, "poll", 0);
    g(this, "viewWritten", 0);
    g(this, "queue", Promise.resolve());
    g(this, "lastId", null);
    g(this, "continuing", null);
    g(this, "early", null);
    g(this, "rescue", null);
    g(this, "restoring", !1);
    g(this, "pictures", new Map);
    g(this, "planets", new Map);
    g(this, "stops", []);
    this.scene = e, this.hooks = t;
    const s = zl();
    this.entries = s.projects.sort((o, h) => h.changed - o.changed), this.lastId = s.last;
    const n = Bl();
    n && this.entries.some(o => o.id === n.id) ? this.rescue = n : n && Jt(), this.poll = window.setInterval(() => this.look(), Ul);
    const i = () => {
        this.dirty() && (this.keepNow(), this.save("leave"))
      },
      r = () => {
        document.visibilityState === "hidden" && i()
      };
    addEventListener("pagehide", i), document.addEventListener("visibilitychange", r), this.stops.push(() => {
      removeEventListener("pagehide", i), document.removeEventListener("visibilitychange", r)
    })
  }
  subscribe(e) {
    return this.listeners.add(e), () => {
      this.listeners.delete(e)
    }
  }
  emit() {
    this.version++;
    for (const e of this.listeners) e()
  }
  say(e, t = !1) {
    this.toast = {
      text: e,
      at: performance.now(),
      bad: t
    }, this.emit()
  }
  picture(e) {
    return this.pictures.has(e) || this.pictures.set(e, Pl(e)), this.pictures.get(e) ?? null
  }
  get coming() {
    return this.opening ? this.entries.find(e => e.id === this.opening) ?? null : this.continuing
  }
  get bytes() {
    return this.entries.reduce((e, t) => e + (t.bytes || 0), 0)
  }
  start(e) {
    const t = this.entries.find(o => o.id === this.lastId) ?? null;
    if (!t) return e;
    const s = _s(e),
      n = s.seed === void 0 && !s.camera && s.hour === void 0 && s.hourRate === void 0 && !s.tool && s.settings.size === 0,
      i = s.seed ?? es.seed;
    if (!n && i !== t.seed || (this.continuing = t, this.early = this.load(t), this.early.catch(() => {}), !n)) return e;
    const r = ni(new URLSearchParams(e));
    return [t.view, r].filter(Boolean).join("&")
  }
  follow(e) {
    this.links = e
  }
  boarded() {
    const e = this.scene.board;
    if (this.base = Rl(this.scene), e && this.remember(e.land.planet.spec.seed, e.land.planet), this.restoring) return;
    const t = this.continuing;
    if (t && t.seed === (e == null ? void 0 : e.land.planet.spec.seed)) {
      this.bringBack(t);
      return
    }
    this.continuing = null, this.early = null, this.current = null, this.state = "fresh", this.settle(), this.emit()
  }
  async bringBack(e) {
    var n;
    this.restoring = !0;
    const t = this.scene.board;
    let s = !1;
    try {
      const i = await (this.early ?? this.load(e));
      if (this.scene.board !== t) return;
      if (!Nn(this.scene, i.board)) throw new Error("no board");
      this.current = e, this.state = "saved", this.lastId = e.id, s = !0, this.say(`Back where you left off · ${e.name}`)
    } catch (i) {
      console.warn("Homesteader: the last project", i), this.current = null, this.state = "fresh", this.say(i instanceof q ? `Couldn’t bring back ${e.name}: ${i.message}` : `Couldn’t bring back ${e.name}`, !0)
    } finally {
      const i = ((n = this.rescue) == null ? void 0 : n.id) === e.id;
      this.early = null, this.continuing = null, this.restoring = !1, this.settle(), s && i && this.save("auto"), this.hooks.changed(), this.emit()
    }
  }
  leave() {
    this.restoring || this.dirty() && this.save("leave")
  }
  dispose() {
    clearInterval(this.poll), clearTimeout(this.timer), this.dirty() && this.save("leave");
    for (const e of this.stops) e();
    this.listeners.clear()
  }
  signature() {
    const e = this.scene.projectParts();
    return e ? [this.scene.history.revision, e.roads.version, e.steads.steads.size, e.forest.plantings.length].join(":") : ""
  }
  view() {
    var t;
    const e = ((t = this.links) == null ? void 0 : t.href()) ?? "";
    return ai(e)
  }
  settle() {
    this.seen = this.savedAt = this.signature(), this.seenLand = qe(this.view())
  }
  dirty() {
    if (!this.scene.board || this.restoring) return !1;
    if (this.signature() !== this.savedAt) return !0;
    const e = this.current;
    return !!e && qe(this.view()) !== qe(e.view)
  }
  look() {
    if (this.restoring || this.opening || !this.scene.board) return;
    const e = this.signature();
    e !== this.seen && (this.seen = e, e !== this.savedAt && this.soon(Gl));
    const t = this.current,
      s = this.view(),
      n = qe(s);
    if (n !== this.seenLand && (this.seenLand = n, t && n !== qe(t.view) && this.soon(Wl)), !t || s === t.view || this.timer) return;
    const i = performance.now();
    i - this.viewWritten < ql || (this.viewWritten = i, t.view = s, this.writeList())
  }
  soon(e) {
    clearTimeout(this.timer), this.timer = window.setTimeout(() => {
      this.timer = 0, this.save("auto")
    }, e), this.state !== "failed" && (this.state = "waiting"), this.emit()
  }
  writeList() {
    return this.current && (this.lastId = this.current.id), Fl(this.lastId, this.entries)
  }
  nameNow() {
    var s;
    const e = this.scene.projectParts(),
      t = ((s = this.scene.board) == null ? void 0 : s.land.planet.spec.seed) ?? 0;
    if (e) {
      const n = [...e.groups.values()];
      for (const i of ["town", "village", "hamlet", "homestead"])
        for (const r of n) {
          if (r.kind !== i) continue;
          const o = e.nameOf(r);
          if (o) return o
        }
    }
    return `${Gi(t,"village").split(" ")[0]} Valley`
  }
  countsNow() {
    const e = this.scene.counts(),
      t = this.scene.projectParts(),
      s = n => t ? [...t.groups.values()].filter(i => i.kind === n).length : 0;
    return {
      homes: e.homes + e.buildings,
      km: Math.round(e.km * 100) / 100,
      hamlets: s("hamlet"),
      villages: s("village"),
      towns: s("town"),
      fields: e.fields
    }
  }
  entryNow() {
    const e = this.scene.board;
    if (!e) return null;
    const t = e.land.planet.spec.seed,
      s = Date.now(),
      n = this.current ?? {
        id: Yt(),
        name: "",
        named: !1,
        seed: t,
        created: s,
        changed: s,
        counts: this.countsNow(),
        view: "",
        bytes: 0,
        where: "db"
      };
    return this.current = n, n.view = this.view(), n.changed = s, n.seed = t, n.counts = this.countsNow(), n.named || (n.name = this.freeName(this.nameNow(), n)), n
  }
  metaOf(e) {
    return {
      name: e.name,
      seed: e.seed,
      view: e.view,
      saved: e.changed
    }
  }
  save(e = "auto") {
    clearTimeout(this.timer), this.timer = 0;
    const t = this.scene;
    if (this.restoring || !t.board) return Promise.resolve(!1);
    const s = jn(t, this.base);
    if (!s) return Promise.resolve(!1);
    const n = this.signature();
    if (!this.current && An(s) && e !== "asked") return this.savedAt = n, this.state = "fresh", this.emit(), Promise.resolve(!1);
    const i = this.entryNow();
    if (!i) return Promise.resolve(!1);
    const r = this.metaOf(i);
    return this.savedAt = n, this.state = "saving", this.emit(), this.enqueue(async () => {
      var h;
      let o = null;
      try {
        const l = await En(await Ut(r, s));
        o = await Vt(i.id, l), o && (i.where = o, i.bytes = l.bytes.length)
      } catch (l) {
        console.warn("Homesteader: saving", l)
      }
      if (!o) return this.current === i && (this.savedAt = "", this.state = "failed"), this.problem = Xt, this.emit(), !1;
      if (this.problem = null, ((h = this.rescue) == null ? void 0 : h.id) === i.id && this.rescue.saved <= r.saved && (this.rescue = null, Jt()), this.entries.includes(i) || this.entries.unshift(i), this.entries.sort((l, u) => u.changed - l.changed), e !== "leave") {
        const l = await this.grab();
        l && bs(i.id, l) && this.pictures.set(i.id, l)
      }
      return this.writeList() || (this.problem = Xt), this.current === i && (this.state = this.timer ? "waiting" : "saved"), this.emit(), !0
    })
  }
  keepNow() {
    const e = jn(this.scene, this.base);
    if (!e || !this.current && An(e)) return;
    const t = this.entryNow();
    if (!t) return;
    const s = jl(this.metaOf(t), e);
    Dl(t.id, t.changed, s) && (this.rescue = {
      id: t.id,
      saved: t.changed,
      file: s
    }, this.entries.includes(t) || this.entries.unshift(t), this.writeList())
  }
  async saveNow() {
    var t;
    await this.save("asked") ? this.say(`Saved · ${((t=this.current)==null?void 0:t.name)??""}`) : this.problem && this.say(this.problem, !0)
  }
  async flush() {
    (this.dirty() || this.timer) && await this.save("auto"), await this.queue
  }
  enqueue(e) {
    const t = this.queue.then(e, e);
    return this.queue = t.catch(() => {}), t
  }
  grab() {
    const {
      stage: e
    } = this.scene;
    return document.hidden ? Promise.resolve(null) : new Promise(t => {
      let s = !1;
      const n = r => {
          s || (s = !0, t(r))
        },
        i = e.onFrame(() => {
          i(), queueMicrotask(() => {
            try {
              const r = e.canvas,
                o = 240,
                h = 150,
                l = document.createElement("canvas");
              l.width = o, l.height = h;
              const u = l.getContext("2d");
              if (!u || !r.width || !r.height) return n(null);
              const c = Math.max(o / r.width, h / r.height),
                d = o / c,
                p = h / c;
              u.drawImage(r, (r.width - d) / 2, (r.height - p) / 2, d, p, 0, 0, o, h), n(l.toDataURL("image/jpeg", .72))
            } catch {
              n(null)
            }
          })
        });
      setTimeout(() => {
        i(), n(null)
      }, 2e3)
    })
  }
  async load(e) {
    const t = this.rescue;
    if ((t == null ? void 0 : t.id) === e.id) try {
      return await Kt(t.file)
    } catch (n) {
      console.warn("Homesteader: the copy kept as the page went", n)
    }
    const s = await Cn(e.id, e.where);
    if (!s) throw new q("its save isn’t here any more");
    return Kt(await Nl(s.bytes, s.deflated))
  }
  remember(e, t) {
    for (this.planets.delete(e), this.planets.set(e, t); this.planets.size > 3;) this.planets.delete(this.planets.keys().next().value)
  }
  landFor(e) {
    const t = this.planets.get(e);
    return t ? Promise.resolve(t) : Wi(Ui(e)).catch(() => this.scene.make(e))
  }
  async open(e) {
    var n, i, r;
    const t = this.entries.find(o => o.id === e);
    if (!t || this.opening || t === this.current) return;
    this.opening = e, this.emit(), await this.flush(), this.hooks.busy(`Opening ${t.name}`);
    let s = !1;
    try {
      const o = await this.load(t),
        h = await this.landFor(o.meta.seed);
      this.hooks.busy(`Opening ${t.name}`), this.restoring = !0;
      const l = (n = this.links) == null ? void 0 : n.put(t.view || o.meta.view);
      if (this.current = null, this.state = "fresh", this.scene.show(h), !Nn(this.scene, o.board)) throw new q("there was no board to put it on");
      const u = this.scene.board;
      u && ((i = this.scene.camera) == null || i.snap((l == null ? void 0 : l.camera) ?? St.startPose(u))), this.current = t, this.state = "saved", this.writeList(), this.say(`Opened · ${t.name}`), s = !0
    } catch (o) {
      console.warn("Homesteader: opening a project", o), this.say(o instanceof q ? `Couldn’t open ${t.name}: ${o.message}` : `Couldn’t open ${t.name}`, !0)
    } finally {
      this.restoring = !1, this.opening = null, this.settle(), s && ((r = this.rescue) == null ? void 0 : r.id) === t.id && this.save("auto"), this.hooks.busy(null), this.hooks.changed(), this.emit()
    }
  }
  async newLand() {
    await this.flush(), await this.scene.newWorld()
  }
  async startAgain() {
    var t;
    const e = (t = this.scene.board) == null ? void 0 : t.land.planet;
    e && (await this.flush(), this.scene.show(e), this.say("A bare board, on the same land"))
  }
  rename(e, t) {
    const s = this.entries.find(i => i.id === e),
      n = t.trim().slice(0, 80);
    !s || !n || n === s.name || (s.name = n, s.named = !0, this.writeList(), this.emit())
  }
  freeName(e, t) {
    const s = new Set(this.entries.filter(i => i !== t).map(i => i.name));
    if (!s.has(e)) return e;
    const n = e.replace(/ \d+$/, "");
    for (let i = 2;; i++)
      if (!s.has(`${n} ${i}`)) return `${n} ${i}`
  }
  async duplicate(e) {
    const t = this.entries.find(h => h.id === e);
    if (!t) return;
    t === this.current && await this.flush();
    const s = await Cn(t.id, t.where),
      n = Date.now(),
      i = {
        ...t,
        counts: {
          ...t.counts
        },
        id: Yt(),
        name: this.freeName(`${t.name} copy`),
        named: !0,
        created: n,
        changed: n
      },
      r = s ? await Vt(i.id, s) : null;
    if (!r) {
      this.say(`Couldn’t copy ${t.name}`, !0);
      return
    }
    i.where = r;
    const o = this.picture(t.id);
    o && bs(i.id, o) && this.pictures.set(i.id, o), this.entries.unshift(i), this.writeList(), this.say(`Copied · ${i.name}`)
  }
  async remove(e) {
    var n, i;
    const t = this.entries.find(r => r.id === e);
    if (!t) return;
    const s = t === this.current;
    if (s && (clearTimeout(this.timer), this.timer = 0), await this.queue, this.entries = this.entries.filter(r => r !== t), this.pictures.delete(e), this.lastId === e && (this.lastId = null), ((n = this.rescue) == null ? void 0 : n.id) === e && (this.rescue = null, Jt()), t === this.current && (this.current = null, this.savedAt = this.signature()), this.writeList(), this.emit(), await Ol(e), s) {
      const r = (i = this.scene.board) == null ? void 0 : i.land.planet;
      r && this.scene.show(r)
    }
    this.say(`Deleted · ${t.name}`)
  }
  async fileText(e) {
    const t = this.entries.find(i => i.id === e);
    if (!t) throw new q("That project isn’t here");
    t === this.current && await this.flush();
    const s = await this.load(t),
      n = await Ut({
        ...s.meta,
        name: t.name,
        view: t.view || s.meta.view
      }, s.board);
    return {
      name: t.name,
      text: JSON.stringify(n)
    }
  }
  async exportFile(e) {
    try {
      const {
        name: t,
        text: s
      } = await this.fileText(e), n = URL.createObjectURL(new Blob([s], {
        type: "application/json"
      })), i = document.createElement("a");
      i.download = `${t.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")||"project"}.homesteader.json`, i.href = n, i.click(), setTimeout(() => URL.revokeObjectURL(n), 4e3), this.say(`Exported · ${t}`)
    } catch (t) {
      this.say(t instanceof q ? `Couldn’t export: ${t.message}` : "Couldn’t export", !0)
    }
  }
  async importText(e, t = "that file") {
    try {
      let s;
      try {
        s = JSON.parse(e)
      } catch {
        throw new q("That isn’t a Homesteader project")
      }
      const n = await Kt(s),
        i = Date.now(),
        r = {
          id: Yt(),
          name: this.freeName(n.meta.name.trim().slice(0, 80) || "A project"),
          named: !0,
          seed: n.meta.seed,
          created: i,
          changed: i,
          counts: Vl(n.board),
          view: n.meta.view,
          bytes: 0,
          where: "db"
        },
        o = await En(await Ut({
          ...n.meta,
          name: r.name
        }, n.board)),
        h = await Vt(r.id, o);
      if (!h) throw new q(Xt);
      return r.where = h, r.bytes = o.bytes.length, this.entries.unshift(r), this.writeList(), this.emit(), await this.open(r.id), !0
    } catch (s) {
      return console.warn("Homesteader: importing", t, s), this.say(s instanceof q ? s.message : `Couldn’t read ${t} as a project`, !0), !1
    }
  }
  async importFile(e) {
    return e.size > 64 * 1024 * 1024 ? (this.say("That file’s too big to be a project", !0), !1) : this.importText(await e.text(), e.name)
  }
}
const he = {
  folder: "M3 6.2c0-.9.7-1.6 1.6-1.6h3.2l1.6 1.8h6c.9 0 1.6.7 1.6 1.6v6.6c0 .9-.7 1.6-1.6 1.6H4.6c-.9 0-1.6-.7-1.6-1.6zM3 8.6h14",
  land: "M2.5 15.5 7.5 8l3 4 2-2.5 5 6M13 5.5h.01M13 3.2v1M15.3 5.5h-1",
  again: "M4.5 10a5.5 5.5 0 1 0 1.6-3.9M4.5 3.5v3h3",
  import: "M10 3.5v9M6 8.5l4 4 4-4M4 13.5v2h12v-2",
  rename: "M12.5 4.5l3 3-8 8H4.5v-3zM11 6l3 3",
  copy: "M7.5 7.5h8v8h-8zM12.5 7.5v-3h-8v8h3",
  export: "M10 12.5v-9M6 7.5l4-4 4 4M4 13.5v2h12v-2",
  remove: "M4.5 6h11M8 6V4.5h4V6M6 6l.8 9.5h6.4L14 6M8.7 8.5v5M11.3 8.5v5"
};

function Jl(a) {
  const e = j.useCallback(t => (a == null ? void 0 : a.subscribe(t)) ?? (() => {}), [a]);
  return j.useSyncExternalStore(e, () => (a == null ? void 0 : a.version) ?? 0)
}

function $a(a, e = Date.now()) {
  const t = (e - a) / 1e3;
  return t < 45 ? "just now" : t < 3600 ? `${Math.max(1,Math.round(t/60))} min ago` : t < 86400 ? `${Math.round(t/3600)} h ago` : t < 172800 ? "yesterday" : new Date(a).toLocaleDateString(void 0, {
    day: "numeric",
    month: "short"
  })
}

function Xl(a) {
  if (!a) return "";
  const e = (s, n, i = `${n}s`) => `${s} ${s===1?n:i}`,
    t = [];
  return a.homes && t.push(e(a.homes, "home")), a.km >= .05 && t.push(`${a.km.toFixed(1)} km of road`), a.towns && t.push(e(a.towns, "town")), a.villages && t.push(e(a.villages, "village")), a.hamlets && t.push(e(a.hamlets, "hamlet")), a.fields && t.push(e(a.fields, "field")), t.slice(0, 4).join(" · ") || "Forest and land"
}
const Ea = a => a < 1024 * 1024 ? `${Math.max(1,Math.round(a/1024))} kB` : `${(a/1024/1024).toFixed(1)} MB`,
  Ql = a => a instanceof HTMLInputElement || a instanceof HTMLTextAreaElement || a instanceof HTMLSelectElement || a instanceof HTMLElement && a.isContentEditable;

function Zl({
  projects: a
}) {
  var c;
  Jl(a);
  const [e, t] = j.useState(!1), [s, n] = j.useState(!1), i = j.useRef(null);
  j.useEffect(() => {
    const d = p => {
      if (a) {
        if ((p.metaKey || p.ctrlKey) && !p.altKey && p.key.toLowerCase() === "s") {
          p.preventDefault(), a.saveNow();
          return
        }
        Ql(p.target) || p.metaKey || p.ctrlKey || p.altKey || (p.key === "o" || p.key === "O") && t(f => !f)
      }
    };
    return window.addEventListener("keydown", d), () => window.removeEventListener("keydown", d)
  }, [a]), j.useEffect(() => {
    let d = 0;
    const p = v => !!v.dataTransfer && [...v.dataTransfer.types].includes("Files"),
      f = v => {
        p(v) && (d++, n(!0))
      },
      b = v => {
        p(v) && (v.preventDefault(), v.dataTransfer && (v.dataTransfer.dropEffect = "copy"))
      },
      y = v => {
        p(v) && (d = Math.max(0, d - 1), d || n(!1))
      },
      w = v => {
        var T;
        if (!p(v)) return;
        v.preventDefault(), d = 0, n(!1);
        const x = (T = v.dataTransfer) == null ? void 0 : T.files[0];
        x && a && a.importFile(x)
      };
    return window.addEventListener("dragenter", f), window.addEventListener("dragover", b), window.addEventListener("dragleave", y), window.addEventListener("drop", w), () => {
      window.removeEventListener("dragenter", f), window.removeEventListener("dragover", b), window.removeEventListener("dragleave", y), window.removeEventListener("drop", w)
    }
  }, [a]);
  const r = (a == null ? void 0 : a.current) ?? null,
    o = (a == null ? void 0 : a.state) ?? "fresh",
    h = (a == null ? void 0 : a.coming) ?? null,
    l = ((c = h ?? r) == null ? void 0 : c.name) ?? "Projects",
    u = h ? "Opening…" : o === "saving" || o === "waiting" ? "Saving…" : o === "failed" ? "Not saved" : r ? "Saved" : "";
  return m.jsxs("span", {
    className: "bd-pop-anchor hs-projects-anchor",
    ref: i,
    children: [m.jsxs("button", {
      type: "button",
      className: `ctl ctl--both bd-projects-button${e?" is-open":""}`,
      "data-tip": e ? void 0 : "Projects · O",
      "aria-label": `Projects: ${l}${u?`, ${u}`:""}`,
      "aria-expanded": e,
      "aria-haspopup": "dialog",
      disabled: !a,
      onClick: () => t(d => !d),
      children: [m.jsx(V, {
        d: he.folder
      }), m.jsx("span", {
        className: "ctl__label bd-projects-button__name",
        children: l
      }), (h || r) && m.jsx("span", {
        className: `bd-projects-dot is-${h?"waiting":o}`
      })]
    }), e && a && m.jsx(th, {
      projects: a,
      anchor: i,
      onClose: () => t(!1)
    }), a && m.jsx(eh, {
      projects: a
    }), s && m.jsx("div", {
      className: "hs-drop",
      "aria-hidden": "true",
      children: m.jsxs("div", {
        className: "hs-drop__card pane",
        children: [m.jsx(V, {
          d: he.import
        }), "Drop to bring the project in"]
      })
    })]
  })
}

function eh({
  projects: a
}) {
  const e = a.toast,
    [t, s] = j.useState(null);
  return j.useEffect(() => {
    if (!e) return;
    s(e);
    const n = setTimeout(() => s(null), e.bad ? 5200 : e.text.length > 30 ? 3400 : 2200);
    return () => clearTimeout(n)
  }, [e]), t ? m.jsx("span", {
    className: `bd-projects-word pane${t.bad?" is-bad":""}`,
    role: "status",
    children: t.text
  }, t.at) : null
}

function th({
  projects: a,
  anchor: e,
  onClose: t
}) {
  const s = j.useRef(null),
    [, n] = j.useState(0);
  j.useEffect(() => {
    const d = setInterval(() => n(p => p + 1), 3e4);
    return () => clearInterval(d)
  }, []);
  const {
    entries: i,
    current: r,
    state: o,
    problem: h,
    opening: l,
    coming: u
  } = a, c = u ? `Opening ${u.name}…` : o === "saving" || o === "waiting" ? "Saving…" : o === "failed" ? "Not saved" : r ? `Saved ${$a(r.changed)}` : "Nothing built yet";
  return m.jsxs(Ms, {
    anchor: e,
    onClose: t,
    label: "Projects",
    title: "Projects",
    aside: m.jsx("span", {
      className: `hs-projects__status is-${o}`,
      children: c
    }),
    closeTip: "Close · O",
    className: "hs-projects",
    children: [m.jsxs("div", {
      className: "hs-projects__actions",
      children: [m.jsx(se, {
        icon: m.jsx(V, {
          d: he.land
        }),
        label: "New land",
        solid: !0,
        tip: "A new project on a new valley (a few seconds)",
        disabled: !!u,
        onClick: () => {
          t(), a.newLand()
        }
      }), m.jsx(se, {
        icon: m.jsx(V, {
          d: he.again
        }),
        label: "Bare board",
        tip: "A new project on this same land, nothing on it",
        disabled: !!u,
        onClick: () => {
          t(), a.startAgain()
        }
      }), m.jsx(se, {
        icon: m.jsx(V, {
          d: he.import
        }),
        label: "Import",
        tip: "A project’s file (or drop one on the page)",
        onClick: () => {
          var d;
          return (d = s.current) == null ? void 0 : d.click()
        }
      }), m.jsx("input", {
        ref: s,
        type: "file",
        accept: ".json,application/json",
        hidden: !0,
        onChange: d => {
          var f;
          const p = (f = d.target.files) == null ? void 0 : f[0];
          d.target.value = "", p && a.importFile(p)
        }
      })]
    }), h && m.jsx("p", {
      className: "hs-projects__problem",
      children: h
    }), i.length ? m.jsx("ul", {
      className: "hs-projects__list",
      children: i.map(d => m.jsx(sh, {
        projects: a,
        entry: d,
        open: d === r,
        opening: l === d.id,
        onOpened: t
      }, d.id))
    }) : m.jsx("p", {
      className: "hs-projects__empty",
      children: "What you build is kept here as you go: put something down, and it’s your first project."
    }), m.jsxs("div", {
      className: "hs-projects__foot",
      children: [m.jsxs("span", {
        children: ["Kept in this browser", a.bytes ? ` · ${Ea(a.bytes)}` : ""]
      }), m.jsxs("span", {
        children: [m.jsx("kbd", {
          children: "⌘S"
        }), " saves now"]
      })]
    })]
  })
}

function sh({
  projects: a,
  entry: e,
  open: t,
  opening: s,
  onOpened: n
}) {
  const [i, r] = j.useState(!1), [o, h] = j.useState(!1), l = a.picture(e.id), u = j.useRef(!1), c = () => {
    u.current = !1, r(!0)
  }, d = f => {
    u.current || (u.current = !0, f !== null && a.rename(e.id, f), r(!1))
  }, p = f => {
    f.stopPropagation(), f.key === "Enter" ? d(f.currentTarget.value) : f.key === "Escape" && d(null)
  };
  return m.jsxs("li", {
    className: `hs-pcard${t?" is-open":""}${s?" is-opening":""}`,
    children: [m.jsxs("div", {
      className: "hs-pcard__main",
      role: "button",
      tabIndex: 0,
      "aria-label": t ? `${e.name} (open)` : `Open ${e.name}`,
      onClick: () => {
        i || o || t || a.open(e.id).then(n)
      },
      onKeyDown: f => {
        f.target === f.currentTarget && (f.key === "Enter" || f.key === " ") && (f.preventDefault(), f.currentTarget.click())
      },
      children: [m.jsxs("span", {
        className: "hs-pcard__picture",
        children: [l ? m.jsx("img", {
          src: l,
          alt: "",
          draggable: !1
        }) : m.jsx(V, {
          d: he.land
        }), t && m.jsx("span", {
          className: "hs-pcard__badge",
          children: "Open"
        }), s && m.jsx("span", {
          className: "hs-pcard__badge",
          children: "Opening…"
        })]
      }), m.jsxs("span", {
        className: "hs-pcard__text",
        children: [i ? m.jsx("input", {
          className: "hs-pcard__rename",
          defaultValue: e.name,
          "aria-label": "The project’s name",
          maxLength: 80,
          autoFocus: !0,
          onFocus: f => f.currentTarget.select(),
          onClick: f => f.stopPropagation(),
          onKeyDown: p,
          onKeyUp: f => f.stopPropagation(),
          onBlur: f => d(f.currentTarget.value)
        }) : m.jsx("span", {
          className: "hs-pcard__name",
          title: t ? "Double press to rename" : void 0,
          onDoubleClick: f => {
            t && (f.stopPropagation(), c())
          },
          children: e.name
        }), m.jsx("span", {
          className: "hs-pcard__what",
          children: Xl(e.counts)
        }), m.jsxs("span", {
          className: "hs-pcard__when",
          children: [$a(e.changed), e.bytes ? ` · ${Ea(e.bytes)}` : ""]
        })]
      })]
    }), o ? m.jsxs("div", {
      className: "hs-pcard__ask",
      role: "alertdialog",
      children: [m.jsxs("span", {
        children: ["Delete “", e.name, "”? It can’t be undone", t ? ", and the board’s cleared" : "", "."]
      }), m.jsx(se, {
        label: "Delete",
        className: "hs-pcard__delete",
        onClick: () => {
          h(!1), a.remove(e.id)
        }
      }), m.jsx(se, {
        label: "Keep",
        solid: !0,
        onClick: () => h(!1)
      })]
    }) : i ? null : m.jsx("span", {
      className: "hs-pcard__tools",
      children: [
        ["Rename", he.rename, c],
        ["Make a copy", he.copy, () => a.duplicate(e.id)],
        ["Export as a file", he.export, () => a.exportFile(e.id)],
        ["Delete", he.remove, () => h(!0)]
      ].map(([f, b, y]) => m.jsx(se, {
        icon: m.jsx(V, {
          d: b
        }),
        title: f,
        "aria-label": f,
        onClick: () => void y()
      }, f))
    })]
  })
}
const zn = [{
    tool: "look",
    name: "Drag",
    key: "V",
    icon: "M7 10.5V5.8a1.2 1.2 0 0 1 2.4 0V10M9.4 9.5V4.8a1.2 1.2 0 0 1 2.4 0v4.7M11.8 9.6V6a1.2 1.2 0 0 1 2.4 0v5.5c0 3-2 4.8-4.6 4.8-2 0-3-1-4-2.4L3.9 11.3a1.2 1.2 0 0 1 2-1.3L7 11.4"
  }, {
    tool: "rotate",
    name: "Rotate",
    key: "Q",
    icon: "M16 10a6 6 0 1 1-1.9-4.4M16.4 3.2v3.3h-3.3M10 10h.01"
  }, {
    tool: "road",
    name: "Road",
    key: "R",
    icon: "M7 3.5 4.5 16.5M13 3.5l2.5 13M10 4v2M10 9v2M10 14v2"
  }, {
    tool: "homestead",
    name: "Homestead",
    key: "H",
    icon: "M3.5 10 10 4.5l6.5 5.5M5.5 8.5v7h9v-7M8.5 15.5v-4h3v4"
  }, {
    tool: "hamlet",
    name: "Hamlet",
    key: "A",
    icon: "M2.5 11 6 8l3.5 3M3.5 10v5h5v-5M10.5 9l4-3.5 4 3.5M11.5 8v7h6V8"
  }, {
    tool: "fields",
    name: "Fields",
    key: "G",
    icon: "M3 15.5 7 4.5M7.5 15.5l3-11M12 15.5l2-11M16.5 15.5l1-11M3 10h14"
  }, {
    tool: "village",
    name: "Village",
    key: "L",
    icon: "M2.5 16V9l3-2.5 3 2.5v7M8.5 16v-5l3-2.5 3 2.5v5M14.5 16v-6l2-1.5 2 1.5v6M1.5 16h17"
  }, {
    tool: "town",
    name: "Town",
    key: "T",
    icon: "M2.5 16V8h4v8M6.5 16V5h4v11M10.5 16V9h3v7M13.5 16V6.5h4V16M1.5 16h17"
  }, {
    tool: "woods",
    name: "Forest",
    key: "W",
    icon: "M6.5 16.5V13M6.5 4c2.4 0 3.6 2 3.6 3.8s-1.6 3.4-3.6 3.4-3.6-1.5-3.6-3.4S4.1 4 6.5 4zM14 16.5v-4M14 6c2 0 3 1.6 3 3.1s-1.4 2.9-3 2.9-3-1.3-3-2.9S12 6 14 6z"
  }, {
    tool: "connect",
    name: "Connect",
    key: "C",
    icon: "M5 14.5a2 2 0 1 0 0-.01M15 5.5a2 2 0 1 0 0-.01M6.5 13l7-6"
  }, {
    tool: "erase",
    name: "Erase",
    key: "E",
    icon: "m8 15.5-4-4 7.5-7.5 4.5 4.5-6 6.5M8 15.5h8M6 9.5l4.5 4.5"
  }],
  nh = [{
    title: "Move",
    tools: ["look", "rotate"]
  }, {
    title: "Draw",
    tools: ["road", "connect"]
  }, {
    title: "Build",
    tools: ["homestead", "hamlet", "fields", "village", "town"]
  }, {
    title: "Land",
    tools: ["woods", "erase"]
  }],
  ah = typeof navigator < "u" && "gpu" in navigator && !li(),
  ih = "M10 3.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13zM10 3.5l2.6 4.6M16.3 8.4l-5.2.2M14.6 14.1l-2.7-4.4M9.9 16.5l-2.5-4.6M3.7 11.6l5.2-.2M5.4 5.9l2.7 4.4",
  oh = "M3.5 5.5h13v9h-13zM3.5 12.5l3.5-3.5 3 3 2-2 4.5 4.5M12.8 8.2a1 1 0 1 0 0-.01";
let Fn = null;

function rh() {
  var E;
  Fn ?? (Fn = Zt(() => import("./panel-DRR4DHla.js"), __vite__mapDeps([17, 18, 15, 19, 1, 2, 12, 7, 8, 9, 10, 6, 4, 11, 13, 14, 16])));
  const [a, e] = j.useState("Forming the land"), [t, s] = j.useState(null), [, n] = j.useState(0), [i, r] = j.useState(!1), o = j.useRef(null), h = j.useRef(null), [l, u] = j.useState(null);
  $s(l);
  const c = j.useRef(null),
    d = j.useRef(null),
    p = j.useCallback(() => n(S => S + 1), []),
    f = () => {
      var S;
      return (S = c.current) == null ? void 0 : S.sync()
    },
    {
      mount: b,
      error: y
    } = ii({
      fov: 30,
      bloom: {
        strength: .18,
        radius: .5,
        threshold: 1.5
      },
      exposure: 1,
      maxPixelRatio: 1.5
    }, S => {
      const M = new br(S, {
        onBusy: e,
        onError: s,
        onChange: p
      });
      h.current = M;
      const L = new hl(M);
      L.onSettings = () => {
        var N;
        return (N = c.current) == null ? void 0 : N.sync()
      }, u(L);
      const A = new Yl(M, {
        busy: e,
        changed: p
      });
      d.current = A;
      const P = new il(M, _s(A.start(Bn())));
      A.follow(P), p();
      const W = P.start();
      M.onBoard = () => {
        var N;
        P.boarded(), (N = c.current) == null || N.boarded(), A.boarded()
      }, M.onLeave = () => A.leave(), P.keep();
      let Y = !1;
      return M.open(W), (Fn ?? (Fn = Zt(() => import("./panel-DRR4DHla.js"), __vite__mapDeps([17, 18, 15, 19, 1, 2, 12, 7, 8, 9, 10, 6, 4, 11, 13, 14, 16])))).then(({
        homesteaderPanel: N
      }) => {
        Y || (c.current = N(M, P, p, L))
      }), () => {
        var N;
        Y = !0, A.dispose(), d.current = null, L.dispose(), u(null), P.dispose(), M.onBoard = () => {}, M.onLeave = () => {}, (N = c.current) == null || N.dispose(), c.current = null, M.dispose(), h.current = null, window.__board === M && delete window.__board, window.__links === P && delete window.__links, window.__projects === A && delete window.__projects, window.__traces === L && delete window.__traces
      }
    });
  j.useEffect(() => {
    const S = () => {
      ri() === "patch-of-earth" && location.reload()
    };
    return addEventListener("hashchange", S), () => removeEventListener("hashchange", S)
  }, []), j.useEffect(() => {
    const S = M => {
      if (M.target instanceof HTMLInputElement) return;
      const L = h.current;
      if (!L || L.held) return;
      if (M.key.toLowerCase() === "y" && !M.metaKey && !M.ctrlKey) {
        r(P => !P);
        return
      }
      const A = zn.find(P => P.key === M.key.toUpperCase());
      A && !M.metaKey && !M.ctrlKey && L.setTool(A.tool)
    };
    return window.addEventListener("keydown", S), () => window.removeEventListener("keydown", S)
  }, [p]);
  const w = h.current,
    v = (w == null ? void 0 : w.tool) ?? "look",
    x = w == null ? void 0 : w.counts(),
    T = (E = w == null ? void 0 : w.brush) == null ? void 0 : E.note,
    _ = w == null ? void 0 : w.brush,
    k = _ ? Un(_.style) : 0;
  return m.jsxs(oi, {
    slug: "patch-of-earth",
    stage: b,
    error: y ?? t,
    loading: a,
    loadingAt: "middle",
    controls: xl,
    coachFoot: kl,
    coachMore: Ml,
    coachAt: "middle",
    quiet: !0,
    hud: T ? m.jsx("span", {
      className: "hs-note pane",
      children: T
    }) : null,
    dock: m.jsxs(m.Fragment, {
      children: [m.jsx("div", {
        className: "bd-bar__row bd-bar__row--sky",
        children: m.jsx("span", {
          className: "bd-bar__group",
          children: m.jsx(qr, {
            scene: w,
            changed: f
          })
        })
      }), m.jsxs("div", {
        className: "bd-bar__row bd-bar__row--main",
        children: [m.jsx("span", {
          className: "bd-bar__group",
          children: m.jsx(vl, {
            scene: w,
            busy: !!a
          })
        }), m.jsx("span", {
          className: "bd-bar__group",
          children: m.jsx(Yi, {
            views: w != null && w.instruments.settings.viewButtons ? w.instruments.views : null,
            list: Tt
          })
        }), m.jsxs("span", {
          className: "bd-bar__group",
          role: "group",
          "aria-label": "Undo and history",
          children: [m.jsx(se, {
            icon: m.jsx(V, {
              d: "M7.5 6 4 9.5 7.5 13M4.5 9.5h7a4 4 0 0 1 0 8H9"
            }),
            tip: "Undo · ⌘Z",
            disabled: !(w != null && w.history.canUndo),
            onClick: () => w == null ? void 0 : w.undo()
          }), m.jsx(se, {
            icon: m.jsx(V, {
              d: "M12.5 6 16 9.5 12.5 13M15.5 9.5h-7a4 4 0 0 0 0 8H11"
            }),
            tip: "Redo · ⇧⌘Z",
            disabled: !(w != null && w.history.canRedo),
            onClick: () => w == null ? void 0 : w.redo()
          }), m.jsxs("span", {
            className: "bd-pop-anchor",
            ref: o,
            children: [m.jsx(se, {
              className: i ? "is-open" : void 0,
              icon: m.jsx(V, {
                d: "M10 5.5v4.5l3 2M3.6 10a6.4 6.4 0 1 0 1.9-4.6M3.5 3.5v2.8h2.8"
              }),
              tip: i ? void 0 : "History · Y",
              "aria-label": "History",
              "aria-haspopup": "dialog",
              "aria-expanded": i,
              disabled: !w,
              onClick: () => r(S => !S)
            }), i && w && m.jsx(lh, {
              scene: w,
              anchor: o,
              onClose: () => r(!1)
            })]
          })]
        }), ah && l && m.jsxs("span", {
          className: "bd-bar__group",
          role: "group",
          "aria-label": "Path-traced stills",
          children: [m.jsx(se, {
            className: "bd-dock-trace",
            icon: m.jsx(V, {
              d: ih
            }),
            label: "Trace",
            held: !!l.current,
            disabled: !!a || l.busy,
            tip: "Path-trace this view",
            onClick: () => l.renderNow()
          }), l.lastMade() && m.jsx(se, {
            icon: m.jsx(V, {
              d: oh
            }),
            tip: "The last render",
            onClick: () => {
              const S = l.lastMade();
              S && l.view(S)
            }
          })]
        }), m.jsxs("span", {
          className: "bd-bar__group",
          role: "group",
          "aria-label": "Project",
          children: [m.jsx(Zl, {
            projects: d.current
          }), m.jsx(Ji, {
            counts: x
          }), m.jsx(Xi, {
            disabled: !!a,
            onClick: () => {
              var S;
              return void((S = d.current) == null ? void 0 : S.newLand())
            }
          })]
        })]
      })]
    }),
    children: [m.jsxs("nav", {
      className: "hs-palette pane",
      "aria-label": "What to put down",
      children: [nh.map(S => m.jsxs("div", {
        className: "hs-palette__set",
        children: [m.jsx("div", {
          className: "hs-palette__title",
          children: S.title
        }), S.tools.map(M => {
          const L = zn.find(A => A.tool === M);
          return m.jsxs("button", {
            type: "button",
            className: `ctl hs-tool${v===L.tool?" is-on":""}`,
            "aria-pressed": v === L.tool,
            onClick: () => w == null ? void 0 : w.setTool(L.tool),
            children: [m.jsx(V, {
              d: L.icon
            }), m.jsx("span", {
              className: "hs-tool__name",
              children: L.name
            }), m.jsx("kbd", {
              children: L.key
            })]
          }, L.tool)
        })]
      }, S.title)), m.jsx(Er, {
        scene: w,
        tool: v,
        changed: f
      }), v === "homestead" && _ && m.jsx("div", {
        className: "hs-palette__more",
        children: m.jsx("select", {
          className: "hs-select",
          "aria-label": "Where they're built",
          value: k,
          onChange: S => {
            _.style = ze[Number(S.target.value)].style, p(), f()
          },
          children: ze.map((S, M) => m.jsx("option", {
            value: M,
            children: S.name
          }, S.name))
        })
      })]
    }), m.jsx(Ar, {
      scene: w
    }), l && m.jsx(ml, {
      jobs: l
    }), l && m.jsx(wl, {
      jobs: l
    })]
  })
}

function lh({
  scene: a,
  anchor: e,
  onClose: t
}) {
  const s = a.history,
    n = s.entries(),
    i = s.position,
    r = j.useRef(null);
  return j.useEffect(() => {
    var h;
    const o = (h = r.current) == null ? void 0 : h.querySelector(".is-now");
    o == null || o.scrollIntoView({
      block: "nearest"
    })
  }, [i, n.length]), m.jsxs(Ms, {
    anchor: e,
    onClose: t,
    label: "History",
    title: "History",
    aside: n.length ? `${i} of ${n.length}` : void 0,
    closeTip: "Close · Y",
    className: "bd-history",
    stays: !0,
    children: [m.jsxs("ol", {
      className: "bd-history__list",
      ref: r,
      children: [m.jsx("li", {
        children: m.jsxs("button", {
          type: "button",
          className: `bd-history__row${i===0?" is-now":""}`,
          onClick: () => a.goTo(0),
          children: [m.jsx("span", {
            className: "bd-history__dot"
          }), s.fromStart ? "The land as it was" : "Earlier"]
        })
      }), n.map((o, h) => m.jsx("li", {
        children: m.jsxs("button", {
          type: "button",
          className: `bd-history__row${h+1===i?" is-now":""}${o.done?"":" is-undone"}`,
          onClick: () => a.goTo(h + 1),
          children: [m.jsx("span", {
            className: "bd-history__dot"
          }), o.label]
        })
      }, h))]
    }), !n.length && m.jsx("p", {
      className: "bd-history__empty",
      children: "What you draw and build shows here."
    })]
  })
}
const wh = Object.freeze(Object.defineProperty({
  __proto__: null,
  default: rh
}, Symbol.toStringTag, {
  value: "Module"
}));
export {
  wt as I, hl as T, Jn as a, el as d, wh as i, Qr as s
};