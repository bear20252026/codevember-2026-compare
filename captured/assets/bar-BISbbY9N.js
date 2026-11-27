var ne = Object.defineProperty;
var oe = (a, e, s) => e in a ? ne(a, e, {
  enumerable: !0,
  configurable: !0,
  writable: !0,
  value: s
}) : a[e] = s;
var y = (a, e, s) => oe(a, typeof e != "symbol" ? e + "" : e, s);
import {
  u as H,
  x as U,
  i as L,
  X as V,
  a3 as re,
  v as $,
  ca as ae,
  cb as ie,
  e as le,
  y as I,
  a7 as he,
  aH as F,
  Q as ce,
  ae as de,
  n as W,
  aR as fe,
  am as ue,
  aJ as me,
  be as O,
  W as pe,
  J as we,
  O as q,
  bn as ge,
  cc as Z,
  r as R,
  j as u,
  bc as E,
  bb as ee,
  bd as Y
} from "./codevember-DZnWM2p0.js";
import {
  l as be,
  L as J
} from "./tour-world-DBxwXE8r.js";
const ye = new Z().set(.59719, .35458, .04823, .076, .90834, .01566, .0284, .13383, .83777),
  Me = new Z().set(1.60475, -.53108, -.07367, -.10208, 1.10813, -.00605, -.00327, -.07276, 1.07602),
  xe = ye.clone().invert(),
  ke = Me.clone().invert();

function ve(a) {
  const e = .983729 * a - 1,
    s = .432951 * a - .0245786,
    n = .238081 * a + 90537e-9;
  return Math.max(0, (-s - Math.sqrt(Math.max(0, s * s - 4 * e * n))) / (2 * e))
}

