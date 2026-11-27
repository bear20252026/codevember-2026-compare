var Co = Object.defineProperty;
var Wo = (ce, le, Re) => le in ce ? Co(ce, le, {
    enumerable: !0,
    configurable: !0,
    writable: !0,
    value: Re
}) : ce[le] = Re;
var Ve = (ce, le, Re) => Wo(ce, typeof le != "symbol" ? le + "" : le, Re);
(function() {
    "use strict";
    class ce {
        constructor(c) {
            Ve(this, "state");
            this.state = c >>> 0
        }
        next() {
            let c = this.state += 1831565813;
            return c = Math.imul(c ^ c >>> 15, c | 1), c ^= c + Math.imul(c ^ c >>> 7, c | 61), ((c ^ c >>> 14) >>> 0) / 4294967296
        }
        range(c, M) {
            return c + (M - c) * this.next()
        }
        int(c, M) {
            return c + Math.floor(this.next() * (M - c + 1))
        }
        gaussian() {
            const c = 1 - this.next(),
                M = this.next();
            return Math.sqrt(-2 * Math.log(c)) * Math.cos(2 * Math.PI * M)
        }
        fork(c) {
            let M = this.state ^ 2654435769;
            for (let i = 0; i < c.length; i++) M = Math.imul(M ^ c.charCodeAt(i), 16777619);
            return new ce(M >>> 0)
        }
    }
    const le = 63.6,
        Re = {
            riverside: {
                title: "riverside smallholding",
                acres: [1.3, 2.8],
                canopy: [.02, .08],
                water: [9, 24, 55],
                minRise: 1.2,
                slopeMost: .2,
                stilted: .35,
                stilts: [.8, 1.4],
                homes: [
                    ["house", 3],
                    ["verandaHouse", 2],
                    ["raftHouse", 1],
                    ["stiltHouse", 1]
                ],
                moreHomes: [0, 0],
                work: [
                    ["cookhouse", 3],
                    ["boatShed", 2],
                    ["smokehouse", 1.5],
                    ["granary", 1.5],
                    ["coop", 1.5],
                    ["pressShed", 1]
                ],
                workCount: [2, 4],
                care: [
                    ["birdHide", 1],
                    ["nursery", 1]
                ],
                careCount: [0, 1],
                shrine: .12,
                fieldDepth: [11, 18],
                fieldLength: [16, 34],
                tilled: [.4, .62],
                crops: [
                    ["manioc", 3],
                    ["maize", 2.2],
                    ["beans", 1],
                    ["yam", 1],
                    ["sugarcane", .7],
                    ["pineapple", .5],
                    ["fallow", 1]
                ],
                paddies: .6,
                orchards: [1, 2],
                fruit: [
                    ["banana", 2.2],
                    ["citrus", 1],
                    ["cacao", 1],
                    ["mango", .7],
                    ["papaya", .6],
                    ["coconut", .5]
                ],
                kept: [1, 4],
                ragged: 1.6,
                stretch: [1.15, 1.8],
                along: "bank",
                openBank: !0,
                track: !1,
                pond: .08,
                pen: .35
            },
            stilt: {
                title: "stilt house on the flood plain",
                acres: [.9, 2.2],
                canopy: [.02, .1],
                water: [5, 12, 30],
                minRise: .2,
                slopeMost: .22,
                stilted: 1,
                stilts: [1.8, 2.8],
                homes: [
                    ["stiltHouse", 4],
                    ["raftHouse", 1.2]
                ],
                moreHomes: [0, 0],
                work: [
                    ["boatShed", 2.5],
                    ["granary", 2],
                    ["smokehouse", 2],
                    ["coop", 1],
                    ["cookhouse", 1]
                ],
                workCount: [1, 3],
                care: [
                    ["birdHide", 1]
                ],
                careCount: [0, 1],
                shrine: .08,
                fieldDepth: [10, 16],
                fieldLength: [14, 28],
                tilled: [.45, .7],
                crops: [
                    ["maize", 2],
                    ["manioc", 1.5],
                    ["beans", 1.2],
                    ["sugarcane", 1],
                    ["yam", .6],
                    ["fallow", .8]
                ],
                paddies: .95,
                orchards: [0, 1],
                fruit: [
                    ["banana", 3],
                    ["coconut", 1.2],
                    ["papaya", 1]
                ],
                kept: [.5, 2.5],
                ragged: 1.3,
                stretch: [1.3, 2.1],
                along: "bank",
                openBank: !0,
                track: !1,
                pond: 0,
                pen: .15
            },
            terraces: {
                title: "hillside terraces",
                acres: [1.2, 2.6],
                canopy: [.02, .07],
                water: [14, 45, 130],
                minRise: 2,
                slopeMost: .34,
                stilted: .25,
                stilts: [.6, 1.2],
                homes: [
                    ["house", 3],
                    ["verandaHouse", 2]
                ],
                moreHomes: [0, 0],
                work: [
                    ["granary", 2.5],
                    ["cookhouse", 2],
                    ["mill", 1.5],
                    ["dryingPatio", 1.5],
                    ["kiln", 1],
                    ["coop", 1.5]
                ],
                workCount: [2, 4],
                care: [
                    ["nursery", 1],
                    ["lookout", 1]
                ],
                careCount: [0, 1],
                shrine: .15,
                fieldDepth: [5.5, 9],
                fieldLength: [18, 44],
                tilled: [.55, .8],
                crops: [
                    ["maize", 2.5],
                    ["beans", 2],
                    ["yam", 1.5],
                    ["manioc", 1.5],
                    ["pineapple", 1.2],
                    ["vegetables", .6],
                    ["fallow", .6]
                ],
                paddies: .25,
                orchards: [1, 2],
                fruit: [
                    ["citrus", 2],
                    ["banana", 1.5],
                    ["cacao", 1],
                    ["mango", .8],
                    ["papaya", .8]
                ],
                kept: [1, 3.5],
                ragged: 1.4,
                stretch: [1.3, 2],
                along: "contour",
                openBank: !1,
                track: !1,
                pond: .2,
                pen: .45
            },
            forestGarden: {
                title: "forest garden",
                acres: [.9, 2],
                canopy: [.22, .4],
                water: [12, 40, 120],
                minRise: 1.5,
                slopeMost: .24,
                stilted: .3,
                stilts: [.6, 1.4],
                homes: [
                    ["treeHouse", 2.5],
                    ["roundhouse", 2],
                    ["house", 2]
                ],
                moreHomes: [0, 0],
                work: [
                    ["dryingPatio", 3],
                    ["cookhouse", 2],
                    ["pressShed", 1.5],
                    ["coop", 1]
                ],
                workCount: [1, 3],
                care: [
                    ["nursery", 2],
                    ["canopyPlatform", 2],
                    ["seedStore", 1.5]
                ],
                careCount: [1, 3],
                shrine: .3,
                fieldDepth: [6, 10],
                fieldLength: [8, 16],
                tilled: [.2, .36],
                crops: [
                    ["manioc", 2.5],
                    ["yam", 2],
                    ["beans", 1],
                    ["pineapple", 1.5],
                    ["vegetables", 1],
                    ["maize", .8],
                    ["fallow", 1.5]
                ],
                paddies: .15,
                orchards: [2, 4],
                fruit: [
                    ["cacao", 4],
                    ["banana", 2],
                    ["citrus", 1.2],
                    ["breadfruit", 1],
                    ["papaya", 1],
                    ["mango", .8]
                ],
                kept: [11, 20],
                ragged: 2.6,
                stretch: [1, 1.4],
                along: "any",
                openBank: !1,
                track: !1,
                pond: .15,
                pen: .2
            },
            stripFarm: {
                title: "farm of long strips",
                acres: [2.6, 4.6],
                canopy: [.01, .04],
                water: [18, 40, 110],
                minRise: 1.5,
                slopeMost: .16,
                stilted: .1,
                stilts: [.6, 1],
                homes: [
                    ["verandaHouse", 3],
                    ["house", 2]
                ],
                moreHomes: [0, 0],
                work: [
                    ["shelter", 3],
                    ["store", 2.5],
                    ["granary", 2],
                    ["dryingPatio", 1.5],
                    ["kiln", 1],
                    ["coop", 1.5],
                    ["cookhouse", 1]
                ],
                workCount: [3, 5],
                care: [
                    ["nursery", 1]
                ],
                careCount: [0, 1],
                shrine: .05,
                fieldDepth: [12, 20],
                fieldLength: [40, 95],
                tilled: [.62, .85],
                crops: [
                    ["maize", 3],
                    ["manioc", 2.5],
                    ["sugarcane", 2],
                    ["pasture", 2.5],
                    ["beans", 1.2],
                    ["pineapple", 1],
                    ["fallow", .5]
                ],
                paddies: .4,
                orchards: [1, 2],
                fruit: [
                    ["citrus", 2],
                    ["mango", 1.5],
                    ["banana", 1.5],
                    ["coconut", 1],
                    ["cacao", .6]
                ],
                kept: [.3, 1.6],
                ragged: .9,
                stretch: [1.4, 2.2],
                along: "back",
                openBank: !1,
                track: !0,
                pond: .4,
                pen: .75
            },
            compound: {
                title: "family compound",
                acres: [1.8, 3.4],
                canopy: [.03, .1],
                water: [14, 36, 110],
                minRise: 1.4,
                slopeMost: .18,
                stilted: .2,
                stilts: [.6, 1.2],
                homes: [
                    ["roundhouse", 3],
                    ["longhouse", 2.5]
                ],
                moreHomes: [1, 3],
                work: [
                    ["cookhouse", 3],
                    ["granary", 2.5],
                    ["smokehouse", 1.5],
                    ["coop", 1.5],
                    ["pressShed", 1],
                    ["shelter", 1]
                ],
                workCount: [2, 4],
                care: [
                    ["nursery", 1]
                ],
                careCount: [0, 1],
                shrine: .55,
                fieldDepth: [10, 17],
                fieldLength: [15, 36],
                tilled: [.45, .68],
                crops: [
                    ["manioc", 3],
                    ["maize", 2],
                    ["yam", 1.5],
                    ["beans", 1.2],
                    ["sugarcane", .8],
                    ["pineapple", .6],
                    ["fallow", 1.2]
                ],
                paddies: .4,
                orchards: [1, 3],
                fruit: [
                    ["banana", 2.5],
                    ["mango", 1.5],
                    ["breadfruit", 1.2],
                    ["citrus", 1],
                    ["cacao", 1],
                    ["coconut", .6]
                ],
                kept: [1.5, 5],
                ragged: 1.7,
                stretch: [1, 1.5],
                along: "any",
                openBank: !1,
                track: !1,
                pond: .15,
                pen: .55
            },
            keepers: {
                title: "forest keepers’ station",
                acres: [.6, 1.4],
                canopy: [.18, .34],
                water: [12, 36, 120],
                minRise: 1.5,
                slopeMost: .24,
                stilted: .5,
                stilts: [.8, 1.6],
                homes: [
                    ["researchHut", 3],
                    ["house", 1]
                ],
                moreHomes: [0, 1],
                work: [
                    ["cookhouse", 2],
                    ["store", 1.5],
                    ["coop", 1]
                ],
                workCount: [0, 2],
                care: [
                    ["lookout", 3],
                    ["nursery", 3],
                    ["seedStore", 2],
                    ["canopyPlatform", 2.5],
                    ["birdHide", 1.5]
                ],
                careCount: [3, 5],
                shrine: .2,
                fieldDepth: [5, 8],
                fieldLength: [7, 13],
                tilled: [.1, .22],
                crops: [
                    ["vegetables", 3],
                    ["manioc", 1.5],
                    ["beans", 1],
                    ["yam", 1],
                    ["fallow", 1]
                ],
                paddies: .05,
                orchards: [1, 2],
                fruit: [
                    ["banana", 2],
                    ["papaya", 1.5],
                    ["citrus", 1],
                    ["cacao", 1]
                ],
                kept: [9, 16],
                ragged: 2.2,
                stretch: [1, 1.3],
                along: "any",
                openBank: !1,
                track: !1,
                pond: .1,
                pen: .1
            }
        };

    function zt(t, c) {
        let M = 0;
        for (const [, r] of c) M += r;
        let i = t.next() * M;
        for (const [r, w] of c)
            if (i -= w, i <= 0) return r;
        return c[c.length - 1][0]
    }

    function Kn(t) {
        const {
            stats: c
        } = t, M = c.wet > .004, i = M && c.water === "river";
        return [
            ["riverside", M ? i ? 3 : 2 : 0],
            ["stilt", M && c.low > .05 ? 1.2 + c.low * 6 : 0],
            ["terraces", Math.max(0, Math.min(5, (c.meanSlope - .075) * 45)) * (c.gentle > .9 ? .2 : 1)],
            ["forestGarden", 1.5],
            ["stripFarm", c.flat > .5 ? 1 + c.flat * 1.4 : c.flat * .5],
            ["compound", c.gentle > .35 ? 1.4 : .3],
            ["keepers", .9]
        ]
    }
    const Se = [
            ["thatch", 3],
            ["palm", 2]
        ],
        Ye = [
            ["bamboo", 2],
            ["wattle", 2],
            ["plank", 1.5]
        ];

    function It(t, c, M) {
        return {
            kind: t,
            role: c,
            plan: "rect",
            base: {
                kind: "ground",
                height: 0
            },
            walls: "plank",
            veranda: {
                depth: 0,
                wrap: !1
            },
            door: 0,
            smoke: !1,
            lantern: !1,
            features: [],
            shows: "clearing",
            ...M
        }
    }
    const je = {
            house: {
                role: "home",
                title: "a thatched house",
                siting: "house",
                design: t => It("house", "home", {
                    width: t.range(6.2, 8.6),
                    depth: t.range(4.4, 5.6),
                    wall: t.range(2.1, 2.5),
                    walls: zt(t, [...Ye, ["clay", 1]]),
                    roof: {
                        form: t.next() < .55 ? "hip" : "gable",
                        cover: zt(t, Se),
                        rise: t.range(2, 2.9),
                        overhang: t.range(.6, .9)
                    },
                    veranda: {
                        depth: t.next() < .55 ? t.range(1.2, 1.6) : 0,
                        wrap: !1
                    },
                    door: t.range(-.25, .25),
                    smoke: t.next() < .3,
                    lantern: t.next() < .6,
                    features: t.next() < .5 ? ["shutters"] : []
                })
            },
            verandaHouse: {
                role: "home",
                title: "a tin-roofed house with a wide veranda",
                siting: "house",
                design: t => It("verandaHouse", "home", {
                    width: t.range(8.5, 11.5),
                    depth: t.range(6.2, 7.6),
                    base: {
                        kind: "stilts",
                        height: t.range(.5, .9)
                    },
                    wall: t.range(2.4, 2.8),
                    walls: "plank",
                    roof: {
                        form: t.next() < .6 ? "hip" : "gable",
                        cover: "tin",
                        rise: t.range(1.5, 2.1),
                        overhang: .5
                    },
                    veranda: {
                        depth: t.range(1.6, 2.2),
                        wrap: !0
                    },
                    door: t.range(-.15, .15),
                    lantern: !0,
                    features: ["steps", "shutters"]
                })
            },
            stiltHouse: {
                role: "home",
                title: "a house on tall stilts",
                siting: "house",
                design: t => It("stiltHouse", "home", {
                    width: t.range(6, 8.6),
                    depth: t.range(4.5, 6),
                    base: {
                        kind: "stilts",
                        height: t.range(1.8, 3)
                    },
                    wall: t.range(2, 2.4),
                    walls: zt(t, [
                        ["plank", 3],
                        ["bamboo", 1.5]
                    ]),
                    roof: {
                        form: "gable",
                        cover: zt(t, [...Se, ["tin", 1]]),
                        rise: t.range(1.8, 2.6),
                        overhang: t.range(.6, .9)
                    },
                    veranda: {
                        depth: t.range(1.2, 1.6),
                        wrap: !1
                    },
                    door: t.range(-.2, .2),
                    smoke: t.next() < .4,
                    lantern: t.next() < .7,
                    features: ["ladder"]
                })
            },
            roundhouse: {
                role: "home",
                title: "a great round house under a cone of thatch",
                siting: "house",
                design: t => {
                    const c = t.range(9, 14);
                    return It("roundhouse", "home", {
                        plan: t.next() < .75 ? "round" : "oval",
                        width: c,
                        depth: c * t.range(.85, 1),
                        wall: t.range(1.5, 2),
                        walls: zt(t, [
                            ["wattle", 2],
                            ["clay", 1.5],
                            ["bamboo", 1]
                        ]),
                        roof: {
                            form: "cone",
                            cover: "thatch",
                            rise: c * t.range(.5, .62),
                            overhang: t.range(.8, 1.2)
                        },
                        smoke: !0,
                        lantern: t.next() < .5
                    })
                }
            },
            longhouse: {
                role: "home",
                title: "a longhouse",
                siting: "house",
                design: t => It("longhouse", "home", {
                    width: t.range(16, 24),
                    depth: t.range(6.5, 8),
                    base: t.next() < .5 ? {
                        kind: "stilts",
                        height: t.range(.8, 1.4)
                    } : {
                        kind: "ground",
                        height: 0
                    },
                    wall: t.range(2, 2.4),
                    walls: zt(t, Ye),
                    roof: {
                        form: "gable",
                        cover: zt(t, Se),
                        rise: t.range(3, 4.2),
                        overhang: t.range(.8, 1.1)
                    },
                    veranda: {
                        depth: t.range(1.4, 1.8),
                        wrap: !1
                    },
                    door: t.range(-.3, .3),
                    smoke: !0,
                    lantern: t.next() < .6,
                    features: ["steps"]
                })
            },
            raftHouse: {
                role: "home",
                title: "a house on a raft, moored at the bank",
                siting: "water",
                design: t => It("raftHouse", "home", {
                    width: t.range(6, 7.6),
                    depth: t.range(4, 5),
                    base: {
                        kind: "raft",
                        height: .4
                    },
                    wall: t.range(1.9, 2.2),
                    walls: zt(t, [
                        ["plank", 2],
                        ["bamboo", 2]
                    ]),
                    roof: {
                        form: "gable",
                        cover: zt(t, [
                            ["palm", 2],
                            ["tin", 1.5]
                        ]),
                        rise: t.range(1.2, 1.7),
                        overhang: .5
                    },
                    veranda: {
                        depth: 1.2,
                        wrap: !1
                    },
                    lantern: !0
                })
            },
            treeHouse: {
                role: "home",
                title: "a house built round a great tree",
                siting: "tree",
                design: t => It("treeHouse", "home", {
                    plan: t.next() < .5 ? "round" : "rect",
                    width: t.range(5.2, 6.6),
                    depth: t.range(4.8, 5.8),
                    base: {
                        kind: "tree",
                        height: t.range(4, 6.5)
                    },
                    wall: t.range(1.9, 2.2),
                    walls: zt(t, Ye),
                    roof: {
                        form: t.next() < .6 ? "cone" : "hip",
                        cover: zt(t, Se),
                        rise: t.range(2.2, 3),
                        overhang: .8
                    },
                    veranda: {
                        depth: 1,
                        wrap: !0
                    },
                    lantern: !0,
                    features: ["tree", "ladder"]
                })
            },
            cookhouse: {
                role: "work",
                title: "a cook house",
                siting: "yard",
                design: t => It("cookhouse", "work", {
                    width: t.range(3.4, 4.6),
                    depth: t.range(2.9, 3.6),
                    wall: 2,
                    walls: t.next() < .6 ? "open" : "wattle",
                    roof: {
                        form: "gable",
                        cover: zt(t, Se),
                        rise: t.range(1.2, 1.7),
                        overhang: .6
                    },
                    smoke: !0
                })
            },
            granary: {
                role: "work",
                title: "a granary on rat-guard posts",
                siting: "yard",
                design: t => It("granary", "work", {
                    plan: t.next() < .4 ? "round" : "rect",
                    width: t.range(2.4, 3.2),
                    depth: t.range(2.4, 3),
                    base: {
                        kind: "stilts",
                        height: t.range(1.2, 1.6)
                    },
                    wall: 1.6,
                    walls: t.next() < .5 ? "wattle" : "plank",
                    roof: {
                        form: t.next() < .5 ? "cone" : "hip",
                        cover: "thatch",
                        rise: t.range(1.6, 2.3),
                        overhang: .5
                    },
                    features: ["ratGuards", "ladder"]
                })
            },
            dryingPatio: {
                role: "work",
                title: "a drying floor under a sliding roof",
                siting: "yard",
                design: t => It("dryingPatio", "work", {
                    width: t.range(5.5, 8),
                    depth: t.range(4, 5),
                    wall: 1.3,
                    walls: "open",
                    roof: {
                        form: "gable",
                        cover: t.next() < .6 ? "tin" : "palm",
                        rise: t.range(.8, 1.2),
                        overhang: .3
                    },
                    features: ["slidingRoof"]
                })
            },
            smokehouse: {
                role: "work",
                title: "a smokehouse",
                siting: "yard",
                design: t => It("smokehouse", "work", {
                    width: t.range(2.4, 3),
                    depth: t.range(2.4, 3),
                    wall: 2.3,
                    walls: t.next() < .5 ? "clay" : "wattle",
                    roof: {
                        form: "gable",
                        cover: "thatch",
                        rise: t.range(1.1, 1.5),
                        overhang: .4
                    },
                    smoke: !0
                })
            },
            pressShed: {
                role: "work",
                title: "a manioc press shed",
                siting: "yard",
                design: t => It("pressShed", "work", {
                    width: t.range(4, 5.6),
                    depth: t.range(3, 3.7),
                    wall: 2,
                    walls: "open",
                    roof: {
                        form: "gable",
                        cover: "palm",
                        rise: t.range(1.1, 1.5),
                        overhang: .5
                    }
                })
            },
            boatShed: {
                role: "work",
                title: "a boat shed",
                siting: "bank",
                design: t => It("boatShed", "work", {
                    width: t.range(3.2, 4),
                    depth: t.range(6, 8),
                    wall: 1.9,
                    walls: "open",
                    roof: {
                        form: "gable",
                        cover: zt(t, Se),
                        rise: t.range(1.4, 1.9),
                        overhang: .5
                    }
                })
            },
            mill: {
                role: "work",
                title: "a small mill with a waterwheel",
                siting: "bank",
                design: t => It("mill", "work", {
                    width: t.range(3.6, 4.6),
                    depth: t.range(3, 3.6),
                    wall: 2.3,
                    walls: "plank",
                    roof: {
                        form: "gable",
                        cover: t.next() < .5 ? "plank" : "thatch",
                        rise: t.range(1.3, 1.7),
                        overhang: .5
                    },
                    features: ["waterwheel"]
                })
            },
            kiln: {
                role: "work",
                title: "a clay kiln",
                siting: "away",
                design: t => {
                    const c = t.range(2.2, 3);
                    return It("kiln", "work", {
                        plan: "round",
                        width: c,
                        depth: c,
                        wall: 1.2,
                        walls: "clay",
                        roof: {
                            form: "none",
                            cover: "thatch",
                            rise: .9,
                            overhang: 0
                        },
                        smoke: !0,
                        shows: "yard"
                    })
                }
            },
            store: {
                role: "work",
                title: "a store",
                siting: "yard",
                design: t => It("store", "work", {
                    width: t.range(3, 4.6),
                    depth: t.range(2.6, 3.4),
                    wall: 2.1,
                    walls: "plank",
                    roof: {
                        form: "gable",
                        cover: t.next() < .5 ? "tin" : "thatch",
                        rise: t.range(1, 1.4),
                        overhang: .4
                    }
                })
            },
            shelter: {
                role: "work",
                title: "an open shelter",
                siting: "fields",
                design: t => It("shelter", "work", {
                    width: t.range(5, 8),
                    depth: t.range(3.4, 4.6),
                    wall: 2.1,
                    walls: "open",
                    roof: {
                        form: "shed",
                        cover: t.next() < .6 ? "tin" : "palm",
                        rise: t.range(.8, 1.2),
                        overhang: .4
                    }
                })
            },
            coop: {
                role: "work",
                title: "a hen coop",
                siting: "yard",
                design: t => It("coop", "work", {
                    width: t.range(1.8, 2.4),
                    depth: t.range(1.4, 1.8),
                    base: {
                        kind: "stilts",
                        height: .6
                    },
                    wall: 1,
                    walls: "wattle",
                    roof: {
                        form: "shed",
                        cover: "palm",
                        rise: .5,
                        overhang: .3
                    },
                    features: ["ladder"],
                    shows: "yard"
                })
            },
            latrine: {
                role: "work",
                title: "a latrine",
                siting: "away",
                design: t => It("latrine", "work", {
                    width: 1.4,
                    depth: 1.4,
                    wall: 2,
                    walls: t.next() < .5 ? "plank" : "wattle",
                    roof: {
                        form: "shed",
                        cover: t.next() < .5 ? "tin" : "palm",
                        rise: .4,
                        overhang: .2
                    },
                    shows: "yard"
                })
            },
            nursery: {
                role: "care",
                title: "a seedling nursery under shade cloth",
                siting: "fields",
                design: t => It("nursery", "care", {
                    width: t.range(7, 12),
                    depth: t.range(4.5, 6),
                    wall: 2.2,
                    walls: "open",
                    roof: {
                        form: "flat",
                        cover: "cloth",
                        rise: .2,
                        overhang: .2
                    },
                    features: ["seedlings"]
                })
            },
            seedStore: {
                role: "care",
                title: "a seed store",
                siting: "yard",
                design: t => It("seedStore", "care", {
                    width: t.range(3, 4),
                    depth: t.range(2.6, 3.2),
                    base: {
                        kind: "stilts",
                        height: t.range(.8, 1.2)
                    },
                    wall: 2,
                    walls: "plank",
                    roof: {
                        form: "gable",
                        cover: "tin",
                        rise: 1.1,
                        overhang: .4
                    },
                    features: t.next() < .6 ? ["ratGuards", "shutters", "solarPanel"] : ["ratGuards", "shutters"]
                })
            },
            lookout: {
                role: "care",
                title: "a lookout tower over the canopy",
                siting: "rise",
                design: t => It("lookout", "care", {
                    width: 3.2,
                    depth: 3.2,
                    base: {
                        kind: "stilts",
                        height: t.range(26, 34)
                    },
                    wall: 1.1,
                    walls: "rail",
                    roof: {
                        form: "hip",
                        cover: t.next() < .5 ? "tin" : "thatch",
                        rise: 1.2,
                        overhang: .5
                    },
                    lantern: t.next() < .6,
                    features: ["ladder"],
                    shows: "far"
                })
            },
            canopyPlatform: {
                role: "care",
                title: "a platform up in the canopy",
                siting: "tree",
                design: t => {
                    const c = t.range(3, 4.2);
                    return It("canopyPlatform", "care", {
                        plan: "round",
                        width: c,
                        depth: c,
                        base: {
                            kind: "tree",
                            height: t.range(11, 17)
                        },
                        wall: 1,
                        walls: "rail",
                        roof: t.next() < .4 ? {
                            form: "cone",
                            cover: "palm",
                            rise: 1.4,
                            overhang: .4
                        } : {
                            form: "none",
                            cover: "palm",
                            rise: 0,
                            overhang: 0
                        },
                        features: ["tree", "ladder"]
                    })
                }
            },
            researchHut: {
                role: "home",
                title: "a research hut with a weather mast",
                siting: "house",
                design: t => It("researchHut", "home", {
                    width: t.range(5, 6.6),
                    depth: t.range(4, 4.8),
                    base: {
                        kind: "stilts",
                        height: t.range(.8, 1.4)
                    },
                    wall: 2.3,
                    walls: "plank",
                    roof: {
                        form: t.next() < .5 ? "shed" : "gable",
                        cover: "tin",
                        rise: t.range(.9, 1.3),
                        overhang: .5
                    },
                    veranda: {
                        depth: 1.3,
                        wrap: !1
                    },
                    lantern: !0,
                    features: ["steps", "solarPanel", "weatherMast", "shutters"]
                })
            },
            birdHide: {
                role: "care",
                title: "a bird hide at the water",
                siting: "bank",
                design: t => It("birdHide", "care", {
                    width: t.range(3, 4),
                    depth: t.range(2, 2.4),
                    base: t.next() < .5 ? {
                        kind: "stilts",
                        height: t.range(.6, 1)
                    } : {
                        kind: "ground",
                        height: 0
                    },
                    wall: 1.9,
                    walls: "wattle",
                    roof: {
                        form: "shed",
                        cover: "palm",
                        rise: .4,
                        overhang: .3
                    },
                    features: ["slit"]
                })
            },
            shrine: {
                role: "accent",
                title: "a small shrine under the biggest tree",
                siting: "tree",
                design: t => {
                    const c = t.range(1, 1.4);
                    return It("shrine", "accent", {
                        width: c,
                        depth: c,
                        base: {
                            kind: "stilts",
                            height: t.range(.9, 1.2)
                        },
                        wall: .7,
                        walls: "open",
                        roof: {
                            form: t.next() < .5 ? "hip" : "gable",
                            cover: "plank",
                            rise: .6,
                            overhang: .25
                        },
                        lantern: !0,
                        shows: "yard"
                    })
                }
            }
        },
        Qe = t => Math.sqrt(t.width * t.width + t.depth * t.depth) / 2,
        Je = {
            manioc: {
                name: "manioc",
                rows: 1.1,
                plants: 1,
                height: 2,
                habit: "shrub",
                wet: !1
            },
            maize: {
                name: "maize",
                rows: .9,
                plants: .4,
                height: 2.2,
                habit: "stalk",
                wet: !1
            },
            rice: {
                name: "rice",
                rows: .3,
                plants: .2,
                height: .8,
                habit: "paddy",
                wet: !0
            },
            taro: {
                name: "taro",
                rows: .8,
                plants: .6,
                height: .9,
                habit: "paddy",
                wet: !0
            },
            beans: {
                name: "beans",
                rows: .8,
                plants: .3,
                height: .5,
                habit: "low",
                wet: !1
            },
            yam: {
                name: "yams",
                rows: 1.3,
                plants: 1.3,
                height: .7,
                habit: "mound",
                wet: !1
            },
            pineapple: {
                name: "pineapple",
                rows: 1,
                plants: .5,
                height: .8,
                habit: "low",
                wet: !1
            },
            sugarcane: {
                name: "sugar cane",
                rows: 1.4,
                plants: .5,
                height: 3,
                habit: "stalk",
                wet: !1
            },
            vegetables: {
                name: "vegetables",
                rows: 1.2,
                plants: .4,
                height: .4,
                habit: "bed",
                wet: !1
            },
            pasture: {
                name: "pasture",
                rows: 0,
                plants: 0,
                height: .3,
                habit: "grass",
                wet: !1
            },
            fallow: {
                name: "fallow",
                rows: 0,
                plants: 0,
                height: 1.2,
                habit: "grass",
                wet: !1
            }
        },
        Xe = {
            forest: {
                name: "forest tree",
                height: [18, 30],
                crown: [4, 7],
                spacing: 7
            },
            emergent: {
                name: "emergent",
                height: [32, 44],
                crown: [8, 11],
                spacing: 20
            },
            shade: {
                name: "shade tree",
                height: [13, 20],
                crown: [6, 9],
                spacing: 14
            },
            palm: {
                name: "palm",
                height: [8, 16],
                crown: [1.6, 2.4],
                spacing: 5
            },
            coconut: {
                name: "coconut",
                height: [9, 15],
                crown: [2.2, 3],
                spacing: 7.5
            },
            banana: {
                name: "bananas",
                height: [3, 4.5],
                crown: [1.2, 1.7],
                spacing: 3
            },
            cacao: {
                name: "cacao",
                height: [3, 5],
                crown: [1.5, 2.2],
                spacing: 3.5
            },
            citrus: {
                name: "citrus",
                height: [3, 4.5],
                crown: [1.5, 2.1],
                spacing: 5
            },
            mango: {
                name: "mango",
                height: [7, 12],
                crown: [3.5, 5.5],
                spacing: 10
            },
            papaya: {
                name: "papaya",
                height: [3, 5],
                crown: [.8, 1.1],
                spacing: 3
            },
            breadfruit: {
                name: "breadfruit",
                height: [9, 14],
                crown: [4, 5.5],
                spacing: 10
            },
            sapling: {
                name: "sapling",
                height: [1.5, 4],
                crown: [.7, 1.4],
                spacing: 3
            },
            stump: {
                name: "stump",
                height: [.4, 1],
                crown: [.3, .6],
                spacing: 6
            }
        },
        we = (t, c, M) => Math.min(M, Math.max(c, t)),
        Ae = (t, c, M) => {
            const i = we((M - t) / (c - t), 0, 1);
            return i * i * (3 - 2 * i)
        };

    function pn(t, c, M) {
        let i = !1;
        for (let r = 0, w = M.length - 1; r < M.length; w = r++) {
            const [u, d] = M[r], [b, z] = M[w];
            d > c != z > c && t < (b - u) * (c - d) / (z - d) + u && (i = !i)
        }
        return i
    }

    function Vn(t, c, [M, i], [r, w]) {
        const u = r - M,
            d = w - i,
            b = u * u + d * d,
            z = b > 0 ? we(((t - M) * u + (c - i) * d) / b, 0, 1) : 0,
            B = M + u * z - t,
            E = i + d * z - c;
        return Math.sqrt(B * B + E * E)
    }

    function Ze(t, c) {
        if (t.length < 3) return t.slice();
        const M = new Uint8Array(t.length);
        M[0] = M[t.length - 1] = 1;
        const i = [
            [0, t.length - 1]
        ];
        for (; i.length;) {
            const [r, w] = i.pop();
            let u = 0,
                d = -1;
            for (let b = r + 1; b < w; b++) {
                const z = Vn(t[b][0], t[b][1], t[r], t[w]);
                z > u && (u = z, d = b)
            }
            d >= 0 && u > c && (M[d] = 1, i.push([r, d], [d, w]))
        }
        return t.filter((r, w) => M[w])
    }

    function Yn(t, c) {
        if (t.length < 5) return t.slice();
        let M = 0,
            i = -1;
        for (let u = 1; u < t.length; u++) {
            const d = (t[u][0] - t[0][0]) ** 2 + (t[u][1] - t[0][1]) ** 2;
            d > i && (i = d, M = u)
        }
        const r = Ze(t.slice(0, M + 1), c),
            w = Ze([...t.slice(M), t[0]], c);
        return [...r.slice(0, -1), ...w.slice(0, -1)]
    }

    function mn([t, c], M, i, r) {
        const w = Math.cos(M),
            u = Math.sin(M),
            d = i / 2,
            b = r / 2;
        return [
            [t - w * d + u * b, c - u * d - w * b],
            [t + w * d + u * b, c + u * d - w * b],
            [t + w * d - u * b, c + u * d + w * b],
            [t - w * d - u * b, c - u * d + w * b]
        ]
    }

    function ae(t, c, M) {
        let i = Math.imul(t, 374761393) + Math.imul(c, 668265263) + M | 0;
        return i = Math.imul(i ^ i >>> 13, 1274126177), i ^= i >>> 16, (i >>> 0) / 4294967296
    }

    function Oe(t, c, M) {
        const i = Math.floor(t),
            r = Math.floor(c),
            w = t - i,
            u = c - r,
            d = w * w * (3 - 2 * w),
            b = u * u * (3 - 2 * u),
            z = ae(i, r, M),
            B = ae(i + 1, r, M),
            E = ae(i, r + 1, M),
            G = ae(i + 1, r + 1, M);
        return (z * (1 - d) + B * d) * (1 - b) + (E * (1 - d) + G * d) * b
    }

    function Qn(t, c, M, i) {
        const r = (Z, q) => Z >= 0 && q >= 0 && Z < c && q < c && t[q * c + Z] !== 0;
        let w = i;
        for (; r(M, w - 1);) w--;
        const u = [M, w],
            d = [];
        let b = 0,
            z = u[0],
            B = u[1];
        const E = [
                [0, 0],
                [-1, 0],
                [-1, -1],
                [0, -1]
            ],
            G = [
                [0, -1],
                [0, 0],
                [-1, 0],
                [-1, -1]
            ],
            lt = [
                [1, 0],
                [0, 1],
                [-1, 0],
                [0, -1]
            ],
            tt = c * c * 4 + 8;
        for (let Z = 0; Z < tt; Z++) {
            const q = r(z + E[b][0], B + E[b][1]),
                H = r(z + G[b][0], B + G[b][1]),
                j = q ? H ? (b + 3) % 4 : b : (b + 1) % 4;
            if (Z > 0 && z === u[0] && B === u[1] && j === 0) break;
            (j !== b || Z === 0) && d.push([z, B]), b = j, q && (z += lt[b][0], B += lt[b][1])
        }
        return d.filter((Z, q) => {
            const H = d[(q + d.length - 1) % d.length],
                j = d[(q + 1) % d.length];
            return (Z[0] - H[0]) * (j[1] - Z[1]) !== (Z[1] - H[1]) * (j[0] - Z[0])
        })
    }
    const qt = {
            hearth: 3,
            prop: 1.5,
            bankProp: .5,
            building: 1.5,
            yard: 1,
            field: 1,
            tree: .5,
            fence: .5,
            pond: 2,
            animal: .5
        },
        Jn = ["fishRack", "lantern"],
        Xn = t => t === "hearth" ? qt.hearth : Jn.includes(t) ? qt.bankProp : qt.prop;

    function Zn([t, c], M, i, r) {
        const w = Math.cos(M),
            u = Math.sin(M),
            d = [];
        for (const b of [-.5, 0, .5])
            for (const z of [-.5, 0, .5]) {
                const B = b * i,
                    E = z * r;
                d.push([t + B * w - E * u, c + B * u + E * w])
            }
        return d
    }
    const kn = ["Heron", "Tapir", "Kapok", "Otter", "Toucan", "Macaw", "Jaguar", "Cedar", "Orchid", "Kingfisher", "Firefly", "Monkey", "Old", "Quiet", "Green", "Long", "Morning", "Two Rains", "Red Earth", "Tall Fig", "Blue Morpho", "Honey", "Mist", "Agouti", "Ibis"],
        to = {
            riverside: ["Landing", "Bend", "Bank", "Reach", "Ferry"],
            stilt: ["Stilts", "Backwater", "Flood", "Shallows", "Reeds"],
            terraces: ["Steps", "Terraces", "Hill", "Shelf", "Rise"],
            forestGarden: ["Garden", "Grove", "Shade", "Understorey", "Glade"],
            stripFarm: ["Fields", "Farm", "Strips", "Acres", "Furrows"],
            compound: ["Hearth", "Yard", "Houses", "Kin", "Gathering"],
            keepers: ["Station", "Watch", "Post", "Nursery", "Lookout"]
        };

    function eo(t, c) {
        const M = kn[Math.floor(c.next() * kn.length)],
            i = to[t.character];
        return `${M} ${i[Math.floor(c.next()*i.length)]}`
    }
    const tn = t => t.length < 2 ? t[0] ?? "" : `${t.slice(0,-1).join(", ")} and ${t[t.length-1]}`;

    function no(t) {
        const {
            facts: c,
            buildings: M,
            character: i
        } = t, r = M.find(G => G.role === "home"), w = [...new Set(M.filter(G => G !== r && G.kind !== "latrine" && G.kind !== "coop").map(G => je[G.kind].title))], u = c.crops.map(G => Je[G].name), d = c.fruit.map(G => Xe[G].name), b = c.clearedAcres.toFixed(1), z = c.water === "river" ? `${Math.round(c.toWater)} m from the river` : c.water === "lake" ? `${Math.round(c.toWater)} m from the lake` : c.water === "sea" ? `${Math.round(c.toWater)} m from the sea` : "with no water but its own", B = [`A ${Re[i].title}: ${b} acres cut into the forest, ${z}.`, r ? `${wn(je[r.kind].title)}${w.length?`, with ${tn(w.slice(0,4))}`:""}.` : "", u.length || d.length ? `${wn(tn([...u,...d].slice(0,6)))}.` : ""], E = i === "keepers" ? "looking after the forest" : i === "stilt" || i === "riverside" && u.length < 3 ? "fishing, and a little farming" : i === "forestGarden" ? `fruit and ${u[0]??"the forest"}` : u.length ? `growing ${tn(u.slice(0,2))}` : "the forest";
        return {
            about: B.filter(Boolean).join(" "),
            living: E
        }
    }
    const wn = t => t.charAt(0).toUpperCase() + t.slice(1);

    function Be(t, c, M) {
        const i = (r, w, u) => {
            const d = new Float32Array(r.length);
            for (let b = 0; b < c; b++)
                for (let z = 0; z < c; z++) {
                    let B = 0,
                        E = 0;
                    for (let G = -M; G <= M; G++) {
                        const lt = z + G * w,
                            tt = b + G * u;
                        lt < 0 || tt < 0 || lt >= c || tt >= c || (B += r[tt * c + lt], E++)
                    }
                    d[b * c + z] = B / E
                }
            return d
        };
        return i(i(t, 1, 0), 0, 1)
    }
    class oo {
        constructor() {
            Ve(this, "cells", []);
            Ve(this, "costs", [])
        }
        get size() {
            return this.cells.length
        }
        push(c, M) {
            const {
                cells: i,
                costs: r
            } = this;
            let w = i.length;
            for (i.push(c), r.push(M); w > 0;) {
                const u = w - 1 >> 1;
                if (r[u] <= M) break;
                i[w] = i[u], r[w] = r[u], w = u
            }
            i[w] = c, r[w] = M
        }
        pop() {
            const {
                cells: c,
                costs: M
            } = this, i = c[0], r = c.pop(), w = M.pop(), u = c.length;
            if (u > 0) {
                let d = 0;
                for (;;) {
                    let b = d * 2 + 1;
                    if (b >= u || (b + 1 < u && M[b + 1] < M[b] && b++, M[b] >= w)) break;
                    c[d] = c[b], M[d] = M[b], d = b
                }
                c[d] = r, M[d] = w
            }
            return i
        }
    }
    const ao = [
        [1, 0, 1],
        [-1, 0, 1],
        [0, 1, 1],
        [0, -1, 1],
        [1, 1, Math.SQRT2],
        [-1, 1, Math.SQRT2],
        [1, -1, Math.SQRT2],
        [-1, -1, Math.SQRT2]
    ];

    function Ce(t, c, M, i) {
        const {
            n: r
        } = t, w = new Float32Array(r * r).fill(1 / 0), u = new Int32Array(r * r).fill(-1), d = new Uint8Array(r * r), b = new oo;
        for (const z of c) w[z] = 0, b.push(z, 0);
        for (; b.size;) {
            const z = b.pop();
            if (d[z]) continue;
            if (d[z] = 1, i(z, w[z])) break;
            const B = z % r,
                E = (z - B) / r;
            for (const [G, lt, tt] of ao) {
                const Z = B + G,
                    q = E + lt;
                if (Z < 0 || q < 0 || Z >= r || q >= r) continue;
                const H = q * r + Z;
                if (d[H]) continue;
                const j = w[z] + M(H, z, G, lt) * tt;
                j < w[H] && (w[H] = j, u[H] = z, b.push(H, j))
            }
        }
        return {
            costs: w,
            came: u
        }
    }

    function $e(t, c) {
        const M = [];
        for (let i = c; i >= 0; i = t[i]) M.push(i);
        return M.reverse()
    }

    function so(t, c, M, i) {
        const {
            n: r,
            cell: w,
            size: u
        } = t, d = Be(t.slope, r, Math.max(1, Math.round(4 / w))), b = Be(t.h, r, Math.max(2, Math.round(12 / w))), z = Math.floor(M.next() * 1e6), B = Math.max(12, u * .2), [E, G, lt] = c.water, tt = t.stats.wet > 0;
        let Z = -1,
            q = -1 / 0;
        for (const H of [!0, !1]) {
            for (let j = 0; j < r * r; j++) {
                if (t.wet[j] || t.toEdge[j] < B) continue;
                const it = d[j],
                    gt = t.toWater[j];
                if (H) {
                    if (it > c.slopeMost || t.rock[j] > .4 || tt && (gt < E || t.rise[j] < c.minRise)) continue
                } else if (tt && gt < 4) continue;
                const pt = j % r,
                    f = (j - pt) / r,
                    Rt = tt ? gt <= G ? Ae(E, G, gt) : 1 - .9 * Ae(G, lt, gt) : .5,
                    ht = we((t.h[j] - b[j]) / 1.5, -1, 1),
                    X = 1 - Math.hypot((pt + .5) * w - u / 2, (f + .5) * w - u / 2) / (u / 2),
                    ot = 2.2 * Rt + 1.2 * (1 - Math.min(1, it / c.slopeMost)) + (i ? -.25 * we(t.rise[j] / 3, 0, 1) : .6 * ht) + .9 * X + .7 * Oe(pt / 9, f / 9, z);
                ot > q && (q = ot, Z = j)
            }
            if (Z >= 0) break
        }
        return {
            cell: Z,
            slopes: d,
            around: b
        }
    }

    function ro(t, c, M, i, r, w) {
        const {
            n: u,
            cell: d,
            size: b
        } = t, z = Math.floor(M.next() * 1e6), B = M.range(c.stretch[0], c.stretch[1]), E = Math.cos(r), G = Math.sin(r), lt = Math.max(8, b * .07), tt = j => !t.wet[j] && t.toEdge[j] >= lt && (c.openBank || t.toWater[j] > 7), Z = Math.round(w / (d * d)), q = new Uint8Array(u * u);
        let H = 0;
        Ce(t, [i], (j, it, gt, pt) => {
            if (!tt(j)) return 1 / 0;
            const f = j % u,
                Rt = (j - f) / u,
                ht = (gt * E + pt * G) / Math.hypot(gt, pt),
                X = Math.sqrt(Math.max(0, 1 - ht * ht)),
                ot = Math.hypot(ht / B, X * Math.sqrt(B)),
                at = 1 + (Oe(f / 7, Rt / 7, z) - .5) * c.ragged;
            return ot * Math.max(.3, at) * (1 + Math.min(8, 50 * t.slope[j] * t.slope[j]) + 8 * t.rock[j] + (t.toWater[j] < 9 ? 1.5 : 0) + 4 * (1 - Ae(lt, lt + 22, t.toEdge[j])))
        }, j => (q[j] = 1, ++H >= Z));
        for (let j = 0; j < 2; j++) {
            const it = q.slice();
            for (let gt = 1; gt < u - 1; gt++)
                for (let pt = 1; pt < u - 1; pt++) {
                    const f = gt * u + pt;
                    if (!tt(f)) continue;
                    let Rt = 0;
                    for (let ht = -1; ht <= 1; ht++)
                        for (let X = -1; X <= 1; X++) Rt += it[f + ht * u + X];
                    q[f] = Rt >= 5 ? 1 : 0
                }
        }
        return q[i] = 1, Mn(q, u, i)
    }

    function Mn(t, c, M) {
        const i = new Uint8Array(t.length),
            r = [M];
        for (i[M] = 1; r.length;) {
            const w = r.pop(),
                u = w % c;
            for (const d of [w - c, w + c, u > 0 ? w - 1 : -1, u < c - 1 ? w + 1 : -1]) d < 0 || d >= t.length || i[d] || !t[d] || (i[d] = 1, r.push(d))
        }
        return i
    }
    const yn = ["river", "lake", "sea"],
        bn = t => t ? yn[t - 1] : null;

    function io(t, c = 2) {
        const M = t.size,
            i = Math.max(8, Math.round(M / c)),
            r = M / i,
            w = i * i,
            u = new Float32Array(w),
            d = new Uint8Array(w),
            b = new Float32Array(w).fill(1),
            z = new Float32Array(w),
            B = new Float32Array(w);
        for (let D = 0; D < i; D++)
            for (let W = 0; W < i; W++) {
                const Q = D * i + W,
                    $ = (W + .5) * r,
                    J = (D + .5) * r,
                    kt = t.water($, J);
                d[Q] = kt ? yn.indexOf(kt) + 1 : 0, u[Q] = kt && t.surface ? t.surface($, J) : t.height($, J), t.canopy && (b[Q] = t.canopy($, J)), t.rock && (z[Q] = t.rock($, J)), B[Q] = Math.min($, J, M - $, M - J)
            }
        const E = new Float32Array(w),
            G = new Float32Array(w),
            lt = new Float32Array(w);
        for (let D = 0; D < i; D++)
            for (let W = 0; W < i; W++) {
                const Q = D * i + W,
                    $ = Math.max(0, W - 1),
                    J = Math.min(i - 1, W + 1),
                    kt = Math.max(0, D - 1),
                    vt = Math.min(i - 1, D + 1);
                G[Q] = (u[D * i + J] - u[D * i + $]) / ((J - $) * r), lt[Q] = (u[vt * i + W] - u[kt * i + W]) / ((vt - kt) * r), E[Q] = Math.sqrt(G[Q] * G[Q] + lt[Q] * lt[Q])
            }
        const tt = new Int32Array(w).fill(-1),
            Z = new Float32Array(w).fill(1 / 0);
        for (let D = 0; D < w; D++) d[D] && (tt[D] = D, Z[D] = 0);
        const q = (D, W, Q, $) => {
            const J = tt[$];
            if (J < 0) return;
            const kt = J % i,
                vt = (J - kt) / i,
                $t = Math.sqrt((kt - W) * (kt - W) + (vt - Q) * (vt - Q)) * r;
            $t < Z[D] && (Z[D] = $t, tt[D] = J)
        };
        for (let D = 0; D < 2; D++) {
            for (let W = 0; W < i; W++)
                for (let Q = 0; Q < i; Q++) {
                    const $ = W * i + Q;
                    Q > 0 && q($, Q, W, $ - 1), W > 0 && q($, Q, W, $ - i), Q > 0 && W > 0 && q($, Q, W, $ - i - 1), Q < i - 1 && W > 0 && q($, Q, W, $ - i + 1)
                }
            for (let W = i - 1; W >= 0; W--)
                for (let Q = i - 1; Q >= 0; Q--) {
                    const $ = W * i + Q;
                    Q < i - 1 && q($, Q, W, $ + 1), W < i - 1 && q($, Q, W, $ + i), Q < i - 1 && W < i - 1 && q($, Q, W, $ + i + 1), Q > 0 && W < i - 1 && q($, Q, W, $ + i - 1)
                }
        }
        const H = new Float32Array(w);
        for (let D = 0; D < w; D++) H[D] = tt[D] < 0 ? 50 : u[D] - u[tt[D]];
        const j = new Float32Array(w);
        for (let D = 0; D < i; D++)
            for (let W = 0; W < i; W++) {
                const Q = D * i + W;
                j[Q] = t.shore ? t.shore((W + .5) * r, (D + .5) * r) : d[Q] ? -r / 2 : Z[Q] - r / 2
            }
        let it = 0,
            gt = 0,
            pt = 0,
            f = 0,
            Rt = 0,
            ht = 0;
        const X = [0, 0, 0, 0];
        for (let D = 0; D < w; D++) {
            if (d[D]) {
                it++, X[d[D]]++;
                continue
            }
            gt++, ht += E[D], E[D] < .06 && pt++, E[D] < .14 && f++, H[D] < 1.6 && Z[D] < 45 && E[D] < .08 && Rt++
        }
        const ot = X.indexOf(Math.max(X[1], X[2], X[3])),
            at = Math.max(1, gt);
        return {
            ground: t,
            size: M,
            n: i,
            cell: r,
            h: u,
            slope: E,
            gx: G,
            gy: lt,
            wet: d,
            toWater: Z,
            nearest: tt,
            shore: j,
            rise: H,
            canopy: b,
            rock: z,
            toEdge: B,
            stats: {
                wet: it / w,
                flat: pt / at,
                gentle: f / at,
                low: Rt / at,
                meanSlope: ht / at,
                water: it ? bn(ot) : null
            }
        }
    }
    const _e = le * le,
        ut = {
            free: 0,
            yard: 1,
            building: 2,
            path: 3,
            field: 4,
            orchard: 5,
            pond: 6,
            pen: 7,
            tree: 8
        },
        xn = (t, c, M) => t + (c - t) * M,
        ge = Math.PI * 2,
        vn = (t, c) => Math.abs((t - c + Math.PI * 3) % ge - Math.PI);

    function co(t, c, M = {}) {
        const i = new ce(t),
            r = io(c, M.cell ?? 2),
            {
                n: w,
                cell: u,
                size: d
            } = r,
            b = w * w,
            z = M.angleStep ?? 0,
            B = e => z ? Math.round(e / z) * z : e,
            E = e => [(e % w + .5) * u, (Math.floor(e / w) + .5) * u],
            G = (e, o) => {
                const a = Math.floor(e / u),
                    k = Math.floor(o / u);
                return a < 0 || k < 0 || a >= w || k >= w ? -1 : k * w + a
            },
            lt = r.stats.wet > 0,
            tt = (e, o) => {
                const a = G(e, o);
                if (a < 0) return -1 / 0;
                if (c.shore) return c.shore(e, o);
                if (r.wet[a]) return -u / 2;
                const k = r.nearest[a];
                if (k < 0) return 1 / 0;
                const [p, T] = E(k);
                return Math.hypot(e - p, o - T) - u / 2
            },
            Z = (e, o) => !r.wet[e] && r.shore[e] >= o + u,
            q = M.character ?? zt(i.fork("character"), Kn(r).map(([e, o]) => {
                var a;
                return [e, o * (((a = M.lean) == null ? void 0 : a[e]) ?? 1)]
            })),
            H = Re[q],
            j = i.fork("home");
        let it = zt(j, H.homes);
        !lt && it === "raftHouse" && (it = "house");
        const gt = so(r, H, i.fork("site"), q === "stilt"),
            pt = gt.cell >= 0 ? gt.cell : Math.floor(b / 2),
            f = E(pt),
            Rt = Be(r.gx, w, Math.max(2, Math.round(8 / u))),
            ht = Be(r.gy, w, Math.max(2, Math.round(8 / u))),
            X = Math.hypot(Rt[pt], ht[pt]),
            ot = Math.atan2(-ht[pt], -Rt[pt]),
            at = r.toWater[pt],
            D = r.nearest[pt],
            W = D >= 0 ? Math.atan2(E(D)[1] - f[1], E(D)[0] - f[0]) : null,
            Q = i.fork("facing"),
            $ = B(W !== null && at < 90 ? W : X > .04 ? ot : Q.range(0, ge)),
            J = B(H.along === "bank" && W !== null ? W + Math.PI / 2 : H.along === "back" && W !== null ? W : H.along === "contour" && X > .03 ? ot + Math.PI / 2 : W !== null ? W + (Q.next() < .5 ? Math.PI / 2 : 0) + Q.range(-.4, .4) : Q.range(0, Math.PI)),
            kt = i.fork("size");
        let vt = 0;
        const $t = Math.max(8, d * .07);
        for (let e = 0; e < b; e++) !r.wet[e] && r.toEdge[e] >= $t && vt++;
        const Ut = Math.min(kt.range(H.acres[0], H.acres[1]) * _e, vt * u * u * .62),
            St = ro(r, H, i.fork("clearing"), pt, J, Ut);
        let Me = 0;
        for (let e = 0; e < b; e++) Me += St[e];
        const pe = Me * u * u,
            st = new Uint8Array(b),
            bt = new Uint8Array(b),
            Ot = (e, o = u * .55) => {
                for (const p of e) bt[p] = 1;
                const a = e[0],
                    k = Qn(bt, w, a % w, Math.floor(a / w));
                for (const p of e) bt[p] = 0;
                return Yn(k.map(([p, T]) => [p * u, T * u]), o)
            },
            Pt = [];
        for (let e = 0; e < b; e++) St[e] && Pt.push(e);
        const Ft = [],
            Qt = [],
            _t = [],
            ee = [],
            he = [],
            s = [],
            g = [],
            l = [],
            h = [],
            y = [],
            R = (e, o, a, k = .5) => {
                const p = Xe[e],
                    T = we(k * .6 + a.next() * .4, 0, 1),
                    A = e === "forest" || e === "emergent" || e === "shade";
                return {
                    kind: e,
                    at: o,
                    height: xn(p.height[0], p.height[1], T),
                    crown: xn(p.crown[0], p.crown[1], T * .7 + a.next() * .3),
                    shows: A || e === "mango" || e === "breadfruit" ? "clearing" : "yard"
                }
            },
            N = (e, o, a, [k, p]) => {
                const T = Xn(e);
                for (const [A, L] of Zn(o, a, k, p))
                    if (tt(A, L) < T) return !1;
                return !0
            },
            F = (e, o, a, k, p = !1, T = "yard") => {
                if (!(G(o[0], o[1]) < 0)) {
                    if (p || N(e, o, a, k)) {
                        he.push({
                            kind: e,
                            at: o,
                            angle: a,
                            size: k,
                            afloat: p,
                            shows: T
                        });
                        return
                    }
                    for (let L = .5; L <= 6; L += .5) {
                        let _ = null,
                            U = -1 / 0;
                        const mt = Math.max(8, Math.round(L * 4));
                        for (let At = 0; At < mt; At++) {
                            const Lt = At / mt * ge,
                                xt = [o[0] + Math.cos(Lt) * L, o[1] + Math.sin(Lt) * L],
                                nt = G(xt[0], xt[1]);
                            if (nt < 0 || st[nt] !== ut.free && st[nt] !== ut.yard || !N(e, xt, a, k)) continue;
                            const Dt = tt(xt[0], xt[1]);
                            Dt > U && (U = Dt, _ = xt)
                        }
                        if (_) {
                            he.push({
                                kind: e,
                                at: _,
                                angle: a,
                                size: k,
                                afloat: p,
                                shows: T
                            });
                            return
                        }
                    }
                }
            },
            m = i.fork("kept"),
            x = [],
            I = (e, o, a) => {
                const k = G(o[0], o[1]);
                if (k < 0 || tt(o[0], o[1]) < qt.tree) return null;
                const p = R(e, o, m, a);
                return x.push(p), _t.push(p), st[k] = ut.tree, p
            };
        it === "treeHouse" && I("emergent", f, 1);
        const S = Math.round(m.range(H.kept[0], H.kept[1]) * (pe / _e));
        for (let e = 0; x.length < S && e < S * 30; e++) {
            const o = Pt[Math.floor(m.next() * Pt.length)],
                a = E(o);
            if (Math.hypot(a[0] - f[0], a[1] - f[1]) < 13 || x.some(T => Math.hypot(T.at[0] - a[0], T.at[1] - a[1]) < 7.5)) continue;
            const p = m.next();
            I(p < .16 ? "emergent" : p < .36 ? "palm" : "forest", a, m.next())
        }
        const rt = (e, o, a = 0, k = 0) => r.wet[e] || st[e] === ut.building || a !== 0 && k !== 0 && (r.wet[o + a] || r.wet[o + k * w]) || r.shore[e] < 1 && r.shore[o] < 1 ? 1 / 0 : 1 + Math.min(12, 70 * r.slope[e] * r.slope[e]) + (St[e] ? 0 : .9) + (st[e] === ut.field ? .7 : 0) + (r.shore[e] < 1.5 ? 4 : 0),
            V = (e, o = 1.1) => Ze(e.map(E), o),
            ft = (e, o) => {
                for (const a of e)
                    if (st[a] === ut.free && (st[a] = ut.path), !!o)
                        for (const k of [a - 1, a + 1, a - w, a + w]) k >= 0 && k < b && st[k] === ut.free && (st[k] = ut.path)
            },
            et = e => {
                let o = 0;
                for (const a of e) o = Math.max(o, r.slope[a]);
                return o
            };
        let K = null,
            dt = 0,
            Jt = [];
        if (lt && at < 150) {
            let e = -1;
            const {
                came: o
            } = Ce(r, [pt], rt, a => {
                if (r.toWater[a] <= u * 1.6) return e = a, !0
            });
            if (e >= 0) {
                Jt = $e(o, e), K = E(e);
                const a = E(r.nearest[e]);
                dt = Math.atan2(a[1] - K[1], a[0] - K[0])
            }
        }
        const Yt = (e, [o, a], k, p = .6) => {
                const T = Math.cos(k),
                    A = Math.sin(k),
                    L = e.depth / 2 + p,
                    _ = e.width / 2 + p,
                    U = Math.ceil(Math.hypot(L, _) / u) + 1,
                    mt = Math.floor(o / u),
                    At = Math.floor(a / u),
                    Lt = [];
                for (let xt = At - U; xt <= At + U; xt++)
                    for (let nt = mt - U; nt <= mt + U; nt++) {
                        if (nt < 0 || xt < 0 || nt >= w || xt >= w) return [];
                        const Dt = (nt + .5) * u - o,
                            Et = (xt + .5) * u - a,
                            te = Dt * T + Et * A,
                            Vt = -Dt * A + Et * T;
                        (e.plan === "rect" ? Math.abs(te) <= L && Math.abs(Vt) <= _ : te * te / (L * L) + Vt * Vt / (_ * _) <= 1) && Lt.push(xt * w + nt)
                    }
                return Lt
            },
            se = (e, o, a, k = "clear") => {
                const p = Yt(e, o, a);
                if (!p.length) return null;
                let T = 1 / 0,
                    A = -1 / 0,
                    L = 0;
                for (const nt of p) {
                    if ((k === "wet" ? !r.wet[nt] : r.wet[nt]) || k === "clear" && !St[nt] || e.base.kind === "ground" && r.shore[nt] < qt.building - .5 || st[nt] !== ut.free && st[nt] !== ut.yard && !(st[nt] === ut.tree && e.base.kind === "tree") && !(st[nt] === ut.path && e.base.kind !== "ground")) return null;
                    T = Math.min(T, r.h[nt]), A = Math.max(A, r.h[nt]), L += r.h[nt]
                }
                const _ = L / p.length,
                    U = G(o[0], o[1]);
                let mt = {
                        ...e.base
                    },
                    At = e.features;
                mt.kind === "ground" && e.plan === "rect" && e.kind !== "kiln" && (A - T > .8 || r.rise[U] < .7 && r.toWater[U] < 20) && (mt = {
                    kind: "stilts",
                    height: .5 + (A - _)
                }, !At.includes("steps") && e.role === "home" && (At = [...At, "steps"]));
                let Lt;
                mt.kind === "ground" ? (Lt = _ + .15, Qt.push({
                    outline: mn(o, a, e.depth + 1.2, e.width + 1.2),
                    height: _,
                    skirt: 2
                })) : mt.kind === "stilts" ? Lt = A + mt.height : Lt = _ + mt.height;
                for (const nt of p) st[nt] = ut.building;
                const xt = {
                    ...e,
                    base: mt,
                    features: At,
                    id: `b${Ft.length}`,
                    at: o,
                    angle: a,
                    floor: Lt
                };
                return Ft.push(xt), xt
            },
            Te = (e, o) => {
                const a = je[e].design(o);
                return e === "house" && o.next() < H.stilted && (a.base = {
                    kind: "stilts",
                    height: o.range(H.stilts[0], H.stilts[1])
                }, a.features = [...a.features, a.base.height > 1.3 ? "ladder" : "steps"]), a
            },
            De = it === "raftHouse" && K !== null;
        it === "raftHouse" && !De && (it = "house");
        let Bt = null,
            Xt = Te(De ? "cookhouse" : it, j);
        for (let e = 0; e < 4 && !Bt; e++) Bt = se(Xt, f, $, e < 2 ? "clear" : "dry"), Bt || (Xt = Te(e < 2 ? "house" : "store", j));
        if (De && K) {
            const e = Te("raftHouse", j),
                o = [Math.cos(dt), Math.sin(dt)];
            for (const a of [7, -7, 10, -10, 13, -13, 0]) {
                const k = [K[0] + o[0] * (e.depth / 2 + 3.5) - o[1] * a, K[1] + o[1] * (e.depth / 2 + 3.5) + o[0] * a],
                    p = se(e, k, B(dt + Math.PI), "wet");
                if (p) {
                    Bt = p;
                    break
                }
            }
        }
        const me = (Bt == null ? void 0 : Bt.at) ?? f,
            ke = Xt ? Qe(Xt) : 4,
            Gt = i.fork("yard"),
            Mt = q === "compound" ? Gt.range(9.5, 12.5) : Gt.range(6.5, 9.5),
            ye = Xt.depth / 2 + Mt * .55,
            We = e => {
                const o = Math.ceil(Mt / u),
                    a = Math.floor(e[0] / u),
                    k = Math.floor(e[1] / u);
                let p = 0,
                    T = 0;
                for (let A = k - o; A <= k + o; A++)
                    for (let L = a - o; L <= a + o; L++) {
                        const _ = [(L + .5) * u, (A + .5) * u];
                        if (Math.hypot(_[0] - e[0], _[1] - e[1]) > Mt) continue;
                        p++;
                        const U = G(_[0], _[1]);
                        U >= 0 && St[U] && Z(U, qt.yard) && T++
                    }
                return p ? T / p : 0
            };
        let re = $,
            C = -1;
        for (const e of [0, .5, -.5, 1, -1, 1.6, -1.6, Math.PI]) {
            const o = $ + e,
                a = We([f[0] + Math.cos(o) * ye, f[1] + Math.sin(o) * ye]);
            if (a > C + .05 && (C = a, re = o), C >= .9) break
        }
        const v = [Math.cos(re), Math.sin(re)],
            P = [f[0] + v[0] * ye, f[1] + v[1] * ye],
            O = [];
        for (const e of Pt) {
            const o = E(e);
            !(Math.hypot(o[0] - P[0], o[1] - P[1]) <= Mt || Math.hypot(o[0] - f[0], o[1] - f[1]) <= ke + 2) || !Z(e, qt.yard) || (O.push(e), st[e] === ut.free && (st[e] = ut.yard))
        }
        const Y = G(P[0], P[1]),
            ct = O.length ? (() => {
                for (const a of O) bt[a] = 1;
                const e = bt[Y] ? Y : bt[pt] ? pt : O[0],
                    o = Mn(bt, w, e);
                for (const a of O) bt[a] = 0;
                return O.filter(a => o[a])
            })() : [],
            wt = ct.length ? Ot(ct) : [],
            yt = (e, o, a, k, p, T = "clear") => {
                for (let A = 0; A < 70; A++) {
                    const L = p.range(0, ge),
                        _ = p.range(a, k),
                        U = [o[0] + Math.cos(L) * _, o[1] + Math.sin(L) * _],
                        mt = Math.atan2(U[1] - f[1], U[0] - f[0]);
                    if (Math.hypot(U[0] - f[0], U[1] - f[1]) > ke + 3 && vn(mt, $) < .45) continue;
                    const At = se(e, U, B(L + Math.PI), T);
                    if (At) return At
                }
                return null
            },
            Ct = (e, o) => {
                if (!K) return null;
                for (let a = 0; a < 60; a++) {
                    const k = o.range(5, 26) * (o.next() < .5 ? -1 : 1),
                        p = o.range(1.5, 6) + e.depth / 2,
                        T = [K[0] - Math.cos(dt) * p - Math.sin(dt) * k, K[1] - Math.sin(dt) * p + Math.cos(dt) * k],
                        A = G(T[0], T[1]);
                    if (A < 0 || r.wet[A]) continue;
                    const L = E(r.nearest[A]),
                        _ = se(e, T, B(Math.atan2(L[1] - T[1], L[0] - T[0])), "dry");
                    if (_) return _
                }
                return null
            },
            ne = (e, o) => {
                let a = null;
                const k = [];
                for (let p = 0; p < 50; p++) {
                    const T = Pt[Math.floor(o.next() * Pt.length)],
                        A = E(T),
                        L = Math.hypot(A[0] - f[0], A[1] - f[1]);
                    L < 14 || k.push([T, Math.min(r.toWater[T], 90) / 90 + Math.min(L, 40) / 80])
                }
                k.sort((p, T) => T[1] - p[1]);
                for (const [p] of k.slice(0, 12)) {
                    const T = E(p);
                    if (a = se(e, T, B(Math.atan2(f[1] - T[1], f[0] - T[0])), "clear"), a) break
                }
                return a
            },
            oe = new Set,
            Le = (e, o, a = 10, k = 60) => {
                const p = x.filter(L => {
                    const _ = Math.hypot(L.at[0] - f[0], L.at[1] - f[1]);
                    return !oe.has(L) && L.kind !== "palm" && _ >= a && _ <= k
                });
                if (!p.length) return null;
                const T = p[Math.floor(o.next() * p.length)],
                    A = se(e, T.at, B(Math.atan2(f[1] - T.at[1], f[0] - T.at[0])), "dry");
                return A && oe.add(T), A
            },
            be = e => {
                let o = -1,
                    a = -1 / 0;
                for (let p = 0; p < b; p++) {
                    if (r.wet[p] || r.toEdge[p] < 7 || st[p] !== ut.free) continue;
                    const T = E(p),
                        A = Math.hypot(T[0] - f[0], T[1] - f[1]);
                    if (A < 12 || A > 55) continue;
                    const L = r.h[p] + ae(p, 5, t) * 1.5 - (St[p] ? 0 : 1);
                    L > a && (a = L, o = p)
                }
                if (o < 0) return null;
                const k = E(o);
                return se(e, k, B(Math.atan2(f[1] - k[1], f[0] - k[0])), "dry")
            },
            fe = (e, o) => {
                const a = Te(e, o),
                    k = je[e].siting,
                    p = Qe(a);
                switch (k) {
                    case "house":
                    case "yard":
                        return yt(a, P, Mt + p * .6, Mt + p + 6, o);
                    case "fields":
                        return yt(a, P, Mt + p + 5, Mt + p + 20, o);
                    case "bank":
                        return Ct(a, o);
                    case "away":
                        return ne(a, o);
                    case "tree":
                        return e === "shrine" ? null : Le(a, o);
                    case "rise":
                        return be(a);
                    case "water":
                        return null
                }
            },
            Zt = i.fork("buildings");
        it === "treeHouse" && Bt && oe.add(x[0]);
        const on = Zt.int(H.moreHomes[0], H.moreHomes[1]);
        for (let e = 0; e < on; e++) fe("house", Zt);
        const Sn = (e, [o, a]) => {
            const k = Zt.int(o, a),
                p = new Set;
            for (let T = 0; p.size < k && T < k * 4; T++) {
                let A = zt(Zt, e);
                A === "mill" && r.stats.water !== "river" && (A = "store"), !(p.has(A) && A !== "canopyPlatform") && (Ft.some(L => L.kind === A) && A !== "canopyPlatform" || fe(A, Zt) && p.add(A))
            }
        };
        if (Sn(H.work, H.workCount), Sn(H.care, H.careCount), Ft.some(e => e.kind === "canopyPlatform") && Zt.next() < .7 && fe("canopyPlatform", Zt), Bt && !Ft.some(e => e.kind === "latrine") && fe("latrine", Zt), Zt.next() < H.shrine && x.length) {
            const e = x.reduce((a, k) => k.height > a.height ? k : a),
                o = Te("shrine", Zt);
            for (let a = 0; a < 12; a++) {
                const k = Zt.range(0, ge),
                    p = [e.at[0] + Math.cos(k) * 3.2, e.at[1] + Math.sin(k) * 3.2];
                if (se(o, p, B(k), "dry")) break
            }
        }
        if (!x.some(e => Math.hypot(e.at[0] - P[0], e.at[1] - P[1]) < 16))
            for (let e = 0; e < 20; e++) {
                const o = re + Math.PI + Gt.range(-1.9, 1.9),
                    a = Gt.range(Mt + 1, Mt + 6),
                    k = [P[0] + Math.cos(o) * a, P[1] + Math.sin(o) * a],
                    p = G(k[0], k[1]);
                if (!(p < 0 || !St[p] || st[p] !== ut.free && st[p] !== ut.yard)) {
                    I("shade", k, Gt.next());
                    break
                }
            }
        const An = e => {
                for (let o = e.depth / 2 + 1; o < e.depth / 2 + 6; o += u * .5) {
                    const a = G(e.at[0] + Math.cos(e.angle) * o, e.at[1] + Math.sin(e.angle) * o);
                    if (a >= 0 && !r.wet[a] && st[a] !== ut.building) return a
                }
                return G(e.at[0], e.at[1])
            },
            Wt = Ft[0],
            an = Wt ? An(Wt) : pt;
        if (K && Jt.length) {
            const e = G(K[0], K[1]),
                {
                    came: o,
                    costs: a
                } = Ce(r, [an], rt, p => p === e),
                k = Number.isFinite(a[e]) ? $e(o, e) : Jt;
            ft(k, !1), ee.push({
                kind: q === "stilt" ? "boardwalk" : "footpath",
                to: "water",
                line: V(k),
                width: q === "stilt" ? 1.2 : 1,
                height: q === "stilt" ? .5 : 0,
                stepped: et(k) > .28,
                shows: "clearing"
            })
        } {
            let e = -1;
            const {
                came: o
            } = Ce(r, [an], rt, a => {
                if (r.toEdge[a] > u * 1.3) return !1;
                const k = E(a),
                    p = Math.atan2(k[1] - f[1], k[0] - f[0]);
                return W !== null && vn(p, W) < 1.3 ? !1 : (e = a, !0)
            });
            if (e >= 0) {
                const a = $e(o, e);
                ft(a, H.track), ee.push({
                    kind: H.track ? "track" : "footpath",
                    to: "forest",
                    line: V(a),
                    width: H.track ? 2.6 : 1,
                    height: 0,
                    stepped: !H.track && et(a) > .28,
                    shows: "clearing"
                })
            }
        }
        for (const e of Ft) {
            if (e === Wt || e.base.kind === "raft") continue;
            const o = An(e);
            if (o < 0 || st[o] === ut.yard) continue;
            const {
                came: a,
                costs: k
            } = Ce(r, [an], rt, A => A === o);
            if (!Number.isFinite(k[o])) continue;
            const p = $e(a, o);
            ft(p, !1), !(Math.hypot(e.at[0] - P[0], e.at[1] - P[1]) < Mt + Qe(e) + 5) && ee.push({
                kind: "footpath",
                to: e.kind === "latrine" ? "latrine" : "building",
                line: V(p),
                width: .8,
                height: 0,
                stepped: et(p) > .28,
                shows: "yard"
            })
        }
        const xe = Ft.filter(e => e.kind === "canopyPlatform" || e.kind === "lookout" || e.kind === "treeHouse");
        for (let e = 0; e < xe.length; e++) {
            let o = null,
                a = 38;
            for (let T = e + 1; T < xe.length; T++) {
                const A = Math.hypot(xe[T].at[0] - xe[e].at[0], xe[T].at[1] - xe[e].at[1]);
                A < a && (a = A, o = xe[T])
            }
            if (!o) continue;
            const k = xe[e],
                p = G(k.at[0], k.at[1]);
            ee.push({
                kind: "ropeWalk",
                to: "building",
                line: [k.at, o.at],
                width: .7,
                height: Math.min(k.floor, o.floor) - r.h[p],
                stepped: !1,
                shows: "clearing"
            })
        }
        const ue = i.fork("fruit"),
            Ue = [Math.cos(J), Math.sin(J)],
            bo = ue.int(H.orchards[0], H.orchards[1]),
            sn = new Set;
        for (let e = 0; e < bo; e++) {
            let o = zt(ue, H.fruit);
            if (sn.has(o) && (o = zt(ue, H.fruit)), sn.has(o)) continue;
            const a = Xe[o],
                p = ue.int(6, o === "cacao" ? 30 : 18) * a.spacing * a.spacing,
                T = o === "banana" || o === "papaya" || o === "citrus";
            let A = -1,
                L = -1 / 0;
            for (let Dt = 0; Dt < 50; Dt++) {
                const Et = Pt[Math.floor(ue.next() * Pt.length)];
                if (st[Et] !== ut.free) continue;
                const te = E(Et),
                    Vt = Math.hypot(te[0] - f[0], te[1] - f[1]),
                    He = (T ? -Math.abs(Vt - 18) : -Math.abs(Vt - 34)) + ue.range(0, 14);
                He > L && (L = He, A = Et)
            }
            if (A < 0) continue;
            const _ = [],
                U = [A];
            for (bt[A] = 1; U.length && _.length * u * u < p;) {
                const Dt = Math.floor(ue.next() * U.length),
                    Et = U[Dt];
                U[Dt] = U[U.length - 1], U.pop(), _.push(Et);
                const te = Et % w;
                for (const Vt of [Et - w, Et + w, te > 0 ? Et - 1 : -1, te < w - 1 ? Et + 1 : -1]) Vt < 0 || Vt >= b || bt[Vt] || !St[Vt] || st[Vt] !== ut.free || (bt[Vt] = 1, U.push(Vt))
            }
            for (const Dt of _) bt[Dt] = 0;
            for (const Dt of U) bt[Dt] = 0;
            if (_.length * u * u < p * .35) continue;
            const mt = new Set(_);
            for (const Dt of _) st[Dt] = ut.orchard;
            const At = Ot(_);
            if (At.length < 3) continue;
            const Lt = [],
                xt = a.spacing,
                nt = Math.ceil(d / xt) + 2;
            for (let Dt = -nt; Dt <= nt; Dt++)
                for (let Et = -nt; Et <= nt; Et++) {
                    const te = (ae(Et, Dt, t + e * 17) - .5) * .4 * xt,
                        Vt = (ae(Dt, Et, t + e * 17 + 5) - .5) * .4 * xt,
                        He = Et * xt + te,
                        qn = Dt * xt + Vt,
                        ze = [d / 2 + He * Ue[0] - qn * Ue[1], d / 2 + He * Ue[1] + qn * Ue[0]],
                        Nn = G(ze[0], ze[1]);
                    Nn < 0 || !mt.has(Nn) || tt(ze[0], ze[1]) < qt.tree || Lt.push(R(o, ze, ue))
                }
            if (!(Lt.length < 3) && (sn.add(o), y.push({
                    id: `o${y.length}`,
                    kind: o,
                    outline: At,
                    area: _.length * u * u,
                    trees: Lt,
                    shaded: o === "cacao",
                    shows: "clearing"
                }), o === "cacao")) {
                const Dt = Math.max(1, Math.round(_.length * u * u / 260));
                for (let Et = 0; Et < Dt; Et++) {
                    const te = _[Math.floor(ue.next() * _.length)];
                    _t.push(R("forest", E(te), ue, .4))
                }
            }
        }
        const ie = i.fork("fields"),
            Dn = e => St[e] === 1 && st[e] === ut.free && Z(e, qt.field);
        let Ee = 0,
            Fn = 0,
            Hn = 0,
            Cn = 0;
        for (const e of Pt) Dn(e) && (Ee += r.slope[e], Fn += Rt[e], Hn += ht[e], Cn++);
        Ee /= Math.max(1, Cn);
        const Ge = q === "terraces" ? Ee > .05 : Ee > .11,
            rn = Ge ? B(Math.atan2(Hn, Fn) + Math.PI / 2) : J,
            ve = [Math.cos(rn), Math.sin(rn)],
            Wn = (e, o, [a, k]) => {
                const p = [e - ie.range(0, a)];
                for (; p[p.length - 1] < o;) p.push(p[p.length - 1] + ie.range(a, k) * 1.3);
                return p
            },
            Ln = (e, o) => {
                let a = 0;
                for (; a + 1 < e.length && e[a + 1] <= o;) a++;
                return a
            };
        let cn = 1 / 0,
            ln = -1 / 0,
            hn = 1 / 0,
            fn = -1 / 0,
            un = 1 / 0;
        for (const e of Pt) {
            const o = E(e),
                a = o[0] * ve[0] + o[1] * ve[1],
                k = -o[0] * ve[1] + o[1] * ve[0];
            cn = Math.min(cn, a), ln = Math.max(ln, a), hn = Math.min(hn, k), fn = Math.max(fn, k), un = Math.min(un, r.h[e])
        }
        const En = Wn(hn, fn, H.fieldDepth),
            xo = we(ie.range(H.fieldDepth[0], H.fieldDepth[1]) * Ee, .7, 2.2),
            Gn = new Map,
            dn = new Map;
        for (const e of Pt) {
            if (!Dn(e)) continue;
            const o = E(e),
                a = o[0] * ve[0] + o[1] * ve[1],
                k = -o[0] * ve[1] + o[1] * ve[0];
            let p;
            if (Ge) {
                const U = (r.h[e] - un) / xo;
                if (p = Math.floor(U), U - p > .84) continue
            } else if (p = Ln(En, k), k - En[p] < u * .99) continue;
            let T = Gn.get(p);
            T || (T = Wn(cn, ln, H.fieldLength), Gn.set(p, T));
            const A = Ln(T, a),
                L = p * 4096 + A,
                _ = dn.get(L);
            _ ? _.push(e) : dn.set(L, [e])
        }
        const gn = [],
            vo = Math.max(50, H.fieldDepth[0] * H.fieldLength[0] * .5);
        for (const e of dn.values()) {
            for (const o of e) bt[o] = 1;
            for (const o of e) {
                if (!bt[o]) continue;
                const a = [],
                    k = [o];
                for (bt[o] = 0; k.length;) {
                    const T = k.pop();
                    a.push(T);
                    const A = T % w;
                    for (const L of [T - w, T + w, A > 0 ? T - 1 : -1, A < w - 1 ? T + 1 : -1]) L >= 0 && L < b && bt[L] && (bt[L] = 0, k.push(L))
                }
                if (a.length * u * u < vo) continue;
                const p = E(a[Math.floor(a.length / 2)]);
                gn.push({
                    cells: a,
                    from: Math.hypot(p[0] - f[0], p[1] - f[1]) + ie.range(0, 14)
                })
            }
        }
        gn.sort((e, o) => e.from - o.from);
        const Po = ie.range(H.tilled[0], H.tilled[1]) * pe;
        let zn = 0,
            jn = null;
        for (const e of gn) {
            if (zn >= Po) break;
            const {
                cells: o
            } = e;
            let a = 0,
                k = 0,
                p = 0,
                T = 0,
                A = 0,
                L = 0;
            for (const nt of o) a += r.h[nt], k += r.slope[nt], p += r.rise[nt], T += Math.min(200, r.toWater[nt]), A += Rt[nt], L += ht[nt];
            const _ = o.length,
                U = lt && p / _ < 1.5 && k / _ < .05 && T / _ < 45 && ie.next() < H.paddies;
            let mt = U ? ie.next() < .7 ? "rice" : "taro" : zt(ie, H.crops);
            !U && mt === jn && (mt = zt(ie, H.crops)), jn = mt;
            const At = Ot(o);
            if (At.length < 3 || Ft.some(nt => pn(nt.at[0], nt.at[1], At))) continue;
            const Lt = _ * u * u,
                xt = U || Ge ? a / _ - (U ? .1 : 0) : void 0;
            xt !== void 0 && Qt.push({
                outline: At,
                height: xt,
                skirt: Ge ? 1.2 : .8
            }), h.push({
                id: `f${h.length}`,
                crop: mt,
                outline: At,
                area: Lt,
                rows: {
                    angle: B(Ge ? Math.atan2(L, A) + Math.PI / 2 : rn + (ie.next() < .2 ? Math.PI / 2 : 0)),
                    spacing: Je[mt].rows
                },
                level: xt,
                bund: U ? .3 : 0,
                shows: "clearing"
            });
            for (const nt of o) st[nt] = ut.field;
            mt !== "fallow" && mt !== "pasture" && (zn += Lt), (mt === "maize" || mt === "rice") && ie.next() < .35 && !he.some(nt => nt.kind === "scarecrow") && F("scarecrow", E(o[Math.floor(_ / 2)]), 0, [.4, 1.4, 2], !1)
        }
        const Nt = i.fork("pen");
        let Kt = null;
        if (Nt.next() < H.pen) {
            const e = Nt.range(7, 12),
                o = Nt.range(5, 8),
                a = {
                    plan: "rect",
                    width: o,
                    depth: e
                };
            for (let k = 0; k < 60 && !Kt; k++) {
                const p = Nt.range(0, ge),
                    T = Nt.range(Mt + 6, Mt + 24),
                    A = [P[0] + Math.cos(p) * T, P[1] + Math.sin(p) * T],
                    L = B(J),
                    _ = Yt(a, A, L, 0);
                if (!(!_.length || _.some(U => !St[U] || st[U] !== ut.free || !Z(U, qt.fence)))) {
                    for (const U of _) st[U] = ut.pen;
                    Kt = {
                        at: A,
                        angle: L,
                        length: e,
                        width: o
                    }
                }
            }
            if (Kt) {
                const k = mn(Kt.at, Kt.angle, Kt.length, Kt.width);
                g.push({
                    kind: "rail",
                    line: k,
                    closed: !0,
                    height: 1.1,
                    gate: [(k[0][0] + k[1][0]) / 2, (k[0][1] + k[1][1]) / 2],
                    shows: "yard"
                });
                const p = q === "stripFarm" ? "cow" : Nt.next() < .55 ? "pig" : "goat",
                    T = p === "cow" ? Nt.int(1, 3) : Nt.int(2, 4);
                for (let A = 0; A < T; A++) s.push({
                    kind: p,
                    at: [Kt.at[0] + Nt.range(-1, 1) * Kt.width * .3, Kt.at[1] + Nt.range(-1, 1) * Kt.width * .3],
                    roams: Math.min(Kt.length, Kt.width) * .35,
                    shows: "yard"
                });
                F("trough", [Kt.at[0] + 1, Kt.at[1] + 1], Kt.angle, [1.6, .5, .4])
            }
        }
        for (const e of h) e.crop === "vegetables" && g.push({
            kind: "wattle",
            line: e.outline,
            closed: !0,
            height: .9,
            shows: "yard"
        });
        const On = (e, o, a, k) => {
            const p = [];
            for (let T = 0; T < 12; T++) {
                const A = T / 12 * ge,
                    L = o * (1 + (ae(T, k, t) - .5) * a);
                p.push([e[0] + Math.cos(A) * L, e[1] + Math.sin(A) * L])
            }
            return p
        };
        if (Nt.next() < H.pond) {
            let e = -1,
                o = 1 / 0;
            for (let a = 0; a < 80; a++) {
                const k = Pt[Math.floor(Nt.next() * Pt.length)];
                if (st[k] !== ut.free || r.slope[k] > .07 || r.shore[k] < 6 + qt.pond) continue;
                const p = E(k),
                    T = Math.hypot(p[0] - f[0], p[1] - f[1]);
                T < 14 || T > 45 || r.h[k] < o && (o = r.h[k], e = k)
            }
            if (e >= 0) {
                const a = Nt.range(2.6, 4.6),
                    k = E(e);
                for (const p of Pt) {
                    const T = E(p);
                    Math.hypot(T[0] - k[0], T[1] - k[1]) <= a + .5 && st[p] === ut.free && (st[p] = ut.pond)
                }
                l.push({
                    kind: "pond",
                    at: k,
                    outline: On(k, a, .35, 3),
                    depth: .8,
                    shows: "clearing"
                });
                for (let p = Nt.int(2, 4); p > 0; p--) s.push({
                    kind: "duck",
                    at: [k[0] + Nt.range(-a, a) * .6, k[1] + Nt.range(-a, a) * .6],
                    roams: a,
                    shows: "yard"
                })
            }
        }
        if (!lt || at > 70) {
            const e = [P[0] - v[1] * Mt * .55, P[1] + v[0] * Mt * .55],
                o = G(e[0], e[1]);
            o >= 0 && tt(e[0], e[1]) >= qt.pond + 1 && st[o] !== ut.building && l.push({
                kind: "well",
                at: e,
                outline: On(e, .8, 0, 9),
                depth: 6,
                shows: "yard"
            })
        }
        const de = i.fork("rest"),
            qe = de.range(0, 1) < .4;
        for (const e of Pt) {
            if (st[e] !== ut.free) continue;
            const o = E(e);
            if (Math.hypot(o[0] - P[0], o[1] - P[1]) < Mt + 3) continue;
            const a = ae(e, 11, t),
                k = [o[0] + (ae(e, 12, t) - .5) * u, o[1] + (ae(e, 13, t) - .5) * u];
            (a < .03 + (qe ? .012 : .003) || a > .992) && tt(k[0], k[1]) < qt.tree || (a < .03 ? _t.push(R("sapling", k, de)) : a < .03 + (qe ? .012 : .003) ? _t.push(R("stump", k, de)) : a > .992 && q !== "stripFarm" && _t.push(R("banana", k, de)))
        }
        if (K && q !== "terraces")
            for (let e = de.int(0, 3); e > 0; e--) {
                const o = de.range(-22, 22),
                    a = [K[0] - Math.cos(dt) * de.range(2, 6) - Math.sin(dt) * o, K[1] - Math.sin(dt) * de.range(2, 6) + Math.cos(dt) * o],
                    k = G(a[0], a[1]);
                k >= 0 && tt(a[0], a[1]) >= qt.tree && (st[k] === ut.free || st[k] === ut.yard) && _t.push(R(de.next() < .6 ? "coconut" : "palm", a, de))
            }
        const Tt = i.fork("life"),
            Pe = (e, o, a) => [e.at[0] - Math.sin(e.angle) * o + Math.cos(e.angle) * a, e.at[1] + Math.cos(e.angle) * o + Math.sin(e.angle) * a],
            Ie = Ft.find(e => e.kind === "cookhouse") ?? Wt;
        if (K) {
            const e = [Math.cos(dt), Math.sin(dt)];
            let o = 0;
            for (; o < 12 && tt(K[0] + e[0] * o, K[1] + e[1] * o) > 0;) o += .25;
            const a = o < 12,
                k = K,
                p = (U, mt = 0) => [k[0] + e[0] * U - e[1] * mt, k[1] + e[1] * U + e[0] * mt],
                T = (U, mt, At) => {
                    for (let Lt = 0; Lt <= 8; Lt += .5) {
                        const xt = p(U + Lt, mt);
                        if (tt(xt[0], xt[1]) < -.5) return xt
                    }
                    return null
                };
            let A = 0;
            for (; A < 12 && tt(...p(o + A + .25)) <= 0;) A += .25;
            const L = Math.min(Tt.range(4, 7), 1.2 + A / 2);
            a && L >= 2.6 && F("jetty", p(o + L / 2 - 1.2), dt, [L, 1.2, .6], !0, "clearing");
            const _ = q === "terraces" ? Tt.int(0, 1) : Tt.int(1, 3);
            for (let U = 0; U < _; U++) {
                const mt = (U % 2 ? -1 : 1) * (1.6 + U * .9),
                    At = Tt.range(.5, L - 1.5),
                    Lt = dt + Tt.range(-.3, .3),
                    xt = Tt.range(4.2, 6),
                    nt = a ? T(o + At, mt) : null;
                nt && F("canoe", nt, Lt, [xt, .8, .4], !0, "clearing")
            }
            if (q === "riverside" || q === "stilt" || Tt.next() < .25) {
                const U = a ? T(o + 2, 7) : null;
                U && F("fishTrap", U, dt, [1.6, .8, .8], !0), F("fishRack", [K[0] - e[0] * 3 + e[1] * 4, K[1] - e[1] * 3 - e[0] * 4], dt + Math.PI / 2, [2.4, .6, 1.5])
            }
            Tt.next() < .85 && F("lantern", [K[0] - e[0] * 1.2, K[1] - e[1] * 1.2], 0, [.3, .3, 1.9])
        }
        const Ne = ee.find(e => e.to === "water");
        if (Ne) {
            let e = 0,
                o = 9,
                a = 0;
            for (let k = 0; k + 1 < Ne.line.length && a < 4; k++) {
                const [p, T] = Ne.line[k], [A, L] = Ne.line[k + 1], _ = Math.hypot(A - p, L - T);
                for (; e + _ > o && a < 4;) {
                    const U = (o - e) / _,
                        mt = a % 2 ? 1.2 : -1.2;
                    F("lantern", [p + (A - p) * U - (L - T) / _ * mt, T + (L - T) * U + (A - p) / _ * mt], 0, [.3, .3, 1.9]), a++, o += Tt.range(11, 16)
                }
                e += _
            }
        }
        Ie && (F("woodpile", Pe(Ie, Ie.width / 2 + 1, 0), Ie.angle, [1.8, .8, .9]), Tt.next() < .6 && F("compost", Pe(Ie, -(Ie.width / 2 + 1.6), -Ie.depth / 2), 0, [1.4, 1.4, .6])), Wt && (F("waterJar", Pe(Wt, Wt.width * .3, Wt.depth / 2 + .7), 0, [.6, .6, .8]), Tt.next() < .7 && F("bench", Pe(Wt, -Wt.width * .25, Wt.depth / 2 + .8), Wt.angle + Math.PI / 2, [1.6, .4, .5]), Wt.roof.cover === "tin" && F("rainTank", Pe(Wt, Wt.width / 2 + 1, -Wt.depth * .2), 0, [1.4, 1.4, 1.8], !1, "clearing"), Tt.next() < .5 && F("hammock", Pe(Wt, Wt.width / 2 + 2.4, Wt.depth * .2), Wt.angle, [2.6, .8, 1])), F("washingLine", [P[0] - v[1] * Mt * .7, P[1] + v[0] * Mt * .7], re, [Tt.range(4, 6), .2, 1.8]), Tt.next() < .7 && F("lightString", [P[0] + v[0] * Mt * .3, P[1] + v[1] * Mt * .3], re + Math.PI / 2, [Mt * 1.5, .2, 3]), Ft.some(e => e.kind === "cookhouse") || F("hearth", [P[0] + v[1] * 2, P[1] - v[0] * 2], 0, [1, 1, .3]), F("mortar", [P[0] + v[1] * Mt * .4, P[1] - v[0] * Mt * .4], 0, [.5, .5, .8]), h.some(e => e.crop === "maize" || e.crop === "manioc" || e.crop === "beans") && F("dryingRack", [P[0] + v[1] * Mt * .8, P[1] - v[0] * Mt * .8], re + Math.PI / 2, [2.6, .8, 1.4]), Tt.next() < .5 && F("lantern", [P[0] + v[0] * Mt * .8, P[1] + v[1] * Mt * .8], 0, [.3, .3, 1.9]);
        for (const e of Ft) e.kind === "nursery" && F("seedTray", Pe(e, 0, e.depth / 2 + 1), e.angle + Math.PI / 2, [2, 1, .3]);
        if (q === "keepers" || q === "forestGarden" || Tt.next() < .15) {
            let e = Tt.int(2, 5);
            for (let o = 0; o < 60 && e > 0; o++) {
                const a = Pt[Math.floor(Tt.next() * Pt.length)];
                if (st[a] !== ut.free) continue;
                const k = a % w;
                (!St[a - 1] || !St[a + 1] || !St[a - w] || !St[a + w] || k < 1) && (F("beehive", E(a), 0, [.5, .5, .7]), e--)
            }
        }
        if (Tt.next() < .5) {
            const e = Pt[Math.floor(Tt.next() * Pt.length)];
            st[e] === ut.free && F("log", E(e), Tt.range(0, ge), [Tt.range(3, 6), .6, .6])
        }
        if (Ft.some(e => e.kind === "coop") || Tt.next() < .5)
            for (let e = Tt.int(3, 7); e > 0; e--)
                for (let o = 0; o < 6; o++) {
                    const a = Tt.range(0, ge),
                        k = Tt.range(1, Mt),
                        p = [P[0] + Math.cos(a) * k, P[1] + Math.sin(a) * k],
                        T = G(p[0], p[1]);
                    if (!(T < 0 || st[T] === ut.building) && !(tt(p[0], p[1]) < qt.animal + 1)) {
                        s.push({
                            kind: "chicken",
                            at: p,
                            roams: 5,
                            shows: "yard"
                        });
                        break
                    }
                }
        Wt && Tt.next() < .55 && s.push({
            kind: "dog",
            at: Pe(Wt, 1.5, Wt.depth / 2 + 1.5),
            roams: 8,
            shows: "yard"
        });
        const Ro = e => {
                const o = G(e.at[0], e.at[1]);
                return o >= 0 && tt(e.at[0], e.at[1]) >= qt.animal && st[o] !== ut.building
            },
            To = s.filter(e => e.kind === "duck" || Ro(e)),
            Ke = i.fork("people"),
            Bn = Ft.filter(e => e.role === "home").length,
            Io = Math.max(1, Bn * 2 + Ke.int(-1, 1)),
            So = q === "keepers" ? Ke.int(0, 1) : Ke.int(0, 2 + Bn),
            Ao = [...new Set(h.map(e => e.crop))].filter(e => e !== "fallow"),
            Do = y.map(e => e.kind);
        let $n = 0;
        for (const e of h) e.crop !== "fallow" && ($n += e.area);
        const _n = G(me[0], me[1]),
            Fo = l.find(e => e.kind === "well"),
            Ho = l.find(e => e.kind === "pond"),
            Fe = {
                version: 1,
                seed: t,
                size: d,
                character: q,
                name: "",
                house: me,
                facing: (Bt == null ? void 0 : Bt.angle) ?? $,
                clearing: {
                    outline: Ot(Pt, u * .8),
                    area: pe,
                    canopy: we(_t.filter(e => e.kind === "forest" || e.kind === "emergent" || e.kind === "shade").length * 110 / Math.max(1, pe), 0, .8)
                },
                yard: wt,
                buildings: Ft,
                fields: h,
                orchards: y,
                trees: _t,
                fences: g,
                paths: ee,
                ponds: l,
                props: he,
                animals: To,
                levels: Qt,
                household: {
                    adults: Io,
                    children: So,
                    years: Ke.int(qe ? 1 : 5, qe ? 5 : 45),
                    living: ""
                },
                about: "",
                facts: {
                    clearedAcres: pe / _e,
                    tilledAcres: $n / _e,
                    crops: Ao,
                    fruit: Do,
                    water: lt && at < 150 ? bn(r.wet[D]) : Fo ? "well" : Ho ? "pond" : null,
                    toWater: lt ? r.toWater[_n >= 0 ? _n : pt] : 1 / 0,
                    aboveWater: lt ? Math.max(0, r.rise[pt]) : 0
                }
            };
        Fe.name = eo(Fe, i.fork("name"));
        const Un = no(Fe);
        return Fe.about = Un.about, Fe.household.living = Un.living, Fe
    }
    const Pn = ["riverbank", "floodplain", "valley", "hillside", "lakeshore", "upland"];

    function Rn(t, c, M, i = 3) {
        let r = 0,
            w = 1,
            u = 0;
        for (let d = 0; d < i; d++) r += (Oe(t, c, M + d * 101) * 2 - 1) * w, u += w, w *= .5, t *= 2.03, c *= 2.03;
        return r / u
    }

    function lo(t, c = 150, M) {
        const i = new ce(t).fork("ground"),
            r = M ?? Pn[Math.floor(i.next() * Pn.length)],
            w = Math.floor(i.next() * 1e6),
            u = i.range(0, Math.PI * 2),
            d = Math.cos(u),
            b = Math.sin(u),
            z = c / 2,
            B = r === "riverbank" || r === "floodplain",
            E = r === "valley" || r === "hillside",
            G = r === "lakeshore",
            lt = B ? i.range(16, 34) : E ? i.range(3, 6) : 0,
            tt = B ? z * i.range(.55, .8) : E ? z * (r === "hillside" ? i.range(.45, .7) : i.range(-.25, .25)) : G ? z * i.range(.35, .6) : 0,
            Z = B ? i.range(6, 14) : E ? i.range(5, 12) : 10,
            q = B ? i.range(70, 120) : i.range(35, 60),
            H = B ? 2.5 : E ? .8 : 3,
            j = r === "floodplain" ? i.range(.4, .8) : i.range(1, 2.4),
            it = i.range(3, 7),
            gt = r === "floodplain" ? i.range(.004, .012) : r === "valley" ? i.range(.1, .2) : r === "hillside" ? i.range(.14, .26) : r === "upland" ? i.range(.02, .1) : i.range(.015, .06),
            pt = r === "floodplain" ? i.range(.3, .7) : i.range(1, 3.2),
            f = i.range(40, 75),
            Rt = E ? i.range(.02, .05) : 0,
            ht = i.range(0, Math.PI * 2),
            X = ($, J) => {
                const kt = $ - z,
                    vt = J - z,
                    $t = kt * d + vt * b,
                    Ut = -kt * b + vt * d - tt - (Oe($t / q, 3.7, w) - .5) * 2 * Z;
                return {
                    along: $t,
                    across: Ut
                }
            },
            ot = $ => -Rt * $,
            at = ($, J) => {
                if (r === "upland") return 1 / 0;
                const {
                    across: kt
                } = X($, J);
                return G ? -kt : Math.abs(kt) - lt / 2
            },
            D = ($, J) => at($, J) < 0 ? G ? "lake" : "river" : null,
            W = ($, J) => r === "upland" ? 0 : ot(X($, J).along);
        return {
            kind: r,
            seed: t,
            size: c,
            height: ($, J) => {
                const kt = Rn($ / f, J / f, w + 7) * pt;
                if (r === "upland") {
                    const St = $ - z,
                        Me = J - z;
                    return 6 + (St * Math.cos(ht) + Me * Math.sin(ht)) * gt + kt * 1.4
                }
                const vt = at($, J),
                    $t = W($, J);
                if (vt < 0) return $t - H * Ae(0, 4, -vt);
                const Ut = j * Ae(0, it, vt) + gt * Math.max(0, vt - it * .5) + kt * Ae(it, it + 25, vt);
                return $t + Math.max(.15, Ut) + Rn($ / 9, J / 9, w + 31, 2) * .12
            },
            water: D,
            shore: at,
            surface: W,
            canopy: ($, J) => we(at($, J) / 4, 0, 1)
        }
    }
    const Tn = {
            River: 7,
            Lake: 14
        },
        jt = t => {
            const c = parseInt(t.slice(1), 16),
                M = i => {
                    const r = i / 255;
                    return r <= .04045 ? r / 12.92 : Math.pow((r + .055) / 1.055, 2.4)
                };
            return [M(c >> 16), M(c >> 8 & 255), M(c & 255)]
        },
        In = [
            [0, 0, 0], jt("#5c9a3c"), jt("#3f7a2e"), jt("#5b4330"), jt("#3d2c22"), jt("#8a8a84"), jt("#cdbb8a"), jt("#ffe7c2"), jt("#4a3524"), jt("#2f6a26"), jt("#3b7d2c"), jt("#255a22"), jt("#4a8a34"), jt("#6aa944"), jt("#3d6f7d"), jt("#4b3a2b"), jt("#3b2c21"), jt("#2c2119"), jt("#5a3f2c"), jt("#6b665f"), jt("#4a4640")
        ],
        ho = In.map((t, c) => c === Tn.River ? 1 : c === Tn.Lake ? .18 : 0);

    function fo(t, c, M, i) {
        let r = t * 374761393 + c * 668265263 + M * 2147483647 + i | 0;
        return r = Math.imul(r ^ r >>> 13, 1274126177), r ^= r >>> 16, (r >>> 0) / 4294967296
    }

    function uo(t, c, M, i, r = 0, w = 0, [u, d, b, z] = [0, c, 0, c], B = In, E = ho) {
        const G = (ot, at, D) => (at * c + D) * c + ot,
            lt = (ot, at, D) => ot >= 0 && D >= 0 && at >= 0 && ot < c && D < c && at < M && t[G(ot, at, D)] !== 0 ? 1 : 0,
            tt = [
                [
                    [1, 0, 0],
                    [0, 1, 0],
                    [0, 0, 1]
                ],
                [
                    [-1, 0, 0],
                    [0, 0, 1],
                    [0, 1, 0]
                ],
                [
                    [0, 1, 0],
                    [0, 0, 1],
                    [1, 0, 0]
                ],
                [
                    [0, -1, 0],
                    [1, 0, 0],
                    [0, 0, 1]
                ],
                [
                    [0, 0, 1],
                    [1, 0, 0],
                    [0, 1, 0]
                ],
                [
                    [0, 0, -1],
                    [0, 1, 0],
                    [1, 0, 0]
                ]
            ];
        let Z = 0;
        for (let ot = 0; ot < M; ot++)
            for (let at = b; at < z; at++)
                for (let D = u; D < d; D++)
                    if (t[G(D, ot, at)])
                        for (const [W] of tt) W[1] !== -1 && (lt(D + W[0], ot + W[1], at + W[2]) || Z++);
        const q = new Float32Array(Z * 12),
            H = new Float32Array(Z * 12),
            j = new Float32Array(Z * 12),
            it = new Float32Array(Z * 4),
            gt = new Float32Array(Z * 4),
            pt = new Uint32Array(Z * 6),
            f = c / 2,
            Rt = [.42, .62, .82, 1];
        let ht = 0;
        const X = [0, 0, 0, 0];
        for (let ot = 0; ot < M; ot++)
            for (let at = b; at < z; at++)
                for (let D = u; D < d; D++) {
                    const W = t[G(D, ot, at)];
                    if (!W) continue;
                    const Q = .86 + fo(D + r, ot, at + w, i) * .26,
                        $ = B[W];
                    for (const [J, kt, vt] of tt) {
                        if (J[1] === -1) continue;
                        const $t = D + J[0],
                            Ut = ot + J[1],
                            St = at + J[2];
                        if (lt($t, Ut, St)) continue;
                        const Me = D + Math.max(0, J[0]),
                            pe = ot + Math.max(0, J[1]),
                            st = at + Math.max(0, J[2]);
                        for (let Ot = 0; Ot < 4; Ot++) {
                            const Pt = Ot & 1 ? 1 : 0,
                                Ft = Ot & 2 ? 1 : 0,
                                Qt = Pt ? 1 : -1,
                                _t = Ft ? 1 : -1,
                                ee = lt($t + kt[0] * Qt, Ut + kt[1] * Qt, St + kt[2] * Qt),
                                he = lt($t + vt[0] * _t, Ut + vt[1] * _t, St + vt[2] * _t),
                                s = lt($t + kt[0] * Qt + vt[0] * _t, Ut + kt[1] * Qt + vt[1] * _t, St + kt[2] * Qt + vt[2] * _t),
                                g = ee && he ? 0 : 3 - (ee + he + s);
                            X[Ot] = Rt[g];
                            const l = (ht * 4 + Ot) * 3;
                            q[l] = Me + kt[0] * Pt + vt[0] * Ft - f, q[l + 1] = pe + kt[1] * Pt + vt[1] * Ft, q[l + 2] = st + kt[2] * Pt + vt[2] * Ft - f, H[l] = J[0], H[l + 1] = J[1], H[l + 2] = J[2];
                            const h = Q * (.55 + .45 * X[Ot]);
                            j[l] = $[0] * h, j[l + 1] = $[1] * h, j[l + 2] = $[2] * h, it[ht * 4 + Ot] = X[Ot], gt[ht * 4 + Ot] = E[W]
                        }
                        const bt = ht * 4;
                        X[0] + X[3] >= X[1] + X[2] ? pt.set([bt, bt + 1, bt + 3, bt, bt + 3, bt + 2], ht * 6) : pt.set([bt, bt + 1, bt + 2, bt + 1, bt + 3, bt + 2], ht * 6), ht++
                    }
                }
        return {
            positions: q,
            normals: H,
            colours: j,
            ao: it,
            glow: gt,
            index: pt
        }
    }
    const go = t => {
            const c = parseInt(t.slice(1), 16),
                M = i => {
                    const r = i / 255;
                    return r <= .04045 ? r / 12.92 : Math.pow((r + .055) / 1.055, 2.4)
                };
            return [M(c >> 16), M(c >> 8 & 255), M(c & 255)]
        },
        en = [
            ["Air", "#000000"],
            ["Grass", "#6aa644"],
            ["GrassDry", "#93a851"],
            ["GrassDeep", "#3f7a2e"],
            ["Litter", "#4a4a2a"],
            ["Earth", "#4b3a2b"],
            ["EarthDeep", "#33261c"],
            ["Clay", "#8a5a3c"],
            ["Yard", "#b89468"],
            ["Path", "#c8aa7c"],
            ["Tilled", "#6b4a32"],
            ["TilledDark", "#553a28"],
            ["Mud", "#6a5a44"],
            ["Sand", "#cdbb8a"],
            ["Rock", "#8a8a84"],
            ["Water", "#3f8fa8", .25],
            ["WaterDeep", "#2c6f8c", .18],
            ["Paddy", "#6fa8a0", .2],
            ["Trunk", "#4a3524"],
            ["TrunkPale", "#8a7a62"],
            ["Leaf0", "#2f6a26"],
            ["Leaf1", "#3b7d2c"],
            ["Leaf2", "#255a22"],
            ["Leaf3", "#4a8a34"],
            ["LeafTop", "#6aa944"],
            ["Frond", "#5a9a3a"],
            ["Banana", "#8fc24a"],
            ["Cacao", "#3a6a30"],
            ["Pod", "#b0522a"],
            ["Citrus", "#3f8a3a"],
            ["Orange", "#f0a030"],
            ["Mango", "#2f7a3a"],
            ["Papaya", "#e0c040"],
            ["Manioc", "#5f9a48"],
            ["Maize", "#a8b850"],
            ["Tassel", "#e0c868"],
            ["Rice", "#a6d85a"],
            ["Taro", "#3f9a6a"],
            ["Beans", "#7ab85a"],
            ["Pineapple", "#8aa878"],
            ["Cane", "#b8d070"],
            ["Veg", "#58b858"],
            ["VegRed", "#c84a3a"],
            ["Fallow", "#a8a060"],
            ["Thatch", "#c8a860"],
            ["ThatchDark", "#a08040"],
            ["Palm", "#8a8a4a"],
            ["Tin", "#b8c0c4"],
            ["TinRust", "#a8785a"],
            ["Cloth", "#2f4a3a"],
            ["Plank", "#9a6a40"],
            ["PlankDark", "#6a4628"],
            ["Bamboo", "#c8b870"],
            ["Wattle", "#a88858"],
            ["Daub", "#c89a6a"],
            ["Post", "#5a3c24"],
            ["Floor", "#b08858"],
            ["Dark", "#241a14"],
            ["Shutter", "#3a7a8a"],
            ["Solar", "#1c2c5a"],
            ["Lantern", "#ffd070", 1],
            ["Fire", "#ff8a30", 1],
            ["White", "#f0ece0"],
            ["Red", "#c8443a"],
            ["Blue", "#4a78c0"],
            ["Rope", "#d8c8a0"],
            ["Hen", "#e8dcc0"],
            ["Pig", "#d8a090"],
            ["Goat", "#b8a890"],
            ["Cow", "#6a4a36"],
            ["Stone", "#9a948a"],
            ["Window", "#4a3420", .8],
            ["Bulb", "#ffe2a0", 1]
        ],
        n = Object.fromEntries(en.map(([t], c) => [t, c])),
        po = en.map(([, t]) => go(t)),
        mo = en.map(([, , t]) => t ?? 0),
        Ht = (t, c, M) => {
            let i = Math.imul(t, 374761393) + Math.imul(c, 668265263) + Math.imul(M, 2147483647) | 0;
            return i = Math.imul(i ^ i >>> 13, 1274126177), i ^= i >>> 16, (i >>> 0) / 4294967296
        },
        ko = (t, c, M) => {
            const i = Math.floor(t),
                r = Math.floor(c),
                w = t - i,
                u = c - r,
                d = w * w * (3 - 2 * w),
                b = u * u * (3 - 2 * u);
            return (Ht(i, r, M) * (1 - d) + Ht(i + 1, r, M) * d) * (1 - b) + (Ht(i, r + 1, M) * (1 - d) + Ht(i + 1, r + 1, M) * d) * b
        },
        wo = {
            manioc: n.Manioc,
            maize: n.Maize,
            rice: n.Rice,
            taro: n.Taro,
            beans: n.Beans,
            yam: n.Beans,
            pineapple: n.Pineapple,
            sugarcane: n.Cane,
            vegetables: n.Veg,
            pasture: n.Grass,
            fallow: n.Fallow
        };

    function Mo(t) {
        const c = performance.now(),
            {
                seed: M
            } = t,
            i = t.size ?? 136,
            r = t.voxel ?? .5,
            w = lo(M, i, t.ground),
            u = co(M, w, {
                character: t.character,
                angleStep: Math.PI / 2
            }),
            d = Math.round(i / r),
            b = 1 / r,
            z = new Float32Array(d * d),
            B = new Uint8Array(d * d),
            E = new Float32Array(d * d);
        let G = 1 / 0,
            lt = -1 / 0;
        for (let s = 0; s < d; s++)
            for (let g = 0; g < d; g++) {
                const l = (g + .5) * r,
                    h = (s + .5) * r,
                    y = s * d + g;
                z[y] = w.height(l, h), w.water(l, h) && (B[y] = 1, E[y] = w.surface ? w.surface(l, h) : z[y]), G = Math.min(G, z[y]), lt = Math.max(lt, z[y])
            }
        const tt = (s, g) => {
            let l = 1 / 0,
                h = -1 / 0,
                y = 1 / 0,
                R = -1 / 0;
            for (const [I, S] of s) l = Math.min(l, I), h = Math.max(h, I), y = Math.min(y, S), R = Math.max(R, S);
            const N = Math.max(0, Math.floor(l * b)),
                F = Math.min(d - 1, Math.ceil(h * b)),
                m = Math.max(0, Math.floor(y * b)),
                x = Math.min(d - 1, Math.ceil(R * b));
            for (let I = m; I <= x; I++)
                for (let S = N; S <= F; S++) pn((S + .5) * r, (I + .5) * r, s) && g(S, I, I * d + S)
        };
        for (const s of u.levels) tt(s.outline, (g, l, h) => {
            B[h] || (z[h] = s.height)
        });
        const Z = G - 5,
            q = s => Math.max(1, Math.round((s - Z) * b));
        let H = 46;
        for (const s of u.buildings) H = Math.max(H, s.floor - G + s.wall + s.roof.rise + 3);
        const j = Math.min(280, Math.ceil((lt - Z + Math.min(H, 48)) * b) + 4),
            it = new Uint8Array(d * d * j),
            gt = (s, g, l) => (g * d + l) * d + s,
            pt = (s, g, l) => s >= 0 && l >= 0 && g >= 0 && s < d && l < d && g < j,
            f = (s, g, l, h) => {
                pt(s, g, l) && (it[gt(s, g, l)] = h)
            },
            Rt = (s, g, l, h) => {
                pt(s, g, l) && !it[gt(s, g, l)] && (it[gt(s, g, l)] = h)
            },
            ht = new Int16Array(d * d),
            X = (s, g) => s < 0 || g < 0 || s >= d || g >= d ? 0 : ht[g * d + s],
            ot = {
                forest: 0,
                clear: 1,
                yard: 2,
                path: 3,
                field: 4,
                grove: 5,
                pond: 6
            },
            at = new Uint8Array(d * d),
            D = new Int16Array(d * d).fill(-1);
        tt(u.clearing.outline, (s, g, l) => at[l] = ot.clear), u.yard.length && tt(u.yard, (s, g, l) => at[l] = ot.yard), u.orchards.forEach(s => tt(s.outline, (g, l, h) => at[h] = ot.grove)), u.fields.forEach((s, g) => tt(s.outline, (l, h, y) => {
            at[y] = ot.field, D[y] = g
        }));
        for (const s of u.ponds) s.kind === "pond" && tt(s.outline, (g, l, h) => at[h] = ot.pond);
        const W = (s, g, l) => {
            for (let h = 0; h + 1 < s.length; h++) {
                const [y, R] = s[h], [N, F] = s[h + 1], m = Math.max(0, Math.floor((Math.min(y, N) - g) * b)), x = Math.min(d - 1, Math.ceil((Math.max(y, N) + g) * b)), I = Math.max(0, Math.floor((Math.min(R, F) - g) * b)), S = Math.min(d - 1, Math.ceil((Math.max(R, F) + g) * b)), rt = N - y, V = F - R, ft = rt * rt + V * V || 1;
                for (let et = I; et <= S; et++)
                    for (let K = m; K <= x; K++) {
                        const dt = (K + .5) * r - y,
                            Jt = (et + .5) * r - R,
                            Yt = Math.max(0, Math.min(1, (dt * rt + Jt * V) / ft));
                        Math.hypot(dt - rt * Yt, Jt - V * Yt) <= g && l(K, et, et * d + K)
                    }
            }
        };
        for (const s of u.paths) s.height > 0 || W(s.line, Math.max(.5, s.width / 2), (g, l, h) => {
            B[h] || (at[h] = ot.path)
        });
        for (let s = 0; s < d; s++)
            for (let g = 0; g < d; g++) {
                const l = s * d + g,
                    h = q(z[l]),
                    y = Ht(g, s, M),
                    R = ko(g / 14, s / 14, M + 3);
                let N;
                if (B[l]) N = y < .5 ? n.Sand : n.Mud;
                else {
                    const m = (g + .5) * r,
                        x = (s + .5) * r,
                        I = w.canopy ? w.canopy(m, x) : 1;
                    switch (at[l]) {
                        case ot.yard:
                            N = y < .12 ? n.Path : n.Yard;
                            break;
                        case ot.path:
                            N = y < .2 ? n.Yard : n.Path;
                            break;
                        case ot.field:
                            N = y < .3 ? n.TilledDark : n.Tilled;
                            break;
                        case ot.grove:
                            N = y < .25 ? n.GrassDeep : n.Grass;
                            break;
                        case ot.clear:
                            N = R > .62 ? n.GrassDry : y < .18 ? n.GrassDeep : n.Grass;
                            break;
                        case ot.pond:
                            N = n.Mud;
                            break;
                        default:
                            N = y < .45 ? n.Litter : n.GrassDeep
                    }
                    I < .6 && at[l] !== ot.path && (N = y < .5 ? n.Mud : n.Sand)
                }
                for (let m = 0; m <= h; m++) {
                    const x = h - m;
                    it[gt(g, m, s)] = x === 0 ? N : x < 3 ? n.Earth : m > 6 ? x < 6 && y < .5 ? n.Clay : n.Earth : m > 3 ? y < .04 ? n.Stone : n.Clay : n.EarthDeep
                }
                let F = h;
                if (B[l]) {
                    const m = q(E[l]);
                    for (let x = h + 1; x <= m; x++) it[gt(g, x, s)] = m - x > 2 ? n.WaterDeep : n.Water;
                    F = Math.max(h, m)
                } else at[l] === ot.pond && (it[gt(g, h, s)] = n.Water);
                ht[l] = F
            }
        u.fields.forEach((s, g) => {
            const l = Je[s.crop],
                h = wo[s.crop],
                y = Math.cos(s.rows.angle),
                R = Math.sin(s.rows.angle),
                N = Math.max(2, Math.round(Math.max(l.rows, .9) * b)),
                F = Math.max(1, Math.round(l.height * b));
            tt(s.outline, (m, x, I) => {
                if (D[I] !== g || B[I]) return;
                const S = ht[I],
                    rt = Math.round(-m * R + x * y),
                    V = Math.round(m * y + x * R),
                    ft = (rt % N + N) % N === 0,
                    et = Ht(m, x, M + 9);
                switch (l.habit) {
                    case "paddy":
                        f(m, S, x, n.Paddy), ft && V % 2 === 0 && f(m, S + 1, x, h);
                        break;
                    case "stalk":
                        if (ft && et < .8)
                            for (let K = 1; K <= F; K++) f(m, S + K, x, K === F && et < .5 ? n.Tassel : h);
                        break;
                    case "shrub":
                        if (ft && V % 2 === 0) {
                            for (let K = 1; K < F; K++) f(m, S + K, x, K < F - 1 ? n.Post : h);
                            for (const [K, dt] of [
                                    [1, 0],
                                    [-1, 0],
                                    [0, 1],
                                    [0, -1]
                                ]) Rt(m + K, S + F - 1, x + dt, h);
                            f(m, S + F, x, h)
                        }
                        break;
                    case "mound":
                        ft && V % 3 === 0 && (f(m, S + 1, x, n.Tilled), f(m, S + 2, x, h));
                        break;
                    case "low":
                        ft && et < .85 && f(m, S + 1, x, h);
                        break;
                    case "bed":
                        (rt % 4 + 4) % 4 < 3 && et < .8 && f(m, S + 1, x, et < .12 ? n.VegRed : h);
                        break;
                    default:
                        if (it[gt(m, S, x)] = s.crop === "pasture" ? et < .3 ? n.GrassDry : n.Grass : et < .5 ? n.Fallow : n.GrassDry, s.crop === "fallow" && et < .22 && f(m, S + 1, x, et < .07 ? n.Leaf3 : n.Fallow), s.crop === "sugarcane" && ft)
                            for (let K = 1; K <= F; K++) f(m, S + K, x, h)
                }
                if (s.crop === "sugarcane" && ft && et < .9)
                    for (let K = 1; K <= F; K++) f(m, S + K, x, h)
            })
        });
        let Q = 0;
        const $ = [n.Leaf0, n.Leaf1, n.Leaf2, n.Leaf3],
            J = (s, g, l, h, y, R, N, F) => {
                const m = Math.ceil(h),
                    x = Math.ceil(y);
                for (let I = -x; I <= x; I++)
                    for (let S = -m; S <= m; S++)
                        for (let rt = -m; rt <= m; rt++) {
                            const V = (rt * rt + S * S) / (h * h) + I * I / (y * y);
                            V > 1 || V > .72 && Ht(s + rt, g + I + F, l + S) < .35 || Rt(Math.round(s + rt), Math.round(g + I), Math.round(l + S), I > x * .35 && Ht(s + rt, l + S, F) < .5 ? N : R)
                        }
            },
            kt = (s, g) => {
                const l = Math.round(s.at[0] * b),
                    h = Math.round(s.at[1] * b);
                if (l < 0 || h < 0 || l >= d || h >= d || B[h * d + l]) return;
                const y = ht[h * d + l],
                    R = Math.max(2, Math.round(s.height * b)),
                    N = Math.max(1, s.crown * b),
                    F = $[Math.floor(Ht(l, h, g) * 4)];
                switch (Q++, s.kind) {
                    case "forest":
                    case "emergent":
                    case "shade":
                    case "mango":
                    case "breadfruit": {
                        const m = s.kind === "emergent" ? 2 : 1,
                            x = Math.round(R * (s.kind === "shade" || s.kind === "mango" ? .45 : .62));
                        for (let V = 1; V <= x + 2; V++)
                            for (let ft = 0; ft < m; ft++)
                                for (let et = 0; et < m; et++) f(l + ft, y + V, h + et, n.Trunk);
                        if (s.kind === "emergent")
                            for (const [V, ft] of [
                                    [-1, 0],
                                    [2, 0],
                                    [0, -1],
                                    [0, 2],
                                    [-1, 1],
                                    [2, 1]
                                ])
                                for (let et = 1; et <= 3; et++) Rt(l + V, y + et, h + ft, n.Trunk);
                        const I = s.kind === "mango" ? n.Mango : F,
                            S = y + x + (R - x) * .5,
                            rt = Math.max(2, (R - x) * .55);
                        J(l, S, h, N, rt, I, n.LeafTop, g);
                        for (let V = 0; V < 3; V++) {
                            const ft = Ht(l, h, g + V) * Math.PI * 2,
                                et = N * .55;
                            J(l + Math.cos(ft) * et, S + (Ht(h, l, g + V) - .4) * rt * .7, h + Math.sin(ft) * et, N * .62, rt * .6, $[(V + Math.floor(Ht(l, h, g) * 4)) % 4], n.LeafTop, g + V)
                        }
                        break
                    }
                    case "palm":
                    case "coconut": {
                        for (let x = 1; x <= R; x++) f(l, y + x, h, n.TrunkPale);
                        const m = Math.max(2, Math.round(N));
                        for (const [x, I] of [
                                [1, 0],
                                [-1, 0],
                                [0, 1],
                                [0, -1],
                                [1, 1],
                                [-1, -1],
                                [1, -1],
                                [-1, 1]
                            ])
                            for (let S = 1; S <= m; S++) {
                                const rt = S > m * .6 ? S - Math.floor(m * .6) : 0;
                                f(l + x * S, y + R + (S < 2 ? 1 : 0) - rt, h + I * S, n.Frond)
                            }
                        f(l, y + R + 1, h, n.Frond), s.kind === "coconut" && f(l + 1, y + R - 1, h, n.Trunk);
                        break
                    }
                    case "banana": {
                        for (let m = 1; m <= R - 1; m++) f(l, y + m, h, n.Frond);
                        for (const [m, x] of [
                                [1, 0],
                                [-1, 0],
                                [0, 1],
                                [0, -1]
                            ]) f(l + m, y + R, h + x, n.Banana), f(l + m * 2, y + R, h + x * 2, n.Banana), f(l + m * 3, y + R - 1, h + x * 3, n.Banana);
                        f(l, y + R + 1, h, n.Banana);
                        break
                    }
                    case "papaya": {
                        for (let m = 1; m <= R; m++) f(l, y + m, h, n.TrunkPale);
                        for (const [m, x] of [
                                [1, 0],
                                [-1, 0],
                                [0, 1],
                                [0, -1]
                            ]) f(l + m, y + R + 1, h + x, n.Frond), f(l + m * 2, y + R, h + x * 2, n.Frond);
                        f(l, y + R + 1, h, n.Frond), f(l + 1, y + R - 1, h, n.Papaya), f(l, y + R - 1, h + 1, n.Papaya);
                        break
                    }
                    case "cacao":
                    case "citrus": {
                        const m = Math.max(2, Math.round(R * .4));
                        for (let rt = 1; rt <= m; rt++) f(l, y + rt, h, n.Trunk);
                        const x = s.kind === "cacao" ? n.Cacao : n.Citrus,
                            I = s.kind === "cacao" ? n.Pod : n.Orange,
                            S = Math.max(2, Math.round(N));
                        for (let rt = -S; rt <= S; rt++)
                            for (let V = -S; V <= S; V++)
                                for (let ft = 0; ft <= R - m; ft++) {
                                    if ((V * V + rt * rt) / (S * S) + (ft - (R - m) / 2) ** 2 / ((R - m) / 2 + .5) ** 2 > 1) continue;
                                    const K = Ht(l + V, y + ft, h + rt + g);
                                    Rt(l + V, y + m + ft, h + rt, K < .09 ? I : x)
                                }
                        break
                    }
                    case "sapling": {
                        for (let m = 1; m <= R; m++) f(l, y + m, h, m < R - 1 ? n.Trunk : n.Leaf3);
                        Rt(l + 1, y + R - 1, h, n.Leaf3), Rt(l, y + R - 1, h + 1, n.Leaf3);
                        break
                    }
                    case "stump":
                        f(l, y + 1, h, n.Trunk), R > 1 && f(l, y + 2, h, n.Trunk);
                        break
                }
            },
            vt = 6.5,
            $t = Math.ceil(i / vt);
        for (let s = 0; s < $t; s++)
            for (let g = 0; g < $t; g++) {
                const l = (g + .15 + Ht(g, s, M + 21) * .7) * vt,
                    h = (s + .15 + Ht(s, g, M + 22) * .7) * vt,
                    y = Math.floor(l * b),
                    R = Math.floor(h * b);
                if (y < 0 || R < 0 || y >= d || R >= d) continue;
                const N = R * d + y;
                if (at[N] !== ot.forest || B[N]) continue;
                const F = w.canopy ? w.canopy(l, h) : 1,
                    m = Ht(g, s, M + 23);
                if (m > F) continue;
                const x = Ht(g, s, M + 24),
                    I = Math.min(l, h, i - l, i - h),
                    S = Math.min(m < .07 ? 6.5 + x * 2 : m < .17 ? 2 : 3.4 + x * 2.2, I - .5);
                S < 1.5 || kt({
                    kind: m < .07 ? "emergent" : m < .17 ? "palm" : "forest",
                    at: [l, h],
                    height: m < .07 ? 22 + x * 6 : m < .17 ? 8 + x * 5 : 12 + x * 8,
                    crown: S
                }, g * 131 + s)
            }
        const Ut = [],
            St = [],
            Me = {
                plank: n.Plank,
                bamboo: n.Bamboo,
                wattle: n.Wattle,
                clay: n.Daub,
                open: n.Post,
                rail: n.Post
            },
            pe = {
                thatch: [n.Thatch, n.ThatchDark],
                palm: [n.Palm, n.ThatchDark],
                tin: [n.Tin, n.TinRust],
                cloth: [n.Cloth, n.Cloth],
                plank: [n.Plank, n.PlankDark]
            },
            st = s => {
                const g = (Math.round(s.angle / (Math.PI / 2)) % 4 + 4) % 4,
                    l = [
                        [1, 0],
                        [0, 1],
                        [-1, 0],
                        [0, -1]
                    ][g],
                    h = [-l[1], l[0]],
                    y = Math.max(2, Math.round(s.width * b)),
                    R = Math.max(2, Math.round(s.depth * b)),
                    N = Math.round(s.at[0] * b),
                    F = Math.round(s.at[1] * b),
                    m = -Math.floor(y / 2),
                    x = -Math.floor(R / 2),
                    I = (C, v) => [N + (m + C) * h[0] + (x + v) * l[0], F + (m + C) * h[1] + (x + v) * l[1]],
                    S = F * d + N,
                    rt = N >= 0 && F >= 0 && N < d && F < d ? ht[S] : 0,
                    V = s.base.kind === "raft" ? rt + 1 : q(s.floor),
                    ft = Math.max(1, Math.round(s.wall * b)),
                    et = V + ft,
                    K = Math.round(s.roof.rise * b),
                    dt = Math.round(s.roof.overhang * b),
                    Jt = s.plan !== "rect",
                    Yt = (C, v, P = 0) => {
                        if (!Jt) return C >= -P && v >= -P && C < y + P && v < R + P;
                        const O = (C + .5 - y / 2) / (y / 2 + P),
                            Y = (v + .5 - R / 2) / (R / 2 + P);
                        return O * O + Y * Y <= 1
                    },
                    se = Me[s.walls],
                    [Te, De] = pe[s.roof.cover],
                    Bt = Math.round(s.veranda.depth * b),
                    Xt = {
                        x0: s.veranda.wrap ? Bt : 0,
                        x1: y - (s.veranda.wrap ? Bt : 0),
                        d0: s.veranda.wrap ? Bt : 0,
                        d1: R - Bt
                    };
                if (s.kind === "kiln") {
                    for (let P = -1; P <= R; P++)
                        for (let O = -1; O <= y; O++) {
                            if (!Yt(O, P)) continue;
                            const [Y, ct] = I(O, P), wt = X(Y, ct), yt = (O + .5 - y / 2) / (y / 2), Ct = (P + .5 - R / 2) / (R / 2), ne = Math.round(ft + K * Math.sqrt(Math.max(0, 1 - yt * yt - Ct * Ct)));
                            for (let oe = wt + 1; oe <= wt + ne; oe++) f(Y, oe, ct, n.Daub)
                        }
                    const [C, v] = I(Math.floor(y / 2), R - 1);
                    f(C, X(C, v) + 1, v, n.Fire), Ut.push(C, X(C, v) + 1, v), St.push(N, X(N, F) + ft + K + 1, F);
                    return
                }
                const me = (C, v, P, O = n.Post) => {
                    const [Y, ct] = I(C, v);
                    for (let wt = X(Y, ct) + 1; wt <= P; wt++) f(Y, wt, ct, O)
                };
                if (s.base.kind === "stilts" || s.base.kind === "tree") {
                    const C = s.kind === "lookout";
                    for (let v = 0; v < R; v++)
                        for (let P = 0; P < y; P++) {
                            if (!Yt(P, v)) continue;
                            const O = !Yt(P - 1, v) || !Yt(P + 1, v) || !Yt(P, v - 1) || !Yt(P, v + 1),
                                Y = (P === 0 || P === y - 1) && (v === 0 || v === R - 1),
                                ct = (P % 5 === 0 || P === y - 1) && (v % 5 === 0 || v === R - 1);
                            if (s.base.kind === "tree" ? O && ct && Ht(P, v, M) < .5 : Jt ? O && (P + v) % 4 === 0 : C ? Y : O && ct) {
                                if (s.base.kind === "tree") {
                                    const [wt, yt] = I(P, v);
                                    for (let Ct = 1; Ct <= 3; Ct++) Rt(wt, V - Ct, yt, n.Post)
                                } else me(P, v, V - 1);
                                if (s.features.includes("ratGuards")) {
                                    const [wt, yt] = I(P, v);
                                    for (const [Ct, ne] of [
                                            [1, 0],
                                            [-1, 0],
                                            [0, 1],
                                            [0, -1]
                                        ]) f(wt + Ct, V - 2, yt + ne, n.Stone)
                                }
                            }
                        }
                    if (C) {
                        const [v, P] = I(0, 0), O = X(v, P);
                        for (let wt = O + 4; wt < V; wt += 8)
                            for (let yt = 0; yt < y; yt++) {
                                const [Ct, ne] = I(yt, 0), [oe, Le] = I(yt, R - 1), [be, fe] = I(0, yt), [Zt, on] = I(y - 1, yt);
                                f(Ct, wt, ne, n.Post), f(oe, wt, Le, n.Post), f(be, wt, fe, n.Post), f(Zt, wt, on, n.Post)
                            }
                        const [Y, ct] = I(Math.floor(y / 2), Math.floor(R / 2));
                        for (let wt = X(Y, ct) + 1; wt < V; wt++) f(Y, wt, ct, n.PlankDark)
                    }
                }
                const ke = s.base.kind === "raft";
                for (let C = ke ? -1 : 0; C < R + (ke ? 1 : 0); C++)
                    for (let v = ke ? -1 : 0; v < y + (ke ? 1 : 0); v++) {
                        if (!ke && !Yt(v, C)) continue;
                        const [P, O] = I(v, C);
                        if (s.base.kind === "ground")
                            for (let Y = X(P, O) + 1; Y <= V; Y++) f(P, Y, O, n.Yard);
                        else f(P, V, O, ke ? v % 2 ? n.Trunk : n.TrunkPale : n.Floor)
                    }
                const Gt = (C, v) => Jt ? Yt(C, v, -Bt) : C >= Xt.x0 && C < Xt.x1 && v >= Xt.d0 && v < Xt.d1,
                    Mt = Math.round(Xt.x0 + (Xt.x1 - Xt.x0) * (.5 + s.door)) - 1;
                for (let C = 0; C < R; C++)
                    for (let v = 0; v < y; v++) {
                        if (!Gt(v, C) || !(!Gt(v - 1, C) || !Gt(v + 1, C) || !Gt(v, C - 1) || !Gt(v, C + 1))) continue;
                        const [O, Y] = I(v, C), ct = !Gt(v, C + 1), wt = (!Gt(v - 1, C) || !Gt(v + 1, C)) && (!Gt(v, C - 1) || !Gt(v, C + 1));
                        for (let yt = 1; yt <= ft; yt++) {
                            let Ct = se;
                            if (s.walls === "open") {
                                if (!(wt || (Jt ? (v + C) % 5 === 0 : (v + C) % 6 === 0 && !ct))) continue
                            } else if (s.walls === "rail") {
                                if (yt > 2 && !wt || yt === 1 && !wt && (v + C) % 2) continue
                            } else {
                                const ne = ct && (v === Mt || v === Mt + 1) && yt <= Math.min(4, ft - 1),
                                    oe = !wt && yt >= 3 && yt <= 4 && ft >= 4 && (v + C * 3) % 6 === 2 && !ne;
                                ne ? Ct = n.Dark : oe ? Ct = s.role === "home" ? n.Window : s.features.includes("shutters") ? n.Shutter : n.Dark : s.features.includes("slit") && ct && yt === ft - 1 ? Ct = n.Dark : s.walls === "wattle" && Ht(O, yt, Y) < .25 ? Ct = n.Daub : s.walls === "plank" && yt % 3 === 0 && (Ct = n.PlankDark)
                            }
                            f(O, V + yt, Y, Ct)
                        }
                        s.lantern && ct && v === Mt + 2 && (f(O, V + 3, Y, n.Lantern), Ut.push(O + l[0], V + 3, Y + l[1]))
                    }
                if (Bt > 0 && !Jt) {
                    for (let C = 0; C < y; C += Math.max(3, Math.round((y - 1) / Math.max(1, Math.round(y / 6))))) me(C, R - 1, et, n.Post), s.veranda.wrap && me(C, 0, et, n.Post);
                    me(y - 1, R - 1, et, n.Post), s.veranda.wrap && me(y - 1, 0, et, n.Post)
                }
                if (s.roof.form !== "none") {
                    const C = s.features.includes("slidingRoof") ? Math.round(y * .4) : 0;
                    for (let v = -dt; v < R + dt; v++)
                        for (let P = -dt; P < y + dt; P++) {
                            if (Jt && !Yt(P, v, dt)) continue;
                            const O = Math.abs(P + .5 - y / 2) / (y / 2 + dt),
                                Y = Math.abs(v + .5 - R / 2) / (R / 2 + dt);
                            let ct;
                            switch (s.roof.form) {
                                case "gable":
                                    ct = 1 - Y;
                                    break;
                                case "hip":
                                    ct = Math.min(1 - Y, (1 - O) * (y / 2 + dt) / (R / 2 + dt));
                                    break;
                                case "shed":
                                    ct = (v + dt + .5) / (R + dt * 2);
                                    break;
                                case "cone":
                                    ct = 1 - Math.sqrt(O * O + Y * Y);
                                    break;
                                default:
                                    ct = 0
                            }
                            const wt = Math.max(0, Math.round(K * Math.min(1, ct))),
                                [yt, Ct] = I(P + C, v),
                                ne = P === -dt || P === y + dt - 1 || v === -dt || v === R + dt - 1,
                                Le = s.roof.form !== "flat" && wt >= K - 0 || ne && s.roof.form !== "flat" || Ht(yt, Ct, M + 5) < .25 ? De : Te;
                            for (let be = Math.max(1, wt - 1); be <= wt + 1; be++) f(yt, et + be, Ct, Le);
                            if (s.walls !== "open" && s.walls !== "rail" && Gt(P, v) && (!Gt(P - 1, v) || !Gt(P + 1, v) || !Gt(P, v - 1) || !Gt(P, v + 1)))
                                for (let fe = 1; fe < wt; fe++) Rt(yt, et + fe, Ct, se)
                        }
                    if (C)
                        for (let v = y; v < y + C; v++)
                            for (const P of [0, R - 1]) {
                                const [O, Y] = I(v, P);
                                if (f(O, et, Y, n.PlankDark), v === y + C - 1)
                                    for (let ct = X(O, Y) + 1; ct < et; ct++) f(O, ct, Y, n.Post)
                            }
                }
                const [ye, We] = I(Mt, R), re = V - X(ye, We);
                if (re > 1 && s.kind !== "lookout" && s.base.kind !== "raft")
                    if (s.features.includes("steps") || re <= 3)
                        for (let C = 0; C < re; C++)
                            for (const v of [0, 1]) {
                                const [P, O] = I(Mt + v, R + C);
                                for (let Y = X(P, O) + 1; Y <= V - C - 1; Y++) f(P, Y, O, n.PlankDark)
                            } else
                                for (let C = X(ye, We) + 1; C <= V; C++) f(ye, C, We, n.PlankDark);
                for (const C of s.features)
                    if (C === "solarPanel")
                        for (let v = 0; v < 4; v++)
                            for (let P = 0; P < 3; P++) {
                                const [O, Y] = I(1 + v, Math.floor(R / 2) + 1 + P);
                                let ct = j - 1;
                                for (; ct > V && !it[gt(Math.max(0, Math.min(d - 1, O)), ct, Math.max(0, Math.min(d - 1, Y)))];) ct--;
                                f(O, ct + 1, Y, n.Solar)
                            } else if (C === "weatherMast") {
                                const [v, P] = I(-2, 0), O = X(v, P), Y = Math.round(9 * b);
                                for (let ct = O + 1; ct <= O + Y; ct++) f(v, ct, P, n.Tin);
                                f(v + 1, O + Y, P, n.White), f(v - 1, O + Y, P, n.White), f(v, O + Y, P + 1, n.Red), f(v, O + Y + 1, P, n.White)
                            } else if (C === "waterwheel")
                    for (let P = -4; P <= 4; P++)
                        for (let O = -4; O <= 4; O++) {
                            const Y = Math.hypot(P, O);
                            if (Y > 4 + .3) continue;
                            const ct = P === 0 || O === 0 || Math.abs(P) === Math.abs(O);
                            if (Y < 4 - .8 && !ct) continue;
                            const [wt, yt] = I(Math.floor(y / 2) + P, R + 1);
                            f(wt, V + 4 - 2 + O, yt, Y > 4 - .8 ? n.PlankDark : n.Post)
                        } else if (C === "seedlings")
                            for (let v = 1; v < R - 1; v++)
                                for (let P = 1; P < y - 1; P++) {
                                    if (P % 3 === 0 || v % 2) continue;
                                    const [O, Y] = I(P, v);
                                    f(O, V + 1, Y, Ht(O, Y, M) < .5 ? n.Leaf3 : n.Rice)
                                }
                s.smoke && St.push(N, et + K + 2, F)
            };
        u.buildings.forEach(st), u.trees.forEach((s, g) => kt(s, 7e3 + g)), u.orchards.forEach((s, g) => s.trees.forEach((l, h) => kt(l, 9e3 + g * 97 + h)));
        for (const s of u.paths)
            if (s.kind === "boardwalk") W(s.line, .6, (g, l, h) => {
                it[gt(g, ht[h] + 1, l)] === 0 && f(g, ht[h] + 1, l, n.Floor)
            });
            else if (s.kind === "ropeWalk") {
            const [g, l] = s.line, h = Math.ceil(Math.hypot(l[0] - g[0], l[1] - g[1]) * b), y = X(Math.round(g[0] * b), Math.round(g[1] * b));
            for (let R = 0; R <= h; R++) {
                const N = R / h,
                    F = Math.round((g[0] + (l[0] - g[0]) * N) * b),
                    m = Math.round((g[1] + (l[1] - g[1]) * N) * b),
                    x = y + Math.round(s.height * b - Math.sin(Math.PI * N) * 3);
                f(F, x, m, n.Rope), R % 3 === 0 && f(F, x + 2, m, n.Rope)
            }
        }
        for (const s of u.fences) {
            const g = s.closed ? [...s.line, s.line[0]] : s.line,
                l = Math.max(2, Math.round(s.height * b));
            W(g, .3, (h, y, R) => {
                if (B[R] || it[gt(h, ht[R] + 1, y)]) return;
                const N = ht[R],
                    F = Ht(h, y, 3) < .34;
                if (!(s.gate && Math.hypot(h * r - s.gate[0], y * r - s.gate[1]) < .9))
                    if (s.kind === "rail")
                        if (F)
                            for (let m = 1; m <= l; m++) f(h, N + m, y, n.Post);
                        else f(h, N + l, y, n.PlankDark);
                else
                    for (let m = 1; m <= l; m++) f(h, N + m, y, s.kind === "hedge" ? n.Leaf1 : n.Wattle)
            })
        }
        for (const s of u.ponds) {
            if (s.kind !== "well") continue;
            const g = Math.round(s.at[0] * b),
                l = Math.round(s.at[1] * b),
                h = X(g, l);
            for (let y = -1; y <= 1; y++)
                for (let R = -1; R <= 1; R++) f(g + y, h + 1, l + R, y || R ? n.Stone : n.WaterDeep), y && R && f(g + y, h + 2, l + R, n.Stone);
            for (let y = 2; y <= 5; y++) f(g - 1, h + y, l, n.Post), f(g + 1, h + y, l, n.Post);
            for (let y = -1; y <= 1; y++) f(g + y, h + 5, l, n.PlankDark)
        }
        const bt = s => {
            const g = Math.round(s.at[0] * b),
                l = Math.round(s.at[1] * b);
            if (g < 1 || l < 1 || g >= d - 1 || l >= d - 1) return;
            const h = X(g, l),
                y = Math.cos(s.angle),
                R = Math.sin(s.angle),
                N = Math.max(1, Math.round(s.size[0] * b)),
                F = m => {
                    for (let x = 0; x < N; x++) {
                        const I = x - (N - 1) / 2;
                        m(Math.round(g + y * I), Math.round(l + R * I), x)
                    }
                };
            switch (s.kind) {
                case "canoe":
                    F((m, x, I) => {
                        const S = X(m, x);
                        f(m, S + 1, x, I === 0 || I === N - 1 ? n.PlankDark : n.Plank), I > 0 && I < N - 1 && f(Math.round(m - R), S + 1, Math.round(x + y), n.PlankDark)
                    });
                    break;
                case "jetty":
                    F((m, x, I) => {
                        const S = Math.max(X(m, x), h);
                        for (const rt of [-1, 0, 1]) {
                            const V = Math.round(m - R * rt),
                                ft = Math.round(x + y * rt);
                            if (f(V, S + 1, ft, n.Floor), I % 4 === 0 && rt)
                                for (let et = X(V, ft) - 3; et <= S; et++) f(V, et, ft, n.Post)
                        }
                    });
                    break;
                case "woodpile":
                    F((m, x) => {
                        f(m, h + 1, x, n.Trunk), f(m, h + 2, x, n.TrunkPale)
                    });
                    break;
                case "washingLine":
                    F((m, x, I) => {
                        if (I === 0 || I === N - 1)
                            for (let S = 1; S <= 4; S++) f(m, h + S, x, n.Post);
                        else f(m, h + 4, x, n.Rope), I % 2 && f(m, h + 3, x, [n.White, n.Red, n.Blue, n.White][I % 4])
                    });
                    break;
                case "hearth":
                    for (const [m, x] of [
                            [1, 0],
                            [-1, 0],
                            [0, 1],
                            [0, -1]
                        ]) f(g + m, h + 1, l + x, n.Stone);
                    f(g, h + 1, l, n.Fire), Ut.push(g, h + 2, l), St.push(g, h + 2, l);
                    break;
                case "dryingRack":
                case "fishRack":
                    F((m, x, I) => {
                        if (I === 0 || I === N - 1)
                            for (let S = 1; S <= 3; S++) f(m, h + S, x, n.Post);
                        f(m, h + 3, x, n.PlankDark), I % 2 && f(m, h + 2, x, s.kind === "fishRack" ? n.TinRust : n.Tassel)
                    });
                    break;
                case "waterJar":
                case "mortar":
                    f(g, h + 1, l, n.Clay), f(g, h + 2, l, s.kind === "mortar" ? n.Post : n.Clay);
                    break;
                case "bench":
                    F((m, x) => f(m, h + 1, x, n.Plank));
                    break;
                case "hammock":
                    F((m, x, I) => {
                        if (I === 0 || I === N - 1)
                            for (let S = 1; S <= 3; S++) f(m, h + S, x, n.Post);
                        else f(m, h + 2, x, I % 2 ? n.Red : n.White)
                    });
                    break;
                case "fishTrap":
                    f(g, h + 1, l, n.Wattle), f(g + 1, h + 1, l, n.Wattle), f(g, h + 2, l, n.Post);
                    break;
                case "beehive":
                    f(g, h + 1, l, n.Post), f(g, h + 2, l, n.Bamboo), f(g, h + 3, l, n.Thatch);
                    break;
                case "scarecrow":
                    for (let m = 1; m <= 4; m++) f(g, h + m, l, n.Post);
                    f(g - 1, h + 3, l, n.Red), f(g + 1, h + 3, l, n.Red), f(g, h + 5, l, n.Thatch);
                    break;
                case "log":
                    F((m, x) => f(m, X(m, x) + 1, x, n.Trunk));
                    break;
                case "trough":
                    F((m, x) => f(m, h + 1, x, n.PlankDark));
                    break;
                case "compost":
                    for (const [m, x] of [
                            [0, 0],
                            [1, 0],
                            [0, 1],
                            [1, 1]
                        ]) f(g + m, h + 1, l + x, n.TilledDark);
                    f(g, h + 2, l, n.Fallow);
                    break;
                case "lantern":
                    for (let m = 1; m <= 3; m++) f(g, h + m, l, n.Post);
                    f(g, h + 4, l, n.Lantern), Ut.push(g, h + 4, l);
                    break;
                case "lightString":
                    F((m, x, I) => {
                        if (I === 0 || I === N - 1)
                            for (let S = 1; S <= 6; S++) f(m, h + S, x, n.Post);
                        else {
                            const S = Math.round(Math.sin(Math.PI * I / (N - 1)) * 2);
                            f(m, h + 6 - S, x, I % 2 ? n.Bulb : n.Rope)
                        }
                    }), Ut.push(g, h + 4, l);
                    break;
                case "rainTank":
                    for (const [m, x] of [
                            [0, 0],
                            [1, 0],
                            [0, 1],
                            [1, 1]
                        ])
                        for (let I = 1; I <= 4; I++) f(g + m, h + I, l + x, n.Tin);
                    break;
                case "seedTray":
                    F((m, x, I) => {
                        f(m, h + 1, x, n.PlankDark), I % 2 === 0 && f(m, h + 2, x, n.Rice)
                    });
                    break
            }
        };
        u.props.forEach(bt);
        for (const s of u.animals) {
            const g = Math.round(s.at[0] * b),
                l = Math.round(s.at[1] * b);
            if (g < 1 || l < 1 || g >= d - 1 || l >= d - 1) continue;
            const h = X(g, l);
            if (!it[gt(g, h + 1, l)]) switch (s.kind) {
                case "chicken":
                    f(g, h + 1, l, Ht(g, l, 1) < .5 ? n.Hen : n.TinRust);
                    break;
                case "duck":
                    f(g, h + 1, l, n.White);
                    break;
                case "dog":
                    f(g, h + 1, l, n.Goat), f(g + 1, h + 1, l, n.Goat);
                    break;
                case "pig":
                    f(g, h + 1, l, n.Pig), f(g + 1, h + 1, l, n.Pig);
                    break;
                case "goat":
                    f(g, h + 1, l, n.Goat), f(g, h + 2, l, n.Goat), f(g + 1, h + 1, l, n.Goat);
                    break;
                case "cow":
                    for (let y = 0; y < 3; y++) f(g + y, h + 1, l, n.Cow), f(g + y, h + 2, l, y === 1 ? n.White : n.Cow);
                    f(g + 3, h + 2, l, n.Cow);
                    break
            }
        }
        let Ot = 0;
        for (let s = j - 1; s > 0 && !Ot; s--) {
            const g = s * d * d;
            for (let l = 0; l < d * d; l += 7)
                if (it[g + l]) {
                    Ot = s;
                    break
                }
        }
        const Pt = new Float32Array(d * d);
        let Ft = 1 / 0,
            Qt = 0;
        for (let s = 0; s < d; s++)
            for (let g = 0; g < d; g++) {
                let l = Ot;
                for (; l > 0 && !it[gt(g, l, s)];) l--;
                Pt[s * d + g] = l + 1, Ft = Math.min(Ft, ht[s * d + g]), Qt = Math.max(Qt, ht[s * d + g])
            }
        const _t = uo(it, d, j, M, 0, 0, [0, d, 0, d], po, mo),
            ee = Math.round(u.house[0] * b),
            he = Math.round(u.house[1] * b);
        return {
            mesh: _t,
            plan: u,
            ground: w.kind,
            size: d,
            levels: j,
            voxel: r,
            lights: new Float32Array(Ut),
            smokes: new Float32Array(St),
            focus: [ee, X(ee, he), he],
            top: Ot,
            tops: Pt,
            groundLow: Ft,
            groundHigh: Qt,
            stats: {
                quads: _t.index.length / 6,
                trees: Q,
                ms: performance.now() - c
            }
        }
    }
    const yo = t => [t.mesh.positions.buffer, t.mesh.normals.buffer, t.mesh.colours.buffer, t.mesh.ao.buffer, t.mesh.glow.buffer, t.mesh.index.buffer, t.lights.buffer, t.smokes.buffer, t.tops.buffer],
        nn = self;
    nn.onmessage = ({
        data: t
    }) => {
        try {
            const c = Mo(t.options);
            nn.postMessage({
                id: t.id,
                diorama: c
            }, yo(c))
        } catch (c) {
            nn.postMessage({
                id: t.id,
                error: c instanceof Error ? c.message : String(c)
            })
        }
    }
})();