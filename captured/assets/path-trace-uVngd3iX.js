var Jl = Object.defineProperty;
var ec = (n, e, t) =>
  e in n
    ? Jl(n, e, { enumerable: !0, configurable: !0, writable: !0, value: t })
    : (n[e] = t);
var w = (n, e, t) => ec(n, typeof e != "symbol" ? e + "" : e, t);
import {
  a6 as be,
  aM as he,
  cE as tc,
  af as Co,
  H as ko,
  ed as xr,
  aq as $e,
  ee as Bo,
  ef as Q,
  eg as zi,
  eh as I,
  ei as ja,
  ao as Xa,
  a_ as Ot,
  ej as rc,
  ek as ic,
  a1 as jt,
  i as gt,
  el as ac,
  bg as Ya,
  W as Tr,
  aR as sc,
  k as F,
  S as P,
  bS as nc,
  aJ as Mo,
  _ as Ns,
  Q as Vr,
  aF as it,
  bO as xt,
  ad as Gr,
  ab as qr,
  u as B,
  em as oc,
  bG as Br,
  F as uc,
  co as Xt,
  aw as Ae,
  en as lc,
  eo as Do,
  ep as Po,
  bv as jr,
  eq as cc,
  er as dc,
  es as Oi,
  bs as et,
  bP as ke,
  et as Te,
  br as dt,
  aC as we,
  bY as Ct,
  bu as Fs,
  cp as Si,
  eu as hc,
  cc as Ro,
  ev as ht,
  bR as pc,
  ci as fc,
  e9 as mc,
  ag as Wi,
  C as Ao,
  bw as Ba,
  bE as gc,
  ar as Ii,
  ew as xc,
  ex as No,
  ey as vc,
  ez as yc,
  cg as bc,
  eA as wc,
  au as Es,
  ae as _c,
  be as Zt,
  eB as $c,
  eC as Tc,
  eD as Sc,
  eE as Ic,
  aU as Ma,
  t as Cc,
  eF as Fo,
  eG as kc,
  az as Bc,
  aA as Eo,
  eH as Ka,
  eI as Mc,
  eJ as Dc,
  eK as Pc,
  bz as Rc,
  eL as Ac,
  eM as Nc,
  eN as Fc,
} from "./codevember-DZnWM2p0.js";
import "./three.module-DuJ7aB0h.js";
import {
  G as Da,
  S as Ls,
  E as Ec,
  N as Mr,
  I as zs,
  a as Ui,
  R as Lc,
  b as zc,
  B as Lo,
  U as at,
  L as Oc,
  c as zo,
  d as Wc,
  e as Uc,
  f as vr,
  g as zr,
  M as Or,
} from "./MeshBVH-CMp-pX4V.js";
import { d as Hc } from "./data-url-C7upSYRT.js";
const Os = new be(),
  Ws = new be(),
  Us = new be(),
  lt = new tc(),
  Hs = new he(),
  Mt = new be(),
  oa = new be(),
  Vc = ["x", "y", "z"],
  Jr = parseInt(Bo) >= 169,
  Gc = parseInt(Bo) <= 161,
  ei = new $e(),
  ti = new $e(),
  ri = new $e(),
  Vs = new be(),
  Gs = new be(),
  qs = new be();
class Dr extends Da {
  get primitiveStride() {
    return 3;
  }
  constructor(e, t = {}) {
    if (!e.isMesh)
      throw new Error("SkinnedMeshBVH: First argument must be a Mesh.");
    (super(e.geometry, { ...t, [Ls]: !0 }),
      (this.mesh = e),
      t[Ls] || this.init(t));
  }
  writePrimitiveBounds(e, t, r) {
    const { mesh: i, geometry: s } = this,
      a = this._indirectBuffer,
      o = s.index ? s.index.array : null,
      c = (a ? a[e] : e) * 3;
    let l = c + 0,
      d = c + 1,
      p = c + 2;
    (o && ((l = o[l]), (d = o[d]), (p = o[p])),
      i.getVertexPosition(l, Os),
      i.getVertexPosition(d, Ws),
      i.getVertexPosition(p, Us));
    for (let f = 0; f < 3; f++) {
      const h = Vc[f],
        m = Os[h],
        x = Ws[h],
        g = Us[h];
      let v = m;
      (x < v && (v = x), g < v && (v = g));
      let y = m;
      (x > y && (y = x), g > y && (y = g), (t[r + f] = v), (t[r + f + 3] = y));
    }
    return t;
  }
  shapecast(e) {
    const t = new Ec();
    return super.shapecast({
      ...e,
      intersectsPrimitive: e.intersectsTriangle,
      scratchPrimitive: t,
      iterate: qc,
    });
  }
  raycastObject3D(e, t, r = []) {
    const { material: i } = e;
    if (i === void 0) return;
    const { matrixWorld: s } = e,
      { firstHitOnly: a } = t;
    (Hs.copy(s).invert(), lt.copy(t.ray).applyMatrix4(Hs));
    let o = null,
      u = 1 / 0;
    return (
      this.shapecast({
        boundsTraverseOrder: (c) => c.distanceToPoint(lt.origin),
        intersectsBounds: (c) => {
          if (a) {
            if (!lt.intersectBox(c, oa)) return Mr;
            let l;
            return (
              c.containsPoint(lt.origin)
                ? (l = 0)
                : (oa.applyMatrix4(s), (l = t.ray.origin.distanceTo(oa))),
              l < u ? zs : Mr
            );
          } else return lt.intersectsBox(c) ? zs : Mr;
        },
        intersectsTriangle: (c, l) => {
          let d = null;
          if (
            (i.side === Co
              ? (d = lt.intersectTriangle(c.a, c.b, c.c, !0, Mt))
              : i.side === ko
                ? (d = lt.intersectTriangle(c.c, c.b, c.a, !0, Mt))
                : (d = lt.intersectTriangle(c.a, c.b, c.c, !1, Mt)),
            !d)
          )
            return;
          d = d.clone().applyMatrix4(s);
          const p = t.ray.origin.distanceTo(d);
          if (p >= t.near && p <= t.far) {
            if (a && p >= u) return;
            const { geometry: f } = this,
              { index: h } = f,
              m = this.resolvePrimitiveIndex(l),
              x = m * 3;
            let g = x + 0,
              v = x + 1,
              y = x + 2;
            h && ((g = h.array[g]), (v = h.array[v]), (y = h.array[y]));
            const $ = {
              distance: p,
              point: d.clone(),
              object: e,
              uv: null,
              uv1: null,
              normal: null,
              face: {
                a: g,
                b: v,
                c: y,
                normal: xr.getNormal(c.a, c.b, c.c, new be()),
                materialIndex: 0,
              },
              faceIndex: m,
            };
            if (Jr) {
              const k = new be();
              (xr.getBarycoord(Mt, c.a, c.b, c.c, k), ($.barycoord = k));
            }
            const b = f.attributes.uv,
              S = f.attributes.uv1,
              T = f.attributes.normal;
            if (b) {
              (ei.fromBufferAttribute(b, g),
                ti.fromBufferAttribute(b, v),
                ri.fromBufferAttribute(b, y),
                ($.uv = new $e()));
              const k = xr.getInterpolation(
                Mt,
                c.a,
                c.b,
                c.c,
                ei,
                ti,
                ri,
                $.uv,
              );
              Jr || ($.uv = k);
            }
            if (S) {
              (ei.fromBufferAttribute(S, g),
                ti.fromBufferAttribute(S, v),
                ri.fromBufferAttribute(S, y),
                ($.uv1 = new $e()));
              const k = xr.getInterpolation(
                Mt,
                c.a,
                c.b,
                c.c,
                ei,
                ti,
                ri,
                $.uv1,
              );
              (Jr || ($.uv1 = k), Gc && ($.uv2 = $.uv1));
            }
            if (T) {
              (Vs.fromBufferAttribute(T, g),
                Gs.fromBufferAttribute(T, v),
                qs.fromBufferAttribute(T, y),
                ($.normal = new be()));
              const k = xr.getInterpolation(
                Mt,
                c.a,
                c.b,
                c.c,
                Vs,
                Gs,
                qs,
                $.normal,
              );
              ($.normal.dot(lt.direction) > 0 && $.normal.multiplyScalar(-1),
                Jr || ($.normal = k));
            }
            ((u = $.distance), (o = $), a || r.push($));
          }
        },
      }),
      a && o && r.push(o),
      r
    );
  }
}
function qc(n, e, t, r, i, s, a) {
  const { mesh: o, geometry: u } = t,
    c = u.index ? u.index.array : null;
  for (let l = n, d = e + n; l < d; l++) {
    const p = t.resolvePrimitiveIndex(l);
    let f = 3 * p + 0,
      h = 3 * p + 1,
      m = 3 * p + 2;
    if (
      (c && ((f = c[f]), (h = c[h]), (m = c[m])),
      o.getVertexPosition(f, a.a),
      o.getVertexPosition(h, a.b),
      o.getVertexPosition(m, a.c),
      (a.needsUpdate = !0),
      r(a, l, i, s))
    )
      return !0;
  }
  return !1;
}
const ot = new Q(
  { min: "array<f32, 3>", max: "array<f32, 3>" },
  "BVHBoundingBox",
);
ot.getLength = () => 6;
const Bt = new Q(
  {
    leftBounds: "BVHBoundingBox",
    rightBounds: "BVHBoundingBox",
    rightChildOrTriangleOffset: "uint",
    splitAxisOrTriangleCount: "uint",
    _alignment0: "uint",
    _alignment1: "uint",
  },
  "BVHNode",
);
Bt.getLength = () => 2 * ot.getLength() + 4;
const Oo = new Q(
    {
      matrixWorld: "mat4x4f",
      inverseMatrixWorld: "mat4x4f",
      visible: "uint",
      _alignment0: "uint",
      _alignment1: "uint",
      _alignment2: "uint",
    },
    "TransformStruct",
  ),
  O = new Q({ origin: "vec3f", direction: "vec3f", maxDist: "float" }, "Ray"),
  Ft = new Q(
    {
      indices: "vec4u",
      normal: "vec3f",
      didHit: "bool",
      barycoord: "vec3f",
      objectIndex: "uint",
      side: "float",
      dist: "float",
    },
    "IntersectionResult",
  ),
  Sr = new Q(
    {
      faceIndices: "vec4u",
      closestPoint: "vec3f",
      found: "bool",
      barycoord: "vec3f",
      objectIndex: "uint",
      faceNormal: "vec3f",
      side: "float",
      distanceSq: "float",
    },
    "PointQueryResult",
  ),
  Hi = zi(`

	const BVH_STACK_DEPTH = 60u;
	const INFINITY = 1e20;
	const TRI_INTERSECT_EPSILON = 1e-5;

`),
  Vi = zi(`
	struct IntersectionResult {
		indices: vec4u,
		normal: vec3f,
		didHit: bool,
		barycoord: vec3f,
		side: f32,
		dist: f32,
	};
`);
I(`

	fn getVertexAttribute(
		barycoord: vec3f,
		indices: vec3u,
		attributeBuffer: ptr<storage, array<vec3f>, read>
	) -> vec3f {

		let n0 = attributeBuffer[ indices.x ];
		let n1 = attributeBuffer[ indices.y ];
		let n2 = attributeBuffer[ indices.z ];
		return barycoord.x * n0 + barycoord.y * n1 + barycoord.z * n2;

	}

`);
const Wo = I(
    `

	fn intersectsBounds(
		ray: Ray,
		bounds: BVHBoundingBox,
		dist: ptr<function, f32>
	) -> bool {

		let boundsMin = vec3( bounds.min[0], bounds.min[1], bounds.min[2] );
		let boundsMax = vec3( bounds.max[0], bounds.max[1], bounds.max[2] );

		let invDir = 1.0 / ray.direction;
		let tMinPlane = ( boundsMin - ray.origin ) * invDir;
		let tMaxPlane = ( boundsMax - ray.origin ) * invDir;

		let tMinHit = vec3f(
			min( tMinPlane.x, tMaxPlane.x ),
			min( tMinPlane.y, tMaxPlane.y ),
			min( tMinPlane.z, tMaxPlane.z )
		);

		let tMaxHit = vec3f(
			max( tMinPlane.x, tMaxPlane.x ),
			max( tMinPlane.y, tMaxPlane.y ),
			max( tMinPlane.z, tMaxPlane.z )
		);

		let t0 = max( max( tMinHit.x, tMinHit.y ), tMinHit.z );
		let t1 = min( min( tMaxHit.x, tMaxHit.y ), tMaxHit.z );

		( *dist ) = max( t0, 0.0 );

		return t1 >= ( *dist );

	}

`,
    [O, ot],
  ),
  Qa = I(
    `

	fn intersectsTriangle( ray: Ray, a: vec3f, b: vec3f, c: vec3f ) -> IntersectionResult {

		var result: IntersectionResult;
		result.didHit = false;

		let edge1 = b - a;
		let edge2 = c - a;
		let n = cross( edge1, edge2 );

		let det = - dot( ray.direction, n );

		if ( abs( det ) < TRI_INTERSECT_EPSILON ) {

			return result;

		}

		let invdet = 1.0 / det;

		let AO = ray.origin - a;
		let DAO = cross( AO, ray.direction );

		let u = dot( edge2, DAO ) * invdet;
		let v = -dot( edge1, DAO ) * invdet;
		let t = dot( AO, n ) * invdet;

		let w = 1.0 - u - v;

		if ( u < - TRI_INTERSECT_EPSILON || v < - TRI_INTERSECT_EPSILON || w < - TRI_INTERSECT_EPSILON || t < TRI_INTERSECT_EPSILON ) {

			return result;

		}

		result.didHit = true;
		result.barycoord = vec3f( w, u, v );
		result.dist = t;
		result.side = sign( det );
		result.normal = result.side * normalize( n );

		return result;

	}

`,
    [O, Vi, Hi],
  ),
  Uo = I(
    `

	fn intersectTriangles(
		bvh_position: ptr<storage, array<vec3f>, read>,
		bvh_index: ptr<storage, array<vec3u>, read>,
		offset: u32,
		count: u32,
		ray: Ray
	) -> IntersectionResult {

		var closestResult: IntersectionResult;

		closestResult.didHit = false;
		closestResult.dist = INFINITY;

		for ( var i = offset; i < offset + count; i = i + 1u ) {

			let indices = bvh_index[ i ];
			let a = bvh_position[ indices.x ];
			let b = bvh_position[ indices.y ];
			let c = bvh_position[ indices.z ];

			var triResult = intersectsTriangle( ray, a, b, c );

			if ( triResult.didHit && triResult.dist < closestResult.dist ) {

				closestResult = triResult;
				closestResult.indices = vec4u( indices.xyz, i );

			}

		}

		return closestResult;

	}

`,
    [Qa, O, Vi, Hi],
  );
I(
  `

	fn bvhIntersectFirstHit(
		bvh_index: ptr<storage, array<vec3u>, read>,
		bvh_position: ptr<storage, array<vec3f>, read>,
		bvh: ptr<storage, array<BVHNode>,read>,
		ray: Ray,
	) -> IntersectionResult {

		var pointer = 0;
		var stack: array<u32, BVH_STACK_DEPTH>;
		stack[ 0 ] = 0u;

		var bestHit: IntersectionResult;

		bestHit.didHit = false;
		bestHit.dist = INFINITY;

		loop {

			if ( pointer < 0 || pointer >= i32( BVH_STACK_DEPTH ) ) {

				break;

			}

			let currNodeIndex = stack[ pointer ];
			let node = bvh[ currNodeIndex ];

			pointer = pointer - 1;

			var boundsHitDistance: f32 = 0.0;

			if ( ! intersectsBounds( ray, node.bounds, &boundsHitDistance ) || boundsHitDistance > bestHit.dist ) {

				continue;

			}

			let boundsInfox = node.splitAxisOrTriangleCount;
			let boundsInfoy = node.rightChildOrTriangleOffset;

			let isLeaf = ( boundsInfox & 0xffff0000u ) != 0u;

			if ( isLeaf ) {

				let count = boundsInfox & 0x0000ffffu;
				let offset = boundsInfoy;

				let localHit = intersectTriangles(
					bvh_position, bvh_index, offset,
					count, ray
				);

				if ( localHit.didHit && localHit.dist < bestHit.dist ) {

					bestHit = localHit;

				}

			} else {

				let leftIndex = currNodeIndex + 1u;
				let splitAxis = boundsInfox & 0x0000ffffu;
				let rightIndex = currNodeIndex + boundsInfoy;

				let leftToRight = ray.direction[splitAxis] >= 0.0;
				let c1 = select( rightIndex, leftIndex, leftToRight );
				let c2 = select( leftIndex, rightIndex, leftToRight );

				pointer = pointer + 1;
				stack[ pointer ] = c2;

				pointer = pointer + 1;
				stack[ pointer ] = c1;

			}

		}

		return bestHit;

	}

`,
  [Uo, Wo, O, Bt, Vi, Hi],
);
class Ho extends Xa {
  static get type() {
    return "ProxyCallNode";
  }
  constructor(e, t) {
    (super(), (this.proxyNode = e), (this.params = t));
  }
  setup() {
    return this.proxyNode.proxyNode.call(...this.params);
  }
}
class Gi {
  get isNode() {
    return !0;
  }
  get proxyNode() {
    const { proxyObject: e, proxyProperty: t } = this,
      r = t.split(".");
    let i = e;
    for (let s = 0, a = r.length; s < a; s++) i = i == null ? void 0 : i[r[s]];
    return i && "functionNode" in i ? i.functionNode : (i ?? null);
  }
  constructor(e, t = null) {
    return (
      (this.proxyObject = t),
      (this.proxyProperty = e),
      new Proxy(this, {
        get(r, i) {
          if (i in r) return Reflect.get(r, i);
          {
            const s = r.proxyNode;
            if (!s) return;
            const a = Reflect.get(s, i);
            return typeof a == "function" ? a.bind(s) : a;
          }
        },
        set(r, i, s) {
          if (i in r) return Reflect.set(r, i, s);
          throw new Error("NodeProxy: Cannot set members of proxied nodes.");
        },
      })
    );
  }
}
const me = (...n) => new Gi(...n),
  oe = (...n) => {
    const e = new Gi(...n),
      t = (...r) => new Ho(e, r);
    return ja.nodeProxyConstructor(t, e);
  };
class Za extends Gi {
  get proxyNode() {
    return super.proxyNode || this.fallbackNode;
  }
  constructor(e, t) {
    (super(e, null), Object.defineProperty(this, "fallbackNode", { value: t }));
  }
  setup(e) {
    return ((this.proxyObject = e.getContext()), this.proxyNode.setup(e));
  }
}
const Fe = (...n) => new Za(...n),
  _e = (...n) => {
    const e = new Za(...n),
      t = (...r) => new Ho(e, r);
    return ja.nodeProxyConstructor(t, e);
  },
  Pa = 64,
  Vo = Pa / 4,
  bt = new Ot(),
  Ye = new Ot();
function js(n, e, t, r) {
  const i = e * at;
  for (let s = 0; s < 3; s++) {
    const a = n[i + s],
      o = n[i + s + 3];
    a > o
      ? ((t[r + s] = 1), (t[r + s + 3] = -1))
      : ((t[r + s] = a), (t[r + s + 3] = o));
  }
}
function Go(n, e, t, r, i) {
  const s = t * at;
  (js(n, t + 1, r, i), js(n, t + e[s + 6], r, i + 6));
}
function jc(n, e) {
  const t = n ? n.array : null,
    r = new Uint32Array(e.length * 3);
  for (let i = 0, s = e.length; i < s; i++) {
    const a = 3 * i,
      o = 3 * e[i];
    for (let u = 0; u < 3; u++) r[a + u] = t ? t[o + u] : o + u;
  }
  return r;
}
function Xs(n, e, t, r) {
  const i = new Uint32Array(r),
    s = new Float32Array(r);
  n._roots.forEach((a) => {
    const o = new Uint16Array(a),
      u = new Uint32Array(a),
      c = new Float32Array(a);
    for (let l = 0, d = a.byteLength / Lo; l < d; l++) {
      const p = l * at,
        f = p * 2,
        h = t * Vo,
        m = Ui(f, o);
      if ((m || Go(c, u, l, s, h), e === null)) {
        t++;
        continue;
      }
      if (m) {
        const x = u[p + 6],
          g = o[f + 14],
          { transformSlot: v, nodeOffset: y } =
            g === 0 ? { transformSlot: 0, nodeOffset: 0 } : e[x];
        if (v > 16777215)
          throw new Error(
            `packBVHBufferUtils: transform slot ${v} exceeds the 24-bit TLAS leaf limit.`,
          );
        ((i[h + 12] = y), (i[h + 13] = 4278190080 | (v & 16777215)));
      } else ((i[h + 12] = u[p + 6]), (i[h + 13] = u[p + 7]));
      t++;
    }
  });
}
function Xc(n, e) {
  return qo(new Uint16Array(n), new Uint32Array(n), e);
}
function qo(n, e, t) {
  if (Ui(t * at * 2, n)) return 1;
  const i = e[t * at + 6];
  return i + qo(n, e, t + i);
}
function Ys(n, e = 0) {
  const t = new Uint16Array(n),
    r = new Uint32Array(n);
  let i = 0;
  return (s(e * at, 1), i);
  function s(a, o) {
    const u = a,
      c = a * 2;
    if (Ui(c, t)) i = Math.max(o, i);
    else {
      const d = Lc(u, r),
        p = Oc(u);
      (s(p, o + 1), s(d, o + 1));
    }
  }
}
function Yc(n, e, t, r, i, s) {
  const a = new Uint16Array(s),
    o = new Uint32Array(s),
    u = new Float32Array(s),
    c = new Uint16Array(n),
    l = new Uint32Array(n),
    d = new Float32Array(n);
  for (let p = 0; p < t; p++) {
    const f = e + p,
      h = f * at,
      m = h * 2,
      x = i * Vo,
      g = x * 2;
    (Ui(m, c)
      ? ((o[x + 12] = l[h + 6] + r), (a[g + 26] = c[m + 14]), (a[g + 27] = zc))
      : (Go(d, l, f, u, x), (o[x + 12] = l[h + 6]), (o[x + 13] = l[h + 7])),
      i++);
  }
}
function Kc(n, e, t, r, i) {
  const { geometry: s } = n,
    { start: a, count: o, vertexStart: u } = e;
  if (n.indirect) {
    const c = jc(s.index, n._indirectBuffer);
    for (let l = 0; l < c.length; l++) i[l + r] = c[l] - u + t;
  } else if (s.index)
    for (let c = 0; c < o; c++) i[c + r] = s.index.getX(c + a) - u + t;
  else for (let c = 0; c < o; c++) i[c + r] = c + a + t;
}
function Qc(n, e, t, r, i, s) {
  const { geometry: a, mesh: o = null } = n,
    { vertexStart: u, vertexCount: c } = e,
    l = new Float32Array(r),
    d = i.getLength();
  i.membersLayout.forEach(({ name: p }, f) => {
    const h = a.attributes[p];
    s.getDefaultAttributeValue(p, bt);
    for (let m = 0; m < c; m++) {
      if (h) {
        switch ((Ye.fromBufferAttribute(h, m + u), h.itemSize)) {
          case 1:
            ((Ye.y = bt.y), (Ye.z = bt.z), (Ye.w = bt.w));
            break;
          case 2:
            ((Ye.z = bt.z), (Ye.w = bt.w));
            break;
          case 3:
            Ye.w = bt.w;
            break;
        }
        o &&
          (p === "position" || p === "normal" || p === "tangent") &&
          o.applyBoneTransform(m + u, Ye);
      } else Ye.copy(bt);
      Ye.toArray(l, (t + m) * d + f * 4);
    }
  });
}
class Zc extends Xa {
  constructor(e) {
    (super(), (this.literal = e));
  }
  build() {
    return this.literal;
  }
}
class Ra extends Xa {
  constructor(e, t = "property") {
    (super(), (this.node = e), (this.output = t));
  }
  build(e) {
    return this.node.build(e, this.output);
  }
}
function Jc(n) {
  return n.isNode ? new Ra(n) : null;
}
function jo(n) {
  const e = [];
  for (const t of n)
    if (Array.isArray(t))
      for (const r of t) {
        const i = Jc(r);
        i && e.push(i);
      }
  return e;
}
function Xo(n, e) {
  return n.map(
    (t) => (
      t && !t.isNode && t instanceof Function && (t = t(e)),
      t && t.isNode
        ? (t.setup(e), t.isWGSLTagCodeNode ? new Ra(t, "inline") : new Ra(t))
        : t
    ),
  );
}
function Aa(n, e, t) {
  let r = "";
  for (let i = 0, s = n.length; i < s; i++)
    if (((r += n[i]), i < e.length)) {
      const a = e[i];
      Array.isArray(a) ||
        (typeof a == "string" || typeof a == "number"
          ? (r += String(a))
          : (r += a.build(t)));
    }
  return r;
}
class Yo extends rc {
  static get type() {
    return "WGSLTagFnNode";
  }
  constructor(e, t, r = "wgsl") {
    (super("", jo(t), r),
      (this.isWGSLTagFnNode = !0),
      (this.tokens = e),
      (this.args = t));
  }
  setup(e) {
    (super.setup(e), (this._normalizedArgs = Xo(this.args, e)));
  }
  getNodeFunction(e) {
    const { tokens: t, _normalizedArgs: r } = this,
      i = e.getDataFromNode(this);
    let s = i.nodeFunction;
    if (s === void 0) {
      let a = "";
      for (let o = 0, u = t.length; o < u; o++)
        if (((a += t[o]), o < r.length)) {
          const c = r[o];
          Array.isArray(c) ||
            (typeof c == "string" || typeof c == "number"
              ? (a += String(c))
              : c.isStructLayoutNode
                ? (a += c.getNodeType(e))
                : c.isStruct
                  ? (a += c.layout.getNodeType(e))
                  : (a += "_arg" + o));
        }
      ((a = a.replace(/\/\/.*[\n\r]/g, "")),
        (s = e.parser.parseFunction(a)),
        (i.nodeFunction = s));
    }
    return s;
  }
  generate(e, t) {
    const r = super.generate(e, t),
      { _normalizedArgs: i } = this,
      s = Aa(this.tokens, i, e),
      { type: a } = this.getNodeFunction(e),
      o = e.getCodeFromNode(this, a);
    return (
      (o.code = s
        .replace(/\/\/.+[\n\r]/g, "")
        .replace(/->\s*void/, "")
        .trim()),
      r
    );
  }
}
class Ko extends ic {
  static get type() {
    return "WGSLTagCodeNode";
  }
  constructor(e, t, r = "wgsl") {
    (super("", jo(t), r),
      (this.isWGSLTagCodeNode = !0),
      (this.tokens = e),
      (this.args = t));
  }
  setup(e) {
    (super.setup(e), (this._normalizedArgs = Xo(this.args, e)));
  }
  build(e, t) {
    return t === "inline"
      ? Aa(this.tokens, this._normalizedArgs, e)
      : super.build(e, t);
  }
  generate(e) {
    super.generate(e);
    const t = e.getCodeFromNode(this, this.getNodeType(e));
    return ((t.code = Aa(this.tokens, this._normalizedArgs, e)), t.code);
  }
}
const ed = (n) => {
    const e = (...t) => {
      if (t.length === 1 && t[0] && typeof t[0] == "object" && !t[0].isNode) {
        const r = t[0];
        for (const i in r) typeof r[i] == "string" && (r[i] = new Zc(r[i]));
      }
      return n.call(...t);
    };
    return ja.nodeProxyConstructor(e, n);
  },
  _ = (n, ...e) => ed(new Yo(n, e)),
  At = (n, ...e) => new Ko(n, e),
  Ci = jt(60);
function td(n, e) {
  const {
      name: t = `bvh_shapecast_fn_${Math.random().toString(36).substring(2, 7)}`,
      shapeStruct: r,
      resultStruct: i = null,
      prefixFn: s = null,
      boundsOrderFn: a = null,
      intersectsBoundsFn: o,
      intersectRangeFn: u,
      transformShapeFn: c = null,
      transformResultFn: l = null,
      resetShapeFn: d = null,
    } = e,
    { nodes: p, transforms: f } = n.storage;
  let h = "";
  s && (h = At`${s}();`);
  let m = "";
  l && (m = At`${l}( result, objectIndex );`);
  let x = "";
  c && (x = At`${c}( &localShape, objectIndex );`);
  let g = "";
  d && (g = At`${d}( objectIndex );`);
  let v = "";
  a &&
    (v = At`
			let leftToRight = ${a}( localShape, splitAxis, node );
			c1 = select( rightIndex, leftIndex, leftToRight );
			c2 = select( leftIndex, rightIndex, leftToRight );
			hit1 = select( hitRight, hitLeft, leftToRight );
			hit2 = select( hitLeft, hitRight, leftToRight );
		`);
  const y = i ? At`result: ptr<function, ${i}>` : "",
    $ = i ? "result" : "",
    b = _`
		// fn
		fn ${t}( shape: ${r}, ${y} ) -> bool {

			${h}

			var didHit = false;

			var isTLAS = true;
			var pointer: i32 = 0;
			var stack: array<u32, ${Ci}>;
			stack[ 0 ] = 0u;

			var blasDidHit: bool = false;
			var objectIndex: u32 = 0;
			var localShape: ${r} = shape;

			// the stack depth the current cluster's BLAS drains back down to once it is complete
			var tlasReset: i32 = 0;

			loop {

				// The cluster's BLAS has drained back to its TLAS leaf. Finalize the cluster that
				// was just traversed and resume the TLAS.
				if ( ! isTLAS && tlasReset == pointer ) {

					if ( blasDidHit ) {

						blasDidHit = false;
						didHit = true;
						${m}

					}

					${g}

					objectIndex = 0;
					isTLAS = true;
					localShape = shape;

				}

				// check if we've finished all nodes on the stack (or overrun the stack)
				if ( pointer < 0 || pointer >= i32( ${Ci} ) ) {

					break;

				}

				// a node's bounds were tested by its parent, so the popped node is always entered
				let nodeIndex = stack[ pointer ];
				let node = ${p}[ nodeIndex ];
				pointer = pointer - 1;

				let infoX = node.splitAxisOrTriangleCount;
				let infoY = node.rightChildOrTriangleOffset;
				let isLeaf = ( infoX & 0xffff0000u ) != 0u;

				if ( isLeaf ) {

					if ( isTLAS ) {

						// the leaf encodes the placement / transform slot in the low 24 bits of infoX
						// and the cluster subtree's absolute node offset in infoY, which is pushed
						// directly as the BLAS entry node. Each TLAS leaf references one cluster.
						objectIndex = infoX & 0x00ffffffu;

						let transform = ${f}[ objectIndex ];
						if ( transform.visible != 0u ) {

							tlasReset = pointer;
							isTLAS = false;
							blasDidHit = false;

							// Transform shape into object local space
							localShape = shape;
							${x}

							pointer = pointer + 1;
							stack[ pointer ] = infoY;

						}

					} else {

						let count = infoX & 0x0000ffffu;
						let offset = infoY;
						// Cast bool callbacks to u32 to preserve their existing hit / miss behavior.
						let rangeResult = u32( ${u}( localShape, offset, count, ${$} ) );
						blasDidHit = rangeResult != ${Mr}u || blasDidHit;
						if ( rangeResult == ${zo}u ) {

							${m}
							${g}
							return true;

						}

					}

				} else {

					// test both children here, pushing the farther one first so the nearer is popped next
					let leftIndex = nodeIndex + 1u;
					let splitAxis = infoX & 0x0000ffffu;
					let rightIndex = nodeIndex + infoY;
					let hitLeft = ${o}( localShape, node.leftBounds, ${$} ) != 0u;
					let hitRight = ${o}( localShape, node.rightBounds, ${$} ) != 0u;

					var c1 = rightIndex;
					var c2 = leftIndex;
					var hit1 = hitRight;
					var hit2 = hitLeft;
					${v}

					if ( hit2 ) {

						pointer = pointer + 1;
						stack[ pointer ] = c2;

					}

					if ( hit1 ) {

						pointer = pointer + 1;
						stack[ pointer ] = c1;

					}

				}

			}

			return didHit;

		}
	`;
  return ((b.outputType = i), (b.functionName = t), b);
}
const rd = _`
	// fn
	fn closestPointToTriangle(
		p: vec3f,
		v0: vec3f,
		v1: vec3f,
		v2: vec3f
	) -> vec3f {

		let v10 = v1 - v0;
		let v21 = v2 - v1;
		let v02 = v0 - v2;
		let p0 = p - v0;
		let p1 = p - v1;
		let p2 = p - v2;

		let nor = cross( v10, v02 );
		let q = cross( nor, p0 );
		let d = 1.0 / dot( nor, nor );
		var u = d * dot( q, v02 );
		var v = d * dot( q, v10 );
		var w = 1.0 - u - v;

		if ( u < 0.0 ) {

			w = clamp( dot( p2, v02 ) / dot( v02, v02 ), 0.0, 1.0 );
			u = 0.0;
			v = 1.0 - w;

		} else if ( v < 0.0 ) {

			u = clamp( dot( p0, v10 ) / dot( v10, v10 ), 0.0, 1.0 );
			v = 0.0;
			w = 1.0 - u;

		} else if ( w < 0.0 ) {

			v = clamp( dot( p1, v21 ) / dot( v21, v21 ), 0.0, 1.0 );
			w = 0.0;
			u = 1.0 - v;

		}

		return vec3f( w, u, v );

	}
`,
  qi = _`
	// fn
	fn intersectRayTriangle( ray: ${O}, a: vec3f, b: vec3f, c: vec3f, threshold: f32 ) -> ${Ft} {

		const DET_EPSILON = 1e-15;

		var result: ${Ft};
		result.didHit = false;

		let edge1 = b - a;
		let edge2 = c - a;
		let n = cross( edge1, edge2 );

		let det = - dot( ray.direction, n );
		if ( abs( det ) < DET_EPSILON ) {

			return result;

		}

		let invdet = 1.0 / det;

		let AO = ray.origin - a;
		let DAO = cross( AO, ray.direction );

		let u = dot( edge2, DAO ) * invdet;
		if ( u < 0.0 || u > 1.0 ) {

			return result;

		}

		let v = - dot( edge1, DAO ) * invdet;
		if ( v < 0.0 || u + v > 1.0 ) {

			return result;

		}

		let t = dot( AO, n ) * invdet;
		let w = 1.0 - u - v;
		if ( t < threshold ) {

			return result;

		}

		result.didHit = true;
		result.barycoord = vec3f( w, u, v );
		result.dist = t;
		result.side = sign( det );
		result.normal = result.side * normalize( n );

		return result;

	}
`,
  Xr = _`
	// fn
	fn ndcToCameraRay( ndc: vec2f, inverseModelViewProjection: mat4x4f ) -> ${O} {

		var homogeneous = vec4f();
		var ray: ${O};

		homogeneous = inverseModelViewProjection * vec4f( ndc, 0.0, 1.0 );
		ray.origin = homogeneous.xyz / homogeneous.w;

		homogeneous = inverseModelViewProjection * vec4f( ndc, 1.0, 1.0 );
		let toFarPlane = ( homogeneous.xyz / homogeneous.w ) - ray.origin;
		ray.maxDist = length( toFarPlane );
		ray.direction = toFarPlane / ray.maxDist;

		return ray;

	}
`,
  Qo = _`
	fn bvh_rayBoundsDistance( ray: ${O}, bounds: ${ot} ) -> f32 {

		let boundsMin = vec3( bounds.min[0], bounds.min[1], bounds.min[2] );
		let boundsMax = vec3( bounds.max[0], bounds.max[1], bounds.max[2] );

		// Avoid 0 * infinity for rays parallel to a slab and on its boundary.
		let parallel = ray.direction == vec3f( 0.0 );
		if ( any( parallel & ( ( ray.origin < boundsMin ) | ( ray.origin > boundsMax ) ) ) ) {

			return - 1.0;

		}

		let invDir = 1.0 / select( ray.direction, vec3f( 1.0 ), parallel );
		let tMinPlane = ( boundsMin - ray.origin ) * invDir;
		let tMaxPlane = ( boundsMax - ray.origin ) * invDir;

		// parallel axes never limit the slab interval
		const FLT_MAX = 3.402823e38;
		let tMinHit = select( min( tMinPlane, tMaxPlane ), vec3f( - FLT_MAX ), parallel );
		let tMaxHit = select( max( tMinPlane, tMaxPlane ), vec3f( FLT_MAX ), parallel );

		let t0 = max( max( tMinHit.x, tMinHit.y ), tMinHit.z );
		let t1 = min( min( tMaxHit.x, tMaxHit.y ), tMaxHit.z );

		let dist = max( t0, 0.0 );
		return select( dist, - 1.0, t1 < dist );

	}
`;
function id(n) {
  const { index: e, attributes: t, transforms: r } = n.storage,
    i = gt(1).toVar("bvh_rayScalarAnyHit");
  return n.getShapecastFn({
    name: "bvh_RaycastAnyHit",
    shapeStruct: O,
    intersectsBoundsFn: _`
			fn rayIntersectsBoundsAnyHit( ray: ${O}, bounds: ${ot} ) -> u32 {

				let dist = ${Qo}( ray, bounds ) * ${i};
				return u32( dist >= 0.0 && ( ray.maxDist <= 0.0 || dist < ray.maxDist ) );

			}
		`,
    intersectRangeFn: _`
			fn intersectRangeAnyHit( ray: ${O}, offset: u32, count: u32 ) -> u32 {

				for ( var ti = offset; ti < offset + count; ti = ti + 1u ) {

					let a = ${t}[ ${e}[ ti * 3u ] ].position.xyz;
					let b = ${t}[ ${e}[ ti * 3u + 1u ] ].position.xyz;
					let c = ${t}[ ${e}[ ti * 3u + 2u ] ].position.xyz;

					let triResult = ${qi}( ray, a, b, c, 0.0 );
					if ( triResult.didHit && ( ray.maxDist <= 0.0 || triResult.dist * ${i} < ray.maxDist ) ) {

						return ${zo}u;

					}

				}

				return ${Mr}u;

			}
		`,
    transformShapeFn: _`
			fn transformRayAnyHit( ray: ptr<function, ${O}>, objectIndex: u32 ) -> void {

				let toLocal = ${r}[ objectIndex ].inverseMatrixWorld;
				ray.origin = ( toLocal * vec4f( ray.origin, 1.0 ) ).xyz;
				ray.direction = ( toLocal * vec4f( ray.direction, 0.0 ) ).xyz;

				let len = length( ray.direction );
				ray.direction /= len;
				${i} = 1.0 / len;

			}
		`,
    resetShapeFn: _`
			fn resetRayScalarAnyHit( objectIndex: u32 ) -> void {

				${i} = 1.0;

			}
		`,
  });
}
function ad(n) {
  const { index: e, attributes: t, transforms: r } = n.storage,
    i = gt(1).toVar("bvh_rayScalar");
  return n.getShapecastFn({
    name: "bvh_RaycastFirstHit",
    shapeStruct: O,
    resultStruct: Ft,
    boundsOrderFn: _`
			fn getBoundsOrder( ray: ${O}, splitAxis: u32, node: ${Bt} ) -> bool {

				return ray.direction[ splitAxis ] >= 0.0;

			}
		`,
    intersectsBoundsFn: _`
			fn rayIntersectsBounds( ray: ${O}, bounds: ${ot}, result: ptr<function, ${Ft}> ) -> u32 {

				let dist = ${Qo}( ray, bounds ) * ${i};
				if ( dist < 0.0 ) {

					return 0u;

				} else if ( ray.maxDist > 0.0 && dist >= ray.maxDist ) {

					return 0u;

				} else if ( result.didHit && dist >= result.dist ) {

					return 0u;

				} else {

					return 1u;

				}

			}

		`,
    intersectRangeFn: _`
			fn intersectRange( ray: ${O}, offset: u32, count: u32, result: ptr<function, ${Ft}> ) -> bool {

				var didHit = false;
				for ( var ti = offset; ti < offset + count; ti = ti + 1u ) {

					let i0 = ${e}[ ti * 3u ];
					let i1 = ${e}[ ti * 3u + 1u ];
					let i2 = ${e}[ ti * 3u + 2u ];

					let a = ${t}[ i0 ].position.xyz;
					let b = ${t}[ i1 ].position.xyz;
					let c = ${t}[ i2 ].position.xyz;

					var triResult = ${qi}( ray, a, b, c, 0.0 );
					triResult.dist *= ${i};
					if ( triResult.didHit && ( ray.maxDist <= 0.0 || triResult.dist < ray.maxDist ) && ( ! result.didHit || triResult.dist < result.dist ) ) {

						result.didHit = true;
						result.dist = triResult.dist;
						result.normal = triResult.normal;
						result.side = triResult.side;
						result.barycoord = triResult.barycoord;
						result.indices = vec4u( i0, i1, i2, ti );

						didHit = true;

					}

				}

				return didHit;

			}
		`,
    transformShapeFn: _`
			fn transformRay( ray: ptr<function, ${O}>, objectIndex: u32 ) -> void {

				let toLocal = ${r}[ objectIndex ].inverseMatrixWorld;
				ray.origin = ( toLocal * vec4f( ray.origin, 1.0 ) ).xyz;
				ray.direction = ( toLocal * vec4f( ray.direction, 0.0 ) ).xyz;

				let len = length( ray.direction );
				ray.direction /= len;
				${i} = 1.0 / len;

			}
		`,
    transformResultFn: _`
			fn transformResult( hit: ptr<function, ${Ft}>, objectIndex: u32 ) -> void {

				let toLocal = ${r}[ objectIndex ].inverseMatrixWorld;
				hit.normal = normalize( ( transpose( toLocal ) * vec4f( hit.normal, 0.0 ) ).xyz );
				hit.objectIndex = objectIndex;

			}
		`,
    resetShapeFn: _`
			fn resetRayScalar( objectIndex: u32 ) -> void {

				${i} = 1.0;

			}
		`,
  });
}
function sd(n) {
  const { storage: e, structs: t } = n,
    r = t.attributes.membersLayout.map(
      ({ name: i }) =>
        `result.${i} = a0.${i} * barycoord.x + a1.${i} * barycoord.y + a2.${i} * barycoord.z;`,
    ).join(`
`);
  return _`
		// fn
		fn bvh_sampleTrianglePoint( barycoord: vec3f, indices: vec3u ) -> ${t.attributes} {

			var result: ${t.attributes};
			var a0 = ${e.attributes}[ indices.x ];
			var a1 = ${e.attributes}[ indices.y ];
			var a2 = ${e.attributes}[ indices.z ];
			${r}
			return result;

		}
	`;
}
function nd(n) {
  const { index: e, attributes: t, transforms: r } = n.storage,
    i = ac().toVar("bvh_toWorldMat");
  return n.getShapecastFn({
    name: "bvh_ClosestPointToPoint",
    shapeStruct: "vec3f",
    resultStruct: Sr,
    boundsOrderFn: _`
			fn cppBoundsOrder( shape: vec3f, splitAxis: u32, node: ${Bt} ) -> bool {

				let toWorld = ${i};
				let absX = abs( toWorld[ 0 ].xyz );
				let absY = abs( toWorld[ 1 ].xyz );
				let absZ = abs( toWorld[ 2 ].xyz );

				// squared distance from the point to each child's bounds in world space
				let lMin = vec3f( node.leftBounds.min[ 0 ], node.leftBounds.min[ 1 ], node.leftBounds.min[ 2 ] );
				let lMax = vec3f( node.leftBounds.max[ 0 ], node.leftBounds.max[ 1 ], node.leftBounds.max[ 2 ] );
				let lHalf = ( lMax - lMin ) * 0.5;
				let lCenter = ( toWorld * vec4f( ( lMin + lMax ) * 0.5, 1.0 ) ).xyz;
				let lExtent = absX * lHalf.x + absY * lHalf.y + absZ * lHalf.z;
				let lDelta = shape - clamp( shape, lCenter - lExtent, lCenter + lExtent );

				let rMin = vec3f( node.rightBounds.min[ 0 ], node.rightBounds.min[ 1 ], node.rightBounds.min[ 2 ] );
				let rMax = vec3f( node.rightBounds.max[ 0 ], node.rightBounds.max[ 1 ], node.rightBounds.max[ 2 ] );
				let rHalf = ( rMax - rMin ) * 0.5;
				let rCenter = ( toWorld * vec4f( ( rMin + rMax ) * 0.5, 1.0 ) ).xyz;
				let rExtent = absX * rHalf.x + absY * rHalf.y + absZ * rHalf.z;
				let rDelta = shape - clamp( shape, rCenter - rExtent, rCenter + rExtent );

				// the nearer child is traversed first
				return dot( lDelta, lDelta ) <= dot( rDelta, rDelta );

			}
		`,
    intersectsBoundsFn: _`
			fn cppIntersectsBounds( shape: vec3f, bounds: ${ot}, result: ptr<function, ${Sr}> ) -> u32 {

				// return 1u;
				// we need to check this no matter what if the result has not been found yet
				if ( ! result.found ) {

					return 1u;

				}

				let toWorld = ${i};

				// transform to world space
				let bMin = vec3f( bounds.min[ 0 ], bounds.min[ 1 ], bounds.min[ 2 ] );
				let bMax = vec3f( bounds.max[ 0 ], bounds.max[ 1 ], bounds.max[ 2 ] );
				let center = ( bMin + bMax ) * 0.5;
				let halfExtent = ( bMax - bMin ) * 0.5;
				let worldCenter = ( toWorld * vec4f( center, 1.0 ) ).xyz;
				let worldHalfExtent =
					abs( toWorld[ 0 ].xyz ) * halfExtent.x +
				    abs( toWorld[ 1 ].xyz ) * halfExtent.y +
				    abs( toWorld[ 2 ].xyz ) * halfExtent.z;
				let worldMin = worldCenter - worldHalfExtent;
				let worldMax = worldCenter + worldHalfExtent;

				// intersect if the distance to the bounds is not bigger than the already found
				let d = shape - clamp( shape, worldMin, worldMax );
				return select( 0u, 1u, dot( d, d ) < result.distanceSq );

			}
		`,
    intersectRangeFn: _`
			fn cppIntersectsRange( shape: vec3f, offset: u32, count: u32, result: ptr<function, ${Sr}> ) -> bool {

				var didHit = false;
				let toWorld = ${i};

				for ( var i = offset; i < offset + count; i ++ ) {

					// transform the triangle to world space
					let i0 = ${e}[ i * 3u + 0u ];
					let i1 = ${e}[ i * 3u + 1u ];
					let i2 = ${e}[ i * 3u + 2u ];
					let a = ( toWorld * vec4f( ${t}[ i0 ].position.xyz, 1.0 ) ).xyz;
					let b = ( toWorld * vec4f( ${t}[ i1 ].position.xyz, 1.0 ) ).xyz;
					let c = ( toWorld * vec4f( ${t}[ i2 ].position.xyz, 1.0 ) ).xyz;

					let barycoord = ${rd}( shape, a, b, c );
					let closestPoint = barycoord.x * a + barycoord.y * b + barycoord.z * c;
					let delta = shape - closestPoint;
					let distSq = dot( delta, delta );

					// copy the content over
					if ( ! result.found || distSq < result.distanceSq ) {

						let normal = normalize( cross( a - b, b - c ) );

						result.closestPoint = closestPoint;
						result.barycoord = barycoord;
						result.distanceSq = distSq;
						result.faceNormal = normal;
						result.side = sign( dot( normal, delta ) );
						result.faceIndices = vec4u( i0, i1, i2, i );
						result.found = true;
						didHit = true;

					}

				}

				return didHit;

			}
		`,
    resetShapeFn: _`
				fn cppResetShape( objectIndex: u32 ) -> void {

					// node bounds are transformed by "toWorld" during the bounds tests. Only the
					// object-local BLAS bounds need the object's world matrix - the top-level bounds
					// are already in world space - so restore identity before top-level traversal resumes.
					${i} = mat4x4f(
						1.0, 0.0, 0.0, 0.0,
						0.0, 1.0, 0.0, 0.0,
						0.0, 0.0, 1.0, 0.0,
						0.0, 0.0, 0.0, 1.0
					);

				}
			`,
    transformShapeFn: _`
			fn cppTransformShape( shape: ptr<function, vec3f>, objectIndex: u32 ) -> void {

				${i} = ${r}[ objectIndex ].matrixWorld;

			}
		`,
    transformResultFn: _`
			fn cppTransformResult( result: ptr<function, ${Sr}>, objectIndex: u32 ) -> void {

				result.objectIndex = objectIndex;

			}
		`,
  });
}
const Pr = 24,
  ua = (1 << Pr) - 1,
  Zo = 31 - Pr,
  od = (1 << Zo) - 1,
  la = new he(),
  ca = new Ya(),
  yr = new he(),
  Ks = new WeakMap();
function ud(n) {
  let e = Ks.get(n);
  return (e || ((e = new Float32Array(n)), Ks.set(n, e)), e);
}
class ld extends Wc {
  constructor(e, t) {
    (super(),
      (t = {
        getBVH: (a, o) => {
          throw new Error("ClusteredBVH: getBVH callback must be provided ");
        },
        shouldCluster: (a) =>
          a.isSkinnedMesh || a.isInstancedMesh || a.isBatchedMesh,
        primitiveLimit: 64,
        matrixWorld: Array.isArray(e) ? new he() : e.matrixWorld,
        includeInstances: !0,
        _strictLeafSize: 1,
        ...t,
      }));
    const r = Array.from(Jo(e)),
      i = Math.ceil(Math.log2(r.length)),
      s = (1 << i) - 1;
    ((this.objects = r),
      (this.getBVH = t.getBVH),
      (this.shouldCluster = t.shouldCluster),
      (this.includeInstances = t.includeInstances),
      (this.primitiveLimit = t.primitiveLimit),
      (this.matrixWorld = t.matrixWorld),
      (this.bvhMap = new WeakMap()),
      (this.idBits = i),
      (this.idMask = s),
      (this.primitiveBufferStride = 2),
      this.init(t));
  }
  init(e) {
    let t = 0;
    const { objects: r, bvhMap: i, matrixWorld: s } = this;
    (la.copy(s).invert(),
      r.forEach((a) => {
        const o = [];
        for (let u = 0, c = this._getInstanceCount(a); u < c; u++) {
          const l = this.getBVH(a, u);
          (o.push(l),
            l &&
              (t += this.shouldCluster(a)
                ? l._roots.length
                : this._countRelevantLeafNodes(l)));
        }
        i.set(a, o);
      }),
      (this.primitiveBuffer = new Uint32Array(t * 2)),
      this._fillPrimitiveBuffer(this.primitiveBuffer),
      super.init(e));
  }
  getRootRanges() {
    return [
      {
        offset: 0,
        count: this.primitiveBuffer.length / this.primitiveBufferStride,
      },
    ];
  }
  refit(...e) {
    (la.copy(this.matrixWorld).invert(), super.refit(...e));
  }
  writePrimitiveBounds(e, t, r) {
    const { primitiveBuffer: i, bvhMap: s, objects: a } = this,
      o = i[2 * e + 0],
      u = i[2 * e + 1],
      c = a[this.getObjectId(o)],
      l = this.getInstanceId(o),
      d = s.get(c)[l],
      p = this.getBVHRootIndex(u),
      f = this.getBVHNodeIndex(u);
    (c.isInstancedMesh || c.isBatchedMesh
      ? (c.getMatrixAt(l, yr), yr.premultiply(c.matrixWorld))
      : yr.copy(c.matrixWorld),
      yr.premultiply(la),
      Uc(f, ud(d._roots[p]), ca),
      ca.applyMatrix4(yr));
    const { min: h, max: m } = ca;
    ((t[r + 0] = h.x),
      (t[r + 1] = h.y),
      (t[r + 2] = h.z),
      (t[r + 3] = m.x),
      (t[r + 4] = m.y),
      (t[r + 5] = m.z));
  }
  getInstanceId(e) {
    const { idMask: t, idBits: r } = this;
    return (e & ~t) >>> r;
  }
  getObjectId(e) {
    const { idMask: t } = this;
    return e & t;
  }
  getBVHRootIndex(e) {
    return e >>> Pr;
  }
  getBVHNodeIndex(e) {
    return (e & ua) * at;
  }
  _getInstanceCount(e) {
    const { includeInstances: t } = this;
    return e.isInstancedMesh && t
      ? e.count
      : e.isBatchedMesh && t
        ? e.instanceCount
        : 1;
  }
  _fillPrimitiveBuffer(e) {
    const { objects: t, bvhMap: r, idBits: i, primitiveLimit: s } = this;
    let a = 0;
    const o = (u, c, l, d) => {
      if (d > ua)
        throw new Error(
          `ClusteredBVH: cluster node index ${d} exceeds the ${Pr}-bit packing limit and cannot be represented.`,
        );
      if (l > od)
        throw new Error(
          `ClusteredBVH: bvh root index ${l} exceeds the ${Zo}-bit packing limit and cannot be represented.`,
        );
      ((e[2 * a + 0] = (u << i) | c),
        (e[2 * a + 1] = (l << Pr) | (d & ua)),
        a++);
    };
    t.forEach((u, c) => {
      r.get(u).forEach((l, d) => {
        if (l)
          if (this.shouldCluster(u))
            for (let p = 0, f = l._roots.length; p < f; p++) o(d, c, p, 0);
          else
            Qs(l, s, (p, f) => {
              o(d, c, p, f / at);
            });
      });
    });
  }
  _countRelevantLeafNodes(e) {
    const { primitiveLimit: t } = this;
    let r = 0;
    return (
      Qs(e, t, (i, s, a, o) => {
        (r++,
          o &&
            a >= t &&
            console.warn(
              `ClusteredBVH: a leaf node with ${a} primitives exceeds the cluster primitive limit of ${t} and cannot be subdivided further.`,
            ));
      }),
      r
    );
  }
}
function Qs(n, e, t) {
  const r = n._roots.length;
  for (let i = 0; i < r; i++)
    (vr.setBVH(n, i),
      vr.traverseBuffer((s, a, o) => {
        const u = vr.getRangeStart(o),
          l = vr.getRangeEnd(o) - u;
        return l < e || a ? (t(i, o, l, a), !0) : !1;
      }));
  vr.reset();
}
function Jo(n, e = new Set()) {
  return (
    Array.isArray(n)
      ? n.forEach((t) => Jo(t, e))
      : n.traverse((t) => {
          t.isMesh && e.add(t);
        }),
    e
  );
}
const Dt = new he(),
  ii = new he(),
  Zs = { start: 0, count: 0, vertexStart: 0, vertexCount: 0 };
function cd(n) {
  let e = n;
  for (; e;) {
    if (e.visible === !1) return !1;
    e = e.parent;
  }
  return !0;
}
function Js(n) {
  return n._roots.reduce((e, t) => e + t.byteLength / Lo, 0);
}
function en(n, e) {
  return n * 128 + e;
}
const tn = new WeakMap();
function dd(n) {
  let e = tn.get(n);
  return (e === void 0 && ((e = n.getLength()), tn.set(n, e)), e);
}
let rn = null,
  an = null,
  sn = null;
function hd(n) {
  return (
    n !== rn &&
      ((rn = n), (an = new Float32Array(n)), (sn = new Uint32Array(n))),
    { f32: an, u32: sn }
  );
}
class eu {
  constructor(e, t = {}) {
    const { attributes: r = { position: "vec4f" }, autogenerateBvh: i = !0 } =
      t;
    (Array.isArray(e) || (e = [e]),
      (e = e.map((s) => {
        if (s.isObject3D) return s;
        if (s.isBufferGeometry) return new Tr(s);
        if (s instanceof Da) {
          const a = new Tr();
          return ((a.geometry.boundsTree = s), a);
        }
      })),
      (this._bvhCache = new Map()),
      (this.autogenerateBvh = i),
      (this.attributes = r),
      (this.objects = e),
      (this.bvh = null),
      (this.storage = new da()),
      (this.structs = new da({ transform: Oo })),
      (this.fns = new da(
        {
          raycastFirstHit: ad(this),
          raycastAnyHit: id(this),
          closestPointToPoint: nd(this),
          sampleTrianglePoint: null,
        },
        oe,
      )));
  }
  getRootObject() {
    let { objects: e } = this;
    if (e.isObject3D) return e;
    (Array.isArray(e) || (e = [e]),
      (e = e.map((r) => {
        if (r.isObject3D) return r;
        if (r.isBufferGeometry) return new Tr(r);
        if (r instanceof Da) {
          const i = new Tr();
          return ((i.geometry.boundsTree = r), i);
        }
      })));
    const t = new sc();
    return ((t.children = e), t);
  }
  getShapecastFn(e) {
    return td(this, e);
  }
  update() {
    const e = performance.now(),
      t = this.getRootObject();
    let r = 0;
    (t.traverse((R) => {
      R.isMesh && r++;
    }),
      (this.bvh = new ld(t, {
        strategy: this.tlasStrategy ?? zr,
        getBVH: (R, H) => this._getBVHSync(R, H, Zs),
        primitiveLimit: r < 3 ? 1 / 0 : 64,
      })));
    const i = performance.now();
    this.dispose();
    const { attributes: s, structs: a, bvh: o } = this,
      u = [],
      c = new Map(),
      l = [],
      d = new Map();
    let p = Js(o) * Pa,
      f = 0,
      h = 0;
    const m = [];
    let x = 0;
    const g = this._getTransformMap(o),
      { primitiveBuffer: v, primitiveBufferStride: y } = o;
    for (let R = 0, H = v.length; R < H; R += y) {
      const te = v[R],
        qe = v[R + 1],
        vt = o.objects[o.getObjectId(te)],
        yt = o.getInstanceId(te),
        ut = { start: 0, count: 0, vertexStart: 0, vertexCount: 0 },
        E = this._getBVHSync(vt, yt, ut);
      if (!E) throw new Error("BVHComputeData: BVH not found.");
      let U = c.get(E);
      U ||
        ((U = { index: u.length, bvh: E, range: ut, geometryOffset: 0 }),
        (f += U.range.count),
        (h += U.range.vertexCount),
        u.push(U),
        c.set(E, U));
      const L = o.getBVHRootIndex(qe),
        X = o.getBVHNodeIndex(qe) / at,
        je = U.index * 2147483648 + L * 16777216 + X;
      let Se = d.get(je);
      if (Se === void 0) {
        const De = Xc(E._roots[L], X);
        ((Se = { data: U, root: L, node: X, size: De, base: 0 }),
          d.set(je, Se),
          l.push(Se),
          (p += De * Pa),
          (x = Math.max(x, Ys(E._roots[L], X))));
      }
      m.push({ transformSlot: g.get(en(te, L)).slot, subtree: Se });
    }
    if (Ys(o._roots[0]) + x - 1 > Ci.value)
      throw new Error(
        "BVHComputeData: BVH depth overruns the compute stack depth.",
      );
    const S = Math.max(g.size, 2);
    ((f = Math.max(f, 2)), (h = Math.max(h, 2)));
    const T = new Q(s, "bvh_GeometryStruct");
    let k = 0,
      C = 0;
    const M = new Uint32Array(f),
      D = new ArrayBuffer(h * T.getLength() * 4),
      N = new ArrayBuffer(p);
    u.forEach((R) => {
      ((R.geometryOffset = C / 3),
        R.bvh.indirect || (R.geometryOffset -= R.range.start / 3),
        Kc(R.bvh, R.range, k, C, M),
        Qc(R.bvh, R.range, k, D, T, this),
        (C += R.range.count),
        (k += R.range.vertexCount));
    });
    let W = Js(o);
    (l.forEach((R) => {
      ((R.base = W),
        Yc(
          R.data.bvh._roots[R.root],
          R.node,
          R.size,
          R.data.geometryOffset,
          W,
          N,
        ),
        (W += R.size));
    }),
      m.forEach((R) => (R.nodeOffset = R.subtree.base)),
      Xs(o, m, 0, N));
    const ne = new ArrayBuffer(a.transform.getLength() * S * 4),
      pe = F(new P(new Uint32Array(N), 1), Bt)
        .toReadOnly()
        .setName("bvh_nodes"),
      Me = new P(new Uint32Array(ne), 1),
      se = F(Me, a.transform).toReadOnly().setName("bvh_transforms"),
      le = F(new P(M, 1), "uint").toReadOnly().setName("bvh_index"),
      Ge = F(new P(new Uint32Array(D), T.getLength()), T)
        .toReadOnly()
        .setName("bvh_attributes");
    ((this.storage.transforms = se),
      (this.storage.nodes = pe),
      (this.storage.index = le),
      (this.storage.attributes = Ge),
      (this.structs.attributes = T),
      ii.copy(o.matrixWorld).invert(),
      g.forEach((R) => {
        this.writeTransformData(R, ii, R.slot, ne);
      }),
      (this.fns.sampleTrianglePoint = sd(this)),
      this._bvhCache.clear(),
      (this.timings = { tlas: i - e, pack: performance.now() - i }));
  }
  async updateAsync() {
    const e = [];
    (this.getRootObject().traverse((t) => {
      if (!t.isMesh) return;
      let r = 1;
      t.isInstancedMesh
        ? (r = t.count)
        : t.isBatchedMesh && (r = t.instanceCount);
      for (let i = 0; i < r; i++) e.push(this.getBVH(t, i, Zs));
    }),
      await Promise.all(e),
      this.update());
  }
  updateTransforms() {
    const { bvh: e, storage: t } = this;
    e.refit();
    const r = t.nodes.proxyNode.value;
    (Xs(e, null, 0, r.array.buffer), (r.needsUpdate = !0));
    const i = t.transforms.proxyNode.value,
      s = i.array.buffer;
    (ii.copy(e.matrixWorld).invert(),
      this._getTransformMap(e).forEach((a) => {
        this.writeTransformData(a, ii, a.slot, s);
      }),
      (i.needsUpdate = !0));
  }
  writeTransformData(e, t, r, i) {
    const { structs: s } = this,
      { f32: a, u32: o } = hd(i),
      u = dd(s.transform),
      { object: c, instanceId: l } = e;
    (c.isInstancedMesh || c.isBatchedMesh
      ? (c.getMatrixAt(l, Dt), Dt.premultiply(c.matrixWorld))
      : Dt.copy(c.matrixWorld),
      Dt.premultiply(t),
      Dt.toArray(a, r * u),
      Dt.invert(),
      Dt.toArray(a, r * u + 16));
    let d = cd(c);
    (c.isBatchedMesh && (d = d && c.getVisibleAt(l)),
      (o[r * u + 32] = d ? 1 : 0));
  }
  getBVH(e, t, r) {
    const { autogenerateBvh: i, _bvhCache: s } = this;
    let a = null;
    if (e.boundsTree || e.isSkinnedMesh) {
      const o = e.geometry;
      if (
        ((r.count = o.index ? o.index.count : o.attributes.position.count),
        (r.vertexCount = o.attributes.position.count),
        (a = e.boundsTree || null),
        a === null && i)
      ) {
        const u = e.uuid;
        ((a = s.get(u) || new Dr(e)), s.set(u, a));
      }
    } else if (e.isBatchedMesh) {
      const o = e.getGeometryIdAt(t),
        u = e.getGeometryRangeAt(o);
      if (
        (Object.assign(r, u), (a = e.boundsTrees[o] || null), a === null && i)
      ) {
        const c = `batched_${e.geometry.uuid}_${u.start}_${u.count}`;
        ((a = s.get(c) || new Or(e.geometry, { range: { ...r } })),
          s.set(c, a));
      }
    } else {
      const o = e.geometry;
      if (
        ((r.count = o.index ? o.index.count : o.attributes.position.count),
        (r.vertexCount = o.attributes.position.count),
        (a = e.geometry.boundsTree || null),
        a === null && i)
      ) {
        const u = o.uuid;
        ((a = s.get(u) || new Or(o)), s.set(u, a));
      }
    }
    return a;
  }
  getDefaultAttributeValue(e, t) {
    switch (e) {
      case "position":
      case "color":
        t.set(1, 1, 1, 1);
        break;
      default:
        t.set(0, 0, 0, 0);
    }
    return t;
  }
  dispose() {
    var t;
    const { storage: e } = this;
    for (const r in e) (t = e[r].value) == null || t.dispose();
  }
  _getBVHSync(e, t, r) {
    const i = this.getBVH(e, t, r);
    if (i instanceof Promise)
      throw new Error(
        'BVHComputeData: "getBVH" returned a promise. Use "updateAsync" instead.',
      );
    return i;
  }
  _getTransformMap(e) {
    if (this._transformMapBVH === e) return this._transformMap;
    const { primitiveBuffer: t, primitiveBufferStride: r } = e,
      i = new Map();
    for (let s = 0, a = t.length; s < a; s += r) {
      const o = t[s],
        u = e.getBVHRootIndex(t[s + 1]),
        c = en(o, u);
      if (i.has(c)) continue;
      const l = i.size,
        d = e.objects[e.getObjectId(o)],
        p = e.getInstanceId(o);
      i.set(c, { object: d, instanceId: p, compositeId: o, root: u, slot: l });
    }
    return ((this._transformMapBVH = e), (this._transformMap = i), i);
  }
}
class da {
  constructor(e = {}, t = me) {
    const r = {};
    return new Proxy(
      { ...e },
      {
        get(i, s) {
          return (r[s] || (r[s] = t(s, i)), r[s]);
        },
        set(i, s, a) {
          return ((i[s] = a), !0);
        },
      },
    );
  }
}
const pd = Object.freeze(
    Object.defineProperty(
      {
        __proto__: null,
        BVHComputeData: eu,
        BVH_STACK_DEPTH: Ci,
        ContextNodeProxy: Za,
        NodeProxy: Gi,
        WGSLTagCodeNode: Ko,
        WGSLTagFnNode: Yo,
        bvhNodeBoundsStruct: ot,
        bvhNodeStruct: Bt,
        constants: Hi,
        contextProxy: Fe,
        contextProxyFn: _e,
        intersectRayTriangle: qi,
        intersectTriangles: Uo,
        intersectionResultStruct: Vi,
        intersectsBounds: Wo,
        intersectsTriangle: Qa,
        ndcToCameraRay: Xr,
        pointQueryResultStruct: Sr,
        proxy: me,
        proxyFn: oe,
        rayIntersectionResultStruct: Ft,
        rayStruct: O,
        transformStruct: Oo,
        wgslTagCode: At,
        wgslTagFn: _,
      },
      Symbol.toStringTag,
      { value: "Module" },
    ),
  ),
  fd = new nc(-1, 1, 1, -1, 0, 1);
class md extends Mo {
  constructor() {
    (super(),
      this.setAttribute("position", new Ns([-1, 3, 0, -1, -1, 0, 3, -1, 0], 3)),
      this.setAttribute("uv", new Ns([0, 2, 0, 0, 2, 0], 2)));
  }
}
const gd = new md();
class Qt {
  constructor(e) {
    this._mesh = new Tr(gd, e);
  }
  dispose() {
    this._mesh.geometry.dispose();
  }
  render(e) {
    e.render(this._mesh, fd);
  }
  get material() {
    return this._mesh.material;
  }
  set material(e) {
    this._mesh.material = e;
  }
}
const ai = I(`
	fn sampleTexel( tex: texture_2d<f32>, coord: vec2f ) -> vec4f {

		// Manual bilinear filtering using textureLoad to support filterable float32 textures
		// on all devices
		let size = vec2f( textureDimensions( tex, 0 ) );

		// the path tracer stores its color rows top down
		let pxCoord = vec2f( coord.x, 1.0 - coord.y ) * size - 0.5;
		let px = vec2i( floor( pxCoord ) );
		let fr = fract( pxCoord );

		// get the four sibling samples
		let s00 = textureLoad( tex, clamp( px,                 vec2i( 0 ), vec2i( size ) - 1 ), 0 );
		let s10 = textureLoad( tex, clamp( px + vec2i( 1, 0 ), vec2i( 0 ), vec2i( size ) - 1 ), 0 );
		let s01 = textureLoad( tex, clamp( px + vec2i( 0, 1 ), vec2i( 0 ), vec2i( size ) - 1 ), 0 );
		let s11 = textureLoad( tex, clamp( px + vec2i( 1, 1 ), vec2i( 0 ), vec2i( size ) - 1 ), 0 );

		// interpolate on the x axis
		let y0 = mix( s00, s10, fr.x );
		let y1 = mix( s01, s11, fr.x );

		// then y
		return mix( y0, y1, fr.y );

	}
`);
class xd extends Vr {
  get texture() {
    return this._texNode.value;
  }
  set texture(e) {
    this._texNode.value = e;
  }
  get fromTexture() {
    return this._fromTexNode.value;
  }
  set fromTexture(e) {
    this._fromTexNode.value = e;
  }
  get toneMapping() {
    return this._toneMapping.toneMapping;
  }
  set toneMapping(e) {
    this._toneMapping.setToneMapping(e);
  }
  get transition() {
    return this._transitionUniform.value;
  }
  set transition(e) {
    this._transitionUniform.value = e;
  }
  get exposure() {
    return this._toneMapping.exposureNode.value;
  }
  set exposure(e) {
    this._toneMapping.exposureNode.value = e;
  }
  constructor(e) {
    super();
    const t = it(new xt());
    this._texNode = t;
    const r = it(new xt());
    this._fromTexNode = r;
    const i = Gr(qr()),
      s = B(1);
    this._transitionUniform = s;
    const a = _`
			fn fade( uv: vec2f ) -> vec4f {

				if ( ${s} <= 0.0 ) {

					return ${ai}( ${r}, uv );

				} else if ( ${s} >= 1.0 ) {

					return ${ai}( ${t}, uv );

				} else {

					let col0 = ${ai}( ${r}, uv );
					let col1 = ${ai}( ${t}, uv );
					return mix( col0, col1, ${s} );

				}

			}
		`,
      o = oc(Br, 1, a(i));
    ((this._toneMapping = o),
      (this.transparent = !0),
      (this.colorNode = uc(o.rgb, o.a)),
      this.setValues(e));
  }
}
const tu = _`
	fn debugHeatColor( t: f32 ) -> vec3f {

		let r = clamp( 1.5 - abs( 4.0 * t - 3.0 ), 0.0, 1.0 );
		let g = clamp( 1.5 - abs( 4.0 * t - 2.0 ), 0.0, 1.0 );
		let b = clamp( 1.5 - abs( 4.0 * t - 1.0 ), 0.0, 1.0 );
		return vec3f( r, g, b );

	}
`,
  si = new Q(
    { tlasCount: "uint", blasCount: "uint", didHit: "bool", dist: "float" },
    "DebugBoundsResult",
  );
function vd(n) {
  const { transforms: e, index: t, attributes: r, materials: i } = n.storage,
    s = B(new he()),
    a = B(new he()),
    o = B(1),
    u = B(1),
    c = B(0),
    l = B(64),
    d = jt(0).toVar("bvh_debugBoundsLevel"),
    p = gt(1).toVar("bvh_debugRayScalar"),
    f = gt(0).toVar("bvh_debugMaterialSide"),
    h = _`
		fn debugGetBoundsOrder( ray: ${O}, splitAxis: u32, node: ${Bt} ) -> bool {

			return ray.direction[ splitAxis ] >= 0.0;

		}
	`,
    m = _`
		fn debugIntersectsBounds( ray: ${O}, bounds: ${ot}, result: ptr<function, ${si}> ) -> u32 {

			let boundsMin = vec3( bounds.min[ 0 ], bounds.min[ 1 ], bounds.min[ 2 ] );
			let boundsMax = vec3( bounds.max[ 0 ], bounds.max[ 1 ], bounds.max[ 2 ] );

			let invDir = 1.0 / ray.direction;
			let tMinPlane = ( boundsMin - ray.origin ) * invDir;
			let tMaxPlane = ( boundsMax - ray.origin ) * invDir;

			let tMinHit = min( tMinPlane, tMaxPlane );
			let tMaxHit = max( tMinPlane, tMaxPlane );

			let t0 = max( max( tMinHit.x, tMinHit.y ), tMinHit.z );
			let t1 = min( min( tMaxHit.x, tMaxHit.y ), tMaxHit.z );

			let dist = max( t0, 0.0 );
			if ( t1 < dist ) {

				return 0u;

			} else if ( result.didHit && dist * ${p} >= result.dist ) {

				return 0u;

			}

			if ( ${d} == 1u ) {

				result.blasCount = result.blasCount + 1u;

			} else {

				result.tlasCount = result.tlasCount + 1u;

			}

			return 1u;

		}
	`,
    x = _`
		fn debugIntersectRange( ray: ${O}, offset: u32, count: u32, result: ptr<function, ${si}> ) -> bool {

			var didHit = false;
			if ( ${c} > 0.5 ) {

				for ( var ti = offset; ti < offset + count; ti = ti + 1u ) {

					let i0 = ${t}[ ti * 3u ];
					let i1 = ${t}[ ti * 3u + 1u ];
					let i2 = ${t}[ ti * 3u + 2u ];

					let a = ${r}[ i0 ].position.xyz;
					let b = ${r}[ i1 ].position.xyz;
					let c = ${r}[ i2 ].position.xyz;

					var triResult = ${Qa}( ray, a, b, c );
					triResult.dist *= ${p};
					if ( triResult.didHit && ( ! result.didHit || triResult.dist < result.dist ) ) {

						// cull faces that don't match the material side
						if ( ${f} != 0.0 && triResult.side != ${f} ) {

							continue;

						}

						result.didHit = true;
						result.dist = triResult.dist;
						didHit = true;

					}

				}

			}

			return didHit;

		}
	`,
    g = _`
		fn debugTransformRay( ray: ptr<function, ${O}>, objectIndex: u32 ) -> void {

			let object = ${e}[ objectIndex ];
			let toLocal = object.inverseMatrixWorld;
			ray.origin = ( toLocal * vec4f( ray.origin, 1.0 ) ).xyz;
			ray.direction = ( toLocal * vec4f( ray.direction, 0.0 ) ).xyz;

			let len = length( ray.direction );
			ray.direction = ray.direction / len;
			${p} = 1.0 / len;

			${f} = ${i}[ object.materialIndex ].side;
			${d} = 1u;

		}
	`,
    v = _`
		fn debugResetLevel( objectIndex: u32 ) -> void {

			${p} = 1.0;
			${d} = 0u;

		}
	`,
    y = n.getShapecastFn({
      name: "debugBoundsCount",
      shapeStruct: O,
      resultStruct: si,
      boundsOrderFn: h,
      intersectsBoundsFn: m,
      intersectRangeFn: x,
      transformShapeFn: g,
      resetShapeFn: v,
    }),
    $ = _`
		fn debugBounds( vUv: vec2f ) -> vec4f {

			let ndc = vUv * 2.0 - vec2f( 1.0 );
			var ray = ${Xr}( ndc, ${s} * ${a} );
			ray.direction = normalize( ray.direction );

			// count the boxes the ray crosses, pruning those behind the nearest hit surface
			var result: ${si};
			${y}( ray, &result );

			let tlas = select( 0u, result.tlasCount, ${o} > 0.5 );
			let blas = select( 0u, result.blasCount, ${u} > 0.5 );
			let count = tlas + blas;

			let t = clamp( f32( count ) / max( ${l}, 1.0 ), 0.0, 1.0 );

			return vec4f( ${tu}( t ), 1.0 );

		}
	`;
  return (
    ($.uniforms = {
      cameraToModelMatrix: s,
      inverseProjectionMatrix: a,
      displayTLAS: o,
      displayBLAS: u,
      stopAtSurface: c,
      saturationCount: l,
    }),
    $
  );
}
class xe {
  get computeNode() {
    return this.kernel.computeNode;
  }
  get workgroupSize() {
    return this.kernel.workgroupSize;
  }
  set needsUpdate(e) {
    this.setWorkgroupSize(...this.workgroupSize);
  }
  constructor(e, t = {}) {
    const { workgroupSize: r = [64], context: i = {} } = t;
    ((this._fn = e),
      (this.kernel = null),
      (this.context = i),
      this.setWorkgroupSize(...r));
  }
  defineUniformAccessors(e) {
    for (const t in e) {
      if (t in this)
        throw new Error(`ComputeNode: Uniform name ${t} is already defined.`);
      const r = e[t];
      (r.isStorageBufferNode && !r.name && r.setName(`kernel_${t}`),
        "value" in r &&
          Object.defineProperty(this, t, {
            get() {
              return e[t].value;
            },
            set(i) {
              e[t].value = i;
            },
          }));
    }
  }
  setWorkgroupSize(e = 64, t = 1, r = 1) {
    var s;
    const i = this._fn.context(this.context);
    return (
      (i.parameters = this._fn.parameters),
      (s = this.kernel) == null || s.dispose(),
      (this.kernel = i.computeKernel([e, t, r])),
      this
    );
  }
  dispose() {
    var e;
    ((e = this.kernel) == null || e.dispose(), (this.kernel = null));
  }
  getDispatchSize(e = 1, t = 1, r = 1, i = []) {
    const [s, a, o] = this.workgroupSize;
    return (
      (i.length = 3),
      (i[0] = Math.ceil(e / s)),
      (i[1] = Math.ceil(t / a)),
      (i[2] = Math.ceil(r / o)),
      i
    );
  }
}
const ee = zi(`

	const PI: f32 = 3.141592653589793;
	const EPSILON: f32 = 1e-5;
	const MIN_ROUGHNESS: f32 = 1e-3;
	const MIN_INCIDENT_COS: f32 = 1e-3;

`),
  Et = new Q(
    {
      color: "vec3f",
      isTransmissive: "bool",
      direction: "vec3f",
      pdf: "float",
    },
    "ScatterRecord",
  ),
  nn = new Q(
    {
      reflectance: "vec3f",
      transmittance: "vec3f",
      reflectProbability: "float",
    },
    "TransmissionFresnel",
  ),
  ru = new Q(
    {
      color: "vec3",
      map: "int",
      metalness: "float",
      metalnessMap: "int",
      roughness: "float",
      roughnessMap: "int",
      ior: "float",
      transmission: "float",
      transmissionMap: "int",
      emissiveIntensity: "float",
      emissive: "vec3",
      emissiveMap: "int",
      normalMap: "int",
      normalScale: "vec2",
      clearcoat: "float",
      clearcoatMap: "int",
      clearcoatNormalMap: "int",
      clearcoatNormalScale: "vec2",
      clearcoatRoughness: "float",
      clearcoatRoughnessMap: "int",
      iridescenceMap: "int",
      iridescenceThicknessMap: "int",
      iridescence: "float",
      iridescenceIor: "float",
      iridescenceThicknessMinimum: "float",
      iridescenceThicknessMaximum: "float",
      diffuseRoughness: "float",
      dispersion: "float",
      specularColor: "vec3",
      specularColorMap: "int",
      specularIntensity: "float",
      specularIntensityMap: "int",
      thinWall: "int",
      attenuationColor: "vec3",
      attenuationDistance: "float",
      alphaMap: "int",
      castShadow: "int",
      opacity: "float",
      alphaTest: "float",
      side: "float",
      matte: "int",
      sheen: "float",
      sheenColor: "vec3",
      sheenColorMap: "int",
      sheenRoughness: "float",
      sheenRoughnessMap: "int",
      vertexColors: "int",
      flatShading: "int",
      transparent: "int",
      fogVolume: "int",
      anisotropy: "float",
      anisotropyRotation: "float",
      anisotropyMap: "int",
      mapTransform: "mat3",
      metalnessMapTransform: "mat3",
      roughnessMapTransform: "mat3",
      transmissionMapTransform: "mat3",
      emissiveMapTransform: "mat3",
      normalMapTransform: "mat3",
      clearcoatMapTransform: "mat3",
      clearcoatNormalMapTransform: "mat3",
      clearcoatRoughnessMapTransform: "mat3",
      sheenColorMapTransform: "mat3",
      sheenRoughnessMapTransform: "mat3",
      iridescenceMapTransform: "mat3",
      iridescenceThicknessMapTransform: "mat3",
      specularColorMapTransform: "mat3",
      specularIntensityMapTransform: "mat3",
      alphaMapTransform: "mat3",
      anisotropyMapTransform: "mat3",
      multiscatterColor: "vec3",
      scatterStrength: "float",
      scatterAnisotropy: "float",
    },
    "Material",
  ),
  Re = new Q(
    {
      volumeParticle: "bool",
      faceNormal: "vec3f",
      frontFace: "bool",
      normal: "vec3f",
      normalBasis: "mat3x3f",
      normalInvBasis: "mat3x3f",
      eta: "f32",
      f0: "f32",
      roughness: "f32",
      diffuseRoughness: "f32",
      metalness: "f32",
      anisotropy: "f32",
      color: "vec3f",
      emission: "vec3f",
      opacity: "f32",
      ior: "f32",
      transmission: "f32",
      thinWall: "bool",
      attenuationColor: "vec3f",
      attenuationDistance: " f32",
      clearcoatNormal: "vec3f",
      clearcoatBasis: "mat3x3f",
      clearcoatInvBasis: "mat3x3f",
      clearcoat: "f32",
      clearcoatRoughness: "f32",
      sheen: "f32",
      sheenColor: "vec3f",
      sheenRoughness: "f32",
      iridescence: "f32",
      iridescenceIor: "f32",
      iridescenceThickness: "f32",
      specularColor: "vec3f",
      specularIntensity: "f32",
    },
    "SurfaceRecord",
  );
new Q(
  { rotation: "mat3x3f", intensity: "float", blur: "float", totalSum: "float" },
  "EnvironmentInfo",
);
const on = new Q(
    { color: "vec3f", direction: "vec3f", pdf: "float" },
    "EnvironmentSample",
  ),
  Lt = new Q(
    {
      position: "vec3f",
      lightType: "int",
      color: "vec3f",
      intensity: "float",
      u: "vec3f",
      visibleToCameraRays: "int",
      v: "vec3f",
      area: "float",
      radius: "float",
      decay: "float",
      distance: "float",
      coneCos: "float",
      penumbraCos: "float",
      iesProfile: "int",
    },
    "Light",
  ),
  ft = new Q(
    {
      dist: "float",
      direction: "vec3f",
      pdf: "float",
      emission: "vec3f",
      lightType: "int",
    },
    "LightRecord",
  ),
  yd = new Q(
    {
      diffuse: "float",
      specular: "float",
      transmission: "float",
      clearcoat: "float",
    },
    "LobeWeights",
  ),
  un = new Q(
    { V: "vec3f", L: "vec3f", H: "vec3f", VdotH: "float" },
    "BxDFContext",
  ),
  tt = 3,
  bd = 0.02,
  wd = 0.98,
  iu = _`

	fn isAuxSurface( surface: ${Re}, scatterRec: ${Et} ) -> bool {

		let isMirror = surface.roughness <= ${bd} && surface.metalness >= ${wd};
		return ! scatterRec.isTransmissive && ! isMirror;

	}

`,
  Ja = _`

	fn unpackAuxAlbedo( packed: vec3u ) -> vec3f {

		return vec3f( unpack2x16float( packed.x ), unpack2x16float( packed.y ).x );

	}

`,
  es = _`

	fn unpackAuxNormal( packed: vec3u ) -> vec3f {

		return vec3f( unpack2x16float( packed.z ), unpack2x16float( packed.y ).y );

	}

`,
  au = _`

	fn blendAux( packed: vec3u, albedo: vec3f, normal: vec3f, weight: f32 ) -> vec3u {

		let meanAlbedo = mix( ${Ja}( packed ), albedo, weight );
		let meanNormal = mix( ${es}( packed ), normal * 0.5 + 0.5, weight );
		return vec3u(
			pack2x16float( meanAlbedo.rg ),
			pack2x16float( vec2f( meanAlbedo.b, meanNormal.z ) ),
			pack2x16float( meanNormal.xy ),
		);

	}

`;
function rr(n = "") {
  const e = new xt(1, 1);
  return (
    (e.format = Xt),
    (e.type = jr),
    (e.colorSpace = cc.workingColorSpace),
    (e.name = n),
    (e.generateMipmaps = !1),
    e
  );
}
function ji(n = "") {
  const e = new xt(1, 1);
  return (
    (e.format = Do),
    (e.type = Po),
    (e.name = n),
    (e.generateMipmaps = !1),
    e
  );
}
function ir(n = "") {
  const e = new lc(1, 1, tt);
  return (
    (e.format = Do),
    (e.type = Po),
    (e.name = n),
    (e.generateMipmaps = !1),
    e
  );
}
function ki(n = "") {
  const e = new xt(1, 1);
  return (
    (e.format = Xt),
    (e.type = Ae),
    (e.name = n),
    (e.generateMipmaps = !1),
    e
  );
}
const ln = jt(256 * 256),
  su = gt(1 / 16777216),
  _d = zi(`

	const SOBOL_DIRECTIONS_1 = array<u32, 32>(
		0x80000000u, 0xc0000000u, 0xa0000000u, 0xf0000000u,
		0x88000000u, 0xcc000000u, 0xaa000000u, 0xff000000u,
		0x80800000u, 0xc0c00000u, 0xa0a00000u, 0xf0f00000u,
		0x88880000u, 0xcccc0000u, 0xaaaa0000u, 0xffff0000u,
		0x80008000u, 0xc000c000u, 0xa000a000u, 0xf000f000u,
		0x88008800u, 0xcc00cc00u, 0xaa00aa00u, 0xff00ff00u,
		0x80808080u, 0xc0c0c0c0u, 0xa0a0a0a0u, 0xf0f0f0f0u,
		0x88888888u, 0xccccccccu, 0xaaaaaaaau, 0xffffffffu
	);

	const SOBOL_DIRECTIONS_2 = array<u32, 32>(
		0x80000000u, 0xc0000000u, 0x60000000u, 0x90000000u,
		0xe8000000u, 0x5c000000u, 0x8e000000u, 0xc5000000u,
		0x68800000u, 0x9cc00000u, 0xee600000u, 0x55900000u,
		0x80680000u, 0xc09c0000u, 0x60ee0000u, 0x90550000u,
		0xe8808000u, 0x5cc0c000u, 0x8e606000u, 0xc5909000u,
		0x6868e800u, 0x9c9c5c00u, 0xeeee8e00u, 0x5555c500u,
		0x8000e880u, 0xc0005cc0u, 0x60008e60u, 0x9000c590u,
		0xe8006868u, 0x5c009c9cu, 0x8e00eeeeu, 0xc5005555u
	);

	const SOBOL_DIRECTIONS_3 = array<u32, 32>(
		0x80000000u, 0xc0000000u, 0x20000000u, 0x50000000u,
		0xf8000000u, 0x74000000u, 0xa2000000u, 0x93000000u,
		0xd8800000u, 0x25400000u, 0x59e00000u, 0xe6d00000u,
		0x78080000u, 0xb40c0000u, 0x82020000u, 0xc3050000u,
		0x208f8000u, 0x51474000u, 0xfbea2000u, 0x75d93000u,
		0xa0858800u, 0x914e5400u, 0xdbe79e00u, 0x25db6d00u,
		0x58800080u, 0xe54000c0u, 0x79e00020u, 0xb6d00050u,
		0x800800f8u, 0xc00c0074u, 0x200200a2u, 0x50050093u
	);

	const SOBOL_DIRECTIONS_4 = array<u32, 32>(
		0x80000000u, 0x40000000u, 0x20000000u, 0xb0000000u,
		0xf8000000u, 0xdc000000u, 0x7a000000u, 0x9d000000u,
		0x5a800000u, 0x2fc00000u, 0xa1600000u, 0xf0b00000u,
		0xda880000u, 0x6fc40000u, 0x81620000u, 0x40bb0000u,
		0x22878000u, 0xb3c9c000u, 0xfb65a000u, 0xddb2d000u,
		0x78022800u, 0x9c0b3c00u, 0x5a0fb600u, 0x2d0ddb00u,
		0xa2878080u, 0xf3c9c040u, 0xdb65a020u, 0x6db2d0b0u,
		0x800228f8u, 0x400b3cdcu, 0x200fb67au, 0xb00ddb9du
	);

`),
  nu = jt(0).toVar("sobolPixelIndex"),
  ou = jt(0).toVar("sobolPathIndex"),
  ts = jt(0).toVar("sobolBounceIndex"),
  ni = I(`
	fn getMaskedSobol( index: u32, directions: array<u32, 32> ) -> u32 {

		var X = 0u;
		for ( var bit = 0u; bit < 32u; bit ++ ) {

			let mask = ( index >> bit ) & 1u;
			X ^= mask * directions[ bit ];

		}
		return X;

	}
`),
  $d = (n = 1) => {
    if (n <= 0) return;
    const e = n > 1 ? `vec${n}u` : "u32",
      t = I(`
		fn sobolReverseBits_${e}( in: ${e} ) -> ${e} {

			var x = in;
			x = ( ( ( x & ${e}( 0xaaaaaaaau ) ) >> ${e}( 1 ) ) | ( ( x & ${e}( 0x55555555u ) ) << ${e}( 1 ) ) );
			x = ( ( ( x & ${e}( 0xccccccccu ) ) >> ${e}( 2 ) ) | ( ( x & ${e}( 0x33333333u ) ) << ${e}( 2 ) ) );
			x = ( ( ( x & ${e}( 0xf0f0f0f0u ) ) >> ${e}( 4 ) ) | ( ( x & ${e}( 0x0f0f0f0fu ) ) << ${e}( 4 ) ) );
			x = ( ( ( x & ${e}( 0xff00ff00u ) ) >> ${e}( 8 ) ) | ( ( x & ${e}( 0x00ff00ffu ) ) << ${e}( 8 ) ) );
			return ( ( x >> ${e}( 16 ) ) | ( x << ${e}( 16 ) ) );

		}
	`),
      r = I(`
		fn sobolHashCombine_${e}( seed: u32, v: ${e} ) -> ${e} {

			return ${e}( seed ) ^ ( v + ${e}( ( seed << 6 ) + ( seed >> 2 ) ) );

		}
	`),
      i = I(`
		fn sobolLaineKarrasPermutation_${e}( in: ${e}, seed: ${e} ) -> ${e} {

			var x = in;
			x += seed;
			x ^= x * 0x6c50b47cu;
			x ^= x * 0xb82f1e52u;
			x ^= x * 0xc7afe638u;
			x ^= x * 0x8d22f6e6u;
			return x;

		}
	`),
      s = _`
		fn nestedUniformScrambleBase2_${e}( x: ${e}, seed: ${e} ) -> ${e} {

			var res = ${i}( x, seed );
			res = ${t}( res );
			return res;

		}
	`;
    return { reverseBits: t, hashCombine: r, lkPermutation: i, scramble: s };
  },
  He = Array.from({ length: 5 }, (n, e) => $d(e)),
  Td = _`
  	${[_d]}
	fn generateSobolPoint( id: u32 ) -> vec4f {

		var index = id;
		if ( index >= ${ln} ) {

			index = index % ${ln};
			// return vec4( 0.0 );

		}

		// NOTE: this sobol "direction" is also available but we can't write out 5 components
		// uint x = index & 0x00ffffffu;
		let x = ${He[1].reverseBits}( ${ni}( index, SOBOL_DIRECTIONS_1 ) ) & 0x00ffffffu;
		let y = ${He[1].reverseBits}( ${ni}( index, SOBOL_DIRECTIONS_2 ) ) & 0x00ffffffu;
		let z = ${He[1].reverseBits}( ${ni}( index, SOBOL_DIRECTIONS_3 ) ) & 0x00ffffffu;
		let w = ${He[1].reverseBits}( ${ni}( index, SOBOL_DIRECTIONS_4 ) ) & 0x00ffffffu;

		return vec4( f32( x ), f32( y ), f32( z ), f32( w ) ) * ${su};

	}
`,
  cn = I(`
	fn sobolHash( in: u32 ) -> u32 {

		var x = in;
		// finalizer from murmurhash3
		x ^= x >> 16;
		x *= 0x85ebca6bu;
		x ^= x >> 13;
		x *= 0xc2b2ae35u;
		x ^= x >> 16;
		return x;

	}
`),
  Sd = _`
	fn sobolGetSeed( effect: u32 ) -> u32 {

		return ${cn}(
			${He[1].hashCombine}(
				${He[1].hashCombine}(
					${cn}( ${ts} ),
					${nu}
				),
				effect
			)
		);

	}
`,
  Xi = (n = 1, e = Td) => {
    if (n <= 0) return;
    const t = n > 1 ? `vec${n}u` : "u32",
      r = n > 1 ? `vec${n}f` : "f32";
    let i = ".r",
      s = "1u";
    return (
      n === 2
        ? ((i = ".rg"), (s = "vec2( 1u, 2u )"))
        : n === 3
          ? ((i = ".rgb"), (s = "vec3( 1u, 2u, 3u )"))
          : n === 4 && ((i = ""), (s = "vec4( 1u, 2u, 3u, 4u )")),
      _`
		fn sobol${n}( effect: u32 ) -> ${r} {

			let seed = ${Sd}( effect );
			let index = ${ou};

			let shuffle_seed = ${He[1].hashCombine}( seed, 0u );
			let shuffled_index = ${He[1].scramble}( ${He[1].reverseBits}( index ), shuffle_seed );
			let sobol_pt = ${e}( shuffled_index )${i};
			var result = ${t}( sobol_pt * 16777216.0 );

			let seed2 = ${He[n].hashCombine}( seed, ${s} );
			result = ${He[n].scramble}( result, seed2 );

			return ${su} * ${r}( result >> ${t}( 8 ) );

		}
	`
    );
  },
  uu = Xi(1),
  lu = Xi(2),
  cu = Xi(3),
  du = Xi(4),
  hu = _`
	fn sobolInit( pixel: vec2u, pathIndex: u32, bounceIndex: u32 ) -> void {

		${nu} = ( pixel.x << 16 ) | pixel.y;
		${ou} = pathIndex;
		${ts} = bounceIndex;

	}
`,
  pu = _`
	fn sobolNextBounce() -> void {

		${ts}++;

	}
`,
  Id = Object.freeze(
    Object.defineProperty(
      {
        __proto__: null,
        rand1: uu,
        rand2: lu,
        rand3: cu,
        rand4: du,
        rngInit: hu,
        rngNextBounce: pu,
      },
      Symbol.toStringTag,
      { value: "Module" },
    ),
  ),
  fu = 0,
  mu = 1,
  Cd = 2,
  gu = 3,
  kd = 4,
  xu = 5,
  vu = 6,
  yu = 7,
  bu = 8,
  wu = 9,
  _u = 50,
  Ht = _e("random.rngInit", hu),
  _i = _e("random.rngNextBounce", pu),
  Wt = _e("random.rand1", uu),
  Je = _e("random.rand2", lu),
  rs = _e("random.rand3", cu);
_e("random.rand4", du);
const Bd = I(`

	fn inverse(m: mat3x3f) -> mat3x3f {
		var adj: mat3x3f;
		adj[0][0] =   (m[1][1] * m[2][2] - m[2][1] * m[1][2]);
		adj[1][0] = - (m[1][0] * m[2][2] - m[2][0] * m[1][2]);
		adj[2][0] =   (m[1][0] * m[2][1] - m[2][0] * m[1][1]);
		adj[0][1] = - (m[0][1] * m[2][2] - m[2][1] * m[0][2]);
		adj[1][1] =   (m[0][0] * m[2][2] - m[2][0] * m[0][2]);
		adj[2][1] = - (m[0][0] * m[2][1] - m[2][0] * m[0][1]);
		adj[0][2] =   (m[0][1] * m[1][2] - m[1][1] * m[0][2]);
		adj[1][2] = - (m[0][0] * m[1][2] - m[1][0] * m[0][2]);
		adj[2][2] =   (m[0][0] * m[1][1] - m[1][0] * m[0][1]);

		let det = ( m[0][0] * (m[1][1] * m[2][2] - m[1][2] * m[2][1])
			- m[0][1] * (m[1][0] * m[2][2] - m[1][2] * m[2][0])
			+ m[0][2] * (m[1][0] * m[2][1] - m[1][1] * m[2][0]));

		return adj * ( 1.0 / det );
	}

`),
  Md = I(`

	fn getBasisFromNormal( normal: vec3f ) -> mat3x3f {

		var other: vec3f;
		if ( abs( normal.x ) > 0.5 ) {

			other = vec3f( 0.0, 1.0, 0.0 );

		} else {

			other = vec3f( 1.0, 0.0, 0.0 );

		}

		let ortho = normalize( cross( normal, other ) );
		let ortho2 = normalize( cross( normal, ortho ) );
		return mat3x3f( ortho2, ortho, normal );

	}

`),
  rt = I(`

	fn iorToF0( ior: f32 ) -> f32 {
		return pow( ( 1 - ior ) / ( 1 + ior ), 2 );
	}

`),
  Dd = I(`

	fn iorToF0General( transmittedIor: f32, incidentIor: f32 ) -> f32 {

		return pow( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ), 2 );

	}

`),
  Pd = I(`

	fn iorToF0GeneralVec( transmittedIor: vec3f, incidentIor: vec3f ) -> vec3f {

		let v = ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor );
		return v * v;

	}

`),
  Rd = I(`

	fn fresnel0ToIor( f0: vec3f ) -> vec3f {

		let sqrtF0 = sqrt( f0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );

	}

`),
  Yt = I(`

	fn schlickFresnel( cosine: f32, f0: f32 ) -> f32 {

		return f0 + ( 1.0 - f0 ) * pow( 1.0 - cosine, 5.0 );

	}

`),
  Yi = I(`

	fn schlickFresnelVec( cosine: f32, f0: vec3f, f90: vec3f ) -> vec3f {

		return f0 + ( f90 - f0 ) * pow( 1.0 - cosine, 5.0 );

	}

`),
  is = I(`

	fn totalInternalReflection( cosTheta: f32, eta: f32 ) -> bool {

		let sinTheta = sqrt( 1.0 - cosTheta * cosTheta );
		return eta * sinTheta > 1.0;

	}

`),
  Ad = I(`

	fn totalInternalReflectionVec( cosTheta: f32, eta: vec3f ) -> vec3<bool> {

		let sinTheta = sqrt( 1.0 - cosTheta * cosTheta );
		return eta * sinTheta > vec3f( 1.0 );

	}

`);
I(
  `

	fn evaluateFresnel( cosine: f32, eta: f32, f0: vec3f, f90: vec3f ) -> vec3f {

		if ( totalInternalReflection( cosine, eta ) ) {

			return f90;

		}

		return f0 + ( f90 - f0 ) * pow( 1.0 - cosine, 5.0 );
	}

`,
  [is],
);
const Yr = I(`

	fn dielectricFresnel( cosThetaI: f32, eta: f32 ) -> f32 {

		// https://schuttejoe.github.io/post/disneybsdf/
		let ni = eta;
		let nt = 1.0;

		// Check for total internal reflection
		let sinThetaISq = 1.0 - cosThetaI * cosThetaI;
		let sinThetaTSq = eta * eta * sinThetaISq;
		if ( sinThetaTSq >= 1.0 ) {

			return 1.0;

		}

		let sinThetaT = sqrt( sinThetaTSq );
		let cosThetaT = sqrt( max( 0.0, 1.0 - sinThetaT * sinThetaT ) );
		let rParallel = ( ( nt * cosThetaI ) - ( ni * cosThetaT ) ) / ( ( nt * cosThetaI ) + ( ni * cosThetaT ) );
		let rPerpendicular = ( ( ni * cosThetaI ) - ( nt * cosThetaT ) ) / ( ( ni * cosThetaI ) + ( nt * cosThetaT ) );
		return ( rParallel * rParallel + rPerpendicular * rPerpendicular ) / 2.0;

	}

`),
  Nd = I(
    `

	fn disneyFresnel( wo: vec3f, wi: vec3f, wh: vec3f, f0: f32, eta: f32, metalness: f32 ) -> f32 {

		let dotHV = dot( wo, wh );
		if ( totalInternalReflection( dotHV, eta ) ) {

			return 1.0;

		}

		let dotHL = dot( wi, wh );
		let dielectricF = dielectricFresnel( abs( dotHV ), eta );
		let metallicF = schlickFresnel( dotHL, f0 );

		return mix( dielectricF, metallicF, metalness );

	}

`,
    [is, Yr, Yt],
  ),
  as = I(
    `

	fn isTerminatingScatter( scatterRec: ScatterRecord ) -> bool {

		return scatterRec.pdf <= 0;

	}

`,
    [Et],
  ),
  ve = I(`

	fn clampPathContribution( contribution: vec3f, pathDepth: u32, clampDirect: f32, clampIndirect: f32 ) -> vec3f {

		let limit = select( clampIndirect, clampDirect, pathDepth <= 1u ) * 3.0;
		if ( limit <= 0.0 ) {

			return contribution;

		}

		let strength = dot( abs( contribution ), vec3f( 1.0 ) );
		if ( strength > limit ) {

			return contribution * ( limit / strength );

		}

		return contribution;

	}

`),
  dn = I(`

	fn applyWrap( v: f32, wrapMode: i32 ) -> f32 {

		var res = v;
		if ( wrapMode == 1 ) {

			// ClampToEdge
			res = clamp( res, 0.0, 1.0 );

		} else if ( wrapMode == 2 ) {

			// MirroredRepeat
			res = 1.0 - abs( 2.0 * fract( res * 0.5 ) - 1.0 );

		} else {

			// Repeat
			res = fract( res );

		}

		return res;

	}

`),
  zt = I(`

	fn offsetRayOrigin( point: vec3f, direction: vec3f, geometricNormal: vec3f ) -> vec3f {

		let normal = normalize( select( -geometricNormal, geometricNormal, dot( direction, geometricNormal ) >= 0.0 ) );
		let intScale = 256.0;
		let integerOffset = vec3i( intScale * normal );
		let pointBits = bitcast<vec3i>( point );
		let signedOffset = select( integerOffset, -integerOffset, point < vec3f( 0.0 ) );
		let offsetPoint = bitcast<vec3f>( pointBits + signedOffset );
		let origin = 1.0 / 32.0;
		let floatScale = 1.0 / 65536.0;
		return select( offsetPoint, point + floatScale * normal, abs( point ) < vec3f( origin ) );

	}

`),
  oi = I(`

	fn wrapTexelIndex( i: i32, size: i32, wrapMode: i32 ) -> i32 {

		if ( wrapMode == 0 ) {

			// Repeat wraps to the opposite edge
			return ( ( i % size ) + size ) % size;

		}

		// ClampToEdge and MirroredRepeat both fold back onto the edge texel
		return clamp( i, 0, size - 1 );

	}

`),
  $u = (n, e, t = "sampleTexel") => _`

	fn ${t}( uv: vec2f, packed: i32, lod: f32 ) -> vec4f {

		let texIndex = packed & 0x7FFFFF;
		let wrapS    = ( packed >> 26 ) & 0x3;
		let wrapT    = ( packed >> 28 ) & 0x3;
		let nearest  = ( packed >> 30 ) & 0x1;

		// look up the texture's rect and page within the atlas. three wraps a
		// uniformArray in a struct ( textureInfoStruct ) with a "value" array member.
		let info   = ${n}[ u32( texIndex ) ];
		let offset = vec2f( vec2u( info.x & 0xFFFFu, info.x >> 16u ) );
		let size   = vec2f( vec2u( info.y & 0xFFFFu, info.y >> 16u ) );
		let page   = i32( info.z & 0xFFFFu );

		// wrap is applied on the logical uv first, then remapped into the tile
		let wrappedUv = vec2f(
			${dn}( uv.x, wrapS ),
			${dn}( uv.y, wrapT ),
		);

		if ( nearest == 1 ) {

			let tileTexel = clamp( vec2i( wrappedUv * size ), vec2i( 0 ), vec2i( size ) - vec2i( 1 ) );
			return textureLoad( ${e}, vec2i( offset ) + tileTexel, page, 0 );

		} else {

			// The tile's neighbors in the atlas are unrelated textures, so hardware
			// filtering cannot supply the taps that fall outside it. Filter here instead
			// and resolve each tap through the wrap mode.
			let texelPos = wrappedUv * size - vec2f( 0.5 );
			let basePos = floor( texelPos );
			let base = vec2i( basePos );
			let f = texelPos - basePos;

			let intSize = vec2i( size );
			let x0 = ${oi}( base.x,     intSize.x, wrapS );
			let x1 = ${oi}( base.x + 1, intSize.x, wrapS );
			let y0 = ${oi}( base.y,     intSize.y, wrapT );
			let y1 = ${oi}( base.y + 1, intSize.y, wrapT );

			let tile = vec2i( offset );
			let c00 = textureLoad( ${e}, tile + vec2i( x0, y0 ), page, 0 );
			let c10 = textureLoad( ${e}, tile + vec2i( x1, y0 ), page, 0 );
			let c01 = textureLoad( ${e}, tile + vec2i( x0, y1 ), page, 0 );
			let c11 = textureLoad( ${e}, tile + vec2i( x1, y1 ), page, 0 );

			return mix(
				mix( c00, c10, f.x ),
				mix( c01, c11, f.x ),
				f.y,
			);

		}

	}
`,
  Fd = I(
    `

	fn sampleSphere( uv: vec2f ) -> vec3f {

		let u = ( uv.x - 0.5 ) * 2.0;
		let t = uv.y * PI * 2.0;
		let f = sqrt( 1.0 - u * u );

		return vec3f( f * cos( t ), f * sin( t ), u );

	}

`,
    [ee],
  ),
  Ed = I(
    `

	fn diffuseDirection( wo: vec3f, uv: vec2f ) -> vec3f {

		var lightDirection = sampleSphere( uv );
		lightDirection.z += 1.0;
		lightDirection = normalize( lightDirection );

		return lightDirection;

	}

`,
    [Fd],
  ),
  hn = I(
    `

	fn getLobeWeights( wo: vec3f, wi: vec3f, woClearcoat: vec3f, wh: vec3f, clearcoatIor: f32, surf: SurfaceRecord ) -> LobeWeights {

		var weights: LobeWeights;
		var remaining = 1.0;

		let clearcoatF0 = iorToF0( clearcoatIor );
		let clearcoatFresnel = schlickFresnel( saturate( woClearcoat.z ), clearcoatF0 );
		weights.clearcoat = surf.clearcoat * clearcoatFresnel;
		remaining -= weights.clearcoat;

		// this specular lobe only handles the opaque portion of the specular
		let fEstimate = disneyFresnel( wo, wi, wh, surf.f0, surf.eta, surf.metalness );
		weights.specular = remaining * ( surf.metalness + ( 1.0 - surf.metalness ) * ( 1.0 - surf.transmission ) * fEstimate );
		remaining -= weights.specular;

		// the transmission lobe covers both the reflected and refracted halves of the transmissive portion
		weights.transmission = remaining * surf.transmission;
		remaining -= weights.transmission;

		weights.diffuse = remaining;

		return weights;

	}

`,
    [Nd, Yt, rt, yd, ee],
  ),
  Bi = I(`

	fn equirectDirectionToUv(direction: vec3f) -> vec2f {

		// from Spherical.setFromCartesianCoords
		var uv = vec2f( atan2( direction.z, direction.x ), acos( direction.y ) );
		uv /= vec2f( 2.0 * PI, PI );

		// apply adjustments to get values in range [0, 1] and y right side up
		uv.x += 0.5;
		uv.y = 1.0 - uv.y;
		return uv;

	}

`),
  Ld = I(
    `

	fn sampleHemisphere( n: vec3f, uv: vec2f ) -> vec3f {

		// https://www.rorydriscoll.com/2009/01/07/better-sampling/
		// https://graphics.pixar.com/library/OrthonormalB/paper.pdf
		let sign = select( sign( n.z ), 1.0, n.z == 0.0 );
		let a = - 1.0 / ( sign + n.z );
		let b = n.x * n.y * a;
		let b1 = vec3( 1.0 + sign * n.x * n.x * a, sign * b, - sign * n.x );
		let b2 = vec3( b, sign + n.y * n.y * a, - n.y );

		let r = sqrt( uv.x );
		let theta = 2.0 * PI * uv.y;
		let x = r * cos( theta );
		let y = r * sin( theta );
		return x * b1 + y * b2 + sqrt( 1.0 - uv.x ) * n;

	}

`,
    [ee],
  ),
  zd = 0.001,
  Tu = I(
    `

	fn sampleHenyeyGreenstein( d: vec3f, g: f32, uv: vec2f ) -> vec3f {

		var cosTheta = 1.0 - 2.0 * uv.x;
		if ( abs( g ) > ${zd} ) {

			let sqrTerm = ( 1.0 - g * g ) / ( 1.0 - g + 2.0 * g * uv.x );
			cosTheta = clamp( ( 1.0 + g * g - sqrTerm * sqrTerm ) / ( 2.0 * g ), - 1.0, 1.0 );

		}

		// orthonormal basis around "d", from https://graphics.pixar.com/library/OrthonormalB/paper.pdf
		let sign = select( sign( d.z ), 1.0, d.z == 0.0 );
		let a = - 1.0 / ( sign + d.z );
		let b = d.x * d.y * a;
		let b1 = vec3( 1.0 + sign * d.x * d.x * a, sign * b, - sign * d.x );
		let b2 = vec3( b, sign + d.y * d.y * a, - d.y );

		let sinTheta = sqrt( max( 0.0, 1.0 - cosTheta * cosTheta ) );
		let phi = 2.0 * PI * uv.y;
		return normalize( sinTheta * cos( phi ) * b1 + sinTheta * sin( phi ) * b2 + cosTheta * d );

	}

`,
    [ee],
  ),
  _t = I(`

	fn misHeuristic( a: f32, b: f32 ) -> f32 {

		// computed as a ratio so squaring large pdfs can't overflow to Inf / Inf
		if ( a >= b ) {

			let r = b / a;
			return 1.0 / ( 1.0 + r * r );

		}

		let r = a / b;
		return r * r / ( 1.0 + r * r );

	}

`),
  Od = I(`

	fn luminance( color: vec3f ) -> f32 {

		return dot( color, vec3f( 0.2126, 0.7152, 0.0722 ) );

	}

`),
  Wd = I(
    `

	fn equirectUvToDirection( uvIn: vec2f ) -> vec3f {

		// undo the adjustments applied in equirectDirectionToUv
		var uv = uvIn;
		uv.x -= 0.5;
		uv.y = 1.0 - uv.y;

		let theta = uv.x * 2.0 * PI;
		let phi = uv.y * PI;
		let sinPhi = sin( phi );

		return vec3f( sinPhi * cos( theta ), cos( phi ), sinPhi * sin( theta ) );

	}

`,
    [ee],
  );
I(
  `

	fn equirectDirectionPdf( direction: vec3f ) -> f32 {

		let uv = equirectDirectionToUv( direction );
		let theta = uv.y * PI;
		let sinTheta = sin( theta );
		if ( sinTheta == 0.0 ) {

			return 0.0;

		}

		return 1.0 / ( 2.0 * PI * PI * sinTheta );

	}

`,
  [ee, Bi],
);
const Su = I(`

	fn weightedAlphaBlend( prevColor: vec4f, newColor: vec4f, weight: f32 ) -> vec4f {

		let invWeight = 1.0 - weight;
		let totalAlpha = prevColor.a * invWeight + newColor.a * weight;
		var blendedColor = vec4f( 0 );
		if ( totalAlpha != 0.0 ) {

			let prevContrib = prevColor.rgb * invWeight * prevColor.a / totalAlpha;
			let resContrib = newColor.rgb * weight * newColor.a / totalAlpha;
			blendedColor = vec4f( prevContrib + resContrib, totalAlpha );

		}

		return blendedColor;

	}

`),
  ss = 0,
  ns = 1,
  pn = 2,
  fn = 3,
  mn = 4,
  os = 5,
  Vt = 1e30,
  Iu = 1e-5,
  Cu = I(`

	fn isMISWeightLight( lightType: i32 ) -> bool {

		return lightType == ${os} || lightType == ${ns} || lightType == ${ss};

	}

`),
  gn = I(`

	fn getSpotAttenuation( coneCosine: f32, penumbraCosine: f32, angleCosine: f32 ) -> f32 {

		return smoothstep( coneCosine, penumbraCosine, angleCosine );

	}

`),
  Na = I(
    `

	fn getDistanceAttenuation( lightDistance: f32, cutoffDistance: f32, decayExponent: f32 ) -> f32 {

		// based upon Frostbite 3 Moving to Physically-based Rendering
		// https://seblagarde.files.wordpress.com/2015/07/course_notes_moving_frostbite_to_pbr_v32.pdf
		var distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), EPSILON );
		if ( cutoffDistance > 0.0 ) {

			let window = clamp( 1.0 - pow( lightDistance / cutoffDistance, 4.0 ), 0.0, 1.0 );
			distanceFalloff *= window * window;

		}

		return distanceFalloff;

	}

`,
    [ee],
  ),
  Ud = I(
    `

	fn intersectsRectangle( center: vec3f, normal: vec3f, u: vec3f, v: vec3f, rayOrigin: vec3f, rayDirection: vec3f ) -> f32 {

		let t = dot( center - rayOrigin, normal ) / dot( rayDirection, normal );
		if ( t > EPSILON ) {

			let p = rayOrigin + rayDirection * t;
			let vi = p - center;

			let a1 = dot( u, vi );
			if ( abs( a1 ) <= 0.5 ) {

				let a2 = dot( v, vi );
				if ( abs( a2 ) <= 0.5 ) {

					return t;

				}

			}

		}

		return - 1.0;

	}

`,
    [ee],
  ),
  Hd = I(
    `

	fn intersectsCircle( position: vec3f, normal: vec3f, u: vec3f, v: vec3f, rayOrigin: vec3f, rayDirection: vec3f ) -> f32 {

		let t = dot( position - rayOrigin, normal ) / dot( rayDirection, normal );
		if ( t > EPSILON ) {

			let hit = rayOrigin + rayDirection * t;
			let vi = hit - position;

			let a1 = dot( u, vi );
			let a2 = dot( v, vi );
			if ( length( vec2f( a1, a2 ) ) <= 0.5 ) {

				return t;

			}

		}

		return - 1.0;

	}

`,
    [ee],
  ),
  Vd = I(
    `

	fn randomAreaLightSample( light: Light, rayOrigin: vec3f, ruv: vec2f ) -> LightRecord {

		var randomPos = vec3f( 0.0 );
		if ( light.lightType == ${ss} ) {

			randomPos = light.position + light.u * ( ruv.x - 0.5 ) + light.v * ( ruv.y - 0.5 );

		} else if ( light.lightType == ${ns} ) {

			let r = 0.5 * sqrt( ruv.x );
			let theta = ruv.y * 2.0 * PI;
			randomPos = light.position + light.u * ( r * cos( theta ) ) + light.v * ( r * sin( theta ) );

		}

		let toLight = randomPos - rayOrigin;
		let lightDistSq = dot( toLight, toLight );
		let dist = sqrt( lightDistSq );
		let direction = toLight / dist;
		let lightNormal = normalize( cross( light.u, light.v ) );

		var lightRec: LightRecord;
		lightRec.lightType = light.lightType;
		lightRec.emission = light.color * light.intensity;
		lightRec.dist = dist;
		lightRec.direction = direction;

		// points behind or edge-on to the light receive no contribution
		let cosTheta = dot( direction, lightNormal );
		if ( cosTheta <= 0.0 ) {

			lightRec.pdf = 0.0;

		} else {

			lightRec.pdf = lightDistSq / ( light.area * cosTheta );

		}

		return lightRec;

	}

`,
    [Lt, ft, ee],
  ),
  Gd = I(
    `

	fn randomSpotLightSample( light: Light, rayOrigin: vec3f, ruv: vec2f ) -> LightRecord {

		let radius = light.radius * sqrt( ruv.x );
		let theta = ruv.y * 2.0 * PI;
		let x = radius * cos( theta );
		let y = radius * sin( theta );

		let u = light.u;
		let v = light.v;
		let normal = normalize( cross( u, v ) );

		let angle = acos( light.coneCos );
		let angleTan = tan( angle );
		let startDistance = light.radius / max( angleTan, EPSILON );

		let randomPos = light.position - normal * startDistance + u * x + v * y;
		let toLight = randomPos - rayOrigin;
		let lightDistSq = dot( toLight, toLight );
		let dist = sqrt( lightDistSq );

		let direction = toLight / max( dist, EPSILON );
		let distanceAttenuation = getDistanceAttenuation( dist, light.distance, light.decay );

		var lightRec: LightRecord;
		lightRec.lightType = light.lightType;
		lightRec.dist = dist;
		lightRec.direction = direction;
		lightRec.emission = light.color * light.intensity * distanceAttenuation;
		lightRec.pdf = 1.0;

		return lightRec;

	}

`,
    [Lt, ft, ee, Na],
  ),
  qd = I(
    `

	fn getSpotLightNearest( light: Light, position: vec3f ) -> vec2f {

		let normal = normalize( cross( light.u, light.v ) );
		let startDistance = light.radius / max( tan( acos( light.coneCos ) ), EPSILON );
		let discCenter = light.position - normal * startDistance;

		let toPosition = position - discCenter;
		let along = dot( toPosition, - normal );
		let across = max( length( toPosition + normal * along ) - light.radius, 0.0 );
		let dist = length( vec2f( along, across ) );
		return vec2f( along / max( dist, EPSILON ), dist );

	}

`,
    [Lt, ee],
  ),
  jd = 1e-6,
  ku = 1e-6,
  xn = 0.999,
  kt = new Q(
    {
      inside: "bool",
      object: "uint",
      extinction: "vec3f",
      albedo: "vec3f",
      anisotropy: "float",
    },
    "Medium",
  ),
  ar = new Q(
    {
      extinction: "vec3f",
      object: "uint",
      albedo: "vec3f",
      anisotropy: "float",
      inside: "uint",
    },
    "MediumState",
  ),
  Xd = _`

	fn storeMedium( medium: ${kt} ) -> ${ar} {

		var state: ${ar};
		state.extinction = medium.extinction;
		state.object = medium.object;
		state.albedo = medium.albedo;
		state.anisotropy = medium.anisotropy;
		state.inside = select( 0u, 1u, medium.inside );
		return state;

	}

`,
  Bu = _`

	fn loadMedium( state: ${ar} ) -> ${kt} {

		var medium: ${kt};
		medium.inside = state.inside != 0u;
		medium.object = state.object;
		medium.extinction = state.extinction;
		medium.albedo = state.albedo;
		medium.anisotropy = state.anisotropy;
		return medium;

	}

`,
  Yd = _`

	fn singleScatterAlbedo( multiscatterAlbedo: vec3f, anisotropy: f32 ) -> vec3f {

		let a = multiscatterAlbedo;
		let s = clamp( 4.09712 + 4.20863 * a - sqrt( 9.59217 + 41.6808 * a + 17.7126 * a * a ), vec3f( 0.0 ), vec3f( 1.0 ) );
		let s2 = select( s * s, vec3f( 1.0 ), a <= vec3f( 0.0 ) );
		return ( 1.0 - s2 ) / ( 1.0 - anisotropy * s2 );

	}

`,
  Mu = _`

	fn enterMedium( material: ${ru}, object: u32 ) -> ${kt} {

		let anisotropy = clamp( material.scatterAnisotropy, - ${xn}, ${xn} );

		var medium: ${kt};
		medium.extinction = - log( max( material.attenuationColor, vec3f( ${jd} ) ) ) / material.attenuationDistance;
		medium.albedo = ${Yd}( material.multiscatterColor * material.scatterStrength, anisotropy );
		medium.inside = any( medium.albedo > vec3f( 0.0 ) ) && any( medium.extinction > vec3f( 0.0 ) );
		medium.object = object;
		medium.anisotropy = anisotropy;
		return medium;

	}

`,
  Du = _`

	fn mediumChannelPdf( throughput: vec3f, albedo: vec3f ) -> vec3f {

		let weights = abs( throughput * albedo );
		let weightSum = weights.r + weights.g + weights.b;
		if ( weightSum > 0.0 ) {

			return weights / weightSum;

		}

		return vec3f( 1.0 / 3.0 );

	}

`,
  Pu = _`

	fn sampleMediumDistance( medium: ${kt}, channelPdf: vec3f, u: vec2f ) -> f32 {

		var channel = 2u;
		if ( u.x < channelPdf.r ) {

			channel = 0u;

		} else if ( u.x < channelPdf.r + channelPdf.g ) {

			channel = 1u;

		}

		// a channel with no extinction never scatters, and WGSL doesn't guarantee an infinite quotient
		let extinction = medium.extinction[ channel ];
		if ( extinction <= 0.0 ) {

			return ${Vt};

		}

		return - log( 1.0 - u.y ) / extinction;

	}

`,
  Ru = _`

	fn mediumDistancePdf( medium: ${kt}, dist: f32, scattered: bool ) -> vec3f {

		let transmittance = exp( - medium.extinction * dist );
		return select( transmittance, medium.extinction * transmittance, scattered );

	}

`,
  Ir = I(
    `

	fn ggxDirection( incidentDir: vec3f, alpha: vec2f, uv: vec2f ) -> vec3f {

		// Implementation from reference [1]
		// stretch view
		let V = normalize( vec3f( alpha * incidentDir.xy, incidentDir.z ) );

		// orthonormal basis
		var T1: vec3f;
		if ( V.z < 0.9999 ) {

			T1 = normalize( cross( V, vec3( 0.0, 0.0, 1.0 ) ) );

		} else {

			T1 = vec3( 1.0, 0.0, 0.0 );

		}

		let T2 = cross( T1, V );

		// sample point with polar coordinates (r, phi)
		let a = 1.0 / ( 1.0 + V.z );
		let r = sqrt( uv.x );
		var phi: f32;
		if ( uv.y < a ) {

			phi = uv.y / a * PI;

		} else {

			phi = PI + ( uv.y - a ) / ( 1.0 - a ) * PI;

		}

		let P1 = r * cos( phi );
		var P2 = r * sin( phi );
		if ( uv.y >= a ) {

			P2 *= V.z;

		}

		// compute normal
		var N = P1 * T1 + P2 * T2 + V * sqrt( max( 0.0, 1.0 - P1 * P1 - P2 * P2 ) );

		// unstretch
		N = normalize( vec3( alpha * N.xy, max( 0.0, N.z ) ) );

		return N;

	}

`,
    [ee],
  ),
  Kd = I(
    `

	fn ggxLambda( V: vec3f, alpha: vec2f ) -> f32 {

		let alphaT = alpha.x;
		let alphaB = alpha.y;

		// abs v.z to support transmitted rays
		let NdotV = max( abs( V.z ), MIN_INCIDENT_COS );
		let cos2 = NdotV * NdotV;
		let t = ( alphaT * alphaT * V.x * V.x + alphaB * alphaB * V.y * V.y ) / cos2;
		let numerator = - 1.0 + sqrt( 1.0 + t );
		return numerator / 2.0;

	}

`,
    [ee],
  ),
  us = I(
    `

	fn ggxShadowMaskG1( V: vec3f, alpha: vec2f ) -> f32 {

		// TODO: this could be collapsed to a simpler form as an optimization
		return 1.0 / ( 1.0 + ggxLambda( V, alpha ) );

	}

`,
    [Kd],
  ),
  Qd = I(
    `

	fn ggxSmithVisibility( V: vec3f, L: vec3f, alpha: vec2f ) -> f32 {

		let alphaT = alpha.x;
		let alphaB = alpha.y;

		let NdotV = max( V.z, MIN_INCIDENT_COS );
		let NdotL = max( L.z, MIN_INCIDENT_COS );

		let TdotV = V.x;
		let TdotL = L.x;

		let BdotV = V.y;
		let BdotL = L.y;

		let GGXV = NdotL * length( vec3f( alphaT * TdotV, alphaB * BdotV, NdotV ) );
		let GGXL = NdotV * length( vec3f( alphaT * TdotL, alphaB * BdotL, NdotL ) );

		return 0.5 / ( GGXV + GGXL );

	}

`,
    [ee],
  ),
  Ki = I(
    `

	fn ggxDistribution( H: vec3f, alpha: vec2f ) -> f32 {

		let alphaT = alpha.x;
		let alphaB = alpha.y;

		let NdotH = H.z;
		let TdotH = H.x;
		let BdotH = H.y;

		let a2 = alphaT * alphaB;
		let v = vec3f( alphaB * TdotH, alphaT * BdotH, a2 * NdotH );
		let v2 = dot( v, v );
		let w2 = a2 / v2;

		return a2 * w2 * w2 / PI;

	}

`,
    [ee],
  ),
  Cr = I(
    `

	fn ggxReflectionAdjustedPDF( V: vec3f, H: vec3f, alpha: vec2f ) -> f32 {

		let NdotV = max( V.z, MIN_INCIDENT_COS );
		let D = ggxDistribution( H, alpha );
		let G1 = ggxShadowMaskG1( V, alpha );

		return D * G1 / ( 4 * NdotV );

	}
`,
    [Ki, us],
  ),
  Au = I(
    `

	fn ggxRefractionAdjustedPDF( V: vec3f, L: vec3f, H: vec3f, alpha: vec2f, eta: f32 ) -> f32 {

		let NdotV = max( V.z, MIN_INCIDENT_COS );
		let HdotV = dot( V, H );
		let HdotL = dot( L, H );
		let D = ggxDistribution( H, alpha );
		let G1 = ggxShadowMaskG1( V, alpha );

		let denom = eta * HdotV + HdotL;
		return D * G1 * abs( HdotV ) * abs( HdotL ) / ( NdotV * denom * denom );

	}
`,
    [Ki, us],
  ),
  Zd = _`

	fn ensureValidReflectionNormal( n: vec3f, ng: vec3f, i: vec3f ) -> vec3f {

		// reflected ray
		let R = 2.0 * dot( n, i ) * n - i;

		let Iz = dot( i, ng );

		// reflection rays may always be at least as shallow as the incoming ray
		let threshold = min( 0.9 * Iz, 0.01 );
		if ( dot( ng, R ) >= threshold ) {

			return n;

		}

		// Form coordinate system with Ng as the Z axis and N inside the X-Z-plane.
   		// The X axis is found by normalizing the component of N that's orthogonal to Ng.
   		// The Y axis isn't actually needed.
		let orthoN = n - dot( n, ng ) * ng;
		let orthoLen = length( orthoN );
		let X = select( n, orthoN / orthoLen, orthoLen != 0.0 );

		// Calculate N.z and N.x in the local coordinate system.
		//
		// The goal of this computation is to find a N' that is rotated towards Ng just enough
   		// to lift R' above the threshold (here called t), therefore dot(R', Ng) = t.
		//
		// See the Blender implementation for a full description of the solution.
		let Ix = dot( i, X );

		let a = Ix * Ix + Iz * Iz;
		let b = 2.0 * ( a + Iz * threshold );
		let c = ( threshold + Iz ) * ( threshold + Iz );

		// only one root is valid; the sign of Ix selects it
		var Nz2: f32;
		if ( Ix < 0.0 ) {

			Nz2 = 0.25 * ( b + sqrt( max( b * b - 4.0 * a * c, 0.0 ) ) ) / a;

		} else {

			Nz2 = 0.25 * ( b - sqrt( max( b * b - 4.0 * a * c, 0.0 ) ) ) / a;

		}

		let Nx = sqrt( max( 1.0 - Nz2, 0.0 ) );
		let Nz = sqrt( max( Nz2, 0.0 ) );

		return Nx * X + Nz * ng;

	}

`,
  Jd = _`

	fn ensureValidViewNormal( n: vec3f, ng: vec3f, view: vec3f ) -> vec3f {

		// ensure the view is at least slightly above the surface normal hemisphere
		const MIN_VIEW_COS = 1e-6;

		// if we're positive already then early out
		let c = dot( n, view );
		if ( c > MIN_VIEW_COS ) {

			return n;

		}

		// perpendicular vector to normal and view
		var perp = n - c * view;
		let perpLen = length( perp );

		// if we reach here that means that he view is nearly the opposite direction and
		// we can't derive plan to rotate on towards the view, so just use the geometry
		// normal. This could likely only really happen with a severe normal map application.
		if ( perpLen <= 1e-6 ) {

			return ng;

		}

		perp = perp / perpLen;

		// rotate the normal to be at larger than the above threshold - pythagorean
		// theorem for generating normal with threshold*view component
		return MIN_VIEW_COS * view + sqrt( 1.0 - MIN_VIEW_COS * MIN_VIEW_COS ) * perp;

	}

`,
  Nu = 3402823466e29,
  eh = (n, e, t) =>
    I(
      `

	fn getSurfaceRecord(
		material: Material,
		vertexData: bvh_GeometryStruct,
		side: f32,
		faceNormal: vec3f,
		view: vec3f,
		blurRoughness: f32,
	) -> SurfaceRecord {

		// "faceNormal" is provided on the hit side so flip it back to the geometric side
		var normal = faceNormal * side;
		if ( material.flatShading == 0 ) {

			normal = normalize( vertexData.normal.xyz );

		}

		var baseNormal = normal;
		if ( material.normalMap != -1 ) {

			// some provided tangents can be malformed (0, 0, 0) causing the normal to be degenerate
			// resulting in NaNs and slow path tracing.
			if ( length( vertexData.tangent.xyz ) > 0.0 && vertexData.tangent.w != 0.0 ) {

				// TODO: consider re-orthonormalizing against the normal here since attribute
				// interpolation could result in drift.
				let tangent = normalize( vertexData.tangent.xyz );
				let bitangent = normalize( cross( baseNormal, tangent ) * vertexData.tangent.w );
				let vTBN = mat3x3f( tangent, bitangent, baseNormal );

				let uvPrime = material.normalMapTransform * vec3( getUvFromChannel( vertexData, material.normalMap ), 1.0 );
				var texNormal = sampleTexel( uvPrime.xy, material.normalMap, 0 ).xyz;
				texNormal = texNormal * 2.0 - 1.0;
				texNormal = texNormal * vec3f( material.normalScale, 1.0 );
				normal = normalize( vTBN * texNormal );

			}

		}

		normal *= side;

		normal = ensureValidViewNormal( normal, faceNormal, view );

		normal = ensureValidReflectionNormal( normal, faceNormal, view );

		var albedo = vec4( material.color, material.opacity );
		if ( material.vertexColors == 1 ) {

			albedo *= getColor( vertexData );

		}

		if ( material.map != -1 ) {

			let uvPrime = material.mapTransform * vec3f( getUvFromChannel( vertexData, material.map ), 1 );
			albedo *= sampleTexel( uvPrime.xy, material.map, 0 );

		}

		if ( material.alphaMap != -1 ) {

			let uvPrime = material.alphaMapTransform * vec3f( getUvFromChannel( vertexData, material.alphaMap ), 1 );
			albedo.a *= sampleTexel( uvPrime.xy, material.alphaMap, 0 ).g;

		}

		var roughness = material.roughness;
		if ( material.roughnessMap != -1 ) {

			let uvPrime = material.roughnessMapTransform * vec3f( getUvFromChannel( vertexData, material.roughnessMap ), 1 );
			let texColor = sampleTexel( uvPrime.xy, material.roughnessMap, 0 );
			roughness *= texColor.g;

		}

		var metalness = material.metalness;
		if ( material.metalnessMap != -1 ) {

			let uvPrime = material.metalnessMapTransform * vec3f( getUvFromChannel( vertexData, material.metalnessMap ), 1 );
			let texColor = sampleTexel( uvPrime.xy, material.metalnessMap, 0 );
			metalness *= texColor.b;

		}

		var emission = material.emissiveIntensity * material.emissive;
		if ( material.emissiveMap != -1 ) {

			let uvPrime = material.emissiveMapTransform * vec3f( getUvFromChannel( vertexData, material.emissiveMap ), 1 );
			let texColor = sampleTexel( uvPrime.xy, material.emissiveMap, 0 );
			emission *= texColor.rgb;

		}

		var transmission = material.transmission;
		if ( material.transmissionMap != -1 ) {

			let uvPrime = material.transmissionMapTransform * vec3f( getUvFromChannel( vertexData, material.transmissionMap ), 1 );
			let texColor = sampleTexel( uvPrime.xy, material.transmissionMap, 0 );
			transmission *= texColor.r;

		}

		var clearcoat = material.clearcoat;
		if ( material.clearcoatMap != -1 ) {

			let uvPrime = material.clearcoatMapTransform * vec3f( getUvFromChannel( vertexData, material.clearcoatMap ), 1 );
			let texColor = sampleTexel( uvPrime.xy, material.clearcoatMap, 0 );
			clearcoat *= texColor.r;

		}

		var clearcoatRoughness = material.clearcoatRoughness;
		if ( material.clearcoatRoughnessMap != -1 ) {

			let uvPrime = material.clearcoatRoughnessMapTransform * vec3f( getUvFromChannel( vertexData, material.clearcoatRoughnessMap ), 1 );
			let texColor = sampleTexel( uvPrime.xy, material.clearcoatRoughnessMap, 0 );
			clearcoatRoughness *= texColor.g;

		}

		var clearcoatNormal = baseNormal;
		if ( material.clearcoatNormalMap != -1 ) {

			// some provided tangents can be malformed (0, 0, 0) causing the normal to be degenerate
			// resulting in NaNs and slow path tracing.
			if ( length( vertexData.tangent.xyz ) > 0.0 && vertexData.tangent.w != 0.0 ) {

				// TODO: consider re-orthonormalizing against the normal here since attribute
				// interpolation could result in drift.
				let tangent = normalize( vertexData.tangent.xyz );
				let bitangent = normalize( cross( baseNormal, tangent ) * vertexData.tangent.w );
				let vTBN = mat3x3f( tangent, bitangent, baseNormal );

				let uvPrime = material.clearcoatNormalMapTransform * vec3( getUvFromChannel( vertexData, material.clearcoatNormalMap ), 1.0 );
				var texNormal = sampleTexel( uvPrime.xy, material.clearcoatNormalMap, 0 ).xyz;
				texNormal = texNormal * 2.0 - 1.0;
				texNormal = texNormal * vec3f( material.clearcoatNormalScale, 1.0 );
				clearcoatNormal = normalize( vTBN * texNormal );

			}

		}

		clearcoatNormal *= side;

		clearcoatNormal = ensureValidViewNormal( clearcoatNormal, faceNormal, view );

		clearcoatNormal = ensureValidReflectionNormal( clearcoatNormal, faceNormal, view );

		var sheenColor = material.sheenColor;
		if ( material.sheenColorMap != -1 ) {

			let uvPrime = material.sheenColorMapTransform * vec3f( getUvFromChannel( vertexData, material.sheenColorMap ), 1 );
			let texColor = sampleTexel( uvPrime.xy, material.sheenColorMap, 0 );
			sheenColor *= texColor.rgb;

		}

		var sheenRoughness = material.sheenRoughness;
		if ( material.sheenRoughnessMap != -1 ) {

			let uvPrime = material.sheenRoughnessMapTransform * vec3f( getUvFromChannel( vertexData, material.sheenRoughnessMap ), 1 );
			let texColor = sampleTexel( uvPrime.xy, material.sheenRoughnessMap, 0 );
			sheenRoughness *= texColor.r;

		}

		var iridescence = material.iridescence;
		if ( material.iridescenceMap != -1 ) {

			let uvPrime = material.iridescenceMapTransform * vec3f( getUvFromChannel( vertexData, material.iridescenceMap ), 1 );
			let texColor = sampleTexel( uvPrime.xy, material.iridescenceMap, 0 );
			iridescence *= texColor.r;

		}

		var iridescenceThickness = material.iridescenceThicknessMaximum;
		if ( material.iridescenceThicknessMap != -1 ) {

			let uvPrime = material.iridescenceThicknessMapTransform * vec3f( getUvFromChannel( vertexData, material.iridescenceThicknessMap ), 1 );
			let texColor = sampleTexel( uvPrime.xy, material.iridescenceThicknessMap, 0 );

			iridescenceThickness = mix(
				material.iridescenceThicknessMinimum,
				material.iridescenceThicknessMaximum,
				texColor.g,
			);

		}

		var specularColor = material.specularColor;
		if ( material.specularColorMap != -1 ) {

			let uvPrime = material.specularColorMapTransform * vec3f( getUvFromChannel( vertexData, material.specularColorMap ), 1 );
			let texColor = sampleTexel( uvPrime.xy, material.specularColorMap, 0 );
			specularColor *= texColor.rgb;

		}

		var specularIntensity = material.specularIntensity;
		if ( material.specularIntensityMap != -1 ) {

			let uvPrime = material.specularIntensityMapTransform * vec3f( getUvFromChannel( vertexData, material.specularIntensityMap ), 1 );
			let texColor = sampleTexel( uvPrime.xy, material.specularIntensityMap, 0 );
			specularIntensity *= texColor.a;

		}

		// extract the anisotropy magnitude vector in tangent space
		var anisotropyDirVec = material.anisotropy * vec2f( cos( material.anisotropyRotation ), sin( material.anisotropyRotation ) );
		if ( material.anisotropyMap != -1 ) {

			let uvPrime = material.anisotropyMapTransform * vec3f( getUvFromChannel( vertexData, material.anisotropyMap ), 1.0 );
			let aniTex = sampleTexel( uvPrime.xy, material.anisotropyMap, 0 );

			// map rg encode the direction ([-1,1]), b the strength; rotate + scale by the material anisotropy.
			let mapDir = aniTex.rg * 2.0 - vec2f( 1.0 );
			let mapStr = aniTex.b;
			let mapLen = length( mapDir );
			if ( mapLen > EPSILON ) {

				anisotropyDirVec = mat2x2f(
					anisotropyDirVec.x, anisotropyDirVec.y,
					- anisotropyDirVec.y, anisotropyDirVec.x
				) * mapStr * mapDir / mapLen;

			}

		}

		// adjust the surface basis to be oriented along the anisotropic vector
		let anisotropyStrength = length( anisotropyDirVec );
		var surfaceBasis = getBasisFromNormal( normal );
		if ( anisotropyStrength > 0.0 && length( vertexData.tangent.xyz ) > 0.0 && vertexData.tangent.w != 0.0 ) {

			let anisotropyDir = anisotropyDirVec / anisotropyStrength;

			// re-orthonormalize the tangent against the shading normal so the frame stays orthonormal -
			// normal map adjustments will cause the normal and tangent to become non-orthonormal.
			let tangent = normalize( vertexData.tangent.xyz - normal * dot( normal, vertexData.tangent.xyz ) );
			let bitangent = cross( normal, tangent ) * vertexData.tangent.w;

			surfaceBasis = mat3x3f(
				tangent * anisotropyDir.x + bitangent * anisotropyDir.y,
				bitangent * anisotropyDir.x - tangent * anisotropyDir.y,
				normal
			);

		}

		var surf: SurfaceRecord;

		surf.volumeParticle = false;
		surf.faceNormal = faceNormal;
		surf.normal = normal;

		surf.metalness = metalness;
		surf.diffuseRoughness = material.diffuseRoughness;
		surf.color = albedo.rgb;
		surf.emission = emission;

		surf.opacity = select( 1.0, albedo.a, material.transparent != 0 );

		surf.ior = material.ior;
		surf.transmission = transmission;
		surf.thinWall = material.thinWall == 1;
		surf.attenuationColor = material.attenuationColor;
		surf.attenuationDistance = material.attenuationDistance;

		surf.clearcoatNormal = clearcoatNormal;
		surf.clearcoat = clearcoat;

		surf.iridescence = iridescence;
		surf.iridescenceIor = material.iridescenceIor;
		surf.iridescenceThickness = iridescenceThickness;

		surf.specularColor = specularColor;
		surf.specularIntensity = specularIntensity;

		surf.sheen = material.sheen;
		surf.sheenColor = sheenColor;

		let minRoughness = max( MIN_ROUGHNESS, blurRoughness );
		surf.roughness = clamp( roughness, minRoughness, 1.0 );
		surf.clearcoatRoughness = clamp( clearcoatRoughness, minRoughness, 1.0 );
		surf.sheenRoughness = clamp( sheenRoughness, minRoughness, 1.0 );
		surf.anisotropy = anisotropyStrength;

		// frontFace is used to determine transmissive properties and PDF. If no transmission is used
		// then we can just always assume this is a front face.
		surf.frontFace = side == 1.0 || transmission == 0.0;
		if ( material.thinWall == 1 || surf.frontFace ) {

			surf.eta = 1.0 / material.ior;

		} else {

			surf.eta = material.ior;

		}
		surf.f0 = iorToF0( surf.eta );

		// get the normal frames
		surf.normalBasis = surfaceBasis;
		surf.normalInvBasis = inverse( surf.normalBasis );

		surf.clearcoatBasis = getBasisFromNormal( surf.clearcoatNormal );
		surf.clearcoatInvBasis = inverse( surf.clearcoatBasis );

		return surf;
	}

`,
      [Bd, rt, Md, n, e, t, Re, ee, Zd, Jd],
    );
I(
  `

	fn diffuseBrdf( NdotV: f32, NdotL: f32, VdotH: f32, surf: SurfaceRecord ) -> vec3f {

		// https://blog.selfshadow.com/publications/s2015-shading-course/burley/s2015_pbs_disney_bsdf_notes.pdf
		// See equation (4)

		let fl = schlickFresnel( NdotL, 0.0 );
		let fv = schlickFresnel( NdotV, 0.0 );

		let alpha = surf.roughness * surf.roughness;
		let bias = mix( 0.0, 0.5, alpha ) - 1;
		let energyFactor = mix( 1.0, 1.0 / 1.51, alpha );

		let rr = 2.0 * alpha * VdotH * VdotH;
		let retro = rr * ( fl + fv + fl * fv * ( rr + 2.0 * bias ) );
		let fresnel = ( 1.0 + bias * fl ) * ( 1.0f + bias * fv );

		// TODO: subsurface approx?

		return energyFactor * ( surf.color / PI ) * ( retro + fresnel );

	}

`,
  [ee, Yt, Re],
);
I(
  `

	fn lambertBrdf( NdotV: f32, NdotL: f32, VdotH: f32, surf: SurfaceRecord ) -> vec3f {

		return surf.color / PI;

	}

`,
  [ee, Re],
);
const Fu = I(
    `

	fn specularBrdf( V: vec3f, L: vec3f, H: vec3f, alpha: vec2f ) -> vec3f {

		let alphaT = alpha.x;
		let alphaB = alpha.y;

		let Vis = ggxSmithVisibility( V, L, alpha );
		let D = ggxDistribution( H, alpha );

		return vec3f( D * Vis );

	}

`,
    [Qd, Ki],
  ),
  Rr = I(
    `

	fn isMatchedIor( eta: f32 ) -> bool {

		return abs( eta - 1.0 ) < EPSILON;

	}

`,
    [ee],
  ),
  Eu = I(
    `

	fn specularBtdf( V: vec3f, L: vec3f, H: vec3f, alpha: vec2f, eta: f32 ) -> vec3f {

		let NdotV = V.z;
		let NdotL = L.z;
		let HdotV = dot( V, H );
		let HdotL = dot( L, H );

		// Heaviside function for G term
		if ( NdotV * HdotV < 0.0 || NdotL * HdotL < 0.0 || HdotV * HdotL > 0.0 ) {

			return vec3f( 0.0 );

		}

		let G1_i = ggxShadowMaskG1( V, alpha );
		let G1_o = ggxShadowMaskG1( L, alpha );

		// separable G2 product, no height correlation
		let denom = eta * HdotV + HdotL;
		let Vis = G1_i * G1_o * abs( HdotV ) * abs( HdotL ) /
			( abs( NdotV ) * abs( NdotL ) * denom * denom );

		let F = dielectricFresnel( abs( HdotV ), eta );

		let D = ggxDistribution( H, alpha );

		return vec3f( ( 1 - F ) * D * Vis );

	}

`,
    [us, Ki, Yr],
  ),
  ha = I(`

	fn thinWallTransmissionRoughness( alpha: f32, eta: f32 ) -> f32 {

		let t = 3.4 * ( eta - 1.0 ) * ( eta - 0.5 ) * ( eta - 0.5 ) / ( eta * eta * eta );
		return saturate( alpha * sqrt( max( t, 0.0 ) ) );

	}

`),
  Lu = I(`

	fn transmissionAttenuation( dist: f32, attColor: vec3f, attDist: f32 ) -> vec3f {

		return pow( attColor, vec3f( dist / attDist ) );

	}

`),
  Qi = 360,
  Zi = 830,
  th = I(`

	fn dispersionIor( ior: f32, dispersion: f32, wavelength: f32 ) -> f32 {

		let nd = max( ior, 1.0 );
		let scale = ( nd - 1.0 ) * max( dispersion, 0.0 ) / 20.0;
		let lambda = clamp( wavelength, ${Qi}.0, ${Zi}.0 );
		return max( nd + scale * ( 523655.0 / ( lambda * lambda ) - 1.5168 ), 1.0 );

	}

`),
  zu = _`

	fn applyDispersion( surf: ptr<function, ${Re}>, dispersion: f32, wavelength: f32 ) -> void {

		surf.ior = ${th}( surf.ior, dispersion, wavelength );
		surf.eta = select( surf.ior, 1.0 / surf.ior, surf.thinWall || surf.frontFace );
		surf.f0 = ${rt}( surf.eta );

	}

`,
  Ou = I(`

	fn dispersionColorWeight( wavelength: f32 ) -> vec3f {

		let lambda = clamp( wavelength, ${Qi}.0, ${Zi}.0 );

		let x1 = ( lambda - 442.0 ) * select( 0.0374, 0.0624, lambda < 442.0 );
		let x2 = ( lambda - 599.8 ) * select( 0.0323, 0.0264, lambda < 599.8 );
		let x3 = ( lambda - 501.1 ) * select( 0.0382, 0.0490, lambda < 501.1 );
		let x = 0.362 * exp( - 0.5 * x1 * x1 ) + 1.056 * exp( - 0.5 * x2 * x2 ) - 0.065 * exp( - 0.5 * x3 * x3 );

		let y1 = ( lambda - 568.8 ) * select( 0.0247, 0.0213, lambda < 568.8 );
		let y2 = ( lambda - 530.9 ) * select( 0.0322, 0.0613, lambda < 530.9 );
		let y = 0.821 * exp( - 0.5 * y1 * y1 ) + 0.286 * exp( - 0.5 * y2 * y2 );

		let z1 = ( lambda - 437.0 ) * select( 0.0278, 0.0845, lambda < 437.0 );
		let z2 = ( lambda - 459.0 ) * select( 0.0725, 0.0385, lambda < 459.0 );
		let z = 1.217 * exp( - 0.5 * z1 * z1 ) + 0.681 * exp( - 0.5 * z2 * z2 );

		let linearRgb = max( vec3f(
			3.2404542 * x - 1.5371385 * y - 0.4985314 * z,
			- 0.9692660 * x + 1.8760108 * y + 0.0415560 * z,
			0.0556434 * x - 0.2040259 * y + 1.0572252 * z,
		), vec3f( 0.0 ) );

		return linearRgb * vec3f( 2.6699448, 4.0708066, 4.2980494 );

	}

`),
  rh = I(
    `

	fn fresnelMix( VdotH: f32, f0Color: vec3f, ior: f32, eta: f32, weight: f32, base: vec3f, layer: vec3f ) -> vec3f {

		var f0 = iorToF0( ior ) * f0Color;
		f0 = min( f0, vec3f( 1.0 ) );

		// reflect all light on total internal reflection, matching the WebGL evaluateFresnel function
		var fr = vec3f( 1.0 );
		if ( ! totalInternalReflection( abs( VdotH ), eta ) ) {

			fr = schlickFresnelVec( abs( VdotH ), f0, vec3f( 1.0 ) );

		}

		let maxFr = max( max( fr.r, fr.g ), fr.b );

		return ( 1.0 - weight * maxFr ) * base + weight * fr * layer;

	}

`,
    [Yi, rt, is],
  ),
  ih = dc(
    3.2404542,
    -0.969266,
    0.0556434,
    -1.5371385,
    1.8760108,
    -0.2040259,
    -0.4985314,
    0.041556,
    1.0572252,
  ),
  ah = _`

	fn evalSensitivity( OPD: f32, shift: vec3f ) -> vec3f {

		let phase = 2.0 * ${Math.PI} * OPD * 1.0e-9;
		const val = vec3(5.4856e-13, 4.4201e-13, 5.2481e-13);
		const pos = vec3(1.6810e+06, 1.7953e+06, 2.2084e+06);
		const _var = vec3(4.3278e+09, 9.3046e+09, 6.6121e+09);

		var xyz = val * sqrt(2.0 * ${Math.PI} * _var) * cos(pos * phase + shift) * exp(-phase * phase * _var);
		xyz.x += 9.7470e-14 * sqrt(2.0 * ${Math.PI} * 4.5282e+09) * cos(2.2399e+06 * phase + shift.x) * exp(-4.5282e+09 * phase * phase);
		xyz /= 1.0685e-7;

		let rgb = ${ih} * xyz;
		return rgb;

	}

`,
  Wu = I(
    `

	fn iridescentFresnel(
		cosTheta1: f32, baseF0: vec3f, iridescenceIor: f32,
		outsideIor: f32, iridescenceThickness: f32,
	) -> vec3f {

		let sinTheta2Sq = pow( outsideIor / iridescenceIor, 2.0 ) * ( 1.0 - pow( cosTheta1, 2.0 ) );
		let cosTheta2Sq = 1.0 - sinTheta2Sq;

		// Handle total internal reflection
		if ( cosTheta2Sq < 0.0 ) {

			return vec3( 1.0 );

		}

		let cosTheta2 = sqrt( cosTheta2Sq );

		// First interface: air -> iridescent thin film
		let R0 = iorToF0General( iridescenceIor, outsideIor );
		let R12 = schlickFresnel( cosTheta1, R0 );
		let R21 = R12;
		let T121 = 1.0 - R12;
		let phi12 = select( 0.0, PI, iridescenceIor < outsideIor );
		let phi21 = PI - phi12;

		// Second interface: iridescent thin film -> base material
		let baseIor = fresnel0ToIor( clamp( baseF0, vec3( 0.0 ), vec3( 0.9999 ) ) ); // guard against 1.0
		let R1 = iorToF0GeneralVec( baseIor, vec3( iridescenceIor ) );
		var R23 = schlickFresnelVec( cosTheta2, R1, vec3( 1.0 ) );

		// Handle total internal reflection at the film -> base interface
		// NOTE: Added separately from the original implementation. Is this correct?
		R23 = select( R23, vec3( 1.0 ), totalInternalReflectionVec( cosTheta2, vec3( iridescenceIor ) / baseIor ) );
		let phi23 = select( vec3( 0.0 ), vec3( PI ), baseIor < vec3( iridescenceIor ) );

		// Phase shift
		let OPD = 2.0 * iridescenceIor * iridescenceThickness * cosTheta2;
		let phi = vec3( phi21 ) + phi23;

		// Analytical integration
		// Compound terms
		let R123 = clamp( R12 * R23, vec3( 1e-5 ), vec3( 0.9999 ) );
		let r123 = sqrt( R123 );
		let Rs = T121 * T121 * R23 / ( vec3( 1.0 ) - R123 );

		// Reflectance term for m = 0 (DC term amplitude)
		let C0 = R12 + Rs;
		var I = C0;

		// Reflectance term for m > 0 (pairs of diracs)
		var Cm = Rs - T121;
		for (var m = 1; m <= 2; m += 1) {

			Cm *= r123;
			let Sm = 2.0 * evalSensitivity( f32( m ) * OPD, f32( m ) * phi );
			I += Cm * Sm;

		}

		return max( I, vec3(0.0) );

	}

`,
    [Dd, Pd, Yt, Rd, ah, Ad],
  ),
  sh = (n = Wu) => _`

	fn transmissionFresnel( cosTheta: f32, surf: ${Re} ) -> ${nn} {

		var result: ${nn};
		let cosine = saturate( abs( cosTheta ) );
		let matchedIor = ${Rr}( surf.eta );
		let airIncident = surf.thinWall || surf.frontFace;
		let dielectricFresnel = ${Yr}( cosine, surf.eta );

		// Keep matched media transparent unless a real thin-film layer is present. This avoids
		// introducing the non-physical Schlick F90 reflection produced by KHR_materials_specular
		// when the substrate itself has no IOR boundary.
		var reflectance = vec3f( 0.0 );
		if ( ! matchedIor ) {

			let specularF0 = min( surf.f0 * surf.specularColor, vec3f( 1.0 ) );
			let dielectricReflectance = select(
				vec3f( dielectricFresnel ),
				${Yi}( cosine, specularF0, vec3f( 1.0 ) ),
				airIncident,
			);
			reflectance = surf.specularIntensity * dielectricReflectance;

		}

		reflectance = clamp( reflectance, vec3f( 0.0 ), vec3f( 1.0 ) );
		var transmittance = vec3f( 1.0 ) - reflectance;

		if ( surf.iridescence > 0.0 ) {

			// The media on either side of the film are air outside and the volume interior as
			// the base. Swap them on interior hits so film-interface TIR remains possible.
			let outsideIor = select( surf.ior, 1.0, airIncident );
			let filmBaseIor = select( 1.0, surf.ior, airIncident );
			let filmReflectance = clamp( ${n}(
				cosine,
				vec3f( ${rt}( filmBaseIor ) ),
				surf.iridescenceIor,
				outsideIor,
				surf.iridescenceThickness,
			), vec3f( 0.0 ), vec3f( 1.0 ) );

			reflectance = mix( reflectance, filmReflectance, surf.iridescence );
			transmittance = mix( transmittance, vec3f( 1.0 ) - filmReflectance, surf.iridescence );

		}

		result.reflectance = reflectance;
		result.transmittance = transmittance;

		// Include the base-color tint in the transmission energy, as Cycles does when it
		// computes the glass reflection probability from its two tinted coefficients.
		let reflectEnergy = dot( reflectance, vec3f( 1.0 / 3.0 ) );
		let transmissionTint = select( sqrt( surf.color ), surf.color, surf.thinWall );
		let transmitEnergy = dot( transmittance * transmissionTint, vec3f( 1.0 / 3.0 ) );
		let totalEnergy = reflectEnergy + transmitEnergy;
		result.reflectProbability = select( 0.0, reflectEnergy / max( totalEnergy, EPSILON ), totalEnergy > EPSILON );

		return result;

	}

`,
  nh = I(
    `

	fn conductorFresnel( VdotH: f32, f0: vec3f, specular: vec3f ) -> vec3f {

		return specular * schlickFresnelVec( abs( VdotH ), f0, vec3f( 1 ) );

	}

`,
    [Yi],
  ),
  oh = I(
    `

	fn fresnelCoat( VdotNc: f32, ior: f32, base: vec3f, layer: vec3f, weight: f32 ) -> vec3f {

		let f0 = iorToF0( ior );
		let F = schlickFresnel( abs( VdotNc ), f0 );

		return mix( base, layer, weight * F );

	}

`,
    [rt, Yt],
  ),
  uh = (n) => _`

	fn albedo(
		eta: f32,
		includeFresnel: bool,
		includeRefraction: bool,
		globalId: vec3u,
		layer: u32,
	) -> void {

		// The matched-IOR limit is a unit-energy delta transmission event, so it cannot
		// be integrated with the rough BTDF below.
		if ( includeRefraction && ${Rr}( eta ) ) {

			textureStore( ${n}, vec3( globalId.xy, layer ), vec4( 1.0 ) );
			return;

		}

		// sample the brdf directions in a grid pattern
		const GRID_SIZE = 64u;

		// TODO: this sampling means that energy at 0.0 & 1.0 roughness (and 0 and 90deg cos) are never
		// written to the texture due to the half texel inset, resulting in small, though possibly noticeable,
		// error in common cases.
		let dimensions = textureDimensions( ${n} ).xy;
		let uv = ( vec2f( globalId.xy ) + vec2f( 0.5 ) ) / vec2f( dimensions );

		let cosThetaO = uv.x;
		let roughness = uv.y;
		let alpha = roughness * roughness;

		let wo = vec3( sqrt( 1 - cosThetaO * cosThetaO ), 0 , cosThetaO );

		let f0 = ${rt}( eta );

		var result = 0.0;
		for ( var x = 0u; x < GRID_SIZE; x++ ) {

			for ( var y = 0u; y < GRID_SIZE; y++ ) {

				// calculate the half vector to sample
				let gridPoint = vec2f( vec2u( x, y ) ) + vec2f( 0.5 );
				let sampleUv = gridPoint / f32( GRID_SIZE );
				let wh = ${Ir}( wo, vec2( alpha ), sampleUv );

				var f = 1.0;
				if ( includeFresnel ) {

					// use the exact dielectric fresnel so the table agrees with the fresnel used
					// for lobe sampling
					f = ${Yr}( dot( wo, wh ), eta );

				}

				// air-incident reflection is evaluated with schlick in bsdfEval - only the
				// volume-incident ( TIR ) glass reflection uses the exact fresnel
				var reflectionF = f;
				if ( eta < 1.0 ) {

					reflectionF = ${Yt}( dot( wo, wh ), f0 );

				}

				// reflection lobe - samples landing below the surface are lost
				let wi = - reflect( wo, wh );
				let reflectionPdf = ${Cr}( wo, wh, vec2f( alpha ) );
				if ( wi.z > 0.0 && reflectionPdf != 0.0 ) {

					let specular = ${Fu}( wo, wi, wh, vec2f( alpha ) );
					result += reflectionF * specular.x * wi.z / reflectionPdf;

				}

				// refraction lobe - the btdf carries its own ( 1 - F ) fresnel weight, and
				// samples landing back above the surface are lost
				if ( includeRefraction ) {

					let wiRefract = refract( - wo, wh, eta );
					if ( wiRefract.z < 0.0 ) {

						let transmission = ${Eu}( wo, wiRefract, wh, vec2f( alpha ), eta );
						let pdf = ${Au}( wo, wiRefract, wh, vec2f( alpha ), eta );
						if ( pdf != 0.0 ) {

							result += transmission.x * abs( wiRefract.z ) / pdf;

						}

					}

				}

			}

		}

		result /= f32( GRID_SIZE * GRID_SIZE );

		textureStore( ${n}, vec3( globalId.xy, layer ), vec4( result ) );

	}

`,
  Fa = Id,
  Uu = 0,
  ls = 1,
  Hu = 2,
  lh = 2147483648,
  cs = 1073741824,
  Wr = 1073741823;
class ch extends xe {
  constructor() {
    const e = {
        material: { value: null },
        envInfo: { value: null },
        lightsInfo: { value: null },
        prevOutputTarget: ke(rr()).toReadOnly(),
        outputTarget: ke(rr()).toWriteOnly(),
        sampleCountTarget: ke(ji()).toReadWrite(),
        offset: B(new $e()),
        tileSize: B(new $e()),
        seed: B(0),
        maxBounces: B(5),
        maxTransparentBounces: B(5, "uint"),
        maxSubsurfaceBounces: B(256, "uint"),
        misEnabled: B(1, "uint"),
        maxSamples: B(0, "uint"),
        filterGlossy: B(1),
        clampDirect: B(0),
        clampIndirect: B(10),
        backgroundInfo: { value: null },
        transmissiveBackground: B(ls),
        accumulateAux: B(0, "uint"),
        auxTarget: ke(ir()).toReadWrite(),
        textures: it(new et()),
        textureSampler: Oi(new et()),
        globalId: Te,
      },
      t = Fe("bvhData.fns.raycastFirstHit.outputType"),
      r = _e("bvhData.fns.raycastFirstHit"),
      i = _e("bvhData.fns.raycastShadow"),
      s = _e("bvhData.fns.sampleTrianglePoint"),
      a = _e("bvhData.fns.getSurfaceRecord"),
      o = _e("bvhData.fns.getCameraRay"),
      u = oe("material.value.bsdfSample", e),
      c = oe("material.value.bsdfEvalPdf", e),
      l = Fe("bvhData.storage.materials"),
      d = Fe("bvhData.storage.transforms"),
      p = me("envInfo.value.totalSumNode", e),
      f = me("envInfo.value.intensityNode", e),
      h = me("envInfo.value.sampleColor", e),
      m = me("envInfo.value.sampleDir", e),
      x = me("envInfo.value.getDirPdf", e),
      g = me("envInfo.value.getWeight", e),
      v = me("backgroundInfo.value.sampleColor", e),
      y = me("lightsInfo.value.countNode", e),
      $ = oe("lightsInfo.value.randomLightSample", e),
      b = oe("lightsInfo.value.intersectLightAtIndex", e),
      S = oe("lightsInfo.value.getLightWeight", e),
      T = oe("lightsInfo.value.getLightsWeight", e),
      k = oe("lightsInfo.value.selectLight", e),
      C = oe("lightsInfo.value.isLightVisibleToCamera", e),
      M = _`

			fn compute(

				// indices and target
				globalId: vec3u,

				// tiles
				offset: vec2u,
				tileSize: vec2u,

				// settings
				seed: u32,
				maxBounces: u32,
				maxTransparentBounces: u32,
				maxSubsurfaceBounces: u32,
				misEnabled: u32,
				maxSamples: u32,
				filterGlossy: f32,
				clampDirect: f32,
				clampIndirect: f32,

				transmissiveBackground: u32,
				accumulateAux: u32,

			) -> void {

				// make sure we don't bleed over the edge of our tile
				if ( globalId.x >= tileSize.x || globalId.y >= tileSize.y ) {

					return;

				}

				// to screen coordinates
				let indexUV = offset + globalId.xy;
				let targetDimensions = textureDimensions( ${e.outputTarget} );
				if ( indexUV.x >= targetDimensions.x || indexUV.y >= targetDimensions.y ) {

					return;

				}

				// skip the pixel once it has hit the sample limit
				let sampleCount = textureLoad( ${e.sampleCountTarget}, indexUV ).r;
				if ( maxSamples != 0u && sampleCount >= maxSamples ) {

					return;

				}

				let uv = vec2f( indexUV ) / vec2f( targetDimensions );
				${Ht}( indexUV.xy, seed, 0 );

				// scene ray
				let jitteredUv = uv + ${Je}( ${fu} ) / vec2f( targetDimensions );
				var ray: ${O};
				if ( ! ${o}( jitteredUv, vec2f( targetDimensions ), &ray ) ) {

					// a declined pixel never takes a sample, so with a cap it counts as finished
					if ( maxSamples != 0u ) {

						textureStore( ${e.sampleCountTarget}, indexUV, vec4( maxSamples ) );

					}

					return;

				}

				ray.direction = normalize( ray.direction );

				var resultColor = vec4f( 0, 0, 0, 1 );
				var throughputColor = vec3f( 1.0 );
				var bsdfPdf = 0.0;

				// Alpha pass throughs only move where the BVH traversal starts, "rayStart" along the ray, so the
				// ray keeps the origin it scattered from, which its MIS weights are measured from
				var rayStart = 0.0;
				var traceOrigin = ray.origin;
				var isFullyTransmissive = true;
				var minPdf = 1.0;
				var transparentBounce = 0u;

				// the scattering volume the path is in. Media don't nest
				var medium: ${kt};
				var subsurfaceBounces = 0u;

				// no light is sampled at a scatter event, so whatever the next segment reaches takes full weight
				var mediumScattered = false;

				// A negative value marks a sampled wavelength whose RGB reconstruction weight has not been applied yet.
				var dispersionWavelength = - mix( ${Qi}.0, ${Zi}.0, ${Wt}( ${yu} ) );

				// one-sample NEE chooses between the analytic lights and the environment
				let envActive = ${p} > 0.0 && ${f} > 0.0;
				let lightsCount = ${y};
				var envWeight = 0.0;
				if ( envActive ) {

					envWeight = ${g}();

				}

				// added last, since a camera ray miss overwrites the pixel with the background
				var lightHits = vec3f( 0.0 );
				var cameraHitLight = false;

				// The first surface the path scatters off fills the denoiser's auxiliary images. Until one is found
				// the last mirror or transmission hit stands in, for paths that reach the environment. The albedo
				// is tinted by the throughput of the surfaces looked past to reach it
				var auxFound = false;
				var auxAlbedo = vec3f( 0.0 );
				var auxNormal = vec3f( 0.0 );

				for ( var bounce = 0u; bounce < maxBounces; bounce ++ ) {

					// Inside a medium, sample a scatter event before the next surface and only trace up to it
					var channelPdf = vec3f( 0.0 );
					var scatterDist = 0.0;
					var traceRay = ray;
					traceRay.origin = traceOrigin;
					if ( medium.inside ) {

						channelPdf = ${Du}( throughputColor, medium.albedo );
						scatterDist = ${Pu}( medium, channelPdf, ${Je}( ${bu} ) );
						traceRay.maxDist = select( scatterDist, min( ray.maxDist, scatterDist ), ray.maxDist > 0.0 );

					}

					var hitResult: ${t};
					let didHit = ${r}( traceRay, &hitResult );
					let surfaceDist = select( ${Vt}, hitResult.dist, didHit );

					let segmentInMedium = medium.inside;
					if ( medium.inside ) {

						let scattered = scatterDist < surfaceDist;
						let segmentDist = select( surfaceDist, scatterDist, scattered );
						let transmittance = exp( - medium.extinction * segmentDist );
						let distancePdf = dot( channelPdf, ${Ru}( medium, segmentDist, scattered ) );
						if ( distancePdf <= 0.0 ) {

							break;

						}

						if ( ! scattered ) {

							// reaching the surface, weighted by the probability of no scatter event before it
							throughputColor *= transmittance / distancePdf;

						} else {

							throughputColor *= medium.albedo * medium.extinction * transmittance / distancePdf;
							ray.origin = traceOrigin + ray.direction * scatterDist;
							traceOrigin = ray.origin;
							rayStart = 0.0;
							ray.direction = ${Tu}( ray.direction, medium.anisotropy, ${Je}( ${wu} ) );
							ray.maxDist = 0.0;
							mediumScattered = true;
							isFullyTransmissive = false;

							// subsurface bounces are capped separately from bounces
							subsurfaceBounces ++;
							let maxThroughput = max( max( throughputColor.r, throughputColor.g ), throughputColor.b );
							if ( subsurfaceBounces >= maxSubsurfaceBounces || maxThroughput < ${ku} ) {

								break;

							}

							${_i}();
							bounce --;
							continue;

						}

					}

					// NEE's total weight at the vertex this ray left, for MIS. Camera rays have none, and
					// neither do scatter events in a medium
					let isMISWeighted = misEnabled != 0u && bounce > 0u && ! mediumScattered;
					var lightTotalWeight = 0.0;
					if ( isMISWeighted ) {

						lightTotalWeight = ${T}( ray.origin ) + envWeight;

					}

					// forward hits on area lights along the traced segment. Camera rays only see visibleToCameraRays
					// lights, at full weight
					for ( var li = 0u; li < lightsCount; li ++ ) {

						if ( bounce == 0u && ! ${C}( li ) ) {

							continue;

						}

						var lightRec: ${ft};
						if ( ${b}( ray.origin, ray.direction, li, &lightRec ) && lightRec.dist > rayStart && lightRec.dist < rayStart + surfaceDist ) {

							var misWeight = 1.0;
							if ( isMISWeighted ) {

								let selectionPdf = ${S}( li, ray.origin ) / lightTotalWeight;
								misWeight = ${_t}( bsdfPdf, lightRec.pdf * selectionPdf );

							}

							lightHits += ${ve}( lightRec.emission * throughputColor * misWeight, bounce, clampDirect, clampIndirect );
							cameraHitLight = cameraHitLight || bounce == 0u;

						}

					}

					if ( didHit ) {

						// whole structs are read from the buffer, not a pointer alias, which Safari fails to compile
						let objectInfo = ${d}[ hitResult.objectIndex ];
						var materialInfo = ${l}[ objectInfo.materialIndex ];

						// a matte surface hit by the camera ray renders as a fully transparent
						if ( materialInfo.matte != 0 && bounce == 0u ) {

							resultColor = vec4f( 0.0 );
							break;

						}

						// apply per-object colors
						materialInfo.color *= objectInfo.color.rgb;
						materialInfo.opacity *= objectInfo.color.a;

						let view = - ray.direction;
						var vertexData = ${s}( hitResult.barycoord, hitResult.indices.xyz );
						vertexData.normal = normalize( transpose( objectInfo.inverseMatrixWorld ) * vertexData.normal );
						vertexData.tangent = vec4f( ( objectInfo.matrixWorld * vec4f( vertexData.tangent.xyz, 0.0 ) ).xyz, vertexData.tangent.w );
						vertexData.position = objectInfo.matrixWorld * vertexData.position;

						// blur glossy surfaces after low-probability bounces to suppress fireflies,
						// from the Cycles "filter glossy" approach in integrator/surface_shader.h
						// The smallest pdf seen along the path for the glossy filter is tracked below
						let blurRoughness = sqrt( clamp( 1.0 - filterGlossy * minPdf, 0.0, 1.0 ) ) * 0.5;

						var surface = ${a}( materialInfo, vertexData, hitResult.side, hitResult.normal, view, blurRoughness );

						// Stochastically pass through partially transparent surfaces by restarting
						// the traversal at the hit point, advancing the rng but not the bounce count.
						if ( ${Wt}( ${_u} ) > surface.opacity ) {

							// stop once the transparent bounces run out
							if ( transparentBounce >= maxTransparentBounces ) {

								break;

							}

							traceOrigin = ${zt}( vertexData.position.xyz, ray.direction, hitResult.normal );
							rayStart += hitResult.dist;
							${_i}();
							transparentBounce ++;
							bounce --;
							continue;

						}

						let isDispersive = materialInfo.dispersion > 0.0 && surface.ior > 1.0 && surface.transmission > 0.0 && ! surface.thinWall;
						if ( isDispersive ) {

							let wavelength = abs( dispersionWavelength );
							${zu}( &surface, materialInfo.dispersion, wavelength );
							if ( dispersionWavelength < 0.0 ) {

								dispersionWavelength = wavelength;
								throughputColor *= ${Ou}( wavelength );

							}

						}

						// attenuate the light transmitted through the volume when exiting a backface. A scattering
						// medium has already applied its transmittance above
						if ( hitResult.side < 0.0 && materialInfo.transmission > 0.0 && ! segmentInMedium ) {

							throughputColor *= ${Lu}( hitResult.dist, materialInfo.attenuationColor, materialInfo.attenuationDistance );

						}

						// emission, clamped at the depth of the segment that found it, as in Cycles
						let emission = ${ve}( throughputColor * surface.emission, bounce, clampDirect, clampIndirect );
						resultColor += vec4f( emission, 0.0 );

						// next event estimation: choose one light or the environment by its estimated
						// contribution
						if ( misEnabled != 0u ) {

							let ruv = ${rs}( ${xu} );
							var selectionPdf = 0.0;
							let lightIndex = ${k}( vertexData.position.xyz, envWeight, ruv.x, &selectionPdf );
							if ( selectionPdf > 0.0 ) {

								var lightRec: ${ft};
								if ( envActive && lightIndex == lightsCount ) {

									// the environment, sampled from its CDF, as a light of kind ENVIRONMENT
									let envSample = ${m}( ruv.yz );
									lightRec.direction = envSample.direction;
									lightRec.emission = envSample.color;
									lightRec.pdf = envSample.pdf;
									lightRec.dist = ${Vt};
									lightRec.lightType = ${os};

								} else {

									lightRec = ${$}( lightIndex, vertexData.position.xyz, ruv.yz );

								}

								if ( lightRec.pdf > 0.0 ) {

									let evalRec = ${c}( view, lightRec.direction, surface );
									if ( evalRec.pdf > 0.0 ) {

										var shadowRay: ${O};
										shadowRay.origin = ${zt}( vertexData.position.xyz, lightRec.direction, hitResult.normal );
										shadowRay.direction = lightRec.direction;
										shadowRay.maxDist = lightRec.dist * ( 1.0 - ${Iu} );

										// opaque occlusion up to the light distance, attenuated by the partially
										// transparent surfaces passed
										var shadowHit: ${t};
										let occluded = ${i}( shadowRay, &shadowHit );
										if ( ! occluded ) {

											let lightPdf = lightRec.pdf * selectionPdf;

											// env + area lights are also found by bsdf rays, so MIS-weight them. Punctual lights, and lights
											// past the bounce limit, take full weight. Bsdf rays stopped by faces the shadow ray skipped can't
											// find the light, so their share of the weight moves to the light sample
											let isMISWeighted = ${Cu}( lightRec.lightType ) && bounce + 1u < maxBounces;
											let misWeight = select( 1.0, mix( ${_t}( lightPdf, evalRec.pdf ), 1.0, shadowHit.skippedOcclusion ), isMISWeighted );
											let directLight = throughputColor * lightRec.emission * evalRec.color * misWeight * ( 1.0 - shadowHit.occlusion ) / lightPdf;
											let contribution = ${ve}( directLight, bounce + 1u, clampDirect, clampIndirect );
											resultColor += vec4f( contribution, 0.0 );

										}

									}

								}

							}

						}

						let scatterRec = ${u}( view, surface );

						if ( ! auxFound ) {

							auxFound = ${iu}( surface, scatterRec );
							auxAlbedo = saturate( throughputColor * surface.color );
							auxNormal = surface.normal;

						}

						if ( ${as}( scatterRec ) ) {

							break;

						}

						isFullyTransmissive = isFullyTransmissive && scatterRec.isTransmissive;

						// track the smallest pdf seen along the path for the glossy filter
						minPdf = min( minPdf, scatterRec.pdf );

						// russian roulette early out:
						// Matches Cycles path_state_continuation_probability in integrator/path_state.h
						if ( bounce >= 3u ) {

							let rrThroughput = throughputColor * scatterRec.color / scatterRec.pdf;
							let rrProb = saturate( sqrt( max( max( rrThroughput.r, rrThroughput.g ), rrThroughput.b ) ) );
							if ( rrProb <= 0.0 || ${Wt}( ${vu} ) > rrProb ) {

								break;

							}

							throughputColor /= rrProb;

						}

						throughputColor *= scatterRec.color;
						throughputColor /= scatterRec.pdf;
						bsdfPdf = scatterRec.pdf;
						mediumScattered = false;

						// As in "KHR_materials_scatter", the medium's surface bsdf is its boundary: the walk ends when
						// light refracts out through it, and continues inside when it reflects back
						if ( segmentInMedium && hitResult.objectIndex == medium.object && hitResult.side < 0.0 && scatterRec.isTransmissive ) {

							medium.inside = false;

						}

						// refracting into a front face of a scattering material starts a random walk inside it
						if ( scatterRec.isTransmissive && ! surface.thinWall && hitResult.side > 0.0 ) {

							let entered = ${Mu}( materialInfo, hitResult.objectIndex );

							if ( entered.inside ) {

								medium = entered;

							}

						}

						// exit if our throughput is 0.0
						if ( all( throughputColor == vec3f( 0.0 ) ) ) {

							break;

						}

						ray.origin = ${zt}( vertexData.position.xyz, scatterRec.direction, hitResult.normal );
						ray.direction = scatterRec.direction;
						ray.maxDist = 0.0;
						traceOrigin = ray.origin;
						rayStart = 0.0;

					} else {

						if ( bounce > 0u && ! isFullyTransmissive ) {

							var misWeight = 1.0;
							if ( isMISWeighted && envActive ) {

								// match the env pdf scaling used by the NEE selection so the two estimators balance
								let envPdf = ${x}( ray.direction ) * envWeight / lightTotalWeight;
								misWeight = ${_t}( bsdfPdf, envPdf );

							}

							let environment = ${h}( ray.direction ).rgb * throughputColor * misWeight;
							let contribution = ${ve}( environment, bounce, clampDirect, clampIndirect );
							resultColor += vec4f( contribution, 0.0 );

						} else {

							// hit the background
							// support multiple transparent background blending techniques
							let rng = ${Je}( ${mu} );
							let bg = ${v}( ray.direction, rng );
							if ( bounce == 0u ) {

								// sample the background directly if this is the primary ray
								let background = ${ve}( bg.a * bg.rgb, bounce, clampDirect, clampIndirect );
								resultColor = vec4f( background, bg.a );

							} else {

								// transmissive ray handling
								let env = ${h}( ray.direction );
								let avg = saturate( dot( throughputColor, vec3f( 1.0 / 3.0 ) ) );
								let transparency = ( 1.0 - bg.a ) * avg;
								var envMisWeight = 1.0;
								if ( misEnabled != 0u && ${p} > 0.0 ) {

									let envPdf = ${x}( ray.direction );
									envMisWeight = ${_t}( bsdfPdf, envPdf );

								}

								if ( transmissiveBackground == ${Uu}u ) {

									// display the env map through transmissive surfaces
									let background = ${ve}( env.rgb * throughputColor * envMisWeight, bounce, clampDirect, clampIndirect );
									resultColor = vec4f(
										resultColor.rgb + background,
										1.0,
									);

								} else if ( transmissiveBackground == ${Hu}u ) {

									// fade the background by the throughput color average
									let background = ${ve}( bg.a * bg.rgb * throughputColor * envMisWeight, bounce, clampDirect, clampIndirect );
									resultColor = vec4f(
										resultColor.rgb + background,
										1.0 - transparency,
									);

								} else {

									// fade the background by the throughput color average, mixing in env lighting
									var light = mix( env.rgb, bg.rgb, bg.a ) * envMisWeight;
									let background = ${ve}( light * throughputColor, bounce, clampDirect, clampIndirect );
									resultColor = vec4f(
										resultColor.rgb + background,
										1.0 - transparency,
									);

								}

							}

						}

						break;

					}

					${_i}();

				}

				// visible lights are opaque against a transparent background
				resultColor += vec4f( lightHits, 0.0 );
				if ( cameraHitLight ) {

					resultColor.a = 1.0;

				}

				let nextSampleCount = sampleCount + 1;
				// store the color rows top down to match a rasterized render target
				let colorIndex = vec2u( indexUV.x, targetDimensions.y - 1u - indexUV.y );

				let prevColor = textureLoad( ${e.prevOutputTarget}, colorIndex );
				let blendedColor = ${Su}( prevColor, resultColor, 1.0 / f32( nextSampleCount ) );
				textureStore( ${e.sampleCountTarget}, indexUV, vec4( nextSampleCount ) );
				textureStore( ${e.outputTarget}, colorIndex, blendedColor );

				// the auxiliary images are blended the same way, in the same row order
				if ( accumulateAux != 0u ) {

					var auxPacked: vec3u;
					for ( var layer = 0u; layer < ${tt}u; layer ++ ) {

						auxPacked[ layer ] = textureLoad( ${e.auxTarget}, colorIndex, layer ).r;

					}

					auxPacked = ${au}( auxPacked, auxAlbedo, auxNormal, 1.0 / f32( nextSampleCount ) );
					for ( var layer = 0u; layer < ${tt}u; layer ++ ) {

						textureStore( ${e.auxTarget}, colorIndex, layer, vec4u( auxPacked[ layer ] ) );

					}

				}

			}`;
    (super(M(e)), this.defineUniformAccessors(e));
  }
}
function pa(n) {
  const e = new Uint16Array(n.length);
  for (let t = 0, r = n.length; t < r; ++t) e[t] = dt.toHalfFloat(n[t]);
  return e;
}
function vn(n, e, t = 0, r = n.length) {
  let i = t,
    s = t + r - 1;
  for (; i < s;) {
    const a = (i + s) >> 1;
    n[a] < e ? (i = a + 1) : (s = a);
  }
  return i - t;
}
function dh(n, e, t) {
  return 0.2126 * n + 0.7152 * e + 0.0722 * t;
}
function hh(n, e = Ae) {
  const t = n.clone();
  t.source = new hc({ ...t.image });
  const { width: r, height: i, data: s } = t.image;
  let a = s;
  if (t.type !== e) {
    e === Ae
      ? (a = new Uint16Array(s.length))
      : (a = new Float32Array(s.length));
    let o;
    s instanceof Int8Array || s instanceof Int16Array || s instanceof Int32Array
      ? (o = 2 ** (8 * s.BYTES_PER_ELEMENT - 1) - 1)
      : (o = 2 ** (8 * s.BYTES_PER_ELEMENT) - 1);
    for (let u = 0, c = s.length; u < c; u++) {
      let l = s[u];
      (t.type === Ae && (l = dt.fromHalfFloat(s[u])),
        t.type !== jr && t.type !== Ae && (l /= o),
        e === Ae && (a[u] = dt.toHalfFloat(l)));
    }
    ((t.image.data = a), (t.type = e));
  }
  if (t.flipY) {
    const o = a;
    a = a.slice();
    for (let u = 0; u < i; u++)
      for (let c = 0; c < r; c++) {
        const l = i - u - 1,
          d = 4 * (u * r + c),
          p = 4 * (l * r + c);
        ((a[p + 0] = o[d + 0]),
          (a[p + 1] = o[d + 1]),
          (a[p + 2] = o[d + 2]),
          (a[p + 3] = o[d + 3]));
      }
    ((t.flipY = !1), (t.image.data = a));
  }
  return t;
}
class ph {
  constructor() {
    const e = new et(pa(new Float32Array([0, 0, 0, 0])), 1, 1);
    ((e.type = Ae),
      (e.format = Xt),
      (e.minFilter = we),
      (e.magFilter = we),
      (e.wrapS = Ct),
      (e.wrapT = Ct),
      (e.generateMipmaps = !1),
      (e.needsUpdate = !0));
    const t = new et(pa(new Float32Array([0, 1])), 1, 2);
    ((t.type = Ae),
      (t.format = Fs),
      (t.minFilter = we),
      (t.magFilter = we),
      (t.generateMipmaps = !1),
      (t.needsUpdate = !0));
    const r = new et(pa(new Float32Array([0, 0, 1, 1])), 2, 2);
    ((r.type = Ae),
      (r.format = Fs),
      (r.minFilter = we),
      (r.magFilter = we),
      (r.generateMipmaps = !1),
      (r.needsUpdate = !0),
      (this.map = e),
      (this.marginalWeights = t),
      (this.conditionalWeights = r),
      (this.totalSum = 0));
  }
  getPixelWeight(e, t, r) {
    return dh(e, t, r);
  }
  dispose() {
    (this.marginalWeights.dispose(),
      this.conditionalWeights.dispose(),
      this.map.dispose());
  }
  updateFrom(e) {
    const t = hh(e);
    ((t.wrapS = Ct), (t.wrapT = Si));
    const { width: r, height: i, data: s } = t.image,
      a = new Float32Array(r * i),
      o = new Float32Array(r * i),
      u = new Float32Array(i),
      c = new Float32Array(i);
    let l = 0,
      d = 0;
    for (let x = 0; x < i; x++) {
      let g = 0;
      for (let v = 0; v < r; v++) {
        const y = x * r + v,
          $ = dt.fromHalfFloat(s[4 * y + 0]),
          b = dt.fromHalfFloat(s[4 * y + 1]),
          S = dt.fromHalfFloat(s[4 * y + 2]),
          T = this.getPixelWeight($, b, S, x, i);
        ((g += T), (l += T), (a[y] = T), (o[y] = g));
      }
      if (g !== 0)
        for (let v = x * r, y = x * r + r; v < y; v++)
          ((a[v] /= g), (o[v] /= g));
      ((d += g), (u[x] = g), (c[x] = d));
    }
    if (d !== 0)
      for (let x = 0, g = u.length; x < g; x++) ((u[x] /= d), (c[x] /= d));
    const p = new Uint16Array(i),
      f = new Uint16Array(r * i);
    for (let x = 0; x < i; x++) {
      const g = (x + 1) / i,
        v = vn(c, g);
      p[x] = dt.toHalfFloat((v + 0.5) / i);
    }
    for (let x = 0; x < i; x++)
      for (let g = 0; g < r; g++) {
        const v = x * r + g,
          y = (g + 1) / r,
          $ = vn(o, y, x * r, r);
        f[v] = dt.toHalfFloat(($ + 0.5) / r);
      }
    this.dispose();
    const { marginalWeights: h, conditionalWeights: m } = this;
    ((h.image = { width: i, height: 1, data: p }),
      (h.needsUpdate = !0),
      (m.image = { width: r, height: i, data: f }),
      (m.needsUpdate = !0),
      (this.totalSum = l),
      (this.map = t),
      (this.cdfMarginal = c),
      (this.cdfConditional = o));
  }
}
class Vu extends ph {
  constructor() {
    (super(),
      (this.mapNode = it(this.map)),
      (this.mapSampler = Oi(this.mapNode)),
      (this.cdfNode = F(
        new P(new Float32Array([0, 1, 0, 1]), 1),
        "float",
      ).toReadOnly()),
      (this.rotationNode = B(new Ro())),
      (this.intensityNode = B(1)),
      (this.totalSumNode = B(this.totalSum)),
      this._initFns());
  }
  getPixelWeight(e, t, r, i, s) {
    const a = (Math.PI * (i + 0.5)) / s;
    return super.getPixelWeight(e, t, r) * Math.sin(a);
  }
  updateFrom(e) {
    super.updateFrom(e);
    const { mapNode: t, cdfNode: r, totalSumNode: i } = this;
    ((t.value = this.map), (i.value = this.totalSum));
    const { width: s, height: a } = this.map.image,
      { cdfMarginal: o, cdfConditional: u } = this,
      c = new Float32Array(a + 1 + a * (s + 1));
    c.set(o, 1);
    for (let l = 0; l < a; l++)
      c.set(u.subarray(l * s, l * s + s), a + 1 + l * (s + 1) + 1);
    r.value = new P(c, 1);
  }
  dispose() {
    (super.dispose(), this.cdfNode.value.dispose());
  }
  _initFns() {
    const {
        mapNode: e,
        mapSampler: t,
        cdfNode: r,
        totalSumNode: i,
        rotationNode: s,
        intensityNode: a,
      } = this,
      o = _`
			fn searchEnvCdf( r: f32, offset: u32, count: u32, fraction: ptr<function, f32> ) -> u32 {

				var lower = 0u;
				var upper = count - 1u;
				while ( lower < upper ) {

					let mid = ( lower + upper ) >> 1u;
					if ( ${r}[ offset + mid + 1u ] <= r ) {

						lower = mid + 1u;

					} else {

						upper = mid;

					}

				}

				let start = ${r}[ offset + lower ];
				let end = ${r}[ offset + lower + 1u ];
				*fraction = select( 0.5, saturate( ( r - start ) / ( end - start ) ), end > start );
				return lower;

			}
		`,
      u = _`
			fn getEnvTexelPdf( texel: vec2u, v: f32 ) -> f32 {

				let resolution = textureDimensions( ${e} );
				let rowOffset = resolution.y + 1u + texel.y * ( resolution.x + 1u );
				let rowPdf = ${r}[ texel.y + 1u ] - ${r}[ texel.y ];
				let pixelPdf = ${r}[ rowOffset + texel.x + 1u ] - ${r}[ rowOffset + texel.x ];

				// the equirect projection stretches each pixel by 1 / sin( theta ) over the sphere
				let sinTheta = sin( ${ht} * v );
				return select( 0.0, rowPdf * pixelPdf * f32( resolution.x * resolution.y ) / ( 2.0 * ${ht} * ${ht} * sinTheta ), sinTheta > 0.0 );

			}
		`;
    ((this.sampleColor = _`
			fn sampleEnv( direction: vec3f ) -> vec4f {

				let sampleDir = ${s} * direction;
				let mapUv = ${Bi}( sampleDir );
				let col = textureSampleLevel( ${e}, ${t}, mapUv, 0 );

				return vec4f( ${a} * col.rgb, col.a );

			}
		`),
      (this.sampleDir = _`
			fn sampleEnvDir( r: vec2f ) -> ${on} {

				var result: ${on};

				// search the CDFs: marginal picks the row (v), conditional picks the column (u), and the
				// fractions place the sample within the pixel
				let resolution = textureDimensions( ${e} );
				var rowFraction = 0.0;
				var columnFraction = 0.0;
				let row = ${o}( r.x, 0u, resolution.y, &rowFraction );
				let column = ${o}( r.y, resolution.y + 1u + row * ( resolution.x + 1u ), resolution.x, &columnFraction );
				let texel = vec2u( column, row );
				let uv = ( vec2f( texel ) + vec2f( columnFraction, rowFraction ) ) / vec2f( resolution );

				let direction = ${Wd}( uv );
				let color = textureSampleLevel( ${e}, ${t}, uv, 0 ).rgb;

				result.direction = transpose( ${s} ) * direction;
				result.color = color * ${a};
				result.pdf = ${u}( texel, uv.y );

				return result;

			}
		`),
      (this.getWeight = _`
			fn getEnvWeight() -> f32 {

				let resolution = textureDimensions( ${e} );
				return ${a} * ${ht} * ${ht} * ${i} / ( 2.0 * f32( resolution.x * resolution.y ) );

			}
		`),
      (this.getDirPdf = _`
			fn getEnvDirPdf( direction: vec3f ) -> f32 {

				if ( ${i} == 0.0 ) {

					return 0.0;

				}

				let rotatedDir = ${s} * direction;
				let mapUv = ${Bi}( rotatedDir );
				let resolution = textureDimensions( ${e} );
				let texel = min( vec2u( mapUv * vec2f( resolution ) ), resolution - 1u );

				return ${u}( texel, mapUv.y );

			}
		`));
  }
}
class Gu {
  get map() {
    return this.mapNode.value;
  }
  set map(e) {
    this.mapNode.value = e;
  }
  get blur() {
    return this.blurNode.value;
  }
  set blur(e) {
    this.blurNode.value = e;
  }
  get rotation() {
    return this.rotationNode.value;
  }
  get intensity() {
    return this.intensityNode.value;
  }
  set intensity(e) {
    this.intensityNode.value = e;
  }
  constructor() {
    const e = new et(new Uint8Array([0, 0, 0, 255]), 1, 1, Xt);
    ((e.minFilter = we),
      (e.magFilter = we),
      (e.wrapS = Ct),
      (e.wrapT = Ct),
      (e.generateMipmaps = !1),
      (e.needsUpdate = !0),
      (this.mapNode = it(e)),
      (this.mapSampler = Oi(this.mapNode)),
      (this.blurNode = B(0)),
      (this.rotationNode = B(new he())),
      (this.intensityNode = B(1)),
      this._initFns());
  }
  dispose() {
    this.map.dispose();
  }
  _initFns() {
    const {
      mapNode: e,
      mapSampler: t,
      blurNode: r,
      rotationNode: i,
      intensityNode: s,
    } = this;
    this.sampleColor = _`
			fn sampleBackground( direction: vec3f, uv: vec2f ) -> vec4f {

				let rotatedDir = ( ${i} * vec4f( direction, 0.0 ) ).xyz;
				let offsetDir = ${Ld}( rotatedDir, uv ) * 0.5 * ${r};
				let sampleDir = normalize( rotatedDir + offsetDir );

				let mapUv = ${Bi}( sampleDir );
				let col = textureSampleLevel( ${e}, ${t}, mapUv, 0 );

				return vec4f( ${s} * col.rgb, col.a );

			}
		`;
  }
}
const yn = new Ao(),
  bn = new Ro();
function wn(n) {
  return `${n.source.uuid}:${n.source.version}`;
}
function fh(n, e, t, r) {
  if (n[e].x + t > r) return -1;
  let s = t,
    a = 0,
    o = e;
  for (; s > 0;) {
    if (o >= n.length) return -1;
    ((a = Math.max(a, n[o].y)), (s -= n[o].width), o++);
  }
  return a;
}
function mh(n, e, t, r) {
  const i = e + r,
    s = [];
  let a = !1;
  for (let o = 0; o < n.length; o++) {
    const u = n[o],
      c = u.x + u.width;
    c <= e
      ? s.push(u)
      : u.x >= i
        ? (a || (s.push({ x: e, y: t, width: r }), (a = !0)), s.push(u))
        : (a || (s.push({ x: e, y: t, width: r }), (a = !0)),
          c > i && s.push({ x: i, y: u.y, width: c - i }));
  }
  (a || s.push({ x: e, y: t, width: r }), (n.length = 0));
  for (let o = 0; o < s.length; o++) {
    const u = s[o],
      c = n[n.length - 1];
    c && c.y === u.y && c.x + c.width === u.x
      ? (c.width += u.width)
      : n.push(u);
  }
}
function _n(n, e, t, r, i) {
  let s = 1 / 0,
    a = 0,
    o = -1;
  for (let u = 0; u < n.length; u++) {
    const c = fh(n, u, e, r);
    c >= 0 && c + t <= i && c < s && ((s = c), (a = n[u].x), (o = u));
  }
  return o === -1 ? null : (mh(n, a, s + t, e), { x: a, y: s });
}
class qu {
  get width() {
    return this.renderTarget.width;
  }
  get height() {
    return this.renderTarget.height;
  }
  get pageCount() {
    return this.renderTarget.depth;
  }
  get texture() {
    return this.renderTarget.texture;
  }
  constructor(e = {}) {
    ((this.renderTarget = new pc(1, 1, { depthBuffer: !1, depth: 1, ...e })),
      (this.texture.isArrayTexture = !0),
      (this.textureInfo = [new Ot()]),
      (this.hashes = []),
      (this.placements = []),
      (this.quadMesh = new fc(new mc())),
      (this.quadMesh.material.blending = Wi));
  }
  setTextures(e, t) {
    const r = t.map((d, p) => p);
    if (
      (r.sort((d, p) => (t[d].source.uuid < t[p].source.uuid ? -1 : 1)),
      (t = r.map((d) => t[d])),
      this._hashesMatch(t))
    ) {
      this._buildCallerTextureInfo(r);
      return;
    }
    let i = t.reduce((d, p) => Math.max(d, p.width, p.height), 1);
    i = Math.min(e.backend.device.limits.maxTextureDimension2D, i);
    const s = i,
      a = i,
      { renderTarget: o } = this,
      { placements: u, pageCount: c } = this._packTextures(t, s, a);
    (o.setSize(s, a, c),
      (this.texture.isArrayTexture = !0),
      this._renderTextures(e, t, u),
      (this.placements = u));
    const l = new Array(t.length);
    for (let d = 0, p = t.length; d < p; d++) {
      const f = wn(t[d]);
      l[d] = f;
    }
    ((this.hashes = l), this._buildCallerTextureInfo(r));
  }
  _buildCallerTextureInfo(e) {
    const t = new Array(e.length);
    for (let r = 0, i = e.length; r < i; r++) t[e[r]] = this.placements[r];
    this._buildTextureInfo(t);
  }
  dispose() {
    (this.renderTarget.dispose(), this.quadMesh.material.dispose());
  }
  _hashesMatch(e) {
    const t = this.hashes;
    if (t.length !== e.length) return !1;
    for (let r = 0, i = e.length; r < i; r++) if (t[r] !== wn(e[r])) return !1;
    return !0;
  }
  _packTextures(e, t, r) {
    const i = [];
    for (let u = 0, c = e.length; u < c; u++) {
      const l = e[u];
      i.push({ index: u, w: Math.min(l.width, t), h: Math.min(l.height, r) });
    }
    const s = i.sort((u, c) => c.h - u.h),
      a = new Array(e.length),
      o = [];
    for (let u = 0, c = s.length; u < c; u++) {
      const l = s[u];
      let d = null,
        p = -1;
      for (let f = 0; f < o.length; f++)
        if (((d = _n(o[f], l.w, l.h, t, r)), d)) {
          p = f;
          break;
        }
      if (!d) {
        const f = [{ x: 0, y: 0, width: t }];
        ((d = _n(f, l.w, l.h, t, r)), o.push(f), (p = o.length - 1));
      }
      a[l.index] = { x: d.x, y: d.y, w: l.w, h: l.h, page: p };
    }
    return { placements: a, pageCount: Math.max(o.length, 1) };
  }
  _buildTextureInfo(e) {
    const t = this.textureInfo;
    t.length = 0;
    for (let r = 0, i = e.length; r < i; r++) {
      const { x: s, y: a, w: o, h: u, page: c } = e[r],
        l = new Ot();
      ((l.x = (s & 65535) | ((a & 65535) << 16)),
        (l.y = (o & 65535) | ((u & 65535) << 16)),
        (l.z = c & 65535),
        (l.w = 0),
        t.push(l));
    }
    t.length === 0 && t.push(new Ot(0, 0, 0, 0));
  }
  _renderTextures(e, t, r) {
    const { quadMesh: i, renderTarget: s, width: a, height: o } = this,
      u = e.getRenderTarget(),
      c = e.toneMapping,
      l = e.autoClear,
      d = e.getScissorTest(),
      p = e.getClearAlpha();
    (e.getClearColor(yn),
      (e.toneMapping = Br),
      (e.autoClear = !1),
      e.setScissorTest(!0),
      e.setClearColor(0, 0));
    for (let f = 0, h = s.depth; f < h; f++)
      (s.viewport.set(0, 0, a, o),
        s.scissor.set(0, 0, a, o),
        e.setRenderTarget(s, f),
        e.clear());
    for (let f = 0, h = t.length; f < h; f++) {
      const { x: m, y: x, w: g, h: v, page: y } = r[f],
        $ = t[f];
      if (
        (s.viewport.set(m, x, g, v),
        s.scissor.set(m, x, g, v),
        e.setRenderTarget(s, y),
        $.isRenderTargetTexture)
      ) {
        const b = $.matrixAutoUpdate;
        (bn.copy($.matrix),
          $.matrix.identity(),
          ($.matrixAutoUpdate = !1),
          (i.material.map = $),
          i.render(e),
          ($.matrixAutoUpdate = b),
          $.matrix.copy(bn));
      } else {
        const b = $.clone();
        ((b.matrixAutoUpdate = !1),
          b.matrix.identity(),
          (i.material.map = b),
          i.render(e),
          b.dispose());
      }
    }
    (s.viewport.set(0, 0, a, o),
      s.scissor.set(0, 0, a, o),
      (i.material.map = null),
      e.setClearColor(yn, p),
      e.setScissorTest(d),
      (e.autoClear = l),
      e.setRenderTarget(u),
      (e.toneMapping = c));
  }
}
function gh(n) {
  let e = 0;
  if (n.byteLength !== 0) {
    const t = new Uint8Array(n);
    for (let r = 0; r < n.byteLength; r++) {
      const i = t[r];
      ((e = (e << 5) - e + i), (e |= 0));
    }
  }
  return e;
}
const fa = 6,
  xh = 11,
  vh = 0,
  yh = 1,
  bh = 2,
  wh = 3,
  _h = 4,
  Oe = new be(),
  Ie = new be(),
  $n = new he(),
  Kt = new gc(),
  Tn = new be(),
  Ke = new be(),
  $h = new be(0, 1, 0);
class Th {
  constructor() {
    const e = new et(new Float32Array(4), 1, 1);
    ((e.format = Xt),
      (e.type = jr),
      (e.wrapS = Si),
      (e.wrapT = Si),
      (e.generateMipmaps = !1),
      (e.minFilter = Ba),
      (e.magFilter = Ba),
      (this.tex = e),
      (this.count = 0));
  }
  updateFrom(e, t = []) {
    const r = this.tex,
      i = Math.max(e.length * fa, 1),
      s = Math.ceil(Math.sqrt(i));
    r.image.width !== s &&
      (r.dispose(),
      (r.image.data = new Float32Array(s * s * 4)),
      (r.image.width = s),
      (r.image.height = s));
    const a = r.image.data;
    for (let u = 0, c = e.length; u < c; u++) {
      const l = e[u],
        d = u * fa * 4;
      let p = 0;
      for (let h = 0; h < fa * 4; h++) a[d + h] = 0;
      (l.getWorldPosition(Ie),
        (a[d + p++] = Ie.x),
        (a[d + p++] = Ie.y),
        (a[d + p++] = Ie.z));
      let f = vh;
      if (
        (l.isRectAreaLight && l.isCircular
          ? (f = yh)
          : l.isSpotLight
            ? (f = bh)
            : l.isDirectionalLight || l.isSunLight
              ? (f = wh)
              : l.isPointLight && (f = _h),
        (a[d + p++] = f),
        (a[d + p++] = l.color.r),
        (a[d + p++] = l.color.g),
        (a[d + p++] = l.color.b),
        (a[d + p++] = l.intensity),
        l.getWorldQuaternion(Kt),
        l.isRectAreaLight)
      )
        (Oe.set(l.width, 0, 0).applyQuaternion(Kt),
          (a[d + p++] = Oe.x),
          (a[d + p++] = Oe.y),
          (a[d + p++] = Oe.z),
          p++,
          Ie.set(0, l.height, 0).applyQuaternion(Kt),
          (a[d + p++] = Ie.x),
          (a[d + p++] = Ie.y),
          (a[d + p++] = Ie.z),
          (a[d + p++] =
            Oe.cross(Ie).length() * (l.isCircular ? Math.PI / 4 : 1)));
      else if (l.isSpotLight) {
        const h = l.radius || 0;
        (Tn.setFromMatrixPosition(l.matrixWorld),
          Ke.setFromMatrixPosition(l.target.matrixWorld),
          $n.lookAt(Tn, Ke, $h),
          Kt.setFromRotationMatrix($n),
          Oe.set(1, 0, 0).applyQuaternion(Kt),
          (a[d + p++] = Oe.x),
          (a[d + p++] = Oe.y),
          (a[d + p++] = Oe.z),
          p++,
          Ie.set(0, 1, 0).applyQuaternion(Kt),
          (a[d + p++] = Ie.x),
          (a[d + p++] = Ie.y),
          (a[d + p++] = Ie.z),
          (a[d + p++] = Math.PI * h * h),
          (a[d + p++] = h),
          (a[d + p++] = l.decay),
          (a[d + p++] = l.distance),
          (a[d + p++] = Math.cos(l.angle)),
          (a[d + p++] = Math.cos(l.angle * (1 - l.penumbra))),
          (a[d + p++] = l.iesMap ? t.indexOf(l.iesMap) : -1));
      } else if (l.isPointLight) {
        const h = Oe.setFromMatrixPosition(l.matrixWorld);
        ((a[d + p++] = h.x),
          (a[d + p++] = h.y),
          (a[d + p++] = h.z),
          p++,
          (p += 4),
          (p += 1),
          (a[d + p++] = l.decay),
          (a[d + p++] = l.distance));
      } else if (l.isDirectionalLight) {
        const h = Oe.setFromMatrixPosition(l.matrixWorld),
          m = Ie.setFromMatrixPosition(l.target.matrixWorld);
        (Ke.subVectors(h, m).normalize(),
          (a[d + p++] = Ke.x),
          (a[d + p++] = Ke.y),
          (a[d + p++] = Ke.z));
      } else
        l.isSunLight &&
          (Ke.setFromMatrixPosition(l.matrixWorld).normalize(),
          (a[d + p++] = Ke.x),
          (a[d + p++] = Ke.y),
          (a[d + p++] = Ke.z));
      a[d + xh] = l.visibleToCameraRays ? 1 : 0;
    }
    this.count = e.length;
    const o = gh(a.buffer);
    return this.hash !== o ? ((this.hash = o), (r.needsUpdate = !0), !0) : !1;
  }
}
class ju extends Th {
  constructor() {
    (super(),
      (this.countNode = B(this.count, "uint")),
      (this.buffer = new P(
        new Float32Array(2 * Lt.getLength()),
        Lt.getLength(),
      )),
      (this.bufferNode = F(this.buffer, Lt).toReadOnly().setName("lights")),
      (this.iesAtlas = new qu({ type: Ae })),
      (this.iesProfilesNode = it(this.iesAtlas.texture)),
      (this.iesInfoNode = Ii(this.iesAtlas.textureInfo, "uvec4").setName(
        "iesInfo",
      )),
      this._initFns());
  }
  updateFrom(e, t) {
    const r = Array.from(new Set(t.map((l) => l.iesMap).filter((l) => l))),
      i = super.updateFrom(t, r);
    (this.iesAtlas.setTextures(e, r),
      (this.iesProfilesNode.value = this.iesAtlas.texture));
    const s = Lt.getLength(),
      a = this.count,
      o = Math.max(a, 2);
    this.buffer.array.length !== o * s &&
      (this.buffer.dispose(),
      (this.buffer = new P(new Float32Array(o * s), s)),
      (this.bufferNode.value = this.buffer));
    const u = this.tex.image.data;
    this.buffer.array.set(u.subarray(0, a * s));
    const c = new Int32Array(this.buffer.array.buffer);
    for (let l = 0; l < a; l++) {
      const d = l * s;
      ((c[d + 3] = Math.round(u[d + 3])),
        (c[d + 11] = Math.round(u[d + 11])),
        (c[d + 21] = Math.round(u[d + 21])));
    }
    return (
      (this.buffer.needsUpdate = !0),
      (this.countNode.value = this.count),
      i
    );
  }
  _initFns() {
    const {
        bufferNode: e,
        countNode: t,
        iesProfilesNode: r,
        iesInfoNode: i,
      } = this,
      s = $u(i, r, "sampleIesTexel");
    ((this.isLightVisibleToCamera = _`
			fn isLightVisibleToCamera( index: u32 ) -> bool {

				return ${e}[ index ].visibleToCameraRays != 0;

			}
		`),
      (this.getLightWeight = _`
			fn getLightWeight( index: u32, position: vec3f ) -> f32 {

				let light = ${e}[ index ];
				let power = ${Od}( light.color * light.intensity );
				if ( light.lightType == ${pn} ) {

					// the most any point on the spot's disc lights the position. Ies profiles are not
					// evaluated here
					let nearest = ${qd}( light, position );
					var attenuation = 1.0;
					if ( light.iesProfile < 0 ) {

						attenuation = ${gn}( light.coneCos, light.penumbraCos, nearest.x );

					}

					return power * attenuation * ${Na}( nearest.y, light.distance, light.decay );

				} else if ( light.lightType == ${mn} ) {

					// the point light's world position is packed into the u slot
					let dist = length( light.u - position );
					return power * ${Na}( dist, light.distance, light.decay );

				} else if ( light.lightType == ${fn} ) {

					return power;

				} else {

					let toLight = light.position - position;
					let distSq = dot( toLight, toLight );
					if ( distSq == 0.0 ) {

						return 0.0;

					}

					// area lights only emit from their front face, and the distance is held above the size
					// of the light so positions on or near it do not dominate
					let normal = normalize( cross( light.u, light.v ) );
					let cosTheta = dot( toLight, normal ) * inverseSqrt( distSq );
					return power * light.area * max( cosTheta, 0.0 ) / max( distSq, light.area );

				}

			}
		`),
      (this.getLightsWeight = _`
			fn getLightsWeight( position: vec3f ) -> f32 {

				var total = 0.0;
				for ( var i = 0u; i < ${t}; i ++ ) {

					total += ${this.getLightWeight}( i, position );

				}

				return total;

			}
		`),
      (this.selectLight = _`
			fn selectLight( position: vec3f, envWeight: f32, r: f32, selectionPdf: ptr<function, f32> ) -> u32 {

				let count = ${t};
				let totalWeight = ${this.getLightsWeight}( position ) + envWeight;
				if ( totalWeight <= 0.0 ) {

					*selectionPdf = 0.0;
					return 0u;

				}

				let targetWeight = r * totalWeight;
				var accumulated = 0.0;
				var lastWeighted = 0u;
				var index = count;
				for ( var i = 0u; i < count; i ++ ) {

					let lightWeight = ${this.getLightWeight}( i, position );
					accumulated += lightWeight;
					if ( lightWeight > 0.0 ) {

						lastWeighted = i;

					}

					if ( targetWeight < accumulated ) {

						index = i;
						break;

					}

				}

				// rounding can carry the target past the last light when there is no environment
				if ( index == count && envWeight <= 0.0 ) {

					index = lastWeighted;

				}

				var weight = envWeight;
				if ( index < count ) {

					weight = ${this.getLightWeight}( index, position );

				}

				*selectionPdf = weight / totalWeight;
				return index;

			}
		`),
      (this.randomLightSample = _`
			fn randomLightSample( lightIndex: u32, rayOrigin: vec3f, ruv: vec2f ) -> ${ft} {

				let light = ${e}[ lightIndex ];

				var result: ${ft};
				if ( light.lightType == ${pn} ) {

					result = ${Gd}( light, rayOrigin, ruv );

					let spotNormal = normalize( cross( light.u, light.v ) );
					let cosTheta = dot( result.direction, spotNormal );
					var spotAttenuation: f32;
					if ( light.iesProfile >= 0 ) {

						// half a texel of the profile's tile in the atlas
						let profileInfo = ${i}[ u32( light.iesProfile ) ];
						let texelInset = 0.5 / vec2f( vec2u( profileInfo.y & 0xFFFFu, profileInfo.y >> 16u ) );

						// tilt spans [ 0, 180 ]deg inset to the texel centers, twist covers [ 0, 359 ]deg and wraps
						let tiltAngle = mix( texelInset.x, 1.0 - texelInset.x, acos( cosTheta ) / PI );
						let twistAngle = ( atan2( dot( result.direction, light.v ), dot( result.direction, light.u ) ) + PI ) / ( 2.0 * PI ) + texelInset.y;
						let packedProfile = ( 1 << 26 ) | light.iesProfile;
						spotAttenuation = ${s}( vec2f( tiltAngle, twistAngle ), packedProfile, 0.0 ).r;

					} else {

						spotAttenuation = ${gn}( light.coneCos, light.penumbraCos, cosTheta );

					}

					result.emission *= spotAttenuation;

				} else if ( light.lightType == ${mn} ) {

					// the point light's world position is packed into the u slot
					let lightRay = light.u - rayOrigin;
					let lightDist = length( lightRay );
					let cutoffDistance = light.distance;
					var distanceFalloff = 1.0 / max( pow( lightDist, light.decay ), 0.01 );
					if ( cutoffDistance > 0.0 ) {

						let window = clamp( 1.0 - pow( lightDist / cutoffDistance, 4.0 ), 0.0, 1.0 );
						distanceFalloff *= window * window;

					}

					result.direction = normalize( lightRay );
					result.dist = lightDist;
					result.pdf = 1.0;
					result.emission = light.color * light.intensity * distanceFalloff;
					result.lightType = light.lightType;

				} else if ( light.lightType == ${fn} ) {

					// the directional light's direction is packed into the u slot
					result.dist = ${Vt};
					result.direction = light.u;
					result.pdf = 1.0;
					result.emission = light.color * light.intensity;
					result.lightType = light.lightType;

				} else {

					result = ${Vd}( light, rayOrigin, ruv );

				}

				return result;

			}
		`),
      (this.intersectLightAtIndex = _`
			fn intersectLightAtIndex( rayOrigin: vec3f, rayDirection: vec3f, index: u32, lightRec: ptr<function, ${ft}> ) -> bool {

				let light = ${e}[ index ];

				var u = light.u;
				var v = light.v;
				let normal = normalize( cross( u, v ) );

				// only front-facing area lights can be hit
				if ( dot( normal, rayDirection ) > 0.0 ) {

					u *= 1.0 / dot( u, u );
					v *= 1.0 / dot( v, v );

					var dist = - 1.0;
					if ( light.lightType == ${ss} ) {

						dist = ${Ud}( light.position, normal, u, v, rayOrigin, rayDirection );

					} else if ( light.lightType == ${ns} ) {

						dist = ${Hd}( light.position, normal, u, v, rayOrigin, rayDirection );

					}

					if ( dist > 0.0 ) {

						let cosTheta = dot( rayDirection, normal );
						lightRec.dist = dist;
						lightRec.pdf = ( dist * dist ) / ( light.area * cosTheta );
						lightRec.emission = light.color * light.intensity;
						lightRec.direction = rayDirection;
						lightRec.lightType = light.lightType;
						return true;

					}

				}

				return false;

			}
		`));
  }
  dispose() {
    (this.tex.dispose(), this.buffer.dispose(), this.iesAtlas.dispose());
  }
}
class ma extends xe {
  constructor() {
    const e = { globalId: Te, outputTarget: ke(new xt(1, 1)).toWriteOnly() },
      t = () =>
        e.outputTarget.value.isArrayTexture
          ? "globalId.xy, globalId.z"
          : "globalId.xy",
      r = _`
			fn compute( globalId: vec3u ) -> void {

				textureStore( ${e.outputTarget}, ${t}, vec4( 0, 0, 0, 1 ) );

			}
		`;
    (super(r(e)), this.defineUniformAccessors({ target: e.outputTarget }));
  }
}
const Sh = 0,
  Sn = 1;
class Xu {
  constructor(e) {
    ((this.renderer = e),
      (this.maxBounces = 15),
      (this.frameBudget = 25e4),
      (this.maxTransparentBounces = 15),
      (this.maxSubsurfaceBounces = 256),
      (this.lowResMode = !1),
      (this.maxSamples = 0),
      (this.asyncCompile = !1),
      (this.compiling = !1),
      (this.timing = { count: 0, frameTime: 0, frameBudget: 0 }),
      (this._renderTask = null),
      (this._compileState = new WeakMap()),
      (this._timestampUIDs = null),
      (this._timingFrame = !1),
      (this.outputTarget = rr("Output #0")),
      (this.prevOutputTarget = rr("Output #1")),
      (this.sampleCountTarget = ji("Sample Count")),
      (this.sampleCountClearKernel = new ma().setWorkgroupSize(8, 8, 1)),
      (this.outputTargetClearKernel = new ma().setWorkgroupSize(8, 8, 1)),
      (this.auxTargetClearKernel = new ma().setWorkgroupSize(8, 8, 1)),
      (this.auxTarget = null),
      (this._auxPlaceholder = ir()));
  }
  setAccumulateAux(e) {
    var t;
    if (!!this.auxTarget !== e) {
      if (
        ((t = this.auxTarget) == null || t.dispose(),
        (this.auxTarget = null),
        e)
      ) {
        const { width: r, height: i } = this.outputTarget;
        ((this.auxTarget = ir("Auxiliary Images")),
          this.auxTarget.setSize(r, i, tt));
      }
      this.reset();
    }
  }
  setRandom(e) {}
  setBVHData(e) {}
  setTextures(e) {}
  setMaterial(e) {}
  setFilterGlossy(e) {}
  setClamping(e, t) {}
  setEnvironment(e, t, r) {}
  setLights(e) {}
  setBackground(e, t, r, i) {}
  *compileKernels(e) {
    const { renderer: t, _compileState: r } = this;
    if (!this.asyncCompile || !t.compileComputeAsync) return;
    const i = e.map((a) => a.kernel),
      s = i.filter((a) => !r.has(a));
    for (
      s.length > 0 &&
      ((this.compiling = !0),
      yield,
      s.forEach((a) => r.set(a, Sh)),
      t
        .compileComputeAsync(s)
        .catch(() => {})
        .finally(() => {
          s.forEach((a) => r.set(a, Sn));
        }));
      i.some((a) => r.get(a) !== Sn);
    )
      ((this.compiling = !0), yield);
    this.compiling = !1;
  }
  rebuild() {
    this._renderTask = null;
  }
  setSize(e, t) {
    var s;
    ((e = Math.ceil(e)), (t = Math.ceil(t)));
    const { width: r, height: i } = this.outputTarget;
    return r === e && i === t
      ? !1
      : (this.outputTarget.dispose(),
        this.prevOutputTarget.dispose(),
        this.sampleCountTarget.dispose(),
        (this.outputTarget = this.outputTarget.clone()),
        (this.prevOutputTarget = this.outputTarget.clone()),
        (this.sampleCountTarget = this.sampleCountTarget.clone()),
        this.outputTarget.setSize(e, t),
        this.prevOutputTarget.setSize(e, t),
        this.sampleCountTarget.setSize(e, t),
        (s = this.auxTarget) == null || s.setSize(e, t, tt),
        this.reset(),
        !0);
  }
  getSize(e) {
    const { width: t, height: r } = this.outputTarget;
    return ((e.x = t), (e.y = r), e);
  }
  getPreviewPixelBudget() {
    return this.frameBudget;
  }
  update() {
    const { renderer: e } = this;
    if (!e.initialized) return;
    this._renderTask || (this._renderTask = this.createRenderTask());
    const t = e.backend.trackTimestamp && !this._timingFrame;
    ((this._timestampUIDs = t ? [] : null),
      this._renderTask.next(),
      t &&
        this._timestampUIDs.length > 0 &&
        this._measureFrameTime(this._timestampUIDs),
      (this._timestampUIDs = null));
  }
  dispatch(e, t) {
    var i;
    const { renderer: r } = this;
    (r.compute(e.kernel, t),
      (i = this._timestampUIDs) == null ||
        i.push(r.backend.getTimestampUID(e.kernel)));
  }
  async _measureFrameTime(e) {
    const { renderer: t, timing: r, frameBudget: i } = this,
      { backend: s } = t;
    ((this._timingFrame = !0),
      await t.resolveTimestampsAsync(xc.COMPUTE),
      (this._timingFrame = !1),
      e.every((a) => s.hasTimestampQuery(a)) &&
        ((r.frameTime = e.reduce((a, o) => a + s.getTimestamp(o), 0)),
        (r.frameBudget = i),
        r.count++));
  }
  *createRenderTask() {}
  async getSampleCountsAsync() {
    return { min: 0, max: 0, avg: 0 };
  }
  resetSeed() {}
  reset() {
    const {
      renderer: e,
      outputTargetClearKernel: t,
      sampleCountClearKernel: r,
      outputTarget: i,
      prevOutputTarget: s,
      sampleCountTarget: a,
    } = this;
    if (!e.initialized) return;
    const { width: o, height: u } = i,
      c = t.getDispatchSize(o, u);
    if (
      ((t.target = i),
      e.compute(t.kernel, c),
      (t.target = s),
      e.compute(t.kernel, c),
      (r.target = a),
      e.compute(r.kernel, c),
      this.auxTarget)
    ) {
      const { auxTargetClearKernel: l } = this;
      ((l.target = this.auxTarget),
        e.compute(l.kernel, l.getDispatchSize(o, u, tt)));
    }
    this._renderTask = null;
  }
  dispose() {
    var e;
    (this.outputTarget.dispose(),
      this.prevOutputTarget.dispose(),
      this.sampleCountTarget.dispose(),
      this.sampleCountClearKernel.dispose(),
      this.outputTargetClearKernel.dispose(),
      this.auxTargetClearKernel.dispose(),
      (e = this.auxTarget) == null || e.dispose(),
      this._auxPlaceholder.dispose(),
      (this._renderTask = null));
  }
}
const ga = new $e();
class Ih extends Xu {
  constructor(e) {
    (super(e),
      (this.envInfo = new Vu()),
      (this._completedSamples = 0),
      (this._tileProgress = 0),
      (this.kernel = new ch().setWorkgroupSize(8, 8, 1)),
      (this.kernel.envInfo = this.envInfo),
      (this.backgroundInfo = new Gu()),
      (this.kernel.backgroundInfo = this.backgroundInfo),
      (this.lightsInfo = new ju()),
      (this.kernel.lightsInfo = this.lightsInfo));
  }
  resetSeed() {
    this.kernel.seed = 0;
  }
  reset() {
    (super.reset(), (this._completedSamples = 0), (this._tileProgress = 0));
  }
  async getSampleCountsAsync() {
    if (this.lowResMode) return { min: 0, max: 0, avg: 0 };
    const e = this._completedSamples,
      t = this._tileProgress;
    return { min: t === 1 ? e + 1 : e, max: e + 1, avg: e + t };
  }
  setBVHData(e) {
    ((this.kernel.context.bvhData = e), this.rebuild());
  }
  rebuild() {
    (super.rebuild(), (this.kernel.needsUpdate = !0), this.reset());
  }
  setRandom(e) {
    ((this.kernel.context.random = e),
      (this.kernel.needsUpdate = !0),
      this.reset());
  }
  setMaterial(e) {
    ((this.kernel.material = e.getData()),
      (this.kernel.needsUpdate = !0),
      this.reset());
  }
  setFilterGlossy(e) {
    ((this.kernel.filterGlossy = e === 0 ? Nu : 1 / e), this.reset());
  }
  setClamping(e, t) {
    ((this.kernel.clampDirect = e),
      (this.kernel.clampIndirect = t),
      this.reset());
  }
  setEnvironment(e) {
    this.envInfo.updateFrom(e);
  }
  setLights(e) {
    (this.lightsInfo.updateFrom(this.renderer, e), this.reset());
  }
  setMultipleImportanceSampling(e) {
    ((this.kernel.misEnabled = e ? 1 : 0), this.reset());
  }
  setEnvironmentParams(e, t) {
    const { envInfo: r } = this,
      i = new he().makeRotationFromEuler(t).invert();
    (r.rotationNode.value.setFromMatrix4(i), (r.intensityNode.value = e));
  }
  setBackground(e) {
    const { backgroundInfo: t } = this;
    (t.dispose(), (t.map = e));
  }
  setBackgroundParams(e, t, r) {
    const { backgroundInfo: i } = this,
      s = new he().makeRotationFromEuler(t).invert();
    (i.rotationNode.value.copy(s), (i.intensity = e), (i.blur = r));
  }
  setTransmissiveBackground(e) {
    ((this.kernel.transmissiveBackground = e), this.reset());
  }
  *createRenderTask() {
    const {
        renderer: e,
        kernel: t,
        maxBounces: r,
        maxTransparentBounces: i,
        maxSubsurfaceBounces: s,
        outputTarget: a,
        sampleCountTarget: o,
        lowResMode: u,
      } = this,
      c = new $e();
    ((t.outputTarget = a),
      (t.sampleCountTarget = o),
      (t.maxBounces = r),
      (t.maxTransparentBounces = i),
      (t.maxSubsurfaceBounces = s),
      yield* this.compileKernels([t]));
    let l = 0;
    for (;;) {
      if (
        ((t.maxSamples = this.maxSamples),
        (t.auxTarget = this.auxTarget ?? this._auxPlaceholder),
        (t.accumulateAux = this.auxTarget ? 1 : 0),
        this.maxSamples !== 0 && l >= this.maxSamples)
      ) {
        yield;
        continue;
      }
      this.getSize(ga);
      const d = u
        ? 1
        : Math.max(1, Math.ceil((ga.x * ga.y) / this.frameBudget));
      ((c.x = Math.ceil(Math.sqrt(d))), (c.y = Math.ceil(d / c.x)));
      const p = this.lowResMode ? 1 : c.x * c.y;
      let f = 0;
      const h = t.tileSize;
      u ? this.getSize(h) : this.getSize(h).divide(c).ceil();
      const m = t.getDispatchSize(h.x, h.y);
      ((t.seed += 1),
        e.copyTextureToTexture(this.outputTarget, this.prevOutputTarget),
        ([this.outputTarget, this.prevOutputTarget] = [
          this.prevOutputTarget,
          this.outputTarget,
        ]),
        (t.prevOutputTarget = this.prevOutputTarget),
        (t.outputTarget = this.outputTarget));
      for (let x = 0; x < c.x; x++)
        for (let g = 0; g < c.y; g++)
          (t.offset.set(x, g).multiply(h),
            this.dispatch(t, m),
            (f = Math.min(f + 1, p)),
            (this._completedSamples = l),
            (this._tileProgress = f / p),
            yield);
      l++;
    }
  }
  dispose() {
    (super.dispose(),
      this.envInfo.dispose(),
      this.lightsInfo.dispose(),
      this.kernel.dispose());
  }
}
class Ch extends Q {
  constructor(e, t, r = []) {
    (super(e, t), (this.dependencies = r));
  }
  setup(e) {
    for (const t of this.dependencies) t.build(e);
    super.setup(e);
  }
}
const Yu = {
    throughputColor: "vec3f",
    currentBounce: "uint",
    resultColor: "vec4f",
    emission: "vec3f",
    scatterPdf: "float",
    scatterColor: "vec3f",
    minPdf: "float",
    origin: "vec3f",
    isFullyTransmissive: "uint",
    direction: "vec3f",
    side: "float",
    normal: "vec3f",
    objectIndex: "int",
    barycoord: "vec3f",
    pixelIndex: "uint",
    indices: "vec3u",
    seed: "uint",
    lightDirection: "vec3f",
    lightPdf: "float",
    lightEmission: "vec3f",
    lightDist: "float",
    lightBsdf: "vec3f",
    lightBsdfPdf: "float",
    rayIntersectionIndex: "int",
    shadowRayIntersectionIndex: "int",
    lightType: "int",
    dist: "float",
    alphaDepth: "uint",
    rayStart: "float",
    maxDist: "float",
    dispersionWavelength: "float",
    auxAlbedo: "uint",
    auxNormal: "uint",
    subsurfaceBounces: "uint",
    walkPending: "uint",
    mediumScattered: "uint",
  },
  st = new Ch({ ...Yu, medium: ar.name }, "RayData", [ar]),
  kh = new Q(Yu).getLength();
st.getLength = () => kh + ar.getLength();
const sr = new Q(
    {
      origin: "vec3f",
      pixelIndex: "uint",
      direction: "vec3f",
      rngIndex: "uint",
      seed: "uint",
      maxDist: "float",
      _alignment0: "uint",
      _alignment1: "uint",
    },
    "TraceQueuedRay",
  ),
  Ji = new Q(
    {
      barycoord: "vec3f",
      objectIndex: "int",
      position: "vec3f",
      dist: "float",
      normal: "vec3f",
      side: "float",
      indices: "vec3u",
    },
    "TraceResult",
  ),
  ds = new Q(
    { objectIndex: "int", skippedOcclusion: "float", occlusion: "float" },
    "ShadowTraceResult",
  ),
  tr = 0,
  hs = 1,
  xa = 2,
  ps = 0,
  Mi = 1,
  Ku = 0,
  Di = 1,
  Ur = 2;
class Bh extends xe {
  constructor() {
    const e = {
        rayDataStorage: F(new P(1, 1), st),
        pixelQueue: F(new P(1, 1), "uint"),
        targetDimensions: B(new $e()),
        frameBudget: B(0, "uint"),
        globalId: Te,
      },
      t = _`
			fn compute( targetDimensions: vec2u, frameBudget: u32, globalId: vec3u ) -> void {

				let rayDataStorage = &${e.rayDataStorage};
				let pixelQueue = &${e.pixelQueue};

				if ( globalId.x >= targetDimensions.x || globalId.y >= targetDimensions.y ) {

					return;

				}

				let rayCount = min( frameBudget, arrayLength( rayDataStorage ) );
				let pixelCount = targetDimensions.x * targetDimensions.y;
				if ( globalId.x == 0u && globalId.y == 0u ) {

					pixelQueue[ ${Ku}u ] = 0u;
					pixelQueue[ ${Di}u ] = select( 0u, pixelCount - rayCount, pixelCount >= rayCount );

				}

				let pixelHash = ( globalId.x << 16 ) | globalId.y;
				let pixelIndex = globalId.x + globalId.y * targetDimensions.x;
				if ( pixelIndex < rayCount ) {

					rayDataStorage[ pixelIndex ].pixelIndex = pixelHash;
					rayDataStorage[ pixelIndex ].resultColor = vec4f( 0.0 );
					rayDataStorage[ pixelIndex ].throughputColor = vec3f( 0.0 );
					rayDataStorage[ pixelIndex ].objectIndex = - 1;
					rayDataStorage[ pixelIndex ].alphaDepth = 0u;
					rayDataStorage[ pixelIndex ].rayIntersectionIndex = - 1;
					rayDataStorage[ pixelIndex ].shadowRayIntersectionIndex = - 1;

				} else {

					pixelQueue[ ${Ur}u + pixelIndex - rayCount ] = pixelHash;

				}

			}
		`;
    (super(t(e)), this.defineUniformAccessors(e));
  }
}
class Mh extends xe {
  constructor() {
    const e = {
        envInfo: { value: null },
        backgroundInfo: { value: null },
        lightsInfo: { value: null },
        prevOutputTarget: ke(rr()).toReadOnly(),
        outputTarget: ke(rr()).toWriteOnly(),
        sampleCountTarget: ke(ji()).toReadWrite(),
        auxTarget: ke(ir()).toReadWrite(),
        misEnabled: B(1, "uint"),
        rayCount: B(0, "uint"),
        maxBounces: B(5, "uint"),
        clampDirect: B(0),
        clampIndirect: B(10),
        transmissiveBackground: B(ls),
        accumulateAux: B(0, "uint"),
        rayDataStorage: F(new P(1, 1), st),
        rayIntersectionsStorage: F(new P(1, 1), Ji),
        shadowRayIntersectionsStorage: F(new P(1, 1), ds),
        globalId: Te,
      },
      t = me("envInfo.value.totalSumNode", e),
      r = me("envInfo.value.intensityNode", e),
      i = me("envInfo.value.sampleColor", e),
      s = me("envInfo.value.sampleDir", e),
      a = me("envInfo.value.getDirPdf", e),
      o = me("envInfo.value.getWeight", e),
      u = me("backgroundInfo.value.sampleColor", e),
      c = me("lightsInfo.value.countNode", e),
      l = oe("lightsInfo.value.randomLightSample", e),
      d = oe("lightsInfo.value.intersectLightAtIndex", e),
      p = oe("lightsInfo.value.getLightWeight", e),
      f = oe("lightsInfo.value.getLightsWeight", e),
      h = oe("lightsInfo.value.selectLight", e),
      m = oe("lightsInfo.value.isLightVisibleToCamera", e),
      x = _`

			fn compute(
				// settings
				misEnabled: u32,
				rayCount: u32,
				maxBounces: u32,
				clampDirect: f32,
				clampIndirect: f32,
				transmissiveBackground: u32,
				accumulateAux: u32,

				globalId: vec3u
			) -> void {

				let rayDataStorage = &${e.rayDataStorage};
				let rayIntersectionsStorage = &${e.rayIntersectionsStorage};
				let shadowRayIntersectionsStorage = &${e.shadowRayIntersectionsStorage};

				// bound by "rayCount" rather than the pool length. See MaterialKernel
				let index = globalId.x;
				if ( index >= rayCount ) {

					return;

				}

				// skip slots that have never spawned a ray
				// whole structs are read from the buffer, not the pointer alias, which Safari fails to compile
				let input = ${e.rayDataStorage}[ index ];
				if ( input.rayIntersectionIndex < 0 ) {

					return;

				}

				let indexUV = vec2u( input.pixelIndex >> 16, input.pixelIndex & 0xFFFF );
				${Ht}( indexUV, input.seed, input.currentBounce + input.alphaDepth + input.subsurfaceBounces );

				// one-sample NEE chooses between the analytic lights and the environment, matched with
				// the megakernel
				let envActive = ${t} > 0.0 && ${r} > 0.0;
				let lightsCount = ${c};
				var envWeight = 0.0;
				if ( envActive ) {

					envWeight = ${o}();

				}

				var resultColor = input.resultColor;
				var throughputColor = input.throughputColor;

				// added last, since a camera ray miss overwrites the pixel with the background
				var lightHits = vec3f( 0.0 );
				var cameraHitLight = false;

				// resolve the previous surface's NEE shadow ray (pre-scatter throughput). The index
				// is negative when no shadow ray was enqueued last frame
				if ( input.shadowRayIntersectionIndex >= 0 && input.lightPdf > 0.0 ) {

					let shadowHit = ${e.shadowRayIntersectionsStorage}[ u32( input.shadowRayIntersectionIndex ) ];
					let occluded = shadowHit.objectIndex >= 0;
					if ( ! occluded ) {

						// env + area lights are also found by bsdf rays, so MIS-weight them. Punctual lights, and lights
						// past the bounce limit, take full weight. Bsdf rays stopped by faces the shadow ray skipped can't
						// find the light, so their share of the weight moves to the light sample
						let isMISWeighted = ${Cu}( input.lightType ) && input.currentBounce < maxBounces;
						let misWeight = select( 1.0, mix( ${_t}( input.lightPdf, input.lightBsdfPdf ), 1.0, shadowHit.skippedOcclusion ), isMISWeighted );
						let directLight = throughputColor * input.lightEmission * input.lightBsdf * misWeight * ( 1.0 - shadowHit.occlusion ) / input.lightPdf;
						let contribution = ${ve}( directLight, input.currentBounce, clampDirect, clampIndirect );
						resultColor += vec4f( contribution, 0.0 );

					}

				}

				// emission gathered at the previous surface (pre-scatter throughput). Found light clamps
				// at the depth of the segment that found it, as in Cycles, so one less than the current
				let emission = ${ve}( throughputColor * input.emission, max( input.currentBounce, 1u ) - 1u, clampDirect, clampIndirect );
				resultColor += vec4f( emission, 0.0 );

				// reconstruct the scatter record staged by MaterialKernel
				var scatterRec: ${Et};
				scatterRec.color = input.scatterColor;
				scatterRec.pdf = input.scatterPdf;

				// the bounce limit, russian roulette, and terminating scatter checks all ran in
				// MaterialKernel, which stages a zeroed pdf and skips the bounce trace when they fire
				var isTerminated = all( throughputColor == vec3f( 0.0 ) ) || input.currentBounce >= maxBounces || ${as}( scatterRec );

				// apply the scatter across the traced segment, including the weight of a medium walk
				if ( ! isTerminated ) {

					throughputColor *= scatterRec.color / scatterRec.pdf;

				}

				let isWalking = ! isTerminated && input.walkPending != 0u;
				if ( isWalking ) {

					// the walk hasn't reached a surface yet, so there's no hit to stage. Clear what was
					// resolved and let MediumKernel accumulate the walk's weight
					rayDataStorage[ index ].emission = vec3f( 0.0 );
					rayDataStorage[ index ].lightPdf = 0.0;
					rayDataStorage[ index ].shadowRayIntersectionIndex = - 1;
					rayDataStorage[ index ].scatterColor = vec3f( 1.0 );
					rayDataStorage[ index ].scatterPdf = 1.0;

				} else if ( ! isTerminated ) {

					let hitResult = ${e.rayIntersectionsStorage}[ u32( input.rayIntersectionIndex ) ];
					let didHit = hitResult.objectIndex >= 0;
					let surfaceDist = select( ${Vt}, hitResult.dist, didHit );

					// NEE's total weight at the vertex this segment left, for MIS. Camera segments have none,
					// and neither do scatter events in a medium
					let isMISWeighted = misEnabled != 0u && input.currentBounce > 0u && input.mediumScattered == 0u;
					var lightTotalWeight = 0.0;
					if ( isMISWeighted ) {

						lightTotalWeight = ${f}( input.origin ) + envWeight;

					}

					// forward hits on area lights along the traced segment, which starts "rayStart" along the ray.
					// Camera rays only see visibleToCameraRays lights, at full weight
					for ( var li = 0u; li < lightsCount; li ++ ) {

						if ( input.currentBounce == 0u && ! ${m}( li ) ) {

							continue;

						}

						var lightRec: ${ft};
						if ( ${d}( input.origin, input.direction, li, &lightRec ) && lightRec.dist > input.rayStart && lightRec.dist < input.rayStart + surfaceDist ) {

							var misWeight = 1.0;
							if ( isMISWeighted ) {

								let selectionPdf = ${p}( li, input.origin ) / lightTotalWeight;
								misWeight = ${_t}( input.scatterPdf, lightRec.pdf * selectionPdf );

							}

							lightHits += ${ve}( lightRec.emission * throughputColor * misWeight, input.currentBounce, clampDirect, clampIndirect );
							cameraHitLight = cameraHitLight || input.currentBounce == 0u;

						}

					}

					if ( didHit ) {

						// stage the hit for MaterialKernel
						rayDataStorage[ index ].barycoord = hitResult.barycoord;
						rayDataStorage[ index ].normal = hitResult.normal;
						rayDataStorage[ index ].side = hitResult.side;
						rayDataStorage[ index ].indices = hitResult.indices;
						rayDataStorage[ index ].objectIndex = hitResult.objectIndex;
						rayDataStorage[ index ].dist = hitResult.dist;

						// next event estimation: choose one light or the environment by its estimated
						// contribution. MaterialKernel evaluates the bsdf and enqueues the shadow ray.
						var lightPdf = 0.0;
						if ( misEnabled != 0u ) {

							let ruv = ${rs}( ${xu} );
							var selectionPdf = 0.0;
							let lightIndex = ${h}( hitResult.position, envWeight, ruv.x, &selectionPdf );
							if ( selectionPdf > 0.0 ) {

								var lightRec: ${ft};
								if ( envActive && lightIndex == lightsCount ) {

									// the environment, sampled from its CDF, as a light of kind ENVIRONMENT
									let envSample = ${s}( ruv.yz );
									lightRec.direction = envSample.direction;
									lightRec.emission = envSample.color;
									lightRec.pdf = envSample.pdf;
									lightRec.dist = ${Vt};
									lightRec.lightType = ${os};

								} else {

									lightRec = ${l}( lightIndex, hitResult.position, ruv.yz );

								}

								lightPdf = lightRec.pdf * selectionPdf;
								rayDataStorage[ index ].lightDirection = lightRec.direction;
								rayDataStorage[ index ].lightEmission = lightRec.emission;
								rayDataStorage[ index ].lightDist = lightRec.dist;
								rayDataStorage[ index ].lightType = lightRec.lightType;

							}

						}

						rayDataStorage[ index ].lightPdf = lightPdf;

					} else {

						// the segment escaped the scene: gather the environment for opaque paths, or
						// the background for camera segments and fully transmissive paths
						if ( input.currentBounce > 0u && input.isFullyTransmissive == 0u ) {

							var misWeight = 1.0;
							if ( isMISWeighted && envActive ) {

								// match the env pdf scaling used by the NEE selection so the two estimators balance
								let envPdf = ${a}( input.direction ) * envWeight / lightTotalWeight;
								misWeight = ${_t}( input.scatterPdf, envPdf );

							}

							let environment = ${i}( input.direction ).rgb * throughputColor * misWeight;
							let contribution = ${ve}( environment, input.currentBounce, clampDirect, clampIndirect );
							resultColor += vec4f( contribution, 0.0 );

						} else {

							// hit the background
							// support multiple transparent background blending techniques
							let rng = ${Je}( ${mu} );
							let bg = ${u}( input.direction, rng );
							if ( input.currentBounce == 0u ) {

								// sample the background directly if this is the primary ray
								let background = ${ve}( bg.a * bg.rgb, input.currentBounce, clampDirect, clampIndirect );
								resultColor = vec4f( background, bg.a );

							} else {

								// transmissive ray handling
								let env = ${i}( input.direction );
								let avg = saturate( dot( throughputColor, vec3f( 1.0 / 3.0 ) ) );
								let transparency = ( 1.0 - bg.a ) * avg;

								var misWeight = 1.0;
								if ( misEnabled != 0u && envActive ) {

									let envPdf = ${a}( input.direction );
									misWeight = ${_t}( input.scatterPdf, envPdf );

								}

								if ( transmissiveBackground == ${Uu}u ) {

									// display the env map through transmissive surfaces
									let background = ${ve}( env.rgb * throughputColor * misWeight, input.currentBounce, clampDirect, clampIndirect );
									resultColor = vec4f(
										resultColor.rgb + background,
										1.0,
									);

								} else if ( transmissiveBackground == ${Hu}u ) {

									// fade the background by the throughput color average
									let background = ${ve}( bg.a * bg.rgb * throughputColor * misWeight, input.currentBounce, clampDirect, clampIndirect );
									resultColor = vec4f(
										resultColor.rgb + background,
										1.0 - transparency,
									);

								} else {

									// fade the background by the throughput color average, mixing in env lighting
									var light = mix( env.rgb, bg.rgb, bg.a ) * misWeight;
									let background = ${ve}( light * throughputColor, input.currentBounce, clampDirect, clampIndirect );
									resultColor = vec4f(
										resultColor.rgb + background,
										1.0 - transparency,
									);

								}

							}

						}

						isTerminated = true;

					}

				}

				// visible lights are opaque against a transparent background
				resultColor += vec4f( lightHits, 0.0 );
				if ( cameraHitLight ) {

					resultColor.a = 1.0;

				}

				// the color rows are stored top down to match a rasterized render target
				let colorIndex = vec2u( indexUV.x, textureDimensions( ${e.outputTarget} ).y - 1u - indexUV.y );
				let storedSamples = textureLoad( ${e.sampleCountTarget}, indexUV ).r & ${Wr}u;

				if ( isTerminated ) {

					// blend the finished sample into the output and free the slot for a new camera ray
					let sampleCount = storedSamples + 1;
					let prevColor = textureLoad( ${e.prevOutputTarget}, colorIndex );
					let blendedColor = ${Su}( prevColor, resultColor, 1.0 / f32( sampleCount ) );
					textureStore( ${e.sampleCountTarget}, indexUV, vec4( ${cs}u | sampleCount ) );
					textureStore( ${e.outputTarget}, colorIndex, blendedColor );

					// the auxiliary images are blended the same way, in the same row order
					if ( accumulateAux != 0u ) {

						var auxPacked: vec3u;
						for ( var layer = 0u; layer < ${tt}u; layer ++ ) {

							auxPacked[ layer ] = textureLoad( ${e.auxTarget}, colorIndex, layer ).r;

						}

						let albedo = unpack4x8unorm( input.auxAlbedo ).rgb;
						let normal = unpack4x8snorm( input.auxNormal ).xyz;
						auxPacked = ${au}( auxPacked, albedo, normal, 1.0 / f32( sampleCount ) );
						for ( var layer = 0u; layer < ${tt}u; layer ++ ) {

							textureStore( ${e.auxTarget}, colorIndex, layer, vec4u( auxPacked[ layer ] ) );

						}

					}

					rayDataStorage[ index ].objectIndex = - 1;

				} else {

					// show the path so far, which the first sample overwrites
					if ( storedSamples == 0u ) {

						textureStore( ${e.outputTarget}, colorIndex, resultColor );

					}

					rayDataStorage[ index ].resultColor = resultColor;
					rayDataStorage[ index ].throughputColor = throughputColor;

				}

			}
		`;
    (super(x(e)), this.defineUniformAccessors(e));
  }
}
class Dh extends xe {
  constructor() {
    const e = {
        material: { value: null },
        seed: B(0, "uint"),
        targetDimensions: B(new $e()),
        maxSamples: B(0, "uint"),
        rayCount: B(0, "uint"),
        filterGlossy: B(1),
        maxTransparentBounces: B(5, "uint"),
        maxBounces: B(5, "uint"),
        sampleCountTarget: ke(ji()).toReadWrite(),
        rayDataStorage: F(new P(1, 1), st),
        rayQueue: F(new P(1, 1), sr),
        shadowRayQueue: F(new P(1, 1), sr),
        queueCounters: F(new P(1, 1), "uint").toAtomic(),
        pixelQueue: F(new P(1, 1), "uint").toAtomic(),
        globalId: Te,
      },
      t = _e("bvhData.fns.getCameraRay"),
      r = _e("bvhData.fns.sampleTrianglePoint"),
      i = _e("bvhData.fns.getSurfaceRecord"),
      s = oe("material.value.bsdfSample", e),
      a = oe("material.value.bsdfEvalPdf", e),
      o = Fe("bvhData.storage.materials"),
      u = Fe("bvhData.storage.transforms"),
      c = _`

			fn compute(
				seed: u32,
				targetDimensions: vec2u,
				maxSamples: u32,
				rayCount: u32,
				filterGlossy: f32,
				maxTransparentBounces: u32,
				maxBounces: u32,

				globalId: vec3u
			) -> void {

				let rayDataStorage = &${e.rayDataStorage};
				let rayQueue = &${e.rayQueue};
				let shadowRayQueue = &${e.shadowRayQueue};
				let queueCounters = &${e.queueCounters};
				let pixelQueue = &${e.pixelQueue};

				// bound by "rayCount" rather than the pool length. The dispatch rounds up to the
				// workgroup size and those extra slots hold a zeroed pixel index
				let index = globalId.x;
				if ( index >= rayCount ) {

					return;

				}

				// whole structs are read from the buffer, not the pointer alias, which Safari fails to compile
				let input = ${e.rayDataStorage}[ index ];
				if ( input.objectIndex < 0 ) {

					// the slot's path has terminated: recycle the pixel through the overflow queue and
					// generate a fresh camera ray
					var pixelIndex = input.pixelIndex;
					let elementCount = atomicLoad( &pixelQueue[ ${Di}u ] );
					if ( elementCount > 0u ) {

						// TODO: If we've pulled off a pixel that's already finished we currently just
						// write a no-op ray, wasting a frame. It may be better to iterate over a few
						// points in the queue to see if we can find one we can use.
						let queueIndex = atomicAdd( &pixelQueue[ ${Ku}u ], 1u ) % elementCount;
						pixelIndex = atomicExchange( &pixelQueue[ ${Ur}u + queueIndex ], pixelIndex );

					}

					let indexUV = vec2u( pixelIndex >> 16, pixelIndex & 0xFFFF );

					// skip the pixel if it has hit the sample limit
					let combinedField = textureLoad( ${e.sampleCountTarget}, indexUV ).r;
					let samples = ( ${Wr}u & combinedField );
					let isComplete = maxSamples != 0u && samples >= maxSamples;

					if ( isComplete ) {

						rayDataStorage[ index ].pixelIndex = pixelIndex;
						rayDataStorage[ index ].rayIntersectionIndex = - 1;
						rayDataStorage[ index ].shadowRayIntersectionIndex = - 1;
						return;

					}

					${Ht}( indexUV, seed + samples, 0 );

					let uv = vec2f( indexUV ) / vec2f( targetDimensions );
					let jitteredUv = uv + ${Je}( ${fu} ) / vec2f( targetDimensions );
					var ray: ${O};
					if ( ! ${t}( jitteredUv, vec2f( targetDimensions ), &ray ) ) {

						// the camera declined the pixel, so leave the slot dormant for this round. With a
						// sample cap the pixel counts as finished, since it will never take a sample
						// TODO: same as above - this work is a bit wasteful and leaves slots empty for
						// a frame. Is it possible to quickly skip rays outside the mask or are finished?
						if ( maxSamples != 0u ) {

							textureStore( ${e.sampleCountTarget}, indexUV, vec4( ( combinedField & ~${Wr}u ) | maxSamples ) );

						}

						rayDataStorage[ index ].pixelIndex = pixelIndex;
						rayDataStorage[ index ].rayIntersectionIndex = - 1;
						rayDataStorage[ index ].shadowRayIntersectionIndex = - 1;
						return;

					}

					ray.direction = normalize( ray.direction );

					let rayIndex = atomicAdd( &queueCounters[ ${tr}u ], 1u );
					rayQueue[ rayIndex ].origin = ray.origin;
					rayQueue[ rayIndex ].direction = ray.direction;
					rayQueue[ rayIndex ].pixelIndex = pixelIndex;
					rayQueue[ rayIndex ].rngIndex = 0u;
					rayQueue[ rayIndex ].seed = seed + samples;
					rayQueue[ rayIndex ].maxDist = ray.maxDist;

					rayDataStorage[ index ].origin = ray.origin;
					rayDataStorage[ index ].direction = ray.direction;
					rayDataStorage[ index ].pixelIndex = pixelIndex;
					rayDataStorage[ index ].seed = seed + samples;
					rayDataStorage[ index ].currentBounce = 0u;
					rayDataStorage[ index ].throughputColor = vec3f( 1.0 );
					rayDataStorage[ index ].resultColor = vec4f( 0.0, 0.0, 0.0, 1.0 );
					rayDataStorage[ index ].scatterColor = vec3f( 1.0 );
					rayDataStorage[ index ].scatterPdf = 1.0;
					rayDataStorage[ index ].minPdf = 1.0;
					rayDataStorage[ index ].isFullyTransmissive = 1u;
					rayDataStorage[ index ].emission = vec3f( 0.0 );
					rayDataStorage[ index ].lightPdf = 0.0;
					rayDataStorage[ index ].alphaDepth = 0u;
					rayDataStorage[ index ].rayStart = 0.0;
					rayDataStorage[ index ].maxDist = ray.maxDist;
					rayDataStorage[ index ].rayIntersectionIndex = i32( rayIndex );
					rayDataStorage[ index ].shadowRayIntersectionIndex = - 1;
					rayDataStorage[ index ].dispersionWavelength = - mix( ${Qi}.0, ${Zi}.0, ${Wt}( ${yu} ) );
					rayDataStorage[ index ].auxAlbedo = 0u;
					rayDataStorage[ index ].auxNormal = 0u;
					rayDataStorage[ index ].subsurfaceBounces = 0u;
					rayDataStorage[ index ].walkPending = 0u;
					rayDataStorage[ index ].mediumScattered = 0u;
					rayDataStorage[ index ].medium.inside = 0u;

					// write the active params & dispatched flag
					textureStore( ${e.sampleCountTarget}, indexUV, vec4( ${lh}u | ${cs}u | samples ) );

				} else if ( input.walkPending == 0u ) {

					// evaluate the surface staged by LogicKernel. Paths still walking a medium have none
					let indexUV = vec2u( input.pixelIndex >> 16, input.pixelIndex & 0xFFFF );
					${Ht}( indexUV, input.seed, input.currentBounce + input.alphaDepth + input.subsurfaceBounces );

					// the medium the path is in, which the bsdf sample may enter or exit
					var medium = ${Bu}( input.medium );
					let segmentInMedium = medium.inside;

					let objectInfo = ${u}[ u32( input.objectIndex ) ];
					var materialInfo = ${o}[ objectInfo.materialIndex ];

					// a matte surface hit by the camera ray renders as a fully transparent
					let isMatte = materialInfo.matte != 0 && input.currentBounce == 0u;
					if ( isMatte ) {

						rayDataStorage[ index ].resultColor = vec4f( 0.0 );
						rayDataStorage[ index ].throughputColor = vec3f( 0.0 );
						rayDataStorage[ index ].emission = vec3f( 0.0 );
						rayDataStorage[ index ].lightPdf = 0.0;
						rayDataStorage[ index ].shadowRayIntersectionIndex = - 1;
						return;

					}

					// apply per-object colors
					materialInfo.color *= objectInfo.color.rgb;
					materialInfo.opacity *= objectInfo.color.a;

					var vertexData = ${r}( input.barycoord, input.indices );
					vertexData.normal = normalize( transpose( objectInfo.inverseMatrixWorld ) * vertexData.normal );
					vertexData.tangent = vec4f( ( objectInfo.matrixWorld * vec4f( vertexData.tangent.xyz, 0.0 ) ).xyz, vertexData.tangent.w );
					vertexData.position = objectInfo.matrixWorld * vertexData.position;

					let view = - input.direction;

					// blur glossy surfaces after low-probability bounces to suppress fireflies,
					// from the Cycles "filter glossy" approach in integrator/surface_shader.h
					let blurRoughness = sqrt( clamp( 1.0 - filterGlossy * input.minPdf, 0.0, 1.0 ) ) * 0.5;

					var surface = ${i}( materialInfo, vertexData, input.side, input.normal, view, blurRoughness );

					// Stochastically pass through partially transparent surfaces by re-enqueueing
					// the ray at the hit point, advancing the alpha depth but not the bounce count.
					let passesThrough = ${Wt}( ${_u} ) > surface.opacity;
					if ( passesThrough ) {

						// out of transparent bounces, so stop rather than shading a surface that
						// should be invisible. A zeroed throughput terminates in LogicKernel.
						if ( input.alphaDepth >= maxTransparentBounces ) {

							rayDataStorage[ index ].throughputColor = vec3f( 0.0 );
							rayDataStorage[ index ].emission = vec3f( 0.0 );
							rayDataStorage[ index ].lightPdf = 0.0;
							rayDataStorage[ index ].shadowRayIntersectionIndex = - 1;
							return;

						}

						let alphaOrigin = ${zt}( vertexData.position.xyz, input.direction, input.normal );
						if ( segmentInMedium ) {

							// inside a medium, MediumKernel walks on past the surface, from the surface
							rayDataStorage[ index ].walkPending = 1u;
							rayDataStorage[ index ].origin = alphaOrigin;
							rayDataStorage[ index ].rayStart = 0.0;

						} else {

							let alphaIndex = atomicAdd( &queueCounters[ ${tr}u ], 1u );
							rayQueue[ alphaIndex ].origin = alphaOrigin;
							rayQueue[ alphaIndex ].direction = input.direction;
							rayQueue[ alphaIndex ].pixelIndex = input.pixelIndex;
							rayQueue[ alphaIndex ].rngIndex = input.currentBounce + input.alphaDepth + 1u + input.subsurfaceBounces;
							rayQueue[ alphaIndex ].seed = input.seed;
							// the origin advanced to the hit point, so the remaining budget shrinks by the
							// distance already traced
							rayQueue[ alphaIndex ].maxDist = max( input.maxDist - input.dist, 0.0 );
							rayDataStorage[ index ].rayIntersectionIndex = i32( alphaIndex );

							// the ray keeps its origin, and only the queued traversal starts past the surface
							rayDataStorage[ index ].rayStart = input.rayStart + input.dist;

						}

						// the surface is skipped, so no scatter or emission is staged for LogicKernel.
						// "pdf" is left alone so the previous scatter still weights the forward MIS,
						// and "bsdf" matches it so applying the scatter leaves the throughput as is.
						rayDataStorage[ index ].alphaDepth = input.alphaDepth + 1u;
						rayDataStorage[ index ].emission = vec3f( 0.0 );
						rayDataStorage[ index ].scatterColor = vec3f( input.scatterPdf );
						rayDataStorage[ index ].lightPdf = 0.0;
						rayDataStorage[ index ].shadowRayIntersectionIndex = - 1;
						return;

					}

					// apply the hero wavelength to dispersive surfaces, folding the spectral weight
					// into the throughput at the path's first dispersive interaction
					var throughputColor = input.throughputColor;
					let isDispersive = materialInfo.dispersion > 0.0 && surface.ior > 1.0 && surface.transmission > 0.0 && ! surface.thinWall;
					if ( isDispersive ) {

						let wavelength = abs( input.dispersionWavelength );
						${zu}( &surface, materialInfo.dispersion, wavelength );
						if ( input.dispersionWavelength < 0.0 ) {

							rayDataStorage[ index ].dispersionWavelength = wavelength;
							throughputColor *= ${Ou}( wavelength );
							rayDataStorage[ index ].throughputColor = throughputColor;

						}

					}

					// attenuate the light transmitted through the volume when exiting a backface so
					// the surface's emission and NEE resolve against the attenuated throughput. MediumKernel
					// already applied a scattering medium's transmittance
					if ( input.side < 0.0 && materialInfo.transmission > 0.0 && ! segmentInMedium ) {

						throughputColor *= ${Lu}( input.dist, materialInfo.attenuationColor, materialInfo.attenuationDistance );
						rayDataStorage[ index ].throughputColor = throughputColor;

					}

					// sample the next bounce direction and stage the scatter state for LogicKernel
					var scatterRec = ${s}( view, surface );
					let newBounce = input.currentBounce + 1u;

					// The first surface the path scatters off fills the denoiser's auxiliary images. Until one is
					// found the last mirror or transmission hit stands in, for paths that reach the environment.
					// The albedo is tinted by the throughput of the surfaces looked past to reach it. The packed
					// albedo's alpha marks the surface found
					let auxFound = unpack4x8unorm( input.auxAlbedo ).a != 0.0;
					if ( ! auxFound ) {

						let isAuxSurface = ${iu}( surface, scatterRec );
						let auxAlbedo = saturate( throughputColor * surface.color );
						rayDataStorage[ index ].auxAlbedo = pack4x8unorm( vec4f( auxAlbedo, select( 0.0, 1.0, isAuxSurface ) ) );
						rayDataStorage[ index ].auxNormal = pack4x8snorm( vec4f( surface.normal, 0.0 ) );

					}

					// decide termination now so finished paths skip the bounce trace entirely - a
					// zeroed pdf reads as a terminating scatter in LogicKernel, which still resolves
					// the surface's emission and NEE before freeing the slot
					var isTerminated = newBounce >= maxBounces || all( scatterRec.color == vec3f( 0.0 ) ) || ${as}( scatterRec );

					// russian roulette early out:
					// Matches Cycles path_state_continuation_probability in integrator/path_state.h
					if ( ! isTerminated && newBounce >= 3u ) {

						let rrThroughput = throughputColor * scatterRec.color / scatterRec.pdf;
						let rrProb = saturate( sqrt( max( max( rrThroughput.r, rrThroughput.g ), rrThroughput.b ) ) );
						isTerminated = rrProb <= 0.0 || ${Wt}( ${vu} ) > rrProb;
						if ( ! isTerminated ) {

							// fold the survival boost into the scatter color so LogicKernel's
							// throughput update applies it without a separate division
							scatterRec.color /= rrProb;

						}

					}

					// Write the ray storage content here since things like the emissive value is read
					// in the logic kernel on the subsequent frame.
					rayDataStorage[ index ].scatterColor = scatterRec.color;
					rayDataStorage[ index ].scatterPdf = select( scatterRec.pdf, 0.0, isTerminated );
					rayDataStorage[ index ].minPdf = min( input.minPdf, scatterRec.pdf );
					rayDataStorage[ index ].isFullyTransmissive = input.isFullyTransmissive & select( 0u, 1u, scatterRec.isTransmissive );
					rayDataStorage[ index ].emission = surface.emission;
					rayDataStorage[ index ].currentBounce = newBounce;
					rayDataStorage[ index ].mediumScattered = 0u;

					// As in "KHR_materials_scatter", the surface bsdf is the medium's boundary: refracting out
					// ends the walk, reflecting continues it
					if ( segmentInMedium && u32( input.objectIndex ) == medium.object && input.side < 0.0 && scatterRec.isTransmissive ) {

						medium.inside = false;

					}

					// refracting into a front face of a scattering material starts a random walk inside it
					if ( scatterRec.isTransmissive && ! surface.thinWall && input.side > 0.0 ) {

						let entered = ${Mu}( materialInfo, u32( input.objectIndex ) );
						if ( entered.inside ) {

							medium = entered;

						}

					}

					// keep the medium the path left or entered
					if ( segmentInMedium || medium.inside ) {

						// a whole struct is written to the buffer, not through the pointer alias, which Safari fails to compile
						${e.rayDataStorage}[ index ].medium = ${Xd}( medium );

					}

					// the NEE shadow ray below still resolves the surface's direct light, so only
					// the bounce segment is skipped for finished paths. Inside a medium, MediumKernel walks it
					if ( ! isTerminated && medium.inside ) {

						rayDataStorage[ index ].walkPending = 1u;
						rayDataStorage[ index ].origin = ${zt}( vertexData.position.xyz, scatterRec.direction, input.normal );
						rayDataStorage[ index ].direction = scatterRec.direction;
						rayDataStorage[ index ].rayStart = 0.0;

					} else if ( ! isTerminated ) {

						let rayIndex = atomicAdd( &queueCounters[ ${tr}u ], 1u );
						rayQueue[ rayIndex ].origin = ${zt}( vertexData.position.xyz, scatterRec.direction, input.normal );
						rayQueue[ rayIndex ].direction = scatterRec.direction;
						rayQueue[ rayIndex ].pixelIndex = input.pixelIndex;
						rayQueue[ rayIndex ].rngIndex = newBounce + input.alphaDepth + input.subsurfaceBounces;
						rayQueue[ rayIndex ].seed = input.seed;
						rayQueue[ rayIndex ].maxDist = 0.0;
						rayDataStorage[ index ].rayIntersectionIndex = i32( rayIndex );

						rayDataStorage[ index ].origin = rayQueue[ rayIndex ].origin;
						rayDataStorage[ index ].direction = scatterRec.direction;
						rayDataStorage[ index ].rayStart = 0.0;

					}

					// evaluate the bsdf toward the light LogicKernel selected and enqueue the shadow ray.
					// the light pdf will be 0 if NEE is disabled.
					var lightPdf = input.lightPdf;
					if ( lightPdf > 0.0 ) {

						let evalRec = ${a}( view, input.lightDirection, surface );
						if ( evalRec.pdf > 0.0 ) {

							rayDataStorage[ index ].lightBsdf = evalRec.color;
							rayDataStorage[ index ].lightBsdfPdf = evalRec.pdf;

							let shadowIndex = atomicAdd( &queueCounters[ ${hs}u ], 1u );
							shadowRayQueue[ shadowIndex ].origin = ${zt}( vertexData.position.xyz, input.lightDirection, input.normal );
							shadowRayQueue[ shadowIndex ].direction = input.lightDirection;
							shadowRayQueue[ shadowIndex ].pixelIndex = input.pixelIndex;
							shadowRayQueue[ shadowIndex ].rngIndex = input.currentBounce + input.alphaDepth + input.subsurfaceBounces;
							shadowRayQueue[ shadowIndex ].seed = input.seed;
							shadowRayQueue[ shadowIndex ].maxDist = input.lightDist * ( 1.0 - ${Iu} );
							rayDataStorage[ index ].shadowRayIntersectionIndex = i32( shadowIndex );

						} else {

							lightPdf = 0.0;

						}

					}

					if ( lightPdf <= 0.0 ) {

						rayDataStorage[ index ].lightPdf = 0.0;
						rayDataStorage[ index ].shadowRayIntersectionIndex = - 1;

					}

				}

			}
		`;
    (super(c(e)), this.defineUniformAccessors(e));
  }
}
class Ph extends xe {
  constructor() {
    const e = {
        rayQueue: F(new P(1, 1), sr),
        queueCounters: F(new P(1, 1), "uint"),
        rayIntersectionsStorage: F(new P(1, 1), Ji),
        globalId: Te,
      },
      t = Fe("bvhData.fns.raycastFirstHit.outputType"),
      r = Fe("bvhData.fns.raycastFirstHit"),
      i = _`

			fn compute( globalId: vec3u ) -> void {

				let rayQueue = &${e.rayQueue};
				let queueCounters = &${e.queueCounters};
				let rayIntersectionsStorage = &${e.rayIntersectionsStorage};

				let index = globalId.x;
				if ( index >= queueCounters[ ${tr}u ] ) {

					return;

				}

				// whole structs are read from the buffer, not the pointer alias, which Safari fails to compile
				let queuedRay = ${e.rayQueue}[ index ];
				let indexUV = vec2u( queuedRay.pixelIndex >> 16, queuedRay.pixelIndex & 0xFFFF );
				${Ht}( indexUV, queuedRay.seed, queuedRay.rngIndex );

				let ray = Ray( queuedRay.origin, queuedRay.direction, queuedRay.maxDist );
				var hitResult: ${t};
				if ( ${r}( ray, &hitResult ) ) {

					rayIntersectionsStorage[ index ].barycoord = hitResult.barycoord;
					rayIntersectionsStorage[ index ].objectIndex = i32( hitResult.objectIndex );
					rayIntersectionsStorage[ index ].position = ray.origin + ray.direction * hitResult.dist;
					rayIntersectionsStorage[ index ].dist = hitResult.dist;
					rayIntersectionsStorage[ index ].normal = hitResult.normal.xyz;
					rayIntersectionsStorage[ index ].side = hitResult.side;
					rayIntersectionsStorage[ index ].indices = hitResult.indices.xyz;

				} else {

					rayIntersectionsStorage[ index ].objectIndex = - 1;

				}

			}
		`;
    (super(i(e)), this.defineUniformAccessors(e));
  }
}
class Rh extends xe {
  constructor() {
    const e = {
        shadowRayQueue: F(new P(1, 1), sr),
        queueCounters: F(new P(1, 1), "uint"),
        shadowRayIntersectionsStorage: F(new P(1, 1), ds),
        globalId: Te,
      },
      t = Fe("bvhData.fns.raycastFirstHit.outputType"),
      r = Fe("bvhData.fns.raycastShadow"),
      i = _`

			fn compute( globalId: vec3u ) -> void {

				let shadowRayQueue = &${e.shadowRayQueue};
				let queueCounters = &${e.queueCounters};
				let shadowRayIntersectionsStorage = &${e.shadowRayIntersectionsStorage};

				let index = globalId.x;
				if ( index >= queueCounters[ ${hs}u ] ) {

					return;

				}

				// whole structs are read from the buffer, not the pointer alias, which Safari fails to compile
				let queuedRay = ${e.shadowRayQueue}[ index ];
				let indexUV = vec2u( queuedRay.pixelIndex >> 16, queuedRay.pixelIndex & 0xFFFF );
				${Ht}( indexUV, queuedRay.seed, queuedRay.rngIndex );

				let ray = Ray( queuedRay.origin, queuedRay.direction, queuedRay.maxDist );
				var hitResult: ${t};
				let occluded = ${r}( ray, &hitResult );
				shadowRayIntersectionsStorage[ index ].objectIndex = select( - 1, i32( hitResult.objectIndex ), occluded );
				shadowRayIntersectionsStorage[ index ].skippedOcclusion = hitResult.skippedOcclusion;
				shadowRayIntersectionsStorage[ index ].occlusion = hitResult.occlusion;

			}
		`;
    (super(i(e)), this.defineUniformAccessors(e));
  }
}
class Ah extends xe {
  constructor() {
    const e = {
        maxSubsurfaceBounces: B(256, "uint"),
        stepsPerPass: B(16, "uint"),
        rayCount: B(0, "uint"),
        rayDataStorage: F(new P(1, 1), st),
        mediumQueue: F(new P(1, 1), "uint"),
        rayIntersectionsStorage: F(new P(1, 1), Ji),
        globalId: Te,
      },
      t = Fe("bvhData.fns.raycastFirstHit.outputType"),
      r = Fe("bvhData.fns.raycastFirstHit"),
      i = _`

			fn compute( maxSubsurfaceBounces: u32, stepsPerPass: u32, rayCount: u32, globalId: vec3u ) -> void {

				let rayDataStorage = &${e.rayDataStorage};
				let mediumQueue = &${e.mediumQueue};
				let rayIntersectionsStorage = &${e.rayIntersectionsStorage};

				if ( globalId.x >= mediumQueue[ ${ps}u ] ) {

					return;

				}

				let index = mediumQueue[ ${Mi}u + globalId.x ];
				// whole structs are read from the buffer, not the pointer alias, which Safari fails to compile
				let input = ${e.rayDataStorage}[ index ];
				let medium = ${Bu}( input.medium );

				let indexUV = vec2u( input.pixelIndex >> 16, input.pixelIndex & 0xFFFF );
				${Ht}( indexUV, input.seed, input.currentBounce + input.alphaDepth + input.subsurfaceBounces );

				var ray = Ray( input.origin, input.direction, 0.0 );
				var weight = input.scatterColor;
				var subsurfaceBounces = input.subsurfaceBounces;
				var hasScattered = false;
				var isFinished = false;
				var isTerminated = false;

				for ( var i = 0u; i < stepsPerPass; i ++ ) {

					// only trace up to the sampled scatter event
					let channelPdf = ${Du}( input.throughputColor * weight, medium.albedo );
					let scatterDist = ${Pu}( medium, channelPdf, ${Je}( ${bu} ) );
					ray.maxDist = scatterDist;

					var hitResult: ${t};
					let didHit = ${r}( ray, &hitResult );
					let surfaceDist = select( ${Vt}, hitResult.dist, didHit );

					let scattered = scatterDist < surfaceDist;
					let segmentDist = select( surfaceDist, scatterDist, scattered );
					let transmittance = exp( - medium.extinction * segmentDist );
					let distancePdf = dot( channelPdf, ${Ru}( medium, segmentDist, scattered ) );
					if ( distancePdf <= 0.0 ) {

						isTerminated = true;
						break;

					}

					if ( ! scattered ) {

						// reaching the surface, weighted by the chance of not scattering before it
						weight *= transmittance / distancePdf;

						// The hit fills the ray results from the back, by the walk's medium queue position, while the
						// traced rays fill them from the front. A path slot walking a medium queued no ray this round,
						// so the two ranges never exceed the slot count or overlap
						let resultIndex = rayCount - 1u - globalId.x;
						rayIntersectionsStorage[ resultIndex ].barycoord = hitResult.barycoord;
						// a walk that leaves without hitting anything is a miss, as in the trace kernel
						rayIntersectionsStorage[ resultIndex ].objectIndex = select( - 1, i32( hitResult.objectIndex ), didHit );
						rayIntersectionsStorage[ resultIndex ].position = ray.origin + ray.direction * hitResult.dist;
						rayIntersectionsStorage[ resultIndex ].dist = hitResult.dist;
						rayIntersectionsStorage[ resultIndex ].normal = hitResult.normal.xyz;
						rayIntersectionsStorage[ resultIndex ].side = hitResult.side;
						rayIntersectionsStorage[ resultIndex ].indices = hitResult.indices.xyz;
						rayDataStorage[ index ].rayIntersectionIndex = i32( resultIndex );

						isFinished = true;
						break;

					}

					weight *= medium.albedo * medium.extinction * transmittance / distancePdf;
					ray.origin += ray.direction * scatterDist;
					ray.direction = ${Tu}( ray.direction, medium.anisotropy, ${Je}( ${wu} ) );
					hasScattered = true;

					// capped separately from bounces, and ends once the throughput is negligible
					subsurfaceBounces ++;
					let throughput = input.throughputColor * weight / input.scatterPdf;
					if ( subsurfaceBounces >= maxSubsurfaceBounces || max( max( throughput.r, throughput.g ), throughput.b ) < ${ku} ) {

						isTerminated = true;
						break;

					}

					${_i}();

				}

				// a zeroed pdf terminates the path in LogicKernel
				rayDataStorage[ index ].scatterColor = weight;
				rayDataStorage[ index ].scatterPdf = select( input.scatterPdf, 0.0, isTerminated );
				rayDataStorage[ index ].origin = ray.origin;
				rayDataStorage[ index ].direction = ray.direction;
				rayDataStorage[ index ].subsurfaceBounces = subsurfaceBounces;
				rayDataStorage[ index ].walkPending = select( 1u, 0u, isFinished || isTerminated );
				if ( hasScattered ) {

					rayDataStorage[ index ].mediumScattered = 1u;
					rayDataStorage[ index ].isFullyTransmissive = 0u;

				}

			}
		`;
    (super(i(e)), this.defineUniformAccessors(e));
  }
}
class Nh extends xe {
  constructor() {
    const e = {
        rayCount: B(0, "uint"),
        rayDataStorage: F(new P(1, 1), st).toReadOnly(),
        mediumQueue: F(new P(1, 1), "uint").toAtomic(),
        globalId: Te,
      },
      t = _`

			fn compute( rayCount: u32, globalId: vec3u ) -> void {

				let rayDataStorage = &${e.rayDataStorage};
				let mediumQueue = &${e.mediumQueue};

				let index = globalId.x;
				if ( index >= rayCount ) {

					return;

				}

				if ( rayDataStorage[ index ].walkPending != 0u && rayDataStorage[ index ].objectIndex >= 0 ) {

					let queueIndex = atomicAdd( &mediumQueue[ ${ps}u ], 1u );
					atomicStore( &mediumQueue[ ${Mi}u + queueIndex ], index );

				}

			}
		`;
    (super(t(e)), this.defineUniformAccessors(e));
  }
}
class va extends xe {
  constructor(e = tr, t = 64) {
    const r = {
        queueCounters: F(new P(1, 1), "uint").toAtomic(),
        outputDispatch: F(new No(3, 1), "u32").setName("outputDispatch"),
      },
      i = _`
			fn compute() -> void {

				let queueCounters = &${r.queueCounters};
				let outputDispatch = &${r.outputDispatch};

				let queueLength = atomicLoad( &queueCounters[ ${e}u ] );
				outputDispatch[ 0 ] = ( queueLength + ${t - 1}u ) / ${t}u;
				outputDispatch[ 1 ] = 1u;
				outputDispatch[ 2 ] = 1u;

			}
		`;
    (super(i(r)), this.defineUniformAccessors(r));
  }
}
class Fh extends xe {
  constructor() {
    const e = {
        rayDataStorage: F(new P(1, 1), st),
        pixelQueue: F(new P(1, 1), "uint").toAtomic(),
        start: B(0, "uint"),
        end: B(0, "uint"),
        addingSlots: B(0, "uint"),
        globalId: Te,
      },
      t = _`
			fn compute( start: u32, end: u32, addingSlots: u32, globalId: vec3u ) -> void {

				let rayDataStorage = &${e.rayDataStorage};
				let pixelQueue = &${e.pixelQueue};

				let index = start + globalId.x;
				if ( index >= end ) {

					return;

				}

				if ( addingSlots == 0u ) {

					// slots being removed hand their pixel back before the pool is discarded
					let queueIndex = atomicAdd( &pixelQueue[ ${Di}u ], 1u );
					atomicStore( &pixelQueue[ ${Ur}u + queueIndex ], rayDataStorage[ index ].pixelIndex );

				} else {

					// the pool never exceeds the pixel count, so the queue holds enough for every new slot
					let previousCount = atomicSub( &pixelQueue[ ${Di}u ], 1u );
					rayDataStorage[ index ].pixelIndex = atomicLoad( &pixelQueue[ ${Ur}u + previousCount - 1u ] );
					rayDataStorage[ index ].resultColor = vec4f( 0.0 );
					rayDataStorage[ index ].throughputColor = vec3f( 0.0 );
					rayDataStorage[ index ].objectIndex = - 1;
					rayDataStorage[ index ].alphaDepth = 0u;
					rayDataStorage[ index ].rayIntersectionIndex = - 1;
					rayDataStorage[ index ].shadowRayIntersectionIndex = - 1;

				}

			}
		`;
    (super(t(e)), this.defineUniformAccessors(e));
  }
}
class Eh extends xe {
  constructor(e = {}) {
    const { type: t = "u32" } = e,
      r = { globalId: Te, outputTarget: F(new No(1, 1), t) },
      i = _`
			fn compute( globalId: vec3u ) -> void {

				${r.outputTarget}[ globalId.x ] = 0;

			}
		`;
    (super(i(r)), this.defineUniformAccessors({ target: r.outputTarget }));
  }
}
class Lh extends xe {
  constructor(e) {
    const t = {
        source: F(new P(1, 1), e).toReadOnly(),
        target: F(new P(1, 1), e),
        count: B(0, "uint"),
        globalId: Te,
      },
      r = _`
			fn compute( count: u32, globalId: vec3u ) -> void {

				let index = globalId.x;
				if ( index >= count ) {

					return;

				}

				${t.target}[ index ] = ${t.source}[ index ];

			}
		`;
    (super(r(t)), this.defineUniformAccessors(t));
  }
}
const zh = 0,
  Oh = 1,
  Wh = 2,
  Uh = 3,
  Hh = 4,
  In = 5,
  Vh = 4294967296,
  Qu = new Q(
    {
      minSamples: { type: "uint", atomic: !0 },
      maxSamples: { type: "uint", atomic: !0 },
      totalLo: { type: "uint", atomic: !0 },
      totalHi: { type: "uint", atomic: !0 },
      pixelCount: { type: "uint", atomic: !0 },
    },
    "SampleCounters",
  );
class Gh extends xe {
  constructor() {
    const e = { counters: F(new P(1, 1), Qu) },
      t = _`
			fn compute() -> void {

				atomicStore( &${e.counters}[ 0 ].minSamples, 0xFFFFFFFFu );
				atomicStore( &${e.counters}[ 0 ].maxSamples, 0u );
				atomicStore( &${e.counters}[ 0 ].totalLo, 0u );
				atomicStore( &${e.counters}[ 0 ].totalHi, 0u );
				atomicStore( &${e.counters}[ 0 ].pixelCount, 0u );

			}
		`;
    (super(t(e)), this.defineUniformAccessors(e));
  }
}
class qh extends xe {
  constructor() {
    const e = {
        globalId: Te,
        counters: F(new P(1, 1), Qu),
        sampleCountTarget: ke(new xt(1, 1)).toReadOnly(),
      },
      t = _`
			fn compute( globalId: vec3u ) -> void {

				let targetDimensions = textureDimensions( ${e.sampleCountTarget} );
				if ( globalId.x >= targetDimensions.x || globalId.y >= targetDimensions.y ) {

					return;

				}

				// pixels without a camera ray aren't part of the image, so skip rather than count zero
				let combinedField = textureLoad( ${e.sampleCountTarget}, globalId.xy ).r;
				if ( ( combinedField & ${cs}u ) == 0u ) {

					return;

				}

				let samples = combinedField & ${Wr}u;

				atomicMin( &${e.counters}[ 0 ].minSamples, samples );
				atomicMax( &${e.counters}[ 0 ].maxSamples, samples );
				atomicAdd( &${e.counters}[ 0 ].pixelCount, 1u );

				// the sum overflowed if it came out smaller than the value already there, so carry
				// the wrap into "totalHi"
				let previousTotal = atomicAdd( &${e.counters}[ 0 ].totalLo, samples );
				if ( previousTotal + samples < previousTotal ) {

					atomicAdd( &${e.counters}[ 0 ].totalHi, 1u );

				}

			}
		`;
    (super(t(e)), this.defineUniformAccessors(e));
  }
}
const jh = 134217728,
  Cn = Math.floor(jh / (st.getLength() * 4)),
  Xh = 5;
class kn extends Xu {
  constructor(e) {
    (super(e),
      (this.seed = 0),
      (this.mediumStepsPerPass = 16),
      (this.envInfo = new Vu()),
      (this.backgroundInfo = new Gu()),
      (this.lightsInfo = new ju()),
      (this.rayCount = 0),
      (this.rayDataStorage = null),
      (this.rayQueue = null),
      (this.shadowRayQueue = null),
      (this.queueCounters = new P(new Uint32Array(xa), 1)),
      (this.queueCounters.name = "Queue Counters"),
      (this.rayIntersectionsStorage = null),
      (this.shadowRayIntersectionsStorage = null),
      (this.mediumQueue = null),
      (this.pixelQueue = null),
      (this.sampleCountersStorage = new P(new Uint32Array(In), In)),
      (this.sampleCountersStorage.name = "Sample Counters"),
      (this._samplesPromise = null),
      (this.populatePixelIndicesKernel = new Bh().setWorkgroupSize(8, 8, 1)),
      (this.logicKernel = new Mh().setWorkgroupSize(64, 1, 1)),
      (this.materialKernel = new Dh().setWorkgroupSize(64, 1, 1)),
      (this.traceRayKernel = new Ph().setWorkgroupSize(64, 1, 1)),
      (this.traceShadowRayKernel = new Rh().setWorkgroupSize(64, 1, 1)),
      (this.mediumKernel = new Ah().setWorkgroupSize(64, 1, 1)),
      (this.queueMediumWalksKernel = new Nh().setWorkgroupSize(64, 1, 1)),
      (this.rayDispatchConverter = new va(tr).setWorkgroupSize(1, 1, 1)),
      (this.shadowDispatchConverter = new va(hs).setWorkgroupSize(1, 1, 1)),
      (this.mediumDispatchConverter = new va(ps).setWorkgroupSize(1, 1, 1)),
      (this.primeSampleCountersKernel = new Gh().setWorkgroupSize(1, 1, 1)),
      (this.tallySampleCountsKernel = new qh().setWorkgroupSize(8, 8, 1)),
      (this.resetSlotsKernel = new Fh().setWorkgroupSize(64, 1, 1)),
      (this.copyRayDataKernel = new Lh(st).setWorkgroupSize(64, 1, 1)),
      (this.logicKernel.envInfo = this.envInfo),
      (this.logicKernel.backgroundInfo = this.backgroundInfo),
      (this.logicKernel.lightsInfo = this.lightsInfo),
      (this.zeroDispatchKernel = new Eh().setWorkgroupSize(1, 1, 1)));
  }
  resetSeed() {
    this.seed = 0;
  }
  reset() {
    (super.reset(), (this._samplesPromise = null));
  }
  setBVHData(e) {
    ((this.materialKernel.context.bvhData = e),
      (this.materialKernel.needsUpdate = !0),
      (this.traceRayKernel.context.bvhData = e),
      (this.traceRayKernel.needsUpdate = !0),
      (this.traceShadowRayKernel.context.bvhData = e),
      (this.traceShadowRayKernel.needsUpdate = !0),
      (this.mediumKernel.context.bvhData = e),
      (this.mediumKernel.needsUpdate = !0),
      this.reset());
  }
  rebuild() {
    (super.rebuild(), (this.materialKernel.needsUpdate = !0), this.reset());
  }
  setRandom(e) {
    ((this.logicKernel.context.random = e),
      (this.logicKernel.needsUpdate = !0),
      (this.materialKernel.context.random = e),
      (this.materialKernel.needsUpdate = !0),
      (this.traceRayKernel.context.random = e),
      (this.traceRayKernel.needsUpdate = !0),
      (this.traceShadowRayKernel.context.random = e),
      (this.traceShadowRayKernel.needsUpdate = !0),
      (this.mediumKernel.context.random = e),
      (this.mediumKernel.needsUpdate = !0),
      this.reset());
  }
  setMaterial(e) {
    ((this.materialKernel.material = e.getData()),
      (this.materialKernel.needsUpdate = !0),
      this.reset());
  }
  setFilterGlossy(e) {
    ((this.materialKernel.filterGlossy = e === 0 ? Nu : 1 / e), this.reset());
  }
  setClamping(e, t) {
    ((this.logicKernel.clampDirect = e),
      (this.logicKernel.clampIndirect = t),
      this.reset());
  }
  setTransmissiveBackground(e) {
    ((this.logicKernel.transmissiveBackground = e), this.reset());
  }
  setEnvironment(e) {
    this.envInfo.updateFrom(e);
  }
  setLights(e) {
    (this.lightsInfo.updateFrom(this.renderer, e), this.reset());
  }
  setEnvironmentParams(e, t) {
    const { envInfo: r } = this,
      i = new he().makeRotationFromEuler(t).invert();
    (r.rotationNode.value.setFromMatrix4(i), (r.intensityNode.value = e));
  }
  setMultipleImportanceSampling(e) {
    ((this.logicKernel.misEnabled = e ? 1 : 0), this.reset());
  }
  setBackground(e) {
    const { backgroundInfo: t } = this;
    (t.dispose(), (t.map = e));
  }
  setBackgroundParams(e, t, r) {
    const { backgroundInfo: i } = this,
      s = new he().makeRotationFromEuler(t).invert();
    (i.rotationNode.value.copy(s), (i.intensity = e), (i.blur = r));
  }
  dispose() {
    var e, t, r, i, s, a, o;
    (super.dispose(),
      this.envInfo.dispose(),
      this.lightsInfo.dispose(),
      (e = this.rayDataStorage) == null || e.dispose(),
      (t = this.rayQueue) == null || t.dispose(),
      (r = this.shadowRayQueue) == null || r.dispose(),
      this.queueCounters.dispose(),
      (i = this.rayIntersectionsStorage) == null || i.dispose(),
      (s = this.shadowRayIntersectionsStorage) == null || s.dispose(),
      (a = this.mediumQueue) == null || a.dispose(),
      this.sampleCountersStorage.dispose(),
      (o = this.pixelQueue) == null || o.dispose(),
      this.rayDispatchConverter.outputDispatch.dispose(),
      this.shadowDispatchConverter.outputDispatch.dispose(),
      this.mediumDispatchConverter.outputDispatch.dispose(),
      this.populatePixelIndicesKernel.dispose(),
      this.logicKernel.dispose(),
      this.materialKernel.dispose(),
      this.traceRayKernel.dispose(),
      this.traceShadowRayKernel.dispose(),
      this.mediumKernel.dispose(),
      this.queueMediumWalksKernel.dispose(),
      this.rayDispatchConverter.dispose(),
      this.shadowDispatchConverter.dispose(),
      this.mediumDispatchConverter.dispose(),
      this.primeSampleCountersKernel.dispose(),
      this.tallySampleCountsKernel.dispose(),
      this.resetSlotsKernel.dispose(),
      this.copyRayDataKernel.dispose(),
      this.zeroDispatchKernel.dispose());
  }
  _updatePixelQueue(e, t) {
    var i;
    const r = Ur + Math.max(e * t, 1);
    (!this.pixelQueue || this.pixelQueue.array.length < r) &&
      ((i = this.pixelQueue) == null || i.dispose(),
      (this.pixelQueue = new P(new Float32Array(r), r)),
      (this.pixelQueue.name = "Pixel Queue"),
      (this.materialKernel.pixelQueue = this.pixelQueue),
      (this.populatePixelIndicesKernel.pixelQueue = this.pixelQueue),
      (this.resetSlotsKernel.pixelQueue = this.pixelQueue));
  }
  _resizePool(e, t) {
    var x, g, v, y, $, b;
    const { resetSlotsKernel: r, copyRayDataKernel: i } = this,
      s = this.rayCount,
      a = Math.min(s, t),
      o = Math.min(e, t);
    ((r.pixelQueue = this.pixelQueue),
      o < a &&
        ((r.rayDataStorage = this.rayDataStorage),
        (r.start = o),
        (r.end = a),
        (r.addingSlots = !1),
        this.dispatch(r, r.getDispatchSize(a - o, 1, 1))));
    const u = new P(e, st.getLength());
    u.name = "Ray Data";
    const c = new P(e, sr.getLength());
    c.name = "Ray Queue";
    const l = new P(e, sr.getLength());
    l.name = "Shadow Ray Queue";
    const d = new P(e, Ji.getLength());
    d.name = "Ray Intersections";
    const p = new P(e, ds.getLength());
    p.name = "Shadow Ray Intersections";
    const f = Mi + e,
      h = new P(new Uint32Array(f), f);
    h.name = "Medium Queue";
    const m = Math.min(e, s);
    (m > 0 &&
      ((i.source = this.rayDataStorage),
      (i.target = u),
      (i.count = m),
      this.dispatch(i, i.getDispatchSize(m, 1, 1))),
      (x = this.rayDataStorage) == null || x.dispose(),
      (g = this.rayQueue) == null || g.dispose(),
      (v = this.shadowRayQueue) == null || v.dispose(),
      (y = this.rayIntersectionsStorage) == null || y.dispose(),
      ($ = this.shadowRayIntersectionsStorage) == null || $.dispose(),
      (b = this.mediumQueue) == null || b.dispose(),
      (this.rayDataStorage = u),
      (this.rayQueue = c),
      (this.shadowRayQueue = l),
      (this.rayIntersectionsStorage = d),
      (this.shadowRayIntersectionsStorage = p),
      (this.mediumQueue = h),
      (this.rayCount = e),
      o > a &&
        ((r.rayDataStorage = u),
        (r.start = a),
        (r.end = o),
        (r.addingSlots = !0),
        this.dispatch(r, r.getDispatchSize(o - a, 1, 1))));
  }
  _getRequestedSlotCount() {
    return Math.min(Cn, Math.max(1, Math.floor(this.frameBudget)));
  }
  _getPreviewIterations() {
    return Math.max(1, Math.min(this.maxBounces, Xh));
  }
  getPreviewPixelBudget() {
    return Math.min(this.frameBudget / this._getPreviewIterations(), Cn);
  }
  _applyBudget(e) {
    const t = this._getRequestedSlotCount();
    t !== this.rayCount && this._resizePool(t, e);
  }
  *createRenderTask() {
    const {
        renderer: e,
        maxTransparentBounces: t,
        logicKernel: r,
        materialKernel: i,
        traceRayKernel: s,
        traceShadowRayKernel: a,
        mediumKernel: o,
        queueMediumWalksKernel: u,
        rayDispatchConverter: c,
        shadowDispatchConverter: l,
        mediumDispatchConverter: d,
        zeroDispatchKernel: p,
        populatePixelIndicesKernel: f,
      } = this,
      h = new $e();
    (this.getSize(h), this._updatePixelQueue(h.x, h.y));
    const m = h.x * h.y;
    for (
      this._applyBudget(m),
        yield* this.compileKernels([r, i, s, a, o, u, c, l, d, p, f]),
        p.target = this.queueCounters,
        this.dispatch(p, [xa]),
        f.rayDataStorage = this.rayDataStorage,
        f.pixelQueue = this.pixelQueue,
        f.frameBudget = Math.min(this.rayCount, m),
        f.targetDimensions.copy(h),
        this.dispatch(f, f.getDispatchSize(h.x, h.y, 1)),
        this.seed++;
      ;
    ) {
      const x = Math.min(this._getRequestedSlotCount(), m),
        g = this.lowResMode ? this._getPreviewIterations() : 1,
        v = Math.max(g, Math.round(this.frameBudget / x));
      for (let y = 0; y < v; y++) {
        (e.copyTextureToTexture(this.outputTarget, this.prevOutputTarget),
          ([this.outputTarget, this.prevOutputTarget] = [
            this.prevOutputTarget,
            this.outputTarget,
          ]),
          (r.prevOutputTarget = this.prevOutputTarget),
          (r.outputTarget = this.outputTarget),
          (r.sampleCountTarget = this.sampleCountTarget),
          (r.auxTarget = this.auxTarget ?? this._auxPlaceholder),
          (r.accumulateAux = this.auxTarget ? 1 : 0),
          (r.rayDataStorage = this.rayDataStorage),
          (r.rayIntersectionsStorage = this.rayIntersectionsStorage),
          (r.shadowRayIntersectionsStorage =
            this.shadowRayIntersectionsStorage),
          (r.maxBounces = this.maxBounces),
          (r.rayCount = Math.min(this.rayCount, m)),
          this.dispatch(r, r.getDispatchSize(r.rayCount, 1, 1)),
          this._applyBudget(m));
        const {
            rayDataStorage: $,
            rayQueue: b,
            shadowRayQueue: S,
            queueCounters: T,
            rayIntersectionsStorage: k,
            shadowRayIntersectionsStorage: C,
            mediumQueue: M,
          } = this,
          D = Math.min(this.rayCount, m);
        ((p.target = T),
          this.dispatch(p, [xa]),
          (p.target = M),
          this.dispatch(p, [Mi]),
          (i.rayDataStorage = $),
          (i.rayQueue = b),
          (i.shadowRayQueue = S),
          (i.queueCounters = T),
          (i.pixelQueue = this.pixelQueue),
          (i.sampleCountTarget = this.sampleCountTarget),
          (i.seed = this.seed),
          (i.maxSamples = this.maxSamples),
          (i.rayCount = D),
          (i.maxTransparentBounces = t),
          (i.maxBounces = this.maxBounces),
          i.targetDimensions.copy(h),
          this.dispatch(i, i.getDispatchSize(D, 1, 1)),
          (c.queueCounters = T),
          this.dispatch(c, [1, 1, 1]),
          (s.rayQueue = b),
          (s.queueCounters = T),
          (s.rayIntersectionsStorage = k),
          this.dispatch(s, c.outputDispatch),
          (l.queueCounters = T),
          this.dispatch(l, [1, 1, 1]),
          (a.shadowRayQueue = S),
          (a.queueCounters = T),
          (a.shadowRayIntersectionsStorage = C),
          this.dispatch(a, l.outputDispatch),
          (u.rayDataStorage = $),
          (u.mediumQueue = M),
          (u.rayCount = D),
          this.dispatch(u, u.getDispatchSize(D, 1, 1)),
          (d.queueCounters = M),
          this.dispatch(d, [1, 1, 1]),
          (o.rayDataStorage = $),
          (o.mediumQueue = M),
          (o.rayIntersectionsStorage = k),
          (o.rayCount = D),
          (o.maxSubsurfaceBounces = this.maxSubsurfaceBounces),
          (o.stepsPerPass = this.mediumStepsPerPass),
          this.dispatch(o, d.outputDispatch));
      }
      yield;
    }
  }
  getSampleCountsAsync() {
    if (this._samplesPromise === null) {
      const e = this._measureSampleCounts().finally(() => {
        this._samplesPromise === e && (this._samplesPromise = null);
      });
      this._samplesPromise = e;
    }
    return this._samplesPromise;
  }
  async _measureSampleCounts() {
    const {
      renderer: e,
      sampleCountTarget: t,
      sampleCountersStorage: r,
      primeSampleCountersKernel: i,
      tallySampleCountsKernel: s,
    } = this;
    if (!e.initialized || this.lowResMode) return { min: 0, max: 0, avg: 0 };
    ((i.counters = r),
      e.compute(i.kernel, [1, 1, 1]),
      (s.counters = r),
      (s.sampleCountTarget = t),
      e.compute(s.kernel, s.getDispatchSize(t.width, t.height)));
    const a = await e.getArrayBufferAsync(r),
      o = new Uint32Array(a),
      u = o[Hh];
    if (u === 0) return { min: 0, max: 0, avg: 0 };
    const c = o[Uh] * Vh + o[Wh];
    return { min: o[zh], max: o[Oh], avg: c / u };
  }
}
const Yh = `

	// TODO: possibly this should be renamed something related to material or path tracing logic

	#ifndef RAY_OFFSET
	#define RAY_OFFSET 1e-4
	#endif

	// adjust the hit point by the surface normal by a factor of some offset and the
	// maximum component-wise value of the current point to accommodate floating point
	// error as values increase.
	vec3 stepRayOrigin( vec3 rayOrigin, vec3 rayDirection, vec3 offset, float dist ) {

		vec3 point = rayOrigin + rayDirection * dist;
		vec3 absPoint = abs( point );
		float maxPoint = max( absPoint.x, max( absPoint.y, absPoint.z ) );
		return point + offset * ( maxPoint + 1.0 ) * RAY_OFFSET;

	}

	// https://github.com/KhronosGroup/glTF/blob/main/extensions/2.0/Khronos/KHR_materials_volume/README.md#attenuation
	vec3 transmissionAttenuation( float dist, vec3 attColor, float attDist ) {

		vec3 ot = - log( attColor ) / attDist;
		return exp( - ot * dist );

	}

	vec3 getHalfVector( vec3 wi, vec3 wo, float eta ) {

		// get the half vector - assuming if the light incident vector is on the other side
		// of the that it's transmissive.
		vec3 h;
		if ( wi.z > 0.0 ) {

			h = normalize( wi + wo );

		} else {

			// Scale by the ior ratio to retrieve the appropriate half vector
			// From Section 2.2 on computing the transmission half vector:
			// https://blog.selfshadow.com/publications/s2015-shading-course/burley/s2015_pbs_disney_bsdf_notes.pdf
			h = normalize( wi + wo * eta );

		}

		h *= sign( h.z );
		return h;

	}

	vec3 getHalfVector( vec3 a, vec3 b ) {

		return normalize( a + b );

	}

	// The discrepancy between interpolated surface normal and geometry normal can cause issues when a ray
	// is cast that is on the top side of the geometry normal plane but below the surface normal plane. If
	// we find a ray like that we ignore it to avoid artifacts.
	// This function returns if the direction is on the same side of both planes.
	bool isDirectionValid( vec3 direction, vec3 surfaceNormal, vec3 geometryNormal ) {

		bool aboveSurfaceNormal = dot( direction, surfaceNormal ) > 0.0;
		bool aboveGeometryNormal = dot( direction, geometryNormal ) > 0.0;
		return aboveSurfaceNormal == aboveGeometryNormal;

	}

	// ray sampling x and z are swapped to align with expected background view
	vec2 equirectDirectionToUv( vec3 direction ) {

		// from Spherical.setFromCartesianCoords
		vec2 uv = vec2( atan( direction.z, direction.x ), acos( direction.y ) );
		uv /= vec2( 2.0 * PI, PI );

		// apply adjustments to get values in range [0, 1] and y right side up
		uv.x += 0.5;
		uv.y = 1.0 - uv.y;
		return uv;

	}

	vec3 equirectUvToDirection( vec2 uv ) {

		// undo above adjustments
		uv.x -= 0.5;
		uv.y = 1.0 - uv.y;

		// from Vector3.setFromSphericalCoords
		float theta = uv.x * 2.0 * PI;
		float phi = uv.y * PI;

		float sinPhi = sin( phi );

		return vec3( sinPhi * cos( theta ), cos( phi ), sinPhi * sin( theta ) );

	}

	// power heuristic for multiple importance sampling
	float misHeuristic( float a, float b ) {

		float aa = a * a;
		float bb = b * b;
		return aa / ( aa + bb );

	}

	// tentFilter from Peter Shirley's 'Realistic Ray Tracing (2nd Edition)' book, pg. 60
	// erichlof/THREE.js-PathTracing-Renderer/
	float tentFilter( float x ) {

		return x < 0.5 ? sqrt( 2.0 * x ) - 1.0 : 1.0 - sqrt( 2.0 - ( 2.0 * x ) );

	}
`;
class Kh extends wc {
  constructor() {
    (super({
      uniforms: { envMap: { value: null }, flipEnvMap: { value: -1 } },
      vertexShader: `
				varying vec2 vUv;
				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,
      fragmentShader: `
				#define ENVMAP_TYPE_CUBE_UV

				uniform samplerCube envMap;
				uniform float flipEnvMap;
				varying vec2 vUv;

				#include <common>
				#include <cube_uv_reflection_fragment>

				${Yh}

				void main() {

					vec3 rayDirection = equirectUvToDirection( vUv );
					rayDirection.x *= flipEnvMap;
					gl_FragColor = textureCube( envMap, rayDirection );

				}`,
    }),
      (this.depthWrite = !1),
      (this.depthTest = !1));
  }
}
class Qh {
  constructor(e) {
    ((this._renderer = e), (this._quad = new Qt(new Kh())));
  }
  generate(e, t = null, r = null) {
    if (!e.isCubeTexture)
      throw new Error(
        "CubeToEquirectMaterial: Source can only be cube textures.",
      );
    const i = e.images[0],
      s = this._renderer,
      a = this._quad;
    (t === null && (t = 4 * i.height), r === null && (r = 2 * i.height));
    const o = new vc(t, r, { type: jr, colorSpace: i.colorSpace }),
      u = i.height,
      c = Math.log2(u) - 2,
      l = 1 / u,
      d = 1 / (3 * Math.max(Math.pow(2, c), 7 * 16));
    ((a.material.defines.CUBEUV_MAX_MIP = `${c}.0`),
      (a.material.defines.CUBEUV_TEXEL_WIDTH = d),
      (a.material.defines.CUBEUV_TEXEL_HEIGHT = l),
      (a.material.uniforms.envMap.value = e),
      (a.material.uniforms.flipEnvMap.value = e.isRenderTargetTexture ? 1 : -1),
      (a.material.needsUpdate = !0));
    const p = s.getRenderTarget(),
      f = s.autoClear;
    ((s.autoClear = !0),
      s.setRenderTarget(o),
      a.render(s),
      s.setRenderTarget(p),
      (s.autoClear = f));
    const h = new Uint16Array(t * r * 4),
      m = new Float32Array(t * r * 4);
    (s.readRenderTargetPixels(o, 0, 0, t, r, m), o.dispose());
    for (let g = 0, v = m.length; g < v; g++) h[g] = dt.toHalfFloat(m[g]);
    const x = new et(h, t, r, Xt, Ae);
    return (
      (x.minFilter = yc),
      (x.magFilter = we),
      (x.wrapS = Ct),
      (x.wrapT = Ct),
      (x.mapping = bc),
      (x.needsUpdate = !0),
      x
    );
  }
  dispose() {
    this._quad.dispose();
  }
}
function Zh(n, e) {
  return n.uuid < e.uuid ? 1 : n.uuid > e.uuid ? -1 : 0;
}
function Jh(n) {
  return `${n.source.uuid}:${n.colorSpace}`;
}
function ep(n) {
  const e = [];
  return (
    n.traverseVisible((t) => {
      (t.isRectAreaLight ||
        t.isSpotLight ||
        t.isPointLight ||
        t.isDirectionalLight ||
        t.isSunLight) &&
        e.push(t);
    }),
    e.sort(Zh)
  );
}
const br = new Ot(),
  Bn = new WeakMap();
function Mn(n) {
  let e = Bn.get(n);
  return (e === void 0 && ((e = n.getLength()), Bn.set(n, e)), e);
}
let Dn = null,
  Pn = null,
  Rn = null;
function An(n) {
  return (
    n !== Dn &&
      ((Dn = n), (Pn = new Float32Array(n)), (Rn = new Uint32Array(n))),
    { f32: Pn, u32: Rn }
  );
}
const Nn = new Q(
    {
      matrixWorld: "mat4x4f",
      inverseMatrixWorld: "mat4x4f",
      visible: "uint",
      materialIndex: "uint",
      visibleToShadowRays: "uint",
      _alignment0: "uint",
      color: "vec4f",
    },
    "TransformStruct",
  ),
  ui = new Q(
    {
      indices: "vec4u",
      normal: "vec3f",
      didHit: "bool",
      barycoord: "vec3f",
      objectIndex: "uint",
      side: "float",
      dist: "float",
      skippedOcclusion: "float",
      occlusion: "float",
    },
    "PathTracerIntersectionResult",
  );
class tp extends eu {
  constructor(e, t = {}) {
    (super(e, {
      attributes: {
        position: "vec4f",
        normal: "vec4f",
        tangent: "vec4f",
        color: "vec4f",
        uv: "vec4f",
      },
      ...t,
    }),
      (this.structs.transform = Nn),
      (this.structs.material = ru),
      (this.storage.materials = null),
      (this.materialsMap = new Map()),
      (this.materials = []),
      (this.bvhMap = new Map()),
      (this.textureAtlas = new qu()));
  }
  updateUvAttributesFromScene() {
    const { attributes: e } = this,
      t = new Set(["color"]);
    for (let r = 0; r < 8; r++) {
      const i = r === 0 ? "uv" : "uv" + r;
      (delete e[i], t.add(i));
    }
    this.getRootObject().traverse((r) => {
      if (r.geometry)
        for (const i in r.geometry.attributes) t.has(i) && (e[i] = "vec4f");
    });
  }
  updateUvSampleFunction() {
    const { structs: e, fns: t } = this,
      r = [];
    let i = null;
    (e.attributes.membersLayout.forEach(({ name: s }) => {
      if (/^uv/.test(s)) {
        const a = s === "uv" ? 0 : Number(s.replace(/^uv/, ""));
        (r.push(`
					case ${a}u: {

						return vertexData.${s}.xy;

					}
				`),
          i === null && (i = `vertexData.${s}.xy`));
      }
    }),
      (t.getUvFromChannel = _`
			fn getUvFromChannel( vertexData: ${e.attributes}, packed: i32 ) -> vec2f {

				// the uv channel is packed into bits 23-25 of the "*Map" descriptor
				let channel = u32( ( packed >> 23 ) & 0x7 );
				switch ( channel ) {

					${r.join(`
`)}
					default: {

						return ${i ?? "vec2f( 0.0 )"};

					}

				}

			}
		`));
  }
  updateColorSampleFn() {
    const { structs: e, fns: t } = this;
    !!e.attributes.membersLayout.find(({ name: i }) => i === "color")
      ? (t.getColor = _`
				fn getColor( vertexData: ${e.attributes} ) -> vec4f {

					return vertexData.color;

				}
			`)
      : (t.getColor = _`
				fn getColor( vertexData: ${e.attributes} ) -> vec4f {

					return vec4f( 1.0 );

				}
			`);
  }
  useTransparencyRaycastFn() {
    const { textureAtlas: e, storage: t, fns: r } = this,
      i = e.texture,
      s = Ii(e.textureInfo, "uvec4").setName("bvh_textureInfo"),
      a = $u(s, it(i));
    r.getSurfaceRecord = eh(a, r.getUvFromChannel, r.getColor);
    const o = jt().toVar("bvh_materialIndex"),
      u = gt(1).toVar("bvh_rayScalar"),
      c = gt(1).toVar("bvh_baseOpacity"),
      l = Es(!1).toVar("bvh_isShadowRay"),
      d = Es(!1).toVar("bvh_skipShadowObject"),
      p = {
        shapeStruct: O,
        resultStruct: ui,
        boundsOrderFn: _`
				fn getBoundsOrder( ray: ${O}, splitAxis: u32, node: ${Bt} ) -> bool {

					return ray.direction[ splitAxis ] >= 0.0;

				}
			`,
        intersectsBoundsFn: _`
				fn rayIntersectsBounds( ray: ${O}, bounds: ${ot}, result: ptr<function, ${ui}> ) -> u32 {

					// early-out if our object is completely transparent, or a shadow ray is already occluded
					if ( ${c} == 0.0 || ( ${l} && result.didHit ) ) {

						return 0u;

					}

					let boundsMin = vec3( bounds.min[0], bounds.min[1], bounds.min[2] );
					let boundsMax = vec3( bounds.max[0], bounds.max[1], bounds.max[2] );

					let invDir = 1.0 / ray.direction;
					let tMinPlane = ( boundsMin - ray.origin ) * invDir;
					let tMaxPlane = ( boundsMax - ray.origin ) * invDir;

					let tMinHit = min( tMinPlane, tMaxPlane );
					let tMaxHit = max( tMinPlane, tMaxPlane );

					let t0 = max( max( tMinHit.x, tMinHit.y ), tMinHit.z );
					let t1 = min( min( tMaxHit.x, tMaxHit.y ), tMaxHit.z );

					let dist = max( t0, 0.0 );
					if ( t1 < dist ) {

						return 0u;

					} else if ( ray.maxDist > 0.0 && dist * ${u} >= ray.maxDist ) {

						return 0u;

					} else if ( result.didHit && dist * ${u} >= result.dist ) {

						return 0u;

					} else {

						return 1u;

					}

				}

			`,
        intersectRangeFn: _`
				fn intersectRange( ray: ${O}, offset: u32, count: u32, result: ptr<function, ${ui}> ) -> bool {

					var didHit = false;
					for ( var ti = offset; ti < offset + count; ti = ti + 1u ) {

						let i0 = ${t.index}[ ti * 3u ];
						let i1 = ${t.index}[ ti * 3u + 1u ];
						let i2 = ${t.index}[ ti * 3u + 2u ];

						let a = ${t.attributes}[ i0 ].position.xyz;
						let b = ${t.attributes}[ i1 ].position.xyz;
						let c = ${t.attributes}[ i2 ].position.xyz;

						var triResult = ${qi}( ray, a, b, c, 0.0 );
						triResult.dist *= ${u};
						if ( triResult.didHit && ( ray.maxDist <= 0.0 || triResult.dist < ray.maxDist ) && ( ! result.didHit || triResult.dist < result.dist ) ) {

							let material = ${t.materials}[ ${o} ];

							// TODO: if material is a transmissive volume we may need to assume double-sidedness
							// shadow rays hit both sides
							if ( ! ${l} && material.side != 0 && triResult.side != material.side ) {

								continue;

							}

							var opacity = ${c};
							if ( material.transparent != 0 || material.alphaTest > 0.0 ) {

								// add support for vertex color opacity
								if ( material.vertexColors == 1 ) {

									let barycoord = triResult.barycoord;
									let a = ${r.getColor}( ${t.attributes}[ i0 ] );
									let b = ${r.getColor}( ${t.attributes}[ i1 ] );
									let c = ${r.getColor}( ${t.attributes}[ i2 ] );
									let col = barycoord.x * a + barycoord.y * b + barycoord.z * c;

									opacity *= col.a;

								}

								// account for alpha component of albedo map
								if ( material.map != - 1 ) {

									let barycoord = triResult.barycoord;
									let a = ${r.getUvFromChannel}( ${t.attributes}[ i0 ], material.map );
									let b = ${r.getUvFromChannel}( ${t.attributes}[ i1 ], material.map );
									let c = ${r.getUvFromChannel}( ${t.attributes}[ i2 ], material.map );
									let uv = barycoord.x * a + barycoord.y * b + barycoord.z * c;
									let uvPrime = material.mapTransform * vec3f( uv, 1 );

									opacity *= ${a}( uvPrime.xy, material.map, 0 ).a;

								}

								// account for green component of alpha map
								if ( material.alphaMap != - 1 ) {

									let barycoord = triResult.barycoord;
									let a = ${r.getUvFromChannel}( ${t.attributes}[ i0 ], material.alphaMap );
									let b = ${r.getUvFromChannel}( ${t.attributes}[ i1 ], material.alphaMap );
									let c = ${r.getUvFromChannel}( ${t.attributes}[ i2 ], material.alphaMap );
									let uv = barycoord.x * a + barycoord.y * b + barycoord.z * c;
									let uvPrime = material.alphaMapTransform * vec3f( uv, 1 );

									opacity *= ${a}( uvPrime.xy, material.alphaMap, 0 ).g;

								}

								// Opacity is resolved at surface processing but skip full transparent hits here.
								if ( material.transparent != 0 && opacity <= 0.0 ) {

									continue;

								}

								if ( opacity < material.alphaTest ) {

									continue;

								}

							}

							// shadow rays skip the objects not visible to them. Record the share of bsdf rays this face
							// would stop: all of them if it's opaque, its opacity if it's partially transparent
							if ( ${d} ) {

								if ( material.side == 0 || triResult.side == material.side ) {

									result.skippedOcclusion += ( 1.0 - result.skippedOcclusion ) * select( 1.0, opacity, material.transparent != 0 );

								}

								continue;

							}

							// shadow rays pass partially transparent surfaces, each blocking its opacity's share of the
							// light still getting through, just as bsdf rays pass them by chance
							if ( ${l} && material.transparent != 0 && opacity < 1.0 ) {

								result.occlusion += ( 1.0 - result.occlusion ) * opacity;
								continue;

							}

							result.didHit = true;
							result.dist = triResult.dist;
							result.normal = triResult.normal;
							result.side = triResult.side;
							result.barycoord = triResult.barycoord;
							result.indices = vec4u( i0, i1, i2, ti );

							didHit = true;

						}

					}

					return didHit;

				}
			`,
        transformShapeFn: _`
				fn transformRay( ray: ptr<function, ${O}>, objectIndex: u32 ) -> void {

					let toLocal = ${t.transforms}[ objectIndex ].inverseMatrixWorld;
					ray.origin = ( toLocal * vec4f( ray.origin, 1.0 ) ).xyz;
					ray.direction = ( toLocal * vec4f( ray.direction, 0.0 ) ).xyz;

					let len = length( ray.direction );
					ray.direction /= len;
					${u} = 1.0 / len;

					let object = ${t.transforms}[ objectIndex ];
					${o} = object.materialIndex;

					let material = ${t.materials}[ object.materialIndex ];
					if ( material.transparent == 1 ) {

						${c} = material.opacity * object.color.a;

					} else {

						${c} = 1.0;

					}

					${d} = ${l} && object.visibleToShadowRays == 0u;

				}
			`,
        transformResultFn: _`
				fn transformResult( hit: ptr<function, ${ui}>, objectIndex: u32 ) -> void {

					let toLocal = ${t.transforms}[ objectIndex ].inverseMatrixWorld;
					hit.normal = normalize( ( transpose( toLocal ) * vec4f( hit.normal, 0.0 ) ).xyz );
					hit.objectIndex = objectIndex;

				}
			`,
        resetShapeFn: _`
				fn resetRayScalar( objectIndex: u32 ) -> void {

					${u} = 1.0;
					${c} = 1.0;

				}
			`,
      };
    ((r.raycastFirstHit = this.getShapecastFn({
      ...p,
      name: "raycastFirstHit",
      prefixFn: _`
				fn initFirstHitCull() -> void {

					${l} = false;

				}
			`,
    })),
      (r.raycastShadow = this.getShapecastFn({
        ...p,
        name: "raycastShadow",
        prefixFn: _`
				fn initShadowCull() -> void {

					${l} = true;

				}
			`,
      })));
  }
  update() {
    const { structs: e } = this,
      t = new P(new Uint8Array(), e.material.getLength());
    ((this.storage.materials = F(t, e.material)
      .toReadOnly()
      .setName("bvh_materials")),
      this.updateUvAttributesFromScene(),
      this.updateMaterialsMap(),
      super.update(),
      this.updateUvSampleFunction(),
      this.updateColorSampleFn(),
      this.updateMaterials(!1),
      this.bvhMap.clear(),
      this.useTransparencyRaycastFn());
  }
  updateMaterialsMap() {
    const { materials: e, materialsMap: t } = this;
    (t.clear(),
      (e.length = 0),
      this.getRootObject().traverse((i) => {
        i.material &&
          (Array.isArray(i.material)
            ? i.material.forEach((s) => s && r(s))
            : r(i.material));
      }),
      e
        .sort((i, s) => (i.uuid < s.uuid ? 1 : -1))
        .forEach((i, s) => {
          t.set(i, s);
        }));
    function r(i) {
      t.has(i) || (e.push(i), t.set(i, -1));
    }
  }
  updateMaterials(e = !0) {
    this.updateMaterialsMap();
    const { materials: t, storage: r, structs: i, bvh: s } = this,
      { materialData: a, textures: o } = this.writeMaterialsBuffer(t),
      u = r.materials.proxyNode,
      c = r.transforms.proxyNode,
      l = a.length / i.material.getLength();
    (u.value.count < l &&
      (u.value.dispose(), (u.value = new P(a, i.material.getLength()))),
      u.value.array.set(a),
      (u.value.needsUpdate = !0),
      e &&
        (this._getTransformMap(s).forEach((d) => {
          this.writeMaterialData(d, d.slot, c.value.array.buffer);
        }),
        (c.value.needsUpdate = !0)),
      (this.textures = o));
  }
  writeMaterialsBuffer(e) {
    function t(p) {
      switch (p) {
        case Ct:
          return 0;
        case Si:
          return 1;
        case Tc:
          return 2;
        default:
          return 0;
      }
    }
    function r(p, f) {
      if (f in p && p[f]) {
        const h = p[f],
          m = Jh(h);
        o.has(m) || (o.set(m, o.size), u.push(h));
        const x = o.get(m),
          g = h.channel & 7,
          v = t(h.wrapS),
          y = t(h.wrapT);
        return (
          ((h.magFilter === Ba ? 1 : 0) << 30) |
          (y << 28) |
          (v << 26) |
          (g << 23) |
          (x & 8388607)
        );
      } else return -1;
    }
    function i(p, f, h) {
      return f in p ? p[f] : h;
    }
    function s(p, f, h, m) {
      const x = p[f] && p[f].isTexture ? p[f] : null;
      if (x) {
        x.matrixAutoUpdate && x.updateMatrix();
        const g = x.matrix.elements;
        for (let v = 0; v < 3; v++)
          ((h[m + 4 * v + 0] = g[3 * v + 0]),
            (h[m + 4 * v + 1] = g[3 * v + 1]),
            (h[m + 4 * v + 2] = g[3 * v + 2]),
            (h[m + 4 * v + 3] = 0));
      }
      return 12;
    }
    let a = 0;
    const o = new Map(),
      u = [],
      c = Math.max(e.length, 2),
      l = new Float32Array(c * this.structs.material.getLength()),
      d = new Int32Array(l.buffer);
    for (let p = 0, f = e.length; p < f; p++) {
      const h = e[p];
      ((l[a++] = h.color.r),
        (l[a++] = h.color.g),
        (l[a++] = h.color.b),
        (d[a++] = r(h, "map")),
        (l[a++] = i(h, "metalness", 0)),
        (d[a++] = r(h, "metalnessMap")),
        (l[a++] = i(h, "roughness", 0)),
        (d[a++] = r(h, "roughnessMap")),
        (l[a++] = i(h, "ior", 1.5)),
        (l[a++] = i(h, "transmission", 0)),
        (d[a++] = r(h, "transmissionMap")),
        (l[a++] = i(h, "emissiveIntensity", 0)),
        "emissive" in h
          ? ((l[a++] = h.emissive.r),
            (l[a++] = h.emissive.g),
            (l[a++] = h.emissive.b))
          : ((l[a++] = 0), (l[a++] = 0), (l[a++] = 0)),
        (d[a++] = r(h, "emissiveMap")),
        (d[a++] = r(h, "normalMap")),
        a++,
        "normalScale" in h
          ? ((l[a++] = h.normalScale.x), (l[a++] = h.normalScale.y))
          : ((l[a++] = 1), (l[a++] = 1)),
        (l[a++] = i(h, "clearcoat", 0)),
        (d[a++] = r(h, "clearcoatMap")),
        (d[a++] = r(h, "clearcoatNormalMap")),
        a++,
        "clearcoatNormalScale" in h
          ? ((l[a++] = h.clearcoatNormalScale.x),
            (l[a++] = h.clearcoatNormalScale.y))
          : ((l[a++] = 1), (l[a++] = 1)),
        (l[a++] = i(h, "clearcoatRoughness", 0)),
        (d[a++] = r(h, "clearcoatRoughnessMap")),
        (d[a++] = r(h, "iridescenceMap")),
        (d[a++] = r(h, "iridescenceThicknessMap")),
        (l[a++] = i(h, "iridescence", 0)),
        (l[a++] = i(h, "iridescenceIOR", 1.3)),
        (l[a++] = i(h, "iridescenceThicknessMinimum", 100)),
        (l[a++] = i(h, "iridescenceThicknessMaximum", 400)),
        (l[a++] = i(h, "diffuseRoughness", 0)),
        (l[a++] = i(h, "dispersion", 0)),
        "specularColor" in h
          ? ((l[a++] = h.specularColor.r),
            (l[a++] = h.specularColor.g),
            (l[a++] = h.specularColor.b))
          : ((l[a++] = 1), (l[a++] = 1), (l[a++] = 1)),
        (d[a++] = r(h, "specularColorMap")),
        (l[a++] = i(h, "specularIntensity", 1)),
        (d[a++] = r(h, "specularIntensityMap")));
      const m =
        i(h, "thickness", 0) === 0 &&
        i(h, "attenuationDistance", 1 / 0) === 1 / 0;
      if (
        ((d[a++] = Number(m)),
        a++,
        "attenuationColor" in h
          ? ((l[a++] = h.attenuationColor.r),
            (l[a++] = h.attenuationColor.g),
            (l[a++] = h.attenuationColor.b))
          : ((l[a++] = 1), (l[a++] = 1), (l[a++] = 1)),
        (l[a++] = i(h, "attenuationDistance", 1 / 0)),
        (d[a++] = r(h, "alphaMap")),
        (d[a++] = Number(i(h, "castShadow", !0))),
        (l[a++] = h.opacity),
        (l[a++] = h.alphaTest),
        !m && h.transmission > 0)
      )
        l[a++] = 0;
      else
        switch (h.side) {
          case Co:
            l[a++] = 1;
            break;
          case ko:
            l[a++] = -1;
            break;
          case _c:
            l[a++] = 0;
            break;
        }
      ((d[a++] = Number(i(h, "matte", !1))),
        (l[a++] = i(h, "sheen", 0)),
        a++,
        "sheenColor" in h
          ? ((l[a++] = h.sheenColor.r),
            (l[a++] = h.sheenColor.g),
            (l[a++] = h.sheenColor.b))
          : ((l[a++] = 0), (l[a++] = 0), (l[a++] = 0)),
        (d[a++] = r(h, "sheenColorMap")),
        (l[a++] = i(h, "sheenRoughness", 0)),
        (d[a++] = r(h, "sheenRoughnessMap")),
        (d[a++] = Number(h.vertexColors)),
        (d[a++] = Number(h.flatShading)),
        (d[a++] = Number(h.transparent)),
        (d[a++] = 0),
        (l[a++] = i(h, "anisotropy", 0)),
        (l[a++] = i(h, "anisotropyRotation", 0)),
        (d[a++] = r(h, "anisotropyMap")),
        a++,
        a++,
        a++,
        (a += s(h, "map", l, a)),
        (a += s(h, "metalnessMap", l, a)),
        (a += s(h, "roughnessMap", l, a)),
        (a += s(h, "transmissionMap", l, a)),
        (a += s(h, "emissiveMap", l, a)),
        (a += s(h, "normalMap", l, a)),
        (a += s(h, "clearcoatMap", l, a)),
        (a += s(h, "clearcoatNormalMap", l, a)),
        (a += s(h, "clearcoatRoughnessMap", l, a)),
        (a += s(h, "sheenColorMap", l, a)),
        (a += s(h, "sheenRoughnessMap", l, a)),
        (a += s(h, "iridescenceMap", l, a)),
        (a += s(h, "iridescenceThicknessMap", l, a)),
        (a += s(h, "specularColorMap", l, a)),
        (a += s(h, "specularIntensityMap", l, a)),
        (a += s(h, "alphaMap", l, a)),
        (a += s(h, "anisotropyMap", l, a)));
      const x = i(h, "multiscatterColor", null);
      ((l[a++] = x ? x.r : 1),
        (l[a++] = x ? x.g : 1),
        (l[a++] = x ? x.b : 1),
        (l[a++] = i(h, "scatterStrength", 0)),
        (l[a++] = i(h, "scatterAnisotropy", 0)),
        (a += 3));
    }
    return { materialData: d, textures: u };
  }
  writeMaterialData(e, t, r) {
    const { materialsMap: i } = this,
      { object: s, instanceId: a, root: o } = e;
    let u = s.material;
    if (Array.isArray(u)) {
      const { materialIndex: f } = s.geometry.groups[o];
      u = u[f];
    }
    const { f32: c, u32: l } = An(r),
      d = Mn(Nn),
      p = i.has(u) ? i.get(u) : -1;
    (p === -1 && (l[t * d + 32] = 0),
      (l[t * d + 33] = p),
      s.isInstancedMesh && s.instanceColor
        ? (s.getColorAt(a, br), (br.w = 1))
        : s.isBatchedMesh && s._colorsTexture
          ? s.getColorAt(a, br)
          : br.setScalar(1),
      br.toArray(c, t * d + 36));
  }
  writeTransformData(e, t, r, i) {
    (super.writeTransformData(e, t, r, i), this.writeMaterialData(e, r, i));
    const { u32: s } = An(i);
    s[r * Mn(this.structs.transform) + 34] =
      e.object.visibleToShadowRays === !1 ? 0 : 1;
  }
  getBVH(e, t, r) {
    const { bvhMap: i } = this,
      s = super.getBVH(e, t, r);
    if (i.has(s)) {
      const a = i.get(s);
      if ((Object.assign(r, a.range), s !== a.bvh && s instanceof Dr)) {
        const o = s.mesh,
          u = a.bvh.mesh;
        (u.matrixWorld
          .copy(o.matrixWorld)
          .decompose(u.position, u.quaternion, u.scale),
          s.refit(),
          s.getBoundingBox(u.boundingBox),
          s.geometry.computeBoundingBox());
      }
      return a.bvh;
    } else if (s.indirect) {
      const a = new Mo();
      a.attributes = s.geometry.attributes;
      let o;
      if (s.geometry.index)
        o = s.geometry.index.array.slice(r.start, r.count + r.start);
      else {
        const { start: c, count: l } = r;
        o = new Uint32Array(l);
        for (let d = 0, p = r.count; d < p; d++) o[d] = c + d;
      }
      ((a.index = new Zt(o, 1)), (r.start = 0));
      let u;
      if (s instanceof Dr) {
        const c = s.mesh,
          l = new $c(a);
        (l.copy(c),
          l.matrixWorld
            .copy(c.matrixWorld)
            .decompose(l.position, l.quaternion, l.scale),
          (u = new Dr(l, { strategy: zr, targetLeafSize: 5 })));
      } else u = new Or(a, { strategy: zr, targetLeafSize: 5 });
      return (i.set(s, { bvh: u, range: { ...r } }), u);
    } else return s;
  }
  dispose() {
    var t;
    const { storage: e } = this;
    for (const r in e) (t = e[r].value) == null || t.dispose();
  }
}
class rp extends Vr {
  set texture(e) {
    this._texNode.value = e;
  }
  set layer(e) {
    this._layerUniform.value = e;
  }
  constructor() {
    (super(),
      (this.blending = Wi),
      (this._texNode = it(new et())),
      (this._layerUniform = B(0)),
      (this.colorNode = I(`
			fn atlasDebug( tex: texture_2d_array<f32>, coord: vec2f, layer: f32 ) -> vec4f {

				// flip y so texel origin shows at the top-left
				let dims = vec2f( textureDimensions( tex, 0 ).xy );
				let texel = vec2i( vec2f( coord.x, 1.0 - coord.y ) * dims );
				return textureLoad( tex, texel, i32( layer ), 0 );

			}
		`)(this._texNode, Gr(qr()), this._layerUniform)));
  }
}
class ip extends Vr {
  set texture(e) {
    this._texNode.value = e;
  }
  set minCount(e) {
    this._minUniform.value = e;
  }
  set maxCount(e) {
    this._maxUniform.value = e;
  }
  constructor() {
    (super(),
      (this.blending = Wi),
      (this._texNode = it(new xt(1, 1))),
      (this._minUniform = B(0)),
      (this._maxUniform = B(1)));
    const e = _`
			fn sampleDensity( tex: texture_2d<u32>, coord: vec2f, minCount: f32, maxCount: f32 ) -> vec4f {

				let dims = vec2f( textureDimensions( tex, 0 ) );
				let texel = vec2i( coord * dims );

				// the high bits hold the ray state flags rather than part of the count
				let samples = textureLoad( tex, texel, 0 ).r & ${Wr}u;

				// stretched across the recorded range rather than from zero, otherwise a converged
				// image with counts bunched near the max reads as uniformly hot
				let range = max( maxCount - minCount, 1.0 );
				let t = clamp( ( f32( samples ) - minCount ) / range, 0.0, 1.0 );

				return vec4f( ${tu}( t ), 1.0 );

			}
		`;
    this.colorNode = e(
      this._texNode,
      Gr(qr()),
      this._minUniform,
      this._maxUniform,
    );
  }
}
class ap extends Vr {
  set texture(e) {
    this._texNode.value = e;
  }
  set showNormal(e) {
    this._showNormalUniform.value = e ? 1 : 0;
  }
  constructor() {
    (super(),
      (this.blending = Wi),
      (this._texNode = it(ir())),
      (this._showNormalUniform = B(0, "uint")));
    const e = _`
			fn auxDebug( tex: texture_2d_array<u32>, coord: vec2f, showNormal: u32 ) -> vec4f {

				// the rows are stored top down, so the quad's bottom up uv is flipped
				let texel = vec2u( vec2f( coord.x, 1.0 - coord.y ) * vec2f( textureDimensions( tex, 0 ) ) );
				var packed: vec3u;
				for ( var layer = 0u; layer < ${tt}u; layer ++ ) {

					packed[ layer ] = textureLoad( tex, texel, layer, 0 ).r;

				}

				let albedo = ${Ja}( packed );
				let normal = ${es}( packed );
				return vec4f( select( albedo, normal, showNormal == 1u ), 1.0 );

			}
		`;
    this.colorNode = e(this._texNode, Gr(qr()), this._showNormalUniform);
  }
}
function sp(n, e) {
  if (!n.index) {
    const t = n.attributes.position.count,
      r = new Array(t);
    for (let i = 0; i < t; i++) r[i] = i;
    n.setIndex(r);
  }
  if (
    (!n.attributes.normal &&
      e &&
      e.includes("normal") &&
      n.computeVertexNormals(),
    !n.attributes.uv && e && e.includes("uv"))
  ) {
    const t = n.attributes.position.count;
    n.setAttribute("uv", new Zt(new Float32Array(t * 2), 2, !1));
  }
  if (!n.attributes.uv2 && e && e.includes("uv2")) {
    const t = n.attributes.position.count;
    n.setAttribute("uv2", new Zt(new Float32Array(t * 2), 2, !1));
  }
  if (!n.attributes.tangent && e && e.includes("tangent"))
    if (n.attributes.uv && n.attributes.normal) n.computeTangents();
    else {
      const t = n.attributes.position.count;
      n.setAttribute("tangent", new Zt(new Float32Array(t * 4), 4, !1));
    }
  if (!n.attributes.color && e && e.includes("color")) {
    const t = n.attributes.position.count,
      r = new Float32Array(t * 4);
    (r.fill(1), n.setAttribute("color", new Zt(r, 4)));
  }
}
class np {
  init() {}
  getBsdfNode() {
    return _`

			fn bsdfSample( worldWo: vec3f, surf: SurfaceRecord ) -> ScatterRecord {

				var record: ScatterRecord;

				let wo = normalize( surf.normalInvBasis * worldWo );
				let wi = ${Ed}( wo, ${Je}( ${gu} ) );
				record.color = surf.color * max( wi.z, 0.0 );
				record.pdf = max( wi.z, 0.0 ) / PI;
				record.direction = normalize( surf.normalBasis * wi );

				return record;

			}

		`;
  }
  getBsdfEvalPdfNode() {
    return _`

			fn bsdfEvalPdf( worldWo: vec3f, worldWi: vec3f, surf: SurfaceRecord ) -> ScatterRecord {

				var record: ScatterRecord;
				record.direction = worldWi;

				let wo = normalize( surf.normalInvBasis * worldWo );
				let wi = normalize( surf.normalInvBasis * worldWi );
				record.color = surf.color * max( wi.z, 0.0 );
				record.pdf = max( wi.z, 0.0 ) / PI;

				return record;

			}

		`;
  }
  getData() {
    return {
      bsdfSample: this.getBsdfNode(),
      bsdfEvalPdf: this.getBsdfEvalPdfNode(),
    };
  }
}
const op = I(`

	fn eonDirectionalAlbedo( mu: f32, roughness: f32, A: f32 ) -> f32 {

		let muComp = 1.0 - mu;
		let gOverPi = muComp * (
			0.0571085289 + muComp * (
				0.491881867 + muComp * (
					- 0.332181442 + muComp * 0.0714429953
				)
			)
		);
		return A * ( 1.0 + roughness * gOverPi );

	}

`),
  Zu = I(
    `

	fn fonSingleScatter( NdotV: f32, NdotL: f32, VdotH: f32, roughness: f32, A: f32, rho: vec3f ) -> vec3f {

		let VdotL = 2.0 * VdotH * VdotH - 1.0;
		let s = VdotL - NdotV * NdotL;
		let sOverT = select( s, s / max( NdotV, NdotL ), s > 0.0 );

		return ( rho / PI ) * A * ( 1.0 + roughness * sOverT );

	}

`,
    [ee],
  );
I(
  `

	fn fonBrdf( NdotV: f32, NdotL: f32, VdotH: f32, surf: SurfaceRecord ) -> vec3f {

		let roughness = surf.diffuseRoughness;
		if ( roughness < 1e-5 ) {

			return surf.color / PI;

		}

		let rho = saturate( surf.color );
		let A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );

		return fonSingleScatter( NdotV, NdotL, VdotH, roughness, A, rho );

	}

`,
  [ee, Re, Zu],
);
const up = I(
    `

	fn eonBrdf( NdotV: f32, NdotL: f32, VdotH: f32, surf: SurfaceRecord ) -> vec3f {

		let roughness = surf.diffuseRoughness;
		if ( roughness < 1e-5 ) {

			return surf.color / PI;

		}

		let rho = saturate( surf.color );
		let A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		let singleScatter = fonSingleScatter( NdotV, NdotL, VdotH, roughness, A, rho );

		let averageDirectionalAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		let directionalAlbedoV = eonDirectionalAlbedo( NdotV, roughness, A );
		let directionalAlbedoL = eonDirectionalAlbedo( NdotL, roughness, A );

		let rhoMultiScatter = rho * rho * averageDirectionalAlbedo /
			max( vec3f( 1e-7 ), vec3f( 1.0 ) - rho * ( 1.0 - averageDirectionalAlbedo ) );
		let multiScatter = ( rhoMultiScatter / PI ) *
			max( 1e-7, 1.0 - directionalAlbedoV ) *
			max( 1e-7, 1.0 - directionalAlbedoL ) /
			max( 1e-7, 1.0 - averageDirectionalAlbedo );

		return singleScatter + multiScatter;

	}

`,
    [ee, Re, op, Zu],
  ),
  Ju = I(`

	fn eonLtcCoeffs( mu: f32, roughness: f32 ) -> vec4f {

		let a = 1.0 + roughness * (
			0.303392 + ( - 0.518982 + 0.111709 * mu ) * mu +
			( - 0.276266 + 0.335918 * mu ) * roughness
		);
		let b = roughness * (
			- 1.16407 + 1.15859 * mu + ( 0.150815 - 0.150105 * mu ) * roughness
		) / ( mu * mu * mu - 1.43545 );
		let c = 1.0 + roughness * ( 0.20013 + ( - 0.506373 + 0.261777 * mu ) * mu );
		let d = roughness * (
			0.540852 + ( - 1.01625 + 0.475392 * mu ) * mu
		) / ( - 1.0743 + ( 0.0725628 + mu ) * mu );

		return vec4f( a, b, c, d );

	}

`),
  el = I(`

	fn eonLtcBasis( wo: vec3f ) -> mat3x3f {

		let lenSqr = dot( wo.xy, wo.xy );
		let invLen = inverseSqrt( lenSqr );
		let x = select(
			vec3f( 1.0, 0.0, 0.0 ),
			vec3f( wo.x, wo.y, 0.0 ) * invLen,
			lenSqr > 0.0,
		);
		let y = vec3f( - x.y, x.x, 0.0 );

		return mat3x3f( x, y, vec3f( 0.0, 0.0, 1.0 ) );

	}

`),
  lp = I(
    `

	fn eonCltcPdf( wo: vec3f, wi: vec3f, roughness: f32 ) -> f32 {

		let toLtc = transpose( eonLtcBasis( wo ) );
		let wiLtc = toLtc * wi;
		let coeffs = eonLtcCoeffs( saturate( wo.z ), roughness );
		let a = coeffs.x;
		let b = coeffs.y;
		let c = coeffs.z;
		let d = coeffs.w;
		let detM = c * ( a - b * d );
		let wh = vec3f(
			c * ( wiLtc.x - b * wiLtc.z ),
			( a - b * d ) * wiLtc.y,
			- c * ( d * wiLtc.x - a * wiLtc.z ),
		);
		let lenSqr = max( dot( wh, wh ), 1e-7 );
		let vz = inverseSqrt( d * d + 1.0 );
		let s = 0.5 * ( 1.0 + vz );
		let jacobian = detM * detM / ( lenSqr * lenSqr );

		return jacobian * max( wh.z, 0.0 ) / ( PI * s );

	}

`,
    [ee, Ju, el],
  ),
  cp = I(
    `

	fn eonCltcDirection( wo: vec3f, roughness: f32, uv: vec2f ) -> vec3f {

		let coeffs = eonLtcCoeffs( saturate( wo.z ), roughness );
		let a = coeffs.x;
		let b = coeffs.y;
		let c = coeffs.z;
		let d = coeffs.w;
		let radius = sqrt( uv.x );
		let phi = 2.0 * PI * uv.y;
		let y = radius * sin( phi );
		let vz = inverseSqrt( d * d + 1.0 );
		let s = 0.5 * ( 1.0 + vz );
		let x = - mix( sqrt( max( 1.0 - y * y, 0.0 ) ), radius * cos( phi ), s );
		let wh = vec3f( x, y, sqrt( max( 1.0 - x * x - y * y, 0.0 ) ) );
		let wiUnnormalized = vec3f(
			a * wh.x + b * wh.z,
			c * wh.y,
			d * wh.x + wh.z,
		);
		let wi = normalize( eonLtcBasis( wo ) * wiUnnormalized );

		return wi;

	}

`,
    [ee, Ju, el],
  ),
  dp = I(
    `

	fn eonUniformHemisphereSample( uv: vec2f ) -> vec3f {

		let sinTheta = sqrt( max( 1.0 - uv.x * uv.x, 0.0 ) );
		let phi = 2.0 * PI * uv.y;
		return vec3f( sinTheta * cos( phi ), sinTheta * sin( phi ), uv.x );

	}

`,
    [ee],
  ),
  tl = I(`

	fn eonUniformProbability( wo: vec3f, roughness: f32 ) -> f32 {

		let mu = saturate( wo.z );
		return clamp( pow( roughness, 0.1 ), 0.0, 1.0 ) * (
			0.162925 + ( - 0.372058 + ( 0.538233 - 0.290822 * mu ) * mu ) * mu
		);

	}

`),
  hp = I(
    `

	fn eonDirection( wo: vec3f, roughness: f32, uv: vec2f ) -> vec3f {

		let uniformProbability = eonUniformProbability( wo, roughness );
		if ( uv.x <= uniformProbability && uniformProbability > 0.0 ) {

			return eonUniformHemisphereSample( vec2f( uv.x / uniformProbability, uv.y ) );

		}

		let cltcProbability = 1.0 - uniformProbability;
		let cltcUv = vec2f(
			( uv.x - uniformProbability ) / max( cltcProbability, 1e-7 ),
			uv.y,
		);
		return eonCltcDirection( wo, roughness, cltcUv );

	}

`,
    [cp, dp, tl],
  ),
  pp = I(
    `

	fn eonPdf( wo: vec3f, wi: vec3f, roughness: f32 ) -> f32 {

		// The EON proposal is defined over the positive hemisphere.
		if ( wo.z <= 0.0 || wi.z <= 0.0 ) {

			return 0.0;

		}

		let uniformProbability = eonUniformProbability( wo, roughness );
		let cltcProbability = 1.0 - uniformProbability;
		let uniformPdf = 1.0 / ( 2.0 * PI );

		return uniformProbability * uniformPdf +
			cltcProbability * eonCltcPdf( wo, wi, roughness );

	}

`,
    [ee, lp, tl],
  ),
  fp = _`

	fn velvetD( cosThetaH: f32, roughness: f32 ) -> f32 {

		var alpha = max( roughness, 0.07 );
		alpha = alpha * alpha;

		let invAlpha = 1.0 / alpha;
		let sqrCosThetaH = cosThetaH * cosThetaH;
		let sinThetaH = max( 1.0 - sqrCosThetaH, 0.001 );

		return ( 2.0 + invAlpha ) * pow( sinThetaH, 0.5 * invAlpha ) / ( 2.0 * PI );

	}

`,
  wr = _`

	fn velvetParamsInterpolate( i: i32, oneMinusAlphaSquared: f32 ) -> f32 {

		let p0 = array<f32, 5>( 25.3245, 3.32435, 0.16801, - 1.27393, - 4.85967 );
		let p1 = array<f32, 5>( 21.5473, 3.82987, 0.19823, - 1.97760, - 4.32054 );

		return mix( p1[ i ], p0[ i ], oneMinusAlphaSquared );

	}

`,
  ya = _`

	fn velvetL( x: f32, alpha: f32 ) -> f32 {

		let oneMinusAlpha = 1.0 - alpha;
		let oneMinusAlphaSquared = oneMinusAlpha * oneMinusAlpha;

		let a = ${wr}( 0, oneMinusAlphaSquared );
		let b = ${wr}( 1, oneMinusAlphaSquared );
		let c = ${wr}( 2, oneMinusAlphaSquared );
		let d = ${wr}( 3, oneMinusAlphaSquared );
		let e = ${wr}( 4, oneMinusAlphaSquared );

		return a / ( 1.0 + b * pow( abs( x ), c ) ) + d * x + e;

	}

`,
  Fn = _`

	fn velvetLambda( cosTheta: f32, alpha: f32 ) -> f32 {

		if ( abs( cosTheta ) < 0.5 ) {

			return exp( ${ya}( cosTheta, alpha ) );

		} else {

			return exp( 2.0 * ${ya}( 0.5, alpha ) - ${ya}( 1.0 - cosTheta, alpha ) );

		}

	}

`,
  mp = _`

	fn velvetG( cosThetaO: f32, cosThetaI: f32, roughness: f32 ) -> f32 {

		var alpha = max( roughness, 0.07 );
		alpha = alpha * alpha;

		return 1.0 / ( 1.0 + ${Fn}( cosThetaO, alpha ) + ${Fn}( cosThetaI, alpha ) );

	}

`,
  En = _`

	fn directionalAlbedoSheen( cosThetaIn: f32, alpha: f32 ) -> f32 {

		let cosTheta = saturate( cosThetaIn );
		let c = 1.0 - cosTheta;
		let c3 = c * c * c;

		return 0.65584461 * c3 + 1.0 / ( 4.16526551 + exp( -7.97291361 * sqrt( alpha ) + 6.33516894 ) );

	}

`,
  gp = _`

	fn sheenAlbedoScaling( wo: vec3f, wi: vec3f, surf: ${Re} ) -> f32 {

		var alpha = max( surf.sheenRoughness, 0.07 );
		alpha = alpha * alpha;

		let maxSheenColor = max( max( surf.sheenColor.r, surf.sheenColor.g ), surf.sheenColor.b );

		let eWo = ${En}( clamp( wo.z, 0.001, 1.0 ), alpha );
		let eWi = ${En}( clamp( wi.z, 0.001, 1.0 ), alpha );

		return min( 1.0 - maxSheenColor * eWo, 1.0 - maxSheenColor * eWi );

	}

`,
  xp = _`

	fn sheenColor( wo: vec3f, wi: vec3f, wh: vec3f, surf: ${Re} ) -> vec3f {

		let cosThetaO = clamp( wo.z, 0.001, 1.0 );
		let cosThetaI = clamp( wi.z, 0.001, 1.0 );
		let cosThetaH = wh.z;

		let D = ${fp}( cosThetaH, surf.sheenRoughness );
		let G = ${mp}( cosThetaO, cosThetaI, surf.sheenRoughness );

		// See equation (1) in http://www.aconty.com/pdf/s2017_pbs_imageworks_sheen.pdf
		var color = surf.sheenColor;
		color *= D * G / ( 4.0 * abs( cosThetaO * cosThetaI ) );

		return color;

	}

`,
  li = 32,
  ci = 16;
class vp extends Sc {
  constructor() {
    (super(li, li, 31),
      (this.type = Ae),
      (this.format = Xt),
      (this.minFilter = we),
      (this.magFilter = we),
      (this.dielectricLayerCount = 10),
      (this.transmissiveLayerCount = 10),
      (this.minIoR = 1),
      (this.maxIoR = 2.5),
      (this.sampleConductorFn = oe("_sampleConductorFn", this)),
      (this.sampleDielectricFn = oe("_sampleDielectricFn", this)),
      (this.sampleTransmissiveFn = oe("_sampleTransmissiveFn", this)));
  }
  generate(e) {
    const {
        dielectricLayerCount: t,
        transmissiveLayerCount: r,
        minIoR: i,
        maxIoR: s,
      } = this,
      a = {
        outputTarget: Ic(this).toWriteOnly(),
        globalId: Te,
        eta: B(1),
        layer: B(0, "uint"),
        includeFresnel: B(0),
        includeRefraction: B(0),
      },
      o = [li / ci, li / ci, 1],
      u = new xe(uh(a.outputTarget)(a), { workgroupSize: [ci, ci, 1] });
    ((a.layer.value = 0),
      (a.eta.value = 1),
      (a.includeFresnel.value = 0),
      (a.includeRefraction.value = 0),
      e.compute(u.kernel, o));
    for (let m = 0; m < t; m++)
      (a.layer.value++,
        (a.eta.value = 1 / Ma.mapLinear(m, 0, t - 1, i, s)),
        (a.includeFresnel.value = 1),
        e.compute(u.kernel, o));
    ((a.includeFresnel.value = 1), (a.includeRefraction.value = 1));
    for (let m = 0; m < r; m++) {
      const x = Ma.mapLinear(m, 0, r - 1, i, s);
      ((a.layer.value = 1 + t + m),
        (a.eta.value = 1 / x),
        e.compute(u.kernel, o),
        (a.layer.value = 1 + t + r + m),
        (a.eta.value = x),
        e.compute(u.kernel, o));
    }
    u.dispose();
    const c = _`
			fn mapLinearClamped( v: f32, a0: f32, a1: f32, b0: f32, b1: f32 ) -> f32 {

				let mapped = saturate( ( v - a0 ) / ( a1 - a0 ) );
				return mix( b0, b1, mapped );

			}
		`,
      l = Cc(this).setName("turquinTexture"),
      d = Oi(this).setName("turquinSampler"),
      p = 1 / (1 + t + 2 * r);
    ((this._sampleConductorFn = _`
			fn sampleConductor( cosTheta0: f32, roughness: f32 ) -> f32 {

				let layer = 0.5;
				let uvw = vec3f( cosTheta0, roughness, layer * ${p} );
				return textureSampleLevel( ${l}, ${d}, uvw, 0 ).r;

			}
		`),
      (this._sampleDielectricFn = _`
			fn sampleDielectric( cosTheta0: f32, roughness: f32, ior: f32 ) -> f32 {

				let blockStart = 1.0;
				let layer = ${c}(
					ior,
					f32( ${i} ), f32( ${s} ),
					0.5, f32( ${t} ) - 0.5,
				) + blockStart;

				let uvw = vec3f( cosTheta0, roughness, layer * ${p} );
				return textureSampleLevel( ${l}, ${d}, uvw, 0 ).r;

			}
		`));
    const f = 1 + t,
      h = 1 + t + r;
    this._sampleTransmissiveFn = _`
			fn sampleTransmissive( cosTheta0: f32, roughness: f32, ior: f32, entering: bool ) -> f32 {

				let blockStart = select(
					f32( ${h} ),
					f32( ${f} ),
					entering
				);
				let layer = ${c}(
					ior,
					f32( ${i} ), f32( ${s} ),
					0.5, f32( ${r} ) - 0.5,
				) + blockStart;

				let uvw = vec3f( cosTheta0, roughness, layer * ${p} );
				return textureSampleLevel( ${l}, ${d}, uvw, 0 ).r;

			}
		`;
  }
}
const Ln = gt(1.5),
  zn = gt(1e6);
class yp extends np {
  constructor(e = {}) {
    super();
    const {
      specularBrdf: t = Fu,
      specularBtdf: r = Eu,
      diffuseBrdf: i = up,
      fresnelMix: s = rh,
      conductorFresnel: a = nh,
      fresnelCoat: o = oh,
      iridescentFresnel: u = Wu,
    } = e;
    ((this.turquinTexture = new vp()),
      (this.specularBrdf = t),
      (this.specularBtdf = r),
      (this.diffuseBrdf = i),
      (this.fresnelMix = s),
      (this.conductorFresnel = a),
      (this.fresnelCoat = o),
      (this.iridescentFresnel = u),
      (this.transmissionFresnel = sh(u)));
  }
  init(e) {
    this.turquinTexture.generate(e);
  }
  getBsdfNode() {
    this._bsdfEvalFunc = _`

			// The material is organized as one scoped block per lobe in cascade order - clearcoat,
			// sheen, transmission, specular, diffuse - each accumulating into a shared result and
			// guarding its own hemisphere.
			// TODO: energy only cascades downward through front faces, so the layers are always traversed
			// outside-in and cannot reflect energy back into the glass from below.
			fn bsdfEval( ctx: ${un}, surf: ${Re} ) -> vec3f {

				let NdotV = ctx.V.z;
				let NdotL = ctx.L.z;

				// Each lobe contributes into "result" within its own scope, evaluated in cascade.
				// "attenuation" carries the fraction of energy each layer passes through to
				// the layers beneath it. Every lobe guards its own hemisphere.
				var result = vec3f( 0.0 );
				var attenuation = vec3f( 1.0 );

				// clearcoat
				if ( NdotL > 0.0 && surf.clearcoat > 0.0 ) {

					// the clearcoat evaluates in its own frame
					let toClearcoatMat = surf.clearcoatInvBasis * surf.normalBasis;
					let Vc = normalize( toClearcoatMat * ctx.V );
					let Lc = normalize( toClearcoatMat * ctx.L );
					let Hc = normalize( toClearcoatMat * ctx.H );
					let NdotVc = Vc.z;

					let clearcoatAlpha = surf.clearcoatRoughness * surf.clearcoatRoughness;

					// reuse the same pattern for energy conservation used in the dielectric layer
					let clearcoatEnergySS = max( ${this.turquinTexture.sampleConductorFn}( NdotVc, surf.clearcoatRoughness ), 1e-5 );
					let clearcoatBoost = 1.0 + ${rt}( 1.5 ) * ( 1.0 - clearcoatEnergySS ) / clearcoatEnergySS;

					let clearcoatSpecular = ${this.specularBrdf}( Vc, Lc, Hc, vec2( clearcoatAlpha ) ) * clearcoatBoost;
					let clearcoatFresnel = ${Yt}( abs( dot( Vc, Hc ) ), ${rt}( 1.5 ) );

					// retrieve specular energy reflected by this layer
					let clearcoatFresnelEnergySS = ${this.turquinTexture.sampleDielectricFn}( NdotVc, surf.clearcoatRoughness, 1.5 ) * clearcoatBoost;

					result += surf.clearcoat * clearcoatFresnel * clearcoatSpecular;
					attenuation *= 1.0 - surf.clearcoat * clearcoatFresnelEnergySS;

				}

				// sheen
				if ( NdotL > 0.0 && surf.sheen > 0.0 ) {

					result += attenuation * surf.sheen * ${xp}( ctx.V, ctx.L, ctx.H, surf );
					attenuation *= mix( 1.0, ${gp}( ctx.V, ctx.L, surf ), surf.sheen );

				}

				// transmission
				// handles specular reflection and transmission
				if ( surf.transmission > 0.0 ) {

					let matchedIor = ${Rr}( surf.eta );

					// anisotropic roughness along tangent, bitangent
					let alphaB = surf.roughness * surf.roughness;
					let alphaT = mix( alphaB, 1.0, surf.anisotropy * surf.anisotropy );
					let alpha = vec2( alphaT, alphaB );

					// multiscatter compensation
					var glassBoost = 0.0;
					if ( matchedIor ) {

						glassBoost = 1.0;

					} else if ( surf.thinWall ) {

						// thin wall halves are reflection-shaped so each is compensated with the conductor albedo at its own roughness.
						glassBoost = 1.0 / max( ${this.turquinTexture.sampleConductorFn}( NdotV, surf.roughness ), 1e-5 );

					} else {

						// volumetric bsdf is scaled by its total reflected + refracted energy
						glassBoost = 1.0 / max( ${this.turquinTexture.sampleTransmissiveFn}( NdotV, surf.roughness, surf.ior, surf.frontFace ), 1e-5 );

					}

					let fresnelCosine = select( ctx.VdotH, NdotV, surf.thinWall );
					let fresnel = ${this.transmissionFresnel}( fresnelCosine, surf );

					if ( NdotL < 0.0 ) {

						var refraction = vec3f( 0.0 );
						if ( surf.thinWall && ! matchedIor ) {

							// evaluate the flipped reflection, compensated at the remapped roughness
							let wiMirror = vec3f( ctx.L.xy, - ctx.L.z );
							let thinWallAlpha = vec2f( ${ha}( alphaB, surf.ior ) );
							let thinWallEnergySS = max( ${this.turquinTexture.sampleConductorFn}( NdotV, sqrt( thinWallAlpha.x ) ), 1e-5 );
							refraction = fresnel.transmittance * ${this.specularBrdf}( ctx.V, wiMirror, ctx.H, thinWallAlpha ) / thinWallEnergySS;

						} else if ( ! matchedIor ) {

							// The default BTDF contains the plain dielectric Fresnel complement. Replace it
							// with the colored thin-film-aware coefficient shared by sampling and the PDF.
							let dielectricTransmittance = 1.0 - ${Yr}( abs( ctx.VdotH ), surf.eta );
							if ( dielectricTransmittance > EPSILON ) {

								refraction = ${this.specularBtdf}( ctx.V, ctx.L, ctx.H, alpha, surf.eta ) *
									fresnel.transmittance / dielectricTransmittance * glassBoost;

							}

						}

						// the refracted half is not attenuated by the layers above. A volume is entered and exited,
						// so each crossing takes the square root of the color, as in Cycles
						let transmissionTint = select( sqrt( surf.color ), surf.color, surf.thinWall );
						result += ( 1.0 - surf.metalness ) * surf.transmission * refraction * transmissionTint;

					} else {

						// the raw single scatter lobe scaled by the glass compensation boost rather
						// than the opaque dielectric boost
						let specular = ${this.specularBrdf}( ctx.V, ctx.L, ctx.H, alpha );
						let dielectricSpecular = specular * glassBoost;

						let reflection = dielectricSpecular * fresnel.reflectance;

						result += attenuation * ( 1.0 - surf.metalness ) * surf.transmission * reflection;

					}

				}

				// specular
				// metallic + dielectric + iridescence
				if ( NdotL > 0.0 ) {

					// anisotropic roughness along tangent, bitangent
					let alphaB = surf.roughness * surf.roughness;
					let alphaT = mix( alphaB, 1.0, surf.anisotropy * surf.anisotropy );
					let alpha = vec2( alphaT, alphaB );

					// Sample the single scatter energy for specular at the given roughness
					let energySS = max( ${this.turquinTexture.sampleConductorFn}( NdotV, surf.roughness ), 1e-5 );
					let specular = ${this.specularBrdf}( ctx.V, ctx.L, ctx.H, alpha );

					// metallic with the multiscatter comp
					let metallicBoost = 1.0 + surf.color * ( 1.0 - energySS ) / energySS;
					let metallicSpecular = specular * metallicBoost;
					var metallicReflectance = ${this.conductorFresnel}( ctx.VdotH, surf.color, vec3f( 1.0 ) );

					// dielectric with the multiscatter comp
					let dielectricBoost = 1.0 + surf.f0 * ( 1.0 - energySS ) / energySS;
					let dielectricSpecular = specular * dielectricBoost;

					// KHR_materials_specular: fold the specular color and intensity into the dielectric f0.
					// Schlick is used on both hit sides, matching Cycles - the opaque specular carries no
					// TIR so the energy removed from the base always matches the energy paid back
					let dielectricF0 = min( surf.f0 * surf.specularColor, vec3f( 1.0 ) );
					let dielectricFr = ${Yi}( ctx.VdotH, dielectricF0, vec3f( 1.0 ) );
					var dielectricReflectance = surf.specularIntensity * dielectricFr;

					// iridescence
					var filmFresnelMax = 0.0;
					if ( surf.iridescence > 0.0 ) {

						// the media on either side of the film - air outside and the volume interior
						// as the base on front faces, swapped on back faces so TIR can take effect
						let outsideIor = select( surf.ior, 1.0, surf.frontFace );
						let filmBaseIor = select( 1.0, surf.ior, surf.frontFace );

						let metallicFilmFresnel = ${this.iridescentFresnel}( ctx.VdotH, surf.color, surf.iridescenceIor, outsideIor, surf.iridescenceThickness );
						metallicReflectance = mix( metallicReflectance, metallicFilmFresnel, surf.iridescence );

						let dielectricFilmFresnel = ${this.iridescentFresnel}( ctx.VdotH, vec3f( ${rt}( filmBaseIor ) ), surf.iridescenceIor, outsideIor, surf.iridescenceThickness );
						dielectricReflectance = mix( dielectricReflectance, dielectricFilmFresnel, surf.iridescence );
						filmFresnelMax = max( max( dielectricFilmFresnel.r, dielectricFilmFresnel.g ), dielectricFilmFresnel.b );

					}

					let metallic = metallicSpecular * metallicReflectance;
					let dielectric = dielectricSpecular * dielectricReflectance;

					// The energy the specular interface takes from the layers below, at the lobe's specular color
					// and intensity. The table holds the albedo at the ior's f0, and the Schlick albedo is linear
					// in f0, so the tinted albedo slides from it toward the conductor albedo at f0 = 1
					let iorEnergySS = ${this.turquinTexture.sampleDielectricFn}( NdotV, surf.roughness, surf.ior );
					let tintedEnergySS = iorEnergySS + ( dielectricF0 - surf.f0 ) * ( energySS - iorEnergySS ) / ( 1.0 - surf.f0 );
					let fresnelEnergySS = surf.specularIntensity * tintedEnergySS * dielectricBoost;

					result += attenuation * mix( ( 1.0 - surf.transmission ) * dielectric, metallic, surf.metalness );
					attenuation *= ( 1.0 - surf.metalness ) * mix( 1.0 - fresnelEnergySS, vec3f( 1.0 - filmFresnelMax ), surf.iridescence );

				}

				// diffuse
				if ( NdotL > 0.0 ) {

					// the dielectric base mixes diffuse with transmission - the transmissive half
					// is carried by the glass lobe above
					let diffuseVdotH = sqrt( saturate( 0.5 * ( 1.0 + dot( ctx.V, ctx.L ) ) ) );
					let reflection = ${this.diffuseBrdf}( NdotV, NdotL, diffuseVdotH, surf );
					let diffuse = ( 1.0 - surf.transmission ) * reflection;

					result += attenuation * diffuse;

				}

				return result;

			}

		`;
    const e = this.getBsdfEvalPdfNode();
    return _`

			fn bsdfSample( worldWo: vec3f, surf: ${Re} ) -> ${Et} {

				var result: ${Et};
				result.color = vec3f( 0.0 );
				result.isTransmissive = false;
				result.direction = vec3f( 0.0 );
				result.pdf = 0.0;

				let wo = normalize( surf.normalInvBasis * worldWo );
				let woClearcoat = normalize( surf.clearcoatInvBasis * worldWo );

				// TODO: mirror bsdfEval's layer structure - the glass layer should own both its
				// reflection and refraction halves
				// lobe selection weights and cumulative bounds in cascade order:
				// clearcoat, specular, transmission, diffuse
				let weights = ${hn}( wo, wo, woClearcoat, vec3( 0, 0, 1 ), ${Ln}, surf );
				let cdfClearcoat = weights.clearcoat;
				let cdfSpecular = cdfClearcoat + weights.specular;
				let cdfTransmission = cdfSpecular + weights.transmission;
				let cdfTotal = cdfTransmission + weights.diffuse;

				// random samples for lobes
				let lobeSample = ${Wt}( ${Cd} ) * cdfTotal;
				let directionUV = ${Je}( ${gu} );

				// output
				var wi: vec3f;
				var wh: vec3f;

				// TODO: see if we can clean up these flags so they're not necessary
				var isTransmissionLobe = false;
				var isDeltaTransmission = false;
				var deltaTransmittance = vec3f( 1.0 );
				var deltaProbability = 1.0;
				var isDead = false;

				if ( lobeSample <= cdfClearcoat ) {

					// clearcoat
					let clearcoatAlpha = surf.clearcoatRoughness * surf.clearcoatRoughness;
					let whCoat = ${Ir}( woClearcoat, vec2( clearcoatAlpha ), directionUV );
					let wiCoat = - normalize( reflect( woClearcoat, whCoat ) );

					wi = normalize( surf.normalInvBasis * surf.clearcoatBasis * wiCoat );
					wh = normalize( surf.normalInvBasis * surf.clearcoatBasis * whCoat );

					// reflected rays must leave above the geometry surface - flip rays that land
					// below it due to the shading normal. Rays below the shading hemisphere are
					// left as is since their loss is refunded by the energy compensation tables
					let faceNormal = normalize( surf.normalInvBasis * surf.faceNormal );
					let geomDotDir = dot( wi, faceNormal );
					if ( wi.z > 0.0 && geomDotDir < 0.0 ) {

						wi = normalize( wi - 2.0 * geomDotDir * faceNormal );

					}

				} else if ( lobeSample <= cdfSpecular ) {

					// specular
					// anisotropic roughness along tangent, bitangent
					let alphaB = surf.roughness * surf.roughness;
					let alphaT = mix( alphaB, 1.0, surf.anisotropy * surf.anisotropy );
					let alpha = vec2( alphaT, alphaB );

					wh = ${Ir}( wo, alpha, directionUV );
					wi = - normalize( reflect( wo, wh ) );

					// reflected rays must leave above the geometry surface - flip rays that land
					// below it due to the shading normal. Rays below the shading hemisphere are
					// left as is since their loss is refunded by the energy compensation tables
					let faceNormal = normalize( surf.normalInvBasis * surf.faceNormal );
					let geomDotDir = dot( wi, faceNormal );
					if ( wi.z > 0.0 && geomDotDir < 0.0 ) {

						wi = normalize( wi - 2.0 * geomDotDir * faceNormal );

					}

				} else if ( lobeSample <= cdfTransmission ) {

					// transmission
					isTransmissionLobe = true;

					// anisotropic roughness along tangent, bitangent
					let alphaB = surf.roughness * surf.roughness;
					let alphaT = mix( alphaB, 1.0, surf.anisotropy * surf.anisotropy );
					let alpha = vec2( alphaT, alphaB );

					// sample the half vector first and select reflection or refraction by the
					// facet fresnel, matching Cycles - total internal reflection drives the
					// fresnel to 1 so TIR facets always reflect with a matching pdf
					wh = ${Ir}( wo, alpha, directionUV );

					let fresnelCosine = select( dot( wo, wh ), wo.z, surf.thinWall );
					let fresnel = ${this.transmissionFresnel}( fresnelCosine, surf );

					let fresnelSample = ( lobeSample - cdfSpecular ) / ( cdfTransmission - cdfSpecular );
					let doReflect = fresnelSample < fresnel.reflectProbability;
					if ( doReflect ) {

						wi = - normalize( reflect( wo, wh ) );

					} else if ( ${Rr}( surf.eta ) ) {

						// With no IOR boundary, rough transmission collapses to straight-through
						// delta transmission independent of the sampled microfacet.
						wi = - wo;
						wh = vec3f( 0.0, 0.0, 1.0 );
						isDeltaTransmission = true;
						deltaTransmittance = fresnel.transmittance;
						deltaProbability = 1.0 - fresnel.reflectProbability;

					} else if ( surf.thinWall ) {

						// model the double refraction as a single reflection flipped through the
						// surface at the remapped thin wall roughness
						let thinWallAlpha = vec2f( ${ha}( alphaB, surf.ior ) );
						wh = ${Ir}( wo, thinWallAlpha, directionUV );
						wi = - normalize( reflect( wo, wh ) );
						wi = vec3f( wi.xy, - wi.z );

					} else {

						wi = refract( - wo, wh, surf.eta );

						// "refract" returns zero on total internal reflection, so reflect instead and let "isDead" drop it
						if ( dot( wi, wi ) == 0.0 ) {

							wi = - normalize( reflect( wo, wh ) );

						}

					}

					// the facet choice must agree with the resulting hemisphere - reflection above,
					// transmission below. Mismatched samples are dropped since their loss is
					// refunded by the energy compensation tables
					isDead = doReflect != ( wi.z > 0.0 );

				} else if ( lobeSample <= cdfTotal ) {

					// diffuse
					// all diffuse BRDF variants share the EON sampling proposal
					wi = ${hp}( wo, surf.diffuseRoughness, directionUV );
					wh = normalize( wi + wo );

					// reflected rays must leave above the geometry surface - flip rays that land
					// below it due to the shading normal. Rays below the shading hemisphere are
					// left as is since their loss is refunded by the energy compensation tables
					let faceNormal = normalize( surf.normalInvBasis * surf.faceNormal );
					let geomDotDir = dot( wi, faceNormal );
					if ( wi.z > 0.0 && geomDotDir < 0.0 ) {

						wi = normalize( wi - 2.0 * geomDotDir * faceNormal );

					}

				}

				let worldWi = normalize( surf.normalBasis * wi );
				if ( isDeltaTransmission ) {

					// Cycles represents a singular event with a large matching BSDF and PDF. Their
					// ratio preserves throughput while forward MIS correctly gives the event full weight.
					let transmissionTint = select( sqrt( surf.color ), surf.color, surf.thinWall );
					result.color = ( 1.0 - surf.metalness ) * surf.transmission * transmissionTint *
						deltaTransmittance * ${zn};
					result.direction = worldWi;
					result.pdf = weights.transmission * deltaProbability * ${zn};
					result.isTransmissive = dot( worldWi, surf.faceNormal ) < 0.0;

				} else {

					// evaluate the shared eval / pdf function for the sampled direction so the sample
					// and light-sampling paths can never disagree on color or pdf
					result = ${e}( worldWo, worldWi, surf );

				}

				// mismatched glass facets and reflection lobe samples that land below the
				// hemisphere carry no energy - their loss is refunded by the compensation tables
				let invalid = isDead || ( ! isTransmissionLobe && wi.z <= 0.0 );
				result.color *= select( 1.0, 0.0, invalid );

				return result;

			}

		`;
  }
  getBsdfEvalPdfNode() {
    if (this._bsdfEvalPdfNode) return this._bsdfEvalPdfNode;
    this._bsdfEvalFunc || this.getBsdfNode();
    const e = this._bsdfEvalFunc;
    return (
      (this._bsdfEvalPdfNode = _`

			fn bsdfEvalPdf( worldWo: vec3f, worldWi: vec3f, surf: ${Re} ) -> ${Et} {

				var result: ${Et};
				result.color = vec3f( 0.0 );
				result.isTransmissive = false;
				result.direction = worldWi;
				result.pdf = 0.0;

				let wo = normalize( surf.normalInvBasis * worldWo );
				let wi = normalize( surf.normalInvBasis * worldWi );
				let woClearcoat = normalize( surf.clearcoatInvBasis * worldWo );

				let isTransmission = wi.z < 0.0;
				if ( isTransmission && ${Rr}( surf.eta ) ) {

					// Delta transmission has no finite solid-angle BSDF or PDF. It is handled
					// explicitly by bsdfSample, matching PBRT-v4's eta == 1 path.
					return result;

				}

				// reconstruct the half vector bsdfSample would have used for this direction -
				// reflections use the standard half vector while refractions use the generalized
				// form scaled by the ior ratio, oriented into the upper hemisphere
				var wh: vec3f;
				if ( ! isTransmission ) {

					wh = normalize( wo + wi );

				} else if ( surf.thinWall ) {

					// thin wall transmission is modeled as a reflection flipped through the surface
					wh = normalize( wo + vec3f( wi.xy, - wi.z ) );

				} else {

					wh = normalize( wi + wo * surf.eta );
					wh *= sign( wh.z );

				}

				let weights = ${hn}( wo, wo, woClearcoat, vec3( 0, 0, 1 ), ${Ln}, surf );

				// TODO: mirror bsdfEval's layer structure - the glass layer should own both its
				// reflection and refraction halves
				// pdf mixture - every lobe that can produce the direction contributes its share,
				// in the same cascade order and with the same terms as bsdfSample

				// clearcoat
				if ( weights.clearcoat > 0.0 ) {

					// the clearcoat lobe evaluates in its own frame
					let toClearcoatMat = surf.clearcoatInvBasis * surf.normalBasis;
					let wiClearcoat = normalize( toClearcoatMat * wi );
					if ( wiClearcoat.z > 0.0 ) {

						let whClearcoat = normalize( toClearcoatMat * wh );
						let clearcoatAlpha = surf.clearcoatRoughness * surf.clearcoatRoughness;
						result.pdf += weights.clearcoat * ${Cr}( woClearcoat, whClearcoat, vec2( clearcoatAlpha ) );

					}

				}

				// specular
				if ( weights.specular > 0.0 && wi.z > 0.0 ) {

					// anisotropic roughness along tangent, bitangent
					let alphaB = surf.roughness * surf.roughness;
					let alphaT = mix( alphaB, 1.0, surf.anisotropy * surf.anisotropy );
					let alpha = vec2( alphaT, alphaB );

					result.pdf += weights.specular * ${Cr}( wo, wh, alpha );

				}

				// transmission
				if ( weights.transmission > 0.0 ) {

					// anisotropic roughness along tangent, bitangent
					let alphaB = surf.roughness * surf.roughness;
					let alphaT = mix( alphaB, 1.0, surf.anisotropy * surf.anisotropy );
					let alpha = vec2( alphaT, alphaB );

					// the glass lobe selects reflection or refraction by the facet fresnel so
					// each side carries the corresponding share of the transmission pdf
					let fresnelCosine = select( dot( wo, wh ), wo.z, surf.thinWall );
					let fresnel = ${this.transmissionFresnel}( fresnelCosine, surf );

					if ( wi.z > 0.0 ) {

						result.pdf += weights.transmission * fresnel.reflectProbability * ${Cr}( wo, wh, alpha );

					} else if ( surf.thinWall ) {

						// the flipped reflection shares the reflection pdf at the remapped roughness
						let thinWallAlpha = vec2f( ${ha}( alphaB, surf.ior ) );
						result.pdf += weights.transmission * ( 1.0 - fresnel.reflectProbability ) * ${Cr}( wo, wh, thinWallAlpha );

					} else {

						result.pdf += weights.transmission * ( 1.0 - fresnel.reflectProbability ) * ${Au}( wo, wi, wh, alpha, surf.eta );

					}

				}

				// diffuse
				if ( weights.diffuse > 0.0 ) {

					result.pdf += weights.diffuse * ${pp}( wo, wi, surf.diffuseRoughness );

				}

				//

				// construct the scatter context
				var ctx: ${un};
				ctx.V = wo;
				ctx.L = wi;
				ctx.H = wh;
				ctx.VdotH = saturate( dot( wo, wh ) );

				// evaluate the bsdf for the direction
				result.color = ${e}( ctx, surf ) * abs( wi.z );

				// a direction crossing below the surface enters or leaves the volume
				result.isTransmissive = isTransmission && dot( worldWi, surf.faceNormal ) < 0.0;

				return result;

			}

		`),
      this._bsdfEvalPdfNode
    );
  }
}
const wt = new $e(),
  di = new Ao(),
  bp = 250,
  wp = 16,
  On = 1.15,
  Wn = 2,
  _p = 4096,
  Un = { strategy: zr, targetLeafSize: 5 },
  $p = 4,
  ba = 0,
  wa = 1,
  hi = 2;
async function Tp(n, e, t) {
  const r = (c) =>
      typeof SharedArrayBuffer < "u" && c.buffer instanceof SharedArrayBuffer
        ? c
        : c.slice(),
    { position: i } = e.attributes,
    { index: s } = e,
    a = i.array,
    o = s ? s.array : null;
  ((i.array = r(a)), s && (s.array = r(o)));
  const u = await n.generate(e, t);
  return (
    (i.array = a),
    s && (o.set(s.array), (s.array = o), (s.needsUpdate = !0)),
    u
  );
}
class Hn {
  constructor(e, t) {
    ((this.key = t),
      (this.renderer = e),
      (this.texture = null),
      (this.hash = null));
    const r = new et(new Uint8Array([255, 255, 255, 255]), 1, 1);
    ((r.minFilter = we), (r.magFilter = we), (this.colorTex = r));
  }
  dispose() {
    var e;
    (this.colorTex.dispose(), (e = this.texture) == null || e.dispose());
  }
  setFromScene(e) {
    var o, u;
    const { renderer: t, key: r, colorTex: i } = this;
    let s = e[r],
      a = "";
    if (s)
      s.isColor
        ? ((i.image.data[0] = s.r * 255),
          (i.image.data[1] = s.g * 255),
          (i.image.data[2] = s.b * 255),
          (i.image.data[3] = 255),
          (s = i),
          (a = i.image.data.join()),
          (i.needsUpdate = a !== this.hash))
        : s.isCubeTexture
          ? ((a = null), (s = new Qh(t).generate(s)))
          : ((a = s.uuid + "_" + s.version),
            a !== this.hash &&
              ((s = s.clone()), (s.minFilter = we), (s.magFilter = we)));
    else {
      const c = t.getClearAlpha();
      (t.getClearColor(di),
        (i.image.data[0] = di.r * 255),
        (i.image.data[1] = di.g * 255),
        (i.image.data[2] = di.b * 255),
        (i.image.data[3] = c * 255),
        (s = i),
        (a = i.image.data.join()),
        (i.needsUpdate = a !== this.hash));
    }
    if (a === null)
      return (
        (o = this.texture) == null || o.dispose(),
        (this.texture = s),
        (this.hash = null),
        !0
      );
    {
      const c = a !== this.hash;
      return (
        c &&
          ((u = this.texture) == null || u.dispose(),
          (this.texture = s),
          (this.hash = a)),
        c
      );
    }
  }
}
class Sp extends Fo {
  get maxBounces() {
    return this._pathTracer.maxBounces;
  }
  set maxBounces(e) {
    ((this._pathTracer.maxBounces = e), this.reset());
  }
  get frameBudget() {
    return this._pathTracer.frameBudget;
  }
  set frameBudget(e) {
    this._pathTracer.frameBudget = e;
  }
  get frameTime() {
    return this._pathTracer.timing.frameTime;
  }
  get maxTransparentBounces() {
    return this._pathTracer.maxTransparentBounces;
  }
  set maxTransparentBounces(e) {
    ((this._pathTracer.maxTransparentBounces = e), this.reset());
  }
  get maxSubsurfaceBounces() {
    return this._pathTracer.maxSubsurfaceBounces;
  }
  set maxSubsurfaceBounces(e) {
    ((this._pathTracer.maxSubsurfaceBounces = e), this.reset());
  }
  get maxSamples() {
    return this._pathTracer.maxSamples;
  }
  set maxSamples(e) {
    var t;
    ((this._pathTracer.maxSamples = e),
      (t = this._denoiser) == null || t.reset());
  }
  get complete() {
    const e = this.maxSamples,
      t = this._denoiser;
    return e > 0 && this._lastSampleCounts.min >= e && (!t || t.complete);
  }
  async getSampleCountsAsync() {
    const e = this._pathTracer,
      t = this._lastSampleCounts,
      r = await e.getSampleCountsAsync();
    ((t.min = r.min), (t.max = r.max), (t.avg = r.avg));
    const i = this.getRenderTime() / 1e3;
    return ((t.samplesPerSecond = i > 0 ? t.avg / i : 0), { ...t });
  }
  get transmissiveBackground() {
    return this._transmissiveBackground;
  }
  set transmissiveBackground(e) {
    this._transmissiveBackground !== e &&
      ((this._transmissiveBackground = e),
      this._pathTracer.setTransmissiveBackground(e));
  }
  get filterGlossyFactor() {
    return this._filterGlossyFactor;
  }
  set filterGlossyFactor(e) {
    this._filterGlossyFactor !== e &&
      ((this._filterGlossyFactor = e), this._pathTracer.setFilterGlossy(e));
  }
  get multipleImportanceSampling() {
    return this._multipleImportanceSampling;
  }
  set multipleImportanceSampling(e) {
    this._multipleImportanceSampling !== e &&
      this.setMultipleImportanceSampling(e);
  }
  get clampDirect() {
    return this._clampDirect;
  }
  set clampDirect(e) {
    ((e = Math.max(0, e)),
      this._clampDirect !== e &&
        ((this._clampDirect = e),
        this._pathTracer.setClamping(e, this._clampIndirect)));
  }
  get clampIndirect() {
    return this._clampIndirect;
  }
  set clampIndirect(e) {
    ((e = Math.max(0, e)),
      this._clampIndirect !== e &&
        ((this._clampIndirect = e),
        this._pathTracer.setClamping(this._clampDirect, e)));
  }
  get target() {
    return this._pathTracer.outputTarget ?? null;
  }
  get fadeState() {
    return this._fadeState;
  }
  get lowResTarget() {
    return this._lowResTarget;
  }
  get lowResMode() {
    return this._pathTracer.lowResMode;
  }
  get compiling() {
    return this._pathTracer.compiling;
  }
  get textureAtlas() {
    return this._bvhData.textureAtlas;
  }
  useMegakernel(e) {
    const t = this._pathTracer.maxSamples;
    (this._pathTracer.dispose(),
      (this._pathTracer = e ? new Ih(this._renderer) : new kn(this._renderer)),
      (this._pathTracer.maxSamples = t),
      (this._timingCount = 0),
      this._pathTracer.setBVHData(this._bvhData),
      this._pathTracer.setMaterial(this.material),
      this._pathTracer.setRandom(this.random),
      this._pathTracer.setMultipleImportanceSampling(
        this.multipleImportanceSampling,
      ),
      this._pathTracer.setTransmissiveBackground(this._transmissiveBackground),
      this._pathTracer.setFilterGlossy(this._filterGlossyFactor),
      this._pathTracer.setClamping(this._clampDirect, this._clampIndirect),
      this._pathTracer.setAccumulateAux(
        !!(this._denoiser && this._denoiser.useAuxiliaryBuffers),
      ),
      this.setCamera(this.camera),
      this._pathTracer.setEnvironment(this._environmentCache.texture),
      this._pathTracer.setBackground(this._backgroundCache.texture),
      this.updateEnvironment(),
      this.updateLights());
  }
  constructor(e) {
    (super(),
      (this._renderer = e),
      (this._timer = new kc()),
      (this._environmentCache = new Hn(e, "environment")),
      (this._backgroundCache = new Hn(e, "background")),
      (this._resetTime = -1),
      (this._fadeState = 0),
      (this._lastSampleCounts = {
        min: 0,
        max: 0,
        avg: 0,
        samplesPerSecond: 0,
      }),
      (this._size = new $e()),
      (this._blitQuad = new Qt(new xd())),
      (this._timingCount = 0),
      (this._frameTimeTotal = 0),
      (this._frameTimeCount = 0),
      (this._warnedTimestamps = !1),
      (this._fullFrameBudget = null),
      (this._lowResTarget = new xt(1, 1)),
      (this._lowResTarget.type = jr),
      (this._lowResTarget.generateMipmaps = !1),
      (this._pathTracer = new kn(e)),
      (this._denoiser = null),
      (this._upscaler = null),
      (this._onDenoiserProgress = (t) =>
        this.dispatchEvent({
          type: "progress",
          stage: "denoising",
          progress: t.progress,
        })),
      (this._stage = hi),
      (this._sceneRequest = 0),
      (this._pendingBVHs = new WeakMap()),
      (this.minSamples = 1),
      (this.renderDelay = 16),
      (this.fadeDuration = 250),
      (this.dynamicLowRes = !0),
      (this.lowResScale = 0.1),
      (this.adaptiveDynamicRes = !0),
      (this.adaptiveFrameBudget = !0),
      (this.targetFrameTime = 16),
      (this.renderScale = 1),
      (this.synchronizeRenderSize = !0),
      (this.renderToCanvas = !0),
      (this.asyncCompile = !1),
      (this.generateMissingAttributes = !0),
      (this.commonAttributes = ["normal", "tangent"]),
      (this.stableNoise = !0),
      (this.pause = !1),
      (this.filterGlossyFactor = 1),
      (this._clampDirect = 0),
      (this._clampIndirect = 10),
      (this.multipleImportanceSampling = !0),
      (this.transmissiveBackground = ls),
      (this.random = Fa),
      (this.material = new yp()),
      (this._invViewProjectionMatrix = B(new he())),
      (this._cameraRayFnHandle = null),
      (this._BVHWorker = null),
      (this.tlasStrategy = null),
      (this._lastCompleteCheck = 0),
      (this._wasComplete = !1),
      this.setMaterial(this.material),
      this.setRandom(this.random),
      this.setScene(new Bc(), new Eo()));
  }
  setMultipleImportanceSampling(e) {
    ((this._multipleImportanceSampling = e),
      this._pathTracer.setMultipleImportanceSampling(e),
      this.reset());
  }
  setDenoiser(e) {
    var t, r;
    ((t = this._denoiser) == null || t.reset(),
      (r = this._denoiser) == null ||
        r.removeEventListener("progress", this._onDenoiserProgress),
      (this._denoiser = e),
      e &&
        (e.init(this._renderer),
        e.addEventListener("progress", this._onDenoiserProgress)),
      this._pathTracer.setAccumulateAux(!!(e && e.useAuxiliaryBuffers)),
      this.reset());
  }
  setUpscaler(e) {
    ((this._upscaler = e), e && e.init(this._renderer));
  }
  setScene(e, t) {
    (e.updateMatrixWorld(!0),
      t.updateMatrixWorld(),
      e.traverse((i) => {
        var s;
        (this.generateMissingAttributes &&
          (s = i.geometry) != null &&
          s.isBufferGeometry &&
          sp(i.geometry, this.commonAttributes),
          i.isSkinnedMesh
            ? (i.boundsTree
                ? i.boundsTree.refit()
                : (i.boundsTree = new Dr(i, {
                    strategy: zr,
                    targetLeafSize: 5,
                    indirect: !0,
                  })),
              i.boundingBox === null && (i.boundingBox = new Ya()),
              i.boundsTree.getBoundingBox(i.boundingBox))
            : i.isMesh &&
              (i.geometry.boundsTree ||
                (i.geometry.boundsTree = new Or(i.geometry, Un))));
      }));
    const r = new tp(e);
    ((r.tlasStrategy = this.tlasStrategy),
      r.update(),
      r.textureAtlas.setTextures(this._renderer, r.textures),
      this._bvhData &&
        (this._bvhData.dispose(), this._bvhData.textureAtlas.dispose()),
      (this.scene = e),
      (this._bvhData = r),
      this._pathTracer.setBVHData(r),
      this.setCamera(t),
      this.updateEnvironment(),
      this.updateLights());
  }
  cancelSceneAsync() {
    this._sceneRequest++;
  }
  get bvhTimings() {
    var e;
    return ((e = this._bvhData) == null ? void 0 : e.timings) ?? null;
  }
  setBVHWorker(e) {
    this._BVHWorker = e;
  }
  async setSceneAsync(e, t) {
    var f;
    const r = this._BVHWorker;
    if (!r)
      throw new Error(
        'WebGPUPathTracer: "setBVHWorker" must be called before "setSceneAsync" can be called.',
      );
    this._sceneRequest++;
    const i = this._sceneRequest,
      s = this._pendingBVHs,
      a = new Set(),
      o = new Set();
    e.traverse((h) => {
      if (h.isMesh && !h.isSkinnedMesh && !h.geometry.boundsTree) {
        const { geometry: m } = h;
        if (
          m.attributes.position.isInterleavedBufferAttribute ||
          (m.index && m.index.isInterleavedBufferAttribute)
        )
          return;
        s.has(m) ? o.add(s.get(m)) : a.add(m);
      }
    });
    const u = Array.from(a),
      c = (h) => (h.index ? h.index.count : h.attributes.position.count) / 3,
      l = u.reduce((h, m) => h + c(m), 0);
    let d = 0;
    const p = [];
    for (let h = 0, m = Math.min($p, u.length); h < m; h++) p.push(new r());
    (this._setStage(ba), (f = this._denoiser) == null || f.reset());
    try {
      await Promise.all([
        ...o,
        ...p.map(async (h) => {
          for (; u.length > 0;) {
            const m = u.shift(),
              x = c(m);
            let g = 0;
            const v = ($) => {
                ((d += ($ - g) * x),
                  (g = $),
                  i === this._sceneRequest &&
                    this.dispatchEvent({
                      type: "progress",
                      stage: "building",
                      progress: d / l,
                    }));
              },
              y = Tp(h, m, { ...Un, onProgress: v });
            s.set(m, y);
            try {
              ((m.boundsTree = await y), v(1));
            } finally {
              s.delete(m);
            }
          }
        }),
      ]);
    } finally {
      (p.forEach((h) => h.dispose()),
        i === this._sceneRequest && this._setStage(wa));
    }
    i === this._sceneRequest && this.setScene(e, t);
  }
  getMaterial() {
    return this.material;
  }
  setMaterial(e) {
    ((this.material = e), this._pathTracer.setMaterial(e), this.reset());
  }
  setRandom(e) {
    ((this.random = e), this._pathTracer.setRandom(e), this.reset());
  }
  setCamera(e) {
    if (((this.camera = e), e.getCameraRayFn))
      this._cameraRayFnHandle = e.getCameraRayFn();
    else {
      const t = this._invViewProjectionMatrix;
      this._cameraRayFnHandle = {
        update: () => (
          (e.coordinateSystem = Ka),
          e.updateMatrixWorld(),
          (e.isOrthographicCamera || e.isPerspectiveCamera) &&
            e.updateProjectionMatrix(),
          t.value.multiplyMatrices(e.matrixWorld, e.projectionMatrixInverse),
          !1
        ),
        fn: _`
					fn getCameraRay( uv: vec2f, resolution: vec2f, ray: ptr<function, ${O}> ) -> bool {

						let ndc = uv * 2.0 - vec2f( 1.0 );
						*ray = ${Xr}( ndc, ${t} );
						return true;

					}
				`,
      };
    }
    ((this._bvhData.fns.getCameraRay = this._cameraRayFnHandle.fn),
      this._cameraRayFnHandle.update(),
      this._pathTracer.rebuild(),
      this.reset());
  }
  updateMaterials() {
    const { _bvhData: e, _renderer: t } = this;
    (e.updateMaterials(),
      e.textureAtlas.setTextures(t, e.textures),
      this.reset());
  }
  updateTransforms() {
    (this.scene.updateMatrixWorld(!0),
      this._bvhData.updateTransforms(),
      this.reset());
  }
  updateCamera() {
    const { _cameraRayFnHandle: e, _pathTracer: t } = this;
    (e.update() && t.rebuild(), this.reset());
  }
  updateEnvironment() {
    const {
      _pathTracer: e,
      scene: t,
      _environmentCache: r,
      _backgroundCache: i,
    } = this;
    (r.setFromScene(t) && e.setEnvironment(r.texture),
      i.setFromScene(t) && e.setBackground(i.texture),
      e.setEnvironmentParams(t.environmentIntensity, t.environmentRotation),
      e.setBackgroundParams(
        t.backgroundIntensity,
        t.backgroundRotation,
        t.backgroundBlurriness,
      ),
      this.reset());
  }
  updateLights() {
    const { _pathTracer: e, scene: t } = this,
      r = ep(t);
    (e.setLights(r), this.reset());
  }
  setSize(e, t) {
    (this._size.x !== e || this._size.y !== t) &&
      (this._size.set(e, t), this.reset());
  }
  reset() {
    var e;
    (this._pathTracer.reset(),
      (e = this._denoiser) == null || e.reset(),
      (this._resetTime = -1),
      (this._fadeState = 0),
      this._timer.update(),
      (this._lastSampleCounts = {
        min: 0,
        max: 0,
        avg: 0,
        samplesPerSecond: 0,
      }),
      (this._lastCompleteCheck = 0),
      (this._wasComplete = !1),
      this.stableNoise && this._pathTracer.resetSeed(),
      this._fullFrameBudget !== null &&
        ((this.frameBudget = this._fullFrameBudget),
        (this._fullFrameBudget = null)));
  }
  _setStage(e) {
    this._stage !== e &&
      ((this._stage = e),
      e === ba
        ? this.dispatchEvent({
            type: "progress",
            stage: "building",
            progress: 0,
          })
        : e === wa
          ? this.dispatchEvent({
              type: "progress",
              stage: "compiling",
              progress: null,
            })
          : this._dispatchRenderProgress({
              min: 0,
              max: 0,
              avg: 0,
              samplesPerSecond: 0,
            }));
  }
  _measureSamples() {
    const e = this._lastSampleCounts;
    this.getSampleCountsAsync().then((t) => {
      if (e === this._lastSampleCounts && this._stage === hi) {
        const { maxSamples: r } = this;
        (this._fullFrameBudget === null &&
          r > 0 &&
          t.max >= r &&
          (this._fullFrameBudget = this.frameBudget),
          this._dispatchRenderProgress(t));
      }
    });
  }
  _dispatchRenderProgress(e) {
    const { maxSamples: t } = this,
      r = t > 0 ? Math.min(e.avg / t, 1) : null;
    this.dispatchEvent({
      type: "progress",
      stage: "rendering",
      progress: r,
      samples: e,
    });
  }
  _readTiming() {
    const { timing: e } = this._pathTracer,
      { trackTimestamp: t } = this._renderer.backend;
    if (
      (this.adaptiveFrameBudget &&
        !t &&
        !this._warnedTimestamps &&
        (console.warn(
          'WebGPUPathTracer: "adaptiveFrameBudget" needs timestamp queries. Create the renderer with "trackTimestamp: true" on a device that supports them.',
        ),
        (this._warnedTimestamps = !0)),
      e.count === this._timingCount)
    )
      return;
    this._timingCount = e.count;
    const { frameBudget: r } = e;
    if (!this.adaptiveFrameBudget || r !== this.frameBudget) {
      ((this._frameTimeTotal = 0), (this._frameTimeCount = 0));
      return;
    }
    if (
      ((this._frameTimeTotal += e.frameTime),
      this._frameTimeCount++,
      this._frameTimeCount < wp)
    )
      return;
    const { targetFrameTime: i } = this,
      s = this._frameTimeTotal / this._frameTimeCount;
    ((this._frameTimeTotal = 0), (this._frameTimeCount = 0));
    const a = s / i;
    if (a < On && a > 1 / On) return;
    const o = (r * i) / s,
      u = Ma.clamp(o, r / Wn, r * Wn);
    this.frameBudget = Math.max(Math.round(u), _p);
  }
  renderSample() {
    const e = this._renderer,
      t = this._size,
      r = this._blitQuad,
      i = this._pathTracer,
      s = this._lowResTarget,
      a = this._timer,
      {
        renderDelay: o,
        dynamicLowRes: u,
        synchronizeRenderSize: c,
        renderScale: l,
        adaptiveDynamicRes: d,
        minSamples: p,
        maxSamples: f,
      } = this;
    if ((a.update(), !this._renderer._initialized)) return;
    this.material.initialized ||
      (this.material.init(e), (this.material.initialized = !0));
    let h = 1e3 * a.getDelta();
    const m = this._resetTime === -1;
    (m && ((this._resetTime = 0), (h = 0)), (this._resetTime += h));
    const x = e.getRenderTarget(),
      g = e.autoClear;
    if (c) {
      e.getDrawingBufferSize(wt);
      const N = Math.floor(l * wt.x),
        W = Math.floor(l * wt.y);
      this.setSize(N, W);
    }
    let { width: v, height: y } = t;
    const $ = this._resetTime < o || (m && u && p !== 0);
    if ($) {
      const N = Math.min(Math.sqrt(i.getPreviewPixelBudget() / (v * y)), 1);
      d && (this.lowResScale = N);
      const W = Math.min(this.lowResScale, N);
      ((v = Math.max(1, Math.floor(W * v))),
        (y = Math.max(1, Math.floor(W * y))));
    }
    (i.getSize(wt),
      !$ &&
        i.lowResMode &&
        u &&
        (s.setSize(wt.x, wt.y), e.copyTextureToTexture(i.outputTarget, s)),
      (wt.x !== v || wt.y !== y) && i.setSize(v, y));
    const b = f > 0 && this._lastSampleCounts.min >= f;
    if (
      (!this.pause &&
        !b &&
        this._stage > ba &&
        (!$ || ($ && u)) &&
        ((i.lowResMode = $),
        (i.asyncCompile = this.asyncCompile),
        i.update(),
        this._readTiming(),
        this._setStage(i.compiling ? wa : hi)),
      this._stage < hi)
    ) {
      this._resetTime = -1;
      return;
    }
    const S = this._denoiser,
      T = this._upscaler,
      k = !!S && !S.complete && !S.running && f > 0;
    $ ||
      (!b && this._fadeState < 1 && p > 0
        ? this._measureSamples()
        : !b &&
          this._resetTime - this._lastCompleteCheck >= bp &&
          ((this._lastCompleteCheck = this._resetTime), this._measureSamples()),
      this._lastSampleCounts.avg >= p &&
        ((this._fadeState += h / this.fadeDuration),
        (this._fadeState = Math.min(1, this._fadeState) || 1)));
    const C = $ && u ? 1 : this._fadeState;
    let M = i.outputTarget;
    (S &&
      !$ &&
      (k &&
        this._lastSampleCounts.min >= f &&
        S.update(i.outputTarget, i.auxTarget),
      (M = S.texture ?? M)),
      this.renderToCanvas &&
        (T && !$ && ((M = T.upscale(M, this.camera)), e.setRenderTarget(x)),
        (e.autoClear = u ? !0 : C === 1),
        (r.material.transition = u ? C : 1),
        (r.material.opacity = u ? 1 : C),
        (r.material.fromTexture = s),
        (r.material.texture = M),
        r.render(e)),
      (e.autoClear = g),
      e.setRenderTarget(x));
    const D = this.complete;
    (D && !this._wasComplete && this.dispatchEvent({ type: "complete" }),
      (this._wasComplete = D));
  }
  renderDebugBounds(e = {}) {
    const {
        displayTLAS: t = !0,
        displayBLAS: r = !0,
        stopAtSurface: i = !1,
        saturationCount: s = 64,
      } = e,
      a = this._renderer,
      o = this.camera;
    if (!a._initialized) return;
    (o.updateMatrixWorld(),
      (this._debugBoundsQuad === void 0 ||
        this._debugBoundsData !== this._bvhData) &&
        this._buildDebugBoundsQuad());
    const u = this._debugBoundsUniforms;
    (u.cameraToModelMatrix.value.copy(o.matrixWorld),
      u.inverseProjectionMatrix.value.copy(o.projectionMatrixInverse),
      (u.displayTLAS.value = t ? 1 : 0),
      (u.displayBLAS.value = r ? 1 : 0),
      (u.stopAtSurface.value = i ? 1 : 0),
      (u.saturationCount.value = s));
    const c = a.getRenderTarget(),
      l = a.autoClear,
      d = a.toneMapping;
    (a.setRenderTarget(null),
      (a.autoClear = !0),
      (a.toneMapping = Br),
      this._debugBoundsQuad.render(a),
      a.setRenderTarget(c),
      (a.autoClear = l),
      (a.toneMapping = d));
  }
  _buildDebugBoundsQuad() {
    const e = this._bvhData,
      t = vd(e),
      r = new Vr();
    ((r.colorNode = t(Gr(qr()))),
      this._debugBoundsQuad === void 0
        ? (this._debugBoundsQuad = new Qt(r))
        : (this._debugBoundsQuad.material.dispose(),
          (this._debugBoundsQuad.material = r)),
      (this._debugBoundsUniforms = t.uniforms),
      (this._debugBoundsData = e));
  }
  renderTextureAtlas(e = 0) {
    const t = this._renderer;
    this._atlasDebugQuad || (this._atlasDebugQuad = new Qt(new rp()));
    const r = this._atlasDebugQuad;
    ((r.material.texture = this.textureAtlas.texture),
      (r.material.layer = e),
      t.setRenderTarget(null),
      r.render(t));
  }
  renderSampleDensity() {
    const e = this._renderer;
    if (!e._initialized) return;
    (this.getSampleCountsAsync(),
      this._sampleDensityQuad || (this._sampleDensityQuad = new Qt(new ip())));
    const t = e.toneMapping;
    e.toneMapping = Br;
    const r = this._sampleDensityQuad;
    ((r.material.texture = this._pathTracer.sampleCountTarget),
      (r.material.minCount = this._lastSampleCounts.min),
      (r.material.maxCount = this._lastSampleCounts.max),
      e.setRenderTarget(null),
      r.render(e),
      (e.toneMapping = t));
  }
  renderAuxBuffer(e = "albedo") {
    const t = this._renderer,
      r = this._pathTracer;
    if (!t._initialized || !r.auxTarget) return;
    this._auxDebugQuad || (this._auxDebugQuad = new Qt(new ap()));
    const i = t.toneMapping;
    t.toneMapping = Br;
    const s = this._auxDebugQuad;
    ((s.material.texture = r.auxTarget),
      (s.material.showNormal = e === "normal"),
      t.setRenderTarget(null),
      s.render(t),
      (t.toneMapping = i));
  }
  dispose() {
    var e, t, r, i, s, a, o, u;
    (this._pathTracer.dispose(),
      (e = this._denoiser) == null || e.dispose(),
      (t = this._upscaler) == null || t.dispose(),
      this._bvhData.dispose(),
      this._bvhData.textureAtlas.dispose(),
      this._environmentCache.dispose(),
      this._backgroundCache.dispose(),
      this._lowResTarget.dispose(),
      this._blitQuad.dispose(),
      this._blitQuad.material.dispose(),
      (r = this._atlasDebugQuad) == null || r.dispose(),
      (i = this._atlasDebugQuad) == null || i.material.dispose(),
      (s = this._sampleDensityQuad) == null || s.dispose(),
      (a = this._sampleDensityQuad) == null || a.material.dispose(),
      (o = this._auxDebugQuad) == null || o.dispose(),
      (u = this._auxDebugQuad) == null || u.material.dispose(),
      this._debugBoundsQuad !== void 0 &&
        (this._debugBoundsQuad.dispose(),
        this._debugBoundsQuad.material.dispose()));
  }
  getRenderTime() {
    return this._resetTime;
  }
}
class Ip extends xe {
  constructor() {
    const e = {
        auxTarget: ke(ir()).toReadOnly(),
        albedoTarget: ke(ki()).toWriteOnly(),
        normalTarget: ke(ki()).toWriteOnly(),
        globalId: Te,
      },
      t = _`
			fn compute( globalId: vec3u ) -> void {

				let dims = textureDimensions( ${e.auxTarget} );
				if ( globalId.x >= dims.x || globalId.y >= dims.y ) {

					return;

				}

				var packed: vec3u;
				for ( var layer = 0u; layer < ${tt}u; layer ++ ) {

					packed[ layer ] = textureLoad( ${e.auxTarget}, globalId.xy, layer ).r;

				}

				textureStore( ${e.albedoTarget}, globalId.xy, vec4f( ${Ja}( packed ), 1.0 ) );
				textureStore( ${e.normalTarget}, globalId.xy, vec4f( ${es}( packed ), 1.0 ) );

			}
		`;
    (super(t(e)), this.defineUniformAccessors(e));
  }
}
class Cp extends Fo {
  get texture() {
    return this._texture;
  }
  get complete() {
    return this._complete;
  }
  get running() {
    return this._running;
  }
  constructor(e = {}) {
    super();
    const {
      initUNetFromURL: t,
      auxWeightsUrl: r,
      colorWeightsUrl: i,
      useAuxiliaryBuffers: s = !0,
      maxTileSize: a = null,
      dynamicTile: o = null,
    } = e;
    if (!t)
      throw new Error(
        'OIDNDenoiser: "initUNetFromURL" from "oidn-webgpu" must be provided.',
      );
    ((this.initUNetFromURL = t),
      (this.auxWeightsUrl = r),
      (this.colorWeightsUrl = i),
      (this.useAuxiliaryBuffers = s),
      (this.maxTileSize = a),
      (this.dynamicTile = o),
      (this.renderer = null),
      (this._texture = null),
      (this._running = !1),
      (this._complete = !1),
      (this._abort = null),
      (this._requestId = 0),
      (this._failed = !1),
      (this._unets = { aux: null, color: null }),
      (this._resultPipeline = null),
      (this._rawTexture = null),
      (this._unpackAuxKernel = new Ip().setWorkgroupSize(8, 8, 1)),
      (this._albedoTarget = ki("Denoiser Albedo")),
      (this._normalTarget = ki("Denoiser Normal")));
  }
  init(e) {
    this.renderer = e;
  }
  update(e, t = null) {
    if (this._complete || this._running || this._failed) return this._texture;
    let r = null,
      i = null;
    return (
      this.useAuxiliaryBuffers &&
        t &&
        (this._unpackAux(t),
        (r = this._albedoTarget),
        (i = this._normalTarget)),
      this.denoise(e, r, i).catch((s) => {
        ((this._failed = !0), this.dispatchEvent({ type: "error", error: s }));
      }),
      this._texture
    );
  }
  async denoise(e, t = null, r = null) {
    if (this._complete || this._running) return;
    this._running = !0;
    const i = !!(t && r),
      s = ++this._requestId;
    let a;
    try {
      a = await this._initUNet(i);
    } catch (p) {
      throw ((this._running = !1), p);
    }
    if (s !== this._requestId || !this._running) return;
    const { renderer: o } = this,
      u = o.backend;
    o.initTexture(e);
    const { width: c, height: l } = e,
      d = {
        color: { data: u.get(e).texture, width: c, height: l },
        scheduling: "animation-frame",
        progress: (p, f, h, m, x) => {
          (this._copyOutputToTexture(p, c, l),
            this.dispatchEvent({ type: "progress", progress: (m + 1) / x }));
        },
        done: (p) => {
          ((this._running = !1),
            (this._complete = !0),
            (this._abort = null),
            this._disposeAuxImages());
        },
      };
    (i &&
      (o.initTexture(t),
      o.initTexture(r),
      (d.albedo = { data: u.get(t).texture, width: c, height: l }),
      (d.normal = { data: u.get(r).texture, width: c, height: l })),
      (this._abort = a.tileExecute(d)));
  }
  reset() {
    var e, t, r;
    ((e = this._abort) == null || e.call(this),
      (this._abort = null),
      (t = this._texture) == null || t.dispose(),
      (this._texture = null),
      (r = this._rawTexture) == null || r.destroy(),
      (this._rawTexture = null),
      this._disposeAuxImages(),
      (this._running = !1),
      (this._complete = !1),
      (this._failed = !1));
  }
  dispose() {
    var e;
    (this.reset(), this._unpackAuxKernel.dispose());
    for (const t in this._unets)
      ((e = this._unets[t]) == null || e.then((r) => r.dispose()),
        (this._unets[t] = null));
  }
  _unpackAux(e) {
    const {
        renderer: t,
        _unpackAuxKernel: r,
        _albedoTarget: i,
        _normalTarget: s,
      } = this,
      { width: a, height: o } = e.image;
    (i.setSize(a, o),
      s.setSize(a, o),
      (r.auxTarget = e),
      (r.albedoTarget = i),
      (r.normalTarget = s),
      t.compute(r.kernel, r.getDispatchSize(a, o)));
  }
  _disposeAuxImages() {
    (this._albedoTarget.dispose(), this._normalTarget.dispose());
  }
  _initUNet(e) {
    const t = e ? "aux" : "color";
    return (
      this._unets[t] ||
        (this._unets[t] = (async () => {
          const r = this.renderer.backend.device,
            i = e ? this.auxWeightsUrl : this.colorWeightsUrl;
          if (!i)
            throw new Error(
              `OIDNDenoiser: no ${e ? "auxWeightsUrl" : "colorWeightsUrl"} was provided.`,
            );
          const s = { aux: e, hdr: !0 };
          return (
            this.maxTileSize !== null && (s.maxTileSize = this.maxTileSize),
            this.dynamicTile !== null && (s.dynamicTile = this.dynamicTile),
            this.initUNetFromURL(i, { device: r }, s)
          );
        })()),
      this._unets[t]
    );
  }
  _copyOutputToTexture(e, t, r) {
    var u, c;
    const i = this.renderer.backend.device;
    if (!this._resultPipeline) {
      const l = i.createShaderModule({
        code: `
					@group( 0 ) @binding( 0 ) var<storage, read> src : array<vec4f>;
					@group( 0 ) @binding( 1 ) var dst : texture_storage_2d<rgba16float, write>;

					@compute @workgroup_size( 8, 8 )
					fn main( @builtin( global_invocation_id ) gid : vec3u ) {

						let dims = textureDimensions( dst );
						if ( gid.x >= dims.x || gid.y >= dims.y ) {

							return;

						}

						textureStore( dst, gid.xy, src[ gid.y * dims.x + gid.x ] );

					}
				`,
      });
      this._resultPipeline = i.createComputePipeline({
        layout: "auto",
        compute: { module: l, entryPoint: "main" },
      });
    }
    (!this._rawTexture ||
      this._rawTexture.width !== t ||
      this._rawTexture.height !== r) &&
      ((u = this._rawTexture) == null || u.destroy(),
      (this._rawTexture = i.createTexture({
        size: [t, r],
        format: "rgba16float",
        usage:
          GPUTextureUsage.STORAGE_BINDING | GPUTextureUsage.TEXTURE_BINDING,
      })),
      (c = this._texture) == null || c.dispose(),
      (this._texture = new Mc(this._rawTexture)),
      (this._texture.image = { width: t, height: r }));
    const s = i.createBindGroup({
        layout: this._resultPipeline.getBindGroupLayout(0),
        entries: [
          { binding: 0, resource: { buffer: e.data } },
          { binding: 1, resource: this._rawTexture.createView() },
        ],
      }),
      a = i.createCommandEncoder(),
      o = a.beginComputePass();
    (o.setPipeline(this._resultPipeline),
      o.setBindGroup(0, s),
      o.dispatchWorkgroups(Math.ceil(t / 8), Math.ceil(r / 8)),
      o.end(),
      i.queue.submit([a.finish()]));
  }
}
class kp extends Dc {
  constructor() {
    (super(), (this.isEquirectCamera = !0));
  }
}
kp.prototype.getCameraRayFn = function () {
  const e = B(new he());
  return {
    fn: _`
		fn getCameraRay( uv: vec2f, resolution: vec2f, ray: ptr<function, ${O}> ) -> bool {

			// screen uv to spherical direction, matching three.js' equirect orientation
			let theta = ( uv.x - 0.5 ) * 2.0 * ${ht};
			let phi = ( 1.0 - uv.y ) * ${ht};
			let sinPhi = sin( phi );
			let direction = vec3f( sinPhi * cos( theta ), cos( phi ), sinPhi * sin( theta ) );

			// equirect ignores the projection - orient by the camera world matrix and place the origin.
			// there is no projection far plane, so the trace distance is unbounded
			ray.origin = ( ${e} * vec4f( 0.0, 0.0, 0.0, 1.0 ) ).xyz;
			ray.direction = ( ${e} * vec4f( direction, 0.0 ) ).xyz;
			ray.maxDist = 0.0;
			return true;

		}
	`,
    update: () => (e.value.copy(this.matrixWorld), !1),
  };
};
class Bp extends Eo {
  set bokehSize(e) {
    this.fStop = this.getFocalLength() / e;
  }
  get bokehSize() {
    return this.getFocalLength() / this.fStop;
  }
  constructor(...e) {
    (super(...e),
      (this.fStop = 1.4),
      (this.apertureBlades = 0),
      (this.apertureRotation = 0),
      (this.focusDistance = 25),
      (this.anamorphicRatio = 1));
  }
  copy(e, t) {
    return (
      super.copy(e, t),
      (this.fStop = e.fStop),
      (this.apertureBlades = e.apertureBlades),
      (this.apertureRotation = e.apertureRotation),
      (this.focusDistance = e.focusDistance),
      (this.anamorphicRatio = e.anamorphicRatio),
      this
    );
  }
}
const Mp = _`
	fn sampleCircle( uv: vec2f ) -> vec2f {

		let angle = 2.0 * ${ht} * uv.x;
		let radius = sqrt( uv.y );
		return vec2f( cos( angle ), sin( angle ) ) * radius;

	}
`,
  Dp = _`
	fn sampleTriangle( a: vec2f, b: vec2f, c: vec2f, rIn: vec2f ) -> vec2f {

		let e1 = a - b;
		let e2 = c - b;

		var r = rIn;
		if ( r.x + r.y > 1.0 ) {

			r = vec2f( 1.0 ) - r;

		}

		return e1 * r.x + e2 * r.y;

	}
`,
  Pp = _`
	fn sampleRegularPolygon( sidesIn: i32, uvw: vec3f ) -> vec2f {

		let sides = max( sidesIn, 3 );
		let anglePerSegment = 2.0 * ${ht} / f32( sides );
		let segment = floor( f32( sides ) * uvw.x );

		let angle1 = anglePerSegment * segment;
		let angle2 = angle1 + anglePerSegment;
		let a = vec2f( sin( angle1 ), cos( angle1 ) );
		let b = vec2f( 0.0, 0.0 );
		let c = vec2f( sin( angle2 ), cos( angle2 ) );

		return ${Dp}( a, b, c, uvw.yz );

	}
`,
  Rp = _`
	fn sampleAperture( blades: i32, uvw: vec3f ) -> vec2f {

		if ( blades == 0 ) {

			return ${Mp}( uvw.xy );

		} else {

			return ${Pp}( blades, uvw );

		}

	}
`,
  Ap = _`
	fn rotateVector( v: vec2f, t: f32 ) -> vec2f {

		let vc = cos( t );
		let vs = sin( t );
		return vec2f( v.x * vc - v.y * vs, v.x * vs + v.y * vc );

	}
`;
Bp.prototype.getCameraRayFn = function () {
  const e = B(new he()),
    t = B(new he()),
    r = B(0),
    i = B(0),
    s = B(0, "int"),
    a = B(0),
    o = B(1);
  return {
    fn: _`
		fn getCameraRay( uv: vec2f, resolution: vec2f, ray: ptr<function, ${O}> ) -> bool {

			// base ray
			let ndc = uv * 2.0 - vec2f( 1.0 );
			*ray = ${Xr}( ndc, ${e} );

			// camera state
			let forward = normalize( ( ${t} * vec4f( 0.0, 0.0, - 1.0, 0.0 ) ).xyz );
			let cameraOrigin = ( ${t} * vec4f( 0.0, 0.0, 0.0, 1.0 ) ).xyz;

			// depth of field
			// measure focus distance from the camera origin along the optical axis so the focal
			// surface is a flat plane perpendicular to the camera forward vector rather than a sphere
			let focalPoint = cameraOrigin + ray.direction * ( ${r} / dot( ray.direction, forward ) );
			let nearDistance = dot( ray.origin - cameraOrigin, forward );

			// sample the aperture shape
			let shapeUVW = ${rs}( ${kd} );
			var apertureSample = ${Rp}( ${s}, shapeUVW );
			apertureSample *= ${i} * 0.5 * 1e-3;

			// rotate + squash the sample for anamorphic apertures
			apertureSample =
				${Ap}( apertureSample, ${a} )
				* vec2f( ${o}, 1.0 / ${o} );

			// aim from the aperture through the focal point, starting on the near plane like the base ray
			ray.origin = cameraOrigin + ( ${t} * vec4f( apertureSample, 0.0, 0.0 ) ).xyz;
			ray.direction = normalize( focalPoint - ray.origin );
			ray.origin += ray.direction * ( nearDistance / dot( ray.direction, forward ) );

			return true;

		}
	`,
    update: () => (
      (this.coordinateSystem = Ka),
      this.updateMatrixWorld(),
      this.updateProjectionMatrix(),
      e.value.multiplyMatrices(this.matrixWorld, this.projectionMatrixInverse),
      t.value.copy(this.matrixWorld),
      (r.value = this.focusDistance),
      (i.value = this.bokehSize),
      (s.value = this.apertureBlades),
      (a.value = this.apertureRotation),
      (o.value = this.anamorphicRatio),
      !1
    ),
  };
};
Pc.prototype.getCameraRayFn = function () {
  const e = { fn: null, update: null },
    t = Rc(0),
    r = Ii([], "mat4"),
    i = Ii([], "vec4");
  return (
    (e.fn = _`
		fn getCameraRay( uv: vec2f, resolution: vec2f, ray: ptr<function, ${O}> ) -> bool {

			let pixel = uv * resolution;

			for ( var i = 0u; i < ${t}u; i ++ ) {

				let viewport = ${i}[ i ];
				let viewportMax = viewport.xy + viewport.zw;
				if ( all( pixel >= viewport.xy ) && all( pixel < viewportMax ) ) {

					let cameraUv = ( pixel - viewport.xy ) / viewport.zw;
					let ndc = cameraUv * 2.0 - vec2f( 1.0 );
					*ray = ${Xr}( ndc, ${r}[ i ] );
					return true;

				}

			}

			return false;

		}
	`),
    (e.update = () => {
      const { cameras: s } = this,
        a = t.node.value !== s.length;
      for (t.node.value = s.length; i.array.length < s.length;)
        (i.array.push(new Ot()), r.array.push(new he()));
      ((r.array.length = s.length), (i.array.length = s.length));
      for (let o = 0; o < s.length; o++) {
        const u = s[o],
          c = u.viewport;
        ((u.coordinateSystem = Ka),
          u.updateMatrixWorld(),
          u.updateProjectionMatrix(),
          r.array[o].multiplyMatrices(u.matrixWorld, u.projectionMatrixInverse),
          i.array[o].copy(c));
      }
      return a;
    }),
    e
  );
};
class Np {
  constructor() {
    w(this, "dims", []);
    w(this, "paddedDims", []);
    w(this, "layout", "x");
    w(this, "dataType", "Float32");
  }
  getByteSize() {
    let e = 1;
    for (const t of this.paddedDims) e *= t;
    return (
      this.dataType === "Float32"
        ? (e *= 4)
        : this.dataType === "Float16" && (e *= 2),
      e
    );
  }
}
class Fp {
  constructor(e, t) {
    w(this, "desc");
    w(this, "data");
    ((this.desc = e), (this.data = t));
  }
}
class Ep {
  constructor(e) {
    w(this, "_view");
    w(this, "offset", 0);
    this._view = e;
  }
  read(e) {
    const t = this._view,
      r = this.offset;
    switch (((this.offset += e), e)) {
      case 1:
        return t.getUint8(r);
      case 2:
        return t.getUint16(r, !0);
      case 4:
        return t.getUint32(r, !0);
      case 8:
        return Number(t.getBigUint64(r, !0));
      default:
        throw new Error("unsupported read size");
    }
  }
}
function Lp(n) {
  const e = new Uint8Array(n),
    t = new Ep(new DataView(n));
  if (t.read(2) !== 16855) throw new Error("invalid or corrupted weights blob");
  const i = t.read(1);
  if ((t.read(1), i !== 2)) throw new Error("unsupported weights blob version");
  const s = t.read(8);
  t.offset = s;
  const a = t.read(4),
    o = new Map();
  for (let u = 0; u < a; ++u) {
    const c = new Np(),
      l = t.read(2),
      d = new TextDecoder().decode(e.subarray(t.offset, t.offset + l));
    t.offset += l;
    const p = t.read(1);
    for (let g = 0; g < p; ++g) c.dims.push(t.read(4));
    ((c.paddedDims = [...c.dims]),
      new TextDecoder().decode(e.subarray(t.offset, t.offset + p)) === "oihw" &&
        (c.layout = "oihw"),
      (t.offset += p));
    const h = String.fromCharCode(t.read(1));
    if (h === "f") c.dataType = "Float32";
    else if (h === "h") c.dataType = "Float16";
    else throw new Error("invalid tensor data type");
    const m = t.read(8),
      x = e.slice(m, m + c.getByteSize());
    o.set(d, new Fp(c, x));
  }
  return o;
}
function zp(n, e) {
  return n.channels === e.channels;
}
const pi = 8;
class fi {
  constructor(e, t, r) {
    w(this, "autoUpdateOutputBuffer", !0);
    w(this, "_label");
    w(this, "_device");
    w(this, "_outputBuffers", {});
    w(this, "_pipeline");
    w(this, "_bindGroups", []);
    w(this, "_needsUpdatePipeline", !0);
    w(this, "_needsResizeBuffer", !0);
    w(this, "_inputs", []);
    w(this, "_outputs", []);
    w(this, "_uniforms", []);
    w(this, "_uniformBuffers", {});
    w(this, "_width", 10);
    w(this, "_height", 10);
    w(this, "_execWidth");
    w(this, "_execHeight");
    w(this, "_csCode", "");
    w(this, "_csMain");
    w(this, "_csDefine");
    w(this, "_groupOffsets", { inputs: 0, uniforms: 1, outputs: 2 });
    ((this._label = e),
      (this._device = t),
      (this._csMain = r.csMain),
      (this._csDefine = r.csDefine),
      (this._inputs = r.inputs),
      (this._outputs = r.outputs),
      (this._uniforms = r.uniforms),
      (this.autoUpdateOutputBuffer = r.autoUpdateOutputBuffer ?? !0),
      r.uniforms.forEach((i) => {
        ((this._uniformBuffers[i.label] = t.createBuffer({
          label: this._label,
          size: i.data.byteLength,
          usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST,
        })),
          this._device.queue.writeBuffer(
            this._uniformBuffers[i.label],
            0,
            i.data,
          ));
      }));
  }
  setCSCode({ csDefine: e, csMain: t }) {
    ((this._csDefine = e),
      (this._csMain = t),
      (this._needsUpdatePipeline = !0));
  }
  setSize(e, t) {
    ((e = Math.ceil(e)), (t = Math.ceil(t)));
    const r = e !== this._width || t !== this._height;
    ((this._width = e),
      (this._height = t),
      r && ((this._needsResizeBuffer = !0), (this._needsUpdatePipeline = !0)));
  }
  setExecuteSize(e, t) {
    ((e = Math.ceil(e)),
      (t = Math.ceil(t)),
      (this._execWidth = e),
      (this._execHeight = t));
  }
  setOutputParams(e) {
    (this.autoUpdateOutputBuffer && this._updateOutputBuffers(e),
      (this._needsUpdatePipeline = !0));
  }
  setOutputBuffers(e) {
    this._outputBuffers = Object.keys(e).reduce(
      (t, r) => ((t[r] = { buffer: e[r], params: { channels: 4 } }), t),
      {},
    );
  }
  setUniform(e, t) {
    const r = this._uniformBuffers[e];
    this._device.queue.writeBuffer(r, 0, t);
  }
  getOutput(e) {
    return (
      this._needsResizeBuffer &&
        this.autoUpdateOutputBuffer &&
        (this._resizeOutputBuffers(), (this._needsResizeBuffer = !1)),
      this._outputBuffers[e].buffer
    );
  }
  dispose(e = !0) {
    (Object.keys(this._uniformBuffers).forEach((t) => {
      this._uniformBuffers[t].destroy();
    }),
      e &&
        Object.keys(this._outputBuffers).forEach((t) => {
          this._outputBuffers[t].buffer.destroy();
        }));
  }
  _createBuffer(e) {
    const t = this._width * this._height * 4 * 4;
    return this._device.createBuffer({
      label: this._label,
      size: Math.max(t, 80),
      usage:
        GPUBufferUsage.STORAGE |
        GPUBufferUsage.COPY_DST |
        GPUBufferUsage.COPY_SRC,
    });
  }
  _resizeOutputBuffers() {
    const e = this._outputBuffers;
    for (const t in e) {
      const { buffer: r, params: i } = e[t];
      (r.destroy(), (e[t].buffer = this._createBuffer(i)));
    }
  }
  _updateOutputBuffers(e) {
    var r, i;
    const t = this._outputBuffers;
    for (const s in e) {
      const a = e[s];
      if (!zp(a, ((r = t[s]) == null ? void 0 : r.params) || {})) {
        (i = t[s]) == null || i.buffer.destroy();
        const o = this._createBuffer(a);
        t[s] = { buffer: o, params: a };
      }
    }
  }
  _updatePipeline(e, t) {
    if (!this._needsUpdatePipeline) return;
    this._needsUpdatePipeline = !1;
    const r = this._device,
      i = this._getFullCs(e, t);
    i !== this._csCode &&
      ((this._csCode = i),
      (this._pipeline = r.createComputePipeline({
        label: this._label,
        layout: "auto",
        compute: {
          module: r.createShaderModule({ label: this._label, code: i }),
          entryPoint: "main",
        },
      })),
      this._updateBindGroups());
  }
  _getFullCs(e, t) {
    const r = this._inputs,
      i = this._uniforms;
    let s = 0;
    const a = (this._groupOffsets = { inputs: 0, uniforms: 0, outputs: 0 });
    return (
      r.length > 0 && s++,
      i.length > 0 && ((a.uniforms = s), s++),
      (a.outputs = s),
      `
${r.sort().map((u, c) => {
  const l = `@group(${a.inputs}) @binding(${c}) `,
    d = `in_${u}`;
  return t[u] === "texture"
    ? `${l} var ${d}: texture_2d<f32>;`
    : `${l} var<storage, read> ${d}: array<vec${e[u].channels}f>;`;
}).join(`
`)}
${this._uniforms.map(
  (u, c) =>
    `@group(${a.uniforms}) @binding(${c}) var<uniform> ${u.label}: ${u.type};`,
).join(`
`)}

${this._outputs.map(
  (u, c) =>
    `@group(${a.outputs}) @binding(${c}) var<storage, read_write> out_${u}: array<vec${this._outputBuffers[u].params.channels}f>;`,
).join(`
`)}
${this._csDefine ?? ""}
@compute @workgroup_size(${pi}, ${pi}, 1)
fn main(@builtin(global_invocation_id) globalId: vec3u) {
${this._csMain}
}
`
    );
  }
  _updateBindGroups() {
    const e = [],
      t = this._device,
      r = this._groupOffsets;
    (this._uniforms.length > 0 &&
      (e[r.uniforms] = t.createBindGroup({
        label: this._label,
        layout: this._pipeline.getBindGroupLayout(r.uniforms),
        entries: this._uniforms.map((i, s) => ({
          binding: s,
          resource: { buffer: this._uniformBuffers[i.label] },
        })),
      })),
      (this._bindGroups = e));
  }
  createPass(e, t) {
    this._needsResizeBuffer &&
      this.autoUpdateOutputBuffer &&
      (this._resizeOutputBuffers(), (this._needsResizeBuffer = !1));
    const r = this._inputs.reduce(
      (a, o) => ((a[o] = t[o].buffer ? "buffer" : "texture"), a),
      {},
    );
    this._updatePipeline(t, r);
    const i = this._groupOffsets;
    (this._inputs.length > 0 &&
      (this._bindGroups[i.inputs] = this._device.createBindGroup({
        label: this._label,
        layout: this._pipeline.getBindGroupLayout(i.inputs),
        entries: this._inputs.map((a, o) => ({
          binding: o,
          resource: t[a].buffer
            ? { buffer: t[a].buffer }
            : t[a].texture.createView(),
        })),
      })),
      (this._bindGroups[i.outputs] = this._device.createBindGroup({
        label: this._label,
        layout: this._pipeline.getBindGroupLayout(i.outputs),
        entries: this._outputs.map((a, o) => ({
          binding: o,
          resource: { buffer: this._outputBuffers[a].buffer },
        })),
      })));
    const s = e.beginComputePass();
    (s.setPipeline(this._pipeline),
      this._bindGroups.forEach((a, o) => {
        s.setBindGroup(o, a);
      }),
      s.dispatchWorkgroups(
        Math.ceil((this._execWidth ?? this._width) / pi),
        Math.ceil((this._execHeight ?? this._height) / pi),
        1,
      ),
      s.end());
  }
}
const Ar = 34028234663852886e22;
function Nr(n, e, t) {
  return Number.isNaN(n) ? 0 : Math.min(Math.max(n, e), t);
}
const Vn = `
const FLT_MAX = 3.4028234663852886e38;
fn sanitize(v: vec3f, lo: f32, hi: f32) -> vec3f {
  let bits = bitcast<vec3u>(v);
  let magnitude = bits & vec3u(0x7fffffffu);
  let negative = (bits & vec3u(0x80000000u)) != vec3u(0u);
  let infinite = select(vec3f(hi), vec3f(lo), negative);
  let clamped = select(clamp(v, vec3f(lo), vec3f(hi)), infinite, magnitude == vec3u(0x7f800000u));
  return select(clamped, vec3f(0.0), magnitude > vec3u(0x7f800000u));
}
`,
  fs = 1412.83765,
  ms = 1.64593172,
  gs = 0.431384981,
  xs = -0.00294139609,
  vs = 0.192653254,
  ys = 0.00626026094,
  bs = 0.998620152,
  rl = 15794576e-13,
  il = 0.0322087631,
  al = 0.00223151711,
  sl = 0.370974749,
  nl = 65504,
  ol = dl(nl),
  ul = 1 / ol,
  ll = ol,
  ea = Math.log(nl + 1),
  cl = 1 / ea;
function dl(n) {
  return n <= rl
    ? fs * n
    : n <= il
      ? ms * Math.pow(n, gs) + xs
      : vs * Math.log(n + ys) + bs;
}
function Op(n) {
  return n <= al
    ? n / fs
    : n <= sl
      ? Math.pow((n - xs) / ms, 1 / gs)
      : Math.exp((n - bs) / vs) - ys;
}
function Wp(n, e) {
  return e === "log" ? Math.log(n + 1) * cl : dl(n) * ul;
}
function Up(n, e) {
  return e === "log" ? Math.exp(n * ea) - 1 : Op(n * ll);
}
function Hp({ data: n, channels: e, inputScale: t, transfer: r = "pu" }) {
  const i = new Float32Array(n);
  for (let s = 0; s < i.length; s += e)
    for (let a = 0; a < 3; a++) i[s + a] = Wp(Nr(i[s + a] * t, 0, Ar), r);
  return i;
}
function Vp({ data: n, channels: e, inputScale: t, transfer: r = "pu" }) {
  const i = new Float32Array(n),
    s = 1 / t;
  for (let a = 0; a < i.length; a += e)
    for (let o = 0; o < 3; o++) i[a + o] = Up(Nr(i[a + o], 0, Ar), r) * s;
  return i;
}
function Gp({ data: n, channels: e }) {
  let t = 0;
  for (let a = 0; a < n.length; a += e) {
    const o = Nr(n[a], 0, Ar),
      u = Nr(n[a + 1], 0, Ar),
      c = Nr(n[a + 2], 0, Ar),
      l = 0.212671 * o + 0.71516 * u + 0.072169 * c;
    t += Math.log2(l + 1e-4);
  }
  const r = n.length / e,
    i = t / r;
  return 0.18 / Math.pow(2, i);
}
const hl = `
const a = ${fs};
const b = ${ms};
const c = ${gs};
const d = ${xs};
const e = ${vs};
const f = ${ys};
const g = ${bs};
const y0 =${rl};
const y1 =${il};
const x0 =${al};
const x1 =${sl};

const normScale = ${ul};
const rcpNormScale = ${ll};
`;
function qp(n) {
  return `
${hl}
const logXMax = ${ea};
const logNormScale = ${cl};
${
  n === "log"
    ? "fn HDRForward(y: f32) -> f32 { return log(y + 1.0) * logNormScale; }"
    : `fn HDRForward(y: f32) -> f32 {
  if (y <= y0) { return a * y * normScale; }
  else if (y <= y1) { return (b * pow(y, c) + d) * normScale; }
  else { return (e * log(y + f) + g) * normScale; }
}`
}`;
}
function jp(n) {
  return `
${hl}
const logXMax = ${ea};
${
  n === "log"
    ? "fn HDRInverse(x: f32) -> f32 { return exp(x * logXMax) - 1.0; }"
    : `fn HDRInverse(x: f32) -> f32 {
  let y = x * rcpNormScale;
  if (y <= x0) { return y / a; }
  else if (y <= x1) { return pow((y - d) / b, 1 / c); }
  else { return exp((y - g) / e) - f; }
}`
}
`;
}
class _a {
  constructor(e, t, r, i) {
    w(this, "x");
    w(this, "y");
    w(this, "width");
    w(this, "height");
    ((this.x = e), (this.y = t), (this.width = r), (this.height = i));
  }
}
class Xp {
  constructor(e, t, r = "pu") {
    w(this, "_device");
    w(this, "_isHDR");
    w(this, "_hdrTransfer");
    w(this, "_inputPassAux");
    w(this, "_inputPassColor");
    w(this, "_outputPass");
    w(this, "_copyPass");
    w(this, "_isInputTexture");
    ((this._device = e), (this._isHDR = t), (this._hdrTransfer = r));
    const i = [
      { label: "inputScale", type: "f32", data: new Float32Array([1]) },
      { label: "inputSize", type: "vec2i", data: new Int32Array(2) },
      { label: "outputSize", type: "vec2i", data: new Int32Array(2) },
      { label: "inputOffset", type: "vec2i", data: new Int32Array(2) },
    ];
    ((this._inputPassAux = new fi("inputPassAux", this._device, {
      inputs: ["color", "albedo", "normal"],
      outputs: ["color", "albedo", "normal"],
      uniforms: i,
      csDefine: "",
      csMain: "",
    })),
      (this._inputPassColor = new fi("inputPassColor", this._device, {
        inputs: ["color"],
        outputs: ["color"],
        uniforms: i,
        csDefine: "",
        csMain: "",
      })),
      (this._outputPass = new fi("outputPass", this._device, {
        inputs: ["color", "raw"],
        outputs: ["color"],
        uniforms: [
          { label: "inputScale", type: "f32", data: new Float32Array([1]) },
          { label: "inputSize", type: "vec2i", data: new Int32Array(2) },
          { label: "outputSize", type: "vec2i", data: new Int32Array(2) },
          { label: "imageSize", type: "vec2i", data: new Int32Array(2) },
          { label: "inputOffset", type: "vec2i", data: new Int32Array(2) },
          { label: "outputOffset", type: "vec2i", data: new Int32Array(2) },
        ],
        csDefine: "",
        csMain: "",
      })),
      (this._copyPass = new fi("copyPass", this._device, {
        inputs: ["color"],
        outputs: ["color"],
        autoUpdateOutputBuffer: !1,
        uniforms: [{ label: "size", type: "vec2i", data: new Int32Array(2) }],
        csMain: `
let outIdx = i32(globalId.x + globalId.y * u32(size.x));
out_color[outIdx] = textureLoad(in_color, globalId.xy, 0);
`,
      })),
      this._inputPassAux.setOutputParams({
        color: { channels: 3 },
        albedo: { channels: 3 },
        normal: { channels: 3 },
      }),
      this._inputPassColor.setOutputParams({ color: { channels: 3 } }),
      this._outputPass.setOutputParams({ color: { channels: 4 } }));
  }
  _updatePasses(e, t = !1) {
    if (this._isInputTexture != null && this._isInputTexture === e) return;
    this._isInputTexture = e;
    const r = this._isHDR,
      i = qp(this._hdrTransfer) + Vn;
    function s(o) {
      return e
        ? `textureLoad(in_${o}, vec2u(inputPosition), 0)`
        : `in_${o}[inIdx]`;
    }
    const a = `
let x = i32(globalId.x);
let y = i32(globalId.y);
let inputPosition = clamp(
  vec2i(x, y) + inputOffset,
  vec2i(0),
  inputSize - vec2i(1)
);
let inIdx = inputPosition.y * inputSize.x + inputPosition.x;
let col = ${s("color")};

let outIdx = y * outputSize.x + x;

if (${t}) {
  // Denoise the inversed alpha. Or the anti aliased edge will be too dark after denoised
  out_color[outIdx] = sanitize(vec3f(1.0 - col.a), 0.0, 1.0);
}
else if (${r}) {
  let scaled = sanitize(col.rgb * inputScale, 0.0, FLT_MAX);
  out_color[outIdx] = vec3f(HDRForward(scaled.r), HDRForward(scaled.g), HDRForward(scaled.b));
}
else {
  out_color[outIdx] = sanitize(col.rgb, 0.0, 1.0);
}
`;
    (this._inputPassAux.setCSCode({
      csDefine: i,
      csMain: `
${a}
let alb = ${s("albedo")};
let nor = ${s("normal")};
// Normals arrive [0, 1]-encoded, so OIDN's [-1, 1] clamp becomes [0, 1].
out_normal[outIdx] = sanitize(nor.rgb, 0.0, 1.0);
out_albedo[outIdx] = sanitize(alb.rgb, 0.0, 1.0);
  `,
    }),
      this._inputPassColor.setCSCode({
        csDefine: i,
        csMain: `
${a}
`,
      }),
      this._outputPass.setCSCode({
        csDefine: jp(this._hdrTransfer) + Vn,
        csMain: `
let x = i32(globalId.x);
let y = i32(globalId.y);
if (x >= outputSize.x || y >= outputSize.y) {
  return;
}
let inIdx = (y + inputOffset.y) * inputSize.x + x + inputOffset.x;
let outIdx = (y + outputOffset.y) * imageSize.x + x + outputOffset.x;
let col = in_color[inIdx];
let raw = ${e ? "textureLoad(in_raw, globalId.xy + vec2u(outputOffset), 0)" : "in_raw[outIdx]"};

// The network output may contain negative values or NaNs.
let denoised = sanitize(col.rgb, 0.0, ${r && !t ? "FLT_MAX" : "1.0"});
if (${t}) {
  out_color[outIdx] = vec4f(raw.rgb, 1.0 - denoised.r);
}
else if (${r}) {
  out_color[outIdx] = vec4f(
    vec3f(HDRInverse(denoised.r), HDRInverse(denoised.g), HDRInverse(denoised.b)) / inputScale,
    // Pick the alpha
    raw.a
  );
}
else {
  out_color[outIdx] = vec4f(denoised, raw.a);
}
`,
      }));
  }
  setImageSize(e, t) {
    (this._inputPassAux.setUniform("inputSize", new Int32Array([e, t])),
      this._inputPassColor.setUniform("inputSize", new Int32Array([e, t])),
      this._outputPass.setUniform("imageSize", new Int32Array([e, t])),
      this._outputPass.setSize(e, t),
      this._copyPass.setSize(e, t),
      this._copyPass.setUniform("size", new Int32Array([e, t])));
  }
  setInputTile(e) {
    const t = new Int32Array([e.width, e.height]);
    ([this._inputPassAux, this._inputPassColor].forEach((r) => {
      (r.setUniform("inputOffset", new Int32Array([e.x, e.y])),
        r.setUniform("outputSize", t),
        r.setSize(t[0], t[1]));
    }),
      this._outputPass.setUniform("inputSize", t));
  }
  setOutputTile(e, t) {
    const r = this._outputPass,
      i = new Int32Array([e.width, e.height]),
      s = e.x - t.x,
      a = e.y - t.y;
    (r.setUniform("outputSize", i),
      r.setUniform("inputOffset", new Int32Array([s, a])),
      r.setUniform("outputOffset", new Int32Array([e.x, e.y])),
      r.setExecuteSize(i[0], i[1]));
  }
  forward(e, t, r, i) {
    const s = e instanceof GPUTexture;
    this._updatePasses(s, i);
    const a = this._inputPassAux,
      o = this._inputPassColor,
      u = this._device.createCommandEncoder();
    function c(l) {
      return l instanceof GPUTexture
        ? { texture: l, channels: 4 }
        : { buffer: l, channels: 4 };
    }
    return (
      t && r
        ? a.createPass(u, { color: c(e), albedo: c(t), normal: c(r) })
        : o.createPass(u, { color: c(e) }),
      this._device.queue.submit([u.finish()]),
      t && r
        ? {
            color: a.getOutput("color"),
            albedo: a.getOutput("albedo"),
            normal: a.getOutput("normal"),
          }
        : { color: o.getOutput("color") }
    );
  }
  inverse(e, t) {
    const i = this._device.createCommandEncoder(),
      s = this._outputPass;
    return (
      s.createPass(i, {
        color: { buffer: e, channels: 4 },
        raw:
          t instanceof GPUBuffer
            ? { buffer: t, channels: 4 }
            : { texture: t, channels: 4 },
      }),
      this._device.queue.submit([i.finish()]),
      s.getOutput("color")
    );
  }
  copyInputDataToOutput(e) {
    const t = this._device.createCommandEncoder(),
      i = this._outputPass.getOutput("color"),
      s = this._copyPass;
    (e instanceof GPUTexture
      ? (s.setOutputBuffers({ color: i }),
        s.createPass(t, { color: { texture: e, channels: 4 } }))
      : t.copyBufferToBuffer(e, 0, i, 0, i.size),
      this._device.queue.submit([t.finish()]));
  }
  dispose() {
    (this._outputPass.dispose(),
      this._inputPassAux.dispose(),
      this._inputPassColor.dispose(),
      this._copyPass.dispose(!1));
  }
}
const Yp = 256,
  Kp = 432,
  Qp = 16,
  Zp = 16,
  ce = 16;
function Jt(n, e) {
  return Math.ceil(n / e) * e;
}
function pl(n, e) {
  return Math.floor(n / e) * e;
}
function Gn(n, e, t) {
  const r = Math.round((t * n) / e),
    i = Math.round(((t + 1) * n) / e);
  return { start: r, end: i };
}
function mi(n, e, t, r = 0) {
  const i = e - n,
    s = Math.max(r, Jt(i, ce));
  let a = n - Math.floor((s - i) / 2);
  return ((a = $i(a, 0, Math.max(0, t - s))), { start: a, end: a + s });
}
function qn(n, e, t, r) {
  if (!Number.isInteger(n) || n <= 0 || !Number.isInteger(e) || e <= 0)
    throw new Error("Tile grid dimensions must be positive integers");
  if (!Number.isFinite(t) || t <= 0)
    throw new Error("Maximum tile size must be positive");
  if (!Number.isFinite(r) || r < 0)
    throw new Error("Tile overlap must be non-negative");
  const i = Math.max(ce, pl(t, ce)),
    s = Jt(r, ce),
    a = Math.max(1, Math.ceil(n / i)),
    o = Math.max(1, Math.ceil(e / i)),
    u = [];
  let c = 0,
    l = 0;
  for (let h = 0; h < o; h++) {
    const m = Gn(e, o, h);
    for (let x = 0; x < a; x++) {
      const g = Gn(n, a, x),
        v = {
          start: x === 0 ? g.start : Math.max(0, g.start - s),
          end: x === a - 1 ? g.end : Math.min(n, g.end + s),
        },
        y = {
          start: h === 0 ? m.start : Math.max(0, m.start - s),
          end: h === o - 1 ? m.end : Math.min(e, m.end + s),
        },
        $ = mi(v.start, v.end, n),
        b = mi(y.start, y.end, e),
        S = {
          x: g.start,
          y: m.start,
          width: g.end - g.start,
          height: m.end - m.start,
        },
        T = {
          x: $.start,
          y: b.start,
          width: $.end - $.start,
          height: b.end - b.start,
        };
      ((c = Math.max(c, S.width)),
        (l = Math.max(l, S.height)),
        u.push({ column: x, row: h, input: T, output: S }));
    }
  }
  const d = () => new Set(u.map(({ input: h }) => `${h.width}x${h.height}`));
  if (d().size > 2) {
    const h = Math.max(...u.map(({ input: v }) => v.width)),
      m = Math.max(...u.map(({ input: v }) => v.height)),
      x = u.reduce((v, { input: y }) => v + h * y.height, 0),
      g = u.reduce((v, { input: y }) => v + y.width * m, 0);
    if (x <= g)
      for (const v of u) {
        const y = mi(v.input.x, v.input.x + v.input.width, n, h);
        ((v.input.x = y.start), (v.input.width = y.end - y.start));
      }
    else
      for (const v of u) {
        const y = mi(v.input.y, v.input.y + v.input.height, e, m);
        ((v.input.y = y.start), (v.input.height = y.end - y.start));
      }
  }
  const p = d(),
    f = u.reduce((h, { input: m }) => h + m.width * m.height, 0);
  return {
    columns: a,
    rows: o,
    overlap: s,
    maxOutputWidth: c,
    maxOutputHeight: l,
    inputPixelCount: f,
    inputShapeCount: p.size,
    tiles: u,
  };
}
function $i(n, e, t) {
  return Math.min(Math.max(n, e), t);
}
function Jp(n, e) {
  const t = [...n].sort((r, i) => r - i);
  return t[Math.ceil(t.length * e) - 1];
}
class ef {
  constructor(e, t = !0) {
    w(this, "enabled");
    w(this, "maxTileSize");
    w(this, "minTileSize");
    w(this, "targetTileTimeMs");
    w(this, "_tileSize");
    w(this, "_adjustmentStep");
    w(this, "_smoothedTileTimeMs");
    w(this, "_completeExecutionsSinceChange", 0);
    const r = typeof t == "object" ? t : {};
    ((this.enabled = t !== !1),
      (this.maxTileSize = Math.max(ce, pl(e, ce))),
      (this.minTileSize = $i(
        Jt(r.minTileSize ?? Yp, ce),
        ce,
        this.maxTileSize,
      )),
      (this.targetTileTimeMs = Math.max(1, r.targetTileTimeMs ?? Qp)),
      (this._adjustmentStep = Math.max(ce, Jt(r.adjustmentStep ?? Zp, ce))),
      (this._tileSize = this.enabled
        ? $i(
            Jt(r.initialTileSize ?? Kp, ce),
            this.minTileSize,
            this.maxTileSize,
          )
        : this.maxTileSize));
  }
  get tileSize() {
    return this._tileSize;
  }
  observe(e) {
    if (!this.enabled || e.length === 0) return !1;
    const t = e.filter((a) => Number.isFinite(a) && a >= 0);
    if (t.length === 0) return !1;
    const r = t.length >= 3 ? t.slice(1) : t,
      i = Jp(r, 0.75);
    if (
      ((this._smoothedTileTimeMs =
        this._smoothedTileTimeMs === void 0
          ? i
          : this._smoothedTileTimeMs * 0.65 + i * 0.35),
      this._completeExecutionsSinceChange++,
      this._completeExecutionsSinceChange < 2)
    )
      return !1;
    let s = this._tileSize;
    return (
      this._smoothedTileTimeMs > this.targetTileTimeMs * 1.25
        ? (s -= this._adjustmentStep)
        : this._smoothedTileTimeMs < this.targetTileTimeMs * 0.65 &&
          (s += this._adjustmentStep),
      (s = $i(Jt(s, ce), this.minTileSize, this.maxTileSize)),
      s === this._tileSize
        ? !1
        : ((this._tileSize = s),
          (this._smoothedTileTimeMs = void 0),
          (this._completeExecutionsSinceChange = 0),
          !0)
    );
  }
}
function z(n, e) {
  return {
    op: "conv2d",
    id: n,
    input: e,
    weight: `${n}.weight`,
    bias: `${n}.bias`,
    activation: "relu",
    padding: "same",
  };
}
function $t(n, e) {
  return {
    op: "maxPool2d",
    id: n,
    input: e,
    size: 2,
    stride: 2,
    padding: "same",
  };
}
function Tt(n, e) {
  return { op: "upsample2d", id: n, input: e, scale: 2, mode: "nearest" };
}
function St(n, e, t) {
  return { op: "concat", id: n, inputs: [e, t], axis: "channels" };
}
const tf = {
    schemaVersion: 1,
    id: "oidn-unet-small-v1",
    family: "oidn-unet-small",
    input: "input",
    output: "dec_conv0",
    receptiveField: 174,
    nodes: [
      z("enc_conv0", "input"),
      z("enc_conv1", "enc_conv0"),
      $t("pool1", "enc_conv1"),
      z("enc_conv2", "pool1"),
      $t("pool2", "enc_conv2"),
      z("enc_conv3", "pool2"),
      $t("pool3", "enc_conv3"),
      z("enc_conv4", "pool3"),
      $t("pool4", "enc_conv4"),
      z("enc_conv5a", "pool4"),
      z("enc_conv5b", "enc_conv5a"),
      Tt("up4", "enc_conv5b"),
      St("concat4", "up4", "pool3"),
      z("dec_conv4a", "concat4"),
      z("dec_conv4b", "dec_conv4a"),
      Tt("up3", "dec_conv4b"),
      St("concat3", "up3", "pool2"),
      z("dec_conv3a", "concat3"),
      z("dec_conv3b", "dec_conv3a"),
      Tt("up2", "dec_conv3b"),
      St("concat2", "up2", "pool1"),
      z("dec_conv2a", "concat2"),
      z("dec_conv2b", "dec_conv2a"),
      Tt("up1", "dec_conv2b"),
      St("concat1", "up1", "input"),
      z("dec_conv1a", "concat1"),
      z("dec_conv1b", "dec_conv1a"),
      z("dec_conv0", "dec_conv1b"),
    ],
  },
  rf = {
    schemaVersion: 1,
    id: "oidn-unet-large-v1",
    family: "oidn-unet-large",
    input: "input",
    output: "dec_conv1c",
    receptiveField: 202,
    nodes: [
      z("enc_conv1a", "input"),
      z("enc_conv1b", "enc_conv1a"),
      $t("pool1", "enc_conv1b"),
      z("enc_conv2a", "pool1"),
      z("enc_conv2b", "enc_conv2a"),
      $t("pool2", "enc_conv2b"),
      z("enc_conv3a", "pool2"),
      z("enc_conv3b", "enc_conv3a"),
      $t("pool3", "enc_conv3b"),
      z("enc_conv4a", "pool3"),
      z("enc_conv4b", "enc_conv4a"),
      $t("pool4", "enc_conv4b"),
      z("enc_conv5a", "pool4"),
      z("enc_conv5b", "enc_conv5a"),
      Tt("up4", "enc_conv5b"),
      St("concat4", "up4", "pool3"),
      z("dec_conv4a", "concat4"),
      z("dec_conv4b", "dec_conv4a"),
      Tt("up3", "dec_conv4b"),
      St("concat3", "up3", "pool2"),
      z("dec_conv3a", "concat3"),
      z("dec_conv3b", "dec_conv3a"),
      Tt("up2", "dec_conv3b"),
      St("concat2", "up2", "pool1"),
      z("dec_conv2a", "concat2"),
      z("dec_conv2b", "dec_conv2a"),
      Tt("up1", "dec_conv2b"),
      St("concat1", "up1", "input"),
      z("dec_conv1a", "concat1"),
      z("dec_conv1b", "dec_conv1a"),
      z("dec_conv1c", "dec_conv1b"),
    ],
  },
  af = [tf, rf];
function fl(n) {
  const e = new Set();
  for (const t of n.nodes)
    t.op === "conv2d" && (e.add(t.weight), e.add(t.bias));
  return e;
}
function jn(n) {
  return n.desc.getByteSize();
}
function ml(n) {
  return [...n].sort().join(", ");
}
function gl(n, e = af) {
  const t = e.filter((r) => {
    const i = fl(r);
    return [...i].some((s) => !n.has(s))
      ? !1
      : r.allowAdditionalTensors === !0 || [...n.keys()].every((s) => i.has(s));
  });
  if (t.length === 1) return t[0];
  throw t.length > 1
    ? new Error(
        `Ambiguous OIDN model topology: ${t.map((r) => r.id).join(", ")}`,
      )
    : new Error(
        `Unsupported OIDN model topology. TZA tensors: ${ml([...n.keys()])}`,
      );
}
function Xn(n, e, t) {
  const r = n.get(e);
  if (!r) throw new Error(`Model ${t} is missing tensor ${e}`);
  if (r.data.byteLength !== jn(r))
    throw new Error(
      `Tensor ${e} has ${r.data.byteLength} bytes, expected ${jn(r)}`,
    );
  return r;
}
function sf(n, e = gl(n)) {
  if (e.schemaVersion !== 1)
    throw new Error(`Unsupported model descriptor schema ${e.schemaVersion}`);
  const t = fl(e);
  if (!e.allowAdditionalTensors) {
    const d = [...n.keys()].filter((p) => !t.has(p));
    if (d.length > 0)
      throw new Error(`Model ${e.id} has unexpected tensors: ${ml(d)}`);
  }
  const r = new Map(),
    i = new Map(),
    s = new Map(),
    a = new Set([e.input]);
  let o, u;
  const c = (d, p) => {
    const f = r.get(d);
    if (f === void 0)
      throw new Error(
        `Model ${e.id} node ${p} reads unknown or forward value ${d}`,
      );
    return f;
  };
  for (const d of e.nodes) {
    if (a.has(d.id))
      throw new Error(`Model ${e.id} produces duplicate value ${d.id}`);
    if (d.op === "conv2d") {
      const p = Xn(n, d.weight, e.id),
        f = Xn(n, d.bias, e.id),
        h = p.desc.dims;
      if (p.desc.layout !== "oihw" || h.length !== 4)
        throw new Error(`Tensor ${d.weight} must use OIHW layout`);
      if (h[2] !== 3 || h[3] !== 3)
        throw new Error(`Tensor ${d.weight} must use a 3x3 kernel`);
      if (f.desc.layout !== "x" || f.desc.dims.length !== 1)
        throw new Error(`Tensor ${d.bias} must be a one-dimensional bias`);
      if (f.desc.dims[0] !== h[0])
        throw new Error(
          `Tensor ${d.bias} has ${f.desc.dims[0]} channels, expected ${h[0]}`,
        );
      if (p.desc.dataType !== f.desc.dataType)
        throw new Error(`Weight and bias dtype differ for ${d.id}`);
      if (u && u !== p.desc.dataType)
        throw new Error(
          `Mixed tensor dtypes are not supported by model ${e.id}`,
        );
      ((u = p.desc.dataType),
        d.input === e.input && o === void 0 && ((o = h[1]), r.set(e.input, o)));
      const m = c(d.input, d.id);
      if (m !== h[1])
        throw new Error(
          `Tensor ${d.weight} expects ${h[1]} input channels, but ${d.input} provides ${m}`,
        );
      (r.set(d.id, h[0]),
        i.set(d.id, {
          weight: p,
          bias: f,
          inputChannels: h[1],
          outputChannels: h[0],
          kernelHeight: h[2],
          kernelWidth: h[3],
        }),
        s.set(d.id, { inputChannels: h[1], outputChannels: h[0] }));
    } else if (d.op === "concat") {
      if (d.inputs.length < 2)
        throw new Error(`Concat ${d.id} requires at least two inputs`);
      const p = d.inputs.reduce((f, h) => f + c(h, d.id), 0);
      r.set(d.id, p);
    } else r.set(d.id, c(d.input, d.id));
    a.add(d.id);
  }
  if (o === void 0 || u === void 0)
    throw new Error(`Model ${e.id} has no convolution reading its input`);
  const l = r.get(e.output);
  if (l === void 0)
    throw new Error(`Model ${e.id} output ${e.output} is not produced`);
  if (l !== 3)
    throw new Error(`Model ${e.id} must produce 3 channels, got ${l}`);
  return {
    spec: e,
    inputChannels: o,
    outputChannels: l,
    tensorDataType: u,
    channelsByValue: r,
    convChannels: s,
    convTensors: i,
  };
}
function nf(n) {
  return n.op === "concat" ? n.inputs : [n.input];
}
function of(n) {
  const e = new Map();
  for (const t of n.nodes)
    for (const r of nf(t)) {
      const i = e.get(r) ?? [];
      (i.push(t), e.set(r, i));
    }
  return e;
}
function $a(n, e, t) {
  const r = n.get(e);
  if (!(r === void 0 || r.length !== 1 || r[0].op !== t)) return r[0];
}
function ws(n, e = {}) {
  var l;
  const t = n.spec,
    r = of(t),
    i = new Map(t.nodes.map((d) => [d.id, d])),
    s = new Set(),
    a = new Map();
  let o = 0,
    u = 0;
  if (e.fuseConvPool !== !1)
    for (const d of t.nodes) {
      if (d.op !== "conv2d" || d.activation !== "relu") continue;
      const p = $a(r, d.id, "maxPool2d");
      !p ||
        p.op !== "maxPool2d" ||
        p.size !== 2 ||
        p.stride !== 2 ||
        (s.add(d.id),
        a.set(p.id, {
          op: "fusedConvReluMaxPool2d",
          id: p.id,
          input: d.input,
          conv: d,
          pool: p,
        }),
        o++);
    }
  if (e.fuseUpsampleConcatConv !== !1)
    for (const d of t.nodes) {
      if (d.op !== "conv2d") continue;
      const p = i.get(d.input);
      if (
        (p == null ? void 0 : p.op) !== "concat" ||
        p.inputs.length !== 2 ||
        ((l = $a(r, p.id, "conv2d")) == null ? void 0 : l.id) !== d.id
      )
        continue;
      const f = n.channelsByValue.get(p.inputs[0]);
      if (f === void 0 || f % 4 !== 0) continue;
      const h = p.inputs.map((x) => {
        var v;
        const g = i.get(x);
        return (g == null ? void 0 : g.op) === "upsample2d" &&
          g.scale === 2 &&
          g.mode === "nearest" &&
          ((v = $a(r, g.id, "concat")) == null ? void 0 : v.id) === p.id
          ? { value: g.input, upsample: g }
          : { value: x };
      });
      if (h.filter((x) => x.upsample).length === 1) {
        s.add(p.id);
        for (const x of p.inputs) {
          const g = i.get(x);
          (g == null ? void 0 : g.op) === "upsample2d" && s.add(g.id);
        }
        (a.set(d.id, {
          op: "fusedUpsampleConcatConv2d",
          id: d.id,
          inputs: h,
          conv: d,
        }),
          u++);
      }
    }
  const c = [];
  for (const d of t.nodes) {
    const p = a.get(d.id);
    p ? c.push(p) : s.has(d.id) || c.push(d);
  }
  return { spec: t, nodes: c, fusions: { convPool: o, upsampleConcatConv: u } };
}
function uf(n) {
  return n.op === "concat"
    ? n.inputs
    : n.op === "fusedUpsampleConcatConv2d"
      ? n.inputs.map((e) => e.value)
      : [n.input];
}
function Yn(n, e) {
  return n.width === e.width && n.height === e.height;
}
function lf(n, e, t, r) {
  if (!Number.isInteger(e) || e <= 0 || !Number.isInteger(t) || t <= 0)
    throw new Error(`Invalid model input size ${e}x${t}`);
  const i = ws(n, r),
    s = { width: e, height: t, channels: n.inputChannels },
    a = new Map([[n.spec.input, s]]),
    o = [],
    u = (d, p) => {
      const f = a.get(d);
      if (!f) throw new Error(`Planned node ${p} reads missing value ${d}`);
      return f;
    };
  for (const d of i.nodes) {
    let p;
    if (d.op === "conv2d") {
      const f = u(d.input, d.id);
      p = {
        width: f.width,
        height: f.height,
        channels: n.convChannels.get(d.id).outputChannels,
      };
    } else if (d.op === "maxPool2d") {
      const f = u(d.input, d.id);
      p = {
        width: Math.ceil(f.width / 2),
        height: Math.ceil(f.height / 2),
        channels: f.channels,
      };
    } else if (d.op === "upsample2d") {
      const f = u(d.input, d.id);
      p = { width: f.width * 2, height: f.height * 2, channels: f.channels };
    } else if (d.op === "concat") {
      const f = d.inputs.map((h) => u(h, d.id));
      if (f.some((h) => !Yn(h, f[0])))
        throw new Error(`Concat ${d.id} has mismatched spatial shapes`);
      p = {
        width: f[0].width,
        height: f[0].height,
        channels: f.reduce((h, m) => h + m.channels, 0),
      };
    } else if (d.op === "fusedConvReluMaxPool2d") {
      const f = u(d.input, d.id);
      p = {
        width: Math.ceil(f.width / 2),
        height: Math.ceil(f.height / 2),
        channels: n.convChannels.get(d.conv.id).outputChannels,
      };
    } else {
      const f = d.inputs.map((h) => {
        const m = u(h.value, d.id);
        return h.upsample
          ? { ...m, width: m.width * 2, height: m.height * 2 }
          : m;
      });
      if (f.some((h) => !Yn(h, f[0])))
        throw new Error(`Fused decoder ${d.id} has mismatched spatial shapes`);
      p = {
        width: f[0].width,
        height: f[0].height,
        channels: n.convChannels.get(d.conv.id).outputChannels,
      };
    }
    (a.set(d.id, p), o.push(p));
  }
  const c = new Map();
  (i.nodes.forEach((d, p) => {
    for (const f of uf(d)) c.set(f, p);
  }),
    c.set(n.spec.output, i.nodes.length));
  const l = i.nodes.map((d, p) => ({
    node: d,
    outputShape: o[p],
    lastUse: c.get(d.id) ?? p,
  }));
  return { ...i, inputShape: s, valueShapes: a, plannedNodes: l };
}
const ye = {
    MAP_READ: 1,
    MAP_WRITE: 2,
    COPY_SRC: 4,
    COPY_DST: 8,
    INDEX: 16,
    VERTEX: 32,
    UNIFORM: 64,
    STORAGE: 128,
    INDIRECT: 256,
    QUERY_RESOLVE: 512,
  },
  Kn = { READ: 1, WRITE: 2 },
  Qe = 8,
  Nt = Qe + 2,
  xl = 3 * 3;
function Qn(n, e, t = !1) {
  const r = n === "fp16" ? 2 : 4,
    i = Nt * Nt * e,
    s = t ? xl * e * 4 : 0;
  return (i + s) * 4 * r;
}
function cf(n) {
  return n === "fp16" ? "vec4<f16>" : "vec4<f32>";
}
function df(n) {
  return n === "fp16"
    ? `enable f16;
`
    : "";
}
function hf(n, e, t) {
  const r = (i) => `${t}[weightBase + ${i}u]`;
  return n === "fp16"
    ? `
        let inputValue = vec4<f16>(${e});
        var partial = vec4<f16>(0.0h);
        partial = fma(${r(0)}, vec4<f16>(inputValue.x), partial);
        partial = fma(${r(1)}, vec4<f16>(inputValue.y), partial);
        partial = fma(${r(2)}, vec4<f16>(inputValue.z), partial);
        partial = fma(${r(3)}, vec4<f16>(inputValue.w), partial);
        acc += vec4<f32>(partial);
`
    : `
        let inputValue = vec4<f32>(${e});
        acc = fma(vec4<f32>(${r(0)}), vec4<f32>(inputValue.x), acc);
        acc = fma(vec4<f32>(${r(1)}), vec4<f32>(inputValue.y), acc);
        acc = fma(vec4<f32>(${r(2)}), vec4<f32>(inputValue.z), acc);
        acc = fma(vec4<f32>(${r(3)}), vec4<f32>(inputValue.w), acc);
`;
}
function pf(n, e, t, r = !1) {
  if (!Number.isInteger(t) || t < 1)
    throw new Error(
      `Final RGB shader requires positive input blocks, got ${t}`,
    );
  const i = cf(n),
    s = "vec4<f32>",
    a = Nt * Nt * t,
    o = xl * t * 4,
    u = e === "relu" ? "max(acc, vec4<f32>(0.0))" : "acc",
    c = hf(
      n,
      "inputTile[patchBase + inputBlock]",
      r ? "weightTile" : "weights",
    );
  return `${df(n)}
struct Params {
  inputWidth: u32,
  inputHeight: u32,
  outputWidth: u32,
  outputHeight: u32,
  inputBlocks: u32,
  outputBlocks: u32,
}

@group(0) @binding(0) var<storage, read> inputData: array<${i}>;
@group(0) @binding(1) var<storage, read> weights: array<${i}>;
@group(0) @binding(2) var<storage, read> bias: array<vec4<f32>>;
@group(0) @binding(3) var<storage, read_write> outputData: array<${s}>;
@group(0) @binding(4) var<uniform> params: Params;

var<workgroup> inputTile: array<${i}, ${a}>;
${r ? `var<workgroup> weightTile: array<${i}, ${o}>;` : ""}

@compute @workgroup_size(${Qe}, ${Qe}, 1)
fn main(
  @builtin(local_invocation_id) localId: vec3<u32>,
  @builtin(global_invocation_id) gid: vec3<u32>,
  @builtin(workgroup_id) workgroupId: vec3<u32>
) {
  let localLinear = localId.y * ${Qe}u + localId.x;
  for (
    var loadIndex = localLinear;
    loadIndex < ${a}u;
    loadIndex += ${Qe * Qe}u
  ) {
    let tilePixel = loadIndex / ${t}u;
    let inputBlock = loadIndex % ${t}u;
    let tileX = tilePixel % ${Nt}u;
    let tileY = tilePixel / ${Nt}u;
    let inputX = i32(workgroupId.x * ${Qe}u + tileX) - 1;
    let inputY = i32(workgroupId.y * ${Qe}u + tileY) - 1;
    var value = ${i}(0.0);
    if (
      inputX >= 0 && inputX < i32(params.inputWidth) &&
      inputY >= 0 && inputY < i32(params.inputHeight)
    ) {
      let inputIndex =
        (u32(inputY) * params.inputWidth + u32(inputX)) *
        ${t}u + inputBlock;
      value = inputData[inputIndex];
    }
    inputTile[loadIndex] = value;
  }

${
  r
    ? `  for (
    var loadIndex = localLinear;
    loadIndex < ${o}u;
    loadIndex += ${Qe * Qe}u
  ) {
    weightTile[loadIndex] = weights[loadIndex];
  }

`
    : ""
}  // Out-of-range invocations must reach this barrier before returning.
  workgroupBarrier();

  let outputInBounds =
    gid.x < params.outputWidth &&
    gid.y < params.outputHeight &&
    gid.z < params.outputBlocks;
  if (!outputInBounds) {
    return;
  }

  var acc = bias[gid.z];
  for (var ky = 0u; ky < 3u; ky++) {
    let inputY = i32(gid.y) + i32(ky) - 1;
    if (inputY < 0 || inputY >= i32(params.inputHeight)) {
      continue;
    }
    for (var kx = 0u; kx < 3u; kx++) {
      let inputX = i32(gid.x) + i32(kx) - 1;
      if (inputX < 0 || inputX >= i32(params.inputWidth)) {
        continue;
      }
      let patchBase =
        ((localId.y + ky) * ${Nt}u + localId.x + kx) *
        ${t}u;
      for (var inputBlock = 0u; inputBlock < ${t}u; inputBlock++) {
        let weightBase =
          ((ky * 3u + kx) * ${t}u + inputBlock) * 4u;
        ${c}
      }
    }
  }

  let outputIndex =
    (gid.y * params.outputWidth + gid.x) * 1u + gid.z;
  outputData[outputIndex] = ${u};
}
`;
}
class vl {
  constructor() {
    w(this, "_stats", new Map());
  }
  track(e, t) {
    let r = this._stats.get(e);
    return (
      r ||
        ((r = {
          created: 0,
          destroyed: 0,
          live: 0,
          peakLive: 0,
          resources: new Set(),
        }),
        this._stats.set(e, r)),
      r.resources.has(t) ||
        (r.resources.add(t),
        r.created++,
        r.live++,
        (r.peakLive = Math.max(r.peakLive, r.live))),
      t
    );
  }
  release(e, t, r) {
    if (!t) return !1;
    const i = this._stats.get(e);
    if (!(i != null && i.resources.delete(t))) return !1;
    try {
      r();
    } finally {
      (i.destroyed++, i.live--);
    }
    return !0;
  }
  snapshot(e = 0) {
    let t = 0,
      r = 0,
      i = 0,
      s = 0;
    const a = {};
    for (const [o, u] of this._stats) {
      const c = {
        created: u.created,
        destroyed: u.destroyed,
        live: u.live,
        peakLive: u.peakLive,
      };
      ((a[o] = c),
        (t += c.live),
        (r += c.created),
        (i += c.destroyed),
        (s += c.peakLive));
    }
    return {
      live: t,
      created: r,
      destroyed: i,
      peakLive: s,
      pending: e,
      byKind: a,
    };
  }
}
const Zn = new WeakMap();
function ff(n) {
  let e = Zn.get(n);
  return (e || ((e = new Map()), Zn.set(n, e)), e);
}
const de = 8,
  yl = 8,
  ae = 8,
  Ne = ae + 2;
function Ee(n) {
  const [e, t] = n.workgroupSize;
  return {
    workgroupX: e,
    workgroupY: t,
    rowsPerThread: n.rowsPerThread,
    tileM: t * n.rowsPerThread,
    tileNBlocks: e,
    tileKBlocks: yl,
  };
}
function mt(n) {
  const e = Ee(n),
    t = n.sharedLayout === "padded" || n.sharedLayout === "padded-input",
    r = n.sharedLayout === "padded" || n.sharedLayout === "padded-weights";
  return {
    input: e.tileM * e.tileKBlocks + (t ? e.workgroupY : 0),
    weights: e.tileKBlocks * e.tileNBlocks * (r ? 5 : 4),
  };
}
function hr(n, e) {
  return e.sharedLayout === "padded" || e.sharedLayout === "padded-input"
    ? `(${n}) + (${n}) / ${e.rowsPerThread * yl}u`
    : n;
}
function _s(n, e) {
  return e.sharedLayout === "padded" || e.sharedLayout === "padded-weights"
    ? `(${n}) + (${n}) / 4u`
    : n;
}
function $s(n, e) {
  return Math.ceil(n / e) * e;
}
function q(n) {
  return Math.ceil(n / 4);
}
function mf(n, e) {
  return n.width * n.height * q(n.channels) * 4 * e;
}
let _r;
function bl(n) {
  const e = n & 32768 ? -1 : 1,
    t = (n >>> 10) & 31,
    r = n & 1023;
  return t === 0
    ? e * r * 2 ** -24
    : t === 31
      ? r === 0
        ? e * (1 / 0)
        : NaN
      : e * (1 + r / 1024) * 2 ** (t - 15);
}
const Jn = new DataView(new ArrayBuffer(4));
function wl(n) {
  Jn.setFloat32(0, n);
  const e = Jn.getUint32(0),
    t = (e >>> 16) & 32768,
    r = (e >>> 23) & 255,
    i = e & 8388607;
  if (r === 255) return t | 31744 | (i ? 512 : 0);
  const s = r - 127 + 15;
  if (s >= 31) return t | 31744;
  if (s <= 0) {
    if (s < -10) return t;
    const u = i | 8388608,
      c = 14 - s,
      l = u >>> c,
      d = u & ((1 << c) - 1),
      p = 1 << (c - 1),
      f = d > p || (d === p && l & 1) ? l + 1 : l;
    return t | f;
  }
  const a = (s << 10) | (i >>> 13),
    o = i & 8191;
  return t | (o > 4096 || (o === 4096 && a & 1) ? a + 1 : a);
}
function gf() {
  if (!_r) {
    _r = new Float32Array(65536);
    for (let n = 0; n < _r.length; n++) _r[n] = bl(n);
  }
  return _r;
}
function Pi(n) {
  if (n.desc.dataType === "Float32")
    return new Float32Array(
      n.data.buffer,
      n.data.byteOffset,
      n.data.byteLength / 4,
    );
  const e = new Uint16Array(
      n.data.buffer,
      n.data.byteOffset,
      n.data.byteLength / 2,
    ),
    t = new Float32Array(e.length);
  if (e.length < 4096) for (let r = 0; r < e.length; r++) t[r] = bl(e[r]);
  else {
    const r = gf();
    for (let i = 0; i < e.length; i++) t[i] = r[e[i]];
  }
  return t;
}
function Hr(n, e, t, r) {
  const i = $s(t.byteLength, 4),
    s = n.createBuffer({ label: e, size: i, usage: r, mappedAtCreation: !0 });
  return (new Uint8Array(s.getMappedRange()).set(t), s.unmap(), s);
}
function eo(n, e, t) {
  const r = new Uint32Array($s(t.length, 4));
  return (
    r.set(t),
    Hr(n, e, new Uint8Array(r.buffer, r.byteOffset, r.byteLength), ye.UNIFORM)
  );
}
function xf(n, e, t, r, i) {
  const s = q(t.inputChannels),
    a = q(t.outputChannels),
    o = a * t.kernelHeight * t.kernelWidth * s * 4 * 4,
    u = r === "fp16" && t.weight.desc.dataType === "Float16",
    c = r === "fp16" ? new Uint16Array(o) : void 0,
    l = c ? void 0 : new Float32Array(o),
    d = u
      ? new Uint16Array(
          t.weight.data.buffer,
          t.weight.data.byteOffset,
          t.weight.data.byteLength / 2,
        )
      : void 0,
    p = d ? void 0 : Pi(t.weight);
  for (let m = 0; m < a; m++)
    for (let x = 0; x < t.kernelHeight; x++)
      for (let g = 0; g < t.kernelWidth; g++)
        for (let v = 0; v < s; v++)
          for (let y = 0; y < 4; y++) {
            const $ = m * 4 + y;
            for (let b = 0; b < 4; b++) {
              const S = v * 4 + b,
                k =
                  (i === "k-major"
                    ? (((x * t.kernelWidth + g) * s + v) * a + m) * 16
                    : (((m * t.kernelHeight + x) * t.kernelWidth + g) * s + v) *
                      16) +
                  b * 4 +
                  y;
              if ($ < t.outputChannels && S < t.inputChannels) {
                const C =
                  (($ * t.inputChannels + S) * t.kernelHeight + x) *
                    t.kernelWidth +
                  g;
                c ? (c[k] = d ? d[C] : wl(p[C])) : (l[k] = p[C]);
              }
            }
          }
  const f = new Float32Array(a * 4);
  f.set(Pi(t.bias));
  const h = Hr(
    n,
    `oidn/${e}/weights/${r}/${i}`,
    c ? new Uint8Array(c.buffer) : new Uint8Array(l.buffer),
    ye.STORAGE,
  );
  try {
    return {
      weights: h,
      weightLayout: i,
      bias: Hr(n, `oidn/${e}/bias`, new Uint8Array(f.buffer), ye.STORAGE),
    };
  } catch (m) {
    throw (h.destroy(), m);
  }
}
function J(n) {
  return n === "fp16" ? "vec4<f16>" : "vec4<f32>";
}
function Ve(n) {
  return n === "fp16"
    ? `enable f16;
`
    : "";
}
function Be(n, e) {
  return e === "fp16" ? `vec4<f16>(${n})` : n;
}
function Le(n, e) {
  return e === "relu" ? `max(${n}, vec4<f32>(0.0))` : n;
}
function Kr(n, e, t) {
  return t === "fp32"
    ? `
let inputValue = vec4<f32>(${n});
let weightBase = ${e};
acc = fma(vec4<f32>(weights[weightBase]), vec4<f32>(inputValue.x), acc);
acc = fma(vec4<f32>(weights[weightBase + 1u]), vec4<f32>(inputValue.y), acc);
acc = fma(vec4<f32>(weights[weightBase + 2u]), vec4<f32>(inputValue.z), acc);
acc = fma(vec4<f32>(weights[weightBase + 3u]), vec4<f32>(inputValue.w), acc);
`
    : `
let inputValue = vec4<f16>(${n});
let weightBase = ${e};
var partial = vec4<f16>(0.0h);
partial = fma(weights[weightBase], vec4<f16>(inputValue.x), partial);
partial = fma(weights[weightBase + 1u], vec4<f16>(inputValue.y), partial);
partial = fma(weights[weightBase + 2u], vec4<f16>(inputValue.z), partial);
partial = fma(weights[weightBase + 3u], vec4<f16>(inputValue.w), partial);
acc += vec4<f32>(partial);
`;
}
function vf(n, e, t) {
  const r = t === "fp16" ? "vec4<f16>" : "vec4<f32>",
    i =
      t === "fp16"
        ? `var partial = vec4<f16>(0.0h);
partial = fma(subgroupBroadcast(weights[weightBase], 0u), ${r}(inputValue.x), partial);
partial = fma(subgroupBroadcast(weights[weightBase + 1u], 0u), ${r}(inputValue.y), partial);
partial = fma(subgroupBroadcast(weights[weightBase + 2u], 0u), ${r}(inputValue.z), partial);
partial = fma(subgroupBroadcast(weights[weightBase + 3u], 0u), ${r}(inputValue.w), partial);
acc += vec4<f32>(partial);`
        : `acc = fma(subgroupBroadcast(weights[weightBase], 0u), vec4<f32>(inputValue.x), acc);
acc = fma(subgroupBroadcast(weights[weightBase + 1u], 0u), vec4<f32>(inputValue.y), acc);
acc = fma(subgroupBroadcast(weights[weightBase + 2u], 0u), vec4<f32>(inputValue.z), acc);
acc = fma(subgroupBroadcast(weights[weightBase + 3u], 0u), vec4<f32>(inputValue.w), acc);`;
  return `
let inputValue = ${r}(${n});
let weightBase = ${e};
${i}
`;
}
function nr(n, e, t) {
  return (
    n === "fp16" &&
    (e.loadMode === "packed-all" || (t && e.loadMode === "packed-weights"))
  );
}
function Ut(n, e) {
  return e ? `bitcast<vec4<f16>>(${n})` : n;
}
function Ts(n, e) {
  const { rowsPerThread: t, tileNBlocks: r, tileKBlocks: i } = Ee(e);
  if (!e.unrollRows || e.accumulationOrder === "row-major") return yf(n, e);
  const s = `(tileK * ${r}u + localId.x) * ${e.sharedLayout === "padded" || e.sharedLayout === "padded-weights" ? 5 : 4}u`,
    a = Array.from({ length: t }, (u, c) => c),
    o = J(n);
  return `
    ${
      n === "fp16"
        ? a.map((u) => `var partial${u} = vec4<f16>(0.0h);`).join(`
    `)
        : ""
    }
    for (var tileK = 0u; tileK < ${i}u; tileK++) {
      let weightBase = ${s};
      let w0 = weightTile[weightBase];
      let w1 = weightTile[weightBase + 1u];
      let w2 = weightTile[weightBase + 2u];
      let w3 = weightTile[weightBase + 3u];
      ${a.map((u) => {
        const c = hr(`(localId.y * ${t}u + ${u}u) * ${i}u + tileK`, e),
          l = n === "fp16" ? `partial${u}` : `acc[${u}]`;
        return (
          `let v${u} = inputTile[${c}];
      ` +
          ["x", "y", "z", "w"].map(
            (d, p) => `${l} = fma(w${p}, ${o}(v${u}.${d}), ${l});`,
          ).join(`
      `)
        );
      }).join(`
      `)}
    }
    ${
      n === "fp16"
        ? a.map((u) => `acc[${u}] += vec4<f32>(partial${u});`).join(`
    `)
        : ""
    }
`;
}
function yf(n, e) {
  const { rowsPerThread: t, tileNBlocks: r, tileKBlocks: i } = Ee(e),
    s = hr(`tileSpatial * ${i}u + tileK`, e),
    a = `(tileK * ${r}u + localId.x) * ${e.sharedLayout === "padded" || e.sharedLayout === "padded-weights" ? 5 : 4}u`;
  if (e.accumulationOrder === "row-major") {
    const o = J(n),
      u = n === "fp16" ? "partial" : "acc[row]";
    return `
    for (var row = 0u; row < ${t}u; row++) {
      ${n === "fp16" ? "var partial = vec4<f16>(0.0h);" : ""}
      let tileSpatial = localId.y * ${t}u + row;
      for (var tileK = 0u; tileK < ${i}u; tileK++) {
        let weightBase = ${a};
        let inputValue = inputTile[${s}];
        ${u} = fma(weightTile[weightBase], ${o}(inputValue.x), ${u});
        ${u} = fma(weightTile[weightBase + 1u], ${o}(inputValue.y), ${u});
        ${u} = fma(weightTile[weightBase + 2u], ${o}(inputValue.z), ${u});
        ${u} = fma(weightTile[weightBase + 3u], ${o}(inputValue.w), ${u});
      }
      ${n === "fp16" ? "acc[row] += vec4<f32>(partial);" : ""}
    }
`;
  }
  return n === "fp16"
    ? `
    var partial: array<vec4<f16>, ${t}>;
    for (var row = 0u; row < ${t}u; row++) {
      partial[row] = vec4<f16>(0.0h);
    }
    for (var tileK = 0u; tileK < ${i}u; tileK++) {
      let weightBase =
        ${a};
      for (var row = 0u; row < ${t}u; row++) {
        let tileSpatial =
          localId.y * ${t}u + row;
        let inputValue =
          inputTile[${s}];
        partial[row] = fma(
          weightTile[weightBase],
          vec4<f16>(inputValue.x),
          partial[row]
        );
        partial[row] = fma(
          weightTile[weightBase + 1u],
          vec4<f16>(inputValue.y),
          partial[row]
        );
        partial[row] = fma(
          weightTile[weightBase + 2u],
          vec4<f16>(inputValue.z),
          partial[row]
        );
        partial[row] = fma(
          weightTile[weightBase + 3u],
          vec4<f16>(inputValue.w),
          partial[row]
        );
      }
    }
    for (var row = 0u; row < ${t}u; row++) {
      acc[row] += vec4<f32>(partial[row]);
    }
`
    : `
    for (var tileK = 0u; tileK < ${i}u; tileK++) {
      let weightBase =
        ${a};
      for (var row = 0u; row < ${t}u; row++) {
        let tileSpatial =
          localId.y * ${t}u + row;
        let inputValue =
          inputTile[${s}];
        acc[row] = fma(
          weightTile[weightBase],
          vec4<f32>(inputValue.x),
          acc[row]
        );
        acc[row] = fma(
          weightTile[weightBase + 1u],
          vec4<f32>(inputValue.y),
          acc[row]
        );
        acc[row] = fma(
          weightTile[weightBase + 2u],
          vec4<f32>(inputValue.z),
          acc[row]
        );
        acc[row] = fma(
          weightTile[weightBase + 3u],
          vec4<f32>(inputValue.w),
          acc[row]
        );
      }
    }
`;
}
function bf(n, e, t, r, i) {
  const s = J(n),
    a = J(n),
    o = J(e),
    u = Be(Le("acc", t), e);
  return `${Ve(n)}
struct Params {
  inputWidth: u32,
  inputHeight: u32,
  outputWidth: u32,
  outputHeight: u32,
  inputBlocks: u32,
  outputBlocks: u32,
}

@group(0) @binding(0) var<storage, read> inputData: array<${s}>;
@group(0) @binding(1) var<storage, read> weights: array<${a}>;
@group(0) @binding(2) var<storage, read> bias: array<vec4<f32>>;
@group(0) @binding(3) var<storage, read_write> outputData: array<${o}>;
@group(0) @binding(4) var<uniform> params: Params;

@compute @workgroup_size(${de}, ${de}, 1)
fn main(@builtin(global_invocation_id) gid: vec3<u32>) {
  if (gid.x >= params.outputWidth || gid.y >= params.outputHeight || gid.z >= ${i}u) {
    return;
  }
  var acc = bias[gid.z];
  for (var ky = 0u; ky < 3u; ky++) {
    let inputY = i32(gid.y) + i32(ky) - 1;
    if (inputY < 0 || inputY >= i32(params.inputHeight)) { continue; }
    for (var kx = 0u; kx < 3u; kx++) {
      let inputX = i32(gid.x) + i32(kx) - 1;
      if (inputX < 0 || inputX >= i32(params.inputWidth)) { continue; }
      let pixelBase = (u32(inputY) * params.inputWidth + u32(inputX)) * ${r}u;
      for (var inputBlock = 0u; inputBlock < ${r}u; inputBlock++) {
        ${Kr("inputData[pixelBase + inputBlock]", `((((gid.z * 3u + ky) * 3u + kx) * ${r}u + inputBlock) * 4u)`, n)}
      }
    }
  }
  let outputIndex = (gid.y * params.outputWidth + gid.x) * ${i}u + gid.z;
  outputData[outputIndex] = ${u};
}
`;
}
function wf(n, e, t, r, i) {
  const s = J(n),
    a = J(n),
    o = J(e),
    u = Be(Le("acc", t), e);
  return `${Ve(n)}
enable subgroups;
struct Params {
  inputWidth: u32,
  inputHeight: u32,
  outputWidth: u32,
  outputHeight: u32,
  inputBlocks: u32,
  outputBlocks: u32,
}
@group(0) @binding(0) var<storage, read> inputData: array<${s}>;
@group(0) @binding(1) var<storage, read> weights: array<${a}>;
@group(0) @binding(2) var<storage, read> bias: array<vec4<f32>>;
@group(0) @binding(3) var<storage, read_write> outputData: array<${o}>;
@group(0) @binding(4) var<uniform> params: Params;

@compute @workgroup_size(${de}, ${de}, 1)
fn main(@builtin(global_invocation_id) gid: vec3<u32>) {
  let outputInBounds =
    gid.x < params.outputWidth && gid.y < params.outputHeight;
  var acc = bias[gid.z];
  for (var ky = 0u; ky < 3u; ky++) {
    let inputY = i32(gid.y) + i32(ky) - 1;
    let clampedY = u32(clamp(inputY, 0, i32(params.inputHeight) - 1));
    for (var kx = 0u; kx < 3u; kx++) {
      let inputX = i32(gid.x) + i32(kx) - 1;
      let clampedX = u32(clamp(inputX, 0, i32(params.inputWidth) - 1));
      let inputInBounds =
        outputInBounds && inputX >= 0 && inputY >= 0 &&
        inputX < i32(params.inputWidth) && inputY < i32(params.inputHeight);
      let pixelBase =
        (clampedY * params.inputWidth + clampedX) * ${r}u;
      for (var inputBlock = 0u; inputBlock < ${r}u; inputBlock++) {
        ${vf(`select(${s}(0.0), inputData[pixelBase + inputBlock], inputInBounds)`, `((((gid.z * 3u + ky) * 3u + kx) * ${r}u + inputBlock) * 4u)`, n)}
      }
    }
  }
  if (outputInBounds) {
    let outputIndex =
      (gid.y * params.outputWidth + gid.x) * ${i}u + gid.z;
    outputData[outputIndex] = ${u};
  }
}
`;
}
function _f(n, e, t, r, i) {
  const s = J(n),
    a = J(e),
    o = Be(Le("acc", t), e),
    u = Ne * Ne * r,
    c = ae * ae;
  return `${Ve(n)}
struct Params {
  inputWidth: u32,
  inputHeight: u32,
  outputWidth: u32,
  outputHeight: u32,
  inputBlocks: u32,
  outputBlocks: u32,
}
@group(0) @binding(0) var<storage, read> inputData: array<${s}>;
@group(0) @binding(1) var<storage, read> weights: array<${s}>;
@group(0) @binding(2) var<storage, read> bias: array<vec4<f32>>;
@group(0) @binding(3) var<storage, read_write> outputData: array<${a}>;
@group(0) @binding(4) var<uniform> params: Params;

var<workgroup> inputPatch: array<${s}, ${u}>;

@compute @workgroup_size(${ae}, ${ae}, 1)
fn main(
  @builtin(local_invocation_id) localId: vec3<u32>,
  @builtin(workgroup_id) workgroupId: vec3<u32>
) {
  let localLinear =
    localId.y * ${ae}u + localId.x;
  for (
    var loadIndex = localLinear;
    loadIndex < ${u}u;
    loadIndex += ${c}u
  ) {
    let patchPixel = loadIndex / ${r}u;
    let inputBlock = loadIndex % ${r}u;
    let patchX = patchPixel % ${Ne}u;
    let patchY = patchPixel / ${Ne}u;
    let inputX =
      i32(workgroupId.x * ${ae}u + patchX) - 1;
    let inputY =
      i32(workgroupId.y * ${ae}u + patchY) - 1;
    var value = ${s}(0.0);
    if (
      inputX >= 0 && inputX < i32(params.inputWidth) &&
      inputY >= 0 && inputY < i32(params.inputHeight)
    ) {
      let inputIndex =
        (u32(inputY) * params.inputWidth + u32(inputX)) *
        ${r}u + inputBlock;
      value = inputData[inputIndex];
    }
    inputPatch[loadIndex] = value;
  }
  workgroupBarrier();

  let outputX =
    workgroupId.x * ${ae}u + localId.x;
  let outputY =
    workgroupId.y * ${ae}u + localId.y;
  let outputBlock = workgroupId.z;
  if (
    outputX >= params.outputWidth || outputY >= params.outputHeight ||
    outputBlock >= ${i}u
  ) {
    return;
  }

  var acc = bias[outputBlock];
  for (var ky = 0u; ky < 3u; ky++) {
    for (var kx = 0u; kx < 3u; kx++) {
      let patchBase =
        ((localId.y + ky) * ${Ne}u + localId.x + kx) *
        ${r}u;
      for (var inputBlock = 0u; inputBlock < ${r}u; inputBlock++) {
        ${Kr("inputPatch[patchBase + inputBlock]", `((((outputBlock * 3u + ky) * 3u + kx) * ${r}u + inputBlock) * 4u)`, n)}
      }
    }
  }
  let outputIndex =
    (outputY * params.outputWidth + outputX) * ${i}u + outputBlock;
  outputData[outputIndex] = ${o};
}
`;
}
function _l(n, e, t, r) {
  const { workgroupX: i, workgroupY: s, tileM: a, tileKBlocks: o } = Ee(t),
    u = e ? "params.outputWidth" : "params.inputWidth",
    c = e ? "params.outputHeight" : "params.inputHeight",
    l = t.addressMode === "base-offset",
    d = r
      ? r.blocks.map(
          (f, h) =>
            `cachedBase${h}[load] = (${h === r.upsampled ? "y / 2u" : "y"} * params.source${h}Width + ${h === r.upsampled ? "x / 2u" : "x"}) * ${f}u;`,
        ).join(`
    `)
      : `cachedBase0[load] = (y * params.inputWidth + x) * ${n}u;`,
    p = (a * o) / (i * s);
  return `
  ${
    l
      ? `var cachedBase0: array<u32, ${p}>;
  ${r ? `var cachedBase1: array<u32, ${p}>;` : ""}`
      : `var cachedX: array<u32, ${p}>;
  var cachedY: array<u32, ${p}>;`
  }
  var cachedMask: array<u32, ${p}>;
  for (var load = 0u; load < ${p}u; load++) {
    let loadIndex = localLinear + load * ${i * s}u;
    let spatial = workgroupId.x * ${a}u + loadIndex / ${o}u;
    let x = spatial % params.outputWidth;
    let y = spatial / params.outputWidth;
    ${
      l
        ? d
        : `cachedX[load] = x;
    cachedY[load] = y;`
    }
    let columns =
      select(0u, 0x049u, x > 0u && x - 1u < ${u}) |
      select(0u, 0x092u, x < ${u}) |
      select(0u, 0x124u, x + 1u < ${u});
    let rows =
      select(0u, 0x007u, y > 0u && y - 1u < ${c}) |
      select(0u, 0x038u, y < ${c}) |
      select(0u, 0x1c0u, y + 1u < ${c});
    cachedMask[load] = select(0u, columns & rows, spatial < spatialCount)${l && r ? " | ((x & 1u) << 9u) | ((y & 1u) << 10u)" : ""};
  }
  var channelBlock = (localLinear % ${o}u) % ${n}u;
  var filterPosition = (localLinear % ${o}u) / ${n}u;
`;
}
function $l(n, e) {
  const { tileKBlocks: t } = Ee(e);
  return `
    channelBlock += ${t % n}u;
    let carry = channelBlock >= ${n}u;
    channelBlock -= select(0u, ${n}u, carry);
    filterPosition += ${Math.floor(t / n)}u + select(0u, 1u, carry);
`;
}
function Ti(n, e, t) {
  const { workgroupX: r, workgroupY: i, tileM: s, tileKBlocks: a } = Ee(t);
  return `
    let inputBlock = channelBlock;
    let kernelY = filterPosition / 3u;
    let kernelX = filterPosition % 3u;
    for (var load = 0u; load < ${(s * a) / (r * i)}u; load++) {
      let loadIndex = localLinear + load * ${r * i}u;
      var value = ${n}(0.0);
      if (filterPosition < 9u && (cachedMask[load] & (1u << filterPosition)) != 0u) {
        ${
          t.addressMode === "base-offset"
            ? ""
            : `let inputX = i32(cachedX[load]) + i32(kernelX) - 1;
        let inputY = i32(cachedY[load]) + i32(kernelY) - 1;`
        }
        ${e}
      }
      inputTile[${hr("loadIndex", t)}] = value;
    }
`;
}
function $f(n, e, t, r, i, s) {
  const {
      workgroupX: a,
      workgroupY: o,
      rowsPerThread: u,
      tileM: c,
      tileNBlocks: l,
      tileKBlocks: d,
    } = Ee(s),
    { addressMode: p, weightLayout: f } = s,
    h = J(n),
    m = J(e),
    x = nr(n, s, !1),
    g = nr(n, s, !0),
    v = x ? "vec2<u32>" : h,
    y = g ? "vec2<u32>" : h,
    $ = Be(Le("acc", t), e),
    b = a * o,
    S = c * d,
    T = d * l * 4;
  return `${Ve(n)}
struct Params {
  inputWidth: u32,
  inputHeight: u32,
  outputWidth: u32,
  outputHeight: u32,
  inputBlocks: u32,
  outputBlocks: u32,
}
@group(0) @binding(0) var<storage, read> inputData: array<${v}>;
@group(0) @binding(1) var<storage, read> weights: array<${y}>;
@group(0) @binding(2) var<storage, read> bias: array<vec4<f32>>;
@group(0) @binding(3) var<storage, read_write> outputData: array<${m}>;
@group(0) @binding(4) var<uniform> params: Params;

var<workgroup> inputTile: array<${h}, ${mt(s).input}>;
var<workgroup> weightTile: array<${h}, ${mt(s).weights}>;

@compute @workgroup_size(${a}, ${o}, 1)
fn main(
  @builtin(local_invocation_id) localId: vec3<u32>,
  @builtin(workgroup_id) workgroupId: vec3<u32>
) {
  let spatialBase =
    workgroupId.x * ${c}u +
    localId.y * ${u}u;
  let outputBlock =
    workgroupId.y * ${l}u + localId.x;
  let spatialCount = params.outputWidth * params.outputHeight;
  var acc: array<vec4<f32>, ${u}>;
  if (outputBlock < ${i}u) {
    for (var row = 0u; row < ${u}u; row++) {
      acc[row] = bias[outputBlock];
    }
  }

  let localLinear =
    localId.y * ${a}u + localId.x;
  ${p !== "analytic" ? _l(r, !1, s) : ""}
  let totalK = ${r * 9}u;
  for (var kBase = 0u; kBase < totalK; kBase += ${d}u) {
    ${
      p !== "analytic"
        ? Ti(
            h,
            `
        ${
          p === "base-offset"
            ? `let offset = (i32(kernelY) - 1) * i32(params.inputWidth) + i32(kernelX) - 1;
        let inputIndex = cachedBase0[load] + u32(offset * ${r}) + inputBlock;`
            : `let inputIndex = (u32(inputY) * params.inputWidth + u32(inputX)) *
          ${r}u + inputBlock;`
        }
        value = ${Ut("inputData[inputIndex]", x)};
    `,
            s,
          )
        : `
    for (
      var loadIndex = localLinear;
      loadIndex < ${S}u;
      loadIndex += ${b}u
    ) {
      let tileSpatial = loadIndex / ${d}u;
      let tileK = loadIndex % ${d}u;
      let inputSpatialIndex =
        workgroupId.x * ${c}u + tileSpatial;
      let kIndex = kBase + tileK;
      var value = ${h}(0.0);
      if (inputSpatialIndex < spatialCount && kIndex < totalK) {
        let outputY = inputSpatialIndex / params.outputWidth;
        let outputX = inputSpatialIndex % params.outputWidth;
        let inputBlock = kIndex % ${r}u;
        let kernelIndex = kIndex / ${r}u;
        let kernelY = kernelIndex / 3u;
        let kernelX = kernelIndex % 3u;
        let inputY = i32(outputY) + i32(kernelY) - 1;
        let inputX = i32(outputX) + i32(kernelX) - 1;
        if (
          inputY >= 0 && inputY < i32(params.inputHeight) &&
          inputX >= 0 && inputX < i32(params.inputWidth)
        ) {
          let inputIndex =
            (u32(inputY) * params.inputWidth + u32(inputX)) *
            ${r}u + inputBlock;
          value = ${Ut("inputData[inputIndex]", x)};
        }
      }
      inputTile[${hr("loadIndex", s)}] = value;
    }
    `
    }

    for (
      var loadIndex = localLinear;
      loadIndex < ${T}u;
      loadIndex += ${b}u
    ) {
      let tileK = loadIndex / ${l * 4}u;
      let outputRemainder = loadIndex % ${l * 4}u;
      let tileOutputBlock = outputRemainder / 4u;
      let outputLane = outputRemainder % 4u;
      let loadedOutputBlock =
        workgroupId.y * ${l}u + tileOutputBlock;
      let kIndex = kBase + tileK;
      var value = ${h}(0.0);
      if (loadedOutputBlock < ${i}u && kIndex < totalK) {
        ${
          f === "k-major"
            ? `
        let weightIndex = (kIndex * ${i}u + loadedOutputBlock) * 4u + outputLane;
        `
            : p !== "analytic"
              ? `
        let weightIndex = (loadedOutputBlock * ${r * 9}u + kIndex) * 4u + outputLane;
        `
              : `
        let inputBlock = kIndex % ${r}u;
        let kernelIndex = kIndex / ${r}u;
        let kernelY = kernelIndex / 3u;
        let kernelX = kernelIndex % 3u;
        let weightIndex =
          ((((loadedOutputBlock * 3u + kernelY) * 3u + kernelX) *
            ${r}u + inputBlock) * 4u + outputLane);
        `
        }
        value = ${Ut("weights[weightIndex]", g)};
      }
      weightTile[${_s("loadIndex", s)}] = value;
    }

    workgroupBarrier();
    ${Ts(n, s)}
    workgroupBarrier();
    ${p !== "analytic" ? $l(r, s) : ""}
  }

  if (outputBlock < ${i}u) {
    for (var row = 0u; row < ${u}u; row++) {
      let spatialIndex = spatialBase + row;
      if (spatialIndex < spatialCount) {
        let outputIndex = spatialIndex * ${i}u + outputBlock;
        outputData[outputIndex] = ${$.replaceAll("acc", "acc[row]")};
      }
    }
  }
}
`;
}
function Tf(n, e, t, r) {
  const i = J(n),
    s = Le("acc", e);
  return `${Ve(n)}
struct Params {
  inputWidth: u32,
  inputHeight: u32,
  outputWidth: u32,
  outputHeight: u32,
  inputBlocks: u32,
  outputBlocks: u32,
}
@group(0) @binding(0) var<storage, read> inputData: array<${i}>;
@group(0) @binding(1) var<storage, read> weights: array<${i}>;
@group(0) @binding(2) var<storage, read> bias: array<vec4<f32>>;
@group(0) @binding(3) var<storage, read_write> outputData: array<${i}>;
@group(0) @binding(4) var<uniform> params: Params;

@compute @workgroup_size(${de}, ${de}, 1)
fn main(@builtin(global_invocation_id) gid: vec3<u32>) {
  if (gid.x >= params.outputWidth || gid.y >= params.outputHeight || gid.z >= ${r}u) {
    return;
  }
  var pooled = vec4<f32>(-3.402823466e+38);
  for (var py = 0u; py < 2u; py++) {
    let centerY = gid.y * 2u + py;
    if (centerY >= params.inputHeight) { continue; }
    for (var px = 0u; px < 2u; px++) {
      let centerX = gid.x * 2u + px;
      if (centerX >= params.inputWidth) { continue; }
      var acc = bias[gid.z];
      for (var ky = 0u; ky < 3u; ky++) {
        let inputY = i32(centerY) + i32(ky) - 1;
        if (inputY < 0 || inputY >= i32(params.inputHeight)) { continue; }
        for (var kx = 0u; kx < 3u; kx++) {
          let inputX = i32(centerX) + i32(kx) - 1;
          if (inputX < 0 || inputX >= i32(params.inputWidth)) { continue; }
          let pixelBase = (u32(inputY) * params.inputWidth + u32(inputX)) * ${t}u;
          for (var inputBlock = 0u; inputBlock < ${t}u; inputBlock++) {
            ${Kr("inputData[pixelBase + inputBlock]", `((((gid.z * 3u + ky) * 3u + kx) * ${t}u + inputBlock) * 4u)`, n)}
          }
        }
      }
      pooled = max(pooled, ${s});
    }
  }
  let outputIndex = (gid.y * params.outputWidth + gid.x) * ${r}u + gid.z;
  outputData[outputIndex] = ${Be("pooled", n)};
}
`;
}
function Sf(n, e, t) {
  const r = J(n);
  return `${Ve(n)}
struct Params {
  inputWidth: u32,
  inputHeight: u32,
  outputWidth: u32,
  outputHeight: u32,
  outputBlocks: u32,
}
@group(0) @binding(0) var<storage, read> inputData: array<${r}>;
@group(0) @binding(1) var<storage, read_write> outputData: array<${r}>;
@group(0) @binding(2) var<uniform> params: Params;

@compute @workgroup_size(${de}, ${de}, 1)
fn main(
  @builtin(global_invocation_id) gid: vec3<u32>${
    t
      ? `,
  @builtin(num_workgroups) groupCount: vec3<u32>`
      : ""
  }
) {
  ${
    t
      ? `let linearX = gid.x + gid.z * groupCount.x * ${de}u;
  let outputBlock = linearX % ${e}u;
  let outputX = linearX / ${e}u;`
      : `let outputBlock = gid.z;
  let outputX = gid.x;`
  }
  if (
    outputX >= params.outputWidth ||
    gid.y >= params.outputHeight ||
    outputBlock >= ${e}u
  ) {
    return;
  }
  var pooled = vec4<f32>(-3.402823466e+38);
  for (var py = 0u; py < 2u; py++) {
    let inputY = gid.y * 2u + py;
    if (inputY >= params.inputHeight) { continue; }
    for (var px = 0u; px < 2u; px++) {
      let inputX = outputX * 2u + px;
      if (inputX >= params.inputWidth) { continue; }
      let inputIndex =
        (inputY * params.inputWidth + inputX) * ${e}u + outputBlock;
      pooled = max(pooled, vec4<f32>(inputData[inputIndex]));
    }
  }
  let outputIndex =
    (gid.y * params.outputWidth + outputX) * ${e}u + outputBlock;
  outputData[outputIndex] = ${Be("pooled", n)};
}
`;
}
function If(n, e, t, r, i, s, a) {
  const {
      workgroupX: o,
      workgroupY: u,
      rowsPerThread: c,
      tileM: l,
      tileNBlocks: d,
      tileKBlocks: p,
    } = Ee(a),
    { addressMode: f, weightLayout: h } = a,
    m = J(n),
    x = J(e),
    g = nr(n, a, !1),
    v = nr(n, a, !0),
    y = g ? "vec2<u32>" : m,
    $ = v ? "vec2<u32>" : m,
    b = r[0] + r[1],
    S = Be(Le("acc[row]", t), e),
    T = o * u,
    k = l * p,
    C = p * d * 4,
    M = (D, N) => `
          {
            let sourceBlock = ${N};
            ${
              f === "base-offset"
                ? `let dx = ${D === i ? "(i32((cachedMask[load] >> 9u) & 1u) + i32(kernelX) - 1) >> 1u" : "i32(kernelX) - 1"};
            let dy = ${D === i ? "(i32((cachedMask[load] >> 10u) & 1u) + i32(kernelY) - 1) >> 1u" : "i32(kernelY) - 1"};
            let offset = (dy * i32(params.source${D}Width) + dx) * ${r[D]};
            let sourceIndex = cachedBase${D}[load] + u32(offset) + sourceBlock;`
                : `let sourceX = ${D === i ? "u32(inputX) / 2u" : "u32(inputX)"};
            let sourceY = ${D === i ? "u32(inputY) / 2u" : "u32(inputY)"};
            let sourceIndex =
              (sourceY * params.source${D}Width + sourceX) *
              ${r[D]}u + sourceBlock;`
            }
            value = ${Ut(`input${D}[sourceIndex]`, g)};
          }`;
  return `${Ve(n)}
struct Params {
  outputWidth: u32,
  outputHeight: u32,
  outputBlocks: u32,
  inputBlocks: u32,
  source0Width: u32,
  source0Height: u32,
  source1Width: u32,
  source1Height: u32,
}
@group(0) @binding(0) var<storage, read> input0: array<${y}>;
@group(0) @binding(1) var<storage, read> input1: array<${y}>;
@group(0) @binding(2) var<storage, read> weights: array<${$}>;
@group(0) @binding(3) var<storage, read> bias: array<vec4<f32>>;
@group(0) @binding(4) var<storage, read_write> outputData: array<${x}>;
@group(0) @binding(5) var<uniform> params: Params;

var<workgroup> inputTile: array<${m}, ${mt(a).input}>;
var<workgroup> weightTile: array<${m}, ${mt(a).weights}>;

@compute @workgroup_size(${o}, ${u}, 1)
fn main(
  @builtin(local_invocation_id) localId: vec3<u32>,
  @builtin(workgroup_id) workgroupId: vec3<u32>
) {
  let spatialBase =
    workgroupId.x * ${l}u +
    localId.y * ${c}u;
  let outputBlock =
    workgroupId.y * ${d}u + localId.x;
  let spatialCount = params.outputWidth * params.outputHeight;
  var acc: array<vec4<f32>, ${c}>;
  if (outputBlock < ${s}u) {
    for (var row = 0u; row < ${c}u; row++) {
      acc[row] = bias[outputBlock];
    }
  }

  let localLinear =
    localId.y * ${o}u + localId.x;
  ${f !== "analytic" ? _l(b, !0, a, { blocks: r, upsampled: i }) : ""}
  let totalK = ${b * 9}u;
  for (var kBase = 0u; kBase < totalK; kBase += ${p}u) {
    ${
      f !== "analytic"
        ? a.decoderLoad === "source-first"
          ? `
    if (channelBlock < ${r[0]}u) {
      ${Ti(m, M(0, "inputBlock"), a)}
    } else {
      ${Ti(m, M(1, `inputBlock - ${r[0]}u`), a)}
    }
    `
          : Ti(
              m,
              `
        if (inputBlock < ${r[0]}u) {
          ${M(0, "inputBlock")}
        } else {
          ${M(1, `inputBlock - ${r[0]}u`)}
        }
    `,
              a,
            )
        : `
    for (
      var loadIndex = localLinear;
      loadIndex < ${k}u;
      loadIndex += ${T}u
    ) {
      let tileSpatial = loadIndex / ${p}u;
      let tileK = loadIndex % ${p}u;
      let outputSpatialIndex =
        workgroupId.x * ${l}u + tileSpatial;
      let kIndex = kBase + tileK;
      var value = ${m}(0.0);
      if (outputSpatialIndex < spatialCount && kIndex < totalK) {
        let outputY = outputSpatialIndex / params.outputWidth;
        let outputX = outputSpatialIndex % params.outputWidth;
        let inputBlock = kIndex % ${b}u;
        let kernelIndex = kIndex / ${b}u;
        let kernelY = kernelIndex / 3u;
        let kernelX = kernelIndex % 3u;
        let inputY = i32(outputY) + i32(kernelY) - 1;
        let inputX = i32(outputX) + i32(kernelX) - 1;
        if (
          inputY >= 0 && inputY < i32(params.outputHeight) &&
          inputX >= 0 && inputX < i32(params.outputWidth)
        ) {
          if (inputBlock < ${r[0]}u) {
            ${M(0, "inputBlock")}
          } else {
            ${M(1, `inputBlock - ${r[0]}u`)}
          }
        }
      }
      inputTile[${hr("loadIndex", a)}] = value;
    }
    `
    }

    for (
      var loadIndex = localLinear;
      loadIndex < ${C}u;
      loadIndex += ${T}u
    ) {
      let tileK = loadIndex / ${d * 4}u;
      let outputRemainder = loadIndex % ${d * 4}u;
      let tileOutputBlock = outputRemainder / 4u;
      let outputLane = outputRemainder % 4u;
      let loadedOutputBlock =
        workgroupId.y * ${d}u + tileOutputBlock;
      let kIndex = kBase + tileK;
      var value = ${m}(0.0);
      if (loadedOutputBlock < ${s}u && kIndex < totalK) {
        ${
          h === "k-major"
            ? `
        let weightIndex = (kIndex * ${s}u + loadedOutputBlock) * 4u + outputLane;
        `
            : f !== "analytic"
              ? `
        let weightIndex = (loadedOutputBlock * ${b * 9}u + kIndex) * 4u + outputLane;
        `
              : `
        let inputBlock = kIndex % ${b}u;
        let kernelIndex = kIndex / ${b}u;
        let kernelY = kernelIndex / 3u;
        let kernelX = kernelIndex % 3u;
        let weightIndex =
          ((((loadedOutputBlock * 3u + kernelY) * 3u + kernelX) *
            ${b}u + inputBlock) * 4u + outputLane);
        `
        }
        value = ${Ut("weights[weightIndex]", v)};
      }
      weightTile[${_s("loadIndex", a)}] = value;
    }

    workgroupBarrier();
    ${Ts(n, a)}
    workgroupBarrier();
    ${f !== "analytic" ? $l(b, a) : ""}
  }

  if (outputBlock < ${s}u) {
    for (var row = 0u; row < ${c}u; row++) {
      let spatialIndex = spatialBase + row;
      if (spatialIndex < spatialCount) {
        let outputIndex = spatialIndex * ${s}u + outputBlock;
        outputData[outputIndex] = ${S};
      }
    }
  }
}
`;
}
function Cf(n, e, t, r, i, s, a) {
  const o = Ee(a),
    {
      workgroupX: u,
      workgroupY: c,
      rowsPerThread: l,
      tileM: d,
      tileNBlocks: p,
      tileKBlocks: f,
    } = o,
    h = u * c,
    m = (d * f) / h,
    x = J(n),
    g = nr(n, a, !1),
    v = nr(n, a, !0),
    y = r[i],
    $ = 1 - i;
  r[$];
  const b = (T, k) => {
      const C = r[T],
        M = k ? 4 : 9,
        D = k ? `phase * ${4 * y * s * 4}u` : `${Fr * y * s * 4}u`,
        N = k
          ? `(i32(tap / 2u) + i32(phaseY) - 1) * i32(params.source${T}Width) + i32(tap % 2u) + i32(phaseX) - 1`
          : `(i32(tap / 3u) - 1) * i32(params.source${T}Width) + i32(tap % 3u) - 1`;
      return `
  for (var kBase = 0u; kBase < ${M * C}u; kBase += ${f}u) {
    let inputK = kBase + localLinear % ${f}u;
    let tap = inputK / ${C}u;
    let channel = inputK % ${C}u;
    for (var load = 0u; load < ${m}u; load++) {
      let i = localLinear + load * ${h}u;
      var value = ${x}(0.0);
      if (tap < ${M}u && (mask${T}[load] & (1u << tap)) != 0u) {
        let offset = ${N};
        let index = u32(base${T}[load] + offset) * ${C}u + channel;
        value = ${Ut(`input${T}[index]`, g)};
      }
      inputTile[${hr("i", a)}] = value;
    }
    for (var i = localLinear; i < ${f * p * 4}u; i += ${h}u) {
      let k = kBase + i / ${p * 4}u;
      let outputBlock = workgroupId.y * ${p}u + (i % ${p * 4}u) / 4u;
      var value = ${x}(0.0);
      if (k < ${M * C}u && outputBlock < ${s}u) {
        let index = ${D} + (k * ${s}u + outputBlock) * 4u + i % 4u;
        value = ${Ut("weights[index]", v)};
      }
      weightTile[${_s("i", a)}] = value;
    }
    workgroupBarrier();
    ${Ts(n, a)}
    workgroupBarrier();
  }`;
    },
    S = (T, k) => {
      const C = k ? 4 : 9,
        M = k ? 2 : 3;
      return `
    let x${T} = i32(${k ? "x" : "x * 2u + phaseX"});
    let y${T} = i32(${k ? "y" : "y * 2u + phaseY"});
    base${T}[load] = y${T} * i32(params.source${T}Width) + x${T};
    var bits${T} = 0u;
    for (var tap = 0u; tap < ${C}u; tap++) {
      let sx = x${T} + i32(tap % ${M}u) ${k ? "+ i32(phaseX)" : ""} - 1;
      let sy = y${T} + i32(tap / ${M}u) ${k ? "+ i32(phaseY)" : ""} - 1;
      if (valid && sx >= 0 && sy >= 0 && sx < i32(params.source${T}Width) && sy < i32(params.source${T}Height)) {
        bits${T} |= 1u << tap;
      }
    }
    mask${T}[load] = bits${T};`;
    };
  return `${Ve(n)}
struct Params {
  outputWidth: u32, outputHeight: u32, outputBlocks: u32, inputBlocks: u32,
  source0Width: u32, source0Height: u32, source1Width: u32, source1Height: u32,
}
@group(0) @binding(0) var<storage, read> input0: array<${g ? "vec2<u32>" : x}>;
@group(0) @binding(1) var<storage, read> input1: array<${g ? "vec2<u32>" : x}>;
@group(0) @binding(2) var<storage, read> weights: array<${v ? "vec2<u32>" : x}>;
@group(0) @binding(3) var<storage, read> bias: array<vec4<f32>>;
@group(0) @binding(4) var<storage, read_write> outputData: array<${J(e)}>;
@group(0) @binding(5) var<uniform> params: Params;
var<workgroup> inputTile: array<${x}, ${mt(a).input}>;
var<workgroup> weightTile: array<${x}, ${mt(a).weights}>;

@compute @workgroup_size(${u}, ${c}, 1)
fn main(@builtin(local_invocation_id) localId: vec3<u32>, @builtin(workgroup_id) workgroupId: vec3<u32>) {
  let phase = workgroupId.z;
  let phaseX = phase & 1u;
  let phaseY = phase >> 1u;
  let phaseWidth = (params.outputWidth + 1u) / 2u;
  let localLinear = localId.y * ${u}u + localId.x;
  let outputBlock = workgroupId.y * ${p}u + localId.x;
  var acc: array<vec4<f32>, ${l}>;
  if (outputBlock < ${s}u) {
    for (var row = 0u; row < ${l}u; row++) { acc[row] = bias[outputBlock]; }
  }
  var base0: array<i32, ${m}>;
  var base1: array<i32, ${m}>;
  var mask0: array<u32, ${m}>;
  var mask1: array<u32, ${m}>;
  for (var load = 0u; load < ${m}u; load++) {
    let spatial = workgroupId.x * ${d}u + (localLinear + load * ${h}u) / ${f}u;
    let x = spatial % phaseWidth;
    let y = spatial / phaseWidth;
    let valid = x * 2u + phaseX < params.outputWidth && y * 2u + phaseY < params.outputHeight;
    ${S(i, !0)}
    ${S($, !1)}
  }
  ${b(i, !0)}
  ${b($, !1)}
  if (outputBlock < ${s}u) {
    for (var row = 0u; row < ${l}u; row++) {
      let spatial = workgroupId.x * ${d}u + localId.y * ${l}u + row;
      let x = (spatial % phaseWidth) * 2u + phaseX;
      let y = (spatial / phaseWidth) * 2u + phaseY;
      if (x < params.outputWidth && y < params.outputHeight) {
        outputData[(y * params.outputWidth + x) * ${s}u + outputBlock] = ${Be(Le("acc[row]", t), e)};
      }
    }
  }
}
`;
}
function kf(n, e, t, r, i, s) {
  const a = J(n),
    o = J(e),
    u = r[0] + r[1],
    c = (d, p) => {
      const f = d === i;
      return `
      {
        let sourceX = ${f ? "u32(inputX) / 2u" : "u32(inputX)"};
        let sourceY = ${f ? "u32(inputY) / 2u" : "u32(inputY)"};
        let sourcePixelBase = (sourceY * params.source${d}Width + sourceX) * ${r[d]}u;
        for (var sourceBlock = 0u; sourceBlock < ${r[d]}u; sourceBlock++) {
          let inputBlock = ${p}u + sourceBlock;
          ${Kr(`input${d}[sourcePixelBase + sourceBlock]`, `((((gid.z * 3u + ky) * 3u + kx) * ${u}u + inputBlock) * 4u)`, n)}
        }
      }
`;
    },
    l = Be(Le("acc", t), e);
  return `${Ve(n)}
struct Params {
  outputWidth: u32,
  outputHeight: u32,
  outputBlocks: u32,
  inputBlocks: u32,
  source0Width: u32,
  source0Height: u32,
  source1Width: u32,
  source1Height: u32,
}
@group(0) @binding(0) var<storage, read> input0: array<${a}>;
@group(0) @binding(1) var<storage, read> input1: array<${a}>;
@group(0) @binding(2) var<storage, read> weights: array<${a}>;
@group(0) @binding(3) var<storage, read> bias: array<vec4<f32>>;
@group(0) @binding(4) var<storage, read_write> outputData: array<${o}>;
@group(0) @binding(5) var<uniform> params: Params;

@compute @workgroup_size(${de}, ${de}, 1)
fn main(@builtin(global_invocation_id) gid: vec3<u32>) {
  if (gid.x >= params.outputWidth || gid.y >= params.outputHeight || gid.z >= ${s}u) {
    return;
  }
  var acc = bias[gid.z];
  for (var ky = 0u; ky < 3u; ky++) {
    let inputY = i32(gid.y) + i32(ky) - 1;
    if (inputY < 0 || inputY >= i32(params.outputHeight)) { continue; }
    for (var kx = 0u; kx < 3u; kx++) {
      let inputX = i32(gid.x) + i32(kx) - 1;
      if (inputX < 0 || inputX >= i32(params.outputWidth)) { continue; }
      ${c(0, 0)}
      ${c(1, r[0])}
    }
  }
  let outputIndex = (gid.y * params.outputWidth + gid.x) * ${s}u + gid.z;
  outputData[outputIndex] = ${l};
}
`;
}
function Bf(n, e, t, r, i, s) {
  const a = J(n),
    o = J(e),
    u = r[0] + r[1],
    c = Ne * Ne * u,
    l = ae * ae,
    d = Be(Le("acc", t), e),
    p = (f, h) => `
      let sourceBlock = ${h};
      let sourceIndex =
        (${f === i ? "u32(inputY) / 2u" : "u32(inputY)"} * params.source${f}Width + ${f === i ? "u32(inputX) / 2u" : "u32(inputX)"}) *
        ${r[f]}u + sourceBlock;
      value = input${f}[sourceIndex];`;
  return `${Ve(n)}
struct Params {
  outputWidth: u32,
  outputHeight: u32,
  outputBlocks: u32,
  inputBlocks: u32,
  source0Width: u32,
  source0Height: u32,
  source1Width: u32,
  source1Height: u32,
}
@group(0) @binding(0) var<storage, read> input0: array<${a}>;
@group(0) @binding(1) var<storage, read> input1: array<${a}>;
@group(0) @binding(2) var<storage, read> weights: array<${a}>;
@group(0) @binding(3) var<storage, read> bias: array<vec4<f32>>;
@group(0) @binding(4) var<storage, read_write> outputData: array<${o}>;
@group(0) @binding(5) var<uniform> params: Params;

var<workgroup> inputPatch: array<${a}, ${c}>;

@compute @workgroup_size(${ae}, ${ae}, 1)
fn main(
  @builtin(local_invocation_id) localId: vec3<u32>,
  @builtin(workgroup_id) workgroupId: vec3<u32>
) {
  let localLinear =
    localId.y * ${ae}u + localId.x;
  for (
    var loadIndex = localLinear;
    loadIndex < ${c}u;
    loadIndex += ${l}u
  ) {
    let patchPixel = loadIndex / ${u}u;
    let inputBlock = loadIndex % ${u}u;
    let patchX = patchPixel % ${Ne}u;
    let patchY = patchPixel / ${Ne}u;
    let inputX =
      i32(workgroupId.x * ${ae}u + patchX) - 1;
    let inputY =
      i32(workgroupId.y * ${ae}u + patchY) - 1;
    var value = ${a}(0.0);
    if (
      inputX >= 0 && inputX < i32(params.outputWidth) &&
      inputY >= 0 && inputY < i32(params.outputHeight)
    ) {
      if (inputBlock < ${r[0]}u) {
        ${p(0, "inputBlock")}
      } else {
        ${p(1, `inputBlock - ${r[0]}u`)}
      }
    }
    inputPatch[loadIndex] = value;
  }
  workgroupBarrier();

  let outputX =
    workgroupId.x * ${ae}u + localId.x;
  let outputY =
    workgroupId.y * ${ae}u + localId.y;
  let outputBlock = workgroupId.z;
  if (
    outputX >= params.outputWidth || outputY >= params.outputHeight ||
    outputBlock >= ${s}u
  ) {
    return;
  }

  var acc = bias[outputBlock];
  for (var ky = 0u; ky < 3u; ky++) {
    for (var kx = 0u; kx < 3u; kx++) {
      let patchBase =
        ((localId.y + ky) * ${Ne}u + localId.x + kx) *
        ${u}u;
      for (var inputBlock = 0u; inputBlock < ${u}u; inputBlock++) {
        ${Kr("inputPatch[patchBase + inputBlock]", `((((outputBlock * 3u + ky) * 3u + kx) * ${u}u + inputBlock) * 4u)`, n)}
      }
    }
  }
  let outputIndex =
    (outputY * params.outputWidth + outputX) * ${s}u + outputBlock;
  outputData[outputIndex] = ${d};
}
`;
}
function Tl(n, e) {
  const t = J(n),
    r = Array.from(
      { length: e },
      (o, u) =>
        `@group(0) @binding(${u}) var<storage, read> input${u}: array<vec4<f32>>;`,
    ).join(`
`),
    i = Array.from({ length: e }, (o, u) => {
      const c = u * 3;
      return `if (channel < ${c + 3}u) { return input${u}[pixel][channel - ${c}u]; }`;
    }).join(`
  `),
    s = e,
    a = e + 1;
  return `${Ve(n)}
struct Params {
  width: u32,
  height: u32,
  outputBlocks: u32,
  inputChannels: u32,
}
${r}
@group(0) @binding(${s}) var<storage, read_write> outputData: array<${t}>;
@group(0) @binding(${a}) var<uniform> params: Params;

fn readChannel(pixel: u32, channel: u32) -> f32 {
  ${i}
  return 0.0;
}

@compute @workgroup_size(${de}, ${de}, 1)
fn main(@builtin(global_invocation_id) gid: vec3<u32>) {
  if (gid.x >= params.width || gid.y >= params.height || gid.z >= params.outputBlocks) {
    return;
  }
  let pixel = gid.y * params.width + gid.x;
  let firstChannel = gid.z * 4u;
  let value = vec4<f32>(
    readChannel(pixel, firstChannel),
    readChannel(pixel, firstChannel + 1u),
    readChannel(pixel, firstChannel + 2u),
    readChannel(pixel, firstChannel + 3u)
  );
  outputData[pixel * params.outputBlocks + gid.z] = ${Be("value", n)};
}
`;
}
const Mf = "chromium-experimental-subgroup-matrix",
  Df = "wgpu-cooperative-matrix",
  or = 32,
  ur = 8,
  Gt = 4,
  Pf = 1024;
function Rf(n, e = "f32") {
  var o;
  const t = n.features.has(Mf) ? "tint" : n.features.has(Df) ? "naga" : void 0;
  if (!t || !n.features.has("subgroups")) return;
  const r = n.adapterInfo,
    i = (r == null ? void 0 : r.subgroupMaxSize) ?? 0;
  if (!r || !i || r.subgroupMinSize !== i) return;
  const s =
      e === "f16"
        ? [
            ["f16", "f16"],
            ["f16", "f32"],
            ["f32", "f32"],
          ]
        : [
            ["f16", "f32"],
            ["f32", "f32"],
            ["f16", "f16"],
          ],
    a = n.features.has("shader-f16");
  for (const [u, c] of s)
    if (!(!a && (u === "f16" || c === "f16"))) {
      for (const l of [8, 16])
        if (
          (o = r.subgroupMatrixConfigs) == null
            ? void 0
            : o.find(
                (p) =>
                  p.componentType === u &&
                  p.resultComponentType === c &&
                  p.M === l &&
                  p.N === l &&
                  p.K === l,
              )
        )
          return {
            componentType: u,
            resultType: c,
            size: l,
            subgroupSize: i,
            dialect: t,
          };
    }
}
function Af(n, e) {
  return e.outputFragments ?? 2;
}
function Nf(n, e, t, r) {
  const i = n.componentType === "f16" ? 2 : 4,
    s = n.resultType === "f16" ? 2 : 4,
    a = n.size,
    o = (ur + 2) * (or + 2) * a,
    u = t ? 16 : 9;
  return i * (r ? 2 : 1) * (o + u * a * a * e) + s * Gt * or * a;
}
function Sl(n) {
  const e = n.size,
    t = n.dialect === "naga",
    r = (s, a, o) =>
      t
        ? `coop_mat${e}x${e}<${s}, ${o}>`
        : `subgroup_matrix_${a}<${s}, ${e}, ${e}>`,
    i = r(n.resultType, "result", "C");
  return {
    left: r(n.componentType, "left", "A"),
    right: r(n.componentType, "right", "B"),
    result: i,
    load: (s, a, o, u) =>
      t
        ? `coopLoadT<${s}>(&${a}[${o}], ${u})`
        : `subgroupMatrixLoad<${s}, row_major>(&${a}, ${o}, ${u})`,
    store: (s, a, o, u) =>
      t
        ? `coopStoreT(${o}, &${s}[${a}], ${u});`
        : `subgroupMatrixStore<row_major>(&${s}, ${a}, ${o}, ${u});`,
    multiplyAdd: t ? "coopMultiplyAdd" : "subgroupMatrixMultiplyAccumulate",
    declare: (s) => (t ? `var ${s}: ${i};` : `var ${s} = ${i}();`),
    extensions: t
      ? "enable wgpu_cooperative_matrix;"
      : `enable subgroups;
enable chromium_experimental_subgroup_matrix;
diagnostic(off, chromium_experimental.subgroup_matrix_uniformity);`,
  };
}
function Ea(n, e, t, r, i, s, a) {
  const o = (h, m, x) => `{
        let staged = vec4<${s}>(${m});
        let base = ${x} + i * 4u;
        ${h.array}[base] = staged.x;
        ${h.array}[base + 1u] = staged.y;
        ${h.array}[base + 2u] = staged.z;
        ${h.array}[base + 3u] = staged.w;
      }`,
    u = (h) =>
      e
        .map(
          (m) => `
    for (var batch = 0u; batch < ${Math.ceil(m.vectors / r)}u; batch++) {
      let i = localIndex + batch * ${r}u;
      if (i < ${m.vectors}u) {
        var value = ${i}(0.0);
        ${m.read}
        ${o(m, "value", h(m))}
      }
    }`,
        )
        .join(""),
    c = (h) =>
      e.map(
        (m) => `let ${m.array}Base = ${h} * ${(m.stride ?? m.vectors) * 4}u;`,
      ).join(`
    `);
  if (!a || n < 2)
    return `
  for (var chunk = 0u; chunk < ${n}u; chunk++) {
    let stageChunk = chunk;
    ${c("0u")}
    ${u((h) => `${h.array}Base`)}
    workgroupBarrier();
    ${t}
    workgroupBarrier();
  }`;
  const l = e.map((h) => Math.ceil(h.vectors / r)),
    d = e
      .map((h, m) =>
        Array.from(
          { length: l[m] },
          (x, g) => `
      {
        let i = localIndex + ${g * r}u;
        var value = ${i}(0.0);
        if (i < ${h.vectors}u) {
          ${h.read}
        }
        prefetch${m}_${g} = value;
      }`,
        ).join(""),
      )
      .join(""),
    p = e.map((h, m) =>
      Array.from(
        { length: l[m] },
        (x, g) => `var prefetch${m}_${g} = ${i}(0.0);`,
      ).join(`
    `),
    ).join(`
    `),
    f = e
      .map((h, m) =>
        Array.from(
          { length: l[m] },
          (x, g) => `
      {
        let i = localIndex + ${g * r}u;
        if (i < ${h.vectors}u) ${o(h, `prefetch${m}_${g}`, `next * ${(h.stride ?? h.vectors) * 4}u`)}
      }`,
        ).join(""),
      )
      .join("");
  return `
  {
    let stageChunk = 0u;
    ${u(() => "0u")}
  }
  workgroupBarrier();
  for (var chunk = 0u; chunk < ${n}u; chunk++) {
    let buffer = chunk & 1u;
    let next = 1u - buffer;
    ${c("buffer")}
    ${p}
    if (chunk + 1u < ${n}u) {
      let stageChunk = chunk + 1u;
      ${d}
    }
    ${t}
    if (chunk + 1u < ${n}u) {
      ${f}
    }
    workgroupBarrier();
  }`;
}
function Il(n, e) {
  return n.dialect === "naga"
    ? Array.from({ length: 9 }, (t, r) => `{ let tap = ${r}u; ${e} }`).join(`
`)
    : `for (var tap = 0u; tap < 9u; tap++) { ${e} }`;
}
function Ff(n, e, t, r, i, s, a, o, u, c = !1) {
  const l = s.size,
    d = s.componentType,
    p = s.resultType,
    f = or,
    h = f + 2,
    m = ur + 2,
    x = o ? 2 : 1,
    g = l / 4,
    v = Math.ceil(r / g),
    y = a * l,
    $ = f / l,
    b = Gt * s.subgroupSize,
    S = J(n),
    T = J(e),
    {
      left: k,
      right: C,
      load: M,
      store: D,
      multiplyAdd: N,
      declare: W,
      extensions: ne,
    } = Sl(s),
    pe = [];
  for (let E = 0; E < 2; E++)
    for (let U = 0; U < $; U++)
      for (let L = 0; L < a; L++) pe.push(`acc${E}_${U}_${L}`);
  const Me = pe.map(W).join(`
  `),
    se = Array.from(
      { length: a },
      (E, U) =>
        `let b${U} = ${M(C, "weightTile", `weightTileBase + tap * ${l * y}u + ${U * l}u`, `${y}u`)};`,
    ).join(`
      `),
    le = [];
  for (let E = 0; E < 2; E++)
    for (let U = 0; U < $; U++)
      le.push(`{
        let a = ${M(k, "inputTile", `inputTileBase + ((rowBase + ${E}u + ky) * ${h}u + ${U * l}u + kx) * ${l}u`, `${l}u`)};
        ${Array.from(
          { length: a },
          (L, X) => `acc${E}_${U}_${X} = ${N}(a, b${X}, acc${E}_${U}_${X});`,
        ).join(`
        `)}
      }`);
  const Ge = `let ky = tap / 3u;
      let kx = tap % 3u;
      ${se}
      ${le.join(`
      `)}`,
    R = Il(s, Ge),
    H = [];
  if (c)
    for (let E = 0; E < a; E++)
      H.push(`{
    var pooled = vec4<f32>(-3.402823e38);
    let pixel = lane / ${g}u;
    let outputBlock = blockBase + ${E * g}u + lane % ${g}u;
    ${Array.from(
      { length: 2 },
      (U, L) => `
    ${Array.from({ length: $ }, (X, je) =>
      D(
        "resultTile",
        `resultBase + ${je * l * l}u`,
        `acc${L}_${je}_${E}`,
        `${l}u`,
      ),
    ).join(`
    `)}
    workgroupBarrier();
    {
      let base = resultBase + pixel * ${l * 2}u + (lane % ${g}u) * 4u;
      let first = vec4<f32>(resultTile[base], resultTile[base + 1u], resultTile[base + 2u], resultTile[base + 3u]);
      let second = vec4<f32>(resultTile[base + ${l}u], resultTile[base + ${l + 1}u], resultTile[base + ${l + 2}u], resultTile[base + ${l + 3}u]);
      if (tileY + rowBase + ${L}u < params.inputHeight) {
        pooled = max(pooled, first);
        if (tileX + pixel * 2u + 1u < params.inputWidth) { pooled = max(pooled, second); }
      }
    }
    workgroupBarrier();`,
    ).join(`
    `)}
    let outputX = tileX / 2u + pixel;
    let outputY = (tileY + rowBase) / 2u;
    if (outputX < params.outputWidth && outputY < params.outputHeight && outputBlock < ${i}u) {
      let acc = pooled + bias[outputBlock];
      outputData[(outputY * params.outputWidth + outputX) * ${i}u + outputBlock] = ${Be(Le("acc", t), e)};
    }
  }`);
  else
    for (let E = 0; E < 2; E++)
      for (let U = 0; U < a; U++)
        H.push(`{
    ${Array.from({ length: $ }, (L, X) =>
      D(
        "resultTile",
        `resultBase + ${X * l * l}u`,
        `acc${E}_${X}_${U}`,
        `${l}u`,
      ),
    ).join(`
    `)}
    workgroupBarrier();
    let outputY = tileY + rowBase + ${E}u;
    for (var e = lane; e < ${f * g}u; e += ${s.subgroupSize}u) {
      let pixel = e / ${g}u;
      let outputX = tileX + pixel;
      let outputBlock = blockBase + ${U * g}u + e % ${g}u;
      if (outputX < params.outputWidth && outputY < params.outputHeight && outputBlock < ${i}u) {
        let base = resultBase + pixel * ${l}u + (e % ${g}u) * 4u;
        let acc = vec4<f32>(f32(resultTile[base]), f32(resultTile[base + 1u]),
          f32(resultTile[base + 2u]), f32(resultTile[base + 3u])) + bias[outputBlock];
        outputData[(outputY * params.outputWidth + outputX) * ${i}u + outputBlock] = ${Be(Le("acc", t), e)};
      }
    }
    workgroupBarrier();
  }`);
  const te = u
      ? (() => {
          const [E, U] = u.sourceBlocks,
            L = (X) =>
              X === u.upsampledSource
                ? `min(u32(inputY) / 2u, params.source${X}Height - 1u) * params.source${X}Width + min(u32(inputX) / 2u, params.source${X}Width - 1u)`
                : `u32(inputY) * params.source${X}Width + u32(inputX)`;
          return `if (block < ${E}u) {
          value = input0[(${L(0)}) * ${E}u + block];
        } else {
          value = input1[(${L(1)}) * ${U}u + block - ${E}u];
        }`;
        })()
      : `value = inputData[(u32(inputY) * params.inputWidth + u32(inputX)) * ${r}u + block];`,
    qe = u
      ? `struct Params {
  outputWidth: u32,
  outputHeight: u32,
  outputBlocks: u32,
  inputBlocks: u32,
  source0Width: u32,
  source0Height: u32,
  source1Width: u32,
  source1Height: u32,
}
@group(0) @binding(0) var<storage, read> input0: array<${S}>;
@group(0) @binding(1) var<storage, read> input1: array<${S}>;
@group(0) @binding(2) var<storage, read> weights: array<${S}>;
@group(0) @binding(3) var<storage, read> bias: array<vec4<f32>>;
@group(0) @binding(4) var<storage, read_write> outputData: array<${T}>;
@group(0) @binding(5) var<uniform> params: Params;`
      : `struct Params {
  inputWidth: u32,
  inputHeight: u32,
  outputWidth: u32,
  outputHeight: u32,
  inputBlocks: u32,
  outputBlocks: u32,
}
@group(0) @binding(0) var<storage, read> inputData: array<${S}>;
@group(0) @binding(1) var<storage, read> weights: array<${S}>;
@group(0) @binding(2) var<storage, read> bias: array<vec4<f32>>;
@group(0) @binding(3) var<storage, read_write> outputData: array<${T}>;
@group(0) @binding(4) var<uniform> params: Params;`,
    vt = u ? "params.outputWidth" : "params.inputWidth",
    yt = u ? "params.outputHeight" : "params.inputHeight";
  return `${
    n === "fp16" || e === "fp16" || d === "f16" || p === "f16"
      ? `enable f16;
`
      : ""
  }${ne}
${qe}

var<workgroup> inputTile: array<${d}, ${x * m * h * l}>;
var<workgroup> weightTile: array<${d}, ${x * 9 * l * y}>;
var<workgroup> resultTile: array<${p}, ${Gt * f * l}>;

@compute @workgroup_size(${b})
fn main(
  @builtin(local_invocation_index) localIndex: u32,
  @builtin(workgroup_id) workgroupId: vec3<u32>,
  @builtin(subgroup_id) subgroup: u32,
  @builtin(subgroup_invocation_id) lane: u32
) {
  let tileX = workgroupId.x * ${f}u;
  let tileY = workgroupId.y * ${ur}u;
  let blockBase = workgroupId.z * ${y / 4}u;
  let rowBase = subgroup * 2u;
  let resultBase = subgroup * ${f * l}u;
  ${Me}

  ${Ea(
    v,
    [
      {
        array: "inputTile",
        vectors: m * h * g,
        read: `let pixel = i / ${g}u;
      let block = stageChunk * ${g}u + i % ${g}u;
      let inputX = i32(tileX + pixel % ${h}u) - 1;
      let inputY = i32(tileY + pixel / ${h}u) - 1;
      if (block < ${r}u && inputX >= 0 && inputY >= 0 &&
          inputX < i32(${vt}) && inputY < i32(${yt})) {
        ${te}
      }`,
      },
      {
        array: "weightTile",
        vectors: (9 * l * y) / 4,
        read: `let quad = i % ${y / 4}u;
      let row = i / ${y / 4}u;
      let tap = row / ${l}u;
      let inputChannel = stageChunk * ${l}u + row % ${l}u;
      let outputBlock = blockBase + quad;
      if (inputChannel < ${r * 4}u && outputBlock < ${i}u) {
        value = weights[((tap * ${r}u + inputChannel / 4u) * ${i}u + outputBlock) * 4u + inputChannel % 4u];
      }`,
      },
    ],
    R,
    b,
    S,
    d,
    o,
  )}

  ${H.join(`
  `)}
}
`;
}
const gi = [
    [-1, 0],
    [0, 1],
  ],
  to = [
    [[0], [1, 2]],
    [[0, 1], [2]],
  ],
  Fr = 16;
function Ef(n, e, t, r, i, s) {
  const a = q(t.outputChannels),
    o = i[s],
    u = i[1 - s],
    c = s === 0 ? 0 : i[0] * 4,
    l = s === 0 ? i[0] * 4 : 0,
    d = Fr * o * a * 16,
    p = new Float32Array(d + 9 * u * a * 16),
    f = Pi(t.weight),
    h = (v, y, $, b) =>
      v < t.outputChannels && y < t.inputChannels
        ? f[((v * t.inputChannels + y) * 3 + $) * 3 + b]
        : 0;
  for (let v = 0; v < a * 4; v++) {
    const y = v >> 2,
      $ = v & 3;
    for (let b = 0; b < o * 4; b++)
      for (let S = 0; S < 4; S++)
        for (let T = 0; T < 4; T++) {
          let k = 0;
          for (const M of to[S >> 1][T >> 1])
            for (const D of to[S & 1][T & 1]) k += h(v, c + b, M, D);
          const C = ((S * 4 + T) * o + (b >> 2)) * a + y;
          p[C * 16 + (b & 3) * 4 + $] = k;
        }
    for (let b = 0; b < u * 4; b++)
      for (let S = 0; S < 9; S++) {
        const T = (S * u + (b >> 2)) * a + y;
        p[d + T * 16 + (b & 3) * 4 + $] = h(v, l + b, (S / 3) | 0, S % 3);
      }
  }
  let m;
  if (r === "fp16") {
    const v = new Uint16Array(p.length);
    for (let y = 0; y < p.length; y++) v[y] = wl(p[y]);
    m = new Uint8Array(v.buffer);
  } else m = new Uint8Array(p.buffer);
  const x = new Float32Array(a * 4);
  x.set(Pi(t.bias));
  const g = Hr(n, `oidn/${e}/weights/${r}/subpixel`, m, ye.STORAGE);
  try {
    return {
      weights: g,
      weightLayout: "k-major",
      bias: Hr(n, `oidn/${e}/bias`, new Uint8Array(x.buffer), ye.STORAGE),
    };
  } catch (v) {
    throw (g.destroy(), v);
  }
}
function Lf(n, e, t, r, i, s, a, o, u) {
  const c = i.size,
    l = u ? 2 : 1,
    d = i.componentType,
    p = i.resultType,
    f = or,
    h = ur,
    m = f + 2,
    x = h + 2,
    g = f / 2 + 2,
    v = h / 2 + 2,
    y = c / 4,
    $ = a[o],
    b = a[1 - o],
    S = Math.ceil($ / y),
    T = Math.ceil(b / y),
    k = s * c,
    C = h / 2,
    M = f / 2 / c,
    D = Gt * i.subgroupSize,
    N = J(n),
    W = J(e),
    {
      left: ne,
      right: pe,
      load: Me,
      store: se,
      multiplyAdd: le,
      declare: Ge,
      extensions: R,
    } = Sl(i),
    H = (j, Y, ue) => `acc${j}_${Y}_${ue}`,
    te = [];
  for (let j = 0; j < C; j++)
    for (let Y = 0; Y < M; Y++)
      for (let ue = 0; ue < s; ue++) te.push(Ge(H(j, Y, ue)));
  const qe = (j, Y) => {
      const ue = [];
      for (let Xe = 0; Xe < C; Xe++)
        for (let gr = 0; gr < M; gr++)
          ue.push(`{
        let a = ${Me(ne, "inputTile", `inputTileBase + ${j(Xe, gr)}`, Y)};
        ${Array.from(
          { length: s },
          (rg, na) => `${H(Xe, gr, na)} = ${le}(a, b${na}, ${H(Xe, gr, na)});`,
        ).join(`
        `)}
      }`);
      return ue.join(`
      `);
    },
    vt = (j) =>
      Array.from(
        { length: s },
        (Y, ue) =>
          `let b${ue} = ${Me(pe, "weightTile", `weightTileBase + ${j} * ${c * k}u + ${ue * c}u`, `${k}u`)};`,
      ).join(`
      `),
    yt = (j, Y, ue) => `(${ue} * params.source${j}Width + ${Y}) * ${a[j]}u`,
    ut = Math.max(x * m, v * g) * y,
    E = (Fr * c * k) / 4,
    U = (j, Y, ue) => ({
      array: "weightTile",
      vectors: (j * c * k) / 4,
      stride: E,
      read: `let quad = i % ${k / 4}u;
      let row = i / ${k / 4}u;
      let matrix = row / ${c}u;
      let inputChannel = stageChunk * ${c}u + row % ${c}u;
      let outputBlock = blockBase + quad;
      if (inputChannel < ${Y * 4}u && outputBlock < ${r}u) {
        value = weights[${ue}u + ((matrix * ${Y}u + inputChannel / 4u) * ${r}u + outputBlock) * 4u + inputChannel % 4u];
      }`,
    }),
    L = (j, Y, ue) => ({
      array: "inputTile",
      vectors: j * Y * y,
      stride: ut,
      read: `let pixel = i / ${y}u;
      let block = stageChunk * ${y}u + i % ${y}u;
      ${ue}`,
    }),
    X = `let inputX = i32(tileX / 2u + pixel % ${g}u) - 1;
      let inputY = i32(tileY / 2u + pixel / ${g}u) - 1;
      if (block < ${$}u && inputX >= 0 && inputY >= 0 &&
          inputX < i32(params.source${o}Width) && inputY < i32(params.source${o}Height)) {
        value = input${o}[${yt(o, "u32(inputX)", "u32(inputY)")} + block];
      }`,
    je = 1 - o,
    Se = `let inputX = i32(tileX + pixel % ${m}u) - 1;
      let inputY = i32(tileY + pixel / ${m}u) - 1;
      if (block < ${b}u && inputX >= 0 && inputY >= 0 &&
          inputX < i32(params.outputWidth) && inputY < i32(params.outputHeight)) {
        value = input${je}[${yt(je, "u32(inputX)", "u32(inputY)")} + block];
      }`,
    De = [];
  for (let j = 0; j < 2; j++)
    for (let Y = 0; Y < 2; Y++)
      De.push(`{
      let matrix = phase * 4u + ${j * 2 + Y}u;
      let offsetY = select(${gi[0][j] + 1}u, ${gi[1][j] + 1}u, phaseY == 1u);
      let offsetX = select(${gi[0][Y] + 1}u, ${gi[1][Y] + 1}u, phaseX == 1u);
      ${vt("matrix")}
      ${qe((ue, Xe) => `((${ue}u + offsetY) * ${g}u + ${Xe * c}u + offsetX) * ${c}u`, `${c}u`)}
    }`);
  const mr = `let ky = tap / 3u;
      let kx = tap % 3u;
      ${vt("tap")}
      ${qe((j, Y) => `((phaseY + ${j * 2}u + ky) * ${m}u + phaseX + kx + ${Y * c * 2}u) * ${c}u`, `${c * 2}u`)}`,
    Zl = Il(i, mr),
    As = [];
  for (let j = 0; j < C; j++)
    for (let Y = 0; Y < s; Y++)
      As.push(`{
    ${Array.from({ length: M }, (ue, Xe) =>
      se("resultTile", `resultBase + ${Xe * c * c}u`, H(j, Xe, Y), `${c}u`),
    ).join(`
    `)}
    workgroupBarrier();
    let outputY = tileY + phaseY + ${j * 2}u;
    for (var e = lane; e < ${(f / 2) * y}u; e += ${i.subgroupSize}u) {
      let pixel = e / ${y}u;
      let outputX = tileX + phaseX + pixel * 2u;
      let outputBlock = blockBase + ${Y * y}u + e % ${y}u;
      if (outputX < params.outputWidth && outputY < params.outputHeight && outputBlock < ${r}u) {
        let base = resultBase + pixel * ${c}u + (e % ${y}u) * 4u;
        let acc = vec4<f32>(f32(resultTile[base]), f32(resultTile[base + 1u]),
          f32(resultTile[base + 2u]), f32(resultTile[base + 3u])) + bias[outputBlock];
        outputData[(outputY * params.outputWidth + outputX) * ${r}u + outputBlock] = ${Be(Le("acc", t), e)};
      }
    }
    workgroupBarrier();
  }`);
  return `${
    n === "fp16" || e === "fp16" || d === "f16" || p === "f16"
      ? `enable f16;
`
      : ""
  }${R}
struct Params {
  outputWidth: u32,
  outputHeight: u32,
  outputBlocks: u32,
  inputBlocks: u32,
  source0Width: u32,
  source0Height: u32,
  source1Width: u32,
  source1Height: u32,
}
@group(0) @binding(0) var<storage, read> input0: array<${N}>;
@group(0) @binding(1) var<storage, read> input1: array<${N}>;
@group(0) @binding(2) var<storage, read> weights: array<${N}>;
@group(0) @binding(3) var<storage, read> bias: array<vec4<f32>>;
@group(0) @binding(4) var<storage, read_write> outputData: array<${W}>;
@group(0) @binding(5) var<uniform> params: Params;

var<workgroup> inputTile: array<${d}, ${l * ut * 4}>;
var<workgroup> weightTile: array<${d}, ${l * E * 4}>;
var<workgroup> resultTile: array<${p}, ${Gt * (f / 2) * c}>;

@compute @workgroup_size(${D})
fn main(
  @builtin(local_invocation_index) localIndex: u32,
  @builtin(workgroup_id) workgroupId: vec3<u32>,
  @builtin(subgroup_id) subgroup: u32,
  @builtin(subgroup_invocation_id) lane: u32
) {
  let tileX = workgroupId.x * ${f}u;
  let tileY = workgroupId.y * ${h}u;
  let blockBase = workgroupId.z * ${k / 4}u;
  let phase = subgroup;
  let phaseY = subgroup >> 1u;
  let phaseX = subgroup & 1u;
  let resultBase = subgroup * ${(f / 2) * c}u;
  ${te.join(`
  `)}

  ${Ea(
    S,
    [L(v, g, X), U(Fr, $, 0)],
    De.join(`
    `),
    D,
    N,
    d,
    u,
  )}

  ${Ea(T, [L(x, m, Se), U(9, b, Fr * $ * r * 4)], Zl, D, N, d, u)}

  ${As.join(`
  `)}
}
`;
}
function zf(n) {
  return n.op === "concat"
    ? n.inputs
    : n.op === "fusedUpsampleConcatConv2d"
      ? n.inputs.map((e) => e.value)
      : [n.input];
}
function Of(n, e = "auto") {
  const t = n.features.has("shader-f16");
  if (e === "fp16" && !t)
    throw new Error(
      "OIDN FP16 was requested but the OIDNGPUDevice does not have shader-f16 enabled",
    );
  return e === "auto" ? (t ? "fp16" : "fp32") : e;
}
class Wf {
  constructor(e, t, r = {}) {
    w(this, "_device");
    w(this, "usedKernels", new Set());
    w(this, "precision");
    w(this, "kernelSetting");
    w(this, "gemm");
    w(this, "maxSpatialInputBlocks");
    w(this, "subgroupsAvailable");
    w(this, "subgroupMatrix");
    w(this, "subgroupMatrixOutputFragments");
    w(this, "subgroupMatrixSubPixel");
    w(this, "subgroupMatrixDoubleBuffer");
    w(this, "_subgroupMatrixFixedFragments");
    w(this, "_model");
    w(this, "_gemmByOutputBlocks", new Map());
    w(this, "_packedConvs", new Map());
    w(this, "_pipelineCache");
    w(this, "_executionCache", new Map());
    w(this, "_retiredExecutions", new Set());
    w(this, "_clock", 0);
    w(this, "_shapeCacheSize");
    w(this, "_profileNextExecution", !1);
    w(this, "_profileOperations", 0);
    w(this, "_resources", new vl());
    w(this, "_disposed", !1);
    var d, p, f, h, m, x, g, v, y, $, b, S, T, k;
    ((this._device = e),
      (this._pipelineCache = ff(e)),
      (this.precision = Of(e, r.precision ?? "auto")),
      (this.kernelSetting = r.kernel ?? "auto"));
    const i = ((d = r.gemm) == null ? void 0 : d.workgroupSize) ?? [8, 8];
    if (
      ((this.gemm = Object.freeze({
        tilePolicy:
          ((p = r.gemm) == null ? void 0 : p.tilePolicy) ??
          ((f = r.gemm) != null && f.workgroupSize
            ? "fixed"
            : "output-aligned"),
        decoderLoad:
          ((h = r.gemm) == null ? void 0 : h.decoderLoad) ?? "per-load",
        decoderSubPixel:
          ((m = r.gemm) == null ? void 0 : m.decoderSubPixel) ??
          this.precision === "fp16",
        unrollRows: ((x = r.gemm) == null ? void 0 : x.unrollRows) ?? !1,
        poolLayout:
          ((g = r.gemm) == null ? void 0 : g.poolLayout) ?? "channels",
        sharedLayout:
          ((v = r.gemm) == null ? void 0 : v.sharedLayout) ??
          (this.precision === "fp16" ? "padded-input" : "padded"),
        accumulationOrder:
          ((y = r.gemm) == null ? void 0 : y.accumulationOrder) ?? "k-major",
        finalLayer:
          (($ = r.gemm) == null ? void 0 : $.finalLayer) ?? "shared-auto",
        loadMode: ((b = r.gemm) == null ? void 0 : b.loadMode) ?? "native",
        addressMode:
          ((S = r.gemm) == null ? void 0 : S.addressMode) ?? "incremental",
        weightLayout:
          ((T = r.gemm) == null ? void 0 : T.weightLayout) ?? "k-major",
        rowsPerThread: ((k = r.gemm) == null ? void 0 : k.rowsPerThread) ?? 8,
        workgroupSize: Object.freeze([i[0], i[1]]),
      })),
      !["fixed", "output-aligned"].includes(this.gemm.tilePolicy))
    )
      throw new Error(`Unsupported GEMM tile policy: ${this.gemm.tilePolicy}`);
    if (!["per-load", "source-first"].includes(this.gemm.decoderLoad))
      throw new Error(
        `Unsupported GEMM decoder load: ${this.gemm.decoderLoad}`,
      );
    if (!["spatial", "channels"].includes(this.gemm.poolLayout))
      throw new Error(`Unsupported GEMM pool layout: ${this.gemm.poolLayout}`);
    if (
      !["linear", "padded", "padded-input", "padded-weights"].includes(
        this.gemm.sharedLayout,
      )
    )
      throw new Error(
        `Unsupported GEMM shared layout: ${this.gemm.sharedLayout}`,
      );
    if (!["k-major", "row-major"].includes(this.gemm.accumulationOrder))
      throw new Error(
        `Unsupported GEMM accumulation order: ${this.gemm.accumulationOrder}`,
      );
    if (
      ![
        "direct",
        "shared-input",
        "shared-input-weights",
        "shared-auto",
      ].includes(this.gemm.finalLayer)
    )
      throw new Error(`Unsupported GEMM final layer: ${this.gemm.finalLayer}`);
    if (
      !["native", "packed-weights", "packed-all"].includes(this.gemm.loadMode)
    )
      throw new Error(`Unsupported GEMM load mode: ${this.gemm.loadMode}`);
    if (
      !["analytic", "incremental", "base-offset"].includes(
        this.gemm.addressMode,
      )
    )
      throw new Error(
        `Unsupported GEMM address mode: ${this.gemm.addressMode}`,
      );
    if (!["output-major", "k-major"].includes(this.gemm.weightLayout))
      throw new Error(
        `Unsupported GEMM weight layout: ${this.gemm.weightLayout}`,
      );
    const s = Ee(this.gemm),
      a =
        (mt(this.gemm).input + mt(this.gemm).weights) *
        4 *
        (this.precision === "fp16" ? 2 : 4);
    if (
      ![2, 4, 8].includes(s.rowsPerThread) ||
      ![4, 8, 16].includes(s.workgroupX) ||
      ![4, 8].includes(s.workgroupY) ||
      i.length !== 2 ||
      s.workgroupX > e.limits.maxComputeWorkgroupSizeX ||
      s.workgroupY > e.limits.maxComputeWorkgroupSizeY ||
      s.workgroupX * s.workgroupY >
        e.limits.maxComputeInvocationsPerWorkgroup ||
      a > e.limits.maxComputeWorkgroupStorageSize
    )
      throw new Error(
        "Unsupported GEMM tile configuration for this OIDNGPUDevice",
      );
    this.subgroupsAvailable = e.features.has("subgroups");
    const o = r.subgroupMatrix ?? {},
      u =
        this.kernelSetting === "subgroup-matrix"
          ? Rf(e, o.accumulation)
          : void 0;
    ((this.subgroupMatrixOutputFragments = u ? Af(u, o) : 0),
      (this.subgroupMatrixSubPixel = o.subPixel ?? !0),
      (this._subgroupMatrixFixedFragments = o.outputFragments !== void 0));
    const c = (C) =>
      u !== void 0 &&
      Nf(
        u,
        this.subgroupMatrixOutputFragments,
        this.subgroupMatrixSubPixel,
        C,
      ) <= e.limits.maxComputeWorkgroupStorageSize;
    if (
      (u &&
        o.outputFragments === void 0 &&
        !c(!1) &&
        (this.subgroupMatrixOutputFragments = 1),
      (this.subgroupMatrixDoubleBuffer = (o.doubleBuffer ?? !1) && c(!0)),
      u &&
        Gt * u.subgroupSize <= e.limits.maxComputeInvocationsPerWorkgroup &&
        Gt * u.subgroupSize <= e.limits.maxComputeWorkgroupSizeX &&
        c(this.subgroupMatrixDoubleBuffer) &&
        (this.subgroupMatrix = u),
      (this.maxSpatialInputBlocks =
        this.precision === "fp16" &&
        e.limits.maxComputeInvocationsPerWorkgroup >= ae * ae &&
        e.limits.maxComputeWorkgroupSizeX >= ae &&
        e.limits.maxComputeWorkgroupSizeY >= ae
          ? Math.floor(
              e.limits.maxComputeWorkgroupStorageSize / (Ne * Ne * 4 * 2),
            )
          : 0),
      (this._shapeCacheSize = Math.max(1, r.shapeCacheSize ?? 2)),
      t.inputChannels % 3 !== 0 || t.inputChannels < 3 || t.inputChannels > 9)
    )
      throw new Error(
        `Native OIDN expects 3, 6, or 9 input channels, got ${t.inputChannels}`,
      );
    this._model = {
      spec: t.spec,
      inputChannels: t.inputChannels,
      outputChannels: t.outputChannels,
      channelsByValue: new Map(t.channelsByValue),
      convChannels: new Map(t.convChannels),
    };
    const l = new Map();
    for (const C of ws(this._model, { fuseConvPool: this._matrixPool() })
      .nodes) {
      if (C.op === "fusedUpsampleConcatConv2d") {
        const M = this._subPixelDecoder(C);
        M && l.set(C.conv.id, M);
      }
      if (
        C.op !== "conv2d" &&
        C.op !== "maxPool2d" &&
        C.op !== "fusedConvReluMaxPool2d" &&
        C.op !== "fusedUpsampleConcatConv2d"
      )
        throw new Error(
          `Native OIDN descriptor ${t.spec.id} leaves unsupported ${C.op} node ${C.id} after graph optimization`,
        );
    }
    try {
      for (const [C, M] of t.convTensors) {
        const D = this._selectConvKernel(
            q(M.inputChannels),
            C === t.spec.output,
          ),
          N =
            D === "implicit-gemm"
              ? this.gemm.weightLayout
              : D === "subgroup-matrix"
                ? "k-major"
                : "output-major",
          W = l.get(C),
          ne = W
            ? Ef(e, C, M, this.precision, W.sourceBlocks, W.upsampledSource)
            : xf(e, C, M, this.precision, N);
        (this._resources.track("gpu-buffer", ne.weights),
          this._resources.track("gpu-buffer", ne.bias),
          this._packedConvs.set(C, ne));
      }
    } catch (C) {
      for (const M of this._packedConvs.values())
        (this._releaseBuffer(M.weights), this._releaseBuffer(M.bias));
      throw (this._packedConvs.clear(), C);
    }
  }
  get weightBuffers() {
    return [...this._packedConvs.values()].flatMap((e) => [e.weights, e.bias]);
  }
  _pipeline(e, t) {
    let r = this._pipelineCache.get(e);
    return (
      r ||
        ((r = this._device.createComputePipeline({
          label: `oidn/${e}`,
          layout: "auto",
          compute: {
            module: this._device.createShaderModule({
              label: `oidn/${e}`,
              code: t,
            }),
            entryPoint: "main",
          },
        })),
        this._pipelineCache.set(e, r)),
      r
    );
  }
  _nodePipelineSpec(e, t, r = this.subgroupMatrixOutputFragments) {
    if (e.op === "conv2d") {
      const i = t ? "fp32" : this.precision,
        s = q(this._model.convChannels.get(e.id).inputChannels),
        a = q(this._model.convChannels.get(e.id).outputChannels),
        o = this._gemmForOutput(a),
        u = this._selectConvKernel(s, t),
        c =
          o.finalLayer === "shared-input-weights" ||
          (o.finalLayer === "shared-auto" &&
            Qn(this.precision, s, !0) <=
              this._device.limits.maxComputeWorkgroupStorageSize);
      return u !== "subgroup-matrix" &&
        t &&
        this._model.convChannels.get(e.id).outputChannels === 3 &&
        (this.kernelSetting === "auto" ||
          this.kernelSetting === "implicit-gemm" ||
          this.kernelSetting === "subgroup-matrix") &&
        o.finalLayer !== "direct" &&
        this._device.limits.maxComputeWorkgroupSizeX >= 8 &&
        this._device.limits.maxComputeWorkgroupSizeY >= 8 &&
        this._device.limits.maxComputeInvocationsPerWorkgroup >= 64 &&
        Qn(this.precision, s, c) <=
          this._device.limits.maxComputeWorkgroupStorageSize
        ? {
            key: `conv-final-rgb/${this.precision}/${e.activation}/in${s}/weights-${c ? "shared" : "storage"}`,
            kernel: "direct",
            code: pf(this.precision, e.activation, s, c),
          }
        : u === "subgroup-matrix"
          ? this._subgroupMatrixSpec(
              `conv/${e.activation}/in${s}/out${a}`,
              i,
              e.activation,
              s,
              a,
              r,
            )
          : {
              key:
                `conv-${u}/${this.precision}/${i}/${e.activation}/in${s}/out${a}` +
                (u === "implicit-gemm"
                  ? `/address-${o.addressMode}/weights-${o.weightLayout}-v1/tile-${o.workgroupSize.join("x")}-r${o.rowsPerThread}/loads-${o.loadMode}/shared-${o.sharedLayout}/acc-${o.accumulationOrder}/unroll-${Number(o.unrollRows)}`
                  : ""),
              kernel: u,
              code:
                u === "implicit-gemm"
                  ? $f(this.precision, i, e.activation, s, a, o)
                  : u === "spatial"
                    ? _f(this.precision, i, e.activation, s, a)
                    : u === "subgroup"
                      ? wf(this.precision, i, e.activation, s, a)
                      : bf(this.precision, i, e.activation, s, a),
            };
    }
    if (e.op === "maxPool2d") {
      const i = q(this._model.channelsByValue.get(e.id)),
        s = this._coalescedPool();
      return {
        key: `max-pool/${this.precision}/out${i}/${s ? "channels" : "spatial"}`,
        kernel: "direct",
        code: Sf(this.precision, i, s),
      };
    }
    if (e.op === "fusedConvReluMaxPool2d") {
      const i = q(this._model.convChannels.get(e.conv.id).inputChannels),
        s = q(this._model.convChannels.get(e.conv.id).outputChannels);
      return this._matrixPool()
        ? this._subgroupMatrixSpec(
            `conv-pool/${e.conv.activation}/in${i}/out${s}`,
            this.precision,
            e.conv.activation,
            i,
            s,
            r,
            void 0,
            !0,
          )
        : {
            key: `conv-pool/${this.precision}/${e.conv.activation}/in${i}/out${s}`,
            kernel: "direct",
            code: Tf(this.precision, e.conv.activation, i, s),
          };
    }
    if (e.op === "fusedUpsampleConcatConv2d") {
      if (e.inputs.length !== 2)
        throw new Error(`Native fused decoder ${e.id} requires two inputs`);
      const i = e.inputs.map((f) =>
          q(this._model.channelsByValue.get(f.value)),
        ),
        s = e.inputs.findIndex((f) => f.upsample);
      if (s !== 0 && s !== 1)
        throw new Error(`Native fused decoder ${e.id} has no upsample input`);
      const a = i[0] + i[1],
        o = t ? "fp32" : this.precision,
        u = this._selectConvKernel(a, t),
        c = u === "subgroup" ? "direct" : u,
        l = q(this._model.convChannels.get(e.conv.id).outputChannels);
      if (c === "subgroup-matrix" && this._subPixelDecoder(e)) {
        const f = this.subgroupMatrix;
        return {
          key: `subgroup-matrix-subpixel/${this.precision}/${o}/${f.dialect}/${f.componentType}-${f.resultType}-${f.size}-sg${f.subgroupSize}/n${r}${this.subgroupMatrixDoubleBuffer ? "-db" : ""}/${e.conv.activation}/${i.join("+")}/out${l}/up${s}`,
          kernel: "subgroup-matrix",
          code: Lf(
            this.precision,
            o,
            e.conv.activation,
            l,
            f,
            r,
            i,
            s,
            this.subgroupMatrixDoubleBuffer,
          ),
        };
      }
      if (c === "subgroup-matrix")
        return this._subgroupMatrixSpec(
          `decoder/${e.conv.activation}/${i.join("+")}/out${l}/up${s}`,
          o,
          e.conv.activation,
          a,
          l,
          r,
          { sourceBlocks: i, upsampledSource: s },
        );
      const d = this._gemmForOutput(l);
      return {
        key:
          `decoder-${c}${c === "implicit-gemm" && this._subPixelDecoder(e) ? "-subpixel" : ""}/${this.precision}/${o}/${e.conv.activation}/${i.join("+")}/out${l}/up${s}` +
          (c === "implicit-gemm"
            ? `/address-${d.addressMode}/weights-${d.weightLayout}-v1/tile-${d.workgroupSize.join("x")}-r${d.rowsPerThread}/loads-${d.loadMode}/shared-${d.sharedLayout}/acc-${d.accumulationOrder}/unroll-${Number(d.unrollRows)}/decoder-${d.decoderLoad}`
            : ""),
        kernel: c,
        code:
          c === "implicit-gemm"
            ? (this._subPixelDecoder(e) ? Cf : If)(
                this.precision,
                o,
                e.conv.activation,
                i,
                s,
                l,
                d,
              )
            : c === "spatial"
              ? Bf(this.precision, o, e.conv.activation, i, s, l)
              : kf(this.precision, o, e.conv.activation, i, s, l),
      };
    }
    throw new Error(
      `Native OIDN does not implement unfused ${e.op} node ${e.id}`,
    );
  }
  _subPixelDecoder(e) {
    if (e.id === this._model.spec.output || e.inputs.length !== 2) return;
    const t = this._selectConvKernel(
      q(this._model.convChannels.get(e.conv.id).inputChannels),
      !1,
    );
    if (
      !(t === "subgroup-matrix" && this.subgroupMatrixSubPixel) &&
      !(
        t === "implicit-gemm" &&
        this.gemm.decoderSubPixel &&
        this.gemm.weightLayout === "k-major"
      )
    )
      return;
    const r = e.inputs[0].upsample ? 0 : e.inputs[1].upsample ? 1 : -1;
    if (r !== -1)
      return {
        sourceBlocks: e.inputs.map((i) =>
          q(this._model.channelsByValue.get(i.value)),
        ),
        upsampledSource: r,
      };
  }
  _subgroupMatrixSpec(e, t, r, i, s, a, o, u = !1) {
    const c = this.subgroupMatrix;
    return {
      key: `subgroup-matrix/${this.precision}/${t}/${c.dialect}/${c.componentType}-${c.resultType}-${c.size}-sg${c.subgroupSize}/n${a}${this.subgroupMatrixDoubleBuffer ? "-db" : ""}/${e}`,
      kernel: "subgroup-matrix",
      code: Ff(
        this.precision,
        t,
        r,
        i,
        s,
        c,
        a,
        this.subgroupMatrixDoubleBuffer,
        o,
        u,
      ),
    };
  }
  _subgroupMatrixFragmentsFor(e) {
    const t = Math.min(
      this.subgroupMatrixOutputFragments,
      Math.ceil((q(e.channels) * 4) / this.subgroupMatrix.size),
    );
    return this._subgroupMatrixFixedFragments || t === 1
      ? t
      : Math.ceil(e.width / or) *
            Math.ceil(e.height / ur) *
            Math.ceil((q(e.channels) * 4) / (t * this.subgroupMatrix.size)) <
          Pf
        ? 1
        : t;
  }
  _gemmForOutput(e) {
    if (
      this.gemm.tilePolicy !== "output-aligned" ||
      this.gemm.workgroupSize[0] !== 8 ||
      e <= 0 ||
      e % 16 !== 0
    )
      return this.gemm;
    const t = this._gemmByOutputBlocks.get(e);
    if (t) return t;
    const r = Object.freeze({
        ...this.gemm,
        workgroupSize: Object.freeze([16, this.gemm.workgroupSize[1]]),
      }),
      i = Ee(r),
      s = mt(r),
      a = this._device.limits,
      u =
        i.workgroupX <= a.maxComputeWorkgroupSizeX &&
        i.workgroupY <= a.maxComputeWorkgroupSizeY &&
        i.workgroupX * i.workgroupY <= a.maxComputeInvocationsPerWorkgroup &&
        (s.input + s.weights) * 4 * (this.precision === "fp16" ? 2 : 4) <=
          a.maxComputeWorkgroupStorageSize
          ? r
          : this.gemm;
    return (this._gemmByOutputBlocks.set(e, u), u);
  }
  _matrixPool() {
    const e = this.subgroupMatrix;
    return (
      this._model.spec.family === "oidn-unet-large" &&
      this.precision === "fp16" &&
      (e == null ? void 0 : e.dialect) === "naga" &&
      e.size === 8 &&
      e.subgroupSize === 32 &&
      e.componentType === "f16" &&
      e.resultType === "f32"
    );
  }
  _coalescedPool() {
    return (
      this.gemm.poolLayout === "channels" &&
      (this.kernelSetting === "auto" ||
        this.kernelSetting === "implicit-gemm" ||
        this.kernelSetting === "subgroup-matrix")
    );
  }
  _selectConvKernel(e, t) {
    var i;
    const r = this.precision === "fp16" && e <= this.maxSpatialInputBlocks;
    return this.kernelSetting === "direct"
      ? "direct"
      : this.kernelSetting === "spatial"
        ? r
          ? "spatial"
          : "direct"
        : this.kernelSetting === "implicit-gemm"
          ? t
            ? "direct"
            : "implicit-gemm"
          : this.kernelSetting === "subgroup"
            ? this.subgroupsAvailable
              ? "subgroup"
              : "direct"
            : this.kernelSetting === "subgroup-matrix"
              ? t
                ? ((i = this.subgroupMatrix) == null ? void 0 : i.dialect) ===
                  "naga"
                  ? "subgroup-matrix"
                  : "direct"
                : this.subgroupMatrix
                  ? "subgroup-matrix"
                  : "implicit-gemm"
              : t
                ? "direct"
                : "implicit-gemm";
  }
  _nodePipeline(e, t) {
    const { key: r, code: i } = this._nodePipelineSpec(e, t);
    return this._pipeline(r, i);
  }
  _createExecution(e, t) {
    const r = this._matrixPool(),
      i = lf(this._model, e, t, { fuseConvPool: r }),
      s = new Map(),
      a = [],
      o = [],
      u = new Map();
    (i.nodes.forEach((d, p) => {
      for (const f of zf(d)) u.set(f, p);
    }),
      u.set(i.spec.output, i.nodes.length));
    const c = [],
      l = (d) => (c.push(d), this._resources.track("gpu-buffer", d));
    try {
      const d = (b, S, T, k) => {
        const C = mf(S, T),
          M = o.filter((N) => N.lastUse < k);
        let D = M.filter((N) => N.capacity >= C).sort(
          (N, W) => N.capacity - W.capacity,
        )[0];
        (!D && r && (D = M.sort((N, W) => W.capacity - N.capacity)[0]),
          D || ((D = { capacity: 0, lastUse: -2, values: [] }), o.push(D)),
          (D.capacity = Math.max(D.capacity, C)),
          (D.lastUse = u.get(b) ?? -1),
          D.values.push(b));
      };
      (d(i.spec.input, i.inputShape, this.precision === "fp16" ? 2 : 4, -1),
        i.plannedNodes.forEach(({ node: b, outputShape: S }, T) => {
          const k = b.id === i.spec.output;
          d(b.id, S, k || this.precision === "fp32" ? 4 : 2, T);
        }),
        o.forEach((b, S) => {
          const T = l(
            this._device.createBuffer({
              label: `oidn/activation/${e}x${t}/${S}`,
              size: $s(b.capacity, 4),
              usage: ye.STORAGE | ye.COPY_SRC | ye.COPY_DST,
            }),
          );
          a.push({ buffer: T, capacity: b.capacity });
          for (const k of b.values) s.set(k, T);
        }));
      const p = this._model.inputChannels / 3,
        f = `pack/${this.precision}/${p}`,
        h = this._pipeline(f, Tl(this.precision, p)),
        m = [],
        x = [],
        g = [],
        v = [],
        y = [];
      i.plannedNodes.forEach(({ node: b, outputShape: S }, T) => {
        const k = b.id === i.spec.output,
          C = this.subgroupMatrix ? this._subgroupMatrixFragmentsFor(S) : 0,
          M = this._nodePipelineSpec(b, k, C);
        M.kernel && this.usedKernels.add(M.kernel);
        const D = this._pipeline(M.key, M.code);
        (m.push(D),
          x.push(M.kernel ?? "direct"),
          g.push(M.kernel === "subgroup-matrix" ? C : 0));
        const N = s.get(b.id);
        let W, ne, pe;
        if (b.op === "conv2d") {
          const se = i.valueShapes.get(b.input);
          ((pe = b.id),
            (ne = [
              se.width,
              se.height,
              S.width,
              S.height,
              q(se.channels),
              q(S.channels),
            ]));
          const le = this._packedConvs.get(pe);
          W = [
            { binding: 0, resource: { buffer: s.get(b.input) } },
            { binding: 1, resource: { buffer: le.weights } },
            { binding: 2, resource: { buffer: le.bias } },
            { binding: 3, resource: { buffer: N } },
          ];
        } else if (b.op === "maxPool2d") {
          const se = i.valueShapes.get(b.input);
          ((ne = [se.width, se.height, S.width, S.height, q(S.channels)]),
            (W = [
              { binding: 0, resource: { buffer: s.get(b.input) } },
              { binding: 1, resource: { buffer: N } },
            ]));
        } else if (b.op === "fusedConvReluMaxPool2d") {
          const se = i.valueShapes.get(b.input);
          ((pe = b.conv.id),
            (ne = [
              se.width,
              se.height,
              S.width,
              S.height,
              q(se.channels),
              q(S.channels),
            ]));
          const le = this._packedConvs.get(pe);
          W = [
            { binding: 0, resource: { buffer: s.get(b.input) } },
            { binding: 1, resource: { buffer: le.weights } },
            { binding: 2, resource: { buffer: le.bias } },
            { binding: 3, resource: { buffer: N } },
          ];
        } else if (b.op === "fusedUpsampleConcatConv2d") {
          pe = b.conv.id;
          const se = i.valueShapes.get(b.inputs[0].value),
            le = i.valueShapes.get(b.inputs[1].value);
          ne = [
            S.width,
            S.height,
            q(S.channels),
            q(this._model.convChannels.get(pe).inputChannels),
            se.width,
            se.height,
            le.width,
            le.height,
          ];
          const Ge = this._packedConvs.get(pe);
          W = [
            { binding: 0, resource: { buffer: s.get(b.inputs[0].value) } },
            { binding: 1, resource: { buffer: s.get(b.inputs[1].value) } },
            { binding: 2, resource: { buffer: Ge.weights } },
            { binding: 3, resource: { buffer: Ge.bias } },
            { binding: 4, resource: { buffer: N } },
          ];
        } else throw new Error(`Unexpected native node ${b.op}`);
        const Me = l(eo(this._device, `oidn/${b.id}/params/${e}x${t}`, ne));
        (y.push(Me),
          W.push({ binding: W.length, resource: { buffer: Me } }),
          v.push(
            this._device.createBindGroup({
              label: `oidn/${b.id}/bindings`,
              layout: D.getBindGroupLayout(0),
              entries: W,
            }),
          ));
      });
      const $ = l(
        eo(this._device, `oidn/input/params/${e}x${t}`, [
          e,
          t,
          q(this._model.inputChannels),
          this._model.inputChannels,
        ]),
      );
      return (
        y.push($),
        {
          plan: i,
          valueBuffers: s,
          slots: a,
          nodeBindings: v,
          nodePipelines: m,
          nodeKernels: x,
          nodeFragments: g,
          inputPipeline: h,
          inputUniform: $,
          ownedBuffers: y,
          lastUsed: ++this._clock,
        }
      );
    } catch (d) {
      for (const p of c) this._releaseBuffer(p);
      throw d;
    }
  }
  _execution(e, t) {
    if (this._disposed) throw new Error("Native OIDN executor is disposed");
    const r = `${e}x${t}`;
    let i = this._executionCache.get(r);
    if (
      !i &&
      ((i = this._createExecution(e, t)),
      this._executionCache.set(r, i),
      this._executionCache.size > this._shapeCacheSize)
    ) {
      const s = [...this._executionCache.entries()]
        .filter(([a]) => a !== r)
        .sort((a, o) => a[1].lastUsed - o[1].lastUsed)[0];
      s && (this._executionCache.delete(s[0]), this._retireExecution(s[1]));
    }
    return ((i.lastUsed = ++this._clock), i);
  }
  _retireExecution(e) {
    this._destroyExecution(e);
  }
  prewarm(e) {
    for (const t of e) this._execution(t.width, t.height);
  }
  profileNextExecution() {
    return this._device.features.has("timestamp-query")
      ? ((this._profileNextExecution = !0), !0)
      : !1;
  }
  packedInputBuffer(e, t) {
    const r = this._execution(e, t);
    return r.valueBuffers.get(r.plan.spec.input);
  }
  executePacked(e, t) {
    return this._execute([], e, t, !0);
  }
  execute(e, t, r) {
    return this._execute(e, t, r, !1);
  }
  _execute(e, t, r, i) {
    const s = this._model.inputChannels / 3;
    if (!i && e.length !== s)
      throw new Error(
        `Native OIDN expected ${s} input buffers, got ${e.length}`,
      );
    const a = this._execution(t, r),
      o = [...(i ? [] : ["input-pack"]), ...a.plan.nodes.map((m) => m.id)],
      u =
        this._profileNextExecution &&
        this._device.features.has("timestamp-query");
    this._profileNextExecution = !1;
    const c = o.length * 2,
      l = u
        ? this._resources.track(
            "gpu-query-set",
            this._device.createQuerySet({ type: "timestamp", count: c }),
          )
        : void 0,
      d = c * 8;
    let p, f;
    try {
      ((p = u
        ? this._resources.track(
            "gpu-buffer",
            this._device.createBuffer({
              label: `oidn/profile/resolve/${t}x${r}`,
              size: d,
              usage: ye.QUERY_RESOLVE | ye.COPY_SRC,
            }),
          )
        : void 0),
        (f = u
          ? this._resources.track(
              "gpu-buffer",
              this._device.createBuffer({
                label: `oidn/profile/readback/${t}x${r}`,
                size: d,
                usage: ye.COPY_DST | ye.MAP_READ,
              }),
            )
          : void 0));
    } catch (m) {
      throw (
        this._releaseBuffer(f),
        this._releaseBuffer(p),
        this._releaseQuerySet(l),
        m
      );
    }
    const h = (m, x) => ({
      label: m,
      ...(l
        ? {
            timestampWrites: {
              querySet: l,
              beginningOfPassWriteIndex: x * 2,
              endOfPassWriteIndex: x * 2 + 1,
            },
          }
        : {}),
    });
    try {
      const m = this._device.createCommandEncoder({
        label: `oidn/native/${t}x${r}`,
      });
      if (!i) {
        const x = e.map((y, $) => ({ binding: $, resource: { buffer: y } }));
        (x.push({
          binding: s,
          resource: { buffer: a.valueBuffers.get(a.plan.spec.input) },
        }),
          x.push({ binding: s + 1, resource: { buffer: a.inputUniform } }));
        const g = this._device.createBindGroup({
            label: "oidn/input/bindings",
            layout: a.inputPipeline.getBindGroupLayout(0),
            entries: x,
          }),
          v = m.beginComputePass(h("oidn/input-pack", 0));
        (v.setPipeline(a.inputPipeline),
          v.setBindGroup(0, g),
          v.dispatchWorkgroups(
            Math.ceil(t / de),
            Math.ceil(r / de),
            q(this._model.inputChannels),
          ),
          v.end());
      }
      (a.plan.plannedNodes.forEach(({ node: x, outputShape: g }, v) => {
        const y = m.beginComputePass(
          h(`oidn/${a.plan.nodes[v].id}`, v + (i ? 0 : 1)),
        );
        if (
          (y.setPipeline(a.nodePipelines[v]),
          y.setBindGroup(0, a.nodeBindings[v]),
          x.op === "maxPool2d" && this._coalescedPool())
        ) {
          const $ = Math.ceil((g.width * q(g.channels)) / de),
            b = this._device.limits.maxComputeWorkgroupsPerDimension;
          y.dispatchWorkgroups(
            Math.min($, b),
            Math.ceil(g.height / de),
            Math.ceil($ / b),
          );
        } else if (a.nodeKernels[v] === "subgroup-matrix")
          y.dispatchWorkgroups(
            Math.ceil(
              (g.width * (x.op === "fusedConvReluMaxPool2d" ? 2 : 1)) / or,
            ),
            Math.ceil(
              (g.height * (x.op === "fusedConvReluMaxPool2d" ? 2 : 1)) / ur,
            ),
            Math.ceil(
              q(g.channels) /
                ((a.nodeFragments[v] * this.subgroupMatrix.size) / 4),
            ),
          );
        else if (a.nodeKernels[v] === "implicit-gemm") {
          const $ = Ee(this._gemmForOutput(q(g.channels))),
            b =
              x.op === "fusedUpsampleConcatConv2d" &&
              this._subPixelDecoder(x) !== void 0;
          y.dispatchWorkgroups(
            Math.ceil(
              (b
                ? Math.ceil(g.width / 2) * Math.ceil(g.height / 2)
                : g.width * g.height) / $.tileM,
            ),
            Math.ceil(q(g.channels) / $.tileNBlocks),
            b ? 4 : 1,
          );
        } else
          y.dispatchWorkgroups(
            Math.ceil(g.width / de),
            Math.ceil(g.height / de),
            q(g.channels),
          );
        y.end();
      }),
        l &&
          (m.resolveQuerySet(l, 0, c, p, 0),
          m.copyBufferToBuffer(p, 0, f, 0, d)),
        this._device.queue.submit([m.finish()]));
    } catch (m) {
      throw (
        this._releaseBuffer(f),
        this._releaseBuffer(p),
        this._releaseQuerySet(l),
        m
      );
    }
    return (
      l && (this._profileOperations++, this._readProfile(l, p, f, o)),
      a.valueBuffers.get(a.plan.spec.output)
    );
  }
  _readProfile(e, t, r, i) {
    (this._releaseQuerySet(e),
      this._releaseBuffer(t),
      this._releaseBuffer(r),
      this._profileOperations--);
  }
  _releaseBuffer(e) {
    this._resources.release("gpu-buffer", e, () => e.destroy());
  }
  _releaseQuerySet(e) {
    this._resources.release("gpu-query-set", e, () => e.destroy());
  }
  _destroyExecution(e) {
    (e.slots.forEach((t) => this._releaseBuffer(t.buffer)),
      e.ownedBuffers.forEach((t) => this._releaseBuffer(t)));
  }
  getResourceInfo() {
    return this._resources.snapshot(
      this._retiredExecutions.size + this._profileOperations,
    );
  }
  dispose() {
    if (!this._disposed) {
      this._disposed = !0;
      for (const e of this._packedConvs.values())
        (this._releaseBuffer(e.weights), this._releaseBuffer(e.bias));
      this._packedConvs.clear();
      for (const e of this._executionCache.values()) this._destroyExecution(e);
      this._executionCache.clear();
      for (const e of this._retiredExecutions) this._destroyExecution(e);
      this._retiredExecutions.clear();
    }
  }
}
const ro = new WeakMap();
class Uf extends Wf {
  constructor(t, r, i) {
    super(t, r, i);
    w(this, "_lastExecutionProfile");
  }
  execute(t, r, i) {
    return super.execute(t, r, i);
  }
  get _asyncDevice() {
    return this._device;
  }
  get _pipelinePromises() {
    let t = ro.get(this._device);
    return (t || ((t = new Map()), ro.set(this._device, t)), t);
  }
  getLastExecutionProfile() {
    return this._lastExecutionProfile;
  }
  _pipelineAsync(t, r) {
    const i = this._pipelineCache.get(t);
    if (i) return Promise.resolve(i);
    const s = this._pipelinePromises.get(t);
    if (s) return s;
    const a = this._asyncDevice
      .createComputePipelineAsync({
        label: `oidn/${t}`,
        layout: "auto",
        compute: {
          module: this._device.createShaderModule({
            label: `oidn/${t}`,
            code: r,
          }),
          entryPoint: "main",
        },
      })
      .then(
        (o) => (
          this._pipelineCache.set(t, o),
          this._pipelinePromises.delete(t),
          o
        ),
        (o) => {
          throw (this._pipelinePromises.delete(t), o);
        },
      );
    return (this._pipelinePromises.set(t, a), a);
  }
  _retireExecution(t) {
    (this._retiredExecutions.add(t),
      this._asyncDevice.queue
        .onSubmittedWorkDone()
        .catch(() => {})
        .then(() => {
          (this._retiredExecutions.delete(t), this._destroyExecution(t));
        }));
  }
  async prepare() {
    if (this._disposed) throw new Error("Native OIDN executor is disposed");
    const t = ws(this._model, { fuseConvPool: !1 }),
      r = this._model.inputChannels / 3,
      i = [
        { key: `pack/${this.precision}/${r}`, code: Tl(this.precision, r) },
        ...t.nodes.map((s) =>
          this._nodePipelineSpec(s, s.id === t.spec.output),
        ),
      ];
    await Promise.all(
      i.map(({ key: s, code: a }) => this._pipelineAsync(s, a)),
    );
  }
  _readProfile(t, r, i, s) {
    this._lastExecutionProfile = (async () => {
      try {
        await i.mapAsync(Kn.READ);
        const a = new Uint32Array(i.getMappedRange()),
          o = (c) => a[c * 2 + 1] * 4294967296 + a[c * 2],
          u = s.map((c, l) => ({
            id: c,
            durationMs: (o(l * 2 + 1) - o(l * 2)) / 1e6,
          }));
        return { totalMs: u.reduce((c, l) => c + l.durationMs, 0), layers: u };
      } finally {
        (i.mapState === "mapped" && i.unmap(),
          this._releaseQuerySet(t),
          this._releaseBuffer(r),
          this._releaseBuffer(i),
          this._profileOperations--);
      }
    })();
  }
  async executeCPU(t, r, i) {
    const s = r * i * this._model.inputChannels;
    if (t.length !== s)
      throw new Error(
        `Native OIDN CPU input has ${t.length} values, expected ${s}`,
      );
    const a = this._execution(r, i),
      o = this._model.inputChannels / 3,
      u = r * i;
    a.cpuInputBuffers ||
      ((a.cpuInputBuffers = Array.from({ length: o }, (f, h) => {
        const m = this._device.createBuffer({
          label: `oidn/cpu-input/${r}x${i}/${h}`,
          size: u * 16,
          usage: ye.STORAGE | ye.COPY_DST,
        });
        return (
          this._resources.track("gpu-buffer", m),
          a.ownedBuffers.push(m),
          m
        );
      })),
      (a.cpuReadbackBuffer = this._device.createBuffer({
        label: `oidn/cpu-readback/${r}x${i}`,
        size: u * 16,
        usage: ye.COPY_DST | ye.MAP_READ,
      })),
      this._resources.track("gpu-buffer", a.cpuReadbackBuffer),
      a.ownedBuffers.push(a.cpuReadbackBuffer));
    for (let f = 0; f < o; f++) {
      const h = new Float32Array(u * 4);
      for (let m = 0; m < u; m++) {
        const x = m * this._model.inputChannels + f * 3,
          g = m * 4;
        ((h[g] = t[x]), (h[g + 1] = t[x + 1]), (h[g + 2] = t[x + 2]));
      }
      this._device.queue.writeBuffer(
        a.cpuInputBuffers[f],
        0,
        new Uint8Array(h.buffer, h.byteOffset, h.byteLength),
      );
    }
    const c = super.execute(a.cpuInputBuffers, r, i),
      l = this._device.createCommandEncoder({
        label: `oidn/cpu-readback/${r}x${i}`,
      });
    (l.copyBufferToBuffer(c, 0, a.cpuReadbackBuffer, 0, u * 16),
      this._device.queue.submit([l.finish()]),
      await a.cpuReadbackBuffer.mapAsync(Kn.READ));
    const d = new Float32Array(a.cpuReadbackBuffer.getMappedRange()),
      p = new Float32Array(u * 3);
    for (let f = 0; f < u; f++)
      ((p[f * 3] = d[f * 4]),
        (p[f * 3 + 1] = d[f * 4 + 1]),
        (p[f * 3 + 2] = d[f * 4 + 2]));
    return (a.cpuReadbackBuffer.unmap(), p);
  }
}
const Hf = "This is not an object",
  Vf = "This is not a Float16Array object",
  io = "This constructor is not a subclass of Float16Array",
  Cl = "The constructor property value is not an object",
  Gf = "Species constructor didn't return TypedArray object",
  qf =
    "Derived constructor created TypedArray object which was too small length",
  Er = "Attempting to access detached ArrayBuffer",
  La = "Cannot convert undefined or null to object",
  za = "Cannot mix BigInt and other types, use explicit conversions",
  ao = "@@iterator property is not callable",
  so = "Reduce of empty array with no initial value",
  jf = "The comparison function must be either a function or undefined",
  Ta = "Offset is out of bounds";
function re(n) {
  return (e, ...t) => Ce(n, e, t);
}
function pr(n, e) {
  return re(lr(n, e).get);
}
const {
    apply: Ce,
    construct: kr,
    defineProperty: no,
    get: Sa,
    getOwnPropertyDescriptor: lr,
    getPrototypeOf: Qr,
    has: Oa,
    ownKeys: kl,
    set: oo,
    setPrototypeOf: Bl,
  } = Reflect,
  Xf = Proxy,
  { EPSILON: Yf, MAX_SAFE_INTEGER: uo, isFinite: Ml, isNaN: cr } = Number,
  { iterator: nt, species: Kf, toStringTag: Ss, for: Qf } = Symbol,
  dr = Object,
  { create: ta, defineProperty: Zr, freeze: Zf, is: lo } = dr,
  Wa = dr.prototype,
  Jf = Wa.__lookupGetter__
    ? re(Wa.__lookupGetter__)
    : (n, e) => {
        if (n == null) throw ie(La);
        let t = dr(n);
        do {
          const r = lr(t, e);
          if (r !== void 0) return pt(r, "get") ? r.get : void 0;
        } while ((t = Qr(t)) !== null);
      },
  pt = dr.hasOwn || re(Wa.hasOwnProperty),
  Dl = Array,
  Pl = Dl.isArray,
  ra = Dl.prototype,
  em = re(ra.join),
  tm = re(ra.push),
  rm = re(ra.toLocaleString),
  Is = ra[nt],
  im = re(Is),
  { abs: am, trunc: Rl } = Math,
  ia = ArrayBuffer,
  sm = ia.isView,
  Al = ia.prototype,
  nm = re(Al.slice),
  om = pr(Al, "byteLength"),
  Ua = typeof SharedArrayBuffer < "u" ? SharedArrayBuffer : null,
  um = Ua && pr(Ua.prototype, "byteLength"),
  Cs = Qr(Uint8Array),
  lm = Cs.from,
  ge = Cs.prototype,
  cm = ge[nt],
  dm = re(ge.keys),
  hm = re(ge.values),
  pm = re(ge.entries),
  fm = re(ge.set),
  co = re(ge.reverse),
  mm = re(ge.fill),
  gm = re(ge.copyWithin),
  ho = re(ge.sort),
  $r = re(ge.slice),
  xm = re(ge.subarray),
  fe = pr(ge, "buffer"),
  Pt = pr(ge, "byteOffset"),
  G = pr(ge, "length"),
  Nl = pr(ge, Ss),
  vm = Uint8Array,
  Pe = Uint16Array,
  po = (...n) => Ce(lm, Pe, n),
  ks = Uint32Array,
  ym = Float32Array,
  qt = Qr([][nt]()),
  aa = re(qt.next),
  bm = re((function* () {})().next),
  wm = Qr(qt),
  ie = TypeError,
  Ia = RangeError,
  Fl = WeakSet,
  El = Fl.prototype,
  _m = re(El.add),
  $m = re(El.has),
  sa = WeakMap,
  Bs = sa.prototype,
  Ri = re(Bs.get),
  Tm = re(Bs.has),
  Ms = re(Bs.set),
  Ll = new sa(),
  Sm = ta(null, {
    next: {
      value: function () {
        const e = Ri(Ll, this);
        return aa(e);
      },
    },
    [nt]: {
      value: function () {
        return this;
      },
    },
  });
function xi(n) {
  if (n[nt] === Is && qt.next === aa) return n;
  const e = ta(Sm);
  return (Ms(Ll, e, im(n)), e);
}
const zl = new sa(),
  Ol = ta(wm, {
    next: {
      value: function () {
        const e = Ri(zl, this);
        return bm(e);
      },
      writable: !0,
      configurable: !0,
    },
  });
for (const n of kl(qt)) n !== "next" && Zr(Ol, n, lr(qt, n));
function fo(n) {
  const e = ta(Ol);
  return (Ms(zl, e, n), e);
}
function Ai(n) {
  return (n !== null && typeof n == "object") || typeof n == "function";
}
function mo(n) {
  return n !== null && typeof n == "object";
}
function Ni(n) {
  return Nl(n) !== void 0;
}
function Ha(n) {
  const e = Nl(n);
  return e === "BigInt64Array" || e === "BigUint64Array";
}
function Im(n) {
  try {
    return Pl(n) ? !1 : (om(n), !0);
  } catch {
    return !1;
  }
}
function Wl(n) {
  if (Ua === null) return !1;
  try {
    return (um(n), !0);
  } catch {
    return !1;
  }
}
function Cm(n) {
  return Im(n) || Wl(n);
}
function go(n) {
  return Pl(n) ? n[nt] === Is && qt.next === aa : !1;
}
function km(n) {
  return Ni(n) ? n[nt] === cm && qt.next === aa : !1;
}
function vi(n) {
  if (typeof n != "string") return !1;
  const e = +n;
  return n !== e + "" || !Ml(e) ? !1 : e === Rl(e);
}
const Fi = Qf("__Float16Array__");
function Bm(n) {
  if (!mo(n)) return !1;
  const e = Qr(n);
  if (!mo(e)) return !1;
  const t = e.constructor;
  if (t === void 0) return !1;
  if (!Ai(t)) throw ie(Cl);
  return Oa(t, Fi);
}
const Va = 1 / Yf;
function Mm(n) {
  return n + Va - Va;
}
const Ul = 6103515625e-14,
  Dm = 65504,
  Hl = 0.0009765625,
  xo = Hl * Ul,
  Pm = Hl * Va;
function Rm(n) {
  const e = +n;
  if (!Ml(e) || e === 0) return e;
  const t = e > 0 ? 1 : -1,
    r = am(e);
  if (r < Ul) return t * Mm(r / xo) * xo;
  const i = (1 + Pm) * r,
    s = i - (i - r);
  return s > Dm || cr(s) ? t * (1 / 0) : t * s;
}
const Vl = new ia(4),
  Gl = new ym(Vl),
  ql = new ks(Vl),
  We = new Pe(512),
  Ue = new vm(512);
for (let n = 0; n < 256; ++n) {
  const e = n - 127;
  e < -24
    ? ((We[n] = 0), (We[n | 256] = 32768), (Ue[n] = 24), (Ue[n | 256] = 24))
    : e < -14
      ? ((We[n] = 1024 >> (-e - 14)),
        (We[n | 256] = (1024 >> (-e - 14)) | 32768),
        (Ue[n] = -e - 1),
        (Ue[n | 256] = -e - 1))
      : e <= 15
        ? ((We[n] = (e + 15) << 10),
          (We[n | 256] = ((e + 15) << 10) | 32768),
          (Ue[n] = 13),
          (Ue[n | 256] = 13))
        : e < 128
          ? ((We[n] = 31744),
            (We[n | 256] = 64512),
            (Ue[n] = 24),
            (Ue[n | 256] = 24))
          : ((We[n] = 31744),
            (We[n | 256] = 64512),
            (Ue[n] = 13),
            (Ue[n | 256] = 13));
}
function Ze(n) {
  Gl[0] = Rm(n);
  const e = ql[0],
    t = (e >> 23) & 511;
  return We[t] + ((e & 8388607) >> Ue[t]);
}
const Ds = new ks(2048);
for (let n = 1; n < 1024; ++n) {
  let e = n << 13,
    t = 0;
  for (; !(e & 8388608);) ((e <<= 1), (t -= 8388608));
  ((e &= -8388609), (t += 947912704), (Ds[n] = e | t));
}
for (let n = 1024; n < 2048; ++n) Ds[n] = 939524096 + ((n - 1024) << 13);
const fr = new ks(64);
for (let n = 1; n < 31; ++n) fr[n] = n << 23;
fr[31] = 1199570944;
fr[32] = 2147483648;
for (let n = 33; n < 63; ++n) fr[n] = 2147483648 + ((n - 32) << 23);
fr[63] = 3347054592;
const jl = new Pe(64);
for (let n = 1; n < 64; ++n) n !== 32 && (jl[n] = 1024);
function K(n) {
  const e = n >> 10;
  return ((ql[0] = Ds[jl[e] + (n & 1023)] + fr[e]), Gl[0]);
}
function ct(n) {
  const e = +n;
  return cr(e) || e === 0 ? 0 : Rl(e);
}
function Ca(n) {
  const e = ct(n);
  return e < 0 ? 0 : e < uo ? e : uo;
}
function yi(n, e) {
  if (!Ai(n)) throw ie(Hf);
  const t = n.constructor;
  if (t === void 0) return e;
  if (!Ai(t)) throw ie(Cl);
  const r = t[Kf];
  return r ?? e;
}
function Lr(n) {
  if (Wl(n)) return !1;
  try {
    return (nm(n, 0, 0), !1);
  } catch {}
  return !0;
}
function vo(n, e) {
  const t = cr(n),
    r = cr(e);
  if (t && r) return 0;
  if (t) return 1;
  if (r || n < e) return -1;
  if (n > e) return 1;
  if (n === 0 && e === 0) {
    const i = lo(n, 0),
      s = lo(e, 0);
    if (!i && s) return -1;
    if (i && !s) return 1;
  }
  return 0;
}
const Ps = 2,
  Ei = new sa();
function er(n) {
  return Tm(Ei, n) || (!sm(n) && Bm(n));
}
function V(n) {
  if (!er(n)) throw ie(Vf);
}
function bi(n, e) {
  const t = er(n),
    r = Ni(n);
  if (!t && !r) throw ie(Gf);
  if (typeof e == "number") {
    let i;
    if (t) {
      const s = A(n);
      i = G(s);
    } else i = G(n);
    if (i < e) throw ie(qf);
  }
  if (Ha(n)) throw ie(za);
}
function A(n) {
  const e = Ri(Ei, n);
  if (e !== void 0) {
    const i = fe(e);
    if (Lr(i)) throw ie(Er);
    return e;
  }
  const t = n.buffer;
  if (Lr(t)) throw ie(Er);
  const r = kr(Z, [t, n.byteOffset, n.length], n.constructor);
  return Ri(Ei, r);
}
function yo(n) {
  const e = G(n),
    t = [];
  for (let r = 0; r < e; ++r) t[r] = K(n[r]);
  return t;
}
const Xl = new Fl();
for (const n of kl(ge)) {
  if (n === Ss) continue;
  const e = lr(ge, n);
  pt(e, "get") && typeof e.get == "function" && _m(Xl, e.get);
}
const Am = Zf({
  get(n, e, t) {
    return vi(e) && pt(n, e)
      ? K(Sa(n, e))
      : $m(Xl, Jf(n, e))
        ? Sa(n, e)
        : Sa(n, e, t);
  },
  set(n, e, t, r) {
    return vi(e) && pt(n, e) ? oo(n, e, Ze(t)) : oo(n, e, t, r);
  },
  getOwnPropertyDescriptor(n, e) {
    if (vi(e) && pt(n, e)) {
      const t = lr(n, e);
      return ((t.value = K(t.value)), t);
    }
    return lr(n, e);
  },
  defineProperty(n, e, t) {
    return (
      vi(e) && pt(n, e) && pt(t, "value") && (t.value = Ze(t.value)),
      no(n, e, t)
    );
  },
});
class Z {
  constructor(e, t, r) {
    let i;
    if (er(e)) i = kr(Pe, [A(e)], new.target);
    else if (Ai(e) && !Cm(e)) {
      let a, o;
      if (Ni(e)) {
        ((a = e), (o = G(e)));
        const u = fe(e);
        if (Lr(u)) throw ie(Er);
        if (Ha(e)) throw ie(za);
        const c = new ia(o * Ps);
        i = kr(Pe, [c], new.target);
      } else {
        const u = e[nt];
        if (u != null && typeof u != "function") throw ie(ao);
        (u != null
          ? go(e)
            ? ((a = e), (o = e.length))
            : ((a = [...e]), (o = a.length))
          : ((a = e), (o = Ca(a.length))),
          (i = kr(Pe, [o], new.target)));
      }
      for (let u = 0; u < o; ++u) i[u] = Ze(a[u]);
    } else i = kr(Pe, arguments, new.target);
    const s = new Xf(i, Am);
    return (Ms(Ei, s, i), s);
  }
  static from(e, ...t) {
    const r = this;
    if (!Oa(r, Fi)) throw ie(io);
    if (r === Z) {
      if (er(e) && t.length === 0) {
        const l = A(e),
          d = new Pe(fe(l), Pt(l), G(l));
        return new Z(fe($r(d)));
      }
      if (t.length === 0) return new Z(fe(po(e, Ze)));
      const u = t[0],
        c = t[1];
      return new Z(
        fe(
          po(
            e,
            function (l, ...d) {
              return Ze(Ce(u, this, [l, ...xi(d)]));
            },
            c,
          ),
        ),
      );
    }
    let i, s;
    const a = e[nt];
    if (a != null && typeof a != "function") throw ie(ao);
    if (a != null)
      go(e)
        ? ((i = e), (s = e.length))
        : km(e)
          ? ((i = e), (s = G(e)))
          : ((i = [...e]), (s = i.length));
    else {
      if (e == null) throw ie(La);
      ((i = dr(e)), (s = Ca(i.length)));
    }
    const o = new r(s);
    if (t.length === 0) for (let u = 0; u < s; ++u) o[u] = i[u];
    else {
      const u = t[0],
        c = t[1];
      for (let l = 0; l < s; ++l) o[l] = Ce(u, c, [i[l], l]);
    }
    return o;
  }
  static of(...e) {
    const t = this;
    if (!Oa(t, Fi)) throw ie(io);
    const r = e.length;
    if (t === Z) {
      const s = new Z(r),
        a = A(s);
      for (let o = 0; o < r; ++o) a[o] = Ze(e[o]);
      return s;
    }
    const i = new t(r);
    for (let s = 0; s < r; ++s) i[s] = e[s];
    return i;
  }
  keys() {
    V(this);
    const e = A(this);
    return dm(e);
  }
  values() {
    V(this);
    const e = A(this);
    return fo(
      (function* () {
        for (const t of hm(e)) yield K(t);
      })(),
    );
  }
  entries() {
    V(this);
    const e = A(this);
    return fo(
      (function* () {
        for (const [t, r] of pm(e)) yield [t, K(r)];
      })(),
    );
  }
  at(e) {
    V(this);
    const t = A(this),
      r = G(t),
      i = ct(e),
      s = i >= 0 ? i : r + i;
    if (!(s < 0 || s >= r)) return K(t[s]);
  }
  with(e, t) {
    V(this);
    const r = A(this),
      i = G(r),
      s = ct(e),
      a = s >= 0 ? s : i + s,
      o = +t;
    if (a < 0 || a >= i) throw Ia(Ta);
    const u = new Pe(fe(r), Pt(r), G(r)),
      c = new Z(fe($r(u))),
      l = A(c);
    return ((l[a] = Ze(o)), c);
  }
  map(e, ...t) {
    V(this);
    const r = A(this),
      i = G(r),
      s = t[0],
      a = yi(r, Z);
    if (a === Z) {
      const u = new Z(i),
        c = A(u);
      for (let l = 0; l < i; ++l) {
        const d = K(r[l]);
        c[l] = Ze(Ce(e, s, [d, l, this]));
      }
      return u;
    }
    const o = new a(i);
    bi(o, i);
    for (let u = 0; u < i; ++u) {
      const c = K(r[u]);
      o[u] = Ce(e, s, [c, u, this]);
    }
    return o;
  }
  filter(e, ...t) {
    V(this);
    const r = A(this),
      i = G(r),
      s = t[0],
      a = [];
    for (let c = 0; c < i; ++c) {
      const l = K(r[c]);
      Ce(e, s, [l, c, this]) && tm(a, l);
    }
    const o = yi(r, Z),
      u = new o(a);
    return (bi(u), u);
  }
  reduce(e, ...t) {
    V(this);
    const r = A(this),
      i = G(r);
    if (i === 0 && t.length === 0) throw ie(so);
    let s, a;
    t.length === 0 ? ((s = K(r[0])), (a = 1)) : ((s = t[0]), (a = 0));
    for (let o = a; o < i; ++o) s = e(s, K(r[o]), o, this);
    return s;
  }
  reduceRight(e, ...t) {
    V(this);
    const r = A(this),
      i = G(r);
    if (i === 0 && t.length === 0) throw ie(so);
    let s, a;
    t.length === 0
      ? ((s = K(r[i - 1])), (a = i - 2))
      : ((s = t[0]), (a = i - 1));
    for (let o = a; o >= 0; --o) s = e(s, K(r[o]), o, this);
    return s;
  }
  forEach(e, ...t) {
    V(this);
    const r = A(this),
      i = G(r),
      s = t[0];
    for (let a = 0; a < i; ++a) Ce(e, s, [K(r[a]), a, this]);
  }
  find(e, ...t) {
    V(this);
    const r = A(this),
      i = G(r),
      s = t[0];
    for (let a = 0; a < i; ++a) {
      const o = K(r[a]);
      if (Ce(e, s, [o, a, this])) return o;
    }
  }
  findIndex(e, ...t) {
    V(this);
    const r = A(this),
      i = G(r),
      s = t[0];
    for (let a = 0; a < i; ++a) {
      const o = K(r[a]);
      if (Ce(e, s, [o, a, this])) return a;
    }
    return -1;
  }
  findLast(e, ...t) {
    V(this);
    const r = A(this),
      i = G(r),
      s = t[0];
    for (let a = i - 1; a >= 0; --a) {
      const o = K(r[a]);
      if (Ce(e, s, [o, a, this])) return o;
    }
  }
  findLastIndex(e, ...t) {
    V(this);
    const r = A(this),
      i = G(r),
      s = t[0];
    for (let a = i - 1; a >= 0; --a) {
      const o = K(r[a]);
      if (Ce(e, s, [o, a, this])) return a;
    }
    return -1;
  }
  every(e, ...t) {
    V(this);
    const r = A(this),
      i = G(r),
      s = t[0];
    for (let a = 0; a < i; ++a) if (!Ce(e, s, [K(r[a]), a, this])) return !1;
    return !0;
  }
  some(e, ...t) {
    V(this);
    const r = A(this),
      i = G(r),
      s = t[0];
    for (let a = 0; a < i; ++a) if (Ce(e, s, [K(r[a]), a, this])) return !0;
    return !1;
  }
  set(e, ...t) {
    V(this);
    const r = A(this),
      i = ct(t[0]);
    if (i < 0) throw Ia(Ta);
    if (e == null) throw ie(La);
    if (Ha(e)) throw ie(za);
    if (er(e)) return fm(A(this), A(e), i);
    if (Ni(e)) {
      const u = fe(e);
      if (Lr(u)) throw ie(Er);
    }
    const s = G(r),
      a = dr(e),
      o = Ca(a.length);
    if (i === 1 / 0 || o + i > s) throw Ia(Ta);
    for (let u = 0; u < o; ++u) r[u + i] = Ze(a[u]);
  }
  reverse() {
    V(this);
    const e = A(this);
    return (co(e), this);
  }
  toReversed() {
    V(this);
    const e = A(this),
      t = new Pe(fe(e), Pt(e), G(e)),
      r = new Z(fe($r(t))),
      i = A(r);
    return (co(i), r);
  }
  fill(e, ...t) {
    V(this);
    const r = A(this);
    return (mm(r, Ze(e), ...xi(t)), this);
  }
  copyWithin(e, t, ...r) {
    V(this);
    const i = A(this);
    return (gm(i, e, t, ...xi(r)), this);
  }
  sort(e) {
    V(this);
    const t = A(this),
      r = e !== void 0 ? e : vo;
    return (ho(t, (i, s) => r(K(i), K(s))), this);
  }
  toSorted(e) {
    V(this);
    const t = A(this);
    if (e !== void 0 && typeof e != "function") throw new ie(jf);
    const r = e !== void 0 ? e : vo,
      i = new Pe(fe(t), Pt(t), G(t)),
      s = new Z(fe($r(i))),
      a = A(s);
    return (ho(a, (o, u) => r(K(o), K(u))), s);
  }
  slice(e, t) {
    V(this);
    const r = A(this),
      i = yi(r, Z);
    if (i === Z) {
      const h = new Pe(fe(r), Pt(r), G(r));
      return new Z(fe($r(h, e, t)));
    }
    const s = G(r),
      a = ct(e),
      o = t === void 0 ? s : ct(t);
    let u;
    a === -1 / 0
      ? (u = 0)
      : a < 0
        ? (u = s + a > 0 ? s + a : 0)
        : (u = s < a ? s : a);
    let c;
    o === -1 / 0
      ? (c = 0)
      : o < 0
        ? (c = s + o > 0 ? s + o : 0)
        : (c = s < o ? s : o);
    const l = c - u > 0 ? c - u : 0,
      d = new i(l);
    if ((bi(d, l), l === 0)) return d;
    const p = fe(r);
    if (Lr(p)) throw ie(Er);
    let f = 0;
    for (; u < c;) ((d[f] = K(r[u])), ++u, ++f);
    return d;
  }
  subarray(e, t) {
    V(this);
    const r = A(this),
      i = yi(r, Z),
      s = new Pe(fe(r), Pt(r), G(r)),
      a = xm(s, e, t),
      o = new i(fe(a), Pt(a), G(a));
    return (bi(o), o);
  }
  indexOf(e, ...t) {
    V(this);
    const r = A(this),
      i = G(r);
    let s = ct(t[0]);
    if (s === 1 / 0) return -1;
    s < 0 && ((s += i), s < 0 && (s = 0));
    for (let a = s; a < i; ++a) if (pt(r, a) && K(r[a]) === e) return a;
    return -1;
  }
  lastIndexOf(e, ...t) {
    V(this);
    const r = A(this),
      i = G(r);
    let s = t.length >= 1 ? ct(t[0]) : i - 1;
    if (s === -1 / 0) return -1;
    s >= 0 ? (s = s < i - 1 ? s : i - 1) : (s += i);
    for (let a = s; a >= 0; --a) if (pt(r, a) && K(r[a]) === e) return a;
    return -1;
  }
  includes(e, ...t) {
    V(this);
    const r = A(this),
      i = G(r);
    let s = ct(t[0]);
    if (s === 1 / 0) return !1;
    s < 0 && ((s += i), s < 0 && (s = 0));
    const a = cr(e);
    for (let o = s; o < i; ++o) {
      const u = K(r[o]);
      if ((a && cr(u)) || u === e) return !0;
    }
    return !1;
  }
  join(e) {
    V(this);
    const t = A(this),
      r = yo(t);
    return em(r, e);
  }
  toLocaleString(...e) {
    V(this);
    const t = A(this),
      r = yo(t);
    return rm(r, ...xi(e));
  }
  get [Ss]() {
    if (er(this)) return "Float16Array";
  }
}
Zr(Z, "BYTES_PER_ELEMENT", { value: Ps });
Zr(Z, Fi, {});
Bl(Z, Cs);
const Li = Z.prototype;
Zr(Li, "BYTES_PER_ELEMENT", { value: Ps });
Zr(Li, nt, { value: Li.values, writable: !0, configurable: !0 });
Bl(Li, ge);
const bo = new WeakMap();
function Nm(n, e) {
  let t = bo.get(n);
  t || ((t = new Map()), bo.set(n, t));
  let r = t.get(e);
  if (!r) {
    const i = n.createShaderModule({
        label: `oidn/webnn/input-pack/${e}`,
        code: Lm(e),
      }),
      s = n.createShaderModule({
        label: "oidn/webnn/output-unpack",
        code: zm(),
      });
    ((r = {
      input: n.createComputePipeline({
        label: `oidn/webnn/input-pack/${e}`,
        layout: "auto",
        compute: { module: i, entryPoint: "main" },
      }),
      output: n.createComputePipeline({
        label: "oidn/webnn/output-unpack",
        layout: "auto",
        compute: { module: s, entryPoint: "main" },
      }),
    }),
      t.set(e, r));
  }
  return r;
}
const It = 8;
function Yl(n, e) {
  return Math.ceil(n / e) * e;
}
function Fm(n, e, t, r) {
  const i = n.createBuffer({
    label: e,
    size: Yl(t.byteLength, 4),
    usage: r,
    mappedAtCreation: !0,
  });
  return (
    new Uint8Array(i.getMappedRange()).set(
      new Uint8Array(t.buffer, t.byteOffset, t.byteLength),
    ),
    i.unmap(),
    i
  );
}
function wo(n, e, t) {
  const r = new Uint32Array(Yl(t.length, 4));
  return (r.set(t), Fm(n, e, r, GPUBufferUsage.UNIFORM));
}
function ka(n, e, t, r) {
  var i, s, a, o;
  return !!(
    (o =
      (a =
        (s = (i = n == null ? void 0 : n[e]) == null ? void 0 : i[t]) == null
          ? void 0
          : s.dataTypes) == null
        ? void 0
        : a.includes) != null && o.call(a, r)
  );
}
function Em(n, e) {
  if (e === "fp16" && n.desc.dataType === "Float16")
    return new Uint8Array(n.data.buffer, n.data.byteOffset, n.data.byteLength);
  if (e === "fp32" && n.desc.dataType === "Float32")
    return new Uint8Array(n.data.buffer, n.data.byteOffset, n.data.byteLength);
  const t =
      n.desc.dataType === "Float32"
        ? new Float32Array(
            n.data.buffer,
            n.data.byteOffset,
            n.data.byteLength / 4,
          )
        : new Z(n.data.buffer, n.data.byteOffset, n.data.byteLength / 2),
    r = e === "fp16" ? new Z(t) : new Float32Array(t);
  return new Uint8Array(r.buffer, r.byteOffset, r.byteLength);
}
function Lm(n) {
  const e = Array.from(
      { length: n },
      (r, i) =>
        `@group(0) @binding(${i}) var<storage, read> input${i}: array<vec4<f32>>;`,
    ).join(`
`),
    t = Array.from({ length: n }, (r, i) => {
      const s = i * 3;
      return `if (channel < ${s + 3}u) {
      return input${i}[pixel][channel - ${s}u];
    }`;
    }).join(`
  `);
  return `enable f16;
struct Params { width: u32, height: u32, channels: u32, padding: u32 }
${e}
@group(0) @binding(${n}) var<storage, read_write> outputData: array<f16>;
@group(0) @binding(${n + 1}) var<uniform> params: Params;

fn readChannel(pixel: u32, channel: u32) -> f32 {
  ${t}
  return 0.0;
}

@compute @workgroup_size(${It}, ${It}, 1)
fn main(@builtin(global_invocation_id) gid: vec3<u32>) {
  if (gid.x >= params.width || gid.y >= params.height || gid.z >= params.channels) {
    return;
  }
  let pixel = gid.y * params.width + gid.x;
  let outputIndex = (gid.z * params.height + gid.y) * params.width + gid.x;
  outputData[outputIndex] = f16(readChannel(pixel, gid.z));
}
`;
}
function zm() {
  return `enable f16;
struct Params { width: u32, height: u32, padding0: u32, padding1: u32 }
@group(0) @binding(0) var<storage, read> inputData: array<f16>;
@group(0) @binding(1) var<storage, read_write> outputData: array<vec4<f32>>;
@group(0) @binding(2) var<uniform> params: Params;

@compute @workgroup_size(${It}, ${It}, 1)
fn main(@builtin(global_invocation_id) gid: vec3<u32>) {
  if (gid.x >= params.width || gid.y >= params.height) { return; }
  let pixel = gid.y * params.width + gid.x;
  let plane = params.width * params.height;
  outputData[pixel] = vec4<f32>(
    f32(inputData[pixel]),
    f32(inputData[plane + pixel]),
    f32(inputData[plane * 2u + pixel]),
    0.0
  );
}
`;
}
function Om(n, e) {
  if (e === "fp32")
    throw new Error(
      "OIDN WebNN GPU interop currently requires FP16 exportable tensors",
    );
  if (!n.features.has("shader-f16"))
    throw new Error("OIDN WebNN requires shader-f16 on the shared GPUDevice");
  return "fp16";
}
function Wm(n, e, t) {
  return t === "relu" ? n.relu(e) : e;
}
class Um {
  constructor(e, t, r = {}) {
    w(this, "_device");
    w(this, "_model");
    w(this, "precision");
    w(this, "support");
    w(this, "_context");
    w(this, "_builderConstructor");
    w(this, "_shapeCache", new Map());
    w(this, "_shapePromises", new Map());
    w(this, "_retiredExecutions", new Set());
    w(this, "_pendingCreationCount", 0);
    w(this, "_shapeCacheSize");
    w(this, "_clock", 0);
    w(this, "_inputPipeline");
    w(this, "_outputPipeline");
    w(this, "_resources", new vl());
    w(this, "_disposed", !1);
    ((this._device = e),
      (this._model = t),
      (this.precision = Om(e, r.precision ?? "auto")),
      (this._shapeCacheSize = Math.max(1, r.shapeCacheSize ?? 2)),
      (this.support = { available: !1, fp16Conv: !1, gpuInterop: !1 }));
    const i = Nm(e, t.inputChannels / 3);
    ((this._inputPipeline = i.input), (this._outputPipeline = i.output));
  }
  async prepare() {
    var r, i, s;
    if (this._disposed) throw new Error("OIDN WebNN executor is disposed");
    const e = (r = globalThis.navigator) == null ? void 0 : r.ml,
      t = globalThis.MLGraphBuilder;
    if (!(e != null && e.createContext) || typeof t != "function")
      throw (
        (this.support.reason = "WebNN is not exposed by this browser"),
        new Error(this.support.reason)
      );
    this._builderConstructor = t;
    try {
      try {
        this._context = await e.createContext({
          deviceType: "gpu",
          powerPreference: "high-performance",
        });
      } catch {
        this._context = await e.createContext({ deviceType: "gpu" });
      }
      if ((this._resources.track("ml-context", this._context), this._disposed))
        throw new Error("OIDN WebNN executor is disposed");
      if (
        typeof this._context.createExportableTensor != "function" ||
        typeof this._context.exportToGPU != "function"
      )
        throw (
          (this.support.reason = "WebNN WebGPU tensor interop is unavailable"),
          new Error(this.support.reason)
        );
      const a =
        ((s = (i = this._context).opSupportLimits) == null
          ? void 0
          : s.call(i)) ?? {};
      if (
        ((this.support.fp16Conv =
          ka(a, "conv2d", "input", "float16") &&
          ka(a, "conv2d", "filter", "float16") &&
          ka(a, "conv2d", "output", "float16")),
        !this.support.fp16Conv)
      )
        throw (
          (this.support.reason = "WebNN does not support FP16 conv2d"),
          new Error(this.support.reason)
        );
      let o, u;
      try {
        ((o = this._resources.track(
          "ml-tensor",
          await this._context.createExportableTensor(
            { dataType: "float16", shape: [4] },
            this._device,
          ),
        )),
          (u = this._resources.track(
            "gpu-buffer",
            await this._context.exportToGPU(o),
          )),
          (this.support.gpuInterop = !0));
      } catch (c) {
        throw (
          (this.support.reason = `WebNN FP16 WebGPU interop failed: ${String(c)}`),
          new Error(this.support.reason)
        );
      } finally {
        (this._releaseBuffer(u), this._releaseTensor(o));
      }
      this.support.available = !0;
    } catch (a) {
      throw (this._releaseContext(), a);
    }
  }
  _constant(e, t) {
    return e.constant(
      { dataType: "float16", shape: [...t.desc.dims] },
      Em(t, this.precision),
    );
  }
  async _createExecution(e, t) {
    if (this._disposed) throw new Error("OIDN WebNN executor is disposed");
    const r = new this._builderConstructor(this._context),
      i = new Map(),
      s = new Map();
    (i.set(
      this._model.spec.input,
      r.input("input", {
        dataType: "float16",
        shape: [1, this._model.inputChannels, t, e],
      }),
    ),
      s.set(this._model.spec.input, [this._model.inputChannels, t, e]));
    for (const p of this._model.spec.nodes) {
      let f, h;
      if (p.op === "conv2d") {
        const m = s.get(p.input),
          x = this._model.convTensors.get(p.id),
          g = r.conv2d(i.get(p.input), this._constant(r, x.weight), {
            bias: this._constant(r, x.bias),
            padding: [1, 1, 1, 1],
            inputLayout: "nchw",
            filterLayout: "oihw",
          });
        ((f = Wm(r, g, p.activation)), (h = [x.outputChannels, m[1], m[2]]));
      } else if (p.op === "maxPool2d") {
        const m = s.get(p.input);
        ((f = r.maxPool2d(i.get(p.input), {
          windowDimensions: [2, 2],
          strides: [2, 2],
          padding: [0, m[1] % 2, 0, m[2] % 2],
          layout: "nchw",
        })),
          (h = [m[0], Math.ceil(m[1] / 2), Math.ceil(m[2] / 2)]));
      } else if (p.op === "upsample2d") {
        const m = s.get(p.input);
        ((f = r.resample2d(i.get(p.input), {
          mode: "nearest-neighbor",
          axes: [2, 3],
          scales: [2, 2],
        })),
          (h = [m[0], m[1] * 2, m[2] * 2]));
      } else {
        const m = p.inputs.map((x) => s.get(x));
        if (m.some((x) => x[1] !== m[0][1] || x[2] !== m[0][2]))
          throw new Error(`WebNN concat ${p.id} has mismatched spatial shapes`);
        ((f = r.concat(
          p.inputs.map((x) => i.get(x)),
          1,
        )),
          (h = [m.reduce((x, g) => x + g[0], 0), m[0][1], m[0][2]]));
      }
      (i.set(p.id, f), s.set(p.id, h));
    }
    let a, o, u, c, l, d;
    try {
      return (
        (a = this._resources.track(
          "ml-graph",
          await r.build({ output: i.get(this._model.spec.output) }),
        )),
        (o = this._resources.track(
          "ml-tensor",
          await this._context.createExportableTensor(
            {
              dataType: "float16",
              shape: [1, this._model.inputChannels, t, e],
              writable: !0,
            },
            this._device,
          ),
        )),
        (u = this._resources.track(
          "ml-tensor",
          await this._context.createExportableTensor(
            {
              dataType: "float16",
              shape: [1, this._model.outputChannels, t, e],
              readable: !0,
            },
            this._device,
          ),
        )),
        (c = this._resources.track(
          "gpu-buffer",
          this._device.createBuffer({
            label: `oidn/webnn/output/${e}x${t}`,
            size: e * t * 4 * 4,
            usage:
              GPUBufferUsage.STORAGE |
              GPUBufferUsage.COPY_SRC |
              GPUBufferUsage.COPY_DST,
          }),
        )),
        (l = this._resources.track(
          "gpu-buffer",
          wo(this._device, `oidn/webnn/input/${e}x${t}`, [
            e,
            t,
            this._model.inputChannels,
          ]),
        )),
        (d = this._resources.track(
          "gpu-buffer",
          wo(this._device, `oidn/webnn/output/${e}x${t}`, [e, t]),
        )),
        {
          graph: a,
          inputTensor: o,
          outputTensor: u,
          outputBuffer: c,
          inputUniform: l,
          outputUniform: d,
          width: e,
          height: t,
          lastUsed: ++this._clock,
        }
      );
    } catch (p) {
      throw (
        this._releaseBuffer(d),
        this._releaseBuffer(l),
        this._releaseBuffer(c),
        this._releaseTensor(u),
        this._releaseTensor(o),
        this._releaseGraph(a),
        p
      );
    }
  }
  async _execution(e, t) {
    const r = `${e}x${t}`;
    let i = this._shapeCache.get(r);
    if (!i) {
      let s = this._shapePromises.get(r);
      s ||
        ((s = (async () => {
          this._pendingCreationCount++;
          try {
            return await this._createExecution(e, t);
          } finally {
            this._pendingCreationCount--;
          }
        })()),
        this._shapePromises.set(r, s));
      try {
        if (((i = await s), this._disposed))
          throw (
            this._destroyExecution(i),
            new Error("OIDN WebNN executor is disposed")
          );
        this._shapeCache.set(r, i);
      } finally {
        this._shapePromises.get(r) === s && this._shapePromises.delete(r);
      }
      if (this._shapeCache.size > this._shapeCacheSize) {
        const a = [...this._shapeCache.entries()]
          .filter(([o]) => o !== r)
          .sort((o, u) => o[1].lastUsed - u[1].lastUsed)[0];
        a && (this._shapeCache.delete(a[0]), this._retireExecution(a[1]));
      }
    }
    return ((i.lastUsed = ++this._clock), i);
  }
  async prewarm(e) {
    for (const t of e) await this._execution(t.width, t.height);
  }
  async execute(e, t, r) {
    const i = this._model.inputChannels / 3;
    if (e.length !== i)
      throw new Error(
        `OIDN WebNN expected ${i} input buffers, got ${e.length}`,
      );
    const s = await this._execution(t, r),
      a = this._resources.track(
        "gpu-buffer",
        await this._context.exportToGPU(s.inputTensor),
      );
    try {
      const u = e.map((p, f) => ({ binding: f, resource: { buffer: p } }));
      (u.push({ binding: i, resource: { buffer: a } }),
        u.push({ binding: i + 1, resource: { buffer: s.inputUniform } }));
      const c = this._device.createBindGroup({
          label: "oidn/webnn/input-bindings",
          layout: this._inputPipeline.getBindGroupLayout(0),
          entries: u,
        }),
        l = this._device.createCommandEncoder({
          label: "oidn/webnn/input-pack",
        }),
        d = l.beginComputePass();
      (d.setPipeline(this._inputPipeline),
        d.setBindGroup(0, c),
        d.dispatchWorkgroups(
          Math.ceil(t / It),
          Math.ceil(r / It),
          this._model.inputChannels,
        ),
        d.end(),
        this._device.queue.submit([l.finish()]));
    } finally {
      this._releaseBuffer(a);
    }
    this._context.dispatch(
      s.graph,
      { input: s.inputTensor },
      { output: s.outputTensor },
    );
    const o = this._resources.track(
      "gpu-buffer",
      await this._context.exportToGPU(s.outputTensor),
    );
    try {
      const u = this._device.createBindGroup({
          label: "oidn/webnn/output-bindings",
          layout: this._outputPipeline.getBindGroupLayout(0),
          entries: [
            { binding: 0, resource: { buffer: o } },
            { binding: 1, resource: { buffer: s.outputBuffer } },
            { binding: 2, resource: { buffer: s.outputUniform } },
          ],
        }),
        c = this._device.createCommandEncoder({
          label: "oidn/webnn/output-unpack",
        }),
        l = c.beginComputePass();
      (l.setPipeline(this._outputPipeline),
        l.setBindGroup(0, u),
        l.dispatchWorkgroups(Math.ceil(t / It), Math.ceil(r / It)),
        l.end(),
        this._device.queue.submit([c.finish()]));
    } finally {
      this._releaseBuffer(o);
    }
    return s.outputBuffer;
  }
  async executeCPU(e, t, r) {
    const i = await this._execution(t, r),
      s = t * r,
      a = new Z(s * this._model.inputChannels);
    for (let c = 0; c < s; c++)
      for (let l = 0; l < this._model.inputChannels; l++)
        a[l * s + c] = e[c * this._model.inputChannels + l];
    (this._context.writeTensor(i.inputTensor, a),
      this._context.dispatch(
        i.graph,
        { input: i.inputTensor },
        { output: i.outputTensor },
      ));
    const o = new Z(await this._context.readTensor(i.outputTensor)),
      u = new Float32Array(s * this._model.outputChannels);
    for (let c = 0; c < s; c++)
      for (let l = 0; l < this._model.outputChannels; l++)
        u[c * this._model.outputChannels + l] = o[l * s + c];
    return u;
  }
  _destroyExecution(e) {
    (this._releaseGraph(e.graph),
      this._releaseTensor(e.inputTensor),
      this._releaseTensor(e.outputTensor),
      this._releaseBuffer(e.outputBuffer),
      this._releaseBuffer(e.inputUniform),
      this._releaseBuffer(e.outputUniform));
  }
  _retireExecution(e) {
    (this._retiredExecutions.add(e),
      this._device.queue
        .onSubmittedWorkDone()
        .catch(() => {})
        .then(() => {
          (this._retiredExecutions.delete(e), this._destroyExecution(e));
        }));
  }
  _releaseBuffer(e) {
    this._resources.release("gpu-buffer", e, () => e.destroy());
  }
  _releaseTensor(e) {
    this._resources.release("ml-tensor", e, () => e.destroy());
  }
  _releaseGraph(e) {
    this._resources.release("ml-graph", e, () => {
      var t;
      return (t = e.destroy) == null ? void 0 : t.call(e);
    });
  }
  _releaseContext() {
    this._resources.release("ml-context", this._context, () => {
      var e, t;
      return (t = (e = this._context).destroy) == null ? void 0 : t.call(e);
    });
  }
  getResourceInfo() {
    return this._resources.snapshot(
      this._pendingCreationCount + this._retiredExecutions.size,
    );
  }
  dispose() {
    if (!this._disposed) {
      this._disposed = !0;
      for (const e of this._shapeCache.values()) this._destroyExecution(e);
      this._shapeCache.clear();
      for (const e of this._retiredExecutions) this._destroyExecution(e);
      (this._retiredExecutions.clear(),
        this._shapePromises.clear(),
        this._releaseContext());
    }
  }
}
const Hm = 100;
function Rt(n, e) {
  return Math.ceil(n / e) * e;
}
function wi(n) {
  return n.data instanceof GPUBuffer || n.data instanceof GPUTexture;
}
class Vm {
  constructor(e, t, r = {}) {
    w(this, "_device");
    w(this, "_aux");
    w(this, "_hdr");
    w(this, "_hdrTransfer");
    w(this, "_dataProcessGPU");
    w(this, "_nativeExecutor");
    w(this, "_webNNExecutor");
    w(this, "_modelSpec");
    w(this, "_inputChannels");
    w(this, "_engine");
    w(this, "_dynamicTileController");
    w(this, "_lastExecution");
    w(this, "_profileNextImage", !1);
    w(this, "_lastImageProfile");
    w(this, "_activeExecutionFailures", new Set());
    w(this, "_deviceLostObserved", !1);
    w(this, "_deviceLostSettled", !1);
    w(this, "_deviceLostReason");
    ((this._aux = r.aux || !1),
      (this._hdr = r.hdr || !1),
      (this._hdrTransfer = r.hdrTransfer ?? "pu"),
      (this._engine = r.engine ?? "auto"));
    const i = r.modelSpec ?? gl(e),
      s = sf(e, i);
    ((this._modelSpec = s.spec), (this._inputChannels = s.inputChannels));
    const a = this._aux ? 9 : 3;
    if (s.inputChannels !== a)
      throw new Error(
        `OIDN model expects ${s.inputChannels} input channels, but aux=${this._aux} provides ${a}`,
      );
    ((this._dynamicTileController = new ef(
      r.maxTileSize ?? 512,
      r.dynamicTile,
    )),
      (this._device = t),
      this._observeDeviceLoss(),
      this._engine === "webnn"
        ? (this._webNNExecutor = new Um(this._device, s, {
            precision: r.precision,
          }))
        : (this._nativeExecutor = new Uf(this._device, s, {
            precision: r.precision,
            kernel: r.kernel,
            gemm: r.gemm,
            subgroupMatrix: r.subgroupMatrix,
          })));
  }
  getDevice() {
    return this._device;
  }
  async prepare() {
    if (this._webNNExecutor) {
      await this._webNNExecutor.prepare();
      const e = Rt(this._modelSpec.receptiveField / 2, ce),
        t = [
          this._dynamicTileController.tileSize,
          this._dynamicTileController.minTileSize,
        ];
      await this._webNNExecutor.prewarm(
        [...new Set(t)].map((r) => ({ width: r + 2 * e, height: r + 2 * e })),
      );
      return;
    }
    await this._nativeExecutor.prepare();
  }
  async prepareForImage(e, t, r = {}) {
    var u, c;
    const i = Rt(this._modelSpec.receptiveField / 2, ce),
      s = r.tileOverlap === void 0 ? i : Rt(Math.max(0, r.tileOverlap), ce),
      a = qn(
        e,
        t,
        r.wholeImage
          ? Rt(Math.max(e, t), ce)
          : this._dynamicTileController.tileSize,
        s,
      ),
      o = [
        ...new Map(
          a.tiles.map(({ input: l }) => [
            `${l.width}x${l.height}`,
            { width: l.width, height: l.height },
          ]),
        ).values(),
      ];
    (await ((u = this._webNNExecutor) == null ? void 0 : u.prewarm(o)),
      (c = this._nativeExecutor) == null || c.prewarm(o));
  }
  getRuntimeInfo() {
    var e;
    return {
      configuredEngine: this._engine,
      gpuEngine: this._webNNExecutor ? "webnn" : "wgsl",
      precision: (this._webNNExecutor ?? this._nativeExecutor).precision,
      kernel: this._nativeExecutor
        ? {
            configured: this._nativeExecutor.kernelSetting,
            gemm: this._nativeExecutor.gemm,
            maxSpatialInputBlocks: this._nativeExecutor.maxSpatialInputBlocks,
            subgroupsAvailable: this._nativeExecutor.subgroupsAvailable,
            subgroupMatrix: this._nativeExecutor.subgroupMatrix,
          }
        : void 0,
      webnn: (e = this._webNNExecutor) == null ? void 0 : e.support,
      resources: (
        this._webNNExecutor ?? this._nativeExecutor
      ).getResourceInfo(),
      model: this._modelSpec.id,
      modelFamily: this._modelSpec.family,
      inputChannels: this._inputChannels,
      hdrTransfer: this._hdrTransfer,
      dynamicTile: {
        enabled: this._dynamicTileController.enabled,
        currentTileSize: this._dynamicTileController.tileSize,
        minTileSize: this._dynamicTileController.minTileSize,
        maxTileSize: this._dynamicTileController.maxTileSize,
        targetTileTimeMs: this._dynamicTileController.targetTileTimeMs,
      },
      lastExecution: this._lastExecution,
      activeExecutionCount: this._activeExecutionFailures.size,
    };
  }
  _observeDeviceLoss() {
    if (
      (this._activeExecutionFailures ??
        (this._activeExecutionFailures = new Set()),
      this._deviceLostObserved)
    )
      return;
    this._deviceLostObserved = !0;
    const e = this._device.lost;
    if (!e) return;
    const t = (r) => {
      if (this._deviceLostSettled) return;
      ((this._deviceLostSettled = !0), (this._deviceLostReason = r));
      const i = [...this._activeExecutionFailures];
      this._activeExecutionFailures.clear();
      for (const s of i) s(r);
    };
    e.then((r) => t(new Error(`WebGPU device lost: ${r.message}`)), t);
  }
  _registerExecutionFailure(e) {
    return (
      this._observeDeviceLoss(),
      this._activeExecutionFailures.add(e),
      this._deviceLostSettled &&
        (this._activeExecutionFailures.delete(e),
        queueMicrotask(() => e(this._deviceLostReason))),
      () => this._activeExecutionFailures.delete(e)
    );
  }
  profileNextExecution() {
    return !this._nativeExecutor ||
      !this._device.features.has("timestamp-query")
      ? !1
      : ((this._profileNextImage = !0), !0);
  }
  getLastExecutionProfile() {
    return this._lastImageProfile
      ? Promise.resolve(this._lastImageProfile)
      : void 0;
  }
  _processImageData(e, t, r, i) {
    const s = e.data,
      a = s.length / 4,
      o = this._aux ? 9 : 3,
      u = new Float32Array(a * o);
    if ((t && !r) || (r && !t))
      throw new Error("Normal map and albedo map are both required");
    if (
      t &&
      r &&
      (t.width !== r.width ||
        t.height !== r.height ||
        e.width !== t.width ||
        e.height !== t.height)
    )
      throw new Error("Image size mismatch");
    const c = t == null ? void 0 : t.data,
      l = r == null ? void 0 : r.data,
      d = c instanceof Float32Array ? 1 : 255,
      p = l instanceof Float32Array ? 1 : 255;
    for (let f = 0; f < s.length; f += 4) {
      const h = (f / 4) * o;
      for (let m = 0; m < 3; m++)
        (i ? (u[h + m] = s[f + m]) : (u[h + m] = s[f + m] / 255),
          c && (u[h + m + 3] = c[f + m] / d),
          l && (u[h + m + 6] = l[f + m] / p));
    }
    return u;
  }
  _readTile(e, t, r, i) {
    const s = new Float32Array(r.width * r.height * t),
      a = e.length / (i * t);
    for (let o = 0; o < r.height; o++)
      for (let u = 0; u < r.width; u++) {
        const c = Math.min(i - 1, u + r.x),
          d = (Math.min(a - 1, o + r.y) * i + c) * t,
          p = (o * r.width + u) * t;
        for (let f = 0; f < t; f++) s[p + f] = e[d + f];
      }
    return s;
  }
  _writeTile(e, t, r, i, s, a) {
    const { data: o, width: u } = e,
      c = r.x - t.x,
      l = r.y - t.y;
    for (let d = 0; d < r.height; d++)
      for (let p = 0; p < r.width; p++) {
        const f = ((d + l) * s + p + c) * 3,
          h = ((d + r.y) * u + (p + r.x)) * 4;
        for (let m = 0; m < 3; m++)
          a
            ? (o[h + m] = i[f + m])
            : (o[h + m] = Math.min(Math.max(i[f + m] * 255, 0), 255));
        e.data[h + 3] = a ? 1 : 255;
      }
  }
  async _executeTile(e, t, r, i, s, a, o, u, c) {
    const l = this._aux ? 9 : 3,
      d = new _a(i.input.x, i.input.y, i.input.width, i.input.height),
      p = new _a(i.output.x, i.output.y, i.output.width, i.output.height),
      f = d.width,
      h = d.height;
    let m,
      x,
      g = 1;
    const v = this._device;
    let y = this._dataProcessGPU;
    if (e instanceof Float32Array) {
      let b = this._readTile(e, l, d, a);
      (u &&
        ((g = Gp({ data: b, channels: l })),
        (b = Hp({
          data: b,
          channels: l,
          inputScale: g,
          transfer: this._hdrTransfer,
        }))),
        (x = await (this._webNNExecutor ?? this._nativeExecutor).executeCPU(
          b,
          f,
          h,
        )));
    } else {
      (y || (y = this._dataProcessGPU = new Xp(v, u, this._hdrTransfer)),
        y.setImageSize(a, o),
        y.setInputTile(d),
        s && y.copyInputDataToOutput(e.color));
      const {
        color: b,
        albedo: S,
        normal: T,
      } = y.forward(
        e.color,
        this._aux ? e.albedo : void 0,
        this._aux ? e.normal : void 0,
        c,
      );
      m = await (this._webNNExecutor ?? this._nativeExecutor).execute(
        this._aux ? [b, S, T] : [b],
        f,
        h,
      );
    }
    let $;
    if (e instanceof Float32Array) {
      (u &&
        (x = Vp({
          data: x,
          channels: 3,
          inputScale: g,
          transfer: this._hdrTransfer,
        })),
        this._writeTile(r, d, p, x, d.width, u));
      for (let b = 0; b < p.height; b++)
        for (let S = 0; S < p.width; S++) {
          const T = (b * p.width + S) * 4,
            k = ((b + p.y) * a + (S + p.x)) * 4;
          for (let C = 0; C < 4; C++) t.data[T + C] = r.data[k + C];
        }
    } else (y.setOutputTile(p, d), ($ = y.inverse(m, e.color)));
    return $;
  }
  tileExecute({
    color: e,
    albedo: t,
    normal: r,
    done: i,
    progress: s,
    denoiseAlpha: a,
    tileOverlap: o,
    wholeImage: u,
    scheduling: c = "event-loop",
    error: l,
  }) {
    if (this._aux && (!t || !r))
      throw new Error("Normal map and albedo map are both required");
    if (!this._aux && (t || r))
      throw new Error("Normal map and albedo map are not required");
    const d = e.width,
      p = e.height,
      f = this._dynamicTileController.tileSize,
      h = u ? Rt(Math.max(d, p), ce) : f,
      m = Rt(this._modelSpec.receptiveField / 2, ce),
      x = o === void 0 ? m : Rt(Math.max(0, o), ce),
      g = qn(d, p, h, x),
      v = g.tiles.length > 1,
      y = this._hdr || !1;
    let $;
    wi(e) || ($ = this._processImageData(e, t, r, y));
    function b(H, te) {
      return y
        ? { data: new Float32Array(H * te * 4), width: H, height: te }
        : new ImageData(H, te);
    }
    const S = wi(e) ? void 0 : b(d, p);
    let T = "active",
      k,
      C,
      M = () => !1;
    const D = () => (typeof performance > "u" ? Date.now() : performance.now()),
      N = D(),
      W = [],
      ne = this._profileNextImage === !0;
    this._profileNextImage = !1;
    const pe = new Map(),
      Me = () => {
        (k !== void 0 && (clearTimeout(k), (k = void 0)),
          C !== void 0 &&
            typeof cancelAnimationFrame < "u" &&
            (cancelAnimationFrame(C), (C = void 0)));
      },
      se = (H) => {
        console.error("OIDN error callback failed", H);
      },
      le = (H) => {
        if (T === "active")
          if (((T = "settled"), Me(), M(), l))
            try {
              Promise.resolve(l(H)).catch(se);
            } catch (te) {
              se(te);
            }
          else console.error("OIDN execution failed", H);
      },
      Ge = (H) => {
        if (c === "event-loop" || typeof requestAnimationFrame > "u")
          k = setTimeout(() => {
            ((k = void 0), H());
          }, 0);
        else {
          const te = () => {
            (Me(), H());
          };
          ((C = requestAnimationFrame(te)), (k = setTimeout(te, Hm)));
        }
      },
      R = async (H) => {
        if (T !== "active") return;
        const te = g.tiles[H],
          qe = wi(e) ? void 0 : b(te.output.width, te.output.height),
          vt = D();
        ne && this._nativeExecutor.profileNextExecution();
        const yt = await this._executeTile(
          wi(e)
            ? {
                color: e.data,
                albedo: t == null ? void 0 : t.data,
                normal: r == null ? void 0 : r.data,
              }
            : $,
          qe,
          S,
          te,
          H === 0,
          d,
          p,
          y,
          a,
        );
        if (ne) {
          const L = await this._nativeExecutor.getLastExecutionProfile();
          for (const X of (L == null ? void 0 : L.layers) ?? [])
            pe.set(X.id, (pe.get(X.id) ?? 0) + X.durationMs);
        }
        if (T !== "active") return;
        const ut = S || { data: yt, width: d, height: p };
        if (
          (s &&
            (await s(
              ut,
              qe,
              new _a(
                te.output.x,
                te.output.y,
                te.output.width,
                te.output.height,
              ),
              H,
              g.tiles.length,
            )),
          T !== "active")
        )
          return;
        const E = H + 1 < g.tiles.length;
        if ((await this._device.queue.onSubmittedWorkDone(), T !== "active"))
          return;
        await (async () => {
          if ((W.push(D() - vt), T === "active"))
            if (E)
              Ge(() => {
                T === "active" && R(H + 1).catch(le);
              });
            else {
              const L = [...W].sort((Se, De) => Se - De),
                X = Math.floor(L.length / 2),
                je = L.length % 2 ? L[X] : (L[X - 1] + L[X]) / 2;
              if (
                ((this._lastExecution = {
                  width: d,
                  height: p,
                  tileCount: g.tiles.length,
                  tileColumns: g.columns,
                  tileRows: g.rows,
                  tileOverlap: g.overlap,
                  inputPixelCount: g.inputPixelCount,
                  inputShapeCount: g.inputShapeCount,
                  durationMs: D() - N,
                  tileTimeMs: {
                    min: L[0],
                    median: je,
                    mean: L.reduce((Se, De) => Se + De, 0) / L.length,
                    max: L[L.length - 1],
                  },
                }),
                v && this._dynamicTileController.observe(W),
                M(),
                ne)
              ) {
                const Se = [...pe].map(([De, mr]) => ({
                  id: De,
                  durationMs: mr,
                }));
                this._lastImageProfile = {
                  totalMs: Se.reduce((De, mr) => De + mr.durationMs, 0),
                  layers: Se,
                };
              }
              (await i(ut), T === "active" && (T = "settled"));
            }
        })();
      };
    return (
      (M = this._registerExecutionFailure(le)),
      R(0).catch(le),
      () => {
        T === "active" && ((T = "aborted"), Me(), M());
      }
    );
  }
  dispose() {
    var e, t, r;
    ((e = this._dataProcessGPU) == null || e.dispose(),
      (t = this._nativeExecutor) == null || t.dispose(),
      (r = this._webNNExecutor) == null || r.dispose());
  }
}
async function Gm() {
  if (!navigator.gpu) throw new Error("WebGPU is not available");
  const n = { powerPreference: "high-performance" },
    e = await navigator.gpu.requestAdapter(n);
  if (!e) throw new Error("No WebGPU adapter is available");
  const t = {},
    r = [];
  (e.features.has("timestamp-query") && r.push("timestamp-query"),
    e.features.has("bgra8unorm-storage") && r.push("bgra8unorm-storage"),
    e.features.has("shader-f16") && r.push("shader-f16"));
  for (const s of ["subgroups", "chromium-experimental-subgroup-matrix"])
    e.features.has(s) && r.push(s);
  t.requiredFeatures = r;
  const i = e.limits;
  return (
    (t.requiredLimits = {
      maxComputeWorkgroupStorageSize: i.maxComputeWorkgroupStorageSize,
      maxComputeWorkgroupsPerDimension: i.maxComputeWorkgroupsPerDimension,
      maxStorageBufferBindingSize: i.maxStorageBufferBindingSize,
      maxBufferSize: i.maxBufferSize,
      maxComputeWorkgroupSizeX: i.maxComputeWorkgroupSizeX,
      maxComputeInvocationsPerWorkgroup: i.maxComputeInvocationsPerWorkgroup,
    }),
    e.requestDevice(t)
  );
}
async function qm(n, e, t) {
  const r = (e == null ? void 0 : e.device) ?? (await Gm()),
    i = Lp(n),
    s = new Vm(i, r, t);
  return (await s.prepare(), s);
}
async function jm(n, e, t) {
  return fetch(n)
    .then((r) => r.arrayBuffer())
    .then((r) => qm(r, e, t));
}
function Xm(n) {
  return new Worker("./generateMeshBVH.worker-CyBcHuyF.js", {
    name: n == null ? void 0 : n.name,
  });
}
class Ym {
  constructor() {
    w(this, "worker", new Xm());
    w(this, "running", !1);
  }
  generate(e, t = {}) {
    const r = this.worker;
    return r
      ? this.running
        ? Promise.reject(new Error("BVHWorker: busy"))
        : ((this.running = !0),
          new Promise((s, a) => {
            ((r.onerror = (c) => a(new Error(`BVHWorker: ${c.message}`))),
              (r.onmessage = ({ data: c }) => {
                var l, d;
                if (c.error) a(new Error(c.error));
                else if (c.serialized) {
                  const { serialized: p, position: f } = c,
                    h = Or.deserialize(p, e, { setIndex: !1 });
                  ((e.attributes.position.array = f),
                    p.index &&
                      (e.index
                        ? (e.index.array = p.index)
                        : e.setIndex(new Zt(p.index, 1))),
                    (e.boundingBox = h.getBoundingBox(new Ya())),
                    (l = t.onProgress) == null || l.call(t, c.progress),
                    s(h));
                } else (d = t.onProgress) == null || d.call(t, c.progress);
              }));
            const o = e.index ? e.index.array : null,
              u = e.attributes.position.array;
            r.postMessage(
              {
                index: o,
                position: u,
                options: {
                  ...t,
                  onProgress: null,
                  includedProgressCallback: !!t.onProgress,
                  groups: [...e.groups],
                },
              },
              [u, ...(o ? [o] : [])].map((c) => c.buffer),
            );
          }).finally(() => {
            this.running = !1;
          }))
      : Promise.reject(new Error("BVHWorker: disposed"));
  }
  dispose() {
    var e;
    ((e = this.worker) == null || e.terminate(), (this.worker = null));
  }
}
const { wgslTagFn: ze, contextProxyFn: _o } = pd;
function ug(n, e) {
  const t = e ?? { thickness: 0, forward: 0, strength: 0, shape: "flat" },
    r = Math.max(0, t.thickness),
    i = Math.min(1, Math.max(0, t.forward)),
    s = Math.max(0, t.strength),
    a = t.shape === "round" ? 1 : 0,
    o = n.sheenColor,
    u =
      n.sheen === 0 &&
      o.r === r &&
      o.g === i &&
      o.b === s &&
      n.sheenRoughness === a;
  return ((n.sheen = 0), o.setRGB(r, i, s), (n.sheenRoughness = a), !u);
}
const Km = 11,
  Qm = 3,
  $o = ze`
	fn leafIs( surf: SurfaceRecord ) -> bool {

		return surf.sheen == 0.0 && surf.sheenColor.b > 0.0;

	}
`,
  Ga = ze`
	fn leafRound( surf: SurfaceRecord ) -> bool {

		return surf.sheenRoughness > 0.75;

	}
`,
  Kl = ze`
	fn leafGathers( surf: SurfaceRecord ) -> f32 {

		return select( 1.0, 1.5708, ${Ga}( surf ) );

	}
`,
  To = ze`
	fn leafThrough( surf: SurfaceRecord ) -> vec3f {

		let r = clamp( surf.color, vec3f( 0.004 ), vec3f( 0.96 ) );
		let r2 = r * r;
		let b = ( 1.0 / r - r ) * 0.5;
		let e = exp( min( b * surf.sheenColor.r, vec3f( 30.0 ) ) );
		let through = ( 1.0 - r2 ) / ( e - r2 / e ) * surf.sheenColor.b;
		let most = max( vec3f( 0.98 ) - surf.color, vec3f( 0.0 ) ) / ${Kl}( surf );
		return min( through, most );

	}
`,
  Ql = ze`
	fn leafPhase( mu: f32 ) -> f32 {

		let g = 0.55;
		return ( 1.0 - g * g ) / ( 4.0 * 3.141592653589793 ) /
			pow( max( 1.0 + g * g - 2.0 * g * mu, 1e-4 ), 1.5 );

	}
`,
  Zm = ze`
	fn leafThroughLight( wo: vec3f, wi: vec3f, forward: f32, round: bool ) -> f32 {

		let lobe = ( 1.0 - forward ) / 3.141592653589793 +
			forward * 2.0 * ${Ql}( - dot( wo, wi ) );
		if ( round ) {

			return lobe * 0.785 * 0.5 * ( 1.0 - dot( wo, wi ) );

		}

		return lobe * max( - wi.z, 0.0 );

	}
`,
  Jm = ze`
	fn leafThroughPdf( wo: vec3f, wi: vec3f, forward: f32, round: bool ) -> f32 {

		let pi = 3.141592653589793;
		var spread = select( 0.0, - wi.z / pi, wi.z < 0.0 );
		if ( round ) {

			spread = ( 1.0 - dot( wo, wi ) ) / ( 4.0 * pi );

		}

		return ( 1.0 - forward ) * spread + forward * ${Ql}( - dot( wo, wi ) );

	}
`,
  So = ze`
	fn leafAround( d: vec3f, cosTheta: f32, phi: f32 ) -> vec3f {

		let s = select( sign( d.z ), 1.0, d.z == 0.0 );
		let a = - 1.0 / ( s + d.z );
		let b = d.x * d.y * a;
		let b1 = vec3f( 1.0 + s * d.x * d.x * a, s * b, - s * d.x );
		let b2 = vec3f( b, s + d.y * d.y * a, - d.y );
		let sinTheta = sqrt( max( 0.0, 1.0 - cosTheta * cosTheta ) );
		return normalize( sinTheta * cos( phi ) * b1 + sinTheta * sin( phi ) * b2 + cosTheta * d );

	}
`,
  eg = ze`
	fn leafThroughDirection( wo: vec3f, forward: f32, round: bool, pick: f32, uv: vec2f ) -> vec3f {

		let pi = 3.141592653589793;
		let phi = 2.0 * pi * uv.y;
		if ( pick < forward ) {

			let g = 0.55;
			let sqr = ( 1.0 - g * g ) / ( 1.0 - g + 2.0 * g * uv.x );
			let cosTheta = clamp( ( 1.0 + g * g - sqr * sqr ) / ( 2.0 * g ), - 1.0, 1.0 );
			return ${So}( - wo, cosTheta, phi );

		}

		if ( round ) {

			let cosTheta = clamp( 1.0 - 2.0 * sqrt( max( 1.0 - uv.x, 0.0 ) ), - 1.0, 1.0 );
			return ${So}( wo, cosTheta, phi );

		}

		let r = sqrt( uv.x );
		return vec3f( r * cos( phi ), r * sin( phi ), - sqrt( max( 0.0, 1.0 - uv.x ) ) );

	}
`,
  Io = ze`
	fn leafShare( surf: SurfaceRecord, through: vec3f ) -> f32 {

		let w = vec3f( 0.2126, 0.7152, 0.0722 );
		let t = dot( through, w ) * ${Kl}( surf );
		return clamp( t / max( t + dot( surf.color, w ) + 0.04, 1e-4 ), 0.0, 0.9 );

	}
`;
class Rs {
  constructor(e) {
    w(this, "initialized", !1);
    w(this, "data", null);
    this.stock = e;
  }
  static on(e) {
    const t = e,
      r = new Rs(t.material);
    return (t.setMaterial(r), r);
  }
  init(e) {
    this.stock.initialized ||
      (this.stock.init(e), (this.stock.initialized = !0));
  }
  getData() {
    if (this.data) return this.data;
    const { bsdfSample: e, bsdfEvalPdf: t } = this.stock.getData(),
      r = _o("random.rand1", Fa.rand1),
      i = _o("random.rand2", Fa.rand2),
      s = ze`
			fn leafBsdfEvalPdf( worldWo: vec3f, worldWi: vec3f, surf: SurfaceRecord ) -> ScatterRecord {

				var result = ${t}( worldWo, worldWi, surf );
				if ( ! ${$o}( surf ) ) {

					return result;

				}

				let wo = normalize( surf.normalInvBasis * worldWo );
				let wi = normalize( surf.normalInvBasis * worldWi );
				let through = ${To}( surf );
				let share = ${Io}( surf, through );
				let forward = clamp( surf.sheenColor.g, 0.0, 1.0 );
				let round = ${Ga}( surf );
				result.pdf = ( 1.0 - share ) * result.pdf + share * ${Jm}( wo, wi, forward, round );
				result.color += through * ${Zm}( wo, wi, forward, round );

				// (Light let through a leaf is scattered there: the leaf is what's seen, not
				// looked through to what's behind it.)
				if ( wi.z < 0.0 ) {

					result.isTransmissive = false;

				}

				return result;

			}
		`,
      a = ze`
			fn leafBsdfSample( worldWo: vec3f, surf: SurfaceRecord ) -> ScatterRecord {

				if ( ! ${$o}( surf ) ) {

					return ${e}( worldWo, surf );

				}

				let through = ${To}( surf );
				let share = ${Io}( surf, through );
				let pick = ${r}( ${Km}u );
				if ( pick >= share ) {

					let own = ${e}( worldWo, surf );

					// (None, or a singular event: as the material has it.)
					if ( own.pdf <= 0.0 || own.pdf > 1e5 ) {

						return own;

					}

					return ${s}( worldWo, own.direction, surf );

				}

				let wo = normalize( surf.normalInvBasis * worldWo );
				let forward = clamp( surf.sheenColor.g, 0.0, 1.0 );
				let wi = ${eg}( wo, forward, ${Ga}( surf ), pick / share, ${i}( ${Qm}u ) );
				return ${s}( worldWo, normalize( surf.normalBasis * wi ), surf );

			}
		`;
    return ((this.data = { bsdfSample: a, bsdfEvalPdf: s }), this.data);
  }
}
class qa {
  constructor(e, t, r, i) {
    w(this, "canvas");
    w(this, "shown", !1);
    w(this, "overlay", null);
    w(this, "tracer");
    w(this, "denoiser");
    w(this, "observer");
    w(this, "camera", null);
    w(this, "ready", !1);
    w(this, "building", 0);
    w(this, "samples", 0);
    w(this, "finished", !1);
    w(this, "disposed", !1);
    w(this, "showAfter");
    w(this, "buildStart", 0);
    w(this, "buildMs", 0);
    w(this, "runStart", performance.now());
    w(this, "of");
    w(this, "intoTexture");
    w(this, "shownAt", 0);
    ((this.renderer = e),
      (this.status = i),
      (this.canvas = e.domElement),
      (this.of = r.samples ?? 128),
      (this.showAfter = r.showAfter ?? 6),
      (this.intoTexture = t === null),
      t &&
        Object.assign(this.canvas.style, {
          position: "absolute",
          inset: "0",
          width: "100%",
          height: "100%",
          display: "block",
          pointerEvents: "none",
          opacity: "0",
        }),
      t == null || t.appendChild(this.canvas));
    const s = new Sp(e);
    ((this.tracer = s),
      r.leaves && Rs.on(s),
      (s.maxSamples = this.of),
      (s.minSamples = 1),
      (s.renderDelay = 0),
      (s.fadeDuration = 0),
      (s.dynamicLowRes = !1),
      (s.maxBounces = r.bounces ?? 5),
      (s.targetFrameTime = r.frameTime ?? 14),
      (s.filterGlossyFactor = 0.5),
      s.setBVHWorker(Ym),
      this.intoTexture && (s.renderToCanvas = !1),
      (this.denoiser =
        r.denoise === !1
          ? null
          : new Cp({
              initUNetFromURL: jm,
              auxWeightsUrl: Hc("denoise/rt_hdr_alb_nrm.tza"),
            })),
      this.denoiser && s.setDenoiser(this.denoiser),
      s.addEventListener(
        "progress",
        ({ stage: o, samples: u, progress: c }) => {
          if (this.disposed || !this.ready) {
            o === "building" &&
              this.report({
                stage: "building",
                samples: 0,
                of: this.of,
                progress: c ?? 0,
              });
            return;
          }
          o === "denoising"
            ? this.report({
                stage: "denoising",
                samples: this.samples,
                of: this.of,
              })
            : u &&
              ((this.samples = u.avg),
              this.report({
                stage: "tracing",
                samples: u.avg,
                of: this.of,
                rate: u.samplesPerSecond,
              }));
        },
      ),
      s.addEventListener("complete", () => {
        this.disposed ||
          !this.ready ||
          ((this.finished = !0),
          this.report({ stage: "done", samples: this.of, of: this.of }));
      }));
    const a = () => {
      if (t) {
        const o = t.clientWidth || 1,
          u = t.clientHeight || 1;
        e.setSize(o, u, !1);
      }
      this.ready && this.restart();
    };
    ((this.observer = new ResizeObserver(a)),
      this.observer.observe(t ?? e.domElement),
      t && a());
  }
  static onRenderer(e, t, r) {
    const { isWebGPUBackend: i } = e.backend;
    return i ? new qa(e, null, t, r) : null;
  }
  get texture() {
    return (
      (this.finished && this.denoiser ? this.denoiser.texture : null) ??
      this.tracer.target
    );
  }
  get cover() {
    return this.tracer.target;
  }
  get mix() {
    return this.shown
      ? Math.min(1, (performance.now() - this.shownAt) / 600)
      : 0;
  }
  report(e) {
    const t = this.renderer.getDrawingBufferSize(new $e());
    this.status({
      ...e,
      width: t.x,
      height: t.y,
      bounces: this.tracer.maxBounces,
      buildMs: this.buildMs || void 0,
      seconds: (performance.now() - this.runStart) / 1e3,
    });
  }
  static async create(e, t, r) {
    if (!navigator.gpu) return null;
    const i = new Ac({
      antialias: !1,
      powerPreference: "high-performance",
      trackTimestamp: !0,
      requiredLimits: await Nc("high-performance"),
    });
    ((i.toneMapping = Fc),
      (i.toneMappingExposure = t.exposure ?? 1),
      i.setPixelRatio(Math.min(window.devicePixelRatio, t.maxPixelRatio ?? 2)),
      await i.init());
    const { isWebGPUBackend: s } = i.backend;
    return s ? new qa(i, e, t, r) : (i.dispose(), null);
  }
  async setScene(e, t) {
    const r = ++this.building;
    ((this.ready = !1),
      this.hide(),
      (this.camera = t),
      this.tracer.cancelSceneAsync(),
      (this.buildStart = performance.now()),
      (this.buildMs = 0),
      this.report({ stage: "building", samples: 0, of: this.of, progress: 0 }));
    try {
      await this.tracer.setSceneAsync(e, t);
    } catch (i) {
      if (r !== this.building || this.disposed) return;
      this.report({
        stage: "failed",
        samples: 0,
        of: this.of,
        detail: i instanceof Error ? i.message : String(i),
      });
      return;
    }
    r !== this.building ||
      this.disposed ||
      ((this.ready = !0),
      (this.buildMs = performance.now() - this.buildStart),
      this.restart());
  }
  changed(e) {
    this.ready &&
      (e.materials && this.tracer.updateMaterials(),
      e.lights && this.tracer.updateLights(),
      e.environment && this.tracer.updateEnvironment(),
      this.restart());
  }
  frame(e) {
    if (!(!this.ready || this.disposed)) {
      if (e) {
        this.restart();
        return;
      }
      if (
        (this.tracer.renderSample(),
        this.overlay && this.camera && !this.intoTexture)
      ) {
        const t = this.renderer,
          r = t.autoClear;
        ((t.autoClear = !1),
          t.clearDepth(),
          t.render(this.overlay, this.camera),
          (t.autoClear = r));
      }
      !this.shown &&
        (this.samples >= this.showAfter || this.finished) &&
        this.show();
    }
  }
  restart() {
    (this.hide(),
      (this.runStart = performance.now()),
      (this.samples = 0),
      (this.finished = !1),
      this.camera ? this.tracer.updateCamera() : this.tracer.reset());
  }
  show() {
    ((this.shown = !0),
      (this.shownAt = performance.now()),
      !this.intoTexture &&
        ((this.canvas.style.transition = "opacity 0.6s ease"),
        (this.canvas.style.opacity = "1")));
  }
  hide() {
    this.shown &&
      ((this.shown = !1),
      !this.intoTexture &&
        ((this.canvas.style.transition = "none"),
        (this.canvas.style.opacity = "0")));
  }
  async dispose() {
    if (
      ((this.disposed = !0),
      this.building++,
      this.observer.disconnect(),
      this.tracer.cancelSceneAsync(),
      this.intoTexture)
    ) {
      this.tracer.dispose();
      return;
    }
    this.canvas.remove();
    const e = this.renderer.backend.device;
    try {
      await (e == null ? void 0 : e.queue.onSubmittedWorkDone());
    } catch {}
    (await new Promise((t) => setTimeout(t, 250)),
      this.tracer.dispose(),
      this.renderer.dispose());
  }
}
export { qa as P, Bp as a, ug as s };
