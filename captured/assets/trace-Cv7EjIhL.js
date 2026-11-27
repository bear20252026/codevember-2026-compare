var at = Object.defineProperty;
var rt = (r, t, s) => t in r ? at(r, t, {
    enumerable: !0,
    configurable: !0,
    writable: !0,
    value: s
}) : r[t] = s;
var p = (r, t, s) => rt(r, typeof t != "symbol" ? t + "" : t, s);
import {
    aJ as it,
    be as Y,
    cg as ct,
    aC as $,
    eb as S,
    C as f,
    ae as W,
    az as ht,
    cr as lt,
    bs as z,
    co as Q,
    bv as dt,
    aR as ut,
    W as P,
    aL as D,
    am as tt,
    ec as U,
    cF as et,
    ea as pt,
    a6 as mt,
    ax as ft,
    bY as wt
} from "./codevember-DZnWM2p0.js";
import {
    a as gt,
    P as Mt,
    s as yt
} from "./path-trace-uVngd3iX.js";
import {
    a as bt,
    B as C,
    c as st,
    d as ot,
    I as xt,
    i as kt,
    e as R,
    f as H
} from "./index-DggZJaXK.js";
import "./three.module-DuJ7aB0h.js";
import "./MeshBVH-CMp-pX4V.js";
import "./data-url-C7upSYRT.js";
import "./cloud-volume-DnOXOMsP.js";
import "./cloud-noise-7u1VXvl-.js";
import "./rng-CXptGRYr.js";
import "./BufferGeometryUtils-CCLN_Tpk.js";
import "./lens-BuN8v8Zo.js";
import "./device-BjAlnH9D.js";
import "./values-BVj0PxuC.js";
import "./list-C0AetvxT.js";
import "./trace-pill-DLFFPGr3.js";

function vt(r, t = !1) {
    const s = {};
    for (const [o, a] of Object.entries(r.attributes)) {
        const n = a.array;
        s[o] = {
            array: t ? n.slice() : n,
            size: a.itemSize
        }
    }
    const e = r.getIndex().array;
    return {
        attributes: s,
        index: t ? e.slice() : e
    }
}

function J(r) {
    const t = new it;
    for (const [s, e] of Object.entries(r.attributes)) t.setAttribute(s, new Y(e.array, e.size));
    return t.setIndex(new Y(r.index, 1)), t
}
const At = 3,
    St = ["needles", "leaves", "grass", "ivy", "moss"],
    V = {
        strength: 1.5,
        forward: 3
    },
    Z = 1.5,
    A = 128,
    I = 64,
    L = r => {
        const t = Math.sin(r * 127.1) * 43758.5453;
        return t - Math.floor(t)
    };
