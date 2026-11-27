var Re = Object.defineProperty;
var Le = (e, t, s) => t in e ? Re(e, t, {
    enumerable: !0,
    configurable: !0,
    writable: !0,
    value: s
}) : e[t] = s;
var ct = (e, t, s) => Le(e, typeof t != "symbol" ? t + "" : t, s);
import {
    bs as Ot,
    co as zt,
    bv as Be,
    cg as Te,
    aC as Gt,
    ax as Rt,
    cF as Zt,
    br as Oe,
    az as Lt,
    W as bt,
    bS as Ie,
    bR as Pe,
    Q as te,
    v as Mt,
    p as ke,
    x as Ne,
    e8 as We,
    ae as pt,
    a6 as vt,
    aJ as Ft,
    be as st,
    X as Ue,
    F as _e,
    b0 as je,
    q as De,
    ag as $e,
    e9 as ne,
    ct as Ge,
    aM as He,
    cr as Xe,
    ea as Pt,
    af as Ve,
    eb as yt,
    C as Bt,
    aL as St,
    am as xt,
    bT as Ke,
    aq as qe
} from "./codevember-DZnWM2p0.js";
import {
    s as $t,
    P as Ye
} from "./path-trace-uVngd3iX.js";
import {
    a as Je,
    s as Qe
} from "./index-AKKK5Nok.js";
import {
    ac as Ze,
    ad as ts,
    n as Xt,
    ae as es,
    af as oe,
    Q as ss,
    ag as ns,
    ah as ae,
    K as os,
    ai as as,
    aj as rs
} from "./tour-world-DBxwXE8r.js";
import "./three.module-DuJ7aB0h.js";
import "./MeshBVH-CMp-pX4V.js";
import "./data-url-C7upSYRT.js";
import "./device-BjAlnH9D.js";
import "./rng-CXptGRYr.js";
import "./bar-BISbbY9N.js";
import "./values-BVj0PxuC.js";
import "./list-C0AetvxT.js";
import "./cloud-volume-DnOXOMsP.js";
import "./cloud-noise-7u1VXvl-.js";
import "./BufferGeometryUtils-CCLN_Tpk.js";
const is = (e, t, s) => [(t - e.x0) / e.size, (s - e.z0) / e.size],
    re = new WeakMap;

function ie(e) {
    var n, o, u;
    let t = re.get(e);
    if (t) return t;
    const s = e;
    t = new te({
        fog: !1
    });
    const a = s.colorNode ? Mt(s.colorNode) : Mt(((n = s.color) == null ? void 0 : n.r) ?? 1, ((o = s.color) == null ? void 0 : o.g) ?? 1, ((u = s.color) == null ? void 0 : u.b) ?? 1);
    return t.colorNode = ke(Ne(a, Mt(0)), Mt(1 / 2.2)), s.opacityNode && (t.opacityNode = s.opacityNode), s.positionNode && (t.positionNode = s.positionNode), s.maskNode && (t.maskNode = s.maskNode), t.transparent = s.transparent, t.opacity = s.opacity, t.alphaTest = s.alphaTest, t.depthWrite = s.depthWrite, t.depthTest = !0, t.blending = We, t.side = pt, t.polygonOffset = s.polygonOffset, t.polygonOffsetFactor = s.polygonOffsetFactor, t.polygonOffsetUnits = s.polygonOffsetUnits, t.toneMapped = !1, re.set(e, t), t
}
async function Jt(e, t, s, a) {
    const n = new Lt;
    let o = 1 / 0,
        u = -1 / 0;
    for (const {
            mesh: m,
            material: g
        }
        of t) {
        m.updateWorldMatrix(!0, !1);
        const r = new bt(m.geometry, g ?? (Array.isArray(m.material) ? m.material.map(ie) : ie(m.material)));
        r.matrixAutoUpdate = !1, r.matrix.copy(m.matrixWorld), r.matrixWorldNeedsUpdate = !0, r.renderOrder = m.renderOrder, r.userData = m.userData, r.frustumCulled = !1, r.onBeforeRender = m.onBeforeRender, n.add(r), m.geometry.computeBoundingBox();
        const M = m.geometry.boundingBox;
        M && (o = Math.min(o, M.min.y + m.matrixWorld.elements[13]), u = Math.max(u, M.max.y + m.matrixWorld.elements[13]))
    }
    Number.isFinite(o) || (o = -100, u = 1e3);
    const c = s.size / 2,
        h = u + 50,
        d = new Ie(-c, c, c, -c, 1, h - o + 100);
    d.position.set(s.x0 + c, h, s.z0 + c), d.up.set(0, 0, -1), d.lookAt(s.x0 + c, o, s.z0 + c), d.updateMatrixWorld(), d.updateProjectionMatrix();
    const i = new Pe(a, a, {
            type: Rt,
            depthBuffer: !0
        }),
        l = e.getRenderTarget(),
        f = e.getClearAlpha();
    await e.compileAsync(n, d), e.setRenderTarget(i), e.setClearAlpha(0), e.clear(), e.render(n, d), e.setClearAlpha(f), e.setRenderTarget(l);
    const w = await e.readRenderTargetPixelsAsync(i, 0, 0, a, a);
    i.dispose();
    const p = new Uint8Array(a * a * 4),
        x = Math.floor(w.length / a);
    if (x === a * 4) p.set(w.subarray(0, p.length));
    else
        for (let m = 0; m < a; m++) p.set(w.subarray(m * x, m * x + a * 4), m * a * 4);
    return p
}
async function ce(e, t, s, a) {
    const n = await Jt(e, t.map(u => ({
        mesh: u
    })), s, a);
    for (let u = 3; u < n.length; u += 4) n[u] = 255;
    const o = new Ot(n, a, a, zt, Rt);
    return o.colorSpace = Zt, o.minFilter = o.magFilter = Gt, o.generateMipmaps = !1, o.needsUpdate = !0, o
}
async function le(e, t, s, a, n, o, u) {
    const c = await Jt(e, [{
            mesh: t,
            material: s[0]
        }, ...a.map(d => ({
            mesh: d.mesh,
            material: d.colour
        }))], n, o),
        h = await Jt(e, [{
            mesh: t,
            material: s[1]
        }, ...a.map(d => ({
            mesh: d.mesh,
            material: d.stands
        }))], n, o);
    return {
        sq: n,
        texels: o,
        colour: c,
        stands: h,
        tall: u
    }
}
const Vt = Float32Array.from({
    length: 256
}, (e, t) => (t / 255) ** 2.2);

function he(e, t, s, a) {
    const {
        sq: n,
        texels: o,
        colour: u,
        stands: c
    } = e, h = (t - n.x0) / n.size * o - .5, d = (s - n.z0) / n.size * o - .5;
    if (h < -.5 || d < -.5 || h > o - .5 || d > o - .5) return !1;
    const i = Math.min(o - 1, Math.max(0, Math.floor(h))),
        l = Math.min(o - 1, Math.max(0, Math.floor(d))),
        f = Math.min(o - 1, i + 1),
        w = Math.min(o - 1, l + 1),
        p = Math.min(1, Math.max(0, h - i)),
        x = Math.min(1, Math.max(0, d - l)),
        m = [(1 - p) * (1 - x), p * (1 - x), (1 - p) * x, p * x],
        g = [l * o + i, l * o + f, w * o + i, w * o + f];
    for (let r = 0; r < 6; r++) a[r] = 0;
    for (let r = 0; r < 4; r++) {
        const M = g[r] * 4;
        a[0] += Vt[u[M]] * m[r], a[1] += Vt[u[M + 1]] * m[r], a[2] += Vt[u[M + 2]] * m[r], a[3] += c[M] / 255 * m[r], a[4] += c[M + 1] / 255 * e.tall * m[r], a[5] += c[M + 2] / 255 * m[r]
    }
    return !0
}
async function cs(e, t, s) {
    const a = t.width,
        n = t.height,
        o = await e.readRenderTargetPixelsAsync(t, 0, 0, a, n),
        u = o instanceof Uint16Array,
        c = p => u ? Oe.fromHalfFloat(o[p]) : o[p],
        h = new Float32Array(a * n * 4);
    for (let p = 0; p < a * n * 4; p++) h[p] = Math.max(0, c(p)) * s;
    const d = (p, x) => {
            let m = 0,
                g = 0,
                r = 0;
            for (let S = p; S < x; S++)
                for (let E = 0; E < a; E += 4) {
                    const R = h[(S * a + E) * 4 + 2];
                    m += R, g += R * R, r++
                }
            const M = m / r;
            return g / r - M * M
        },
        i = Math.floor(n / 4),
        l = d(0, i) > d(n - i, n),
        f = new Float32Array(a * n * 4);
    for (let p = 0; p < n; p++) {
        const x = l ? n - 1 - p : p;
        f.set(h.subarray(x * a * 4, (x + 1) * a * 4), p * a * 4)
    }
    for (let p = 3; p < f.length; p += 4) f[p] = 1;
    const w = new Ot(f, a, n, zt, Be);
    return w.mapping = Te, w.minFilter = w.magFilter = Gt, w.generateMipmaps = !1, w.needsUpdate = !0, w
}
const ls = 56,
    hs = .4,
    us = 1.4,
    gt = 4096,
    kt = 2,
    fs = 1.2,
    ds = .8;
