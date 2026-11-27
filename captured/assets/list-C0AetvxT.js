var f = Object.defineProperty;
var b = (r, s, t) => s in r ? f(r, s, {
  enumerable: !0,
  configurable: !0,
  writable: !0,
  value: t
}) : r[s] = t;
var l = (r, s, t) => b(r, typeof s != "symbol" ? s + "" : s, t);
import {
  s as g,
  r as d,
  p,
  a as v
} from "./values-BVj0PxuC.js";
class k {
  constructor(s) {
    l(this, "settings", new Map);
    l(this, "defaults");
    this.defaults = s
  }
  section(s, t) {
    const a = {
      bind: (n, i, e = {}) => {
        const u = e.label ?? i,
          o = v(t, u, e.id),
          c = n[i];
        return this.settings.has(o) && console.warn(`Settings: two called ${o} (the last kept)`), this.settings.set(o, {
          key: o,
          base: e.base ?? (() => {
            var h;
            return ((h = this.defaults) == null ? void 0 : h.call(this, o)) ?? c
          }),
          get: () => n[i],
          set: h => {
            n[i] = h
          },
          change: e.change
        }), a
      },
      uniform: (n, i, e, u = {}) => a.bind(n, "value", {
        ...u,
        label: i,
        range: e
      })
    };
    return a
  }
  base(s) {
    var t;
    return (t = this.settings.get(s)) == null ? void 0 : t.base()
  }
  keys() {
    return [...this.settings.keys()]
  }
  bases() {
    return new Map([...this.settings.values()].map(s => [s.key, s.base()]))
  }
  changes(s = !1) {
    const t = [];
    for (const a of this.settings.values()) {
      const n = a.get();
      g(n, a.base()) || t.push([a.key, s ? n : d(n)])
    }
    return t
  }
  apply(s, t = new Set) {
    return this.put(s, t, !1)
  }
  restore(s, t = new Set) {
    return this.put(s, t, !0)
  }
  put(s, t, a) {
    var i;
    const n = [];
    for (const e of this.settings.values()) {
      if (t.has(e.key)) continue;
      const u = s.get(e.key),
        o = e.get(),
        c = (u === void 0 ? void 0 : p(u, o)) ?? (a ? e.base() : void 0);
      c === void 0 || g(c, o) || (e.set(c), (i = e.change) == null || i.call(e), n.push(e.key))
    }
    return n
  }
}
export {
  k as S
};