import {
    d as h,
    f as u
} from "./panel-CekO1Wok.js";
import {
    I as m,
    d as c
} from "./index-BEp70CHX.js";
import "./values-BVj0PxuC.js";
import "./codevember-DZnWM2p0.js";
import "./tour-world-DBxwXE8r.js";
import "./cloud-volume-DnOXOMsP.js";
import "./cloud-noise-7u1VXvl-.js";
import "./rng-CXptGRYr.js";
import "./data-url-C7upSYRT.js";
import "./three.module-DuJ7aB0h.js";
import "./BufferGeometryUtils-CCLN_Tpk.js";
import "./sites-D4o6zQ1Z.js";
import "./bar-BISbbY9N.js";
import "./resolution-DeMJQy0C.js";
import "./list-C0AetvxT.js";
import "./settle-CtqUkAcO.js";
import "./pick-CFzEyvS4.js";
const f = [{
    id: "print",
    title: "Print",
    hint: "The palette, the shade and the pen, the lines, the haze, the sky"
}, {
    id: "pigments",
    title: "Pigments",
    hint: "Each colour (its default the palette’s)"
}, {
    id: "build",
    title: "Build",
    hint: "Homesteads, hamlets, villages and towns, roads joining them"
}, {
    id: "kit",
    title: "Kit",
    hint: "What the homesteads, villages and towns are built of: the kit’s pieces"
}, {
    id: "land",
    title: "Land",
    hint: "The world, the ground, the grass, the water"
}, {
    id: "trees",
    title: "Trees",
    hint: "The woods, the forest, each kind of tree"
}, {
    id: "sky",
    title: "Sky",
    hint: "The time of day, the air, the light, the clouds, the picture"
}, {
    id: "Camera",
    title: "Camera",
    hint: "How it moves, its gizmo"
}, {
    id: "view",
    title: "View",
    hint: "What’s drawn, the names, shadows, readouts"
}];

function N(i, o, s) {
    const r = new Map;
    let e = null;
    const n = (t, a) => {
            clearTimeout(r.get(t)), a && (e == null || e.tell(`${a}…`)), r.set(t, window.setTimeout(() => {
                r.delete(t), t(), a && (e == null || e.tell(`${a}: done`))
            }, 220))
        },
        d = () => {
            const t = h({
                title: "A Patch of Mœbius",
                store: "codevember-patch-of-moebius-panel",
                accent: "#e07a48",
                first: u(),
                tabs: f,
                gear: "always",
                screenshot: () => i.screenshot(),
                link: () => o.href(),
                defaults: a => o.base(a),
                onChange: s
            });
            return t.root.classList.add("pm-panel"), e = t, p(t, i), c(t, i, n), g(t, i), t.finish(), t
        };
    d();
    const l = () => e == null ? void 0 : e.refresh();
    return window.addEventListener(m, l), {
        sync: () => e == null ? void 0 : e.refresh(),
        boarded() {
            const t = e;
            if (!t) return;
            const a = t.scroll;
            t.dispose(), d().scroll = a
        },
        dispose() {
            window.removeEventListener(m, l);
            for (const t of r.values()) clearTimeout(t);
            r.clear(), e == null || e.dispose(), e = null
        }
    }
}

function p(i, o) {
    const s = o.board,
        e = {
            seed: (s == null ? void 0 : s.land.planet.spec.seed) ?? 0
        },
        n = i.section("land", "World", !0).readout("seed", () => {
            var d;
            return String(((d = o.board) == null ? void 0 : d.land.planet.spec.seed) ?? "–")
        }).readout("board", () => {
            const d = o.board;
            return d ? `${(d.size/1e3).toFixed(2)} km, face ${d.spec.face}` : "–"
        });
    n.folder.addBinding(e, "seed", {
        label: "make seed",
        step: 1
    }), n.button("Make that seed’s world (a few seconds)", () => {
        e.seed > 0 && o.newWorld(Math.round(e.seed))
    }).button("New land, at random", () => void o.newWorld()).button("Take everything off the board", () => o.clear())
}

function g(i, o) {
    const s = () => o.counts();
    i.section("view", "On the board", !0).readout("homesteads", () => {
        const e = s();
        return `${e.homes} homes, ${e.fields} fields`
    }).readout("towns", () => {
        const e = s();
        return `${e.buildings} lots, ${e.squares} squares`
    }).readout("roads", () => {
        const e = s();
        return `${e.roads} (${e.km.toFixed(2)} km), ${e.tracks} tracks, ${e.bridges} bridged`
    }).readout("groups", () => String(s().groups)).readout("trees", () => s().trees.toLocaleString("en")).readout("undo", () => {
        const e = o.history.steps;
        return `${e.done} steps back, ${e.undone} on`
    });
    const r = o.stage.renderer.info;
    i.section("view", "Drawing").readout("draws", () => `${r.render.drawCalls} a frame`).readout("triangles", () => `${(r.render.triangles/1e6).toFixed(2)} M a frame`).readout("passes", () => `${r.render.frameCalls} a frame`).readout("canvas", () => {
        const e = o.stage.canvas;
        return `${e.width}×${e.height} at ${o.stage.renderer.getPixelRatio().toFixed(2)}×`
    }).readout("memory", () => `${r.memory.textures} textures, ${r.memory.geometries} geometries`)
}
export {
    N as homesteaderPanel
};