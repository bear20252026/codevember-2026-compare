var nr = Object.defineProperty;
var ar = (l, t, s) => t in l ? nr(l, t, {
  enumerable: !0,
  configurable: !0,
  writable: !0,
  value: s
}) : l[t] = s;
var c = (l, t, s) => ar(l, typeof t != "symbol" ? t + "" : t, s);
import {
  j as v,
  r as Y,
  d4 as ja,
  d5 as jo,
  d6 as K,
  d7 as Ks,
  d8 as eo,
  d9 as rr,
  da as hr,
  C as R,
  bW as Vt,
  am as Ot,
  aK as ss,
  Q as B,
  X as G,
  a7 as Hs,
  i as O,
  B as Ea,
  v as A,
  a4 as us,
  a3 as zt,
  d as Dt,
  y as C,
  z as H,
  b0 as ct,
  ab as rs,
  aL as pt,
  u as T,
  a6 as b,
  aq as ye,
  R as hs,
  a5 as Qs,
  ak as Rt,
  db as de,
  p as ts,
  x as St,
  dc as Oi,
  dd as La,
  ae as bt,
  aN as ji,
  c as xt,
  aZ as Rs,
  bE as Q,
  aM as ht,
  aJ as es,
  be as q,
  aR as Et,
  m as I,
  ad as Fe,
  o as wt,
  e as it,
  aa as lr,
  V as Ca,
  cY as Uo,
  cX as cr,
  W as X,
  de as ur,
  D as we,
  aO as hn,
  df as qo,
  dg as Fa,
  cL as Ht,
  aU as U,
  c7 as Wi,
  bq as kt,
  cq as dr,
  as as qt,
  U as mr,
  dh as ln,
  c0 as Ra,
  g as Jt,
  cJ as fr,
  cR as pr,
  cO as yr,
  q as wr,
  A as gt,
  al as ls,
  $ as bs,
  b7 as tt,
  b2 as ge,
  b6 as gr,
  bf as oo,
  aQ as ot,
  a$ as Wo,
  di as xr,
  n as br,
  dj as Do,
  dk as Mr,
  b5 as vr,
  aG as kr,
  cK as zr,
  aE as Ar,
  H as Sr,
  dl as Nr,
  cr as Ir,
  cs as Tr,
  dm as io,
  aV as Or,
  aW as jr
} from "./codevember-DZnWM2p0.js";
import {
  i as be
} from "./device-BjAlnH9D.js";
import {
  C as Er
} from "./cloud-sea-BCK2p5ns.js";
import {
  P as Gi,
  S as cn
} from "./planets-CRzqTkK0.js";
import {
  c as Lr
} from "./surface-maker-Ckf5nmvY.js";
import {
  S as Cr,
  W as no,
  G as un,
  A as Fr
} from "./bodies-B2v3WFcI.js";
import "./cloud-noise-7u1VXvl-.js";

function Rr() {
  return v.jsxs("div", {
    className: "pigeon__auto",
    role: "status",
    children: [v.jsx("b", {
      className: "pigeon__auto-title",
      children: "Auto pigeon"
    }), v.jsxs("span", {
      className: "pigeon__auto-says",
      children: ["Flying itself.", " ", v.jsx("span", {
        className: "pigeon__keys--desk",
        children: "Click or press a key"
      }), v.jsx("span", {
        className: "pigeon__keys--touch",
        children: "Tap"
      }), " to take over"]
    })]
  })
}
const Pr = "#15131b",
  $r = 16;

function Ei(l) {
  var t;
  return l.kind === "say" && (((t = l.word) == null ? void 0 : t.length) ?? 0) > $r
}

function _r(l) {
  let t = l >>> 0;
  return () => {
    t = t + 1831565813 >>> 0;
    let s = t;
    return s = Math.imul(s ^ s >>> 15, s | 1), s ^= s + Math.imul(s ^ s >>> 7, s | 61), ((s ^ s >>> 14) >>> 0) / 4294967296
  }
}
const cs = l => l.toFixed(1);

function Ur({
  id: l,
  x: t,
  y: s,
  word: e = "CRASH!",
  kind: o = "crash"
}) {
  const i = Y.useId(),
    n = o === "crash",
    r = Ei({
      word: e,
      kind: o
    }),
    h = Y.useMemo(() => {
      const a = _r(l * 7919 + 13),
        u = t * 100,
        d = s * 100,
        f = [0].map(() => {
          let z = "";
          for (let k = 0; k < 60; k++) {
            const j = (k + a()) / 60 * Math.PI * 2,
              E = 22 + a() * 24,
              S = .0015 + a() * a() * .008,
              L = 170;
            z += `M${cs(u+Math.cos(j)*E)} ${cs(d+Math.sin(j)*E)}L${cs(u+Math.cos(j-S)*L)} ${cs(d+Math.sin(j-S)*L)}L${cs(u+Math.cos(j+S)*L)} ${cs(d+Math.sin(j+S)*L)}Z`
          }
          return z
        }),
        m = 17,
        p = [];
      for (let M = 0; M < m * 2; M++) {
        const z = (M + (a() - .5) * .5) / (m * 2) * Math.PI * 2,
          k = o === "say" ? M % 2 ? .8 + a() * .03 : .9 + a() * .06 : M % 2 ? .63 + a() * .07 : .84 + a() * .3;
        p.push(`${cs(Math.cos(z)*172*k)},${cs(Math.sin(z)*98*k)}`)
      }
      let y = 0;
      const x = Math.min(1.25, 6 / e.length),
        w = [...e].map(M => {
          const z = (a() - .5) * 16,
            k = {
              ch: M,
              size: (84 + a() * 22) * x,
              dy: z - y,
              turn: (a() - .5) * 13
            };
          return y = z, k
        }),
        g = a() < .5 ? -1 : 1;
      return {
        lines: f,
        burst: p.join(" "),
        letters: w,
        left: Math.min(74, Math.max(26, u + g * (8 + a() * 8))),
        top: Math.min(60, Math.max(24, d - 30)),
        tilt: -g * (4 + a() * 7)
      }
    }, [l, t, s, e, o]);
  return r ? v.jsx("div", {
    className: "pigeon__crash",
    role: "status",
    children: v.jsx("div", {
      className: "pigeon__caption",
      style: {
        left: `${t*100}%`,
        top: `max(92px, ${s*100}%)`
      },
      children: e
    })
  }) : v.jsxs("div", {
    className: "pigeon__crash",
    role: "status",
    "aria-label": e,
    children: [n && v.jsx("div", {
      className: "pigeon__flash"
    }), n && v.jsx("svg", {
      className: "pigeon__lines",
      viewBox: "0 0 100 100",
      preserveAspectRatio: "none",
      "aria-hidden": "true",
      children: v.jsx("path", {
        d: h.lines[0]
      })
    }), v.jsx("div", {
      className: `pigeon__bang pigeon__bang--${o}`,
      style: {
        left: `${h.left}%`,
        top: `${h.top}%`,
        "--tilt": `${h.tilt}deg`
      },
      children: v.jsxs("svg", {
        viewBox: "-215 -135 430 270",
        "aria-hidden": "true",
        children: [v.jsxs("defs", {
          children: [v.jsx("pattern", {
            id: `${i}tone`,
            width: "7",
            height: "7",
            patternUnits: "userSpaceOnUse",
            patternTransform: "rotate(38)",
            children: v.jsx("circle", {
              cx: "3.5",
              cy: "3.5",
              r: "1.4",
              fill: Pr
            })
          }), v.jsxs("linearGradient", {
            id: `${i}fade`,
            x1: "0.2",
            y1: "0.1",
            x2: "0.9",
            y2: "1",
            children: [v.jsx("stop", {
              offset: "0.42",
              stopColor: "#fff",
              stopOpacity: "0"
            }), v.jsx("stop", {
              offset: "1",
              stopColor: "#fff",
              stopOpacity: "1"
            })]
          }), v.jsx("mask", {
            id: `${i}mask`,
            children: v.jsx("rect", {
              x: "-215",
              y: "-135",
              width: "430",
              height: "270",
              fill: `url(#${i}fade)`
            })
          }), v.jsx("clipPath", {
            id: `${i}clip`,
            children: v.jsx("polygon", {
              points: h.burst
            })
          })]
        }), v.jsx("polygon", {
          className: "pigeon__drop",
          points: h.burst,
          transform: "translate(5 6)"
        }), v.jsx("polygon", {
          className: "pigeon__burst",
          points: h.burst
        }), v.jsx("g", {
          className: "pigeon__tone",
          clipPath: `url(#${i}clip)`,
          mask: `url(#${i}mask)`,
          children: v.jsx("rect", {
            x: "-215",
            y: "-135",
            width: "430",
            height: "270",
            fill: `url(#${i}tone)`
          })
        }), v.jsx("text", {
          className: "pigeon__word",
          x: "0",
          y: "32",
          textAnchor: "middle",
          children: h.letters.map((a, u) => v.jsx("tspan", {
            fontSize: cs(a.size),
            dy: cs(a.dy),
            rotate: cs(a.turn),
            children: a.ch
          }, u))
        })]
      })
    })]
  })
}

function Vi(l, t, s) {
  let e = (Math.imul(l, 374761393) ^ Math.imul(t, 668265263) ^ s) >>> 0;
  return () => (e = Math.imul(e ^ e >>> 13, 1274126177) >>> 0, e = (e ^ e >>> 16) >>> 0, e / 4294967296)
}
const gs = 130,
  Eo = 43;

function Bi(l, t) {
  const s = Vi(l, t, 32350);
  if (s() > .46) return null;
  const e = (l + .2 + s() * .6) * gs,
    o = (t + .2 + s() * .6) * gs;
  return {
    x: e,
    y: K(e, o),
    z: o,
    r: 12 + s() * 6,
    rise: 17 + s() * 6
  }
}

function Pa(l, t, s) {
  const e = Bi(Math.floor(l / gs), Math.floor(s / gs));
  if (!e) return 0;
  const o = Math.hypot(l - e.x, s - e.z);
  if (o >= e.r || t > Eo) return 0;
  const i = 1 - No((o / e.r - .45) / .55),
    n = No((t - e.y - .5) / 3) * (1 - No((t - Eo + 9) / 9));
  return e.rise * i * n
}
const No = l => {
    const t = Math.min(1, Math.max(0, l));
    return t * t * (3 - 2 * t)
  },
  Yt = {
    sheep: 1,
    homesteads: 1,
    cosmonauts: 0
  },
  ds = 11;

function qi(l, t) {
  var r, h;
  const s = Vi(l, t, 23534),
    e = (l + .17 + s() * .66) * ds,
    o = (t + .17 + s() * .66) * ds,
    i = Math.sin(e * .019 + 2.1) * Math.sin(o * .0157 + .4) + .3 * Math.sin(e * .051 - o * .043),
    n = No((i - .45) / .25);
  if (s() > (.003 + .42 * n) * Yt.sheep || ja(e, o) > .05 || (h = (r = jo).at) != null && h.call(r, e, o) || K(e, o) < Ks.sea + .5) return null;
  for (let a = Math.round((o - 3) / eo); a <= Math.round((o + 3) / eo); a++)
    for (let u = Math.round((e - 3) / eo); u <= Math.round((e + 3) / eo); u++) {
      const d = rr(u, a);
      if (d && Math.hypot(d.x - e, d.z - o) < 3) return null
    }
  return {
    i: l,
    j: t,
    x: e,
    y: K(e, o),
    z: o,
    size: 1.45 + s() * .45,
    turn: s(),
    dice: s(),
    black: s() < .085
  }
}

function Wr(l, t, s) {
  const e = qi(Math.floor(l / ds), Math.floor(s / ds));
  if (!e) return null;
  const o = l - e.x,
    i = t - (e.y + .8 * e.size),
    n = s - e.z,
    r = 1.3 * e.size;
  return o * o + i * i * .8 + n * n < r * r ? e : null
}
const Gr = 0,
  Re = 240;

function Vr(l, t) {
  var n, r;
  if (Yt.cosmonauts <= 0) return null;
  const s = Vi(l, t, 49246);
  if (s() > .3 * Yt.cosmonauts) return null;
  const e = (l + .2 + s() * .6) * Re,
    o = (t + .2 + s() * .6) * Re,
    i = K(e, o);
  return i < Ks.sea + .5 || (r = (n = jo).at) != null && r.call(n, e, o) ? null : {
    i: l,
    j: t,
    x: e,
    y: i,
    z: o,
    turn: s(),
    dice: s(),
    ...(() => {
      const h = Yt.cosmonauts >= 1 && s() < .32 * Gr;
      return {
        golfer: h,
        flag: !h && s() < .55
      }
    })()
  }
}
const jt = {
    name: "Home",
    land: {
      relief: 1,
      crest: 0,
      woods: 1,
      lone: 1
    },
    turf: ["#3c8128", "#9fb646", "#c9b458"],
    blade: 1,
    bloom: 1,
    petals: ["#f2efe0", "#ffbd10", "#f24d80", "#6b57f2"],
    crowns: ["#2a6322", "#5c8f2a", "#8a8f2a"],
    bark: "#4a3a2c",
    shallow: "#2a9c9a",
    deep: "#0a3a5a",
    seaGlow: 0,
    cracks: "#ff5a14",
    crackGlow: 0,
    grain: 0,
    far: {
      sea: "#0a454f",
      deep: "#020a26",
      woods: "#0a260b",
      dry: "#805c2b",
      snow: "#ebf0f7",
      wetter: 0,
      seaGlow: 0,
      weather: "#edeff5",
      cover: 1
    },
    sky: {},
    clouds: .5,
    air: 1,
    mist: 1,
    stars: 0,
    sheep: 1,
    homesteads: 0
  },
  Js = {
    verdance: {
      ...jt,
      mist: .5,
      homesteads: 1
    },
    ember: {
      ...jt,
      name: "Ember",
      land: {
        relief: 1.1,
        crest: .35,
        sea: -5.5,
        terrace: .06,
        craters: .2,
        woods: .12,
        lone: .4
      },
      turf: ["#231716", "#3d2b28", "#5e4033"],
      blade: 0,
      bloom: 0,
      crowns: ["#2a1a16", "#45251a", "#7a3216"],
      bark: "#140d0b",
      shallow: "#d2400e",
      deep: "#ffa23a",
      seaGlow: 1.3,
      cracks: "#ff5a14",
      crackGlow: 1.1,
      grain: .5,
      far: {
        sea: "#ff5a18",
        deep: "#ffa040",
        woods: "#1a1210",
        dry: "#3a2622",
        snow: "#5a4a46",
        wetter: .06,
        seaGlow: .9,
        weather: "#4a3a36",
        cover: .6
      },
      sky: {
        zenith: ["#2e1410", .9, .3],
        horizon: ["#e0642c", .8, .55],
        under: ["#4a2420", .8, .45],
        skyLight: ["#c06a4a", .6],
        bounce: ["#ff6428", .65],
        sunColour: ["#ffae78", .4]
      },
      clouds: .32,
      air: .55,
      mist: 1.3,
      sheep: 0
    },
    saffra: {
      ...jt,
      name: "Saffra",
      land: {
        relief: 1.05,
        crest: .85,
        sea: -5.5,
        woods: 0,
        lone: .3
      },
      turf: ["#b25f38", "#d99a62", "#f0c890"],
      blade: 0,
      bloom: 0,
      crowns: ["#5e6e34", "#7f8446", "#a08a4a"],
      bark: "#5a3a24",
      shallow: "#efe7d8",
      deep: "#ddd0bb",
      grain: 1,
      far: {
        sea: "#d8cbb5",
        deep: "#c8b8a0",
        woods: "#7a4a2a",
        dry: "#a0522d",
        snow: "#f0e8e0",
        wetter: -.12,
        seaGlow: 0,
        weather: "#e8c8a8",
        cover: .3
      },
      sky: {
        zenith: ["#b98463", .55],
        horizon: ["#f2b98e", .55],
        under: ["#a07050", .55],
        skyLight: ["#d6a27e", .55],
        bounce: ["#c47042", .65],
        sunColour: ["#ffe0c0", .2]
      },
      clouds: .12,
      air: .8,
      mist: .3,
      sheep: .35
    },
    thalassa: {
      ...jt,
      name: "Thalassa",
      land: {
        relief: 1.1,
        crest: 0,
        sea: -6.5,
        woods: 1.4,
        lone: 2.2
      },
      turf: ["#2a9a3a", "#78c84a", "#c6e070"],
      blade: 1.25,
      bloom: 2.6,
      petals: ["#ffffff", "#ff9a20", "#ff3a5a", "#ff66c8"],
      crowns: ["#16722a", "#38a03e", "#2a8a5a"],
      bark: "#4a3424",
      shallow: "#2ad2c4",
      deep: "#0a4f92",
      far: {
        sea: "#18a8c0",
        deep: "#063a7a",
        woods: "#0a5a1a",
        dry: "#6aa040",
        snow: "#e8f0f0",
        wetter: .32,
        seaGlow: 0,
        weather: "#ffffff",
        cover: 1.1
      },
      sky: {
        zenith: ["#1888e0", .4],
        horizon: ["#a8eaf2", .4],
        skyLight: ["#a0d8f0", .3],
        bounce: ["#60c0a0", .4]
      },
      clouds: .6,
      mist: .8,
      sheep: .6,
      homesteads: .7
    },
    rime: {
      ...jt,
      name: "Rime",
      land: {
        relief: 1.1,
        crest: .2,
        sea: -6,
        terrace: .08,
        woods: .8,
        lone: 1
      },
      turf: ["#bccde4", "#e6eefa", "#ffffff"],
      blade: .35,
      bloom: .35,
      petals: ["#a8d4ff", "#ffffff", "#c4a8ff", "#86f0ff"],
      crowns: ["#c4d6ea", "#f4f8ff", "#9db6d2"],
      bark: "#55606e",
      shallow: "#a6dcf2",
      deep: "#3c78b0",
      grain: .3,
      far: {
        sea: "#a0c8e0",
        deep: "#5a88b0",
        woods: "#8aa0b8",
        dry: "#c8d8e8",
        snow: "#ffffff",
        wetter: 0,
        seaGlow: 0,
        weather: "#eef4ff",
        cover: .5
      },
      sky: {
        zenith: ["#5a8ad0", .3],
        horizon: ["#d0e8ff", .4],
        under: ["#a0b8d0", .4],
        skyLight: ["#c0d8ff", .4],
        bounce: ["#d0e8ff", .6],
        sunColour: ["#f0f4ff", .3]
      },
      clouds: .3,
      air: 1.2,
      mist: 1.4,
      sheep: .5,
      homesteads: .3
    },
    pale: {
      ...jt,
      name: "Pale",
      land: {
        relief: .7,
        crest: .4,
        craters: 1,
        woods: 0,
        lone: 0
      },
      turf: ["#66666c", "#96969c", "#c4c4c8"],
      blade: 0,
      bloom: 0,
      grain: .8,
      far: {
        sea: "#3a3a40",
        deep: "#2a2a30",
        woods: "#5a5a60",
        dry: "#7a7a80",
        snow: "#d0d0d4",
        wetter: -1,
        seaGlow: 0,
        weather: "#ffffff",
        cover: 0
      },
      sky: {
        zenith: ["#000000", 1],
        horizon: ["#1c1c24", 1, .12],
        under: ["#101014", 1, .12],
        skyLight: ["#5a5a6a", .8, .45],
        bounce: ["#808088", .5],
        sunColour: ["#fffaf2", 1]
      },
      clouds: 0,
      air: 4,
      mist: 0,
      stars: 1,
      sheep: .12,
      cosmonauts: 1
    },
    aurel: {
      ...jt,
      name: "Aurel",
      land: {
        relief: 1.15,
        crest: 0,
        woods: 0,
        lone: 0
      },
      turf: ["#b98a5a", "#f2e6cc", "#e8d3a8"],
      blade: 0,
      bloom: 0,
      far: {
        sea: "#d9b98a",
        deep: "#9a6a44",
        woods: "#c0603a",
        dry: "#b98a5a",
        snow: "#f2e6cc",
        wetter: .2,
        seaGlow: 0,
        weather: "#f2e6cc",
        cover: 1.2
      },
      sky: {
        zenith: ["#c09060", .5],
        horizon: ["#f0d8b0", .5],
        under: ["#a08060", .5],
        skyLight: ["#e0c8a0", .5],
        bounce: ["#d0a070", .6],
        sunColour: ["#fff0d0", .2]
      },
      clouds: .85,
      air: .7,
      mist: 1.6,
      sheep: 0
    }
  };
Object.assign(Js, {
  amaranth: {
    ...jt,
    name: "Amaranth",
    land: {
      relief: 1.05,
      crest: .1,
      sea: -6.5,
      woods: 1.2,
      lone: 1.4
    },
    turf: ["#8a2a7a", "#c45aa8", "#f0a0c8"],
    blade: 1.1,
    bloom: 1.8,
    petals: ["#ffe9a8", "#7af0e0", "#ffffff", "#ffb020"],
    crowns: ["#0f6a6a", "#1fa08a", "#3ac0b0"],
    bark: "#2a2238",
    shallow: "#58d0c8",
    deep: "#1a3a7a",
    far: {
      sea: "#2a8aa0",
      deep: "#141e5a",
      woods: "#0f5a5e",
      dry: "#a04a8e",
      snow: "#f6e8f4",
      wetter: .15,
      seaGlow: 0,
      weather: "#ffe8f4",
      cover: .9
    },
    sky: {
      zenith: ["#5a3aa8", .5],
      horizon: ["#ffc0a8", .55],
      under: ["#a07090", .5],
      skyLight: ["#d0a8e8", .45],
      bounce: ["#c060a0", .5],
      sunColour: ["#ffe0d0", .25]
    },
    clouds: .45,
    sheep: .8
  },
  brimstone: {
    ...jt,
    name: "Brimstone",
    land: {
      relief: 1.1,
      crest: .5,
      sea: -6,
      terrace: .1,
      craters: .2,
      woods: .1,
      lone: .3
    },
    turf: ["#6a5a1a", "#a8922a", "#d8c85a"],
    blade: 0,
    bloom: 0,
    crowns: ["#3a3418", "#5a4a1e", "#7a6a2a"],
    bark: "#1e1a10",
    shallow: "#c8e03a",
    deep: "#7aa81a",
    seaGlow: .7,
    cracks: "#e8ff5a",
    crackGlow: .5,
    grain: .7,
    far: {
      sea: "#b8d82a",
      deep: "#7a9a18",
      woods: "#3a3414",
      dry: "#8a7424",
      snow: "#e8e0a0",
      wetter: -.05,
      seaGlow: .5,
      weather: "#d8d090",
      cover: .8
    },
    sky: {
      zenith: ["#6a6a2a", .7, .6],
      horizon: ["#e0d070", .7],
      under: ["#7a7030", .7],
      skyLight: ["#c8c070", .6],
      bounce: ["#b0a030", .6],
      sunColour: ["#fff0a0", .4]
    },
    clouds: .4,
    air: .6,
    mist: 1.5,
    sheep: 0
  },
  noctis: {
    ...jt,
    name: "Noctis",
    land: {
      relief: 1.05,
      crest: .15,
      sea: -6.5,
      woods: .9,
      lone: 1.2
    },
    turf: ["#0c1a22", "#12303a", "#1c4a50"],
    blade: .9,
    bloom: 2.4,
    petals: ["#5af0ff", "#a0ffb0", "#ff7af0", "#fff8a0"],
    crowns: ["#0a2a30", "#0f4a4a", "#18686a"],
    bark: "#06090c",
    shallow: "#2af0e0",
    deep: "#0a5a8a",
    seaGlow: 1.1,
    cracks: "#4affe8",
    crackGlow: .6,
    grain: .2,
    far: {
      sea: "#18c8c0",
      deep: "#0a4a7a",
      woods: "#082028",
      dry: "#12303a",
      snow: "#3a6a78",
      wetter: .1,
      seaGlow: .8,
      weather: "#20405a",
      cover: .5
    },
    sky: {
      zenith: ["#04061a", .95, .25],
      horizon: ["#1a2a5a", .9, .4],
      under: ["#0a1028", .9, .3],
      skyLight: ["#3a5aa0", .8, .6],
      bounce: ["#0f4a5a", .7],
      sunColour: ["#a8c8ff", .7]
    },
    clouds: .2,
    air: 1.4,
    mist: .9,
    stars: .9,
    sheep: .3
  },
  aurum: {
    ...jt,
    name: "Aurum",
    land: {
      relief: 1,
      crest: .05,
      sea: -7,
      woods: 1.5,
      lone: 1.6
    },
    turf: ["#b8862a", "#e0b84a", "#f4dc8a"],
    blade: 1.1,
    bloom: .8,
    petals: ["#fff4d0", "#ff7a1a", "#d83a2a", "#ffd040"],
    crowns: ["#9c4a14", "#cf8418", "#e2b62c"],
    bark: "#3a2618",
    shallow: "#3a9aa8",
    deep: "#103a5a",
    far: {
      sea: "#1a5a70",
      deep: "#061a38",
      woods: "#a0401a",
      dry: "#c89a3a",
      snow: "#f4ecd8",
      wetter: .05,
      seaGlow: 0,
      weather: "#fff4e0",
      cover: .8
    },
    sky: {
      zenith: ["#3a7ad0", .3],
      horizon: ["#ffe0a8", .45],
      skyLight: ["#f0d0a0", .35],
      bounce: ["#d09040", .5],
      sunColour: ["#ffd9a0", .3]
    },
    clouds: .35,
    mist: 1.1
  },
  coralline: {
    ...jt,
    name: "Coralline",
    land: {
      relief: .95,
      crest: 0,
      sea: -6,
      woods: .5,
      lone: 1.8
    },
    turf: ["#f0a8a0", "#f8cfc0", "#fff0e0"],
    blade: .25,
    bloom: 1.2,
    petals: ["#ffffff", "#ff5a8a", "#ffa040", "#7ae0ff"],
    crowns: ["#1a8a4a", "#3ab060", "#7ad080"],
    bark: "#6a4a34",
    shallow: "#5aeada",
    deep: "#0a7ab0",
    grain: .4,
    far: {
      sea: "#28c0d0",
      deep: "#0a5a9a",
      woods: "#2a8a50",
      dry: "#f0b8a8",
      snow: "#fff4ee",
      wetter: .2,
      seaGlow: 0,
      weather: "#ffffff",
      cover: .7
    },
    sky: {
      zenith: ["#2a9ae8", .4],
      horizon: ["#ffd8d0", .45],
      skyLight: ["#c0e0f8", .3],
      bounce: ["#f0a090", .5]
    },
    clouds: .4,
    mist: .6,
    sheep: .5
  },
  onyx: {
    ...jt,
    name: "Onyx",
    land: {
      relief: 1.1,
      crest: .6,
      craters: .5,
      terrace: .1,
      sea: -6.5,
      woods: 0,
      lone: 0
    },
    turf: ["#15131c", "#262232", "#3c3650"],
    blade: 0,
    bloom: 0,
    shallow: "#d8e4ff",
    deep: "#8aa0d8",
    cracks: "#b8c8ff",
    crackGlow: .8,
    grain: .6,
    far: {
      sea: "#c0d0f0",
      deep: "#7088c0",
      woods: "#1a1824",
      dry: "#2a2636",
      snow: "#d0d8f0",
      wetter: -.3,
      seaGlow: .2,
      weather: "#8a80b0",
      cover: .3
    },
    sky: {
      zenith: ["#1a1038", .85, .4],
      horizon: ["#7a5ab0", .8, .6],
      under: ["#2a2048", .8, .5],
      skyLight: ["#8a78c8", .7, .8],
      bounce: ["#5a4a90", .6],
      sunColour: ["#e8e0ff", .5]
    },
    clouds: .1,
    air: 1.8,
    mist: .4,
    stars: .5,
    sheep: 0
  },
  verdigris: {
    ...jt,
    name: "Verdigris",
    land: {
      relief: 1.1,
      crest: .75,
      sea: -6,
      terrace: .06,
      woods: 0,
      lone: .2
    },
    turf: ["#2a7a68", "#5ab098", "#a8d8c0"],
    blade: 0,
    bloom: 0,
    crowns: ["#7a4a2a", "#a0623a", "#c8884a"],
    bark: "#3a2418",
    shallow: "#e8a05a",
    deep: "#b0602a",
    grain: .9,
    far: {
      sea: "#c8804a",
      deep: "#8a4a20",
      woods: "#2a6a5a",
      dry: "#4a9a84",
      snow: "#d8f0e8",
      wetter: -.1,
      seaGlow: 0,
      weather: "#f0d0b0",
      cover: .4
    },
    sky: {
      zenith: ["#c07840", .55],
      horizon: ["#f8c890", .55],
      under: ["#a06a40", .55],
      skyLight: ["#e0b080", .5],
      bounce: ["#4a9a84", .55],
      sunColour: ["#ffe4c0", .25]
    },
    clouds: .15,
    air: .75,
    mist: .4,
    sheep: .2
  },
  tempest: {
    ...jt,
    name: "Tempest",
    land: {
      relief: 1.15,
      crest: 0,
      woods: 0,
      lone: 0
    },
    turf: ["#2a5a9a", "#d8ecff", "#8ac0e8"],
    blade: 0,
    bloom: 0,
    far: {
      sea: "#6aa0d8",
      deep: "#1a3a7a",
      woods: "#f0f8ff",
      dry: "#3a6aa8",
      snow: "#e8f4ff",
      wetter: .2,
      seaGlow: 0,
      weather: "#e8f4ff",
      cover: 1.2
    },
    sky: {
      zenith: ["#1a4a9a", .55],
      horizon: ["#b8dcff", .5],
      under: ["#3a6aa8", .5],
      skyLight: ["#a8d0f8", .5],
      bounce: ["#5a90d0", .6],
      sunColour: ["#f0f8ff", .2]
    },
    clouds: .9,
    air: .7,
    mist: 1.6,
    sheep: 0
  },
  ash: {
    ...jt,
    name: "Ash",
    land: {
      relief: .8,
      crest: .5,
      craters: .9,
      woods: 0,
      lone: 0
    },
    turf: ["#2e2826", "#4a423e", "#6e645c"],
    blade: 0,
    bloom: 0,
    grain: .9,
    far: {
      sea: "#1e1a18",
      deep: "#141210",
      woods: "#3a3430",
      dry: "#4a423e",
      snow: "#8a807a",
      wetter: -1,
      seaGlow: 0,
      weather: "#ffffff",
      cover: 0
    },
    sky: {
      zenith: ["#000000", 1],
      horizon: ["#1c1a18", 1, .12],
      under: ["#100e0c", 1, .12],
      skyLight: ["#6a5a52", .8, .45],
      bounce: ["#80746c", .5],
      sunColour: ["#fffaf2", 1]
    },
    clouds: 0,
    air: 4,
    mist: 0,
    stars: 1,
    sheep: 0,
    cosmonauts: .6
  },
  frost: {
    ...jt,
    name: "Frost",
    land: {
      relief: .75,
      crest: .3,
      craters: .7,
      sea: -7,
      woods: 0,
      lone: 0
    },
    turf: ["#a8c4e0", "#dcecfa", "#ffffff"],
    blade: 0,
    bloom: 0,
    shallow: "#c8ecff",
    deep: "#6aa8d8",
    cracks: "#8ad0ff",
    crackGlow: .25,
    grain: .3,
    far: {
      sea: "#b0d8f0",
      deep: "#6a98c8",
      woods: "#c0d4e8",
      dry: "#dce8f4",
      snow: "#ffffff",
      wetter: -.5,
      seaGlow: 0,
      weather: "#ffffff",
      cover: 0
    },
    sky: {
      zenith: ["#000208", 1],
      horizon: ["#1a2438", 1, .15],
      under: ["#0c1220", 1, .12],
      skyLight: ["#6a80a8", .8, .5],
      bounce: ["#a0c0e0", .5],
      sunColour: ["#f4f8ff", 1]
    },
    clouds: 0,
    air: 4,
    mist: 0,
    stars: 1,
    sheep: 0,
    cosmonauts: .5
  }
});

function $a(l) {
  let t = 2166136261;
  for (const s of l) t = Math.imul(t ^ s.charCodeAt(0), 16777619) >>> 0;
  return () => (t = Math.imul(t ^ t >>> 15, 2246822507) >>> 0, t = Math.imul(t ^ t >>> 13, 3266489909) >>> 0, ((t ^ t >>> 16) >>> 0) / 4294967296)
}
const _a = .22;

function Br(l, t) {
  return t === "home" ? 0 : ($a(t + l)() - .5) * _a * Math.PI * 2
}

function Ho(l, t) {
  const s = Js[l] ?? jt;
  if (t === "home") return s;
  const e = $a(t + l),
    o = (e() - .5) * _a,
    i = .85 + e() * .35,
    n = new R,
    r = {
      h: 0,
      s: 0,
      l: 0
    },
    h = d => (n.set(d).getHSL(r), n.setHSL((r.h + o + 1) % 1, Math.min(1, r.s * i), r.l), `#${n.getHexString()}`),
    a = d => d.map(h),
    u = {};
  for (const [d, f] of Object.entries(s.sky)) u[d] = [h(f[0]), f[1]];
  return {
    ...s,
    land: {
      ...s.land,
      relief: Math.min(1.15, s.land.relief * (.8 + e() * .35)),
      crest: Math.min(1, Math.max(0, s.land.crest + (e() - .5) * .5)),
      terrace: e() < .35 ? e() * .12 : s.land.terrace ?? 0,
      craters: e() < .3 ? .3 + e() * .7 : s.land.craters ?? 0
    },
    turf: a(s.turf),
    petals: a(s.petals),
    crowns: a(s.crowns),
    shallow: h(s.shallow),
    deep: h(s.deep),
    far: {
      ...s.far,
      sea: h(s.far.sea),
      deep: h(s.far.deep),
      woods: h(s.far.woods),
      dry: h(s.far.dry),
      snow: h(s.far.snow)
    },
    sky: u
  }
}
const _t = (l, t) => {
  const s = new R(t);
  l.value.set(s.r, s.g, s.b)
};

function qr(l, t) {
  hr({
    relief: l.land.relief,
    crest: l.land.crest,
    sea: l.land.sea ?? -1e9,
    craters: l.land.craters ?? 0,
    terrace: l.land.terrace ?? 0,
    woods: l.land.woods,
    lone: l.land.lone
  }), Yt.sheep = l.sheep, Yt.homesteads = l.homesteads, Yt.cosmonauts = l.cosmonauts ?? 0;
  const s = t.meadow.look;
  _t(s.lush, l.turf[0]), _t(s.pale, l.turf[1]), _t(s.gold, l.turf[2]), s.blade.value = l.blade, s.bloom.value = l.bloom, l.petals.forEach((o, i) => _t(s.petals[i], o)), l.crowns.forEach((o, i) => _t(s.crowns[i], o)), _t(s.bark, l.bark), _t(s.shallow, l.shallow), _t(s.deep, l.deep), s.seaGlow.value = l.seaGlow, _t(s.cracks, l.cracks), s.crackGlow.value = l.crackGlow, s.grain.value = l.grain;
  const e = t.space.look;
  _t(e.sea, l.far.sea), _t(e.deep, l.far.deep), _t(e.woods, l.far.woods), _t(e.dry, l.far.dry), _t(e.snow, l.far.snow), e.wetter.value = l.far.wetter, e.seaGlow.value = l.far.seaGlow, _t(e.weather, l.far.weather), e.cover.value = l.far.cover, t.cover.value = l.clouds
}
const dn = l => l.r * .3 + l.g * .59 + l.b * .11,
  ke = new R;

function Dr(l, t) {
  for (const [s, e] of Object.entries(t.sky)) {
    const o = l[s];
    ke.set(e[0]);
    const i = dn(ke),
      n = dn(o);
    i > 1e-4 ? ke.multiplyScalar(n / i * (e[2] ?? 1)) : ke.setRGB(0, 0, 0), o.lerp(ke, e[1])
  }
}
const Yo = 6;
class Hr {
  constructor(t = 240) {
    c(this, "mesh");
    c(this, "tint", T(new b(1, 1, 1)));
    c(this, "home");
    c(this, "slots", Array.from({
      length: Yo
    }, () => null));
    c(this, "scanned", [NaN, NaN]);
    c(this, "clock", T(0));
    c(this, "right", T(new b(1, 0, 0)));
    c(this, "up", T(new b(0, 1, 0)));
    this.seeds = t;
    const s = Yo * t;
    this.home = new Float32Array(s * 4);
    const e = new Float32Array(s * 4);
    let o = 99;
    const i = () => (o = o * 1664525 + 1013904223 >>> 0, o / 4294967296);
    for (let z = 0; z < s * 4; z++) e[z] = i();
    const n = new Vt(2, 2),
      r = new Ot(this.home, 4);
    r.setUsage(ss), n.setAttribute("home", r), n.setAttribute("dice", new Ot(e, 4));
    const h = new B({
        transparent: !0,
        depthWrite: !1
      }),
      a = G("home", "vec4"),
      u = G("dice", "vec4"),
      d = this.clock,
      f = Hs(u.y.add(d.mul(u.w.mul(.025).add(.03)))),
      m = a.y.add(.8).add(f.mul(O(Eo + 2).sub(a.y))),
      p = a.w.mul(Ea(u.z).mul(.5).add(.08)).mul(f.mul(.8).add(.45)),
      y = u.x.mul(6.2832).add(d.mul(u.w.mul(.6).add(.8))).add(f.mul(5)),
      x = A(a.x.add(us(y).mul(p)), m.add(zt(d.mul(1.7).add(u.w.mul(30))).mul(.3)), a.z.add(zt(y).mul(p))),
      w = x.sub(Dt).length(),
      g = O(.055).add(w.mul(.0015)).mul(C(0, .1, f)).mul(O(1).sub(C(.82, 1, f))).mul(H(.5, a.w)),
      M = ct.xy;
    h.positionNode = x.add(this.right.mul(M.x).add(this.up.mul(M.y)).mul(g)), h.colorNode = this.tint, h.opacityNode = O(1).sub(C(.25, 1, rs().sub(.5).length().mul(2))).mul(.85), this.mesh = new pt(n, h, s), this.mesh.frustumCulled = !1, this.mesh.renderOrder = 4
  }
  get columns() {
    return this.slots
  }
  scan(t) {
    const s = Math.floor(t.x / gs),
      e = Math.floor(t.z / gs);
    if (s === this.scanned[0] && e === this.scanned[1]) return;
    this.scanned = [s, e];
    const o = [];
    for (let a = e - 2; a <= e + 2; a++)
      for (let u = s - 2; u <= s + 2; u++) {
        const d = Bi(u, a);
        d && o.push(d)
      }
    const i = a => Math.hypot(a.x - t.x, a.z - t.z);
    o.sort((a, u) => i(a) - i(u));
    const n = o.slice(0, Yo),
      r = (a, u) => a !== null && a.x === u.x && a.z === u.z,
      h = this.slots.map(a => n.some(u => r(a, u)) ? a : null);
    for (const a of n) h.some(u => r(u, a)) || (h[h.indexOf(null)] = a);
    h.forEach((a, u) => {
      if (a !== this.slots[u])
        for (let d = 0; d < this.seeds; d++) this.home.set(a ? [a.x, a.y, a.z, a.r] : [0, 0, 0, 0], (u * this.seeds + d) * 4)
    }), this.slots = h, this.mesh.geometry.getAttribute("home").needsUpdate = !0
  }
  update(t, s, e) {
    if (this.clock.value += t, this.mesh.visible = e, !e) return;
    this.scan(s.position);
    const o = s.matrixWorld.elements;
    this.right.value.set(o[0], o[1], o[2]), this.up.value.set(o[4], o[5], o[6])
  }
  dispose() {
    this.mesh.geometry.dispose(), this.mesh.material.dispose()
  }
}
class Yr {
  constructor(t = 700, s = 84) {
    c(this, "mesh");
    c(this, "night", T(0));
    c(this, "centre", T(new ye));
    c(this, "clock", T(0));
    c(this, "right", T(new b(1, 0, 0)));
    c(this, "up", T(new b(0, 1, 0)));
    const e = new Float32Array(t * 4);
    let o = 4242;
    const i = () => (o = o * 1664525 + 1013904223 >>> 0, o / 4294967296);
    for (let M = 0; M < t; M++) e.set([i() * s, i() * s, i(), i()], M * 4);
    const n = new Vt(2, 2);
    n.setAttribute("fly", new Ot(e, 4));
    const r = new B({
        transparent: !0,
        depthWrite: !1,
        blending: hs
      }),
      h = G("fly", "vec4"),
      a = this.clock,
      u = h.xy.sub(this.centre),
      d = u.sub(Qs(u.div(s).add(.5)).mul(s)),
      f = this.centre.add(d).add(Rt(zt(a.mul(.31).add(h.z.mul(40))), us(a.mul(.27).add(h.w.mul(40)))).mul(1.6)),
      m = A(f.x, de(f).add(.5).add(h.z.mul(2.4)).add(zt(a.mul(.9).add(h.w.mul(50))).mul(.3)), f.y),
      p = ts(St(zt(a.mul(h.w.mul(1.4).add(1.3)).add(h.z.mul(60))), 0), 3),
      y = O(1).sub(C(s * .3, s * .48, d.length())),
      x = m.sub(Dt).length(),
      w = O(.05).add(x.mul(.0024)).mul(y),
      g = ct.xy;
    r.positionNode = m.add(this.right.mul(g.x).add(this.up.mul(g.y)).mul(w)), r.colorNode = A(.72, 1, .26).mul(O(1).sub(C(.1, 1, rs().sub(.5).length().mul(2)))).mul(p.mul(5.5)).mul(this.night), this.mesh = new pt(n, r, t), this.mesh.frustumCulled = !1, this.mesh.renderOrder = 4, this.mesh.visible = !1
  }
  update(t, s, e, o) {
    if (this.clock.value += t, this.night.value = o, this.mesh.visible = o > .01, !this.mesh.visible) return;
    this.centre.value.set(s.position.x + e.x * 26, s.position.z + e.z * 26);
    const i = s.matrixWorld.elements;
    this.right.value.set(i[0], i[1], i[2]), this.up.value.set(i[4], i[5], i[6])
  }
  dispose() {
    this.mesh.geometry.dispose(), this.mesh.material.dispose()
  }
}
const Ms = 520,
  Zr = 1.1,
  Xr = 110,
  We = Xr * Zr,
  Li = We * .47;

function Kr(l, t, s) {
  let e = (Math.imul(l, 374761393) ^ Math.imul(t, 668265263) ^ s) >>> 0;
  return () => (e = Math.imul(e ^ e >>> 13, 1274126177) >>> 0, e = (e ^ e >>> 16) >>> 0, e / 4294967296)
}

function Qr(l, t) {
  let s = 1 / 0,
    e = -1 / 0,
    o = 0;
  const i = We * .42;
  for (let r = 0; r < 24; r++) {
    const h = r * 2.39996,
      a = i * Math.sqrt((r + .5) / 24),
      u = l + Math.cos(h) * a,
      d = t + Math.sin(h) * a,
      f = K(u, d);
    s = Math.min(s, f), e = Math.max(e, f), o = Math.max(o, ja(u, d))
  }
  const n = K(l, t) < Ks.sea + 1.5 ? 1e3 : 0;
  return {
    score: (e - s) / Ks.relief + o * 6 + n,
    drop: e - s
  }
}
const Ci = new Map,
  Ua = (l, t) => (l + 32768) * 65536 + (t + 32768);

function Jr() {
  Ci.clear()
}

function Wa(l, t) {
  if (Yt.homesteads <= 0) return null;
  const s = Ua(l, t),
    e = Ci.get(s);
  if (e !== void 0) return e;
  const o = Kr(l, t, 360109);
  let i = null;
  if (o() < .62 * Yt.homesteads) {
    let n = {
      score: 1 / 0,
      drop: 0,
      x: 0,
      z: 0
    };
    const r = .5 - (Li + 4) / Ms;
    for (let h = 0; h < 36; h++) {
      const a = (l + .5 + (o() - .5) * 2 * r) * Ms,
        u = (t + .5 + (o() - .5) * 2 * r) * Ms,
        d = Qr(a, u);
      d.score < n.score && (n = {
        ...d,
        x: a,
        z: u
      })
    }
    n.score < 16 && n.drop < 15 && (i = {
      i: l,
      j: t,
      x: n.x,
      z: n.z,
      x0: n.x - We / 2,
      z0: n.z - We / 2,
      seed: Math.floor(o() * 2 ** 31)
    })
  }
  return Ci.set(s, i), i
}

function th(l, t) {
  if (Yt.homesteads <= 0) return !1;
  const s = Wa(Math.floor(l / Ms), Math.floor(t / Ms));
  if (!s) return !1;
  const e = l - s.x,
    o = t - s.z;
  return e * e + o * o < Li * Li
}
const Lo = new Map;

function sh(l, t, s) {
  if (Lo.size === 0) return !1;
  const e = Lo.get(Ua(Math.floor(l / Ms), Math.floor(s / Ms)));
  if (!e) return !1;
  for (let o = 0; o < e.length; o += 8) {
    if (t < e[o + 6] - 1 || t > e[o + 6] + e[o + 7]) continue;
    const i = l - e[o],
      n = s - e[o + 1];
    if (!(Math.abs(i * e[o + 2] + n * e[o + 3]) > e[o + 4]) && !(Math.abs(-i * e[o + 3] + n * e[o + 2]) > e[o + 5])) return !0
  }
  return !1
}
const ms = {
  springs: new Map,
  knocks: new Map,
  scares: new Map
};

function Zo(l, t, s, e) {
  for (const o of ms[l].values()) {
    const i = o(t, s, e);
    if (i) return i
  }
  return null
}
const mt = {
  cruise: 16,
  least: 4,
  light: 8,
  heavy: 34,
  fall: 30,
  sink: 3.5,
  pullOut: .6,
  drag: .004,
  yaw: .6,
  floor: 2.6,
  lift: 45,
  crash: 27,
  throw: 3.4,
  throws: 5,
  tree: 21,
  heap: 1.9,
  carry: 2.4,
  spring: 15,
  rebound: .3,
  orbit: 5,
  blast: 205,
  push: 1.1,
  airFrom: 110,
  airTo: 400,
  space: 26,
  plunge: 260,
  recover: 55
};

function eh(l) {
  const t = Math.min(1, Math.max(0, (l - mt.airFrom) / (mt.airTo - mt.airFrom)));
  return 1 - t * t * (3 - 2 * t)
}
class oh {
  constructor() {
    c(this, "x", 0);
    c(this, "y", 14);
    c(this, "z", 0);
    c(this, "vx", 0);
    c(this, "vy", 0);
    c(this, "vz", mt.cruise);
    c(this, "yaw", 0);
    c(this, "grounded", !1);
    c(this, "since", 0);
    c(this, "run", 0);
    c(this, "heap", 0);
    c(this, "ground", 0);
    c(this, "slope", {
      x: 0,
      z: 0
    });
    c(this, "lift", 0);
    c(this, "sprung", 0);
    c(this, "knocked", 0);
    c(this, "scared", 0);
    c(this, "inLeaves", !1);
    c(this, "boost", 0);
    c(this, "away", !1);
    c(this, "air", 1);
    this.ground = K(this.x, this.z), this.y = this.ground + 14
  }
  get speed() {
    return Math.hypot(this.vx, this.vy, this.vz)
  }
  step(t, s, e, o = []) {
    const i = Math.max(1, Math.ceil(t / .008333333333333333));
    for (let n = 0; n < i; n++) this.sub(t / i, s, e, o);
    return o
  }
  sub(t, s, e, o) {
    const i = mt;
    if (this.heap > 0) {
      this.tumble(t);
      return
    }
    this.yaw += (e * i.yaw - this.yaw) * (1 - Math.exp(-t * 2.2));
    const n = Math.sin(this.yaw),
      r = Math.cos(this.yaw);
    let h = Math.max(i.least, this.vx * n + this.vz * r);
    const a = this.air = eh(this.y);
    a < .05 ? this.away = !0 : this.away && a > .3 && this.vy < 0 && (this.away = !1, o.push({
      kind: "reentry",
      speed: -this.vy
    })), this.boost > 0 && (this.boost -= t, this.vy += (i.blast - this.vy) * (1 - Math.exp(-t * 6)), s = !1);
    const u = s ? i.heavy : i.light;
    this.vy -= (i.space + (u - i.space) * a) * t;
    const d = i.plunge + (i.fall - i.plunge) * a;
    if (this.vy < -d && (this.vy = -d), !s) {
      if (this.vy < -3.5 && !this.grounded && a > 0) {
        const x = this.vy;
        this.vy += (-3.5 - this.vy) * (1 - Math.exp(-t * 3.2 * a)), x < -2 * i.sink && (h = Math.sqrt(h * h + i.pullOut * (x * x - this.vy * this.vy)))
      }
      h < i.cruise && (h += (i.cruise - h) * (1 - Math.exp(-t * 1.2 * a)))
    }
    const f = h - i.cruise;
    f > 0 && (h -= i.drag * (s ? .5 : 1) * f * f * a * t);
    const m = Pa(this.x, this.y, this.z);
    if (m > 0 && this.lift <= 0 && o.push({
        kind: "thermal"
      }), this.lift = m, !s && m > 0 && m > this.vy && (this.vy += (m - this.vy) * (1 - Math.exp(-t * i.carry))), !s) {
      const x = Math.min(1, Math.max(0, (h - 45) / 60)),
        w = i.floor + (i.recover - i.floor) * x,
        g = this.y - this.ground,
        M = h * (n * this.slope.x + r * this.slope.z),
        z = (w - g) * 2.5;
      g < w + 3 && this.vy - M < z && (this.vy += Math.min(i.lift * t, z - (this.vy - M)));
      const k = .6,
        E = (K(this.x + n * h * k, this.z + r * h * k) + w - this.y) / k;
      this.vy < E && (this.vy += Math.min(i.lift * t, E - this.vy))
    }
    this.vx = n * h, this.vz = r * h, this.x += this.vx * t, this.y += this.vy * t, this.z += this.vz * t, this.since += t, this.ground = K(this.x, this.z), Oi(this.x, this.z, this.slope);
    const p = La(this.x, this.y + .2, this.z) || sh(this.x, this.y + .2, this.z);
    if (p && this.speed > i.tree) {
      o.push({
        kind: "crash",
        speed: this.speed,
        into: "tree"
      }), this.vx *= -.25, this.vz *= -.25, this.vy = 4, this.heap = i.heap, this.run = 0, this.grounded = !1, this.since = 0, this.inLeaves = !1;
      return
    }
    p && !this.inLeaves && o.push({
      kind: "leaves"
    }), this.inLeaves = p, this.sprung -= t;
    const y = this.sprung <= 0 ? Wr(this.x, this.y + .2, this.z) : null;
    if (y) {
      o.push({
        kind: "bounce",
        sheep: y,
        speed: this.speed
      }), this.vy = i.spring + i.rebound * Math.max(0, -this.vy) + i.throw * Math.min(this.run, i.throws), this.y = Math.max(this.y, y.y + 1.1 * y.size), this.run++, this.grounded = !1, this.since = 0, this.sprung = .5, (y.black || this.run >= i.orbit) && this.blast(o);
      return
    }
    if (this.sprung <= 0) {
      const x = Zo("springs", this.x, this.y + .2, this.z);
      if (x) {
        o.push({
          kind: "spring",
          hit: x,
          speed: this.speed
        }), this.vy = i.spring + i.rebound * Math.max(0, -this.vy) + i.throw * Math.min(this.run, i.throws), this.y = Math.max(this.y, x.y), this.run++, this.grounded = !1, this.since = 0, this.sprung = .5, this.run >= i.orbit && this.blast(o);
        return
      }
    }
    if (this.knocked -= t, this.knocked <= 0) {
      const x = Zo("knocks", this.x, this.y + .2, this.z);
      if (x) {
        o.push({
          kind: "knock",
          hit: x
        });
        const w = this.x - x.x,
          g = this.z - x.z,
          M = Math.hypot(w, g) || 1;
        this.x += w / M * 1.2, this.z += g / M * 1.2, this.vx *= .35, this.vz *= .35, this.vy = Math.max(this.vy, 5), this.knocked = .6;
        return
      }
    }
    if (this.scared -= t, this.scared <= 0 && this.y - this.ground < 7) {
      const x = Zo("scares", this.x, this.y + .2, this.z);
      x && (o.push({
        kind: "scare",
        hit: x
      }), this.vy = Math.max(this.vy, 0) + 9, this.grounded = !1, this.scared = 1.5)
    }
    if (this.y <= this.ground) {
      const x = Math.hypot(this.slope.x, 1, this.slope.z),
        w = -this.slope.x / x,
        g = 1 / x,
        M = -this.slope.z / x,
        z = -(this.vx * w + this.vy * g + this.vz * M);
      if (this.y = this.ground, z > 0) {
        if (!this.grounded && z > i.crash) {
          o.push({
            kind: "crash",
            speed: this.speed,
            into: "land"
          });
          const k = 1.45 * z;
          this.vx = (this.vx + w * k) * .45, this.vy = (this.vy + g * k) * .45 + 3, this.vz = (this.vz + M * k) * .45, this.heap = i.heap, this.run = 0, this.grounded = !1, this.since = 0;
          return
        }
        this.vx += w * z, this.vy += g * z, this.vz += M * z
      }
      this.grounded || (this.grounded = !0, this.since = 0, o.push({
        kind: "land",
        hard: Math.max(0, z) / i.crash
      }))
    } else if (this.grounded && this.y > this.ground + .2) {
      this.grounded = !1;
      const x = this.since > .3 && this.speed > i.cruise * 1.25 && this.vy > 3;
      x ? (this.vy += i.throw * Math.min(this.run, i.throws), this.run++, this.run >= i.orbit && this.blast(o)) : this.since > .3 && (this.run = 0), o.push({
        kind: "launch",
        speed: this.speed,
        clean: x
      }), this.since = 0
    }
  }
  blast(t = []) {
    this.boost = mt.push, this.grounded = !1, this.since = 0, this.heap = 0, this.run = 0, t.push({
      kind: "blast"
    })
  }
  tumble(t) {
    if (this.heap -= t, this.vy -= 22 * t, this.x += this.vx * t, this.y += this.vy * t, this.z += this.vz * t, this.ground = K(this.x, this.z), Oi(this.x, this.z, this.slope), this.y <= this.ground) {
      const s = Math.hypot(this.slope.x, 1, this.slope.z),
        e = -this.slope.x / s,
        o = 1 / s,
        i = -this.slope.z / s,
        n = -(this.vx * e + this.vy * o + this.vz * i);
      if (this.y = this.ground, n > 0) {
        const r = 1.4 * n;
        this.vx = (this.vx + e * r) * .8, this.vy = this.vy + o * r, this.vz = (this.vz + i * r) * .8
      }
    }
    this.heap <= 0 && (this.heap = 0, this.yaw = Math.max(-.6, Math.min(mt.yaw, Math.atan2(this.vx, Math.max(this.vz, 1)))), this.vy = Math.max(this.vy, 2), this.since = 0)
  }
}
const Z = {
    slow: 8,
    launch: 7.6,
    least: 4.5,
    most: 32,
    sunPull: 22,
    reach: 3.6,
    reachPlus: 2.4,
    close: 1.32,
    homeClose: 1.12,
    catch: 1.45,
    drawIn: .55,
    swing: 6.4,
    kick: 1.2,
    settle: 1.5,
    glide: .75,
    land: 2.6,
    regrab: .5,
    edge: 74
  },
  Pe = l => l.kind === "world" || l.kind === "moon" || l.kind === "giant";

function Fi(l = "verdance") {
  const t = [{
    id: "sun",
    kind: "sun",
    r: 4.2,
    x: 0,
    y: 0,
    vx: 0,
    vy: 0,
    distance: 0,
    period: 1,
    phase: 0,
    done: !1
  }];
  for (const s of Gi) {
    const e = s.type === "giant" ? "giant" : "world";
    if (t.push({
        id: s.id,
        kind: s.id === l ? "home" : e,
        natural: e,
        r: s.type === "giant" ? s.giant.radius : s.look.radius,
        x: 0,
        y: 0,
        vx: 0,
        vy: 0,
        distance: s.orbit.distance,
        period: s.orbit.period,
        phase: s.orbit.phase,
        done: s.id === l
      }), s.type === "world" && s.moon) {
      const o = s.moon.name.toLowerCase();
      t.push({
        id: o,
        kind: o === l ? "home" : "moon",
        natural: "moon",
        r: s.moon.look.radius,
        x: 0,
        y: 0,
        vx: 0,
        vy: 0,
        distance: s.moon.distance,
        period: s.moon.period,
        phase: .2,
        of: s.id,
        done: o === l
      })
    }
  }
  return t
}
class Tt {
  constructor(t = 0, s = {}) {
    c(this, "bodies");
    c(this, "setup");
    c(this, "home");
    c(this, "sun");
    c(this, "x", 0);
    c(this, "y", 0);
    c(this, "vx", 0);
    c(this, "vy", 0);
    c(this, "hooked", null);
    c(this, "landing", !1);
    c(this, "far", 0);
    c(this, "way", 1);
    c(this, "shy", null);
    c(this, "left", null);
    c(this, "leftAt", -10);
    c(this, "angle", 0);
    c(this, "swing", 0);
    c(this, "slings", 0);
    c(this, "state", "fly");
    c(this, "hookedAt", 0);
    c(this, "time", 0);
    c(this, "clock");
    this.clock = t, this.setup = {
      bodies: s.bodies ?? Fi(),
      pull: s.pull ?? Z.sunPull,
      edge: s.edge ?? Z.edge,
      escapes: s.escapes ?? !0,
      homeCatch: s.homeCatch ?? !0,
      enterAfter: s.enterAfter ?? 0,
      coreAfter: s.coreAfter ?? 0,
      homeLast: s.homeLast ?? !0,
      falloff: s.falloff ?? "square",
      pace: s.pace ?? 1
    }, this.bodies = this.setup.bodies, this.sun = this.bodies.find(e => e.kind === "sun"), this.home = this.bodies.find(e => e.kind === "home") ?? this.sun, this.place()
  }
  place() {
    const t = new Map;
    for (const e of this.bodies) {
      if (e.kind === "sun") {
        t.set(e.id, {
          x: 0,
          y: 0,
          vx: 0,
          vy: 0
        });
        continue
      }
      const o = e.period * Z.slow,
        i = e.phase * Math.PI * 2 + this.clock / o * Math.PI * 2,
        n = Math.PI * 2 / o,
        r = {
          x: Math.cos(i) * e.distance,
          y: Math.sin(i) * e.distance,
          vx: -Math.sin(i) * e.distance * n,
          vy: Math.cos(i) * e.distance * n
        },
        h = e.of ? t.get(e.of) : null;
      h && (r.x += h.x, r.y += h.y, r.vx += h.vx, r.vy += h.vy), t.set(e.id, r)
    }
    const s = t.get(this.home.id);
    for (const e of this.bodies) {
      const o = t.get(e.id);
      e.x = o.x - s.x, e.y = o.y - s.y, e.vx = o.vx - s.vx, e.vy = o.vy - s.vy
    }
  }
  launch(t, s, e) {
    this.x = t * e, this.y = s * e, this.vx = t * Z.launch, this.vy = s * Z.launch
  }
  put(t, s, e, o) {
    this.x = t, this.y = s, this.vx = e, this.vy = o, this.hooked = null, this.landing = !1, this.state = "fly"
  }
  get entering() {
    const t = this.hooked;
    if (!t) return 0;
    if (t.kind === "sun") {
      const e = this.setup.coreAfter;
      return e > 0 ? Math.min(1, (this.time - this.hookedAt) / e) : 0
    }
    if (this.landing) return 1;
    const s = this.setup.enterAfter > 0 ? this.setup.enterAfter : Pe(t) || t.kind === "home" ? Z.land : 0;
    return s > 0 ? Math.min(1, (this.time - this.hookedAt) / s) : 0
  }
  static reach(t) {
    return t.reach ?? t.r * Z.reach + Z.reachPlus
  }
  nearest() {
    let t = null,
      s = 1 / 0;
    for (const i of this.bodies) {
      if (i.kind === "home" && this.setup.homeLast || i === this.shy || i === this.left && this.time - this.leftAt < Z.regrab) continue;
      const r = Math.hypot(i.x - this.x, i.y - this.y) / Tt.reach(i);
      r < 1 && r < s && (s = r, t = i)
    }
    if (t || this.time < .5) return t;
    const e = this.home;
    return Math.hypot(e.x - this.x, e.y - this.y) < Tt.reach(e) ? e : null
  }
  step(t, s, e = []) {
    t *= this.setup.pace;
    const o = Math.max(1, Math.ceil(t / (1 / 120)));
    for (let i = 0; i < o && this.state === "fly"; i++) this.sub(t / o, s, e);
    return e
  }
  sub(t, s, e) {
    if (this.time += t, this.clock += t, this.place(), this.shy && Math.hypot(this.shy.x - this.x, this.shy.y - this.y) > Tt.reach(this.shy) && (this.shy = null), s && !this.hooked) {
      const m = this.nearest();
      m && this.hook(m, e)
    } else !s && this.hooked && !this.landing && this.unhook(e);
    const o = this.hooked;
    if (o && (o.kind === "sun" ? this.setup.coreAfter > 0 && this.time - this.hookedAt > this.setup.coreAfter : this.setup.enterAfter > 0 && this.time - this.hookedAt > this.setup.enterAfter)) {
      this.state = "entered", e.push({
        kind: "enter",
        body: o
      });
      return
    }
    if (o && !this.landing && this.setup.enterAfter <= 0 && (Pe(o) || o.kind === "home") && this.time - this.hookedAt > Z.land && (this.landing = !0, o.kind !== "home")) {
      const m = o.x,
        p = o.y;
      this.rehome(o), e.push({
        kind: "arrive",
        body: o,
        dx: m,
        dy: p
      })
    }
    if (o) {
      const m = o.r * (this.landing ? Z.homeClose : Z.close),
        p = this.far;
      this.far = m + (this.far - m) * Math.exp(-t * (this.landing ? Z.settle : Z.drawIn)), this.swing = Math.min(Z.most, this.swing * p / this.far), this.landing && (this.swing += (o.r * Z.glide - this.swing) * (1 - Math.exp(-t * 4))), this.angle += this.way * this.swing * t / this.far, this.x = o.x + Math.cos(this.angle) * this.far, this.y = o.y + Math.sin(this.angle) * this.far;
      const y = this.way * this.swing;
      this.vx = o.vx - Math.sin(this.angle) * y, this.vy = o.vy + Math.cos(this.angle) * y, this.landing && this.far < o.r * (Z.homeClose + .04) && (this.state = "home", e.push({
        kind: "home",
        speed: this.swing
      }));
      return
    }
    const i = Math.hypot(this.x, this.y);
    if (this.time > 1.5 && this.setup.homeCatch && i < this.home.r * Z.catch && this.x * this.vx + this.y * this.vy < 0) {
      this.landing = !0, this.hook(this.home, e);
      return
    }
    const n = this.sun.x - this.x,
      r = this.sun.y - this.y,
      h = Math.hypot(n, r),
      a = this.setup.falloff === "flat" ? this.setup.pull / (Math.max(h, this.sun.r) * h) : this.setup.pull / (h * h * h);
    this.vx += n * a * t, this.vy += r * a * t;
    const u = this.setup.edge;
    if (h > u && this.setup.escapes) {
      this.state = "escaped", e.push({
        kind: "escape"
      });
      return
    } else h > u && (this.vx += n / h * 3 * t, this.vy += r / h * 3 * t, h - u < .05 && e.push({
      kind: "edge"
    }));
    let d = Math.hypot(this.vx, this.vy);
    const f = Math.min(Z.most, Math.max(Z.least, d));
    f !== d && (this.vx *= f / d, this.vy *= f / d, d = f), this.x += this.vx * t, this.y += this.vy * t;
    for (const m of this.bodies) {
      const p = this.x - m.x,
        y = this.y - m.y,
        x = Math.hypot(p, y),
        w = m.r * (m.kind === "home" ? Z.homeClose + .04 : 1.06);
      if (x >= w) continue;
      if (m.kind === "home") {
        this.state = "home", e.push({
          kind: "home",
          speed: d
        });
        return
      }
      if (Pe(m)) {
        const E = m.x,
          S = m.y;
        this.rehome(m), this.landing = !0, this.hook(m, e), e.push({
          kind: "arrive",
          body: m,
          dx: E,
          dy: S
        });
        return
      }
      const g = p / x,
        M = y / x;
      this.x = m.x + g * w, this.y = m.y + M * w;
      const z = this.vx - m.vx,
        k = this.vy - m.vy,
        j = z * g + k * M;
      if (j < 0)
        if (m.kind === "sun") {
          const E = -M,
            S = g,
            L = z * E + k * S,
            N = L === 0 ? 1 : Math.sign(L);
          this.vx -= 2 * j * g, this.vy -= 2 * j * M, this.vx -= E * N * j * .9, this.vy -= S * N * j * .9, e.push({
            kind: "hot"
          })
        } else this.vx -= j * g, this.vy -= j * M, e.push({
          kind: "skim",
          body: m
        })
    }
  }
  catchOn(t) {
    const s = Math.random() * Math.PI * 2,
      e = t.r * Z.close * 1.7,
      o = Math.random() < .5 ? 1 : -1;
    this.place(), this.put(t.x + Math.cos(s) * e, t.y + Math.sin(s) * e, t.vx - Math.sin(s) * Z.swing * o, t.vy + Math.cos(s) * Z.swing * o), this.hook(t, [])
  }
  hook(t, s) {
    const e = this.x - t.x,
      o = this.y - t.y,
      i = Math.hypot(e, o),
      n = this.vx - t.vx,
      r = this.vy - t.vy,
      h = e * r - o * n;
    this.way = h >= 0 ? 1 : -1, this.angle = Math.atan2(o, e), this.far = Math.max(i, t.r * Z.close);
    const a = Math.abs(h) / i;
    this.swing = Math.max(Z.swing, a, Math.hypot(n, r) * .7), this.hooked = t, this.hookedAt = this.time;
    const u = !t.done;
    u && (t.done = !0, this.slings++), s.push({
      kind: "hook",
      body: t,
      first: u
    })
  }
  unhook(t) {
    const s = this.hooked;
    this.hooked = null, this.left = s, this.leftAt = this.time;
    const e = this.vx - s.vx,
      o = this.vy - s.vy,
      i = Math.hypot(e, o),
      n = Math.min(Z.most, i * Z.kick);
    this.vx = s.vx + e / i * n, this.vy = s.vy + o / i * n, t.push({
      kind: "throw",
      body: s,
      speed: Math.hypot(this.vx, this.vy)
    })
  }
  rehome(t) {
    this.home !== this.sun && this.home.kind === "home" && (this.home.kind = this.home.natural ?? "world"), this.x -= t.x, this.y -= t.y, this.vx -= t.vx, this.vy -= t.vy, t.kind = "home", t.done = !0, this.home = t, this.setup.homeCatch = !0, this.place()
  }
  get fromHome() {
    return Math.hypot(this.x, this.y) / this.home.r
  }
}
const js = {
    show: 25,
    most: 50,
    launch: 90,
    relax: 35,
    jump: 75,
    swing: 3,
    rest: .9
  },
  ao = ["land", "star", "cluster"],
  Xo = {
    x: 0,
    z: 0
  };

function Ko(l, t) {
  const s = Math.sin(l.yaw),
    e = Math.cos(l.yaw);
  return Oi(l.x + s * t, l.z + e * t, Xo), Xo.x * s + Xo.z * e
}

function ih(l) {
  if (l.y > 150 || l.heap > 0) return !1;
  if (l.grounded) return Ko(l, 1.5) < .02;
  const t = Math.max(6, Math.hypot(l.vx, l.vz) * .5);
  return Ko(l, t) < -.12 && Ko(l, t + 14) < .05
}
class nh {
  constructor(t = Math.random) {
    c(this, "random");
    c(this, "clock", 0);
    c(this, "at", "");
    c(this, "level", null);
    c(this, "stage", 0);
    c(this, "jumped", !1);
    c(this, "planAt", 0);
    c(this, "trip", null);
    c(this, "been", new Set);
    c(this, "sheep", null);
    c(this, "thermal", null);
    c(this, "rode", !1);
    c(this, "riding", !1);
    c(this, "lookIn", 0);
    c(this, "dodge", 0);
    c(this, "dodgeWay", 1);
    c(this, "wander", 0);
    c(this, "committed", null);
    c(this, "target", null);
    c(this, "heldFor", 0);
    c(this, "rest", 0);
    c(this, "throws", 0);
    c(this, "slings", 1);
    c(this, "lastCos", -2);
    this.random = t, this.wander = t() * 100
  }
  get plan() {
    var t;
    return ((t = this.trip) == null ? void 0 : t.plan) ?? ao[this.planAt % ao.length]
  }
  ask(t, s) {
    return this.clock += t, this.see(s), s.busy ? {
      hold: !1,
      steer: this.drift(s.flight)
    } : (this.stage += t, s.level === "valley" || !s.system ? this.valley(t, s.flight) : this.space(t, s.system, s.level, s.place))
  }
  see({
    level: t,
    place: s,
    system: e
  }) {
    const o = `${t}:${s}`;
    if (o === this.at) return;
    const i = this.level;
    if (t !== "valley" && (i === "valley" || !this.trip) && (this.trip = {
        plan: ao[this.planAt % ao.length],
        galaxy: !1,
        cluster: !1
      }), t === "valley" && i && i !== "valley" && this.trip) {
      const n = this.trip;
      (n.plan === "land" || (n.plan === "star" ? n.galaxy : n.cluster)) && this.planAt++, this.trip = null
    }
    this.trip && t === "galaxy" && (this.trip.galaxy = !0, this.been.add(`galaxy:${s}`)), this.trip && t === "cluster" && (this.trip.cluster = !0), t === "system" && e && e.home !== e.sun && this.been.add(`${s}/${e.home.id}`), this.at = o, this.level = t, this.stage = 0, this.jumped = !1, this.sheep = null, this.thermal = null, this.rode = !1, this.riding = !1, this.committed = null, this.target = null, this.heldFor = 0, this.rest = 0, this.throws = 0, this.slings = 1 + Math.floor(this.random() * 2)
  }
  drift(t) {
    const s = this.clock + this.wander,
      e = .45 * Math.sin(s * .23) + .25 * Math.sin(s * .071 + 1.3);
    return Math.max(-1, Math.min(1, e + (t.yaw / mt.yaw - e) * .2))
  }
  valley(t, s) {
    let e = this.drift(s);
    if (this.stage > js.launch && !this.jumped && !s.away && s.boost <= 0 && s.heap <= 0) return this.jumped = !0, {
      hold: !1,
      steer: e,
      jump: "launch"
    };
    let o = ih(s);
    if (s.away || s.boost > 0 || s.heap > 0) return {
      hold: !1,
      steer: e
    };
    this.lookIn -= t, this.lookIn <= 0 && (this.lookIn = .2, this.look(s));
    const i = Math.sin(s.yaw),
      n = Math.cos(s.yaw),
      r = Math.hypot(s.vx, s.vz);
    if (Pa(s.x, s.y, s.z) > 0 && (this.thermal || this.riding)) {
      this.riding = !0;
      const u = this.thermal;
      return u && (e = this.towards(s, u.x, u.z)), {
        hold: !1,
        steer: e
      }
    }
    this.riding && (this.riding = !1, this.rode = !0, this.thermal = null);
    const a = this.sheep;
    if (a) {
      const u = a.x - s.x,
        d = a.z - s.z,
        f = u * i + d * n,
        m = u * n - d * i;
      if (f < -2) this.sheep = null;
      else {
        e = this.towards(s, a.x, a.z);
        const p = s.y - (a.y + 1.1 * a.size);
        if (p > 0 && !s.grounded) {
          const y = r * Math.sqrt(2 * p / mt.heavy);
          f < y + 12 && (o = f < y + 1.5 && Math.abs(m) < 2.6)
        }
      }
    } else if (this.thermal) {
      const u = this.thermal,
        d = (u.x - s.x) * i + (u.z - s.z) * n;
      d < -u.r ? this.thermal = null : (e = this.towards(s, u.x, u.z), d < u.r * 3 && (o = !1))
    }
    if (this.dodge -= t, this.dodge <= 0 && s.speed > mt.tree * .9 && !s.grounded) {
      for (const u of [6, 11, 16])
        if (La(s.x + i * u, s.y + .2, s.z + n * u)) {
          this.dodge = .8, this.dodgeWay = s.yaw > 0 ? -1 : 1;
          break
        }
    }
    return this.dodge > 0 && (e = this.dodgeWay), {
      hold: o,
      steer: e
    }
  }
  towards(t, s, e) {
    const o = Math.atan2(s - t.x, Math.max(1, e - t.z));
    return Math.max(-1, Math.min(1, o / mt.yaw))
  }
  look(t) {
    const s = Math.sin(t.yaw),
      e = Math.cos(t.yaw),
      o = (d, f, m, p) => {
        const y = (d - t.x) * s + (f - t.z) * e;
        if (y < m || y > p) return null;
        const x = Math.atan2(d - t.x, f - t.z);
        return Math.abs(x) > mt.yaw * .9 ? null : y + Math.abs(x - t.yaw) * 40
      };
    if (!this.rode && !this.thermal && !this.sheep && this.stage > 5) {
      let d = 1 / 0;
      const f = Math.floor((t.x - 170) / gs),
        m = Math.floor((t.x + 170) / gs),
        p = Math.floor((t.z + 20) / gs),
        y = Math.floor((t.z + 240) / gs);
      for (let x = p; x <= y; x++)
        for (let w = f; w <= m; w++) {
          const g = Bi(w, x);
          if (!g) continue;
          const M = o(g.x, g.z, 30, 240);
          M !== null && M < d && (d = M, this.thermal = g)
        }
    }
    if (this.thermal || this.sheep || t.y - t.ground > 26) return;
    const i = this.stage > js.show;
    let n = 1 / 0;
    const r = Math.floor((t.x - 45) / ds),
      h = Math.floor((t.x + 45) / ds),
      a = Math.floor((t.z + 10) / ds),
      u = Math.floor((t.z + 70) / ds);
    for (let d = a; d <= u; d++)
      for (let f = r; f <= h; f++) {
        const m = qi(f, d);
        if (!m || m.black && !i) continue;
        const p = o(m.x, m.z, 16, 70);
        if (p === null) continue;
        const y = p - (m.black && this.stage > js.most ? 200 : 0);
        y < n && (n = y, this.sheep = m)
      }
  }
  goal(t) {
    const s = this.trip;
    return t === "system" ? !s || s.plan === "land" || s.galaxy ? "land" : "escape" : t === "galaxy" && (s == null ? void 0 : s.plan) === "cluster" && !s.cluster ? "escape" : "enter"
  }
  key(t, s, e) {
    return t === "cluster" ? `galaxy:${e.id}` : t === "galaxy" ? `star:${s}/${e.id}` : `${s}/${e.id}`
  }
  wanted(t, s, e, o, i) {
    if (i === "escape" || o.kind === "sun" || o === t.shy) return !1;
    const n = this.stage > js.relax;
    if (s === "system") {
      if (!Pe(o) && !(n && o.kind === "home")) return !1
    } else if (o.kind !== "star" && !(n && o.kind === "home")) return !1;
    return n || !this.been.has(this.key(s, e, o))
  }
  space(t, s, e, o) {
    const n = this.goal(e),
      r = p => this.wanted(s, e, o, p, n);
    if (this.stage > js.jump && !this.jumped) {
      this.jumped = !0, this.stage = js.relax;
      const p = this.pick(s, r);
      return {
        hold: !1,
        steer: 0,
        jump: n === "escape" ? "out" : "in",
        target: p == null ? void 0 : p.id
      }
    }
    const h = e === "system" && n === "land" && this.throws < this.slings && this.stage < 25,
      a = s.hooked;
    if (a) {
      if (s.landing || this.committed === a) return {
        hold: !0,
        steer: 0
      };
      if (!h && r(a) && this.heldFor < .1) return this.committed = a, this.been.add(this.key(e, o, a)), {
        hold: !0,
        steer: 0
      };
      this.heldFor += t;
      const p = this.course(s, n, r, a.vx + (s.vx - a.vx) * Z.kick, a.vy + (s.vy - a.vy) * Z.kick),
        y = n === "escape" ? .9 : .35,
        x = this.lastCos > y - .25 && p < this.lastCos;
      return this.lastCos = p, this.heldFor > .35 && (p > y || x) && !this.homeward(s, r, a) || s.entering > .72 || this.heldFor > js.swing ? (this.throws++, this.rest = js.rest, this.heldFor = 0, this.lastCos = -2, {
        hold: !1,
        steer: 0
      }) : {
        hold: !0,
        steer: 0
      }
    }
    if (this.committed = null, this.heldFor = 0, this.lastCos = -2, this.rest -= t, this.rest > 0) return {
      hold: !1,
      steer: 0
    };
    const u = s.nearest();
    if (!u) return {
      hold: !1,
      steer: 0
    };
    if (!h && r(u)) return {
      hold: !0,
      steer: 0
    };
    const d = this.course(s, n, r, s.vx, s.vy),
      f = Math.hypot(s.vx - s.sun.vx, s.vy - s.sun.vy);
    return {
      hold: h || (n === "escape" ? d < .8 || f < 9 && d < .97 : d < 0),
      steer: 0
    }
  }
  course(t, s, e, o, i) {
    if (s === "escape") {
      const p = t.x - t.sun.x,
        y = t.y - t.sun.y,
        x = o - t.sun.vx,
        w = i - t.sun.vy;
      return (p * x + y * w) / ((Math.hypot(p, y) || 1) * (Math.hypot(x, w) || 1))
    }
    const n = this.pick(t, e);
    if (!n) return 1;
    const r = o - n.vx,
      h = i - n.vy,
      a = Math.hypot(r, h) || 1,
      u = n.x - t.x,
      d = n.y - t.y;
    return (u * r + d * h) / a <= 0 ? -1 : 1 - Math.abs(u * h - d * r) / a / Tt.reach(n)
  }
  homeward(t, s, e) {
    const o = t.home;
    if (!t.setup.homeCatch || o === t.sun || o === e || s(o)) return !1;
    const i = e.vx + (t.vx - e.vx) * Z.kick - o.vx,
      n = e.vy + (t.vy - e.vy) * Z.kick - o.vy,
      r = Math.hypot(i, n) || 1,
      h = o.x - t.x,
      a = o.y - t.y,
      u = (h * i + a * n) / r,
      d = Math.abs(h * n - a * i) / r;
    return u > 0 && u < 30 && d < o.r * (Z.catch + 1)
  }
  pick(t, s) {
    const e = t.hooked,
      o = this.target;
    if (o && o !== e && t.bodies.includes(o) && s(o)) return o;
    let i = null,
      n = 1 / 0;
    for (const r of t.bodies) {
      if (r === e || !s(r)) continue;
      const h = Math.hypot(r.x - t.x, r.y - t.y);
      h < n && (n = h, i = r)
    }
    return e || (this.target = i), i
  }
}

function ah() {
  const l = [],
    t = [],
    s = (...o) => {
      for (const [i, n, r, h] of o) l.push(i, n, r), t.push(h)
    };
  s([0, 0, .26, 0], [-.055, 0, 0, 0], [.055, 0, 0, 0]), s([-.055, 0, 0, 0], [.055, 0, 0, 0], [0, 0, -.2, 0]), s([0, 0, -.12, 0], [-.07, 0, -.32, 0], [.07, 0, -.32, 0]);
  for (const o of [-1, 1]) s([o * .04, 0, .11, 0], [o * .04, 0, -.08, 0], [o * .27, 0, .07, .5]), s([o * .04, 0, -.08, 0], [o * .27, 0, .07, .5], [o * .25, 0, -.07, .5]), s([o * .27, 0, .07, .5], [o * .25, 0, -.07, .5], [o * .5, 0, -.09, 1]);
  const e = new es;
  return e.setAttribute("position", new q(new Float32Array(l), 3)), e.setAttribute("flap", new q(new Float32Array(t), 1)), e
}
const ro = new b,
  Qo = new Q,
  mn = new Rs(0, 0, 0, "YXZ"),
  fn = new b,
  rh = new ht;
class Ga {
  constructor(t, s) {
    c(this, "mesh");
    c(this, "beat");
    this.most = t;
    const e = ah();
    this.beat = new Float32Array(t * 2);
    const o = new Ot(this.beat, 2);
    o.setUsage(ss), e.setAttribute("beat", o);
    const i = new B({
        side: bt
      }),
      n = G("beat", "vec2"),
      r = G("flap", "float"),
      h = zt(n.x.sub(r.mul(.7))).mul(r).mul(n.y).mul(.3).add(r.mul(.05));
    i.positionNode = ji.add(G("rise", "vec3").mul(h)), i.colorNode = s(A(.045, .045, .055), A(0, 1, 0), xt, 0, !1);
    const a = new Ot(new Float32Array(t * 3), 3);
    a.setUsage(ss), e.setAttribute("rise", a), this.mesh = new pt(e, i, t), this.mesh.count = 0, this.mesh.frustumCulled = !1
  }
  put(t, s, e, o, i, n, r, h) {
    t >= this.most || (mn.set(-o, e, i), Qo.setFromEuler(mn), fn.setScalar(n), this.mesh.setMatrixAt(t, rh.compose(s, Qo, fn)), this.beat[t * 2] = r, this.beat[t * 2 + 1] = h, ro.set(0, n, 0).applyQuaternion(Qo), this.mesh.geometry.getAttribute("rise").array.set([ro.x, ro.y, ro.z], t * 3))
  }
  show(t) {
    this.mesh.count = Math.min(t, this.most), this.mesh.visible = t > 0, this.mesh.instanceMatrix.needsUpdate = !0, this.mesh.geometry.getAttribute("beat").needsUpdate = !0, this.mesh.geometry.getAttribute("rise").needsUpdate = !0
  }
  dispose() {
    this.mesh.geometry.dispose(), this.mesh.material.dispose()
  }
}
const hh = 10;
class lh {
  constructor(t, s) {
    c(this, "birds");
    c(this, "n");
    c(this, "own");
    c(this, "at");
    c(this, "v");
    c(this, "phase");
    c(this, "centre", new b);
    c(this, "clock", 0);
    c(this, "state", "away");
    c(this, "since", 0);
    c(this, "p", new b);
    this.n = t, this.birds = new Ga(t, s), this.own = new Float32Array(t * 3), this.at = new Float32Array(t * 3), this.v = new Float32Array(t * 3), this.phase = new Float32Array(t);
    let e = 31;
    const o = () => (e = e * 1664525 + 1013904223 >>> 0, e / 4294967296);
    for (let i = 0; i < t; i++) {
      let n, r, h;
      do n = o() * 2 - 1, r = o() * 2 - 1, h = o() * 2 - 1; while (n * n + r * r + h * h > 1);
      const a = .55 + .45 * o();
      this.own.set([n * a, r * a, h * a], i * 3), this.phase[i] = o() * 6.28
    }
  }
  update(t, s, e) {
    this.clock += t, this.since += t;
    const o = this.clock,
      i = this.centre,
      n = Math.sin(e.yaw),
      r = Math.cos(e.yaw);
    if (s && this.state !== "here") {
      if (this.state === "away") {
        i.set(e.x + n * 300 - r * 150, 0, e.z + r * 300 + n * 150), i.y = K(i.x, i.z) + 30;
        for (let M = 0; M < this.n; M++) this.at.set([i.x + this.own[M * 3] * 40, i.y + this.own[M * 3 + 1] * 12, i.z + this.own[M * 3 + 2] * 40], M * 3), this.v.set([r * 20, 0, -n * 20], M * 3)
      }
      this.state = "here", this.since = 0
    } else !s && this.state === "here" ? (this.state = "going", this.since = 0) : this.state === "going" && this.since > hh && (this.state = "away");
    if (this.state === "away") {
      this.birds.show(0);
      return
    }
    const h = this.state === "going",
      a = e.x + n * 185 + r * (Math.sin(o * .13) * 38 + (h ? 260 : 0)),
      u = e.z + r * 185 - n * (Math.sin(o * .13) * 38 + (h ? 260 : 0)),
      d = K(i.x, i.z) + 27 + Math.sin(o * .21) * 9 + (h ? 90 : 0),
      f = 1 - Math.exp(-t * (h ? .35 : .55));
    i.x += (a - i.x) * f, i.z += (u - i.z) * f, i.y += (d - i.y) * (1 - Math.exp(-t * .8));
    const m = 34 + 13 * Math.sin(o * .23),
      p = 8 + 4 * Math.sin(o * .31 + 1),
      y = 17 + 8 * Math.sin(o * .19 + 2),
      x = o * .33,
      w = 1.3 * Math.sin(o * .27),
      g = this.p;
    for (let M = 0; M < this.n; M++) {
      const z = M * 3,
        k = this.own[z],
        j = this.own[z + 1],
        E = this.own[z + 2],
        S = x + k * w,
        L = k * m,
        N = E * y * Math.cos(k * w) - j * p * Math.sin(k * w),
        F = j * p * Math.cos(k * w) + E * y * Math.sin(k * w) * .5 + Math.sin(k * 3.4 + o * 1.1) * 6;
      g.set(i.x + L * Math.cos(S) - N * Math.sin(S), i.y + F, i.z + L * Math.sin(S) + N * Math.cos(S));
      let $ = (g.x - this.at[z]) * 1.5,
        P = (g.y - this.at[z + 1]) * 1.5,
        V = (g.z - this.at[z + 2]) * 1.5;
      const _ = Math.sqrt($ * $ + P * P + V * V),
        D = 42;
      _ > D && ($ *= D / _, P *= D / _, V *= D / _);
      const ut = this.at[z] - e.x,
        nt = this.at[z + 1] - e.y,
        Lt = this.at[z + 2] - e.z,
        Mt = ut * ut + nt * nt + Lt * Lt;
      if (Mt < 150) {
        const Bt = (1 - Mt / 150) * 60 / Math.sqrt(Mt + .5);
        $ += ut * Bt, P += nt * Bt, V += Lt * Bt
      }
      const st = 1 - Math.exp(-t * 2.4);
      this.v[z] += ($ - this.v[z]) * st, this.v[z + 1] += (P - this.v[z + 1]) * st, this.v[z + 2] += (V - this.v[z + 2]) * st, this.at[z] += this.v[z] * t, this.at[z + 1] += this.v[z + 1] * t, this.at[z + 2] += this.v[z + 2] * t;
      const Ft = Math.sqrt(this.v[z] ** 2 + this.v[z + 2] ** 2);
      this.phase[M] += t * (17 + M % 7), this.birds.put(M, g.set(this.at[z], this.at[z + 1], this.at[z + 2]), Math.atan2(this.v[z], this.v[z + 2]), Math.atan2(this.v[z + 1], Math.max(Ft, 1)) * .7, 0, 1.5, this.phase[M], 1)
    }
    this.birds.show(this.n)
  }
  dispose() {
    this.birds.dispose()
  }
}
class Di {
  constructor(t) {
    c(this, "group", new Et);
    c(this, "fade", T(1));
    c(this, "origin", T(new b));
    c(this, "ex", T(new b(1, 0, 0)));
    c(this, "ey", T(new b(0, 1, 0)));
    c(this, "ez", T(new b(0, 0, 1)));
    c(this, "focus", T(new ye));
    c(this, "slope", T(new ye));
    c(this, "right", T(new b(1, 0, 0)));
    c(this, "up", T(new b(0, 1, 0)));
    c(this, "clock", T(0));
    c(this, "owned", []);
    c(this, "a", new b);
    c(this, "b", new b);
    t.forEach((s, e) => this.group.add(this.make(s, e)))
  }
  make(t, s) {
    const e = t.count;
    let o = (t.seed ?? 1) * 7919 + s * 104729 >>> 0;
    const i = () => {
        o = o + 1831565813 >>> 0;
        let N = o;
        return N = Math.imul(N ^ N >>> 15, N | 1), N ^= N + Math.imul(N ^ N >>> 7, N | 61), ((N ^ N >>> 14) >>> 0) / 4294967296
      },
      n = new Float32Array(e * 4),
      r = new Float32Array(e * 3),
      h = new Float32Array(e * 2),
      a = new R;
    for (let N = 0; N < e; N++) {
      const F = i() ** 4;
      n.set([i(), i(), i(), t.size[0] + (t.size[1] - t.size[0]) * F], N * 4), t.colour(i, a), r.set([a.r, a.g, a.b], N * 3), h.set(t.kind === "star" ? [i() * 40, .6 + i() * 2.4] : [i() * Math.PI, .3 + i() * .7], N * 2)
    }
    const u = new Vt(2, 2);
    u.setAttribute("seed", new Ot(n, 4)), u.setAttribute("tone", new Ot(r, 3)), u.setAttribute("aux", new Ot(h, 2));
    const d = new B({
        transparent: !0,
        depthWrite: !1,
        depthTest: !1,
        blending: hs
      }),
      f = G("seed", "vec4"),
      m = G("aux", "vec2"),
      p = t.period,
      y = I(t.depth[0], t.depth[1], f.z),
      x = this.focus.add(this.slope.mul(y)),
      w = Hs(f.xy.sub(x.div(p)).add(.5)).sub(.5).mul(p),
      g = x.add(w),
      M = this.origin.add(this.ex.mul(g.x)).add(this.ey.mul(g.y)).add(this.ez.mul(y)),
      z = M.sub(Dt).length(),
      k = ct.xy;
    d.positionNode = M.add(this.right.mul(k.x).add(this.up.mul(k.y)).mul(f.w.mul(z)));
    const j = Fe(O(1).sub(C(p * .4, p * .5, St(wt(w.x), wt(w.y))))),
      E = rs().sub(.5).mul(2);
    let S;
    if (t.kind === "star") {
      const N = E.length(),
        F = zt(this.clock.mul(m.y).add(m.x)).mul(.22).add(1);
      S = O(1).sub(C(0, .4, N)).add(O(1).sub(C(0, 1, N)).pow(2.5).mul(.45)).mul(F)
    } else {
      const N = us(m.x),
        F = zt(m.x),
        P = Rt(E.x.mul(N).sub(E.y.mul(F)), E.x.mul(F).add(E.y.mul(N)).div(m.y)).length();
      S = it(P.mul(P).mul(-9)).mul(.9).add(it(P.mul(-3.2)).mul(.3)).mul(O(1).sub(C(.75, 1, P)))
    }
    d.colorNode = G("tone", "vec3").mul(S).mul(j).mul(this.fade);
    const L = new pt(u, d, e);
    return L.frustumCulled = !1, L.renderOrder = t.front ? 7 : -4, this.owned.push(u, d), L
  }
  update(t, s, e, o) {
    if (this.clock.value += t, this.group.visible = this.fade.value > .003, !this.group.visible) return;
    const i = o(0, 0, this.origin.value),
      n = o(1, 0, this.ex.value).sub(i),
      r = o(0, 1, this.ey.value).sub(i),
      h = n.length(),
      a = this.ez.value.crossVectors(n, r).setLength(h);
    this.a.copy(s.position).sub(e).dot(a) < 0 && a.negate();
    const u = this.a.copy(e).sub(i),
      d = 1 / (h * h);
    this.focus.value.set(u.dot(n) * d, u.dot(r) * d);
    const f = this.b.copy(e).sub(s.position),
      m = f.dot(a) * d;
    Math.abs(m) > 1e-9 && this.slope.value.set(f.dot(n) * d / m, f.dot(r) * d / m);
    const p = s.matrixWorld.elements;
    this.right.value.set(p[0], p[1], p[2]), this.up.value.set(p[4], p[5], p[6])
  }
  dispose() {
    for (const t of this.owned) t.dispose()
  }
}
const W = {
  stars: 150,
  size: 82,
  edge: 96,
  pull: 36,
  home: 54,
  away: 46,
  speed: 11,
  reach: 6.5,
  reachPer: 3,
  enter: 2.6,
  core: 4.5
};

function Hi(l) {
  let t = l >>> 0;
  return () => {
    t = t + 1831565813 >>> 0;
    let s = t;
    return s = Math.imul(s ^ s >>> 15, s | 1), s ^= s + Math.imul(s ^ s >>> 7, s | 61), ((s ^ s >>> 14) >>> 0) / 4294967296
  }
}
const Xs = {
    type: "spiral",
    seed: 0,
    arms: 2,
    twist: 2.1,
    turn: 0,
    spiral: 1,
    bar: 0,
    squash: 1,
    clumps: 0,
    ring: 0,
    gas: 1,
    warm: 0
  },
  xe = {
    at: .6,
    wide: .13
  };

function pn(l, t, s = Xs) {
  const e = 7 + t * (W.size - 7),
    o = l * Math.PI * 2 / s.arms + Math.log(e / 7) * s.twist;
  return {
    d: e,
    a: o
  }
}
const Co = new Map;

function Va(l, t = Xs, s = !0) {
  const e = Hi(l * 131 + 7),
    o = (d, f, m, p, y) => ({
      id: d,
      kind: f,
      r: m,
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      distance: p,
      period: 1 / 0,
      phase: y / (Math.PI * 2),
      reach: f === "sun" ? void 0 : W.reach + m * W.reachPer,
      done: !1
    }),
    i = [o("core", "sun", 3.2, 0, 0)],
    n = [];
  if (s) {
    const d = pn(0, (W.home - 7) / (W.size - 7));
    i.push(o("home", "home", .9, d.d, d.a)), Co.set("home", .55), n.push(d)
  }
  const r = Array.from({
      length: 5
    }, () => ({
      x: (e() - .5) * W.size * 1.1,
      y: (e() - .5) * W.size * 1.1
    })),
    h = (d, f) => n.every(m => {
      const p = Math.cos(f) * d - Math.cos(m.a) * m.d,
        y = Math.sin(f) * d - Math.sin(m.a) * m.d;
      return Math.hypot(p, y) > 6.2
    });
  let a = 0;
  const u = W.stars + i.length;
  for (let d = 0; i.length < u && a < 6e3; a++) {
    let f, m;
    const p = e();
    if (t.ring > .5) p < .86 ? (f = W.size * xe.at + (e() + e() - 1) * W.size * xe.wide * 1.5, m = e() * Math.PI * 2) : (f = 8 + e() * 9, m = e() * Math.PI * 2);
    else if (p < 1 - t.spiral) {
      const g = W.size * .85 * Math.sqrt(e()),
        M = e() * Math.PI * 2,
        z = Math.cos(M) * g,
        k = Math.sin(M) * g * t.squash;
      f = Math.hypot(z, k), m = Math.atan2(k, z)
    } else if (e() < t.clumps) {
      const g = r[Math.floor(e() * r.length)],
        M = g.x + (e() - .5) * 26,
        z = g.y + (e() - .5) * 26;
      f = Math.hypot(M, z), m = Math.atan2(z, M)
    } else if (p < 1 - t.spiral * .2) {
      const g = pn(Math.floor(e() * t.arms), e(), t);
      f = g.d + (e() - .5) * 7, m = g.a + (e() - .5) * (t.type === "flocculent" ? .7 : .35)
    } else f = 9 + e() * (W.size - 9), m = e() * Math.PI * 2;
    if (f < 8 || !h(f, m)) continue;
    n.push({
      d: f,
      a: m
    });
    const y = e() ** 2,
      x = `star${d++}`;
    i.push(o(x, "star", .45 + y * .9, f, m));
    const w = e();
    Co.set(x, t.ring > .5 ? f < 24 ? .1 + w * .4 : .5 + w * .5 : t.warm < -.2 ? w * .55 : t.warm > .3 ? .4 + w * .6 : w)
  }
  return i
}

function yn(l, t, s) {
  const e = new Tt(0, {
      bodies: Va(l),
      pull: W.pull,
      edge: W.edge,
      escapes: !0,
      homeCatch: !1,
      enterAfter: W.enter,
      coreAfter: W.core,
      homeLast: !1,
      falloff: "flat"
    }),
    o = t * -e.sun.y + s * e.sun.x >= 0 ? 1 : -1,
    i = Math.hypot(e.sun.x, e.sun.y),
    n = -e.sun.x / i,
    r = -e.sun.y / i,
    h = o * 2 * Math.asin(Math.min(1, W.away / (2 * i))),
    a = Math.cos(h),
    u = Math.sin(h),
    d = e.sun.x + i * (n * a - r * u),
    f = e.sun.y + i * (n * u + r * a);
  e.x = d, e.y = f;
  const m = d - e.sun.x,
    p = f - e.sun.y,
    y = Math.hypot(m, p);
  return e.vx = -p / y * o * W.speed, e.vy = m / y * o * W.speed, e
}

function ch(l, t, s) {
  const e = new Tt(0, {
    bodies: Va(l.seed, l, !1),
    pull: W.pull,
    edge: W.edge,
    escapes: !0,
    homeCatch: !1,
    enterAfter: W.enter,
    coreAfter: W.core,
    homeLast: !1,
    falloff: "flat"
  });
  return Ba(e, t, s), e
}

function Ba(l, t, s) {
  const e = W.edge - 10,
    o = l.sun.x + t * e,
    i = l.sun.y + s * e;
  l.put(o, i, -t * 9 - s * 4, -s * 9 + t * 4)
}
const _s = {
  ember: {
    r: .85
  },
  saffra: {
    r: 1.05
  },
  thalassa: {
    r: 1.2
  },
  rime: {
    r: .95
  },
  aurel: {
    r: 3.4,
    giant: !0
  },
  pale: {
    r: .6,
    moon: !0
  },
  amaranth: {
    r: 1.25
  },
  brimstone: {
    r: .9
  },
  noctis: {
    r: 1
  },
  aurum: {
    r: 1.3
  },
  coralline: {
    r: 1.1
  },
  onyx: {
    r: .8
  },
  verdigris: {
    r: 1
  },
  tempest: {
    r: 2.9,
    giant: !0
  },
  ash: {
    r: .5,
    moon: !0
  },
  frost: {
    r: .55,
    moon: !0
  }
};

function qa(l) {
  let t = 7;
  for (const u of l) t = Math.imul(t ^ u.charCodeAt(0), 2654435761) >>> 0;
  const s = Hi(t),
    e = Object.keys(_s);
  for (let u = e.length - 1; u > 0; u--) {
    const d = Math.floor(s() * (u + 1));
    [e[u], e[d]] = [e[d], e[u]]
  }
  const o = e.slice(0, 3 + Math.floor(s() * 4)),
    i = o.filter(u => !_s[u].moon).sort((u, d) => +!!_s[u].giant - +!!_s[d].giant),
    n = o.filter(u => _s[u].moon),
    r = [{
      id: "sun",
      kind: "sun",
      r: 3 + s() * 2.5,
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      distance: 0,
      period: 1,
      phase: 0,
      done: !1
    }],
    h = u => _s[u].r * (.85 + s() * .35);
  let a = 11;
  for (const u of [...i]) {
    const d = !!_s[u].giant,
      f = h(u),
      m = n.length && f > .9 && s() < .6 ? n.shift() : null;
    a += 6 + s() * 9 + (d ? 6 : 0) + (m ? 3 : 0), r.push({
      id: u,
      kind: d ? "giant" : "world",
      natural: d ? "giant" : "world",
      r: f,
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      distance: a,
      period: 25 + a * (1.6 + s()),
      phase: s(),
      done: !1
    }), m && (r.push({
      id: m,
      kind: "moon",
      natural: "moon",
      r: h(m),
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      distance: f * (d ? 2.9 : 2.3) + 1.5 + s() * 1.2,
      period: 14 + s() * 12,
      phase: s(),
      of: u,
      done: !1
    }), d && (a += 3))
  }
  for (const u of n) a += 6 + s() * 8, r.push({
    id: u,
    kind: "world",
    natural: "world",
    r: h(u),
    x: 0,
    y: 0,
    vx: 0,
    vy: 0,
    distance: a,
    period: 25 + a * (1.6 + s()),
    phase: s(),
    done: !1
  });
  return r
}

function uh(l, t = "") {
  const s = qa(l),
    e = Math.max(...s.filter(n => !n.of).map(n => n.distance)),
    o = new Tt(0, {
      bodies: s,
      edge: e + 22,
      homeCatch: !1
    }),
    i = s.find(n => n.id === t);
  return i && o.rehome(i), o
}

function wn(l) {
  let t = 2166136261;
  for (const r of l) t = Math.imul(t ^ r.charCodeAt(0), 16777619) >>> 0;
  const s = Hi(t),
    e = ["Al", "Be", "Ca", "Dra", "El", "Fo", "Ga", "Hy", "Ix", "Ka", "Lu", "Mi", "No", "Or", "Pe", "Qua", "Ri", "Sa", "Tor", "Ul", "Ve", "Wy", "Zo"],
    o = ["ra", "ne", "lo", "mi", "ta", "ri", "sa", "ga", "ru", "ze", "vi", "do"],
    i = ["x", "n", "a", "is", "on", "us", "el", "ar", "ia", "or"],
    n = r => r[Math.floor(s() * r.length)];
  return n(e) + (s() < .7 ? n(o) : "") + n(i)
}

function ns(l, t) {
  const s = [new R(1, .45, .3), new R(1, .7, .42), new R(1, .92, .75), new R(.95, .97, 1), new R(.65, .78, 1)],
    e = Math.min(.999, Math.max(0, l)) * (s.length - 1),
    o = Math.floor(e);
  return t.copy(s[o]).lerp(s[o + 1], e - o)
}
const Yi = {
  points: 1,
  sheet: 1,
  marks: 1
};
class pe {
  constructor(t, s = 1, e = 0) {
    c(this, "mesh");
    c(this, "grow");
    c(this, "geometry", new Vt(2, 2));
    c(this, "material");
    c(this, "opacity", T(1));
    this.material = new B({
      transparent: !0,
      depthWrite: !1,
      blending: hs
    });
    const o = this.grow = e > 0 ? 2.6 : 1,
      i = rs().sub(.5).mul(2 * o),
      n = i.length(),
      r = O(1).sub(C(0, .22 * s, n)),
      h = O(1).sub(C(0, 1, n)).pow(2.5).mul(.55);
    let a = r.add(h);
    if (e > 0) {
      const u = wt(i.x),
        d = wt(i.y),
        f = it(d.mul(-24)).mul(it(u.mul(-1.7))).add(it(u.mul(-24)).mul(it(d.mul(-1.7)))).mul(O(1).sub(C(o * .6, o, St(u, d)))).mul(e),
        m = lr(Ca),
        p = zt(Uo.mul(m.mul(2.6).add(1.2)).add(m.mul(60))).mul(.16).add(1);
      a = a.add(f).mul(p), this.material.colorNode = A(1, 1, 1).mul(r.mul(1.4).add(1))
    }
    this.material.opacityNode = a.mul(this.opacity), this.mesh = new pt(this.geometry, this.material, t), this.mesh.frustumCulled = !1, this.mesh.count = 0
  }
  dispose() {
    this.geometry.dispose(), this.material.dispose()
  }
}
const ys = {
    faceSize: 112,
    meshSize: 144,
    hydrologySize: 40
  },
  ks = l => ({
    type: "world",
    look: {
      ...l,
      radius: 1
    }
  }),
  Fo = {
    amaranth: ks({
      surface: {
        kind: "temperate",
        seed: 1,
        ...ys,
        landFraction: .66,
        relief: .055
      },
      sea: "water",
      seaColour: "#0c3a66",
      air: {
        colour: [.5, .3, .9],
        height: .065,
        strength: .9
      },
      clouds: {
        cover: .45,
        seed: 3,
        drift: .012,
        tint: "#ffe8f4"
      },
      spin: .05,
      tilt: .3,
      forming: "#e0a0ff",
      recolour: {
        turn: 2.75
      }
    }),
    brimstone: ks({
      surface: {
        kind: "desert",
        seed: 1,
        ...ys,
        landFraction: .7,
        relief: .075,
        mountainHeight: 2e3
      },
      sea: "water",
      seaColour: "#8a9a10",
      air: {
        colour: [.75, .7, .2],
        height: .07,
        strength: .7
      },
      clouds: {
        cover: .4,
        seed: 9,
        drift: .02,
        tint: "#e0d890"
      },
      spin: .04,
      tilt: .1,
      forming: "#e8e070",
      recolour: {
        turn: .55,
        tint: "#f0e0a0"
      }
    }),
    noctis: ks({
      surface: {
        kind: "lava",
        seed: 1,
        ...ys,
        landFraction: .6,
        relief: .06,
        mountainHeight: 1700
      },
      sea: "lava",
      air: {
        colour: [.15, .6, .8],
        height: .06,
        strength: .6
      },
      spin: .03,
      tilt: .25,
      forming: "#60e8ff",
      recolour: {
        turn: 2.85
      }
    }),
    aurum: ks({
      surface: {
        kind: "temperate",
        seed: 1,
        ...ys,
        landFraction: .74,
        relief: .05
      },
      sea: "water",
      seaColour: "#0a3a5a",
      air: {
        colour: [.3, .5, 1],
        height: .06,
        strength: .9
      },
      clouds: {
        cover: .35,
        seed: 14,
        drift: .01
      },
      spin: .05,
      tilt: .5,
      forming: "#ffd890",
      recolour: {
        turn: -.95,
        tint: "#ffe6c0"
      }
    }),
    coralline: ks({
      surface: {
        kind: "tropical",
        seed: 1,
        ...ys,
        landFraction: .2,
        relief: .045,
        mountainHeight: 1300
      },
      sea: "water",
      seaColour: "#0a6a8a",
      air: {
        colour: [.25, .6, 1],
        height: .07,
        strength: 1.1
      },
      clouds: {
        cover: .4,
        seed: 21,
        drift: .016
      },
      spin: .07,
      tilt: .15,
      forming: "#ffc0c8",
      recolour: {
        tint: "#ffd2d6"
      }
    }),
    onyx: ks({
      surface: {
        kind: "barren",
        seed: 1,
        ...ys,
        landFraction: .7,
        relief: .065,
        erosionPasses: 4
      },
      sea: "ice",
      air: {
        colour: [.5, .35, .9],
        height: .04,
        strength: .5
      },
      spin: .05,
      tilt: .6,
      forming: "#b0a0ff",
      recolour: {
        tint: "#4a4468"
      }
    }),
    verdigris: ks({
      surface: {
        kind: "desert",
        seed: 1,
        ...ys,
        landFraction: .88,
        relief: .08,
        mountainHeight: 2100
      },
      air: {
        colour: [.9, .6, .35],
        height: .065,
        strength: .6
      },
      spin: .06,
      tilt: .35,
      forming: "#80e0c0",
      recolour: {
        turn: 2.3
      }
    }),
    ash: ks({
      surface: {
        kind: "barren",
        seed: 1,
        ...ys,
        landFraction: .75,
        relief: .06,
        erosionPasses: 4
      },
      spin: .3,
      forming: "#a09088",
      recolour: {
        tint: "#7a675c"
      }
    }),
    frost: ks({
      surface: {
        kind: "ice",
        seed: 1,
        ...ys,
        landFraction: .6,
        relief: .05
      },
      sea: "ice",
      spin: .25,
      forming: "#e0f0ff"
    }),
    tempest: {
      type: "giant",
      giant: {
        radius: 1,
        look: {
          bands: ["#2a5aa8", "#8ac0e8", "#1a3a7a", "#d8ecff", "#4a80c8"],
          storm: "#f4faff",
          seed: 8.2
        },
        rings: {
          inner: 1.5,
          outer: 2,
          tint: "#b8d4f0",
          tilt: .2
        },
        air: {
          colour: [.3, .55, 1],
          height: .035,
          strength: .6
        },
        spin: .18,
        tilt: .55
      }
    }
  };
for (const l of Gi) Fo[l.id] = l.type === "giant" ? {
  type: "giant",
  giant: l.giant
} : {
  type: "world",
  look: l.look
}, l.type === "world" && l.moon && (Fo[l.moon.name.toLowerCase()] = {
  type: "world",
  look: l.moon.look
});

function dh(l) {
  let t = 2166136261;
  for (const s of l) t = Math.imul(t ^ s.charCodeAt(0), 16777619) >>> 0;
  return t
}
const Jo = (l, t) => `#${new R(l).offsetHSL(t/(Math.PI*2),0,0).getHexString()}`;

function mh(l, t, s) {
  var r, h;
  const e = Fo[l] ?? Fo.saffra,
    o = dh(t + l),
    i = Br(l, t);
  if (e.type === "giant") {
    const a = e.giant;
    return {
      type: "giant",
      giant: {
        ...a,
        radius: s,
        look: {
          ...a.look,
          bands: a.look.bands.map(u => Jo(u, i)),
          storm: a.look.storm && Jo(a.look.storm, i),
          seed: o % 4e3 / 100
        },
        rings: a.rings && o % 5 !== 0 ? {
          inner: 1.3 + (o >>> 3) % 30 / 100,
          outer: 1.9 + (o >>> 8) % 50 / 100,
          tint: Jo(a.rings.tint ?? "#d8c7a4", i),
          tilt: ((o >>> 5) % 100 / 100 - .5) * .5
        } : void 0,
        tilt: (o >>> 11) % 100 / 100 * .7
      }
    }
  }
  const n = e.look;
  return {
    type: "world",
    look: {
      ...n,
      radius: s,
      surface: {
        ...n.surface,
        ...ys,
        seed: 1 + o % 9e4,
        trees: 0
      },
      clouds: n.clouds && {
        ...n.clouds,
        seed: o % 97
      },
      tilt: (o >>> 7) % 100 / 100 * .7,
      recolour: {
        turn: (((r = n.recolour) == null ? void 0 : r.turn) ?? 0) + i,
        tint: (h = n.recolour) == null ? void 0 : h.tint
      }
    }
  }
}
const fh = be(),
  gn = fh ? 260 : 720,
  ti = 16;
class ph {
  constructor() {
    c(this, "group", new Et);
    c(this, "rocks", new pe(gn, 1.4));
    c(this, "heads", new pe(2, 1, .7));
    c(this, "tails", new pe(2 * ti, 2.2));
    c(this, "belt", []);
    c(this, "comets", []);
    c(this, "of", null);
    c(this, "turn", 0);
    c(this, "m", new ht);
    c(this, "v", new b);
    c(this, "s", new b);
    c(this, "c", new R);
    this.heads.mesh.renderOrder = 4, this.tails.mesh.renderOrder = 4, this.group.add(this.rocks.mesh, this.tails.mesh, this.heads.mesh)
  }
  lay(t) {
    this.of = t, this.belt.length = 0, this.comets.length = 0;
    const s = t.bodies.filter(h => h.kind !== "sun" && !h.of).map(h => h.distance).sort((h, a) => h - a);
    let e = (Math.round(s.reduce((h, a) => h + a * 7.13, 3)) | 1) >>> 0;
    const o = () => (e = e * 1664525 + 1013904223 >>> 0, e / 4294967296);
    let i = 0,
      n = 0;
    for (let h = 1; h < s.length; h++) s[h] - s[h - 1] > n && (n = s[h] - s[h - 1], i = (s[h] + s[h - 1]) / 2);
    if (n > 8) {
      const h = Math.min(3.2, n * .2);
      for (let a = 0; a < gn; a++) {
        const u = .16 + o() ** 3 * .5;
        this.belt.push({
          a: o() * Math.PI * 2,
          d: i + (o() + o() - 1) * h,
          z: (o() - .5) * .7,
          size: .5 + o() ** 2 * 1.3,
          c: new R(.9, .78, .66).multiplyScalar(u)
        })
      }
    }
    const r = s[s.length - 1] ?? 40;
    for (let h = 0; h < 2; h++) this.comets.push({
      a: r * (.55 + o() * .4),
      e: .62 + o() * .22,
      lie: o() * Math.PI * 2,
      at: o() * Math.PI * 2,
      rate: .7 + o() * .6
    })
  }
  update(t, s, e, o, i) {
    if (s !== this.of && this.lay(s), this.group.visible = i > .003, !this.group.visible) return;
    this.turn += t * .006;
    const n = o.position,
      r = s.sun;
    this.rocks.opacity.value = i, this.heads.opacity.value = i, this.tails.opacity.value = i;
    let h = 0;
    for (const d of this.belt) {
      const f = d.a + this.turn * (40 / d.d);
      e(r.x + Math.cos(f) * d.d, r.y + Math.sin(f) * d.d, this.v);
      const m = this.v.distanceTo(n);
      this.m.compose(this.v, o.quaternion, this.s.setScalar(m * .0016 * d.size)), this.rocks.mesh.setMatrixAt(h, this.m), this.rocks.mesh.setColorAt(h, d.c), h++
    }
    this.rocks.mesh.count = h, this.rocks.mesh.instanceMatrix.needsUpdate = !0, this.rocks.mesh.instanceColor && (this.rocks.mesh.instanceColor.needsUpdate = !0);
    let a = 0,
      u = 0;
    for (const d of this.comets) {
      const f = d.a * (1 - d.e * d.e) / (1 + d.e * Math.cos(d.at));
      d.at += t * d.rate * 6 * d.a / (f * f);
      const m = d.at + d.lie,
        p = r.x + Math.cos(m) * f,
        y = r.y + Math.sin(m) * f,
        x = Math.min(1, 14 / f);
      e(p, y, this.v);
      const w = this.v.distanceTo(n);
      this.m.compose(this.v, o.quaternion, this.s.setScalar(w * .0042 * this.heads.grow * (.6 + x))), this.heads.mesh.setMatrixAt(a, this.m), this.heads.mesh.setColorAt(a, this.c.setRGB(.75, .9, 1).multiplyScalar(.5 + x)), a++;
      const g = 2 + 46 / Math.max(6, f);
      for (let M = 1; M <= ti; M++) {
        const z = (M / ti) ** 1.3;
        e(p + Math.cos(m) * g * z, y + Math.sin(m) * g * z, this.v);
        const k = this.v.distanceTo(n);
        this.m.compose(this.v, o.quaternion, this.s.setScalar(k * .0034 * (1 + z * 1.6))), this.tails.mesh.setMatrixAt(u, this.m), this.tails.mesh.setColorAt(u, this.c.setRGB(.55, .78, 1).multiplyScalar(.34 * (.3 + x) * (1 - z) ** 1.4)), u++
      }
    }
    this.heads.mesh.count = a, this.tails.mesh.count = u;
    for (const d of [this.heads, this.tails]) d.mesh.instanceMatrix.needsUpdate = !0, d.mesh.instanceColor && (d.mesh.instanceColor.needsUpdate = !0)
  }
  dispose() {
    this.rocks.dispose(), this.heads.dispose(), this.tails.dispose()
  }
}
const si = new R(.8, .86, .98),
  xn = new R(1, .82, .46),
  yh = 1.4;

function Zi() {
  return new ur(.8, 1, 192)
}

function Xi(l, t, s, e) {
  const o = ct,
    i = new B({
      transparent: !0,
      depthWrite: !1,
      side: bt
    }),
    n = we(o.y, o.x).div(Math.PI * 2),
    r = H(.5, Hs(n.mul(72).add(e.mul(.2)))),
    h = wt(O(1).sub(o.xy.length()).sub(s)),
    a = O(1).sub(C(s.mul(.5), s, h));
  return i.colorNode = l, i.opacityNode = r.mul(a).mul(t), i
}

function Ki(l, t, s) {
  const e = l.fov ?? 50,
    o = Math.max(1e-6, t.distanceTo(l.position)),
    i = typeof innerHeight == "number" ? innerHeight : 900,
    n = s / (o * Math.tan(e / 2 * Math.PI / 180)) * (i / 2);
  return Math.min(.09, yh / Math.max(1, n))
}
class xs {
  constructor(t, s = 8) {
    c(this, "mesh");
    c(this, "tone", T(new b(1, 1, 1)));
    c(this, "opacity", T(1));
    c(this, "matrix", new ht);
    c(this, "size", new b);
    c(this, "p", new b);
    c(this, "geometry");
    c(this, "material");
    this.most = t, this.geometry = new Vt(2, 2), this.material = new B({
      transparent: !0,
      depthWrite: !1,
      side: bt
    }), this.material.colorNode = this.tone, this.material.opacityNode = O(1).sub(C(.55, 1, rs().sub(.5).length().mul(2))).mul(this.opacity), this.mesh = new pt(this.geometry, this.material, t), this.mesh.count = 0, this.mesh.frustumCulled = !1, this.mesh.renderOrder = s
  }
  colour(t) {
    this.tone.value.set(t.r, t.g, t.b)
  }
  lay(t, s, e, o) {
    let i = 0;
    for (let n = 0; n < s && i < this.most; n++) {
      this.p.set(t[n].x, t[n].y, t[n].z);
      const r = o(n) * this.p.distanceTo(e.position);
      r <= 0 || (this.matrix.compose(this.p, e.quaternion, this.size.setScalar(r)), this.mesh.setMatrixAt(i++, this.matrix))
    }
    this.mesh.count = i, this.mesh.instanceMatrix.needsUpdate = !0
  }
  dispose() {
    this.geometry.dispose(), this.material.dispose()
  }
}
const wh = () => T(new b(1, 1, 1)),
  bn = () => T(0),
  Ge = .0017,
  Qi = .0032,
  Ji = .011,
  tn = new R(1.1, 1.05, .94),
  sn = new R(1, .86, .55),
  ho = 120,
  Le = be(),
  ze = l => Le ? {
    ...l,
    air: void 0
  } : l,
  ei = new R(1, .86, .62);
class gh {
  constructor(t) {
    c(this, "group", new Et);
    c(this, "light", new cr("#fff0d8", 3.4, 0, 0));
    c(this, "slots", new Map);
    c(this, "away", new Map);
    c(this, "awayStar", "");
    c(this, "sun");
    c(this, "hoop", Zi());
    c(this, "clock", T(0));
    c(this, "time", 0);
    c(this, "maker", null);
    c(this, "eye", new b);
    c(this, "orbits", new xs(ho * 9, 7));
    c(this, "tether", new xs(40, 9));
    c(this, "you", new xs(1, 10));
    c(this, "glow", new xs(1, 9));
    c(this, "orbitAt", []);
    c(this, "tetherAt", Array.from({
      length: 40
    }, () => new b));
    c(this, "at", new b);
    c(this, "deep");
    c(this, "wanderers", new ph);
    c(this, "tone", new R);
    c(this, "owned", []);
    this.scale = t, this.owned.push(this.hoop), this.sun = new Cr(cn.radius * t), this.add(this.slots, "sun", this.sun);
    for (const e of Gi) e.type === "world" && e.moon && this.add(this.slots, e.moon.name.toLowerCase(), new no(ze({
      ...e.moon.look,
      radius: e.moon.look.radius * t
    }))), e.type === "giant" ? this.add(this.slots, e.id, new un(ze({
      ...e.giant,
      radius: e.giant.radius * t
    }))) : this.add(this.slots, e.id, new no(ze({
      ...e.look,
      radius: e.look.radius * t,
      surface: {
        ...e.look.surface,
        trees: 0
      }
    })));
    const s = new R;
    this.deep = new Di([{
      count: Le ? 900 : 2800,
      period: 2e3,
      depth: [-950, -170],
      size: [6e-4, .0018],
      kind: "star",
      colour: (e, o) => ns(e(), o).multiplyScalar(.2 + e() ** 3 * 1.4)
    }, {
      count: Le ? 250 : 760,
      period: 640,
      depth: [-160, -20],
      size: [8e-4, .0023],
      kind: "star",
      colour: (e, o) => ns(e(), o).multiplyScalar(.25 + e() ** 3 * 1.2)
    }, {
      count: Le ? 30 : 80,
      period: 2800,
      depth: [-1300, -500],
      size: [.003, .011],
      kind: "smudge",
      colour: (e, o) => o.copy(s.setRGB(1, .8, .6)).lerp(s.setRGB(.55, .7, 1), e()).multiplyScalar(.12 + e() * .22)
    }, {
      count: Le ? 20 : 50,
      period: 320,
      depth: [6, 30],
      size: [7e-4, .0017],
      kind: "star",
      front: !0,
      colour: (e, o) => ns(e(), o).multiplyScalar(.25 + e() * .5)
    }]), this.group.add(this.deep.group, this.wanderers.group, this.orbits.mesh, this.tether.mesh, this.you.mesh, this.glow.mesh, this.light), this.you.colour(tn), this.glow.colour(sn);
    for (let e = 0; e < ho * 9; e++) this.orbitAt.push(new b);
    this.orbits.colour(si), this.tether.colour(xn), this.group.visible = !1
  }
  add(t, s, e) {
    const o = wh(),
      i = bn(),
      n = bn(),
      r = Xi(o, i, n, this.clock),
      h = new X(this.hoop, r);
    h.renderOrder = 8, h.frustumCulled = !1, this.group.add(h), e && this.group.add(e.group);
    const a = {
      body: e,
      ring: h,
      tone: o,
      show: i,
      thin: n
    };
    return t.set(s, a), t === this.slots && (this.owned.push(r), e && this.owned.push(e)), a
  }
  make() {
    if (this.maker) return;
    const t = this.maker = Lr(2);
    for (const {
        body: s
      }
      of this.slots.values()) s instanceof no && t.make(s.look.surface).then(e => {
      this.maker && s.setSurface(e)
    })
  }
  visit(t, s) {
    var e;
    for (const o of this.away.values()) this.group.remove(o.ring), o.ring.material.dispose(), o.body && (this.group.remove(o.body.group), o.body.dispose());
    this.away.clear(), this.awayStar = t, this.make();
    for (const o of s) {
      if (o.kind === "sun") continue;
      const i = mh(o.id, t, o.r * this.scale);
      if (i.type === "giant") {
        this.add(this.away, o.id, new un(ze(i.giant)));
        continue
      }
      const n = new no(ze(i.look));
      this.add(this.away, o.id, n), (e = this.maker) == null || e.make(i.look.surface).then(r => {
        this.maker && this.awayStar === t && n.setSurface(r)
      })
    }
  }
  update(t, s, e, o, i, n, r) {
    if (this.time += t, this.clock.value = this.time, this.group.visible = s !== null, !s) return;
    const h = r.star === "home";
    !h && r.star !== this.awayStar && this.visit(r.star, s.bodies);
    const a = h ? this.slots : this.away;
    i.getWorldPosition(this.eye);
    const u = s.hooked ? null : s.nearest();
    for (const w of [this.slots, this.away])
      for (const g of w.values()) g.body && (g.body.group.visible = !1), g.ring.visible = !1;
    if (h) this.sun.tint.value.set(1, 1, 1), this.light.color.set("#fff0d8");
    else {
      const w = r.star.slice(r.star.indexOf("/") + 1),
        g = ns(Co.get(w) ?? .5, this.tone);
      this.light.color.copy(g).lerp(si, .35), this.sun.tint.value.set(Math.min(1.8, g.r / ei.r), Math.min(1.8, g.g / ei.g), Math.min(1.8, g.b / ei.b))
    }
    for (const w of s.bodies) {
      const g = w.kind === "sun" ? this.slots.get("sun") : a.get(w.id);
      if (!g) continue;
      const M = e(w.x, w.y, this.at);
      g.ring.visible = !0, g.body && (w.kind !== "home" || r.standIn) && (g.body.group.visible = !0, g.body.group.position.copy(M), g.body.group.scale.setScalar(n / this.scale * (w.kind === "sun" ? w.r / cn.radius : 1)), g.body.update(t, this.eye)), g.ring.position.copy(M), g.ring.quaternion.copy(i.quaternion), g.ring.scale.setScalar(Tt.reach(w) * n), g.thin.value = Ki(i, M, Tt.reach(w) * n);
      const z = s.hooked === w || u === w,
        k = z ? xn : si;
      g.tone.value.set(k.r, k.g, k.b);
      const j = (s.hooked === w ? .75 : z ? .55 : .1) * r.marks;
      g.show.value += (j - g.show.value) * (1 - Math.exp(-t * 10)), w.kind === "sun" && this.light.position.copy(M)
    }
    let d = 0;
    const f = s.sun;
    for (const w of s.bodies) {
      if (w.kind === "sun") continue;
      const g = w.of ? s.bodies.find(j => j.id === w.of) : null,
        M = g ? g.x : f.x,
        z = g ? g.y : f.y,
        k = Math.hypot(w.x - M, w.y - z);
      for (let j = 0; j < ho && d < this.orbitAt.length; j++) {
        const E = j / ho * Math.PI * 2;
        e(M + Math.cos(E) * k, z + Math.sin(E) * k, this.orbitAt[d++])
      }
    }
    this.orbits.opacity.value = .2 * r.marks * r.points, this.orbits.lay(this.orbitAt, d, i, () => .0011), this.wanderers.update(t, s, e, i, r.points), this.deep.fade.value = r.points, this.deep.update(t, i, r.look, e);
    const m = s.hooked;
    let p = 0;
    if (m && r.marks > .02) {
      const w = e(m.x, m.y, this.at),
        g = this.tetherAt.length,
        M = o.distanceTo(w),
        z = m.r * n;
      for (let k = 1; k < g; k++) {
        const j = k / g;
        if (j * M > M - z) break;
        this.tetherAt[p++].copy(o).lerp(w, j)
      }
    }
    const y = s.entering;
    this.tether.opacity.value = (.6 + .4 * y) * r.marks, this.tether.lay(this.tetherAt, p, i, () => Ge * (1 + y * 1.3));
    const x = 1 + .08 * Math.sin(this.time * 1.6);
    this.you.opacity.value = .9 * r.marks, this.you.lay([o], 1, i, () => Qi), this.glow.opacity.value = .18 * r.marks, this.glow.lay([o], 1, i, () => Ji * x)
  }
  dispose() {
    var t, s;
    (t = this.maker) == null || t.dispose(), this.maker = null;
    for (const e of this.owned) e.dispose();
    for (const e of this.away.values()) e.ring.material.dispose(), (s = e.body) == null || s.dispose();
    this.deep.dispose(), this.wanderers.dispose(), this.orbits.dispose(), this.tether.dispose(), this.you.dispose(), this.glow.dispose()
  }
}

function Da(l, t, s = 5, e = .2, o) {
  const i = e >= 1,
    n = Rt(t.seed.mul(17.3), t.seed.mul(-9.1)),
    r = (te, se, so) => Ht(te.add(n).add(se), Math.min(so, s), 2.03, .55),
    h = (te, se, so) => o ? Ht(A(te.add(n).add(se), o), Math.min(so, s), 2.03, .55) : r(te, se, so),
    a = Rt(r(l.mul(.028), 0, 3), r(l.mul(.028), 23.7, 3)),
    u = l.add(a.mul(I(9, 18, t.clumps))),
    d = u.length(),
    f = l.length(),
    m = we(u.y, u.x),
    p = W.size * xe.at,
    y = W.size * xe.wide,
    x = d.sub(p).div(y),
    w = it(x.mul(x).negate()),
    g = r(Rt(m.mul(5), d.mul(.05)), 31, 3).mul(.5).add(.75),
    M = C(9, 17, d).mul(O(1).sub(C(p - y * 2.2, p, d))).add(C(p + y * 1.2, p + y * 3, d)).clamp(0, 1),
    z = O(1).sub(M.mul(t.ring).mul(.94)),
    k = m.sub(hn(St(d, 7).div(7)).mul(t.twist)),
    j = us(k.mul(t.arms)).mul(.5).add(.5).pow(2.5),
    E = C(-.05, .45, r(u.mul(.035), 77, 3)),
    S = I(I(j, E, t.clumps), w.mul(g), t.ring),
    L = us(k.add(.42).mul(t.arms)).mul(.5).add(.5).pow(9).mul(t.clumps.oneMinus()).mul(t.ring.oneMinus()),
    N = O(1).sub(L.mul(C(-.2, .5, r(u.mul(.09), 5.1, 4))).mul(C(6, 18, d)).mul(.92)),
    F = d.div(W.size).clamp(0, 1),
    $ = C(W.size + 30, W.size - 6, f),
    P = h(u.mul(.045), 1.3, 5),
    V = C(-.05, .6, P),
    _ = O(1).sub(wt(P.sub(.12)).mul(5)).clamp(0, 1).pow(3),
    D = O(1).sub(C(.1, .5, r(u.mul(.07), 61, 4)).mul(.75)),
    ut = C(-.15, .3, r(l.mul(.02), 41, 2)),
    nt = C(.05, .55, r(u.mul(.06), 13, 4)).mul(S.mul(.7).add(.3)).mul(ut),
    Lt = A(.02, .028, .09),
    Mt = A(.1, .24, .9),
    st = A(.05, .6, .85),
    Ft = A(.85, .08, .7),
    Bt = A(1, .25, .55),
    Pt = A(1, .33, .07),
    He = A(.75, .13, .04),
    Xt = I(I(A(1, .72, .4), A(1, .4, .2), t.warm.negate().clamp(0, 1)), A(.74, .86, 1), t.warm.clamp(0, 1)),
    Is = Lt.mul(it(f.div(-50))).mul(.9),
    Ye = I(Mt, st, C(.3, .9, V.mul(ut.oneMinus()))).mul(S.mul(.8).add(.1)).mul(V).mul(I(C(.15, .55, F).max(t.clumps.mul(.6)), w.mul(1.5), t.ring)).mul(.36),
    Me = it(d.div(-17)).mul(t.clumps.mul(-.7).add(1)),
    Vo = I(He, Pt, V).mul(V.mul(.55)).add(I(Pt, Xt, _.pow(2)).mul(_).mul(1.1)).mul(Me.mul(1.35)).mul(S.mul(.6).add(.4)),
    Ze = I(Ft, Bt, _).mul(nt).mul(V.mul(.8).add(_.mul(.5))).mul(I(.55, .9, t.clumps)).mul(Me.oneMinus().mul(.7).add(.3)),
    Xe = Xt.mul(it(f.div(-3.5)).mul(i ? 2.6 : 1.1).add(it(f.div(-12)).mul(.18))),
    Ps = wt(l.x).div(22),
    Ke = Xt.mul(it(l.y.div(3.4).mul(l.y.div(3.4)).negate())).mul(O(1).sub(C(.55, 1, Ps))).mul(.55).mul(t.bar),
    Qe = qo(Ye.add(Ze), t.turn).add(Vo).mul(t.gas).mul(z),
    ve = we(l.y, l.x).sub(hn(St(f, 7).div(7)).mul(t.twist)),
    Je = us(ve.mul(t.arms)).mul(.5).add(.5).pow(2),
    J = us(ve.add(.42).mul(t.arms)).mul(.5).add(.5).pow(8),
    Ct = f.sub(p).div(y),
    Kt = it(Ct.mul(Ct).negate()),
    Ts = I(it(f.div(-24)).mul(Je.mul(.75).add(.25).mul(t.clumps.oneMinus()).add(E.mul(t.clumps))).mul(O(1).sub(J.mul(.6).mul(C(6, 16, f)).mul(t.clumps.oneMinus()))), Kt.mul(g).mul(.5).add(it(f.div(-7)).mul(.5)), t.ring),
    Os = qo(I(Xt.mul(A(1, 1.19, 1.7)).min(A(1, .9, .8)), A(.62, .78, 1), C(8, 50, f)), t.turn.mul(.5)).mul(Ts);
  let $t = Is.add(Qe.mul(N).mul(D).mul(i ? .8 : 1 - e * .45)).add(Os.mul(e * 1.1)).add(Xe).add(Ke);
  if (i) {
    const te = Fa(A(l.mul(.42).add(n), t.seed)),
      se = C(.16, .02, te).mul(Ts.mul(2.2).add(S.mul(.25)).clamp(0, 1));
    $t = $t.add(A(.8, .88, 1).mul(se).mul(.75)).add(Xt.mul(it(f.div(-46))).mul(.045)).add(qo(Mt, t.turn).mul(it(f.div(-34))).mul(t.gas.min(1.3)).mul(.09))
  }
  $t = $t.mul($);
  const $s = Rt(l.x, l.y.div(t.squash)).length(),
    to = r(l.mul(.4), 91, 2).mul(.25).add(1),
    ir = Xt.mul(A(1, 1.11, 1.4)).min(A(1, .92, .82)).mul(it($s.div(-11)).mul(i ? 1.5 : .95)).add(Xt.mul(A(.95, .86, .95)).mul(it($s.div(-34)).mul(.28))).add(A(.5, .36, .3).mul(it($s.div(-70)).mul(.08))).mul(to).mul(C(W.size + 30, W.size * .5, $s));
  return I(ir, $t, t.spiral)
}
const $e = be();
class xh {
  constructor(t) {
    c(this, "mesh");
    c(this, "opacity", T(1));
    c(this, "geometry", new Vt(2, 2));
    c(this, "material");
    this.material = new B({
      transparent: !0,
      depthWrite: !1,
      depthTest: !1,
      side: bt,
      blending: hs
    });
    const s = rs().sub(.5).mul(2),
      e = s.length(),
      o = O(Ca).mul(7.31),
      i = Ht(A(s.mul(1.7), o.add(Uo.mul(.03))), 4, 2.1, .55),
      n = C(1, .1, e.add(i.mul(.6))),
      r = O(1).sub(wt(i).mul(2.4)).clamp(0, 1).pow(3),
      h = it(e.mul(e).mul(-7));
    this.material.colorNode = A(1, 1, 1).add(A(1.2, 1.1, 1).mul(h.mul(.9).add(r.mul(.5)))), this.material.opacityNode = n.pow(2.2).mul(r.mul(.4).add(.6)).mul(.38).mul(this.opacity), this.mesh = new pt(this.geometry, this.material, t), this.mesh.frustumCulled = !1, this.mesh.count = 0, this.mesh.renderOrder = 0
  }
  dispose() {
    this.geometry.dispose(), this.material.dispose()
  }
}
class bh {
  constructor() {
    c(this, "group", new Et);
    c(this, "fade", T(1));
    c(this, "owned", []);
    const t = new Vt(2, 2),
      s = ct.xy,
      e = s.length(),
      o = we(s.y, s.x),
      i = o.add(Uo.mul(.5).div(e.add(.18))).add(e.mul(6)),
      n = Ht(A(us(i).mul(2.2), zt(i).mul(2.2), e.mul(16)), 3, 2.1, .55).mul(.45).add(.8).clamp(.3, 1.3),
      r = O(.24).div(e.max(.16)).pow(1.7),
      h = us(o.sub(.6)).mul(.3).add(1),
      a = O(1).sub(C(.3, 1, e)),
      u = it(e.sub(.2).div(.035).pow(2).negate()),
      d = new B({
        transparent: !0,
        depthWrite: !1,
        depthTest: !1,
        side: bt,
        blending: hs
      });
    d.colorNode = I(A(1, .5, .2), A(1, .86, .62), r.clamp(0, 1)).mul(r.min(1.6).mul(.5)).mul(n).mul(h).mul(a.mul(a)).mul(C(.13, .24, e)).add(A(1, .9, .72).mul(u).mul(.9)).mul(this.fade), d.opacityNode = O(1);
    const f = new B({
      transparent: !0,
      depthWrite: !1,
      depthTest: !1,
      side: bt
    });
    f.colorNode = A(.01, .008, .012), f.opacityNode = O(1).sub(C(.1, .21, e)).mul(.92).mul(this.fade);
    for (const [m, p] of [
        [f, 2],
        [d, 3]
      ]) {
      const y = new X(t, m);
      y.frustumCulled = !1, y.renderOrder = p, this.group.add(y), this.owned.push(m)
    }
    this.owned.push(t), this.group.matrixAutoUpdate = !1
  }
  dispose() {
    for (const t of this.owned) t.dispose()
  }
}
class Mh {
  constructor() {
    c(this, "mesh");
    c(this, "paint", {
      seed: T(0),
      arms: T(2),
      twist: T(2.1),
      turn: T(0),
      spiral: T(1),
      bar: T(0),
      squash: T(1),
      clumps: T(0),
      ring: T(0),
      gas: T(1),
      warm: T(0)
    });
    c(this, "fade", T(1));
    c(this, "flow", T(0));
    c(this, "geometry");
    c(this, "material");
    const t = W.size + 34;
    this.geometry = new Vt(t * 2, t * 2), this.material = new B({
      transparent: !0,
      depthWrite: !1,
      depthTest: !1,
      side: bt,
      blending: hs
    }), this.material.colorNode = Da(ct.xy, this.paint, 5, .2, $e ? void 0 : this.flow).mul(this.fade), this.material.opacityNode = O(1), this.mesh = new X(this.geometry, this.material), this.mesh.frustumCulled = !1, this.mesh.matrixAutoUpdate = !1, this.mesh.renderOrder = -1
  }
  dispose() {
    this.geometry.dispose(), this.material.dispose()
  }
}
const Mn = new R(1, .82, .46),
  vh = new R(.8, .86, .98),
  kh = new R(1.15, .92, .55),
  vn = $e ? 1500 : 3200,
  kn = 22,
  zn = [new R(1, .3, .52), new R(1, .24, .2), new R(.2, .8, .92), new R(.62, .36, 1)];
class zh {
  constructor(t) {
    c(this, "group", new Et);
    c(this, "stars");
    c(this, "dust");
    c(this, "puffs", new xh(kn));
    c(this, "nebula", new Mh);
    c(this, "heart", new bh);
    c(this, "deep");
    c(this, "dustAt", []);
    c(this, "puffAt", []);
    c(this, "ring");
    c(this, "ringTone", T(new b(1, 1, 1)));
    c(this, "ringShow", T(0));
    c(this, "ringThin", T(0));
    c(this, "clock", T(0));
    c(this, "tether", new xs(40, 9));
    c(this, "you", new xs(1, 10));
    c(this, "glow", new xs(1, 9));
    c(this, "tetherAt", Array.from({
      length: 40
    }, () => new b));
    c(this, "m", new ht);
    c(this, "v", new b);
    c(this, "s", new b);
    c(this, "o", new b);
    c(this, "ex", new b);
    c(this, "ey", new b);
    c(this, "ez", new b);
    c(this, "c", new R);
    c(this, "time", 0);
    c(this, "owned", []);
    this.scale = t, this.stars = new pe(W.stars + 4, 1, .5), this.dust = new pe(vn, 2);
    const s = new R;
    this.deep = new Di([{
      count: $e ? 800 : 2400,
      period: 900,
      depth: [-170, -12],
      size: [7e-4, .0021],
      kind: "star",
      colour: (i, n) => ns(i(), n).multiplyScalar(.22 + i() ** 3 * 1.3)
    }, {
      count: $e ? 180 : 520,
      period: 3800,
      depth: [-1700, -380],
      size: [.0022, .0095],
      kind: "smudge",
      colour: (i, n) => n.copy(s.setRGB(1, .82, .6)).lerp(s.setRGB(.55, .7, 1), i()).multiplyScalar(.16 + i() ** 2 * .4)
    }, {
      count: $e ? 40 : 110,
      period: 420,
      depth: [8, 46],
      size: [8e-4, .0024],
      kind: "star",
      front: !0,
      colour: (i, n) => ns(i(), n).multiplyScalar(.3 + i() ** 2 * .7)
    }]), this.lay(Xs);
    const e = Zi(),
      o = Xi(this.ringTone, this.ringShow, this.ringThin, this.clock);
    this.ring = new X(e, o), this.ring.frustumCulled = !1, this.ring.renderOrder = 8, this.owned.push(e, o), this.tether.colour(Mn), this.you.colour(tn), this.glow.colour(sn), this.group.add(this.deep.group, this.nebula.mesh, this.puffs.mesh, this.dust.mesh, this.stars.mesh, this.heart.group, this.ring, this.tether.mesh, this.you.mesh, this.glow.mesh), this.group.visible = !1
  }
  update(t, s, e, o, i, n = o, r = Yi) {
    if (this.time += t, this.clock.value = this.time, this.group.visible = s !== null, !s) return;
    const h = i.position,
      a = .5 + .5 * Math.sin(this.time * 1.6);
    this.nebula.flow.value = this.time * .035, this.nebula.fade.value = r.sheet, this.stars.opacity.value = r.points, this.dust.opacity.value = r.points, this.puffs.opacity.value = r.points, this.deep.fade.value = r.points, this.stars.mesh.visible = this.dust.mesh.visible = r.points > .003, this.puffs.mesh.visible = r.points > .003;
    const u = s.sun,
      d = e(u.x, u.y, this.o),
      f = e(u.x + 1, u.y, this.ex).sub(d),
      m = e(u.x, u.y + 1, this.ey).sub(d),
      p = this.ez.crossVectors(f, m).setLength(f.length());
    this.v.copy(h).sub(d).dot(p) < 0 && p.negate();
    let y = 0;
    const x = this.stars.grow;
    for (const S of s.bodies) {
      e(S.x, S.y, this.v);
      const L = this.v.distanceTo(h);
      let N;
      S.kind === "sun" ? (this.c.setRGB(1, .8, .55).multiplyScalar(.5), N = L * .034) : S.kind === "home" ? (this.c.copy(kh), N = L * .012) : (ns(Co.get(S.id) ?? .5, this.c).multiplyScalar(.7 + S.r * .5), N = L * (.006 + S.r * .006)), this.m.compose(this.v, i.quaternion, this.s.setScalar(N * x)), this.stars.mesh.setMatrixAt(y, this.m), this.stars.mesh.setColorAt(y, this.c), y++
    }
    this.stars.mesh.count = y, this.stars.mesh.instanceMatrix.needsUpdate = !0, this.stars.mesh.instanceColor && (this.stars.mesh.instanceColor.needsUpdate = !0), this.nebula.mesh.matrix.makeBasis(f, m, p).setPosition(d), this.nebula.mesh.matrixWorldNeedsUpdate = !0, this.nebula.mesh.visible = r.sheet > .003, this.heart.fade.value = r.points, this.heart.group.visible = r.points > .003, this.heart.group.matrix.makeBasis(f, m, p).scale(this.s.setScalar(u.r * 2.3)).setPosition(d), this.heart.group.matrixWorldNeedsUpdate = !0;
    let w = 0;
    for (const S of this.dustAt) {
      this.v.copy(d).addScaledVector(f, S.x).addScaledVector(m, S.y).addScaledVector(p, S.z);
      const L = this.v.distanceTo(h);
      this.m.compose(this.v, i.quaternion, this.s.setScalar(L * .0035 * S.size)), this.dust.mesh.setMatrixAt(w, this.m), this.dust.mesh.setColorAt(w, S.c), w++
    }
    this.dust.mesh.count = w, this.dust.mesh.instanceMatrix.needsUpdate = !0, this.dust.mesh.instanceColor && (this.dust.mesh.instanceColor.needsUpdate = !0);
    let g = 0;
    for (const S of this.puffAt) this.v.copy(d).addScaledVector(f, S.x).addScaledVector(m, S.y).addScaledVector(p, S.z), this.m.makeBasis(f, m, p).scale(this.s.setScalar(S.size)), this.m.setPosition(this.v), this.puffs.mesh.setMatrixAt(g, this.m), this.puffs.mesh.setColorAt(g, S.c), g++;
    this.puffs.mesh.count = g, this.puffs.mesh.instanceMatrix.needsUpdate = !0, this.puffs.mesh.instanceColor && (this.puffs.mesh.instanceColor.needsUpdate = !0), this.deep.update(t, i, n, e);
    const M = s.hooked ?? s.nearest(),
      z = M ? Tt.reach(M) * f.length() : 0;
    if (M) {
      e(M.x, M.y, this.ring.position), this.ring.quaternion.copy(i.quaternion), this.ring.scale.setScalar(z), this.ringThin.value = Ki(i, this.ring.position, z);
      const S = s.hooked ? Mn : vh;
      this.ringTone.value.set(S.r, S.g, S.b)
    }
    const k = (M ? s.hooked ? .75 : .45 : 0) * r.marks;
    this.ringShow.value += (k - this.ringShow.value) * (1 - Math.exp(-t * 8)), this.ring.visible = this.ringShow.value > .01;
    const j = s.hooked;
    let E = 0;
    if (j && r.marks > .5) {
      const S = e(j.x, j.y, this.v),
        L = this.tetherAt.length,
        N = Math.max(1, Math.round(L * s.entering));
      for (let F = 1; F < L && E < N; F++) this.tetherAt[E++].copy(o).lerp(S, F / L)
    }
    this.tether.opacity.value = .75, this.tether.lay(this.tetherAt, E, i, S => S === E - 1 ? Ge * 1.6 : Ge), this.you.opacity.value = .9 * r.marks, this.you.lay([o], 1, i, () => Qi), this.glow.opacity.value = .18 * r.marks, this.glow.lay([o], 1, i, () => Ji * (1 + .08 * a))
  }
  shape(t) {
    const s = this.nebula.paint;
    s.seed.value = t.seed * .618 % 97, s.arms.value = t.arms, s.twist.value = t.twist, s.turn.value = t.turn, s.spiral.value = t.spiral, s.bar.value = t.bar, s.squash.value = t.squash, s.clumps.value = t.clumps, s.ring.value = t.ring, s.gas.value = t.gas, s.warm.value = t.warm, this.lay(t)
  }
  lay(t) {
    this.dustAt.length = 0, this.puffAt.length = 0;
    let s = 11 + t.seed;
    const e = () => (s = s * 1664525 + 1013904223 >>> 0, s / 4294967296),
      o = () => {
        let a, u, d;
        if (t.ring > .5) {
          const f = e() < .16,
            m = e() * Math.PI * 2,
            p = f ? e() * 12 : W.size * xe.at + (e() + e() - 1) * W.size * xe.wide * 1.3;
          d = f ? .1 : .6, a = Math.cos(m) * p, u = Math.sin(m) * p
        } else if (e() > t.spiral) {
          d = e();
          const f = W.size * .9 * d ** 1.4,
            m = e() * Math.PI * 2;
          a = Math.cos(m) * f, u = Math.sin(m) * f * t.squash
        } else {
          const f = Math.floor(e() * t.arms);
          d = e() ** .8;
          const m = 3 + d * (W.size + 6),
            p = f * Math.PI * 2 / t.arms + Math.log(Math.max(m, 7) / 7) * t.twist + (e() - .5) * (.9 + t.clumps * 3),
            y = (e() - .5) * (4 + m * .12) * (1 + t.clumps * 2);
          a = Math.cos(p) * m + Math.cos(p + 1.57) * y, u = Math.sin(p) * m + Math.sin(p + 1.57) * y
        }
        return {
          x: a,
          y: u,
          along: d
        }
      },
      i = t.gas < .5,
      n = i ? 12 : 0,
      r = vn - n * 26;
    for (let a = 0; a < r; a++) {
      const {
        x: u,
        y: d,
        along: f
      } = o(), m = new R, p = i ? .08 + e() * .38 : t.warm > .3 ? .45 + e() * .55 : .25 + e() * .6;
      ns(p, m).multiplyScalar(.08 + .22 * (1 - f));
      const y = 1.2 + 6 * Math.exp(-Math.hypot(u, d) / 16);
      this.dustAt.push({
        x: u,
        y: d,
        z: (e() + e() - 1) * y * (i ? 2.2 : 1),
        size: .6 + e() * 1.6,
        c: m
      })
    }
    for (let a = 0; a < n; a++) {
      const u = e() * Math.PI * 2,
        d = 24 + e() * 62,
        f = Math.cos(u) * d,
        m = Math.sin(u) * d * Math.max(.6, t.squash),
        p = (e() - .5) * 26;
      for (let y = 0; y < 26; y++) {
        const x = (e() + e() + e() - 1.5) * 2.4,
          w = e() * Math.PI * 2,
          g = new R;
        ns(.15 + e() * .4, g).multiplyScalar(.3 * Math.exp(-Math.abs(x) * .9) + .06), this.dustAt.push({
          x: f + Math.cos(w) * x,
          y: m + Math.sin(w) * x,
          z: p + (e() - .5) * 2,
          size: .5 + e() * .9,
          c: g
        })
      }
    }
    const h = t.gas < .5 ? 0 : Math.min(kn, Math.round(t.gas * 13));
    for (let a = 0; a < h; a++) {
      let u = o();
      for (let f = 0; f < 6 && Math.hypot(u.x, u.y) < 16; f++) u = o();
      const d = zn[Math.floor(e() * zn.length)].clone();
      d.offsetHSL(t.turn / (Math.PI * 2), 0, 0).multiplyScalar(.45 + e() * .4), this.puffAt.push({
        x: u.x,
        y: u.y,
        z: 1.2 + e() * 3.2,
        size: 5 + e() ** 2 * 9,
        c: d
      })
    }
  }
  dispose() {
    this.nebula.dispose(), this.heart.dispose(), this.stars.dispose(), this.dust.dispose(), this.puffs.dispose(), this.deep.dispose();
    for (const t of this.owned) t.dispose();
    for (const t of [this.tether, this.you, this.glow]) t.dispose()
  }
}
const Wt = {
  galaxies: 24,
  size: 80,
  edge: 100,
  pull: 26,
  reach: 4,
  reachPer: 1.5,
  enter: 2.6,
  pace: 2,
  drawn: 1.5
};

function Ah(l) {
  let t = l >>> 0;
  return () => {
    t = t + 1831565813 >>> 0;
    let s = t;
    return s = Math.imul(s ^ s >>> 15, s | 1), s ^= s + Math.imul(s ^ s >>> 7, s | 61), ((s ^ s >>> 14) >>> 0) / 4294967296
  }
}
const Ns = new Map,
  me = new Map,
  en = new Map,
  Ri = [],
  Sh = {
    type: "elliptical",
    seed: 41,
    arms: 2,
    twist: 2,
    turn: 0,
    spiral: 0,
    bar: 0,
    squash: .72,
    clumps: 0,
    ring: 0,
    gas: 0,
    warm: -.35
  },
  Nh = ["Ar", "Bel", "Cor", "Del", "Eri", "Fen", "Gal", "Hes", "Ith", "Kal", "Lyr", "Mor", "Nym", "Oph", "Per", "Quel", "Rhe", "Sel", "Tal", "Ur", "Vel", "Xan", "Yr", "Zeph"],
  Ih = ["a", "e", "i", "o", "an", "en", "ar", "or", "is", "el"],
  Th = ["dra", "nis", "tis", "mede", "lon", "thea", "rion", "vane", "sca", "dor", "mira", "quel"];

function Oh(l) {
  const t = s => s[Math.floor(l() * s.length)];
  return t(Nh) + (l() < .6 ? t(Ih) : "") + t(Th)
}
const jh = ["spiral", "spiral", "spiral", "spiral", "spiral", "barred", "barred", "barred", "flocculent", "flocculent", "flocculent", "elliptical", "elliptical", "elliptical", "elliptical", "lenticular", "lenticular", "ring", "ring", "irregular", "irregular", "starburst", "starburst"],
  An = [0, -.9, .85, -1.9, 1.8, 2.7, -2.7, .4, -.45, 1.3, -1.4];

function Sn(l, t, s) {
  const e = Math.floor(l() * 900) + 3,
    o = An[s % An.length] + (l() - .5) * .3,
    i = {
      type: t,
      seed: e,
      turn: o,
      arms: 2,
      twist: 2,
      spiral: 1,
      bar: 0,
      squash: 1,
      clumps: 0,
      ring: 0,
      gas: 1,
      warm: (l() - .5) * .5
    };
  switch (t) {
    case "elliptical":
      return {
        ...i, spiral: 0, squash: .45 + l() * .55, gas: 0, warm: -.15 - l() * .75
      };
    case "lenticular":
      return {
        ...i, arms: 2, twist: 2.6 + l(), spiral: .38 + l() * .14, squash: .8 + l() * .2, gas: .3, warm: -.1 - l() * .4
      };
    case "ring":
      return {
        ...i, arms: 2, twist: 1.2, ring: 1, gas: .9, warm: .15 + l() * .3
      };
    case "irregular":
      return {
        ...i, twist: 1.4, clumps: .75 + l() * .25, gas: 1.15, warm: .3 + l() * .4
      };
    case "starburst":
      return {
        ...i, arms: 2, twist: 1.1 + l() * .5, clumps: .45 + l() * .15, gas: 1.7, warm: .55 + l() * .35
      };
    case "flocculent":
      return {
        ...i, arms: 5 + Math.floor(l() * 3), twist: 2.4 + l() * 1.2, clumps: .28 + l() * .12, gas: 1.1
      };
    case "barred":
      return {
        ...i, arms: 2, twist: 1.5 + l() * 1.1, bar: .8 + l() * .2, clumps: l() * .15
      };
    default:
      return {
        ...i, arms: l() < .55 ? 2 : l() < .7 ? 3 : 4, twist: 1.3 + l() * 1.6, clumps: l() * .2
      }
  }
}

function Pi(l = 2026) {
  const t = Ah(l),
    s = (a, u, d, f, m) => ({
      id: a,
      kind: u,
      r: d,
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      distance: f,
      period: 1 / 0,
      phase: m / (Math.PI * 2),
      reach: u === "sun" ? 2 : Wt.reach + d * Wt.reachPer,
      done: !1
    }),
    e = [s("middle", "sun", .4, 0, 0)],
    o = [],
    i = (a, u, d) => o.every(f => Math.hypot(a - f.x, u - f.y) > f.r + d + 7),
    n = (a, u, d, f) => {
      o.push({
        x: Math.cos(f) * d,
        y: Math.sin(f) * d,
        r: u
      }), e.push(s(a, "star", u, d, f)), en.set(a, {
        tip: .15 + t() * 1,
        spin: t() * Math.PI * 2
      })
    };
  Ri.length = 0, Ns.set("home", Xs), me.set("home", "The Milky Way"), n("home", 4.2, 42, .6);
  const r = [...jh];
  for (let a = r.length - 1; a > 0; a--) {
    const u = Math.floor(t() * (a + 1));
    [r[a], r[u]] = [r[u], r[a]]
  }
  let h = 0;
  for (let a = 0; e.length < Wt.galaxies + 1 && h < 4e3; h++) {
    const u = 14 + Math.sqrt(t()) * (Wt.size - 14),
      d = t() * Math.PI * 2,
      f = Sn(t, r[a % r.length], a),
      m = f.type === "irregular" || f.type === "starburst" ? 1.6 + t() * 1.2 : f.type === "elliptical" ? 2.2 + t() * 3.6 : 2.8 + t() * 2.8,
      p = Math.cos(d) * u,
      y = Math.sin(d) * u;
    if (!i(p, y, m)) continue;
    const x = `galaxy${a++}`;
    if (Ns.set(x, f), me.set(x, Oh(t)), n(x, m, u, d), m > 3.6) {
      const w = t() < .5 ? 1 : 2;
      for (let g = 0; g < w; g++) {
        const M = m * Wt.drawn * (1.25 + t() * .7),
          z = t() * Math.PI * 2;
        Ri.push({
          x: p + Math.cos(z) * M,
          y: y + Math.sin(z) * M,
          r: .45 + t() * .5,
          shape: Sn(t, t() < .6 ? "irregular" : "elliptical", a + g),
          tip: t() * 1.1,
          spin: t() * Math.PI * 2
        })
      }
    }
  }
  return e
}

function Eh(l, t, s) {
  const e = new Tt(0, {
      bodies: Pi(),
      pull: Wt.pull,
      edge: Wt.edge,
      escapes: !1,
      homeCatch: !1,
      enterAfter: Wt.enter * Wt.pace,
      pace: Wt.pace,
      homeLast: !1,
      falloff: "flat"
    }),
    o = e.bodies.find(n => n.id === l) ?? e.bodies[1],
    i = o.r * Wt.drawn * (W.edge / W.size);
  return e.put(o.x + t * i, o.y + s * i, t * 8, s * 8), e.shy = o, e
}
const ee = be(),
  Nn = new R(1, .82, .46),
  Lh = new R(.8, .86, .98),
  Us = 72,
  In = W.size + 34,
  lo = 900,
  Ch = 7.5,
  Tn = 30;

function Fh(l, t, s) {
  const e = new Vt(lo * 2, lo * 2),
    o = new B({
      transparent: !0,
      depthWrite: !1,
      depthTest: !1,
      side: bt,
      blending: hs
    }),
    i = ct.xy,
    n = A(i.x, i.y, l),
    r = A(Ht(n.mul(.004), 3, 2, .5), Ht(n.mul(.004).add(17), 3, 2, .5), 0).mul(60),
    h = n.add(r),
    a = O(1).sub(wt(Ht(h.mul(.006), 4, 2.1, .5)).mul(3.2)).clamp(0, 1).pow(5),
    u = O(1).sub(wt(Ht(h.mul(.011).add(40), 3, 2.1, .5)).mul(3.6)).clamp(0, 1).pow(5),
    d = a.mul(u),
    f = C(-.1, .7, Ht(h.mul(.0035), 2)),
    m = A(.16, .1, .36),
    p = A(.42, .14, .3),
    y = A(.03, .09, .13),
    x = O(1).sub(C(lo * .45, lo, i.length()));
  o.colorNode = m.mul(a.add(u.mul(.6))).mul(.14).add(p.mul(d).mul(.55)).add(y.mul(f).mul(.22)).add(A(.015, .012, .04).mul(it(i.length().div(-260)))).mul(x).mul(t).mul(s), o.opacityNode = O(1);
  const w = new X(e, o);
  return w.frustumCulled = !1, w.matrixAutoUpdate = !1, w.renderOrder = -3, {
    mesh: w,
    geometry: e,
    material: o
  }
}
class Rh {
  constructor(t) {
    c(this, "group", new Et);
    c(this, "galaxies");
    c(this, "gp", new Float32Array(Us * 4));
    c(this, "gq", new Float32Array(Us * 4));
    c(this, "gr", new Float32Array(Us * 4));
    c(this, "fade", T(1));
    c(this, "webs", []);
    c(this, "deep");
    c(this, "jets");
    c(this, "novas", new pe(3, 1, .9));
    c(this, "nova", {
      x: 0,
      y: 0,
      age: 9,
      life: 2.2,
      next: 1.5
    });
    c(this, "ring");
    c(this, "ringTone", T(new b(1, 1, 1)));
    c(this, "ringShow", T(0));
    c(this, "ringThin", T(0));
    c(this, "clock", T(0));
    c(this, "tether", new xs(40, 9));
    c(this, "you", new xs(1, 10));
    c(this, "glow", new xs(1, 9));
    c(this, "tetherAt", Array.from({
      length: 40
    }, () => new b));
    c(this, "m", new ht);
    c(this, "basis", new ht);
    c(this, "turn", new ht);
    c(this, "v", new b);
    c(this, "s", new b);
    c(this, "o", new b);
    c(this, "ex", new b);
    c(this, "ey", new b);
    c(this, "ez", new b);
    c(this, "c", new R);
    c(this, "t1", new b);
    c(this, "t2", new b);
    c(this, "t3", new b);
    c(this, "time", 0);
    c(this, "owned", []);
    this.scale = t;
    {
      const n = new Vt(In * 2, In * 2);
      n.setAttribute("gp", new Ot(this.gp, 4)), n.setAttribute("gq", new Ot(this.gq, 4)), n.setAttribute("gr", new Ot(this.gr, 4));
      const r = new B({
          transparent: !0,
          depthWrite: !1,
          side: bt,
          blending: hs
        }),
        h = G("gp", "vec4"),
        a = G("gq", "vec4"),
        u = G("gr", "vec4");
      r.colorNode = Da(ct.xy, {
        seed: h.x,
        arms: h.y,
        twist: h.z,
        turn: h.w,
        spiral: a.x,
        bar: a.y,
        squash: a.z,
        clumps: a.w,
        ring: u.x,
        gas: u.y,
        warm: u.z
      }, 3, 1).mul(u.w).mul(this.fade).mul(1.2), r.opacityNode = O(1), this.galaxies = new pt(n, r, Us), this.galaxies.frustumCulled = !1, this.galaxies.count = 0, this.galaxies.renderOrder = 1, this.owned.push(n, r)
    }
    for (const [n, r, h, a] of ee ? [
        [0, -40, 1, 1]
      ] : [
        [0, -40, 1, 1],
        [31, -330, 2.4, .75]
      ]) {
      const u = Fh(n, a, this.fade);
      this.webs.push({
        mesh: u.mesh,
        depth: r,
        size: h
      }), this.owned.push(u.geometry, u.material)
    }
    const s = new R,
      e = (n, r, h) => r.copy(s.setRGB(1, .8, .58)).lerp(s.setRGB(.5, .68, 1), n()).lerp(s.setRGB(1, .5, .75), n() < .2 ? .6 : 0).multiplyScalar(h * (.35 + n() ** 2));
    this.deep = new Di([{
      count: ee ? 300 : 900,
      period: 1500,
      depth: [-520, -60],
      size: [.003, .012],
      kind: "smudge",
      colour: (n, r) => e(n, r, .42)
    }, {
      count: ee ? 700 : 2200,
      period: 5200,
      depth: [-2600, -600],
      size: [.0012, .0046],
      kind: "smudge",
      colour: (n, r) => e(n, r, .3)
    }, {
      count: ee ? 900 : 3e3,
      period: 3e3,
      depth: [-1500, -200],
      size: [6e-4, .0015],
      kind: "star",
      colour: (n, r) => ns(n(), r).multiplyScalar(.3 + n() ** 3 * .9)
    }, {
      count: ee ? 400 : 1300,
      period: 1300,
      depth: [-430, -30],
      size: [9e-4, .0027],
      kind: "star",
      colour: (n, r) => ns(n(), r).multiplyScalar(.35 + n() ** 3 * 1.6)
    }, {
      count: ee ? 20 : 60,
      period: 420,
      depth: [8, 40],
      size: [8e-4, .002],
      kind: "star",
      front: !0,
      colour: (n, r) => ns(n(), r).multiplyScalar(.3 + n() * .6)
    }]);
    {
      const n = new Vt(1, 1),
        r = new B({
          transparent: !0,
          depthWrite: !1,
          depthTest: !1,
          side: bt,
          blending: hs
        }),
        h = wt(rs().y.sub(.5)).mul(2),
        a = wt(rs().x.sub(.5)).mul(2),
        u = h.mul(.55).add(.06),
        d = it(a.div(u).pow(2).mul(-3)),
        f = Ht(A(h.mul(9).sub(Uo.mul(.35)), a.mul(2), 3.1), 3).mul(.45).add(.75),
        m = O(1).sub(h).pow(1.6).mul(C(0, .05, h));
      r.colorNode = A(.5, .72, 1).mul(d).mul(f).mul(m).mul(1.5).add(A(1, .95, .9).mul(it(h.mul(-40))).mul(d)).mul(this.fade), r.opacityNode = O(1), this.jets = new X(n, r), this.jets.frustumCulled = !1, this.jets.matrixAutoUpdate = !1, this.jets.renderOrder = 2, this.owned.push(n, r)
    }
    this.novas.mesh.renderOrder = 3;
    const o = Zi(),
      i = Xi(this.ringTone, this.ringShow, this.ringThin, this.clock);
    this.ring = new X(o, i), this.ring.frustumCulled = !1, this.ring.renderOrder = 8, this.owned.push(o, i), this.tether.colour(Nn), this.you.colour(tn), this.glow.colour(sn), this.group.add(this.deep.group, ...this.webs.map(n => n.mesh), this.galaxies, this.jets, this.novas.mesh, this.ring, this.tether.mesh, this.you.mesh, this.glow.mesh), this.group.visible = !1
  }
  sheet(t, s, e, o, i, n, r, h) {
    this.turn.makeRotationZ(n), this.turn.multiply(this.m.makeRotationX(i)), this.turn.multiply(this.m.makeRotationZ(-n)), this.m.copy(this.basis).multiply(this.turn), this.m.scale(this.s.setScalar(e * o / W.size)), this.m.setPosition(s), this.galaxies.setMatrixAt(t, this.m), this.gp.set([r.seed * .618 % 97, r.arms, r.twist, r.turn], t * 4), this.gq.set([r.spiral, r.bar, r.squash, r.clumps], t * 4), this.gr.set([r.ring, r.gas, r.warm, h], t * 4)
  }
  update(t, s, e, o, i, n = o, r = Yi, h = null) {
    if (this.time += t, this.clock.value = this.time, this.group.visible = s !== null, !s) return;
    const a = i.position;
    this.fade.value = r.sheet, this.deep.fade.value = r.sheet;
    const u = s.sun,
      d = e(u.x, u.y, this.o),
      f = e(u.x + 1, u.y, this.ex).sub(d),
      m = f.length(),
      p = e(u.x, u.y + 1, this.ey).sub(d),
      y = this.ez.crossVectors(f, p).setLength(m);
    this.basis.makeBasis(this.t1.copy(f).divideScalar(m), this.t2.copy(p).divideScalar(m), this.t3.copy(y).divideScalar(m));
    const x = this.v.copy(a).sub(d).dot(y) < 0 ? -1 : 1;
    for (const N of this.webs) N.mesh.matrix.copy(this.basis).scale(this.s.setScalar(m * N.size)).setPosition(this.v.copy(d).addScaledVector(y, N.depth * x)), N.mesh.matrixWorldNeedsUpdate = !0;
    let w = 0;
    for (const N of s.bodies) {
      const F = Ns.get(N.id);
      if (!F || w >= Us) continue;
      const $ = en.get(N.id) ?? {
        tip: 0,
        spin: 0
      };
      this.sheet(w++, e(N.x, N.y, this.v), N.r * Wt.drawn, m, $.tip, $.spin, F, h && h.id === N.id ? h.show : 1)
    }
    for (const N of Ri) {
      if (w >= Us) break;
      this.sheet(w++, e(u.x + N.x, u.y + N.y, this.v), N.r * Wt.drawn, m, N.tip, N.spin, N.shape, 1)
    }
    w < Us && this.sheet(w++, d, Ch, m, .35, .8, Sh, 1), this.galaxies.count = w, this.galaxies.instanceMatrix.needsUpdate = !0;
    for (const N of ["gp", "gq", "gr"]) this.galaxies.geometry.getAttribute(N).needsUpdate = !0;
    {
      const N = this.t1.copy(y).divideScalar(m).applyAxisAngle(this.t2.copy(f).divideScalar(m), .35),
        F = this.t2.copy(a).sub(d).cross(N).normalize(),
        $ = this.t3.crossVectors(F, N);
      this.jets.matrix.makeBasis(F.multiplyScalar(m * Tn * .2), N.multiplyScalar(m * Tn), $).setPosition(d), this.jets.matrixWorldNeedsUpdate = !0
    }
    this.deep.update(t, i, n, e);
    const g = this.nova;
    if (g.age += t, g.next -= t, g.next <= 0) {
      const N = s.bodies.filter($ => Ns.has($.id)),
        F = N[Math.floor(Math.random() * N.length)];
      if (F) {
        const $ = Math.random() * Math.PI * 2,
          P = Math.sqrt(Math.random()) * F.r * Wt.drawn * .55;
        g.x = F.x + Math.cos($) * P, g.y = F.y + Math.sin($) * P, g.age = 0, g.life = 1.6 + Math.random() * 1.2
      }
      g.next = 2.2 + Math.random() * 3.6
    }
    const M = g.age < g.life ? Math.min(1, g.age / .12) * Math.exp(-g.age * (3.2 / g.life)) : 0;
    if (M > .01 && r.sheet > .5) {
      e(g.x, g.y, this.v);
      const N = this.v.distanceTo(a);
      this.m.compose(this.v, i.quaternion, this.s.setScalar(N * .011 * this.novas.grow * (.5 + .5 * M))), this.novas.mesh.setMatrixAt(0, this.m), this.novas.mesh.setColorAt(0, this.c.setRGB(.85, .92, 1).multiplyScalar(2.2 * M)), this.novas.mesh.count = 1, this.novas.mesh.instanceMatrix.needsUpdate = !0, this.novas.mesh.instanceColor && (this.novas.mesh.instanceColor.needsUpdate = !0)
    } else this.novas.mesh.count = 0;
    const z = s.nearest(),
      k = s.hooked ?? (z && z.kind !== "sun" ? z : null);
    if (k) {
      e(k.x, k.y, this.ring.position), this.ring.quaternion.copy(i.quaternion), this.ring.scale.setScalar(Tt.reach(k) * m), this.ringThin.value = Ki(i, this.ring.position, Tt.reach(k) * m);
      const N = s.hooked ? Nn : Lh;
      this.ringTone.value.set(N.r, N.g, N.b)
    }
    const j = (k ? s.hooked ? .75 : .45 : 0) * r.marks;
    this.ringShow.value += (j - this.ringShow.value) * (1 - Math.exp(-t * 8)), this.ring.visible = this.ringShow.value > .01;
    const E = s.hooked;
    let S = 0;
    if (E && E.kind !== "sun" && r.marks > .5) {
      const N = e(E.x, E.y, this.v),
        F = this.tetherAt.length,
        $ = Math.max(1, Math.round(F * s.entering));
      for (let P = 1; P < F && S < $; P++) this.tetherAt[S++].copy(o).lerp(N, P / F)
    }
    this.tether.opacity.value = .75, this.tether.lay(this.tetherAt, S, i, N => N === S - 1 ? Ge * 1.6 : Ge);
    const L = .5 + .5 * Math.sin(this.time * 1.6);
    this.you.opacity.value = .9 * r.marks, this.you.lay([o], 1, i, () => Qi), this.glow.opacity.value = .18 * r.marks, this.glow.lay([o], 1, i, () => Ji * (1 + .08 * L))
  }
  dispose() {
    this.deep.dispose(), this.novas.dispose();
    for (const t of this.owned) t.dispose();
    for (const t of [this.tether, this.you, this.glow]) t.dispose()
  }
}
const Ae = l => U.smoothstep(l, 0, 1);
class Ph {
  constructor() {
    c(this, "on", !1);
    c(this, "out", !0);
    c(this, "t", 1);
    c(this, "z", 0);
    c(this, "inner", new ht);
    c(this, "outer", new ht);
    c(this, "innerScale", 1);
    c(this, "outerScale", 1);
    c(this, "seconds", 2.2);
    c(this, "ratio", 1);
    c(this, "tilt", new Q);
    c(this, "untilt", new Q);
    c(this, "pI", new b);
    c(this, "pA", new b);
    c(this, "cI", new b);
    c(this, "bO", new b);
    c(this, "drift", new b);
    c(this, "q", new Q);
    c(this, "s", new b);
    c(this, "v", new b);
    c(this, "base", new b);
    c(this, "m", new ht);
    c(this, "none", new Q)
  }
  begin(t) {
    this.on = !0, this.out = t.out, this.t = 0, this.seconds = t.seconds ?? 2.2, this.ratio = Math.max(1.001, t.ratio), this.tilt.copy(t.tilt ?? this.none), this.untilt.copy(this.tilt).invert(), this.pI.copy(t.pigeonInner), this.cI.copy(t.centreInner), this.bO.copy(t.bodyOuter), this.pA.copy(t.out ? t.pigeonOuter : t.pigeonInner), this.drift.copy(this.cI).sub(this.pI).applyQuaternion(this.tilt).multiplyScalar(-1 / this.ratio).add(this.bO).sub(t.pigeonOuter), this.set()
  }
  step(t) {
    return this.on ? (this.t = Math.min(1, this.t + t / this.seconds), this.t >= 1 ? (this.on = !1, this.inner.identity(), this.outer.identity(), this.innerScale = this.outerScale = 1, this.z = this.out ? 1 : 0, !0) : (this.set(), !1)) : !1
  }
  set() {
    const t = U.smootherstep(this.t, 0, 1),
      s = this.z = this.out ? t : 1 - t,
      e = Math.pow(this.ratio, -s);
    this.q.copy(this.none).slerp(this.tilt, s), this.base.copy(this.pA).addScaledVector(this.drift, Ae(s)), this.inner.compose(this.base, this.q, this.s.setScalar(e)).multiply(this.m.makeTranslation(-this.pI.x, -this.pI.y, -this.pI.z)), this.innerScale = e, this.v.copy(this.cI).sub(this.pI).applyQuaternion(this.q).multiplyScalar(e).add(this.base), this.q.multiply(this.untilt), this.outer.compose(this.v, this.q, this.s.setScalar(e * this.ratio)).multiply(this.m.makeTranslation(-this.bO.x, -this.bO.y, -this.bO.z)), this.outerScale = e * this.ratio
  }
  get innerPoints() {
    return 1 - Ae(this.z / .5)
  }
  get innerSheet() {
    return 1 - Ae((this.z - .78) / .22)
  }
  get outerAll() {
    return Ae((this.z - .08) / .5)
  }
  get outerBody() {
    return Ae((this.z - .78) / .22)
  }
}
class $h {
  constructor(t, s) {
    c(this, "mesh");
    c(this, "at");
    c(this, "tone");
    c(this, "turn");
    c(this, "v");
    c(this, "state");
    c(this, "next", 0);
    c(this, "right", T(new b(1, 0, 0)));
    c(this, "up", T(new b(0, 1, 0)));
    c(this, "live", 0);
    this.count = t, this.at = new Float32Array(t * 4), this.tone = new Float32Array(t * 4), this.turn = new Float32Array(t), this.v = new Float32Array(t * 3), this.state = new Float32Array(t * 7);
    const e = new Vt(2, 2);
    for (const [m, p, y] of [
        ["fleck", this.at, 4],
        ["tone", this.tone, 4],
        ["turn", this.turn, 1]
      ]) {
      const x = new Ot(p, y);
      x.setUsage(ss), e.setAttribute(m, x)
    }
    const o = new B({
        side: bt
      }),
      i = G("fleck", "vec4"),
      n = G("tone", "vec4"),
      r = G("turn", "float"),
      h = ct.xy.mul(Rt(.62, 1)),
      a = us(r),
      u = zt(r),
      d = Rt(h.x.mul(a).sub(h.y.mul(u)), h.x.mul(u).add(h.y.mul(a))).mul(i.w);
    o.positionNode = i.xyz.add(this.right.mul(d.x)).add(this.up.mul(d.y)), o.colorNode = I(Fe(s(n.xyz, A(0, 1, 0), i.xyz, .6, !1)), n.xyz.mul(n.w), H(.001, n.w));
    const f = rs().sub(.5).mul(2);
    o.opacityNode = H(wt(f.x).add(f.y.mul(f.y).mul(.9)), O(.95)), o.alphaTest = .5, this.mesh = new pt(e, o, t), this.mesh.frustumCulled = !1, this.mesh.visible = !1
  }
  emit(t, s, e) {
    const o = this.next++ % this.count;
    this.at.set([t.x, t.y, t.z, e.size], o * 4), this.tone.set([e.colour.r, e.colour.g, e.colour.b, e.glow ?? 0], o * 4), this.turn[o] = Math.random() * 6.28, this.v.set([s.x, s.y, s.z], o * 3), this.state.set([e.life, e.life, e.size, (Math.random() - .5) * 9, e.drag ?? 1.6, e.fall ?? 3, e.grow ?? 1], o * 7), this.live = Math.max(this.live, e.life)
  }
  burst(t, s, e, o, i) {
    const n = new b;
    for (let r = 0; r < t; r++) n.set(Math.random() - .5, Math.random() * .8 + .1, Math.random() - .5).normalize().multiplyScalar(o * (.35 + Math.random() * .65)).add(e), this.emit(s, n, i(r))
  }
  update(t, s, e) {
    if (this.live -= t, this.mesh.visible = this.live > 0, this.live <= 0) return;
    const o = s.matrixWorld.elements;
    this.right.value.set(o[0], o[1], o[2]), this.up.value.set(o[4], o[5], o[6]);
    const {
      at: i,
      v: n,
      state: r
    } = this;
    for (let h = 0; h < this.count; h++) {
      const a = h * 7;
      if (r[a] <= 0) continue;
      r[a] -= t;
      const u = h * 4,
        d = h * 3;
      if (r[a] <= 0) {
        i[u + 3] = 0;
        continue
      }
      const f = Math.exp(-t * r[a + 4]);
      if (n[d] *= f, n[d + 1] = n[d + 1] * f - r[a + 5] * t, n[d + 2] *= f, i[u] += n[d] * t, i[u + 1] += n[d + 1] * t, i[u + 2] += n[d + 2] * t, r[a + 5] > 0 && i[u + 1] < 30) {
        const p = e(i[u], i[u + 2]) + .06;
        i[u + 1] < p && (i[u + 1] = p, n[d] = n[d + 1] = n[d + 2] = 0, r[a + 3] *= Math.exp(-t * 8))
      }
      this.turn[h] += r[a + 3] * t;
      const m = 1 - r[a] / r[a + 1];
      i[u + 3] = r[a + 2] * (1 + (r[a + 6] - 1) * m) * Math.min(1, r[a] / .35)
    }
    for (const h of ["fleck", "tone", "turn"]) this.mesh.geometry.getAttribute(h).needsUpdate = !0
  }
  dispose() {
    this.mesh.geometry.dispose(), this.mesh.material.dispose()
  }
}
class oi {
  constructor(t) {
    c(this, "mesh");
    c(this, "position");
    c(this, "fade");
    c(this, "points", []);
    c(this, "clock", 0);
    c(this, "laid", 0);
    c(this, "side", new b);
    c(this, "along", new b);
    c(this, "n");
    c(this, "widthScale", 1);
    this.options = t;
    const s = this.n = t.points ?? 48;
    this.position = new Float32Array(s * 2 * 3), this.fade = new Float32Array(s * 2);
    const e = new Float32Array(s * 2),
      o = new Uint16Array((s - 1) * 6);
    for (let m = 0; m < s; m++)
      if (e[m * 2] = -1, e[m * 2 + 1] = 1, m < s - 1) {
        const p = m * 2;
        o.set([p, p + 1, p + 2, p + 1, p + 3, p + 2], m * 6)
      } const i = new es,
      n = new q(this.position, 3),
      r = new q(this.fade, 1);
    n.setUsage(ss), r.setUsage(ss), i.setAttribute("position", n), i.setAttribute("fade", r), i.setAttribute("across", new q(e, 1)), i.setIndex(new q(o, 1));
    const h = new B({
        transparent: !0,
        depthWrite: !1,
        side: bt
      }),
      a = G("fade", "float"),
      u = G("across", "float"),
      d = A(...t.head.toArray()),
      f = A(...t.tail.toArray());
    h.colorNode = I(f, d, a.mul(a).mul(a)), h.opacityNode = a.mul(O(1).sub(u.mul(u))).mul(t.opacity ?? 1), this.mesh = new X(i, h), this.mesh.frustumCulled = !1, this.mesh.visible = !1, this.mesh.renderOrder = 6
  }
  update(t, s, e, o) {
    this.clock += t;
    const {
      points: i,
      n,
      options: r
    } = this;
    for (; i.length && this.clock - i[i.length - 1].born > r.life;) i.pop();
    if (e > 0 || i.length)
      if (!i.length || this.clock - this.laid > 1 / 60) {
        this.laid = this.clock;
        const h = i.length >= n ? i.pop() : {
          at: new b,
          born: 0,
          strength: 0
        };
        h.at.copy(s), h.born = this.clock, h.strength = e, i.unshift(h)
      } else i[0].at.copy(s), i[0].strength = Math.max(i[0].strength, e);
    if (this.mesh.visible = i.length > 1, !!this.mesh.visible) {
      for (let h = 0; h < n; h++) {
        const a = i[Math.min(h, i.length - 1)],
          u = i[Math.max(0, Math.min(h, i.length - 1) - 1)],
          d = i[Math.min(i.length - 1, h + 1)],
          f = Math.min(1, (this.clock - a.born) / r.life);
        this.along.copy(u.at).sub(d.at), this.side.copy(o.position).sub(a.at).cross(this.along).normalize().multiplyScalar((r.width[0] + (r.width[1] - r.width[0]) * f) / 2 * this.widthScale);
        const m = h * 6;
        this.position[m] = a.at.x - this.side.x, this.position[m + 1] = a.at.y - this.side.y, this.position[m + 2] = a.at.z - this.side.z, this.position[m + 3] = a.at.x + this.side.x, this.position[m + 4] = a.at.y + this.side.y, this.position[m + 5] = a.at.z + this.side.z;
        const p = h < i.length ? a.strength * (1 - f) : 0;
        this.fade[h * 2] = this.fade[h * 2 + 1] = p
      }
      this.mesh.geometry.getAttribute("position").needsUpdate = !0, this.mesh.geometry.getAttribute("fade").needsUpdate = !0
    }
  }
  clear() {
    this.points.length = 0, this.mesh.visible = !1
  }
  dispose() {
    this.mesh.geometry.dispose(), this.mesh.material.dispose()
  }
}
const ii = 5.2,
  _h = new b(0, 1, 0),
  Uh = new b,
  Wh = new Q;
class Gh {
  constructor() {
    c(this, "mesh");
    c(this, "heat", T(0));
    c(this, "clock", T(0));
    const t = [];
    for (let h = 0; h <= 28; h++) {
      const a = 1.15 - h / 28 * ii,
        u = a > -.2 ? 1.4 * Math.sqrt(Math.max(0, 1 - ((a + .2) / 1.35) ** 2)) : 1.4 * (1 - ((-.2 - a) / (ii - 1.35)) ** .75);
      t.push(new ye(Math.max(.001, u), a))
    }
    const e = new Wi(t, 28),
      o = new B({
        transparent: !0,
        depthWrite: !1,
        side: bt
      }),
      i = O(1.15).sub(ct.y).div(ii),
      n = Rt(ct.x, ct.z).normalize(),
      r = kt(A(n.x.mul(2.6), n.y.mul(2.6), i.mul(6).sub(this.clock.mul(11)))).mul(.5).add(.5);
    o.colorNode = I(I(A(1.25, .9, .3), A(1.05, .36, .02), ts(i, .35)), A(.75, .05, 0), i), o.opacityNode = I(O(.92), ts(r, 1.5).mul(1.25).min(1), C(.05, .3, i)).mul(ts(O(1).sub(i), 1.2)).mul(this.heat), this.mesh = new X(e, o), this.mesh.frustumCulled = !1, this.mesh.visible = !1, this.mesh.renderOrder = 7
  }
  update(t, s, e, o, i) {
    this.clock.value += t, this.heat.value = o, this.mesh.visible = o > .01, this.mesh.visible && (this.mesh.position.copy(s), this.mesh.quaternion.copy(Wh.setFromUnitVectors(_h, Uh.copy(e).normalize())), this.mesh.scale.setScalar(i * (.9 + o * .25)))
  }
  dispose() {
    this.mesh.geometry.dispose(), this.mesh.material.dispose()
  }
}
const Zt = l => new R(l),
  Ys = Zt("#8794a8"),
  rt = Zt("#a7b3c3"),
  Nt = Zt("#c0cad5"),
  fs = Zt("#6c7a90"),
  Zs = Zt("#23262f"),
  Ro = Zt("#3a3c47"),
  Vh = Zt("#4c5970"),
  Bh = Zt("#8f8498"),
  vs = Zt("#eef1f4"),
  qh = Zt("#2b2b31"),
  Dh = Zt("#f0641a"),
  Hh = Zt("#d76d76"),
  ni = Zt("#19b07c"),
  ai = Zt("#a04fc8"),
  Ha = 0,
  $i = 1,
  Ya = 2;

function Ve(l) {
  let t = l >>> 0;
  return () => {
    t = t + 1831565813 >>> 0;
    let s = t;
    return s = Math.imul(s ^ s >>> 15, s | 1), s ^= s + Math.imul(s ^ s >>> 7, s | 61), ((s ^ s >>> 14) >>> 0) / 4294967296
  }
}
class Be {
  constructor(t = 1, s = 0) {
    c(this, "position", []);
    c(this, "colour", []);
    c(this, "uv", []);
    c(this, "kind", []);
    c(this, "hinge", []);
    c(this, "flex", []);
    c(this, "lean", []);
    c(this, "index", []);
    c(this, "rand");
    this.arm = s, this.rand = Ve(t)
  }
  point(t, s, e, o, i = 0) {
    return this.position.push(...t), this.colour.push(s.r, s.g, s.b), this.uv.push(...e), this.kind.push(o, i, 0, 0), this.hinge.push(t[0], t[2], this.arm, 0), this.flex.push(0, 0, 0, 0), this.lean.push(0, 0, 0, 0), this.position.length / 3 - 1
  }
  sheet(t, s, e) {
    const o = [];
    for (let i = 0; i < t; i++) {
      o.push([]);
      for (let n = 0; n < s; n++) o[i].push(e(i, n))
    }
    for (let i = 0; i + 1 < t; i++)
      for (let n = 0; n + 1 < s; n++) {
        const r = o[i][n],
          h = o[i][n + 1],
          a = o[i + 1][n],
          u = o[i + 1][n + 1];
        this.index.push(r, a, h, h, a, u)
      }
  }
  ball(t, s, e, o = 10, i = 7) {
    this.sheet(i + 1, o + 1, (n, r) => {
      const h = n / i * Math.PI,
        a = r / o * Math.PI * 2;
      return this.point([t[0] + Math.sin(h) * Math.cos(a) * s[0], t[1] + Math.cos(h) * s[1], t[2] + Math.sin(h) * Math.sin(a) * s[2]], e, [0, 0], Ya)
    })
  }
  quill(t, s, e, o, i = {}, n = [0, 0]) {
    const {
      bow: r = .03,
      rise: h = 0,
      lead: a = .5,
      curl: u = 0,
      tip: d = .72,
      point: f = .5,
      base: m = .2,
      camber: p = .11,
      louvre: y = .004,
      rows: x = 10,
      cols: w = 5,
      vary: g = .07,
      soft: M = 0,
      gloss: z = 0,
      hue: k = 0,
      fold: j = 0,
      flick: E = 0,
      bend: S = 0,
      twist: L = 0,
      lean: N = 0
    } = i, F = this.rand(), $ = 1 + (this.rand() - .5) * g, P = x >= 8 ? 2 : 1.6;
    this.sheet(x, w, (V, _) => {
      const D = 1 - (1 - V / (x - 1)) ** P,
        ut = _ / (w - 1) * 2 - 1,
        nt = (D - d) / (1 - d),
        Lt = Math.min(1, m + D * 3.4) * (D < d ? 1 : Math.max(0, 1 - nt * nt) ** f),
        Mt = e * (ut > 0 ? a : 1 - a) * Lt * ut,
        st = t(D * s, Mt - u * D * D * s, h * D - ut * ut * e * p * Lt + ut * y - D * D * r),
        Ft = o(D);
      return this.position.push(st[0], st[1], st[2]), this.colour.push(Ft.r * $, Ft.g * $, Ft.b * $), this.uv.push(ut, D), this.kind.push($i, z, F, M), this.hinge.push(n[0], n[1], this.arm, j), this.flex.push(S, E, e * .5 * L, k), this.lean.push(st[3] ?? 0, st[4] ?? 0, st[5] ?? 0, st.length > 3 ? N : 0), this.position.length / 3 - 1
    })
  }
  feather(t, s, e, o, i, n = {}) {
    const r = Math.sin(s),
      h = -Math.cos(s),
      a = Math.cos(s),
      u = Math.sin(s);
    this.quill((d, f, m) => [t[0] + r * d + a * f, t[1] + m, t[2] + h * d + u * f], e, o, i, n, [t[0], t[2]])
  }
  geometry() {
    const t = new es,
      s = (i, n, r) => t.setAttribute(i, new q(new Float32Array(n), r));
    s("position", this.position, 3), s("color", this.colour, 3), s("uv", this.uv, 2), s("kind", this.kind, 4), s("hinge", this.hinge, 4), s("flex", this.flex, 4), t.setIndex(this.index), t.computeVertexNormals();
    const e = t.getAttribute("normal"),
      o = new b;
    for (let i = 0; i < e.count; i++) {
      const n = this.lean[i * 4 + 3];
      n <= 0 || (o.fromBufferAttribute(e, i).multiplyScalar(1 - n).add({
        x: this.lean[i * 4] * n,
        y: this.lean[i * 4 + 1] * n,
        z: this.lean[i * 4 + 2] * n
      }).normalize(), e.setXYZ(i, o.x, o.y, o.z))
    }
    return t
  }
}
const It = (...l) => t => {
    const s = new R;
    for (let e = 0; e + 1 < l.length; e++) {
      const [o, i] = l[e], [n, r] = l[e + 1];
      if (t <= n || e + 2 === l.length) {
        const h = Math.min(1, Math.max(0, (t - o) / (n - o || 1)));
        return s.copy(i).lerp(r, h * h * (3 - 2 * h))
      }
    }
    return s.copy(l[l.length - 1][1])
  },
  On = [
    [-.44, .035, .012, .012],
    [-.36, .03, .075, .06],
    [-.24, .012, .135, .12],
    [-.1, 0, .18, .165],
    [.04, -.008, .2, .19],
    [.16, 0, .19, .19],
    [.26, .04, .15, .16],
    [.335, .105, .1, .115],
    [.39, .16, .086, .09],
    [.44, .195, .094, .094],
    [.495, .207, .09, .088],
    [.54, .204, .066, .066],
    [.572, .198, .03, .032],
    [.585, .196, .004, .004]
  ];

function Go(l) {
  const t = On.length - 1,
    s = Math.min(t - 1e-6, Math.max(0, l * t)),
    e = Math.floor(s),
    o = s - e,
    i = r => On[Math.min(t, Math.max(0, r))],
    n = [0, 0, 0, 0];
  for (let r = 0; r < 4; r++) {
    const [h, a, u, d] = [i(e - 1)[r], i(e)[r], i(e + 1)[r], i(e + 2)[r]];
    n[r] = .5 * (2 * a + (u - h) * o + (2 * h - 5 * a + 4 * u - d) * o * o + (3 * a - h - 3 * u + d) * o * o * o)
  }
  return n
}
const Ss = (l, t, s) => Math.min(1, Math.max(0, (l - t) / (s - t)));

function as(l, t) {
  const [s, e, o, i] = Go(l), n = Math.cos(t), r = n < 0 ? 1 + .12 * Math.max(0, 1 - Math.abs(s - .1) * 5) : 1;
  return [Math.sin(t) * Math.max(0, o), e + n * Math.max(0, i) * r, s]
}
const on = (l, t) => Math.hypot(l[0] - t[0], l[1] - t[1], l[2] - t[2]),
  Se = (l, t) => on(as(l + .003, t), as(l - .003, t)) / .006,
  Yh = (l, t) => on(as(l, t + .01), as(l, t - .01)) / .02;

function Zh(l, t) {
  const s = as(l, t),
    e = as(Math.min(1, l + .004), t),
    o = as(Math.max(0, l - .004), t),
    i = as(l, t + .02),
    n = as(l, t - .02),
    r = [e[0] - o[0], e[1] - o[1], e[2] - o[2]],
    h = [i[0] - n[0], i[1] - n[1], i[2] - n[2]],
    a = [r[1] * h[2] - r[2] * h[1], r[2] * h[0] - r[0] * h[2], r[0] * h[1] - r[1] * h[0]],
    [u, d] = Go(l),
    f = a[0] * s[0] + a[1] * (s[1] - d) + a[2] * (s[2] - u),
    m = Math.hypot(a[0], a[1], a[2]) * (f < 0 ? -1 : 1) || 1;
  return [a[0] / m, a[1] / m, a[2] / m]
}

function Za(l, t, s, e) {
  e.copy(Ys).lerp(Nt, Math.max(0, -t) * .5);
  const o = Math.max(0, 1 - Math.abs(l + .25) / .1) * Math.max(0, t);
  e.lerp(vs, Math.min(1, o * 1.7)), e.lerp(fs, Ss(l, -.31, -.4) * .8);
  const i = Ss(l, .02, .2) * Ss(l, .34, .22) * Ss(-t, -.5, .5);
  return e.lerp(Bh, i * .7), e.lerp(Vh, Ss(l, .29, .4)), {
    gloss: Ss(l, .17, .25) * Ss(l, .44, .37) * (.65 + .35 * Math.abs(s)),
    hue: Ss(l, .34, .2)
  }
}
const zs = [
  [-.45, .07],
  [-.2, .088],
  [.05, .078],
  [.2, .06],
  [.3, .044],
  [.4, .031],
  [.5, .023],
  [.58, .016]
];

function Xh(l) {
  for (let t = 0; t + 1 < zs.length; t++)
    if (l <= zs[t + 1][0] || t + 2 === zs.length) {
      const s = Ss(l, zs[t][0], zs[t + 1][0]);
      return zs[t][1] + (zs[t + 1][1] - zs[t][1]) * s
    } return zs[0][1]
}
const Kh = [.08, .214, .489];

function Qh(l) {
  const t = Ve(11),
    s = new R,
    e = new R;
  for (let o = .975, i = 0; o > .1; i++) {
    const [n, , r, h] = Go(o), a = Xh(n), u = a * .76, d = Math.max(Se(o, 0), Se(o, Math.PI / 2), Se(o, Math.PI)), f = a * .36 / d;
    {
      const m = Math.PI * 2 * Math.hypot(r, h) * Math.SQRT1_2,
        p = Math.max(8, Math.round(m / (u * .54)));
      for (let y = 0; y < p; y++) {
        const x = (y + i % 2 * .5 + (t() - .5) * .35) / p * Math.PI * 2,
          w = o + (t() - .5) * .4 * f,
          g = (t() - .5) * .4,
          M = Math.cos(g),
          z = Math.sin(g),
          k = Se(w, x),
          j = (P, V, _) => {
            const D = P * M - V * z,
              ut = P * z + V * M;
            let nt = w - D / k;
            nt = w - D / Se((w + nt) / 2, x), nt = Math.min(.985, Math.max(.05, nt));
            const Lt = x + ut / Math.max(.03, Yh(nt, x)),
              Mt = as(nt, Lt),
              st = Zh(nt, Lt);
            return [Mt[0] + st[0] * _, Mt[1] + st[1] * _, Mt[2] + st[2] * _, -st[0], -st[1], -st[2]]
          },
          E = as(w, x);
        if (E[2] > .545 && (Math.hypot(E[0], E[1] - .172) < .036 || Math.hypot(E[0], (E[1] - .2) * 1.5) < .03)) continue;
        let S = a * (.88 + t() * .24);
        for (const P of [1, .6, .3, 0]) {
          S *= P || 0;
          let V = !0;
          for (let _ = 0; _ <= 4 && V; _++) {
            const D = j(S * _ / 4, 0, 0);
            V = on([Math.abs(D[0]), D[1], D[2]], Kh) > .023
          }
          if (V) break
        }
        if (S < a * .15) continue;
        const L = j(S * .7, 0, 0),
          {
            gloss: N,
            hue: F
          } = Za(L[2], Math.cos(x), Math.sin(x), s);
        e.copy(s).multiplyScalar(.72);
        const $ = a > .04;
        l.quill(j, S, u * (.9 + t() * .2), It([0, e], [.55, s], [1, s]), {
          rows: $ ? 7 : 5,
          cols: $ ? 5 : 3,
          base: .5,
          tip: .5,
          point: .42,
          bow: 0,
          rise: S * (.05 + t() * .06) + .001,
          camber: .13,
          louvre: (t() - .5) * .004,
          vary: .09,
          soft: 1,
          gloss: N,
          hue: F,
          lean: .72
        })
      }
    }
    o -= f
  }
}

function Jh() {
  const l = new Be(5),
    t = 56,
    s = 28,
    e = new R;
  l.sheet(t, s + 1, (n, r) => {
    const h = n / (t - 1),
      a = r / s * Math.PI * 2 + Math.PI,
      u = as(h, a);
    return Za(u[2], Math.cos(a), Math.sin(a), e), l.point(u, e.multiplyScalar(.5), [r / s, h], Ha)
  }), Qh(l);
  const o = 7;
  l.sheet(o, 11, (n, r) => {
    const h = n / (o - 1),
      a = r / 10 * Math.PI * 2,
      u = .033 * (1 - h) ** .7;
    return l.point([Math.sin(a) * u, .176 - h * h * .024 + Math.cos(a) * u * .85, .565 + h * .078], qh, [0, 0], Ya)
  }), l.ball([0, .2, .572], [.027, .017, .027], vs, 10, 6);
  const i = Ve(23);
  for (const n of [-1, 1]) {
    l.ball([n * .077, .214, .488], [.016, .024, .024], Nt, 10, 7), l.ball([n * .083, .214, .489], [.014, .019, .019], Dh, 10, 7), l.ball([n * .092, .214, .49], [.008, .0105, .0105], Zs, 8, 6), l.ball([n * .055, -.15, -.17], [.012, .011, .036], Hh, 8, 6), l.ball([n * .055, -.14, -.12], [.018, .024, .03], Nt, 8, 6);
    const r = It([0, Ys], [.7, rt], [1, Nt]);
    for (let h = 0; h < 7; h++) l.feather([n * (.13 - h * .008), .126 - h * .004, .18 - h * .045], n * (.62 - h * .07 + (i() - .5) * .05), .2 + h * .008 + i() * .012, .092, r, {
      bow: .07,
      rows: 9,
      tip: .6,
      louvre: n * .005
    });
    for (let h = 0; h < 6; h++) l.feather([n * (.09 - h * .006), .156 - h * .006, .21 - h * .05], n * (.45 - h * .06 + (i() - .5) * .05), .15 + i() * .012, .086, It([0, Ys], [1, rt]), {
      bow: .06,
      rows: 8,
      tip: .55,
      louvre: n * .005
    });
    for (let h = 0; h < 2; h++)
      for (let a = 0; a < 3; a++) l.feather([n * (.02 + a * .03), -.035 - h * .012, -.22 + h * .07], n * (.06 + a * .12 + (i() - .5) * .04), .28 - h * .07, .085, It([0, Nt], [1, Ys]), {
        bow: -.055 + h * .03,
        rows: 8,
        tip: .55,
        camber: -.1
      })
  }
  for (let n = 0; n < 4; n++) {
    const r = 2.5 - n * .25,
      h = -.31 + n * .05,
      [, a, , u] = Go(.109 + n * .03);
    for (let d = -r; d <= r; d++) l.feather([d * .03, a + u * (1 - d * d * .02) - .004, h], d * .1 + (i() - .5) * .04, .18 - n * .012 + i() * .01, .074, It([0, n > 1 ? vs : Nt], [.5, n > 2 ? vs : Ys], [1, n > 2 ? Nt : fs]), {
      rows: 8,
      tip: .55,
      bow: .05 + n * .012,
      louvre: -Math.sign(d) * .004
    })
  }
  return l.geometry()
}

function t0() {
  const l = new Be(7);
  return l.feather([0, 0, 0], 0, .44, .096, It([0, Ys], [.5, fs], [.68, Zs], [.9, Zs], [1, fs]), {
    bow: .02,
    rows: 13,
    tip: .84,
    point: .42,
    louvre: 0,
    vary: 0
  }), l.geometry()
}

function s0() {
  const l = new Be(9);
  return l.feather([0, 0, .11], 0, .22, .085, It([0, vs], [.35, Nt], [1, Ys]), {
    bow: .025,
    rows: 9,
    base: .3,
    tip: .5,
    soft: .7,
    louvre: 0,
    camber: .16
  }), l.geometry()
}

function Io(l, t) {
  const s = Math.min(1, Math.max(0, t / l.span));
  return {
    x: l.from[0] + (l.to[0] - l.from[0]) * s,
    y: l.from[1] + (l.to[1] - l.from[1]) * s,
    z: l.from[2] + (l.to[2] - l.from[2]) * s,
    r: l.radius[0] + (l.radius[1] - l.radius[0]) * s
  }
}

function Xa(l, t) {
  const o = new R().copy(rt).multiplyScalar(.6);
  l.sheet(12, 8, (i, n) => {
    const r = Io(t, i / 11 * t.span),
      h = n / 7 * Math.PI * 1.15 - .25;
    return l.point([r.x, r.y + Math.cos(h) * r.r * .8 * .8, r.z + Math.sin(h) * r.r * .8], o, [0, 0], Ha)
  })
}

function Po(l, t, s, e, o = {}) {
  const i = o.under ? 1 : -1,
    n = new R;
  e.forEach(({
    round: r,
    length: h,
    count: a,
    colour: u
  }, d) => {
    for (let f = 0; f < a; f++) {
      const m = (f + d % 2 * .5 + s() * .6) / a * t.span,
        p = (y, x, w) => {
          const g = Io(t, m + x),
            M = r + i * y / g.r,
            z = o.under ? M - Math.PI : -M;
          if (z <= 0) return [g.x, g.y + Math.cos(M) * (g.r * .8 + w), g.z + Math.sin(M) * (g.r + w)];
          const k = z * g.r;
          return [g.x, g.y - i * (g.r * .8 + w - k * .14), g.z - k]
        };
      l.quill(p, h * (.9 + s() * .2), t.span / a * (2.3 + s() * .6), It([0, n.copy(u).multiplyScalar(1.35)], [.35, u]), {
        rows: 6,
        cols: 3,
        base: .5,
        tip: .45,
        bow: 0,
        rise: .0025,
        camber: .035,
        louvre: .0015,
        soft: .3,
        vary: .08,
        ...o
      }, [Io(t, m).x, Io(t, m).z])
    }
  })
}
const _i = .36,
  Es = 1.05;

function e0() {
  const l = new Be(31, 1),
    t = Ve(37),
    s = _i,
    e = {
      span: s,
      from: [0, .016, .118],
      to: [s, .016, .104],
      radius: [.024, .02]
    },
    o = a => (t() - .5) * a;
  Xa(l, e);
  const i = It([0, vs], [1, Nt]);
  [{
    z: .03,
    y: -.012,
    length: .16,
    n: 12,
    bow: .014
  }, {
    z: .066,
    y: -.019,
    length: .12,
    n: 12,
    bow: .008
  }, {
    z: .098,
    y: -.024,
    length: .09,
    n: 13,
    bow: .004
  }].forEach((a, u) => {
    for (let d = 0; d < a.n; d++) {
      const f = (d + u % 2 * .5) / a.n;
      l.feather([.004 + f * s, a.y, a.z], .03 + f * .17 + o(.04), a.length * (1 + o(.12)), .066, i, {
        bow: a.bow,
        camber: -.1,
        rows: 7,
        tip: .5,
        base: .45,
        soft: .5,
        fold: Es * (.9 - u * .2)
      })
    }
  }), Po(l, e, t, [{
    round: 2.1,
    length: .07,
    count: 16,
    colour: Nt
  }], {
    under: !0,
    fold: Es * .3
  });
  const n = It([0, rt], [.52, rt], [.63, Zs], [.82, Zs], [.93, fs], [1, Nt]);
  for (let a = 0; a < 12; a++) {
    const u = a / 11;
    l.feather([.012 + u * s, -a * .0011, 0], .02 + u * .17 + o(.012), (.3 + u * .035) * (1 + o(.03)), .072, n, {
      lead: .42,
      rows: 12,
      tip: .8,
      point: .42,
      fold: Es,
      bend: .02 + u * .015,
      twist: .25,
      vary: .04
    })
  }
  for (let a = 0; a < 3; a++) l.feather([0 + a * .03, .012 + (2 - a) * .004, .03], -.2 + a * .1, .27 + a * .012, .095, It([0, rt], [.55, rt], [.7, Ro], [.88, Ro], [1, fs]), {
    rows: 11,
    tip: .66,
    fold: Es
  });
  const r = It([0, rt], [.5, rt], [.66, Zs], [1, Zs]);
  for (let a = 0; a < 13; a++) {
    const u = a / 12;
    l.feather([.006 + u * s, .016 - a * 6e-4, .045], .03 + u * .18 + o(.02), .165 * (1 + o(.05)), .064, r, {
      bow: .02,
      lead: .45,
      rows: 9,
      tip: .66,
      fold: Es,
      vary: .04
    })
  }
  const h = It([0, rt], [1, Nt]);
  for (let a = 0; a < 13; a++) {
    const u = a / 12;
    l.feather([.012 + u * (s - .012), .025 - a * 4e-4, .08], .05 + u * .16 + o(.04), .112 * (1 + o(.08)), .06, h, {
      bow: .02,
      rows: 8,
      tip: .55,
      base: .4,
      fold: Es * .9
    })
  }
  for (let a = 0; a < 4; a++) {
    const u = 14 + a;
    for (let d = 0; d < u; d++) {
      const f = (d + a % 2 * .5 + t() * .25) / u;
      l.feather([f * s, .031 + a * .002, .097 + a * .011 - f * .012], .08 + f * .13 + o(.08), (.082 - a * .011) * (1 + o(.12)), .056 - a * .004, It([0, fs], [.4, rt], [1, a ? rt : Nt]), {
        bow: .024 - a * .004,
        rows: 7,
        tip: .5,
        base: .45,
        soft: .45,
        vary: .1,
        fold: Es * (.75 - a * .12)
      })
    }
  }
  return Po(l, e, t, [{
    round: .5,
    length: .05,
    count: 18,
    colour: rt
  }, {
    round: 1.05,
    length: .048,
    count: 20,
    colour: rt
  }, {
    round: 1.6,
    length: .045,
    count: 20,
    colour: rt
  }, {
    round: 2.15,
    length: .045,
    count: 20,
    colour: rt
  }, {
    round: 2.7,
    length: .045,
    count: 20,
    colour: Nt
  }], {
    fold: Es * .25
  }), l.geometry()
}
const o0 = (l, t) => 1.3 + t * .15 - l;

function i0() {
  const l = new Be(41),
    t = Ve(43),
    s = {
      span: .2,
      from: [0, .016, .104],
      to: [.19, .01, .15],
      radius: [.02, .008]
    },
    e = h => (t() - .5) * h,
    o = (h, a, u = 1) => ({
      fold: o0(h, a) * u,
      flick: 1.3
    });
  Xa(l, s);
  const i = It([0, vs], [.6, Nt], [1, rt]);
  [{
    z: .03,
    y: -.03,
    length: .15,
    n: 9,
    bow: .012
  }, {
    z: .07,
    y: -.034,
    length: .1,
    n: 8,
    bow: .006
  }].forEach((h, a) => {
    for (let u = 0; u < h.n; u++) {
      const d = (u + a * .5) / h.n,
        f = .24 + d * 1 + e(.05);
      l.feather([.004 + d * .17, h.y - d * .01, h.z + d * .05], f, h.length * (1 + e(.1)), .06, i, {
        bow: h.bow,
        camber: -.1,
        rows: 7,
        tip: .5,
        base: .45,
        soft: .5,
        ...o(f, d, .9 - a * .2)
      })
    }
  }), Po(l, s, t, [{
    round: 2.1,
    length: .06,
    count: 10,
    colour: Nt
  }], {
    under: !0
  });
  const n = It([0, rt], [.3, rt], [.62, fs], [1, Ro]);
  for (let h = 0; h < 10; h++) {
    const a = h / 9,
      u = .2 + a * 1.1 + e(.012);
    l.feather([.01 + a * .17, -.014 - h * .0012, 0 + a * .06], u, .33 + .21 * Math.sin(Math.min(1, a * 1.25) * Math.PI * .62) - Math.max(0, a - .85) * .2, .08 - a * .018, n, {
      bow: .035,
      lead: .36 - a * .12,
      curl: .05,
      rows: 14,
      tip: .74,
      point: .56,
      vary: .04,
      bend: .05 + a * .07,
      twist: .6 + a * .4,
      ...o(u, a)
    })
  }
  const r = It([0, rt], [.55, fs], [1, Ro]);
  for (let h = 0; h < 9; h++) {
    const a = h / 8,
      u = .24 + a * 1.05 + e(.02);
    l.feather([.006 + a * .17, .004 - h * 8e-4, .04 + a * .045], u, .155 * (1 + e(.05)), .06, r, {
      bow: .02,
      lead: .4,
      rows: 9,
      tip: .6,
      point: .6,
      ...o(u, a)
    })
  }
  for (let h = 0; h < 7; h++) {
    const a = h / 6,
      u = .4 + a * .9 + e(.05);
    l.feather([a * .165, .02 - h * 5e-4, .08 + a * .035], u, .08 * (1 + e(.1)), .056, It([0, fs], [1, rt]), {
      rows: 7,
      tip: .5,
      base: .4,
      soft: .4,
      ...o(u, a, .8)
    })
  }
  for (let h = 0; h < 3; h++) l.feather([.005 + h * .012, .03 - h * .003, .1], 1 + h * .1, .11 - h * .015, .045, It([0, rt], [1, fs]), {
    bow: .01,
    lead: .35,
    rows: 8,
    point: .6,
    fold: .3,
    flick: 1.3
  });
  return Po(l, s, t, [{
    round: .5,
    length: .05,
    count: 10,
    colour: rt
  }, {
    round: 1.1,
    length: .045,
    count: 11,
    colour: rt
  }, {
    round: 1.7,
    length: .04,
    count: 11,
    colour: rt
  }, {
    round: 2.3,
    length: .04,
    count: 11,
    colour: rt
  }], {}), l.geometry()
}
class Ka {
  constructor() {
    c(this, "group", new Et);
    c(this, "sun", T(new b(0, 1, 0)));
    c(this, "sunColour", T(new b(1, 1, 1)));
    c(this, "material");
    c(this, "loose");
    c(this, "fold", T(0));
    c(this, "reach", T(1));
    c(this, "flick", T(0));
    c(this, "load", T(0));
    c(this, "part", T(0));
    c(this, "wings", []);
    c(this, "tipAt", new b);
    c(this, "tail", []);
    c(this, "owned", []);
    const t = this.plumage();
    this.material = t;
    const s = Jh(),
      e = e0(),
      o = i0(),
      i = t0();
    this.loose = s0(), this.owned.push(t, s, e, o, i, this.loose);
    const n = o.getAttribute("position");
    for (let h = 0; h < n.count; h++) n.getX(h) > this.tipAt.x && this.tipAt.fromBufferAttribute(n, h);
    this.tipAt.multiplyScalar(.94), this.group.add(new X(s, t));
    for (const h of [1, -1]) {
      const a = new Et;
      a.scale.x = h;
      const u = new Et;
      u.position.set(.135, .085, .06), u.rotation.order = "YZX", u.add(new X(e, t));
      const d = new Et;
      d.position.set(_i, 0, 0), d.rotation.order = "YZX", d.add(new X(o, t)), u.add(d), a.add(u), this.group.add(a), this.wings.push({
        arm: u,
        hand: d
      })
    }
    const r = new Et;
    r.position.set(0, .046, -.3);
    for (let h = 0; h < 12; h++) {
      const a = new X(i, t);
      a.position.set((h - 5.5) * .011, -Math.abs(h - 5.5) * .0045, 0), r.add(a), this.tail.push(a)
    }
    this.group.add(r), this.group.rotation.order = "YXZ"
  }
  plumage() {
    const t = new dr({
        metalness: 0,
        side: bt,
        sheen: 1,
        sheenRoughness: .5,
        sheenColor: new R("#aab8cc").multiplyScalar(.3),
        alphaTest: .5,
        alphaToCoverage: !0
      }),
      s = G("color", "vec3"),
      e = G("uv", "vec2"),
      o = G("kind", "vec4"),
      i = G("hinge", "vec4"),
      n = G("flex", "vec4"),
      r = O(1).sub(qt(wt(o.x.sub($i)), 0, 1)),
      h = qt(o.x.sub($i), 0, 1),
      a = o.z,
      u = o.w;
    t.positionNode = mr(() => {
      const Mt = i.w.mul(qt(this.fold.add(n.y.mul(this.flick)), 0, 1)),
        st = us(Mt),
        Ft = zt(Mt),
        Bt = ji.xz.sub(i.xy),
        Pt = ln.toVar();
      return ln.assign(A(Pt.x.mul(st).sub(Pt.z.mul(Ft)), Pt.y, Pt.x.mul(Ft).add(Pt.z.mul(st)))), A(Bt.x.mul(st).sub(Bt.y.mul(Ft)).add(i.x.mul(I(O(1), this.reach, i.z))), ji.y.add(n.x.mul(e.y).mul(e.y).mul(this.load)).add(e.x.mul(n.z).mul(this.part)), Bt.x.mul(Ft).add(Bt.y.mul(st)).add(i.y))
    })();
    const d = wt(e.x),
      f = e.y,
      m = f.mul(150).sub(d.mul(22)).add(a.mul(40)),
      p = zt(m).mul(O(1).sub(C(.7, 2.2, Ra(m)))),
      y = I(.05, .012, f),
      x = O(1).sub(C(y, y.add(.04), d)).mul(O(1).sub(C(.8, .97, f))).mul(O(1).sub(u.mul(.65))),
      w = ts(O(1).sub(qt(wt(Jt(fr, pr)), 0, 1)), 1.2),
      g = I(A(ni.r, ni.g, ni.b), A(ai.r, ai.g, ai.b), qt(n.w.mul(.75).add(w.mul(1.3)).add(a.sub(.5).mul(.45)).sub(.12), 0, 1)).mul(w.mul(1.05).add(.6)),
      z = I(s, g, o.y.mul(C(.1, .55, f)).mul(.92)).mul(p.mul(.055).add(1)).mul(I(1, .9, C(0, .4, e.x))).mul(O(1).sub(C(.55, 1, d).mul(.22))).mul(C(0, .28, f).mul(.36).add(.64)).mul(u.mul(C(.72, 1, St(d, f))).mul(.1).add(1)),
      k = I(z, z.mul(.5), x.mul(.7)),
      j = I(I(A(Nt.r, Nt.g, Nt.b).mul(p.mul(.04).add(.66)), k, .5), A(vs.r, vs.g, vs.b), x.mul(.45)),
      E = I(k, j, yr.mul(.5).add(.5)),
      S = I(s, E, r);
    t.colorNode = S;
    const L = f.mul(a.mul(5).add(7)).sub(d.mul(.9)).add(a.mul(31)).add(H(0, e.x).mul(57)),
      N = Qs(L),
      F = Hs(zt(N.mul(12.9898).add(a.mul(78.233))).mul(43758.5)),
      $ = H(.9, F).mul(C(.2, .3, f)).mul(O(1).sub(u)),
      P = wt(Hs(L).sub(.5)).sub(d.sub(F.sub(.9).mul(3.5).add(.5)).max(0).mul(.28)),
      V = f.mul(a.mul(8).add(16)).sub(d.mul(1.5)),
      _ = wt(Hs(V).sub(.5)).mul(2).mul(Hs(zt(Qs(V).add(a.mul(91)).mul(12.9898)).mul(43758.5)).mul(.7).add(.3)),
      D = O(1).sub(u.mul(_).mul(.2)).sub(d),
      ut = wr(I(O(1), P, $), I(O(1), D, H(.01, u)));
    t.opacityNode = I(O(1), qt(ut.mul(6).add(.5), 0, 1), r), t.roughnessNode = I(I(O(.72), O(.36), o.y), O(.22), h);
    const nt = gt(xt.sub(Dt)),
      Lt = ts(qt(Jt(nt, this.sun), 0, 1), 2.5);
    return t.emissiveNode = S.mul(this.sunColour).mul(Lt).mul(r.mul(.3)).mul(O(1).sub(u.mul(.8))), t
  }
  pose({
    phase: t,
    beat: s,
    tuck: e,
    fan: o,
    askew: i = 0
  }) {
    const n = 1 - e,
      r = Math.max(0, Math.cos(t)) * s * n,
      h = r * .35,
      a = 1 - e * .42 - r * .1;
    this.wings.forEach(({
      arm: d,
      hand: f
    }, m) => {
      const p = t + m * i;
      d.rotation.z = .2 * n + Math.sin(p) * .85 * s * n + e * .12, f.rotation.z = -.1 * n + Math.sin(p - 1.1) * .7 * s * n - e * .14, d.rotation.y = e * 1.25, f.rotation.y = e * .3 + h, f.position.x = _i * a
    }), this.fold.value = e, this.reach.value = a, this.flick.value = h, this.load.value = n * (.3 - Math.cos(t) * s), this.part.value = .25 + r * 1.6;
    const u = .03 + o * .085;
    this.tail.forEach((d, f) => {
      d.rotation.y = -(f - 5.5) * u, d.rotation.z = (f - 5.5) * .035
    })
  }
  tip(t, s) {
    return this.wings[t].hand.localToWorld(s.copy(this.tipAt))
  }
  dispose() {
    for (const t of this.owned) t.dispose()
  }
}
const ri = [
    [-2.4, .4, -1.6],
    [2.8, .7, -2.9],
    [-4.6, 1.1, -4.6],
    [4.9, -.1, -1.2]
  ],
  n0 = 1.4,
  a0 = 3.2,
  r0 = 5,
  h0 = 8;
class l0 {
  constructor(t, s, e, o) {
    c(this, "birds", []);
    c(this, "state", "away");
    c(this, "t", 0);
    c(this, "inCloud", 0);
    c(this, "rest", 0);
    c(this, "yawBefore", 0);
    this.base = o;
    for (let i = 0; i < Math.min(s, ri.length); i++) {
      const n = new Ka;
      n.group.visible = !1, n.group.scale.setScalar(e * (.92 + i * 37 % 10 / 60)), t.add(n.group), this.birds.push({
        pigeon: n,
        slot: ri[i],
        phase: i * 1.7,
        rate: 11.5 + i * .6,
        at: new b,
        v: new b,
        yaw: 0,
        roll: 0,
        way: ri[i][0] > 0 ? 1 : -1
      })
    }
  }
  light(t, s) {
    for (const e of this.birds) e.pigeon.sun.value.copy(t), e.pigeon.sunColour.value.copy(s)
  }
  update(t, s) {
    if (!this.birds.length) return;
    const e = Math.sin(s.yaw),
      o = Math.cos(s.yaw),
      i = t > 0 ? (s.yaw - this.yawBefore) / t : 0;
    this.yawBefore = s.yaw, this.t += t, this.rest -= t;
    const n = s.y > this.base + 2.5 && s.y < 120 && s.heap <= 0;
    if (this.inCloud = n ? this.inCloud + t : 0, this.state === "away" && this.inCloud > n0 && this.rest <= 0) this.state = "with", this.t = 0;
    else if (this.state === "with" && (s.y < this.base - 1 || s.y > 120 || s.heap > 0)) {
      this.state = "going", this.t = 0;
      for (const h of this.birds) h.v.set(s.vx, Math.max(1.5, s.vy * .2 + 2), s.vz), h.yaw = s.yaw
    } else if (this.state === "going" && this.t > r0) {
      this.state = "away", this.rest = h0;
      for (const h of this.birds) h.pigeon.group.visible = !1
    }
    if (this.state === "away") return;
    const r = U.clamp(-i * 1.3, -1, 1);
    for (const h of this.birds) {
      const a = h.pigeon.group;
      if (a.visible = !0, this.state === "with") {
        const u = U.smootherstep(this.t / a0, 0, 1),
          [d, f, m] = h.slot,
          p = Math.sin(this.t * .7 + h.phase) * .35,
          y = d * (1 + (1 - u) * 3) + p,
          x = f + (1 - u) * 4 + Math.sin(this.t * 1.1 + h.phase) * .2,
          w = m - (1 - u) * 16;
        h.at.set(s.x + o * y + e * w, s.y + .22 + x, s.z - e * y + o * w), h.yaw = s.yaw - h.way * (1 - u) * .35, h.roll += (r - h.roll) * (1 - Math.exp(-t * 4));
        const g = 1 - u;
        h.phase += t * h.rate * (1 + g * .5), a.position.copy(h.at), a.rotation.set(-Math.atan2(s.vy, Math.hypot(s.vx, s.vz)) * .6, h.yaw, h.roll), h.pigeon.pose({
          phase: h.phase,
          beat: .55 + g * .45,
          tuck: 0,
          fan: .5
        })
      } else {
        h.yaw += h.way * .5 * t;
        const u = Math.hypot(h.v.x, h.v.z);
        h.v.x = Math.sin(h.yaw) * u, h.v.z = Math.cos(h.yaw) * u, h.at.addScaledVector(h.v, t), h.roll += (h.way * .6 - h.roll) * (1 - Math.exp(-t * 3)), h.phase += t * h.rate * 1.4, a.position.copy(h.at), a.rotation.set(-.35, h.yaw, h.roll), h.pigeon.pose({
          phase: h.phase,
          beat: 1,
          tuck: 0,
          fan: .8
        })
      }
    }
  }
  dispose() {
    for (const t of this.birds) t.pigeon.group.removeFromParent(), t.pigeon.dispose()
  }
}
const jn = 200,
  En = 180,
  c0 = 13,
  u0 = 9;

function d0() {
  const l = [],
    t = [],
    s = [],
    e = (r, h) => {
      const a = r.index ? r.toNonIndexed() : r;
      a.computeVertexNormals(), l.push(...a.getAttribute("position").array), t.push(...a.getAttribute("normal").array);
      for (let u = 0; u < a.getAttribute("position").count; u++) s.push(h);
      a !== r && a.dispose(), r.dispose()
    },
    o = (r, h, a, u) => {
      const d = new bs(1, a),
        f = d.getAttribute("position"),
        m = new b;
      for (let p = 0; p < f.count; p++) {
        m.fromBufferAttribute(f, p);
        const y = Math.sin(m.x * 5.3 + m.y * 2.9 + u) * Math.sin(m.y * 4.7 + m.z * 3.9 + u * 1.7) * Math.sin(m.z * 5.9 + m.x * 2.3) * .17 + Math.sin(m.x * 13 + u) * Math.sin(m.y * 12 + m.z * 11) * .05;
        m.multiplyScalar(1 + y), f.setXYZ(p, m.x * h[0] + r[0], m.y * h[1] + r[1], m.z * h[2] + r[2])
      }
      e(d, 0)
    },
    i = (r, h, a = [0, 0, 0]) => {
      r.applyMatrix4(new ht().compose(new b(...h), new Q().setFromEuler(new Rs(...a)), new b(1, 1, 1))), e(r, 1)
    };
  o([0, .84, -.02], [.5, .45, .76], 3, .4), o([0, 1.14, .66], [.19, .15, .19], 1, 2.2), o([0, .88, -.8], [.13, .13, .12], 1, 4.1), i(new bs(1, 2).scale(.15, .165, .27), [0, .98, .88], [.5, 0, 0]);
  for (const r of [-1, 1]) {
    i(new bs(1, 1).scale(.115, .03, .06), [r * .22, 1.06, .74], [0, 0, r * -.5]);
    for (const h of [-1, 1]) i(new tt(.055, .042, .56, 6), [r * .23, .28, h * .42 - .03])
  }
  const n = new es;
  return n.setAttribute("position", new q(new Float32Array(l), 3)), n.setAttribute("normal", new q(new Float32Array(t), 3)), n.setAttribute("part", new q(new Float32Array(s), 1)), n
}

function Qa(l, t) {
  const s = d0(),
    e = new Float32Array(t * 2),
    o = new Ot(e, 2);
  o.setUsage(ss), s.setAttribute("own", o);
  const i = new B,
    n = G("part", "float"),
    r = G("own", "vec2"),
    h = I(A(.86, .82, .72), A(.97, .95, .9), r.x),
    a = I(h, A(.085, .075, .07), r.y),
    u = I(A(.13, .11, .1), A(.03, .03, .03), r.y),
    d = ct,
    f = kt(d.mul(11)).mul(.5).add(.5),
    m = C(.3, 1.05, d.y),
    p = I(a.mul(f.mul(.35).add(.72)).mul(m.mul(.55).add(.45)), u, n),
    y = A(kt(d.mul(15).add(3)), kt(d.mul(15).add(17)), kt(d.mul(15).add(29))).mul(O(1).sub(n).mul(.6));
  i.colorNode = l(p, gt(ls.add(y).add(A(0, .2, 0))), xt, I(.4, 0, n));
  const x = new pt(s, i, t);
  return x.frustumCulled = !1, {
    mesh: x,
    own: e
  }
}
const Ln = (l, t) => (l + 32768) * 65536 + (t + 32768),
  Cn = new b,
  Fn = new Q,
  Rn = new b,
  m0 = new b(0, 1, 0),
  f0 = new ht;
class p0 {
  constructor(t) {
    c(this, "mesh");
    c(this, "onStart", () => {});
    c(this, "own");
    c(this, "all", new Map);
    c(this, "scanned", [NaN, NaN]);
    c(this, "round", 0);
    const s = Qa(t, En);
    this.mesh = s.mesh, this.own = s.own, this.mesh.count = 0
  }
  scan(t) {
    const s = Math.round(t.x / ds),
      e = Math.round(t.z / ds);
    if (s === this.scanned[0] && e === this.scanned[1]) return;
    this.scanned = [s, e], this.round++;
    const o = Math.ceil(jn / ds);
    for (let i = e - o; i <= e + o; i++)
      for (let n = s - o; n <= s + o; n++) {
        const r = Ln(n, i),
          h = this.all.get(r);
        if (h) {
          h.seen = this.round;
          continue
        }
        const a = qi(n, i);
        a && this.all.set(r, {
          sheep: a,
          hop: 0,
          hopV: 0,
          squash: 0,
          squashV: 0,
          wait: 0,
          yaw: a.turn * Math.PI * 2,
          started: !1,
          seen: this.round
        })
      }
    for (const [i, n] of this.all) n.seen !== this.round && this.all.delete(i)
  }
  reset() {
    this.all.clear(), this.scanned = [NaN, NaN]
  }
  spring(t) {
    const s = this.all.get(Ln(t.i, t.j));
    s && (s.squashV += 15)
  }
  update(t, s, e, o) {
    if (this.mesh.visible = o > 0, !this.mesh.visible) return;
    this.scan(s);
    let i = 0;
    for (const n of this.all.values()) {
      if (i >= En) break;
      const r = n.sheep,
        h = r.x - e.x,
        a = r.z - e.z,
        d = Math.hypot(h, a) < c0 && e.y - r.y < u0;
      if (d && !n.started && this.onStart(r), n.started = d, n.wait -= t, d) {
        n.hop <= 0 && n.wait <= 0 && (n.hopV = 3.6 + Math.random() * 2.6, n.wait = .3 + Math.random() * .5);
        const p = (Math.atan2(h, a) - n.yaw + Math.PI * 3) % (Math.PI * 2) - Math.PI;
        n.yaw += p * (1 - Math.exp(-t * 5))
      }(n.hop > 0 || n.hopV > 0) && (n.hop += n.hopV * t, n.hopV -= 20 * t, n.hop <= 0 && (n.hop = 0, n.hopV = 0)), n.squashV += (-n.squash * 240 - n.squashV * 13) * t, n.squash = Math.min(1, Math.max(-.5, n.squash + n.squashV * t));
      const f = Math.min(1, Math.max(0, (1 - Math.hypot(r.x - s.x, r.z - s.z) / jn) / .1)) * o;
      f <= 0 || (Cn.set(r.x, r.y - .06 + n.hop, r.z), Fn.setFromAxisAngle(m0, n.yaw), Rn.set(1 + n.squash * .3, 1 - n.squash * .5 + n.hopV * .012, 1 + n.squash * .3).multiplyScalar(r.size * f), this.own[i * 2] = r.dice, this.own[i * 2 + 1] = r.black ? 1 : 0, this.mesh.setMatrixAt(i++, f0.compose(Cn, Fn, Rn)))
    }
    this.mesh.count = i, this.mesh.instanceMatrix.needsUpdate = !0, this.mesh.geometry.getAttribute("own").needsUpdate = !0
  }
  dispose() {
    this.mesh.geometry.dispose(), this.mesh.material.dispose()
  }
}
const Pn = 26;

function y0(l, t) {
  const s = new B({
      transparent: !0,
      depthWrite: !1
    }),
    e = gt(xt.sub(Dt)),
    o = ts(O(1).sub(wt(Jt(ls, e))), 2.4),
    i = ts(Jt(Wo(e, ls), l).max(0), 50);
  return s.colorNode = A(.82, .92, 1).mul(o.mul(.9).add(.25)).add(i.mul(4)), s.opacityNode = o.mul(.75).add(.07).add(i).mul(t), s
}
const w0 = () => T(new b(0, 1, 0)),
  g0 = () => T(0);
class x0 {
  constructor(t) {
    c(this, "helmet", new Et);
    c(this, "group", new Et);
    c(this, "sun", w0());
    c(this, "amount", g0());
    c(this, "satellite", new Et);
    c(this, "lamp");
    c(this, "sheep");
    c(this, "bowl");
    c(this, "adrift", new Et);
    c(this, "owned", []);
    c(this, "armed", !1);
    c(this, "top", new b);
    c(this, "way", new b(0, 0, 1));
    c(this, "things", []);
    c(this, "clock", 0);
    c(this, "tmp", new b);
    const s = new ge(1, 28, 20),
      e = y0(this.sun, this.amount);
    this.owned.push(s, e);
    {
      const o = new X(s, e);
      o.scale.setScalar(.2), o.position.set(0, .2, .49);
      const i = new gr(.115, .02, 8, 24),
        n = new oo({
          color: new R("#c9ccd4"),
          metalness: .6,
          roughness: .35
        }),
        r = new X(i, n);
      r.position.set(0, .13, .36), r.rotation.x = .55, this.owned.push(i, n), this.helmet.add(o, r), this.helmet.visible = !1
    } {
      const o = new oo({
          color: new R("#d9a441"),
          metalness: .75,
          roughness: .42
        }),
        i = new oo({
          color: new R("#1a3fa8"),
          metalness: .35,
          roughness: .3
        }),
        n = new oo({
          color: new R("#e8e8ea"),
          metalness: .1,
          roughness: .6
        });
      this.lamp = new B({
        color: new R(6, .3, .15)
      });
      const r = new ot(1, 1, 1),
        h = new tt(1, 1, 1, 8),
        a = new X(r, o);
      a.scale.set(.8, .8, 1.15);
      const u = new X(h, n);
      u.scale.set(.035, 3.6, .035), u.rotation.z = Math.PI / 2;
      const d = new X(s, n);
      d.scale.set(.42, .42, .14), d.position.set(0, 0, .66);
      const f = new X(h, n);
      f.scale.set(.02, .7, .02), f.position.set(.2, .7, -.3);
      const m = new X(s, this.lamp);
      m.scale.setScalar(.07), m.position.set(.2, 1.07, -.3), this.satellite.add(a, u, d, f, m);
      for (const p of [-1, 1]) {
        const y = new X(r, i);
        y.scale.set(1.25, .03, .7), y.position.set(p * 1.2, 0, 0), this.satellite.add(y)
      }
      this.owned.push(o, i, n, this.lamp, r, h)
    } {
      const o = Qa(t, 1);
      this.sheep = o.mesh, o.own.set([.7, 0]), this.bowl = new X(s, e), this.bowl.scale.setScalar(.42), this.bowl.position.set(0, 1.05, .78), this.sheep.position.set(0, -.84, 0), this.bowl.position.y -= .84, this.adrift.add(this.sheep, this.bowl), this.adrift.scale.setScalar(1.6)
    }
    this.group.add(this.satellite, this.adrift), this.group.visible = !1, this.things = [{
      it: this.satellite,
      off: new b,
      v: new b,
      spin: new b(.1, .25, .05),
      hit: 0
    }, {
      it: this.adrift,
      off: new b,
      v: new b,
      spin: new b(.3, .2, .25),
      hit: 0
    }]
  }
  arm() {
    this.armed = !0;
    const [t, s] = this.things;
    t.off.set(3.2, -12, 16), t.v.set(-.5, 0, 0), t.spin.set(.1, .25, .05), s.off.set(-5.5, -17, -18), s.v.set(.3, .2, 0), s.spin.set(.3, .2, .25);
    for (const e of this.things) e.hit = 0
  }
  update(t, s, e) {
    this.clock += t, this.amount.value = Math.min(1, e * 2.5);
    const o = Math.min(1, e * 4);
    if (this.helmet.visible = o > .01, this.helmet.scale.setScalar(o < 1 ? o * (1.25 - .25 * o) : 1), !this.armed || e <= .02) return e <= .02 && s.vy < 0 && (this.armed = !1), this.group.visible = !1, null;
    if (this.group.visible = !0, s.vy > 14) {
      const n = s.vy / Pn;
      this.top.set(s.x + s.vx * n, s.y + s.vy * s.vy / (2 * Pn), s.z + s.vz * n);
      const r = Math.hypot(s.vx, s.vz) || 1;
      this.way.set(s.vx / r, 0, s.vz / r)
    }
    this.lamp.color.setRGB(6, .3, .15).multiplyScalar(this.clock % 1.4 < .18 ? 1 : .04);
    let i = null;
    return this.things.forEach((n, r) => {
      n.off.addScaledVector(n.v, t), n.it.position.copy(this.top).addScaledVector(this.way, n.off.z).addScaledVector(this.tmp.set(-this.way.z, 0, this.way.x), n.off.x), n.it.position.y += n.off.y, n.it.rotation.x += n.spin.x * t, n.it.rotation.y += n.spin.y * t, n.it.rotation.z += n.spin.z * t, n.hit -= t;
      const h = r === 0 ? 1.9 : 2.1,
        a = this.tmp.set(s.x, s.y + .2, s.z).sub(n.it.position);
      if (n.hit <= 0 && a.length() < h) {
        n.hit = 1.5, a.normalize();
        const u = this.way.x * -a.x + this.way.z * -a.z;
        n.v.set(-(-this.way.z * a.x + this.way.x * a.z) * 5, -a.y * 5 + 1, u * 5 + 3), n.spin.set(2.5 + Math.random() * 2, 1.5 + Math.random() * 2, 2), i = r === 0 ? "satellite" : "sheep"
      }
    }), i
  }
  where(t, s) {
    return s.copy(this.things[t === "satellite" ? 0 : 1].it.position)
  }
  dispose() {
    for (const t of this.owned) t.dispose();
    this.sheep.geometry.dispose(), this.sheep.material.dispose()
  }
}
const lt = {
  wood: 0,
  cloth: 1,
  straw: 2,
  hat: 3,
  metal: 4,
  blade: 5
};

function Gt(l, t, s, e = [0, 0, 0], o = [0, 0, 0]) {
  t.applyMatrix4(new ht().compose(new b(...e), new Q().setFromEuler(new Rs(...o)), new b(1, 1, 1)));
  const i = t.index ? t.toNonIndexed() : t;
  i.computeVertexNormals(), l.position.push(...i.getAttribute("position").array), l.normal.push(...i.getAttribute("normal").array);
  for (let n = 0; n < i.getAttribute("position").count; n++) l.part.push(s);
  i !== t && i.dispose(), t.dispose()
}

function fe(l, t, s, e, o) {
  const i = new b(...t),
    n = new b(...s).sub(i),
    r = new tt(e, e, n.length(), 5);
  r.applyQuaternion(new Q().setFromUnitVectors(new b(0, 1, 0), n.clone().normalize()));
  const h = i.addScaledVector(n, .5);
  Gt(l, r, o, [h.x, h.y, h.z])
}

function qe(l, t) {
  const s = new es;
  s.setAttribute("position", new q(new Float32Array(l.position), 3)), s.setAttribute("normal", new q(new Float32Array(l.normal), 3)), s.setAttribute("part", new q(new Float32Array(l.part), 1));
  const e = new Ot(new Float32Array(t), 1);
  return e.setUsage(ss), s.setAttribute("own", e), s
}

function b0(l) {
  const t = {
    position: [],
    normal: [],
    part: []
  };
  return Gt(t, new tt(.07, .09, 2.9, 6), lt.wood, [0, 1.45, 0]), Gt(t, new ot(.62, .8, .3), lt.cloth, [0, 2.05, 0]), Gt(t, new tt(.3, .12, .3, 7), lt.straw, [0, 1.55, 0]), Gt(t, new bs(.24, 1), lt.straw, [0, 2.72, 0]), Gt(t, new tt(.42, .42, .03, 12), lt.hat, [0, 2.9, 0]), Gt(t, new tt(.17, .2, .25, 10), lt.hat, [0, 3.02, 0]), qe(t, l)
}

function M0(l) {
  const t = {
    position: [],
    normal: [],
    part: []
  };
  return Gt(t, new ot(.75, .2, .2), lt.cloth, [.38, 0, 0]), Gt(t, new tt(.03, .12, .2, 6), lt.straw, [.84, 0, 0], [0, 0, Math.PI / 2]), qe(t, l)
}

function v0(l) {
  const t = {
      position: [],
      normal: [],
      part: []
    },
    s = 9,
    e = o => {
      const i = 1.2 - .95 * o / s;
      return [
        [-i, -i],
        [i, -i],
        [i, i],
        [-i, i]
      ]
    };
  for (let o = 0; o < 4; o++) {
    const [i, n] = e(0)[o], [r, h] = e(s)[o];
    fe(t, [i, 0, n], [r, s, h], .06, lt.metal)
  }
  for (const o of [2.2, 4.4, 6.6]) {
    const i = e(o);
    for (let n = 0; n < 4; n++) {
      const [r, h] = i[n], [a, u] = i[(n + 1) % 4];
      fe(t, [r, o, h], [a, o, u], .03, lt.metal);
      const d = e(o + 2.2);
      fe(t, [r, o, h], [d[(n + 1) % 4][0], o + 2.2, d[(n + 1) % 4][1]], .02, lt.metal)
    }
  }
  return Gt(t, new ot(.7, .12, .7), lt.wood, [0, s, 0]), fe(t, [0, .4, 0], [0, s, 0], .025, lt.metal), Gt(t, new ot(1.6, .45, .7), lt.wood, [1.6, .22, 0]), qe(t, l)
}

function k0(l) {
  const t = {
    position: [],
    normal: [],
    part: []
  };
  return Gt(t, new ot(.22, .22, .6), lt.metal, [0, 0, 0]), fe(t, [0, 0, -.2], [0, .1, -2.4], .03, lt.metal), Gt(t, new ot(.03, .9, 1.1), lt.blade, [0, .2, -2.3]), qe(t, l)
}

function z0(l) {
  const t = {
    position: [],
    normal: [],
    part: []
  };
  Gt(t, new tt(.16, .16, .2, 10), lt.metal, [0, 0, 0], [Math.PI / 2, 0, 0]);
  const s = 16;
  for (let e = 0; e < s; e++) {
    const o = e / s * Math.PI * 2;
    Gt(t, new ot(.22, 1.2, .02), lt.blade, [Math.sin(o) * .95, Math.cos(o) * .95, .05], [.35, 0, -o])
  }
  for (let e = 0; e < s; e++) {
    const o = e / s * Math.PI * 2,
      i = (e + 1) / s * Math.PI * 2;
    fe(t, [Math.sin(o) * 1.25, Math.cos(o) * 1.25, .05], [Math.sin(i) * 1.25, Math.cos(i) * 1.25, .05], .02, lt.metal)
  }
  return qe(t, l)
}
const Ne = 40,
  Ws = 16,
  A0 = .7,
  Gs = new b,
  co = new Q,
  uo = new b,
  hi = new b(0, 1, 0),
  $n = new b(0, 0, 1),
  Vs = new ht,
  oe = new ht,
  ie = new Q,
  li = new b(1, 1, 1),
  ne = 9.3;
class S0 {
  constructor(t) {
    c(this, "crow");
    c(this, "sleeves");
    c(this, "tower");
    c(this, "vane");
    c(this, "fan");
    c(this, "clock", 0);
    c(this, "flap", new Map);
    c(this, "farms", []);
    const s = new B({
        side: bt
      }),
      e = G("part", "float"),
      o = G("own", "float"),
      i = f => H(f - .5, e).mul(H(e, f + .5)),
      n = ct,
      r = kt(n.mul(A(30, 4, 30))).mul(.15).add(.9),
      h = Qs(n.x.mul(9)).add(Qs(n.y.mul(9))).mod(2),
      a = I(I(A(.5, .06, .05), A(.75, .2, .12), h), I(A(.18, .28, .48), A(.62, .5, .12), H(.66, o)), H(.33, o));
    let u = A(.36, .25, .15).mul(r);
    u = I(u, a, i(lt.cloth)), u = I(u, A(.78, .62, .3).mul(r), i(lt.straw)), u = I(u, A(.22, .16, .1), i(lt.hat)), u = I(u, A(.5, .5, .52), i(lt.metal)), u = I(u, A(.72, .72, .7), i(lt.blade)), s.colorNode = t.lit(u, gt(ls), xt, 0);
    const d = (f, m) => {
      const p = new pt(f, s, m);
      return p.count = 0, p.frustumCulled = !1, p
    };
    this.crow = d(b0(Ne), Ne), this.sleeves = d(M0(Ne * 2), Ne * 2), this.tower = d(v0(Ws), Ws), this.vane = d(k0(Ws), Ws), this.fan = d(z0(Ws), Ws), ms.scares.set("scarecrow", (f, m, p) => {
      for (const y of this.farms) {
        if (y.grown < .5) continue;
        const x = y.scarecrows;
        for (let w = 0; w < x.length; w += 4)
          if (!(Math.hypot(f - x[w], p - x[w + 2]) > 6) && !(m - x[w + 1] > 7)) return {
            owner: "scarecrow",
            id: this.keyOf(x[w], x[w + 2]),
            x: x[w],
            y: x[w + 1] + 3.4,
            z: x[w + 2],
            word: "SHOO!"
          }
      }
      return null
    }), ms.knocks.set("pump", (f, m, p) => {
      for (const y of this.farms) {
        if (y.grown < .5) continue;
        const x = y.pumps;
        for (let w = 0; w < x.length; w += 4) {
          const g = f - x[w],
            M = p - x[w + 2],
            z = m - x[w + 1],
            k = Math.hypot(g, M, z - ne) < 1.6,
            j = z > 0 && z < ne && Math.hypot(g, M) < 1.2 - .9 * z / ne;
          if (!(!k && !j)) return {
            owner: "pump",
            id: w,
            x: x[w],
            y: x[w + 1] + ne,
            z: x[w + 2],
            word: "CLONK!"
          }
        }
      }
      return null
    })
  }
  get meshes() {
    return [this.crow, this.sleeves, this.tower, this.vane, this.fan]
  }
  keyOf(t, s) {
    return Math.round(t) * 100003 + Math.round(s)
  }
  scare(t) {
    this.flap.set(t, 1.6)
  }
  update(t, s) {
    this.clock += t, this.farms = s;
    let e = 0,
      o = 0;
    const i = this.crow.geometry.getAttribute("own").array,
      n = this.sleeves.geometry.getAttribute("own").array;
    for (const [r, h] of this.flap) h - t <= 0 ? this.flap.delete(r) : this.flap.set(r, h - t);
    for (const r of s) {
      if (r.grown <= 0) continue;
      const h = r.scarecrows;
      for (let u = 0; u < h.length && e < Ne; u += 4) {
        const d = Math.abs(Math.sin(h[u] * 12.9898 + h[u + 2] * 78.233)) * 43758.5 % 1;
        co.setFromAxisAngle(hi, h[u + 3] + d), Gs.set(h[u], h[u + 1] - .15, h[u + 2]), uo.set(1, r.grown, 1), Vs.compose(Gs, co, uo), this.crow.setMatrixAt(e, Vs), i[e] = d;
        const f = this.flap.get(this.keyOf(h[u], h[u + 2])) ?? 0,
          m = .08 * Math.sin(this.clock * 1.7 + d * 9) + Math.min(1, f) * .7 * Math.sin(this.clock * 22);
        for (const p of [-1, 1]) ie.setFromAxisAngle($n, p * m), p < 0 && ie.multiply(new Q().setFromAxisAngle(hi, Math.PI)), oe.compose(Gs.set(p * .3, 2.3, 0), ie, li), this.sleeves.setMatrixAt(e * 2 + (p < 0 ? 0 : 1), oe.premultiply(Vs)), n[e * 2 + (p < 0 ? 0 : 1)] = d;
        e++
      }
      const a = r.pumps;
      for (let u = 0; u < a.length && o < Ws; u += 4) co.setFromAxisAngle(hi, A0 + (a[u + 3] - .5) * .2), Gs.set(a[u], a[u + 1] - .1, a[u + 2]), uo.set(1, r.grown, 1), Vs.compose(Gs, co, uo), this.tower.setMatrixAt(o, Vs), oe.compose(Gs.set(0, ne, 0), ie.identity(), li).premultiply(Vs), this.vane.setMatrixAt(o, oe), ie.setFromAxisAngle($n, this.clock * (2.2 + a[u + 3])), oe.compose(Gs.set(0, ne, .45), ie, li).premultiply(Vs), this.fan.setMatrixAt(o, oe), o++
    }
    this.crow.count = e, this.sleeves.count = e * 2, this.tower.count = this.vane.count = this.fan.count = o;
    for (const r of this.meshes) r.instanceMatrix.needsUpdate = !0;
    this.crow.geometry.getAttribute("own").needsUpdate = !0, this.sleeves.geometry.getAttribute("own").needsUpdate = !0
  }
  dispose() {
    ms.scares.delete("scarecrow"), ms.knocks.delete("pump");
    for (const t of this.meshes) t.geometry.dispose();
    this.crow.material.dispose()
  }
}
const _n = 900,
  Un = 780,
  mo = 900,
  Wn = (l, t) => (l + 32768) * 65536 + (t + 32768),
  fo = new b,
  po = new b,
  ci = new Q,
  N0 = new b(0, 1, 0),
  Gn = new ht;
class I0 {
  constructor(t) {
    c(this, "group", new Et);
    c(this, "lamps", T(0));
    c(this, "farm");
    c(this, "material");
    c(this, "crowns");
    c(this, "trunks");
    c(this, "leaf");
    c(this, "all", new Map);
    c(this, "worker");
    c(this, "asked", -1);
    c(this, "next", 0);
    c(this, "round", 0);
    c(this, "era", 0);
    c(this, "jobEra", new Map);
    c(this, "keys", new Map);
    this.meadow = t, jo.at = th;
    const s = t.lit;
    this.farm = new S0(t), this.group.add(...this.farm.meshes), this.material = new B;
    const e = gt(G("normal", "vec3")),
      o = kt(xt.mul(2.3)).mul(.08).add(1),
      i = G("color", "vec3").mul(o).mul(1.15);
    this.material.colorNode = s(i, e, xt, 0).add(A(1, .62, .3).mul(G("glow", "float").mul(this.lamps)));
    const n = new bs(1, 2),
      r = n.getAttribute("position"),
      h = new b;
    for (let y = 0; y < r.count; y++) h.fromBufferAttribute(r, y), h.multiplyScalar(1 + .12 * Math.sin(h.x * 5.1 + h.y * 3.3) * Math.sin(h.z * 4.7 + 1)), r.setXYZ(y, h.x, h.y, h.z);
    const a = n.getAttribute("normal");
    for (let y = 0; y < r.count; y++) h.fromBufferAttribute(r, y).normalize(), a.setXYZ(y, h.x, h.y, h.z);
    this.leaf = new Float32Array(mo * 3);
    const u = new Ot(this.leaf, 3);
    u.setUsage(ss), n.setAttribute("leaf", u);
    const d = new B,
      f = kt(ct.mul(3.1)).mul(.25).add(.85);
    d.colorNode = s(G("leaf", "vec3").mul(f), gt(ls.add(A(0, .25, 0))), xt, .3), this.crowns = new pt(n, d, mo);
    const m = new tt(.5, .7, 1, 6);
    m.translate(0, .5, 0);
    const p = new B;
    p.colorNode = s(A(.09, .06, .04), ls, xt, O(0)), this.trunks = new pt(m, p, mo);
    for (const y of [this.crowns, this.trunks]) y.count = 0, y.frustumCulled = !1, this.group.add(y);
    this.worker = new Worker(new URL("./steads.worker-BQBUfAHW.js", import.meta.url), {
      type: "module"
    }), this.worker.onmessage = y => {
      const {
        id: x
      } = y.data, w = this.jobEra.get(x);
      if (this.jobEra.delete(x), this.asked === x && (this.asked = -1), w !== this.era) return;
      if ("error" in y.data) {
        console.warn("homestead:", y.data.error);
        return
      }
      const g = this.keys.get(x);
      this.keys.delete(x);
      const M = g === void 0 ? null : this.all.get(g);
      M && this.build(M, y.data.made)
    }
  }
  build(t, s) {
    t.made = s;
    const e = new es;
    e.setAttribute("position", new q(s.positions, 3)), e.setAttribute("normal", new q(s.normals, 3)), e.setAttribute("color", new q(s.colours, 3)), e.setAttribute("glow", new q(s.glow, 1)), e.computeBoundingSphere(), t.mesh = new X(e, this.material), this.group.add(t.mesh), Lo.set(Wn(t.site.i, t.site.j), s.boxes)
  }
  drop(t, s) {
    s.mesh && (s.mesh.geometry.dispose(), this.group.remove(s.mesh)), s.slot >= 0 && this.meadow.setYard(s.slot), Lo.delete(t), this.all.delete(t)
  }
  nearest(t, s) {
    let e = null;
    for (const o of this.all.values()) {
      const i = o.made ? t === "scarecrow" ? o.made.scarecrows : o.made.pumps : null;
      if (o.made && (!i || !i.length)) continue;
      const n = i ? i[0] : o.site.x,
        r = i ? i[2] : o.site.z,
        h = Math.hypot(n - s.x, r - s.z) + (i ? 0 : 1e5);
      (!e || h < e.d) && (e = {
        x: n,
        z: r,
        d: h
      })
    }
    return e
  }
  reset() {
    for (const [t, s] of this.all) this.drop(t, s);
    this.era++, this.asked = -1, Jr()
  }
  update(t, s, e) {
    this.group.visible = e > 0, this.round++;
    const o = Math.floor(s.x / Ms),
      i = Math.floor(s.z / Ms),
      n = Math.ceil(_n / Ms);
    let r = null;
    for (let m = i - n; m <= i + n; m++)
      for (let p = o - n; p <= o + n; p++) {
        const y = Wa(p, m);
        if (!y) continue;
        const x = Math.hypot(y.x - s.x, y.z - s.z);
        if (x > _n) continue;
        const w = Wn(p, m);
        let g = this.all.get(w);
        g || (g = {
          site: y,
          made: null,
          mesh: null,
          slot: -1,
          seen: 0
        }, this.all.set(w, g)), g.seen = this.round, !g.made && (!r || x < r.far) && ([...this.keys.values()].includes(w) || (r = {
          one: g,
          key: w,
          far: x
        }))
      }
    for (const [m, p] of this.all) p.seen !== this.round && this.drop(m, p);
    if (this.asked < 0 && r) {
      const m = this.next++;
      this.asked = m, this.keys.set(m, r.key), this.jobEra.set(m, this.era);
      const p = {
        id: m,
        site: r.one.site,
        land: {
          ...Ks
        }
      };
      this.worker.postMessage(p)
    }
    const h = [...this.all.values()].filter(m => m.made).map(m => ({
        o: m,
        far: Math.hypot(m.site.x - s.x, m.site.z - s.z)
      })).sort((m, p) => m.far - p.far),
      a = new Set(h.slice(0, xr).filter(m => m.far < Un).map(m => m.o)),
      u = new Set;
    for (const m of h) !a.has(m.o) && m.o.slot >= 0 && (this.meadow.setYard(m.o.slot), m.o.slot = -1), m.o.slot >= 0 && u.add(m.o.slot);
    for (const m of a) {
      if (m.slot >= 0) continue;
      let p = 0;
      for (; u.has(p);) p++;
      u.add(p), m.slot = p;
      const y = m.made;
      this.meadow.setYard(p, {
        x: m.site.x0,
        z: m.site.z0,
        size: We
      }, y.paint, y.lie)
    }
    let d = 0;
    const f = [];
    for (const m of h) {
      const p = m.o,
        y = Math.min(1, Math.max(0, (1 - m.far / Un) / .12)) * e;
      if (p.mesh) {
        p.mesh.visible = y > 0;
        const w = Math.max(y, .001);
        p.mesh.scale.set(1, w, 1), p.mesh.position.y = p.made.ground * (1 - w)
      }
      if (y <= 0) continue;
      f.push({
        scarecrows: p.made.scarecrows,
        pumps: p.made.pumps,
        grown: y
      });
      const x = p.made.trees;
      for (let w = 0; w < x.length && d < mo; w += 8, d++) {
        const g = x[w + 3] * y,
          M = x[w + 4],
          z = Math.min(g * .42, M * 1.1);
        ci.setFromAxisAngle(N0, w), fo.set(x[w], x[w + 1] + g - z, x[w + 2]), po.set(M, z, M).multiplyScalar(y), this.crowns.setMatrixAt(d, Gn.compose(fo, ci, po)), this.leaf.set([x[w + 5], x[w + 6], x[w + 7]], d * 3);
        const k = Math.max(.15, M * .09);
        fo.set(x[w], x[w + 1] - .3, x[w + 2]), po.set(k, g - z * .6 + .3, k), this.trunks.setMatrixAt(d, Gn.compose(fo, ci, po))
      }
    }
    for (const m of [this.crowns, this.trunks]) m.count = d, m.instanceMatrix.needsUpdate = !0;
    this.crowns.geometry.getAttribute("leaf").needsUpdate = !0, this.farm.update(t, f)
  }
  dispose() {
    this.reset(), jo.at = null, this.worker.terminate(), this.farm.dispose(), this.material.dispose();
    for (const t of [this.crowns, this.trunks]) t.geometry.dispose(), t.material.dispose()
  }
}
const Ja = {
    boot: 0,
    tread: 1
  },
  Vn = new b,
  Bn = new Q,
  qn = new b,
  T0 = new b(0, 1, 0),
  O0 = new ht,
  j0 = new Q().setFromAxisAngle(new b(1, 0, 0), -Math.PI / 2);
class tr {
  constructor(t, s = 1200) {
    c(this, "mesh");
    c(this, "own");
    c(this, "n", 0);
    this.most = s;
    const e = new Vt(1, 1);
    this.own = new Float32Array(s * 2);
    const o = new Ot(this.own, 2);
    o.setUsage(ss), e.setAttribute("own", o);
    const i = new B({
        transparent: !0,
        depthWrite: !1,
        polygonOffset: !0,
        polygonOffsetFactor: -2,
        polygonOffsetUnits: -2
      }),
      n = G("own", "vec2"),
      r = n.x,
      h = H(.5, n.y),
      a = rs().sub(.5),
      u = Rt(a.x.mul(I(1.15, .95, a.y.add(.5))), a.y),
      d = O(1).sub(C(.36, .5, u.mul(Rt(1.35, 1)).length())).mul(H(0, zt(a.y.mul(38))).mul(.4).add(.6)),
      f = H(0, zt(a.y.mul(26).add(wt(a.x).mul(9)))),
      m = O(1).sub(C(.38, .5, wt(a.x))).mul(f.mul(.45).add(.55)),
      p = I(d, m, h),
      y = xt,
      w = t.turf(y.xz, y.y).mul(.45).add(A(.02, .02, .02));
    i.colorNode = t.lit(w, A(0, 1, 0), y, 0, !1), i.opacityNode = St(p.mul(r), 0).mul(.85), this.mesh = new pt(e, i, s), this.mesh.count = 0, this.mesh.frustumCulled = !1, this.mesh.renderOrder = 1
  }
  begin() {
    this.n = 0
  }
  add(t, s, e, o, i, n, r) {
    this.n >= this.most || n <= .01 || (Vn.set(t, K(t, s) + .03, s), Bn.setFromAxisAngle(T0, e + Math.PI).multiply(j0), qn.set(o, i, 1), this.mesh.setMatrixAt(this.n, O0.compose(Vn, Bn, qn)), this.own[this.n * 2] = n, this.own[this.n * 2 + 1] = r, this.n++)
  }
  end() {
    this.mesh.count = this.n, this.mesh.instanceMatrix.needsUpdate = !0, this.mesh.geometry.getAttribute("own").needsUpdate = !0
  }
  dispose() {
    this.mesh.geometry.dispose(), this.mesh.material.dispose()
  }
}
const Dn = 420,
  Bs = 48,
  E0 = 22,
  L0 = 14,
  C0 = 2.2,
  Hn = new b(.36, 1.42, 0),
  Yn = 3.2,
  ft = {
    suit: 0,
    visor: 1,
    dark: 2,
    pack: 3,
    pole: 4,
    flag: 5
  };

function At(l, t, s, e = [0, 0, 0], o = [0, 0, 0]) {
  t.applyMatrix4(new ht().compose(new b(...e), new Q().setFromEuler(new Rs(...o)), new b(1, 1, 1)));
  const i = t.index ? t.toNonIndexed() : t;
  i.computeVertexNormals(), l.position.push(...i.getAttribute("position").array), l.normal.push(...i.getAttribute("normal").array);
  for (let n = 0; n < i.getAttribute("position").count; n++) l.part.push(s);
  i !== t && i.dispose(), t.dispose()
}

function De(l) {
  const t = new es;
  return t.setAttribute("position", new q(new Float32Array(l.position), 3)), t.setAttribute("normal", new q(new Float32Array(l.normal), 3)), t.setAttribute("part", new q(new Float32Array(l.part), 1)), t
}
const Cs = (l, t = 2) => new bs(l, t);

function F0() {
  const l = {
    position: [],
    normal: [],
    part: []
  };
  for (const t of [-1, 1]) At(l, new tt(.12, .13, .62, 10), ft.suit, [t * .14, .5, 0]), At(l, Cs(.14).scale(1, .9, 1.05), ft.suit, [t * .14, .48, .02]), At(l, new ot(.2, .17, .32), ft.dark, [t * .14, .09, .04]);
  At(l, Cs(1, 3).scale(.33, .42, .25), ft.suit, [0, 1.12, 0]), At(l, new ot(.26, .16, .06), ft.dark, [0, 1.16, .23]), At(l, new ot(.5, .6, .22), ft.pack, [0, 1.2, -.3]), At(l, new tt(.085, .1, .6, 8), ft.suit, [-.42, 1.12, 0], [0, 0, -.18]), At(l, Cs(.1, 1), ft.dark, [-.48, .8, .02]);
  for (const t of [-1, 1]) At(l, Cs(.13), ft.suit, [t * .33, 1.42, 0]);
  return At(l, Cs(.25, 3), ft.suit, [0, 1.7, 0]), At(l, Cs(1, 3).scale(.2, .15, .13), ft.visor, [0, 1.7, .14]), De(l)
}

function R0() {
  const l = {
    position: [],
    normal: [],
    part: []
  };
  return At(l, new tt(.085, .1, .6, 8), ft.suit, [0, -.3, 0]), At(l, Cs(.1, 1), ft.dark, [0, -.64, .02]), De(l)
}

function P0() {
  const l = {
    position: [],
    normal: [],
    part: []
  };
  return At(l, new tt(.018, .022, .82, 5), ft.pole, [0, -1.02, .1], [-.25, 0, 0]), At(l, new ot(.08, .08, .22), ft.dark, [0, -1.4, .22]), De(l)
}

function $0() {
  const l = {
    position: [],
    normal: [],
    part: []
  };
  At(l, new tt(.025, .03, 2.7, 6), ft.pole, [0, 1.35, 0]), At(l, new tt(.015, .015, .95, 5), ft.pole, [.47, 2.62, 0], [0, 0, Math.PI / 2]);
  const t = new Vt(.95, .6, 8, 4),
    s = t.getAttribute("position");
  for (let e = 0; e < s.count; e++) s.setZ(e, .025 * Math.sin(s.getX(e) * 11) * Math.sin(s.getY(e) * 7 + 1));
  return At(l, t, ft.flag, [.48, 2.32, 0]), De(l)
}
const Zn = (l, t) => (l + 32768) * 65536 + (t + 32768),
  ae = new b,
  yo = new Q,
  re = new b,
  Xn = new b(0, 1, 0),
  wo = new ht,
  qs = new ht,
  go = new Q,
  _0 = new Q,
  Kn = new b(1, 1, 1),
  U0 = new b(0, 0, 1),
  W0 = new b(1, 0, 0),
  ui = .8,
  di = 44,
  Qn = 9,
  mi = l => {
    const t = Math.min(1, Math.max(0, l));
    return t * t * (3 - 2 * t)
  };

function Jn(l, t, s) {
  const e = 5 + l.dice * 6,
    o = 4 + l.dice * 7 % 1 * 6,
    i = .5 / e,
    n = .42 / o,
    r = l.turn * 6.28,
    h = l.dice * 6.28;
  return s.x = l.x + e * Math.sin(i * t + r), s.z = l.z + o * (Math.sin(n * t + h) - Math.sin(h)), s.dx = e * i * Math.cos(i * t + r), s.dz = o * n * Math.cos(n * t + h), s
}
const ps = {
  x: 0,
  z: 0,
  dx: 0,
  dz: 0
};
class G0 {
  constructor(t) {
    c(this, "body");
    c(this, "arm");
    c(this, "flag");
    c(this, "club");
    c(this, "ball");
    c(this, "prints");
    c(this, "onWave", () => {});
    c(this, "all", new Map);
    c(this, "scanned", [NaN, NaN]);
    c(this, "round", 0);
    c(this, "clock", 0);
    c(this, "seenAt", new b);
    const s = new B({
        side: bt
      }),
      e = G("part", "float"),
      o = M => H(M - .5, e).mul(H(e, M + .5)),
      i = ct,
      n = qt(i.y.mul(-2.2).add(1.1), 0, 1).mul(.25),
      r = Rt(i.x.sub(.48), i.y.sub(2.32)).length(),
      h = H(.13, r).mul(H(r, .18)),
      a = H(r, .075),
      u = I(I(A(.05, .36, .14), A(.92, .92, .88), h), A(.1, .32, .75), a);
    let d = I(A(.86, .86, .84), A(.55, .52, .48), n);
    d = I(d, A(.08, .08, .09), o(ft.dark)), d = I(d, A(.6, .6, .6), o(ft.pack)), d = I(d, A(.5, .5, .52), o(ft.pole)), d = I(d, u, o(ft.flag));
    const f = o(ft.visor);
    d = I(d, A(.32, .2, .05), f);
    const m = gt(ls),
      p = t.lit(d, m, xt, 0, !1),
      y = gt(xt.sub(Dt)),
      x = ts(St(Jt(Wo(y, m), t.sun), 0), 60).mul(6),
      w = ts(O(1).sub(qt(Jt(y.negate(), m), 0, 1)), 3).mul(.5);
    s.colorNode = br(f.greaterThan(.5), p.add(A(1, .85, .55).mul(x.add(w))), p), this.body = new pt(F0(), s, Bs), this.arm = new pt(R0(), s, Bs), this.flag = new pt($0(), s, Bs), this.club = new pt(P0(), s, Bs);
    const g = {
      position: [],
      normal: [],
      part: []
    };
    At(g, Cs(.09), ft.suit), this.ball = new pt(De(g), s, Bs);
    for (const M of this.meshes) M.count = 0, M.frustumCulled = !1;
    this.prints = new tr(t, Bs * di)
  }
  get meshes() {
    return [this.body, this.arm, this.flag, this.club, this.ball]
  }
  scan(t) {
    const s = Math.round(t.x / Re),
      e = Math.round(t.z / Re);
    if (s === this.scanned[0] && e === this.scanned[1]) return;
    this.scanned = [s, e], this.round++;
    const o = Math.ceil(Dn / Re);
    for (let i = e - o; i <= e + o; i++)
      for (let n = s - o; n <= s + o; n++) {
        const r = Zn(n, i),
          h = this.all.get(r);
        if (h) {
          h.seen = this.round;
          continue
        }
        const a = Vr(n, i);
        a && this.all.set(r, this.fresh(a))
      }
    for (const [i, n] of this.all) n.seen < this.round && this.all.delete(i)
  }
  fresh(t) {
    return {
      c: t,
      x: t.x,
      y: t.y,
      z: t.z,
      yaw: t.turn * Math.PI * 2,
      walked: 60 + t.dice * 400,
      hop: 0,
      hopV: 0,
      wait: 0,
      wave: 0,
      phase: t.dice * 6,
      started: !1,
      seen: this.round,
      swing: t.dice * Qn,
      ball: {
        x: 0,
        y: 0,
        z: 0,
        vx: 0,
        vy: 0,
        vz: 0,
        flying: !1
      }
    }
  }
  reset() {
    this.all.clear(), this.scanned = [NaN, NaN]
  }
  standBy(t, s, e) {
    const o = {
        i: 1e5 + this.all.size,
        j: 0,
        x: t,
        y: K(t, s),
        z: s,
        turn: Math.random(),
        dice: Math.random(),
        flag: !e,
        golfer: e
      },
      i = this.fresh(o);
    i.seen = 1 / 0, this.all.set(Zn(o.i, o.j), i)
  }
  update(t, s, e, o) {
    const i = o > 0;
    for (const a of this.meshes) a.visible = i;
    if (this.prints.mesh.visible = i, !i) return;
    this.clock += t, this.scan(s);
    let n = 0,
      r = 0,
      h = 0;
    this.prints.begin();
    for (const a of this.all.values()) {
      if (n >= Bs) break;
      const u = a.c,
        d = e.x - a.x,
        f = e.z - a.z,
        m = Math.hypot(d, f) < E0 && e.y - a.y < L0;
      m && !a.started && this.onWave(u, this.seenAt.set(a.x, a.y, a.z)), a.started = m;
      const p = Math.min(1, Math.max(0, (1 - Math.hypot(a.x - s.x, a.z - s.z) / Dn) / .1)) * o,
        y = C0 / 1.95 * p;
      let x = 0;
      if (u.golfer) a.yaw = u.turn * Math.PI * 2;
      else if (m) {
        const z = (Math.atan2(d, f) - a.yaw + Math.PI * 3) % (Math.PI * 2) - Math.PI;
        a.yaw += z * (1 - Math.exp(-t * 2.5))
      } else a.walked += t, Jn(u, a.walked, ps), a.x = ps.x, a.z = ps.z, a.yaw = Math.atan2(ps.dx, ps.dz), x = .16 * Math.abs(Math.sin(Math.PI * a.walked / ui));
      a.y = K(a.x, a.z), a.wait -= t, m && a.hop <= 0 && a.wait <= 0 && (a.hopV = 2.6 + u.dice, a.wait = .4 + Math.random() * .6), (a.hop > 0 || a.hopV > 0) && (a.hop += a.hopV * t, a.hopV -= Yn * t, a.hop <= 0 && (a.hop = 0, a.hopV = 0));
      const w = m && !u.golfer ? 1 : 0;
      if (a.wave += (w - a.wave) * (1 - Math.exp(-t * 3)), a.phase += t * 7, p <= 0) continue;
      if (!u.golfer) {
        const M = Math.floor(a.walked / ui);
        for (let z = 0; z < di; z++) {
          const k = M - z;
          if (k < 0) break;
          Jn(u, k * ui, ps);
          const j = Math.atan2(ps.dx, ps.dz),
            E = (k % 2 ? .17 : -.17) * y;
          this.prints.add(ps.x + Math.cos(j) * E, ps.z - Math.sin(j) * E, j, .24 * y, .4 * y, (1 - z / di) * p, Ja.boot)
        }
      }
      const g = .012 * Math.sin(this.clock * 1.3 + u.dice * 9);
      if (ae.set(a.x, a.y - .05 + a.hop + x + g, a.z), yo.setFromAxisAngle(Xn, a.yaw), re.setScalar(y), wo.compose(ae, yo, re), this.body.setMatrixAt(n, wo), u.golfer) {
        a.swing = (a.swing + t) % Qn;
        const M = a.swing,
          z = M < 1.4 ? -2.3 * mi(M / 1.4) : M < 1.75 ? -2.3 + 4.3 * mi((M - 1.4) / .35) : M < 3 ? 2 : 2 * (1 - mi((M - 3) / 1.2));
        go.setFromAxisAngle(W0, -z - .3), qs.compose(Hn, go, Kn).premultiply(wo), this.arm.setMatrixAt(n, qs), this.club.setMatrixAt(h, qs);
        const k = a.ball,
          j = Math.sin(a.yaw),
          E = Math.cos(a.yaw);
        if (M < 1.6 ? (k.flying = !1, k.x = a.x + j * .6 * y, k.z = a.z + E * .6 * y, k.y = K(k.x, k.z) + .09) : !k.flying && M < 1.8 && (k.flying = !0, k.vx = j * 9, k.vz = E * 9, k.vy = 6.5), k.flying) {
          k.x += k.vx * t, k.y += k.vy * t, k.z += k.vz * t, k.vy -= Yn * t;
          const S = K(k.x, k.z) + .09;
          k.y < S && (k.y = S, k.vy = Math.abs(k.vy) * .3, k.vx *= .6, k.vz *= .6, Math.hypot(k.vx, k.vz) < .3 && (k.vx = k.vz = k.vy = 0))
        }
        ae.set(k.x, k.y, k.z), re.setScalar(p), this.ball.setMatrixAt(h, qs.compose(ae, _0, re)), h++
      } else {
        const M = a.wave * (2.5 + .35 * Math.sin(a.phase));
        go.setFromAxisAngle(U0, M + .18 * (1 - a.wave)), qs.compose(Hn, go, Kn), this.arm.setMatrixAt(n, qs.premultiply(wo))
      }
      if (n++, u.flag) {
        const M = u.turn * Math.PI * 2;
        ae.set(u.x + Math.cos(M) * 1.4, u.y - .1, u.z - Math.sin(M) * 1.4), yo.setFromAxisAngle(Xn, M + .6), re.setScalar(y), this.flag.setMatrixAt(r++, qs.compose(ae, yo, re))
      }
    }
    this.prints.end(), this.body.count = this.arm.count = n, this.flag.count = r, this.club.count = this.ball.count = h;
    for (const a of this.meshes) a.instanceMatrix.needsUpdate = !0
  }
  dispose() {
    for (const t of this.meshes) t.geometry.dispose();
    this.body.material.dispose(), this.prints.dispose()
  }
}
const et = {
  metal: 0,
  foil: 1,
  dark: 2,
  light: 3,
  frame: 4,
  white: 5
};

function vt(l, t, s, e = [0, 0, 0], o = [0, 0, 0]) {
  t.applyMatrix4(new ht().compose(new b(...e), new Q().setFromEuler(new Rs(...o)), new b(1, 1, 1)));
  const i = t.index ? t.toNonIndexed() : t;
  i.computeVertexNormals(), l.position.push(...i.getAttribute("position").array), l.normal.push(...i.getAttribute("normal").array);
  for (let n = 0; n < i.getAttribute("position").count; n++) l.part.push(s);
  i !== t && i.dispose(), t.dispose()
}

function nn(l) {
  const t = new es;
  return t.setAttribute("position", new q(new Float32Array(l.position), 3)), t.setAttribute("normal", new q(new Float32Array(l.normal), 3)), t.setAttribute("part", new q(new Float32Array(l.part), 1)), t
}

function ta(l, t, s, e) {
  const o = new b(...t),
    i = new b(...s).sub(o),
    n = new tt(e, e, i.length(), 5);
  n.applyQuaternion(new Q().setFromUnitVectors(new b(0, 1, 0), i.clone().normalize()));
  const r = o.addScaledVector(i, .5);
  vt(l, n, et.frame, [r.x, r.y, r.z])
}

function V0() {
  const l = {
    position: [],
    normal: [],
    part: []
  };
  vt(l, new ot(1.7, .12, 3), et.frame, [0, .62, 0]), vt(l, new ot(1.2, .35, .7), et.foil, [0, .85, -1.1]), vt(l, new ot(.9, .3, .5), et.foil, [0, .83, 1.15]);
  for (const t of [-1, 1])
    for (const s of [-1, 1]) vt(l, new ot(.42, .06, .95), et.metal, [t * .98, 1, s * 1.05]);
  for (const t of [-1, 1]) vt(l, new ot(.5, .06, .5), et.frame, [t * .38, .92, 0]), vt(l, new ot(.5, .5, .05), et.frame, [t * .38, 1.18, -.25]);
  return vt(l, new ot(.3, .45, .2), et.metal, [0, 1.05, .55]), vt(l, new tt(.03, .03, 1.1, 5), et.frame, [.3, 1.4, .85]), vt(l, new ge(.42, 16, 6, 0, Math.PI * 2, 0, Math.PI / 4), et.white, [.3, 1.75, .85], [-.9, 0, 0]), vt(l, new tt(.012, .012, 1.6, 4), et.frame, [-.6, 1.6, -1.2]), nn(l)
}

function B0() {
  const l = {
    position: [],
    normal: [],
    part: []
  };
  vt(l, new tt(.45, .45, .3, 14), et.dark, [0, 0, 0], [0, 0, Math.PI / 2]);
  for (let t = 0; t < 7; t++) {
    const s = t / 7 * Math.PI * 2;
    vt(l, new ot(.32, .05, .12), et.metal, [0, Math.cos(s) * .45, Math.sin(s) * .45], [s, 0, 0])
  }
  return nn(l)
}

function q0() {
  const l = {
    position: [],
    normal: [],
    part: []
  };
  vt(l, new tt(1.25, 1.25, 1.1, 8), et.foil, [0, 1.35, 0]), vt(l, new ot(1.6, 1.1, 1.4), et.metal, [0, 2.45, .05]), vt(l, new tt(.35, .35, .3, 10), et.dark, [0, 2.4, .75], [Math.PI / 2, 0, 0]);
  for (let t = 0; t < 4; t++) {
    const s = t / 4 * Math.PI * 2 + Math.PI / 4,
      e = Math.cos(s),
      o = Math.sin(s);
    ta(l, [e * 1.1, 1.6, o * 1.1], [e * 2.1, .1, o * 2.1], .06), ta(l, [e * 1.2, .85, o * 1.2], [e * 1.75, .6, o * 1.75], .035), vt(l, new tt(.3, .34, .08, 10), et.frame, [e * 2.1, .05, o * 2.1])
  }
  return vt(l, new tt(.03, .03, .8, 5), et.frame, [-.55, 3.3, -.3]), vt(l, new ge(.5, 16, 6, 0, Math.PI * 2, 0, Math.PI / 4), et.white, [-.55, 3.7, -.3], [-.7, .4, 0]), vt(l, new bs(.11, 1), et.light, [.55, 3.08, .3]), nn(l)
}
const xo = 620,
  D0 = 520,
  sa = 420,
  bo = 8,
  ea = 12,
  fi = 3,
  pi = 90,
  oa = .75,
  yi = (l, t) => (l + 32768) * 65536 + (t + 32768);

function ia(l, t, s) {
  let e = (Math.imul(l, 374761393) ^ Math.imul(t, 668265263) ^ s) >>> 0;
  return () => (e = Math.imul(e ^ e >>> 13, 1274126177) >>> 0, e = (e ^ e >>> 16) >>> 0, e / 4294967296)
}
const Ie = new b,
  Mo = new Q,
  na = new Q,
  Te = new b(1, 1, 1),
  aa = new b(0, 1, 0),
  wi = new b(1, 0, 0),
  ra = new b(0, 0, 1),
  vo = new ht,
  ha = new ht,
  la = new Q;
class H0 {
  constructor(t) {
    c(this, "rover");
    c(this, "wheels");
    c(this, "lander");
    c(this, "prints");
    c(this, "onBeep", () => {});
    c(this, "blink", T(0));
    c(this, "rovers", new Map);
    c(this, "landers", new Map);
    c(this, "round", 0);
    c(this, "scanned", [NaN, NaN]);
    c(this, "clock", 0);
    c(this, "seenAt", new b);
    const s = new B({
        side: bt
      }),
      e = G("part", "float"),
      o = p => H(p - .5, e).mul(H(e, p + .5)),
      i = ct,
      n = kt(i.mul(9)).mul(.5).add(.5);
    let r = A(.7, .7, .72);
    r = I(r, I(A(.55, .36, .08), A(.85, .62, .2), n), o(et.foil)), r = I(r, A(.07, .07, .08), o(et.dark)), r = I(r, A(.32, .32, .34), o(et.frame)), r = I(r, A(.92, .92, .9), o(et.white)), r = I(r, A(.3, .02, .02), o(et.light));
    const h = gt(ls.add(A(kt(i.mul(14)), kt(i.mul(14).add(7)), kt(i.mul(14).add(13))).mul(o(et.foil).mul(.45)))),
      a = t.lit(r, h, xt, 0, !1),
      u = gt(xt.sub(Dt)),
      d = o(et.foil).add(o(et.metal).mul(.4)),
      f = ts(St(Jt(Wo(u, h), t.sun), 0), 30).mul(3).mul(d),
      m = o(et.light).mul(this.blink).mul(6);
    s.colorNode = a.add(A(1, .85, .55).mul(f)).add(A(1, .1, .06).mul(m)), this.rover = new pt(V0(), s, bo), this.wheels = new pt(B0(), s, bo * 4), this.lander = new pt(q0(), s, ea);
    for (const p of this.meshes) p.count = 0, p.frustumCulled = !1;
    this.prints = new tr(t, bo * pi * 2), ms.springs.set("rover", (p, y, x) => {
      for (const w of this.rovers.values())
        if (!(Math.hypot(p - w.x, x - w.z) > 2.1) && !(y < w.y - .3 || y > w.y + w.hop + 2.3)) return {
          owner: "rover",
          id: w.key,
          x: w.x,
          y: w.y + w.hop + 2.4,
          z: w.z,
          word: "BOING!"
        };
      return null
    }), ms.knocks.set("lander", (p, y, x) => {
      for (const w of this.landers.values())
        if (!(Math.hypot(p - w.x, x - w.z) > 2.4) && !(y < w.y - .5 || y > w.y + 3.9)) return {
          owner: "lander",
          id: w.key,
          x: w.x,
          y: w.y + 2,
          z: w.z,
          word: "CLANG!"
        };
      return null
    })
  }
  get meshes() {
    return [this.rover, this.wheels, this.lander]
  }
  react(t) {
    if (t.owner !== "rover") return;
    const s = this.rovers.get(t.id);
    s && (s.hopV = 3.5)
  }
  scan(t) {
    const s = Math.round(t.x / 64),
      e = Math.round(t.z / 64);
    if (s === this.scanned[0] && e === this.scanned[1]) return;
    this.scanned = [s, e], this.round++;
    const o = Yt.cosmonauts > 0;
    if (o && Yt.cosmonauts >= .6) {
      const i = Math.floor(t.x / xo),
        n = Math.floor(t.z / xo);
      for (let r = n - 1; r <= n + 1; r++)
        for (let h = i - 1; h <= i + 1; h++) {
          const a = yi(h, r),
            u = this.rovers.get(a);
          if (u) {
            u.seen = this.round;
            continue
          }
          const d = ia(h, r, 8307);
          if (d() > .7 * Yt.cosmonauts) continue;
          const f = (h + .3 + d() * .4) * xo,
            m = (r + .3 + d() * .4) * xo;
          K(f, m) < Ks.sea + 1 || this.rovers.set(a, this.newRover(a, f, m, d))
        }
    }
    if (o && Ks.craters > 0) {
      const i = Math.floor(t.x / Do),
        n = Math.floor(t.z / Do),
        r = Math.ceil(sa / Do);
      for (let h = n - r; h <= n + r; h++)
        for (let a = i - r; a <= i + r; a++) {
          const u = yi(a, h),
            d = this.landers.get(u);
          if (d) {
            d.seen = this.round;
            continue
          }
          const f = ia(a, h, 6733);
          if (f() > .06) continue;
          const m = Mr(a, h);
          m && this.landers.set(u, this.newLander(u, m.x, m.z, f))
        }
    }
    for (const [i, n] of this.rovers) n.seen < this.round && this.rovers.delete(i);
    for (const [i, n] of this.landers) n.seen < this.round && this.landers.delete(i)
  }
  newRover(t, s, e, o) {
    return {
      key: t,
      cx: s,
      cz: e,
      rx: 30 + o() * 25,
      rz: 22 + o() * 25,
      phase: o() * 6.28,
      t: 0,
      x: s,
      y: 0,
      z: e,
      yaw: 0,
      hop: 0,
      hopV: 0,
      seen: this.round
    }
  }
  newLander(t, s, e, o) {
    return {
      key: t,
      x: s,
      y: K(s, e) - .55,
      z: e,
      yaw: o() * 6.28,
      tilt: (o() - .5) * .5,
      roll: (o() - .5) * .4,
      beeped: !1,
      seen: this.round
    }
  }
  standBy(t, s, e) {
    const o = yi(3e4 + this.rovers.size + this.landers.size, 0);
    let i = 1;
    const n = () => (i = i * 16807 % 2147483647) / 2147483647;
    if (t === "rover") {
      const r = this.newRover(o, s - 30, e, n);
      r.rx = 30, r.rz = 22, r.phase = 0, r.seen = 1 / 0, this.rovers.set(o, r)
    } else {
      const r = this.newLander(o, s, e, n);
      r.seen = 1 / 0, this.landers.set(o, r)
    }
  }
  along(t, s, e) {
    const i = fi / ((t.rx + t.rz) / 2) * s + t.phase;
    return e.x = t.cx + t.rx * Math.cos(i), e.z = t.cz + t.rz * Math.sin(i), e.yaw = Math.atan2(-t.rx * Math.sin(i), t.rz * Math.cos(i)), e
  }
  reset() {
    this.rovers.clear(), this.landers.clear(), this.scanned = [NaN, NaN]
  }
  update(t, s, e, o) {
    const i = o > 0 && Yt.cosmonauts > 0;
    for (const a of this.meshes) a.visible = i;
    if (this.prints.mesh.visible = i, !i) return;
    this.clock += t, this.blink.value = this.clock % 1.3 < .18 ? 1 : 0, this.scan(s);
    const n = {
      x: 0,
      z: 0,
      yaw: 0
    };
    let r = 0;
    this.prints.begin();
    for (const a of this.rovers.values()) {
      a.t += t, this.along(a, a.t, n), a.x = n.x, a.z = n.z, a.yaw = n.yaw, a.y = K(a.x, a.z), (a.hop > 0 || a.hopV > 0) && (a.hop += a.hopV * t, a.hopV -= 3.2 * t, a.hop <= 0 && (a.hop = a.hopV = 0));
      const u = Math.hypot(a.x - s.x, a.z - s.z),
        d = Math.min(1, Math.max(0, (1 - u / D0) / .1)) * o;
      if (d <= 0 || r >= bo) continue;
      const f = Math.sin(a.yaw),
        m = Math.cos(a.yaw),
        p = Math.atan2(K(a.x - f * 1.2, a.z - m * 1.2) - K(a.x + f * 1.2, a.z + m * 1.2), 2.4),
        y = Math.atan2(K(a.x + m * .9, a.z - f * .9) - K(a.x - m * .9, a.z + f * .9), 1.8);
      Mo.setFromAxisAngle(aa, a.yaw).multiply(na.setFromAxisAngle(wi, p)).multiply(new Q().setFromAxisAngle(ra, y)), Ie.set(a.x, a.y + a.hop - .02, a.z), Te.setScalar(d), vo.compose(Ie, Mo, Te), this.rover.setMatrixAt(r, vo), la.setFromAxisAngle(wi, a.t * fi / .45);
      let x = 0;
      for (const w of [-1, 1])
        for (const g of [-1, 1]) ha.compose(Ie.set(w * .98, .45, g * 1.05), la, Te.set(1, 1, 1)), this.wheels.setMatrixAt(r * 4 + x++, ha.premultiply(vo));
      for (let w = 1; w <= pi; w++) {
        const g = a.t - w * oa / fi;
        this.along(a, g, n);
        const M = (1 - w / pi) * d;
        for (const z of [-.98, .98]) this.prints.add(n.x + Math.cos(n.yaw) * z, n.z - Math.sin(n.yaw) * z, n.yaw, .3, oa * 1.05, M, Ja.tread)
      }
      r++
    }
    this.rover.count = r, this.wheels.count = r * 4, this.prints.end();
    let h = 0;
    for (const a of this.landers.values()) {
      const u = Math.hypot(a.x - s.x, a.z - s.z),
        d = Math.min(1, Math.max(0, (1 - u / sa) / .1)) * o,
        f = Math.hypot(e.x - a.x, e.z - a.z) < 16 && e.y - a.y < 14;
      f && !a.beeped && this.onBeep(this.seenAt.set(a.x, a.y + 4, a.z)), a.beeped = f, !(d <= 0 || h >= ea) && (Mo.setFromAxisAngle(aa, a.yaw).multiply(na.setFromAxisAngle(wi, a.tilt)).multiply(new Q().setFromAxisAngle(ra, a.roll)), Ie.set(a.x, a.y, a.z), Te.setScalar(d), this.lander.setMatrixAt(h++, vo.compose(Ie, Mo, Te)))
    }
    this.lander.count = h;
    for (const a of this.meshes) a.instanceMatrix.needsUpdate = !0
  }
  dispose() {
    ms.springs.delete("rover"), ms.knocks.delete("lander");
    for (const t of this.meshes) t.geometry.dispose();
    this.rover.material.dispose(), this.prints.dispose()
  }
}
const Qt = {
  envelope: 0,
  wicker: 1,
  rope: 2,
  skin: 3,
  coat: 4,
  flame: 5
};

function Fs(l, t, s, e = [0, 0, 0], o = [0, 0, 0], i = !1) {
  t.applyMatrix4(new ht().compose(new b(...e), new Q().setFromEuler(new Rs(...o)), new b(1, 1, 1))), i && t.computeVertexNormals();
  const n = t.index ? t.toNonIndexed() : t;
  i || n.computeVertexNormals(), l.position.push(...n.getAttribute("position").array), l.normal.push(...n.getAttribute("normal").array);
  for (let r = 0; r < n.getAttribute("position").count; r++) l.part.push(s);
  n !== t && n.dispose(), t.dispose()
}

function an(l, t) {
  const s = new es;
  s.setAttribute("position", new q(new Float32Array(l.position), 3)), s.setAttribute("normal", new q(new Float32Array(l.normal), 3)), s.setAttribute("part", new q(new Float32Array(l.part), 1));
  const e = new Ot(new Float32Array(t * 2), 2);
  return e.setUsage(ss), s.setAttribute("own", e), s
}
const $o = 6.2,
  _e = 3.3;

function Y0(l) {
  const t = {
      position: [],
      normal: [],
      part: []
    },
    s = [];
  for (let e = 0; e <= 24; e++) {
    const o = e / 24,
      i = -Math.PI / 2 + o * Math.PI,
      n = o < .35 ? .55 + (_e - .55) * Math.sin(o / .35 * Math.PI / 2) ** .8 : _e * Math.cos(Math.max(0, i - (-Math.PI / 2 + .35 * Math.PI)) * .86),
      r = o < .35 ? 2.6 + o / .35 * ($o - 2.6) : $o + _e * Math.sin((o - .35) / .65 * (Math.PI / 2));
    s.push(new ye(Math.max(.01, n), r))
  }
  return Fs(t, new Wi(s, 24), Qt.envelope, [0, 0, 0], [0, 0, 0], !0), an(t, l)
}

function Z0(l) {
  const t = {
    position: [],
    normal: [],
    part: []
  };
  Fs(t, new ot(1.3, 1, 1.3), Qt.wicker, [0, .5, 0]), Fs(t, new ot(1.4, .12, 1.4), Qt.wicker, [0, 1.02, 0]);
  for (const [s, e] of [
      [-1, -1],
      [1, -1],
      [1, 1],
      [-1, 1]
    ]) {
    const o = new b(s * .62, 1.05, e * .62),
      i = new b(s * .55, 2.65, e * .55),
      n = i.clone().sub(o),
      r = new tt(.025, .025, n.length(), 4);
    r.applyQuaternion(new Q().setFromUnitVectors(new b(0, 1, 0), n.normalize()));
    const h = o.add(i).multiplyScalar(.5);
    Fs(t, r, Qt.rope, [h.x, h.y, h.z])
  }
  Fs(t, new tt(.2, .25, .35, 8), Qt.rope, [0, 2.1, 0]);
  for (const s of [-.32, .32]) Fs(t, new tt(.2, .24, .55, 8), Qt.coat, [s, 1.25, .1]), Fs(t, new bs(.15, 1), Qt.skin, [s, 1.66, .1]);
  return an(t, l)
}

function X0(l) {
  const t = {
    position: [],
    normal: [],
    part: []
  };
  return Fs(t, new vr(.22, 1.1, 8), Qt.flame, [0, .55, 0]), an(t, l)
}
const Oe = 6,
  ca = 260,
  gi = 760,
  ua = .7,
  da = 1.6,
  je = new b,
  ko = new Q,
  he = new b,
  xi = new ht;
class K0 {
  constructor(t) {
    c(this, "envelope");
    c(this, "basket");
    c(this, "flame");
    c(this, "on", !1);
    c(this, "all", []);
    c(this, "next", 0);
    c(this, "clock", 0);
    const s = new B({
        side: bt
      }),
      e = G("part", "float"),
      o = G("own", "vec2"),
      i = g => H(g - .5, e).mul(H(e, g + .5)),
      n = ct,
      r = Qs(we(n.z, n.x).div(Math.PI * 2).add(.5).mul(12)).mod(3),
      h = o.x,
      a = (g, M, z) => I(I(g, M, H(.5, r)), z, H(1.5, r)),
      u = a(A(.85, .2, .12), A(.95, .75, .15), A(.95, .92, .85)),
      d = a(A(.12, .32, .7), A(.95, .95, .92), A(.15, .6, .35)),
      f = a(A(.6, .15, .6), A(.2, .65, .75), A(.95, .55, .15));
    let m = I(I(u, d, H(.33, h)), f, H(.66, h));
    m = I(m, A(.15, .12, .1), H(.5, n.y.sub(4.8).abs().mul(-1).add(.65)));
    const p = kt(n.mul(A(22, 30, 22))).mul(.2).add(.85);
    let y = m;
    y = I(y, A(.55, .38, .18).mul(p), i(Qt.wicker)), y = I(y, A(.3, .27, .22), i(Qt.rope)), y = I(y, A(.85, .62, .48), i(Qt.skin)), y = I(y, I(A(.2, .3, .55), A(.65, .2, .15), o.y), i(Qt.coat));
    const x = t.lit(y, gt(ls), xt, .25);
    s.colorNode = I(x, A(1.2, .7, .25), i(Qt.flame));
    const w = g => {
      const M = new pt(g, s, Oe);
      return M.count = 0, M.frustumCulled = !1, M
    };
    this.envelope = w(Y0(Oe)), this.basket = w(Z0(Oe)), this.flame = w(X0(Oe)), ms.springs.set("balloon", (g, M, z) => {
      if (!this.on) return null;
      for (const k of this.all)
        if (!(Math.hypot(g - k.x, M - (k.y + $o), z - k.z) > _e + .6)) return {
          owner: "balloon",
          id: k.id,
          x: k.x,
          y: k.y + $o + _e + .8,
          z: k.z,
          word: "BOING!"
        };
      return null
    })
  }
  get meshes() {
    return [this.envelope, this.basket, this.flame]
  }
  react(t) {
    const s = this.all.find(e => e.id === t.id);
    s && (s.squashV -= 6, s.over -= 1.5)
  }
  spawn(t, s, e) {
    const o = Math.random() * Math.PI * 2,
      i = ca + Math.random() * (gi - ca - 120),
      n = s ?? t.x + Math.cos(o) * i,
      r = e ?? t.z + Math.sin(o) * i,
      h = 12 + Math.random() * 8;
    return {
      id: this.next++,
      x: n,
      y: Math.min(K(n, r) + h, 22),
      z: r,
      over: h,
      phase: Math.random() * 6,
      palette: Math.random(),
      squash: 0,
      squashV: 0,
      burn: 0,
      nextBurn: 2 + Math.random() * 8,
      wave: 0
    }
  }
  standBy(t, s, e) {
    this.on = !0, this.all.length >= Oe && this.all.shift(), this.all.push(this.spawn(e, t, s))
  }
  update(t, s, e, o) {
    const i = this.on && o > 0;
    for (const a of this.meshes) a.visible = i;
    if (!i) {
      this.all = [];
      return
    }
    for (this.clock += t, this.all = this.all.filter(a => Math.hypot(a.x - s.x, a.z - s.z) < gi); this.all.length < 4;) this.all.push(this.spawn(s));
    const n = this.envelope.geometry.getAttribute("own").array,
      r = this.basket.geometry.getAttribute("own").array;
    let h = 0;
    for (const a of this.all) {
      a.x += Math.sin(ua) * da * t, a.z += Math.cos(ua) * da * t;
      const u = Math.min(K(a.x, a.z) + a.over + 1.5 * Math.sin(this.clock * .15 + a.phase), 24);
      a.y += (u - a.y) * (1 - Math.exp(-t * .3)), a.over += (14 - a.over) * t * .05, a.squashV += (-a.squash * 30 - a.squashV * 3) * t, a.squash += a.squashV * t, a.nextBurn -= t, a.nextBurn <= 0 && (a.burn = 1 + Math.random() * 1.5, a.nextBurn = 6 + Math.random() * 10), a.burn = Math.max(0, a.burn - t);
      const d = Math.hypot(e.x - a.x, e.y - a.y, e.z - a.z) < 30;
      a.wave += ((d ? 1 : 0) - a.wave) * (1 - Math.exp(-t * 2));
      const f = Math.hypot(a.x - s.x, a.z - s.z),
        m = Math.min(1, Math.max(0, (1 - f / gi) / .12)) * o;
      if (m <= 0) continue;
      const p = .03 * Math.sin(this.clock * .9 + a.phase) + .04 * a.wave * Math.sin(this.clock * 6);
      ko.setFromEuler(new Rs(p, a.phase, p * .6)), je.set(a.x, a.y, a.z), he.set(1 + a.squash * .25, 1 - a.squash * .35, 1 + a.squash * .25).multiplyScalar(m), this.envelope.setMatrixAt(h, xi.compose(je, ko, he)), he.setScalar(m), this.basket.setMatrixAt(h, xi.compose(je, ko, he)), je.y += 2.3 * m;
      const y = a.burn > 0 ? .8 + .4 * Math.sin(this.clock * 40 + a.phase) : .001;
      he.set(m, y * m, m), this.flame.setMatrixAt(h, xi.compose(je, ko, he)), n[h * 2] = a.palette, r[h * 2 + 1] = a.palette * 7 % 1, h++
    }
    for (const a of this.meshes) a.count = h, a.instanceMatrix.needsUpdate = !0, a.geometry.getAttribute("own").needsUpdate = !0
  }
  dispose() {
    ms.springs.delete("balloon");
    for (const t of this.meshes) t.geometry.dispose();
    this.envelope.material.dispose()
  }
}

function os(l, t, s, e = [0, 0, 0], o = [0, 0, 0]) {
  t.applyMatrix4(new ht().compose(new b(...e), new Q().setFromEuler(new Rs(...o)), new b(1, 1, 1))), t.computeVertexNormals();
  const i = t.index ? t.toNonIndexed() : t;
  l.position.push(...i.getAttribute("position").array), l.normal.push(...i.getAttribute("normal").array);
  for (let n = 0; n < i.getAttribute("position").count; n++) l.part.push(s);
  i !== t && i.dispose(), t.dispose()
}

function sr(l) {
  const t = new es;
  return t.setAttribute("position", new q(new Float32Array(l.position), 3)), t.setAttribute("normal", new q(new Float32Array(l.normal), 3)), t.setAttribute("part", new q(new Float32Array(l.part), 1)), t
}
const Ue = {
  hull: 0,
  dome: 1,
  lights: 2
};

function Q0() {
  const l = {
      position: [],
      normal: [],
      part: []
    },
    t = [];
  for (let s = 0; s <= 16; s++) {
    const e = s / 16,
      o = -Math.PI / 2 + e * Math.PI;
    t.push(new ye(Math.max(.01, .5 * Math.cos(o) ** .6), .09 * Math.sin(o) + (e > .5 ? .02 : 0)))
  }
  os(l, new Wi(t, 32), Ue.hull), os(l, new ge(.2, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2), Ue.dome, [0, .08, 0]);
  for (let s = 0; s < 10; s++) {
    const e = s / 10 * Math.PI * 2;
    os(l, new bs(.035, 1), Ue.lights, [Math.cos(e) * .44, 0, Math.sin(e) * .44])
  }
  return sr(l)
}
const is = {
  hide: 0,
  dark: 1,
  pink: 2,
  horn: 3
};

function J0() {
  const l = {
    position: [],
    normal: [],
    part: []
  };
  os(l, new ot(.9, .75, 1.7), is.hide, [0, 1, 0]), os(l, new ot(.5, .5, .6), is.hide, [0, 1.25, 1.05]), os(l, new ot(.42, .25, .2), is.pink, [0, 1.12, 1.4]);
  for (const t of [-1, 1]) {
    os(l, new tt(.03, .05, .25, 5), is.horn, [t * .2, 1.58, 1], [0, 0, t * -.6]), os(l, new ot(.22, .08, .12), is.dark, [t * .33, 1.38, .95]);
    for (const s of [-.6, .6]) os(l, new ot(.18, .65, .18), is.hide, [t * .3, .32, s]), os(l, new ot(.19, .1, .19), is.dark, [t * .3, .05, s])
  }
  return os(l, new tt(.025, .025, .7, 4), is.dark, [0, .95, -.95], [.3, 0, 0]), os(l, new bs(.16, 1), is.pink, [0, .55, .25]), sr(l)
}
const le = l => {
  const t = Math.min(1, Math.max(0, l));
  return t * t * (3 - 2 * t)
};
class tl {
  constructor(t) {
    c(this, "group", new Et);
    c(this, "onWord", () => {});
    c(this, "saucer");
    c(this, "beam");
    c(this, "cow");
    c(this, "clock", T(0));
    c(this, "beamOn", T(0));
    c(this, "mode", "off");
    c(this, "t", 0);
    c(this, "nextVisit", 50 + Math.random() * 60);
    c(this, "nextAbduction", 150 + Math.random() * 200);
    c(this, "trail", []);
    c(this, "time", 0);
    c(this, "from", new b);
    c(this, "away", new b);
    c(this, "spot", new b);
    c(this, "size", 1);
    c(this, "mooed", !1);
    {
      const s = new B,
        e = G("part", "float"),
        o = y => H(y - .5, e).mul(H(e, y + .5)),
        i = gt(ls),
        n = gt(xt.sub(Dt)),
        r = St(Jt(i, t), 0).mul(.8).add(.18),
        h = ts(St(Jt(Wo(n, i), t), 0), 24).mul(1.4),
        a = ct,
        u = kt(a.mul(A(60, 2, 60))).mul(.06).add(1),
        d = A(.62, .64, .68).mul(u).mul(r).add(h),
        f = A(.35, .95, .75).mul(.55).add(h),
        m = we(a.z, a.x).mul(1.6).add(this.clock.mul(9)),
        p = I(A(1.4, .3, .2), A(.3, 1.2, 1.4), zt(m).mul(.5).add(.5)).mul(H(0, zt(m.mul(2))).mul(.8).add(.4));
      s.colorNode = I(I(d, f, o(Ue.dome)), p, o(Ue.lights)), this.saucer = new X(Q0(), s)
    } {
      const s = new B({
          transparent: !0,
          depthWrite: !1,
          side: bt,
          blending: hs
        }),
        e = rs().y,
        o = zt(e.mul(28).sub(this.clock.mul(6))).mul(.25).add(.75);
      s.colorNode = A(.45, 1, .75).mul(O(.12).add(e.mul(.3))).mul(o).mul(this.beamOn);
      const i = new tt(.18, 1, 1, 24, 1, !0);
      i.translate(0, -.5, 0), this.beam = new X(i, s)
    } {
      const s = new B,
        e = G("part", "float"),
        o = u => H(u - .5, e).mul(H(e, u + .5)),
        n = C(.1, .2, kt(ct.mul(2.6).add(4)));
      let r = I(A(.92, .9, .86), A(.06, .05, .05), n);
      r = I(r, A(.06, .05, .05), o(is.dark)), r = I(r, A(.85, .55, .55), o(is.pink)), r = I(r, A(.85, .82, .7), o(is.horn));
      const h = gt(ls),
        a = qt(h.y.mul(.6).add(.5), .15, 1).mul(this.beamOn.mul(1.1).add(.15)).add(.05);
      s.colorNode = r.mul(a).add(A(.05, .12, .08).mul(this.beamOn)), this.cow = new X(J0(), s)
    }
    for (const s of [this.saucer, this.beam, this.cow]) s.frustumCulled = !1, s.visible = !1, this.group.add(s)
  }
  visit() {
    this.nextVisit = 0
  }
  abduct() {
    this.nextAbduction = 0
  }
  update(t, s, e, o, i, n) {
    if (this.time += t, this.clock.value += t, this.t += t, i)
      for (this.trail.push({
          t: this.time,
          x: s.x,
          y: s.y,
          z: s.z
        }); this.trail.length && this.trail[0].t < this.time - 3;) this.trail.shift();
    else this.trail = [];
    this.mode === "off" && (i ? (this.nextVisit -= t, this.nextVisit <= 0 && this.start("follow", s, e, o)) : n && (this.nextAbduction -= t, this.nextAbduction <= 0 && this.start("abduct", s, e, o))), (this.mode === "follow" || this.mode === "leave") && !i && this.stop(), this.mode === "abduct" && i && this.stop(), this.mode === "follow" ? this.follow(s, o) : this.mode === "leave" ? this.leave() : this.mode === "abduct" && this.abducting()
  }
  start(t, s, e, o) {
    if (this.mode = t, this.t = 0, this.mooed = !1, this.size = o, this.saucer.visible = !0, t === "follow") this.from.set(s.x - e.z * o * 60, s.y + o * 25, s.z + e.x * o * 60);
    else {
      const i = s.x + e.x * 70,
        n = s.z + e.z * 70;
      this.spot.set(i, K(i, n), n), this.from.set(i - 120, this.spot.y + 140, n + 40)
    }
  }
  stop() {
    this.mode = "off", this.saucer.visible = this.beam.visible = this.cow.visible = !1, this.beamOn.value = 0, this.nextVisit = 60 + Math.random() * 80, this.nextAbduction = 200 + Math.random() * 300
  }
  place(t, s, e = 0) {
    this.saucer.position.copy(t), this.saucer.scale.setScalar(s), this.saucer.rotation.set(e, this.time * 3, e * .5)
  }
  follow(t, s) {
    this.size += (s - this.size) * .05;
    const e = this.size * 2.2,
      o = this.trail.find(r => r.t >= this.time - .9) ?? this.trail[0],
      i = o ? this.away.set(o.x, o.y, o.z) : this.away.copy(t);
    i.y += e * .6 + Math.sin(this.time * 2.3) * e * .15;
    const n = this.from.clone().lerp(i, le(this.t / 1.6));
    this.place(n, e, Math.sin(this.time * 1.7) * .25), this.t > 14 && (this.mode = "leave", this.t = 0, this.from.copy(n), this.away.set(Math.random() - .5, .6, Math.random() - .5).normalize(), this.onWord(n, "ZOOM!"))
  }
  leave() {
    const t = this.size * 2.2,
      s = this.from.clone().addScaledVector(this.away, t * 140 * this.t * this.t);
    this.place(s, t * Math.max(.01, 1 - this.t / 1.2), .4), this.t > 1.2 && this.stop()
  }
  abducting() {
    const t = this.t,
      s = this.spot.clone();
    s.y += 16;
    const e = 9;
    let o;
    t < 3 ? o = this.from.clone().lerp(s, le(t / 3)) : t < 12 ? o = s.clone().add(new b(0, Math.sin(t * 1.3) * .3, 0)) : o = s.clone().add(new b(-((t - 12) ** 2) * 60, (t - 12) ** 2 * 40, 0)), this.place(o, e, t < 3 ? (1 - t / 3) * .4 : 0);
    const i = le((t - 3) / .8) * (1 - le((t - 11) / .6));
    this.beamOn.value = i, this.beam.visible = i > .01, this.beam.position.copy(o), this.beam.position.y -= .3, this.beam.scale.set(6, o.y - this.spot.y + .5, 6);
    const n = le((t - 4.2) / 6.3);
    this.cow.visible = t > 0 && t < 11, t > 4.2 && !this.mooed && (this.mooed = !0, this.onWord(this.spot.clone().setY(this.spot.y + 3), "MOO?!")), this.cow.position.set(this.spot.x, this.spot.y + n * (16 - 1.6), this.spot.z), this.cow.rotation.set(n * .4, .6 + n * 2.5, n * .3), this.cow.scale.setScalar(1.6 * (1 - le((t - 10.3) / .6))), t > 14 && this.stop()
  }
  dispose() {
    for (const t of [this.saucer, this.beam, this.cow]) t.geometry.dispose(), t.material.dispose()
  }
}
const As = {
    every: 1.2,
    more: 3,
    near: 45,
    far: 260,
    side: .55,
    width: 2.8,
    life: .55
  },
  Ds = 220;

function Ui(l, t, s, e, o) {
  if (s === 0) {
    o.push(t.clone());
    return
  }
  const i = l.clone().lerp(t, .4 + Math.random() * .2),
    n = l.distanceTo(t) * e;
  i.x += (Math.random() - .5) * n, i.y += (Math.random() - .5) * n * .4, i.z += (Math.random() - .5) * n, Ui(l, i, s - 1, e, o), Ui(i, t, s - 1, e, o)
}

function bi(l, t, s, e) {
  const o = [l.clone()];
  return Ui(l, t, s, e, o), o
}
class sl {
  constructor() {
    c(this, "mesh");
    c(this, "flash", 0);
    c(this, "onStrike", () => {});
    c(this, "position", new Float32Array(Ds * 4 * 3));
    c(this, "bright", new Float32Array(Ds * 4));
    c(this, "pieces", []);
    c(this, "age", 1 / 0);
    c(this, "pulses", []);
    c(this, "wait", 2 + Math.random() * 3);
    c(this, "side", new b);
    c(this, "along", new b);
    c(this, "toEye", new b);
    const t = new Float32Array(Ds * 4),
      s = new Uint16Array(Ds * 6);
    for (let u = 0; u < Ds; u++) {
      t.set([-1, 1, -1, 1], u * 4);
      const d = u * 4;
      s.set([d, d + 1, d + 2, d + 1, d + 3, d + 2], u * 6)
    }
    const e = new es,
      o = new q(this.position, 3),
      i = new q(this.bright, 1);
    o.setUsage(ss), i.setUsage(ss), e.setAttribute("position", o), e.setAttribute("bright", i), e.setAttribute("across", new q(t, 1)), e.setIndex(new q(s, 1));
    const n = new B({
        transparent: !0,
        depthWrite: !1,
        side: bt
      }),
      r = wt(G("across", "float")),
      h = G("bright", "float"),
      a = O(1).sub(C(.1, .26, r));
    n.colorNode = I(A(.32, .3, .95), A(1.1, 1.12, 1.2), a), n.opacityNode = a.add(O(1).sub(r).pow(1.6).mul(.75)).mul(h).min(1), this.mesh = new X(e, n), this.mesh.frustumCulled = !1, this.mesh.visible = !1, this.mesh.renderOrder = 6
  }
  strike(t, s) {
    const e = [],
      o = t.clone().add(new b((Math.random() - .5) * 30, 0, (Math.random() - .5) * 30));
    o.y = s + 3;
    const i = bi(o, t, 5, .32),
      n = As.width;
    for (let a = 1; a < i.length; a++) e.push({
      a: i[a - 1],
      b: i[a],
      width: n,
      branch: !1
    });
    const r = 3 + Math.floor(Math.random() * 4);
    for (let a = 0; a < r; a++) {
      const u = i[1 + Math.floor(Math.random() * i.length * .7)],
        d = u.y - t.y,
        f = u.clone().add(new b((Math.random() - .5) * d * .9, -d * (.25 + Math.random() * .45), (Math.random() - .5) * d * .9)),
        m = bi(u, f, 3, .4);
      for (let p = 1; p < m.length; p++) e.push({
        a: m[p - 1],
        b: m[p],
        width: n * .55,
        branch: !0
      });
      if (Math.random() < .4) {
        const p = m[Math.floor(m.length / 2)],
          y = p.clone().add(new b((Math.random() - .5) * d * .4, -d * .2, (Math.random() - .5) * d * .4)),
          x = bi(p, y, 2, .45);
        for (let w = 1; w < x.length; w++) e.push({
          a: x[w - 1],
          b: x[w],
          width: n * .35,
          branch: !0
        })
      }
    }
    this.pieces = e.slice(0, Ds), this.age = 0, this.pulses = [0];
    const h = Math.floor(Math.random() * 3);
    for (let a = 0; a < h; a++) this.pulses.push(.09 + a * .11 + Math.random() * .06)
  }
  update(t, s, e, o, i, n) {
    if (e) {
      if (this.wait -= t, this.wait <= 0) {
        this.wait = As.every + Math.random() * As.more;
        const m = s.position,
          p = As.near + Math.random() * (As.far - As.near),
          y = (Math.random() * 2 - 1) * As.side * p,
          x = m.x + o.x * p + o.z * y,
          w = m.z + o.z * p - o.x * y,
          g = new b(x, n(x, w), w);
        g.y < i - 6 && (this.strike(g, i), this.onStrike(g, Math.hypot(x - m.x, w - m.z)))
      }
    } else this.wait = Math.max(this.wait, 1.5);
    if (this.age > As.life) {
      this.mesh.visible = !1, this.flash = 0;
      return
    }
    this.age += t;
    let r = 0;
    for (const m of this.pulses) {
      const p = this.age - m;
      p >= 0 && (r = Math.max(r, Math.exp(-p / .05)))
    }
    const h = .35 * Math.max(0, 1 - this.age / As.life) * (this.age > 0 ? 1 : 0),
      a = Math.max(r, h),
      u = Math.exp(-this.age / .07);
    this.flash = r, this.mesh.visible = !0;
    const d = s.position,
      f = this.pieces.length;
    for (let m = 0; m < Ds; m++) {
      const p = m * 12;
      if (m >= f) {
        this.bright.fill(0, m * 4, m * 4 + 4), this.position.fill(0, p, p + 12);
        continue
      }
      const y = this.pieces[m];
      this.along.copy(y.b).sub(y.a);
      const x = this.along.length();
      this.along.divideScalar(x || 1), this.toEye.copy(d).sub(y.a), this.side.copy(this.toEye).cross(this.along).normalize().multiplyScalar(y.width / 2);
      const w = this.along.x * y.width * .25,
        g = this.along.y * y.width * .25,
        M = this.along.z * y.width * .25,
        z = y.a.x - w,
        k = y.a.y - g,
        j = y.a.z - M,
        E = y.b.x + w,
        S = y.b.y + g,
        L = y.b.z + M,
        N = this.side;
      this.position.set([z - N.x, k - N.y, j - N.z, z + N.x, k + N.y, j + N.z, E - N.x, S - N.y, L - N.z, E + N.x, S + N.y, L + N.z], p);
      const F = y.branch ? r * u : a;
      this.bright.fill(F, m * 4, m * 4 + 4)
    }
    this.mesh.geometry.getAttribute("position").needsUpdate = !0, this.mesh.geometry.getAttribute("bright").needsUpdate = !0
  }
  dispose() {
    this.mesh.geometry.dispose(), this.mesh.material.dispose()
  }
}
const el = be(),
  ol = 420,
  ma = 7300,
  fa = 80;

function pa(l, t, s) {
  const e = new Float32Array((t + 1) * s * 3);
  for (let r = 0; r <= t; r++) {
    const h = l > 0 ? l * (ma / l) ** (r / t) : ma * (r / t) ** 1.6;
    for (let a = 0; a < s; a++) {
      const u = a / s * Math.PI * 2;
      e.set([Math.cos(u) * h, 0, Math.sin(u) * h], (r * s + a) * 3)
    }
  }
  const o = new Uint32Array(t * s * 6);
  let i = 0;
  for (let r = 0; r < t; r++)
    for (let h = 0; h < s; h++) {
      const a = r * s + h,
        u = r * s + (h + 1) % s;
      o.set([a, u, a + s, u, u + s, a + s], i), i += 6
    }
  const n = new es;
  return n.setAttribute("position", new q(e, 3)), n.setIndex(new q(o, 1)), n
}
class il {
  constructor({
    meadow: t,
    amount: s,
    limb: e,
    stars: o = 2600,
    radius: i
  }) {
    c(this, "group", new Et);
    c(this, "amount");
    c(this, "limb");
    c(this, "moonAt", new b(.35, -.3, .9).normalize());
    c(this, "meadow");
    c(this, "land");
    c(this, "weather");
    c(this, "stars");
    c(this, "halo");
    c(this, "moon");
    c(this, "air");
    c(this, "radius");
    c(this, "showMoon", !0);
    c(this, "showStars", !0);
    c(this, "starShow", T(1));
    c(this, "airShows", T(0));
    c(this, "far", T(1500));
    c(this, "look", {
      sea: T(new b(.04, .27, .33)),
      deep: T(new b(.008, .04, .15)),
      woods: T(new b(.04, .15, .045)),
      dry: T(new b(.5, .36, .17)),
      snow: T(new b(.92, .94, .97)),
      wetter: T(0),
      seaGlow: T(0),
      weather: T(new b(.93, .94, .96)),
      cover: T(1)
    });
    c(this, "right", T(new b(1, 0, 0)));
    c(this, "up", T(new b(0, 1, 0)));
    c(this, "clock", T(0));
    this.meadow = t, this.radius = i, this.amount = s, this.limb = e;
    const {
      centre: n,
      curve: r,
      sun: h
    } = t, a = f => gt(A(f.x.sub(n.x).mul(r), f.y.mul(r).add(1), f.z.sub(n.y).mul(r))), u = f => St(C(qt(t.rim, 470, 1080).add(30), qt(t.rim, 470, 1080).add(630), f.sub(n).length()), C(.15, .7, t.flatten)), d = (f, m) => {
      const p = this.look,
        y = A(f.x, 0, f.y),
        x = u(f),
        w = Ht(y.mul(9e-4), 4, 2, .5),
        g = C(.05, .5, kt(y.mul(.0043))),
        M = C(.15, .7, kt(y.mul(.0015).add(31))),
        z = C(.5, .72, w);
      let k = I(m, m.mul(m).mul(1.9), x.mul(.6));
      return k = I(k, p.woods, g.mul(x).mul(.8)), k = I(k, p.dry, M.mul(x).mul(.7)), k = I(k, p.snow, z.mul(x)), k
    };
    t.tint = d;
    {
      const f = new B,
        m = ct.xz,
        p = kr(zr(Ar(St(m.length().mul(.03), 1)))),
        y = Qs(m.add(n).div(p).add(.5)).mul(p),
        x = t.drawn(y),
        g = O(1).sub(C(t.rim, t.rim.add(80), m.length())).mul(m.length().mul(.005).add(1.5));
      f.positionNode = t.bend(A(y.x, x.sub(g), y.y));
      const M = Fe(y),
        z = Fe(x),
        k = M.sub(n).length(),
        j = t.sunk(M),
        E = A(M.x, 0, M.y),
        S = qt(t.rim, 470, 1080),
        L = Ht(E.mul(9e-4), 4, 2, .5),
        N = O(1).sub(C(S.add(90), S.add(730), k)),
        F = this.look,
        $ = L.sub(.12).sub(F.wetter).add(N.mul(1.5)),
        P = C(-.015, .03, $),
        V = O(1).sub(C(-.4, 0, $)),
        _ = I(F.sea, F.deep, V),
        D = C(S.add(30), S.add(630), k),
        ut = de(M),
        nt = .4,
        Lt = gt(A(de(M.sub(Rt(nt, 0))).sub(de(M.add(Rt(nt, 0)))), 2 * nt, de(M.sub(Rt(0, nt))).sub(de(M.add(Rt(0, nt)))))),
        Mt = St(St(D, j), O(1).sub(P)),
        st = d(M, t.turf(M, ut.mul(j.oneMinus()), Ra(M).length())),
        Ft = a(xt),
        Bt = gt(xt.sub(Dt)),
        Pt = ts(qt(Jt(Ft, gt(h.sub(Bt))), 0, 1), 90).mul(O(1).sub(P));
      f.colorNode = t.lit(I(_, st, P).add(Pt.mul(2.5).mul(O(1).sub(F.seaGlow.min(1)))), gt(I(Lt, A(0, 1, 0), Mt)), A(M.x, I(z, 10, this.amount), M.y), D.oneMinus().mul(.5), !1, xt).add(_.mul(O(1).sub(P)).mul(F.seaGlow)), f.opacityNode = H(t.rim.sub(48), k), f.alphaTest = .5, this.land = new X(pa(ol, 120, 256), f), this.land.frustumCulled = !1
    } {
      const f = new B({
          transparent: !0,
          depthWrite: !1,
          side: bt
        }),
        m = ct.xz.add(n);
      f.positionNode = t.bend(A(m.x, fa, m.y));
      const p = Fe(m),
        y = p.sub(n).length(),
        x = A(p.x.add(this.clock.mul(3)), 0, p.y).mul(.0011),
        w = x.add(A(kt(x.mul(.6).add(11)), 0, kt(x.mul(.6).add(47))).mul(.9)),
        g = Ht(w, 5, 2.1, .55);
      f.colorNode = t.lit(this.look.weather, A(0, 1, 0), A(p.x, fa, p.y), .2, !1, xt), f.opacityNode = C(.16, .5, g).mul(this.look.cover).mul(I(.55, 1, C(300, 1e3, y))).mul(this.amount), this.weather = new X(pa(0, 64, 144), f), this.weather.frustumCulled = !1, this.weather.renderOrder = 5
    } {
      const f = new Float32Array(o * 4),
        m = new Float32Array(o * 3);
      let p = 7;
      const y = () => (p = p * 1664525 + 1013904223 >>> 0, p / 4294967296),
        x = new b(.35, .8, .5).normalize(),
        w = new b;
      for (let E = 0; E < o; E++) {
        do w.set(y() * 2 - 1, y() * 2 - 1, y() * 2 - 1); while (w.lengthSq() > 1 || w.lengthSq() < .01);
        w.normalize(), E % 2 && (w.addScaledVector(x, -w.dot(x) * (.7 + y() * .28)), w.normalize());
        const S = y() ** 5;
        f.set([w.x, w.y, w.z, .0011 + S * .0028], E * 4);
        const L = y(),
          N = .5 + S * 3.2;
        m.set([N * (.8 + L * .3), N * (.85 + Math.abs(L - .5) * .1), N * (1.1 - L * .35)], E * 3)
      }
      const g = new Vt(2, 2);
      g.setAttribute("star", new Ot(f, 4)), g.setAttribute("tone", new Ot(m, 3));
      const M = new B({
          transparent: !0,
          depthWrite: !1,
          blending: hs
        }),
        z = G("star", "vec4"),
        k = ct.xy;
      M.positionNode = Dt.add(z.xyz.mul(this.far)).add(this.right.mul(k.x).add(this.up.mul(k.y)).mul(z.w.mul(this.far)));
      const j = O(1).sub(C(.25, 1, rs().sub(.5).length().mul(2)));
      M.colorNode = G("tone", "vec3").mul(j).mul(this.amount).mul(this.starShow), this.stars = new pt(g, M, o), this.stars.frustumCulled = !1, this.stars.renderOrder = 1
    } {
      const f = new B({
        transparent: !0,
        depthWrite: !1,
        side: Sr,
        blending: hs
      });
      f.positionNode = Dt.add(ct.mul(this.far.mul(1.04)));
      const m = gt(xt.sub(Dt)),
        p = O(1).div(St(r, 1e-6)),
        y = A(n.x, p.negate(), n.y),
        x = y.sub(Dt),
        w = x.length(),
        g = Jt(x, m),
        M = Ea(St(w.mul(w).sub(g.mul(g)), 0)),
        z = St(I(w, M, H(0, g)).sub(p), 0),
        k = it(z.div(-26)).add(it(z.div(-120)).mul(.22)),
        j = gt(Dt.add(m.mul(St(g, 0))).sub(y)),
        E = C(-.3, .35, Jt(j, h));
      f.colorNode = this.limb.mul(k).mul(E.mul(.94).add(.06)).mul(this.amount), this.halo = new X(new ge(1, 48, 32), f), this.halo.frustumCulled = !1, this.halo.renderOrder = 2
    } {
      const f = new B({
          transparent: !0,
          depthWrite: !1
        }),
        m = ct,
        p = O(1).sub(C(.05, .3, Fa(m.mul(3.3)))),
        y = C(0, .5, Ht(m.mul(1.4), 3, 2, .5)),
        x = O(.62).sub(y.mul(.22)).sub(p.mul(.16)).add(kt(m.mul(14)).mul(.04)),
        w = C(-.04, .25, Jt(ls, h));
      f.colorNode = A(1, .98, .93).mul(x).mul(w.mul(1.5).add(.025)), f.opacityNode = this.amount, this.moon = new X(new ge(1, 40, 28), f), this.moon.frustumCulled = !1, this.moon.renderOrder = 3
    }
    this.air = new Fr({
      colour: [.16, .4, 1],
      height: .07,
      strength: 1.1
    }, i, 0), this.air.fade.value = 0, this.group.add(this.land, this.weather, this.stars, this.halo, this.moon, this.air.group), this.group.visible = !1
  }
  update(t, s, e) {
    this.clock.value += t;
    const o = this.amount.value > .002;
    if (this.land.visible = this.meadow.curve.value > 0, this.weather.visible = this.halo.visible = o, this.stars.visible = o && this.showStars, this.moon.visible = o && this.showMoon, this.group.visible = this.land.visible, !this.group.visible) return;
    const i = e * .8;
    this.far.value = i;
    const n = s.matrixWorld.elements;
    this.right.value.set(n[0], n[1], n[2]), this.up.value.set(n[4], n[5], n[6]), this.moon.position.copy(s.position).addScaledVector(this.moonAt, i * .9), this.moon.scale.setScalar(i * .9 * .062);
    const r = this.meadow.centre.value;
    this.air.group.position.set(r.x, -this.radius, r.y);
    const h = s.position.distanceTo(this.air.group.position) > this.radius * 1.075;
    this.air.fade.value = this.airShows.value * this.amount.value, this.air.group.visible = !el && h && this.air.fade.value > .01, this.air.update(s.position)
  }
  dispose() {
    for (const t of this.air.owned) t.dispose();
    for (const t of [this.land, this.weather, this.stars, this.halo, this.moon]) t.geometry.dispose(), t.material.dispose()
  }
}
const Ut = be(),
  nl = Ut ? 1 : 1.5,
  To = 60,
  Mi = 30,
  al = 54,
  vi = 30,
  zo = 1.45,
  rl = .1,
  ki = .45,
  Ce = typeof matchMedia < "u" && matchMedia("(prefers-reduced-motion: reduce)").matches,
  ws = 2400,
  ya = ws / 1.4,
  zi = 3e3,
  Ai = 3e3,
  wa = 140,
  hl = 560,
  ga = 260,
  ll = 780,
  xa = 110,
  cl = 260,
  Si = 1800,
  ul = 8e3,
  Ni = 40,
  dl = 4.2,
  ba = 70,
  _o = null,
  Oo = null,
  Ma = 15,
  er = typeof location < "u" && /[?&]auto(?![\w=])/.test(location.search + location.hash),
  va = er || !Ce && !_o && !Oo && !(typeof location < "u" && /[?&]debug\b/.test(location.search + location.hash)),
  yt = l => U.smoothstep(l, 0, 1),
  dt = (l, t = 1) => new R(l).multiplyScalar(t),
  Ao = (l, t) => new b(Math.cos(l) * Math.sin(t), Math.sin(l), Math.cos(l) * Math.cos(t)),
  ka = 3,
  ml = 5,
  fl = ["cosmonaut", "rover", "lander", "scarecrow", "pump", "balloon", "ufo", "cow"],
  at = [{
    name: "Dawn",
    mist: .85,
    light: {
      sun: Ao(.2, .75),
      sunColour: dt("#ff9a78", 3.2),
      zenith: dt("#2c4aa8"),
      horizon: dt("#f4b79c"),
      under: dt("#a79a9c"),
      skyLight: dt("#8f9be0", 1.15),
      bounce: dt("#a890a0", .6)
    }
  }, {
    name: "Day",
    light: {
      sun: Ao(.6, .55),
      sunColour: dt("#fff0d8", 2.6),
      zenith: dt("#2a6cd0"),
      horizon: dt("#b6d4ee"),
      under: dt("#8fb3a6"),
      skyLight: dt("#a9c4ea", 1),
      bounce: dt("#9fb08a", .7)
    }
  }, {
    name: "Dusk",
    mist: .12,
    light: {
      sun: Ao(.14, -.6),
      sunColour: dt("#ff7436", 3.4),
      zenith: dt("#27286b"),
      horizon: dt("#e88a58"),
      under: dt("#8a6a78"),
      skyLight: dt("#a088c8", 1.1),
      bounce: dt("#a8627c", .55)
    }
  }, {
    name: "Night",
    stars: 1,
    mist: .4,
    light: {
      sun: Ao(.7, 2.4),
      sunColour: dt("#b9c8ff", 1.5),
      zenith: dt("#060a22"),
      horizon: dt("#1d2a55"),
      under: dt("#121a38"),
      skyLight: dt("#3f50a0", .75),
      bounce: dt("#1c2550", .45)
    }
  }],
  Ls = (() => {
    var t;
    const l = typeof location > "u" ? NaN : Number(new URLSearchParams(location.search).get("time") ?? ((t = /[?&]time=(\d)/.exec(location.hash)) == null ? void 0 : t[1]) ?? NaN);
    return l >= 0 && l < at.length ? Math.floor(l) : 0
  })(),
  Ii = ["sunColour", "zenith", "horizon", "under", "skyLight", "bounce"],
  Ee = l => ({
    sun: l.sun.clone(),
    sunColour: l.sunColour.clone(),
    zenith: l.zenith.clone(),
    horizon: l.horizon.clone(),
    under: l.under.clone(),
    skyLight: l.skyLight.clone(),
    bounce: l.bounce.clone()
  }),
  za = ["#2f6b24", "#4d8a2a", "#6d9a2c", "#8a8f2a"].map(l => new R(l)),
  pl = ["#f2efe0", "#ffbd10", "#f24d80", "#6b57f2"].map(l => new R(l)),
  yl = ["#3c8128", "#6d9a33", "#9fb646"].map(l => new R(l)),
  Aa = new R("#f4f1e6"),
  wl = new R("#17140f"),
  Ti = [new R(1, .75, .3), new R(1, .4, .08)],
  So = l => l[Math.floor(Math.random() * l.length)];

function gl() {
  const l = [],
    t = [],
    s = (o, i, n) => {
      for (let r = 0; r < 10; r++) {
        const h = a => {
          const u = a / 10 * Math.PI * 2 + Math.PI / 2,
            d = (a % 2 ? .46 : 1) * o;
          return [Math.cos(u) * d, Math.sin(u) * d, i]
        };
        l.push(0, 0, i, ...h(r), ...h(r + 1));
        for (let a = 0; a < 3; a++) t.push(n.r, n.g, n.b)
      }
    };
  s(1.32, -.03, new R("#15131b")), s(1, 0, new R("#ffd84a").multiplyScalar(1.15));
  const e = new es;
  return e.setAttribute("position", new q(new Float32Array(l), 3)), e.setAttribute("color", new q(new Float32Array(t), 3)), e
}
const Sa = 3;
class xl {
  constructor(t, s) {
    c(this, "stage");
    c(this, "cb");
    c(this, "sea");
    c(this, "meadow");
    c(this, "space");
    c(this, "out", T(0));
    c(this, "limb", T(new b(.5, .7, 1)));
    c(this, "seen", Ee(at[Ls].light));
    c(this, "outBefore", -1);
    c(this, "glare", .5);
    c(this, "round", 0);
    c(this, "above", .6);
    c(this, "adrift", 0);
    c(this, "roll2", 0);
    c(this, "system", null);
    c(this, "where", "home");
    c(this, "zoom", new Ph);
    c(this, "rise", 0);
    c(this, "swung", 0);
    c(this, "other", null);
    c(this, "zoomBody", "");
    c(this, "galaxyId", "home");
    c(this, "clusterView", new Rh(Ai));
    c(this, "galaxy", null);
    c(this, "star", "home");
    c(this, "ground", {
      star: "home",
      body: "verdance",
      trip: 0
    });
    c(this, "biome", Js.verdance);
    c(this, "tinted", Ee(at[0].light));
    c(this, "galaxyView", new zh(zi));
    c(this, "toldGalaxy", !1);
    c(this, "devGalaxy", _o === "galaxy");
    c(this, "trips", 0);
    c(this, "joined", !1);
    c(this, "visited", !1);
    c(this, "slung", 0);
    c(this, "pinned", !1);
    c(this, "bendAt", new b);
    c(this, "plane", {
      across: new b(1, 0, 0),
      up: new b(0, 1, 0),
      normal: new b(0, 0, 1),
      lx: 0,
      ly: 1
    });
    c(this, "wide", {
      at: new b,
      look: new b,
      set: !1
    });
    c(this, "dive", 0);
    c(this, "growth", 1);
    c(this, "devSpace", _o);
    c(this, "trace", []);
    c(this, "turnedTo", 0);
    c(this, "flapped", 10);
    c(this, "moons");
    c(this, "streak");
    c(this, "bird", new Ka);
    c(this, "flock");
    c(this, "flight", new oh);
    c(this, "sunLight");
    c(this, "skyLight");
    c(this, "light", Ee(at[Ls].light));
    c(this, "from", Ee(at[Ls].light));
    c(this, "to", at[Ls].light);
    c(this, "turning", 1);
    c(this, "time", Ls);
    c(this, "starsFrom", 0);
    c(this, "mistFrom", 0);
    c(this, "feathers", []);
    c(this, "nextFeather", 0);
    c(this, "owned", []);
    c(this, "removers", []);
    c(this, "stop");
    c(this, "held", !1);
    c(this, "steer", 0);
    c(this, "keys", new Set);
    c(this, "turningBy", 0);
    c(this, "touched", !1);
    c(this, "auto", null);
    c(this, "idle", -1);
    c(this, "clock", 0);
    c(this, "phase", 0);
    c(this, "beat", 1);
    c(this, "tuck", 0);
    c(this, "fan", .4);
    c(this, "intro", 0);
    c(this, "pitch", 0);
    c(this, "roll", 0);
    c(this, "spin", 0);
    c(this, "yawBefore", 0);
    c(this, "eyeY", 0);
    c(this, "fov", To);
    c(this, "shaken", 10);
    c(this, "stun", 0);
    c(this, "jolt", 0);
    c(this, "over", 1);
    c(this, "twirl", 0);
    c(this, "twirlWay", 1);
    c(this, "squash", 0);
    c(this, "squashV", 0);
    c(this, "askew", 0);
    c(this, "dizzy", 0);
    c(this, "vyBefore", 0);
    c(this, "stars", []);
    c(this, "swoops", 0);
    c(this, "best", 0);
    c(this, "factsIn", 0);
    c(this, "events", []);
    c(this, "at", new b);
    c(this, "tmp", new b);
    c(this, "tmp2", new b);
    c(this, "thermals", new Hr(Ut ? 110 : 240));
    c(this, "fireflies", new Yr(Ut ? 300 : 700));
    c(this, "kites");
    c(this, "starlings");
    c(this, "orbiters");
    c(this, "herd");
    c(this, "steads", null);
    c(this, "reactions", new Map);
    c(this, "cosmonauts");
    c(this, "moonThings");
    c(this, "balloons");
    c(this, "ufo");
    c(this, "balloonsAlways", !1);
    c(this, "flecks");
    c(this, "vapour");
    c(this, "flame");
    c(this, "fire", new Gh);
    c(this, "lightning", new sl);
    c(this, "flashEl", null);
    c(this, "heat", 0);
    c(this, "wakeDue", 0);
    c(this, "sparkDue", 0);
    c(this, "baaIn", 0);
    c(this, "flourish", 1);
    c(this, "pin", null);
    c(this, "spot", (t, s, e) => this.spotIn(this.unit, t, s, e));
    c(this, "told", !1);
    c(this, "calm", {
      x: 0,
      y: 0,
      size: 16,
      vx: 0,
      vy: 0,
      vs: 0
    });
    c(this, "focusOn", "");
    c(this, "aheadOn", "");
    c(this, "aheadFor", 0);
    c(this, "toldCluster", !1);
    c(this, "dropping", !1);
    c(this, "dev", {
      world: (t, s = "home") => {
        this.ground = {
          star: s,
          body: t,
          trip: this.trips
        }, this.biome = Ho(t, s), this.applyWorld(), this.toValley()
      },
      time: t => this.setTime(t),
      space: () => {
        this.system || (this.toValley(), this.devSpace = "sling")
      },
      galaxy: () => {
        this.where !== "galaxy" && (this.system ? this.toGalaxy() : (this.devGalaxy = !0, this.dev.space()))
      },
      cluster: () => {
        if (this.where !== "cluster") {
          if (this.where !== "galaxy") {
            this.dev.galaxy(), this.devThen = () => this.dev.cluster();
            return
          }
          this.toCluster()
        }
      },
      galaxyIn: t => {
        if (this.where !== "cluster") {
          this.dev.cluster(), this.devThen = () => this.dev.galaxyIn(t);
          return
        }
        const s = this.system,
          e = s.bodies.filter(i => Ns.has(i.id) && i.id !== "home"),
          o = s.bodies.find(i => i.id === t) ?? e[Math.floor(Math.random() * e.length)];
        this.intoGalaxy(o)
      },
      galaxyOf: t => {
        Ns.size || Pi();
        const s = [...Ns].filter(([o, i]) => o !== "home" && i.type === t),
          e = s[Math.floor(Math.random() * s.length)];
        this.dev.galaxyIn(e == null ? void 0 : e[0])
      },
      star: () => {
        if (this.where !== "galaxy") {
          this.dev.galaxy(), this.devThen = () => this.dev.star();
          return
        }
        const s = this.system.bodies.filter(o => o.kind === "star"),
          e = s[Math.floor(Math.random() * s.length)];
        this.intoStar(e)
      },
      dive: t => {
        const s = this.system,
          e = this.where === "galaxy" || this.where === "cluster",
          o = s && !e ? s.bodies.find(a => a.id === t) : null;
        if (!o || !s) {
          const a = Fi().some(u => u.id === t);
          if (!s) this.dev.space();
          else if (this.where === "cluster") this.dev.galaxyIn("home");
          else if (this.where !== "galaxy") this.toGalaxy();
          else {
            const u = f => this.galaxyId === "home" ? f.id : `${this.galaxyId}/${f.id}`,
              d = a ? s.bodies.find(f => f.kind === "home") : s.bodies.find(f => f.kind === "star" && qa(u(f)).some(m => m.id === t));
            if (!d) return;
            this.intoStar(d)
          }
          this.devThen = () => this.dev.dive(t);
          return
        }
        if (o.kind === "home") {
          s.put(o.x + o.r * 2.4, o.y, -9, 0);
          return
        }
        const i = s.x - o.x,
          n = s.y - o.y,
          r = Math.hypot(i, n) || 1,
          h = o.r * 3;
        s.put(o.x + i / r * h, o.y + n / r * h, -i / r * 9 + o.vx, -n / r * 9 + o.vy)
      },
      show: t => {
        var a;
        const e = ["cosmonaut", "rover", "lander"].includes(t) ? "pale" : "verdance",
          o = at.findIndex(u => u.name === "Night"),
          i = at.findIndex(u => u.name === "Day");
        if (t === "ufo") {
          this.system ? this.ufo.visit() : (this.dev.space(), this.devThen = () => this.ufo.visit());
          return
        }(this.system || this.ground.body !== e) && this.dev.world(e);
        const n = this.flight,
          r = u => ({
            x: n.x + Math.sin(n.yaw) * u,
            z: n.z + Math.cos(n.yaw) * u
          });
        if (t === "cow") {
          this.setTime(o), this.ufo.abduct();
          return
        }
        if (t === "balloon") {
          ["Dawn", "Day"].includes(at[this.time].name) || this.setTime(i), this.balloonsAlways = !0;
          const u = r(70);
          this.balloons.standBy(u.x, u.z, this.stage.camera.position);
          return
        }
        if (t === "scarecrow" || t === "pump") {
          const u = (a = this.steads) == null ? void 0 : a.nearest(t, n);
          u && (n.x = u.x - Math.sin(n.yaw) * 45, n.z = u.z - Math.cos(n.yaw) * 45, n.y = K(n.x, n.z) + 10);
          return
        }
        const h = r(75);
        t === "cosmonaut" ? this.cosmonauts.standBy(h.x, h.z, !1) : this.moonThings.standBy(t, h.x, h.z)
      },
      now: () => ({
        where: this.system ? this.where : "valley",
        galaxy: me.get(this.galaxyId) ?? this.galaxyId,
        star: this.star,
        ground: {
          ...this.ground
        },
        world: this.biome.name,
        time: at[this.time].name
      })
    });
    c(this, "devThen", null);
    this.stage = t, this.cb = s;
    const {
      scene: e,
      camera: o,
      canvas: i
    } = t;
    if (e.background = new R("#000000"), o.near = .1, o.far = Si, o.updateProjectionMatrix(), this.sea = new Er({
        base: Mi,
        top: al,
        steps: Ut ? 40 : 64,
        reach: 720,
        grow: .05,
        sunSteps: Ut ? 2 : 3,
        detail: !Ut,
        deck: 0,
        scale: 2.2
      }), this.sea.cover.value = .5, this.sea.glare.value = .5, this.sea.onReady = () => {
        this.idle = 0, s.onReady()
      }, this.meadow = new Nr({
        blades: Ut ? 11e4 : 42e4,
        patch: Ut ? 64 : 96,
        trees: Ut ? 500 : 1500,
        reach: 1240,
        grid: Ut ? 220 : 360,
        haze: h => I(this.sea.hazeAt(h), this.limb, this.out),
        shade: h => this.sea.shadowAt(h)
      }), this.meadow.airTop.value = 130, this.space = new il({
        meadow: this.meadow,
        amount: this.out,
        limb: this.limb,
        stars: Ut ? 1200 : 2600,
        radius: ws
      }), e.add(this.sea.sky, this.meadow.land, this.meadow.grass, this.meadow.trees, this.space.group, this.sea.clouds), this.sunLight = new Ir("#ffffff", 1.5), this.skyLight = new Tr("#ffffff", "#ffffff", 2.4), e.add(this.sunLight, this.sunLight.target, this.skyLight), this.sea.stars.value = at[Ls].stars ?? 0, this.meadow.mist.value = at[Ls].mist ?? 0, Oo && (this.ground.body = Oo, this.biome = Js[Oo]), this.applyWorld(), this.bird.group.scale.setScalar(zo), e.add(this.bird.group), this.kites = new Ga(18, this.meadow.lit), this.starlings = new lh(Ut ? 300 : 1100, this.meadow.lit), this.orbiters = new x0(this.meadow.lit), this.moons = new gh(ya), this.streak = new oi({
        life: 1.5,
        points: 96,
        width: [1.1, .1],
        head: new R(.95, 1, 1.1),
        tail: new R(.4, .55, .95),
        opacity: .4
      }), e.add(this.moons.group, this.galaxyView.group, this.clusterView.group, this.streak.mesh), this.bird.group.add(this.orbiters.helmet), e.add(this.kites.mesh, this.starlings.birds.mesh, this.orbiters.group), this.herd = new p0(this.meadow.lit), this.herd.onStart = h => this.baa(h), this.cosmonauts = new G0(this.meadow), this.cosmonauts.onWave = (h, a) => this.hail(h, a), e.add(...this.cosmonauts.meshes, this.cosmonauts.prints.mesh), this.moonThings = new H0(this.meadow), this.moonThings.onBeep = h => {
        this.tmp2.copy(h).project(this.stage.camera), !(Math.abs(this.tmp2.x) > .85 || this.tmp2.z > 1) && this.cb.onWord(this.onScreen(h, "BEEP!", "say"))
      }, this.reactions.set("rover", h => this.moonThings.react(h)), e.add(...this.moonThings.meshes, this.moonThings.prints.mesh), this.balloons = new K0(this.meadow), this.reactions.set("balloon", h => this.balloons.react(h)), e.add(...this.balloons.meshes), this.ufo = new tl(this.meadow.sun), this.ufo.onWord = (h, a) => {
        this.tmp2.copy(h).project(this.stage.camera), !(Math.abs(this.tmp2.x) > .9 || this.tmp2.z > 1) && this.cb.onWord(this.onScreen(h, a, "pow"))
      }, e.add(this.ufo.group), !Ut) {
      this.steads = new I0(this.meadow);
      const h = this.steads.farm;
      this.reactions.set("scarecrow", a => h.scare(a.id)), e.add(this.steads.group)
    }
    if (this.flecks = new $h(Ut ? 220 : 460, this.meadow.lit), this.vapour = [0, 1].map(() => new oi({
        life: .3,
        points: 24,
        width: [.05, .5],
        head: new R(1.5, 1.55, 1.6),
        tail: new R(1.2, 1.25, 1.3),
        opacity: .22
      })), this.flame = new oi({
        life: .75,
        points: 56,
        width: [.5, 2.6],
        head: new R(1.25, .8, .22),
        tail: new R(.95, .16, 0),
        opacity: .92
      }), e.add(this.thermals.mesh, this.fireflies.mesh, this.herd.mesh, this.flecks.mesh, ...this.vapour.map(h => h.mesh), this.flame.mesh, this.fire.mesh, this.lightning.mesh), i.parentElement) {
      const h = document.createElement("div");
      h.style.cssText = "position:absolute;inset:0;pointer-events:none;opacity:0;mix-blend-mode:screen;background:linear-gradient(rgba(200,220,255,0.75),rgba(170,195,255,0.25) 70%,rgba(170,195,255,0.12))", i.parentElement.appendChild(h), this.flashEl = h
    }
    this.flock = new l0(e, Ut ? 2 : 4, zo, Mi);
    for (let h = 0; h < vi; h++) {
      const a = new X(this.bird.loose, this.bird.material);
      a.visible = !1, e.add(a), this.feathers.push({
        mesh: a,
        v: new b,
        spin: new b,
        life: 0
      })
    }
    const n = gl(),
      r = new B({
        vertexColors: !0
      });
    this.owned.push(n, r);
    for (let h = 0; h < Sa; h++) {
      const a = new X(n, r);
      a.visible = !1, e.add(a), this.stars.push(a)
    }
    this.eyeY = this.flight.y + 1.5, this.place(0), this.listen(i), this.stop = t.onFrame(h => this.frame(h))
  }
  setTime(t) {
    this.from = Ee(this.light), this.to = at[t].light, this.starsFrom = this.sea.stars.value, this.mistFrom = this.meadow.mist.value, this.time = t, this.turning = 0, this.cb.onTime(t)
  }
  applyWorld() {
    var s, e, o, i;
    qr(this.biome, {
      meadow: this.meadow,
      space: this.space,
      cover: this.sea.cover
    }), this.meadow.air.value = 520 * this.biome.air, (s = this.herd) == null || s.reset(), (e = this.steads) == null || e.reset(), (o = this.cosmonauts) == null || o.reset(), (i = this.moonThings) == null || i.reset();
    const t = at[this.time];
    this.sea.stars.value = Math.max(t.stars ?? 0, this.biome.stars), this.meadow.mist.value = Math.min(1, (t.mist ?? 0) * this.biome.mist), this.space.showMoon = this.ground.body === "verdance", this.applyLight()
  }
  applyLight() {
    var o, i;
    const t = this.tinted;
    for (const n of Ii) t[n].copy(this.light[n]);
    t.sun.copy(this.light.sun), Dr(t, this.biome);
    const s = this.out.value,
      e = this.seen;
    e.sun.copy(t.sun);
    for (const n of Ii) e[n].copy(t[n]);
    e.zenith.multiplyScalar(1 - yt(s * 1.7)), e.horizon.multiplyScalar(1 - yt((s - .3) / .7)), e.under.multiplyScalar(1 - yt((s - .15) / .7)), this.sea.setLight(e), this.limb.value.setFromColor(t.horizon).multiplyScalar(1.15), this.meadow.mistColour.value.setFromColor(t.horizon).multiplyScalar(.92).addScaledVector(this.tmp.setFromColor(t.sunColour), .05), this.thermals.tint.value.setFromColor(t.sunColour).multiplyScalar(.3).addScaledVector(this.tmp.setFromColor(t.skyLight), .75), this.outBefore = s, this.meadow.sun.value.copy(t.sun), this.meadow.sunColour.value.setFromColor(t.sunColour).multiplyScalar(.75), this.meadow.skyLight.value.setFromColor(t.skyLight), this.meadow.bounce.value.setFromColor(t.bounce), this.sunLight.color.copy(t.sunColour), this.skyLight.color.copy(t.skyLight).multiplyScalar(1 - .75 * s), this.skyLight.groundColor.copy(t.bounce).lerp(t.skyLight, .55), this.bird.sun.value.copy(t.sun), (o = this.orbiters) == null || o.sun.value.copy(t.sun), this.bird.sunColour.value.setFromColor(t.sunColour), (i = this.flock) == null || i.light(this.bird.sun.value, this.bird.sunColour.value)
  }
  moveLight(t) {
    if (this.turning >= 1) {
      this.out.value !== this.outBefore && this.applyLight();
      return
    }
    this.turning = Math.min(1, this.turning + t / ml);
    const s = U.smootherstep(this.turning, 0, 1),
      e = this.light,
      o = U.smoothstep(this.from.sun.angleTo(this.to.sun), .8, 1.3);
    this.glare = .5 * (1 - o * Math.sin(Math.PI * s) ** .6), this.sea.stars.value = U.lerp(this.starsFrom, Math.max(at[this.time].stars ?? 0, this.biome.stars), s), this.meadow.mist.value = U.lerp(this.mistFrom, Math.min(1, (at[this.time].mist ?? 0) * this.biome.mist), s), e.sun.copy(this.from.sun).lerp(this.to.sun, s).normalize();
    for (const i of Ii) e[i].copy(this.from[i]).lerp(this.to[i], s);
    this.applyLight()
  }
  listen(t) {
    const s = (n, r, h) => {
        n.addEventListener(r, h), this.removers.push(() => n.removeEventListener(r, h))
      },
      e = () => {
        this.touched || (this.touched = !0, this.stopAuto(), this.cb.onInput())
      },
      o = n => {
        const r = t.getBoundingClientRect(),
          h = (n.clientX - (r.left + r.width / 2)) / (r.width * .4),
          a = u => Math.sign(u) * U.smoothstep(Math.min(1, Math.abs(u)), .08, 1);
        this.steer = a(h)
      };
    s(t, "pointerdown", n => {
      t.setPointerCapture(n.pointerId), this.held = !0, e(), o(n)
    }), s(t, "pointermove", n => {
      (n.pointerType === "mouse" || n.buttons !== 0) && o(n)
    });
    const i = () => this.held = !1;
    s(t, "pointerup", i), s(t, "pointercancel", i), s(t, "contextmenu", n => n.preventDefault()), s(window, "keydown", n => {
      if (n.target instanceof HTMLInputElement) return;
      const r = n.key.toLowerCase();
      /^(arrow(left|right|down|up)|[asdw]| )$/.test(r) && (n.preventDefault(), this.keys.add(r), e())
    }), s(window, "keyup", n => this.keys.delete(n.key.toLowerCase())), s(window, "blur", () => {
      this.keys.clear(), this.held = !1
    })
  }
  asked(t) {
    if (this.auto) return this.autoAsked(t);
    const s = (...n) => n.some(r => this.keys.has(r)),
      e = (s("arrowright", "d") ? 1 : 0) - (s("arrowleft", "a") ? 1 : 0);
    e ? this.steer = U.clamp(this.steer + e * t * 1.4, -1, 1) : this.turningBy && !this.joined && (this.steer = -this.flight.yaw / mt.yaw), this.turningBy = e;
    const o = this.steer;
    return {
      hold: this.held || s("s", " ") || !this.joined && s("arrowdown"),
      steer: -o
    }
  }
  onScreen(t, s, e) {
    return this.tmp2.copy(t).project(this.stage.camera), {
      x: U.clamp(this.tmp2.x * .5 + .5, .1, .9),
      y: U.clamp(.5 - this.tmp2.y * .5, .1, .9),
      word: s,
      kind: e
    }
  }
  baa(t) {
    this.baaIn > 0 || (this.tmp.set(t.x, t.y + 2.2, t.z), this.tmp2.copy(this.tmp).project(this.stage.camera), !(Math.abs(this.tmp2.x) > .85 || Math.abs(this.tmp2.y) > .8) && (this.tmp2.z > 1 || (this.baaIn = 2.5, this.cb.onWord(this.onScreen(this.tmp, "BAA!", "say")))))
  }
  hail(t, s) {
    if (this.baaIn > 0 && !t.golfer || (this.tmp.set(s.x, s.y + 2.6, s.z), this.tmp2.copy(this.tmp).project(this.stage.camera), Math.abs(this.tmp2.x) > .85 || Math.abs(this.tmp2.y) > .8) || this.tmp2.z > 1) return;
    this.baaIn = 3;
    const e = ["HELLO!", "HOUSTON?!", "A BIRD?!", "HI THERE!"],
      o = t.golfer ? "FORE!" : e[Math.floor(t.dice * 97 + this.clock) % e.length];
    this.cb.onWord(this.onScreen(this.tmp, o, "say"))
  }
  puff(t, s) {
    const e = this.flight;
    for (let o = 0; o < t; o++) {
      const i = this.feathers[this.nextFeather++ % vi];
      i.life = 2.2 + Math.random() * 2.2, i.mesh.visible = !0, i.mesh.position.set(e.x, e.y + .2, e.z), i.mesh.scale.setScalar(.8 + Math.random() * .9), i.v.set(Math.random() - .5, Math.random() * .9 + .2, Math.random() - .5).multiplyScalar(4 + s * 5).add(this.tmp.set(e.vx, 0, e.vz).multiplyScalar(.55)), i.spin.set(Math.random() * 8 - 4, Math.random() * 8 - 4, Math.random() * 8 - 4)
    }
  }
  drift(t) {
    for (const s of this.feathers) {
      if (s.life <= 0) continue;
      if (s.life -= t, s.life <= 0) {
        s.mesh.visible = !1;
        continue
      }
      s.v.multiplyScalar(Math.exp(-t * 2.2)), s.v.y -= 2.4 * t, s.mesh.position.addScaledVector(s.v, t);
      const e = K(s.mesh.position.x, s.mesh.position.z) + .05;
      s.mesh.position.y < e && (s.mesh.position.y = e, s.v.set(0, 0, 0), s.spin.multiplyScalar(Math.exp(-t * 8))), s.mesh.rotation.x += s.spin.x * t, s.mesh.rotation.y += s.spin.y * t, s.mesh.rotation.z += s.spin.z * t, s.life < .4 && s.mesh.scale.multiplyScalar(Math.exp(-t * 6))
    }
  }
  fly(t) {
    var E;
    const s = this.flight,
      e = this.asked(t);
    if (this.events.length = 0, this.toSystem(), this.devGalaxy && this.system && this.where === "home" && (this.devGalaxy = !1, this.toGalaxy()), this.devThen && this.system && this.system.time > 1.2) {
      const S = this.devThen;
      this.devThen = null, S()
    }
    const o = this.zoom;
    o.step(t) && (this.other = null);
    const i = (o.on ? .12 + .88 * yt(o.t * 1.15) : 1) * (1 - .97 * U.smoothstep(this.rise, 0, .55));
    this.system ? this.orbit(t * i, e.hold && !o.on || this.dropping) : s.step(t, e.hold, e.steer, this.events);
    for (const S of this.events)
      if (S.kind === "crash") this.puff(vi, 1), this.shaken = 0, this.over = s.vx * Math.sin(s.yaw) + s.vz * Math.cos(s.yaw) >= 0 ? 1 : -1, this.twirlWay = Math.random() < .5 ? -1 : 1, this.squashV = 14, Ce || (this.stun = rl, this.jolt = ki), this.tmp.set(s.x, s.y + .22, s.z), S.into === "tree" && this.flecks.burst(26, this.tmp, this.tmp2.set(0, 2, 0), 9, () => ({
        colour: So(za),
        size: .1 + Math.random() * .09,
        life: 2 + Math.random() * 2,
        fall: 2.2
      })), this.cb.onWord(this.onScreen(this.tmp, S.into === "tree" ? "THWACK!" : "CRASH!", "crash"));
      else if (S.kind === "land") S.hard > .55 && this.puff(3, S.hard * .5);
    else if (S.kind === "leaves") this.tmp.set(s.x, s.y + .22, s.z), this.flecks.burst(16, this.tmp, this.tmp2.set(s.vx * .5, 1, s.vz * .5), 5, () => ({
      colour: So(za),
      size: .09 + Math.random() * .08,
      life: 1.8 + Math.random() * 2,
      fall: 2
    }));
    else if (S.kind === "bounce") {
      const L = S.sheep;
      this.herd.spring(L), this.squashV += 9, this.tmp.set(L.x, L.y + 1.1 * L.size, L.z), this.flecks.burst(18, this.tmp, this.tmp2.set(0, 3, 0), 7, () => ({
        colour: L.black ? wl : Aa,
        size: .11 + Math.random() * .12,
        life: 1.6 + Math.random() * 1.8,
        drag: 2.4,
        fall: 1.5
      })), this.cb.onWord(this.onScreen(this.tmp, "BOING!", "pow"))
    } else if (S.kind === "spring" || S.kind === "knock" || S.kind === "scare") {
      const L = S.hit;
      (E = this.reactions.get(L.owner)) == null || E(L, S.kind), S.kind === "spring" && (this.squashV += 9), S.kind === "knock" && this.puff(2, .4), this.tmp.set(L.x, L.y, L.z), this.cb.onWord(this.onScreen(this.tmp, L.word, S.kind === "spring" ? "pow" : S.kind === "knock" ? "crash" : "say"))
    } else S.kind === "blast" && this.blasted();
    s.run !== this.swoops && (s.run > this.swoops && s.run % ka === 0 && (this.setTime((this.time + 1) % at.length), Ce || (this.flourish = 0)), this.swoops = s.run, this.cb.onSwoops(this.swoops)), this.best = Math.max(this.best, s.y - s.ground);
    const n = Math.hypot(s.vx, s.vz);
    if (this.baaIn -= t, this.flourish = Math.min(1, this.flourish + t / .75), s.grounded && s.heap <= 0 && n > 9)
      for (this.wakeDue += t * n * 1.1; this.wakeDue > 1;) {
        this.wakeDue--;
        const S = Math.random() < .22;
        this.flecks.emit(this.tmp.set(s.x + (Math.random() - .5) * .9, s.y + .15, s.z + (Math.random() - .5) * .9), this.tmp2.set(s.vx * .3 + (Math.random() - .5) * 5, 2 + Math.random() * 4, s.vz * .3 + (Math.random() - .5) * 5), {
          colour: So(S ? pl : yl),
          size: S ? .07 : .05 + Math.random() * .05,
          life: 1 + Math.random() * 1.4,
          fall: S ? 2.5 : 6,
          drag: S ? 2.6 : 1.8
        })
      }
    const r = s.vy < -45 && s.y > 70 ? U.clamp((-s.vy - 45) / 100, 0, 1) * yt((mt.airTo + 190 - s.y) / 240) : 0;
    for (this.heat += (r - this.heat) * (1 - Math.exp(-t * (r > this.heat ? 7 : 1.6))), this.sparkDue += t * this.heat * 70; this.sparkDue > 1;) this.sparkDue--, this.tmp.set(s.x + (Math.random() - .5) * .6, s.y + .2 + (Math.random() - .5) * .6, s.z + (Math.random() - .5) * .6), this.heat > .3 && this.flecks.emit(this.tmp, this.tmp2.set(Math.random() - .5, Math.random() - .5, Math.random() - .5).multiplyScalar(14).add({
      x: s.vx * .4,
      y: s.vy * .4,
      z: s.vz * .4
    }), {
      colour: So(Ti),
      size: .05 + Math.random() * .06,
      life: .4 + Math.random() * .5,
      glow: 1.5,
      fall: 0,
      drag: 1
    });
    const h = s.heap > 0;
    this.shaken += h ? 0 : t;
    const a = h ? 1 - s.heap / mt.heap : 1,
      u = h && a < .7;
    h && this.vyBefore < -1.5 && s.vy > 0 && (this.squashV += Math.min(12, -this.vyBefore * .9), this.puff(2, .4)), this.vyBefore = s.vy, this.squashV += (-this.squash * 260 - this.squashV * 17) * t, this.squash = U.clamp(this.squash + this.squashV * t, -.5, 1);
    const d = h ? u ? .3 + .25 * Math.sin(this.phase * .43) : .1 : this.system ? this.system.hooked ? .7 : .1 : e.hold || s.boost > 0 || s.vy > 60 && s.air < 1 ? s.grounded ? .6 : 1 : (1 - s.air) * .16;
    this.tuck += (d - this.tuck) * (1 - Math.exp(-t * 9));
    const f = this.shaken < 2.2,
      m = u ? 2.3 : h ? 1.1 : f ? .5 : 0;
    this.askew += (m - this.askew) * (1 - Math.exp(-t * 6));
    const p = h && a > .45 || !h && this.shaken < 1.7;
    this.dizzy += ((p ? 1 : 0) - this.dizzy) * (1 - Math.exp(-t * 9));
    const y = h ? u ? .6 : 1 : e.hold ? 0 : f ? 1 : 1 - U.smoothstep(n, mt.cruise * 1.08, mt.cruise * 1.5);
    this.flapped += t;
    const x = this.system && this.flapped < .6 ? 1 : 0;
    this.beat += (Math.max(y * s.air, x) - this.beat) * (1 - Math.exp(-t * (x ? 14 : 5)));
    const w = h ? 1 : e.hold ? 0 : .3 + this.beat * .6;
    this.fan += (w - this.fan) * (1 - Math.exp(-t * 6)), this.phase += t * (u ? 16 : h ? 24 : f ? 19 : 12.5);
    const g = Math.PI * 2;
    if (u) {
      const S = 15 - a * 11;
      this.spin += t * S * this.over, this.twirl += t * S * .55 * this.twirlWay
    } else {
      const S = 1 - Math.exp(-t * 7);
      this.spin += (Math.round(this.spin / g) * g - this.spin) * S, this.twirl += (Math.round(this.twirl / g) * g - this.twirl) * S
    }
    const M = this.joined ? 0 : (1 - s.air) * (1 - yt(Math.abs(s.vy) / 80));
    if (this.adrift += (M - this.adrift) * (1 - Math.exp(-t * 1.5)), this.roll2 += t * 1.1 * this.adrift + (Math.round(this.roll2 / g) * g - this.roll2) * (1 - Math.exp(-t * 4)) * (1 - yt(this.adrift * 5)), !h) {
      const S = Math.atan2(s.vy, n);
      this.pitch += (S - this.pitch) * (1 - Math.exp(-t * 10))
    }
    if (!this.joined && this.slung <= 0) this.turnedTo = s.yaw;
    else {
      const L = (this.joined ? Math.atan2(s.vx, s.vz) : s.yaw) - this.turnedTo;
      this.turnedTo += Math.atan2(Math.sin(L), Math.cos(L)) * (1 - Math.exp(-t * (this.joined ? 14 : 4)))
    }
    const z = this.turnedTo - this.yawBefore,
      k = Math.atan2(Math.sin(z), Math.cos(z)) / t;
    this.yawBefore = this.turnedTo;
    const j = U.clamp(-k * 1.3, -1, 1);
    this.roll += (j - this.roll) * (1 - Math.exp(-t * 5))
  }
  place(t) {
    const s = this.flight,
      e = this.stage.camera,
      o = Math.hypot(s.vx, s.vz),
      i = Math.sin(s.yaw),
      n = Math.cos(s.yaw);
    this.at.set(s.x, s.y + .22, s.z);
    const r = this.bird.group;
    r.position.copy(this.at), r.position.y += Math.sin(this.phase - .6) * .05 * this.beat;
    const h = Math.max(0, 1 - this.shaken / 2.2) ** 2,
      a = Math.sin(this.shaken * 13) * .4 * h,
      u = Math.sin(this.shaken * 34) * .22 * Math.exp(-this.shaken * 4);
    r.rotation.set(-this.pitch + this.spin, this.turnedTo + (s.heap > 0 ? 0 : u), this.roll + this.twirl + this.roll2 + yt(this.flourish) * Math.PI * 2 + (s.heap > 0 ? 0 : a));
    const d = zo * this.growth;
    r.scale.set(d * (1 + this.squash * .22), d * (1 - this.squash * .38), d * (1 + this.squash * .22)), this.bird.pose({
      phase: this.phase,
      beat: this.beat,
      tuck: this.tuck,
      fan: this.fan,
      askew: this.askew
    }), r.updateMatrixWorld(!0);
    const f = s.heap > 0 ? 0 : yt((s.speed - mt.cruise * 1.45) / (mt.cruise * .9)) * (1 - this.tuck) * s.air * (1 - this.heat);
    this.vapour.forEach(($, P) => $.update(t, this.bird.tip(P, this.tmp), f, e));
    const m = s.boost > 0 ? 1 : yt((s.vy - 70) / 60),
      p = this.tmp2.set(s.vx, s.vy, s.vz).normalize();
    this.flame.update(t, this.tmp.copy(this.at).addScaledVector(p, -.5), Math.max(m, this.heat), e), this.fire.update(t, this.at, p, this.heat, .9), this.intro = Math.min(1, this.intro + t / 6 * (this.touched ? 3 : 1));
    const y = U.smootherstep(this.intro, 0, 1),
      x = s.yaw + Math.PI - (1 - y) * 2.55,
      w = U.lerp(2.1, 4 + Math.max(0, o - mt.cruise) * .05, y),
      g = s.x + Math.sin(x) * w,
      M = s.z + Math.cos(x) * w,
      z = s.y + U.lerp(.5, 2, y);
    this.eyeY = t > 0 ? this.eyeY + (z - this.eyeY) * (1 - Math.exp(-t * 4.5)) : z, this.eyeY = U.clamp(this.eyeY, z - 5, z + 7), this.eyeY = Math.max(this.eyeY, K(g, M) + .9), e.position.set(g, this.eyeY, M);
    const k = To + U.clamp((o - mt.cruise) * .55, 0, 18) * (1 - this.slung) - (To - Ni) * this.slung * (1 - this.dive);
    this.fov = t > 0 ? this.fov + (k - this.fov) * (1 - Math.exp(-t * 3)) : k, Math.abs(e.fov - this.fov) > .01 && (e.fov = this.fov, e.updateProjectionMatrix()), e.up.set(0, 1, 0).applyAxisAngle(this.tmp.set(i, 0, n), this.roll * .25), e.lookAt(this.tmp.set(s.x + i * 7, s.y + .6 + U.clamp(s.vy * .1, -2.5, 2.5), s.z + n * 7).lerp(this.at, 1 - U.smootherstep(this.intro, .55, 1)));
    const j = yt((s.y - xa) / (cl - xa));
    if (j > 0) {
      const $ = s.boost > 0 || s.vy > 50 ? .85 : s.vy < -50 ? 1 : .68;
      this.above += ($ - this.above) * (1 - Math.exp(-t * 1.2)), this.round += t * .12 * (1 - s.air);
      const P = s.yaw + Math.PI + this.round,
        V = 5.5 + this.out.value * 2.5;
      e.position.lerp(this.tmp.set(Math.sin(P) * Math.cos(this.above), Math.sin(this.above), Math.cos(P) * Math.cos(this.above)).multiplyScalar(V).add(this.at), j), e.up.set(0, 1, 0), e.lookAt(this.at)
    } else this.round && (this.round = 0, this.above = .6);
    this.slung += ((this.joined ? 1 : 0) - this.slung) * (1 - Math.exp(-t * 1.7)), !this.joined && this.slung < .002 && (this.slung = 0), this.slung > 0 && this.system && this.systemCamera(t);
    const E = e.position.distanceTo(this.at);
    this.streak.widthScale = Math.max(1, E / 420), this.streak.update(t, this.at, this.joined && this.dive < .12 ? 1 : 0, e);
    const S = this.joined ? U.clamp(E / 30, 1, 420) : 1;
    if (this.growth = t > 0 && S > this.growth ? this.growth + (S - this.growth) * (1 - Math.exp(-t * 4)) : S, this.dizzy > .02) {
      r.updateMatrixWorld(), this.tmp.set(0, .36, .46).applyMatrix4(r.matrixWorld);
      const $ = performance.now() / 1e3;
      this.stars.forEach((P, V) => {
        const _ = $ * 5.5 + V / Sa * Math.PI * 2;
        P.visible = !0, P.position.set(this.tmp.x + Math.cos(_) * .5, this.tmp.y + Math.sin(_ * 2 + V) * .05, this.tmp.z + Math.sin(_) * .5), P.quaternion.copy(e.quaternion), P.rotateZ($ * 4 + V * 2), P.scale.setScalar(.13 * this.dizzy * (1 + .2 * Math.sin($ * 9 + V)))
      })
    } else if (this.stars[0].visible)
      for (const $ of this.stars) $.visible = !1;
    const L = Ce ? 0 : Math.max(this.jolt > 0 ? (this.jolt / ki) ** 2 * .3 : 0, this.heat * .09, s.boost > 0 ? .07 : 0);
    if (L > 0) {
      const $ = L,
        P = performance.now() / 1e3;
      e.position.x += Math.sin(P * 83) * $, e.position.y += Math.sin(P * 67 + 1) * $, e.rotation.z += Math.sin(P * 71 + 2) * $ * .09
    }
    e.updateMatrixWorld();
    const N = Math.max(0, s.y - s.ground),
      F = this.light.sun;
    this.meadow.shadow.value.set(s.x - F.x / Math.max(F.y, .25) * N, s.z - F.z / Math.max(F.y, .25) * N, .75 + N * .1, .6 / (1 + N * .09)), this.meadow.skimmer.value.copy(this.at), this.sunLight.position.copy(this.at).addScaledVector(F, 50), this.sunLight.target.position.copy(this.at)
  }
  climb(t) {
    const s = this.meadow;
    s.curve.value = yt((t - wa) / (hl - wa)) / ws, s.sward.value = 1 - yt((t - 70) / 90), s.flatten.value = yt((t - 300) / 420), s.grass.visible = s.sward.value > 0, s.treeScale = 1 - yt((t - 200) / 140);
    const e = yt((t - ga) / (ll - ga));
    this.out.value = e, s.rim.value = s.curve.value > 0 ? 1080 - 610 * yt(e * 2) : 1e9;
    const o = (1 - yt((t - 190) / 260)) * Math.min(1, this.biome.clouds * 2);
    this.sea.density.value = 1.5 * o, this.sea.clouds.visible = o > 0, this.sea.glare.value = this.glare * (1 - .72 * e), s.airTop.value = 130 - 75 * e;
    const i = this.stage.camera,
      n = Si + (ul - Si) * e;
    !this.system && Math.abs(i.far - n) > 1 && (i.far = n, i.near = .1 + 2.4 * e, i.updateProjectionMatrix())
  }
  middle(t) {
    return t.set(this.bendAt.x, -ws, this.bendAt.z)
  }
  get unit() {
    var s;
    if (this.where === "galaxy") return zi;
    if (this.where === "cluster") return Ai;
    const t = (s = this.system) == null ? void 0 : s.home;
    return this.where === "home" && t && t.kind === "home" ? ws / t.r : ya
  }
  get level() {
    return this.where === "galaxy" ? "galaxy" : this.where === "cluster" ? "cluster" : "system"
  }
  spotIn(t, s, e, o) {
    const i = this.plane,
      n = s * i.lx + e * i.ly,
      r = -s * i.ly + e * i.lx;
    return this.middle(o).addScaledVector(i.up, n * t).addScaledVector(i.across, r * t)
  }
  leaving() {
    const t = this.system;
    return {
      system: t,
      level: this.level,
      unit: this.unit,
      star: this.star,
      pigeon: this.spot(t.x, t.y, new b),
      look: this.wide.look.clone(),
      far: this.stage.camera.position.distanceTo(this.wide.look),
      framed: this.wide.set
    }
  }
  zoomTo(t, s) {
    const e = this.system,
      o = this.spot(e.x, e.y, new b);
    if (this.other = t, this.zoomBody = s.id ?? "", this.zoom.begin({
        out: s.out,
        ratio: s.ratio,
        tilt: s.tilt,
        pigeonInner: s.out ? t.pigeon : o,
        pigeonOuter: s.out ? o : t.pigeon,
        centreInner: s.centre,
        bodyOuter: s.body
      }), this.dive = 0, this.focusOn = "", this.aheadOn = "", this.streak.clear(), !t.framed) {
      this.wide.set = !1;
      return
    }
    const i = this.plane,
      n = t.look.clone().sub(t.pigeon),
      r = n.dot(i.up) / this.unit,
      h = n.dot(i.across) / this.unit,
      a = this.calm;
    a.x = e.x + r * i.lx - h * i.ly, a.y = e.y + r * i.ly + h * i.lx, a.size = t.far * Math.tan(U.degToRad(Ni / 2)) / this.unit, a.vx = a.vy = a.vs = 0, this.wide.set = !0
  }
  tiltOf(t) {
    const s = en.get(t) ?? {
        tip: 0,
        spin: 0
      },
      e = this.plane,
      o = e.up.clone().multiplyScalar(e.lx).addScaledVector(e.across, -e.ly),
      i = e.up.clone().multiplyScalar(e.ly).addScaledVector(e.across, e.lx),
      n = o.multiplyScalar(Math.cos(s.spin)).addScaledVector(i, Math.sin(s.spin)).normalize();
    return new Q().setFromAxisAngle(n, s.tip)
  }
  galaxyRatio(t) {
    return zi * W.size / (t * Wt.drawn * Ai)
  }
  drawn(t) {
    const s = this.zoom,
      e = this.system;
    if (e && this.level === t) {
      if (!s.on) return {
        system: e,
        unit: this.unit,
        star: this.star,
        scale: 1,
        place: this.spot,
        shown: Yi
      };
      const r = !s.out,
        h = r ? s.inner : s.outer,
        a = U.smoothstep(s.t, .6, 1);
      return {
        system: e,
        unit: this.unit,
        star: this.star,
        scale: r ? s.innerScale : s.outerScale,
        place: (u, d, f) => this.spot(u, d, f).applyMatrix4(h),
        shown: r ? {
          points: s.innerPoints,
          sheet: s.innerSheet,
          marks: a
        } : {
          points: s.outerAll,
          sheet: s.outerAll,
          marks: a
        }
      }
    }
    const o = this.other;
    if (!s.on || !o || o.level !== t) return null;
    const i = s.out,
      n = i ? s.inner : s.outer;
    return {
      system: o.system,
      unit: o.unit,
      star: o.star,
      scale: i ? s.innerScale : s.outerScale,
      place: (r, h, a) => this.spotIn(o.unit, r, h, a).applyMatrix4(n),
      shown: i ? {
        points: s.innerPoints,
        sheet: s.innerSheet,
        marks: 0
      } : {
        points: s.outerAll,
        sheet: s.outerAll,
        marks: 0
      }
    }
  }
  toSystem() {
    const t = this.flight;
    if (this.system || this.visited || !t.away || t.vy <= 0 || t.y < 700) return;
    this.pinned = !0, this.bendAt.set(t.x, this.stage.camera.position.y, t.z), this.star = this.ground.star;
    const s = this.system = this.systemFor(this.ground.star, this.ground.body),
      e = Math.hypot(s.sun.x, s.sun.y),
      o = this.plane;
    o.lx = s.sun.x / e, o.ly = s.sun.y / e;
    const i = Math.hypot(t.vx, t.vz) || 1;
    o.across.set(t.vx / i, 0, t.vz / i), Math.hypot(t.vx, t.vz) < .001 && o.across.set(1, 0, 0), o.up.set(0, 1, 0), o.normal.crossVectors(o.across, o.up).normalize();
    const n = (Math.random() < .5 ? -1 : 1) * .7,
      r = Math.cos(n),
      h = Math.sin(n);
    s.launch(o.lx * r - o.ly * h, o.lx * h + o.ly * r, (ws + t.y) / this.unit), this.joined = !0, this.dive = 0, this.swung = 0, this.wide.set = !1, this.rise = 1, t.boost = 0, this.moons.make(), this.space.showMoon = !1, this.sunLight.intensity = 0, this.cb.onSlings(0, !0), this.told || (this.told = !0, this.cb.onWord({
      x: .5,
      y: .2,
      word: "HOLD TO SWING ROUND A WORLD! LET GO TO FLING, HOLD ON TO LAND!",
      kind: "say"
    }))
  }
  systemFor(t, s) {
    return t !== "home" ? uh(t, s) : new Tt(this.clock * 3, {
      bodies: Fi(s),
      homeCatch: s !== ""
    })
  }
  arrive(t, s, e) {
    this.calm.x -= s, this.calm.y -= e, this.ground = {
      star: this.star,
      body: t.id,
      trip: this.trips
    }, this.biome = Ho(t.id, this.star), this.where = "home", this.applyWorld(), this.tmp.set(this.flight.x, this.flight.y + .22, this.flight.z), this.cb.onWord(this.onScreen(this.tmp, `DOWN TO ${this.biome.name.toUpperCase()}!`, "pow"))
  }
  orbit(t, s) {
    const e = this.system,
      o = this.flight,
      i = [];
    e.step(t, s, i), (e.landing || !e.hooked) && (this.dropping = !1);
    for (const n of i) n.kind === "arrive" && this.arrive(n.body, n.dx, n.dy);
    if (e.landing) {
      const n = this.plane,
        r = Math.atan2(n.ly, n.lx),
        h = Math.hypot(e.x, e.y) || 1,
        a = 1 - Math.exp(-t * 2.5);
      n.lx += (e.x / h - n.lx) * a, n.ly += (e.y / h - n.ly) * a;
      const u = Math.hypot(n.lx, n.ly) || 1;
      n.lx /= u, n.ly /= u;
      const d = Math.atan2(n.ly, n.lx) - r;
      this.swung += Math.atan2(Math.sin(d), Math.cos(d))
    }
    this.follow(), this.tmp.set(o.x, o.y + .22, o.z);
    for (const n of i)
      if (n.kind === "hook") n.first && n.body.kind !== "home" && (this.sparkle(Ti[0], 16), this.cb.onSlings(e.slings, !0), this.cb.onWord(this.onScreen(this.tmp, `${(this.where==="cluster"?me.get(n.body.id)??n.body.id:n.body.kind==="star"?wn(n.body.id):n.body.id).toUpperCase()}!`, "pow")), e.slings % ka === 0 && this.setTime((this.time + 1) % at.length));
      else if (n.kind === "throw") this.flapped = 0, this.sparkle(Ti[1], 10), this.cb.onWord(this.onScreen(this.tmp, n.speed > 8 ? "SLINGSHOT!" : "WHEE!", "pow"));
    else if (n.kind === "skim") this.puff(2, .3), this.cb.onWord(this.onScreen(this.tmp, "SKIM!", "say"));
    else if (n.kind === "hot") this.heat = 1, this.cb.onWord(this.onScreen(this.tmp, "TOO HOT!", "crash"));
    else if (n.kind === "edge") this.cb.onWord(this.onScreen(this.tmp, this.where === "cluster" ? "THE EDGE OF THE CLUSTER!" : "THE EDGE OF THE GALAXY!", "say"));
    else if (n.kind === "escape") {
      this.where === "galaxy" ? this.toCluster() : this.toGalaxy(), this.follow();
      return
    } else if (n.kind === "enter") {
      this.where === "cluster" ? this.intoGalaxy(n.body) : n.body.kind === "sun" ? this.intoHeart() : this.intoStar(n.body), this.follow();
      return
    } else if (n.kind === "home") {
      this.where === "galaxy" ? (this.intoStar(e.home), this.follow()) : this.landed();
      return
    }
  }
  follow() {
    const t = this.system,
      s = this.flight;
    this.spot(t.x, t.y, this.tmp);
    const e = t.vx * this.unit,
      o = t.vy * this.unit,
      i = this.plane,
      n = e * i.lx + o * i.ly,
      r = -e * i.ly + o * i.lx;
    s.x = this.tmp.x, s.y = this.tmp.y, s.z = this.tmp.z, s.vx = i.across.x * r + i.up.x * n, s.vy = i.across.y * r + i.up.y * n, s.vz = i.across.z * r + i.up.z * n, s.air = 0, s.away = !0, s.lift = 0, s.heap = 0
  }
  sparkle(t, s) {
    const e = this.flight;
    this.flecks.burst(s, this.tmp, this.tmp2.set(e.vx, e.vy, e.vz).normalize().multiplyScalar(4), 9, () => ({
      colour: t,
      size: .1 + Math.random() * .1,
      life: .5 + Math.random() * .5,
      glow: 1.6,
      fall: 0,
      drag: 1.5
    }))
  }
  landed() {
    const t = this.system,
      s = this.flight,
      e = this.middle(new b),
      i = new b(s.x, s.y, s.z).clone().sub(e),
      n = i.length();
    i.divideScalar(n);
    const r = Math.acos(U.clamp(i.y, -1, 1)),
      h = new b(i.x, 0, i.z);
    h.lengthSq() < 1e-9 && h.set(0, 0, 1), h.normalize(), s.x = this.bendAt.x + h.x * r * ws, s.z = this.bendAt.z + h.z * r * ws, s.y = n - ws, s.vx = 0, s.vz = mt.cruise * 1.6, s.vy = -70, s.yaw = 0, s.away = !0, s.air = 0, s.heap = 0, s.boost = 0, s.grounded = !1, this.system = null, this.rise = 0, this.swung = 0, this.galaxy = null, this.galaxyId = "home", this.where = "home", this.visited = !0, this.pinned = !1, this.joined = !1, this.slung = 0, this.round = 0, this.above = 1, this.turnedTo = 0, this.yawBefore = 0, this.space.showMoon = this.ground.body === "verdance", this.sunLight.intensity = 1.5, this.setTime(this.time), this.cb.onSlings(t.slings, !1), this.cb.onWord({
      x: .5,
      y: .34,
      word: this.ground.body === "verdance" && this.ground.star === "home" ? r < .25 ? "HOME!" : "HOME… ISH!" : `${this.biome.name.toUpperCase()}!`,
      kind: "pow"
    })
  }
  toGalaxy() {
    const t = this.system,
      s = this.leaving(),
      e = this.spot(t.sun.x, t.sun.y, new b),
      o = this.star.indexOf("/"),
      i = o < 0 ? "home" : this.star.slice(0, o),
      n = o < 0 ? this.star : this.star.slice(o + 1);
    if (this.galaxy && this.galaxyId !== i && (this.galaxy = null), this.galaxyId = i, !this.galaxy && i === "home" && n === "home") {
      const a = Math.hypot(t.x - t.sun.x, t.y - t.sun.y) || 1;
      this.galaxyView.shape({
        ...Xs,
        seed: this.trips + 1
      }), this.galaxy = yn(++this.trips, (t.x - t.sun.x) / a, (t.y - t.sun.y) / a)
    } else {
      this.galaxy ?? (this.galaxy = this.makeGalaxy(i));
      const a = this.galaxy,
        u = a.bodies.find(y => y.id === n) ?? a.bodies[1],
        d = t.x - t.sun.x,
        f = t.y - t.sun.y,
        m = Math.hypot(d, f) || 1,
        p = Tt.reach(u) * 1.25;
      a.put(u.x + d / m * p, u.y + f / m * p, d / m * 11, f / m * 11)
    }
    this.system = this.galaxy, this.where = "galaxy";
    const r = this.galaxy,
      h = r.bodies.find(a => n === "home" ? a.kind === "home" : a.id === n) ?? r.bodies[1];
    this.zoomTo(s, {
      out: !0,
      ratio: ba,
      centre: e,
      body: this.spot(h.x, h.y, new b)
    }), this.cb.onWord({
      x: .5,
      y: .3,
      word: "ESCAPED!",
      kind: "pow"
    }), this.toldGalaxy || (this.toldGalaxy = !0, this.cb.onWord({
      x: .5,
      y: .18,
      word: "HOLD ROUND ANY STAR TO GO IN",
      kind: "say"
    }))
  }
  makeGalaxy(t) {
    if (t === "home") {
      const e = Math.max(1, this.trips);
      return this.galaxyView.shape({
        ...Xs,
        seed: e
      }), yn(e, 1, 0)
    }
    Ns.has(t) || Pi();
    const s = Ns.get(t) ?? Xs;
    return this.galaxyView.shape(s), ch(s, 1, 0)
  }
  toCluster() {
    const t = this.system,
      s = this.leaving(),
      e = this.spot(t.sun.x, t.sun.y, new b),
      o = Math.hypot(t.x - t.sun.x, t.y - t.sun.y) || 1,
      i = this.system = Eh(this.galaxyId, (t.x - t.sun.x) / o, (t.y - t.sun.y) / o);
    this.where = "cluster";
    const n = i.bodies.find(r => r.id === this.galaxyId) ?? i.bodies[1];
    this.zoomTo(s, {
      out: !0,
      ratio: this.galaxyRatio(n.r),
      centre: e,
      body: this.spot(n.x, n.y, new b),
      tilt: this.tiltOf(n.id),
      id: n.id
    }), this.cb.onWord({
      x: .5,
      y: .3,
      word: "OUT OF THE GALAXY!",
      kind: "pow"
    }), this.toldCluster || (this.toldCluster = !0, this.cb.onWord({
      x: .5,
      y: .18,
      word: "THE LOCAL CLUSTER: HOLD ROUND A GALAXY TO GO IN",
      kind: "say"
    }))
  }
  intoGalaxy(t) {
    const s = this.system,
      e = this.leaving(),
      o = this.spot(t.x, t.y, new b),
      i = Math.hypot(s.x - t.x, s.y - t.y) || 1;
    (this.galaxyId !== t.id || !this.galaxy) && (this.galaxyId = t.id, this.galaxy = this.makeGalaxy(t.id)), Ba(this.galaxy, (s.x - t.x) / i, (s.y - t.y) / i), this.system = this.galaxy, this.where = "galaxy", this.star = "home";
    const n = this.galaxy;
    this.zoomTo(e, {
      out: !1,
      ratio: this.galaxyRatio(t.r),
      centre: this.spot(n.sun.x, n.sun.y, new b),
      body: o,
      tilt: this.tiltOf(t.id),
      id: t.id
    }), this.cb.onWord({
      x: .5,
      y: .3,
      word: `${(me.get(t.id)??"A GALAXY").toUpperCase()}!`,
      kind: "pow"
    })
  }
  intoHeart() {
    const t = this.system.bodies.filter(s => s.kind !== "sun");
    t.length && this.intoStar(t[Math.floor(Math.random() * t.length)], !0)
  }
  get autoIn() {
    return this.idle < 0 || this.touched || this.auto || !va ? null : Math.min(1, this.idle / Ma)
  }
  get entering() {
    const t = this.system;
    if (!t || this.zoom.on) return null;
    const s = t.hooked;
    if (!s) return null;
    const e = t.entering;
    if (e <= 0) return null;
    const o = s.kind === "sun" ? "Into the heart" : this.where === "cluster" ? `Into ${me.get(s.id)??"the galaxy"}` : s.kind === "star" ? `Into ${wn(s.id)}` : this.where === "galaxy" ? "Into the home star" : s.kind === "home" ? `Down to ${this.biome.name}` : `Down to ${Ho(s.id,this.star).name}`;
    return {
      k: e,
      what: o
    }
  }
  intoStar(t, s = !1) {
    const e = this.galaxyId === "home" ? t.id : `${this.galaxyId}/${t.id}`,
      o = e === this.ground.star,
      i = this.systemFor(e, o ? this.ground.body : ""),
      n = this.system;
    let r = n.x - t.x,
      h = n.y - t.y;
    const a = Math.hypot(r, h) || 1;
    r /= a, h /= a;
    const u = i.setup.edge - 8;
    i.put(i.sun.x + r * u, i.sun.y + h * u, -r * 9, -h * 9);
    const d = s ? i.bodies.filter(Pe) : [];
    d.length && (i.catchOn(d[Math.floor(Math.random() * d.length)]), this.dropping = !0);
    const f = this.leaving(),
      m = this.spot(t.x, t.y, new b);
    this.system = i, this.where = o ? "home" : "foreign", this.star = e, this.zoomTo(f, {
      out: !1,
      ratio: ba,
      centre: this.spot(i.sun.x, i.sun.y, new b),
      body: m
    }), this.cb.onWord({
      x: .5,
      y: .3,
      word: d.length ? "SPAT OUT SOMEWHERE!" : o ? "HOME STAR!" : "A NEW SUN!",
      kind: "pow"
    })
  }
  systemCamera(t) {
    const s = this.stage.camera,
      e = this.system,
      o = J => t > 0 ? 1 - Math.exp(-t * J) : 1,
      i = this.at,
      n = this.plane,
      r = s.position.clone().sub(i),
      h = s.up.clone();
    this.rise = Math.max(0, this.rise - t / dl);
    const a = U.smoothstep(this.rise, 0, 1),
      u = J => Math.hypot(J.x - e.x, J.y - e.y) - Tt.reach(J);
    if (e.hooked) this.focusOn = e.hooked.id;
    else {
      let J = e.bodies[0];
      for (const Kt of e.bodies) u(Kt) < u(J) && (J = Kt);
      const Ct = e.bodies.find(Kt => Kt.id === this.focusOn);
      (!Ct || u(J) < u(Ct) - 4) && (this.focusOn = J.id)
    }
    const d = e.bodies.find(J => J.id === this.focusOn),
      f = Math.hypot(e.vx, e.vy) || 1,
      m = e.vx / f,
      p = e.vy / f;
    let y = null,
      x = 1 / 0;
    for (const J of e.bodies) {
      if (J === d) continue;
      const Ct = J.x - e.x,
        Kt = J.y - e.y,
        Ts = Math.hypot(Ct, Kt),
        Os = (Ct * m + Kt * p) / Ts;
      if (Os < .5 || Ts > 45) continue;
      const $t = Ts * (1.6 - Os);
      $t < x && (x = $t, y = J)
    }(y == null ? void 0 : y.id) !== this.aheadOn ? (this.aheadFor += t, this.aheadFor > .8 && (this.aheadOn = (y == null ? void 0 : y.id) ?? "", this.aheadFor = 0)) : this.aheadFor = 0;
    const w = e.bodies.find(J => J.id === this.aheadOn) ?? null,
      g = 1.4 * e.setup.pace,
      M = e.x + e.vx * g,
      z = e.y + e.vy * g,
      k = 3 + f * .4 * e.setup.pace;
    let j = Math.min(e.x, M) - k,
      E = Math.max(e.x, M) + k,
      S = Math.min(e.y, z) - k,
      L = Math.max(e.y, z) + k;
    const N = (J, Ct) => {
      j = Math.min(j, J.x - Ct), E = Math.max(E, J.x + Ct), S = Math.min(S, J.y - Ct), L = Math.max(L, J.y + Ct)
    };
    N(d, Tt.reach(d) * .8), w && N(w, Tt.reach(w) * .6);
    const F = (j + E) / 2,
      $ = (S + L) / 2,
      P = this.where === "galaxy" ? e.hooked === e.sun ? 21 : 38 : this.where === "cluster" ? 30 : d.kind === "home" ? 34 : 22,
      V = Math.max(Math.max(E - j, (L - S) / Math.max(.6, s.aspect)) / 2 * 1.2, P);
    this.wide.set || (this.rise > 0 ? (this.calm.x = F, this.calm.y = $, this.calm.size = V) : (this.calm.x = e.x, this.calm.y = e.y, this.calm.size = s.position.distanceTo(i) / this.unit / 2), this.calm.vx = this.calm.vy = this.calm.vs = 0, this.wide.set = !0);
    const _ = this.calm,
      D = (J, Ct, Kt, Ts) => {
        if (t <= 0) return Ct;
        const Os = 2 / Ts,
          $t = Os * t,
          $s = 1 / (1 + $t + .48 * $t * $t + .235 * $t * $t * $t),
          to = J - Ct,
          Bo = (_[Kt] + Os * to) * t;
        return _[Kt] = (_[Kt] - Os * Bo) * $s, Ct + (to + Bo) * $s
      };
    _.x = D(_.x, F, "vx", 1.8), _.y = D(_.y, $, "vy", 1.8), _.size = D(_.size, V, "vs", 2.4);
    const ut = this.spot(_.x, _.y, new b),
      nt = U.degToRad(Ni / 2),
      Lt = _.size * this.unit / Math.tan(nt),
      Mt = n.up.clone().applyAxisAngle(n.normal, this.swung),
      st = n.normal.clone().addScaledVector(Mt, -.55).normalize();
    this.wide.at.copy(ut).addScaledVector(st, Lt), this.wide.look.copy(ut);
    const Ft = Math.hypot(e.x, e.y) / e.home.r,
      Bt = e.hooked === e.home ? 1 - U.smoothstep(Ft, 1.16, 1.75) : 0;
    this.dive += (Bt - this.dive) * o(4);
    const Pt = U.smootherstep(this.dive, 0, 1),
      He = this.middle(new b),
      Xt = i.clone().sub(He).normalize(),
      Is = new b(this.flight.vx, this.flight.vy, this.flight.vz);
    Is.addScaledVector(Xt, -Is.dot(Xt)), Is.lengthSq() < 1e-6 && Is.set(0, 0, 1), Is.normalize();
    const Ye = Is.clone().multiplyScalar(-Math.cos(1)).addScaledVector(Xt, Math.sin(1)).multiplyScalar(8),
      Me = this.wide.at.clone().sub(i),
      Vo = Math.max(1, Me.length()),
      Ze = Math.exp(U.lerp(Math.log(Vo), Math.log(Ye.length()), Pt)),
      Xe = Me.normalize().lerp(Ye.clone().normalize(), Pt).normalize(),
      Ps = Math.exp(U.lerp(Math.log(Ze), Math.log(Math.max(1, r.length())), a)),
      Ke = U.smoothstep(a, .7, 1),
      Qe = 1 - U.smoothstep(a, .1, .5),
      rn = r.normalize().clone().multiplyScalar(.5).add(Xt);
    if (Xe.multiplyScalar(Qe).addScaledVector(r, Ke).addScaledVector(rn.normalize(), Math.max(0, 1 - Ke - Qe)).normalize().multiplyScalar(Ps), s.position.copy(i).add(Xe), s.up.copy(Mt).lerp(Xt, Pt).lerp(h, a).normalize(), this.tmp.copy(this.wide.look).lerp(i, Pt), a > 0) {
      this.tmp.lerp(i, 1 - Math.min(1, Ps / Ze));
      const J = U.smoothstep(1 - a, 0, .25) * U.smoothstep(a, 0, .35);
      this.tmp.addScaledVector(this.tmp2.copy(He).sub(i).normalize(), Ps * Math.tan(.3) * J)
    }
    s.lookAt(this.tmp);
    const ve = Ps + U.lerp(3400, 240, a) * this.unit,
      Je = U.clamp(Ps * .01, .1, 1500);
    (Math.abs(s.far - ve) > 10 || Math.abs(s.near - Je) > .05) && (s.far = ve, s.near = Je, s.updateProjectionMatrix())
  }
  wheel() {
    let t = 0;
    this.flight.y < 200 && at[this.time].name !== "Night" && this.thermals.columns.forEach((s, e) => {
      if (!s) return;
      const o = e % 2 ? 1 : -1;
      for (let i = 0; i < 3; i++) {
        const n = this.clock * .33 * o + i * 2.1 + e * 1.3,
          r = s.r * (.75 + i * .22);
        this.kites.put(t++, this.tmp.set(s.x + Math.cos(n) * r, Eo - 7 - i * 6 + Math.sin(this.clock * .5 + i) * 1.2, s.z + Math.sin(n) * r), Math.atan2(-Math.sin(n) * o, Math.cos(n) * o), 0, o * .45, 4, this.clock * 2 + i, .05)
      }
    }), this.kites.show(t)
  }
  toSpace() {
    if (!this.devSpace) return;
    const t = this.flight;
    t.y = 705, t.vy = 200, t.vx = 0, t.vz = 20, t.away = !0, t.air = 0, t.boost = 0, t.heap = 0, t.grounded = !1, this.intro = 1, this.orbiters.arm(), this.devSpace = null
  }
  startAuto(t) {
    this.idle < 0 || this.touched || this.auto || !va || (this.idle += t, !(!er && this.idle < Ma) && (this.auto = new nh, this.idle = -1, this.cb.onAuto(!0)))
  }
  stopAuto() {
    this.auto && (this.auto = null, this.turningBy = 0, this.steer = this.joined ? 0 : -this.flight.yaw / mt.yaw, this.cb.onAuto(!1))
  }
  autoAsked(t) {
    const s = this.system,
      e = s ? this.where === "galaxy" || this.where === "cluster" ? this.where : "system" : "valley",
      o = this.auto.ask(t, {
        level: e,
        place: this.where === "cluster" ? "cluster" : this.where === "galaxy" ? this.galaxyId : this.star,
        flight: this.flight,
        system: s,
        busy: this.zoom.on || s !== null && this.rise > .05
      });
    return o.jump === "launch" ? this.launch() : o.jump === "out" && s ? this.where === "galaxy" ? this.toCluster() : this.where !== "cluster" && this.toGalaxy() : o.jump === "in" && s && (this.where === "cluster" ? this.dev.galaxyIn() : this.where === "galaxy" ? this.dev.star() : o.target && this.dev.dive(o.target)), {
      hold: o.hold,
      steer: o.steer
    }
  }
  toValley() {
    const t = this.flight,
      s = this.system !== null || t.y > 400;
    this.system = null, this.rise = 0, this.zoom.on = !1, this.other = null, this.galaxy = null, this.galaxyId = "home", this.where = "home", this.star = this.ground.star, this.visited = !1, this.pinned = !1, this.joined = !1, this.slung = 0, this.round = 0, this.above = 1, this.turnedTo = 0, this.yawBefore = 0, this.dive = 0, this.devSpace = null, this.devGalaxy = !1, s && (t.x = this.bendAt.x, t.z = this.bendAt.z), t.y = K(t.x, t.z) + 30, t.vx = 0, t.vy = 0, t.vz = mt.cruise, t.yaw = 0, t.away = !1, t.air = 0, t.heap = 0, t.boost = 0, t.grounded = !1, this.space.showMoon = this.ground.body === "verdance", this.sunLight.intensity = 1.5, this.setTime(this.time), this.cb.onSlings(0, !1)
  }
  launch() {
    this.flight.blast(), this.blasted()
  }
  blasted() {
    const t = this.flight;
    this.puff(6, .8), this.orbiters.arm(), this.system = null, this.galaxy = null, this.galaxyId = "home", this.where = "home", this.visited = !1, this.joined = !1, this.pinned = !1, this.moons.make(), this.tmp.set(t.x, t.y + .22, t.z), this.cb.onWord(this.onScreen(this.tmp, "WHOOSH!", "pow"))
  }
  frame(t) {
    const s = this.stun > 0 ? t * .04 : t;
    this.stun -= t, this.jolt -= t, this.clock += s, this.pin && (this.flight.y = this.pin.y, this.flight.vy = this.pin.vy ?? 0), this.startAuto(t), this.toSpace(), this.climb(this.system ? this.stage.camera.position.distanceTo(this.middle(this.tmp)) - ws : this.flight.y), this.moveLight(t), s > 0 && this.fly(s), this.drift(s), this.place(s), this.flock.update(s, this.flight);
    const e = this.stage.camera,
      o = this.flight;
    this.herd.update(s, e.position, this.at, 1 - yt((o.y - 90) / 90)), this.cosmonauts.update(s, e.position, this.at, 1 - yt((o.y - 90) / 90)), this.moonThings.update(s, e.position, this.at, 1 - yt((o.y - 90) / 90));
    const i = ["Dawn", "Day"].includes(at[this.time].name);
    this.balloons.on = this.ground.body === "verdance" && (i || this.balloonsAlways), this.balloons.update(s, e.position, this.at, 1 - yt((o.y - 120) / 120));
    {
      const m = e.getWorldDirection(this.tmp),
        p = Math.hypot(m.x, m.z) || 1;
      this.ufo.update(s, this.at, {
        x: m.x / p,
        z: m.z / p
      }, zo * this.growth, !!this.system, !this.system && this.ground.body === "verdance" && at[this.time].name === "Night" && o.y < 150)
    }
    if (this.steads) {
      this.steads.update(s, e.position, 1 - yt((o.y - 90) / 90));
      const m = at[this.time].name,
        p = m === "Night" ? 1 : m === "Dusk" ? .6 : m === "Dawn" ? .3 : 0,
        y = this.steads.lamps;
      y.value += (p - y.value) * (1 - Math.exp(-t * 1.5))
    }
    this.flecks.update(s, e, K), this.thermals.update(s, e, o.y < 170), this.wheel(), this.starlings.update(s, at[this.time].name === "Dusk" && o.y < 220, o);
    const n = this.wide.set && this.system ? this.wide.look : this.at,
      r = this.drawn("system"),
      h = 1 - U.smootherstep(this.rise, 0, .8),
      a = U.smootherstep(this.slung, 0, 1) * h;
    this.moons.update(s, (r == null ? void 0 : r.system) ?? null, (r == null ? void 0 : r.place) ?? this.spot, this.at, e, ((r == null ? void 0 : r.unit) ?? this.unit) * ((r == null ? void 0 : r.scale) ?? 1), {
      star: (r == null ? void 0 : r.star) ?? "home",
      points: ((r == null ? void 0 : r.shown.points) ?? 1) * a,
      marks: ((r == null ? void 0 : r.shown.marks) ?? 1) * (1 - this.dive) * h,
      standIn: this.zoom.on,
      look: n
    });
    const u = this.drawn("galaxy");
    this.galaxyView.update(s, (u == null ? void 0 : u.system) ?? null, (u == null ? void 0 : u.place) ?? this.spot, this.at, e, n, u == null ? void 0 : u.shown);
    const d = this.drawn("cluster");
    this.clusterView.update(s, (d == null ? void 0 : d.system) ?? null, (d == null ? void 0 : d.place) ?? this.spot, this.at, e, n, d == null ? void 0 : d.shown, this.zoom.on && this.zoomBody ? {
      id: this.zoomBody,
      show: this.zoom.outerBody
    } : null);
    const f = this.orbiters.update(s, o, this.out.value);
    f && (this.orbiters.where(f, this.tmp), f === "sheep" ? (o.vy = Math.max(o.vy, 0) + 34, this.squashV += 9, this.flecks.burst(16, this.tmp, this.tmp2.set(o.vx, o.vy * .3, o.vz), 6, () => ({
      colour: Aa,
      size: .11 + Math.random() * .12,
      life: 2.5 + Math.random() * 2,
      drag: .6,
      fall: 0
    }))) : (this.puff(6, .7), Ce || (this.jolt = ki * .7)), this.cb.onWord(this.onScreen(this.tmp, f === "sheep" ? "BOING!" : "BONK!", "pow"))), this.lightning.update(s, e, !this.system && this.ground.body === "tempest" && o.y < 400, {
      x: Math.sin(o.yaw),
      z: Math.cos(o.yaw)
    }, Mi, K), this.flashEl && (this.flashEl.style.opacity = (this.lightning.flash * .45).toFixed(3)), this.fireflies.update(s, e, {
      x: Math.sin(o.yaw),
      z: Math.cos(o.yaw)
    }, (at[this.time].stars ?? 0) * this.meadow.sward.value * Math.min(1, this.biome.blade * 2)), this.pinned || this.bendAt.copy(e.position), this.bendAt.y = e.position.y, this.meadow.update(s, this.bendAt, {
      x: Math.sin(o.yaw),
      z: Math.cos(o.yaw)
    }), this.system ? (this.spot(this.system.sun.x, this.system.sun.y, io.value), this.light.sun.copy(io.value).sub(this.middle(this.tmp)).normalize(), this.applyLight(), r && r.place(r.system.sun.x, r.system.sun.y, io.value)) : io.value.copy(this.light.sun).multiplyScalar(1e6), this.space.airShows.value = this.system ? (1 - this.dive) * U.smoothstep(1 - this.rise, .05, .75) : 0, this.sea.update(s, e.position, e.far), this.space.starShow.value = 1 - a, this.system && (this.sea.stars.value *= 1 - a), this.space.update(s, e, e.far), this.system && (this.where !== "home" || this.zoom.on) ? (this.space.group.visible = !1, this.meadow.land.visible = !1, this.meadow.grass.visible = !1, this.meadow.trees.visible = !1) : (this.meadow.land.visible = !0, this.meadow.trees.visible = !0), this.factsIn -= t, this.factsIn <= 0 && (this.factsIn = .15, this.cb.onFacts({
      height: Math.max(0, o.y - o.ground),
      speed: o.speed * 3.6,
      best: this.best
    }))
  }
  dispose() {
    var t, s;
    this.stop();
    for (const e of this.removers) e();
    this.sea.dispose(), this.meadow.dispose(), this.space.dispose(), this.herd.dispose(), (t = this.steads) == null || t.dispose(), this.cosmonauts.dispose(), this.moonThings.dispose(), this.balloons.dispose(), this.ufo.dispose(), this.flecks.dispose(), this.thermals.dispose(), this.fireflies.dispose(), this.kites.dispose(), this.starlings.dispose(), this.orbiters.dispose(), this.moons.dispose(), this.streak.dispose();
    for (const e of [...this.vapour, this.flame, this.fire]) e.dispose();
    this.lightning.dispose(), (s = this.flashEl) == null || s.remove(), this.bird.dispose(), this.flock.dispose();
    for (const e of this.owned) e.dispose()
  }
}
const Na = typeof location < "u" && /[?&]debug\b/.test(location.search + location.hash),
  Ia = Object.keys(Js),
  bl = ["spiral", "barred", "flocculent", "elliptical", "lenticular", "ring", "irregular", "starburst"],
  Ml = {
    position: "absolute",
    top: 64,
    right: 12,
    zIndex: 40,
    width: 248,
    padding: "10px 12px",
    borderRadius: 10,
    background: "rgba(14, 18, 38, 0.82)",
    backdropFilter: "blur(6px)",
    border: "1px solid rgba(255, 255, 255, 0.14)",
    color: "#e8ecf8",
    font: "12px/1.35 ui-sans-serif, system-ui, sans-serif",
    pointerEvents: "auto"
  },
  ce = {
    margin: "8px 0 4px",
    fontSize: 10,
    letterSpacing: "0.08em",
    textTransform: "uppercase",
    opacity: .6
  },
  ue = {
    display: "flex",
    flexWrap: "wrap",
    gap: 4
  },
  vl = {
    padding: "3px 7px",
    borderRadius: 6,
    border: "1px solid rgba(255, 255, 255, 0.18)",
    background: "rgba(255, 255, 255, 0.07)",
    color: "inherit",
    font: "inherit",
    cursor: "pointer"
  };

function kl({
  scene: l
}) {
  const [t, s] = Y.useState(""), [e, o] = Y.useState(!1), [i, n] = Y.useState(!0);
  if (Y.useEffect(() => {
      const a = setInterval(() => {
        if (!l) return;
        const u = l.dev.now();
        s(`${u.where} · ${u.galaxy} · ${u.world}${u.ground.star!=="home"?` (round ${u.ground.star})`:""} · ${u.time}`)
      }, 400);
      return () => clearInterval(a)
    }, [l]), !l) return null;
  const r = () => e ? `star${Math.floor(Math.random()*150)}` : "home",
    h = (a, u, d) => v.jsx("button", {
      type: "button",
      style: vl,
      title: d,
      onPointerDown: f => f.stopPropagation(),
      onClick: f => {
        f.stopPropagation(), f.currentTarget.blur(), u()
      },
      children: a
    }, a);
  return v.jsxs("div", {
    style: Ml,
    onPointerDown: a => a.stopPropagation(),
    onKeyDown: a => a.stopPropagation(),
    children: [v.jsxs("div", {
      style: {
        display: "flex",
        justifyContent: "space-between"
      },
      children: [v.jsx("strong", {
        children: "Debug"
      }), h(i ? "hide" : "show", () => n(!i))]
    }), i && v.jsxs(v.Fragment, {
      children: [v.jsx("div", {
        style: ce,
        children: "Land in the valley of"
      }), v.jsx("div", {
        style: ue,
        children: Ia.map(a => h(Js[a].name, () => l.dev.world(a, r())))
      }), v.jsxs("label", {
        style: {
          display: "flex",
          gap: 6,
          marginTop: 6
        },
        children: [v.jsx("input", {
          type: "checkbox",
          checked: e,
          onChange: a => o(a.target.checked)
        }), "round another star (its own colours, its own hills)"]
      }), v.jsx("div", {
        style: ce,
        children: "Fly in from space onto"
      }), v.jsx("div", {
        style: ue,
        children: Ia.map(a => h(Js[a].name, () => l.dev.dive(a), "Out to the solar system if need be, then straight into it"))
      }), v.jsx("div", {
        style: ce,
        children: "Go"
      }), v.jsxs("div", {
        style: ue,
        children: [h("Space", () => l.dev.space(), "The climb off the planet"), h("Galaxy", () => l.dev.galaxy()), h("A star", () => l.dev.star(), "Into a random star"), h("Cluster", () => l.dev.cluster(), "Out past the galaxy"), h("A galaxy", () => l.dev.galaxyIn(), "Into a random galaxy"), h("Valley", () => l.dev.world(l.dev.now().ground.body, l.dev.now().ground.star))]
      }), v.jsx("div", {
        style: ce,
        children: "Into a galaxy that's"
      }), v.jsx("div", {
        style: ue,
        children: bl.map(a => h(a, () => l.dev.galaxyOf(a), `A ${a} galaxy`))
      }), v.jsx("div", {
        style: ce,
        children: "Show me"
      }), v.jsx("div", {
        style: ue,
        children: fl.map(a => h(a, () => l.dev.show(a), {
          cosmonaut: "On Pale: one walking, footprints behind, by a flag",
          rover: "On Pale: a rover and its tracks (springy)",
          lander: "On Pale: an old lander, its light blinking (hard)",
          scarecrow: "On home: to the nearest homestead with one (press again if it was still being made)",
          pump: "On home: to the nearest homestead with a wind pump (press again if need be)",
          balloon: "On home by day: a balloon ahead",
          ufo: "Out in space: the saucer comes to follow",
          cow: "On home at night: a cow beamed up ahead"
        } [a]))
      }), v.jsx("div", {
        style: ce,
        children: "Time"
      }), v.jsx("div", {
        style: ue,
        children: at.map((a, u) => h(a.name, () => l.dev.time(u)))
      }), v.jsx("div", {
        style: {
          marginTop: 8,
          opacity: .7
        },
        children: t
      })]
    })]
  })
}

function zl({
  read: l
}) {
  const t = Y.useRef(null),
    [s, e] = Y.useState(() => l() !== null),
    o = Y.useRef(l);
  return o.current = l, Y.useEffect(() => {
    let i = 0,
      n = s;
    const r = () => {
      i = requestAnimationFrame(r);
      const h = o.current();
      h !== null !== n && e(n = h !== null), h !== null && t.current && (t.current.style.transform = `scaleX(${h})`)
    };
    return i = requestAnimationFrame(r), () => cancelAnimationFrame(i)
  }, []), v.jsxs("p", {
    className: `pigeon__auto-in${s?"":" is-gone"}`,
    role: "progressbar",
    children: [v.jsx("b", {
      children: "Hands off?"
    }), v.jsx("span", {
      children: "The auto pigeon takes over in"
    }), v.jsx("span", {
      className: "pigeon__auto-in-bar",
      children: v.jsx("i", {
        ref: t
      })
    })]
  })
}

function Al({
  gone: l,
  autoIn: t
}) {
  return v.jsxs("div", {
    className: `pigeon__how${l?" is-gone":""}`,
    "aria-hidden": l,
    children: [v.jsx("h2", {
      className: "pigeon__how-title",
      children: "How to be a pigeon"
    }), v.jsxs("ol", {
      className: "pigeon__panels",
      children: [v.jsxs("li", {
        children: [v.jsx("b", {
          className: "pigeon__shout",
          children: "Hold!"
        }), v.jsxs("span", {
          className: "pigeon__keys pigeon__keys--desk",
          "aria-hidden": "true",
          children: [v.jsx("kbd", {
            className: "pigeon__space",
            children: "Space"
          }), v.jsx("i", {
            children: "or"
          }), v.jsxs("svg", {
            className: "pigeon__mouse",
            viewBox: "0 0 22 32",
            children: [v.jsx("rect", {
              x: "1.5",
              y: "1.5",
              width: "19",
              height: "29",
              rx: "9.5"
            }), v.jsx("path", {
              className: "is-lit",
              d: "M11 2.2A8.8 8.8 0 0 0 2.2 11v3H11Z"
            }), v.jsx("path", {
              d: "M11 2v12M2 14h18"
            })]
          })]
        }), v.jsx("span", {
          className: "pigeon__keys pigeon__keys--touch",
          "aria-hidden": "true",
          children: v.jsxs("svg", {
            className: "pigeon__finger",
            viewBox: "0 0 32 32",
            children: [v.jsx("circle", {
              cx: "16",
              cy: "16",
              r: "13"
            }), v.jsx("circle", {
              className: "is-lit",
              cx: "16",
              cy: "16",
              r: "6.5"
            })]
          })
        }), v.jsx("span", {
          className: "pigeon__says",
          children: "Fold your wings and dive"
        })]
      }), v.jsxs("li", {
        children: [v.jsx("b", {
          className: "pigeon__shout",
          children: "Let go!"
        }), v.jsx("span", {
          className: "pigeon__keys",
          "aria-hidden": "true",
          children: v.jsxs("svg", {
            className: "pigeon__swoop",
            viewBox: "0 0 56 32",
            children: [v.jsx("path", {
              d: "M3 5C10 30 30 34 49 8"
            }), v.jsx("path", {
              d: "M40 7.5 49.5 7 50 17"
            })]
          })
        }), v.jsx("span", {
          className: "pigeon__says",
          children: "Ride up the far side and get flung"
        })]
      }), v.jsxs("li", {
        children: [v.jsx("b", {
          className: "pigeon__shout",
          children: "Steer"
        }), v.jsxs("span", {
          className: "pigeon__keys pigeon__keys--desk",
          "aria-hidden": "true",
          children: [v.jsx("kbd", {
            children: "←"
          }), v.jsx("kbd", {
            children: "→"
          })]
        }), v.jsx("span", {
          className: "pigeon__keys pigeon__keys--touch",
          "aria-hidden": "true",
          children: v.jsx("svg", {
            className: "pigeon__swoop",
            viewBox: "0 0 56 32",
            children: v.jsx("path", {
              d: "M22 16H5M11 9.5 4.5 16 11 22.5M34 16h17M45 9.5 51.5 16 45 22.5"
            })
          })
        }), v.jsxs("span", {
          className: "pigeon__says",
          children: [v.jsx("span", {
            className: "pigeon__keys--desk",
            children: "Arrows or the pointer"
          }), v.jsx("span", {
            className: "pigeon__keys--touch",
            children: "Hold to one side"
          })]
        })]
      })]
    }), v.jsxs("ul", {
      className: "pigeon__tips",
      children: [v.jsxs("li", {
        children: [v.jsxs("svg", {
          viewBox: "-12 -12 24 24",
          "aria-hidden": "true",
          children: [v.jsx("circle", {
            className: "is-fill",
            r: "5"
          }), v.jsx("path", {
            d: "M0-10v2.6M0 7.4V10M-10 0h2.6M7.4 0H10M-7 -7l1.9 1.9M5.1 5.1 7 7M-7 7l1.9-1.9M5.1-5.1 7-7"
          })]
        }), v.jsxs("span", {
          children: [v.jsx("em", {
            children: "3"
          }), " swoops in a row: the day moves on"]
        })]
      }), v.jsxs("li", {
        children: [v.jsxs("svg", {
          viewBox: "-12 -12 24 24",
          "aria-hidden": "true",
          children: [v.jsx("path", {
            className: "is-paper",
            d: "M-7 1.5a3 3 0 0 1 1-5.6 3.4 3.4 0 0 1 6-1.4 3.2 3.2 0 0 1 5.2 2 3 3 0 0 1-.8 5.6 3 3 0 0 1-5 1.4 3.2 3.2 0 0 1-5.4-.2 2.4 2.4 0 0 1-1-1.8Z"
          }), v.jsx("path", {
            d: "M-4.5 4.8v4M3 4.8v4"
          }), v.jsx("ellipse", {
            className: "is-ink",
            cx: "7.2",
            cy: "-2.4",
            rx: "2.6",
            ry: "2"
          })]
        }), v.jsxs("span", {
          children: ["Sheep are springy. ", v.jsx("em", {
            children: "Boing!"
          })]
        })]
      }), v.jsxs("li", {
        children: [v.jsxs("svg", {
          viewBox: "-12 -12 24 24",
          "aria-hidden": "true",
          children: [v.jsx("path", {
            className: "is-fill",
            d: "M2-10 8-3 1 4-5-3Z"
          }), v.jsx("path", {
            d: "M1 4C0 7-3 6-4 8.5s-3 2-4 2.5"
          }), v.jsx("path", {
            d: "M-6 6.5 -4 8.5M-9 9.5l1.5 1.5"
          })]
        }), v.jsx("span", {
          children: "Kites wheel where the air rises"
        })]
      }), v.jsxs("li", {
        children: [v.jsxs("svg", {
          viewBox: "-12 -12 24 24",
          "aria-hidden": "true",
          children: [v.jsx("path", {
            className: "is-fill",
            d: "M4-9c3 1 4 4 3 7L1 4l-4-4 6-6Z"
          }), v.jsx("path", {
            d: "M-3 0-6 0-2-4M1 4v3l4-4M-3 4l-5 5M-5 2l-4 3M0 6l-3 4"
          })]
        }), v.jsxs("span", {
          children: [v.jsx("em", {
            children: "5"
          }), " in a row: off the planet!"]
        })]
      })]
    }), v.jsxs("p", {
      className: "pigeon__space-tip",
      children: [v.jsxs("svg", {
        viewBox: "0 0 40 24",
        "aria-hidden": "true",
        children: [v.jsx("ellipse", {
          className: "is-ring",
          cx: "20",
          cy: "12",
          rx: "17",
          ry: "9.5"
        }), v.jsx("circle", {
          className: "is-fill",
          cx: "20",
          cy: "12",
          r: "5.5"
        }), v.jsx("path", {
          className: "is-path",
          d: "M34 5.5C38 2 39 1 39.5 0.5"
        })]
      }), v.jsxs("span", {
        children: [v.jsx("b", {
          children: "In space:"
        }), " hold to swing round the nearest world, let go to fling off it, or keep holding to land on it; out among the stars, hold round one to go in"]
      })]
    }), t && v.jsx(zl, {
      read: t
    })]
  })
}

function or(l, t, s, e = .12) {
  const o = [];
  for (let i = 0; i < l * 2; i++) {
    const n = i / (l * 2) * Math.PI * 2,
      r = i % 2 ? s : t * (1 - e * (i * 7 % 3) * .5);
    o.push(`${(Math.cos(n)*r).toFixed(1)},${(Math.sin(n)*r).toFixed(1)}`)
  }
  return o.join(" ")
}
or(11, 30, 21);
const Sl = or(9, 15, 10.5, .1);

function Ta(l, t = 900) {
  const [s, e] = Y.useState(!1), o = Y.useRef(l);
  return Y.useEffect(() => {
    if (Object.is(o.current, l)) return;
    o.current = l, e(!0);
    const i = setTimeout(() => e(!1), t);
    return () => clearTimeout(i)
  }, [l, t]), s
}

function Nl({
  what: l
}) {
  return v.jsxs("span", {
    className: "pigeon-loading",
    children: [l, v.jsxs("span", {
      className: "pigeon-loading__dots",
      "aria-hidden": "true",
      children: [v.jsx("i", {
        children: "."
      }), v.jsx("i", {
        children: "."
      }), v.jsx("i", {
        children: "."
      })]
    })]
  })
}

function Il({
  i: l
}) {
  if (l === 3) return v.jsxs("svg", {
    viewBox: "-12 -12 24 24",
    "aria-hidden": "true",
    children: [v.jsx("path", {
      className: "is-fill",
      d: "M3.5-7.5A8 8 0 1 0 7 4 6.5 6.5 0 0 1 3.5-7.5Z"
    }), v.jsx("path", {
      className: "is-star",
      d: "M7-8l.9 2 2 .9-2 .9L7-2.2l-.9-2-2-.9 2-.9Z"
    })]
  });
  if (l === 1) return v.jsxs("svg", {
    viewBox: "-12 -12 24 24",
    "aria-hidden": "true",
    children: [v.jsx("circle", {
      className: "is-fill",
      r: "5"
    }), v.jsx("path", {
      d: "M0-10v2.6M0 7.4V10M-10 0h2.6M7.4 0H10M-7 -7l1.9 1.9M5.1 5.1 7 7M-7 7l1.9-1.9M5.1-5.1 7-7"
    })]
  });
  const t = l === 0;
  return v.jsxs("svg", {
    viewBox: "-12 -12 24 24",
    "aria-hidden": "true",
    children: [v.jsx("path", {
      className: "is-fill",
      d: "M-6 4A6 6 0 0 1 6 4Z"
    }), v.jsx("path", {
      d: "M-10.5 4h21M0-5.5v-2.5M-6.5-2.8-8.2-4.5M6.5-2.8 8.2-4.5"
    }), v.jsx("path", {
      d: t ? "M0 9.5V6.5M-2 8.5 0 6.5 2 8.5" : "M0 6.5v3M-2 7.5 0 9.5 2 7.5"
    })]
  })
}

function Tl({
  height: l,
  speed: t,
  highest: s,
  mostSlings: e = 0,
  times: o,
  time: i,
  inSpace: n = !1
}) {
  const r = Ta(s, 1100),
    h = Ta(e, 1600);
  return v.jsxs("div", {
    className: `pigeon-dash${n?" is-space":""}`,
    children: [v.jsxs("dl", {
      className: "pigeon-dash__figs",
      children: [v.jsxs("div", {
        children: [v.jsx("dt", {
          children: "Height"
        }), v.jsx("dd", {
          children: l
        })]
      }), v.jsxs("div", {
        children: [v.jsx("dt", {
          children: "Speed"
        }), v.jsx("dd", {
          children: t
        })]
      }), v.jsxs("div", {
        className: r ? "is-new" : "",
        children: [v.jsx("dt", {
          children: "Highest"
        }), v.jsx("dd", {
          children: s
        })]
      }), (n || e > 0) && v.jsxs("div", {
        className: `pigeon-dash__slings${h?" is-new":""}`,
        children: [v.jsx("dt", {
          children: "Most slings"
        }), v.jsx("dd", {
          children: e
        })]
      })]
    }), v.jsx("span", {
      className: "pigeon-dash__sep",
      "aria-hidden": "true"
    }), v.jsxs("div", {
      className: "pigeon-dash__day",
      children: [v.jsx("ol", {
        "aria-label": `Time of day: ${o[i]}`,
        children: o.map((a, u) => v.jsxs("li", {
          className: u === i ? "is-on" : "",
          "aria-current": u === i ? "step" : void 0,
          title: a,
          children: [u === i && v.jsx("svg", {
            className: "pigeon-dash__burst",
            viewBox: "-17 -17 34 34",
            children: v.jsx("polygon", {
              points: Sl
            })
          }, i), v.jsx(Il, {
            i: u
          })]
        }, a))
      }), v.jsx("span", {
        className: "pigeon-dash__now",
        "aria-hidden": "true",
        children: o[i]
      }, i)]
    })]
  })
}

function Ol(l) {
  const [s, e] = Y.useState(0);
  return Y.useEffect(() => {}, [null]), l
}

function jl({
  read: l
}) {
  const [t, s] = Y.useState(null), e = Y.useRef(null), o = Y.useRef(null), i = Y.useRef(l);
  return i.current = l, Y.useEffect(() => {
    let n = 0,
      r = null,
      h = 0,
      a = 0;
    const u = d => {
      var m, p, y, x;
      n = requestAnimationFrame(u);
      const f = i.current();
      if (f && f.k < 1) h = 0, a = f.k, f.what !== r && s(r = f.what), e.current && (e.current.style.transform = `scaleX(${f.k})`), (m = o.current) == null || m.classList.remove("is-gone");
      else if (r !== null)
        if (h) d - h > 400 && ((x = o.current) == null || x.classList.remove("is-done"), s(r = null));
        else {
          h = d;
          const w = !!f || a > .85;
          w && e.current && (e.current.style.transform = "scaleX(1)"), (p = o.current) == null || p.classList.toggle("is-done", w), (y = o.current) == null || y.classList.add("is-gone")
        }
    };
    return n = requestAnimationFrame(u), () => cancelAnimationFrame(n)
  }, []), t === null ? null : v.jsxs("div", {
    className: "pigeon-hold",
    ref: o,
    role: "progressbar",
    "aria-label": t,
    children: [v.jsxs("span", {
      className: "pigeon-hold__what",
      children: ["Hold on… ", t]
    }), v.jsx("span", {
      className: "pigeon-hold__bar",
      children: v.jsx("i", {
        ref: e
      })
    })]
  })
}
const El = at.map(l => l.name);

function Oa(l) {
  const t = Math.min(l < 150 ? l : 150 * Math.exp((l - 150) / 135), 1496e8);
  return t < 1e3 ? `${Math.round(t)} m` : t >= 1e10 ? `${(t/1496e8).toFixed(2)} AU` : t >= 1e9 ? `${Math.round(t/1e9)}M km` : t >= 1e7 ? `${Math.round(t/1e3).toLocaleString("en")} km` : `${t<1e4?(t/1e3).toFixed(1):Math.round(t/1e3)} km`
}

function Wl() {
  const l = Y.useRef(null),
    [t, s] = Y.useState(null),
    [e, o] = Y.useState(!1),
    [i, n] = Y.useState(null),
    [r, h] = Y.useState(0),
    [a, u] = Y.useState(0),
    [d, f] = Y.useState(!1),
    [m, p] = Y.useState(0),
    [y, x] = Y.useState([]),
    w = Y.useRef(0);
  Y.useEffect(() => {
    var F;
    (F = document.fonts) == null || F.load("80px Bangers")
  }, []);
  const [g, M] = Y.useState(!1), [z, k] = Y.useState(!1), [j, E] = Y.useState(Ls), {
    mount: S,
    error: L
  } = Or({
    bloom: {
      strength: .25,
      radius: .6,
      threshold: 1.6
    },
    fov: To,
    far: 1800,
    maxPixelRatio: nl
  }, F => {
    const $ = new xl(F, {
      onReady: () => o(!0),
      onFacts: n,
      onSwoops: h,
      onSlings: (P, V) => {
        u(P), f(V), p(_ => Math.max(_, P))
      },
      onFlaps: () => {},
      onWord: P => x(V => {
        const _ = {
            id: ++w.current,
            ...P
          },
          D = Ei(P);
        return [...V.filter(ut => Ei(ut) !== D).slice(-1), _]
      }),
      onTime: E,
      onInput: () => M(!0),
      onAuto: k
    });
    return l.current = $, s($), () => {
      $.dispose(), l.current = null, s(null)
    }
  }), N = Ol({
    swoops: r,
    time: j,
    slings: a,
    inSpace: d,
    mostSlings: m
  });
  return v.jsxs(jr, {
    slug: "homing",
    stage: S,
    error: L,
    loading: e ? null : v.jsx(Nl, {
      what: "Raising the clouds"
    }),
    coach: F => e && !_o && !Na && v.jsx(Al, {
      gone: F,
      autoIn: () => {
        var $;
        return (($ = l.current) == null ? void 0 : $.autoIn) ?? null
      }
    }),
    touched: g || z,
    dockLabel: "Homing",
    dock: v.jsx(Tl, {
      height: i ? Oa(i.height) : "…",
      speed: i ? `${Math.round(i.speed)} km/h` : "…",
      highest: i ? Oa(i.best) : "…",
      mostSlings: N.mostSlings,
      times: El,
      time: N.time,
      inSpace: N.inSpace
    }),
    children: [N.inSpace && v.jsx("i", {
      className: "pigeon-space",
      hidden: !0
    }), z && v.jsx(Rr, {}), e && v.jsx(jl, {
      read: () => {
        var F;
        return ((F = l.current) == null ? void 0 : F.entering) ?? null
      }
    }), y.map(F => v.jsx(Ur, {
      ...F
    }, F.id)), Na && e && v.jsx(kl, {
      scene: t
    })]
  })
}
export {
  Wl as
  default
};