class nt {
    constructor(t) {
        p(this, "scene", new ht);
        p(this, "sun", new lt);
        p(this, "lens", new gt);
        p(this, "skyData", new Float32Array(A * I * 4));
        p(this, "skyMap", new z(this.skyData, A, I, Q, dt));
        p(this, "group", new ut);
        p(this, "materials");
        p(this, "lightKey", "");
        p(this, "tissueKey", "");
        p(this, "barked", !1);
        p(this, "deadwood", new S({
            vertexColors: !0,
            roughness: .75,
            side: W
        }));
        p(this, "gone", !1);
        p(this, "smooth", At);
        p(this, "showJob", 0);
        p(this, "woodJob", 0);
        p(this, "woodWorker", null);
        p(this, "onBark", () => {});
        p(this, "facts", {});
        this.view = t, this.skyMap.mapping = ct, this.skyMap.minFilter = this.skyMap.magFilter = $, this.scene.environment = this.skyMap, this.scene.background = this.skyMap, this.scene.add(this.sun, this.sun.target, this.group);
        const s = a => {
            const n = new U(q(a.colour));
            n.colorSpace = et;
            const i = new pt({
                map: n,
                alphaTest: .4,
                side: W,
                roughness: .75
            });
            return a.boost && i.color.setRGB(...a.boost), a.tissue && (i.sheenColorMap = new U(q(a.tissue))), i
        };
        this.materials = {
            wood: new S({
                vertexColors: !0,
                roughness: .9,
                side: W
            }),
            rock: new S({
                vertexColors: !0,
                roughness: .93
            }),
            vines: new S({
                color: new f(.072, .075, .034),
                roughness: .7
            }),
            needles: s(y.needles),
            grass: s(y.grass),
            moss: s(y.moss),
            leaves: s(y.leaves),
            ivy: s(y.ivy)
        };
        const e = bt(),
            o = () => {
                if (!this.gone) {
                    for (const [a, n] of [
                            [this.materials.wood, e.bark],
                            [this.deadwood, e.dead]
                        ]) {
                        const {
                            colour: i,
                            normal: c
                        } = Rt(n.colour.image.data, n.relief.image.data, n.colour.image.width);
                        a.map = i, a.normalMap = c, a.normalScale.set(C.relief.value, C.relief.value / st), a.needsUpdate = !0
                    }
                    this.barked = !0
                }
            };
        e.baked ? o() : e.ready.then(() => {
            o(), this.gone || this.onBark()
        })
    }
    static create(t, s) {
        let e = null;
        const o = Mt.onRenderer(t, {
            samples: 100,
            bounces: 5,
            leaves: !0
        }, a => s({
            ...a,
            ...e == null ? void 0 : e.facts
        }));
        return e = o && new nt(o), e
    }
    show(t) {
        var a, n;
        const s = ++this.showJob;
        for (const i of [...this.group.children]) this.group.remove(i), (a = i.geometry) == null || a.dispose();
        let e = 0;
        const o = [];
        for (const i of t.children) {
            const c = i.name,
                d = this.materials[c];
            if (!d || !(i instanceof P)) continue;
            const h = i.geometry,
                m = (((n = h.index) == null ? void 0 : n.count) ?? 0) / 3;
            if (i instanceof D) {
                const l = new D(h.clone(), d, i.count);
                l.instanceMatrix = new tt(i.instanceMatrix.array.slice(), 16), l.instanceColor = Bt(c, h, i.count), this.group.add(l), e += m * i.count
            } else if (c === "wood") o.push(this.cutWood(h).then(({
                bark: l,
                dead: w
            }) => {
                if (s !== this.showJob || this.gone) {
                    l.dispose(), w.dispose();
                    return
                }
                for (const [g, M] of this.dressWood(l, w)) this.group.add(new P(g, M)), e += g.getIndex().count / 3
            }));
            else {
                const l = h.clone();
                c === "rock" && B(c, l), this.group.add(new P(l, d)), e += m
            }
        }
        return Promise.all(o).then(() => s !== this.showJob ? !1 : (this.facts = {
            triangles: e,
            lights: 1
        }, !0))
    }
    cutWood(t) {
        this.woodWorker ?? (this.woodWorker = new Worker(new URL("./trace-wood.worker-F9asaf1g.js", import.meta.url), {
            type: "module"
        }));
        const s = this.woodWorker,
            e = ++this.woodJob;
        return new Promise(o => {
            const a = n => {
                n.data.id === e && (s.removeEventListener("message", a), o({
                    bark: J(n.data.bark),
                    dead: J(n.data.dead)
                }))
            };
            s.addEventListener("message", a), s.postMessage({
                id: e,
                level: this.smooth,
                wood: vt(t, !0)
            })
        })
    }
    dressWood(t, s) {
        const e = this.materials.wood;
        return this.barked ? (B("wood", t, !0), X(t), X(s), [
            [t, e],
            [s, this.deadwood]
        ]) : (B("wood", t), B("wood", s), [
            [t, e],
            [s, e]
        ])
    }
    retissue(t) {
        const s = t ? [t.strength, t.thickness, t.forward].join() : "off";
        if (s === this.tissueKey) return !1;
        this.tissueKey = s;
        for (const e of St) {
            const o = y[e];
            yt(this.materials[e], t && {
                thickness: o.thickness * t.thickness,
                forward: o.forward * t.forward * V.forward,
                strength: t.strength * V.strength,
                shape: o.shape
            })
        }
        return !0
    }
    restartMaterials() {
        this.view.changed({
            materials: !0
        })
    }
    relight(t, s, e) {
        const o = [t.color.getHexString(), t.intensity.toFixed(3), t.position.toArray().map(a => a.toFixed(2)), s.groundColor.getHexString()].join();
        return o === this.lightKey ? !1 : (this.lightKey = o, this.sun.color.copy(t.color), this.sun.intensity = t.intensity, this.sun.position.copy(t.position), this.sun.target.position.copy(t.target.position), this.sun.updateMatrixWorld(), this.sun.target.updateMatrixWorld(), Gt(this.skyData, e, s), this.skyMap.needsUpdate = !0, !0)
    }
    build(t) {
        this.place(t), this.view.setScene(this.scene, this.lens)
    }
    restartLit() {
        this.view.changed({
            lights: !0,
            environment: !0
        })
    }
    frame(t, s) {
        const e = this.lens.aspect !== s.aspect;
        (t || e) && this.place(s), this.view.frame(t || e)
    }
    place(t) {
        const s = this.lens;
        s.position.copy(t.position), s.quaternion.copy(t.quaternion), s.fov = t.fov, s.aspect = t.aspect, s.near = t.near, s.far = t.far, s.updateProjectionMatrix(), s.updateMatrixWorld(), s.bokehSize = 0
    }
    async dispose() {
        var t, s, e, o, a, n;
        this.gone = !0, (t = this.woodWorker) == null || t.terminate(), await this.view.dispose();
        for (const i of this.group.children)(s = i.geometry) == null || s.dispose();
        for (const i of Object.values(this.materials))(e = i.map) == null || e.dispose(), (o = i.normalMap) == null || o.dispose(), i.dispose();
        (a = this.deadwood.map) == null || a.dispose(), (n = this.deadwood.normalMap) == null || n.dispose(), this.deadwood.dispose(), this.skyMap.dispose()
    }
}