async function ps(e, t, s, a, n) {
    let o = 0;
    for (const T of t) {
        const V = T.geometry;
        o += (V.index ? V.index.count : V.attributes.position.count) / 3
    }
    if (!o) return null;
    const u = new Float32Array(o * 9),
        c = new Float32Array(o * 9),
        h = new Float32Array(o * 6),
        d = new Float32Array(o * 2),
        i = new Float32Array(o),
        l = [],
        f = new vt,
        w = new vt,
        p = new vt,
        x = new vt,
        m = new vt,
        g = new vt;
    let r = 0;
    for (let T = 0; T < t.length; T++) {
        const V = t[T];
        V.updateWorldMatrix(!0, !1);
        const ut = V.geometry,
            rt = ut.attributes.position,
            lt = ut.attributes.normal,
            Z = ut.index,
            it = (Z ? Z.count : rt.count) / 3,
            ht = new Uint32Array(it * 3);
        for (let at = 0; at < it; at++, r++) {
            const y = [0, 1, 2].map(O => Z ? Z.getX(at * 3 + O) : at * 3 + O);
            ht.set(y, at * 3), f.fromBufferAttribute(rt, y[0]).applyMatrix4(V.matrixWorld), w.fromBufferAttribute(rt, y[1]).applyMatrix4(V.matrixWorld), p.fromBufferAttribute(rt, y[2]).applyMatrix4(V.matrixWorld), u.set([f.x, f.y, f.z, w.x, w.y, w.z, p.x, p.y, p.z], r * 9);
            for (let O = 0; O < 3; O++) g.fromBufferAttribute(lt, y[O]).transformDirection(V.matrixWorld), c.set([g.x, g.y, g.z], r * 9 + O * 3);
            x.subVectors(w, f), m.subVectors(p, f);
            const v = Math.max(x.length(), 1e-6),
                k = m.dot(x) / v,
                C = x.cross(m).length() / v,
                K = Math.min(0, k);
            h.set([-K, 0, v - K, 0, k - K, C], r * 6), d[r * 2] = Math.max(v, k) - K, d[r * 2 + 1] = C;
            const q = Math.max(1, Math.hypot((f.x + w.x + p.x) / 3 - s.x, (f.y + w.y + p.y) / 3 - s.y, (f.z + w.z + p.z) / 3 - s.z));
            i[r] = Math.min(ls, Math.max(hs, a / q * us))
        }
        l.push({
            mesh: T,
            vertex: ht
        }), await n()
    }
    const M = new Float32Array(o * 2),
        S = new Uint32Array(o);
    let E = 1,
        R = gt;
    for (;;) {
        for (let Z = 0; Z < o; Z++) S[Z] = Z;
        const T = Z => d[Z * 2 + 1] * i[Z];
        S.sort((Z, it) => T(it) - T(Z));
        let V = 0,
            ut = 0,
            rt = 0,
            lt = !0;
        for (let Z = 0; Z < o; Z++) {
            const it = S[Z],
                ht = i[it] * E,
                at = Math.ceil(d[it * 2] * ht) + kt * 2,
                y = Math.ceil(d[it * 2 + 1] * ht) + kt * 2;
            if (at > gt || y > gt) {
                lt = !1;
                break
            }
            if (V + at > gt && (V = 0, ut += rt, rt = 0), ut + y > gt) {
                lt = !1;
                break
            }
            M[it * 2] = V + kt, M[it * 2 + 1] = ut + kt, V += at, rt = Math.max(rt, y)
        }
        if (lt) {
            const Z = ut + rt;
            for (; R / 2 >= Z && R > 256;) R /= 2;
            break
        }
        E *= .85, await n()
    }
    const D = o * 3,
        G = new Float32Array(D * 3),
        X = new Float32Array(D * 3),
        U = new Float32Array(D * 4),
        L = new Float32Array(D * 2),
        I = new Float32Array(D * 2),
        b = [0, 0, 0, 0, 0, 0];
    let P = 0,
        Y = 1 / 0;
    r = 0;
    for (const T of l) {
        const V = t[T.mesh].geometry,
            ut = V.attributes.color,
            rt = V.attributes.surface,
            lt = V.attributes.finish,
            Z = T.vertex.length / 3;
        for (let it = 0; it < Z; it++, r++) {
            const ht = i[r] * E;
            P = Math.max(P, ht), Y = Math.min(Y, ht);
            for (let v = 0; v < 3; v++) b[v * 2] = M[r * 2] + h[r * 6 + v * 2] * ht, b[v * 2 + 1] = M[r * 2 + 1] + h[r * 6 + v * 2 + 1] * ht, I[(r * 3 + v) * 2] = b[v * 2] / gt, I[(r * 3 + v) * 2 + 1] = b[v * 2 + 1] / R;
            const at = ms(b, kt * .9),
                y = T.vertex[it * 3];
            for (let v = 0; v < 3; v++) {
                const k = r * 3 + v,
                    C = at[v * 2],
                    K = at[v * 2 + 1];
                G.set([C / gt * 2 - 1, K / R * 2 - 1, 0], k * 3);
                const q = ws(b, C, K),
                    O = (z, W) => {
                        let N = 0;
                        for (let tt = 0; tt < 3; tt++) N += q[tt] * z.getComponent(T.vertex[it * 3 + tt], W);
                        return N
                    };
                for (let z = 0; z < 3; z++) X[k * 3 + z] = O(ut, z);
                for (let z = 0; z < 4; z++) U[k * 4 + z] = O(rt, z);
                L[k * 2] = lt.getX(y), L[k * 2 + 1] = O(lt, 1)
            }
        }
        await n()
    }
    const A = new Ft;
    A.setAttribute("position", new st(G, 3)), A.setAttribute("color", new st(X, 3)), A.setAttribute("surface", new st(U, 4)), A.setAttribute("finish", new st(L, 2));
    const F = new te({
            side: pt
        }),
        H = Ze(Ue("color", "vec3"), Mt(0, 1, 0), Mt(0, 0, 0), Mt(0, 1, 0), 1);
    F.vertexNode = _e(je.xy, 0, 1), F.colorNode = ke(De(H.albedo.mul(fs), Mt(ds)).max(Mt(0)), Mt(1 / 2.2)), F.depthTest = !1, F.depthWrite = !1, F.blending = $e, F.toneMapped = !1, F.fog = !1;
    const B = new bt(A, F);
    B.frustumCulled = !1;
    const _ = new Lt;
    _.add(B);
    const $ = new Pe(gt, R, {
            type: Rt,
            format: zt,
            depthBuffer: !1,
            generateMipmaps: !1
        }),
        J = new Ie(-1, 1, 1, -1, 0, 1),
        nt = e.getRenderTarget(),
        Q = e.getClearAlpha();
    await e.compileAsync(_, J), e.setRenderTarget($), e.setClearAlpha(0), e.clear(), e.render(_, J), e.setClearAlpha(Q), e.setRenderTarget(nt);
    const ot = await e.readRenderTargetPixelsAsync($, 0, 0, gt, R);
    $.dispose(), A.dispose(), F.dispose();
    const mt = ot.length / R,
        et = new Uint8Array(gt * R * 4);
    for (let T = 0; T < R; T++) et.set(ot.subarray((R - 1 - T) * mt, (R - 1 - T) * mt + gt * 4), T * gt * 4);
    for (let T = 3; T < et.length; T += 4) et[T] = 255;
    const j = new Ot(et, gt, R, zt, Rt);
    return j.colorSpace = Zt, j.minFilter = j.magFilter = Gt, j.generateMipmaps = !1, j.needsUpdate = !0, {
        positions: u,
        normals: c,
        uvs: I,
        from: l,
        map: j,
        finest: P,
        coarsest: Y
    }
}

function ms(e, t) {
    const s = [...e],
        a = (f, w) => Math.hypot(e[f * 2] - e[w * 2], e[f * 2 + 1] - e[w * 2 + 1]),
        n = a(1, 2),
        o = a(2, 0),
        u = a(0, 1),
        c = n + o + u || 1,
        h = (n * e[0] + o * e[2] + u * e[4]) / c,
        d = (n * e[1] + o * e[3] + u * e[5]) / c,
        i = (n + o + u) / 2,
        l = Math.sqrt(Math.max((i - n) * (i - o) * (i - u) / Math.max(i, 1e-9), 0));
    for (let f = 0; f < 3; f++) {
        const w = e[f * 2] - h,
            p = e[f * 2 + 1] - d,
            x = Math.hypot(w, p) || 1,
            m = t * Math.min(x / Math.max(l, 1e-6), 6) / x;
        s[f * 2] += w * m, s[f * 2 + 1] += p * m
    }
    return s
}

function ws(e, t, s) {
    const [a, n, o, u, c, h] = e, d = (u - h) * (a - c) + (c - o) * (n - h);
    if (Math.abs(d) < 1e-9) return [1 / 3, 1 / 3, 1 / 3];
    const i = ((u - h) * (t - c) + (c - o) * (s - h)) / d,
        l = ((h - n) * (t - c) + (a - c) * (s - h)) / d;
    return [i, l, 1 - i - l]
}

function Ht(e) {
    let t = Math.max(1, Math.floor(e) % 2147483646);
    return () => (t = t * 16807 % 2147483647, t / 2147483647)
}
const ue = (e, t, s) => .2126 * e + .7152 * t + .0722 * s;

function fe(e, t, s, a) {
    const n = [
        [
            [],
            [],
            []
        ],
        [
            [],
            [],
            []
        ]
    ];
    let o = 0,
        u = 0;
    for (let i = 0; i < a.length; i += 3) {
        let l = 0;
        for (let m = 0; m < 3; m++) l += s[a[i + m] * 4 + 3];
        const f = l / 3 >= .5 ? 1 : 0,
            [w, p, x] = n[f];
        for (let m = 0; m < 3; m++) {
            const g = a[i + m];
            w.push(e[g * 3], e[g * 3 + 1], e[g * 3 + 2]), p.push(t[g * 3], t[g * 3 + 1], t[g * 3 + 2]);
            const r = s[g * 4],
                M = s[g * 4 + 1],
                S = s[g * 4 + 2];
            x.push(r, M, S), f && (o += ue(r, M, S), u++)
        }
    }
    const c = u ? o / u : .8,
        h = n[1][2];
    for (let i = 0; i < h.length; i += 3) {
        const l = Math.max(1e-4, ue(h[i], h[i + 1], h[i + 2]));
        for (let f = 0; f < 3; f++) h[i + f] *= c / l
    }
    const d = ([i, l, f]) => i.length ? {
        positions: new Float32Array(i),
        normals: new Float32Array(l),
        colours: new Float32Array(f),
        index: Uint32Array.from({
            length: i.length / 3
        }, (w, p) => p)
    } : null;
    return {
        wood: d(n[0]),
        leaves: d(n[1]),
        leafLight: c
    }
}

