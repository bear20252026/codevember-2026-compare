import {
  dm as c,
  cr as l,
  ds as m,
  aV as p,
  j as f,
  aW as g
} from "./codevember-DZnWM2p0.js";
import {
  c as h
} from "./surface-maker-Ckf5nmvY.js";
import {
  s as S,
  W as k
} from "./bodies-B2v3WFcI.js";
import {
  O as w
} from "./orbit-camera-BVCv3fTx.js";

function y(o) {
  const {
    scene: a,
    camera: i,
    canvas: d
  } = o;
  c.value.set(1e3, 200, 0);
  const r = new l("#fff4e0", 3);
  r.position.copy(c.value), a.add(r, new m("#9aaad0", .38), S());
  const e = new k({
    radius: 1,
    surface: {
      kind: "temperate",
      seed: 1337,
      faceSize: 128,
      hydrologySize: 48,
      landFraction: .7,
      relief: .04
    },
    sea: "water",
    clouds: {
      cover: .5,
      seed: 3
    },
    air: {
      colour: [.18, .42, 1],
      height: .06,
      strength: 1
    }
  });
  a.add(e.group);
  const t = h(1);
  t.make(e.look.surface).then(s => e.setSurface(s));
  const n = new w(i, d, {
      centre: s => s.copy(e.group.position),
      radius: 1,
      nearest: .01,
      farthest: 8
    }, {
      height: 3
    }),
    u = o.onFrame(s => {
      e.update(s), n.update(s)
    });
  return () => {
    u(), n.dispose(), t.dispose(), e.dispose()
  }
}
const v = [{
  keys: ["drag"],
  does: "Turn"
}, {
  keys: ["scroll"],
  does: "Come down"
}];

function C() {
  const {
    mount: o,
    error: a
  } = p({}, y);
  return f.jsx(g, {
    slug: "template",
    stage: o,
    error: a,
    controls: v
  })
}
export {
  C as
  default
};