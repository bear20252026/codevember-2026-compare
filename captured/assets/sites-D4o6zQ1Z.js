var h0 = Object.defineProperty;
var f0 = (s, n, t) => n in s ? h0(s, n, {
    enumerable: !0,
    configurable: !0,
    writable: !0,
    value: t
}) : s[n] = t;
var O = (s, n, t) => f0(s, typeof n != "symbol" ? n + "" : n, t);
import {
    aM as T,
    a6 as v,
    bE as V,
    aZ as W,
    aJ as u0,
    be as n0,
    c5 as m0,
    c6 as p0,
    b7 as N,
    b2 as s0,
    aQ as w0,
    aq as L,
    c7 as a0,
    c8 as M0,
    b6 as e0,
    aR as g0,
    W as b0
} from "./codevember-DZnWM2p0.js";
import {
    m as d0
} from "./BufferGeometryUtils-CCLN_Tpk.js";
const o0 = [1, 1, 1],
    F = [0, 0, 0],
    Z = class Z {
        constructor() {
            O(this, "bins", new Map);
            O(this, "limbs", [])
        }
        add(n, t, o = F, a = o0, e = F, d = "XYZ") {
            const c = typeof a == "number" ? [a, a, a] : a,
                r = Z.m.compose(new v(...o), Z.q.setFromEuler(Z.e.set(e[0], e[1], e[2], d)), new v(...c)),
                l = y0(t);
            l.applyMatrix4(r), r.determinant() < 0 && c0(l);
            let u = this.bins.get(n);
            return u || this.bins.set(n, u = []), u.push(l), this
        }
        limb(n, t = F, o = F, a = o0, e = null) {
            const d = new Z,
                c = typeof a == "number" ? [a, a, a] : a;
            return this.limbs.push({
                limb: {
                    name: n,
                    at: t,
                    turn: o,
                    scale: c,
                    spin: e
                },
                shaper: d
            }), d
        }
        done() {
            const n = {};
            for (const [t, o] of this.bins) {
                const a = o.length === 1 ? o[0] : d0(o, !1);
                if (!a) throw new Error(`kit: a ${t} part would not merge`);
                a.computeBoundingSphere(), a.computeBoundingBox(), n[t] = a
            }
            return {
                parts: n,
                limbs: this.limbs.map(({
                    limb: t,
                    shaper: o
                }) => ({
                    ...t,
                    shape: o.done()
                }))
            }
        }
    };
O(Z, "m", new T), O(Z, "q", new V), O(Z, "e", new W);
let y = Z;

function y0(s) {
    const n = new u0,
        t = s.getAttribute("position");
    n.setAttribute("position", t.clone());
    const o = s.getAttribute("normal"),
        a = s.getAttribute("uv");
    n.setAttribute("uv", a ? a.clone() : new n0(new Float32Array(t.count * 2), 2));
    const e = s.getIndex();
    if (e) n.setIndex(e.clone());
    else {
        const d = new Uint32Array(t.count);
        for (let c = 0; c < d.length; c++) d[c] = c;
        n.setIndex(new n0(d, 1))
    }
    return o ? n.setAttribute("normal", o.clone()) : n.computeVertexNormals(), n
}

function c0(s) {
    const n = s.getIndex();
    if (n)
        for (let t = 0; t < n.count; t += 3) {
            const o = n.getX(t);
            n.setX(t, n.getX(t + 2)), n.setX(t + 2, o)
        }
}

function r0(s, n = []) {
    for (const t of Object.values(s.parts)) n.push(t);
    for (const t of s.limbs) r0(t.shape, n);
    return n
}

function kt(s) {
    const n = new Map,
        t = (a, e) => {
            for (const [d, c] of Object.entries(a.parts)) {
                const r = c.clone().applyMatrix4(e);
                e.determinant() < 0 && c0(r);
                let l = n.get(d);
                l || n.set(d, l = []), l.push(r)
            }
            for (const d of a.limbs) t(d.shape, e.clone().multiply(new T().compose(new v(...d.at), new V().setFromEuler(new W(...d.turn)), new v(...d.scale))))
        };
    t(s, new T);
    const o = {};
    for (const [a, e] of n) {
        const d = e.length === 1 ? e[0] : d0(e, !1);
        d && (o[a] = d)
    }
    return o
}

function z(s) {
    let n = s >>> 0 || 1;
    return () => {
        n = n + 1831565813 >>> 0;
        let t = n;
        return t = Math.imul(t ^ t >>> 15, t | 1), t ^= t + Math.imul(t ^ t >>> 7, t | 61), ((t ^ t >>> 14) >>> 0) / 4294967296
    }
}
const x = Math.PI * 2,
    h = (s = 1, n = 16, t = 10) => new s0(s, n, t),
    C = (s = 1, n = 24, t = 10) => new s0(s, n, t, 0, x, 0, Math.PI / 2),
    p = (s, n, t, o = 10) => new N(s, n, t, o),
    M = (s, n, t) => new w0(s, n, t);

function G(s, n, t = 24, o = 8, a = x) {
    const e = new e0(s, n, o, t, a);
    return e.rotateX(Math.PI / 2), e
}
const Y = (s, n, t = 24, o = 8, a = x) => new e0(s, n, o, t, a);

function A(s, n = 20, t = 0) {
    let o = s.map(([a, e]) => new L(Math.max(1e-4, a), e));
    if (t > 0) {
        o = new M0(o).getPoints(t);
        for (const a of o) a.x = Math.max(1e-4, a.x)
    }
    return new a0(o, n)
}
const k0 = new v(0, 1, 0);

function b(s, n, t, o = t, a = 6) {
    const e = new v(...s),
        d = new v(...n),
        c = d.clone().sub(e),
        r = c.length() || 1e-6,
        l = new N(o, t, r, a);
    return l.applyMatrix4(new T().compose(e.clone().add(d).multiplyScalar(.5), new V().setFromUnitVectors(k0, c.divideScalar(r)), new v(1, 1, 1))), l
}

function q(s, n, t = 6, o = 0) {
    const a = new m0(s.map(e => new v(...e)));
    return new p0(a, o || s.length * 4, n, t, !1)
}

function D(s, n, t, o = 0, a = 1) {
    const e = z(n * 977 + 5),
        d = [e() * 6.3, e() * 6.3, e() * 6.3, e() * 6.3],
        c = s.attributes.position;
    for (let r = 0; r < c.count; r++) {
        const l = c.getX(r),
            u = c.getY(r),
            f = c.getZ(r),
            i = u / a,
            m = Math.atan2(f, l),
            g = 1 + t[0] * Math.sin(m * 2 + d[0] + i * 1.7) + t[1] * Math.sin(m * 5 + d[1] - i * 3.1) + t[2] * Math.sin(m * 11 + d[2] + Math.sin(i * 9 + d[3]) * .6),
            w = o * a * (i * i + .25 * Math.sin(i * 5 + d[3]) * i);
        c.setXYZ(r, l * g + w * Math.cos(d[0]), u, f * g + w * Math.sin(d[0]))
    }
    return s.computeVertexNormals(), s
}

function $(s, n, t, o = 44, a = 30, e = 0) {
    const d = [];
    for (let c = 0; c <= o; c++) {
        const r = c / o;
        d.push(new L(Math.max(1e-4, n(r)), r))
    }
    return d.push(new L(1e-4, 1)), D(new a0(d, a), s, t, e)
}

function x0() {
    const s = new y,
        n = h(.5, 22, 14);
    s.add("hull", n, [0, 0, 0], [.5, .3, 1]), s.add("glass", n, [0, .09, .16], [.26, .2, .36]), s.add("hull", M(1, .035, .24), [0, -.02, -.12]), s.add("hull", M(.035, .24, .26), [0, .16, -.36], 1, [-.35, 0, 0]);
    const t = p(.075, .09, .36, 12);
    for (const a of [-1, 1]) s.add("hull", t, [a * .45, -.02, -.12], 1, [Math.PI / 2, 0, 0]), s.add("light", n, [a * .45, -.02, -.31], [.13, .13, .06]);
    const o = s.limb("puffs");
    for (const [a, e, d] of [
            [-.85, .15, 0],
            [-1.2, .12, .03],
            [-1.5, .095, .01],
            [-1.75, .07, .04]
        ]) o.add("smoke", n, [0, d, a], e * 2);
    return s.done()
}

function z0() {
    const s = new y;
    s.add("hull", M(30, 15, 90)), s.add("hull", M(24, 9, 22), [0, -2, 52], 1, [.35, 0, 0]), s.add("hull", M(14, 12, 18), [0, 13, -28]), s.add("glass", M(14.4, 2.2, 18.4), [0, 16, -28]), s.add("metal", p(.5, .5, 14, 6), [4, 25, -30]);
    const n = p(4, 5, 16, 14);
    for (const t of [-1, 1]) s.add("hull", n, [t * 17, -3, -36], 1, [Math.PI / 2, 0, 0]), s.add("light", h(3.6, 12, 8), [t * 17, -3, -44.5], [1, 1, .3]);
    return s.add("rust", M(30.6, 2, 70), [0, -3, 4]), s.done()
}

function A0() {
    const s = new y,
        n = 10,
        t = 48,
        o = e => {
            const d = (e + t) / (t * 2);
            return n * Math.pow(Math.sin(Math.PI * Math.pow(d, 1.22)), .62)
        },
        a = [];
    for (let e = 0; e <= 26; e++) {
        const d = -t + e / 26 * t * 2;
        a.push([o(d), d])
    }
    s.add("shell", A(a, 22), [0, 0, 0], 1, [Math.PI / 2, 0, 0]);
    for (const e of [-26, -8, 10, 27]) s.add("metal", Y(o(e) + .12, .42, 26, 6), [0, 0, e]);
    s.add("metal", A([
        [1e-4, 0],
        [2.6, 0],
        [1.2, 3.4],
        [1e-4, 4.6]
    ], 12), [0, 0, t - 1.6], 1, [Math.PI / 2, 0, 0]), s.add("light", h(.9, 10, 8), [0, 0, t + 3.2]);
    for (let e = 0; e < 4; e++) {
        const d = e / 4 * Math.PI * 2 + Math.PI / 4;
        s.add("accent", M(.5, 11, 15), [Math.sin(d) * 7.2, Math.cos(d) * 7.2, -38], 1, [0, 0, -d])
    }
    s.add("hull", h(1, 16, 10), [0, -12.6, 6], [3.1, 2.3, 13]), s.add("glass", M(6.5, 1.1, 17), [0, -12.2, 7]);
    for (const e of [-3, 6, 15])
        for (const d of [-1, 1]) s.add("metal", b([d * 2.2, -11, e], [d * 3.6, -8.6, e], .16));
    for (const e of [-1, 1]) {
        const d = e * 13.5;
        s.add("metal", b([e * 8.4, -4, -6], [d, -6, -6], .35)), s.add("metal", b([e * 6, -8, -6], [d, -6, -6], .25)), s.add("hull", h(1, 12, 8), [d, -6, -6], [1.5, 1.5, 3.6]);
        const c = s.limb(e < 0 ? "screw-l" : "screw-r", [d, -6, -10], [0, 0, 0], 1, [0, 0, e * 9]);
        c.add("metal", M(7.4, .5, .16)), c.add("metal", M(.5, 7.4, .16)), c.add("metal", h(.6, 8, 6))
    }
    return s.add("accent", M(.12, 1.5, 12), [0, .4, -55], 1, [.06, 0, 0]), s.add("accent", M(.12, .8, 7), [0, -.4, -64], 1, [-.1, 0, 0]), s.done()
}

