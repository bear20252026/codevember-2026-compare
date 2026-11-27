import {
    d as w,
    f as b
} from "./panel-CekO1Wok.js";
import {
    H as c,
    P as p,
    E as x,
    R as g
} from "./index-WW-9L0ZL.js";
import "./values-BVj0PxuC.js";
import "./codevember-DZnWM2p0.js";
import "./webgpu-CSyF2qM9.js";
import "./rng-CXptGRYr.js";
import "./lens-BuN8v8Zo.js";
import "./device-BjAlnH9D.js";
import "./resolution-DeMJQy0C.js";
const y = [{
        id: "air",
        title: "Air",
        hint: "The haze and the dust"
    }, {
        id: "light",
        title: "Light",
        hint: "Beams, glows, glass"
    }, {
        id: "climb",
        title: "Climb",
        hint: "The camera and the tower"
    }, {
        id: "picture",
        title: "Picture",
        hint: "Exposure, bloom, grain, resolution"
    }],
    H = {
        stutter: "rings stutter",
        chase: "run down the rail",
        beat: "slow beat",
        flood: "flood",
        blackout: "blackout",
        solo: "one alone",
        fade: "fade to black",
        ascent: "fade, then one by one up"
    },
    k = {
        still: "still",
        spiral: "spiral",
        helix: "double helix",
        lighthouse: "lighthouse",
        tide: "tide",
        answer: "call and answer",
        chord: "chord",
        rain: "rain",
        cascade: "cascade"
    };

