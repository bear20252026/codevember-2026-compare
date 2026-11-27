var Fa = Object.defineProperty;
var Ca = (Bt, it, _t) => it in Bt ? Fa(Bt, it, {
    enumerable: !0,
    configurable: !0,
    writable: !0,
    value: _t
}) : Bt[it] = _t;
var Mt = (Bt, it, _t) => Ca(Bt, typeof it != "symbol" ? it + "" : it, _t);
(function() {
    "use strict";
    const Bt = {
            ridge: 90,
            amp: [7.5, 3, 2.5],
            broad: 8,
            mid: [1.8, 1.3]
        },
        it = {
            relief: 1,
            crest: 0,
            craters: 0,
            terrace: 0,
            sea: -1e9,
            woods: 1,
            lone: 1
        };

    function _t(t) {
        const e = Math.sin(t),
            c = 1 - 2 * Math.abs(Math.cos((t + Math.PI / 2) / 2));
        return e + (c - e) * it.crest
    }
    const oe = 70;

    function po(t, e) {
        return Math.sin(t * .91 + e * 1.31) * Math.sin(t * 2.07 - e * .73) < .05 ? null : {
            x: (t + .5 + .18 * Math.sin(t * 1.7 + e * 2.3)) * oe,
            z: (e + .5 + .18 * Math.sin(t * 2.9 - e * 1.1)) * oe,
            r: oe * (.12 + .14 * (.5 + .5 * Math.sin(t * 3.3 + e * .6)))
        }
    }

    function uo(t, e) {
        if (it.craters <= 0) return 0;
        const c = po(Math.floor(t / oe), Math.floor(e / oe));
        if (!c) return 0;
        const o = Math.hypot(t - c.x, e - c.z) / c.r,
            s = c.r * .22 * it.craters,
            a = o < 1 ? -(1 - o * o) : 0,
            r = Math.exp(-((o - 1) * (o - 1)) / .06) * .4;
        return (a + r) * s
    }

    function mo(t) {
        if (it.terrace <= 0) return t;
        const e = 3.2,
            c = t / e,
            o = Math.floor(c),
            s = Math.min(1, Math.max(0, (c - o - .7) / .3)),
            a = (o + s * s * (3 - 2 * s)) * e;
        return t + (a - t) * it.terrace
    }

    function wn(t, e) {
        return mo(wo(t, e)) + uo(t, e)
    }

    function wo(t, e) {
        const c = Bt,
            o = t + 18 * Math.sin(e * .011 + 1.3) + 9 * Math.sin(e * .027 + t * .008),
            s = e + 14 * Math.sin(t * .013 + .7) + 7 * Math.sin(t * .031 + 2.1);
        return ((c.amp[0] + c.amp[1] * Math.sin(t * .009 + e * .004) + c.amp[2] * Math.sin(e * .0061 + 2)) * _t(s * 2 * Math.PI / c.ridge) + c.broad * Math.sin(o * .006 + .4) * Math.sin(e * .0047 + 1.1) + c.mid[0] * Math.sin(o * .045 + e * .021 + 3) + c.mid[1] * Math.sin(e * .052 - o * .033)) * it.relief
    }

    function Kt(t, e) {
        return Math.max(wn(t, e), it.sea)
    }
    const ko = 192;

    function Mo(t, e) {
        const c = Math.sin(t * .0085 + .5) * Math.sin(e * .0068 + 1.7) + .35 * Math.sin(t * .027 - e * .023) + .18 * Math.sin(t * .09 + 1) * Math.sin(e * .08);
        return Math.min(1, Math.max(0, (c - .3) / .3))
    }
    class me {
        constructor(e) {
            Mt(this, "state");
            this.state = e >>> 0
        }
        next() {
            let e = this.state += 1831565813;
            return e = Math.imul(e ^ e >>> 15, e | 1), e ^= e + Math.imul(e ^ e >>> 7, e | 61), ((e ^ e >>> 14) >>> 0) / 4294967296
        }
        range(e, c) {
            return e + (c - e) * this.next()
        }
        int(e, c) {
            return e + Math.floor(this.next() * (c - e + 1))
        }
        gaussian() {
            const e = 1 - this.next(),
                c = this.next();
            return Math.sqrt(-2 * Math.log(e)) * Math.cos(2 * Math.PI * c)
        }
        fork(e) {
            let c = this.state ^ 2654435769;
            for (let o = 0; o < e.length; o++) c = Math.imul(c ^ e.charCodeAt(o), 16777619);
            return new me(c >>> 0)
        }
    }
    const kn = 63.6,
        Mn = {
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

    function lt(t, e) {
        let c = 0;
        for (const [, s] of e) c += s;
        let o = t.next() * c;
        for (const [s, a] of e)
            if (o -= a, o <= 0) return s;
        return e[e.length - 1][0]
    }

    function yo(t) {
        const {
            stats: e
        } = t, c = e.wet > .004, o = c && e.water === "river";
        return [
            ["riverside", c ? o ? 3 : 2 : 0],
            ["stilt", c && e.low > .05 ? 1.2 + e.low * 6 : 0],
            ["terraces", Math.max(0, Math.min(5, (e.meanSlope - .075) * 45)) * (e.gentle > .9 ? .2 : 1)],
            ["forestGarden", 1.5],
            ["stripFarm", e.flat > .5 ? 1 + e.flat * 1.4 : e.flat * .5],
            ["compound", e.gentle > .35 ? 1.4 : .3],
            ["keepers", .9]
        ]
    }
    const Yt = [
            ["thatch", 3],
            ["palm", 2]
        ],
        Oe = [
            ["bamboo", 2],
            ["wattle", 2],
            ["plank", 1.5]
        ];

    function Z(t, e, c) {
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
            ...c
        }
    }
    const we = {
            house: {
                role: "home",
                title: "a thatched house",
                siting: "house",
                design: t => Z("house", "home", {
                    width: t.range(6.2, 8.6),
                    depth: t.range(4.4, 5.6),
                    wall: t.range(2.1, 2.5),
                    walls: lt(t, [...Oe, ["clay", 1]]),
                    roof: {
                        form: t.next() < .55 ? "hip" : "gable",
                        cover: lt(t, Yt),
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
                design: t => Z("verandaHouse", "home", {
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
                design: t => Z("stiltHouse", "home", {
                    width: t.range(6, 8.6),
                    depth: t.range(4.5, 6),
                    base: {
                        kind: "stilts",
                        height: t.range(1.8, 3)
                    },
                    wall: t.range(2, 2.4),
                    walls: lt(t, [
                        ["plank", 3],
                        ["bamboo", 1.5]
                    ]),
                    roof: {
                        form: "gable",
                        cover: lt(t, [...Yt, ["tin", 1]]),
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
                    return Z("roundhouse", "home", {
                        plan: t.next() < .75 ? "round" : "oval",
                        width: e,
                        depth: e * t.range(.85, 1),
                        wall: t.range(1.5, 2),
                        walls: lt(t, [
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
                design: t => Z("longhouse", "home", {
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
                    walls: lt(t, Oe),
                    roof: {
                        form: "gable",
                        cover: lt(t, Yt),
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
                design: t => Z("raftHouse", "home", {
                    width: t.range(6, 7.6),
                    depth: t.range(4, 5),
                    base: {
                        kind: "raft",
                        height: .4
                    },
                    wall: t.range(1.9, 2.2),
                    walls: lt(t, [
                        ["plank", 2],
                        ["bamboo", 2]
                    ]),
                    roof: {
                        form: "gable",
                        cover: lt(t, [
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
                design: t => Z("treeHouse", "home", {
                    plan: t.next() < .5 ? "round" : "rect",
                    width: t.range(5.2, 6.6),
                    depth: t.range(4.8, 5.8),
                    base: {
                        kind: "tree",
                        height: t.range(4, 6.5)
                    },
                    wall: t.range(1.9, 2.2),
                    walls: lt(t, Oe),
                    roof: {
                        form: t.next() < .6 ? "cone" : "hip",
                        cover: lt(t, Yt),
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
                design: t => Z("cookhouse", "work", {
                    width: t.range(3.4, 4.6),
                    depth: t.range(2.9, 3.6),
                    wall: 2,
                    walls: t.next() < .6 ? "open" : "wattle",
                    roof: {
                        form: "gable",
                        cover: lt(t, Yt),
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
                design: t => Z("granary", "work", {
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
                design: t => Z("dryingPatio", "work", {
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
                design: t => Z("smokehouse", "work", {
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
                design: t => Z("pressShed", "work", {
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
                design: t => Z("boatShed", "work", {
                    width: t.range(3.2, 4),
                    depth: t.range(6, 8),
                    wall: 1.9,
                    walls: "open",
                    roof: {
                        form: "gable",
                        cover: lt(t, Yt),
                        rise: t.range(1.4, 1.9),
                        overhang: .5
                    }
                })
            },
            mill: {
                role: "work",
                title: "a small mill with a waterwheel",
                siting: "bank",
                design: t => Z("mill", "work", {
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
                    return Z("kiln", "work", {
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
                design: t => Z("store", "work", {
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
                design: t => Z("shelter", "work", {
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
                design: t => Z("coop", "work", {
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
                design: t => Z("latrine", "work", {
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
                design: t => Z("nursery", "care", {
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
                design: t => Z("seedStore", "care", {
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
                design: t => Z("lookout", "care", {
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
                    return Z("canopyPlatform", "care", {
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
                design: t => Z("researchHut", "home", {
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
                design: t => Z("birdHide", "care", {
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
                    return Z("shrine", "accent", {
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
        qe = t => Math.sqrt(t.width * t.width + t.depth * t.depth) / 2,
        De = {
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
        je = {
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
        $t = (t, e, c) => Math.min(c, Math.max(e, t)),
        Be = (t, e, c) => {
            const o = $t((c - t) / (e - t), 0, 1);
            return o * o * (3 - 2 * o)
        };

    function ke(t, e, c) {
        let o = !1;
        for (let s = 0, a = c.length - 1; s < c.length; a = s++) {
            const [r, g] = c[s], [p, M] = c[a];
            g > e != M > e && t < (p - r) * (e - g) / (M - g) + r && (o = !o)
        }
        return o
    }

    function xo(t, e, [c, o], [s, a]) {
        const r = s - c,
            g = a - o,
            p = r * r + g * g,
            M = p > 0 ? $t(((t - c) * r + (e - o) * g) / p, 0, 1) : 0,
            x = c + r * M - t,
            k = o + g * M - e;
        return Math.sqrt(x * x + k * k)
    }

    function $e(t, e) {
        if (t.length < 3) return t.slice();
        const c = new Uint8Array(t.length);
        c[0] = c[t.length - 1] = 1;
        const o = [
            [0, t.length - 1]
        ];
        for (; o.length;) {
            const [s, a] = o.pop();
            let r = 0,
                g = -1;
            for (let p = s + 1; p < a; p++) {
                const M = xo(t[p][0], t[p][1], t[s], t[a]);
                M > r && (r = M, g = p)
            }
            g >= 0 && r > e && (c[g] = 1, o.push([s, g], [g, a]))
        }
        return t.filter((s, a) => c[a])
    }

    function bo(t, e) {
        if (t.length < 5) return t.slice();
        let c = 0,
            o = -1;
        for (let r = 1; r < t.length; r++) {
            const g = (t[r][0] - t[0][0]) ** 2 + (t[r][1] - t[0][1]) ** 2;
            g > o && (o = g, c = r)
        }
        const s = $e(t.slice(0, c + 1), e),
            a = $e([...t.slice(c), t[0]], e);
        return [...s.slice(0, -1), ...a.slice(0, -1)]
    }

    function yn([t, e], c, o, s) {
        const a = Math.cos(c),
            r = Math.sin(c),
            g = o / 2,
            p = s / 2;
        return [
            [t - a * g + r * p, e - r * g - a * p],
            [t + a * g + r * p, e + r * g - a * p],
            [t + a * g - r * p, e + r * g + a * p],
            [t - a * g - r * p, e - r * g + a * p]
        ]
    }

    function Ht(t, e, c) {
        let o = Math.imul(t, 374761393) + Math.imul(e, 668265263) + c | 0;
        return o = Math.imul(o ^ o >>> 13, 1274126177), o ^= o >>> 16, (o >>> 0) / 4294967296
    }

    function xn(t, e, c) {
        const o = Math.floor(t),
            s = Math.floor(e),
            a = t - o,
            r = e - s,
            g = a * a * (3 - 2 * a),
            p = r * r * (3 - 2 * r),
            M = Ht(o, s, c),
            x = Ht(o + 1, s, c),
            k = Ht(o, s + 1, c),
            i = Ht(o + 1, s + 1, c);
        return (M * (1 - g) + x * g) * (1 - p) + (k * (1 - g) + i * g) * p
    }

    function vo(t, e, c, o) {
        const s = (S, v) => S >= 0 && v >= 0 && S < e && v < e && t[v * e + S] !== 0;
        let a = o;
        for (; s(c, a - 1);) a--;
        const r = [c, a],
            g = [];
        let p = 0,
            M = r[0],
            x = r[1];
        const k = [
                [0, 0],
                [-1, 0],
                [-1, -1],
                [0, -1]
            ],
            i = [
                [0, -1],
                [0, 0],
                [-1, 0],
                [-1, -1]
            ],
            b = [
                [1, 0],
                [0, 1],
                [-1, 0],
                [0, -1]
            ],
            u = e * e * 4 + 8;
        for (let S = 0; S < u; S++) {
            const v = s(M + k[p][0], x + k[p][1]),
                f = s(M + i[p][0], x + i[p][1]),
                d = v ? f ? (p + 3) % 4 : p : (p + 1) % 4;
            if (S > 0 && M === r[0] && x === r[1] && d === 0) break;
            (d !== p || S === 0) && g.push([M, x]), p = d, v && (M += b[p][0], x += b[p][1])
        }
        return g.filter((S, v) => {
            const f = g[(v + g.length - 1) % g.length],
                d = g[(v + 1) % g.length];
            return (S[0] - f[0]) * (d[1] - S[1]) !== (S[1] - f[1]) * (d[0] - S[0])
        })
    }
    const dt = {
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
        So = t => t === "hearth" ? dt.hearth : Io.includes(t) ? dt.bankProp : dt.prop;

    function Ao([t, e], c, o, s) {
        const a = Math.cos(c),
            r = Math.sin(c),
            g = [];
        for (const p of [-.5, 0, .5])
            for (const M of [-.5, 0, .5]) {
                const x = p * o,
                    k = M * s;
                g.push([t + x * a - k * r, e + x * r + k * a])
            }
        return g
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

    function Po(t, e) {
        const c = bn[Math.floor(e.next() * bn.length)],
            o = Ho[t.character];
        return `${c} ${o[Math.floor(e.next()*o.length)]}`
    }
    const Ge = t => t.length < 2 ? t[0] ?? "" : `${t.slice(0,-1).join(", ")} and ${t[t.length-1]}`;

    function Ro(t) {
        const {
            facts: e,
            buildings: c,
            character: o
        } = t, s = c.find(i => i.role === "home"), a = [...new Set(c.filter(i => i !== s && i.kind !== "latrine" && i.kind !== "coop").map(i => we[i.kind].title))], r = e.crops.map(i => De[i].name), g = e.fruit.map(i => je[i].name), p = e.clearedAcres.toFixed(1), M = e.water === "river" ? `${Math.round(e.toWater)} m from the river` : e.water === "lake" ? `${Math.round(e.toWater)} m from the lake` : e.water === "sea" ? `${Math.round(e.toWater)} m from the sea` : "with no water but its own", x = [`A ${Mn[o].title}: ${p} acres cut into the forest, ${M}.`, s ? `${vn(we[s.kind].title)}${a.length?`, with ${Ge(a.slice(0,4))}`:""}.` : "", r.length || g.length ? `${vn(Ge([...r,...g].slice(0,6)))}.` : ""], k = o === "keepers" ? "looking after the forest" : o === "stilt" || o === "riverside" && r.length < 3 ? "fishing, and a little farming" : o === "forestGarden" ? `fruit and ${r[0]??"the forest"}` : r.length ? `growing ${Ge(r.slice(0,2))}` : "the forest";
        return {
            about: x.filter(Boolean).join(" "),
            living: k
        }
    }
    const vn = t => t.charAt(0).toUpperCase() + t.slice(1);

    function Me(t, e, c) {
        const o = (s, a, r) => {
            const g = new Float32Array(s.length);
            for (let p = 0; p < e; p++)
                for (let M = 0; M < e; M++) {
                    let x = 0,
                        k = 0;
                    for (let i = -c; i <= c; i++) {
                        const b = M + i * a,
                            u = p + i * r;
                        b < 0 || u < 0 || b >= e || u >= e || (x += s[u * e + b], k++)
                    }
                    g[p * e + M] = x / k
                }
            return g
        };
        return o(o(t, 1, 0), 0, 1)
    }
    class Fo {
        constructor() {
            Mt(this, "cells", []);
            Mt(this, "costs", [])
        }
        get size() {
            return this.cells.length
        }
        push(e, c) {
            const {
                cells: o,
                costs: s
            } = this;
            let a = o.length;
            for (o.push(e), s.push(c); a > 0;) {
                const r = a - 1 >> 1;
                if (s[r] <= c) break;
                o[a] = o[r], s[a] = s[r], a = r
            }
            o[a] = e, s[a] = c
        }
        pop() {
            const {
                cells: e,
                costs: c
            } = this, o = e[0], s = e.pop(), a = c.pop(), r = e.length;
            if (r > 0) {
                let g = 0;
                for (;;) {
                    let p = g * 2 + 1;
                    if (p >= r || (p + 1 < r && c[p + 1] < c[p] && p++, c[p] >= a)) break;
                    e[g] = e[p], c[g] = c[p], g = p
                }
                e[g] = s, c[g] = a
            }
            return o
        }
    }
    const Co = [
        [1, 0, 1],
        [-1, 0, 1],
        [0, 1, 1],
        [0, -1, 1],
        [1, 1, Math.SQRT2],
        [-1, 1, Math.SQRT2],
        [1, -1, Math.SQRT2],
        [-1, -1, Math.SQRT2]
    ];

    function ae(t, e, c, o) {
        const {
            n: s
        } = t, a = new Float32Array(s * s).fill(1 / 0), r = new Int32Array(s * s).fill(-1), g = new Uint8Array(s * s), p = new Fo;
        for (const M of e) a[M] = 0, p.push(M, 0);
        for (; p.size;) {
            const M = p.pop();
            if (g[M]) continue;
            if (g[M] = 1, o(M, a[M])) break;
            const x = M % s,
                k = (M - x) / s;
            for (const [i, b, u] of Co) {
                const S = x + i,
                    v = k + b;
                if (S < 0 || v < 0 || S >= s || v >= s) continue;
                const f = v * s + S;
                if (g[f]) continue;
                const d = a[M] + c(f, M, i, b) * u;
                d < a[f] && (a[f] = d, r[f] = M, p.push(f, d))
            }
        }
        return {
            costs: a,
            came: r
        }
    }

    function ye(t, e) {
        const c = [];
        for (let o = e; o >= 0; o = t[o]) c.push(o);
        return c.reverse()
    }

    function Eo(t, e, c, o) {
        const {
            n: s,
            cell: a,
            size: r
        } = t, g = Me(t.slope, s, Math.max(1, Math.round(4 / a))), p = Me(t.h, s, Math.max(2, Math.round(12 / a))), M = Math.floor(c.next() * 1e6), x = Math.max(12, r * .2), [k, i, b] = e.water, u = t.stats.wet > 0;
        let S = -1,
            v = -1 / 0;
        for (const f of [!0, !1]) {
            for (let d = 0; d < s * s; d++) {
                if (t.wet[d] || t.toEdge[d] < x) continue;
                const A = g[d],
                    E = t.toWater[d];
                if (f) {
                    if (A > e.slopeMost || t.rock[d] > .4 || u && (E < k || t.rise[d] < e.minRise)) continue
                } else if (u && E < 4) continue;
                const H = d % s,
                    y = (d - H) / s,
                    $ = u ? E <= i ? Be(k, i, E) : 1 - .9 * Be(i, b, E) : .5,
                    K = $t((t.h[d] - p[d]) / 1.5, -1, 1),
                    z = 1 - Math.hypot((H + .5) * a - r / 2, (y + .5) * a - r / 2) / (r / 2),
                    B = 2.2 * $ + 1.2 * (1 - Math.min(1, A / e.slopeMost)) + (o ? -.25 * $t(t.rise[d] / 3, 0, 1) : .6 * K) + .9 * z + .7 * xn(H / 9, y / 9, M);
                B > v && (v = B, S = d)
            }
            if (S >= 0) break
        }
        return {
            cell: S,
            slopes: g,
            around: p
        }
    }

    function To(t, e, c, o, s, a) {
        const {
            n: r,
            cell: g,
            size: p
        } = t, M = Math.floor(c.next() * 1e6), x = c.range(e.stretch[0], e.stretch[1]), k = Math.cos(s), i = Math.sin(s), b = Math.max(8, p * .07), u = d => !t.wet[d] && t.toEdge[d] >= b && (e.openBank || t.toWater[d] > 7), S = Math.round(a / (g * g)), v = new Uint8Array(r * r);
        let f = 0;
        ae(t, [o], (d, A, E, H) => {
            if (!u(d)) return 1 / 0;
            const y = d % r,
                $ = (d - y) / r,
                K = (E * k + H * i) / Math.hypot(E, H),
                z = Math.sqrt(Math.max(0, 1 - K * K)),
                B = Math.hypot(K / x, z * Math.sqrt(x)),
                L = 1 + (xn(y / 7, $ / 7, M) - .5) * e.ragged;
            return B * Math.max(.3, L) * (1 + Math.min(8, 50 * t.slope[d] * t.slope[d]) + 8 * t.rock[d] + (t.toWater[d] < 9 ? 1.5 : 0) + 4 * (1 - Be(b, b + 22, t.toEdge[d])))
        }, d => (v[d] = 1, ++f >= S));
        for (let d = 0; d < 2; d++) {
            const A = v.slice();
            for (let E = 1; E < r - 1; E++)
                for (let H = 1; H < r - 1; H++) {
                    const y = E * r + H;
                    if (!u(y)) continue;
                    let $ = 0;
                    for (let K = -1; K <= 1; K++)
                        for (let z = -1; z <= 1; z++) $ += A[y + K * r + z];
                    v[y] = $ >= 5 ? 1 : 0
                }
        }
        return v[o] = 1, In(v, r, o)
    }

    function In(t, e, c) {
        const o = new Uint8Array(t.length),
            s = [c];
        for (o[c] = 1; s.length;) {
            const a = s.pop(),
                r = a % e;
            for (const g of [a - e, a + e, r > 0 ? a - 1 : -1, r < e - 1 ? a + 1 : -1]) g < 0 || g >= t.length || o[g] || !t[g] || (o[g] = 1, s.push(g))
        }
        return o
    }
    const Sn = ["river", "lake", "sea"],
        An = t => t ? Sn[t - 1] : null;

    function Lo(t, e = 2) {
        const c = t.size,
            o = Math.max(8, Math.round(c / e)),
            s = c / o,
            a = o * o,
            r = new Float32Array(a),
            g = new Uint8Array(a),
            p = new Float32Array(a).fill(1),
            M = new Float32Array(a),
            x = new Float32Array(a);
        for (let P = 0; P < o; P++)
            for (let F = 0; F < o; F++) {
                const C = P * o + F,
                    q = (F + .5) * s,
                    X = (P + .5) * s,
                    St = t.water(q, X);
                g[C] = St ? Sn.indexOf(St) + 1 : 0, r[C] = St && t.surface ? t.surface(q, X) : t.height(q, X), t.canopy && (p[C] = t.canopy(q, X)), t.rock && (M[C] = t.rock(q, X)), x[C] = Math.min(q, X, c - q, c - X)
            }
        const k = new Float32Array(a),
            i = new Float32Array(a),
            b = new Float32Array(a);
        for (let P = 0; P < o; P++)
            for (let F = 0; F < o; F++) {
                const C = P * o + F,
                    q = Math.max(0, F - 1),
                    X = Math.min(o - 1, F + 1),
                    St = Math.max(0, P - 1),
                    Tt = Math.min(o - 1, P + 1);
                i[C] = (r[P * o + X] - r[P * o + q]) / ((X - q) * s), b[C] = (r[Tt * o + F] - r[St * o + F]) / ((Tt - St) * s), k[C] = Math.sqrt(i[C] * i[C] + b[C] * b[C])
            }
        const u = new Int32Array(a).fill(-1),
            S = new Float32Array(a).fill(1 / 0);
        for (let P = 0; P < a; P++) g[P] && (u[P] = P, S[P] = 0);
        const v = (P, F, C, q) => {
            const X = u[q];
            if (X < 0) return;
            const St = X % o,
                Tt = (X - St) / o,
                Se = Math.sqrt((St - F) * (St - F) + (Tt - C) * (Tt - C)) * s;
            Se < S[P] && (S[P] = Se, u[P] = X)
        };
        for (let P = 0; P < 2; P++) {
            for (let F = 0; F < o; F++)
                for (let C = 0; C < o; C++) {
                    const q = F * o + C;
                    C > 0 && v(q, C, F, q - 1), F > 0 && v(q, C, F, q - o), C > 0 && F > 0 && v(q, C, F, q - o - 1), C < o - 1 && F > 0 && v(q, C, F, q - o + 1)
                }
            for (let F = o - 1; F >= 0; F--)
                for (let C = o - 1; C >= 0; C--) {
                    const q = F * o + C;
                    C < o - 1 && v(q, C, F, q + 1), F < o - 1 && v(q, C, F, q + o), C < o - 1 && F < o - 1 && v(q, C, F, q + o + 1), C > 0 && F < o - 1 && v(q, C, F, q + o - 1)
                }
        }
        const f = new Float32Array(a);
        for (let P = 0; P < a; P++) f[P] = u[P] < 0 ? 50 : r[P] - r[u[P]];
        const d = new Float32Array(a);
        for (let P = 0; P < o; P++)
            for (let F = 0; F < o; F++) {
                const C = P * o + F;
                d[C] = t.shore ? t.shore((F + .5) * s, (P + .5) * s) : g[C] ? -s / 2 : S[C] - s / 2
            }
        let A = 0,
            E = 0,
            H = 0,
            y = 0,
            $ = 0,
            K = 0;
        const z = [0, 0, 0, 0];
        for (let P = 0; P < a; P++) {
            if (g[P]) {
                A++, z[g[P]]++;
                continue
            }
            E++, K += k[P], k[P] < .06 && H++, k[P] < .14 && y++, f[P] < 1.6 && S[P] < 45 && k[P] < .08 && $++
        }
        const B = z.indexOf(Math.max(z[1], z[2], z[3])),
            L = Math.max(1, E);
        return {
            ground: t,
            size: c,
            n: o,
            cell: s,
            h: r,
            slope: k,
            gx: i,
            gy: b,
            wet: g,
            toWater: S,
            nearest: u,
            shore: d,
            rise: f,
            canopy: p,
            rock: M,
            toEdge: x,
            stats: {
                wet: A / a,
                flat: H / L,
                gentle: y / L,
                low: $ / L,
                meanSlope: K / L,
                water: A ? An(B) : null
            }
        }
    }
    const xe = kn * kn,
        N = {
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
        Hn = (t, e, c) => t + (e - t) * c,
        Et = Math.PI * 2,
        Pn = (t, e) => Math.abs((t - e + Math.PI * 3) % Et - Math.PI);

    function Wo(t, e, c = {}) {
        const o = new me(t),
            s = Lo(e, c.cell ?? 2),
            {
                n: a,
                cell: r,
                size: g
            } = s,
            p = a * a,
            M = c.angleStep ?? 0,
            x = n => M ? Math.round(n / M) * M : n,
            k = n => [(n % a + .5) * r, (Math.floor(n / a) + .5) * r],
            i = (n, l) => {
                const h = Math.floor(n / r),
                    w = Math.floor(l / r);
                return h < 0 || w < 0 || h >= a || w >= a ? -1 : w * a + h
            },
            b = s.stats.wet > 0,
            u = (n, l) => {
                const h = i(n, l);
                if (h < 0) return -1 / 0;
                if (e.shore) return e.shore(n, l);
                if (s.wet[h]) return -r / 2;
                const w = s.nearest[h];
                if (w < 0) return 1 / 0;
                const [m, I] = k(w);
                return Math.hypot(n - m, l - I) - r / 2
            },
            S = (n, l) => !s.wet[n] && s.shore[n] >= l + r,
            v = c.character ?? lt(o.fork("character"), yo(s).map(([n, l]) => {
                var h;
                return [n, l * (((h = c.lean) == null ? void 0 : h[n]) ?? 1)]
            })),
            f = Mn[v],
            d = o.fork("home");
        let A = lt(d, f.homes);
        !b && A === "raftHouse" && (A = "house");
        const E = Eo(s, f, o.fork("site"), v === "stilt"),
            H = E.cell >= 0 ? E.cell : Math.floor(p / 2),
            y = k(H),
            $ = Me(s.gx, a, Math.max(2, Math.round(8 / r))),
            K = Me(s.gy, a, Math.max(2, Math.round(8 / r))),
            z = Math.hypot($[H], K[H]),
            B = Math.atan2(-K[H], -$[H]),
            L = s.toWater[H],
            P = s.nearest[H],
            F = P >= 0 ? Math.atan2(k(P)[1] - y[1], k(P)[0] - y[0]) : null,
            C = o.fork("facing"),
            q = x(F !== null && L < 90 ? F : z > .04 ? B : C.range(0, Et)),
            X = x(f.along === "bank" && F !== null ? F + Math.PI / 2 : f.along === "back" && F !== null ? F : f.along === "contour" && z > .03 ? B + Math.PI / 2 : F !== null ? F + (C.next() < .5 ? Math.PI / 2 : 0) + C.range(-.4, .4) : C.range(0, Math.PI)),
            St = o.fork("size");
        let Tt = 0;
        const Se = Math.max(8, g * .07);
        for (let n = 0; n < p; n++) !s.wet[n] && s.toEdge[n] >= Se && Tt++;
        const ha = Math.min(St.range(f.acres[0], f.acres[1]) * xe, Tt * r * r * .62),
            bt = To(s, f, o.fork("clearing"), H, X, ha);
        let Bn = 0;
        for (let n = 0; n < p; n++) Bn += bt[n];
        const re = Bn * r * r,
            U = new Uint8Array(p),
            ft = new Uint8Array(p),
            Ae = (n, l = r * .55) => {
                for (const m of n) ft[m] = 1;
                const h = n[0],
                    w = vo(ft, a, h % a, Math.floor(h / a));
                for (const m of n) ft[m] = 0;
                return bo(w.map(([m, I]) => [m * r, I * r]), l)
            },
            ht = [];
        for (let n = 0; n < p; n++) bt[n] && ht.push(n);
        const xt = [],
            Qe = [],
            Lt = [],
            Zt = [],
            He = [],
            ie = [],
            Je = [],
            ce = [],
            Gt = [],
            Pe = [],
            Nt = (n, l, h, w = .5) => {
                const m = je[n],
                    I = $t(w * .6 + h.next() * .4, 0, 1),
                    R = n === "forest" || n === "emergent" || n === "shade";
                return {
                    kind: n,
                    at: l,
                    height: Hn(m.height[0], m.height[1], I),
                    crown: Hn(m.crown[0], m.crown[1], I * .7 + h.next() * .3),
                    shows: R || n === "mango" || n === "breadfruit" ? "clearing" : "yard"
                }
            },
            $n = (n, l, h, [w, m]) => {
                const I = So(n);
                for (const [R, T] of Ao(l, h, w, m))
                    if (u(R, T) < I) return !1;
                return !0
            },
            ot = (n, l, h, w, m = !1, I = "yard") => {
                if (!(i(l[0], l[1]) < 0)) {
                    if (m || $n(n, l, h, w)) {
                        He.push({
                            kind: n,
                            at: l,
                            angle: h,
                            size: w,
                            afloat: m,
                            shows: I
                        });
                        return
                    }
                    for (let T = .5; T <= 6; T += .5) {
                        let W = null,
                            O = -1 / 0;
                        const _ = Math.max(8, Math.round(T * 4));
                        for (let tt = 0; tt < _; tt++) {
                            const st = tt / _ * Et,
                                Q = [l[0] + Math.cos(st) * T, l[1] + Math.sin(st) * T],
                                G = i(Q[0], Q[1]);
                            if (G < 0 || U[G] !== N.free && U[G] !== N.yard || !$n(n, Q, h, w)) continue;
                            const et = u(Q[0], Q[1]);
                            et > O && (O = et, W = Q)
                        }
                        if (W) {
                            He.push({
                                kind: n,
                                at: W,
                                angle: h,
                                size: w,
                                afloat: m,
                                shows: I
                            });
                            return
                        }
                    }
                }
            },
            le = o.fork("kept"),
            Wt = [],
            Xe = (n, l, h) => {
                const w = i(l[0], l[1]);
                if (w < 0 || u(l[0], l[1]) < dt.tree) return null;
                const m = Nt(n, l, le, h);
                return Wt.push(m), Lt.push(m), U[w] = N.tree, m
            };
        A === "treeHouse" && Xe("emergent", y, 1);
        const Gn = Math.round(le.range(f.kept[0], f.kept[1]) * (re / xe));
        for (let n = 0; Wt.length < Gn && n < Gn * 30; n++) {
            const l = ht[Math.floor(le.next() * ht.length)],
                h = k(l);
            if (Math.hypot(h[0] - y[0], h[1] - y[1]) < 13 || Wt.some(I => Math.hypot(I.at[0] - h[0], I.at[1] - h[1]) < 7.5)) continue;
            const m = le.next();
            Xe(m < .16 ? "emergent" : m < .36 ? "palm" : "forest", h, le.next())
        }
        const Re = (n, l, h = 0, w = 0) => s.wet[n] || U[n] === N.building || h !== 0 && w !== 0 && (s.wet[l + h] || s.wet[l + w * a]) || s.shore[n] < 1 && s.shore[l] < 1 ? 1 / 0 : 1 + Math.min(12, 70 * s.slope[n] * s.slope[n]) + (bt[n] ? 0 : .9) + (U[n] === N.field ? .7 : 0) + (s.shore[n] < 1.5 ? 4 : 0),
            Ve = (n, l = 1.1) => $e(n.map(k), l),
            Ze = (n, l) => {
                for (const h of n)
                    if (U[h] === N.free && (U[h] = N.path), !!l)
                        for (const w of [h - 1, h + 1, h - a, h + a]) w >= 0 && w < p && U[w] === N.free && (U[w] = N.path)
            },
            tn = n => {
                let l = 0;
                for (const h of n) l = Math.max(l, s.slope[h]);
                return l
            };
        let nt = null,
            gt = 0,
            en = [];
        if (b && L < 150) {
            let n = -1;
            const {
                came: l
            } = ae(s, [H], Re, h => {
                if (s.toWater[h] <= r * 1.6) return n = h, !0
            });
            if (n >= 0) {
                en = ye(l, n), nt = k(n);
                const h = k(s.nearest[n]);
                gt = Math.atan2(h[1] - nt[1], h[0] - nt[0])
            }
        }
        const Nn = (n, [l, h], w, m = .6) => {
                const I = Math.cos(w),
                    R = Math.sin(w),
                    T = n.depth / 2 + m,
                    W = n.width / 2 + m,
                    O = Math.ceil(Math.hypot(T, W) / r) + 1,
                    _ = Math.floor(l / r),
                    tt = Math.floor(h / r),
                    st = [];
                for (let Q = tt - O; Q <= tt + O; Q++)
                    for (let G = _ - O; G <= _ + O; G++) {
                        if (G < 0 || Q < 0 || G >= a || Q >= a) return [];
                        const et = (G + .5) * r - l,
                            rt = (Q + .5) * r - h,
                            vt = et * I + rt * R,
                            kt = -et * R + rt * I;
                        (n.plan === "rect" ? Math.abs(vt) <= T && Math.abs(kt) <= W : vt * vt / (T * T) + kt * kt / (W * W) <= 1) && st.push(Q * a + G)
                    }
                return st
            },
            Ot = (n, l, h, w = "clear") => {
                const m = Nn(n, l, h);
                if (!m.length) return null;
                let I = 1 / 0,
                    R = -1 / 0,
                    T = 0;
                for (const G of m) {
                    if ((w === "wet" ? !s.wet[G] : s.wet[G]) || w === "clear" && !bt[G] || n.base.kind === "ground" && s.shore[G] < dt.building - .5 || U[G] !== N.free && U[G] !== N.yard && !(U[G] === N.tree && n.base.kind === "tree") && !(U[G] === N.path && n.base.kind !== "ground")) return null;
                    I = Math.min(I, s.h[G]), R = Math.max(R, s.h[G]), T += s.h[G]
                }
                const W = T / m.length,
                    O = i(l[0], l[1]);
                let _ = {
                        ...n.base
                    },
                    tt = n.features;
                _.kind === "ground" && n.plan === "rect" && n.kind !== "kiln" && (R - I > .8 || s.rise[O] < .7 && s.toWater[O] < 20) && (_ = {
                    kind: "stilts",
                    height: .5 + (R - W)
                }, !tt.includes("steps") && n.role === "home" && (tt = [...tt, "steps"]));
                let st;
                _.kind === "ground" ? (st = W + .15, Qe.push({
                    outline: yn(l, h, n.depth + 1.2, n.width + 1.2),
                    height: W,
                    skirt: 2
                })) : _.kind === "stilts" ? st = R + _.height : st = W + _.height;
                for (const G of m) U[G] = N.building;
                const Q = {
                    ...n,
                    base: _,
                    features: tt,
                    id: `b${xt.length}`,
                    at: l,
                    angle: h,
                    floor: st
                };
                return xt.push(Q), Q
            },
            he = (n, l) => {
                const h = we[n].design(l);
                return n === "house" && l.next() < f.stilted && (h.base = {
                    kind: "stilts",
                    height: l.range(f.stilts[0], f.stilts[1])
                }, h.features = [...h.features, h.base.height > 1.3 ? "ladder" : "steps"]), h
            },
            nn = A === "raftHouse" && nt !== null;
        A === "raftHouse" && !nn && (A = "house");
        let At = null,
            fe = he(nn ? "cookhouse" : A, d);
        for (let n = 0; n < 4 && !At; n++) At = Ot(fe, y, q, n < 2 ? "clear" : "dry"), At || (fe = he(n < 2 ? "house" : "store", d));
        if (nn && nt) {
            const n = he("raftHouse", d),
                l = [Math.cos(gt), Math.sin(gt)];
            for (const h of [7, -7, 10, -10, 13, -13, 0]) {
                const w = [nt[0] + l[0] * (n.depth / 2 + 3.5) - l[1] * h, nt[1] + l[1] * (n.depth / 2 + 3.5) + l[0] * h],
                    m = Ot(n, w, x(gt + Math.PI), "wet");
                if (m) {
                    At = m;
                    break
                }
            }
        }
        const on = (At == null ? void 0 : At.at) ?? y,
            Un = fe ? qe(fe) : 4,
            ge = o.fork("yard"),
            J = v === "compound" ? ge.range(9.5, 12.5) : ge.range(6.5, 9.5),
            Fe = fe.depth / 2 + J * .55,
            fa = n => {
                const l = Math.ceil(J / r),
                    h = Math.floor(n[0] / r),
                    w = Math.floor(n[1] / r);
                let m = 0,
                    I = 0;
                for (let R = w - l; R <= w + l; R++)
                    for (let T = h - l; T <= h + l; T++) {
                        const W = [(T + .5) * r, (R + .5) * r];
                        if (Math.hypot(W[0] - n[0], W[1] - n[1]) > J) continue;
                        m++;
                        const O = i(W[0], W[1]);
                        O >= 0 && bt[O] && S(O, dt.yard) && I++
                    }
                return m ? I / m : 0
            };
        let Ut = q,
            an = -1;
        for (const n of [0, .5, -.5, 1, -1, 1.6, -1.6, Math.PI]) {
            const l = q + n,
                h = fa([y[0] + Math.cos(l) * Fe, y[1] + Math.sin(l) * Fe]);
            if (h > an + .05 && (an = h, Ut = l), an >= .9) break
        }
        const ut = [Math.cos(Ut), Math.sin(Ut)],
            Y = [y[0] + ut[0] * Fe, y[1] + ut[1] * Fe],
            te = [];
        for (const n of ht) {
            const l = k(n);
            !(Math.hypot(l[0] - Y[0], l[1] - Y[1]) <= J || Math.hypot(l[0] - y[0], l[1] - y[1]) <= Un + 2) || !S(n, dt.yard) || (te.push(n), U[n] === N.free && (U[n] = N.yard))
        }
        const zn = i(Y[0], Y[1]),
            _n = te.length ? (() => {
                for (const h of te) ft[h] = 1;
                const n = ft[zn] ? zn : ft[H] ? H : te[0],
                    l = In(ft, a, n);
                for (const h of te) ft[h] = 0;
                return te.filter(h => l[h])
            })() : [],
            ga = _n.length ? Ae(_n) : [],
            Kn = (n, l, h, w, m, I = "clear") => {
                for (let R = 0; R < 70; R++) {
                    const T = m.range(0, Et),
                        W = m.range(h, w),
                        O = [l[0] + Math.cos(T) * W, l[1] + Math.sin(T) * W],
                        _ = Math.atan2(O[1] - y[1], O[0] - y[0]);
                    if (Math.hypot(O[0] - y[0], O[1] - y[1]) > Un + 3 && Pn(_, q) < .45) continue;
                    const tt = Ot(n, O, x(T + Math.PI), I);
                    if (tt) return tt
                }
                return null
            },
            da = (n, l) => {
                if (!nt) return null;
                for (let h = 0; h < 60; h++) {
                    const w = l.range(5, 26) * (l.next() < .5 ? -1 : 1),
                        m = l.range(1.5, 6) + n.depth / 2,
                        I = [nt[0] - Math.cos(gt) * m - Math.sin(gt) * w, nt[1] - Math.sin(gt) * m + Math.cos(gt) * w],
                        R = i(I[0], I[1]);
                    if (R < 0 || s.wet[R]) continue;
                    const T = k(s.nearest[R]),
                        W = Ot(n, I, x(Math.atan2(T[1] - I[1], T[0] - I[0])), "dry");
                    if (W) return W
                }
                return null
            },
            pa = (n, l) => {
                let h = null;
                const w = [];
                for (let m = 0; m < 50; m++) {
                    const I = ht[Math.floor(l.next() * ht.length)],
                        R = k(I),
                        T = Math.hypot(R[0] - y[0], R[1] - y[1]);
                    T < 14 || w.push([I, Math.min(s.toWater[I], 90) / 90 + Math.min(T, 40) / 80])
                }
                w.sort((m, I) => I[1] - m[1]);
                for (const [m] of w.slice(0, 12)) {
                    const I = k(m);
                    if (h = Ot(n, I, x(Math.atan2(y[1] - I[1], y[0] - I[0])), "clear"), h) break
                }
                return h
            },
            sn = new Set,
            ua = (n, l, h = 10, w = 60) => {
                const m = Wt.filter(T => {
                    const W = Math.hypot(T.at[0] - y[0], T.at[1] - y[1]);
                    return !sn.has(T) && T.kind !== "palm" && W >= h && W <= w
                });
                if (!m.length) return null;
                const I = m[Math.floor(l.next() * m.length)],
                    R = Ot(n, I.at, x(Math.atan2(y[1] - I.at[1], y[0] - I.at[0])), "dry");
                return R && sn.add(I), R
            },
            ma = n => {
                let l = -1,
                    h = -1 / 0;
                for (let m = 0; m < p; m++) {
                    if (s.wet[m] || s.toEdge[m] < 7 || U[m] !== N.free) continue;
                    const I = k(m),
                        R = Math.hypot(I[0] - y[0], I[1] - y[1]);
                    if (R < 12 || R > 55) continue;
                    const T = s.h[m] + Ht(m, 5, t) * 1.5 - (bt[m] ? 0 : 1);
                    T > h && (h = T, l = m)
                }
                if (l < 0) return null;
                const w = k(l);
                return Ot(n, w, x(Math.atan2(y[1] - w[1], y[0] - w[0])), "dry")
            },
            Ce = (n, l) => {
                const h = he(n, l),
                    w = we[n].siting,
                    m = qe(h);
                switch (w) {
                    case "house":
                    case "yard":
                        return Kn(h, Y, J + m * .6, J + m + 6, l);
                    case "fields":
                        return Kn(h, Y, J + m + 5, J + m + 20, l);
                    case "bank":
                        return da(h, l);
                    case "away":
                        return pa(h, l);
                    case "tree":
                        return n === "shrine" ? null : ua(h, l);
                    case "rise":
                        return ma(h);
                    case "water":
                        return null
                }
            },
            Pt = o.fork("buildings");
        A === "treeHouse" && At && sn.add(Wt[0]);
        const wa = Pt.int(f.moreHomes[0], f.moreHomes[1]);
        for (let n = 0; n < wa; n++) Ce("house", Pt);
        const Yn = (n, [l, h]) => {
            const w = Pt.int(l, h),
                m = new Set;
            for (let I = 0; m.size < w && I < w * 4; I++) {
                let R = lt(Pt, n);
                R === "mill" && s.stats.water !== "river" && (R = "store"), !(m.has(R) && R !== "canopyPlatform") && (xt.some(T => T.kind === R) && R !== "canopyPlatform" || Ce(R, Pt) && m.add(R))
            }
        };
        if (Yn(f.work, f.workCount), Yn(f.care, f.careCount), xt.some(n => n.kind === "canopyPlatform") && Pt.next() < .7 && Ce("canopyPlatform", Pt), At && !xt.some(n => n.kind === "latrine") && Ce("latrine", Pt), Pt.next() < f.shrine && Wt.length) {
            const n = Wt.reduce((h, w) => w.height > h.height ? w : h),
                l = he("shrine", Pt);
            for (let h = 0; h < 12; h++) {
                const w = Pt.range(0, Et),
                    m = [n.at[0] + Math.cos(w) * 3.2, n.at[1] + Math.sin(w) * 3.2];
                if (Ot(l, m, x(w), "dry")) break
            }
        }
        if (!Wt.some(n => Math.hypot(n.at[0] - Y[0], n.at[1] - Y[1]) < 16))
            for (let n = 0; n < 20; n++) {
                const l = Ut + Math.PI + ge.range(-1.9, 1.9),
                    h = ge.range(J + 1, J + 6),
                    w = [Y[0] + Math.cos(l) * h, Y[1] + Math.sin(l) * h],
                    m = i(w[0], w[1]);
                if (!(m < 0 || !bt[m] || U[m] !== N.free && U[m] !== N.yard)) {
                    Xe("shade", w, ge.next());
                    break
                }
            }
        const Qn = n => {
                for (let l = n.depth / 2 + 1; l < n.depth / 2 + 6; l += r * .5) {
                    const h = i(n.at[0] + Math.cos(n.angle) * l, n.at[1] + Math.sin(n.angle) * l);
                    if (h >= 0 && !s.wet[h] && U[h] !== N.building) return h
                }
                return i(n.at[0], n.at[1])
            },
            at = xt[0],
            rn = at ? Qn(at) : H;
        if (nt && en.length) {
            const n = i(nt[0], nt[1]),
                {
                    came: l,
                    costs: h
                } = ae(s, [rn], Re, m => m === n),
                w = Number.isFinite(h[n]) ? ye(l, n) : en;
            Ze(w, !1), Zt.push({
                kind: v === "stilt" ? "boardwalk" : "footpath",
                to: "water",
                line: Ve(w),
                width: v === "stilt" ? 1.2 : 1,
                height: v === "stilt" ? .5 : 0,
                stepped: tn(w) > .28,
                shows: "clearing"
            })
        } {
            let n = -1;
            const {
                came: l
            } = ae(s, [rn], Re, h => {
                if (s.toEdge[h] > r * 1.3) return !1;
                const w = k(h),
                    m = Math.atan2(w[1] - y[1], w[0] - y[0]);
                return F !== null && Pn(m, F) < 1.3 ? !1 : (n = h, !0)
            });
            if (n >= 0) {
                const h = ye(l, n);
                Ze(h, f.track), Zt.push({
                    kind: f.track ? "track" : "footpath",
                    to: "forest",
                    line: Ve(h),
                    width: f.track ? 2.6 : 1,
                    height: 0,
                    stepped: !f.track && tn(h) > .28,
                    shows: "clearing"
                })
            }
        }
        for (const n of xt) {
            if (n === at || n.base.kind === "raft") continue;
            const l = Qn(n);
            if (l < 0 || U[l] === N.yard) continue;
            const {
                came: h,
                costs: w
            } = ae(s, [rn], Re, R => R === l);
            if (!Number.isFinite(w[l])) continue;
            const m = ye(h, l);
            Ze(m, !1), !(Math.hypot(n.at[0] - Y[0], n.at[1] - Y[1]) < J + qe(n) + 5) && Zt.push({
                kind: "footpath",
                to: n.kind === "latrine" ? "latrine" : "building",
                line: Ve(m),
                width: .8,
                height: 0,
                stepped: tn(m) > .28,
                shows: "yard"
            })
        }
        const qt = xt.filter(n => n.kind === "canopyPlatform" || n.kind === "lookout" || n.kind === "treeHouse");
        for (let n = 0; n < qt.length; n++) {
            let l = null,
                h = 38;
            for (let I = n + 1; I < qt.length; I++) {
                const R = Math.hypot(qt[I].at[0] - qt[n].at[0], qt[I].at[1] - qt[n].at[1]);
                R < h && (h = R, l = qt[I])
            }
            if (!l) continue;
            const w = qt[n],
                m = i(w.at[0], w.at[1]);
            Zt.push({
                kind: "ropeWalk",
                to: "building",
                line: [w.at, l.at],
                width: .7,
                height: Math.min(w.floor, l.floor) - s.h[m],
                stepped: !1,
                shows: "clearing"
            })
        }
        const Ft = o.fork("fruit"),
            Ee = [Math.cos(X), Math.sin(X)],
            ka = Ft.int(f.orchards[0], f.orchards[1]),
            cn = new Set;
        for (let n = 0; n < ka; n++) {
            let l = lt(Ft, f.fruit);
            if (cn.has(l) && (l = lt(Ft, f.fruit)), cn.has(l)) continue;
            const h = je[l],
                m = Ft.int(6, l === "cacao" ? 30 : 18) * h.spacing * h.spacing,
                I = l === "banana" || l === "papaya" || l === "citrus";
            let R = -1,
                T = -1 / 0;
            for (let et = 0; et < 50; et++) {
                const rt = ht[Math.floor(Ft.next() * ht.length)];
                if (U[rt] !== N.free) continue;
                const vt = k(rt),
                    kt = Math.hypot(vt[0] - y[0], vt[1] - y[1]),
                    ne = (I ? -Math.abs(kt - 18) : -Math.abs(kt - 34)) + Ft.range(0, 14);
                ne > T && (T = ne, R = rt)
            }
            if (R < 0) continue;
            const W = [],
                O = [R];
            for (ft[R] = 1; O.length && W.length * r * r < m;) {
                const et = Math.floor(Ft.next() * O.length),
                    rt = O[et];
                O[et] = O[O.length - 1], O.pop(), W.push(rt);
                const vt = rt % a;
                for (const kt of [rt - a, rt + a, vt > 0 ? rt - 1 : -1, vt < a - 1 ? rt + 1 : -1]) kt < 0 || kt >= p || ft[kt] || !bt[kt] || U[kt] !== N.free || (ft[kt] = 1, O.push(kt))
            }
            for (const et of W) ft[et] = 0;
            for (const et of O) ft[et] = 0;
            if (W.length * r * r < m * .35) continue;
            const _ = new Set(W);
            for (const et of W) U[et] = N.orchard;
            const tt = Ae(W);
            if (tt.length < 3) continue;
            const st = [],
                Q = h.spacing,
                G = Math.ceil(g / Q) + 2;
            for (let et = -G; et <= G; et++)
                for (let rt = -G; rt <= G; rt++) {
                    const vt = (Ht(rt, et, t + n * 17) - .5) * .4 * Q,
                        kt = (Ht(et, rt, t + n * 17 + 5) - .5) * .4 * Q,
                        ne = rt * Q + vt,
                        fo = et * Q + kt,
                        ue = [g / 2 + ne * Ee[0] - fo * Ee[1], g / 2 + ne * Ee[1] + fo * Ee[0]],
                        go = i(ue[0], ue[1]);
                    go < 0 || !_.has(go) || u(ue[0], ue[1]) < dt.tree || st.push(Nt(l, ue, Ft))
                }
            if (!(st.length < 3) && (cn.add(l), Pe.push({
                    id: `o${Pe.length}`,
                    kind: l,
                    outline: tt,
                    area: W.length * r * r,
                    trees: st,
                    shaded: l === "cacao",
                    shows: "clearing"
                }), l === "cacao")) {
                const et = Math.max(1, Math.round(W.length * r * r / 260));
                for (let rt = 0; rt < et; rt++) {
                    const vt = W[Math.floor(Ft.next() * W.length)];
                    Lt.push(Nt("forest", k(vt), Ft, .4))
                }
            }
        }
        const Rt = o.fork("fields"),
            Jn = n => bt[n] === 1 && U[n] === N.free && S(n, dt.field);
        let de = 0,
            Xn = 0,
            Vn = 0,
            Zn = 0;
        for (const n of ht) Jn(n) && (de += s.slope[n], Xn += $[n], Vn += K[n], Zn++);
        de /= Math.max(1, Zn);
        const pe = v === "terraces" ? de > .05 : de > .11,
            ln = pe ? x(Math.atan2(Vn, Xn) + Math.PI / 2) : X,
            Dt = [Math.cos(ln), Math.sin(ln)],
            to = (n, l, [h, w]) => {
                const m = [n - Rt.range(0, h)];
                for (; m[m.length - 1] < l;) m.push(m[m.length - 1] + Rt.range(h, w) * 1.3);
                return m
            },
            eo = (n, l) => {
                let h = 0;
                for (; h + 1 < n.length && n[h + 1] <= l;) h++;
                return h
            };
        let hn = 1 / 0,
            fn = -1 / 0,
            gn = 1 / 0,
            dn = -1 / 0,
            pn = 1 / 0;
        for (const n of ht) {
            const l = k(n),
                h = l[0] * Dt[0] + l[1] * Dt[1],
                w = -l[0] * Dt[1] + l[1] * Dt[0];
            hn = Math.min(hn, h), fn = Math.max(fn, h), gn = Math.min(gn, w), dn = Math.max(dn, w), pn = Math.min(pn, s.h[n])
        }
        const no = to(gn, dn, f.fieldDepth),
            Ma = $t(Rt.range(f.fieldDepth[0], f.fieldDepth[1]) * de, .7, 2.2),
            oo = new Map,
            un = new Map;
        for (const n of ht) {
            if (!Jn(n)) continue;
            const l = k(n),
                h = l[0] * Dt[0] + l[1] * Dt[1],
                w = -l[0] * Dt[1] + l[1] * Dt[0];
            let m;
            if (pe) {
                const O = (s.h[n] - pn) / Ma;
                if (m = Math.floor(O), O - m > .84) continue
            } else if (m = eo(no, w), w - no[m] < r * .99) continue;
            let I = oo.get(m);
            I || (I = to(hn, fn, f.fieldLength), oo.set(m, I));
            const R = eo(I, h),
                T = m * 4096 + R,
                W = un.get(T);
            W ? W.push(n) : un.set(T, [n])
        }
        const mn = [],
            ya = Math.max(50, f.fieldDepth[0] * f.fieldLength[0] * .5);
        for (const n of un.values()) {
            for (const l of n) ft[l] = 1;
            for (const l of n) {
                if (!ft[l]) continue;
                const h = [],
                    w = [l];
                for (ft[l] = 0; w.length;) {
                    const I = w.pop();
                    h.push(I);
                    const R = I % a;
                    for (const T of [I - a, I + a, R > 0 ? I - 1 : -1, R < a - 1 ? I + 1 : -1]) T >= 0 && T < p && ft[T] && (ft[T] = 0, w.push(T))
                }
                if (h.length * r * r < ya) continue;
                const m = k(h[Math.floor(h.length / 2)]);
                mn.push({
                    cells: h,
                    from: Math.hypot(m[0] - y[0], m[1] - y[1]) + Rt.range(0, 14)
                })
            }
        }
        mn.sort((n, l) => n.from - l.from);
        const xa = Rt.range(f.tilled[0], f.tilled[1]) * re;
        let ao = 0,
            so = null;
        for (const n of mn) {
            if (ao >= xa) break;
            const {
                cells: l
            } = n;
            let h = 0,
                w = 0,
                m = 0,
                I = 0,
                R = 0,
                T = 0;
            for (const G of l) h += s.h[G], w += s.slope[G], m += s.rise[G], I += Math.min(200, s.toWater[G]), R += $[G], T += K[G];
            const W = l.length,
                O = b && m / W < 1.5 && w / W < .05 && I / W < 45 && Rt.next() < f.paddies;
            let _ = O ? Rt.next() < .7 ? "rice" : "taro" : lt(Rt, f.crops);
            !O && _ === so && (_ = lt(Rt, f.crops)), so = _;
            const tt = Ae(l);
            if (tt.length < 3 || xt.some(G => ke(G.at[0], G.at[1], tt))) continue;
            const st = W * r * r,
                Q = O || pe ? h / W - (O ? .1 : 0) : void 0;
            Q !== void 0 && Qe.push({
                outline: tt,
                height: Q,
                skirt: pe ? 1.2 : .8
            }), Gt.push({
                id: `f${Gt.length}`,
                crop: _,
                outline: tt,
                area: st,
                rows: {
                    angle: x(pe ? Math.atan2(T, R) + Math.PI / 2 : ln + (Rt.next() < .2 ? Math.PI / 2 : 0)),
                    spacing: De[_].rows
                },
                level: Q,
                bund: O ? .3 : 0,
                shows: "clearing"
            });
            for (const G of l) U[G] = N.field;
            _ !== "fallow" && _ !== "pasture" && (ao += st), (_ === "maize" || _ === "rice") && Rt.next() < .35 && !He.some(G => G.kind === "scarecrow") && ot("scarecrow", k(l[Math.floor(W / 2)]), 0, [.4, 1.4, 2], !1)
        }
        const mt = o.fork("pen");
        let wt = null;
        if (mt.next() < f.pen) {
            const n = mt.range(7, 12),
                l = mt.range(5, 8),
                h = {
                    plan: "rect",
                    width: l,
                    depth: n
                };
            for (let w = 0; w < 60 && !wt; w++) {
                const m = mt.range(0, Et),
                    I = mt.range(J + 6, J + 24),
                    R = [Y[0] + Math.cos(m) * I, Y[1] + Math.sin(m) * I],
                    T = x(X),
                    W = Nn(h, R, T, 0);
                if (!(!W.length || W.some(O => !bt[O] || U[O] !== N.free || !S(O, dt.fence)))) {
                    for (const O of W) U[O] = N.pen;
                    wt = {
                        at: R,
                        angle: T,
                        length: n,
                        width: l
                    }
                }
            }
            if (wt) {
                const w = yn(wt.at, wt.angle, wt.length, wt.width);
                Je.push({
                    kind: "rail",
                    line: w,
                    closed: !0,
                    height: 1.1,
                    gate: [(w[0][0] + w[1][0]) / 2, (w[0][1] + w[1][1]) / 2],
                    shows: "yard"
                });
                const m = v === "stripFarm" ? "cow" : mt.next() < .55 ? "pig" : "goat",
                    I = m === "cow" ? mt.int(1, 3) : mt.int(2, 4);
                for (let R = 0; R < I; R++) ie.push({
                    kind: m,
                    at: [wt.at[0] + mt.range(-1, 1) * wt.width * .3, wt.at[1] + mt.range(-1, 1) * wt.width * .3],
                    roams: Math.min(wt.length, wt.width) * .35,
                    shows: "yard"
                });
                ot("trough", [wt.at[0] + 1, wt.at[1] + 1], wt.angle, [1.6, .5, .4])
            }
        }
        for (const n of Gt) n.crop === "vegetables" && Je.push({
            kind: "wattle",
            line: n.outline,
            closed: !0,
            height: .9,
            shows: "yard"
        });
        const ro = (n, l, h, w) => {
            const m = [];
            for (let I = 0; I < 12; I++) {
                const R = I / 12 * Et,
                    T = l * (1 + (Ht(I, w, t) - .5) * h);
                m.push([n[0] + Math.cos(R) * T, n[1] + Math.sin(R) * T])
            }
            return m
        };
        if (mt.next() < f.pond) {
            let n = -1,
                l = 1 / 0;
            for (let h = 0; h < 80; h++) {
                const w = ht[Math.floor(mt.next() * ht.length)];
                if (U[w] !== N.free || s.slope[w] > .07 || s.shore[w] < 6 + dt.pond) continue;
                const m = k(w),
                    I = Math.hypot(m[0] - y[0], m[1] - y[1]);
                I < 14 || I > 45 || s.h[w] < l && (l = s.h[w], n = w)
            }
            if (n >= 0) {
                const h = mt.range(2.6, 4.6),
                    w = k(n);
                for (const m of ht) {
                    const I = k(m);
                    Math.hypot(I[0] - w[0], I[1] - w[1]) <= h + .5 && U[m] === N.free && (U[m] = N.pond)
                }
                ce.push({
                    kind: "pond",
                    at: w,
                    outline: ro(w, h, .35, 3),
                    depth: .8,
                    shows: "clearing"
                });
                for (let m = mt.int(2, 4); m > 0; m--) ie.push({
                    kind: "duck",
                    at: [w[0] + mt.range(-h, h) * .6, w[1] + mt.range(-h, h) * .6],
                    roams: h,
                    shows: "yard"
                })
            }
        }
        if (!b || L > 70) {
            const n = [Y[0] - ut[1] * J * .55, Y[1] + ut[0] * J * .55],
                l = i(n[0], n[1]);
            l >= 0 && u(n[0], n[1]) >= dt.pond + 1 && U[l] !== N.building && ce.push({
                kind: "well",
                at: n,
                outline: ro(n, .8, 0, 9),
                depth: 6,
                shows: "yard"
            })
        }
        const Ct = o.fork("rest"),
            Te = Ct.range(0, 1) < .4;
        for (const n of ht) {
            if (U[n] !== N.free) continue;
            const l = k(n);
            if (Math.hypot(l[0] - Y[0], l[1] - Y[1]) < J + 3) continue;
            const h = Ht(n, 11, t),
                w = [l[0] + (Ht(n, 12, t) - .5) * r, l[1] + (Ht(n, 13, t) - .5) * r];
            (h < .03 + (Te ? .012 : .003) || h > .992) && u(w[0], w[1]) < dt.tree || (h < .03 ? Lt.push(Nt("sapling", w, Ct)) : h < .03 + (Te ? .012 : .003) ? Lt.push(Nt("stump", w, Ct)) : h > .992 && v !== "stripFarm" && Lt.push(Nt("banana", w, Ct)))
        }
        if (nt && v !== "terraces")
            for (let n = Ct.int(0, 3); n > 0; n--) {
                const l = Ct.range(-22, 22),
                    h = [nt[0] - Math.cos(gt) * Ct.range(2, 6) - Math.sin(gt) * l, nt[1] - Math.sin(gt) * Ct.range(2, 6) + Math.cos(gt) * l],
                    w = i(h[0], h[1]);
                w >= 0 && u(h[0], h[1]) >= dt.tree && (U[w] === N.free || U[w] === N.yard) && Lt.push(Nt(Ct.next() < .6 ? "coconut" : "palm", h, Ct))
            }
        const V = o.fork("life"),
            jt = (n, l, h) => [n.at[0] - Math.sin(n.angle) * l + Math.cos(n.angle) * h, n.at[1] + Math.cos(n.angle) * l + Math.sin(n.angle) * h],
            zt = xt.find(n => n.kind === "cookhouse") ?? at;
        if (nt) {
            const n = [Math.cos(gt), Math.sin(gt)];
            let l = 0;
            for (; l < 12 && u(nt[0] + n[0] * l, nt[1] + n[1] * l) > 0;) l += .25;
            const h = l < 12,
                w = nt,
                m = (O, _ = 0) => [w[0] + n[0] * O - n[1] * _, w[1] + n[1] * O + n[0] * _],
                I = (O, _, tt) => {
                    for (let st = 0; st <= 8; st += .5) {
                        const Q = m(O + st, _);
                        if (u(Q[0], Q[1]) < -.5) return Q
                    }
                    return null
                };
            let R = 0;
            for (; R < 12 && u(...m(l + R + .25)) <= 0;) R += .25;
            const T = Math.min(V.range(4, 7), 1.2 + R / 2);
            h && T >= 2.6 && ot("jetty", m(l + T / 2 - 1.2), gt, [T, 1.2, .6], !0, "clearing");
            const W = v === "terraces" ? V.int(0, 1) : V.int(1, 3);
            for (let O = 0; O < W; O++) {
                const _ = (O % 2 ? -1 : 1) * (1.6 + O * .9),
                    tt = V.range(.5, T - 1.5),
                    st = gt + V.range(-.3, .3),
                    Q = V.range(4.2, 6),
                    G = h ? I(l + tt, _) : null;
                G && ot("canoe", G, st, [Q, .8, .4], !0, "clearing")
            }
            if (v === "riverside" || v === "stilt" || V.next() < .25) {
                const O = h ? I(l + 2, 7) : null;
                O && ot("fishTrap", O, gt, [1.6, .8, .8], !0), ot("fishRack", [nt[0] - n[0] * 3 + n[1] * 4, nt[1] - n[1] * 3 - n[0] * 4], gt + Math.PI / 2, [2.4, .6, 1.5])
            }
            V.next() < .85 && ot("lantern", [nt[0] - n[0] * 1.2, nt[1] - n[1] * 1.2], 0, [.3, .3, 1.9])
        }
        const Le = Zt.find(n => n.to === "water");
        if (Le) {
            let n = 0,
                l = 9,
                h = 0;
            for (let w = 0; w + 1 < Le.line.length && h < 4; w++) {
                const [m, I] = Le.line[w], [R, T] = Le.line[w + 1], W = Math.hypot(R - m, T - I);
                for (; n + W > l && h < 4;) {
                    const O = (l - n) / W,
                        _ = h % 2 ? 1.2 : -1.2;
                    ot("lantern", [m + (R - m) * O - (T - I) / W * _, I + (T - I) * O + (R - m) / W * _], 0, [.3, .3, 1.9]), h++, l += V.range(11, 16)
                }
                n += W
            }
        }
        zt && (ot("woodpile", jt(zt, zt.width / 2 + 1, 0), zt.angle, [1.8, .8, .9]), V.next() < .6 && ot("compost", jt(zt, -(zt.width / 2 + 1.6), -zt.depth / 2), 0, [1.4, 1.4, .6])), at && (ot("waterJar", jt(at, at.width * .3, at.depth / 2 + .7), 0, [.6, .6, .8]), V.next() < .7 && ot("bench", jt(at, -at.width * .25, at.depth / 2 + .8), at.angle + Math.PI / 2, [1.6, .4, .5]), at.roof.cover === "tin" && ot("rainTank", jt(at, at.width / 2 + 1, -at.depth * .2), 0, [1.4, 1.4, 1.8], !1, "clearing"), V.next() < .5 && ot("hammock", jt(at, at.width / 2 + 2.4, at.depth * .2), at.angle, [2.6, .8, 1])), ot("washingLine", [Y[0] - ut[1] * J * .7, Y[1] + ut[0] * J * .7], Ut, [V.range(4, 6), .2, 1.8]), V.next() < .7 && ot("lightString", [Y[0] + ut[0] * J * .3, Y[1] + ut[1] * J * .3], Ut + Math.PI / 2, [J * 1.5, .2, 3]), xt.some(n => n.kind === "cookhouse") || ot("hearth", [Y[0] + ut[1] * 2, Y[1] - ut[0] * 2], 0, [1, 1, .3]), ot("mortar", [Y[0] + ut[1] * J * .4, Y[1] - ut[0] * J * .4], 0, [.5, .5, .8]), Gt.some(n => n.crop === "maize" || n.crop === "manioc" || n.crop === "beans") && ot("dryingRack", [Y[0] + ut[1] * J * .8, Y[1] - ut[0] * J * .8], Ut + Math.PI / 2, [2.6, .8, 1.4]), V.next() < .5 && ot("lantern", [Y[0] + ut[0] * J * .8, Y[1] + ut[1] * J * .8], 0, [.3, .3, 1.9]);
        for (const n of xt) n.kind === "nursery" && ot("seedTray", jt(n, 0, n.depth / 2 + 1), n.angle + Math.PI / 2, [2, 1, .3]);
        if (v === "keepers" || v === "forestGarden" || V.next() < .15) {
            let n = V.int(2, 5);
            for (let l = 0; l < 60 && n > 0; l++) {
                const h = ht[Math.floor(V.next() * ht.length)];
                if (U[h] !== N.free) continue;
                const w = h % a;
                (!bt[h - 1] || !bt[h + 1] || !bt[h - a] || !bt[h + a] || w < 1) && (ot("beehive", k(h), 0, [.5, .5, .7]), n--)
            }
        }
        if (V.next() < .5) {
            const n = ht[Math.floor(V.next() * ht.length)];
            U[n] === N.free && ot("log", k(n), V.range(0, Et), [V.range(3, 6), .6, .6])
        }
        if (xt.some(n => n.kind === "coop") || V.next() < .5)
            for (let n = V.int(3, 7); n > 0; n--)
                for (let l = 0; l < 6; l++) {
                    const h = V.range(0, Et),
                        w = V.range(1, J),
                        m = [Y[0] + Math.cos(h) * w, Y[1] + Math.sin(h) * w],
                        I = i(m[0], m[1]);
                    if (!(I < 0 || U[I] === N.building) && !(u(m[0], m[1]) < dt.animal + 1)) {
                        ie.push({
                            kind: "chicken",
                            at: m,
                            roams: 5,
                            shows: "yard"
                        });
                        break
                    }
                }
        at && V.next() < .55 && ie.push({
            kind: "dog",
            at: jt(at, 1.5, at.depth / 2 + 1.5),
            roams: 8,
            shows: "yard"
        });
        const ba = n => {
                const l = i(n.at[0], n.at[1]);
                return l >= 0 && u(n.at[0], n.at[1]) >= dt.animal && U[l] !== N.building
            },
            va = ie.filter(n => n.kind === "duck" || ba(n)),
            We = o.fork("people"),
            io = xt.filter(n => n.role === "home").length,
            Ia = Math.max(1, io * 2 + We.int(-1, 1)),
            Sa = v === "keepers" ? We.int(0, 1) : We.int(0, 2 + io),
            Aa = [...new Set(Gt.map(n => n.crop))].filter(n => n !== "fallow"),
            Ha = Pe.map(n => n.kind);
        let co = 0;
        for (const n of Gt) n.crop !== "fallow" && (co += n.area);
        const lo = i(on[0], on[1]),
            Pa = ce.find(n => n.kind === "well"),
            Ra = ce.find(n => n.kind === "pond"),
            ee = {
                version: 1,
                seed: t,
                size: g,
                character: v,
                name: "",
                house: on,
                facing: (At == null ? void 0 : At.angle) ?? q,
                clearing: {
                    outline: Ae(ht, r * .8),
                    area: re,
                    canopy: $t(Lt.filter(n => n.kind === "forest" || n.kind === "emergent" || n.kind === "shade").length * 110 / Math.max(1, re), 0, .8)
                },
                yard: ga,
                buildings: xt,
                fields: Gt,
                orchards: Pe,
                trees: Lt,
                fences: Je,
                paths: Zt,
                ponds: ce,
                props: He,
                animals: va,
                levels: Qe,
                household: {
                    adults: Ia,
                    children: Sa,
                    years: We.int(Te ? 1 : 5, Te ? 5 : 45),
                    living: ""
                },
                about: "",
                facts: {
                    clearedAcres: re / xe,
                    tilledAcres: co / xe,
                    crops: Aa,
                    fruit: Ha,
                    water: b && L < 150 ? An(s.wet[P]) : Pa ? "well" : Ra ? "pond" : null,
                    toWater: b ? s.toWater[lo >= 0 ? lo : H] : 1 / 0,
                    aboveWater: b ? Math.max(0, s.rise[H]) : 0
                }
            };
        ee.name = Po(ee, o.fork("name"));
        const ho = Ro(ee);
        return ee.about = ho.about, ee.household.living = ho.living, ee
    }
    const D = {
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
        Oo = {
            thatch: D.thatch,
            palm: D.palm,
            tin: D.tin,
            cloth: D.cloth,
            plank: D.shingle
        },
        Rn = {
            plank: D.plank,
            bamboo: D.bamboo,
            wattle: D.wattle,
            clay: D.clay,
            open: D.wood,
            rail: D.wood
        },
        j = (t, e, c) => [t ** 2.2, e ** 2.2, c ** 2.2],
        qo = {
            thatch: [j(.45, .36, .23), j(.52, .43, .28), j(.38, .31, .21)],
            palm: [j(.47, .42, .27), j(.4, .37, .24), j(.53, .47, .3)],
            tin: [j(.54, .54, .52), j(.5, .33, .24), j(.56, .42, .33), j(.42, .47, .5)],
            cloth: [j(.28, .42, .55), j(.66, .62, .52), j(.35, .45, .33)],
            plank: [j(.36, .29, .22), j(.42, .34, .25)]
        },
        Fn = {
            plank: [j(.43, .33, .24), j(.5, .4, .3)],
            bamboo: [j(.58, .51, .34), j(.52, .47, .32)],
            wattle: [j(.53, .43, .32), j(.58, .47, .35)],
            clay: [j(.64, .5, .38), j(.8, .78, .72), j(.7, .62, .5)],
            open: [j(.36, .29, .22)],
            rail: [j(.36, .29, .22)]
        },
        Do = {
            thatch: .3,
            palm: .18,
            tin: 0,
            cloth: 0,
            plank: .05
        },
        yt = j(.33, .26, .19),
        se = j(.09, .07, .06),
        Cn = j(.46, .4, .28),
        jo = j(.5, .48, .42),
        It = .18;
    class Bo {
        constructor() {
            Mt(this, "positions", []);
            Mt(this, "normals", []);
            Mt(this, "colours", []);
            Mt(this, "glow", []);
            Mt(this, "surface", []);
            Mt(this, "finishes", []);
            Mt(this, "glowing", 0);
            Mt(this, "finish", D.plain);
            Mt(this, "overhang", 0);
            Mt(this, "foot", 0);
            Mt(this, "top", 0);
            Mt(this, "centre", [0, 0, 0])
        }
        making(e, c, o, s = 0) {
            this.finish = e, this.foot = c, this.top = o, this.overhang = s
        }
        triangle(e, c, o, s) {
            const a = c[0] - e[0],
                r = c[1] - e[1],
                g = c[2] - e[2],
                p = o[0] - e[0],
                M = o[1] - e[1],
                x = o[2] - e[2];
            let k = r * x - g * M,
                i = g * p - a * x,
                b = a * M - r * p;
            const u = Math.hypot(k, i, b);
            if (u < 1e-9) return;
            k /= u, i /= u, b /= u;
            const [S, v, f] = this.centre, d = (e[0] + c[0] + o[0]) / 3 - S, A = (e[1] + c[1] + o[1]) / 3 - v, E = (e[2] + c[2] + o[2]) / 3 - f, H = [e, c, o];
            k * d + i * A + b * E < 0 && (k = -k, i = -i, b = -b, H.reverse());
            const y = Math.hypot(k, i),
                $ = y < .3,
                K = $ ? 1 : -i / y,
                z = $ ? 0 : k / y,
                B = $ ? 1 : 1 / y;
            for (const L of H) this.positions.push(L[0], L[1], L[2]), this.normals.push(k, i, b), this.colours.push(s[0], s[1], s[2]), this.glow.push(this.glowing), this.surface.push(L[0] * K + L[1] * z, $ ? L[1] : L[2] * B, (L[2] - this.foot) * B, (this.top - L[2]) * B), this.finishes.push(this.finish, this.overhang)
        }
        quad(e, c, o, s, a) {
            this.triangle(e, c, o, a), this.triangle(e, o, s, a)
        }
        box(e, c, o, s, a, r, g) {
            const p = this.corners(e, c, o, s);
            for (let M = 0; M < 4; M++) {
                const x = p[M],
                    k = p[(M + 1) % 4];
                this.quad([...x, a], [...k, a], [...k, r], [...x, r], g)
            }
            this.quad([...p[0], r], [...p[1], r], [...p[2], r], [...p[3], r], g)
        }
        corners(e, c, o, s) {
            const a = Math.cos(c),
                r = Math.sin(c),
                g = (p, M) => [e[0] + M * a - p * r, e[1] + M * r + p * a];
            return [g(-o / 2, -s / 2), g(-o / 2, s / 2), g(o / 2, s / 2), g(o / 2, -s / 2)]
        }
        cylinder(e, c, o, s, a, r, g, p = 12) {
            const M = this.ring(e, c, o, s, p);
            for (let x = 0; x < p; x++) {
                const k = M[x],
                    i = M[(x + 1) % p];
                this.quad([...k, a], [...i, a], [...i, r], [...k, r], g)
            }
        }
        beam(e, c, o, s, a = 6, r = o >= .1) {
            const g = c[0] - e[0],
                p = c[1] - e[1],
                M = c[2] - e[2],
                x = Math.hypot(g, p, M);
            if (x < 1e-6) return;
            const k = [g / x, p / x, M / x],
                i = Math.abs(k[2]) < .9 ? [0, 0, 1] : [1, 0, 0];
            let b = [k[1] * i[2] - k[2] * i[1], k[2] * i[0] - k[0] * i[2], k[0] * i[1] - k[1] * i[0]];
            const u = Math.hypot(b[0], b[1], b[2]);
            b = b.map(d => d / u);
            const S = [k[1] * b[2] - k[2] * b[1], k[2] * b[0] - k[0] * b[2], k[0] * b[1] - k[1] * b[0]],
                v = this.centre;
            this.centre = [(e[0] + c[0]) / 2, (e[1] + c[1]) / 2, (e[2] + c[2]) / 2];
            const f = (d, A) => {
                const E = A / a * Math.PI * 2,
                    H = Math.cos(E) * o,
                    y = Math.sin(E) * o;
                return [d[0] + b[0] * H + S[0] * y, d[1] + b[1] * H + S[1] * y, d[2] + b[2] * H + S[2] * y]
            };
            for (let d = 0; d < a; d++) {
                const A = f(e, d),
                    E = f(e, d + 1),
                    H = f(c, d),
                    y = f(c, d + 1);
                this.quad(A, E, y, H, s), r && (this.triangle(e, E, A, s), this.triangle(c, H, y, s))
            }
            this.centre = v
        }
        ring(e, c, o, s, a) {
            const r = Math.cos(c),
                g = Math.sin(c),
                p = [];
            for (let M = 0; M < a; M++) {
                const x = M / a * Math.PI * 2,
                    k = Math.cos(x) * o,
                    i = Math.sin(x) * s;
                p.push([e[0] + i * r - k * g, e[1] + i * g + k * r])
            }
            return p
        }
    }

    function En(t, e, c, o, s, a, r) {
        const {
            form: g,
            rise: p,
            overhang: M
        } = e.roof, x = M;
        if (g === "none") return;
        const k = Oo[e.roof.cover],
            i = Do[e.roof.cover],
            b = (L, P, F) => {
                if (!(i <= 0)) {
                    t.making(k, P - i, F);
                    for (const [C, q] of L) t.quad([...C, P - i], [...q, P - i], [...q, P], [...C, P], r)
                }
            };
        if (e.plan !== "rect" || g === "cone") {
            t.making(k, a - x * .3, a + p);
            const L = 14,
                P = t.ring(c, e.angle, o / 2 + x, s / 2 + x, L),
                F = [c[0], c[1], a + p];
            for (let C = 0; C < L; C++) {
                const q = P[C],
                    X = P[(C + 1) % L];
                t.triangle([...q, a - x * .3], [...X, a - x * .3], F, r)
            }
            b(P.map((C, q) => [C, P[(q + 1) % L]]), a - x * .3, a + p);
            return
        }
        const [u, S, v, f] = t.corners(c, e.angle, o + 2 * x, s + 2 * x), d = a - x * .35;
        if (g === "flat") {
            t.making(k, a, a + .25), t.box(c, e.angle, o + 2 * x, s + 2 * x, a, a + .25, r);
            return
        }
        if (t.making(k, d, a + p), g === "shed") {
            const L = a + p;
            t.quad([...u, L], [...S, d], [...v, d], [...f, L], r), t.triangle([...u, d], [...S, d], [...u, L], r), t.triangle([...f, L], [...v, d], [...f, d], r), b([
                [S, v]
            ], d, L);
            return
        }
        const A = (L, P) => [(L[0] + P[0]) / 2, (L[1] + P[1]) / 2],
            E = A(u, S),
            H = A(f, v),
            y = a + p;
        if (g === "gable") {
            t.quad([...S, d], [...v, d], [...H, y], [...E, y], r), t.quad([...f, d], [...u, d], [...E, y], [...H, y], r), b([
                [S, v],
                [f, u]
            ], d, y);
            const L = Fn[e.walls][0];
            t.making(Rn[e.walls], d, y), t.triangle([...u, d], [...S, d], [...E, y], L), t.triangle([...v, d], [...f, d], [...H, y], L);
            return
        }
        const $ = Math.min(.5, (s + 2 * x) / (o + 2 * x) / 2),
            K = (L, P, F) => [L[0] + (P[0] - L[0]) * F, L[1] + (P[1] - L[1]) * F],
            z = K(E, H, $),
            B = K(E, H, 1 - $);
        t.quad([...S, d], [...v, d], [...B, y], [...z, y], r), t.quad([...f, d], [...u, d], [...z, y], [...B, y], r), t.triangle([...u, d], [...S, d], [...z, y], r), t.triangle([...v, d], [...f, d], [...B, y], r), b([
            [u, S],
            [S, v],
            [v, f],
            [f, u]
        ], d, y)
    }

    function $o(t, e, c, o) {
        const s = y => y[Math.floor(o.next() * y.length)],
            a = s(qo[e.roof.cover]),
            r = s(Fn[e.walls]),
            g = e.floor,
            p = g + e.wall,
            M = e.plan !== "rect",
            x = e.veranda.depth,
            k = e.veranda.wrap,
            i = e.width,
            b = e.depth,
            u = k ? i + 2 * x : i,
            S = b + (k ? 2 * x : x),
            v = k ? 0 : x / 2,
            f = [Math.cos(e.angle), Math.sin(e.angle)],
            d = [e.at[0] + f[0] * v, e.at[1] + f[1] * v];
        t.centre = [e.at[0], e.at[1], Math.min(g, c) + .3];
        const A = e.base.kind !== "ground" && g - c > .4,
            E = e.roof.form === "none" ? 0 : e.roof.overhang;
        if (t.making(D.wood, c, g), A) {
            const y = M ? t.ring(e.at, e.angle, i / 2, b / 2, 6) : t.corners(d, e.angle, u - It, S - It);
            for (const $ of y) t.box($, e.angle, It, It, c - .3, g, yt);
            t.box(d, e.angle, u, S, g - .25, g, yt)
        } else x > 0 && !M && t.box(d, e.angle, u, S, c - .2, g + .1, yt);
        const H = A ? g : c;
        if (t.making(Rn[e.walls], H, p, E + (k ? x : 0)), e.walls === "open" || e.walls === "rail") {
            const y = M ? t.ring(e.at, e.angle, i / 2, b / 2, 6) : t.corners(e.at, e.angle, i - It, b - It);
            for (const $ of y) t.box($, e.angle, It, It, g, p, yt);
            e.walls === "rail" && !M && t.box(e.at, e.angle, i, b, g, g + 1, yt)
        } else if (M) {
            t.cylinder(e.at, e.angle, i / 2, b / 2, g, p, r), t.making(D.opening, g, p, E), t.glowing = e.role === "home" ? .6 : 0;
            const y = [e.at[0] + f[0] * (b / 2 + .03), e.at[1] + f[1] * (b / 2 + .03)];
            t.box(y, e.angle, .9, .06, g, g + Math.min(1.9, e.wall * .85), se), t.glowing = 0
        } else {
            t.box(e.at, e.angle, i, b, Math.min(g, c), p, r);
            const y = (F, C) => {
                    const q = (C ? -1 : 1) * (b / 2 + .02);
                    return [e.at[0] + f[0] * q - f[1] * F, e.at[1] + f[1] * q + f[0] * F]
                },
                $ = Math.min(1, i * .3),
                K = e.door * (i - $),
                z = g + Math.min(2, e.wall * .85),
                B = e.role === "home";
            t.making(D.opening, g, p, E), t.glowing = B ? .35 : 0, t.box(y(K, !1), e.angle, $, .04, g, z, se);
            const L = g + e.wall * .42,
                P = Math.min(L + .6, g + e.wall * .85);
            if (e.wall > 1.8 && P > L + .2) {
                const F = [];
                if (i > 3.2)
                    for (const C of [-i / 2 + .9, i / 2 - .9]) Math.abs(C - K) > $ && F.push([C, !1]);
                i > 2.4 && F.push([(o.next() - .5) * (i - 2), !0]);
                for (const [C, q] of F) t.glowing = B && o.next() < .65 ? 1 : 0, t.box(y(C, q), e.angle, .6, .04, L, P, se)
            }
            if (e.lantern) {
                t.making(D.light, g, p, E), t.glowing = 2;
                const F = K + ($ / 2 + .3) * (K > 0 ? -1 : 1);
                t.box(y(F, !1), e.angle, .2, .2, z - .1, z + .15, Cn)
            }
            t.glowing = 0
        }
        if (t.making(D.wood, g, p, E), x > 0 && !M) {
            const y = t.corners(d, e.angle, u - It, S - It);
            for (const $ of [y[1], y[2]]) t.box($, e.angle, It, It, g, p, yt)
        }
        M ? En(t, e, e.at, i, b, p, a) : En(t, e, d, u, S, p, a)
    }

    function Go(t, e, c) {
        for (const o of e.props) {
            if (o.kind !== "lantern" && o.kind !== "lightString") continue;
            const s = c(o.at[0], o.at[1]);
            if (t.centre = [o.at[0], o.at[1], s], o.kind === "lantern") {
                const k = s + Math.max(1.2, o.size[2]);
                t.glowing = 0, t.making(D.wood, s, k), t.box(o.at, 0, .1, .1, s - .2, k - .2, yt), t.making(D.light, s, k), t.glowing = 2, t.box(o.at, 0, .26, .26, k - .25, k + .05, Cn);
                continue
            }
            const a = o.size[0],
                r = o.size[2],
                g = Math.cos(o.angle),
                p = Math.sin(o.angle),
                M = k => [o.at[0] + g * a * (k - .5), o.at[1] + p * a * (k - .5)];
            t.glowing = 0, t.making(D.wood, s, s + r);
            for (const k of [0, 1]) {
                const [i, b] = M(k);
                t.centre = [i, b, c(i, b)], t.box([i, b], o.angle, .12, .12, c(i, b) - .2, s + r, yt)
            }
            t.glowing = 1.6, t.making(D.light, s, s + r);
            const x = Math.max(4, Math.round(a / .9));
            for (let k = 1; k < x; k++) {
                const i = k / x,
                    [b, u] = M(i),
                    S = Math.sin(Math.PI * i) * Math.min(.8, a * .06);
                t.centre = [b, u, s], t.box([b, u], o.angle, .14, .14, s + r - S - .14, s + r - S, jo)
            }
        }
        t.glowing = 0
    }
    const Ne = j(.27, .21, .16),
        Qt = j(.55, .43, .3),
        No = j(.5, .45, .37),
        Uo = j(.42, .3, .2),
        zo = j(.22, .16, .11),
        _o = j(.5, .48, .44),
        Ko = j(.62, .36, .22),
        Tn = j(.16, .14, .13),
        Ln = j(.6, .6, .58),
        Yo = j(.3, .24, .15),
        Wn = j(.16, .27, .1),
        be = j(.62, .52, .3),
        Qo = j(.55, .55, .5),
        Ue = [j(.85, .83, .78), j(.7, .24, .18), j(.25, .4, .62), j(.83, .66, .24), j(.32, .52, .36), j(.6, .35, .55)];

    function Jo(t, e, c, o, s) {
        for (const a of e.props) {
            const [r, g, p] = a.size, M = Math.cos(a.angle), x = Math.sin(a.angle), k = (f, d) => [a.at[0] + M * f - x * d, a.at[1] + x * f + M * d], i = c(a.at[0], a.at[1]), b = a.afloat ? Math.max(i, o) : i, u = (f, d, A) => [...k(f, d), A], S = (f, d, A, E = .05) => {
                const [H, y] = k(f, d);
                t.making(D.wood, c(H, y), A), t.beam([H, y, c(H, y) - .2], [H, y, A], E, yt, 5)
            };
            t.centre = [a.at[0], a.at[1], b + .05], t.glowing = 0;
            const v = f => f[Math.floor(s.next() * f.length)];
            switch (a.kind) {
                case "canoe": {
                    const f = b + .05,
                        d = Math.max(.35, p),
                        A = [0, .12, .35, .65, .88, 1],
                        E = H => g / 2 * Math.sin(Math.PI * H) ** .6;
                    t.making(D.wood, f - .1, f + d), t.centre = [a.at[0], a.at[1], f + d * .6];
                    for (let H = 0; H < A.length - 1; H++) {
                        const y = A[H],
                            $ = A[H + 1],
                            K = (y - .5) * r,
                            z = ($ - .5) * r;
                        for (const B of [-1, 1]) t.quad(u(K, B * E(y), f + d), u(z, B * E($), f + d), u(z, 0, f - .1), u(K, 0, f - .1), Uo);
                        t.quad(u(K, -E(y) * .8, f + d * .5), u(z, -E($) * .8, f + d * .5), u(z, E($) * .8, f + d * .5), u(K, E(y) * .8, f + d * .5), zo)
                    }
                    break
                }
                case "jetty": {
                    const f = Math.max(i, o) + .45;
                    t.making(D.wood, f - .1, f), t.box(a.at, a.angle, g, r, f - .1, f, No);
                    for (let d = -r / 2 + .3; d <= r / 2; d += 2)
                        for (const A of [-g / 2 + .1, g / 2 - .1]) S(d, A, f);
                    break
                }
                case "woodpile": {
                    t.making(D.logs, i, i + p), t.box(a.at, a.angle, g, r, i, i + p, Qt);
                    break
                }
                case "washingLine": {
                    const f = Math.max(1.7, p);
                    S(-r / 2, 0, i + f), S(r / 2, 0, i + f), t.making(D.wood, i, i + f), t.beam(u(-r / 2, 0, i + f - .1), u(r / 2, 0, i + f - .1), .015, yt, 3), t.making(D.fabric, i, i + f), t.centre = [...k(0, -1), i + f];
                    for (let d = -r / 2 + .5; d < r / 2 - .6; d += .4 + s.next() * .5) {
                        const A = .4 + s.next() * .5,
                            E = .4 + s.next() * .5,
                            H = i + f - .1;
                        t.quad(u(d, 0, H), u(d + A, 0, H), u(d + A, .02, H - E), u(d, .02, H - E), v(Ue)), d += A
                    }
                    break
                }
                case "hearth": {
                    t.making(D.stone, i, i + .25);
                    for (let f = 0; f < 7; f++) {
                        const d = f / 7 * Math.PI * 2,
                            A = [a.at[0] + Math.cos(d) * .55, a.at[1] + Math.sin(d) * .55];
                        t.centre = [A[0], A[1], i], t.box(A, d, .26, .22, i - .05, i + .18 + s.next() * .08, _o)
                    }
                    t.centre = [a.at[0], a.at[1], i - .2], t.making(D.heap, i, i + .1), t.glowing = 1.4, t.cylinder(a.at, 0, .35, .35, i - .05, i + .06, Tn, 8), t.box(a.at, 0, .6, .6, i + .05, i + .06, Tn), t.glowing = 0;
                    break
                }
                case "dryingRack":
                case "fishRack": {
                    const f = Math.max(1.4, p);
                    for (const A of [-r / 2, r / 2]) S(A, 0, i + f);
                    t.making(D.wood, i, i + f), t.beam(u(-r / 2, 0, i + f), u(r / 2, 0, i + f), .04, yt, 4);
                    const d = a.kind === "fishRack";
                    t.making(d ? D.plain : D.thatch, i, i + f);
                    for (let A = -r / 2 + .3; A < r / 2 - .2; A += d ? .25 : .4) {
                        const [E, H] = k(A, 0);
                        t.centre = [E, H, i + f - .3], t.box([E, H], a.angle, d ? .08 : .2, d ? .03 : .2, i + f - (d ? .45 : .7), i + f - .04, d ? Qo : be)
                    }
                    break
                }
                case "waterJar": {
                    t.making(D.clay, i, i + .6), t.cylinder(a.at, 0, .24, .24, i, i + .55, Ko, 8), t.making(D.opening, i, i + .6), t.box(a.at, 0, .28, .28, i + .55, i + .56, se);
                    break
                }
                case "mortar": {
                    t.making(D.wood, i, i + .5), t.cylinder(a.at, 0, .2, .2, i, i + .5, Ne, 8), t.box(a.at, 0, .36, .36, i + .5, i + .5, Ne), t.beam([a.at[0], a.at[1], i + .45], [a.at[0] + .05, a.at[1], i + 1.5], .04, Qt, 4);
                    break
                }
                case "bench": {
                    t.making(D.wood, i, i + .45), t.box(a.at, a.angle, .35, Math.max(1.2, r), i + .4, i + .46, Qt);
                    for (const f of [-.45, .45]) {
                        const [d, A] = k(f * Math.max(1.2, r), 0);
                        t.box([d, A], a.angle, .3, .08, i, i + .4, yt)
                    }
                    break
                }
                case "hammock": {
                    for (const E of [-r / 2, r / 2]) S(E, 0, i + 1.4 + .2);
                    t.making(D.fabric, i, i + 1.4);
                    const d = v(Ue),
                        A = 8;
                    for (let E = 0; E < A; E++) {
                        const H = (E / A - .5) * r * .85,
                            y = ((E + 1) / A - .5) * r * .85,
                            $ = K => i + 1.4 - Math.cos(Math.PI * K / (r * .85)) * .6;
                        t.quad(u(H, -.45, $(H) + .05), u(y, -.45, $(y) + .05), u(y, .45, $(y) + .05), u(H, .45, $(H) + .05), d)
                    }
                    break
                }
                case "fishTrap": {
                    const f = b;
                    t.making(D.wattle, f - .3, f + .4), t.cylinder(a.at, a.angle, .3, .3, f - .3, f + .3, be, 8), S(0, .35, f + .8);
                    break
                }
                case "beehive": {
                    S(0, 0, i + .8, .06), t.making(D.bamboo, i + .8, i + 1.25), t.cylinder(a.at, 0, .2, .2, i + .8, i + 1.25, Qt, 8), t.making(D.thatch, i + 1.2, i + 1.55), t.centre = [a.at[0], a.at[1], i + 1.2];
                    const f = t.ring(a.at, 0, .32, .32, 8);
                    for (let d = 0; d < 8; d++) t.triangle([...f[d], i + 1.2], [...f[(d + 1) % 8], i + 1.2], [a.at[0], a.at[1], i + 1.55], be);
                    break
                }
                case "scarecrow": {
                    S(0, 0, i + 1.8, .04), t.making(D.wood, i, i + 1.8), t.beam(u(0, -.6, i + 1.4), u(0, .6, i + 1.4), .03, yt, 4), t.making(D.fabric, i, i + 1.8), t.box(a.at, a.angle, .45, .2, i + .9, i + 1.45, v(Ue)), t.making(D.thatch, i + 1.6, i + 1.95), t.cylinder(a.at, 0, .25, .25, i + 1.75, i + 1.8, be, 8);
                    break
                }
                case "log": {
                    const f = Math.max(.2, g / 2),
                        d = k(-r / 2, 0),
                        A = k(r / 2, 0);
                    t.making(D.wood, i, i + 2 * f), t.beam([...d, c(d[0], d[1]) + f * .8], [...A, c(A[0], A[1]) + f * .8], f, Ne, 7);
                    break
                }
                case "trough": {
                    t.making(D.wood, i, i + p), t.box(a.at, a.angle, g, r, i, i + p, yt), t.making(D.opening, i, i + p), t.box(a.at, a.angle, g * .7, r * .9, i + p, i + p + .005, se);
                    break
                }
                case "compost": {
                    t.making(D.heap, i, i + .7);
                    const f = t.ring(a.at, 0, .9, .75, 9),
                        d = [a.at[0], a.at[1], i + .7];
                    for (let A = 0; A < 9; A++) t.triangle([...f[A], i - .05], [...f[(A + 1) % 9], i - .05], d, Yo);
                    break
                }
                case "rainTank": {
                    t.making(D.tin, i, i + 1.2), t.cylinder(a.at, 0, .45, .45, i, i + 1.2, Ln, 10), t.box(a.at, 0, .9, .9, i + 1.2, i + 1.21, Ln);
                    break
                }
                case "seedTray": {
                    t.making(D.wood, i, i + .8), t.box(a.at, a.angle, .6, Math.max(1, r), i + .6, i + .75, Qt), t.making(D.leaves, i, i + .9), t.box(a.at, a.angle, .5, Math.max(1, r) * .9, i + .75, i + .85, Wn);
                    for (const f of [-.4, .4]) S(f * Math.max(1, r), 0, i + .6);
                    break
                }
            }
        }
        t.glowing = 0
    }

    function Xo(t, e, c) {
        for (const o of e.fences) {
            const s = o.closed ? [...o.line, o.line[0]] : o.line;
            for (let a = 0; a + 1 < s.length; a++) {
                const r = s[a],
                    g = s[a + 1],
                    p = Math.hypot(g[0] - r[0], g[1] - r[1]);
                if (p < .05) continue;
                const M = Math.max(1, Math.round(p / 2));
                for (let x = 0; x < M; x++) {
                    const k = x / M,
                        i = (x + 1) / M,
                        b = [r[0] + (g[0] - r[0]) * k, r[1] + (g[1] - r[1]) * k],
                        u = [r[0] + (g[0] - r[0]) * i, r[1] + (g[1] - r[1]) * i],
                        S = [(b[0] + u[0]) / 2, (b[1] + u[1]) / 2];
                    if (o.gate && Math.hypot(S[0] - o.gate[0], S[1] - o.gate[1]) < 1) continue;
                    const v = c(b[0], b[1]),
                        f = c(u[0], u[1]),
                        d = o.height,
                        A = Math.hypot(u[0] - b[0], u[1] - b[1]) || 1;
                    if (t.centre = [S[0] - (u[1] - b[1]) / A, S[1] + (u[0] - b[0]) / A, (v + f) / 2 - 1], o.kind === "hedge") {
                        t.making(D.leaves, Math.min(v, f), Math.max(v, f) + d);
                        const E = Math.atan2(u[1] - b[1], u[0] - b[0]);
                        t.box(S, E, .8, Math.hypot(u[0] - b[0], u[1] - b[1]) + .3, Math.min(v, f) - .1, (v + f) / 2 + d, Wn);
                        continue
                    }
                    if (t.making(D.wood, v, v + d), t.beam([b[0], b[1], v - .2], [b[0], b[1], v + d], .05, yt, 5), o.kind === "rail")
                        for (const E of [.45, .9]) t.beam([b[0], b[1], v + d * E], [u[0], u[1], f + d * E], .035, Qt, 4);
                    else t.making(D.wattle, Math.min(v, f), Math.max(v, f) + d), t.quad([b[0], b[1], v - .05], [u[0], u[1], f - .05], [u[0], u[1], f + d], [b[0], b[1], v + d], j(.37, .31, .23))
                }
            }
        }
    }

    function Vo(t) {
        return !(t.base.kind === "tree" && t.kind === "canopyPlatform")
    }

    function Zo(t, e, c = -1 / 0) {
        const o = new Bo,
            s = new me(t.seed ^ 1540483477).fork("mesh"),
            a = [],
            r = (p, M) => {
                for (let x = a.length / 2; x < o.positions.length / 3; x++) {
                    const [k, i, b] = o.positions.slice(x * 3, x * 3 + 3);
                    a.push(p, b - (M ?? e(k, i)))
                }
            };
        t.buildings.forEach((p, M) => {
            if (!Vo(p)) return;
            const x = e(p.at[0], p.at[1]);
            $o(o, p, x, s.fork(p.id)), r(M, x)
        });
        const g = t.buildings.length;
        return Go(o, t, e), r(g), Jo(o, t, e, c, s.fork("props")), r(g + 1), Xo(o, t, e), r(g + 2), {
            parts: new Float32Array(a),
            positions: new Float32Array(o.positions),
            normals: new Float32Array(o.normals),
            colours: new Float32Array(o.colours),
            glow: new Float32Array(o.glow),
            surface: new Float32Array(o.surface),
            finish: new Float32Array(o.finishes)
        }
    }
    const On = [...Object.keys(De), "orchard"];

    function qn(t, e) {
        const c = (e % Math.PI + Math.PI) % Math.PI / Math.PI;
        return 1 + On.indexOf(t) * 64 + Math.round(c * 64) % 64
    }

    function Dn(t, e, c, o) {
        const s = o[0] - c[0],
            a = o[1] - c[1],
            r = s * s + a * a,
            g = r > 0 ? Math.max(0, Math.min(1, ((t - c[0]) * s + (e - c[1]) * a) / r)) : 0,
            p = c[0] + s * g - t,
            M = c[1] + a * g - e;
        return Math.sqrt(p * p + M * M)
    }

    function ta(t, e, c) {
        let o = 1 / 0;
        for (let s = 0; s < c.length; s++) o = Math.min(o, Dn(t, e, c[s], c[(s + 1) % c.length]));
        return o
    }

    function ze(t, e, c) {
        if (c.length < 3) return 1 / 0;
        const o = ta(t, e, c);
        return ke(t, e, c) ? -o : o
    }
    const ve = (t, e = 0) => {
            let c = 1 / 0,
                o = 1 / 0,
                s = -1 / 0,
                a = -1 / 0;
            for (const [r, g] of t) c = Math.min(c, r), o = Math.min(o, g), s = Math.max(s, r), a = Math.max(a, g);
            return {
                x0: c - e,
                y0: o - e,
                x1: s + e,
                y1: a + e
            }
        },
        Ie = (t, e, c) => Math.hypot(Math.max(c.x0 - t, 0, t - c.x1), Math.max(c.y0 - e, 0, e - c.y1)),
        Jt = 64;

    function ea(t, e) {
        const c = new Float32Array(e * e * 4),
            o = t.size / e,
            s = [...t.fields.map(M => ({
                outline: M.outline,
                code: qn(M.crop, M.rows.angle)
            })), ...t.orchards.map(M => ({
                outline: M.outline,
                code: qn("orchard", 0)
            }))].filter(M => M.outline.length >= 3).map(M => ({
                ...M,
                box: ve(M.outline)
            })),
            a = t.paths.filter(M => M.height <= 0 && M.kind !== "ropeWalk" && M.line.length > 1).map(M => ({
                ...M,
                box: ve(M.line, M.width)
            })),
            r = t.yard.length >= 3 ? t.yard : null,
            g = r ? ve(r) : null,
            p = ve(t.clearing.outline);
        for (let M = 0; M < e; M++)
            for (let x = 0; x < e; x++) {
                const k = (x + .5) * o,
                    i = (M + .5) * o,
                    b = (M * e + x) * 4;
                c[b] = Ie(k, i, p) > Jt ? Jt : ze(k, i, t.clearing.outline);
                let u = Jt;
                r && g && Ie(k, i, g) < Jt && (u = ze(k, i, r));
                for (const f of a)
                    if (!(Ie(k, i, f.box) > u))
                        for (let d = 0; d + 1 < f.line.length; d++) u = Math.min(u, Dn(k, i, f.line[d], f.line[d + 1]) - f.width / 2);
                c[b + 1] = u;
                let S = Jt,
                    v = 0;
                for (const f of s) {
                    if (Ie(k, i, f.box) > S) continue;
                    const d = ze(k, i, f.outline);
                    d < S && (S = d, v = f.code)
                }
                c[b + 2] = S, c[b + 3] = S < Jt ? v : 0
            }
        return c
    }
    const na = 1.1,
        oa = 110,
        ct = na,
        _e = oa,
        pt = t => {
            const e = parseInt(t.slice(1), 16),
                c = o => (o / 255) ** 2.2;
            return [c(e >> 16 & 255), c(e >> 8 & 255), c(e & 255)]
        },
        Ke = {
            manioc: pt("#6f9a4c"),
            maize: pt("#c2b65a"),
            rice: pt("#8fc87e"),
            taro: pt("#5fa07c"),
            beans: pt("#86ad5c"),
            yam: pt("#958f52"),
            pineapple: pt("#a9a65c"),
            sugarcane: pt("#9cbf6c"),
            vegetables: pt("#64b260"),
            pasture: pt("#a3c477"),
            fallow: pt("#a79a6c"),
            orchard: pt("#8aa564")
        },
        aa = pt("#9a7a52"),
        Xt = pt("#6e5236"),
        sa = pt("#3a6a72"),
        jn = {
            forest: "#2c5a26",
            emergent: "#23502a",
            shade: "#386f2c",
            palm: "#5a923a",
            coconut: "#679e40",
            banana: "#8cbb48",
            cacao: "#4c6a2c",
            citrus: "#4f7a30",
            mango: "#3c7f36",
            papaya: "#6b9638",
            breadfruit: "#479446",
            sapling: "#6f9a48",
            stump: "#6b4a2a"
        },
        Vt = (t, e, c) => {
            const o = Math.min(1, Math.max(0, (c - t) / (e - t)));
            return o * o * (3 - 2 * o)
        };

    function ra(t) {
        const e = s => t.x0 + s * ct,
            c = s => t.z0 + s * ct,
            o = it.sea > -1e8;
        return {
            size: _e,
            height: (s, a) => Kt(e(s), c(a)) / ct,
            water: (s, a) => o && wn(e(s), c(a)) < it.sea ? "sea" : null,
            surface: () => it.sea / ct,
            canopy: (s, a) => Mo(e(s), c(a))
        }
    }

    function ia(t) {
        const e = ko,
            c = ea(t, e),
            o = new Uint8Array(e * e * 4),
            s = new Uint8Array(e * e * 4),
            a = t.size / e,
            r = t.buildings.map(p => ({
                x: p.at[0],
                y: p.at[1],
                c: Math.cos(p.angle),
                s: Math.sin(p.angle),
                hw: p.width / 2 + (p.veranda.depth > 0 ? p.veranda.depth * .5 : 0),
                hd: p.depth / 2,
                raised: p.base.kind !== "ground"
            })),
            g = [...t.trees, ...t.orchards.flatMap(p => p.trees)].map(p => ({
                x: p.at[0],
                y: p.at[1],
                r: p.crown
            }));
        for (let p = 0; p < e; p++)
            for (let M = 0; M < e; M++) {
                const x = (p * e + M) * 4,
                    k = (M + .5) * a,
                    i = (p + .5) * a,
                    b = c[x],
                    u = c[x + 1],
                    S = c[x + 2],
                    v = c[x + 3];
                let f = 0,
                    d = 0,
                    A = 0,
                    E = 0,
                    H = 0;
                const y = (B, L) => {
                    f += (B[0] - f) * L, d += (B[1] - d) * L, A += (B[2] - A) * L, E += (1 - E) * L
                };
                if (v > 0) {
                    const B = On[Math.floor((v - 1) / 64)],
                        L = (v - 1) % 64 / 64 * Math.PI,
                        P = 1 - Vt(-.6, .3, S);
                    if (B === "pasture") y(Ke.pasture, P * .35);
                    else {
                        const F = -k * Math.sin(L) + i * Math.cos(L),
                            C = .5 + .5 * Math.cos(F / 1.4 * Math.PI * 2),
                            q = Ke[B] ?? Ke.fallow,
                            X = [Xt[0] + (q[0] - Xt[0]) * (.45 + .55 * C), Xt[1] + (q[1] - Xt[1]) * (.45 + .55 * C), Xt[2] + (q[2] - Xt[2]) * (.45 + .55 * C)];
                        y(X, P * (B === "orchard" ? .5 : .95)), H = Math.max(H, P * (B === "orchard" ? .4 : .92))
                    }
                }
                const $ = 1 - Vt(-.5, .4, u);
                y(aa, $), H = Math.max(H, $);
                const K = 1 - Vt(-6, 2, b);
                H = Math.max(H, K * .35);
                for (const B of t.ponds) {
                    const L = k - B.at[0],
                        P = i - B.at[1],
                        F = B.kind === "well" ? .8 : 3;
                    if (L * L + P * P < (F + 2) ** 2) {
                        const C = 1 - Vt(F - .4, F + .3, Math.hypot(L, P));
                        y(sa, C), H = Math.max(H, C)
                    }
                }
                let z = 0;
                for (const B of r) {
                    const L = k - B.x,
                        P = i - B.y,
                        F = Math.abs(L * B.c + P * B.s) - B.hw,
                        C = Math.abs(-L * B.s + P * B.c) - B.hd,
                        q = Math.hypot(Math.max(F, 0), Math.max(C, 0)),
                        X = B.raised ? .35 : .5;
                    z = Math.max(z, X * (1 - Vt(0, 2.2, q)))
                }
                for (const B of g) {
                    const L = Math.hypot(k - B.x, i - B.y) / Math.max(B.r, .5);
                    L < 1.2 && (z = Math.max(z, .28 * (1 - Vt(.2, 1.2, L))))
                }
                o[x] = Math.round(Math.sqrt(f) * 255), o[x + 1] = Math.round(Math.sqrt(d) * 255), o[x + 2] = Math.round(Math.sqrt(A) * 255), o[x + 3] = Math.round(Math.min(1, E) * 255), s[x] = Math.round(z * 255), s[x + 1] = Math.round(H * 255)
            }
        return {
            paint: o,
            lie: s
        }
    }

    function ca(t, e) {
        const c = (s, a) => {
                const r = new Float32Array(s.length);
                for (let g = 0; g < s.length; g += 3) a ? (r[g] = t.x0 + s[g] * ct, r[g + 1] = s[g + 2] * ct, r[g + 2] = t.z0 + s[g + 1] * ct) : (r[g] = s[g], r[g + 1] = s[g + 2], r[g + 2] = s[g + 1]);
                return r
            },
            o = (s, a) => {
                const r = s.slice();
                for (let g = 0; g + 3 * a <= s.length; g += 3 * a)
                    for (let p = 0; p < a; p++) r[g + a + p] = s[g + 2 * a + p], r[g + 2 * a + p] = s[g + a + p];
                return r
            };
        return {
            positions: o(c(e.positions, !0), 3),
            normals: o(c(e.normals, !1), 3),
            colours: o(e.colours, 3),
            glow: o(e.glow, 1)
        }
    }

    function la(t) {
        Object.assign(it, t.land);
        const {
            site: e
        } = t, c = ra(e), o = Wo(e.seed, c, {
            lean: {
                terraces: .2,
                stripFarm: 2.2,
                compound: 1.8,
                riverside: 1.5
            }
        }), s = ca(e, Zo(o, c.height, it.sea > -1e8 ? it.sea / ct : -1e9)), {
            paint: a,
            lie: r
        } = ia(o), g = [...o.trees, ...o.orchards.flatMap(u => u.trees)].filter(u => u.kind !== "stump" && u.kind !== "forest" && u.kind !== "emergent"), p = new Float32Array(g.length * 8);
        g.forEach((u, S) => {
            const v = e.x0 + u.at[0] * ct,
                f = e.z0 + u.at[1] * ct,
                d = pt(jn[u.kind] ?? jn.forest),
                A = Math.min(u.height * ct, 10);
            p.set([v, Kt(v, f), f, A, Math.min(u.crown * ct, 2.6), ...d], S * 8)
        });
        const M = o.buildings.filter(u => !(u.base.kind === "tree" && u.kind === "canopyPlatform")),
            x = new Float32Array(M.length * 8);
        M.forEach((u, S) => {
            const v = e.x0 + u.at[0] * ct,
                f = e.z0 + u.at[1] * ct;
            x.set([v, f, Math.cos(u.angle), Math.sin(u.angle), (u.width / 2 + u.roof.overhang) * ct, (u.depth / 2 + u.roof.overhang) * ct, Kt(v, f), (u.floor + u.wall + u.roof.rise) * ct], S * 8)
        });
        const k = [];
        for (const u of o.fields) {
            if (k.length >= 8) break;
            if (u.crop === "pasture" || u.crop === "fallow" || u.area < 250) continue;
            let S = 0,
                v = 0;
            for (const [A, E] of u.outline) S += A, v += E;
            if (S /= u.outline.length, v /= u.outline.length, !ke(S, v, u.outline)) continue;
            const f = e.x0 + S * ct,
                d = e.z0 + v * ct;
            k.push(f, Kt(f, d), d, u.rows.angle)
        }
        const i = [];
        if ((e.seed >>> 3) % 100 / 100 < .45) {
            let u = {
                score: -1,
                x: 0,
                y: 0
            };
            for (let S = 0; S < 24; S++) {
                const v = S / 24 * Math.PI * 2,
                    f = 11 + S % 3 * 4,
                    d = o.house[0] + Math.cos(v) * f,
                    A = o.house[1] + Math.sin(v) * f;
                if (d < 8 || A < 8 || d > _e - 8 || A > _e - 8 || [...o.fields.map(y => y.outline), ...o.orchards.map(y => y.outline)].some(y => y.length > 2 && ke(d, A, y))) continue;
                let H = 1 / 0;
                for (const y of o.buildings) H = Math.min(H, Math.hypot(d - y.at[0], A - y.at[1]) - Math.max(y.width, y.depth) / 2);
                H > u.score && (u = {
                    score: H,
                    x: d,
                    y: A
                })
            }
            if (u.score > 3) {
                const S = e.x0 + u.x * ct,
                    v = e.z0 + u.y * ct;
                i.push(S, Kt(S, v), v, e.seed % 1e3 / 1e3)
            }
        }
        const b = new Float32Array(k.slice(0, 8));
        return {
            name: o.name,
            scarecrows: b,
            pumps: new Float32Array(i),
            ground: Kt(e.x, e.z),
            character: o.character,
            ...s,
            paint: a,
            lie: r,
            trees: p,
            boxes: x
        }
    }
    const Ye = self;
    Ye.onmessage = ({
        data: t
    }) => {
        try {
            const e = la(t);
            Ye.postMessage({
                id: t.id,
                made: e
            }, [e.positions.buffer, e.normals.buffer, e.colours.buffer, e.glow.buffer, e.paint.buffer, e.lie.buffer, e.trees.buffer, e.boxes.buffer, e.scarecrows.buffer, e.pumps.buffer])
        } catch (e) {
            Ye.postMessage({
                id: t.id,
                error: e instanceof Error ? e.message : String(e)
            })
        }
    }
})();