function I0(s = 0) {
    const n = z(s * 149 + 21),
        t = new y;
    t.add("hull", h(1, 16, 10), [0, 0, 0], [.95, .42, 3.5]), t.add("rust", h(1, 12, 8), [0, .2, -.2], [.68, .24, 2.3]), t.add("metal", b([0, .1, 3.1], [0, 1, 3.9], .07)), t.add("light", h(.2, 8, 6), [0, 1.1, 3.95]);
    const o = (n() - .5) * .2;
    t.add("cloth", p(.16, .48, 1.3, 10), [0, .95, -.7], 1, [o, 0, 0]), t.add("shell", h(.19, 10, 8), [0, 1.72, -.7 + o]), t.add("metal", p(.4, .42, .04, 12), [0, 1.86, -.7 + o]), t.add("rust", h(.4, 8, 6), [.1, .55, -1.9], [1, .8, 1.2]);
    const a = 3.2 + n() * 1.4;
    t.add("metal", b([0, .2, -2.6], [0, a + .6, -3.5], .06)), t.add("accent", M(.06, a, 1.5), [0, a * .5 + .7, -3.75], 1, [-.29, 0, 0]);
    for (const e of [-1, 1]) t.add("light", h(.24, 8, 6), [e * .5, -.42, -1.4], [1, .5, 2]);
    return t.done()
}

function P0() {
    const s = new y;
    return s.add("shell", C(1, 28, 12)), s.add("metal", p(1.06, 1.12, .14, 28), [0, .05, 0]), s.add("metal", p(.015, .025, .5, 6), [0, 1.2, 0]), s.add("light", h(.06, 8, 6), [0, 1.47, 0]), s.done()
}

function Q(s, n, t, o, a, e, d = x) {
    for (let c = 0; c < o; c++) {
        const r = a + c / o * d;
        s.add("glass", h(1, 10, 8), [Math.sin(r) * n, t, Math.cos(r) * n], [e, e * 1.15, e * .45], [0, r, 0])
    }
}

function v0(s = 0) {
    const n = z(s * 191 + 17),
        t = new y,
        o = 3 + n() * 1.1,
        a = 6.6 + n() * 2.2,
        e = o * (.42 + n() * .14);
    t.add("shell", A([
        [o * .78, 0],
        [o, a * .3],
        [o * .86, a * .56],
        [e, a * .82],
        [e * 1.12, a],
        [1e-4, a + .1]
    ], 30, 30));
    const d = e * 1.9 + .5;
    t.add("accent", A([
        [1e-4, a - .1],
        [d, a - .25],
        [d + .15, a + .15],
        [e * .9, a + 1.1],
        [.28, a + 2.5],
        [1e-4, a + 2.9]
    ], 18)), t.add("light", h(.3, 8, 6), [0, a + 3.05, 0]), t.add("rust", h(1, 12, 8), [0, 1.35, o * .9], [.85, 1.4, .45]), t.add("stone", M(2.4, .3, 1.5), [0, .12, o * .95 + .5]), Q(t, o * .97, a * .34, 3, 1.25 + n() * .5, .55, x * .72), Q(t, e * 1.02, a * .84, 2, n() * 3, .36);
    const c = 2.4 + n() * 2,
        r = Math.sin(c),
        l = Math.cos(c);
    if (t.add("metal", b([r * o * .7, a * .5, l * o * .7], [r * (o + .5), a * .72, l * (o + .5)], .22)), t.add("metal", b([r * (o + .5), a * .72, l * (o + .5)], [r * (o + .5), a * 1.02, l * (o + .5)], .22)), t.add("metal", p(.42, .42, .18, 8), [r * (o + .5), a * 1.02 + .2, l * (o + .5)]), n() < .6) {
        const u = c + 2 + n(),
            f = o * .52,
            i = [Math.sin(u) * o * .95, 0, Math.cos(u) * o * .95];
        t.add("shell", h(1, 16, 10), [i[0], f * .7, i[2]], [f, f * 1.1, f]), t.add("glass", h(1, 10, 8), [i[0] + Math.sin(u) * f * .9, f * .95, i[2] + Math.cos(u) * f * .9], [.4, .46, .2], [0, u, 0]), t.add("accent", C(f * .5, 12, 6), [i[0], f * 1.62, i[2]], [1, .7, 1])
    }
    return t.done()
}

function Y0(s = 0) {
    const n = z(s * 223 + 31),
        t = new y,
        o = 2 + Math.floor(n() * 2.4),
        a = 2 + n() * .7,
        e = [
            [a * 2.1, 0],
            [a * 1.25, 2.6],
            [a, 6]
        ];
    let d = 6;
    const c = [];
    for (let u = 0; u < o; u++) {
        const f = 3 + n() * 3.5,
            i = a * (1.75 + n() * .7) * (1 - u * .12),
            m = i * (1.25 + n() * .5);
        e.push([a * (1 - u * .08), d + f]), e.push([i, d + f + m * .45]), e.push([i * .92, d + f + m * .75]), d += f + m, e.push([a * (.95 - u * .1), d]), c.push({
            y: d - m * .52,
            r: i
        })
    }
    const r = d + 1.2;
    e.push([a * .9, r], [1e-4, r + .1]), t.add("shell", A(e, 34, e.length * 6));
    for (const [u, f] of c.entries()) Q(t, f.r * .98, f.y, 5 + Math.floor(n() * 3), n() * 3, .5), t.add("metal", G(f.r * .9 + .9, .16, 22, 6), [0, f.y - f.r * .55, 0]), t.add("metal", p(f.r * .9 + .9, f.r * .8, .22, 22), [0, f.y - f.r * .55 - .5, 0]), u === 0 && t.add("accent", p(f.r * 1.005, f.r * 1.005, .7, 22), [0, f.y + f.r * .02, 0], [1, 1, 1]);
    const l = a * 1.7;
    return t.add("accent", A([
        [1e-4, r - .1],
        [l, r - .3],
        [l + .2, r + .2],
        [a * .7, r + 2.4],
        [.2, r + 6.5],
        [1e-4, r + 7]
    ], 18)), t.add("metal", p(.07, .1, 5, 6), [0, r + 9, 0]), t.add("light", h(.45, 8, 6), [0, r + 11.6, 0]), t.add("rust", h(1, 12, 8), [0, 1.5, a * 1.62], [.9, 1.6, .5]), t.add("stone", M(3, .4, 2), [0, .15, a * 2.1 + .6]), t.done()
}

function X0(s = 0) {
    const n = z(s * 251 + 41),
        t = new y,
        o = 10 + n() * 1.6;
    t.add("shell", h(1, 20, 14), [0, o, 0], [3.2, 2.5, 4.4]), t.add("accent", h(1, 20, 8), [0, o + .5, 0], [3.25, .55, 4.45]), t.add("glass", h(1, 12, 8), [0, o + .3, 3.9], [1.5, 1, .7]);
    for (const a of [-1, 1]) t.add("glass", h(1, 10, 8), [a * 2.95, o + .2, .4], [.3, .6, .6]);
    for (let a = 0; a < 3; a++) {
        const e = a / 3 * x + Math.PI,
            d = Math.sin(e),
            c = Math.cos(e),
            r = [d * 4.4, o * .52, c * 4.8];
        t.add("metal", b([d * 1.8, o - 1.6, c * 2.4], r, .3, .24, 8)), t.add("metal", b(r, [d * 5.6, 0, c * 6], .24, .2, 8)), t.add("metal", h(.42, 8, 6), r), t.add("metal", p(.8, .9, .3, 10), [d * 5.6, .1, c * 6])
    }
    for (const a of [-1, 1]) t.add("metal", b([a * .45, o - 2.2, 2.2], [a * .45, 0, 4.6], .07));
    for (let a = 1; a < 9; a++) {
        const e = a / 9;
        t.add("metal", M(.9, .08, .08), [0, (o - 2.2) * e, 4.6 - 2.4 * e])
    }
    return t.add("rust", h(1, 8, 6), [0, o - 2.1, 1.9], [.7, .4, .7]), t.add("metal", A([
        [1e-4, 0],
        [1.1, .5],
        [1.15, .6],
        [1e-4, .2]
    ], 12), [-1, o + 2.6, -1.6], 1, [.5, 0, .3]), t.add("metal", p(.05, .08, 3.4, 6), [1.1, o + 3.9, -1.2]), t.add("light", h(.24, 8, 6), [1.1, o + 5.7, -1.2]), t.add("light", h(.5, 8, 6), [0, o - 2.5, -.6], [1, .5, 1]), t.done()
}

function Z0() {
    const s = new y,
        n = 36;
    s.add("shell", A([
        [n + 2.2, 0],
        [n + 1.6, 5],
        [n + .4, 7.4],
        [n - .6, 7.4],
        [n - .6, 0]
    ], 40)), s.add("glass", C(n, 40, 14), [0, 6.6, 0], [1, .82, 1]);
    for (let t = 0; t < 4; t++) s.add("metal", Y(n + .25, .45, 30, 6, Math.PI), [0, 6.6, 0], [1, .82, 1], [0, t / 4 * Math.PI, 0]);
    s.add("metal", G(n * .8, .4, 36, 6), [0, 6.6 + n * .82 * .6, 0]), s.add("metal", p(3.4, 4.4, 1.6, 16), [0, 6.6 + n * .82 + .2, 0]), s.add("metal", p(.2, .34, 12, 6), [0, 6.6 + n * .82 + 7, 0]), s.add("light", h(1, 8, 6), [0, 6.6 + n * .82 + 13.6, 0]), s.add("shell", C(1, 16, 8), [0, 0, n + 4], [5, 6.4, 8]), s.add("rust", h(1, 10, 8), [0, 2, n + 11.6], [2.2, 3, .8]);
    for (const t of [-1, 1]) s.add("metal", p(.18, .24, 5, 6), [t * 6.5, 2.5, n + 11]), s.add("light", h(.55, 8, 6), [t * 6.5, 5.3, n + 11]);
    for (const [t, o, a, e] of [
            [-9, 4, 46, 2.8],
            [8, -7, 38, 2.2],
            [3, 12, 33, 1.8]
        ]) s.add("shell", A([
        [e, 0],
        [e * .8, a * .7],
        [e * 1.5, a * .8],
        [e * 1.3, a * .9],
        [1e-4, a]
    ], 12, 16), [t, 4, o]), s.add("accent", h(e * .9, 10, 8), [t, 4 + a * .8, o], [1.7, .3, 1.7]);
    return s.done()
}

