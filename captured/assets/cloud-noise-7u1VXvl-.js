import {
  dY as p,
  dZ as o,
  bX as d,
  co as l,
  ax as m,
  bY as s,
  aC as n
} from "./codevember-DZnWM2p0.js";

function i(t, a) {
  const e = new d(t, a, a, a);
  return e.format = l, e.type = m, e.wrapS = s, e.wrapT = s, e.wrapR = s, e.minFilter = n, e.magFilter = n, e.generateMipmaps = !1, e.needsUpdate = !0, e
}
const c = () => i(new Uint8Array([128, 128, 128, 128]), 1);

function w(t) {
  const a = new Worker(new URL("./cloud-noise.worker-DAQDeen8.js", import.meta.url), {
      type: "module"
    }),
    e = r => {
      t(i(r, o)), a.terminate()
    };
  a.onmessage = r => e(r.data), a.onerror = () => e(p(o).data), a.postMessage(o)
}
export {
  c as f, w as l
};