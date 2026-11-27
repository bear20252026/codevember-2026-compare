var Xc = Object.defineProperty;
var Jc = (o, t, e) => t in o ? Xc(o, t, {
    enumerable: !0,
    configurable: !0,
    writable: !0,
    value: e
}) : o[t] = e;
var x = (o, t, e) => Jc(o, typeof t != "symbol" ? t + "" : t, e);
import {
    cd as mi,
    ce as pi,
    cf as Zc,
    aJ as Ms,
    be as ht,
    $ as Qc,
    u as E,
    aq as Kt,
    a6 as _,
    t as t0,
    C as Wt,
    bR as Ya,
    aw as Hs,
    cg as e0,
    aC as ye,
    aF as Gt,
    Q as so,
    ch as s0,
    ak as kt,
    ab as ws,
    i as F,
    ci as Vr,
    cj as n0,
    U as Ve,
    d as Wo,
    c as _e,
    F as Mt,
    aI as gi,
    e as Ft,
    o as is,
    n as et,
    l as ce,
    x as W,
    v as U,
    g as pe,
    p as Rs,
    y as R,
    m as N,
    A as Nt,
    ck as o0,
    cl as a0,
    as as le,
    q as ft,
    B as i0,
    cm as r0,
    aM as vs,
    cn as c0,
    ax as Tn,
    ay as wi,
    br as Xn,
    bs as Hn,
    co as Ys,
    bY as In,
    I as ts,
    av as mo,
    aB as yi,
    bv as l0,
    bB as Ea,
    bz as wn,
    bA as ja,
    aD as h0,
    a5 as ge,
    a7 as Bt,
    a3 as Ut,
    cp as Pn,
    bV as Kr,
    aH as Yr,
    a0 as u0,
    cq as d0,
    c0 as Os,
    X as vt,
    aN as Ha,
    ad as no,
    ai as oa,
    bf as us,
    ae as xs,
    aE as f0,
    bt as m0,
    aR as ds,
    W as Ke,
    cr as p0,
    cs as g0,
    bq as Fn,
    bu as Mi,
    a4 as aa,
    am as Jn,
    aK as bi,
    aL as Vo,
    bE as Ko,
    bU as _s,
    ct as Xr,
    cu as w0,
    V as Ra,
    Z as Xa,
    Y as po,
    b0 as y0,
    aQ as M0,
    cv as b0,
    b2 as x0,
    R as k0,
    cw as xi,
    aU as qt,
    _ as ki,
    cx as Oa,
    cy as yn,
    cz as v0,
    bg as Ja,
    bT as Jr,
    bn as Za,
    a_ as co,
    cA as A0,
    b9 as S0
} from "./codevember-DZnWM2p0.js";
import {
    A as z0,
    R as Qa,
    M as ti,
    O as La,
    a as Do,
    b as Zr,
    c as Qr,
    C as T0,
    n as I0,
    d as tc,
    u as vi
} from "./cloud-volume-DnOXOMsP.js";
import {
    R as Rn
} from "./rng-CXptGRYr.js";
import {
    f as P0,
    l as F0
} from "./cloud-noise-7u1VXvl-.js";
import {
    d as E0
} from "./data-url-C7upSYRT.js";
import "./three.module-DuJ7aB0h.js";
import {
    a as j0
} from "./BufferGeometryUtils-CCLN_Tpk.js";
const Vt = 63.6,
    Ai = {
        seed: 8,
        faceAcres: 120,
        faceSize: 192,
        hydrologySize: 64
    },
    go = (o, t) => (t + 1) / 2 * o.spec.faceSize + o.apron - .5,
    H0 = 1229867341,
    R0 = 1,
    on = {
        sea: [-16, 16],
        across: [-8, 8],
        width: [0, 4],
        union: [-8, 8],
        current: [-4, 4]
    },
    Si = (o, t, e) => t + o / 65535 * (e - t);

function O0(o) {
    const t = new DataView(o);
    if (t.getUint32(0, !0) !== H0) throw new Error("Not a mini planet");
    if (t.getUint32(4, !0) !== R0) throw new Error("A mini planet of another version");
    const e = t.getUint32(8, !0),
        s = JSON.parse(new TextDecoder().decode(new Uint8Array(o, 12, e))),
        n = s.size * s.size,
        a = s.deepest - 1,
        i = s.highest + 1,
        r = [
            [a, i],
            [...on.sea],
            [...on.across],
            [...on.width],
            [...on.union],
            [a, i],
            [...on.current],
            [...on.current]
        ],
        c = n * 8 * 2 + n * 4,
        l = 12 + Math.ceil(e / 4) * 4,
        h = [];
    for (let d = 0; d < 6; d++) {
        const u = l + d * c,
            f = new Uint16Array(o, u, n * 8),
            m = new Float32Array(n * 4),
            p = new Float32Array(n * 4);
        for (let g = 0; g < n; g++)
            for (let y = 0; y < 4; y++) {
                const [M, b] = r[y];
                m[g * 4 + y] = Si(f[g * 8 + y], M, b);
                const [A, v] = r[4 + y];
                p[g * 4 + y] = Si(f[g * 8 + 4 + y], A, v)
            }
        const w = new Uint8Array(o.slice(u + n * 16, u + c));
        h.push({
            land: m,
            water: p,
            cover: w
        })
    }
    return {
        ...s,
        faces: h
    }
}
const dt = 1024;
class L0 {
    constructor(t) {
        x(this, "planet");
        x(this, "radius");
        x(this, "size");
        x(this, "cell");
        x(this, "vertical", 1);
        x(this, "keep");
        x(this, "forest");
        x(this, "stamps", new Map);
        x(this, "version", 0);
        this.planet = t, this.radius = t.radius, this.size = t.size, this.cell = t.spec.faceAcres / t.spec.faceSize, this.keep = t.faces.map(() => new Uint8Array(dt * dt).fill(255)), this.forest = t.faces.map(() => new Uint8Array(dt * dt).fill(255))
    }
    setStamp(t, e) {
        const s = this.stamps.get(t);
        e ? this.stamps.set(t, e) : this.stamps.delete(t);
        const n = new Set;
        for (const a of [s, e]) a && (this.restamp(a.face, a.x0, a.y0, a.x1, a.y1), n.add(a.face));
        return n
    }
    paintForest(t, e, s, n = !1) {
        const a = new Set,
            i = dt / this.size,
            r = e / this.cell,
            c = [0, 0, 0];
        for (let l = 0; l < 6; l++) {
            const h = mi(l, 0, 0);
            if (t[0] * h[0] + t[1] * h[1] + t[2] * h[2] < .4) continue;
            const [d, u] = pi(l, t[0], t[1], t[2]), f = go(this.planet, d), m = go(this.planet, u), p = Math.floor((f - r * 1.6 + .5) * i), w = Math.ceil((f + r * 1.6 + .5) * i), g = Math.floor((m - r * 1.6 + .5) * i), y = Math.ceil((m + r * 1.6 + .5) * i);
            if (w < 0 || y < 0 || p >= dt || g >= dt) continue;
            const M = this.forest[l];
            for (let b = Math.max(0, g); b <= Math.min(dt - 1, y); b++)
                for (let A = Math.max(0, p); A <= Math.min(dt - 1, w); A++) {
                    this.direction(l, (A + .5) / i - .5, (b + .5) / i - .5, c);
                    const v = c[0] * t[0] + c[1] * t[1] + c[2] * t[2],
                        k = Math.acos(Math.min(1, v)) * this.radius;
                    if (k > e) continue;
                    const z = k / e,
                        S = n ? 1 - Math.min(1, Math.max(0, (z - .85) / .15)) : 1 - z * z,
                        I = b * dt + A;
                    M[I] = Math.max(0, Math.min(255, M[I] + s * S * 255))
                }
            this.restamp(l, p, g, w, y), a.add(l)
        }
        return a
    }
    restamp(t, e, s, n, a) {
        this.version++;
        const i = this.keep[t],
            r = this.forest[t],
            c = [...this.stamps.values()].filter(l => l.face === t && l.x1 >= e && l.x0 <= n && l.y1 >= s && l.y0 <= a);
        for (let l = Math.max(0, s); l <= Math.min(dt - 1, a); l++)
            for (let h = Math.max(0, e); h <= Math.min(dt - 1, n); h++) {
                let d = r[l * dt + h] / 255;
                for (const u of c) h < u.x0 || h > u.x1 || l < u.y0 || l > u.y1 || (d *= u.value(h, l));
                i[l * dt + h] = Math.round(Math.max(0, Math.min(1, d)) * 255)
            }
    }
    locate(t, e, s, n = {
        face: 0,
        i: 0,
        j: 0
    }) {
        const a = Zc(t, e, s),
            [i, r] = pi(a, t, e, s);
        return n.face = a, n.i = go(this.planet, i), n.j = go(this.planet, r), n
    }
    direction(t, e, s, n = [0, 0, 0]) {
        const {
            apron: a,
            spec: i
        } = this.planet, r = (e + .5 - a) / i.faceSize * 2 - 1, c = (s + .5 - a) / i.faceSize * 2 - 1;
        return mi(t, r, c, n)
    }
    land(t, e) {
        return this.read(this.planet.faces[t.face].land, 4, e, t)
    }
    water(t, e) {
        return this.read(this.planet.faces[t.face].water, 4, e, t)
    }
    cover(t, e) {
        return this.read(this.planet.faces[t.face].cover, 4, e, t) / 255
    }
    kept(t) {
        const e = this.keep[t.face],
            s = dt / this.size,
            n = Math.max(0, Math.min(dt - 1, Math.floor((t.i + .5) * s))),
            a = Math.max(0, Math.min(dt - 1, Math.floor((t.j + .5) * s)));
        return e[a * dt + n] / 255
    }
    read(t, e, s, {
        i: n,
        j: a
    }) {
        const i = this.size,
            r = Math.max(0, Math.min(i - 1.001, n)),
            c = Math.max(0, Math.min(i - 1.001, a)),
            l = Math.floor(r),
            h = Math.floor(c),
            d = r - l,
            u = c - h,
            f = (h * i + l) * e + s,
            m = t[f],
            p = t[f + e],
            w = t[f + i * e],
            g = t[f + i * e + e];
        return (m * (1 - d) + p * d) * (1 - u) + (w * (1 - d) + g * d) * u
    }
    height(t, e, s) {
        return this.land(this.locate(t, e, s), 0)
    }
    surface(t, e, s) {
        const n = this.height(t, e, s);
        return this.radius + Math.max(n, 0) * this.vertical / Vt
    }
}
const N0 = 1597334677,
    C0 = 3812015801,
    B0 = 2246822519,
    q0 = 3266489917,
    D0 = [2654435769, 2246822507, 3266489909, 668265263],
    zi = 1 << 20;

function Ti(o) {
    return o = Math.imul(o ^ o >>> 16, B0) >>> 0, o = Math.imul(o ^ o >>> 13, q0) >>> 0, (o ^ o >>> 16) >>> 0
}

function ze(o, t, e = [0, 0, 0, 0]) {
    const s = o + zi >>> 0,
        n = t + zi >>> 0,
        a = Ti((Math.imul(s, N0) ^ Math.imul(n, C0)) >>> 0);
    for (let i = 0; i < 4; i++) e[i] = (Ti((a ^ D0[i]) >>> 0) & 16777215) / 16777216;
    return e
}
const Ii = o => o * o * (3 - 2 * o),
    wo = [
        [0, 0, 0, 0],
        [0, 0, 0, 0],
        [0, 0, 0, 0],
        [0, 0, 0, 0]
    ];

function Js(o, t, e = 0) {
    const s = Math.floor(o),
        n = Math.floor(t),
        a = Ii(o - s),
        i = Ii(t - n),
        r = ze(s + e, n, wo[0])[0],
        c = ze(s + 1 + e, n, wo[1])[0],
        l = ze(s + e, n + 1, wo[2])[0],
        h = ze(s + 1 + e, n + 1, wo[3])[0],
        d = r + (c - r) * a,
        u = l + (h - l) * a;
    return d + (u - d) * i
}
const U0 = 13,
    ec = U0 / 2 / Vt,
    Zs = (o, t) => Math.abs(o) - Math.max(t * .5, ec),
    sc = 7.5,
    ms = {
        shoulder: 1.25,
        cut: 1,
        fill: .67,
        steep: 1.5,
        reach: 30,
        near: 8,
        far: 14
    },
    Pi = (o, t, e) => {
        const s = Math.min(1, Math.max(0, (e - o) / (t - o)));
        return s * s * (3 - 2 * s)
    };

function xn(o, t, e, s, n, a, i) {
    const r = n - e,
        c = a - s,
        l = r * r + c * c,
        h = l > 0 ? Math.max(0, Math.min(1, ((o - e) * r + (t - s) * c) / l)) : 0;
    return i.t = h, i.d = Math.hypot(e + r * h - o, s + c * h - t), i
}
const Ws = (o, t, e, s, n, a) => (e - o) * (a - t) - (s - t) * (n - o);

function $0(o, t, e, s, n, a, i, r) {
    const c = Ws(o, t, e, s, n, a),
        l = Ws(o, t, e, s, i, r),
        h = Ws(n, a, i, r, o, t),
        d = Ws(n, a, i, r, e, s);
    return c * l <= 0 && h * d <= 0
}

function G0(o, t, e, s, n) {
    const [a, i, r, c, l, h] = n, d = (m, p) => {
        const w = Ws(a, i, r, c, m, p),
            g = Ws(r, c, l, h, m, p),
            y = Ws(l, h, a, i, m, p);
        return w >= 0 && g >= 0 && y >= 0 || w <= 0 && g <= 0 && y <= 0
    };
    if (d(o, t) || d(e, s)) return 0;
    const u = {
        d: 0,
        t: 0
    };
    let f = 1 / 0;
    for (let m = 0; m < 3; m++) {
        const p = n[m * 2],
            w = n[m * 2 + 1],
            g = n[(m + 1) % 3 * 2],
            y = n[(m + 1) % 3 * 2 + 1];
        if ($0(o, t, e, s, p, w, g, y)) return 0;
        f = Math.min(f, xn(p, w, o, t, e, s, u).d, xn(o, t, p, w, g, y, u).d, xn(e, s, p, w, g, y, u).d)
    }
    return f
}
const eo = class eo {
    constructor(t, e, s) {
        x(this, "n");
        x(this, "side");
        x(this, "step");
        x(this, "version", 0);
        x(this, "naturalHeights", null);
        x(this, "gradedHeights", null);
        x(this, "lines", new Map);
        x(this, "cells", new Map);
        x(this, "naturalAt");
        x(this, "waterFrom");
        x(this, "f", {
            d: 0,
            t: 0
        });
        this.n = Math.round(t / sc), this.side = this.n + 1, this.step = t / this.n, this.naturalAt = e, this.waterFrom = s
    }
    get natural() {
        return this.naturalHeights ?? (this.naturalHeights = new Float32Array(this.side * this.side).fill(NaN))
    }
    get graded() {
        return this.gradedHeights ?? (this.gradedHeights = new Float32Array(this.side * this.side).fill(NaN))
    }
    get any() {
        return this.lines.size > 0
    }
    naturalOf(t) {
        let e = this.natural[t];
        if (e !== e) {
            const s = t % this.side,
                n = (t - s) / this.side;
            e = this.naturalAt(s * this.step, n * this.step), this.natural[t] = e, e = this.natural[t]
        }
        return e
    }
    vertex(t) {
        if (!this.gradedHeights) return this.naturalOf(t);
        const e = this.gradedHeights[t];
        return e === e ? e : this.naturalOf(t)
    }
    isGraded(t) {
        if (!this.gradedHeights) return !1;
        const e = this.gradedHeights[t];
        return e === e
    }
    at(t, e) {
        if (!this.lines.size) return NaN;
        const s = this.n,
            n = t / this.step,
            a = e / this.step;
        if (n < 0 || a < 0 || n > s || a > s) return NaN;
        const i = Math.min(s - 1, Math.floor(n)),
            r = Math.min(s - 1, Math.floor(a)),
            c = n - i,
            l = a - r,
            h = this.side,
            d = r * h + i,
            u = this.graded;
        if (c + l < 1) {
            const M = u[d],
                b = u[d + 1],
                A = u[d + h];
            if (M !== M && b !== b && A !== A) return NaN;
            const v = M === M ? M : this.naturalOf(d),
                k = b === b ? b : this.naturalOf(d + 1),
                z = A === A ? A : this.naturalOf(d + h);
            return v + c * (k - v) + l * (z - v)
        }
        const f = u[d + h + 1],
            m = u[d + h],
            p = u[d + 1];
        if (f !== f && m !== m && p !== p) return NaN;
        const w = f === f ? f : this.naturalOf(d + h + 1),
            g = m === m ? m : this.naturalOf(d + h),
            y = p === p ? p : this.naturalOf(d + 1);
        return w + (1 - c) * (g - w) + (1 - l) * (y - w)
    }
    set(t, e) {
        const s = this.lines.get(t);
        let n = s ? s.box : null;
        if (s && this.lines.delete(t), e && e.points.length >= 2) {
            const a = [];
            let i = 1 / 0,
                r = 1 / 0,
                c = -1 / 0,
                l = -1 / 0;
            for (let h = 0; h < e.points.length; h++) {
                h > 0 && a.push(!e.bridge[h - 1] && !e.bridge[h]);
                const [d, u] = e.points[h];
                i = Math.min(i, d), r = Math.min(r, u), c = Math.max(c, d), l = Math.max(l, u)
            }
            if (a.some(Boolean)) {
                const h = {
                    ...e,
                    on: a,
                    box: [i, r, c, l]
                };
                this.lines.set(t, h), n = n ? [Math.min(n[0], i), Math.min(n[1], r), Math.max(n[2], c), Math.max(n[3], l)] : h.box
            }
        }
        return n ? (this.index(), this.version++, this.regrade(n)) : null
    }
    window(t, e, s, n) {
        if (!this.gradedHeights) return null;
        const a = this.step,
            i = this.n,
            r = Math.max(0, Math.floor(t / a)),
            c = Math.max(0, Math.floor(e / a)),
            l = Math.min(i, Math.ceil(s / a)),
            h = Math.min(i, Math.ceil(n / a));
        if (l < r || h < c) return null;
        const d = l - r + 1,
            u = h - c + 1,
            f = new Float32Array(d * u);
        let m = !1;
        for (let p = 0; p < u; p++)
            for (let w = 0; w < d; w++) {
                const g = this.graded[(c + p) * this.side + r + w];
                f[p * d + w] = g, g === g && (m = !0)
            }
        return m ? {
            i0: r,
            j0: c,
            w: d,
            h: u,
            heights: f
        } : null
    }
    load(t) {
        for (let e = 0; e < t.h; e++)
            for (let s = 0; s < t.w; s++) this.graded[(t.j0 + e) * this.side + t.i0 + s] = t.heights[e * t.w + s];
        this.lines.size || this.lines.set(-1, {
            points: [],
            heights: [],
            bridge: [],
            half: 0,
            on: [],
            box: [0, 0, 0, 0]
        }), this.version++
    }
    key(t, e) {
        return (t + 1024) * 4096 + (e + 1024)
    }
    index() {
        this.cells.clear();
        const t = eo.CELL;
        for (const [e, s] of this.lines) {
            const n = s.points;
            for (let a = 1; a < n.length; a++) {
                if (!s.on[a - 1]) continue;
                const i = Math.floor(Math.min(n[a - 1][0], n[a][0]) / t),
                    r = Math.floor(Math.max(n[a - 1][0], n[a][0]) / t),
                    c = Math.floor(Math.min(n[a - 1][1], n[a][1]) / t),
                    l = Math.floor(Math.max(n[a - 1][1], n[a][1]) / t);
                for (let h = c; h <= l; h++)
                    for (let d = i; d <= r; d++) {
                        const u = this.key(d, h),
                            f = this.cells.get(u);
                        f ? f.push([e, a]) : this.cells.set(u, [
                            [e, a]
                        ])
                    }
            }
        }
    }
    near(t, e, s, n) {
        n.length = 0;
        const a = eo.CELL;
        for (let i = Math.floor((e - s) / a); i <= Math.floor((e + s) / a); i++)
            for (let r = Math.floor((t - s) / a); r <= Math.floor((t + s) / a); r++) {
                const c = this.cells.get(this.key(r, i));
                if (c)
                    for (const l of c) n.push(l)
            }
        return n
    }
    slopeAt(t, e) {
        const s = this.side,
            n = this.n,
            a = this.naturalOf(e * s + Math.max(0, t - 1)),
            i = this.naturalOf(e * s + Math.min(n, t + 1)),
            r = this.naturalOf(Math.max(0, e - 1) * s + t),
            c = this.naturalOf(Math.min(n, e + 1) * s + t),
            l = 2 * this.step;
        return Math.hypot(i - a, c - r) / l
    }
    regrade(t) {
        const e = this.step,
            s = this.n,
            n = this.side,
            a = ms.reach + 2 * e,
            i = Math.max(0, Math.floor((t[0] - a) / e)),
            r = Math.max(0, Math.floor((t[1] - a) / e)),
            c = Math.min(s, Math.ceil((t[2] + a) / e)),
            l = Math.min(s, Math.ceil((t[3] + a) / e)),
            h = c - i + 1,
            d = l - r + 1,
            u = new Int32Array(h * d).fill(-1),
            f = new Float32Array(h * d).fill(1 / 0),
            m = [0, 0, 0, 0, 0, 0],
            p = this.f;
        for (const [v, k] of this.lines) {
            const z = a + k.half + 2 * e;
            if (k.box[2] < t[0] - z || k.box[0] > t[2] + z || k.box[3] < t[1] - z || k.box[1] > t[3] + z) continue;
            const S = Math.max(.5, k.half - .25),
                I = k.points;
            for (let T = 1; T < I.length; T++) {
                if (!k.on[T - 1]) continue;
                const [P, j] = I[T - 1], [H, L] = I[T], C = Math.max(0, i - 1, Math.floor((Math.min(P, H) - S) / e)), q = Math.min(s - 1, c, Math.floor((Math.max(P, H) + S) / e)), O = Math.max(0, r - 1, Math.floor((Math.min(j, L) - S) / e)), D = Math.min(s - 1, l, Math.floor((Math.max(j, L) + S) / e));
                for (let B = O; B <= D; B++)
                    for (let $ = C; $ <= q; $++) {
                        const G = $ * e,
                            V = B * e;
                        for (let J = 0; J < 2; J++)
                            if (J === 0 ? (m[0] = G, m[1] = V, m[2] = G, m[3] = V + e, m[4] = G + e, m[5] = V) : (m[0] = G + e, m[1] = V + e, m[2] = G, m[3] = V + e, m[4] = G + e, m[5] = V), !(G0(P, j, H, L, m) > S))
                                for (let Q = 0; Q < 3; Q++) {
                                    const Y = Math.round(m[Q * 2] / e),
                                        ct = Math.round(m[Q * 2 + 1] / e);
                                    if (Y < i || Y > c || ct < r || ct > l) continue;
                                    const it = (ct - r) * h + (Y - i);
                                    xn(Y * e, ct * e, P, j, H, L, p), p.d < f[it] && (f[it] = p.d, u[it] = v)
                                }
                    }
            }
        }
        const w = [];
        let g = 1 / 0,
            y = 1 / 0,
            M = -1 / 0,
            b = -1 / 0;
        const A = ms.reach;
        for (let v = r; v <= l; v++)
            for (let k = i; k <= c; k++) {
                const z = v * n + k,
                    S = (v - r) * h + (k - i),
                    I = k * e,
                    T = v * e,
                    P = this.graded[z],
                    j = this.naturalOf(z);
                let H = j,
                    L = 1 / 0;
                const C = u[S];
                if (C >= 0) H = this.levelOn(this.lines.get(C), I, T), L = 0;
                else {
                    let B = -1 / 0,
                        $ = 1 / 0,
                        G = -1,
                        V = -1;
                    for (const [J, Q] of this.near(I, T, A, w)) {
                        const Y = this.lines.get(J),
                            ct = Y.points[Q - 1],
                            it = Y.points[Q];
                        if (xn(I, T, ct[0], ct[1], it[0], it[1], p), p.d > A) continue;
                        L = Math.min(L, p.d);
                        const Z = Y.heights[Q - 1] + (Y.heights[Q] - Y.heights[Q - 1]) * p.t,
                            mt = Math.max(0, p.d - (Y.half + ms.shoulder));
                        if (G < 0) {
                            const ot = this.slopeAt(k, v) * ms.steep;
                            G = Math.max(ms.cut, ot), V = Math.max(ms.fill, ot)
                        }
                        B = Math.max(B, Z - mt * V), $ = Math.min($, Z + mt * G)
                    }
                    L < 1 / 0 && (H = B > $ ? (B + $) / 2 : Math.min($, Math.max(B, j)))
                }
                let q = H - j;
                if (q !== 0 && (q *= 1 - Pi(A - 8, A, L), q !== 0)) {
                    const B = this.waterFrom(I, T);
                    B < ms.far && (q *= Pi(ms.near, ms.far, B))
                }
                const O = Math.abs(q) > .005 ? j + q : NaN,
                    D = O !== O ? P !== P : Math.abs(O - P) < 1e-4;
                this.graded[z] = O, D || (g = Math.min(g, k), y = Math.min(y, v), M = Math.max(M, k), b = Math.max(b, v))
            }
        return M < g ? null : {
            i0: g,
            j0: y,
            i1: M,
            j1: b,
            x0: g * e,
            z0: y * e,
            x1: M * e,
            z1: b * e
        }
    }
    levelOn(t, e, s) {
        const n = this.f;
        let a = 1 / 0,
            i = 0;
        const r = t.points;
        for (let c = 1; c < r.length; c++) t.on[c - 1] && (xn(e, s, r[c - 1][0], r[c - 1][1], r[c][0], r[c][1], n), n.d < a && (a = n.d, i = t.heights[c - 1] + (t.heights[c] - t.heights[c - 1]) * n.t));
        return i
    }
};
x(eo, "CELL", 32);
let Na = eo;
const ae = {
        groves: 4,
        size: 300,
        seed: 1,
        hills: 1,
        hillFrom: 40,
        hillFull: 80,
        steepFrom: .35,
        steepFull: .6,
        patches: 0,
        patchSize: 260
    },
    Ge = {
        sink: .4,
        depth: 1.8,
        slope: .12,
        reach: 9,
        mouth: .3
    },
    _0 = -40,
    W0 = -.6,
    Uo = (o, t, e) => Math.min(1, Math.max(0, (e - o) / (t - o))),
    _n = (o, t, e) => {
        const s = Uo(o, t, e);
        return s * s * (3 - 2 * s)
    };

function V0(o, t, e) {
    if (ae.hills <= 0 && ae.patches <= 0) return 0;
    const s = o.landHeightAt(t, e),
        n = 25,
        a = Math.hypot(o.landHeightAt(t + n, e) - o.landHeightAt(t - n, e), o.landHeightAt(t, e + n) - o.landHeightAt(t, e - n)) / (2 * n),
        i = Js(t / 90, e / 90, 43) - .5,
        r = Uo(ae.hillFrom + i * 30, ae.hillFull + i * 30, s),
        c = Uo(ae.steepFrom + i * .12, ae.steepFull + i * .12, a) * Uo(8, 20, s),
        l = Math.min(1, Math.max(r, c * .9));
    return Math.max(l * ae.hills, l * K0(t, e))
}

function K0(o, t) {
    if (ae.patches <= 0) return 0;
    const e = ae.patchSize,
        s = Js(o / e, t / e, 59) * .75 + Js(o / e * 2.9, t / e * 2.9, 61) * .25,
        n = 1 - ae.patches;
    return _n(n - .04, n + .04, s)
}

function nc(o, t, e) {
    return Math.max(Y0(o.groves, t, e), V0(o, t, e))
}

function Y0(o, t, e) {
    let s = 0;
    for (const n of o) {
        if (Math.abs(n.x - t) > ae.size * 1.6 || Math.abs(n.z - e) > ae.size * 1.6) continue;
        const a = 1 + (Js(t / 70, e / 70, 31) - .5) * .55;
        for (const [i, r, c] of n.lobes) {
            const l = Math.hypot(i - t, r - e) / c * a,
                h = 1 - Math.min(1, Math.max(0, (l - .55) / .45));
            h > s && (s = h * h * (3 - 2 * h))
        }
    }
    return s
}

function X0(o, t, e, s) {
    const n = nc(o, t, e);
    return n > 0 ? n * Math.max(.7, s) : 0
}

function Fi(o) {
    const t = o.land,
        e = o.size,
        s = c => {
            const l = Math.sin(c * 12.9898 + (t.planet.spec.seed + ae.seed) * 78.233) * 43758.5453;
            return l - Math.floor(l)
        },
        n = [],
        a = 24;
    for (let c = 0; c < a; c++)
        for (let l = 0; l < a; l++) {
            const h = e * (.12 + .76 * (l + s(l * 31 + c)) / a),
                d = e * (.12 + .76 * (c + s(c * 17 + l + 400)) / a),
                u = o.cellAt(h, d);
            if (t.land(u, 1) < .3 || t.water(u, 0) < .6) continue;
            const m = t.cover(u, 3),
                p = 30,
                w = Math.hypot(o.landHeightAt(h + p, d) - o.landHeightAt(h - p, d), o.landHeightAt(h, d + p) - o.landHeightAt(h, d - p)) / (2 * p),
                g = (.4 + t.cover(u, 0)) * (1 - m) * (1 - Math.min(1, w)) + s(l * 7 + c * 13 + 900) * .25;
            n.push({
                x: h,
                z: d,
                score: g
            })
        }
    n.sort((c, l) => l.score - c.score);
    const i = e / (Math.sqrt(Math.max(1, ae.groves)) + .6),
        r = [];
    for (const c of n) {
        if (r.length >= ae.groves) break;
        if (r.some(f => Math.hypot(f.x - c.x, f.z - c.z) < i)) continue;
        const l = r.length * 101 + 7,
            h = ae.size / 2 * (.75 + s(l) * .6),
            d = [
                [c.x, c.z, h]
            ],
            u = 2 + Math.floor(s(l + 1) * 3);
        for (let f = 0; f < u; f++) {
            const m = s(l + 2 + f) * Math.PI * 2,
                p = h * (.45 + s(l + 9 + f) * .4);
            d.push([c.x + Math.cos(m) * p, c.z + Math.sin(m) * p, h * (.45 + s(l + 17 + f) * .35)])
        }
        r.push({
            x: c.x,
            z: c.z,
            lobes: d
        })
    }
    return r
}

function Ei(o) {
    const t = o.land,
        e = o.spec.face,
        s = t.forest[e];
    s.fill(0);
    const n = dt / t.size,
        {
            i0: a,
            j0: i,
            cells: r
        } = o.spec,
        c = Math.max(0, Math.floor(a * n) - 2),
        l = Math.min(dt - 1, Math.ceil((a + r + 1) * n) + 2),
        h = Math.max(0, Math.floor(i * n) - 2),
        d = Math.min(dt - 1, Math.ceil((i + r + 1) * n) + 2);
    for (let u = h; u <= d; u += 2)
        for (let f = c; f <= l; f += 2) {
            const [m, p] = o.toBoard((f + 1) / n - .5, (u + 1) / n - .5), w = nc(o, m, p);
            if (w <= 0) continue;
            const g = Math.round(Math.min(1, w * 1.3) * 255);
            for (let y = 0; y < 2 && u + y <= d; y++)
                for (let M = 0; M < 2 && f + M <= l; M++) s[(u + y) * dt + f + M] = g
        }
    t.restamp(e, 0, 0, dt - 1, dt - 1)
}
const J0 = 120;

function Z0(o, t = J0) {
    const e = o.size,
        s = o.apron + 4,
        n = o.spec.faceAcres / o.spec.faceSize * Vt;
    let a = {
            face: 0,
            i0: s,
            j0: s,
            cells: t
        },
        i = -1 / 0;
    for (let r = 0; r < 6; r++) {
        const {
            land: c,
            water: l
        } = o.faces[r];
        for (let h = s; h + t < e - s; h += 4)
            for (let d = s; d + t < e - s; d += 4) {
                let u = 0,
                    f = 0,
                    m = 0,
                    p = 1 / 0,
                    w = -1 / 0,
                    g = 0,
                    y = 0;
                for (let k = h; k < h + t; k += 2)
                    for (let z = d; z < d + t; z += 2) {
                        const S = k * e + z,
                            I = c[S * 4],
                            T = c[S * 4 + 1];
                        if (y++, T < 0) {
                            (z - d < 4 || k - h < 4 || d + t - z < 5 || h + t - k < 5) && g++;
                            continue
                        }
                        u++;
                        const P = Math.abs(c[S * 4 + 2]) - c[S * 4 + 3] * .5;
                        Math.min(l[S * 4], P) < .1 && f++;
                        const j = (c[(S + 1) * 4] - c[(S - 1) * 4]) / (2 * n),
                            H = (c[(S + e) * 4] - c[(S - e) * 4]) / (2 * n);
                        Math.hypot(j, H) < .08 && m++, p = Math.min(p, I), w = Math.max(w, I)
                    }
                const M = u / y,
                    b = m / Math.max(u, 1),
                    A = w - p,
                    v = -Math.abs(M - .88) * 4 + Math.min(f / 60, 1) * 2 + -Math.abs(b - .55) * 3 + -Math.abs(A - 220) / 160 + (g > 0 && M < .97 ? .5 : 0);
                v > i && (i = v, a = {
                    face: r,
                    i0: d,
                    j0: h,
                    cells: t
                })
            }
    }
    return a
}

function ji(o, t, e, s, n) {
    return t + .5 * n * (e - o + n * (2 * o - 5 * t + 4 * e - s + n * (3 * (t - e) + s - o)))
}
class Q0 {
    constructor(t, e) {
        x(this, "spec");
        x(this, "land");
        x(this, "cellM");
        x(this, "size");
        x(this, "groves", []);
        x(this, "grade");
        x(this, "spot", {
            face: 0,
            i: 0,
            j: 0
        });
        this.land = t, this.spec = e, this.cellM = t.cell * Vt, this.size = e.cells * this.cellM, this.grade = new Na(this.size, (s, n) => this.landGround(s, n), (s, n) => {
            const a = this.shore(s, n);
            return a ? a.from : 1 / 0
        })
    }
    cellAt(t, e, s = {
        face: 0,
        i: 0,
        j: 0
    }) {
        return s.face = this.spec.face, s.i = this.spec.i0 + t / this.cellM, s.j = this.spec.j0 + e / this.cellM, s
    }
    toBoard(t, e) {
        return [(t - this.spec.i0) * this.cellM, (e - this.spec.j0) * this.cellM]
    }
    landHeight(t, e) {
        const {
            land: s
        } = this, n = s.size, a = s.planet.faces[this.spec.face].land, i = this.spec.i0 + t / this.cellM, r = this.spec.j0 + e / this.cellM, c = Math.floor(i), l = Math.floor(r), h = i - c, d = r - l, u = (p, w) => {
            const g = Math.min(n - 1, Math.max(0, p)),
                y = Math.min(n - 1, Math.max(0, w));
            return a[(y * n + g) * 4]
        }, f = p => ji(u(c - 1, p), u(c, p), u(c + 1, p), u(c + 2, p), h), m = ji(f(l - 1), f(l), f(l + 1), f(l + 2), d);
        return Math.max(m, 0) * s.vertical
    }
    riverEdge(t, e) {
        const s = this.cellAt(t, e, this.spot),
            n = this.land.water(s, 0);
        if (n >= 1.5) return n;
        const a = Zs(this.land.land(s, 2), this.land.land(s, 3));
        return Math.min(n, a)
    }
    riverLevel(t, e) {
        const {
            land: s
        } = this, n = this.cellAt(t, e, this.spot), {
            i: a,
            j: i
        } = n, r = s.land(n, 2);
        n.i = a + .5;
        const c = s.land(n, 2);
        n.i = a - .5;
        const l = c - s.land(n, 2);
        n.i = a, n.j = i + .5;
        const h = s.land(n, 2);
        n.j = i - .5;
        const d = h - s.land(n, 2),
            u = Math.hypot(l, d) || 1,
            f = r * Vt,
            m = this.landHeight(t - l / u * f, e - d / u * f);
        return Math.max(m - Ge.sink, 0)
    }
    shore(t, e) {
        const s = this.cellAt(t, e, this.spot),
            n = this.land.land(s, 1),
            a = this.land.water(s, 0),
            i = 2 * Ge.reach / Vt;
        if (n < 0) return {
            level: 0,
            from: n * Vt,
            lake: !0
        };
        if (n >= i && a >= 1.5) return null;
        const r = this.riverEdge(t, e);
        return n <= r ? n >= i ? null : {
            level: 0,
            from: n * Vt,
            lake: !0
        } : r >= i ? null : {
            level: this.riverLevel(t, e) * _n(0, Ge.mouth, n),
            from: r * Vt,
            lake: !1
        }
    }
    waterLevel(t, e) {
        const s = this.shore(t, e);
        return s ? s.level : this.landHeight(t, e) - Ge.sink
    }
    wet(t, e) {
        const s = this.shore(t, e);
        return s !== null && s.level > this.ground(t, e)
    }
    ground(t, e) {
        const s = this.grade.at(t, e);
        return s === s ? s : this.landGround(t, e)
    }
    landGround(t, e) {
        const s = this.landHeight(t, e),
            n = this.shore(t, e);
        if (!n) return s;
        const {
            level: a,
            from: i,
            lake: r
        } = n, c = Ge.reach, l = 1 - _n(c, 2 * c, Math.abs(i)), h = a + Ge.slope * i;
        if (i >= 0) return s + (Math.min(s, h) - s) * l;
        let d = a - Ge.depth;
        if (r) {
            const f = this.cellAt(t, e, this.spot);
            d = Math.max(_0, Math.min(W0, this.land.land(f, 0) * this.land.vertical))
        }
        let u = d + (h - d) * l;
        if (r) {
            const f = this.riverEdge(t, e) * Vt;
            if (f < 0) {
                const m = 1 - _n(c, 2 * c, -f),
                    p = -1.8 + (Ge.slope * f + Ge.depth) * m,
                    w = _n(-25, 0, i);
                u = Math.min(u, u + (p - u) * w)
            }
        }
        return u
    }
    height(t, e) {
        const s = this.grade.at(t, e);
        return s === s ? s : this.landHeightAt(t, e)
    }
    landHeightAt(t, e) {
        const s = this.shore(t, e);
        return s ? s.from < 0 ? s.level : this.landGround(t, e) : this.landHeight(t, e)
    }
    bed(t, e) {
        return this.ground(t, e)
    }
}

function sf(o, t, e, s, n, a = !1) {
    const i = o.land,
        r = o.spec.face,
        c = i.forest[r],
        l = dt / i.size,
        h = a ? s + 16 : s,
        d = (w, g) => (g + w / o.cellM + .5) * l,
        u = Math.max(0, Math.floor(d(t - h, o.spec.i0)) - 1),
        f = Math.min(dt - 1, Math.ceil(d(t + h, o.spec.i0)) + 1),
        m = Math.max(0, Math.floor(d(e - h, o.spec.j0)) - 1),
        p = Math.min(dt - 1, Math.ceil(d(e + h, o.spec.j0)) + 1);
    for (let w = m; w <= p; w++)
        for (let g = u; g <= f; g++) {
            const [y, M] = o.toBoard((g + .5) / l - .5, (w + .5) / l - .5), b = Math.hypot(y - t, M - e);
            if (b > h) continue;
            const A = a ? 1 - Math.min(1, Math.max(0, (b - s - 8) / 8)) : 1 - (b / s) ** 2,
                v = w * dt + g;
            c[v] = Math.max(0, Math.min(255, c[v] + n * A * 255))
        }
    i.restamp(r, u, m, f, p)
}

function At(o) {
    let t = o >>> 0;
    return () => {
        t = t + 1831565813 >>> 0;
        let e = t;
        return e = Math.imul(e ^ e >>> 15, e | 1), e ^= e + Math.imul(e ^ e >>> 7, e | 61), ((e ^ e >>> 14) >>> 0) / 4294967296
    }
}
const bt = o => [o[0] ** 2.2, o[1] ** 2.2, o[2] ** 2.2],
    tl = o => {
        const t = parseInt(o.replace("#", "").slice(0, 6), 16) || 0;
        return bt([(t >> 16) / 255, (t >> 8 & 255) / 255, (t & 255) / 255])
    },
    ei = o => Math.min(1, Math.max(0, o)),
    Et = o => {
        const t = Math.hypot(o[0], o[1], o[2]) || 1;
        return [o[0] / t, o[1] / t, o[2] / t]
    },
    Ls = (o, t) => [o[0] - t[0], o[1] - t[1], o[2] - t[2]],
    Te = (o, t) => [o[1] * t[2] - o[2] * t[1], o[2] * t[0] - o[0] * t[2], o[0] * t[1] - o[1] * t[0]];

function en(o) {
    const t = new Array(o.p.length).fill(0);
    for (let e = 0; e < o.i.length; e += 3) {
        const [s, n, a] = [o.i[e], o.i[e + 1], o.i[e + 2]], i = [o.p[s * 3], o.p[s * 3 + 1], o.p[s * 3 + 2]], r = [o.p[n * 3], o.p[n * 3 + 1], o.p[n * 3 + 2]], c = [o.p[a * 3], o.p[a * 3 + 1], o.p[a * 3 + 2]], l = Te(Ls(r, i), Ls(c, i));
        for (const h of [s, n, a]) t[h * 3] += l[0], t[h * 3 + 1] += l[1], t[h * 3 + 2] += l[2]
    }
    for (let e = 0; e < t.length; e += 3) {
        const s = Et([t[e], t[e + 1], t[e + 2]]);
        t[e] = s[0], t[e + 1] = s[1], t[e + 2] = s[2]
    }
    return o.n = t, o
}
const Hi = new Map;

function oc(o) {
    let t = Hi.get(o);
    if (!t) {
        const e = new Qc(1, o);
        e.deleteAttribute("normal"), e.deleteAttribute("uv");
        const s = j0(e);
        t = {
            p: Array.from(s.attributes.position.array),
            i: Array.from(s.index.array)
        }, Hi.set(o, t)
    }
    return t
}

function si(o, t) {
    const e = At(o.seed),
        s = Array.from({
            length: 5
        }, () => {
            const l = e() * Math.PI * 2,
                h = e() * 1.6 - .6,
                d = Math.sqrt(Math.max(0, 1 - h * h));
            return [Math.cos(l) * d, h, Math.sin(l) * d, t * (.5 + e())]
        }),
        n = oc(1);
    let a = 0,
        i = 0;
    const r = n.p.length / 3;
    for (let l = 0; l < n.p.length; l += 3) {
        const h = Et([n.p[l], n.p[l + 1], n.p[l + 2]]),
            d = .9 + oo(s, h);
        a += h[0] * d / r, i += h[2] * d / r
    }
    const c = [o.c[0] - a * o.r, o.c[1], o.c[2] - i * o.r];
    return {
        rand: e,
        bumps: s,
        at: c
    }
}

function oo(o, t) {
    let e = 0;
    for (const [s, n, a, i] of o) {
        const r = ei((t[0] * s + t[1] * n + t[2] * a - .35) / .65);
        e += i * r * r * (3 - 2 * r)
    }
    return e
}

function ac(o, t, e = .22, s = 0) {
    const n = Et(t),
        {
            bumps: a,
            at: i
        } = si(o, e),
        r = o.r * Math.max(.05, .9 + oo(a, n) - s),
        c = n[1] < 0 ? .72 : 1;
    return [i[0] + n[0] * r, i[1] + n[1] * r * (o.squash ?? 1) * c, i[2] + n[2] * r]
}

function el(o, t, e = .22, s = .6) {
    let n = 1 / 0,
        a = t;
    for (const i of o) {
        const {
            bumps: r,
            at: c
        } = si(i, e), l = t[1] < c[1] ? .72 : 1, h = [(t[0] - c[0]) / i.r, (t[1] - c[1]) / (i.r * (i.squash ?? 1) * l), (t[2] - c[2]) / i.r], d = Math.hypot(h[0], h[1], h[2]);
        if (d < 1e-6) return t;
        const u = .9 + oo(r, [h[0] / d, h[1] / d, h[2] / d]),
            f = d / u;
        if (f >= n) continue;
        n = f;
        const m = f <= s ? 1 : s / f;
        a = [c[0] + (t[0] - c[0]) * m, c[1] + (t[1] - c[1]) * m, c[2] + (t[2] - c[2]) * m]
    }
    return a
}

function lo(o, t, e, s = .45, n = .22, a = 0) {
    const i = {
            p: [],
            n: [],
            i: []
        },
        r = o.reduce((d, u) => Math.max(d, Math.hypot(u.c[0] - e[0], u.c[2] - e[2]) + u.r, Math.abs(u.c[1] - e[1]) + u.r * (u.squash ?? 1)), .01),
        c = o.map(d => si(d, n)),
        l = t <= 0 ? .78 : t === 1 ? .9 : .96,
        h = (d, u) => {
            const f = o[d],
                m = c[d].at,
                p = f.squash ?? 1,
                w = u[1] < m[1] ? .72 : 1,
                g = [(u[0] - m[0]) / f.r, (u[1] - m[1]) / (f.r * p * w), (u[2] - m[2]) / f.r],
                y = Math.hypot(g[0], g[1], g[2]);
            if (y < 1e-6) return !0;
            const M = [g[0] / y, g[1] / y, g[2] / y],
                b = (.9 + oo(c[d].bumps, M) - a) * l;
            return y < b * .95
        };
    return o.forEach((d, u) => {
        const f = oc(t),
            {
                rand: m,
                bumps: p,
                at: w
            } = c[u],
            g = d.squash ?? 1,
            y = [];
        for (let v = 0; v < f.p.length; v += 3) {
            const k = Et([f.p[v], f.p[v + 1], f.p[v + 2]]),
                z = oo(p, k),
                S = k[1] < 0 ? .72 : 1,
                I = a ? (m() - .5) * 2 * a : 0,
                T = d.r * (.9 + z + I);
            y.push(w[0] + k[0] * T, w[1] + k[1] * T * g * S, w[2] + k[2] * T)
        }
        const M = en({
                p: y,
                n: [],
                i: f.i.slice()
            }),
            b = [];
        for (let v = 0; v < M.i.length; v += 3) {
            const k = [0, 1, 2].map(I => {
                    const T = M.i[v + I] * 3;
                    return [y[T], y[T + 1], y[T + 2]]
                }),
                z = [0, 1, 2].map(I => (k[0][I] + k[1][I] + k[2][I]) / 3);
            o.some((I, T) => T !== u && h(T, z) && k.every(P => h(T, P))) || b.push(M.i[v], M.i[v + 1], M.i[v + 2])
        }
        for (let v = 0; v < y.length; v += 3) {
            const k = Et([(y[v] - e[0]) / r, (y[v + 1] - e[1]) / r * 1.3, (y[v + 2] - e[2]) / r]),
                z = Et([M.n[v] * (1 - s) + k[0] * s, M.n[v + 1] * (1 - s) + k[1] * s, M.n[v + 2] * (1 - s) + k[2] * s]);
            M.n[v] = z[0], M.n[v + 1] = z[1], M.n[v + 2] = z[2]
        }
        const A = i.p.length / 3;
        i.p.push(...y), i.n.push(...M.n);
        for (const v of b) i.i.push(v + A)
    }), i
}

function Xt(o, t, e, s, n, a = .16) {
    const i = At(n),
        r = [o[0], o[1] + e * .5, o[2]],
        c = i() * Math.PI;
    for (let d = 0; d < s; d++) {
        const u = c + (d + .5) / s * Math.PI * 2,
            f = t * (.6 + (i() - .5) * .08);
        r.push(o[0] + Math.cos(u) * f, o[1] + e * (.3 + (i() - .5) * .06), o[2] + Math.sin(u) * f)
    }
    for (let d = 0; d < s; d++) {
        const u = c + d / s * Math.PI * 2,
            f = t * (d % 2 ? 1 - a : 1) * (.94 + i() * .12);
        r.push(o[0] + Math.cos(u) * f, o[1] - e * (.08 + i() * .06), o[2] + Math.sin(u) * f)
    }
    const l = [];
    for (let d = 0; d < s; d++) {
        const u = 1 + d,
            f = 1 + (d + 1) % s,
            m = 1 + s + d,
            p = 1 + s + (d + 1) % s;
        l.push(0, f, u, u, f, p, u, p, m)
    }
    const h = en({
        p: r,
        n: [],
        i: l
    });
    for (let d = 0; d < s; d++) {
        const u = (1 + s + d) * 3,
            f = Et([h.p[u] - o[0], -.25 * t, h.p[u + 2] - o[2]]);
        h.n[u] = f[0], h.n[u + 1] = f[1], h.n[u + 2] = f[2]
    }
    return h
}

function we(o, t, e, s = 0, n = [0, 0, 0], a = 0) {
    const i = At(e),
        r = {
            p: [],
            n: [],
            i: []
        },
        c = [],
        l = a + i() * Math.PI * 2;
    o.forEach((h, d) => {
        if (c.push(r.p.length / 3), h.r <= 1e-5) {
            r.p.push(n[0], n[1] + h.y, n[2]);
            return
        }
        for (let u = 0; u < t; u++) {
            const f = l + (u + d % 2 * .5) / t * Math.PI * 2,
                m = u % 2 === 1,
                p = h.r * (m ? h.wave ?? 1 : 1) * (1 + (i() - .5) * 2 * s),
                w = h.y - (m ? 0 : h.drop ?? 0) + (i() - .5) * s * h.r * .6;
            r.p.push(n[0] + Math.cos(f) * p, n[1] + w, n[2] + Math.sin(f) * p)
        }
    });
    for (let h = 0; h < o.length - 1; h++) {
        const d = c[h],
            u = c[h + 1],
            f = o[h].r <= 1e-5,
            m = o[h + 1].r <= 1e-5;
        if (!(f && m))
            for (let p = 0; p < t; p++) {
                const w = (p + 1) % t;
                f ? r.i.push(d, u + p, u + w) : m ? r.i.push(d + p, u, d + w) : h % 2 === 0 ? (r.i.push(d + p, u + p, d + w), r.i.push(d + w, u + p, u + w)) : (r.i.push(d + p, u + p, u + w), r.i.push(d + p, u + w, d + w))
            }
    }
    return en(r), r
}

function Ri(o, t, e, s) {
    const n = {
            p: [],
            n: [],
            i: []
        },
        a = o.length,
        i = Et(t),
        r = Et([s[0], s[1] + .35, s[2]]);
    for (let c = 0; c < a; c++) {
        const l = e(c / (a - 1)),
            h = o[c];
        n.p.push(h[0] - i[0] * l, h[1] - i[1] * l, h[2] - i[2] * l), n.p.push(h[0] + i[0] * l, h[1] + i[1] * l, h[2] + i[2] * l), n.n.push(...r, ...r)
    }
    for (let c = 0; c < a - 1; c++) {
        const l = c * 2;
        n.i.push(l, l + 2, l + 1, l + 1, l + 2, l + 3)
    }
    return n
}

function sl(o, t, e, s) {
    const n = Et(t),
        a = Et(Math.abs(n[1]) > .9 ? Te(n, [1, 0, 0]) : Te(n, [0, 1, 0])),
        i = Te(n, a),
        r = [a[0] * Math.cos(s) + i[0] * Math.sin(s), a[1] * Math.cos(s) + i[1] * Math.sin(s), a[2] * Math.cos(s) + i[2] * Math.sin(s)],
        c = Te(n, r),
        l = (d, u) => [o[0] + r[0] * d + c[0] * u, o[1] + r[1] * d + c[1] * u, o[2] + r[2] * d + c[2] * u];
    return {
        p: [...l(-e * .5, 0), ...l(0, e * .32), ...l(e * .6, 0), ...l(0, -e * .32)],
        n: [...n, ...n, ...n, ...n],
        i: [0, 1, 2, 0, 2, 3]
    }
}

function st(o, t, e, s = !1) {
    const n = {
            p: [],
            n: [],
            i: []
        },
        a = o.length;
    for (let i = 0; i < a; i++) {
        const r = o[Math.max(0, i - 1)],
            c = o[Math.min(a - 1, i + 1)],
            l = Et(Ls(c, r)),
            h = Et(Math.abs(l[1]) > .9 ? Te(l, [1, 0, 0]) : Te(l, [0, 1, 0])),
            d = Te(h, l);
        for (let u = 0; u < e; u++) {
            const f = u / e * Math.PI * 2,
                m = h[0] * Math.cos(f) + d[0] * Math.sin(f),
                p = h[1] * Math.cos(f) + d[1] * Math.sin(f),
                w = h[2] * Math.cos(f) + d[2] * Math.sin(f),
                g = t[i];
            n.p.push(o[i][0] + m * g, o[i][1] + p * g, o[i][2] + w * g), n.n.push(m, p, w)
        }
    }
    for (let i = 0; i < a - 1; i++)
        for (let r = 0; r < e; r++) {
            const c = i * e + r,
                l = i * e + (r + 1) % e,
                h = c + e,
                d = l + e;
            n.i.push(c, h, l, l, h, d)
        }
    if (s) {
        const i = o[a - 1],
            r = o[a - 2],
            c = Et(Ls(i, r)),
            l = n.p.length / 3;
        n.p.push(i[0] + c[0] * t[a - 1] * 2 + t[a - 1] * .8, i[1] + c[1] * t[a - 1] * 2.5, i[2] + c[2] * t[a - 1]), n.n.push(c[0], c[1], c[2]);
        const h = (a - 1) * e;
        for (let d = 0; d < e; d++) n.i.push(h + d, l, h + (d + 1) % e)
    }
    return n
}

function Ye(o, t, e, s, n) {
    const a = Et(t),
        i = [];
    for (let r = 0; r <= n; r++) {
        const c = r / n;
        i.push([o[0] + a[0] * e * c, o[1] + a[1] * e * c + s * e * c * c, o[2] + a[2] * e * c])
    }
    return i
}

function En(o, t, e, s = 0) {
    const n = {
            p: [],
            n: [],
            i: []
        },
        a = o.length;
    for (let i = 0; i < a; i++) {
        const r = i / (a - 1),
            c = o[Math.max(0, i - 1)],
            l = o[Math.min(a - 1, i + 1)],
            h = Et(Ls(l, c)),
            d = Et(Te(h, [0, 1, 0])),
            u = t(r) * (i % 2 === 1 ? 1 - s : 1),
            f = o[i],
            m = u * e;
        n.p.push(f[0] - d[0] * u, f[1] - m, f[2] - d[2] * u), n.p.push(f[0], f[1], f[2]), n.p.push(f[0] + d[0] * u, f[1] - m, f[2] + d[2] * u)
    }
    for (let i = 0; i < a - 1; i++) {
        const r = i * 3,
            c = r + 3;
        n.i.push(r, r + 1, c, c, r + 1, c + 1, r + 1, r + 2, c + 1, c + 1, r + 2, c + 2)
    }
    en(n);
    for (let i = 0; i < n.n.length; i += 3) n.n[i + 1] < 0 && (n.n[i] *= -1, n.n[i + 1] *= -1, n.n[i + 2] *= -1);
    return n
}

function ni(o, t) {
    const e = {
            p: [],
            n: [],
            i: []
        },
        s = o.length;
    for (let n = 0; n < s; n++) {
        const a = n / (s - 1),
            i = o[Math.max(0, n - 1)],
            r = o[Math.min(s - 1, n + 1)],
            c = Et(Te(Et(Ls(r, i)), [0, 1, 0])),
            l = t(a),
            h = o[n];
        e.p.push(h[0] - c[0] * l, h[1], h[2] - c[2] * l), e.p.push(h[0] + c[0] * l, h[1], h[2] + c[2] * l)
    }
    for (let n = 0; n < s - 1; n++) {
        const a = n * 2;
        e.i.push(a, a + 2, a + 1, a + 1, a + 2, a + 3)
    }
    en(e);
    for (let n = 0; n < e.n.length; n += 3) e.n[n + 1] < 0 && (e.n[n] *= -1, e.n[n + 1] *= -1, e.n[n + 2] *= -1);
    return e
}

function nl(o, t, e, s) {
    const n = Math.cos(o),
        a = Math.sin(o),
        i = .004,
        r = -a * i,
        c = n * i,
        l = [];
    for (const d of [1, -1]) l.push(n * s * .6 + r * d, t, a * s * .6 + c * d), l.push(n * s * .8 + r * d, -.01, a * s * .8 + c * d), l.push(n * e + r * d, -.01, a * e + c * d), l.push(n * (s + e) * .45 + r * d, t * .35, a * (s + e) * .45 + c * d);
    return en({
        p: l,
        n: [],
        i: [0, 1, 3, 1, 2, 3, 4, 7, 5, 5, 7, 6]
    })
}

function Qs(o, t) {
    const e = [
            [1, 0, 0],
            [-1, 0, 0],
            [0, 1, 0],
            [0, -1, 0],
            [0, 0, 1],
            [0, 0, -1]
        ],
        s = [],
        n = [];
    for (const i of e) s.push(o[0] + i[0] * t, o[1] + i[1] * t, o[2] + i[2] * t), n.push(...i);
    return {
        p: s,
        n,
        i: [0, 2, 4, 4, 2, 1, 1, 2, 5, 5, 2, 0, 4, 3, 0, 1, 3, 4, 5, 3, 1, 0, 3, 5]
    }
}
const Oi = Array.from({
    length: 14
}, (o, t) => {
    const e = (t + .5) / 14,
        s = Math.sqrt(e),
        n = t * 2.39996;
    return [Math.cos(n) * s, Math.sqrt(1 - e), Math.sin(n) * s]
});

function te(o) {
    return (t, e) => {
        const s = Et(Math.abs(e[1]) > .9 ? Te(e, [1, 0, 0]) : Te(e, [0, 1, 0])),
            n = Te(e, s);
        let a = 0;
        for (const i of Oi) {
            const r = [s[0] * i[0] + e[0] * i[1] + n[0] * i[2], s[1] * i[0] + e[1] * i[1] + n[1] * i[2], s[2] * i[0] + e[2] * i[1] + n[2] * i[2]];
            let c = r[1] < -.2 ? .45 : 0;
            for (const l of o) {
                if (c >= 1) break;
                const h = l.squash ?? 1,
                    d = l.r * .85,
                    u = (t[0] - l.c[0]) / d,
                    f = (t[1] - l.c[1]) / (d * h),
                    m = (t[2] - l.c[2]) / d,
                    p = u * u + f * f + m * m - 1;
                if (p < 0) continue;
                const w = r[0] / d,
                    g = r[1] / (d * h),
                    y = r[2] / d,
                    M = w * w + g * g + y * y,
                    b = u * w + f * g + m * y;
                b > 0 || b * b - M * p > 0 && (c = 1)
            }
            a += 1 - Math.min(1, c)
        }
        return a / Oi.length
    }
}

function jt(o, t, e, s = 1) {
    return (n, a) => {
        const i = ei((n[1] - o) / Math.max(.001, t - o)),
            r = e(n, a),
            c = (.22 + .78 * r) * (.7 + .42 * i) * (.8 + .28 * Math.max(0, a[1])) * s,
            l = i * r;
        return [c * (.9 + .22 * l), c * (.98 + .06 * l), c * (1.16 - .4 * l), 1]
    }
}

function yt(o, t) {
    return (e, s) => {
        const a = (.62 + .38 * ei(e[1] / .25)) * (t ? .45 + .55 * t(e, s) : 1);
        return [o[0] * a, o[1] * a, o[2] * a, 0]
    }
}

function He(o, t = 0) {
    return (e, s) => {
        const n = .75 + .25 * Math.max(0, s[1]);
        return [o[0] * n, o[1] * n, o[2] * n, t]
    }
}
class tt {
    constructor(t) {
        x(this, "P", []);
        x(this, "N", []);
        x(this, "C", []);
        x(this, "I", []);
        x(this, "rand");
        this.rand = At(t)
    }
    add(t, e, s = 0, n = 0, a = !1) {
        t.n.length || en(t);
        const i = this.P,
            r = this.N,
            c = this.C,
            l = this.I;
        if (s <= 0) {
            const h = i.length / 3;
            for (let d = 0; d < t.p.length; d += 3) {
                const u = [t.p[d], t.p[d + 1], t.p[d + 2]],
                    f = [t.n[d], t.n[d + 1], t.n[d + 2]];
                i.push(...u), r.push(...f), c.push(...e(u, f))
            }
            for (const d of t.i) l.push(d + h);
            return this
        }
        for (let h = 0; h < t.i.length; h += 3) {
            const d = [0, 1, 2].map(g => {
                    const y = t.i[h + g] * 3;
                    return [t.p[y], t.p[y + 1], t.p[y + 2]]
                }),
                u = Et(Te(Ls(d[1], d[0]), Ls(d[2], d[0]))),
                f = 1 + (this.rand() - .5) * 2 * n,
                m = (this.rand() - .5) * n,
                p = i.length / 3;
            let w = null;
            if (a) {
                const g = [0, 1, 2].map(b => (d[0][b] + d[1][b] + d[2][b]) / 3),
                    y = [0, 1, 2].map(b => t.i[h + b] * 3),
                    M = Et([y.reduce((b, A) => b + t.n[A], 0), y.reduce((b, A) => b + t.n[A + 1], 0), y.reduce((b, A) => b + t.n[A + 2], 0)]);
                w = e(g, M)
            }
            for (let g = 0; g < 3; g++) {
                const y = t.i[h + g] * 3,
                    M = Et([t.n[y] * (1 - s) + u[0] * s, t.n[y + 1] * (1 - s) + u[1] * s, t.n[y + 2] * (1 - s) + u[2] * s]),
                    b = w ?? e(d[g], [t.n[y], t.n[y + 1], t.n[y + 2]]);
                i.push(...d[g]), r.push(...M), c.push(b[0] * f * (1 + m), b[1] * f, b[2] * f * (1 - m), b[3])
            }
            l.push(p, p + 1, p + 2)
        }
        return this
    }
    build(t = 1) {
        const e = new Ms,
            s = new Float32Array(this.P);
        for (let i = 0; i < s.length; i += 3) s[i] *= t, s[i + 2] *= t;
        const n = new Float32Array(this.N);
        for (let i = 0; i < n.length; i += 3) {
            const r = Et([n[i] / t, n[i + 1], n[i + 2] / t]);
            n[i] = r[0], n[i + 1] = r[1], n[i + 2] = r[2]
        }
        e.setAttribute("position", new ht(s, 3)), e.setAttribute("normal", new ht(n, 3)), e.setAttribute("color", new ht(new Float32Array(this.C), 4));
        const a = s.length / 3;
        return e.setIndex(new ht(a < 65536 ? new Uint16Array(this.I) : new Uint32Array(this.I), 1)), e.computeBoundingSphere(), e
    }
    reach() {
        let t = 0;
        for (let e = 0; e < this.P.length; e += 3) t = Math.max(t, Math.hypot(this.P[e], this.P[e + 2]));
        return t
    }
    get triangles() {
        return this.I.length / 3
    }
}
const Ie = .92,
    Pe = .07,
    Tt = {
        conifer: bt([.36, .26, .19]),
        oak: bt([.4, .3, .22]),
        olive: bt([.46, .4, .33]),
        birch: bt([.88, .86, .82]),
        birchMark: bt([.14, .13, .12]),
        palm: bt([.62, .5, .34]),
        palmDark: bt([.5, .39, .26]),
        acacia: bt([.38, .28, .2]),
        dead: bt([.44, .33, .25]),
        twig: bt([.5, .41, .33])
    },
    ol = bt([.55, .45, .28]),
    tn = o => Math.min(1, Math.max(0, o));

function Ns(o, t, e = {}) {
    const s = Math.max(...t.map(r => r.c[1] + r.r * (r.squash ?? 1))),
        n = Math.min(...t.map(r => r.c[1] - r.r * (r.squash ?? 1) * .7)),
        a = [t.reduce((r, c) => r + c.c[0], 0) / t.length, (s + n) / 2, t.reduce((r, c) => r + c.c[2], 0) / t.length],
        i = lo(t, e.detail ?? 1, a, e.bend ?? .35, e.lumps ?? .12, e.jag ?? .1);
    return o.add(i, e.paint ?? jt(n, s, te(t), e.lift ?? 1), Ie, Pe), {
        top: s,
        bottom: n
    }
}

function ia(o, t, e, s, n, a) {
    for (const i of e) {
        const r = [i.c[0] * .9, i.c[1] - i.r * (i.squash ?? 1) * .22, i.c[2] * .9],
            c = [(t[0] + r[0]) * .5, t[1] + (r[1] - t[1]) * .7, (t[2] + r[2]) * .5];
        o.add(st([t, c, r], [s, s * .75, s * .5], n), a, .6)
    }
}
const ra = (o, t, e, s) => o.add(st([
        [0, -.02, 0],
        [0, t, 0]
    ], [e, e * .6], 3), s),
    kn = (o, t, e) => jt(o, t, (s, n) => n[1] < -.2 ? .22 : .32 + .68 * tn(Math.hypot(s[0], s[2]) / Math.max(.001, e)));

function ic(o, t, e, s = {}) {
    return [{
        y: o + (s.under ?? .05) * e,
        r: 0
    }, {
        y: o,
        r: t,
        wave: s.wave ?? .8,
        drop: (s.droop ?? .12) * e
    }, {
        y: o + e * .42,
        r: t * (s.shoulder ?? .55)
    }, {
        y: o + e,
        r: 0
    }]
}

function al() {
    const o = new tt(2011),
        t = new tt(2012);
    o.add(st([
        [0, -.02, 0],
        [0, .5, 0]
    ], [.032, .018], 5), yt(Tt.conifer), .6);
    const e = 6;
    for (let s = 0; s < e; s++) {
        const n = s / (e - 1),
            a = .1 + n * .64,
            i = .24 * (1 - n * .68),
            r = .27 - n * .02;
        o.add(we(ic(a, i, r), 8, 2100 + s, .08), kn(.08, 1, i), Ie, Pe)
    }
    return t.add(we([{
        y: .13,
        r: 0
    }, {
        y: .1,
        r: .24
    }, {
        y: .64,
        r: 0
    }], 6, 2101), kn(.08, 1, .24)), t.add(we([{
        y: .5,
        r: 0
    }, {
        y: .47,
        r: .16
    }, {
        y: 1,
        r: 0
    }], 6, 2102), kn(.08, 1, .16)), {
        b: o,
        far: t
    }
}

function il() {
    const o = new tt(2021),
        t = new tt(2022);
    o.add(st([
        [0, -.02, 0],
        [.004, .45, 0],
        [0, .9, 0]
    ], [.036, .024, .01], 5), yt(Tt.conifer), .6);
    const e = 7;
    for (let s = 0; s < e; s++) {
        const n = s / (e - 1),
            a = .12 + n * .66,
            i = .36 * (1 - n) ** .9 + .06,
            r = .13 - n * .03;
        o.add(we(ic(a, i, r, {
            under: .25,
            shoulder: .42,
            droop: .3,
            wave: .86
        }), 8, 2200 + s, .07), kn(.1, 1, i), Ie, Pe)
    }
    o.add(we([{
        y: .9,
        r: 0
    }, {
        y: .87,
        r: .05
    }, {
        y: 1.02,
        r: 0
    }], 6, 2299), kn(.1, 1, .05), Ie, Pe);
    for (const [s, n, a] of [
            [.12, .42, .24],
            [.4, .3, .24],
            [.66, .18, .34]
        ]) t.add(we([{
        y: s + a * .2,
        r: 0
    }, {
        y: s,
        r: n
    }, {
        y: s + a,
        r: 0
    }], 6, 2290 + s * 10), kn(.1, 1, n));
    return {
        b: o,
        far: t
    }
}

function rl() {
    const o = new tt(2031),
        t = new tt(2032),
        e = [{
            c: [0, .76, 0],
            r: .21,
            squash: .88,
            seed: 31
        }, {
            c: [.21, .6, .05],
            r: .18,
            squash: .85,
            seed: 32
        }, {
            c: [-.17, .63, .13],
            r: .17,
            squash: .85,
            seed: 33
        }, {
            c: [.02, .6, -.21],
            r: .17,
            squash: .85,
            seed: 34
        }, {
            c: [-.14, .5, -.08],
            r: .13,
            squash: .85,
            seed: 35
        }],
        s = te(e),
        n = yt(Tt.oak, s);
    return o.add(st([
        [0, -.02, 0],
        [.012, .2, 0],
        [0, .4, .01]
    ], [.048, .036, .027], 6), n, .6), ia(o, [.005, .36, .005], e.slice(1, 5), .02, 4, n), Ns(o, e, {
        jag: .09
    }), t.add(Xt([0, .68, 0], .42, .56, 8, 31, .14), es(.5, .98)), {
        b: o,
        far: t
    }
}
const es = (o, t, e = 1) => jt(o, t, (s, n) => .5 + .38 * Math.max(0, n[1]), e);

function cl() {
    const o = new tt(2041),
        t = new tt(2042),
        e = [{
            c: [0, .8, 0],
            r: .19,
            squash: .6,
            seed: 41
        }, {
            c: [.27, .67, .05],
            r: .17,
            squash: .58,
            seed: 42
        }, {
            c: [-.25, .71, -.06],
            r: .17,
            squash: .58,
            seed: 43
        }, {
            c: [.08, .57, .24],
            r: .15,
            squash: .58,
            seed: 44
        }, {
            c: [-.1, .56, -.22],
            r: .14,
            squash: .58,
            seed: 45
        }],
        s = te(e),
        n = yt(Tt.olive, s);
    return o.add(st([
        [0, -.02, 0],
        [.04, .16, .01],
        [-.01, .32, .02]
    ], [.055, .044, .034], 6), n, .6), ia(o, [-.005, .3, .015], e, .022, 4, n), Ns(o, e, {
        jag: .08,
        lumps: .18,
        lift: 1.05
    }), t.add(Xt([0, .68, 0], .46, .4, 8, 41, .18), es(.55, .95)), {
        b: o,
        far: t
    }
}

function ll() {
    const o = new tt(2051),
        t = new tt(2052),
        e = At(2050),
        s = [{
            c: [0, .74, 0],
            r: .22,
            squash: .9,
            seed: 51
        }, {
            c: [.18, .58, .08],
            r: .16,
            squash: .9,
            seed: 52
        }, {
            c: [-.16, .6, .1],
            r: .16,
            squash: .9,
            seed: 53
        }, {
            c: [.02, .56, -.18],
            r: .15,
            squash: .9,
            seed: 54
        }],
        n = te(s),
        a = yt(Tt.oak, n);
    o.add(st([
        [0, -.02, 0],
        [.01, .2, 0],
        [0, .42, 0]
    ], [.04, .03, .022], 6), a, .6), ia(o, [0, .38, 0], s.slice(1), .016, 4, a);
    const i = Math.max(...s.map(c => c.c[1] + c.r * (c.squash ?? 1)));
    o.add(lo(s, 0, [0, .66, 0], .4, .1, .1), jt(.4, i, (c, l) => .55 * n(c, l)), Ie, Pe);
    const r = jt(.4, i + .05, n, 1.04);
    for (let c = 0; c < 84; c++) {
        const l = s[c % s.length],
            h = e() * Math.PI * 2,
            d = e() * 1.5 - .5,
            u = Math.sqrt(Math.max(0, 1 - d * d)),
            f = [Math.cos(h) * u, d, Math.sin(h) * u],
            m = ac(l, f, .1, .2);
        if (s.some(w => w !== l && Math.hypot(m[0] - w.c[0], m[1] - w.c[1], m[2] - w.c[2]) < w.r * .9)) continue;
        const p = [f[0], f[1] + .6, f[2]];
        o.add(sl(m, p, .15 + e() * .06, e() * Math.PI * 2), r, 1, Pe * 1.4)
    }
    return t.add(Xt([0, .66, 0], .38, .58, 8, 51, .3), es(.45, .98)), {
        b: o,
        far: t
    }
}

function hl() {
    const o = new tt(2061),
        t = new tt(2062),
        e = [{
            c: [0, .74, 0],
            r: .25,
            squash: 1.02,
            seed: 61
        }, {
            c: [.18, .43, .03],
            r: .1,
            squash: .95,
            seed: 62
        }, {
            c: [-.15, .36, -.05],
            r: .08,
            squash: .95,
            seed: 63
        }],
        s = te(e),
        n = yt(Tt.oak, s);
    return o.add(st([
        [0, -.02, 0],
        [0, .28, 0],
        [0, .7, 0]
    ], [.03, .024, .016], 6), n, .6), o.add(st([
        [0, .33, 0],
        [.165, .425, .027]
    ], [.012, .007], 3), n), o.add(st([
        [0, .27, 0],
        [-.137, .352, -.046]
    ], [.01, .006], 3), n), Ns(o, e, {
        jag: .07,
        bend: .25
    }), t.add(Xt([0, .72, 0], .32, .5, 7, 61, .08), es(.5, 1)), ra(t, .55, .03, yt(Tt.oak)), {
        b: o,
        far: t
    }
}

function ul() {
    const o = new tt(2071),
        t = new tt(2072),
        e = [{
            c: [.03, .7, 0],
            r: .17,
            squash: 1.75,
            seed: 71
        }, {
            c: [-.12, .42, .02],
            r: .1,
            squash: 1,
            seed: 72
        }],
        s = te(e),
        n = yt(Tt.oak, s);
    return o.add(st([
        [0, -.02, 0],
        [.005, .14, 0],
        [.028, .46, 0],
        [.03, .66, 0]
    ], [.028, .022, .016, .01], 5), n, .6), o.add(st([
        [.004, .13, 0],
        [-.06, .26, .01],
        [-.115, .4, .02]
    ], [.017, .013, .009], 4), n, .6), Ns(o, e, {
        jag: .08,
        bend: .3
    }), t.add(Xt([.02, .66, 0], .21, .72, 7, 71, .06), es(.45, 1)), ra(t, .4, .028, yt(Tt.oak)), {
        b: o,
        far: t
    }
}

function dl() {
    const o = new tt(2081),
        t = new tt(2082);
    o.add(st([
        [0, -.02, 0],
        [0, .2, 0]
    ], [.028, .02], 5), yt(Tt.oak), .6);
    const e = (s, n) => .62 + .3 * Math.max(0, n[1]);
    return o.add(we([{
        y: .1,
        r: 0
    }, {
        y: .17,
        r: .085,
        wave: .85
    }, {
        y: .3,
        r: .125,
        wave: .82
    }, {
        y: .47,
        r: .14,
        wave: .86
    }, {
        y: .64,
        r: .125,
        wave: .82
    }, {
        y: .8,
        r: .095,
        wave: .85
    }, {
        y: .92,
        r: .05
    }, {
        y: 1,
        r: 0
    }], 7, 2080, .16), jt(.1, 1, e), Ie, Pe), t.add(we([{
        y: .1,
        r: 0
    }, {
        y: .3,
        r: .14
    }, {
        y: .62,
        r: .15
    }, {
        y: 1,
        r: 0
    }], 5, 2083), jt(.1, 1, e)), {
        b: o,
        far: t
    }
}

function fl() {
    const o = new tt(2091),
        t = new tt(2092);
    o.add(st([
        [0, -.02, 0],
        [0, .12, 0]
    ], [.03, .024], 5), yt(Tt.conifer), .6);
    const s = jt(.06, 1, (a, i) => .45 + .35 * Math.max(0, i[1]) + .2 * tn((a[1] - .2) / .8));
    o.add(we([{
        y: .06,
        r: 0
    }, {
        y: .12,
        r: .1
    }, {
        y: .23,
        r: .145,
        wave: .72
    }, {
        y: .37,
        r: .15,
        wave: .78
    }, {
        y: .52,
        r: .13,
        wave: .74
    }, {
        y: .67,
        r: .1,
        wave: .8
    }, {
        y: .81,
        r: .065,
        wave: .82
    }, {
        y: .93,
        r: .03
    }, {
        y: 1,
        r: 0
    }], 8, 2090, .14), s, Ie, Pe);
    const n = At(2093);
    for (let a = 0; a < 3; a++) {
        const i = a * 2.2 + n(),
            r = .11,
            c = .16 + a * .11;
        o.add(we([{
            y: 0,
            r: 0
        }, {
            y: .04,
            r: .06
        }, {
            y: .14,
            r: .05
        }, {
            y: .3,
            r: 0
        }], 5, 2094 + a, .12, [Math.cos(i) * r, c, Math.sin(i) * r]), s, Ie, Pe)
    }
    return t.add(we([{
        y: .06,
        r: 0
    }, {
        y: .3,
        r: .145
    }, {
        y: .6,
        r: .11
    }, {
        y: 1,
        r: 0
    }], 5, 2095), s), {
        b: o,
        far: t
    }
}
const ml = (o, t) => {
    if (o[1] < .06) return He(Tt.birchMark)(o, t);
    const e = Math.atan2(o[2], o[0]),
        s = Math.sin(o[1] * 97.3 + Math.floor(e * 1.6) * 3.1) * 43758.5453,
        a = s - Math.floor(s) < .24 ? Tt.birchMark : Tt.birch,
        i = .8 + .2 * Math.max(0, t[0] * .5 + .5);
    return [a[0] * i, a[1] * i, a[2] * i, 0]
};

function pl() {
    const o = new tt(2101),
        t = new tt(2102),
        e = Array.from({
            length: 11
        }, (a, i) => {
            const r = i / 10;
            return [Math.sin(r * 5.1) * .012, r * .92 - .02, Math.cos(r * 3.7) * .008]
        }),
        s = e.map((a, i) => .03 - i * .0018);
    o.add(st(e, s, 5), ml, .7, 0, !0);
    const n = [{
        c: [.02, .84, 0],
        r: .135,
        squash: 1.05,
        seed: 101
    }, {
        c: [.16, .65, .04],
        r: .11,
        squash: 1,
        seed: 102
    }, {
        c: [-.15, .55, -.03],
        r: .1,
        squash: 1,
        seed: 103
    }, {
        c: [.12, .4, -.08],
        r: .08,
        squash: 1,
        seed: 104
    }];
    for (const a of n.slice(1)) {
        const i = a.c[1] - a.r * .2;
        o.add(st([
            [0, i - .07, 0],
            [a.c[0] * .88, i, a.c[2] * .88]
        ], [.008, .004], 3), He(Tt.birch))
    }
    return Ns(o, n, {
        jag: .08,
        bend: .2,
        lift: 1.04
    }), t.add(st([
        [0, -.02, 0],
        [0, .8, 0]
    ], [.03, .014], 3), He(Tt.birch)), t.add(Xt([.01, .66, 0], .27, .62, 7, 101, .12), es(.45, 1, 1.04)), {
        b: o,
        far: t
    }
}

function gl() {
    const o = new tt(2111),
        t = new tt(2112),
        e = At(2110),
        s = [{
            c: [0, .82, 0],
            r: .21,
            squash: .62,
            seed: 111
        }, {
            c: [.2, .74, .06],
            r: .17,
            squash: .6,
            seed: 112
        }, {
            c: [-.16, .75, .13],
            r: .16,
            squash: .6,
            seed: 113
        }, {
            c: [-.03, .73, -.2],
            r: .16,
            squash: .6,
            seed: 114
        }],
        n = te(s),
        a = yt(Tt.oak, n);
    o.add(st([
        [0, -.02, 0],
        [.02, .24, 0],
        [0, .5, .01]
    ], [.055, .042, .032], 6), a, .6), ia(o, [0, .46, .005], s.slice(1), .022, 4, a), Ns(o, s, {
        detail: 1,
        jag: .08,
        bend: .3,
        lift: 1.02
    });
    const i = jt(.15, .85, c => .5 + .4 * tn((c[1] - .15) / .6), 1.06),
        r = 30;
    for (let c = 0; c < r; c++) {
        const l = c / r * Math.PI * 2 + (e() - .5) * .25,
            h = c % 3 === 2,
            d = (h ? .2 : .3) + e() * .06,
            u = .76 - e() * .06 - (h ? .04 : 0),
            f = (h ? .42 : .5) + e() * .14,
            m = Math.cos(l),
            p = Math.sin(l),
            w = el(s, [m * d, u, p * d], .12, .7),
            g = [0, 1, 2, 3].map(y => {
                const M = y / 3,
                    b = .05 * Math.sin(M * Math.PI * .7);
                return [w[0] + m * b, w[1] - (f - (u - w[1])) * M, w[2] + p * b]
            });
        o.add(Ri(g, [-p, 0, m], y => .034 * (1 - .55 * y), [m, 0, p]), i, 1, Pe)
    }
    t.add(Xt([0, .6, 0], .39, .85, 8, 111, .1), es(.3, 1, 1.04));
    for (let c = 0; c < 5; c++) {
        const l = c * 1.256 + .3,
            h = Math.cos(l),
            d = Math.sin(l);
        t.add(Ri([
            [h * .33, .56, d * .33],
            [h * .35, .24, d * .35]
        ], [-d, 0, h], () => .1, [h, 0, d]), es(.2, .9, 1.04))
    }
    return {
        b: o,
        far: t
    }
}

function wl(o, t, e, s, n) {
    const a = At(s),
        i = a() * 6;
    for (let r = 0; r < e; r++) {
        const c = i + r * 2.39996 + (a() - .5) * .3,
            h = 1.5 - 1.9 * ((r + a() * .5) / e),
            d = .36 * (.88 + a() * .24),
            u = Ye(t, [Math.cos(c), h, Math.sin(c)], d, -.45, 4);
        o.add(En(u, f => .052 * Math.sin(Math.PI * Math.min(1, f * .9 + .1)) + .002, .45, .5), n, Ie, Pe)
    }
}

function yl() {
    const o = new tt(2121),
        t = new tt(2122),
        e = 11,
        s = Array.from({
            length: e
        }, (l, h) => [0, h / (e - 1) * .74 - .02, 0]),
        n = s.map((l, h) => (h % 2 ? .032 : .038) - h * 6e-4);
    o.add(st(s, n, 6), l => {
        const d = Math.floor((l[1] + .02) / (.74 / (e - 1)) + .5) % 2 ? Tt.palmDark : Tt.palm,
            u = .78 + .22 * tn(l[1] / .15);
        return [d[0] * u, d[1] * u, d[2] * u, 0]
    }, .75, .04, !0);
    const a = [0, .73, 0],
        i = jt(.5, 1.02, l => .55 + .45 * tn((l[1] - .6) / .35), 1.02);
    o.add(Qs([0, a[1] + .01, 0], .04), i, Ie), wl(o, a, 16, 2123, i);
    const r = At(2124);
    for (let l = 0; l < 3; l++) {
        const h = l * 2.1 + r(),
            d = Ye([0, a[1] - .03, 0], [Math.cos(h) * .35, -1, Math.sin(h) * .35], .2, .2, 2);
        o.add(En(d, u => .03 * Math.sin(Math.PI * Math.min(1, u + .1)), .5), He(ol), Ie)
    }
    t.add(st([s[0], s[5], s[e - 1]], [.038, .034, .03], 3), He(Tt.palm));
    const c = At(2125);
    for (let l = 0; l < 6; l++) {
        const h = l * 1.047 + c() * .4;
        t.add(ni(Ye(a, [Math.cos(h), l % 2 ? .2 : .9, Math.sin(h)], .38, -.45, 2), d => .06 * Math.sin(Math.PI * Math.min(1, d * .9 + .1)) + .002), es(.5, 1.02, 1.02))
    }
    return {
        b: o,
        far: t
    }
}
const Ml = (o, t, e, s) => we([{
    y: .012,
    r: 0
}, {
    y: 0,
    r: t,
    wave: .86,
    drop: e * .15
}, {
    y: e * .6,
    r: t * .6
}, {
    y: e,
    r: 0
}], 8, s, .08, o);

function bl() {
    const o = new tt(2131),
        t = new tt(2132),
        e = yt(Tt.acacia),
        s = [
            [
                [.08, .9, .02], .33
            ],
            [
                [-.3, .8, .1], .24
            ],
            [
                [.36, .74, .14], .2
            ],
            [
                [-.06, .7, -.3], .21
            ],
            [
                [.28, .64, -.24], .15
            ],
            [
                [-.3, .66, -.16], .13
            ]
        ],
        n = [.03, .34, .01];
    o.add(st([
        [0, -.02, 0],
        [.025, .18, 0], n
    ], [.04, .032, .026], 5), e, .6);
    for (const [r, c] of s) {
        const l = [r[0] * .88, r[1] + c * .38 * .4, r[2] * .88],
            h = [n[0] + (l[0] - n[0]) * .45, n[1] + (l[1] - n[1]) * .6, n[2] + (l[2] - n[2]) * .45];
        o.add(st([n, h, l], [.018, .012, .007], 4), e, .6)
    }
    const a = (r, c) => c[1] < -.2 ? .28 : .72 + .28 * c[1],
        i = jt(.55, 1, a, 1.02);
    s.forEach(([r, c], l) => o.add(Ml(r, c, c * .38, 2133 + l), i, Ie, Pe));
    for (const [r, c] of s.slice(0, 2)) t.add(we([{
        y: .01,
        r: 0
    }, {
        y: 0,
        r: c
    }, {
        y: c * .38,
        r: 0
    }], 6, 2139, 0, r), jt(.55, 1, a, 1.02));
    return ra(t, .7, .03, e), {
        b: o,
        far: t
    }
}

function xl() {
    const o = new tt(2141),
        t = new tt(2142),
        e = yt(Tt.dead),
        s = At(2140),
        n = [
            [0, -.02, 0],
            [.02, .18, 0],
            [-.01, .38, .01],
            [.01, .56, 0]
        ];
    o.add(st(n, [.06, .042, .03, .02], 5, !0), e, .6);
    for (let r = 0; r < 4; r++) {
        const c = r * 1.57 + s() * .6;
        o.add(st([
            [Math.cos(c) * .02, .07, Math.sin(c) * .02],
            [Math.cos(c) * .1, -.015, Math.sin(c) * .1]
        ], [.024, .008], 3), e, .6)
    }
    const a = (r, c, l, h, d) => {
            const u = .7 + s() * .6,
                f = [Math.cos(c), u, Math.sin(c)],
                m = Math.hypot(...f),
                p = [r[0] + f[0] / m * l * .5 + (s() - .5) * .03, r[1] + f[1] / m * l * .45, r[2] + f[2] / m * l * .5 + (s() - .5) * .03],
                w = [r[0] + f[0] / m * l, r[1] + f[1] / m * l * 1.05, r[2] + f[2] / m * l];
            return o.add(st([r, p, w], [h, h * .65, h * .3], d ? 3 : 4), e, .6), {
                mid: p,
                end: w
            }
        },
        i = [];
    for (let r = 0; r < 5; r++) {
        const c = .32 + r * .05,
            l = r * 2.3 + s() * .5,
            {
                mid: h,
                end: d
            } = a([0, c, 0], l, .26 + s() * .1, .018, 0);
        i.push(d), a(h, l + .9, .12 + s() * .05, .008, 1), a(d, l - .6, .1, .005, 1)
    }
    a(n[3], .4, .2, .012, 1), a(n[3], 3.4, .16, .01, 1), t.add(st([n[0], n[2], n[3]], [.05, .03, .02], 3), e);
    for (const r of i.slice(0, 4)) t.add(st([
        [0, .38, 0], r
    ], [.014, .006], 3), e);
    return {
        b: o,
        far: t
    }
}

function kl() {
    const o = new tt(2151),
        t = new tt(2152),
        e = yt(Tt.dead),
        s = At(2150);
    o.add(st([
        [0, -.02, 0],
        [.01, .12, 0],
        [.03, .22, .01]
    ], [.12, .095, .07], 6, !0), e, .6);
    for (let n = 0; n < 5; n++) {
        const a = n * 1.26 + s() * .5,
            i = .28 + s() * .12;
        o.add(st([
            [Math.cos(a) * .05, .08, Math.sin(a) * .05],
            [Math.cos(a) * i * .55, .03, Math.sin(a) * i * .55],
            [Math.cos(a + .2) * i, -.01, Math.sin(a + .2) * i]
        ], [.06, .03, .01], 4), e, .6)
    }
    for (let n = 0; n < 3; n++) {
        const a = n * 2.1 + .4 + s() * .4,
            i = .42 + s() * .12,
            r = [.02, .2, 0],
            c = [Math.cos(a) * i * .5, .44, Math.sin(a) * i * .5],
            l = [Math.cos(a + .25) * i, .7 + s() * .25, Math.sin(a + .25) * i];
        o.add(st([r, c, l], [.05, .03, .01], 4), e, .6);
        for (const [h, d] of [
                [c, .9],
                [l, -.7]
            ]) o.add(st([h, [h[0] + Math.cos(a + d) * .14, h[1] + .12, h[2] + Math.sin(a + d) * .14]], [.01, .003], 3), e);
        n < 2 && t.add(st([r, l], [.03, .008], 3), e)
    }
    t.add(st([
        [0, -.02, 0],
        [.02, .22, 0]
    ], [.08, .05], 3), e);
    for (let n = 0; n < 2; n++) {
        const a = n * 2.5 + 1;
        t.add(st([
            [0, .06, 0],
            [Math.cos(a) * .32, -.01, Math.sin(a) * .32]
        ], [.035, .01], 3), e)
    }
    return {
        b: o,
        far: t
    }
}

function vl() {
    const o = new tt(2161),
        t = new tt(2162),
        e = [{
            c: [0, .76, 0],
            r: .2,
            squash: 1.1,
            seed: 161
        }, {
            c: [.16, .5, .03],
            r: .1,
            squash: 1,
            seed: 162
        }, {
            c: [-.14, .42, -.04],
            r: .085,
            squash: 1,
            seed: 163
        }],
        s = te(e),
        n = yt(Tt.oak, s);
    o.add(st([
        [0, -.02, 0],
        [.005, .3, 0],
        [0, .62, 0]
    ], [.026, .018, .011], 5), n, .6);
    for (const a of e.slice(1)) o.add(st([
        [0, a.c[1] - .12, 0],
        [a.c[0] * .75, a.c[1] - .04, a.c[2] * .75]
    ], [.009, .005], 3), n);
    return Ns(o, e, {
        jag: .08,
        bend: .25,
        lift: 1.03
    }), t.add(Xt([0, .7, 0], .28, .6, 6, 161, .1), es(.45, 1, 1.03)), ra(t, .5, .022, yt(Tt.oak)), {
        b: o,
        far: t
    }
}

function Al() {
    const o = new tt(2171),
        t = new tt(2172);
    return Ns(o, [{
        c: [0, .37, 0],
        r: .48,
        squash: .92,
        seed: 171
    }, {
        c: [.34, .22, .12],
        r: .3,
        squash: .9,
        seed: 172
    }, {
        c: [-.3, .2, -.14],
        r: .26,
        squash: .9,
        seed: 173
    }], {
        jag: .09,
        bend: .35
    }), t.add(Xt([0, .28, 0], .62, 1.1, 7, 171, .12), es(.1, .85)), {
        b: o,
        far: t
    }
}

function Sl() {
    const o = new tt(2181),
        t = new tt(2182),
        e = At(2180),
        s = jt(0, .9, a => .55 + .45 * tn(Math.hypot(a[0], a[2]) / .4 + a[1] * .5), 1.02),
        n = 14;
    for (let a = 0; a < n; a++) {
        const i = a * 2.39996 + e() * .2,
            r = 1 - a / n,
            c = .35 + r * 2.4,
            l = .5 + r * .48,
            h = Ye([0, .02, 0], [Math.cos(i), c, Math.sin(i)], l, -.18 - (1 - r) * .2, 3);
        o.add(En(h, d => .095 * (1 - d) ** .8 * Math.min(1, d * 5 + .4) + .002, -.55), s, Ie, Pe)
    }
    for (let a = 0; a < 7; a++) {
        const i = a * .9 + e() * .3,
            r = a % 2 === 0;
        t.add(ni(Ye([0, .02, 0], [Math.cos(i), r ? 3 : .5, Math.sin(i)], r ? .75 : .5, r ? -.05 : -.2, 1), c => .09 * (1 - c) + .002), s)
    }
    return {
        b: o,
        far: t
    }
}

function zl() {
    const o = new tt(2191),
        t = new tt(2192),
        e = At(2190),
        s = yt(Tt.twig);
    for (let n = 0; n < 7; n++) {
        const a = n * 2.39996 + e() * .4,
            i = .25 + e() * .2,
            r = .8 + e() * .22,
            c = Math.cos(a),
            l = Math.sin(a),
            h = [c * i * .4, r * .5, l * i * .4],
            d = [c * i, r, l * i];
        o.add(st([
            [c * .01, -.01, l * .01], h, d
        ], [.022, .012, .004], 3), s, .6);
        for (const u of [.8, -.9]) {
            const f = u > 0 ? h : [h[0] + (d[0] - h[0]) * .44, h[1] + (d[1] - h[1]) * .44, h[2] + (d[2] - h[2]) * .44];
            o.add(st([f, [f[0] + Math.cos(a + u) * .18, f[1] + .2, f[2] + Math.sin(a + u) * .18]], [.007, .002], 3), s)
        }
        n < 4 && t.add(st([
            [0, -.01, 0], d
        ], [.02, .004], 3), s)
    }
    return {
        b: o,
        far: t
    }
}

function Tl() {
    const o = new tt(2201),
        t = new tt(2202),
        s = jt(0, 1, (a, i) => .5 + .3 * tn(a[1]) + .2 * Math.max(0, i[1]));
    return [
        [0, 0, 1, .1],
        [.13, .05, .74, .08],
        [-.12, .07, .66, .078],
        [.04, -.14, .55, .072],
        [-.08, -.1, .42, .064],
        [.17, -.09, .34, .058]
    ].forEach(([a, i, r, c], l) => {
        o.add(we([{
            y: -.02,
            r: c,
            wave: .8
        }, {
            y: r * .72,
            r: c,
            wave: .8
        }, {
            y: r * .92,
            r: c * .72,
            wave: .85
        }, {
            y: r,
            r: 0
        }], 6, 2203 + l, .05, [a, 0, i]), s, Ie, Pe), l < 3 && t.add(we([{
            y: -.02,
            r: c
        }, {
            y: r * .8,
            r: c
        }, {
            y: r,
            r: 0
        }], 4, 2210 + l, 0, [a, 0, i]), s)
    }), {
        b: o,
        far: t
    }
}
const Il = {
        spruce: al,
        fir: il,
        oak: rl,
        olive: cl,
        maple: ll,
        lollipop: hl,
        oval: ul,
        poplar: dl,
        cypress: fl,
        birch: pl,
        willow: gl,
        datePalm: yl,
        acacia: bl,
        deadTree: xl,
        deadfall: kl,
        sapling: vl,
        shrub: Al,
        agave: Sl,
        twigs: zl,
        cactus: Tl
    },
    $t = ["canopy", "layered", "columnar", "emergent", "palm", "oilPalm", "banana", "treeFern", "bamboo", "bush", "fruit", "mango", "golden", "snag", "spruce", "fir", "oak", "olive", "maple", "lollipop", "oval", "poplar", "cypress", "birch", "willow", "datePalm", "acacia", "deadTree", "deadfall", "sapling", "shrub", "agave", "twigs", "cactus"],
    ao = {
        canopy: {
            blades: !1,
            bend: 1,
            flutter: .5
        },
        layered: {
            blades: !1,
            bend: .8,
            flutter: .6
        },
        columnar: {
            blades: !1,
            bend: 1,
            flutter: .4
        },
        emergent: {
            blades: !1,
            bend: .6,
            flutter: .4
        },
        palm: {
            blades: !0,
            bend: 1.6,
            flutter: 1.6
        },
        oilPalm: {
            blades: !0,
            bend: .8,
            flutter: 1.4
        },
        banana: {
            blades: !0,
            bend: .8,
            flutter: 1.8
        },
        treeFern: {
            blades: !0,
            bend: .9,
            flutter: 1.2
        },
        bamboo: {
            blades: !1,
            bend: 2,
            flutter: 1.2
        },
        bush: {
            blades: !1,
            bend: .3,
            flutter: .5,
            small: !0
        },
        fruit: {
            blades: !1,
            bend: .6,
            flutter: .5
        },
        mango: {
            blades: !1,
            bend: .6,
            flutter: .4
        },
        golden: {
            blades: !1,
            bend: 1,
            flutter: .6
        },
        snag: {
            blades: !1,
            bend: .2,
            flutter: 0
        },
        spruce: {
            blades: !1,
            bend: .45,
            flutter: .15
        },
        fir: {
            blades: !1,
            bend: .45,
            flutter: .2
        },
        oak: {
            blades: !1,
            bend: .7,
            flutter: .5
        },
        olive: {
            blades: !1,
            bend: .55,
            flutter: .5
        },
        maple: {
            blades: !0,
            bend: .85,
            flutter: .8
        },
        lollipop: {
            blades: !1,
            bend: .8,
            flutter: .45
        },
        oval: {
            blades: !1,
            bend: .9,
            flutter: .5
        },
        poplar: {
            blades: !1,
            bend: 1.3,
            flutter: .8
        },
        cypress: {
            blades: !1,
            bend: .6,
            flutter: .2
        },
        birch: {
            blades: !1,
            bend: 1.25,
            flutter: .9
        },
        willow: {
            blades: !0,
            bend: .8,
            flutter: .7,
            swing: 1
        },
        datePalm: {
            blades: !0,
            bend: .6,
            flutter: 1.2
        },
        acacia: {
            blades: !1,
            bend: .45,
            flutter: .35
        },
        deadTree: {
            blades: !1,
            bend: .12,
            flutter: 0
        },
        deadfall: {
            blades: !1,
            bend: 0,
            flutter: 0,
            small: !0
        },
        sapling: {
            blades: !1,
            bend: 1.1,
            flutter: .7,
            small: !0
        },
        shrub: {
            blades: !1,
            bend: .25,
            flutter: .5,
            small: !0
        },
        agave: {
            blades: !0,
            bend: .04,
            flutter: .1,
            small: !0
        },
        twigs: {
            blades: !1,
            bend: .3,
            flutter: 0,
            small: !0
        },
        cactus: {
            blades: !1,
            bend: .03,
            flutter: 0,
            small: !0
        }
    },
    Yt = {
        canopy: bt([.42, .37, .31]),
        pale: bt([.62, .58, .52]),
        palm: bt([.55, .47, .37]),
        oilPalm: bt([.32, .25, .16]),
        stem: bt([.44, .5, .26]),
        fern: bt([.2, .15, .11]),
        culm: bt([.5, .56, .27]),
        fruit: bt([.38, .3, .22]),
        snag: bt([.6, .58, .54])
    },
    Pl = bt([.96, .56, .12]),
    Fl = bt([.5, .47, .2]),
    El = bt([.46, .38, .2]),
    jl = bt([.82, .7, .48]),
    Hl = [bt([.96, .76, .16]), bt([.98, .86, .3]), bt([.9, .62, .1])],
    Xe = (o, t, e = 1) => jt(o, t, (s, n) => .5 + .38 * Math.max(0, n[1]), e);

function jn(o, t, e, s, n, a = .85) {
    const i = s() * Math.PI * 2;
    return Array.from({
        length: o
    }, (r, c) => {
        const l = i + c / o * Math.PI * 2 + (s() - .5) * .5,
            h = t * (.85 + s() * .3);
        return {
            c: [Math.cos(l) * h, e + (s() - .5) * .06, Math.sin(l) * h],
            r: n(),
            squash: a,
            seed: Math.floor(s() * 1e9)
        }
    })
}

function ho(o, t, e, s, n, a) {
    for (const i of e) {
        const r = [i.c[0] * .9, i.c[1] - i.r * (i.squash ?? 1) * .22, i.c[2] * .9],
            c = [(t[0] + r[0]) * .5, t[1] + (r[1] - t[1]) * .7, (t[2] + r[2]) * .5];
        o.add(st([t, c, r], [s, s * .75, s * .5], n), a)
    }
}

function Cs(o, t, e, s, n, a = .45) {
    const i = Math.max(...t.map(h => h.c[1] + h.r * (h.squash ?? 1))),
        r = Math.min(...t.map(h => h.c[1] - h.r * (h.squash ?? 1) * .7)),
        c = [t.reduce((h, d) => h + d.c[0], 0) / t.length, (i + r) / 2, t.reduce((h, d) => h + d.c[2], 0) / t.length],
        l = lo(t, e, c, a);
    return o.add(l, n ?? jt(r, i, te(t)), s, s ? .055 : 0), {
        top: i,
        bottom: r
    }
}
const oi = (o, t = .8) => e => o * Math.sin(Math.PI * Math.min(1, e)) ** t + .002,
    ca = (o, t) => ni(o, oi(t, .7));

function Rl() {
    const o = new tt(11),
        t = new tt(12),
        e = At(101),
        s = [{
            c: [.01, .8, -.01],
            r: .17,
            squash: .85,
            seed: 3
        }, ...jn(5, .2, .68, e, () => .14 + e() * .03)],
        n = te(s),
        a = yt(Yt.canopy, n);
    return o.add(st([
        [0, -.02, 0],
        [.012, .3, 0],
        [0, .55, .01]
    ], [.032, .022, .016], 6), a), ho(o, [.005, .47, .005], s.slice(1, 4), .012, 4, a), Cs(o, s, 1, .22), t.add(Xt([0, .73, 0], .38, .5, 8, 5, .18), Xe(.62, .98)), {
        b: o,
        far: t
    }
}

function Ol() {
    const o = new tt(21),
        t = new tt(22),
        e = At(202),
        s = [...jn(3, .19, .44, e, () => .21 + e() * .02, .32), ...jn(2, .13, .64, e, () => .18 + e() * .02, .34), {
            c: [.02, .8, 0],
            r: .17,
            squash: .38,
            seed: 7
        }, {
            c: [0, .92, .01],
            r: .09,
            squash: .6,
            seed: 9
        }],
        n = te(s),
        a = yt(Yt.canopy, n);
    o.add(st([
        [0, -.02, 0],
        [.01, .45, 0],
        [0, .9, 0]
    ], [.03, .02, .01], 6), a);
    for (const i of s.slice(0, 5)) o.add(st([
        [0, i.c[1] - .04, 0],
        [i.c[0] * .7, i.c[1] - .02, i.c[2] * .7]
    ], [.01, .005], 3), a);
    return Cs(o, s.slice(0, 6), 1, .22), o.add(lo([s[6]], 0, s[6].c, .3), jt(.4, 1, () => 1)), t.add(Xt([0, .62, 0], .43, .6, 8, 2, .12), Xe(.5, .95)), {
        b: o,
        far: t
    }
}

function Ll() {
    const o = new tt(31),
        t = new tt(32),
        e = [{
            c: [0, .66, 0],
            r: .165,
            squash: 1.85,
            seed: 1
        }, {
            c: [.11, .52, .04],
            r: .1,
            squash: 1.1,
            seed: 2
        }, {
            c: [-.09, .6, .08],
            r: .1,
            squash: 1.1,
            seed: 3
        }, {
            c: [.02, .72, -.12],
            r: .09,
            squash: 1.1,
            seed: 4
        }, {
            c: [.08, .82, .06],
            r: .075,
            squash: 1.1,
            seed: 5
        }],
        s = te(e);
    return o.add(st([
        [0, -.02, 0],
        [.006, .25, 0],
        [0, .45, 0]
    ], [.026, .019, .014], 6), yt(Yt.canopy, s)), Cs(o, e, 1, .2, void 0, .6), t.add(Xt([0, .64, 0], .22, .72, 6, 8, .1), Xe(.5, 1)), {
        b: o,
        far: t
    }
}

function Nl() {
    const o = new tt(41),
        t = new tt(42),
        e = At(404),
        s = [{
            c: [0, .905, 0],
            r: .17,
            squash: .5,
            seed: 11
        }, ...jn(5, .27, .86, e, () => .155 + e() * .04, .5)],
        n = te(s),
        a = yt(Yt.pale, n),
        i = e() * 6;
    for (let r = 0; r < 5; r++) {
        const c = i + r / 5 * Math.PI * 2 + e() * .4;
        o.add(nl(c, .07 + e() * .03, .06 + e() * .03, .022), a)
    }
    return o.add(st([
        [0, -.02, 0],
        [.008, .4, 0],
        [0, .76, .005]
    ], [.026, .019, .015], 6), a), ho(o, [0, .72, 0], s.slice(1), .011, 3, a), Cs(o, s, 1, .2, void 0, .5), t.add(Xt([0, .87, 0], .46, .28, 8, 6, .2), Xe(.8, 1.05)), t.add(st([
        [0, -.02, 0],
        [0, .8, 0]
    ], [.022, .014], 3), yt(Yt.pale)), {
        b: o,
        far: t
    }
}

function ai(o, t, e, s, n, a) {
    const i = At(n),
        r = i() * 6;
    for (let c = 0; c < e; c++) {
        const l = r + c * 2.39996 + (i() - .5) * .3,
            h = (c + i() * .5) / e,
            d = s.rise[1] + (s.rise[0] - s.rise[1]) * h,
            u = s.bend[1] + (s.bend[0] - s.bend[1]) * h,
            f = s.length * (.85 + i() * .3),
            m = Ye(t, [Math.cos(l), d, Math.sin(l)], f, u, s.steps);
        o.add(En(m, oi(s.wide), s.fold, s.notch), a)
    }
}

function Cl() {
    const o = new tt(51),
        t = new tt(52),
        e = Array.from({
            length: 9
        }, (h, d) => {
            const u = d / 8;
            return [Math.sin(u * 1.25) * .17, u * .86 - .02, 0]
        }),
        s = e.map((h, d) => d === 0 ? .04 : .03 - d * .001),
        n = st(e, s, 6),
        a = He(Yt.palm);
    o.add(n, (h, d) => {
        const u = a(h, d),
            f = Math.round(h[1] * 8 * 2) % 2 ? .82 : 1,
            m = .7 + .3 * Math.min(1, h[1] / .2);
        return [u[0] * f * m, u[1] * f * m, u[2] * f * m, 0]
    });
    const i = e[8],
        r = h => .55 + .45 * Math.min(1, Math.max(0, (h[1] - i[1] + .2) / .3)),
        c = jt(i[1] - .3, i[1] + .08, h => r(h));
    ai(o, i, 11, {
        length: .52,
        rise: [-.05, .6],
        bend: [-.8, -.35],
        wide: .072,
        fold: .5,
        notch: .35,
        steps: 6
    }, 7, c);
    for (let h = 0; h < 4; h++) {
        const d = h * 1.7;
        o.add(Qs([i[0] + Math.cos(d) * .03, i[1] - .035, Math.sin(d) * .03], .019), He(Fl))
    }
    o.add(Qs([i[0], i[1] + .005, 0], .03), jt(i[1] - .1, i[1] + .05, () => .8)), t.add(st([e[0], e[4], e[8]], [.035, .028, .024], 3), He(Yt.palm));
    const l = At(9);
    for (let h = 0; h < 6; h++) {
        const d = h * 1.047 + l() * .4;
        t.add(ca(Ye(i, [Math.cos(d), .4, Math.sin(d)], .52, -.6, 2), .085), Xe(i[1] - .3, i[1] + .08))
    }
    return {
        b: o,
        far: t
    }
}

function Bl() {
    const o = new tt(61),
        t = new tt(62),
        e = [0, .5, 0],
        s = He(Yt.oilPalm);
    o.add(st([
        [0, -.02, 0],
        [0, .25, 0], e
    ], [.055, .05, .046], 7), yt(Yt.oilPalm));
    const n = At(66);
    for (let i = 0; i < 7; i++) {
        const r = i * 2.4,
            c = .1 + i / 7 * .38;
        o.add(Qs([Math.cos(r) * .05, c, Math.sin(r) * .05], .022 + n() * .01), s)
    }
    const a = jt(.3, .95, i => .6 + .4 * Math.min(1, Math.max(0, (i[1] - .4) / .4)));
    ai(o, [e[0], e[1] - .035, e[2]], 14, {
        length: .5,
        rise: [.5, 1.6],
        bend: [-1.3, -.5],
        wide: .05,
        fold: .4,
        notch: .45,
        steps: 5
    }, 13, a), t.add(st([
        [0, -.02, 0], e
    ], [.05, .045], 3), s);
    for (let i = 0; i < 7; i++) {
        const r = i * .9 + n() * .3,
            c = i % 2 === 0,
            l = Ye(e, [Math.cos(r), c ? 1.6 : .6, Math.sin(r)], .48, c ? -.6 : -1, 2);
        t.add(ca(l, .06), Xe(.3, .95))
    }
    return {
        b: o,
        far: t
    }
}

function ql() {
    const o = new tt(71),
        t = new tt(72),
        e = At(77),
        s = jt(.3, .95, a => .55 + .45 * Math.min(1, Math.max(0, (a[1] - .35) / .5)), 1.05);
    [
        [.04, 0, .02],
        [-.05, 0, .04],
        [.01, 0, -.06]
    ].forEach((a, i) => {
        const r = .42 + i * .06 + e() * .04,
            c = [a[0] * 2, r, a[2] * 2];
        o.add(st([
            [a[0], -.02, a[2]], c
        ], [.034, .026], 5), yt(Yt.stem));
        const l = e() * Math.PI * 2;
        for (let u = 0; u < 4; u++) {
            const f = l + u * 1.6 + e() * .5,
                m = Ye(c, [Math.cos(f), 1.5 - u * .25, Math.sin(f)], .46, -1.25 - u * .15, 6);
            o.add(En(m, p => p < .12 ? .008 : .095 * Math.sin(Math.PI * (p - .1) / .9) ** .45, .25, .22), s)
        }
        const h = e() * Math.PI * 2,
            d = Ye([c[0], c[1] - .06, c[2]], [Math.cos(h) * .3, -1, Math.sin(h) * .3], .2, .4, 3);
        o.add(En(d, oi(.035), .6, .3), He(El))
    }), t.add(st([
        [0, -.02, 0],
        [0, .48, 0]
    ], [.06, .04], 3), yt(Yt.stem));
    for (let a = 0; a < 6; a++) {
        const i = a * 1.047 + e() * .4,
            r = a % 2 === 0,
            c = Ye([0, .5, 0], [Math.cos(i), r ? 1.4 : .7, Math.sin(i)], .56, r ? -1.2 : -1.4, 2);
        t.add(ca(c, .1), Xe(.3, .95, 1.05))
    }
    return {
        b: o,
        far: t
    }
}

function Dl() {
    const o = new tt(81),
        t = new tt(82),
        e = [.02, .72, 0];
    o.add(st([
        [0, -.02, 0],
        [.025, .4, 0], e
    ], [.034, .026, .028], 5), yt(Yt.fern));
    const s = jt(.45, .95, a => .55 + .45 * Math.min(1, Math.max(0, (a[1] - .55) / .35)), 1.08);
    ai(o, e, 9, {
        length: .52,
        rise: [.35, 1.2],
        bend: [-1.5, -1],
        wide: .075,
        fold: .3,
        notch: .6,
        steps: 7
    }, 17, s), o.add(Qs([e[0], e[1] + .01, 0], .035), He(bt([.36, .28, .16]))), t.add(st([
        [0, -.02, 0], e
    ], [.03, .028], 3), yt(Yt.fern));
    const n = At(88);
    for (let a = 0; a < 7; a++) {
        const i = a * .9 + n() * .3;
        t.add(ca(Ye(e, [Math.cos(i), .6, Math.sin(i)], .5, -1.2, 2), .08), Xe(.45, .95, 1.08))
    }
    return {
        b: o,
        far: t
    }
}

function Ul() {
    const o = new tt(91),
        t = new tt(92),
        e = At(99),
        s = [],
        n = [];
    for (let r = 0; r < 7; r++) {
        const c = r * .9 + e() * .4,
            l = r === 0 ? .02 : .1 + e() * .1,
            h = [Math.cos(c) * .035, -.02, Math.sin(c) * .035],
            d = r === 0 ? 1 : .78 + e() * .2,
            u = Array.from({
                length: 4
            }, (f, m) => {
                const p = m / 3,
                    w = l * p + l * 1.2 * p * p;
                return [h[0] + Math.cos(c) * w * d, h[1] + d * p * (1 - .15 * p * p), h[2] + Math.sin(c) * w * d]
            });
        n.push(u);
        for (const f of [.58, .86]) {
            const m = Math.min(2, Math.floor(f * 3)),
                p = f * 3 - m,
                w = u[m].map((y, M) => y + (u[m + 1][M] - y) * p),
                g = .085 + e() * .02;
            s.push({
                c: [w[0] + Math.cos(c) * g * .35, w[1] - g * .2, w[2] + Math.sin(c) * g * .35],
                r: g,
                squash: 1.35,
                seed: Math.floor(e() * 1e9)
            })
        }
    }
    const a = te(s);
    for (const r of n) o.add(st(r, [.013, .012, .01, .007], 3), yt(Yt.culm, a));
    const i = Math.max(...s.map(r => r.c[1] + r.r * 1.35));
    return o.add(lo(s, 0, [0, .62, 0], .45, .3), jt(.3, i, a, 1.02), .25, .07), t.add(Xt([0, .6, 0], .46, .52, 6, 4, .22), Xe(.45, .98, 1.02)), {
        b: o,
        far: t
    }
}

function $l() {
    const o = new tt(101),
        t = new tt(102);
    return Cs(o, [{
        c: [0, .38, 0],
        r: .4,
        squash: .85,
        seed: 1
    }, {
        c: [.3, .15, .12],
        r: .3,
        squash: .85,
        seed: 2
    }, {
        c: [-.26, .14, -.18],
        r: .29,
        squash: .85,
        seed: 3
    }, {
        c: [.04, .12, -.32],
        r: .26,
        squash: .85,
        seed: 4
    }], 1, .22), t.add(Xt([0, .42, 0], .7, .8, 6, 5, .12), Xe(.2, .85)), {
        b: o,
        far: t
    }
}

function Gl() {
    const o = new tt(111),
        t = new tt(112),
        e = [{
            c: [0, .68, 0],
            r: .26,
            squash: .9,
            seed: 1
        }, {
            c: [.17, .52, .06],
            r: .2,
            squash: .9,
            seed: 2
        }, {
            c: [-.14, .52, .12],
            r: .2,
            squash: .9,
            seed: 3
        }, {
            c: [-.02, .5, -.18],
            r: .2,
            squash: .9,
            seed: 4
        }],
        s = te(e),
        n = yt(Yt.fruit, s);
    o.add(st([
        [0, -.02, 0],
        [.01, .2, 0],
        [0, .4, 0]
    ], [.034, .026, .02], 6), n), ho(o, [0, .3, 0], e.slice(1), .014, 4, n), Cs(o, e, 1, .22);
    const a = At(1111);
    for (let i = 0; i < 14; i++) {
        const r = e[i % e.length],
            c = a() * Math.PI * 2,
            l = a() * 1.1 - .45,
            h = Math.sqrt(1 - Math.min(1, l * l)),
            d = [Math.cos(c) * h, l, Math.sin(c) * h],
            u = ac(r, d, .22, .03);
        e.some(f => f !== r && Math.hypot(u[0] - f.c[0], u[1] - f.c[1], u[2] - f.c[2]) < f.r * .95) || o.add(Qs(u, .034), He(Pl))
    }
    return t.add(Xt([0, .62, 0], .41, .6, 8, 6), Xe(.4, .95)), {
        b: o,
        far: t
    }
}

function _l() {
    const o = new tt(121),
        t = new tt(122),
        e = At(1212),
        s = [{
            c: [0, .74, 0],
            r: .25,
            squash: .78,
            seed: 1
        }, ...jn(6, .28, .54, e, () => .2 + e() * .03, .78)],
        n = te(s),
        a = yt(Yt.fruit, n);
    return o.add(st([
        [0, -.02, 0],
        [.01, .16, 0],
        [0, .32, 0]
    ], [.045, .035, .026], 6), a), ho(o, [0, .26, 0], s.slice(1, 5), .018, 4, a), Cs(o, s, 1, .2, void 0, .55), t.add(Xt([0, .64, 0], .5, .56, 8, 7), Xe(.4, .95)), {
        b: o,
        far: t
    }
}

function Wl() {
    const o = new tt(131),
        t = new tt(132),
        e = At(1313),
        s = [{
            c: [0, .82, 0],
            r: .16,
            squash: .75,
            seed: 1
        }, ...jn(4, .24, .7, e, () => .14 + e() * .02, .7)],
        n = te(s),
        a = yt(Yt.canopy, n);
    o.add(st([
        [0, -.02, 0],
        [.01, .25, 0],
        [0, .48, 0]
    ], [.03, .022, .016], 6), a), ho(o, [0, .44, 0], s.slice(1), .012, 4, a);
    const i = jt(.5, .95, n),
        r = (c, l, h) => (d, u) => {
            const f = Math.min(1, Math.max(0, (d[1] - c) / (l - c))),
                m = Math.sin(d[0] * 47 + d[2] * 31) * Math.sin(d[1] * 39 - d[0] * 17);
            if (f * .8 + m * .12 + u[1] * .45 < .42) return i(d, u);
            const p = Hl[Math.abs(Math.floor(m * 7)) % 3],
                w = .55 + .45 * h(d, u);
            return [p[0] * w, p[1] * w, p[2] * w, 0]
        };
    return Cs(o, s, 1, .22, r(.55, .95, n)), t.add(Xt([0, .74, 0], .41, .42, 8, 3), r(.5, .95, (c, l) => .5 + .5 * Math.max(0, l[1]))), {
        b: o,
        far: t
    }
}

function Vl() {
    const o = new tt(141),
        t = new tt(142),
        e = yt(Yt.snag),
        s = [
            [0, -.02, 0],
            [.012, .35, 0],
            [-.01, .62, .008],
            [.015, .8, 0]
        ];
    o.add(st(s, [.034, .024, .018, .014], 6, !0), e);
    const n = At(1414),
        a = [];
    for (let i = 0; i < 3; i++) {
        const r = i * 2.1 + n(),
            c = .45 + i * .1,
            l = [0, c, 0],
            h = [Math.cos(r) * (.07 + n() * .07), c + .06 + n() * .06, Math.sin(r) * (.07 + n() * .07)];
        a.push([l, h]), o.add(st([l, h], [.01, .006], 4, !0), e)
    }
    for (const i of [.22, .3]) {
        const r = Qs([.026, i, .01], .022);
        for (let c = 1; c < r.p.length; c += 3) r.p[c] = i + (r.p[c] - i) * .3;
        o.add(r, He(jl))
    }
    t.add(st([s[0], s[2], s[3]], [.03, .02, .014], 3), e);
    for (const [i, r] of a.slice(0, 2)) t.add(st([i, r], [.012, .006], 3), e);
    return {
        b: o,
        far: t
    }
}
const Kl = {
        canopy: Rl,
        layered: Ol,
        columnar: Ll,
        emergent: Nl,
        palm: Cl,
        oilPalm: Bl,
        banana: ql,
        treeFern: Dl,
        bamboo: Ul,
        bush: $l,
        fruit: Gl,
        mango: _l,
        golden: Wl,
        snag: Vl,
        ...Il
    },
    Li = new Map;

function Yl(o) {
    let t = Li.get(o);
    if (!t) {
        const {
            b: e,
            far: s
        } = Kl[o](), n = 2 * e.reach();
        t = {
            near: e.build(1 / n),
            far: s.build(1 / n),
            across: n,
            triangles: [e.triangles, s.triangles]
        }, Li.set(o, t)
    }
    return t
}

function Ca(o, t) {
    const e = Yl(o);
    return (t ? e.far : e.near).clone()
}
const la = {
        coldFrom: 55,
        coldFull: 100,
        coldWander: 18,
        steepCold: .75,
        warmTo: 22,
        dryFrom: 2,
        dryFull: 8,
        dryRegions: .9,
        dryThins: .6,
        stands: .75,
        standSize: 220,
        edge: .5
    },
    Ue = (o, t, e) => {
        const s = Math.min(1, Math.max(0, (e - o) / (t - o || 1e-6)));
        return s * s * (3 - 2 * s)
    },
    Xl = o => Math.min(1, Math.max(0, o)),
    rc = (o, t, e) => o + (t - o) * e;

function Ba(o, t = {}, e = la) {
    const s = (Js(o.x / 260, o.z / 260, 71) - .5) * 2 * e.coldWander,
        n = Ue(e.coldFrom + s, e.coldFull + s, o.y),
        a = Ue(e.steepCold * .75, e.steepCold * 1.3, o.slope) * Ue(e.warmTo, e.coldFrom + s, o.y);
    t.cold = Math.max(n, a * .75), t.warm = (1 - Ue(e.warmTo * .6, e.warmTo * 1.6, o.y)) * (1 - t.cold), t.mid = Math.max(0, 1 - t.cold - t.warm), t.wet = Math.max(o.bank, o.shore, o.gully * .6, (1 - o.upland) * .4 * t.warm);
    const i = Ue(.48, .78, Js(o.x / 1100 + 3.1, o.z / 1100 + 7.7, 97)),
        r = Ue(e.dryFrom, e.dryFull, o.water);
    return t.dry = Xl((r * rc(1, i * 1.6, e.dryRegions) * (.6 + .4 * o.ridge) + o.mesa + o.bare * .6 + o.rock * .4) * (1 - Ue(.15, .55, t.wet)) * (1 - .8 * t.cold) * Ue(.2, .8, o.upland + o.mesa)), t.stony = Math.max(o.rock, o.bare * .6, o.mesa * .7, o.burnt, Ue(.9, 1.4, o.slope) * .7), t.edge = 1 - Ue(.12, Math.max(.15, e.edge), o.ground), t
}
const nt = Object.fromEntries($t.map((o, t) => [o, t])),
    Jl = new Set(["emergent", "golden", "snag", "deadTree", "deadfall"].map(o => nt[o])),
    Zl = new Set(["canopy", "layered", "columnar", "emergent", "mango", "golden", "oak", "maple", "fir", "olive"].map(o => nt[o]));

function Ql(o, t, e, s = Ba(o), n = la) {
    e.fill(0);
    const {
        cold: a,
        warm: i,
        mid: r,
        wet: c,
        dry: l,
        stony: h,
        edge: d
    } = s, u = o.shore * o.lake, f = o.shore * (1 - o.lake), m = 1 - o.upland, p = 1 - l, w = (i + .35 * r) * (1 - a) ** 2, g = (1 - a) * (o.bank ** 1.5 * 1.5 + u * 1.3) * (1 - .5 * l);
    if (t) e[nt.shrub] = .6 * (1 - .5 * l), e[nt.bush] = .3 * i, e[nt.sapling] = .4 * p * (1 - a * .5), e[nt.oak] = .25 * (r + i * o.upland) * (1 - l * .6), e[nt.birch] = (.08 + .3 * c) * (r + a * .5) * p, e[nt.poplar] = o.bank * (r + i * .5) * .5, e[nt.willow] = g * 1.1, e[nt.spruce] = a * .7, e[nt.palm] = i * (f * 1.4 + u * .2), e[nt.oilPalm] = i * .25 * o.bank, e[nt.banana] = i * (.5 * o.bank + .03), e[nt.treeFern] = i * .4 * o.gully, e[nt.bamboo] = i * (.4 * o.bank * o.gully + .08 * o.bank), e[nt.fruit] = .03 * i, e[nt.mango] = .025 * i, e[nt.golden] = .003 * i, e[nt.lollipop] = .04 * (1 - a) * p, e[nt.oval] = .03 * (1 - a) * p, e[nt.acacia] = l * (i + .4 * r) * 1.1, e[nt.olive] = l * (1 - a) * .45, e[nt.datePalm] = l * i * (.2 + o.shore + o.bank) * .8, e[nt.twigs] = l * .7 + h * .2, e[nt.agave] = l * (.12 + h * .9) * w, e[nt.cactus] = l * (.04 + h * .6) * w, e[nt.deadTree] = h * .15 + o.burnt * .5 + l * .03, e[nt.deadfall] = .03 + h * .1, e[nt.snag] = h * .06;
    else {
        e[nt.spruce] = a ** 1.3 * 1.1 * (1 - .5 * l), e[nt.fir] = a * .55 * (1 - .4 * c);
        const y = r + i * o.upland * .8;
        e[nt.oak] = y * .8 * (1 - .6 * c) * (1 - .5 * l), e[nt.maple] = y * .5 * (1 - c) * (1 - .6 * l) * (.4 + .6 * o.upland), e[nt.birch] = (r * (.06 + .7 * c) + a * (1 - a) * 1.5) * (1 - .7 * l), e[nt.poplar] = (r + i * .5) * o.bank * .7 * p, e[nt.willow] = g;
        const M = i * (.35 + .65 * m) * p;
        e[nt.canopy] = M * 1.1, e[nt.layered] = M * .32, e[nt.columnar] = M * .35 * (1 - .6 * o.bank), e[nt.emergent] = M * .035 * Ue(.6, .9, o.ground) * (1 - o.gully) * (1 - o.bank) * (1 - o.shore), e[nt.mango] = M * .03, e[nt.golden] = M * .0025, e[nt.palm] = i * (f * 1.6 + u * .3), e[nt.oilPalm] = i * (.5 * o.bank + .1 * o.shore + .01), e[nt.banana] = i * .14 * o.bank, e[nt.treeFern] = (i + r * .6) * (.7 * o.gully + .012) * p, e[nt.bamboo] = i * (.45 * o.bank * o.gully + .16 * o.bank + .04 * o.gully), e[nt.olive] = l * (1 - a) * (.5 + .5 * r) * .9, e[nt.acacia] = l * (i * 1.1 + r * .3), e[nt.datePalm] = l * i * (.15 + o.shore + o.bank) * .7, e[nt.deadTree] = h * .12 + o.burnt * .5 + o.upland * .006 * (1 - d), e[nt.snag] = M * .015 + h * .04, e[nt.deadfall] = (1 - d) * .006 + h * .03;
        for (const b of Zl) e[b] *= 1 - .7 * d;
        e[nt.sapling] = d * .55 * (1 - a * .6) * (1 - l * .5), e[nt.shrub] = d * .5 * (1 - .5 * l), e[nt.bush] = d * .3 * i + .1 * (1 - o.ground) * i, e[nt.twigs] = d * l * .6, e[nt.agave] = d * l * h * .6 * w
    }
    if (n.stands > 0) {
        const y = Math.max(20, n.standSize);
        for (let M = 0; M < e.length; M++) {
            if (e[M] <= 0 || Jl.has(M)) continue;
            const b = Js(o.x / y, o.z / y, 131 + M * 17),
                A = Ue(.3, .72, b);
            e[M] *= rc(1, .03 + 2 * A * A, n.stands)
        }
    }
    return e
}

function th(o, t, e = la) {
    return o.ground * (1 - e.dryThins * t.dry)
}
const wt = (o, t, e, s, n, a) => ({
        share: o,
        low: t,
        high: e,
        across: s,
        colour: n,
        vary: a
    }),
    vn = {
        canopy: wt(1, 17, 29, .8, "#3f6a2b", .8),
        layered: wt(1, 15, 26, .92, "#4b7530", .7),
        columnar: wt(1, 20, 32, .45, "#2f5b2c", .7),
        emergent: wt(1, 36, 50, .85, "#4d6c33", .6),
        palm: wt(1, 10, 18, 1.3, "#6c8c34", .5),
        oilPalm: wt(1, 7, 12, .85, "#4f7c2d", .5),
        banana: wt(1, 3.5, 6, .95, "#78a83c", .45),
        treeFern: wt(1, 4, 8, .95, "#4c8a3a", .5),
        bamboo: wt(1, 10, 17, .9, "#5f8a3a", .4),
        bush: wt(1, 2.2, 4.5, 1.35, "#4d6e27", .7),
        fruit: wt(1, 5, 9, .85, "#2f6127", .5),
        mango: wt(1, 9, 15, 1.05, "#2a5524", .5),
        golden: wt(1, 14, 22, .85, "#557a2e", .5),
        snag: wt(1, 14, 28, .25, "#8a8578", .3),
        spruce: wt(1, 14, 30, .5, "#2f5a2c", .5),
        fir: wt(1, 12, 24, .89, "#4a7531", .5),
        oak: wt(1, 10, 20, .83, "#45742c", .6),
        olive: wt(1, 7, 12, .88, "#808f70", .4),
        maple: wt(1, 9, 17, .78, "#6c862e", .55),
        lollipop: wt(1, 6, 11, .64, "#6a9636", .5),
        oval: wt(1, 7, 13, .43, "#3f6f2e", .5),
        poplar: wt(1, 15, 26, .3, "#668f37", .45),
        cypress: wt(1, 9, 18, .34, "#3b6a33", .4),
        birch: wt(1, 9, 18, .54, "#76a03c", .5),
        willow: wt(1, 8, 14, .81, "#74a042", .4),
        datePalm: wt(1, 9, 17, .8, "#809e52", .4),
        acacia: wt(1, 7, 13, 1.15, "#7b9140", .45),
        deadTree: wt(1, 7, 14, .61, "#8a7a68", .3),
        deadfall: wt(1, 2.4, 4, 1.26, "#8a7a68", .3),
        sapling: wt(1, 2.5, 5, .54, "#6c9739", .6),
        shrub: wt(1, 1.2, 2.6, 1.34, "#3e6a2a", .6),
        agave: wt(1, 1.2, 2.2, .95, "#5c8966", .4),
        twigs: wt(1, 1, 2.2, .84, "#8a7a68", .3),
        cactus: wt(1, 1.5, 4, .49, "#5a8a40", .4)
    },
    ls = {
        time: E(0),
        sway: E(1),
        swaySpeed: E(1),
        flutter: E(1),
        wind: E(new Kt(.8, .6)),
        leafLight: E(1),
        barkLight: E(1),
        roughness: E(.78),
        smallFade: E(new Kt(800, 1e3))
    },
    ii = {
        spacing: 9,
        density: .8,
        near: 420,
        smallReach: 1100,
        open: .6,
        lean: 1,
        thinShorter: .35,
        species: vn
    },
    eh = {
        canopy: "Canopy broadleaf",
        layered: "Tiered broadleaf",
        columnar: "Columnar broadleaf",
        emergent: "Emergent giant",
        palm: "Coconut palm",
        oilPalm: "Oil palm",
        banana: "Banana",
        treeFern: "Tree fern",
        bamboo: "Bamboo",
        bush: "Understorey shrub",
        fruit: "Fruit tree (citrus)",
        mango: "Mango / breadfruit",
        golden: "Golden flowering",
        snag: "Dead snag",
        spruce: "Spruce",
        fir: "Fir",
        oak: "Oak",
        olive: "Olive",
        maple: "Maple",
        lollipop: "Lollipop",
        oval: "Oval",
        poplar: "Poplar",
        cypress: "Cypress",
        birch: "Birch",
        willow: "Willow",
        datePalm: "Date palm",
        acacia: "Acacia",
        deadTree: "Dead tree",
        deadfall: "Deadfall",
        sapling: "Sapling",
        shrub: "Shrub",
        agave: "Agave",
        twigs: "Dry twigs",
        cactus: "Cactus"
    };

function nf(o, {
    refresh: t
}, e = "look") {
    const s = ii;
    o.section(e, "Forest").bind(s, "density", {
        range: {
            min: 0,
            max: 1.5,
            step: .01
        },
        doc: "How much of the planet’s canopy stands as forest",
        change: t
    }).bind(s, "spacing", {
        label: "spacing (m)",
        range: {
            min: 5,
            max: 20,
            step: .5
        },
        doc: "Metres between the points trees may stand on (fewer, bigger gaps)",
        change: t
    }).bind(s, "open", {
        label: "in the open",
        range: {
            min: 0,
            max: 4,
            step: .05
        },
        doc: "How often scrub and lone trees stand outside the woods",
        change: t
    }).bind(s, "lean", {
        label: "palms lean",
        range: {
            min: 0,
            max: 3,
            step: .05
        },
        doc: "How far palms lean out over water and down slopes",
        change: t
    }).bind(s, "thinShorter", {
        label: "thin, shorter",
        range: {
            min: 0,
            max: 1,
            step: .01
        },
        doc: "How much shorter trees are where the forest thins",
        change: t
    }).bind(s, "near", {
        label: "whole within (m)",
        range: {
            min: 100,
            max: 1500,
            step: 10
        },
        doc: "Trees nearer the camera than this are drawn whole, the rest as a few triangles"
    }).bind(s, "smallReach", {
        label: "small within (m)",
        range: {
            min: 300,
            max: 5e3,
            step: 10
        },
        doc: "Shrubs, saplings, agave, cactus and the like shrink away past this far from the camera, and aren’t drawn beyond it"
    });
    const n = la;
    o.section(e, "Where each grows").bind(n, "coldFrom", {
        label: "conifers from (m)",
        range: {
            min: 0,
            max: 300,
            step: 1
        },
        doc: "How high (m over the sea) the conifers begin: spruce and fir, birches where they come in",
        change: t
    }).bind(n, "coldFull", {
        label: "conifers all (m)",
        range: {
            min: 1,
            max: 400,
            step: 1
        },
        doc: "How high the forest is all conifers",
        change: t
    }).bind(n, "coldWander", {
        label: "conifer line wanders (m)",
        range: {
            min: 0,
            max: 80,
            step: 1
        },
        doc: "How far the conifers’ line wanders up and down the hills",
        change: t
    }).bind(n, "steepCold", {
        label: "steep as high",
        range: {
            min: .1,
            max: 2,
            step: .01
        },
        doc: "How steep (rise over run) an upper slope is to grow conifers, whatever its height",
        change: t
    }).bind(n, "warmTo", {
        label: "lowland to (m)",
        range: {
            min: 0,
            max: 150,
            step: 1
        },
        doc: "Under this height, the warm lowland: palms, bananas, bamboo, the rainforest’s own broadleaves",
        change: t
    }).bind(n, "dryFrom", {
        label: "dry from (acres)",
        range: {
            min: 0,
            max: 16,
            step: .1
        },
        doc: "How far from any water the ground starts to be dry (olives, acacias, agave, cactus)",
        change: t
    }).bind(n, "dryFull", {
        label: "dry at (acres)",
        range: {
            min: .1,
            max: 24,
            step: .1
        },
        doc: "How far from water the ground’s as dry as it gets",
        change: t
    }).bind(n, "dryRegions", {
        label: "dry in regions",
        range: {
            min: 0,
            max: 1,
            step: .01
        },
        doc: "How much the dry ground’s in regions of its own (0: wherever it’s far from water)",
        change: t
    }).bind(n, "dryThins", {
        label: "dry thins woods",
        range: {
            min: 0,
            max: 1,
            step: .01
        },
        doc: "How much dry ground thins the forest to an open wood",
        change: t
    }).bind(n, "stands", {
        label: "in stands",
        range: {
            min: 0,
            max: 1,
            step: .01
        },
        doc: "How much each kind grows in stands of its own (0: all mixed at random)",
        change: t
    }).bind(n, "standSize", {
        label: "stand size (m)",
        range: {
            min: 20,
            max: 800,
            step: 5
        },
        doc: "How big a stand of one kind is, give or take",
        change: t
    }).bind(n, "edge", {
        label: "edge reach",
        range: {
            min: .15,
            max: 1,
            step: .01
        },
        doc: "How far into a wood its edge reaches (of its density), where saplings and shrubs grow and the trees are shorter",
        change: t
    });
    const a = ls;
    o.section(e, "Trees’ look").uniform(a.sway, "sway", {
        min: 0,
        max: 4,
        step: .01
    }, {
        doc: "How far trunks bend in the wind"
    }).uniform(a.swaySpeed, "wind speed", {
        min: 0,
        max: 4,
        step: .01
    }, {
        doc: "How fast the wind comes and goes"
    }).uniform(a.flutter, "flutter", {
        min: 0,
        max: 4,
        step: .01
    }, {
        doc: "How much leaves and fronds flutter at the crown’s edge"
    }).uniform(a.leafLight, "leaves", {
        min: .3,
        max: 2,
        step: .01
    }, {
        doc: "Leaves’ brightness"
    }).uniform(a.barkLight, "bark", {
        min: .3,
        max: 2,
        step: .01
    }, {
        doc: "Bark’s, fruit’s and flowers’ brightness"
    }).uniform(a.roughness, "roughness", {
        min: .2,
        max: 1,
        step: .01
    }, {
        doc: "How dull the leaves are (lower is glossier)"
    });
    for (const i of $t) {
        const r = s.species[i];
        o.section(e, eh[i]).bind(r, "share", {
            range: {
                min: 0,
                max: 5,
                step: .05
            },
            doc: "How often it’s chosen where it grows (0: never)",
            change: t
        }).bind(r, "low", {
            label: "shortest (m)",
            range: {
                min: .5,
                max: 70,
                step: .1
            },
            doc: "Its shortest height",
            change: t
        }).bind(r, "high", {
            label: "tallest (m)",
            range: {
                min: .5,
                max: 70,
                step: .1
            },
            doc: "Its tallest height",
            change: t
        }).bind(r, "across", {
            label: "crown across",
            range: {
                min: .1,
                max: 3,
                step: .01
            },
            doc: "Its crown’s width, as a share of its height",
            change: t
        }).bind(r, "colour", {
            doc: "Its leaves’ colour (#rrggbb), before each tree’s own",
            change: t
        }).bind(r, "vary", {
            label: "colours vary",
            range: {
                min: 0,
                max: 1,
                step: .01
            },
            doc: "How far each tree’s colour strays from it",
            change: t
        })
    }
}
const Ni = Zr.map(o => o / Qa),
    sh = Qr / ti,
    Ci = [512, 256],
    nh = 2.1,
    fa = new Wt(.16, .17, .09),
    ma = (o, t, e) => {
        const s = Math.min(1, Math.max(0, (e - o) / (t - o)));
        return s * s * (3 - 2 * s)
    };

function oh(o, t) {
    const e = (o - 6) / 12 * Math.PI;
    return Math.sin(e) / Math.hypot(1, t)
}
class ah {
    constructor(t, e) {
        x(this, "air");
        x(this, "settings", {
            backdrop: "plain",
            plain: "#000000",
            sunShown: !0,
            sun: 3.4,
            moon: .08,
            sky: 1,
            bounce: 1,
            lean: .35,
            turn: 0,
            adapt: .7,
            lift: 12,
            duskFill: 2
        });
        x(this, "uniforms", {
            airAmount: E(.45),
            groundKm: E(.9),
            lowHaze: E(1.4),
            lowHazeHeight: E(260),
            fill: E(1),
            deckTop: E(-880),
            deckDepth: E(420),
            deckSize: E(2300),
            deckCover: E(.82),
            deckAir: E(3),
            deckDrift: E(6),
            deckShade: E(.75),
            boardShadow: E(.8),
            stars: E(1),
            exposure: E(1)
        });
        x(this, "exposureNow", E(1));
        x(this, "units", E(.34));
        x(this, "sunAir", E(new _(8, 8, 8)));
        x(this, "skyRound", E(new _(1, 1, 1)));
        x(this, "sunLight", E(new _(3, 3, 3)));
        x(this, "skyUp", E(new _(.3, .4, .6)));
        x(this, "land", E(new _(.05, .05, .03)));
        x(this, "boardSize", E(4800));
        x(this, "boardBase", E(-70));
        x(this, "drift", E(new Kt));
        x(this, "toSun", new _(.5, .5, .2).normalize());
        x(this, "night", 0);
        x(this, "sunUp", .5);
        x(this, "autoExposure", 1);
        x(this, "shade", null);
        x(this, "environment");
        x(this, "fog");
        x(this, "background");
        x(this, "renderer");
        x(this, "scene");
        x(this, "panorama");
        x(this, "panoramaNode");
        x(this, "quad");
        x(this, "pmrem");
        x(this, "envTarget", null);
        x(this, "noise", P0());
        x(this, "noiseNode", t0(this.noise));
        x(this, "plainColour", E(new Wt("#000000")));
        x(this, "nightU", E(0));
        x(this, "disposed", !1);
        x(this, "stale", !0);
        x(this, "discShown", E(1));
        this.renderer = t, this.scene = e, this.air = new z0({
            altitude: .9,
            sun: 10,
            rayleigh: 1,
            haze: 1,
            ozone: 1.6
        }), this.air.cirrus.value = .35, this.noiseNode.mergeable = !1, F0(a => {
            if (this.disposed) {
                a.dispose();
                return
            }
            this.noise.dispose(), this.noise = a, this.noiseNode.value = a
        }), this.panorama = new Ya(Ci[0], Ci[1], {
            type: Hs,
            depthBuffer: !1
        });
        const s = this.panorama.texture;
        s.mapping = e0, s.minFilter = ye, s.magFilter = ye, s.generateMipmaps = !1, this.panoramaNode = Gt(s);
        const n = new so;
        n.colorNode = this.panoramaAt(s0(kt(ws().x, F(1).sub(ws().y)))), this.quad = new Vr(n), this.pmrem = new n0(t), this.environment = this.makeEnvironment(), this.fog = Ve(() => {
            const {
                through: a,
                light: i
            } = this.aerial(Wo, _e);
            return Mt(gi.rgb.mul(a).add(i), gi.a)
        })(), this.background = this.backdrop(), e.backgroundNode = this.background, e.fogNode = this.fog, e.environment = this.environment, e.environmentIntensity = 1
    }
    get panoramaTarget() {
        return this.panorama
    }
    get environmentIntensity() {
        return this.scene.environmentIntensity
    }
    setFog(t) {
        this.scene.fogNode = t ? this.fog : null
    }
    makeEnvironment() {
        return this.drawPanorama(), this.envTarget = this.pmrem.fromEquirectangular(this.panorama.texture, this.envTarget), this.envTarget.texture
    }
    drawPanorama() {
        const t = this.renderer,
            e = t.getRenderTarget();
        t.setRenderTarget(this.panorama), this.quad.render(t), t.setRenderTarget(e)
    }
    sunAt(t, e = new _) {
        const s = (t - 6) / 12 * Math.PI,
            n = this.settings.lean,
            a = 1 / Math.hypot(1, n);
        e.set(-Math.cos(s), Math.sin(s) * a, Math.sin(s) * n * a);
        const i = this.settings.turn * Math.PI / 180,
            r = e.x * Math.cos(i) - e.z * Math.sin(i),
            c = e.x * Math.sin(i) + e.z * Math.cos(i);
        return e.set(r, e.y, c).normalize()
    }
    moonAt(t, e = new _) {
        return this.sunAt(t + 12, e)
    }
    setHour(t, e, s) {
        const n = this.settings,
            a = this.air,
            i = this.sunAt(t),
            r = oh(t, n.lean);
        this.sunUp = r;
        const c = 1 - ma(-.16, -.08, r);
        this.night = c;
        const l = c > .5;
        l && this.moonAt(t, i), this.toSun.copy(i);
        const h = .004,
            d = i.clone();
        let u = 1;
        if (!l && r < h) {
            const S = Math.hypot(i.x, i.z) || 1,
                I = Math.sqrt(1 - h * h) / S;
            d.set(i.x * I, h, i.z * I), u = Math.exp((r - h) * 14)
        }
        a.sun.value.copy(d), a.night.value = l ? 1 : Math.min(1, Math.max(0, -r / .1)) * .45, this.nightU.value = a.night.value, this.units.value = n.sun / a.strength.value * u;
        const f = this.units.value,
            m = a.sunLight(new Wt);
        l ? m.multiplyScalar(n.moon) : m.multiplyScalar(ma(-.025, .02, r)), this.sunAir.value.set(m.r, m.g, m.b);
        const {
            up: p,
            round: w
        } = a.ambient();
        this.skyRound.value.set(w.r, w.g, w.b);
        const g = m.clone().multiplyScalar(f);
        this.sunLight.value.set(g.r, g.g, g.b);
        const y = p.clone().multiplyScalar(f * n.sky);
        this.skyUp.value.set(y.r, y.g, y.b);
        const M = g.clone().multiplyScalar(Math.max(i.y, 0)).add(y.clone().multiplyScalar(Math.PI)),
            b = new Wt(fa.r * M.r, fa.g * M.g, fa.b * M.b).multiplyScalar(n.bounce / Math.PI);
        this.land.value.set(b.r, b.g, b.b), this.plainColour.value.set(n.plain).multiplyScalar(Math.max(.04, Math.min(1, w.g * f / .5)));
        const A = S => .2126 * S.r + .7152 * S.g + .0722 * S.b,
            v = A(g) * Math.max(i.y, 0) + A(y) * Math.PI,
            k = Math.pow(nh / Math.max(v, 1e-4), n.adapt);
        this.autoExposure = Math.min(n.lift, Math.max(.75, k)), this.exposureNow.value = this.uniforms.exposure.value * this.autoExposure;
        const z = ma(.06, -.06, r) * (l ? .5 : 1);
        return this.scene.environmentIntensity = n.sky * (1 + n.duskFill * z), e && (e.color.copy(g), e.intensity = 1), s && (s.color.copy(y).multiplyScalar(Math.PI), s.groundColor.copy(b).multiplyScalar(Math.PI), s.intensity = 0), this.stale = !0, c
    }
    update(t) {
        this.exposureNow.value = this.uniforms.exposure.value * this.autoExposure, this.drift.value.x += this.uniforms.deckDrift.value * t * .8, this.drift.value.y += this.uniforms.deckDrift.value * t * .6, this.stale && (this.stale = !1, this.makeEnvironment())
    }
    refresh() {
        this.stale = !0
    }
    redo() {
        this.background = this.backdrop(), this.scene.backgroundNode = this.background
    }
    fit(t, e) {
        this.boardSize.value = t, this.boardBase.value = e
    }
    meanDensity(t, e, s) {
        const n = e.sub(t),
            a = Ft(t.div(s).negate()),
            i = Ft(e.div(s).negate()),
            r = is(n).lessThan(s.mul(.001)),
            c = et(r, s, n);
        return et(r, Ft(t.add(e).mul(.5).div(s).negate()), a.sub(i).mul(s).div(c))
    }
    aerial(t, e, s = F(1)) {
        const n = this.uniforms,
            a = this.air,
            i = e.sub(t),
            r = ce(i),
            c = r.mul(.001).mul(n.airAmount).mul(s),
            l = n.groundKm.add(t.y.mul(.001)),
            h = n.groundKm.add(e.y.mul(.001)),
            d = c.mul(this.meanDensity(l, h, F(Qa))),
            u = c.mul(this.meanDensity(l, h, F(ti))),
            f = c.mul(this.meanDensity(W(t.y, 0), W(e.y, 0), n.lowHazeHeight)),
            m = U(...Ni).mul(a.rayleigh).mul(d),
            p = u.mul(a.haze).add(f.mul(n.lowHaze)).mul(sh),
            w = U(...La).mul(a.ozone.mul(Ni[1]).mul(a.rayleigh)),
            g = m.add(w.mul(d)).add(p.mul(Do)),
            y = Ft(g.negate()),
            M = i.div(W(r, .001)),
            b = pe(M, a.sun),
            A = F(3 / (16 * Math.PI)).mul(b.mul(b).add(1)),
            v = a.forward,
            k = v.mul(v),
            z = F(3 / (8 * Math.PI)).mul(F(1).sub(k)).mul(b.mul(b).add(1)).div(k.add(2).mul(Rs(W(k.add(1).sub(v.mul(b).mul(2)), 1e-4), 1.5))),
            S = this.sunAir.mul(Math.PI).mul(m.mul(A).add(p.mul(z))),
            I = this.skyRound.mul(n.fill).mul(m.add(p)),
            T = S.add(I).div(W(g, U(1e-5))).mul(F(1).sub(y)).mul(this.units);
        return {
            through: y,
            light: T
        }
    }
    panoramaAt(t) {
        const e = this.air.skyAt(t, !1).mul(this.units),
            s = R(0, -.12, t.y);
        return Mt(N(e, this.land, s), 1)
    }
    skyAt(t) {
        const e = Nt(U(t.x, W(t.y, .012), t.z));
        return this.panoramaNode.sample(o0(e)).level(F(0)).rgb
    }
    disc(t) {
        const e = this.air,
            s = a0(le(pe(t, e.sun), -1, 1)),
            n = e.discSize,
            a = ft(s.div(n), 1),
            i = N(.55, 1, i0(F(1).sub(a.mul(a)))),
            r = F(1).sub(R(n.mul(.92), n.mul(1.08), s)),
            c = W(s.sub(n), 0).div(n),
            l = Ft(c.mul(-.9)).mul(.3).add(Ft(c.mul(-.18)).mul(.04)).mul(N(1, .25, this.nightU));
        return this.sunAir.mul(r.mul(i).mul(e.discBright).add(l)).mul(this.units).mul(this.discShown).mul(R(-.02, .01, t.y))
    }
    overHorizon(t) {
        const e = this.air.stars(t).mul(this.units).mul(this.uniforms.stars).mul(R(0, .06, t.y));
        return this.skyAt(t).add(this.disc(t)).add(e)
    }
    backdrop() {
        const t = Nt(r0);
        switch (this.settings.backdrop) {
            case "plain":
                return this.settings.sunShown ? Ve(() => {
                    const e = this.air.stars(t).mul(this.units).mul(this.uniforms.stars).mul(this.nightU).mul(R(0, .06, t.y));
                    return Mt(this.plainColour.add(this.disc(t)).add(e), 1)
                })() : Mt(this.plainColour, 1);
            case "sky":
                return Ve(() => {
                    const e = N(1, .72, R(0, -.7, t.y)),
                        s = this.skyAt(t).mul(e),
                        n = et(t.y.greaterThan(0), this.overHorizon(t), s);
                    return Mt(n, 1)
                })();
            default:
                return Ve(() => Mt(this.cloudSea(Wo, t), 1))()
        }
    }
    read(t) {
        return this.noiseNode.sample(t).level(F(0))
    }
    heapsAt(t) {
        const e = this.uniforms,
            s = t.add(this.drift).div(e.deckSize),
            n = this.read(U(s.mul(.29), .13)).r.mul(.6).add(this.read(U(s.mul(.113).add(.37), .71)).r.mul(.4)),
            a = this.read(U(s, .61)),
            i = F(1).sub(a.g.mul(.7).add(a.b.mul(.3))),
            r = this.read(U(s.mul(2.7).add(.21), .43)).r,
            c = n.mul(.5).add(i.mul(.26)).add(r.mul(.12)).add(a.r.mul(.12)),
            l = le(c.sub(.3).div(.36), 0, 1),
            h = e.deckCover;
        return le(l.sub(F(1).sub(h)).div(W(h, .01)), 0, 1)
    }
    deckAt(t) {
        const e = this.uniforms;
        return e.deckTop.sub(e.deckDepth.mul(F(1).sub(this.heapsAt(t))))
    }
    cloudSea(t, e) {
        const s = this.uniforms,
            n = U(0).toVar(),
            a = e.y.lessThan(-.004),
            i = this.overHorizon(e);
        n.assign(i);
        const r = ft(e.y, -.004),
            c = s.deckTop.sub(t.y).div(r),
            l = s.deckTop.sub(s.deckDepth).sub(t.y).div(r),
            h = ft(l.sub(c), s.deckSize.mul(2.5)),
            d = c.toVar(),
            u = c.toVar(),
            f = F(1).toVar(),
            m = 6;
        for (let ot = 1; ot <= m; ot++) {
            const lt = c.add(h.mul(ot / m)),
                xt = t.add(e.mul(lt)),
                pt = xt.y.sub(this.deckAt(xt.xz)),
                Ht = pt.lessThan(0).and(f.greaterThanEqual(0)),
                gt = u.add(lt.sub(u).mul(f.div(W(f.sub(pt), .001))));
            d.assign(et(Ht, gt, d)), f.assign(et(f.greaterThanEqual(0), pt, f)), u.assign(lt)
        }
        d.assign(et(f.greaterThanEqual(0), c.add(h), d));
        const p = t.add(e.mul(d)),
            w = this.heapsAt(p.xz),
            g = s.deckSize.mul(.05),
            y = this.heapsAt(p.xz.add(kt(g, 0))),
            M = this.heapsAt(p.xz.add(kt(0, g))),
            b = Nt(U(w.sub(y).mul(s.deckDepth).div(g), 1, w.sub(M).mul(s.deckDepth).div(g))),
            A = this.air.sun,
            v = W(A.y, .02);
        let k = F(0);
        for (const ot of [.04, .12, .3]) {
            const lt = p.add(A.mul(s.deckSize.mul(ot)));
            k = k.add(W(this.deckAt(lt.xz).sub(lt.y), 0).div(s.deckDepth))
        }
        const z = Ft(k.mul(-4).mul(s.deckShade)),
            S = this.boardSize,
            I = this.boardBase.mul(.5),
            T = p.xz.add(A.xz.mul(I.sub(p.y).div(v))),
            P = S.mul(.012),
            j = (ot, lt) => R(lt.negate(), lt, ot.x).mul(R(lt.negate(), lt, S.sub(ot.x))).mul(R(lt.negate(), lt, ot.y)).mul(R(lt.negate(), lt, S.sub(ot.y))),
            H = F(1).sub(j(T, P).mul(s.boardShadow).mul(R(0, .06, A.y))),
            L = this.shade ? this.shade(p) : F(1),
            C = this.boardBase.sub(p.y),
            q = j(p.xz, C.mul(.8)).mul(.55),
            O = N(1 - .55, 1, w).mul(F(1).sub(q)).mul(N(.75, 1, b.y)),
            D = pe(b, A).mul(.8).add(.2).max(0),
            B = pe(e, A).max(0),
            $ = Rs(B, 8).mul(F(1).sub(w).mul(.6).add(.4)),
            G = .9 / Math.PI,
            V = this.sunLight.mul(D.add($.mul(1.5))).mul(z).mul(H).mul(L),
            J = this.skyUp.mul(Math.PI).mul(O),
            Q = V.add(J).mul(G),
            {
                through: Y,
                light: ct
            } = this.aerial(t, p, s.deckAir),
            it = Q.mul(Y).add(ct),
            Z = R(45e3, 14e4, d),
            mt = N(it, this.skyAt(e), Z);
        return n.assign(et(a, N(mt, i, R(-.03, -.004, e.y)), i)), n
    }
    dispose() {
        var t;
        this.disposed = !0, this.noise.dispose(), this.panorama.dispose(), (t = this.envTarget) == null || t.dispose(), this.pmrem.dispose(), this.quad.material.dispose(), this.air.dispose()
    }
}

function ih(o, t, e) {
    const s = t.air,
        n = t.uniforms,
        a = () => {
            t.refresh(), e()
        };
    o.section("sky", "Backdrop", !0).bind(t.settings, "backdrop", {
        label: "backdrop",
        doc: "What’s round the board: clouds (a sea of cloud far below), sky, or plain.",
        change: () => t.redo()
    }).bind(t.settings, "sunShown", {
        label: "sun in the black",
        doc: "The sun’s disc in the plain backdrop (the moon’s by night), and the stars by night.",
        change: () => t.redo()
    }).bind(t.settings, "plain", {
        label: "plain colour",
        doc: "The plain backdrop’s colour.",
        change: e
    }).uniform(n.deckTop, "cloud sea top", {
        min: -4e3,
        max: -300,
        step: 10
    }, {
        doc: "How far under the board’s sea level the sea of cloud’s tops are (m)."
    }).uniform(n.deckDepth, "cloud sea heaps", {
        min: 0,
        max: 1200,
        step: 10
    }, {
        doc: "How deep the sea of cloud’s heaps go (m)."
    }).uniform(n.deckSize, "cloud sea size", {
        min: 300,
        max: 6e3,
        step: 10
    }, {
        doc: "How big the sea of cloud’s heaps are across (m)."
    }).uniform(n.deckCover, "cloud sea cover", {
        min: 0,
        max: 1,
        step: .01
    }, {
        doc: "How much of the sea below is cloud (0: none, 1: all)."
    }).uniform(n.deckAir, "cloud sea air", {
        min: 0,
        max: 10,
        step: .05
    }, {
        doc: "The air down to the sea of cloud, × the air on the board."
    }).uniform(n.deckDrift, "cloud sea drift", {
        min: 0,
        max: 60,
        step: .5
    }, {
        doc: "How fast the sea of cloud drifts (m/s)."
    }).uniform(n.deckShade, "cloud sea shade", {
        min: 0,
        max: 1,
        step: .01
    }, {
        doc: "How deep the shade between the sea of cloud’s heaps is."
    }).uniform(n.boardShadow, "board shadow", {
        min: 0,
        max: 1,
        step: .01
    }, {
        doc: "How dark the board’s shadow on the sea of cloud is."
    }).uniform(n.stars, "stars", {
        min: 0,
        max: 4,
        step: .05
    }, {
        doc: "How bright the stars are by night."
    }), o.section("sky", "Air", !0).uniform(s.rayleigh, "rayleigh", {
        min: 0,
        max: 4,
        step: .01
    }, {
        doc: "The air’s Rayleigh scattering (the sky’s blue), × Earth’s.",
        change: a
    }).uniform(s.haze, "haze", {
        min: 0,
        max: 8,
        step: .01
    }, {
        doc: "The air’s haze (Mie scattering), × Earth’s.",
        change: a
    }).uniform(s.ozone, "ozone", {
        min: 0,
        max: 5,
        step: .01
    }, {
        doc: "Ozone, × Earth’s: takes the orange out of the sky overhead at dusk.",
        change: a
    }).uniform(s.forward, "haze forward", {
        min: 0,
        max: .95,
        step: .01
    }, {
        doc: "How much the haze scatters forward (Mie g): the glow round the sun.",
        change: a
    }).uniform(s.altitude, "eye altitude", {
        min: 0,
        max: 10,
        step: .05
    }, {
        doc: "How high in the air (km) the sky and the light are seen from.",
        change: a
    }).uniform(s.cirrus, "high cloud", {
        min: 0,
        max: 1,
        step: .01
    }, {
        doc: "How much high cirrus there is in the sky.",
        change: a
    }).uniform(s.discSize, "sun size", {
        min: .002,
        max: .05,
        step: .001
    }, {
        doc: "The sun’s disc (half its width across the sky, radians)."
    }).uniform(n.airAmount, "air amount", {
        min: 0,
        max: 8,
        step: .05
    }, {
        doc: "The air between things on the board, × the real air as far as they are."
    }).uniform(n.groundKm, "board altitude", {
        min: 0,
        max: 5,
        step: .05
    }, {
        doc: "How high the board stands over the sea (km): the air’s thinner higher."
    }).uniform(n.lowHaze, "low haze", {
        min: 0,
        max: 20,
        step: .1
    }, {
        doc: "A haze lying low over the board, in its valleys, × Earth’s haze."
    }).uniform(n.lowHazeHeight, "low haze height", {
        min: 20,
        max: 2e3,
        step: 10
    }, {
        doc: "How high the low haze reaches (m, its scale height)."
    }).uniform(n.fill, "sky in haze", {
        min: 0,
        max: 3,
        step: .05
    }, {
        doc: "The sky’s own light in the haze (light scattered more than once), × the sun’s."
    }), o.section("sky", "Light", !0).bind(t.settings, "sun", {
        label: "sun",
        range: {
            min: 0,
            max: 10,
            step: .05
        },
        doc: "The sun’s light on the board at its brightest (three’s intensity).",
        change: a
    }).bind(t.settings, "moon", {
        label: "moon",
        range: {
            min: 0,
            max: 1,
            step: .01
        },
        doc: "The moon’s light by night, as a share of the sun’s.",
        change: a
    }).bind(t.settings, "sky", {
        label: "sky light",
        range: {
            min: 0,
            max: 3,
            step: .01
        },
        doc: "The sky’s light on the board, × the air’s own.",
        change: a
    }).bind(t.settings, "bounce", {
        label: "land light",
        range: {
            min: 0,
            max: 3,
            step: .01
        },
        doc: "The light up off the land onto what faces down.",
        change: a
    }).bind(t.settings, "lean", {
        label: "sun lean",
        range: {
            min: -6,
            max: 6,
            step: .01
        },
        doc: "How far north the sun’s ring is tipped (atan of it: 0 overhead at noon, 1 45° high, 3 a low winter sun). The day arc’s horizon gates tip it too.",
        change: e
    }).bind(t.settings, "turn", {
        label: "sun turn",
        range: {
            min: -180,
            max: 180,
            step: 1
        },
        doc: "Which way the sun rises: its east-to-west way turned (degrees).",
        change: e
    }).uniform(n.exposure, "exposure", {
        min: .1,
        max: 4,
        step: .01
    }, {
        doc: "The picture’s exposure."
    }).bind(t.settings, "adapt", {
        label: "adapt",
        range: {
            min: 0,
            max: 1,
            step: .01
        },
        doc: "How much the exposure follows the light (dusk and night lifted towards the day’s).",
        change: e
    }).bind(t.settings, "duskFill", {
        label: "dusk fill",
        range: {
            min: 0,
            max: 8,
            step: .05
        },
        doc: "More of the sky’s light on the board at dusk (and half as much by night).",
        change: e
    }).bind(t.settings, "lift", {
        label: "night lift",
        range: {
            min: 1,
            max: 20,
            step: .1
        },
        doc: "The most the exposure’s lifted by, by night.",
        change: e
    })
}
const rh = .6180339887498949,
    Bi = .85,
    cc = 3,
    pa = 160;

function ch(o, t, e, s) {
    const n = new Rn(o * 7919 + 13),
        a = e / 2,
        i = Math.round(t * s * s / (Math.PI * a * a)),
        r = [];
    for (let c = 0; c < i; c++) {
        const l = n.range(0, s),
            h = n.range(0, s),
            d = a * n.range(.55, 1.45),
            u = Math.min(1, d / a * n.range(.45, .85)),
            f = [
                [0, 0, d * .7, u]
            ],
            m = n.int(3, 6);
        for (let g = 0; g < m; g++) {
            const y = n.range(0, Math.PI * 2),
                M = d * n.range(.3, .65);
            f.push([Math.cos(y) * M, Math.sin(y) * M, d * n.range(.3, .55), u * n.range(.35, .8)])
        }
        const p = f.length;
        for (let g = 0; g < p * 2; g++) {
            const [y, M, b, A] = f[n.int(0, p - 1)], v = n.range(0, Math.PI * 2), k = b * n.range(.1, .7);
            f.push([y + Math.cos(v) * k, M + Math.sin(v) * k, b * n.range(.25, .45), Math.min(1, A * n.range(.95, 1.2))])
        }
        let w = 0;
        for (const [g, y, M] of f) w = Math.max(w, Math.hypot(g, y) + M);
        r.push({
            x: l,
            z: h,
            r: d,
            extent: w,
            lobes: f,
            fed: !1,
            used: 0
        })
    }
    return r
}

function lh(o) {
    return {
        data: new Uint8Array(o * o * 4),
        whole: new Float32Array(o * o * 4),
        touched: [],
        owned: new Float32Array(o * o).fill(-1),
        cover: new Float32Array(o * o),
        tall: new Float32Array(o * o)
    }
}

function hh(o, t, e, s) {
    const {
        data: n,
        whole: a,
        owned: i,
        cover: r,
        tall: c
    } = t, l = new Set(t.touched);
    for (const u of t.touched) i[u] = -1, r[u] = 0, c[u] = 0, n[u * 4] = 0, n[u * 4 + 1] = 0, a[u * 4] = 0, a[u * 4 + 1] = 0, a[u * 4 + 2] = 0;
    const h = s / e;
    for (const u of o) {
        if (!u.fed) continue;
        const f = u.extent + cc * h,
            m = Math.ceil(f / h),
            p = Math.floor(u.x / h),
            w = Math.floor(u.z / h);
        for (let g = -m; g <= m; g++)
            for (let y = -m; y <= m; y++) {
                const M = ((p + y) % e + e) % e,
                    b = ((w + g) % e + e) % e,
                    A = (p + y + .5) * h - u.x,
                    v = (w + g + .5) * h - u.z,
                    k = Math.hypot(A, v);
                if (k > f) continue;
                let z = 0,
                    S = 0;
                for (const [P, j, H, L] of u.lobes) {
                    const C = Math.hypot(A - P, v - j) / H;
                    if (C >= 1) continue;
                    const q = 1 - C * C;
                    z = Math.max(z, q ** 1.5), S = Math.max(S, L * Math.sqrt(q))
                }
                const I = b * e + M;
                l.add(I);
                const T = z > 0 ? 1 + z : 1 - k / f;
                T > i[I] && (i[I] = T, a[I * 4] = -A, a[I * 4 + 1] = -v, a[I * 4 + 2] = u.extent), !(z <= 0) && (r[I] = Math.max(r[I], z), c[I] = Math.max(c[I], S))
            }
    }
    const d = [...l];
    for (const u of d) n[u * 4] = Math.round(Math.min(1, r[u]) * 255), n[u * 4 + 1] = Math.round(Math.min(1, c[u]) * 255);
    return t.touched = d.filter(u => i[u] > -1), d
}
class uh {
    constructor(t, e, s) {
        x(this, "rng");
        x(this, "next", null);
        x(this, "turn", 0);
        x(this, "across", 0);
        x(this, "perCloud");
        this.clouds = t, this.wrap = e, this.rng = new Rn(s * 104729 + 7), this.across = this.rng.next(), this.perCloud = t.length ? e * e / t.length : 1 / 0
    }
    prime(t, e) {
        for (const r of this.clouds) r.fed = !1;
        this.next = null;
        const {
            dx: s,
            dz: n
        } = this.way(e), a = e.board * 2 + 4 * this.reachMost(), i = 50;
        for (let r = a; r >= 0; r -= i) this.step({
            x: t.x - s * r,
            y: t.y - n * r
        }, e)
    }
    way(t) {
        const e = t.wind * Math.PI / 180,
            s = t.speed < 0 ? -1 : 1;
        return {
            dx: Math.cos(e) * s,
            dz: Math.sin(e) * s
        }
    }
    reachMost() {
        let t = 0;
        for (const e of this.clouds) t = Math.max(t, e.extent);
        return t
    }
    placed(t, e, s) {
        const n = this.wrap,
            a = t.x + e.x - s,
            i = t.z + e.y - s;
        return {
            x: a - n * Math.round(a / n) + s,
            z: i - n * Math.round(i / n) + s
        }
    }
    crossing(t, e, s, n, a) {
        const i = s / 2,
            r = i - t * a,
            c = i + t * n;
        let l = -1 / 0,
            h = 1 / 0;
        for (const [d, u] of [
                [r, n],
                [c, a]
            ]) {
            if (Math.abs(u) < 1e-6) {
                if (d < e || d > s - e) return null;
                continue
            }
            const f = (e - d) / u,
                m = (s - e - d) / u;
            l = Math.max(l, Math.min(f, m)), h = Math.min(h, Math.max(f, m))
        }
        return l < h ? [l, h] : null
    }
    apart(t, e) {
        const s = this.wrap;
        let n = Math.abs(t.x - e.x) % s,
            a = Math.abs(t.z - e.z) % s;
        return n = Math.min(n, s - n), a = Math.min(a, s - a), Math.hypot(n, a)
    }
    step(t, e) {
        const s = e.board,
            n = s / 2,
            {
                dx: a,
                dz: i
            } = this.way(e),
            r = this.wrap / 256;
        let c = !1;
        const l = [];
        for (const m of this.clouds) {
            if (!m.fed) continue;
            const p = this.placed(m, t, n),
                w = p.x - n,
                g = p.z - n,
                y = Math.min(p.x, s - p.x, p.z, s - p.z),
                M = w * a + g * i,
                b = -w * i + g * a,
                A = y >= m.extent - pa,
                v = A ? null : this.crossing(b, m.extent - pa, s, a, i),
                k = !!v && M < v[1];
            l.push({
                c: m,
                m: p,
                along: M,
                across: b,
                seen: A,
                coming: k
            })
        }
        const h = l.filter(m => m.seen),
            d = (m, p) => h.every(w => this.apart(m, w.m) >= p + w.c.extent + 2 * cc * r);
        for (const m of l) m.seen || m.coming || d(m.m, m.c.extent) && (m.c.fed = !1, c = !0);
        const u = l.filter(m => m.c.fed && (m.seen || m.coming)),
            f = n * (Math.abs(a) + Math.abs(i));
        for (let m = 0; m < 8; m++) {
            const p = this.clouds.filter(P => !P.fed);
            if (!p.length) break;
            const w = p.reduce((P, j) => j.used < P.used ? j : P),
                g = w.extent - pa,
                y = Math.max(f - w.extent, r),
                M = u.reduce((P, j) => !P || j.along < P.along ? j : P, null);
            if ((!this.next || !this.crossing(this.next.across, g, s, a, i)) && (this.next = this.drawNext(y, g, s, a, i)), !this.next) break;
            const {
                gap: b,
                across: A
            } = this.next, v = this.crossing(A, g, s, a, i)[0] - r, k = M ? M.along - b : 1 / 0;
            if (k < -(f + 500)) break;
            let z = Math.min(k, v);
            const S = P => ({
                x: n - A * i + P * a,
                z: n + A * a + P * i
            });
            for (let P = 0; P < 6 && !d(S(z), w.extent); P++) z -= w.extent;
            const I = S(z);
            if (!d(I, w.extent)) break;
            const T = this.wrap;
            w.x = ((I.x - t.x) % T + T) % T, w.z = ((I.z - t.y) % T + T) % T, w.fed = !0, w.used = ++this.turn, c = !0, u.push({
                c: w,
                m: I,
                along: z,
                across: A,
                seen: !1,
                coming: !0
            }), this.next = null
        }
        return c
    }
    drawNext(t, e, s, n, a) {
        const i = this.perCloud / Math.max(t * 2 * Bi, 1) * this.rng.range(.75, 1.25);
        for (let r = 0; r < 6; r++) {
            this.across = (this.across + rh) % 1;
            const c = (this.across * 2 - 1) * t * Bi;
            if (this.crossing(c, e, s, n, a)) return {
                gap: i,
                across: c
            }
        }
        return null
    }
}
const Ze = 14e3,
    lc = Ze,
    an = 256,
    yo = 60;
class Yo {
    constructor(t, e, s = null) {
        x(this, "volume");
        x(this, "settings", {
            on: !0,
            cover: .18,
            size: 1320,
            seed: 7,
            wind: 35,
            speed: 9
        });
        x(this, "uniforms", {
            base: E(390),
            depth: E(240),
            billows: E(560),
            skin: E(.45),
            shadow: E(.85),
            eyeClear: E(90),
            overClear: E(.75),
            clearNear: E(120),
            clearFar: E(520),
            clearUnder: E(80),
            bright: E(.8),
            aired: E(1),
            edgeFade: E(1200),
            baseSoft: E(.5)
        });
        x(this, "weather", {
            cover: E(1),
            light: 1
        });
        x(this, "stage");
        x(this, "sky");
        x(this, "feed");
        x(this, "paint", lh(an));
        x(this, "wholeHalf", new Uint16Array(an * an * 4));
        x(this, "map");
        x(this, "mapNode");
        x(this, "wholeMap");
        x(this, "wholeNode");
        x(this, "travelled", E(new Kt));
        x(this, "boardSize", E(4800));
        x(this, "eye");
        x(this, "world");
        x(this, "projectionInverse");
        x(this, "forShadow", !1);
        x(this, "glow", null);
        x(this, "picture", null);
        x(this, "marchedSize", E(new Kt(1, 1)));
        x(this, "shown", E(0));
        x(this, "onMarched", () => {});
        x(this, "disposeHistory", () => {});
        x(this, "lastLook", new _);
        x(this, "lastEye", new _);
        x(this, "viewProjection", new vs);
        x(this, "air");
        x(this, "untraced", new c0);
        x(this, "traced", Gt(this.untraced));
        x(this, "tracedCover", Gt(this.untraced));
        x(this, "tracedGain", E(1));
        x(this, "tracedRicher", E(1));
        x(this, "tracedAir", E(1));
        x(this, "tracedOver", E(1));
        x(this, "tracedShade", E(.8));
        x(this, "backdrop", E(new Wt(0, 0, 0)));
        x(this, "tracing", !1);
        x(this, "over", null);
        x(this, "depths", null);
        x(this, "field", (t, e) => {
            const s = this.uniforms,
                n = t.xz.sub(this.travelled),
                a = this.mapNode.sample(n.div(Ze)).level(F(0)),
                i = s.base.add(s.depth.mul(W(a.g, .08))),
                r = t.y.sub(s.base).div(W(i.sub(s.base), 1)),
                c = R(0, W(s.baseSoft, .005), r).mul(le(F(1).sub(r.mul(r)), 0, 1)),
                l = this.wholeAt(t, n),
                h = a.r.mul(c).mul(this.weather.cover),
                d = U(n.x, t.y.sub(e.mul(1.5)), n.y);
            return {
                cover: h,
                size: s.billows,
                at: d,
                skin: s.skin,
                thickness: this.forShadow ? l : l.mul(this.clearing(t))
            }
        });
        this.air = s, this.stage = t, this.sky = e, this.eye = E(t.camera.position), this.world = E(t.camera.matrixWorld), this.projectionInverse = E(t.camera.projectionMatrixInverse), this.map = Yo.made(this.paint.data, Tn), this.wholeMap = Yo.made(this.wholeHalf, Hs), this.lay(), this.mapNode = Gt(this.map), this.mapNode.mergeable = !1, this.wholeNode = Gt(this.wholeMap), this.wholeNode.mergeable = !1, this.traced.mergeable = !1, this.tracedCover.mergeable = !1, this.volume = new T0(this.field, {
            steps: 64,
            reach: 4e4,
            nearStep: 12,
            grow: .0016,
            fill: !0,
            hazeCentre: new _(0, -1e7, 0),
            hazeRadius: 1
        });
        const n = this.volume;
        n.density.value = .05, n.selfShade.value = 3, n.warp.value = .1, n.haze.value = 0, n.fog.value = 0, this.fit(4800), e.shade = a => this.shadowAt(a), e.redo(), this.compose()
    }
    setTrace(t, e = null, s = null) {
        t === this.tracing && e === this.over && s === this.depths || (this.tracing = t, this.over = t ? e : null, this.depths = t ? s : null, t || (this.traced.value = this.untraced, this.tracedCover.value = this.untraced), this.compose())
    }
    depthsOf(t) {
        return !this.tracing || !this.depths ? t : wi(this.depths, this.stage.camera)
    }
    fit(t) {
        this.boardSize.value = t;
        const e = this.uniforms;
        this.volume.setBounds(new _(-yo, e.base.value - 20, -yo), new _(t + yo, e.base.value + e.depth.value + 40, t + yo)), this.volume.floor.value = e.base.value, this.volume.crown.value = e.base.value + e.depth.value
    }
    get maps() {
        return {
            cover: this.map,
            whole: this.wholeMap
        }
    }
    redo() {
        this.lay(), this.fit(this.boardSize.value)
    }
    lay() {
        const t = this.settings;
        this.feed = new uh(ch(t.seed, t.cover, t.size, Ze), Ze, t.seed), this.feed.prime(this.travelled.value, this.feedView()), this.paintMaps()
    }
    feedView() {
        return {
            board: this.boardSize.value,
            edgeFade: this.uniforms.edgeFade.value,
            wind: this.settings.wind,
            speed: this.settings.speed
        }
    }
    paintMaps() {
        const t = hh(this.feed.clouds, this.paint, an, Ze),
            e = this.paint.whole,
            s = this.wholeHalf;
        for (const n of t)
            for (let a = 0; a < 3; a++) {
                const i = Math.max(-6e4, Math.min(6e4, e[n * 4 + a]));
                s[n * 4 + a] = Xn.toHalfFloat(i)
            }
        this.map.needsUpdate = !0, this.wholeMap.needsUpdate = !0
    }
    static made(t, e) {
        const s = new Hn(t, an, an, Ys, e);
        return s.wrapS = In, s.wrapT = In, s.minFilter = ye, s.magFilter = ye, s.generateMipmaps = !1, s.needsUpdate = !0, s
    }
    wholeAt(t, e) {
        const s = this.wholeNode.sample(e.div(Ze)).level(F(0)),
            n = t.xz.add(s.xy),
            a = this.boardSize,
            i = ft(ft(n.x, a.sub(n.x)), ft(n.y, a.sub(n.y))),
            r = s.z,
            c = W(this.uniforms.edgeFade, r.add(200));
        return R(r, c, i)
    }
    coverAt(t) {
        const e = t.sub(this.travelled);
        return this.mapNode.sample(e.div(Ze)).level(F(0)).r.mul(this.weather.cover).mul(this.volume.presence)
    }
    clearing(t) {
        const e = this.uniforms,
            s = ce(t.sub(this.eye)),
            n = R(e.eyeClear.mul(.35), e.eyeClear, s),
            a = R(0, W(e.clearUnder, 1), this.eye.y.sub(t.y)),
            i = F(1).sub(R(e.clearNear, e.clearFar, s)),
            r = n.mul(F(1).sub(a.mul(i).mul(e.overClear)));
        return r.mul(r)
    }
    shadowAt(t) {
        return Ve(() => {
            const e = this.uniforms,
                s = this.volume,
                n = W(s.sun.y, .06),
                a = F(0).toVar();
            this.forShadow = !0;
            for (const c of [.15, .42]) {
                const l = e.base.add(e.depth.mul(c)),
                    h = t.add(s.sun.mul(l.sub(t.y).div(n)));
                a.addAssign(s.cloudAt(h, null))
            }
            this.forShadow = !1;
            const i = Ft(a.mul(s.density).mul(e.billows).mul(-.6)),
                r = N(F(1), i, e.shadow.mul(this.shown)).toVar();
            return ts(t.y.greaterThan(e.base), () => {
                r.assign(1)
            }), r
        })()
    }
    setOn(t) {
        this.settings.on = t, this.shown.value = t ? 1 : 0, this.compose()
    }
    update(t) {
        const e = this.settings;
        if (!e.on) return;
        const s = e.wind * Math.PI / 180;
        this.travelled.value.x += Math.cos(s) * e.speed * t, this.travelled.value.y += Math.sin(s) * e.speed * t;
        const n = this.travelled.value;
        Math.abs(n.x) > Ze * 8 && (n.x -= Math.sign(n.x) * Ze * 8), Math.abs(n.y) > Ze * 8 && (n.y -= Math.sign(n.y) * Ze * 8), this.feed.step(n, this.feedView()) && this.paintMaps(), this.volume.update(t);
        const a = this.volume,
            i = this.sky,
            r = this.uniforms.bright.value * this.weather.light,
            c = a.sun.value.angleTo(i.toSun) > .002 || Math.abs(a.sunColour.value.x - i.sunLight.value.x * .32 * r) > 1e-4 + a.sunColour.value.x * .01 || Math.abs(a.skyUp.value.y - i.skyUp.value.y * .8 * r) > 1e-6 + a.skyUp.value.y * .01;
        a.sun.value.copy(i.toSun), a.sunColour.value.copy(i.sunLight.value).multiplyScalar(.32 * r), a.skyUp.value.copy(i.skyUp.value).multiplyScalar(.8 * r), a.skyRound.value.copy(i.skyRound.value).multiplyScalar(i.units.value * .6 * r), a.horizon.value.copy(i.skyRound.value).multiplyScalar(i.units.value), a.airReach.value = 45e3 / Math.max(.05, i.uniforms.airAmount.value);
        const l = this.stage.camera;
        a.lastViewProjection.value.copy(this.viewProjection), l.updateMatrixWorld(), this.viewProjection.multiplyMatrices(l.projectionMatrix, l.matrixWorldInverse);
        const h = l.getWorldDirection(new _),
            d = h.angleTo(this.lastLook),
            u = l.position.distanceTo(this.lastEye) / Math.max(l.position.length(), 1);
        this.lastLook.copy(h), this.lastEye.copy(l.position);
        const f = (d + u) * (this.marchedSize.value.y / .6);
        a.settle.value = c ? 0 : .9 * Math.max(0, Math.min(1, 1 - f / 40)), this.onMarched()
    }
    compose() {
        const {
            camera: t,
            renderer: e
        } = this.stage, s = this.sky;
        this.shown.value = this.settings.on ? 1 : 0, this.disposeHistory(), this.disposeHistory = () => {}, this.onMarched = () => {};
        const n = this.picture;
        if (n) {
            this.glow = null, this.stage.setPost(a => n(a));
            return
        }
        if (!this.settings.on) {
            this.stage.setPost(a => {
                const i = this.depthsOf(a),
                    r = this.sceneColour(a, i),
                    c = this.aired(r, i, e.samples),
                    l = mo(Mt(c.mul(s.exposureNow), 1)),
                    h = yi(l, .18, .5, 1.5);
                return this.glow = h, Mt(l.rgb.add(h.rgb), 1)
            });
            return
        }
        this.stage.setPost(a => {
            var k, z, S;
            const i = this.depthsOf(a),
                r = i.getTextureNode("depth"),
                c = new Ya(1, 1, {
                    type: Hs
                }),
                l = mo(I0(r, e.samples), null, null, {
                    resolutionScale: .5,
                    type: l0
                }),
                h = mo(this.volume.march(l, t, null, Gt(c.texture)), null, null, {
                    resolutionScale: .5
                });
            let d = !1;
            this.onMarched = () => {
                const I = h.renderTarget;
                if (!(!I || I.width < 2)) {
                    if (this.marchedSize.value.set(I.width, I.height), c.width !== I.width || c.height !== I.height) {
                        c.setSize(I.width, I.height), e.initRenderTarget(c), d = !1, this.volume.settle.value = 0;
                        return
                    }
                    d && e.copyTextureToTexture(I.texture, c.texture), d = !0
                }
            }, this.disposeHistory = () => c.dispose();
            const u = tc(r, e.samples, t),
                f = vi(h, l, t, this.marchedSize, u.near),
                m = Ve(() => {
                    const I = f.toVar();
                    return ts(u.farShare.greaterThan(0).and(u.farShare.lessThan(1)), () => {
                        I.assign(vi(h, l, t, this.marchedSize, u.far, !0))
                    }), I
                })(),
                p = F(1).sub(u.farShare),
                w = p.mul(f.a).add(u.farShare.mul(m.a)),
                g = this.sceneColour(a, i),
                y = ((z = (k = this.air) == null ? void 0 : k.parts) == null ? void 0 : z.call(k, r, e.samples)) ?? null;
            let M = f.rgb.mul(p).add(m.rgb.mul(u.farShare)),
                b;
            if (y && ((S = this.air) != null && S.throughTo)) {
                const I = this.air.throughTo(this.toLayer()),
                    T = le(F(1).sub(I).div(W(F(1).sub(y.through), U(.001))), 0, 1),
                    P = this.uniforms.aired;
                M = M.mul(N(U(1), I, P)).add(y.light.mul(T).mul(P).mul(F(1).sub(w)));
                const j = this.tracing ? this.tracedAir : F(1);
                b = g.mul(N(U(1), y.through, j)).add(y.light.mul(j)).mul(w).add(M)
            } else b = this.aired(g, i, e.samples).mul(w).add(M);
            b = b.mul(s.exposureNow);
            const A = mo(Mt(b, 1)),
                v = yi(A, .18, .5, 1.5);
            return this.glow = v, Mt(A.rgb.add(v.rgb), 1)
        })
    }
    toLayer() {
        const t = this.uniforms,
            e = Nt(Ea(ws(), F(.5), this.projectionInverse)),
            n = Nt(this.world.mul(Mt(e, 0)).xyz).y,
            a = et(n.abs().lessThan(1e-4), F(1e-4), n),
            i = t.base.sub(this.eye.y).div(a),
            r = t.base.add(t.depth).sub(this.eye.y).div(a),
            c = W(ft(i, r), 0),
            l = W(W(i, r), c);
        return c.add(ft(l, c.add(6e3))).mul(.5)
    }
    aired(t, e, s) {
        if (!this.air) return t;
        const n = this.air.over(t, e.getTextureNode("depth"), s);
        return this.tracing ? N(t, n, this.tracedAir) : n
    }
    sceneColour(t, e) {
        if (!this.tracing) return t.getTextureNode("output").rgb;
        const s = this.stage.scene.background;
        s instanceof Wt && this.backdrop.value.copy(s);
        const n = e.getTextureNode("depth");
        let a = Ve(() => {
            const i = n.size(wn(0)),
                r = ja(ws().mul(kt(i))),
                c = n.load(r).level(wn(0)).r,
                l = Ea(ws(), c, this.projectionInverse),
                h = this.world.mul(Mt(l, 1)).xyz,
                d = N(F(1), this.shadowAt(h), this.tracedShade),
                u = le(this.tracedCover.sample(ws()).a, 0, 1),
                f = this.traced.sample(ws()).rgb.div(W(u, 1e-4)).mul(this.tracedGain).mul(d),
                m = pe(f, U(.2126, .7152, .0722)),
                p = W(N(U(m), f, this.tracedRicher), U(0));
            return N(this.backdrop, p, u)
        })();
        if (this.over) {
            const i = wi(this.over, this.stage.camera).getTextureNode("output"),
                r = this.tracedOver;
            a = a.mul(F(1).sub(i.a.mul(r))).add(i.rgb.mul(r))
        }
        return a
    }
    dispose() {
        this.disposeHistory(), this.volume.dispose(), this.map.dispose(), this.wholeMap.dispose()
    }
}

function dh(o, t, {
    wind: e = !0
} = {}) {
    const s = t.uniforms,
        n = t.volume,
        a = () => t.redo(),
        i = o.section("sky", "Clouds", !0).bind(t.settings, "on", {
            label: "cumulus",
            doc: "Whether there are cumulus over the board (off: no march, no shadows).",
            change: () => t.setOn(t.settings.on)
        }).bind(t.settings, "cover", {
            label: "cover",
            range: {
                min: 0,
                max: .6,
                step: .01
            },
            doc: "How much of the sky has cumulus in it.",
            change: a
        }).bind(t.settings, "size", {
            label: "size",
            range: {
                min: 200,
                max: 3e3,
                step: 10
            },
            doc: "How big a cumulus is across (m).",
            change: a
        }).bind(t.settings, "seed", {
            label: "seed",
            range: {
                min: 1,
                max: 999,
                step: 1
            },
            doc: "Which clouds: each seed its own.",
            change: a
        }).uniform(s.base, "base", {
            min: 300,
            max: 4e3,
            step: 10
        }, {
            doc: "How high their flat bases are (m, over the board’s sea level).",
            change: a
        }).uniform(s.depth, "height", {
            min: 100,
            max: 3e3,
            step: 10
        }, {
            doc: "How high the tallest climb over their bases (m).",
            change: a
        }).uniform(s.billows, "billows", {
            min: 50,
            max: 1500,
            step: 5
        }, {
            doc: "How big their billows are (m)."
        }).uniform(s.skin, "billowing", {
            min: 0,
            max: 1,
            step: .01
        }, {
            doc: "How far the billows eat into each cumulus (0: smooth heaps; 1: all billows)."
        }).uniform(n.density, "density", {
            min: .002,
            max: .2,
            step: .001
        }, {
            doc: "How dense they are (per metre)."
        }).uniform(n.presence, "presence", {
            min: 0,
            max: 1,
            step: .01
        }, {
            doc: "How much of them there is: less, and they shrink to their cores."
        }).uniform(s.bright, "brightness", {
            min: 0,
            max: 3,
            step: .01
        }, {
            doc: "How bright their sunlit sides are, × the sun’s."
        }).uniform(n.selfShade, "self shade", {
            min: 0,
            max: 8,
            step: .05
        }, {
            doc: "How grey their sides away from the sun go, × their thickness towards it (1: the planet’s)."
        }).uniform(n.warp, "strands", {
            min: 0,
            max: 1,
            step: .01
        }, {
            doc: "How far their billows are warped (sheared into strands): 0 keeps them round; the planet’s is 0.7."
        }).uniform(s.shadow, "shadow", {
            min: 0,
            max: 1,
            step: .01
        }, {
            doc: "How dark their shadows on the land are."
        }).uniform(s.aired, "air over", {
            min: 0,
            max: 1,
            step: .01
        }, {
            doc: "How much of the board’s air volume lies over them, as over the land as far (0: none)."
        }).uniform(s.edgeFade, "edge fade", {
            min: 0,
            max: 1200,
            step: 10
        }, {
            doc: "A cloud whose middle is nearer an edge than this (m) thins away as a whole, gone before any of it hangs over the black."
        }).uniform(s.baseSoft, "soft bases", {
            min: 0,
            max: .5,
            step: .01
        }, {
            doc: "How soft their flat bases are, a share of each one’s height (0: cut flat)."
        });
    e && i.bind(t.settings, "wind", {
        label: "wind from",
        range: {
            min: -180,
            max: 180,
            step: 1
        },
        doc: "Which way the wind carries them (degrees round from the board’s x)."
    }).bind(t.settings, "speed", {
        label: "wind speed",
        range: {
            min: 0,
            max: 60,
            step: .5
        },
        doc: "How fast they drift (m/s)."
    }), i.uniform(s.eyeClear, "clear round eye", {
        min: 0,
        max: 600,
        step: 5
    }, {
        doc: "Within this of the eye (m) cloud thins away: the camera in a cloud sees out."
    }).uniform(s.overClear, "clear from over", {
        min: 0,
        max: 1,
        step: .01
    }, {
        doc: "From over them, how much of the cloud under the eye and near it thins, so the land shows (0: none)."
    }).uniform(s.clearNear, "clear near", {
        min: 0,
        max: 3e3,
        step: 10
    }, {
        doc: "From over them, cloud under the eye nearer than this (m) thins all the way to clear from over."
    }).uniform(s.clearFar, "clear far", {
        min: 10,
        max: 5e3,
        step: 10
    }, {
        doc: "From over them, cloud further than this (m) from the eye isn’t thinned."
    }).uniform(s.clearUnder, "clear under", {
        min: 1,
        max: 500,
        step: 1
    }, {
        doc: "How far under the eye (m) cloud must be to thin all the way; none level with it or over it."
    }).uniform(n.fill, "fitted steps", {
        min: 0,
        max: 1,
        step: 1
    }, {
        doc: "The march’s steps fitted to each view, so a long way through the layer reaches its far side (0: fixed steps, which ran out)."
    });
    const r = t.glow;
    r && o.section("sky", "Picture", !1).uniform(r.strength, "bloom", {
        min: 0,
        max: 2,
        step: .01
    }, {
        doc: "How much what’s brightest glows."
    }).uniform(r.radius, "bloom radius", {
        min: 0,
        max: 1,
        step: .01
    }, {
        doc: "How far the glow spreads."
    }).uniform(r.threshold, "bloom threshold", {
        min: 0,
        max: 4,
        step: .01
    }, {
        doc: "How bright a thing must be to glow."
    })
}
const hc = 256,
    ys = [0, 0, 0, 0];

function fh(o, t, e) {
    const s = new Float32Array(o * o),
        n = new Float32Array(t * t),
        a = new Float32Array(t * t);
    for (let c = 0; c < t; c++)
        for (let l = 0; l < t; l++) {
            const h = ze(l + e * 131, c - e * 71, ys)[0] * Math.PI * 2;
            n[c * t + l] = Math.cos(h), a[c * t + l] = Math.sin(h)
        }
    const i = c => c * c * c * (c * (c * 6 - 15) + 10),
        r = t / o;
    for (let c = 0; c < o; c++) {
        const l = (c + .5) * r,
            h = Math.floor(l),
            d = l - h,
            u = i(d),
            f = h % t,
            m = (h + 1) % t;
        for (let p = 0; p < o; p++) {
            const w = (p + .5) * r,
                g = Math.floor(w),
                y = w - g,
                M = i(y),
                b = g % t,
                A = (g + 1) % t,
                v = (T, P, j) => n[T] * P + a[T] * j,
                k = v(f * t + b, y, d),
                z = v(f * t + A, y - 1, d),
                S = v(m * t + b, y, d - 1),
                I = v(m * t + A, y - 1, d - 1);
            s[c * o + p] = (k + (z - k) * M) * (1 - u) + (S + (I - S) * M) * u
        }
    }
    return s
}

function bs(o, t, e, s) {
    const n = new Float32Array(o * o);
    let a = 1;
    for (let i = 0; i < e; i++) {
        const r = t << i;
        if (r > o / 4) break;
        const c = fh(o, r, s + i * 17);
        for (let l = 0; l < n.length; l++) n[l] += c[l] * a;
        a *= .5
    }
    return mh(n)
}

function mh(o) {
    let t = 0;
    for (const s of o) t += s;
    t /= o.length;
    let e = 0;
    for (const s of o) e += (s - t) ** 2;
    e = Math.sqrt(e / o.length) || 1;
    for (let s = 0; s < o.length; s++) o[s] = Math.min(1, Math.max(0, .5 + (o[s] - t) / (5 * e)));
    return o
}

function ph(o, t, e) {
    const s = new Float32Array(o * o),
        n = new Float32Array(o * o),
        a = new Float32Array(t * t),
        i = new Float32Array(t * t);
    for (let c = 0; c < t; c++)
        for (let l = 0; l < t; l++) ze(l + e * 53, c + e * 29, ys), a[c * t + l] = l + .1 + ys[0] * .8, i[c * t + l] = c + .1 + ys[1] * .8;
    const r = t / o;
    for (let c = 0; c < o; c++)
        for (let l = 0; l < o; l++) {
            const h = (l + .5) * r,
                d = (c + .5) * r,
                u = Math.floor(h),
                f = Math.floor(d);
            let m = 1 / 0,
                p = 1 / 0;
            for (let w = -1; w <= 1; w++)
                for (let g = -1; g <= 1; g++) {
                    const y = u + g,
                        M = f + w,
                        b = (y % t + t) % t,
                        A = (M % t + t) % t,
                        v = a[A * t + b] + (y - b),
                        k = i[A * t + b] + (M - A),
                        z = Math.hypot(v - h, k - d);
                    z < m ? (p = m, m = z) : z < p && (p = z)
                }
            s[c * o + l] = m, n[c * o + l] = p
        }
    return {
        f1: s,
        f2: n
    }
}

function Mo(o, t, e, s, n) {
    const a = new Float32Array(o * o),
        i = o / t,
        r = s * i;
    for (let c = 0; c < t; c++)
        for (let l = 0; l < t; l++) {
            if (ze(l + n * 97, c + n * 41, ys), ys[2] > e) continue;
            const h = (l + .2 + ys[0] * .6) * i,
                d = (c + .2 + ys[1] * .6) * i,
                u = r * (.7 + ys[3] * .6);
            for (let f = Math.floor(d - u - 1); f <= d + u + 1; f++)
                for (let m = Math.floor(h - u - 1); m <= h + u + 1; m++) {
                    const p = Math.hypot(m + .5 - h, f + .5 - d) / u;
                    if (p >= 1) continue;
                    const w = (m % o + o) % o,
                        y = (f % o + o) % o * o + w;
                    a[y] = Math.max(a[y], Math.min(1, (1 - p) * 2.5))
                }
        }
    return a
}

function Zn(o, t) {
    const e = new Uint8Array(t * t * 4);
    for (let n = 0; n < t * t; n++)
        for (let a = 0; a < 4; a++) e[n * 4 + a] = Math.round(Math.min(1, Math.max(0, o[a][n])) * 255);
    const s = new Hn(e, t, t, Ys, Tn);
    return s.wrapS = In, s.wrapT = In, s.magFilter = ye, s.minFilter = h0, s.generateMipmaps = !0, s.anisotropy = 8, s.needsUpdate = !0, s
}

function gh(o = hc) {
    const t = bs(o, 4, 6, 1),
        e = bs(o, 4, 6, 2),
        {
            f1: s,
            f2: n
        } = ph(o, 16, 3),
        a = new Float32Array(o * o),
        i = new Float32Array(o * o);
    for (let w = 0; w < s.length; w++) a[w] = Math.min(1, s[w] / .75), i[w] = Math.min(1, (n[w] - s[w]) / .6);
    const r = Zn([t, e, a, i], o),
        c = bs(o, 8, 5, 4),
        l = new Float32Array(o * o);
    for (let w = 0; w < l.length; w++) {
        const g = Math.max(0, 1 - s[w] / .7);
        l[w] = c[w] * .6 + g * g * .4
    }
    const h = new Float32Array(o * o),
        d = new Float32Array(o * o);
    let u = 1e-6;
    for (let w = 0; w < o; w++)
        for (let g = 0; g < o; g++) {
            const y = (A, v) => l[(v + o) % o * o + (A + o) % o],
                M = (y(g + 1, w) - y(g - 1, w)) * .5 * o,
                b = (y(g, w + 1) - y(g, w - 1)) * .5 * o;
            h[w * o + g] = M, d[w * o + g] = b, u = Math.max(u, Math.abs(M), Math.abs(b))
        }
    const f = 1 / (u * .33);
    for (let w = 0; w < h.length; w++) h[w] = .5 + .5 * Math.max(-1, Math.min(1, h[w] * f)), d[w] = .5 + .5 * Math.max(-1, Math.min(1, d[w] * f));
    const m = Zn([h, d, l, new Float32Array(o * o)], o),
        p = Zn([Mo(o, 48, .55, .22, 5), Mo(o, 40, .5, .2, 6), Mo(o, 44, .4, .2, 7), Mo(o, 36, .6, .3, 8)], o);
    return {
        noise: r,
        relief: m,
        speckle: p
    }
}

function bo(o) {
    const t = new Hn(new Uint8Array(o), 1, 1, Ys, Tn);
    return t.wrapS = In, t.wrapT = In, t.magFilter = ye, t.minFilter = ye, t.needsUpdate = !0, t
}
const Ln = 128,
    xo = o => {
        const t = Gt(o);
        return t.mergeable = !1, t
    },
    rt = {
        amount: E(0),
        cover: E(1),
        from: E(.35),
        full: E(1),
        travelled: E(new Kt),
        size: E(4800),
        edgeFade: E(1200),
        base: E(390),
        lean: E(new Kt),
        light: E(new _(.2, .21, .23)),
        time: E(0),
        veil: E(.6),
        veilSize: E(260),
        wet: E(0),
        wetness: E(.8),
        ripples: E(1),
        ringSize: E(2.4),
        splash: E(.7),
        map: xo(bo([0, 0, 0, 255])),
        whole: xo(bo([0, 0, 0, 0])),
        noise: xo(bo([128, 128, 128, 255])),
        field: xo(bo([0, 0, 0, 255]))
    };
let Nn = null;
const $o = {
    map: rt.map.value,
    whole: rt.whole.value,
    field: rt.field.value
};

function of() {
    rt.amount.value = 0, rt.wet.value = 0, rt.map.value = $o.map, rt.whole.value = $o.whole, rt.field.value = $o.field
}

function af() {
    if (Nn) return Nn;
    const o = bs(Ln, 3, 4, 71),
        t = bs(Ln, 7, 3, 73),
        e = new Float32Array(Ln * Ln).fill(.5);
    return Nn = Zn([o, t, e, e], Ln), rt.noise.value = Nn, Nn
}

function wh(o, t) {
    const e = rt.whole.sample(t.div(lc)).level(F(0)),
        s = o.add(e.xy),
        n = rt.size,
        a = ft(ft(s.x, n.sub(s.x)), ft(s.y, n.sub(s.y))),
        i = e.z;
    return R(i, W(rt.edgeFade, i.add(200)), a)
}

function yh(o) {
    const t = o.sub(rt.travelled);
    return rt.map.sample(t.div(lc)).level(F(0)).r.mul(rt.cover).mul(wh(o, t))
}
const qi = 256;
class rf {
    constructor() {
        x(this, "target");
        x(this, "quad");
        this.target = new Ya(qi, qi, {
            type: Hs,
            depthBuffer: !1
        });
        const t = this.target.texture;
        t.minFilter = ye, t.magFilter = ye, t.wrapS = Pn, t.wrapT = Pn, t.generateMipmaps = !1;
        const e = new so,
            s = ws().mul(rt.size),
            n = yh(s),
            a = rt.noise.sample(s.sub(rt.travelled).div(rt.veilSize)).level(F(0));
        e.colorNode = U(R(rt.from, rt.full, n), R(.6, 1.6, n), R(.25, .75, a.r.mul(.65).add(a.g.mul(.35)))), this.quad = new Vr(e)
    }
    draw(t) {
        const e = t.getRenderTarget();
        t.setRenderTarget(this.target), this.quad.render(t), t.setRenderTarget(e), rt.field.value !== this.target.texture && (rt.field.value = this.target.texture)
    }
    dispose() {
        rt.field.value === this.target.texture && (rt.field.value = $o.field), this.target.dispose(), this.quad.material.dispose()
    }
}

function ri(o) {
    return rt.field.sample(o.div(rt.size)).level(F(0))
}

function Mh(o) {
    return ri(o).r.mul(rt.amount)
}

function bh(o) {
    const t = F(0).toVar(),
        e = U(0).toVar();
    return ts(rt.amount.greaterThan(0).and(o.y.lessThan(rt.base.add(60))), () => {
        const s = W(rt.base.sub(o.y), 0),
            n = ri(o.xz.sub(rt.lean.mul(s))),
            a = n.r.mul(rt.amount);
        ts(a.greaterThan(.002), () => {
            const i = n.b,
                r = F(1).sub(R(rt.base.sub(40), rt.base.add(60), o.y));
            t.assign(a.mul(N(F(.3), F(1), i)).mul(r).mul(rt.veil).mul(.001)), e.assign(rt.light.mul(F(1).sub(n.g.mul(.35))))
        })
    }), {
        density: t,
        light: e
    }
}
const uc = o => Bt(Ut(kt(pe(o, kt(127.1, 311.7)), pe(o, kt(269.5, 183.3)))).mul(43758.5453)),
    xh = .6;

function Di(o, t, e, s) {
    const n = o.div(t).add(kt(e * .37, e * .61)),
        a = ge(n),
        i = Bt(n).sub(.5),
        r = uc(a.add(e * 17.13)),
        c = i.sub(r.sub(.5).mul(.3)),
        l = ce(c),
        d = Bt(rt.time.mul(s).add(r.x.mul(5.7)).add(r.y.mul(3.1))).div(xh),
        u = F(1).sub(R(.92, 1, d)),
        f = l.sub(d.mul(.3)).div(.04),
        m = Ut(f.mul(2.2)).mul(Ft(f.mul(f).negate())),
        p = F(1).sub(ft(d, 1)),
        w = c.div(W(l, 1e-4)).mul(m.mul(p.mul(p)).mul(u)),
        g = Ft(l.div(.045).pow(2).negate()).mul(F(1).sub(R(0, .12, d)));
    return U(w, g)
}

function kh(o, t) {
    return Ve(() => {
        const e = Mt(0).toVar(),
            s = t.toVar();
        return ts(rt.amount.greaterThan(0), () => {
            const n = Mh(o);
            e.z.assign(n);
            const a = rt.ringSize,
                i = a.mul(.04);
            ts(n.greaterThan(.002).and(s.lessThan(i.mul(2.2))), () => {
                const r = F(1).sub(R(i.mul(.6), i.mul(2.2), s)),
                    c = Di(o, a, 0, .83).add(Di(o, a.mul(.71), 1, 1.13)).mul(r),
                    l = n.mul(rt.ripples),
                    h = ce(c.xy).mul(.22),
                    d = ft(c.z.mul(.6).add(h), .5).mul(l);
                e.assign(Mt(c.xy.mul(l.mul(.9)), n, d))
            })
        }), e
    })()
}

function vh(o, t, e, s, n, a, i) {
    return Ve(() => {
        const r = Mt(o, t).toVar(),
            c = s.toVar();
        return ts(rt.wet.greaterThan(.002), () => {
            const l = ri(e).r,
                h = rt.wet.mul(rt.wetness).mul(N(F(.6), F(1), l)),
                d = W(n.x, n.y),
                u = F(0).toVar();
            ts(d.greaterThan(.01), () => {
                const y = Gt(i, e.div(37)).level(F(0));
                u.assign(R(.42, .3, y.g).mul(d).mul(R(.4, .9, h)))
            });
            const f = a.mul(F(1).sub(d)),
                m = N(N(F(.58), F(.8), f), F(.5), d),
                p = o.mul(N(F(1), m, h)).mul(N(F(1), F(.75), u)),
                w = N(N(F(.7), F(.9), f), F(.32), d),
                g = N(N(t, ft(t, w), h), F(.06), u);
            r.assign(Mt(p, g)), ts(rt.amount.greaterThan(0).and(c.lessThan(Cn.at.mul(1.2))).and(l.greaterThan(.01)), () => {
                const y = F(1).sub(R(Cn.at.mul(.4), Cn.at.mul(1.2), c)),
                    M = Ui(e, Cn.cell, 0, 1.3).add(Ui(e, Cn.cell * .77, 1, 1.7)).mul(y).mul(l).mul(rt.amount).mul(rt.splash);
                r.assign(Mt(N(p, U(.62, .65, .7), ft(M, 1)), g))
            })
        }), r
    })()
}
const Cn = {
    cell: .9,
    at: E(.05)
};

function Ui(o, t, e, s) {
    const n = o.div(t).add(kt(e * .53, e * .29)),
        a = ge(n),
        i = uc(a.add(e * 31.7 + 5.1)),
        r = Bt(n).sub(.5).sub(i.sub(.5).mul(.5)),
        c = ce(r).mul(t),
        l = Bt(rt.time.mul(s).add(i.x.mul(4.3)).add(i.y.mul(2.9))),
        h = F(1).sub(R(.02, .1, l)),
        d = N(F(.03), F(.11), R(0, .1, l));
    return F(1).sub(R(d.mul(.6), d, c)).mul(h)
}
const ko = Zr.map(o => o / Qa / 1e3),
    $i = Qr / ti / 1e3;
class Ah {
    constructor(t, e) {
        x(this, "settings", {
            on: !0,
            steps: 20
        });
        x(this, "uniforms", {
            top: E(1800),
            amount: E(2.2),
            rayleighHeight: E(1100),
            haze: E(.8),
            hazeHeight: E(240),
            feather: E(40),
            shafts: E(1),
            fill: E(1),
            glow: E(1)
        });
        x(this, "weather", {
            haze: E(1),
            hazeHeight: E(1)
        });
        x(this, "sky");
        x(this, "camera");
        x(this, "size", E(4800));
        x(this, "base", E(-70));
        x(this, "eye");
        x(this, "world");
        x(this, "projectionInverse");
        x(this, "toSun");
        x(this, "shadowMatrix", E(new vs));
        x(this, "shadowTexture", null);
        x(this, "light", null);
        x(this, "onCompose", () => {});
        this.sky = e, this.camera = t.camera, this.eye = E(t.camera.position), this.world = E(t.camera.matrixWorld), this.projectionInverse = E(t.camera.projectionMatrixInverse), this.toSun = E(e.toSun)
    }
    fit(t, e) {
        this.size.value = t, this.base.value = e
    }
    shadowFrom(t) {
        this.light = t, this.shadowTexture = null
    }
    update() {
        var e, s;
        const t = (s = (e = this.light) == null ? void 0 : e.shadow.map) == null ? void 0 : s.depthTexture;
        t && t !== this.shadowTexture && this.settings.on && (this.shadowTexture = t, this.onCompose()), this.light && this.shadowMatrix.value.copy(this.light.shadow.matrix)
    }
    setOn(t) {
        this.settings.on = t, this.sky.setFog(!t), this.onCompose()
    }
    over(t, e, s) {
        const n = this.parts(e, s);
        return n ? t.mul(n.through).add(n.light) : t
    }
    parts(t, e) {
        if (!this.settings.on) return null;
        const s = tc(t, e, this.camera),
            {
                rd: n,
                along: a
            } = this.view(),
            i = et(s.skyShare.greaterThan(.999), F(1e7), s.near.mul(a));
        return this.march(this.eye, n, i)
    }
    throughTo(t) {
        return this.settings.on ? this.through(this.eye, this.view().rd, t) : U(1)
    }
    view() {
        const t = Nt(Ea(ws(), F(.5), this.projectionInverse));
        return {
            rd: Nt(this.world.mul(Mt(t, 0)).xyz),
            along: F(1).div(W(t.z.negate(), 1e-4))
        }
    }
    march(t, e, s) {
        const n = this.uniforms,
            a = this.sky,
            i = a.air,
            c = Ve(() => {
                const h = U(1).toVar(),
                    d = U(0).toVar(),
                    u = F(0).toVar(),
                    f = U(0, this.base, 0),
                    m = U(this.size, n.top, this.size),
                    p = F(1).div(et(e.abs().lessThan(U(1e-6)), U(1e-6), e)),
                    w = f.sub(t).mul(p),
                    g = m.sub(t).mul(p),
                    y = W(W(ft(w, g).x, ft(w, g).y), ft(w, g).z),
                    M = ft(ft(W(w, g).x, W(w, g).y), W(w, g).z),
                    b = W(y, 0),
                    A = ft(M, s);
                return ts(A.greaterThan(b), () => {
                    const v = this.settings.steps,
                        k = A.sub(b).div(v),
                        z = Kr(Yr.xy),
                        S = this.toSun,
                        I = pe(e, S),
                        T = F(3 / (16 * Math.PI)).mul(I.mul(I).add(1)),
                        P = i.forward,
                        j = P.mul(P),
                        H = F(3 / (8 * Math.PI)).mul(F(1).sub(j)).mul(I.mul(I).add(1)).div(j.add(2).mul(Rs(W(j.add(1).sub(P.mul(I).mul(2)), 1e-4), 1.5))),
                        L = n.amount,
                        C = U(...ko).mul(i.rayleigh).mul(L),
                        q = U(...La).mul(i.ozone.mul(ko[1]).mul(i.rayleigh)).mul(L),
                        O = n.haze.mul(this.weather.haze),
                        D = n.hazeHeight.mul(this.weather.hazeHeight),
                        B = F($i).mul(i.haze).mul(O).mul(L),
                        $ = a.sunAir.mul(Math.PI).mul(n.glow),
                        G = a.skyRound.mul(n.fill).mul(n.glow),
                        V = F(1).div(et(S.abs().lessThan(U(1e-6)), U(1e-6), S)),
                        J = W(S.y, .002),
                        Q = (ct, it, Z) => Ft(ct.negate().div(Z)).mul(Z.div(J)).mul(F(1).sub(Ft(it.mul(J).negate().div(Z)))),
                        Y = this.shadowTexture;
                    u0(v, ({
                        i: ct
                    }) => {
                        const it = b.add(k.mul(F(ct).add(z))),
                            Z = t.add(e.mul(it)),
                            mt = W(Z.y, 0),
                            ot = n.feather,
                            lt = R(0, ot, Z.x).mul(R(0, ot, this.size.sub(Z.x))).mul(R(0, ot, Z.z)).mul(R(0, ot, this.size.sub(Z.z))).mul(R(0, ot.mul(3), n.top.sub(Z.y))),
                            xt = Ft(mt.negate().div(n.rayleighHeight)).mul(lt),
                            pt = Ft(mt.negate().div(D)).mul(lt),
                            Ht = C.mul(xt),
                            gt = B.mul(pt),
                            he = bh(Z),
                            fs = Ht.add(q.mul(xt)).add(gt.mul(Do)).add(he.density),
                            Fe = f.sub(Z).mul(V),
                            ue = m.sub(Z).mul(V),
                            be = W(ft(ft(W(Fe, ue).x, W(Fe, ue).y), W(Fe, ue).z), 0),
                            ee = C.add(q).mul(Q(mt, be, n.rayleighHeight)).add(B.mul(Do).mul(Q(mt, be, D)));
                        let de = Ft(ee.negate());
                        if (Y) {
                            const Le = this.shadowMatrix.mul(Mt(Z, 1)),
                                fe = Le.xyz.div(Le.w),
                                xe = U(fe.x, fe.y.oneMinus(), fe.z),
                                Ss = xe.x.greaterThanEqual(0).and(xe.x.lessThanEqual(1)).and(xe.y.greaterThanEqual(0)).and(xe.y.lessThanEqual(1)).and(xe.z.lessThanEqual(1)),
                                Je = Gt(Y, xe.xy).level(F(0)).compare(xe.z),
                                zs = et(Ss, Je, F(1));
                            de = de.mul(F(1).sub(n.shafts.mul(F(1).sub(zs))))
                        }
                        const Oe = $.mul(de).mul(Ht.mul(T).add(gt.mul(H))).add(G.mul(Ht.add(gt))).add(he.light.div(W(a.units, 1e-6)).mul(he.density)),
                            ut = Ft(fs.mul(k).negate());
                        d.addAssign(h.mul(Oe.mul(F(1).sub(ut)).div(W(fs, U(1e-9))))), h.mulAssign(ut), u.addAssign(he.density.mul(k))
                    })
                }), Mt(d.mul(a.units), u)
            })();
        return {
            through: this.through(t, e, s).mul(Ft(c.a.negate())),
            light: c.rgb
        }
    }
    through(t, e, s) {
        const n = this.uniforms,
            a = this.sky.air;
        return Ve(() => {
            const i = U(0, this.base, 0),
                r = U(this.size, n.top, this.size),
                c = F(1).div(et(e.abs().lessThan(U(1e-6)), U(1e-6), e)),
                l = i.sub(t).mul(c),
                h = r.sub(t).mul(c),
                d = W(W(ft(l, h).x, ft(l, h).y), ft(l, h).z),
                u = ft(ft(W(l, h).x, W(l, h).y), W(l, h).z),
                f = W(d, 0),
                m = W(ft(u, s), f),
                p = W(t.y.add(e.y.mul(f)), 0),
                w = W(t.y.add(e.y.mul(m)), 0),
                g = m.sub(f),
                y = k => {
                    const z = w.sub(p),
                        S = Ft(p.add(w).mul(.5).negate().div(k)),
                        I = k.mul(Ft(p.negate().div(k)).sub(Ft(w.negate().div(k)))).div(et(z.abs().lessThan(1), F(1), z));
                    return et(z.abs().lessThan(1), S, I).mul(g)
                },
                M = n.amount,
                b = y(n.rayleighHeight),
                A = y(n.hazeHeight.mul(this.weather.hazeHeight)),
                v = U(...ko).mul(a.rayleigh).add(U(...La).mul(a.ozone.mul(ko[1]).mul(a.rayleigh))).mul(b).add(F($i).mul(a.haze).mul(n.haze.mul(this.weather.haze)).mul(Do).mul(A)).mul(M);
            return le(Ft(v.negate()), 0, 1)
        })()
    }
}

function Sh(o, t) {
    const e = t.uniforms;
    o.section("sky", "Air volume", !0).bind(t.settings, "on", {
        label: "air volume",
        doc: "A box of air standing on the board, Rayleigh and Mie, shafts through it (off: the materials’ own air).",
        change: () => t.setOn(t.settings.on)
    }).bind(t.settings, "steps", {
        label: "steps",
        range: {
            min: 4,
            max: 64,
            step: 1
        },
        doc: "How many steps each pixel’s view through the air takes.",
        change: () => t.onCompose()
    }).uniform(e.amount, "thickness", {
        min: 0,
        max: 30,
        step: .1
    }, {
        doc: "How thick the air is, × Earth’s at sea level."
    }).uniform(e.top, "lid", {
        min: 300,
        max: 6e3,
        step: 10
    }, {
        doc: "How high the air reaches (m over the board’s sea level)."
    }).uniform(e.rayleighHeight, "rayleigh height", {
        min: 100,
        max: 8e3,
        step: 10
    }, {
        doc: "How fast the Rayleigh air thins going up (its scale height, m)."
    }).uniform(e.haze, "haze", {
        min: 0,
        max: 20,
        step: .05
    }, {
        doc: "The Mie haze, × Earth’s: it lies lower, in the valleys."
    }).uniform(e.hazeHeight, "haze height", {
        min: 20,
        max: 3e3,
        step: 5
    }, {
        doc: "How fast the haze thins going up (its scale height, m)."
    }).uniform(e.shafts, "shafts", {
        min: 0,
        max: 1,
        step: .01
    }, {
        doc: "How much the hills’ shadows cut the air’s sunlight."
    }).uniform(e.feather, "feather", {
        min: 0,
        max: 1e3,
        step: 5
    }, {
        doc: "How far in from the box’s sides (m) the air thins away."
    }).uniform(e.fill, "sky light", {
        min: 0,
        max: 3,
        step: .01
    }, {
        doc: "The sky’s own light in the air (what more scattering adds)."
    }).uniform(e.glow, "glow", {
        min: 0,
        max: 4,
        step: .01
    }, {
        doc: "How bright what the air scatters is."
    })
}
const zh = {
        shallow: "#5ab8a6",
        deep: "#1b6b8f",
        foam: "#eef3ee"
    },
    Gi = (o, t = new Wt) => t.set(o).convertSRGBToLinear(),
    Th = 256;

function Ih(o = Th) {
    const t = bs(o, 6, 4, 21),
        e = bs(o, 9, 3, 23),
        s = new Float32Array(o * o);
    for (let c = 0; c < s.length; c++) {
        const l = 1 - Math.abs(e[c] * 2 - 1);
        s[c] = t[c] * .55 + l * l * .45
    }
    const n = new Float32Array(o * o),
        a = new Float32Array(o * o);
    let i = 1e-6;
    for (let c = 0; c < o; c++)
        for (let l = 0; l < o; l++) {
            const h = (f, m) => s[(m + o) % o * o + (f + o) % o],
                d = (h(l + 1, c) - h(l - 1, c)) * .5 * o,
                u = (h(l, c + 1) - h(l, c - 1)) * .5 * o;
            n[c * o + l] = d, a[c * o + l] = u, i = Math.max(i, Math.abs(d), Math.abs(u))
        }
    const r = 1 / (i * .4);
    for (let c = 0; c < n.length; c++) n[c] = .5 + .5 * Math.max(-1, Math.min(1, n[c] * r)), a[c] = .5 + .5 * Math.max(-1, Math.min(1, a[c] * r));
    return Zn([n, a, bs(o, 8, 4, 25), bs(o, 4, 3, 27)], o)
}
class Ph {
    constructor() {
        x(this, "colours", {
            ...zh
        });
        x(this, "c");
        x(this, "u", {
            deepAt: E(3.5),
            clarity: E(.45),
            most: E(.97),
            edge: E(1.2),
            foam: E(.4),
            foamWidth: E(1.6),
            ripple: E(.25),
            rippleScale: E(9),
            flow: E(1),
            wind: E(.25),
            gloss: E(.1),
            farGloss: E(.2),
            reflect: E(2),
            flooded: E(.55),
            table: E(0),
            nightDim: E(.65)
        });
        x(this, "tile");
        this.tile = Ih(), this.c = Object.fromEntries(Object.entries(this.colours).map(([t, e]) => [t, E(Gi(e))]))
    }
    applyColours() {
        for (const [t, e] of Object.entries(this.colours)) Gi(e, this.c[t].value)
    }
    ripples(t, e, s, n) {
        const a = Math.cos(n),
            i = Math.sin(n),
            r = t.sub(e),
            c = kt(r.x.mul(a).sub(r.y.mul(i)), r.x.mul(i).add(r.y.mul(a))).div(s).add(kt(.31 * n, .17)),
            l = Gt(this.tile, c),
            h = l.xy.sub(.5).mul(2);
        return {
            slope: kt(h.x.mul(a).add(h.y.mul(i)), h.x.mul(-i).add(h.y.mul(a))),
            foam: l.z,
            slow: l.w
        }
    }
    surface(t, e, s, n) {
        const a = this.u,
            i = this.c,
            r = new d0({
                metalness: 0,
                ior: 1.333,
                transparent: !0,
                depthWrite: !1
            }),
            c = _e.xz,
            l = ce(Os(c)),
            h = (it, Z) => Gt(it, Z).level(F(0)),
            d = c.div(e.cellM).add(kt(e.corner[0] + .5, e.corner[1] + .5)).div(e.size),
            u = h(e.land, d),
            f = h(e.water, d),
            {
                river: m,
                sea: p
            } = t.waterline(u, f, c, l),
            w = vt("ground", "float"),
            g = W(vt("level", "float").add(a.table), w.add(vt("trickle", "float")));
        r.positionNode = U(Ha.x, g, Ha.z);
        const y = this.ripples(c, kt(0), F(23), 2.9).slow.sub(.5),
            M = no(g.sub(w)).add(y.mul(.05)),
            b = W(M, 0).div(Ge.slope),
            A = R(0, Ge.mouth, p).mul(F(1).sub(R(.1, .4, m))),
            v = f.zw.mul(A).mul(a.flow),
            k = 3,
            z = this.ripples(c, kt(0), F(61), .4),
            S = Bt(s.div(k).add(z.slow)),
            I = Bt(S.add(.5)),
            T = F(1).sub(S.mul(2).sub(1).abs()),
            P = kt(.6, .8).mul(s.mul(a.wind)),
            j = it => v.mul(it.sub(.5).mul(k)).add(P),
            H = (it, Z) => {
                const mt = this.ripples(c, j(S), it, Z),
                    ot = this.ripples(c, j(I), it, Z + .9);
                return {
                    slope: N(ot.slope, mt.slope, T),
                    foam: N(ot.foam, mt.foam, T)
                }
            },
            L = H(a.rippleScale, 1.1),
            C = H(a.rippleScale.mul(.37), 2.3),
            q = kh(c, l),
            O = L.slope.add(C.slope.mul(.6)).mul(a.ripple).add(q.xy),
            D = Nt(U(O.x.negate(), 1, O.y.negate()));
        r.normalNode = oa.mul(Mt(D, 0)).xyz.normalize();
        const B = W(a.foamWidth, l.mul(2)),
            $ = R(0, B.mul(.3), b).mul(F(1).sub(R(B.mul(.45), B, b))),
            G = R(.3, .75, z.foam.mul(.75).add(L.foam.mul(.25))),
            V = $.mul(N(F(.3), F(1), G)).mul(a.foam).mul(ft(a.foamWidth.div(B), 1)),
            J = F(1).sub(Ft(M.negate().div(a.deepAt)));
        r.colorNode = N(N(i.shallow, i.deep, J), i.foam, W(V, q.w)).mul(F(1).sub(n.mul(a.nightDim)));
        const Q = R(0, W(a.edge, l.mul(1.5)), b),
            Y = Gt(e.use, c.div(e.board)).xy,
            ct = ft(F(1).sub(Ft(M.negate().div(a.clarity))), N(a.most, a.flooded, W(Y.x, Y.y)));
        return r.opacityNode = W(ct, V).mul(Q), r.roughnessNode = N(W(N(a.gloss, a.farGloss, R(.08, .5, l.div(a.rippleScale))), q.z.mul(.3)), F(.6), V), r.specularColorNode = U(a.reflect), r.receivedShadowPositionNode = _e.add(U(0, 2.5, 0)), r
    }
    side() {
        const t = this.u,
            e = this.c,
            s = new us({
                roughness: .2,
                transparent: !0,
                depthWrite: !1,
                side: xs
            }),
            n = W(vt("top", "float").sub(_e.y), 0),
            a = F(1).sub(Ft(n.negate().div(t.deepAt))),
            i = F(1).sub(R(0, .25, n)).mul(.35);
        return s.colorNode = N(N(e.shallow, e.deep, a.mul(.6).add(.4)), e.foam, i), s.opacityNode = N(F(.75), t.most, a), s
    }
    dispose() {
        this.tile.dispose()
    }
}
const Fh = [
        ["deepAt", "deep at (m)", .5, 20, .1, "How deep the water is (m) for its deep colour, most of the way"],
        ["clarity", "clarity (m)", .1, 8, .05, "How far down the bed shows (m): there, two thirds hidden"],
        ["most", "hides at most", .3, 1, .01, "The most of the bed the water hides, however deep (1: none shows)"],
        ["edge", "edge (m)", .1, 8, .1, "How softly the water’s edge fades onto the bank (m)"],
        ["foam", "foam", 0, 1.5, .01, "How much the foam along the water’s edge shows (0: none)"],
        ["foamWidth", "foam width (m)", .2, 6, .1, "How wide the foam’s line is (m)"],
        ["ripple", "ripples", 0, 1.5, .01, "How strong the ripples are (0: a mirror)"],
        ["rippleScale", "ripple size (m)", 1, 40, .1, "How big the larger ripples are (m across; the smaller about a third)"],
        ["flow", "flow", 0, 4, .01, "How fast the rivers carry their ripples (× their current)"],
        ["wind", "wind (m/s)", 0, 2, .01, "How fast the lakes’ ripples drift in the wind"],
        ["gloss", "roughness", 0, .5, .005, "How rough the water is close in (0: a mirror; the sun’s glints sharp)"],
        ["farGloss", "far roughness", 0, .8, .005, "How rough it is far off, where the ripples are under a pixel (the glints spread)"],
        ["reflect", "reflection", 0, 10, .01, "How much of the sky (and the sun) it reflects looking down on it, × water’s own (1); towards the horizon, all of it"],
        ["flooded", "over roads", 0, 1, .01, "The most the water hides of what’s built under it (roads, yards, fields), so a flooded road still shows"],
        ["nightDim", "night dim", 0, 1, .01, "How much darker the water’s colour goes by night and at dusk (0: not at all; the sky in it stays)"]
    ],
    _i = {
        shallow: "The water in its shallows",
        deep: "Deep water",
        foam: "The foam along its edge"
    };

function cf(o, t, e = "land", s) {
    const n = o.section(e, "Water");
    s && n.bind(s, "waterTable", {
        label: "water table (m)",
        range: {
            min: -20,
            max: 30,
            step: .1
        },
        doc: "The groundwater, over the land’s own waters (0): raised, the low ground by the water fills and the streams widen; lowered, the shallows and the wet ground drain (the frame’s W.T. handle drags it).",
        change: () => s.setWaterTable(s.waterTable)
    });
    for (const [i, r, c, l, h, d] of Fh) n.uniform(t.u[i], r, {
        min: c,
        max: l,
        step: h
    }, {
        doc: d
    });
    const a = o.section(e, "Water: colours");
    for (const i of Object.keys(_i)) a.bind(t.colours, i, {
        doc: _i[i],
        change: () => t.applyColours()
    })
}
const Eh = {
        lush: "#56733a",
        green: "#6d8443",
        olive: "#7f8248",
        straw: "#a39d70",
        soil: "#86704f",
        flowerYellow: "#e2c440",
        flowerWhite: "#e9e7dd",
        flowerBlue: "#7d92d4",
        litter: "#6b5338",
        litterDark: "#3b2f21",
        moss: "#4c5728",
        rock: "#7c766e",
        rockWarm: "#8f765c",
        rockDark: "#57514b",
        lichen: "#8d8c66",
        sand: "#b3a888",
        wetSand: "#7d7058",
        mud: "#4a3f2f",
        gravel: "#8a8170",
        worn: "#9b7a57",
        bed: "#8a7f63"
    },
    Wi = (o, t = new Wt) => t.set(o).convertSRGBToLinear();
class Vi {
    constructor() {
        x(this, "textures");
        x(this, "colours", {
            ...Eh
        });
        x(this, "c");
        x(this, "u", {
            broadScale: E(1400),
            driftScale: E(190),
            clumpScale: E(26),
            fineScale: E(3.4),
            tuftScale: E(.85),
            speckScale: E(2.6),
            dryness: E(.34),
            dryVariety: E(.9),
            wetGreen: E(.55),
            heightDry: E(.2),
            slopeDry: E(.5),
            dryPatches: E(.25),
            clumpContrast: E(.3),
            fineContrast: E(.2),
            flowers: E(.6),
            flowerPatches: E(.4),
            moss: E(.35),
            canopyShade: E(.2),
            litterContrast: E(.35),
            strataSpacing: E(7),
            strata: E(.6),
            cracks: E(.5),
            lichen: E(.4),
            bank: E(.1),
            beach: E(.14),
            wetMargin: E(.035),
            shoreWobble: E(.035),
            wear: E(.85),
            relief: E(1),
            reliefMeadow: E(.35),
            reliefLitter: E(.5),
            reliefRock: E(1.1),
            reliefSand: E(.25)
        });
        this.textures = gh(), this.c = Object.fromEntries(Object.entries(this.colours).map(([t, e]) => [t, E(Wi(e))]))
    }
    applyColours() {
        for (const [t, e] of Object.entries(this.colours)) Wi(e, this.c[t].value)
    }
    tile(t, e, s, n, a, i) {
        const r = Math.cos(n),
            c = Math.sin(n),
            l = kt(e.x.mul(r).sub(e.y.mul(c)), e.x.mul(c).add(e.y.mul(r))).div(s).add(kt(...a));
        if (i) return Gt(t, l);
        const h = W(f0(F(hc * .6).div(s)), 0);
        return Gt(t, l).level(h)
    }
    patch(t, e, s, n, a, i, r) {
        const c = r.rg.sub(.5).mul(s).mul(.7),
            l = this.tile(t, e.add(c), s, n, a, i),
            h = this.tile(t, e.sub(c.yx), s.mul(1.37), n + 2.4, [a[1] + .31, a[0] + .57], i),
            d = R(.4, .6, r.g.mul(.6).add(r.r.mul(.4))),
            u = d.mul(d).add(d.oneMinus().mul(d.oneMinus())).sqrt();
        return N(l, h, d).sub(.5).div(u).add(.5)
    }
    waterline(t, e, s, n) {
        const a = e.x,
            i = ft(a, et(a.lessThan(1.5), is(t.z).sub(W(t.w.mul(.5), ec)), F(8))),
            r = t.y,
            c = this.tile(this.textures.noise, s, F(23), 3.3, [.21, .57], n).g.mul(this.u.shoreWobble);
        return {
            river: i,
            sea: r,
            shore: ft(i, r).add(c),
            wobble: c
        }
    }
    slopeOf(t, e) {
        const s = t.xy.sub(.5).mul(2),
            n = Math.cos(e),
            a = Math.sin(e);
        return kt(s.x.mul(n).add(s.y.mul(a)), s.x.mul(-a).add(s.y.mul(n)))
    }
    paint(t, e) {
        const {
            p: s,
            height: n,
            slope: a,
            px: i
        } = t, r = this.u, c = this.c, l = this.textures, h = (nn, da) => Gt(nn, da).level(F(0)), d = s.div(e.cellM).add(kt(e.corner[0] + .5, e.corner[1] + .5)).div(e.size), u = h(e.land, d), f = h(e.water, d), m = h(e.cover, d), p = h(e.keep, d).r, w = h(e.use, s.div(e.board)).xy, g = this.patch(l.noise, s, r.broadScale, .7, [.13, .71], i, this.tile(l.noise, s, r.broadScale.mul(2.3), 3.9, [.83, .29], i)), y = this.patch(l.noise, s, r.driftScale, 2.1, [.37, .19], i, g), M = this.patch(l.noise, s, r.clumpScale, 4, [.61, .43], i, y), b = i ? this.patch(l.noise, s, r.fineScale, 5.3, [.29, .83], i, M) : Mt(.5, .5, .5, .5), A = i ? this.tile(l.noise, s, r.tuftScale, 1.2, [.77, .07], i) : Mt(.5, .5, .5, .5), v = i ? this.tile(l.speckle, s, r.speckScale, .4, [.5, .5], i) : Mt(0), k = this.waterline(u, f, s, i), z = k.sea, S = h(e.rise, s.div(e.board).mul(e.riseSize - 1).add(.5).div(e.riseSize)).r, I = S.sub(e.table), T = W(I.div(Ge.slope * Vt).add(k.wobble), k.shore.sub(is(e.table).mul(3))), P = R(0, -.6, S).mul(R(.01, .06, T)), j = y.g.sub(.5).mul(.07).add(M.g.sub(.5).mul(.05)), H = k.river.add(j.mul(.15)), L = z.add(j), C = W(R(.25, .75, m.a), R(.34, .56, a.add(y.r.sub(.5).mul(.12)))), q = p.mul(F(1).sub(C)).mul(R(.02, .12, H)).mul(R(.04, .2, L)).mul(R(.02, .1, T)), O = R(.25, .85, q), D = W(F(1).sub(R(.12, 1.1, H)), F(1).sub(R(.25, 1.6, L)).mul(.7)), B = le(r.dryness.add(g.r.sub(.5).mul(1.2).mul(r.dryVariety)).add(y.r.sub(.5).mul(.7).mul(r.dryVariety)).add(M.r.sub(.5).mul(.35).mul(r.dryVariety).mul(F(1).sub(R(.12, .4, a).mul(.7)))).add(R(140, 420, n).mul(r.heightDry)).add(R(.03, .3, a).mul(r.slopeDry).mul(.4)).sub(D.mul(r.wetGreen)), 0, 1), $ = N(N(N(c.lush, c.green, R(0, .4, B)), c.olive, R(.35, .72, B)), c.straw, R(.68, 1, B)), G = F(1).sub(R(.12, .4, a).mul(.7)), V = r.clumpContrast.mul(G), J = N($, c.olive, M.g.sub(.45).max(0).mul(.5)).mul(F(1).add(M.r.sub(.5).mul(2).mul(V))).mul(F(1).add(y.g.sub(.5).mul(V))), Q = R(F(.92).sub(r.dryPatches.mul(.3)), F(1.02).sub(r.dryPatches.mul(.3)), y.g.mul(.45).add(M.r.mul(.35)).add(B.mul(.3))).mul(r.dryPatches.min(1).mul(.85)), Y = N(J, N(c.soil, c.straw, .35), Q), ct = Y.mul(F(1).add(b.r.sub(.5).mul(2).mul(r.fineContrast).mul(G))).mul(F(1).add(A.r.sub(.5).mul(1.6).mul(r.fineContrast))), it = nn => R(F(1).sub(r.flowerPatches), F(1.2).sub(r.flowerPatches), nn), Z = F(1).sub(B.mul(.6)).mul(F(1).sub(Q)).mul(r.flowers), mt = it(M.g.mul(.7).add(y.r.mul(.3))), ot = it(M.r.mul(.6).add(y.g.oneMinus().mul(.4))), lt = it(M.g.oneMinus().mul(.6).add(g.g.mul(.4))), pt = N(N(N(ct, c.flowerYellow, v.r.mul(mt).mul(Z)), c.flowerWhite, v.g.mul(ot).mul(Z).mul(.75)), c.flowerBlue, v.b.mul(lt).mul(Z).mul(.7)), Ht = b.r.mul(.5).add(A.b.oneMinus().mul(.5)), gt = N(c.litterDark, c.litter, R(.2, .85, Ht.mul(r.litterContrast).add(F(.5).mul(F(1).sub(r.litterContrast))))), he = R(F(1).sub(r.moss), F(1.2).sub(r.moss), M.g.mul(.7).add(b.g.mul(.3))), fs = N(gt, c.moss, he.mul(.75)).mul(F(1).sub(R(.5, 1, q).mul(r.canopyShade))), Fe = n.div(r.strataSpacing).add(y.r.sub(.5).mul(2.2)).add(M.r.sub(.5).mul(.5)), ue = ge(Fe), be = Bt(Fe), ee = nn => {
            const da = Bt(Ut(nn.mul(12.9898)).mul(43758.5453)),
                Yc = Bt(Ut(nn.mul(78.233)).mul(12543.13));
            return N(N(c.rock, c.rockWarm, R(.45, .9, da)), c.rockDark, R(.6, 1, Yc).mul(.8))
        }, de = i ? Os(Fe) : F(1), Oe = N(ee(ue.sub(1)), ee(ue), R(0, W(de.mul(1.5), .12), be)), Le = N(c.rock, Oe, r.strata.mul(F(1).sub(R(.35, .9, de)))).mul(F(1).sub(R(.12, 0, b.a).mul(r.cracks).mul(.55))).mul(F(1).add(b.r.sub(.5).mul(.3))), fe = F(1).sub(R(.25, .55, a)), xe = N(Le, c.lichen, fe.mul(R(.5, .75, M.g)).mul(r.lichen)), Ss = R(.1, .45, C).mul(F(1).sub(R(.6, .95, C))), Je = N(pt, fs, O), zs = N(N(c.sand, c.wetSand, .4), c.mud, .45), Bs = N(Je, zs, m.b), Ne = R(-.02, .02, k.river.sub(z)), sn = N(r.bank, r.beach, Ne), Ee = R(-.3, .4, j.mul(14)), Ce = R(.004, -.012, T), Ts = R(r.wetMargin, 0, T), X = W(R(sn, sn.mul(.3), T).mul(Ee), Ts), It = N(N(c.gravel, c.sand, b.g.mul(.6).add(Ne.mul(.3))).mul(F(1).sub(v.a.mul(M.g).mul(.2))), N(c.mud, c.wetSand, b.g.mul(.35)), Ts), St = N(Bs, It, X.mul(.85)), Ct = N(c.bed, c.mud, R(.4, .8, b.g)).mul(F(1).sub(R(0, -.2, T).mul(.35))), Be = N(N(St, N(c.bed, c.straw, R(.1, .6, T).mul(.35)), P.mul(.75)), Ct, Ce), ss = N(Be, N(c.gravel, c.rockDark, v.a), Ss.mul(.35).mul(F(1).sub(Ce))), Is = N(ss, xe, C), fi = w.y.mul(r.wear).mul(F(1).sub(C)), Dc = N(Is, N(Is, c.straw, .45), R(.05, .5, fi)), Uc = N(Dc, c.worn.mul(F(1).add(b.r.sub(.5).mul(.2))), R(.5, .95, fi.add(M.r.sub(.5).mul(.25)).add(b.g.sub(.5).mul(.2)))), $c = N(Uc, Ct, Ce.mul(C)), Gc = N(F(.95), F(.45), W(Ts, Ce)), _c = i ? this.slopeOf(this.tile(l.relief, s, r.fineScale, 5.3, [.29, .83], i), 5.3).add(this.slopeOf(this.tile(l.relief, s, r.tuftScale, 1.2, [.77, .07], i), 1.2).mul(.6)) : kt(0), Wc = N(N(N(r.reliefMeadow, r.reliefLitter, O), r.reliefSand, W(X, Ce)), r.reliefRock, C).mul(r.relief), Vc = F(1).sub(O).mul(F(1).sub(m.b)).mul(F(1).sub(X)).mul(F(1).sub(C)).mul(R(.02, .06, H)).mul(R(.03, .08, T)).mul(F(1).sub(P.mul(.6))).mul(F(1).sub(Q.mul(.8))), Kc = N(F(1.2), F(.55), B).mul(F(1).sub(R(.6, 1.5, q).mul(.3)));
        return {
            albedo: $c,
            roughness: Gc,
            relief: _c.mul(Wc),
            meadow: Vc,
            grass: Y,
            lush: Kc,
            use: w,
            flowers: Mt(mt, ot, lt, Z),
            patches: kt(M.r, y.r)
        }
    }
    static detailNormal(t, e) {
        return Nt(U(t.x.sub(e.x), t.y, t.z.sub(e.y)))
    }
    dispose() {
        for (const t of Object.values(this.textures)) t.dispose()
    }
}
const Ot = 2048,
    io = o => Math.min(1, Math.max(0, o)),
    ps = (o, t, e) => {
        const s = io((e - o) / (t - o));
        return s * s * (3 - 2 * s)
    };
class vo {
    constructor() {
        x(this, "values", new Map);
        x(this, "x0", 1 / 0);
        x(this, "y0", 1 / 0);
        x(this, "x1", -1 / 0);
        x(this, "y1", -1 / 0)
    }
    put(t, e, s, n) {
        if (t < 0 || e < 0 || t >= Ot || e >= Ot) return;
        const a = Math.round(io(s) * 255),
            i = Math.round(io(n) * 255);
        if (!a && !i) return;
        const r = e * Ot + t,
            c = this.values.get(r);
        c === void 0 ? (this.values.set(r, a << 8 | i), this.x0 = Math.min(this.x0, t), this.y0 = Math.min(this.y0, e), this.x1 = Math.max(this.x1, t), this.y1 = Math.max(this.y1, e)) : this.values.set(r, Math.max(c >> 8, a) << 8 | Math.max(c & 255, i))
    }
    done() {
        if (!this.values.size) return null;
        const t = new Uint32Array(this.values.size),
            e = new Uint8Array(this.values.size * 2);
        let s = 0;
        for (const [n, a] of this.values) t[s] = n, e[s * 2] = a >> 8, e[s * 2 + 1] = a & 255, s++;
        return {
            x0: this.x0,
            y0: this.y0,
            x1: this.x1,
            y1: this.y1,
            index: t,
            values: e
        }
    }
}
class jh {
    constructor(t) {
        x(this, "patch");
        x(this, "texel");
        x(this, "data", new Uint8Array(Ot * Ot * 2));
        x(this, "texture");
        x(this, "version", 0);
        x(this, "stamps", new Map);
        x(this, "dirty", null);
        x(this, "sent", !1);
        this.patch = t, this.texel = t.size / Ot;
        const e = new Hn(this.data, Ot, Ot, m0, Tn);
        e.minFilter = ye, e.magFilter = ye, e.wrapS = Pn, e.wrapT = Pn, e.generateMipmaps = !1, e.needsUpdate = !0, this.texture = e
    }
    toTexel(t, e) {
        return [t / this.texel, e / this.texel]
    }
    set(t, e, s = 1) {
        const n = this.stamps.get(t);
        if (!e || s <= 0) {
            if (!n) return;
            this.stamps.delete(t), this.redo(n.shape);
            return
        }
        n && n.shape === e && n.strength === s || (this.stamps.set(t, {
            shape: e,
            strength: s
        }), n && n.shape !== e && this.redo(n.shape), this.redo(e))
    }
    has(t) {
        return this.stamps.has(t)
    }
    shape(t) {
        var e;
        return ((e = this.stamps.get(t)) == null ? void 0 : e.shape) ?? null
    }
    at(t, e) {
        const s = Math.min(Ot - 1.001, Math.max(0, t / this.texel - .5)),
            n = Math.min(Ot - 1.001, Math.max(0, e / this.texel - .5)),
            a = Math.floor(s),
            i = Math.floor(n),
            r = s - a,
            c = n - i,
            l = this.data,
            h = [0, 0];
        for (let d = 0; d < 2; d++) {
            const u = l[(i * Ot + a) * 2 + d],
                f = l[(i * Ot + a + 1) * 2 + d],
                m = l[((i + 1) * Ot + a) * 2 + d],
                p = l[((i + 1) * Ot + a + 1) * 2 + d];
            h[d] = ((u * (1 - r) + f * r) * (1 - c) + (m * (1 - r) + p * r) * c) / 255
        }
        return h
    }
    redo(t) {
        const {
            x0: e,
            y0: s,
            x1: n,
            y1: a
        } = t, i = this.data;
        for (let c = s; c <= a; c++) i.fill(0, (c * Ot + e) * 2, (c * Ot + n + 1) * 2);
        for (const {
                shape: c,
                strength: l
            }
            of this.stamps.values()) {
            if (c.x1 < e || c.x0 > n || c.y1 < s || c.y0 > a) continue;
            const {
                index: h,
                values: d
            } = c;
            for (let u = 0; u < h.length; u++) {
                const f = h[u],
                    m = f % Ot,
                    p = (f - m) / Ot;
                if (m < e || m > n || p < s || p > a) continue;
                const w = Math.round(d[u * 2] * l),
                    g = Math.round(d[u * 2 + 1] * l);
                w > i[f * 2] && (i[f * 2] = w), g > i[f * 2 + 1] && (i[f * 2 + 1] = g)
            }
        }
        this.version++;
        const r = this.dirty;
        this.dirty = r ? [Math.min(r[0], e), Math.min(r[1], s), Math.max(r[2], n), Math.max(r[3], a)] : [e, s, n, a]
    }
    flush(t) {
        var h, d;
        const e = this.dirty;
        if (!e) return;
        const s = t.backend,
            n = s == null ? void 0 : s.device,
            a = this.sent ? (d = (h = s == null ? void 0 : s.get) == null ? void 0 : h.call(s, this.texture)) == null ? void 0 : d.texture : void 0;
        if (!n || !a) {
            this.texture.needsUpdate = !0, this.sent = !0, this.dirty = null;
            return
        }
        const [i, r, c, l] = e;
        n.queue.writeTexture({
            texture: a,
            origin: {
                x: i,
                y: r,
                z: 0
            }
        }, this.data, {
            offset: (r * Ot + i) * 2,
            bytesPerRow: Ot * 2
        }, {
            width: c - i + 1,
            height: l - r + 1,
            depthOrArrayLayers: 1
        }), this.dirty = null
    }
    road(t, e, s) {
        const n = new vo,
            a = e / 2,
            i = Math.max(a + s, a + 1.6),
            r = this.texel,
            c = new Map;
        for (let l = 1; l < t.length; l++) {
            const [h, d] = t[l - 1], [u, f] = t[l], m = Math.floor((Math.min(h, u) - i) / r), p = Math.ceil((Math.max(h, u) + i) / r), w = Math.floor((Math.min(d, f) - i) / r), g = Math.ceil((Math.max(d, f) + i) / r), y = u - h, M = f - d, b = y * y + M * M;
            for (let A = w; A <= g; A++)
                for (let v = m; v <= p; v++) {
                    const k = (v + .5) * r,
                        z = (A + .5) * r,
                        S = b > 0 ? io(((k - h) * y + (z - d) * M) / b) : 0,
                        I = Math.hypot(k - h - y * S, z - d - M * S);
                    if (I > i) continue;
                    const T = A * Ot + v,
                        P = c.get(T);
                    (P === void 0 || I < P) && c.set(T, I)
                }
        }
        for (const [l, h] of c) {
            const d = l % Ot,
                u = (l - d) / Ot,
                f = 1 - ps(a * .85, i, h);
            n.put(d, u, 1 - ps(a + .3, a + 1.4, h), f * f)
        }
        return n.done()
    }
    stead(t, e, s, n, a, i) {
        const r = new vo,
            c = this.texel,
            l = s / 2,
            h = Math.floor((t - l) / c),
            d = Math.ceil((t + l) / c),
            u = Math.floor((e - l) / c),
            f = Math.ceil((e + l) / c),
            m = p => Math.min(a - 1.001, Math.max(0, p / s * a - .5));
        for (let p = u; p <= f; p++)
            for (let w = h; w <= d; w++) {
                const g = (w + .5) * c - (t - l),
                    y = (p + .5) * c - (e - l);
                if (g < 0 || y < 0 || g > s || y > s) continue;
                const M = m(g),
                    b = m(y),
                    A = Math.floor(M),
                    v = Math.floor(b),
                    k = M - A,
                    z = b - v,
                    S = L => {
                        const C = n[(v * a + A) * 4 + L],
                            q = n[(v * a + A + 1) * 4 + L],
                            O = n[((v + 1) * a + A) * 4 + L],
                            D = n[((v + 1) * a + A + 1) * 4 + L];
                        return (C * (1 - k) + q * k) * (1 - z) + (O * (1 - k) + D * k) * z
                    },
                    I = S(1),
                    T = S(2),
                    P = n[(Math.round(b) * a + Math.round(M)) * 4 + 3] ?? 0;
                let j = ps(1.2, -.6, I),
                    H = j;
                if (P > .5) {
                    const L = Math.floor((P - 1) / 64),
                        C = ps(.6, -.8, T),
                        q = i.has(L);
                    H = Math.max(H, C * (q ? .2 : 1)), q && (j = Math.max(j, C * .6))
                }
                r.put(w, p, H, j)
            }
        return r.done()
    }
    lot(t) {
        const e = new vo;
        for (const n of [t.building, ...t.extras ?? []]) this.rect(e, n.at, n.angle, n.width + 3, n.depth + 3, 1.5, 1, 1);
        const s = t.plot ?? t.at;
        return this.rect(e, s, t.angle, t.frontage, t.depth, 3, .25, .3), this.line(e, t.front, t.building.at, .8, 1.2, .9, .9), t.garden && this.rows(e, t.garden), e.done()
    }
    rows(t, e) {
        const s = this.texel,
            n = Math.cos(e.angle),
            a = Math.sin(e.angle),
            i = Math.hypot(e.width, e.depth) / 2 + 1;
        for (let r = Math.floor((e.at[1] - i) / s); r <= (e.at[1] + i) / s; r++)
            for (let c = Math.floor((e.at[0] - i) / s); c <= (e.at[0] + i) / s; c++) {
                const l = (c + .5) * s - e.at[0],
                    h = (r + .5) * s - e.at[1],
                    d = l * n + h * a,
                    u = -l * a + h * n,
                    f = Math.max(Math.abs(u) - e.width / 2, Math.abs(d) - e.depth / 2),
                    m = 1 - ps(-.5, .8, f);
                if (m <= 0) continue;
                const p = .5 + .5 * Math.cos(u / 1.6 * Math.PI * 2);
                t.put(c, r, m, m * (.25 + .65 * ps(.35, .65, p)))
            }
    }
    square(t, e) {
        const s = new vo,
            n = this.texel,
            a = e + 3;
        for (let i = Math.floor((t[1] - a) / n); i <= (t[1] + a) / n; i++)
            for (let r = Math.floor((t[0] - a) / n); r <= (t[0] + a) / n; r++) {
                const c = Math.hypot((r + .5) * n - t[0], (i + .5) * n - t[1]),
                    l = 1 - ps(e - 2, e + 3, c);
                s.put(r, i, l, l)
            }
        return s.done()
    }
    rect(t, e, s, n, a, i, r, c) {
        const l = this.texel,
            h = Math.cos(s),
            d = Math.sin(s),
            u = Math.hypot(n, a) / 2 + i;
        for (let f = Math.floor((e[1] - u) / l); f <= (e[1] + u) / l; f++)
            for (let m = Math.floor((e[0] - u) / l); m <= (e[0] + u) / l; m++) {
                const p = (m + .5) * l - e[0],
                    w = (f + .5) * l - e[1],
                    g = p * h + w * d,
                    y = -p * d + w * h,
                    M = Math.max(Math.abs(y) - n / 2, Math.abs(g) - a / 2),
                    b = 1 - ps(-i * .5, i, M);
                b > 0 && t.put(m, f, b * r, b * c)
            }
    }
    line(t, e, s, n, a, i, r) {
        const c = this.texel,
            l = n + a,
            h = s[0] - e[0],
            d = s[1] - e[1],
            u = h * h + d * d;
        for (let f = Math.floor((Math.min(e[1], s[1]) - l) / c); f <= (Math.max(e[1], s[1]) + l) / c; f++)
            for (let m = Math.floor((Math.min(e[0], s[0]) - l) / c); m <= (Math.max(e[0], s[0]) + l) / c; m++) {
                const p = (m + .5) * c,
                    w = (f + .5) * c,
                    g = u > 0 ? io(((p - e[0]) * h + (w - e[1]) * d) / u) : 0,
                    y = Math.hypot(p - e[0] - h * g, w - e[1] - d * g),
                    M = 1 - ps(n, l, y);
                M > 0 && t.put(m, f, M * i, M * r)
            }
    }
    dispose() {
        this.texture.dispose()
    }
}
const Ao = sc,
    rn = -70,
    So = (o, t, e) => U(o ** 2.2, t ** 2.2, e ** 2.2);

function Bn(o, t, e, s) {
    const n = new Hn(o, t, t, e, s);
    return n.minFilter = ye, n.magFilter = ye, n.generateMipmaps = !1, n.needsUpdate = !0, n
}

function Hh(o, t, e, s = 0) {
    let n = F(0),
        a = .5,
        i = 1;
    for (let r = 0; r < t; r++) {
        const c = F(1).sub(R(.2, .45, e.mul(i)));
        n = n.add(Fn(U(o.mul(i), s + r * 7.1)).mul(c.mul(a))), a *= .5, i *= 2.03
    }
    return n.mul(1.6)
}
class Rh {
    constructor(t, e = null) {
        x(this, "group", new ds);
        x(this, "board");
        x(this, "sun");
        x(this, "sky");
        x(this, "textures");
        x(this, "look");
        x(this, "use");
        x(this, "heights");
        x(this, "heightSide");
        x(this, "hour", 15.5);
        x(this, "uniforms", {
            time: E(0),
            night: E(0)
        });
        x(this, "waterLook");
        x(this, "water");
        x(this, "level0");
        x(this, "trickle");
        x(this, "wet");
        x(this, "steps");
        x(this, "rise");
        x(this, "reach", 0);
        x(this, "tableMoved", !1);
        x(this, "reshapeTimer", 0);
        x(this, "reshapedAt", 0);
        x(this, "ground");
        x(this, "waterMesh");
        x(this, "sides", []);
        x(this, "keepDirty", !1);
        x(this, "air");
        x(this, "sunLit", new Wt);
        this.board = t, this.air = e;
        const {
            land: s,
            spec: n
        } = t, a = s.size, i = s.planet.faces[n.face], r = m => {
            const p = new Uint16Array(m.length);
            for (let w = 0; w < m.length; w++) p[w] = Xn.toHalfFloat(m[w]);
            return p
        };
        this.textures = {
            land: Bn(r(i.land), a, Ys, Hs),
            water: Bn(r(i.water), a, Ys, Hs),
            cover: Bn(i.cover, a, Ys, Tn),
            keep: Bn(s.keep[n.face], dt, Mi, Tn)
        }, this.look = new Vi, this.use = new jh(t), this.heightSide = Math.round(t.size / Ao) + 1, this.heights = new Float32Array(this.heightSide * this.heightSide);
        const c = this.groundGeometry();
        this.waterLook = new Ph;
        const l = this.heightSide;
        this.level0 = new Float32Array(l * l), this.trickle = new Float32Array(l * l), this.wet = new Uint8Array(l * l), this.steps = new Uint16Array(l * l), this.rise = Bn(new Uint16Array(l * l), l, Mi, Hs), this.waterLevels(), this.ground = new Ke(c, this.groundMaterial()), this.ground.receiveShadow = !0, this.ground.castShadow = !0, this.group.add(this.ground), this.waterMesh = new Ke(this.waterGeometry(), this.waterLook.surface(this.look, this.maps(), this.uniforms.time, this.uniforms.night)), this.waterMesh.receiveShadow = !0, this.group.add(this.waterMesh);
        for (const m of this.sideMeshes()) this.sides.push(m), this.group.add(m);
        const h = this.waterLook;
        this.water = {
            look: h,
            get table() {
                return h.u.table.value
            },
            setTable: m => this.setTable(m)
        };
        const d = t.size;
        this.sun = new p0("#fff3df", 3.2), this.sun.castShadow = !0, this.sun.shadow.mapSize.set(4096, 4096);
        const u = this.sun.shadow.camera;
        u.left = -d * .75, u.right = d * .75, u.top = d * .75, u.bottom = -d * .75, u.near = 10, u.far = d * 3, this.sun.shadow.bias = -4e-4, this.sun.shadow.normalBias = .6, this.sun.target.position.set(d / 2, 0, d / 2), this.group.add(this.sun, this.sun.target), this.sky = new g0("#bcd6ff", "#5d5236", 1.1), this.group.add(this.sky);
        const f = e == null ? void 0 : e.shade;
        f && (this.sun.colorNode = E(this.sunLit).mul(f(_e))), this.setHour(this.hour)
    }
    setHour(t) {
        this.hour = t;
        const e = this.air;
        if (e) {
            const f = e.setHour(t, this.sun, this.sky),
                m = this.board.size;
            this.sun.position.set(m / 2, 0, m / 2).addScaledVector(e.toSun, m * 1.4);
            const p = Math.max(0, e.sunUp);
            this.uniforms.night.value = Math.min(1, f + (1 - Math.min(1, p / .1)) * .6), this.sunLit.copy(this.sun.color).multiplyScalar(this.sun.intensity);
            return
        }
        const s = (t - 6) / 12 * Math.PI,
            n = Math.sin(s),
            a = this.board.size,
            i = new _(-Math.cos(s), Math.max(n, -.3), .35).normalize();
        this.sun.position.set(a / 2, 0, a / 2).addScaledVector(i, a * 1.4);
        const r = Math.max(0, n),
            c = new Wt("#fff4e2"),
            l = new Wt("#ffb25e"),
            h = new Wt("#ff6a3a"),
            d = r > .35 ? c : r > .12 ? l.clone().lerp(c, (r - .12) / .23) : h.clone().lerp(l, r / .12),
            u = 1 - Math.min(1, Math.max(0, (n + .08) / .2));
        this.sun.color.copy(d).lerp(new Wt("#8fa8ff"), u), this.sun.intensity = 3.4 * Math.min(1, Math.max(0, n + .05) / .25) * (1 - u) + .35 * u, u > .5 && this.sun.position.set(a / 2, 0, a / 2).addScaledVector(i.set(-i.x, Math.abs(i.y) + .4, -i.z).normalize(), a * 1.4), this.sky.color.set("#bcd6ff").lerp(new Wt("#ffcf9e"), (1 - r) * .35 * (1 - u)).lerp(new Wt("#1b2a55"), u), this.sky.groundColor.set("#5d5236").lerp(new Wt("#0c0d14"), u), this.sky.intensity = 1.15 * (1 - u * .75), this.uniforms.night.value = Math.min(1, u + (1 - Math.min(1, r / .1)) * .6)
    }
    groundGeometry() {
        const t = this.board,
            e = Math.round(t.size / Ao),
            s = e + 1,
            n = new Float32Array(s * s * 3),
            a = new Float32Array(s * s * 2);
        for (let c = 0; c <= e; c++)
            for (let l = 0; l <= e; l++) {
                const h = l / e * t.size,
                    d = c / e * t.size,
                    u = t.cellAt(h, d),
                    f = t.ground(h, d),
                    m = c * s + l;
                n.set([h, f, d], m * 3), this.heights[m] = f, a.set([u.i, u.j], m * 2)
            }
        const i = [];
        for (let c = 0; c < e; c++)
            for (let l = 0; l < e; l++) {
                const h = c * s + l;
                i.push(h, h + s, h + 1, h + 1, h + s, h + s + 1)
            }
        const r = new Ms;
        return r.setAttribute("position", new ht(n, 3)), r.setAttribute("cell", new ht(a, 2)), r.setIndex(i), r.computeVertexNormals(), r.computeBoundingSphere(), r
    }
    groundMaterial() {
        const t = new us({
                roughness: .92
            }),
            e = _e.xz,
            s = Nt(vt("normal", "vec3")),
            n = this.look.paint({
                p: e,
                height: _e.y,
                slope: F(1).sub(s.y),
                px: ce(Os(e))
            }, this.maps()),
            a = vh(n.albedo, n.roughness, e, ce(Os(e)), n.use, n.meadow, this.look.textures.noise);
        return t.colorNode = a.rgb, t.roughnessNode = a.a, t.normalNode = oa.mul(Mt(Vi.detailNormal(s, n.relief), 0)).xyz.normalize(), t
    }
    traceable() {
        return {
            ground: this.ground,
            water: this.waterMesh,
            sides: this.sides
        }
    }
    maps() {
        const t = this.board;
        return {
            land: this.textures.land,
            water: this.textures.water,
            cover: this.textures.cover,
            keep: this.textures.keep,
            use: this.use.texture,
            cellM: t.cellM,
            corner: [t.spec.i0, t.spec.j0],
            size: t.land.size,
            board: t.size,
            rise: this.rise,
            riseSize: this.heightSide,
            table: this.waterLook.u.table
        }
    }
    surface() {
        const t = this.heights,
            e = this.waterLook.u.table.value,
            s = new Float32Array(t.length);
        for (let n = 0; n < t.length; n++) s[n] = Math.max(t[n], this.level0[n] + e, t[n] + this.trickle[n]);
        return s
    }
    groundAt(t, e) {
        const s = this.heightSide,
            n = s - 1,
            a = this.board.size / n,
            i = Math.min(n - 1e-4, Math.max(0, t / a)),
            r = Math.min(n - 1e-4, Math.max(0, e / a)),
            c = Math.floor(i),
            l = Math.floor(r),
            h = i - c,
            d = r - l,
            u = this.heights,
            f = u[l * s + c],
            m = u[l * s + c + 1],
            p = u[(l + 1) * s + c],
            w = u[(l + 1) * s + c + 1];
        let g, y, M;
        return h + d < 1 ? (g = f + h * (m - f) + d * (p - f), y = (m - f) / a, M = (p - f) / a) : (g = w + (1 - h) * (p - w) + (1 - d) * (m - w), y = (w - p) / a, M = (w - m) / a), [g, 1 / Math.sqrt(1 + y * y + M * M)]
    }
    waterLevels() {
        const t = this.board,
            e = this.heightSide,
            s = e - 1,
            n = this.level0,
            a = this.trickle,
            i = this.wet,
            r = new Int32Array(e * e);
        let c = 0;
        const l = {
            face: 0,
            i: 0,
            j: 0
        };
        for (let m = 0; m <= s; m++)
            for (let p = 0; p <= s; p++) {
                const w = p / s * t.size,
                    g = m / s * t.size,
                    y = m * e + p;
                a[y] = -1e3, t.cellAt(w, g, l);
                const M = t.land.land(l, 1);
                if (M > .6 && t.land.water(l, 0) > .4) continue;
                const b = t.waterLevel(w, g);
                if (!(b <= this.heights[y] + .001) && (n[y] = b, i[y] = 1, r[c++] = y, M > 0)) {
                    const A = -t.riverEdge(w, g) * Vt;
                    a[y] = (A - 3) * .04
                }
            }
        const h = i.slice(),
            d = this.steps;
        for (let m = 0; m < c; m++) {
            const p = r[m],
                w = p % e,
                g = (p - w) / e,
                y = M => {
                    h[M] || (h[M] = 1, n[M] = n[p], d[M] = Math.min(65535, d[p] + 1), r[c++] = M)
                };
            w > 0 && y(p - 1), w < s && y(p + 1), g > 0 && y(p - e), g < s && y(p + e)
        }
        if (c === 0)
            for (let m = 0; m < n.length; m++) n[m] = this.heights[m] - 50;
        const u = new Float32Array(n.length);
        for (let m = 0; m < 6; m++) {
            u.set(n);
            for (let p = 1; p < s; p++)
                for (let w = 1; w < s; w++) {
                    const g = p * e + w;
                    i[g] || (n[g] = (u[g] * 4 + u[g - 1] + u[g + 1] + u[g - e] + u[g + e]) / 8)
                }
        }
        for (let m = 0; m < n.length; m++) {
            if (i[m] || n[m] <= this.heights[m]) continue;
            const p = .25 + d[m] * Ao * .01;
            n[m] = this.heights[m] - p
        }
        const f = this.rise.image.data;
        for (let m = 0; m < f.length; m++) {
            const p = Math.max(-60, Math.min(60, this.heights[m] - n[m]));
            f[m] = Xn.toHalfFloat(p)
        }
        this.rise.needsUpdate = !0
    }
    regrade(t) {
        const e = this.board.grade,
            s = this.heightSide,
            n = s - 1,
            a = this.ground.geometry,
            i = a.attributes.position,
            r = a.attributes.normal,
            c = i.array,
            l = this.rise.image.data;
        for (let y = t.j0; y <= t.j1; y++)
            for (let M = t.i0; M <= t.i1; M++) {
                const b = y * s + M,
                    A = e.vertex(b);
                this.heights[b] = A, c[b * 3 + 1] = A, !this.wet[b] && this.level0[b] > A && (this.level0[b] = A - (.25 + this.steps[b] * Ao * .01));
                const v = Math.max(-60, Math.min(60, A - this.level0[b]));
                l[b] = Xn.toHalfFloat(v)
            }
        const h = Math.max(0, t.i0 - 1),
            d = Math.max(0, t.j0 - 1),
            u = Math.min(n, t.i1 + 1),
            f = Math.min(n, t.j1 + 1),
            m = r.array;
        for (let y = d; y <= f; y++)
            for (let M = h; M <= u; M++) m.fill(0, (y * s + M) * 3, (y * s + M) * 3 + 3);
        const p = (y, M, b) => {
            const A = c[y * 3],
                v = c[y * 3 + 1],
                k = c[y * 3 + 2],
                z = c[b * 3] - c[M * 3],
                S = c[b * 3 + 1] - c[M * 3 + 1],
                I = c[b * 3 + 2] - c[M * 3 + 2],
                T = A - c[M * 3],
                P = v - c[M * 3 + 1],
                j = k - c[M * 3 + 2],
                H = S * j - I * P,
                L = I * T - z * j,
                C = z * P - S * T;
            for (const q of [y, M, b]) {
                const O = q % s,
                    D = (q - O) / s;
                O < h || O > u || D < d || D > f || (m[q * 3] += H, m[q * 3 + 1] += L, m[q * 3 + 2] += C)
            }
        };
        for (let y = Math.max(0, d - 1); y < Math.min(n, f + 1); y++)
            for (let M = Math.max(0, h - 1); M < Math.min(n, u + 1); M++) {
                const b = y * s + M;
                p(b, b + s, b + 1), p(b + 1, b + s, b + s + 1)
            }
        for (let y = d; y <= f; y++)
            for (let M = h; M <= u; M++) {
                const b = (y * s + M) * 3,
                    A = Math.hypot(m[b], m[b + 1], m[b + 2]) || 1;
                m[b] /= A, m[b + 1] /= A, m[b + 2] /= A
            }
        const w = d * s * 3,
            g = (f - d + 1) * s * 3;
        for (const y of [i, r]) y.addUpdateRange(w, g), y.needsUpdate = !0;
        this.rise.needsUpdate = !0
    }
    waterGeometry() {
        const t = this.board,
            e = this.heightSide,
            s = e - 1,
            n = this.level0,
            a = this.trickle,
            i = this.reach,
            r = new Uint8Array(e * e);
        for (let g = 0; g < r.length; g++) {
            const y = Math.max(n[g] + i, this.heights[g] + a[g]);
            r[g] = y > this.heights[g] + .001 ? 1 : 0
        }
        const c = new Int32Array(e * e).fill(-1),
            l = [],
            h = [],
            d = [],
            u = [],
            f = [],
            m = (g, y) => {
                const M = y * e + g;
                return c[M] < 0 && (c[M] = l.length / 3, l.push(g / s * t.size, n[M], y / s * t.size), h.push(this.heights[M]), d.push(n[M]), u.push(a[M])), c[M]
            };
        for (let g = 0; g < s; g++)
            for (let y = 0; y < s; y++) {
                const M = g * e + y;
                if (!(r[M] || r[M + 1] || r[M + e] || r[M + e + 1])) continue;
                const b = m(y, g),
                    A = m(y + 1, g),
                    v = m(y, g + 1),
                    k = m(y + 1, g + 1);
                f.push(b, v, A, A, v, k)
            }
        const p = new Ms;
        p.setAttribute("position", new ht(new Float32Array(l), 3));
        const w = new Float32Array(l.length);
        for (let g = 1; g < w.length; g += 3) w[g] = 1;
        return p.setAttribute("normal", new ht(w, 3)), p.setAttribute("ground", new ht(new Float32Array(h), 1)), p.setAttribute("level", new ht(new Float32Array(d), 1)), p.setAttribute("trickle", new ht(new Float32Array(u), 1)), p.setIndex(f), p.computeBoundingSphere(), p.boundingSphere && (p.boundingSphere.radius += 40), p
    }
    setTable(t) {
        const e = Math.max(-30, Math.min(40, t));
        this.waterLook.u.table.value = e;
        const s = performance.now();
        (!this.tableMoved || e > this.reach - .5 && s - this.reshapedAt > 300) && (this.tableMoved = !0, this.reshape(e, !1)), clearTimeout(this.reshapeTimer), this.reshapeTimer = window.setTimeout(() => this.reshape(e, !0), 250)
    }
    reshape(t, e) {
        this.reshapedAt = performance.now();
        const s = Math.max(t, 0) + (e ? 0 : 2);
        if (s !== this.reach) {
            this.reach = s;
            const a = this.waterMesh.geometry;
            this.waterMesh.geometry = this.waterGeometry(), a.dispose()
        }
        const n = this.sides[1];
        if (n) {
            const a = n.geometry;
            n.geometry = this.sideWater(t), a.dispose()
        }
    }* edgeSteps() {
        const t = this.heightSide,
            e = t - 1;
        for (const [s, n, a, i] of [
                [0, 0, 1, 0],
                [1, 0, 0, 1],
                [1, 1, -1, 0],
                [0, 1, 0, -1]
            ])
            for (let r = 0; r < e; r++) {
                const c = s * e + a * r,
                    l = n * e + i * r;
                yield [l * t + c, (l + i) * t + c + a]
            }
    }
    vertexAt(t) {
        const e = this.heightSide,
            s = t % e,
            n = this.board.size / (e - 1);
        return [s * n, (t - s) / e * n]
    }
    sideWater(t) {
        const e = this.heights,
            s = [],
            n = [],
            a = r => Math.max(this.level0[r] + t, e[r] + this.trickle[r]);
        for (const [r, c] of this.edgeSteps()) {
            const [l, h] = this.vertexAt(r), [d, u] = this.vertexAt(c), f = e[r], m = e[c], p = a(r), w = a(c);
            if (p > f && w > m) s.push(l, p, h, l, f, h, d, m, u), s.push(l, p, h, d, m, u, d, w, u), n.push(p, p, w, p, w, w);
            else if (p > f || w > m) {
                const g = (p - f) / (p - f - (w - m)),
                    y = [l + (d - l) * g, f + (m - f) * g, h + (u - h) * g],
                    [M, b, A, v] = p > f ? [l, p, f, h] : [d, w, m, u];
                s.push(M, b, v, M, A, v, ...y), n.push(b, b, y[1])
            }
        }
        const i = new Ms;
        return i.setAttribute("position", new ht(new Float32Array(s), 3)), i.computeVertexNormals(), i.setAttribute("top", new ht(new Float32Array(n), 1)), i
    }
    sideMeshes() {
        const t = this.heights,
            e = [],
            s = [];
        for (const [p, w] of this.edgeSteps()) {
            const [g, y] = this.vertexAt(p), [M, b] = this.vertexAt(w), A = t[p], v = t[w];
            e.push(g, A, y, g, rn, y, M, rn, b), e.push(g, A, y, M, rn, b, M, v, b), s.push(A, rn, rn, A, rn, v)
        }
        const n = p => {
                const w = new Ms;
                return w.setAttribute("position", new ht(new Float32Array(p), 3)), w.computeVertexNormals(), w
            },
            a = new us({
                roughness: 1,
                side: xs
            }),
            i = _e.y,
            c = vt("top", "float").sub(i),
            l = Hh(kt(_e.x.add(_e.z).div(30), i.div(6)), 2, F(0)).mul(.5).add(.5),
            h = N(So(.22, .15, .1), So(.5, .29, .17), R(.8, 3, c)),
            d = N(So(.42, .38, .34), So(.32, .3, .29), l);
        a.colorNode = N(h, d, R(8, 20, c.add(l.mul(6))));
        const u = n(e);
        u.setAttribute("top", new ht(new Float32Array(s), 1));
        const f = new Ke(u, a);
        f.castShadow = !0, f.receiveShadow = !0;
        const m = new Ke(this.sideWater(0), this.waterLook.side());
        return m.renderOrder = 2, [f, m]
    }
    keepChanged() {
        this.keepDirty = !0
    }
    update(t, e) {
        this.uniforms.time.value += t, this.sunLit.copy(this.sun.color).multiplyScalar(this.sun.intensity), this.keepDirty && (this.keepDirty = !1, this.textures.keep.needsUpdate = !0), e && this.use.flush(e)
    }
    dispose() {
        this.ground.geometry.dispose(), this.waterMesh.geometry.dispose();
        for (const t of this.sides) t.geometry.dispose();
        this.rise.dispose(), clearTimeout(this.reshapeTimer);
        for (const t of Object.values(this.textures)) t.dispose();
        this.look.dispose(), this.waterLook.dispose(), this.use.dispose()
    }
}
const oe = {
        length: 64,
        width: 24,
        gap: 5,
        split: .35,
        steepest: .42,
        paddyReach: 90,
        paddies: .65,
        hedges: .45
    },
    dc = [
        ["maize", 3],
        ["manioc", 2.4],
        ["beans", 1.6],
        ["sugarcane", 1.2],
        ["pasture", 1.8],
        ["fallow", .8],
        ["pineapple", .8],
        ["yam", .6],
        ["vegetables", .5]
    ],
    Oh = dc.reduce((o, [, t]) => o + t, 0),
    Lh = 380,
    Ki = 11,
    qn = 13,
    Yi = 7,
    Xi = 3.5;

function Se(...o) {
    let t = 2654435769;
    for (const e of o) t = Math.imul(t ^ (Math.round(e) | 0), 2246822507), t ^= t >>> 13, t = Math.imul(t, 3266489909), t ^= t >>> 16;
    return t >>> 0
}
const rs = o => o % 100003 / 100003;

function ci(o, t) {
    const e = o.land,
        s = e.water(t, 0),
        n = s < 1.5 ? Zs(e.land(t, 2), e.land(t, 3)) : 1 / 0;
    return Math.min(e.land(t, 1), s, n) * Vt
}

function ha(o) {
    const t = Math.cos(o.angle),
        e = Math.sin(o.angle);
    return {
        ux: t,
        uz: e,
        vx: -e,
        vz: t
    }
}

function Xo(o, t, e) {
    const {
        ux: s,
        uz: n,
        vx: a,
        vz: i
    } = ha(o), r = t - o.ox, c = e - o.oz;
    return [r * s + c * n, r * a + c * i]
}

function ie(o, t, e) {
    const {
        ux: s,
        uz: n,
        vx: a,
        vz: i
    } = ha(o);
    return [o.ox + t * s + e * a, o.oz + t * n + e * i]
}

function Nh(o, t) {
    return !o.stagger || t === 0 ? 0 : rs(Se(o.seed, t, 3)) * (o.length + o.gap)
}

function Ji(o, t, e, s, n) {
    const {
        ux: a,
        uz: i
    } = ha(o), [r, c] = ie(o, (t + e) / 2, (s + n) / 2);
    return {
        cx: r,
        cz: c,
        ux: a,
        uz: i,
        hu: (e - t) / 2,
        hv: (n - s) / 2
    }
}

function zo(o, t, e) {
    const s = t.cx - o.cx,
        n = t.cz - o.cz,
        a = (i, r, c) => i.hu * Math.abs(i.ux * r + i.uz * c) + i.hv * Math.abs(-i.uz * r + i.ux * c);
    for (const [i, r] of [
            [o.ux, o.uz],
            [-o.uz, o.ux],
            [t.ux, t.uz],
            [-t.uz, t.ux]
        ])
        if (Math.abs(s * i + n * r) > a(o, i, r) + a(t, i, r) + e) return !1;
    return !0
}

function ga(o, t, e, s, n) {
    return [ie(o, t, s), ie(o, e, s), ie(o, e, n), ie(o, t, n)]
}
class Ch {
    constructor(t, e, s, n) {
        x(this, "world");
        x(this, "spot", {
            face: 0,
            i: 0,
            j: 0
        });
        x(this, "ground", new Map);
        x(this, "plots", []);
        x(this, "homes", []);
        this.world = t;
        const a = n + oe.length * 2 + 60;
        for (const i of t.steads.steads.values()) {
            if (i.going) continue;
            const r = i.metres ?? 256;
            if (!(Math.hypot(i.x - e, i.z - s) > a + r * .75))
                if (i.plots && i.frame)
                    for (const c of i.plots) this.plots.push(Ji(i.frame, c.u0, c.u1, c.v0, c.v1));
                else this.homes.push(i)
        }
    }
    groundAt(t, e) {
        const s = Math.round(t / 2) * 65536 + Math.round(e / 2),
            n = this.ground.get(s);
        if (n !== void 0) return n;
        const a = this.judge(t, e);
        return this.ground.set(s, a), a
    }
    judge(t, e) {
        const {
            patch: s,
            roads: n,
            towns: a
        } = this.world, i = 12;
        if (t < i || e < i || t > s.size - i || e > s.size - i) return "the board’s edge";
        const r = s.land,
            c = s.cellAt(t, e, this.spot);
        if (ci(s, c) < 4) return "the water";
        if (r.cover(c, 3) > .45) return "bare rock";
        const l = 8;
        return Math.hypot(s.landHeightAt(t + l, e) - s.landHeightAt(t - l, e), s.landHeightAt(t, e + l) - s.landHeightAt(t, e - l)) / (2 * l) > oe.steepest ? "too steep" : n.covers(t, e, 3) ? "a road" : a.densityAt(t, e) > .3 ? "a town" : null
    }
    homeAt(t, e, s) {
        const n = t.metres ?? 256,
            a = e - t.x + n / 2,
            i = s - t.z + n / 2;
        if (a < 0 || i < 0 || a > n || i > n) return !1;
        if (!t.tile || !t.plan) return Math.hypot(e - t.x, s - t.z) < n * .45;
        const r = t.tileN ?? Math.round(Math.sqrt(t.tile.length / 4)),
            c = Math.min(r - 1, Math.max(0, Math.floor(a / n * r))),
            h = (Math.min(r - 1, Math.max(0, Math.floor(i / n * r))) * r + c) * 4;
        return t.tile[h + 1] < 2.5 || t.tile[h + 2] < oe.gap * .6
    }
    blocked(t, e, s, n, a) {
        const i = Ji(t, e, s, n, a);
        for (const u of this.plots)
            if (zo(i, u, t.gap * .98)) return "farmed already";
        const r = this.homes.filter(u => {
            const f = u.metres ?? 256;
            return Math.abs(u.x - i.cx) < f / 2 + i.hu + i.hv && Math.abs(u.z - i.cz) < f / 2 + i.hu + i.hv
        });
        for (const u of r) {
            const f = u.plan;
            if (!f) continue;
            const m = u.metres ?? 256,
                p = u.x - m / 2,
                w = u.z - m / 2;
            if (zo(i, {
                    cx: u.x,
                    cz: u.z,
                    ux: 1,
                    uz: 0,
                    hu: m / 2,
                    hv: m / 2
                }, 0)) {
                for (const g of f.buildings) {
                    const y = Math.hypot(g.width, g.depth) / 2 + 3,
                        M = {
                            cx: p + g.at[0],
                            cz: w + g.at[1],
                            ux: 1,
                            uz: 0,
                            hu: y,
                            hv: y
                        };
                    if (zo(i, M, 0)) return "a homestead"
                }
                for (const g of u.trees) {
                    if (g.cut || g.height < 1.5) continue;
                    const y = Math.max(.8, g.width * .35),
                        M = {
                            cx: g.x,
                            cz: g.z,
                            ux: 1,
                            uz: 0,
                            hu: y,
                            hv: y
                        };
                    if (zo(i, M, 0)) return "a homestead’s trees"
                }
            }
        }
        const c = 1,
            l = (u, f) => ie(t, u, f);
        if (r.length)
            for (let u = e - c; u <= s + c + 1e-6; u += Xi)
                for (let f = n - c; f <= a + c + 1e-6; f += Xi) {
                    const [m, p] = l(Math.min(u, s + c), Math.min(f, a + c));
                    for (const w of r)
                        if (this.homeAt(w, m, p)) return "a homestead"
                }
        const h = Math.max(1, Math.ceil((s - e) / Yi)),
            d = Math.max(1, Math.ceil((a - n) / Yi));
        for (let u = 0; u <= h; u++)
            for (let f = 0; f <= d; f++) {
                const [m, p] = l(e + (s - e) * u / h, n + (a - n) * f / d), w = this.groundAt(m, p);
                if (w) return w
            }
        return null
    }
}

function Bh(o, t, e, s) {
    var y;
    let n = null,
        a = s + oe.length * 1.5 + oe.gap;
    for (const M of o.steads.steads.values())
        if (!(M.going || !M.plots || !M.frame))
            for (const b of M.plots) {
                const A = Math.hypot(b.x - t, b.z - e);
                A < a && (a = A, n = M)
            }
    if (n != null && n.frame) return {
        frame: n.frame,
        from: n
    };
    let i = null;
    a = 1 / 0;
    for (const M of o.steads.steads.values()) {
        if (M.going || M.plots || !((y = M.plan) != null && y.fields.length)) continue;
        const b = M.metres ?? 256,
            A = Math.hypot(M.x - t, M.z - e);
        A < s + b * .6 && A < a && (a = A, i = M)
    }
    if (i != null && i.plan) {
        const M = i.plan,
            b = i.metres ?? 256,
            k = {
                ox: 0,
                oz: 0,
                angle: (M.fields.reduce((O, D) => D.area > O.area ? D : O).rows.angle % Math.PI + Math.PI) % Math.PI,
                length: oe.length,
                width: oe.width,
                gap: oe.gap,
                stagger: !1,
                seed: Se(i.seed, 17)
            };
        let z = 1 / 0,
            S = -1 / 0,
            I = 1 / 0,
            T = -1 / 0;
        for (const O of M.fields)
            for (const [D, B] of O.outline) {
                const [$, G] = Xo(k, i.x + D - b / 2, i.z + B - b / 2);
                z = Math.min(z, $), S = Math.max(S, $), I = Math.min(I, G), T = Math.max(T, G)
            }
        const [P, j] = Xo(k, t, e), H = P > (z + S) / 2 ? S + k.gap : z - k.gap - k.length, L = j > (I + T) / 2 ? T + k.gap : I - k.gap - k.width, [C, q] = ie(k, H, L);
        return k.ox = C, k.oz = q, {
            frame: k,
            from: i
        }
    }
    const {
        patch: r
    } = o, c = 24, l = r.landHeightAt(t + c, e) - r.landHeightAt(t - c, e), h = r.landHeightAt(t, e + c) - r.landHeightAt(t, e - c), d = Se(r.land.planet.spec.seed, t, e, 23), f = {
        ox: 0,
        oz: 0,
        angle: ((Math.hypot(l, h) / (2 * c) > .015 ? Math.atan2(l, -h) : rs(Se(d, 1)) * Math.PI) % Math.PI + Math.PI) % Math.PI,
        length: oe.length,
        width: oe.width,
        gap: oe.gap,
        stagger: !0,
        seed: d
    }, {
        ux: m,
        uz: p,
        vx: w,
        vz: g
    } = ha(f);
    return f.ox = t - m * (f.length / 2) - w * (f.width / 2), f.oz = e - p * (f.length / 2) - g * (f.width / 2), {
        frame: f,
        from: null
    }
}

function qh(o, t, e, s, n) {
    const {
        patch: a
    } = o, i = a.cellAt(e, s), r = ci(a, i), c = 10, l = Math.hypot(a.landHeightAt(e + c, s) - a.landHeightAt(e - c, s), a.landHeightAt(e, s + c) - a.landHeightAt(e, s - c)) / (2 * c), h = Se(t.seed, n, 41);
    if (r < oe.paddyReach && l < .05 && rs(h) < oe.paddies) return rs(Se(h, 2)) < .85 ? "rice" : "taro";
    let d = rs(Se(h, 5)) * Oh;
    for (const [u, f] of dc)
        if (d -= f, d < 0) return u;
    return "maize"
}

function Dh(o, t, e, s, n = () => null) {
    var M;
    const {
        frame: a,
        from: i
    } = Bh(o, t, e, s), r = new Ch(o, t, e, s), c = a.length + a.gap, l = a.width + a.gap, [h, d] = Xo(a, t, e), u = [], f = new Map, m = (b, A, v, k, z, S, I) => {
        const T = z - k,
            P = I - S,
            j = [
                [k, z, S, I],
                [k, k + T * .66, S, I],
                [z - T * .66, z, S, I],
                [k, k + T * .45, S, I],
                [z - T * .45, z, S, I],
                [k, z, S, S + P * .5 - a.gap / 4],
                [k, z, I - P * .5 + a.gap / 4, I]
            ];
        let H = null;
        for (const [L, C, q, O] of j) {
            const D = C - L,
                B = O - q;
            if (D < Ki || B < Ki || D * B < Lh) continue;
            const $ = r.blocked(a, L, C, q, O);
            if ($) {
                H ?? (H = $);
                continue
            }
            const [G, V] = ie(a, (L + C) / 2, (q + O) / 2), J = Se(b, A, v), Q = qh(o, a, G, V, J), Y = rs(Se(a.seed, J, 7)) < .12;
            let ct = 0;
            v === 0 && rs(Se(a.seed, b, A, 11)) < oe.hedges * .6 && (ct |= 1), rs(Se(a.seed, A, 13)) < oe.hedges && (ct |= 2), u.push({
                u0: L,
                u1: C,
                v0: q,
                v1: O,
                x: G,
                z: V,
                outline: ga(a, L, C, q, O),
                crop: Q,
                rows: a.angle + (Y ? Math.PI / 2 : 0),
                hedges: ct
            });
            return
        }
        H && f.set(H, (f.get(H) ?? 0) + 1)
    }, p = Math.floor((d - s) / l), w = Math.ceil((d + s) / l);
    for (let b = p; b <= w; b++) {
        const A = Nh(a, b),
            v = b * l,
            k = v + a.width,
            z = Math.floor((h - s - A) / c) - 1,
            S = Math.ceil((h + s - A) / c) + 1;
        for (let I = z; I <= S; I++) {
            const T = A + I * c,
                P = T + a.length;
            if (!(Math.hypot((T + P) / 2 - h, (v + k) / 2 - d) > s))
                if (rs(Se(a.seed, I, b, 29)) < oe.split) {
                    const j = .35 + .3 * rs(Se(a.seed, I, b, 31)),
                        H = T + a.length * j;
                    m(I, b, 1, T, H - a.gap / 2, v, k), m(I, b, 2, H + a.gap / 2, P, v, k)
                } else m(I, b, 0, T, P, v, k)
        }
    }
    let g = null;
    if (!i && u.length >= 2) {
        const b = n(t, e) ?? [t, e],
            A = u.map((v, k) => ({
                k,
                d: Math.hypot(v.x - b[0], v.z - b[1])
            })).sort((v, k) => v.d - k.d);
        for (const {
                k: v
            }
            of A) {
            const k = u[v];
            if (k.u1 - k.u0 < qn + a.gap + 18) continue;
            const z = Math.hypot(...Zi(ie(a, k.u0, (k.v0 + k.v1) / 2), b)) <= Math.hypot(...Zi(ie(a, k.u1, (k.v0 + k.v1) / 2), b)),
                S = z ? k.u0 : k.u1 - qn,
                I = S + qn;
            z ? k.u0 += qn + a.gap : k.u1 -= qn + a.gap;
            const [T, P] = ie(a, (k.u0 + k.u1) / 2, (k.v0 + k.v1) / 2);
            k.x = T, k.z = P, k.outline = ga(a, k.u0, k.u1, k.v0, k.v1);
            const [j, H] = ie(a, (S + I) / 2, (k.v0 + k.v1) / 2);
            g = {
                x: j,
                z: H,
                angle: a.angle + (z ? Math.PI : 0),
                yard: ga(a, S, I, k.v0 + 2, k.v1 - 2)
            };
            break
        }
    }
    let y = null;
    if (!u.length) {
        const b = (M = [...f.entries()].sort((A, v) => v[1] - A[1])[0]) == null ? void 0 : M[0];
        y = b === "farmed already" ? "All farmed here" : `No room: ${b??"the ground"}`
    }
    return {
        frame: a,
        plots: u,
        hut: g,
        from: i,
        note: y,
        why: f
    }
}
const Zi = (o, t) => [o[0] - t[0], o[1] - t[1]];

function Uh(o, t, e) {
    const n = new Map;
    for (const c of o.plots) {
        const l = Math.floor(c.x / 300) * 4096 + Math.floor(c.z / 300),
            h = n.get(l);
        h ? h.push(c) : n.set(l, [c])
    }
    const a = o.hut;
    let i = !1;
    const r = [];
    for (const [c, l] of n) {
        let h = 1 / 0,
            d = 1 / 0,
            u = -1 / 0,
            f = -1 / 0;
        const m = (g, y) => {
            h = Math.min(h, g), d = Math.min(d, y), u = Math.max(u, g), f = Math.max(f, y)
        };
        for (const g of l)
            for (const [y, M] of g.outline) m(y, M);
        let p = !1;
        if (a && !i) {
            const g = o.plots.reduce((y, M) => Math.hypot(M.x - a.x, M.z - a.z) < Math.hypot(y.x - a.x, y.z - a.z) ? M : y);
            if (l.includes(g)) {
                for (const [y, M] of a.yard) m(y, M);
                p = !0, i = !0
            }
        }
        const w = Math.ceil(Math.max(u - h, f - d) + 28);
        r.push({
            x: (h + u) / 2,
            z: (d + f) / 2,
            seed: Se(t, c, l.length),
            place: "plains",
            character: "stripFarm",
            fieldsOnly: !0,
            metres: w,
            set: e,
            plots: l,
            frame: o.frame,
            hut: p ? a : null
        })
    }
    return r
}

function lf(o, t, e, s) {
    for (const n of [...o.steads.values()]) {
        if (n.going || !n.plots) continue;
        const a = n.metres ?? 256;
        if (Math.hypot(n.x - t, n.z - e) > s + a * .75) continue;
        const i = n.plots.filter(l => !fc(l, t, e, s)),
            r = !!n.hut && Math.hypot(n.hut.x - t, n.hut.z - e) < s;
        if (i.length === n.plots.length && !r || (o.remove(n.id), !i.length)) continue;
        const c = {
            frame: n.frame,
            plots: i,
            hut: r ? null : n.hut ?? null
        };
        for (const l of Uh(c, n.seed, n.set)) o.add({
            ...l,
            grown: !0
        })
    }
}

function fc(o, t, e, s) {
    if (Math.hypot(o.x - t, o.z - e) < s || o.outline.some(([a, i]) => Math.hypot(a - t, i - e) < s)) return !0;
    const n = o.outline;
    for (let a = 0; a < n.length; a++) {
        const [i, r] = n[a], [c, l] = n[(a + 1) % n.length], h = c - i, d = l - r, u = Math.max(0, Math.min(1, ((t - i) * h + (e - r) * d) / (h * h + d * d || 1)));
        if (Math.hypot(i + h * u - t, r + d * u - e) < s) return !0
    }
    return !1
}

function hf(o, t, e, s) {
    const n = [];
    for (const a of o.steads.values()) {
        if (a.going || !a.plots) continue;
        const i = a.metres ?? 256;
        if (!(Math.hypot(a.x - t, a.z - e) > s + i * .75))
            for (const r of a.plots) fc(r, t, e, s) && n.push(r)
    }
    return n
}

function $h(o, t, e, s = 0) {
    for (const n of o.steads.values()) {
        if (n.going || !n.plots || !n.frame) continue;
        const a = n.metres ?? 256;
        if (Math.abs(n.x - t) > a / 2 + s || Math.abs(n.z - e) > a / 2 + s) continue;
        const [i, r] = Xo(n.frame, t, e);
        for (const c of n.plots)
            if (i > c.u0 - s && i < c.u1 + s && r > c.v0 - s && r < c.v1 + s) return !0
    }
    return !1
}
const Qi = (o, t, e) => {
        const s = Math.min(1, Math.max(0, (e - o) / (t - o)));
        return s * s * (3 - 2 * s)
    },
    ke = (o, t, e) => o + (t - o) * e,
    To = o => o - Math.floor(o),
    qe = o => o ** 2.2;

function Gh(o, t, e) {
    let s;
    if (o < .33) {
        const u = o / .33;
        s = [ke(1, 1.12, u), ke(1, 1.03, u), ke(1, .64, u)]
    } else if (o < .66) {
        const u = (o - .33) / .33;
        s = [ke(.78, 1, u), ke(.98, 1, u), ke(1.2, 1, u)]
    } else {
        const u = (o - .66) / .34;
        s = [ke(1, 1.18, u), ke(1, 1.14, u), ke(1, .72, u)]
    }
    const n = ke(.78, 1.22, To(o * 7.31));
    let a = t.map((u, f) => u * s[f] * n);
    const i = Qi(.55, 1, To(o * 19.3)) * .3,
        r = a[0] * .3 + a[1] * .55 + a[2] * .15,
        c = [r * .97, r * 1.03, r * .98];
    a = a.map((u, f) => ke(u, c[f], i));
    const l = Qi(.94, .99, o) * .6,
        h = [qe(.35), qe(.45), qe(.21)];
    a = a.map((u, f) => ke(u, h[f], l));
    const d = To(o * 71.3);
    if (d > .996) {
        const u = To(o * 13.7) < .8 ? [qe(.78), qe(.62), qe(.1)] : [qe(.72), qe(.72), qe(.64)];
        a = a.map((f, m) => ke(f, u[m], .55))
    } else if (d < .015) {
        const u = [qe(.45), qe(.3), qe(.18)];
        a = a.map((f, m) => ke(f, u[m], .35))
    }
    return e[0] = a[0], e[1] = a[1], e[2] = a[2], e
}

function qa(o, t, e = !1) {
    const s = ao[o],
        n = ls,
        a = new us({
            metalness: 0
        });
    s.blades && (a.side = xs);
    const i = vt("base", "vec4");
    let r = F(1);
    if (t) {
        const M = vt("keepAt", "vec4"),
            b = Gt(t, M.xy).level(F(0)).r,
            A = M.z.mul(b).mul(1.05).add(R(.02, .1, b).mul(.03));
        r = et(M.w.lessThanEqual(0), R(.1, .5, b), R(M.w.sub(.08), M.w.add(.02), A).mul(R(.015, .06, b)))
    }
    if (e && s.small) {
        const M = ce(i.xyz.sub(Wo));
        r = r.mul(F(1).sub(R(n.smallFade.x, n.smallFade.y, M)))
    }
    const c = Ha.sub(i.xyz),
        l = W(i.w, .1),
        h = ft(W(c.y.div(l), 0), 1.3),
        d = i.x.mul(.37).add(i.z.mul(.21)),
        u = n.time.mul(n.swaySpeed),
        f = e ? Ut(u.mul(1.3).add(d)).mul(.65).add(.25) : Ut(u.mul(1.3).add(d)).mul(.65).add(Ut(u.mul(.51).add(d.mul(1.7))).mul(.35)).add(.25),
        m = h.mul(h).mul(l).mul(n.sway).mul(.014 * s.bend).mul(f),
        p = n.wind;
    if (e) a.positionNode = i.xyz.add(U(c.x.add(m.mul(p.x)), c.y, c.z.add(m.mul(p.y))).mul(r));
    else {
        const M = ce(c.xz).div(l),
            b = M.mul(h).mul(l).mul(n.flutter).mul(.012 * s.flutter).mul(Ut(u.mul(3.3).add(d.mul(2)).add(c.x.mul(.4)).add(c.z.mul(.3)))),
            A = s.swing ? M.mul(ft(W(F(1).sub(h), 0), 1)).mul(l).mul(n.sway).mul(.03 * s.swing).mul(Ut(u.mul(1.7).add(d.mul(1.3)).add(c.y.mul(.25)))) : F(0);
        a.positionNode = i.xyz.add(U(c.x.add(m.mul(p.x)).add(b.mul(aa(d)).mul(.4)).add(A.mul(p.x)), c.y.add(b), c.z.add(m.mul(p.y)).add(A.mul(p.y))).mul(r))
    }
    const w = vt("color", "vec4"),
        g = w.rgb.mul(vt("tint", "vec3")).mul(n.leafLight),
        y = w.rgb.mul(n.barkLight);
    return a.colorNode = N(y, g, w.a), a.roughnessNode = N(F(.92), n.roughness, w.a), a
}
const tr = new Map,
    _h = new Set(["canopy", "layered", "columnar", "emergent", "mango", "golden"]);

function Da(o, t, e, s, n = [0, 0, 0]) {
    const a = vn[o];
    let i = tr.get(a.colour);
    i || (i = tl(a.colour), tr.set(a.colour, i));
    const r = a.vary;
    if (_h.has(o)) {
        Gh(t, i, n);
        for (let p = 0; p < 3; p++) n[p] = i[p] + (n[p] - i[p]) * r;
        return n
    }
    const c = 1 + r * .5 * (t - .5),
        l = r * .45 * (e - .5),
        h = i[0] * c * (1 + l * .7),
        d = i[1] * c * (1 + l * .15),
        u = i[2] * c * (1 - l),
        f = h * .3 + d * .55 + u * .15,
        m = r * .35 * s * s;
    return n[0] = h + (f - h) * m, n[1] = d + (f - d) * m, n[2] = u + (f - u) * m, n
}
const se = 16,
    Wh = 1100,
    er = 7,
    Vh = (o, t, e) => {
        const s = Math.min(1, Math.max(0, (e - o) / (t - o)));
        return s * s * (3 - 2 * s)
    },
    Io = (o, t, e) => o + (t - o) * e,
    cn = o => o - Math.floor(o),
    Kh = {
        palm: .32,
        oilPalm: .12,
        bamboo: .1,
        datePalm: .05,
        willow: .07
    };
class Yh {
    constructor(t, e = {}) {
        x(this, "group", new ds);
        x(this, "settings");
        x(this, "look", ls);
        x(this, "land");
        x(this, "blocks", []);
        x(this, "sets", []);
        x(this, "materials", []);
        x(this, "taken", new Set);
        x(this, "plantings", []);
        x(this, "lastEye", new _(1 / 0, 0, 0));
        x(this, "lastFar", []);
        x(this, "lastReach", 0);
        x(this, "dirty", !0);
        x(this, "refreshTimer", 0);
        x(this, "weights", new Float32Array($t.length));
        x(this, "habitat", {});
        x(this, "lastSmall", []);
        x(this, "count", 0);
        this.land = t, this.settings = e.settings ?? ii, e.sun && (e.sun.shadow.camera.layers.enable(0), e.sun.shadow.camera.layers.enable(er));
        const s = e.keep ?? null;
        this.materials = $t.map(n => [qa(n, s), qa(n, s, !0)]), this.place(), this.fit()
    }
    get time() {
        return ls.time
    }
    refresh() {
        clearTimeout(this.refreshTimer), this.place();
        for (const [t, e, s, n] of this.plantings) this.plantAt(t, e, s, n === 1);
        this.fit()
    }
    refreshSoon(t = 120) {
        clearTimeout(this.refreshTimer), this.refreshTimer = window.setTimeout(() => this.refresh(), t)
    }
    site(t, e, s) {
        return this.land.site(t, e, s, this.settings)
    }
    choose(t, e, s) {
        const n = this.weights;
        Ql(t, e, n, Ba(t, this.habitat));
        let a = 0;
        for (let r = 0; r < n.length; r++) n[r] *= this.settings.species[$t[r]].share, a += n[r];
        if (a <= 0) return -1;
        let i = s * a;
        for (let r = 0; r < n.length; r++)
            if (i -= n[r], i < 0 && n[r] > 0) return r;
        return n.length - 1
    }
    grow(t, e, s, n, a, i, r) {
        const c = $t[t],
            l = this.settings.species[c];
        let h = Io(l.low, Math.max(l.low, l.high), a[1]);
        ao[c].small || (h *= Io(1 - this.settings.thinShorter, 1, n.ground)), i && (h *= Io(.55, .85, a[3]));
        const d = h * l.across * Io(.88, 1.12, cn(a[1] * 5.31));
        let u = a[3] * Math.PI * 2,
            f = cn(a[2] * 3.7) * .035;
        (c === "spruce" || c === "fir" || c === "cypress") && (f = 0);
        let m = Math.cos(u * 1.7),
            p = Math.sin(u * 1.7);
        const w = Kh[c];
        if (w) {
            const M = Math.max(n.shore, n.bank, Vh(.08, .4, n.slope));
            f = this.settings.lean * (.04 + w * M * (.5 + cn(a[2] * 7.1)));
            const b = (cn(a[3] * 9.7) - .5) * 1.2,
                A = Math.atan2(n.dz, n.dx) + b;
            m = Math.cos(A), p = Math.sin(A), c === "palm" && (u = Math.atan2(-p, m))
        }
        const g = Da(c, a[2], cn(a[3] * 7.31), cn(a[2] * 13.7), [0, 0, 0]),
            y = .3 + Math.min(3, n.slope * d * .04);
        return {
            x: e,
            y: this.land.height(e, s) - y,
            sink: y,
            z: s,
            height: h,
            width: d,
            turn: u,
            lean: f,
            lx: m,
            lz: p,
            tint: g,
            keep: r
        }
    }
    chunkOf(t, e) {
        const s = this.land.size,
            n = Math.min(se - 1, Math.max(0, Math.floor(t / s * se)));
        return Math.min(se - 1, Math.max(0, Math.floor(e / s * se))) * se + n
    }
    add(t, e) {
        const s = this.blocks[t][this.chunkOf(e.x, e.z)];
        s.trees.push(e), s.packed = null, this.count++
    }
    place() {
        const t = this.land,
            e = this.settings,
            s = Math.max(3, e.spacing),
            n = Math.floor(t.size / s),
            a = [0, 0, 0, 0],
            i = [0, 0, 0, 0],
            r = {};
        this.blocks = $t.map(() => Array.from({
            length: se * se
        }, () => ({
            trees: [],
            packed: null
        }))), this.taken.clear(), this.count = 0;
        for (let c = 0; c < n; c++)
            for (let l = 0; l < n; l++) {
                ze(l + 7919, c + 104729, a);
                const h = (l + .5 + (a[0] - .5) * .85) * s,
                    d = (c + .5 + (a[1] - .5) * .85) * s;
                if (!this.site(h, d, r) || r.ground <= .005) continue;
                const u = th(r, Ba(r, this.habitat)),
                    f = a[3] < u * 1.05 + .03;
                if (!f) {
                    const p = e.open * (.1 + .22 * r.bank + .3 * r.shore + .12 * r.gully + .3 * this.habitat.dry) * (1 - .7 * r.rock);
                    if (!(r.ground > .03 || r.bank > .3 || r.shore > .3) || a[2] >= p) continue
                }
                ze(l + 15485863, c + 32452843, i);
                const m = this.choose(r, !f, i[0]);
                m < 0 || (this.add(m, this.grow(m, h, d, r, i, !1, f ? [r.u, r.v, u, a[3]] : [r.u, r.v, 1, 0])), this.taken.add(c * n + l))
            }
        this.dirty = !0
    }
    plant(t, e, s, n = !1) {
        this.plantings.push(n ? [t, e, s, 1] : [t, e, s]);
        const a = this.plantAt(t, e, s, n);
        return a && this.fit(), a
    }
    plantAt(t, e, s, n = !1) {
        const a = this.land,
            i = Math.max(3, this.settings.spacing),
            r = [0, 0, 0, 0],
            c = [0, 0, 0, 0],
            l = {},
            h = Math.floor(a.size / i),
            d = Math.max(0, Math.floor((t - s) / i)),
            u = Math.min(h - 1, Math.ceil((t + s) / i)),
            f = Math.max(0, Math.floor((e - s) / i)),
            m = Math.min(h - 1, Math.ceil((e + s) / i));
        let p = 0;
        for (let w = f; w <= m; w++)
            for (let g = d; g <= u; g++) {
                const y = w * h + g;
                if (this.taken.has(y)) continue;
                ze(g + 7919, w + 104729, r);
                const M = (g + .5 + (r[0] - .5) * .85) * i,
                    b = (w + .5 + (r[1] - .5) * .85) * i,
                    A = Math.hypot(M - t, b - e) / s;
                if (A > 1 || r[3] > 1.05 - A * A * .6 || !this.site(M, b, l)) continue;
                l.ground = Math.max(l.ground, .8 * (1 - l.rock)), ze(g + 15485863, w + 32452843, c);
                const v = this.choose(l, !1, c[0]);
                v < 0 || (this.add(v, this.grow(v, M, b, l, c, !0, [l.u, l.v, 1, n ? r[3] : r[3] * .5])), this.taken.add(y), p++)
            }
        return p && (this.dirty = !0), p
    }
    settle(t, e, s, n) {
        const a = this.land,
            i = a.size / se,
            r = Math.max(0, Math.floor(t / i)),
            c = Math.min(se - 1, Math.floor(s / i)),
            l = Math.max(0, Math.floor(e / i)),
            h = Math.min(se - 1, Math.floor(n / i));
        for (const d of this.blocks)
            for (let u = l; u <= h; u++)
                for (let f = r; f <= c; f++) {
                    const m = d[u * se + f];
                    for (const p of m.trees) {
                        if (p.x < t || p.x > s || p.z < e || p.z > n) continue;
                        const w = a.height(p.x, p.z) - p.sink;
                        w !== p.y && (p.y = w, m.packed = null, this.dirty = !0)
                    }
                }
    }
    fit() {
        $t.forEach((t, e) => {
            const s = this.blocks[e].reduce((h, d) => h + d.trees.length, 0),
                n = this.sets[e];
            if (n && n.capacity >= s) return;
            const a = Math.max(Wh, Math.ceil(s * 1.25) + 256);
            if (n)
                for (const h of [n.near.mesh, n.far.mesh, n.shade]) h.removeFromParent(), h.geometry.dispose(), h.dispose();
            const [i, r] = [!1, !0].map(h => {
                const d = Ca(t, h),
                    u = new Jn(new Float32Array(a * 4), 4),
                    f = new Jn(new Float32Array(a * 3), 3),
                    m = new Jn(new Float32Array(a * 4), 4);
                for (const w of [u, f, m]) w.setUsage(bi);
                d.setAttribute("keepAt", u), d.setAttribute("tint", f), d.setAttribute("base", m);
                const p = new Vo(d, this.materials[e][h ? 1 : 0], a);
                return p.count = 0, p.visible = !1, p.castShadow = h, p.receiveShadow = !0, p.frustumCulled = !1, p.instanceMatrix.setUsage(bi), p.name = `trees: ${t}${h?", far":""}`, this.group.add(p), {
                    mesh: p,
                    keep: u,
                    tint: f,
                    base: m
                }
            }), c = Ca(t, !0);
            c.setAttribute("keepAt", i.keep), c.setAttribute("tint", i.tint), c.setAttribute("base", i.base);
            const l = new Vo(c, this.materials[e][1], a);
            l.instanceMatrix = i.mesh.instanceMatrix, l.count = 0, l.visible = !1, l.castShadow = !0, l.frustumCulled = !1, l.layers.set(er), l.name = `trees: ${t}, near's shadows`, this.group.add(l), this.sets[e] = {
                near: i,
                far: r,
                shade: l,
                capacity: a
            }
        }), this.dirty = !0
    }
    pack(t) {
        const e = t.trees.length,
            s = {
                matrix: new Float32Array(e * 16),
                keep: new Float32Array(e * 4),
                tint: new Float32Array(e * 3),
                base: new Float32Array(e * 4)
            },
            n = new vs,
            a = new Ko,
            i = new Ko,
            r = new _,
            c = new _,
            l = new _(0, 1, 0),
            h = new _;
        return t.trees.forEach((d, u) => {
            a.setFromAxisAngle(l, d.turn), d.lean > 0 && (i.setFromAxisAngle(h.set(d.lz, 0, -d.lx), d.lean), a.premultiply(i)), n.compose(c.set(d.x, d.y, d.z), a, r.set(d.width, d.height, d.width)), n.toArray(s.matrix, u * 16), s.keep.set(d.keep, u * 4), s.tint.set(d.tint, u * 3), s.base[u * 4] = d.x, s.base[u * 4 + 1] = d.y, s.base[u * 4 + 2] = d.z, s.base[u * 4 + 3] = d.height
        }), t.packed = s, s
    }
    update(t, e) {
        ls.time.value += t;
        const s = this.land.size / se,
            n = this.settings.near + s * .7,
            a = Math.max(n, this.settings.smallReach),
            i = a - s * .72;
        if (ls.smallFade.value.set(i * .72, i), n !== this.lastReach && (this.dirty = !0), !this.dirty && e.distanceTo(this.lastEye) < 40) return;
        this.lastEye.copy(e), this.lastReach = n;
        const r = [],
            c = [];
        for (let l = 0; l < se * se; l++) {
            const h = (l % se + .5) * s,
                d = (Math.floor(l / se) + .5) * s,
                u = Math.hypot(h - e.x, d - e.z, e.y * .6);
            r.push(u > n), c.push(u > a)
        }!this.dirty && r.every((l, h) => l === this.lastFar[h]) && c.every((l, h) => l === this.lastSmall[h]) || (this.dirty = !1, this.lastFar = r, this.lastSmall = c, this.sets.forEach((l, h) => {
            const d = [0, 0],
                u = [l.near, l.far],
                f = !!ao[$t[h]].small;
            this.blocks[h].forEach((m, p) => {
                if (!m.trees.length || f && c[p]) return;
                const w = m.packed ?? this.pack(m),
                    g = r[p] ? 1 : 0,
                    y = u[g],
                    M = d[g];
                y.mesh.instanceMatrix.array.set(w.matrix, M * 16), y.keep.array.set(w.keep, M * 4), y.tint.array.set(w.tint, M * 3), y.base.array.set(w.base, M * 4), d[g] += m.trees.length
            }), u.forEach((m, p) => {
                const w = d[p];
                if (m.mesh.count = w, m.mesh.visible = w > 0, !w) return;
                const g = [
                    [m.mesh.instanceMatrix, 16],
                    [m.keep, 4],
                    [m.tint, 3],
                    [m.base, 4]
                ];
                for (const [y, M] of g) y.clearUpdateRanges(), y.addUpdateRange(0, w * M), y.needsUpdate = !0
            }), l.shade.count = d[0], l.shade.visible = d[0] > 0
        }))
    }
    kindAt(t, e, s, n = !1) {
        const a = {};
        if (!this.site(t, e, a)) return null;
        a.ground = Math.max(a.ground, n ? .3 : .85);
        const i = this.choose(a, n, s);
        return i < 0 ? null : $t[i]
    }
    traceable() {
        return $t.map((t, e) => {
            const s = this.blocks[e] ?? [],
                n = s.reduce((l, h) => l + h.trees.length, 0),
                a = new Float32Array(n * 16),
                i = new Float32Array(n * 4),
                r = new Float32Array(n * 3);
            let c = 0;
            for (const l of s) {
                if (!l.trees.length) continue;
                const h = l.packed ?? this.pack(l);
                a.set(h.matrix, c * 16), i.set(h.keep, c * 4), r.set(h.tint, c * 3), c += l.trees.length
            }
            return {
                kind: t,
                count: n,
                matrix: a,
                keep: i,
                tint: r
            }
        })
    }
    counts() {
        return Object.fromEntries($t.map((t, e) => [t, [this.sets[e].near.mesh.count, this.sets[e].far.mesh.count]]))
    }
    dispose() {
        clearTimeout(this.refreshTimer);
        for (const t of this.sets)
            for (const e of [t.near.mesh, t.far.mesh, t.shade]) e.geometry.dispose(), e.dispose();
        for (const t of this.materials.flat()) t.dispose()
    }
}
const Xh = {
        river: {
            riverside: 2,
            stilt: 1.5,
            forestGarden: 1.2,
            keepers: 1,
            compound: .6,
            terraces: .6,
            stripFarm: .12
        },
        lake: {
            riverside: 2,
            stilt: 1.5,
            forestGarden: 1.2,
            keepers: 1,
            compound: .6,
            terraces: .6,
            stripFarm: .12
        },
        plains: {
            stripFarm: 2.5,
            compound: 2,
            riverside: 1,
            forestGarden: .4,
            keepers: .3,
            terraces: .3
        },
        forest: {
            keepers: 2.5,
            forestGarden: 2.5,
            terraces: .8,
            compound: .4,
            stripFarm: .1
        },
        mesa: {
            keepers: 4,
            forestGarden: 1,
            compound: .2,
            terraces: .2,
            stripFarm: .05
        }
    },
    Es = (o, t, e) => {
        const s = Math.min(1, Math.max(0, (e - o) / (t - o)));
        return s * s * (3 - 2 * s)
    },
    Jh = (o, t, e, s) => s < t ? Es(o, t, s) : 1 - Es(t, e, s),
    qs = [.45, .8, 1.6],
    Po = [2, 25],
    sr = 3,
    Zh = 4,
    nr = .45;

function wa(o, t) {
    if (o.height < 3 || o.sea < Zh || o.rock > .3 || o.slope > .15) return null;
    const e = 1 - Es(.02, .15, o.slope);
    if (t < nr) return o.slope > .1 ? null : {
        place: "mesa",
        quality: e * (1 - t / nr)
    };
    if (t < 1.2) return null;
    const s = (i, r) => Jh(qs[0], qs[1], qs[2], i) * Es(Po[0], Po[0] + 2, r) * (1 - Es(Po[1] - 8, Po[1], r)),
        n = o.river < qs[2] ? s(o.river, o.riverBelow) : 0,
        a = o.lake < qs[2] ? s(o.lake, o.lakeBelow) : 0;
    return n > 0 || a > 0 ? a > n ? {
        place: "lake",
        quality: a * e
    } : {
        place: "river",
        quality: n * e
    } : o.river < qs[2] || o.lake < qs[2] ? null : o.relief < 10 && o.slope < .06 && o.canopy < .7 ? {
        place: "plains",
        quality: (1 - Es(3, 10, o.relief)) * (1 - Es(.2, .7, o.canopy))
    } : o.canopy > .85 && o.river > sr && o.lake > sr && o.slope < .12 ? {
        place: "forest",
        quality: e * (1 - Es(8, 30, o.relief))
    } : null
}
const Qh = 1500,
    or = 4;

function mc(o) {
    const t = o.size,
        e = o.spec.faceAcres / o.spec.faceSize;
    return o.faces.map(s => {
        const n = new Int8Array(t * t).fill(-1),
            a = new Uint8Array(t * t),
            i = [],
            r = [],
            c = l => s.land[l * 4 + 1] < 0;
        for (let l = 0; l < t * t; l++) {
            if (!c(l) || a[l]) continue;
            for (r.length = 0, i.push(l), a[l] = 1; i.length;) {
                const d = i.pop();
                r.push(d);
                const u = d % t,
                    f = (d - u) / t,
                    m = p => {
                        c(p) && !a[p] && (a[p] = 1, i.push(p))
                    };
                u > 0 && m(d - 1), u < t - 1 && m(d + 1), f > 0 && m(d - t), f < t - 1 && m(d + t)
            }
            const h = r.length * e * e < Qh ? 1 : 0;
            for (const d of r) n[d] = h
        }
        return n
    })
}
class tu {
    constructor(t) {
        x(this, "land");
        x(this, "lakes");
        x(this, "mesas");
        this.land = t, this.lakes = mc(t.planet), this.mesas = t.planet.features.filter(e => e.kind === "mesa").map(e => ({
            direction: e.direction,
            across: e.across ?? 20
        }))
    }
    lakeNear(t, e, s) {
        const n = this.land.size,
            a = this.lakes[t],
            i = {
                face: t,
                i: e,
                j: s
            },
            r = .5,
            c = this.land.land({
                face: t,
                i: e + r,
                j: s
            }, 1) - this.land.land({
                face: t,
                i: e - r,
                j: s
            }, 1),
            l = this.land.land({
                face: t,
                i: e,
                j: s + r
            }, 1) - this.land.land({
                face: t,
                i: e,
                j: s - r
            }, 1),
            h = Math.hypot(c, l) || 1,
            d = this.land.land(i, 1) / this.land.cell + .6,
            u = Math.round(e - c / h * d),
            f = Math.round(s - l / h * d);
        for (let m = 0; m <= 2; m++)
            for (let p = -m; p <= m; p++)
                for (let w = -m; w <= m; w++) {
                    const g = Math.min(n - 1, Math.max(0, u + w)),
                        y = Math.min(n - 1, Math.max(0, f + p)),
                        M = a[y * n + g];
                    if (M >= 0) return M === 1
                }
        return !1
    }
    sample(t, e, s) {
        const n = this.land,
            a = {
                face: t,
                i: e,
                j: s
            },
            i = n.land(a, 1);
        if (i < .3) return null;
        const r = n.water(a, 0);
        if (r < .2) return null;
        const c = n.land(a, 0),
            l = .5 / n.cell,
            h = (n.land({
                face: t,
                i: e + l,
                j: s
            }, 0) - n.land({
                face: t,
                i: e - l,
                j: s
            }, 0)) / Vt,
            d = (n.land({
                face: t,
                i: e,
                j: s + l
            }, 0) - n.land({
                face: t,
                i: e,
                j: s - l
            }, 0)) / Vt;
        let u = c,
            f = c;
        const m = 1.5 / n.cell;
        for (let b = 0; b < 8; b++) {
            const A = b / 8 * Math.PI * 2,
                v = n.land({
                    face: t,
                    i: e + Math.cos(A) * m,
                    j: s + Math.sin(A) * m
                }, 0);
            u = Math.min(u, v), f = Math.max(f, v)
        }
        let p = 1 / 0,
            w = 0;
        r < or && (p = r, w = c - n.water(a, 1));
        let g = 1 / 0,
            y = 0,
            M = i;
        return i < or && this.lakeNear(t, e, s) && (g = i, y = c, M = 1 / 0), {
            height: c,
            slope: Math.hypot(h, d),
            relief: f - u,
            canopy: n.cover(a, 0) * n.kept(a),
            rock: n.cover(a, 3),
            river: p,
            riverBelow: w,
            lake: g,
            lakeBelow: y,
            sea: M
        }
    }
    onMesa(t, e, s) {
        let n = 1 / 0;
        for (const {
                direction: a,
                across: i
            }
            of this.mesas) {
            const r = Math.min(1, t * a[0] + e * a[1] + s * a[2]);
            r < .99 || (n = Math.min(n, Math.acos(r) * this.land.radius / (i / 2)))
        }
        return n
    }
    judge(t, e, s) {
        const n = this.land.locate(t, e, s),
            a = this.sample(n.face, n.i, n.j);
        return a ? wa(a, this.onMesa(t, e, s)) : null
    }
    judgeLoose(t, e, s) {
        const n = this.land.locate(t, e, s);
        return this.judgeCell(n.face, n.i, n.j, [t, e, s])
    }
    judgeCell(t, e, s, n = this.land.direction(t, e, s)) {
        const [a, i, r] = n, c = this.sample(t, e, s);
        if (!c || c.height < 3 || c.sea < 2 || c.rock > .3 || c.slope > .15) return null;
        const l = wa(c, this.onMesa(a, i, r));
        return l && l.quality > .05 ? l : c.river < .45 || c.lake < .45 ? null : {
            place: c.canopy < .6 ? "plains" : "forest",
            quality: .25 * (1 - c.slope / .15)
        }
    }
    whyCell(t, e, s) {
        const n = this.sample(t, e, s);
        return n ? n.height < 3 || n.sea < 2 ? "by the water" : n.rock > .3 ? "bare rock" : n.slope > .15 ? "too steep" : null : "water"
    }
    why(t, e, s) {
        const n = this.land.locate(t, e, s),
            a = this.sample(n.face, n.i, n.j);
        return a ? a.height < 3 || a.sea < 4 ? "by the sea" : a.rock > .3 ? "bare rock" : a.slope > .15 ? "too steep" : wa(a, this.onMesa(t, e, s)) ? null : "too near the water" : "water"
    }
}
class eu extends Yh {
    constructor(t, e) {
        super(su(t), {
            keep: e.textures.keep,
            sun: e.sun,
            settings: ii
        })
    }
}
const gs = (o, t, e) => {
    const s = Math.min(1, Math.max(0, (e - o) / (t - o)));
    return s * s * (3 - 2 * s)
};

function su(o) {
    const t = o.land,
        e = nu(o),
        s = [],
        n = [],
        a = o.cellM / t.cell;
    for (const r of t.planet.features) {
        if (r.kind === "waterfall") continue;
        const c = t.locate(...r.direction);
        if (c.face !== o.spec.face) continue;
        const [l, h] = o.toBoard(c.i, c.j), d = (r.across ?? 20) / 2 * a;
        l < -d || h < -d || l > o.size + d || h > o.size + d || (r.kind === "mesa" ? s : n).push({
            x: l,
            z: h,
            r: d
        })
    }
    const i = (r, c) => {
        const l = t.size,
            h = Math.min(l - 1, Math.max(0, Math.round(r))),
            d = Math.min(l - 1, Math.max(0, Math.round(c)));
        return e[d * l + h]
    };
    return {
        get size() {
            return o.size
        },
        height: (r, c) => o.height(r, c),
        site(r, c, l, h) {
            const d = o,
                u = d.cellAt(r, c),
                f = t.land(u, 1);
            if (f < .05) return null;
            const m = t.water(u, 0),
                p = Zs(t.land(u, 2), t.land(u, 3)),
                w = Math.min(m, m < 1.5 ? p : 8);
            if (w < .03 || d.wet(r, c)) return null;
            const g = 25,
                y = d.landHeightAt(r, c),
                M = d.landHeightAt(r - g, c),
                b = d.landHeightAt(r + g, c),
                A = d.landHeightAt(r, c - g),
                v = d.landHeightAt(r, c + g),
                k = (b - M) / (2 * g),
                z = (v - A) / (2 * g),
                S = Math.hypot(k, z),
                I = (M + b + A + v - 4 * y) / (g * g),
                T = Math.max(gs(.25, .75, t.cover(u, 3)), gs(.9, 1.4, S)),
                P = X0(d, r, c, t.cover(u, 0));
            l.x = r, l.z = c, l.ground = Math.min(1, P * h.density) * (1 - T) * gs(.03, .14, w) * gs(.05, .25, f), l.shore = 1 - gs(.25, 1.4, f), l.bank = (1 - gs(.12, .9, w)) * (1 - l.shore * .5), l.gully = gs(.022, .06, I), l.ridge = gs(.015, .05, -I), l.rock = T, l.slope = S, l.water = Math.min(f, w), l.lake = i(u.i, u.j), l.upland = t.cover(u, 1), l.bare = t.cover(u, 2), l.mesa = ar(s, r, c, .8, 1.25), l.burnt = ar(n, r, c, .5, 1.6) * .8;
            const j = S || 1;
            return l.dx = S ? -k / j : 1, l.dz = S ? -z / j : 0, l.u = (u.i + .5) / t.size, l.v = (u.j + .5) / t.size, l.y = y, l
        }
    }
}

function ar(o, t, e, s, n) {
    let a = 0;
    for (const i of o) {
        const r = Math.hypot(i.x - t, i.z - e) / i.r;
        a = Math.max(a, 1 - gs(s, n, r))
    }
    return a
}

function nu(o) {
    const t = o.land.planet,
        e = t.size,
        s = mc(t)[o.spec.face],
        n = new Float32Array(e * e),
        a = new Uint8Array(e * e);
    let i = [];
    for (let r = 0; r < e * e; r++) s[r] < 0 || (n[r] = s[r], a[r] = 1, i.push(r));
    for (; i.length;) {
        const r = [];
        for (const c of i) {
            const l = c % e,
                h = (c - l) / e,
                d = u => {
                    a[u] || (a[u] = 1, n[u] = n[c], r.push(u))
                };
            l > 0 && d(c - 1), l < e - 1 && d(c + 1), h > 0 && d(c - e), h < e - 1 && d(c + e)
        }
        i = r
    }
    return n
}

function je(o, t) {
    let e = 0;
    for (const [, n] of t) e += n;
    let s = o.next() * e;
    for (const [n, a] of t)
        if (s -= a, s <= 0) return n;
    return t[t.length - 1][0]
}
const ln = [
        ["thatch", 3],
        ["palm", 2]
    ],
    ya = [
        ["bamboo", 2],
        ["wattle", 2],
        ["plank", 1.5]
    ];

function zt(o, t, e) {
    return {
        kind: o,
        role: t,
        plan: "rect",
        base: {
            kind: "ground",
            height: 0
        },
        walls: "plank",
        veranda: {
            depth: 0,
            wrap: !1
        },
        door: 0,
        smoke: !1,
        lantern: !1,
        features: [],
        shows: "clearing",
        ...e
    }
}
const Qe = {
        house: {
            role: "home",
            title: "a thatched house",
            siting: "house",
            design: o => zt("house", "home", {
                width: o.range(6.2, 8.6),
                depth: o.range(4.4, 5.6),
                wall: o.range(2.1, 2.5),
                walls: je(o, [...ya, ["clay", 1]]),
                roof: {
                    form: o.next() < .55 ? "hip" : "gable",
                    cover: je(o, ln),
                    rise: o.range(2, 2.9),
                    overhang: o.range(.6, .9)
                },
                veranda: {
                    depth: o.next() < .55 ? o.range(1.2, 1.6) : 0,
                    wrap: !1
                },
                door: o.range(-.25, .25),
                smoke: o.next() < .3,
                lantern: o.next() < .6,
                features: o.next() < .5 ? ["shutters"] : []
            })
        },
        verandaHouse: {
            role: "home",
            title: "a tin-roofed house with a wide veranda",
            siting: "house",
            design: o => zt("verandaHouse", "home", {
                width: o.range(8.5, 11.5),
                depth: o.range(6.2, 7.6),
                base: {
                    kind: "stilts",
                    height: o.range(.5, .9)
                },
                wall: o.range(2.4, 2.8),
                walls: "plank",
                roof: {
                    form: o.next() < .6 ? "hip" : "gable",
                    cover: "tin",
                    rise: o.range(1.5, 2.1),
                    overhang: .5
                },
                veranda: {
                    depth: o.range(1.6, 2.2),
                    wrap: !0
                },
                door: o.range(-.15, .15),
                lantern: !0,
                features: ["steps", "shutters"]
            })
        },
        stiltHouse: {
            role: "home",
            title: "a house on tall stilts",
            siting: "house",
            design: o => zt("stiltHouse", "home", {
                width: o.range(6, 8.6),
                depth: o.range(4.5, 6),
                base: {
                    kind: "stilts",
                    height: o.range(1.8, 3)
                },
                wall: o.range(2, 2.4),
                walls: je(o, [
                    ["plank", 3],
                    ["bamboo", 1.5]
                ]),
                roof: {
                    form: "gable",
                    cover: je(o, [...ln, ["tin", 1]]),
                    rise: o.range(1.8, 2.6),
                    overhang: o.range(.6, .9)
                },
                veranda: {
                    depth: o.range(1.2, 1.6),
                    wrap: !1
                },
                door: o.range(-.2, .2),
                smoke: o.next() < .4,
                lantern: o.next() < .7,
                features: ["ladder"]
            })
        },
        roundhouse: {
            role: "home",
            title: "a great round house under a cone of thatch",
            siting: "house",
            design: o => {
                const t = o.range(9, 14);
                return zt("roundhouse", "home", {
                    plan: o.next() < .75 ? "round" : "oval",
                    width: t,
                    depth: t * o.range(.85, 1),
                    wall: o.range(1.5, 2),
                    walls: je(o, [
                        ["wattle", 2],
                        ["clay", 1.5],
                        ["bamboo", 1]
                    ]),
                    roof: {
                        form: "cone",
                        cover: "thatch",
                        rise: t * o.range(.5, .62),
                        overhang: o.range(.8, 1.2)
                    },
                    smoke: !0,
                    lantern: o.next() < .5
                })
            }
        },
        longhouse: {
            role: "home",
            title: "a longhouse",
            siting: "house",
            design: o => zt("longhouse", "home", {
                width: o.range(16, 24),
                depth: o.range(6.5, 8),
                base: o.next() < .5 ? {
                    kind: "stilts",
                    height: o.range(.8, 1.4)
                } : {
                    kind: "ground",
                    height: 0
                },
                wall: o.range(2, 2.4),
                walls: je(o, ya),
                roof: {
                    form: "gable",
                    cover: je(o, ln),
                    rise: o.range(3, 4.2),
                    overhang: o.range(.8, 1.1)
                },
                veranda: {
                    depth: o.range(1.4, 1.8),
                    wrap: !1
                },
                door: o.range(-.3, .3),
                smoke: !0,
                lantern: o.next() < .6,
                features: ["steps"]
            })
        },
        raftHouse: {
            role: "home",
            title: "a house on a raft, moored at the bank",
            siting: "water",
            design: o => zt("raftHouse", "home", {
                width: o.range(6, 7.6),
                depth: o.range(4, 5),
                base: {
                    kind: "raft",
                    height: .4
                },
                wall: o.range(1.9, 2.2),
                walls: je(o, [
                    ["plank", 2],
                    ["bamboo", 2]
                ]),
                roof: {
                    form: "gable",
                    cover: je(o, [
                        ["palm", 2],
                        ["tin", 1.5]
                    ]),
                    rise: o.range(1.2, 1.7),
                    overhang: .5
                },
                veranda: {
                    depth: 1.2,
                    wrap: !1
                },
                lantern: !0
            })
        },
        treeHouse: {
            role: "home",
            title: "a house built round a great tree",
            siting: "tree",
            design: o => zt("treeHouse", "home", {
                plan: o.next() < .5 ? "round" : "rect",
                width: o.range(5.2, 6.6),
                depth: o.range(4.8, 5.8),
                base: {
                    kind: "tree",
                    height: o.range(4, 6.5)
                },
                wall: o.range(1.9, 2.2),
                walls: je(o, ya),
                roof: {
                    form: o.next() < .6 ? "cone" : "hip",
                    cover: je(o, ln),
                    rise: o.range(2.2, 3),
                    overhang: .8
                },
                veranda: {
                    depth: 1,
                    wrap: !0
                },
                lantern: !0,
                features: ["tree", "ladder"]
            })
        },
        cookhouse: {
            role: "work",
            title: "a cook house",
            siting: "yard",
            design: o => zt("cookhouse", "work", {
                width: o.range(3.4, 4.6),
                depth: o.range(2.9, 3.6),
                wall: 2,
                walls: o.next() < .6 ? "open" : "wattle",
                roof: {
                    form: "gable",
                    cover: je(o, ln),
                    rise: o.range(1.2, 1.7),
                    overhang: .6
                },
                smoke: !0
            })
        },
        granary: {
            role: "work",
            title: "a granary on rat-guard posts",
            siting: "yard",
            design: o => zt("granary", "work", {
                plan: o.next() < .4 ? "round" : "rect",
                width: o.range(2.4, 3.2),
                depth: o.range(2.4, 3),
                base: {
                    kind: "stilts",
                    height: o.range(1.2, 1.6)
                },
                wall: 1.6,
                walls: o.next() < .5 ? "wattle" : "plank",
                roof: {
                    form: o.next() < .5 ? "cone" : "hip",
                    cover: "thatch",
                    rise: o.range(1.6, 2.3),
                    overhang: .5
                },
                features: ["ratGuards", "ladder"]
            })
        },
        dryingPatio: {
            role: "work",
            title: "a drying floor under a sliding roof",
            siting: "yard",
            design: o => zt("dryingPatio", "work", {
                width: o.range(5.5, 8),
                depth: o.range(4, 5),
                wall: 1.3,
                walls: "open",
                roof: {
                    form: "gable",
                    cover: o.next() < .6 ? "tin" : "palm",
                    rise: o.range(.8, 1.2),
                    overhang: .3
                },
                features: ["slidingRoof"]
            })
        },
        smokehouse: {
            role: "work",
            title: "a smokehouse",
            siting: "yard",
            design: o => zt("smokehouse", "work", {
                width: o.range(2.4, 3),
                depth: o.range(2.4, 3),
                wall: 2.3,
                walls: o.next() < .5 ? "clay" : "wattle",
                roof: {
                    form: "gable",
                    cover: "thatch",
                    rise: o.range(1.1, 1.5),
                    overhang: .4
                },
                smoke: !0
            })
        },
        pressShed: {
            role: "work",
            title: "a manioc press shed",
            siting: "yard",
            design: o => zt("pressShed", "work", {
                width: o.range(4, 5.6),
                depth: o.range(3, 3.7),
                wall: 2,
                walls: "open",
                roof: {
                    form: "gable",
                    cover: "palm",
                    rise: o.range(1.1, 1.5),
                    overhang: .5
                }
            })
        },
        boatShed: {
            role: "work",
            title: "a boat shed",
            siting: "bank",
            design: o => zt("boatShed", "work", {
                width: o.range(3.2, 4),
                depth: o.range(6, 8),
                wall: 1.9,
                walls: "open",
                roof: {
                    form: "gable",
                    cover: je(o, ln),
                    rise: o.range(1.4, 1.9),
                    overhang: .5
                }
            })
        },
        mill: {
            role: "work",
            title: "a small mill with a waterwheel",
            siting: "bank",
            design: o => zt("mill", "work", {
                width: o.range(3.6, 4.6),
                depth: o.range(3, 3.6),
                wall: 2.3,
                walls: "plank",
                roof: {
                    form: "gable",
                    cover: o.next() < .5 ? "plank" : "thatch",
                    rise: o.range(1.3, 1.7),
                    overhang: .5
                },
                features: ["waterwheel"]
            })
        },
        kiln: {
            role: "work",
            title: "a clay kiln",
            siting: "away",
            design: o => {
                const t = o.range(2.2, 3);
                return zt("kiln", "work", {
                    plan: "round",
                    width: t,
                    depth: t,
                    wall: 1.2,
                    walls: "clay",
                    roof: {
                        form: "none",
                        cover: "thatch",
                        rise: .9,
                        overhang: 0
                    },
                    smoke: !0,
                    shows: "yard"
                })
            }
        },
        store: {
            role: "work",
            title: "a store",
            siting: "yard",
            design: o => zt("store", "work", {
                width: o.range(3, 4.6),
                depth: o.range(2.6, 3.4),
                wall: 2.1,
                walls: "plank",
                roof: {
                    form: "gable",
                    cover: o.next() < .5 ? "tin" : "thatch",
                    rise: o.range(1, 1.4),
                    overhang: .4
                }
            })
        },
        shelter: {
            role: "work",
            title: "an open shelter",
            siting: "fields",
            design: o => zt("shelter", "work", {
                width: o.range(5, 8),
                depth: o.range(3.4, 4.6),
                wall: 2.1,
                walls: "open",
                roof: {
                    form: "shed",
                    cover: o.next() < .6 ? "tin" : "palm",
                    rise: o.range(.8, 1.2),
                    overhang: .4
                }
            })
        },
        coop: {
            role: "work",
            title: "a hen coop",
            siting: "yard",
            design: o => zt("coop", "work", {
                width: o.range(1.8, 2.4),
                depth: o.range(1.4, 1.8),
                base: {
                    kind: "stilts",
                    height: .6
                },
                wall: 1,
                walls: "wattle",
                roof: {
                    form: "shed",
                    cover: "palm",
                    rise: .5,
                    overhang: .3
                },
                features: ["ladder"],
                shows: "yard"
            })
        },
        latrine: {
            role: "work",
            title: "a latrine",
            siting: "away",
            design: o => zt("latrine", "work", {
                width: 1.4,
                depth: 1.4,
                wall: 2,
                walls: o.next() < .5 ? "plank" : "wattle",
                roof: {
                    form: "shed",
                    cover: o.next() < .5 ? "tin" : "palm",
                    rise: .4,
                    overhang: .2
                },
                shows: "yard"
            })
        },
        nursery: {
            role: "care",
            title: "a seedling nursery under shade cloth",
            siting: "fields",
            design: o => zt("nursery", "care", {
                width: o.range(7, 12),
                depth: o.range(4.5, 6),
                wall: 2.2,
                walls: "open",
                roof: {
                    form: "flat",
                    cover: "cloth",
                    rise: .2,
                    overhang: .2
                },
                features: ["seedlings"]
            })
        },
        seedStore: {
            role: "care",
            title: "a seed store",
            siting: "yard",
            design: o => zt("seedStore", "care", {
                width: o.range(3, 4),
                depth: o.range(2.6, 3.2),
                base: {
                    kind: "stilts",
                    height: o.range(.8, 1.2)
                },
                wall: 2,
                walls: "plank",
                roof: {
                    form: "gable",
                    cover: "tin",
                    rise: 1.1,
                    overhang: .4
                },
                features: o.next() < .6 ? ["ratGuards", "shutters", "solarPanel"] : ["ratGuards", "shutters"]
            })
        },
        lookout: {
            role: "care",
            title: "a lookout tower over the canopy",
            siting: "rise",
            design: o => zt("lookout", "care", {
                width: 3.2,
                depth: 3.2,
                base: {
                    kind: "stilts",
                    height: o.range(26, 34)
                },
                wall: 1.1,
                walls: "rail",
                roof: {
                    form: "hip",
                    cover: o.next() < .5 ? "tin" : "thatch",
                    rise: 1.2,
                    overhang: .5
                },
                lantern: o.next() < .6,
                features: ["ladder"],
                shows: "far"
            })
        },
        canopyPlatform: {
            role: "care",
            title: "a platform up in the canopy",
            siting: "tree",
            design: o => {
                const t = o.range(3, 4.2);
                return zt("canopyPlatform", "care", {
                    plan: "round",
                    width: t,
                    depth: t,
                    base: {
                        kind: "tree",
                        height: o.range(11, 17)
                    },
                    wall: 1,
                    walls: "rail",
                    roof: o.next() < .4 ? {
                        form: "cone",
                        cover: "palm",
                        rise: 1.4,
                        overhang: .4
                    } : {
                        form: "none",
                        cover: "palm",
                        rise: 0,
                        overhang: 0
                    },
                    features: ["tree", "ladder"]
                })
            }
        },
        researchHut: {
            role: "home",
            title: "a research hut with a weather mast",
            siting: "house",
            design: o => zt("researchHut", "home", {
                width: o.range(5, 6.6),
                depth: o.range(4, 4.8),
                base: {
                    kind: "stilts",
                    height: o.range(.8, 1.4)
                },
                wall: 2.3,
                walls: "plank",
                roof: {
                    form: o.next() < .5 ? "shed" : "gable",
                    cover: "tin",
                    rise: o.range(.9, 1.3),
                    overhang: .5
                },
                veranda: {
                    depth: 1.3,
                    wrap: !1
                },
                lantern: !0,
                features: ["steps", "solarPanel", "weatherMast", "shutters"]
            })
        },
        birdHide: {
            role: "care",
            title: "a bird hide at the water",
            siting: "bank",
            design: o => zt("birdHide", "care", {
                width: o.range(3, 4),
                depth: o.range(2, 2.4),
                base: o.next() < .5 ? {
                    kind: "stilts",
                    height: o.range(.6, 1)
                } : {
                    kind: "ground",
                    height: 0
                },
                wall: 1.9,
                walls: "wattle",
                roof: {
                    form: "shed",
                    cover: "palm",
                    rise: .4,
                    overhang: .3
                },
                features: ["slit"]
            })
        },
        shrine: {
            role: "accent",
            title: "a small shrine under the biggest tree",
            siting: "tree",
            design: o => {
                const t = o.range(1, 1.4);
                return zt("shrine", "accent", {
                    width: t,
                    depth: t,
                    base: {
                        kind: "stilts",
                        height: o.range(.9, 1.2)
                    },
                    wall: .7,
                    walls: "open",
                    roof: {
                        form: o.next() < .5 ? "hip" : "gable",
                        cover: "plank",
                        rise: .6,
                        overhang: .25
                    },
                    lantern: !0,
                    shows: "yard"
                })
            }
        }
    },
    Jo = {
        manioc: {
            name: "manioc",
            rows: 1.1,
            plants: 1,
            height: 2,
            habit: "shrub",
            wet: !1
        },
        maize: {
            name: "maize",
            rows: .9,
            plants: .4,
            height: 2.2,
            habit: "stalk",
            wet: !1
        },
        rice: {
            name: "rice",
            rows: .3,
            plants: .2,
            height: .8,
            habit: "paddy",
            wet: !0
        },
        taro: {
            name: "taro",
            rows: .8,
            plants: .6,
            height: .9,
            habit: "paddy",
            wet: !0
        },
        beans: {
            name: "beans",
            rows: .8,
            plants: .3,
            height: .5,
            habit: "low",
            wet: !1
        },
        yam: {
            name: "yams",
            rows: 1.3,
            plants: 1.3,
            height: .7,
            habit: "mound",
            wet: !1
        },
        pineapple: {
            name: "pineapple",
            rows: 1,
            plants: .5,
            height: .8,
            habit: "low",
            wet: !1
        },
        sugarcane: {
            name: "sugar cane",
            rows: 1.4,
            plants: .5,
            height: 3,
            habit: "stalk",
            wet: !1
        },
        vegetables: {
            name: "vegetables",
            rows: 1.2,
            plants: .4,
            height: .4,
            habit: "bed",
            wet: !1
        },
        pasture: {
            name: "pasture",
            rows: 0,
            plants: 0,
            height: .3,
            habit: "grass",
            wet: !1
        },
        fallow: {
            name: "fallow",
            rows: 0,
            plants: 0,
            height: 1.2,
            habit: "grass",
            wet: !1
        }
    };
[...Object.keys(Jo)];
const Ua = 2.5,
    Lt = 32,
    hn = 14,
    Ds = 18e4,
    Fo = {
        enabled: !0,
        density: 2.6,
        full: 95,
        thinning: 1.6,
        reach: 340,
        blades: 6,
        budget: 3
    };
class ou {
    constructor(t, e) {
        x(this, "group", new ds);
        x(this, "settings", {
            ...Fo
        });
        x(this, "u", {
            height: E(.55),
            heightVariety: E(.45),
            patchiness: E(.6),
            width: E(.07),
            spread: E(.12),
            lean: E(.45),
            wind: E(.35),
            windSpeed: E(1.6),
            windTurn: E(.6),
            gustScale: E(60),
            gustSpeed: E(6),
            tips: E(.35),
            feet: E(.45),
            jitter: E(.12),
            flowers: E(.35),
            flowerSize: E(.055),
            flowerPixels: E(16),
            worn: E(.75),
            minPixels: E(1.1),
            fadePixels: E(3)
        });
        x(this, "board");
        x(this, "view");
        x(this, "chunks", new Map);
        x(this, "across");
        x(this, "roots", _s(new Float32Array(Ds * 4), "vec4"));
        x(this, "dice", _s(new Float32Array(Ds * 4), "vec4"));
        x(this, "look", _s(Ds, "vec4"));
        x(this, "shape", _s(Ds, "vec4"));
        x(this, "eye", E(new _));
        x(this, "pixel", E(.001));
        x(this, "count", E(0, "uint"));
        x(this, "full", E(Fo.full));
        x(this, "thinning", E(Fo.thinning));
        x(this, "reach", E(Fo.reach));
        x(this, "time", E(0));
        x(this, "way", E(new Kt(1, 0)));
        x(this, "push", E(1));
        x(this, "gusted", E(new Kt));
        x(this, "drive", null);
        x(this, "compute");
        x(this, "mesh");
        x(this, "geometry");
        x(this, "material");
        x(this, "drawn", 0);
        x(this, "lastEye", new _(1 / 0, 0, 0));
        x(this, "lastLook", new _);
        x(this, "stale", !0);
        x(this, "frustum", new Xr);
        x(this, "matrix", new vs);
        x(this, "spot", {
            face: 0,
            i: 0,
            j: 0
        });
        x(this, "buffer", new Kt);
        x(this, "tufts", 0);
        x(this, "fields", null);
        this.board = t, this.view = e, this.across = Math.ceil(t.size / Lt), this.compute = this.makeCompute(), this.geometry = this.tuftGeometry(this.settings.blades), this.material = this.makeMaterial(), this.mesh = new Ke(this.geometry, this.material), this.mesh.frustumCulled = !1, this.mesh.receiveShadow = !0, this.mesh.castShadow = !1, this.mesh.renderOrder = 1, this.group.add(this.mesh)
    }
    refresh() {
        this.chunks.clear(), this.geometry.userData.blades !== this.settings.blades && (this.geometry.dispose(), this.geometry = this.tuftGeometry(this.settings.blades), this.mesh.geometry = this.geometry), this.stale = !0
    }
    regrade(t, e, s, n) {
        const a = Math.max(0, Math.floor(t / Lt)),
            i = Math.min(this.across - 1, Math.floor(s / Lt)),
            r = Math.max(0, Math.floor(e / Lt)),
            c = Math.min(this.across - 1, Math.floor(n / Lt));
        for (let l = r; l <= c; l++)
            for (let h = a; h <= i; h++) this.chunks.delete(l * this.across + h);
        this.stale = !0
    }
    make(t, e) {
        const s = this.board,
            n = s.land,
            a = this.view,
            i = Math.max(1, Math.round(Lt * Math.sqrt(this.settings.density))),
            r = Lt / i,
            c = [0, 0, 0, 0],
            l = [0, 0, 0, 0],
            h = [];
        let d = 1 / 0,
            u = -1 / 0;
        for (let g = 0; g < i; g++)
            for (let y = 0; y < i; y++) {
                const M = t * i + y,
                    b = e * i + g;
                ze(M + 3001, b - 7919, c);
                const A = t * Lt + (y + .5 + (c[0] - .5) * .9) * r,
                    v = e * Lt + (g + .5 + (c[1] - .5) * .9) * r;
                if (A < .5 || v < .5 || A > s.size - .5 || v > s.size - .5) continue;
                const k = s.cellAt(A, v, this.spot);
                if (n.land(k, 1) < .03) continue;
                const z = n.water(k, 0),
                    S = Zs(n.land(k, 2), n.land(k, 3));
                if (Math.min(z, z < 1.5 ? S : 8) < .012 || n.cover(k, 3) > .85) continue;
                const [I, T] = a.groundAt(A, v);
                T < .62 || (ze(M - 5003, b + 1543, l), h.push(A, I, v, c[2], c[3] * Math.PI * 2, .7 + l[0] * .6, T, l[1]), d = Math.min(d, I), u = Math.max(u, I))
            }
        const f = h.length / 8,
            m = Array.from({
                length: f
            }, (g, y) => y).sort((g, y) => h[g * 8 + 3] - h[y * 8 + 3]),
            p = new Float32Array(f * 4),
            w = new Float32Array(f * 4);
        return m.forEach((g, y) => {
            for (let M = 0; M < 4; M++) p[y * 4 + M] = h[g * 8 + M], w[y * 4 + M] = h[g * 8 + 4 + M]
        }), {
            roots: p,
            dice: w,
            count: f,
            low: d,
            high: u
        }
    }
    share(t) {
        const e = this.settings;
        return t > e.reach ? 0 : t <= e.full ? 1 : Math.pow(e.full / t, e.thinning)
    }
    gather(t) {
        const e = this.settings,
            s = t.position;
        t.updateMatrixWorld(), this.matrix.multiplyMatrices(t.projectionMatrix, t.matrixWorldInverse), this.frustum.setFromProjectionMatrix(this.matrix, t.coordinateSystem);
        const n = new _,
            a = new _,
            i = {
                min: n,
                max: a,
                isBox3: !0
            },
            r = Math.ceil(e.reach / Lt) + 1,
            c = Math.max(0, Math.floor(s.x / Lt) - r),
            l = Math.min(this.across - 1, Math.floor(s.x / Lt) + r),
            h = Math.max(0, Math.floor(s.z / Lt) - r),
            d = Math.min(this.across - 1, Math.floor(s.z / Lt) + r),
            u = [];
        for (let y = h; y <= d; y++)
            for (let M = c; M <= l; M++) {
                const b = this.chunks.get(y * this.across + M),
                    A = M * Lt,
                    v = y * Lt,
                    k = b ? b.low : -10,
                    z = b ? b.high + 2 : 900,
                    S = Math.max(A - s.x, 0, s.x - A - Lt),
                    I = Math.max(v - s.z, 0, s.z - v - Lt),
                    T = Math.max(k - s.y, 0, s.y - z),
                    P = Math.hypot(S, T, I);
                P > e.reach || b && !b.count || (n.set(A - hn, k - hn, v - hn), a.set(A + Lt + hn, z + hn, v + Lt + hn), this.frustum.intersectsBox(i) && u.push({
                    ci: M,
                    cj: y,
                    d: P
                }))
            }
        u.sort((y, M) => y.d - M.d);
        const f = performance.now(),
            m = this.roots.value.array,
            p = this.dice.value.array;
        let w = 0,
            g = !1;
        for (const {
                ci: y,
                cj: M,
                d: b
            }
            of u) {
            const A = M * this.across + y;
            let v = this.chunks.get(A);
            if (!v) {
                if (performance.now() - f > e.budget) {
                    g = !0;
                    continue
                }
                v = this.make(y, M), this.chunks.set(A, v)
            }
            const k = Math.min(v.count, Math.ceil(v.count * Math.min(1, this.share(b) * 1.15 + .02)), Ds - w);
            if (!(k <= 0) && (m.set(v.roots.subarray(0, k * 4), w * 4), p.set(v.dice.subarray(0, k * 4), w * 4), w += k, w >= Ds)) break
        }
        if (this.chunks.size > 900)
            for (const y of this.chunks.keys()) {
                const M = y % this.across,
                    b = (y - M) / this.across;
                Math.hypot((M + .5) * Lt - s.x, (b + .5) * Lt - s.z) > e.reach * 2.5 && this.chunks.delete(y)
            }
        for (const y of [this.roots.value, this.dice.value]) y.clearUpdateRanges(), y.addUpdateRange(0, Math.max(4, w * 4)), y.needsUpdate = !0;
        return this.drawn = w, this.tufts = w, g
    }
    update(t, e, s) {
        var h, d;
        const n = this.settings;
        this.time.value += t;
        const a = ((h = this.drive) == null ? void 0 : h.turn) ?? this.u.windTurn.value;
        this.way.value.set(Math.cos(a), Math.sin(a)), this.push.value = ((d = this.drive) == null ? void 0 : d.push) ?? 1;
        const i = this.gusted.value.addScaledVector(this.way.value, this.u.gustSpeed.value * t),
            r = this.u.gustScale.value * 64;
        if (Math.abs(i.x) > r && (i.x -= Math.sign(i.x) * r), Math.abs(i.y) > r && (i.y -= Math.sign(i.y) * r), this.mesh.visible = n.enabled, !n.enabled) return;
        this.full.value = n.full, this.thinning.value = n.thinning, this.reach.value = n.reach;
        const c = e.position,
            l = e.getWorldDirection(new _);
        (this.stale || c.distanceToSquared(this.lastEye) > 9 || l.dot(this.lastLook) < .9997) && (this.stale = this.gather(e), this.lastEye.copy(c), this.lastLook.copy(l)), this.eye.value.copy(c), s.getDrawingBufferSize(this.buffer), this.pixel.value = 2 * Math.tan(e.fov * Math.PI / 360) / Math.max(1, this.buffer.y), this.count.value = this.drawn, this.geometry.instanceCount = this.drawn, this.mesh.visible = this.drawn > 0, this.drawn > 0 && s.compute(this.compute)
    }
    async traceable(t) {
        const e = this.mesh.visible ? this.drawn : 0,
            s = async r => e ? new Float32Array(await t.getArrayBufferAsync(r.value)).slice(0, e * 4) : new Float32Array(0), [n, a] = await Promise.all([s(this.look), s(this.shape)]), i = this.u;
        return {
            count: e,
            roots: this.roots.value.array.slice(0, e * 4),
            dice: this.dice.value.array.slice(0, e * 4),
            look: n,
            shape: a,
            blades: this.settings.blades,
            density: this.settings.density,
            full: this.settings.full,
            thinning: this.settings.thinning,
            reach: this.settings.reach,
            fadePixels: i.fadePixels.value,
            heightVariety: i.heightVariety.value,
            width: i.width.value,
            spread: i.spread.value,
            lean: i.lean.value,
            tips: i.tips.value,
            feet: i.feet.value,
            jitter: i.jitter.value,
            flowerSize: i.flowerSize.value,
            flowers: {
                yellow: this.view.look.c.flowerYellow.value,
                white: this.view.look.c.flowerWhite.value,
                blue: this.view.look.c.flowerBlue.value
            }
        }
    }
    growsOn(t) {
        return le(t.meadow, 0, 1).mul(F(1).sub(R(.05, .45, t.use.x)))
    }
    tallOn(t) {
        const e = this.u;
        return e.height.mul(t.lush).mul(N(F(1), t.patches.x.mul(1.3).add(t.patches.y.mul(.5)).add(.1), e.patchiness)).mul(F(1).sub(t.use.y.mul(e.worn)))
    }
    fieldMaterials() {
        if (this.fields) return this.fields;
        const t = this.view.look,
            e = Nt(vt("normal", "vec3")),
            s = t.paint({
                p: _e.xz,
                height: _e.y,
                slope: F(1).sub(e.y),
                px: null
            }, this.view.maps()),
            n = a => {
                const i = new so({
                    fog: !1
                });
                return i.colorNode = a, i.toneMapped = !1, i
            };
        return this.fields = [n(Rs(W(s.grass, U(0)), U(1 / 2.2))), n(U(this.growsOn(s), le(this.tallOn(s).div(Ua), 0, 1), 0))], this.fields
    }
    makeCompute() {
        const t = this.u,
            e = this.view.look,
            s = this.view.maps();
        return Ve(() => {
            const n = Ra;
            ts(n.greaterThanEqual(this.count), () => {
                w0()
            });
            const a = this.roots.element(n),
                i = this.dice.element(n),
                r = a.xz,
                c = e.paint({
                    p: r,
                    height: a.y,
                    slope: F(1).sub(i.z),
                    px: null
                }, s),
                l = ce(this.eye.sub(a.xyz)),
                h = et(l.lessThan(this.full), F(1), Rs(this.full.div(l), this.thinning)),
                d = le(h.sub(a.w).div(h.mul(.3).add(.02)), 0, 1),
                u = F(1).sub(R(this.reach.mul(.72), this.reach, l)),
                f = this.tallOn(c).mul(N(F(1).sub(t.heightVariety), F(1).add(t.heightVariety), i.y.sub(.7).div(.6))),
                m = f.div(l.mul(this.pixel)),
                p = R(t.fadePixels.mul(.5), t.fadePixels, m),
                g = this.growsOn(c).mul(d).mul(u).mul(p),
                y = c.grass.mul(F(1).add(i.w.sub(.5).mul(2).mul(t.jitter))),
                M = c.flowers,
                b = M.w.mul(t.flowers).mul(.35).mul(R(t.flowerPixels, t.flowerPixels.mul(1.5), m)),
                A = i.w,
                v = et(A.lessThan(b.mul(M.x)), F(1), et(A.lessThan(b.mul(M.x.add(M.y))), F(2), et(A.lessThan(b.mul(M.x.add(M.y).add(M.z))), F(3), F(0)))),
                k = this.way,
                z = Gt(e.textures.noise, r.sub(this.gusted).div(t.gustScale)).level(F(2)).r,
                S = Ut(this.time.mul(t.windSpeed).add(r.x.mul(.21)).add(r.y.mul(.17)).add(a.w.mul(6.283))),
                I = t.wind.mul(this.push).mul(R(.25, .85, z).mul(1.4).add(.25)).mul(S.mul(.35).add(.65));
            this.look.element(n).assign(Mt(y, g)), this.shape.element(n).assign(Mt(f, v, k.mul(I)))
        })().compute(Ds, [64, 1, 1])
    }
    tuftGeometry(t) {
        const e = [],
            s = [],
            n = [],
            a = [0, 0, 0, 0];
        for (let l = 0; l < t; l++) {
            ze(l * 7 + 3, l * 13 + 1, a);
            const h = (l + a[0] * .8) / t * Math.PI * 2,
                d = .2 + a[1] * .8,
                u = .35 + a[2] * .65,
                f = e.length / 4;
            for (const [m, p] of [
                    [0, -1],
                    [0, 1],
                    [.55, -1],
                    [.55, 1],
                    [1, 0]
                ]) e.push(h, d, u, a[3]), s.push(m, p, 0);
            n.push(f, f + 1, f + 2, f + 1, f + 3, f + 2), n.push(f + 2, f + 3, f + 4)
        }
        const i = e.length / 4;
        for (const [l, h] of [
                [0, -1],
                [1, 0],
                [0, 1],
                [-1, 0]
            ]) e.push(0, 0, 0, .5), s.push(l, h, 1);
        n.push(i, i + 1, i + 2, i, i + 2, i + 3);
        const r = new Xa,
            c = e.length / 4;
        return r.setAttribute("position", new ht(new Float32Array(c * 3), 3)), r.setAttribute("blade", new ht(new Float32Array(e), 4)), r.setAttribute("at", new ht(new Float32Array(s), 3)), r.setIndex(n), r.instanceCount = 0, r.userData.blades = t, r
    }
    makeMaterial() {
        const t = this.u,
            e = this.view.look,
            s = new us({
                side: xs,
                roughness: .85
            }),
            n = Ra,
            a = this.roots.element(n),
            i = this.dice.element(n),
            r = this.look.element(n),
            c = this.shape.element(n),
            l = vt("blade", "vec4"),
            h = vt("at", "vec3"),
            d = h.x,
            u = h.y,
            f = h.z,
            m = r.w,
            p = i.y,
            w = c.x.mul(m.sqrt()),
            g = l.x.add(i.x),
            y = kt(aa(g), Ut(g)),
            M = U(0, 1, 0),
            b = l.z.mul(t.lean).mul(w),
            A = a.xyz.add(U(y.x, 0, y.y).mul(l.y.mul(t.spread).mul(p))),
            v = U(c.z, 0, c.w).mul(w),
            k = d.mul(d),
            z = A.add(M.mul(d.mul(w).mul(F(1).sub(k.mul(.15))))).add(U(y.x, 0, y.y).mul(b.mul(d.mul(.4).add(k.mul(.6))))).add(v.mul(k)),
            S = Nt(this.eye.sub(z)),
            I = ce(this.eye.sub(z)),
            T = Nt(U(y.x.mul(l.z.mul(t.lean)), 1, y.y.mul(l.z.mul(t.lean)))),
            P = Nt(po(T, S).add(U(y.y.negate(), 0, y.x).mul(.2))),
            j = I.mul(this.pixel).mul(t.minPixels),
            H = W(t.width.mul(p), j).mul(F(1).sub(d).pow(.8)),
            L = z.add(P.mul(u.mul(H).mul(.5))),
            C = c.y.greaterThan(.5),
            q = a.xyz.add(M.mul(w.mul(1.02))).add(U(y.x, 0, y.y).mul(b.mul(.6))),
            O = Nt(po(M, S).add(U(.001, 0, 0))),
            D = Nt(po(S, O)),
            B = W(t.flowerSize, I.mul(this.pixel).mul(1.4)),
            $ = q.add(v).add(O.mul(d.mul(B))).add(D.mul(u.mul(B))),
            G = m.greaterThan(.02).and(f.lessThan(.5).or(C));
        s.positionNode = et(G, et(f.greaterThan(.5), $, L), a.xyz);
        const V = r.xyz.mul(F(1).add(l.w.sub(.5).mul(t.jitter))).mul(N(F(1).sub(t.feet), F(1), d.pow(.7))),
            J = N(V, V.mul(U(1.3, 1.25, .9)), k.mul(t.tips)),
            Q = et(c.y.lessThan(1.5), e.c.flowerYellow, et(c.y.lessThan(2.5), e.c.flowerWhite, e.c.flowerBlue));
        s.colorNode = no(et(f.greaterThan(.5), Q, J));
        const Y = Nt(po(P, T)),
            ct = et(pe(Y, S).lessThan(0), Y.negate(), Y),
            it = Nt(M.mul(.7).add(ct.mul(.3)));
        return s.normalNode = no(oa.mul(Mt(it, 0)).xyz).normalize(), s
    }
    dispose() {
        this.geometry.dispose(), this.material.dispose();
        for (const t of this.fields ?? []) t.dispose();
        this.chunks.clear()
    }
}
const au = 0,
    iu = 1,
    ru = 2,
    cu = 3,
    lu = 4,
    hu = 5,
    uu = 6,
    du = 7,
    fu = 8,
    mu = 9,
    pu = 10,
    gu = 11,
    wu = 12,
    yu = 13,
    Mu = 14,
    Wn = 15,
    Zo = 0,
    Re = 1,
    As = 2,
    Qn = 3,
    pc = 6,
    bu = .6,
    xu = .12;

function ku(o) {
    const t = new Float32Array(o.length / 3 * 4),
        e = n => [o[n * 3], o[n * 3 + 1], o[n * 3 + 2]],
        s = (n, a, i, r) => {
            const c = Math.hypot(a, i, r);
            c < 1e-6 || t.set([a / c, i / c, r / c, c], n * 4)
        };
    for (let n = 0; n + 2 < o.length / 3; n += 3) {
        const a = [e(n), e(n + 1), e(n + 2)],
            i = [
                [0, 1],
                [1, 2],
                [2, 0]
            ].map(([h, d]) => [Math.hypot(a[h][0] - a[d][0], a[h][1] - a[d][1], a[h][2] - a[d][2]), h, d]).sort((h, d) => h[0] - d[0]),
            [r, c, l] = i[0];
        if (r < i[1][0] * bu) {
            const h = [0, 1, 2].map(d => (a[c][d] - a[l][d]) / 2);
            s(n + c, h[0], h[1], h[2]), s(n + l, -h[0], -h[1], -h[2])
        } else {
            const h = [0, 1, 2].map(u => (a[0][u] + a[1][u] + a[2][u]) / 3);
            if (Math.max(...a.map(u => Math.hypot(u[0] - h[0], u[1] - h[1], u[2] - h[2]))) > xu) continue;
            for (let u = 0; u < 3; u++) s(n + u, a[u][0] - h[0], a[u][1] - h[1], a[u][2] - h[2])
        }
    }
    return t
}
class Me {
    constructor(t) {
        x(this, "positions", []);
        x(this, "parts", []);
        x(this, "seed");
        this.seed = t
    }
    rand() {
        return this.seed = this.seed * 16807 % 2147483647, this.seed / 2147483647
    }
    tri(t, e, s, n = Zo) {
        this.positions.push(...t, ...e, ...s), this.parts.push(n, n, n)
    }
    stem(t, e, s, n, a, i = Re) {
        for (const r of [0, Math.PI / 2]) {
            const c = Math.cos(r) * a / 2,
                l = Math.sin(r) * a / 2;
            this.tri([t - c, e - l, s], [t + c, e + l, s], [t, e, n], i)
        }
    }
    leaf(t, e, s, n, a, i) {
        const r = Math.cos(e),
            c = Math.sin(e),
            l = -c * (i / 2),
            h = r * (i / 2),
            d = [t[0] + r * s * .5, t[1] + c * s * .5, t[2] + n],
            u = [t[0] + r * s, t[1] + c * s, t[2] + n - a],
            f = [d[0] + l, d[1] + h, d[2]],
            m = [d[0] - l, d[1] - h, d[2]];
        this.tri(t, f, m), this.tri(f, u, m)
    }
    done() {
        const t = [],
            e = [],
            s = [],
            n = [],
            a = new Map,
            i = ku(this.positions);
        for (let l = 0; l < this.parts.length; l++) {
            const h = this.positions[l * 3],
                d = this.positions[l * 3 + 1],
                u = this.positions[l * 3 + 2],
                f = [0, 1, 2, 3].map(w => i[l * 4 + w]),
                m = `${h.toFixed(5)},${d.toFixed(5)},${u.toFixed(5)},${this.parts[l]},${f.map(w=>w.toFixed(3)).join(",")}`;
            let p = a.get(m);
            p === void 0 && (p = e.length, a.set(m, p), t.push(h, d, u), e.push(this.parts[l]), s.push(...f)), n.push(p)
        }
        const r = [0, 0, 0];
        for (let l = 0; l + 2 < this.parts.length; l += 3) {
            const [h, d, u] = [l, l + 1, l + 2].map(p => this.positions.slice(p * 3, p * 3 + 3)), f = [d[0] - h[0], d[1] - h[1], d[2] - h[2]], m = [u[0] - h[0], u[1] - h[1], u[2] - h[2]];
            r[this.parts[l] % Qn] += Math.hypot(f[1] * m[2] - f[2] * m[1], f[2] * m[0] - f[0] * m[2], f[0] * m[1] - f[1] * m[0]) / 2
        }
        const c = r[0] + r[1] + r[2] || 1;
        return {
            positions: new Float32Array(t),
            parts: new Float32Array(e),
            sides: new Float32Array(s),
            shares: [r[Re] / c, r[As] / c],
            index: new Uint16Array(n)
        }
    }
}

function vu() {
    const o = new Me(11);
    o.stem(0, 0, 0, 1, .035);
    let t = o.rand() * Math.PI * 2;
    for (let e = 0; e < 8; e++) {
        const s = .18 + e * .085;
        t += Math.PI + (o.rand() - .5) * .9, o.leaf([0, 0, s], t, .36 + o.rand() * .1, .07, .16, .055)
    }
    return o.tri([-.03, 0, .95], [.03, 0, .95], [.01, .02, 1.08], As), o.tri([0, -.03, .95], [0, .03, .95], [.02, .01, 1.06], As), o.done()
}

function Au() {
    const o = new Me(23);
    for (let t = 0; t < 3; t++) {
        const e = t / 3 * Math.PI * 2 + o.rand(),
            s = [Math.cos(e) * .12, Math.sin(e) * .12, .72 + o.rand() * .2];
        o.tri([-.012, 0, 0], [.012, 0, 0], s, Re), o.tri([0, -.012, 0], [0, .012, 0], s, Re);
        for (const [n, a] of [
                [0, .24],
                [-.16, .2]
            ]) {
            const i = 5 + Math.floor(o.rand() * 2),
                r = o.rand() * Math.PI;
            for (let c = 0; c < i; c++) o.leaf([s[0], s[1], s[2] + n], r + c / i * Math.PI * 2, a, .02, .08, .045)
        }
    }
    return o.done()
}

function Su() {
    const o = new Me(37);
    for (let t = 0; t < 9; t++) {
        const e = t / 9 * Math.PI * 2 + o.rand(),
            s = .06 + o.rand() * .1,
            n = .025,
            a = -Math.sin(e) * n,
            i = Math.cos(e) * n,
            r = Math.cos(e) * .03,
            c = Math.sin(e) * .03;
        o.tri([r - a, c - i, 0], [r + a, c + i, 0], [r + Math.cos(e) * s, c + Math.sin(e) * s, .75 + o.rand() * .25])
    }
    return o.done()
}

function zu() {
    const o = new Me(41),
        t = 6;
    for (let e = 0; e < t; e++) {
        const s = e / t * Math.PI * 2 + o.rand() * .6,
            n = .22 + o.rand() * .18,
            a = .55 + o.rand() * .35,
            i = Math.cos(s),
            r = Math.sin(s),
            c = [i * n, r * n, a];
        o.tri([-.01 * r, .01 * i, 0], [.01 * r, -.01 * i, 0], c, Re);
        const l = .5 + o.rand() * .15,
            h = l * .42,
            d = [c[0] + i * l, c[1] + r * l, c[2] - .12],
            u = [c[0] + i * l * .45, c[1] + r * l * .45, c[2] - .02],
            f = [u[0] - r * h, u[1] + i * h, u[2]],
            m = [u[0] + r * h, u[1] - i * h, u[2]];
        o.tri(c, f, m), o.tri(f, d, m)
    }
    return o.done()
}

function Tu() {
    const o = new Me(53);
    for (let t = 0; t < 14; t++) {
        const e = t / 14 * Math.PI * 2 + o.rand() * .4,
            s = .55 + o.rand() * .25,
            n = .45 + o.rand() * .45,
            a = .07,
            i = -Math.sin(e) * a,
            r = Math.cos(e) * a;
        o.tri([i, r, .05], [-i, -r, .05], [Math.cos(e) * s, Math.sin(e) * s, n])
    }
    return o.stem(0, 0, .1, .55, .12, As), o.done()
}

function Iu() {
    const o = new Me(67),
        t = [0, 0, 1];
    for (let e = 0; e < 3; e++) {
        const s = e / 3 * Math.PI * 2 + o.rand() * .5,
            n = [Math.cos(s) * .3, Math.sin(s) * .3, 0],
            a = [-n[0] * .12, -n[1] * .12, 1.04],
            i = -Math.sin(s) * .012,
            r = Math.cos(s) * .012;
        o.tri([n[0] - i, n[1] - r, 0], [n[0] + i, n[1] + r, 0], a, Re), o.tri([n[0], n[1], 0], [n[0], n[1], .04], a, Re);
        const c = 9;
        for (let l = 0; l < c; l++) {
            const h = .08 + l / c * .86 + (o.rand() - .5) * .06,
                d = [n[0] + (t[0] - n[0]) * h, n[1] + (t[1] - n[1]) * h, h],
                u = s + (o.rand() - .5) * 2.4,
                f = .13 * (1.15 - h * .45) * (.8 + o.rand() * .4);
            o.leaf(d, u, f, .02, .06, f * .9)
        }
    }
    for (let e = 0; e < 4; e++) o.leaf([0, 0, 1], o.rand() * Math.PI * 2, .14, -.02, .1, .11);
    return o.done()
}

function On(o, t, e, s, n, a = Zo) {
    const i = Math.atan2(n[1] - e, n[0] - t) + Math.PI / 2,
        r = Math.cos(i) * s / 2,
        c = Math.sin(i) * s / 2;
    o.tri([t - r, e - c, 0], [t + r, e + c, 0], n, a)
}

function Pu() {
    const o = new Me(71);
    for (let t = 0; t < 11; t++) {
        const e = o.rand() * Math.PI * 2,
            s = o.rand() * .12,
            n = Math.cos(e) * s,
            a = Math.sin(e) * s,
            i = .04 + o.rand() * .14;
        On(o, n, a, .03, [n + Math.cos(e) * i, a + Math.sin(e) * i, .7 + o.rand() * .3])
    }
    for (let t = 0; t < 2; t++) {
        const e = o.rand() * Math.PI * 2,
            s = Math.cos(e) * .05,
            n = Math.sin(e) * .05;
        o.stem(s, n, 0, 1.02, .012), o.stem(s, n, .78, .93, .045, As)
    }
    return o.done()
}

function Fu() {
    const o = new Me(79);
    for (let t = 0; t < 9; t++) {
        const e = t / 9 * Math.PI * 2 + o.rand() * .5;
        o.leaf([Math.cos(e) * .04, Math.sin(e) * .04, 0], e, .3 + o.rand() * .35, .55 + o.rand() * .3, .15 + o.rand() * .35, .045)
    }
    for (let t = 0; t < 3; t++) {
        const e = o.rand() * Math.PI * 2,
            s = .1 + o.rand() * .15,
            n = [Math.cos(e) * s, Math.sin(e) * s, .9 + o.rand() * .12];
        On(o, 0, 0, .012, n, Re), o.leaf(n, e, .12, .02, .07, .05);
        const a = o.parts.length;
        o.parts.fill(As, a - 6, a)
    }
    return o.done()
}

function Eu() {
    const o = new Me(83);
    for (let t = 0; t < 2; t++) {
        const e = t * Math.PI + o.rand(),
            s = Math.cos(e) * .06,
            n = Math.sin(e) * .06,
            a = [s * 1.5, n * 1.5, .85 + .15 * t];
        On(o, s, n, .025, a, Re);
        for (let i = 0; i < 4; i++) {
            const r = .12 + i * .17 + (t ? .08 : 0);
            o.leaf([s, n, r], e + i * 2.4 + o.rand(), .24 - i * .035, .04, .1, .11 - i * .015)
        }
        for (let i = 0; i < 3; i++) {
            const r = i / 3 * Math.PI * 2 + o.rand(),
                c = .07;
            o.tri(a, [a[0] + Math.cos(r) * c, a[1] + Math.sin(r) * c, a[2] + .03], [a[0] + Math.cos(r + 1.2) * c, a[1] + Math.sin(r + 1.2) * c, a[2] + .02], As)
        }
    }
    return o.done()
}

function ju() {
    const o = new Me(89);
    for (let t = 0; t < 5; t++) {
        const e = t / 5 * Math.PI * 2 + o.rand() * .8,
            s = .15 + o.rand() * .25,
            n = [Math.cos(e) * s, Math.sin(e) * s, .5 + o.rand() * .4];
        On(o, 0, 0, .03, n, Re);
        const a = .18 + o.rand() * .12;
        for (let i = 0; i < 14; i++) {
            const r = o.rand() * Math.PI * 2,
                c = Math.acos(1 - 2 * o.rand()),
                l = [n[0] + Math.cos(r) * Math.sin(c) * a, n[1] + Math.sin(r) * Math.sin(c) * a, n[2] + Math.cos(c) * a * .8];
            o.leaf(l, o.rand() * Math.PI * 2, .13, .03, .05, .08)
        }
    }
    return o.done()
}

function Hu() {
    const o = new Me(97),
        t = 7;
    for (let e = 0; e < t; e++) {
        const s = e / t * Math.PI * 2 + o.rand() * .5,
            n = Math.cos(s),
            a = Math.sin(s),
            i = .7 + o.rand() * .3,
            r = .75 + o.rand() * .25,
            c = h => [n * i * h, a * i * h, r * Math.sin(h * Math.PI * .85) * (1 - h * .25)],
            l = 4;
        for (let h = 0; h < l; h++) {
            const d = c(h / l),
                u = c((h + 1) / l),
                f = .2 * (1 - h / l * .65);
            for (const m of [-1, 1]) o.tri(d, u, [(d[0] + u[0]) / 2 - a * f * m, (d[1] + u[1]) / 2 + n * f * m, (d[2] + u[2]) / 2 - .03])
        }
    }
    return o.done()
}

function Ru() {
    const o = new Me(101),
        t = 6;
    for (let e = 0; e < t; e++) {
        const s = e / t * Math.PI * 2 + o.rand() * .7,
            n = Math.cos(s),
            a = Math.sin(s),
            i = .45 + o.rand() * .35,
            r = .1 + o.rand() * .15,
            c = [n * r, a * r, i];
        On(o, n * .02, a * .02, .03, c, Re);
        const l = .42 + o.rand() * .18,
            h = l * .24,
            d = .12 + o.rand() * .15,
            u = [c[0] + n * l, c[1] + a * l, c[2] + d - .18],
            f = [c[0] + n * l * .5, c[1] + a * l * .5, c[2] + d],
            m = [f[0] - a * h, f[1] + n * h, f[2] - .03],
            p = [f[0] + a * h, f[1] - n * h, f[2] - .03];
        o.tri(c, m, f), o.tri(c, f, p), o.tri(m, u, f), o.tri(f, u, p)
    }
    return o.done()
}

function Ou() {
    const o = new Me(103);
    for (let t = 0; t < 4; t++) o.leaf([0, 0, .02], t / 4 * Math.PI * 2 + o.rand(), .3, .12, .12, .12);
    for (let t = 0; t < 5; t++) {
        const e = o.rand() * Math.PI * 2,
            s = .05 + o.rand() * .2,
            n = [Math.cos(e) * s, Math.sin(e) * s, .6 + o.rand() * .4];
        On(o, 0, 0, .02, n, Re);
        const a = .1 + o.rand() * .05,
            i = 5,
            r = o.rand() * Math.PI;
        for (let c = 0; c < i; c++) {
            const l = r + c / i * Math.PI * 2,
                h = l + Math.PI * 2 / i;
            o.tri(n, [n[0] + Math.cos(l) * a, n[1] + Math.sin(l) * a, n[2] + .02], [n[0] + Math.cos(h) * a * .45, n[1] + Math.sin(h) * a * .45, n[2] + .01], As)
        }
    }
    return o.done()
}

function Lu() {
    const o = new Me(107),
        t = 7,
        s = [{
            r: .75,
            z: -.15
        }, {
            r: .62,
            z: .5
        }].map(({
            r: a,
            z: i
        }) => Array.from({
            length: t
        }, (r, c) => {
            const l = c / t * Math.PI * 2,
                h = a * (.8 + o.rand() * .35);
            return [Math.cos(l) * h, Math.sin(l) * h * .8, i + o.rand() * .12]
        })),
        n = [.05, .03, .85];
    for (let a = 0; a < t; a++) {
        const i = (a + 1) % t,
            [r, c] = s;
        o.tri(r[a], r[i], c[i], Qn + Zo), o.tri(r[a], c[i], c[a], Qn + Zo), o.tri(c[a], c[i], n, Qn + (o.rand() < .4 ? As : Re))
    }
    return o.done()
}

function Nu() {
    const o = new Me(109);
    for (let t = 0; t < 14; t++) {
        const e = o.rand() * Math.PI * 2,
            s = Math.sqrt(o.rand()) * .5,
            n = [Math.cos(e) * s, Math.sin(e) * s],
            a = o.rand() * Math.PI,
            i = .1 + o.rand() * .07,
            r = i * .4,
            c = Math.cos(a),
            l = Math.sin(a),
            h = .04 + o.rand() * .04,
            d = pc + Math.floor(o.rand() * 3),
            u = [n[0] - c * i, n[1] - l * i, h],
            f = [n[0] + c * i, n[1] + l * i, h + .01],
            m = [n[0] - l * r, n[1] + c * r, h + .015],
            p = [n[0] + l * r, n[1] - c * r, h];
        o.tri(u, m, f, d), o.tri(u, f, p, d)
    }
    return o.done()
}

function Cu() {
    const o = [];
    if (o[au] = vu(), o[iu] = Au(), o[ru] = Su(), o[cu] = zu(), o[lu] = Tu(), o[hu] = Iu(), o[uu] = Pu(), o[du] = Fu(), o[fu] = Eu(), o[mu] = ju(), o[pu] = Hu(), o[gu] = Ru(), o[wu] = Ou(), o[yu] = Lu(), o[Mu] = Nu(), o.length !== Wn) throw new Error("a crop shape is missing");
    return o
}
const Ps = 32,
    Eo = 2e5,
    ir = 1024,
    Bu = 97,
    jo = {
        enabled: !0,
        crops: 1,
        wild: .8,
        gardens: 1,
        full: 300,
        thinning: 1.3,
        reach: 750,
        simpleFrom: 170
    };
class qu {
    constructor(t, e, s) {
        x(this, "group", new ds);
        x(this, "settings", {
            ...jo
        });
        x(this, "u", {
            height: E(1),
            sway: E(1),
            brightness: E(1),
            fadePixels: E(3),
            minPixels: E(.9)
        });
        x(this, "hidden", !1);
        x(this, "drawn", 0);
        x(this, "sownCount", 0);
        x(this, "sowMs", 0);
        x(this, "board");
        x(this, "view");
        x(this, "steads");
        x(this, "worker");
        x(this, "sown", new Map);
        x(this, "chunks", new Map);
        x(this, "across");
        x(this, "freeSlots", []);
        x(this, "a", _s(new Float32Array(Eo * 4), "vec4"));
        x(this, "b", _s(new Float32Array(Eo * 4), "vec4"));
        x(this, "grown", _s(new Float32Array(ir), "float"));
        x(this, "eye", E(new _));
        x(this, "pixel", E(.001));
        x(this, "full", E(jo.full));
        x(this, "thinning", E(jo.thinning));
        x(this, "reach", E(jo.reach));
        x(this, "meshes", []);
        x(this, "material");
        x(this, "lastEye", new _(1 / 0, 0, 0));
        x(this, "lastLook", new _);
        x(this, "stale", !0);
        x(this, "frustum", new Xr);
        x(this, "matrix", new vs);
        x(this, "spot", {
            face: 0,
            i: 0,
            j: 0
        });
        x(this, "buffer", new Kt);
        x(this, "asked", 0);
        this.board = t, this.view = e, this.steads = s, this.across = Math.ceil(t.size / Ps) + 1;
        for (let i = ir - 1; i >= 0; i--) this.freeSlots.push(i);
        this.worker = new Worker(new URL("./plants.worker-BCVeL-fg.js", import.meta.url), {
            type: "module"
        }), this.worker.onmessage = i => this.sowed(i.data);
        const n = Cu().flatMap(i => [i, Du(i)]),
            a = E(0, "uint").onObjectUpdate(({
                object: i
            }) => i.userData.offset ?? 0);
        this.material = this.makeMaterial(a);
        for (let i = 0; i < Wn * 2; i++) {
            const r = n[i],
                c = new Xa;
            c.setAttribute("position", new ht(r.positions, 3)), c.setAttribute("part", new ht(r.parts, 1)), c.setAttribute("sides", new ht(r.sides, 4)), c.setIndex(new ht(r.index, 1)), c.instanceCount = 0;
            const l = new Ke(c, this.material);
            l.userData.offset = 0, l.frustumCulled = !1, l.receiveShadow = !0, l.castShadow = !1, l.renderOrder = 1, l.visible = !1, this.meshes.push(l), this.group.add(l)
        }
    }
    resow() {
        for (const t of [...this.sown.keys()]) this.drop(t);
        this.stale = !0
    }
    regrade(t, e, s, n) {
        for (const a of [...this.sown.keys()]) {
            const i = this.steads.steads.get(a);
            if (!i) continue;
            const r = (i.metres ?? 256) / 2;
            i.x + r < t || i.x - r > s || i.z + r < e || i.z - r > n || this.drop(a)
        }
    }
    far(t, e) {
        const s = (t.metres ?? 256) / 2,
            n = Math.max(0, Math.abs(e.x - t.x) - s),
            a = Math.max(0, Math.abs(e.z - t.z) - s),
            i = Math.max(0, e.y - this.board.height(t.x, t.z) - 30);
        return Math.hypot(n, i, a)
    }
    sow(t) {
        const e = t.plan,
            s = this.freeSlots.pop();
        if (!e || s === void 0) return;
        const n = this.settings,
            a = this.board,
            i = a.land,
            r = t.metres ?? 256,
            c = t.x - r / 2,
            l = t.z - r / 2,
            h = Bu,
            d = {
                n: h,
                height: new Float32Array(h * h),
                water: new Uint8Array(h * h),
                forest: new Float32Array(h * h),
                shore: new Float32Array(h * h)
            };
        for (let m = 0; m < h; m++)
            for (let p = 0; p < h; p++) {
                const w = c + p / (h - 1) * r,
                    g = l + m / (h - 1) * r,
                    y = m * h + p,
                    M = a.cellAt(w, g, this.spot);
                d.height[y] = this.view.groundAt(w, g)[0];
                const b = ci(a, M);
                d.shore[y] = b, d.water[y] = b < 0 ? 1 : 0, d.forest[y] = i.cover(M, 0) * i.kept(M)
            }
        const u = [];
        if (t.plots && t.frame) {
            const m = t.frame,
                p = m.gap / 2,
                w = ([g, y]) => [g - c, y - l];
            for (const g of t.plots) g.hedges & 1 && u.push([w(ie(m, g.u0 - p, g.v0)), w(ie(m, g.u0 - p, g.v1))]), g.hedges & 2 && u.push([w(ie(m, g.u0, g.v0 - p)), w(ie(m, g.u1, g.v0 - p))])
        }
        const f = {
            id: t.id,
            plan: e,
            ground: d,
            tile: t.tile ? t.tile.slice() : null,
            tileN: t.tileN,
            hedges: u,
            corner: [0, 0],
            origin: [c, l],
            board: a.size,
            chunk: Ps,
            crops: n.crops,
            wild: n.wild,
            gardens: n.gardens
        };
        this.sown.set(t.id, {
            slot: s,
            keys: [],
            pending: !0,
            count: 0
        }), this.asked++, this.worker.postMessage(f)
    }
    sowed(t) {
        this.asked = Math.max(0, this.asked - 1);
        const e = this.sown.get(t.id),
            s = this.steads.steads.get(t.id);
        if (!e || !e.pending) return;
        if (e.pending = !1, !s || s.going) {
            this.drop(t.id);
            return
        }
        const n = e.slot * 2;
        for (const a of t.runs) {
            const i = a.b;
            for (let l = 3; l < i.length; l += 4) i[l] += n;
            const r = a.cj * this.across + a.ci;
            let c = this.chunks.get(r);
            c || (c = {
                runs: [],
                low: 1 / 0,
                high: -1 / 0
            }, this.chunks.set(r, c)), c.runs.push({
                shape: a.shape,
                count: a.count,
                tall: a.tall,
                a: a.a,
                b: i
            }), c.low = Math.min(c.low, a.low), c.high = Math.max(c.high, a.high), e.keys.includes(r) || e.keys.push(r)
        }
        e.count = t.count, this.sowMs = t.ms, this.stale = !0
    }
    drop(t) {
        const e = this.sown.get(t);
        if (e) {
            this.sown.delete(t);
            for (const s of e.keys) {
                const n = this.chunks.get(s);
                n && (n.runs = n.runs.filter(a => Math.floor(a.b[3] / 2) !== e.slot), n.runs.length || this.chunks.delete(s))
            }
            this.grown.value.array[e.slot] = 0, this.freeSlots.push(e.slot), this.stale = !0
        }
    }
    gather(t) {
        const e = this.settings,
            s = t.position;
        t.updateMatrixWorld(), this.matrix.multiplyMatrices(t.projectionMatrix, t.matrixWorldInverse), this.frustum.setFromProjectionMatrix(this.matrix, t.coordinateSystem);
        const n = new _,
            a = new _,
            i = {
                min: n,
                max: a,
                isBox3: !0
            },
            r = [],
            c = 12;
        for (const [M, b] of this.chunks) {
            const A = M % this.across,
                v = (M - A) / this.across,
                k = A * Ps,
                z = v * Ps,
                S = Math.max(k - s.x, 0, s.x - k - Ps),
                I = Math.max(z - s.z, 0, s.z - z - Ps),
                T = Math.max(b.low - s.y, 0, s.y - b.high),
                P = Math.hypot(S, T, I);
            P > e.reach || (n.set(k - c, b.low - c, z - c), a.set(k + Ps + c, b.high + c, z + Ps + c), this.frustum.intersectsBox(i) && r.push({
                chunk: b,
                d: P
            }))
        }
        r.sort((M, b) => M.d - b.d);
        const l = [],
            h = new Array(Wn * 2).fill(0);
        let d = 0;
        const u = this.u.fadePixels.value * .5 * this.pixel.value,
            f = this.u.height.value;
        for (const {
                chunk: M,
                d: b
            }
            of r) {
            const A = b <= e.full ? 1 : Math.pow(e.full / Math.max(b, 1), e.thinning);
            for (const v of M.runs) {
                if (v.tall * f < u * Math.max(b, 1)) continue;
                const k = Math.min(v.count, Math.ceil(v.count * Math.min(1, A * 1.15 + .02)), Eo - d);
                if (k <= 0) continue;
                const z = v.shape * 2 + (b > e.simpleFrom ? 1 : 0);
                l.push({
                    run: v,
                    take: k,
                    mesh: z
                }), h[z] += k, d += k
            }
            if (d >= Eo) break
        }
        const m = new Array(Wn * 2).fill(0);
        let p = 0;
        for (let M = 0; M < Wn * 2; M++) m[M] = p, p += h[M];
        const w = [...m],
            g = this.a.value.array,
            y = this.b.value.array;
        for (const {
                run: M,
                take: b,
                mesh: A
            }
            of l) {
            const v = m[A];
            g.set(M.a.subarray(0, b * 4), v * 4), y.set(M.b.subarray(0, b * 4), v * 4), m[A] += b
        }
        for (const M of [this.a.value, this.b.value]) M.clearUpdateRanges(), M.addUpdateRange(0, Math.max(4, d * 4)), M.needsUpdate = !0;
        this.meshes.forEach((M, b) => {
            const A = M.geometry;
            A.instanceCount = h[b], M.visible = h[b] > 0, M.userData.offset = w[b]
        }), this.drawn = d
    }
    update(t, e, s) {
        var d;
        const n = this.settings;
        if (this.group.visible = n.enabled && !this.hidden, !this.group.visible) return;
        this.full.value = n.full, this.thinning.value = n.thinning, this.reach.value = n.reach;
        const a = e.position;
        let i = !1;
        for (const u of this.steads.steads.values())
            if (!(this.sown.has(u.id) || u.going || !u.plan || !u.stamped)) {
                if (i || this.asked >= 2) break;
                this.far(u, a) > n.reach + 120 || (this.sow(u), i = !0)
            } const r = this.grown.value.array;
        let c = !1;
        for (const [u, f] of this.sown) {
            const m = this.steads.steads.get(u);
            if (!m) {
                this.drop(u);
                continue
            }
            if (!f.pending && this.far(m, a) > n.reach * 1.6 + 200) {
                this.drop(u);
                continue
            }
            const p = (d = m.patch) == null ? void 0 : d.userData,
                w = Math.min((p == null ? void 0 : p.fade) ?? 0, (p == null ? void 0 : p.unroll) ?? 0);
            r[f.slot] !== w && (r[f.slot] = w, c = !0)
        }
        c && (this.grown.value.needsUpdate = !0), this.sownCount = this.sown.size, s.getDrawingBufferSize(this.buffer), this.pixel.value = 2 * Math.tan(e.fov * Math.PI / 360) / Math.max(1, this.buffer.y);
        const l = e.getWorldDirection(new _),
            h = Math.max(3, .01 * a.y);
        (this.stale || a.distanceToSquared(this.lastEye) > h * h || l.dot(this.lastLook) < .9995) && (this.stale = !1, this.gather(e), this.lastEye.copy(a), this.lastLook.copy(l)), this.eye.value.copy(a)
    }
    traceable() {
        const t = this.group.visible,
            e = this.meshes.map((n, a) => ({
                shape: a >> 1,
                offset: n.userData.offset ?? 0,
                count: t ? n.geometry.instanceCount : 0
            })),
            s = e.reduce((n, a) => Math.max(n, a.offset + a.count), 0);
        return {
            runs: e,
            a: this.a.value.array.slice(0, s * 4),
            b: this.b.value.array.slice(0, s * 4),
            grown: this.grown.value.array.slice(),
            height: this.u.height.value,
            brightness: this.u.brightness.value,
            fadePixels: this.u.fadePixels.value,
            full: this.settings.full,
            thinning: this.settings.thinning,
            reach: this.settings.reach
        }
    }
    makeMaterial(t) {
        const e = this.u,
            s = new us({
                side: xs,
                roughness: .82
            }),
            n = Ra.add(t),
            a = this.a.element(n),
            i = this.b.element(n),
            r = a.xyz,
            c = a.w.mul(e.height),
            l = ge(i.w.mul(.5)),
            h = i.w.sub(l.mul(2)),
            d = this.grown.element(l.toUint()),
            u = ce(this.eye.sub(r)),
            f = et(u.lessThan(this.full), F(1), Rs(this.full.div(W(u, 1)), this.thinning)),
            m = le(f.sub(h).div(f.mul(.3).add(.02)), 0, 1),
            p = F(1).sub(R(this.reach.mul(.75), this.reach, u)),
            w = c.div(u.mul(this.pixel)),
            g = R(e.fadePixels.mul(.5), e.fadePixels, w),
            y = m.mul(p).mul(g).mul(d),
            M = c.mul(y.sqrt()),
            b = Bt(Ut(pe(r.xz, kt(12.9898, 78.233))).mul(43758.55)).mul(Math.PI * 2),
            A = aa(b),
            v = Ut(b),
            k = y0,
            z = U(k.x.mul(A).sub(k.y.mul(v)), k.z, k.x.mul(v).add(k.y.mul(A))),
            S = vt("part", "float"),
            I = S.greaterThanEqual(Qn - .5),
            T = ls.wind,
            P = ls.time.mul(ls.swaySpeed),
            j = r.x.mul(.37).add(r.z.mul(.21)),
            H = Ut(P.mul(.8).sub(pe(r.xz, T).mul(.045))).mul(.35).add(.65),
            L = Ut(P.mul(2.1).add(j)).mul(.4).add(.6),
            C = le(z.y, 0, 1.4),
            q = C.mul(C).mul(e.sway).mul(ls.sway).mul(H.mul(L)).mul(.28).mul(et(I, F(0), F(1))),
            O = z.add(U(T.x, 0, T.y).mul(q)),
            D = vt("sides", "vec4"),
            B = U(D.x.mul(A).sub(D.y.mul(v)), D.z, D.x.mul(v).add(D.y.mul(A))),
            $ = u.mul(this.pixel).mul(e.minPixels).mul(.5),
            G = W($.sub(D.w.mul(M)), 0),
            V = r.add(O.mul(M)).add(B.mul(G).mul(et(D.w.greaterThan(0), F(1), F(0))));
        s.positionNode = et(y.greaterThan(.02), V, r);
        const J = S.sub(ge(S.div(3)).mul(3)),
            Q = et(J.lessThan(.5), Ma(i.x), et(J.lessThan(1.5), Ma(i.y), Ma(i.z))),
            Y = S.greaterThanEqual(pc - .5),
            ct = et(I, F(1), N(F(.62), F(1), le(z.y.mul(1.4), 0, 1)));
        s.colorNode = no(Q.mul(ct).mul(e.brightness));
        const it = U(z.x, 0, z.z),
            Z = et(Y, U(0, 1, 0), Nt(U(0, 1, 0).add(it.mul(et(I, F(1.6), F(.9))))));
        return s.normalNode = no(oa.mul(Mt(Z, 0)).xyz).normalize(), s
    }
    dispose() {
        this.worker.terminate();
        for (const t of this.meshes) t.geometry.dispose();
        this.material.dispose(), this.chunks.clear(), this.sown.clear()
    }
}

function Du(o) {
    const t = o.positions,
        e = o.index,
        s = [];
    let n = 0;
    for (let m = 0; m + 2 < e.length; m += 3) {
        const [p, w, g] = [e[m], e[m + 1], e[m + 2]], y = t[w * 3] - t[p * 3], M = t[w * 3 + 1] - t[p * 3 + 1], b = t[w * 3 + 2] - t[p * 3 + 2], A = t[g * 3] - t[p * 3], v = t[g * 3 + 1] - t[p * 3 + 1], k = t[g * 3 + 2] - t[p * 3 + 2], z = Math.hypot(M * k - b * v, b * A - y * k, y * v - M * A) / 2;
        s.push({
            k: m,
            area: z
        }), n += z
    }
    s.sort((m, p) => p.area - m.area);
    const a = Math.max(2, Math.ceil(s.length / 3)),
        i = [];
    let r = 0;
    for (const m of s) {
        if (i.length >= a || r >= n * .6 && i.length >= 2) break;
        i.push(m.k), r += m.area
    }
    const c = Math.min(1.45, Math.sqrt(n / Math.max(r, 1e-6))),
        l = new Map,
        h = [],
        d = [],
        u = [],
        f = [];
    for (const m of i)
        for (let p = 0; p < 3; p++) {
            const w = e[m + p];
            let g = l.get(w);
            if (g === void 0) {
                g = l.size, l.set(w, g), h.push(t[w * 3] * c, t[w * 3 + 1] * c, t[w * 3 + 2]), d.push(o.parts[w]);
                for (let y = 0; y < 3; y++) u.push(o.sides[w * 4 + y]);
                u.push(o.sides[w * 4 + 3] * c)
            }
            f.push(g)
        }
    return {
        positions: new Float32Array(h),
        parts: new Float32Array(d),
        sides: new Float32Array(u),
        shares: o.shares,
        index: new Uint16Array(f)
    }
}

function Ma(o) {
    const t = ge(o.add(.5).div(65536)),
        e = o.sub(t.mul(65536)),
        s = ge(e.add(.5).div(256)),
        n = e.sub(s.mul(256)),
        a = U(t, s, n).div(255);
    return a.mul(a)
}
const Uu = [
        ["crops", "crops", {
            min: 0,
            max: 2,
            step: .05
        }, "How many crop plants: as many as their rows’ spacing gives, times this (sown again)", !0],
        ["wild", "wild plants", {
            min: 0,
            max: 3,
            step: .05
        }, "How much grows wild about the homesteads and fields: reeds, long grass, weeds, scrub, ferns, flowers, stones, fallen leaves (sown again)", !0],
        ["gardens", "gardens", {
            min: 0,
            max: 3,
            step: .05
        }, "Hedgerows along the headlands, gardens by the homes, flowers round the yards, weeds at the fences (sown again)", !0],
        ["full", "all within", {
            min: 20,
            max: 800,
            step: 5
        }, "Out to this far from the camera (m) every plant’s drawn; past it they thin", !1],
        ["thinning", "thinning", {
            min: .3,
            max: 4,
            step: .05
        }, "How fast they thin past that", !1],
        ["reach", "reach", {
            min: 50,
            max: 1500,
            step: 10
        }, "No plants further from the camera than this (m)", !1],
        ["simpleFrom", "simple from", {
            min: 0,
            max: 1500,
            step: 10
        }, "Past this far (m) each plant’s drawn as its biggest leaves only, fewer triangles where it’s a few pixels", !1]
    ],
    $u = [
        ["height", "height", {
            min: .2,
            max: 3,
            step: .01
        }, "Each plant’s height, × its own"],
        ["sway", "sway", {
            min: 0,
            max: 4,
            step: .01
        }, "How far they bend in the wind (× the trees’ sway)"],
        ["brightness", "brightness", {
            min: .3,
            max: 2,
            step: .01
        }, "Their colours, × this"],
        ["fadePixels", "fade at px", {
            min: .5,
            max: 12,
            step: .1
        }, "Each shrinks into the ground as it gets to this many pixels tall (none sparkle far off)"],
        ["minPixels", "least width px", {
            min: 0,
            max: 3,
            step: .05
        }, "A leaf’s or stem’s least width on the screen (pixels)"]
    ];

function uf(o, t, e = "land") {
    const s = o.section(e, "Plants");
    s.bind(t.settings, "enabled", {
        label: "plants",
        doc: "Crops in the fields, gardens, hedges and what grows wild about the homesteads, near the camera"
    });
    for (const [n, a, i, r, c] of Uu) s.bind(t.settings, n, {
        label: a,
        range: i,
        doc: r,
        change: c ? () => t.resow() : void 0
    });
    for (const [n, a, i, r] of $u) s.uniform(t.u[n], a, i, {
        doc: r
    })
}

function gc(o) {
    const t = [0];
    for (let e = 1; e < o.length; e++) t.push(t[e - 1] + Math.hypot(o[e][0] - o[e - 1][0], o[e][1] - o[e - 1][1]));
    return t
}

function Gu(o, t, e) {
    if (o.length < 2) return null;
    const s = gc(o),
        n = s[s.length - 1];
    let a = 1 / 0,
        i = -1 / 0;
    for (const u of t) {
        let f = 1 / 0,
            m = 0;
        for (let p = 1; p < o.length; p++) {
            const [w, g] = o[p - 1], [y, M] = o[p], b = y - w, A = M - g, v = b * b + A * A, k = v > 0 ? Math.max(0, Math.min(1, ((u.at[0] - w) * b + (u.at[1] - g) * A) / v)) : 0, z = Math.hypot(u.at[0] - w - b * k, u.at[1] - g - A * k);
            z < f && (f = z, m = s[p - 1] + (s[p] - s[p - 1]) * k)
        }
        f > u.reach || (a = Math.min(a, m), i = Math.max(i, m))
    }
    if (!Number.isFinite(a)) return null;
    const r = e.least ?? 12;
    let c = Math.max(0, Math.floor((a - e.margin) / e.slot)),
        l = c * e.slot,
        h = Math.min(n, i + e.margin);
    const d = e.bridge;
    if (d) {
        const u = f => {
            let m = 0;
            for (; m < s.length - 1 && s[m + 1] < f;) m++;
            const p = Math.min(s.length - 1, m + 1);
            return !!d[f - s[m] <= s[p] - f ? m : p]
        };
        for (; u(l) && l + e.slot <= a;) c++, l = c * e.slot;
        for (; c > 0 && u(l);) c--, l = c * e.slot;
        for (; u(h) && h > i;) h = Math.max(i, h - 2);
        for (; h < n && u(h);) h = Math.min(n, h + 2)
    }
    return l < r && (l = 0, c = 0), n - h < r && (h = n), l <= 0 && h >= n ? null : {
        from: l,
        to: h,
        slots: c
    }
}

function _u(o, t, e, s, n) {
    const a = gc(o),
        i = {
            points: [],
            heights: [],
            bridge: []
        },
        r = c => {
            let l = 1;
            for (; l < a.length - 1 && a[l] < c;) l++;
            const h = a[l] - a[l - 1],
                d = h > 0 ? Math.min(1, Math.max(0, (c - a[l - 1]) / h)) : 0;
            i.points.push([o[l - 1][0] + (o[l][0] - o[l - 1][0]) * d, o[l - 1][1] + (o[l][1] - o[l - 1][1]) * d]), i.heights.push(t[l - 1] + (t[l] - t[l - 1]) * d), i.bridge.push(d < .5 ? e[l - 1] : e[l])
        };
    r(s);
    for (let c = 0; c < o.length; c++) a[c] <= s + .05 || a[c] >= n - .05 || (i.points.push([o[c][0], o[c][1]]), i.heights.push(t[c]), i.bridge.push(e[c]));
    return r(n), i
}

function Wu(o, t, e, s, n) {
    const a = l => (t * l[0] + e * l[1]) / s;
    let i = 1 / 0,
        r = -1 / 0;
    for (const l of o) {
        const h = a(l);
        i = Math.min(i, h), r = Math.max(r, h)
    }
    let c = o;
    for (let l = Math.floor(i) + 1; l < r; l++) {
        if (l <= i) continue;
        const h = [],
            d = [];
        for (let u = 0; u < c.length; u++) {
            const f = c[u],
                m = c[(u + 1) % c.length],
                p = a(f) - l,
                w = a(m) - l;
            if (p <= 0 && h.push(f), p >= 0 && d.push(f), p < 0 && w > 0 || p > 0 && w < 0) {
                const g = p / (p - w),
                    y = [f[0] + (m[0] - f[0]) * g, f[1] + (m[1] - f[1]) * g, f[2] + (m[2] - f[2]) * g, f[3] + (m[3] - f[3]) * g];
                h.push(y), d.push(y)
            }
        }
        if (h.length >= 3 && n.push(h), c = d, c.length < 3) return
    }
    c.length >= 3 && n.push(c)
}

function Vu(o, t) {
    let e = [o];
    for (const [s, n] of [
            [1, 0],
            [0, 1],
            [1, 1]
        ]) {
        const a = [];
        for (const i of e) Wu(i, s, n, t, a);
        e = a
    }
    return e
}

function Ku(o) {
    let t = 0;
    for (let e = 0; e < o.length; e++) {
        const s = o[e],
            n = o[(e + 1) % o.length],
            a = o[(e + 2) % o.length],
            i = (n[0] - s[0]) * (a[1] - n[1]) - (n[1] - s[1]) * (a[0] - n[0]);
        if (Math.abs(i) < 1e-9) continue;
        const r = Math.sign(i);
        if (t && r !== t) return !1;
        t = r
    }
    return t !== 0
}
const ne = {
        road: 5,
        street: 4.5,
        track: 2.6
    },
    rr = {
        road: 4,
        street: 3,
        track: 2.5
    },
    cr = {
        grade: 60,
        bridge: 2.5
    };
class Yu {
    constructor() {
        x(this, "items", []);
        x(this, "keys", [])
    }
    get size() {
        return this.items.length
    }
    push(t, e) {
        const {
            items: s,
            keys: n
        } = this;
        s.push(t), n.push(e);
        let a = s.length - 1;
        for (; a > 0;) {
            const i = a - 1 >> 1;
            if (n[i] <= n[a]) break;
            [s[i], s[a]] = [s[a], s[i]], [n[i], n[a]] = [n[a], n[i]], a = i
        }
    }
    pop() {
        const {
            items: t,
            keys: e
        } = this, s = t[0], n = t.pop(), a = e.pop();
        if (t.length) {
            t[0] = n, e[0] = a;
            let i = 0;
            for (;;) {
                const r = i * 2 + 1,
                    c = r + 1;
                let l = i;
                if (r < t.length && e[r] < e[l] && (l = r), c < t.length && e[c] < e[l] && (l = c), l === i) break;
                [t[l], t[i]] = [t[i], t[l]], [e[l], e[i]] = [e[i], e[l]], i = l
            }
        }
        return s
    }
}

function Xu(o, t, e, s) {
    const n = {
            face: t,
            i: e,
            j: s
        },
        a = o.water(n, 0),
        i = Zs(o.land(n, 2), o.land(n, 3));
    return Math.min(a, a < 1.5 ? i : 8) < .04
}

function Ju(o, t, e, s, n, a) {
    const i = o.size,
        r = Vt * o.cell,
        c = 10,
        [l, h, d, u] = n ?? [1, 1, i - 2, i - 2],
        f = Math.max(l, Math.floor(Math.min(e[0], s[0])) - c),
        m = Math.min(d, Math.ceil(Math.max(e[0], s[0])) + c),
        p = Math.max(h, Math.floor(Math.min(e[1], s[1])) - c),
        w = Math.min(u, Math.ceil(Math.max(e[1], s[1])) + c),
        g = m - f + 1,
        y = w - p + 1;
    if (g < 1 || y < 1) return null;
    const M = (O, D) => (D - p) * g + (O - f),
        b = o.planet.faces[t],
        A = (O, D) => Math.max(b.land[(D * i + O) * 4], 0),
        v = (O, D) => b.land[(D * i + O) * 4 + 1] < .05,
        k = (O, D) => {
            const B = (D * i + O) * 4,
                $ = Math.abs(b.land[B + 2]) - b.land[B + 3] * .5;
            return Math.min(b.water[B], $) < .05
        },
        z = new Float64Array(g * y).fill(1 / 0),
        S = new Int32Array(g * y).fill(-1),
        I = O => Math.min(m, Math.max(f, Math.round(O))),
        T = O => Math.min(w, Math.max(p, Math.round(O))),
        P = [I(e[0]), T(e[1])],
        j = [I(s[0]), T(s[1])],
        H = new Yu,
        L = M(P[0], P[1]);
    z[L] = 0, H.push(L, 0);
    const C = M(j[0], j[1]);
    for (; H.size;) {
        const O = H.pop();
        if (O === C) break;
        const D = O % g + f,
            B = Math.floor(O / g) + p,
            $ = A(D, B),
            G = k(D, B);
        for (let V = -1; V <= 1; V++)
            for (let J = -1; J <= 1; J++) {
                if (!J && !V) continue;
                const Q = D + J,
                    Y = B + V;
                if (Q < f || Y < p || Q > m || Y > w || v(Q, Y)) continue;
                const ct = Math.hypot(J, V),
                    it = Math.abs(A(Q, Y) - $) / (ct * r);
                let Z = ct * o.cell * (1 + cr.grade * it * it);
                k(Q, Y) && !G && (Z += cr.bridge), a && (Z += a(Q, Y));
                const mt = M(Q, Y),
                    ot = z[O] + Z;
                if (ot < z[mt]) {
                    z[mt] = ot, S[mt] = O;
                    const lt = mt % g + f - j[0],
                        xt = Math.floor(mt / g) + p - j[1];
                    H.push(mt, ot + Math.hypot(lt, xt) * o.cell)
                }
            }
    }
    if (S[C] < 0 && C !== L) return null;
    const q = [];
    for (let O = C; O >= 0 && (q.push([O % g + f, Math.floor(O / g) + p]), O !== L); O = S[O]);
    return q.reverse(), q[0] = [e[0], e[1]], q[q.length - 1] = [s[0], s[1]], q
}

function Zu(o, t, e, s, n = 4, a = {}) {
    if (e.length < 2) return null;
    const i = [];
    for (const f of e) {
        const m = i[i.length - 1];
        (!m || Math.hypot(f[0] - m[0], f[1] - m[1]) * o.cell > 2) && i.push(f)
    }
    const r = e[e.length - 1],
        c = i[i.length - 1];
    if (Math.hypot(r[0] - c[0], r[1] - c[1]) > .3 && i.push(r), i.length < 2) return null;
    let l = [];
    if (a.straight) l = i;
    else
        for (let f = 1; f < i.length; f++) {
            const m = Ju(o, t, i[f - 1], i[f], a.bounds, a.avoid);
            m && (l = l.concat(l.length ? m.slice(1) : m))
        }
    if (l.length < 2) return null;
    const h = Qu(lr(lr(l)), n / (Vt * o.cell)),
        d = h.map(([f, m]) => Xu(o, t, f, m) || o.land({
            face: t,
            i: f,
            j: m
        }, 1) < .02),
        u = h.map(([f, m]) => s(f, m));
    for (let f = 0; f < h.length; f++) {
        if (!d[f]) continue;
        let m = f;
        for (; m + 1 < h.length && d[m + 1];) m++;
        const p = u[Math.max(0, f - 1)],
            w = u[Math.min(h.length - 1, m + 1)],
            g = o.water({
                face: t,
                i: h[f][0],
                j: h[f][1]
            }, 1),
            y = Math.max(p, w, g + 2) + .4;
        for (let M = f; M <= m; M++) u[M] = y;
        for (let M = 1; M <= 3; M++) {
            const b = M / 4;
            f - M >= 0 && (u[f - M] = Math.max(u[f - M], y * (1 - b) + u[f - M] * b)), m + M < h.length && (u[m + M] = Math.max(u[m + M], y * (1 - b) + u[m + M] * b))
        }
        f = m
    }
    return {
        cells: h,
        heights: u,
        bridge: d
    }
}

function lr(o) {
    if (o.length < 3) return o;
    const t = [o[0]];
    for (let e = 0; e < o.length - 1; e++) {
        const [s, n] = o[e], [a, i] = o[e + 1];
        t.push([s * .75 + a * .25, n * .75 + i * .25]), t.push([s * .25 + a * .75, n * .25 + i * .75])
    }
    return t.push(o[o.length - 1]), t
}

function Qu(o, t) {
    const e = [o[0]];
    let s = 0;
    for (let i = 1; i < o.length; i++) {
        const [r, c] = o[i - 1], [l, h] = o[i], d = Math.hypot(l - r, h - c);
        if (d < 1e-9) continue;
        let u = t - s;
        for (; u <= d;) e.push([r + (l - r) * u / d, c + (h - c) * u / d]), u += t;
        s = d - (u - t)
    }
    const n = o[o.length - 1],
        a = e[e.length - 1];
    return Math.hypot(n[0] - a[0], n[1] - a[1]) > t * .25 && e.push(n), e
}

function An(o, t, e, s) {
    const n = s[0] - e[0],
        a = s[1] - e[1],
        i = n * n + a * a,
        r = i > 0 ? Math.max(0, Math.min(1, ((o - e[0]) * n + (t - e[1]) * a) / i)) : 0;
    return Math.hypot(e[0] + n * r - o, e[1] + a * r - t)
}
const td = {
    apart: 10,
    stub: 30,
    end: 6,
    knot: 22
};

function ed(o, t, e) {
    const s = e[0] - t[0],
        n = e[1] - t[1],
        a = s * s + n * n,
        i = a > 0 ? Math.max(0, Math.min(1, ((o[0] - t[0]) * s + (o[1] - t[1]) * n) / a)) : 0;
    return [t[0] + s * i, t[1] + n * i]
}
class li {
    constructor(t, e = 24) {
        x(this, "lines");
        x(this, "cell");
        x(this, "cells", new Map);
        x(this, "most", 0);
        this.lines = t, this.cell = e, t.forEach((s, n) => {
            this.most = Math.max(this.most, s.half);
            const a = s.points;
            for (let i = 1; i < a.length; i++) {
                const r = Math.floor(Math.min(a[i - 1][0], a[i][0]) / e),
                    c = Math.floor(Math.max(a[i - 1][0], a[i][0]) / e),
                    l = Math.floor(Math.min(a[i - 1][1], a[i][1]) / e),
                    h = Math.floor(Math.max(a[i - 1][1], a[i][1]) / e);
                for (let d = l; d <= h; d++)
                    for (let u = r; u <= c; u++) {
                        const f = (u + 32768) * 65536 + (d + 32768),
                            m = this.cells.get(f);
                        m ? m.push([n, i]) : this.cells.set(f, [
                            [n, i]
                        ])
                    }
            }
        })
    }
    near(t, e, s, n = -1) {
        const a = this.cell;
        let i = null;
        for (let r = Math.floor((e - s) / a); r <= Math.floor((e + s) / a); r++)
            for (let c = Math.floor((t - s) / a); c <= Math.floor((t + s) / a); c++)
                for (const [l, h] of this.cells.get((c + 32768) * 65536 + (r + 32768)) ?? []) {
                    if (l === n) continue;
                    const d = this.lines[l].points,
                        u = An(t, e, d[h - 1], d[h]);
                    u <= s && (!i || u < i.d) && (i = {
                        line: l,
                        d: u,
                        at: ed([t, e], d[h - 1], d[h])
                    })
                }
        return i
    }
}

function sd(o, t, e, s = [], n = td) {
    const a = o.length;
    if (a < 2) return [];
    const i = Math.max(0, ...e.lines.map(m => m.half)),
        r = t + i + n.apart,
        c = o.map(([m, p]) => {
            const w = e.near(m, p, r);
            return w && w.d <= t + e.lines[w.line].half + n.apart ? w : null
        }),
        l = (m, p) => {
            let w = 0;
            for (let g = m + 1; g <= p; g++) w += Math.hypot(o[g][0] - o[g - 1][0], o[g][1] - o[g - 1][1]);
            return w
        },
        h = [],
        d = m => {
            let p = m.at,
                w = n.knot;
            for (const g of [...s, ...h]) {
                const y = Math.hypot(g[0] - m.at[0], g[1] - m.at[1]);
                y < w && (w = y, p = [g[0], g[1]])
            }
            return p
        },
        u = [];
    let f = 0;
    for (; f < a;) {
        if (c[f]) {
            f++;
            continue
        }
        let m = f;
        for (; m + 1 < a && !c[m + 1];) m++;
        const p = f > 0 ? c[f - 1] : null,
            w = m + 1 < a ? c[m + 1] : null,
            g = p ? f - 1 : f,
            y = w ? m + 1 : m,
            M = l(g, y);
        let b = !0;
        if (p && w) {
            if (M < n.stub) b = !1;
            else if (p.line === w.line) {
                let A = 0;
                const v = e.lines[p.line];
                for (let k = f; k <= m; k++) {
                    const z = v.points;
                    let S = 1 / 0;
                    for (let I = 1; I < z.length; I++) S = Math.min(S, An(o[k][0], o[k][1], z[I - 1], z[I]));
                    A = Math.max(A, S)
                }
                A < (t + v.half + n.apart) * 3 && (b = !1)
            }
        } else M < n.end && (b = !1);
        if (b) {
            u.push({
                from: g,
                to: y,
                start: p ? d(p) : null,
                end: w ? d(w) : null
            });
            const A = u[u.length - 1];
            A.end && h.push(A.end)
        }
        f = m + 1
    }
    return u
}

function nd(o) {
    const t = o.map((a, i) => i),
        e = a => {
            for (; t[a] !== a;) t[a] = t[t[a]], a = t[a];
            return a
        },
        s = new li(o),
        n = Math.max(0, ...o.map(a => a.half));
    return o.forEach((a, i) => {
        const r = a.points;
        for (let c = 0; c < r.length; c += c === 0 || c >= r.length - 3 ? 1 : 2) {
            const l = s.near(r[c][0], r[c][1], a.half + n + 2, i);
            l && l.d <= a.half + o[l.line].half + 2 && (t[e(l.line)] = e(i))
        }
    }), o.map((a, i) => e(i))
}
const od = {
    reach: 30
};

function wc(o, t) {
    const e = t[0],
        s = t[t.length - 1],
        n = Math.round;
    return `${o[0]}${n(e[0])},${n(e[1])}:${n(s[0])},${n(s[1])}`
}
class ad {
    constructor(t) {
        x(this, "group", new ds);
        x(this, "roads", new Map);
        x(this, "version", 0);
        x(this, "patch");
        x(this, "next", 1);
        x(this, "material");
        x(this, "postMaterial");
        x(this, "postGeometry", new M0(.35, 1, .35));
        x(this, "previewMesh", null);
        x(this, "joins", []);
        x(this, "onKeep", () => {});
        x(this, "avoid", null);
        x(this, "use", null);
        x(this, "groundAt", null);
        x(this, "onGrade", () => {});
        this.patch = t, this.material = this.makeMaterial(), this.postMaterial = new us({
            roughness: .9
        }), this.postMaterial.colorNode = U(.3, .21, .13).pow(U(2.2))
    }
    get junctions() {
        return this.joins.filter(t => {
            const e = this.roads.get(t.road);
            return e && !e.going
        }).map(t => t.at)
    }
    nearest(t, e, s = ["road", "street"]) {
        let n = null,
            a = 1 / 0,
            i = null;
        for (const r of this.roads.values())
            if (!(r.going || !s.includes(r.kind)))
                for (let c = 1; c < r.points.length; c++) {
                    const l = r.points[c - 1],
                        h = r.points[c],
                        d = An(t, e, l, h);
                    if (d < a) {
                        a = d, i = r;
                        const u = h[0] - l[0],
                            f = h[1] - l[1],
                            m = u * u + f * f,
                            p = m > 0 ? Math.max(0, Math.min(1, ((t - l[0]) * u + (e - l[1]) * f) / m)) : 0;
                        n = [l[0] + u * p, l[1] + f * p]
                    }
                }
        return {
            point: n,
            far: a,
            road: i
        }
    }
    way(t, e = "road", s = {}) {
        if (t.length < 2) return null;
        const n = t.map(m => [m[0], m[1]]),
            a = [],
            i = s.nearest ?? ((m, p) => this.nearest(m, p));
        if (s.join !== !1)
            for (const m of [0, n.length - 1]) {
                const {
                    point: p,
                    far: w
                } = i(n[m][0], n[m][1]);
                p && w < od.reach && (n[m] = p, e !== "track" && a.push([p[0], p[1]]))
            }
        const r = this.patch,
            c = n.map(([m, p]) => {
                const w = r.cellAt(m, p);
                return [w.i, w.j]
            }),
            {
                i0: l,
                j0: h,
                cells: d
            } = r.spec,
            u = s.avoid === void 0 ? this.avoid : s.avoid,
            f = Zu(r.land, r.spec.face, c, (m, p) => {
                const [w, g] = r.toBoard(m, p);
                return r.height(w, g)
            }, e === "track" ? 3 : 4, {
                straight: s.straight,
                avoid: u && e !== "track" ? (m, p) => {
                    const [w, g] = r.toBoard(m, p);
                    return u(w, g)
                } : void 0,
                bounds: [Math.ceil(l), Math.ceil(h), Math.floor(l + d) - 1, Math.floor(h + d) - 1]
            });
        return f ? {
            points: f.cells.map(([m, p]) => r.toBoard(m, p)),
            heights: f.heights,
            bridge: f.bridge,
            joined: a
        } : null
    }
    lines() {
        const t = [];
        for (const e of this.roads.values()) e.going || e.kind === "track" || t.push({
            points: e.points,
            half: ne[e.kind] / 2
        });
        return t
    }
    ways(t, e = "road", s = {}) {
        const n = this.way(t, e, s);
        if (!n) return [];
        if (s.straight) return [n];
        const a = new li(s.lines ?? this.lines());
        return sd(n.points, ne[e] / 2, a, e === "track" ? [] : s.junctions ?? this.junctions).map(r => {
            const c = n.points.slice(r.from, r.to + 1),
                l = n.heights.slice(r.from, r.to + 1),
                h = n.bridge.slice(r.from, r.to + 1),
                d = [],
                u = c.length - 1;
            r.start && (c[0] = r.start, h[0] || (l[0] = this.patch.height(...r.start)), d.push(r.start)), r.end && (c[u] = r.end, h[u] || (l[u] = this.patch.height(...r.end)), d.push(r.end));
            for (const f of n.joined)(r.from === 0 && Math.hypot(f[0] - n.points[0][0], f[1] - n.points[0][1]) < 1 ? !0 : r.to === n.points.length - 1 && Math.hypot(f[0] - n.points[n.points.length - 1][0], f[1] - n.points[n.points.length - 1][1]) < 1) && !d.some(p => Math.hypot(p[0] - f[0], p[1] - f[1]) < 1) && d.push(f);
            return {
                points: c,
                heights: l,
                bridge: h,
                joined: e === "track" ? [] : d
            }
        })
    }
    addAll(t, e = "road", s = {}) {
        const n = [];
        return this.ways(t, e, s).forEach((a, i) => {
            const r = s.name && (i === 0 ? s.name : `${s.name}.${i}`),
                c = this.add(a.points, e, {
                    laid: a,
                    ...r ? {
                        name: r
                    } : {}
                });
            c && n.push(c)
        }), n
    }
    add(t, e = "road", s = {}) {
        const n = s.laid ?? this.way(t, e, s);
        if (!n) return null;
        const {
            points: a,
            heights: i,
            bridge: r
        } = n, c = this.next++;
        this.grade(c, e, a, i, r);
        const l = this.ribbon(a, i, r, e);
        l.userData.laid = 0, this.group.add(l);
        const h = this.posts(a, i, r, e);
        h && this.group.add(h);
        const d = {
            id: c,
            kind: e,
            name: s.name ?? wc(e, a),
            points: a,
            heights: i,
            bridge: r,
            joined: n.joined,
            first: n.first ?? 0,
            mesh: l,
            posts: h,
            age: 0,
            going: !1
        };
        this.roads.set(c, d), this.version++;
        for (const u of n.joined) this.joins.push({
            at: u,
            road: c
        });
        return this.stamp(d, 1), d
    }
    grade(t, e, s, n = [], a = []) {
        const i = this.patch.grade.set(t, s && e !== "track" ? {
            points: s,
            heights: n,
            bridge: a,
            half: ne[e] / 2
        } : null);
        if (!i) return;
        this.onGrade(i);
        const r = this.patch.grade.step;
        for (const c of this.roads.values()) {
            if (c.id === t) continue;
            const l = ne[c.kind] / 2 + r;
            c.points.some(([d, u]) => d > i.x0 - l && d < i.x1 + l && u > i.z0 - l && u < i.z1 + l) && this.relay(c)
        }
    }
    relay(t) {
        const e = t.mesh,
            s = this.ribbon(t.points, t.heights, t.bridge, t.kind);
        s.userData.laid = e.userData.laid, e.removeFromParent(), e.geometry.dispose(), t.mesh = s, this.group.add(s)
    }
    named(t) {
        for (const e of this.roads.values())
            if (!e.going && e.name === t) return e;
        return null
    }
    ribbon(t, e, s, n) {
        const a = ne[n] / 2,
            i = t.length,
            r = [],
            c = [],
            l = [],
            h = [],
            d = T => {
                const P = t[Math.max(0, T - 1)],
                    j = t[Math.min(i - 1, T + 1)],
                    H = j[0] - P[0],
                    L = j[1] - P[1],
                    C = Math.hypot(H, L) || 1;
                return [-L / C, H / C]
            },
            u = .12,
            f = this.patch,
            m = this.groundAt ?? ((T, P) => f.height(T, P)),
            p = [],
            w = [];
        let g = 0;
        for (let T = 0; T < i; T++) {
            const [P, j] = t[T];
            T > 0 && (g += Math.hypot(P - t[T - 1][0], j - t[T - 1][1])), w.push(g);
            const [H, L] = d(T);
            for (const C of [-1, 1]) {
                const q = P + H * C * a,
                    O = j + L * C * a,
                    D = s[T] ? e[T] : m(q, O) + u;
                p.push(q, D, O)
            }
        }
        const y = (T, P, j, H, L, C) => (r.push(T, P, j), c.push(H, L), l.push(C), r.length / 3 - 1),
            M = f.grade.step,
            b = new Map,
            A = T => {
                const P = Math.round(T[0] * 256) * 2097152 + Math.round(T[1] * 256);
                let j = b.get(P);
                return j === void 0 && (j = y(T[0], m(T[0], T[1]) + u, T[1], T[2], T[3], 0), b.set(P, j)), j
            },
            v = T => {
                for (const P of Vu(T, M)) {
                    const j = P.map(A);
                    for (let H = 1; H < j.length - 1; H++) h.push(j[0], j[H], j[H + 1])
                }
            },
            k = (T, P) => [p[(T * 2 + P) * 3], p[(T * 2 + P) * 3 + 2], P ? 1 : -1, w[T]];
        for (let T = 0; T < i - 1; T++) {
            if (s[T] || s[T + 1]) {
                const j = [];
                for (const [H, L] of [
                        [T, 0],
                        [T, 1],
                        [T + 1, 0],
                        [T + 1, 1]
                    ]) {
                    const C = (H * 2 + L) * 3;
                    j.push(y(p[C], p[C + 1], p[C + 2], L ? 1 : -1, w[H], s[H] ? 1 : 0))
                }
                h.push(j[0], j[2], j[1], j[1], j[2], j[3]);
                continue
            }
            const P = [k(T, 0), k(T + 1, 0), k(T + 1, 1), k(T, 1)];
            Ku(P) ? v(P) : (v([k(T, 0), k(T + 1, 0), k(T, 1)]), v([k(T, 1), k(T + 1, 0), k(T + 1, 1)]))
        }
        for (const [T, P, j] of [
                [.92, 1.1, [2, 3, 2, 3]],
                [-.7, 0, [2, 2, 2, 2]]
            ])
            for (let H = 0; H < i - 1; H++)
                if (!(!s[H] || !s[H + 1]))
                    for (const L of [0, 1]) {
                        const C = (H * 2 + L) * 3,
                            q = ((H + 1) * 2 + L) * 3,
                            O = L ? 1 : -1,
                            D = [y(p[C], p[C + 1] + T, p[C + 2], O, w[H], j[0]), y(p[C], p[C + 1] + P, p[C + 2], O, w[H], j[1]), y(p[q], p[q + 1] + T, p[q + 2], O, w[H + 1], j[2]), y(p[q], p[q + 1] + P, p[q + 2], O, w[H + 1], j[3])];
                        h.push(D[0], D[2], D[1], D[1], D[2], D[3])
                    }
        const z = new Ms;
        z.setAttribute("position", new ht(new Float32Array(r), 3)), z.setAttribute("road", new ht(new Float32Array(c), 2)), z.setAttribute("deck", new ht(new Float32Array(l), 1));
        const S = new Float32Array(r.length / 3).fill(n === "street" ? 1 : n === "track" ? 2 : 0);
        z.setAttribute("kind", new ht(S, 1)), z.setIndex(h), z.computeVertexNormals(), z.computeBoundingSphere();
        const I = new Ke(z, this.material);
        return I.receiveShadow = !0, I.castShadow = !0, I.renderOrder = 2, I.userData.length = g, I
    }
    posts(t, e, s, n) {
        const a = [],
            i = ne[n] / 2 - .3,
            r = new Ko;
        for (let l = 0; l < t.length; l++) {
            if (!s[l]) continue;
            const h = t[Math.max(0, l - 1)],
                d = t[Math.min(t.length - 1, l + 1)],
                u = d[0] - h[0],
                f = d[1] - h[1],
                m = Math.hypot(u, f) || 1,
                p = ne[n] / 2 - .1;
            for (const w of [-1, 1])
                for (const g of [0, .5]) {
                    const y = t[l][0] + u * g * .5 - f / m * p * w,
                        M = t[l][1] + f * g * .5 + u / m * p * w;
                    a.push(new vs().compose(new _(y, e[l] + .55, M), r, new _(.45, 1.1, .45)))
                }
        }
        for (let l = 0; l < t.length; l += 2) {
            if (!s[l]) continue;
            const h = t[Math.max(0, l - 1)],
                d = t[Math.min(t.length - 1, l + 1)],
                u = d[0] - h[0],
                f = d[1] - h[1],
                m = Math.hypot(u, f) || 1;
            for (const p of [-1, 1]) {
                const w = t[l][0] - f / m * i * p,
                    g = t[l][1] + u / m * i * p,
                    y = Math.min(this.patch.bed(w, g), e[l] - 1),
                    M = e[l] - y + .6;
                a.push(new vs().compose(new _(w, y + M / 2 - .6, g), r, new _(1, M, 1)))
            }
        }
        if (!a.length) return null;
        const c = new Vo(this.postGeometry, this.postMaterial, a.length);
        return a.forEach((l, h) => c.setMatrixAt(h, l)), c.castShadow = !0, c.receiveShadow = !0, c
    }
    makeMaterial() {
        const t = new us({
                roughness: .95,
                side: xs,
                transparent: !0,
                polygonOffset: !0,
                polygonOffsetFactor: -3,
                polygonOffsetUnits: -6
            }),
            e = rd("laid"),
            s = vt("road", "vec2"),
            n = vt("deck", "float"),
            a = vt("kind", "float"),
            i = s.x,
            r = s.y,
            c = Fn(U(r.mul(.35), i.mul(2), 3.1)).mul(.5).add(.5),
            l = Fn(U(r.mul(1.7), i.mul(6), 7.7)).mul(.5).add(.5),
            h = N(U(.55, .32, .18), U(.66, .44, .27), c).pow(U(2.2)),
            d = N(U(.54, .41, .3), U(.62, .5, .38), c).pow(U(2.2)),
            u = R(.5, .6, a).mul(R(1.5, 1.4, a)),
            f = R(.18, .02, is(is(i).sub(.5))).mul(F(1).sub(u)),
            m = R(.22, .05, is(i)).mul(R(.35, .7, l)).mul(F(1).sub(u)),
            w = R(.75, 1, is(i)).add(m).clamp(0, 1),
            g = N(N(h, d, u), h.mul(.62), f.mul(.8)),
            y = N(g, U(.26, .36, .13).pow(U(2.2)), w.mul(.75)),
            M = Bt(r.div(.4)),
            A = N(U(.4, .28, .17), U(.52, .38, .24), l).pow(U(2.2)).mul(N(.55, 1, R(0, .12, M).mul(R(1, .88, M))));
        t.colorNode = et(n.greaterThan(.5), A, y);
        const v = et(n.greaterThan(1.5), F(1), R(1, .82, is(i))),
            k = Os(r).mul(2).add(1),
            z = R(e.add(k), e.sub(k), r);
        return t.opacityNode = v.mul(z), t.alphaTest = .02, t
    }
    stamp(t, e) {
        const s = this.patch,
            n = s.land,
            a = dt / n.size,
            i = ne[t.kind] / 2 + rr[t.kind],
            r = 3;
        let c = 1 / 0,
            l = 1 / 0,
            h = -1 / 0,
            d = -1 / 0;
        for (const [k, z] of t.points) c = Math.min(c, k), h = Math.max(h, k), l = Math.min(l, z), d = Math.max(d, z);
        const u = i + r + s.cellM,
            f = (k, z) => {
                const S = s.cellAt(k, z);
                return [(S.i + .5) * a, (S.j + .5) * a]
            },
            [m, p] = f(c - u, l - u),
            [w, g] = f(h + u, d + u),
            y = t.points,
            M = i + r,
            b = Math.max(M, 8),
            A = new Map,
            v = (k, z) => (k + 2048) * 8192 + (z + 2048);
        for (let k = 1; k < y.length; k++) {
            const [z, S] = y[k - 1], [I, T] = y[k], P = Math.floor(Math.min(z, I) / b), j = Math.floor(Math.max(z, I) / b), H = Math.floor(Math.min(S, T) / b), L = Math.floor(Math.max(S, T) / b);
            for (let C = H; C <= L; C++)
                for (let q = P; q <= j; q++) {
                    const O = A.get(v(q, C));
                    O ? O.push(k) : A.set(v(q, C), [k])
                }
        }
        n.setStamp(-t.id, e <= 0 ? null : {
            face: s.spec.face,
            x0: Math.max(0, Math.floor(m)),
            y0: Math.max(0, Math.floor(p)),
            x1: Math.min(dt - 1, Math.ceil(w)),
            y1: Math.min(dt - 1, Math.ceil(g)),
            value: (k, z) => {
                const [S, I] = s.toBoard((k + .5) / a - .5, (z + .5) / a - .5);
                let T = 1 / 0;
                const P = Math.floor(S / b),
                    j = Math.floor(I / b);
                for (let L = j - 1; L <= j + 1; L++)
                    for (let C = P - 1; C <= P + 1; C++)
                        for (const q of A.get(v(C, L)) ?? []) T = Math.min(T, An(S, I, y[q - 1], y[q]));
                return 1 - (1 - id(i, i + r, T)) * e
            }
        }), this.onKeep(), this.stampUse(t, e)
    }
    stampUse(t, e) {
        const s = this.use;
        if (!s) return;
        const n = `road:${t.id}`,
            a = e > 0 ? s.shape(n) ?? s.road(t.points, ne[t.kind], rr[t.kind]) : null;
        s.set(n, a, e)
    }
    preview(t, e = "road") {
        if (this.previewMesh && (this.previewMesh.removeFromParent(), this.previewMesh.geometry.dispose(), this.previewMesh = null), !t || t.length < 2) return;
        const s = t.map(([a, i]) => this.patch.height(a, i) + .3),
            n = this.ribbon(t, s, t.map(() => !1), e === "road" ? "track" : e);
        n.userData.laid = 1e9, n.castShadow = !1, this.previewMesh = n, this.group.add(n)
    }
    redraw() {
        var t, e, s;
        for (const n of this.roads.values()) {
            if (n.going) continue;
            this.grade(n.id, n.kind, n.points, n.heights, n.bridge);
            const a = n.mesh.userData.laid;
            n.mesh.removeFromParent(), n.mesh.geometry.dispose(), (t = n.posts) == null || t.removeFromParent(), (e = n.posts) == null || e.dispose(), n.mesh = this.ribbon(n.points, n.heights, n.bridge, n.kind), n.mesh.userData.laid = a, this.group.add(n.mesh), n.posts = this.posts(n.points, n.heights, n.bridge, n.kind), n.posts && this.group.add(n.posts), (s = this.use) == null || s.set(`road:${n.id}`, null), this.stamp(n, 1)
        }
    }
    trim(t, e) {
        var i, r, c;
        const s = this.roads.get(t);
        if (!s || s.going) return !1;
        const n = _u(s.points, s.heights, s.bridge, e.from, e.to);
        if (n.points.length < 2) return !1;
        this.stamp(s, 0), (i = this.use) == null || i.set(`road:${s.id}`, null), s.points = n.points, s.heights = n.heights, s.bridge = n.bridge, s.first += e.slots, this.grade(s.id, s.kind, s.points, s.heights, s.bridge);
        const a = l => n.points.some(([h, d]) => Math.hypot(h - l[0], d - l[1]) < 12);
        return s.joined = s.joined.filter(a), this.joins = this.joins.filter(l => l.road !== t || a(l.at)), s.mesh.removeFromParent(), s.mesh.geometry.dispose(), (r = s.posts) == null || r.removeFromParent(), (c = s.posts) == null || c.dispose(), s.mesh = this.ribbon(s.points, s.heights, s.bridge, s.kind), s.mesh.userData.laid = s.mesh.userData.length + 10, s.age = Math.max(s.age, 1e4), this.group.add(s.mesh), s.posts = this.posts(s.points, s.heights, s.bridge, s.kind), s.posts && this.group.add(s.posts), this.stamp(s, 1), this.version++, !0
    }
    remove(t) {
        const e = this.roads.get(t);
        !e || e.going || (e.going = !0, e.age = 0, this.version++, this.stamp(e, 0), this.grade(e.id, e.kind, null), this.relay(e))
    }
    covers(t, e, s = 0) {
        for (const n of this.roads.values()) {
            if (n.going) continue;
            const a = ne[n.kind] / 2 + s;
            let i = n.mesh.userData.box;
            if (!i) {
                i = [1 / 0, 1 / 0, -1 / 0, -1 / 0];
                for (const [c, l] of n.points) i[0] = Math.min(i[0], c), i[1] = Math.min(i[1], l), i[2] = Math.max(i[2], c), i[3] = Math.max(i[3], l);
                n.mesh.userData.box = i
            }
            if (t < i[0] - a || e < i[1] - a || t > i[2] + a || e > i[3] + a) continue;
            const r = n.points;
            for (let c = 1; c < r.length; c++)
                if (An(t, e, r[c - 1], r[c]) < a) return !0
        }
        return !1
    }
    near(t, e, s) {
        return [...this.roads.values()].filter(n => !n.going && n.points.some(([a, i]) => Math.hypot(a - t, i - e) < s))
    }
    update(t) {
        var e, s;
        for (const n of [...this.roads.values()]) {
            n.age += t;
            const a = n.mesh.userData.length;
            n.going ? (n.mesh.userData.laid = a * Math.max(0, 1 - n.age / .8), n.age > .8 && (n.mesh.removeFromParent(), n.mesh.geometry.dispose(), (e = n.posts) == null || e.removeFromParent(), (s = n.posts) == null || s.dispose(), this.roads.delete(n.id))) : n.mesh.userData.laid = Math.min(a + 10, n.age * 140)
        }
    }
    traceable() {
        const t = [],
            e = [];
        for (const s of this.roads.values()) s.going || (t.push(s.mesh), s.posts && e.push(s.posts));
        return {
            ribbons: t,
            posts: e,
            plank: this.postMaterial
        }
    }
    dispose() {
        var t;
        for (const e of this.roads.values()) e.mesh.geometry.dispose(), (t = e.posts) == null || t.dispose();
        this.material.dispose(), this.postMaterial.dispose(), this.postGeometry.dispose()
    }
}

function id(o, t, e) {
    const s = Math.min(1, Math.max(0, (e - o) / (t - o)));
    return s * s * (3 - 2 * s)
}

function rd(o) {
    return E(0, "float").onObjectUpdate(({
        object: t
    }) => t.userData[o] ?? 1e9)
}

function yc(o, t) {
    const e = o.positions.length / 3,
        s = [];
    for (let a = 0; a < e; a++) t(o.parts[a * 2]) || s.push(a);
    if (s.length === e) return o;
    const n = (a, i) => {
        const r = new Float32Array(s.length * i);
        return s.forEach((c, l) => {
            for (let h = 0; h < i; h++) r[l * i + h] = a[c * i + h]
        }), r
    };
    return {
        positions: n(o.positions, 3),
        normals: n(o.normals, 3),
        colours: n(o.colours, 3),
        glow: n(o.glow, 1),
        surface: n(o.surface, 4),
        finish: n(o.finish, 2),
        parts: n(o.parts, 2)
    }
}
const K = {
        plain: 0,
        thatch: 1,
        palm: 2,
        tin: 3,
        cloth: 4,
        shingle: 5,
        plank: 6,
        bamboo: 7,
        wattle: 8,
        clay: 9,
        wood: 10,
        opening: 11,
        light: 12,
        stone: 13,
        logs: 14,
        fabric: 15,
        heap: 16,
        leaves: 17
    },
    cd = {
        thatch: K.thatch,
        palm: K.palm,
        tin: K.tin,
        cloth: K.cloth,
        plank: K.shingle
    },
    Mc = {
        plank: K.plank,
        bamboo: K.bamboo,
        wattle: K.wattle,
        clay: K.clay,
        open: K.wood,
        rail: K.wood
    },
    at = (o, t, e) => [o ** 2.2, t ** 2.2, e ** 2.2],
    ld = {
        thatch: [at(.45, .36, .23), at(.52, .43, .28), at(.38, .31, .21)],
        palm: [at(.47, .42, .27), at(.4, .37, .24), at(.53, .47, .3)],
        tin: [at(.54, .54, .52), at(.5, .33, .24), at(.56, .42, .33), at(.42, .47, .5)],
        cloth: [at(.28, .42, .55), at(.66, .62, .52), at(.35, .45, .33)],
        plank: [at(.36, .29, .22), at(.42, .34, .25)]
    },
    bc = {
        plank: [at(.43, .33, .24), at(.5, .4, .3)],
        bamboo: [at(.58, .51, .34), at(.52, .47, .32)],
        wattle: [at(.53, .43, .32), at(.58, .47, .35)],
        clay: [at(.64, .5, .38), at(.8, .78, .72), at(.7, .62, .5)],
        open: [at(.36, .29, .22)],
        rail: [at(.36, .29, .22)]
    },
    hd = {
        thatch: .3,
        palm: .18,
        tin: 0,
        cloth: 0,
        plank: .05
    },
    me = at(.33, .26, .19),
    to = at(.09, .07, .06),
    xc = at(.46, .4, .28),
    ud = at(.5, .48, .42),
    De = .18;
class dd {
    constructor() {
        x(this, "positions", []);
        x(this, "normals", []);
        x(this, "colours", []);
        x(this, "glow", []);
        x(this, "surface", []);
        x(this, "finishes", []);
        x(this, "glowing", 0);
        x(this, "finish", K.plain);
        x(this, "overhang", 0);
        x(this, "foot", 0);
        x(this, "top", 0);
        x(this, "centre", [0, 0, 0])
    }
    making(t, e, s, n = 0) {
        this.finish = t, this.foot = e, this.top = s, this.overhang = n
    }
    triangle(t, e, s, n) {
        const a = e[0] - t[0],
            i = e[1] - t[1],
            r = e[2] - t[2],
            c = s[0] - t[0],
            l = s[1] - t[1],
            h = s[2] - t[2];
        let d = i * h - r * l,
            u = r * c - a * h,
            f = a * l - i * c;
        const m = Math.hypot(d, u, f);
        if (m < 1e-9) return;
        d /= m, u /= m, f /= m;
        const [p, w, g] = this.centre, y = (t[0] + e[0] + s[0]) / 3 - p, M = (t[1] + e[1] + s[1]) / 3 - w, b = (t[2] + e[2] + s[2]) / 3 - g, A = [t, e, s];
        d * y + u * M + f * b < 0 && (d = -d, u = -u, f = -f, A.reverse());
        const v = Math.hypot(d, u),
            k = v < .3,
            z = k ? 1 : -u / v,
            S = k ? 0 : d / v,
            I = k ? 1 : 1 / v;
        for (const T of A) this.positions.push(T[0], T[1], T[2]), this.normals.push(d, u, f), this.colours.push(n[0], n[1], n[2]), this.glow.push(this.glowing), this.surface.push(T[0] * z + T[1] * S, k ? T[1] : T[2] * I, (T[2] - this.foot) * I, (this.top - T[2]) * I), this.finishes.push(this.finish, this.overhang)
    }
    quad(t, e, s, n, a) {
        this.triangle(t, e, s, a), this.triangle(t, s, n, a)
    }
    box(t, e, s, n, a, i, r) {
        const c = this.corners(t, e, s, n);
        for (let l = 0; l < 4; l++) {
            const h = c[l],
                d = c[(l + 1) % 4];
            this.quad([...h, a], [...d, a], [...d, i], [...h, i], r)
        }
        this.quad([...c[0], i], [...c[1], i], [...c[2], i], [...c[3], i], r)
    }
    corners(t, e, s, n) {
        const a = Math.cos(e),
            i = Math.sin(e),
            r = (c, l) => [t[0] + l * a - c * i, t[1] + l * i + c * a];
        return [r(-s / 2, -n / 2), r(-s / 2, n / 2), r(s / 2, n / 2), r(s / 2, -n / 2)]
    }
    cylinder(t, e, s, n, a, i, r, c = 12) {
        const l = this.ring(t, e, s, n, c);
        for (let h = 0; h < c; h++) {
            const d = l[h],
                u = l[(h + 1) % c];
            this.quad([...d, a], [...u, a], [...u, i], [...d, i], r)
        }
    }
    beam(t, e, s, n, a = 6, i = s >= .1) {
        const r = e[0] - t[0],
            c = e[1] - t[1],
            l = e[2] - t[2],
            h = Math.hypot(r, c, l);
        if (h < 1e-6) return;
        const d = [r / h, c / h, l / h],
            u = Math.abs(d[2]) < .9 ? [0, 0, 1] : [1, 0, 0];
        let f = [d[1] * u[2] - d[2] * u[1], d[2] * u[0] - d[0] * u[2], d[0] * u[1] - d[1] * u[0]];
        const m = Math.hypot(f[0], f[1], f[2]);
        f = f.map(y => y / m);
        const p = [d[1] * f[2] - d[2] * f[1], d[2] * f[0] - d[0] * f[2], d[0] * f[1] - d[1] * f[0]],
            w = this.centre;
        this.centre = [(t[0] + e[0]) / 2, (t[1] + e[1]) / 2, (t[2] + e[2]) / 2];
        const g = (y, M) => {
            const b = M / a * Math.PI * 2,
                A = Math.cos(b) * s,
                v = Math.sin(b) * s;
            return [y[0] + f[0] * A + p[0] * v, y[1] + f[1] * A + p[1] * v, y[2] + f[2] * A + p[2] * v]
        };
        for (let y = 0; y < a; y++) {
            const M = g(t, y),
                b = g(t, y + 1),
                A = g(e, y),
                v = g(e, y + 1);
            this.quad(M, b, v, A, n), i && (this.triangle(t, b, M, n), this.triangle(e, A, v, n))
        }
        this.centre = w
    }
    ring(t, e, s, n, a) {
        const i = Math.cos(e),
            r = Math.sin(e),
            c = [];
        for (let l = 0; l < a; l++) {
            const h = l / a * Math.PI * 2,
                d = Math.cos(h) * s,
                u = Math.sin(h) * n;
            c.push([t[0] + u * i - d * r, t[1] + u * r + d * i])
        }
        return c
    }
}

function hr(o, t, e, s, n, a, i) {
    const {
        form: r,
        rise: c,
        overhang: l
    } = t.roof, h = l;
    if (r === "none") return;
    const d = cd[t.roof.cover],
        u = hd[t.roof.cover],
        f = (T, P, j) => {
            if (!(u <= 0)) {
                o.making(d, P - u, j);
                for (const [H, L] of T) o.quad([...H, P - u], [...L, P - u], [...L, P], [...H, P], i)
            }
        };
    if (t.plan !== "rect" || r === "cone") {
        o.making(d, a - h * .3, a + c);
        const T = 14,
            P = o.ring(e, t.angle, s / 2 + h, n / 2 + h, T),
            j = [e[0], e[1], a + c];
        for (let H = 0; H < T; H++) {
            const L = P[H],
                C = P[(H + 1) % T];
            o.triangle([...L, a - h * .3], [...C, a - h * .3], j, i)
        }
        f(P.map((H, L) => [H, P[(L + 1) % T]]), a - h * .3, a + c);
        return
    }
    const [m, p, w, g] = o.corners(e, t.angle, s + 2 * h, n + 2 * h), y = a - h * .35;
    if (r === "flat") {
        o.making(d, a, a + .25), o.box(e, t.angle, s + 2 * h, n + 2 * h, a, a + .25, i);
        return
    }
    if (o.making(d, y, a + c), r === "shed") {
        const T = a + c;
        o.quad([...m, T], [...p, y], [...w, y], [...g, T], i), o.triangle([...m, y], [...p, y], [...m, T], i), o.triangle([...g, T], [...w, y], [...g, y], i), f([
            [p, w]
        ], y, T);
        return
    }
    const M = (T, P) => [(T[0] + P[0]) / 2, (T[1] + P[1]) / 2],
        b = M(m, p),
        A = M(g, w),
        v = a + c;
    if (r === "gable") {
        o.quad([...p, y], [...w, y], [...A, v], [...b, v], i), o.quad([...g, y], [...m, y], [...b, v], [...A, v], i), f([
            [p, w],
            [g, m]
        ], y, v);
        const T = bc[t.walls][0];
        o.making(Mc[t.walls], y, v), o.triangle([...m, y], [...p, y], [...b, v], T), o.triangle([...w, y], [...g, y], [...A, v], T);
        return
    }
    const k = Math.min(.5, (n + 2 * h) / (s + 2 * h) / 2),
        z = (T, P, j) => [T[0] + (P[0] - T[0]) * j, T[1] + (P[1] - T[1]) * j],
        S = z(b, A, k),
        I = z(b, A, 1 - k);
    o.quad([...p, y], [...w, y], [...I, v], [...S, v], i), o.quad([...g, y], [...m, y], [...S, v], [...I, v], i), o.triangle([...m, y], [...p, y], [...S, v], i), o.triangle([...w, y], [...g, y], [...I, v], i), f([
        [m, p],
        [p, w],
        [w, g],
        [g, m]
    ], y, v)
}

function fd(o, t, e, s) {
    const n = v => v[Math.floor(s.next() * v.length)],
        a = n(ld[t.roof.cover]),
        i = n(bc[t.walls]),
        r = t.floor,
        c = r + t.wall,
        l = t.plan !== "rect",
        h = t.veranda.depth,
        d = t.veranda.wrap,
        u = t.width,
        f = t.depth,
        m = d ? u + 2 * h : u,
        p = f + (d ? 2 * h : h),
        w = d ? 0 : h / 2,
        g = [Math.cos(t.angle), Math.sin(t.angle)],
        y = [t.at[0] + g[0] * w, t.at[1] + g[1] * w];
    o.centre = [t.at[0], t.at[1], Math.min(r, e) + .3];
    const M = t.base.kind !== "ground" && r - e > .4,
        b = t.roof.form === "none" ? 0 : t.roof.overhang;
    if (o.making(K.wood, e, r), M) {
        const v = l ? o.ring(t.at, t.angle, u / 2, f / 2, 6) : o.corners(y, t.angle, m - De, p - De);
        for (const k of v) o.box(k, t.angle, De, De, e - .3, r, me);
        o.box(y, t.angle, m, p, r - .25, r, me)
    } else h > 0 && !l && o.box(y, t.angle, m, p, e - .2, r + .1, me);
    const A = M ? r : e;
    if (o.making(Mc[t.walls], A, c, b + (d ? h : 0)), t.walls === "open" || t.walls === "rail") {
        const v = l ? o.ring(t.at, t.angle, u / 2, f / 2, 6) : o.corners(t.at, t.angle, u - De, f - De);
        for (const k of v) o.box(k, t.angle, De, De, r, c, me);
        t.walls === "rail" && !l && o.box(t.at, t.angle, u, f, r, r + 1, me)
    } else if (l) {
        o.cylinder(t.at, t.angle, u / 2, f / 2, r, c, i), o.making(K.opening, r, c, b), o.glowing = t.role === "home" ? .6 : 0;
        const v = [t.at[0] + g[0] * (f / 2 + .03), t.at[1] + g[1] * (f / 2 + .03)];
        o.box(v, t.angle, .9, .06, r, r + Math.min(1.9, t.wall * .85), to), o.glowing = 0
    } else {
        o.box(t.at, t.angle, u, f, Math.min(r, e), c, i);
        const v = (j, H) => {
                const L = (H ? -1 : 1) * (f / 2 + .02);
                return [t.at[0] + g[0] * L - g[1] * j, t.at[1] + g[1] * L + g[0] * j]
            },
            k = Math.min(1, u * .3),
            z = t.door * (u - k),
            S = r + Math.min(2, t.wall * .85),
            I = t.role === "home";
        o.making(K.opening, r, c, b), o.glowing = I ? .35 : 0, o.box(v(z, !1), t.angle, k, .04, r, S, to);
        const T = r + t.wall * .42,
            P = Math.min(T + .6, r + t.wall * .85);
        if (t.wall > 1.8 && P > T + .2) {
            const j = [];
            if (u > 3.2)
                for (const H of [-u / 2 + .9, u / 2 - .9]) Math.abs(H - z) > k && j.push([H, !1]);
            u > 2.4 && j.push([(s.next() - .5) * (u - 2), !0]);
            for (const [H, L] of j) o.glowing = I && s.next() < .65 ? 1 : 0, o.box(v(H, L), t.angle, .6, .04, T, P, to)
        }
        if (t.lantern) {
            o.making(K.light, r, c, b), o.glowing = 2;
            const j = z + (k / 2 + .3) * (z > 0 ? -1 : 1);
            o.box(v(j, !1), t.angle, .2, .2, S - .1, S + .15, xc)
        }
        o.glowing = 0
    }
    if (o.making(K.wood, r, c, b), h > 0 && !l) {
        const v = o.corners(y, t.angle, m - De, p - De);
        for (const k of [v[1], v[2]]) o.box(k, t.angle, De, De, r, c, me)
    }
    l ? hr(o, t, t.at, u, f, c, a) : hr(o, t, y, m, p, c, a)
}

function md(o, t, e) {
    for (const s of t.props) {
        if (s.kind !== "lantern" && s.kind !== "lightString") continue;
        const n = e(s.at[0], s.at[1]);
        if (o.centre = [s.at[0], s.at[1], n], s.kind === "lantern") {
            const d = n + Math.max(1.2, s.size[2]);
            o.glowing = 0, o.making(K.wood, n, d), o.box(s.at, 0, .1, .1, n - .2, d - .2, me), o.making(K.light, n, d), o.glowing = 2, o.box(s.at, 0, .26, .26, d - .25, d + .05, xc);
            continue
        }
        const a = s.size[0],
            i = s.size[2],
            r = Math.cos(s.angle),
            c = Math.sin(s.angle),
            l = d => [s.at[0] + r * a * (d - .5), s.at[1] + c * a * (d - .5)];
        o.glowing = 0, o.making(K.wood, n, n + i);
        for (const d of [0, 1]) {
            const [u, f] = l(d);
            o.centre = [u, f, e(u, f)], o.box([u, f], s.angle, .12, .12, e(u, f) - .2, n + i, me)
        }
        o.glowing = 1.6, o.making(K.light, n, n + i);
        const h = Math.max(4, Math.round(a / .9));
        for (let d = 1; d < h; d++) {
            const u = d / h,
                [f, m] = l(u),
                p = Math.sin(Math.PI * u) * Math.min(.8, a * .06);
            o.centre = [f, m, n], o.box([f, m], s.angle, .14, .14, n + i - p - .14, n + i - p, ud)
        }
    }
    o.glowing = 0
}
const ba = at(.27, .21, .16),
    gn = at(.55, .43, .3),
    pd = at(.5, .45, .37),
    gd = at(.42, .3, .2),
    wd = at(.22, .16, .11),
    yd = at(.5, .48, .44),
    Md = at(.62, .36, .22),
    ur = at(.16, .14, .13),
    dr = at(.6, .6, .58),
    bd = at(.3, .24, .15),
    kc = at(.16, .27, .1),
    Ho = at(.62, .52, .3),
    xd = at(.55, .55, .5),
    xa = [at(.85, .83, .78), at(.7, .24, .18), at(.25, .4, .62), at(.83, .66, .24), at(.32, .52, .36), at(.6, .35, .55)];

function kd(o, t, e, s, n) {
    for (const a of t.props) {
        const [i, r, c] = a.size, l = Math.cos(a.angle), h = Math.sin(a.angle), d = (g, y) => [a.at[0] + l * g - h * y, a.at[1] + h * g + l * y], u = e(a.at[0], a.at[1]), f = a.afloat ? Math.max(u, s) : u, m = (g, y, M) => [...d(g, y), M], p = (g, y, M, b = .05) => {
            const [A, v] = d(g, y);
            o.making(K.wood, e(A, v), M), o.beam([A, v, e(A, v) - .2], [A, v, M], b, me, 5)
        };
        o.centre = [a.at[0], a.at[1], f + .05], o.glowing = 0;
        const w = g => g[Math.floor(n.next() * g.length)];
        switch (a.kind) {
            case "canoe": {
                const g = f + .05,
                    y = Math.max(.35, c),
                    M = [0, .12, .35, .65, .88, 1],
                    b = A => r / 2 * Math.sin(Math.PI * A) ** .6;
                o.making(K.wood, g - .1, g + y), o.centre = [a.at[0], a.at[1], g + y * .6];
                for (let A = 0; A < M.length - 1; A++) {
                    const v = M[A],
                        k = M[A + 1],
                        z = (v - .5) * i,
                        S = (k - .5) * i;
                    for (const I of [-1, 1]) o.quad(m(z, I * b(v), g + y), m(S, I * b(k), g + y), m(S, 0, g - .1), m(z, 0, g - .1), gd);
                    o.quad(m(z, -b(v) * .8, g + y * .5), m(S, -b(k) * .8, g + y * .5), m(S, b(k) * .8, g + y * .5), m(z, b(v) * .8, g + y * .5), wd)
                }
                break
            }
            case "jetty": {
                const g = Math.max(u, s) + .45;
                o.making(K.wood, g - .1, g), o.box(a.at, a.angle, r, i, g - .1, g, pd);
                for (let y = -i / 2 + .3; y <= i / 2; y += 2)
                    for (const M of [-r / 2 + .1, r / 2 - .1]) p(y, M, g);
                break
            }
            case "woodpile": {
                o.making(K.logs, u, u + c), o.box(a.at, a.angle, r, i, u, u + c, gn);
                break
            }
            case "washingLine": {
                const g = Math.max(1.7, c);
                p(-i / 2, 0, u + g), p(i / 2, 0, u + g), o.making(K.wood, u, u + g), o.beam(m(-i / 2, 0, u + g - .1), m(i / 2, 0, u + g - .1), .015, me, 3), o.making(K.fabric, u, u + g), o.centre = [...d(0, -1), u + g];
                for (let y = -i / 2 + .5; y < i / 2 - .6; y += .4 + n.next() * .5) {
                    const M = .4 + n.next() * .5,
                        b = .4 + n.next() * .5,
                        A = u + g - .1;
                    o.quad(m(y, 0, A), m(y + M, 0, A), m(y + M, .02, A - b), m(y, .02, A - b), w(xa)), y += M
                }
                break
            }
            case "hearth": {
                o.making(K.stone, u, u + .25);
                for (let g = 0; g < 7; g++) {
                    const y = g / 7 * Math.PI * 2,
                        M = [a.at[0] + Math.cos(y) * .55, a.at[1] + Math.sin(y) * .55];
                    o.centre = [M[0], M[1], u], o.box(M, y, .26, .22, u - .05, u + .18 + n.next() * .08, yd)
                }
                o.centre = [a.at[0], a.at[1], u - .2], o.making(K.heap, u, u + .1), o.glowing = 1.4, o.cylinder(a.at, 0, .35, .35, u - .05, u + .06, ur, 8), o.box(a.at, 0, .6, .6, u + .05, u + .06, ur), o.glowing = 0;
                break
            }
            case "dryingRack":
            case "fishRack": {
                const g = Math.max(1.4, c);
                for (const M of [-i / 2, i / 2]) p(M, 0, u + g);
                o.making(K.wood, u, u + g), o.beam(m(-i / 2, 0, u + g), m(i / 2, 0, u + g), .04, me, 4);
                const y = a.kind === "fishRack";
                o.making(y ? K.plain : K.thatch, u, u + g);
                for (let M = -i / 2 + .3; M < i / 2 - .2; M += y ? .25 : .4) {
                    const [b, A] = d(M, 0);
                    o.centre = [b, A, u + g - .3], o.box([b, A], a.angle, y ? .08 : .2, y ? .03 : .2, u + g - (y ? .45 : .7), u + g - .04, y ? xd : Ho)
                }
                break
            }
            case "waterJar": {
                o.making(K.clay, u, u + .6), o.cylinder(a.at, 0, .24, .24, u, u + .55, Md, 8), o.making(K.opening, u, u + .6), o.box(a.at, 0, .28, .28, u + .55, u + .56, to);
                break
            }
            case "mortar": {
                o.making(K.wood, u, u + .5), o.cylinder(a.at, 0, .2, .2, u, u + .5, ba, 8), o.box(a.at, 0, .36, .36, u + .5, u + .5, ba), o.beam([a.at[0], a.at[1], u + .45], [a.at[0] + .05, a.at[1], u + 1.5], .04, gn, 4);
                break
            }
            case "bench": {
                o.making(K.wood, u, u + .45), o.box(a.at, a.angle, .35, Math.max(1.2, i), u + .4, u + .46, gn);
                for (const g of [-.45, .45]) {
                    const [y, M] = d(g * Math.max(1.2, i), 0);
                    o.box([y, M], a.angle, .3, .08, u, u + .4, me)
                }
                break
            }
            case "hammock": {
                for (const b of [-i / 2, i / 2]) p(b, 0, u + 1.4 + .2);
                o.making(K.fabric, u, u + 1.4);
                const y = w(xa),
                    M = 8;
                for (let b = 0; b < M; b++) {
                    const A = (b / M - .5) * i * .85,
                        v = ((b + 1) / M - .5) * i * .85,
                        k = z => u + 1.4 - Math.cos(Math.PI * z / (i * .85)) * .6;
                    o.quad(m(A, -.45, k(A) + .05), m(v, -.45, k(v) + .05), m(v, .45, k(v) + .05), m(A, .45, k(A) + .05), y)
                }
                break
            }
            case "fishTrap": {
                const g = f;
                o.making(K.wattle, g - .3, g + .4), o.cylinder(a.at, a.angle, .3, .3, g - .3, g + .3, Ho, 8), p(0, .35, g + .8);
                break
            }
            case "beehive": {
                p(0, 0, u + .8, .06), o.making(K.bamboo, u + .8, u + 1.25), o.cylinder(a.at, 0, .2, .2, u + .8, u + 1.25, gn, 8), o.making(K.thatch, u + 1.2, u + 1.55), o.centre = [a.at[0], a.at[1], u + 1.2];
                const g = o.ring(a.at, 0, .32, .32, 8);
                for (let y = 0; y < 8; y++) o.triangle([...g[y], u + 1.2], [...g[(y + 1) % 8], u + 1.2], [a.at[0], a.at[1], u + 1.55], Ho);
                break
            }
            case "scarecrow": {
                p(0, 0, u + 1.8, .04), o.making(K.wood, u, u + 1.8), o.beam(m(0, -.6, u + 1.4), m(0, .6, u + 1.4), .03, me, 4), o.making(K.fabric, u, u + 1.8), o.box(a.at, a.angle, .45, .2, u + .9, u + 1.45, w(xa)), o.making(K.thatch, u + 1.6, u + 1.95), o.cylinder(a.at, 0, .25, .25, u + 1.75, u + 1.8, Ho, 8);
                break
            }
            case "log": {
                const g = Math.max(.2, r / 2),
                    y = d(-i / 2, 0),
                    M = d(i / 2, 0);
                o.making(K.wood, u, u + 2 * g), o.beam([...y, e(y[0], y[1]) + g * .8], [...M, e(M[0], M[1]) + g * .8], g, ba, 7);
                break
            }
            case "trough": {
                o.making(K.wood, u, u + c), o.box(a.at, a.angle, r, i, u, u + c, me), o.making(K.opening, u, u + c), o.box(a.at, a.angle, r * .7, i * .9, u + c, u + c + .005, to);
                break
            }
            case "compost": {
                o.making(K.heap, u, u + .7);
                const g = o.ring(a.at, 0, .9, .75, 9),
                    y = [a.at[0], a.at[1], u + .7];
                for (let M = 0; M < 9; M++) o.triangle([...g[M], u - .05], [...g[(M + 1) % 9], u - .05], y, bd);
                break
            }
            case "rainTank": {
                o.making(K.tin, u, u + 1.2), o.cylinder(a.at, 0, .45, .45, u, u + 1.2, dr, 10), o.box(a.at, 0, .9, .9, u + 1.2, u + 1.21, dr);
                break
            }
            case "seedTray": {
                o.making(K.wood, u, u + .8), o.box(a.at, a.angle, .6, Math.max(1, i), u + .6, u + .75, gn), o.making(K.leaves, u, u + .9), o.box(a.at, a.angle, .5, Math.max(1, i) * .9, u + .75, u + .85, kc);
                for (const g of [-.4, .4]) p(g * Math.max(1, i), 0, u + .6);
                break
            }
        }
    }
    o.glowing = 0
}

function vd(o, t, e) {
    for (const s of t.fences) {
        const n = s.closed ? [...s.line, s.line[0]] : s.line;
        for (let a = 0; a + 1 < n.length; a++) {
            const i = n[a],
                r = n[a + 1],
                c = Math.hypot(r[0] - i[0], r[1] - i[1]);
            if (c < .05) continue;
            const l = Math.max(1, Math.round(c / 2));
            for (let h = 0; h < l; h++) {
                const d = h / l,
                    u = (h + 1) / l,
                    f = [i[0] + (r[0] - i[0]) * d, i[1] + (r[1] - i[1]) * d],
                    m = [i[0] + (r[0] - i[0]) * u, i[1] + (r[1] - i[1]) * u],
                    p = [(f[0] + m[0]) / 2, (f[1] + m[1]) / 2];
                if (s.gate && Math.hypot(p[0] - s.gate[0], p[1] - s.gate[1]) < 1) continue;
                const w = e(f[0], f[1]),
                    g = e(m[0], m[1]),
                    y = s.height,
                    M = Math.hypot(m[0] - f[0], m[1] - f[1]) || 1;
                if (o.centre = [p[0] - (m[1] - f[1]) / M, p[1] + (m[0] - f[0]) / M, (w + g) / 2 - 1], s.kind === "hedge") {
                    o.making(K.leaves, Math.min(w, g), Math.max(w, g) + y);
                    const b = Math.atan2(m[1] - f[1], m[0] - f[0]);
                    o.box(p, b, .8, Math.hypot(m[0] - f[0], m[1] - f[1]) + .3, Math.min(w, g) - .1, (w + g) / 2 + y, kc);
                    continue
                }
                if (o.making(K.wood, w, w + y), o.beam([f[0], f[1], w - .2], [f[0], f[1], w + y], .05, me, 5), s.kind === "rail")
                    for (const b of [.45, .9]) o.beam([f[0], f[1], w + y * b], [m[0], m[1], g + y * b], .035, gn, 4);
                else o.making(K.wattle, Math.min(w, g), Math.max(w, g) + y), o.quad([f[0], f[1], w - .05], [m[0], m[1], g - .05], [m[0], m[1], g + y], [f[0], f[1], w + y], at(.37, .31, .23))
            }
        }
    }
}

function Ad(o) {
    return !(o.base.kind === "tree" && o.kind === "canopyPlatform")
}

function vc(o, t, e = -1 / 0) {
    const s = new dd,
        n = new Rn(o.seed ^ 1540483477).fork("mesh"),
        a = [],
        i = (c, l) => {
            for (let h = a.length / 2; h < s.positions.length / 3; h++) {
                const [d, u, f] = s.positions.slice(h * 3, h * 3 + 3);
                a.push(c, f - (l ?? t(d, u)))
            }
        };
    o.buildings.forEach((c, l) => {
        if (!Ad(c)) return;
        const h = t(c.at[0], c.at[1]);
        fd(s, c, h, n.fork(c.id)), i(l, h)
    });
    const r = o.buildings.length;
    return md(s, o, t), i(r), kd(s, o, t, e, n.fork("props")), i(r + 1), vd(s, o, t), i(r + 2), {
        parts: new Float32Array(a),
        positions: new Float32Array(s.positions),
        normals: new Float32Array(s.normals),
        colours: new Float32Array(s.colours),
        glow: new Float32Array(s.glow),
        surface: new Float32Array(s.surface),
        finish: new Float32Array(s.finishes)
    }
}

function Sd(o, t, e, s, n) {
    const a = vt("surface", "vec4"),
        i = vt("finish", "vec2"),
        r = i.x,
        c = i.y,
        l = a.x,
        h = a.y,
        d = a.z,
        u = a.w,
        f = Ee => is(r.sub(Ee)).lessThan(.5),
        m = W(Os(l), Os(h)),
        p = Ee => F(1).sub(R(Ee * .25, Ee * .6, m)),
        w = o.r.mul(53).add(o.g.mul(17)),
        g = (Ee, Ce, Ts) => Fn(U(Ee, Ce, w.add(Ts))),
        y = (Ee, Ce) => b0(kt(Ee, w.add(Ce))),
        M = pe(o, U(.2126, .7152, .0722)),
        b = f(K.palm),
        A = et(b, .24, .34),
        v = Bt(h.div(A)),
        k = N(1, N(.6, 1.05, R(0, .45, v)), et(b, p(.24), p(.34))),
        z = g(l.mul(11), h.mul(.7), 1).mul(et(b, .3, .2)).mul(p(.12)).add(1),
        S = R(.1, .7, g(l.mul(.45), h.mul(.5), 2)),
        I = R(.2, .75, g(l.mul(.9), h.mul(.9), 3)).mul(F(1).sub(R(.3, 1.6, d))).mul(.45);
    let T = o.mul(k).mul(z);
    T = N(T, U(M.mul(.82)).mul(U(1, .97, .92)), S.mul(.55)), T = N(T, U(.035, .05, .015), I), T = T.mul(N(.5, 1, R(0, .22, d))).mul(N(.72, 1, R(.05, .3, u)));
    const P = Bt(l.div(.86)),
        j = N(1, N(.7, 1, R(0, .035, ft(P, P.oneMinus()))), p(.86)),
        H = Ut(l.mul(2 * Math.PI / .076)).mul(.14).mul(p(.076)).add(1),
        L = R(.05, .65, g(l.mul(.7), h.mul(1.4), 4).add(F(1).sub(R(0, 1.4, d)).mul(.35))),
        C = g(l.mul(7), h.mul(.35), 5).mul(.12).add(1);
    let q = o.mul(j).mul(H).mul(C);
    q = N(q, U(.13, .045, .018), L.mul(.75));
    const O = o.mul(g(l.mul(1.3), h.mul(2.2), 6).mul(.16).add(1)).mul(N(1, .8, R(.4, .8, g(l.mul(.6), h.mul(.6), 7)))),
        D = ge(h.div(.3)),
        B = ge(l.add(y(D, 8).mul(.5)).div(.2)),
        $ = o.mul(N(1, y(B.add(D.mul(31)), 9).mul(.35).add(.8), p(.2))).mul(N(1, N(.62, 1, R(0, .3, Bt(h.div(.3)))), p(.3))),
        G = ge(h.div(.22)),
        V = Bt(h.div(.22)),
        J = Bt(l.add(y(G, 10).mul(2.4)).div(2.4)),
        Q = o.mul(N(1, y(G, 11).mul(.32).add(.82), p(.22))).mul(N(1, N(.5, 1, R(.04, .12, V)), p(.22))).mul(N(1, N(.55, 1, R(0, .012, ft(J, J.oneMinus()))), p(.6))).mul(g(l.mul(.5), h.mul(12), 12).mul(.08).mul(p(.08)).add(1)),
        Y = ge(l.div(.075)),
        ct = Ut(Bt(l.div(.075)).mul(Math.PI)).mul(.25).add(.8),
        it = R(0, .06, Bt(h.div(.38))),
        Z = o.mul(N(1, y(Y, 13).mul(.3).add(.85), p(.075))).mul(N(.95, ct, p(.075))).mul(N(1, N(.7, 1, it), p(.38))),
        mt = R(.35, .55, g(l.mul(1.6), h.mul(1.6), 14)),
        ot = Ut(l.mul(28)).mul(Ut(h.mul(28))).mul(.25).mul(p(.22)).add(.75),
        lt = o.mul(g(l.mul(2.2), h.mul(2.2), 15).mul(.1).add(1)),
        xt = N(lt, o.mul(U(.72, .62, .5)).mul(ot), mt.mul(.8)),
        pt = R(.1, .6, g(l.mul(5), h.mul(.35), 16)).mul(F(1).sub(R(0, 1.3, u))).mul(.28),
        Ht = o.mul(g(l.mul(.8), h.mul(.8), 17).mul(.1).add(1)).mul(g(l.mul(4), h.mul(4), 18).mul(.05).mul(p(.3)).add(1)).mul(F(1).sub(pt)),
        gt = o.mul(g(l.mul(3), h.mul(.35), 19).mul(.14).add(1)),
        he = Bt(kt(l, h).div(.15)).sub(.5),
        fs = R(.42, .3, he.length()),
        Fe = N(o.mul(.35), o.mul(g(l.mul(9), h.mul(9), 21).mul(.15).add(1.05)), N(.7, fs, p(.15))),
        ue = o.mul(g(l.mul(3), h.mul(1.2), 22).mul(.14).add(1)),
        be = o.mul(g(l.mul(6), h.mul(6), 23).mul(.18).add(.95)),
        ee = o.mul(g(l.mul(4), h.mul(4), 24).mul(.25).add(.95)),
        de = o.mul(g(l.mul(2.5), h.mul(2.5), 25).mul(.3).add(1).mul(g(l.mul(9), h.mul(9), 26).mul(.12).mul(p(.1)).add(1))),
        Oe = f(K.plank).or(f(K.bamboo)).or(f(K.wattle)).or(f(K.clay));
    let ut = o;
    ut = et(f(K.thatch).or(b), T, ut), ut = et(f(K.tin), q, ut), ut = et(f(K.cloth), O, ut), ut = et(f(K.shingle), $, ut), ut = et(f(K.plank), Q, ut), ut = et(f(K.bamboo), Z, ut), ut = et(f(K.wattle), xt, ut), ut = et(f(K.clay), Ht, ut), ut = et(f(K.wood), gt, ut), ut = et(f(K.logs), Fe, ut), ut = et(f(K.fabric), ue, ut), ut = et(f(K.stone), be, ut), ut = et(f(K.heap), ee, ut), ut = et(f(K.leaves), de, ut);
    const Le = F(1).sub(R(.05, g(l.mul(2.5), h, 20).mul(.12).add(.42), d)).mul(et(Oe.or(f(K.wood)), .5, 0));
    ut = N(ut, U(.09, .055, .035), Le);
    const fe = Oe.or(f(K.wood)).or(f(K.opening)),
        xe = et(fe, N(.62, 1, R(0, .6, d)).mul(N(N(1, .55, R(0, .4, c)), 1, R(0, c.add(.5), u))), 1),
        Ss = W(pe(t, s), .02),
        Je = c.mul(W(n, 0)).div(Ss).add(c.mul(.3)),
        zs = et(fe.and(c.greaterThan(.01)), R(Je.sub(.06), Je.add(.06), u), 1),
        Bs = Nt(Wo.sub(e)),
        Ne = Nt(s.add(Bs)),
        sn = et(f(K.tin), Rs(W(pe(t, Ne), 0), 48).mul(L.mul(.8).oneMinus()).mul(.6), 0);
    return {
        albedo: ut,
        ambient: xe,
        direct: zs,
        shine: sn
    }
}
const $e = 256,
    Vn = 128,
    Vs = 64,
    _t = {
        clearing: 1.1,
        fields: 1.4,
        first: .5,
        each: .22,
        rise: .9
    },
    df = {
        first: _t.first,
        each: _t.each,
        rise: _t.rise
    },
    un = 8e3,
    ns = o => {
        const t = parseInt(o.slice(1), 16);
        return [(t >> 16) / 255, (t >> 8 & 255) / 255, (t & 255) / 255].map(e => e ** 2.2)
    },
    fr = {
        manioc: "#6f9a4c",
        maize: "#c9bc5c",
        rice: "#93cc80",
        taro: "#5fa07c",
        beans: "#86ad5c",
        yam: "#958f52",
        pineapple: "#a9a65c",
        sugarcane: "#9cbf6c",
        vegetables: "#64b260",
        pasture: "#a3c477",
        fallow: "#a79a6c",
        orchard: "#8aa564"
    },
    mr = {
        manioc: "#4f7a34",
        maize: "#7f8f3c",
        rice: "#6aa052",
        taro: "#3f7d54",
        beans: "#5f8a3e",
        yam: "#6d7239",
        pineapple: "#7c8046",
        sugarcane: "#74994a",
        vegetables: "#478a44",
        pasture: "#6f8d48",
        fallow: "#8a7f55",
        orchard: "#627f42"
    },
    $a = [...Object.keys(Jo), "orchard"],
    pr = new Set(["pasture", "fallow", "orchard"].map(o => $a.indexOf(o))),
    gr = {
        forest: "canopy",
        emergent: "emergent",
        shade: "oak",
        palm: "oilPalm",
        coconut: "palm",
        banana: "banana",
        cacao: "fruit",
        citrus: "fruit",
        mango: "mango",
        papaya: "treeFern",
        breadfruit: "mango",
        sapling: "sapling",
        stump: "snag"
    },
    wr = ["lollipop", "oak", "oval", "lollipop"],
    yr = ["lollipop", "oval", "cypress", "lollipop", "oval"],
    zd = new Set(["canopy", "layered", "columnar", "mango", "golden"]),
    Td = new Set(["canopy", "emergent", "layered", "fruit", "mango", "golden", "columnar", "oak", "maple", "lollipop", "oval"]);

function Mr(o, t, e) {
    const s = t * vn[o].across;
    return Td.has(o) ? s * Math.min(1.3, Math.max(.75, e * 2.2 / s)) : s
}
class Id {
    constructor(t, e) {
        x(this, "group", new ds);
        x(this, "steads", new Map);
        x(this, "landPatch");
        x(this, "worker");
        x(this, "next", 1);
        x(this, "treeMeshes", $t.map(() => null));
        x(this, "treeTints", $t.map(() => null));
        x(this, "treeBases", $t.map(() => null));
        x(this, "buildingsMaterial");
        x(this, "growingMaterial");
        x(this, "seedMaterial");
        x(this, "fieldTone", E(1));
        x(this, "sphere", new x0(1, 16, 8));
        x(this, "toSun", E(new _(0, 1, 0)));
        x(this, "night", E(0));
        x(this, "onMade", () => {});
        x(this, "drawsOwn");
        x(this, "drawsTree");
        x(this, "extra", []);
        x(this, "clearOf", null);
        x(this, "wildKind", null);
        x(this, "onKeep", () => {});
        x(this, "groundAt", null);
        x(this, "groundStep", 0);
        x(this, "keepTimer", 0);
        x(this, "use", null);
        x(this, "onKeepNow", null);
        this.landPatch = t, this.worker = e(), this.worker.postMessage({
            type: "planet",
            planet: t.land.planet
        }), this.worker.onmessage = n => this.made(n.data);
        const s = this.buildingMaterials();
        this.buildingsMaterial = s.material, this.growingMaterial = s.growing, this.seedMaterial = new so({
            transparent: !0,
            depthWrite: !1,
            blending: k0
        }), this.seedMaterial.colorNode = Mt(1, .8, .5, 1).mul(dn("fade", 1))
    }
    recut() {
        const t = this.clearOf;
        for (const e of this.steads.values())
            for (const s of e.trees) s.cut = t ? !t(s.x, s.z, kr(s.width)) : !1;
        for (const e of this.extra) e.cut = t ? !t(e.x, e.z, 1.5) : !1
    }
    meshFor(t) {
        let e = this.treeMeshes[t];
        if (e) return e;
        const s = $t[t],
            n = Ca(s, !1),
            a = new Jn(new Float32Array(un * 3), 3),
            i = new Jn(new Float32Array(un * 4), 4);
        return n.setAttribute("tint", a), n.setAttribute("base", i), e = new Vo(n, qa(s, null), un), e.count = 0, e.castShadow = !0, e.receiveShadow = !0, e.frustumCulled = !1, e.name = `homesteads' trees: ${s}`, this.treeMeshes[t] = e, this.treeTints[t] = a, this.treeBases[t] = i, this.group.add(e), e
    }
    traceable() {
        var n, a;
        const t = [],
            e = [];
        for (const i of this.steads.values()) i.group.visible && ((n = i.patch) != null && n.visible && t.push(i.patch), (a = i.buildings) != null && a.visible && e.push(i.buildings));
        const s = this.treeMeshes.flatMap((i, r) => i && i.count > 0 && i.visible ? [{
            kind: $t[r],
            mesh: i,
            tint: this.treeTints[r].array
        }] : []);
        return {
            patches: t,
            buildings: e,
            trees: s,
            night: this.night.value
        }
    }
    light(t, e) {
        this.toSun.value.copy(t.position).sub(t.target.position).normalize(), this.night.value = e
    }
    add(t) {
        const e = this.landPatch,
            s = e.cellAt(t.x, t.z),
            n = this.next++,
            a = new ds,
            i = new Ke(this.sphere, this.seedMaterial);
        i.position.set(t.x, e.height(t.x, t.z) + 4, t.z), i.scale.setScalar(6), i.renderOrder = 4, a.add(i), this.group.add(a);
        const r = t.metres ?? $e,
            c = t.plots ? Math.min(256, Math.max(Vn, Math.ceil(r / 1.4))) : Vn,
            l = {
                ...t,
                id: n,
                ci: s.i,
                cj: s.j,
                plan: null,
                tile: null,
                tileN: c,
                stamped: !1,
                age: t.grown ? 60 : 0,
                going: !1,
                group: a,
                patch: null,
                buildings: null,
                seedLight: i,
                trees: []
            };
        this.steads.set(n, l);
        const h = {
            type: "plan",
            id: n,
            face: e.spec.face,
            ci: s.i,
            cj: s.j,
            seed: t.seed,
            lean: t.character ? void 0 : Xh[t.place],
            character: t.character,
            metres: r,
            tile: c,
            patch: Vs,
            board: e.spec,
            grade: e.grade.window(t.x - r / 2, t.z - r / 2, t.x + r / 2, t.z + r / 2)
        };
        if (t.plots) {
            const d = t.x - r / 2,
                u = t.z - r / 2,
                f = p => [p[0] - d, p[1] - u];
            h.plots = t.plots.map(p => ({
                outline: p.outline.map(f),
                crop: p.crop,
                rows: p.rows
            }));
            const m = t.hut;
            h.hut = m ? {
                at: f([m.x, m.z]),
                angle: m.angle,
                yard: m.yard.map(f)
            } : null
        }
        return this.worker.postMessage(h), l
    }
    remove(t) {
        const e = this.steads.get(t);
        !e || e.going || (e.going = !0, e.age = Math.max(0, this.grownFor(e) - e.age))
    }
    grownAt(t) {
        const e = this.grownFor(t);
        return t.going ? Math.max(0, e - t.age) : Math.min(t.age, e)
    }
    treesFrom(t, e) {
        var n;
        const s = ((n = t.plan) == null ? void 0 : n.buildings.length) ?? 0;
        return _t.first + s * _t.each * .6 + e % 11 * .05
    }
    grownFor(t) {
        var s;
        const e = ((s = t.plan) == null ? void 0 : s.buildings.length) ?? 0;
        return Math.max(_t.clearing + _t.fields, _t.first + (e + 3) * _t.each + _t.rise) + .8
    }
    ofGroup(t) {
        return [...this.steads.values()].filter(e => e.set === t && !e.going)
    }
    near(t, e, s) {
        return [...this.steads.values()].filter(n => !n.going && Math.hypot(n.x - t, n.z - e) < s)
    }
    house(t) {
        var s;
        const e = (s = t.plan) == null ? void 0 : s.house;
        return e ? [t.x + e[0] - $e / 2, t.z + e[1] - $e / 2] : [t.x, t.z]
    }
    made(t) {
        const e = this.steads.get(t.id);
        if (e) {
            if ("error" in t) {
                console.warn("homestead", t.error), this.drop(e);
                return
            }
            if (e.fieldsOnly && !e.plots) {
                const s = t.plan.buildings.find(n => ["shelter", "store", "granary"].includes(n.kind));
                t.plan.buildings = s ? [s] : [], t.plan.props = [], t.plan.trees = t.plan.trees.filter(n => n.kind !== "shade"), t.mesh = Pd(t)
            }
            e.plan = t.plan, e.tile = t.tile, this.buildPatch(e, t), e.made = t, this.buildBuildings(e, t), this.plantTrees(e, t.plan), this.onMade(e)
        }
    }
    regrade(t, e, s, n) {
        const a = this.groundAt,
            i = this.landPatch;
        for (const r of this.steads.values()) {
            const c = (r.metres ?? $e) / 2;
            if (r.x + c < t || r.x - c > s || r.z + c < e || r.z - c > n) continue;
            const l = r.patch;
            if (l && a) {
                const u = l.geometry.attributes.position,
                    f = u.array;
                for (let m = 0; m < f.length; m += 3) f[m + 1] = a(f[m], f[m + 2]) + .12;
                u.needsUpdate = !0, l.geometry.computeVertexNormals(), l.geometry.computeBoundingSphere()
            }
            const h = r.buildings,
                d = h == null ? void 0 : h.userData.shift;
            if (h && d && r.plan) {
                const u = h.geometry,
                    f = u.attributes.position,
                    m = f.array,
                    p = u.attributes.parts,
                    w = r.plan.buildings.map(y => this.gradeShift(...this.at(r, y.at[0], y.at[1])));
                let g = !1;
                for (let y = 0; y < d.length; y++) {
                    const M = p.getX(y),
                        b = M < w.length ? w[M] : this.gradeShift(m[y * 3], m[y * 3 + 2]);
                    b !== d[y] && (m[y * 3 + 1] += b - d[y], d[y] = b, g = !0)
                }
                g && (f.needsUpdate = !0, u.computeBoundingSphere())
            }
            for (const u of r.trees) u.y = i.height(u.x, u.z) - .2
        }
    }
    gradeShift(t, e) {
        const s = this.landPatch.grade.at(t, e);
        return s === s ? s - this.landPatch.landHeightAt(t, e) : 0
    }
    at(t, e, s) {
        const n = t.metres ?? $e;
        return [t.x + e - n / 2, t.z + s - n / 2]
    }
    buildPatch(t, e) {
        const s = t.metres ?? $e,
            [n, a] = this.at(t, 0, 0),
            i = !!this.groundAt && this.groundStep > 0,
            r = b => {
                if (!i) return Array.from({
                    length: Vs + 1
                }, (k, z) => z / Vs * s);
                const A = this.groundStep,
                    v = [0];
                for (let k = Math.ceil(b / A); k * A < b + s; k++) {
                    const z = k * A - b;
                    z > A * .05 && z < s - A * .05 && v.push(z)
                }
                return v.push(s), v
            },
            c = r(n),
            l = r(a),
            h = c.length,
            d = l.length,
            u = new Float32Array(h * d * 3),
            f = new Float32Array(h * d * 2);
        for (let b = 0; b < d; b++)
            for (let A = 0; A < h; A++) {
                const v = c[A],
                    k = l[b],
                    [z, S] = this.at(t, v, k),
                    I = i ? this.groundAt(z, S) : e.heights[b * (Vs + 1) + A];
                u.set([z, I + .12, S], (b * h + A) * 3), f.set([v, k], (b * h + A) * 2)
            }
        const m = [];
        for (let b = 0; b < d - 1; b++)
            for (let A = 0; A < h - 1; A++) {
                const v = b * h + A;
                m.push(v, v + h, v + 1, v + 1, v + h, v + h + 1)
            }
        const p = new Ms;
        p.setAttribute("position", new ht(u, 3)), p.setAttribute("plan", new ht(f, 2)), p.setIndex(m), p.computeVertexNormals(), p.computeBoundingSphere();
        const w = new Uint16Array(e.tile.length);
        for (let b = 0; b < w.length; b++) w[b] = Xn.toHalfFloat(Math.max(-1e3, Math.min(1e3, e.tile[b])));
        const g = t.tileN,
            y = new Hn(w, g, g, Ys, Hs);
        y.minFilter = ye, y.magFilter = ye, y.wrapS = Pn, y.wrapT = Pn, y.needsUpdate = !0;
        const M = new Ke(p, this.patchMaterial(y, t.metres ?? $e, g));
        M.receiveShadow = !0, M.renderOrder = 1, M.userData.tile = y, M.userData.house = t.plan.house, M.userData.fade = 0, M.userData.unroll = 0, t.patch = M, t.group.add(M)
    }
    remake() {
        var t, e, s;
        for (const n of this.steads.values()) {
            if (!n.made) continue;
            const a = (t = n.buildings) == null ? void 0 : t.userData.age;
            (e = n.buildings) == null || e.removeFromParent(), (s = n.buildings) == null || s.geometry.dispose(), n.buildings = null, this.buildBuildings(n, n.made), n.buildings && a !== void 0 && (n.buildings.userData.age = a)
        }
    }
    buildBuildings(t, e) {
        var f;
        const s = this.drawsOwn,
            n = ((f = t.plan) == null ? void 0 : f.buildings) ?? [],
            a = s ? yc(e.mesh, m => {
                const p = n[m];
                return !!p && !s(t, p, m)
            }) : e.mesh,
            i = a.positions.length / 3;
        if (!i) return;
        const r = new Float32Array(i * 3),
            c = new Float32Array(i * 3);
        for (let m = 0; m < i; m++) {
            const [p, w] = this.at(t, a.positions[m * 3], a.positions[m * 3 + 1]);
            r.set([p, a.positions[m * 3 + 2], w], m * 3), c.set([a.normals[m * 3], a.normals[m * 3 + 2], a.normals[m * 3 + 1]], m * 3)
        }
        const l = new Float32Array(i),
            h = t.plan ? t.plan.buildings.map(m => this.gradeShift(...this.at(t, m.at[0], m.at[1]))) : [];
        for (let m = 0; m < i; m++) {
            const p = a.parts[m * 2];
            l[m] = p < h.length ? h[p] : this.gradeShift(r[m * 3], r[m * 3 + 2])
        }
        const d = new Ms;
        d.setAttribute("position", new ht(r, 3)), d.setAttribute("normal", new ht(c, 3)), d.setAttribute("color", new ht(a.colours, 3)), d.setAttribute("glow", new ht(a.glow, 1)), d.setAttribute("surface", new ht(a.surface, 4)), d.setAttribute("finish", new ht(a.finish, 2)), d.setAttribute("parts", new ht(a.parts, 2)), d.computeBoundingSphere();
        const u = new Ke(d, this.growingMaterial);
        u.castShadow = !0, u.receiveShadow = !0, u.userData.age = 0, u.userData.shift = l, t.buildings = u, t.group.add(u)
    }
    plantTrees(t, e) {
        const s = this.landPatch,
            n = [...e.trees, ...e.orchards.flatMap(u => u.trees)],
            a = [0, 0, 0],
            i = (u, f, m) => Math.abs(Math.sin(u * 12.9898 + f * 78.233 + m * 37.719) * 43758.5453) % 1,
            r = (u, f, m, p, w) => {
                const [g, y] = this.at(t, u, f);
                if (s.wet(g, y)) return;
                Da(m, i(u, f, 0), i(u, f, 3), i(f, u, 4), a);
                const M = this.clearOf;
                t.trees.push({
                    cut: M ? !M(g, y, kr(w)) : !1,
                    kind: $t.indexOf(m),
                    x: g,
                    y: s.height(g, y) - .2,
                    z: y,
                    height: p,
                    width: w,
                    turn: i(f, u, 1) * Math.PI * 2,
                    tint: [a[0], a[1], a[2]]
                })
            },
            c = this.wildKind;
        for (const u of n) {
            if (u.kind === "stump") continue;
            let f = gr[u.kind];
            if (u.kind === "forest" || u.kind === "emergent") {
                const [p, w] = this.at(t, u.at[0], u.at[1]), g = c == null ? void 0 : c(p, w, i(u.at[0], u.at[1], 6), !1);
                g && !ao[g].small && (u.kind === "forest" || !zd.has(g)) && (f = g)
            } else u.kind === "shade" && (f = wr[Math.floor(i(u.at[0], u.at[1], 7) * wr.length)]);
            const m = f === "bush" || f === "sapling" ? Math.max(2, u.height * .6) : u.height * .9;
            r(u.at[0], u.at[1], f, m, Mr(f, m, u.crown))
        }
        const l = e.clearing.outline,
            [h, d] = e.house;
        for (let u = 0; u < l.length; u++) {
            const [f, m] = l[u], [p, w] = l[(u + 1) % l.length], g = Math.hypot(p - f, w - m), y = Math.max(1, Math.round(g / 4)), M = (w - m) / (g || 1), b = -(p - f) / (g || 1);
            for (let A = 0; A < y; A++) {
                const v = (A + i(f, m, A)) / y,
                    k = f + (p - f) * v,
                    z = m + (w - m) * v,
                    S = (k - h) * M + (z - d) * b > 0 ? 1 : -1,
                    I = .5 + i(f, w, A) * 2,
                    T = 2.5 + i(k, z, 2) * 4,
                    P = i(z, k, 5),
                    j = k + M * I * S,
                    H = z + b * I * S;
                if (Math.hypot(j - h, H - d) < 45 && P < .3) {
                    const B = P < .1 ? "cypress" : P < .18 ? "poplar" : "lollipop",
                        $ = vn[B],
                        G = $.low + ($.high - $.low) * i(k, z, 8) * .7;
                    r(j, H, B, G, G * $.across);
                    continue
                }
                const [L, C] = this.at(t, j, H), q = c == null ? void 0 : c(L, C, P, !0);
                if (q) {
                    const B = vn[q],
                        $ = ao[q].small ? 1 : .45 + i(k, z, 9) * .3,
                        G = (B.low + (B.high - B.low) * i(k, z, 2)) * $;
                    r(j, H, q, G, G * B.across);
                    continue
                }
                const O = P < .08 ? "banana" : P < .13 ? "treeFern" : "bush",
                    D = O === "bush" ? T : T * 1.2;
                r(j, H, O, D, D * vn[O].across)
            }
        }
    }
    drop(t) {
        var e, s, n, a, i, r, c;
        t.group.removeFromParent(), (e = t.patch) == null || e.geometry.dispose(), (n = (s = t.patch) == null ? void 0 : s.material) == null || n.dispose(), (i = (a = t.patch) == null ? void 0 : a.userData.tile) == null || i.dispose();
        for (const l of ((r = t.patch) == null ? void 0 : r.userData.fields) ?? []) l.dispose();
        (c = t.buildings) == null || c.geometry.dispose(), this.steads.delete(t.id), this.stamp(t, 0)
    }
    update(t) {
        var l, h;
        let e = !1;
        const s = this.treeMeshes.map(() => 0),
            n = new vs,
            a = new Ko,
            i = new _,
            r = new _,
            c = new _(0, 1, 0);
        for (const d of [...this.steads.values()]) {
            d.age += t;
            const u = this.grownFor(d),
                f = d.going ? Math.max(0, u - d.age) : Math.min(d.age, u);
            if (d.going && f <= 0) {
                this.drop(d), e = !0;
                continue
            }
            const m = d.going || d.age < u + .1 || !d.stamped,
                p = d.going ? 0 : Math.max(0, 1 - f / .9);
            d.seedLight.userData.fade = p, d.seedLight.visible = p > .01, d.seedLight.scale.setScalar(4 + 18 * (1 - p));
            const w = br(f / _t.clearing);
            if (m && d.plan && (this.stamp(d, w), e = !0), d.patch && (d.patch.userData.fade = w, d.patch.userData.unroll = br((f - _t.clearing * .5) / _t.fields)), d.buildings) {
                d.buildings.userData.age = f;
                const b = !d.going && f >= u - .05;
                d.buildings.material = b ? this.buildingsMaterial : this.growingMaterial
            }
            const g = this.drawsTree,
                y = ((l = d.plan) == null ? void 0 : l.buildings.length) ?? 0,
                M = _t.first + y * _t.each * .6;
            d.trees.forEach((b, A) => {
                if (b.cut || g && !g(b.x, b.z)) return;
                const v = xr((f - M - A % 11 * .05) / .7);
                if (v <= .01) return;
                const k = s[b.kind]++;
                k >= un || (a.setFromAxisAngle(c, b.turn), i.set(b.width * v, b.height * v, b.width * v), n.compose(r.set(b.x, b.y, b.z), a, i), this.meshFor(b.kind).setMatrixAt(k, n), this.treeTints[b.kind].setXYZ(k, ...b.tint), this.treeBases[b.kind].setXYZW(k, b.x, b.y, b.z, Math.max(.1, b.height * v)))
            })
        }
        for (const d of this.extra) {
            if (d.cut || this.drawsTree && !this.drawsTree(d.x, d.z)) continue;
            const u = xr(d.grown);
            if (u <= .01) continue;
            const f = d.kind === "shade" ? yr[Math.floor(Math.abs(Math.sin(d.x * .513 + d.z * .871) * 43758.5453) % yr.length)] : gr[d.kind],
                m = $t.indexOf(f),
                p = s[m]++;
            if (p >= un) continue;
            a.setFromAxisAngle(c, d.x * .37);
            const w = Mr(f, d.height, d.crown) * u,
                g = this.landPatch.height(d.x, d.z) - .2;
            i.set(w, d.height * u, w), n.compose(r.set(d.x, g, d.z), a, i), this.meshFor(m).setMatrixAt(p, n);
            const y = Da(f, Math.abs(Math.sin(d.x * .731 + d.z * .197)), .5, .3);
            this.treeTints[m].setXYZ(p, y[0], y[1], y[2]), this.treeBases[m].setXYZW(p, d.x, g, d.z, Math.max(.1, d.height * u))
        }
        this.treeMeshes.forEach((d, u) => {
            if (!d) return;
            const f = Math.min(un, s[u]);
            if (d.count = f, d.visible = f > 0, !f) return;
            const m = [
                [d.instanceMatrix, 16],
                [this.treeTints[u], 3],
                [this.treeBases[u], 4]
            ];
            for (const [p, w] of m) p.clearUpdateRanges(), p.addUpdateRange(0, f * w), p.needsUpdate = !0
        }), e ? this.keepTimer = .6 : this.keepTimer > 0 && (this.keepTimer -= t, this.keepTimer <= 0 && this.onKeep()), e && ((h = this.onKeepNow) == null || h.call(this))
    }
    stamp(t, e) {
        const s = this.landPatch,
            n = s.land,
            a = t.tile;
        if (!a && e > 0) return;
        const i = dt / n.size,
            r = t.metres ?? $e,
            c = r / 2,
            l = s.cellAt(t.x - c, t.z - c),
            h = s.cellAt(t.x + c, t.z + c);
        n.setStamp(t.id, e <= 0 ? null : {
            face: s.spec.face,
            x0: Math.max(0, Math.floor((l.i + .5) * i)),
            y0: Math.max(0, Math.floor((l.j + .5) * i)),
            x1: Math.min(dt - 1, Math.ceil((h.i + .5) * i)),
            y1: Math.min(dt - 1, Math.ceil((h.j + .5) * i)),
            value: (d, u) => {
                const [f, m] = s.toBoard((d + .5) / i - .5, (u + .5) / i - .5), p = Ed(a, f - t.x + c, m - t.z + c, r, t.tileN);
                return 1 - (1 - Fd(-3, 6, p)) * e
            }
        }), this.stampUse(t, e), t.stamped = e >= 1 && !!a
    }
    stampUse(t, e) {
        const s = this.use;
        if (!s) return;
        const n = `stead:${t.id}`,
            a = e > 0 && t.tile ? s.shape(n) ?? s.stead(t.x, t.z, t.metres ?? $e, t.tile, t.tileN, pr) : null;
        s.set(n, a, e)
    }
    patchMaterial(t, e, s = Vn) {
        const n = new us({
                roughness: .95,
                transparent: !0,
                depthWrite: !1,
                side: xs,
                polygonOffset: !0,
                polygonOffsetFactor: -2,
                polygonOffsetUnits: -4
            }),
            a = dn("fade", 1),
            i = dn("unroll", 1),
            r = new Kt,
            c = E(r).onObjectUpdate(({
                object: $
            }) => {
                const G = $.userData.house;
                return r.set((G == null ? void 0 : G[0]) ?? 0, (G == null ? void 0 : G[1]) ?? 0)
            }),
            l = vt("plan", "vec2"),
            h = l.div(e),
            d = Gt(t, h).level(F(0)),
            u = d.x,
            f = d.y,
            m = d.z,
            p = le(ge(h.mul(s)), 0, s - 1),
            w = xi(t, ja(wn(p.x), wn(p.y))).w,
            g = ce(Os(l)),
            y = Fn(U(l.div(3.1), 1.7)).mul(.5).add(.5),
            M = Fn(U(l.div(.9), 4.2)).mul(.5).add(.5),
            b = N(U(...ns("#4b6a22")), U(...ns("#6f8530")), y.mul(.7).add(M.mul(.3))),
            A = U(...ns("#33461a"));
        let v = N(b, A, R(-9, 0, u));
        const k = ge(w.sub(1).div(64)),
            z = w.sub(1).sub(k.mul(64)).div(64).mul(Math.PI);
        let S = U(...ns(fr.fallow)),
            I = F(1);
        $a.forEach(($, G) => {
            var J;
            S = et(k.equal(G), U(...ns(fr[$] ?? "#8a9a5a")), S);
            const V = ((J = Jo[$]) == null ? void 0 : J.rows) || 2.5;
            I = et(k.equal(G), F(Math.max(.6, V)), I)
        }), S = S.mul(this.fieldTone);
        const T = pe(l, kt(Ut(z).negate(), aa(z))),
            P = Bt(T.div(I)),
            j = R(0, .25, is(P.sub(.5)).mul(2).oneMinus()).mul(F(1).sub(R(.2, .6, g.div(I)))),
            H = N(S.mul(.62), S.mul(N(.85, 1.08, M)), j.oneMinus().mul(.7).add(.3)),
            L = ce(l.sub(c)),
            C = i.mul(e * .75),
            q = R(C.add(6), C.sub(6), L),
            O = R(.4, -.4, m).mul(et(w.greaterThan(.5), F(1), F(0))).mul(q);
        v = N(v, N(U(...ns("#6b5236")), H, R(-.2, -1.2, m)), O);
        const D = N(U(...ns("#8a6844")), U(...ns("#9c7c58")), M),
            B = R(.35, -.35, f.add(y.sub(.5).mul(.6))).mul(q);
        return v = N(v, D, B), n.colorNode = v, n.opacityNode = B.max(O).mul(R(2, -3, u)).mul(a), n
    }
    patchFieldMaterials(t, e, s = Vn) {
        const n = dn("fade", 1),
            a = dn("unroll", 1),
            i = new Kt,
            r = E(i).onObjectUpdate(({
                object: k
            }) => {
                const z = k.userData.house;
                return i.set((z == null ? void 0 : z[0]) ?? 0, (z == null ? void 0 : z[1]) ?? 0)
            }),
            c = vt("plan", "vec2"),
            l = c.div(e),
            h = Gt(t, l).level(F(0)),
            d = h.x,
            u = h.z,
            f = le(ge(l.mul(s)), 0, s - 1),
            m = xi(t, ja(wn(f.x), wn(f.y))).w,
            p = ge(m.sub(1).div(64));
        let w = U(...ns(mr.fallow)),
            g = U(.5, .3 / Ua, .5);
        $a.forEach((k, z) => {
            var T;
            w = et(p.equal(z), U(...ns(mr[k] ?? "#5d7a3a")), w);
            const S = pr.has(z),
                I = S ? k === "pasture" ? .4 : .3 : ((T = Jo[k]) == null ? void 0 : T.height) ?? 1;
            g = et(p.equal(z), U(k === "fallow" ? .5 : 1, Math.min(1, I / Ua), S ? .5 : 1), g)
        });
        const y = ce(c.sub(r)),
            M = a.mul(e * .75),
            b = R(M.add(6), M.sub(6), y),
            A = R(-.3, -1.1, u).mul(et(m.greaterThan(.5), F(1), F(0))).mul(b).mul(R(2, -3, d)).mul(n),
            v = k => {
                const z = new so({
                    fog: !1,
                    transparent: !0,
                    depthWrite: !1,
                    side: xs
                });
                return z.colorNode = k, z.opacityNode = A, z.toneMapped = !1, z
            };
        return [v(Rs(W(w, U(0)), U(1 / 2.2))), v(g)]
    }
    fieldPatches() {
        const t = [];
        for (const e of this.steads.values()) {
            const s = e.patch;
            if (!e.group.visible || !(s != null && s.visible)) continue;
            let n = s.userData.fields;
            n || (n = this.patchFieldMaterials(s.userData.tile, e.metres ?? $e, e.tileN), s.userData.fields = n), t.push({
                mesh: s,
                colour: n[0],
                stands: n[1]
            })
        }
        return t
    }
    buildingMaterials() {
        const t = e => {
            const s = new us({
                    side: xs,
                    roughness: .85
                }),
                n = dn("age", 1e9),
                a = vt("parts", "vec2"),
                i = F(_t.first).add(a.x.mul(_t.each)),
                r = n.sub(i).div(_t.rise).mul(14),
                c = Nt(vt("normal", "vec3")),
                l = Sd(vt("color", "vec3"), c, vt("position", "vec3"), this.toSun, this.toSun.y);
            s.colorNode = l.albedo.mul(N(.75, 1, l.direct)).mul(1.6), s.aoNode = l.ambient, s.roughnessNode = N(F(.85), F(.35), l.shine.clamp(0, 1));
            const h = U(1, .58, .26).mul(vt("glow", "float").mul(this.night).mul(2.2));
            if (e) {
                const d = R(.6, 0, r.sub(a.y)).mul(R(-.1, .2, r.sub(a.y)));
                s.emissiveNode = h.add(U(1, .7, .4).mul(d.mul(.8))), s.maskNode = r.sub(a.y).add(Kr(Yr.xy).mul(.5)).greaterThan(.25)
            } else s.emissiveNode = h;
            return s
        };
        return {
            material: t(!1),
            growing: t(!0)
        }
    }
    dispose() {
        this.worker.terminate();
        for (const t of [...this.steads.values()]) this.drop(t);
        for (const t of this.treeMeshes) t && (t.geometry.dispose(), t.material.dispose(), t.dispose());
        this.buildingsMaterial.dispose(), this.growingMaterial.dispose(), this.seedMaterial.dispose(), this.sphere.dispose()
    }
}

function Pd(o) {
    const t = Vs + 1,
        e = o.plan.size,
        s = (n, a) => {
            const i = Math.min(t - 1.001, Math.max(0, n / e * Vs)),
                r = Math.min(t - 1.001, Math.max(0, a / e * Vs)),
                c = Math.floor(i),
                l = Math.floor(r),
                h = i - c,
                d = r - l,
                u = o.heights,
                f = u[l * t + c] * (1 - h) + u[l * t + c + 1] * h,
                m = u[(l + 1) * t + c] * (1 - h) + u[(l + 1) * t + c + 1] * h;
            return f * (1 - d) + m * d
        };
    return vc(o.plan, s, 0)
}

function br(o) {
    const t = Math.min(1, Math.max(0, o));
    return t * t * (3 - 2 * t)
}

function xr(o) {
    return o <= 0 ? 0 : o >= 1 ? 1 : 1 - Math.cos(o * Math.PI * 1.5) * Math.exp(-o * 4.5)
}

function Fd(o, t, e) {
    const s = Math.min(1, Math.max(0, (e - o) / (t - o)));
    return s * s * (3 - 2 * s)
}

function Ed(o, t, e, s, n = Vn) {
    const a = p => Math.min(n - 1.001, Math.max(0, p / s * n - .5)),
        i = a(t),
        r = a(e),
        c = Math.floor(i),
        l = Math.floor(r),
        h = i - c,
        d = r - l,
        u = (p, w) => o[(w * n + p) * 4],
        f = u(c, l) + (u(c + 1, l) - u(c, l)) * h,
        m = u(c, l + 1) + (u(c + 1, l + 1) - u(c, l + 1)) * h;
    return f + (m - f) * d
}

function dn(o, t) {
    return E(0, "float").onObjectUpdate(({
        object: e
    }) => e.userData[o] ?? t)
}

function kr(o) {
    return Math.min(3, .6 + o * .12)
}
const jd = () => new Worker(new URL("./steads.worker-BNFU3XYK.js", import.meta.url), {
        type: "module"
    }),
    Ac = {
        front: 15,
        setback: 4,
        square: 24,
        squareFrom: 1.8,
        stallsFrom: 2.1,
        sideFrom: 2.6,
        sideEvery: 7,
        sideLongest: 170,
        sideShortest: 30,
        laneShortest: 70,
        sideGrade: .16,
        sideFade: .8,
        sideSquare: .6,
        sideApart: 45,
        thresholdLow: .35,
        thresholdSpread: 2.4,
        green: 22,
        market: 30,
        stallsMost: 9,
        core: .3,
        edge: .5,
        shops: .5,
        terraces: .35,
        workshops: .45,
        gardens: .5,
        yardTrees: .55
    };

function Pt(...o) {
    let t = 2166136261;
    for (const e of o) t = Math.imul(t ^ (e | 0), 16777619), t ^= t >>> 15, t = Math.imul(t, 739982445), t ^= t >>> 12;
    return t >>> 0
}
const Rt = o => (o & 16777215) / 16777215;

function Hd(o) {
    let t = 2166136261;
    for (let e = 0; e < o.length; e++) t = Math.imul(t ^ o.charCodeAt(e), 16777619);
    return t >>> 0 & 2147483647
}
const ka = o => o.name ? Hd(o.name) : o.id,
    Rd = o => o.name ?? String(o.id);

function vr(o, t) {
    const e = [];
    let s = t / 2,
        n = 0;
    for (let a = 1; a < o.length; a++) {
        const [i, r] = o[a - 1], [c, l] = o[a], h = Math.hypot(c - i, l - r);
        if (h < 1e-6) continue;
        const d = [(c - i) / h, (l - r) / h];
        let u = s;
        for (; u <= h;) e.push({
            at: [i + d[0] * u, r + d[1] * u],
            dir: d,
            s: n + u
        }), u += t;
        s = u - h, n += h
    }
    return e
}

function Ks(o, t, e) {
    const s = e[0] - t[0],
        n = e[1] - t[1],
        a = s * s + n * n,
        i = a > 0 ? Math.max(0, Math.min(1, ((o[0] - t[0]) * s + (o[1] - t[1]) * n) / a)) : 0;
    return Math.hypot(t[0] + s * i - o[0], t[1] + n * i - o[1])
}

function Qo(o) {
    let t = 1 / 0,
        e = 1 / 0,
        s = -1 / 0,
        n = -1 / 0;
    for (const [i, r] of o.points) t = Math.min(t, i), e = Math.min(e, r), s = Math.max(s, i), n = Math.max(n, r);
    const a = o.half;
    return [t - a, e - a, s + a, n + a]
}

function Sn(o, t, e, s = 1 / 0) {
    let n = {
        at: t.points[0],
        dir: [1, 0],
        d: 1 / 0
    };
    if (e && (o[0] < e[0] - s || o[1] < e[1] - s || o[0] > e[2] + s || o[1] > e[3] + s)) return n;
    for (let a = 1; a < t.points.length; a++) {
        const i = t.points[a - 1],
            r = t.points[a],
            c = r[0] - i[0],
            l = r[1] - i[1],
            h = c * c + l * l;
        if (h < 1e-9) continue;
        const d = Math.max(0, Math.min(1, ((o[0] - i[0]) * c + (o[1] - i[1]) * l) / h)),
            u = [i[0] + c * d, i[1] + l * d],
            f = Math.hypot(u[0] - o[0], u[1] - o[1]);
        if (f < n.d) {
            const m = Math.sqrt(h);
            n = {
                at: u,
                dir: [c / m, l / m],
                d: f
            }
        }
    }
    return n
}

function Mn(o, t, e, s) {
    const n = Math.cos(t),
        a = Math.sin(t),
        i = (r, c) => [o[0] + c * n - r * a, o[1] + c * a + r * n];
    return [i(-e / 2, -s / 2), i(-e / 2, s / 2), i(e / 2, s / 2), i(e / 2, -s / 2)]
}

function js(o) {
    var r, c, l, h;
    const t = ((r = o.veranda) == null ? void 0 : r.depth) ?? 0,
        e = Math.min(.6, o.roof.overhang),
        s = o.width + ((c = o.veranda) != null && c.wrap ? t * 2 : 0) + e * 2,
        n = o.depth + t * ((l = o.veranda) != null && l.wrap ? 2 : 1) + e * 2,
        a = (h = o.veranda) != null && h.wrap ? 0 : t / 2,
        i = [o.at[0] + Math.cos(o.angle) * a, o.at[1] + Math.sin(o.angle) * a];
    return Mn(i, o.angle, s, n)
}

function bn(o, t) {
    for (const e of [o, t])
        for (let s = 0; s < e.length; s++) {
            const n = e[s],
                a = e[(s + 1) % e.length],
                i = a[1] - n[1],
                r = n[0] - a[0];
            let c = 1 / 0,
                l = -1 / 0;
            for (const [u, f] of o) {
                const m = u * i + f * r;
                c = Math.min(c, m), l = Math.max(l, m)
            }
            let h = 1 / 0,
                d = -1 / 0;
            for (const [u, f] of t) {
                const m = u * i + f * r;
                h = Math.min(h, m), d = Math.max(d, m)
            }
            if (l <= h || d <= c) return !1
        }
    return !0
}

function Od(o, t, e, s) {
    const n = (a, i, r) => (i[0] - a[0]) * (r[1] - a[1]) - (i[1] - a[1]) * (r[0] - a[0]);
    return n(o, t, e) * n(o, t, s) < 0 && n(e, s, o) * n(e, s, t) < 0 ? 0 : Math.min(Ks(o, e, s), Ks(t, e, s), Ks(e, o, t), Ks(s, o, t))
}

function ta(o, t) {
    let e = 0;
    for (let s = 0; s < t.length; s++) {
        const n = t[s],
            a = t[(s + 1) % t.length],
            i = (a[0] - n[0]) * (o[1] - n[1]) - (a[1] - n[1]) * (o[0] - n[0]);
        if (i !== 0) {
            if (e === 0) e = Math.sign(i);
            else if (Math.sign(i) !== e) return !1
        }
    }
    return !0
}
class Sc {
    constructor(t) {
        x(this, "cell", 32);
        x(this, "cells", new Map);
        x(this, "ends");
        x(this, "of");
        x(this, "seen");
        x(this, "query", 0);
        x(this, "streets");
        x(this, "most", 0);
        x(this, "a", [0, 0]);
        x(this, "b", [0, 0]);
        this.streets = t;
        let e = 0;
        for (const n of t) e += Math.max(0, n.points.length - 1);
        this.ends = new Float64Array(e * 4), this.of = new Int32Array(e), this.seen = new Int32Array(e);
        let s = 0;
        t.forEach((n, a) => {
            this.most = Math.max(this.most, n.half);
            const i = n.points;
            for (let r = 1; r < i.length; r++) {
                const [c, l] = i[r - 1], [h, d] = i[r];
                this.ends.set([c, l, h, d], s * 4), this.of[s] = a;
                const u = Math.floor(Math.min(c, h) / this.cell),
                    f = Math.floor(Math.max(c, h) / this.cell),
                    m = Math.floor(Math.min(l, d) / this.cell),
                    p = Math.floor(Math.max(l, d) / this.cell);
                for (let w = m; w <= p; w++)
                    for (let g = u; g <= f; g++) {
                        const y = this.key(g, w),
                            M = this.cells.get(y);
                        M ? M.push(s) : this.cells.set(y, [s])
                    }
                s++
            }
        })
    }
    key(t, e) {
        return (t + 32768) * 65536 + (e + 32768)
    }
    each(t, e, s, n, a) {
        const i = this.cell,
            r = ++this.query,
            c = this.ends;
        for (let l = Math.floor(e / i); l <= Math.floor(n / i); l++)
            for (let h = Math.floor(t / i); h <= Math.floor(s / i); h++) {
                const d = this.cells.get(this.key(h, l));
                if (d)
                    for (const u of d) {
                        if (this.seen[u] === r) continue;
                        this.seen[u] = r;
                        const f = u * 4;
                        Math.max(c[f], c[f + 2]) < t || Math.min(c[f], c[f + 2]) > s || Math.max(c[f + 1], c[f + 3]) < e || Math.min(c[f + 1], c[f + 3]) > n || a(u)
                    }
            }
    }
    seg(t) {
        const e = this.ends,
            s = t * 4;
        this.a[0] = e[s], this.a[1] = e[s + 1], this.b[0] = e[s + 2], this.b[1] = e[s + 3]
    }
    edge(t, e, s = -1) {
        let n = 1 / 0;
        const a = e + this.most;
        return this.each(t[0] - a, t[1] - a, t[0] + a, t[1] + a, i => {
            const r = this.of[i];
            if (r === s) return;
            this.seg(i);
            const c = Ks(t, this.a, this.b) - this.streets[r].half;
            c < n && (n = c)
        }), n
    }
    clear(t, e) {
        const [s, n, a, i] = Ga(t), r = e + this.most;
        let c = 1 / 0;
        return this.each(s - r, n - r, a + r, i + r, l => {
            const h = this.streets[this.of[l]].half;
            if (this.seg(l), ta(this.a, t) || ta(this.b, t)) {
                c = Math.min(c, -h);
                return
            }
            for (let d = 0; d < t.length; d++) {
                const u = Od(this.a, this.b, t[d], t[(d + 1) % t.length]) - h;
                u < c && (c = u)
            }
        }), c
    }
}
class Ld {
    constructor() {
        x(this, "cell", 24);
        x(this, "cells", new Map);
        x(this, "polys", []);
        x(this, "boxes", [])
    }
    add(t) {
        const e = Ga(t),
            s = this.polys.length;
        this.polys.push(t), this.boxes.push(e), this.cellsOf(e, n => {
            const a = this.cells.get(n);
            a ? a.push(s) : this.cells.set(n, [s])
        })
    }
    hits(t) {
        const e = Ga(t);
        let s = !1;
        return this.cellsOf(e, n => {
            if (!s)
                for (const a of this.cells.get(n) ?? []) {
                    const i = this.boxes[a];
                    if (!(i[2] <= e[0] || i[0] >= e[2] || i[3] <= e[1] || i[1] >= e[3]) && bn(t, this.polys[a])) {
                        s = !0;
                        return
                    }
                }
        }), s
    }
    cellsOf(t, e) {
        const s = this.cell;
        for (let n = Math.floor(t[1] / s); n <= Math.floor(t[3] / s); n++)
            for (let a = Math.floor(t[0] / s); a <= Math.floor(t[2] / s); a++) e((a + 32768) * 65536 + (n + 32768))
    }
}

function Ga(o) {
    let t = 1 / 0,
        e = 1 / 0,
        s = -1 / 0,
        n = -1 / 0;
    for (const [a, i] of o) t = Math.min(t, a), e = Math.min(e, i), s = Math.max(s, a), n = Math.max(n, i);
    return [t, e, s, n]
}

function Nd(o, t) {
    return o < 1.5 ? t < .6 ? "house" : t < .78 ? "verandaHouse" : t < .88 ? "granary" : t < .97 ? "cookhouse" : "shrine" : o < 2.4 ? t < .4 ? "house" : t < .62 ? "verandaHouse" : t < .82 ? "store" : t < .9 ? "cookhouse" : t < .96 ? "shelter" : "longhouse" : t < .36 ? "store" : t < .66 ? "verandaHouse" : t < .88 ? "house" : t < .95 ? "longhouse" : "mill"
}

function Cd(o) {
    switch (o) {
        case "store":
            return "shop";
        case "cookhouse":
        case "shelter":
            return "work";
        case "granary":
            return "store";
        case "mill":
            return "mill";
        case "shrine":
            return "civic";
        default:
            return "home"
    }
}

function Bd(o, t) {
    return o ? t < .34 ? "house" : t < .74 ? "verandaHouse" : t < .9 ? "stiltHouse" : "longhouse" : t < .46 ? "house" : t < .68 ? "verandaHouse" : t < .86 ? "stiltHouse" : "longhouse"
}
const Ar = ["pressShed", "smokehouse", "dryingPatio", "kiln", "pressShed"];

function qd(o, t, e, s, n) {
    const a = t.kind === "town";
    if (e < o.core) return s < o.shops ? "shop" : a && s < o.shops + (1 - o.shops) * o.terraces * 1.4 ? "terrace" : s > .94 ? "work" : "home";
    if (e < o.edge) return a ? s < o.terraces * .45 ? "terrace" : s < o.terraces * .45 + o.shops * .3 ? "shop" : s > 1 - o.workshops * .2 ? "work" : "home" : s < o.shops * .12 ? "shop" : s > 1 - o.workshops * .15 ? "work" : s > 1 - o.workshops * .25 ? "store" : "home";
    if (n && a && s < .5) return "mill";
    const i = o.workshops * (a ? 1 : .4);
    return s < i * .55 ? "work" : s < i ? "store" : "home"
}

function Gs(o, t, e, s, n, a, i, r) {
    const c = Qe[o].design(t);
    c.plan !== "rect" && (c.plan = "rect");
    const l = n - 2.5;
    if (c.width > l) {
        const u = l / c.width;
        c.width *= u, c.depth = Math.max(3, c.depth * Math.max(u, .8))
    }
    i > 1.6 && c.roof.cover === "thatch" && t.next() < (i - 1.4) * .45 && (c.roof = {
        ...c.roof,
        cover: "tin",
        form: c.roof.form === "cone" ? "hip" : c.roof.form
    }), c.roof.form === "cone" && (c.roof = {
        ...c.roof,
        form: "hip"
    });
    const h = c.base.kind === "stilts" ? c.base : {
            kind: "ground",
            height: 0
        },
        d = h.kind === "stilts" ? a + h.height : a + .2;
    return {
        ...c,
        base: h,
        id: r,
        at: e,
        angle: s,
        floor: d
    }
}

function _a(o, t) {
    return o.floor = o.base.kind === "stilts" ? t + o.base.height : t + .2, o
}

function Dd(o, t, e, s) {
    return {
        ...Qe.store.design(o),
        id: s,
        width: Math.min(t - 2.5, o.range(7, 11.5)),
        depth: o.range(5.5, 7.5),
        wall: o.range(2.6, 3.1),
        walls: o.next() < .7 ? "plank" : "clay",
        roof: {
            form: o.next() < .55 ? "gable" : "hip",
            cover: e || o.next() < .5 ? "tin" : "thatch",
            rise: o.range(1.2, 1.7),
            overhang: .5
        },
        veranda: {
            depth: o.range(1.6, 2.2),
            wrap: !1
        },
        lantern: !0,
        features: ["shutters"],
        base: {
            kind: "ground",
            height: 0
        }
    }
}

function Ud(o, t, e) {
    return {
        ...Qe.verandaHouse.design(o),
        id: e,
        role: "accent",
        width: t - 3,
        depth: o.range(8, 9.5),
        wall: 3,
        roof: {
            form: "hip",
            cover: "tin",
            rise: 2.3,
            overhang: .6
        },
        veranda: {
            depth: 2.2,
            wrap: !1
        },
        smoke: !0,
        lantern: !0,
        features: ["steps", "shutters"]
    }
}

function $d(o, t, e) {
    return {
        ...Qe.store.design(o),
        id: e,
        width: t - 2.5,
        depth: o.range(8, 10),
        wall: o.range(3, 3.6),
        walls: "plank",
        roof: {
            form: "gable",
            cover: "tin",
            rise: 1.8,
            overhang: .5
        },
        veranda: {
            depth: 0,
            wrap: !1
        },
        base: {
            kind: "ground",
            height: 0
        }
    }
}

function Gd(o, t, e, s) {
    return {
        ...Qe.house.design(o),
        id: s,
        width: t,
        depth: e,
        wall: o.range(2.6, 3),
        walls: o.next() < .5 ? "clay" : "plank",
        roof: {
            form: "gable",
            cover: o.next() < .75 ? "tin" : "thatch",
            rise: o.range(1.6, 2.2),
            overhang: .3
        },
        veranda: {
            depth: o.next() < .5 ? 1.2 : 0,
            wrap: !1
        },
        base: {
            kind: "ground",
            height: 0
        },
        lantern: o.next() < .5
    }
}
const Kn = (o, t, e, s) => _a({
        ...o,
        at: t,
        angle: e,
        floor: 0
    }, s),
    Sr = ["banana", "papaya", "citrus", "mango", "banana", "coconut"],
    _d = o => {
        var t, e;
        return o.depth / 2 + (((t = o.veranda) == null ? void 0 : t.depth) ?? 0) * ((e = o.veranda) != null && e.wrap, 1) + Math.min(.6, o.roof.overhang)
    };

function fn(o, t, e, s, n, a) {
    for (const [i, r] of s) {
        const c = [t[0] + Math.cos(i) * r, t[1] + Math.sin(i) * r],
            l = Kn(n, c, i + Math.PI, o.height(c[0], c[1])),
            h = js(l);
        if (!h.some(([d, u]) => Math.hypot(d - t[0], u - t[1]) > e + 4) && o.free(c[0], c[1]) && !(o.index.clear(h, 3) < 1.5) && !a.some(d => bn(h, d))) return a.push(h), l
    }
    return null
}
const We = (o, t, e, s) => ({
    kind: o,
    at: t,
    angle: e,
    size: s,
    afloat: !1,
    shows: "yard"
});

function Wd(o, t, e, s, n) {
    const a = s.kind === "town",
        i = a ? t.market : t.green,
        r = `${a?"mk":"gr"}${Math.round(s.at[0])},${Math.round(s.at[1])}`,
        c = new Rn(Pt(e, Math.round(s.at[0]), Math.round(s.at[1]), 7));
    let l = 0,
        h = 1 / 0;
    for (const k of n) {
        const z = Sn(s.at, k);
        z.d < h && (h = z.d, l = Math.atan2(z.dir[1], z.dir[0]))
    }
    const d = Math.floor(c.next() * 4),
        u = k => l + Math.PI / 4 + (d + k) % 4 * (Math.PI / 2),
        f = (k, z) => [0, 1, 2, 3].map(S => [u(k + S), z]),
        m = k => i - _d(k) - 1,
        p = [],
        w = [],
        g = [],
        y = [],
        M = [],
        b = k => (k && w.push(k), k);
    if (a) {
        const k = {
            ...Qe.longhouse.design(c.fork("hall")),
            id: `${r}hall`,
            role: "accent",
            width: c.range(12, 14),
            depth: c.range(7.5, 8.5),
            wall: 3.2,
            walls: "clay",
            base: {
                kind: "ground",
                height: 0
            },
            roof: {
                form: "hip",
                cover: "tin",
                rise: 2.8,
                overhang: .7
            },
            veranda: {
                depth: 1.8,
                wrap: !1
            },
            lantern: !0,
            features: ["steps", "shutters"]
        };
        b(fn(o, s.at, i, f(0, m(k)), k, p));
        const z = c.range(8, 9.5),
            S = {
                ...Qe.roundhouse.design(c.fork("temple")),
                id: `${r}temple`,
                role: "accent",
                plan: "round",
                width: z,
                depth: z,
                wall: 3,
                walls: "clay",
                base: {
                    kind: "ground",
                    height: 0
                },
                roof: {
                    form: "cone",
                    cover: c.next() < .5 ? "plank" : "thatch",
                    rise: z * .7,
                    overhang: .9
                },
                veranda: {
                    depth: 0,
                    wrap: !1
                },
                smoke: !1,
                lantern: !0
            };
        b(fn(o, s.at, i, f(2, m(S)), S, p))
    } else {
        const k = {
            ...Qe.longhouse.design(c.fork("meeting")),
            id: `${r}meeting`,
            role: "accent",
            width: c.range(10, 11.5),
            depth: c.range(5.8, 6.6),
            wall: 2.6,
            walls: "open",
            base: {
                kind: "ground",
                height: 0
            },
            roof: {
                form: "gable",
                cover: "thatch",
                rise: 3.4,
                overhang: .9
            },
            veranda: {
                depth: 0,
                wrap: !1
            },
            lantern: !0,
            features: []
        };
        b(fn(o, s.at, i, f(0, m(k)), k, p))
    }
    const A = b(fn(o, s.at, i, [...f(1, i * .36), ...f(1, i * .55)], {
        ...Qe.kiln.design(c.fork("well")),
        id: `${r}well`,
        role: "accent",
        plan: "round",
        width: 2,
        depth: 2,
        wall: .85,
        walls: "clay",
        roof: {
            form: "none",
            cover: "plank",
            rise: 0,
            overhang: 0
        },
        smoke: !1,
        shows: "clearing"
    }, p));
    if (A) {
        const k = [A.at[0] + Math.cos(A.angle + Math.PI / 2) * 1.8, A.at[1] + Math.sin(A.angle + Math.PI / 2) * 1.8];
        y.push(We("waterJar", k, 0, [.6, .6, .8]))
    }
    for (const [k, z] of [...f(3, i * .45), ...f(3, i * .3)]) {
        const S = [s.at[0] + Math.cos(k) * z, s.at[1] + Math.sin(k) * z];
        if (!(o.index.edge(S, 6) < 3.5 || !o.free(S[0], S[1])) && !p.some(I => ta(S, I))) {
            M.push({
                kind: "shade",
                at: S,
                height: c.range(16, 22),
                crown: c.range(6, 8),
                shows: "clearing"
            }), p.push(Mn(S, 0, 2.5, 2.5)), b(fn(o, s.at, i, [
                [k + .35, z + 3],
                [k - .35, z + 3],
                [k, z + 4]
            ], {
                ...Qe.shrine.design(c.fork("shrine")),
                id: `${r}shrine`
            }, p));
            break
        }
    }
    if (a) {
        const k = Math.max(0, Math.round(t.stallsMost)),
            z = [];
        for (let S = 0; S < 4; S++)
            for (const I of [.42, .7])
                for (const T of [-.3, 0, .3]) z.push([u(S) + T / I, i * I]);
        for (let S = 0; S < z.length && g.length < k; S++) {
            const I = Qe.shelter.design(c.fork(`stall${S}`)),
                T = fn(o, s.at, i, [z[S]], {
                    ...I,
                    id: `${r}s${S}`,
                    width: c.range(3.6, 4.6),
                    depth: c.range(2.6, 3.2),
                    roof: {
                        ...I.roof,
                        overhang: .3
                    }
                }, p);
            T && g.push(T)
        }
    }
    const v = a ? 8 : 6;
    for (let k = 0; k < v; k++) {
        const z = u(0) + (k + .5) / v * Math.PI * 2,
            S = i * .86,
            I = [s.at[0] + Math.cos(z) * S, s.at[1] + Math.sin(z) * S];
        o.index.edge(I, 4) < 1.5 || p.some(T => ta(I, T)) || y.push(k % 2 ? We("bench", I, z + Math.PI / 2, [2, .5, .5]) : We("lantern", I, 0, [.3, .3, 2.4]))
    }
    return {
        key: r,
        kind: a ? "market" : "green",
        at: s.at,
        radius: i,
        trees: M,
        stalls: g,
        marks: w,
        props: y
    }
}

function Vd(o, t, e, s, n) {
    const a = `sq${Math.round(s[0])},${Math.round(s[1])}`,
        i = new Rn(Pt(e, Math.round(s[0]), Math.round(s[1]))),
        r = t.square * (n > 2.5 ? 1.15 : 1),
        c = [{
            kind: "shade",
            at: [s[0] + i.range(-3, 3), s[1] + i.range(-3, 3)],
            height: i.range(16, 22),
            crown: i.range(6, 8),
            shows: "clearing"
        }],
        l = [];
    if (n > t.stallsFrom) {
        const d = n > 2.6 ? 6 : 4;
        for (let u = 0; u < d; u++) {
            const f = u / d * Math.PI * 2 + i.range(-.2, .2),
                m = r * .62,
                p = [s[0] + Math.cos(f) * m, s[1] + Math.sin(f) * m],
                w = Gs("shelter", i.fork(`stall${u}`), p, f + Math.PI, 7, o.height(p[0], p[1]), n, `${a}s${u}`);
            o.free(p[0], p[1]) && (o.index.clear(js(w), 3) < 1.5 || l.push(w))
        }
    }
    const h = [We("rainTank", [s[0] + 5, s[1] - 4], 0, [1.4, 1.4, 1.8]), We("bench", [s[0] - 4, s[1] + 3], .6, [2, .5, .5]), We("lantern", [s[0] + 2, s[1] + 6], 0, [.3, .3, 2.2])].filter(d => o.index.edge(d.at, 4) > 1);
    return {
        key: a,
        kind: "junction",
        at: s,
        radius: r,
        trees: c,
        stalls: l,
        marks: [],
        props: h
    }
}

function zr(o) {
    const {
        seed: t,
        streets: e,
        junctions: s,
        density: n,
        height: a,
        free: i
    } = o, r = o.lie ?? a, c = o.water ?? (() => !1), l = o.within ?? (() => !0), h = (o.places ?? []).filter(P => l(P.at[0], P.at[1])), d = {
        ...Ac,
        ...o.options
    }, u = d.front, f = d.setback, m = new Sc(e), p = e.map(Qo), w = {
        index: m,
        free: i,
        height: a
    }, g = [], y = [], M = [];
    for (const P of h) y.push(Wd(w, d, t, P, e));
    for (const P of s) {
        if (!l(P[0], P[1])) continue;
        const j = n(P[0], P[1]);
        j < d.squareFrom || y.some(H => Math.hypot(P[0] - H.at[0], P[1] - H.at[1]) < H.radius + (H.kind === "junction" ? 12 : 60)) || y.push(Vd(w, d, t, P, j))
    }
    const b = (P, j) => y.some(H => Math.hypot(P[0] - H.at[0], P[1] - H.at[1]) < H.radius + j),
        A = 4,
        v = [],
        k = [],
        z = e.filter(P => {
            var j;
            return P.side && !((j = P.name) != null && j.startsWith("ss"))
        });
    for (const P of e) {
        if (P.side) continue;
        vr(P.points, u).forEach(({
            at: H,
            dir: L
        }, C) => {
            const q = C + (P.first ?? 0);
            if (q % d.sideEvery === Math.floor(d.sideEvery / 2))
                for (const O of [-1, 1]) {
                    const D = `ss${ka(P)}.${q}.${O}`,
                        B = Pt(t, ka(P), q, O, 3);
                    if (Rt(B) > .6 || !l(H[0], H[1]) || n(H[0], H[1]) < d.sideFrom) continue;
                    const $ = [-L[1] * O, L[0] * O],
                        G = [H[0] + $[0] * P.half, H[1] + $[1] * P.half],
                        V = [];
                    e.forEach((ot, lt) => {
                        ot.id !== P.id && ot.name !== D && V.push({
                            s: ot,
                            box: p[lt]
                        })
                    }), v.forEach((ot, lt) => V.push({
                        s: ot,
                        box: k[lt]
                    }));
                    let J = G,
                        Q = !1,
                        Y = !1,
                        ct = r(G[0], G[1]);
                    for (let ot = A; ot <= d.sideLongest; ot += A) {
                        const lt = [G[0] + $[0] * ot, G[1] + $[1] * ot];
                        let xt = null;
                        for (const {
                                s: Ht,
                                box: gt
                            }
                            of V) {
                            const he = Sn(lt, Ht, gt, 1);
                            if (he.d < Ht.half + 1) {
                                xt = he;
                                break
                            }
                        }
                        if (xt) {
                            Y = Math.abs($[0] * xt.dir[0] + $[1] * xt.dir[1]) > d.sideSquare, J = xt.at, Q = !0;
                            break
                        }
                        const pt = r(lt[0], lt[1]);
                        if (!i(lt[0], lt[1]) || b(lt, 6) || n(lt[0], lt[1]) < d.sideFrom - d.sideFade || Math.abs(pt - ct) / A > d.sideGrade) break;
                        ct = pt, J = lt
                    }
                    if (Y || Math.hypot(J[0] - G[0], J[1] - G[1]) < (Q ? d.sideShortest : d.laneShortest)) continue;
                    const Z = [(G[0] + J[0]) / 2, (G[1] + J[1]) / 2];
                    if (M.some(ot => Ks(Z, ot.from, ot.to) < d.sideApart * (Q && ot.joins ? .7 : 1)) || z.some(ot => Sn(Z, ot).d < d.sideApart * .8 - ot.half)) continue;
                    M.push({
                        key: D,
                        from: G,
                        to: J,
                        joins: Q
                    });
                    const mt = {
                        id: -1 - v.length,
                        points: [G, J],
                        half: P.half * .8,
                        side: !0,
                        name: D
                    };
                    v.push(mt), k.push(Qo(mt))
                }
        })
    }
    if (o.sidesOnly) return {
        lots: [],
        squares: y,
        sideStreets: M
    };
    const S = [];
    e.forEach((P, j) => {
        const H = ka(P);
        vr(P.points, u).forEach(({
            at: L,
            dir: C
        }, q) => {
            const O = q + (P.first ?? 0);
            if (l(L[0], L[1]))
                for (const D of [-1, 1]) {
                    const B = Pt(t, H, O, D),
                        $ = d.thresholdLow + Rt(B) * d.thresholdSpread,
                        G = n(L[0], L[1]);
                    if (G < $) continue;
                    const V = [-C[1] * D, C[0] * D];
                    let J = null,
                        Q = 1 / 0;
                    for (const Z of h) {
                        const mt = Math.hypot(L[0] - Z.at[0], L[1] - Z.at[1]) / Z.reach;
                        mt < 1 && mt < Q && (Q = mt, J = Z)
                    }
                    const Y = Rt(Pt(B, 1));
                    let ct, it = null;
                    if (J) {
                        const Z = [L[0] + V[0] * (P.half + f + 22), L[1] + V[1] * (P.half + f + 22)];
                        ct = qd(d, J, Q, Y, c(Z[0], Z[1]))
                    } else it = Nd(G, Y), ct = Cd(it);
                    S.push({
                        street: P,
                        s: j,
                        k: O,
                        side: D,
                        at: L,
                        dir: C,
                        n: V,
                        h: B,
                        threshold: $,
                        d: G,
                        place: J,
                        use: ct,
                        kind: it
                    })
                }
        })
    });
    for (const P of h) {
        if (P.kind !== "town") continue;
        let j = null,
            H = 1 / 0;
        for (const L of S) {
            if (L.place !== P || L.use !== "shop") continue;
            const C = L.street.half + f + 4.5,
                q = [L.at[0] + L.n[0] * C, L.at[1] + L.n[1] * C];
            if (b(q, 8)) continue;
            const O = Math.hypot(L.at[0] - P.at[0], L.at[1] - P.at[1]);
            O < H && (H = O, j = L)
        }
        j && (j.use = "inn")
    }
    const I = new Ld;
    for (const P of S) {
        const j = T(P);
        j && g.push(j)
    }

    function T(P) {
        var Ce, Ts;
        const {
            street: j,
            s: H,
            k: L,
            side: C,
            at: q,
            dir: O,
            n: D,
            h: B,
            d: $,
            place: G,
            use: V
        } = P, J = (G == null ? void 0 : G.kind) === "town" || !G && $ > 2.4, Q = `l${Rd(j)}.${L}.${C}`, Y = new Rn(B), ct = 9, it = [q[0] + D[0] * (j.half + f + ct / 2), q[1] + D[1] * (j.half + f + ct / 2)];
        if (!i(it[0], it[1]) || b(it, 4) || M.some(X => Ks(it, X.from, X.to) < 9) || m.edge(it, f + 2, H) < f + 2) return null;
        const Z = Math.atan2(-D[1], -D[0]),
            mt = [O[0], O[1]],
            ot = V === "shop" || V === "inn" ? Math.min(f, 1.5) : V === "terrace" ? Math.min(f, 2) : V === "work" || V === "store" ? f + 1 : f,
            lt = X => a(X[0], X[1]),
            xt = j.half + ot,
            pt = (X, It = 0) => [q[0] + D[0] * X + mt[0] * It, q[1] + D[1] * X + mt[1] * It],
            Ht = [];
        let gt;
        switch (V) {
            case "shop": {
                const X = Dd(Y.fork("shop"), u, J, Q);
                gt = Kn(X, pt(xt + X.depth / 2 + X.veranda.depth), Z, 0);
                break
            }
            case "inn": {
                const X = Ud(Y.fork("inn"), u, Q);
                gt = Kn(X, pt(xt + X.depth / 2 + X.veranda.depth), Z, 0);
                break
            }
            case "terrace": {
                const X = u >= 13 ? Rt(Pt(B, 12)) < .55 ? 2 : 3 : 2,
                    It = (u - 1.2) / X,
                    St = Y.range(6.5, 8.5);
                for (let Ct = 0; Ct < X; Ct++) {
                    const Be = Gd(Y.fork(`row${Ct}`), It - .7, St, `${Q}r${Ct}`),
                        ss = (Ct - (X - 1) / 2) * It;
                    Ht.push(Kn(Be, pt(xt + St / 2 + Be.veranda.depth, ss), Z, 0))
                }
                gt = Ht.shift(), gt.id = Q;
                break
            }
            case "store": {
                if (Rt(Pt(B, 13)) < .55) {
                    const X = $d(Y.fork("warehouse"), u, Q);
                    gt = Kn(X, pt(xt + X.depth / 2), Z, 0)
                } else {
                    gt = Gs("granary", Y.fork("g0"), it, Z, u, 0, $, Q), gt.at = pt(xt + gt.depth / 2, -3.2);
                    const X = Gs("granary", Y.fork("g1"), it, Z, u, 0, $, `${Q}g`);
                    X.at = pt(xt + X.depth / 2, 3.2), Ht.push(X)
                }
                break
            }
            case "mill": {
                gt = Gs("mill", Y.fork("mill"), it, Z, u, 0, $, Q), gt.at = pt(xt + gt.depth / 2);
                break
            }
            case "work": {
                const X = P.kind ?? Ar[Math.floor(Rt(Pt(B, 14)) * Ar.length)];
                gt = Gs(X, Y.fork("work"), it, Z, u, 0, $, Q), gt.at = pt(xt + gt.depth / 2 + (((Ce = gt.veranda) == null ? void 0 : Ce.depth) ?? 0), -1.5);
                break
            }
            default: {
                const X = P.kind ?? Bd(J, Rt(Pt(B, 15)));
                gt = Gs(X, Y, it, Z, u, 0, $, Q), gt.at = pt(xt + gt.depth / 2 + (((Ts = gt.veranda) == null ? void 0 : Ts.depth) ?? 0));
                break
            }
        }
        Ht.unshift(gt);
        for (const X of Ht) {
            if (_a(X, lt(X.at)), !i(X.at[0], X.at[1])) return null;
            const It = js(X);
            if (m.clear(It, 2) < .8 || I.hits(It)) return null
        }
        const he = X => Math.abs((X.at[0] - q[0]) * D[0] + (X.at[1] - q[1]) * D[1]) + X.depth / 2,
            fs = Math.max(...Ht.map(he)),
            Fe = V === "home" || V === "terrace",
            ue = fs + 2,
            be = Rt(Pt(B, 20)) < .5 ? -1 : 1;
        let ee = null;
        if (Fe && Rt(Pt(B, 16)) < d.gardens) {
            const X = u * (V === "terrace" ? .72 : .5),
                It = Y.range(6, 9),
                St = {
                    at: pt(ue + It / 2, -be * (u / 2 - X / 2 - 1)),
                    angle: Z,
                    width: X,
                    depth: It
                },
                Ct = Mn(St.at, Z, X + 1, It + 1);
            i(St.at[0], St.at[1]) && m.clear(Ct, 2) > 1 && !I.hits(Ct) && (ee = St)
        }
        const de = [],
            Oe = [];
        Fe ? (Rt(Pt(B, 17)) < .3 && Oe.push("granary"), Rt(Pt(B, 18)) < .22 && Oe.push("cookhouse"), Rt(Pt(B, 19)) < .15 && Oe.push("coop")) : (V === "work" || V === "mill") && Oe.push("store");
        let ut = ue;
        for (const [X, It] of Oe.slice(0, 2).entries()) {
            const St = Gs(It, Y.fork(`out${X}`), it, Z, u, 0, $, `${Q}o${X}`),
                Ct = X === 1 && !ee,
                Be = (Ct ? -be : be) * (u / 2 - St.width / 2 - 1.2);
            St.at = pt((Ct ? ue : ut) + St.depth / 2 + .5, Be), _a(St, lt(St.at));
            const ss = js(St);
            i(St.at[0], St.at[1]) && (m.clear(ss, 2) < 1 || I.hits(ss) || Ht.some(Is => bn(ss, js(Is))) || de.some(Is => bn(ss, js(Is))) || ee && bn(ss, Mn(ee.at, Z, ee.width + 1, ee.depth + 1)) || (de.push(St), Ct || (ut = he(St) + 1)))
        }
        const Le = Math.max(fs + (V === "shop" || V === "inn" ? 6 : 9), ee ? ue + ee.depth + 4 : 0, ...de.map(X => he(X) + 3)) - j.half,
            fe = ee;
        for (const X of [...Ht, ...de]) I.add(js(X));
        const xe = pt(j.half + Le),
            Ss = u / 2 - .4,
            Je = (X, It) => [X[0] + mt[0] * Ss * It, X[1] + mt[1] * Ss * It],
            zs = pt(j.half + ot - 1),
            Bs = [];
        if ($ < 2.8 && V !== "shop" && V !== "inn" && Rt(Pt(B, 2)) < .7) {
            const X = [Je(zs, -1), Je(xe, -1), Je(xe, 1), Je(zs, 1)];
            m.clear(X, 2) > .5 && Bs.push({
                kind: Rt(Pt(B, 4)) < .5 ? "wattle" : "rail",
                line: X,
                closed: !1,
                height: 1.1,
                shows: "yard"
            })
        }
        if (fe) {
            const X = Mn(fe.at, Z, fe.width + .8, fe.depth + .8);
            Bs.push({
                kind: "wattle",
                line: X,
                closed: !0,
                height: .9,
                gate: [(X[0][0] + X[3][0]) / 2, (X[0][1] + X[3][1]) / 2],
                shows: "yard"
            })
        }
        const Ne = [];
        if ($ > 1.4 && Rt(Pt(B, 6)) < .5) {
            const X = pt(j.half + 1.5);
            m.edge(X, 2) > .6 && Ne.push(We("lantern", X, 0, [.3, .3, 2.2]))
        }
        const sn = pt(j.half + Le - 3, 3 * -be);
        Rt(Pt(B, 8)) < .35 && Ne.push(We(Rt(Pt(B, 9)) < .5 ? "woodpile" : "waterJar", sn, Z + .4, [1.6, .8, .8])), V === "shop" && Rt(Pt(B, 10)) < .5 && Ne.push(We("bench", pt(xt - .6, u / 2 - 2.5), Z + Math.PI / 2, [1.8, .5, .5])), V === "inn" && Ne.push(We("lightString", pt(xt - .4), Z + Math.PI / 2, [u - 3, .2, 3])), V === "work" && Rt(Pt(B, 11)) < .6 && Ne.push(We("dryingRack", pt(ue + 2, 3 * be), Z, [3, 1, 1.4])), Fe && !fe && Rt(Pt(B, 21)) < .3 && Ne.push(We("washingLine", pt(ue + 2.5), Z + Math.PI / 2, [5, .1, 1.8]));
        const Ee = [];
        if (Rt(Pt(B, 22)) < d.yardTrees && V !== "shop" && V !== "inn") {
            const X = Rt(Pt(B, 23)) < .3 ? 2 : 1;
            for (let It = 0; It < X; It++) {
                const St = Sr[Math.floor(Rt(Pt(B, 24, It)) * Sr.length)],
                    Ct = pt(j.half + Le - 2.5 - It * 4, (u / 2 - 2.2) * (It ? be : -be)),
                    Be = St === "mango" ? 3.4 : St === "citrus" ? 2.2 : 2.6;
                m.edge(Ct, Be + 2) < Be || !i(Ct[0], Ct[1]) || [...Ht, ...de].some(Is => bn(Mn(Ct, 0, Be, Be), js(Is))) || Ee.push({
                    kind: St,
                    at: Ct,
                    height: St === "coconut" ? Y.range(9, 13) : St === "mango" ? Y.range(7, 10) : Y.range(3.5, 6),
                    crown: Be,
                    shows: "clearing"
                })
            }
        }
        return {
            key: Q,
            street: j.id,
            front: q,
            at: gt.at,
            plot: pt(j.half + Le / 2),
            angle: Z,
            frontage: u,
            depth: Le,
            use: V,
            building: gt,
            extras: [...Ht.slice(1), ...de],
            garden: fe,
            trees: Ee,
            fences: Bs,
            props: Ne,
            density: $,
            threshold: P.threshold,
            place: G == null ? void 0 : G.key
        }
    }
    return {
        lots: g,
        squares: y,
        sideStreets: M
    }
}
const zc = o => [o.building, ...o.extras],
    Tc = o => [...o.stalls, ...o.marks],
    Ic = {
        lanes: 4,
        laneLength: 85,
        laneApart: 52,
        onRoad: 45,
        ownStreet: 90,
        crossLength: 210,
        block: 125,
        backStreet: 70,
        bridge: 45,
        apart: 32,
        grade: .18,
        fieldsMost: 6,
        fieldsSize: 150,
        fieldsOut: 30
    },
    Go = (o, t) => `${o==="town"?"t":"v"}${Math.round(t[0])},${Math.round(t[1])}`;

function Dn(...o) {
    let t = 2166136261;
    for (const e of o) t = Math.imul(t ^ (e | 0), 16777619), t ^= t >>> 15, t = Math.imul(t, 739982445), t ^= t >>> 12;
    return t >>> 0
}
const Un = o => (o & 16777215) / 16777215,
    $n = 4;

function Kd(o, t, e) {
    let s = 0,
        n = 0,
        a = 1 / 0;
    for (let h = 1; h < o.length; h++) {
        const d = o[h - 1],
            u = o[h],
            f = u[0] - d[0],
            m = u[1] - d[1],
            p = f * f + m * m;
        if (p < 1e-9) continue;
        const w = Math.max(0, Math.min(1, ((t[0] - d[0]) * f + (t[1] - d[1]) * m) / p)),
            g = Math.hypot(d[0] + f * w - t[0], d[1] + m * w - t[1]);
        g < a && (a = g, s = h, n = w)
    }
    if (!s) return null;
    let i = s,
        r = n,
        c = Math.abs(e);
    const l = e >= 0;
    for (;;) {
        const h = o[i - 1],
            d = o[i],
            u = Math.hypot(d[0] - h[0], d[1] - h[1]),
            f = [(d[0] - h[0]) / u, (d[1] - h[1]) / u],
            m = l ? (1 - r) * u : r * u;
        if (c <= m) {
            const p = l ? r + c / u : r - c / u;
            return {
                at: [h[0] + (d[0] - h[0]) * p, h[1] + (d[1] - h[1]) * p],
                dir: f
            }
        }
        if (c -= m, l) {
            if (i + 1 >= o.length) return null;
            i++, r = 0
        } else {
            if (i - 1 < 1) return null;
            i--, r = 1
        }
    }
}

function Yd(o) {
    const t = {
            ...Ic,
            ...o.options
        },
        {
            kind: e,
            seed: s,
            free: n,
            height: a
        } = o,
        i = e === "town",
        r = o.water ?? (() => !1),
        c = S => ({
            kind: e,
            key: Go(e, o.at),
            at: o.at,
            axis: [1, 0],
            streets: [],
            fields: [],
            why: S
        });
    let l = null,
        h = {
            at: o.at,
            dir: [1, 0],
            d: 1 / 0
        };
    for (const S of o.streets) {
        const I = Sn(o.at, S);
        I.d < h.d && (h = I, l = S)
    }
    if (!l) return c("No road near");
    const d = o.streets.map(S => ({
            s: S,
            box: Qo(S)
        })),
        u = [],
        f = S => {
            u.push(S);
            const I = {
                id: -1e3 - u.length,
                points: [S.from, S.to],
                half: o.half,
                side: !0,
                name: S.name
            };
            return d.push({
                s: I,
                box: Qo(I)
            }), I
        };
    let m = o.at,
        p, w;
    const g = Go(e, o.at);
    if (h.d <= t.onRoad) m = h.at, p = h.dir, w = l;
    else {
        const S = [(o.at[0] - h.at[0]) / h.d, (o.at[1] - h.at[1]) / h.d],
            I = [h.at[0] + S[0] * l.half, h.at[1] + S[1] * l.half],
            T = h.d - l.half + t.ownStreet * (i ? 2 : 1),
            P = M(I, S, T, l, 0);
        if (P.length < h.d - l.half + 10) return c(P.why ?? "No way in from the road");
        m = o.at, p = S, w = f({
            name: `${g}.m`,
            from: I,
            to: P.to,
            role: "main",
            joins: P.joins
        })
    }
    const y = Go(e, m);
    if (!n(m[0], m[1])) return c("the ground at its middle");

    function M(S, I, T, P, j, H = 1 / 0) {
        let L = S,
            C = !1,
            q = null,
            O = null,
            D = a(S[0], S[1]);
        for (let B = $n; B <= T; B += $n) {
            const $ = [S[0] + I[0] * B, S[1] + I[1] * B];
            if (Math.hypot($[0] - m[0], $[1] - m[1]) > H) {
                O = "its edge";
                break
            }
            let G = null;
            for (const {
                    s: J,
                    box: Q
                }
                of d) {
                if (J === P && B < J.half + 8) continue;
                const Y = Sn($, J, Q, 1);
                if (Y.d < J.half + 1) {
                    G = Y.at, q = J;
                    break
                }
            }
            if (G) {
                L = G, C = !0;
                break
            }
            if (!n($[0], $[1])) {
                let J = 0;
                if (j > 0 && r($[0], $[1]))
                    for (let Y = $n; Y <= j; Y += $n) {
                        const ct = [$[0] + I[0] * Y, $[1] + I[1] * Y];
                        if (n(ct[0], ct[1])) {
                            J = Y;
                            break
                        }
                    }
                if (!J || B + J > T) {
                    O = "the ground";
                    break
                }
                B += J;
                const Q = [S[0] + I[0] * B, S[1] + I[1] * B];
                D = a(Q[0], Q[1]), L = Q;
                continue
            }
            const V = a($[0], $[1]);
            if (Math.abs(V - D) / $n > t.grade) {
                O = "too steep";
                break
            }
            D = V, L = $
        }
        return {
            to: L,
            joins: C,
            met: q,
            why: O,
            length: Math.hypot(L[0] - S[0], L[1] - S[1])
        }
    }

    function b(S, I, T) {
        const P = Math.hypot(I[0] - S[0], I[1] - S[1]);
        for (const j of [.35, .5, .65]) {
            const H = [S[0] + (I[0] - S[0]) * j, S[1] + (I[1] - S[1]) * j];
            for (const {
                    s: L,
                    box: C
                }
                of d) {
                if (T.includes(L)) continue;
                if (Sn(H, L, C, t.apart).d < Math.min(t.apart, P * .45)) return !0
            }
        }
        return !1
    }

    function A(S, I, T, P, j, H, L, C, q = 0) {
        const O = [T[0] + P[0] * j, T[1] + P[1] * j];
        if (!n(O[0], O[1])) return null;
        const D = M(O, P, H, C, q, o.reach * .72);
        return D.length < (D.joins ? Math.min(L, 30) : L) || b(O, D.to, [C, D.met]) ? null : f({
            name: S,
            from: O,
            to: D.to,
            role: I,
            joins: D.joins
        })
    }
    const v = S => Kd(w.points, m, S),
        k = (S, I) => [-S[1] * I, S[0] * I],
        z = [];
    if (i) {
        const S = {};
        for (const C of [0, t.block, -t.block]) {
            const q = v(C);
            if (q)
                for (const O of [1, -1]) {
                    const D = k(q.dir, O),
                        B = t.crossLength * (C === 0 ? 1 : .72) * (.9 + Un(Dn(s, C, O, 5)) * .2);
                    S[`${C},${O}`] = A(`${y}.c${Math.round(C)}${O>0?"+":"-"}`, "cross", q.at, D, w.half, B, 45, w, t.bridge)
                }
        }
        for (const C of [1, -1]) {
            const q = S[`0,${C}`];
            if (!q) continue;
            const [O, D] = q.points, B = Math.hypot(D[0] - O[0], D[1] - O[1]);
            if (B < t.backStreet + 10) continue;
            const $ = [O[0] + (D[0] - O[0]) / B * t.backStreet, O[1] + (D[1] - O[1]) / B * t.backStreet];
            for (const G of [1, -1]) A(`${y}.b${C>0?"+":"-"}${G>0?"+":"-"}`, "back", $, [p[0] * G, p[1] * G], 0, t.block * 1.5, 55, q, t.bridge)
        }
        const I = new Sc(d.map(C => C.s)),
            T = t.fieldsSize,
            P = o.reach + t.fieldsOut + T / 2,
            j = 28,
            H = Un(Dn(s, 6)) * Math.PI * 2,
            L = o.taken ?? (() => !1);
        for (let C = 0; C < j && z.length < Math.round(t.fieldsMost); C++) {
            const q = H + C * Math.PI * 2 / j,
                O = [m[0] + Math.cos(q) * P, m[1] + Math.sin(q) * P];
            if (z.some(G => Math.abs(G.at[0] - O[0]) < (G.metres + T) / 2 + 8 && Math.abs(G.at[1] - O[1]) < (G.metres + T) / 2 + 8)) continue;
            let D = !0;
            for (const G of [-.45, 0, .45])
                for (const V of [-.45, 0, .45]) {
                    const J = [O[0] + G * T, O[1] + V * T];
                    (!n(J[0], J[1]) || L(J[0], J[1])) && (D = !1)
                }
            if (!D) continue;
            const B = T / 2,
                $ = [
                    [O[0] - B, O[1] - B],
                    [O[0] + B, O[1] - B],
                    [O[0] + B, O[1] + B],
                    [O[0] - B, O[1] + B]
                ];
            I.clear($, 6) < 6 || z.push({
                at: O,
                metres: T
            })
        }
    } else {
        let S = 0;
        for (const D of [-1, 1]) {
            const B = k(p, D);
            for (const $ of [25, 50, 80])
                for (const G of [-1, 0, 1]) {
                    const V = [m[0] + B[0] * $ + p[0] * G * t.laneApart, m[1] + B[1] * $ + p[1] * G * t.laneApart];
                    n(V[0], V[1]) && (S += D)
                }
        }
        const I = S === 0 ? Un(Dn(s, 2)) < .5 ? -1 : 1 : Math.sign(S),
            T = Un(Dn(s, 1)) < .5,
            P = t.laneApart,
            j = T ? [
                [P, I],
                [-P, I],
                [0, -I],
                [2 * P, -I],
                [-2 * P, -I],
                [2 * P, I]
            ] : [
                [0, -I],
                [0, I],
                [P * 1.2, I],
                [-P * 1.2, -I],
                [-P * 1.2, I],
                [P * 1.2, -I]
            ],
            H = {};
        let L = 0;
        for (const [D, B] of j) {
            if (L >= Math.round(t.lanes)) break;
            const $ = v(D);
            if (!$) continue;
            const G = k($.dir, B),
                V = t.laneLength * (.8 + Un(Dn(s, D, B, 4)) * .4),
                J = A(`${y}.l${Math.round(D)}${B>0?"+":"-"}`, "lane", $.at, G, w.half, V, 32, w);
            H[`${D},${B}`] = J, J && L++
        }
        const C = H[`${P},${I}`],
            q = H[`${-P},${I}`],
            O = t.laneLength * .62;
        if (T && q && C) {
            const [D, B] = [q.points[0], q.points[1]], $ = Math.hypot(B[0] - D[0], B[1] - D[1]), G = Math.hypot(C.points[1][0] - C.points[0][0], C.points[1][1] - C.points[0][1]);
            if ($ > O + 6 && G > O + 6) {
                const V = [D[0] + (B[0] - D[0]) / $ * O, D[1] + (B[1] - D[1]) / $ * O],
                    J = C.points[0],
                    Q = J[0] - D[0],
                    Y = J[1] - D[1],
                    ct = Math.hypot(Q, Y);
                A(`${y}.b`, "back", V, [Q / ct, Y / ct], 0, P * 2.6, 40, q)
            }
        }
    }
    return {
        kind: e,
        key: y,
        at: m,
        axis: p,
        streets: u,
        fields: z,
        why: null
    }
}
const Xd = o => !!(o != null && o.startsWith("ss"));

function hi(o, t, e = !0) {
    const s = o.streets(),
        n = zr({
            ...t,
            streets: s,
            sidesOnly: !0
        }).sideStreets,
        a = new Map;
    for (const c of s) Xd(c.name) && a.set(c.name, c);
    const i = (c, l) => Math.hypot(c[0] - l[0], c[1] - l[1]) < 3;
    let r = !1;
    for (const c of n) {
        const l = a.get(c.key);
        if (l) {
            const h = l.points[0],
                d = l.points[l.points.length - 1];
            if (i(h, c.from) && i(d, c.to)) continue;
            o.removeSide(c.key)
        }
        o.addSide(c) && (r = !0)
    }
    if (r && e) return hi(o, t, !1);
    for (const c of a.keys()) n.some(l => l.key === c) || o.removeSide(c);
    return zr({
        ...t,
        streets: s
    })
}
class Wa {
    constructor(t) {
        x(this, "cell", 30);
        x(this, "cells", new Map);
        for (const e of t) {
            const s = this.key(Math.floor(e.at[0] / this.cell), Math.floor(e.at[1] / this.cell)),
                n = this.cells.get(s);
            n ? n.push(e) : this.cells.set(s, [e])
        }
    }
    key(t, e) {
        return (t + 32768) * 65536 + (e + 32768)
    }
    count(t, e, s) {
        const n = Math.floor((t - s) / this.cell),
            a = Math.floor((e - s) / this.cell),
            i = Math.floor((t + s) / this.cell),
            r = Math.floor((e + s) / this.cell);
        let c = 0;
        for (let l = a; l <= r; l++)
            for (let h = n; h <= i; h++)
                for (const d of this.cells.get(this.key(h, l)) ?? []) Math.hypot(d.at[0] - t, d.at[1] - e) < s && c++;
        return c
    }
}

function Jd(o, t, e) {
    const s = t ? zc(t) : e ? Tc(e) : [];
    return {
        seed: (t ? Tr(o) : Tr(o) ^ 85) >>> 0,
        buildings: s,
        props: t ? t.props : (e == null ? void 0 : e.props) ?? [],
        fences: t ? t.fences : []
    }
}

function Zd(o, t) {
    const e = o ? o.plot : t.at,
        s = o ? Math.hypot(o.frontage, o.depth) / 2 + 1 : t.radius;
    return {
        at: e,
        reach: s
    }
}

function Tr(o) {
    let t = 2166136261;
    for (let e = 0; e < o.length; e++) t = Math.imul(t ^ o.charCodeAt(e), 16777619);
    return t >>> 0
}
const mn = 2.2,
    Qd = 2.15;
class t1 {
    constructor(t) {
        x(this, "group", new ds);
        x(this, "free", () => !0);
        x(this, "water", () => !1);
        x(this, "places", () => []);
        x(this, "onTrees", () => {});
        x(this, "last", null);
        x(this, "lots", new Wa([]));
        x(this, "settings", {
            ...Ac
        });
        x(this, "plan", {
            ...Ic
        });
        x(this, "built", new Map);
        x(this, "materials");
        x(this, "drawsOwn");
        this.materials = t
    }
    lie(t, e) {
        return this.height(t, e)
    }
    freeAt(t, e) {
        return this.inside(t, e) && this.free(t, e)
    }
    input() {
        return {
            seed: this.seed(),
            junctions: this.junctions(),
            places: this.places(),
            density: (t, e) => this.densityAt(t, e),
            height: (t, e) => this.height(t, e),
            lie: (t, e) => this.lie(t, e),
            free: (t, e) => this.freeAt(t, e),
            water: (t, e) => this.water(t, e),
            options: this.settings
        }
    }
    layout() {
        const t = hi(this.streetBook(), this.input());
        this.last = t, this.lots = new Wa(t.lots);
        const e = new Map;
        for (const s of t.lots) e.set(s.key, {
            lot: s
        });
        for (const s of t.squares) e.set(s.key, {
            square: s
        });
        for (const [s, n] of e) {
            const a = this.built.get(s);
            if (!(a && !a.going)) {
                if (a != null && a.going) {
                    a.going = !1, a.age = Math.max(0, mn - a.age);
                    continue
                }
                this.build(s, n.lot, n.square)
            }
        }
        for (const [s, n] of this.built) !e.has(s) && !n.going && (n.going = !0, n.age = 0)
    }
    build(t, e, s) {
        const {
            at: n,
            reach: a
        } = Zd(e, s), i = {
            key: t,
            mesh: null,
            age: 0,
            going: !1,
            at: n,
            reach: a,
            trees: (e == null ? void 0 : e.trees) ?? (s == null ? void 0 : s.trees) ?? [],
            lot: e,
            square: s
        };
        this.makeMesh(i), this.built.set(t, i)
    }
    makeMesh(t) {
        var d;
        const {
            key: e,
            lot: s,
            square: n
        } = t, a = Jd(e, s, n), i = this.drawsOwn, r = a.buildings;
        let c = vc(a, (u, f) => this.height(u, f), 0);
        if (i && (c = yc(c, u => {
                const f = r[u];
                return !!f && !i(t, f, u)
            })), !c.positions.length) return;
        const l = ((d = this.geometry) == null ? void 0 : d.call(this, c, t)) ?? e1(c),
            h = new Ke(l, this.materials.growing);
        h.castShadow = !0, h.receiveShadow = !0, h.userData.age = 0, this.group.add(h), t.mesh = h
    }
    remake() {
        var t, e;
        for (const s of this.built.values())(t = s.mesh) == null || t.removeFromParent(), (e = s.mesh) == null || e.geometry.dispose(), s.mesh = null, this.makeMesh(s)
    }
    update(t) {
        var s, n, a, i;
        const e = [];
        for (const [r, c] of [...this.built]) {
            c.age += t;
            const l = c.going ? Math.max(0, mn - c.age) : Math.min(c.age, mn);
            c.mesh && (c.mesh.userData.age = l, c.mesh.material = !c.going && l >= Qd ? this.materials.done : this.materials.growing);
            const h = Math.min(1, Math.max(0, (l - .3) / 1.2));
            (c.going || c.age < 1) && ((s = this.clear) == null || s.call(this, c, Math.min(1, l / .8)));
            for (const d of c.trees) e.push({
                x: d.at[0],
                z: d.at[1],
                tree: d,
                grown: h
            });
            c.going && l <= 0 && ((n = c.mesh) == null || n.removeFromParent(), (a = c.mesh) == null || a.geometry.dispose(), (i = this.clear) == null || i.call(this, c, 0), this.built.delete(r))
        }
        this.onTrees(e)
    }* standing() {
        for (const t of this.built.values()) {
            const e = t.going ? Math.max(0, mn - t.age) : Math.min(t.age, mn);
            yield {
                spot: t,
                grown: e / mn
            }
        }
    }
    counts() {
        let t = 0,
            e = 0,
            s = 0;
        for (const n of this.built.values()) n.going || (n.square ? (e++, s += Tc(n.square).length) : n.lot && (t++, s += zc(n.lot).length));
        return {
            lots: t,
            squares: e,
            buildings: s
        }
    }
    traceable() {
        var e;
        const t = [];
        for (const s of this.built.values())(e = s.mesh) != null && e.visible && !s.going && t.push(s.mesh);
        return t
    }
    dispose() {
        var t;
        for (const e of this.built.values())(t = e.mesh) == null || t.geometry.dispose()
    }
}

function e1(o) {
    const t = o.positions.length / 3,
        e = new Float32Array(t * 3),
        s = new Float32Array(t * 3);
    for (let a = 0; a < t; a++) e.set([o.positions[a * 3], o.positions[a * 3 + 2], o.positions[a * 3 + 1]], a * 3), s.set([o.normals[a * 3], o.normals[a * 3 + 2], o.normals[a * 3 + 1]], a * 3);
    const n = new Ms;
    return n.setAttribute("position", new ht(e, 3)), n.setAttribute("normal", new ht(s, 3)), n.setAttribute("color", new ht(o.colours, 3)), n.setAttribute("glow", new ht(o.glow, 1)), n.setAttribute("surface", new ht(o.surface, 4)), n.setAttribute("finish", new ht(o.finish, 2)), n.setAttribute("parts", new ht(o.parts, 2)), n.computeBoundingSphere(), n
}
const Ae = 128;

function Pc(o, t, e, s, n, a) {
    const i = t / Ae,
        r = Math.ceil(n / i) + 1,
        c = Math.floor(e / i),
        l = Math.floor(s / i);
    for (let h = l - r; h <= l + r; h++)
        for (let d = c - r; d <= c + r; d++) {
            if (d < 0 || h < 0 || d >= Ae || h >= Ae) continue;
            const u = (d + .5) * i - e,
                f = (h + .5) * i - s,
                m = Math.hypot(u, f) / n;
            if (m > 1) continue;
            const p = 1 - m * m,
                w = h * Ae + d;
            o[w] = a > 0 ? Math.max(o[w], a * Math.min(1, p * 1.6)) : o[w] * (1 - p)
        }
}

function Va(o, t, e, s) {
    const n = Math.min(Ae - 1.001, Math.max(0, e / t * Ae - .5)),
        a = Math.min(Ae - 1.001, Math.max(0, s / t * Ae - .5)),
        i = Math.floor(n),
        r = Math.floor(a),
        c = n - i,
        l = a - r,
        h = o[r * Ae + i],
        d = o[r * Ae + i + 1],
        u = o[(r + 1) * Ae + i],
        f = o[(r + 1) * Ae + i + 1];
    return (h * (1 - c) + d * c) * (1 - l) + (u * (1 - c) + f * c) * l
}

function ui(o) {
    const t = [];
    for (const e of o) e.going || e.kind === "track" || t.push({
        id: e.id,
        points: e.points,
        half: ne[e.kind] / 2,
        side: e.kind === "street",
        name: e.name,
        ...e.first ? {
            first: e.first
        } : {}
    });
    return t
}
class s1 {
    constructor(t) {
        x(this, "roads");
        this.roads = t
    }
    streets() {
        return ui(this.roads.roads.values())
    }
    addSide(t) {
        return !!this.roads.add([t.from, t.to], "street", {
            straight: !0,
            join: !1,
            name: t.key
        })
    }
    removeSide(t) {
        const e = this.roads.named(t);
        e && this.roads.remove(e.id)
    }
}
class n1 extends t1 {
    constructor(e, s, n) {
        super(n);
        x(this, "density", new Float32Array(Ae * Ae));
        x(this, "use", null);
        x(this, "patch");
        x(this, "roads");
        x(this, "stampId", 1e6);
        x(this, "stampIds", new Map);
        x(this, "useShapes", new WeakMap);
        this.patch = e, this.roads = s
    }
    seed() {
        return this.patch.land.planet.spec.seed
    }
    streetBook() {
        return new s1(this.roads)
    }
    junctions() {
        return this.roads.junctions
    }
    densityAt(e, s) {
        return Va(this.density, this.patch.size, e, s)
    }
    height(e, s) {
        return this.patch.height(e, s)
    }
    lie(e, s) {
        return this.patch.landHeightAt(e, s)
    }
    inside(e, s) {
        const n = this.patch.size;
        return e > 20 && s > 20 && e < n - 20 && s < n - 20
    }
    paint(e, s, n, a) {
        Pc(this.density, this.patch.size, e, s, n, a), this.layout()
    }
    clear(e, s) {
        this.stampUse(e, s);
        let n = this.stampIds.get(e.key);
        n === void 0 && (n = this.stampId++, this.stampIds.set(e.key, n));
        const a = this.patch,
            i = a.land,
            r = dt / i.size,
            c = e.reach + 4,
            l = a.cellAt(e.at[0] - c, e.at[1] - c),
            h = a.cellAt(e.at[0] + c, e.at[1] + c);
        i.setStamp(n, s <= 0 ? null : {
            face: a.spec.face,
            x0: Math.max(0, Math.floor((l.i + .5) * r)),
            y0: Math.max(0, Math.floor((l.j + .5) * r)),
            x1: Math.min(dt - 1, Math.ceil((h.i + .5) * r)),
            y1: Math.min(dt - 1, Math.ceil((h.j + .5) * r)),
            value: (d, u) => {
                const [f, m] = a.toBoard((d + .5) / r - .5, (u + .5) / r - .5), p = Math.hypot(f - e.at[0], m - e.at[1]);
                return 1 - (1 - Math.min(1, Math.max(0, (p - e.reach) / 4))) * s
            }
        })
    }
    stampUse(e, s) {
        const n = this.use;
        if (!n) return;
        let a = this.useShapes.get(e);
        a === void 0 && (a = e.lot ? n.lot(e.lot) : e.square ? n.square(e.square.at, e.square.radius) : null, this.useShapes.set(e, a)), n.set(`lot:${e.key}`, s > 0 ? a : null, s)
    }
}
const o1 = o => E0(`mini-planet/${o}.bin`);
async function a1(o) {
    const t = await fetch(o);
    if (!t.ok) throw new Error(`No mini planet at ${o}`);
    return O0(await t.arrayBuffer())
}

function i1() {
    const o = new Worker(new URL("./maker.worker-BJQT0UHz.js", import.meta.url), {
        type: "module"
    });
    let t = 1;
    const e = new Map;
    return o.onmessage = s => {
        var i;
        const n = s.data,
            a = e.get(n.id);
        a && ("step" in n ? (i = a.onStep) == null || i.call(a, n.step) : (e.delete(n.id), "planet" in n ? a.resolve(n.planet) : a.reject(new Error(n.error))))
    }, {
        make(s, n) {
            const a = t++;
            return new Promise((i, r) => {
                e.set(a, {
                    resolve: i,
                    reject: r,
                    onStep: n
                }), o.postMessage({
                    id: a,
                    spec: s
                })
            })
        },
        dispose() {
            o.terminate();
            for (const s of e.values()) s.reject(new Error("Stopped"));
            e.clear()
        }
    }
}
const va = ["Heron", "Tapir", "Kapok", "Otter", "Toucan", "Macaw", "Jaguar", "Cedar", "Orchid", "Kingfisher", "Firefly", "Monkey", "Old", "Quiet", "Green", "Long", "Morning", "Two Rains", "Red Earth", "Tall Fig", "Blue Morpho", "Honey", "Mist", "Agouti", "Ibis"],
    r1 = {
        hamlet: ["Huts", "Clearing", "End", "Corner", "Houses", "Patch"],
        village: ["Crossing", "Ford", "Market", "Bridge", "Meeting", "Landing"],
        town: ["Town", "Market", "Junction", "Bridges", "Port", "Mills"]
    };

function c1(o, t) {
    const e = (o >>> 0) % va.length,
        s = r1[t],
        n = Math.floor((o >>> 0) / va.length) % s.length;
    return `${va[e]} ${s[n]}`
}

function Fc() {
    return {
        turnSpeed: 1,
        tiltSpeed: 2.4,
        follow: 30,
        zoomSpeed: 1,
        pinchSpeed: 1,
        zoomGlide: 9,
        zoomLean: 20,
        leanNear: 150,
        leanFar: 1400,
        recentre: 1,
        throws: !0,
        throwDecay: 3.5,
        ringFastest: 3,
        pivotFar: 2.5,
        heightSpeed: 2.5,
        keyPan: .8,
        keyTurn: 70,
        keyTilt: 45,
        keyZoom: 1.6,
        keyEase: 8,
        nearest: 15,
        farthest: 24e3,
        pitchLeast: 10,
        pitchMost: 86,
        clearance: 6,
        liftRise: 10,
        liftFall: 1.5,
        idleSpin: 1.1,
        idleAfter: 8,
        scrollPans: !1,
        inland: 0,
        inlandStops: !1
    }
}

function ff(o, t) {
    const e = t;
    o.section("Camera", "Camera moves").bind(e, "turnSpeed", {
        label: "Turn speed",
        range: {
            min: .2,
            max: 3,
            step: .05
        },
        doc: "Turns round for a drag across the whole view."
    }).bind(e, "tiltSpeed", {
        label: "Tilt speed",
        range: {
            min: .5,
            max: 6,
            step: .1
        },
        doc: "Radians of tilt for a drag the height of the view."
    }).bind(e, "follow", {
        label: "Follow",
        range: {
            min: 0,
            max: 80,
            step: 1
        },
        doc: "How quickly a drag is followed (1/s); 0 follows at once."
    }).bind(e, "throws", {
        label: "Glide on",
        doc: "Let go while moving, the view glides on and slows."
    }).bind(e, "throwDecay", {
        label: "Glide slows",
        range: {
            min: .5,
            max: 12,
            step: .1
        },
        doc: "How quickly a glide slows (1/s)."
    }).bind(e, "ringFastest", {
        label: "Ring fastest",
        range: {
            min: .5,
            max: 4,
            step: .1
        },
        doc: "The fastest the gizmo's ring turns the view, as many times a plain turn."
    }).bind(e, "pivotFar", {
        label: "Far pivot",
        range: {
            min: 1,
            max: 10,
            step: .1
        },
        doc: "A turn pressed on ground further than this many times the middle of the view goes round the middle."
    }).bind(e, "heightSpeed", {
        label: "Height speed",
        range: {
            min: .5,
            max: 6,
            step: .1
        },
        doc: "How far the gizmo's knob takes it up or down (e-folds a view height)."
    }), o.section("Camera", "Camera zoom").bind(e, "zoomSpeed", {
        label: "Wheel",
        range: {
            min: .2,
            max: 4,
            step: .05
        },
        doc: "How strongly the wheel zooms."
    }).bind(e, "pinchSpeed", {
        label: "Pinch",
        range: {
            min: .2,
            max: 4,
            step: .05
        },
        doc: "How strongly a trackpad's pinch zooms."
    }).bind(e, "zoomGlide", {
        label: "Glide",
        range: {
            min: 0,
            max: 30,
            step: .5
        },
        doc: "How quickly a zoom glides in (1/s); 0 is at once."
    }).bind(e, "zoomLean", {
        label: "Lean",
        range: {
            min: 0,
            max: 40,
            step: 1
        },
        doc: "How far the view leans to the horizon as it comes in (degrees)."
    }).bind(e, "leanNear", {
        label: "Lean near",
        range: {
            min: 40,
            max: 1e3,
            step: 10
        },
        doc: "All the lean by this near (m)."
    }).bind(e, "leanFar", {
        label: "Lean far",
        range: {
            min: 300,
            max: 5e3,
            step: 50
        },
        doc: "No lean from this far (m)."
    }).bind(e, "recentre", {
        label: "Recentre",
        range: {
            min: 0,
            max: 1,
            step: .05
        },
        doc: "Zoomed out far, how much it goes out from the board's middle, not the pointer."
    }).bind(e, "scrollPans", {
        label: "Two fingers move",
        doc: "A trackpad's two-finger scroll moves the view; off, it zooms as a wheel does."
    }), o.section("Camera", "Camera keys").bind(e, "keyPan", {
        label: "Move",
        range: {
            min: .1,
            max: 3,
            step: .05
        },
        doc: "The arrows: the view's distance moved a second."
    }).bind(e, "keyTurn", {
        label: "Turn",
        range: {
            min: 10,
            max: 180,
            step: 5
        },
        doc: "Shift and left or right: degrees a second."
    }).bind(e, "keyTilt", {
        label: "Tilt",
        range: {
            min: 10,
            max: 120,
            step: 5
        },
        doc: "Shift and up or down: degrees a second."
    }).bind(e, "keyZoom", {
        label: "Zoom",
        range: {
            min: .2,
            max: 4,
            step: .1
        },
        doc: "+ and -: e-folds a second."
    }).bind(e, "keyEase", {
        label: "Ease",
        range: {
            min: 1,
            max: 30,
            step: .5
        },
        doc: "How quickly a key gets going and stops (1/s)."
    }), o.section("Camera", "Camera limits").bind(e, "nearest", {
        label: "Nearest",
        range: {
            min: 2,
            max: 400,
            step: 1
        },
        doc: "The nearest the wheel brings it to the ground looked at (m)."
    }).bind(e, "farthest", {
        label: "Farthest",
        range: {
            min: 2e3,
            max: 4e4,
            step: 100
        },
        doc: "The farthest the wheel or the gizmo’s knob takes it from the point looked at (m)."
    }).bind(e, "pitchLeast", {
        label: "Lowest",
        range: {
            min: 2,
            max: 45,
            step: 1
        },
        doc: "The lowest it looks down from (degrees over level)."
    }).bind(e, "pitchMost", {
        label: "Highest",
        range: {
            min: 45,
            max: 89,
            step: 1
        },
        doc: "The steepest it looks down (degrees over level)."
    }).bind(e, "clearance", {
        label: "Clearance",
        range: {
            min: 1,
            max: 200,
            step: 1
        },
        doc: "How high over the ground under it it keeps (m; trees stand to 50, so low it goes in among them)."
    }).bind(e, "liftRise", {
        label: "Lift rises",
        range: {
            min: 1,
            max: 30,
            step: .5
        },
        doc: "How quickly the floor lifts the view as a hill comes (1/s)."
    }).bind(e, "liftFall", {
        label: "Lift falls",
        range: {
            min: .2,
            max: 10,
            step: .1
        },
        doc: "And lets it down past it (1/s)."
    }).bind(e, "idleSpin", {
        label: "Idle turn",
        range: {
            min: 0,
            max: 6,
            step: .1
        },
        doc: "Left alone, it turns slowly (degrees a second; 0, never)."
    }).bind(e, "idleAfter", {
        label: "Idle after",
        range: {
            min: 2,
            max: 60,
            step: 1
        },
        doc: "After this long left alone (s)."
    })
}
const Ir = new _(0, 1, 0),
    ve = Math.PI / 180,
    l1 = 8,
    h1 = .035;

function Pr(o, t, e) {
    return e.set(Math.sin(o) * Math.cos(t), Math.sin(t), Math.cos(o) * Math.cos(t))
}
class ea {
    constructor(t, e, s = {}, n = Fc()) {
        x(this, "camera");
        x(this, "board");
        x(this, "settings");
        x(this, "pose");
        x(this, "lift", 0);
        x(this, "centre", new _);
        x(this, "holding", !1);
        x(this, "idle", 0);
        x(this, "top", 0);
        x(this, "pan", new Kt);
        x(this, "drift", new Kt);
        x(this, "turn", {
            yaw: 0,
            pitch: 0,
            about: new _
        });
        x(this, "zoom", {
            amount: 0,
            about: new _,
            lean: !0
        });
        x(this, "keyVelocity", {
            across: 0,
            ahead: 0,
            round: 0,
            over: 0,
            inOut: 0
        });
        x(this, "held", {
            across: 0,
            ahead: 0,
            round: 0,
            over: 0,
            inOut: 0
        });
        x(this, "trail", []);
        x(this, "unsettled", !0);
        x(this, "frameMs", 16);
        x(this, "v", new _);
        x(this, "w", new _);
        x(this, "e", new _);
        x(this, "r", new _);
        x(this, "o", new _);
        x(this, "d", new _);
        x(this, "inlandEye", new _);
        this.camera = t, this.board = e, this.settings = n;
        const a = e.size,
            i = ea.startPose(e),
            r = s.x ?? i.x,
            c = s.z ?? i.z;
        this.pose = {
            x: r,
            z: c,
            y: s.y ?? e.height(r, c),
            distance: s.distance ?? i.distance,
            yaw: s.yaw ?? i.yaw,
            pitch: s.pitch ?? i.pitch
        };
        const l = 120;
        for (let h = 0; h <= l; h++)
            for (let d = 0; d <= l; d++) this.top = Math.max(this.top, e.height(d / l * a, h / l * a));
        this.top = this.top * 1.05 + 5, this.place()
    }
    get goal() {
        return this.pose
    }
    static startPose(t) {
        const e = t.size,
            s = e * (2498 / 4800),
            n = e * (1769 / 4800);
        return {
            x: s,
            y: t.height(s, n),
            z: n,
            distance: e * (11056 / 4800),
            yaw: 147.2 * ve,
            pitch: 27.13 * ve
        }
    }
    get atStart() {
        const t = ea.startPose(this.board),
            e = this.pose,
            s = Math.atan2(Math.sin(e.yaw - t.yaw), Math.cos(e.yaw - t.yaw));
        return Math.abs(s) > 1e-6 || Math.abs(e.pitch - t.pitch) > 1e-6 ? !1 : this.eye(t, new _).distanceTo(this.camera.position) < .01
    }
    snap(t) {
        this.catch();
        const e = this.settings,
            s = this.pose;
        Object.assign(s, t), s.distance = Math.max(s.distance, 1), s.pitch = qt.clamp(s.pitch, e.pitchLeast * ve, e.pitchMost * ve), this.keepOn();
        const n = this.eye(s, this.v);
        this.lift = Math.max(0, this.floorAt(n.x, n.z) - n.y), this.place(), this.unsettled = !1
    }
    ray(t, e, s, n) {
        const a = this.camera;
        s.copy(a.position), n.set(t, e, .5).unproject(a).sub(s).normalize()
    }
    groundAt(t, e) {
        return this.ray(t, e, this.o, this.d), this.groundHit(this.o, this.d)
    }
    levelAt(t, e, s, n = new _) {
        this.ray(t, e, this.o, this.d);
        const a = this.o,
            i = this.d;
        if (a.y <= s) return n.set(a.x, s, a.z);
        const r = Math.max(-i.y, h1),
            c = (a.y - s) / r;
        return n.set(a.x + i.x * c, s, a.z + i.z * c)
    }
    groundHit(t, e) {
        const s = this.board,
            n = s.size;
        let a = 0,
            i = 1 / 0;
        const r = (u, f, m, p) => {
            if (Math.abs(f) < 1e-9) return u >= m && u <= p;
            let w = (m - u) / f,
                g = (p - u) / f;
            return w > g && ([w, g] = [g, w]), a = Math.max(a, w), i = Math.min(i, g), i > a
        };
        if (!r(t.x, e.x, 0, n) || !r(t.z, e.z, 0, n) || !r(t.y, e.y, -1, this.top)) return null;
        const c = u => t.y + e.y * u - s.height(t.x + e.x * u, t.z + e.z * u),
            l = u => new _(t.x + e.x * u, t.y + e.y * u, t.z + e.z * u);
        if (c(a) <= 0) return l(a);
        const h = Math.max(Math.hypot(e.x, e.z), .25),
            d = s.cellM * .33 / h;
        for (let u = a; u < i; u += d) {
            const f = Math.min(u + d, i);
            if (c(f) <= 0) {
                let m = u,
                    p = f;
                for (let w = 0; w < 16; w++) {
                    const g = (m + p) / 2;
                    c(g) > 0 ? m = g : p = g
                }
                return l(p)
            }
        }
        return null
    }
    ground(t, e) {
        const s = this.board.size;
        return this.board.height(qt.clamp(t, 0, s), qt.clamp(e, 0, s))
    }
    floorAt(t, e) {
        const s = Math.max(this.settings.clearance, 20);
        return Math.max(this.ground(t, e), this.ground(t + s, e), this.ground(t - s, e), this.ground(t, e + s), this.ground(t, e - s)) + this.settings.clearance
    }
    eye(t, e) {
        return Pr(t.yaw, t.pitch, e).multiplyScalar(t.distance), e.set(e.x + t.x, e.y + t.y, e.z + t.z)
    }
    over(t) {
        const e = this.eye(t, this.e);
        return e.y - this.floorAt(e.x, e.z)
    } catch () {
        this.flushTurn(), this.pan.set(0, 0), this.drift.set(0, 0), this.zoom.amount = 0, this.trail.length = 0, this.poke()
    }
    poke() {
        this.idle = 0
    }
    grabPan(t, e, s) {
        const n = this.levelAt(e, s, t.y, this.v);
        this.pan.set(t.x - n.x, t.z - n.z);
        const a = this.pose;
        this.trail.push({
            t: performance.now(),
            x: a.x + this.pan.x,
            z: a.z + this.pan.y
        }), this.trail.length > 12 && this.trail.shift(), this.poke()
    }
    scrollPan(t, e, s, n, a) {
        const i = this.levelAt(e, s, t, this.v),
            r = i.x,
            c = i.z,
            l = this.levelAt(n, a, t, this.v);
        this.pan.x += r - l.x, this.pan.y += c - l.z, this.poke()
    }
    panBy(t, e) {
        this.pose.x += t, this.pose.z += e, this.keepOn(), this.unsettled = !0
    }
    letGo() {
        const t = this.settings,
            e = this.trail,
            s = performance.now();
        this.drift.set(0, 0);
        const n = Math.max(60, this.frameMs * 2.5),
            a = Math.max(110, this.frameMs * 4.5);
        if (t.throws && e.length > 1 && s - e[e.length - 1].t < n) {
            const i = e[e.length - 1];
            let r = i;
            for (const l of e)
                if (s - l.t < a) {
                    r = l;
                    break
                } const c = (i.t - r.t) / 1e3;
            if (c > .012) {
                this.drift.set((i.x - r.x) / c, (i.z - r.z) / c);
                const l = this.pose.distance * 3;
                this.drift.length() > l && this.drift.setLength(l)
            }
        }
        e.length = 0
    }
    orbit(t, e, s) {
        this.turn.about.equals(s) || this.turn.about.copy(s), this.turn.yaw += t, this.turn.pitch += e, this.poke()
    }
    zoomAt(t, e, s = !0) {
        this.zoom.amount += t, this.zoom.about.copy(e), this.zoom.lean = s, this.poke()
    }
    keys(t) {
        Object.assign(this.held, t), Object.values(t).some(e => e !== 0) && this.poke()
    }
    leanAt(t) {
        const e = this.settings;
        return (1 - qt.smoothstep(t, e.leanNear, e.leanFar)) * e.zoomLean * ve
    }
    unlifted(t, e) {
        return e.set(t.x, t.y - this.lift, t.z)
    }
    rotate(t, e, s) {
        const n = this.pose,
            a = this.settings,
            i = this.v.set(n.x - s.x, n.y - s.y, n.z - s.z);
        t && (i.applyAxisAngle(Ir, t), n.yaw += t, n.x = s.x + i.x, n.z = s.z + i.z);
        let r = 0;
        if (e) {
            const c = a.pitchLeast * ve,
                l = a.pitchMost * ve;
            r = qt.clamp(n.pitch + e, c, l) - n.pitch;
            const h = this.w.set(-Math.cos(n.yaw), 0, Math.sin(n.yaw));
            if (r < 0) {
                const d = Math.min(0, this.over(n)),
                    u = {
                        ...n
                    },
                    f = m => {
                        const p = this.d.copy(i).applyAxisAngle(h, r * m);
                        return u.x = s.x + p.x, u.y = s.y + p.y, u.z = s.z + p.z, u.pitch = n.pitch + r * m, this.over(u) >= d - 1e-6
                    };
                if (!f(1)) {
                    let m = 0,
                        p = 1;
                    for (let w = 0; w < 12; w++) {
                        const g = (m + p) / 2;
                        f(g) ? m = g : p = g
                    }
                    r *= m
                }
            }
            i.applyAxisAngle(this.w.set(-Math.cos(n.yaw), 0, Math.sin(n.yaw)), r), n.pitch += r
        }
        return n.x = s.x + i.x, n.y = s.y + i.y, n.z = s.z + i.z, this.unsettled = !0, r
    }
    scale(t, e, s) {
        const n = this.pose,
            a = this.settings,
            i = n.distance,
            r = this.r.copy(e);
        if (t > 0) {
            const b = this.board.size,
                A = a.recentre * qt.smoothstep(i, b * .5, b * 1.3);
            r.x += (b / 2 - r.x) * A, r.z += (b / 2 - r.z) * A
        }
        const c = Math.min(i, a.nearest),
            l = qt.clamp(i * Math.exp(t), c, a.farthest);
        if (Math.abs(l - i) < 1e-9) return 0;
        const h = a.pitchLeast * ve,
            d = a.pitchMost * ve,
            u = b => s ? qt.clamp(n.pitch - (this.leanAt(b) - this.leanAt(i)), Math.min(h, n.pitch), Math.max(d, n.pitch)) - n.pitch : 0,
            f = new _(n.x - r.x, n.y - r.y, n.z - r.z),
            m = new _(-Math.cos(n.yaw), 0, Math.sin(n.yaw)),
            p = {
                ...n
            },
            w = (b, A) => {
                const v = i * Math.pow(l / i, b),
                    k = u(v),
                    z = this.d.copy(f).applyAxisAngle(m, k);
                z.multiplyScalar(v / i), A.x = r.x + z.x, A.y = r.y + z.y, A.z = r.z + z.z, A.distance = v, A.pitch = n.pitch + k
            },
            g = l < i ? Math.min(0, this.over(n)) : this.pastInland(n),
            y = b => (w(b, p), l < i ? this.over(p) >= g - 1e-6 : this.pastInland(p) <= g + 1e-6);
        let M = 1;
        if ((l < i || a.inland > 0 && a.inlandStops) && !y(1)) {
            let b = 0,
                A = 1;
            for (let v = 0; v < 12; v++) {
                const k = (b + A) / 2;
                y(k) ? b = k : A = k
            }
            M = b
        }
        return w(M, n), this.keepOn(), this.unsettled = !0, M
    }
    pastInland(t) {
        const e = this.board.size,
            s = qt.clamp(this.settings.inland, 0, e / 2 - 1);
        if (s <= 0) return 0;
        const n = this.eye(t, this.inlandEye),
            a = (i, r) => Math.max(0, s - i, i - (e - s), s - r, r - (e - s));
        return Math.max(a(n.x, n.z), a(t.x, t.z))
    }
    keepOn() {
        const t = this.board.size,
            e = qt.clamp(this.settings.inland, 0, t / 2 - 1),
            s = this.pose;
        if (s.x = qt.clamp(s.x, e, t - e), s.z = qt.clamp(s.z, e, t - e), e <= 0) return;
        const n = this.eye(s, this.e);
        s.x += qt.clamp(n.x, e, t - e) - n.x, s.z += qt.clamp(n.z, e, t - e) - n.z, s.x = qt.clamp(s.x, e, t - e), s.z = qt.clamp(s.z, e, t - e)
    }
    flushTurn() {
        const t = this.turn;
        (t.yaw || t.pitch) && this.rotate(t.yaw, t.pitch, this.unlifted(t.about, this.o)), t.yaw = 0, t.pitch = 0
    }
    update(t) {
        const e = this.settings,
            s = this.pose;
        this.idle += t, this.frameMs += (t * 1e3 - this.frameMs) * .2;
        const n = e.follow > 0 ? 1 - Math.exp(-t * e.follow) : 1;
        if (this.pan.lengthSq() > 0) {
            const u = this.pan.length() < .01 ? 1 : n;
            this.panBy(this.pan.x * u, this.pan.y * u), this.pan.multiplyScalar(1 - u)
        }
        this.drift.lengthSq() > 0 && (this.panBy(this.drift.x * t, this.drift.y * t), this.drift.multiplyScalar(Math.exp(-t * e.throwDecay)), this.drift.length() < s.distance * .004 && this.drift.set(0, 0));
        const a = this.turn;
        if (a.yaw || a.pitch) {
            const f = Math.abs(a.yaw) + Math.abs(a.pitch) < 1e-4 ? 1 : n,
                m = a.yaw * f,
                p = a.pitch * f;
            a.yaw -= m, a.pitch -= p;
            const w = this.rotate(m, p, this.unlifted(a.about, this.o));
            Math.abs(w - p) > 1e-7 && Math.sign(a.pitch) === Math.sign(p) && (a.pitch = 0)
        }
        const i = this.zoom;
        if (i.amount) {
            const u = e.zoomGlide > 0 ? 1 - Math.exp(-t * e.zoomGlide) : 1,
                f = Math.abs(i.amount) < 1e-4 ? 1 : u,
                m = i.amount * f;
            i.amount -= m, this.scale(m, this.unlifted(i.about, this.o), i.lean) < 1 && (i.amount = 0)
        }
        if (this.keysFor(t), !this.holding && e.idleSpin > 0 && this.idle > e.idleAfter) {
            const u = Math.min(1, (this.idle - e.idleAfter) / 3);
            this.rotate(e.idleSpin * ve * t * u, 0, this.unlifted(this.centre, this.o))
        }
        const r = e.pitchLeast * ve,
            c = e.pitchMost * ve;
        (s.pitch < r - 1e-6 || s.pitch > c + 1e-6) && (s.pitch += (qt.clamp(s.pitch, r, c) - s.pitch) * n), e.inland > 0 && this.keepOn();
        const l = this.eye(s, this.v),
            h = Math.max(0, this.floorAt(l.x, l.z) - l.y),
            d = h > this.lift ? e.liftRise : e.liftFall;
        this.lift += (h - this.lift) * (1 - Math.exp(-t * d)), this.place(), this.still && this.settle()
    }
    keysFor(t) {
        const e = this.settings,
            s = this.keyVelocity,
            n = this.held,
            a = 1 - Math.exp(-t * e.keyEase);
        for (const d of Object.keys(s)) s[d] += (n[d] - s[d]) * a, Math.abs(s[d]) < .001 && !n[d] && (s[d] = 0);
        if (!s.across && !s.ahead && !s.round && !s.over && !s.inOut) return;
        const i = this.pose,
            r = e.keyPan * i.distance * t,
            c = Math.cos(i.yaw),
            l = Math.sin(i.yaw);
        this.panBy((s.across * c - s.ahead * l) * r, (-s.across * l - s.ahead * c) * r);
        const h = this.unlifted(this.centre, this.o);
        (s.round || s.over) && this.rotate(-s.round * e.keyTurn * ve * t, s.over * e.keyTilt * ve * t, h), s.inOut && this.scale(s.inOut * e.keyZoom * t, h, !0)
    }
    get still() {
        return !this.holding && this.pan.lengthSq() === 0 && this.drift.lengthSq() === 0 && !this.turn.yaw && !this.turn.pitch && !this.zoom.amount && Object.values(this.keyVelocity).every(t => t === 0)
    }
    settle() {
        if (!this.unsettled) return;
        this.unsettled = !1;
        const t = this.centre,
            s = this.camera.position.distanceTo(t);
        if (!(s > 1)) return;
        const n = this.pose;
        n.x = t.x, n.y = t.y - this.lift, n.z = t.z, n.distance = s
    }
    place() {
        const t = this.pose,
            e = this.camera,
            s = this.w.set(t.x, t.y + this.lift, t.z),
            n = Pr(t.yaw, t.pitch, this.v).multiplyScalar(t.distance).add(s),
            a = this.ground(n.x, n.z) + l1;
        n.y < a && (this.lift += a - n.y, s.y += a - n.y, n.y = a), e.position.copy(n), e.up.copy(Ir), e.lookAt(s);
        const i = t.distance,
            r = n.y - this.ground(n.x, n.z);
        e.near = qt.clamp(Math.min(i * .02, r * .5), .5, 50), e.far = i + this.board.size * 4, e.updateProjectionMatrix(), e.updateMatrixWorld(), this.o.copy(n), this.d.subVectors(s, n).normalize();
        const c = this.groundHit(this.o, this.d);
        this.centre.copy(c ?? s)
    }
}
const Fr = 140,
    Er = 5,
    jr = o => Math.round(o / Er) * Er;

function Hr(...o) {
    let t = 2166136261;
    for (const e of o) t = Math.imul(t ^ (e | 0), 16777619), t ^= t >>> 15, t = Math.imul(t, 739982445), t ^= t >>> 12;
    return t >>> 0
}

function Ec(o, t) {
    const e = [];
    for (const s of o) {
        if (s.kind !== "village" && s.kind !== "town") continue;
        const n = [s.x, s.z];
        e.push({
            key: Go(s.kind, n),
            kind: s.kind,
            at: n,
            reach: s.reach ?? (s.kind === "town" ? t.townReach : t.villageReach)
        })
    }
    return e
}

function u1(o, t, e, s) {
    let n = null,
        a = 1 / 0;
    for (const i of o) {
        if (i.kind !== "village" && i.kind !== "town") continue;
        const r = i.reach ?? (i.kind === "town" ? t.townReach : t.villageReach),
            c = Math.hypot(i.x - e, i.z - s);
        c < Math.max(120, r * .75) && c < a && (a = c, n = i)
    }
    return n
}

function d1(o, t, e, s) {
    const a = o.landHeightAt(t + 20, e) - o.landHeightAt(t - 20, e);
    let r = -(o.landHeightAt(t, e + 20) - o.landHeightAt(t, e - 20)),
        c = a;
    const l = Math.hypot(r, c);
    l < .001 ? (r = 1, c = .3) : (r /= l, c /= l);
    const h = o.size,
        d = u => Math.min(h - 30, Math.max(30, u));
    return [
        [d(t - r * s * .5), d(e - c * s * .5)],
        [t, e],
        [d(t + r * s * .5), d(e + c * s * .5)]
    ]
}

function mf(o, t, e, s, n = !0) {
    const a = t === "town",
        i = a ? 3 : 2,
        r = a ? o.settings.townReach : o.settings.villageReach,
        c = {
            mode: "none",
            group: null,
            plan: null,
            through: null,
            why: null,
            at: [e, s],
            reach: r,
            level: i
        };
    if (!n) {
        const v = o.nearest(e, s);
        return !v.point || v.far > Fr ? c : (o.paint(e, s, r, i), {
            ...c,
            mode: "more"
        })
    }
    const l = [jr(e), jr(s)];
    c.at = l;
    const h = u1(o.groups(), o.settings, l[0], l[1]);
    if (h && !(a && h.kind === "village")) return o.paint(l[0], l[1], r, i), {
        ...c,
        mode: "more",
        group: h
    };
    const d = h ?? null,
        u = d ? [d.x, d.z] : l,
        f = o.patch;
    let m = [];
    const p = `t${u[0]},${u[1]}`,
        w = o.nearest(u[0], u[1]);
    if (!w.point || w.far > Fr) {
        const v = d1(f, u[0], u[1], r * 2 + 60);
        if (m = o.roads.ways(v, "road", {
                nearest: (k, z) => o.nearest(k, z),
                avoid: (k, z) => o.avoid(k, z),
                lines: o.lines(),
                junctions: o.junctions()
            }), !m.length) return {
            ...c,
            why: "No way for a road here"
        }
    }
    const g = v => v ? `${p}.${v}` : p,
        y = o.streets();
    m.forEach((v, k) => {
        y.push({
            id: -1 - k,
            points: v.points,
            half: ne.road / 2,
            name: g(k)
        })
    });
    const M = f.land.planet.spec.seed,
        b = Yd({
            kind: t,
            seed: Hr(M, Math.round(u[0]), Math.round(u[1]), 17),
            at: u,
            streets: y,
            reach: r,
            half: ne.street / 2,
            free: (v, k) => o.free(v, k),
            height: (v, k) => f.landHeightAt(v, k),
            water: (v, k) => o.towns.water(v, k),
            taken: (v, k) => o.taken(v, k),
            options: o.towns.plan
        });
    if (c.plan = b, c.through = m[0] ?? null, b.why) return {
        ...c,
        why: `No room for a ${t} here: ${b.why}`
    };
    m.forEach((v, k) => {
        o.lay(v.points, "road", {
            name: g(k),
            laid: v
        })
    });
    for (const v of b.streets) o.lay([v.from, v.to], "street", {
        straight: !0,
        join: !1,
        name: v.name
    });
    d && o.dropGroup(d);
    const A = o.addGroup(t, b.at[0], b.at[1], r);
    if (d)
        for (const v of d.joined) A.joined.add(v);
    return b.fields.forEach((v, k) => {
        o.farm(v.at, v.metres, Hr(M, Math.round(v.at[0]), Math.round(v.at[1]), k, 23), A)
    }), o.paint(b.at[0], b.at[1], r, i), jc(o, A), {
        ...c,
        mode: d ? "grow" : "new",
        group: A,
        at: b.at
    }
}

function jc(o, t) {
    if (!o.settings.autoJoin) return;
    let e = null,
        s = o.settings.joinReach;
    for (const a of o.groups()) {
        if (a.id === t.id || t.joined.has(a.id)) continue;
        const i = Math.hypot(a.x - t.x, a.z - t.z);
        i < s && i > 120 && (s = i, e = a)
    }
    if (!e) return;
    const n = o.lines();
    if (f1(n, sa(o, t, e), sa(o, e, t))) {
        t.joined.add(e.id), e.joined.add(t.id);
        return
    }
    Hc(o, t, e)
}

function f1(o, t, e) {
    const s = new li(o),
        n = s.near(t[0], t[1], 3),
        a = s.near(e[0], e[1], 3);
    if (!n || !a) return !1;
    if (n.line === a.line) return !0;
    const i = nd(o);
    return i[n.line] === i[a.line]
}

function sa(o, t, e) {
    if (t.kind === "village" || t.kind === "town") {
        const n = Math.hypot(e.x - t.x, e.z - t.z) || 1,
            a = t.reach ?? (t.kind === "town" ? o.settings.townReach : o.settings.villageReach),
            i = Math.min(a * .9, n * .45),
            r = [t.x + (e.x - t.x) / n * i, t.z + (e.z - t.z) / n * i],
            c = o.nearest(r[0], r[1]);
        if (c.point && c.far < 160) return c.point
    }
    const s = o.nearest(t.x, t.z);
    return s.point && s.far < 160 ? s.point : [t.x, t.z]
}

function Hc(o, t, e) {
    const s = [sa(o, t, e), sa(o, e, t)],
        n = o.roads.ways(s, "road", {
            nearest: (a, i) => o.nearest(a, i),
            avoid: (a, i) => o.avoid(a, i),
            lines: o.lines(),
            junctions: o.junctions()
        });
    if (!n.length && !o.roads.way(s, "road")) return null;
    for (const a of n) o.lay(a.points, "road", {
        laid: a
    });
    return t.joined.add(e.id), e.joined.add(t.id), n.length && (o.tracks(), o.relay()), n
}

function m1(o, t, e, s, n) {
    const a = s.fewest + o % (Math.max(s.most, s.fewest) - s.fewest + 1),
        i = [],
        r = s.apart;
    for (let c = 0; c < 40 && i.length < a; c++) {
        const l = o % 628 / 100 + c * 2.39996,
            h = c === 0 ? 0 : r * (.8 + c % 3 * .35),
            d = t + Math.cos(l) * h,
            u = e + Math.sin(l) * h;
        i.some(([f, m]) => Math.hypot(f - d, m - u) < r * .93) || n(d, u) && i.push([d, u])
    }
    return i
}

function Rc(o, t, e, s) {
    let n = 0;
    for (const [a, i] of e) {
        const r = Math.hypot(a - o, i - t);
        r < 45 && (n += 6 * (1 - r / 45))
    }
    return n + 4 * s.count(o, t, 14)
}
class pf {
    constructor(t) {
        x(this, "patch");
        x(this, "roads");
        x(this, "towns");
        x(this, "settings");
        x(this, "laid", []);
        x(this, "gone", new Set);
        x(this, "farms", []);
        x(this, "joins");
        x(this, "density");
        x(this, "groupList");
        x(this, "last", null);
        x(this, "lots");
        x(this, "areas", []);
        x(this, "houses");
        x(this, "next", 1e6);
        x(this, "nextGroup", -1);
        this.patch = t.patch, this.roads = t.roads, this.towns = t.towns, this.settings = t.settings;
        for (const e of t.roads.roads.values()) e.going || e.kind === "track" || this.laid.push({
            id: e.id,
            kind: e.kind,
            name: e.name,
            points: e.points,
            made: !1
        });
        this.joins = t.roads.junctions.slice(), this.density = t.towns.density.slice(), this.groupList = [...t.groups].map(e => ({
            ...e,
            steads: e.steads.slice(),
            joined: new Set(e.joined)
        })), this.houses = t.houses.slice(), this.lots = t.towns.lots, this.last = t.towns.last
    }
    around(t, e) {
        this.areas.push({
            at: t,
            r: e
        })
    }
    nearest(t, e) {
        let s = null,
            n = 1 / 0;
        for (const a of this.laid) {
            if (this.gone.has(a.name)) continue;
            const i = a.points;
            for (let r = 1; r < i.length; r++) {
                const c = An(t, e, i[r - 1], i[r]);
                if (c < n) {
                    n = c;
                    const l = i[r][0] - i[r - 1][0],
                        h = i[r][1] - i[r - 1][1],
                        d = l * l + h * h,
                        u = d > 0 ? Math.max(0, Math.min(1, ((t - i[r - 1][0]) * l + (e - i[r - 1][1]) * h) / d)) : 0;
                    s = [i[r - 1][0] + l * u, i[r - 1][1] + h * u]
                }
            }
        }
        return {
            point: s,
            far: n
        }
    }
    lay(t, e, s) {
        const n = s.laid ?? this.roads.way(t, e, {
            ...s,
            nearest: (r, c) => this.nearest(r, c),
            avoid: s.avoid === void 0 ? (r, c) => this.avoid(r, c) : s.avoid
        });
        if (!n) return null;
        const a = s.name ?? wc(e, n.points);
        if (this.gone.delete(a), this.laid.push({
                id: this.next++,
                kind: e,
                name: a,
                points: n.points,
                made: !0,
                way: n
            }), e !== "track")
            for (const r of n.joined) this.joins.push(r);
        const i = n.points;
        return e === "road" && (this.around(i[0], 260), this.around(i[i.length - 1], 260)), n
    }
    streets() {
        return ui(this.laid.filter(t => !this.gone.has(t.name)))
    }
    lines() {
        return this.laid.filter(t => !this.gone.has(t.name) && t.kind !== "track").map(t => ({
            points: t.points,
            half: ne[t.kind] / 2
        }))
    }
    junctions() {
        return this.joins
    }
    farm(t, e, s, n) {
        this.farms.push({
            at: t,
            metres: e,
            seed: s
        }), this.houses.push(t), n.steads.push(-1)
    }
    paint(t, e, s, n) {
        Pc(this.density, this.patch.size, t, e, s, n), this.around([t, e], s + 120), this.relay()
    }
    relay() {
        const t = {
                streets: () => this.streets(),
                addSide: n => !!this.lay([n.from, n.to], "street", {
                    straight: !0,
                    join: !1,
                    name: n.key
                }),
                removeSide: n => {
                    this.gone.add(n)
                }
            },
            e = this.towns.input(),
            s = this.areas;
        this.last = hi(t, {
            ...e,
            junctions: this.joins,
            places: Ec(this.groupList, this.settings),
            density: (n, a) => Va(this.density, this.patch.size, n, a),
            free: (n, a) => this.free(n, a),
            within: (n, a) => s.some(i => Math.hypot(n - i.at[0], a - i.at[1]) < i.r)
        }), this.lots = new Wa(this.last.lots)
    }
    groups() {
        return this.groupList
    }
    addGroup(t, e, s, n) {
        const a = {
            id: this.nextGroup--,
            kind: t,
            x: e,
            z: s,
            reach: n,
            steads: [],
            joined: new Set
        };
        return this.groupList.push(a), a
    }
    dropGroup(t) {
        const e = this.groupList.findIndex(s => s.id === t.id);
        e >= 0 && this.groupList.splice(e, 1)
    }
    tracks() {}
    avoid(t, e) {
        return Rc(t, e, this.houses, this.lots)
    }
    free(t, e) {
        if (!this.towns.freeAt(t, e)) return !1;
        for (const s of this.farms)
            if (Math.hypot(s.at[0] - t, s.at[1] - e) < s.metres * .42) return !1;
        return !0
    }
    taken(t, e) {
        return Va(this.density, this.patch.size, t, e) > .4
    }
    made() {
        return this.laid.filter(t => t.made && !this.gone.has(t.name))
    }
}
const p1 = /^t-?\d+,-?\d+(\.\d+)?$/;

function Aa(...o) {
    let t = 2166136261;
    for (const e of o) t = Math.imul(t ^ (e | 0), 16777619), t ^= t >>> 15, t = Math.imul(t, 739982445), t ^= t >>> 12;
    return t >>> 0
}

function g1() {
    return {
        eraseFells: !0,
        autoJoin: !0,
        joinReach: 1800,
        trackReach: 260,
        townSlope: .3,
        villageReach: 170,
        townReach: 320,
        woodsReach: 200,
        eraseReach: 600,
        fieldsReach: 130,
        hamletFewest: 7,
        hamletMost: 12,
        hamletApart: 177,
        buildSpeed: 1
    }
}
class gf {
    constructor(t, e) {
        x(this, "stage");
        x(this, "sky");
        x(this, "clouds");
        x(this, "air");
        x(this, "board", null);
        x(this, "view", null);
        x(this, "forest", null);
        x(this, "grass", null);
        x(this, "plants", null);
        x(this, "camera", null);
        x(this, "roads", null);
        x(this, "steads", null);
        x(this, "towns", null);
        x(this, "judge", null);
        x(this, "cameraSettings", Fc());
        x(this, "hour", 15.5);
        x(this, "hourRate", 0);
        x(this, "settings", g1());
        x(this, "shown", {
            trees: !0,
            roads: !0,
            homesteads: !0,
            towns: !0
        });
        x(this, "held", !1);
        x(this, "onBoard", () => {});
        x(this, "onLeave", () => {});
        x(this, "composeTimer", 0);
        x(this, "groups", new Map);
        x(this, "nextGroup", 1);
        x(this, "tracks", new Map);
        x(this, "maker", null);
        x(this, "events");
        x(this, "stops", []);
        x(this, "keepVersion", -1);
        x(this, "roadVersion", -1);
        x(this, "tidyIn", 0);
        x(this, "waterTable", 0);
        this.stage = t, this.events = e, t.renderer.shadowMap.enabled = !0, this.sky = new ah(t.renderer, t.scene), this.air = new Ah(t, this.sky), this.sky.setFog(!this.air.settings.on), this.clouds = new Yo(t, this.sky, this.air), this.air.onCompose = () => {
            clearTimeout(this.composeTimer), this.composeTimer = window.setTimeout(() => this.clouds.compose(), 120)
        }, this.stops.push(t.onFrame(s => this.frame(s)))
    }
    get placed() {
        return this.groups
    }
    async open(t = Ai.seed) {
        this.events.onBusy("Forming the land");
        try {
            const e = await a1(o1(t)).catch(() => this.make(t));
            this.show(e)
        } catch (e) {
            this.events.onError(e instanceof Error ? e.message : String(e))
        }
        this.events.onBusy(null)
    }
    async make(t) {
        return this.maker ?? (this.maker = i1()), this.events.onBusy("Forming the land"), this.maker.make({
            ...Ai,
            seed: t
        }, e => this.events.onBusy(`Forming the land: ${e}`))
    }
    async newWorld(t = Math.floor(Math.random() * 1e6) + 11) {
        try {
            this.show(await this.make(t))
        } catch (e) {
            this.events.onError(e instanceof Error ? e.message : String(e))
        }
        this.events.onBusy(null), this.events.onChange()
    }
    parts() {
        return [this.view, this.forest, this.grass, this.plants, this.roads, this.steads, this.towns]
    }
    show(t) {
        var p;
        const {
            scene: e
        } = this.stage;
        this.board && this.onLeave();
        for (const w of this.parts()) w && (e.remove(w.group), w.dispose());
        this.groups.clear(), this.tracks.clear();
        const s = new L0(t),
            n = new Q0(s, Z0(t));
        this.board = n, n.groves = Fi(n), Ei(n), this.sky.fit(n.size, -70), this.clouds.fit(n.size), this.air.fit(n.size, -70);
        const a = new Rh(n, this.sky);
        this.waterTable && a.water.setTable(this.waterTable), this.air.shadowFrom(a.sun);
        const i = new eu(n, a),
            r = new ou(n, a),
            c = new ad(n),
            l = new Id(n, jd),
            h = new n1(n, c, {
                growing: l.growingMaterial,
                done: l.buildingsMaterial
            }),
            d = new tu(s),
            u = new qu(n, a, l);
        Object.assign(this, {
            view: a,
            forest: i,
            grass: r,
            plants: u,
            roads: c,
            steads: l,
            towns: h,
            judge: d
        }), c.use = l.use = h.use = a.use, l.groundAt = (w, g) => a.groundAt(w, g)[0], l.groundStep = n.size / (a.heightSide - 1), c.groundAt = l.groundAt, c.onGrade = w => {
            a.regrade(w);
            const g = n.grade.step,
                [y, M, b, A] = [w.x0 - g, w.z0 - g, w.x1 + g, w.z1 + g];
            i.settle(y, M, b, A), r.regrade(y, M, b, A), u.regrade(y, M, b, A), l.regrade(y, M, b, A)
        }, h.free = (w, g) => {
            const y = n.cellAt(w, g);
            if (s.land(y, 1) < .15 || s.cover(y, 3) > .5) return !1;
            const M = s.water(y, 0),
                b = Zs(s.land(y, 2), s.land(y, 3));
            if (Math.min(M, M < 1.5 ? b : 8) < .12) return !1;
            const A = 6;
            if (Math.hypot(n.landHeightAt(w + A, g) - n.landHeightAt(w - A, g), n.landHeightAt(w, g + A) - n.landHeightAt(w, g - A)) / (2 * A) > this.settings.townSlope) return !1;
            for (const k of l.steads.values()) {
                if (k.going) continue;
                const z = (k.metres ?? $e) * .42;
                if (Math.hypot(k.x - w, k.z - g) < z) return !1
            }
            return !0
        }, h.places = () => Ec(this.groups.values(), this.settings), h.water = (w, g) => {
            const y = n.cellAt(w, g);
            if (s.land(y, 1) < .15) return !0;
            const M = s.water(y, 0),
                b = Zs(s.land(y, 2), s.land(y, 3));
            return Math.min(M, M < 1.5 ? b : 8) < .12
        };
        const f = new WeakMap;
        h.onTrees = w => {
            l.extra = w.flatMap(g => {
                let y = f.get(g.tree);
                return y || (y = {
                    version: -1,
                    cut: !1,
                    wet: n.wet(g.x, g.z)
                }, f.set(g.tree, y)), y.version !== c.version && (y.version = c.version, y.cut = c.covers(g.x, g.z, Math.min(2, g.tree.crown * .4))), y.wet ? [] : [{
                    x: g.x,
                    z: g.z,
                    height: g.tree.height,
                    crown: g.tree.crown,
                    kind: g.tree.kind,
                    grown: g.grown,
                    cut: y.cut
                }]
            })
        }, l.clearOf = (w, g, y) => !c.covers(w, g, y), l.wildKind = (w, g, y, M) => i.kindAt(w, g, y, M), c.avoid = (w, g) => Rc(w, g, this.houses(), h.lots), l.onMade = w => {
            this.trackFor(w), this.events.onChange()
        };
        for (const w of [a, i, r, u, c, l, h]) e.add(w.group);
        const m = this.camera && !this.camera.atStart ? this.camera.pose : void 0;
        this.camera = new ea(this.stage.camera, n, m && {
            x: m.x,
            z: m.z,
            distance: m.distance,
            yaw: m.yaw,
            pitch: m.pitch
        }, this.cameraSettings), this.showParts(), (p = this.boardShown) == null || p.call(this), this.onBoard(), this.events.onChange()
    }
    setWaterTable(t) {
        var e;
        this.waterTable = t, (e = this.view) == null || e.water.setTable(t), this.events.onChange()
    }
    showParts() {
        const {
            forest: t,
            roads: e,
            steads: s,
            towns: n,
            plants: a,
            shown: i
        } = this;
        t && (t.group.visible = i.trees), a && (a.hidden = !i.homesteads), e && (e.group.visible = i.roads), s && (s.group.visible = i.homesteads), n && (n.group.visible = i.towns)
    }
    relayTowns() {
        var t;
        (t = this.towns) == null || t.layout(), this.events.onChange()
    }
    redrawRoads() {
        var t, e;
        (t = this.roads) == null || t.redraw(), (e = this.towns) == null || e.layout(), this.events.onChange()
    }
    retrack() {
        const {
            roads: t,
            steads: e
        } = this;
        if (!(!t || !e)) {
            for (const [s, n] of this.tracks) {
                const a = e.steads.get(s);
                if (!a) continue;
                const [i, r] = e.house(a);
                t.nearest(i, r).far > this.settings.trackReach && (t.remove(n), this.tracks.delete(s))
            }
            for (const s of e.steads.values()) this.trackFor(s);
            this.events.onChange()
        }
    }
    rewood() {
        const t = this.board;
        t && (t.groves = Fi(t), Ei(t))
    }
    setHour(t) {
        this.hour = t, this.events.onChange()
    }
    declareSky(t) {
        ih(t, this.sky, () => {
            var e;
            return (e = this.view) == null ? void 0 : e.setHour(this.hour)
        }), dh(t, this.clouds, {
            wind: !1
        }), Sh(t, this.air)
    }
    group(t, e, s) {
        var a;
        const n = {
            id: this.nextGroup++,
            kind: t,
            x: e,
            z: s,
            steads: [],
            joined: new Set
        };
        return this.groups.set(n.id, n), (a = this.grouped) == null || a.call(this, n), n
    }
    nearGroup(t, e, s, n) {
        let a = null,
            i = s;
        for (const r of this.groups.values()) {
            if (n && !n.includes(r.kind)) continue;
            const c = Math.hypot(r.x - t, r.z - e);
            c < i && (i = c, a = r)
        }
        return a
    }
    farmland(t, e) {
        const {
            board: s,
            steads: n,
            roads: a,
            towns: i
        } = this;
        return Dh({
            patch: s,
            steads: n,
            roads: a,
            towns: i
        }, t, e, this.settings.fieldsReach, (r, c) => this.joinTarget(r, c))
    }
    joinTarget(t, e) {
        if (!this.settings.autoJoin || !this.roads) return null;
        let s = null,
            n = this.settings.joinReach;
        for (const i of this.groups.values()) {
            const r = Math.hypot(i.x - t, i.z - e);
            r < n && r > 120 && (n = r, s = i)
        }
        if (!s) return null;
        const a = this.roads.nearest(s.x, s.z);
        return a.point && a.far < 160 ? a.point : [s.x, s.z]
    }
    builtNear(t, e, s) {
        var n, a;
        return (n = this.steads) != null && n.near(t, e, s).length || this.steads && $h(this.steads, t, e, s * .5) ? !0 : (((a = this.towns) == null ? void 0 : a.densityAt(t, e)) ?? 0) > .4
    }
    hamlet(t, e) {
        const {
            steads: s,
            judge: n,
            board: a,
            roads: i
        } = this;
        if (!s || !n || !a || !i) return "No land yet";
        const r = Aa(a.land.planet.spec.seed, Math.round(t), Math.round(e), 5),
            {
                hamletFewest: c,
                hamletMost: l,
                hamletApart: h
            } = this.settings,
            d = m1(r, t, e, {
                fewest: c,
                most: l,
                apart: h
            }, (w, g) => {
                if (this.builtNear(w, g, 60)) return !1;
                const y = a.cellAt(w, g);
                return !!n.judgeCell(y.face, y.i, y.j)
            });
        if (d.length < 2) return "No room for a hamlet here";
        const u = this.group("hamlet", t, e),
            f = ["compound", "riverside", "forestGarden"];
        d.forEach(([w, g], y) => {
            const M = a.cellAt(w, g),
                b = n.judgeCell(M.face, M.i, M.j),
                A = s.add({
                    x: w,
                    z: g,
                    seed: Aa(r, y),
                    place: (b == null ? void 0 : b.place) ?? "forest",
                    character: y === 0 ? "compound" : f[(r + y) % f.length],
                    metres: 150,
                    set: u.id
                });
            u.steads.push(A.id)
        });
        const [m, p] = d[0];
        for (const [w, g] of d.slice(1)) i.addAll([
            [m, p],
            [w, g]
        ], "track", {
            join: !1
        });
        return this.joinNearest(u), null
    }
    houses() {
        const t = this.steads;
        if (!t) return [];
        const e = [];
        for (const s of t.steads.values()) s.going || e.push(t.house(s));
        return e
    }
    engine() {
        const {
            board: t,
            roads: e,
            towns: s,
            steads: n
        } = this;
        return !t || !e || !s || !n ? null : {
            patch: t,
            roads: e,
            towns: s,
            settings: this.settings,
            nearest: (a, i) => {
                const r = e.nearest(a, i);
                return {
                    point: r.point,
                    far: r.far
                }
            },
            lay: (a, i, r) => e.add(a, i, r),
            streets: () => ui(e.roads.values()),
            lines: () => e.lines(),
            junctions: () => e.junctions,
            farm: (a, i, r, c) => {
                const l = n.add({
                    x: a[0],
                    z: a[1],
                    seed: r,
                    place: "plains",
                    character: "stripFarm",
                    fieldsOnly: !0,
                    metres: i,
                    set: c.id
                });
                c.steads.push(l.id)
            },
            paint: (a, i, r, c) => s.paint(a, i, r, c),
            relay: () => s.layout(),
            groups: () => this.groups.values(),
            addGroup: (a, i, r, c) => {
                const l = this.group(a, i, r);
                return l.reach = c, l
            },
            dropGroup: a => {
                var i;
                this.groups.delete(a.id), (i = this.grouped) == null || i.call(this, a, !0)
            },
            tracks: () => {
                for (const a of n.steads.values()) this.trackFor(a)
            },
            avoid: (a, i) => {
                var r;
                return ((r = e.avoid) == null ? void 0 : r.call(e, a, i)) ?? 0
            },
            free: (a, i) => s.freeAt(a, i),
            taken: (a, i) => s.densityAt(a, i) > .4
        }
    }
    joinNearest(t) {
        const e = this.engine();
        e && jc(e, t)
    }
    connect(t, e) {
        const s = this.engine();
        s && Hc(s, t, e)
    }
    tidyRoads() {
        const {
            roads: t,
            towns: e,
            board: s
        } = this;
        if (!t || !e || !s || !e.last) return;
        const n = e.settings.front,
            a = [...t.roads.values()].filter(c => !c.going),
            i = this.houses();
        let r = !1;
        for (const c of a) {
            if (c.kind !== "road" || !p1.test(c.name)) continue;
            const l = [],
                h = `l${c.name}.`;
            for (const f of e.last.lots) f.key.startsWith(h) && l.push({
                at: f.front,
                reach: 16
            });
            for (const f of e.last.squares) l.push({
                at: f.at,
                reach: f.radius + 6
            });
            const d = ne[c.kind] / 2;
            for (const f of a) {
                if (f.id === c.id) continue;
                const m = d + ne[f.kind] / 2 + 2,
                    p = f.points;
                for (let w = 0; w < p.length; w += w === 0 || w >= p.length - 3 ? 1 : 2) l.push({
                    at: p[w],
                    reach: m
                })
            }
            for (const f of i) l.push({
                at: f,
                reach: 24
            });
            for (const f of c.points) Math.min(f[0], f[1], s.size - f[0], s.size - f[1]) < 40 && l.push({
                at: f,
                reach: 1
            });
            const u = Gu(c.points, l, {
                margin: n,
                slot: n,
                bridge: c.bridge
            });
            u && t.trim(c.id, u) && (r = !0)
        }
        r && e.layout()
    }
    trackFor(t) {
        const {
            roads: e,
            steads: s
        } = this;
        if (!e || !s || t.going || !t.plan || t.fieldsOnly || this.tracks.has(t.id)) return;
        const [n, a] = s.house(t), {
            point: i,
            far: r
        } = e.nearest(n, a);
        if (!i || r > this.settings.trackReach || r < 8) return;
        const c = e.ways([
                [n, a], i
            ], "track", {
                join: !1
            })[0],
            l = c == null ? void 0 : c.points[0];
        if (c && l && Math.hypot(l[0] - n, l[1] - a) < 1) {
            const h = e.add(c.points, "track", {
                laid: c
            });
            h && this.tracks.set(t.id, h.id)
        }
    }
    frame(t) {
        var d, u, f, m;
        const {
            view: e,
            forest: s,
            camera: n,
            roads: a,
            steads: i,
            towns: r,
            board: c
        } = this;
        if (!e || !s || !n || !a || !i || !r || !c) return;
        const l = this.held;
        l || (this.hour = (this.hour + this.hourRate * t + 24) % 24), (d = this.steer) == null || d.call(this, t), e.hour !== this.hour && e.setHour(this.hour);
        const h = l ? 0 : t * this.settings.buildSpeed;
        a.update(h), i.light(e.sun, e.uniforms.night.value), i.update(h), r.update(h), c.land.version !== this.keepVersion && (this.keepVersion = c.land.version, e.keepChanged()), e.update(l ? 0 : t, this.stage.renderer), this.sky.update(t), this.clouds.update(t), this.air.update(), s.update(l ? 0 : t, this.stage.camera.position), l || ((u = this.grass) == null || u.update(t, this.stage.camera, this.stage.renderer), (f = this.plants) == null || f.update(t, this.stage.camera, this.stage.renderer)), a.version !== this.roadVersion && (this.roadVersion = a.version, this.tidyIn = .35, i.recut()), this.tidyIn > 0 && !l && (this.tidyIn -= t, this.tidyIn <= 0 && this.tidyRoads());
        for (const [p, w] of this.tracks) {
            const g = i.steads.get(p);
            (!g || g.going) && (a.remove(w), this.tracks.delete(p))
        }(m = this.drawn) == null || m.call(this, t)
    }
    labelled() {
        const t = [],
            {
                steads: e,
                board: s
            } = this;
        if (!e || !s) return t;
        const n = s.land.planet.spec.seed;
        for (const a of this.groups.values()) {
            if (a.kind === "fields") continue;
            if (a.kind === "homestead") {
                const r = e.steads.get(a.steads[0]);
                if (!r || r.going || !r.plan) continue
            }
            const i = this.nameOf(a, n);
            i && t.push({
                id: a.id,
                name: i,
                kind: a.kind,
                x: a.x,
                y: s.height(a.x, a.z),
                z: a.z
            })
        }
        return t
    }
    clear() {
        var t, e, s, n, a, i;
        for (const r of ((t = this.steads) == null ? void 0 : t.steads.values()) ?? [])(e = this.steads) == null || e.remove(r.id);
        for (const r of ((s = this.roads) == null ? void 0 : s.roads.values()) ?? [])(n = this.roads) == null || n.remove(r.id);
        (a = this.towns) == null || a.density.fill(0), (i = this.towns) == null || i.layout(), this.groups.clear(), this.tracks.clear(), this.events.onChange()
    }
    projectParts() {
        const {
            board: t,
            roads: e,
            steads: s,
            towns: n,
            forest: a
        } = this;
        return !t || !e || !s || !n || !a ? null : {
            board: t,
            roads: e,
            steads: s,
            towns: n,
            forest: a,
            groups: this.groups,
            tracks: this.tracks,
            nextGroup: () => this.nextGroup,
            setNextGroup: i => {
                this.nextGroup = i
            },
            nameOf: i => this.nameOf(i)
        }
    }
    counts() {
        var l, h, d, u;
        const t = [...((l = this.steads) == null ? void 0 : l.steads.values()) ?? []].filter(f => !f.going),
            e = t.filter(f => !f.fieldsOnly).length,
            s = t.filter(f => f.fieldsOnly).reduce((f, m) => {
                var p;
                return f + (((p = m.plots) == null ? void 0 : p.length) ?? 1)
            }, 0),
            n = [...((h = this.roads) == null ? void 0 : h.roads.values()) ?? []].filter(f => !f.going),
            a = n.reduce((f, m) => f + (m.mesh.userData.length ?? 0), 0) / 1e3,
            i = n.filter(f => f.bridge.some(Boolean)).length,
            r = ((d = this.towns) == null ? void 0 : d.counts()) ?? {
                squares: 0,
                buildings: 0
            },
            c = {
                homestead: 0,
                hamlet: 0,
                fields: 0,
                village: 0,
                town: 0
            };
        for (const f of this.groups.values()) c[f.kind]++;
        return {
            places: c,
            homes: e,
            fields: s,
            km: a,
            bridges: i,
            buildings: r.buildings,
            squares: r.squares,
            roads: n.filter(f => f.kind !== "track").length,
            tracks: n.filter(f => f.kind === "track").length,
            groups: this.groups.size,
            trees: ((u = this.forest) == null ? void 0 : u.count) ?? 0
        }
    }
    nameOf(t, e = (s => (s = this.board) == null ? void 0 : s.land.planet.spec.seed)() ?? 0) {
        var n, a, i;
        return t.kind === "fields" ? null : t.kind === "homestead" ? ((i = (a = (n = this.steads) == null ? void 0 : n.steads.get(t.steads[0])) == null ? void 0 : a.plan) == null ? void 0 : i.name) ?? null : c1(Aa(e, Math.round(t.x), Math.round(t.z)), t.kind)
    }
    nameNear(t, e, s = 900) {
        let n = null,
            a = s;
        for (const i of this.groups.values()) {
            if (i.kind === "fields") continue;
            const r = Math.hypot(i.x - t, i.z - e);
            r < a && (a = r, n = i)
        }
        return n ? this.nameOf(n) : null
    }
    dispose() {
        var t;
        clearTimeout(this.composeTimer);
        for (const e of this.stops) e();
        this.stops = [], (t = this.maker) == null || t.dispose();
        for (const e of this.parts()) e == null || e.dispose();
        this.clouds.dispose(), this.sky.dispose()
    }
}
const Rr = new Ja,
    Ro = new _;
class Oc extends Xa {
    constructor() {
        super(), this.isLineSegmentsGeometry = !0, this.type = "LineSegmentsGeometry";
        const t = [-1, 2, 0, 1, 2, 0, -1, 1, 0, 1, 1, 0, -1, 0, 0, 1, 0, 0, -1, -1, 0, 1, -1, 0],
            e = [-1, 2, 1, 2, -1, 1, 1, 1, -1, -1, 1, -1, -1, -2, 1, -2],
            s = [0, 2, 1, 2, 3, 1, 2, 4, 3, 4, 5, 3, 4, 6, 5, 6, 7, 5];
        this.setIndex(s), this.setAttribute("position", new ki(t, 3)), this.setAttribute("uv", new ki(e, 2))
    }
    applyMatrix4(t) {
        const e = this.attributes.instanceStart,
            s = this.attributes.instanceEnd;
        return e !== void 0 && (e.applyMatrix4(t), s.applyMatrix4(t), e.needsUpdate = !0), this.boundingBox !== null && this.computeBoundingBox(), this.boundingSphere !== null && this.computeBoundingSphere(), this
    }
    setPositions(t) {
        let e;
        t instanceof Float32Array ? e = t : Array.isArray(t) && (e = new Float32Array(t));
        const s = new Oa(e, 6, 1);
        return this.setAttribute("instanceStart", new yn(s, 3, 0)), this.setAttribute("instanceEnd", new yn(s, 3, 3)), this.instanceCount = this.attributes.instanceStart.count, this.computeBoundingBox(), this.computeBoundingSphere(), this
    }
    setColors(t) {
        let e;
        t instanceof Float32Array ? e = t : Array.isArray(t) && (e = new Float32Array(t));
        const s = new Oa(e, 6, 1);
        return this.setAttribute("instanceColorStart", new yn(s, 3, 0)), this.setAttribute("instanceColorEnd", new yn(s, 3, 3)), this
    }
    fromWireframeGeometry(t) {
        return this.setPositions(t.attributes.position.array), this
    }
    fromEdgesGeometry(t) {
        return this.setPositions(t.attributes.position.array), this
    }
    fromMesh(t) {
        return this.fromWireframeGeometry(new v0(t.geometry)), this
    }
    fromLineSegments(t) {
        const e = t.geometry;
        return this.setPositions(e.attributes.position.array), this
    }
    computeBoundingBox() {
        this.boundingBox === null && (this.boundingBox = new Ja);
        const t = this.attributes.instanceStart,
            e = this.attributes.instanceEnd;
        t !== void 0 && e !== void 0 && (this.boundingBox.setFromBufferAttribute(t), Rr.setFromBufferAttribute(e), this.boundingBox.union(Rr))
    }
    computeBoundingSphere() {
        this.boundingSphere === null && (this.boundingSphere = new Jr), this.boundingBox === null && this.computeBoundingBox();
        const t = this.attributes.instanceStart,
            e = this.attributes.instanceEnd;
        if (t !== void 0 && e !== void 0) {
            const s = this.boundingSphere.center;
            this.boundingBox.getCenter(s);
            let n = 0;
            for (let a = 0, i = t.count; a < i; a++) Ro.fromBufferAttribute(t, a), n = Math.max(n, s.distanceToSquared(Ro)), Ro.fromBufferAttribute(e, a), n = Math.max(n, s.distanceToSquared(Ro));
            this.boundingSphere.radius = Math.sqrt(n), isNaN(this.boundingSphere.radius) && console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.", this)
        }
    }
    toJSON() {}
}
const Or = new _,
    Lr = new _,
    Jt = new co,
    Zt = new co,
    os = new co,
    Sa = new _,
    za = new vs,
    Qt = new A0,
    Nr = new _,
    Oo = new Ja,
    Lo = new Jr,
    as = new co,
    Ta = new co;
let cs, Xs;

function Cr(o, t, e) {
    return as.set(0, 0, -t, 1).applyMatrix4(o.projectionMatrix), as.multiplyScalar(1 / as.w), as.x = Xs / e.width, as.y = Xs / e.height, as.applyMatrix4(o.projectionMatrixInverse), as.multiplyScalar(1 / as.w), Math.abs(Math.max(as.x, as.y))
}

function w1(o, t) {
    const e = o.matrixWorld,
        s = o.geometry,
        n = s.attributes.instanceStart,
        a = s.attributes.instanceEnd,
        i = Math.min(s.instanceCount, n.count);
    for (let r = 0, c = i; r < c; r++) {
        Qt.start.fromBufferAttribute(n, r), Qt.end.fromBufferAttribute(a, r), Qt.applyMatrix4(e);
        const l = new _,
            h = new _;
        cs.distanceSqToSegment(Qt.start, Qt.end, h, l), h.distanceTo(l) < Xs * .5 && t.push({
            point: h,
            pointOnLine: l,
            distance: cs.origin.distanceTo(h),
            object: o,
            face: null,
            faceIndex: r,
            uv: null,
            uv1: null
        })
    }
}

function y1(o, t, e) {
    const s = t.projectionMatrix,
        n = o.matrixWorld,
        a = o._resolution,
        i = o.geometry,
        r = i.attributes.instanceStart,
        c = i.attributes.instanceEnd,
        l = Math.min(i.instanceCount, r.count),
        h = -t.near;
    cs.at(1, os), os.w = 1, os.applyMatrix4(t.matrixWorldInverse), os.applyMatrix4(s), os.multiplyScalar(1 / os.w), os.x *= a.x / 2, os.y *= a.y / 2, os.z = 0, Sa.copy(os), za.multiplyMatrices(t.matrixWorldInverse, n);
    for (let d = 0, u = l; d < u; d++) {
        if (Jt.fromBufferAttribute(r, d), Zt.fromBufferAttribute(c, d), Jt.w = 1, Zt.w = 1, Jt.applyMatrix4(za), Zt.applyMatrix4(za), Jt.z > h && Zt.z > h) continue;
        if (Jt.z > h) {
            const y = Jt.z - Zt.z,
                M = (Jt.z - h) / y;
            Jt.lerp(Zt, M)
        } else if (Zt.z > h) {
            const y = Zt.z - Jt.z,
                M = (Zt.z - h) / y;
            Zt.lerp(Jt, M)
        }
        Jt.applyMatrix4(s), Zt.applyMatrix4(s), Jt.multiplyScalar(1 / Jt.w), Zt.multiplyScalar(1 / Zt.w), Jt.x *= a.x / 2, Jt.y *= a.y / 2, Zt.x *= a.x / 2, Zt.y *= a.y / 2, Qt.start.copy(Jt), Qt.start.z = 0, Qt.end.copy(Zt), Qt.end.z = 0;
        const m = Qt.closestPointToPointParameter(Sa, !0);
        Qt.at(m, Nr);
        const p = qt.lerp(Jt.z, Zt.z, m),
            w = p >= -1 && p <= 1,
            g = Sa.distanceTo(Nr) < Xs * .5;
        if (w && g) {
            Qt.start.fromBufferAttribute(r, d), Qt.end.fromBufferAttribute(c, d), Qt.start.applyMatrix4(n), Qt.end.applyMatrix4(n);
            const y = new _,
                M = new _;
            cs.distanceSqToSegment(Qt.start, Qt.end, M, y), e.push({
                point: M,
                pointOnLine: y,
                distance: cs.origin.distanceTo(M),
                object: o,
                face: null,
                faceIndex: d,
                uv: null,
                uv1: null
            })
        }
    }
}
class M1 extends Ke {
    constructor(t = new Oc, e = new Za({
        color: Math.random() * 16777215
    })) {
        super(t, e), this.isLineSegments2 = !0, this.type = "LineSegments2", this._resolution = new Kt
    }
    computeLineDistances() {
        const t = this.geometry,
            e = t.attributes.instanceStart,
            s = t.attributes.instanceEnd,
            n = new Float32Array(2 * e.count);
        for (let i = 0, r = 0, c = e.count; i < c; i++, r += 2) Or.fromBufferAttribute(e, i), Lr.fromBufferAttribute(s, i), n[r] = r === 0 ? 0 : n[r - 1], n[r + 1] = n[r] + Or.distanceTo(Lr);
        const a = new Oa(n, 2, 1);
        return t.setAttribute("instanceDistanceStart", new yn(a, 1, 0)), t.setAttribute("instanceDistanceEnd", new yn(a, 1, 1)), this
    }
    onBeforeRender(t) {
        t.getViewport(Ta), this._resolution.set(Ta.z, Ta.w)
    }
    raycast(t, e) {
        const s = this.material.worldUnits,
            n = t.camera;
        if (n === null && !s && console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.'), s === !1 && (this._resolution.x === 0 || this._resolution.y === 0)) return;
        const a = t.params.Line2 !== void 0 && t.params.Line2.threshold || 0;
        cs = t.ray;
        const i = this.matrixWorld,
            r = this.geometry;
        Xs = this.material.linewidth + a, r.boundingSphere === null && r.computeBoundingSphere(), Lo.copy(r.boundingSphere).applyMatrix4(i);
        let l;
        if (s) l = Xs * .5;
        else {
            const d = Math.max(n.near, Lo.distanceToPoint(cs.origin));
            l = Cr(n, d, this._resolution)
        }
        if (Lo.radius += l, cs.intersectsSphere(Lo) === !1) return;
        r.boundingBox === null && r.computeBoundingBox(), Oo.copy(r.boundingBox).applyMatrix4(i);
        let h;
        if (s) h = Xs * .5;
        else {
            const d = Math.max(n.near, Oo.distanceToPoint(cs.origin));
            h = Cr(n, d, this._resolution)
        }
        Oo.expandByScalar(h), cs.intersectsBox(Oo) !== !1 && (s ? w1(this, e) : y1(this, n, e))
    }
}
class Lc extends Oc {
    constructor() {
        super(), this.isLineGeometry = !0, this.type = "LineGeometry"
    }
    setPositions(t) {
        const e = t.length - 3,
            s = new Float32Array(2 * e);
        for (let n = 0; n < e; n += 3) s[2 * n] = t[n], s[2 * n + 1] = t[n + 1], s[2 * n + 2] = t[n + 2], s[2 * n + 3] = t[n + 3], s[2 * n + 4] = t[n + 4], s[2 * n + 5] = t[n + 5];
        return super.setPositions(s), this
    }
    setColors(t) {
        const e = t.length - 3,
            s = new Float32Array(2 * e);
        for (let n = 0; n < e; n += 3) s[2 * n] = t[n], s[2 * n + 1] = t[n + 1], s[2 * n + 2] = t[n + 2], s[2 * n + 3] = t[n + 3], s[2 * n + 4] = t[n + 4], s[2 * n + 5] = t[n + 5];
        return super.setColors(s), this
    }
    setFromPoints(t) {
        const e = t.length - 1,
            s = new Float32Array(6 * e);
        for (let n = 0; n < e; n++) s[6 * n] = t[n].x, s[6 * n + 1] = t[n].y, s[6 * n + 2] = t[n].z || 0, s[6 * n + 3] = t[n + 1].x, s[6 * n + 4] = t[n + 1].y, s[6 * n + 5] = t[n + 1].z || 0;
        return super.setPositions(s), this
    }
    fromLine(t) {
        const e = t.geometry;
        return this.setPositions(e.attributes.position.array), this
    }
}
class b1 extends M1 {
    constructor(t = new Lc, e = new Za({
        color: Math.random() * 16777215
    })) {
        super(t, e), this.isLine2 = !0, this.type = "Line2"
    }
}

function x1() {
    return {
        on: !0,
        always: !1,
        onMove: !0,
        alwaysShown: .35,
        size: .07,
        brightness: 1,
        others: .45,
        width: 2.2,
        edge: 3.2,
        edgeShade: .85,
        colour: "#fff3d6",
        reach: 1.7,
        grab: 11,
        linger: 3.5,
        fadeIn: 14,
        fadeOut: 2.5,
        arcTurn: 24,
        stand: 48,
        arcSize: .7,
        knobGap: .12
    }
}

function wf(o, t) {
    const e = t;
    o.section("Camera", "Camera gizmo").bind(e, "on", {
        label: "Gizmo",
        doc: "The gizmo at all."
    }).bind(e, "always", {
        label: "Always",
        doc: "Faintly all the while, not only near the pointer."
    }).bind(e, "onMove", {
        label: "On a move",
        doc: "While a drag moves the view (or a click with the hand), at the ground taken hold of, and after, there, as after a turn."
    }).bind(e, "alwaysShown", {
        label: "Always shown",
        range: {
            min: .05,
            max: 1,
            step: .05
        },
        doc: "How brightly it shows all the while (of its brightest)."
    }).bind(e, "size", {
        label: "Size",
        range: {
            min: .03,
            max: .2,
            step: .005
        },
        doc: "Its ring's radius, a share of the view's height."
    }).bind(e, "brightness", {
        label: "Brightness",
        range: {
            min: .2,
            max: 1,
            step: .05
        },
        doc: "Its brightest."
    }).bind(e, "others", {
        label: "Other handles",
        range: {
            min: 0,
            max: 1,
            step: .05
        },
        doc: "How brightly the handles not under the pointer show."
    }).bind(e, "width", {
        label: "Line width",
        range: {
            min: .5,
            max: 5,
            step: .1
        },
        doc: "Its lines’ width (px)."
    }).bind(e, "edge", {
        label: "Edge width",
        range: {
            min: 1,
            max: 5,
            step: .1
        },
        doc: "Their dark edge, as many times wider."
    }).bind(e, "edgeShade", {
        label: "Edge shade",
        range: {
            min: 0,
            max: 1,
            step: .05
        },
        doc: "How dark the edge is."
    }).bind(e, "colour", {
        label: "Colour",
        doc: "Its colour (CSS)."
    }).bind(e, "reach", {
        label: "Reach",
        range: {
            min: 1,
            max: 4,
            step: .1
        },
        doc: "The pointer within this many of its radii brings it up."
    }).bind(e, "grab", {
        label: "Grab",
        range: {
            min: 4,
            max: 24,
            step: 1
        },
        doc: "A handle is held within this far of its line (px)."
    }).bind(e, "linger", {
        label: "Linger",
        range: {
            min: 0,
            max: 5,
            step: .1
        },
        doc: "How long it stays after a turn or a move, fading (s); held while the pointer’s at it."
    }).bind(e, "fadeIn", {
        label: "Fade in",
        range: {
            min: 1,
            max: 40,
            step: .5
        },
        doc: "How quickly it comes (1/s)."
    }).bind(e, "fadeOut", {
        label: "Fade out",
        range: {
            min: .5,
            max: 30,
            step: .5
        },
        doc: "How quickly it goes (1/s)."
    }).bind(e, "arcTurn", {
        label: "Arc turn",
        range: {
            min: 0,
            max: 80,
            step: 1
        },
        doc: "How far its arc is turned from square on to the camera (degrees)."
    }).bind(e, "stand", {
        label: "Arc stands to",
        range: {
            min: 10,
            max: 89,
            step: 1
        },
        doc: "The tilt (degrees down) past which its arc leans back, to stay an arc."
    }).bind(e, "arcSize", {
        label: "Arc size",
        range: {
            min: .3,
            max: 1.2,
            step: .05
        },
        doc: "Its arc's radius, a share of its ring's."
    }).bind(e, "knobGap", {
        label: "Knob gap",
        range: {
            min: 0,
            max: 1,
            step: .02
        },
        doc: "How far its height knob stands clear over the ring and the arc (radii)."
    })
}
const No = new _(0, 1, 0),
    Ia = Math.PI / 180,
    Br = 64,
    qr = 36,
    Dr = 24,
    k1 = .3,
    v1 = [.125, .625],
    Co = .2,
    Pa = .13,
    Ur = .27;
class A1 {
    constructor(t = x1()) {
        x(this, "group", new ds);
        x(this, "settings");
        x(this, "at", new _);
        x(this, "radius", 0);
        x(this, "radiusPx", 0);
        x(this, "shown", 0);
        x(this, "parts");
        x(this, "colour", "");
        x(this, "p", new _);
        x(this, "q", new _);
        this.settings = t;
        const e = (l, h) => new _(l, 0, h),
            s = (l, h) => new _(l, h, 0),
            n = (l, h, d = 1) => {
                const u = l - k1 * d;
                return [h(Math.cos(u) * 1.18, Math.sin(u) * 1.18), h(Math.cos(l), Math.sin(l)), h(Math.cos(u) * .82, Math.sin(u) * .82)]
            },
            a = [];
        for (let l = 0; l <= Br; l++) {
            const h = l / Br * Math.PI * 2;
            a.push(e(Math.cos(h), Math.sin(h)))
        }
        const i = [];
        for (let l = 0; l <= qr; l++) {
            const h = Co + l / qr * (Math.PI - 2 * Co);
            i.push(s(Math.cos(h), Math.sin(h)))
        }
        const r = [];
        for (let l = 0; l <= Dr; l++) {
            const h = l / Dr * Math.PI * 2;
            r.push(new _(Math.cos(h) * Pa, Math.sin(h) * Pa, 0))
        }
        const c = l => [new _(-.1, l * .2, 0), new _(0, l * Ur, 0), new _(.1, l * .2, 0)];
        this.parts = {
            turn: this.part([a, ...v1.map(l => n(l * Math.PI * 2, e))]),
            tilt: this.part([i, n(Co, s, -1), n(Math.PI - Co, s, 1)]),
            height: this.part([r, c(1), c(-1)])
        }, this.group.visible = !1
    }
    part(t) {
        const e = i => new Za({
                color: i ? new Wt(0, 0, 0) : new Wt(1, 1, 1),
                linewidth: 1,
                transparent: !0,
                depthWrite: !1,
                depthTest: !1,
                worldUnits: !1,
                toneMapped: !1
            }),
            s = e(!1),
            n = e(!0),
            a = new ds;
        a.matrixAutoUpdate = !1;
        for (const i of t) {
            const r = new Lc;
            r.setPositions(i.flatMap(c => [c.x, c.y, c.z]));
            for (const [c, l] of [
                    [n, 7],
                    [s, 7.5]
                ]) {
                const h = new b1(r, c);
                h.renderOrder = l, h.frustumCulled = !1, a.add(h)
            }
        }
        return this.group.add(a), {
            holder: a,
            light: s,
            dark: n,
            points: [t[0]],
            shown: 0
        }
    }
    update(t, e, s, n, a, {
        want: i,
        lit: r
    }) {
        const c = this.settings,
            l = c.on && a ? Math.max(i, c.always ? c.alwaysShown : 0) : 0,
            h = l > this.shown ? c.fadeIn : c.fadeOut;
        if (this.shown += (l - this.shown) * (1 - Math.exp(-t * h)), this.shown < .005 && l === 0 && (this.shown = 0), this.group.visible = this.shown > 0, !this.group.visible || !a) return;
        if (c.colour !== this.colour) {
            this.colour = c.colour;
            for (const u of Object.values(this.parts)) u.light.color.set(c.colour)
        }
        const d = 1 - Math.exp(-t * 12);
        for (const [u, f] of Object.entries(this.parts)) {
            const m = !r || r === u ? 1 : c.others;
            f.shown += (m - f.shown) * d;
            const p = this.shown * f.shown * c.brightness;
            f.light.opacity = p, f.dark.opacity = p * c.edgeShade;
            const w = c.width * (.75 + .25 * f.shown) * n;
            f.light.linewidth = w, f.dark.linewidth = w * c.edge, f.holder.visible = p > .005
        }
        this.place(e, s, a)
    }
    place(t, e, s) {
        const n = this.settings;
        this.at.copy(s);
        const a = t.position.distanceTo(s),
            i = .82 + .18 * Math.min(1, this.shown / .6),
            r = n.size * i * 2 * Math.tan(t.fov * Ia / 2) * Math.max(a, 1);
        this.radius = r, this.radiusPx = n.size * i * e;
        const c = new _().copy(s).addScaledVector(No, .5),
            l = this.parts.turn.holder;
        l.matrix.makeScale(r, r, r).setPosition(c), l.matrixWorldNeedsUpdate = !0;
        const h = t.matrixWorld.elements,
            d = this.q.set(-h[8], 0, -h[10]);
        d.lengthSq() < 1e-8 && d.set(h[4], 0, h[6]), d.normalize();
        const u = new _().crossVectors(d, No),
            f = n.arcTurn * Ia;
        u.multiplyScalar(Math.cos(f)).addScaledVector(d, Math.sin(f));
        const m = new _().crossVectors(u, No).normalize();
        m.dot(d) > 0 && m.negate();
        const p = Math.asin(Math.min(1, Math.max(-1, h[9]))),
            w = Math.max(0, p - n.stand * Ia),
            g = new _().copy(No).multiplyScalar(Math.cos(w)).addScaledVector(m, -Math.sin(w)),
            y = new _().crossVectors(u, g),
            M = this.parts.tilt.holder,
            b = r * n.arcSize;
        M.matrix.makeBasis(u, g, y).scale(this.p.setScalar(b)).setPosition(c), M.matrixWorldNeedsUpdate = !0;
        const A = new _(h[4], h[5], h[6]).normalize(),
            v = Math.max(r * d.dot(A), b * g.dot(A)),
            k = this.parts.height.holder,
            z = this.p.copy(c).addScaledVector(A, v + r * (n.knobGap + Ur));
        k.matrix.makeRotationFromQuaternion(t.quaternion).scale(this.q.setScalar(r)).setPosition(z), k.matrixWorldNeedsUpdate = !0
    }
    screenAt(t, e, s) {
        return this.toScreen(t, e, s)
    }
    toScreen(t, e, s) {
        const n = this.q.copy(t).project(e);
        return n.z > -1 && n.z < 1 ? {
            x: s.left + (n.x + 1) / 2 * s.width,
            y: s.top + (1 - n.y) / 2 * s.height
        } : null
    }
    handleAt(t, e, s, n) {
        if (!this.group.visible || this.shown < .15) return null;
        const a = u => {
                let f = 1 / 0,
                    m = null;
                const p = u.holder.matrix;
                for (const w of u.points) {
                    let g = null,
                        y = null;
                    for (const M of w) {
                        const b = this.p.copy(M).applyMatrix4(p).clone(),
                            A = this.toScreen(b, s, n);
                        if (g && A && y) {
                            const v = A.x - g.x,
                                k = A.y - g.y,
                                z = Math.min(1, Math.max(0, ((t - g.x) * v + (e - g.y) * k) / (v * v + k * k || 1))),
                                S = Math.hypot(t - g.x - v * z, e - g.y - k * z);
                            S < f && (f = S, m = y.clone().lerp(b, z))
                        }
                        g = A, y = b
                    }
                }
                return {
                    least: f,
                    point: m
                }
            },
            i = this.settings.grab,
            r = a(this.parts.height),
            c = this.toScreen(this.p.setFromMatrixPosition(this.parts.height.holder.matrix), s, n);
        if (c && Math.hypot(t - c.x, e - c.y) < Pa * this.radiusPx + i * .5 || r.least <= i) return {
            kind: "height",
            at: this.at.clone()
        };
        const h = a(this.parts.tilt),
            d = a(this.parts.turn);
        return Math.min(h.least, d.least) > i ? null : h.least <= d.least ? {
            kind: "tilt",
            at: this.at.clone()
        } : {
            kind: "turn",
            at: d.point ?? this.at.clone()
        }
    }
    dispose() {
        for (const t of Object.values(this.parts)) {
            t.light.dispose(), t.dark.dispose();
            for (const e of t.holder.children) e.geometry.dispose()
        }
    }
}
const Nc = `url("data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke-linecap="round" stroke-linejoin="round"><g stroke="#000" stroke-opacity="0.55" stroke-width="4"><path d="M19 12a7 7 0 1 1-2.3-5.2"/><path d="M19.5 3.5v4h-4"/></g><g stroke="#fff" stroke-width="2"><path d="M19 12a7 7 0 1 1-2.3-5.2"/><path d="M19.5 3.5v4h-4"/></g><circle cx="12" cy="12" r="1.6" fill="#fff" stroke="#000" stroke-opacity="0.55"/></svg>')}") 12 12, move`,
    S1 = {
        pan: "grabbing",
        orbit: Nc,
        turn: "ew-resize",
        tilt: "ns-resize",
        height: "ns-resize"
    },
    Fa = .4,
    z1 = .8,
    T1 = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Equal", "Minus", "NumpadAdd", "NumpadSubtract"]);
class yf {
    constructor(t, e) {
        x(this, "gizmo");
        x(this, "host");
        x(this, "drag", null);
        x(this, "touches", new Map);
        x(this, "pinch", null);
        x(this, "pointer", null);
        x(this, "shift", !1);
        x(this, "hovered", null);
        x(this, "caster", new S0);
        x(this, "ndcAt", new Kt);
        x(this, "near", !1);
        x(this, "since", 1 / 0);
        x(this, "lastAbout", new _);
        x(this, "held", new Set);
        x(this, "gesture", {
            last: -1 / 0,
            pad: !1
        });
        x(this, "stops", []);
        this.host = t, this.gizmo = new A1(e);
        const s = t.canvas,
            n = c => this.wheel(c),
            a = c => this.key(c),
            i = () => {
                this.held.clear(), this.shift = !1
            },
            r = c => {
                c.button === 1 && c.preventDefault()
            };
        s.addEventListener("wheel", n, {
            passive: !1
        }), s.addEventListener("mousedown", r), window.addEventListener("keydown", a), window.addEventListener("keyup", a), window.addEventListener("blur", i), this.stops.push(() => {
            s.removeEventListener("wheel", n), s.removeEventListener("mousedown", r), window.removeEventListener("keydown", a), window.removeEventListener("keyup", a), window.removeEventListener("blur", i)
        })
    }
    get busy() {
        return !!this.drag || !!this.pinch || !!this.hovered && this.inHand()
    }
    press(t) {
        const e = this.host.camera();
        if (this.shift = t.shiftKey, this.pointer = {
                x: t.clientX,
                y: t.clientY
            }, !e) return !1;
        if (e.poke(), t.pointerType === "touch") {
            if (this.touches.set(t.pointerId, {
                    x: t.clientX,
                    y: t.clientY
                }), this.touches.size === 2) return this.pinchStart(e), !0;
            if (this.touches.size > 2) return !0
        }
        if (this.drag) return !0;
        t.button === 1 && t.preventDefault();
        const s = this.kindFor(t);
        return s ? (this.begin(t, s, e), !0) : !1
    }
    kindFor(t) {
        const e = this.host.looking(),
            s = this.rotating(),
            n = t.button === 0,
            a = t.button === 2 || n && t.ctrlKey && !e;
        return (a || t.button === 1 || n && (e || s || t.shiftKey)) && (this.hover(t.clientX, t.clientY), this.hovered && this.available()) ? this.hovered.kind : a ? t.shiftKey ? "pan" : "orbit" : t.button === 1 ? t.shiftKey ? "orbit" : "pan" : n && s ? t.shiftKey ? "pan" : "orbit" : n && e ? t.shiftKey ? "orbit" : "pan" : n && t.shiftKey ? "orbit" : null
    }
    begin(t, e, s) {
        s.catch(), s.holding = !0;
        const n = this.ndc(t.clientX, t.clientY);
        let a;
        if (e === "pan") {
            const r = s.camera.position,
                c = s.centre.y < r.y - 1 ? s.centre.y : s.ground(r.x, r.z);
            a = this.under(s, n) ?? s.levelAt(n.x, n.y, c)
        } else e === "orbit" ? a = this.pivotAt(s, n) : a = this.gizmo.at.clone();
        const i = {
            id: t.pointerId,
            kind: e,
            x: t.clientX,
            y: t.clientY,
            ground: a
        };
        e === "turn" && this.hovered && (i.ring = this.ringWay(this.hovered.at, a, s)), this.drag = i, this.cursor()
    }
    under(t, e) {
        const s = t.groundAt(e.x, e.y),
            n = this.host.pick;
        if (!n) return s;
        this.caster.setFromCamera(this.ndcAt.set(e.x, e.y), t.camera);
        const a = n(this.caster);
        if (!a) return s;
        if (!s) return a;
        const i = t.camera.position;
        return i.distanceToSquared(a) < i.distanceToSquared(s) ? a : s
    }
    pivotAt(t, e) {
        const s = this.under(t, e),
            n = t.camera.position,
            a = n.distanceTo(t.centre);
        return s && n.distanceTo(s) < a * t.settings.pivotFar ? s : t.centre.clone()
    }
    ringWay(t, e, s) {
        const n = this.host.canvas.getBoundingClientRect(),
            a = new _().subVectors(t, e),
            i = new _(0, 1, 0),
            r = new _,
            c = m => (r.copy(a).applyAxisAngle(i, -m).add(e).project(s.camera), new Kt(r.x * n.width / 2, -r.y * n.height / 2)),
            l = .02,
            h = c(l).sub(c(-l)).divideScalar(2 * l),
            d = h.length();
        if (!(d > 1e-6)) return;
        const u = s.settings,
            f = Math.PI * 2 * u.turnSpeed / Math.max(n.width, 1);
        return {
            way: h.divideScalar(d),
            perRadian: Math.max(d, 1 / (f * u.ringFastest))
        }
    }
    move(t) {
        this.pointer = {
            x: t.clientX,
            y: t.clientY
        }, this.shift = t.shiftKey;
        const e = this.host.camera();
        if (e == null || e.poke(), t.pointerType === "touch" && this.touches.has(t.pointerId) && (this.touches.set(t.pointerId, {
                x: t.clientX,
                y: t.clientY
            }), this.pinch && e)) return this.pinchMove(e), !0;
        const s = this.drag;
        if (!s || s.id !== t.pointerId || !e) return this.hover(t.clientX, t.clientY), this.cursor(), !1;
        const n = t.clientX - s.x,
            a = t.clientY - s.y;
        s.x = t.clientX, s.y = t.clientY;
        const i = this.host.canvas.getBoundingClientRect(),
            r = e.settings,
            c = Math.PI * 2 * r.turnSpeed / Math.max(i.width, 1),
            l = r.tiltSpeed / Math.max(i.height, 1);
        switch (s.kind) {
            case "pan": {
                const h = this.ndc(t.clientX, t.clientY);
                e.grabPan(s.ground, h.x, h.y);
                break
            }
            case "orbit":
                e.orbit(-n * c, a * l, s.ground);
                break;
            case "turn": {
                const h = s.ring,
                    d = h ? (n * h.way.x + a * h.way.y) / h.perRadian : -n * c;
                e.orbit(d, 0, s.ground);
                break
            }
            case "tilt":
                e.orbit(0, a * l, s.ground);
                break;
            case "height":
                e.zoomAt(-a * r.heightSpeed / Math.max(i.height, 1), s.ground, !1);
                break
        }
        return !0
    }
    release(t) {
        const e = this.host.camera();
        if (t.pointerType === "touch" && (this.touches.delete(t.pointerId), this.pinch)) return this.touches.size < 2 && (this.pinch = null, e && (e.holding = !1)), !0;
        const s = this.drag;
        return !s || s.id !== t.pointerId ? !1 : (this.drag = null, e && (e.holding = !1, s.kind === "pan" && e.letGo()), (s.kind !== "pan" || this.gizmo.settings.onMove) && (this.since = 0, this.lastAbout.copy(s.ground)), this.cursor(), !0)
    }
    leave() {
        this.drag || (this.pointer = null, this.near = !1, this.hovered = null)
    }
    pinchState() {
        const [t, e] = [...this.touches.values()];
        return {
            x: (t.x + e.x) / 2,
            y: (t.y + e.y) / 2,
            apart: Math.max(Math.hypot(e.x - t.x, e.y - t.y), 1),
            angle: Math.atan2(e.y - t.y, e.x - t.x)
        }
    }
    pinchStart(t) {
        this.drag = null, t.catch(), t.holding = !0;
        const e = this.pinchState(),
            s = this.ndc(e.x, e.y),
            n = this.under(t, s) ?? t.levelAt(s.x, s.y, t.centre.y);
        this.pinch = {
            ...e,
            ground: n
        }
    }
    pinchMove(t) {
        const e = this.pinch;
        if (!e) return;
        const s = this.pinchState(),
            n = this.ndc(s.x, s.y);
        t.grabPan(e.ground, n.x, n.y), t.zoomAt(Math.log(e.apart / s.apart), e.ground, !0);
        let a = s.angle - e.angle;
        a > Math.PI && (a -= Math.PI * 2), a < -Math.PI && (a += Math.PI * 2), t.orbit(a, 0, e.ground), Object.assign(e, s)
    }
    wheel(t) {
        t.preventDefault();
        const e = this.host.camera();
        if (!e) return;
        const s = e.settings,
            n = this.ndc(t.clientX, t.clientY),
            a = t.deltaMode === 1 ? 16 : t.deltaMode === 2 ? 400 : 1,
            i = t.deltaX * a,
            r = t.deltaY * a,
            c = () => this.under(e, n) ?? e.centre.clone();
        if (t.ctrlKey) {
            e.zoomAt(r * .01 * s.pinchSpeed, c());
            return
        }
        if (s.scrollPans && this.trackpad(t)) {
            const l = this.host.canvas.getBoundingClientRect();
            if (t.shiftKey) {
                const h = Math.PI * 2 * s.turnSpeed / Math.max(l.width, 1),
                    d = s.tiltSpeed / Math.max(l.height, 1);
                e.orbit(i * h, -r * d, e.centre.clone())
            } else {
                const h = this.ndc(t.clientX - i, t.clientY - r),
                    d = (this.under(e, n) ?? e.centre).y;
                e.scrollPan(d, n.x, n.y, h.x, h.y)
            }
            return
        }
        e.zoomAt(r * .0016 * s.zoomSpeed, c())
    }
    trackpad(t) {
        const e = this.gesture,
            s = t.timeStamp - e.last > 160;
        if (e.last = t.timeStamp, !s) return e.pad;
        const n = t.wheelDeltaY;
        return t.deltaMode !== 0 ? e.pad = !1 : n ? e.pad = n === -3 * t.deltaY : e.pad = !0, e.pad
    }
    key(t) {
        this.shift = t.shiftKey;
        const e = t.target;
        if (!(e instanceof HTMLInputElement || e instanceof HTMLTextAreaElement || e instanceof HTMLSelectElement || e instanceof HTMLElement && e.isContentEditable)) {
            if (!T1.has(t.code)) {
                queueMicrotask(() => this.cursor());
                return
            }
            if (t.type === "keydown") {
                if (t.metaKey || t.ctrlKey || t.altKey) return;
                this.held.add(t.code)
            } else this.held.delete(t.code);
            t.preventDefault()
        }
    }
    heldKeys() {
        const t = this.held,
            e = (t.has("ArrowRight") ? 1 : 0) - (t.has("ArrowLeft") ? 1 : 0),
            s = (t.has("ArrowUp") ? 1 : 0) - (t.has("ArrowDown") ? 1 : 0),
            n = (t.has("Minus") || t.has("NumpadSubtract") ? 1 : 0) - (t.has("Equal") || t.has("NumpadAdd") ? 1 : 0);
        return this.shift ? {
            across: 0,
            ahead: 0,
            round: e,
            over: -s,
            inOut: n
        } : {
            across: e,
            ahead: s,
            round: 0,
            over: 0,
            inOut: n
        }
    }
    available() {
        const t = this.gizmo.settings;
        return t.on ? t.always || this.host.looking() || this.rotating() || this.shift || this.lingering() || !!this.drag && this.drag.kind !== "pan" : !1
    }
    lingering() {
        return this.since < this.gizmo.settings.linger
    }
    inHand() {
        return this.available() && (this.host.looking() || this.rotating() || this.shift || !!this.drag && this.drag.kind !== "pan")
    }
    hover(t, e) {
        const s = this.host.camera();
        if (this.hovered = null, this.near = !1, !s) return;
        const n = this.host.canvas.getBoundingClientRect(),
            a = this.gizmo,
            i = a.screenAt(this.standsAt(s), s.camera, n),
            r = a.settings.reach * Math.max(a.settings.size * n.height, 20);
        this.near = !!i && Math.hypot(t - i.x, e - i.y) < r, (this.near || a.settings.always) && (this.hovered = a.handleAt(t, e, s.camera, n))
    }
    standsAt(t) {
        const e = this.drag;
        return e && (e.kind !== "pan" || this.gizmo.settings.onMove) ? e.ground : this.lingering() ? this.lastAbout : t.centre
    }
    cursor() {
        var e;
        const t = ((e = this.drag) == null ? void 0 : e.kind) ?? (this.hovered && this.inHand() ? this.hovered.kind : null);
        this.host.canvas.style.cursor = t ? S1[t] : this.host.looking() ? "grab" : this.rotating() ? Nc : ""
    }
    rotating() {
        var t, e;
        return ((e = (t = this.host).rotating) == null ? void 0 : e.call(t)) ?? !1
    }
    ndc(t, e) {
        const s = this.host.canvas.getBoundingClientRect();
        return {
            x: (t - s.left) / Math.max(s.width, 1) * 2 - 1,
            y: -((e - s.top) / Math.max(s.height, 1)) * 2 + 1
        }
    }
    update(t) {
        var f;
        const e = this.host.camera(),
            s = this.gizmo;
        if (!e) {
            s.group.visible = !1;
            return
        }
        e.keys(this.heldKeys()), e.update(t);
        const n = this.drag,
            a = !!n && n.kind !== "pan",
            i = s.settings,
            r = !!n && n.kind === "pan" && i.onMove;
        this.pointer && !n && this.hover(this.pointer.x, this.pointer.y);
        const c = this.inHand();
        this.lingering() && (this.hovered || c && this.near) ? this.since = Math.min(this.since, i.linger * Fa) : this.since += t;
        const l = this.standsAt(e);
        let h = a ? 1 : r ? .7 : c && this.near ? .8 : 0;
        if (this.lingering()) {
            const m = qt.clamp((this.since / i.linger - Fa) / (z1 - Fa), 0, 1);
            h = Math.max(h, .85 * (1 - m * m * (3 - 2 * m)))
        }
        const d = n && n.kind !== "pan" && n.kind !== "orbit" ? n.kind : c ? ((f = this.hovered) == null ? void 0 : f.kind) ?? null : null,
            u = this.host.canvas.clientHeight || 1;
        s.update(t, e.camera, u, this.host.pixelRatio(), l, {
            want: h,
            lit: d
        })
    }
    dispose() {
        for (const t of this.stops) t();
        this.gizmo.dispose()
    }
}
const I1 = {
        town: 8,
        village: 6,
        hamlet: 3,
        homestead: 2,
        fields: 2,
        bridge: 2,
        road: 1,
        lake: 1,
        river: 1,
        hill: 1,
        grove: 1,
        caravan: 1,
        outpost: 1,
        lookout: 1,
        curio: 4
    },
    Fs = {
        town: 10,
        lookout: 9.5,
        village: 8,
        lake: 7.5,
        caravan: 7.2,
        river: 7,
        outpost: 6.8,
        curio: 6.6,
        hill: 6.5,
        bridge: 6,
        hamlet: 5,
        road: 4.5,
        fields: 4,
        grove: 3.5,
        homestead: 3
    },
    hs = (o, t, e, s) => Math.hypot(o - e, t - s),
    $r = (o, t, e = `${t}s`) => `${o.toLocaleString("en")} ${o===1?t:e}`;

function Yn(o) {
    return o < 950 ? `${Math.max(10,Math.round(o/10)*10)} m` : `${(o/1e3).toFixed(1)} km`
}

function P1(o) {
    const t = o / 1e4;
    return t < 10 ? `${Math.max(.1,Math.round(t*10)/10)} hectares` : `${Math.round(t)} hectares`
}

function ro(o) {
    let t = 0;
    for (let e = 1; e < o.length; e++) t += hs(o[e][0], o[e][1], o[e - 1][0], o[e - 1][1]);
    return t
}

function ks(o, t) {
    const e = o.length;
    if (e === 1) return [o[0][0], o[0][1]];
    if (t <= 0) {
        const [r, c] = [o[0], o[1]], l = hs(r[0], r[1], c[0], c[1]) || 1;
        return [r[0] + (r[0] - c[0]) / l * -t, r[1] + (r[1] - c[1]) / l * -t]
    }
    let s = t;
    for (let r = 1; r < e; r++) {
        const c = o[r - 1],
            l = o[r],
            h = hs(c[0], c[1], l[0], l[1]);
        if (s <= h && h > 0) return [c[0] + (l[0] - c[0]) * s / h, c[1] + (l[1] - c[1]) * s / h];
        s -= h
    }
    const n = o[e - 2],
        a = o[e - 1],
        i = hs(n[0], n[1], a[0], a[1]) || 1;
    return [a[0] + (a[0] - n[0]) / i * s, a[1] + (a[1] - n[1]) / i * s]
}

function na(o, t) {
    const e = ro(o),
        s = Math.max(1, Math.round(e / t)),
        n = [];
    for (let a = 0; a <= s; a++) n.push(ks(o, e * a / s));
    return n
}

function Ka(o, t = 2) {
    let e = o;
    for (let s = 0; s < t; s++) e = e.map((a, i) => {
        if (i === 0 || i === e.length - 1) return [a[0], a[1]];
        const r = e[i - 1],
            c = e[i + 1];
        return [(r[0] + 2 * a[0] + c[0]) / 4, (r[1] + 2 * a[1] + c[1]) / 4]
    });
    return e
}
const di = 120;

function F1(o) {
    const t = di,
        e = o.size / t,
        s = new Uint8Array(t * t);
    for (let i = 0; i < t; i++)
        for (let r = 0; r < t; r++) s[i * t + r] = o.lake((r + .5) * e, (i + .5) * e) ? 1 : 0;
    const n = [],
        a = new Uint8Array(t * t);
    for (let i = 0; i < t * t; i++) {
        if (!s[i] || a[i]) continue;
        const r = [i];
        a[i] = 1;
        let c = !1,
            l = 0,
            h = 0;
        for (let w = 0; w < r.length; w++) {
            const g = r[w],
                y = g % t,
                M = (g - y) / t;
            l += y, h += M, (y === 0 || M === 0 || y === t - 1 || M === t - 1) && (c = !0);
            for (const [b, A] of [
                    [1, 0],
                    [-1, 0],
                    [0, 1],
                    [0, -1]
                ]) {
                const v = y + b,
                    k = M + A;
                if (v < 0 || k < 0 || v >= t || k >= t) continue;
                const z = k * t + v;
                !s[z] || a[z] || (a[z] = 1, r.push(z))
            }
        }
        const d = l / r.length,
            u = h / r.length;
        let f = r[0],
            m = 1 / 0;
        for (const w of r) {
            const g = w % t,
                y = (w - g) / t,
                M = (g - d) ** 2 + (y - u) ** 2;
            M < m && (m = M, f = w)
        }
        const p = f % t;
        n.push({
            x: (p + .5) * e,
            z: ((f - p) / t + .5) * e,
            area: r.length * e * e,
            edge: c
        })
    }
    return n.sort((i, r) => r.area - i.area)
}

function E1(o) {
    const t = di,
        e = o.size / t,
        s = l => {
            const h = l % t;
            return [(h + .5) * e, ((l - h) / t + .5) * e]
        },
        n = new Uint8Array(t * t);
    for (let l = 0; l < t * t; l++) {
        const [h, d] = s(l);
        n[l] = !o.lake(h, d) && o.river(h, d) < e * .75 ? 1 : 0
    }
    const a = l => {
        const h = new Int32Array(t * t).fill(-1),
            d = new Int32Array(t * t).fill(-1),
            u = [l];
        h[l] = 0;
        let f = l;
        for (let m = 0; m < u.length; m++) {
            const p = u[m];
            f = p;
            const w = p % t,
                g = (p - w) / t;
            for (let y = -1; y <= 1; y++)
                for (let M = -1; M <= 1; M++) {
                    if (!M && !y) continue;
                    const b = w + M,
                        A = g + y;
                    if (b < 0 || A < 0 || b >= t || A >= t) continue;
                    const v = A * t + b;
                    !n[v] || h[v] >= 0 || (h[v] = h[p] + 1, d[v] = p, u.push(v))
                }
        }
        return {
            last: f,
            back: d,
            reached: u
        }
    };
    let i = [];
    const r = new Uint8Array(t * t);
    for (let l = 0; l < t * t; l++) {
        if (!n[l] || r[l]) continue;
        const h = a(l);
        for (const f of h.reached) r[f] = 1;
        const d = a(h.last),
            u = [];
        for (let f = d.last; f >= 0; f = d.back[f]) u.push(f);
        u.length > i.length && (i = u)
    }
    if (i.length * e < 400) return null;
    const c = i.map(l => {
        const [h, d] = s(l);
        let u = h,
            f = d,
            m = o.river(h, d);
        for (let p = -2; p <= 2; p++)
            for (let w = -2; w <= 2; w++) {
                const g = h + w * e / 4,
                    y = d + p * e / 4,
                    M = o.river(g, y);
                M < m && (m = M, u = g, f = y)
            }
        return [u, f]
    });
    return na(Ka(na(c, 40), 3), 20)
}

function j1(o, t = 160, e = 320) {
    const s = ro(o);
    if (s < 2 * e) return {
        at: s / 2,
        turn: 0
    };
    let n = s / 2,
        a = -1;
    for (let i = e; i <= s - e; i += 20) {
        const r = ks(o, i - t),
            c = ks(o, i),
            l = ks(o, i + t),
            h = Math.abs(Math.atan2((c[0] - r[0]) * (l[1] - c[1]) - (c[1] - r[1]) * (l[0] - c[0]), (c[0] - r[0]) * (l[0] - c[0]) + (c[1] - r[1]) * (l[1] - c[1])));
        h > a && (a = h, n = i)
    }
    return {
        at: n,
        turn: Math.max(0, a)
    }
}

function H1(o) {
    const t = di,
        e = o.size / t;
    let s = {
        x: o.size / 2,
        z: o.size / 2,
        height: -1 / 0
    };
    for (let n = 4; n < t - 4; n++)
        for (let a = 4; a < t - 4; a++) {
            const i = (a + .5) * e,
                r = (n + .5) * e,
                c = o.height(i, r);
            c > s.height && (s = {
                x: i,
                z: r,
                height: c
            })
        }
    return s
}

function Bo(o, t, e, s) {
    let n = null,
        a = s;
    for (const i of o) {
        if (!i.name) continue;
        const r = hs(i.x, i.z, t, e) - (i.kind === "town" ? 200 : 0);
        r < a && (a = r, n = i)
    }
    return n
}

function R1(o) {
    const t = [],
        e = o.points;
    let s = 0,
        n = -1,
        a = 0;
    for (let i = 0; i < e.length; i++) {
        i > 0 && (s += hs(e[i][0], e[i][1], e[i - 1][0], e[i - 1][1]));
        const r = !!o.bridge[i];
        if (r && n < 0 && (n = i, a = s), n >= 0 && (!r || i === e.length - 1)) {
            const c = r ? s : s - hs(e[i][0], e[i][1], e[i - 1][0], e[i - 1][1]),
                l = (a + c) / 2,
                [h, d] = ks(e, l);
            t.push({
                at: l,
                length: Math.max(c - a, 8),
                x: h,
                z: d
            }), n = -1
        }
    }
    return t
}

function Mf(o, t) {
    const e = [],
        s = t.groups;
    for (const h of s) {
        if (h.kind === "fields") {
            if (h.fields < 1) continue;
            const u = Bo(s, h.x, h.z, 700);
            e.push({
                kind: "fields",
                x: h.x,
                z: h.z,
                reach: Math.max(h.reach, 120),
                title: u ? `Fields by ${u.name}` : "Farmland",
                note: $r(h.fields, "field"),
                weight: Fs.fields + Math.min(1, h.fields / 40)
            });
            continue
        }
        if (!h.name) continue;
        const d = h.homes > 0 ? `, ${$r(h.homes,"home")}` : "";
        e.push({
            kind: h.kind,
            x: h.x,
            z: h.z,
            reach: h.reach,
            title: h.name,
            note: h.kind === "homestead" ? "homestead" : `${h.kind}${d}`,
            weight: Fs[h.kind] + Math.min(1, h.homes / 400)
        })
    }
    let n = null;
    for (const h of t.roads) {
        if (h.kind === "track" || h.points.length < 2) continue;
        const d = R1(h);
        for (const f of d) {
            const m = Bo(s, f.x, f.z, 600);
            e.push({
                kind: "bridge",
                x: f.x,
                z: f.z,
                reach: Math.max(60, f.length),
                title: m ? `The bridge by ${m.name}` : "A bridge",
                note: `${Yn(f.length)} over the water`,
                line: Ka(na(h.points, 20), 2),
                focus: f.at,
                weight: Fs.bridge + Math.min(1, f.length / 120)
            })
        }
        const u = ro(h.points);
        h.kind === "road" && !d.length && u > ((n == null ? void 0 : n.length) ?? 500) && (n = {
            road: h,
            length: u
        })
    }
    if (n) {
        const {
            road: h,
            length: d
        } = n, [u, f] = ks(h.points, d / 2), m = h.points[0], p = h.points[h.points.length - 1], w = Bo(s, m[0], m[1], 500), g = Bo(s, p[0], p[1], 500), y = w && g && w !== g ? `The road from ${w.name} to ${g.name}` : w || g ? `The road to ${(w??g).name}` : "The long road";
        e.push({
            kind: "road",
            x: u,
            z: f,
            reach: 200,
            title: y,
            note: Yn(d),
            line: Ka(na(h.points, 20), 2),
            focus: d / 2,
            weight: Fs.road
        })
    }
    const a = F1(o).filter(h => h.area > 6e3),
        i = a.find(h => !h.edge) ?? a[0];
    if (i) {
        const h = i.area < 25e3;
        e.push({
            kind: "lake",
            x: i.x,
            z: i.z,
            reach: Math.sqrt(i.area / Math.PI),
            title: i.edge ? "The open water" : h ? "The pond" : "The lake",
            note: i.edge ? "at the board’s edge" : P1(i.area),
            weight: Fs.lake - (i.edge ? 2 : 0)
        })
    }
    const r = E1(o);
    if (r) {
        const h = j1(r),
            [d, u] = ks(r, h.at);
        e.push({
            kind: "river",
            x: d,
            z: u,
            reach: 200,
            title: h.turn > .5 ? "The river’s bend" : "The river",
            note: `${Yn(ro(r))} across the board`,
            line: r,
            focus: h.at,
            weight: Fs.river
        })
    }
    const c = H1(o);
    return c.height > 25 && e.push({
        kind: "hill",
        x: c.x,
        z: c.z,
        reach: 260,
        title: "The highest hill",
        note: `${Math.round(c.height)} m`,
        weight: Fs.hill
    }), t.groves.filter(h => o.canopy(h.x, h.z) > 0).sort((h, d) => d.r - h.r).forEach((h, d) => {
        e.push({
            kind: "grove",
            x: h.x,
            z: h.z,
            reach: h.r,
            title: d === 0 ? "A grove" : "Another grove",
            note: `forest, ${Yn(h.r*2)} across`,
            weight: Fs.grove - d * .1
        })
    }), e
}

function bf(o, t) {
    const e = !o.some(i => i.kind === "town" || i.kind === "village" || i.kind === "hamlet"),
        s = [...o].sort((i, r) => r.weight - i.weight),
        n = [],
        a = new Map;
    for (const i of s) {
        if (n.length >= t) break;
        const r = a.get(i.kind) ?? 0,
            c = i.kind === "grove" && e ? 2 : I1[i.kind];
        r >= c || n.some(h => hs(h.x, h.z, i.x, i.z) < Math.max(250, h.reach * .8)) || (n.push(i), a.set(i.kind, r + 1))
    }
    return n
}

function xf(o, t) {
    const e = [...o],
        s = [];
    let [n, a] = t;
    for (; e.length;) {
        let r = 0,
            c = 1 / 0;
        e.forEach((h, d) => {
            const u = hs(n, a, h.x, h.z);
            u < c && (c = u, r = d)
        });
        const [l] = e.splice(r, 1);
        s.push(l), n = l.x, a = l.z
    }
    const i = (r, c) => hs(r.x, r.z, c.x, c.z);
    for (let r = 0; r < 20; r++) {
        let c = !1;
        for (let l = 1; l < s.length - 1; l++)
            for (let h = l + 1; h < s.length; h++) {
                const d = i(s[l - 1], s[l]) + (h + 1 < s.length ? i(s[h], s[h + 1]) : 0);
                i(s[l - 1], s[h]) + (h + 1 < s.length ? i(s[l], s[h + 1]) : 0) < d - 1e-6 && (s.splice(l, h - l + 1, ...s.slice(l, h + 1).reverse()), c = !0)
            }
        if (!c) break
    }
    return s
}
const O1 = {
        stop: 8,
        height: 1,
        clearance: 24,
        overTrees: 12,
        inland: 0,
        climb: 1
    },
    uo = Math.PI / 180,
    pn = .05,
    L1 = 11 * uo,
    N1 = 35 * uo,
    C1 = 24 * uo,
    re = (o, t, e) => Math.min(e, Math.max(t, o)),
    Dt = (o, t, e) => o + (t - o) * e,
    Cc = o => {
        const t = re(o, 0, 1);
        return t * t * (3 - 2 * t)
    },
    fo = (o, t) => Math.atan2(Math.sin(t - o), Math.cos(t - o));

function zn(o, t) {
    const e = o[0] - t[0],
        s = o[1] - t[1],
        n = o[2] - t[2],
        a = Math.hypot(e, n);
    return {
        eye: [o[0], o[1], o[2]],
        yaw: Math.atan2(e, n),
        pitch: Math.atan2(s, a),
        dist: Math.max(1, Math.hypot(a, s))
    }
}

function _o(o) {
    const t = Math.cos(o.pitch) * o.dist;
    return [o.eye[0] - Math.sin(o.yaw) * t, o.eye[1] - Math.sin(o.pitch) * o.dist, o.eye[2] - Math.cos(o.yaw) * t]
}
const Bc = {
    town: {
        out: o => o * 1.15 + 100,
        up: .38,
        close: .8,
        rise: .85,
        look: 8,
        seconds: 1.15
    },
    village: {
        out: o => o * 1.3 + 100,
        up: .36,
        close: .85,
        rise: .9,
        look: 6,
        seconds: 1
    },
    hamlet: {
        out: () => 320,
        up: .34,
        close: .8,
        rise: .9,
        look: 4,
        seconds: .9
    },
    homestead: {
        out: () => 210,
        up: .36,
        close: .72,
        rise: .85,
        look: 3,
        seconds: .75
    },
    fields: {
        out: o => o * 1.2 + 160,
        up: .6,
        close: .9,
        rise: 1,
        look: 0,
        seconds: .8
    },
    lake: {
        out: o => re(o * 1.2 + 60, 260, 800),
        up: .16,
        close: 1,
        rise: 1.15,
        look: 0,
        seconds: 1
    },
    hill: {
        out: () => 430,
        up: .13,
        close: .85,
        rise: 2.4,
        look: -20,
        seconds: 1
    },
    grove: {
        out: o => o * 1.2 + 140,
        up: .34,
        close: .85,
        rise: .9,
        look: 22,
        seconds: .75
    },
    caravan: {
        out: () => 170,
        up: .28,
        close: .75,
        rise: .85,
        look: 3,
        seconds: .85
    },
    outpost: {
        out: o => o * 1.4 + 130,
        up: .32,
        close: .8,
        rise: .9,
        look: 10,
        seconds: .9
    },
    curio: {
        out: o => o * 1.6 + 110,
        up: .3,
        close: .78,
        rise: .9,
        look: 4,
        seconds: .85
    },
    lookout: {
        out: () => 150,
        up: .2,
        close: .7,
        rise: .8,
        look: 2,
        seconds: 1.15
    },
    bridge: {
        out: () => 190,
        up: .32,
        close: .8,
        rise: .9,
        look: 3,
        seconds: .8
    },
    road: {
        out: () => 260,
        up: .32,
        close: .8,
        rise: .9,
        look: 0,
        seconds: .8
    },
    river: {
        out: () => 260,
        up: .28,
        close: .85,
        rise: .9,
        look: 0,
        seconds: .9
    }
};

function kf(o) {
    return Bc[o.kind].out(o.reach)
}
const Us = {
        back: 100,
        ahead: 170,
        up: 52,
        fastest: 62,
        least: 220
    },
    Gr = 18 * uo,
    ua = .25;

function B1(o, t, e, s, n, a = 1) {
    const i = Bc[t.kind],
        r = n.stop * i.seconds,
        c = o.height(t.x, t.z),
        l = Math.atan2(e[0] - t.x, e[1] - t.z);
    let h = s ? fo(l, Math.atan2(t.x - s[0], t.z - s[1])) : a * 100 * uo;
    h = (Math.abs(h) < .001 ? a : Math.sign(h)) * re(Math.abs(h), N1, L1 * r);
    const u = i.out(t.reach),
        f = Math.max(35, u * i.up) * n.height,
        m = [t.x, t.aim ?? c + i.look, t.z],
        p = t.aim === void 0 ? 0 : t.reach,
        w = [],
        g = Math.max(2, Math.round(r / ua));
    for (let y = 0; y <= g; y++) {
        const M = y / g,
            b = l + h * M,
            A = u * Dt(1, i.close, M),
            v = f * Dt(1, i.rise, M),
            k = [t.x + Math.sin(b) * A, c + v, t.z + Math.cos(b) * A];
        w.push({
            ...zn(k, m),
            t: r * M,
            subject: !0,
            clear: p
        })
    }
    return w
}

function q1(o, t, e, s) {
    if (!t.line || t.line.length < 2) return null;
    let n = t.line;
    const a = ro(n);
    if (a < Us.least) return null;
    let i = re(t.focus ?? a / 2, 0, a);
    const r = n[0],
        c = n[n.length - 1];
    Math.hypot(c[0] - e[0], c[1] - e[1]) < Math.hypot(r[0] - e[0], r[1] - e[1]) && (n = [...n].reverse(), i = a - i);
    const l = s.stop,
        h = Math.max(2, Math.round(l / ua)),
        d = m => {
            const p = re(i - m * .4, 0, a - m),
                w = [];
            for (let g = 0; g <= h; g++) {
                const y = g / h,
                    M = p + m * y,
                    [b, A] = ks(n, M - Us.back),
                    [v, k] = ks(n, M + Us.ahead),
                    z = o.height(v, k),
                    S = [b, Math.max(o.height(b, A), z) + Us.up * s.height, A],
                    I = [v, z + 2, k];
                w.push({
                    ...zn(S, I),
                    t: l * y,
                    subject: !0
                })
            }
            return w
        };
    let u = Math.min(a, Us.fastest * l),
        f = d(u);
    for (let m = 0; m < 3; m++) {
        let p = 0;
        for (let w = 1; w < f.length; w++) p = Math.max(p, Math.abs(fo(f[w - 1].yaw, f[w].yaw)) / (l / h));
        if (p <= Gr || u <= Us.least) break;
        u = Math.max(Us.least, u * Gr / p), f = d(u)
    }
    return f
}

function _r(o, t) {
    const e = Math.hypot(t.eye[0] - o.eye[0], t.eye[1] - o.eye[1], t.eye[2] - o.eye[2]),
        s = Math.abs(fo(o.yaw, t.yaw));
    return re(Math.max(3.5 + 3.6 * Math.log(1 + e / 500), 1.5 * s / C1), 3, 14)
}
const qc = o => o - .85 * Math.sin(2 * Math.PI * o) / (2 * Math.PI);

function D1(o, t, e, s = 1) {
    const n = Math.hypot(t.eye[0] - o.eye[0], t.eye[2] - o.eye[2]),
        a = Math.abs(t.eye[1] - o.eye[1]),
        i = Math.min(450, n * .11) * Math.max(0, 1 - a / (n * .2 + 1)) * s,
        r = fo(o.yaw, t.yaw),
        c = [],
        l = Math.max(2, Math.round(e / ua));
    for (let h = 1; h < l; h++) {
        const d = h / l,
            u = qc(d),
            f = Cc(d);
        c.push({
            eye: [Dt(o.eye[0], t.eye[0], u), Dt(o.eye[1], t.eye[1], u) + i * Math.sin(Math.PI * u), Dt(o.eye[2], t.eye[2], u)],
            yaw: o.yaw + r * f,
            pitch: Dt(o.pitch, t.pitch, f),
            dist: o.dist * Math.pow(t.dist / o.dist, f),
            t: e * d,
            subject: !1
        })
    }
    return c
}

function $s(o, t, e = 3) {
    let s = o;
    const n = o.length;
    for (let a = 0; a < e; a++) {
        const i = new Float32Array(n);
        let r = 0;
        const c = l => s[re(l, 0, n - 1)];
        for (let l = -t; l <= t; l++) r += c(l);
        for (let l = 0; l < n; l++) i[l] = r / (2 * t + 1), r += c(l + t + 1) - c(l - t);
        s = i
    }
    return s
}

function U1(o, t) {
    const e = o.length,
        s = new Float32Array(e);
    for (let n = 0; n < e; n++) {
        let a = -1 / 0;
        for (let i = Math.max(0, n - t); i <= Math.min(e - 1, n + t); i++) o[i] > a && (a = o[i]);
        s[n] = a
    }
    return s
}
const $1 = [
    [0, 0],
    [25, 0],
    [-25, 0],
    [0, 25],
    [0, -25],
    [42, 42],
    [-42, 42],
    [42, -42],
    [-42, -42]
];

function G1(o, t, e, s) {
    let n = -1 / 0;
    for (const [a, i] of $1) {
        const r = o.height(t + a, e + i),
            c = o.canopy(t + a, e + i);
        n = Math.max(n, r + s.clearance, c > 0 ? r + c + s.overTrees : -1 / 0)
    }
    return n
}

function _1(o, t, e, s = 0) {
    let n = 0;
    const a = 14;
    for (let i = 1; i <= a; i++) {
        const r = .8 * i / a,
            c = Dt(t[0], e[0], r),
            l = Dt(t[2], e[2], r);
        if (s > 0 && Math.hypot(c - e[0], l - e[2]) < s) continue;
        const h = Dt(t[1], e[1], r),
            d = o.height(c, l) + 3;
        d > h && (n = Math.max(n, (d - h) / (1 - r)))
    }
    return Math.min(n, 200)
}

function vf(o, t, e, s, n, a = O1) {
    const i = [],
        r = [],
        c = [];
    let l = 0;
    const h = a.inland,
        d = o.size - a.inland,
        u = (A, v, k, z = 0) => {
            let S = A;
            if (h > 0) {
                const P = re(S.eye[0], h, d),
                    j = re(S.eye[2], h, d);
                (P !== S.eye[0] || j !== S.eye[2]) && (S = zn([P, S.eye[1], j], _o(S)))
            }
            const I = i[i.length - 1],
                T = I ? I.yaw + fo(I.yaw, S.yaw) : S.yaw;
            i.push({
                eye: S.eye,
                yaw: T,
                pitch: S.pitch,
                dist: S.dist,
                t: v,
                subject: k,
                clear: z
            })
        },
        f = (A, v = 1) => {
            const k = i[i.length - 1],
                z = _r(k, A) * v;
            for (const S of D1(k, A, z, a.climb)) u(S, l + S.t, !1);
            return l += z, z
        };
    if (u(e, 0, !1), l = 1.25, u(e, l, !1), t.forEach((A, v) => {
            const k = i[i.length - 1],
                z = [k.eye[0], k.eye[2]],
                S = t[v + 1],
                I = S ? [S.x, S.z] : s ? [s.x, s.z] : [o.size / 2, o.size / 2],
                T = q1(o, A, z, a),
                P = T ?? B1(o, A, z, I, a, v % 2 ? -1 : 1);
            if (v === 0) {
                const H = P[0],
                    L = e.eye[0] - H.eye[0],
                    C = e.eye[2] - H.eye[2],
                    q = Math.hypot(L, C);
                if (q > 1800) {
                    const O = re(H.eye[0] + L / q * 700, 0, o.size),
                        D = re(H.eye[2] + C / q * 700, 0, o.size),
                        B = [O, o.height(O, D) + 75 * a.height, D],
                        $ = zn(B, _o(H));
                    f($), u($, l, !1), f(H, 1.2)
                } else f(H)
            } else f(P[0]);
            const j = l;
            for (const H of P) u(H, j + H.t, !0, H.clear);
            l = j + P[P.length - 1].t, c.push({
                kind: T ? "run" : "arc",
                from: j,
                to: l,
                title: A.title
            }), r.push({
                from: j - .6,
                to: l - .4,
                title: A.title,
                note: A.note
            })
        }), !s) {
        const A = i[i.length - 1];
        return l += 1.2, u(A, l, !1), Wr(o, i, l, r, c, a)
    }
    const m = i[i.length - 1],
        p = Math.cos(s.pitch) * s.distance,
        w = {
            eye: [s.x + Math.sin(m.yaw) * p, s.y + Math.sin(s.pitch) * s.distance, s.z + Math.cos(m.yaw) * p],
            yaw: m.yaw,
            pitch: s.pitch,
            dist: s.distance
        },
        g = l,
        y = _r(m, w),
        M = _o(m),
        b = Math.round(y / ua);
    for (let A = 1; A < b; A++) {
        const v = A / b,
            k = qc(v),
            z = Cc(v),
            S = [Dt(m.eye[0], w.eye[0], k), Dt(m.eye[1], w.eye[1], k), Dt(m.eye[2], w.eye[2], k)],
            I = [Dt(M[0], s.x, z), Dt(M[1], s.y, z), Dt(M[2], s.z, z)];
        u(zn(S, I), g + y * v, !1)
    }
    return l += y, u(w, l, !1), l += 1.6, u(w, l, !1), c.push({
        kind: "reveal",
        from: g,
        to: l,
        title: n.title
    }), r.push({
        from: g + y * .4,
        to: l,
        ...n
    }), Wr(o, i, l, r, c, a)
}

function Wr(o, t, e, s, n, a) {
    const i = Math.ceil(e / pn) + 1,
        r = new Float32Array(i),
        c = new Float32Array(i),
        l = new Float32Array(i);
    let h = new Float32Array(i),
        d = new Float32Array(i),
        u = new Float32Array(i);
    const f = new Uint8Array(i),
        m = new Float32Array(i);
    let p = 0;
    for (let S = 0; S < i; S++) {
        const I = Math.min(e, S * pn);
        for (; p < t.length - 2 && t[p + 1].t <= I;) p++;
        const T = t[p],
            P = t[Math.min(p + 1, t.length - 1)],
            j = P.t > T.t ? re((I - T.t) / (P.t - T.t), 0, 1) : 0;
        r[S] = Dt(T.eye[0], P.eye[0], j), c[S] = Dt(T.eye[1], P.eye[1], j), l[S] = Dt(T.eye[2], P.eye[2], j), h[S] = Dt(T.yaw, P.yaw, j), d[S] = Dt(T.pitch, P.pitch, j), u[S] = T.dist * Math.pow(P.dist / T.dist, j), f[S] = T.subject && P.subject ? 1 : 0, m[S] = f[S] ? Math.min(T.clear ?? 0, P.clear ?? 0) : 0
    }
    const w = Math.round(.4 / pn),
        g = $s(r, w),
        y = $s(c, w),
        M = $s(l, w);
    h = $s(h, w), d = $s(d, w), u = $s(u, w);
    const b = new Float32Array(i),
        A = [];
    for (let S = 0; S < i; S++) {
        const I = [g[S], y[S], M[S]],
            T = _o({
                eye: I,
                yaw: h[S],
                pitch: d[S],
                dist: u[S]
            });
        A.push(T);
        let P = G1(o, I[0], I[2], a) - I[1];
        f[S] && (P = Math.max(P, _1(o, I, T, m[S]))), b[S] = Math.max(0, P)
    }
    const v = Math.round(.5 / pn),
        k = $s(U1(b, 2 * v + 1), v, 2),
        z = new Float32Array(i * 3);
    for (let S = 0; S < i; S++) {
        const I = [g[S], y[S] + k[S], M[S]];
        if (z.set(I, S * 3), k[S] > .001) {
            const T = zn(I, A[S]);
            d[S] = T.pitch, u[S] = T.dist
        }
    }
    return {
        length: (i - 1) * pn,
        step: pn,
        count: i,
        eye: z,
        yaw: h,
        pitch: d,
        dist: u,
        captions: s,
        shots: n
    }
}

function W1(o, t, e, s, n) {
    return t + .5 * n * (e - o + n * (2 * o - 5 * t + 4 * e - s + n * (3 * (t - e) + s - o)))
}

function Af(o, t) {
    const e = re(t / o.step, 0, o.count - 1),
        s = Math.min(o.count - 2, Math.floor(e)),
        n = e - s,
        a = r => re(r, 0, o.count - 1),
        i = (r, c = 1, l = 0) => W1(r[a(s - 1) * c + l], r[a(s) * c + l], r[a(s + 1) * c + l], r[a(s + 2) * c + l], n);
    return {
        eye: [i(o.eye, 3, 0), i(o.eye, 3, 1), i(o.eye, 3, 2)],
        yaw: i(o.yaw),
        pitch: i(o.pitch),
        dist: Math.max(1, i(o.dist))
    }
}

function Sf(o, t) {
    for (const e of o.captions)
        if (t >= e.from && t < e.to) return e;
    return null
}

function zf(o, t, e, s, n = 0) {
    const a = re(o.pitch, e, s),
        [i, r, c] = o.eye,
        l = Math.cos(a),
        h = -Math.sin(o.yaw) * l,
        d = -Math.cos(o.yaw) * l;
    let u = 0,
        f = 1 / 0;
    for (const [p, w] of [
            [i, h],
            [c, d]
        ]) {
        if (Math.abs(w) < 1e-9) continue;
        const g = (n - p) / w,
            y = (t - n - p) / w;
        u = Math.max(u, Math.min(g, y)), f = Math.min(f, Math.max(g, y))
    }
    const m = Math.max(1, f >= u ? re(o.dist, u, f) : o.dist);
    return {
        x: i + h * m,
        y: r - Math.sin(a) * m,
        z: c + d * m,
        distance: m,
        yaw: o.yaw,
        pitch: a
    }
}
const qo = {
    from: 6.2,
    to: 17.3
};

function Tf(o, t, e) {
    if (o < qo.from || o >= qo.to) return o;
    const s = Math.min(1, (qo.to - o) / .5);
    return Math.min(qo.to, o + e / 60 * t * Math.max(s, .02))
}
const V1 = 48,
    Gn = (o, t, e = `${t}s`) => `${o.toLocaleString("en")} ${o===1?t:e}`;

function If(o) {
    const t = o.size,
        e = n => Math.min(t, Math.max(0, n)),
        s = {
            face: 0,
            i: 0,
            j: 0
        };
    return {
        size: t,
        height: (n, a) => o.height(e(n), e(a)),
        lake: (n, a) => {
            const i = o.shore(e(n), e(a));
            return !!i && i.lake && i.from < 0
        },
        river: (n, a) => o.riverEdge(e(n), e(a)) * Vt,
        canopy: (n, a) => o.land.kept(o.cellAt(e(n), e(a), s)) > .3 ? V1 : 0
    }
}

function Pf(o) {
    var a;
    const t = o.board,
        e = o.projectParts(),
        s = {
            groups: [],
            roads: [],
            groves: ((t == null ? void 0 : t.groves) ?? []).map(i => ({
                x: i.x,
                z: i.z,
                r: Math.max(...i.lobes.map(([r, c, l]) => Math.hypot(r - i.x, c - i.z) + l))
            }))
        };
    if (!e) return s;
    const n = ((a = e.towns.last) == null ? void 0 : a.lots) ?? [];
    for (const i of e.groups.values()) {
        const r = i.steads.map(d => e.steads.steads.get(d)).filter(d => !!d && !d.going),
            c = r.filter(d => d.fieldsOnly),
            l = c.reduce((d, u) => {
                var f;
                return d + (((f = u.plots) == null ? void 0 : f.length) ?? 1)
            }, 0),
            h = {
                kind: i.kind,
                x: i.x,
                z: i.z,
                name: e.nameOf(i),
                homes: r.length - c.length,
                fields: l,
                reach: i.kind === "hamlet" ? 220 : 110
            };
        if (i.kind === "village" || i.kind === "town") {
            h.reach = i.reach ?? (i.kind === "town" ? o.settings.townReach : o.settings.villageReach), h.homes = 0;
            for (const d of n) d.use !== "home" && d.use !== "terrace" || Math.hypot(d.at[0] - i.x, d.at[1] - i.z) > h.reach * 1.25 || (h.homes += d.use === "terrace" ? 1 + d.extras.length : 1)
        } else if (i.kind === "fields") {
            if (!c.length) continue;
            h.x = c.reduce((d, u) => d + u.x, 0) / c.length, h.z = c.reduce((d, u) => d + u.z, 0) / c.length, h.reach = Math.max(...c.map(d => Math.hypot(d.x - h.x, d.z - h.z) + (d.metres ?? $e) / 2))
        }
        s.groups.push(h)
    }
    for (const i of e.roads.roads.values()) i.going || s.roads.push({
        kind: i.kind,
        points: i.points,
        bridge: i.bridge
    });
    return s
}

function Ff(o, t) {
    var r;
    const e = o.counts(),
        n = [e.places.town && Gn(e.places.town, "town"), e.places.village && Gn(e.places.village, "village"), e.places.hamlet && Gn(e.places.hamlet, "hamlet"), e.places.homestead && Gn(e.places.homestead, "homestead"), e.fields && Gn(e.fields, "field")].filter(c => !!c).slice(0, 3).join(", "),
        a = e.km >= .1 ? `${e.km.toFixed(1)} km of road` : "",
        i = [n, a].filter(Boolean).join(" · ") || `${Yn(((r=o.board)==null?void 0:r.size)??0)} of open land`;
    return {
        title: t,
        note: i
    }
}
export {
    ff as $, vr as A, ea as B, Va as C, hf as D, df as E, oe as F, yf as G, ih as H, sf as I, lf as J, dt as K, M1 as L, Aa as M, Uh as N, ae as O, gf as P, ii as Q, od as R, $e as S, O1 as T, ne as U, rr as V, Fs as W, cr as X, cf as Y, uf as Z, nf as _, If as a, wf as a0, Ai as a1, c1 as a2, a1 as a3, o1 as a4, Vt as a5, rt as a6, rf as a7, af as a8, Mh as a9, of as aa, lc as ab, Sd as ac, K as ad, ao as ae, Ca as af, Cu as ag, Ua as ah, Qn as ai, pc as aj, Pf as b, bf as c, vf as d, fo as e, Mf as f, Sf as g, Tf as h, zf as i, Af as j, kf as k, Oc as l, Yn as m, ls as n, jr as o, Bo as p, sa as q, xf as r, oh as s, Ff as t, f1 as u, zn as v, pf as w, mf as x, zc as y, Hd as z
};