function R0(s = 0) {
    const n = z(s * 277 + 53),
        t = new y;
    t.add("stone", A([
        [168, 0],
        [158, 14],
        [132, 16],
        [128, 30],
        [96, 32],
        [92, 44],
        [1e-4, 46]
    ], 36));
    const o = 9 + Math.floor(n() * 4),
        a = [];
    for (let e = 0; e < o; e++) {
        const d = e / (o - 1) * x + n() * .5,
            c = e === 0 ? 0 : 38 + n() * 78,
            r = e === 0 ? 400 + n() * 30 : 120 + n() * 230 * (1 - c / 150);
        a.push({
            x: Math.sin(d) * c,
            z: Math.cos(d) * c,
            tall: r,
            r: 5.5 + r * .022 + n() * 3
        })
    }
    for (const [e, d] of a.entries()) {
        const c = d.x * d.x + d.z * d.z < 8100 ? 40 : 26,
            r = [
                [d.r * 1.9, 0],
                [d.r * 1.1, d.tall * .06]
            ],
            l = 2 + Math.floor(n() * 3);
        for (let i = 1; i <= l; i++) {
            const m = d.tall * (.1 + .72 * i / (l + .4)),
                g = d.r * (1 - .62 * (m / d.tall)),
                w = n() < .5 ? 1.9 : 1.35;
            r.push([g, m - d.r * 1.4]), r.push([g * w, m]), r.push([g * .94, m + d.r * (w > 1.5 ? 1.6 : .6)])
        }
        r.push([d.r * .32, d.tall * .86], [.4, d.tall], [1e-4, d.tall + 1]), t.add("shell", A(r, 16, r.length * 5), [d.x, c, d.z]), t.add("light", h(2.2, 8, 6), [d.x, c + d.tall + 2.4, d.z]), e % 3 === 1 && t.add("accent", h(1, 12, 8), [d.x, c + d.tall * .5, d.z], [d.r * 2.3, d.r * .5, d.r * 2.3]), e % 3 === 2 && t.add("glass", h(d.r * 1.25, 12, 8), [d.x, c + d.tall * .33, d.z]);
        const u = a[(e + 1) % o],
            f = c + Math.min(d.tall, u.tall) * (.3 + n() * .3);
        e > 0 && n() < .75 && t.add("metal", b([d.x, f, d.z], [u.x, f + 6, u.z], 1.3, 1.3, 6))
    }
    for (let e = 0; e < 7; e++) {
        const d = n() * x,
            c = 100 + n() * 38,
            r = 9 + n() * 9;
        t.add("shell", C(r, 14, 8), [Math.sin(d) * c, 15, Math.cos(d) * c], [1, .8 + n() * .5, 1])
    }
    return t.done()
}

function E0(s = 0) {
    const n = z(s * 307 + 61),
        t = new y,
        o = 3 + n() * 1.2,
        a = 4.6 + n() * 1.6;
    return t.add("accent", A([
        [o * 1.08, 0],
        [o, .5],
        [o * .5, a * .62],
        [.16, a],
        [1e-4, a + .05]
    ], 12)), t.add("rust", h(1, 8, 6), [0, .9, o * .82], [.7, 1.2, .36], [-.5, 0, 0]), t.add("metal", p(.05, .05, 1.6, 5), [0, a + .7, 0]), t.add("cloth", M(.04, .34, 1.1), [0, a + 1.3, .6]), t.done()
}

function O0(s = 0) {
    const n = z(s * 331 + 71),
        t = new y,
        o = 9 + n() * 3,
        a = o * (.45 + n() * .2);
    return t.add("metal", p(.09, .14, o, 6), [0, o / 2, 0]), t.add("metal", b([0, o - .6, 0], [1.9, o - .6, 0], .06)), t.add("accent", M(1.5, a, .07), [1.05, o - .7 - a / 2, 0]), t.add("cloth", M(1.5, .5, .09), [1.05, o - .95 - a * .35, 0]), t.add("light", h(.22, 8, 6), [0, o + .2, 0]), t.done()
}

function G0() {
    const s = new y;
    for (let t = 0; t < 7; t++) {
        const o = t / 7 * x;
        s.add("stone", h(.34, 6, 5), [Math.sin(o) * 1.1, .12, Math.cos(o) * 1.1], [1, .7, 1])
    }
    s.add("light", h(.55, 8, 6), [0, .45, 0], [1, 1.5, 1]);
    const n = s.limb("smoke");
    for (const [t, o, a] of [
            [.1, 2.2, .5],
            [.5, 3.8, .7],
            [1.2, 5.8, .95]
        ]) n.add("smoke", h(1, 10, 8), [t, o, t * .4], a);
    return s.done()
}

function H0(s = 0) {
    const n = z(s * 131 + 7),
        t = n() * 6.3,
        o = n() * 6.3,
        a = .7 + n() * .14,
        e = .2 + n() * .16,
        d = 1.15 + n() * .3,
        c = $(s + 1, r => {
            const l = 1 - r;
            if (l < .03) return e * d * .8 * Math.sqrt(l / .03);
            const u = Math.sin(r * 19 + t) + .6 * Math.sin(r * 43 + o),
                f = 1 + .07 * Math.sign(u) * Math.min(1, Math.abs(u) * 3),
                i = e * (.8 + .5 * Math.pow(l, 1.4)),
                m = .3 * Math.pow(Math.max(0, 1 - r / .14), 2),
                g = 1 - .45 * Math.exp(-(((r - a) / .06) ** 2)),
                w = r > a + .06 ? d : 1;
            return (i * g * w + m) * f
        }, [.14, .09, .04], 56, 30, (n() - .5) * .3);
    return new y().add("stone", c).done()
}

function B0(s = 0) {
    const t = z(s * 173 + 11)() * 6.3,
        o = $(s + 20, a => a < .24 ? .86 - a / .24 * .3 : a < .9 ? .56 - (a - .24) * .06 + .012 * Math.sin(a * 40 + t) : .54, [.16, .09, .04], 40, 40);
    return new y().add("stone", o).done()
}

function N0() {
    const s = Y(1, .22, 30, 10, Math.PI),
        n = s.attributes.position;
    for (let t = 0; t < n.count; t++) {
        const o = n.getX(t),
            a = n.getY(t),
            e = n.getZ(t),
            d = 1 + .07 * Math.sin(o * 7.1 + a * 3.3) + .05 * Math.sin(a * 11.3 + e * 9.1 + 1.7),
            c = 1 + .5 * Math.pow(Math.max(0, 1 - a / .6), 2);
        n.setXYZ(t, o * d, a * d * .82, e * d * c * 1.5)
    }
    return s.computeVertexNormals(), new y().add("stone", s).done()
}
const l0 = () => A([
    [1e-4, 0],
    [.85, 0],
    [1, .78],
    [1e-4, 1]
], 6);

function T0(s = 0) {
    const n = z(s * 211 + 3),
        t = new y,
        o = l0(),
        a = 6 + Math.floor(n() * 4);
    for (let e = 0; e < a; e++) {
        const d = e === 0 ? 1 : .3 + n() * .6,
            c = d * (.07 + n() * .05),
            r = n() * Math.PI * 2,
            l = e === 0 ? n() * .15 : .2 + n() * .65,
            u = e === 0 ? 0 : .05 + n() * .16;
        t.add("crystal", o, [Math.sin(r) * u, -.05 * d, Math.cos(r) * u], [c, d * 1.05, c], [Math.cos(r) * l, n() * 3, -Math.sin(r) * l], "XZY")
    }
    return t.done()
}

function C0() {
    const s = new y;
    s.add("bone", p(.014, .022, .78, 8), [0, .17, -.1], 1, [Math.PI / 2, 0, 0]);
    const n = Y(1, .085, 16, 6, Math.PI);
    for (let a = 0; a < 8; a++) {
        const e = .2 * (1 - Math.abs(a - 2.5) * .085);
        s.add("bone", n, [0, 0, .2 - a * .085], [e, e * .92, e], [.12 * (a - 3), 0, 0])
    }
    const t = h(1, 16, 10);
    s.add("bone", t, [0, .12, .43], [.06, .05, .15]), s.add("bone", t, [0, .15, .31], [.092, .078, .09]), s.add("bone", t, [0, .05, .4], [.05, .018, .13], [.22, 0, 0]);
    const o = p(5e-4, .02, .26, 7);
    for (const a of [-1, 1]) s.add("rust", t, [a * .062, .16, .35], .03), s.add("bone", o, [a * .1, .25, .22], 1, [-.9, 0, -a * .5]);
    return s.done()
}

function q0(s = 0) {
    const n = z(s * 443 + 113),
        t = new y,
        o = 24 + n() * 8,
        a = 46 + n() * 18,
        e = n() * 6.3,
        d = $(s + 60, m => {
            if (m > .97) return .5 * (1 - .2 * ((m - .97) / .03));
            const g = Math.sin(m * 23 + e),
                w = 1 + .06 * Math.sign(g) * Math.min(1, Math.abs(g) * 3);
            return .5 * Math.pow(m, .62) * w * (.9 + .1 * m)
        }, [.13, .08, .04], 36, 30, .12);
    t.add("stone", d, [0, -a, 0], [o * 2, a, o * 2 * (.8 + n() * .3)]), t.add("plant", C(1, 26, 6), [0, -.6, 0], [o * .86, 3.2, o * .78]);
    const c = 5 + Math.floor(n() * 4);
    for (let m = 0; m < c; m++) {
        const g = n() * x,
            w = o * (.35 + n() * .5),
            I = Math.sin(g) * w,
            P = Math.cos(g) * w,
            H = -a * (.25 + w / o * .2),
            B = 14 + n() * 26;
        t.add("plant", q([
            [I, H + 4, P],
            [I * 1.04, H - B * .4, P * 1.04],
            [I * 1.02 + n() * 2, H - B * .8, P * 1.02],
            [I + n() * 3 - 1.5, H - B, P + n() * 3 - 1.5]
        ], .3, 5))
    }
    const r = -o * .22,
        l = o * .1;
    t.add("shell", A([
        [3.2, 0],
        [4.2, 2.6],
        [3.2, 5.2],
        [1.9, 7],
        [1e-4, 7.4]
    ], 16, 16), [r, 1.6, l]), t.add("accent", A([
        [1e-4, 0],
        [3.4, 0],
        [3.5, .4],
        [.3, 3.4],
        [1e-4, 3.6]
    ], 14), [r, 8.6, l]), t.add("rust", h(1, 10, 8), [r, 3, l + 3.8], [.8, 1.4, .45]);
    for (const m of [-1, 1]) t.add("glass", h(1, 8, 6), [r + m * 3.5, 5, l + 1.6], [.3, .55, .5]);
    const u = o * .36,
        f = -o * .16;
    t.add("rust", q([
        [u, 1, f],
        [u + 1.2, 6, f + .5],
        [u - .6, 11, f + 1.4],
        [u + 1.6, 15, f + .4]
    ], .55, 6));
    for (const [m, g, w, I] of [
            [1.6, 16.4, .4, 4.2],
            [-2.2, 12.4, 2.4, 2.9],
            [3.6, 12.6, -1.2, 2.5]
        ]) t.add("plant", h(1, 10, 7), [u + m, g, f + w], [I, I * .62, I]);
    t.add("metal", p(.1, .14, 5, 6), [o * .1, 4, o * .5]), t.add("light", h(.5, 8, 6), [o * .1, 6.8, o * .5]);
    const i = l0();
    for (let m = 0; m < 4; m++) {
        const g = e + m * .5,
            w = o * .74;
        t.add("crystal", i, [Math.sin(g) * w, -a * .2 - m * 1.5, Math.cos(g) * w], [1.1, 7 + n() * 6, 1.1], [Math.cos(g) * 1.9, 0, -Math.sin(g) * 1.9], "XZY")
    }
    return t.add("metal", b([0, -a + 2, 0], [1.5, -a - 22, 1], .12)), t.add("rust", h(1.1, 8, 6), [1.5, -a - 23, 1], [1, 1.4, 1]), t.done()
}

