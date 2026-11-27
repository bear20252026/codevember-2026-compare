import {
    d as x,
    f as M
} from "./panel-CekO1Wok.js";
import {
    T as N,
    I as $,
    d as L
} from "./index-AKKK5Nok.js";
import "./values-BVj0PxuC.js";
import "./codevember-DZnWM2p0.js";
import "./device-BjAlnH9D.js";
import "./tour-world-DBxwXE8r.js";
import "./cloud-volume-DnOXOMsP.js";
import "./cloud-noise-7u1VXvl-.js";
import "./rng-CXptGRYr.js";
import "./data-url-C7upSYRT.js";
import "./three.module-DuJ7aB0h.js";
import "./BufferGeometryUtils-CCLN_Tpk.js";
import "./bar-BISbbY9N.js";
import "./list-C0AetvxT.js";

function d(i, e = "", o = "") {
    const s = document.createElement(i);
    return e && (s.className = e), o && (s.textContent = o), s
}

function b(i, e) {
    const o = i.addBlade({
        view: "separator"
    });
    return o.element.classList.add("hs-trace-part"), o.element.replaceChildren(e), e
}

function E(i, e) {
    const o = i.section("trace", "Trace the view", !0);
    o.button("Render (the view holds still)", () => e.renderNow()).button("View the last render", () => {
        const l = e.lastMade();
        l && e.view(l)
    }).button("Stop", () => e.stopAll());
    const s = b(o.folder, d("div", "hs-trace-now")),
        r = s.appendChild(d("div", "hs-trace-now__stage", "Not started")),
        a = s.appendChild(d("div", "hs-trace-bar")).appendChild(d("i")),
        c = () => {
            var n, t;
            const l = e.current,
                p = l == null ? void 0 : l.status,
                w = !l && ((n = e.jobs[0]) == null ? void 0 : n.state) === "failed" ? e.jobs[0] : null;
            r.textContent = p ? `${p.stage} · ${p.detail}` : l ? "Starting…" : w ? `Failed: ${((t=w.status)==null?void 0:t.detail)??""}` : e.lastMade() ? "Rendered: View shows it again" : "Not started", a.style.width = `${Math.round((l?(p==null?void 0:p.progress)??0:e.lastMade()?1:0)*100)}%`, s.classList.toggle("is-busy", !!l)
        };
    return c(), e.subscribe(c)
}

function P(i, e) {
    const o = i.section("trace", "Queue", !0),
        s = b(o.folder, d("div", "hs-trace-queue"));
    s.append(d("p", "hs-trace-queue__note", "Views to render one after another: each put back (the camera, the hour), rendered with the settings it was added with, and kept here to look at and save."));
    const r = s.appendChild(d("div", "hs-trace-queue__buttons")),
        a = (t, u, f) => {
            const h = r.appendChild(d("button", "", t));
            return h.type = "button", h.title = u, h.addEventListener("click", f), h
        };
    a("Add view", "Queue the view as it is, with these settings", () => e.addView());
    const c = a("Run", "Render what’s queued, in turn", () => {
        e.runQueue()
    });
    a("Save all", "Save every render made (a PNG each)", () => e.saveAll()), a("Clear", "Take away what’s done, failed or stopped", () => e.clear());
    const l = s.appendChild(d("div", "hs-trace-queue__summary")),
        p = s.appendChild(d("ol", "hs-trace-queue__list")),
        w = t => {
            const u = d("li", "hs-trace-job");
            u.dataset.state = t.state;
            const f = u.appendChild(d("img", "hs-trace-job__thumb"));
            t.thumb && (f.src = t.thumb);
            const h = u.appendChild(d("div", "hs-trace-job__text")),
                m = t.status,
                C = {
                    running: m ? `${m.stage} · ${m.detail}` : "Going there…",
                    done: `Done in ${Math.round(t.seconds)} s`,
                    failed: `Failed: ${(m==null?void 0:m.detail)??""}`,
                    stopped: "Stopped",
                    queued: "Queued"
                };
            h.append(d("b", "", t.view.label), d("span", "hs-trace-job__meta", N.meta(t)), d("span", "hs-trace-job__state", C[t.state]));
            const k = h.appendChild(d("div", "hs-trace-bar")).appendChild(d("i"));
            k.style.width = `${Math.round((t.state==="done"?1:(m==null?void 0:m.progress)??0)*100)}%`;
            const _ = u.appendChild(d("div", "hs-trace-job__buttons")),
                g = (y, T, S, q = !0) => {
                    const v = _.appendChild(d("button", "", y));
                    v.type = "button", v.title = T, v.disabled = !q, v.addEventListener("click", S)
                };
            return g("View", "Look at it on its own: to set against the board, and download", () => e.view(t), !!t.picture), g("Save", "Save it (PNG)", () => e.save(t), !!t.picture), g("Go to", "Put the camera and the hour back as it had them (no render)", () => void e.goTo(t.view)), g("×", "Take it out", () => e.drop(t)), u
        },
        n = () => {
            const t = e.jobs.filter(h => h.state === "queued").length,
                u = e.jobs.filter(h => h.state === "done"),
                f = u.length ? u.reduce((h, m) => h + m.seconds, 0) / u.length : null;
            l.textContent = e.jobs.length === 0 ? "Nothing queued yet." : `${t} queued · ${u.length} done` + (f !== null && t ? ` · about ${Math.ceil(f*t/60)} min to go` : ""), c.disabled = t === 0 || e.current !== null, c.textContent = e.runningQueue ? "Running…" : "Run", p.replaceChildren(...e.jobs.map(w))
        };
    return n(), e.subscribe(n)
}
const R = [{
    id: "build",
    title: "Build",
    hint: "Homesteads, hamlets, villages and towns, roads joining them"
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
}, {
    id: "trace",
    title: "Trace",
    hint: "Path-traced stills of the view: render, the queue, their settings"
}];

