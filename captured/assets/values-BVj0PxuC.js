const n = e => e.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""),
  f = (e, o, r) => r ?? `${n(e)}.${n(o)}`,
  s = (e, o) => typeof e == "number" && typeof o == "number" ? Math.abs(e - o) < 1e-9 : e === o,
  t = e => typeof e == "number" ? Math.round(e * 1e4) / 1e4 : e,
  i = e => typeof e == "boolean" ? e ? "on" : "off" : String(t(e));

function u(e, o) {
  if (typeof o == "number") {
    if (typeof e == "number") return Number.isFinite(e) ? e : void 0;
    if (typeof e != "string" || e.trim() === "") return;
    const r = Number(e);
    return Number.isFinite(r) ? r : void 0
  }
  if (typeof o == "boolean") {
    if (typeof e == "boolean") return e;
    const r = String(e).trim().toLowerCase();
    return r === "on" || r === "true" || r === "1" ? !0 : r === "off" || r === "false" || r === "0" ? !1 : void 0
  }
  return String(e)
}
export {
  f as a, i as f, u as p, t as r, s
};