function D0() {
    const s = new y;
    return s.add("cloth", p(.075, .2, .74, 12), [0, .37, 0]), s.add("shell", h(.06, 12, 8), [0, .79, .01]), s.add("metal", p(.16, .17, .016, 16), [0, .845, 0], 1, [.08, 0, 0]), s.add("metal", p(.002, .075, .2, 10), [0, .95, -.01], 1, [-.12, 0, 0]), s.add("rust", M(.15, .2, .09), [0, .52, -.12]), s.add("rust", p(.011, .013, 1.12, 6), [.23, .56, .06], 1, [.05, 0, -.04]), s.add("light", h(.03, 8, 6), [.252, 1.13, .09]), s.done()
}

function F0(s = 0) {
    const n = z(s * 461 + 127),
        t = new y,
        o = 3.4;
    t.add("hide", h(1, 16, 12), [0, o, 0], [.85, .9, 1.9]);
    const a = .5 + n() * .5;
    for (const [c, r, l] of [
            [-.5, 1.2, 1],
            [.5, 1.2, -1],
            [-.5, -1.2, -1],
            [.5, -1.2, 1]
        ]) {
        const u = [c * 1.1, o * .5, r + l * a * .5];
        t.add("hide", b([c, o - .3, r], u, .2, .13, 6)), t.add("hide", b(u, [c * 1.1, 0, r + l * a], .13, .1, 6)), t.add("rust", h(.16, 6, 5), [c * 1.1, .08, r + l * a + .05], [1, .6, 1.3])
    }
    const e = n() * .6,
        d = [0, o + 2.5 - e, 2.8 + e * .6];
    t.add("hide", b([0, o + .3, 1.5], d, .4, .22, 8)), t.add("hide", h(1, 10, 8), [d[0], d[1] + .1, d[2] + .3], [.26, .28, .5]);
    for (const c of [-1, 1]) t.add("bone", b([c * .14, d[1] + .3, d[2] + .1], [c * .3, d[1] + .95, d[2] - .25], .05, .012, 5));
    if (t.add("hide", q([
            [0, o + .2, -1.8],
            [0, o - .4, -2.5],
            [0, o - 1.4, -2.7]
        ], .07, 5)), t.add("accent", h(1, 14, 8), [0, o + .3, -.1], [.92, .72, 1.2]), s % 3 === 0) t.add("cloth", p(.16, .5, 1.5, 10), [0, o + 1.6, -.1]), t.add("shell", h(.2, 10, 8), [0, o + 2.5, -.06]), t.add("metal", p(.52, .55, .05, 14), [0, o + 2.66, -.06], 1, [.1, 0, 0]), t.add("metal", p(.01, .22, .5, 10), [0, o + 2.92, -.08]), t.add("metal", b([.5, o + .6, .3], [.62, o + 5.6, .1], .035)), t.add("accent", M(.03, .4, 1.3), [.62, o + 5.3, -.6]);
    else {
        for (const c of [-1, 1]) t.add("rust", h(1, 8, 6), [c * .95, o + .2, -.3], [.5, .7, .8]), t.add("shell", h(1, 8, 6), [c * .8, o + .5, .7], [.36, .4, .4]);
        t.add("rust", M(.9, .5, 1.4), [0, o + 1.15, -.2]), t.add("cloth", h(1, 8, 6), [0, o + 1.6, -.3], [.5, .36, .7])
    }
    return t.done()
}

function S0(s = 0) {
    const n = z(s * 487 + 131),
        t = new y,
        o = 15;
    t.add("hull", h(1, 20, 14), [0, o, 0], [3.3, 2.7, 4.4]), t.add("glass", h(1, 14, 10), [0, o + .4, 3.3], [1.9, 1.4, 1.3]), t.add("metal", h(1, 14, 6), [0, o - .2, 0], [3.4, .5, 4.5]), t.add("light", h(.55, 8, 6), [0, o - 1.6, 3.6]), t.add("rust", h(1, 10, 8), [0, o - 3.7, -.8], [1.6, 1.5, 2]), t.add("metal", b([0, o - 2.4, -.8], [0, o - 1.8, -.8], .2));
    const a = 2.5 + n() * 2.5;
    for (const d of [-1, 1]) {
        const c = d * a,
            r = [d * 3.1, o - .4, -.4],
            l = [d * 3.9, o - 6.4, -3.6 + c * .4],
            u = [d * 3.7, 2.4 + (d > 0 ? 1.2 : 0), 1 + c],
            f = [d * 3.7, d > 0 ? 1.3 : .15, 1.6 + c];
        t.add("hull", h(1.15, 10, 8), r), t.add("metal", b(r, l, .62, .46, 8)), t.add("metal", h(.66, 8, 6), l), t.add("metal", b(l, u, .46, .3, 8)), t.add("metal", b(u, f, .3, .3, 6)), t.add("metal", p(1.5, 1.8, .4, 10), f, [1, 1, 1.4], [d > 0 ? .3 : 0, 0, 0])
    }
    t.add("rust", p(.42, .55, 3.6, 8), [-1.3, o + 3.6, -2.2]);
    const e = t.limb("smoke", [-1.3, o + 5.6, -2.2]);
    for (const [d, c, r] of [
            [-.6, .8, .8],
            [-2.2, 2.2, 1.1],
            [-4.6, 3.4, 1.45]
        ]) e.add("smoke", h(1, 10, 8), [0, c, d], r);
    return t.add("metal", p(.04, .07, 5, 5), [1.6, o + 4.6, -1]), t.add("light", h(.24, 8, 6), [1.6, o + 7.2, -1]), t.done()
}

function U0(s = 0) {
    const n = z(s * 509 + 137),
        t = new y,
        o = (e, d, c, r) => {
            let l = 0,
                u = r;
            for (let f = 0; f < c; f++) {
                const i = u * (.85 + n() * .4);
                t.add("plant", h(1, 20, 14), [e, l + i * .82, d], [u, i, u]), l += i * 1.5, u *= .7 + n() * .14
            }
            for (let f = 0; f < 6; f++) {
                const i = f / 6 * x + n();
                t.add("bone", b([e, l - u * .4, d], [e + Math.sin(i) * u * 1.9, l + u * 1.3, d + Math.cos(i) * u * 1.9], .07 * r, .008, 4))
            }
            t.add("accent", h(1, 8, 6), [e, l + u * .2, d], u * .62)
        };
    o(0, 0, 3 + Math.floor(n() * 3), 1.3 + n() * .5);
    const a = Math.floor(n() * 3);
    for (let e = 0; e < a; e++) {
        const d = n() * x;
        o(Math.sin(d) * 2.6, Math.cos(d) * 2.6, 1 + Math.floor(n() * 2), .7)
    }
    return t.done()
}

function V0(s = 0) {
    const n = z(s * 541 + 139),
        t = new y,
        o = 13 + n() * 9,
        a = (n() - .5) * 5,
        e = l => [a * l * l + Math.sin(l * 5 + s) * .5, o * l, Math.cos(l * 4 + s) * .5 * l];
    t.add("rust", q([e(0), e(.25), e(.5), e(.75), e(1)], .3, 6)), t.add("rust", p(.36, .7, 1.2, 6), [0, .5, 0]);
    const d = e(1),
        c = 1.9 + n() * .9;
    t.add("plant", h(1, 18, 12), [d[0], d[1] + c * .5, d[2]], [c, c * .82, c]);
    const r = 3 + Math.floor(n() * 4);
    for (let l = 0; l < r; l++) {
        const u = .36 + l / r * .56,
            f = e(u),
            i = l * 2.4 + n(),
            m = 2 + n() * 2.6,
            g = [f[0] + Math.sin(i) * m, f[1] + 1.2 + n() * 1.6, f[2] + Math.cos(i) * m];
        t.add("rust", q([f, [(f[0] + g[0]) / 2, f[1] + .1, (f[2] + g[2]) / 2], g], .13, 5));
        const w = .8 + n() * .7;
        t.add(l % 3 === 1 ? "accent" : "plant", h(1, 10, 7), [g[0], g[1] + w * .5, g[2]], [w, w * .85, w])
    }
    return t.done()
}

function $0(s = 0) {
    const n = z(s * 569 + 149),
        t = new y,
        o = (a, e, d, c, r, l, u) => {
            const f = a + Math.sin(r) * Math.cos(l) * c * 1.2,
                i = d - Math.sin(r) * Math.sin(l) * c * 1.2,
                m = e + Math.cos(r) * c * 1.2;
            t.add("plant", h(1, 16, 10), [f, m, i], [c, c * 1.3, c * .26], [0, l, -r], "YZX");
            const g = w => {
                const I = r + w * .75;
                return [f + Math.sin(I) * Math.cos(l) * c * 1.05, m + Math.cos(I) * c * 1.05, i - Math.sin(I) * Math.sin(l) * c * 1.05]
            };
            if (u === 0 || c < .7) {
                const w = g(0);
                t.add("accent", h(c * .3, 7, 5), [w[0], w[1] + c * .25, w[2]]);
                return
            }
            for (const w of [-1, 1]) {
                if (n() < .2) continue;
                const I = g(w);
                o(I[0], I[1] - c * .25, I[2], c * (.62 + n() * .2), r + w * (.5 + n() * .4), l + (n() - .5) * 1.2, u - 1)
            }
        };
    return o(0, -.3, 0, 1.3 + n() * .5, (n() - .5) * .3, n() * x, 3), t.done()
}

function j0() {
    const s = new y;
    s.add("rust", h(1, 26, 16), [0, 0, 0], [11, 7, 36]);
    const n = Y(12.5, .9, 18, 6, Math.PI);
    for (const t of [-30, -21, -12]) s.add("rust", n, [0, 1, t]);
    return s.add("rust", M(1.2, 16, 10), [0, 10, 18], 1, [.5, 0, 0]), s.add("metal", p(.6, .9, 22, 8), [5, 10, 2], 1, [.2, 0, -.5]), s.done()
}

