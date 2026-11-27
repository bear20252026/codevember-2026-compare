var be = Object.defineProperty;
var ge = (o, t, e) => t in o ? be(o, t, {
  enumerable: !0,
  configurable: !0,
  writable: !0,
  value: e
}) : o[t] = e;
var l = (o, t, e) => ge(o, typeof t != "symbol" ? t + "" : t, e);
import {
  u as f,
  aq as M,
  a6 as w,
  t as ye,
  aF as H,
  aQ as Te,
  Q as xe,
  af as Ut,
  W as Me,
  H as Ee,
  bs as Ce,
  bu as Dt,
  bv as Ne,
  bw as It,
  v as E,
  i as h,
  y as Z,
  o as ht,
  as as dt,
  m as Rt,
  x as _,
  n as Mt,
  a5 as Yt,
  e as I,
  U as K,
  d as Zt,
  A as Se,
  c as we,
  q as P,
  aP as De,
  g as Et,
  p as Ht,
  a0 as ft,
  a7 as Re,
  a3 as Pe,
  aH as ve,
  ak as rt,
  F as lt,
  I as Y,
  at as pt,
  an as te,
  ao as ee,
  bR as B,
  dQ as Ae,
  ap as se,
  dR as bt,
  ci as ie,
  ab as ut,
  cD as Oe,
  cC as ze,
  dS as V,
  dT as oe,
  dU as Vt,
  cB as mt,
  aw as Q,
  T as Kt,
  dV as Le,
  z as Gt,
  ar as Wt,
  dW as ke,
  dL as tt,
  dX as J,
  bE as Xt,
  c_ as qt,
  cE as je,
  ba as Fe,
  aU as Be
} from "./codevember-DZnWM2p0.js";
import {
  f as Ue,
  l as Ie
} from "./cloud-noise-7u1VXvl-.js";
import "./three.module-DuJ7aB0h.js";
const Ye = {
    cover: .45,
    wind: [1.6, .7],
    density: 1.1,
    tile: 50,
    billow: .9,
    rayleigh: .0022,
    mie: .005
  },
  Ze = 31 / 12,
  He = 83 / 12,
  Ve = 10 / 12,
  Ke = .72,
  Ge = .3,
  We = 320,
  Qt = 40,
  Xe = [.42, .72, 1.6],
  Ct = .72;
