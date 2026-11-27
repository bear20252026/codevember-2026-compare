function d(p = Math.max(1, Math.min(3, (navigator.hardwareConcurrency || 4) - 1))) {
  const s = [],
    n = new Map,
    o = [];
  let u = 0;
  const a = () => {
      for (; o.length && s.length;) {
        const t = o.pop(),
          e = s.shift();
        n.set(t, e), t.postMessage({
          id: e.id,
          spec: e.spec
        })
      }
    },
    c = [];
  for (let t = 0; t < p; t++) {
    const e = new Worker(new URL("./surface.worker-C7arWjku.js", import.meta.url), {
      type: "module"
    });
    e.onmessage = i => {
      const r = n.get(e);
      n.delete(e), o.push(e), r && r.id === i.data.id && r.resolve(i.data.data), a()
    }, c.push(e), o.push(e)
  }
  return {
    make(t) {
      return new Promise(e => {
        s.push({
          id: u++,
          spec: t,
          resolve: e
        }), a()
      })
    },
    dispose() {
      for (const t of c) t.terminate();
      s.length = 0
    }
  }
}
export {
  d as c
};