function K0(s = 0) {
    const n = z(s * 353 + 83),
        t = new y,
        o = s % 3 === 2,
        a = 22 + n() * 8,
        e = 1.7 + n() * .7,
        d = Math.PI / 4;
    t.add("stone", M(e * 3.4, .9, e * 3.4), [0, .45, 0]), t.add("stone", M(e * 2.6, .9, e * 2.6), [0, 1.35, 0]);
    const c = o ? a * (.38 + n() * .15) : a,
        r = l => e * (1 - .42 * (l / a));
    if (t.add("stone", new N(r(c) * 1.41, e * 1.41, c, 4), [0, 1.8 + c / 2, 0], 1, [0, d, 0]), t.add("metal", M(r(5) * 2.08, .8, r(5) * 2.08), [0, 1.8 + 5, 0]), o) {
        const l = a - c;
        t.add("stone", new N(r(a) * 1.41, r(c) * 1.41, l, 4), [e * 2.4 + l * .42, r(c) * .7, e * 1.2], 1, [.12, .5 + n(), Math.PI / 2 - .06], "YXZ")
    } else {
        const l = a * .78;
        t.add("metal", M(r(l) * 2.1, .5, r(l) * 2.1), [0, 1.8 + l - 1.6, 0]);
        for (const u of [-1, 1]) t.add("light", h(.62, 10, 8), [0, 1.8 + l, u * r(l)], [1, 1, .5]);
        t.add("metal", new N(1e-4, r(a) * 1.41, 2.6, 4), [0, 1.8 + a + 1.3, 0], 1, [0, d, 0])
    }
    return t.done()
}

function L0(s = 0) {
    const n = z(s * 379 + 91),
        t = new y,
        o = 9,
        a = 23,
        e = [];
    for (let d = 0; d < o; d++) {
        const c = d / o * x,
            r = 9 + n() * 4,
            l = n() < .14,
            u = Math.sin(c) * a,
            f = Math.cos(c) * a,
            i = D(M(4.2, r, 2.1), d + s * 7 + 3, [.05, .04, .02], .04, r);
        l ? (t.add("stone", i, [u * 1.1, .9, f * 1.1], 1, [Math.PI / 2 - .1, c + .4, 0], "YXZ"), e.push([0, -1, 0])) : (t.add("stone", i, [u, r / 2 - .6, f], 1, [(n() - .5) * .1, c, (n() - .5) * .1], "YXZ"), e.push([u, r - .6, f]))
    }
    for (let d = 0; d < o; d += 2) {
        const c = e[d],
            r = e[(d + 1) % o];
        if (c[1] < 0 || r[1] < 0) continue;
        const l = Math.max(c[1], r[1]) + .6,
            u = [(c[0] + r[0]) / 2, l, (c[2] + r[2]) / 2],
            f = Math.hypot(r[0] - c[0], r[2] - c[2]) + 4;
        t.add("stone", M(f, 1.5, 2.4), u, 1, [0, Math.atan2(-(r[2] - c[2]), r[0] - c[0]), Math.atan2(r[1] - c[1], f) * .6], "YZX")
    }
    return t.add("stone", p(3.2, 3.8, 1.6, 8), [0, .8, 0]), t.add("crystal", A([
        [1e-4, 0],
        [.85, 0],
        [1, .78],
        [1e-4, 1]
    ], 6), [0, 1.5, 0], [.9, 5.2, .9], [.06, .4, .05]), t.done()
}

function Q0() {
    const s = new y,
        n = 25,
        t = n + 4;
    s.add("stone", D(Y(n, 3.1, 48, 10), 7, [.02, .02, .012]), [0, t, 0]), s.add("stone", M(42, 3, 16), [0, 1.5, 0]), s.add("stone", M(32, 3, 12), [0, 4.5, 0]), s.add("stone", M(22, 2.4, 9.4), [0, 7.2, 0]);
    for (let a = 0; a < 6; a++) s.add("shell", M(9, 1, 2.2), [0, .5 + a * 1, 13.5 - a * 1.7]);
    for (let a = 0; a < 8; a++) {
        const e = a / 8 * x + x / 16;
        if (!(Math.cos(e) < -.8))
            for (const d of [-1, 1]) s.add("light", h(.8, 8, 6), [Math.sin(e) * n, t + Math.cos(e) * n, d * 3], [1, 1, .5])
    }
    s.add("metal", Y(n + .1, .5, 48, 6), [0, t, 3]), s.add("metal", Y(n + .1, .5, 48, 6), [0, t, -3]);
    const o = s.limb("ring", [0, t, 0], [.3, .5, 0], 1, [0, .12, 0]);
    o.add("metal", Y(n - 6.5, .55, 40, 6)), o.add("crystal", h(1.6, 6, 4), [0, n - 6.5, 0], [1, 1.6, 1]), o.add("crystal", h(1.6, 6, 4), [0, -18.5, 0], [1, 1.6, 1]);
    for (const a of [-1, 1]) s.add("metal", p(.16, .24, 20, 6), [a * 18, 13, 6.5]), s.add("accent", M(2.6, 10, .1), [a * 18 + 1.6, 17.5, 6.5]), s.add("light", h(.4, 8, 6), [a * 18, 23.3, 6.5]);
    return s.done()
}

function J0(s = 0) {
    const n = z(s * 401 + 97),
        t = new y,
        o = 5,
        a = 8,
        e = 78 + n() * 16;
    for (let i = 0; i < o; i++) {
        const m = e * (1 - i * .17);
        t.add("stone", new N((m / 2 - 2.2) * 1.414, m / 2 * 1.414, a, 4), [0, i * a + a / 2, 0], 1, [0, Math.PI / 4, 0]), t.add("shell", M(m - 3.6, .8, m - 3.6), [0, (i + 1) * a - .3, 0])
    }
    const d = o * a,
        c = e / 2 - e * (1 - (o - 1) * .17) / 2 + 9,
        r = Math.atan2(d, c),
        l = Math.hypot(d, c),
        u = e / 2 + 4 - c / 2;
    t.add("shell", M(9, 1.2, l), [0, d / 2 + .2, u], 1, [r, 0, 0]);
    for (const i of [-1, 1]) t.add("stone", M(1.6, 3, l + 1), [i * 5.4, d / 2 + .4, u], 1, [r, 0, 0]);
    const f = 6.5;
    for (let i = 0; i < 6; i++) {
        const m = i / 6 * x + x / 12;
        t.add("shell", p(.7, .8, 7, 8), [Math.sin(m) * f, d + 3.5, Math.cos(m) * f])
    }
    return t.add("accent", A([
        [1e-4, 0],
        [f + 2, 0],
        [f + 2.2, .8],
        [2.4, 3.6],
        [1e-4, 4.4]
    ], 6), [0, d + 7, 0]), t.add("light", h(1.7, 12, 8), [0, d + 2.6, 0]), t.add("metal", p(.1, .16, 5, 6), [0, d + 13.6, 0]), t.add("light", h(.5, 8, 6), [0, d + 16.4, 0]), t.done()
}

function W0() {
    const s = new y,
        n = 80,
        t = $(41, a => {
            if (a > .985) return .055 * Math.sqrt(Math.max(0, 1 - a) / .015);
            const e = .2 - .09 * Math.pow(a, .7),
                d = .07 * Math.exp(-(((a - .84) / .07) ** 2)),
                c = a > .93 ? -.06 * ((a - .93) / .07) : 0;
            return e + d + c
        }, [.05, .04, .03], 48, 28, .02);
    s.add("stone", M(46, 5, 46), [0, 2.5, 0]), s.add("stone", M(38, 4, 38), [0, 7, 0]), s.add("stone", t, [0, 8, 0], [n * 1.05, n, n * .9]);
    const o = 8 + n;
    s.add("metal", G(6.6, 1.5, 20, 8), [0, o - 5.5, 0]), s.add("stone", h(1, 18, 12), [0, o + 3.5, .6], [5, 6.4, 5.4]), s.add("rust", M(6.6, .9, 1.4), [0, o + 4.4, 5.3]), s.add("stone", M(1.3, 3.4, 1.6), [0, o + 2.8, 5.6], 1, [-.2, 0, 0]), s.add("stone", A([
        [5.3, 0],
        [5.9, 1],
        [4.6, 6],
        [5.4, 11],
        [1e-4, 11.6]
    ], 14), [0, o + 7.6, 0]), s.add("metal", G(5.7, .6, 18, 6), [0, o + 8.6, 0]);
    for (const a of [-1, 1]) s.add("stone", b([a * 11, o - 22, 3], [a * 4.6, o - 30, 15.5], 3.4, 2.5, 8)), s.add("stone", h(3, 10, 8), [a * 4.2, o - 30.4, 16.4], [1, .8, 1.2]);
    return s.add("metal", A([
        [1e-4, 0],
        [4.6, 1.2],
        [5.4, 3],
        [5, 3],
        [1e-4, 1.4]
    ], 14), [0, o - 30, 17]), s.add("light", h(3.3, 14, 10), [0, o - 25.6, 17]), s.done()
}

function _0() {
    const s = new y,
        n = s.limb("head", [0, 6, 0], [-.62, 0, .22]);
    n.add("stone", D(h(1, 22, 16), 5, [.03, .02, .012]), [0, 6, 0], [13, 17, 14.5]), n.add("stone", M(15, 2.6, 4), [0, 10.5, 12.6], 1, [.15, 0, 0]), n.add("stone", M(3.2, 9, 4.6), [0, 5.6, 14.2], 1, [-.16, 0, 0]);
    for (const t of [-1, 1]) n.add("rust", h(1, 10, 8), [t * 5, 8, 12.3], [2.5, 1.5, 1.6]);
    n.add("rust", M(7, 1, 2), [0, -1.6, 13.6]), n.add("stone", A([
        [13.2, 0],
        [14.6, 2],
        [12.6, 9],
        [10.8, 9],
        [11.5, 2],
        [10.6, 0]
    ], 18), [0, 17.5, -1], 1, [.12, 0, 0]), n.add("metal", G(14.2, 1, 20, 6), [0, 19.4, -1], 1, [.12, 0, 0]);
    for (let t = 0; t < 4; t++) {
        const o = 27 + t * 3.4;
        s.add("stone", b([o, .6, -4], [o + .6, 3.6, 4.5], 1.5, 1.3, 8)), s.add("stone", b([o + .6, 3.6, 4.5], [o + .2, 7.4 - t * .5, 2.2], 1.3, 1, 8))
    }
    return s.add("stone", h(1, 12, 8), [32.2, 0, -7], [8, 2.6, 6.5]), s.add("stone", b([24.6, .4, -7], [22, 3.2, -.5], 1.7, 1.2, 8)), s.done()
}

function tt(s = 0) {
    const n = z(s * 421 + 101),
        t = new y;
    let o = 0;
    const a = 5 + Math.floor(n() * 2);
    for (let e = 0; e < a; e++) {
        const d = 1.15 * (1 - e / (a + 1.5)) + .12,
            c = .36 + n() * .2;
        t.add("stone", D(h(1, 9, 6), e * 13 + s, [.08, .05, .02]), [(n() - .5) * .24, o + c * .5, (n() - .5) * .24], [d, c * .62, d * (.82 + n() * .3)], [0, n() * 6, 0]), o += c * .92
    }
    return t.add("light", h(.2, 8, 6), [0, o + .16, 0]), t.add("metal", b([.3, o - .5, 0], [.75, o + 1.5, .1], .03)), t.add("accent", M(.03, .34, .8), [.75, o + 1.3, .52]), t.done()
}
const R = (s, n, t, o, a, e) => [s + o * Math.cos(t) + e * Math.sin(t), a, n - o * Math.sin(t) + e * Math.cos(t)];

