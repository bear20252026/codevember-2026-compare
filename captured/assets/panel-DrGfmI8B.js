import {
    M as k
} from "./post-BYBL58dV.js";
import {
    d as H,
    f as y
} from "./panel-CekO1Wok.js";
import {
    P as d
} from "./index-CVrCO7qL.js";
import "./codevember-DZnWM2p0.js";
import "./webgpu-CSyF2qM9.js";
import "./rng-CXptGRYr.js";
import "./BufferGeometryUtils-CCLN_Tpk.js";
import "./three.module-DuJ7aB0h.js";
import "./lens-BuN8v8Zo.js";
import "./values-BVj0PxuC.js";
import "./device-BjAlnH9D.js";
import "./resolution-DeMJQy0C.js";
const v = [{
        id: "light",
        title: "Light",
        hint: "Brightness, beams, the light round the ball, the ball"
    }, {
        id: "glass",
        title: "Glass",
        hint: "The splinters, the bricks, the reflections"
    }, {
        id: "air",
        title: "Air",
        hint: "The haze and the dust"
    }, {
        id: "picture",
        title: "Picture",
        hint: "Floor, lens, exposure, bloom, vignette, resolution"
    }, {
        id: "game",
        title: "Game",
        hint: "The light’s pace, the powers"
    }, {
        id: "sound",
        title: "Sound",
        hint: "The mix: the game, the falling glass, the room, the echo"
    }],
    w = (i, c) => ({
        get value() {
            return i()
        },
        set value(l) {
            c(l)
        }
    });

