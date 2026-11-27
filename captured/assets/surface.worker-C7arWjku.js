var vs = Object.defineProperty;
var Is = (Tt, xt, Ut) => xt in Tt ? vs(Tt, xt, {
    enumerable: !0,
    configurable: !0,
    writable: !0,
    value: Ut
}) : Tt[xt] = Ut;
var wt = (Tt, xt, Ut) => Is(Tt, typeof xt != "symbol" ? xt + "" : xt, Ut);
(function() {
    "use strict";
    const Tt = [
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
    ];

    function xt(c) {
        const t = Math.cos(c);
        return t / Math.sqrt(1 + t * t)
    }

    function Ut(c) {
        const t = Math.PI / 12 * c;
        return t + Math.atan2(Math.sin(t), Math.SQRT2 - Math.cos(t))
    }

    function ls(c) {
        return 12 / Math.PI * (c - Math.asin(Math.sin(c) / Math.SQRT2))
    }

    function hs(c, t, e, s = [0, 0, 0]) {
        const [n, o, a] = Tt[c], r = Math.abs(t) >= Math.abs(e), f = Math.abs(r ? t : e);
        if (f < 1e-12) return s[0] = n[0], s[1] = n[1], s[2] = n[2], s;
        const u = r ? o : a,
            w = r ? a : o,
            i = (r ? t : e) < 0 ? -1 : 1,
            M = Ut((r ? e : t) / f),
            l = 1 - f * f * (1 - xt(M)),
            p = Math.sqrt(Math.max(0, 1 - l * l)),
            h = Math.cos(M) * i,
            k = Math.sin(M);
        for (let y = 0; y < 3; y++) s[y] = n[y] * l + (u[y] * h + w[y] * k) * p;
        return s
    }

    function fs(c, t, e, s) {
        const [n, o, a] = Tt[c], r = Math.hypot(t, e, s), f = (t * n[0] + e * n[1] + s * n[2]) / r, u = (t * o[0] + e * o[1] + s * o[2]) / r, w = (t * a[0] + e * a[1] + s * a[2]) / r;
        if (Math.abs(u) < 1e-12 && Math.abs(w) < 1e-12) return [0, 0];
        const i = Math.abs(u) >= Math.abs(w),
            M = i ? u : w,
            p = Math.atan2(i ? w : u, Math.abs(M)),
            h = Math.sqrt((1 - f) / (1 - xt(p))),
            k = ls(p),
            y = M < 0 ? -h : h;
        return i ? [y, k * h] : [k * h, y]
    }

    function ds(c, t, e) {
        const s = Math.abs(c),
            n = Math.abs(t),
            o = Math.abs(e);
        return s >= n && s >= o ? c > 0 ? 0 : 1 : n >= o ? t > 0 ? 2 : 3 : e > 0 ? 4 : 5
    }

    function us(c) {
        return c / Math.sqrt(2 * Math.PI / 3)
    }

    function ts(c, t, e) {
        const s = ds(c, t, e),
            [n, o] = fs(s, c, t, e);
        return {
            face: s,
            s: n,
            t: o
        }
    }

    function Dt(c, t, e, s = [0, 0, 0]) {
        return hs(c, t, e, s)
    }
    const ss = [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1],
        [1, 1],
        [-1, 1],
        [1, -1],
        [-1, -1]
    ];

    function Kt(c, t) {
        return (c + .5) / t * 2 - 1
    }
    class ns {
        constructor(t, e) {
            wt(this, "size");
            wt(this, "radius");
            wt(this, "cells");
            wt(this, "directions");
            wt(this, "area");
            wt(this, "neighbours");
            this.size = t, this.radius = e, this.cells = 6 * t * t, this.directions = new Float32Array(this.cells * 3), this.area = new Float32Array(this.cells), this.neighbours = new Int32Array(this.cells * 8);
            const s = [0, 0, 0],
                n = [
                    [0, 0, 0],
                    [0, 0, 0],
                    [0, 0, 0],
                    [0, 0, 0]
                ];
            let o = 0;
            for (let r = 0; r < 6; r++)
                for (let f = 0; f < t; f++) {
                    const u = Kt(f, t);
                    for (let w = 0; w < t; w++) {
                        const i = Kt(w, t),
                            M = this.index(r, w, f);
                        Dt(r, i, u, s), this.directions.set(s, M * 3);
                        const l = 1 / t;
                        Dt(r, i - l, u - l, n[0]), Dt(r, i + l, u - l, n[1]), Dt(r, i + l, u + l, n[2]), Dt(r, i - l, u + l, n[3]);
                        const p = es(n[0], n[1], n[2]) + es(n[0], n[2], n[3]);
                        this.area[M] = p, o += p;
                        for (let h = 0; h < 8; h++) {
                            const k = this.neighbour(r, w + ss[h][0], f + ss[h][1]);
                            this.neighbours[M * 8 + h] = k === M ? -1 : k
                        }
                    }
                }
            const a = 4 * Math.PI * e * e / o;
            for (let r = 0; r < this.cells; r++) this.area[r] *= a
        }
        index(t, e, s) {
            return (t * this.size + s) * this.size + e
        }
        cellAt(t, e, s) {
            const {
                face: n,
                s: o,
                t: a
            } = ts(t, e, s), {
                size: r
            } = this, f = Math.min(r - 1, Math.max(0, Math.floor((o + 1) / 2 * r))), u = Math.min(r - 1, Math.max(0, Math.floor((a + 1) / 2 * r)));
            return this.index(n, f, u)
        }
        sample(t, e, s, n) {
            const {
                face: o,
                s: a,
                t: r
            } = ts(e, s, n), {
                size: f
            } = this, u = (a + 1) / 2 * f - .5, w = (r + 1) / 2 * f - .5, i = Math.floor(u), M = Math.floor(w), l = u - i, p = w - M, h = (I, P) => t[I >= 0 && P >= 0 && I < f && P < f ? this.index(o, I, P) : this.neighbour(o, I, P)], k = h(i, M) + (h(i + 1, M) - h(i, M)) * l, y = h(i, M + 1) + (h(i + 1, M + 1) - h(i, M + 1)) * l;
            return k + (y - k) * p
        }
        fill(t) {
            const e = new Float32Array(this.cells),
                s = this.directions;
            for (let n = 0; n < this.cells; n++) e[n] = t(s[n * 3], s[n * 3 + 1], s[n * 3 + 2], n);
            return e
        }
        resample(t, e) {
            return this.fill((s, n, o) => t.sample(e, s, n, o))
        }
        blur(t, e) {
            let s = t,
                n = new Float32Array(t.length);
            for (let o = 0; o < e; o++) {
                for (let a = 0; a < this.cells; a++) {
                    let r = s[a] * 2,
                        f = 2;
                    for (let u = 0; u < 8; u++) {
                        const w = this.neighbours[a * 8 + u];
                        if (w < 0) continue;
                        const i = u < 4 ? 1 : .7;
                        r += s[w] * i, f += i
                    }
                    n[a] = r / f
                } [s, n] = [n, s]
            }
            return t.set(s), t
        }
        neighbour(t, e, s) {
            const {
                size: n
            } = this;
            if (e >= 0 && s >= 0 && e < n && s < n) return this.index(t, e, s);
            const [o, a, r] = Dt(t, Kt(e, n), Kt(s, n));
            return this.cellAt(o, a, r)
        }
    }

    function es(c, t, e) {
        const s = t[0] - c[0],
            n = t[1] - c[1],
            o = t[2] - c[2],
            a = e[0] - c[0],
            r = e[1] - c[1],
            f = e[2] - c[2];
        return .5 * Math.hypot(n * f - o * r, o * a - s * f, s * r - n * a)
    }
    const ms = 1 / 3,
        St = 1 / 6,
        Jt = new Float32Array([1, 1, 0, -1, 1, 0, 1, -1, 0, -1, -1, 0, 1, 0, 1, -1, 0, 1, 1, 0, -1, -1, 0, -1, 0, 1, 1, 0, -1, 1, 0, 1, -1, 0, -1, -1]);
    class at {
        constructor(t) {
            wt(this, "perm", new Uint8Array(512));
            wt(this, "permMod12", new Uint8Array(512));
            const e = new Uint8Array(256);
            for (let s = 0; s < 256; s++) e[s] = s;
            for (let s = 255; s > 0; s--) {
                const n = Math.floor(t.next() * (s + 1));
                [e[s], e[n]] = [e[n], e[s]]
            }
            for (let s = 0; s < 512; s++) this.perm[s] = e[s & 255], this.permMod12[s] = this.perm[s] % 12
        }
        sample(t, e, s) {
            const {
                perm: n,
                permMod12: o
            } = this, a = (t + e + s) * ms, r = Math.floor(t + a), f = Math.floor(e + a), u = Math.floor(s + a), w = (r + f + u) * St, i = t - (r - w), M = e - (f - w), l = s - (u - w);
            let p, h, k, y, I, P;
            i >= M ? M >= l ? [p, h, k, y, I, P] = [1, 0, 0, 1, 1, 0] : i >= l ? [p, h, k, y, I, P] = [1, 0, 0, 1, 0, 1] : [p, h, k, y, I, P] = [0, 0, 1, 1, 0, 1] : M < l ? [p, h, k, y, I, P] = [0, 0, 1, 0, 1, 1] : i < l ? [p, h, k, y, I, P] = [0, 1, 0, 0, 1, 1] : [p, h, k, y, I, P] = [0, 1, 0, 1, 1, 0];
            const et = i - p + St,
                _ = M - h + St,
                H = l - k + St,
                v = i - y + 2 * St,
                b = M - I + 2 * St,
                K = l - P + 2 * St,
                V = i - 1 + 3 * St,
                ot = M - 1 + 3 * St,
                vt = l - 1 + 3 * St,
                Pt = r & 255,
                It = f & 255,
                ht = u & 255,
                Rt = (jt, T, J, Y) => {
                    let ct = .6 - T * T - J * J - Y * Y;
                    if (ct < 0) return 0;
                    ct *= ct;
                    const yt = jt * 3;
                    return ct * ct * (Jt[yt] * T + Jt[yt + 1] * J + Jt[yt + 2] * Y)
                };
            return 32 * (Rt(o[Pt + n[It + n[ht]]], i, M, l) + Rt(o[Pt + p + n[It + h + n[ht + k]]], et, _, H) + Rt(o[Pt + y + n[It + I + n[ht + P]]], v, b, K) + Rt(o[Pt + 1 + n[It + 1 + n[ht + 1]]], V, ot, vt))
        }
        fbm(t, e, s, n, o = .5) {
            let a = 0,
                r = 1,
                f = 0;
            for (let u = 0; u < n; u++) a += r * this.sample(t, e, s), f += r, r *= o, t = t * 2 + 17.3, e = e * 2 - 9.1, s = s * 2 + 4.7;
            return a / f
        }
        ridged(t, e, s, n, o = .5) {
            let a = 0,
                r = 1,
                f = 0,
                u = 1;
            for (let w = 0; w < n; w++) {
                let i = 1 - Math.abs(this.sample(t, e, s));
                i *= i * u, u = Math.min(1, i * 2), a += r * i, f += r, r *= o, t = t * 2 + 17.3, e = e * 2 - 9.1, s = s * 2 + 4.7
            }
            return a / f
        }
    }
    class os {
        constructor(t) {
            wt(this, "seed");
            this.seed = Math.floor(t.next() * 2147483647)
        }
        hash(t, e, s, n) {
            let o = this.seed ^ Math.imul(t, 668265261);
            return o = Math.imul(o ^ Math.imul(e, 374761393), 2246822507), o = Math.imul(o ^ Math.imul(s, 2654435761), 3266489909), o = Math.imul(o ^ n * 1640531527, 668265261), o ^= o >>> 15, o = Math.imul(o, 739982445), o ^= o >>> 12, (o >>> 0) / 4294967296
        }
        nearest(t, e, s, n = .15) {
            const o = Math.floor(t),
                a = Math.floor(e),
                r = Math.floor(s),
                f = 1 - 2 * n;
            let u = 1 / 0,
                w = 0,
                i = 0,
                M = 0;
            for (let l = r - 1; l <= r + 1; l++)
                for (let p = a - 1; p <= a + 1; p++)
                    for (let h = o - 1; h <= o + 1; h++) {
                        const k = h + n + f * this.hash(h, p, l, 0),
                            y = p + n + f * this.hash(h, p, l, 1),
                            I = l + n + f * this.hash(h, p, l, 2),
                            P = (k - t) ** 2 + (y - e) ** 2 + (I - s) ** 2;
                        P < u && (u = P, w = h, i = p, M = l)
                    }
            return {
                distance: Math.sqrt(u),
                x: w + n + f * this.hash(w, i, M, 0),
                y: i + n + f * this.hash(w, i, M, 1),
                z: M + n + f * this.hash(w, i, M, 2),
                a: this.hash(w, i, M, 3),
                b: this.hash(w, i, M, 4),
                c: this.hash(w, i, M, 5)
            }
        }
    }

    function A(c, t, e) {
        const s = Math.min(1, Math.max(0, (e - c) / (t - c)));
        return s * s * (3 - 2 * s)
    }
    class Ms {
        constructor() {
            wt(this, "items", []);
            wt(this, "keys", [])
        }
        get size() {
            return this.items.length
        }
        push(t, e) {
            const {
                items: s,
                keys: n
            } = this;
            let o = s.length;
            for (s.push(t), n.push(e); o > 0;) {
                const a = o - 1 >> 1;
                if (n[a] <= e) break;
                s[o] = s[a], n[o] = n[a], o = a
            }
            s[o] = t, n[o] = e
        }
        pop() {
            const {
                items: t,
                keys: e
            } = this, s = t[0], n = t.pop(), o = e.pop(), a = t.length;
            if (a > 0) {
                let r = 0;
                for (;;) {
                    const f = 2 * r + 1;
                    if (f >= a) break;
                    const u = f + 1,
                        w = u < a && e[u] < e[f] ? u : f;
                    if (e[w] >= o) break;
                    t[r] = t[w], e[r] = e[w], r = w
                }
                t[r] = n, e[r] = o
            }
            return s
        }
    }

    function as(c, t, e = Uint8Array.from(t, n => n < 0 ? 1 : 0), s) {
        const n = c.cells,
            o = new Int32Array(n).fill(-2),
            a = new Float32Array(n),
            r = new Int32Array(n),
            f = new Ms,
            {
                neighbours: u
            } = c,
            w = (l, p) => {
                for (let h = 0; h < 8; h++)
                    if (u[l * 8 + h] === p) return h < 4 ? 1 : Math.SQRT2;
                return 1
            };
        for (let l = 0; l < n; l++) e[l] && (o[l] = -1, a[l] = t[l], f.push(l, a[l]));
        let i = 0;
        for (; f.size > 0;) {
            const l = f.pop();
            r[i++] = l;
            for (let p = 0; p < 8; p++) {
                const h = u[l * 8 + p];
                h < 0 || o[h] !== -2 || (o[h] = l, a[h] = Math.max(t[h], a[l] + .001), f.push(h, a[h]))
            }
        }
        for (let l = 0; l < n; l++) {
            if (e[l]) continue;
            let p = o[l],
                h = (a[l] - a[p]) / w(l, p),
                k = 0;
            for (let y = 0; y < 8; y++) {
                const I = u[l * 8 + y];
                if (I < 0) continue;
                const P = (a[l] - a[I]) / (y < 4 ? 1 : Math.SQRT2);
                P > 0 && (k += P * P), P > h && (h = P, p = I)
            }
            if (s && k > 0) {
                let y = s() * k;
                for (let I = 0; I < 8; I++) {
                    const P = u[l * 8 + I];
                    if (P < 0) continue;
                    const et = (a[l] - a[P]) / (I < 4 ? 1 : Math.SQRT2);
                    if (!(et <= 0) && (y -= et * et, y <= 0)) {
                        p = P;
                        break
                    }
                }
            }
            o[l] = p
        }
        const M = Float32Array.from(c.area);
        for (let l = i - 1; l >= 0; l--) {
            const p = r[l],
                h = o[p];
            h >= 0 && (M[h] += M[p])
        }
        return {
            sphere: c,
            receiver: o,
            area: M,
            filled: a,
            isSea: e,
            order: r
        }
    }
    const cs = .15;

    function bs(c, t, e, s, n, o, a = () => {}) {
        const {
            cells: r,
            neighbours: f,
            directions: u,
            radius: w
        } = c, i = Float32Array.from(s, (k, y) => t[y] ? 0 : k), M = new Float32Array(r), l = new Float32Array(r * 8);
        for (let k = 0; k < r; k++)
            for (let y = 0; y < 8; y++) {
                const I = f[k * 8 + y];
                I < 0 || (l[k * 8 + y] = w * Math.hypot(u[k * 3] - u[I * 3], u[k * 3 + 1] - u[I * 3 + 1], u[k * 3 + 2] - u[I * 3 + 2]))
            }
        const p = 200,
            h = 1;
        for (let k = 0; k < n; k++) {
            k % 5 === 0 && a(`erosion (pass ${k+1} of ${n})`);
            const y = as(c, i, t, o),
                {
                    receiver: I,
                    area: P,
                    order: et,
                    filled: _
                } = y;
            for (let H = 0; H < r; H++) t[H] || (i[H] = _[H]);
            for (let H = 0; H < r; H++) {
                const v = et[H],
                    b = I[v];
                if (b < 0) continue;
                let K = 1;
                for (let ot = 0; ot < 8; ot++) f[v * 8 + ot] === b && (K = l[v * 8 + ot]);
                const V = h * p * Math.sqrt(P[v]) / K;
                i[v] = (i[v] + p * e[v] + V * i[b]) / (1 + V)
            }
            for (let H = 0; H < r; H++) {
                if (t[H]) continue;
                let v = 0,
                    b = 0;
                for (let K = 0; K < 8; K++) {
                    const V = f[H * 8 + K];
                    V < 0 || (v += i[V], b++)
                }
                M[H] = i[H] * (1 - cs) + cs * v / b
            }
            for (let H = 0; H < r; H++) t[H] || (i[H] = Math.max(0, M[H]))
        }
        return i
    }
    const Xt = 20;

    function ps(c, t, e = 64) {
        const {
            cells: s,
            neighbours: n,
            directions: o,
            radius: a
        } = c, r = new Float32Array(s).fill(e), f = Array.from({
            length: Math.ceil(e * Xt) + 1
        }, () => []), u = (i, M) => f[Math.floor(M * Xt)].push(i), w = (i, M) => {
            const l = o[i * 3] - o[M * 3],
                p = o[i * 3 + 1] - o[M * 3 + 1],
                h = o[i * 3 + 2] - o[M * 3 + 2];
            return a * Math.sqrt(l * l + p * p + h * h)
        };
        for (let i = 0; i < s; i++) {
            const M = t[i] < 0;
            for (let l = 0; l < 8; l++) {
                const p = n[i * 8 + l];
                if (p < 0 || t[p] < 0 === M) continue;
                const h = w(i, p) / 2;
                h < r[i] && (r[i] = h)
            }
            r[i] < e && u(i, r[i])
        }
        for (let i = 0; i < f.length; i++) {
            for (const M of f[i]) {
                if (Math.floor(r[M] * Xt) !== i) continue;
                const l = t[M] < 0;
                for (let p = 0; p < 8; p++) {
                    const h = n[M * 8 + p];
                    if (h < 0 || t[h] < 0 !== l) continue;
                    const k = r[M] + w(M, h);
                    k >= r[h] || (r[h] = k, u(h, k))
                }
            }
            f[i] = []
        }
        for (let i = 0; i < s; i++) t[i] < 0 && (r[i] = -r[i]);
        return r
    }

    function gs(c, t) {
        const e = [];
        for (let s = 0; s < c; s++) {
            const n = t.range(-1, 1),
                o = t.range(0, Math.PI * 2),
                a = Math.sqrt(1 - n * n);
            e.push({
                x: a * Math.cos(o),
                y: a * Math.sin(o),
                z: n,
                uplift: t.next(),
                oceanic: t.next() < .3
            })
        }
        return e
    }
    const Bt = 40;

    function ws(c, t, e, s) {
        const n = s.map(v => Math.acos(Math.max(-1, Math.min(1, c * v.x + t * v.y + e * v.z))));
        let o = 1 / 0,
            a = 0;
        n.forEach((v, b) => {
            v < o && (o = v, a = b)
        });
        let r = 0;
        for (const v of n) r += Math.exp(-Bt * (v - o));
        const f = o - Math.log(r) / Bt;
        let u = 0,
            w = 0,
            i = 0,
            M = 0,
            l = 0,
            p = 0,
            h = 0,
            k = 0,
            y = 1,
            I = 1,
            P = 0;
        s.forEach((v, b) => {
            const K = n[b] - f,
                V = 1 - A(0, .4, K);
            u += V * (v.oceanic ? -.45 : .25), w += V, i += V * v.uplift * v.uplift, M += V * v.uplift;
            const ot = 1 - A(0, .16, K),
                vt = ot * v.uplift ** 3;
            l += vt * v.uplift, p += vt, h += ot * A(.55, 1, v.uplift), k += ot, b !== a && (y *= 1 - ot, I *= A(0, .4, K), P += Math.exp(-Bt * (n[b] - o)))
        });
        const et = 1 - y,
            _ = p > 0 ? l / p : 0,
            H = M > 0 ? i / M : 0;
        return {
            plateLand: u / w,
            ranges: et * (.35 + .65 * _),
            landRise: (1 - I) * (.35 + .65 * H),
            lift: h / k * (1 - et),
            fromEdge: -Math.log(P + 1e-9) / Bt
        }
    }

    function ks(c, t, e, s, n = () => {}) {
        const {
            terrain: o
        } = e, {
            hills: a,
            folds: r,
            swells: f,
            mesas: u,
            volcanoes: w,
            coasts: i
        } = o, M = new at(s.fork("land")), l = new at(s.fork("warp")), p = new at(s.fork("ridges")), h = new at(s.fork("detail")), k = new at(s.fork("basins")), y = new at(s.fork("tablelands")), I = new at(s.fork("jagged")), P = new at(s.fork("crags")), et = new at(s.fork("karst")), _ = new os(s.fork("towers")), H = new os(s.fork("domes")), v = new at(s.fork("dome-skin")), b = new at(s.fork("hills")), K = new at(s.fork("folds")), V = new at(s.fork("mesa-edge")), ot = new at(s.fork("volcano-skin")), vt = new at(s.fork("margins")), Pt = gs(o.plates, s.fork("plates")), It = o.seaScale, ht = (d, m, g) => {
            const x = d + .12 * l.fbm(d * 1.5, m * 1.5, g * 1.5, 3),
                Q = m + .12 * l.fbm(d * 1.5 + 31, m * 1.5, g * 1.5, 3),
                $ = g + .12 * l.fbm(d * 1.5, m * 1.5 + 57, g * 1.5, 3),
                {
                    plateLand: st,
                    ranges: G,
                    landRise: rt,
                    lift: R,
                    fromEdge: pt
                } = ws(x, Q, $, Pt),
                gt = st + .75 * M.fbm(x * It, Q * It, $ * It, 6) + .15 * rt + .1 * R,
                z = p.ridged(d * 5, m * 5, g * 5, 3),
                B = .015 + .03 * A(-.2, .6, k.fbm(d * 2, m * 2, g * 2, 3)),
                F = A(a.from, a.from + .35, b.fbm(d * a.patches, m * a.patches, g * a.patches, 3)),
                j = b.ridged(d * a.scale + 11, m * a.scale, g * a.scale, 3),
                O = A(-.3, .4, b.fbm(d * 1.7 + 47, m * 1.7, g * 1.7, 2)),
                S = 1 - A(.1, .4, G),
                tt = a.uplift * F * (.25 + 1.5 * O) * (.2 + j) * S,
                it = A(r.from, r.from + .04, pt) * (1 - A(r.reach * .6, r.reach, pt)) * A(-.1, .2, K.fbm(d * 3 + 5, m * 3, g * 3, 2)),
                nt = it > 0 ? Math.pow(.5 + .5 * Math.cos(pt * Math.PI * 2 / r.spacing + 2.5 * K.fbm(d * 9, m * 9, g * 9, 2)), 3) * A(-.35, .15, K.fbm(d * 18, m * 18 + 7, g * 18, 2)) : 0,
                ft = r.uplift * it * nt * S,
                Et = B + tt + ft + .35 * R + G * G * (.4 + 1.2 * z),
                Ft = Math.max(0, gt - .15 * rt + .3 * G) * 6 + G * 10 * z;
            return {
                landness: gt,
                uplift: Et,
                lie: Ft,
                ranges: G
            }
        }, Rt = (d, m, g, x) => {
            const Q = vt.fbm(d * i.patches, m * i.patches, g * i.patches, 3);
            return A(i.from, i.from + .2, Q + .25 * x)
        };
        let kt = 0;
        const jt = (d, m, g, x) => {
                const Q = A(.1, .35, y.fbm(m * 1.6, g * 1.6, x * 1.6, 3)) * A(o.tablelandFrom, o.tablelandFrom + 150, d);
                if (kt = Q, Q <= 0) return d;
                const $ = o.tablelandStep,
                    st = d + .3 * $ * y.fbm(m * 12, g * 12, x * 12, 3),
                    G = Math.floor(st / $),
                    rt = st / $ - G,
                    R = (G + A(.82, 1, rt)) * $;
                return d + (R - st) * Q
            },
            T = c.fill((d, m, g) => ht(d, m, g).landness),
            J = Float32Array.from(T).sort(),
            Y = J[Math.floor((1 - e.landFraction) * (J.length - 1))],
            ct = J[0],
            yt = new Float32Array(t.cells),
            Ht = new Uint8Array(t.cells),
            $t = Array.from({
                length: t.cells
            }, (d, m) => {
                const g = t.directions,
                    x = ht(g[m * 3], g[m * 3 + 1], g[m * 3 + 2]);
                return Ht[m] = x.landness < Y ? 1 : 0, x
            }),
            Z = ps(t, Float32Array.from(Ht, d => d ? -1 : 1), i.reach + 8),
            qt = t.fill((d, m, g, x) => Rt(d, m, g, $t[x].ranges)),
            q = s.fork("jitter"),
            At = t.fill((d, m, g, x) => {
                const Q = $t[x],
                    $ = Z[x],
                    st = qt[x] * A(-1, i.steepness, $) * (1 - A(i.reach * .45, i.reach, $));
                return yt[x] = (Q.uplift + i.uplift * st) * (.7 + .6 * q.next()), Q.lie + i.lie * st + q.next() * .5
            }),
            X = bs(t, Ht, yt, At, o.erosionPasses, () => q.next(), n),
            W = X.filter((d, m) => !Ht[m]).sort(),
            mt = W[W.length - 1];
        for (let d = 0; d < t.cells; d++) {
            const m = X[d] / mt;
            X[d] = o.mountainHeight * Math.pow(m, 1.7) + o.rangeHeight * Math.pow(A(.25, .9, m), 1.5)
        }
        const dt = 2 * 2 / t.size,
            Mt = new Float32Array(c.cells),
            Ct = new Float32Array(c.cells),
            {
                karst: L,
                inselbergs: N
            } = o,
            U = e.radius / L.spacing,
            E = e.radius / N.spacing,
            C = ({
                count: d,
                apart: m,
                inland: g,
                width: x,
                height: Q
            }, $, st = () => !0) => {
                const G = [];
                for (let rt = 0; rt < d * 40 && G.length < d; rt++) {
                    const R = $.range(-1, 1),
                        pt = $.range(0, Math.PI * 2),
                        gt = Math.sqrt(1 - R * R),
                        z = gt * Math.cos(pt),
                        B = gt * Math.sin(pt),
                        F = $.range(x[0], x[1]),
                        j = $.range(Q[0], Q[1]);
                    !G.every(S => Math.acos(Math.min(1, z * S.x + B * S.y + R * S.z)) * e.radius > m) || ht(z, B, R).landness - Y < g || st(z, B, R) && G.push({
                        x: z,
                        y: B,
                        z: R,
                        width: F,
                        rise: j,
                        reach: Math.cos(F / e.radius)
                    })
                }
                return G
            },
            bt = C(w, s.fork("volcanoes")),
            Wt = C(u, s.fork("mesas"), (d, m, g) => b.fbm(d * 4 + 23, m * 4, g * 4, 2) > 0 && t.sample(X, d, m, g) < u.below).map(d => ({
                ...d,
                base: t.sample(X, d.x, d.y, d.z)
            }));
        return n(`${bt.length} volcanoes, ${Wt.length} mesas`), {
            height: c.fill((d, m, g, x) => {
                const Q = T[x];
                if (Q < Y) {
                    const F = (Y - Q) / (Y - ct),
                        j = 1 - i.shelf * t.sample(qt, d, m, g);
                    return -3 - 30 * A(0, .06 * j, F) - o.seaDepth * A(.04 * j, .5 * j, F)
                }
                const $ = d + dt * l.fbm(d * 30, m * 30, g * 30, 3),
                    st = m + dt * l.fbm(d * 30 + 41, m * 30, g * 30, 3),
                    G = g + dt * l.fbm(d * 30, m * 30 + 17, g * 30, 3),
                    rt = Math.hypot($, st, G);
                let R = 1.5 + t.sample(X, $ / rt, st / rt, G / rt);
                const pt = .25 + A(50, 800, R);
                R += 25 * pt * h.fbm(d * 60, m * 60, g * 60, 4);
                const gt = 1 - A(60, 200, R);
                if (gt > 0) {
                    const F = A(0, .05, Q - Y),
                        j = A(-.35, .6, b.fbm(d * f.scale + 3, m * f.scale, g * f.scale, 3)),
                        O = A(-.3, .3, b.fbm(d * 3 + 71, m * 3, g * 3, 2));
                    R += f.height * gt * F * (.3 + .7 * O) * j
                }
                const z = A(o.crags.from * .5, o.crags.from + 400, R);
                if (z > 0) {
                    const F = A(-.15, .35, I.fbm(d * 5, m * 5, g * 5, 3)),
                        j = P.ridged(d * o.crags.scale, m * o.crags.scale, g * o.crags.scale, 3);
                    R += o.crags.height * z * (.3 + .7 * F) * (j - .35);
                    const O = A(.05, .3, P.fbm(d * 45 + 7, m * 45, g * 45, 3) + .25 * (F - .5));
                    Mt[x] = z * F * O, Ct[x] = .8 * A(1800, 2400, R)
                }
                R = jt(R, d, m, g), Mt[x] = Math.max(Mt[x], kt);
                const B = A(L.threshold, L.threshold + .04, et.fbm(d * 3, m * 3, g * 3, 3)) * (1 - A(300, 380, R)) * A(4, 10, R);
                if (B > 0) {
                    const F = d * U,
                        j = m * U,
                        O = g * U,
                        S = _.nearest(F, j, O, .2);
                    if (S.a < .92) {
                        const tt = .24 + .2 * S.b,
                            nt = (S.distance + .14 * et.fbm(F * 1.3, j * 1.3, O * 1.3, 2) + .04 * et.fbm(F * 5, j * 5, O * 5, 2)) / tt,
                            ft = Math.abs((S.x - F) * d + (S.y - j) * m + (S.z - O) * g),
                            Et = (L.height[0] + (L.height[1] - L.height[0]) * S.c * S.c) * (.25 + .75 * (1 - A(.25, .8, ft / tt))),
                            Ft = (1 - A(.7, 1, nt)) * (1 - .15 * nt * nt);
                        R += Et * (.35 + .65 * B) * B * Ft;
                        const Lt = A(.25, .35, S.a / .92);
                        Mt[x] = Math.max(Mt[x], Lt * A(.6, .95, B) * (1 - A(.9, 1.3, nt)))
                    }
                }
                if (R < 300 && B < .05) {
                    const F = d * E,
                        j = m * E,
                        O = g * E,
                        S = H.nearest(F, j, O, .25);
                    if (S.a < N.chance) {
                        const it = (N.width[0] + (N.width[1] - N.width[0]) * S.b) / 2 / N.spacing,
                            ft = (S.distance + .25 * it * v.fbm(F * 6, j * 6, O * 6, 2)) / it;
                        if (ft < 1.3) {
                            const Et = N.height[0] + (N.height[1] - N.height[0]) * S.c;
                            R += Et * Math.pow(Math.max(0, 1 - ft * ft), .6), Mt[x] = Math.max(Mt[x], 1 - A(.95, 1.15, ft));
                            const Ft = v.fbm(F * 25, j * 25, O * 25, 3);
                            Ct[x] = Math.max(Ct[x], (1 - A(.45, .9, ft)) * A(-.15, .2, Ft))
                        }
                    }
                }
                if (B < .05)
                    for (const F of Wt) {
                        const j = d * F.x + m * F.y + g * F.z;
                        if (j < F.reach) continue;
                        const O = Math.acos(Math.min(1, j)) * e.radius / (F.width / 2) + .55 * V.fbm(d * 14, m * 14, g * 14, 3) + .12 * V.fbm(d * 80, m * 80, g * 80, 2);
                        if (O >= 1.35) continue;
                        const S = 1 - A(.66, .74, O),
                            tt = 1 - A(.9, .98, O),
                            it = 1 - A(.9, 1.35, O),
                            nt = F.base + F.rise * (.45 * S + .37 * tt + .18 * it) + 3 * S * h.fbm(d * 60, m * 60, g * 60, 2);
                        nt > R && (R = nt), Mt[x] = Math.max(Mt[x], 1 - A(1, 1.12, O))
                    }
                for (const F of bt) {
                    const j = d * F.x + m * F.y + g * F.z;
                    if (j < F.reach) continue;
                    const O = ot.fbm(d * 90, m * 90, g * 90, 2),
                        S = Math.acos(Math.min(1, j)) * e.radius / (F.width / 2) + .05 * O;
                    if (S >= 1) continue;
                    const tt = w.crater,
                        it = Math.pow(1 - A(tt, 1, S), 2.2),
                        nt = 1 + .22 * (1 - S) * ot.ridged(d * 160, m * 160, g * 160, 3),
                        ft = S < tt ? .6 + .4 * A(0, tt, S) : it;
                    R += F.rise * ft * nt, Mt[x] = Math.max(Mt[x], 1 - A(.3, .55, S)), Ct[x] = Math.max(Ct[x], .5 * (1 - A(tt, tt * 2.2, S)))
                }
                return Math.max(R, .5)
            }),
            hard: Mt,
            bare: Ct,
            landforms: {
                volcanoes: bt,
                mesas: Wt
            },
            margin: qt
        }
    }
    const _t = {
        seed: 1337,
        faceAcres: 434,
        radius: us(434),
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
    class Qt {
        constructor(t) {
            wt(this, "state");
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
            for (let s = 0; s < t.length; s++) e = Math.imul(e ^ t.charCodeAt(s), 16777619);
            return new Qt(e >>> 0)
        }
    }
    const lt = c => {
        const t = parseInt(c.slice(1), 16);
        return [(t >> 16) / 255, (t >> 8 & 255) / 255, (t & 255) / 255]
    };

    function Nt(c) {
        const t = c.map(([e, s]) => [e, lt(s)]);
        return (e, s) => {
            if (e <= t[0][0]) return Vt(s, t[0][1]);
            for (let n = 1; n < t.length; n++)
                if (e <= t[n][0]) {
                    const [o, a] = t[n - 1], [r, f] = t[n], u = (e - o) / (r - o);
                    return s[0] = a[0] + (f[0] - a[0]) * u, s[1] = a[1] + (f[1] - a[1]) * u, s[2] = a[2] + (f[2] - a[2]) * u, s
                } return Vt(s, t[t.length - 1][1])
        }
    }
    const Vt = (c, t) => (c[0] = t[0], c[1] = t[1], c[2] = t[2], c),
        ut = (c, t, e) => {
            const s = Math.max(0, Math.min(1, e));
            c[0] += (t[0] - c[0]) * s, c[1] += (t[1] - c[1]) * s, c[2] += (t[2] - c[2]) * s
        },
        D = (c, t, e) => {
            const s = Math.max(0, Math.min(1, (e - c) / (t - c)));
            return s * s * (3 - 2 * s)
        },
        rs = lt("#eef2f5"),
        As = lt("#3f86b8"),
        ys = lt("#6d655d");

    function Fs(c) {
        switch (c) {
            case "temperate":
            case "tropical": {
                const t = c === "tropical",
                    e = Nt(t ? [
                        [0, "#0c2c4c"],
                        [.55, "#14567a"],
                        [.85, "#2a9aa8"],
                        [1, "#7fdcc8"]
                    ] : [
                        [0, "#0b2240"],
                        [.6, "#16466e"],
                        [.9, "#2f7d96"],
                        [1, "#6fb6b0"]
                    ]),
                    s = Nt(t ? [
                        [0, "#4f9a44"],
                        [.25, "#2f7a38"],
                        [.5, "#5f8a3e"],
                        [.75, "#7c6a52"],
                        [1, "#8f8478"]
                    ] : [
                        [0, "#4a8a42"],
                        [.2, "#3d7436"],
                        [.42, "#7d8a4c"],
                        [.62, "#8a7656"],
                        [.82, "#7b7068"],
                        [1, "#a9a39c"]
                    ]),
                    n = lt(t ? "#b9a66a" : "#c2a76c"),
                    o = lt(t ? "#e8dcb0" : "#d6c89c");
                return (a, r) => {
                    if (a.h < 0) return e(1 + a.h / 433, r), 0;
                    s(a.up + a.fine * .03, r), ut(r, o, D(14, 3, a.h + a.fine * 4));
                    const f = D(.15, .35, a.lat) * (1 - D(.42, .6, a.lat)) * D(-.1, .5, a.broad);
                    a.up < .6 && ut(r, n, f * (t ? .5 : .8)), ut(r, ys, D(.05, .2, a.slope) * .7), ut(r, As, a.river * (1 - D(.4, .7, a.up)));
                    const u = (t ? .82 : .7) - a.lat * a.lat * .75;
                    return ut(r, rs, D(u, u + .08, a.up + a.fine * .05)), ut(r, rs, D(.86, .92, a.lat + a.fine * .02)), 0
                }
            }
            case "desert": {
                const t = Nt([
                        [0, "#c27a4a"],
                        [.25, "#b0603a"],
                        [.5, "#c98d58"],
                        [.75, "#8a4a30"],
                        [1, "#5d3426"]
                    ]),
                    e = Nt([
                        [0, "#9a7a62"],
                        [.7, "#d6bf9e"],
                        [1, "#eadbc2"]
                    ]),
                    s = lt("#4a2a20"),
                    n = lt("#f1e4dc");
                return (o, a) => (o.h < 0 ? e(1 + o.h / 433, a) : t(o.up + o.fine * .06, a), ut(a, s, o.hard * .4 + D(.08, .25, o.slope) * .5), ut(a, lt("#d9a066"), D(.2, .7, o.broad) * .25), ut(a, n, D(.88, .94, o.lat + o.fine * .03)), 0)
            }
            case "ice": {
                const t = Nt([
                        [0, "#c9d6e2"],
                        [.3, "#e3ebf2"],
                        [.7, "#f4f7fa"],
                        [1, "#ffffff"]
                    ]),
                    e = lt("#5c6672"),
                    s = lt("#8fb2d6");
                return (n, o) => n.h < 0 ? (Vt(o, lt("#9fb8d0")), 0) : (t(n.up, o), ut(o, s, D(.2, -.4, n.fine) * .35), ut(o, e, D(.05, .16, n.slope) * .85), 0)
            }
            case "lava": {
                const t = Nt([
                        [0, "#231a17"],
                        [.4, "#2f2622"],
                        [.75, "#463c37"],
                        [1, "#6a615b"]
                    ]),
                    e = lt("#8d837c");
                return (s, n) => {
                    if (s.h < 0) return Vt(n, lt("#3a120a")), 1;
                    t(s.up + s.fine * .05, n), ut(n, e, D(.75, .95, s.up) * .6);
                    const o = 1 - D(0, .012, s.up),
                        a = D(.965, .995, 1 - Math.abs(s.broad + s.fine * .04)) * .8;
                    return Math.max(o * .6, a * (1 - D(.25, .5, s.up)))
                }
            }
            case "barren": {
                const t = Nt([
                        [0, "#7e7a75"],
                        [.5, "#a39e98"],
                        [1, "#cbc6c0"]
                    ]),
                    e = Nt([
                        [0, "#3e3c3a"],
                        [1, "#615e5a"]
                    ]);
                return (s, n) => (s.h < 0 ? e(1 + s.h / 433, n) : t(s.up + s.fine * .08, n), ut(n, lt("#d8d4ce"), D(.6, 1, s.fine) * .3), 0)
            }
        }
    }
    const Yt = c => c <= .04045 ? c / 12.92 : Math.pow((c + .055) / 1.055, 2.4);

    function is(c, t, e) {
        const s = new at(new Qt(e));
        return (n, o, a) => s.fbm(n * c, o * c, a * c, t)
    }

    function xs(c, t = () => {}) {
        const e = performance.now(),
            s = {
                ..._t,
                seed: c.seed,
                faceSize: c.faceSize,
                hydrologySize: c.hydrologySize,
                landFraction: c.landFraction,
                terrain: {
                    ..._t.terrain,
                    plates: c.plates ?? _t.terrain.plates,
                    mountainHeight: c.mountainHeight ?? _t.terrain.mountainHeight,
                    rangeHeight: (c.mountainHeight ?? _t.terrain.mountainHeight) * (1700 / 1450),
                    erosionPasses: c.erosionPasses ?? _t.terrain.erosionPasses,
                    seaScale: 1.3
                }
            },
            n = new ns(s.faceSize, s.radius),
            o = new ns(s.hydrologySize, s.radius),
            {
                height: a,
                hard: r,
                bare: f
            } = ks(n, o, s, new Qt(s.seed).fork("terrain"), t);
        t("terrain");
        let u = 0,
            w = 0,
            i = 0;
        for (const q of a) q >= 0 && i++, q > u && (u = q), q < w && (w = q);
        const M = c.kind === "temperate" || c.kind === "tropical";
        let l = null;
        if (M) {
            const {
                area: q
            } = as(n, a);
            l = Float32Array.from(q, At => Math.log(At)), t("drainage")
        }
        const p = is(14, 4, c.seed ^ 81),
            h = is(2.2, 3, c.seed ^ 2826),
            k = Fs(c.kind),
            y = Math.max(800, u),
            I = Math.log(1500),
            P = q => q >= 0 ? 1 + c.relief * Math.pow(q / y, .9) : 1 - c.relief * .5 * Math.pow(Math.min(1, -q / 433), .7) - .002,
            et = (q, At, X) => P(n.sample(a, q, At, X)),
            _ = c.meshSize ?? c.faceSize,
            H = _ + 1,
            v = 6 * H * H,
            b = new Float32Array(v * 3),
            K = new Float32Array(v * 3),
            V = new Float32Array(v * 3),
            ot = new Float32Array(v),
            vt = new Uint32Array(6 * _ * _ * 6),
            Pt = [],
            It = !!c.trees && (c.kind === "temperate" || c.kind === "tropical"),
            ht = new Qt(c.seed ^ 32485),
            Rt = Math.PI / 2 / _,
            kt = [0, 0, 0],
            jt = [0, 0, 0],
            T = {
                h: 0,
                up: 0,
                lat: 0,
                slope: 0,
                fine: 0,
                broad: 0,
                river: 0,
                hard: 0,
                bare: 0
            },
            J = .8 / _,
            Y = [0, 0, 0],
            ct = [0, 0, 0],
            yt = (q, At, X, W) => {
                const mt = Math.hypot(q, At, X),
                    dt = et(q / mt, At / mt, X / mt) / mt;
                W[0] = q * dt, W[1] = At * dt, W[2] = X * dt
            },
            Ht = new Float32Array(v * 3),
            $t = new Float32Array(v);
        let Z = 0,
            qt = 0;
        for (let q = 0; q < 6; q++) {
            const At = Z;
            for (let L = 0, N = At; L <= _; L++) {
                const U = L / _ * 2 - 1;
                for (let E = 0; E <= _; E++, N++) {
                    Dt(q, E / _ * 2 - 1, U, kt), Ht.set(kt, N * 3);
                    const C = n.sample(a, kt[0], kt[1], kt[2]);
                    $t[N] = C;
                    const bt = P(C);
                    b[N * 3] = kt[0] * bt, b[N * 3 + 1] = kt[1] * bt, b[N * 3 + 2] = kt[2] * bt
                }
            }
            for (let L = 0; L <= _; L++)
                for (let N = 0; N <= _; N++, Z++) {
                    const U = Ht[Z * 3],
                        E = Ht[Z * 3 + 1],
                        C = Ht[Z * 3 + 2],
                        bt = Math.abs(E) < .9 ? 0 : 1,
                        Wt = Math.abs(E) < .9 ? 1 : 0;
                    let Ot = Wt * C,
                        d = -bt * C,
                        m = bt * E - Wt * U;
                    const g = Math.hypot(Ot, d, m);
                    Ot /= g, d /= g, m /= g;
                    const x = E * m - C * d,
                        Q = C * Ot - U * m,
                        $ = U * d - E * Ot;
                    let st, G, rt, R, pt, gt;
                    if (N === 0 || L === 0 || N === _ || L === _) yt(U + Ot * J, E + d * J, C + m * J, Y), yt(U - Ot * J, E - d * J, C - m * J, ct), st = Y[0] - ct[0], G = Y[1] - ct[1], rt = Y[2] - ct[2], yt(U + x * J, E + Q * J, C + $ * J, Y), yt(U - x * J, E - Q * J, C - $ * J, ct), R = Y[0] - ct[0], pt = Y[1] - ct[1], gt = Y[2] - ct[2];
                    else {
                        const S = (Z - 1) * 3,
                            tt = (Z + 1) * 3,
                            it = (Z - H) * 3,
                            nt = (Z + H) * 3;
                        st = b[tt] - b[S], G = b[tt + 1] - b[S + 1], rt = b[tt + 2] - b[S + 2], R = b[nt] - b[it], pt = b[nt + 1] - b[it + 1], gt = b[nt + 2] - b[it + 2]
                    }
                    let z = G * gt - rt * pt,
                        B = rt * R - st * gt,
                        F = st * pt - G * R;
                    z * U + B * E + F * C < 0 && (z = -z, B = -B, F = -F);
                    const j = Math.hypot(z, B, F);
                    z /= j, B /= j, F /= j, K[Z * 3] = z, K[Z * 3 + 1] = B, K[Z * 3 + 2] = F;
                    const O = $t[Z];
                    if (T.h = O, T.up = Math.max(0, O) / y, T.lat = Math.abs(E), T.slope = 1 - (z * U + B * E + F * C), T.fine = p(U, E, C), T.broad = h(U, E, C), T.hard = n.sample(r, U, E, C), T.bare = n.sample(f, U, E, C), T.river = l ? D(0, 1, (n.sample(l, U, E, C) - I) / 3) : 0, ot[Z] = k(T, jt), It && O > 4) {
                        const S = (c.kind === "tropical" ? .72 : .6) - T.lat * T.lat * .75,
                            tt = D(.15, .35, T.lat) * (1 - D(.42, .6, T.lat)) * D(-.1, .5, T.broad),
                            it = (1 - D(S - .15, S, T.up)) * (1 - D(.06, .14, T.slope)) * (1 - tt) * (1 - D(.7, .8, T.lat)) * D(-.35, .1, T.broad * .6 + T.fine * .6) * (1 - T.river * .8);
                        let nt = Math.floor(it * c.trees + ht.next());
                        for (; nt-- > 0;) {
                            const ft = (ht.next() - .5) * Rt * 1.1,
                                Et = (ht.next() - .5) * Rt * 1.1;
                            let Ft = U + Ot * ft + x * Et,
                                Lt = E + d * ft + Q * Et,
                                Gt = C + m * ft + $ * Et;
                            const Zt = Math.hypot(Ft, Lt, Gt);
                            if (Ft /= Zt, Lt /= Zt, Gt /= Zt, n.sample(a, Ft, Lt, Gt) < 2) continue;
                            const zt = et(Ft, Lt, Gt),
                                Ss = T.up > S - .3 || T.lat > .55 || ht.next() < .12 ? 1 : 0;
                            Pt.push(Ft * zt, Lt * zt, Gt * zt, .7 + ht.next() * .6, Ss, ht.next())
                        }
                    }
                    V[Z * 3] = Yt(jt[0]), V[Z * 3 + 1] = Yt(jt[1]), V[Z * 3 + 2] = Yt(jt[2])
                }
            const X = (L, N) => At + N * H + L,
                W = X(0, 0) * 3,
                mt = X(1, 0) * 3,
                dt = X(0, 1) * 3,
                Ct = ((b[mt + 1] - b[W + 1]) * (b[dt + 2] - b[W + 2]) - (b[mt + 2] - b[W + 2]) * (b[dt + 1] - b[W + 1])) * b[W] + ((b[mt + 2] - b[W + 2]) * (b[dt] - b[W]) - (b[mt] - b[W]) * (b[dt + 2] - b[W + 2])) * b[W + 1] + ((b[mt] - b[W]) * (b[dt + 1] - b[W + 1]) - (b[mt + 1] - b[W + 1]) * (b[dt] - b[W])) * b[W + 2] < 0;
            for (let L = 0; L < _; L++)
                for (let N = 0; N < _; N++) {
                    const U = X(N, L),
                        E = X(N + 1, L),
                        C = X(N, L + 1),
                        bt = X(N + 1, L + 1);
                    Ct ? vt.set([U, C, E, E, C, bt], qt) : vt.set([U, E, C, E, bt, C], qt), qt += 6
                }
        }
        return t("mesh"), {
            positions: b,
            normals: K,
            colours: V,
            glow: ot,
            index: vt,
            trees: Float32Array.from(Pt),
            stats: {
                land: i / a.length,
                highest: u,
                deepest: w,
                ms: performance.now() - e
            }
        }
    }
    self.onmessage = c => {
        const {
            id: t,
            spec: e
        } = c.data, s = xs(e), n = {
            id: t,
            data: s
        };
        self.postMessage(n, [s.positions.buffer, s.normals.buffer, s.colours.buffer, s.glow.buffer, s.index.buffer, s.trees.buffer])
    }
})();