function Ue(a, e) {
  const s = ke.elements,
    n = [a.r, a.g, a.b].map(o => Math.min(.96, Math.max(0, o))),
    t = (o, r) => [0, 1, 2].map(d => o[d] * r[0] + o[3 + d] * r[1] + o[6 + d] * r[2]),
    i = t(s, n).map(o => ve(Math.min(1, Math.max(0, o)))),
    l = t(xe.elements, i).map(o => Math.max(0, o * .6));
  return e.r = l[0], e.g = l[1], e.b = l[2], e
}
class je extends ge {
  setupDiffuseColor(e) {
    const s = this.transparent;
    this.transparent = !1, super.setupDiffuseColor(e), this.transparent = s
  }
}
class Ve {
  constructor(e) {
    y(this, "shown", H(1));
    y(this, "brightness", H(1));
    y(this, "edgeShade", H(.75));
    y(this, "fill", H(1));
    y(this, "rim", H(1.6));
    y(this, "pulse", H(.3));
    y(this, "hatch", H(9));
    y(this, "phase", H(0));
    y(this, "light");
    y(this, "dark");
    y(this, "fills");
    const s = U(L(e), .05),
      n = V("ghostTone", "vec4"),
      t = re(this.phase.mul(Math.PI * 2)).mul(.5).add(.5),
      i = L(1).sub(this.pulse.mul(.22).mul(t)),
      l = n.w.mul(this.shown),
      o = (j, v) => {
        const M = new je({
          linewidth: 1,
          transparent: !0,
          depthTest: !1,
          depthWrite: !1,
          worldUnits: !1,
          alphaToCoverage: !1,
          fog: !1
        });
        return M.blending = we, M.blendEquation = j, M.blendSrc = q, M.blendDst = q, M.colorNode = v, M
      };
    this.light = o(ae, $(n.x, n.y, n.z).mul(l.mul(i).mul(this.brightness)).div(s));
    const r = L(1).sub(this.edgeShade).mul(.42).add(.004).div(U(l, .001));
    this.dark = o(ie, $(r).div(s));
    const d = V("ghostRim", "float"),
      f = d.max(0),
      g = this.phase,
      h = le(f.sub(g).mul(7).pow(2).negate()).mul(L(1).sub(g)).mul(I(0, .12, g)).mul(this.pulse).mul(1.4),
      w = L(.5).add(I(.7, 1, f).pow(2).mul(this.rim)).add(h),
      b = he(F.x.add(F.y).div(this.hatch)),
      m = I(0, .12, b).mul(I(.52, .4, b)).mul(.8).add(.2),
      p = new ce({
        transparent: !0,
        depthTest: !1,
        depthWrite: !1,
        side: de,
        fog: !1
      });
    p.colorNode = $(n.x, n.y, n.z).mul(this.brightness).div(s), p.opacityNode = n.w.mul(this.shown).mul(this.fill).mul(W(d.lessThan(-1.5), m, W(d.lessThan(0), L(1), w))).min(1), this.fills = p
  }
  setWidth(e, s, n, t = 9) {
    this.hatch.value = t * n, this.light.linewidth = e * n, this.dark.linewidth = e * s * n
  }
  beat(e, s) {
    this.phase.value = Se(this.phase.value + e * s)
  }
  dispose() {
    this.light.dispose(), this.dark.dispose(), this.fills.dispose()
  }
}
const Se = a => a - Math.floor(a);
class te {
  constructor(e, s, n = 8) {
    y(this, "group", new fe);
    y(this, "board", null);
    y(this, "lift", .8);
    y(this, "cap");
    y(this, "lineGeometry");
    y(this, "ends");
    y(this, "endsBuffer");
    y(this, "lineTone");
    y(this, "lines");
    y(this, "fillGeometry");
    y(this, "fillMesh");
    y(this, "fillPos");
    y(this, "fillTone");
    y(this, "fillRim");
    y(this, "fillIndex");
    y(this, "n", 0);
    y(this, "v", 0);
    y(this, "i", 0);
    y(this, "full", !1);
    this.cap = s;
    const t = new be;
    this.ends = new Float32Array(s.segments * 6), t.setPositions(this.ends), this.endsBuffer = t.attributes.instanceStart.data, this.lineTone = new ue(new Float32Array(s.segments * 4), 4), t.setAttribute("ghostTone", this.lineTone), t.instanceCount = 0, this.lineGeometry = t;
    const i = new J(t, e.dark),
      l = new J(t, e.light);
    i.renderOrder = n, l.renderOrder = n + .2;
    for (const r of [i, l]) r.frustumCulled = !1, r.visible = !1, this.group.add(r);
    this.lines = [i, l];
    const o = new me;
    this.fillPos = new O(new Float32Array(s.vertices * 3), 3), this.fillTone = new O(new Float32Array(s.vertices * 4), 4), this.fillRim = new O(new Float32Array(s.vertices), 1), this.fillIndex = new O(new Uint32Array(s.vertices * 3), 1), o.setAttribute("position", this.fillPos), o.setAttribute("ghostTone", this.fillTone), o.setAttribute("ghostRim", this.fillRim), o.setIndex(this.fillIndex), o.setDrawRange(0, 0), this.fillGeometry = o, this.fillMesh = new pe(o, e.fills), this.fillMesh.frustumCulled = !1, this.fillMesh.renderOrder = n - .2, this.fillMesh.visible = !1, this.group.add(this.fillMesh)
  }
  begin() {
    this.n = 0, this.v = 0, this.i = 0, this.full = !1
  }
  end() {
    const e = this.n;
    this.lineGeometry.instanceCount = e, e && (this.endsBuffer.clearUpdateRanges(), this.endsBuffer.addUpdateRange(0, e * 6), this.endsBuffer.needsUpdate = !0, this.lineTone.clearUpdateRanges(), this.lineTone.addUpdateRange(0, e * 4), this.lineTone.needsUpdate = !0);
    for (const t of this.lines) t.visible = e > 0;
    const s = this.v,
      n = this.i;
    if (n) {
      for (const [t, i] of [
          [this.fillPos, 3],
          [this.fillTone, 4],
          [this.fillRim, 1]
        ]) t.clearUpdateRanges(), t.addUpdateRange(0, s * i), t.needsUpdate = !0;
      this.fillIndex.clearUpdateRanges(), this.fillIndex.addUpdateRange(0, n), this.fillIndex.needsUpdate = !0
    }
    this.fillGeometry.setDrawRange(0, n), this.fillMesh.visible = n > 0
  }
  get overflowed() {
    return this.full
  }
  get counts() {
    return {
      segments: this.n,
      vertices: this.v,
      indices: this.i
    }
  }
  segment(e, s, n, t, i, l, o) {
    if (this.n >= this.cap.segments) {
      this.full = !0;
      return
    }
    const r = this.n++;
    this.ends.set([e, s, n, t, i, l], r * 6), this.lineTone.array.set([o.r, o.g, o.b, o.a], r * 4)
  }
  y(e, s, n = this.lift) {
    const t = this.board;
    return !t || e < 0 || s < 0 || e > t.size || s > t.size ? null : t.height(e, s) + n
  }
  path(e, s, n = {}) {
    const t = n.step ?? 8,
      i = n.lift ?? this.lift,
      l = e.length;
    if (l < 2) return;
    const o = n.closed ? l : l - 1,
      r = n.dash;
    let d = 0;
    for (let f = 0; f < o; f++) {
      const [g, h] = e[f], [w, b] = e[(f + 1) % l], m = Math.hypot(w - g, b - h);
      if (m < 1e-6) continue;
      const p = [0];
      if (r) {
        const x = r[0] + r[1];
        for (let k = -(d % x); k < m; k += x) {
          k > 0 && p.push(k);
          const S = k + r[0];
          S > 0 && S < m && p.push(S)
        }
      }
      for (let x = t; x < m; x += t) p.push(x);
      p.push(m), p.sort((x, k) => x - k);
      let j = g,
        v = h,
        M = this.y(j, v, i);
      for (let x = 1; x < p.length; x++) {
        const k = p[x];
        if (k - p[x - 1] < 1e-4) continue;
        const S = g + (w - g) * k / m,
          N = h + (b - h) * k / m,
          _ = this.y(S, N, i),
          z = d + (p[x - 1] + k) / 2;
        (!r || z % (r[0] + r[1]) < r[0]) && M !== null && _ !== null && this.segment(j, M, v, S, _, N, s), j = S, v = N, M = _
      }
      d += m
    }
  }
  path3(e, s, n, t = 1) {
    for (let i = 1; i < e.length; i++) {
      const [l, o] = e[i - 1], [r, d] = e[i];
      this.segment(l, s[i - 1] + t, o, r, s[i] + t, d, n)
    }
  }
  circle(e, s, n, t, i = {}) {
    const l = i.segments ?? Math.max(16, Math.min(160, Math.round(Math.PI * 2 * n / 10))),
      o = [];
    for (let r = 0; r < l; r++) {
      const d = r / l * Math.PI * 2;
      o.push([e + Math.cos(d) * n, s + Math.sin(d) * n])
    }
    this.path(o, t, {
      ...i,
      closed: !0,
      step: i.step ?? 1e9
    })
  }
  static corners(e, s, n, t, i) {
    const l = Math.cos(i),
      o = Math.sin(i),
      r = (d, f) => [e + f * l - d * o, s + f * o + d * l];
    return [r(-n / 2, -t / 2), r(-n / 2, t / 2), r(n / 2, t / 2), r(n / 2, -t / 2)]
  }
  house(e, s, n, t, i, l, o = 3, r = 2.4, d) {
    const f = te.corners(e, s, n, t, i);
    let g = d ?? 1 / 0;
    if (d === void 0)
      for (const [M, x] of f) {
        const k = this.y(M, x, 0);
        if (k === null) return;
        g = Math.min(g, k)
      }
    const h = g + o;
    for (let M = 0; M < 4; M++) {
      const [x, k] = f[M], [S, N] = f[(M + 1) % 4];
      this.segment(x, g, k, S, g, N, l), this.segment(x, h, k, S, h, N, l), this.segment(x, g, k, x, h, k, l)
    }
    const w = Math.cos(i),
      b = Math.sin(i),
      m = n / 2 - Math.min(n, t) * .12,
      p = [e + b * m, s - w * m],
      j = [e - b * m, s + w * m],
      v = h + r;
    this.segment(p[0], v, p[1], j[0], v, j[1], l);
    for (const M of [0, 1]) this.segment(f[M][0], h, f[M][1], p[0], v, p[1], l);
    for (const M of [2, 3]) this.segment(f[M][0], h, f[M][1], j[0], v, j[1], l)
  }
  cross(e, s, n, t) {
    const i = n * Math.SQRT1_2;
    this.path([
      [e - i, s - i],
      [e + i, s + i]
    ], t, {
      step: n / 2
    }), this.path([
      [e - i, s + i],
      [e + i, s - i]
    ], t, {
      step: n / 2
    })
  }
  vertex(e, s, n, t, i) {
    const l = this.board;
    if (!l) return -1;
    if (this.v >= this.cap.vertices) return this.full = !0, -1;
    const o = Math.min(l.size, Math.max(0, e)),
      r = Math.min(l.size, Math.max(0, s)),
      d = this.v++;
    return this.fillPos.array.set([o, l.height(o, r) + i, r], d * 3), this.fillTone.array.set([n.r, n.g, n.b, n.a], d * 4), this.fillRim.array[d] = t, d
  }
  triangle(e, s, n) {
    if (!(e < 0 || s < 0 || n < 0)) {
      if (this.i + 3 > this.fillIndex.array.length) {
        this.full = !0;
        return
      }
      this.fillIndex.array.set([e, s, n], this.i), this.i += 3
    }
  }
  disc(e, s, n, t, i = {}) {
    const l = i.rings ?? 4,
      o = i.segments ?? Math.max(12, Math.min(96, Math.round(Math.PI * 2 * n / 12))),
      r = h => i.rim ? h : -1,
      d = this.lift * .5,
      f = this.vertex(e, s, t, r(0), d);
    let g = [];
    for (let h = 1; h <= l; h++) {
      const w = h / l,
        b = [];
      for (let m = 0; m < o; m++) {
        const p = m / o * Math.PI * 2;
        b.push(this.vertex(e + Math.cos(p) * n * w, s + Math.sin(p) * n * w, t, r(w), d))
      }
      for (let m = 0; m < o; m++) {
        const p = (m + 1) % o;
        h === 1 ? this.triangle(f, b[m], b[p]) : (this.triangle(g[m], b[m], b[p]), this.triangle(g[m], b[p], g[p]))
      }
      g = b
    }
  }
  polygon(e, s) {
    if (e.length < 3) return;
    let n = 0,
      t = 0;
    for (const [r, d] of e) n += r, t += d;
    n /= e.length, t /= e.length;
    const i = this.lift * .5,
      l = this.vertex(n, t, s, -1, i),
      o = e.map(([r, d]) => this.vertex(r, d, s, -1, i));
    for (let r = 0; r < o.length; r++) this.triangle(l, o[r], o[(r + 1) % o.length])
  }
  grid(e, s, n, t, i, l, o, r = !1) {
    const d = this.lift * .5,
      f = new Int32Array((t + 1) * (i + 1)).fill(-1),
      g = (h, w) => {
        const b = w * (t + 1) + h;
        return f[b] < 0 && (f[b] = this.vertex(e + h * n, s + w * n, {
          ...o,
          a: l[b]
        }, r ? -2 : -1, d)), f[b]
      };
    for (let h = 0; h < i; h++)
      for (let w = 0; w < t; w++) {
        const b = t + 1;
        if (l[h * b + w] + l[h * b + w + 1] + l[(h + 1) * b + w] + l[(h + 1) * b + w + 1] <= 0) continue;
        const p = g(w, h),
          j = g(w + 1, h),
          v = g(w, h + 1),
          M = g(w + 1, h + 1);
        this.triangle(p, v, j), this.triangle(j, v, M)
      }
  }
  set visible(e) {
    this.group.visible = e
  }
  dispose() {
    this.lineGeometry.dispose(), this.fillGeometry.dispose()
  }
}
const C = 8,
  B = 10;
