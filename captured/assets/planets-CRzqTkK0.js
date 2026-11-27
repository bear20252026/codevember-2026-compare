const e = {
    name: "Solace",
    radius: 4.2,
    epithet: "A quiet yellow star"
  },
  a = [{
    id: "ember",
    type: "world",
    name: "Ember",
    epithet: "Still molten",
    about: "So near its star the low ground never set: seas of glowing rock, a black crust cracking over them, a thin smoky air.",
    swatch: "#ff7a3a",
    orbit: {
      distance: 12.5,
      period: 34,
      phase: .15,
      incline: .03
    },
    dayHours: 61,
    look: {
      radius: .85,
      surface: {
        kind: "lava",
        seed: 4242,
        faceSize: 144,
        meshSize: 192,
        hydrologySize: 48,
        landFraction: .62,
        relief: .07,
        mountainHeight: 1900
      },
      sea: "lava",
      air: {
        colour: [1, .5, .25],
        height: .05,
        strength: .45
      },
      spin: .03,
      tilt: .05,
      forming: "#ff9a5a"
    }
  }, {
    id: "saffra",
    type: "world",
    name: "Saffra",
    epithet: "Red dust, dry seas",
    about: "Its seas dried long ago to pale salt flats in the basins. Rust-red uplands, dark old rock on the heights, frost at the poles.",
    swatch: "#d0804a",
    orbit: {
      distance: 18,
      period: 55,
      phase: .62,
      incline: -.02
    },
    dayHours: 25,
    look: {
      radius: 1.05,
      surface: {
        kind: "desert",
        seed: 77,
        faceSize: 160,
        meshSize: 208,
        hydrologySize: 48,
        landFraction: .86,
        relief: .085,
        mountainHeight: 2200
      },
      air: {
        colour: [.9, .55, .4],
        height: .07,
        strength: .55
      },
      spin: .06,
      tilt: .44,
      forming: "#ffb07a"
    }
  }, {
    id: "verdance",
    type: "world",
    name: "Verdance",
    epithet: "The big planet, small",
    about: "Seed 1337, the same seed the big planet grows from, on a grid a quarter as fine: the same continents, rivers and ranges in miniature, and its woods as trees you can come down among.",
    swatch: "#5aa06a",
    orbit: {
      distance: 25,
      period: 80,
      phase: .35,
      incline: 0
    },
    dayHours: 24,
    look: {
      radius: 1.4,
      surface: {
        kind: "temperate",
        seed: 1337,
        faceSize: 192,
        hydrologySize: 64,
        meshSize: 256,
        trees: 1.1,
        landFraction: .72,
        relief: .05
      },
      sea: "water",
      air: {
        colour: [.16, .4, 1],
        height: .06,
        strength: 1
      },
      clouds: {
        cover: .5,
        seed: 11,
        drift: .012
      },
      spin: .05,
      tilt: .41,
      forming: "#9fd4ff"
    },
    moon: {
      name: "Pale",
      distance: 3.6,
      period: 18,
      look: {
        radius: .32,
        surface: {
          kind: "barren",
          seed: 31,
          faceSize: 96,
          meshSize: 128,
          hydrologySize: 36,
          landFraction: .8,
          relief: .06,
          erosionPasses: 4
        },
        spin: .35,
        forming: "#cccccc"
      }
    }
  }, {
    id: "thalassa",
    type: "world",
    name: "Thalassa",
    epithet: "Islands in a warm sea",
    about: "Nearly all ocean: green island arcs and reefs in turquoise shallows, under a deep wet air and a lot of cloud.",
    swatch: "#3fb3c0",
    orbit: {
      distance: 33,
      period: 112,
      phase: .85,
      incline: .04
    },
    dayHours: 19,
    look: {
      radius: 1.2,
      surface: {
        kind: "tropical",
        seed: 2024,
        faceSize: 160,
        meshSize: 208,
        hydrologySize: 48,
        landFraction: .28,
        relief: .06,
        mountainHeight: 1800
      },
      sea: "water",
      seaColour: "#08406a",
      air: {
        colour: [.2, .55, 1],
        height: .075,
        strength: 1.15
      },
      clouds: {
        cover: .62,
        seed: 5,
        drift: .018
      },
      spin: .08,
      tilt: .2,
      forming: "#7fe0e0"
    }
  }, {
    id: "rime",
    type: "world",
    name: "Rime",
    epithet: "Ice to the equator",
    about: "Far out and cold: its sea froze over into floes, its land lies under snow, and only the steepest rock shows through.",
    swatch: "#bcd6f0",
    orbit: {
      distance: 41,
      period: 150,
      phase: .05,
      incline: -.05
    },
    dayHours: 33,
    look: {
      radius: .95,
      surface: {
        kind: "ice",
        seed: 909,
        faceSize: 144,
        meshSize: 192,
        hydrologySize: 48,
        landFraction: .55,
        relief: .07
      },
      sea: "ice",
      air: {
        colour: [.5, .7, 1],
        height: .05,
        strength: .6
      },
      clouds: {
        cover: .25,
        seed: 8,
        drift: .006,
        tint: "#eef4ff"
      },
      spin: .04,
      tilt: .7,
      forming: "#d8ecff"
    }
  }, {
    id: "aurel",
    type: "giant",
    name: "Aurel",
    epithet: "A banded giant",
    about: "Not made by the generator: a ball of gas, banded by its winds, with one long-lived storm, and rings of ice that its shadow falls across.",
    swatch: "#d8b47a",
    orbit: {
      distance: 56,
      period: 240,
      phase: .5,
      incline: .02
    },
    dayHours: 10,
    giant: {
      radius: 3.4,
      look: {
        bands: ["#e8d3a8", "#b98a5a", "#f2e6cc", "#9a6a44", "#d9b98a"],
        storm: "#c0603a",
        seed: 3.7
      },
      rings: {
        inner: 1.35,
        outer: 2.3,
        tint: "#dccbab",
        tilt: 0
      },
      air: {
        colour: [.8, .7, .5],
        height: .03,
        strength: .4
      },
      spin: .14,
      tilt: .38
    }
  }];
export {
  a as P, e as S
};