function Rt(r, t, s) {
    const e = new Uint8Array(s * s * 4),
        o = new Uint8Array(s * s * 4);
    for (let n = 0; n < s * s * 4; n += 4) {
        const i = Math.pow(.4 + .6 * (r[n + 3] / 255), .45454545454545453);
        e[n] = r[n] * i, e[n + 1] = r[n + 1] * i, e[n + 2] = r[n + 2] * i, e[n + 3] = 255;
        const c = t[n] / 127.5 - 1,
            d = t[n + 1] / 127.5 - 1;
        o[n] = t[n], o[n + 1] = t[n + 1], o[n + 2] = Math.sqrt(Math.max(0, 1 - c * c - d * d)) * 127.5 + 127.5, o[n + 3] = 255
    }
    const a = (n, i) => {
        const c = new z(n, s, s, Q, ft);
        return c.wrapS = c.wrapT = wt, c.minFilter = c.magFilter = $, i && (c.colorSpace = et), c.needsUpdate = !0, c
    };
    return {
        colour: a(e, !0),
        normal: a(o, !1)
    }
}

function X(r) {
    const t = r.getAttribute("extra"),
        s = r.getAttribute("uv"),
        e = r.getAttribute(ot),
        o = C.bend.value;
    for (let a = 0; a < s.count; a++) s.setXY(a, t.getZ(a) + (e ? e.getZ(a) * .22 * o : 0), s.getY(a) / st + (e ? e.getW(a) * .3 * o : 0))
}
const u = (r, t, s) => {
    const e = Math.min(1, Math.max(0, (s - r) / (t - r)));
    return e * e * (3 - 2 * e)
};

