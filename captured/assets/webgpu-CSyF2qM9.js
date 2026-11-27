import {
  bX as C,
  bu as L,
  ax as N,
  aC as R,
  bY as w
} from "./codevember-DZnWM2p0.js";
import {
  R as S
} from "./rng-CXptGRYr.js";

function j(t = 64, f = 1) {
  const M = new S(f),
    W = [{
      cells: 4,
      weight: .55
    }, {
      cells: 8,
      weight: .3
    }, {
      cells: 16,
      weight: .15
    }].map(n => ({
      ...n,
      lattice: Float32Array.from({
        length: n.cells ** 3
      }, () => M.next())
    })),
    u = n => n * n * (3 - 2 * n),
    x = new Uint8Array(t * t * t);
  for (let n = 0; n < t; n++)
    for (let p = 0; p < t; p++)
      for (let g = 0; g < t; g++) {
        let y = 0;
        for (const {
            cells: r,
            weight: A,
            lattice: B
          }
          of W) {
          const b = g / t * r,
            U = p / t * r,
            k = n / t * r,
            c = Math.floor(b),
            e = Math.floor(U),
            a = Math.floor(k),
            i = u(b - c),
            F = u(U - e),
            G = u(k - a),
            s = (m, d, h) => B[(h % r * r + d % r) * r + m % r | 0],
            l = (m, d, h) => m + (d - m) * h,
            P = l(s(c, e, a), s(c + 1, e, a), i),
            T = l(s(c, e + 1, a), s(c + 1, e + 1, a), i),
            v = l(s(c, e, a + 1), s(c + 1, e, a + 1), i),
            D = l(s(c, e + 1, a + 1), s(c + 1, e + 1, a + 1), i);
          y += A * l(l(P, T, F), l(v, D, F), G)
        }
        x[(n * t + p) * t + g] = Math.round(y * 255)
      }
  const o = new C(x, t, t, t);
  return o.format = L, o.type = N, o.minFilter = R, o.magFilter = R, o.wrapS = w, o.wrapT = w, o.wrapR = w, o.unpackAlignment = 1, o.needsUpdate = !0, o
}

function q(t) {
  const f = t.backend;
  return "isWebGPUBackend" in f && f.isWebGPUBackend === !0
}
export {
  j as f, q as i
};