function Y(i, e, o, s = null) {
    const r = new Map;
    let a = null;
    const c = (n, t) => {
            clearTimeout(r.get(n)), t && (a == null || a.tell(`${t}…`)), r.set(n, window.setTimeout(() => {
                r.delete(n), n(), t && (a == null || a.tell(`${t}: done`))
            }, 220))
        },
        l = () => {
            const n = x({
                title: "A Patch of Earth",
                store: "codevember-homesteader-board-panel",
                accent: "#ffd9a0",
                first: M(),
                tabs: R,
                gear: "always",
                screenshot: () => i.screenshot(),
                link: () => e.href(),
                defaults: u => e.base(u),
                onChange: o
            });
            n.root.classList.add("hs-panel"), a = n, V(n, i), p();
            const t = [];
            return s && t.push(E(n, s)), L(n, i, c), s && t.push(P(n, s)), p = () => t.forEach(u => u()), A(n, i), n.finish(), n
        };
    let p = () => {};
    l();
    const w = () => a == null ? void 0 : a.refresh();
    return window.addEventListener($, w), {
        sync: () => a == null ? void 0 : a.refresh(),
        boarded() {
            const n = a;
            if (!n) return;
            const t = n.scroll;
            n.dispose(), l().scroll = t
        },
        dispose() {
            p(), window.removeEventListener($, w);
            for (const n of r.values()) clearTimeout(n);
            r.clear(), a == null || a.dispose(), a = null
        }
    }
}

function V(i, e) {
    const o = e.board,
        r = {
            seed: (o == null ? void 0 : o.land.planet.spec.seed) ?? 0
        },
        a = i.section("land", "World", !0).readout("seed", () => {
            var c;
            return String(((c = e.board) == null ? void 0 : c.land.planet.spec.seed) ?? "–")
        }).readout("board", () => {
            const c = e.board;
            return c ? `${(c.size/1e3).toFixed(2)} km, face ${c.spec.face}` : "–"
        });
    a.folder.addBinding(r, "seed", {
        label: "make seed",
        step: 1
    }), a.button("Make that seed’s world (a few seconds)", () => {
        r.seed > 0 && e.newWorld(Math.round(r.seed))
    }).button("New land, at random", () => void e.newWorld()).button("Take everything off the board", () => e.clear())
}

function A(i, e) {
    const o = () => e.counts();
    i.section("view", "On the board", !0).readout("homesteads", () => {
        const r = o();
        return `${r.homes} homes, ${r.fields} fields`
    }).readout("towns", () => {
        const r = o();
        return `${r.buildings} lots, ${r.squares} squares`
    }).readout("roads", () => {
        const r = o();
        return `${r.roads} (${r.km.toFixed(2)} km), ${r.tracks} tracks, ${r.bridges} bridged`
    }).readout("groups", () => String(o().groups)).readout("trees", () => o().trees.toLocaleString("en")).readout("undo", () => {
        const r = e.history.steps;
        return `${r.done} steps back, ${r.undone} on`
    });
    const s = e.stage.renderer.info;
    i.section("view", "Drawing").readout("draws", () => `${s.render.drawCalls} a frame`).readout("triangles", () => `${(s.render.triangles/1e6).toFixed(2)} M a frame`).readout("passes", () => `${s.render.frameCalls} a frame`).readout("canvas", () => {
        const r = e.stage.canvas;
        return `${r.width}×${r.height} at ${e.stage.renderer.getPixelRatio().toFixed(2)}×`
    }).readout("memory", () => `${s.memory.textures} textures, ${s.memory.geometries} geometries`)
}
export {
    Y as homesteaderPanel
};