function U(s, n, t = !0) {
    const o = n.y1 - n.y0;
    s.add("shell", M(n.w, o, n.d), [n.cx, n.y0 + o / 2, n.cz], 1, [0, n.yaw, 0]), t && s.add("accent", M(n.w + .3, .32, n.d + .3), [n.cx, n.y1 + .1, n.cz], 1, [0, n.yaw, 0])
}

function _(s, n, t, o, a, e = !1) {
    const d = (c, r, l) => s.add("glass", h(1, 10, 8), R(n.cx, n.cz, n.yaw, c, n.y0 + t, r), [a, a, a * .4], [0, n.yaw + l, 0]);
    for (let c = 0; c < o; c++) {
        const r = (c + .5) / o - .5;
        d(r * n.w * .8, n.d / 2, 0), e && (d(n.w / 2, r * n.d * .8, Math.PI / 2), d(-n.w / 2, r * n.d * .8, -Math.PI / 2))
    }
}

function t0(s, n, t = 0) {
    s.add("rust", M(1.3, 2.3, .2), R(n.cx, n.cz, n.yaw, t, n.y0 + 1.15, n.d / 2 + .02), 1, [0, n.yaw, 0]), s.add("light", h(.16, 8, 6), R(n.cx, n.cz, n.yaw, t, n.y0 + 2.7, n.d / 2 + .25))
}

function nt(s, n, t) {
    s.add("metal", p(.04, .07, t, 6), [n[0], n[1] + t / 2, n[2]]), s.add("metal", b([n[0] - .7, n[1] + t * .7, n[2]], [n[0] + .7, n[1] + t * .7, n[2]], .03)), s.add("light", h(.14, 8, 6), [n[0], n[1] + t + .1, n[2]])
}

function ot(s, n, t, o) {
    s.add("metal", p(.08, .12, .8, 6), [n[0], n[1] + .4, n[2]]), s.add("metal", h(t, 14, 6), [n[0], n[1] + .8 + t * .25, n[2]], [1, .32, 1], [.7, o, 0], "YXZ")
}

function st(s = 0) {
    const n = z(s * 409 + 23),
        t = new y,
        o = 2 + (n() < .45 ? 1 : 0),
        a = [];
    let e = 6.5 + n() * 2.5,
        d = 5.5 + n() * 2.5,
        c = 0,
        r = 0,
        l = 0,
        u = 0;
    for (let i = 0; i < o; i++) {
        const m = 3.1 + n() * .9,
            g = {
                cx: r,
                cz: l,
                w: e,
                d,
                y0: c,
                y1: c + m,
                yaw: u
            };
        a.push(g), U(t, g), _(t, g, m * .55, 2 + Math.floor(n() * 2), .42, i > 0), c += m, e *= .66 + n() * .16, d *= .7 + n() * .16, r += (n() - .5) * 1.6, l -= n() * 1.2, u += (n() - .5) * .5
    }
    t0(t, a[0], (n() - .5) * a[0].w * .4);
    const f = a[a.length - 1];
    if (n() < .5) {
        const i = .22 + n() * .18,
            m = Math.sin(i) * f.d / 2;
        t.add("accent", M(f.w + .6, .3, f.d / Math.cos(i) + .6), [f.cx, f.y1 + m + .15, f.cz], 1, [-i, f.yaw, 0], "YXZ")
    } else n() < .55 ? nt(t, [f.cx, f.y1 + .2, f.cz], 2.6 + n() * 2) : ot(t, [f.cx, f.y1 + .2, f.cz], .9 + n() * .4, n() * 6);
    if (n() < .5) {
        const i = a[0],
            m = n() < .5 ? -1 : 1,
            g = R(i.cx, i.cz, i.yaw, m * (i.w / 2 + .9), i.y1 - .6, 0);
        t.add("accent", M(1.8, .3, 2.6), g, 1, [0, i.yaw, 0]), t.add("metal", b(R(i.cx, i.cz, i.yaw, m * (i.w / 2), i.y0 + .8, 0), [g[0], g[1] - .15, g[2]], .07))
    }
    if (o > 1 && n() < .5) {
        const i = a[0];
        for (const m of [-.35, .35]) t.add("metal", b(R(i.cx, i.cz, i.yaw, m, 0, -i.d / 2 - .2), R(i.cx, i.cz, i.yaw, m, i.y1 + .6, -i.d / 2 - .2), .04));
        for (let m = .5; m < i.y1; m += .6) t.add("metal", b(R(i.cx, i.cz, i.yaw, -.35, m, -i.d / 2 - .2), R(i.cx, i.cz, i.yaw, .35, m, -i.d / 2 - .2), .025))
    }
    return t.done()
}

function at(s = 0) {
    const n = z(s * 421 + 29),
        t = new y,
        o = 2 + (n() < .6 ? 1 : 0),
        a = 6 + n() * 2,
        e = 3 + n() * 1.4,
        d = n() < .5 ? -1 : 1;
    let c = 3.2 * o + n() * 1.5,
        r = 0;
    const l = [];
    for (let i = 0; i < o; i++) {
        const m = {
            cx: r,
            cz: -i * .5,
            w: e,
            d: a - i * .6,
            y0: 0,
            y1: c,
            yaw: 0
        };
        if (l.push(m), U(t, m), _(t, m, Math.min(c - 1.2, 2.2 + i * .4), 1, .4), i > 0 && n() < .7) {
            t.add("accent", M(e * .7, .4, .8), [r, c + .3, m.cz + m.d * .25]);
            for (let g = 0; g < 3; g++) t.add("plant", h(.35 + n() * .2, 8, 6), [r + (g - 1) * e * .22, c + .75, m.cz + m.d * .25])
        }
        r += d * e * .98, c -= 2.4 + n() * .6, c = Math.max(c, 2.6)
    }
    const u = l[0];
    t0(t, u);
    const f = u.d / 2;
    t.add("accent", M(2.8, .18, 1.8), [0, 3.1, f + .85], 1, [.25, 0, 0]);
    for (const i of [-1.2, 1.2]) t.add("metal", b([i, 0, f + 1.6], [i, 2.9, f + 1.6], .06));
    return t.add("rust", p(.28, .32, 1.8, 8), [-d * e * .25, u.y1 + .9, u.cz - u.d * .25]), t.done()
}

function et(s = 0) {
    const n = z(s * 433 + 31),
        t = new y,
        o = 3.4 + n() * 1.2,
        a = 7.5 + n() * 2.5,
        e = 11.5 + n() * 5,
        d = {
            cx: 0,
            cz: -1,
            w: o,
            d: a,
            y0: 0,
            y1: e,
            yaw: 0
        };
    U(t, d, !1);
    const c = Math.floor(e / 2.6);
    for (let m = 0; m < c; m++) {
        const g = 2.2 + m * 2.5;
        if (g > e - 1) break;
        t.add("glass", h(1, 10, 8), [0, g, d.cz + a / 2], [.45, .45, .18]);
        for (const w of [-1, 1]) t.add("glass", h(1, 10, 8), [w * o / 2, g, d.cz + a * .2], [.18, .45, .45])
    }
    const r = (n() < .5 ? -1 : 1) * (.3 + n() * .2);
    t.add("accent", M(o / Math.cos(r) + .5, .3, a + .5), [0, e + Math.abs(Math.sin(r)) * o / 2 + .15, d.cz], 1, [0, 0, r]);
    const l = d.cz - a * .25,
        u = e + Math.abs(Math.sin(r)) * o + .3;
    t.add("metal", p(.9, .9, 1.6, 12), [0, u + 1.3, l]);
    for (const [m, g] of [
            [-.6, -.6],
            [.6, -.6],
            [-.6, .6],
            [.6, .6]
        ]) t.add("metal", b([m, e - .2, l + g], [m * .8, u + .5, l + g * .8], .05));
    const f = n() < .5 ? -1 : 1,
        i = {
            cx: f * (o / 2 + 2.4),
            cz: .6,
            w: 5 + n() * 1.5,
            d: 5 + n(),
            y0: 0,
            y1: 3 + n() * .6,
            yaw: 0
        };
    return U(t, i), _(t, i, 1.9, 2, .4), t0(t, i, -f * .8), t.done()
}

function dt() {
    const s = new y;
    s.add("metal", p(.7, 1.5, 60, 12), [0, 30, 0]), s.add("metal", p(5, 5, .9, 28), [0, 36, 0]), s.add("metal", p(3.2, 3.2, .7, 24), [0, 49, 0]), s.add("shell", h(2.4, 18, 12), [0, 43, 0], [1, 1.4, 1]), s.add("light", h(1.5, 14, 10), [0, 61.2, 0]), s.add("metal", p(.12, .2, 9, 6), [0, 66, 0]);
    const n = M(.6, 14, .6);
    for (let t = 0; t < 3; t++) {
        const o = t / 3 * x;
        s.add("metal", n, [Math.sin(o) * 3, 5.5, Math.cos(o) * 3], 1, [Math.cos(o) * .4, 0, -Math.sin(o) * .4])
    }
    return s.done()
}

function ct() {
    const s = new y;
    s.add("metal", A([
        [2.6, 0],
        [1.5, 1.2],
        [1.05, 6],
        [.85, 26],
        [1.3, 27.2],
        [1e-4, 27.6]
    ], 10)), s.add("shell", p(1.5, 1.5, .8, 12), [0, 9, 0]), s.add("shell", p(1.3, 1.3, .6, 12), [0, 18, 0]);
    for (const n of [-1, 1]) s.add("metal", b([0, 26.4, 0], [n * 4.6, 32, 0], .7, .55, 8)), s.add("metal", b([n * 4.6, 32, 0], [n * 3.9, 43, 0], .55, .2, 8)), s.add("shell", h(.75, 10, 8), [n * 4.6, 32, 0]);
    return s.add("light", h(2.3, 16, 12), [0, 36.5, 0]), s.add("metal", b([-4.3, 36.5, 0], [4.3, 36.5, 0], .14)), s.done()
}

function rt() {
    const s = new y;
    s.add("shell", A([
        [4.6, 0],
        [4.2, 1.6],
        [2.4, 3.2],
        [1.7, 9.5],
        [2.3, 10.4],
        [1e-4, 10.6]
    ], 14));
    for (const d of [-1, 1]) s.add("metal", b([d * 2, 9.6, 0], [d * 5.4, 15.2, 0], .5, .4, 8)), s.add("metal", h(.8, 10, 8), [d * 5.4, 15.2, 0]);
    s.add("metal", b([-5.4, 15.2, 0], [5.4, 15.2, 0], .3));
    const n = 11,
        t = d => d * d / 30,
        o = [];
    for (let d = 0; d <= 12; d++) o.push([d / 12 * n, t(d / 12 * n) - .5]);
    o.push([n + .25, t(n) + .1]);
    for (let d = 12; d >= 0; d--) o.push([d / 12 * n, t(d / 12 * n)]);
    const a = [.72, 0, 0],
        e = s.limb("bowl", [0, 15.2, 0], a);
    e.add("shell", A(o, 28), [0, -1.2, 0]), e.add("metal", G(n + .2, .3, 28, 6), [0, t(n) - 1.15, 0]);
    for (let d = 0; d < 3; d++) {
        const c = d / 3 * x + .5;
        e.add("metal", b([Math.sin(c) * 8, t(8) - 1.2, Math.cos(c) * 8], [0, 9.6, 0], .14))
    }
    return e.add("metal", p(.5, .9, 1.6, 8), [0, 9.4, 0]), e.add("light", h(.6, 8, 6), [0, 8.4, 0]), s.done()
}

