import {
  M as N,
  x as G,
  N as $,
  a5 as B
} from "./tour-world-DBxwXE8r.js";
import {
  R as D
} from "./rng-CXptGRYr.js";
const H = {
    towns: [1, 2],
    villages: [2, 4],
    hamlets: [2, 4],
    homesteads: [4, 8],
    fields: [1, 3]
  },
  _ = 90,
  J = 420,
  P = () => new Promise(t => requestAnimationFrame(() => t()));

function K(t, E, l) {
  const {
    board: h,
    towns: p,
    judge: x
  } = t;
  if (!h || !p || !x) return [];
  const z = h.size,
    g = [],
    d = (o, n) => o > 0 && n > 0 && o < z && n < z && p.freeAt(o, n),
    R = [];
  for (let o = 0; o < 12; o++) {
    const n = o / 12 * Math.PI * 2;
    R.push([Math.cos(n), Math.sin(n)])
  }
  for (let o = l; o <= z - l; o += _)
    for (let n = l; n <= z - l; n += _) {
      if (!d(n, o)) continue;
      const T = h.height(n, o);
      let M = 0,
        S = 0;
      for (const [j, y] of R) d(n + j * 70, o + y * 70) && (M += .5), d(n + j * 150, o + y * 150) && (M += .5), S = Math.max(S, Math.abs(h.height(n + j * 150, o + y * 150) - T));
      const k = h.cellAt(n, o),
        b = x.judgeCell(k.face, k.i, k.j);
      g.push({
        x: n,
        z: o,
        room: M / R.length,
        flat: Math.max(0, 1 - S / 40),
        river: h.riverEdge(n, o) * B,
        stead: b ? b.quality : 0,
        jitter: E.next()
      })
    }
  return g
}

function O(t, E) {
  const l = t.river < 60 ? .2 : t.river < 450 ? 1 : t.river < 900 ? .5 : .2;
  return t.room * 2 + t.flat * 1.5 + l * .8 + (t.jitter - .5) * E * 2
}
async function V(t, E, l = H, h = () => {}, p = J) {
  var j, y, q, C, L;
  const {
    board: x,
    steads: z
  } = t;
  if (!x || !z) return;
  const g = new D(N(E, 6190878)),
    d = ([s, a]) => g.int(s, a);
  h("Surveying the land");
  const R = K(t, g, p),
    o = x.land.planet.spec.seed,
    n = [],
    T = (s, a, e, f) => n.every(i => Math.hypot(i.x - s, i.z - a) > (i.kind === f ? Math.max(i.keep, e) : Math.max(i.size, e))),
    M = (s, a, e, f) => {
      let i = null,
        u = e;
      for (const r of R) {
        const c = s(r);
        c > u && T(r.x, r.z, a, f) && (u = c, i = r)
      }
      return i
    },
    S = () => t.engine(),
    k = [];
  for (const [s, a, e, f, i] of [
      ["town", d(l.towns), 1700, 700, 2.6],
      ["village", d(l.villages), 950, 500, 2.2]
    ]) {
    let u = 0;
    for (let r = 0; u < a && r < a * 4; r++) {
      const c = M(I => O(I, .6), e, i, s);
      if (!c) break;
      const m = S();
      if (!m) return;
      h(`Founding a ${s}`);
      const A = G(m, s, c.x, c.z, !0);
      if (n.push({
          x: c.x,
          z: c.z,
          kind: s,
          keep: e,
          size: f
        }), A.why) continue;
      u++;
      const v = s === "town" ? t.settings.townReach : t.settings.villageReach;
      k.push({
        x: c.x,
        z: c.z,
        reach: v
      }), await P()
    }
  }
  for (const s of k) {
    const a = d(l.fields),
      e = g.next() * Math.PI * 2;
    for (let f = 0; f < a; f++) {
      const i = e + f / a * Math.PI * 2 + g.range(-.4, .4),
        u = s.reach + g.range(140, 320),
        r = s.x + Math.cos(i) * u,
        c = s.z + Math.sin(i) * u;
      if (r < p / 2 || c < p / 2 || r > x.size - p / 2 || c > x.size - p / 2) continue;
      h("Laying out the fields");
      const m = t.farmland(r, c);
      if (!m.plots.length) continue;
      const A = (j = m.from) == null ? void 0 : j.set;
      let v = A === void 0 ? void 0 : t.placed.get(A);
      const I = !v;
      v ?? (v = t.group("fields", ((y = m.hut) == null ? void 0 : y.x) ?? r, ((q = m.hut) == null ? void 0 : q.z) ?? c));
      const w = N(o, Math.round(r), Math.round(c), 11);
      for (const F of $(m, w, v.id)) v.steads.push(z.add(F).id);
      I && t.joinNearest(v), await P()
    }
  }
  const b = s => s.stead * 2 + s.flat * .4 + (s.jitter - .5) * .8;
  for (let s = d(l.hamlets), a = 0; s > 0 && a < 12; a++) {
    const e = M(b, 380, .6, "hamlet");
    if (!e) break;
    n.push({
      x: e.x,
      z: e.z,
      kind: "hamlet",
      keep: 700,
      size: 380
    }), h("Gathering a hamlet"), t.hamlet(e.x, e.z) === null && (s--, await P())
  }
  for (let s = d(l.homesteads), a = 0; s > 0 && a < 16; a++) {
    const e = M(b, 260, .4, "homestead");
    if (!e) break;
    n.push({
      x: e.x,
      z: e.z,
      kind: "homestead",
      keep: 480,
      size: 260
    });
    const f = x.cellAt(e.x, e.z),
      i = (C = t.judge) == null ? void 0 : C.judgeCell(f.face, f.i, f.j);
    if (!i) continue;
    h("Raising a homestead");
    const u = t.group("homestead", e.x, e.z),
      r = z.add({
        x: e.x,
        z: e.z,
        seed: N(o, Math.round(e.x), Math.round(e.z)) & 2147483647,
        place: i.place,
        set: u.id
      });
    u.steads.push(r.id), t.joinNearest(u), s--, await P()
  }(L = t.towns) == null || L.layout(), h("Settled")
}
export {
  V as s
};