class bs {
  constructor(t, e = {}) {
    l(this, "mesh");
    l(this, "look");
    l(this, "wind", f(new M));
    l(this, "age", f(0));
    l(this, "cover", f(.45));
    l(this, "density", f(.55));
    l(this, "billow", f(.9));
    l(this, "tile", f(56));
    l(this, "sun", f(new w(0, 1, 0)));
    l(this, "sunColour", f(new w(1.5, 1.36, 1.15)));
    l(this, "skyColour", f(new w(.3, .34, .44)));
    l(this, "noise", Ue());
    l(this, "noiseNode", ye(this.noise));
    l(this, "heights");
    l(this, "heightsNode");
    l(this, "groundScale", f(1));
    l(this, "opacity", f(1));
    l(this, "base", f(0));
    l(this, "top", f(1));
    l(this, "half", f(1));
    l(this, "zoom", f(1));
    l(this, "ceiling", f(1e6));
    l(this, "bounds");
    l(this, "ground", f(0));
    l(this, "rayleigh", f(.006));
    l(this, "mie", f(.012));
    l(this, "disposed", !1);
    l(this, "densityAt", t => {
      const e = t.add(.5),
        s = e.xz.add(this.wind),
        i = e.y.sub(this.base).div(this.top.sub(this.base)),
        a = this.tile,
        n = E(this.age.mul(.0011), this.age.mul(7e-4), 0),
        r = this.noiseNode.sample(E(e.x, e.z, this.age.mul(.4)).div(a.mul(He))).level(h(0)).r,
        c = this.half.div(this.zoom),
        g = Z(0, 14, c.sub(ht(s.x))).mul(Z(0, 14, c.sub(ht(s.y)))),
        b = dt(this.cover.mul(Z(.35, .65, r).mul(1.7).add(.1)).mul(g), 0, 1),
        D = Rt(.45, 1, b),
        L = Z(0, .2, i).mul(h(1).sub(Z(D.mul(.45), D, i))),
        d = e.add(r.sub(.5).mul(2 * Ve).mul(a)),
        y = this.noiseNode.sample(d.div(a).add(n)).level(h(0)).r.mul(.62).add(this.noiseNode.sample(d.div(a.mul(Ze)).add(n.zxy).add(.37)).level(h(0)).r.mul(.38)),
        x = this.billow.mul(Ge),
        C = dt(y.sub(x).div(h(Ke).sub(x)), 0, 1),
        p = dt(C.mul(L).sub(h(1).sub(b)).div(_(b, .001)), 0, 1);
      return Mt(i.greaterThan(0).and(i.lessThan(1)), p, h(0))
    });
    l(this, "densityAtWorld", t => this.densityAt(Yt(t.sub(E(this.wind.x, 0, this.wind.y)))));
    l(this, "towardsSun", t => {
      let e = h(0);
      for (const s of [.7, 1.8, 3.4, 6]) e = e.add(this.densityAtWorld(t.add(this.sun.mul(s))));
      return I(e.mul(this.density).mul(-2.2))
    });
    this.look = {
      ...Ye,
      ...e
    }, this.heights = this.heightTexture(t), this.heightsNode = H(this.heights), this.setBounds(t), Ie(a => {
      if (this.disposed) {
        a.dispose();
        return
      }
      this.noise.dispose(), this.noise = a, this.noiseNode.value = a
    });
    const s = new Te(1, 1, 1),
      i = new xe({
        transparent: !0,
        depthWrite: !1,
        side: Ut
      });
    i.colorNode = this.march(), this.mesh = new Me(s, i), this.mesh.renderOrder = 2, this.placeBox(t)
  }
  setEye(t, e = 0) {
    const s = this.mesh,
      i = e * 2,
      a = Math.abs(t.x - s.position.x) < s.scale.x / 2 + i && Math.abs(t.y - s.position.y) < s.scale.y / 2 + i && Math.abs(t.z - s.position.z) < s.scale.z / 2 + i,
      n = s.material,
      r = a ? Ee : Ut;
    n.side !== r && (n.side = r, n.depthTest = !a, n.needsUpdate = !0)
  }
  setBounds(t) {
    this.base.value = t.base, this.ground.value = t.ground ?? 0, this.top.value = t.top, this.half.value = t.size / 2, this.bounds = t, this.mesh && this.placeBox(t), this.heights.image.width !== t.size ? (this.heights.dispose(), this.heights = this.heightTexture(t), this.heightsNode.value = this.heights) : (this.heights.image.data.set(t.tops), this.heights.needsUpdate = !0)
  }
  placeBox(t) {
    const e = Math.min(t.top * this.zoom.value, this.ceiling.value);
    this.mesh.scale.set(t.size, e, t.size), this.mesh.position.set(0, e / 2, 0)
  }
  setZoom(t) {
    t !== this.zoom.value && (this.zoom.value = t, this.placeBox(this.bounds))
  }
  setCeiling(t) {
    this.ceiling.value = t, this.placeBox(this.bounds)
  }
  heightTexture(t) {
    const e = new Ce(Float32Array.from(t.tops), t.size, t.size, Dt, Ne);
    return e.minFilter = It, e.magFilter = It, e.needsUpdate = !0, e
  }
  shift(t, e) {
    this.wind.value.x += t, this.wind.value.y += e
  }
  setTops(t) {
    this.heights.image.data.set(t), this.heights.needsUpdate = !0
  }
  setOpacity(t) {
    this.opacity.value = t
  }
  setGroundScale(t) {
    this.groundScale.value = t
  }
  update(t) {
    const e = this.look;
    this.wind.value.x += e.wind[0] * t, this.wind.value.y += e.wind[1] * t, this.age.value += t, this.cover.value = e.cover, this.density.value = e.density, this.billow.value = e.billow, this.tile.value = e.tile, this.rayleigh.value = e.rayleigh, this.mie.value = e.mie
  }
  shadow(t) {
    return K(() => {
      const e = t.div(this.zoom),
        s = h(0).toVar(),
        i = _(this.sun.y, .15),
        a = _(this.base.sub(e.y), 0).div(i),
        n = _(this.top.sub(e.y), 0).div(i),
        r = 7,
        c = n.sub(a).div(r);
      for (let g = 0; g < r; g++) {
        const b = e.add(this.sun.mul(a.add(c.mul(g + .5))));
        s.addAssign(this.densityAtWorld(b))
      }
      return I(s.mul(this.density).mul(c).mul(-.8))
    })()
  }
  march() {
    return K(() => {
      const t = Zt.div(this.zoom),
        e = Se(we.sub(Zt)),
        s = this.half.div(this.zoom),
        i = E(s.negate(), this.base, s.negate()),
        a = E(s, P(this.top, this.ceiling.div(this.zoom)), s),
        n = E(1).div(e),
        r = i.sub(t).mul(n),
        c = a.sub(t).mul(n),
        g = P(r, c),
        b = _(r, c),
        D = _(_(g.x, g.y), _(g.z, 0)).add(.001),
        L = P(P(b.x, b.y), b.z),
        d = E(s.negate(), 0, s.negate()).sub(t).mul(n),
        y = P(d, c),
        x = _(d, c),
        C = _(_(y.x, y.y), _(y.z, 0)),
        p = P(P(x.x, x.y), x.z),
        k = E(this.wind.x, 0, this.wind.y),
        S = t.add(e.mul(D)).sub(k),
        O = Yt(S).toVar(),
        G = De(e),
        et = ht(n),
        R = O.add(_(G, 0)).sub(S).mul(n).add(D).toVar(),
        st = D.toVar(),
        U = h(1).toVar(),
        vt = E(0).toVar(),
        At = h(0).toVar(),
        gt = h(0).toVar(),
        W = s,
        yt = W.mul(2),
        ne = Et(e, this.sun),
        he = h(.8).add(Ht(_(ne, 0), 6).mul(1.4));
      ft(We, () => {
        Y(st.greaterThanEqual(L), () => {
          pt()
        });
        const F = P(P(R.x, R.y), R.z),
          z = P(F, L).sub(st),
          v = t.add(e.mul(st.add(z.mul(.5)))),
          it = v.xz.add(W).div(yt),
          X = this.heightsNode.sample(it).level(h(0)).r.mul(this.groundScale);
        Y(v.y.lessThan(X), () => {
          pt()
        });
        const j = this.densityAt(O);
        Y(j.greaterThan(.003), () => {
          const A = dt(v.y.sub(this.base).div(this.top.sub(this.base)), 0, 1),
            ot = this.towardsSun(v).mul(he),
            at = this.skyColour.mul(A.mul(.7).add(.3)),
            nt = this.sunColour.mul(ot).add(at),
            q = h(1).sub(I(j.mul(this.density).mul(z).negate()));
          vt.addAssign(nt.mul(q).mul(U)), At.addAssign(st.add(z.mul(.5)).mul(q).mul(U)), gt.addAssign(q.mul(U)), U.mulAssign(h(1).sub(q))
        }), Y(U.lessThan(.02), () => {
          pt()
        }), st.assign(F), Y(R.x.lessThanEqual(R.y).and(R.x.lessThanEqual(R.z)), () => {
          O.x.addAssign(G.x), R.x.addAssign(et.x)
        }).ElseIf(R.y.lessThanEqual(R.z), () => {
          O.y.addAssign(G.y), R.y.addAssign(et.y)
        }).Else(() => {
          O.z.addAssign(G.z), R.z.addAssign(et.z)
        })
      });
      const re = Mt(gt.greaterThan(1e-4), At.div(_(gt, 1e-4)), h(1e6)),
        Ot = _(p.sub(C), 0).div(Qt),
        le = Re(Pe(Et(ve.xy, rt(12.9898, 78.233))).mul(43758.5453)),
        zt = E(0).toVar(),
        Lt = E(0).toVar(),
        ct = h(1).toVar(),
        Tt = h(1).toVar(),
        xt = Et(e, this.sun),
        ue = xt.mul(xt).add(1).mul(3 / (16 * Math.PI)),
        kt = Ct * Ct,
        ce = h((1 - kt) / (4 * Math.PI)).div(Ht(h(1 + kt).sub(xt.mul(2 * Ct)), 1.5)),
        jt = E(...Xe),
        de = F => {
          let z = h(1);
          for (const j of [3, 9, 22]) {
            const A = F.add(this.sun.mul(j)),
              ot = this.heightsNode.sample(A.xz.add(W).div(yt)).level(h(0)).r.mul(this.groundScale),
              at = ht(A.x).lessThan(W).and(ht(A.z).lessThan(W));
            z = z.mul(Mt(at, Z(-1.5, 1.5, A.y.sub(ot)), h(1)))
          }
          const v = this.base.add(this.top).mul(.5),
            it = _(v.sub(F.y), 0).div(_(this.sun.y, .1)),
            X = this.densityAtWorld(F.add(this.sun.mul(it)));
          return z.mul(I(X.mul(this.density).mul(-3)))
        };
      ft(Qt, ({
        i: F
      }) => {
        const z = C.add(Ot.mul(h(F).add(le))),
          v = t.add(e.mul(z)),
          it = this.heightsNode.sample(v.xz.add(W).div(yt)).level(h(0)).r.mul(this.groundScale);
        Y(v.y.lessThan(it), () => {
          pt()
        });
        const X = _(v.y.sub(this.ground), 0),
          j = this.rayleigh.mul(I(X.div(-40))),
          A = this.mie.mul(I(X.div(-7))),
          ot = de(v),
          at = this.sunColour.mul(ot).mul(jt.mul(j).mul(ue).add(E(A.mul(ce))).mul(4 * Math.PI)).add(this.skyColour.mul(jt.mul(j).add(E(A))).mul(1.4)),
          nt = h(1).sub(I(j.add(A).mul(Ot).negate())),
          q = j.add(A).max(1e-5),
          Bt = at.mul(nt).div(q);
        Y(z.lessThan(re), () => {
          zt.addAssign(Bt.mul(ct)), ct.mulAssign(h(1).sub(nt))
        }).Else(() => {
          Lt.addAssign(Bt.mul(Tt)), Tt.mulAssign(h(1).sub(nt))
        })
      });
      const pe = zt,
        me = Lt,
        _e = pe.add(ct.mul(vt.add(U.mul(me)))),
        fe = ct.mul(U).mul(Tt),
        Ft = h(1).sub(fe);
      return lt(_e.div(_(Ft, 1e-4)), Ft.mul(this.opacity))
    })()
  }
  dispose() {
    this.disposed = !0, this.mesh.geometry.dispose(), this.mesh.material.dispose(), this.heights.dispose(), this.noise.dispose()
  }
}
const $ = new ie;
let Nt;
class qe extends ee {
  static get type() {
    return "GaussianBlurNode"
  }
  constructor(t, e = null, s = 4, i = {}) {
    super("vec4"), this.textureNode = t, this.directionNode = e, this.sigma = s, this._invSize = f(new M), this._horizontalRT = new B(1, 1, {
      depthBuffer: !1
    }), this._horizontalRT.texture.name = "GaussianBlurNode.horizontal", this._verticalRT = new B(1, 1, {
      depthBuffer: !1
    }), this._verticalRT.texture.name = "GaussianBlurNode.vertical", this._textureNode = Ae(this, this._verticalRT.texture), this._textureNode.uvNode = t.uvNode, this._hMaterial = null, this._vMaterial = null, this.updateBeforeType = se.FRAME, this.resolutionScale = i.resolutionScale || 1, this.premultipliedAlpha = i.premultipliedAlpha || !1, this.isGaussianBlurNode = !0
  }
  setSize(t, e) {
    t = Math.max(Math.round(t * this.resolutionScale), 1), e = Math.max(Math.round(e * this.resolutionScale), 1), this._invSize.value.set(1 / t, 1 / e), this._horizontalRT.setSize(t, e), this._verticalRT.setSize(t, e)
  }
  updateBefore(t) {
    const {
      renderer: e
    } = t;
    Nt = bt.resetRendererState(e, Nt);
    const s = this.textureNode.value;
    $.material = this._hMaterial, this.setSize(s.image.width, s.image.height);
    const i = s.type;
    this._horizontalRT.texture.type = i, this._verticalRT.texture.type = i, e.setRenderTarget(this._horizontalRT), $.name = "Gaussian Blur [ Horizontal Pass ]", $.render(e), $.material = this._vMaterial, e.setRenderTarget(this._verticalRT), $.name = "Gaussian Blur [ Vertical Pass ]", $.render(e), bt.restoreRendererState(e, Nt)
  }
  getTextureNode() {
    return this._textureNode
  }
  setup(t) {
    const e = ut(),
      s = rt(this.directionNode || 1),
      i = K(([c, g]) => {
        let b, D;
        this.premultipliedAlpha ? (b = p => Oe(c.sample(p)), D = p => ze(p)) : (b = p => c.sample(p), D = p => p);
        const L = 3 + 2 * this.sigma,
          d = this._getCoefficients(L),
          y = this._invSize,
          x = s.mul(g),
          C = lt(b(e).mul(d[0])).toVar();
        for (let p = 1; p < L; p++) {
          const k = h(p),
            S = h(d[p]),
            O = rt(x.mul(y.mul(k))).toVar(),
            G = b(e.add(O)),
            et = b(e.sub(O));
          C.addAssign(G.add(et).mul(S))
        }
        return D(C)
      }),
      a = this.textureNode;
    this._hMaterial = this._hMaterial || new V, this._hMaterial.contextNode = oe(t.getSharedContext()), this._hMaterial.fragmentNode = i(a, rt(1, 0)), this._hMaterial.name = "Gaussian_blur_horizontal", this._hMaterial.needsUpdate = !0;
    const n = H(this._horizontalRT.texture, ut());
    this._vMaterial = this._vMaterial || new V, this._vMaterial.fragmentNode = i(n, rt(0, 1)), this._vMaterial.name = "Gaussian_blur_vertical", this._vMaterial.needsUpdate = !0;
    const r = t.getNodeProperties(this);
    return r.hTextureNode = a, r.vTextureNode = n, this._textureNode
  }
  dispose() {
    this._horizontalRT.dispose(), this._verticalRT.dispose(), this._hMaterial !== null && (this._hMaterial.dispose(), this._vMaterial.dispose(), this._hMaterial = null, this._vMaterial = null), super.dispose()
  }
  _getCoefficients(t) {
    const e = [],
      s = t / 3;
    let i = 1;
    e.push(1);
    for (let a = 1; a < t; a++) {
      const n = Math.exp(-.5 * a * a / (s * s));
      e.push(n), i += 2 * n
    }
    return e.map(a => a / i)
  }
  get resolution() {
    return Vt('THREE.GaussianBlurNode: The "resolution" property has been renamed to "resolutionScale" and is now of type `number`.'), new M(this.resolutionScale, this.resolutionScale)
  }
  set resolution(t) {
    Vt('THREE.GaussianBlurNode: The "resolution" property has been renamed to "resolutionScale" and is now of type `number`.'), this.resolutionScale = t.x
  }
}
const Qe = (o, t, e, s = {}) => new qe(te(o), t, e, s),
  m = new ie;
