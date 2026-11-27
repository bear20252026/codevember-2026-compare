var Bs = Object.defineProperty;
var Gs = (Ft, gt, Qt) => gt in Ft ? Bs(Ft, gt, {
    enumerable: !0,
    configurable: !0,
    writable: !0,
    value: Qt
}) : Ft[gt] = Qt;
var U = (Ft, gt, Qt) => Gs(Ft, typeof gt != "symbol" ? gt + "" : gt, Qt);
(function() {
    "use strict";
    class Ft {
        constructor(e) {
            U(this, "state");
            this.state = e >>> 0
        }
        next() {
            let e = this.state += 1831565813;
            return e = Math.imul(e ^ e >>> 15, e | 1), e ^= e + Math.imul(e ^ e >>> 7, e | 61), ((e ^ e >>> 14) >>> 0) / 4294967296
        }
        range(e, n) {
            return e + (n - e) * this.next()
        }
        int(e, n) {
            return e + Math.floor(this.next() * (n - e + 1))
        }
        gaussian() {
            const e = 1 - this.next(),
                n = this.next();
            return Math.sqrt(-2 * Math.log(e)) * Math.cos(2 * Math.PI * n)
        }
        fork(e) {
            let n = this.state ^ 2654435769;
            for (let o = 0; o < e.length; o++) n = Math.imul(n ^ e.charCodeAt(o), 16777619);
            return new Ft(n >>> 0)
        }
    }
    const gt = 63.6,
        Qt = {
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

    function ut(t, e) {
        let n = 0;
        for (const [, a] of e) n += a;
        let o = t.next() * n;
        for (const [a, s] of e)
            if (o -= s, o <= 0) return a;
        return e[e.length - 1][0]
    }

    function yo(t) {
        const {
            stats: e
        } = t, n = e.wet > .004, o = n && e.water === "river";
        return [
            ["riverside", n ? o ? 3 : 2 : 0],
            ["stilt", n && e.low > .05 ? 1.2 + e.low * 6 : 0],
            ["terraces", Math.max(0, Math.min(5, (e.meanSlope - .075) * 45)) * (e.gentle > .9 ? .2 : 1)],
            ["forestGarden", 1.5],
            ["stripFarm", e.flat > .5 ? 1 + e.flat * 1.4 : e.flat * .5],
            ["compound", e.gentle > .35 ? 1.4 : .3],
            ["keepers", .9]
        ]
    }
    const ee = [
            ["thatch", 3],
            ["palm", 2]
        ],
        De = [
            ["bamboo", 2],
            ["wattle", 2],
            ["plank", 1.5]
        ];

    function nt(t, e, n) {
        return {
            kind: t,
            role: e,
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
            ...n
        }
    }
    const le = {
            house: {
                role: "home",
                title: "a thatched house",
                siting: "house",
                design: t => nt("house", "home", {
                    width: t.range(6.2, 8.6),
                    depth: t.range(4.4, 5.6),
                    wall: t.range(2.1, 2.5),
                    walls: ut(t, [...De, ["clay", 1]]),
                    roof: {
                        form: t.next() < .55 ? "hip" : "gable",
                        cover: ut(t, ee),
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
                design: t => nt("verandaHouse", "home", {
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
                design: t => nt("stiltHouse", "home", {
                    width: t.range(6, 8.6),
                    depth: t.range(4.5, 6),
                    base: {
                        kind: "stilts",
                        height: t.range(1.8, 3)
                    },
                    wall: t.range(2, 2.4),
                    walls: ut(t, [
                        ["plank", 3],
                        ["bamboo", 1.5]
                    ]),
                    roof: {
                        form: "gable",
                        cover: ut(t, [...ee, ["tin", 1]]),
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
                    const e = t.range(9, 14);
                    return nt("roundhouse", "home", {
                        plan: t.next() < .75 ? "round" : "oval",
                        width: e,
                        depth: e * t.range(.85, 1),
                        wall: t.range(1.5, 2),
                        walls: ut(t, [
                            ["wattle", 2],
                            ["clay", 1.5],
                            ["bamboo", 1]
                        ]),
                        roof: {
                            form: "cone",
                            cover: "thatch",
                            rise: e * t.range(.5, .62),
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
                design: t => nt("longhouse", "home", {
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
                    walls: ut(t, De),
                    roof: {
                        form: "gable",
                        cover: ut(t, ee),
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
                design: t => nt("raftHouse", "home", {
                    width: t.range(6, 7.6),
                    depth: t.range(4, 5),
                    base: {
                        kind: "raft",
                        height: .4
                    },
                    wall: t.range(1.9, 2.2),
                    walls: ut(t, [
                        ["plank", 2],
                        ["bamboo", 2]
                    ]),
                    roof: {
                        form: "gable",
                        cover: ut(t, [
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
                design: t => nt("treeHouse", "home", {
                    plan: t.next() < .5 ? "round" : "rect",
                    width: t.range(5.2, 6.6),
                    depth: t.range(4.8, 5.8),
                    base: {
                        kind: "tree",
                        height: t.range(4, 6.5)
                    },
                    wall: t.range(1.9, 2.2),
                    walls: ut(t, De),
                    roof: {
                        form: t.next() < .6 ? "cone" : "hip",
                        cover: ut(t, ee),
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
                design: t => nt("cookhouse", "work", {
                    width: t.range(3.4, 4.6),
                    depth: t.range(2.9, 3.6),
                    wall: 2,
                    walls: t.next() < .6 ? "open" : "wattle",
                    roof: {
                        form: "gable",
                        cover: ut(t, ee),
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
                design: t => nt("granary", "work", {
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
                design: t => nt("dryingPatio", "work", {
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
                design: t => nt("smokehouse", "work", {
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
                design: t => nt("pressShed", "work", {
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
                design: t => nt("boatShed", "work", {
                    width: t.range(3.2, 4),
                    depth: t.range(6, 8),
                    wall: 1.9,
                    walls: "open",
                    roof: {
                        form: "gable",
                        cover: ut(t, ee),
                        rise: t.range(1.4, 1.9),
                        overhang: .5
                    }
                })
            },
            mill: {
                role: "work",
                title: "a small mill with a waterwheel",
                siting: "bank",
                design: t => nt("mill", "work", {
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
                    const e = t.range(2.2, 3);
                    return nt("kiln", "work", {
                        plan: "round",
                        width: e,
                        depth: e,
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
                design: t => nt("store", "work", {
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
                design: t => nt("shelter", "work", {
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
                design: t => nt("coop", "work", {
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
                design: t => nt("latrine", "work", {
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
                design: t => nt("nursery", "care", {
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
                design: t => nt("seedStore", "care", {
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
                design: t => nt("lookout", "care", {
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
                    const e = t.range(3, 4.2);
                    return nt("canopyPlatform", "care", {
                        plan: "round",
                        width: e,
                        depth: e,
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
                design: t => nt("researchHut", "home", {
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
                design: t => nt("birdHide", "care", {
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
                    const e = t.range(1, 1.4);
                    return nt("shrine", "accent", {
                        width: e,
                        depth: e,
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
        Be = t => Math.sqrt(t.width * t.width + t.depth * t.depth) / 2,
        he = {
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
        Ge = {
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
        Yt = (t, e, n) => Math.min(n, Math.max(e, t)),
        $e = (t, e, n) => {
            const o = Yt((n - t) / (e - t), 0, 1);
            return o * o * (3 - 2 * o)
        };

    function kn(t, e, n) {
        let o = !1;
        for (let a = 0, s = n.length - 1; a < n.length; s = a++) {
            const [r, l] = n[a], [h, f] = n[s];
            l > e != f > e && t < (h - r) * (e - l) / (f - l) + r && (o = !o)
        }
        return o
    }

    function xo(t, e, [n, o], [a, s]) {
        const r = a - n,
            l = s - o,
            h = r * r + l * l,
            f = h > 0 ? Yt(((t - n) * r + (e - o) * l) / h, 0, 1) : 0,
            m = n + r * f - t,
            d = o + l * f - e;
        return Math.sqrt(m * m + d * d)
    }

    function Ue(t, e) {
        if (t.length < 3) return t.slice();
        const n = new Uint8Array(t.length);
        n[0] = n[t.length - 1] = 1;
        const o = [
            [0, t.length - 1]
        ];
        for (; o.length;) {
            const [a, s] = o.pop();
            let r = 0,
                l = -1;
            for (let h = a + 1; h < s; h++) {
                const f = xo(t[h][0], t[h][1], t[a], t[s]);
                f > r && (r = f, l = h)
            }
            l >= 0 && r > e && (n[l] = 1, o.push([a, l], [l, s]))
        }
        return t.filter((a, s) => n[s])
    }

    function bo(t, e) {
        if (t.length < 5) return t.slice();
        let n = 0,
            o = -1;
        for (let r = 1; r < t.length; r++) {
            const l = (t[r][0] - t[0][0]) ** 2 + (t[r][1] - t[0][1]) ** 2;
            l > o && (o = l, n = r)
        }
        const a = Ue(t.slice(0, n + 1), e),
            s = Ue([...t.slice(n), t[0]], e);
        return [...a.slice(0, -1), ...s.slice(0, -1)]
    }

    function yn([t, e], n, o, a) {
        const s = Math.cos(n),
            r = Math.sin(n),
            l = o / 2,
            h = a / 2;
        return [
            [t - s * l + r * h, e - r * l - s * h],
            [t + s * l + r * h, e + r * l - s * h],
            [t + s * l - r * h, e + r * l + s * h],
            [t - s * l - r * h, e - r * l + s * h]
        ]
    }

    function Et(t, e, n) {
        let o = Math.imul(t, 374761393) + Math.imul(e, 668265263) + n | 0;
        return o = Math.imul(o ^ o >>> 13, 1274126177), o ^= o >>> 16, (o >>> 0) / 4294967296
    }

    function xn(t, e, n) {
        const o = Math.floor(t),
            a = Math.floor(e),
            s = t - o,
            r = e - a,
            l = s * s * (3 - 2 * s),
            h = r * r * (3 - 2 * r),
            f = Et(o, a, n),
            m = Et(o + 1, a, n),
            d = Et(o, a + 1, n),
            c = Et(o + 1, a + 1, n);
        return (f * (1 - l) + m * l) * (1 - h) + (d * (1 - l) + c * l) * h
    }

    function vo(t, e, n, o) {
        const a = (y, v) => y >= 0 && v >= 0 && y < e && v < e && t[v * e + y] !== 0;
        let s = o;
        for (; a(n, s - 1);) s--;
        const r = [n, s],
            l = [];
        let h = 0,
            f = r[0],
            m = r[1];
        const d = [
                [0, 0],
                [-1, 0],
                [-1, -1],
                [0, -1]
            ],
            c = [
                [0, -1],
                [0, 0],
                [-1, 0],
                [-1, -1]
            ],
            k = [
                [1, 0],
                [0, 1],
                [-1, 0],
                [0, -1]
            ],
            w = e * e * 4 + 8;
        for (let y = 0; y < w; y++) {
            const v = a(f + d[h][0], m + d[h][1]),
                g = a(f + c[h][0], m + c[h][1]),
                M = v ? g ? (h + 3) % 4 : h : (h + 1) % 4;
            if (y > 0 && f === r[0] && m === r[1] && M === 0) break;
            (M !== h || y === 0) && l.push([f, m]), h = M, v && (f += k[h][0], m += k[h][1])
        }
        return l.filter((y, v) => {
            const g = l[(v + l.length - 1) % l.length],
                M = l[(v + 1) % l.length];
            return (y[0] - g[0]) * (M[1] - y[1]) !== (y[1] - g[1]) * (M[0] - y[0])
        })
    }
    const wt = {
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
        Io = ["fishRack", "lantern"],
        Ao = t => t === "hearth" ? wt.hearth : Io.includes(t) ? wt.bankProp : wt.prop;

    function So([t, e], n, o, a) {
        const s = Math.cos(n),
            r = Math.sin(n),
            l = [];
        for (const h of [-.5, 0, .5])
            for (const f of [-.5, 0, .5]) {
                const m = h * o,
                    d = f * a;
                l.push([t + m * s - d * r, e + m * r + d * s])
            }
        return l
    }
    const bn = ["Heron", "Tapir", "Kapok", "Otter", "Toucan", "Macaw", "Jaguar", "Cedar", "Orchid", "Kingfisher", "Firefly", "Monkey", "Old", "Quiet", "Green", "Long", "Morning", "Two Rains", "Red Earth", "Tall Fig", "Blue Morpho", "Honey", "Mist", "Agouti", "Ibis"],
        Ho = {
            riverside: ["Landing", "Bend", "Bank", "Reach", "Ferry"],
            stilt: ["Stilts", "Backwater", "Flood", "Shallows", "Reeds"],
            terraces: ["Steps", "Terraces", "Hill", "Shelf", "Rise"],
            forestGarden: ["Garden", "Grove", "Shade", "Understorey", "Glade"],
            stripFarm: ["Fields", "Farm", "Strips", "Acres", "Furrows"],
            compound: ["Hearth", "Yard", "Houses", "Kin", "Gathering"],
            keepers: ["Station", "Watch", "Post", "Nursery", "Lookout"]
        };

    function jo(t, e) {
        const n = bn[Math.floor(e.next() * bn.length)],
            o = Ho[t.character];
        return `${n} ${o[Math.floor(e.next()*o.length)]}`
    }
    const _e = t => t.length < 2 ? t[0] ?? "" : `${t.slice(0,-1).join(", ")} and ${t[t.length-1]}`;

    function Ro(t) {
        const {
            facts: e,
            buildings: n,
            character: o
        } = t, a = n.find(c => c.role === "home"), s = [...new Set(n.filter(c => c !== a && c.kind !== "latrine" && c.kind !== "coop").map(c => le[c.kind].title))], r = e.crops.map(c => he[c].name), l = e.fruit.map(c => Ge[c].name), h = e.clearedAcres.toFixed(1), f = e.water === "river" ? `${Math.round(e.toWater)} m from the river` : e.water === "lake" ? `${Math.round(e.toWater)} m from the lake` : e.water === "sea" ? `${Math.round(e.toWater)} m from the sea` : "with no water but its own", m = [`A ${Qt[o].title}: ${h} acres cut into the forest, ${f}.`, a ? `${vn(le[a.kind].title)}${s.length?`, with ${_e(s.slice(0,4))}`:""}.` : "", r.length || l.length ? `${vn(_e([...r,...l].slice(0,6)))}.` : ""], d = o === "keepers" ? "looking after the forest" : o === "stilt" || o === "riverside" && r.length < 3 ? "fishing, and a little farming" : o === "forestGarden" ? `fruit and ${r[0]??"the forest"}` : r.length ? `growing ${_e(r.slice(0,2))}` : "the forest";
        return {
            about: m.filter(Boolean).join(" "),
            living: d
        }
    }
    const vn = t => t.charAt(0).toUpperCase() + t.slice(1);

    function ve(t, e, n) {
        const o = (a, s, r) => {
            const l = new Float32Array(a.length);
            for (let h = 0; h < e; h++)
                for (let f = 0; f < e; f++) {
                    let m = 0,
                        d = 0;
                    for (let c = -n; c <= n; c++) {
                        const k = f + c * s,
                            w = h + c * r;
                        k < 0 || w < 0 || k >= e || w >= e || (m += a[w * e + k], d++)
                    }
                    l[h * e + f] = m / d
                }
            return l
        };
        return o(o(t, 1, 0), 0, 1)
    }
    class Po {
        constructor() {
            U(this, "cells", []);
            U(this, "costs", [])
        }
        get size() {
            return this.cells.length
        }
        push(e, n) {
            const {
                cells: o,
                costs: a
            } = this;
            let s = o.length;
            for (o.push(e), a.push(n); s > 0;) {
                const r = s - 1 >> 1;
                if (a[r] <= n) break;
                o[s] = o[r], a[s] = a[r], s = r
            }
            o[s] = e, a[s] = n
        }
        pop() {
            const {
                cells: e,
                costs: n
            } = this, o = e[0], a = e.pop(), s = n.pop(), r = e.length;
            if (r > 0) {
                let l = 0;
                for (;;) {
                    let h = l * 2 + 1;
                    if (h >= r || (h + 1 < r && n[h + 1] < n[h] && h++, n[h] >= s)) break;
                    e[l] = e[h], n[l] = n[h], l = h
                }
                e[l] = a, n[l] = s
            }
            return o
        }
    }
    const Fo = [
        [1, 0, 1],
        [-1, 0, 1],
        [0, 1, 1],
        [0, -1, 1],
        [1, 1, Math.SQRT2],
        [-1, 1, Math.SQRT2],
        [1, -1, Math.SQRT2],
        [-1, -1, Math.SQRT2]
    ];

    function fe(t, e, n, o) {
        const {
            n: a
        } = t, s = new Float32Array(a * a).fill(1 / 0), r = new Int32Array(a * a).fill(-1), l = new Uint8Array(a * a), h = new Po;
        for (const f of e) s[f] = 0, h.push(f, 0);
        for (; h.size;) {
            const f = h.pop();
            if (l[f]) continue;
            if (l[f] = 1, o(f, s[f])) break;
            const m = f % a,
                d = (f - m) / a;
            for (const [c, k, w] of Fo) {
                const y = m + c,
                    v = d + k;
                if (y < 0 || v < 0 || y >= a || v >= a) continue;
                const g = v * a + y;
                if (l[g]) continue;
                const M = s[f] + n(g, f, c, k) * w;
                M < s[g] && (s[g] = M, r[g] = f, h.push(g, M))
            }
        }
        return {
            costs: s,
            came: r
        }
    }

    function Ie(t, e) {
        const n = [];
        for (let o = e; o >= 0; o = t[o]) n.push(o);
        return n.reverse()
    }

    function Eo(t, e, n, o) {
        const {
            n: a,
            cell: s,
            size: r
        } = t, l = ve(t.slope, a, Math.max(1, Math.round(4 / s))), h = ve(t.h, a, Math.max(2, Math.round(12 / s))), f = Math.floor(n.next() * 1e6), m = Math.max(12, r * .2), [d, c, k] = e.water, w = t.stats.wet > 0;
        let y = -1,
            v = -1 / 0;
        for (const g of [!0, !1]) {
            for (let M = 0; M < a * a; M++) {
                if (t.wet[M] || t.toEdge[M] < m) continue;
                const S = l[M],
                    R = t.toWater[M];
                if (g) {
                    if (S > e.slopeMost || t.rock[M] > .4 || w && (R < d || t.rise[M] < e.minRise)) continue
                } else if (w && R < 4) continue;
                const H = M % a,
                    I = (M - H) / a,
                    O = w ? R <= c ? $e(d, c, R) : 1 - .9 * $e(c, k, R) : .5,
                    B = Yt((t.h[M] - h[M]) / 1.5, -1, 1),
                    _ = 1 - Math.hypot((H + .5) * s - r / 2, (I + .5) * s - r / 2) / (r / 2),
                    Q = 2.2 * O + 1.2 * (1 - Math.min(1, S / e.slopeMost)) + (o ? -.25 * Yt(t.rise[M] / 3, 0, 1) : .6 * B) + .9 * _ + .7 * xn(H / 9, I / 9, f);
                Q > v && (v = Q, y = M)
            }
            if (y >= 0) break
        }
        return {
            cell: y,
            slopes: l,
            around: h
        }
    }

    function To(t, e, n, o, a, s) {
        const {
            n: r,
            cell: l,
            size: h
        } = t, f = Math.floor(n.next() * 1e6), m = n.range(e.stretch[0], e.stretch[1]), d = Math.cos(a), c = Math.sin(a), k = Math.max(8, h * .07), w = M => !t.wet[M] && t.toEdge[M] >= k && (e.openBank || t.toWater[M] > 7), y = Math.round(s / (l * l)), v = new Uint8Array(r * r);
        let g = 0;
        fe(t, [o], (M, S, R, H) => {
            if (!w(M)) return 1 / 0;
            const I = M % r,
                O = (M - I) / r,
                B = (R * d + H * c) / Math.hypot(R, H),
                _ = Math.sqrt(Math.max(0, 1 - B * B)),
                Q = Math.hypot(B / m, _ * Math.sqrt(m)),
                W = 1 + (xn(I / 7, O / 7, f) - .5) * e.ragged;
            return Q * Math.max(.3, W) * (1 + Math.min(8, 50 * t.slope[M] * t.slope[M]) + 8 * t.rock[M] + (t.toWater[M] < 9 ? 1.5 : 0) + 4 * (1 - $e(k, k + 22, t.toEdge[M])))
        }, M => (v[M] = 1, ++g >= y));
        for (let M = 0; M < 2; M++) {
            const S = v.slice();
            for (let R = 1; R < r - 1; R++)
                for (let H = 1; H < r - 1; H++) {
                    const I = R * r + H;
                    if (!w(I)) continue;
                    let O = 0;
                    for (let B = -1; B <= 1; B++)
                        for (let _ = -1; _ <= 1; _++) O += S[I + B * r + _];
                    v[I] = O >= 5 ? 1 : 0
                }
        }
        return v[o] = 1, In(v, r, o)
    }

    function In(t, e, n) {
        const o = new Uint8Array(t.length),
            a = [n];
        for (o[n] = 1; a.length;) {
            const s = a.pop(),
                r = s % e;
            for (const l of [s - e, s + e, r > 0 ? s - 1 : -1, r < e - 1 ? s + 1 : -1]) l < 0 || l >= t.length || o[l] || !t[l] || (o[l] = 1, a.push(l))
        }
        return o
    }
    const An = ["river", "lake", "sea"],
        Sn = t => t ? An[t - 1] : null;

    function Oo(t, e = 2) {
        const n = t.size,
            o = Math.max(8, Math.round(n / e)),
            a = n / o,
            s = o * o,
            r = new Float32Array(s),
            l = new Uint8Array(s),
            h = new Float32Array(s).fill(1),
            f = new Float32Array(s),
            m = new Float32Array(s);
        for (let j = 0; j < o; j++)
            for (let P = 0; P < o; P++) {
                const E = j * o + P,
                    q = (P + .5) * a,
                    X = (j + .5) * a,
                    dt = t.water(q, X);
                l[E] = dt ? An.indexOf(dt) + 1 : 0, r[E] = dt && t.surface ? t.surface(q, X) : t.height(q, X), t.canopy && (h[E] = t.canopy(q, X)), t.rock && (f[E] = t.rock(q, X)), m[E] = Math.min(q, X, n - q, n - X)
            }
        const d = new Float32Array(s),
            c = new Float32Array(s),
            k = new Float32Array(s);
        for (let j = 0; j < o; j++)
            for (let P = 0; P < o; P++) {
                const E = j * o + P,
                    q = Math.max(0, P - 1),
                    X = Math.min(o - 1, P + 1),
                    dt = Math.max(0, j - 1),
                    It = Math.min(o - 1, j + 1);
                c[E] = (r[j * o + X] - r[j * o + q]) / ((X - q) * a), k[E] = (r[It * o + P] - r[dt * o + P]) / ((It - dt) * a), d[E] = Math.sqrt(c[E] * c[E] + k[E] * k[E])
            }
        const w = new Int32Array(s).fill(-1),
            y = new Float32Array(s).fill(1 / 0);
        for (let j = 0; j < s; j++) l[j] && (w[j] = j, y[j] = 0);
        const v = (j, P, E, q) => {
            const X = w[q];
            if (X < 0) return;
            const dt = X % o,
                It = (X - dt) / o,
                Gt = Math.sqrt((dt - P) * (dt - P) + (It - E) * (It - E)) * a;
            Gt < y[j] && (y[j] = Gt, w[j] = X)
        };
        for (let j = 0; j < 2; j++) {
            for (let P = 0; P < o; P++)
                for (let E = 0; E < o; E++) {
                    const q = P * o + E;
                    E > 0 && v(q, E, P, q - 1), P > 0 && v(q, E, P, q - o), E > 0 && P > 0 && v(q, E, P, q - o - 1), E < o - 1 && P > 0 && v(q, E, P, q - o + 1)
                }
            for (let P = o - 1; P >= 0; P--)
                for (let E = o - 1; E >= 0; E--) {
                    const q = P * o + E;
                    E < o - 1 && v(q, E, P, q + 1), P < o - 1 && v(q, E, P, q + o), E < o - 1 && P < o - 1 && v(q, E, P, q + o + 1), E > 0 && P < o - 1 && v(q, E, P, q + o - 1)
                }
        }
        const g = new Float32Array(s);
        for (let j = 0; j < s; j++) g[j] = w[j] < 0 ? 50 : r[j] - r[w[j]];
        const M = new Float32Array(s);
        for (let j = 0; j < o; j++)
            for (let P = 0; P < o; P++) {
                const E = j * o + P;
                M[E] = t.shore ? t.shore((P + .5) * a, (j + .5) * a) : l[E] ? -a / 2 : y[E] - a / 2
            }
        let S = 0,
            R = 0,
            H = 0,
            I = 0,
            O = 0,
            B = 0;
        const _ = [0, 0, 0, 0];
        for (let j = 0; j < s; j++) {
            if (l[j]) {
                S++, _[l[j]]++;
                continue
            }
            R++, B += d[j], d[j] < .06 && H++, d[j] < .14 && I++, g[j] < 1.6 && y[j] < 45 && d[j] < .08 && O++
        }
        const Q = _.indexOf(Math.max(_[1], _[2], _[3])),
            W = Math.max(1, R);
        return {
            ground: t,
            size: n,
            n: o,
            cell: a,
            h: r,
            slope: d,
            gx: c,
            gy: k,
            wet: l,
            toWater: y,
            nearest: w,
            shore: M,
            rise: g,
            canopy: h,
            rock: f,
            toEdge: m,
            stats: {
                wet: S / s,
                flat: H / W,
                gentle: I / W,
                low: O / W,
                meanSlope: B / W,
                water: S ? Sn(Q) : null
            }
        }
    }
    const Ae = gt * gt,
        K = {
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
        Hn = (t, e, n) => t + (e - t) * n,
        qt = Math.PI * 2,
        jn = (t, e) => Math.abs((t - e + Math.PI * 3) % qt - Math.PI);

    function Co(t, e, n = {}) {
        const o = new Ft(t),
            a = Oo(e, n.cell ?? 2),
            {
                n: s,
                cell: r,
                size: l
            } = a,
            h = s * s,
            f = n.angleStep ?? 0,
            m = i => f ? Math.round(i / f) * f : i,
            d = i => [(i % s + .5) * r, (Math.floor(i / s) + .5) * r],
            c = (i, u) => {
                const p = Math.floor(i / r),
                    b = Math.floor(u / r);
                return p < 0 || b < 0 || p >= s || b >= s ? -1 : b * s + p
            },
            k = a.stats.wet > 0,
            w = (i, u) => {
                const p = c(i, u);
                if (p < 0) return -1 / 0;
                if (e.shore) return e.shore(i, u);
                if (a.wet[p]) return -r / 2;
                const b = a.nearest[p];
                if (b < 0) return 1 / 0;
                const [x, A] = d(b);
                return Math.hypot(i - x, u - A) - r / 2
            },
            y = (i, u) => !a.wet[i] && a.shore[i] >= u + r,
            v = n.character ?? ut(o.fork("character"), yo(a).map(([i, u]) => {
                var p;
                return [i, u * (((p = n.lean) == null ? void 0 : p[i]) ?? 1)]
            })),
            g = Qt[v],
            M = o.fork("home");
        let S = ut(M, g.homes);
        !k && S === "raftHouse" && (S = "house");
        const R = Eo(a, g, o.fork("site"), v === "stilt"),
            H = R.cell >= 0 ? R.cell : Math.floor(h / 2),
            I = d(H),
            O = ve(a.gx, s, Math.max(2, Math.round(8 / r))),
            B = ve(a.gy, s, Math.max(2, Math.round(8 / r))),
            _ = Math.hypot(O[H], B[H]),
            Q = Math.atan2(-B[H], -O[H]),
            W = a.toWater[H],
            j = a.nearest[H],
            P = j >= 0 ? Math.atan2(d(j)[1] - I[1], d(j)[0] - I[0]) : null,
            E = o.fork("facing"),
            q = m(P !== null && W < 90 ? P : _ > .04 ? Q : E.range(0, qt)),
            X = m(g.along === "bank" && P !== null ? P + Math.PI / 2 : g.along === "back" && P !== null ? P : g.along === "contour" && _ > .03 ? Q + Math.PI / 2 : P !== null ? P + (E.next() < .5 ? Math.PI / 2 : 0) + E.range(-.4, .4) : E.range(0, Math.PI)),
            dt = o.fork("size");
        let It = 0;
        const Gt = Math.max(8, l * .07);
        for (let i = 0; i < h; i++) !a.wet[i] && a.toEdge[i] >= Gt && It++;
        const St = Math.min(dt.range(g.acres[0], g.acres[1]) * Ae, It * r * r * .62),
            at = To(a, g, o.fork("clearing"), H, X, St);
        let Ht = 0;
        for (let i = 0; i < h; i++) Ht += at[i];
        const At = Ht * r * r,
            $ = new Uint8Array(h),
            V = new Uint8Array(h),
            Mt = (i, u = r * .55) => {
                for (const x of i) V[x] = 1;
                const p = i[0],
                    b = vo(V, s, p % s, Math.floor(p / s));
                for (const x of i) V[x] = 0;
                return bo(b.map(([x, A]) => [x * r, A * r]), u)
            },
            Z = [];
        for (let i = 0; i < h; i++) at[i] && Z.push(i);
        const ht = [],
            ae = [],
            Tt = [],
            Bt = [],
            Fe = [],
            ue = [],
            Xe = [],
            pe = [],
            Vt = [],
            Ee = [],
            Xt = (i, u, p, b = .5) => {
                const x = Ge[i],
                    A = Yt(b * .6 + p.next() * .4, 0, 1),
                    F = i === "forest" || i === "emergent" || i === "shade";
                return {
                    kind: i,
                    at: u,
                    height: Hn(x.height[0], x.height[1], A),
                    crown: Hn(x.crown[0], x.crown[1], A * .7 + p.next() * .3),
                    shows: F || i === "mango" || i === "breadfruit" ? "clearing" : "yard"
                }
            },
            zn = (i, u, p, [b, x]) => {
                const A = Ao(i);
                for (const [F, T] of So(u, p, b, x))
                    if (w(F, T) < A) return !1;
                return !0
            },
            it = (i, u, p, b, x = !1, A = "yard") => {
                if (!(c(u[0], u[1]) < 0)) {
                    if (x || zn(i, u, p, b)) {
                        Fe.push({
                            kind: i,
                            at: u,
                            angle: p,
                            size: b,
                            afloat: x,
                            shows: A
                        });
                        return
                    }
                    for (let T = .5; T <= 6; T += .5) {
                        let C = null,
                            L = -1 / 0;
                        const z = Math.max(8, Math.round(T * 4));
                        for (let ot = 0; ot < z; ot++) {
                            const lt = ot / z * qt,
                                J = [u[0] + Math.cos(lt) * T, u[1] + Math.sin(lt) * T],
                                G = c(J[0], J[1]);
                            if (G < 0 || $[G] !== K.free && $[G] !== K.yard || !zn(i, J, p, b)) continue;
                            const st = w(J[0], J[1]);
                            st > L && (L = st, C = J)
                        }
                        if (C) {
                            Fe.push({
                                kind: i,
                                at: C,
                                angle: p,
                                size: b,
                                afloat: x,
                                shows: A
                            });
                            return
                        }
                    }
                }
            },
            me = o.fork("kept"),
            $t = [],
            Ze = (i, u, p) => {
                const b = c(u[0], u[1]);
                if (b < 0 || w(u[0], u[1]) < wt.tree) return null;
                const x = Xt(i, u, me, p);
                return $t.push(x), Tt.push(x), $[b] = K.tree, x
            };
        S === "treeHouse" && Ze("emergent", I, 1);
        const Qn = Math.round(me.range(g.kept[0], g.kept[1]) * (At / Ae));
        for (let i = 0; $t.length < Qn && i < Qn * 30; i++) {
            const u = Z[Math.floor(me.next() * Z.length)],
                p = d(u);
            if (Math.hypot(p[0] - I[0], p[1] - I[1]) < 13 || $t.some(A => Math.hypot(A.at[0] - p[0], A.at[1] - p[1]) < 7.5)) continue;
            const x = me.next();
            Ze(x < .16 ? "emergent" : x < .36 ? "palm" : "forest", p, me.next())
        }
        const Te = (i, u, p = 0, b = 0) => a.wet[i] || $[i] === K.building || p !== 0 && b !== 0 && (a.wet[u + p] || a.wet[u + b * s]) || a.shore[i] < 1 && a.shore[u] < 1 ? 1 / 0 : 1 + Math.min(12, 70 * a.slope[i] * a.slope[i]) + (at[i] ? 0 : .9) + ($[i] === K.field ? .7 : 0) + (a.shore[i] < 1.5 ? 4 : 0),
            tn = (i, u = 1.1) => Ue(i.map(d), u),
            en = (i, u) => {
                for (const p of i)
                    if ($[p] === K.free && ($[p] = K.path), !!u)
                        for (const b of [p - 1, p + 1, p - s, p + s]) b >= 0 && b < h && $[b] === K.free && ($[b] = K.path)
            },
            nn = i => {
                let u = 0;
                for (const p of i) u = Math.max(u, a.slope[p]);
                return u
            };
        let rt = null,
            mt = 0,
            on = [];
        if (k && W < 150) {
            let i = -1;
            const {
                came: u
            } = fe(a, [H], Te, p => {
                if (a.toWater[p] <= r * 1.6) return i = p, !0
            });
            if (i >= 0) {
                on = Ie(u, i), rt = d(i);
                const p = d(a.nearest[i]);
                mt = Math.atan2(p[1] - rt[1], p[0] - rt[0])
            }
        }
        const Yn = (i, [u, p], b, x = .6) => {
                const A = Math.cos(b),
                    F = Math.sin(b),
                    T = i.depth / 2 + x,
                    C = i.width / 2 + x,
                    L = Math.ceil(Math.hypot(T, C) / r) + 1,
                    z = Math.floor(u / r),
                    ot = Math.floor(p / r),
                    lt = [];
                for (let J = ot - L; J <= ot + L; J++)
                    for (let G = z - L; G <= z + L; G++) {
                        if (G < 0 || J < 0 || G >= s || J >= s) return [];
                        const st = (G + .5) * r - u,
                            ft = (J + .5) * r - p,
                            jt = st * A + ft * F,
                            bt = -st * F + ft * A;
                        (i.plan === "rect" ? Math.abs(jt) <= T && Math.abs(bt) <= C : jt * jt / (T * T) + bt * bt / (C * C) <= 1) && lt.push(J * s + G)
                    }
                return lt
            },
            Ut = (i, u, p, b = "clear") => {
                const x = Yn(i, u, p);
                if (!x.length) return null;
                let A = 1 / 0,
                    F = -1 / 0,
                    T = 0;
                for (const G of x) {
                    if ((b === "wet" ? !a.wet[G] : a.wet[G]) || b === "clear" && !at[G] || i.base.kind === "ground" && a.shore[G] < wt.building - .5 || $[G] !== K.free && $[G] !== K.yard && !($[G] === K.tree && i.base.kind === "tree") && !($[G] === K.path && i.base.kind !== "ground")) return null;
                    A = Math.min(A, a.h[G]), F = Math.max(F, a.h[G]), T += a.h[G]
                }
                const C = T / x.length,
                    L = c(u[0], u[1]);
                let z = {
                        ...i.base
                    },
                    ot = i.features;
                z.kind === "ground" && i.plan === "rect" && i.kind !== "kiln" && (F - A > .8 || a.rise[L] < .7 && a.toWater[L] < 20) && (z = {
                    kind: "stilts",
                    height: .5 + (F - C)
                }, !ot.includes("steps") && i.role === "home" && (ot = [...ot, "steps"]));
                let lt;
                z.kind === "ground" ? (lt = C + .15, ae.push({
                    outline: yn(u, p, i.depth + 1.2, i.width + 1.2),
                    height: C,
                    skirt: 2
                })) : z.kind === "stilts" ? lt = F + z.height : lt = C + z.height;
                for (const G of x) $[G] = K.building;
                const J = {
                    ...i,
                    base: z,
                    features: ot,
                    id: `b${ht.length}`,
                    at: u,
                    angle: p,
                    floor: lt
                };
                return ht.push(J), J
            },
            we = (i, u) => {
                const p = le[i].design(u);
                return i === "house" && u.next() < g.stilted && (p.base = {
                    kind: "stilts",
                    height: u.range(g.stilts[0], g.stilts[1])
                }, p.features = [...p.features, p.base.height > 1.3 ? "ladder" : "steps"]), p
            },
            sn = S === "raftHouse" && rt !== null;
        S === "raftHouse" && !sn && (S = "house");
        let Pt = null,
            Me = we(sn ? "cookhouse" : S, M);
        for (let i = 0; i < 4 && !Pt; i++) Pt = Ut(Me, I, q, i < 2 ? "clear" : "dry"), Pt || (Me = we(i < 2 ? "house" : "store", M));
        if (sn && rt) {
            const i = we("raftHouse", M),
                u = [Math.cos(mt), Math.sin(mt)];
            for (const p of [7, -7, 10, -10, 13, -13, 0]) {
                const b = [rt[0] + u[0] * (i.depth / 2 + 3.5) - u[1] * p, rt[1] + u[1] * (i.depth / 2 + 3.5) + u[0] * p],
                    x = Ut(i, b, m(mt + Math.PI), "wet");
                if (x) {
                    Pt = x;
                    break
                }
            }
        }
        const an = (Pt == null ? void 0 : Pt.at) ?? I,
            Jn = Me ? Be(Me) : 4,
            ke = o.fork("yard"),
            tt = v === "compound" ? ke.range(9.5, 12.5) : ke.range(6.5, 9.5),
            Oe = Me.depth / 2 + tt * .55,
            bs = i => {
                const u = Math.ceil(tt / r),
                    p = Math.floor(i[0] / r),
                    b = Math.floor(i[1] / r);
                let x = 0,
                    A = 0;
                for (let F = b - u; F <= b + u; F++)
                    for (let T = p - u; T <= p + u; T++) {
                        const C = [(T + .5) * r, (F + .5) * r];
                        if (Math.hypot(C[0] - i[0], C[1] - i[1]) > tt) continue;
                        x++;
                        const L = c(C[0], C[1]);
                        L >= 0 && at[L] && y(L, wt.yard) && A++
                    }
                return x ? A / x : 0
            };
        let Zt = q,
            rn = -1;
        for (const i of [0, .5, -.5, 1, -1, 1.6, -1.6, Math.PI]) {
            const u = q + i,
                p = bs([I[0] + Math.cos(u) * Oe, I[1] + Math.sin(u) * Oe]);
            if (p > rn + .05 && (rn = p, Zt = u), rn >= .9) break
        }
        const kt = [Math.cos(Zt), Math.sin(Zt)],
            Y = [I[0] + kt[0] * Oe, I[1] + kt[1] * Oe],
            re = [];
        for (const i of Z) {
            const u = d(i);
            !(Math.hypot(u[0] - Y[0], u[1] - Y[1]) <= tt || Math.hypot(u[0] - I[0], u[1] - I[1]) <= Jn + 2) || !y(i, wt.yard) || (re.push(i), $[i] === K.free && ($[i] = K.yard))
        }
        const Vn = c(Y[0], Y[1]),
            Xn = re.length ? (() => {
                for (const p of re) V[p] = 1;
                const i = V[Vn] ? Vn : V[H] ? H : re[0],
                    u = In(V, s, i);
                for (const p of re) V[p] = 0;
                return re.filter(p => u[p])
            })() : [],
            vs = Xn.length ? Mt(Xn) : [],
            Zn = (i, u, p, b, x, A = "clear") => {
                for (let F = 0; F < 70; F++) {
                    const T = x.range(0, qt),
                        C = x.range(p, b),
                        L = [u[0] + Math.cos(T) * C, u[1] + Math.sin(T) * C],
                        z = Math.atan2(L[1] - I[1], L[0] - I[0]);
                    if (Math.hypot(L[0] - I[0], L[1] - I[1]) > Jn + 3 && jn(z, q) < .45) continue;
                    const ot = Ut(i, L, m(T + Math.PI), A);
                    if (ot) return ot
                }
                return null
            },
            Is = (i, u) => {
                if (!rt) return null;
                for (let p = 0; p < 60; p++) {
                    const b = u.range(5, 26) * (u.next() < .5 ? -1 : 1),
                        x = u.range(1.5, 6) + i.depth / 2,
                        A = [rt[0] - Math.cos(mt) * x - Math.sin(mt) * b, rt[1] - Math.sin(mt) * x + Math.cos(mt) * b],
                        F = c(A[0], A[1]);
                    if (F < 0 || a.wet[F]) continue;
                    const T = d(a.nearest[F]),
                        C = Ut(i, A, m(Math.atan2(T[1] - A[1], T[0] - A[0])), "dry");
                    if (C) return C
                }
                return null
            },
            As = (i, u) => {
                let p = null;
                const b = [];
                for (let x = 0; x < 50; x++) {
                    const A = Z[Math.floor(u.next() * Z.length)],
                        F = d(A),
                        T = Math.hypot(F[0] - I[0], F[1] - I[1]);
                    T < 14 || b.push([A, Math.min(a.toWater[A], 90) / 90 + Math.min(T, 40) / 80])
                }
                b.sort((x, A) => A[1] - x[1]);
                for (const [x] of b.slice(0, 12)) {
                    const A = d(x);
                    if (p = Ut(i, A, m(Math.atan2(I[1] - A[1], I[0] - A[0])), "clear"), p) break
                }
                return p
            },
            cn = new Set,
            Ss = (i, u, p = 10, b = 60) => {
                const x = $t.filter(T => {
                    const C = Math.hypot(T.at[0] - I[0], T.at[1] - I[1]);
                    return !cn.has(T) && T.kind !== "palm" && C >= p && C <= b
                });
                if (!x.length) return null;
                const A = x[Math.floor(u.next() * x.length)],
                    F = Ut(i, A.at, m(Math.atan2(I[1] - A.at[1], I[0] - A.at[0])), "dry");
                return F && cn.add(A), F
            },
            Hs = i => {
                let u = -1,
                    p = -1 / 0;
                for (let x = 0; x < h; x++) {
                    if (a.wet[x] || a.toEdge[x] < 7 || $[x] !== K.free) continue;
                    const A = d(x),
                        F = Math.hypot(A[0] - I[0], A[1] - I[1]);
                    if (F < 12 || F > 55) continue;
                    const T = a.h[x] + Et(x, 5, t) * 1.5 - (at[x] ? 0 : 1);
                    T > p && (p = T, u = x)
                }
                if (u < 0) return null;
                const b = d(u);
                return Ut(i, b, m(Math.atan2(I[1] - b[1], I[0] - b[0])), "dry")
            },
            Ce = (i, u) => {
                const p = we(i, u),
                    b = le[i].siting,
                    x = Be(p);
                switch (b) {
                    case "house":
                    case "yard":
                        return Zn(p, Y, tt + x * .6, tt + x + 6, u);
                    case "fields":
                        return Zn(p, Y, tt + x + 5, tt + x + 20, u);
                    case "bank":
                        return Is(p, u);
                    case "away":
                        return As(p, u);
                    case "tree":
                        return i === "shrine" ? null : Ss(p, u);
                    case "rise":
                        return Hs(p);
                    case "water":
                        return null
                }
            },
            Ot = o.fork("buildings");
        S === "treeHouse" && Pt && cn.add($t[0]);
        const js = Ot.int(g.moreHomes[0], g.moreHomes[1]);
        for (let i = 0; i < js; i++) Ce("house", Ot);
        const to = (i, [u, p]) => {
            const b = Ot.int(u, p),
                x = new Set;
            for (let A = 0; x.size < b && A < b * 4; A++) {
                let F = ut(Ot, i);
                F === "mill" && a.stats.water !== "river" && (F = "store"), !(x.has(F) && F !== "canopyPlatform") && (ht.some(T => T.kind === F) && F !== "canopyPlatform" || Ce(F, Ot) && x.add(F))
            }
        };
        if (to(g.work, g.workCount), to(g.care, g.careCount), ht.some(i => i.kind === "canopyPlatform") && Ot.next() < .7 && Ce("canopyPlatform", Ot), Pt && !ht.some(i => i.kind === "latrine") && Ce("latrine", Ot), Ot.next() < g.shrine && $t.length) {
            const i = $t.reduce((p, b) => b.height > p.height ? b : p),
                u = we("shrine", Ot);
            for (let p = 0; p < 12; p++) {
                const b = Ot.range(0, qt),
                    x = [i.at[0] + Math.cos(b) * 3.2, i.at[1] + Math.sin(b) * 3.2];
                if (Ut(u, x, m(b), "dry")) break
            }
        }
        if (!$t.some(i => Math.hypot(i.at[0] - Y[0], i.at[1] - Y[1]) < 16))
            for (let i = 0; i < 20; i++) {
                const u = Zt + Math.PI + ke.range(-1.9, 1.9),
                    p = ke.range(tt + 1, tt + 6),
                    b = [Y[0] + Math.cos(u) * p, Y[1] + Math.sin(u) * p],
                    x = c(b[0], b[1]);
                if (!(x < 0 || !at[x] || $[x] !== K.free && $[x] !== K.yard)) {
                    Ze("shade", b, ke.next());
                    break
                }
            }
        const eo = i => {
                for (let u = i.depth / 2 + 1; u < i.depth / 2 + 6; u += r * .5) {
                    const p = c(i.at[0] + Math.cos(i.angle) * u, i.at[1] + Math.sin(i.angle) * u);
                    if (p >= 0 && !a.wet[p] && $[p] !== K.building) return p
                }
                return c(i.at[0], i.at[1])
            },
            ct = ht[0],
            ln = ct ? eo(ct) : H;
        if (rt && on.length) {
            const i = c(rt[0], rt[1]),
                {
                    came: u,
                    costs: p
                } = fe(a, [ln], Te, x => x === i),
                b = Number.isFinite(p[i]) ? Ie(u, i) : on;
            en(b, !1), Bt.push({
                kind: v === "stilt" ? "boardwalk" : "footpath",
                to: "water",
                line: tn(b),
                width: v === "stilt" ? 1.2 : 1,
                height: v === "stilt" ? .5 : 0,
                stepped: nn(b) > .28,
                shows: "clearing"
            })
        } {
            let i = -1;
            const {
                came: u
            } = fe(a, [ln], Te, p => {
                if (a.toEdge[p] > r * 1.3) return !1;
                const b = d(p),
                    x = Math.atan2(b[1] - I[1], b[0] - I[0]);
                return P !== null && jn(x, P) < 1.3 ? !1 : (i = p, !0)
            });
            if (i >= 0) {
                const p = Ie(u, i);
                en(p, g.track), Bt.push({
                    kind: g.track ? "track" : "footpath",
                    to: "forest",
                    line: tn(p),
                    width: g.track ? 2.6 : 1,
                    height: 0,
                    stepped: !g.track && nn(p) > .28,
                    shows: "clearing"
                })
            }
        }
        for (const i of ht) {
            if (i === ct || i.base.kind === "raft") continue;
            const u = eo(i);
            if (u < 0 || $[u] === K.yard) continue;
            const {
                came: p,
                costs: b
            } = fe(a, [ln], Te, F => F === u);
            if (!Number.isFinite(b[u])) continue;
            const x = Ie(p, u);
            en(x, !1), !(Math.hypot(i.at[0] - Y[0], i.at[1] - Y[1]) < tt + Be(i) + 5) && Bt.push({
                kind: "footpath",
                to: i.kind === "latrine" ? "latrine" : "building",
                line: tn(x),
                width: .8,
                height: 0,
                stepped: nn(x) > .28,
                shows: "yard"
            })
        }
        const _t = ht.filter(i => i.kind === "canopyPlatform" || i.kind === "lookout" || i.kind === "treeHouse");
        for (let i = 0; i < _t.length; i++) {
            let u = null,
                p = 38;
            for (let A = i + 1; A < _t.length; A++) {
                const F = Math.hypot(_t[A].at[0] - _t[i].at[0], _t[A].at[1] - _t[i].at[1]);
                F < p && (p = F, u = _t[A])
            }
            if (!u) continue;
            const b = _t[i],
                x = c(b.at[0], b.at[1]);
            Bt.push({
                kind: "ropeWalk",
                to: "building",
                line: [b.at, u.at],
                width: .7,
                height: Math.min(b.floor, u.floor) - a.h[x],
                stepped: !1,
                shows: "clearing"
            })
        }
        const Lt = o.fork("fruit"),
            Le = [Math.cos(X), Math.sin(X)],
            Rs = Lt.int(g.orchards[0], g.orchards[1]),
            hn = new Set;
        for (let i = 0; i < Rs; i++) {
            let u = ut(Lt, g.fruit);
            if (hn.has(u) && (u = ut(Lt, g.fruit)), hn.has(u)) continue;
            const p = Ge[u],
                x = Lt.int(6, u === "cacao" ? 30 : 18) * p.spacing * p.spacing,
                A = u === "banana" || u === "papaya" || u === "citrus";
            let F = -1,
                T = -1 / 0;
            for (let st = 0; st < 50; st++) {
                const ft = Z[Math.floor(Lt.next() * Z.length)];
                if ($[ft] !== K.free) continue;
                const jt = d(ft),
                    bt = Math.hypot(jt[0] - I[0], jt[1] - I[1]),
                    ce = (A ? -Math.abs(bt - 18) : -Math.abs(bt - 34)) + Lt.range(0, 14);
                ce > T && (T = ce, F = ft)
            }
            if (F < 0) continue;
            const C = [],
                L = [F];
            for (V[F] = 1; L.length && C.length * r * r < x;) {
                const st = Math.floor(Lt.next() * L.length),
                    ft = L[st];
                L[st] = L[L.length - 1], L.pop(), C.push(ft);
                const jt = ft % s;
                for (const bt of [ft - s, ft + s, jt > 0 ? ft - 1 : -1, jt < s - 1 ? ft + 1 : -1]) bt < 0 || bt >= h || V[bt] || !at[bt] || $[bt] !== K.free || (V[bt] = 1, L.push(bt))
            }
            for (const st of C) V[st] = 0;
            for (const st of L) V[st] = 0;
            if (C.length * r * r < x * .35) continue;
            const z = new Set(C);
            for (const st of C) $[st] = K.orchard;
            const ot = Mt(C);
            if (ot.length < 3) continue;
            const lt = [],
                J = p.spacing,
                G = Math.ceil(l / J) + 2;
            for (let st = -G; st <= G; st++)
                for (let ft = -G; ft <= G; ft++) {
                    const jt = (Et(ft, st, t + i * 17) - .5) * .4 * J,
                        bt = (Et(st, ft, t + i * 17 + 5) - .5) * .4 * J,
                        ce = ft * J + jt,
                        Mo = st * J + bt,
                        be = [l / 2 + ce * Le[0] - Mo * Le[1], l / 2 + ce * Le[1] + Mo * Le[0]],
                        ko = c(be[0], be[1]);
                    ko < 0 || !z.has(ko) || w(be[0], be[1]) < wt.tree || lt.push(Xt(u, be, Lt))
                }
            if (!(lt.length < 3) && (hn.add(u), Ee.push({
                    id: `o${Ee.length}`,
                    kind: u,
                    outline: ot,
                    area: C.length * r * r,
                    trees: lt,
                    shaded: u === "cacao",
                    shows: "clearing"
                }), u === "cacao")) {
                const st = Math.max(1, Math.round(C.length * r * r / 260));
                for (let ft = 0; ft < st; ft++) {
                    const jt = C[Math.floor(Lt.next() * C.length)];
                    Tt.push(Xt("forest", d(jt), Lt, .4))
                }
            }
        }
        const Ct = o.fork("fields"),
            no = i => at[i] === 1 && $[i] === K.free && y(i, wt.field);
        let ye = 0,
            oo = 0,
            so = 0,
            ao = 0;
        for (const i of Z) no(i) && (ye += a.slope[i], oo += O[i], so += B[i], ao++);
        ye /= Math.max(1, ao);
        const xe = v === "terraces" ? ye > .05 : ye > .11,
            fn = xe ? m(Math.atan2(so, oo) + Math.PI / 2) : X,
            Kt = [Math.cos(fn), Math.sin(fn)],
            ro = (i, u, [p, b]) => {
                const x = [i - Ct.range(0, p)];
                for (; x[x.length - 1] < u;) x.push(x[x.length - 1] + Ct.range(p, b) * 1.3);
                return x
            },
            io = (i, u) => {
                let p = 0;
                for (; p + 1 < i.length && i[p + 1] <= u;) p++;
                return p
            };
        let gn = 1 / 0,
            dn = -1 / 0,
            un = 1 / 0,
            pn = -1 / 0,
            mn = 1 / 0;
        for (const i of Z) {
            const u = d(i),
                p = u[0] * Kt[0] + u[1] * Kt[1],
                b = -u[0] * Kt[1] + u[1] * Kt[0];
            gn = Math.min(gn, p), dn = Math.max(dn, p), un = Math.min(un, b), pn = Math.max(pn, b), mn = Math.min(mn, a.h[i])
        }
        const co = ro(un, pn, g.fieldDepth),
            Ps = Yt(Ct.range(g.fieldDepth[0], g.fieldDepth[1]) * ye, .7, 2.2),
            lo = new Map,
            wn = new Map;
        for (const i of Z) {
            if (!no(i)) continue;
            const u = d(i),
                p = u[0] * Kt[0] + u[1] * Kt[1],
                b = -u[0] * Kt[1] + u[1] * Kt[0];
            let x;
            if (xe) {
                const L = (a.h[i] - mn) / Ps;
                if (x = Math.floor(L), L - x > .84) continue
            } else if (x = io(co, b), b - co[x] < r * .99) continue;
            let A = lo.get(x);
            A || (A = ro(gn, dn, g.fieldLength), lo.set(x, A));
            const F = io(A, p),
                T = x * 4096 + F,
                C = wn.get(T);
            C ? C.push(i) : wn.set(T, [i])
        }
        const Mn = [],
            Fs = Math.max(50, g.fieldDepth[0] * g.fieldLength[0] * .5);
        for (const i of wn.values()) {
            for (const u of i) V[u] = 1;
            for (const u of i) {
                if (!V[u]) continue;
                const p = [],
                    b = [u];
                for (V[u] = 0; b.length;) {
                    const A = b.pop();
                    p.push(A);
                    const F = A % s;
                    for (const T of [A - s, A + s, F > 0 ? A - 1 : -1, F < s - 1 ? A + 1 : -1]) T >= 0 && T < h && V[T] && (V[T] = 0, b.push(T))
                }
                if (p.length * r * r < Fs) continue;
                const x = d(p[Math.floor(p.length / 2)]);
                Mn.push({
                    cells: p,
                    from: Math.hypot(x[0] - I[0], x[1] - I[1]) + Ct.range(0, 14)
                })
            }
        }
        Mn.sort((i, u) => i.from - u.from);
        const Es = Ct.range(g.tilled[0], g.tilled[1]) * At;
        let ho = 0,
            fo = null;
        for (const i of Mn) {
            if (ho >= Es) break;
            const {
                cells: u
            } = i;
            let p = 0,
                b = 0,
                x = 0,
                A = 0,
                F = 0,
                T = 0;
            for (const G of u) p += a.h[G], b += a.slope[G], x += a.rise[G], A += Math.min(200, a.toWater[G]), F += O[G], T += B[G];
            const C = u.length,
                L = k && x / C < 1.5 && b / C < .05 && A / C < 45 && Ct.next() < g.paddies;
            let z = L ? Ct.next() < .7 ? "rice" : "taro" : ut(Ct, g.crops);
            !L && z === fo && (z = ut(Ct, g.crops)), fo = z;
            const ot = Mt(u);
            if (ot.length < 3 || ht.some(G => kn(G.at[0], G.at[1], ot))) continue;
            const lt = C * r * r,
                J = L || xe ? p / C - (L ? .1 : 0) : void 0;
            J !== void 0 && ae.push({
                outline: ot,
                height: J,
                skirt: xe ? 1.2 : .8
            }), Vt.push({
                id: `f${Vt.length}`,
                crop: z,
                outline: ot,
                area: lt,
                rows: {
                    angle: m(xe ? Math.atan2(T, F) + Math.PI / 2 : fn + (Ct.next() < .2 ? Math.PI / 2 : 0)),
                    spacing: he[z].rows
                },
                level: J,
                bund: L ? .3 : 0,
                shows: "clearing"
            });
            for (const G of u) $[G] = K.field;
            z !== "fallow" && z !== "pasture" && (ho += lt), (z === "maize" || z === "rice") && Ct.next() < .35 && !Fe.some(G => G.kind === "scarecrow") && it("scarecrow", d(u[Math.floor(C / 2)]), 0, [.4, 1.4, 2], !1)
        }
        const yt = o.fork("pen");
        let xt = null;
        if (yt.next() < g.pen) {
            const i = yt.range(7, 12),
                u = yt.range(5, 8),
                p = {
                    plan: "rect",
                    width: u,
                    depth: i
                };
            for (let b = 0; b < 60 && !xt; b++) {
                const x = yt.range(0, qt),
                    A = yt.range(tt + 6, tt + 24),
                    F = [Y[0] + Math.cos(x) * A, Y[1] + Math.sin(x) * A],
                    T = m(X),
                    C = Yn(p, F, T, 0);
                if (!(!C.length || C.some(L => !at[L] || $[L] !== K.free || !y(L, wt.fence)))) {
                    for (const L of C) $[L] = K.pen;
                    xt = {
                        at: F,
                        angle: T,
                        length: i,
                        width: u
                    }
                }
            }
            if (xt) {
                const b = yn(xt.at, xt.angle, xt.length, xt.width);
                Xe.push({
                    kind: "rail",
                    line: b,
                    closed: !0,
                    height: 1.1,
                    gate: [(b[0][0] + b[1][0]) / 2, (b[0][1] + b[1][1]) / 2],
                    shows: "yard"
                });
                const x = v === "stripFarm" ? "cow" : yt.next() < .55 ? "pig" : "goat",
                    A = x === "cow" ? yt.int(1, 3) : yt.int(2, 4);
                for (let F = 0; F < A; F++) ue.push({
                    kind: x,
                    at: [xt.at[0] + yt.range(-1, 1) * xt.width * .3, xt.at[1] + yt.range(-1, 1) * xt.width * .3],
                    roams: Math.min(xt.length, xt.width) * .35,
                    shows: "yard"
                });
                it("trough", [xt.at[0] + 1, xt.at[1] + 1], xt.angle, [1.6, .5, .4])
            }
        }
        for (const i of Vt) i.crop === "vegetables" && Xe.push({
            kind: "wattle",
            line: i.outline,
            closed: !0,
            height: .9,
            shows: "yard"
        });
        const go = (i, u, p, b) => {
            const x = [];
            for (let A = 0; A < 12; A++) {
                const F = A / 12 * qt,
                    T = u * (1 + (Et(A, b, t) - .5) * p);
                x.push([i[0] + Math.cos(F) * T, i[1] + Math.sin(F) * T])
            }
            return x
        };
        if (yt.next() < g.pond) {
            let i = -1,
                u = 1 / 0;
            for (let p = 0; p < 80; p++) {
                const b = Z[Math.floor(yt.next() * Z.length)];
                if ($[b] !== K.free || a.slope[b] > .07 || a.shore[b] < 6 + wt.pond) continue;
                const x = d(b),
                    A = Math.hypot(x[0] - I[0], x[1] - I[1]);
                A < 14 || A > 45 || a.h[b] < u && (u = a.h[b], i = b)
            }
            if (i >= 0) {
                const p = yt.range(2.6, 4.6),
                    b = d(i);
                for (const x of Z) {
                    const A = d(x);
                    Math.hypot(A[0] - b[0], A[1] - b[1]) <= p + .5 && $[x] === K.free && ($[x] = K.pond)
                }
                pe.push({
                    kind: "pond",
                    at: b,
                    outline: go(b, p, .35, 3),
                    depth: .8,
                    shows: "clearing"
                });
                for (let x = yt.int(2, 4); x > 0; x--) ue.push({
                    kind: "duck",
                    at: [b[0] + yt.range(-p, p) * .6, b[1] + yt.range(-p, p) * .6],
                    roams: p,
                    shows: "yard"
                })
            }
        }
        if (!k || W > 70) {
            const i = [Y[0] - kt[1] * tt * .55, Y[1] + kt[0] * tt * .55],
                u = c(i[0], i[1]);
            u >= 0 && w(i[0], i[1]) >= wt.pond + 1 && $[u] !== K.building && pe.push({
                kind: "well",
                at: i,
                outline: go(i, .8, 0, 9),
                depth: 6,
                shows: "yard"
            })
        }
        const Wt = o.fork("rest"),
            We = Wt.range(0, 1) < .4;
        for (const i of Z) {
            if ($[i] !== K.free) continue;
            const u = d(i);
            if (Math.hypot(u[0] - Y[0], u[1] - Y[1]) < tt + 3) continue;
            const p = Et(i, 11, t),
                b = [u[0] + (Et(i, 12, t) - .5) * r, u[1] + (Et(i, 13, t) - .5) * r];
            (p < .03 + (We ? .012 : .003) || p > .992) && w(b[0], b[1]) < wt.tree || (p < .03 ? Tt.push(Xt("sapling", b, Wt)) : p < .03 + (We ? .012 : .003) ? Tt.push(Xt("stump", b, Wt)) : p > .992 && v !== "stripFarm" && Tt.push(Xt("banana", b, Wt)))
        }
        if (rt && v !== "terraces")
            for (let i = Wt.int(0, 3); i > 0; i--) {
                const u = Wt.range(-22, 22),
                    p = [rt[0] - Math.cos(mt) * Wt.range(2, 6) - Math.sin(mt) * u, rt[1] - Math.sin(mt) * Wt.range(2, 6) + Math.cos(mt) * u],
                    b = c(p[0], p[1]);
                b >= 0 && w(p[0], p[1]) >= wt.tree && ($[b] === K.free || $[b] === K.yard) && Tt.push(Xt(Wt.next() < .6 ? "coconut" : "palm", p, Wt))
            }
        const et = o.fork("life"),
            zt = (i, u, p) => [i.at[0] - Math.sin(i.angle) * u + Math.cos(i.angle) * p, i.at[1] + Math.cos(i.angle) * u + Math.sin(i.angle) * p],
            te = ht.find(i => i.kind === "cookhouse") ?? ct;
        if (rt) {
            const i = [Math.cos(mt), Math.sin(mt)];
            let u = 0;
            for (; u < 12 && w(rt[0] + i[0] * u, rt[1] + i[1] * u) > 0;) u += .25;
            const p = u < 12,
                b = rt,
                x = (L, z = 0) => [b[0] + i[0] * L - i[1] * z, b[1] + i[1] * L + i[0] * z],
                A = (L, z, ot) => {
                    for (let lt = 0; lt <= 8; lt += .5) {
                        const J = x(L + lt, z);
                        if (w(J[0], J[1]) < -.5) return J
                    }
                    return null
                };
            let F = 0;
            for (; F < 12 && w(...x(u + F + .25)) <= 0;) F += .25;
            const T = Math.min(et.range(4, 7), 1.2 + F / 2);
            p && T >= 2.6 && it("jetty", x(u + T / 2 - 1.2), mt, [T, 1.2, .6], !0, "clearing");
            const C = v === "terraces" ? et.int(0, 1) : et.int(1, 3);
            for (let L = 0; L < C; L++) {
                const z = (L % 2 ? -1 : 1) * (1.6 + L * .9),
                    ot = et.range(.5, T - 1.5),
                    lt = mt + et.range(-.3, .3),
                    J = et.range(4.2, 6),
                    G = p ? A(u + ot, z) : null;
                G && it("canoe", G, lt, [J, .8, .4], !0, "clearing")
            }
            if (v === "riverside" || v === "stilt" || et.next() < .25) {
                const L = p ? A(u + 2, 7) : null;
                L && it("fishTrap", L, mt, [1.6, .8, .8], !0), it("fishRack", [rt[0] - i[0] * 3 + i[1] * 4, rt[1] - i[1] * 3 - i[0] * 4], mt + Math.PI / 2, [2.4, .6, 1.5])
            }
            et.next() < .85 && it("lantern", [rt[0] - i[0] * 1.2, rt[1] - i[1] * 1.2], 0, [.3, .3, 1.9])
        }
        const qe = Bt.find(i => i.to === "water");
        if (qe) {
            let i = 0,
                u = 9,
                p = 0;
            for (let b = 0; b + 1 < qe.line.length && p < 4; b++) {
                const [x, A] = qe.line[b], [F, T] = qe.line[b + 1], C = Math.hypot(F - x, T - A);
                for (; i + C > u && p < 4;) {
                    const L = (u - i) / C,
                        z = p % 2 ? 1.2 : -1.2;
                    it("lantern", [x + (F - x) * L - (T - A) / C * z, A + (T - A) * L + (F - x) / C * z], 0, [.3, .3, 1.9]), p++, u += et.range(11, 16)
                }
                i += C
            }
        }
        te && (it("woodpile", zt(te, te.width / 2 + 1, 0), te.angle, [1.8, .8, .9]), et.next() < .6 && it("compost", zt(te, -(te.width / 2 + 1.6), -te.depth / 2), 0, [1.4, 1.4, .6])), ct && (it("waterJar", zt(ct, ct.width * .3, ct.depth / 2 + .7), 0, [.6, .6, .8]), et.next() < .7 && it("bench", zt(ct, -ct.width * .25, ct.depth / 2 + .8), ct.angle + Math.PI / 2, [1.6, .4, .5]), ct.roof.cover === "tin" && it("rainTank", zt(ct, ct.width / 2 + 1, -ct.depth * .2), 0, [1.4, 1.4, 1.8], !1, "clearing"), et.next() < .5 && it("hammock", zt(ct, ct.width / 2 + 2.4, ct.depth * .2), ct.angle, [2.6, .8, 1])), it("washingLine", [Y[0] - kt[1] * tt * .7, Y[1] + kt[0] * tt * .7], Zt, [et.range(4, 6), .2, 1.8]), et.next() < .7 && it("lightString", [Y[0] + kt[0] * tt * .3, Y[1] + kt[1] * tt * .3], Zt + Math.PI / 2, [tt * 1.5, .2, 3]), ht.some(i => i.kind === "cookhouse") || it("hearth", [Y[0] + kt[1] * 2, Y[1] - kt[0] * 2], 0, [1, 1, .3]), it("mortar", [Y[0] + kt[1] * tt * .4, Y[1] - kt[0] * tt * .4], 0, [.5, .5, .8]), Vt.some(i => i.crop === "maize" || i.crop === "manioc" || i.crop === "beans") && it("dryingRack", [Y[0] + kt[1] * tt * .8, Y[1] - kt[0] * tt * .8], Zt + Math.PI / 2, [2.6, .8, 1.4]), et.next() < .5 && it("lantern", [Y[0] + kt[0] * tt * .8, Y[1] + kt[1] * tt * .8], 0, [.3, .3, 1.9]);
        for (const i of ht) i.kind === "nursery" && it("seedTray", zt(i, 0, i.depth / 2 + 1), i.angle + Math.PI / 2, [2, 1, .3]);
        if (v === "keepers" || v === "forestGarden" || et.next() < .15) {
            let i = et.int(2, 5);
            for (let u = 0; u < 60 && i > 0; u++) {
                const p = Z[Math.floor(et.next() * Z.length)];
                if ($[p] !== K.free) continue;
                const b = p % s;
                (!at[p - 1] || !at[p + 1] || !at[p - s] || !at[p + s] || b < 1) && (it("beehive", d(p), 0, [.5, .5, .7]), i--)
            }
        }
        if (et.next() < .5) {
            const i = Z[Math.floor(et.next() * Z.length)];
            $[i] === K.free && it("log", d(i), et.range(0, qt), [et.range(3, 6), .6, .6])
        }
        if (ht.some(i => i.kind === "coop") || et.next() < .5)
            for (let i = et.int(3, 7); i > 0; i--)
                for (let u = 0; u < 6; u++) {
                    const p = et.range(0, qt),
                        b = et.range(1, tt),
                        x = [Y[0] + Math.cos(p) * b, Y[1] + Math.sin(p) * b],
                        A = c(x[0], x[1]);
                    if (!(A < 0 || $[A] === K.building) && !(w(x[0], x[1]) < wt.animal + 1)) {
                        ue.push({
                            kind: "chicken",
                            at: x,
                            roams: 5,
                            shows: "yard"
                        });
                        break
                    }
                }
        ct && et.next() < .55 && ue.push({
            kind: "dog",
            at: zt(ct, 1.5, ct.depth / 2 + 1.5),
            roams: 8,
            shows: "yard"
        });
        const Ts = i => {
                const u = c(i.at[0], i.at[1]);
                return u >= 0 && w(i.at[0], i.at[1]) >= wt.animal && $[u] !== K.building
            },
            Os = ue.filter(i => i.kind === "duck" || Ts(i)),
            Ne = o.fork("people"),
            uo = ht.filter(i => i.role === "home").length,
            Cs = Math.max(1, uo * 2 + Ne.int(-1, 1)),
            Ls = v === "keepers" ? Ne.int(0, 1) : Ne.int(0, 2 + uo),
            Ws = [...new Set(Vt.map(i => i.crop))].filter(i => i !== "fallow"),
            qs = Ee.map(i => i.kind);
        let po = 0;
        for (const i of Vt) i.crop !== "fallow" && (po += i.area);
        const mo = c(an[0], an[1]),
            Ns = pe.find(i => i.kind === "well"),
            Ds = pe.find(i => i.kind === "pond"),
            ie = {
                version: 1,
                seed: t,
                size: l,
                character: v,
                name: "",
                house: an,
                facing: (Pt == null ? void 0 : Pt.angle) ?? q,
                clearing: {
                    outline: Mt(Z, r * .8),
                    area: At,
                    canopy: Yt(Tt.filter(i => i.kind === "forest" || i.kind === "emergent" || i.kind === "shade").length * 110 / Math.max(1, At), 0, .8)
                },
                yard: vs,
                buildings: ht,
                fields: Vt,
                orchards: Ee,
                trees: Tt,
                fences: Xe,
                paths: Bt,
                ponds: pe,
                props: Fe,
                animals: Os,
                levels: ae,
                household: {
                    adults: Cs,
                    children: Ls,
                    years: Ne.int(We ? 1 : 5, We ? 5 : 45),
                    living: ""
                },
                about: "",
                facts: {
                    clearedAcres: At / Ae,
                    tilledAcres: po / Ae,
                    crops: Ws,
                    fruit: qs,
                    water: k && W < 150 ? Sn(a.wet[j]) : Ns ? "well" : Ds ? "pond" : null,
                    toWater: k ? a.toWater[mo >= 0 ? mo : H] : 1 / 0,
                    aboveWater: k ? Math.max(0, a.rise[H]) : 0
                }
            };
        ie.name = jo(ie, o.fork("name"));
        const wo = Ro(ie);
        return ie.about = wo.about, ie.household.living = wo.living, ie
    }
    const N = {
            plain: 0,
            thatch: 1,
            palm: 2,
            tin: 3,
            cloth: 4,
            shingle: 5,
            plank: 6,
            bamboo: 7,
            wattle: 8,
            clay: 9,
            wood: 10,
            opening: 11,
            light: 12,
            stone: 13,
            logs: 14,
            fabric: 15,
            heap: 16,
            leaves: 17
        },
        Lo = {
            thatch: N.thatch,
            palm: N.palm,
            tin: N.tin,
            cloth: N.cloth,
            plank: N.shingle
        },
        Rn = {
            plank: N.plank,
            bamboo: N.bamboo,
            wattle: N.wattle,
            clay: N.clay,
            open: N.wood,
            rail: N.wood
        },
        D = (t, e, n) => [t ** 2.2, e ** 2.2, n ** 2.2],
        Wo = {
            thatch: [D(.45, .36, .23), D(.52, .43, .28), D(.38, .31, .21)],
            palm: [D(.47, .42, .27), D(.4, .37, .24), D(.53, .47, .3)],
            tin: [D(.54, .54, .52), D(.5, .33, .24), D(.56, .42, .33), D(.42, .47, .5)],
            cloth: [D(.28, .42, .55), D(.66, .62, .52), D(.35, .45, .33)],
            plank: [D(.36, .29, .22), D(.42, .34, .25)]
        },
        Pn = {
            plank: [D(.43, .33, .24), D(.5, .4, .3)],
            bamboo: [D(.58, .51, .34), D(.52, .47, .32)],
            wattle: [D(.53, .43, .32), D(.58, .47, .35)],
            clay: [D(.64, .5, .38), D(.8, .78, .72), D(.7, .62, .5)],
            open: [D(.36, .29, .22)],
            rail: [D(.36, .29, .22)]
        },
        qo = {
            thatch: .3,
            palm: .18,
            tin: 0,
            cloth: 0,
            plank: .05
        },
        vt = D(.33, .26, .19),
        ge = D(.09, .07, .06),
        Fn = D(.46, .4, .28),
        No = D(.5, .48, .42),
        Rt = .18;
    class Do {
        constructor() {
            U(this, "positions", []);
            U(this, "normals", []);
            U(this, "colours", []);
            U(this, "glow", []);
            U(this, "surface", []);
            U(this, "finishes", []);
            U(this, "glowing", 0);
            U(this, "finish", N.plain);
            U(this, "overhang", 0);
            U(this, "foot", 0);
            U(this, "top", 0);
            U(this, "centre", [0, 0, 0])
        }
        making(e, n, o, a = 0) {
            this.finish = e, this.foot = n, this.top = o, this.overhang = a
        }
        triangle(e, n, o, a) {
            const s = n[0] - e[0],
                r = n[1] - e[1],
                l = n[2] - e[2],
                h = o[0] - e[0],
                f = o[1] - e[1],
                m = o[2] - e[2];
            let d = r * m - l * f,
                c = l * h - s * m,
                k = s * f - r * h;
            const w = Math.hypot(d, c, k);
            if (w < 1e-9) return;
            d /= w, c /= w, k /= w;
            const [y, v, g] = this.centre, M = (e[0] + n[0] + o[0]) / 3 - y, S = (e[1] + n[1] + o[1]) / 3 - v, R = (e[2] + n[2] + o[2]) / 3 - g, H = [e, n, o];
            d * M + c * S + k * R < 0 && (d = -d, c = -c, k = -k, H.reverse());
            const I = Math.hypot(d, c),
                O = I < .3,
                B = O ? 1 : -c / I,
                _ = O ? 0 : d / I,
                Q = O ? 1 : 1 / I;
            for (const W of H) this.positions.push(W[0], W[1], W[2]), this.normals.push(d, c, k), this.colours.push(a[0], a[1], a[2]), this.glow.push(this.glowing), this.surface.push(W[0] * B + W[1] * _, O ? W[1] : W[2] * Q, (W[2] - this.foot) * Q, (this.top - W[2]) * Q), this.finishes.push(this.finish, this.overhang)
        }
        quad(e, n, o, a, s) {
            this.triangle(e, n, o, s), this.triangle(e, o, a, s)
        }
        box(e, n, o, a, s, r, l) {
            const h = this.corners(e, n, o, a);
            for (let f = 0; f < 4; f++) {
                const m = h[f],
                    d = h[(f + 1) % 4];
                this.quad([...m, s], [...d, s], [...d, r], [...m, r], l)
            }
            this.quad([...h[0], r], [...h[1], r], [...h[2], r], [...h[3], r], l)
        }
        corners(e, n, o, a) {
            const s = Math.cos(n),
                r = Math.sin(n),
                l = (h, f) => [e[0] + f * s - h * r, e[1] + f * r + h * s];
            return [l(-o / 2, -a / 2), l(-o / 2, a / 2), l(o / 2, a / 2), l(o / 2, -a / 2)]
        }
        cylinder(e, n, o, a, s, r, l, h = 12) {
            const f = this.ring(e, n, o, a, h);
            for (let m = 0; m < h; m++) {
                const d = f[m],
                    c = f[(m + 1) % h];
                this.quad([...d, s], [...c, s], [...c, r], [...d, r], l)
            }
        }
        beam(e, n, o, a, s = 6, r = o >= .1) {
            const l = n[0] - e[0],
                h = n[1] - e[1],
                f = n[2] - e[2],
                m = Math.hypot(l, h, f);
            if (m < 1e-6) return;
            const d = [l / m, h / m, f / m],
                c = Math.abs(d[2]) < .9 ? [0, 0, 1] : [1, 0, 0];
            let k = [d[1] * c[2] - d[2] * c[1], d[2] * c[0] - d[0] * c[2], d[0] * c[1] - d[1] * c[0]];
            const w = Math.hypot(k[0], k[1], k[2]);
            k = k.map(M => M / w);
            const y = [d[1] * k[2] - d[2] * k[1], d[2] * k[0] - d[0] * k[2], d[0] * k[1] - d[1] * k[0]],
                v = this.centre;
            this.centre = [(e[0] + n[0]) / 2, (e[1] + n[1]) / 2, (e[2] + n[2]) / 2];
            const g = (M, S) => {
                const R = S / s * Math.PI * 2,
                    H = Math.cos(R) * o,
                    I = Math.sin(R) * o;
                return [M[0] + k[0] * H + y[0] * I, M[1] + k[1] * H + y[1] * I, M[2] + k[2] * H + y[2] * I]
            };
            for (let M = 0; M < s; M++) {
                const S = g(e, M),
                    R = g(e, M + 1),
                    H = g(n, M),
                    I = g(n, M + 1);
                this.quad(S, R, I, H, a), r && (this.triangle(e, R, S, a), this.triangle(n, H, I, a))
            }
            this.centre = v
        }
        ring(e, n, o, a, s) {
            const r = Math.cos(n),
                l = Math.sin(n),
                h = [];
            for (let f = 0; f < s; f++) {
                const m = f / s * Math.PI * 2,
                    d = Math.cos(m) * o,
                    c = Math.sin(m) * a;
                h.push([e[0] + c * r - d * l, e[1] + c * l + d * r])
            }
            return h
        }
    }

    function En(t, e, n, o, a, s, r) {
        const {
            form: l,
            rise: h,
            overhang: f
        } = e.roof, m = f;
        if (l === "none") return;
        const d = Lo[e.roof.cover],
            c = qo[e.roof.cover],
            k = (W, j, P) => {
                if (!(c <= 0)) {
                    t.making(d, j - c, P);
                    for (const [E, q] of W) t.quad([...E, j - c], [...q, j - c], [...q, j], [...E, j], r)
                }
            };
        if (e.plan !== "rect" || l === "cone") {
            t.making(d, s - m * .3, s + h);
            const W = 14,
                j = t.ring(n, e.angle, o / 2 + m, a / 2 + m, W),
                P = [n[0], n[1], s + h];
            for (let E = 0; E < W; E++) {
                const q = j[E],
                    X = j[(E + 1) % W];
                t.triangle([...q, s - m * .3], [...X, s - m * .3], P, r)
            }
            k(j.map((E, q) => [E, j[(q + 1) % W]]), s - m * .3, s + h);
            return
        }
        const [w, y, v, g] = t.corners(n, e.angle, o + 2 * m, a + 2 * m), M = s - m * .35;
        if (l === "flat") {
            t.making(d, s, s + .25), t.box(n, e.angle, o + 2 * m, a + 2 * m, s, s + .25, r);
            return
        }
        if (t.making(d, M, s + h), l === "shed") {
            const W = s + h;
            t.quad([...w, W], [...y, M], [...v, M], [...g, W], r), t.triangle([...w, M], [...y, M], [...w, W], r), t.triangle([...g, W], [...v, M], [...g, M], r), k([
                [y, v]
            ], M, W);
            return
        }
        const S = (W, j) => [(W[0] + j[0]) / 2, (W[1] + j[1]) / 2],
            R = S(w, y),
            H = S(g, v),
            I = s + h;
        if (l === "gable") {
            t.quad([...y, M], [...v, M], [...H, I], [...R, I], r), t.quad([...g, M], [...w, M], [...R, I], [...H, I], r), k([
                [y, v],
                [g, w]
            ], M, I);
            const W = Pn[e.walls][0];
            t.making(Rn[e.walls], M, I), t.triangle([...w, M], [...y, M], [...R, I], W), t.triangle([...v, M], [...g, M], [...H, I], W);
            return
        }
        const O = Math.min(.5, (a + 2 * m) / (o + 2 * m) / 2),
            B = (W, j, P) => [W[0] + (j[0] - W[0]) * P, W[1] + (j[1] - W[1]) * P],
            _ = B(R, H, O),
            Q = B(R, H, 1 - O);
        t.quad([...y, M], [...v, M], [...Q, I], [..._, I], r), t.quad([...g, M], [...w, M], [..._, I], [...Q, I], r), t.triangle([...w, M], [...y, M], [..._, I], r), t.triangle([...v, M], [...g, M], [...Q, I], r), k([
            [w, y],
            [y, v],
            [v, g],
            [g, w]
        ], M, I)
    }

    function Bo(t, e, n, o) {
        const a = I => I[Math.floor(o.next() * I.length)],
            s = a(Wo[e.roof.cover]),
            r = a(Pn[e.walls]),
            l = e.floor,
            h = l + e.wall,
            f = e.plan !== "rect",
            m = e.veranda.depth,
            d = e.veranda.wrap,
            c = e.width,
            k = e.depth,
            w = d ? c + 2 * m : c,
            y = k + (d ? 2 * m : m),
            v = d ? 0 : m / 2,
            g = [Math.cos(e.angle), Math.sin(e.angle)],
            M = [e.at[0] + g[0] * v, e.at[1] + g[1] * v];
        t.centre = [e.at[0], e.at[1], Math.min(l, n) + .3];
        const S = e.base.kind !== "ground" && l - n > .4,
            R = e.roof.form === "none" ? 0 : e.roof.overhang;
        if (t.making(N.wood, n, l), S) {
            const I = f ? t.ring(e.at, e.angle, c / 2, k / 2, 6) : t.corners(M, e.angle, w - Rt, y - Rt);
            for (const O of I) t.box(O, e.angle, Rt, Rt, n - .3, l, vt);
            t.box(M, e.angle, w, y, l - .25, l, vt)
        } else m > 0 && !f && t.box(M, e.angle, w, y, n - .2, l + .1, vt);
        const H = S ? l : n;
        if (t.making(Rn[e.walls], H, h, R + (d ? m : 0)), e.walls === "open" || e.walls === "rail") {
            const I = f ? t.ring(e.at, e.angle, c / 2, k / 2, 6) : t.corners(e.at, e.angle, c - Rt, k - Rt);
            for (const O of I) t.box(O, e.angle, Rt, Rt, l, h, vt);
            e.walls === "rail" && !f && t.box(e.at, e.angle, c, k, l, l + 1, vt)
        } else if (f) {
            t.cylinder(e.at, e.angle, c / 2, k / 2, l, h, r), t.making(N.opening, l, h, R), t.glowing = e.role === "home" ? .6 : 0;
            const I = [e.at[0] + g[0] * (k / 2 + .03), e.at[1] + g[1] * (k / 2 + .03)];
            t.box(I, e.angle, .9, .06, l, l + Math.min(1.9, e.wall * .85), ge), t.glowing = 0
        } else {
            t.box(e.at, e.angle, c, k, Math.min(l, n), h, r);
            const I = (P, E) => {
                    const q = (E ? -1 : 1) * (k / 2 + .02);
                    return [e.at[0] + g[0] * q - g[1] * P, e.at[1] + g[1] * q + g[0] * P]
                },
                O = Math.min(1, c * .3),
                B = e.door * (c - O),
                _ = l + Math.min(2, e.wall * .85),
                Q = e.role === "home";
            t.making(N.opening, l, h, R), t.glowing = Q ? .35 : 0, t.box(I(B, !1), e.angle, O, .04, l, _, ge);
            const W = l + e.wall * .42,
                j = Math.min(W + .6, l + e.wall * .85);
            if (e.wall > 1.8 && j > W + .2) {
                const P = [];
                if (c > 3.2)
                    for (const E of [-c / 2 + .9, c / 2 - .9]) Math.abs(E - B) > O && P.push([E, !1]);
                c > 2.4 && P.push([(o.next() - .5) * (c - 2), !0]);
                for (const [E, q] of P) t.glowing = Q && o.next() < .65 ? 1 : 0, t.box(I(E, q), e.angle, .6, .04, W, j, ge)
            }
            if (e.lantern) {
                t.making(N.light, l, h, R), t.glowing = 2;
                const P = B + (O / 2 + .3) * (B > 0 ? -1 : 1);
                t.box(I(P, !1), e.angle, .2, .2, _ - .1, _ + .15, Fn)
            }
            t.glowing = 0
        }
        if (t.making(N.wood, l, h, R), m > 0 && !f) {
            const I = t.corners(M, e.angle, w - Rt, y - Rt);
            for (const O of [I[1], I[2]]) t.box(O, e.angle, Rt, Rt, l, h, vt)
        }
        f ? En(t, e, e.at, c, k, h, s) : En(t, e, M, w, y, h, s)
    }

    function Go(t, e, n) {
        for (const o of e.props) {
            if (o.kind !== "lantern" && o.kind !== "lightString") continue;
            const a = n(o.at[0], o.at[1]);
            if (t.centre = [o.at[0], o.at[1], a], o.kind === "lantern") {
                const d = a + Math.max(1.2, o.size[2]);
                t.glowing = 0, t.making(N.wood, a, d), t.box(o.at, 0, .1, .1, a - .2, d - .2, vt), t.making(N.light, a, d), t.glowing = 2, t.box(o.at, 0, .26, .26, d - .25, d + .05, Fn);
                continue
            }
            const s = o.size[0],
                r = o.size[2],
                l = Math.cos(o.angle),
                h = Math.sin(o.angle),
                f = d => [o.at[0] + l * s * (d - .5), o.at[1] + h * s * (d - .5)];
            t.glowing = 0, t.making(N.wood, a, a + r);
            for (const d of [0, 1]) {
                const [c, k] = f(d);
                t.centre = [c, k, n(c, k)], t.box([c, k], o.angle, .12, .12, n(c, k) - .2, a + r, vt)
            }
            t.glowing = 1.6, t.making(N.light, a, a + r);
            const m = Math.max(4, Math.round(s / .9));
            for (let d = 1; d < m; d++) {
                const c = d / m,
                    [k, w] = f(c),
                    y = Math.sin(Math.PI * c) * Math.min(.8, s * .06);
                t.centre = [k, w, a], t.box([k, w], o.angle, .14, .14, a + r - y - .14, a + r - y, No)
            }
        }
        t.glowing = 0
    }
    const Ke = D(.27, .21, .16),
        ne = D(.55, .43, .3),
        $o = D(.5, .45, .37),
        Uo = D(.42, .3, .2),
        _o = D(.22, .16, .11),
        Ko = D(.5, .48, .44),
        zo = D(.62, .36, .22),
        Tn = D(.16, .14, .13),
        On = D(.6, .6, .58),
        Qo = D(.3, .24, .15),
        Cn = D(.16, .27, .1),
        Se = D(.62, .52, .3),
        Yo = D(.55, .55, .5),
        ze = [D(.85, .83, .78), D(.7, .24, .18), D(.25, .4, .62), D(.83, .66, .24), D(.32, .52, .36), D(.6, .35, .55)];

    function Jo(t, e, n, o, a) {
        for (const s of e.props) {
            const [r, l, h] = s.size, f = Math.cos(s.angle), m = Math.sin(s.angle), d = (g, M) => [s.at[0] + f * g - m * M, s.at[1] + m * g + f * M], c = n(s.at[0], s.at[1]), k = s.afloat ? Math.max(c, o) : c, w = (g, M, S) => [...d(g, M), S], y = (g, M, S, R = .05) => {
                const [H, I] = d(g, M);
                t.making(N.wood, n(H, I), S), t.beam([H, I, n(H, I) - .2], [H, I, S], R, vt, 5)
            };
            t.centre = [s.at[0], s.at[1], k + .05], t.glowing = 0;
            const v = g => g[Math.floor(a.next() * g.length)];
            switch (s.kind) {
                case "canoe": {
                    const g = k + .05,
                        M = Math.max(.35, h),
                        S = [0, .12, .35, .65, .88, 1],
                        R = H => l / 2 * Math.sin(Math.PI * H) ** .6;
                    t.making(N.wood, g - .1, g + M), t.centre = [s.at[0], s.at[1], g + M * .6];
                    for (let H = 0; H < S.length - 1; H++) {
                        const I = S[H],
                            O = S[H + 1],
                            B = (I - .5) * r,
                            _ = (O - .5) * r;
                        for (const Q of [-1, 1]) t.quad(w(B, Q * R(I), g + M), w(_, Q * R(O), g + M), w(_, 0, g - .1), w(B, 0, g - .1), Uo);
                        t.quad(w(B, -R(I) * .8, g + M * .5), w(_, -R(O) * .8, g + M * .5), w(_, R(O) * .8, g + M * .5), w(B, R(I) * .8, g + M * .5), _o)
                    }
                    break
                }
                case "jetty": {
                    const g = Math.max(c, o) + .45;
                    t.making(N.wood, g - .1, g), t.box(s.at, s.angle, l, r, g - .1, g, $o);
                    for (let M = -r / 2 + .3; M <= r / 2; M += 2)
                        for (const S of [-l / 2 + .1, l / 2 - .1]) y(M, S, g);
                    break
                }
                case "woodpile": {
                    t.making(N.logs, c, c + h), t.box(s.at, s.angle, l, r, c, c + h, ne);
                    break
                }
                case "washingLine": {
                    const g = Math.max(1.7, h);
                    y(-r / 2, 0, c + g), y(r / 2, 0, c + g), t.making(N.wood, c, c + g), t.beam(w(-r / 2, 0, c + g - .1), w(r / 2, 0, c + g - .1), .015, vt, 3), t.making(N.fabric, c, c + g), t.centre = [...d(0, -1), c + g];
                    for (let M = -r / 2 + .5; M < r / 2 - .6; M += .4 + a.next() * .5) {
                        const S = .4 + a.next() * .5,
                            R = .4 + a.next() * .5,
                            H = c + g - .1;
                        t.quad(w(M, 0, H), w(M + S, 0, H), w(M + S, .02, H - R), w(M, .02, H - R), v(ze)), M += S
                    }
                    break
                }
                case "hearth": {
                    t.making(N.stone, c, c + .25);
                    for (let g = 0; g < 7; g++) {
                        const M = g / 7 * Math.PI * 2,
                            S = [s.at[0] + Math.cos(M) * .55, s.at[1] + Math.sin(M) * .55];
                        t.centre = [S[0], S[1], c], t.box(S, M, .26, .22, c - .05, c + .18 + a.next() * .08, Ko)
                    }
                    t.centre = [s.at[0], s.at[1], c - .2], t.making(N.heap, c, c + .1), t.glowing = 1.4, t.cylinder(s.at, 0, .35, .35, c - .05, c + .06, Tn, 8), t.box(s.at, 0, .6, .6, c + .05, c + .06, Tn), t.glowing = 0;
                    break
                }
                case "dryingRack":
                case "fishRack": {
                    const g = Math.max(1.4, h);
                    for (const S of [-r / 2, r / 2]) y(S, 0, c + g);
                    t.making(N.wood, c, c + g), t.beam(w(-r / 2, 0, c + g), w(r / 2, 0, c + g), .04, vt, 4);
                    const M = s.kind === "fishRack";
                    t.making(M ? N.plain : N.thatch, c, c + g);
                    for (let S = -r / 2 + .3; S < r / 2 - .2; S += M ? .25 : .4) {
                        const [R, H] = d(S, 0);
                        t.centre = [R, H, c + g - .3], t.box([R, H], s.angle, M ? .08 : .2, M ? .03 : .2, c + g - (M ? .45 : .7), c + g - .04, M ? Yo : Se)
                    }
                    break
                }
                case "waterJar": {
                    t.making(N.clay, c, c + .6), t.cylinder(s.at, 0, .24, .24, c, c + .55, zo, 8), t.making(N.opening, c, c + .6), t.box(s.at, 0, .28, .28, c + .55, c + .56, ge);
                    break
                }
                case "mortar": {
                    t.making(N.wood, c, c + .5), t.cylinder(s.at, 0, .2, .2, c, c + .5, Ke, 8), t.box(s.at, 0, .36, .36, c + .5, c + .5, Ke), t.beam([s.at[0], s.at[1], c + .45], [s.at[0] + .05, s.at[1], c + 1.5], .04, ne, 4);
                    break
                }
                case "bench": {
                    t.making(N.wood, c, c + .45), t.box(s.at, s.angle, .35, Math.max(1.2, r), c + .4, c + .46, ne);
                    for (const g of [-.45, .45]) {
                        const [M, S] = d(g * Math.max(1.2, r), 0);
                        t.box([M, S], s.angle, .3, .08, c, c + .4, vt)
                    }
                    break
                }
                case "hammock": {
                    for (const R of [-r / 2, r / 2]) y(R, 0, c + 1.4 + .2);
                    t.making(N.fabric, c, c + 1.4);
                    const M = v(ze),
                        S = 8;
                    for (let R = 0; R < S; R++) {
                        const H = (R / S - .5) * r * .85,
                            I = ((R + 1) / S - .5) * r * .85,
                            O = B => c + 1.4 - Math.cos(Math.PI * B / (r * .85)) * .6;
                        t.quad(w(H, -.45, O(H) + .05), w(I, -.45, O(I) + .05), w(I, .45, O(I) + .05), w(H, .45, O(H) + .05), M)
                    }
                    break
                }
                case "fishTrap": {
                    const g = k;
                    t.making(N.wattle, g - .3, g + .4), t.cylinder(s.at, s.angle, .3, .3, g - .3, g + .3, Se, 8), y(0, .35, g + .8);
                    break
                }
                case "beehive": {
                    y(0, 0, c + .8, .06), t.making(N.bamboo, c + .8, c + 1.25), t.cylinder(s.at, 0, .2, .2, c + .8, c + 1.25, ne, 8), t.making(N.thatch, c + 1.2, c + 1.55), t.centre = [s.at[0], s.at[1], c + 1.2];
                    const g = t.ring(s.at, 0, .32, .32, 8);
                    for (let M = 0; M < 8; M++) t.triangle([...g[M], c + 1.2], [...g[(M + 1) % 8], c + 1.2], [s.at[0], s.at[1], c + 1.55], Se);
                    break
                }
                case "scarecrow": {
                    y(0, 0, c + 1.8, .04), t.making(N.wood, c, c + 1.8), t.beam(w(0, -.6, c + 1.4), w(0, .6, c + 1.4), .03, vt, 4), t.making(N.fabric, c, c + 1.8), t.box(s.at, s.angle, .45, .2, c + .9, c + 1.45, v(ze)), t.making(N.thatch, c + 1.6, c + 1.95), t.cylinder(s.at, 0, .25, .25, c + 1.75, c + 1.8, Se, 8);
                    break
                }
                case "log": {
                    const g = Math.max(.2, l / 2),
                        M = d(-r / 2, 0),
                        S = d(r / 2, 0);
                    t.making(N.wood, c, c + 2 * g), t.beam([...M, n(M[0], M[1]) + g * .8], [...S, n(S[0], S[1]) + g * .8], g, Ke, 7);
                    break
                }
                case "trough": {
                    t.making(N.wood, c, c + h), t.box(s.at, s.angle, l, r, c, c + h, vt), t.making(N.opening, c, c + h), t.box(s.at, s.angle, l * .7, r * .9, c + h, c + h + .005, ge);
                    break
                }
                case "compost": {
                    t.making(N.heap, c, c + .7);
                    const g = t.ring(s.at, 0, .9, .75, 9),
                        M = [s.at[0], s.at[1], c + .7];
                    for (let S = 0; S < 9; S++) t.triangle([...g[S], c - .05], [...g[(S + 1) % 9], c - .05], M, Qo);
                    break
                }
                case "rainTank": {
                    t.making(N.tin, c, c + 1.2), t.cylinder(s.at, 0, .45, .45, c, c + 1.2, On, 10), t.box(s.at, 0, .9, .9, c + 1.2, c + 1.21, On);
                    break
                }
                case "seedTray": {
                    t.making(N.wood, c, c + .8), t.box(s.at, s.angle, .6, Math.max(1, r), c + .6, c + .75, ne), t.making(N.leaves, c, c + .9), t.box(s.at, s.angle, .5, Math.max(1, r) * .9, c + .75, c + .85, Cn);
                    for (const g of [-.4, .4]) y(g * Math.max(1, r), 0, c + .6);
                    break
                }
            }
        }
        t.glowing = 0
    }

    function Vo(t, e, n) {
        for (const o of e.fences) {
            const a = o.closed ? [...o.line, o.line[0]] : o.line;
            for (let s = 0; s + 1 < a.length; s++) {
                const r = a[s],
                    l = a[s + 1],
                    h = Math.hypot(l[0] - r[0], l[1] - r[1]);
                if (h < .05) continue;
                const f = Math.max(1, Math.round(h / 2));
                for (let m = 0; m < f; m++) {
                    const d = m / f,
                        c = (m + 1) / f,
                        k = [r[0] + (l[0] - r[0]) * d, r[1] + (l[1] - r[1]) * d],
                        w = [r[0] + (l[0] - r[0]) * c, r[1] + (l[1] - r[1]) * c],
                        y = [(k[0] + w[0]) / 2, (k[1] + w[1]) / 2];
                    if (o.gate && Math.hypot(y[0] - o.gate[0], y[1] - o.gate[1]) < 1) continue;
                    const v = n(k[0], k[1]),
                        g = n(w[0], w[1]),
                        M = o.height,
                        S = Math.hypot(w[0] - k[0], w[1] - k[1]) || 1;
                    if (t.centre = [y[0] - (w[1] - k[1]) / S, y[1] + (w[0] - k[0]) / S, (v + g) / 2 - 1], o.kind === "hedge") {
                        t.making(N.leaves, Math.min(v, g), Math.max(v, g) + M);
                        const R = Math.atan2(w[1] - k[1], w[0] - k[0]);
                        t.box(y, R, .8, Math.hypot(w[0] - k[0], w[1] - k[1]) + .3, Math.min(v, g) - .1, (v + g) / 2 + M, Cn);
                        continue
                    }
                    if (t.making(N.wood, v, v + M), t.beam([k[0], k[1], v - .2], [k[0], k[1], v + M], .05, vt, 5), o.kind === "rail")
                        for (const R of [.45, .9]) t.beam([k[0], k[1], v + M * R], [w[0], w[1], g + M * R], .035, ne, 4);
                    else t.making(N.wattle, Math.min(v, g), Math.max(v, g) + M), t.quad([k[0], k[1], v - .05], [w[0], w[1], g - .05], [w[0], w[1], g + M], [k[0], k[1], v + M], D(.37, .31, .23))
                }
            }
        }
    }

    function Xo(t) {
        return !(t.base.kind === "tree" && t.kind === "canopyPlatform")
    }

    function Zo(t, e, n = -1 / 0) {
        const o = new Do,
            a = new Ft(t.seed ^ 1540483477).fork("mesh"),
            s = [],
            r = (h, f) => {
                for (let m = s.length / 2; m < o.positions.length / 3; m++) {
                    const [d, c, k] = o.positions.slice(m * 3, m * 3 + 3);
                    s.push(h, k - (f ?? e(d, c)))
                }
            };
        t.buildings.forEach((h, f) => {
            if (!Xo(h)) return;
            const m = e(h.at[0], h.at[1]);
            Bo(o, h, m, a.fork(h.id)), r(f, m)
        });
        const l = t.buildings.length;
        return Go(o, t, e), r(l), Jo(o, t, e, n, a.fork("props")), r(l + 1), Vo(o, t, e), r(l + 2), {
            parts: new Float32Array(s),
            positions: new Float32Array(o.positions),
            normals: new Float32Array(o.normals),
            colours: new Float32Array(o.colours),
            glow: new Float32Array(o.glow),
            surface: new Float32Array(o.surface),
            finish: new Float32Array(o.finishes)
        }
    }
    const ts = [...Object.keys(he), "orchard"];

    function Ln(t, e) {
        const n = (e % Math.PI + Math.PI) % Math.PI / Math.PI;
        return 1 + ts.indexOf(t) * 64 + Math.round(n * 64) % 64
    }

    function Wn(t, e, n, o) {
        const a = o[0] - n[0],
            s = o[1] - n[1],
            r = a * a + s * s,
            l = r > 0 ? Math.max(0, Math.min(1, ((t - n[0]) * a + (e - n[1]) * s) / r)) : 0,
            h = n[0] + a * l - t,
            f = n[1] + s * l - e;
        return Math.sqrt(h * h + f * f)
    }

    function es(t, e, n) {
        let o = 1 / 0;
        for (let a = 0; a < n.length; a++) o = Math.min(o, Wn(t, e, n[a], n[(a + 1) % n.length]));
        return o
    }

    function Qe(t, e, n) {
        if (n.length < 3) return 1 / 0;
        const o = es(t, e, n);
        return kn(t, e, n) ? -o : o
    }
    const He = (t, e = 0) => {
            let n = 1 / 0,
                o = 1 / 0,
                a = -1 / 0,
                s = -1 / 0;
            for (const [r, l] of t) n = Math.min(n, r), o = Math.min(o, l), a = Math.max(a, r), s = Math.max(s, l);
            return {
                x0: n - e,
                y0: o - e,
                x1: a + e,
                y1: s + e
            }
        },
        je = (t, e, n) => Math.hypot(Math.max(n.x0 - t, 0, t - n.x1), Math.max(n.y0 - e, 0, e - n.y1)),
        oe = 64;

    function qn(t, e) {
        const n = new Float32Array(e * e * 4),
            o = t.size / e,
            a = [...t.fields.map(f => ({
                outline: f.outline,
                code: Ln(f.crop, f.rows.angle)
            })), ...t.orchards.map(f => ({
                outline: f.outline,
                code: Ln("orchard", 0)
            }))].filter(f => f.outline.length >= 3).map(f => ({
                ...f,
                box: He(f.outline)
            })),
            s = t.paths.filter(f => f.height <= 0 && f.kind !== "ropeWalk" && f.line.length > 1).map(f => ({
                ...f,
                box: He(f.line, f.width)
            })),
            r = t.yard.length >= 3 ? t.yard : null,
            l = r ? He(r) : null,
            h = He(t.clearing.outline);
        for (let f = 0; f < e; f++)
            for (let m = 0; m < e; m++) {
                const d = (m + .5) * o,
                    c = (f + .5) * o,
                    k = (f * e + m) * 4;
                n[k] = je(d, c, h) > oe ? oe : Qe(d, c, t.clearing.outline);
                let w = oe;
                r && l && je(d, c, l) < oe && (w = Qe(d, c, r));
                for (const g of s)
                    if (!(je(d, c, g.box) > w))
                        for (let M = 0; M + 1 < g.line.length; M++) w = Math.min(w, Wn(d, c, g.line[M], g.line[M + 1]) - g.width / 2);
                n[k + 1] = w;
                let y = oe,
                    v = 0;
                for (const g of a) {
                    if (je(d, c, g.box) > y) continue;
                    const M = Qe(d, c, g.outline);
                    M < y && (y = M, v = g.code)
                }
                n[k + 2] = y, n[k + 3] = y < oe ? v : 0
            }
        return n
    }
    const Nn = [
        [
            [1, 0, 0],
            [0, 0, -1],
            [0, -1, 0]
        ],
        [
            [-1, 0, 0],
            [0, 0, 1],
            [0, -1, 0]
        ],
        [
            [0, 1, 0],
            [1, 0, 0],
            [0, 0, 1]
        ],
        [
            [0, -1, 0],
            [1, 0, 0],
            [0, 0, -1]
        ],
        [
            [0, 0, 1],
            [1, 0, 0],
            [0, -1, 0]
        ],
        [
            [0, 0, -1],
            [-1, 0, 0],
            [0, -1, 0]
        ]
    ];

    function Dn(t) {
        const e = Math.cos(t);
        return e / Math.sqrt(1 + e * e)
    }

    function ns(t) {
        const e = Math.PI / 12 * t;
        return e + Math.atan2(Math.sin(e), Math.SQRT2 - Math.cos(e))
    }

    function os(t) {
        return 12 / Math.PI * (t - Math.asin(Math.sin(t) / Math.SQRT2))
    }

    function Bn(t, e, n, o = [0, 0, 0]) {
        const [a, s, r] = Nn[t], l = Math.abs(e) >= Math.abs(n), h = Math.abs(l ? e : n);
        if (h < 1e-12) return o[0] = a[0], o[1] = a[1], o[2] = a[2], o;
        const f = l ? s : r,
            m = l ? r : s,
            d = (l ? e : n) < 0 ? -1 : 1,
            c = ns((l ? n : e) / h),
            k = 1 - h * h * (1 - Dn(c)),
            w = Math.sqrt(Math.max(0, 1 - k * k)),
            y = Math.cos(c) * d,
            v = Math.sin(c);
        for (let g = 0; g < 3; g++) o[g] = a[g] * k + (f[g] * y + m[g] * v) * w;
        return o
    }

    function Gn(t, e, n, o) {
        const [a, s, r] = Nn[t], l = Math.hypot(e, n, o), h = (e * a[0] + n * a[1] + o * a[2]) / l, f = (e * s[0] + n * s[1] + o * s[2]) / l, m = (e * r[0] + n * r[1] + o * r[2]) / l;
        if (Math.abs(f) < 1e-12 && Math.abs(m) < 1e-12) return [0, 0];
        const d = Math.abs(f) >= Math.abs(m),
            c = d ? f : m,
            w = Math.atan2(d ? m : f, Math.abs(c)),
            y = Math.sqrt((1 - h) / (1 - Dn(w))),
            v = os(w),
            g = c < 0 ? -y : y;
        return d ? [g, v * y] : [v * y, g]
    }

    function ss(t, e, n) {
        const o = Math.abs(t),
            a = Math.abs(e),
            s = Math.abs(n);
        return o >= a && o >= s ? t > 0 ? 0 : 1 : a >= s ? e > 0 ? 2 : 3 : n > 0 ? 4 : 5
    }
    const Re = (t, e) => (e + 1) / 2 * t.spec.faceSize + t.apron - .5,
        pt = 1024;
    class as {
        constructor(e) {
            U(this, "planet");
            U(this, "radius");
            U(this, "size");
            U(this, "cell");
            U(this, "vertical", 1);
            U(this, "keep");
            U(this, "forest");
            U(this, "stamps", new Map);
            U(this, "version", 0);
            this.planet = e, this.radius = e.radius, this.size = e.size, this.cell = e.spec.faceAcres / e.spec.faceSize, this.keep = e.faces.map(() => new Uint8Array(pt * pt).fill(255)), this.forest = e.faces.map(() => new Uint8Array(pt * pt).fill(255))
        }
        setStamp(e, n) {
            const o = this.stamps.get(e);
            n ? this.stamps.set(e, n) : this.stamps.delete(e);
            const a = new Set;
            for (const s of [o, n]) s && (this.restamp(s.face, s.x0, s.y0, s.x1, s.y1), a.add(s.face));
            return a
        }
        paintForest(e, n, o, a = !1) {
            const s = new Set,
                r = pt / this.size,
                l = n / this.cell,
                h = [0, 0, 0];
            for (let f = 0; f < 6; f++) {
                const m = Bn(f, 0, 0);
                if (e[0] * m[0] + e[1] * m[1] + e[2] * m[2] < .4) continue;
                const [d, c] = Gn(f, e[0], e[1], e[2]), k = Re(this.planet, d), w = Re(this.planet, c), y = Math.floor((k - l * 1.6 + .5) * r), v = Math.ceil((k + l * 1.6 + .5) * r), g = Math.floor((w - l * 1.6 + .5) * r), M = Math.ceil((w + l * 1.6 + .5) * r);
                if (v < 0 || M < 0 || y >= pt || g >= pt) continue;
                const S = this.forest[f];
                for (let R = Math.max(0, g); R <= Math.min(pt - 1, M); R++)
                    for (let H = Math.max(0, y); H <= Math.min(pt - 1, v); H++) {
                        this.direction(f, (H + .5) / r - .5, (R + .5) / r - .5, h);
                        const I = h[0] * e[0] + h[1] * e[1] + h[2] * e[2],
                            O = Math.acos(Math.min(1, I)) * this.radius;
                        if (O > n) continue;
                        const B = O / n,
                            _ = a ? 1 - Math.min(1, Math.max(0, (B - .85) / .15)) : 1 - B * B,
                            Q = R * pt + H;
                        S[Q] = Math.max(0, Math.min(255, S[Q] + o * _ * 255))
                    }
                this.restamp(f, y, g, v, M), s.add(f)
            }
            return s
        }
        restamp(e, n, o, a, s) {
            this.version++;
            const r = this.keep[e],
                l = this.forest[e],
                h = [...this.stamps.values()].filter(f => f.face === e && f.x1 >= n && f.x0 <= a && f.y1 >= o && f.y0 <= s);
            for (let f = Math.max(0, o); f <= Math.min(pt - 1, s); f++)
                for (let m = Math.max(0, n); m <= Math.min(pt - 1, a); m++) {
                    let d = l[f * pt + m] / 255;
                    for (const c of h) m < c.x0 || m > c.x1 || f < c.y0 || f > c.y1 || (d *= c.value(m, f));
                    r[f * pt + m] = Math.round(Math.max(0, Math.min(1, d)) * 255)
                }
        }
        locate(e, n, o, a = {
            face: 0,
            i: 0,
            j: 0
        }) {
            const s = ss(e, n, o),
                [r, l] = Gn(s, e, n, o);
            return a.face = s, a.i = Re(this.planet, r), a.j = Re(this.planet, l), a
        }
        direction(e, n, o, a = [0, 0, 0]) {
            const {
                apron: s,
                spec: r
            } = this.planet, l = (n + .5 - s) / r.faceSize * 2 - 1, h = (o + .5 - s) / r.faceSize * 2 - 1;
            return Bn(e, l, h, a)
        }
        land(e, n) {
            return this.read(this.planet.faces[e.face].land, 4, n, e)
        }
        water(e, n) {
            return this.read(this.planet.faces[e.face].water, 4, n, e)
        }
        cover(e, n) {
            return this.read(this.planet.faces[e.face].cover, 4, n, e) / 255
        }
        kept(e) {
            const n = this.keep[e.face],
                o = pt / this.size,
                a = Math.max(0, Math.min(pt - 1, Math.floor((e.i + .5) * o))),
                s = Math.max(0, Math.min(pt - 1, Math.floor((e.j + .5) * o)));
            return n[s * pt + a] / 255
        }
        read(e, n, o, {
            i: a,
            j: s
        }) {
            const r = this.size,
                l = Math.max(0, Math.min(r - 1.001, a)),
                h = Math.max(0, Math.min(r - 1.001, s)),
                f = Math.floor(l),
                m = Math.floor(h),
                d = l - f,
                c = h - m,
                k = (m * r + f) * n + o,
                w = e[k],
                y = e[k + n],
                v = e[k + r * n],
                g = e[k + r * n + n];
            return (w * (1 - d) + y * d) * (1 - c) + (v * (1 - d) + g * d) * c
        }
        height(e, n, o) {
            return this.land(this.locate(e, n, o), 0)
        }
        surface(e, n, o) {
            const a = this.height(e, n, o);
            return this.radius + Math.max(a, 0) * this.vertical / gt
        }
    }
    const rs = 1500;

    function is(t) {
        const e = t.size,
            n = t.spec.faceAcres / t.spec.faceSize;
        return t.faces.map(o => {
            const a = new Int8Array(e * e).fill(-1),
                s = new Uint8Array(e * e),
                r = [],
                l = [],
                h = f => o.land[f * 4 + 1] < 0;
            for (let f = 0; f < e * e; f++) {
                if (!h(f) || s[f]) continue;
                for (l.length = 0, r.push(f), s[f] = 1; r.length;) {
                    const d = r.pop();
                    l.push(d);
                    const c = d % e,
                        k = (d - c) / e,
                        w = y => {
                            h(y) && !s[y] && (s[y] = 1, r.push(y))
                        };
                    c > 0 && w(d - 1), c < e - 1 && w(d + 1), k > 0 && w(d - e), k < e - 1 && w(d + e)
                }
                const m = l.length * n * n < rs ? 1 : 0;
                for (const d of l) a[d] = m
            }
            return a
        })
    }

    function cs(t, e, n, o) {
        const {
            apron: a
        } = t.planet, s = n - a + .5, r = o - a + .5, l = Math.floor(s), h = Math.floor(r), f = s - l, m = r - h, d = {
            face: e,
            i: 0,
            j: 0
        }, c = (g, M) => (d.i = g + a - .5, d.j = M + a - .5, Math.max(t.land(d, 0), 0)), k = c(l, h), w = c(l + 1, h), y = c(l, h + 1);
        if (f + m <= 1) return k + (w - k) * f + (y - k) * m;
        const v = c(l + 1, h + 1);
        return v + (y - v) * (1 - f) + (w - v) * (1 - m)
    }

    function ls(t, e, n, o, a, s, r = (l, h) => cs(t, n, l, h)) {
        const l = 1 / (gt * t.cell),
            h = w => o + (w - s / 2) * l,
            f = w => a + (w - s / 2) * l,
            m = t.size,
            d = e[n],
            c = {
                face: n,
                i: 0,
                j: 0
            },
            k = (w, y) => (c.i = h(w), c.j = f(y), c);
        return {
            size: s,
            height: (w, y) => r(h(w), f(y)),
            water: (w, y) => {
                const v = k(w, y),
                    g = t.land(v, 1),
                    M = t.water(v, 0);
                if (g >= 0 && M >= 0) return null;
                if (M < g) return "river";
                const S = Math.min(m - 1, Math.max(0, Math.round(v.j))) * m + Math.min(m - 1, Math.max(0, Math.round(v.i)));
                return d[S] === 1 ? "lake" : "sea"
            },
            shore: (w, y) => {
                const v = k(w, y);
                return Math.min(t.land(v, 1), t.water(v, 0)) * gt
            },
            canopy: (w, y) => t.cover(k(w, y), 0),
            rock: (w, y) => t.cover(k(w, y), 3)
        }
    }
    const hs = 13 / 2 / gt,
        fs = (t, e) => Math.abs(t) - Math.max(e * .5, hs),
        gs = 7.5,
        Nt = {
            shoulder: 1.25,
            cut: 1,
            fill: .67,
            steep: 1.5,
            reach: 30,
            near: 8,
            far: 14
        },
        $n = (t, e, n) => {
            const o = Math.min(1, Math.max(0, (n - t) / (e - t)));
            return o * o * (3 - 2 * o)
        };

    function se(t, e, n, o, a, s, r) {
        const l = a - n,
            h = s - o,
            f = l * l + h * h,
            m = f > 0 ? Math.max(0, Math.min(1, ((t - n) * l + (e - o) * h) / f)) : 0;
        return r.t = m, r.d = Math.hypot(n + l * m - t, o + h * m - e), r
    }
    const Jt = (t, e, n, o, a, s) => (n - t) * (s - e) - (o - e) * (a - t);

    function ds(t, e, n, o, a, s, r, l) {
        const h = Jt(t, e, n, o, a, s),
            f = Jt(t, e, n, o, r, l),
            m = Jt(a, s, r, l, t, e),
            d = Jt(a, s, r, l, n, o);
        return h * f <= 0 && m * d <= 0
    }

    function us(t, e, n, o, a) {
        const [s, r, l, h, f, m] = a, d = (w, y) => {
            const v = Jt(s, r, l, h, w, y),
                g = Jt(l, h, f, m, w, y),
                M = Jt(f, m, s, r, w, y);
            return v >= 0 && g >= 0 && M >= 0 || v <= 0 && g <= 0 && M <= 0
        };
        if (d(t, e) || d(n, o)) return 0;
        const c = {
            d: 0,
            t: 0
        };
        let k = 1 / 0;
        for (let w = 0; w < 3; w++) {
            const y = a[w * 2],
                v = a[w * 2 + 1],
                g = a[(w + 1) % 3 * 2],
                M = a[(w + 1) % 3 * 2 + 1];
            if (ds(t, e, n, o, y, v, g, M)) return 0;
            k = Math.min(k, se(y, v, t, e, n, o, c).d, se(t, e, y, v, g, M, c).d, se(n, o, y, v, g, M, c).d)
        }
        return k
    }
    const de = class de {
        constructor(e, n, o) {
            U(this, "n");
            U(this, "side");
            U(this, "step");
            U(this, "version", 0);
            U(this, "naturalHeights", null);
            U(this, "gradedHeights", null);
            U(this, "lines", new Map);
            U(this, "cells", new Map);
            U(this, "naturalAt");
            U(this, "waterFrom");
            U(this, "f", {
                d: 0,
                t: 0
            });
            this.n = Math.round(e / gs), this.side = this.n + 1, this.step = e / this.n, this.naturalAt = n, this.waterFrom = o
        }
        get natural() {
            return this.naturalHeights ?? (this.naturalHeights = new Float32Array(this.side * this.side).fill(NaN))
        }
        get graded() {
            return this.gradedHeights ?? (this.gradedHeights = new Float32Array(this.side * this.side).fill(NaN))
        }
        get any() {
            return this.lines.size > 0
        }
        naturalOf(e) {
            let n = this.natural[e];
            if (n !== n) {
                const o = e % this.side,
                    a = (e - o) / this.side;
                n = this.naturalAt(o * this.step, a * this.step), this.natural[e] = n, n = this.natural[e]
            }
            return n
        }
        vertex(e) {
            if (!this.gradedHeights) return this.naturalOf(e);
            const n = this.gradedHeights[e];
            return n === n ? n : this.naturalOf(e)
        }
        isGraded(e) {
            if (!this.gradedHeights) return !1;
            const n = this.gradedHeights[e];
            return n === n
        }
        at(e, n) {
            if (!this.lines.size) return NaN;
            const o = this.n,
                a = e / this.step,
                s = n / this.step;
            if (a < 0 || s < 0 || a > o || s > o) return NaN;
            const r = Math.min(o - 1, Math.floor(a)),
                l = Math.min(o - 1, Math.floor(s)),
                h = a - r,
                f = s - l,
                m = this.side,
                d = l * m + r,
                c = this.graded;
            if (h + f < 1) {
                const S = c[d],
                    R = c[d + 1],
                    H = c[d + m];
                if (S !== S && R !== R && H !== H) return NaN;
                const I = S === S ? S : this.naturalOf(d),
                    O = R === R ? R : this.naturalOf(d + 1),
                    B = H === H ? H : this.naturalOf(d + m);
                return I + h * (O - I) + f * (B - I)
            }
            const k = c[d + m + 1],
                w = c[d + m],
                y = c[d + 1];
            if (k !== k && w !== w && y !== y) return NaN;
            const v = k === k ? k : this.naturalOf(d + m + 1),
                g = w === w ? w : this.naturalOf(d + m),
                M = y === y ? y : this.naturalOf(d + 1);
            return v + (1 - h) * (g - v) + (1 - f) * (M - v)
        }
        set(e, n) {
            const o = this.lines.get(e);
            let a = o ? o.box : null;
            if (o && this.lines.delete(e), n && n.points.length >= 2) {
                const s = [];
                let r = 1 / 0,
                    l = 1 / 0,
                    h = -1 / 0,
                    f = -1 / 0;
                for (let m = 0; m < n.points.length; m++) {
                    m > 0 && s.push(!n.bridge[m - 1] && !n.bridge[m]);
                    const [d, c] = n.points[m];
                    r = Math.min(r, d), l = Math.min(l, c), h = Math.max(h, d), f = Math.max(f, c)
                }
                if (s.some(Boolean)) {
                    const m = {
                        ...n,
                        on: s,
                        box: [r, l, h, f]
                    };
                    this.lines.set(e, m), a = a ? [Math.min(a[0], r), Math.min(a[1], l), Math.max(a[2], h), Math.max(a[3], f)] : m.box
                }
            }
            return a ? (this.index(), this.version++, this.regrade(a)) : null
        }
        window(e, n, o, a) {
            if (!this.gradedHeights) return null;
            const s = this.step,
                r = this.n,
                l = Math.max(0, Math.floor(e / s)),
                h = Math.max(0, Math.floor(n / s)),
                f = Math.min(r, Math.ceil(o / s)),
                m = Math.min(r, Math.ceil(a / s));
            if (f < l || m < h) return null;
            const d = f - l + 1,
                c = m - h + 1,
                k = new Float32Array(d * c);
            let w = !1;
            for (let y = 0; y < c; y++)
                for (let v = 0; v < d; v++) {
                    const g = this.graded[(h + y) * this.side + l + v];
                    k[y * d + v] = g, g === g && (w = !0)
                }
            return w ? {
                i0: l,
                j0: h,
                w: d,
                h: c,
                heights: k
            } : null
        }
        load(e) {
            for (let n = 0; n < e.h; n++)
                for (let o = 0; o < e.w; o++) this.graded[(e.j0 + n) * this.side + e.i0 + o] = e.heights[n * e.w + o];
            this.lines.size || this.lines.set(-1, {
                points: [],
                heights: [],
                bridge: [],
                half: 0,
                on: [],
                box: [0, 0, 0, 0]
            }), this.version++
        }
        key(e, n) {
            return (e + 1024) * 4096 + (n + 1024)
        }
        index() {
            this.cells.clear();
            const e = de.CELL;
            for (const [n, o] of this.lines) {
                const a = o.points;
                for (let s = 1; s < a.length; s++) {
                    if (!o.on[s - 1]) continue;
                    const r = Math.floor(Math.min(a[s - 1][0], a[s][0]) / e),
                        l = Math.floor(Math.max(a[s - 1][0], a[s][0]) / e),
                        h = Math.floor(Math.min(a[s - 1][1], a[s][1]) / e),
                        f = Math.floor(Math.max(a[s - 1][1], a[s][1]) / e);
                    for (let m = h; m <= f; m++)
                        for (let d = r; d <= l; d++) {
                            const c = this.key(d, m),
                                k = this.cells.get(c);
                            k ? k.push([n, s]) : this.cells.set(c, [
                                [n, s]
                            ])
                        }
                }
            }
        }
        near(e, n, o, a) {
            a.length = 0;
            const s = de.CELL;
            for (let r = Math.floor((n - o) / s); r <= Math.floor((n + o) / s); r++)
                for (let l = Math.floor((e - o) / s); l <= Math.floor((e + o) / s); l++) {
                    const h = this.cells.get(this.key(l, r));
                    if (h)
                        for (const f of h) a.push(f)
                }
            return a
        }
        slopeAt(e, n) {
            const o = this.side,
                a = this.n,
                s = this.naturalOf(n * o + Math.max(0, e - 1)),
                r = this.naturalOf(n * o + Math.min(a, e + 1)),
                l = this.naturalOf(Math.max(0, n - 1) * o + e),
                h = this.naturalOf(Math.min(a, n + 1) * o + e),
                f = 2 * this.step;
            return Math.hypot(r - s, h - l) / f
        }
        regrade(e) {
            const n = this.step,
                o = this.n,
                a = this.side,
                s = Nt.reach + 2 * n,
                r = Math.max(0, Math.floor((e[0] - s) / n)),
                l = Math.max(0, Math.floor((e[1] - s) / n)),
                h = Math.min(o, Math.ceil((e[2] + s) / n)),
                f = Math.min(o, Math.ceil((e[3] + s) / n)),
                m = h - r + 1,
                d = f - l + 1,
                c = new Int32Array(m * d).fill(-1),
                k = new Float32Array(m * d).fill(1 / 0),
                w = [0, 0, 0, 0, 0, 0],
                y = this.f;
            for (const [I, O] of this.lines) {
                const B = s + O.half + 2 * n;
                if (O.box[2] < e[0] - B || O.box[0] > e[2] + B || O.box[3] < e[1] - B || O.box[1] > e[3] + B) continue;
                const _ = Math.max(.5, O.half - .25),
                    Q = O.points;
                for (let W = 1; W < Q.length; W++) {
                    if (!O.on[W - 1]) continue;
                    const [j, P] = Q[W - 1], [E, q] = Q[W], X = Math.max(0, r - 1, Math.floor((Math.min(j, E) - _) / n)), dt = Math.min(o - 1, h, Math.floor((Math.max(j, E) + _) / n)), It = Math.max(0, l - 1, Math.floor((Math.min(P, q) - _) / n)), Gt = Math.min(o - 1, f, Math.floor((Math.max(P, q) + _) / n));
                    for (let St = It; St <= Gt; St++)
                        for (let at = X; at <= dt; at++) {
                            const Ht = at * n,
                                At = St * n;
                            for (let $ = 0; $ < 2; $++)
                                if ($ === 0 ? (w[0] = Ht, w[1] = At, w[2] = Ht, w[3] = At + n, w[4] = Ht + n, w[5] = At) : (w[0] = Ht + n, w[1] = At + n, w[2] = Ht, w[3] = At + n, w[4] = Ht + n, w[5] = At), !(us(j, P, E, q, w) > _))
                                    for (let V = 0; V < 3; V++) {
                                        const Mt = Math.round(w[V * 2] / n),
                                            Z = Math.round(w[V * 2 + 1] / n);
                                        if (Mt < r || Mt > h || Z < l || Z > f) continue;
                                        const ht = (Z - l) * m + (Mt - r);
                                        se(Mt * n, Z * n, j, P, E, q, y), y.d < k[ht] && (k[ht] = y.d, c[ht] = I)
                                    }
                        }
                }
            }
            const v = [];
            let g = 1 / 0,
                M = 1 / 0,
                S = -1 / 0,
                R = -1 / 0;
            const H = Nt.reach;
            for (let I = l; I <= f; I++)
                for (let O = r; O <= h; O++) {
                    const B = I * a + O,
                        _ = (I - l) * m + (O - r),
                        Q = O * n,
                        W = I * n,
                        j = this.graded[B],
                        P = this.naturalOf(B);
                    let E = P,
                        q = 1 / 0;
                    const X = c[_];
                    if (X >= 0) E = this.levelOn(this.lines.get(X), Q, W), q = 0;
                    else {
                        let St = -1 / 0,
                            at = 1 / 0,
                            Ht = -1,
                            At = -1;
                        for (const [$, V] of this.near(Q, W, H, v)) {
                            const Mt = this.lines.get($),
                                Z = Mt.points[V - 1],
                                ht = Mt.points[V];
                            if (se(Q, W, Z[0], Z[1], ht[0], ht[1], y), y.d > H) continue;
                            q = Math.min(q, y.d);
                            const ae = Mt.heights[V - 1] + (Mt.heights[V] - Mt.heights[V - 1]) * y.t,
                                Tt = Math.max(0, y.d - (Mt.half + Nt.shoulder));
                            if (Ht < 0) {
                                const Bt = this.slopeAt(O, I) * Nt.steep;
                                Ht = Math.max(Nt.cut, Bt), At = Math.max(Nt.fill, Bt)
                            }
                            St = Math.max(St, ae - Tt * At), at = Math.min(at, ae + Tt * Ht)
                        }
                        q < 1 / 0 && (E = St > at ? (St + at) / 2 : Math.min(at, Math.max(St, P)))
                    }
                    let dt = E - P;
                    if (dt !== 0 && (dt *= 1 - $n(H - 8, H, q), dt !== 0)) {
                        const St = this.waterFrom(Q, W);
                        St < Nt.far && (dt *= $n(Nt.near, Nt.far, St))
                    }
                    const It = Math.abs(dt) > .005 ? P + dt : NaN,
                        Gt = It !== It ? j !== j : Math.abs(It - j) < 1e-4;
                    this.graded[B] = It, Gt || (g = Math.min(g, O), M = Math.min(M, I), S = Math.max(S, O), R = Math.max(R, I))
                }
            return S < g ? null : {
                i0: g,
                j0: M,
                i1: S,
                j1: R,
                x0: g * n,
                z0: M * n,
                x1: S * n,
                z1: R * n
            }
        }
        levelOn(e, n, o) {
            const a = this.f;
            let s = 1 / 0,
                r = 0;
            const l = e.points;
            for (let h = 1; h < l.length; h++) e.on[h - 1] && (se(n, o, l[h - 1][0], l[h - 1][1], l[h][0], l[h][1], a), a.d < s && (s = a.d, r = e.heights[h - 1] + (e.heights[h] - e.heights[h - 1]) * a.t));
            return r
        }
    };
    U(de, "CELL", 32);
    let Ye = de;
    const Dt = {
            sink: .4,
            depth: 1.8,
            slope: .12,
            reach: 9,
            mouth: .3
        },
        ps = -40,
        ms = -.6,
        ws = (t, e, n) => Math.min(1, Math.max(0, (n - t) / (e - t))),
        Pe = (t, e, n) => {
            const o = ws(t, e, n);
            return o * o * (3 - 2 * o)
        };

    function Un(t, e, n, o, a) {
        return e + .5 * a * (n - t + a * (2 * t - 5 * e + 4 * n - o + a * (3 * (e - n) + o - t)))
    }
    class _n {
        constructor(e, n) {
            U(this, "spec");
            U(this, "land");
            U(this, "cellM");
            U(this, "size");
            U(this, "groves", []);
            U(this, "grade");
            U(this, "spot", {
                face: 0,
                i: 0,
                j: 0
            });
            this.land = e, this.spec = n, this.cellM = e.cell * gt, this.size = n.cells * this.cellM, this.grade = new Ye(this.size, (o, a) => this.landGround(o, a), (o, a) => {
                const s = this.shore(o, a);
                return s ? s.from : 1 / 0
            })
        }
        cellAt(e, n, o = {
            face: 0,
            i: 0,
            j: 0
        }) {
            return o.face = this.spec.face, o.i = this.spec.i0 + e / this.cellM, o.j = this.spec.j0 + n / this.cellM, o
        }
        toBoard(e, n) {
            return [(e - this.spec.i0) * this.cellM, (n - this.spec.j0) * this.cellM]
        }
        landHeight(e, n) {
            const {
                land: o
            } = this, a = o.size, s = o.planet.faces[this.spec.face].land, r = this.spec.i0 + e / this.cellM, l = this.spec.j0 + n / this.cellM, h = Math.floor(r), f = Math.floor(l), m = r - h, d = l - f, c = (y, v) => {
                const g = Math.min(a - 1, Math.max(0, y)),
                    M = Math.min(a - 1, Math.max(0, v));
                return s[(M * a + g) * 4]
            }, k = y => Un(c(h - 1, y), c(h, y), c(h + 1, y), c(h + 2, y), m), w = Un(k(f - 1), k(f), k(f + 1), k(f + 2), d);
            return Math.max(w, 0) * o.vertical
        }
        riverEdge(e, n) {
            const o = this.cellAt(e, n, this.spot),
                a = this.land.water(o, 0);
            if (a >= 1.5) return a;
            const s = fs(this.land.land(o, 2), this.land.land(o, 3));
            return Math.min(a, s)
        }
        riverLevel(e, n) {
            const {
                land: o
            } = this, a = this.cellAt(e, n, this.spot), {
                i: s,
                j: r
            } = a, l = o.land(a, 2);
            a.i = s + .5;
            const h = o.land(a, 2);
            a.i = s - .5;
            const f = h - o.land(a, 2);
            a.i = s, a.j = r + .5;
            const m = o.land(a, 2);
            a.j = r - .5;
            const d = m - o.land(a, 2),
                c = Math.hypot(f, d) || 1,
                k = l * gt,
                w = this.landHeight(e - f / c * k, n - d / c * k);
            return Math.max(w - Dt.sink, 0)
        }
        shore(e, n) {
            const o = this.cellAt(e, n, this.spot),
                a = this.land.land(o, 1),
                s = this.land.water(o, 0),
                r = 2 * Dt.reach / gt;
            if (a < 0) return {
                level: 0,
                from: a * gt,
                lake: !0
            };
            if (a >= r && s >= 1.5) return null;
            const l = this.riverEdge(e, n);
            return a <= l ? a >= r ? null : {
                level: 0,
                from: a * gt,
                lake: !0
            } : l >= r ? null : {
                level: this.riverLevel(e, n) * Pe(0, Dt.mouth, a),
                from: l * gt,
                lake: !1
            }
        }
        waterLevel(e, n) {
            const o = this.shore(e, n);
            return o ? o.level : this.landHeight(e, n) - Dt.sink
        }
        wet(e, n) {
            const o = this.shore(e, n);
            return o !== null && o.level > this.ground(e, n)
        }
        ground(e, n) {
            const o = this.grade.at(e, n);
            return o === o ? o : this.landGround(e, n)
        }
        landGround(e, n) {
            const o = this.landHeight(e, n),
                a = this.shore(e, n);
            if (!a) return o;
            const {
                level: s,
                from: r,
                lake: l
            } = a, h = Dt.reach, f = 1 - Pe(h, 2 * h, Math.abs(r)), m = s + Dt.slope * r;
            if (r >= 0) return o + (Math.min(o, m) - o) * f;
            let d = s - Dt.depth;
            if (l) {
                const k = this.cellAt(e, n, this.spot);
                d = Math.max(ps, Math.min(ms, this.land.land(k, 0) * this.land.vertical))
            }
            let c = d + (m - d) * f;
            if (l) {
                const k = this.riverEdge(e, n) * gt;
                if (k < 0) {
                    const w = 1 - Pe(h, 2 * h, -k),
                        y = -1.8 + (Dt.slope * k + Dt.depth) * w,
                        v = Pe(-25, 0, r);
                    c = Math.min(c, c + (y - c) * v)
                }
            }
            return c
        }
        height(e, n) {
            const o = this.grade.at(e, n);
            return o === o ? o : this.landHeightAt(e, n)
        }
        landHeightAt(e, n) {
            const o = this.shore(e, n);
            return o ? o.from < 0 ? o.level : this.landGround(e, n) : this.landHeight(e, n)
        }
        bed(e, n) {
            return this.ground(e, n)
        }
    }
    const Ms = 6;

    function ks(t, e, n, o, a) {
        const s = n.map((f, m) => {
                const d = xs(f.outline);
                return {
                    id: `p${m}`,
                    crop: f.crop,
                    outline: f.outline,
                    area: d,
                    rows: {
                        angle: f.rows,
                        spacing: he[f.crop].rows
                    },
                    bund: he[f.crop].wet ? .3 : 0,
                    shows: "clearing"
                }
            }),
            r = [];
        if (o) {
            const f = new Ft(t ^ 23063),
                m = f.next() < .6 ? "shelter" : "store",
                d = le[m].design(f),
                c = Math.cos(o.angle),
                k = Math.sin(o.angle);
            let w = -1 / 0;
            for (const [y, v] of [
                    [-1, -1],
                    [1, -1],
                    [1, 1],
                    [-1, 1]
                ]) {
                const g = y * d.width / 2,
                    M = v * d.depth / 2;
                w = Math.max(w, a.height(o.at[0] + g * c - M * k, o.at[1] + g * k + M * c))
            }
            r.push({
                ...d,
                id: "hut",
                at: o.at,
                angle: o.angle,
                floor: w + .05
            })
        }
        const l = s.reduce((f, m) => f + (m.crop === "pasture" || m.crop === "fallow" ? 0 : m.area), 0),
            h = f => f / 4046.86;
        return {
            version: 1,
            seed: t,
            size: e,
            character: "stripFarm",
            name: "",
            house: (o == null ? void 0 : o.at) ?? [e / 2, e / 2],
            facing: (o == null ? void 0 : o.angle) ?? 0,
            clearing: {
                outline: [],
                area: 0,
                canopy: 0
            },
            yard: (o == null ? void 0 : o.yard) ?? [],
            buildings: r,
            fields: s,
            orchards: [],
            trees: [],
            fences: [],
            paths: [],
            ponds: [],
            props: [],
            animals: [],
            levels: [],
            household: {
                adults: 0,
                children: 0,
                years: 0,
                living: "farmland"
            },
            about: "",
            facts: {
                clearedAcres: h(s.reduce((f, m) => f + m.area, 0)),
                tilledAcres: h(l),
                crops: [...new Set(s.map(f => f.crop))],
                fruit: [],
                water: null,
                toWater: 0,
                aboveWater: 0
            }
        }
    }

    function ys(t, e) {
        const n = qn(t, e);
        for (let o = 0; o < e * e; o++) {
            const a = o * 4;
            n[a] = Math.min(n[a + 2], n[a + 1]) - Ms
        }
        return n
    }

    function xs(t) {
        let e = 0;
        for (let n = 0; n < t.length; n++) {
            const [o, a] = t[n], [s, r] = t[(n + 1) % t.length];
            e += o * r - s * a
        }
        return Math.abs(e) / 2
    }
    const Je = self;
    let Ve = null,
        Kn = [];
    Je.onmessage = ({
        data: t
    }) => {
        if (t.type === "planet") {
            Ve = new as(t.planet), Kn = is(t.planet);
            return
        }
        if (!Ve) return;
        const e = performance.now();
        try {
            const n = t,
                o = Ve,
                a = n.board ? new _n(o, n.board) : null,
                s = k => ls(o, Kn, n.face, n.ci, n.cj, n.metres, k ? (w, y) => {
                    const [v, g] = k.toBoard(w, y);
                    return k.height(v, g)
                } : void 0),
                r = s(a);
            let l = r;
            if (a && n.board && n.grade) {
                const k = new _n(o, n.board);
                k.grade.load(n.grade), l = s(k)
            }
            const h = n.plots ? ks(n.seed, n.metres, n.plots, n.hut ?? null, r) : Co(n.seed, r, {
                    lean: n.lean,
                    character: n.character
                }),
                f = n.plots ? ys(h, n.tile) : qn(h, n.tile);
            if (l !== r)
                for (const k of h.buildings) {
                    const [w, y] = k.at;
                    k.floor += l.height(w, y) - r.height(w, y)
                }
            const m = n.patch + 1,
                d = new Float32Array(m * m);
            for (let k = 0; k < m; k++)
                for (let w = 0; w < m; w++) d[k * m + w] = l.height(w / n.patch * n.metres, k / n.patch * n.metres);
            const c = Zo(h, (k, w) => l.height(k, w), 0);
            Je.postMessage({
                id: n.id,
                plan: h,
                tile: f,
                heights: d,
                mesh: c,
                ms: performance.now() - e
            }, [f.buffer, d.buffer, c.positions.buffer, c.normals.buffer, c.colours.buffer, c.glow.buffer, c.surface.buffer, c.finish.buffer, c.parts.buffer])
        } catch (n) {
            Je.postMessage({
                id: t.id,
                error: n instanceof Error ? n.message : String(n)
            })
        }
    }
})();