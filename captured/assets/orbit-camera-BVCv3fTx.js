var z = Object.defineProperty;
var P = (l, t, s) => t in l ? z(l, t, {
  enumerable: !0,
  configurable: !0,
  writable: !0,
  value: s
}) : l[t] = s;
var o = (l, t, s) => P(l, typeof t != "symbol" ? t + "" : t, s);
import {
  a6 as r,
  aU as p,
  bE as I,
  aM as b
} from "./codevember-DZnWM2p0.js";
const S = new r(0, 1, 0),
  x = l => l < .5 ? 4 * l * l * l : 1 - Math.pow(-2 * l + 2, 3) / 2;
class Y {
  constructor(t, s, n, h = {}) {
    o(this, "camera");
    o(this, "focus");
    o(this, "goal");
    o(this, "now");
    o(this, "userTilt", 0);
    o(this, "flight", null);
    o(this, "onTap", () => {});
    o(this, "onInput", () => {});
    o(this, "idleSpin", .02);
    o(this, "idle", 0);
    o(this, "element");
    o(this, "pointers", new Map);
    o(this, "dragged", 0);
    o(this, "pinch", 0);
    o(this, "removers", []);
    o(this, "tmp", new r);
    o(this, "tmp2", new r);
    this.camera = t, this.element = s, this.focus = n, this.goal = {
      yaw: h.yaw ?? .6,
      pitch: h.pitch ?? .4,
      height: h.height ?? n.farthest * .5,
      tilt: 0
    }, this.now = {
      ...this.goal
    }, this.listen()
  }
  flyTo(t, s = {}, n = 2.2) {
    this.flight = {
      from: this.focus,
      fromPose: {
        ...this.now,
        tilt: this.tiltAt(this.focus, this.now)
      },
      t: 0,
      seconds: n
    }, this.focus = t, this.userTilt = 0;
    const h = this.camera.position.clone(),
      i = t.centre(new r),
      e = h.sub(i).normalize(),
      c = Math.atan2(e.x, e.z);
    this.goal.yaw = s.yaw ?? c, this.goal.pitch = s.pitch ?? p.clamp(Math.asin(e.y), -.3, .5), this.goal.height = s.height ?? t.farthest * .35, this.now = {
      ...this.goal
    }
  }
  get flying() {
    return this.flight !== null
  }
  get lowness() {
    const t = Math.max(this.focus.radius, .001);
    return this.now.height / t
  }
  tiltAt(t, s) {
    if (t.radius <= 0) return p.clamp(this.userTilt, 0, 1.2);
    const n = s.height / t.radius,
      h = 1.2 * (1 - p.smoothstep(n, .04, 1.4));
    return p.clamp(h + this.userTilt, 0, 1.38)
  }
  place(t, s, n, h, i, e) {
    const c = t.centre(this.tmp2),
      g = Math.cos(s.pitch),
      u = new r(g * Math.sin(s.yaw), Math.sin(s.pitch), g * Math.cos(s.yaw)),
      a = new r().crossVectors(S, u).normalize(),
      f = new r().crossVectors(u, a);
    i.copy(u).multiplyScalar(t.radius).add(c);
    const m = new I().setFromAxisAngle(a, n),
      d = u.clone().applyQuaternion(m);
    return h.copy(d).multiplyScalar(s.height).add(i), e.copy(f).applyQuaternion(m), u
  }
  update(t) {
    const s = 1 - Math.exp(-t * 16);
    this.idle += t, this.idle > 4 && this.pointers.size === 0 && (this.goal.yaw += this.idleSpin * t * Math.min(1, (this.idle - 4) / 3));
    const n = this.now,
      h = this.goal;
    h.height = p.clamp(h.height, this.focus.nearest, this.focus.farthest), h.pitch = p.clamp(h.pitch, -1.45, 1.45), n.yaw += (h.yaw - n.yaw) * s, n.pitch += (h.pitch - n.pitch) * s, n.height = Math.exp(Math.log(n.height) + (Math.log(h.height) - Math.log(n.height)) * s);
    const i = new r,
      e = new r,
      c = new r;
    if (this.place(this.focus, n, this.tiltAt(this.focus, n), i, e, c), this.flight) {
      const a = this.flight;
      a.t = Math.min(1, a.t + t / a.seconds);
      const f = x(a.t),
        m = new r,
        d = new r,
        w = new r;
      this.place(a.from, a.fromPose, a.fromPose.tilt, m, d, w);
      const v = m.distanceTo(i),
        T = Math.sin(Math.PI * f) * v * .18,
        y = m.clone().lerp(i, f);
      y.y += T;
      const M = x(Math.min(1, a.t * 1.35));
      e.copy(d.lerp(e, M)), c.copy(w.lerp(c, M)).normalize(), i.copy(y), a.t >= 1 && (this.flight = null)
    }
    this.camera.position.copy(i), this.camera.up.copy(c);
    const g = new b().lookAt(i, e, c);
    this.camera.quaternion.setFromRotationMatrix(g);
    const u = Math.max(.001, i.distanceTo(this.focus.centre(this.tmp)) - this.focus.radius);
    this.camera.near = p.clamp(u * .2, 5e-4, 1), this.camera.updateProjectionMatrix()
  }
  turnPerPixel() {
    const t = this.focus.radius,
      s = this.now.height,
      n = p.degToRad(this.camera.fov),
      h = 2 * s * Math.tan(n / 2),
      i = this.element.clientHeight || 800;
    return t > 0 ? Math.min(.012, 1.8 * h / i / (t + s * .3)) : .006
  }
  listen() {
    const t = this.element,
      s = (i, e, c) => {
        t.addEventListener(i, e, c), this.removers.push(() => t.removeEventListener(i, e))
      };
    let n = !1;
    s("contextmenu", i => i.preventDefault()), s("pointerdown", i => {
      t.setPointerCapture(i.pointerId), this.pointers.set(i.pointerId, {
        x: i.clientX,
        y: i.clientY
      }), this.dragged = 0, n = i.button === 2 || i.shiftKey, this.pointers.size === 2 && (this.pinch = this.pinchSpan()), this.idle = 0, this.onInput()
    }), s("pointermove", i => {
      const e = this.pointers.get(i.pointerId);
      if (!e) return;
      const c = i.clientX - e.x,
        g = i.clientY - e.y;
      if (e.x = i.clientX, e.y = i.clientY, this.dragged += Math.abs(c) + Math.abs(g), this.idle = 0, this.pointers.size === 2) {
        const a = this.pinchSpan();
        this.pinch > 0 && a > 0 && this.zoom(this.pinch / a), this.pinch = a, this.userTilt = p.clamp(this.userTilt + g / 2 * .004, -.6, 1.1);
        return
      }
      if (n) {
        this.userTilt = p.clamp(this.userTilt + g * .004, -.6, 1.1), this.goal.yaw -= c * .004;
        return
      }
      const u = this.turnPerPixel();
      this.goal.yaw -= c * u, this.goal.pitch += g * u
    });
    const h = i => {
      if (this.pointers.has(i.pointerId) && (this.pointers.delete(i.pointerId), this.pointers.size < 2 && (this.pinch = 0), this.dragged < 6 && this.pointers.size === 0)) {
        const e = t.getBoundingClientRect();
        this.onTap(i.clientX - e.left, i.clientY - e.top)
      }
    };
    s("pointerup", h), s("pointercancel", h), s("wheel", i => {
      i.preventDefault(), this.idle = 0, this.onInput();
      const e = i.deltaMode === 1 ? 16 : 1;
      this.zoom(Math.exp(i.deltaY * e * .0015))
    }, {
      passive: !1
    })
  }
  pinchSpan() {
    const [t, s] = [...this.pointers.values()];
    return t && s ? Math.hypot(t.x - s.x, t.y - s.y) : 0
  }
  zoom(t) {
    this.goal.height = p.clamp(this.goal.height * t, this.focus.nearest, this.focus.farthest)
  }
  dispose() {
    for (const t of this.removers) t()
  }
}
export {
  Y as O
};