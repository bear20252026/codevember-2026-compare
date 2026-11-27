import {
  j as s
} from "./codevember-DZnWM2p0.js";
import {
  f as o
} from "./scene-BFmPzd3Y.js";
const n = [
  ["--wb-paper", "mist"],
  ["--wb-ink", "ink"],
  ["--wb-indigo", "skyTop"],
  ["--wb-peak", "peak"],
  ["--wb-snow", "snow"],
  ["--wb-mist-edge", "mistEdge"]
];

function c(t) {
  const e = document.documentElement;
  for (const [a, i] of n) e.style.setProperty(a, t[i])
}

function d({
  name: t
}) {
  const e = o(t);
  return s.jsxs("svg", {
    viewBox: "0 0 20 20",
    "aria-hidden": "true",
    children: [s.jsx("path", {
      d: "M10 2a8 8 0 0 0 0 16z",
      fill: e.meadow,
      stroke: "none"
    }), s.jsx("path", {
      d: "M10 2a8 8 0 0 1 8 8h-8z",
      fill: e.forest,
      stroke: "none"
    }), s.jsx("path", {
      d: "M18 10a8 8 0 0 1-8 8v-8z",
      fill: e.water,
      stroke: "none"
    }), s.jsx("circle", {
      cx: "10",
      cy: "10",
      r: "8.2",
      strokeWidth: "1.2"
    })]
  })
}

function l({
  gone: t,
  series: e = "Thirty-six Views",
  name: a = "of a Patch of Earth"
}) {
  return s.jsxs("div", {
    className: `wb-sheet${t?" is-gone":""}`,
    "aria-hidden": "true",
    children: [s.jsxs("svg", {
      className: "wb-sheet__view",
      viewBox: "0 0 1600 900",
      preserveAspectRatio: "xMidYMid slice",
      children: [s.jsxs("defs", {
        children: [s.jsxs("linearGradient", {
          id: "wb-sheet-sky",
          x1: "0",
          y1: "0",
          x2: "0",
          y2: "1",
          children: [s.jsx("stop", {
            offset: "0",
            className: "wb-sheet__stop--indigo"
          }), s.jsx("stop", {
            offset: "0.55",
            className: "wb-sheet__stop--indigo-soft"
          }), s.jsx("stop", {
            offset: "1",
            className: "wb-sheet__stop--clear"
          })]
        }), s.jsxs("linearGradient", {
          id: "wb-sheet-mist",
          x1: "0",
          y1: "0",
          x2: "0",
          y2: "1",
          children: [s.jsx("stop", {
            offset: "0",
            className: "wb-sheet__stop--mist"
          }), s.jsx("stop", {
            offset: "1",
            className: "wb-sheet__stop--paper"
          })]
        })]
      }), s.jsx("rect", {
        className: "wb-sheet__sky",
        x: "0",
        y: "0",
        width: "1600",
        height: "230"
      }), s.jsx("path", {
        className: "wb-sheet__peak",
        d: "M700 640 Q 900 600 1010 492 L 1090 492 Q 1200 600 1400 640 Z"
      }), s.jsx("path", {
        className: "wb-sheet__snow",
        d: "M1010 492 L 1090 492 L 1118 520 L 1104 528 L 1092 518 L 1078 540 L 1066 522 L 1052 536 L 1040 520 L 1026 532 L 1014 518 L 996 526 Z"
      }), s.jsx("path", {
        className: "wb-sheet__mist",
        d: "M0 628 C 160 608 300 640 470 620 S 760 600 900 626 S 1180 646 1330 616 S 1520 606 1600 622 L 1600 760 C 1400 742 1180 770 960 752 S 520 736 300 756 S 80 744 0 752 Z"
      })]
    }), s.jsxs("div", {
      className: "wb-sheet__title",
      children: [s.jsx("span", {
        className: "wb-sheet__series",
        children: e
      }), s.jsx("span", {
        className: "wb-sheet__name",
        children: a
      })]
    })]
  })
}
export {
  d as S, n as T, l as a, c as d
};