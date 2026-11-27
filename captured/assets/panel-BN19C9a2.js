import {
    d as y,
    f as S
} from "./panel-CekO1Wok.js";
import {
    F as d,
    L as k
} from "./index-kK3pWuF_.js";
import "./values-BVj0PxuC.js";
import "./codevember-DZnWM2p0.js";
import "./device-BjAlnH9D.js";
import "./lens-BuN8v8Zo.js";
import "./three.module-DuJ7aB0h.js";
const z = [{
        id: "flight",
        title: "Flight",
        hint: "The pace, the drift of forms"
    }, {
        id: "form",
        title: "Form",
        hint: "The fractal’s folds, by hand"
    }, {
        id: "look",
        title: "Look",
        hint: "Haze, light, rims, lens, grade"
    }, {
        id: "march",
        title: "March",
        hint: "Detail, steps, steadiness, parts"
    }],
    T = {
        Picture: 0,
        Normals: 1,
        Occlusion: 2,
        "Trap (r²)": 3,
        "Rims, mottle, glow": 4,
        Steps: 5
    };

function N(e, p, m) {
    const r = y({
            title: "Fractal Voids",
            store: "codevember-filigree-panel",
            accent: "#ffc35a",
            first: S(),
            tabs: z,
            screenshot: () => e.screenshot(),
            link: () => location.href,
            carried: p,
            onChange: m,
            applied: m
        }),
        w = {
            get value() {
                return e.pinned ? e.formNow().name : "Explore"
            },
            set value(t) {
                const s = d.find(i => i.name === t);
                s ? e.pin({
                    ...s.form
                }, s.name) : t === "Explore" && e.pin(null)
            }
        };
    r.section("flight", "Flight", !0).bind(e.pilot.options, "pace", {
        range: {
            min: .2,
            max: 3,
            step: .05
        },
        doc: "How fast it flies in the open, in clearances a second (it slows where it’s tight). Scrolling on the picture changes it too, for the while."
    }).bind(e.pilot.options, "clearance", {
        range: {
            min: .01,
            max: .1,
            step: .005
        },
        doc: "How near the camera lets the fractal come."
    }), r.section("flight", "Forms", !0).bind(w, "value", {
        label: "form",
        id: "form",
        base: () => "Explore",
        choices: Object.fromEntries([
            ["Explore", "Explore"], ...d.map(t => [t.name, t.name])
        ]),
        doc: "Explore: the fractal flows from one form to the next as it flies, never the same twice, breathing. Any other: that form, held."
    }).bind(e, "morphing", {
        label: "drifting",
        doc: "Whether the drift and the breathing go on (off: it stays as it is now)."
    }).bind(e, "perForm", {
        label: "each form",
        range: {
            min: 3,
            max: 60,
            step: 1
        },
        doc: "Seconds the fractal takes to flow from one form to the next (it never stops at one)."
    }).bind(e, "breath", {
        label: "breathing",
        range: {
            min: 0,
            max: 3,
            step: .05
        },
        doc: "How much its numbers sway as it flows (the eyelets swelling and shrinking, the sheets rising and falling). 0: none."
    });
    const b = (t, s) => ({
            get value() {
                const i = e.formNow()[t];
                return Array.isArray(i) ? i[s ?? 0] : i
            },
            set value(i) {
                const h = e.formNow(),
                    {
                        name: c,
                        ...n
                    } = h,
                    a = {
                        ...n,
                        cell: [...n.cell],
                        shift: [...n.shift]
                    };
                s !== void 0 ? a[t][s] = i : a[t] = i, e.pin(a, "Held")
            }
        }),
        v = d[0].form,
        g = r.section("form", "Folds", !0),
        H = [
            ["swell", "swell", void 0, .8, 1.6, "How swollen the inversion’s sphere is: bigger, more of the space turned inside out, the eyelets fuller."],
            ["fold", "fold", void 0, .3, 1, "Where the box fold is, as a share of the cell (1: none). Lower: more ridges and flanges."],
            ["level", "level", void 0, -1, 1, "Where the sheet the folds end on lies. At 0 it’s through the sphere’s middle, and solid; off it, it’s perforated into lace."],
            ["twist", "twist", void 0, -.3, .3, "A turn each round (radians): the lace crumples into ribs."],
            ["inside", "inside", void 0, 0, 1, "1: only what’s inside the sphere is turned inside out (Kleinian lace); 0: everything is (Apollonian arches)."],
            ["thickness", "thickness", void 0, -.1, .2, "How thick the sheet is."],
            ["tube", "tube", void 0, 0, 1, "The last shape: a sheet (0) or tubes (1)."],
            ["cell x", "cell", 0, .8, 3, "The cell’s size across (half of it)."],
            ["cell y", "cell", 1, .8, 3, "The cell’s height (half of it)."],
            ["cell z", "cell", 2, .8, 3, "The cell’s depth (half of it)."],
            ["shift y", "shift", 1, -.3, .3, "An offset after each inversion."]
        ];
    for (const [t, s, i, h, c, n] of H) {
        const a = v[s],
            f = Array.isArray(a) ? a[i ?? 0] : a,
            l = b(s, i);
        g.bind(l, "value", {
            label: t,
            id: `form.${t.replace(" ","-")}`,
            range: {
                min: h,
                max: c,
                step: .005
            },
            base: () => e.byHand ? f : l.value,
            doc: n
        })
    }
    g.button("Explore again", () => {
        e.pin(null), r.refresh()
    });
    const o = e.view,
        x = [
            ["Haze & light", "haze", o.haze, "haze", 0, 1.5, .01, "How thick the haze is, a unit of distance."],
            ["Haze & light", "haze depth", o.depth, "hazeDepth", .3, 8, .1, "How far off the haze has gone all the way to its deep colour."],
            ["Haze & light", "light", o.lightStrength, "lightStrength", 0, 5, .05, "How strong the key light is."],
            ["Haze & light", "light in haze", o.lightGlow, "lightGlow", 0, 2, .05, "How bright the haze is towards the light."],
            ["Haze & light", "occlusion", o.occlusion, "occlusion", 0, 1, .01, "How dark the cavities go."],
            ["Surface", "rims", o.rimWidth, "rimWidth", 0, .3, .005, "How wide the eyelets’ rims are, as a share of each eyelet."],
            ["Surface", "glow", o.glowStrength, "glowStrength", 0, 4, .05, "How bright the glow tucked into the eyelets is."],
            ["Surface", "lanterns", o.lanternStrength, "lanternStrength", 0, 4, .05, "How bright the lanterns drifting through it are (0: none)."],
            ["Surface", "shine", o.shine, "shine", 0, 1.5, .01, "How much the rims glint at grazing angles."],
            ["Surface", "metal", o.metal, "metal", 0, 1, .01, "How much the glints take the surface’s own colour (1: a metal’s)."],
            ["Lens & grade", "aperture", e.aperture, "aperture", 0, .15, .002, "How wide the lens is open, as a share of the distance it’s focused at (0: all sharp). Wide, a macro lens’s shallow focus."],
            ["Lens & grade", "bloom", e.bloomStrength, "bloom", 0, 2, .01, "The bloom on what glows."],
            ["Lens & grade", "contrast", e.contrast, "contrast", .6, 1.8, .01, "Contrast round the middle grey."],
            ["Lens & grade", "saturation", e.saturation, "saturation", 0, 2, .01, "How much colour."]
        ],
        u = new Map;
    for (const [t, s, i, h, c, n, a, f] of x) {
        let l = u.get(t);
        l || (l = r.section("look", t, !0), u.set(t, l)), l.uniform(i, s, {
            min: c,
            max: n,
            step: a
        }, {
            doc: f,
            base: () => k[e.look][h]
        })
    }
    return r.section("march", "March", !0).bind(e, "detail", {
        range: {
            min: .2,
            max: 1,
            step: .05
        },
        doc: "The march’s pixels to a screen (CSS) pixel, each way: 1 is as fine as the screen’s points, at four times the cost of 0.5."
    }).uniform(o.stride, "stride", {
        min: .4,
        max: 1,
        step: .01
    }, {
        doc: "Each step’s share of the distance to the fractal: lower is safer (fewer holes in fine filigree), slower."
    }).uniform(o.detail, "surface", {
        min: .25,
        max: 4,
        step: .05
    }, {
        doc: "How near, in pixels, counts as on the surface: higher is softer and quicker."
    }).uniform(e.steadiness, "steadiness", {
        min: 0,
        max: .97,
        step: .01
    }, {
        doc: "How much of what was seen in the frames before is kept (0: each frame alone, the filigree crawling as it moves)."
    }).bind(o.debug, "value", {
        label: "show",
        id: "march.show",
        choices: T,
        base: () => 0,
        doc: "The picture, or one of its parts: the normals, the occlusion, the trap the colour’s taken from, the rims/mottle/glow (red, green, blue), the steps each ray took."
    }), r.finish(), r
}
export {
    N as voidsPanel
};