let A = null;
const Te = "M5.5 5.5l9 9M14.5 5.5l-9 9";

function se({
  anchor: a,
  onClose: e,
  label: s,
  title: n,
  aside: t,
  closeTip: i,
  className: l,
  role: o = "dialog",
  stays: r,
  children: d
}) {
  const f = R.useRef(null),
    g = R.useRef(e);
  return g.current = e, R.useEffect(() => {
    const h = {
        close: () => g.current()
      },
      w = A;
    return A = h, w == null || w.close(), () => {
      A === h && (A = null)
    }
  }, []), R.useEffect(() => {
    const h = b => {
        b.key === "Escape" && g.current()
      },
      w = b => {
        var p;
        const m = b.target;
        r || !(m instanceof Node) || (p = a.current) != null && p.contains(m) || g.current()
      };
    return window.addEventListener("keydown", h), window.addEventListener("pointerdown", w, !0), () => {
      window.removeEventListener("keydown", h), window.removeEventListener("pointerdown", w, !0)
    }
  }, [a, r]), R.useLayoutEffect(() => {
    const h = f.current,
      w = a.current;
    if (!h || !w) return;
    let b = !1;
    try {
      h.matches(":popover-open") || h.showPopover(), b = !0
    } catch {}
    const m = () => {
      var N;
      const v = w.getBoundingClientRect(),
        M = (N = w.closest(".deck")) == null ? void 0 : N.getBoundingClientRect(),
        x = M ? M.top : v.top;
      if (h.style.setProperty("--room", `${Math.max(120,x-B-C)}px`), b) {
        const _ = h.offsetWidth,
          z = Math.max(C, Math.min(innerWidth - C - _, v.left + v.width / 2 - _ / 2));
        h.style.setProperty("--x", `${Math.round(z)}px`), h.style.setProperty("--y", `${Math.round(innerHeight-x+B)}px`);
        return
      }
      h.style.setProperty("--lift", `${Math.max(0,v.top-x)+B}px`), h.style.setProperty("--shift", "0px");
      const k = h.getBoundingClientRect(),
        S = k.left < C ? C - k.left : k.right > innerWidth - C ? innerWidth - C - k.right : 0;
      h.style.setProperty("--shift", `${Math.round(S)}px`)
    };
    m();
    const p = typeof ResizeObserver > "u" ? null : new ResizeObserver(m);
    p == null || p.observe(h), p == null || p.observe(w);
    const j = w.closest(".dock");
    return j && (p == null || p.observe(j)), addEventListener("resize", m), () => {
      p == null || p.disconnect(), removeEventListener("resize", m)
    }
  }, [a]), u.jsxs("div", {
    ref: f,
    popover: "manual",
    className: `bd-pop pane${l?` ${l}`:""}`,
    role: o,
    "aria-label": s,
    children: [n && u.jsxs("div", {
      className: "bd-pop__head",
      children: [u.jsx("span", {
        className: "bd-pop__title",
        children: n
      }), t != null && u.jsx("span", {
        className: "bd-pop__aside",
        children: t
      }), u.jsx("button", {
        type: "button",
        className: "ctl ctl--icon bd-pop__close",
        "aria-label": "Close",
        "data-tip": i ?? "Close · Esc",
        onClick: e,
        children: u.jsx(E, {
          d: Te
        })
      })]
    }), d]
  })
}
const c = (a, e, s) => ({
    min: a,
    max: e,
    step: s
  }),
  Re = [
    ["Meadow", [
      ["dryness", "dryness", c(0, 1, .01), "How dry the meadow is overall: lush green (0) to straw (1)"],
      ["dryVariety", "drifts", c(0, 2, .01), "How much the dryness varies in broad drifts across the board"],
      ["wetGreen", "by water", c(0, 1.5, .01), "How much greener and lusher the meadow is near rivers and lakes"],
      ["heightDry", "heights", c(0, 1, .01), "How much drier the meadow is on the high ground"],
      ["slopeDry", "slopes", c(0, 2, .01), "How much drier the meadow is on slopes"],
      ["dryPatches", "bare patches", c(0, 1, .01), "Patches of dry bare earth between the tufts"],
      ["clumpContrast", "clumps", c(0, .6, .01), "How much the meadow’s clumps darken and lighten it"],
      ["fineContrast", "tufts", c(0, .6, .01), "How much its tufts’ own texture shows close in"],
      ["flowers", "flowers", c(0, 1.5, .01), "How many wildflowers (yellow, white, blue)"],
      ["flowerPatches", "flower drifts", c(0, 1, .01), "How much of the meadow the wildflowers’ drifts cover"]
    ]],
    ["Forest floor", [
      ["moss", "moss", c(0, 1, .01), "Moss on the forest floor"],
      ["canopyShade", "canopy dark", c(0, 1, .01), "How much darker the floor is where the canopy is closest"],
      ["litterContrast", "litter", c(0, 1, .01), "How much the leaf litter varies"]
    ]],
    ["Rock", [
      ["strataSpacing", "bed spacing", c(1, 30, .1), "Metres between the rock’s beds"],
      ["strata", "beds", c(0, 1, .01), "How much each bed’s tone differs"],
      ["cracks", "cracks", c(0, 1, .01), "Dark cracks in the rock"],
      ["lichen", "lichen", c(0, 1, .01), "Lichen on the flatter rock"]
    ]],
    ["Banks and wear", [
      ["bank", "river banks", c(0, .4, .001), "How far up from a river its bank of gravel and sand reaches (acres)"],
      ["beach", "lake shores", c(0, .6, .001), "How far up from a lake (or the sea) its bank of gravel and sand reaches (acres)"],
      ["wetMargin", "wet margin", c(0, .15, .001), "How far up from the water its margin of wet dark mud reaches (acres)"],
      ["shoreWobble", "shore wobble", c(0, .06, .001), "How much the water’s edge wanders in from where the land says (acres)"],
      ["wear", "wear", c(0, 1, .01), "How much the roads’ and yards’ wear shows on the ground"]
    ]],
    ["Ground detail", [
      ["broadScale", "broad (m)", c(200, 4e3, 10), "Metres across the broadest noise (the dry and wet drifts)"],
      ["driftScale", "drifts (m)", c(40, 600, 1), "Metres across the drifts’ noise"],
      ["clumpScale", "clumps (m)", c(5, 100, .5), "Metres across the clumps’ noise"],
      ["fineScale", "fine (m)", c(.5, 12, .05), "Metres across the fine texture’s noise"],
      ["tuftScale", "tufts (m)", c(.2, 4, .01), "Metres across the tufts’ noise"],
      ["speckScale", "speckle (m)", c(.5, 10, .05), "Metres across the flowers’ and pebbles’ speckle"],
      ["relief", "relief", c(0, 3, .01), "The detail normal’s strength overall (0 flat)"],
      ["reliefMeadow", "on meadow", c(0, 2, .01), "The relief on the meadow"],
      ["reliefLitter", "on litter", c(0, 2, .01), "The relief on the forest floor"],
      ["reliefRock", "on rock", c(0, 3, .01), "The relief on rock"],
      ["reliefSand", "on sand", c(0, 2, .01), "The relief on sand and the banks"]
    ]]
  ],
  Q = {
    lush: "The meadow at its lushest (by the water)",
    green: "The meadow, a little drier",
    olive: "The meadow, drier still",
    straw: "The meadow at its driest",
    soil: "Dry earth showing in the meadow",
    flowerYellow: "Yellow wildflowers",
    flowerWhite: "White wildflowers",
    flowerBlue: "Blue wildflowers",
    litter: "Leaf litter on the forest floor",
    litterDark: "The forest floor’s darkest",
    moss: "Moss on the forest floor",
    rock: "Rock",
    rockWarm: "Rock’s warmer beds",
    rockDark: "Rock’s darker beds",
    lichen: "Lichen on the rock",
    sand: "Sand on the banks (more by the lakes)",
    wetSand: "Wet sand at the water’s edge",
    mud: "Wet mud along the water’s edge, the rivers’ and the lakes’",
    gravel: "Gravel on the banks",
    worn: "Trodden earth by the roads and yards",
    bed: "The beds under the rivers’ and the lakes’ water"
  },
  Ne = [
    ["height", "height (m)", c(.05, 2, .01), "A tuft’s height"],
    ["heightVariety", "height varies", c(0, 1, .01), "How much tufts’ heights differ"],
    ["patchiness", "patchiness", c(0, 1, .01), "How much the grass grows in taller and shorter patches"],
    ["width", "blade width (m)", c(.01, .3, .005), "A blade’s width at its foot"],
    ["spread", "spread (m)", c(0, .6, .01), "How far a tuft’s blades spread at the foot"],
    ["lean", "lean", c(0, 1.5, .01), "How far its blades lean out"],
    ["wind", "wind", c(0, 1.5, .01), "How hard the wind blows the grass over"],
    ["windSpeed", "sway speed", c(0, 6, .05), "How fast the grass sways"],
    ["windTurn", "wind from", c(0, 6.283, .01), "Which way the wind blows (radians)"],
    ["gustScale", "gust size (m)", c(5, 300, 1), "How big the gusts are"],
    ["gustSpeed", "gust speed", c(0, 30, .1), "How fast the gusts cross the board (m/s)"],
    ["tips", "tips", c(0, 1, .01), "Lighter, yellower blade tips"],
    ["feet", "feet", c(0, 1, .01), "Darker at the blades’ feet"],
    ["jitter", "colour varies", c(0, .5, .01), "How much tufts’ and blades’ colours differ"],
    ["flowers", "flowers", c(0, 1, .01), "How many tufts flower where the ground has wildflowers"],
    ["flowerSize", "flower size (m)", c(.01, .3, .005), "A flower’s size"],
    ["flowerPixels", "flowers from (px)", c(2, 60, 1), "Flowers only on tufts at least this many pixels tall, so far ones don’t sparkle"],
    ["worn", "shorter worn", c(0, 1, .01), "How much shorter the grass is on worn ground"],
    ["minPixels", "least width (px)", c(.3, 3, .05), "A blade’s least width on the screen, so it never shimmers"],
    ["fadePixels", "fade at (px)", c(.5, 12, .1), "How many pixels tall a tuft fades out at"]
  ],
  He = [
    ["density", "tufts a m²", c(.2, 8, .05), "How many tufts a square metre close in"],
    ["full", "full to (m)", c(10, 400, 1), "Out to this far from the camera every tuft’s drawn"],
    ["thinning", "thinning", c(0, 4, .05), "How fast the tufts thin past that"],
    ["reach", "reach (m)", c(30, 800, 1), "No grass further from the camera than this"],
    ["blades", "blades", c(1, 12, 1), "Blades a tuft"],
    ["budget", "budget (ms)", c(.5, 10, .5), "Milliseconds a frame spent making tufts, at most"]
  ];

