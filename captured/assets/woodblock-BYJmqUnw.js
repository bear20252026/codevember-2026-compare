import {
  j as e,
  r as o,
  aV as W,
  aW as H,
  bb as x,
  bc as j,
  bd as y,
  bZ as T,
  bj as B,
  h as L
} from "./codevember-DZnWM2p0.js";
import {
  f as D,
  s as V,
  a as G,
  b as U,
  W as q,
  w as z,
  e as $
} from "./scene-BFmPzd3Y.js";
import {
  d as S,
  T as K,
  a as Q,
  S as Y
} from "./woodblock-DR7Rb7Hz.js";
import "./panel-CekO1Wok.js";
import "./values-BVj0PxuC.js";
import "./tour-world-DBxwXE8r.js";
import "./cloud-volume-DnOXOMsP.js";
import "./cloud-noise-7u1VXvl-.js";
import "./rng-CXptGRYr.js";
import "./data-url-C7upSYRT.js";
import "./three.module-DuJ7aB0h.js";
import "./BufferGeometryUtils-CCLN_Tpk.js";
import "./settle-CtqUkAcO.js";
const Z = [{
    keys: ["drag"],
    does: "Move over the land"
  }, {
    keys: ["rdrag"],
    touch: [],
    does: "Turn and tilt"
  }, {
    keys: ["scroll"],
    touch: ["pinch"],
    does: "Come in"
  }, {
    keys: ["Space"],
    touch: [],
    does: "Tour, or let it wait"
  }],
  J = "Take the camera whenever you like: the tour goes on from there",
  X = e.jsxs(e.Fragment, {
    children: [e.jsx("h3", {
      children: "What’s on the screen"
    }), e.jsxs("div", {
      className: "coach__cols",
      children: [e.jsxs("section", {
        children: [e.jsx("h4", {
          children: "The tour"
        }), e.jsx("p", {
          children: "It starts on the ground and flies from place to place: the towns, the fields, a bridge, the lake, each named in the cartouche bottom right. Settle anew settles the land from another seed, in that seed’s own palette; the swatches in the bar choose another print’s colours."
        })]
      }), e.jsxs("section", {
        children: [e.jsx("h4", {
          children: "Taking the camera"
        }), e.jsxs("p", {
          children: ["Drag moves over the land, the right button (or ", e.jsx("kbd", {
            children: "⇧"
          }), " and drag) turns and tilts, scrolling comes in, down among the houses. The arrows move, ", e.jsx("kbd", {
            children: "⇧"
          }), " with them turns, ", e.jsx("kbd", {
            children: "+"
          }), " ", e.jsx("kbd", {
            children: "−"
          }), " come in. It keeps inland, never out over the edge."]
        })]
      }), e.jsxs("section", {
        children: [e.jsx("h4", {
          children: "Giving it back"
        }), e.jsxs("p", {
          children: ["Left alone a few seconds (the bar counts them down), the tour goes on from where you’ve taken it, the nearest place first. Tour", " ", e.jsx("kbd", {
            children: "Space"
          }), " goes on now, or lets it wait. The address keeps the seed and the view: a link opens on just what you see."]
        })]
      })]
    }), e.jsx("h3", {
      children: "How it’s made"
    }), e.jsxs("div", {
      className: "coach__cols",
      children: [e.jsxs("section", {
        children: [e.jsx("h4", {
          children: "The land"
        }), e.jsx("p", {
          children: "A Patch of Earth’s: a square 4.8 km across, cut from a small planet’s face and laid flat, its hills, rivers and lakes the planet’s own, the forest standing where the land suits it."
        })]
      }), e.jsxs("section", {
        children: [e.jsx("h4", {
          children: "The settling"
        }), e.jsx("p", {
          children: "From the seed, the land’s surveyed for wide, flat, dry ground near a river: towns there, villages further off, fields round them, hamlets and homesteads where homesteads do well. Each is put down as A Patch of Earth’s tools would, roads routed and bridged."
        })]
      }), e.jsxs("section", {
        children: [e.jsx("h4", {
          children: "The flight"
        }), e.jsx("p", {
          children: "Worked out whole as each leg begins: an arc round each place, a run along the river or over a bridge, smoothed into one flight and lifted clear of the hills and the trees’ tops."
        })]
      }), e.jsxs("section", {
        children: [e.jsx("h4", {
          children: "The print"
        }), e.jsx("p", {
          children: "After Hokusai’s Shimomeguro. Each pixel’s plate is read from the land’s own maps where it falls (forest, field, road, water, rock), one pigment a plate, a second where its shade is cut: tufts stippled on the hills, lines along the shore, indigo across the top of the sky."
        })]
      }), e.jsxs("section", {
        children: [e.jsx("h4", {
          children: "The key block"
        }), e.jsx("p", {
          children: "A sumi line wherever two plates meet and round every silhouette, the colours printed a hair off true, on washi’s grain. Mist lies round the board’s edge, and a far peak stands over it all, as in each of the Thirty-six Views."
        })]
      }), e.jsxs("section", {
        children: [e.jsx("h4", {
          children: "The picture"
        }), e.jsx("p", {
          children: "three.js on WebGPU, its shaders in TSL: the board drawn as A Patch of Earth draws it, then printed over in two passes, the plates and the key block."
        })]
      })]
    }), e.jsxs("p", {
      className: "coach__credits",
      children: ["After Katsushika Hokusai’s ", e.jsx("em", {
        children: "Shimomeguro"
      }), ", from the Thirty-six Views of Mount Fuji (c. 1830–32); drawn with", " ", e.jsx("a", {
        href: "https://threejs.org",
        children: "three.js"
      }), "."]
    })]
  }),
  ee = "Thirty-six Views of a Patch of Earth",
  te = e.jsx(j, {
    children: e.jsx("path", {
      d: "M7 5v10l8-5z",
      className: "fill"
    })
  });

