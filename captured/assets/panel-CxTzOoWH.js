import {
    M as y
} from "./post-BYBL58dV.js";
import {
    d as k,
    f as H
} from "./panel-CekO1Wok.js";
import "./codevember-DZnWM2p0.js";
import "./webgpu-CSyF2qM9.js";
import "./rng-CXptGRYr.js";
import "./BufferGeometryUtils-CCLN_Tpk.js";
import "./three.module-DuJ7aB0h.js";
import "./lens-BuN8v8Zo.js";
import "./values-BVj0PxuC.js";
const v = [{
    id: "lamp",
    title: "Lamp",
    hint: "Brightness, beams, height, its way round"
}, {
    id: "glass",
    title: "Glass",
    hint: "The field, the glass, the reflections"
}, {
    id: "air",
    title: "Air",
    hint: "The haze and the dust"
}, {
    id: "picture",
    title: "Picture",
    hint: "Floor, lens, exposure, bloom, vignette, resolution"
}];

function q(t, f, l) {
    const {
        field: i,
        rig: o,
        post: r
    } = t, {
        light: h,
        beams: d,
        glass: c,
        haze: s,
        dust: m,
        floor: u,
        direct: b
    } = i, e = k({
        title: "Splinters of Light",
        store: "codevember-dichroic-panel",
        accent: "#9fe8ff",
        first: H(),
        tabs: v,
        link: () => location.href,
        carried: f,
        onChange: l,
        applied: l
    });
    e.section("lamp", "Light", !0).uniform(h.power, "brightness", {
        min: .1,
        max: 4,
        step: .05
    }, {
        doc: "How bright its beams are."
    }).bind(o, "beamRest", {
        label: "width",
        range: {
            min: .05,
            max: 1.5,
            step: .01
        },
        doc: "Each beam’s half width where it’s at full strength, with the lamp at rest (a unit is about 10 cm)."
    }).bind(o, "beamSwept", {
        label: "width swept",
        range: {
            min: .05,
            max: 1.5,
            step: .01
        },
        doc: "Each beam’s half width when the lamp’s swept fast: it narrows towards this."
    }).uniform(h.edge, "soft edge", {
        min: 0,
        max: .6,
        step: .01
    }, {
        doc: "How far past its width a beam fades out."
    }).uniform(h.spill, "spill", {
        min: 0,
        max: 1,
        step: .01
    }, {
        doc: "How much light there is between the beams (1: as much as in them, a lamp shining all round)."
    });
    const g = {
        get value() {
            return o.height
        },
        set value(n) {
            o.setHeight(n)
        }
    };
    e.section("lamp", "Lamp", !0).bind(g, "value", {
        label: "height",
        range: {
            min: .08,
            max: 1.1,
            step: .01
        },
        doc: "How high the lamp is (shift and the wheel too). Low, the shards throw long streaks; high, short ones."
    }).bind(t, "wheelLifts", {
        label: "wheel raises it",
        id: "wheel-lifts",
        doc: "The wheel raises and lowers the lamp, and with shift held comes nearer (off: the wheel comes nearer, shift and the wheel raise it)."
    }).uniform(i.lamp.glow, "lens glow", {
        min: 0,
        max: 80,
        step: 1
    }, {
        doc: "How bright the lamp’s lenses look."
    }).bind(o, "idleAfter", {
        label: "idle",
        range: {
            min: 1,
            max: 30,
            step: .5
        },
        doc: "Seconds the pointer’s left alone before the lamp goes round the lane by itself."
    }).bind(o, "laneSpeed", {
        label: "lane speed",
        range: {
            min: .1,
            max: 3,
            step: .05
        },
        doc: "How fast it goes round the lane by itself, units a second."
    });
    let p = 0;
    const a = n => ({
        get value() {
            return i.layout[n]
        },
        set value(x) {
            i.layout[n] = x, clearTimeout(p), p = window.setTimeout(() => t.reseed(t.seed), 160)
        }
    });
    e.section("glass", "Field", !0).bind(a("count"), "value", {
        label: "shards",
        id: "shards",
        range: {
            min: 10,
            max: i.buffers.capacity,
            step: 1
        },
        doc: "How many shards are stood on the table (a few may not fit)."
    }).bind(a("spacing"), "value", {
        label: "spacing",
        id: "spacing",
        range: {
            min: .02,
            max: 1,
            step: .01
        },
        doc: "The least gap between two shards’ feet."
    }).bind(a("strays"), "value", {
        label: "strays",
        id: "strays",
        range: {
            min: 0,
            max: 1,
            step: .01
        },
        doc: "The share of shards scattered over the table rather than in a cluster."
    }).button("New field", () => {
        t.reseed(1 + Math.floor(Math.random() * 99999)), l()
    }), e.section("glass", "Blocks", !0).bind(a("blocks"), "value", {
        label: "most",
        id: "blocks",
        range: {
            min: 0,
            max: 24,
            step: 1
        },
        doc: "The most solid blocks among the glass (each field’s seed picks how many, between the fewest and this). They stop the light outright: a shadow on the floor and through the haze, and the reflections that meet them cut off."
    }).bind(a("fewestBlocks"), "value", {
        label: "fewest",
        id: "fewest-blocks",
        range: {
            min: 0,
            max: 24,
            step: 1
        },
        doc: "The fewest solid blocks a field has (the same as the most: always that many)."
    }).bind(a("blockSize"), "value", {
        label: "size",
        id: "block-size",
        range: {
            min: .1,
            max: 2,
            step: .01
        },
        doc: "About how wide a block is across (each a little different)."
    }).bind(a("blockHeight"), "value", {
        label: "height",
        id: "block-height",
        range: {
            min: .05,
            max: 2,
            step: .01
        },
        doc: "About how tall a block stands. Taller than the lamp, its shadow runs off the table."
    }).uniform(i.blocks.albedo, "colour", {
        min: 0,
        max: 1,
        step: .01
    }, {
        doc: "How pale the blocks are where the light falls on them."
    }), e.section("glass", "Glass", !0).uniform(c.glow, "glow", {
        min: 0,
        max: 3,
        step: .01
    }, {
        doc: "How brightly the glass’s faces show the light they throw back or let through."
    }).uniform(c.rim, "edges", {
        min: 0,
        max: 5,
        step: .05
    }, {
        doc: "How brightly the shards’ cut top edges burn in the light."
    }).uniform(b.spread, "prism", {
        min: 0,
        max: .06,
        step: .001
    }, {
        doc: "How far apart (radians) red’s and blue’s rays are turned at the edges of the shadows and reflections: the rainbow fringes."
    });
    const w = {
        get value() {
            return t.bounces
        },
        set value(n) {
            t.bounces = Math.round(n)
        }
    };
    return e.section("glass", "Reflections", !0).bind(w, "value", {
        label: "bounces",
        id: "bounces",
        range: {
            min: 0,
            max: y,
            step: 1
        },
        doc: "How many times the light’s reflected, glass to glass (the bar’s slider too)."
    }).uniform(d.strength, "strength", {
        min: 0,
        max: 3,
        step: .01
    }, {
        doc: "How strong the reflections are, all told."
    }).uniform(d.gain, "each bounce", {
        min: 0,
        max: 1.5,
        step: .01
    }, {
        doc: "How strong each bounce is next to the one before, besides what the glass itself reflects."
    }).uniform(d.reach, "reach", {
        min: 1,
        max: 16,
        step: .1
    }, {
        doc: "How far past its shard a reflection may carry at most."
    }), e.section("air", "Haze", !0).uniform(s.density, "thickness", {
        min: 0,
        max: 3,
        step: .01
    }, {
        doc: "How thick the haze is at the floor (0: clear air)."
    }).uniform(s.height, "thins over", {
        min: .05,
        max: 2,
        step: .01
    }, {
        doc: "How quickly it thins with height: its thickness falls by e every so high."
    }).uniform(s.top, "top", {
        min: .1,
        max: 4,
        step: .05
    }, {
        doc: "Above this the air’s clear."
    }).uniform(s.glow, "glow", {
        min: 0,
        max: 40,
        step: .1
    }, {
        doc: "How strongly the lamp’s light shows in it."
    }).uniform(s.forward, "forward", {
        min: 0,
        max: .95,
        step: .01
    }, {
        doc: "How much it scatters light on forwards (bright looking into the lamp); 0 evenly every way."
    }).uniform(s.patchy, "patchy", {
        min: 0,
        max: 1,
        step: .01
    }, {
        doc: "How patchy it is: 0 even, 1 thick and thin by turns."
    }).uniform(s.patch, "patch size", {
        min: .1,
        max: 4,
        step: .05
    }, {
        doc: "About how wide its patches are."
    }).uniform(s.stir, "stirred", {
        min: 0,
        max: 4,
        step: .05
    }, {
        doc: "How much the lamp drags the haze round with it as it’s swept."
    }), e.section("air", "Dust", !0).bind(m.sprite, "visible", {
        label: "dust",
        doc: "Motes drifting in the air, lit where the beams run through them."
    }).uniform(m.brightness, "brightness", {
        min: 0,
        max: 4,
        step: .05
    }, {
        doc: "How bright the motes are lit."
    }).uniform(m.size, "size", {
        min: .002,
        max: .04,
        step: .001
    }, {
        doc: "How big a mote looks."
    }), e.section("picture", "Floor", !0).uniform(u.albedo, "colour", {
        min: 0,
        max: 1,
        step: .01
    }, {
        doc: "How pale the table is (how much of the light it gives back)."
    }).uniform(u.ambient, "room light", {
        min: 0,
        max: .1,
        step: .001
    }, {
        doc: "The room’s own faint light on it, so the dark parts read as a table."
    }), e.section("picture", "Lens", !0).bind(t, "dof", {
        label: "depth of field",
        id: "dof",
        doc: "Sharp on the lamp, the far table and the near floor soft, the bright crossings and glints spread into discs."
    }).uniform(r.lens.aperture, "aperture", {
        min: 0,
        max: 1,
        step: .01
    }, {
        doc: "How wide the lens is open: wider, the less is sharp round the lamp."
    }).uniform(r.lens.cap, "widest blur", {
        min: .002,
        max: .06,
        step: .001
    }, {
        doc: "The widest a blur spreads, as a share of the picture’s height (and the lens’s cost)."
    }).bind(t, "focusPace", {
        label: "focus pace",
        range: {
            min: .3,
            max: 12,
            step: .1
        },
        doc: "How quickly the focus follows the lamp, as a focus puller would."
    }), e.section("picture", "Grade", !0).bind(t, "exposure", {
        range: {
            min: .2,
            max: 3,
            step: .01
        },
        doc: "How bright the whole picture is."
    }).bind(r, "strength", {
        label: "bloom",
        range: {
            min: 0,
            max: 3,
            step: .01
        },
        doc: "How strongly what’s past white glows (the crossings, the burning edges, the lamp)."
    }).uniform(r.vignette, "vignette", {
        min: 0,
        max: 2,
        step: .01
    }, {
        doc: "How much the corners darken, as a dark room’s do."
    }), e.section("picture", "Resolution", !0).bind(t.resolution.settings, "adaptiveResolution", {
        label: "adaptive",
        doc: "Draw at a lower resolution while frames run slow, and back up when they’re quick again (off: always full)."
    }).bind(t.resolution.settings, "minPixelRatio", {
        label: "floor",
        range: {
            min: .5,
            max: 2,
            step: .05
        },
        doc: "The lowest it drops to, in pixels drawn per screen pixel (1: a screen’s own; the most, on a retina screen, is 2)."
    }), e.finish(), e
}
export {
    q as fieldPanel
};