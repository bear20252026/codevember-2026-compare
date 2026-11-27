var cn = Object.defineProperty;
var rn = (Y, W, ot) => W in Y ? cn(Y, W, {
    enumerable: !0,
    configurable: !0,
    writable: !0,
    value: ot
}) : Y[W] = ot;
var nt = (Y, W, ot) => rn(Y, typeof W != "symbol" ? W + "" : W, ot);
(function() {
    "use strict";
    const Y = {
            manifest: "world.json",
            height: "height.u16",
            cover: "cover.rgba",
            water: "water.rgba16"
        },
        W = {
            lakeDistance: [-16, 16],
            across: [-8, 8],
            width: [0, 4]
        };

    function ot(o, [n, s]) {
        return n + o / 65535 * (s - n)
    }
    const Pt = [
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
        qt = 63.6;

    function Ct(o) {
        const n = Math.cos(o);
        return n / Math.sqrt(1 + n * n)
    }

    function Ot(o) {
        const n = Math.PI / 12 * o;
        return n + Math.atan2(Math.sin(n), Math.SQRT2 - Math.cos(n))
    }

    function _t(o) {
        return 12 / Math.PI * (o - Math.asin(Math.sin(o) / Math.SQRT2))
    }

    function Rt(o, n, s, t = [0, 0, 0]) {
        const [e, a, d] = Pt[o], u = Math.abs(n) >= Math.abs(s), h = Math.abs(u ? n : s);
        if (h < 1e-12) return t[0] = e[0], t[1] = e[1], t[2] = e[2], t;
        const F = u ? a : d,
            b = u ? d : a,
            A = (u ? n : s) < 0 ? -1 : 1,
            M = Ot((u ? s : n) / h),
            w = 1 - h * h * (1 - Ct(M)),
            L = Math.sqrt(Math.max(0, 1 - w * w)),
            S = Math.cos(M) * A,
            T = Math.sin(M);
        for (let k = 0; k < 3; k++) t[k] = e[k] * w + (F[k] * S + b[k] * T) * L;
        return t
    }

    function Bt(o, n, s, t) {
        const [e, a, d] = Pt[o], u = Math.hypot(n, s, t), h = (n * e[0] + s * e[1] + t * e[2]) / u, F = (n * a[0] + s * a[1] + t * a[2]) / u, b = (n * d[0] + s * d[1] + t * d[2]) / u;
        if (Math.abs(F) < 1e-12 && Math.abs(b) < 1e-12) return [0, 0];
        const A = Math.abs(F) >= Math.abs(b),
            M = A ? F : b,
            L = Math.atan2(A ? b : F, Math.abs(M)),
            S = Math.sqrt((1 - h) / (1 - Ct(L))),
            T = _t(L),
            k = M < 0 ? -S : S;
        return A ? [k, T * S] : [T * S, k]
    }

    function Vt(o, n, s) {
        const t = Math.abs(o),
            e = Math.abs(n),
            a = Math.abs(s);
        return t >= e && t >= a ? o > 0 ? 0 : 1 : e >= a ? n > 0 ? 2 : 3 : s > 0 ? 4 : 5
    }

    function $t(o) {
        return o / Math.sqrt(2 * Math.PI / 3)
    }
    async function Ht(o, n) {
        const s = await (await fetch(`${o}/planet.json`, {
                cache: "no-cache"
            })).json(),
            t = `${o}/${s.faces[n]}`,
            e = async w => {
                const L = await fetch(`${t}/${w}`, {
                    cache: "no-cache"
                });
                if (!L.ok || !L.body) throw new Error(`No planet at ${o}: run "pnpm planet".`);
                const S = L.body.pipeThrough(new DecompressionStream("deflate"));
                return new Uint8Array(await new Response(S).arrayBuffer())
            }, d = await (await fetch(`${t}/${Y.manifest}`, {
                cache: "no-cache"
            })).json(), [u, h, F] = await Promise.all([e(Y.height), e(Y.cover), e(Y.water)]), b = new Uint16Array(u.buffer, u.byteOffset, u.byteLength / 2), A = new Float32Array(b.length), M = d.heightMax - d.heightMin;
        for (let w = 0; w < b.length; w++) A[w] = d.heightMin + b[w] / 65535 * M;
        return {
            manifest: d,
            faceSize: s.faceSize,
            apron: s.apron,
            height: A,
            cover: h,
            water: new Uint16Array(F.buffer, F.byteOffset, F.byteLength / 2)
        }
    }
    const E = o => {
        const n = parseInt(o.slice(1), 16),
            s = t => {
                const e = t / 255;
                return e <= .04045 ? e / 12.92 : Math.pow((e + .055) / 1.055, 2.4)
            };
        return [s(n >> 16), s(n >> 8 & 255), s(n & 255)]
    };
    E("#5c9a3c"), E("#3f7a2e"), E("#5b4330"), E("#3d2c22"), E("#8a8a84"), E("#cdbb8a"), E("#ffe7c2"), E("#4a3524"), E("#2f6a26"), E("#3b7d2c"), E("#255a22"), E("#4a8a34"), E("#6aa944"), E("#3d6f7d"), E("#4b3a2b"), E("#3b2c21"), E("#2c2119"), E("#5a3f2c"), E("#6b665f"), E("#4a4640");
    const Qt = o => $t(o),
        vt = 128,
        D = {
            Sea: 0,
            Lake: 1,
            River: 2,
            Sand: 3,
            Grass: 4,
            Forest: 5,
            Rock: 6
        },
        f = {
            Air: 0,
            Grass: 1,
            Forest: 2,
            Soil: 3,
            SoilDeep: 4,
            Rock: 5,
            RockDeep: 6,
            Sand: 7,
            Trunk: 8,
            Leaf0: 9,
            Leaf1: 10,
            Leaf2: 11,
            Leaf3: 12,
            LeafTop: 13,
            River: 14,
            Lake: 15,
            Sea: 16,
            Cloud: 24,
            CloudBase: 25
        },
        gt = 8,
        Wt = o => o >= f.River && o < f.Sea + gt,
        Kt = o => o >= f.Leaf0 && o <= f.LeafTop,
        C = o => {
            const n = parseInt(o.slice(1), 16);
            return [n >> 16, n >> 8 & 255, n & 255]
        },
        Jt = (o, n, s) => {
            const t = C(o),
                e = C(n);
            return t.map((a, d) => Math.round(a + (e[d] - a) * s))
        },
        z = [];
    z[f.Air] = [0, 0, 0], z[f.Grass] = C("#6aa444"), z[f.Forest] = C("#3f7a2e"), z[f.Soil] = C("#6b4e36"), z[f.SoilDeep] = C("#4a3526"), z[f.Rock] = C("#8d8b84"), z[f.RockDeep] = C("#6f6c66"), z[f.Sand] = C("#dcc98f"), z[f.Trunk] = C("#5a3f2a"), z[f.Leaf0] = C("#2f6a26"), z[f.Leaf1] = C("#3b7d2c"), z[f.Leaf2] = C("#255a22"), z[f.Leaf3] = C("#4a8a34"), z[f.LeafTop] = C("#6aa944"), z[f.River] = C("#4fc3d6"), z[f.Lake] = C("#3a9bb4");
    for (let o = 0; o < gt; o++) z[f.Sea + o] = Jt("#3cb8c4", "#163f7c", Math.pow(o / (gt - 1), .8));
    z[f.Cloud] = C("#f6f8fb"), z[f.CloudBase] = C("#d9dee8");

    function yt(o, n, s, t) {
        let e = o * 374761393 + n * 668265263 + s * 2147483647 + t | 0;
        return e = Math.imul(e ^ e >>> 13, 1274126177), e ^= e >>> 16, (e >>> 0) / 4294967296
    }

    function Gt(o, n, s, t) {
        const e = Math.floor(o),
            a = Math.floor(n),
            d = Math.floor(s),
            u = o - e,
            h = n - a,
            F = s - d,
            b = u * u * (3 - 2 * u),
            A = h * h * (3 - 2 * h),
            M = F * F * (3 - 2 * F),
            w = (S, T, k) => yt(e + S, a + T, d + k, t),
            L = (S, T, k) => S + (T - S) * k;
        return L(L(L(w(0, 0, 0), w(1, 0, 0), b), L(w(0, 1, 0), w(1, 1, 0), b), A), L(L(w(0, 0, 1), w(1, 0, 1), b), L(w(0, 1, 1), w(1, 1, 1), b), A), M)
    }
    class Ut {
        constructor(n, s, t, e, a) {
            nt(this, "n");
            nt(this, "low");
            nt(this, "high");
            nt(this, "layers");
            nt(this, "faces");
            nt(this, "under");
            nt(this, "across");
            this.n = n, this.low = s, this.high = t, this.layers = t - s, this.under = e, this.across = a, this.faces = [0, 1, 2, 3, 4, 5].map(() => new Uint8Array(n * n * this.layers))
        }
        column(n, s, t) {
            const e = this.n;
            return s >= 0 && t >= 0 && s < e && t < e ? (n * e + t) * e + s : s < -1 || t < -1 || s > e || t > e ? -1 : this.across[n][(t + 1) * (e + 2) + s + 1]
        }
        get(n, s, t, e) {
            if (e < this.low) return this.under;
            if (e >= this.high) return 0;
            const a = this.n;
            if (s >= 0 && t >= 0 && s < a && t < a) return this.faces[n][((e - this.low) * a + t) * a + s];
            const d = this.column(n, s, t);
            if (d < 0) return 0;
            const u = a * a,
                h = Math.floor(d / u);
            return this.faces[h][(e - this.low) * u + (d - h * u)]
        }
        set(n, s, t, e, a) {
            if (e < this.low || e >= this.high) return;
            const d = this.column(n, s, t);
            if (d < 0) return;
            const u = this.n * this.n,
                h = Math.floor(d / u);
            this.faces[h][(e - this.low) * u + (d - h * u)] = a
        }
    }

    function Xt(o, n) {
        const s = performance.now(),
            t = n.columns,
            e = n.seed,
            a = o[0],
            d = a.faceSize / t;
        if (!Number.isInteger(d)) throw new Error(`${a.faceSize} cells don't divide into ${t} columns.`);
        const u = Qt(t),
            h = a.manifest.rasterSize,
            F = a.manifest.worldSize / h,
            A = $t(a.faceSize * F) * qt / u,
            M = t * t,
            w = new Float32Array(6 * M),
            L = new Float32Array(6 * M),
            S = new Float32Array(6 * M),
            T = new Uint8Array(6 * M),
            k = new Uint8Array(6 * M),
            et = new Uint8Array(6 * M),
            ut = new Float32Array(6 * M),
            N = new Float32Array(6 * M),
            U = d * d;
        for (let c = 0; c < 6; c++) {
            const l = o[c];
            for (let i = 0; i < t; i++)
                for (let r = 0; r < t; r++) {
                    let m = 0,
                        y = 0,
                        p = 0,
                        P = 0,
                        $ = 0,
                        R = 0;
                    for (let v = 0; v < d; v++)
                        for (let x = 0; x < d; x++) {
                            const G = (l.apron + i * d + v) * h + l.apron + r * d + x;
                            m += l.height[G], y += l.cover[G * 4], p += l.cover[G * 4 + 2], P += l.cover[G * 4 + 3], ot(l.water[G * 4], W.lakeDistance) < 0 && $++;
                            const J = ot(l.water[G * 4 + 2], W.width),
                                bt = ot(l.water[G * 4 + 1], W.across);
                            J > .5 && Math.abs(bt) < Math.max(J / 2, F * .75) && R++
                        }
                    const g = (c * t + i) * t + r;
                    m /= U, L[g] = m, S[g] = y / U / 255, N[g] = p / U / 255, ut[g] = P / U / 255, k[g] = $ * 2 >= U ? 1 : 0, et[g] = R >= d ? 1 : 0, w[g] = m / A * (m < 0 ? n.exaggeration * .6 : n.exaggeration)
                }
        }
        let j = -1 / 0;
        for (let c = 0; c < 6 * M; c++) j = Math.max(j, w[c]);
        const st = new Int32Array(6 * M);
        let O = 1 / 0,
            q = -1 / 0;
        for (let c = 0; c < 6; c++)
            for (let l = 0; l < t; l++)
                for (let i = 0; i < t; i++) {
                    const r = (c * t + l) * t + i,
                        m = w[r];
                    let y = 0;
                    for (const [$, R] of [
                            [1, 0],
                            [-1, 0],
                            [0, 1],
                            [0, -1]
                        ]) {
                        const g = i + $,
                            v = l + R;
                        g < 0 || v < 0 || g >= t || v >= t || (y = Math.max(y, Math.abs(m - w[(c * t + v) * t + g])))
                    }
                    let p;
                    k[r] && L[r] < 8 ? p = D.Sea : k[r] ? p = D.Lake : m < .5 && L[r] < 6 ? p = D.Sand : et[r] ? p = D.River : ut[r] > .4 || y > 2.2 || j > 12 && m > j * .8 ? p = D.Rock : N[r] > .5 ? p = D.Sand : S[r] > .45 ? p = D.Forest : p = D.Grass, T[r] = p;
                    const P = p === D.Sea ? Math.min(Math.round(m), -1) : Math.max(Math.round(m), 1);
                    st[r] = P, p === D.Sea && (w[r] = Math.min(m, 0)), O = Math.min(O, P), q = Math.max(q, P)
                }
        const B = [];
        for (let c = 0; c < 6; c++) {
            const l = new Int32Array((t + 2) * (t + 2)).fill(-1);
            for (let i = -1; i <= t; i++)
                for (let r = -1; r <= t; r++) {
                    if (r >= 0 && i >= 0 && r < t && i < t) continue;
                    const m = Rt(c, (r + .5) / t * 2 - 1, (i + .5) / t * 2 - 1),
                        y = Vt(m[0], m[1], m[2]),
                        [p, P] = Bt(y, m[0], m[1], m[2]),
                        $ = Math.max(0, Math.min(t - 1, Math.floor((p + 1) / 2 * t))),
                        R = Math.max(0, Math.min(t - 1, Math.floor((P + 1) / 2 * t)));
                    l[(i + 1) * (t + 2) + r + 1] = (y * t + R) * t + $
                }
            B.push(l)
        }
        const at = O - 3,
            At = q + 7,
            K = new Ut(t, at, At, f.SoilDeep, B);
        let dt = 0;
        for (let c = 0; c < 6; c++) {
            const l = K.faces[c];
            for (let i = 0; i < t; i++)
                for (let r = 0; r < t; r++) {
                    const m = (c * t + i) * t + r,
                        y = st[m],
                        p = T[m],
                        P = p === D.Lake ? f.Lake : p === D.River ? f.River : p === D.Rock ? f.Rock : p === D.Forest ? f.Forest : p === D.Grass ? f.Grass : f.Sand,
                        $ = Math.max(0, Math.min(gt - 1, Math.floor(-y / 9 * gt)));
                    for (let R = at; R < Math.max(y, 0); R++) {
                        let g;
                        if (R >= y) g = f.Sea + $;
                        else {
                            const v = y - 1 - R;
                            v === 0 ? g = P : p === D.Rock ? g = v < 4 ? f.Rock : f.RockDeep : p === D.Sand || p === D.Sea ? g = v < 3 ? f.Sand : f.SoilDeep : g = v < 4 ? f.Soil : f.SoilDeep
                        }
                        l[((R - at) * t + i) * t + r] = g, dt++
                    }
                }
        }
        let Mt = 0;
        const ct = (c, l, i, r, m) => {
            const y = K.get(c, l, i, r);
            (y === f.Air || Kt(y)) && K.set(c, l, i, r, m)
        };
        for (let c = 0; c < 6; c++)
            for (let l = 0; l < t; l++)
                for (let i = 0; i < t; i++) {
                    const r = (c * t + l) * t + i,
                        m = T[r];
                    if (m !== D.Forest && m !== D.Grass) continue;
                    const y = st[r];
                    if (K.get(c, i, l, y) !== f.Air) continue;
                    const p = (m === D.Forest ? S[r] : S[r] * .35) * n.trees,
                        P = c * 7919 + i;
                    if (yt(P, l, 1, e) > p * .34) continue;
                    const $ = yt(P, l, 3, e),
                        R = 1 + ($ > .7 ? 1 : 0),
                        g = f.Leaf0 + Math.floor(yt(P, l, 4, e) * 4);
                    for (let x = 0; x < R; x++) ct(c, i, l, y + x, f.Trunk);
                    const v = y + R;
                    if ($ > .5) {
                        for (let x = 0; x < 2; x++)
                            for (let G = -1; G <= 1; G++)
                                for (let J = -1; J <= 1; J++) x === 1 && J !== 0 && G !== 0 || ct(c, i + J, l + G, v + x, x === 1 ? f.LeafTop : g);
                        $ > .85 && ct(c, i, l, v + 2, f.LeafTop)
                    } else {
                        const x = $ > .2 ? 2 : 1;
                        for (let G = 0; G < x; G++)
                            for (const [J, bt] of [
                                    [0, 0],
                                    [1, 0],
                                    [0, 1],
                                    [1, 1]
                                ]) ct(c, i + J, l + bt, v + G, G === x - 1 ? f.LeafTop : g)
                    }
                    Mt++
                }
        const mt = new Float32Array(6 * M);
        for (let c = 0; c < 6; c++) {
            const l = K.faces[c];
            for (let i = 0; i < M; i++) {
                let r = K.layers - 1;
                for (; r > 0 && l[r * M + i] === f.Air;) r--;
                mt[c * M + i] = Math.max(0, at + r + 1)
            }
        }
        const it = Math.ceil(Math.min(q + 4, u * .085)),
            wt = 4,
            Lt = u + it,
            It = Lt + wt,
            V = new Ut(t, it, it + wt, f.Air, B);
        if (n.clouds > 0) {
            const c = 1 - n.clouds,
                l = u / 14;
            for (let i = 0; i < 6; i++) {
                const r = V.faces[i];
                for (let m = 0; m < t; m++)
                    for (let y = 0; y < t; y++) {
                        const p = Rt(i, (y + .5) / t * 2 - 1, (m + .5) / t * 2 - 1),
                            P = p[0] * l,
                            $ = p[1] * l,
                            R = p[2] * l,
                            g = Gt(P, $, R, e + 11) * .62 + Gt(P * 2.3, $ * 2.3, R * 2.3, e + 12) * .38;
                        if (g < c) continue;
                        const v = (g - c) / (1 - c) * wt * 2.4;
                        for (let x = 0; x < wt && x < v; x++) r[(x * t + m) * t + y] = x === 0 ? f.CloudBase : f.Cloud
                    }
            }
        }
        const _ = [];
        for (let c = 0; c < 6; c++) {
            const l = new Float64Array((t + 1) * (t + 1) * 3);
            for (let i = 0; i <= t; i++)
                for (let r = 0; r <= t; r++) {
                    const m = Rt(c, r / t * 2 - 1, i / t * 2 - 1);
                    l.set(m, (i * (t + 1) + r) * 3)
                }
            _.push(l)
        }
        const H = Nt(K, _, u, e),
            ft = n.clouds > 0 ? Nt(V, _, u, e + 5) : [],
            pt = [...H, ...ft].reduce((c, l) => c + l.index.length / 6, 0);
        let rt = 1 / 0;
        for (let c = 0; c < 6 * M; c++) rt = Math.min(rt, w[c]);
        return {
            ground: H,
            clouds: ft,
            map: {
                size: t,
                height: w,
                kind: T,
                top: mt
            },
            radius: u,
            highest: j,
            lowest: rt,
            cloudBase: Lt,
            cloudTop: It,
            stats: {
                voxels: dt,
                trees: Mt,
                quads: pt,
                metresPerVoxel: A,
                ms: performance.now() - s
            }
        }
    }
    const Yt = [
            [
                [1, 0, 0],
                [0, 1, 0],
                [0, 0, 1]
            ],
            [
                [-1, 0, 0],
                [0, 0, 1],
                [0, 1, 0]
            ],
            [
                [0, 1, 0],
                [0, 0, 1],
                [1, 0, 0]
            ],
            [
                [0, -1, 0],
                [1, 0, 0],
                [0, 0, 1]
            ],
            [
                [0, 0, 1],
                [1, 0, 0],
                [0, 1, 0]
            ],
            [
                [0, 0, -1],
                [0, 1, 0],
                [1, 0, 0]
            ]
        ],
        Zt = [.4, .62, .82, 1];
    class kt {
        constructor(n) {
            nt(this, "data");
            nt(this, "length", 0);
            this.make = n, this.data = n(4096)
        }
        room(n) {
            if (this.length + n <= this.data.length) return;
            let s = this.data.length * 2;
            for (; s < this.length + n;) s *= 2;
            const t = this.make(s);
            t.set(this.data.subarray(0, this.length)), this.data = t
        }
        done() {
            return this.data.slice(0, this.length)
        }
    }

    function Nt(o, n, s, t) {
        const e = [],
            a = o.n,
            d = Math.ceil(a / Math.ceil(a / 64)),
            u = [0, 0, 0, 0],
            h = [
                [0, 0, 0],
                [0, 0, 0],
                [0, 0, 0],
                [0, 0, 0]
            ],
            F = (b, A, M, w) => o.get(b, A, M, w) !== 0 ? 1 : 0;
        for (let b = 0; b < 6; b++) {
            const A = o.faces[b],
                M = n[b];
            for (let w = 0; w < a; w += d)
                for (let L = 0; L < a; L += d) {
                    const S = new kt(j => new Int16Array(j)),
                        T = new kt(j => new Int8Array(j)),
                        k = new kt(j => new Uint8Array(j)),
                        et = new kt(j => new Uint32Array(j));
                    let ut = 0;
                    const N = [1 / 0, 1 / 0, 1 / 0],
                        U = [-1 / 0, -1 / 0, -1 / 0];
                    for (let j = 0; j < o.layers; j++) {
                        const st = o.low + j;
                        for (let O = w; O < Math.min(a, w + d); O++)
                            for (let q = L; q < Math.min(a, L + d); q++) {
                                const B = (j * a + O) * a + q,
                                    at = A[B];
                                if (!at) continue;
                                const At = q > 0 && O > 0 && q < a - 1 && O < a - 1 && j > 0 && j < o.layers - 1;
                                if (At && A[B + 1] && A[B - 1] && A[B + a] && A[B - a] && A[B + a * a] && A[B - a * a]) continue;
                                const K = Wt(at),
                                    dt = (K ? .96 : .88) + yt(b * 7919 + q, O, st, t) * (K ? .08 : .24),
                                    Mt = z[at],
                                    ct = (O * (a + 1) + q) * 3,
                                    mt = ((O + 1) * (a + 1) + q + 1) * 3,
                                    it = s + st + .5,
                                    wt = (M[ct] + M[mt]) / 2 * it,
                                    Lt = (M[ct + 1] + M[mt + 1]) / 2 * it,
                                    It = (M[ct + 2] + M[mt + 2]) / 2 * it;
                                for (const [V, _, H] of Yt) {
                                    const ft = q + V[0],
                                        pt = O + V[1],
                                        rt = st + V[2];
                                    if (At ? A[B + V[0] + V[1] * a + V[2] * a * a] : F(b, ft, pt, rt)) continue;
                                    const c = q + Math.max(0, V[0]),
                                        l = O + Math.max(0, V[1]),
                                        i = st + Math.max(0, V[2]);
                                    for (let I = 0; I < 4; I++) {
                                        const Z = I & 1 ? 1 : 0,
                                            tt = I & 2 ? 1 : 0,
                                            Q = Z ? 1 : -1,
                                            X = tt ? 1 : -1,
                                            lt = F(b, ft + _[0] * Q, pt + _[1] * Q, rt + _[2] * Q),
                                            ht = F(b, ft + H[0] * X, pt + H[1] * X, rt + H[2] * X),
                                            nn = F(b, ft + _[0] * Q + H[0] * X, pt + _[1] * Q + H[1] * X, rt + _[2] * Q + H[2] * X),
                                            on = lt && ht ? 0 : 3 - (lt + ht + nn);
                                        u[I] = Zt[on];
                                        const en = c + _[0] * Z + H[0] * tt,
                                            sn = l + _[1] * Z + H[1] * tt,
                                            an = i + _[2] * Z + H[2] * tt,
                                            zt = (sn * (a + 1) + en) * 3,
                                            jt = s + an;
                                        h[I][0] = M[zt] * jt, h[I][1] = M[zt + 1] * jt, h[I][2] = M[zt + 2] * jt
                                    }
                                    const r = h[1][0] - h[0][0],
                                        m = h[1][1] - h[0][1],
                                        y = h[1][2] - h[0][2],
                                        p = h[2][0] - h[0][0],
                                        P = h[2][1] - h[0][1],
                                        $ = h[2][2] - h[0][2];
                                    let R = m * $ - y * P,
                                        g = y * p - r * $,
                                        v = r * P - m * p;
                                    const x = Math.hypot(R, g, v) || 1;
                                    R /= x, g /= x, v /= x;
                                    const G = (h[0][0] + h[3][0]) / 2 - wt,
                                        J = (h[0][1] + h[3][1]) / 2 - Lt,
                                        bt = (h[0][2] + h[3][2]) / 2 - It,
                                        Ft = R * G + g * J + v * bt < 0;
                                    Ft && (R = -R, g = -g, v = -v), S.room(16), T.room(16), k.room(16), et.room(6);
                                    for (let I = 0; I < 4; I++) {
                                        const [Z, tt, Q] = h[I];
                                        Z < N[0] && (N[0] = Z), tt < N[1] && (N[1] = tt), Q < N[2] && (N[2] = Q), Z > U[0] && (U[0] = Z), tt > U[1] && (U[1] = tt), Q > U[2] && (U[2] = Q);
                                        const X = S.length;
                                        S.data[X] = Math.round(Z * vt), S.data[X + 1] = Math.round(tt * vt), S.data[X + 2] = Math.round(Q * vt), S.data[X + 3] = 32767, S.length += 4;
                                        const lt = T.length;
                                        T.data[lt] = Math.round(R * 127), T.data[lt + 1] = Math.round(g * 127), T.data[lt + 2] = Math.round(v * 127), T.data[lt + 3] = K ? 127 : 0, T.length += 4;
                                        const ht = k.length;
                                        k.data[ht] = Math.min(255, Mt[0] * dt), k.data[ht + 1] = Math.min(255, Mt[1] * dt), k.data[ht + 2] = Math.min(255, Mt[2] * dt), k.data[ht + 3] = Math.round(u[I] * 255), k.length += 4
                                    }
                                    const Tt = ut * 4,
                                        Dt = et.data,
                                        Et = et.length,
                                        St = u[0] + u[3] >= u[1] + u[2] ? [0, 1, 3, 0, 3, 2] : [0, 1, 2, 1, 3, 2];
                                    for (let I = 0; I < 6; I += 3) Dt[Et + I] = Tt + St[I], Dt[Et + I + 1] = Tt + (Ft ? St[I + 2] : St[I + 1]), Dt[Et + I + 2] = Tt + (Ft ? St[I + 1] : St[I + 2]);
                                    et.length += 6, ut++
                                }
                            }
                    }
                    ut && e.push({
                        positions: S.done(),
                        normals: T.done(),
                        colours: k.done(),
                        index: et.done(),
                        centre: [(N[0] + U[0]) / 2, (N[1] + U[1]) / 2, (N[2] + U[2]) / 2],
                        radius: Math.hypot(U[0] - N[0], U[1] - N[1], U[2] - N[2]) / 2
                    })
                }
        }
        return e
    }
    const tn = o => [...[...o.ground, ...o.clouds].flatMap(n => [n.positions.buffer, n.normals.buffer, n.colours.buffer, n.index.buffer]), o.map.height.buffer, o.map.kind.buffer, o.map.top.buffer],
        xt = self;
    xt.onmessage = async ({
        data: o
    }) => {
        try {
            const n = await Promise.all([0, 1, 2, 3, 4, 5].map(t => Ht(o.base, t)));
            xt.postMessage({
                progress: "building"
            });
            const s = Xt(n, o.options);
            xt.postMessage({
                planet: s
            }, tn(s))
        } catch (n) {
            xt.postMessage({
                error: n instanceof Error ? n.message : String(n)
            })
        }
    }
})();