function B(r, t, s = !1) {
    const e = t.getAttribute("extra"),
        o = t.getAttribute("position"),
        a = t.getAttribute("normal"),
        n = t.getAttribute(ot),
        i = o.count,
        c = new Float32Array(i * 3),
        d = new f;
    for (let h = 0; h < i; h++) {
        if (r === "wood" && s) {
            const m = e.getX(h),
                l = u(.3, .75, e.getY(h)),
                w = o.getY(h),
                g = a.getY(h) * .5 + .5,
                M = C.weather.value,
                x = u(-.3, .4, n.getX(h) + (g - .5) * .5 - l * .25 + (M - 1) * .7) * Math.min(M, 1) * .55,
                k = n.getY(h) * (.82 + .18 * g),
                v = u(.4, .85, a.getY(h)) * u(.9, .15, w) * .5 * (1 - m);
            d.setRGB(1 + .1 * l, 1 - .04 * l, 1 - .16 * l).lerp(new f(1.55, 1.95, 2.3), x * .85).multiplyScalar(k).lerp(new f(2, 2.6, 3.2), m).lerp(new f(.35, .83, .29), v)
        } else if (r === "wood") {
            const m = e.getX(h),
                l = Math.pow(Math.abs(Math.sin(Math.PI * e.getZ(h))), .45),
                w = (.85 + .3 * L(h * .37)) * (.25 + .85 * l);
            d.setRGB(.16 * w, .11 * w, .078 * w).lerp(new f(.4, .38, .34), m)
        } else {
            const m = e.getX(h),
                l = e.getY(h),
                w = e.getZ(h),
                g = .7 + .6 * L(h * .13);
            d.setRGB(.15 * g, .145 * g, .135 * g).multiplyScalar(1 - .55 * Math.min(1, Math.max(0, l * 2 - .2))).lerp(new f(.1, .15, .035), Math.min(1, Math.max(0, m * 1.6 - .5))).lerp(new f(.11, .13, .045), Math.min(1, Math.max(0, w * 3 - 2)))
        }
        c.set([d.r, d.g, d.b], h * 3)
    }
    t.setAttribute("color", new Y(c, 3))
}

function Bt(r, t, s) {
    const e = t.getAttribute("shade"),
        o = t.getAttribute("massCentre"),
        a = new Float32Array(s * 3),
        n = new f;
    for (let i = 0; i < s; i++) {
        const c = e ? e.getY(i) : L(i);
        if (r === "needles") n.setRGB(.03, .075, .02).lerp(new f(.1, .17, .035), c);
        else if (r === "leaves") n.setRGB(.62, .3, .04).lerp(new f(.7, .42, .06), c);
        else if (r === "ivy") {
            const d = o ? o.getZ(i) : 0,
                h = Math.min(1, Math.max(0, (d - .55) / .45));
            n.setRGB(.026, .056, .016).lerp(new f(.056, .1, .024), c).lerp(new f(.12, .19, .045), h * h * (3 - 2 * h) * .85)
        } else r === "grass" ? n.setRGB(.05, .09, .02).lerp(new f(.15, .2, .04), c) : n.setRGB(.035, .06, .012).lerp(new f(.08, .12, .02), c);
        a.set([n.r, n.g, n.b], i * 3)
    }
    return new tt(a, 3)
}

function q(r) {
    const t = document.createElement("canvas");
    return t.width = t.height = 128, r(t.getContext("2d")), t
}
const E = r => {
        const t = Math.min(1, Math.max(0, r)),
            s = t <= .0031308 ? 12.92 * t : 1.055 * Math.pow(t, 1 / 2.4) - .055;
        return Math.round(s * 255)
    },
    b = r => Math.round(Math.min(1, Math.max(0, r)) * 255),
    F = r => `rgb(${r.join(",")})`;