function gs(e, t) {
    const s = Math.max(.05, t.aspect),
        a = e.positions,
        n = e.normals,
        o = Math.floor(a.length / 9),
        u = (A, F) => (F[0] = a[A * 3] * s, F[1] = a[A * 3 + 1], F[2] = a[A * 3 + 2] * s, F),
        c = (A, F) => {
            const H = n[A * 3] / s,
                B = n[A * 3 + 1],
                _ = n[A * 3 + 2] / s,
                $ = Math.hypot(H, B, _) || 1;
            return F[0] = H / $, F[1] = B / $, F[2] = _ / $, F
        },
        h = new Float64Array(o),
        d = [0, 0, 0],
        i = [0, 0, 0],
        l = [0, 0, 0];
    let f = 0;
    const w = [1 / 0, 1 / 0, 1 / 0],
        p = [-1 / 0, -1 / 0, -1 / 0];
    for (let A = 0; A < o; A++) {
        u(A * 3, d), u(A * 3 + 1, i), u(A * 3 + 2, l);
        const F = i[0] - d[0],
            H = i[1] - d[1],
            B = i[2] - d[2],
            _ = l[0] - d[0],
            $ = l[1] - d[1],
            J = l[2] - d[2];
        f += Math.hypot(H * J - B * $, B * _ - F * J, F * $ - H * _) / 2, h[A] = f;
        for (const nt of [d, i, l])
            for (let Q = 0; Q < 3; Q++) w[Q] = Math.min(w[Q], nt[Q]), p[Q] = Math.max(p[Q], nt[Q])
    }
    const x = o ? Math.max(.02, (p[0] - w[0] + (p[2] - w[2]) + (p[1] - w[1])) / 6) : .1,
        m = Math.min(t.most, Math.round(f * t.density)),
        g = Ht(t.seed),
        r = t.spray % 2 * .5,
        M = (1 - Math.floor(t.spray / 2)) * .5,
        S = new Float32Array(m * 12),
        E = new Float32Array(m * 12),
        R = new Float32Array(m * 8),
        D = new Float32Array(m * 12),
        G = new Uint32Array(m * 6),
        X = () => {
            const A = g() * f;
            let F = 0,
                H = o - 1;
            for (; F < H;) {
                const B = F + H >> 1;
                h[B] < A ? F = B + 1 : H = B
            }
            return F
        },
        U = [0, 0, 0],
        L = [0, 0, 0],
        I = [0, 0, 0],
        b = [
            [-1, -1],
            [1, -1],
            [1, 1],
            [-1, 1]
        ];
    for (let A = 0; A < m; A++) {
        const F = X();
        let H = g(),
            B = g();
        H + B > 1 && (H = 1 - H, B = 1 - B);
        const _ = 1 - H - B;
        U[0] = U[1] = U[2] = 0, L[0] = L[1] = L[2] = 0;
        for (const [N, tt] of [
                [0, _],
                [1, H],
                [2, B]
            ]) {
            u(F * 3 + N, I);
            for (let ft = 0; ft < 3; ft++) U[ft] += I[ft] * tt;
            c(F * 3 + N, I);
            for (let ft = 0; ft < 3; ft++) L[ft] += I[ft] * tt
        }
        const $ = Math.hypot(L[0], L[1], L[2]) || 1;
        for (let N = 0; N < 3; N++) L[N] /= $;
        const J = -.13 * Math.pow(g(), 1.6) + .025 * g();
        for (let N = 0; N < 3; N++) U[N] += L[N] * J * x;
        let nt = L[0] + (g() - .5) * .9,
            Q = L[1] + .55 + (g() - .5) * .9,
            ot = L[2] + (g() - .5) * .9;
        const mt = Math.hypot(nt, Q, ot) || 1;
        nt /= mt, Q /= mt, ot /= mt;
        let et, j, T;
        Math.abs(Q) < .95 ? (et = ot, j = 0, T = -nt) : (et = 0, j = -ot, T = Q);
        const V = Math.hypot(et, j, T) || 1;
        et /= V, j /= V, T /= V;
        const ut = j * ot - T * Q,
            rt = T * nt - et * ot,
            lt = et * Q - j * nt,
            Z = g() * Math.PI * 2,
            it = t.card / 2 * (.75 + g() * .5),
            ht = Math.cos(Z) * it,
            at = Math.sin(Z) * it,
            y = [et * ht + ut * at, j * ht + rt * at, T * ht + lt * at],
            v = [ut * ht - et * at, rt * ht - j * at, lt * ht - T * at],
            k = g() < .5,
            C = (.78 + g() * .34) * (1 + J * 1.2),
            K = (g() - .5) * .08;
        let q = nt * s,
            O = Q,
            z = ot * s;
        const W = Math.hypot(q, O, z) || 1;
        q /= W, O /= W, z /= W, b.forEach(([N, tt], ft) => {
            const dt = A * 4 + ft;
            S[dt * 3] = (U[0] + y[0] * N + v[0] * tt) / s, S[dt * 3 + 1] = U[1] + y[1] * N + v[1] * tt, S[dt * 3 + 2] = (U[2] + y[2] * N + v[2] * tt) / s, E[dt * 3] = q, E[dt * 3 + 1] = O, E[dt * 3 + 2] = z;
            const Nt = k ? 1 - (N + 1) / 2 : (N + 1) / 2;
            R[dt * 2] = r + Nt * .5, R[dt * 2 + 1] = M + (tt + 1) / 2 * .5, D[dt * 3] = C * (1 + K), D[dt * 3 + 1] = C, D[dt * 3 + 2] = C * (1 - K)
        }), G.set([A * 4, A * 4 + 1, A * 4 + 2, A * 4, A * 4 + 2, A * 4 + 3], A * 6)
    }
    const P = new Float32Array(a.length);
    for (let A = 0; A < a.length / 3; A++) u(A, I), c(A, L), P[A * 3] = (I[0] - L[0] * x * .16) / s, P[A * 3 + 1] = I[1] - L[1] * x * .16, P[A * 3 + 2] = (I[2] - L[2] * x * .16) / s;
    const Y = {
        positions: P,
        normals: e.normals.slice(),
        colours: new Float32Array(a.length).fill(1),
        index: e.index.slice()
    };
    return {
        cards: {
            positions: S,
            normals: E,
            colours: D,
            uvs: R,
            index: G
        },
        heart: Y,
        count: m
    }
}
const Ce = {
        canopy: 0,
        layered: 0,
        columnar: 1,
        emergent: 0,
        bamboo: 2,
        bush: 1,
        fruit: 0,
        mango: 0,
        golden: 0,
        spruce: 2,
        fir: 2,
        oak: 0,
        olive: 1,
        maple: 0,
        lollipop: 0,
        oval: 1,
        poplar: 1,
        cypress: 2,
        birch: 1,
        willow: 2,
        acacia: 3,
        sapling: 1,
        shrub: 1
    },
    Tt = (e, t, s) => {
        const a = Math.min(1, Math.max(0, (s - e) / (t - e)));
        return a * a * (3 - 2 * a)
    };

function ys(e, t, s, a) {
    const n = Math.min(t - 1, Math.max(0, s * t - .5)),
        o = Math.min(t - 1, Math.max(0, a * t - .5)),
        u = Math.floor(n),
        c = Math.floor(o),
        h = Math.min(t - 1, u + 1),
        d = Math.min(t - 1, c + 1),
        i = n - u,
        l = o - c,
        f = (w, p) => e[p * t + w] / 255;
    return (f(u, c) * (1 - i) + f(h, c) * i) * (1 - l) + (f(u, d) * (1 - i) + f(h, d) * i) * l
}

function Ms(e, t, s) {
    if (s <= 0) return Tt(.1, .5, e);
    const a = t * e * 1.05 + Tt(.02, .1, e) * .03;
    return Tt(s - .08, s + .02, a) * Tt(.015, .06, e)
}

function xs(e, t, s, a, n) {
    for (let o = 0; o < 16; o++) a[n + o] = o < 12 && o % 4 !== 3 ? e[t + o] * s : e[t + o]
}

function Qt(e, t, s, a, n, o, u, c, h, d = 0, i = 0) {
    const l = Math.cos(o),
        f = Math.sin(o);
    e[t] = l * u, e[t + 1] = 0, e[t + 2] = -f * u, e[t + 3] = 0, e[t + 4] = d * c, e[t + 5] = c, e[t + 6] = i * c, e[t + 7] = 0, e[t + 8] = f * h, e[t + 9] = 0, e[t + 10] = l * h, e[t + 11] = 0, e[t + 12] = s, e[t + 13] = a, e[t + 14] = n, e[t + 15] = 1
}
const Dt = .55;

function bs(e, t) {
    const s = [0, .3, .58, .82],
        a = [];
    for (let n = 0; n < e; n++) {
        const o = Ht(911 + n * 37),
            u = [],
            c = [],
            h = [],
            d = [];
        for (let i = 0; i < t.blades; i++) {
            const l = (i + o() * .8) / t.blades * Math.PI * 2,
                f = .2 + o() * .8,
                w = .35 + o() * .65,
                p = 1 + (o() - .5) * t.jitter,
                x = .75 + o() * .5,
                m = Math.cos(l),
                g = Math.sin(l),
                r = -g,
                M = m,
                S = f * t.spread / Dt,
                E = Math.sqrt(o()) * (t.fill ?? 0) / Dt,
                R = o() * Math.PI * 2,
                D = Math.cos(R) * E,
                G = Math.sin(R) * E,
                X = _ => {
                    const $ = _ * x * (1 - _ * _ * .15),
                        J = w * t.lean * x * (_ * .4 + _ * _ * .6);
                    return [D + m * (S + J), $, G + g * (S + J)]
                },
                U = t.width / Dt,
                L = u.length / 3,
                I = _ => {
                    const $ = p * (1 - t.feet + t.feet * Math.pow(_, .7)),
                        J = _ * _ * t.tips;
                    return [$ * (1 + .3 * J), $ * (1 + .25 * J), $ * (1 - .1 * J)]
                },
                b = m * .3,
                P = g * .3,
                Y = Math.hypot(b, .7, P);
            for (const _ of s) {
                const [$, J, nt] = X(_), Q = U * Math.pow(1 - _, .8) / 2;
                for (const ot of [-1, 1]) u.push($ + r * Q * ot, J, nt + M * Q * ot), c.push(b / Y, .7 / Y, P / Y), h.push(...I(_))
            }
            const [A, F, H] = X(1);
            u.push(A, F, H), c.push(b / Y, .7 / Y, P / Y), h.push(...I(1));
            for (let _ = 0; _ < s.length - 1; _++) {
                const $ = L + _ * 2;
                d.push($, $ + 2, $ + 1, $ + 1, $ + 2, $ + 3)
            }
            const B = L + (s.length - 1) * 2;
            d.push(B, B + 2, B + 1)
        }
        a.push({
            positions: new Float32Array(u),
            normals: new Float32Array(c),
            colours: new Float32Array(h),
            index: new Uint32Array(d)
        })
    }
    return a
}

function As(e, t, s, a) {
    const n = Array.from({
            length: a
        }, () => []),
        o = [
            [],
            [],
            []
        ],
        u = new Float32Array(e.count);
    for (let i = 0; i < e.count; i++) {
        const l = e.look[i * 4 + 3];
        if (!(l > .02)) continue;
        const f = e.roots[i * 4],
            w = e.roots[i * 4 + 1],
            p = e.roots[i * 4 + 2],
            x = Math.hypot(f - t[0], w - t[1], p - t[2]);
        if (x > s) continue;
        const m = e.shape[i * 4] * Math.sqrt(l) * (1 - Tt(s * .75, s, x));
        if (!(m > .01)) continue;
        u[i] = m, n[i % a].push(i);
        const g = Math.round(e.shape[i * 4 + 1]);
        g >= 1 && g <= 3 && o[g - 1].push(i)
    }
    let c = 0;
    const h = n.map(i => {
            const l = new Float32Array(i.length * 16),
                f = new Float32Array(i.length * 3);
            return i.forEach((w, p) => {
                const x = u[w] / Dt;
                Qt(l, p * 16, e.roots[w * 4], e.roots[w * 4 + 1], e.roots[w * 4 + 2], -e.dice[w * 4], x, x, x, e.shape[w * 4 + 2], e.shape[w * 4 + 3]), f[p * 3] = e.look[w * 4], f[p * 3 + 1] = e.look[w * 4 + 1], f[p * 3 + 2] = e.look[w * 4 + 2]
            }), c += i.length, {
                matrix: l,
                colour: f,
                count: i.length
            }
        }),
        d = o.map(i => {
            const l = new Float32Array(i.length * 16);
            return i.forEach((f, w) => {
                const p = u[f];
                Qt(l, w * 16, e.roots[f * 4] + e.shape[f * 4 + 2] * p, e.roots[f * 4 + 1] + p * 1.02, e.roots[f * 4 + 2] + e.shape[f * 4 + 3] * p, e.dice[f * 4], e.flowerSize, e.flowerSize, e.flowerSize)
            }), {
                matrix: l,
                count: i.length
            }
        });
    return {
        templates: h,
        flowers: d,
        count: c
    }
}