function C(i, f, m) {
    const {
        air: n,
        view: d,
        picture: o,
        rail: a,
        hands: u
    } = i, {
        light: e,
        strip: h
    } = d, t = w({
        title: "The Babel Beacon",
        store: "codevember-babel-panel",
        accent: "#e9dfc8",
        first: b(),
        tabs: y,
        screenshot: () => i.screenshot(),
        link: () => location.href,
        carried: f,
        onChange: m,
        applied: m
    });
    t.section("air", "Haze", !0).uniform(n.density, "thickness", {
        min: .005,
        max: .2,
        step: .001
    }, {
        doc: "How thick the haze is: how soon the walls are lost in it."
    }).uniform(n.glow, "its own light", {
        min: 0,
        max: 4,
        step: .01
    }, {
        doc: "How bright the haze is of itself, away from any beam."
    }).uniform(n.scatter, "beams in it", {
        min: 0,
        max: .2,
        step: .001
    }, {
        doc: "How strongly a beam’s light shows in the haze."
    }).uniform(n.forward, "forward", {
        min: 0,
        max: .85,
        step: .01
    }, {
        doc: "How much it scatters light on forwards: beams coming at you brighter than those going away (0: all alike)."
    }).uniform(n.taken, "taken", {
        min: 0,
        max: .2,
        step: .001
    }, {
        doc: "How much of its light a beam loses, a metre."
    }).uniform(n.wisps, "wisps", {
        min: 0,
        max: 1,
        step: .01
    }, {
        doc: "How patchy the haze is in the beams (0: even)."
    }).uniform(n.draft, "draft", {
        min: 0,
        max: 1,
        step: .01
    }, {
        doc: "How fast its wisps rise up the shaft, metres a second."
    }), t.section("air", "Dust", !0).bind(e.dust.sprite, "visible", {
        label: "dust",
        doc: "Motes in the air, lit as they drift through a beam."
    }).uniform(e.dust.brightness, "brightness", {
        min: 0,
        max: 8,
        step: .05
    }, {
        doc: "How bright a lit mote is."
    }).uniform(e.dust.size, "size", {
        min: .002,
        max: .03,
        step: .001
    }, {
        doc: "How big a mote is, in metres."
    }), t.section("air", "Flecks", !0).bind(e.flecks, "count", {
        label: "how many",
        range: {
            min: 0,
            max: e.flecks.most,
            step: 100
        },
        doc: "Lint, ash and fibres adrift in the air near by."
    }).uniform(e.flecks.brightness, "brightness", {
        min: 0,
        max: 6,
        step: .05
    }, {
        doc: "How bright one is in a beam, or by a ring."
    }).uniform(e.flecks.ambient, "out of the light", {
        min: 0,
        max: 3,
        step: .05
    }, {
        doc: "How much they show away from any light."
    }).uniform(e.flecks.size, "size", {
        min: .001,
        max: .03,
        step: 2e-4
    }, {
        doc: "How big one is, in metres."
    }).uniform(e.flecks.tumbles, "tumbles", {
        min: 0,
        max: 1,
        step: .01
    }, {
        doc: "How fast they turn over."
    }).uniform(e.flecks.drift.pace, "drifts", {
        min: 0,
        max: 6,
        step: .05
    }, {
        doc: "How fast they drift."
    }), t.section("light", "Colour", !0).bind(i.score.hues, "hue", {
        label: "rings",
        id: "hue",
        choices: {
            changing: "changing",
            ...Object.fromEntries(c.map(s => [s, s]))
        },
        doc: "The colour of the rings’ light, along natural light from sky to amber: one held, or changing as it climbs and waits (sky every other one)."
    });
    const {
        patterns: l
    } = i.score;
    t.section("light", "Patterns", !0).bind(l, "on", {
        label: "play",
        doc: "The lights are always gently doing something: bands climbing the rail, a tide, a chord (off: they stand as they are)."
    }).bind(l, "depth", {
        label: "how much",
        range: {
            min: 0,
            max: 1.25,
            step: .01
        },
        doc: "How far they take the lights down (1: the lamps by a third, the rings nearly all the way)."
    }).bind(l, "pace", {
        label: "how often",
        range: {
            min: .2,
            max: 6,
            step: .05
        },
        doc: "How soon one goes into the next (1: each about a minute)."
    }).bind(l, "held", {
        label: "which",
        choices: {
            "in turn": "in turn",
            ...Object.fromEntries(p.map(s => [k[s], s]))
        },
        doc: "One of them held, or each in its turn."
    }).bind(l, "strikes", {
        label: "flashes",
        doc: "Some lamps and rings flash, each in its own time, and fall away (never more than two in a second; none where less motion’s asked for)."
    }).bind(l, "flashes", {
        label: "flashing",
        range: {
            min: .1,
            max: 3,
            step: .05
        },
        doc: "How often they flash, beside the usual."
    });
    const {
        effects: r
    } = i.score;
    return t.section("light", "Effects", !0).bind(r, "on", {
        label: "play",
        doc: "The lights do something you can’t miss: the rings stutter, the air floods from behind the stair, all’s cut to black but one ring, or fades out (none where less motion’s asked for)."
    }).bind(r, "continuous", {
        doc: "One straight into the next, always, with no waiting (off: one every so often)."
    }).bind(r, "often", {
        label: "every",
        range: {
            min: 4,
            max: 180,
            step: 1
        },
        doc: "How long between them, about, in seconds (when they aren’t continuous)."
    }).bind(r, "strength", {
        label: "how strong",
        range: {
            min: 0,
            max: 1.5,
            step: .01
        },
        doc: "How far they take the lights."
    }).bind(r, "speed", {
        label: "how fast",
        range: {
            min: .3,
            max: 2,
            step: .05
        },
        doc: "How fast they go (1: no light on and off more than twice a second; past 1.5, there may be, which can be hard on some eyes)."
    }).bind(r, "which", {
        choices: {
            "in turn": "in turn",
            ...Object.fromEntries(x.map(s => [H[s], s]))
        },
        doc: "One of them, or each in its turn."
    }).button("Play one now", () => r.play()), t.section("light", "Lights out", !0).bind(i.score.out, "lamps", {
        label: "lamps, in ten",
        range: {
            min: 0,
            max: 10,
            step: .5
        },
        doc: "How many lamps in ten are out, any of them, not every so many along."
    }).bind(i.score.out, "rings", {
        label: "rings, in ten",
        range: {
            min: 0,
            max: 10,
            step: .5
        },
        doc: "How many of the lit rings in ten are out."
    }).bind(i.score.out, "wanders", {
        label: "changes",
        range: {
            min: 0,
            max: 180,
            step: 1
        },
        doc: "How soon which ones are out changes, in seconds or so: some go out, others come on (0: it doesn’t)."
    }), t.section("light", "Strip light", !0).bind(i.score.strip, "on", {
        doc: "A strip of light wound up the inside of the stair, on the parapet’s inner face near the steps."
    }).bind(i.score.strip, "hue", {
        label: "colour",
        choices: {
            ...Object.fromEntries(c.map(s => [s, s])),
            "as the rings": "as the rings"
        },
        doc: "Its colour, along natural light from sky to amber: one of them, or whatever the rings are there."
    }).bind(i.score.strip, "plays", {
        label: "plays along",
        doc: "It does what the patterns and the effects do (off: it stays as it is, though all the rest goes dark)."
    }).uniform(h.face, "itself", {
        min: 0,
        max: 12,
        step: .05
    }, {
        doc: "How bright the strip itself is."
    }).uniform(h.onStair, "on the stair", {
        min: 0,
        max: 4,
        step: .01
    }, {
        doc: "How bright its light is on the steps, the parapet, the core."
    }).uniform(h.inAir, "in the air", {
        min: 0,
        max: 6,
        step: .01
    }, {
        doc: "How brightly the haze inside the stair shows its light."
    }).uniform(h.reach, "reach", {
        min: .5,
        max: 20,
        step: .1
    }, {
        doc: "How far its light goes on the stair, in metres."
    }).uniform(h.spread, "spread", {
        min: .3,
        max: 6,
        step: .05
    }, {
        doc: "How far its light goes in the air, in metres."
    }).uniform(h.height, "height", {
        min: .2,
        max: 1.1,
        step: .01
    }, {
        doc: "How high over the steps it runs, in metres."
    }), t.section("light", "On surfaces", !0).uniform(e.beams.onSurfaces, "beams", {
        min: 0,
        max: 4,
        step: .01
    }, {
        doc: "How bright a beam’s light is on what stands in it: the spots on the walls, a wire crossing one."
    }).uniform(e.glows.onSurfaces, "glows", {
        min: 0,
        max: 4,
        step: .01
    }, {
        doc: "How bright the lamps’ and spots’ light is on what’s round them."
    }).uniform(d.solid.strength, "room light", {
        min: 0,
        max: 6,
        step: .05
    }, {
        doc: "The air’s own light on the stair and the walls."
    }), t.section("light", "Glows in the air", !0).uniform(e.glows.inAir, "all", {
        min: 0,
        max: 4,
        step: .01
    }, {
        doc: "How bright the lit haze is round the lamps, the waists and the spots."
    }).bind(e.glow, "lamps", {
        range: {
            min: 0,
            max: 4,
            step: .01
        },
        doc: "Round each lamp."
    }).bind(e.glow, "waists", {
        range: {
            min: 0,
            max: 4,
            step: .01
        },
        doc: "Round each waist."
    }).bind(e.glow, "walls", {
        range: {
            min: 0,
            max: 6,
            step: .01
        },
        doc: "Off each lit wall."
    }).bind(e.glow, "glass", {
        range: {
            min: 0,
            max: 4,
            step: .01
        },
        doc: "Round each lit lens."
    }), t.section("light", "Rings", !0).uniform(e.rings.brightness, "face", {
        min: 0,
        max: 20,
        step: .1
    }, {
        doc: "How bright a lit ring’s own face is."
    }).bind(e.glow, "rings", {
        label: "in the air",
        range: {
            min: 0,
            max: 6,
            step: .01
        },
        doc: "How brightly the haze round a lit ring shows its colour."
    }).bind(e.glow, "ringsNear", {
        label: "on things",
        range: {
            min: 0,
            max: 4,
            step: .01
        },
        doc: "How bright a ring’s light is on what’s round it."
    }).bind(e.glow, "ringsClose", {
        label: "close by",
        range: {
            min: 0,
            max: 12,
            step: .01
        },
        doc: "How brightly the haze right by a lit ring shows its colour."
    }).bind(e.glow, "flood", {
        label: "the flood",
        range: {
            min: 0,
            max: 6,
            step: .01
        },
        doc: "How bright the light behind the stair is, when an effect floods the air."
    }).bind(e.reach, "wide", {
        label: "reach",
        range: {
            min: 1,
            max: 12,
            step: .1
        },
        doc: "How far its light reaches, in metres."
    }).uniform(e.rings.inPanes, "in the panes", {
        min: 0,
        max: 1,
        step: .01
    }, {
        doc: "How much of a ring shows in the windows’ glass."
    }), t.section("light", "Glass", !0).uniform(e.lenses.dust, "dirt", {
        min: 0,
        max: 4,
        step: .01
    }, {
        doc: "How brightly the dust and smears on the glass show where light goes through."
    }).uniform(e.lenses.streak, "streak", {
        min: 0,
        max: 4,
        step: .01
    }, {
        doc: "The broken line its grooves throw across it, towards the eye."
    }).uniform(e.lenses.rim, "rim", {
        min: 0,
        max: 4,
        step: .01
    }, {
        doc: "How bright its edge is."
    }).uniform(o.bend, "bends", {
        min: 0,
        max: 1.5,
        step: .01
    }, {
        doc: "How much it bends what’s seen through it (0: clear as air)."
    }).uniform(o.glassTint, "takes", {
        min: 0,
        max: .6,
        step: .01
    }, {
        doc: "How much of what’s seen through it the glass takes."
    }), t.section("climb", "Camera", !0).bind(u, "drag", {
        id: "camera.drag",
        choices: {
            "goes round": "round",
            "looks about": "look"
        },
        doc: "What a drag does: goes round the stair, or looks about from where it is. The right button does the other."
    }).bind(a, "distance", {
        id: "camera.distance",
        range: {
            min: g.near,
            max: g.far,
            step: .1
        },
        doc: "How far off the axis it is, in metres (Shift and the wheel, or a pinch): nearer, it’s in among the lenses."
    }).bind(a, "drifting", {
        label: "climbs",
        id: "drifts",
        doc: "Left alone, it climbs on its own (off: paused; Space)."
    }).bind(a, "waits", {
        label: "after",
        id: "camera.after",
        range: {
            min: 0,
            max: 60,
            step: .5
        },
        doc: "How long it’s left alone before it does, in seconds."
    }).bind(a, "drift", {
        label: "how fast",
        id: "camera.drift",
        range: {
            min: -8,
            max: 8,
            step: .05
        },
        doc: "How fast it climbs left alone, metres a second (below 0: down)."
    }).bind(a, "weight", {
        range: {
            min: .3,
            max: 6,
            step: .05
        },
        doc: "How soon its climbing comes to rest (lower: heavier)."
    }).bind(a, "follow", {
        label: "look",
        range: {
            min: 1,
            max: 20,
            step: .1
        },
        doc: "How closely the look follows the hand, and how closely it’s carried round."
    }).bind(a, "leans", {
        id: "camera.leans",
        range: {
            min: 0,
            max: 4,
            step: .1
        },
        doc: "How much it looks the way it’s climbing: degrees, for each metre a second (0: not at all)."
    }).bind(i, "fov", {
        label: "field of view",
        id: "fov",
        range: {
            min: 30,
            max: 90,
            step: 1
        },
        doc: "How wide the lens is, in degrees up and down."
    }), t.section("climb", "Tower", !0).bind(d, "sliding", {
        label: "glass slides",
        id: "sliding",
        doc: "Some of the lenses slide slowly along their wires, and the waists and spots with them."
    }).bind(i, "pace", {
        label: "how fast",
        id: "pace",
        range: {
            min: 0,
            max: 8,
            step: .05
        },
        doc: "How fast they slide (1: 20 to 40 seconds there and back)."
    }).button("Another tower", () => {
        i.reseed(1 + Math.floor(Math.random() * 99999)), m()
    }), t.section("picture", "Grade", !0).bind(i, "exposure", {
        range: {
            min: .2,
            max: 4,
            step: .01
        },
        doc: "How bright the whole picture is."
    }).uniform(o.adapts, "eye adapts", {
        min: 0,
        max: 1,
        step: .01
    }, {
        doc: "How much the exposure follows what’s seen: looking into a lamp, the rest goes dark (0: not at all)."
    }).uniform(o.contrast, "contrast", {
        min: .6,
        max: 1.8,
        step: .01
    }, {
        doc: "Round the middle grey."
    }).uniform(o.saturation, "colour", {
        min: 0,
        max: 2,
        step: .01
    }, {
        doc: "How much colour there is (0: none)."
    }).uniform(o.bloomStrength, "bloom", {
        min: 0,
        max: 3,
        step: .01
    }, {
        doc: "How strongly what’s past white glows: the nozzles, the waists."
    }).uniform(o.veil, "veil", {
        min: 0,
        max: 3,
        step: .01
    }, {
        doc: "The wide faint glow of light scattered twice in the haze."
    }).uniform(o.vignette, "corners", {
        min: 0,
        max: 1.5,
        step: .01
    }, {
        doc: "How much the corners darken."
    }).uniform(o.fringe, "lens fringe", {
        min: 0,
        max: .004,
        step: 1e-4
    }, {
        doc: "How far the picture’s colours part towards the corners."
    }).uniform(o.grain, "grain", {
        min: 0,
        max: .2,
        step: .005
    }, {
        doc: "Film grain (it also keeps the long dim gradients from banding)."
    }), t.section("picture", "Flare", !0).uniform(o.glare, "glare", {
        min: 0,
        max: 4,
        step: .01
    }, {
        doc: "A lamp looking at you: its disc and rays."
    }).uniform(o.streaks.strength, "streaks", {
        min: 0,
        max: .5,
        step: .005
    }, {
        doc: "The thin level line thrown by what’s hottest: a pinch, a nozzle."
    }).uniform(o.ghosts.strength, "ghosts", {
        min: 0,
        max: .2,
        step: .001
    }, {
        doc: "Three faint discs through the picture’s middle, for the lamp glaring most."
    }), t.section("picture", "Depth of field", !0).bind(i, "focus", {
        label: "on",
        doc: "Seen through a lens: the glass or ring it’s focused on sharp, the rest soft."
    }).uniform(o.lens.aperture, "aperture", {
        min: 0,
        max: .4,
        step: .005
    }, {
        doc: "How wide the lens is open, in metres: wider, softer."
    }).bind(e.puller, "pace", {
        label: "focus takes",
        range: {
            min: .1,
            max: 8,
            step: .05
        },
        doc: "How long it takes to come round to another thing, in seconds."
    }).uniform(o.lens.cap, "widest blur", {
        min: .002,
        max: .05,
        step: .001
    }, {
        doc: "The softest anything gets: a share of the picture’s height."
    }), t.section("picture", "Resolution", !0).bind(i.resolution.settings, "adaptiveResolution", {
        label: "adaptive",
        doc: "Draw at a lower resolution while frames run slow, and back up when they’re quick again (off: always full)."
    }).bind(i.resolution.settings, "minPixelRatio", {
        label: "floor",
        range: {
            min: .5,
            max: 2,
            step: .05
        },
        doc: "The lowest it drops to, in pixels drawn per screen pixel."
    }), t.finish(), t
}
export {
    C as babelPanel
};