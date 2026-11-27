import {
    d as l,
    f as m
} from "./panel-CekO1Wok.js";
import {
    b as a
} from "./index-DggZJaXK.js";
import "./values-BVj0PxuC.js";
import "./codevember-DZnWM2p0.js";
import "./cloud-volume-DnOXOMsP.js";
import "./cloud-noise-7u1VXvl-.js";
import "./rng-CXptGRYr.js";
import "./BufferGeometryUtils-CCLN_Tpk.js";
import "./three.module-DuJ7aB0h.js";
import "./MeshBVH-CMp-pX4V.js";
import "./lens-BuN8v8Zo.js";
import "./device-BjAlnH9D.js";
import "./list-C0AetvxT.js";
import "./trace-pill-DLFFPGr3.js";

function E(t, i, r) {
    let o = 0;
    const s = () => {
            clearTimeout(o), o = window.setTimeout(() => t.regrow(), 250)
        },
        e = l({
            title: "the bonsai",
            store: "codevember-bonsai-panel",
            accent: "#ffd9a0",
            first: m(),
            tabs: [{
                id: "scene",
                title: "Scene",
                hint: "The tree, the rock, the cloud’s shape"
            }, {
                id: "light",
                title: "Light & air",
                hint: "The cloud’s look, fog, the sun, light through the leaves, the atmosphere"
            }, {
                id: "picture",
                title: "Picture",
                hint: "Exposure, bloom, the lens, motes"
            }],
            screenshot: () => t.screenshot(),
            applied: () => {
                t.regrow(), t.relight()
            },
            link: () => i.href(),
            defaults: h => i.base(h),
            onChange: () => i.keepAddress()
        });
    return a(t, e, {
        regrow: s,
        relight: () => t.relight()
    }), e.section("picture", "Film", !0).button("Play the film (30 s) · Esc leaves it", r), e.finish(), () => {
        clearTimeout(o), e.dispose()
    }
}
export {
    E as bonsaiPanel
};