function G(r, t) {
    const s = r.createImageData(128, 128);
    for (let e = 0; e < 128; e++)
        for (let o = 0; o < 128; o++) s.data.set(t((o + .5) / 128, 1 - (e + .5) / 128), (e * 128 + o) * 4);
    r.putImageData(s, 0, 0)
}

function T(r, t) {
    const s = r.createLinearGradient(0, 128, 0, 0);
    for (let e = 0; e <= 8; e++) s.addColorStop(e / 8, t(e / 8));
    return s
}

function N(r) {
    const t = [0, 1, 2].map(o => (r.green[0][o] + r.green[1][o]) / 2),
        s = o => t.map((a, n) => 1 + r.paling(o) * (r.pale[n] / a - 1)),
        e = [0, 1, 2].map(o => Math.max(...[0, .25, .5, .75, 1].map(a => s(a)[o])));
    return {
        colour: o => {
            o.clearRect(0, 0, 128, 128), o.lineCap = "round", o.strokeStyle = T(o, a => F(s(a).map((n, i) => E(n / e[i])))), o.lineWidth = Math.max(1.5, r.width * 128 * .25);
            for (let a = 0; a < r.n; a++) {
                const n = (a + .5) / r.n * 128,
                    i = .6 + .4 * L(a * 3.1 + r.n);
                o.beginPath(), o.moveTo(64 + (n - 64) * .08, 128), o.lineTo(n, 128 - i * 128), o.stroke()
            }
        },
        boost: e,
        tissue: o => {
            o.fillStyle = T(o, a => F([b(1 + (r.thinning - 1) * u(0, .8, a)), 255, 255])), o.fillRect(0, 0, 128, 128)
        },
        thickness: r.thickness,
        forward: r.forward,
        shape: "round"
    }
}

function Ct() {
    const r = [.1, .145, .03],
        t = [.36, .33, .12],
        s = n => .07 + .375 * u(.35, 1, n),
        e = n => .4 + .6 * u(0, .6, n),
        o = n => r.map((i, c) => (1 + s(n) * (t[c] / i - 1)) * e(n)),
        a = [0, 1, 2].map(n => Math.max(...[0, .25, .5, .75, 1].map(i => o(i)[n])));
    return {
        colour: n => {
            n.fillStyle = T(n, i => F(o(i).map((c, d) => E(c / a[d])))), n.fillRect(0, 0, 128, 128)
        },
        boost: a,
        tissue: n => {
            n.fillStyle = T(n, i => F([b(1 - .4 * i), 255, 255])), n.fillRect(0, 0, 128, 128)
        },
        thickness: .35,
        forward: .25,
        shape: "flat"
    }
}
const It = [
    [0, .98],
    [.85, .86],
    [-.85, .86],
    [1.7, .5],
    [-1.7, .5]
];

function Lt() {
    const r = [.8333333333333334, .4166666666666667, .5],
        t = (e, o) => {
            const a = (e - .5) * 2,
                n = (o - .3) * 1.6,
                i = Math.hypot(a, n),
                c = Math.atan2(a, n);
            let d = .16,
                h = 0,
                m = 0;
            for (const [v, K] of It) {
                const O = c - v;
                d = Math.max(d, Math.max(Math.cos(O * 2.1), 0) ** 3 * K);
                const _ = Math.abs(Math.sin(O)) * i,
                    j = u(K, 0, i);
                h = Math.max(h, (1 - u(0, .025, _)) * j), m = Math.max(m, (1 - u(0, .07, _)) * j)
            }
            const l = d * (1 - Math.abs(Math.sin(c * 26)) * .07),
                w = 1 - u(l - .03, l, i),
                g = (1 - u(.012, .028, Math.abs(e - .5))) * (1 - u(.26, .3, o)),
                M = i / Math.max(l, .2),
                x = u(.1, .8, M),
                k = 1 - .3 * h;
            return {
                opacity: Math.max(w, g),
                colour: r.map(v => (1 + (v - 1) * x) * k),
                thickness: .55 * (1 + 2.2 * m + 3 * g) * (1 - .3 * u(.55, 1, M))
            }
        };
    let s = .001;
    for (let e = 0; e < 128; e++)
        for (let o = 0; o < 128; o++) {
            const a = t((o + .5) / 128, 1 - (e + .5) / 128);
            a.opacity > .4 && (s = Math.max(s, a.thickness))
        }
    return {
        colour: e => G(e, (o, a) => {
            const n = t(o, a);
            return [...n.colour.map(E), b(n.opacity)]
        }),
        tissue: e => G(e, (o, a) => [b(t(o, a).thickness / s), 255, 255, 255]),
        thickness: s,
        forward: .3,
        shape: "flat"
    }
}