function vs(e, t = [0, 0, 0]) {
    const s = Math.floor((e + .5) / 65536),
        a = e - s * 65536,
        n = Math.floor((a + .5) / 256),
        o = a - n * 256;
    return t[0] = (s / 255) ** 2, t[1] = (n / 255) ** 2, t[2] = (o / 255) ** 2, t
}

function Ss(e, t) {
    const s = Math.sin(e * 12.9898 + t * 78.233) * 43758.55;
    return (s - Math.floor(s)) * Math.PI * 2
}

function Fs(e, t, s, a, n) {
    const o = e < n.full ? 1 : Math.pow(n.full / Math.max(e, 1), n.thinning),
        u = Math.min(1, Math.max(0, (o - s) / (o * .3 + .02))),
        c = 1 - Tt(n.reach * .75, n.reach, e),
        h = t / (e * n.pixel),
        d = Tt(n.fadePixels * .5, n.fadePixels, h);
    return u * c * d * a
}
const wt = 1024;
let At = null;

function Ts() {
    if (At) return At;
    const e = document.createElement("canvas");
    e.width = e.height = wt;
    const t = e.getContext("2d"),
        s = wt / 2,
        a = Ht(19),
        n = (h, d, i, l, f, w) => {
            t.save(), t.translate(h, d), t.rotate(i);
            const p = Math.round(205 + w * 50);
            t.fillStyle = `rgb(${p-8}, ${p}, ${p-18})`, t.beginPath(), t.moveTo(0, 0), t.bezierCurveTo(f, -l * .25, f * .9, -l * .8, 0, -l), t.bezierCurveTo(-f * .9, -l * .8, -f, -l * .25, 0, 0), t.fill(), t.strokeStyle = "rgba(150, 165, 120, 0.55)", t.lineWidth = Math.max(1, f * .08), t.beginPath(), t.moveTo(0, 0), t.lineTo(0, -l * .97), t.stroke(), t.lineWidth = Math.max(.6, f * .035);
            for (let x = 1; x < 6; x++) {
                const m = -l * (x / 6.5);
                t.beginPath(), t.moveTo(0, m), t.lineTo(f * .65, m - l * .08), t.moveTo(0, m), t.lineTo(-f * .65, m - l * .08), t.stroke()
            }
            t.restore()
        };
    [(h, d) => {
        for (let i = 0; i < 7; i++) {
            const l = (i / 6 - .5) * 2.6 + (a() - .5) * .3;
            n(h, d + s * .38, l, s * (.5 + a() * .2), s * .13, a())
        }
    }, (h, d) => {
        for (let i = 0; i < 38; i++) {
            const l = Math.sqrt(a()) * s * .36,
                f = a() * Math.PI * 2;
            n(h + Math.cos(f) * l, d + Math.sin(f) * l, a() * Math.PI * 2, s * .14, s * .05, a())
        }
    }, (h, d) => {
        for (let i = 0; i < 11; i++) {
            const l = (i / 10 - .5) * 2.2 + Math.PI + (a() - .5) * .3;
            n(h, d - s * .3, l, s * (.55 + a() * .2), s * .05, a())
        }
    }, (h, d) => {
        for (let i = 0; i < 3; i++) {
            const l = (i - 1) * .6 + (a() - .5) * .2,
                f = Math.sin(l),
                w = -Math.cos(l);
            for (let p = 1; p < 10; p++) {
                const x = p / 10 * s * .8,
                    m = h + f * x,
                    g = d + s * .4 + w * x;
                n(m, g, l + 1.25, s * .12, s * .035, a()), n(m, g, l - 1.25, s * .12, s * .035, a())
            }
        }
    }].forEach((h, d) => h(d % 2 * s + s / 2, Math.floor(d / 2) * s + s / 2));
    const {
        data: u
    } = t.getImageData(0, 0, wt, wt), c = new Uint8Array(wt * wt * 4);
    for (let h = 0; h < wt; h++) c.set(u.subarray((wt - 1 - h) * wt * 4, (wt - h) * wt * 4), h * wt * 4);
    return At = new Ot(c, wt, wt, zt, Rt), At.colorSpace = Zt, At.minFilter = At.magFilter = Gt, At.needsUpdate = !0, At
}
const Is = 4,
    Ps = 4,
    ks = 8,
    de = 4,
    Wt = {
        plants: 1.6,
        leaves: 5,
        width: .2,
        lean: .75
    },
    Ee = e => `${e.crop?"c":"g"}:${e.leg}:${e.wide}:${e.corner}:${e.variant}`;

function Cs(e, t) {
    const s = Ht(7919 + e.variant * 104729 + Math.round(e.leg * 64) * 31 + e.wide * 977 + (e.crop ? 15485863 : 0)),
        a = 2 ** e.wide,
        n = e.leg * e.leg / 2,
        o = [],
        u = [],
        c = [],
        h = [],
        d = (e.crop ? Wt.width : t.width) * a,
        i = e.crop ? Wt.leaves : 1,
        l = Math.max(3, Math.round((e.crop ? Wt.plants : t.density) * n / a)),
        f = e.crop ? Wt.lean : t.lean,
        w = e.wide <= 1 ? [0, .45, .8] : [0];
    for (let p = 0; p < l; p++) {
        const x = Math.sqrt(s()),
            m = s(),
            g = 1 - x,
            r = x * (1 - m),
            M = x * m,
            S = s(),
            E = S < g ? 0 : S < g + r ? 1 : 2,
            R = 1 + (s() - .5) * t.jitter * 2,
            D = 1 + (s() * 2 - 1) * t.variety;
        for (let G = 0; G < i; G++) {
            const X = e.crop ? (G + s() * .7) / i * Math.PI * 2 : s() * Math.PI * 2,
                U = .35 + s() * .65,
                L = D * (e.crop ? .7 + s() * .45 : 1),
                I = R * (1 + (s() - .5) * t.jitter);
            if (E !== e.corner) continue;
            const b = Math.cos(X),
                P = Math.sin(X),
                Y = -P,
                A = b,
                F = U * f * (e.crop ? .9 : .5) * L,
                H = j => {
                    const T = j * L * (1 - j * j * .15),
                        V = F * (j * .4 + j * j * .6);
                    return [r + b * V / e.leg, T, M + P * V / e.leg]
                },
                B = j => {
                    const T = I * (1 - t.feet + t.feet * Math.pow(j, .7)),
                        V = j * j * t.tips;
                    return [T * (1 + .3 * V), T * (1 + .25 * V), T * (1 - .1 * V)]
                },
                _ = b * .3,
                $ = P * .3,
                J = Math.hypot(_, .7, $),
                nt = o.length / 3;
            for (const j of w) {
                const [T, V, ut] = H(j), rt = d * Math.pow(1 - j, .8) / 2 / e.leg;
                for (const lt of [-1, 1]) o.push(T + Y * rt * lt, V, ut + A * rt * lt), u.push(_ / J, .7 / J, $ / J), c.push(...B(j))
            }
            const [Q, ot, mt] = H(1);
            o.push(Q, ot, mt), u.push(_ / J, .7 / J, $ / J), c.push(...B(1));
            for (let j = 0; j < w.length - 1; j++) {
                const T = nt + j * 2;
                h.push(T, T + 2, T + 1, T + 1, T + 2, T + 3)
            }
            const et = nt + (w.length - 1) * 2;
            h.push(et, et + 2, et + 1)
        }
    }
    return {
        positions: new Float32Array(o),
        normals: new Float32Array(u),
        colours: new Float32Array(c),
        index: new Uint32Array(h)
    }
}

function Es(e) {
    let t = e.detail;
    for (;;) {
        const s = zs(e, t, t < 4 ? 1 / 0 : e.most);
        if (s) return {
            ...s,
            detail: t
        };
        t *= .75
    }
}

function zs(e, t, s) {
    const a = new Map;
    let n = 0,
        o = 0;
    const u = e.step / Is,
        c = e.step * Ps,
        [h, d, i] = e.eye,
        l = new Float32Array(6),
        f = new Map,
        w = Math.round(e.size / u) + 1,
        p = (r, M) => {
            const S = Math.round(M / u) * w + Math.round(r / u);
            let E = f.get(S);
            if (E) return E;
            const R = Math.min(e.size - .05, Math.max(.05, r)),
                D = Math.min(e.size - .05, Math.max(.05, M));
            e.fields(R, D, l);
            const G = e.heightAt(r, M),
                X = Math.hypot(r - h, G - d, M - i),
                U = l[5] >= .75,
                L = l[5] >= .25,
                I = 1 - (U ? e.nearCrops(X) : e.nearGrass(X)),
                b = Math.min(1, Math.max(0, l[3])) * I;
            return E = new Float32Array(8), E[0] = r, E[1] = G, E[2] = M, E[3] = l[0] * (L ? e.cropLift : e.lift[0]), E[4] = l[1] * (L ? e.cropLift : e.lift[1]), E[5] = l[2] * (L ? e.cropLift : e.lift[2]), E[6] = b > .03 && X <= e.reach ? l[4] * Math.sqrt(b) : 0, E[7] = U ? 1 : 0, f.set(S, E), E
        },
        x = (r, M, S, E, R, D) => {
            const G = [r, M, S];
            for (let X = 0; X < 3; X++) {
                const U = G[X];
                if (!(U[6] > .03)) continue;
                const L = {
                        crop: U[7] > .5,
                        leg: E,
                        wide: U[7] > .5 ? Math.max(0, R - 1) : R,
                        corner: X,
                        variant: D
                    },
                    I = Ee(L);
                let b = a.get(I);
                b || (b = {
                    key: L,
                    matrix: [],
                    colour: []
                }, a.set(I, b)), b.matrix.push(M[0] - r[0], M[1] - r[1], M[2] - r[2], 0, 0, U[6], 0, 0, S[0] - r[0], S[1] - r[1], S[2] - r[2], 0, r[0], r[1], r[2], 1), b.colour.push(U[3], U[4], U[5]), n++
            }
        };
    let m = !1;
    const g = (r, M, S) => {
        if (m || r >= e.size - 1e-6 || M >= e.size - 1e-6) return;
        const E = r + S / 2,
            R = M + S / 2,
            D = e.heightAt(Math.min(e.size - .05, E), Math.min(e.size - .05, R)),
            G = S * .71,
            X = Math.hypot(E - h, D - d, R - i);
        if (X - G > e.reach || !e.seen(E, D, R, G + S * .25 + 3)) return;
        const U = Math.max(1, X - G),
            L = r + S <= e.size + 1e-6 && M + S <= e.size + 1e-6;
        if (S > u * 1.001 && (!L || S > U / t)) {
            const B = S / 2;
            g(r, M, B), g(r + B, M, B), g(r, M + B, B), g(r + B, M + B, B);
            return
        }
        if (!L) return;
        const I = p(r, M),
            b = p(r + S, M),
            P = p(r, M + S),
            Y = p(r + S, M + S);
        if (!(I[6] > .03 || b[6] > .03 || P[6] > .03 || Y[6] > .03)) return;
        const A = Math.min(ks, Math.max(0, Math.ceil(Math.log2(.9 * X / (e.focal * e.width))))),
            F = Math.round(r / u) * 73856093 + Math.round(M / u) * 19349663,
            H = Math.abs(F) % de;
        x(I, b, P, S, A, H), x(Y, P, b, S, A, (H + 1) % de), o += 2, n > s && (m = !0)
    };
    for (let r = 0; r < e.size - 1e-6; r += c)
        for (let M = 0; M < e.size - 1e-6; M += c) g(M, r, c);
    return m ? null : {
        lists: a,
        instances: n,
        tiles: o
    }
}
const pe = (e, t, s) => {
    const a = Math.min(1, Math.max(0, (s - e) / (t - e)));
    return a * a * (3 - 2 * a)
};