function Fe(a, e, s, n = "look") {
  const t = e.look;
  for (const [o, r] of Re) {
    const d = a.section(n, `Ground: ${o.toLowerCase()}`);
    for (const [f, g, h, w] of r) d.uniform(t.u[f], g, h, {
      doc: w
    })
  }
  const i = a.section(n, "Ground: colours");
  for (const o of Object.keys(Q)) i.bind(t.colours, o, {
    doc: Q[o],
    change: () => t.applyColours()
  });
  if (!s) return;
  const l = a.section(n, "Grass");
  l.bind(s.settings, "enabled", {
    label: "grass",
    doc: "Tufts of grass near the camera"
  });
  for (const [o, r, d, f] of He) l.bind(s.settings, o, {
    label: r,
    range: d,
    doc: f,
    change: () => s.refresh()
  });
  for (const [o, r, d, f] of Ne) l.uniform(s.u[o], r, d, {
    doc: f
  })
}
const Ce = {
    frame: "M4 7.5V4h3.5M12.5 4H16v3.5M16 12.5V16h-3.5M7.5 16H4v-3.5M6.5 10 10 7.8l3.5 2.2-3.5 2.2z",
    plan: "M10 2.8v6.6M7.4 6.9 10 9.5l2.6-2.6M3.5 14 10 11.5l6.5 2.5L10 16.5z",
    measure: "M3 6.5v7M17 6.5v7M3 10h14M5.6 8 3.5 10l2.1 2M14.4 8l2.1 2-2.1 2",
    photo: "M2.5 15.5 7.6 8.6l3.3 4.4 2.2-2.7 4.4 5.2zM14.6 3.4a1.7 1.7 0 1 1 0 3.4 1.7 1.7 0 1 1 0-3.4"
  },
  Ee = "M2.5 10s2.8-4.8 7.5-4.8 7.5 4.8 7.5 4.8-2.8 4.8-7.5 4.8S2.5 10 2.5 10zM10 8a2 2 0 1 0 0 4 2 2 0 1 0 0-4",
  _e = () => () => {};