function E() {
  const n = Number(new URLSearchParams(L()).get("seed"));
  return Number.isFinite(n) && n > 0 ? Math.floor(n) : 36
}

function fe() {
  const n = o.useRef(null),
    u = o.useRef(null),
    [M, _] = o.useState("Forming the land"),
    [N, P] = o.useState(null),
    [h, C] = o.useState(null);
  o.useLayoutEffect(() => {
    const t = document.documentElement;
    return t.classList.add("wb-theme"), S(D(V(E()))), () => {
      t.classList.remove("wb-theme", "wb-ready");
      for (const [s] of K) t.style.removeProperty(s)
    }
  }, []);
  const g = o.useRef(null);
  h && (g.current = h);
  const c = h ?? g.current,
    [, R] = o.useState(0),
    a = o.useCallback(() => R(t => t + 1), []),
    {
      mount: A,
      error: O
    } = W({
      fov: 30,
      bloom: {
        strength: 0,
        radius: 0,
        threshold: 1
      },
      exposure: 1,
      maxPixelRatio: 1.5,
      background: "#f3ead0"
    }, t => {
      const s = new q(t, {
        onBusy: _,
        onError: P,
        onChange: a,
        onCaption: C
      }, E(), B(new URLSearchParams(L())));
      n.current = s;
      const l = () => S(s.print.pigments);
      s.print.onTinted = l, l();
      const w = z(s, a);
      return u.current = w, s.changes = () => $(w.carry()), s.open(), () => {
        u.current = null, w.dispose(), s.dispose(), n.current = null, window.__woodblock === s && delete window.__woodblock
      }
    }),
    r = n.current,
    i = r == null ? void 0 : r.tour,
    p = !!(i != null && i.waiting);
  o.useEffect(() => {
    if (!p) return;
    const t = setInterval(a, 500);
    return () => clearInterval(t)
  }, [p, a]);
  const m = o.useCallback(() => {
    var s, l;
    const t = (s = n.current) == null ? void 0 : s.tour;
    !t || !((l = n.current) != null && l.settled) || (t.playing ? (t.interrupt(), t.stop(), t.waiting = !1) : t.resume(), a())
  }, [a]);
  o.useEffect(() => {
    const t = s => {
      s.code !== "Space" || s.target instanceof HTMLInputElement || (s.preventDefault(), m())
    };
    return window.addEventListener("keydown", t), () => window.removeEventListener("keydown", t)
  }, [m]);
  const F = t => {
      var s, l;
      (s = n.current) == null || s.print.usePalette(t), (l = u.current) == null || l.refresh(), a()
    },
    I = () => {
      const t = n.current;
      if (!t || !t.settled) return;
      const s = Math.floor(Math.random() * 1e6) + 1;
      t.resettle(s), a()
    },
    b = r == null ? void 0 : r.camera,
    k = p && i && b ? Math.max(0, Math.ceil(i.settings.resumeAfter - b.idle)) : null,
    d = !!(i != null && i.playing),
    v = o.useRef(!1);
  r != null && r.settled && (v.current = !0);
  const f = v.current;
  return o.useEffect(() => {
    document.documentElement.classList.toggle("wb-ready", f)
  }, [f]), e.jsxs(H, {
    slug: "woodblock",
    stage: A,
    error: O ?? N,
    loading: M,
    loadingAt: "middle",
    controls: Z,
    coachFoot: J,
    coachMore: X,
    coachAt: "middle",
    quiet: !0,
    split: !0,
    dockLabel: "The tour",
    dock: e.jsxs(e.Fragment, {
      children: [e.jsx(x, {
        solid: !0,
        icon: d ? e.jsx(j, {
          d: y.pause
        }) : te,
        label: d ? "Touring" : k !== null ? `Tour · ${k} s` : "Tour",
        tip: d ? "Let it wait · Space" : "Go on touring · Space",
        held: !d,
        disabled: !(r != null && r.settled),
        onClick: m
      }), e.jsx(T, {}), e.jsx("span", {
        className: "wb-swatches",
        role: "group",
        "aria-label": "Palette",
        children: G.map(t => e.jsx(x, {
          className: "wb-swatch",
          icon: e.jsx(Y, {
            name: t
          }),
          tip: U[t].title,
          on: (r == null ? void 0 : r.print.style.palette) === t,
          onClick: () => F(t)
        }, t))
      }), e.jsx(T, {}), e.jsx(x, {
        icon: e.jsx(j, {
          d: y.turn
        }),
        label: "Settle anew",
        tip: "The same land, settled from another seed",
        disabled: !(r != null && r.settled),
        onClick: I
      })]
    }),
    children: [e.jsx(Q, {
      gone: f
    }), e.jsxs("div", {
      className: "wb-print",
      children: [e.jsxs("div", {
        className: `wb-cartouche${h?" is-shown":""}`,
        role: "status",
        "aria-hidden": !h,
        children: [e.jsx("span", {
          className: "wb-cartouche__series",
          children: ee
        }), e.jsx("span", {
          className: "wb-cartouche__title",
          children: c == null ? void 0 : c.title
        }), (c == null ? void 0 : c.note) && e.jsx("span", {
          className: "wb-cartouche__note",
          children: c.note
        })]
      }), e.jsxs("svg", {
        className: "wb-seal",
        viewBox: "0 0 40 52",
        "aria-hidden": "true",
        children: [e.jsx("rect", {
          x: "2",
          y: "2",
          width: "36",
          height: "48",
          rx: "4"
        }), e.jsx("path", {
          d: "M11 12h18M20 12v10M12 22h16M14 30h12v12H14zM14 36h12"
        })]
      })]
    })]
  })
}
export {
  fe as
  default
};