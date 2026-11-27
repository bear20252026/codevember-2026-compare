(function() {
    "use strict";

    function W(t = 64) {
        const o = new Uint8Array(t * t * t * 4),
            M = O(t, 4, 2, 1.8),
            h = v(t, 4),
            c = v(t, 8),
            r = v(t, 16);
        let s = 0;
        for (let n = 0; n < t * t * t; n++) o[n * 4] = U(M[n]), s += M[n], o[n * 4 + 1] = U(h[n]), o[n * 4 + 2] = U(c[n]), o[n * 4 + 3] = U(r[n]);
        return {
            data: o,
            mean: s / (t * t * t)
        }
    }
    const U = t => Math.round(Math.min(1, Math.max(0, t)) * 255);

    function L(t, o, M, h) {
        let c = t * 374761393 + o * 668265263 + M * 2147483647 + h | 0;
        return c = Math.imul(c ^ c >>> 13, 1274126177), (c ^ c >>> 16) >>> 0
    }

    function O(t, o, M, h = 0) {
        const c = new Float32Array(t * t * t),
            r = h > 0 ? [O(t, 2, M), O(t, 2, M), O(t, 2, M)] : null,
            s = a => a * a * a * (a * (a * 6 - 15) + 10),
            n = (a, u, l) => a + (u - a) * l,
            Z = [
                [1, 1, 0],
                [-1, 1, 0],
                [1, -1, 0],
                [-1, -1, 0],
                [1, 0, 1],
                [-1, 0, 1],
                [1, 0, -1],
                [-1, 0, -1],
                [0, 1, 1],
                [0, -1, 1],
                [0, 1, -1],
                [0, -1, -1]
            ],
            B = (O.calls = (O.calls ?? 0) + 1) * 7919,
            x = (a, u, l, f, d, b, S, p) => {
                const I = Z[L((a % f + f) % f, (u % f + f) % f, (l % f + f) % f, d + B) % 12];
                return I[0] * b + I[1] * S + I[2] * p
            };
        let _ = 1,
            k = 0,
            y = M;
        for (let a = 0; a < o; a++) {
            const u = 1013 * (a + 1);
            for (let l = 0; l < t; l++)
                for (let f = 0; f < t; f++)
                    for (let d = 0; d < t; d++) {
                        const b = (l * t + f) * t + d,
                            S = r ? (r[0][b] - .5) * h : 0,
                            p = r ? (r[1][b] - .5) * h : 0,
                            I = r ? (r[2][b] - .5) * h : 0,
                            D = (d / t + S) * y,
                            F = (f / t + p) * y,
                            N = (l / t + I) * y,
                            w = Math.floor(D),
                            m = Math.floor(F),
                            g = Math.floor(N),
                            A = D - w,
                            C = F - m,
                            E = N - g,
                            q = s(A),
                            P = s(C),
                            j = s(E),
                            H = x(w, m, g, y, u, A, C, E),
                            J = x(w + 1, m, g, y, u, A - 1, C, E),
                            K = x(w, m + 1, g, y, u, A, C - 1, E),
                            Q = x(w + 1, m + 1, g, y, u, A - 1, C - 1, E),
                            R = x(w, m, g + 1, y, u, A, C, E - 1),
                            T = x(w + 1, m, g + 1, y, u, A - 1, C, E - 1),
                            V = x(w, m + 1, g + 1, y, u, A, C - 1, E - 1),
                            X = x(w + 1, m + 1, g + 1, y, u, A - 1, C - 1, E - 1),
                            Y = n(n(n(H, J, q), n(K, Q, q), P), n(n(R, T, q), n(V, X, q), P), j);
                        c[b] += Y * _
                    }
            k += _, _ *= .5, y *= 2
        }
        for (let a = 0; a < c.length; a++) c[a] = Math.min(1, Math.max(0, .5 + c[a] / k * .75));
        return c
    }
    O.calls = 0;

    function v(t, o) {
        const M = new Float32Array(t * t * t),
            h = new Float32Array(o * o * o * 3);
        for (let c = 0; c < o; c++)
            for (let r = 0; r < o; r++)
                for (let s = 0; s < o; s++) {
                    const n = ((c * o + r) * o + s) * 3;
                    h[n] = s + L(s, r, c, 7 * o) / 4294967296, h[n + 1] = r + L(s, r, c, 11 * o) / 4294967296, h[n + 2] = c + L(s, r, c, 13 * o) / 4294967296
                }
        for (let c = 0; c < t; c++) {
            const r = c / t * o,
                s = Math.floor(r);
            for (let n = 0; n < t; n++) {
                const Z = n / t * o,
                    B = Math.floor(Z);
                for (let x = 0; x < t; x++) {
                    const _ = x / t * o,
                        k = Math.floor(_);
                    let y = 1e9;
                    for (let a = -1; a <= 1; a++) {
                        const u = s + a,
                            l = (u % o + o) % o;
                        for (let f = -1; f <= 1; f++) {
                            const d = B + f,
                                b = (d % o + o) % o;
                            for (let S = -1; S <= 1; S++) {
                                const p = k + S,
                                    I = (p % o + o) % o,
                                    D = ((l * o + b) * o + I) * 3,
                                    F = h[D] - I + p - _,
                                    N = h[D + 1] - b + d - Z,
                                    w = h[D + 2] - l + u - r,
                                    m = F * F + N * N + w * w;
                                m < y && (y = m)
                            }
                        }
                    }
                    M[(c * t + n) * t + x] = Math.max(0, 1 - Math.sqrt(y))
                }
            }
        }
        return M
    }
    const G = self;
    G.onmessage = t => {
        const {
            data: o
        } = W(t.data);
        G.postMessage(o, [o.buffer])
    }
})();