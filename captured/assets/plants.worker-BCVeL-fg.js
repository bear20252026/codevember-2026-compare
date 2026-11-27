var _n = Object.defineProperty;
var Ln = (j, N, X) => N in j ? _n(j, N, {
    enumerable: !0,
    configurable: !0,
    writable: !0,
    value: X
}) : j[N] = X;
var Gt = (j, N, X) => Ln(j, typeof N != "symbol" ? N + "" : N, X);
(function() {
    "use strict";
    class j {
        constructor(t) {
            Gt(this, "state");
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
            for (let c = 0; c < t.length; c++) e = Math.imul(e ^ t.charCodeAt(c), 16777619);
            return new j(e >>> 0)
        }
    }
    const N = {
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
        },
        X = (n, t, e) => Math.min(e, Math.max(t, n));

    function At(n, t, e) {
        let c = !1;
        for (let h = 0, o = e.length - 1; h < e.length; o = h++) {
            const [i, r] = e[h], [u, s] = e[o];
            r > t != s > t && n < (u - i) * (t - r) / (s - r) + i && (c = !c)
        }
        return c
    }

    function Yt(n, t, [e, c], [h, o]) {
        const i = h - e,
            r = o - c,
            u = i * i + r * r,
            s = u > 0 ? X(((n - e) * i + (t - c) * r) / u, 0, 1) : 0,
            d = e + i * s - n,
            M = c + r * s - t;
        return Math.sqrt(d * d + M * M)
    }
    const kt = [...Object.keys(N), "orchard"];

    function It(n, t) {
        const e = (t % Math.PI + Math.PI) % Math.PI / Math.PI;
        return 1 + kt.indexOf(n) * 64 + Math.round(e * 64) % 64
    }

    function vt(n, t, e, c) {
        const h = c[0] - e[0],
            o = c[1] - e[1],
            i = h * h + o * o,
            r = i > 0 ? Math.max(0, Math.min(1, ((n - e[0]) * h + (t - e[1]) * o) / i)) : 0,
            u = e[0] + h * r - n,
            s = e[1] + o * r - t;
        return Math.sqrt(u * u + s * s)
    }

    function Vt(n, t, e) {
        let c = 1 / 0;
        for (let h = 0; h < e.length; h++) c = Math.min(c, vt(n, t, e[h], e[(h + 1) % e.length]));
        return c
    }

    function bt(n, t, e) {
        if (e.length < 3) return 1 / 0;
        const c = Vt(n, t, e);
        return At(n, t, e) ? -c : c
    }
    const ft = (n, t = 0) => {
            let e = 1 / 0,
                c = 1 / 0,
                h = -1 / 0,
                o = -1 / 0;
            for (const [i, r] of n) e = Math.min(e, i), c = Math.min(c, r), h = Math.max(h, i), o = Math.max(o, r);
            return {
                x0: e - t,
                y0: c - t,
                x1: h + t,
                y1: o + t
            }
        },
        ut = (n, t, e) => Math.hypot(Math.max(e.x0 - n, 0, n - e.x1), Math.max(e.y0 - t, 0, t - e.y1)),
        Z = 64;

    function $t(n, t) {
        const e = new Float32Array(t * t * 4),
            c = n.size / t,
            h = [...n.fields.map(s => ({
                outline: s.outline,
                code: It(s.crop, s.rows.angle)
            })), ...n.orchards.map(s => ({
                outline: s.outline,
                code: It("orchard", 0)
            }))].filter(s => s.outline.length >= 3).map(s => ({
                ...s,
                box: ft(s.outline)
            })),
            o = n.paths.filter(s => s.height <= 0 && s.kind !== "ropeWalk" && s.line.length > 1).map(s => ({
                ...s,
                box: ft(s.line, s.width)
            })),
            i = n.yard.length >= 3 ? n.yard : null,
            r = i ? ft(i) : null,
            u = ft(n.clearing.outline);
        for (let s = 0; s < t; s++)
            for (let d = 0; d < t; d++) {
                const M = (d + .5) * c,
                    a = (s + .5) * c,
                    l = (s * t + d) * 4;
                e[l] = ut(M, a, u) > Z ? Z : bt(M, a, n.clearing.outline);
                let f = Z;
                i && r && ut(M, a, r) < Z && (f = bt(M, a, i));
                for (const y of o)
                    if (!(ut(M, a, y.box) > f))
                        for (let m = 0; m + 1 < y.line.length; m++) f = Math.min(f, vt(M, a, y.line[m], y.line[m + 1]) - y.width / 2);
                e[l + 1] = f;
                let w = Z,
                    S = 0;
                for (const y of h) {
                    if (ut(M, a, y.box) > w) continue;
                    const m = bt(M, a, y.outline);
                    m < w && (w = m, S = y.code)
                }
                e[l + 2] = w, e[l + 3] = w < Z ? S : 0
            }
        return e
    }
    const O = 8,
        Mt = 45e3,
        Jt = .22,
        Qt = 1.3,
        Xt = 2.1,
        _t = kt.filter(n => n !== "orchard" && n !== "pasture" && n !== "fallow"),
        Ct = 0,
        jt = 1,
        Zt = 2,
        st = 3,
        tn = 4,
        zt = 5,
        nn = 6,
        Lt = 7,
        mt = 8,
        xt = 9,
        on = 10,
        en = 11,
        dt = 12,
        sn = 13,
        cn = 14,
        Pt = 15,
        an = {
            maize: Ct,
            sugarcane: Ct,
            manioc: jt,
            rice: Zt,
            taro: st,
            beans: st,
            yam: st,
            vegetables: st,
            pineapple: tn
        },
        ct = (n, t) => {
            const e = Math.sin(n * 127.1 + t * 311.7) * 43758.5453;
            return e - Math.floor(e)
        };

    function hn(n, t, e) {
        const c = Math.cos(n.angle),
            h = Math.sin(n.angle),
            o = t - n.at[0],
            i = e - n.at[1],
            r = Math.abs(-o * h + i * c),
            u = o * c + i * h,
            s = n.veranda.depth,
            d = n.veranda.wrap ? n.width / 2 + s : n.width / 2,
            M = n.depth / 2 + (n.veranda.wrap ? s : 0),
            a = n.depth / 2 + s;
        return Math.hypot(Math.max(r - d, 0), Math.max(u - a, -M - u, 0))
    }

    function Bt(n, t, e, c, h) {
        const o = n.n,
            i = Math.min(o - 1.001, Math.max(0, c / e * (o - 1))),
            r = Math.min(o - 1.001, Math.max(0, h / e * (o - 1))),
            u = Math.floor(i),
            s = Math.floor(r),
            d = i - u,
            M = r - s,
            a = t[s * o + u] + (t[s * o + u + 1] - t[s * o + u]) * d,
            l = t[(s + 1) * o + u] + (t[(s + 1) * o + u + 1] - t[(s + 1) * o + u]) * d;
        return a + (l - a) * M
    }

    function ln(n, t, e, c, h) {
        const o = Math.min(t - 1, Math.max(0, Math.floor(c / e * t))),
            i = Math.min(t - 1, Math.max(0, Math.floor(h / e * t)));
        return Math.round(n[(i * t + o) * 4 + 3])
    }

    function rn(n, t, e, c, h) {
        const o = e / t,
            i = Math.min(t - 1, Math.max(0, Math.round(c / o - .5))),
            r = Math.min(t - 1, Math.max(0, Math.round(h / o - .5)));
        return n[(r * t + i) * 4 + 2]
    }

    function fn(n, t, e, c, h, o = 1) {
        const i = n.size,
            r = [],
            u = n.buildings;
        n.fields.forEach((M, a) => {
            const l = M.crop,
                f = an[l],
                w = N[l];
            if (f === void 0 || w.rows <= 0 || M.outline.length < 3) return;
            const S = _t.indexOf(l),
                y = new j((n.seed ^ 15375) + a * 7919),
                m = .6 + .45 * y.next(),
                p = y.next(),
                x = l === "beans" && y.next() < .7,
                g = x ? zt : f,
                b = It(l, M.rows.angle),
                E = (b - 1) % 64 / 64 * Math.PI,
                A = Math.cos(E),
                I = Math.sin(E),
                k = -I,
                _ = A,
                D = w.rows,
                v = Math.max(x ? Qt : w.plants, Jt / D) / Math.max(.05, o);
            let ot = 1 / 0,
                K = -1 / 0,
                Y = 1 / 0,
                V = -1 / 0;
            for (const [F, T] of M.outline) {
                const $ = F + h[0],
                    J = T + h[1],
                    W = $ * A + J * I,
                    H = $ * k + J * _;
                ot = Math.min(ot, W), K = Math.max(K, W), Y = Math.min(Y, H), V = Math.max(V, H)
            }
            for (let F = Math.ceil(Y / D); F * D <= V; F++)
                for (let T = Math.ceil(ot / v); T * v <= K; T++) {
                    const $ = ct(F + a * .37, T);
                    if ($ < .05) continue;
                    const J = (T + (ct(T, F) - .5) * .3) * v,
                        W = (F + (ct(F * 3.1, T) - .5) * .12) * D,
                        H = J * A + W * k - h[0],
                        C = J * I + W * _ - h[1];
                    if (H < 0 || C < 0 || H >= i || C >= i) continue;
                    const St = rn(t, e, i, H, C);
                    if (St > -.35 || !At(H, C, M.outline) || ln(t, e, i, H, C) !== b || Bt(c, c.water, i, H, C) > .3 || u.some(G => hn(G, H, C) < .5)) continue;
                    const Ht = Math.min(1, (-St - .35) / 1.5),
                        L = (x ? Xt : w.height) * m * (.8 + .35 * ct(T * 1.7, F * 2.3)) * (.75 + .25 * Ht);
                    r.push(H, C, Bt(c, c.height, i, H, C), $, L, g, S, Math.min(.99, p * .6 + ct(F, T * 5.1) * .4))
                }
        });
        let s = new Float32Array(r);
        const d = s.length / O;
        if (d > Mt) {
            const M = new Float32Array(Mt * O);
            for (let a = 0; a < Mt; a++) {
                const l = Math.floor(a * d / Mt) * O;
                M.set(s.subarray(l, l + O), a * O)
            }
            s = M
        }
        return s
    }

    function z(n, t, e, c, h) {
        const o = Math.min(t - 1.001, Math.max(0, c / e * (t - 1))),
            i = Math.min(t - 1.001, Math.max(0, h / e * (t - 1))),
            r = Math.floor(o),
            u = Math.floor(i),
            s = o - r,
            d = i - u,
            M = n[u * t + r] + (n[u * t + r + 1] - n[u * t + r]) * s,
            a = n[(u + 1) * t + r] + (n[(u + 1) * t + r + 1] - n[(u + 1) * t + r]) * s;
        return M + (a - M) * d
    }

    function Ot(n, t, e, c, h, o) {
        const i = e / t,
            r = Math.min(t - 1.001, Math.max(0, c / i - .5)),
            u = Math.min(t - 1.001, Math.max(0, h / i - .5)),
            s = Math.floor(r),
            d = Math.floor(u),
            M = r - s,
            a = u - d,
            l = (S, y) => n[(y * t + S) * 4 + o],
            f = l(s, d) + (l(s + 1, d) - l(s, d)) * M,
            w = l(s, d + 1) + (l(s + 1, d + 1) - l(s, d + 1)) * M;
        return f + (w - f) * a
    }

    function un(n, t, e, c, h) {
        const o = Math.min(t - 1, Math.max(0, Math.floor(c / e * t))),
            i = Math.min(t - 1, Math.max(0, Math.floor(h / e * t))),
            r = Math.round(n[(i * t + o) * 4 + 3]);
        return r > 0 ? kt[Math.floor((r - 1) / 64)] : null
    }

    function Mn(n, t, e) {
        const c = Math.cos(n.angle),
            h = Math.sin(n.angle),
            o = t - n.at[0],
            i = e - n.at[1],
            r = Math.abs(-o * h + i * c),
            u = o * c + i * h,
            s = n.veranda.depth,
            d = n.veranda.wrap ? n.width / 2 + s : n.width / 2,
            M = n.depth / 2 + (n.veranda.wrap ? s : 0),
            a = n.depth / 2 + s;
        return Math.hypot(Math.max(r - d, 0), Math.max(u - a, -M - u, 0))
    }

    function at(n, t, e) {
        const c = (a, l) => {
                const f = Math.sin(a * 127.1 + l * 311.7 + e * 74.7) * 43758.5453;
                return f - Math.floor(f)
            },
            h = Math.floor(n),
            o = Math.floor(t),
            i = n - h,
            r = t - o,
            u = i * i * (3 - 2 * i),
            s = r * r * (3 - 2 * r),
            d = c(h, o) + (c(h + 1, o) - c(h, o)) * u,
            M = c(h, o + 1) + (c(h + 1, o + 1) - c(h, o + 1)) * u;
        return d + (M - d) * s
    }
    const wt = 0,
        Q = 1,
        U = 2,
        tt = 3,
        it = 4,
        Rt = 5,
        q = 6,
        ht = 7,
        Dt = 8,
        Nt = 9,
        nt = 6,
        gt = 16,
        pt = 6e4,
        Ut = [{
            shape: nn,
            tall: [1.2, 2.3]
        }, {
            shape: Lt,
            tall: [.7, 1.4]
        }, {
            shape: mt,
            tall: [.45, 1.1]
        }, {
            shape: xt,
            tall: [.8, 1.7]
        }, {
            shape: on,
            tall: [.5, 1.1]
        }, {
            shape: en,
            tall: [.9, 1.9]
        }, {
            shape: dt,
            tall: [.25, .55]
        }, {
            shape: sn,
            tall: [.12, .55]
        }, {
            shape: cn,
            tall: [.6, 1.1]
        }],
        mn = 40,
        lt = .5,
        yt = n => Math.min(1, Math.max(0, n)),
        P = (n, t, e) => {
            const c = yt((e - n) / (t - n));
            return c * c * (3 - 2 * c)
        };

    function xn(n, t, e) {
        let c = 1 / 0;
        for (let h = 0; h < e.length; h++) c = Math.min(c, Yt(n, t, e[h], e[(h + 1) % e.length]));
        return At(n, t, e) ? -c : c
    }

    function dn(n, t, e, c, h = 1) {
        const o = n.size,
            i = new j(n.seed ^ 6221079),
            r = pn(n.seed),
            u = Math.floor(o / lt),
            s = lt * lt * Math.max(0, h),
            d = c.n,
            M = n.ponds.filter(m => m.kind === "pond" && m.outline.length >= 3).map(m => {
                let p = 1 / 0,
                    x = 1 / 0,
                    g = -1 / 0,
                    b = -1 / 0;
                for (const [E, A] of m.outline) p = Math.min(p, E), x = Math.min(x, A), g = Math.max(g, E), b = Math.max(b, A);
                return {
                    outline: m.outline,
                    box: [p - 2, x - 2, g + 2, b + 2]
                }
            }),
            a = new Float32Array(128 * 128),
            l = [...n.trees, ...n.orchards.flatMap(m => m.trees)];
        for (const m of l) {
            if (m.kind === "stump" || m.kind === "sapling") continue;
            const p = m.crown * 1.15,
                x = Math.max(0, Math.floor((m.at[0] - p) / 2)),
                g = Math.min(127, Math.ceil((m.at[0] + p) / 2)),
                b = Math.max(0, Math.floor((m.at[1] - p) / 2)),
                E = Math.min(127, Math.ceil((m.at[1] + p) / 2));
            for (let A = b; A <= E; A++)
                for (let I = x; I <= g; I++) {
                    const k = Math.hypot(I * 2 + 1 - m.at[0], A * 2 + 1 - m.at[1]),
                        _ = A * 128 + I;
                    a[_] = Math.max(a[_], 1 - P(m.crown * .6, p, k))
                }
        }
        const f = new Float32Array(Nt),
            w = [];
        for (let m = 0; m < u; m++)
            for (let p = 0; p < u; p++) {
                const x = (p + i.next()) * lt,
                    g = (m + i.next()) * lt,
                    b = i.next(),
                    E = i.next();
                f.fill(0);
                const A = Ot(t, e, o, x, g, 0),
                    I = Ot(t, e, o, x, g, 1),
                    k = Ot(t, e, o, x, g, 2),
                    _ = z(c.forest, d, o, x, g),
                    D = A < 0,
                    v = P(.64, .8, at(x / 10, g / 10, r + 11.3));
                let ot = i.next(),
                    K = 0;
                const Y = k < 0 ? un(t, e, o, x, g) : null,
                    V = Y !== null && Y !== "pasture" && Y !== "fallow" && Y !== "orchard",
                    F = D && I < .3,
                    T = c.shore ? z(c.shore, d, o, x, g) : 1 / 0;
                if (T < 40) {
                    const L = c.bank;
                    K += wn(f, {
                        x,
                        y: g,
                        seed: r,
                        shore: T,
                        width: L ? Math.max(1, z(L.width, d, o, x, g)) : 8,
                        mud: L ? yt(z(L.mud, d, o, x, g)) : .3,
                        meadow: L ? yt(z(L.meadow, d, o, x, g)) : .5,
                        enclosed: L ? yt(z(L.enclosed, d, o, x, g)) : 0,
                        forest: _,
                        drift: v,
                        inClearing: D,
                        bare: V || F
                    })
                }
                for (const L of M) {
                    const [G, rt, et, bn] = L.box;
                    if (x < G || g < rt || x > et || g > bn) continue;
                    const Et = xn(x, g, L.outline);
                    Et < 0 && Et > -1.2 ? f[wt] += 1.2 : Et >= 0 && Et < 1.5 && !F && (f[Q] += .6)
                }
                if (!D && A < 10 && T > 0) {
                    const L = c.bank,
                        G = L ? Math.max(1, z(L.width, d, o, x, g)) : 8,
                        rt = P(.3, .6, _) * (T === 1 / 0 ? 1 : P(G, G * 1.4, T)),
                        et = 1 - P(3, 9, A);
                    f[it] += .9 * et * rt, f[Rt] += .18 * et * rt, f[Dt] += .5 * et * rt, K += .03 * et
                }
                if (D && A > -1.5 && !F && !V && (f[it] += .3 * P(.3, .6, _)), D && !F && !V) {
                    const L = (at(x / 4, g / 4, r + 7.7) - .5) * 3,
                        G = 1 - P(2, 7, -A + L);
                    f[tt] += .35 * G * P(.2, .6, _), f[U] += .1 * G, k >= 0 && (f[U] += .25 * (1 - P(.4, 1.4, k))), f[U] += .12 * (1 - P(.6, 1.4, I)), A < -1 && I > .8 && (f[q] += 1.6 * v), f[q] += .6 * v * G, K += .05 * (1 - P(.4, 1.2, Math.abs(I - .3))), k >= 0 && (K += .04 * (1 - P(.3, 1.2, k))), K += .004, Y === "fallow" && (f[U] += .3, f[Q] += .25, f[tt] += .04, f[q] += .5 * v)
                }
                const $ = a[Math.min(127, Math.floor(g / 2)) * 128 + Math.min(127, Math.floor(x / 2))];
                $ > 0 && !V && (f[Dt] += .9 * $ * (F ? .4 : 1)), f[ht] += K;
                const J = gn(x, g, o, r);
                let W = -1,
                    H = b;
                for (let L = 0; L < Nt; L++)
                    if (H -= f[L] * s * J, H < 0) {
                        W = L;
                        break
                    } if (W < 0 || W !== wt && W !== ht && z(c.water, d, o, x, g) > .3 || (W === q && (ot = (Math.floor(at(x / 30, g / 30, r + 19.1) * nt * .999) + .5) / nt), n.buildings.some(L => Mn(L, x, g) < .5))) continue;
                const [C, St] = Ut[W].tall, Ht = W === ht ? E * E * E : E;
                w.push(x, g, z(c.height, d, o, x, g), i.next(), (C + (St - C) * Ht) * (.55 + .45 * J), Ut[W].shape, gt + W, Math.min(.99, ot))
            }
        let S = new Float32Array(w);
        const y = S.length / O;
        if (y > pt) {
            const m = new Float32Array(pt * O);
            for (let p = 0; p < pt; p++) {
                const x = Math.floor(p * y / pt) * O;
                m.set(S.subarray(x, x + O), p * O)
            }
            S = m
        }
        return S
    }

    function wn(n, t) {
        const {
            x: e,
            y: c,
            seed: h,
            shore: o,
            width: i,
            mud: r,
            meadow: u,
            enclosed: s,
            forest: d,
            drift: M
        } = t, {
            inClearing: a,
            bare: l
        } = t;
        let f = 0;
        const w = P(.3, .6, at(e / 14, c / 14, h + 3.1)),
            S = (.15 + .85 * u + .45 * r) * (1 - .85 * s) * w;
        if (o < 0 && o > -.8 && (f += .04 * (1 - u)), o < .6 && o > -3.5 && (n[wt] += 3 * S * P(-3.5, -1.6, o)), o >= 0 && !l) {
            const y = 1 - P(i * .55, i + 1, o),
                m = 1 - s;
            if (n[Q] += (2.6 * u * y + .5 * r * (1 - P(1, 2.5, o))) * m, n[U] += (.6 * u + .15 * r) * y * m, n[q] += 1.2 * M * u * y * m, f += (.07 * (1 - u) + .012) * (1 - P(i * .4, i, o)), n[it] += 1.2 * s * (1 - P(i + 2, i + 6, o)), !a) {
                const p = P(i * .9, i * 1.3, o) * (1 - P(i + 5, i + 10, o)) * P(.3, .6, d);
                n[it] += .6 * p, n[Rt] += .12 * p
            }
            a && (n[Q] += .9 * (1 - P(1.5, 3.5, o)))
        }
        return f
    }

    function gn(n, t, e, c) {
        const h = Math.min(n, t, e - n, e - t);
        return P(2, mn, h + (at(n / 7, t / 7, c + 23.7) - .5) * 18)
    }
    const pn = n => n % 977 / 977;

    function yn(n, t) {
        const e = Math.sin(n * 12.9898 + t * 78.233) * 43758.5453;
        return e - Math.floor(e)
    }

    function Ft(n) {
        const t = e => Math.round(Math.sqrt(Math.min(1, Math.max(0, e))) * 255);
        return t(n[0]) * 65536 + t(n[1]) * 256 + t(n[2])
    }
    const R = (n, t, e) => {
            for (let c = 0; c < 3; c++) e[c] = Math.pow(Math.min(1, n[c] * t), 2.2)
        },
        Sn = {
            manioc: [.2, .33, .12],
            maize: [.34, .39, .15],
            rice: [.27, .42, .12],
            taro: [.13, .27, .15],
            beans: [.24, .36, .13],
            yam: [.21, .31, .11],
            pineapple: [.31, .36, .25],
            sugarcane: [.37, .42, .16],
            vegetables: [.25, .38, .15]
        };

    function En(n, t, e, c, h, o) {
        const i = _t[Math.round(n)] ?? "maize",
            r = Sn[i] ?? [.24, .35, .13],
            u = .86 + .28 * t;
        if (R(r, u, c), e === zt ? R([.46, .38, .28], .9 + .2 * t, h) : i === "manioc" ? R([.42, .27, .2], 1, h) : i === "maize" || i === "sugarcane" ? R([.45, .46, .22], u, h) : R(r, u * .85, h), i === "maize") R([.62, .54, .32], 1, o);
        else if (i === "pineapple") R([.6, .46, .17], 1, o);
        else
            for (let s = 0; s < 3; s++) o[s] = c[s]
    }
    const B = [];
    B[wt] = {
        leaf: [.33, .4, .17],
        stem: [.4, .42, .22],
        top: [.36, .24, .14]
    }, B[Q] = {
        leaf: [.34, .38, .16],
        stem: [.5, .46, .28],
        top: [.6, .53, .34]
    }, B[U] = {
        leaf: [.24, .36, .13],
        stem: [.3, .36, .16],
        top: [.82, .8, .66]
    }, B[tt] = {
        leaf: [.15, .26, .09],
        stem: [.3, .24, .17],
        top: [.15, .26, .09]
    }, B[it] = {
        leaf: [.2, .36, .12],
        stem: [.24, .3, .12],
        top: [.2, .36, .12]
    }, B[Rt] = {
        leaf: [.11, .27, .11],
        stem: [.18, .28, .1],
        top: [.11, .27, .11]
    }, B[q] = {
        leaf: [.22, .36, .13],
        stem: [.26, .38, .14],
        top: [.9, .85, .75]
    }, B[ht] = {
        leaf: [.47, .45, .41],
        stem: [.4, .38, .35],
        top: [.3, .36, .2]
    }, B[Dt] = {
        leaf: [.42, .3, .17],
        stem: [.58, .45, .2],
        top: [.5, .24, .14]
    };
    const qt = [
        [.9, .48, .66],
        [.96, .82, .26],
        [.93, .92, .86],
        [.96, .52, .2],
        [.62, .46, .88],
        [.86, .22, .2]
    ];

    function An(n, t, e, c, h) {
        const o = Math.round(n),
            i = B[o] ?? B[U];
        if (o === q) {
            const s = Math.min(nt - 1, Math.floor(t * nt));
            R(i.leaf, 1, e), R(i.stem, 1, c), R(qt[s % qt.length], 1, h);
            return
        }
        if (o === ht) {
            const s = .8 + .4 * t,
                d = t > .7 ? [1.12, .92, .78] : [1, 1, 1];
            R(i.leaf.map((M, a) => M * d[a]), s, e), R(i.stem.map((M, a) => M * d[a]), s, c), R(i.top, s, h);
            return
        }
        const r = .82 + .36 * t,
            u = Math.max(0, t - .6) * .5;
        R(i.leaf.map((s, d) => s + ([.12, .06, .04][d] - .02) * u), r, e), R(i.stem, r, c), R(i.top, .9 + .2 * t, h)
    }
    const Tt = 256,
        Kt = self;
    Kt.onmessage = ({
        data: n
    }) => {
        const t = performance.now(),
            {
                plan: e,
                ground: c
            } = n,
            h = n.tile && n.tileN >= Tt * .7 ? n.tile : $t(e, Tt),
            o = h === n.tile ? n.tileN : Tt;
        if (h !== n.tile && n.tile) {
            const a = n.tile,
                l = n.tileN;
            for (let f = 0; f < o; f++)
                for (let w = 0; w < o; w++) {
                    const S = Math.min(l - 1, Math.floor((w + .5) / o * l)),
                        y = Math.min(l - 1, Math.floor((f + .5) / o * l));
                    h[(f * o + w) * 4] = a[(y * l + S) * 4]
                }
        }
        const i = n.crops > 0 ? fn(e, h, o, c, n.corner, n.crops) : new Float32Array(0),
            r = n.wild > 0 ? dn(e, h, o, c, n.wild) : new Float32Array(0),
            u = n.gardens > 0 ? In(n, n.gardens) : new Float32Array(0),
            s = new Float32Array(i.length + r.length + u.length);
        s.set(i, 0), s.set(r, i.length), s.set(u, i.length + r.length);
        const d = kn(n, s),
            M = {
                id: n.id,
                runs: d,
                count: s.length / O,
                ms: performance.now() - t
            };
        Kt.postMessage(M, d.flatMap(a => [a.a.buffer, a.b.buffer]))
    };

    function kn(n, t) {
        const e = Math.floor(t.length / O),
            [c, h] = n.origin,
            o = new Map,
            i = Math.ceil(n.board / n.chunk) + 1;
        for (let M = 0; M < e; M++) {
            const a = M * O,
                l = c + t[a],
                f = h + t[a + 1];
            if (l < 0 || f < 0 || l >= n.board || f >= n.board) continue;
            const w = (Math.floor(f / n.chunk) * i + Math.floor(l / n.chunk)) * Pt + Math.round(t[a + 5]),
                S = o.get(w);
            S ? S.push(M) : o.set(w, [M])
        }
        const r = [0, 0, 0],
            u = [0, 0, 0],
            s = [0, 0, 0],
            d = [];
        for (const [M, a] of o) {
            const l = M % Pt,
                f = (M - l) / Pt,
                w = f % i,
                S = (f - w) / i,
                y = a.map(E => ({
                    k: E,
                    r: yn(c + t[E * O], h + t[E * O + 1])
                })).sort((E, A) => E.r - A.r),
                m = new Float32Array(y.length * 4),
                p = new Float32Array(y.length * 4);
            let x = 1 / 0,
                g = -1 / 0,
                b = 0;
            y.forEach(({
                k: E,
                r: A
            }, I) => {
                const k = E * O,
                    _ = t[k + 6],
                    D = t[k + 7];
                _ >= gt ? An(_ - gt, D, r, u, s) : En(_, D, l, r, u, s);
                const v = t[k + 2];
                m[I * 4] = c + t[k], m[I * 4 + 1] = v, m[I * 4 + 2] = h + t[k + 1], m[I * 4 + 3] = t[k + 4], p[I * 4] = Ft(r), p[I * 4 + 1] = Ft(u), p[I * 4 + 2] = Ft(s), p[I * 4 + 3] = Math.min(.999, A), x = Math.min(x, v), g = Math.max(g, v + t[k + 4]), b = Math.max(b, t[k + 4])
            }), d.push({
                ci: w,
                cj: S,
                shape: l,
                count: y.length,
                a: m,
                b: p,
                low: x,
                high: g,
                tall: b
            })
        }
        return d
    }

    function In(n, t) {
        const {
            plan: e,
            ground: c
        } = n, h = e.size, o = new j(e.seed ^ 10124770), i = [], r = (a, l) => z(c.height, c.n, h, a, l), u = (a, l) => z(c.water, c.n, h, a, l) > .3, s = (a, l, f, w, S, y = o.next()) => {
            a < 0 || l < 0 || a > h || l > h || u(a, l) || i.push(a, l, r(a, l), o.next(), S, w, gt + f, y)
        }, d = (a, l, f, w, S) => {
            a < 0 || l < 0 || a > h || l > h || u(a, l) || i.push(a, l, r(a, l), o.next(), S, w, _t.indexOf(f), o.next())
        };
        for (const a of n.hedges)
            for (let l = 0; l + 1 < a.length; l++) {
                const [f, w] = a[l], [S, y] = a[l + 1], m = Math.hypot(S - f, y - w), p = -(y - w) / (m || 1), x = (S - f) / (m || 1), g = 1.15 / Math.max(.2, t);
                let b = 0;
                for (let E = o.next() * g; E < m; E += g) {
                    if (b > 0) {
                        b -= g;
                        continue
                    }
                    o.next() < .025 && (b = 2 + o.next() * 6);
                    const A = f + (S - f) * E / m,
                        I = w + (y - w) * E / m;
                    for (const k of [-.45, .45]) {
                        if (o.next() < .2) continue;
                        const _ = k + (o.next() - .5) * .5;
                        s(A + p * _, I + x * _, tt, xt, 1.4 + o.next() * 1.2, .45 + o.next() * .55)
                    }
                    if (o.next() < .5) {
                        const k = (o.next() < .5 ? -1 : 1) * (.9 + o.next() * .8),
                            _ = o.next();
                        s(A + p * k, I + x * k, _ < .55 ? Q : _ < .85 ? U : q, _ < .55 ? Lt : _ < .85 ? mt : dt, _ < .85 ? .6 + o.next() * .6 : .3 + o.next() * .2, _ < .85 ? o.next() : Wt(o))
                    }
                }
            }
        for (const a of e.buildings) {
            if (a.role !== "home") continue;
            const l = Math.cos(a.angle),
                f = Math.sin(a.angle),
                w = a.depth / 2 + a.veranda.depth + 1.1,
                S = a.width / 2,
                y = Wt(o),
                m = Math.max(2, Math.round(a.width * 1.6 * t));
            for (let p = 0; p < m; p++) {
                const x = -S + a.width * (p + o.next() * .6) / m;
                if (Math.abs(x / a.width - a.door) < .12) continue;
                const g = w + o.next() * .9,
                    b = a.at[0] + l * g - f * x,
                    E = a.at[1] + f * g + l * x,
                    A = o.next();
                A < .55 ? s(b, E, q, dt, .3 + o.next() * .25, y) : A < .85 ? d(b, E, "vegetables", st, .35 + o.next() * .2) : d(b, E, "manioc", jt, .9 + o.next() * .5)
            }
            for (const p of [-1, 1]) {
                if (o.next() < .4) continue;
                const x = a.at[0] + l * w - f * p * (S + .8),
                    g = a.at[1] + f * w + l * p * (S + .8);
                s(x, g, tt, xt, .9 + o.next() * .6)
            }
        }
        const M = e.yard;
        if (M.length >= 3) {
            let a = 0,
                l = 0;
            for (const [w, S] of M) a += w, l += S;
            a /= M.length, l /= M.length;
            const f = Wt(o);
            for (let w = 0; w < M.length; w++) {
                const [S, y] = M[w], [m, p] = M[(w + 1) % M.length], x = Math.hypot(m - S, p - y), g = 1.4 / Math.max(.2, t);
                for (let b = o.next() * g; b < x; b += g) {
                    if (o.next() < .45) continue;
                    const E = S + (m - S) * b / x,
                        A = y + (p - y) * b / x,
                        I = Math.hypot(E - a, A - l) || 1,
                        k = .6 + o.next() * .9,
                        _ = E + (E - a) / I * k,
                        D = A + (A - l) / I * k;
                    o.next() < .6 ? s(_, D, q, dt, .28 + o.next() * .2, f) : s(_, D, U, mt, .4 + o.next() * .4)
                }
            }
        }
        for (const a of e.fences) {
            const l = a.closed ? [...a.line, a.line[0]] : a.line;
            for (let f = 0; f + 1 < l.length; f++) {
                const [w, S] = l[f], [y, m] = l[f + 1], p = Math.hypot(y - w, m - S), x = -(m - S) / (p || 1), g = (y - w) / (p || 1), b = (a.kind === "hedge" ? .9 : .8) / Math.max(.2, t);
                for (let E = o.next() * b; E < p; E += b) {
                    if (a.kind !== "hedge" && o.next() < .5) continue;
                    const A = w + (y - w) * E / p,
                        I = S + (m - S) * E / p;
                    if (a.gate && Math.hypot(A - a.gate[0], I - a.gate[1]) < 1.2) continue;
                    const k = (o.next() < .5 ? -1 : 1) * (.25 + o.next() * .4);
                    a.kind === "hedge" ? s(A + x * k * .6, I + g * k * .6, tt, xt, a.height * (.8 + o.next() * .4)) : o.next() < .6 ? s(A + x * k, I + g * k, Q, Lt, .5 + o.next() * .5) : s(A + x * k, I + g * k, U, mt, .4 + o.next() * .4)
                }
            }
        }
        return new Float32Array(i.length ? i : []).subarray(0, Math.floor(i.length / O) * O)
    }

    function Wt(n) {
        return (Math.floor(n.next() * nt * .999) + .5) / nt
    }
})();