function We({
  views: a,
  list: e
}) {
  R.useSyncExternalStore((a == null ? void 0 : a.subscribe) ?? _e, () => (a == null ? void 0 : a.version) ?? 0);
  const [s, n] = R.useState(!1), t = R.useRef(null);
  if (!a) return null;
  const i = a.ready,
    l = e.filter(({
      view: o
    }) => a.isOn(o));
  return u.jsxs("span", {
    className: "bd-pop-anchor bd-views",
    ref: t,
    children: [u.jsx(ee, {
      className: ["bd-views__button", s ? "is-open" : "", l.length ? "is-held" : ""].filter(Boolean).join(" "),
      icon: u.jsx(E, {
        d: Ee
      }),
      label: u.jsxs(u.Fragment, {
        children: ["View", u.jsx("span", {
          className: "pick__caret",
          children: u.jsx(E, {
            d: s ? Y.down : Y.up
          })
        })]
      }),
      tip: s ? void 0 : l.length ? `View · ${l.map(({name:o})=>o.toLowerCase()).join(", ")} on` : "Views: frame the board, plan view, photo mode, measure",
      "aria-label": "View",
      disabled: !i,
      "aria-haspopup": "menu",
      "aria-expanded": s,
      onClick: () => n(o => !o)
    }), s && u.jsx(se, {
      anchor: t,
      onClose: () => n(!1),
      label: "View",
      role: "menu",
      className: "bd-views__list",
      children: e.map(({
        view: o,
        key: r
      }) => {
        const d = a.isOn(o);
        return u.jsxs("button", {
          type: "button",
          role: "menuitem",
          className: `ctl bd-pop__item${d?" is-held":""}`,
          "aria-pressed": o === "frame" ? void 0 : d,
          onClick: () => {
            a.run(o), o !== "measure" && n(!1)
          },
          children: [u.jsx(E, {
            d: Ce[o]
          }), u.jsx("span", {
            className: "bd-pop__name",
            children: a.tip(o)
          }), u.jsx("kbd", {
            children: r
          })]
        }, o)
      })
    })]
  })
}
const X = "M3.8 9.6 10 4.4l6.2 5.2M5.6 8.4v7.2h8.8V8.4M8.6 15.6v-3.8h2.8v3.8",
  K = "M7.2 3.6 4.4 16.4M12.8 3.6l2.8 12.8M10 4.4v1.8M10 9.1v1.8M10 13.8v1.8",
  Le = "M2.6 8.6h14.8M3.6 8.6v7M16.4 8.6v7M6 15.6a4 4 0 0 1 8 0",
  Pe = "M2.6 16.2h14.8M3.8 16.2V9.4l3-2.2 3 2.2v6.8M9.8 16.2V6.2l3.2-2.4 3.2 2.4v10",
  Ie = "M2.8 15.6 7.4 4.4h5.2l4.6 11.2zM4.6 11.2h10.8M6.1 7.6h7.8M10 4.4v11.2",
  Oe = "M10 16.4v-3.2M10 3.4l-4.8 9.8h9.6z",
  T = (a, e, s = `${e}s`) => `${a.toLocaleString()} ${a===1?e:s}`;

