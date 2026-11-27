var Ho = Object.defineProperty;
var _o = (zt, mt, xt) => mt in zt ? Ho(zt, mt, {
    enumerable: !0,
    configurable: !0,
    writable: !0,
    value: xt
}) : zt[mt] = xt;
var T = (zt, mt, xt) => _o(zt, typeof mt != "symbol" ? mt + "" : mt, xt);
(function() {
    "use strict";
    const mt = e => e.faces.flatMap(n => [n.land.buffer, n.water.buffer, n.cover.buffer]),
        xt = [
            [
                [1, 0, 0],
                [0, 0, -1],
                [0, -1, 0]
            ],
            [
                [-1, 0, 0],
                [0, 0, 1],
                [0, -1, 0]
            ],
            [
                [0, 1, 0],
                [1, 0, 0],
                [0, 0, 1]
            ],
            [
                [0, -1, 0],
                [1, 0, 0],
                [0, 0, -1]
            ],
            [
                [0, 0, 1],
                [1, 0, 0],
                [0, -1, 0]
            ],
            [
                [0, 0, -1],
                [-1, 0, 0],
                [0, -1, 0]
            ]
        ],
        gt = 63.6;

    function hn(e) {
        const n = Math.cos(e);
        return n / Math.sqrt(1 + n * n)
    }

    function Dn(e) {
        const n = Math.PI / 12 * e;
        return n + Math.atan2(Math.sin(n), Math.SQRT2 - Math.cos(n))
    }

    function $n(e) {
        return 12 / Math.PI * (e - Math.asin(Math.sin(e) / Math.SQRT2))
    }

    function fn(e, n, o, t = [0, 0, 0]) {
        const [s, a, c] = xt[e], i = Math.abs(n) >= Math.abs(o), r = Math.abs(i ? n : o);
        if (r < 1e-12) return t[0] = s[0], t[1] = s[1], t[2] = s[2], t;
        const l = i ? a : c,
            d = i ? c : a,
            f = (i ? n : o) < 0 ? -1 : 1,
            M = Dn((i ? o : n) / r),
            u = 1 - r * r * (1 - hn(M)),
            m = Math.sqrt(Math.max(0, 1 - u * u)),
            h = Math.cos(M) * f,
            p = Math.sin(M);
        for (let x = 0; x < 3; x++) t[x] = s[x] * u + (l[x] * h + d[x] * p) * m;
        return t
    }

    function Gt(e, n, o, t) {
        const [s, a, c] = xt[e], i = Math.hypot(n, o, t), r = (n * s[0] + o * s[1] + t * s[2]) / i, l = (n * a[0] + o * a[1] + t * a[2]) / i, d = (n * c[0] + o * c[1] + t * c[2]) / i;
        if (Math.abs(l) < 1e-12 && Math.abs(d) < 1e-12) return [0, 0];
        const f = Math.abs(l) >= Math.abs(d),
            M = f ? l : d,
            m = Math.atan2(f ? d : l, Math.abs(M)),
            h = Math.sqrt((1 - r) / (1 - hn(m))),
            p = $n(m),
            x = M < 0 ? -h : h;
        return f ? [x, p * h] : [p * h, x]
    }

    function qn(e, n, o) {
        const t = Math.abs(e),
            s = Math.abs(n),
            a = Math.abs(o);
        return t >= s && t >= a ? e > 0 ? 0 : 1 : s >= a ? n > 0 ? 2 : 3 : o > 0 ? 4 : 5
    }

    function un(e) {
        return e / Math.sqrt(2 * Math.PI / 3)
    }
    const Gn = {
        seed: 1337,
        faceAcres: 434,
        radius: un(434),
        faceSize: 744,
        hydrologySize: 256,
        landFraction: .72,
        terrain: {
            seaScale: 1.3,
            seaDepth: 400,
            plates: 18,
            mountainHeight: 1450,
            rangeHeight: 1700,
            crags: {
                height: 150,
                from: 450,
                scale: 90
            },
            hills: {
                from: .02,
                patches: 2.5,
                scale: 14,
                uplift: .5
            },
            folds: {
                from: .1,
                reach: .75,
                spacing: .1,
                uplift: 1.1
            },
            swells: {
                height: 28,
                scale: 22
            },
            mesas: {
                count: 40,
                apart: 28,
                inland: .02,
                below: 120,
                width: [12, 34],
                height: [90, 240]
            },
            volcanoes: {
                count: 9,
                apart: 150,
                inland: .06,
                width: [34, 60],
                height: [280, 560],
                crater: .14,
                lakes: .7
            },
            coasts: {
                from: .3,
                patches: 2.2,
                uplift: 1,
                lie: 5,
                reach: 35,
                steepness: 2,
                shelf: .85
            },
            erosionPasses: 30,
            tablelandFrom: 200,
            tablelandStep: 70,
            maxSlope: .9,
            hardSlope: 2,
            karst: {
                threshold: .36,
                spacing: 9,
                height: [50, 230]
            },
            inselbergs: {
                chance: .2,
                spacing: 36,
                width: [5, 12],
                height: [110, 320]
            }
        },
        rivers: {
            minDrainageArea: 600,
            widthScale: .0055,
            maxWidth: 3,
            meanderIterations: 400,
            meanderBelow: [25, 130],
            sinuosity: [1.15, 2.2],
            minOxbowWidth: .5,
            deltaMinWidth: .9
        },
        cliffs: {
            from: .1,
            patches: 3,
            onMountains: .5,
            retreat: [.6, 2.6],
            bays: 40,
            apron: 3,
            platform: [1.5, 10],
            underMountains: 25
        },
        lakeDepth: 12,
        falls: {
            chance: 1,
            drop: [46, 52],
            maxGorge: 100,
            perSystem: 3
        },
        canyons: {
            from: 20,
            depth: 120,
            over: 190
        },
        gorges: {
            threshold: .12,
            depth: [70, 190],
            wall: 2.2,
            reach: 18
        },
        pools: {
            springs: 40,
            blueHoles: 30,
            lagoons: 36,
            spacing: 60
        }
    };
    class jt {
        constructor(n) {
            T(this, "state");
            this.state = n >>> 0
        }
        next() {
            let n = this.state += 1831565813;
            return n = Math.imul(n ^ n >>> 15, n | 1), n ^= n + Math.imul(n ^ n >>> 7, n | 61), ((n ^ n >>> 14) >>> 0) / 4294967296
        }
        range(n, o) {
            return n + (o - n) * this.next()
        }
        int(n, o) {
            return n + Math.floor(this.next() * (o - n + 1))
        }
        gaussian() {
            const n = 1 - this.next(),
                o = this.next();
            return Math.sqrt(-2 * Math.log(n)) * Math.cos(2 * Math.PI * o)
        }
        fork(n) {
            let o = this.state ^ 2654435769;
            for (let t = 0; t < n.length; t++) o = Math.imul(o ^ n.charCodeAt(t), 16777619);
            return new jt(o >>> 0)
        }
    }
    const Un = xt;

    function Bn(e) {
        return Un[e]
    }

    function dn(e, n, o) {
        const t = qn(e, n, o),
            [s, a] = Gt(t, e, n, o);
        return {
            face: t,
            s,
            t: a
        }
    }

    function bt(e, n, o, t = [0, 0, 0]) {
        return fn(e, n, o, t)
    }
    const Mn = [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1],
        [1, 1],
        [-1, 1],
        [1, -1],
        [-1, -1]
    ];

    function Tt(e, n) {
        return (e + .5) / n * 2 - 1
    }
    class pn {
        constructor(n, o) {
            T(this, "size");
            T(this, "radius");
            T(this, "cells");
            T(this, "directions");
            T(this, "area");
            T(this, "neighbours");
            this.size = n, this.radius = o, this.cells = 6 * n * n, this.directions = new Float32Array(this.cells * 3), this.area = new Float32Array(this.cells), this.neighbours = new Int32Array(this.cells * 8);
            const t = [0, 0, 0],
                s = [
                    [0, 0, 0],
                    [0, 0, 0],
                    [0, 0, 0],
                    [0, 0, 0]
                ];
            let a = 0;
            for (let i = 0; i < 6; i++)
                for (let r = 0; r < n; r++) {
                    const l = Tt(r, n);
                    for (let d = 0; d < n; d++) {
                        const f = Tt(d, n),
                            M = this.index(i, d, r);
                        bt(i, f, l, t), this.directions.set(t, M * 3);
                        const u = 1 / n;
                        bt(i, f - u, l - u, s[0]), bt(i, f + u, l - u, s[1]), bt(i, f + u, l + u, s[2]), bt(i, f - u, l + u, s[3]);
                        const m = mn(s[0], s[1], s[2]) + mn(s[0], s[2], s[3]);
                        this.area[M] = m, a += m;
                        for (let h = 0; h < 8; h++) {
                            const p = this.neighbour(i, d + Mn[h][0], r + Mn[h][1]);
                            this.neighbours[M * 8 + h] = p === M ? -1 : p
                        }
                    }
                }
            const c = 4 * Math.PI * o * o / a;
            for (let i = 0; i < this.cells; i++) this.area[i] *= c
        }
        index(n, o, t) {
            return (n * this.size + t) * this.size + o
        }
        cellAt(n, o, t) {
            const {
                face: s,
                s: a,
                t: c
            } = dn(n, o, t), {
                size: i
            } = this, r = Math.min(i - 1, Math.max(0, Math.floor((a + 1) / 2 * i))), l = Math.min(i - 1, Math.max(0, Math.floor((c + 1) / 2 * i)));
            return this.index(s, r, l)
        }
        sample(n, o, t, s) {
            const {
                face: a,
                s: c,
                t: i
            } = dn(o, t, s), {
                size: r
            } = this, l = (c + 1) / 2 * r - .5, d = (i + 1) / 2 * r - .5, f = Math.floor(l), M = Math.floor(d), u = l - f, m = d - M, h = (w, y) => n[w >= 0 && y >= 0 && w < r && y < r ? this.index(a, w, y) : this.neighbour(a, w, y)], p = h(f, M) + (h(f + 1, M) - h(f, M)) * u, x = h(f, M + 1) + (h(f + 1, M + 1) - h(f, M + 1)) * u;
            return p + (x - p) * m
        }
        fill(n) {
            const o = new Float32Array(this.cells),
                t = this.directions;
            for (let s = 0; s < this.cells; s++) o[s] = n(t[s * 3], t[s * 3 + 1], t[s * 3 + 2], s);
            return o
        }
        resample(n, o) {
            return this.fill((t, s, a) => n.sample(o, t, s, a))
        }
        blur(n, o) {
            let t = n,
                s = new Float32Array(n.length);
            for (let a = 0; a < o; a++) {
                for (let c = 0; c < this.cells; c++) {
                    let i = t[c] * 2,
                        r = 2;
                    for (let l = 0; l < 8; l++) {
                        const d = this.neighbours[c * 8 + l];
                        if (d < 0) continue;
                        const f = l < 4 ? 1 : .7;
                        i += t[d] * f, r += f
                    }
                    s[c] = i / r
                } [t, s] = [s, t]
            }
            return n.set(t), n
        }
        neighbour(n, o, t) {
            const {
                size: s
            } = this;
            if (o >= 0 && t >= 0 && o < s && t < s) return this.index(n, o, t);
            const [a, c, i] = bt(n, Tt(o, s), Tt(t, s));
            return this.cellAt(a, c, i)
        }
    }

    function mn(e, n, o) {
        const t = n[0] - e[0],
            s = n[1] - e[1],
            a = n[2] - e[2],
            c = o[0] - e[0],
            i = o[1] - e[1],
            r = o[2] - e[2];
        return .5 * Math.hypot(s * r - a * i, a * c - t * r, t * i - s * c)
    }
    class Xn {
        constructor() {
            T(this, "items", []);
            T(this, "keys", [])
        }
        get size() {
            return this.items.length
        }
        push(n, o) {
            const {
                items: t,
                keys: s
            } = this;
            let a = t.length;
            for (t.push(n), s.push(o); a > 0;) {
                const c = a - 1 >> 1;
                if (s[c] <= o) break;
                t[a] = t[c], s[a] = s[c], a = c
            }
            t[a] = n, s[a] = o
        }
        pop() {
            const {
                items: n,
                keys: o
            } = this, t = n[0], s = n.pop(), a = o.pop(), c = n.length;
            if (c > 0) {
                let i = 0;
                for (;;) {
                    const r = 2 * i + 1;
                    if (r >= c) break;
                    const l = r + 1,
                        d = l < c && o[l] < o[r] ? l : r;
                    if (o[d] >= a) break;
                    n[i] = n[d], o[i] = o[d], i = d
                }
                n[i] = s, o[i] = a
            }
            return t
        }
    }

    function xn(e, n, o = Uint8Array.from(n, s => s < 0 ? 1 : 0), t) {
        const s = e.cells,
            a = new Int32Array(s).fill(-2),
            c = new Float32Array(s),
            i = new Int32Array(s),
            r = new Xn,
            {
                neighbours: l
            } = e,
            d = (u, m) => {
                for (let h = 0; h < 8; h++)
                    if (l[u * 8 + h] === m) return h < 4 ? 1 : Math.SQRT2;
                return 1
            };
        for (let u = 0; u < s; u++) o[u] && (a[u] = -1, c[u] = n[u], r.push(u, c[u]));
        let f = 0;
        for (; r.size > 0;) {
            const u = r.pop();
            i[f++] = u;
            for (let m = 0; m < 8; m++) {
                const h = l[u * 8 + m];
                h < 0 || a[h] !== -2 || (a[h] = u, c[h] = Math.max(n[h], c[u] + .001), r.push(h, c[h]))
            }
        }
        for (let u = 0; u < s; u++) {
            if (o[u]) continue;
            let m = a[u],
                h = (c[u] - c[m]) / d(u, m),
                p = 0;
            for (let x = 0; x < 8; x++) {
                const w = l[u * 8 + x];
                if (w < 0) continue;
                const y = (c[u] - c[w]) / (x < 4 ? 1 : Math.SQRT2);
                y > 0 && (p += y * y), y > h && (h = y, m = w)
            }
            if (t && p > 0) {
                let x = t() * p;
                for (let w = 0; w < 8; w++) {
                    const y = l[u * 8 + w];
                    if (y < 0) continue;
                    const g = (c[u] - c[y]) / (w < 4 ? 1 : Math.SQRT2);
                    if (!(g <= 0) && (x -= g * g, x <= 0)) {
                        m = y;
                        break
                    }
                }
            }
            a[u] = m
        }
        const M = Float32Array.from(e.area);
        for (let u = f - 1; u >= 0; u--) {
            const m = i[u],
                h = a[m];
            h >= 0 && (M[h] += M[m])
        }
        return {
            sphere: e,
            receiver: a,
            area: M,
            filled: c,
            isSea: o,
            order: i
        }
    }
    const Jn = .5 * (Math.sqrt(3) - 1),
        Nt = (3 - Math.sqrt(3)) / 6,
        It = new Float32Array([1, 1, -1, 1, 1, -1, -1, -1, 1, 0, -1, 0, 0, 1, 0, -1]);
    class Ot {
        constructor(n) {
            T(this, "perm", new Uint8Array(512));
            const o = new Uint8Array(256);
            for (let t = 0; t < 256; t++) o[t] = t;
            for (let t = 255; t > 0; t--) {
                const s = Math.floor(n.next() * (t + 1));
                [o[t], o[s]] = [o[s], o[t]]
            }
            for (let t = 0; t < 512; t++) this.perm[t] = o[t & 255]
        }
        sample(n, o) {
            const {
                perm: t
            } = this, s = (n + o) * Jn, a = Math.floor(n + s), c = Math.floor(o + s), i = (a + c) * Nt, r = n - (a - i), l = o - (c - i), d = r > l ? 1 : 0, f = r > l ? 0 : 1, M = r - d + Nt, u = l - f + Nt, m = r - 1 + 2 * Nt, h = l - 1 + 2 * Nt, p = a & 255, x = c & 255;
            let w = 0,
                y = .5 - r * r - l * l;
            if (y > 0) {
                const k = (t[p + t[x]] & 7) * 2;
                y *= y, w += y * y * (It[k] * r + It[k + 1] * l)
            }
            let g = .5 - M * M - u * u;
            if (g > 0) {
                const k = (t[p + d + t[x + f]] & 7) * 2;
                g *= g, w += g * g * (It[k] * M + It[k + 1] * u)
            }
            let z = .5 - m * m - h * h;
            if (z > 0) {
                const k = (t[p + 1 + t[x + 1]] & 7) * 2;
                z *= z, w += z * z * (It[k] * m + It[k + 1] * h)
            }
            return 70 * w
        }
        fbm(n, o, t, s = 2, a = .5) {
            let c = 0,
                i = 1,
                r = 0;
            for (let l = 0; l < t; l++) c += i * this.sample(n, o), r += i, i *= a, n *= s, o *= s;
            return c / r
        }
        ridged(n, o, t, s = 2, a = .5) {
            let c = 0,
                i = 1,
                r = 0,
                l = 1;
            for (let d = 0; d < t; d++) {
                let f = 1 - Math.abs(this.sample(n, o));
                f *= f * l, l = Math.min(1, f * 2), c += i * f, r += i, i *= a, n *= s, o *= s
            }
            return c / r
        }
    }

    function v(e, n, o) {
        const t = Math.min(1, Math.max(0, (o - e) / (n - e)));
        return t * t * (3 - 2 * t)
    }

    function Rt(e, n, o) {
        return e + (n - e) * o
    }

    function yn(e, n, o) {
        return e < n ? n : e > o ? o : e
    }

    function Ct(e, n) {
        let {
            x: o,
            y: t,
            w: s
        } = e;
        for (let a = 0; a < n; a++) {
            const c = [o[0]],
                i = [t[0]],
                r = [s[0]];
            for (let l = 0; l < o.length - 1; l++) c.push(.75 * o[l] + .25 * o[l + 1], .25 * o[l] + .75 * o[l + 1]), i.push(.75 * t[l] + .25 * t[l + 1], .25 * t[l] + .75 * t[l + 1]), r.push(.75 * s[l] + .25 * s[l + 1], .25 * s[l] + .75 * s[l + 1]);
            c.push(o[o.length - 1]), i.push(t[t.length - 1]), r.push(s[s.length - 1]), o = c, t = i, s = r
        }
        return {
            x: o,
            y: t,
            w: s
        }
    }

    function Ut(e, n, o, t) {
        const {
            x: s,
            y: a,
            w: c
        } = Bt(e, t / 6), i = s.length;
        for (let r = 1; r < i - 1; r++) {
            const l = v(0, 6, Math.min(r, i - 1 - r)),
                d = n.fbm(s[r] / t, a[r] / t, 3),
                f = n.fbm(s[r] / t + 41.3, a[r] / t - 17.9, 3);
            s[r] += d * o * l, a[r] += f * o * l
        }
        return {
            x: s,
            y: a,
            w: c
        }
    }

    function Bt(e, n) {
        const {
            x: o,
            y: t,
            w: s
        } = e, a = {
            x: [o[0]],
            y: [t[0]],
            w: [s[0]]
        };
        let c = 0;
        for (let l = 0; l < o.length - 1; l++) {
            const d = o[l + 1] - o[l],
                f = t[l + 1] - t[l],
                M = Math.hypot(d, f);
            let u = n - c;
            for (; u < M;) {
                const m = u / M;
                a.x.push(o[l] + d * m), a.y.push(t[l] + f * m), a.w.push(s[l] + (s[l + 1] - s[l]) * m), u += n
            }
            c = M - (u - n)
        }
        const i = o.length - 1;
        return Math.hypot(o[i] - a.x[a.x.length - 1], t[i] - a.y[a.y.length - 1]) < n * .5 && a.x.length > 1 && (a.x.pop(), a.y.pop(), a.w.pop()), a.x.push(o[i]), a.y.push(t[i]), a.w.push(s[i]), a
    }
    class Xt {
        constructor(n, o, t) {
            T(this, "cells", new Map);
            T(this, "cellSize");
            this.cellSize = t;
            for (let s = 0; s < n.length; s++) {
                const a = this.key(n[s], o[s]),
                    c = this.cells.get(a);
                c ? c.push(s) : this.cells.set(a, [s])
            }
        }
        key(n, o) {
            return Math.floor(o / this.cellSize) * 100003 + Math.floor(n / this.cellSize)
        }
        near(n, o, t) {
            const s = Math.floor(n / this.cellSize),
                a = Math.floor(o / this.cellSize);
            for (let c = -1; c <= 1; c++)
                for (let i = -1; i <= 1; i++) {
                    const r = this.cells.get((a + c) * 100003 + s + i);
                    if (r) {
                        for (const l of r)
                            if (t(l) === !0) return
                    }
                }
        }
    }

    function Yn(e, n) {
        const o = e.w.reduce((m, h) => m + h, 0) / e.w.length,
            t = Math.max(...e.w),
            s = Math.max(.12, Math.min(.8, o * .4));
        let {
            x: a,
            y: c,
            w: i
        } = Bt(e, s);
        const r = Array.from({
            length: 3
        }, () => ({
            wavelength: n.rng.range(6, 18),
            phase: n.rng.range(0, Math.PI * 2),
            amplitude: n.rng.range(.05, .15)
        }));
        for (let m = 1; m < a.length - 1; m++) {
            const h = a[m + 1] - a[m - 1],
                p = c[m + 1] - c[m - 1],
                x = Math.hypot(h, p) || 1;
            let w = 0;
            for (const y of r) {
                const g = m * s / (i[m] * y.wavelength);
                w += y.amplitude * i[m] * Math.sin(g * Math.PI * 2 + y.phase)
            }
            a[m] += -p / x * w, c[m] += h / x * w
        }
        const l = -1,
            d = 2.5,
            f = .12,
            M = s * .2,
            u = a.length * (n.maxSinuosity ?? 4);
        for (let m = 0; m < n.iterations; m++) {
            const h = a.length;
            if (h < 5 || h > u) break;
            const p = new Float64Array(h);
            for (let b = 1; b < h - 1; b++) {
                const I = a[b] - a[b - 1],
                    A = c[b] - c[b - 1],
                    P = a[b + 1] - a[b],
                    _ = c[b + 1] - c[b],
                    L = I * _ - A * P,
                    E = Math.hypot(I, A),
                    j = Math.hypot(P, _),
                    O = Math.hypot(I + P, A + _);
                p[b] = E * j * O > 0 ? 2 * L / (E * j * O) * i[b] : 0
            }
            const x = new Float64Array(h);
            for (let b = 1; b < h - 1; b++) x[b] = .25 * p[b - 1] + .5 * p[b] + .25 * p[b + 1];
            let w = 0,
                y = 0,
                g = 0;
            const z = (h - 1) * s,
                k = a.slice(),
                S = c.slice();
            for (let b = 1; b < h - 1; b++) {
                const I = Math.exp(-s / (1.6 * i[b]));
                w = I * (w + x[b - 1]), y = I * (y + 1);
                const A = l * x[b] + d * w / y;
                g += s;
                const P = v(0, 4 * i[b], g) * v(0, 6 * i[b], z - g),
                    _ = n.mobility(a[b], c[b]) * P * v(.08, .6, i[b]);
                if (_ <= 0) continue;
                const L = a[b + 1] - a[b - 1],
                    E = c[b + 1] - c[b - 1],
                    j = Math.hypot(L, E) || 1,
                    O = Math.max(-M, Math.min(M, -A * f * i[b] * _));
                k[b] += -E / j * O, S[b] += L / j * O
            }
            for (let b = 1; b < h - 1; b++) a[b] = .96 * k[b] + .02 * (k[b - 1] + k[b + 1]), c[b] = .96 * S[b] + .02 * (S[b - 1] + S[b + 1]);
            ({
                x: a,
                y: c,
                w: i
            } = Bt({
                x: a,
                y: c,
                w: i
            }, s));
            const F = new Xt(a, c, t);
            for (let b = 0; b < a.length; b++) {
                let I = -1;
                const A = Math.ceil(7 * i[b] / s);
                if (F.near(a[b], c[b], P => {
                        P > b + A && Math.hypot(a[P] - a[b], c[P] - c[b]) < i[b] && (I = Math.max(I, P))
                    }), I > 0) {
                    n.onCutoff(a.slice(b, I + 1), c.slice(b, I + 1), i[b], m), a.splice(b + 1, I - b - 1), c.splice(b + 1, I - b - 1), i.splice(b + 1, I - b - 1);
                    break
                }
            }
        }
        return {
            x: a,
            y: c,
            w: i
        }
    }

    function wn(e, n) {
        const o = new Xt(n.x, n.y, 2);
        for (let i = 0; i < e.x.length; i++) {
            let r = -1;
            if (o.near(e.x[i], e.y[i], l => {
                    const d = n.width[l] * .5;
                    if (Math.hypot(n.x[l] - e.x[i], n.y[l] - e.y[i]) < d) return r = l, !0
                }), r >= 0 && i > 2) return {
                x: [...e.x.slice(0, i), n.x[r]],
                y: [...e.y.slice(0, i), n.y[r]],
                w: [...e.w.slice(0, i), e.w[i]]
            }
        }
        const t = e.x[e.x.length - 1],
            s = e.y[e.y.length - 1];
        let a = 0,
            c = 1 / 0;
        for (let i = 0; i < n.x.length; i++) {
            const r = Math.hypot(n.x[i] - t, n.y[i] - s);
            r < c && (c = r, a = i)
        }
        return {
            x: [...e.x, n.x[a]],
            y: [...e.y, n.y[a]],
            w: [...e.w, e.w[e.w.length - 1]]
        }
    }

    function Qn(e, n, o, t) {
        const s = [],
            {
                level: a
            } = o.lake,
            c = o.rivers.meanderIterations,
            [i, r] = o.rivers.meanderBelow ?? [40, 220],
            [l, d] = o.rivers.sinuosity ?? [1.5, 2.2],
            f = (h, p) => 1 - v(a + i, a + r, n.sample(h, p)),
            M = new Ot(t.fork("wander")),
            u = new Wt(e),
            m = [...e].sort((h, p) => h.depth - p.depth);
        for (const h of m) {
            let p = Ct({
                x: h.x,
                y: h.y,
                w: h.width
            }, 3);
            p = Ct(Ut(p, M, 2.2, 9), 1), h.parent >= 0 && (p = wn(p, e[h.parent]));
            const x = u.firstContact(p, h.parent);
            if (x) {
                const g = e[x.river];
                p = {
                    x: [...p.x.slice(0, x.index), g.x[x.point]],
                    y: [...p.y.slice(0, x.index), g.y[x.point]],
                    w: [...p.w.slice(0, x.index), p.w[x.index]]
                }, h.parent = g.id, h.depth = g.depth + 1
            }
            const w = p.w.reduce((g, z) => g + z, 0) / p.w.length,
                y = (g, z) => f(g, z) * v(2 * w, 8 * w, u.bankDistance(g, z));
            p = Yn(p, {
                iterations: c,
                maxSinuosity: t.fork(`sinuosity-${h.id}`).range(l, d),
                mobility: y,
                rng: t.fork(`river-${h.id}`),
                onCutoff: (g, z, k, S) => {
                    k < o.rivers.minOxbowWidth || s.push({
                        river: h.id,
                        x: g,
                        y: z,
                        width: k,
                        age: 1 - S / c,
                        level: 0
                    })
                }
            }), h.parent >= 0 && (p = wn(p, e[h.parent])), h.x = p.x, h.y = p.y, h.width = Kn(p, M), u.add(h.id)
        }
        return Vn(s, e)
    }

    function Kn(e, n) {
        const {
            x: o,
            y: t,
            w: s
        } = e, a = o.length, c = s.slice();
        let i = 0;
        for (let l = 1; l < a - 1; l++) {
            i += Math.hypot(o[l] - o[l - 1], t[l] - t[l - 1]);
            const d = o[l] - o[l - 1],
                f = t[l] - t[l - 1],
                M = o[l + 1] - o[l],
                u = t[l + 1] - t[l],
                m = Math.hypot(d, f),
                h = Math.hypot(M, u),
                p = Math.hypot(d + M, f + u),
                x = m * h * p > 0 ? Math.abs(2 * (d * u - f * M) / (m * h * p)) : 0,
                w = 1 + .22 * n.fbm(i / (8 * s[l]) + 31.1, 4.2, 3),
                y = 1 + Math.min(.3, x * s[l] * .6);
            c[l] = s[l] * w * y
        }
        const r = c.slice();
        for (let l = 2; l < a - 2; l++) r[l] = (c[l - 2] + c[l - 1] + c[l] + c[l + 1] + c[l + 2]) / 5;
        return r
    }
    const Ft = class Ft {
        constructor(n) {
            T(this, "cells", new Map);
            T(this, "rivers");
            this.rivers = n
        }
        key(n, o) {
            return o * 100003 + n
        }
        add(n) {
            const o = this.rivers[n];
            for (let t = 0; t < o.x.length; t++) {
                const s = this.key(Math.floor(o.x[t] / Ft.CELL), Math.floor(o.y[t] / Ft.CELL)),
                    a = this.cells.get(s);
                a ? a.push([n, t]) : this.cells.set(s, [
                    [n, t]
                ])
            }
        }
        visit(n, o, t) {
            const s = Math.floor(n / Ft.CELL),
                a = Math.floor(o / Ft.CELL);
            for (let c = -1; c <= 1; c++)
                for (let i = -1; i <= 1; i++) {
                    const r = this.cells.get(this.key(s + i, a + c));
                    if (r)
                        for (const [l, d] of r) t(l, d)
                }
        }
        bankDistance(n, o) {
            let t = 1 / 0;
            return this.visit(n, o, (s, a) => {
                const c = this.rivers[s],
                    i = Math.hypot(c.x[a] - n, c.y[a] - o) - c.width[a] / 2;
                i < t && (t = i)
            }), t
        }
        firstContact(n, o) {
            for (let t = 3; t < n.x.length - 1; t++) {
                let s = null;
                if (this.visit(n.x[t], n.y[t], (a, c) => {
                        if (s || a === o) return;
                        const i = this.rivers[a],
                            r = (i.width[c] + n.w[t]) / 2;
                        Math.hypot(i.x[c] - n.x[t], i.y[c] - n.y[t]) < r && (s = {
                            river: a,
                            point: c
                        })
                    }), s) return {
                    index: t,
                    ...s
                }
            }
            return null
        }
    };
    T(Ft, "CELL", 4);
    let Wt = Ft;

    function Vn(e, n) {
        const o = new Wt(n);
        n.forEach(i => o.add(i.id));
        const t = i => {
                const r = Math.floor(i.x.length * .15);
                return {
                    from: r,
                    to: i.x.length - r
                }
            },
            s = i => {
                const {
                    from: r,
                    to: l
                } = t(i);
                for (let d = r; d < l; d++)
                    if (o.bankDistance(i.x[d], i.y[d]) < i.width * .7) return !0;
                return !1
            },
            a = (i, r, l) => {
                const {
                    from: d,
                    to: f
                } = t(i), M = (i.width + r.width) * .75;
                for (let u = d; u < f; u++) {
                    let m = !1;
                    if (l.near(i.x[u], i.y[u], h => {
                            if (Math.hypot(r.x[h] - i.x[u], r.y[h] - i.y[u]) < M) return m = !0, !0
                        }), m) return !0
                }
                return !1
            },
            c = [];
        for (const i of [...e].sort((r, l) => r.age - l.age)) s(i) || c.some(r => a(i, r.oxbow, r.hash)) || c.push({
            oxbow: i,
            hash: new Xt(i.x, i.y, 4)
        });
        return c.map(i => i.oxbow).filter(i => i.age < .7).flatMap(i => Zn(ts(i, o)))
    }

    function Zn(e) {
        const n = e.x.length;
        if (n < 8) return [];
        const o = new jt(Math.floor(e.x[0] * 1e3 + e.y[0] * 7919)),
            t = e.width * o.range(.45, .65),
            s = .75 - e.age * .6,
            a = o.int(2, 4),
            c = [];
        for (let i = 0; i < a; i++) {
            const r = n / a,
                l = Math.floor(r * s * o.range(.6, 1));
            if (l < 4) continue;
            const d = Math.floor(i * r + o.range(0, r - l));
            c.push({
                ...e,
                width: t,
                x: e.x.slice(d, d + l),
                y: e.y.slice(d, d + l)
            })
        }
        return c
    }

    function ts(e, n) {
        const o = e.width * 1.6;
        let t = 0,
            s = e.x.length - 1;
        for (; t < s && n.bankDistance(e.x[t], e.y[t]) < o;) t++;
        for (; s > t && n.bankDistance(e.x[s], e.y[s]) < o;) s--;
        return {
            ...e,
            x: e.x.slice(t, s + 1),
            y: e.y.slice(t, s + 1)
        }
    }

    function ns(e, n, o, t) {
        const {
            lake: s
        } = o, {
            deltaMinWidth: a
        } = o.rivers, c = new Ot(t.fork("delta-noise")), i = [], r = e.filter(f => f.parent === -1 && f.width[f.width.length - 1] >= a), l = e.map(f => ({
            x: f.x,
            y: f.y,
            w: f.width
        })), d = [];
        for (const f of r) {
            const M = t.fork(`delta-${f.id}`);
            let u = f.x.length;
            const m = f.width[u - 1],
                h = f.x[u - 1],
                p = f.y[u - 1];
            if (d.some(([b, I]) => Math.hypot(b - h, I - p) < 45)) continue;
            d.push([h, p]);
            const x = Math.atan2(f.y[u - 1] - f.y[u - 4], f.x[u - 1] - f.x[u - 4]),
                w = M.range(18, 26) * Math.sqrt(m);
            n.addDeltaLobe({
                x: f.x[u - 1] + Math.cos(x) * w * .15,
                y: f.y[u - 1] + Math.sin(x) * w * .15,
                radius: w,
                angle: x
            });
            const y = gn(f.x[u - 1], f.y[u - 1], x, m, w * 3, n, s, M);
            if (y) {
                const b = Ct(Ut(y, c, .8, 5), 2);
                f.x.push(...b.x.slice(1)), f.y.push(...b.y.slice(1)), f.width.push(...b.w.slice(1)), u = f.x.length
            }
            const g = w * M.range(1.2, 1.8);
            let z = 0,
                k = u - 1;
            for (; k > 1 && z < g;) z += Math.hypot(f.x[k] - f.x[k - 1], f.y[k] - f.y[k - 1]), k--;
            if (k <= 1) continue;
            const S = Math.atan2(f.y[u - 1] - f.y[k], f.x[u - 1] - f.x[k]),
                F = M.int(2, 3);
            for (let b = 0; b < F; b++) {
                const I = b % 2 === 0 ? 1 : -1,
                    A = m * M.range(.35, .55);
                for (let P = 0; P < 4; P++) {
                    const _ = M.range(.45, .8) * (1 + Math.floor(b / 2) * .7) + P * .15,
                        L = gn(f.x[k], f.y[k], S + I * _, A, g * 3, n, s, M);
                    if (!L) continue;
                    const E = Ct(Ut(L, c, .6, 6), 2);
                    if (!os(E, l, 6 + 4 * m)) {
                        l.push(E), i.push({
                            id: e.length + i.length,
                            parent: f.id,
                            depth: f.depth + 1,
                            x: E.x,
                            y: E.y,
                            width: E.w,
                            level: [],
                            kind: "distributary"
                        });
                        break
                    }
                }
            }
            for (let b = k; b < u; b++) f.width[b] *= .7
        }
        return i
    }

    function ss(e, n, o, t, s, a, c, i) {
        const r = (o - e) * (i - a) - (t - n) * (c - s);
        if (r === 0) return !1;
        const l = ((s - e) * (i - a) - (a - n) * (c - s)) / r,
            d = ((s - e) * (t - n) - (a - n) * (o - e)) / r;
        return l > 0 && l < 1 && d > 0 && d < 1
    }

    function os(e, n, o) {
        let t = 0;
        for (let s = 1; s < e.x.length; s++)
            if (t += Math.hypot(e.x[s] - e.x[s - 1], e.y[s] - e.y[s - 1]), !(t < o)) {
                for (const a of n)
                    for (let c = 1; c < a.x.length; c++)
                        if (Math.hypot(a.x[c] - e.x[s], a.y[c] - e.y[s]) < (a.w[c] + e.w[s]) * .6 || ss(e.x[s - 1], e.y[s - 1], e.x[s], e.y[s], a.x[c - 1], a.y[c - 1], a.x[c], a.y[c])) return !0
            } return !1
    }

    function gn(e, n, o, t, s, a, c, i) {
        const l = {
            x: [e],
            y: [n],
            w: [t]
        };
        let d = e,
            f = n,
            M = o;
        for (let u = 0; u < s; u += .5) {
            let h = Math.atan2(c.y - f, c.x - d) - M;
            if (h = Math.atan2(Math.sin(h), Math.cos(h)), M += h * .02 + i.gaussian() * .04, d += Math.cos(M) * .5, f += Math.sin(M) * .5, l.x.push(d), l.y.push(f), l.w.push(t), a.lakeDistance(d, f) < -1) return l
        }
        return null
    }

    function es(e, n, o, t = {}) {
        const {
            size: s
        } = o, a = {
            viewport: o,
            bankDistance: new Float32Array(s * s).fill(1 / 0),
            across: new Float32Array(s * s).fill(1 / 0),
            width: new Float32Array(s * s),
            age: new Float32Array(s * s),
            id: new Float32Array(s * s),
            level: new Float32Array(s * s),
            union: new Float32Array(s * s).fill(1 / 0)
        }, c = t.margin ?? (() => 4), i = t.minPixels ?? 0;
        let r = 0;
        for (const l of e) {
            const d = l.parent >= 0 ? e.findIndex(f => f.id === l.parent) : -1;
            bn(a, l.x, l.y, {
                protect: d >= 0 ? d + 1 : 0,
                widthAt: f => l.width[f],
                levelAt: f => l.level[f] ?? 0,
                age: 0,
                id: ++r,
                margin: c,
                minPixels: i
            })
        }
        for (const l of n) {
            const d = Math.max(1, l.x.length - 1);
            bn(a, l.x, l.y, {
                widthAt: f => l.width * Math.pow(Math.sin(Math.PI * f / d), .6),
                levelAt: () => l.level,
                age: Math.max(.05, l.age),
                protect: 0,
                id: ++r,
                margin: c,
                minPixels: i
            })
        }
        return as(a), a
    }

    function as(e) {
        const {
            size: n
        } = e.viewport, {
            across: o
        } = e;
        let t = [];
        for (let a = 0; a < o.length; a++) Number.isFinite(o[a]) && t.push(a);
        if (t.length === 0) return;
        const s = new Uint8Array(o.length);
        for (const a of t) s[a] = 1;
        for (; t.length > 0;) {
            const a = [];
            for (const c of t) {
                const i = c % n,
                    r = o[c] < 0 ? -1 / 0 : 1 / 0;
                for (const l of [c - 1, c + 1, c - n, c + n]) l < 0 || l >= o.length || s[l] || l === c - 1 && i === 0 || l === c + 1 && i === n - 1 || (s[l] = 1, o[l] = r, a.push(l))
            }
            t = a
        }
    }

    function bn(e, n, o, t) {
        const {
            x: s,
            y: a,
            span: c,
            size: i
        } = e.viewport, r = i / c, l = t.minPixels / r, d = f => {
            const M = t.widthAt(f);
            return M > .25 ? Math.max(M, l) : M
        };
        for (let f = 0; f < n.length - 1; f++) {
            const M = n[f],
                u = o[f],
                m = n[f + 1],
                h = o[f + 1],
                p = d(f),
                x = d(f + 1),
                w = t.levelAt(f),
                y = t.levelAt(f + 1),
                g = Math.max(p, x) / 2 + t.margin(Math.max(p, x)),
                z = Math.floor((Math.min(M, m) - g - s) * r),
                k = Math.ceil((Math.max(M, m) + g - s) * r),
                S = Math.floor((Math.min(u, h) - g - a) * r),
                F = Math.ceil((Math.max(u, h) + g - a) * r);
            if (k < 0 || F < 0 || z >= i || S >= i) continue;
            const b = m - M,
                I = h - u,
                A = b * b + I * I || 1e-9;
            for (let P = Math.max(0, S); P <= Math.min(i - 1, F); P++) {
                const _ = a + (P + .5) / r;
                for (let L = Math.max(0, z); L <= Math.min(i - 1, k); L++) {
                    const E = s + (L + .5) / r,
                        j = ((E - M) * b + (_ - u) * I) / A;
                    if (f === n.length - 2 && j > 1) continue;
                    const O = Math.max(0, Math.min(1, j)),
                        U = M + b * O - E,
                        q = u + I * O - _,
                        X = p + (x - p) * O,
                        W = Math.sqrt(U * U + q * q),
                        Q = W - X / 2,
                        D = P * i + L;
                    Q < e.union[D] && (e.union[D] = Q), !(f === 0 && j < 0) && (e.id[D] === t.protect && e.width[D] < 1.5 / r && Math.abs(e.across[D]) < .6 / r || Q < e.bankDistance[D] && (e.bankDistance[D] = Q, e.across[D] = b * (_ - u) - I * (E - M) >= 0 ? W : -W, e.width[D] = X, e.age[D] = t.age, e.id[D] = t.id, e.level[D] = w + (y - w) * O))
                }
            }
        }
    }
    const cs = 4,
        is = 70;

    function kn(e) {
        const n = e.length,
            o = new Array(n);
        let t = 0,
            s = 0;
        for (let a = 0; a < n; a++) {
            for (; s < n && s < a + is;) t += e[s++];
            o[a] = t / (s - a), t -= e[a]
        }
        return o
    }
    const Sn = 15,
        ls = 2.5;

    function rs(e) {
        const n = [];
        let o = -1,
            t = -1;
        const s = () => {
            o >= 0 && e[o] - e[t] >= Sn && n.push([o, t]), o = -1
        };
        for (let a = 0; a + 1 < e.length; a++) {
            if (e[a] - e[a + 1] < ls) {
                o >= 0 && a - t > 2 && s();
                continue
            }
            o < 0 && (o = a), t = a + 1
        }
        return s(), n
    }

    function hs(e, n) {
        const o = rs(e),
            t = [];
        let s = 0;
        for (const [a, c] of o) {
            t.push(...kn(e.slice(s, a + 1)));
            const i = e[a],
                r = e[c];
            for (let l = a + 1; l < c; l++) t.push(Math.min(t[l - 1], Math.max(r, Math.min(i, n[l]))));
            s = c
        }
        return t.push(...kn(e.slice(s))), {
            levels: t,
            steps: o
        }
    }

    function fs(e, n, o, t, s) {
        var m;
        const a = t.lake.level,
            c = h => h.x.map((p, x) => o.sample(p, h.y[x])),
            i = h => {
                const p = h.x.length,
                    x = c(h);
                return x.map((w, y) => {
                    let g = 0,
                        z = 0;
                    for (let k = Math.max(0, y - 4); k <= Math.min(p - 1, y + 4); k++) g += x[k], z++;
                    return g / z
                })
            },
            r = (h, p, x = a) => {
                let w = 1 / 0;
                const y = h.map(g => (w = Math.min(w, g), Math.max(x, w)));
                return hs(y, p)
            },
            l = e.filter(h => h.kind === "river").sort((h, p) => h.depth - p.depth),
            d = new Set,
            f = [],
            M = new Map;
        for (const h of e) {
            if (h.kind !== "river" || h.parent < 0) continue;
            const p = e[h.parent],
                x = h.x.length;
            if (!p || x === 0 || p.x.length === 0) continue;
            const w = Jt(p, h.x[x - 1], h.y[x - 1]);
            M.set(p, Math.min(M.get(p) ?? 1 / 0, w))
        }
        for (const h of l) {
            const p = h.parent >= 0 ? e[h.parent] : null;
            if (p && d.has(p)) {
                d.add(h);
                continue
            }
            let x = i(h),
                w = c(h);
            if (p) {
                const y = p.level[Jt(p, h.x[h.x.length - 1], h.y[h.y.length - 1])];
                let g = 0;
                for (let A = 0; A < x.length; A++) x[A] < y - cs && (g = A + 1);
                g = Math.min(g, M.get(h) ?? 1 / 0);
                const z = Math.min(x.length, 12);
                if (g >= x.length - z && (g = 0), g > 0) {
                    if (x.length - g < 24) {
                        d.add(h);
                        continue
                    }
                    for (const A of ["x", "y", "width"]) h[A] = h[A].slice(g);
                    x = x.slice(g), w = w.slice(g)
                }
                const {
                    levels: k,
                    steps: S
                } = r(x, w, y);
                f.push(...S.map(([A, P]) => ({
                    river: h,
                    lip: A,
                    foot: P
                })));
                const F = k.length,
                    b = Math.min(F - 1, 20),
                    I = Math.max(F - 1 - b, ((m = S.at(-1)) == null ? void 0 : m[1]) ?? 0);
                for (let A = I; A < F; A++) {
                    const P = (A - I) / Math.max(1, F - 1 - I);
                    k[A] = k[A] * (1 - P) + y * P
                }
                h.level = k
            } else {
                const {
                    levels: y,
                    steps: g
                } = r(x, w);
                f.push(...g.map(([z, k]) => ({
                    river: h,
                    lip: z,
                    foot: k
                }))), h.level = y
            }
        }
        const u = f.filter(h => !d.has(h.river));
        if (d.size > 0)
            for (const h of d) h.x = [], h.y = [], h.width = [], h.level = [];
        for (const h of e) {
            if (h.kind !== "distributary") continue;
            const p = e[h.parent],
                x = p.level[Jt(p, h.x[0], h.y[0])];
            h.level = r(i(h), c(h)).levels.map((w, y, g) => Math.min(x, Math.max(a, w), x - y / g.length * (x - a)))
        }
        for (const h of n) {
            let p = 1 / 0;
            for (let x = 0; x < h.x.length; x++) p = Math.min(p, o.sample(h.x[x], h.y[x]));
            h.level = Math.max(a, p)
        }
        return u
    }

    function Jt(e, n, o) {
        let t = 0,
            s = 1 / 0;
        for (let a = 0; a < e.x.length; a++) {
            const c = Math.hypot(e.x[a] - n, e.y[a] - o);
            c < s && (s = c, t = a)
        }
        return t
    }

    function Dt(e) {
        return 1.5 + 7 * e
    }

    function us(e, n, o, t, s, a) {
        if (s > .6) return n < 0 ? Math.min(e, t + .5) : e;
        if (n < 0) {
            const d = 1.5 + 2.5 * o;
            return Math.min(e, t - d * v(.3, -o / 2, n))
        }
        const c = 1 - v(a + 60, a + 260, t),
            i = Rt(.6 + o, Dt(o), c),
            r = 1 - v(0, i, n),
            l = t + 1 + n * .15;
        return e > l ? Rt(e, l, r) : Rt(e, Math.max(e, t + .5), r * .5)
    }

    function Yt(e, n, o, t) {
        return es(e, n, {
            x: 0,
            y: 0,
            span: o.worldSize,
            size: t
        }, {
            margin: Dt
        })
    }

    function ds(e, n, o, t) {
        const s = Yt(n, o, t, e.size),
            {
                level: a
            } = t.lake,
            {
                data: c,
                size: i
            } = e,
            r = Float32Array.from(c),
            l = new Float32Array(c.length),
            d = new Float32Array(c.length),
            f = new Float32Array(c.length).fill(1 / 0),
            M = new Float32Array(c.length),
            u = new Float32Array(c.length),
            m = new Float32Array(c.length),
            h = new Float32Array(c.length).fill(1 / 0),
            p = [],
            x = i / t.worldSize,
            w = [...n.map(y => ({
                x: y.x,
                y: y.y,
                widthAt: g => y.width[g],
                levelAt: g => y.level[g] ?? 0,
                age: 0
            })), ...o.map(y => {
                const g = Math.max(1, y.x.length - 1);
                return {
                    x: y.x,
                    y: y.y,
                    widthAt: z => y.width * Math.pow(Math.sin(Math.PI * z / g), .6),
                    levelAt: () => y.level,
                    age: Math.max(.05, y.age)
                }
            })];
        for (const y of w) {
            const {
                x: g,
                y: z
            } = y;
            for (let k = 0; k < g.length - 1; k++) {
                const S = g[k],
                    F = z[k],
                    b = g[k + 1] - S,
                    I = z[k + 1] - F,
                    A = y.widthAt(k),
                    P = y.widthAt(k + 1),
                    _ = y.levelAt(k),
                    L = y.levelAt(k + 1),
                    E = Math.max(A, P) / 2 + Dt(Math.max(A, P)),
                    j = Math.max(0, Math.floor((Math.min(S, S + b) - E) * x)),
                    O = Math.min(i - 1, Math.ceil((Math.max(S, S + b) + E) * x)),
                    U = Math.max(0, Math.floor((Math.min(F, F + I) - E) * x)),
                    q = Math.min(i - 1, Math.ceil((Math.max(F, F + I) + E) * x)),
                    X = b * b + I * I || 1e-9;
                for (let W = U; W <= q; W++) {
                    const Q = (W + .5) / x;
                    for (let D = j; D <= O; D++) {
                        const st = (D + .5) / x,
                            it = Math.max(0, Math.min(1, ((st - S) * b + (Q - F) * I) / X)),
                            Mt = A + (P - A) * it,
                            yt = Math.hypot(S + b * it - st, F + I * it - Q) - Mt / 2,
                            ot = W * i + D;
                        yt >= f[ot] || (f[ot] === 1 / 0 && p.push(ot), f[ot] = yt, M[ot] = Mt, u[ot] = _ + (L - _) * it, m[ot] = Dt(Mt))
                    }
                }
            }
            for (const k of p) {
                const S = f[k],
                    F = us(r[k], S, M[k], u[k], y.age, a),
                    b = (1 - v(m[k] * .5, m[k], S)) / Math.pow(Math.max(S, 0) + .05, 2);
                l[k] += b, d[k] += b * F, S < .5 / x && (h[k] = Math.min(h[k], F)), f[k] = 1 / 0
            }
            p.length = 0
        }
        for (let y = 0; y < c.length; y++) l[y] !== 0 && (c[y] = Math.min(d[y] / l[y], h[y]));
        return s
    }

    function An(e, n = 0) {
        const o = e.width[0],
            t = o * n,
            s = n > 0 ? 1 : Math.min(5, Math.max(2, o * 12));
        let a = 0;
        for (let c = 0; c < e.x.length && (c > 0 && (a += Math.hypot(e.x[c] - e.x[c - 1], e.y[c] - e.y[c - 1])), !(a >= s)); c++) {
            const i = a / s;
            e.width[c] = Rt(t, e.width[c], i * i * (3 - 2 * i) * i)
        }
        return s
    }

    function Ms(e, n, o) {
        let t = 0;
        for (let s = 0; s < e.x.length && (s > 0 && (t += Math.hypot(e.x[s] - e.x[s - 1], e.y[s] - e.y[s - 1])), !(t >= o)); s++) {
            const a = n.sample(e.x[s], e.y[s]) - .5,
                c = Rt(a, e.level[s], v(0, o, t));
            e.level[s] = Math.max(e.level[s], c)
        }
        for (let s = 1; s < e.level.length; s++) e.level[s] = Math.min(e.level[s], e.level[s - 1])
    }

    function ps(e, n) {
        const o = e.x.length;
        if (o < 5) return;
        const t = o - 1;
        let s = e.x[t],
            a = e.y[t];
        if (n.sample(s, a) <= 1.5) return;
        const {
            size: c,
            cellSize: i
        } = n, r = Math.floor(s / i), l = Math.floor(a / i), d = Math.ceil(40 / i);
        let f = 0,
            M = 0,
            u = 1 / 0;
        for (let x = Math.max(0, l - d); x <= Math.min(c - 1, l + d); x++)
            for (let w = Math.max(0, r - d); w <= Math.min(c - 1, r + d); w++) {
                if (n.data[x * c + w] >= -.5) continue;
                const y = (w - r) ** 2 + (x - l) ** 2;
                y < u && (u = y, f = (w + .5) * i, M = (x + .5) * i)
            }
        if (!Number.isFinite(u)) return;
        let m = Math.atan2(a - e.y[t - 4], s - e.x[t - 4]);
        const h = e.width[t],
            p = .15;
        for (let x = 0; x < 60; x += p) {
            const w = Math.hypot(f - s, M - a);
            let g = Math.atan2(M - a, f - s) + Math.sin(x * .35 + e.id) * .4 * Math.min(1, w / 4) - m;
            if (g = Math.atan2(Math.sin(g), Math.cos(g)), m += Math.max(-.06, Math.min(.06, g)), s += Math.cos(m) * p, a += Math.sin(m) * p, e.x.push(s), e.y.push(a), e.width.push(h), n.sample(s, a) < 0) break
        }
    }
    const Qt = 3;

    function ms(e, n) {
        const o = e.x.length;
        if (o < 3) return;
        const t = o - 1,
            s = e.x[t],
            a = e.y[t];
        if (n.sample(s, a) > 1.5) return;
        const c = Math.max(0, t - 4);
        let i = s - e.x[c],
            r = a - e.y[c];
        const l = Math.hypot(i, r) || 1;
        i /= l, r /= l;
        const d = .25;
        let f = 0;
        for (let M = d; M < 40; M += d) {
            const u = s + i * M,
                m = a + r * M;
            e.x.push(u), e.y.push(m), e.width.push(e.width[t] * (1 + M * .08));
            const h = -n.sample(u, m);
            if (h < -1) {
                const p = e.x.length - o;
                e.x.splice(o, p), e.y.splice(o, p), e.width.splice(o, p), xs(e, n, i, r);
                return
            }
            if (h > Qt || h > .5 && h < f - .3) break;
            f = Math.max(f, h)
        }
    }

    function xs(e, n, o, t) {
        const s = e.x.length,
            a = s - 1;
        let c = e.x[a],
            i = e.y[a],
            r = Math.atan2(t, o);
        const l = e.width[a],
            d = .15,
            f = .5;
        let M = 0;
        for (let m = d; m < 12; m += d) {
            const h = n.sample(c + f, i) - n.sample(c - f, i),
                p = n.sample(c, i + f) - n.sample(c, i - f);
            if (Math.hypot(h, p) > 1e-6) {
                let w = Math.atan2(-p, -h) - r;
                w = Math.atan2(Math.sin(w), Math.cos(w)), r += Math.max(-.2, Math.min(.2, w))
            }
            c += Math.cos(r) * d, i += Math.sin(r) * d, e.x.push(c), e.y.push(i);
            const x = -n.sample(c, i);
            if (x > 0 && (M += d), e.width.push(l * (1 + M * .08)), x > Qt || M > Qt * 2) return;
            if (x < -2) break
        }
        if (M > 0) return;
        const u = e.x.length - s;
        e.x.splice(s, u), e.y.splice(s, u), e.width.splice(s, u)
    }
    const Fn = 1.5;

    function ys(e, n, o) {
        if (e.kind !== "river" || e.parent < 0) return;
        const t = n[e.parent];
        if (e.x.length < 3 || t.x.length === 0) return;
        const s = (l, d) => {
            let f = 1 / 0,
                M = 0;
            for (let u = 0; u < t.x.length; u++) {
                const m = Math.hypot(t.x[u] - l, t.y[u] - d);
                m < f && (f = m, M = t.width[u] / 2)
            }
            return {
                d: f,
                half: M
            }
        };
        let a = e.x.length - 1;
        for (let l = 1; l < e.x.length; l++) {
            const d = s(e.x[l], e.y[l]);
            if (d.d <= d.half) {
                a = l;
                break
            }
        }
        for (const l of ["x", "y", "width", "level"]) e[l] = e[l].slice(0, a + 1);
        const c = o * 1.3;
        ws(t, e.x[a], e.y[a], c, 1.2);
        const i = Math.max(e.width[a], c);
        let r = 0;
        for (let l = a; l > 0 && r < Fn; l--) {
            const d = 1 - Math.max(0, r - .6) / (Fn - .6);
            e.width[l] = Math.max(e.width[l], e.width[l] + (i - e.width[l]) * d * d * (3 - 2 * d)), r += Math.hypot(e.x[l] - e.x[l - 1], e.y[l] - e.y[l - 1])
        }
    }

    function ws(e, n, o, t, s) {
        let a = 0,
            c = 1 / 0;
        for (let i = 0; i < e.x.length; i++) {
            const r = Math.hypot(e.x[i] - n, e.y[i] - o);
            r < c && (c = r, a = i)
        }
        for (const i of [-1, 1]) {
            let r = 0;
            for (let l = a; l >= 0 && l < e.x.length && r < s; l += i) {
                const d = 1 - r / s,
                    f = t * (d * d * (3 - 2 * d));
                e.width[l] = Math.max(e.width[l], f);
                const M = l + i;
                if (M < 0 || M >= e.x.length) break;
                r += Math.hypot(e.x[M] - e.x[l], e.y[M] - e.y[l])
            }
        }
    }

    function gs(e, n) {
        const o = e.x.length;
        for (let t = 0; t < o - 1; t++) {
            const s = e.width[t] / 2 + .3;
            if (n.sample(e.x[t], e.y[t]) < s) {
                if (t < o - 1)
                    for (const a of ["x", "y", "width", "level"]) e[a] = e[a].slice(0, t + 1);
                return
            }
        }
    }
    const bs = .08;

    function ks(e, n) {
        const o = Math.max(1.5, e.width * 2),
            t = 2 * o * gt;
        let s = 0;
        for (let a = 0; a < e.x.length; a++) {
            const c = e.x[a],
                i = e.y[a],
                r = (n.sample(c + o, i) - n.sample(c - o, i)) / t,
                l = (n.sample(c, i + o) - n.sample(c, i - o)) / t;
            Math.hypot(r, l) > bs && s++
        }
        return s < e.x.length * .2
    }
    class vt {
        constructor(n, o, t = 0) {
            T(this, "size");
            T(this, "worldSize");
            T(this, "data");
            T(this, "cellSize");
            this.size = n, this.worldSize = o, this.data = new Float32Array(n * n).fill(t), this.cellSize = o / n
        }
        get(n, o) {
            return this.data[o * this.size + n]
        }
        set(n, o, t) {
            this.data[o * this.size + n] = t
        }
        worldX(n) {
            return (n + .5) * this.cellSize
        }
        sample(n, o) {
            const {
                size: t
            } = this, s = Math.min(t - 1, Math.max(0, n / this.cellSize - .5)), a = Math.min(t - 1, Math.max(0, o / this.cellSize - .5)), c = Math.floor(s), i = Math.floor(a), r = Math.min(t - 1, c + 1), l = Math.min(t - 1, i + 1), d = s - c, f = a - i, M = this.get(c, i) + (this.get(r, i) - this.get(c, i)) * d, u = this.get(c, l) + (this.get(r, l) - this.get(c, l)) * d;
            return M + (u - M) * f
        }
        fill(n) {
            const {
                size: o,
                cellSize: t
            } = this;
            for (let s = 0; s < o; s++) {
                const a = (s + .5) * t;
                for (let c = 0; c < o; c++) this.data[s * o + c] = n((c + .5) * t, a, c, s)
            }
            return this
        }
        resample(n) {
            return new vt(n, this.worldSize).fill((t, s) => this.sample(t, s))
        }
        range() {
            let n = 1 / 0,
                o = -1 / 0;
            for (const t of this.data) t < n && (n = t), t > o && (o = t);
            return {
                min: n,
                max: o
            }
        }
    }

    function Ss(e, n, o, t, s) {
        let a = e;
        for (const c of t) {
            const i = n - c.x,
                r = o - c.y,
                l = i * Math.cos(c.angle) + r * Math.sin(c.angle),
                d = -i * Math.sin(c.angle) + r * Math.cos(c.angle),
                f = Math.hypot(l, d) || 1,
                u = c.radius * (1 + .25 * s.fbm(l / f * 1.1 + c.x, d / f * 1.1 + c.y, 3)) - Math.hypot(l * 1.4, d);
            a = Math.max(a, u)
        }
        return a
    }
    class As {
        constructor(n, o, t, s) {
            T(this, "radius");
            T(this, "c");
            T(this, "east");
            T(this, "south");
            this.radius = s, this.c = [n, o, t];
            let a = t,
                c = -n,
                i = Math.hypot(a, c);
            i < 1e-6 && (a = 1, c = 0, i = 1), this.east = [a / i, 0, c / i];
            const [r, l, d] = this.east;
            this.south = [l * t - d * o, d * n - r * t, r * o - l * n]
        }
        toMap(n, o, t) {
            const {
                c: s,
                east: a,
                south: c,
                radius: i
            } = this, r = Math.hypot(n, o, t), l = n / r, d = o / r, f = t / r, M = l * s[0] + d * s[1] + f * s[2], u = l * a[0] + d * a[1] + f * a[2], m = l * c[0] + d * c[1] + f * c[2], h = Math.hypot(u, m);
            if (h < 1e-12) return [0, 0];
            const p = Math.atan2(h, M);
            return [u / h * p * i, m / h * p * i]
        }
        toPlanet(n, o) {
            const {
                c: t,
                east: s,
                south: a,
                radius: c
            } = this, i = Math.hypot(n, o);
            if (i < 1e-12) return [t[0] * c, t[1] * c, t[2] * c];
            const r = i / c,
                l = n / i * Math.sin(r),
                d = o / i * Math.sin(r),
                f = Math.cos(r);
            return [(t[0] * f + s[0] * l + a[0] * d) * c, (t[1] * f + s[1] * l + a[1] * d) * c, (t[2] * f + s[2] * l + a[2] * d) * c]
        }
    }
    const Fs = .5;
    class zs {
        constructor(n, o, t, s, a) {
            T(this, "worldSize");
            T(this, "height");
            T(this, "sea");
            T(this, "chart");
            T(this, "offset");
            T(this, "sphere");
            this.sphere = o;
            let c = 0,
                i = 0,
                r = 0;
            for (const u of n)
                for (let m = 0; m < u.x.length; m++) c += u.x[m], i += u.y[m], r += u.z[m];
            const l = Math.hypot(c, i, r);
            this.chart = new As(c / l, i / l, r / l, o.radius);
            let d = 0;
            for (const u of n)
                for (let m = 0; m < u.x.length; m++) {
                    const [h, p] = this.chart.toMap(u.x[m], u.y[m], u.z[m]);
                    d = Math.max(d, Math.abs(h), Math.abs(p))
                }
            this.offset = d + a, this.worldSize = 2 * this.offset;
            const f = Math.ceil(this.worldSize / Fs);
            this.height = new vt(f, this.worldSize), this.sea = new vt(f, this.worldSize);
            const M = u => (m, h) => {
                const [p, x, w] = this.toPlanet(m, h), y = Math.hypot(p, x, w);
                return o.sample(u, p / y, x / y, w / y)
            };
            this.height.fill(M(t)), this.sea.fill(M(s))
        }
        toFrame(n, o, t) {
            const [s, a] = this.chart.toMap(n, o, t);
            return [s + this.offset, a + this.offset]
        }
        toPlanet(n, o) {
            return this.chart.toPlanet(n - this.offset, o - this.offset)
        }
        linesToFrame(n) {
            const o = [],
                t = [];
            for (let s = 0; s < n.x.length; s++) {
                const [a, c] = this.toFrame(n.x[s], n.y[s], n.z[s]);
                o.push(a), t.push(c)
            }
            return {
                x: o,
                y: t
            }
        }
        lineToPlanet(n, o) {
            const t = {
                x: [],
                y: [],
                z: []
            };
            for (let s = 0; s < n.length; s++) {
                const [a, c, i] = this.toPlanet(n[s], o[s]);
                t.x.push(a), t.y.push(c), t.z.push(i)
            }
            return t
        }
        cellsNear(n, o, t, s) {
            const {
                sphere: a
            } = this, {
                directions: c,
                neighbours: i,
                radius: r
            } = a, [l, d, f] = this.toPlanet(n, o), M = a.cellAt(l / r, d / r, f / r), u = new Set([M]), m = [M];
            for (; m.length > 0;) {
                const h = m.pop(),
                    [p, x] = this.toFrame(c[h * 3] * r, c[h * 3 + 1] * r, c[h * 3 + 2] * r);
                if (!(Math.hypot(p - n, x - o) > t)) {
                    s(h, p, x);
                    for (let w = 0; w < 8; w++) {
                        const y = i[h * 8 + w];
                        y < 0 || u.has(y) || (u.add(y), m.push(y))
                    }
                }
            }
        }
    }
    class Is {
        constructor(n, o) {
            T(this, "lobes", []);
            T(this, "frame");
            T(this, "noise");
            this.frame = n, this.noise = o
        }
        addDeltaLobe(n) {
            this.lobes.push(n)
        }
        lakeDistance(n, o) {
            return Ss(this.frame.sea.sample(n, o), n, o, this.lobes, this.noise)
        }
    }

    function vs(e, n) {
        const {
            sphere: o,
            receiver: t,
            area: s,
            isSea: a
        } = e, {
            minDrainageArea: c,
            widthScale: i,
            maxWidth: r
        } = n.rivers, l = h => !a[h] && s[h] >= c, d = new Map, f = [];
        for (let h = 0; h < o.cells; h++) {
            if (!l(h)) continue;
            const p = t[h];
            if (p >= 0 && l(p)) {
                const x = d.get(p);
                x ? x.push(h) : d.set(p, [h])
            } else p >= 0 && f.push(h)
        }
        const M = (h, p) => {
                const x = o.directions;
                p.x.push(x[h * 3] * o.radius), p.y.push(x[h * 3 + 1] * o.radius), p.z.push(x[h * 3 + 2] * o.radius)
            },
            u = h => Math.min(r, i * Math.sqrt(h)),
            m = [];
        for (const h of f.sort((p, x) => s[x] - s[p])) {
            const p = [],
                x = [
                    [h, -1, t[h], 0]
                ];
            for (; x.length > 0;) {
                const [w, y, g, z] = x.shift(), k = p.length, S = [w];
                let F = w;
                for (;;) {
                    const I = d.get(F);
                    if (!I) break;
                    let A = I[0];
                    for (const P of I) s[P] > s[A] && (A = P);
                    for (const P of I) P !== A && x.push([P, k, F, z + 1]);
                    F = A, S.push(F)
                }
                S.reverse();
                const b = {
                    id: k,
                    parent: y,
                    depth: z,
                    x: [],
                    y: [],
                    z: [],
                    width: [],
                    level: [],
                    kind: "river",
                    fullWidth: []
                };
                for (const I of S) M(I, b), b.width.push(u(s[I]));
                M(g, b), b.width.push(b.width[b.width.length - 1]), p.push(b)
            }
            m.push(p)
        }
        return m
    }
    const Ps = 70;

    function Es(e, n, o, t, s, a, c = () => {}) {
        const i = vs(e, s);
        c(`${i.length} river systems, ${i.reduce((u,m)=>u+m.length,0)} rivers`);
        const r = [],
            l = [],
            d = [],
            f = {
                level: 0
            };
        let M = 0;
        return i.forEach((u, m) => {
            const h = new zs(u, n, o, t, Ps),
                p = u.map(A => ({
                    ...h.linesToFrame(A),
                    id: A.id,
                    parent: A.parent,
                    depth: A.depth,
                    width: A.width,
                    level: [],
                    kind: "river"
                }));
            let x = Qn(p, h.height, {
                lake: f,
                rivers: s.rivers
            }, a.fork(`system-${m}`)).filter(A => ks(A, h.height));
            const w = p[0],
                y = Rs(h, w),
                g = w.x.length,
                z = new Is(h, new Ot(a.fork(`shore-${m}`))),
                k = ns(p, z, {
                    lake: {
                        x: w.x[g - 1] + y[0] * 150,
                        y: w.y[g - 1] + y[1] * 150
                    },
                    rivers: s.rivers
                }, a.fork(`deltas-${m}`));
            p.push(...k), M += k.length, z.lobes.length > 0 && Hs(h, z, o, t);
            for (const A of p) A.kind === "river" && A.parent < 0 && ps(A, h.sea), gs(A, h.sea), ms(A, h.sea);
            x = x.filter(A => A.x.every((P, _) => h.sea.sample(P, A.y[_]) > A.width / 2 + 1));
            const S = fs(p, x, h.height, {
                    lake: f
                }),
                F = Ns(p, s, a.fork(`falls-${m}`));
            S.push(...F), Ls(p, x, s, new Set(F.map(A => A.river)));
            for (const A of p) ys(A, p, h.height.cellSize);
            const b = new Map;
            for (const A of p) A.kind !== "river" || A.x.length === 0 || (b.set(A, A.width.slice()), Ms(A, h.height, An(A)));
            const I = r.length;
            for (const A of p) r.push({
                ...h.lineToPlanet(A.x, A.y),
                id: I + A.id,
                parent: A.parent < 0 ? -1 : I + A.parent,
                depth: A.depth,
                width: A.width,
                level: A.level,
                kind: A.kind,
                fullWidth: b.get(A) ?? []
            });
            for (const A of x) l.push({
                ...h.lineToPlanet(A.x, A.y),
                river: I + A.river,
                width: A.width,
                age: A.age,
                level: A.level
            });
            for (const A of S) d.push({
                river: I + A.river.id,
                lip: A.lip,
                foot: A.foot
            })
        }), c(`${r.length} rivers (${M} distributaries), ${l.length} oxbows, ${d.length} falls`), {
            rivers: r,
            oxbows: l,
            falls: d
        }
    }

    function Ls(e, n, o, t) {
        const {
            from: s,
            depth: a,
            over: c
        } = o.canyons, i = r => r - a * v(s, s + c, r);
        for (const r of e) t.has(r) || (r.level = r.level.map(i));
        for (const r of n) r.level = i(r.level)
    }
    const zn = 14;

    function Ns(e, n, o) {
        const {
            chance: t,
            drop: s,
            maxGorge: a
        } = n.falls;
        if (o.next() >= t) return [];
        const c = o.range(s[0], s[1]),
            i = [];
        for (const l of e) {
            const {
                level: d,
                width: f
            } = l, M = d.length;
            if (!(l.kind !== "river" || M < 60))
                for (let u = Math.max(zn, Math.floor(M * .15)); u < M * .8; u += 6) {
                    if (f[u] < .15) continue;
                    const m = d[u] - c;
                    if (m < 5 || d[u - zn] - d[u] > .08 * 2 * 63.6) continue;
                    let h = u + 1,
                        p = 0;
                    for (; h < M && d[h] > m;) p += Math.hypot(l.x[h] - l.x[h - 1], l.y[h] - l.y[h - 1]), h++;
                    h >= M || p > a || i.push({
                        river: l,
                        lip: u,
                        end: h
                    })
                }
        }
        const r = [];
        for (; i.length > 0 && r.length < n.falls.perSystem;) {
            const {
                river: l,
                lip: d,
                end: f
            } = i[Math.floor(o.next() * i.length)], M = l.level[d] - c;
            for (let u = d + 1; u < f; u++) l.level[u] = Math.min(l.level[u], M);
            r.push({
                river: l,
                lip: d,
                foot: d + 1
            });
            for (let u = i.length - 1; u >= 0; u--) i[u].river === l && i.splice(u, 1)
        }
        return r
    }

    function Rs(e, n) {
        const {
            sea: o
        } = e, t = 2;
        let s = n.x[n.x.length - 1],
            a = n.y[n.y.length - 1];
        const c = n.width[n.width.length - 1];
        let i = 0,
            r = 0;
        for (let l = 0; l < 8; l++) {
            const d = o.sample(s + t, a) - o.sample(s - t, a),
                f = o.sample(s, a + t) - o.sample(s, a - t),
                M = Math.hypot(d, f);
            if (M < 1e-6) break;
            i = -d / M, r = -f / M, s += i * .4, a += r * .4, n.x.push(s), n.y.push(a), n.width.push(c)
        }
        return [i, r]
    }

    function Hs(e, n, o, t) {
        const s = (r, l, d) => r < 0 && l >= 0 ? .8 + Math.min(2, l * .3) : l < 0 && l > -6 && r < l - .5 ? Math.max(d, -.3 + l * .6) : d,
            {
                sea: a
            } = e,
            {
                size: c,
                cellSize: i
            } = a;
        for (let r = 0; r < c; r++)
            for (let l = 0; l < c; l++) {
                const d = r * c + l,
                    f = n.lakeDistance((l + .5) * i, (r + .5) * i);
                e.height.data[d] = s(a.data[d], f, e.height.data[d]), a.data[d] = f
            }
        for (const r of n.lobes) e.cellsNear(r.x, r.y, r.radius * 1.6, (l, d, f) => {
            const M = t[l],
                u = n.lakeDistance(d, f);
            u <= M || (o[l] = s(M, u, o[l]), t[l] = u)
        })
    }
    const Kt = 20;

    function Vt(e, n, o = 64) {
        const {
            cells: t,
            neighbours: s,
            directions: a,
            radius: c
        } = e, i = new Float32Array(t).fill(o), r = Array.from({
            length: Math.ceil(o * Kt) + 1
        }, () => []), l = (f, M) => r[Math.floor(M * Kt)].push(f), d = (f, M) => {
            const u = a[f * 3] - a[M * 3],
                m = a[f * 3 + 1] - a[M * 3 + 1],
                h = a[f * 3 + 2] - a[M * 3 + 2];
            return c * Math.sqrt(u * u + m * m + h * h)
        };
        for (let f = 0; f < t; f++) {
            const M = n[f] < 0;
            for (let u = 0; u < 8; u++) {
                const m = s[f * 8 + u];
                if (m < 0 || n[m] < 0 === M) continue;
                const h = d(f, m) / 2;
                h < i[f] && (i[f] = h)
            }
            i[f] < o && l(f, i[f])
        }
        for (let f = 0; f < r.length; f++) {
            for (const M of r[f]) {
                if (Math.floor(i[M] * Kt) !== f) continue;
                const u = n[M] < 0;
                for (let m = 0; m < 8; m++) {
                    const h = s[M * 8 + m];
                    if (h < 0 || n[h] < 0 !== u) continue;
                    const p = i[M] + d(M, h);
                    p >= i[h] || (i[h] = p, l(h, p))
                }
            }
            r[f] = []
        }
        for (let f = 0; f < t; f++) n[f] < 0 && (i[f] = -i[f]);
        return i
    }
    const _s = 1 / 3,
        dt = 1 / 6,
        Zt = new Float32Array([1, 1, 0, -1, 1, 0, 1, -1, 0, -1, -1, 0, 1, 0, 1, -1, 0, 1, 1, 0, -1, -1, 0, -1, 0, 1, 1, 0, -1, 1, 0, 1, -1, 0, -1, -1]);
    class K {
        constructor(n) {
            T(this, "perm", new Uint8Array(512));
            T(this, "permMod12", new Uint8Array(512));
            const o = new Uint8Array(256);
            for (let t = 0; t < 256; t++) o[t] = t;
            for (let t = 255; t > 0; t--) {
                const s = Math.floor(n.next() * (t + 1));
                [o[t], o[s]] = [o[s], o[t]]
            }
            for (let t = 0; t < 512; t++) this.perm[t] = o[t & 255], this.permMod12[t] = this.perm[t] % 12
        }
        sample(n, o, t) {
            const {
                perm: s,
                permMod12: a
            } = this, c = (n + o + t) * _s, i = Math.floor(n + c), r = Math.floor(o + c), l = Math.floor(t + c), d = (i + r + l) * dt, f = n - (i - d), M = o - (r - d), u = t - (l - d);
            let m, h, p, x, w, y;
            f >= M ? M >= u ? [m, h, p, x, w, y] = [1, 0, 0, 1, 1, 0] : f >= u ? [m, h, p, x, w, y] = [1, 0, 0, 1, 0, 1] : [m, h, p, x, w, y] = [0, 0, 1, 1, 0, 1] : M < u ? [m, h, p, x, w, y] = [0, 0, 1, 0, 1, 1] : f < u ? [m, h, p, x, w, y] = [0, 1, 0, 0, 1, 1] : [m, h, p, x, w, y] = [0, 1, 0, 1, 1, 0];
            const g = f - m + dt,
                z = M - h + dt,
                k = u - p + dt,
                S = f - x + 2 * dt,
                F = M - w + 2 * dt,
                b = u - y + 2 * dt,
                I = f - 1 + 3 * dt,
                A = M - 1 + 3 * dt,
                P = u - 1 + 3 * dt,
                _ = i & 255,
                L = r & 255,
                E = l & 255,
                j = (U, q, X, W) => {
                    let Q = .6 - q * q - X * X - W * W;
                    if (Q < 0) return 0;
                    Q *= Q;
                    const D = U * 3;
                    return Q * Q * (Zt[D] * q + Zt[D + 1] * X + Zt[D + 2] * W)
                };
            return 32 * (j(a[_ + s[L + s[E]]], f, M, u) + j(a[_ + m + s[L + h + s[E + p]]], g, z, k) + j(a[_ + x + s[L + w + s[E + y]]], S, F, b) + j(a[_ + 1 + s[L + 1 + s[E + 1]]], I, A, P))
        }
        fbm(n, o, t, s, a = .5) {
            let c = 0,
                i = 1,
                r = 0;
            for (let l = 0; l < s; l++) c += i * this.sample(n, o, t), r += i, i *= a, n = n * 2 + 17.3, o = o * 2 - 9.1, t = t * 2 + 4.7;
            return c / r
        }
        ridged(n, o, t, s, a = .5) {
            let c = 0,
                i = 1,
                r = 0,
                l = 1;
            for (let d = 0; d < s; d++) {
                let f = 1 - Math.abs(this.sample(n, o, t));
                f *= f * l, l = Math.min(1, f * 2), c += i * f, r += i, i *= a, n = n * 2 + 17.3, o = o * 2 - 9.1, t = t * 2 + 4.7
            }
            return c / r
        }
    }
    class In {
        constructor(n) {
            T(this, "seed");
            this.seed = Math.floor(n.next() * 2147483647)
        }
        hash(n, o, t, s) {
            let a = this.seed ^ Math.imul(n, 668265261);
            return a = Math.imul(a ^ Math.imul(o, 374761393), 2246822507), a = Math.imul(a ^ Math.imul(t, 2654435761), 3266489909), a = Math.imul(a ^ s * 1640531527, 668265261), a ^= a >>> 15, a = Math.imul(a, 739982445), a ^= a >>> 12, (a >>> 0) / 4294967296
        }
        nearest(n, o, t, s = .15) {
            const a = Math.floor(n),
                c = Math.floor(o),
                i = Math.floor(t),
                r = 1 - 2 * s;
            let l = 1 / 0,
                d = 0,
                f = 0,
                M = 0;
            for (let u = i - 1; u <= i + 1; u++)
                for (let m = c - 1; m <= c + 1; m++)
                    for (let h = a - 1; h <= a + 1; h++) {
                        const p = h + s + r * this.hash(h, m, u, 0),
                            x = m + s + r * this.hash(h, m, u, 1),
                            w = u + s + r * this.hash(h, m, u, 2),
                            y = (p - n) ** 2 + (x - o) ** 2 + (w - t) ** 2;
                        y < l && (l = y, d = h, f = m, M = u)
                    }
            return {
                distance: Math.sqrt(l),
                x: d + s + r * this.hash(d, f, M, 0),
                y: f + s + r * this.hash(d, f, M, 1),
                z: M + s + r * this.hash(d, f, M, 2),
                a: this.hash(d, f, M, 3),
                b: this.hash(d, f, M, 4),
                c: this.hash(d, f, M, 5)
            }
        }
    }

    function js(e, n, o, t, s, a, c) {
        const {
            cliffs: i
        } = a, r = new K(c.fork("stretches")), l = new K(c.fork("bays")), d = i.retreat[1] + i.apron, f = Vt(e, o, d + 1), {
            directions: M
        } = e;
        let u = 0;
        for (let m = 0; m < e.cells; m++) {
            const h = f[m];
            if (h < -i.apron || h > d + 2) continue;
            const p = M[m * 3],
                x = M[m * 3 + 1],
                w = M[m * 3 + 2],
                y = n.sample(s, p, x, w),
                g = i.patches,
                z = v(i.from, i.from + .15, r.fbm(p * g, x * g, w * g, 3) + i.onMountains * y);
            if (z <= 0) continue;
            const k = i.bays,
                F = z * (i.retreat[0] + (i.retreat[1] - i.retreat[0]) * v(-.4, .5, l.fbm(p * k, x * k, w * k, 3))) - h;
            if (F > 0) {
                const [b, I] = i.platform, A = -b - (I - b) * v(0, i.apron, F) - i.underMountains * y * v(.5, i.apron, F);
                h >= 0 ? (o[m] = Math.min(-b, A), u++) : A < o[m] && (o[m] += (A - o[m]) * z)
            } else {
                const b = z * (1 - v(1, 2, -F));
                b > t[m] && (t[m] = b)
            }
        }
        return u
    }

    function Ts(e, n, o = 16, t) {
        const {
            size: s,
            data: a
        } = e, c = n * e.cellSize * gt, i = c * Math.SQRT2, r = [
            [-1, 0, c],
            [-1, -1, i],
            [0, -1, c],
            [1, -1, i]
        ], l = r.map(([M, u, m]) => [-M, -u, m]), d = (M, u) => {
            let m = !1;
            for (let h = 0; h < s; h++) {
                const p = u ? h : s - 1 - h;
                for (let x = 0; x < s; x++) {
                    const w = u ? x : s - 1 - x,
                        y = p * s + w;
                    let g = a[y];
                    const z = t ? t[y] : 1;
                    for (const [k, S, F] of M) {
                        const b = w + k,
                            I = p + S;
                        if (b < 0 || I < 0 || b >= s || I >= s) continue;
                        const A = a[I * s + b] + F * z;
                        A < g && (g = A)
                    }
                    g = Math.fround(g), g < a[y] && (a[y] = g, m = !0)
                }
            }
            return m
        };
        let f = 0;
        for (; f < o;) {
            f++;
            const M = d(r, !0),
                u = d(l, !1);
            if (!M && !u) break
        }
        return f
    }
    const V = 48,
        Os = .2;
    class Cs {
        constructor(n, o) {
            T(this, "face");
            T(this, "size");
            T(this, "worldSize");
            T(this, "cellSize");
            T(this, "faceSize");
            T(this, "radius");
            this.face = n, this.radius = o.radius, this.faceSize = o.size, this.cellSize = o.radius * Math.sqrt(2 * Math.PI / 3) / o.size, this.size = o.size + 2 * V;
            const t = V * this.cellSize;
            if (Math.abs(t - Math.round(t)) > 1e-6) throw new Error(`The apron is ${t} acres: pick a face size that makes it whole.`);
            this.worldSize = this.size * this.cellSize
        }
        toFace(n, o, t) {
            const [s] = Bn(this.face), a = Math.hypot(n, o, t);
            if ((n * s[0] + o * s[1] + t * s[2]) / a < Os) return [NaN, NaN];
            const [i, r] = Gt(this.face, n, o, t);
            return [this.fromGrid(i), this.fromGrid(r)]
        }
        toPlanet(n, o) {
            const t = (n / this.cellSize - V) / this.faceSize * 2 - 1,
                s = (o / this.cellSize - V) / this.faceSize * 2 - 1,
                [a, c, i] = bt(this.face, t, s),
                r = this.radius;
            return [a * r, c * r, i * r]
        }
        owns(n, o) {
            const t = V * this.cellSize,
                s = t + this.faceSize * this.cellSize;
            return n >= t && o >= t && n < s && o < s
        }
        direction(n, o) {
            const t = (n - V + .5) / this.faceSize * 2 - 1,
                s = (o - V + .5) / this.faceSize * 2 - 1;
            return bt(this.face, t, s)
        }
        grid(n, o) {
            const t = new vt(this.size, this.worldSize);
            for (let s = 0; s < this.size; s++)
                for (let a = 0; a < this.size; a++) {
                    const c = a >= V && s >= V && a < V + this.faceSize && s < V + this.faceSize;
                    t.data[s * this.size + a] = c ? o[n.index(this.face, a - V, s - V)] : n.sample(o, ...this.direction(a, s))
                }
            return t
        }
        writeBack(n, o, t) {
            for (let s = 0; s < this.faceSize; s++)
                for (let a = 0; a < this.faceSize; a++) t[n.index(this.face, a, s)] = o.data[(s + V) * this.size + a + V]
        }
        rivers(n) {
            return n.map(o => ({
                ...this.line(o),
                id: o.id,
                parent: o.parent,
                depth: o.depth,
                width: o.width,
                level: o.level,
                kind: o.kind
            }))
        }
        oxbows(n) {
            return n.map(o => ({
                ...this.line(o),
                river: o.river,
                width: o.width,
                age: o.age,
                level: o.level
            }))
        }
        line(n) {
            const o = [],
                t = [];
            for (let s = 0; s < n.x.length; s++) {
                const [a, c] = this.toFace(n.x[s], n.y[s], n.z[s]);
                o.push(a), t.push(c)
            }
            return {
                x: o,
                y: t
            }
        }
        fromGrid(n) {
            return (n + 1) / 2 * this.faceSize * this.cellSize + V * this.cellSize
        }
    }

    function Ws(e, n, o, t, s, a, c, i = () => {}) {
        const {
            maxSlope: r,
            hardSlope: l
        } = s.terrain, d = new K(c.fork("gorges")), f = [];
        for (let M = 0; M < 6; M++) {
            i(`face ${M+1} of 6`);
            const u = new Cs(M, e),
                m = u.grid(e, n),
                h = ds(m, u.rivers(o), u.oxbows(t), {
                    worldSize: u.worldSize,
                    lake: {
                        level: 0
                    }
                }),
                p = u.grid(e, a).data;
            Ds(u, m, h, p, s.gorges, d);
            const x = p.map(w => 1 + (l - 1) * Math.min(1, Math.max(0, w)));
            Ts(m, r, 16, x), f.push({
                frame: u,
                height: m,
                water: h
            })
        }
        for (const {
                frame: M,
                height: u
            }
            of f) M.writeBack(e, u, n);
        return f
    }

    function Ds(e, n, o, t, s, a) {
        const {
            size: c,
            data: i
        } = n, {
            threshold: r,
            depth: l,
            wall: d,
            reach: f
        } = s;
        for (let M = 0; M < c; M++)
            for (let u = 0; u < c; u++) {
                const m = M * c + u,
                    h = o.bankDistance[m];
                if (!(h > 0 && h < f)) continue;
                const p = i[m],
                    x = v(15, 45, p);
                if (x <= 0) continue;
                const [w, y, g] = e.direction(u, M), z = a.fbm(w * 12, y * 12, g * 12, 3), k = v(r, r + .15, z);
                if (k <= 0) continue;
                const S = v(r, r + .5, z),
                    F = (l[0] + (l[1] - l[0]) * S) * k * x * v(.15, d, h) * (1 - v(d * 2, f, h));
                i[m] = p + F, t[m] = Math.max(t[m], k * (1 - v(d, d * 2.5, h)))
            }
    }

    function $s(e) {
        const n = new Ot(e);
        return {
            fbm: (o, t, s, a) => n.fbm(o / s, t / s, a)
        }
    }

    function qs(e, n, o, t, s, a, c = $s, i) {
        const {
            size: r,
            cellSize: l
        } = e, d = c(a.fork("glades")), f = c(a.fork("glade-edges")), M = c(a.fork("forest-type")), u = c(a.fork("scars")), m = c(a.fork("regions")), h = c(a.fork("groves")), p = i ? c(a.fork("rock")) : null, x = new Uint8Array(r * r * 4), w = l * gt, {
            level: y
        } = s.lake;
        for (let g = 0; g < r; g++) {
            const z = (g + .5) * l;
            for (let k = 0; k < r; k++) {
                const S = (k + .5) * l,
                    F = g * r + k,
                    b = e.data[F],
                    I = Math.hypot(e.get(Math.min(r - 1, k + 1), g) - e.get(Math.max(0, k - 1), g), e.get(k, Math.min(r - 1, g + 1)) - e.get(k, Math.max(0, g - 1))) / (2 * w),
                    A = o.bankDistance[F],
                    P = o.width[F],
                    _ = n.data[F],
                    L = (1 - v(0, 4 + 6 * P, A)) * (1 - v(y + 30, y + 140, b)) + (1 - v(y + 4, y + 25, b)),
                    E = M.fbm(S, z, 22, 4) * .35,
                    j = yn(1 - L + E, 0, 1),
                    O = m.fbm(S, z, 170, 3),
                    U = d.fbm(S, z, 26, 4) + .3 * f.fbm(S, z, 3.5, 3) + .2 * (1 - v(.02, .12, I)) + .6 * O - .3 * v(y + 250, y + 500, b);
                let q = 1 - v(.62, .7, U);
                const X = 1 - q;
                if (X > 0) {
                    const st = 1 - v(.2, 3, A),
                        it = v(.55, .8, h.fbm(S, z, 7, 3) * .5 + .5 + .35 * st),
                        Mt = (1 - v(.7, .86, U)) * v(.3, .7, f.fbm(S, z, 2, 2) * .5 + .5);
                    q = Math.max(q, X * Math.max(it * .85, Mt * .6))
                }
                o.age[F] > .6 && A < .6 && (q = Math.min(q, v(-.2, .6, A) * .6)), P < .3 && A < 1.2 && (q = Math.max(q, 1 - v(.4, 1.2, A)));
                let W = 0;
                _ >= 0 && _ < 1.2 && (W = (1 - v(.2, 1.2, _)) * (1 - v(.3, .6, I)) * v(-.2, .4, u.fbm(S, z, 6, 3)));
                const Q = v(.35, .6, I) * v(.55, .7, u.fbm(S, z, 4, 4));
                W = Math.max(W, Q), q = Math.min(q, 1 - Q);
                let D = 0;
                if (i && p && A > 0 && _ > 0) {
                    const st = i.hard.data[F] * v(.75, 1.2, I);
                    D = Math.max(st, i.bare.data[F]), D *= v(-.35, .2, p.fbm(S, z, 2.5, 3)) * v(-.55, -.1, p.fbm(S + 71, z, .8, 2)), q = Math.min(q, 1 - D)
                }
                x[F * 4] = Math.round(q * 255), x[F * 4 + 1] = Math.round(j * 255), x[F * 4 + 2] = Math.round(W * 255), x[F * 4 + 3] = Math.round(yn(D, 0, 1) * 255)
            }
        }
        return Gs(x, r, l, t, o, n), {
            size: r,
            data: x
        }
    }

    function Gs(e, n, o, t, s, a) {
        for (const c of t) {
            const i = c.x.length;
            for (let r = 2; r < i - 2; r += 2) {
                const l = c.width[r];
                if (l < .5) continue;
                const d = c.x[r] - c.x[r - 2],
                    f = c.y[r] - c.y[r - 2],
                    M = c.x[r + 2] - c.x[r],
                    u = c.y[r + 2] - c.y[r],
                    m = d * u - f * M,
                    h = Math.hypot(d, f),
                    p = Math.hypot(M, u),
                    x = Math.hypot(d + M, f + u);
                if (h * p * x === 0) continue;
                const w = 2 * m / (h * p * x);
                if (Math.abs(w * l) < .25) continue;
                const y = (d + M) / (h + p),
                    g = (f + u) / (h + p),
                    z = Math.sign(w),
                    k = -g * z,
                    S = y * z,
                    F = c.x[r] + k * l * .85,
                    b = c.y[r] + S * l * .85,
                    I = l * .55,
                    A = v(.25, .6, Math.abs(w * l)),
                    P = Math.floor((F - I) / o),
                    _ = Math.ceil((F + I) / o),
                    L = Math.floor((b - I) / o),
                    E = Math.ceil((b + I) / o);
                for (let j = Math.max(0, L); j <= Math.min(n - 1, E); j++)
                    for (let O = Math.max(0, P); O <= Math.min(n - 1, _); O++) {
                        const U = j * n + O;
                        if (s.bankDistance[U] < 0 || a.data[U] < 0) continue;
                        const q = Math.hypot((O + .5) * o - F, (j + .5) * o - b),
                            X = (1 - v(I * .4, I, q)) * A;
                        X <= 0 || (e[U * 4 + 2] = Math.max(e[U * 4 + 2], Math.round(X * 255)), e[U * 4] = Math.min(e[U * 4], Math.round((1 - X) * 255)))
                    }
            }
        }
    }
    const vn = 12,
        Pn = 2.5,
        Us = .45,
        Bs = 40,
        Xs = .12,
        En = .08,
        Js = .25;

    function Ys(e, n) {
        const o = [];
        for (const {
                river: t,
                lip: s,
                foot: a
            }
            of n) {
            const c = t.x.length;
            if (c < 2) continue;
            const i = Math.max(0, Math.min(s, c - 2) - vn),
                r = Math.min(c - 1, a + vn),
                l = [];
            for (let L = i; L <= r; L++) {
                const E = e.sample(t.x[L], t.y[L]);
                l.push(Math.min(E, l.at(-1) ?? 1 / 0))
            }
            const d = L => l[L] - l[L + 1];
            let f = 0;
            for (let L = 1; L + 1 < l.length; L++) d(L) > d(f) && (f = L);
            let M = f;
            for (; M > 0 && d(M - 1) >= Pn;) M--;
            let u = f + 1;
            for (; u + 1 < l.length && d(u) >= Pn;) u++;
            const m = i + M,
                h = i + u,
                p = l[M],
                x = l[u],
                w = Ln(t, m, h);
            if (p - x < Math.max(Bs, Sn) || p - x < Us * w * gt || t.width[m] < Xs) continue;
            const y = Nn(t, e, m, -1),
                g = Nn(t, e, h, 1);
            if (y === null || g === null || y > En || g > En) continue;
            const z = t.x[h] - t.x[m],
                k = t.y[h] - t.y[m],
                S = Math.hypot(z, k) || 1;
            if (((L, E, j) => Math.abs(e.sample(L + j * 1.5 * z / S, E + j * 1.5 * k / S) - e.sample(L + j * .3 * z / S, E + j * .3 * k / S)) / (1.2 * gt))(t.x[m], t.y[m], -1) > .3) continue;
            const b = L => Math.hypot(L.x - t.x[m], L.y - t.y[m]) < 5;
            if (o.some(b)) continue;
            Qs(e, t, m, h, x);
            for (let L = m + 1; L <= h; L++) t.level[L] = x;
            Ks(e, t, m, p - x, x);
            const I = Math.min(h, m + 2),
                A = t.x[I] - t.x[m],
                P = t.y[I] - t.y[m],
                _ = Math.hypot(A, P) || 1;
            o.push({
                x: t.x[m],
                y: t.y[m],
                dx: A / _,
                dy: P / _,
                length: e.cellSize * 1.2,
                width: t.width[m],
                top: p,
                bottom: x
            })
        }
        return o
    }

    function Ln(e, n, o) {
        let t = 0;
        for (let s = n; s < o; s++) t += Math.hypot(e.x[s + 1] - e.x[s], e.y[s + 1] - e.y[s]);
        return t
    }

    function Nn(e, n, o, t) {
        const s = e.x.length;
        let a = 0,
            c = o,
            i = -1,
            r = 0;
        for (; c + t >= 0 && c + t < s && a < 2;) a += Math.hypot(e.x[c + t] - e.x[c], e.y[c + t] - e.y[c]), c += t, i < 0 && a >= .3 && (i = c, r = a);
        if (i < 0 || a < 1.8) return null;
        const l = d => n.sample(e.x[d], e.y[d]);
        return Math.abs(l(c) - l(i)) / ((a - r) * gt)
    }

    function Qs(e, n, o, t, s) {
        const {
            size: a,
            cellSize: c,
            data: i
        } = e;
        let r = o;
        for (; r < t && Ln(n, o, r) < c * .9;) r++;
        for (let l = r; l < t; l++) {
            const d = n.x[l],
                f = n.y[l],
                M = n.x[l + 1] - d,
                u = n.y[l + 1] - f,
                m = M * M + u * u || 1e-9,
                h = Math.max(n.width[l], n.width[l + 1]) / 2,
                p = h + Js,
                x = S => Math.max(0, Math.floor((S - p) / c)),
                w = S => Math.min(a - 1, Math.ceil((S + p) / c)),
                y = x(Math.min(f, f + u)),
                g = w(Math.max(f, f + u)),
                z = x(Math.min(d, d + M)),
                k = w(Math.max(d, d + M));
            for (let S = y; S <= g; S++) {
                const F = (S + .5) * c;
                for (let b = z; b <= k; b++) {
                    const I = (b + .5) * c,
                        A = Math.max(0, Math.min(1, ((I - d) * M + (F - f) * u) / m)),
                        P = Math.hypot(d + M * A - I, f + u * A - F);
                    if (P > p) continue;
                    const _ = P < h ? s - 1.5 - 5 * h : s + 1,
                        L = S * a + b;
                    i[L] = Math.min(i[L], _)
                }
            }
        }
    }

    function Ks(e, n, o, t, s) {
        const {
            size: a,
            cellSize: c,
            data: i
        } = e, r = Math.min(1.6, Math.max(.6, .35 + t / 90)), l = n.x.length, d = Math.min(l - 1, o + 2), f = n.x[d] - n.x[o], M = n.y[d] - n.y[o], u = Math.hypot(f, M) || 1, m = c * .8 + r, h = n.x[o] + f / u * m, p = n.y[o] + M / u * m, x = 3 + t / 15, w = r * 1.15, y = Math.max(0, Math.floor((h - w) / c)), g = Math.min(a - 1, Math.ceil((h + w) / c)), z = Math.max(0, Math.floor((p - w) / c)), k = Math.min(a - 1, Math.ceil((p + w) / c));
        for (let S = z; S <= k; S++) {
            const F = (S + .5) * c;
            for (let b = y; b <= g; b++) {
                const I = (b + .5) * c,
                    A = Math.atan2(F - p, I - h),
                    P = r * (1 + .08 * Math.sin(A * 3 + t) + .05 * Math.sin(A * 7)),
                    _ = Math.hypot(I - h, F - p) / P;
                if (_ > 1) continue;
                const L = s - 1 - x * (1 - _ * _),
                    E = S * a + b;
                i[E] = Math.min(i[E], L)
            }
        }
        for (let S = o + 1; S < l; S++) {
            const F = Math.hypot(n.x[S] - h, n.y[S] - p);
            if (F > r) {
                if (S > o + 4) break;
                continue
            }
            const b = 2 * Math.sqrt(r * r - F * F) * .85;
            n.width[S] = Math.max(n.width[S], Math.min(b, 3.5)), n.level[S] = s
        }
    }

    function Vs(e, n, o) {
        const {
            size: t,
            cellSize: s
        } = n, a = (l, d) => {
            const f = Math.min(t - 1, Math.max(0, Math.floor(l / s))),
                M = Math.min(t - 1, Math.max(0, Math.floor(d / s)));
            return e.union[M * t + f] < 0
        }, c = o.x - o.dx * .3, i = o.y - o.dy * .3;
        let r = 0;
        for (const l of [-1, 1]) {
            let d = 0;
            for (; d < 3 && a(c - o.dy * l * d, i + o.dx * l * d);) d += .02;
            r += d
        }
        return r
    }
    const tn = [.18, .35],
        Rn = [5, 9],
        Zs = .3;

    function to(e, n, o, t, s, a) {
        const c = so(e, n, t, s, a.fork("springs")),
            i = oo(e, n, o, s, a.fork("blue-holes")),
            r = no(e, n, o, s, a.fork("lagoons"));
        return [...c, ...i, ...r]
    }

    function no(e, n, o, t, s) {
        const {
            level: a
        } = t.lake, {
            lagoons: c
        } = t.pools, {
            size: i,
            cellSize: r
        } = e, l = [];
        for (let f = 1; f < i - 1; f += 2)
            for (let M = 1; M < i - 1; M += 2) {
                const u = f * i + M,
                    m = n.data[u];
                if (m < .2 || m > .6) continue;
                const h = n.data[u + 1] - n.data[u - 1],
                    p = n.data[u + i] - n.data[u - i],
                    x = Math.hypot(h, p);
                x < 1e-6 || l.push({
                    x: (M + .5) * r,
                    y: (f + .5) * r,
                    nx: h / x,
                    ny: p / x
                })
            }
        Hn(l, s);
        const d = [];
        for (const f of l) {
            if (d.length >= c) break;
            const M = s.range(.6, 1.1),
                u = s.range(1.6, 2.4),
                m = s.range(tn[0], tn[1]),
                h = f.x + f.nx * (M + m),
                p = f.y + f.ny * (M + m);
            if (d.some(g => Math.hypot(g.x - h, g.y - p) < 40)) continue;
            const x = -f.ny,
                w = f.nx;
            let y = !0;
            for (let g = -1; g <= 1 && y; g += .25)
                for (let z = -1; z <= 1 && y; z += .5) {
                    const k = h + x * g * M * u * .85 + f.nx * z * M * .85,
                        S = p + w * g * M * u * .85 + f.ny * z * M * .85,
                        F = e.sample(k, S) - a;
                    (F < .3 || F > 6 || n.sample(k, S) < m * .6) && (y = !1);
                    const b = Math.min(i - 1, Math.max(0, Math.floor(S / r))) * i + Math.min(i - 1, Math.max(0, Math.floor(k / r)));
                    (o.bankDistance[b] < 6 || o.union[b] < 6) && (y = !1)
                }!y || $t(e, h, p, 2) > .03 || d.push({
                    kind: "lagoon",
                    x: h,
                    y: p,
                    radius: M,
                    level: a,
                    depth: s.range(1.5, 3),
                    angle: Math.atan2(-f.ny, -f.nx),
                    stretch: u
                })
        }
        return d
    }

    function $t(e, n, o, t) {
        const s = 2 * t * gt;
        return Math.hypot((e.sample(n + t, o) - e.sample(n - t, o)) / s, (e.sample(n, o + t) - e.sample(n, o - t)) / s)
    }

    function Hn(e, n) {
        for (let o = e.length - 1; o > 0; o--) {
            const t = n.int(0, o);
            [e[o], e[t]] = [e[t], e[o]]
        }
        return e
    }

    function so(e, n, o, t, s) {
        const {
            level: a
        } = t.lake, {
            springs: c,
            spacing: i
        } = t.pools, r = Hn(o.filter(d => {
            if (d.kind !== "river" || d.x.length < 4) return !1;
            const f = d.x[0],
                M = d.y[0],
                u = e.sample(f, M) - a;
            return u > 20 && u < 500 && n.sample(f, M) > 20 && $t(e, f, M, 1.5) < .12
        }), s), l = [];
        for (const d of r) {
            if (l.length >= c) break;
            const f = d.x[0],
                M = d.y[0];
            if (l.some(w => Math.hypot(w.x - f, w.y - M) < i)) continue;
            const u = s.range(.2, .38),
                m = d.x[2] - f,
                h = d.y[2] - M,
                p = Math.hypot(m, h) || 1,
                x = u * .45;
            l.push({
                kind: "spring",
                x: f - m / p * x,
                y: M - h / p * x,
                radius: u,
                level: d.level[0] ?? e.sample(f, M),
                depth: s.range(3, 6)
            })
        }
        return l
    }

    function oo(e, n, o, t, s) {
        const {
            level: a
        } = t.lake, {
            blueHoles: c,
            spacing: i
        } = t.pools, {
            size: r,
            cellSize: l
        } = e, d = Math.max(1, Math.round(4 / l)), f = [];
        for (let u = d; u < r - d; u += d)
            for (let m = d; m < r - d; m += d) {
                const h = u * r + m,
                    p = (m + .5) * l,
                    x = (u + .5) * l,
                    w = e.data[h],
                    y = w - a;
                if (y < 40 || y > 380 || n.data[h] < 25 || o.bankDistance[h] < 10 || o.union[h] < 10) continue;
                const g = Math.max($t(e, p, x, 1), $t(e, p, x, 3));
                if (g > .06) continue;
                let z = 0;
                for (let k = 0; k < 8; k++) {
                    const S = k / 8 * Math.PI * 2;
                    z += e.sample(p + Math.cos(S) * 4, x + Math.sin(S) * 4)
                }
                w < z / 8 - 1.5 || f.push({
                    x: p,
                    y: x,
                    score: (1 - g / .06) * .5 + s.next()
                })
            }
        f.sort((u, m) => m.score - u.score);
        const M = [];
        for (const u of f) {
            if (M.length >= c) break;
            if (M.some(p => Math.hypot(p.x - u.x, p.y - u.y) < i)) continue;
            const m = s.next() < .25 ? s.range(.9, 1.3) : s.range(.45, .8),
                h = e.sample(u.x, u.y);
            M.push({
                kind: "blueHole",
                x: u.x,
                y: u.y,
                radius: m,
                level: h - s.range(Rn[0], Rn[1]),
                depth: s.range(35, 70)
            })
        }
        return M
    }

    function eo(e, n) {
        const {
            size: o,
            cellSize: t
        } = e;
        for (const s of n) {
            if (s.kind === "lagoon") {
                co(e, s);
                continue
            }
            const a = s.kind === "spring";
            if (s.kind === "craterLake") {
                ao(e, s);
                continue
            }
            const c = a ? s.radius * 1.2 : Zs,
                i = s.radius + c + t,
                r = Math.max(0, Math.floor((s.x - i) / t)),
                l = Math.min(o - 1, Math.ceil((s.x + i) / t)),
                d = Math.max(0, Math.floor((s.y - i) / t)),
                f = Math.min(o - 1, Math.ceil((s.y + i) / t)),
                M = s.level - (a ? .5 : 1.5);
            for (let u = d; u <= f; u++)
                for (let m = r; m <= l; m++) {
                    const h = u * o + m,
                        p = Math.hypot((m + .5) * t - s.x, (u + .5) * t - s.y),
                        x = e.data[h];
                    if (a) {
                        const w = v(s.radius * .7, s.radius + c, p);
                        e.data[h] = Math.min(x, M + (x - M) * w)
                    } else {
                        const w = Math.min(1, Math.max(0, (p - s.radius) / c)),
                            y = 1 - (1 - w) * (1 - w);
                        e.data[h] = Math.min(x, M + (x - M) * y)
                    }
                }
        }
    }

    function ao(e, n) {
        const {
            size: o,
            cellSize: t
        } = e, s = n.radius * .95, a = n.radius * 1.35 + t, c = n.level - .6, i = Math.max(0, Math.floor((n.x - a) / t)), r = Math.min(o - 1, Math.ceil((n.x + a) / t)), l = Math.max(0, Math.floor((n.y - a) / t)), d = Math.min(o - 1, Math.ceil((n.y + a) / t));
        for (let f = l; f <= d; f++)
            for (let M = i; M <= r; M++) {
                const u = f * o + M,
                    m = Math.hypot((M + .5) * t - n.x, (f + .5) * t - n.y),
                    h = e.data[u],
                    p = v(s, a, m);
                e.data[u] = c + (h - c) * p
            }
    }

    function co(e, n) {
        const {
            size: o,
            cellSize: t
        } = e, s = n.angle ?? 0, a = Math.cos(s), c = Math.sin(s), i = n.stretch ?? 1, r = n.radius * i * 1.3 + 1, l = n.level - .6, d = Math.max(0, Math.floor((n.x - r) / t)), f = Math.min(o - 1, Math.ceil((n.x + r) / t)), M = Math.max(0, Math.floor((n.y - r) / t)), u = Math.min(o - 1, Math.ceil((n.y + r) / t)), m = n.radius + tn[1] + .4;
        for (let h = M; h <= u; h++)
            for (let p = d; p <= f; p++) {
                const x = (p + .5) * t - n.x,
                    w = (h + .5) * t - n.y,
                    y = x * a + w * c,
                    g = -x * c + w * a,
                    z = Math.hypot(g / i, y),
                    k = Math.max(0, Math.min(m, y)),
                    S = Math.hypot(x - a * k, w - c * k),
                    F = Math.max(1 - v(n.radius * .6, n.radius * 1.05, z), 1 - v(.05, .25, S));
                if (F <= 0) continue;
                const b = h * o + p,
                    I = e.data[b];
                e.data[b] = Math.min(I, I + (l - I) * F)
            }
    }
    const io = 2,
        lo = .03;

    function ro(e, n) {
        const o = Math.min(1.4, .7 + n * .5);
        return Math.min(3, Math.max(.35, (.45 + 9 * Math.sqrt(e)) * o))
    }

    function nn(e, n) {
        return e.map((o, t) => {
            let s = 0,
                a = 0;
            for (let c = Math.max(0, t - n); c <= Math.min(e.length - 1, t + n); c++) s += e[c], a++;
            return s / a
        })
    }

    function ho(e, n) {
        const {
            size: o,
            cellSize: t
        } = n, s = {
            vx: new Float32Array(o * o),
            vy: new Float32Array(o * o),
            bend: new Float32Array(o * o)
        }, a = new Float32Array(o * o).fill(1 / 0), c = [];
        for (const r of e) {
            const l = r.x.length;
            if (l < 3) continue;
            const d = [],
                f = [],
                M = [];
            for (let w = 0; w < l; w++) {
                const y = Math.max(0, w - 2),
                    g = Math.min(l - 1, w + 2),
                    z = r.x[g] - r.x[y],
                    k = r.y[g] - r.y[y],
                    S = Math.hypot(z, k) || 1;
                d.push(z / S), f.push(k / S);
                const F = (r.level[y] ?? 0) - (r.level[g] ?? 0);
                M.push(Math.min(lo, Math.max(0, F / (S * gt))))
            }
            const m = nn(nn(M, 40), 40).map((w, y) => ro(w, r.width[y])),
                h = [];
            for (let w = 0; w < l; w++) {
                const y = Math.max(0, w - 2),
                    g = Math.min(l - 1, w + 2),
                    z = d[y] * f[g] - f[y] * d[g],
                    k = d[y] * d[g] + f[y] * f[g];
                let S = 0;
                for (let F = y; F < g; F++) S += Math.hypot(r.x[F + 1] - r.x[F], r.y[F + 1] - r.y[F]);
                h.push(-Math.atan2(z, k) / Math.max(S, .001))
            }
            const p = nn(h, 3);
            for (let w = 0; w < l - 1; w++) {
                const y = r.x[w],
                    g = r.y[w],
                    z = r.x[w + 1],
                    k = r.y[w + 1],
                    S = Math.max(r.width[w], r.width[w + 1]),
                    F = S / 2 + t * 1.5,
                    b = S / 2 + io,
                    I = Math.max(0, Math.floor((Math.min(y, z) - b) / t)),
                    A = Math.min(o - 1, Math.ceil((Math.max(y, z) + b) / t)),
                    P = Math.max(0, Math.floor((Math.min(g, k) - b) / t)),
                    _ = Math.min(o - 1, Math.ceil((Math.max(g, k) + b) / t)),
                    L = z - y,
                    E = k - g,
                    j = L * L + E * E || 1e-9;
                for (let O = P; O <= _; O++) {
                    const U = (O + .5) * t;
                    for (let q = I; q <= A; q++) {
                        const X = (q + .5) * t,
                            W = Math.max(0, Math.min(1, ((X - y) * L + (U - g) * E) / j)),
                            Q = Math.hypot(y + L * W - X, g + E * W - U);
                        if (Q > b) continue;
                        const D = O * o + q,
                            st = Q - (r.width[w] + (r.width[w + 1] - r.width[w]) * W) / 2;
                        if (st >= a[D]) continue;
                        if (a[D] = st, s.bend[D] = p[w] + (p[w + 1] - p[w]) * W, Q > F) {
                            s.vx[D] = 0, s.vy[D] = 0;
                            continue
                        }
                        const it = m[w] + (m[w + 1] - m[w]) * W,
                            Mt = d[w] + (d[w + 1] - d[w]) * W,
                            yt = f[w] + (f[w + 1] - f[w]) * W,
                            ot = Math.hypot(Mt, yt) || 1;
                        s.vx[D] = Mt / ot * it, s.vy[D] = yt / ot * it
                    }
                }
            }
            const x = l - 1;
            n.sample(r.x[x], r.y[x]) < 1.5 && c.push({
                x: r.x[x],
                y: r.y[x],
                dx: d[x],
                dy: f[x],
                speed: m[x],
                width: r.width[x]
            })
        }
        const i = n.data;
        for (const r of c) {
            const l = 4 + r.width * 8,
                d = Math.max(0, Math.floor((r.x - l) / t)),
                f = Math.min(o - 1, Math.ceil((r.x + l) / t)),
                M = Math.max(0, Math.floor((r.y - l) / t)),
                u = Math.min(o - 1, Math.ceil((r.y + l) / t));
            for (let m = M; m <= u; m++)
                for (let h = d; h <= f; h++) {
                    const p = m * o + h;
                    if (i[p] >= 0) continue;
                    const x = (h + .5) * t - r.x,
                        w = (m + .5) * t - r.y,
                        y = x * r.dx + w * r.dy;
                    if (y < 0) continue;
                    const g = -x * r.dy + w * r.dx,
                        z = r.width * .6 + y * .22,
                        k = Math.exp(-y / (l * .45)) * Math.exp(-((g / z) ** 2)) * (r.width * .6) / z,
                        S = Math.atan2(g, y + r.width) * .6,
                        F = Math.cos(S),
                        b = Math.sin(S),
                        I = r.speed * Math.min(1, k);
                    s.vx[p] += (r.dx * F - r.dy * b) * I, s.vy[p] += (r.dy * F + r.dx * b) * I
                }
        }
        return uo(s, i, o, 6), s
    }

    function fo(e, n, o, t = 4) {
        const {
            bend: s
        } = e, {
            across: a,
            bankDistance: c
        } = n;
        for (let r = 0; r < s.length; r++) s[r] = Number.isFinite(a[r]) ? -s[r] * Math.sign(a[r] || 1) : 0;
        const i = new Float32Array(s.length);
        for (let r = 0; r < t; r++) {
            i.set(s);
            for (let l = 1; l < o - 1; l++)
                for (let d = 1; d < o - 1; d++) {
                    const f = l * o + d;
                    c[f] > 0 && (s[f] = (i[f] * 4 + i[f - 1] + i[f + 1] + i[f - o] + i[f + o]) / 8)
                }
        }
    }

    function uo(e, n, o, t) {
        for (const s of [e.vx, e.vy]) {
            const a = new Float32Array(s.length);
            for (let c = 0; c < t; c++) {
                a.set(s);
                for (let i = 1; i < o - 1; i++)
                    for (let r = 1; r < o - 1; r++) {
                        const l = i * o + r;
                        n[l] >= 0 || (s[l] = (a[l] * 4 + a[l - 1] + a[l + 1] + a[l - o] + a[l + o]) / 8)
                    }
            }
        }
    }

    function _n(e, n, o, t) {
        const s = e.toPlanet(n, o),
            a = e.toPlanet(n + Math.cos(t) * .1, o + Math.sin(t) * .1),
            c = [a[0] - s[0], a[1] - s[1], a[2] - s[2]],
            i = Math.hypot(c[0], c[1], c[2]) || 1;
        return [c[0] / i, c[1] / i, c[2] / i]
    }

    function Mo(e, n) {
        const [o, t, s] = n.position, [a, c, i] = n.heading, [r, l] = e.toFace(o, t, s), [d, f] = e.toFace(o + a * .1, t + c * .1, s + i * .1);
        return Math.atan2(f - l, d - r)
    }

    function po(e, n) {
        const [o, t] = e.toFace(...n.position), {
            position: s,
            heading: a,
            ...c
        } = n;
        return {
            ...c,
            x: o,
            y: t,
            ...n.kind === "lagoon" ? {
                angle: Mo(e, n)
            } : {}
        }
    }

    function mo(e, n, o, t, s, a, c, i, r, l, d, f = () => {}) {
        const M = t.map(({
                frame: g
            }) => g.grid(e, s)),
            u = {
                level: 0
            },
            m = {
                springs: Math.ceil(l.pools.springs / 6),
                blueHoles: Math.ceil(l.pools.blueHoles / 6),
                lagoons: Math.ceil(l.pools.lagoons / 6),
                spacing: l.pools.spacing
            },
            h = [];
        t.forEach(({
            frame: g,
            height: z,
            water: k
        }, S) => {
            const F = to(z, M[S], k, g.rivers(a), {
                lake: u,
                pools: m
            }, d.fork(`pools-${S}`));
            for (const b of F) {
                if (!g.owns(b.x, b.y)) continue;
                const I = g.toPlanet(b.x, b.y);
                if (!h.every(j => Math.hypot(j.position[0] - I[0], j.position[1] - I[1], j.position[2] - I[2]) >= m.spacing)) continue;
                const {
                    x: P,
                    y: _,
                    angle: L,
                    ...E
                } = b;
                h.push({
                    ...E,
                    position: I,
                    heading: L === void 0 ? [0, 0, 0] : _n(g, b.x, b.y, L)
                })
            }
        }), h.push(...xo(t, r, l, d.fork("crater-lakes"))), f(`${h.filter(g=>g.kind==="craterLake").length} crater lakes, ${h.filter(g=>g.kind==="spring").length} springs, ${h.filter(g=>g.kind==="blueHole").length} blue holes, ${h.filter(g=>g.kind==="lagoon").length} lagoons`);
        let p = !1;
        for (const g of a) {
            if (g.fullWidth.length === 0) continue;
            const z = h.find(F => F.kind === "spring" && Math.hypot(F.position[0] - g.x[0], F.position[1] - g.y[0], F.position[2] - g.z[0]) < F.radius + .2);
            if (!z) continue;
            const {
                frame: k
            } = t.find(({
                frame: F
            }) => F.owns(...F.toFace(...z.position))), [S] = k.rivers([g]);
            S.width = g.fullWidth.slice(), An(S, .55), g.width = S.width, p = !0
        }
        const x = [],
            w = [];
        t.forEach((g, z) => {
            const {
                frame: k,
                height: S
            } = g, F = k.rivers(a), b = k.oxbows(c);
            let {
                water: I
            } = g;
            const A = {
                worldSize: k.worldSize
            };
            p && (I = Yt(F, b, A, k.size)), eo(S, h.map(E => po(k, E)));
            const P = Ys(S, i.map(({
                river: E,
                lip: j,
                foot: O
            }) => ({
                river: F[E],
                lip: j,
                foot: O
            })));
            P.length > 0 && (I = Yt(F, b, A, k.size));
            for (const E of P) k.owns(E.x, E.y) && w.push({
                length: E.length,
                width: Math.max(E.width, Vs(I, S, E)),
                top: E.top,
                bottom: E.bottom,
                position: k.toPlanet(E.x, E.y),
                heading: _n(k, E.x, E.y, Math.atan2(E.dy, E.dx))
            });
            const _ = ho(F, M[z]);
            fo(_, I, k.size);
            const L = qs(S, M[z], I, F, {
                lake: u
            }, d.fork("land-cover"), E => yo(k, E), {
                hard: k.grid(e, o.hard),
                bare: k.grid(e, o.bare)
            });
            x.push({
                ...g,
                water: I,
                sea: M[z],
                flow: _,
                cover: L
            }), f(`face ${z+1} of 6 finished`)
        });
        const y = new Float32Array(e.cells);
        for (const {
                frame: g,
                height: z,
                cover: k
            }
            of x) {
            g.writeBack(e, z, n);
            const S = new vt(g.size, g.worldSize);
            for (let F = 0; F < S.data.length; F++) S.data[F] = k.data[F * 4 + 3] / 255;
            g.writeBack(e, S, y)
        }
        return f(`${w.length} waterfalls`), {
            faces: x,
            pools: h,
            waterfalls: w,
            rock: y
        }
    }
    const sn = 32;

    function xo(e, n, o, t) {
        const {
            crater: s,
            lakes: a
        } = o.terrain.volcanoes, c = [];
        for (const i of n) {
            const r = t.range(.35, .7);
            if (t.next() >= a) continue;
            const l = [i.x * o.radius, i.y * o.radius, i.z * o.radius],
                d = e.find(({
                    frame: z
                }) => {
                    const [k, S] = z.toFace(...l);
                    return z.owns(k, S)
                });
            if (!d) continue;
            const [f, M] = d.frame.toFace(...l), u = d.height, m = s * i.width / 2, h = u.cellSize / 2;
            let p = 1 / 0,
                x = 1 / 0;
            const w = [];
            for (let z = 0; z < sn; z++) {
                const k = z / sn * Math.PI * 2,
                    S = [];
                let F = -1 / 0;
                for (let b = 0; b <= m * 1.8; b += h) {
                    const I = u.sample(f + Math.cos(k) * b, M + Math.sin(k) * b);
                    S.push(I), b <= m * .5 && (p = Math.min(p, I)), F = Math.max(F, I)
                }
                w.push(S), x = Math.min(x, F)
            }
            if (!(x - p > 12)) continue;
            const y = p + r * (x - p);
            let g = 0;
            for (const z of w) {
                const k = z.findIndex(S => S > y);
                g += (k < 0 ? z.length : k) * h
            }
            g /= sn, !(g < .3) && c.push({
                kind: "craterLake",
                radius: g / .8,
                level: y,
                depth: Math.min(y - p, 90),
                position: l,
                heading: [0, 0, 0]
            })
        }
        return c
    }

    function yo(e, n) {
        const o = new K(n);
        return {
            fbm: (t, s, a, c) => {
                const [i, r, l] = e.toPlanet(t, s);
                return o.fbm(i / a, r / a, l / a, c)
            }
        }
    }
    const jn = .15;

    function wo(e, n, o, t, s, a, c = () => {}) {
        const {
            cells: i,
            neighbours: r,
            directions: l,
            radius: d
        } = e, f = Float32Array.from(t, (p, x) => n[x] ? 0 : p), M = new Float32Array(i), u = new Float32Array(i * 8);
        for (let p = 0; p < i; p++)
            for (let x = 0; x < 8; x++) {
                const w = r[p * 8 + x];
                w < 0 || (u[p * 8 + x] = d * Math.hypot(l[p * 3] - l[w * 3], l[p * 3 + 1] - l[w * 3 + 1], l[p * 3 + 2] - l[w * 3 + 2]))
            }
        const m = 200,
            h = 1;
        for (let p = 0; p < s; p++) {
            p % 5 === 0 && c(`erosion (pass ${p+1} of ${s})`);
            const x = xn(e, f, n, a),
                {
                    receiver: w,
                    area: y,
                    order: g,
                    filled: z
                } = x;
            for (let k = 0; k < i; k++) n[k] || (f[k] = z[k]);
            for (let k = 0; k < i; k++) {
                const S = g[k],
                    F = w[S];
                if (F < 0) continue;
                let b = 1;
                for (let A = 0; A < 8; A++) r[S * 8 + A] === F && (b = u[S * 8 + A]);
                const I = h * m * Math.sqrt(y[S]) / b;
                f[S] = (f[S] + m * o[S] + I * f[F]) / (1 + I)
            }
            for (let k = 0; k < i; k++) {
                if (n[k]) continue;
                let S = 0,
                    F = 0;
                for (let b = 0; b < 8; b++) {
                    const I = r[k * 8 + b];
                    I < 0 || (S += f[I], F++)
                }
                M[k] = f[k] * (1 - jn) + jn * S / F
            }
            for (let k = 0; k < i; k++) n[k] || (f[k] = Math.max(0, M[k]))
        }
        return f
    }

    function go(e, n) {
        const o = [];
        for (let t = 0; t < e; t++) {
            const s = n.range(-1, 1),
                a = n.range(0, Math.PI * 2),
                c = Math.sqrt(1 - s * s);
            o.push({
                x: c * Math.cos(a),
                y: c * Math.sin(a),
                z: s,
                uplift: n.next(),
                oceanic: n.next() < .3
            })
        }
        return o
    }
    const qt = 40;

    function bo(e, n, o, t) {
        const s = t.map(S => Math.acos(Math.max(-1, Math.min(1, e * S.x + n * S.y + o * S.z))));
        let a = 1 / 0,
            c = 0;
        s.forEach((S, F) => {
            S < a && (a = S, c = F)
        });
        let i = 0;
        for (const S of s) i += Math.exp(-qt * (S - a));
        const r = a - Math.log(i) / qt;
        let l = 0,
            d = 0,
            f = 0,
            M = 0,
            u = 0,
            m = 0,
            h = 0,
            p = 0,
            x = 1,
            w = 1,
            y = 0;
        t.forEach((S, F) => {
            const b = s[F] - r,
                I = 1 - v(0, .4, b);
            l += I * (S.oceanic ? -.45 : .25), d += I, f += I * S.uplift * S.uplift, M += I * S.uplift;
            const A = 1 - v(0, .16, b),
                P = A * S.uplift ** 3;
            u += P * S.uplift, m += P, h += A * v(.55, 1, S.uplift), p += A, F !== c && (x *= 1 - A, w *= v(0, .4, b), y += Math.exp(-qt * (s[F] - a)))
        });
        const g = 1 - x,
            z = m > 0 ? u / m : 0,
            k = M > 0 ? f / M : 0;
        return {
            plateLand: l / d,
            ranges: g * (.35 + .65 * z),
            landRise: (1 - w) * (.35 + .65 * k),
            lift: h / p * (1 - g),
            fromEdge: -Math.log(y + 1e-9) / qt
        }
    }

    function ko(e, n, o, t, s = () => {}) {
        const {
            terrain: a
        } = o, {
            hills: c,
            folds: i,
            swells: r,
            mesas: l,
            volcanoes: d,
            coasts: f
        } = a, M = new K(t.fork("land")), u = new K(t.fork("warp")), m = new K(t.fork("ridges")), h = new K(t.fork("detail")), p = new K(t.fork("basins")), x = new K(t.fork("tablelands")), w = new K(t.fork("jagged")), y = new K(t.fork("crags")), g = new K(t.fork("karst")), z = new In(t.fork("towers")), k = new In(t.fork("domes")), S = new K(t.fork("dome-skin")), F = new K(t.fork("hills")), b = new K(t.fork("folds")), I = new K(t.fork("mesa-edge")), A = new K(t.fork("volcano-skin")), P = new K(t.fork("margins")), _ = go(a.plates, t.fork("plates")), L = a.seaScale, E = (N, R, H) => {
            const C = N + .12 * u.fbm(N * 1.5, R * 1.5, H * 1.5, 3),
                Z = R + .12 * u.fbm(N * 1.5 + 31, R * 1.5, H * 1.5, 3),
                tt = H + .12 * u.fbm(N * 1.5, R * 1.5 + 57, H * 1.5, 3),
                {
                    plateLand: et,
                    ranges: nt,
                    landRise: ht,
                    lift: B,
                    fromEdge: kt
                } = bo(C, Z, tt, _),
                St = et + .75 * M.fbm(C * L, Z * L, tt * L, 6) + .15 * ht + .1 * B,
                ft = m.ridged(N * 5, R * 5, H * 5, 3),
                at = .015 + .03 * v(-.2, .6, p.fbm(N * 2, R * 2, H * 2, 3)),
                $ = v(c.from, c.from + .35, F.fbm(N * c.patches, R * c.patches, H * c.patches, 3)),
                J = F.ridged(N * c.scale + 11, R * c.scale, H * c.scale, 3),
                Y = v(-.3, .4, F.fbm(N * 1.7 + 47, R * 1.7, H * 1.7, 2)),
                G = 1 - v(.1, .4, nt),
                ct = c.uplift * $ * (.25 + 1.5 * Y) * (.2 + J) * G,
                pt = v(i.from, i.from + .04, kt) * (1 - v(i.reach * .6, i.reach, kt)) * v(-.1, .2, b.fbm(N * 3 + 5, R * 3, H * 3, 2)),
                rt = pt > 0 ? Math.pow(.5 + .5 * Math.cos(kt * Math.PI * 2 / i.spacing + 2.5 * b.fbm(N * 9, R * 9, H * 9, 2)), 3) * v(-.35, .15, b.fbm(N * 18, R * 18 + 7, H * 18, 2)) : 0,
                ut = i.uplift * pt * rt * G,
                Ht = at + ct + ut + .35 * B + nt * nt * (.4 + 1.2 * ft),
                _t = Math.max(0, St - .15 * ht + .3 * nt) * 6 + nt * 10 * ft;
            return {
                landness: St,
                uplift: Ht,
                lie: _t,
                ranges: nt
            }
        }, j = (N, R, H, C) => {
            const Z = P.fbm(N * f.patches, R * f.patches, H * f.patches, 3);
            return v(f.from, f.from + .2, Z + .25 * C)
        };
        let O = 0;
        const U = (N, R, H, C) => {
                const Z = v(.1, .35, x.fbm(R * 1.6, H * 1.6, C * 1.6, 3)) * v(a.tablelandFrom, a.tablelandFrom + 150, N);
                if (O = Z, Z <= 0) return N;
                const tt = a.tablelandStep,
                    et = N + .3 * tt * x.fbm(R * 12, H * 12, C * 12, 3),
                    nt = Math.floor(et / tt),
                    ht = et / tt - nt,
                    B = (nt + v(.82, 1, ht)) * tt;
                return N + (B - et) * Z
            },
            q = e.fill((N, R, H) => E(N, R, H).landness),
            X = Float32Array.from(q).sort(),
            W = X[Math.floor((1 - o.landFraction) * (X.length - 1))],
            Q = X[0],
            D = new Float32Array(n.cells),
            st = new Uint8Array(n.cells),
            it = Array.from({
                length: n.cells
            }, (N, R) => {
                const H = n.directions,
                    C = E(H[R * 3], H[R * 3 + 1], H[R * 3 + 2]);
                return st[R] = C.landness < W ? 1 : 0, C
            }),
            Mt = Vt(n, Float32Array.from(st, N => N ? -1 : 1), f.reach + 8),
            yt = n.fill((N, R, H, C) => j(N, R, H, it[C].ranges)),
            ot = t.fork("jitter"),
            Lo = n.fill((N, R, H, C) => {
                const Z = it[C],
                    tt = Mt[C],
                    et = yt[C] * v(-1, f.steepness, tt) * (1 - v(f.reach * .45, f.reach, tt));
                return D[C] = (Z.uplift + f.uplift * et) * (.7 + .6 * ot.next()), Z.lie + f.lie * et + ot.next() * .5
            }),
            Pt = wo(n, st, D, Lo, a.erosionPasses, () => ot.next(), s),
            Cn = Pt.filter((N, R) => !st[R]).sort(),
            No = Cn[Cn.length - 1];
        for (let N = 0; N < n.cells; N++) {
            const R = Pt[N] / No;
            Pt[N] = a.mountainHeight * Math.pow(R, 1.7) + a.rangeHeight * Math.pow(v(.25, .9, R), 1.5)
        }
        const en = 2 * 2 / n.size,
            lt = new Float32Array(e.cells),
            Et = new Float32Array(e.cells),
            {
                karst: Lt,
                inselbergs: wt
            } = a,
            an = o.radius / Lt.spacing,
            cn = o.radius / wt.spacing,
            Wn = ({
                count: N,
                apart: R,
                inland: H,
                width: C,
                height: Z
            }, tt, et = () => !0) => {
                const nt = [];
                for (let ht = 0; ht < N * 40 && nt.length < N; ht++) {
                    const B = tt.range(-1, 1),
                        kt = tt.range(0, Math.PI * 2),
                        St = Math.sqrt(1 - B * B),
                        ft = St * Math.cos(kt),
                        at = St * Math.sin(kt),
                        $ = tt.range(C[0], C[1]),
                        J = tt.range(Z[0], Z[1]);
                    !nt.every(G => Math.acos(Math.min(1, ft * G.x + at * G.y + B * G.z)) * o.radius > R) || E(ft, at, B).landness - W < H || et(ft, at, B) && nt.push({
                        x: ft,
                        y: at,
                        z: B,
                        width: $,
                        rise: J,
                        reach: Math.cos($ / o.radius)
                    })
                }
                return nt
            },
            ln = Wn(d, t.fork("volcanoes")),
            rn = Wn(l, t.fork("mesas"), (N, R, H) => F.fbm(N * 4 + 23, R * 4, H * 4, 2) > 0 && n.sample(Pt, N, R, H) < l.below).map(N => ({
                ...N,
                base: n.sample(Pt, N.x, N.y, N.z)
            }));
        return s(`${ln.length} volcanoes, ${rn.length} mesas`), {
            height: e.fill((N, R, H, C) => {
                const Z = q[C];
                if (Z < W) {
                    const $ = (W - Z) / (W - Q),
                        J = 1 - f.shelf * n.sample(yt, N, R, H);
                    return -3 - 30 * v(0, .06 * J, $) - a.seaDepth * v(.04 * J, .5 * J, $)
                }
                const tt = N + en * u.fbm(N * 30, R * 30, H * 30, 3),
                    et = R + en * u.fbm(N * 30 + 41, R * 30, H * 30, 3),
                    nt = H + en * u.fbm(N * 30, R * 30 + 17, H * 30, 3),
                    ht = Math.hypot(tt, et, nt);
                let B = 1.5 + n.sample(Pt, tt / ht, et / ht, nt / ht);
                const kt = .25 + v(50, 800, B);
                B += 25 * kt * h.fbm(N * 60, R * 60, H * 60, 4);
                const St = 1 - v(60, 200, B);
                if (St > 0) {
                    const $ = v(0, .05, Z - W),
                        J = v(-.35, .6, F.fbm(N * r.scale + 3, R * r.scale, H * r.scale, 3)),
                        Y = v(-.3, .3, F.fbm(N * 3 + 71, R * 3, H * 3, 2));
                    B += r.height * St * $ * (.3 + .7 * Y) * J
                }
                const ft = v(a.crags.from * .5, a.crags.from + 400, B);
                if (ft > 0) {
                    const $ = v(-.15, .35, w.fbm(N * 5, R * 5, H * 5, 3)),
                        J = y.ridged(N * a.crags.scale, R * a.crags.scale, H * a.crags.scale, 3);
                    B += a.crags.height * ft * (.3 + .7 * $) * (J - .35);
                    const Y = v(.05, .3, y.fbm(N * 45 + 7, R * 45, H * 45, 3) + .25 * ($ - .5));
                    lt[C] = ft * $ * Y, Et[C] = .8 * v(1800, 2400, B)
                }
                B = U(B, N, R, H), lt[C] = Math.max(lt[C], O);
                const at = v(Lt.threshold, Lt.threshold + .04, g.fbm(N * 3, R * 3, H * 3, 3)) * (1 - v(300, 380, B)) * v(4, 10, B);
                if (at > 0) {
                    const $ = N * an,
                        J = R * an,
                        Y = H * an,
                        G = z.nearest($, J, Y, .2);
                    if (G.a < .92) {
                        const ct = .24 + .2 * G.b,
                            rt = (G.distance + .14 * g.fbm($ * 1.3, J * 1.3, Y * 1.3, 2) + .04 * g.fbm($ * 5, J * 5, Y * 5, 2)) / ct,
                            ut = Math.abs((G.x - $) * N + (G.y - J) * R + (G.z - Y) * H),
                            Ht = (Lt.height[0] + (Lt.height[1] - Lt.height[0]) * G.c * G.c) * (.25 + .75 * (1 - v(.25, .8, ut / ct))),
                            _t = (1 - v(.7, 1, rt)) * (1 - .15 * rt * rt);
                        B += Ht * (.35 + .65 * at) * at * _t;
                        const Ro = v(.25, .35, G.a / .92);
                        lt[C] = Math.max(lt[C], Ro * v(.6, .95, at) * (1 - v(.9, 1.3, rt)))
                    }
                }
                if (B < 300 && at < .05) {
                    const $ = N * cn,
                        J = R * cn,
                        Y = H * cn,
                        G = k.nearest($, J, Y, .25);
                    if (G.a < wt.chance) {
                        const pt = (wt.width[0] + (wt.width[1] - wt.width[0]) * G.b) / 2 / wt.spacing,
                            ut = (G.distance + .25 * pt * S.fbm($ * 6, J * 6, Y * 6, 2)) / pt;
                        if (ut < 1.3) {
                            const Ht = wt.height[0] + (wt.height[1] - wt.height[0]) * G.c;
                            B += Ht * Math.pow(Math.max(0, 1 - ut * ut), .6), lt[C] = Math.max(lt[C], 1 - v(.95, 1.15, ut));
                            const _t = S.fbm($ * 25, J * 25, Y * 25, 3);
                            Et[C] = Math.max(Et[C], (1 - v(.45, .9, ut)) * v(-.15, .2, _t))
                        }
                    }
                }
                if (at < .05)
                    for (const $ of rn) {
                        const J = N * $.x + R * $.y + H * $.z;
                        if (J < $.reach) continue;
                        const Y = Math.acos(Math.min(1, J)) * o.radius / ($.width / 2) + .55 * I.fbm(N * 14, R * 14, H * 14, 3) + .12 * I.fbm(N * 80, R * 80, H * 80, 2);
                        if (Y >= 1.35) continue;
                        const G = 1 - v(.66, .74, Y),
                            ct = 1 - v(.9, .98, Y),
                            pt = 1 - v(.9, 1.35, Y),
                            rt = $.base + $.rise * (.45 * G + .37 * ct + .18 * pt) + 3 * G * h.fbm(N * 60, R * 60, H * 60, 2);
                        rt > B && (B = rt), lt[C] = Math.max(lt[C], 1 - v(1, 1.12, Y))
                    }
                for (const $ of ln) {
                    const J = N * $.x + R * $.y + H * $.z;
                    if (J < $.reach) continue;
                    const Y = A.fbm(N * 90, R * 90, H * 90, 2),
                        G = Math.acos(Math.min(1, J)) * o.radius / ($.width / 2) + .05 * Y;
                    if (G >= 1) continue;
                    const ct = d.crater,
                        pt = Math.pow(1 - v(ct, 1, G), 2.2),
                        rt = 1 + .22 * (1 - G) * A.ridged(N * 160, R * 160, H * 160, 3),
                        ut = G < ct ? .6 + .4 * v(0, ct, G) : pt;
                    B += $.rise * ut * rt, lt[C] = Math.max(lt[C], 1 - v(.3, .55, G)), Et[C] = Math.max(Et[C], .5 * (1 - v(ct, ct * 2.2, G)))
                }
                return Math.max(B, .5)
            }),
            hard: lt,
            bare: Et,
            landforms: {
                volcanoes: ln,
                mesas: rn
            },
            margin: yt
        }
    }

    function So(e, n = () => {}) {
        const o = new jt(e.seed);
        n("cube sphere");
        const t = new pn(e.faceSize, e.radius),
            s = new pn(e.hydrologySize, e.radius);
        n("terrain");
        const {
            height: a,
            hard: c,
            bare: i,
            landforms: r,
            margin: l
        } = ko(t, s, e, o.fork("terrain"), n);
        n("sea cliffs");
        const d = js(t, s, a, c, l, e, o.fork("cliffs"));
        n(`${d} cells cut back by the sea`), n("drainage");
        const f = s.resample(t, a),
            M = xn(s, f),
            u = new Float32Array(s.cells).fill(NaN);
        let m = 0;
        for (let F = 0; F < s.cells; F++) M.isSea[F] || M.filled[F] - f[F] < e.lakeDepth || (u[F] = M.filled[F], m++);
        n(`${m} lake cells`), n("sea distance");
        const h = Vt(t, a);
        n("rivers");
        const {
            rivers: p,
            oxbows: x,
            falls: w
        } = Es(M, t, a, h, e, o.fork("rivers"), n);
        n("floodplains");
        const y = Ws(t, a, p, x, e, c, o.fork("gorges"), n);
        n("features");
        const {
            faces: g,
            pools: z,
            waterfalls: k,
            rock: S
        } = mo(t, a, {
            hard: c,
            bare: i
        }, y, h, p, x, w, r.volcanoes, e, o.fork("features"), n);
        return {
            config: e,
            faces: g,
            sphere: t,
            hydrologySphere: s,
            height: a,
            hard: c,
            bare: i,
            landforms: r,
            rock: S,
            seaDistance: h,
            drainage: M,
            lakes: u,
            rivers: p,
            oxbows: x,
            pools: z,
            waterfalls: k
        }
    }
    const on = 4;

    function Ao(e, n, o) {
        const t = Math.min(1, Math.max(0, (o - e) / (n - e)));
        return t * t * (3 - 2 * t)
    }

    function Tn(e, n, o) {
        const {
            faceSize: t,
            apron: s,
            faceAcres: a,
            radius: c
        } = o, i = t + 2 * s, r = t / 2, l = e.map(h => h.slice()), d = c / Math.SQRT2, f = 1 - on * 2 / a * 2, M = new Float64Array(n), u = (h, p, x, w) => {
            const y = l[h],
                g = (p + 1) * r + s - .5,
                z = (x + 1) * r + s - .5,
                k = Math.max(0, Math.min(i - 2, Math.floor(g))),
                S = Math.max(0, Math.min(i - 2, Math.floor(z))),
                F = Math.max(0, Math.min(1, g - k)),
                b = Math.max(0, Math.min(1, z - S)),
                I = (S * i + k) * n,
                A = (S * i + i + k) * n;
            for (let P = 0; P < n; P++) M[P] += w * ((y[I + P] * (1 - F) + y[I + n + P] * F) * (1 - b) + (y[A + P] * (1 - F) + y[A + n + P] * F) * b)
        }, m = new Float64Array(6);
        e.forEach((h, p) => {
            const x = h instanceof Uint8Array ? .5 : 0;
            for (let w = 0; w < i; w++) {
                const y = (w + .5 - s) / t * 2 - 1;
                for (let g = 0; g < i; g++) {
                    const z = (g + .5 - s) / t * 2 - 1;
                    if (Math.abs(z) < f && Math.abs(y) < f) continue;
                    const [k, S, F] = fn(p, z, y);
                    for (let A = 0; A < 6; A++) {
                        const [P] = xt[A];
                        m[A] = k * P[0] + S * P[1] + F * P[2]
                    }
                    let b = 0;
                    M.fill(0);
                    for (let A = 0; A < 6; A++) {
                        let P = -2;
                        for (let j = 0; j < 6; j++) j !== A && m[j] > P && (P = m[j]);
                        const _ = Ao(-on, on, (m[A] - P) * d);
                        if (_ <= 0) continue;
                        const [L, E] = Gt(A, k, S, F);
                        u(A, L, E, _), b += _
                    }
                    if (b <= 0) continue;
                    const I = (w * i + g) * n;
                    for (let A = 0; A < n; A++) h[I + A] = M[A] / b + x
                }
            }
        })
    }
    const Fo = 1.5,
        zo = .45,
        Io = 100;

    function vo(e) {
        return e < 0 ? 0 : Fo + Math.max(0, e - zo) * Io
    }
    const On = {
        heights: .8,
        plates: 6
    };

    function Po(e, n = On) {
        const o = Gn,
            t = (e.faceAcres / o.faceAcres) ** 2,
            s = o.terrain;
        return {
            ...o,
            seed: e.seed,
            faceAcres: e.faceAcres,
            radius: un(e.faceAcres),
            faceSize: e.faceSize,
            hydrologySize: e.hydrologySize,
            terrain: {
                ...s,
                plates: n.plates,
                mountainHeight: s.mountainHeight * n.heights,
                rangeHeight: s.rangeHeight * n.heights,
                crags: {
                    ...s.crags,
                    height: s.crags.height * n.heights
                },
                mesas: {
                    ...s.mesas,
                    count: Math.max(3, Math.round(s.mesas.count * t * 2))
                },
                volcanoes: {
                    ...s.volcanoes,
                    count: Math.max(1, Math.round(s.volcanoes.count * t * 3)),
                    apart: s.volcanoes.apart * Math.sqrt(t)
                }
            }
        }
    }
    const At = (e, n, o) => e > o ? o : e >= n ? e : n;

    function Eo(e, n = () => {}, o = On) {
        const t = performance.now(),
            s = Po(e, o),
            a = s.radius,
            c = So(s, n);
        n("stitching the faces");
        const i = {
                faceSize: e.faceSize,
                apron: V,
                faceAcres: e.faceAcres,
                radius: a
            },
            r = c.faces.map(y => y.height.data.slice()),
            l = c.faces.map(y => y.cover.data.slice());
        Tn(r, 1, i), Tn(l, 4, i);
        const d = e.faceSize + 2 * V,
            f = e.faceSize + 2 * 8,
            M = V - 8;
        let u = -1 / 0,
            m = 1 / 0;
        const h = c.faces.map((y, g) => {
                const z = f * f,
                    k = new Float32Array(z * 4),
                    S = new Float32Array(z * 4),
                    F = new Uint8Array(z * 4),
                    {
                        across: b,
                        width: I,
                        union: A,
                        level: P
                    } = y.water,
                    {
                        vx: _,
                        vy: L
                    } = y.flow;
                for (let E = 0; E < f; E++)
                    for (let j = 0; j < f; j++) {
                        const O = E * f + j,
                            U = (E + M) * d + (j + M),
                            q = y.sea.data[U],
                            X = Math.min(r[g][U], vo(q));
                        X > u && (u = X), X < m && (m = X), k[O * 4] = X, k[O * 4 + 1] = At(q, -16, 16), k[O * 4 + 2] = At(b[U], -8, 8), k[O * 4 + 3] = At(I[U], 0, 4), S[O * 4] = At(A[U], -8, 8), S[O * 4 + 1] = At(P[U], -1e3, 2e3), S[O * 4 + 2] = At(_[U], -4, 4), S[O * 4 + 3] = At(L[U], -4, 4);
                        for (let W = 0; W < 4; W++) F[O * 4 + W] = l[g][U * 4 + W]
                    }
                return {
                    land: k,
                    water: S,
                    cover: F
                }
            }),
            p = ([y, g, z]) => {
                const k = Math.hypot(y, g, z) || 1;
                return [y / k, g / k, z / k]
            },
            x = [...c.landforms.volcanoes.map(y => ({
                kind: "volcano",
                direction: p([y.x, y.y, y.z]),
                across: y.width,
                rise: y.rise
            })), ...c.landforms.mesas.map(y => ({
                kind: "mesa",
                direction: p([y.x, y.y, y.z]),
                across: y.width,
                rise: y.rise
            })), ...c.waterfalls.map(y => ({
                kind: "waterfall",
                direction: p(y.position)
            }))];
        return {
            mini: {
                spec: e,
                radius: a,
                size: f,
                apron: 8,
                faces: h,
                highest: u,
                deepest: m,
                features: x,
                ms: performance.now() - t
            },
            planet: c
        }
    }
    self.onmessage = e => {
        const {
            id: n,
            spec: o
        } = e.data;
        try {
            const {
                mini: t
            } = Eo(o, s => self.postMessage({
                id: n,
                step: s
            }));
            self.postMessage({
                id: n,
                planet: t
            }, {
                transfer: mt(t)
            })
        } catch (t) {
            self.postMessage({
                id: n,
                error: t instanceof Error ? t.message : String(t)
            })
        }
    }
})();