function G(i, c, l) {
    const {
        field: h,
        rig: r,
        post: m,
        bricks: t,
        game: p
    } = i, {
        light: g,
        beams: b,
        glass: s,
        haze: a,
        dust: u,
        floor: f,
        direct: x
    } = h, e = H({
        title: "Breaking Light",
        store: "codevember-breaking-light-panel",
        accent: "#ffd59a",
        first: y(),
        tabs: v,
        link: () => location.href,
        carried: c,
        onChange: l,
        applied: l
    });
    e.section("light", "Light", !0).bind(i, "basePower", {
        label: "brightness",
        range: {
            min: .1,
            max: 4,
            step: .05
        },
        doc: "How bright the light is (it flashes brighter as glass breaks)."
    }).bind(r, "beamSwept", {
        label: "width",
        range: {
            min: .02,
            max: 1.5,
            step: .01
        },
        doc: "Each beam’s half width where it’s at full strength, with the ball flying (a unit is about 10 cm)."
    }).bind(r, "beamRest", {
        label: "width at rest",
        range: {
            min: .02,
            max: 1.5,
            step: .01
        },
        doc: "Each beam’s half width with the ball still (on the paddle): it widens towards this as it slows."
    }).uniform(g.edge, "soft edge", {
        min: 0,
        max: .6,
        step: .01
    }, {
        doc: "How far past its width a beam fades out."
    }).bind(r, "turnPace", {
        label: "turn pace",
        range: {
            min: .5,
            max: 12,
            step: .1
        },
        doc: "How quickly the beams swing round square to the ball’s new way after it bounces."
    }), e.section("light", "Round the ball", !0).uniform(g.spill, "spill", {
        min: 0,
        max: 1,
        step: .01
    }, {
        doc: "How much light there is between the beams, by the ball (1: as much as in them)."
    }).uniform(g.spillFall, "fades", {
        min: 0,
        max: 1,
        step: .01
    }, {
        doc: "How quickly that light fades away from the ball: 0, the whole table lit as evenly as by it; more, a smaller pool of light round it."
    }), e.section("light", "Ball", !0).bind(w(() => r.height, o => r.setHeight(o)), "value", {
        label: "height",
        id: "height",
        range: {
            min: .05,
            max: 1.1,
            step: .01
        },
        doc: "How high the light’s carried over the floor. Low, the glass throws long streaks; high, short ones."
    }).bind(w(() => h.lamp.length ?? .16, o => {
        h.lamp.length = o
    }), "value", {
        label: "size",
        id: "size",
        range: {
            min: .05,
            max: .8,
            step: .01
        },
        doc: "How long the ball’s drawn, its lenses down its sides."
    }).bind(i, "lensGlow", {
        label: "lens glow",
        range: {
            min: 0,
            max: 80,
            step: 1
        },
        doc: "How bright the ball’s lenses look."
    }), e.section("glass", "Splinters", !0).uniform(s.glow, "glow", {
        min: 0,
        max: 4,
        step: .01
    }, {
        doc: "How brightly the splinters’ faces show the light they throw back or let through."
    }).uniform(s.rim, "edges", {
        min: 0,
        max: 5,
        step: .05
    }, {
        doc: "How brightly their cut top edges burn in the light."
    }).uniform(s.own, "own glow", {
        min: 0,
        max: .4,
        step: .01
    }, {
        doc: "Their film’s own colour, lit or not, so they read in the dark (0: only where the light is)."
    }).uniform(s.fromLamp, "lit from the ball", {
        min: 0,
        max: 1,
        step: .01
    }, {
        doc: "Where the light between the beams comes at them from: the ball itself (1), its glints and lit side turning as it passes, or level with them on its lens line (0, as a sheet of light)."
    }).uniform(s.near, "by the ball", {
        min: 0,
        max: 12,
        step: .1
    }, {
        doc: "How much brighter the glass right by the ball is: a pool of light round it."
    }).uniform(s.nearFall, "pool fades", {
        min: .05,
        max: 4,
        step: .05
    }, {
        doc: "How quickly that pool fades with the distance from the ball (smaller, a wider pool)."
    }).bind(i, "scattered", {
        label: "on the table",
        range: {
            min: 0,
            max: 160,
            step: 1
        },
        doc: "How many splinters stand on the open floor at first (dealt again as it changes; the broken glass is kept)."
    }), e.section("glass", "Bricks", !0).uniform(t.own, "own glow", {
        min: 0,
        max: .1,
        step: .001
    }, {
        doc: "Their film’s own colour, lit or not, at a glance: how much of the wall shows in the dark."
    }).uniform(t.glow, "thrown back", {
        min: 0,
        max: 3,
        step: .01
    }, {
        doc: "How bright the light their faces throw back is (the glint and the sheen round it)."
    }).uniform(t.through, "let through", {
        min: 0,
        max: 3,
        step: .01
    }, {
        doc: "How bright the light come through a face is, looking into it."
    }).uniform(t.inside, "inside", {
        min: 0,
        max: 1,
        step: .01
    }, {
        doc: "How much the light inside a brick shows, where a beam runs through it."
    }).uniform(t.rim, "edges", {
        min: 0,
        max: 3,
        step: .01
    }, {
        doc: "How bright their bevelled edges burn."
    }).uniform(t.far, "catch the ball", {
        min: 0,
        max: 2,
        step: .01
    }, {
        doc: "How brightly each brick’s faces catch the ball’s light just in from their edges, wherever it is on the table: the film’s colour on the side towards the ball, the colour it lets through on the far side."
    }).uniform(t.farFall, "catch fades", {
        min: 0,
        max: .3,
        step: .005
    }, {
        doc: "How quickly that fades with the distance from the ball."
    }).uniform(t.edge, "lit edges", {
        min: 0,
        max: 1,
        step: .01
    }, {
        doc: "How much of the light on the floor there (the beams, the colours come through the glass in front) shows in from their edges too."
    }).uniform(t.edgeOwn, "edges in the dark", {
        min: 0,
        max: 2,
        step: .01
    }, {
        doc: "How much of their own glow shows in from their edges, lit or not."
    }).uniform(t.edgeReach, "edge reach", {
        min: .01,
        max: .2,
        step: .005
    }, {
        doc: "How far in from an edge a face is lit (units)."
    }).uniform(t.pool, "pooled", {
        min: 0,
        max: 1,
        step: .01
    }, {
        doc: "How much of the light come through a brick pools across its faces towards the side away from the ball."
    }).uniform(t.caught, "caught light", {
        min: 0,
        max: 3,
        step: .01
    }, {
        doc: "How bright a light caught in a brick glows: a flare’s ember, a spark."
    }).uniform(t.bounced, "reflections", {
        min: 0,
        max: 3,
        step: .01
    }, {
        doc: "How much the glass’s reflections on the floor light them."
    }).uniform(t.near, "by the ball", {
        min: 0,
        max: 12,
        step: .1
    }, {
        doc: "How much brighter a brick right by the ball is."
    }).uniform(t.nearFall, "pool fades", {
        min: .05,
        max: 4,
        step: .05
    }, {
        doc: "How quickly that fades with the distance from the ball."
    }).uniform(t.knee, "knee", {
        min: 0,
        max: 3,
        step: .01
    }, {
        doc: "How soon the brightest is eased off, so it keeps its colour rather than burning white (0: never)."
    }), e.section("glass", "Reflections", !0).bind(i, "bounces", {
        label: "bounces",
        range: {
            min: 0,
            max: k,
            step: 1
        },
        doc: "How many times the light’s reflected, glass to glass."
    }).uniform(b.strength, "strength", {
        min: 0,
        max: 3,
        step: .01
    }, {
        doc: "How strong the reflections are, all told."
    }).uniform(b.gain, "each bounce", {
        min: 0,
        max: 1.5,
        step: .01
    }, {
        doc: "How strong each bounce is next to the one before, besides what the glass itself reflects."
    }).uniform(b.reach, "reach", {
        min: 1,
        max: 16,
        step: .1
    }, {
        doc: "How far past its glass a reflection may carry at most."
    }).uniform(x.spread, "prism", {
        min: 0,
        max: .06,
        step: .001
    }, {
        doc: "How far apart (radians) red’s and blue’s rays are turned at the edges of the shadows and reflections: the rainbow fringes."
    }), e.section("air", "Haze", !0).bind(i, "hazeThickness", {
        label: "thickness",
        range: {
            min: 0,
            max: 3,
            step: .01
        },
        doc: "How thick the haze is at the floor (0: clear air; the Fog power thickens it)."
    }).uniform(a.height, "thins over", {
        min: .05,
        max: 2,
        step: .01
    }, {
        doc: "How quickly it thins with height: its thickness falls by e every so high."
    }).uniform(a.top, "top", {
        min: .1,
        max: 4,
        step: .05
    }, {
        doc: "Above this the air’s clear."
    }).uniform(a.glow, "glow", {
        min: 0,
        max: 40,
        step: .1
    }, {
        doc: "How strongly the light shows in it."
    }).uniform(a.forward, "forward", {
        min: 0,
        max: .95,
        step: .01
    }, {
        doc: "How much it scatters light on forwards (bright looking into the ball); 0 evenly every way."
    }).uniform(a.patchy, "patchy", {
        min: 0,
        max: 1,
        step: .01
    }, {
        doc: "How patchy it is: 0 even, 1 thick and thin by turns."
    }).uniform(a.patch, "patch size", {
        min: .1,
        max: 4,
        step: .05
    }, {
        doc: "About how wide its patches are."
    }).uniform(a.stir, "stirred", {
        min: 0,
        max: 4,
        step: .05
    }, {
        doc: "How much the ball drags the haze round with it as it flies."
    }), e.section("air", "Dust", !0).bind(u.sprite, "visible", {
        label: "dust",
        doc: "Motes drifting in the air, lit where the beams run through them."
    }).uniform(u.brightness, "brightness", {
        min: 0,
        max: 4,
        step: .05
    }, {
        doc: "How bright the motes are lit."
    }).uniform(u.size, "size", {
        min: .002,
        max: .04,
        step: .001
    }, {
        doc: "How big a mote looks."
    }), e.section("picture", "Floor", !0).uniform(f.albedo, "colour", {
        min: 0,
        max: 1,
        step: .01
    }, {
        doc: "How pale the table is (how much of the light it gives back)."
    }).uniform(f.ambient, "room light", {
        min: 0,
        max: .1,
        step: .001
    }, {
        doc: "The room’s own faint light on it, so the dark parts read as a table."
    }).uniform(h.blocks.albedo, "rails", {
        min: 0,
        max: 1,
        step: .01
    }, {
        doc: "How pale the rails and solid blocks are where the light falls on them."
    }), e.section("picture", "Lens", !0).bind(i, "dof", {
        label: "depth of field",
        id: "dof",
        doc: "Sharp on the ball, the far table and the near floor soft, the bright glints spread into discs."
    }).uniform(m.lens.aperture, "aperture", {
        min: 0,
        max: 1,
        step: .01
    }, {
        doc: "How wide the lens is open: wider, the less is sharp round the ball."
    }).uniform(m.lens.cap, "widest blur", {
        min: .002,
        max: .06,
        step: .001
    }, {
        doc: "The widest a blur spreads, as a share of the picture’s height (and the lens’s cost)."
    }).bind(i, "focusPace", {
        label: "focus pace",
        range: {
            min: .3,
            max: 12,
            step: .1
        },
        doc: "How quickly the focus follows the ball, as a focus puller would."
    }), e.section("picture", "Grade", !0).bind(i, "exposure", {
        range: {
            min: .2,
            max: 3,
            step: .01
        },
        doc: "How bright the whole picture is."
    }).bind(m, "strength", {
        label: "bloom",
        range: {
            min: 0,
            max: 3,
            step: .01
        },
        doc: "How strongly what’s past white glows (the ball, the burning edges, the crossings)."
    }).uniform(m.vignette, "vignette", {
        min: 0,
        max: 2,
        step: .01
    }, {
        doc: "How much the corners darken, as a dark room’s do."
    }), e.section("picture", "Resolution", !0).bind(i.resolution.settings, "adaptiveResolution", {
        label: "adaptive",
        doc: "Draw at a lower resolution while frames run slow, and back up when they’re quick again (off: always full)."
    }).bind(i.resolution.settings, "minPixelRatio", {
        label: "floor",
        range: {
            min: .5,
            max: 2,
            step: .05
        },
        doc: "The lowest it drops to, in pixels drawn per screen pixel (1: a screen’s own; the most, on a retina screen, is 2)."
    }), e.section("game", "Pace", !0).bind(d, "first", {
        label: "at first",
        range: {
            min: 2,
            max: 14,
            step: .1
        },
        doc: "How fast the light goes on the first wall, units a second (from the next wall or game)."
    }).bind(d, "wall", {
        label: "each wall",
        range: {
            min: 0,
            max: 2,
            step: .01
        },
        doc: "How much faster it starts each wall after."
    }).bind(d, "hit", {
        label: "each hit",
        range: {
            min: 0,
            max: .4,
            step: .01
        },
        doc: "How much faster it goes each time it breaks glass."
    }).bind(d, "most", {
        label: "fastest",
        range: {
            min: 3,
            max: 20,
            step: .1
        },
        doc: "The fastest it ever goes."
    }), e.section("game", "Powers", !0).bind(p, "dropChance", {
        label: "chance",
        range: {
            min: 0,
            max: 1,
            step: .01
        },
        doc: "How likely a broken box drops a glass marble with a power in it (at most three rolling at once)."
    });
    const {
        sound: n
    } = i;
    if (n) {
        const o = {
            range: {
                min: 0,
                max: 2,
                step: .01
            }
        };
        e.section("sound", "Mix", !0).bind(n, "effects", {
            label: "game",
            ...o,
            doc: "The game’s own sounds: the glass breaking, the light off the paddle and rails, the powers, the walls rising and broken."
        }).bind(n, "shards", {
            label: "falling glass",
            ...o,
            doc: "The broken glass tinkling down onto the table and knocking the bricks."
        }).bind(n, "ambience", {
            label: "room",
            ...o,
            doc: "The room’s own: a deep hush, and the glass singing quietly in it."
        }).bind(n, "hum", {
            label: "ball’s hum",
            ...o,
            doc: "The ball of light humming as it flies, as a lightsaber does: a little higher the faster it goes, across the court with it, swinging each time it turns; louder while the lance burns."
        }).bind(n, "echo", {
            ...o,
            doc: "How much of it the dark room echoes back."
        })
    }
    return e.finish(), e
}
export {
    G as breakingPanel
};