function me(e, t) {
    if (e >= t.reach) return 0;
    const s = e < t.full ? 1 : Math.pow(t.full / Math.max(e, 1), t.thinning),
        a = 1 - pe(t.reach * t.from, t.reach, e),
        n = t.tall / (Math.max(e, 1) * t.pixel),
        o = pe(t.fadePixels * .5, t.fadePixels, n);
    return s * a * o
}
const Rs = 4096,
    we = 60,
    Et = [.35, .6, 1, 1.6, 2],
    Ls = e => {
        let t = 0;
        for (let s = 1; s < Et.length; s++) Math.abs(Et[s] - e) < Math.abs(Et[t] - e) && (t = s);
        return t
    },
    Bs = ts.tin,
    ge = 8,
    ye = [3.4, 2.8, 3.2],
    Os = .5,
    Ns = .8,
    Ws = .85,
    Us = 2,
    _s = 60,
    js = 10,
    Kt = (e, t, s) => new Bt().setRGB(e ** 2.2, t ** 2.2, s ** 2.2);

function It(e, t) {
    const s = new Ft;
    s.setAttribute("position", new st(e.positions.slice(), 3)), s.setAttribute("normal", new st(e.normals.slice(), 3)), s.setAttribute("color", new st(e.colours.slice(), 3)), e.uvs && s.setAttribute("uv", new st(e.uvs.slice(), 2)), s.setIndex(new st(e.index.slice(), 1));
    for (const [a, n, o] of t ?? []) s.addGroup(a, n, o);
    return s.computeBoundingSphere(), s
}

function Me(e, t) {
    const s = e.positions.length / 3,
        a = (o, u) => {
            const c = new Float32Array(o.length + u.length);
            return c.set(o), c.set(u, o.length), c
        },
        n = new Uint32Array(e.index.length + t.index.length);
    n.set(e.index);
    for (let o = 0; o < t.index.length; o++) n[e.index.length + o] = t.index[o] + s;
    return {
        positions: a(e.positions, t.positions),
        normals: a(e.normals, t.normals),
        colours: a(e.colours, t.colours),
        uvs: a(e.uvs ?? new Float32Array(e.positions.length / 3 * 2), t.uvs ?? new Float32Array(t.positions.length / 3 * 2)),
        index: n
    }
}
const xe = new Map;

function be(e) {
    const t = e.index ? Uint32Array.from(e.index.array) : Uint32Array.from({
        length: e.attributes.position.count
    }, (s, a) => a);
    return {
        positions: e.attributes.position.array,
        normals: e.attributes.normal.array,
        colours: e.attributes.color.array,
        index: t
    }
}

function Ds(e) {
    let t = xe.get(e);
    if (t) return t;
    const s = be(oe(e, !1)),
        a = fe(s.positions, s.normals, s.colours, s.index),
        n = be(oe(e, !0)),
        o = fe(n.positions, n.normals, n.colours, n.index),
        u = o.wood && o.leaves ? Me(o.wood, o.leaves) : o.leaves ?? o.wood,
        c = ss.species[e],
        h = Ce[e];
    let d = null;
    const i = [0, 0];
    if (h !== void 0 && a.leaves) {
        const l = Math.max(2, (c.low + c.high) / 2),
            f = (m, g, r, M) => gs(a.leaves, {
                spray: h,
                card: m / l,
                density: g / (m / l) ** 2,
                most: r,
                aspect: c.across,
                seed: M
            }),
            w = f(Ws, 2.6, 9e3, 7 + e.length * 131),
            p = f(Us, 2, 2500, 11 + e.length * 97);
        i[0] = w.count, i[1] = p.count;
        const x = m => {
            const g = Me(m.cards, m.heart);
            return It(g, [
                [0, m.cards.index.length, 0],
                [m.cards.index.length, m.heart.index.length, 1]
            ])
        };
        d = [x(w), x(p)]
    }
    return t = {
        wood: a.wood && It(a.wood),
        leaves: a.leaves && It(a.leaves),
        far: It(u),
        leafLight: a.leafLight,
        cards: d,
        cardCounts: i
    }, xe.set(e, t), t
}
let Ut = null,
    Ct = {
        key: "",
        geometries: new Map
    };
const Ae = 2048,
    $s = 32e4;
let qt = null,
    _t = null;

function Gs() {
    if (qt) return qt;
    const e = new Ft,
        t = [0, .05, -1, 1, 0, 0, 0, -.05, 1, -1, 0, 0];
    return e.setAttribute("position", new st(new Float32Array(t), 3)), e.setAttribute("normal", new st(new Float32Array([0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0]), 3)), e.setIndex([0, 1, 2, 0, 2, 3]), qt = e, e
}