let St;
class $e extends ee {
  static get type() {
    return "DepthOfFieldNode"
  }
  constructor(t, e, s, i, a) {
    super("vec4"), this.textureNode = t, this.viewZNode = e, this.focusDistanceNode = s, this.focalLengthNode = i, this.bokehScaleNode = a, this._invSize = f(new M), this._CoCRT = new B(1, 1, {
      depthBuffer: !1,
      type: Q,
      format: Dt,
      count: 2
    }), this._CoCRT.textures[0].name = "DepthOfField.NearField", this._CoCRT.textures[1].name = "DepthOfField.FarField", this._CoCBlurredRT = new B(1, 1, {
      depthBuffer: !1,
      type: Q,
      format: Dt
    }), this._CoCBlurredRT.texture.name = "DepthOfField.NearFieldBlurred", this._blur64RT = new B(1, 1, {
      depthBuffer: !1,
      type: Q
    }), this._blur64RT.texture.name = "DepthOfField.Blur64", this._blur16NearRT = new B(1, 1, {
      depthBuffer: !1,
      type: Q
    }), this._blur16NearRT.texture.name = "DepthOfField.Blur16Near", this._blur16FarRT = new B(1, 1, {
      depthBuffer: !1,
      type: Q
    }), this._blur16FarRT.texture.name = "DepthOfField.Blur16Far", this._compositeRT = new B(1, 1, {
      depthBuffer: !1,
      type: Q
    }), this._compositeRT.texture.name = "DepthOfField.Composite", this._CoCMaterial = new V, this._CoCBlurredMaterial = new V, this._blur64Material = new V, this._blur16Material = new V, this._compositeMaterial = new V, this._textureNode = H(this._compositeRT.texture), this._CoCTextureNode = H(this._CoCRT.texture), this._CoCBlurNode = Qe(this._CoCTextureNode, 1, 2), this._blur64TextureNode = H(this._blur64RT.texture), this._blur16NearTextureNode = H(this._blur16NearRT.texture), this._blur16FarTextureNode = H(this._blur16FarRT.texture), this.updateBeforeType = se.FRAME
  }
  setSize(t, e) {
    this._invSize.value.set(1 / t, 1 / e), this._CoCRT.setSize(t, e), this._compositeRT.setSize(t, e);
    const s = Math.round(t / 2),
      i = Math.round(e / 2);
    this._CoCBlurredRT.setSize(s, i), this._blur64RT.setSize(s, i), this._blur16NearRT.setSize(s, i), this._blur16FarRT.setSize(s, i)
  }
  getTextureNode() {
    return this._textureNode
  }
  updateBefore(t) {
    const {
      renderer: e
    } = t, s = this.textureNode.value;
    this.setSize(s.image.width, s.image.height), St = bt.resetRendererState(e, St), e.setClearColor(0, 0), m.material = this._CoCMaterial, e.setRenderTarget(this._CoCRT), m.name = "DoF [ CoC ]", m.render(e), this._CoCTextureNode.value = this._CoCRT.textures[0], m.material = this._CoCBlurredMaterial, e.setRenderTarget(this._CoCBlurredRT), m.name = "DoF [ CoC Blur ]", m.render(e), this._CoCTextureNode.value = this._CoCBlurredRT.texture, m.material = this._blur64Material, e.setRenderTarget(this._blur64RT), m.name = "DoF [ Blur64 Near ]", m.render(e), m.material = this._blur16Material, e.setRenderTarget(this._blur16NearRT), m.name = "DoF [ Blur16 Near ]", m.render(e), this._CoCTextureNode.value = this._CoCRT.textures[1], m.material = this._blur64Material, e.setRenderTarget(this._blur64RT), m.name = "DoF [ Blur64 Far ]", m.render(e), m.material = this._blur16Material, e.setRenderTarget(this._blur16FarRT), m.name = "DoF [ Blur16 Far ]", m.render(e), m.material = this._compositeMaterial, e.setRenderTarget(this._compositeRT), m.name = "DoF [ Composite ]", m.render(e), bt.restoreRendererState(e, St)
  }
  setup(t) {
    const e = oe(t.getSharedContext()),
      s = this._generateKernels(),
      i = Kt("float"),
      a = Kt("float"),
      n = Le(i, a),
      r = K(() => {
        const d = this.viewZNode.negate().sub(this.focusDistanceNode),
          y = Z(0, this.focalLengthNode, d.abs());
        return i.assign(Gt(d, 0).mul(y)), a.assign(Gt(0, d).mul(y)), h(0)
      });
    this._CoCMaterial.contextNode = e, this._CoCMaterial.colorNode = r(), this._CoCMaterial.outputNode = n, this._CoCMaterial.needsUpdate = !0, this._CoCBlurredMaterial.colorNode = this._CoCBlurNode, this._CoCBlurredMaterial.needsUpdate = !0;
    const c = Wt(s.points64),
      g = K(() => {
        const d = E(),
          y = ut(),
          x = this._CoCTextureNode.sample(y).r,
          C = this._invSize.mul(this.bokehScaleNode).mul(x);
        return ft(64, ({
          i: p
        }) => {
          const k = y.add(C.mul(c.element(p))),
            S = this.textureNode.sample(k);
          d.addAssign(S.rgb)
        }), d.divAssign(64), lt(d, x)
      });
    this._blur64Material.contextNode = e, this._blur64Material.fragmentNode = g(), this._blur64Material.needsUpdate = !0;
    const b = Wt(s.points16),
      D = K(() => {
        const d = ut(),
          y = this._blur64TextureNode.sample(d).toVar(),
          x = y.rgb,
          C = y.a,
          p = this._invSize.mul(this.bokehScaleNode).mul(C);
        return ft(16, ({
          i: k
        }) => {
          const S = d.add(p.mul(b.element(k))),
            O = this._blur64TextureNode.sample(S);
          x.assign(_(O.rgb, x))
        }), lt(x, C)
      });
    this._blur16Material.contextNode = e, this._blur16Material.fragmentNode = D(), this._blur16Material.needsUpdate = !0;
    const L = K(() => {
      const d = ut(),
        y = this._blur16NearTextureNode.sample(d),
        x = this._blur16FarTextureNode.sample(d),
        C = this.textureNode.sample(d),
        p = P(y.a, .5).mul(2),
        k = P(x.a, .5).mul(2),
        S = lt(0, 0, 0, 1).toVar();
      return S.rgb = Rt(C.rgb, x.rgb, k), S.rgb = Rt(S.rgb, y.rgb, p), S
    });
    return this._compositeMaterial.contextNode = e, this._compositeMaterial.fragmentNode = L(), this._compositeMaterial.needsUpdate = !0, this._textureNode
  }
  _generateKernels() {
    const t = 2.39996323,
      e = 80,
      s = [],
      i = [];
    let a = 0,
      n = 0;
    for (let r = 0; r < e; r++) {
      const c = r * t,
        g = Math.sqrt(r) / Math.sqrt(e),
        b = new M(g * Math.cos(c), g * Math.sin(c));
      r % 5 === 0 ? (i[n] = b, n++) : (s[a] = b, a++)
    }
    return {
      points16: i,
      points64: s
    }
  }
  dispose() {
    super.dispose(), this._CoCRT.dispose(), this._CoCBlurredRT.dispose(), this._blur64RT.dispose(), this._blur16NearRT.dispose(), this._blur16FarRT.dispose(), this._compositeRT.dispose(), this._CoCMaterial.dispose(), this._CoCBlurredMaterial.dispose(), this._blur64Material.dispose(), this._blur16Material.dispose(), this._compositeMaterial.dispose(), this._CoCBlurNode.dispose()
  }
}
const gs = (o, t, e = 1, s = 1, i = 1) => new $e(te(o), mt(t), mt(e), mt(s), mt(i)),
  $t = {
    type: "change"
  },
  Pt = {
    type: "start"
  },
  ae = {
    type: "end"
  },
  _t = new je,
  Jt = new Fe,
  Je = Math.cos(70 * Be.DEG2RAD),
  T = new w,
  N = 2 * Math.PI,
  u = {
    NONE: -1,
    ROTATE: 0,
    DOLLY: 1,
    PAN: 2,
    TOUCH_ROTATE: 3,
    TOUCH_PAN: 4,
    TOUCH_DOLLY_PAN: 5,
    TOUCH_DOLLY_ROTATE: 6
  },
  wt = 1e-6;