function lt() {
    const s = new y,
        n = 6,
        t = 11.5;
    s.add("shell", h(n, 24, 16), [0, t, 0]), s.add("accent", p(n * .985, n * .985, 2, 28), [0, t + 2.2, 0], [1.02, 1, 1.02]), s.add("metal", G(n + .9, .22, 28, 6), [0, t, 0]), s.add("metal", p(n + .9, n + .9, .2, 28), [0, t - .3, 0]);
    for (let o = 0; o < 4; o++) {
        const a = o / 4 * x + .4,
            e = Math.sin(a),
            d = Math.cos(a);
        s.add("metal", b([e * 6.4, 0, d * 6.4], [e * 4.6, t - 3.4, d * 4.6], .42, .3, 8))
    }
    return s.add("metal", G(5.6, .16, 20, 6), [0, 4.2, 0]), s.add("metal", b([7.3, 0, 1], [6.6, t - .2, .6], .14)), s.add("rust", p(.9, .9, t - n + .6, 10), [0, (t - n + .6) / 2, 0]), s.add("metal", p(.7, 1, 1.4, 10), [0, t + n + .5, 0]), s.add("light", h(.55, 8, 6), [0, t + n + 1.6, 0]), s.done()
}

function it() {
    const s = new y;
    s.add("shell", A([
        [4.4, 0],
        [4.6, 2.2],
        [3.4, 4.6],
        [1.3, 6.2],
        [1e-4, 6.4]
    ], 18, 16)), s.add("rust", h(1, 10, 8), [0, 1.5, 4.3], [.9, 1.4, .5]), s.add("metal", p(.45, .8, 30, 10), [0, 17, 0]), s.add("light", h(.7, 8, 6), [0, 33.4, 0]);
    const n = s.limb("rotor", [0, 24, 0], [0, 0, 0], 1, [0, .9, 0]);
    n.add("metal", p(1.1, 1.1, .5, 12), [0, 6.2, 0]), n.add("metal", p(1.1, 1.1, .5, 12), [0, -6.2, 0]);
    for (let t = 0; t < 3; t++) {
        const o = t / 3 * x,
            a = Math.sin(o) * 4.4,
            e = Math.cos(o) * 4.4;
        for (const d of [-6.2, 6.2]) n.add("metal", b([0, d, 0], [a, d, e], .14));
        n.add("accent", M(.22, 12.6, 3.6), [a, 0, e], 1, [0, o + .55, 0])
    }
    return s.done()
}
const X = 21;

function ht() {
    const s = new y;
    s.add("shell", A([
        [7, 0],
        [4.4, 2.4],
        [3.1, 8],
        [3, 15],
        [5.2, 18.6],
        [1e-4, 18.8]
    ], 16, 18)), s.add("metal", A([
        [1e-4, 18.4],
        [14, 19],
        [18, 20.2],
        [18.3, X + .5],
        [17.6, X + .5],
        [17.4, X],
        [1e-4, X]
    ], 32)), s.add("accent", p(9, 9, .12, 32), [0, X + .02, 0]), s.add("metal", p(7.6, 7.6, .14, 32), [0, X + .03, 0]);
    for (let n = 0; n < 8; n++) {
        const t = n / 8 * x,
            o = Math.sin(t),
            a = Math.cos(t);
        s.add("light", h(.55, 8, 6), [o * 17.9, X + .9, a * 17.9]), n % 2 === 0 && s.add("metal", b([o * 3, 13, a * 3], [o * 13, 19, a * 13], .3))
    }
    for (let n = 0; n < 26; n++) {
        const t = n * .42,
            o = 4.3 - Math.min(1, n / 8) * .6;
        s.add("shell", M(2.2, .3, 1.1), [Math.sin(t) * o, .9 + n * .68, Math.cos(t) * o], 1, [0, t + Math.PI / 2, 0])
    }
    return s.add("metal", b([15.5, X, 6], [15.5, X + 7, 6], .1)), s.add("accent", M(.08, .9, 2.6), [15.5, X + 6.4, 7.4]), s.done()
}
const j = 36;

function ft(s = 0) {
    const n = new y,
        t = 5,
        o = 1.5,
        a = j / 2,
        e = [Math.PI / 2, 0, 0];
    s === 0 ? (n.add("rust", p(o, o, j, 14), [0, t, 0], 1, e), n.add("metal", h(o * 1.5, 14, 10), [0, t, a])) : (n.add("rust", p(o, o, j - 5, 14), [0, t, -2.5], 1, e), n.add("rust", Y(4, o, 10, 12, Math.PI / 2), [0, t - 4, a - 5], 1, [0, -Math.PI / 2, 0]), n.add("rust", p(o, o, 4, 14), [0, -1, a - 1]), n.add("metal", p(o * 1.5, o * 1.5, .6, 14), [0, .6, a - 1]));
    for (const d of [-a + .4, -6, 6]) n.add("metal", p(o * 1.3, o * 1.3, .7, 14), [0, t, d], 1, e);
    for (const d of [-11, 11])
        if (!(s === 1 && d > 0)) {
            for (const c of [-1, 1]) n.add("metal", b([c * 3.2, -1, d], [c * .9, t - o + .2, d], .3));
            n.add("metal", M(3.4, .5, .9), [0, t - o - .2, d])
        } return n.done()
}

function ut(s = 0) {
    const n = z(s * 163 + 9),
        t = new y;
    t.add("shell", A([
        [6.4, 0],
        [6.4, 6.5],
        [5.6, 8.4],
        [2.2, 9.6],
        [1e-4, 9.8]
    ], 20)), t.add("accent", p(6.5, 6.5, .9, 20), [0, 6.2, 0]), t.add("rust", h(1, 10, 8), [-6.1, 1.9, 0], [.5, 1.9, 1.3]), t.add("glass", h(.9, 10, 8), [-4.4, 4.9, 4.4], [1, 1, .5], [0, -.78, 0]), t.add("rust", p(1.5, 1.5, 4, 14), [0, 5, 7.6], 1, [Math.PI / 2, 0, 0]), t.add("metal", p(2, 2, .7, 14), [0, 5, 9.4], 1, [Math.PI / 2, 0, 0]), t.add("metal", Y(1.5, .16, 16, 6), [3, 5.6, 6.3], 1, [0, .5, 0]), t.add("metal", b([2.1, 5.6, 5], [3, 5.6, 6.3], .13));
    const o = 17 + n() * 4;
    t.add("rust", p(.9, 1.3, o, 10), [-2.2, o / 2, -2.4]), t.add("metal", p(1.25, 1.25, .6, 10), [-2.2, o - .6, -2.4]);
    const a = t.limb("smoke", [-2.2, o, -2.4]);
    for (const [e, d, c] of [
            [.4, 2, 1.5],
            [1.6, 5, 2.1],
            [3.6, 8.4, 2.8],
            [6.6, 11.4, 3.5]
        ]) a.add("smoke", h(1, 12, 8), [e, d, e * .3], c);
    t.add("shell", h(1, 14, 10), [9.6, 3.4, -2], [2.7, 2.7, 6.2]);
    for (const e of [-5, 1]) t.add("metal", M(5, 1.4, .8), [9.6, .7, e]);
    return t.add("metal", b([6.2, 5.2, -2], [9.6, 6.1, -2], .3)), t.done()
}
const k = (s, n, t, o = 1, a = 1, e = "ground") => ({
        about: n,
        group: s,
        make: t,
        variants: o,
        natural: a,
        stands: e
    }),
    S = {
        craft: k("craft", "A small flying craft, its puffs behind it", x0, 1, 18, "air"),
        barge: k("craft", "A great slab of a ship, far off and high", z0, 1, 1, "air"),
        airship: k("craft", "An airship: a long envelope in its hoops, a gondola under", A0, 1, 1, "air"),
        skiff: k("craft", "An open skiff, its rider, a tall fin of a sail", I0, 4, 1, "air"),
        mast: k("works", "A mast with discs up it and a beacon", dt),
        pylon: k("works", "A forked pylon holding a lamp: they stand in rows", ct),
        dish: k("works", "A listening dish on its yoke", rt),
        tank: k("works", "A ball of a tank on four legs", lt),
        "wind-catcher": k("works", "A wind catcher: three sails turning round a mast", it),
        "landing-pad": k("works", "A landing pad on a stem, a stair wound round it", ht),
        "pipe-run": k("works", "A run of pipe on trestles (0), and its last, turned down (1)", ft, 2),
        "pump-house": k("works", "A pump house where a pipe begins, its stack smoking", ut, 3),
        dome: k("homes", "A dome on open ground", P0, 1, 8),
        "pod-house": k("homes", "A gourd of a house with a painted hat of a roof", v0, 8),
        "tower-house": k("homes", "A tall house of bulbs one on another", Y0, 6),
        "stilt-pod": k("homes", "A pod up on three stilts, a ladder down", X0, 3),
        "bubble-habitat": k("homes", "A town under a glass bubble", Z0),
        "spire-city": k("homes", "A city of spires on a great plinth, far off", R0, 4),
        "block-house": k("homes", "A house of blocks stacked crooked, portholes, a roof that leans or an aerial", st, 8),
        "step-house": k("homes", "A house in terraces stepping down to one side, an awning, plants in boxes", at, 6),
        "slab-house": k("homes", "A thin slab of a house standing tall, a tank on its roof, a low wing at its foot", et, 6),
        tent: k("homes", "A painted tent", E0, 5),
        banner: k("homes", "A banner on its pole", O0, 4),
        campfire: k("homes", "A fire in a ring of stones", G0),
        wreck: k("ruins", "A great hull half sunk, its ribs bare", j0),
        obelisk: k("ruins", "An obelisk with an eye that shines (every third broken)", K0, 6),
        "stone-ring": k("ruins", "A ring of standing stones about an altar", L0, 3),
        "ring-gate": k("ruins", "A gate that is one great ring", Q0),
        ziggurat: k("ruins", "A stepped temple, a lamp in its shrine", J0, 3),
        colossus: k("ruins", "A robed colossus holding a light", W0),
        "colossus-head": k("ruins", "The head of a fallen colossus, and its hand", _0),
        cairn: k("ruins", "A cairn to mark the way", tt, 5),
        "rock-tower": k("land", "A tower of weathered rock, capped", H0, 4, [75, 110, 75]),
        butte: k("land", "A butte: sheer, flat on top", B0, 2, [200, 130, 180]),
        arch: k("land", "An arch of stone", N0, 1, 40),
        crystals: k("land", "A cluster of crystals thrust up out of the ground", T0, 3, 24),
        bones: k("land", "The ribs and skull of some great beast", C0, 1, 70),
        "floating-rock": k("land", "A rock that floats, a house on it", q0, 4, 1, "air"),
        traveller: k("life", "A traveller in a cloak and a pointed hat", D0, 1, 1.8),
        beast: k("life", "A long-legged beast of burden, ridden or loaded", F0, 6),
        walker: k("life", "A machine that walks on two legs", S0, 3),
        "bulb-plant": k("life", "Bulbs grown one on another, a crown of spines", U0, 6),
        "stalk-tree": k("life", "A thin stalk, a ball at the tip of each arm", V0, 6),
        "paddle-plant": k("life", "Paddles grown out of the rims of paddles", $0, 6)
    },
    mt = .04;