function Hs() {
    return _t || (_t = ns().map(e => {
        const t = e.positions,
            s = e.parts,
            a = [];
        for (let n = 0; n < 3; n++) {
            const o = [],
                u = [],
                c = [];
            for (let h = 0; h < e.index.length; h += 3) {
                const d = e.index[h],
                    i = s[d];
                if (i - Math.floor(i / 3) * 3 !== n) continue;
                const l = i >= rs - .5,
                    f = i >= as - .5;
                for (let w = 0; w < 3; w++) {
                    const p = e.index[h + w],
                        x = t[p * 3],
                        m = t[p * 3 + 2],
                        g = t[p * 3 + 1];
                    o.push(x, m, g);
                    let r = 0,
                        M = 1,
                        S = 0;
                    if (!l) {
                        const R = f ? 1.6 : .9;
                        r = x * R, S = g * R;
                        const D = Math.hypot(r, 1, S);
                        r /= D, M = 1 / D, S /= D
                    }
                    u.push(r, M, S);
                    const E = f ? 1 : .62 + .38 * Math.min(1, Math.max(0, m * 1.4));
                    c.push(E, E, E)
                }
            }
            if (!o.length) {
                a.push(null);
                continue
            }
            a.push(It({
                positions: new Float32Array(o),
                normals: new Float32Array(u),
                colours: new Float32Array(c),
                index: Uint32Array.from({
                    length: o.length / 3
                }, (h, d) => d)
            }))
        }
        return a
    }), _t)
}
async function Xs(e) {
    var Z, it, ht, at;
    const {
        board: t,
        renderer: s,
        camera: a,
        focal: n,
        settings: o,
        status: u,
        pause: c
    } = e, h = t.view, d = t.board;
    if (!h || !d) throw new Error("No board yet");
    const i = new Lt,
        l = [],
        f = {
            triangles: 0,
            instances: 0,
            lights: 1,
            trees: [0, 0, 0],
            tufts: 0,
            meadow: 0,
            plants: 0,
            buildings: 0
        },
        w = new Lt,
        p = new ne({
            colorWrite: !1,
            side: pt
        });
    l.push(p);
    const x = new Map,
        m = y => {
            const {
                map: v,
                alphaTest: k
            } = y;
            if (!v || !(k > 0)) return p;
            let C = x.get(v);
            return C || (C = new ne({
                map: v,
                alphaTest: k,
                colorWrite: !1,
                side: pt
            }), x.set(v, C), l.push(C)), C
        },
        g = (y, v = 1, k = !0) => {
            i.add(y);
            const C = y.geometry,
                K = (C.index ? C.index.count : C.attributes.position.count) / 3;
            if (f.triangles += K * v, f.instances += v, !k) return;
            const q = Array.isArray(y.material) ? y.material.map(m) : m(y.material);
            let O;
            if (y instanceof St) {
                const z = new St(C, q, y.count);
                z.instanceMatrix = y.instanceMatrix, O = z
            } else O = new bt(C, q);
            O.position.copy(y.position), O.frustumCulled = !1, w.add(O)
        },
        r = a.position.clone();
    a.updateMatrixWorld();
    const M = new Ge().setFromProjectionMatrix(new He().multiplyMatrices(a.projectionMatrix, a.matrixWorldInverse)),
        S = new Ke,
        E = (y, v, k, C) => (S.center.set(y, v, k), S.radius = C + we, M.intersectsSphere(S));
    u("the sky", .02);
    const R = await cs(s, t.sky.panoramaTarget, t.sky.environmentIntensity * o.sky);
    l.push(R), i.environment = R;
    const D = new Ot(new Uint8Array(4), 1, 1);
    D.mapping = Te, D.needsUpdate = !0, l.push(D), i.background = D;
    const G = new Xe;
    G.color.copy(h.sun.color), G.intensity = h.sun.intensity * o.sun, G.position.copy(h.sun.position), G.target.position.copy(h.sun.target.position), i.add(G, G.target), G.updateMatrixWorld(), G.target.updateMatrixWorld(), await c();
    const X = h.traceable(),
        U = (Z = t.steads) == null ? void 0 : Z.traceable(),
        L = (it = t.roads) == null ? void 0 : it.traceable(),
        I = [X.ground];
    t.shown.homesteads && U && I.push(...U.patches), t.shown.roads && L && I.push(...L.ribbons), I.push(X.water);
    const b = {
        x0: 0,
        z0: 0,
        size: d.size
    };
    u("the ground’s paint, far", .05);
    const P = (ht = t.steads) == null ? void 0 : ht.fieldTone;
    P && (P.value = Os);
    let Y, A, F;
    try {
        Y = await ce(s, I, b, Rs), l.push(Y), await c();
        const y = ((at = t.camera) == null ? void 0 : at.centre) ?? new vt(d.size / 2, 0, d.size / 2),
            v = y.clone().lerp(new vt(r.x, y.y, r.z), .3),
            k = Math.min(d.size / 2, Math.max(140, r.distanceTo(y) * .85));
        F = {
            x0: v.x - k,
            z0: v.z - k,
            size: k * 2
        }, u("the ground’s paint, near", .12), A = await ce(s, I, F, o.groundTexels), l.push(A)
    } finally {
        P && (P.value = 1)
    }
    await c(), u("the ground", .2);
    const H = X.ground.geometry,
        B = H.attributes.position.array,
        _ = H.attributes.normal.array,
        $ = H.index.array,
        J = y => {
            const v = B[y * 3],
                k = B[y * 3 + 2];
            return v >= F.x0 && v <= F.x0 + F.size && k >= F.z0 && k <= F.z0 + F.size
        },
        nt = [],
        Q = [];
    for (let y = 0; y < $.length; y += 3) {
        const v = $[y],
            k = $[y + 1],
            C = $[y + 2];
        (J(v) && J(k) && J(C) ? nt : Q).push(v, k, C)
    }
    const ot = (y, v, k) => {
        if (!y.length) return;
        const C = new Ft;
        C.setAttribute("position", new st(B.slice(), 3)), C.setAttribute("normal", new st(_.slice(), 3));
        const K = new Float32Array(B.length / 3 * 2);
        for (let O = 0; O < B.length / 3; O++) {
            const [z, W] = is(v, B[O * 3], B[O * 3 + 2]);
            K[O * 2] = z, K[O * 2 + 1] = W
        }
        C.setAttribute("uv", new st(K, 2)), C.setIndex(new st(Uint32Array.from(y), 1));
        const q = new yt({
            map: k,
            roughness: .92,
            metalness: 0
        });
        l.push(C, q), g(new bt(C, q))
    };
    if (ot(nt, F, A), ot(Q, b, Y), await c(), o.water) {
        const y = X.water.geometry,
            v = new Ft;
        v.setAttribute("position", new st(y.attributes.position.array.slice(), 3)), y.index && v.setIndex(new st(Uint32Array.from(y.index.array), 1)), v.computeVertexNormals();
        const k = new Pt({
            color: 16777215,
            metalness: 0,
            roughness: .035,
            transmission: 1,
            thickness: 0,
            ior: 1.333,
            side: Ve
        });
        l.push(v, k);
        const C = new bt(v, k);
        C.position.copy(X.water.position), C.visibleToShadowRays = !1, g(C)
    }
    const mt = X.sides[0];
    if (mt) {
        const y = new Ft;
        y.setAttribute("position", new st(mt.geometry.attributes.position.array.slice(), 3)), y.computeVertexNormals();
        const v = new yt({
            color: Kt(.34, .25, .19),
            roughness: 1,
            side: pt
        });
        l.push(y, v), g(new bt(y, v))
    }
    u("the buildings", .25);
    const et = [];
    t.shown.homesteads && U && et.push(...U.buildings), t.shown.towns && t.towns && et.push(...t.towns.traceable());
    const j = (U == null ? void 0 : U.night) ?? 0,
        T = await ps(s, et, r, n, c);
    if (T) {
        l.push(T.map);
        const y = Array.from({
            length: 2 + Et.length
        }, () => []);
        let v = 0;
        for (const W of T.from) {
            const N = et[W.mesh].geometry,
                tt = N.attributes.glow,
                ft = N.attributes.finish;
            for (let dt = 0; dt < W.vertex.length; dt += 3, v++) {
                const Nt = W.vertex[dt],
                    ee = tt ? tt.getX(Nt) : 0,
                    se = j > .02 && ee > .05 ? Ls(ee) : -1,
                    ze = ft && Math.round(ft.getX(Nt)) === Bs;
                y[se >= 0 ? 2 + se : ze ? 1 : 0].push(v * 3, v * 3 + 1, v * 3 + 2)
            }
            f.buildings++
        }
        const k = [],
            C = [];
        y.forEach((W, N) => {
            if (W.length) {
                C.push([k.length, W.length, N]);
                for (const tt of W) k.push(tt)
            }
        });
        const K = new Ft;
        K.setAttribute("position", new st(T.positions, 3)), K.setAttribute("normal", new st(T.normals, 3)), K.setAttribute("uv", new st(T.uvs, 2)), K.setIndex(new st(new Uint32Array(k), 1));
        for (const [W, N, tt] of C) K.addGroup(W, N, tt);
        K.computeBoundingSphere();
        const q = new yt({
                map: T.map,
                roughness: .85,
                side: pt
            }),
            O = new yt({
                map: T.map,
                roughness: .5,
                metalness: .2,
                side: pt
            }),
            z = Et.map(W => new yt({
                map: T.map,
                roughness: .8,
                side: pt,
                emissive: new Bt(1, .58, .26),
                emissiveIntensity: W * j * 2.2
            }));
        l.push(K, q, O, ...z), g(new bt(K, [q, O, ...z])), await c()
    }
    if (t.shown.roads && L) {
        const y = [];
        for (const k of L.ribbons) {
            const C = k.geometry,
                K = C.attributes.position,
                q = C.attributes.deck,
                O = C.index;
            if (!(!O || !q))
                for (let z = 0; z < O.count; z += 3) {
                    const W = [O.getX(z), O.getX(z + 1), O.getX(z + 2)];
                    if (W.every(N => q.getX(N) > .5))
                        for (const N of W) y.push(K.getX(N), K.getY(N), K.getZ(N))
                }
        }
        if (y.length) {
            const k = new Ft;
            k.setAttribute("position", new st(new Float32Array(y), 3)), k.computeVertexNormals();
            const C = new yt({
                color: Kt(.46, .33, .21),
                roughness: .85,
                side: pt
            });
            l.push(k, C), g(new bt(k, C))
        }
        const v = new yt({
            color: Kt(.3, .21, .13),
            roughness: .9
        });
        l.push(v);
        for (const k of L.posts) {
            if (!k.count) continue;
            const C = new St(k.geometry, v, k.count);
            C.instanceMatrix = new xt(k.instanceMatrix.array.slice(0, k.count * 16), 16), g(C, k.count)
        }
    }
    await c(), u("the trees", .3), await Vs(e, g, f, l, E, r, n, c);
    const V = new Pt({
        vertexColors: !0,
        roughness: .85,
        side: pt
    });
    $t(V, {
        thickness: .35,
        forward: .25,
        strength: o.leafLight,
        shape: "round"
    }), l.push(V);
    const ut = 1 / n;
    let rt = () => 0,
        lt = null;
    if (t.grass) {
        u("the grass", .45);
        const y = await t.grass.traceable(s);
        if (await c(), lt = {
                density: y.density * y.blades * 3,
                width: y.width,
                lean: y.lean,
                tips: y.tips,
                feet: y.feet * .5,
                jitter: y.jitter,
                variety: y.heightVariety
            }, o.grass && y.count) {
            const v = Math.min(o.grassReach, y.reach);
            rt = k => me(k, {
                full: y.full,
                thinning: y.thinning,
                reach: v,
                from: .72,
                tall: .5,
                fadePixels: y.fadePixels,
                pixel: ut
            })
        }
        if (o.grass) {
            const v = {
                    blades: y.blades * 3,
                    fill: .32,
                    width: y.width,
                    spread: y.spread,
                    lean: y.lean,
                    tips: y.tips,
                    feet: y.feet * .5,
                    jitter: y.jitter
                },
                k = JSON.stringify(v);
            (!Ut || Ut.key !== k) && (Ut = {
                key: k,
                geometries: bs(ge, v).map(q => It(q))
            });
            const C = As(y, [r.x, r.y, r.z], o.grassReach, ge);
            C.templates.forEach((q, O) => {
                if (!q.count) return;
                for (let W = 0; W < q.colour.length; W++) q.colour[W] *= ye[W % 3];
                const z = new St(Ut.geometries[O], V, q.count);
                z.instanceMatrix = new xt(q.matrix, 16), z.instanceColor = new xt(q.colour, 3), g(z, q.count, !1)
            });
            const K = [y.flowers.yellow, y.flowers.white, y.flowers.blue];
            C.flowers.forEach((q, O) => {
                var N;
                if (!q.count) return;
                const z = new yt({
                    color: ((N = K[O]) == null ? void 0 : N.clone()) ?? new Bt(1, 1, 1),
                    roughness: .7,
                    side: pt
                });
                l.push(z);
                const W = new St(Gs(), z, q.count);
                W.instanceMatrix = new xt(q.matrix, 16), g(W, q.count, !1)
            }), f.tufts = C.count, await c()
        }
    }
    if (o.meadow && t.grass && lt) {
        u("the far grass", .47);
        const y = t.grass.fieldMaterials(),
            v = t.shown.homesteads && t.steads ? t.steads.fieldPatches() : [],
            k = await le(s, X.ground, y, v, b, Ae, ae);
        await c();
        const C = await le(s, X.ground, y, v, F, Ae, ae);
        await c();
        const K = o.plants && t.plants && t.shown.homesteads ? t.plants.traceable() : null,
            q = Es({
                size: d.size,
                step: d.size / (h.heightSide - 1),
                heightAt: (z, W) => h.groundAt(z, W)[0],
                fields: (z, W, N) => {
                    he(C, z, W, N) || he(k, z, W, N)
                },
                eye: [r.x, r.y, r.z],
                focal: n,
                seen: (z, W, N, tt) => E(z, W, N, tt - we),
                detail: o.meadowDetail,
                reach: o.meadowReach,
                nearGrass: rt,
                nearCrops: K ? z => me(z, {
                    full: K.full,
                    thinning: K.thinning,
                    reach: K.reach,
                    from: .75,
                    tall: 1,
                    fadePixels: K.fadePixels,
                    pixel: ut
                }) : () => 0,
                width: lt.width,
                lift: ye,
                cropLift: Ns,
                most: $s
            });
        await c();
        const O = JSON.stringify(lt);
        if (Ct.key !== O) {
            for (const z of Ct.geometries.values()) z.dispose();
            Ct = {
                key: O,
                geometries: new Map
            }
        }
        for (const z of q.lists.values()) {
            const W = z.matrix.length / 16;
            if (!W) continue;
            const N = Ee(z.key);
            let tt = Ct.geometries.get(N);
            if (!tt) {
                const dt = Cs(z.key, lt);
                if (!dt.index.length) continue;
                tt = It(dt), Ct.geometries.set(N, tt)
            }
            const ft = new St(tt, V, W);
            ft.instanceMatrix = new xt(new Float32Array(z.matrix), 16), ft.instanceColor = new xt(new Float32Array(z.colour), 3), g(ft, W, !1), await c()
        }
        f.meadow = q.tiles
    }
    return o.plants && t.plants && t.shown.homesteads && (u("the crops and plants", .5), Ks(e, g, f, l, r, n), await c()), {
        scene: i,
        depths: w,
        counts: f,
        near: F,
        dispose() {
            for (const y of l) y.dispose()
        }
    }
}
async function Vs(e, t, s, a, n, o, u, c) {
    const {
        board: h,
        settings: d
    } = e, i = h.board, l = i.land.keep[i.spec.face], f = new Map, w = I => {
        let b = f.get(I);
        return b || (b = [0, 1, 2, 3].map(() => ({
            matrix: [],
            tint: []
        })), f.set(I, b)), b
    }, p = new Float32Array(16);
    let x = 0;
    const m = (I, b, P, Y, A, F) => {
        const H = Math.hypot(b[P], b[P + 1], b[P + 2]),
            _ = Math.hypot(b[P + 4], b[P + 5], b[P + 6]) * Y,
            $ = b[P + 12],
            J = b[P + 13] + _ / 2,
            nt = b[P + 14];
        if (!n($, J, nt, Math.max(_, H * Y) * .6)) return;
        const Q = Math.max(1, Math.hypot($ - o.x, J - o.y, nt - o.z)),
            ot = _ * u / Q,
            mt = d.foliage && Ce[I] !== void 0 && Q < d.foliageReach,
            et = mt && ot > _s ? 0 : mt && ot > js ? 1 : Q < d.treeReach && ot > 2 ? 2 : 3;
        xs(b, P, Y, p, 0);
        const j = w(I)[et];
        for (let T = 0; T < 16; T++) j.matrix.push(p[T]);
        j.tint.push(A[F], A[F + 1], A[F + 2])
    };
    if (h.shown.trees && h.forest)
        for (const I of h.forest.traceable())
            for (let b = 0; b < I.count; b++) {
                const P = I.keep[b * 4],
                    Y = I.keep[b * 4 + 1],
                    A = Ms(ys(l, os, P, Y), I.keep[b * 4 + 2], I.keep[b * 4 + 3]);
                A < .04 || (m(I.kind, I.matrix, b * 16, A, I.tint, b * 3), ++x % 4e3 === 0 && await c())
            }
    if (h.shown.homesteads && h.steads)
        for (const I of h.steads.traceable().trees) {
            const b = I.mesh.instanceMatrix.array;
            for (let P = 0; P < I.mesh.count; P++) m(I.kind, b, P * 16, 1, I.tint, P * 3)
        }
    const g = Xt.leafLight.value,
        r = Xt.barkLight.value,
        M = Xt.roughness.value,
        S = new yt({
            vertexColors: !0,
            roughness: .92,
            color: new Bt(r, r, r)
        }),
        E = new Pt({
            vertexColors: !0,
            roughness: M,
            side: pt
        }),
        R = new Pt({
            vertexColors: !0,
            roughness: M,
            side: pt
        });
    $t(R, {
        thickness: .5,
        forward: .25,
        strength: d.leafLight,
        shape: "flat"
    });
    const D = new Pt({
        map: Ts(),
        alphaTest: .5,
        vertexColors: !0,
        roughness: .75,
        side: pt
    });
    $t(D, {
        thickness: .6,
        forward: .3,
        strength: d.leafLight,
        shape: "flat"
    });
    const G = new yt({
            color: new Bt(.3, .3, .3),
            roughness: 1
        }),
        X = new yt({
            vertexColors: !0,
            roughness: M,
            side: pt
        });
    a.push(S, E, R, D, G, X);
    const U = .76,
        L = (I, b, P, Y) => {
            const A = P.matrix.length / 16;
            if (!A) return;
            const F = new St(I, b, A);
            if (F.instanceMatrix = new xt(new Float32Array(P.matrix), 16), Y !== null) {
                const H = new Float32Array(P.tint);
                for (let B = 0; B < H.length; B++) H[B] *= Y;
                F.instanceColor = new xt(H, 3)
            }
            t(F, A)
        };
    for (const [I, b] of f) {
        const P = Ds(I),
            Y = es[I].blades ? R : E;
        for (let A = 0; A < 4; A++) {
            const F = b[A],
                H = F.matrix.length / 16;
            H && (s.trees[Math.min(2, Math.max(0, A - 1))] += H, A < 2 && P.cards ? (L(P.cards[A], [D, G], F, g * P.leafLight / U), P.wood && L(P.wood, S, F, null)) : A < 3 ? (P.leaves && L(P.leaves, Y, F, g), P.wood && L(P.wood, S, F, null)) : L(P.far, X, F, g))
        }
        await c()
    }
}

