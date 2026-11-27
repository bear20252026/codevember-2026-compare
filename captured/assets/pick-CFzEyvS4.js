import {
  r as c,
  j as a,
  bb as N,
  bc as R,
  bd as v
} from "./codevember-DZnWM2p0.js";
const d = 8,
  b = n => n instanceof HTMLInputElement || n instanceof HTMLTextAreaElement || n instanceof HTMLSelectElement || n instanceof HTMLElement && n.isContentEditable;

function M({
  label: n,
  items: u,
  chosen: p,
  onChoose: m,
  hotkey: o,
  disabled: f,
  className: k
}) {
  const [r, l] = c.useState(!1), y = c.useRef(null), L = c.useRef(null), i = u.find(e => e.name === p) ?? u[0], g = c.useRef({
    items: u,
    chosen: p,
    onChoose: m,
    disabled: f
  });
  g.current = {
    items: u,
    chosen: p,
    onChoose: m,
    disabled: f
  }, c.useEffect(() => {
    f && l(!1)
  }, [f]), c.useEffect(() => {
    const e = t => {
      if (b(t.target) || t.metaKey || t.ctrlKey || t.altKey) return;
      const {
        items: s,
        chosen: E,
        onChoose: $,
        disabled: w
      } = g.current;
      if (w) return;
      if (o && t.key.toLowerCase() === o.toLowerCase()) {
        t.repeat || l(h => !h);
        return
      }
      if (!r) return;
      if (t.key === "Escape") {
        l(!1);
        return
      }
      const j = t.key === "ArrowDown" || t.key === "ArrowRight" ? 1 : t.key === "ArrowUp" || t.key === "ArrowLeft" ? -1 : 0;
      if (!j) return;
      t.preventDefault(), t.stopPropagation();
      const x = s.length,
        C = s.findIndex(h => h.name === E);
      $(s[((C + j) % x + x) % x].name)
    };
    return addEventListener("keydown", e, !0), () => removeEventListener("keydown", e, !0)
  }, [o, r]), c.useEffect(() => {
    if (!r) return;
    const e = t => {
      var s;
      (!(t.target instanceof Node) || !((s = y.current) != null && s.contains(t.target))) && l(!1)
    };
    return addEventListener("pointerdown", e, !0), () => removeEventListener("pointerdown", e, !0)
  }, [r]), c.useLayoutEffect(() => {
    const e = L.current;
    if (!r || !e) return;
    const t = () => {
      e.style.setProperty("--shift", "0px");
      const s = e.getBoundingClientRect(),
        E = s.left < d ? d - s.left : s.right > innerWidth - d ? innerWidth - d - s.right : 0;
      e.style.setProperty("--shift", `${Math.round(E)}px`)
    };
    return t(), addEventListener("resize", t), () => removeEventListener("resize", t)
  }, [r]);
  const _ = o ? ` · ${o.toUpperCase()}` : "";
  return a.jsxs("span", {
    className: `pick${k?` ${k}`:""}`,
    ref: y,
    children: [a.jsx(N, {
      className: `pick__button${r?" is-held":""}`,
      icon: i == null ? void 0 : i.icon,
      label: a.jsxs(a.Fragment, {
        children: [n, a.jsx("span", {
          className: "pick__caret",
          children: a.jsx(R, {
            d: r ? v.down : v.up
          })
        })]
      }),
      tip: r ? void 0 : `${n}: ${(i==null?void 0:i.title)??""}${_}`,
      "aria-label": `${n}: ${(i==null?void 0:i.title)??""}`,
      "aria-haspopup": "menu",
      "aria-expanded": r,
      disabled: f,
      onClick: () => l(e => !e)
    }), r && a.jsxs("span", {
      className: "pick__card",
      ref: L,
      role: "menu",
      "aria-label": n,
      children: [a.jsxs("span", {
        className: "pick__head",
        "aria-hidden": "true",
        children: [n, o && a.jsx("span", {
          className: "pick__aside",
          children: "↑ ↓ to step"
        })]
      }), u.map(e => a.jsxs("button", {
        type: "button",
        role: "menuitemradio",
        "aria-checked": e.name === p,
        className: `pick__item${e.name===p?" is-on":""}`,
        onClick: () => m(e.name),
        children: [e.icon, a.jsx("span", {
          children: e.title
        })]
      }, e.name))]
    })]
  })
}
export {
  M as P
};