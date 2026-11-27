import {
  j as a
} from "./codevember-DZnWM2p0.js";
const l = e => Math.round(e).toLocaleString("en-GB");

function u({
  status: e,
  open: t,
  onToggle: s
}) {
  const d = e.stage !== "done" && e.stage !== "failed",
    o = e.stage === "building" ? (e.progress ?? 0) * .05 : Math.min(1, e.samples / e.of) * (e.stage === "done" ? 1 : .97),
    i = e.stage === "tracing" && e.rate && e.rate > 0 ? Math.max(0, (e.of - e.samples) / e.rate) : null,
    c = [
      ["Samples a pixel", `${Math.floor(e.samples)} of ${e.of}`],
      ["Speed", e.rate ? `${e.rate.toFixed(1)} a second` : "…"],
      ["Time", e.seconds !== void 0 ? `${e.seconds.toFixed(1)} s${i!==null?` · ~${Math.ceil(i)} s to go`:""}` : "…"],
      ["Picture", e.width && e.height ? `${e.width} × ${e.height} px` : "…"],
      ["Rays a second", e.rate && e.width && e.height ? `${(e.rate*e.width*e.height/1e6).toFixed(0)} million` : "…"],
      ["Bounces", e.bounces ? `up to ${e.bounces}` : "…"],
      ["Triangles", e.triangles ? l(e.triangles) : "…"],
      ["Lights", e.lights ? `sun${e.lights>1?` + ${e.lights-1} lamps`:""}` : "…"],
      ["BVH built in", e.buildMs ? `${l(e.buildMs)} ms` : "…"],
      ["Denoiser", e.stage === "done" ? "Open Image Denoise · done" : e.stage === "denoising" ? "Open Image Denoise · working" : "Open Image Denoise · at the end"]
    ];
  return a.jsxs("div", {
    className: `trace-pill pane${t?" is-open":""}`,
    role: "status",
    children: [a.jsxs("button", {
      type: "button",
      className: "trace-pill__head",
      onClick: s,
      "aria-expanded": t,
      "data-tip": t ? void 0 : "How it’s rendering",
      children: [d ? a.jsx("span", {
        className: "status__spinner",
        "aria-hidden": "true"
      }) : a.jsx("span", {
        className: "trace-pill__done",
        "aria-hidden": "true"
      }), a.jsx("span", {
        className: "trace-pill__line",
        children: g(e)
      }), e.stage === "tracing" && r(e) && a.jsx("span", {
        className: "trace-pill__eta",
        children: r(e)
      }), a.jsx("svg", {
        className: "trace-pill__chev",
        viewBox: "0 0 20 20",
        "aria-hidden": "true",
        children: a.jsx("path", {
          d: "M6 8l4 4 4-4"
        })
      })]
    }), a.jsx("div", {
      className: "trace-pill__fold",
      inert: !t,
      children: a.jsxs("div", {
        className: "trace-pill__body",
        children: [a.jsx("div", {
          className: "trace-pill__bar",
          "aria-hidden": "true",
          children: a.jsx("span", {
            style: {
              transform: `scaleX(${o})`
            }
          })
        }), a.jsx("dl", {
          className: "trace-pill__facts",
          children: c.map(([n, h]) => a.jsxs("div", {
            children: [a.jsx("dt", {
              children: n
            }), a.jsx("dd", {
              children: h
            })]
          }, n))
        }), a.jsx("p", {
          className: "trace-pill__note",
          children: "Traced by three-gpu-pathtracer on WebGPU, while the view holds still; any move starts it again."
        })]
      })
    })]
  })
}

function r(e) {
  if (!e.rate || e.samples < 4) return "";
  const t = Math.max(0, (e.of - e.samples) / e.rate);
  return t >= 90 ? `~${Math.round(t/60)} min left` : `~${Math.max(1,Math.ceil(t))} s left`
}

function g(e) {
  return e.stage === "building" ? `Path tracing · building · ${Math.round((e.progress??0)*100)}%` : e.stage === "tracing" ? `Path tracing · ${Math.floor(e.samples)} of ${e.of} samples` : e.stage === "denoising" ? "Path tracing · denoising" : e.stage === "failed" ? `Path tracing failed · ${e.detail??""}` : `Path traced · ${e.of} samples, denoised`
}
export {
  u as T
};