(function() {
    "use strict";
    const ut = {
            manifest: "world.json",
            height: "height.u16",
            cover: "cover.rgba",
            water: "water.rgba16"
        },
        bt = {
            lakeDistance: [-16, 16],
            across: [-8, 8],
            width: [0, 4]
        };

    function gt(c, [n, a]) {
        return n + c / 65535 * (a - n)
    }
    const Dt = [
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
        Et = 63.6;

    function Pt(c) {
        const n = Math.cos(c);
        return n / Math.sqrt(1 + n * n)
    }

    function Ut(c) {
        const n = Math.PI / 12 * c;
        return n + Math.atan2(Math.sin(n), Math.SQRT2 - Math.cos(n))
    }

    function $t(c, n, a, x = [0, 0, 0]) {
        const [m, Q, y] = Dt[c], o = Math.abs(n) >= Math.abs(a), k = Math.abs(o ? n : a);
        if (k < 1e-12) return x[0] = m[0], x[1] = m[1], x[2] = m[2], x;
        const _ = o ? Q : y,
            L = o ? y : Q,
            H = (o ? n : a) < 0 ? -1 : 1,
            q = Ut((o ? a : n) / k),
            b = 1 - k * k * (1 - Pt(q)),
            P = Math.sqrt(Math.max(0, 1 - b * b)),
            T = Math.cos(q) * H,
            nt = Math.sin(q);
        for (let I = 0; I < 3; I++) x[I] = m[I] * b + (_[I] * T + L[I] * nt) * P;
        return x
    }
    async function Ct(c, n) {
        const a = await (await fetch(`${c}/planet.json`, {
                cache: "no-cache"
            })).json(),
            x = `${c}/${a.faces[n]}`,
            m = async b => {
                const P = await fetch(`${x}/${b}`, {
                    cache: "no-cache"
                });
                if (!P.ok || !P.body) throw new Error(`No planet at ${c}: run "pnpm planet".`);
                const T = P.body.pipeThrough(new DecompressionStream("deflate"));
                return new Uint8Array(await new Response(T).arrayBuffer())
            }, y = await (await fetch(`${x}/${ut.manifest}`, {
                cache: "no-cache"
            })).json(), [o, k, _] = await Promise.all([m(ut.height), m(ut.cover), m(ut.water)]), L = new Uint16Array(o.buffer, o.byteOffset, o.byteLength / 2), H = new Float32Array(L.length), q = y.heightMax - y.heightMin;
        for (let b = 0; b < L.length; b++) H[b] = y.heightMin + L[b] / 65535 * q;
        return {
            manifest: y,
            faceSize: a.faceSize,
            apron: a.apron,
            height: H,
            cover: k,
            water: new Uint16Array(_.buffer, _.byteOffset, _.byteLength / 2)
        }
    }
    const u = {
            Air: 0,
            Grass: 1,
            GrassDeep: 2,
            Soil: 3,
            SoilDeep: 4,
            Rock: 5,
            Sand: 6,
            River: 7,
            Trunk: 8,
            Leaf0: 9,
            LeafTop: 13,
            Lake: 14
        },
        w = c => {
            const n = parseInt(c.slice(1), 16),
                a = x => {
                    const m = x / 255;
                    return m <= .04045 ? m / 12.92 : Math.pow((m + .055) / 1.055, 2.4)
                };
            return [a(n >> 16), a(n >> 8 & 255), a(n & 255)]
        },
        Ft = [
            [0, 0, 0], w("#5c9a3c"), w("#3f7a2e"), w("#5b4330"), w("#3d2c22"), w("#8a8a84"), w("#cdbb8a"), w("#ffe7c2"), w("#4a3524"), w("#2f6a26"), w("#3b7d2c"), w("#255a22"), w("#4a8a34"), w("#6aa944"), w("#3d6f7d"), w("#4b3a2b"), w("#3b2c21"), w("#2c2119"), w("#5a3f2c"), w("#6b665f"), w("#4a4640")
        ],
        Gt = Ft.map((c, n) => n === u.River ? 1 : n === u.Lake ? .18 : 0),
        mt = c => c === u.River || c === u.Lake;

    function et(c, n, a, x) {
        let m = c * 374761393 + n * 668265263 + a * 2147483647 + x | 0;
        return m = Math.imul(m ^ m >>> 13, 1274126177), m ^= m >>> 16, (m >>> 0) / 4294967296
    }
    const Nt = (c, n, a) => {
        const x = Math.max(0, Math.min(1, (a - c) / (n - c)));
        return x * x * (3 - 2 * x)
    };

    function Ot(c, n, a) {
        const x = performance.now(),
            {
                manifest: m
            } = c,
            Q = m.rasterSize,
            y = a.voxelsPerCell,
            o = n.cells * y,
            k = m.worldSize / Q,
            _ = k * Et / y,
            L = (t, e, s) => {
                const i = n.x + (e + .5) / y - .5,
                    f = n.y + (s + .5) / y - .5,
                    l = Math.floor(i),
                    r = Math.floor(f),
                    A = i - l,
                    O = f - r;
                return (t(l, r) * (1 - A) + t(l + 1, r) * A) * (1 - O) + (t(l, r + 1) * (1 - A) + t(l + 1, r + 1) * A) * O
            },
            H = (t, e) => Math.max(0, Math.min(Q - 1, e)) * Q + Math.max(0, Math.min(Q - 1, t)),
            q = (t, e) => c.height[H(t, e)],
            b = t => (e, s) => c.water[H(e, s) * 4 + t],
            P = t => (e, s) => c.cover[H(e, s) * 4 + t] / 255,
            T = b(0),
            nt = b(1),
            I = b(2),
            at = P(0),
            dt = P(2),
            Mt = P(3),
            it = (m.pools ?? []).filter(t => t.x + t.radius > n.x * k && t.x - t.radius < (n.x + n.cells) * k && t.y + t.radius > n.y * k && t.y - t.radius < (n.y + n.cells) * k),
            lt = new Uint8Array(o * o),
            zt = (t, e, s) => {
                const i = (n.x + (t + .5) / y) * k,
                    f = (n.y + (e + .5) / y) * k,
                    l = it.some(r => Math.hypot(i - r.x, f - r.y) < r.radius * 1.15 && s < r.level + 4);
                return l && (lt[e * o + t] = 1), l
            },
            d = o * o,
            J = new Float32Array(d),
            M = new Float32Array(d),
            h = new Uint8Array(d),
            g = new Float32Array(d),
            V = new Float32Array(d),
            xt = new Float32Array(d);
        let W = 1 / 0,
            v = -1 / 0;
        for (let t = 0; t < o; t++)
            for (let e = 0; e < o; e++) {
                const s = t * o + e,
                    i = L(q, e, t);
                J[s] = i;
                const f = gt(L(nt, e, t), bt.across),
                    l = gt(L(I, e, t), bt.width),
                    r = Math.max(l / 2, .42 * k);
                M[s] = l > .01 ? Nt(.15, -.15, Math.abs(f) - r) : 0, h[s] = gt(L(T, e, t), bt.lakeDistance) < 0 || zt(e, t, i) ? 1 : 0, g[s] = L(Mt, e, t), V[s] = L(dt, e, t), xt[s] = L(at, e, t), h[s] || (W = Math.min(W, i), v = Math.max(v, i))
            }
        Number.isFinite(W) || (W = 0, v = 1);
        const B = Math.max(1, v - W),
            U = a.steady ? 0 : W,
            rt = a.steady ? a.exaggeration / _ : Math.min(a.exaggeration / _, a.mostRelief / B),
            $ = a.steady ? Math.round(n.x * y) : 0,
            C = a.steady ? Math.round(n.y * y) : 0,
            X = 5,
            z = new Int32Array(d),
            D = new Uint8Array(d);
        let p = 0;
        for (let t = 0; t < d; t++) {
            const e = h[t] ? 0 : J[t];
            z[t] = X + Math.max(0, Math.round((Math.max(U, e) - U) * rt)), p = Math.max(p, z[t])
        }
        const R = new Int32Array(d).fill(-1),
            j = [];
        for (let t = 0; t < d; t++) {
            if (!h[t] || R[t] >= 0) continue;
            const e = [];
            let s = 1 / 0;
            for (R[t] = t, j.push(t); j.length;) {
                const f = j.pop();
                e.push(f);
                const l = f % o,
                    r = (f - l) / o;
                for (const [A, O] of [
                        [1, 0],
                        [-1, 0],
                        [0, 1],
                        [0, -1]
                    ]) {
                    const ft = l + A,
                        ot = r + O;
                    if (ft < 0 || ot < 0 || ft >= o || ot >= o) continue;
                    const st = ot * o + ft;
                    h[st] ? R[st] < 0 && (R[st] = t, j.push(st)) : s = Math.min(s, z[st])
                }
            }
            const i = Number.isFinite(s) ? Math.max(X, s - 1) : X;
            for (const f of e) z[f] = i
        }
        const ct = new Int32Array(d),
            K = Math.max(2, y * 2);
        for (let t = 0; t < o; t++)
            for (let e = 0; e < o; e++) {
                const s = t * o + e;
                if (M[s] < .5 && !h[s]) continue;
                let i = z[s];
                for (let f = -K; f <= K; f++)
                    for (let l = -K; l <= K; l++) {
                        const r = e + l,
                            A = t + f;
                        if (r < 0 || A < 0 || r >= o || A >= o) continue;
                        const O = A * o + r;
                        (M[O] >= .5 || h[O]) && (i = Math.min(i, z[O]))
                    }
                ct[s] = i
            }
        let tt = 0;
        const wt = (t, e) => {
            const s = e * o + t;
            let i = 0;
            for (const [f, l] of [
                    [1, 0],
                    [-1, 0],
                    [0, 1],
                    [0, -1]
                ]) {
                const r = Math.max(0, Math.min(o - 1, t + f)),
                    A = Math.max(0, Math.min(o - 1, e + l));
                i = Math.max(i, z[s] - z[A * o + r])
            }
            return i
        };
        for (let t = 0; t < d; t++) {
            const e = t % o,
                s = (t - e) / o,
                i = (z[t] - X) / Math.max(1, p - X),
                f = a.steady ? et(e + $, s + C, 2, a.seed) : et(t, 1, 2, a.seed);
            M[t] >= .5 || h[t] ? (z[t] = Math.max(X, ct[t]), D[t] = h[t] && !lt[t] ? u.Lake : u.River, tt++) : g[t] > .35 + f * .2 || wt(e, s) >= 3 + Math.floor(f * 2) || p - X > 20 && i > .84 + f * .1 ? D[t] = u.Rock : V[t] > .5 ? D[t] = u.Sand : D[t] = u.Grass
        }
        for (let t = 0; t < o; t++)
            for (let e = 0; e < o; e++) {
                const s = t * o + e;
                if (!mt(D[s]))
                    for (const [i, f] of [
                            [1, 0],
                            [-1, 0],
                            [0, 1],
                            [0, -1]
                        ]) {
                        const l = e + i,
                            r = t + f;
                        if (l < 0 || r < 0 || l >= o || r >= o) continue;
                        const A = r * o + l;
                        mt(D[A]) && z[s] <= z[A] && (z[s] = z[A] + 1)
                    }
            }
        const Y = p + 10,
            G = new Uint8Array(o * o * Y),
            ht = (t, e, s) => (e * o + s) * o + t;
        for (let t = 0; t < o; t++)
            for (let e = 0; e < o; e++) {
                const s = t * o + e,
                    i = z[s];
                for (let f = 0; f < i; f++) {
                    const l = i - 1 - f;
                    let r;
                    l === 0 ? r = D[s] : D[s] === u.Rock ? r = l < 4 ? u.Rock : u.SoilDeep : l < 3 ? r = mt(D[s]) ? u.Soil : u.GrassDeep : f < 2 ? r = u.SoilDeep : r = u.Soil, G[ht(e, f, t)] = r
                }
            }
        let N = 0;
        const S = 3,
            yt = (t, e, s, i) => {
                if (t < 0 || s < 0 || t >= o || s >= o || e < 0 || e >= Y) return;
                const f = ht(t, e, s);
                (G[f] === u.Air || G[f] >= u.Leaf0) && (G[f] = i)
            },
            qt = (-$ % S + S) % S - S,
            Vt = (-C % S + S) % S - S;
        for (let t = Vt; t < o; t += S)
            for (let e = qt; e < o; e += S) {
                const s = e + $,
                    i = t + C,
                    f = et(s, i, 7, a.seed),
                    l = e + Math.floor(et(s, i, 1, a.seed) * S),
                    r = t + Math.floor(et(s, i, 2, a.seed) * S);
                if (l >= o - 1 || r >= o - 1 || l < 1 || r < 1) continue;
                const A = r * o + l;
                if (D[A] !== u.Grass) continue;
                let O = !1;
                for (let F = -2; F <= 2 && !O; F++)
                    for (let E = -2; E <= 2; E++) {
                        const Z = (r + F) * o + l + E;
                        if (Z >= 0 && Z < d && mt(D[Z])) {
                            O = !0;
                            break
                        }
                    }
                if (O || f > xt[A] * a.trees) continue;
                const ft = z[A],
                    ot = et(s, i, 3, a.seed),
                    st = 1 + (ot > .7 ? 1 : 0),
                    It = u.Leaf0 + Math.floor(et(s, i, 4, a.seed) * 4);
                for (let F = 0; F < st; F++) yt(l, ft + F, r, u.Trunk);
                const St = ft + st;
                if (ot > .55) {
                    for (let F = 0; F < 2; F++)
                        for (let E = -1; E <= 1; E++)
                            for (let Z = -1; Z <= 1; Z++) F === 1 && Z !== 0 && E !== 0 || yt(l + Z, St + F, r + E, F === 1 ? u.LeafTop : It);
                    ot > .85 && yt(l, St + 2, r, u.LeafTop)
                } else {
                    const F = ot > .25 ? 2 : 1;
                    for (let E = 0; E < F; E++)
                        for (const [Z, Qt] of [
                                [0, 0],
                                [1, 0],
                                [0, 1],
                                [1, 1]
                            ]) yt(l + Z, St + E, r + Qt, E === F - 1 ? u.LeafTop : It)
                }
                N++
            }
        const Lt = new Float32Array(d);
        for (let t = 0; t < o; t++)
            for (let e = 0; e < o; e++) {
                let s = Y - 1;
                for (; s > 0 && G[ht(e, s, t)] === u.Air;) s--;
                Lt[t * o + e] = s + 1
            }
        const Rt = [];
        if (a.chunk) {
            const t = a.chunk;
            for (let e = 0; e < o; e += t)
                for (let s = 0; s < o; s += t) {
                    const i = Math.min(o, s + t),
                        f = Math.min(o, e + t);
                    Rt.push({
                        x0: s,
                        z0: e,
                        x1: i,
                        z1: f,
                        mesh: At(G, o, Y, a.seed, $, C, [s, i, e, f])
                    })
                }
        }
        const Wt = a.chunk ? At(G, o, Y, a.seed, $, C, [0, 0, 0, 0]) : At(G, o, Y, a.seed, $, C),
            Bt = (n.x + n.cells / 2 - c.apron) / c.faceSize * 2 - 1,
            Kt = (n.y + n.cells / 2 - c.apron) / c.faceSize * 2 - 1,
            vt = $t(n.face, Bt, Kt),
            Tt = 180 / Math.PI;
        return {
            voxels: a.keepVoxels ? G : void 0,
            chunks: a.chunk ? Rt : void 0,
            origin: [$, C],
            mesh: Wt,
            size: o,
            levels: Y,
            tops: Lt,
            highest: p,
            slab: X,
            stats: {
                lowest: W,
                highestMetres: v,
                acres: n.cells * k,
                trees: N,
                river: tt / d,
                lat: Math.asin(vt[1]) * Tt,
                lon: Math.atan2(vt[0], vt[2]) * Tt,
                voxels: G.reduce((t, e) => t + (e ? 1 : 0), 0),
                ms: performance.now() - x
            }
        }
    }

    function At(c, n, a, x, m = 0, Q = 0, [y, o, k, _] = [0, n, 0, n], L = Ft, H = Gt) {
        const q = (M, h, g) => (h * n + g) * n + M,
            b = (M, h, g) => M >= 0 && g >= 0 && h >= 0 && M < n && g < n && h < a && c[q(M, h, g)] !== 0 ? 1 : 0,
            P = [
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
            ];
        let T = 0;
        for (let M = 0; M < a; M++)
            for (let h = k; h < _; h++)
                for (let g = y; g < o; g++)
                    if (c[q(g, M, h)])
                        for (const [V] of P) V[1] !== -1 && (b(g + V[0], M + V[1], h + V[2]) || T++);
        const nt = new Float32Array(T * 12),
            I = new Float32Array(T * 12),
            at = new Float32Array(T * 12),
            dt = new Float32Array(T * 4),
            Mt = new Float32Array(T * 4),
            it = new Uint32Array(T * 6),
            lt = n / 2,
            zt = [.42, .62, .82, 1];
        let d = 0;
        const J = [0, 0, 0, 0];
        for (let M = 0; M < a; M++)
            for (let h = k; h < _; h++)
                for (let g = y; g < o; g++) {
                    const V = c[q(g, M, h)];
                    if (!V) continue;
                    const xt = .86 + et(g + m, M, h + Q, x) * .26,
                        W = L[V];
                    for (const [v, B, U] of P) {
                        if (v[1] === -1) continue;
                        const rt = g + v[0],
                            $ = M + v[1],
                            C = h + v[2];
                        if (b(rt, $, C)) continue;
                        const X = g + Math.max(0, v[0]),
                            z = M + Math.max(0, v[1]),
                            D = h + Math.max(0, v[2]);
                        for (let R = 0; R < 4; R++) {
                            const j = R & 1 ? 1 : 0,
                                ct = R & 2 ? 1 : 0,
                                K = j ? 1 : -1,
                                tt = ct ? 1 : -1,
                                wt = b(rt + B[0] * K, $ + B[1] * K, C + B[2] * K),
                                Y = b(rt + U[0] * tt, $ + U[1] * tt, C + U[2] * tt),
                                G = b(rt + B[0] * K + U[0] * tt, $ + B[1] * K + U[1] * tt, C + B[2] * K + U[2] * tt),
                                ht = wt && Y ? 0 : 3 - (wt + Y + G);
                            J[R] = zt[ht];
                            const N = (d * 4 + R) * 3;
                            nt[N] = X + B[0] * j + U[0] * ct - lt, nt[N + 1] = z + B[1] * j + U[1] * ct, nt[N + 2] = D + B[2] * j + U[2] * ct - lt, I[N] = v[0], I[N + 1] = v[1], I[N + 2] = v[2];
                            const S = xt * (.55 + .45 * J[R]);
                            at[N] = W[0] * S, at[N + 1] = W[1] * S, at[N + 2] = W[2] * S, dt[d * 4 + R] = J[R], Mt[d * 4 + R] = H[V]
                        }
                        const p = d * 4;
                        J[0] + J[3] >= J[1] + J[2] ? it.set([p, p + 1, p + 3, p, p + 3, p + 2], d * 6) : it.set([p, p + 1, p + 2, p + 1, p + 3, p + 2], d * 6), d++
                    }
                }
        return {
            positions: nt,
            normals: I,
            colours: at,
            ao: dt,
            glow: Mt,
            index: it
        }
    }
    const _t = c => [...(c.chunks ?? []).flatMap(n => [n.mesh.positions.buffer, n.mesh.normals.buffer, n.mesh.colours.buffer, n.mesh.ao.buffer, n.mesh.glow.buffer, n.mesh.index.buffer]), c.mesh.positions.buffer, c.mesh.normals.buffer, c.mesh.colours.buffer, c.mesh.ao.buffer, c.mesh.glow.buffer, c.mesh.index.buffer, c.tops.buffer, ...c.voxels ? [c.voxels.buffer] : []],
        kt = new Map,
        pt = self;
    pt.onmessage = async ({
        data: c
    }) => {
        try {
            let n = kt.get(c.site.face);
            n || (n = Ct(c.base, c.site.face), kt.set(c.site.face, n), n.catch(() => kt.delete(c.site.face)));
            const a = Ot(await n, c.site, c.options);
            pt.postMessage({
                id: c.id,
                diorama: a
            }, _t(a))
        } catch (n) {
            pt.postMessage({
                id: c.id,
                error: n instanceof Error ? n.message : String(n)
            })
        }
    }
})();