class ys extends ke {
  constructor(t, e = null) {
    super(t, e), this.state = u.NONE, this.target = new w, this.cursor = new w, this.minDistance = 0, this.maxDistance = 1 / 0, this.minZoom = 0, this.maxZoom = 1 / 0, this.minTargetRadius = 0, this.maxTargetRadius = 1 / 0, this.minPolarAngle = 0, this.maxPolarAngle = Math.PI, this.minAzimuthAngle = -1 / 0, this.maxAzimuthAngle = 1 / 0, this.enableDamping = !1, this.dampingFactor = .05, this.enableZoom = !0, this.zoomSpeed = 1, this.enableRotate = !0, this.rotateSpeed = 1, this.keyRotateSpeed = 1, this.enablePan = !0, this.panSpeed = 1, this.screenSpacePanning = !0, this.keyPanSpeed = 7, this.zoomToCursor = !1, this.autoRotate = !1, this.autoRotateSpeed = 2, this.keys = {
      LEFT: "ArrowLeft",
      UP: "ArrowUp",
      RIGHT: "ArrowRight",
      BOTTOM: "ArrowDown"
    }, this.mouseButtons = {
      LEFT: tt.ROTATE,
      MIDDLE: tt.DOLLY,
      RIGHT: tt.PAN
    }, this.touches = {
      ONE: J.ROTATE,
      TWO: J.DOLLY_PAN
    }, this.target0 = this.target.clone(), this.position0 = this.object.position.clone(), this.zoom0 = this.object.zoom, this._cursorStyle = "auto", this._domElementKeyEvents = null, this._lastPosition = new w, this._lastQuaternion = new Xt, this._lastTargetPosition = new w, this._quat = new Xt().setFromUnitVectors(t.up, new w(0, 1, 0)), this._quatInverse = this._quat.clone().invert(), this._spherical = new qt, this._sphericalDelta = new qt, this._scale = 1, this._panOffset = new w, this._rotateStart = new M, this._rotateEnd = new M, this._rotateDelta = new M, this._panStart = new M, this._panEnd = new M, this._panDelta = new M, this._dollyStart = new M, this._dollyEnd = new M, this._dollyDelta = new M, this._dollyDirection = new w, this._mouse = new M, this._performCursorZoom = !1, this._pointers = [], this._pointerPositions = {}, this._controlActive = !1, this._onPointerMove = es.bind(this), this._onPointerDown = ts.bind(this), this._onPointerUp = ss.bind(this), this._onContextMenu = ls.bind(this), this._onMouseWheel = as.bind(this), this._onKeyDown = ns.bind(this), this._onTouchStart = hs.bind(this), this._onTouchMove = rs.bind(this), this._onMouseDown = is.bind(this), this._onMouseMove = os.bind(this), this._interceptControlDown = us.bind(this), this._interceptControlUp = cs.bind(this), this.domElement !== null && this.connect(this.domElement), this.update()
  }
  set cursorStyle(t) {
    this._cursorStyle = t, t === "grab" ? this.domElement.style.cursor = "grab" : this.domElement.style.cursor = "auto"
  }
  get cursorStyle() {
    return this._cursorStyle
  }
  connect(t) {
    super.connect(t), this.domElement.addEventListener("pointerdown", this._onPointerDown), this.domElement.addEventListener("pointercancel", this._onPointerUp), this.domElement.addEventListener("contextmenu", this._onContextMenu), this.domElement.addEventListener("wheel", this._onMouseWheel, {
      passive: !1
    }), this.domElement.ownerDocument.addEventListener("keydown", this._interceptControlDown, {
      passive: !0,
      capture: !0
    }), this.domElement.style.touchAction = "none"
  }
  disconnect() {
    this.state = u.NONE, this.domElement.removeEventListener("pointerdown", this._onPointerDown), this.domElement.ownerDocument.removeEventListener("pointermove", this._onPointerMove), this.domElement.ownerDocument.removeEventListener("pointerup", this._onPointerUp), this.domElement.removeEventListener("pointercancel", this._onPointerUp), this.domElement.removeEventListener("wheel", this._onMouseWheel), this.domElement.removeEventListener("contextmenu", this._onContextMenu), this.stopListenToKeyEvents(), this.domElement.ownerDocument.removeEventListener("keydown", this._interceptControlDown, {
      capture: !0
    }), this.domElement.ownerDocument.removeEventListener("keyup", this._interceptControlUp, {
      capture: !0
    }), this._controlActive = !1, this._pointers.length = 0, this._pointerPositions = {}, this.domElement.style.touchAction = "", this.domElement.style.cursor = "auto"
  }
  dispose() {
    this.disconnect()
  }
  getPolarAngle() {
    return this._spherical.phi
  }
  getAzimuthalAngle() {
    return this._spherical.theta
  }
  getDistance() {
    return this.object.position.distanceTo(this.target)
  }
  listenToKeyEvents(t) {
    t.addEventListener("keydown", this._onKeyDown), this._domElementKeyEvents = t
  }
  stopListenToKeyEvents() {
    this._domElementKeyEvents !== null && (this._domElementKeyEvents.removeEventListener("keydown", this._onKeyDown), this._domElementKeyEvents = null)
  }
  saveState() {
    this.target0.copy(this.target), this.position0.copy(this.object.position), this.zoom0 = this.object.zoom
  }
  reset() {
    this.target.copy(this.target0), this.object.position.copy(this.position0), this.object.zoom = this.zoom0, this.object.updateProjectionMatrix(), this.dispatchEvent($t), this.update(), this.state = u.NONE
  }
  pan(t, e) {
    this._pan(t, e), this.update()
  }
  dollyIn(t) {
    this._dollyIn(t), this.update()
  }
  dollyOut(t) {
    this._dollyOut(t), this.update()
  }
  rotateLeft(t) {
    this._rotateLeft(t), this.update()
  }
  rotateUp(t) {
    this._rotateUp(t), this.update()
  }
  update(t = null) {
    const e = this.object.position;
    T.copy(e).sub(this.target), T.applyQuaternion(this._quat), this._spherical.setFromVector3(T), this.autoRotate && this.state === u.NONE && this._rotateLeft(this._getAutoRotationAngle(t)), this.enableDamping ? (this._spherical.theta += this._sphericalDelta.theta * this.dampingFactor, this._spherical.phi += this._sphericalDelta.phi * this.dampingFactor) : (this._spherical.theta += this._sphericalDelta.theta, this._spherical.phi += this._sphericalDelta.phi);
    let s = this.minAzimuthAngle,
      i = this.maxAzimuthAngle;
    isFinite(s) && isFinite(i) && (s < -Math.PI ? s += N : s > Math.PI && (s -= N), i < -Math.PI ? i += N : i > Math.PI && (i -= N), s <= i ? this._spherical.theta = Math.max(s, Math.min(i, this._spherical.theta)) : this._spherical.theta = this._spherical.theta > (s + i) / 2 ? Math.max(s, this._spherical.theta) : Math.min(i, this._spherical.theta)), this._spherical.phi = Math.max(this.minPolarAngle, Math.min(this.maxPolarAngle, this._spherical.phi)), this._spherical.makeSafe(), this.enableDamping === !0 ? this.target.addScaledVector(this._panOffset, this.dampingFactor) : this.target.add(this._panOffset), this.target.sub(this.cursor), this.target.clampLength(this.minTargetRadius, this.maxTargetRadius), this.target.add(this.cursor);
    let a = !1;
    if (this.zoomToCursor && this._performCursorZoom || this.object.isOrthographicCamera) this._spherical.radius = this._clampDistance(this._spherical.radius);
    else {
      const n = this._spherical.radius;
      this._spherical.radius = this._clampDistance(this._spherical.radius * this._scale), a = n != this._spherical.radius
    }
    if (T.setFromSpherical(this._spherical), T.applyQuaternion(this._quatInverse), e.copy(this.target).add(T), this.object.lookAt(this.target), this.enableDamping === !0 ? (this._sphericalDelta.theta *= 1 - this.dampingFactor, this._sphericalDelta.phi *= 1 - this.dampingFactor, this._panOffset.multiplyScalar(1 - this.dampingFactor)) : (this._sphericalDelta.set(0, 0, 0), this._panOffset.set(0, 0, 0)), this.zoomToCursor && this._performCursorZoom) {
      let n = null;
      if (this.object.isPerspectiveCamera) {
        const r = T.length();
        n = this._clampDistance(r * this._scale);
        const c = r - n;
        this.object.position.addScaledVector(this._dollyDirection, c), this.object.updateMatrixWorld(), a = !!c
      } else if (this.object.isOrthographicCamera) {
        const r = new w(this._mouse.x, this._mouse.y, 0);
        r.unproject(this.object);
        const c = this.object.zoom;
        this.object.zoom = Math.max(this.minZoom, Math.min(this.maxZoom, this.object.zoom / this._scale)), this.object.updateProjectionMatrix(), a = c !== this.object.zoom;
        const g = new w(this._mouse.x, this._mouse.y, 0);
        g.unproject(this.object), this.object.position.sub(g).add(r), this.object.updateMatrixWorld(), n = T.length()
      } else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."), this.zoomToCursor = !1;
      n !== null && (this.screenSpacePanning ? this.target.set(0, 0, -1).transformDirection(this.object.matrix).multiplyScalar(n).add(this.object.position) : (_t.origin.copy(this.object.position), _t.direction.set(0, 0, -1).transformDirection(this.object.matrix), Math.abs(this.object.up.dot(_t.direction)) < Je ? this.object.lookAt(this.target) : (Jt.setFromNormalAndCoplanarPoint(this.object.up, this.target), _t.intersectPlane(Jt, this.target))))
    } else if (this.object.isOrthographicCamera) {
      const n = this.object.zoom;
      this.object.zoom = Math.max(this.minZoom, Math.min(this.maxZoom, this.object.zoom / this._scale)), n !== this.object.zoom && (this.object.updateProjectionMatrix(), a = !0)
    }
    return this._scale = 1, this._performCursorZoom = !1, a || this._lastPosition.distanceToSquared(this.object.position) > wt || 8 * (1 - this._lastQuaternion.dot(this.object.quaternion)) > wt || this._lastTargetPosition.distanceToSquared(this.target) > wt ? (this.dispatchEvent($t), this._lastPosition.copy(this.object.position), this._lastQuaternion.copy(this.object.quaternion), this._lastTargetPosition.copy(this.target), !0) : !1
  }
  _getAutoRotationAngle(t) {
    return t !== null ? N / 60 * this.autoRotateSpeed * t : N / 60 / 60 * this.autoRotateSpeed
  }
  _getZoomScale(t) {
    const e = Math.abs(t * .01);
    return Math.pow(.95, this.zoomSpeed * e)
  }
  _rotateLeft(t) {
    this._sphericalDelta.theta -= t
  }
  _rotateUp(t) {
    this._sphericalDelta.phi -= t
  }
  _panLeft(t, e) {
    T.setFromMatrixColumn(e, 0), T.multiplyScalar(-t), this._panOffset.add(T)
  }
  _panUp(t, e) {
    this.screenSpacePanning === !0 ? T.setFromMatrixColumn(e, 1) : (T.setFromMatrixColumn(e, 0), T.crossVectors(this.object.up, T)), T.multiplyScalar(t), this._panOffset.add(T)
  }
  _pan(t, e) {
    const s = this.domElement;
    if (this.object.isPerspectiveCamera) {
      const i = this.object.position;
      T.copy(i).sub(this.target);
      let a = T.length();
      a *= Math.tan(this.object.fov / 2 * Math.PI / 180), this._panLeft(2 * t * a / s.clientHeight, this.object.matrix), this._panUp(2 * e * a / s.clientHeight, this.object.matrix)
    } else this.object.isOrthographicCamera ? (this._panLeft(t * (this.object.right - this.object.left) / this.object.zoom / s.clientWidth, this.object.matrix), this._panUp(e * (this.object.top - this.object.bottom) / this.object.zoom / s.clientHeight, this.object.matrix)) : (console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."), this.enablePan = !1)
  }
  _dollyOut(t) {
    this.object.isPerspectiveCamera || this.object.isOrthographicCamera ? this._scale /= t : (console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."), this.enableZoom = !1)
  }
  _dollyIn(t) {
    this.object.isPerspectiveCamera || this.object.isOrthographicCamera ? this._scale *= t : (console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."), this.enableZoom = !1)
  }
  _updateZoomParameters(t, e) {
    if (!this.zoomToCursor) return;
    this._performCursorZoom = !0;
    const s = this.domElement.getBoundingClientRect(),
      i = t - s.left,
      a = e - s.top,
      n = s.width,
      r = s.height;
    this._mouse.x = i / n * 2 - 1, this._mouse.y = -(a / r) * 2 + 1, this._dollyDirection.set(this._mouse.x, this._mouse.y, 1).unproject(this.object).sub(this.object.position).normalize()
  }
  _clampDistance(t) {
    return Math.max(this.minDistance, Math.min(this.maxDistance, t))
  }
  _handleMouseDownRotate(t) {
    this._rotateStart.set(t.clientX, t.clientY)
  }
  _handleMouseDownDolly(t) {
    this._updateZoomParameters(t.clientX, t.clientY), this._dollyStart.set(t.clientX, t.clientY)
  }
  _handleMouseDownPan(t) {
    this._panStart.set(t.clientX, t.clientY)
  }
  _handleMouseMoveRotate(t) {
    this._rotateEnd.set(t.clientX, t.clientY), this._rotateDelta.subVectors(this._rotateEnd, this._rotateStart).multiplyScalar(this.rotateSpeed);
    const e = this.domElement;
    this._rotateLeft(N * this._rotateDelta.x / e.clientHeight), this._rotateUp(N * this._rotateDelta.y / e.clientHeight), this._rotateStart.copy(this._rotateEnd), this.update()
  }
  _handleMouseMoveDolly(t) {
    this._dollyEnd.set(t.clientX, t.clientY), this._dollyDelta.subVectors(this._dollyEnd, this._dollyStart), this._dollyDelta.y > 0 ? this._dollyOut(this._getZoomScale(this._dollyDelta.y)) : this._dollyDelta.y < 0 && this._dollyIn(this._getZoomScale(this._dollyDelta.y)), this._dollyStart.copy(this._dollyEnd), this.zoomToCursor && (this._performCursorZoom = !0, this._dollyDirection.set(this._mouse.x, this._mouse.y, 1).unproject(this.object).sub(this.object.position).normalize()), this.update()
  }
  _handleMouseMovePan(t) {
    this._panEnd.set(t.clientX, t.clientY), this._panDelta.subVectors(this._panEnd, this._panStart).multiplyScalar(this.panSpeed), this._pan(this._panDelta.x, this._panDelta.y), this._panStart.copy(this._panEnd), this.update()
  }
  _handleMouseWheel(t) {
    this._updateZoomParameters(t.clientX, t.clientY), t.deltaY < 0 ? this._dollyIn(this._getZoomScale(t.deltaY)) : t.deltaY > 0 && this._dollyOut(this._getZoomScale(t.deltaY)), this.update()
  }
  _handleKeyDown(t) {
    let e = !1;
    switch (t.code) {
      case this.keys.UP:
        t.ctrlKey || t.metaKey || t.shiftKey ? this.enableRotate && this._rotateUp(N * this.keyRotateSpeed / this.domElement.clientHeight) : this.enablePan && this._pan(0, this.keyPanSpeed), e = !0;
        break;
      case this.keys.BOTTOM:
        t.ctrlKey || t.metaKey || t.shiftKey ? this.enableRotate && this._rotateUp(-N * this.keyRotateSpeed / this.domElement.clientHeight) : this.enablePan && this._pan(0, -this.keyPanSpeed), e = !0;
        break;
      case this.keys.LEFT:
        t.ctrlKey || t.metaKey || t.shiftKey ? this.enableRotate && this._rotateLeft(N * this.keyRotateSpeed / this.domElement.clientHeight) : this.enablePan && this._pan(this.keyPanSpeed, 0), e = !0;
        break;
      case this.keys.RIGHT:
        t.ctrlKey || t.metaKey || t.shiftKey ? this.enableRotate && this._rotateLeft(-N * this.keyRotateSpeed / this.domElement.clientHeight) : this.enablePan && this._pan(-this.keyPanSpeed, 0), e = !0;
        break
    }
    e && (t.preventDefault(), this.update())
  }
  _handleTouchStartRotate(t) {
    if (this._pointers.length === 1) this._rotateStart.set(t.pageX, t.pageY);
    else {
      const e = this._getSecondPointerPosition(t),
        s = .5 * (t.pageX + e.x),
        i = .5 * (t.pageY + e.y);
      this._rotateStart.set(s, i)
    }
  }
  _handleTouchStartPan(t) {
    if (this._pointers.length === 1) this._panStart.set(t.pageX, t.pageY);
    else {
      const e = this._getSecondPointerPosition(t),
        s = .5 * (t.pageX + e.x),
        i = .5 * (t.pageY + e.y);
      this._panStart.set(s, i)
    }
  }
  _handleTouchStartDolly(t) {
    const e = this._getSecondPointerPosition(t),
      s = t.pageX - e.x,
      i = t.pageY - e.y,
      a = Math.sqrt(s * s + i * i);
    this._dollyStart.set(0, a)
  }
  _handleTouchStartDollyPan(t) {
    this.enableZoom && this._handleTouchStartDolly(t), this.enablePan && this._handleTouchStartPan(t)
  }
  _handleTouchStartDollyRotate(t) {
    this.enableZoom && this._handleTouchStartDolly(t), this.enableRotate && this._handleTouchStartRotate(t)
  }
  _handleTouchMoveRotate(t) {
    if (this._pointers.length == 1) this._rotateEnd.set(t.pageX, t.pageY);
    else {
      const s = this._getSecondPointerPosition(t),
        i = .5 * (t.pageX + s.x),
        a = .5 * (t.pageY + s.y);
      this._rotateEnd.set(i, a)
    }
    this._rotateDelta.subVectors(this._rotateEnd, this._rotateStart).multiplyScalar(this.rotateSpeed);
    const e = this.domElement;
    this._rotateLeft(N * this._rotateDelta.x / e.clientHeight), this._rotateUp(N * this._rotateDelta.y / e.clientHeight), this._rotateStart.copy(this._rotateEnd)
  }
  _handleTouchMovePan(t) {
    if (this._pointers.length === 1) this._panEnd.set(t.pageX, t.pageY);
    else {
      const e = this._getSecondPointerPosition(t),
        s = .5 * (t.pageX + e.x),
        i = .5 * (t.pageY + e.y);
      this._panEnd.set(s, i)
    }
    this._panDelta.subVectors(this._panEnd, this._panStart).multiplyScalar(this.panSpeed), this._pan(this._panDelta.x, this._panDelta.y), this._panStart.copy(this._panEnd)
  }
  _handleTouchMoveDolly(t) {
    const e = this._getSecondPointerPosition(t),
      s = t.pageX - e.x,
      i = t.pageY - e.y,
      a = Math.sqrt(s * s + i * i);
    this._dollyEnd.set(0, a), this._dollyDelta.set(0, Math.pow(this._dollyEnd.y / this._dollyStart.y, this.zoomSpeed)), this._dollyOut(this._dollyDelta.y), this._dollyStart.copy(this._dollyEnd);
    const n = (t.pageX + e.x) * .5,
      r = (t.pageY + e.y) * .5;
    this._updateZoomParameters(n, r)
  }
  _handleTouchMoveDollyPan(t) {
    this.enableZoom && this._handleTouchMoveDolly(t), this.enablePan && this._handleTouchMovePan(t)
  }
  _handleTouchMoveDollyRotate(t) {
    this.enableZoom && this._handleTouchMoveDolly(t), this.enableRotate && this._handleTouchMoveRotate(t)
  }
  _addPointer(t) {
    this._pointers.push(t.pointerId)
  }
  _removePointer(t) {
    delete this._pointerPositions[t.pointerId];
    for (let e = 0; e < this._pointers.length; e++)
      if (this._pointers[e] == t.pointerId) {
        this._pointers.splice(e, 1);
        return
      }
  }
  _isTrackingPointer(t) {
    for (let e = 0; e < this._pointers.length; e++)
      if (this._pointers[e] == t.pointerId) return !0;
    return !1
  }
  _trackPointer(t) {
    let e = this._pointerPositions[t.pointerId];
    e === void 0 && (e = new M, this._pointerPositions[t.pointerId] = e), e.set(t.pageX, t.pageY)
  }
  _getSecondPointerPosition(t) {
    const e = t.pointerId === this._pointers[0] ? this._pointers[1] : this._pointers[0];
    return this._pointerPositions[e]
  }
  _customWheelEvent(t) {
    const e = t.deltaMode,
      s = {
        clientX: t.clientX,
        clientY: t.clientY,
        deltaY: t.deltaY
      };
    switch (e) {
      case 1:
        s.deltaY *= 16;
        break;
      case 2:
        s.deltaY *= 100;
        break
    }
    return t.ctrlKey && !this._controlActive && (s.deltaY *= 10), s
  }
}

function ts(o) {
  this.enabled !== !1 && (this._pointers.length === 0 && (this.domElement.setPointerCapture(o.pointerId), this.domElement.ownerDocument.addEventListener("pointermove", this._onPointerMove), this.domElement.ownerDocument.addEventListener("pointerup", this._onPointerUp)), !this._isTrackingPointer(o) && (this._addPointer(o), o.pointerType === "touch" ? this._onTouchStart(o) : this._onMouseDown(o), this._cursorStyle === "grab" && (this.domElement.style.cursor = "grabbing")))
}

function es(o) {
  this.enabled !== !1 && (o.pointerType === "touch" ? this._onTouchMove(o) : this._onMouseMove(o))
}

function ss(o) {
  switch (this._removePointer(o), this._pointers.length) {
    case 0:
      this.domElement.releasePointerCapture(o.pointerId), this.domElement.ownerDocument.removeEventListener("pointermove", this._onPointerMove), this.domElement.ownerDocument.removeEventListener("pointerup", this._onPointerUp), this.dispatchEvent(ae), this.state = u.NONE, this._cursorStyle === "grab" && (this.domElement.style.cursor = "grab");
      break;
    case 1:
      const t = this._pointers[0],
        e = this._pointerPositions[t];
      this._onTouchStart({
        pointerId: t,
        pageX: e.x,
        pageY: e.y
      });
      break
  }
}

function is(o) {
  let t;
  switch (o.button) {
    case 0:
      t = this.mouseButtons.LEFT;
      break;
    case 1:
      t = this.mouseButtons.MIDDLE;
      break;
    case 2:
      t = this.mouseButtons.RIGHT;
      break;
    default:
      t = -1
  }
  switch (t) {
    case tt.DOLLY:
      if (this.enableZoom === !1) return;
      this._handleMouseDownDolly(o), this.state = u.DOLLY;
      break;
    case tt.ROTATE:
      if (o.ctrlKey || o.metaKey || o.shiftKey) {
        if (this.enablePan === !1) return;
        this._handleMouseDownPan(o), this.state = u.PAN
      } else {
        if (this.enableRotate === !1) return;
        this._handleMouseDownRotate(o), this.state = u.ROTATE
      }
      break;
    case tt.PAN:
      if (o.ctrlKey || o.metaKey || o.shiftKey) {
        if (this.enableRotate === !1) return;
        this._handleMouseDownRotate(o), this.state = u.ROTATE
      } else {
        if (this.enablePan === !1) return;
        this._handleMouseDownPan(o), this.state = u.PAN
      }
      break;
    default:
      this.state = u.NONE
  }
  this.state !== u.NONE && this.dispatchEvent(Pt)
}

function os(o) {
  switch (this.state) {
    case u.ROTATE:
      if (this.enableRotate === !1) return;
      this._handleMouseMoveRotate(o);
      break;
    case u.DOLLY:
      if (this.enableZoom === !1) return;
      this._handleMouseMoveDolly(o);
      break;
    case u.PAN:
      if (this.enablePan === !1) return;
      this._handleMouseMovePan(o);
      break
  }
}

function as(o) {
  this.enabled === !1 || this.enableZoom === !1 || this.state !== u.NONE || (o.preventDefault(), this.dispatchEvent(Pt), this._handleMouseWheel(this._customWheelEvent(o)), this.dispatchEvent(ae))
}

function ns(o) {
  this.enabled !== !1 && this._handleKeyDown(o)
}

function hs(o) {
  switch (this._trackPointer(o), this._pointers.length) {
    case 1:
      switch (this.touches.ONE) {
        case J.ROTATE:
          if (this.enableRotate === !1) {
            this.state = u.NONE;
            break
          }
          this._handleTouchStartRotate(o), this.state = u.TOUCH_ROTATE;
          break;
        case J.PAN:
          if (this.enablePan === !1) {
            this.state = u.NONE;
            break
          }
          this._handleTouchStartPan(o), this.state = u.TOUCH_PAN;
          break;
        default:
          this.state = u.NONE
      }
      break;
    case 2:
      switch (this.touches.TWO) {
        case J.DOLLY_PAN:
          if (this.enableZoom === !1 && this.enablePan === !1) return;
          this._handleTouchStartDollyPan(o), this.state = u.TOUCH_DOLLY_PAN;
          break;
        case J.DOLLY_ROTATE:
          if (this.enableZoom === !1 && this.enableRotate === !1) return;
          this._handleTouchStartDollyRotate(o), this.state = u.TOUCH_DOLLY_ROTATE;
          break;
        default:
          this.state = u.NONE
      }
      break;
    default:
      this.state = u.NONE
  }
  this.state !== u.NONE && this.dispatchEvent(Pt)
}

function rs(o) {
  switch (this._trackPointer(o), this.state) {
    case u.TOUCH_ROTATE:
      if (this.enableRotate === !1) return;
      this._handleTouchMoveRotate(o), this.update();
      break;
    case u.TOUCH_PAN:
      if (this.enablePan === !1) return;
      this._handleTouchMovePan(o), this.update();
      break;
    case u.TOUCH_DOLLY_PAN:
      if (this.enableZoom === !1 && this.enablePan === !1) return;
      this._handleTouchMoveDollyPan(o), this.update();
      break;
    case u.TOUCH_DOLLY_ROTATE:
      if (this.enableZoom === !1 && this.enableRotate === !1) return;
      this._handleTouchMoveDollyRotate(o), this.update();
      break;
    default:
      this.state = u.NONE
  }
}

function ls(o) {
  this.enabled !== !1 && o.preventDefault()
}

function us(o) {
  o.key === "Control" && (this._controlActive = !0, this.domElement.ownerDocument.addEventListener("keyup", this._interceptControlUp, {
    passive: !0,
    capture: !0
  }))
}

function cs(o) {
  o.key === "Control" && (this._controlActive = !1, this.domElement.ownerDocument.removeEventListener("keyup", this._interceptControlUp, {
    passive: !0,
    capture: !0
  }))
}
export {
  ys as O, bs as V, gs as d
};