function pt(s, n = 24) {
    const t = [],
        o = new v,
        a = (w, I) => {
            for (const P of Object.values(w.parts)) {
                const H = P.getAttribute("position");
                for (let B = 0; B < H.count; B++) o.fromBufferAttribute(H, B).applyMatrix4(I), t.push(o.x, o.y, o.z)
            }
            for (const P of w.limbs) a(P.shape, I.clone().multiply(new T().compose(new v(...P.at), new V().setFromEuler(new W(...P.turn)), new v(...P.scale))))
        };
    a(s, new T);
    let e = 1 / 0,
        d = -1 / 0;
    for (let w = 1; w < t.length; w += 3) e = Math.min(e, t[w]), d = Math.max(d, t[w]);
    const c = e + (d - e) * mt;
    let r = 1 / 0,
        l = -1 / 0,
        u = 1 / 0,
        f = -1 / 0;
    for (let w = 0; w < t.length; w += 3) t[w + 1] > c || (r = Math.min(r, t[w]), l = Math.max(l, t[w]), u = Math.min(u, t[w + 2]), f = Math.max(f, t[w + 2]));
    const i = Math.max(l - r, f - u, 1e-6) / n,
        m = new Map;
    for (let w = 0; w < t.length; w += 3) {
        if (t[w + 1] > c) continue;
        const I = Math.floor((t[w] - r) / i) * (n + 1) + Math.floor((t[w + 2] - u) / i),
            P = m.get(I);
        (P === void 0 || t[w + 1] < t[P + 1]) && m.set(I, w)
    }
    return {
        rim: [...m.values()].map(w => [t[w], t[w + 2]]),
        y: e,
        tall: d - e
    }
}

function wt(s, n, t) {
    const o = Math.cos(n.rotation.y),
        a = Math.sin(n.rotation.y),
        {
            x: e,
            z: d
        } = n.position,
        c = n.scale.x,
        r = n.scale.z,
        l = (i, m) => t(e + i * c * o + m * r * a, d + m * r * o - i * c * a);
    let u = 1 / 0,
        f = l(0, 0);
    for (const [i, m] of s.rim) {
        const g = l(i, m);
        u = Math.min(u, g), f = Math.max(f, g, l(i / 2, m / 2))
    }
    return u === 1 / 0 && (u = f), {
        lo: u,
        hi: f
    }
}

function i0(s, n, t = {}) {
    const o = t.shadows ?? !0,
        a = new g0;
    for (const [e, d] of Object.entries(s.parts)) {
        const c = new b0(d, n(e));
        c.name = e, c.castShadow = o, c.receiveShadow = o, a.add(c)
    }
    for (const e of s.limbs) {
        const d = i0(e.shape, n, t);
        d.name = e.name, d.position.set(...e.at), d.rotation.set(...e.turn), d.scale.set(...e.scale), e.spin && (d.userData.spin = e.spin), a.add(d)
    }
    return a
}

function xt(s, n) {
    s.traverse(t => {
        const o = t.userData.spin;
        o && (t.rotation.x += o[0] * n, t.rotation.y += o[1] * n, t.rotation.z += o[2] * n)
    })
}

function Mt(s, n) {
    const t = n.yaw ?? 0,
        o = n.scale ?? 1,
        a = Math.cos(t),
        e = Math.sin(t);
    return s.map(d => ({
        ...d,
        x: n.x + (d.x * a + d.z * e) * o,
        z: n.z + (d.z * a - d.x * e) * o,
        yaw: d.yaw + t,
        scale: d.scale * o
    }))
}
class zt {
    constructor(n, t = {}) {
        O(this, "shapes", new Map);
        O(this, "feet", new Map);
        this.dress = n, this.options = t
    }
    shape(n, t = 0) {
        const o = K(n, t),
            a = `${n}:${o}`;
        let e = this.shapes.get(a);
        return e || this.shapes.set(a, e = S[n].make(o)), e
    }
    foot(n, t = 0) {
        typeof n != "string" && (t = n.userData.variant ?? 0, n = n.name);
        const o = `${n}:${K(n,t)}`;
        let a = this.feet.get(o);
        return a || this.feet.set(o, a = pt(this.shape(n, t))), a
    }
    make(n, t = 0, o = !1) {
        const a = i0(this.shape(n, t), this.dress, this.options);
        if (a.name = n, a.userData.variant = K(n, t), o) {
            const e = S[n].natural;
            typeof e == "number" ? a.scale.setScalar(e) : a.scale.set(...e)
        }
        return a
    }
    lay(n, t, o) {
        const a = [];
        for (const e of Mt(n, t)) {
            const d = o(e.x, e.z);
            if (d === null) continue;
            const c = this.make(e.name, e.k);
            c.position.set(e.x, d, e.z), c.rotation.set(0, e.yaw, 0), c.scale.setScalar(e.scale), S[e.name].stands === "ground" && (c.position.y = wt(this.foot(c), c, (r, l) => o(r, l) ?? d).lo), a.push(c)
        }
        return a
    }
    dispose() {
        for (const n of this.shapes.values())
            for (const t of r0(n)) t.dispose();
        this.shapes.clear(), this.feet.clear()
    }
}

function K(s, n) {
    const t = S[s].variants;
    return (n % t + t) % t
}

function E(s, n, t, o, a, e = [0, x]) {
    for (let d = 0; d < 30; d++) {
        const c = e[0] + s() * (e[1] - e[0]),
            r = t + s() * (o - t),
            l = Math.sin(c) * r,
            u = Math.cos(c) * r;
        if (n.every(f => Math.hypot(f.x - l, f.z - u) > a)) return {
            x: l,
            z: u
        }
    }
    return null
}
const J = (s, n) => Math.atan2(-s, -n);

function At(s) {
    const n = z(s * 613 + 157),
        t = [],
        o = () => Math.floor(n() * 64);
    t.push({
        name: "tower-house",
        k: o(),
        x: 0,
        z: -5,
        yaw: 0,
        scale: 1
    });
    const a = 3 + Math.floor(n() * 4);
    for (let r = 0; r < a; r++) {
        const l = E(n, t, 13, 30, 11);
        l && t.push({
            name: "pod-house",
            k: o(),
            ...l,
            yaw: J(l.x, l.z) + (n() - .5) * .7,
            scale: .85 + n() * .45
        })
    }
    if (n() < .5) {
        const r = E(n, t, 22, 32, 13);
        r && t.push({
            name: "tower-house",
            k: o(),
            ...r,
            yaw: J(r.x, r.z),
            scale: .7 + n() * .2
        })
    }
    const e = E(n, t, 34, 42, 16, [x * .2, x * .8]);
    e && t.push({
        name: n() < .5 ? "tank" : "wind-catcher",
        k: 0,
        ...e,
        yaw: n() * x,
        scale: 1
    });
    const d = 1 + Math.floor(n() * 3);
    for (let r = 0; r < d; r++) {
        const l = E(n, t, 16, 34, 7, [-.9, .9]);
        l && t.push({
            name: "banner",
            k: o(),
            ...l,
            yaw: n() * x,
            scale: 1.2
        })
    }
    const c = E(n, t, 36, 44, 8, [-.6, .6]);
    return c && t.push({
        name: "cairn",
        k: o(),
        ...c,
        yaw: n() * x,
        scale: 1.4
    }), t
}

function It(s) {
    const n = z(s * 631 + 163),
        t = [],
        o = () => Math.floor(n() * 64);
    t.push({
        name: "campfire",
        k: 0,
        x: 0,
        z: 0,
        yaw: 0,
        scale: 1
    });
    const a = 3 + Math.floor(n() * 3);
    for (let c = 0; c < a; c++) {
        const r = E(n, t, 7.5, 12, 7.5, [x * .15, x * .85]);
        r && t.push({
            name: "tent",
            k: o(),
            ...r,
            yaw: J(r.x, r.z) + (n() - .5) * .4,
            scale: .9 + n() * .4
        })
    }
    const e = 1 + Math.floor(n() * 2);
    for (let c = 0; c < e; c++) {
        const r = E(n, t, 9, 15, 4.5);
        r && t.push({
            name: "banner",
            k: o(),
            ...r,
            yaw: n() * x,
            scale: .8
        })
    }
    const d = 2 + Math.floor(n() * 2);
    for (let c = 0; c < d; c++) {
        const r = E(n, t, 15, 20, 5, [-.9, .9]);
        r && t.push({
            name: "beast",
            k: [1, 2, 4, 5][Math.floor(n() * 4)],
            ...r,
            yaw: n() * x,
            scale: 1
        })
    }
    return t
}

function Pt(s) {
    const n = z(s * 653 + 167),
        t = [],
        o = 3 + Math.floor(n() * 3);
    let a = 0;
    for (let e = 0; e < o; e++) {
        const d = e === 0 || e === o - 1 && n() < .5;
        t.push({
            name: "beast",
            k: d ? e === 0 ? 0 : 3 : [1, 2, 4, 5][Math.floor(n() * 4)],
            x: (n() - .5) * 1.6,
            z: a,
            yaw: (n() - .5) * .2,
            scale: .9 + n() * .25
        }), a -= 6.5 + n() * 2.5
    }
    return t
}

function vt(s) {
    const n = z(s * 677 + 173),
        t = [],
        o = 2 + Math.floor(n() * 2);
    for (let a = 0; a < o; a++)
        for (const e of [-1, 1]) t.push({
            name: "obelisk",
            k: n() < .25 ? 2 : [0, 1, 3, 4][Math.floor(n() * 4)],
            x: e * 12,
            z: (a - (o - 1) / 2) * 30,
            yaw: (n() - .5) * .1,
            scale: .9 + n() * .2
        });
    return t
}

function Yt(s) {
    const n = z(s * 691 + 179),
        t = [],
        o = ["bulb-plant", "stalk-tree", "paddle-plant"][Math.floor(n() * 3)],
        a = 2 + Math.floor(n() * 5);
    for (let e = 0; e < a; e++) {
        const d = e === 0 ? {
            x: 0,
            z: 0
        } : E(n, t, 3, 12, 3.4);
        d && t.push({
            name: o,
            k: Math.floor(n() * 64),
            ...d,
            yaw: n() * x,
            scale: e === 0 ? 1.1 + n() * .3 : .5 + n() * .6
        })
    }
    return t
}
export {
    zt as K, S as P, It as a, wt as b, Pt as c, vt as d, X as e, kt as f, r0 as g, Yt as h, j as i, At as o, z as r, xt as t, Mt as w
};