function G(a) {
  return a.length < 2 ? a[0] ?? "" : `${a.slice(0,-1).join(", ")} and ${a[a.length-1]}`
}
const Ae = a => a >= 1e4 ? `${Math.round(a/1e3)}k` : a.toLocaleString();

function D({
  d: a,
  value: e,
  unit: s
}) {
  return u.jsxs("span", {
    className: "bd-tally__figure",
    children: [u.jsx(E, {
      d: a
    }), u.jsx("b", {
      children: e
    }, String(e)), s && u.jsx("small", {
      children: s
    })]
  })
}

function P({
  d: a,
  head: e,
  sub: s
}) {
  return u.jsxs("li", {
    className: "bd-tally__row",
    children: [u.jsx(E, {
      d: a
    }), u.jsxs("span", {
      children: [u.jsx("b", {
        children: e
      }), s && u.jsx("small", {
        children: s
      })]
    })]
  })
}

function qe({
  counts: a
}) {
  const [e, s] = R.useState(!1), n = R.useRef(null), t = a, i = (t == null ? void 0 : t.homes) ?? 0, l = (t == null ? void 0 : t.buildings) ?? 0, o = i + l, r = (t == null ? void 0 : t.km) ?? 0, d = (t == null ? void 0 : t.bridges) ?? 0, f = t == null ? void 0 : t.places, g = f ? f.town + f.village + f.hamlet : 0, h = o + r + ((t == null ? void 0 : t.fields) ?? 0) > 0, w = f ? [f.town && T(f.town, "town"), f.village && T(f.village, "village"), f.hamlet && T(f.hamlet, "hamlet")].filter(m => !!m) : [], b = t ? [t.roads && T(t.roads, "road"), t.tracks && T(t.tracks, "track"), d && T(d, "bridge")].filter(m => !!m) : [];
  return R.useEffect(() => {
    h || s(!1)
  }, [h]), h ? u.jsxs("span", {
    className: "bd-pop-anchor",
    ref: n,
    children: [u.jsxs("button", {
      type: "button",
      className: `ctl bd-tally${e?" is-open":""}`,
      "aria-expanded": e,
      "aria-haspopup": "dialog",
      "aria-label": `On the land: ${G([T(o,"home"),`${r.toFixed(1)} kilometres of road`,...d?[T(d,"bridge")]:[]])}`,
      "data-tip": e ? void 0 : "On the land",
      onClick: () => s(m => !m),
      children: [u.jsx(D, {
        d: X,
        value: o.toLocaleString()
      }), u.jsx(D, {
        d: K,
        value: r.toFixed(1),
        unit: "km"
      }), d > 0 && u.jsx(D, {
        d: Le,
        value: d
      })]
    }), e && u.jsx(se, {
      anchor: n,
      onClose: () => s(!1),
      label: "On the land",
      title: "On the land",
      className: "bd-tally__card",
      children: u.jsxs("ul", {
        className: "bd-tally__rows",
        children: [u.jsx(P, {
          d: X,
          head: T(o, "home"),
          sub: G([i && T(i, "homestead"), l && `${l.toLocaleString()} in villages and towns`].filter(m => !!m))
        }), g > 0 && u.jsx(P, {
          d: Pe,
          head: T(g, "place"),
          sub: G(w)
        }), ((t == null ? void 0 : t.fields) ?? 0) > 0 && u.jsx(P, {
          d: Ie,
          head: T(t.fields, "field")
        }), r > 0 && u.jsx(P, {
          d: K,
          head: `${r.toFixed(1)} km of road`,
          sub: G(b)
        }), u.jsx(P, {
          d: Oe,
          head: `${Ae((t==null?void 0:t.trees)??0)} trees`
        })]
      })
    })]
  }) : null
}
const Ge = u.jsxs(E, {
  children: [u.jsx("rect", {
    x: "4",
    y: "4",
    width: "12",
    height: "12",
    rx: "2.2"
  }), u.jsx("circle", {
    cx: "7.4",
    cy: "7.4",
    r: "1.15",
    className: "fill"
  }), u.jsx("circle", {
    cx: "10",
    cy: "10",
    r: "1.15",
    className: "fill"
  }), u.jsx("circle", {
    cx: "12.6",
    cy: "12.6",
    r: "1.15",
    className: "fill"
  })]
});

function Ye({
  disabled: a,
  onClick: e
}) {
  return u.jsx(ee, {
    className: "bd-dock-new",
    icon: Ge,
    label: "New land",
    solid: !0,
    tip: "A new project on new land",
    disabled: a,
    onClick: e
  })
}
export {
  Ve as G, Ye as N, se as P, qe as T, We as V, te as a, Fe as g, Ue as u
};