function Ft() {
    const r = xt.filter((e, o) => o % 2 === 0 && o < 6).flatMap(([e, o]) => e ? [
            [e, o],
            [-e, o]
        ] : [
            [e, o]
        ]),
        t = (e, o) => {
            const a = (e - R[0]) / H,
                n = (o - R[1]) / H,
                i = Math.hypot(a, n),
                c = Math.atan2(a, n),
                d = kt(c);
            let h = 0;
            for (const [w, g] of r) {
                const M = c - w,
                    x = u(g, 0, i) * (Math.cos(M) >= 0 ? 1 : 0),
                    k = Math.abs(Math.sin(M)) * i;
                h = Math.max(h, (1 - u(0, .035, k)) * x)
            }
            const m = 1 - u(d - .03, d, i),
                l = (1 - u(.012, .024, Math.abs(e - .5))) * (1 - u(R[1] - .02, R[1] + .02, o));
            return {
                opacity: Math.max(m, l),
                thickness: (1 + .5 * h + 2 * l) * (1 - .2 * u(.6, 1, i / Math.max(d, .1)))
            }
        },
        s = 3;
    return {
        colour: e => G(e, (o, a) => [255, 255, 255, b(t(o, a).opacity)]),
        tissue: e => G(e, (o, a) => [b(t(o, a).thickness / s), 255, 255, 255]),
        thickness: .4 * s,
        forward: .15,
        shape: "flat"
    }
}
const y = {
    needles: N({
        n: 11,
        width: .08,
        green: [
            [.03, .075, .02],
            [.1, .17, .035]
        ],
        pale: [.2, .26, .06],
        paling: r => .7 * r * r,
        thickness: .8,
        thinning: .65,
        forward: .15
    }),
    grass: Ct(),
    moss: N({
        n: 7,
        width: .2,
        green: [
            [.035, .06, .012],
            [.08, .12, .02]
        ],
        pale: [.24, .3, .06],
        paling: r => .8 * Math.pow(r, 1.5),
        thickness: .45,
        thinning: .65,
        forward: .15
    }),
    leaves: Lt(),
    ivy: Ft()
};

function Gt(r, t, s) {
    const e = new mt,
        o = new f,
        a = new f;
    t.ambient(a);
    const n = (s.color.r + s.color.g + s.color.b) / Math.max(1e-6, a.r + a.g + a.b) / Math.PI * Z,
        i = s.groundColor.clone().multiplyScalar(Z / Math.PI);
    for (let c = 0; c < I; c++) {
        const d = (c + .5) / I * Math.PI - Math.PI / 2;
        for (let h = 0; h < A; h++) {
            const m = ((h + .5) / A - .5) * Math.PI * 2;
            e.set(Math.cos(d) * Math.cos(m), Math.sin(d), Math.cos(d) * Math.sin(m));
            const l = (c * A + h) * 4;
            e.y < 0 ? (r[l] = i.r, r[l + 1] = i.g, r[l + 2] = i.b) : (t.skyLight(e, o), r[l] = o.r * n, r[l + 1] = o.g * n, r[l + 2] = o.b * n), r[l + 3] = 1
        }
    }
}
export {
    nt as BonsaiTrace, Z as SKY_FILL
};