function Ks(e, t, s, a, n, o) {
    const u = e.board.plants.traceable(),
        c = Hs(),
        h = 1 / o,
        d = new Pt({
            vertexColors: !0,
            roughness: .82,
            side: pt
        });
    $t(d, {
        thickness: .45,
        forward: .25,
        strength: e.settings.leafLight,
        shape: "flat"
    }), a.push(d);
    const i = [0, 0, 0];
    for (const l of u.runs) {
        if (!l.count) continue;
        const f = c[l.shape];
        if (!f) continue;
        const w = [],
            p = [
                [],
                [],
                []
            ],
            x = new Float32Array(16);
        for (let r = l.offset; r < l.offset + l.count; r++) {
            const M = u.a[r * 4],
                S = u.a[r * 4 + 1],
                E = u.a[r * 4 + 2],
                R = u.a[r * 4 + 3] * u.height,
                D = u.b[r * 4 + 3],
                G = Math.floor(D * .5),
                X = D - G * 2,
                U = Math.hypot(M - n.x, S - n.y, E - n.z),
                L = Fs(U, R, X, u.grown[G] ?? 0, {
                    full: u.full,
                    thinning: u.thinning,
                    reach: u.reach,
                    fadePixels: u.fadePixels,
                    pixel: h
                });
            if (L <= .02) continue;
            const I = R * Math.sqrt(L);
            Qt(x, 0, M, S, E, -Ss(M, E), I, I, I);
            for (let b = 0; b < 16; b++) w.push(x[b]);
            for (let b = 0; b < 3; b++) vs(u.b[r * 4 + b], i), p[b].push(i[0] * u.brightness, i[1] * u.brightness, i[2] * u.brightness)
        }
        const m = w.length / 16;
        if (!m) continue;
        s.plants += m;
        const g = new Float32Array(w);
        f.forEach((r, M) => {
            if (!r) return;
            const S = new St(r, d, m);
            S.instanceMatrix = new xt(g, 16), S.instanceColor = new xt(new Float32Array(p[M]), 3), t(S, m, !1)
        })
    }
}
const qs = ["fill", "fill-opacity", "stroke", "stroke-width", "stroke-opacity", "stroke-dasharray", "stroke-dashoffset", "stroke-linecap", "stroke-linejoin", "opacity", "display", "visibility", "font-family", "font-size", "font-weight", "letter-spacing", "text-anchor", "dominant-baseline", "filter", "transform", "transform-origin", "transform-box", "paint-order"];

function ve(e, t) {
    const s = e.cloneNode(!0),
        a = [e, ...e.querySelectorAll("*")],
        n = [s, ...s.querySelectorAll("*")];
    return a.forEach((o, u) => {
        const c = n[u];
        if (t(o)) {
            c.setAttribute("display", "none");
            return
        }
        const h = getComputedStyle(o),
            d = qs.map(i => {
                const l = h.getPropertyValue(i);
                return i === "visibility" ? "visibility: visible" : l ? `${i}: ${l}` : ""
            }).filter(Boolean).join("; ");
        c.setAttribute("style", d)
    }), s
}

function Ys(e, t) {
    let s = 1;
    for (let a = e; a && a !== t.parentElement; a = a.parentElement) {
        const n = Number(getComputedStyle(a).opacity);
        Number.isFinite(n) && (s *= n)
    }
    return s
}

