var f = Object.defineProperty;
var m = (a, t, s) => t in a ? f(a, t, {
  enumerable: !0,
  configurable: !0,
  writable: !0,
  value: s
}) : a[t] = s;
var i = (a, t, s) => m(a, typeof t != "symbol" ? t + "" : t, s);
class p {
  constructor(t, s = {}) {
    i(this, "scale", 1);
    i(this, "slowFrames", 0);
    i(this, "recent", []);
    i(this, "failed", null);
    i(this, "stepped", null);
    this.values = t, this.options = s
  }
  pixelRatio() {
    const t = Math.min(window.devicePixelRatio, this.values.pixelRatio),
      s = this.values.adaptiveResolution ? this.scale : 1,
      e = Math.min(t, this.values.minPixelRatio);
    return Math.max(e, Math.round(t * s * 8) / 8)
  }
  frame(t, s = performance.now()) {
    if (!this.values.adaptiveResolution) return;
    const {
      recent: e
    } = this;
    e.push(t), e.length > 90 && e.shift(), this.slowFrames = t > 22 ? this.slowFrames + 1 : 0;
    const o = e.length >= 90;
    let n = 0,
      r = 0;
    if (o)
      for (const l of e) n += l, l > 20 && r++;
    if ((this.slowFrames > 20 || !!this.options.byMean && o && n / 90 > 22) && this.scale > this.leastScale()) {
      const {
        stepped: l,
        failed: c
      } = this;
      if (this.stepped = null, l && s - l.at < 3e3) {
        const d = c && c.scale === this.scale ? Math.min(c.wait * 2, 6e4) : 4e3;
        this.failed = {
          scale: this.scale,
          until: s + d,
          wait: d
        }, this.set(l.from);
        return
      }
      this.set(Math.max(this.leastScale(), this.scale - .15));
      return
    }
    if (this.scale >= 1 || !o || n / 90 >= 17.5 || r > 4) return;
    const u = Math.min(1, this.scale + .1),
      {
        failed: h
      } = this;
    h && u >= h.scale && s < h.until || (this.stepped = {
      from: this.scale,
      at: s
    }, this.set(u))
  }
  leastScale() {
    const t = Math.min(window.devicePixelRatio, this.values.pixelRatio);
    return Math.min(1, this.values.minPixelRatio / t)
  }
  set(t) {
    this.scale = t, this.slowFrames = 0, this.recent.length = 0
  }
}
const R = 250;
class v {
  constructor(t, s, e = {}) {
    i(this, "full", !1);
    i(this, "adaptive");
    i(this, "last", 0);
    this.renderer = t, this.settings = s, this.adaptive = new p(s, e)
  }
  frame(t = performance.now()) {
    const s = t - this.last;
    this.last > 0 && s < R && !document.hidden && this.adaptive.frame(s, t), this.last = t;
    const e = this.full ? Math.min(window.devicePixelRatio, this.settings.pixelRatio) : this.adaptive.pixelRatio();
    Math.abs(e - this.renderer.getPixelRatio()) > .001 && this.renderer.setPixelRatio(e)
  }
}
export {
  v as P
};