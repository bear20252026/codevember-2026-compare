(function() {
    "use strict";

    function k(t, o, c) {
        let n = Math.imul(t | 0, 374761393) ^ Math.imul(o | 0, 668265263);
        return n = Math.imul(n ^ c, 2246822519), n ^= n >>> 13, n = Math.imul(n, 3266489917), n ^= n >>> 16, (n >>> 0) / 4294967296
    }
    const u = (t, o) => (t % o + o) % o,
        J = t => t * t * t * (t * (t * 6 - 15) + 10),
        i = (t, o, c) => {
            const n = Math.min(1, Math.max(0, (c - t) / (o - t)));
            return n * n * (3 - 2 * n)
        },
        y = (t, o, c) => t + (o - t) * c;

    function yt(t, o, c, n, h) {
        const w = t * c,
            r = o * n,
            s = Math.floor(w),
            d = Math.floor(r),
            f = J(w - s),
            A = J(r - d),
            b = u(s, c),
            a = u(s + 1, c),
            M = u(d, n),
            l = u(d + 1, n);
        return y(y(k(b, M, h), k(a, M, h), f), y(k(b, l, h), k(a, l, h), f), A)
    }

    function e(t, o, c, n, h, w) {
        let r = 0,
            s = .5,
            d = 0;
        for (let f = 0; f < h; f++) r += yt(t, o, c, n, w + f * 101) * s, d += s, s *= .5, c *= 2, n *= 2;
        return r / d
    }
    const Z = 16384,
        wt = new Uint8Array(Z + 1).map((t, o) => {
            const c = o / Z,
                n = c <= .0031308 ? c * 12.92 : 1.055 * Math.pow(c, 1 / 2.4) - .055;
            return Math.round(n * 255)
        }),
        $ = t => wt[Math.round(Math.min(1, Math.max(0, t)) * Z)];

    function st(t, o, c) {
        const n = new Float32Array(t.length),
            h = new Float32Array(t.length),
            w = 2 * c + 1,
            r = (s, d, f) => {
                const A = f === 1 ? o : 1;
                for (let b = 0; b < o; b++) {
                    const a = b * A;
                    let M = 0;
                    for (let l = -c; l <= c; l++) M += s[a + u(l, o) * f];
                    for (let l = 0; l < o; l++) d[a + l * f] = M / w, M += s[a + u(l + c + 1, o) * f] - s[a + u(l - c, o) * f]
                }
            };
        return r(t, n, 1), r(n, h, o), r(h, n, 1), r(n, h, o), h
    }

    function ht(t, o, c, n, h, w) {
        const r = new Uint8Array(t * t * 4),
            s = new Uint8Array(t * t * 4),
            d = st(o, t, Math.max(1, Math.round(t / 160))),
            f = st(o, t, Math.max(2, Math.round(t / 48)));
        for (let A = 0; A < t; A++)
            for (let b = 0; b < t; b++) {
                const a = A * t + b,
                    M = o[a],
                    l = o[A * t + u(b - 1, t)],
                    x = o[A * t + u(b + 1, t)],
                    m = o[u(A - 1, t) * t + b],
                    S = o[u(A + 1, t) * t + b];
                let g = (l - x) * h,
                    F = (m - S) * h;
                const R = Math.sqrt(g * g + F * F + 1);
                g /= R, F /= R;
                const q = Math.max(0, d[a] - M) * 1.6 + Math.max(0, f[a] - M),
                    L = Math.min(1, Math.max(.08, 1 - q * w));
                r[a * 4] = $(c[a * 3]), r[a * 4 + 1] = $(c[a * 3 + 1]), r[a * 4 + 2] = $(c[a * 3 + 2]), r[a * 4 + 3] = Math.round(L * 255), s[a * 4] = Math.round((g * .5 + .5) * 255), s[a * 4 + 1] = Math.round((F * .5 + .5) * 255), s[a * 4 + 2] = Math.round(Math.min(1, Math.max(0, M)) * 255), s[a * 4 + 3] = Math.round(Math.min(1, Math.max(0, n[a])) * 255)
            }
        return {
            size: t,
            colour: r,
            relief: s
        }
    }
    const z = 5,
        bt = 3,
        K = 12;

    function B(t, o, c, n, h) {
        const w = t * c,
            r = Math.floor(w),
            s = J(w - r);
        return y(lt(r, o, c, n, h), lt(r + 1, o, c, n, h), s)
    }

    function lt(t, o, c, n, h) {
        t = u(t, c);
        const w = n + Math.floor(k(t, 3, h) * 3),
            r = (o + k(t, 7, h)) * w,
            s = Math.floor(r),
            d = J(r - s);
        return y(k(t, u(s, w) + 16, h), k(t, u(s + 1, w) + 16, h), d)
    }

    function xt(t, o, c, n) {
        return ht(t, o, c, n, t / 48, 2.2)
    }

    function At(t, o, c, n = 7) {
        const h = c - o,
            w = new Float32Array(h * t),
            r = new Float32Array(h * t * 3),
            s = new Float32Array(h * t),
            d = new Float32Array((h + 2) * t),
            f = new Float32Array((h + 2) * t),
            A = new Float32Array((h + 2) * t);
        for (let a = 0; a < h + 2; a++) {
            const M = u(o - 1 + a, t) / t;
            for (let l = 0; l < t; l++) {
                const x = l / t,
                    m = a * t + l,
                    S = (e(x, M, 2, 3, 3, n) - .5) * .12 + (e(x, M, 5, 6, 2, n + 1) - .5) * .03;
                d[m] = S;
                const g = u(x + S, 1);
                f[m] = e(g, M, 5, 1, 2, n + 2) * bt + x * z, A[m] = e(g, M, 11, 2, 2, n + 11) * 2.2 + x * K
            }
        }
        const b = (a, M, l, x) => {
            const m = l * t,
                S = M > 0 ? a[m + M - 1] : a[m + t - 1] - x,
                g = M < t - 1 ? a[m + M + 1] : a[m] + x,
                F = a[m - t + M],
                R = a[m + t + M];
            return Math.max(.001, Math.hypot(g - S, R - F) * .5 * t)
        };
        for (let a = 0; a < h; a++) {
            const M = o + a,
                l = a + 1,
                x = M / t;
            for (let m = 0; m < t; m++) {
                const S = m / t,
                    g = a * t + m,
                    F = l * t + m,
                    R = d[F],
                    q = f[F],
                    L = Math.round(q),
                    G = u(Math.floor(q), z),
                    p = k(G, 0, n + 33),
                    O = Math.abs(q - L) / b(f, m, l, z),
                    v = Math.min(1, 2 * Math.abs(q - L)),
                    P = q - Math.floor(q),
                    E = u(S + R * .6, 1),
                    I = B(E, x, 72, 2, n + 5) * .5 + B(E, x, 170, 3, n + 6) * .32 + B(E, x, 380, 4, n + 7) * .18,
                    T = (I - .5) * .006,
                    H = .003 + .034 * e(S, x, 7, 5, 2, n + 4) ** 2.5,
                    Q = i(.42, .62, e(S, x, 6, 3, 2, n + 13)),
                    C = (1 - i(H * .4, H, O + T)) * (1 - Q * .8),
                    tt = A[F],
                    _ = u(Math.floor(tt), K) + G * K,
                    gt = Math.abs(tt - Math.round(tt)) / b(A, m, l, K),
                    ut = 1 + Math.floor(k(_, 1, n + 33) * 3),
                    kt = (B(E, x, 110, 2, n + 9) - .5) * .28 + (B(E, x, 300, 3, n + 10) - .5) * .12,
                    ot = x * ut + k(_, 2, n + 33) + kt,
                    V = ot - Math.floor(ot),
                    Ft = u(Math.floor(ot), ut),
                    W = k(_ * 4 + Ft, 3, n + 33) ** 1.6,
                    it = i(.55, 1, V) ** 2 * W,
                    St = (1 - i(0, .1, V)) * W,
                    et = i(.5, .75, e(S, x, 5, 7, 2, n + 12)),
                    mt = 1 - i(.001, .005, gt + T),
                    X = mt * et * (1 - C),
                    Bt = y(Math.sqrt(i(0, .9, v)), 1, Q * .7),
                    Rt = p > .5 ? P : 1 - P,
                    qt = .55 + .3 * p,
                    Et = Bt * qt * (.72 + .28 * Rt) * .82 + (I - .5) * .2 + (k(_, 5, n + 33) - .5) * .08 + it * .2 - St * .16 - mt * .03 - X * .16;
                w[g] = Math.max(0, Math.min(1, Et * (1 - C * .9)));
                const nt = .8 + .16 * p + .2 * k(_, 6, n + 33) + (I - .5) * .95,
                    ct = k(_, 4, n + 33);
                let U = y(.2, .23, ct) * nt,
                    D = y(.152, .138, ct) * nt,
                    N = y(.118, .09, ct) * nt;
                const Y = Math.max((1 - i(.02, .2, V)) * W, C * .6, X * .8),
                    j = .75 + .5 * I;
                U = y(U, .28 * j, Y * .6), D = y(D, .135 * j, Y * .6), N = y(N, .075 * j, Y * .6);
                const at = i(.8, 1, V) * W * .4;
                U = y(U, .29 * j, at), D = y(D, .255 * j, at), N = y(N, .21 * j, at);
                const rt = Math.max(i(.3, 1, C) * .8, X * .7);
                U = y(U, .07, rt), D = y(D, .048, rt), N = y(N, .036, rt), r[g * 3] = U, r[g * 3 + 1] = D, r[g * 3 + 2] = N, s[g] = Math.max(C, X * .7, Y * .45)
            }
        }
        return {
            from: o,
            to: c,
            height: w,
            albedo: r,
            fissure: s
        }
    }

    function dt(t = 512, o = 21) {
        const c = new Float32Array(t * t),
            n = new Float32Array(t * t * 3),
            h = new Float32Array(t * t),
            w = 18;
        for (let r = 0; r < t; r++) {
            const s = r / t;
            for (let d = 0; d < t; d++) {
                const f = d / t,
                    A = r * t + d,
                    b = (e(f, s, 2, 2, 3, o) - .5) * .1,
                    a = (H, Q) => e(u(H + b, 1), Q, 4, 1, 3, o + 1) * 4 + H * w,
                    M = a(f, s),
                    l = 1 / t,
                    x = Math.max(.001, Math.hypot((a(f + l, s) - a(f - l, s)) / (2 * l), (a(f, s + l) - a(f, s - l)) / (2 * l))),
                    m = Math.round(M),
                    S = Math.abs(M - m) / x,
                    g = 2 * Math.abs(M - m),
                    F = Math.sqrt(i(0, 1, g)),
                    R = B(u(f + b, 1), s, 160, 3, o + 2) * .65 + B(u(f + b, 1), s, 330, 4, o + 7) * .35,
                    L = k(u(m, 4096), 0, o + 3) > .72 ? i(.45, .7, e(f, s, 2, 4, 2, o + 4 + (m & 7))) : 0,
                    G = L * (1 - i(.002, .007 * (.5 + L), S)),
                    p = .55 + F * .3 + (R - .5) * .12 - G * .5;
                c[A] = Math.max(0, Math.min(1, p)), h[A] = G;
                const O = B(u(f + b, 1), s, 14, 1, o + 5) * .6 + B(u(f + b, 1), s, 40, 2, o + 6) * .4,
                    v = (1 - F) * .6 + O * .25,
                    P = .78 + .35 * O + (R - .5) * .25 + F * .12;
                let E = y(.4, .36, v) * P,
                    I = y(.39, .3, v) * P,
                    T = y(.37, .23, v) * P;
                E = y(E, .06, G), I = y(I, .05, G), T = y(T, .045, G), n[A * 3] = E, n[A * 3 + 1] = I, n[A * 3 + 2] = T
            }
        }
        return ht(t, c, n, h, t / 70, 1.4)
    }
    const ft = (t, o) => self.postMessage(t, o),
        Mt = t => ft(t, [t.colour.buffer, t.relief.buffer]);
    self.onmessage = t => {
        const o = t.data;
        if (o.kind === "band") {
            const c = At(o.size, o.from, o.to);
            ft(c, [c.height.buffer, c.albedo.buffer, c.fissure.buffer])
        } else if (o.kind === "finish") {
            const {
                size: c
            } = o, n = new Float32Array(c * c), h = new Float32Array(c * c * 3), w = new Float32Array(c * c);
            for (const r of o.bands) n.set(r.height, r.from * c), h.set(r.albedo, r.from * c * 3), w.set(r.fissure, r.from * c);
            Mt(xt(c, n, h, w))
        } else Mt(dt(o.size))
    }
})();