function Js(e) {
    var n;
    if (!e || e === "none") return null;
    const t = ((n = e.match(/rgba?\([^)]*\)|#[0-9a-f]+/i)) == null ? void 0 : n[0]) ?? "rgba(0,0,0,0.8)",
        s = e.replace(t, "").match(/-?[\d.]+px/g) ?? [],
        a = s[2] ? parseFloat(s[2]) : 4;
    return {
        colour: t,
        blur: a
    }
}

function Qs(e, t) {
    var d;
    if (e.hidden) return null;
    const s = e.getBoundingClientRect(),
        a = Math.max(1, t.clientWidth),
        n = Math.max(1, t.clientHeight);
    let o = null;
    const u = e.querySelector("svg.hs-arc");
    if (u && getComputedStyle(u).display !== "none") {
        const i = ve(u, l => l.classList.contains("hs-arc__readout"));
        i.setAttribute("xmlns", "http://www.w3.org/2000/svg"), i.setAttribute("width", String(a)), i.setAttribute("height", String(n)), i.setAttribute("viewBox", `0 0 ${a} ${n}`), i.style.opacity = getComputedStyle(u).opacity, o = new XMLSerializer().serializeToString(i)
    }
    const c = [],
        h = e.querySelector(".hs-frame");
    if (h && !h.hidden && getComputedStyle(h).display !== "none")
        for (const i of h.children) {
            if (!(i instanceof HTMLElement) || i.classList.contains("hs-frame__toast") || i.classList.contains("hs-frame__tip")) continue;
            const l = getComputedStyle(i);
            if (l.display === "none" || i.style.visibility === "hidden") continue;
            const f = Ys(i, h);
            if (f < .01) continue;
            const w = i.getBoundingClientRect(),
                p = w.left - s.left + w.width / 2,
                x = w.top - s.top + w.height / 2,
                m = i.querySelector("svg"),
                g = i.querySelector(".hs-frame__diamond");
            if (m) {
                const r = ve(m, () => !1);
                r.setAttribute("xmlns", "http://www.w3.org/2000/svg"), r.setAttribute("width", String(w.width)), r.setAttribute("height", String(w.height)), c.push({
                    kind: "svg",
                    svg: new XMLSerializer().serializeToString(r),
                    x: w.left - s.left,
                    y: w.top - s.top,
                    w: w.width,
                    h: w.height,
                    alpha: f
                })
            } else if (g) {
                const r = getComputedStyle(g);
                c.push({
                    kind: "diamond",
                    x: p,
                    y: x,
                    size: g.offsetWidth,
                    fill: r.backgroundColor,
                    stroke: r.borderTopColor,
                    glow: r.borderTopColor,
                    alpha: f
                })
            } else {
                const r = (d = i.textContent) == null ? void 0 : d.trim();
                if (!r) continue;
                c.push({
                    kind: "text",
                    text: r,
                    x: p,
                    y: x,
                    font: `${l.fontStyle} ${l.fontWeight} ${l.fontSize} ${l.fontFamily}`,
                    colour: l.color,
                    alpha: f,
                    spacing: l.letterSpacing,
                    shadow: Js(l.textShadow)
                })
            }
        }
    return !o && !c.length ? null : {
        width: a,
        height: n,
        svg: o,
        marks: c
    }
}

function Se(e) {
    return new Promise(t => {
        const s = URL.createObjectURL(new Blob([e], {
                type: "image/svg+xml"
            })),
            a = new Image;
        a.onload = () => {
            URL.revokeObjectURL(s), t(a)
        }, a.onerror = () => {
            URL.revokeObjectURL(s), t(null)
        }, a.src = s
    })
}
async function Fe(e, t) {
    const s = await createImageBitmap(e),
        a = document.createElement("canvas");
    a.width = s.width, a.height = s.height;
    const n = a.getContext("2d");
    n.drawImage(s, 0, 0);
    const o = s.width / t.width,
        u = s.height / t.height;
    if (t.svg) {
        const c = await Se(t.svg);
        c && n.drawImage(c, 0, 0, s.width, s.height)
    }
    for (const c of t.marks) {
        if (n.save(), n.globalAlpha = Math.min(1, c.alpha), c.kind === "svg") {
            const h = await Se(c.svg);
            h && (n.shadowColor = "rgba(0, 0, 0, 0.9)", n.shadowBlur = 3 * o, n.drawImage(h, c.x * o, c.y * u, c.w * o, c.h * u))
        } else if (c.kind === "diamond") {
            const h = c.size / 2 * o;
            n.translate(c.x * o, c.y * u), n.rotate(Math.PI / 4), n.shadowColor = c.glow, n.shadowBlur = 10 * o, n.fillStyle = c.fill, n.fillRect(-h, -h, h * 2, h * 2), n.shadowBlur = 0, n.lineWidth = o, n.strokeStyle = c.stroke, n.strokeRect(-h, -h, h * 2, h * 2)
        } else n.translate(c.x * o, c.y * u), n.scale(o, u), n.font = c.font, n.textAlign = "center", n.textBaseline = "middle", n.letterSpacing = c.spacing === "normal" ? "0px" : c.spacing, c.shadow && (n.shadowColor = c.shadow.colour, n.shadowBlur = c.shadow.blur * o), n.fillStyle = c.colour, n.fillText(c.text, 0, 0);
        n.restore()
    }
    return s.close(), new Promise((c, h) => a.toBlob(d => d ? c(d) : h(new Error("No picture")), "image/png"))
}
const Zs = 12,
    Yt = new Error("stopped"),
    tn = 4,
    en = 8;
class Mn {
    constructor(t, s) {
        ct(this, "run", 0);
        ct(this, "view", null);
        ct(this, "built", null);
        ct(this, "stopFrame", null);
        ct(this, "restoreSize", null);
        ct(this, "restoreInstruments", null);
        ct(this, "screen", null);
        ct(this, "started", 0);
        ct(this, "held", !1);
        ct(this, "ended", Promise.resolve("stopped"));
        ct(this, "end", () => {});
        ct(this, "released", Promise.resolve());
        ct(this, "live", null);
        ct(this, "liveWith", null);
        ct(this, "canComp", !1);
        ct(this, "grade", {
            brighter: 1,
            richer: 1,
            air: 1,
            cloudShadows: !0,
            instruments: !1
        });
        ct(this, "over", null);
        ct(this, "depths", null);
        ct(this, "info", {
            width: 0,
            height: 0,
            samples: 0,
            of: 0,
            rate: 0,
            startedAt: 0
        });
        ct(this, "stats", {
            counts: null,
            bakeMs: 0,
            buildMs: 0,
            bvhMs: 0,
            instruments: !1
        });
        this.board = t, this.status = s
    }
    async start(t) {
        const s = ++this.run,
            a = () => {
                if (s !== this.run) throw Yt
            };
        this.ended = new Promise(c => this.end = c);
        const n = this.board,
            o = n.stage,
            u = performance.now();
        try {
            if (!n.board || !n.view) throw new Error("No board yet");
            this.status({
                stage: "Holding",
                detail: "the view, still",
                progress: 0
            });
            const c = Je.on && !n.photo;
            this.canComp = c, n.instrumentsHeld = !c, n.hold(!0), this.held = !0, document.documentElement.classList.remove("hs-tracing-bare"), this.restoreSize = this.frameTo(t);
            for (let r = 0; r < tn; r++) await jt();
            if (a(), this.status({
                    stage: "Holding",
                    detail: "its own picture",
                    progress: .01
                }), this.screen = null, this.liveWith = null, c) {
                this.screen = Qs(n.instruments.overlay, o.canvas);
                const r = await this.shot();
                a(), this.liveWith = r && this.screen ? await Fe(r, this.screen) : r, a()
            }
            n.instrumentsHeld = !0, document.documentElement.classList.add("hs-tracing-bare");
            for (let r = 0; r < 2; r++) await jt();
            this.live = await this.shot(), a(), this.grade = {
                brighter: t.brighter,
                richer: t.richer,
                air: t.air,
                cloudShadows: t.cloudShadows,
                instruments: t.instruments && c
            }, this.stats.instruments = this.grade.instruments;
            const h = o.renderer.getDrawingBufferSize(new qe),
                d = o.camera.clone();
            d.updateMatrixWorld(), d.updateProjectionMatrix();
            const i = h.y / (2 * Math.tan(d.fov / 2 * Math.PI / 180));
            this.info = {
                width: h.x,
                height: h.y,
                samples: 0,
                of: t.samples,
                rate: 0,
                startedAt: performance.now()
            };
            let l = performance.now();
            const f = async () => {
                performance.now() - l < Zs || (await new Promise(r => setTimeout(r, 0)), a(), l = performance.now())
            }, w = performance.now(), p = await Xs({
                board: n,
                renderer: o.renderer,
                camera: d,
                focal: i,
                settings: t,
                status: (r, M) => this.status({
                    stage: r.startsWith("the ground’s") || r === "the sky" ? "Baking" : "Building",
                    detail: r,
                    progress: .02 + M * .06
                }),
                pause: f
            });
            if (s !== this.run) throw p.dispose(), Yt;
            this.built = p, this.stats.counts = p.counts, this.stats.buildMs = performance.now() - w;
            let x = !1;
            const m = () => {
                x = !0;
                let r = null;
                if (c) {
                    r = new Lt;
                    const M = n.instruments.group,
                        S = M.parent,
                        E = new te({
                            colorWrite: !1
                        }),
                        R = n.view.traceable();
                    for (const D of [R.ground, ...R.sides.slice(0, 1)]) {
                        const G = new bt(D.geometry, E);
                        G.renderOrder = -10, r.add(G)
                    }
                    r.add(M), this.restoreInstruments = () => {
                        E.dispose(), S && S.add(M)
                    }
                }
                this.over = r, this.depths = p.depths, this.applyGrade()
            };
            this.status({
                stage: "Building",
                detail: "the BVHs",
                progress: .08
            });
            const g = Ye.onRenderer(o.renderer, {
                samples: t.samples,
                bounces: t.bounces,
                leaves: t.leafLight > 0,
                denoise: t.denoise,
                showAfter: 4,
                frameTime: 30
            }, r => {
                if (s !== this.run) return;
                if (r.stage === "building") {
                    this.status({
                        stage: "Building",
                        detail: `the BVHs · ${Math.round((r.progress??0)*100)}%`,
                        progress: .08 + .02 * (r.progress ?? 0)
                    });
                    return
                }
                if (r.stage === "failed") {
                    this.fail(r.detail ?? "the tracer failed");
                    return
                }
                r.buildMs && (this.stats.bvhMs = r.buildMs), this.info.samples = r.samples, this.info.rate = r.rate ?? this.info.rate, r.width && (this.info.width = r.width), r.height && (this.info.height = r.height), this.started || (this.started = performance.now());
                const M = ((performance.now() - this.started) / 1e3).toFixed(0);
                r.stage === "tracing" ? this.status({
                    stage: "Tracing",
                    detail: `${Math.floor(r.samples)} of ${t.samples} spp · ${(r.rate??0).toFixed(1)}/s · ${M} s`,
                    progress: .1 + .85 * Math.min(1, r.samples / t.samples)
                }) : r.stage === "denoising" ? this.status({
                    stage: "Denoising",
                    detail: `${M} s`,
                    progress: .96
                }) : r.stage === "done" && this.finish(s, t)
            });
            if (!g) throw new Error("Path tracing needs WebGPU");
            this.view = g, o.drawEvery = en, this.stopFrame = o.onFrame(() => {
                if (s !== this.run || !this.view) return;
                this.view.frame(!1);
                const r = this.view.texture,
                    M = this.view.cover;
                !r || !M || !this.view.shown || (x || m(), n.clouds.traced.value = r, n.clouds.tracedCover.value = M)
            }), this.stats.bakeMs = w - u, await g.setScene(p.scene, d), a()
        } catch (c) {
            if (c === Yt) return;
            console.error(c), this.fail(c.message)
        }
    }
    fail(t) {
        this.status({
            stage: "Failed",
            detail: t,
            progress: 0,
            failed: !0
        }), this.end("failed"), this.stop()
    }
    async finish(t, s) {
        for (let n = 0; n < 3; n++) await jt();
        if (t !== this.run) return;
        const a = ((performance.now() - this.started) / 1e3).toFixed(1);
        this.status({
            stage: "Done",
            detail: `${s.samples} spp in ${a} s`,
            progress: 1,
            done: !0
        }), this.end("done")
    }
    setGrade(t) {
        Object.assign(this.grade, t), this.canComp || (this.grade.instruments = !1), this.stats.instruments = this.grade.instruments, this.applyGrade()
    }
    applyGrade() {
        if (!this.depths) return;
        const t = this.grade,
            s = this.board.clouds;
        this.board.instrumentsHeld = !this.over, s.setTrace(!0, this.over, this.depths), s.tracedOver.value = t.instruments ? 1 : 0, s.tracedGain.value = t.brighter, s.tracedRicher.value = t.richer, s.tracedAir.value = t.air, s.tracedShade.value = t.cloudShadows ? .8 : 0
    }
    async capture() {
        this.board.stage.drawNext(), await jt();
        const t = await this.shot();
        return !t || !this.screen || !this.grade.instruments ? t : Fe(t, this.screen)
    }
    shot() {
        const t = this.board.stage;
        return t.drawNext(), new Promise(s => {
            const a = t.onFrame(() => {
                a(), queueMicrotask(() => t.canvas.toBlob(n => s(n), "image/png"))
            })
        })
    }
    frameTo(t) {
        var i;
        const {
            renderer: s,
            canvas: a,
            camera: n
        } = this.board.stage, o = a.parentElement, u = s.getPixelRatio(), c = a.style.cssText, h = Qe(t), d = ((i = s.backend.device) == null ? void 0 : i.limits.maxTextureDimension2D) ?? 8192;
        if (h) {
            const l = Math.min(1, d / Math.max(h.width, h.height)),
                f = Math.round(h.width * l),
                w = Math.round(h.height * l),
                p = o.clientWidth || 1,
                x = o.clientHeight || 1,
                m = Math.min(p / f, x / w),
                g = Math.round(f * m),
                r = Math.round(w * m);
            s.setPixelRatio(1), s.setSize(f, w, !1), Object.assign(a.style, {
                position: "absolute",
                width: `${g}px`,
                height: `${r}px`,
                left: `${Math.round((p-g)/2)}px`,
                top: `${Math.round((x-r)/2)}px`
            }), n.aspect = f / w, n.updateProjectionMatrix()
        } else {
            const l = d / Math.max(o.clientWidth, o.clientHeight, 1);
            s.setPixelRatio(Math.min(t.scale, l))
        }
        return () => {
            a.style.cssText = c, s.setPixelRatio(u);
            const l = o.clientWidth || 1,
                f = o.clientHeight || 1;
            s.setSize(l, f, !1), n.aspect = l / f, n.updateProjectionMatrix()
        }
    }
    stop() {
        var o, u, c;
        this.run++, (o = this.stopFrame) == null || o.call(this), this.stopFrame = null;
        const t = this.board;
        t.stage.drawEvery = 1, t.clouds.setTrace(!1), (u = this.restoreInstruments) == null || u.call(this), this.restoreInstruments = null, (c = this.restoreSize) == null || c.call(this), this.restoreSize = null, this.held && t.hold(!1), this.held = !1, document.documentElement.classList.remove("hs-tracing-bare"), this.end("stopped");
        const s = this.view,
            a = this.built;
        this.view = null, this.built = null, this.over = null, this.depths = null, this.started = 0;
        const n = t.stage.renderer.backend.device;
        this.released = (async () => {
            try {
                await (n == null ? void 0 : n.queue.onSubmittedWorkDone())
            } catch {}
            await new Promise(h => setTimeout(h, 250)), await (s == null ? void 0 : s.dispose()), a == null || a.dispose()
        })()
    }
}
const jt = () => new Promise(e => requestAnimationFrame(() => e()));
export {
    Mn as BoardPhoto
};