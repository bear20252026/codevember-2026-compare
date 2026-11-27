var i = Object.defineProperty;
var u = (h, t, e) => t in h ? i(h, t, {
  enumerable: !0,
  configurable: !0,
  writable: !0,
  value: e
}) : h[t] = e;
var s = (h, t, e) => u(h, typeof t != "symbol" ? t + "" : t, e);
class n {
  constructor(t) {
    s(this, "state");
    this.state = t >>> 0
  }
  next() {
    let t = this.state += 1831565813;
    return t = Math.imul(t ^ t >>> 15, t | 1), t ^= t + Math.imul(t ^ t >>> 7, t | 61), ((t ^ t >>> 14) >>> 0) / 4294967296
  }
  range(t, e) {
    return t + (e - t) * this.next()
  }
  int(t, e) {
    return t + Math.floor(this.next() * (e - t + 1))
  }
  gaussian() {
    const t = 1 - this.next(),
      e = this.next();
    return Math.sqrt(-2 * Math.log(t)) * Math.cos(2 * Math.PI * e)
  }
  fork(t) {
    let e = this.state ^ 2654435769;
    for (let a = 0; a < t.length; a++) e = Math.imul(e ^ t.charCodeAt(a), 16777619);
    return new n(e >>> 0)
  }
}

function o(h) {
  let t = 3735928559,
    e = 1103547991;
  for (let a = 0; a < h.length; a++) {
    const r = h.charCodeAt(a);
    t = Math.imul(t ^ r, 2654435761), e = Math.imul(e ^ r, 1597334677)
  }
  return t = Math.imul(t ^ t >>> 16, 2246822507) ^ Math.imul(e ^ e >>> 13, 3266489909), e = Math.imul(e ^ e >>> 16, 2246822507) ^ Math.imul(t ^ t >>> 13, 3266489909), (t ^ e) >>> 0
}
export {
  n as R, o as s
};