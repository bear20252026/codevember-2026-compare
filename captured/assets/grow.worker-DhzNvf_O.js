var ex = Object.defineProperty;
var sx = (ze, is, _n) => is in ze ? ex(ze, is, {
    enumerable: !0,
    configurable: !0,
    writable: !0,
    value: _n
}) : ze[is] = _n;
var q = (ze, is, _n) => sx(ze, typeof is != "symbol" ? is + "" : is, _n);
(function() {
    "use strict";
    /**
     * @license
     * Copyright 2010-2026 Three.js Authors
     * SPDX-License-Identifier: MIT
     */
    const ze = "187",
        xi = "",
        ye = "srgb",
        ja = "srgb-linear",
        tc = "linear",
        Fn = "srgb",
        Or = "",
        ec = "rg",
        vu = "ga",
        sc = {
            TEXTURE_COMPARE: "depthTextureCompare"
        },
        Hs = {
            NONE: 0,
            SHARED: 1,
            FULL: 2
        };

    function bu(r) {
        for (let t = r.length - 1; t >= 0; --t)
            if (r[t] >= 65535) return !0;
        return !1
    }

    function nc(r) {
        return document.createElementNS("http://www.w3.org/1999/xhtml", r)
    }
    const ic = {};

    function Dr(...r) {
        const t = "THREE." + r.shift();
        console.log(t, ...r)
    }

    function rc(r) {
        const t = r[0];
        if (typeof t == "string" && t.startsWith("TSL:")) {
            const e = r[1];
            e && e.isStackTrace ? r[0] += " " + e.getLocation() : r[1] = 'Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'
        }
        return r
    }

    function tt(...r) {
        r = rc(r);
        const t = "THREE." + r.shift();
        {
            const e = r[0];
            e && e.isStackTrace ? console.warn(e.getError(t)) : console.warn(t, ...r)
        }
    }

    function it(...r) {
        r = rc(r);
        const t = "THREE." + r.shift();
        {
            const e = r[0];
            e && e.isStackTrace ? console.error(e.getError(t)) : console.error(t, ...r)
        }
    }

    function Ms(...r) {
        const t = r.join(" ");
        t in ic || (ic[t] = !0, tt(...r))
    }
    class rs {
        addEventListener(t, e) {
            this._listeners === void 0 && (this._listeners = {});
            const s = this._listeners;
            s[t] === void 0 && (s[t] = []), s[t].indexOf(e) === -1 && s[t].push(e)
        }
        hasEventListener(t, e) {
            const s = this._listeners;
            return s === void 0 ? !1 : s[t] !== void 0 && s[t].indexOf(e) !== -1
        }
        removeEventListener(t, e) {
            const s = this._listeners;
            if (s === void 0) return;
            const n = s[t];
            if (n !== void 0) {
                const i = n.indexOf(e);
                i !== -1 && n.splice(i, 1)
            }
        }
        dispatchEvent(t) {
            const e = this._listeners;
            if (e === void 0) return;
            const s = e[t.type];
            if (s !== void 0) {
                t.target = this;
                const n = s.slice(0);
                for (let i = 0, o = n.length; i < o; i++) n[i].call(this, t);
                t.target = null
            }
        }
    }
    const Bt = ["00", "01", "02", "03", "04", "05", "06", "07", "08", "09", "0a", "0b", "0c", "0d", "0e", "0f", "10", "11", "12", "13", "14", "15", "16", "17", "18", "19", "1a", "1b", "1c", "1d", "1e", "1f", "20", "21", "22", "23", "24", "25", "26", "27", "28", "29", "2a", "2b", "2c", "2d", "2e", "2f", "30", "31", "32", "33", "34", "35", "36", "37", "38", "39", "3a", "3b", "3c", "3d", "3e", "3f", "40", "41", "42", "43", "44", "45", "46", "47", "48", "49", "4a", "4b", "4c", "4d", "4e", "4f", "50", "51", "52", "53", "54", "55", "56", "57", "58", "59", "5a", "5b", "5c", "5d", "5e", "5f", "60", "61", "62", "63", "64", "65", "66", "67", "68", "69", "6a", "6b", "6c", "6d", "6e", "6f", "70", "71", "72", "73", "74", "75", "76", "77", "78", "79", "7a", "7b", "7c", "7d", "7e", "7f", "80", "81", "82", "83", "84", "85", "86", "87", "88", "89", "8a", "8b", "8c", "8d", "8e", "8f", "90", "91", "92", "93", "94", "95", "96", "97", "98", "99", "9a", "9b", "9c", "9d", "9e", "9f", "a0", "a1", "a2", "a3", "a4", "a5", "a6", "a7", "a8", "a9", "aa", "ab", "ac", "ad", "ae", "af", "b0", "b1", "b2", "b3", "b4", "b5", "b6", "b7", "b8", "b9", "ba", "bb", "bc", "bd", "be", "bf", "c0", "c1", "c2", "c3", "c4", "c5", "c6", "c7", "c8", "c9", "ca", "cb", "cc", "cd", "ce", "cf", "d0", "d1", "d2", "d3", "d4", "d5", "d6", "d7", "d8", "d9", "da", "db", "dc", "dd", "de", "df", "e0", "e1", "e2", "e3", "e4", "e5", "e6", "e7", "e8", "e9", "ea", "eb", "ec", "ed", "ee", "ef", "f0", "f1", "f2", "f3", "f4", "f5", "f6", "f7", "f8", "f9", "fa", "fb", "fc", "fd", "fe", "ff"],
        kr = Math.PI / 180,
        Ur = 180 / Math.PI;

    function os() {
        const r = Math.random() * 4294967295 | 0,
            t = Math.random() * 4294967295 | 0,
            e = Math.random() * 4294967295 | 0,
            s = Math.random() * 4294967295 | 0;
        return (Bt[r & 255] + Bt[r >> 8 & 255] + Bt[r >> 16 & 255] + Bt[r >> 24 & 255] + "-" + Bt[t & 255] + Bt[t >> 8 & 255] + "-" + Bt[t >> 16 & 15 | 64] + Bt[t >> 24 & 255] + "-" + Bt[e & 63 | 128] + Bt[e >> 8 & 255] + "-" + Bt[e >> 16 & 255] + Bt[e >> 24 & 255] + Bt[s & 255] + Bt[s >> 8 & 255] + Bt[s >> 16 & 255] + Bt[s >> 24 & 255]).toLowerCase()
    }

    function K(r, t, e) {
        return Math.max(t, Math.min(e, r))
    }

    function zu(r, t) {
        return (r % t + t) % t
    }

    function Wr(r, t, e) {
        return (1 - e) * r + e * t
    }

    function wi(r) {
        switch (r.constructor) {
            case Uint32Array:
                return 4294967295;
            case Uint16Array:
                return 65535;
            case Uint8Array:
            case Uint8ClampedArray:
                return 255;
            case Int32Array:
                return 2147483647;
            case Int16Array:
                return 32767;
            case Int8Array:
                return 127;
            default:
                return
        }
    }

    function oc(r, t) {
        if (t.constructor === Float32Array) return r;
        const e = wi(t);
        if (e === void 0) throw new Error("THREE.MathUtils: Invalid component type.");
        return Math.max(r / e, -1)
    }

    function ac(r, t) {
        if (t.constructor === Float32Array) return r;
        const e = wi(t);
        if (e === void 0) throw new Error("THREE.MathUtils: Invalid component type.");
        return Math.round(r * e)
    }
    const Ya = class Ya {
        constructor(t = 0, e = 0) {
            this.x = t, this.y = e
        }
        get width() {
            return this.x
        }
        set width(t) {
            this.x = t
        }
        get height() {
            return this.y
        }
        set height(t) {
            this.y = t
        }
        set(t, e) {
            return this.x = t, this.y = e, this
        }
        setScalar(t) {
            return this.x = t, this.y = t, this
        }
        setX(t) {
            return this.x = t, this
        }
        setY(t) {
            return this.y = t, this
        }
        setComponent(t, e) {
            switch (t) {
                case 0:
                    this.x = e;
                    break;
                case 1:
                    this.y = e;
                    break;
                default:
                    throw new Error("THREE.Vector2: index is out of range: " + t)
            }
            return this
        }
        getComponent(t) {
            switch (t) {
                case 0:
                    return this.x;
                case 1:
                    return this.y;
                default:
                    throw new Error("THREE.Vector2: index is out of range: " + t)
            }
        }
        clone() {
            return new this.constructor(this.x, this.y)
        }
        copy(t) {
            return this.x = t.x, this.y = t.y, this
        }
        add(t) {
            return this.x += t.x, this.y += t.y, this
        }
        addScalar(t) {
            return this.x += t, this.y += t, this
        }
        addVectors(t, e) {
            return this.x = t.x + e.x, this.y = t.y + e.y, this
        }
        addScaledVector(t, e) {
            return this.x += t.x * e, this.y += t.y * e, this
        }
        sub(t) {
            return this.x -= t.x, this.y -= t.y, this
        }
        subScalar(t) {
            return this.x -= t, this.y -= t, this
        }
        subVectors(t, e) {
            return this.x = t.x - e.x, this.y = t.y - e.y, this
        }
        multiply(t) {
            return this.x *= t.x, this.y *= t.y, this
        }
        multiplyScalar(t) {
            return this.x *= t, this.y *= t, this
        }
        divide(t) {
            return this.x /= t.x, this.y /= t.y, this
        }
        divideScalar(t) {
            return this.multiplyScalar(1 / t)
        }
        applyMatrix3(t) {
            const e = this.x,
                s = this.y,
                n = t.elements;
            return this.x = n[0] * e + n[3] * s + n[6], this.y = n[1] * e + n[4] * s + n[7], this
        }
        min(t) {
            return this.x = Math.min(this.x, t.x), this.y = Math.min(this.y, t.y), this
        }
        max(t) {
            return this.x = Math.max(this.x, t.x), this.y = Math.max(this.y, t.y), this
        }
        clamp(t, e) {
            return this.x = K(this.x, t.x, e.x), this.y = K(this.y, t.y, e.y), this
        }
        clampScalar(t, e) {
            return this.x = K(this.x, t, e), this.y = K(this.y, t, e), this
        }
        clampLength(t, e) {
            const s = this.length();
            return this.divideScalar(s || 1).multiplyScalar(K(s, t, e))
        }
        floor() {
            return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this
        }
        ceil() {
            return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this
        }
        round() {
            return this.x = Math.round(this.x), this.y = Math.round(this.y), this
        }
        roundToZero() {
            return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this
        }
        negate() {
            return this.x = -this.x, this.y = -this.y, this
        }
        dot(t) {
            return this.x * t.x + this.y * t.y
        }
        cross(t) {
            return this.x * t.y - this.y * t.x
        }
        lengthSq() {
            return this.x * this.x + this.y * this.y
        }
        length() {
            return Math.sqrt(this.x * this.x + this.y * this.y)
        }
        manhattanLength() {
            return Math.abs(this.x) + Math.abs(this.y)
        }
        normalize() {
            return this.divideScalar(this.length() || 1)
        }
        angle() {
            return Math.atan2(-this.y, -this.x) + Math.PI
        }
        angleTo(t) {
            const e = Math.sqrt(this.lengthSq() * t.lengthSq());
            if (e === 0) return Math.PI / 2;
            const s = this.dot(t) / e;
            return Math.acos(K(s, -1, 1))
        }
        distanceTo(t) {
            return Math.sqrt(this.distanceToSquared(t))
        }
        distanceToSquared(t) {
            const e = this.x - t.x,
                s = this.y - t.y;
            return e * e + s * s
        }
        manhattanDistanceTo(t) {
            return Math.abs(this.x - t.x) + Math.abs(this.y - t.y)
        }
        setLength(t) {
            return this.normalize().multiplyScalar(t)
        }
        lerp(t, e) {
            return this.x += (t.x - this.x) * e, this.y += (t.y - this.y) * e, this
        }
        lerpVectors(t, e, s) {
            return this.x = t.x + (e.x - t.x) * s, this.y = t.y + (e.y - t.y) * s, this
        }
        equals(t) {
            return t.x === this.x && t.y === this.y
        }
        fromArray(t, e = 0) {
            return this.x = t[e], this.y = t[e + 1], this
        }
        toArray(t = [], e = 0) {
            return t[e] = this.x, t[e + 1] = this.y, t
        }
        fromBufferAttribute(t, e) {
            return this.x = t.getX(e), this.y = t.getY(e), this
        }
        rotateAround(t, e) {
            const s = Math.cos(e),
                n = Math.sin(e),
                i = this.x - t.x,
                o = this.y - t.y;
            return this.x = i * s - o * n + t.x, this.y = i * n + o * s + t.y, this
        }
        random() {
            return this.x = Math.random(), this.y = Math.random(), this
        }*[Symbol.iterator]() {
            yield this.x, yield this.y
        }
    };
    Ya.prototype.isVector2 = !0;
    let j = Ya;
    class Zt {
        constructor(t = 0, e = 0, s = 0, n = 1) {
            this.isQuaternion = !0, this._x = t, this._y = e, this._z = s, this._w = n
        }
        static slerpFlat(t, e, s, n, i, o, a) {
            let c = s[n + 0],
                h = s[n + 1],
                l = s[n + 2],
                d = s[n + 3],
                u = i[o + 0],
                p = i[o + 1],
                f = i[o + 2],
                m = i[o + 3];
            if (d !== m || c !== u || h !== p || l !== f) {
                let y = c * u + h * p + l * f + d * m;
                y < 0 && (u = -u, p = -p, f = -f, m = -m, y = -y);
                let x = 1 - a;
                if (y < .9995) {
                    const g = Math.acos(y),
                        w = Math.sin(g);
                    x = Math.sin(x * g) / w, a = Math.sin(a * g) / w, c = c * x + u * a, h = h * x + p * a, l = l * x + f * a, d = d * x + m * a
                } else {
                    c = c * x + u * a, h = h * x + p * a, l = l * x + f * a, d = d * x + m * a;
                    const g = 1 / Math.sqrt(c * c + h * h + l * l + d * d);
                    c *= g, h *= g, l *= g, d *= g
                }
            }
            t[e] = c, t[e + 1] = h, t[e + 2] = l, t[e + 3] = d
        }
        static multiplyQuaternionsFlat(t, e, s, n, i, o) {
            const a = s[n],
                c = s[n + 1],
                h = s[n + 2],
                l = s[n + 3],
                d = i[o],
                u = i[o + 1],
                p = i[o + 2],
                f = i[o + 3];
            return t[e] = a * f + l * d + c * p - h * u, t[e + 1] = c * f + l * u + h * d - a * p, t[e + 2] = h * f + l * p + a * u - c * d, t[e + 3] = l * f - a * d - c * u - h * p, t
        }
        get x() {
            return this._x
        }
        set x(t) {
            this._x = t, this._onChangeCallback()
        }
        get y() {
            return this._y
        }
        set y(t) {
            this._y = t, this._onChangeCallback()
        }
        get z() {
            return this._z
        }
        set z(t) {
            this._z = t, this._onChangeCallback()
        }
        get w() {
            return this._w
        }
        set w(t) {
            this._w = t, this._onChangeCallback()
        }
        set(t, e, s, n) {
            return this._x = t, this._y = e, this._z = s, this._w = n, this._onChangeCallback(), this
        }
        clone() {
            return new this.constructor(this._x, this._y, this._z, this._w)
        }
        copy(t) {
            return this._x = t.x, this._y = t.y, this._z = t.z, this._w = t.w, this._onChangeCallback(), this
        }
        setFromEuler(t, e = !0) {
            const s = t._x,
                n = t._y,
                i = t._z,
                o = t._order,
                a = Math.cos,
                c = Math.sin,
                h = a(s / 2),
                l = a(n / 2),
                d = a(i / 2),
                u = c(s / 2),
                p = c(n / 2),
                f = c(i / 2);
            switch (o) {
                case "XYZ":
                    this._x = u * l * d + h * p * f, this._y = h * p * d - u * l * f, this._z = h * l * f + u * p * d, this._w = h * l * d - u * p * f;
                    break;
                case "YXZ":
                    this._x = u * l * d + h * p * f, this._y = h * p * d - u * l * f, this._z = h * l * f - u * p * d, this._w = h * l * d + u * p * f;
                    break;
                case "ZXY":
                    this._x = u * l * d - h * p * f, this._y = h * p * d + u * l * f, this._z = h * l * f + u * p * d, this._w = h * l * d - u * p * f;
                    break;
                case "ZYX":
                    this._x = u * l * d - h * p * f, this._y = h * p * d + u * l * f, this._z = h * l * f - u * p * d, this._w = h * l * d + u * p * f;
                    break;
                case "YZX":
                    this._x = u * l * d + h * p * f, this._y = h * p * d + u * l * f, this._z = h * l * f - u * p * d, this._w = h * l * d - u * p * f;
                    break;
                case "XZY":
                    this._x = u * l * d - h * p * f, this._y = h * p * d - u * l * f, this._z = h * l * f + u * p * d, this._w = h * l * d + u * p * f;
                    break;
                default:
                    tt("Quaternion: .setFromEuler() encountered an unknown order: " + o)
            }
            return e === !0 && this._onChangeCallback(), this
        }
        setFromAxisAngle(t, e) {
            const s = e / 2,
                n = Math.sin(s);
            return this._x = t.x * n, this._y = t.y * n, this._z = t.z * n, this._w = Math.cos(s), this._onChangeCallback(), this
        }
        setFromRotationMatrix(t) {
            const e = t.elements,
                s = e[0],
                n = e[4],
                i = e[8],
                o = e[1],
                a = e[5],
                c = e[9],
                h = e[2],
                l = e[6],
                d = e[10],
                u = s + a + d;
            if (u > 0) {
                const p = .5 / Math.sqrt(u + 1);
                this._w = .25 / p, this._x = (l - c) * p, this._y = (i - h) * p, this._z = (o - n) * p
            } else if (s > a && s > d) {
                const p = 2 * Math.sqrt(1 + s - a - d);
                this._w = (l - c) / p, this._x = .25 * p, this._y = (n + o) / p, this._z = (i + h) / p
            } else if (a > d) {
                const p = 2 * Math.sqrt(1 + a - s - d);
                this._w = (i - h) / p, this._x = (n + o) / p, this._y = .25 * p, this._z = (c + l) / p
            } else {
                const p = 2 * Math.sqrt(1 + d - s - a);
                this._w = (o - n) / p, this._x = (i + h) / p, this._y = (c + l) / p, this._z = .25 * p
            }
            return this._onChangeCallback(), this
        }
        setFromUnitVectors(t, e) {
            let s = t.dot(e) + 1;
            return s < 1e-8 ? (s = 0, Math.abs(t.x) > Math.abs(t.z) ? (this._x = -t.y, this._y = t.x, this._z = 0, this._w = s) : (this._x = 0, this._y = -t.z, this._z = t.y, this._w = s)) : (this._x = t.y * e.z - t.z * e.y, this._y = t.z * e.x - t.x * e.z, this._z = t.x * e.y - t.y * e.x, this._w = s), this.normalize()
        }
        angleTo(t) {
            return 2 * Math.acos(Math.abs(K(this.dot(t), -1, 1)))
        }
        rotateTowards(t, e) {
            const s = this.angleTo(t);
            if (s === 0) return this;
            const n = Math.min(1, e / s);
            return this.slerp(t, n), this
        }
        identity() {
            return this.set(0, 0, 0, 1)
        }
        invert() {
            return this.conjugate()
        }
        conjugate() {
            return this._x *= -1, this._y *= -1, this._z *= -1, this._onChangeCallback(), this
        }
        dot(t) {
            return this._x * t._x + this._y * t._y + this._z * t._z + this._w * t._w
        }
        lengthSq() {
            return this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w
        }
        length() {
            return Math.sqrt(this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w)
        }
        normalize() {
            let t = this.length();
            return t === 0 ? (this._x = 0, this._y = 0, this._z = 0, this._w = 1) : (t = 1 / t, this._x = this._x * t, this._y = this._y * t, this._z = this._z * t, this._w = this._w * t), this._onChangeCallback(), this
        }
        multiply(t) {
            return this.multiplyQuaternions(this, t)
        }
        premultiply(t) {
            return this.multiplyQuaternions(t, this)
        }
        multiplyQuaternions(t, e) {
            const s = t._x,
                n = t._y,
                i = t._z,
                o = t._w,
                a = e._x,
                c = e._y,
                h = e._z,
                l = e._w;
            return this._x = s * l + o * a + n * h - i * c, this._y = n * l + o * c + i * a - s * h, this._z = i * l + o * h + s * c - n * a, this._w = o * l - s * a - n * c - i * h, this._onChangeCallback(), this
        }
        slerp(t, e) {
            let s = t._x,
                n = t._y,
                i = t._z,
                o = t._w,
                a = this.dot(t);
            a < 0 && (s = -s, n = -n, i = -i, o = -o, a = -a);
            let c = 1 - e;
            if (a < .9995) {
                const h = Math.acos(a),
                    l = Math.sin(h);
                c = Math.sin(c * h) / l, e = Math.sin(e * h) / l, this._x = this._x * c + s * e, this._y = this._y * c + n * e, this._z = this._z * c + i * e, this._w = this._w * c + o * e, this._onChangeCallback()
            } else this._x = this._x * c + s * e, this._y = this._y * c + n * e, this._z = this._z * c + i * e, this._w = this._w * c + o * e, this.normalize();
            return this
        }
        slerpQuaternions(t, e, s) {
            return this.copy(t).slerp(e, s)
        }
        random() {
            const t = 2 * Math.PI * Math.random(),
                e = 2 * Math.PI * Math.random(),
                s = Math.random(),
                n = Math.sqrt(1 - s),
                i = Math.sqrt(s);
            return this.set(n * Math.sin(t), n * Math.cos(t), i * Math.sin(e), i * Math.cos(e))
        }
        equals(t) {
            return t._x === this._x && t._y === this._y && t._z === this._z && t._w === this._w
        }
        fromArray(t, e = 0) {
            return this._x = t[e], this._y = t[e + 1], this._z = t[e + 2], this._w = t[e + 3], this._onChangeCallback(), this
        }
        toArray(t = [], e = 0) {
            return t[e] = this._x, t[e + 1] = this._y, t[e + 2] = this._z, t[e + 3] = this._w, t
        }
        fromBufferAttribute(t, e) {
            return this._x = t.getX(e), this._y = t.getY(e), this._z = t.getZ(e), this._w = t.getW(e), this._onChangeCallback(), this
        }
        toJSON() {
            return this.toArray()
        }
        _onChange(t) {
            return this._onChangeCallback = t, this
        }
        _onChangeCallback() {}*[Symbol.iterator]() {
            yield this._x, yield this._y, yield this._z, yield this._w
        }
    }
    const Ja = class Ja {
        constructor(t = 0, e = 0, s = 0) {
            this.x = t, this.y = e, this.z = s
        }
        set(t, e, s) {
            return s === void 0 && (s = this.z), this.x = t, this.y = e, this.z = s, this
        }
        setScalar(t) {
            return this.x = t, this.y = t, this.z = t, this
        }
        setX(t) {
            return this.x = t, this
        }
        setY(t) {
            return this.y = t, this
        }
        setZ(t) {
            return this.z = t, this
        }
        setComponent(t, e) {
            switch (t) {
                case 0:
                    this.x = e;
                    break;
                case 1:
                    this.y = e;
                    break;
                case 2:
                    this.z = e;
                    break;
                default:
                    throw new Error("THREE.Vector3: index is out of range: " + t)
            }
            return this
        }
        getComponent(t) {
            switch (t) {
                case 0:
                    return this.x;
                case 1:
                    return this.y;
                case 2:
                    return this.z;
                default:
                    throw new Error("THREE.Vector3: index is out of range: " + t)
            }
        }
        clone() {
            return new this.constructor(this.x, this.y, this.z)
        }
        copy(t) {
            return this.x = t.x, this.y = t.y, this.z = t.z, this
        }
        add(t) {
            return this.x += t.x, this.y += t.y, this.z += t.z, this
        }
        addScalar(t) {
            return this.x += t, this.y += t, this.z += t, this
        }
        addVectors(t, e) {
            return this.x = t.x + e.x, this.y = t.y + e.y, this.z = t.z + e.z, this
        }
        addScaledVector(t, e) {
            return this.x += t.x * e, this.y += t.y * e, this.z += t.z * e, this
        }
        sub(t) {
            return this.x -= t.x, this.y -= t.y, this.z -= t.z, this
        }
        subScalar(t) {
            return this.x -= t, this.y -= t, this.z -= t, this
        }
        subVectors(t, e) {
            return this.x = t.x - e.x, this.y = t.y - e.y, this.z = t.z - e.z, this
        }
        multiply(t) {
            return this.x *= t.x, this.y *= t.y, this.z *= t.z, this
        }
        multiplyScalar(t) {
            return this.x *= t, this.y *= t, this.z *= t, this
        }
        multiplyVectors(t, e) {
            return this.x = t.x * e.x, this.y = t.y * e.y, this.z = t.z * e.z, this
        }
        applyEuler(t) {
            return this.applyQuaternion(cc.setFromEuler(t))
        }
        applyAxisAngle(t, e) {
            return this.applyQuaternion(cc.setFromAxisAngle(t, e))
        }
        applyMatrix3(t) {
            const e = this.x,
                s = this.y,
                n = this.z,
                i = t.elements;
            return this.x = i[0] * e + i[3] * s + i[6] * n, this.y = i[1] * e + i[4] * s + i[7] * n, this.z = i[2] * e + i[5] * s + i[8] * n, this
        }
        applyNormalMatrix(t) {
            return this.applyMatrix3(t).normalize()
        }
        applyMatrix4(t) {
            const e = this.x,
                s = this.y,
                n = this.z,
                i = t.elements,
                o = 1 / (i[3] * e + i[7] * s + i[11] * n + i[15]);
            return this.x = (i[0] * e + i[4] * s + i[8] * n + i[12]) * o, this.y = (i[1] * e + i[5] * s + i[9] * n + i[13]) * o, this.z = (i[2] * e + i[6] * s + i[10] * n + i[14]) * o, this
        }
        applyQuaternion(t) {
            const e = this.x,
                s = this.y,
                n = this.z,
                i = t.x,
                o = t.y,
                a = t.z,
                c = t.w,
                h = 2 * (o * n - a * s),
                l = 2 * (a * e - i * n),
                d = 2 * (i * s - o * e);
            return this.x = e + c * h + o * d - a * l, this.y = s + c * l + a * h - i * d, this.z = n + c * d + i * l - o * h, this
        }
        project(t) {
            return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)
        }
        unproject(t) {
            return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)
        }
        transformDirection(t) {
            const e = this.x,
                s = this.y,
                n = this.z,
                i = t.elements;
            return this.x = i[0] * e + i[4] * s + i[8] * n, this.y = i[1] * e + i[5] * s + i[9] * n, this.z = i[2] * e + i[6] * s + i[10] * n, this.normalize()
        }
        divide(t) {
            return this.x /= t.x, this.y /= t.y, this.z /= t.z, this
        }
        divideScalar(t) {
            return this.multiplyScalar(1 / t)
        }
        min(t) {
            return this.x = Math.min(this.x, t.x), this.y = Math.min(this.y, t.y), this.z = Math.min(this.z, t.z), this
        }
        max(t) {
            return this.x = Math.max(this.x, t.x), this.y = Math.max(this.y, t.y), this.z = Math.max(this.z, t.z), this
        }
        clamp(t, e) {
            return this.x = K(this.x, t.x, e.x), this.y = K(this.y, t.y, e.y), this.z = K(this.z, t.z, e.z), this
        }
        clampScalar(t, e) {
            return this.x = K(this.x, t, e), this.y = K(this.y, t, e), this.z = K(this.z, t, e), this
        }
        clampLength(t, e) {
            const s = this.length();
            return this.divideScalar(s || 1).multiplyScalar(K(s, t, e))
        }
        floor() {
            return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this.z = Math.floor(this.z), this
        }
        ceil() {
            return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this.z = Math.ceil(this.z), this
        }
        round() {
            return this.x = Math.round(this.x), this.y = Math.round(this.y), this.z = Math.round(this.z), this
        }
        roundToZero() {
            return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this.z = Math.trunc(this.z), this
        }
        negate() {
            return this.x = -this.x, this.y = -this.y, this.z = -this.z, this
        }
        dot(t) {
            return this.x * t.x + this.y * t.y + this.z * t.z
        }
        lengthSq() {
            return this.x * this.x + this.y * this.y + this.z * this.z
        }
        length() {
            return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z)
        }
        manhattanLength() {
            return Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z)
        }
        normalize() {
            return this.divideScalar(this.length() || 1)
        }
        setLength(t) {
            return this.normalize().multiplyScalar(t)
        }
        lerp(t, e) {
            return this.x += (t.x - this.x) * e, this.y += (t.y - this.y) * e, this.z += (t.z - this.z) * e, this
        }
        lerpVectors(t, e, s) {
            return this.x = t.x + (e.x - t.x) * s, this.y = t.y + (e.y - t.y) * s, this.z = t.z + (e.z - t.z) * s, this
        }
        cross(t) {
            return this.crossVectors(this, t)
        }
        crossVectors(t, e) {
            const s = t.x,
                n = t.y,
                i = t.z,
                o = e.x,
                a = e.y,
                c = e.z;
            return this.x = n * c - i * a, this.y = i * o - s * c, this.z = s * a - n * o, this
        }
        projectOnVector(t) {
            const e = t.lengthSq();
            if (e === 0) return this.set(0, 0, 0);
            const s = t.dot(this) / e;
            return this.copy(t).multiplyScalar(s)
        }
        projectOnPlane(t) {
            return Hr.copy(this).projectOnVector(t), this.sub(Hr)
        }
        reflect(t) {
            return this.sub(Hr.copy(t).multiplyScalar(2 * this.dot(t)))
        }
        angleTo(t) {
            const e = Math.sqrt(this.lengthSq() * t.lengthSq());
            if (e === 0) return Math.PI / 2;
            const s = this.dot(t) / e;
            return Math.acos(K(s, -1, 1))
        }
        distanceTo(t) {
            return Math.sqrt(this.distanceToSquared(t))
        }
        distanceToSquared(t) {
            const e = this.x - t.x,
                s = this.y - t.y,
                n = this.z - t.z;
            return e * e + s * s + n * n
        }
        manhattanDistanceTo(t) {
            return Math.abs(this.x - t.x) + Math.abs(this.y - t.y) + Math.abs(this.z - t.z)
        }
        setFromSpherical(t) {
            return this.setFromSphericalCoords(t.radius, t.phi, t.theta)
        }
        setFromSphericalCoords(t, e, s) {
            const n = Math.sin(e) * t;
            return this.x = n * Math.sin(s), this.y = Math.cos(e) * t, this.z = n * Math.cos(s), this
        }
        setFromCylindrical(t) {
            return this.setFromCylindricalCoords(t.radius, t.theta, t.y)
        }
        setFromCylindricalCoords(t, e, s) {
            return this.x = t * Math.sin(e), this.y = s, this.z = t * Math.cos(e), this
        }
        setFromMatrixPosition(t) {
            const e = t.elements;
            return this.x = e[12], this.y = e[13], this.z = e[14], this
        }
        setFromMatrixScale(t) {
            const e = this.setFromMatrixColumn(t, 0).length(),
                s = this.setFromMatrixColumn(t, 1).length(),
                n = this.setFromMatrixColumn(t, 2).length();
            return this.x = e, this.y = s, this.z = n, this
        }
        setFromMatrixColumn(t, e) {
            return this.fromArray(t.elements, e * 4)
        }
        setFromMatrix3Column(t, e) {
            return this.fromArray(t.elements, e * 3)
        }
        setFromEuler(t) {
            return this.x = t._x, this.y = t._y, this.z = t._z, this
        }
        setFromColor(t) {
            return this.x = t.r, this.y = t.g, this.z = t.b, this
        }
        equals(t) {
            return t.x === this.x && t.y === this.y && t.z === this.z
        }
        fromArray(t, e = 0) {
            return this.x = t[e], this.y = t[e + 1], this.z = t[e + 2], this
        }
        toArray(t = [], e = 0) {
            return t[e] = this.x, t[e + 1] = this.y, t[e + 2] = this.z, t
        }
        fromBufferAttribute(t, e) {
            return this.x = t.getX(e), this.y = t.getY(e), this.z = t.getZ(e), this
        }
        random() {
            return this.x = Math.random(), this.y = Math.random(), this.z = Math.random(), this
        }
        randomDirection() {
            const t = Math.random() * Math.PI * 2,
                e = Math.random() * 2 - 1,
                s = Math.sqrt(1 - e * e);
            return this.x = s * Math.cos(t), this.y = e, this.z = s * Math.sin(t), this
        }*[Symbol.iterator]() {
            yield this.x, yield this.y, yield this.z
        }
    };
    Ja.prototype.isVector3 = !0;
    let S = Ja;
    const Hr = new S,
        cc = new Zt,
        Za = class Za {
            constructor(t, e, s, n, i, o, a, c, h) {
                this.elements = [1, 0, 0, 0, 1, 0, 0, 0, 1], t !== void 0 && this.set(t, e, s, n, i, o, a, c, h)
            }
            set(t, e, s, n, i, o, a, c, h) {
                const l = this.elements;
                return l[0] = t, l[1] = n, l[2] = a, l[3] = e, l[4] = i, l[5] = c, l[6] = s, l[7] = o, l[8] = h, this
            }
            identity() {
                return this.set(1, 0, 0, 0, 1, 0, 0, 0, 1), this
            }
            copy(t) {
                const e = this.elements,
                    s = t.elements;
                return e[0] = s[0], e[1] = s[1], e[2] = s[2], e[3] = s[3], e[4] = s[4], e[5] = s[5], e[6] = s[6], e[7] = s[7], e[8] = s[8], this
            }
            extractBasis(t, e, s) {
                return t.setFromMatrix3Column(this, 0), e.setFromMatrix3Column(this, 1), s.setFromMatrix3Column(this, 2), this
            }
            setFromMatrix4(t) {
                const e = t.elements;
                return this.set(e[0], e[4], e[8], e[1], e[5], e[9], e[2], e[6], e[10]), this
            }
            multiply(t) {
                return this.multiplyMatrices(this, t)
            }
            premultiply(t) {
                return this.multiplyMatrices(t, this)
            }
            multiplyMatrices(t, e) {
                const s = t.elements,
                    n = e.elements,
                    i = this.elements,
                    o = s[0],
                    a = s[3],
                    c = s[6],
                    h = s[1],
                    l = s[4],
                    d = s[7],
                    u = s[2],
                    p = s[5],
                    f = s[8],
                    m = n[0],
                    y = n[3],
                    x = n[6],
                    g = n[1],
                    w = n[4],
                    M = n[7],
                    T = n[2],
                    N = n[5],
                    v = n[8];
                return i[0] = o * m + a * g + c * T, i[3] = o * y + a * w + c * N, i[6] = o * x + a * M + c * v, i[1] = h * m + l * g + d * T, i[4] = h * y + l * w + d * N, i[7] = h * x + l * M + d * v, i[2] = u * m + p * g + f * T, i[5] = u * y + p * w + f * N, i[8] = u * x + p * M + f * v, this
            }
            multiplyScalar(t) {
                const e = this.elements;
                return e[0] *= t, e[3] *= t, e[6] *= t, e[1] *= t, e[4] *= t, e[7] *= t, e[2] *= t, e[5] *= t, e[8] *= t, this
            }
            determinant() {
                const t = this.elements,
                    e = t[0],
                    s = t[1],
                    n = t[2],
                    i = t[3],
                    o = t[4],
                    a = t[5],
                    c = t[6],
                    h = t[7],
                    l = t[8];
                return e * o * l - e * a * h - s * i * l + s * a * c + n * i * h - n * o * c
            }
            invert() {
                const t = this.elements,
                    e = t[0],
                    s = t[1],
                    n = t[2],
                    i = t[3],
                    o = t[4],
                    a = t[5],
                    c = t[6],
                    h = t[7],
                    l = t[8],
                    d = l * o - a * h,
                    u = a * c - l * i,
                    p = h * i - o * c,
                    f = e * d + s * u + n * p;
                if (f === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0);
                const m = 1 / f;
                return t[0] = d * m, t[1] = (n * h - l * s) * m, t[2] = (a * s - n * o) * m, t[3] = u * m, t[4] = (l * e - n * c) * m, t[5] = (n * i - a * e) * m, t[6] = p * m, t[7] = (s * c - h * e) * m, t[8] = (o * e - s * i) * m, this
            }
            transpose() {
                let t;
                const e = this.elements;
                return t = e[1], e[1] = e[3], e[3] = t, t = e[2], e[2] = e[6], e[6] = t, t = e[5], e[5] = e[7], e[7] = t, this
            }
            getNormalMatrix(t) {
                return this.setFromMatrix4(t).invert().transpose()
            }
            transposeIntoArray(t) {
                const e = this.elements;
                return t[0] = e[0], t[1] = e[3], t[2] = e[6], t[3] = e[1], t[4] = e[4], t[5] = e[7], t[6] = e[2], t[7] = e[5], t[8] = e[8], this
            }
            setUvTransform(t, e, s, n, i, o, a) {
                const c = Math.cos(i),
                    h = Math.sin(i);
                return this.set(s * c, s * h, -s * (c * o + h * a) + o + t, -n * h, n * c, -n * (-h * o + c * a) + a + e, 0, 0, 1), this
            }
            scale(t, e) {
                return Ms("Matrix3: .scale() is deprecated. Use .makeScale() instead."), this.premultiply(qr.makeScale(t, e)), this
            }
            rotate(t) {
                return Ms("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."), this.premultiply(qr.makeRotation(-t)), this
            }
            translate(t, e) {
                return Ms("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."), this.premultiply(qr.makeTranslation(t, e)), this
            }
            makeTranslation(t, e) {
                return t.isVector2 ? this.set(1, 0, t.x, 0, 1, t.y, 0, 0, 1) : this.set(1, 0, t, 0, 1, e, 0, 0, 1), this
            }
            makeRotation(t) {
                const e = Math.cos(t),
                    s = Math.sin(t);
                return this.set(e, -s, 0, s, e, 0, 0, 0, 1), this
            }
            makeScale(t, e) {
                return this.set(t, 0, 0, 0, e, 0, 0, 0, 1), this
            }
            equals(t) {
                const e = this.elements,
                    s = t.elements;
                for (let n = 0; n < 9; n++)
                    if (e[n] !== s[n]) return !1;
                return !0
            }
            fromArray(t, e = 0) {
                for (let s = 0; s < 9; s++) this.elements[s] = t[s + e];
                return this
            }
            toArray(t = [], e = 0) {
                const s = this.elements;
                return t[e] = s[0], t[e + 1] = s[1], t[e + 2] = s[2], t[e + 3] = s[3], t[e + 4] = s[4], t[e + 5] = s[5], t[e + 6] = s[6], t[e + 7] = s[7], t[e + 8] = s[8], t
            }
            clone() {
                return new this.constructor().fromArray(this.elements)
            }
        };
    Za.prototype.isMatrix3 = !0;
    let $t = Za;
    const qr = new $t,
        lc = new $t().set(.4123908, .3575843, .1804808, .212639, .7151687, .0721923, .0193308, .1191948, .9505322),
        hc = new $t().set(3.2409699, -1.5373832, -.4986108, -.9692436, 1.8759675, .0415551, .0556301, -.203977, 1.0569715);

    function Cu() {
        const r = {
                enabled: !0,
                workingColorSpace: ja,
                spaces: {},
                convert: function(n, i, o) {
                    return this.enabled === !1 || i === o || !i || !o || (this.spaces[i].transfer === Fn && (n.r = ke(n.r), n.g = ke(n.g), n.b = ke(n.b)), this.spaces[i].primaries !== this.spaces[o].primaries && (n.applyMatrix3(this.spaces[i].toXYZ), n.applyMatrix3(this.spaces[o].fromXYZ)), this.spaces[o].transfer === Fn && (n.r = qs(n.r), n.g = qs(n.g), n.b = qs(n.b))), n
                },
                workingToColorSpace: function(n, i) {
                    return this.convert(n, this.workingColorSpace, i)
                },
                colorSpaceToWorking: function(n, i) {
                    return this.convert(n, i, this.workingColorSpace)
                },
                getPrimaries: function(n) {
                    return this.spaces[n].primaries
                },
                getTransfer: function(n) {
                    return n === xi ? tc : this.spaces[n].transfer
                },
                getToneMappingMode: function(n) {
                    return this.spaces[n].outputColorSpaceConfig.toneMappingMode || "standard"
                },
                getLuminanceCoefficients: function(n, i = this.workingColorSpace) {
                    return n.fromArray(this.spaces[i].luminanceCoefficients)
                },
                define: function(n) {
                    Object.assign(this.spaces, n)
                },
                _getMatrix: function(n, i, o) {
                    return n.copy(this.spaces[o].fromXYZ).multiply(this.spaces[i].toXYZ)
                },
                _getDrawingBufferColorSpace: function(n) {
                    return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace
                },
                _getUnpackColorSpace: function(n = this.workingColorSpace) {
                    return this.spaces[n].workingColorSpaceConfig.unpackColorSpace
                }
            },
            t = [.64, .33, .3, .6, .15, .06],
            e = [.2126, .7152, .0722],
            s = [.3127, .329];
        return r.define({
            [ja]: {
                primaries: t,
                whitePoint: s,
                transfer: tc,
                toXYZ: lc,
                fromXYZ: hc,
                luminanceCoefficients: e,
                workingColorSpaceConfig: {
                    unpackColorSpace: ye
                },
                outputColorSpaceConfig: {
                    drawingBufferColorSpace: ye
                }
            },
            [ye]: {
                primaries: t,
                whitePoint: s,
                transfer: Fn,
                toXYZ: lc,
                fromXYZ: hc,
                luminanceCoefficients: e,
                outputColorSpaceConfig: {
                    drawingBufferColorSpace: ye
                }
            }
        }), r
    }
    const vt = Cu();

    function ke(r) {
        return r < .04045 ? r * .0773993808 : Math.pow(r * .9478672986 + .0521327014, 2.4)
    }

    function qs(r) {
        return r < .0031308 ? r * 12.92 : 1.055 * Math.pow(r, .41666) - .055
    }
    let Gs;
    class _u {
        static getDataURL(t, e = "image/png") {
            if (/^data:/i.test(t.src) || typeof HTMLCanvasElement > "u") return t.src;
            let s;
            if (t instanceof HTMLCanvasElement) s = t;
            else {
                Gs === void 0 && (Gs = nc("canvas")), Gs.width = t.width, Gs.height = t.height;
                const n = Gs.getContext("2d");
                t instanceof ImageData ? n.putImageData(t, 0, 0) : n.drawImage(t, 0, 0, t.width, t.height), s = Gs
            }
            return s.toDataURL(e)
        }
        static sRGBToLinear(t) {
            if (typeof HTMLImageElement < "u" && t instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && t instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && t instanceof ImageBitmap) {
                const e = nc("canvas");
                e.width = t.width, e.height = t.height;
                const s = e.getContext("2d");
                s.drawImage(t, 0, 0, t.width, t.height);
                const n = s.getImageData(0, 0, t.width, t.height),
                    i = n.data;
                for (let o = 0; o < i.length; o++) i[o] = ke(i[o] / 255) * 255;
                return s.putImageData(n, 0, 0), e
            } else if (t.data) {
                const e = t.data.slice(0);
                for (let s = 0; s < e.length; s++) e instanceof Uint8Array || e instanceof Uint8ClampedArray ? e[s] = Math.floor(ke(e[s] / 255) * 255) : e[s] = ke(e[s]);
                return {
                    data: e,
                    width: t.width,
                    height: t.height
                }
            } else return tt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."), t
        }
    }
    let Fu = 0;
    class Mi {
        constructor(t = null) {
            this.isTextureSource = !0, Object.defineProperty(this, "id", {
                value: Fu++
            }), this.uuid = os(), this.data = t, this.dataReady = !0, this.version = 0
        }
        getSize(t) {
            const e = this.data;
            return typeof HTMLVideoElement < "u" && e instanceof HTMLVideoElement ? t.set(e.videoWidth, e.videoHeight, 0) : typeof VideoFrame < "u" && e instanceof VideoFrame ? t.set(e.displayWidth, e.displayHeight, 0) : e !== null ? t.set(e.width || 0, e.height || 0, e.depth || 0) : t.set(0, 0, 0), t
        }
        set needsUpdate(t) {
            t === !0 && this.version++
        }
        toJSON(t) {
            const e = t === void 0 || typeof t == "string";
            if (!e && t.images[this.uuid] !== void 0) return t.images[this.uuid];
            const s = {
                    uuid: this.uuid,
                    url: ""
                },
                n = this.data;
            if (n !== null) {
                let i;
                if (Array.isArray(n)) {
                    i = [];
                    for (let o = 0, a = n.length; o < a; o++) n[o].isDataTexture ? i.push(Gr(n[o].image)) : i.push(Gr(n[o]))
                } else i = Gr(n);
                s.url = i
            }
            return e || (t.images[this.uuid] = s), s
        }
    }

    function Gr(r) {
        return typeof HTMLImageElement < "u" && r instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && r instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && r instanceof ImageBitmap ? _u.getDataURL(r) : r.data ? {
            data: Array.from(r.data),
            width: r.width,
            height: r.height,
            type: r.data.constructor.name
        } : (tt("Texture: Unable to serialize Texture."), {})
    }
    let Pu = 0;
    const $r = new S;
    class kt extends rs {
        constructor(t = kt.DEFAULT_IMAGE, e = kt.DEFAULT_MAPPING, s = 1001, n = 1001, i = 1006, o = 1008, a = 1023, c = 1009, h = kt.DEFAULT_ANISOTROPY, l = xi) {
            super(), this.isTexture = !0, Object.defineProperty(this, "id", {
                value: Pu++
            }), this.uuid = os(), this.name = "", this.source = new Mi(t), this.mipmaps = [], this.mapping = e, this.channel = 0, this.wrapS = s, this.wrapT = n, this.magFilter = i, this.minFilter = o, this.anisotropy = h, this.format = a, this.internalFormat = null, this.type = c, this.offset = new j(0, 0), this.repeat = new j(1, 1), this.center = new j(0, 0), this.rotation = 0, this.matrixAutoUpdate = !0, this.matrix = new $t, this.generateMipmaps = !0, this.mipmapsAutoUpdate = !0, this.premultiplyAlpha = !1, this.flipY = !0, this.unpackAlignment = 4, this.colorSpace = l, this.userData = {}, this.updateRanges = [], this.version = 0, this.onUpdate = null, this.renderTarget = null, this.isRenderTargetTexture = !1, this.isArrayTexture = !!(t && t.depth && t.depth > 1), this.pmremVersion = 0, this.isPMREMTexture = !1, this.normalized = !1
        }
        get width() {
            return this.source.getSize($r).x
        }
        get height() {
            return this.source.getSize($r).y
        }
        get depth() {
            return this.source.getSize($r).z
        }
        get image() {
            return this.source.data
        }
        set image(t) {
            this.source.data = t
        }
        updateMatrix() {
            this.matrix.setUvTransform(this.offset.x, this.offset.y, this.repeat.x, this.repeat.y, this.rotation, this.center.x, this.center.y)
        }
        addUpdateRange(t, e) {
            this.updateRanges.push({
                start: t,
                count: e
            })
        }
        clearUpdateRanges() {
            this.updateRanges.length = 0
        }
        clone() {
            return new this.constructor().copy(this)
        }
        copy(t) {
            return this.name = t.name, this.source = t.source, this.mipmaps = t.mipmaps.slice(0), this.mapping = t.mapping, this.channel = t.channel, this.wrapS = t.wrapS, this.wrapT = t.wrapT, this.magFilter = t.magFilter, this.minFilter = t.minFilter, this.anisotropy = t.anisotropy, this.format = t.format, this.internalFormat = t.internalFormat, this.type = t.type, this.normalized = t.normalized, this.offset.copy(t.offset), this.repeat.copy(t.repeat), this.center.copy(t.center), this.rotation = t.rotation, this.matrixAutoUpdate = t.matrixAutoUpdate, this.matrix.copy(t.matrix), this.generateMipmaps = t.generateMipmaps, this.mipmapsAutoUpdate = t.mipmapsAutoUpdate, this.premultiplyAlpha = t.premultiplyAlpha, this.flipY = t.flipY, this.unpackAlignment = t.unpackAlignment, this.colorSpace = t.colorSpace, this.renderTarget = t.renderTarget, this.isRenderTargetTexture = t.isRenderTargetTexture, this.isPMREMTexture = t.isPMREMTexture, this.isArrayTexture = t.isArrayTexture, this.userData = JSON.parse(JSON.stringify(t.userData)), this.needsUpdate = !0, this
        }
        setValues(t) {
            for (const e in t) {
                const s = t[e];
                if (s === void 0) {
                    tt(`Texture.setValues(): parameter '${e}' has value of undefined.`);
                    continue
                }
                const n = this[e];
                if (n === void 0) {
                    tt(`Texture.setValues(): property '${e}' does not exist.`);
                    continue
                }
                n && s && n.isVector2 && s.isVector2 || n && s && n.isVector3 && s.isVector3 || n && s && n.isMatrix3 && s.isMatrix3 ? n.copy(s) : this[e] = s
            }
        }
        toJSON(t) {
            const e = t === void 0 || typeof t == "string";
            if (!e && t.textures[this.uuid] !== void 0) return t.textures[this.uuid];
            const s = {
                metadata: {
                    version: 4.7,
                    type: "Texture",
                    generator: "Texture.toJSON"
                },
                uuid: this.uuid,
                name: this.name,
                image: this.source.toJSON(t).uuid,
                mapping: this.mapping,
                channel: this.channel,
                repeat: [this.repeat.x, this.repeat.y],
                offset: [this.offset.x, this.offset.y],
                center: [this.center.x, this.center.y],
                rotation: this.rotation,
                wrap: [this.wrapS, this.wrapT],
                format: this.format,
                internalFormat: this.internalFormat,
                type: this.type,
                normalized: this.normalized,
                colorSpace: this.colorSpace,
                minFilter: this.minFilter,
                magFilter: this.magFilter,
                anisotropy: this.anisotropy,
                flipY: this.flipY,
                generateMipmaps: this.generateMipmaps,
                mipmapsAutoUpdate: this.mipmapsAutoUpdate,
                premultiplyAlpha: this.premultiplyAlpha,
                unpackAlignment: this.unpackAlignment
            };
            return Object.keys(this.userData).length > 0 && (s.userData = this.userData), e || (t.textures[this.uuid] = s), s
        }
        dispose() {
            this.dispatchEvent({
                type: "dispose"
            })
        }
        transformUv(t) {
            if (this.mapping !== 300) return t;
            if (t.applyMatrix3(this.matrix), t.x < 0 || t.x > 1) switch (this.wrapS) {
                case 1e3:
                    t.x = t.x - Math.floor(t.x);
                    break;
                case 1001:
                    t.x = t.x < 0 ? 0 : 1;
                    break;
                case 1002:
                    Math.abs(Math.floor(t.x) % 2) === 1 ? t.x = Math.ceil(t.x) - t.x : t.x = t.x - Math.floor(t.x);
                    break
            }
            if (t.y < 0 || t.y > 1) switch (this.wrapT) {
                case 1e3:
                    t.y = t.y - Math.floor(t.y);
                    break;
                case 1001:
                    t.y = t.y < 0 ? 0 : 1;
                    break;
                case 1002:
                    Math.abs(Math.floor(t.y) % 2) === 1 ? t.y = Math.ceil(t.y) - t.y : t.y = t.y - Math.floor(t.y);
                    break
            }
            return this.flipY && (t.y = 1 - t.y), t
        }
        set needsUpdate(t) {
            t === !0 && (this.version++, this.source.needsUpdate = !0)
        }
        set needsPMREMUpdate(t) {
            t === !0 && this.pmremVersion++
        }
    }
    kt.DEFAULT_IMAGE = null, kt.DEFAULT_MAPPING = 300, kt.DEFAULT_ANISOTROPY = 1;
    const Ka = class Ka {
        constructor(t = 0, e = 0, s = 0, n = 1) {
            this.x = t, this.y = e, this.z = s, this.w = n
        }
        get width() {
            return this.z
        }
        set width(t) {
            this.z = t
        }
        get height() {
            return this.w
        }
        set height(t) {
            this.w = t
        }
        set(t, e, s, n) {
            return this.x = t, this.y = e, this.z = s, this.w = n, this
        }
        setScalar(t) {
            return this.x = t, this.y = t, this.z = t, this.w = t, this
        }
        setX(t) {
            return this.x = t, this
        }
        setY(t) {
            return this.y = t, this
        }
        setZ(t) {
            return this.z = t, this
        }
        setW(t) {
            return this.w = t, this
        }
        setComponent(t, e) {
            switch (t) {
                case 0:
                    this.x = e;
                    break;
                case 1:
                    this.y = e;
                    break;
                case 2:
                    this.z = e;
                    break;
                case 3:
                    this.w = e;
                    break;
                default:
                    throw new Error("THREE.Vector4: index is out of range: " + t)
            }
            return this
        }
        getComponent(t) {
            switch (t) {
                case 0:
                    return this.x;
                case 1:
                    return this.y;
                case 2:
                    return this.z;
                case 3:
                    return this.w;
                default:
                    throw new Error("THREE.Vector4: index is out of range: " + t)
            }
        }
        clone() {
            return new this.constructor(this.x, this.y, this.z, this.w)
        }
        copy(t) {
            return this.x = t.x, this.y = t.y, this.z = t.z, this.w = t.w !== void 0 ? t.w : 1, this
        }
        add(t) {
            return this.x += t.x, this.y += t.y, this.z += t.z, this.w += t.w, this
        }
        addScalar(t) {
            return this.x += t, this.y += t, this.z += t, this.w += t, this
        }
        addVectors(t, e) {
            return this.x = t.x + e.x, this.y = t.y + e.y, this.z = t.z + e.z, this.w = t.w + e.w, this
        }
        addScaledVector(t, e) {
            return this.x += t.x * e, this.y += t.y * e, this.z += t.z * e, this.w += t.w * e, this
        }
        sub(t) {
            return this.x -= t.x, this.y -= t.y, this.z -= t.z, this.w -= t.w, this
        }
        subScalar(t) {
            return this.x -= t, this.y -= t, this.z -= t, this.w -= t, this
        }
        subVectors(t, e) {
            return this.x = t.x - e.x, this.y = t.y - e.y, this.z = t.z - e.z, this.w = t.w - e.w, this
        }
        multiply(t) {
            return this.x *= t.x, this.y *= t.y, this.z *= t.z, this.w *= t.w, this
        }
        multiplyScalar(t) {
            return this.x *= t, this.y *= t, this.z *= t, this.w *= t, this
        }
        applyMatrix4(t) {
            const e = this.x,
                s = this.y,
                n = this.z,
                i = this.w,
                o = t.elements;
            return this.x = o[0] * e + o[4] * s + o[8] * n + o[12] * i, this.y = o[1] * e + o[5] * s + o[9] * n + o[13] * i, this.z = o[2] * e + o[6] * s + o[10] * n + o[14] * i, this.w = o[3] * e + o[7] * s + o[11] * n + o[15] * i, this
        }
        divide(t) {
            return this.x /= t.x, this.y /= t.y, this.z /= t.z, this.w /= t.w, this
        }
        divideScalar(t) {
            return this.multiplyScalar(1 / t)
        }
        setAxisAngleFromQuaternion(t) {
            this.w = 2 * Math.acos(t.w);
            const e = Math.sqrt(1 - t.w * t.w);
            return e < 1e-4 ? (this.x = 1, this.y = 0, this.z = 0) : (this.x = t.x / e, this.y = t.y / e, this.z = t.z / e), this
        }
        setAxisAngleFromRotationMatrix(t) {
            let e, s, n, i;
            const c = t.elements,
                h = c[0],
                l = c[4],
                d = c[8],
                u = c[1],
                p = c[5],
                f = c[9],
                m = c[2],
                y = c[6],
                x = c[10];
            if (Math.abs(l - u) < .01 && Math.abs(d - m) < .01 && Math.abs(f - y) < .01) {
                if (Math.abs(l + u) < .1 && Math.abs(d + m) < .1 && Math.abs(f + y) < .1 && Math.abs(h + p + x - 3) < .1) return this.set(1, 0, 0, 0), this;
                e = Math.PI;
                const w = (h + 1) / 2,
                    M = (p + 1) / 2,
                    T = (x + 1) / 2,
                    N = (l + u) / 4,
                    v = (d + m) / 4,
                    A = (f + y) / 4;
                return w > M && w > T ? w < .01 ? (s = 0, n = .707106781, i = .707106781) : (s = Math.sqrt(w), n = N / s, i = v / s) : M > T ? M < .01 ? (s = .707106781, n = 0, i = .707106781) : (n = Math.sqrt(M), s = N / n, i = A / n) : T < .01 ? (s = .707106781, n = .707106781, i = 0) : (i = Math.sqrt(T), s = v / i, n = A / i), this.set(s, n, i, e), this
            }
            let g = Math.sqrt((y - f) * (y - f) + (d - m) * (d - m) + (u - l) * (u - l));
            return Math.abs(g) < .001 && (g = 1), this.x = (y - f) / g, this.y = (d - m) / g, this.z = (u - l) / g, this.w = Math.acos((h + p + x - 1) / 2), this
        }
        setFromMatrixPosition(t) {
            const e = t.elements;
            return this.x = e[12], this.y = e[13], this.z = e[14], this.w = e[15], this
        }
        min(t) {
            return this.x = Math.min(this.x, t.x), this.y = Math.min(this.y, t.y), this.z = Math.min(this.z, t.z), this.w = Math.min(this.w, t.w), this
        }
        max(t) {
            return this.x = Math.max(this.x, t.x), this.y = Math.max(this.y, t.y), this.z = Math.max(this.z, t.z), this.w = Math.max(this.w, t.w), this
        }
        clamp(t, e) {
            return this.x = K(this.x, t.x, e.x), this.y = K(this.y, t.y, e.y), this.z = K(this.z, t.z, e.z), this.w = K(this.w, t.w, e.w), this
        }
        clampScalar(t, e) {
            return this.x = K(this.x, t, e), this.y = K(this.y, t, e), this.z = K(this.z, t, e), this.w = K(this.w, t, e), this
        }
        clampLength(t, e) {
            const s = this.length();
            return this.divideScalar(s || 1).multiplyScalar(K(s, t, e))
        }
        floor() {
            return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this.z = Math.floor(this.z), this.w = Math.floor(this.w), this
        }
        ceil() {
            return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this.z = Math.ceil(this.z), this.w = Math.ceil(this.w), this
        }
        round() {
            return this.x = Math.round(this.x), this.y = Math.round(this.y), this.z = Math.round(this.z), this.w = Math.round(this.w), this
        }
        roundToZero() {
            return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this.z = Math.trunc(this.z), this.w = Math.trunc(this.w), this
        }
        negate() {
            return this.x = -this.x, this.y = -this.y, this.z = -this.z, this.w = -this.w, this
        }
        dot(t) {
            return this.x * t.x + this.y * t.y + this.z * t.z + this.w * t.w
        }
        lengthSq() {
            return this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w
        }
        length() {
            return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w)
        }
        manhattanLength() {
            return Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z) + Math.abs(this.w)
        }
        normalize() {
            return this.divideScalar(this.length() || 1)
        }
        setLength(t) {
            return this.normalize().multiplyScalar(t)
        }
        lerp(t, e) {
            return this.x += (t.x - this.x) * e, this.y += (t.y - this.y) * e, this.z += (t.z - this.z) * e, this.w += (t.w - this.w) * e, this
        }
        lerpVectors(t, e, s) {
            return this.x = t.x + (e.x - t.x) * s, this.y = t.y + (e.y - t.y) * s, this.z = t.z + (e.z - t.z) * s, this.w = t.w + (e.w - t.w) * s, this
        }
        equals(t) {
            return t.x === this.x && t.y === this.y && t.z === this.z && t.w === this.w
        }
        fromArray(t, e = 0) {
            return this.x = t[e], this.y = t[e + 1], this.z = t[e + 2], this.w = t[e + 3], this
        }
        toArray(t = [], e = 0) {
            return t[e] = this.x, t[e + 1] = this.y, t[e + 2] = this.z, t[e + 3] = this.w, t
        }
        fromBufferAttribute(t, e) {
            return this.x = t.getX(e), this.y = t.getY(e), this.z = t.getZ(e), this.w = t.getW(e), this
        }
        random() {
            return this.x = Math.random(), this.y = Math.random(), this.z = Math.random(), this.w = Math.random(), this
        }*[Symbol.iterator]() {
            yield this.x, yield this.y, yield this.z, yield this.w
        }
    };
    Ka.prototype.isVector4 = !0;
    let oe = Ka;
    class Eu extends rs {
        constructor(t = 1, e = 1, s = {}) {
            super(), s = Object.assign({
                generateMipmaps: !1,
                internalFormat: null,
                minFilter: 1006,
                depthBuffer: !0,
                stencilBuffer: !1,
                resolveColorBuffer: !0,
                resolveDepthBuffer: !0,
                resolveStencilBuffer: !0,
                storeMultisampledColorBuffer: !0,
                storeMultisampledDepthBuffer: !0,
                storeMultisampledStencilBuffer: !0,
                depthTexture: null,
                samples: 0,
                count: 1,
                depth: 1,
                multiview: !1,
                useArrayDepthTexture: !1
            }, s), this.isRenderTarget = !0, this.width = t, this.height = e, this.depth = s.depth, this.scissor = new oe(0, 0, t, e), this.scissorTest = !1, this.viewport = new oe(0, 0, t, e), this.textures = [];
            const n = s.count;
            for (let i = 0; i < n; i++) this.textures[i] = new kt({
                width: t,
                height: e,
                depth: s.depth
            }), this.textures[i].isRenderTargetTexture = !0, this.textures[i].renderTarget = this;
            this._setTextureOptions(s), this.depthBuffer = s.depthBuffer, this.stencilBuffer = s.stencilBuffer, this.resolveColorBuffer = s.resolveColorBuffer, this.resolveDepthBuffer = s.resolveDepthBuffer, this.resolveStencilBuffer = s.resolveStencilBuffer, this.storeMultisampledColorBuffer = s.storeMultisampledColorBuffer, this.storeMultisampledDepthBuffer = s.storeMultisampledDepthBuffer, this.storeMultisampledStencilBuffer = s.storeMultisampledStencilBuffer, this._depthTexture = null, this.depthTexture = s.depthTexture, this.samples = s.samples, this.multiview = s.multiview, this.useArrayDepthTexture = s.useArrayDepthTexture
        }
        _setTextureOptions(t = {}) {
            const e = {
                minFilter: 1006,
                generateMipmaps: !1,
                flipY: !1,
                internalFormat: null
            };
            t.mapping !== void 0 && (e.mapping = t.mapping), t.wrapS !== void 0 && (e.wrapS = t.wrapS), t.wrapT !== void 0 && (e.wrapT = t.wrapT), t.wrapR !== void 0 && (e.wrapR = t.wrapR), t.magFilter !== void 0 && (e.magFilter = t.magFilter), t.minFilter !== void 0 && (e.minFilter = t.minFilter), t.format !== void 0 && (e.format = t.format), t.type !== void 0 && (e.type = t.type), t.anisotropy !== void 0 && (e.anisotropy = t.anisotropy), t.colorSpace !== void 0 && (e.colorSpace = t.colorSpace), t.flipY !== void 0 && (e.flipY = t.flipY), t.generateMipmaps !== void 0 && (e.generateMipmaps = t.generateMipmaps), t.mipmapsAutoUpdate !== void 0 && (e.mipmapsAutoUpdate = t.mipmapsAutoUpdate), t.internalFormat !== void 0 && (e.internalFormat = t.internalFormat);
            for (let s = 0; s < this.textures.length; s++) this.textures[s].setValues(e)
        }
        get texture() {
            return this.textures[0]
        }
        set texture(t) {
            this.textures[0] = t
        }
        set depthTexture(t) {
            this._depthTexture !== null && this._depthTexture.renderTarget === this && (this._depthTexture.renderTarget = null), t !== null && t.renderTarget === null && (t.renderTarget = this), this._depthTexture = t
        }
        get depthTexture() {
            return this._depthTexture
        }
        setSize(t, e, s = 1) {
            if (this.width !== t || this.height !== e || this.depth !== s) {
                this.width = t, this.height = e, this.depth = s;
                for (let n = 0, i = this.textures.length; n < i; n++) this.textures[n].image.width = t, this.textures[n].image.height = e, this.textures[n].image.depth = s, this.textures[n].isData3DTexture !== !0 && (this.textures[n].isArrayTexture = this.textures[n].image.depth > 1);
                this.dispose()
            }
            this.viewport.set(0, 0, t, e), this.scissor.set(0, 0, t, e)
        }
        clone() {
            return new this.constructor().copy(this)
        }
        copy(t) {
            this.width = t.width, this.height = t.height, this.depth = t.depth, this.scissor.copy(t.scissor), this.scissorTest = t.scissorTest, this.viewport.copy(t.viewport), this.textures.length = 0;
            for (let e = 0, s = t.textures.length; e < s; e++) {
                this.textures[e] = t.textures[e].clone(), this.textures[e].isRenderTargetTexture = !0, this.textures[e].renderTarget = this;
                const n = Object.assign({}, t.textures[e].image);
                this.textures[e].source = new Mi(n)
            }
            if (this.depthBuffer = t.depthBuffer, this.stencilBuffer = t.stencilBuffer, this.resolveColorBuffer = t.resolveColorBuffer, this.resolveDepthBuffer = t.resolveDepthBuffer, this.resolveStencilBuffer = t.resolveStencilBuffer, this.storeMultisampledColorBuffer = t.storeMultisampledColorBuffer, this.storeMultisampledDepthBuffer = t.storeMultisampledDepthBuffer, this.storeMultisampledStencilBuffer = t.storeMultisampledStencilBuffer, t.depthTexture !== null)
                if (t.depthTexture.renderTarget === t) {
                    const e = t.depthTexture.clone();
                    e.renderTarget = null, this.depthTexture = e
                } else this.depthTexture = t.depthTexture;
            else this.depthTexture = null;
            return this.samples = t.samples, this.multiview = t.multiview, this.useArrayDepthTexture = t.useArrayDepthTexture, this
        }
        dispose() {
            this.dispatchEvent({
                type: "dispose"
            })
        }
    }
    class Ru extends kt {
        constructor(t = null, e = 1, s = 1, n = 1) {
            super(null), this.isDataArrayTexture = !0, this.image = {
                data: t,
                width: e,
                height: s,
                depth: n
            }, this.magFilter = 1003, this.minFilter = 1003, this.wrapR = 1001, this.generateMipmaps = !1, this.flipY = !1, this.unpackAlignment = 1, this.layerUpdates = new Set
        }
        copy(t) {
            return super.copy(t), this.wrapR = t.wrapR, this
        }
        addLayerUpdate(t) {
            this.layerUpdates.add(t)
        }
        clearLayerUpdates() {
            this.layerUpdates.clear()
        }
    }
    class Iu extends kt {
        constructor(t = null, e = 1, s = 1, n = 1) {
            super(null), this.isData3DTexture = !0, this.image = {
                data: t,
                width: e,
                height: s,
                depth: n
            }, this.magFilter = 1003, this.minFilter = 1003, this.wrapR = 1001, this.generateMipmaps = !1, this.flipY = !1, this.unpackAlignment = 1
        }
        copy(t) {
            return super.copy(t), this.wrapR = t.wrapR, this
        }
    }
    const Vr = class Vr {
        constructor(t, e, s, n, i, o, a, c, h, l, d, u, p, f, m, y) {
            this.elements = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1], t !== void 0 && this.set(t, e, s, n, i, o, a, c, h, l, d, u, p, f, m, y)
        }
        set(t, e, s, n, i, o, a, c, h, l, d, u, p, f, m, y) {
            const x = this.elements;
            return x[0] = t, x[4] = e, x[8] = s, x[12] = n, x[1] = i, x[5] = o, x[9] = a, x[13] = c, x[2] = h, x[6] = l, x[10] = d, x[14] = u, x[3] = p, x[7] = f, x[11] = m, x[15] = y, this
        }
        identity() {
            return this.set(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1), this
        }
        clone() {
            return new Vr().fromArray(this.elements)
        }
        copy(t) {
            const e = this.elements,
                s = t.elements;
            return e[0] = s[0], e[1] = s[1], e[2] = s[2], e[3] = s[3], e[4] = s[4], e[5] = s[5], e[6] = s[6], e[7] = s[7], e[8] = s[8], e[9] = s[9], e[10] = s[10], e[11] = s[11], e[12] = s[12], e[13] = s[13], e[14] = s[14], e[15] = s[15], this
        }
        copyPosition(t) {
            const e = this.elements,
                s = t.elements;
            return e[12] = s[12], e[13] = s[13], e[14] = s[14], this
        }
        setFromMatrix3(t) {
            const e = t.elements;
            return this.set(e[0], e[3], e[6], 0, e[1], e[4], e[7], 0, e[2], e[5], e[8], 0, 0, 0, 0, 1), this
        }
        extractBasis(t, e, s) {
            return this.determinantAffine() === 0 ? (t.set(1, 0, 0), e.set(0, 1, 0), s.set(0, 0, 1), this) : (t.setFromMatrixColumn(this, 0), e.setFromMatrixColumn(this, 1), s.setFromMatrixColumn(this, 2), this)
        }
        makeBasis(t, e, s) {
            return this.set(t.x, e.x, s.x, 0, t.y, e.y, s.y, 0, t.z, e.z, s.z, 0, 0, 0, 0, 1), this
        }
        extractRotation(t) {
            if (t.determinantAffine() === 0) return this.identity();
            const e = this.elements,
                s = t.elements,
                n = 1 / $s.setFromMatrixColumn(t, 0).length(),
                i = 1 / $s.setFromMatrixColumn(t, 1).length(),
                o = 1 / $s.setFromMatrixColumn(t, 2).length();
            return e[0] = s[0] * n, e[1] = s[1] * n, e[2] = s[2] * n, e[3] = 0, e[4] = s[4] * i, e[5] = s[5] * i, e[6] = s[6] * i, e[7] = 0, e[8] = s[8] * o, e[9] = s[9] * o, e[10] = s[10] * o, e[11] = 0, e[12] = 0, e[13] = 0, e[14] = 0, e[15] = 1, this
        }
        makeRotationFromEuler(t) {
            const e = this.elements,
                s = t.x,
                n = t.y,
                i = t.z,
                o = Math.cos(s),
                a = Math.sin(s),
                c = Math.cos(n),
                h = Math.sin(n),
                l = Math.cos(i),
                d = Math.sin(i);
            if (t.order === "XYZ") {
                const u = o * l,
                    p = o * d,
                    f = a * l,
                    m = a * d;
                e[0] = c * l, e[4] = -c * d, e[8] = h, e[1] = p + f * h, e[5] = u - m * h, e[9] = -a * c, e[2] = m - u * h, e[6] = f + p * h, e[10] = o * c
            } else if (t.order === "YXZ") {
                const u = c * l,
                    p = c * d,
                    f = h * l,
                    m = h * d;
                e[0] = u + m * a, e[4] = f * a - p, e[8] = o * h, e[1] = o * d, e[5] = o * l, e[9] = -a, e[2] = p * a - f, e[6] = m + u * a, e[10] = o * c
            } else if (t.order === "ZXY") {
                const u = c * l,
                    p = c * d,
                    f = h * l,
                    m = h * d;
                e[0] = u - m * a, e[4] = -o * d, e[8] = f + p * a, e[1] = p + f * a, e[5] = o * l, e[9] = m - u * a, e[2] = -o * h, e[6] = a, e[10] = o * c
            } else if (t.order === "ZYX") {
                const u = o * l,
                    p = o * d,
                    f = a * l,
                    m = a * d;
                e[0] = c * l, e[4] = f * h - p, e[8] = u * h + m, e[1] = c * d, e[5] = m * h + u, e[9] = p * h - f, e[2] = -h, e[6] = a * c, e[10] = o * c
            } else if (t.order === "YZX") {
                const u = o * c,
                    p = o * h,
                    f = a * c,
                    m = a * h;
                e[0] = c * l, e[4] = m - u * d, e[8] = f * d + p, e[1] = d, e[5] = o * l, e[9] = -a * l, e[2] = -h * l, e[6] = p * d + f, e[10] = u - m * d
            } else if (t.order === "XZY") {
                const u = o * c,
                    p = o * h,
                    f = a * c,
                    m = a * h;
                e[0] = c * l, e[4] = -d, e[8] = h * l, e[1] = u * d + m, e[5] = o * l, e[9] = p * d - f, e[2] = f * d - p, e[6] = a * l, e[10] = m * d + u
            }
            return e[3] = 0, e[7] = 0, e[11] = 0, e[12] = 0, e[13] = 0, e[14] = 0, e[15] = 1, this
        }
        makeRotationFromQuaternion(t) {
            return this.compose(Bu, t, Lu)
        }
        lookAt(t, e, s) {
            const n = this.elements;
            return Kt.subVectors(t, e), Kt.lengthSq() === 0 && (Kt.z = 1), Kt.normalize(), as.crossVectors(s, Kt), as.lengthSq() === 0 && (Math.abs(s.z) === 1 ? Kt.x += 1e-4 : Kt.z += 1e-4, Kt.normalize(), as.crossVectors(s, Kt)), as.normalize(), Ti.crossVectors(Kt, as), n[0] = as.x, n[4] = Ti.x, n[8] = Kt.x, n[1] = as.y, n[5] = Ti.y, n[9] = Kt.y, n[2] = as.z, n[6] = Ti.z, n[10] = Kt.z, this
        }
        multiply(t) {
            return this.multiplyMatrices(this, t)
        }
        premultiply(t) {
            return this.multiplyMatrices(t, this)
        }
        multiplyMatrices(t, e) {
            const s = t.elements,
                n = e.elements,
                i = this.elements,
                o = s[0],
                a = s[4],
                c = s[8],
                h = s[12],
                l = s[1],
                d = s[5],
                u = s[9],
                p = s[13],
                f = s[2],
                m = s[6],
                y = s[10],
                x = s[14],
                g = s[3],
                w = s[7],
                M = s[11],
                T = s[15],
                N = n[0],
                v = n[4],
                A = n[8],
                z = n[12],
                C = n[1],
                F = n[5],
                _ = n[9],
                R = n[13],
                I = n[2],
                L = n[6],
                U = n[10],
                et = n[14],
                B = n[3],
                X = n[7],
                J = n[11],
                st = n[15];
            return i[0] = o * N + a * C + c * I + h * B, i[4] = o * v + a * F + c * L + h * X, i[8] = o * A + a * _ + c * U + h * J, i[12] = o * z + a * R + c * et + h * st, i[1] = l * N + d * C + u * I + p * B, i[5] = l * v + d * F + u * L + p * X, i[9] = l * A + d * _ + u * U + p * J, i[13] = l * z + d * R + u * et + p * st, i[2] = f * N + m * C + y * I + x * B, i[6] = f * v + m * F + y * L + x * X, i[10] = f * A + m * _ + y * U + x * J, i[14] = f * z + m * R + y * et + x * st, i[3] = g * N + w * C + M * I + T * B, i[7] = g * v + w * F + M * L + T * X, i[11] = g * A + w * _ + M * U + T * J, i[15] = g * z + w * R + M * et + T * st, this
        }
        multiplyScalar(t) {
            const e = this.elements;
            return e[0] *= t, e[4] *= t, e[8] *= t, e[12] *= t, e[1] *= t, e[5] *= t, e[9] *= t, e[13] *= t, e[2] *= t, e[6] *= t, e[10] *= t, e[14] *= t, e[3] *= t, e[7] *= t, e[11] *= t, e[15] *= t, this
        }
        determinant() {
            const t = this.elements,
                e = t[0],
                s = t[4],
                n = t[8],
                i = t[12],
                o = t[1],
                a = t[5],
                c = t[9],
                h = t[13],
                l = t[2],
                d = t[6],
                u = t[10],
                p = t[14],
                f = t[3],
                m = t[7],
                y = t[11],
                x = t[15],
                g = c * p - h * u,
                w = a * p - h * d,
                M = a * u - c * d,
                T = o * p - h * l,
                N = o * u - c * l,
                v = o * d - a * l;
            return e * (m * g - y * w + x * M) - s * (f * g - y * T + x * N) + n * (f * w - m * T + x * v) - i * (f * M - m * N + y * v)
        }
        determinantAffine() {
            const t = this.elements,
                e = t[0],
                s = t[4],
                n = t[8],
                i = t[1],
                o = t[5],
                a = t[9],
                c = t[2],
                h = t[6],
                l = t[10];
            return e * (o * l - a * h) - s * (i * l - a * c) + n * (i * h - o * c)
        }
        transpose() {
            const t = this.elements;
            let e;
            return e = t[1], t[1] = t[4], t[4] = e, e = t[2], t[2] = t[8], t[8] = e, e = t[6], t[6] = t[9], t[9] = e, e = t[3], t[3] = t[12], t[12] = e, e = t[7], t[7] = t[13], t[13] = e, e = t[11], t[11] = t[14], t[14] = e, this
        }
        setPosition(t, e, s) {
            const n = this.elements;
            return t.isVector3 ? (n[12] = t.x, n[13] = t.y, n[14] = t.z) : (n[12] = t, n[13] = e, n[14] = s), this
        }
        invert() {
            const t = this.elements,
                e = t[0],
                s = t[1],
                n = t[2],
                i = t[3],
                o = t[4],
                a = t[5],
                c = t[6],
                h = t[7],
                l = t[8],
                d = t[9],
                u = t[10],
                p = t[11],
                f = t[12],
                m = t[13],
                y = t[14],
                x = t[15],
                g = e * a - s * o,
                w = e * c - n * o,
                M = e * h - i * o,
                T = s * c - n * a,
                N = s * h - i * a,
                v = n * h - i * c,
                A = l * m - d * f,
                z = l * y - u * f,
                C = l * x - p * f,
                F = d * y - u * m,
                _ = d * x - p * m,
                R = u * x - p * y,
                I = g * R - w * _ + M * F + T * C - N * z + v * A;
            if (I === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
            const L = 1 / I;
            return t[0] = (a * R - c * _ + h * F) * L, t[1] = (n * _ - s * R - i * F) * L, t[2] = (m * v - y * N + x * T) * L, t[3] = (u * N - d * v - p * T) * L, t[4] = (c * C - o * R - h * z) * L, t[5] = (e * R - n * C + i * z) * L, t[6] = (y * M - f * v - x * w) * L, t[7] = (l * v - u * M + p * w) * L, t[8] = (o * _ - a * C + h * A) * L, t[9] = (s * C - e * _ - i * A) * L, t[10] = (f * N - m * M + x * g) * L, t[11] = (d * M - l * N - p * g) * L, t[12] = (a * z - o * F - c * A) * L, t[13] = (e * F - s * z + n * A) * L, t[14] = (m * w - f * T - y * g) * L, t[15] = (l * T - d * w + u * g) * L, this
        }
        scale(t) {
            const e = this.elements,
                s = t.x,
                n = t.y,
                i = t.z;
            return e[0] *= s, e[4] *= n, e[8] *= i, e[1] *= s, e[5] *= n, e[9] *= i, e[2] *= s, e[6] *= n, e[10] *= i, e[3] *= s, e[7] *= n, e[11] *= i, this
        }
        getMaxScaleOnAxis() {
            const t = this.elements,
                e = t[0] * t[0] + t[1] * t[1] + t[2] * t[2],
                s = t[4] * t[4] + t[5] * t[5] + t[6] * t[6],
                n = t[8] * t[8] + t[9] * t[9] + t[10] * t[10];
            return Math.sqrt(Math.max(e, s, n))
        }
        makeTranslation(t, e, s) {
            return t.isVector3 ? this.set(1, 0, 0, t.x, 0, 1, 0, t.y, 0, 0, 1, t.z, 0, 0, 0, 1) : this.set(1, 0, 0, t, 0, 1, 0, e, 0, 0, 1, s, 0, 0, 0, 1), this
        }
        makeRotationX(t) {
            const e = Math.cos(t),
                s = Math.sin(t);
            return this.set(1, 0, 0, 0, 0, e, -s, 0, 0, s, e, 0, 0, 0, 0, 1), this
        }
        makeRotationY(t) {
            const e = Math.cos(t),
                s = Math.sin(t);
            return this.set(e, 0, s, 0, 0, 1, 0, 0, -s, 0, e, 0, 0, 0, 0, 1), this
        }
        makeRotationZ(t) {
            const e = Math.cos(t),
                s = Math.sin(t);
            return this.set(e, -s, 0, 0, s, e, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1), this
        }
        makeRotationAxis(t, e) {
            const s = Math.cos(e),
                n = Math.sin(e),
                i = 1 - s,
                o = t.x,
                a = t.y,
                c = t.z,
                h = i * o,
                l = i * a;
            return this.set(h * o + s, h * a - n * c, h * c + n * a, 0, h * a + n * c, l * a + s, l * c - n * o, 0, h * c - n * a, l * c + n * o, i * c * c + s, 0, 0, 0, 0, 1), this
        }
        makeScale(t, e, s) {
            return this.set(t, 0, 0, 0, 0, e, 0, 0, 0, 0, s, 0, 0, 0, 0, 1), this
        }
        makeShear(t, e, s, n, i, o) {
            return this.set(1, s, i, 0, t, 1, o, 0, e, n, 1, 0, 0, 0, 0, 1), this
        }
        compose(t, e, s) {
            const n = this.elements,
                i = e._x,
                o = e._y,
                a = e._z,
                c = e._w,
                h = i + i,
                l = o + o,
                d = a + a,
                u = i * h,
                p = i * l,
                f = i * d,
                m = o * l,
                y = o * d,
                x = a * d,
                g = c * h,
                w = c * l,
                M = c * d,
                T = s.x,
                N = s.y,
                v = s.z;
            return n[0] = (1 - (m + x)) * T, n[1] = (p + M) * T, n[2] = (f - w) * T, n[3] = 0, n[4] = (p - M) * N, n[5] = (1 - (u + x)) * N, n[6] = (y + g) * N, n[7] = 0, n[8] = (f + w) * v, n[9] = (y - g) * v, n[10] = (1 - (u + m)) * v, n[11] = 0, n[12] = t.x, n[13] = t.y, n[14] = t.z, n[15] = 1, this
        }
        decompose(t, e, s) {
            const n = this.elements;
            t.x = n[12], t.y = n[13], t.z = n[14];
            const i = this.determinantAffine();
            if (i === 0) return s.set(1, 1, 1), e.identity(), this;
            let o = $s.set(n[0], n[1], n[2]).length();
            const a = $s.set(n[4], n[5], n[6]).length(),
                c = $s.set(n[8], n[9], n[10]).length();
            i < 0 && (o = -o), xe.copy(this);
            const h = 1 / o,
                l = 1 / a,
                d = 1 / c;
            return xe.elements[0] *= h, xe.elements[1] *= h, xe.elements[2] *= h, xe.elements[4] *= l, xe.elements[5] *= l, xe.elements[6] *= l, xe.elements[8] *= d, xe.elements[9] *= d, xe.elements[10] *= d, e.setFromRotationMatrix(xe), s.x = o, s.y = a, s.z = c, this
        }
        makePerspective(t, e, s, n, i, o, a = 2e3, c = !1) {
            const h = this.elements,
                l = 2 * i / (e - t),
                d = 2 * i / (s - n),
                u = (e + t) / (e - t),
                p = (s + n) / (s - n);
            let f, m;
            if (c) f = i / (o - i), m = o * i / (o - i);
            else if (a === 2e3) f = -(o + i) / (o - i), m = -2 * o * i / (o - i);
            else if (a === 2001) f = -o / (o - i), m = -o * i / (o - i);
            else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: " + a);
            return h[0] = l, h[4] = 0, h[8] = u, h[12] = 0, h[1] = 0, h[5] = d, h[9] = p, h[13] = 0, h[2] = 0, h[6] = 0, h[10] = f, h[14] = m, h[3] = 0, h[7] = 0, h[11] = -1, h[15] = 0, this
        }
        makeOrthographic(t, e, s, n, i, o, a = 2e3, c = !1) {
            const h = this.elements,
                l = 2 / (e - t),
                d = 2 / (s - n),
                u = -(e + t) / (e - t),
                p = -(s + n) / (s - n);
            let f, m;
            if (c) f = 1 / (o - i), m = o / (o - i);
            else if (a === 2e3) f = -2 / (o - i), m = -(o + i) / (o - i);
            else if (a === 2001) f = -1 / (o - i), m = -i / (o - i);
            else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: " + a);
            return h[0] = l, h[4] = 0, h[8] = 0, h[12] = u, h[1] = 0, h[5] = d, h[9] = 0, h[13] = p, h[2] = 0, h[6] = 0, h[10] = f, h[14] = m, h[3] = 0, h[7] = 0, h[11] = 0, h[15] = 1, this
        }
        equals(t) {
            const e = this.elements,
                s = t.elements;
            for (let n = 0; n < 16; n++)
                if (e[n] !== s[n]) return !1;
            return !0
        }
        fromArray(t, e = 0) {
            for (let s = 0; s < 16; s++) this.elements[s] = t[s + e];
            return this
        }
        toArray(t = [], e = 0) {
            const s = this.elements;
            return t[e] = s[0], t[e + 1] = s[1], t[e + 2] = s[2], t[e + 3] = s[3], t[e + 4] = s[4], t[e + 5] = s[5], t[e + 6] = s[6], t[e + 7] = s[7], t[e + 8] = s[8], t[e + 9] = s[9], t[e + 10] = s[10], t[e + 11] = s[11], t[e + 12] = s[12], t[e + 13] = s[13], t[e + 14] = s[14], t[e + 15] = s[15], t
        }
    };
    Vr.prototype.isMatrix4 = !0;
    let ot = Vr;
    const $s = new S,
        xe = new ot,
        Bu = new S(0, 0, 0),
        Lu = new S(1, 1, 1),
        as = new S,
        Ti = new S,
        Kt = new S,
        uc = new ot,
        dc = new Zt;
    class Pn {
        constructor(t = 0, e = 0, s = 0, n = Pn.DEFAULT_ORDER) {
            this.isEuler = !0, this._x = t, this._y = e, this._z = s, this._order = n
        }
        get x() {
            return this._x
        }
        set x(t) {
            this._x = t, this._onChangeCallback()
        }
        get y() {
            return this._y
        }
        set y(t) {
            this._y = t, this._onChangeCallback()
        }
        get z() {
            return this._z
        }
        set z(t) {
            this._z = t, this._onChangeCallback()
        }
        get order() {
            return this._order
        }
        set order(t) {
            this._order = t, this._onChangeCallback()
        }
        set(t, e, s, n = this._order) {
            return this._x = t, this._y = e, this._z = s, this._order = n, this._onChangeCallback(), this
        }
        clone() {
            return new this.constructor(this._x, this._y, this._z, this._order)
        }
        copy(t) {
            return this._x = t._x, this._y = t._y, this._z = t._z, this._order = t._order, this._onChangeCallback(), this
        }
        setFromRotationMatrix(t, e = this._order, s = !0) {
            const n = t.elements,
                i = n[0],
                o = n[4],
                a = n[8],
                c = n[1],
                h = n[5],
                l = n[9],
                d = n[2],
                u = n[6],
                p = n[10];
            switch (e) {
                case "XYZ":
                    this._y = Math.asin(K(a, -1, 1)), Math.abs(a) < .9999999 ? (this._x = Math.atan2(-l, p), this._z = Math.atan2(-o, i)) : (this._x = Math.atan2(u, h), this._z = 0);
                    break;
                case "YXZ":
                    this._x = Math.asin(-K(l, -1, 1)), Math.abs(l) < .9999999 ? (this._y = Math.atan2(a, p), this._z = Math.atan2(c, h)) : (this._y = Math.atan2(-d, i), this._z = 0);
                    break;
                case "ZXY":
                    this._x = Math.asin(K(u, -1, 1)), Math.abs(u) < .9999999 ? (this._y = Math.atan2(-d, p), this._z = Math.atan2(-o, h)) : (this._y = 0, this._z = Math.atan2(c, i));
                    break;
                case "ZYX":
                    this._y = Math.asin(-K(d, -1, 1)), Math.abs(d) < .9999999 ? (this._x = Math.atan2(u, p), this._z = Math.atan2(c, i)) : (this._x = 0, this._z = Math.atan2(-o, h));
                    break;
                case "YZX":
                    this._z = Math.asin(K(c, -1, 1)), Math.abs(c) < .9999999 ? (this._x = Math.atan2(-l, h), this._y = Math.atan2(-d, i)) : (this._x = 0, this._y = Math.atan2(a, p));
                    break;
                case "XZY":
                    this._z = Math.asin(-K(o, -1, 1)), Math.abs(o) < .9999999 ? (this._x = Math.atan2(u, h), this._y = Math.atan2(a, i)) : (this._x = Math.atan2(-l, p), this._y = 0);
                    break;
                default:
                    tt("Euler: .setFromRotationMatrix() encountered an unknown order: " + e)
            }
            return this._order = e, s === !0 && this._onChangeCallback(), this
        }
        setFromQuaternion(t, e, s) {
            return uc.makeRotationFromQuaternion(t), this.setFromRotationMatrix(uc, e, s)
        }
        setFromVector3(t, e = this._order) {
            return this.set(t.x, t.y, t.z, e)
        }
        reorder(t) {
            return dc.setFromEuler(this), this.setFromQuaternion(dc, t)
        }
        equals(t) {
            return t._x === this._x && t._y === this._y && t._z === this._z && t._order === this._order
        }
        fromArray(t) {
            return this._x = t[0], this._y = t[1], this._z = t[2], t[3] !== void 0 && (this._order = t[3]), this._onChangeCallback(), this
        }
        toArray(t = [], e = 0) {
            return t[e] = this._x, t[e + 1] = this._y, t[e + 2] = this._z, t[e + 3] = this._order, t
        }
        _onChange(t) {
            return this._onChangeCallback = t, this
        }
        _onChangeCallback() {}*[Symbol.iterator]() {
            yield this._x, yield this._y, yield this._z, yield this._order
        }
    }
    Pn.DEFAULT_ORDER = "XYZ";
    class Vu {
        constructor() {
            this.mask = 1
        }
        set(t) {
            this.mask = (1 << t | 0) >>> 0
        }
        enable(t) {
            this.mask |= 1 << t | 0
        }
        enableAll() {
            this.mask = -1
        }
        toggle(t) {
            this.mask ^= 1 << t | 0
        }
        disable(t) {
            this.mask &= ~(1 << t | 0)
        }
        disableAll() {
            this.mask = 0
        }
        test(t) {
            return (this.mask & t.mask) !== 0
        }
        isEnabled(t) {
            return (this.mask & (1 << t | 0)) !== 0
        }
    }
    let Ou = 0;
    const pc = new S,
        Xs = new Zt,
        Ue = new ot,
        Si = new S,
        En = new S,
        Du = new S,
        ku = new Zt,
        fc = new S(1, 0, 0),
        mc = new S(0, 1, 0),
        gc = new S(0, 0, 1),
        yc = {
            type: "added"
        },
        Uu = {
            type: "removed"
        },
        Ys = {
            type: "childadded",
            child: null
        },
        Xr = {
            type: "childremoved",
            child: null
        };
    class Lt extends rs {
        constructor() {
            super(), this.isObject3D = !0, Object.defineProperty(this, "id", {
                value: Ou++
            }), this.uuid = os(), this.name = "", this.type = "Object3D", this.parent = null, this.children = [], this.up = Lt.DEFAULT_UP.clone();
            const t = new S,
                e = new Pn,
                s = new Zt,
                n = new S(1, 1, 1);

            function i() {
                s.setFromEuler(e, !1)
            }

            function o() {
                e.setFromQuaternion(s, void 0, !1)
            }
            e._onChange(i), s._onChange(o), Object.defineProperties(this, {
                position: {
                    configurable: !0,
                    enumerable: !0,
                    value: t
                },
                rotation: {
                    configurable: !0,
                    enumerable: !0,
                    value: e
                },
                quaternion: {
                    configurable: !0,
                    enumerable: !0,
                    value: s
                },
                scale: {
                    configurable: !0,
                    enumerable: !0,
                    value: n
                },
                modelViewMatrix: {
                    value: new ot
                },
                normalMatrix: {
                    value: new $t
                }
            }), this.matrix = new ot, this.matrixWorld = new ot, this.matrixAutoUpdate = Lt.DEFAULT_MATRIX_AUTO_UPDATE, this.matrixWorldAutoUpdate = Lt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE, this.matrixWorldNeedsUpdate = !1, this.layers = new Vu, this.visible = !0, this.castShadow = !1, this.receiveShadow = !1, this.frustumCulled = !0, this.renderOrder = 0, this.animations = [], this.customDepthMaterial = void 0, this.customDistanceMaterial = void 0, this.static = !1, this.userData = {}, this.pivot = null
        }
        onBeforeShadow() {}
        onAfterShadow() {}
        onBeforeRender() {}
        onAfterRender() {}
        applyMatrix4(t) {
            this.matrixAutoUpdate && this.updateMatrix(), this.matrix.premultiply(t), this.matrix.decompose(this.position, this.quaternion, this.scale), this.pivot !== null && this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)
        }
        applyQuaternion(t) {
            return this.quaternion.premultiply(t), this
        }
        setRotationFromAxisAngle(t, e) {
            this.quaternion.setFromAxisAngle(t, e)
        }
        setRotationFromEuler(t) {
            this.quaternion.setFromEuler(t, !0)
        }
        setRotationFromMatrix(t) {
            this.quaternion.setFromRotationMatrix(t)
        }
        setRotationFromQuaternion(t) {
            this.quaternion.copy(t)
        }
        rotateOnAxis(t, e) {
            return Xs.setFromAxisAngle(t, e), this.quaternion.multiply(Xs), this
        }
        rotateOnWorldAxis(t, e) {
            return Xs.setFromAxisAngle(t, e), this.quaternion.premultiply(Xs), this
        }
        rotateX(t) {
            return this.rotateOnAxis(fc, t)
        }
        rotateY(t) {
            return this.rotateOnAxis(mc, t)
        }
        rotateZ(t) {
            return this.rotateOnAxis(gc, t)
        }
        translateOnAxis(t, e) {
            return pc.copy(t).applyQuaternion(this.quaternion), this.position.add(pc.multiplyScalar(e)), this
        }
        translateX(t) {
            return this.translateOnAxis(fc, t)
        }
        translateY(t) {
            return this.translateOnAxis(mc, t)
        }
        translateZ(t) {
            return this.translateOnAxis(gc, t)
        }
        localToWorld(t) {
            return this.updateWorldMatrix(!0, !1), t.applyMatrix4(this.matrixWorld)
        }
        worldToLocal(t) {
            return this.updateWorldMatrix(!0, !1), t.applyMatrix4(Ue.copy(this.matrixWorld).invert())
        }
        lookAt(t, e, s) {
            t.isVector3 ? Si.copy(t) : Si.set(t, e, s);
            const n = this.parent;
            this.updateWorldMatrix(!0, !1), En.setFromMatrixPosition(this.matrixWorld), this.isCamera || this.isLight ? Ue.lookAt(En, Si, this.up) : Ue.lookAt(Si, En, this.up), this.quaternion.setFromRotationMatrix(Ue), n && (Ue.extractRotation(n.matrixWorld), Xs.setFromRotationMatrix(Ue), this.quaternion.premultiply(Xs.invert()))
        }
        add(t) {
            if (arguments.length > 1) {
                for (let e = 0; e < arguments.length; e++) this.add(arguments[e]);
                return this
            }
            return t === this ? (it("Object3D.add: object can't be added as a child of itself.", t), this) : (t && t.isObject3D ? (t.removeFromParent(), t.parent = this, this.children.push(t), t.dispatchEvent(yc), Ys.child = t, this.dispatchEvent(Ys), Ys.child = null) : it("Object3D.add: object not an instance of THREE.Object3D.", t), this)
        }
        remove(t) {
            if (arguments.length > 1) {
                for (let s = 0; s < arguments.length; s++) this.remove(arguments[s]);
                return this
            }
            const e = this.children.indexOf(t);
            return e !== -1 && (t.parent = null, this.children.splice(e, 1), t.dispatchEvent(Uu), Xr.child = t, this.dispatchEvent(Xr), Xr.child = null), this
        }
        removeFromParent() {
            const t = this.parent;
            return t !== null && t.remove(this), this
        }
        clear() {
            return this.remove(...this.children)
        }
        attach(t) {
            return this.updateWorldMatrix(!0, !1), Ue.copy(this.matrixWorld).invert(), t.parent !== null && (t.parent.updateWorldMatrix(!0, !1), Ue.multiply(t.parent.matrixWorld)), t.applyMatrix4(Ue), t.removeFromParent(), t.parent = this, this.children.push(t), t.updateWorldMatrix(!1, !0), t.dispatchEvent(yc), Ys.child = t, this.dispatchEvent(Ys), Ys.child = null, this
        }
        getObjectById(t) {
            return this.getObjectByProperty("id", t)
        }
        getObjectByName(t) {
            return this.getObjectByProperty("name", t)
        }
        getObjectByProperty(t, e) {
            if (this[t] === e) return this;
            for (let s = 0, n = this.children.length; s < n; s++) {
                const o = this.children[s].getObjectByProperty(t, e);
                if (o !== void 0) return o
            }
        }
        getObjectsByProperty(t, e, s = []) {
            this[t] === e && s.push(this);
            const n = this.children;
            for (let i = 0, o = n.length; i < o; i++) n[i].getObjectsByProperty(t, e, s);
            return s
        }
        getWorldPosition(t) {
            return this.updateWorldMatrix(!0, !1), t.setFromMatrixPosition(this.matrixWorld)
        }
        getWorldQuaternion(t) {
            return this.updateWorldMatrix(!0, !1), this.matrixWorld.decompose(En, t, Du), t
        }
        getWorldScale(t) {
            return this.updateWorldMatrix(!0, !1), this.matrixWorld.decompose(En, ku, t), t
        }
        getWorldDirection(t) {
            this.updateWorldMatrix(!0, !1);
            const e = this.matrixWorld.elements;
            return t.set(e[8], e[9], e[10]).normalize()
        }
        raycast() {}
        intersectsFrustum() {
            return !0
        }
        traverse(t) {
            t(this);
            const e = this.children;
            for (let s = 0, n = e.length; s < n; s++) e[s].traverse(t)
        }
        traverseVisible(t) {
            if (this.visible === !1) return;
            t(this);
            const e = this.children;
            for (let s = 0, n = e.length; s < n; s++) e[s].traverseVisible(t)
        }
        traverseAncestors(t) {
            const e = this.parent;
            e !== null && (t(e), e.traverseAncestors(t))
        }
        updateMatrix() {
            this.matrix.compose(this.position, this.quaternion, this.scale);
            const t = this.pivot;
            if (t !== null) {
                const e = t.x,
                    s = t.y,
                    n = t.z,
                    i = this.matrix.elements;
                i[12] += e - i[0] * e - i[4] * s - i[8] * n, i[13] += s - i[1] * e - i[5] * s - i[9] * n, i[14] += n - i[2] * e - i[6] * s - i[10] * n
            }
            this.matrixWorldNeedsUpdate = !0
        }
        updateMatrixWorld(t) {
            this.matrixAutoUpdate && this.updateMatrix(), (this.matrixWorldNeedsUpdate || t) && (this.matrixWorldAutoUpdate === !0 && (this.parent === null ? this.matrixWorld.copy(this.matrix) : this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix)), this.matrixWorldNeedsUpdate = !1, t = !0);
            const e = this.children;
            for (let s = 0, n = e.length; s < n; s++) e[s].updateMatrixWorld(t)
        }
        updateWorldMatrix(t, e, s = !1) {
            const n = this.parent;
            if (t === !0 && n !== null && n.updateWorldMatrix(!0, !1), this.matrixAutoUpdate && this.updateMatrix(), (this.matrixWorldNeedsUpdate || s) && (this.matrixWorldAutoUpdate === !0 && (this.parent === null ? this.matrixWorld.copy(this.matrix) : this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix)), this.matrixWorldNeedsUpdate = !1, s = !0), e === !0) {
                const i = this.children;
                for (let o = 0, a = i.length; o < a; o++) i[o].updateWorldMatrix(!1, !0, s)
            }
        }
        toJSON(t) {
            const e = t === void 0 || typeof t == "string",
                s = {};
            e && (t = {
                geometries: {},
                materials: {},
                textures: {},
                images: {},
                shapes: {},
                skeletons: {},
                animations: {},
                nodes: {}
            }, s.metadata = {
                version: 4.7,
                type: "Object",
                generator: "Object3D.toJSON"
            });
            const n = {};
            n.uuid = this.uuid, n.type = this.type, n.name = this.name, n.castShadow = this.castShadow, n.receiveShadow = this.receiveShadow, n.visible = this.visible, n.frustumCulled = this.frustumCulled, n.renderOrder = this.renderOrder, n.static = this.static, n.matrixAutoUpdate = this.matrixAutoUpdate, Object.keys(this.userData).length > 0 && (n.userData = this.userData), n.layers = this.layers.mask, n.matrix = this.matrix.toArray(), n.up = this.up.toArray(), this.pivot !== null && (n.pivot = this.pivot.toArray()), this.morphTargetDictionary !== void 0 && (n.morphTargetDictionary = Object.assign({}, this.morphTargetDictionary)), this.morphTargetInfluences !== void 0 && (n.morphTargetInfluences = this.morphTargetInfluences.slice()), this.isInstancedMesh && (n.type = "InstancedMesh", n.count = this.count, n.instanceMatrix = this.instanceMatrix.toJSON(), this.instanceColor !== null && (n.instanceColor = this.instanceColor.toJSON())), this.isBatchedMesh && (n.type = "BatchedMesh", n.perObjectFrustumCulled = this.perObjectFrustumCulled, n.sortObjects = this.sortObjects, n.drawRanges = this._drawRanges, n.reservedRanges = this._reservedRanges, n.geometryInfo = this._geometryInfo.map(a => ({
                ...a,
                boundingBox: a.boundingBox ? a.boundingBox.toJSON() : void 0,
                boundingSphere: a.boundingSphere ? a.boundingSphere.toJSON() : void 0
            })), n.instanceInfo = this._instanceInfo.map(a => ({
                ...a
            })), n.availableInstanceIds = this._availableInstanceIds.slice(), n.availableGeometryIds = this._availableGeometryIds.slice(), n.nextIndexStart = this._nextIndexStart, n.nextVertexStart = this._nextVertexStart, n.geometryCount = this._geometryCount, n.maxInstanceCount = this._maxInstanceCount, n.maxVertexCount = this._maxVertexCount, n.maxIndexCount = this._maxIndexCount, n.geometryInitialized = this._geometryInitialized, n.matricesTexture = this._matricesTexture.toJSON(t), n.indirectTexture = this._indirectTexture.toJSON(t), this._colorsTexture !== null && (n.colorsTexture = this._colorsTexture.toJSON(t)), this.boundingSphere !== null && (n.boundingSphere = this.boundingSphere.toJSON()), this.boundingBox !== null && (n.boundingBox = this.boundingBox.toJSON()));

            function i(a, c) {
                return a[c.uuid] === void 0 && (a[c.uuid] = c.toJSON(t)), c.uuid
            }
            if (this.isScene) this.background && (this.background.isColor ? n.background = this.background.toJSON() : this.background.isTexture && (n.background = this.background.toJSON(t).uuid)), this.environment && this.environment.isTexture && this.environment.isRenderTargetTexture !== !0 && (n.environment = this.environment.toJSON(t).uuid);
            else if (this.isMesh || this.isLine || this.isPoints) {
                n.geometry = i(t.geometries, this.geometry);
                const a = this.geometry.parameters;
                if (a !== void 0 && a.shapes !== void 0) {
                    const c = a.shapes;
                    if (Array.isArray(c))
                        for (let h = 0, l = c.length; h < l; h++) {
                            const d = c[h];
                            i(t.shapes, d)
                        } else i(t.shapes, c)
                }
            }
            if (this.isSkinnedMesh && (n.bindMode = this.bindMode, n.bindMatrix = this.bindMatrix.toArray(), this.skeleton !== void 0 && (i(t.skeletons, this.skeleton), n.skeleton = this.skeleton.uuid)), this.material !== void 0)
                if (Array.isArray(this.material)) {
                    const a = [];
                    for (let c = 0, h = this.material.length; c < h; c++) a.push(i(t.materials, this.material[c]));
                    n.material = a
                } else n.material = i(t.materials, this.material);
            if (this.children.length > 0) {
                n.children = [];
                for (let a = 0; a < this.children.length; a++) n.children.push(this.children[a].toJSON(t).object)
            }
            if (this.animations.length > 0) {
                n.animations = [];
                for (let a = 0; a < this.animations.length; a++) {
                    const c = this.animations[a];
                    n.animations.push(i(t.animations, c))
                }
            }
            if (e) {
                const a = o(t.geometries),
                    c = o(t.materials),
                    h = o(t.textures),
                    l = o(t.images),
                    d = o(t.shapes),
                    u = o(t.skeletons),
                    p = o(t.animations),
                    f = o(t.nodes);
                a.length > 0 && (s.geometries = a), c.length > 0 && (s.materials = c), h.length > 0 && (s.textures = h), l.length > 0 && (s.images = l), d.length > 0 && (s.shapes = d), u.length > 0 && (s.skeletons = u), p.length > 0 && (s.animations = p), f.length > 0 && (s.nodes = f)
            }
            return s.object = n, s;

            function o(a) {
                const c = [];
                for (const h in a) {
                    const l = a[h];
                    delete l.metadata, c.push(l)
                }
                return c
            }
        }
        clone(t) {
            return new this.constructor().copy(this, t)
        }
        copy(t, e = !0) {
            if (this.name = t.name, this.up.copy(t.up), this.position.copy(t.position), this.rotation.order = t.rotation.order, this.quaternion.copy(t.quaternion), this.scale.copy(t.scale), this.pivot = t.pivot !== null ? t.pivot.clone() : null, this.matrix.copy(t.matrix), this.matrixWorld.copy(t.matrixWorld), this.matrixAutoUpdate = t.matrixAutoUpdate, this.matrixWorldAutoUpdate = t.matrixWorldAutoUpdate, this.matrixWorldNeedsUpdate = t.matrixWorldNeedsUpdate, this.layers.mask = t.layers.mask, this.visible = t.visible, this.castShadow = t.castShadow, this.receiveShadow = t.receiveShadow, this.frustumCulled = t.frustumCulled, this.renderOrder = t.renderOrder, this.static = t.static, this.animations = t.animations.slice(), this.userData = JSON.parse(JSON.stringify(t.userData)), e === !0)
                for (let s = 0; s < t.children.length; s++) {
                    const n = t.children[s];
                    this.add(n.clone())
                }
            return this
        }
        dispose() {
            this.dispatchEvent({
                type: "dispose"
            })
        }
    }
    Lt.DEFAULT_UP = new S(0, 1, 0), Lt.DEFAULT_MATRIX_AUTO_UPDATE = !0, Lt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE = !0;
    const xc = {
            aliceblue: 15792383,
            antiquewhite: 16444375,
            aqua: 65535,
            aquamarine: 8388564,
            azure: 15794175,
            beige: 16119260,
            bisque: 16770244,
            black: 0,
            blanchedalmond: 16772045,
            blue: 255,
            blueviolet: 9055202,
            brown: 10824234,
            burlywood: 14596231,
            cadetblue: 6266528,
            chartreuse: 8388352,
            chocolate: 13789470,
            coral: 16744272,
            cornflowerblue: 6591981,
            cornsilk: 16775388,
            crimson: 14423100,
            cyan: 65535,
            darkblue: 139,
            darkcyan: 35723,
            darkgoldenrod: 12092939,
            darkgray: 11119017,
            darkgreen: 25600,
            darkgrey: 11119017,
            darkkhaki: 12433259,
            darkmagenta: 9109643,
            darkolivegreen: 5597999,
            darkorange: 16747520,
            darkorchid: 10040012,
            darkred: 9109504,
            darksalmon: 15308410,
            darkseagreen: 9419919,
            darkslateblue: 4734347,
            darkslategray: 3100495,
            darkslategrey: 3100495,
            darkturquoise: 52945,
            darkviolet: 9699539,
            deeppink: 16716947,
            deepskyblue: 49151,
            dimgray: 6908265,
            dimgrey: 6908265,
            dodgerblue: 2003199,
            firebrick: 11674146,
            floralwhite: 16775920,
            forestgreen: 2263842,
            fuchsia: 16711935,
            gainsboro: 14474460,
            ghostwhite: 16316671,
            gold: 16766720,
            goldenrod: 14329120,
            gray: 8421504,
            green: 32768,
            greenyellow: 11403055,
            grey: 8421504,
            honeydew: 15794160,
            hotpink: 16738740,
            indianred: 13458524,
            indigo: 4915330,
            ivory: 16777200,
            khaki: 15787660,
            lavender: 15132410,
            lavenderblush: 16773365,
            lawngreen: 8190976,
            lemonchiffon: 16775885,
            lightblue: 11393254,
            lightcoral: 15761536,
            lightcyan: 14745599,
            lightgoldenrodyellow: 16448210,
            lightgray: 13882323,
            lightgreen: 9498256,
            lightgrey: 13882323,
            lightpink: 16758465,
            lightsalmon: 16752762,
            lightseagreen: 2142890,
            lightskyblue: 8900346,
            lightslategray: 7833753,
            lightslategrey: 7833753,
            lightsteelblue: 11584734,
            lightyellow: 16777184,
            lime: 65280,
            limegreen: 3329330,
            linen: 16445670,
            magenta: 16711935,
            maroon: 8388608,
            mediumaquamarine: 6737322,
            mediumblue: 205,
            mediumorchid: 12211667,
            mediumpurple: 9662683,
            mediumseagreen: 3978097,
            mediumslateblue: 8087790,
            mediumspringgreen: 64154,
            mediumturquoise: 4772300,
            mediumvioletred: 13047173,
            midnightblue: 1644912,
            mintcream: 16121850,
            mistyrose: 16770273,
            moccasin: 16770229,
            navajowhite: 16768685,
            navy: 128,
            oldlace: 16643558,
            olive: 8421376,
            olivedrab: 7048739,
            orange: 16753920,
            orangered: 16729344,
            orchid: 14315734,
            palegoldenrod: 15657130,
            palegreen: 10025880,
            paleturquoise: 11529966,
            palevioletred: 14381203,
            papayawhip: 16773077,
            peachpuff: 16767673,
            peru: 13468991,
            pink: 16761035,
            plum: 14524637,
            powderblue: 11591910,
            purple: 8388736,
            rebeccapurple: 6697881,
            red: 16711680,
            rosybrown: 12357519,
            royalblue: 4286945,
            saddlebrown: 9127187,
            salmon: 16416882,
            sandybrown: 16032864,
            seagreen: 3050327,
            seashell: 16774638,
            sienna: 10506797,
            silver: 12632256,
            skyblue: 8900331,
            slateblue: 6970061,
            slategray: 7372944,
            slategrey: 7372944,
            snow: 16775930,
            springgreen: 65407,
            steelblue: 4620980,
            tan: 13808780,
            teal: 32896,
            thistle: 14204888,
            tomato: 16737095,
            turquoise: 4251856,
            violet: 15631086,
            wheat: 16113331,
            white: 16777215,
            whitesmoke: 16119285,
            yellow: 16776960,
            yellowgreen: 10145074
        },
        cs = {
            h: 0,
            s: 0,
            l: 0
        },
        Ni = {
            h: 0,
            s: 0,
            l: 0
        };

    function Yr(r, t, e) {
        return e < 0 && (e += 1), e > 1 && (e -= 1), e < 1 / 6 ? r + (t - r) * 6 * e : e < 1 / 2 ? t : e < 2 / 3 ? r + (t - r) * 6 * (2 / 3 - e) : r
    }
    class ae {
        constructor(t, e, s) {
            return this.isColor = !0, this.r = 1, this.g = 1, this.b = 1, this.set(t, e, s)
        }
        set(t, e, s) {
            if (e === void 0 && s === void 0) {
                const n = t;
                n && n.isColor ? this.copy(n) : typeof n == "number" ? this.setHex(n) : typeof n == "string" && this.setStyle(n)
            } else this.setRGB(t, e, s);
            return this
        }
        setScalar(t) {
            return this.r = t, this.g = t, this.b = t, this
        }
        setHex(t, e = ye) {
            return t = Math.floor(t), this.r = (t >> 16 & 255) / 255, this.g = (t >> 8 & 255) / 255, this.b = (t & 255) / 255, vt.colorSpaceToWorking(this, e), this
        }
        setRGB(t, e, s, n = vt.workingColorSpace) {
            return this.r = t, this.g = e, this.b = s, vt.colorSpaceToWorking(this, n), this
        }
        setHSL(t, e, s, n = vt.workingColorSpace) {
            if (t = zu(t, 1), e = K(e, 0, 1), s = K(s, 0, 1), e === 0) this.r = this.g = this.b = s;
            else {
                const i = s <= .5 ? s * (1 + e) : s + e - s * e,
                    o = 2 * s - i;
                this.r = Yr(o, i, t + 1 / 3), this.g = Yr(o, i, t), this.b = Yr(o, i, t - 1 / 3)
            }
            return vt.colorSpaceToWorking(this, n), this
        }
        setStyle(t, e = ye) {
            function s(i) {
                i !== void 0 && parseFloat(i) < 1 && tt("Color: Alpha component of " + t + " will be ignored.")
            }
            let n;
            if (n = /^(\w+)\(([^\)]*)\)/.exec(t)) {
                let i;
                const o = n[1],
                    a = n[2];
                switch (o) {
                    case "rgb":
                    case "rgba":
                        if (i = /^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a)) return s(i[4]), this.setRGB(Math.min(255, parseInt(i[1], 10)) / 255, Math.min(255, parseInt(i[2], 10)) / 255, Math.min(255, parseInt(i[3], 10)) / 255, e);
                        if (i = /^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a)) return s(i[4]), this.setRGB(Math.min(100, parseFloat(i[1])) / 100, Math.min(100, parseFloat(i[2])) / 100, Math.min(100, parseFloat(i[3])) / 100, e);
                        break;
                    case "hsl":
                    case "hsla":
                        if (i = /^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a)) return s(i[4]), this.setHSL(parseFloat(i[1]) / 360, parseFloat(i[2]) / 100, parseFloat(i[3]) / 100, e);
                        break;
                    default:
                        tt("Color: Unknown color model " + t)
                }
            } else if (n = /^\#([A-Fa-f\d]+)$/.exec(t)) {
                const i = n[1],
                    o = i.length;
                if (o === 3) return this.setRGB(parseInt(i.charAt(0), 16) / 15, parseInt(i.charAt(1), 16) / 15, parseInt(i.charAt(2), 16) / 15, e);
                if (o === 6) return this.setHex(parseInt(i, 16), e);
                tt("Color: Invalid hex color " + t)
            } else if (t && t.length > 0) return this.setColorName(t, e);
            return this
        }
        setColorName(t, e = ye) {
            const s = xc[t.toLowerCase()];
            return s !== void 0 ? this.setHex(s, e) : tt("Color: Unknown color " + t), this
        }
        clone() {
            return new this.constructor(this.r, this.g, this.b)
        }
        copy(t) {
            return this.r = t.r, this.g = t.g, this.b = t.b, this
        }
        copySRGBToLinear(t) {
            return this.r = ke(t.r), this.g = ke(t.g), this.b = ke(t.b), this
        }
        copyLinearToSRGB(t) {
            return this.r = qs(t.r), this.g = qs(t.g), this.b = qs(t.b), this
        }
        convertSRGBToLinear() {
            return this.copySRGBToLinear(this), this
        }
        convertLinearToSRGB() {
            return this.copyLinearToSRGB(this), this
        }
        getHex(t = ye) {
            return vt.workingToColorSpace(Vt.copy(this), t), Math.round(K(Vt.r * 255, 0, 255)) * 65536 + Math.round(K(Vt.g * 255, 0, 255)) * 256 + Math.round(K(Vt.b * 255, 0, 255))
        }
        getHexString(t = ye) {
            return ("000000" + this.getHex(t).toString(16)).slice(-6)
        }
        getHSL(t, e = vt.workingColorSpace) {
            vt.workingToColorSpace(Vt.copy(this), e);
            const s = Vt.r,
                n = Vt.g,
                i = Vt.b,
                o = Math.max(s, n, i),
                a = Math.min(s, n, i);
            let c, h;
            const l = (a + o) / 2;
            if (a === o) c = 0, h = 0;
            else {
                const d = o - a;
                switch (h = l <= .5 ? d / (o + a) : d / (2 - o - a), o) {
                    case s:
                        c = (n - i) / d + (n < i ? 6 : 0);
                        break;
                    case n:
                        c = (i - s) / d + 2;
                        break;
                    case i:
                        c = (s - n) / d + 4;
                        break
                }
                c /= 6
            }
            return t.h = c, t.s = h, t.l = l, t
        }
        getRGB(t, e = vt.workingColorSpace) {
            return vt.workingToColorSpace(Vt.copy(this), e), t.r = Vt.r, t.g = Vt.g, t.b = Vt.b, t
        }
        getStyle(t = ye) {
            vt.workingToColorSpace(Vt.copy(this), t);
            const e = Vt.r,
                s = Vt.g,
                n = Vt.b;
            return t !== ye ? `color(${t} ${e.toFixed(3)} ${s.toFixed(3)} ${n.toFixed(3)})` : `rgb(${Math.round(e*255)},${Math.round(s*255)},${Math.round(n*255)})`
        }
        offsetHSL(t, e, s) {
            return this.getHSL(cs), this.setHSL(cs.h + t, cs.s + e, cs.l + s)
        }
        add(t) {
            return this.r += t.r, this.g += t.g, this.b += t.b, this
        }
        addColors(t, e) {
            return this.r = t.r + e.r, this.g = t.g + e.g, this.b = t.b + e.b, this
        }
        addScalar(t) {
            return this.r += t, this.g += t, this.b += t, this
        }
        sub(t) {
            return this.r = Math.max(0, this.r - t.r), this.g = Math.max(0, this.g - t.g), this.b = Math.max(0, this.b - t.b), this
        }
        multiply(t) {
            return this.r *= t.r, this.g *= t.g, this.b *= t.b, this
        }
        multiplyScalar(t) {
            return this.r *= t, this.g *= t, this.b *= t, this
        }
        lerp(t, e) {
            return this.r += (t.r - this.r) * e, this.g += (t.g - this.g) * e, this.b += (t.b - this.b) * e, this
        }
        lerpColors(t, e, s) {
            return this.r = t.r + (e.r - t.r) * s, this.g = t.g + (e.g - t.g) * s, this.b = t.b + (e.b - t.b) * s, this
        }
        lerpHSL(t, e) {
            this.getHSL(cs), t.getHSL(Ni);
            const s = Wr(cs.h, Ni.h, e),
                n = Wr(cs.s, Ni.s, e),
                i = Wr(cs.l, Ni.l, e);
            return this.setHSL(s, n, i), this
        }
        setFromVector3(t) {
            return this.r = t.x, this.g = t.y, this.b = t.z, this
        }
        applyMatrix3(t) {
            const e = this.r,
                s = this.g,
                n = this.b,
                i = t.elements;
            return this.r = i[0] * e + i[3] * s + i[6] * n, this.g = i[1] * e + i[4] * s + i[7] * n, this.b = i[2] * e + i[5] * s + i[8] * n, this
        }
        equals(t) {
            return t.r === this.r && t.g === this.g && t.b === this.b
        }
        fromArray(t, e = 0) {
            return this.r = t[e], this.g = t[e + 1], this.b = t[e + 2], this
        }
        toArray(t = [], e = 0) {
            return t[e] = this.r, t[e + 1] = this.g, t[e + 2] = this.b, t
        }
        fromBufferAttribute(t, e) {
            return this.r = t.getX(e), this.g = t.getY(e), this.b = t.getZ(e), this
        }
        toJSON() {
            return this.getHex()
        }*[Symbol.iterator]() {
            yield this.r, yield this.g, yield this.b
        }
    }
    const Vt = new ae;
    ae.NAMES = xc;
    const we = new S,
        We = new S,
        Jr = new S,
        He = new S,
        Js = new S,
        Zs = new S,
        wc = new S,
        Zr = new S,
        Kr = new S,
        Qr = new S,
        jr = new oe,
        to = new oe,
        eo = new oe;
    class It {
        constructor(t = new S, e = new S, s = new S) {
            this.a = t, this.b = e, this.c = s
        }
        static getNormal(t, e, s, n) {
            n.subVectors(s, e), we.subVectors(t, e), n.cross(we);
            const i = n.lengthSq();
            return i > 0 ? n.multiplyScalar(1 / Math.sqrt(i)) : n.set(0, 0, 0)
        }
        static getBarycoord(t, e, s, n, i) {
            we.subVectors(n, e), We.subVectors(s, e), Jr.subVectors(t, e);
            const o = we.dot(we),
                a = we.dot(We),
                c = we.dot(Jr),
                h = We.dot(We),
                l = We.dot(Jr),
                d = o * h - a * a;
            if (d === 0) return i.set(0, 0, 0), null;
            const u = 1 / d,
                p = (h * c - a * l) * u,
                f = (o * l - a * c) * u;
            return i.set(1 - p - f, f, p)
        }
        static containsPoint(t, e, s, n) {
            return this.getBarycoord(t, e, s, n, He) === null ? !1 : He.x >= 0 && He.y >= 0 && He.x + He.y <= 1
        }
        static getInterpolation(t, e, s, n, i, o, a, c) {
            return this.getBarycoord(t, e, s, n, He) === null ? (c.x = 0, c.y = 0, "z" in c && (c.z = 0), "w" in c && (c.w = 0), null) : (c.setScalar(0), c.addScaledVector(i, He.x), c.addScaledVector(o, He.y), c.addScaledVector(a, He.z), c)
        }
        static getInterpolatedAttribute(t, e, s, n, i, o) {
            return jr.setScalar(0), to.setScalar(0), eo.setScalar(0), jr.fromBufferAttribute(t, e), to.fromBufferAttribute(t, s), eo.fromBufferAttribute(t, n), o.setScalar(0), o.addScaledVector(jr, i.x), o.addScaledVector(to, i.y), o.addScaledVector(eo, i.z), o
        }
        static isFrontFacing(t, e, s, n) {
            return we.subVectors(s, e), We.subVectors(t, e), we.cross(We).dot(n) < 0
        }
        set(t, e, s) {
            return this.a.copy(t), this.b.copy(e), this.c.copy(s), this
        }
        setFromPointsAndIndices(t, e, s, n) {
            return this.a.copy(t[e]), this.b.copy(t[s]), this.c.copy(t[n]), this
        }
        setFromAttributeAndIndices(t, e, s, n) {
            return this.a.fromBufferAttribute(t, e), this.b.fromBufferAttribute(t, s), this.c.fromBufferAttribute(t, n), this
        }
        clone() {
            return new this.constructor().copy(this)
        }
        copy(t) {
            return this.a.copy(t.a), this.b.copy(t.b), this.c.copy(t.c), this
        }
        getArea() {
            return we.subVectors(this.c, this.b), We.subVectors(this.a, this.b), we.cross(We).length() * .5
        }
        getMidpoint(t) {
            return t.addVectors(this.a, this.b).add(this.c).multiplyScalar(1 / 3)
        }
        getNormal(t) {
            return It.getNormal(this.a, this.b, this.c, t)
        }
        getPlane(t) {
            return t.setFromCoplanarPoints(this.a, this.b, this.c)
        }
        getBarycoord(t, e) {
            return It.getBarycoord(t, this.a, this.b, this.c, e)
        }
        getInterpolation(t, e, s, n, i) {
            return It.getInterpolation(t, this.a, this.b, this.c, e, s, n, i)
        }
        containsPoint(t) {
            return It.containsPoint(t, this.a, this.b, this.c)
        }
        isFrontFacing(t) {
            return It.isFrontFacing(this.a, this.b, this.c, t)
        }
        intersectsBox(t) {
            return t.intersectsTriangle(this)
        }
        closestPointToPoint(t, e) {
            const s = this.a,
                n = this.b,
                i = this.c;
            let o, a;
            Js.subVectors(n, s), Zs.subVectors(i, s), Zr.subVectors(t, s);
            const c = Js.dot(Zr),
                h = Zs.dot(Zr);
            if (c <= 0 && h <= 0) return e.copy(s);
            Kr.subVectors(t, n);
            const l = Js.dot(Kr),
                d = Zs.dot(Kr);
            if (l >= 0 && d <= l) return e.copy(n);
            const u = c * d - l * h;
            if (u <= 0 && c >= 0 && l <= 0 && c - l > 0) return o = c / (c - l), e.copy(s).addScaledVector(Js, o);
            Qr.subVectors(t, i);
            const p = Js.dot(Qr),
                f = Zs.dot(Qr);
            if (f >= 0 && p <= f) return e.copy(i);
            const m = p * h - c * f;
            if (m <= 0 && h >= 0 && f <= 0) return a = h / (h - f), e.copy(s).addScaledVector(Zs, a);
            const y = l * f - p * d;
            if (y <= 0 && d - l >= 0 && p - f >= 0) return wc.subVectors(i, n), a = (d - l) / (d - l + (p - f)), e.copy(n).addScaledVector(wc, a);
            const x = 1 / (y + m + u);
            return o = m * x, a = u * x, e.copy(s).addScaledVector(Js, o).addScaledVector(Zs, a)
        }
        equals(t) {
            return t.a.equals(this.a) && t.b.equals(this.b) && t.c.equals(this.c)
        }
    }
    class Ut {
        constructor(t = new S(1 / 0, 1 / 0, 1 / 0), e = new S(-1 / 0, -1 / 0, -1 / 0)) {
            this.isBox3 = !0, this.min = t, this.max = e
        }
        set(t, e) {
            return this.min.copy(t), this.max.copy(e), this
        }
        setFromArray(t) {
            this.makeEmpty();
            for (let e = 0, s = t.length; e < s; e += 3) this.expandByPoint(Me.fromArray(t, e));
            return this
        }
        setFromBufferAttribute(t) {
            this.makeEmpty();
            for (let e = 0, s = t.count; e < s; e++) this.expandByPoint(Me.fromBufferAttribute(t, e));
            return this
        }
        setFromPoints(t) {
            this.makeEmpty();
            for (let e = 0, s = t.length; e < s; e++) this.expandByPoint(t[e]);
            return this
        }
        setFromCenterAndSize(t, e) {
            const s = Me.copy(e).multiplyScalar(.5);
            return this.min.copy(t).sub(s), this.max.copy(t).add(s), this
        }
        setFromObject(t, e = !1) {
            return this.makeEmpty(), this.expandByObject(t, e)
        }
        clone() {
            return new this.constructor().copy(this)
        }
        copy(t) {
            return this.min.copy(t.min), this.max.copy(t.max), this
        }
        makeEmpty() {
            return this.min.x = this.min.y = this.min.z = 1 / 0, this.max.x = this.max.y = this.max.z = -1 / 0, this
        }
        isEmpty() {
            return this.max.x < this.min.x || this.max.y < this.min.y || this.max.z < this.min.z
        }
        getCenter(t) {
            return this.isEmpty() ? t.set(0, 0, 0) : t.addVectors(this.min, this.max).multiplyScalar(.5)
        }
        getSize(t) {
            return this.isEmpty() ? t.set(0, 0, 0) : t.subVectors(this.max, this.min)
        }
        expandByPoint(t) {
            return this.min.min(t), this.max.max(t), this
        }
        expandByVector(t) {
            return this.min.sub(t), this.max.add(t), this
        }
        expandByScalar(t) {
            return this.min.addScalar(-t), this.max.addScalar(t), this
        }
        expandByObject(t, e = !1) {
            t.updateWorldMatrix(!1, !1);
            const s = t.geometry;
            if (s !== void 0) {
                const i = s.getAttribute("position");
                if (e === !0 && i !== void 0 && t.isInstancedMesh !== !0 && t.isBatchedMesh !== !0)
                    for (let o = 0, a = i.count; o < a; o++) t.isMesh === !0 ? t.getVertexPosition(o, Me) : Me.fromBufferAttribute(i, o), Me.applyMatrix4(t.matrixWorld), this.expandByPoint(Me);
                else t.boundingBox !== void 0 ? (t.boundingBox === null && t.computeBoundingBox(), Ai.copy(t.boundingBox)) : (s.boundingBox === null && s.computeBoundingBox(), Ai.copy(s.boundingBox)), Ai.applyMatrix4(t.matrixWorld), this.union(Ai)
            }
            const n = t.children;
            for (let i = 0, o = n.length; i < o; i++) this.expandByObject(n[i], e);
            return this
        }
        containsPoint(t) {
            return t.x >= this.min.x && t.x <= this.max.x && t.y >= this.min.y && t.y <= this.max.y && t.z >= this.min.z && t.z <= this.max.z
        }
        containsBox(t) {
            return this.min.x <= t.min.x && t.max.x <= this.max.x && this.min.y <= t.min.y && t.max.y <= this.max.y && this.min.z <= t.min.z && t.max.z <= this.max.z
        }
        getParameter(t, e) {
            return e.set((t.x - this.min.x) / (this.max.x - this.min.x), (t.y - this.min.y) / (this.max.y - this.min.y), (t.z - this.min.z) / (this.max.z - this.min.z))
        }
        intersectsBox(t) {
            return t.max.x >= this.min.x && t.min.x <= this.max.x && t.max.y >= this.min.y && t.min.y <= this.max.y && t.max.z >= this.min.z && t.min.z <= this.max.z
        }
        intersectsSphere(t) {
            return this.clampPoint(t.center, Me), Me.distanceToSquared(t.center) <= t.radius * t.radius
        }
        intersectsPlane(t) {
            let e, s;
            return t.normal.x > 0 ? (e = t.normal.x * this.min.x, s = t.normal.x * this.max.x) : (e = t.normal.x * this.max.x, s = t.normal.x * this.min.x), t.normal.y > 0 ? (e += t.normal.y * this.min.y, s += t.normal.y * this.max.y) : (e += t.normal.y * this.max.y, s += t.normal.y * this.min.y), t.normal.z > 0 ? (e += t.normal.z * this.min.z, s += t.normal.z * this.max.z) : (e += t.normal.z * this.max.z, s += t.normal.z * this.min.z), e <= -t.constant && s >= -t.constant
        }
        intersectsTriangle(t) {
            if (this.isEmpty()) return !1;
            this.getCenter(Rn), vi.subVectors(this.max, Rn), Ks.subVectors(t.a, Rn), Qs.subVectors(t.b, Rn), js.subVectors(t.c, Rn), ls.subVectors(Qs, Ks), hs.subVectors(js, Qs), Ts.subVectors(Ks, js);
            let e = [0, -ls.z, ls.y, 0, -hs.z, hs.y, 0, -Ts.z, Ts.y, ls.z, 0, -ls.x, hs.z, 0, -hs.x, Ts.z, 0, -Ts.x, -ls.y, ls.x, 0, -hs.y, hs.x, 0, -Ts.y, Ts.x, 0];
            return !so(e, Ks, Qs, js, vi) || (e = [1, 0, 0, 0, 1, 0, 0, 0, 1], !so(e, Ks, Qs, js, vi)) ? !1 : (bi.crossVectors(ls, hs), e = [bi.x, bi.y, bi.z], so(e, Ks, Qs, js, vi))
        }
        clampPoint(t, e) {
            return e.copy(t).clamp(this.min, this.max)
        }
        distanceToPoint(t) {
            return this.clampPoint(t, Me).distanceTo(t)
        }
        getBoundingSphere(t) {
            return this.isEmpty() ? t.makeEmpty() : (this.getCenter(t.center), t.radius = this.getSize(Me).length() * .5), t
        }
        intersect(t) {
            return this.min.max(t.min), this.max.min(t.max), this.isEmpty() && this.makeEmpty(), this
        }
        union(t) {
            return this.min.min(t.min), this.max.max(t.max), this
        }
        applyMatrix4(t) {
            return this.isEmpty() ? this : (qe[0].set(this.min.x, this.min.y, this.min.z).applyMatrix4(t), qe[1].set(this.min.x, this.min.y, this.max.z).applyMatrix4(t), qe[2].set(this.min.x, this.max.y, this.min.z).applyMatrix4(t), qe[3].set(this.min.x, this.max.y, this.max.z).applyMatrix4(t), qe[4].set(this.max.x, this.min.y, this.min.z).applyMatrix4(t), qe[5].set(this.max.x, this.min.y, this.max.z).applyMatrix4(t), qe[6].set(this.max.x, this.max.y, this.min.z).applyMatrix4(t), qe[7].set(this.max.x, this.max.y, this.max.z).applyMatrix4(t), this.setFromPoints(qe), this)
        }
        translate(t) {
            return this.min.add(t), this.max.add(t), this
        }
        equals(t) {
            return t.min.equals(this.min) && t.max.equals(this.max)
        }
        toJSON() {
            return {
                min: this.min.toArray(),
                max: this.max.toArray()
            }
        }
        fromJSON(t) {
            return this.min.fromArray(t.min), this.max.fromArray(t.max), this
        }
    }
    const qe = [new S, new S, new S, new S, new S, new S, new S, new S],
        Me = new S,
        Ai = new Ut,
        Ks = new S,
        Qs = new S,
        js = new S,
        ls = new S,
        hs = new S,
        Ts = new S,
        Rn = new S,
        vi = new S,
        bi = new S,
        Ss = new S;

    function so(r, t, e, s, n) {
        for (let i = 0, o = r.length - 3; i <= o; i += 3) {
            Ss.fromArray(r, i);
            const a = n.x * Math.abs(Ss.x) + n.y * Math.abs(Ss.y) + n.z * Math.abs(Ss.z),
                c = t.dot(Ss),
                h = e.dot(Ss),
                l = s.dot(Ss);
            if (Math.max(-Math.max(c, h, l), Math.min(c, h, l)) > a) return !1
        }
        return !0
    }
    const xt = new S,
        zi = new j;
    let Wu = 0;
    class Ct extends rs {
        constructor(t, e, s = !1) {
            if (super(), Array.isArray(t)) throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");
            this.isBufferAttribute = !0, Object.defineProperty(this, "id", {
                value: Wu++
            }), this.name = "", this.array = t, this.itemSize = e, this.count = t !== void 0 ? t.length / e : 0, this.normalized = s, this.usage = 35044, this.updateRanges = [], this.gpuType = 1015, this.version = 0, this._normalizationScale = t !== void 0 ? wi(t) : void 0
        }
        onUploadCallback() {}
        set needsUpdate(t) {
            t === !0 && this.version++
        }
        setUsage(t) {
            return this.usage = t, this
        }
        addUpdateRange(t, e) {
            this.updateRanges.push({
                start: t,
                count: e
            })
        }
        clearUpdateRanges() {
            this.updateRanges.length = 0
        }
        copy(t) {
            return this.name = t.name, this.array = new t.array.constructor(t.array), this.itemSize = t.itemSize, this.count = t.count, this.normalized = t.normalized, this.usage = t.usage, this.gpuType = t.gpuType, this._normalizationScale = t._normalizationScale, this
        }
        copyAt(t, e, s) {
            t *= this.itemSize, s *= e.itemSize;
            for (let n = 0, i = this.itemSize; n < i; n++) this.array[t + n] = e.array[s + n];
            return this
        }
        copyArray(t) {
            return this.array.set(t), this
        }
        applyMatrix3(t) {
            if (this.itemSize === 2)
                for (let e = 0, s = this.count; e < s; e++) zi.fromBufferAttribute(this, e), zi.applyMatrix3(t), this.setXY(e, zi.x, zi.y);
            else if (this.itemSize === 3)
                for (let e = 0, s = this.count; e < s; e++) xt.fromBufferAttribute(this, e), xt.applyMatrix3(t), this.setXYZ(e, xt.x, xt.y, xt.z);
            return this
        }
        applyMatrix4(t) {
            for (let e = 0, s = this.count; e < s; e++) xt.fromBufferAttribute(this, e), xt.applyMatrix4(t), this.setXYZ(e, xt.x, xt.y, xt.z);
            return this
        }
        applyNormalMatrix(t) {
            for (let e = 0, s = this.count; e < s; e++) xt.fromBufferAttribute(this, e), xt.applyNormalMatrix(t), this.setXYZ(e, xt.x, xt.y, xt.z);
            return this
        }
        transformDirection(t) {
            for (let e = 0, s = this.count; e < s; e++) xt.fromBufferAttribute(this, e), xt.transformDirection(t), this.setXYZ(e, xt.x, xt.y, xt.z);
            return this
        }
        set(t, e = 0) {
            return this.array.set(t, e), this
        }
        getComponent(t, e) {
            let s = this.array[t * this.itemSize + e];
            return this.normalized && (s = this._denormalize(s)), s
        }
        setComponent(t, e, s) {
            return this.normalized && (s = this._normalize(s)), this.array[t * this.itemSize + e] = s, this
        }
        getX(t) {
            let e = this.array[t * this.itemSize];
            return this.normalized && (e = this._denormalize(e)), e
        }
        setX(t, e) {
            return this.normalized && (e = this._normalize(e)), this.array[t * this.itemSize] = e, this
        }
        getY(t) {
            let e = this.array[t * this.itemSize + 1];
            return this.normalized && (e = this._denormalize(e)), e
        }
        setY(t, e) {
            return this.normalized && (e = this._normalize(e)), this.array[t * this.itemSize + 1] = e, this
        }
        getZ(t) {
            let e = this.array[t * this.itemSize + 2];
            return this.normalized && (e = this._denormalize(e)), e
        }
        setZ(t, e) {
            return this.normalized && (e = this._normalize(e)), this.array[t * this.itemSize + 2] = e, this
        }
        getW(t) {
            let e = this.array[t * this.itemSize + 3];
            return this.normalized && (e = this._denormalize(e)), e
        }
        setW(t, e) {
            return this.normalized && (e = this._normalize(e)), this.array[t * this.itemSize + 3] = e, this
        }
        setXY(t, e, s) {
            return t *= this.itemSize, this.normalized && (e = this._normalize(e), s = this._normalize(s)), this.array[t + 0] = e, this.array[t + 1] = s, this
        }
        setXYZ(t, e, s, n) {
            return t *= this.itemSize, this.normalized && (e = this._normalize(e), s = this._normalize(s), n = this._normalize(n)), this.array[t + 0] = e, this.array[t + 1] = s, this.array[t + 2] = n, this
        }
        setXYZW(t, e, s, n, i) {
            return t *= this.itemSize, this.normalized && (e = this._normalize(e), s = this._normalize(s), n = this._normalize(n), i = this._normalize(i)), this.array[t + 0] = e, this.array[t + 1] = s, this.array[t + 2] = n, this.array[t + 3] = i, this
        }
        onUpload(t) {
            return this.onUploadCallback = t, this
        }
        clone() {
            return new this.constructor(this.array, this.itemSize).copy(this)
        }
        toJSON() {
            const t = {
                itemSize: this.itemSize,
                type: this.array.constructor.name,
                array: Array.from(this.array),
                normalized: this.normalized
            };
            return t.name = this.name, t.usage = this.usage, t.gpuType = this.gpuType, t
        }
        dispose() {
            this.dispatchEvent({
                type: "dispose"
            })
        }
        _denormalize(t) {
            const e = this._normalizationScale;
            return e !== void 0 ? Math.max(t / e, -1) : oc(t, this.array)
        }
        _normalize(t) {
            const e = this._normalizationScale;
            return e !== void 0 ? Math.round(t * e) : ac(t, this.array)
        }
    }
    class Hu extends Ct {
        constructor(t, e, s) {
            super(new Uint16Array(t), e, s)
        }
    }
    class qu extends Ct {
        constructor(t, e, s) {
            super(new Uint32Array(t), e, s)
        }
    }
    class tn extends Ct {
        constructor(t, e, s) {
            super(new Float32Array(t), e, s)
        }
    }
    const Gu = new Ut,
        In = new S,
        no = new S;
    class Ci {
        constructor(t = new S, e = -1) {
            this.isSphere = !0, this.center = t, this.radius = e
        }
        set(t, e) {
            return this.center.copy(t), this.radius = e, this
        }
        setFromPoints(t, e) {
            const s = this.center;
            e !== void 0 ? s.copy(e) : Gu.setFromPoints(t).getCenter(s);
            let n = 0;
            for (let i = 0, o = t.length; i < o; i++) n = Math.max(n, s.distanceToSquared(t[i]));
            return this.radius = Math.sqrt(n), this
        }
        copy(t) {
            return this.center.copy(t.center), this.radius = t.radius, this
        }
        isEmpty() {
            return this.radius < 0
        }
        makeEmpty() {
            return this.center.set(0, 0, 0), this.radius = -1, this
        }
        containsPoint(t) {
            return t.distanceToSquared(this.center) <= this.radius * this.radius
        }
        distanceToPoint(t) {
            return t.distanceTo(this.center) - this.radius
        }
        intersectsSphere(t) {
            const e = this.radius + t.radius;
            return t.center.distanceToSquared(this.center) <= e * e
        }
        intersectsBox(t) {
            return t.intersectsSphere(this)
        }
        intersectsPlane(t) {
            return Math.abs(t.distanceToPoint(this.center)) <= this.radius
        }
        clampPoint(t, e) {
            const s = this.center.distanceToSquared(t);
            return e.copy(t), s > this.radius * this.radius && (e.sub(this.center).normalize(), e.multiplyScalar(this.radius).add(this.center)), e
        }
        getBoundingBox(t) {
            return this.isEmpty() ? (t.makeEmpty(), t) : (t.set(this.center, this.center), t.expandByScalar(this.radius), t)
        }
        applyMatrix4(t) {
            return this.center.applyMatrix4(t), this.radius = this.radius * t.getMaxScaleOnAxis(), this
        }
        translate(t) {
            return this.center.add(t), this
        }
        expandByPoint(t) {
            if (this.isEmpty()) return this.center.copy(t), this.radius = 0, this;
            In.subVectors(t, this.center);
            const e = In.lengthSq();
            if (e > this.radius * this.radius) {
                const s = Math.sqrt(e),
                    n = (s - this.radius) * .5;
                this.center.addScaledVector(In, n / s), this.radius += n
            }
            return this
        }
        union(t) {
            return t.isEmpty() ? this : this.isEmpty() ? (this.copy(t), this) : (this.center.equals(t.center) === !0 ? this.radius = Math.max(this.radius, t.radius) : (no.subVectors(t.center, this.center).setLength(t.radius), this.expandByPoint(In.copy(t.center).add(no)), this.expandByPoint(In.copy(t.center).sub(no))), this)
        }
        equals(t) {
            return t.center.equals(this.center) && t.radius === this.radius
        }
        clone() {
            return new this.constructor().copy(this)
        }
        toJSON() {
            return {
                radius: this.radius,
                center: this.center.toArray()
            }
        }
        fromJSON(t) {
            return this.radius = t.radius, this.center.fromArray(t.center), this
        }
    }
    let $u = 0;
    const ce = new ot,
        io = new Lt,
        en = new S,
        Qt = new Ut,
        Bn = new Ut,
        _t = new S;
    class sn extends rs {
        constructor() {
            super(), this.isBufferGeometry = !0, Object.defineProperty(this, "id", {
                value: $u++
            }), this.uuid = os(), this.name = "", this.type = "BufferGeometry", this.index = null, this.indirect = null, this.indirectOffset = 0, this.attributes = {}, this.morphAttributes = {}, this.morphTargetsRelative = !1, this.groups = [], this.boundingBox = null, this.boundingSphere = null, this.drawRange = {
                start: 0,
                count: 1 / 0
            }, this.userData = {}, this._transformed = !1
        }
        getIndex() {
            return this.index
        }
        setIndex(t) {
            return Array.isArray(t) ? this.index = new(bu(t) ? qu : Hu)(t, 1) : this.index = t, this
        }
        setIndirect(t, e = 0) {
            return this.indirect = t, this.indirectOffset = e, this
        }
        getIndirect() {
            return this.indirect
        }
        getAttribute(t) {
            return this.attributes[t]
        }
        setAttribute(t, e) {
            return this.attributes[t] = e, this
        }
        deleteAttribute(t) {
            return delete this.attributes[t], this
        }
        hasAttribute(t) {
            return this.attributes[t] !== void 0
        }
        addGroup(t, e, s = 0) {
            this.groups.push({
                start: t,
                count: e,
                materialIndex: s
            })
        }
        clearGroups() {
            this.groups = []
        }
        setDrawRange(t, e) {
            this.drawRange.start = t, this.drawRange.count = e
        }
        applyMatrix4(t) {
            const e = this.attributes.position;
            e !== void 0 && (e.applyMatrix4(t), e.needsUpdate = !0);
            const s = this.attributes.normal;
            if (s !== void 0) {
                const i = new $t().getNormalMatrix(t);
                s.applyNormalMatrix(i), s.needsUpdate = !0
            }
            const n = this.attributes.tangent;
            return n !== void 0 && (n.transformDirection(t), n.needsUpdate = !0), this.boundingBox !== null && this.computeBoundingBox(), this.boundingSphere !== null && this.computeBoundingSphere(), this._transformed = !0, this
        }
        applyQuaternion(t) {
            return ce.makeRotationFromQuaternion(t), this.applyMatrix4(ce), this
        }
        rotateX(t) {
            return ce.makeRotationX(t), this.applyMatrix4(ce), this
        }
        rotateY(t) {
            return ce.makeRotationY(t), this.applyMatrix4(ce), this
        }
        rotateZ(t) {
            return ce.makeRotationZ(t), this.applyMatrix4(ce), this
        }
        translate(t, e, s) {
            return ce.makeTranslation(t, e, s), this.applyMatrix4(ce), this
        }
        scale(t, e, s) {
            return ce.makeScale(t, e, s), this.applyMatrix4(ce), this
        }
        lookAt(t) {
            return io.lookAt(t), io.updateMatrix(), this.applyMatrix4(io.matrix), this
        }
        center() {
            return this.computeBoundingBox(), this.boundingBox.getCenter(en).negate(), this.translate(en.x, en.y, en.z), this
        }
        setFromPoints(t) {
            const e = this.getAttribute("position");
            if (e === void 0) {
                const s = [];
                for (let n = 0, i = t.length; n < i; n++) {
                    const o = t[n];
                    s.push(o.x, o.y, o.z || 0)
                }
                this.setAttribute("position", new tn(s, 3))
            } else {
                const s = Math.min(t.length, e.count);
                for (let n = 0; n < s; n++) {
                    const i = t[n];
                    e.setXYZ(n, i.x, i.y, i.z || 0)
                }
                t.length > e.count && tt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."), e.needsUpdate = !0
            }
            return this
        }
        computeBoundingBox() {
            this.boundingBox === null && (this.boundingBox = new Ut);
            const t = this.attributes.position,
                e = this.morphAttributes.position;
            if (t && t.isGLBufferAttribute) {
                it("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.", this), this.boundingBox.set(new S(-1 / 0, -1 / 0, -1 / 0), new S(1 / 0, 1 / 0, 1 / 0));
                return
            }
            if (t !== void 0) {
                if (this.boundingBox.setFromBufferAttribute(t), e)
                    for (let s = 0, n = e.length; s < n; s++) {
                        const i = e[s];
                        Qt.setFromBufferAttribute(i), this.morphTargetsRelative ? (_t.addVectors(this.boundingBox.min, Qt.min), this.boundingBox.expandByPoint(_t), _t.addVectors(this.boundingBox.max, Qt.max), this.boundingBox.expandByPoint(_t)) : (this.boundingBox.expandByPoint(Qt.min), this.boundingBox.expandByPoint(Qt.max))
                    }
            } else this.boundingBox.makeEmpty();
            (isNaN(this.boundingBox.min.x) || isNaN(this.boundingBox.min.y) || isNaN(this.boundingBox.min.z)) && it('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.', this)
        }
        computeBoundingSphere() {
            this.boundingSphere === null && (this.boundingSphere = new Ci);
            const t = this.attributes.position,
                e = this.morphAttributes.position;
            if (t && t.isGLBufferAttribute) {
                it("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.", this), this.boundingSphere.set(new S, 1 / 0);
                return
            }
            if (t) {
                const s = this.boundingSphere.center;
                if (Qt.setFromBufferAttribute(t), e)
                    for (let i = 0, o = e.length; i < o; i++) {
                        const a = e[i];
                        Bn.setFromBufferAttribute(a), this.morphTargetsRelative ? (_t.addVectors(Qt.min, Bn.min), Qt.expandByPoint(_t), _t.addVectors(Qt.max, Bn.max), Qt.expandByPoint(_t)) : (Qt.expandByPoint(Bn.min), Qt.expandByPoint(Bn.max))
                    }
                Qt.getCenter(s);
                let n = 0;
                for (let i = 0, o = t.count; i < o; i++) _t.fromBufferAttribute(t, i), n = Math.max(n, s.distanceToSquared(_t));
                if (e)
                    for (let i = 0, o = e.length; i < o; i++) {
                        const a = e[i],
                            c = this.morphTargetsRelative;
                        for (let h = 0, l = a.count; h < l; h++) _t.fromBufferAttribute(a, h), c && (en.fromBufferAttribute(t, h), _t.add(en)), n = Math.max(n, s.distanceToSquared(_t))
                    }
                this.boundingSphere.radius = Math.sqrt(n), isNaN(this.boundingSphere.radius) && it('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.', this)
            }
        }
        computeTangents() {
            const t = this.index,
                e = this.attributes;
            if (t === null || e.position === void 0 || e.normal === void 0 || e.uv === void 0) {
                it("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");
                return
            }
            const s = e.position,
                n = e.normal,
                i = e.uv;
            let o = this.getAttribute("tangent");
            (o === void 0 || o.count !== s.count) && (o = new Ct(new Float32Array(4 * s.count), 4), this.setAttribute("tangent", o));
            const a = [],
                c = [],
                h = new Uint8Array(s.count);
            for (let z = 0; z < s.count; z++) a[z] = new S, c[z] = new S;
            const l = new S,
                d = new S,
                u = new S,
                p = new j,
                f = new j,
                m = new j,
                y = new S,
                x = new S;

            function g(z, C, F) {
                h[z] = h[C] = h[F] = 1, l.fromBufferAttribute(s, z), d.fromBufferAttribute(s, C), u.fromBufferAttribute(s, F), p.fromBufferAttribute(i, z), f.fromBufferAttribute(i, C), m.fromBufferAttribute(i, F), d.sub(l), u.sub(l), f.sub(p), m.sub(p);
                const _ = 1 / (f.x * m.y - m.x * f.y);
                isFinite(_) && (y.copy(d).multiplyScalar(m.y).addScaledVector(u, -f.y).multiplyScalar(_), x.copy(u).multiplyScalar(f.x).addScaledVector(d, -m.x).multiplyScalar(_), a[z].add(y), a[C].add(y), a[F].add(y), c[z].add(x), c[C].add(x), c[F].add(x))
            }
            let w = this.groups;
            w.length === 0 && (w = [{
                start: 0,
                count: t.count
            }]);
            for (let z = 0, C = w.length; z < C; ++z) {
                const F = w[z],
                    _ = F.start,
                    R = F.count;
                for (let I = _, L = _ + R; I < L; I += 3) g(t.getX(I + 0), t.getX(I + 1), t.getX(I + 2))
            }
            const M = new S,
                T = new S,
                N = new S,
                v = new S;

            function A(z) {
                N.fromBufferAttribute(n, z), v.copy(N);
                const C = a[z];
                M.copy(C), M.sub(N.multiplyScalar(N.dot(C))).normalize(), T.crossVectors(v, C);
                const _ = T.dot(c[z]) < 0 ? -1 : 1;
                o.setXYZW(z, M.x, M.y, M.z, _)
            }
            for (let z = 0, C = s.count; z < C; ++z) h[z] && A(z);
            this._transformed = !0
        }
        computeVertexNormals() {
            const t = this.index,
                e = this.getAttribute("position");
            if (e !== void 0) {
                let s = this.getAttribute("normal");
                if (s === void 0 || s.count !== e.count) s = new Ct(new Float32Array(e.count * 3), 3), this.setAttribute("normal", s);
                else
                    for (let u = 0, p = s.count; u < p; u++) s.setXYZ(u, 0, 0, 0);
                const n = new S,
                    i = new S,
                    o = new S,
                    a = new S,
                    c = new S,
                    h = new S,
                    l = new S,
                    d = new S;
                if (t)
                    for (let u = 0, p = t.count; u < p; u += 3) {
                        const f = t.getX(u + 0),
                            m = t.getX(u + 1),
                            y = t.getX(u + 2);
                        n.fromBufferAttribute(e, f), i.fromBufferAttribute(e, m), o.fromBufferAttribute(e, y), l.subVectors(o, i), d.subVectors(n, i), l.cross(d), a.fromBufferAttribute(s, f), c.fromBufferAttribute(s, m), h.fromBufferAttribute(s, y), a.add(l), c.add(l), h.add(l), s.setXYZ(f, a.x, a.y, a.z), s.setXYZ(m, c.x, c.y, c.z), s.setXYZ(y, h.x, h.y, h.z)
                    } else
                        for (let u = 0, p = e.count; u < p; u += 3) n.fromBufferAttribute(e, u + 0), i.fromBufferAttribute(e, u + 1), o.fromBufferAttribute(e, u + 2), l.subVectors(o, i), d.subVectors(n, i), l.cross(d), s.setXYZ(u + 0, l.x, l.y, l.z), s.setXYZ(u + 1, l.x, l.y, l.z), s.setXYZ(u + 2, l.x, l.y, l.z);
                this.normalizeNormals(), s.needsUpdate = !0
            }
        }
        normalizeNormals() {
            const t = this.attributes.normal;
            for (let e = 0, s = t.count; e < s; e++) _t.fromBufferAttribute(t, e), _t.normalize(), t.setXYZ(e, _t.x, _t.y, _t.z)
        }
        toNonIndexed() {
            function t(a, c) {
                const h = a.array,
                    l = a.itemSize,
                    d = a.normalized,
                    u = new h.constructor(c.length * l);
                let p = 0,
                    f = 0;
                for (let m = 0, y = c.length; m < y; m++) {
                    a.isInterleavedBufferAttribute ? p = c[m] * a.data.stride + a.offset : p = c[m] * l;
                    for (let x = 0; x < l; x++) u[f++] = h[p++]
                }
                return new Ct(u, l, d)
            }
            if (this.index === null) return tt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."), this;
            const e = new sn,
                s = this.index.array,
                n = this.attributes;
            for (const a in n) {
                const c = n[a],
                    h = t(c, s);
                e.setAttribute(a, h)
            }
            const i = this.morphAttributes;
            for (const a in i) {
                const c = [],
                    h = i[a];
                for (let l = 0, d = h.length; l < d; l++) {
                    const u = h[l],
                        p = t(u, s);
                    c.push(p)
                }
                e.morphAttributes[a] = c
            }
            e.morphTargetsRelative = this.morphTargetsRelative;
            const o = this.groups;
            for (let a = 0, c = o.length; a < c; a++) {
                const h = o[a];
                e.addGroup(h.start, h.count, h.materialIndex)
            }
            return e
        }
        toJSON() {
            const t = {
                metadata: {
                    version: 4.7,
                    type: "BufferGeometry",
                    generator: "BufferGeometry.toJSON"
                }
            };
            if (t.uuid = this.uuid, t.type = this.parameters !== void 0 && this._transformed === !0 ? "BufferGeometry" : this.type, t.name = this.name, Object.keys(this.userData).length > 0 && (t.userData = this.userData), this.parameters !== void 0 && this._transformed !== !0) {
                const c = this.parameters;
                for (const h in c) c[h] !== void 0 && (t[h] = c[h]);
                return t
            }
            t.data = {
                attributes: {}
            };
            const e = this.index;
            e !== null && (t.data.index = {
                type: e.array.constructor.name,
                array: Array.prototype.slice.call(e.array)
            });
            const s = this.attributes;
            for (const c in s) {
                const h = s[c];
                t.data.attributes[c] = h.toJSON(t.data)
            }
            const n = {};
            let i = !1;
            for (const c in this.morphAttributes) {
                const h = this.morphAttributes[c],
                    l = [];
                for (let d = 0, u = h.length; d < u; d++) {
                    const p = h[d];
                    l.push(p.toJSON(t.data))
                }
                l.length > 0 && (n[c] = l, i = !0)
            }
            i && (t.data.morphAttributes = n, t.data.morphTargetsRelative = this.morphTargetsRelative);
            const o = this.groups;
            o.length > 0 && (t.data.groups = JSON.parse(JSON.stringify(o)));
            const a = this.boundingSphere;
            return a !== null && (t.data.boundingSphere = a.toJSON()), t
        }
        clone() {
            return new this.constructor().copy(this)
        }
        copy(t) {
            this.index = null, this.attributes = {}, this.morphAttributes = {}, this.groups = [], this.boundingBox = null, this.boundingSphere = null;
            const e = {};
            this.name = t.name;
            const s = t.index;
            s !== null && this.setIndex(s.clone());
            const n = t.attributes;
            for (const h in n) {
                const l = n[h];
                this.setAttribute(h, l.clone(e))
            }
            const i = t.morphAttributes;
            for (const h in i) {
                const l = [],
                    d = i[h];
                for (let u = 0, p = d.length; u < p; u++) l.push(d[u].clone(e));
                this.morphAttributes[h] = l
            }
            this.morphTargetsRelative = t.morphTargetsRelative;
            const o = t.groups;
            for (let h = 0, l = o.length; h < l; h++) {
                const d = o[h];
                this.addGroup(d.start, d.count, d.materialIndex)
            }
            const a = t.boundingBox;
            a !== null && (this.boundingBox = a.clone());
            const c = t.boundingSphere;
            return c !== null && (this.boundingSphere = c.clone()), this.drawRange.start = t.drawRange.start, this.drawRange.count = t.drawRange.count, this.userData = t.userData, this._transformed = t._transformed, this
        }
        dispose() {
            this.dispatchEvent({
                type: "dispose"
            })
        }
    }
    class Xu {
        constructor(t, e) {
            this.isInterleavedBuffer = !0, this.array = t, this.stride = e, this.count = t !== void 0 ? t.length / e : 0, this.usage = 35044, this.updateRanges = [], this.version = 0, this.uuid = os()
        }
        onUploadCallback() {}
        set needsUpdate(t) {
            t === !0 && this.version++
        }
        setUsage(t) {
            return this.usage = t, this
        }
        addUpdateRange(t, e) {
            this.updateRanges.push({
                start: t,
                count: e
            })
        }
        clearUpdateRanges() {
            this.updateRanges.length = 0
        }
        copy(t) {
            return this.array = new t.array.constructor(t.array), this.count = t.count, this.stride = t.stride, this.usage = t.usage, this
        }
        copyAt(t, e, s) {
            t *= this.stride, s *= e.stride;
            for (let n = 0, i = this.stride; n < i; n++) this.array[t + n] = e.array[s + n];
            return this
        }
        set(t, e = 0) {
            return this.array.set(t, e), this
        }
        clone(t) {
            t.arrayBuffers === void 0 && (t.arrayBuffers = {});
            const e = Mc(this.array);
            t.arrayBuffers[e] === void 0 && (t.arrayBuffers[e] = this.array.slice(0).buffer);
            const s = new this.array.constructor(t.arrayBuffers[e]),
                n = new this.constructor(s, this.stride);
            return n.setUsage(this.usage), n
        }
        onUpload(t) {
            return this.onUploadCallback = t, this
        }
        toJSON(t) {
            t.arrayBuffers === void 0 && (t.arrayBuffers = {});
            const e = Mc(this.array);
            t.arrayBuffers[e] === void 0 && (t.arrayBuffers[e] = Array.from(new Uint32Array(this.array.slice(0).buffer)));
            const s = {
                uuid: this.uuid,
                buffer: e,
                type: this.array.constructor.name,
                stride: this.stride
            };
            return s.usage = this.usage, s
        }
    }

    function Mc(r) {
        return r.buffer._uuid === void 0 && (r.buffer._uuid = os()), r.byteOffset === 0 && r.byteLength === r.buffer.byteLength ? r.buffer._uuid : r.buffer._uuid + ":" + r.byteOffset + ":" + r.byteLength
    }
    const Wt = new S;
    class Ln {
        constructor(t, e, s, n = !1) {
            this.isInterleavedBufferAttribute = !0, this.name = "", this.data = t, this.itemSize = e, this.offset = s, this.normalized = n, this._normalizationScale = t !== void 0 ? wi(t.array) : void 0
        }
        get count() {
            return this.data.count
        }
        get array() {
            return this.data.array
        }
        set needsUpdate(t) {
            this.data.needsUpdate = t
        }
        applyMatrix4(t) {
            for (let e = 0, s = this.data.count; e < s; e++) Wt.fromBufferAttribute(this, e), Wt.applyMatrix4(t), this.setXYZ(e, Wt.x, Wt.y, Wt.z);
            return this
        }
        applyNormalMatrix(t) {
            for (let e = 0, s = this.count; e < s; e++) Wt.fromBufferAttribute(this, e), Wt.applyNormalMatrix(t), this.setXYZ(e, Wt.x, Wt.y, Wt.z);
            return this
        }
        transformDirection(t) {
            for (let e = 0, s = this.count; e < s; e++) Wt.fromBufferAttribute(this, e), Wt.transformDirection(t), this.setXYZ(e, Wt.x, Wt.y, Wt.z);
            return this
        }
        getComponent(t, e) {
            let s = this.array[t * this.data.stride + this.offset + e];
            return this.normalized && (s = this._denormalize(s)), s
        }
        setComponent(t, e, s) {
            return this.normalized && (s = this._normalize(s)), this.data.array[t * this.data.stride + this.offset + e] = s, this
        }
        setX(t, e) {
            return this.normalized && (e = this._normalize(e)), this.data.array[t * this.data.stride + this.offset] = e, this
        }
        setY(t, e) {
            return this.normalized && (e = this._normalize(e)), this.data.array[t * this.data.stride + this.offset + 1] = e, this
        }
        setZ(t, e) {
            return this.normalized && (e = this._normalize(e)), this.data.array[t * this.data.stride + this.offset + 2] = e, this
        }
        setW(t, e) {
            return this.normalized && (e = this._normalize(e)), this.data.array[t * this.data.stride + this.offset + 3] = e, this
        }
        getX(t) {
            let e = this.data.array[t * this.data.stride + this.offset];
            return this.normalized && (e = this._denormalize(e)), e
        }
        getY(t) {
            let e = this.data.array[t * this.data.stride + this.offset + 1];
            return this.normalized && (e = this._denormalize(e)), e
        }
        getZ(t) {
            let e = this.data.array[t * this.data.stride + this.offset + 2];
            return this.normalized && (e = this._denormalize(e)), e
        }
        getW(t) {
            let e = this.data.array[t * this.data.stride + this.offset + 3];
            return this.normalized && (e = this._denormalize(e)), e
        }
        setXY(t, e, s) {
            return t = t * this.data.stride + this.offset, this.normalized && (e = this._normalize(e), s = this._normalize(s)), this.data.array[t + 0] = e, this.data.array[t + 1] = s, this
        }
        setXYZ(t, e, s, n) {
            return t = t * this.data.stride + this.offset, this.normalized && (e = this._normalize(e), s = this._normalize(s), n = this._normalize(n)), this.data.array[t + 0] = e, this.data.array[t + 1] = s, this.data.array[t + 2] = n, this
        }
        setXYZW(t, e, s, n, i) {
            return t = t * this.data.stride + this.offset, this.normalized && (e = this._normalize(e), s = this._normalize(s), n = this._normalize(n), i = this._normalize(i)), this.data.array[t + 0] = e, this.data.array[t + 1] = s, this.data.array[t + 2] = n, this.data.array[t + 3] = i, this
        }
        clone(t) {
            if (t === void 0) {
                Dr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");
                const e = [];
                for (let s = 0; s < this.count; s++) {
                    const n = s * this.data.stride + this.offset;
                    for (let i = 0; i < this.itemSize; i++) e.push(this.data.array[n + i])
                }
                return new Ct(new this.array.constructor(e), this.itemSize, this.normalized)
            } else return t.interleavedBuffers === void 0 && (t.interleavedBuffers = {}), t.interleavedBuffers[this.data.uuid] === void 0 && (t.interleavedBuffers[this.data.uuid] = this.data.clone(t)), new Ln(t.interleavedBuffers[this.data.uuid], this.itemSize, this.offset, this.normalized)
        }
        toJSON(t) {
            if (t === void 0) {
                Dr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");
                const e = [];
                for (let s = 0; s < this.count; s++) {
                    const n = s * this.data.stride + this.offset;
                    for (let i = 0; i < this.itemSize; i++) e.push(this.data.array[n + i])
                }
                return {
                    itemSize: this.itemSize,
                    type: this.array.constructor.name,
                    array: e,
                    normalized: this.normalized
                }
            } else return t.interleavedBuffers === void 0 && (t.interleavedBuffers = {}), t.interleavedBuffers[this.data.uuid] === void 0 && (t.interleavedBuffers[this.data.uuid] = this.data.toJSON(t)), {
                isInterleavedBufferAttribute: !0,
                itemSize: this.itemSize,
                data: this.data.uuid,
                offset: this.offset,
                normalized: this.normalized
            }
        }
        _denormalize(t) {
            const e = this._normalizationScale;
            return e !== void 0 ? Math.max(t / e, -1) : oc(t, this.data.array)
        }
        _normalize(t) {
            const e = this._normalizationScale;
            return e !== void 0 ? Math.round(t * e) : ac(t, this.data.array)
        }
    }
    const ro = new S,
        Yu = new S,
        Ju = new $t;
    class Ge {
        constructor(t = new S(1, 0, 0), e = 0) {
            this.isPlane = !0, this.normal = t, this.constant = e
        }
        set(t, e) {
            return this.normal.copy(t), this.constant = e, this
        }
        setComponents(t, e, s, n) {
            return this.normal.set(t, e, s), this.constant = n, this
        }
        setFromNormalAndCoplanarPoint(t, e) {
            return this.normal.copy(t), this.constant = -e.dot(this.normal), this
        }
        setFromCoplanarPoints(t, e, s) {
            const n = ro.subVectors(s, e).cross(Yu.subVectors(t, e)).normalize();
            return this.setFromNormalAndCoplanarPoint(n, t), this
        }
        copy(t) {
            return this.normal.copy(t.normal), this.constant = t.constant, this
        }
        normalize() {
            const t = 1 / this.normal.length();
            return this.normal.multiplyScalar(t), this.constant *= t, this
        }
        negate() {
            return this.constant *= -1, this.normal.negate(), this
        }
        distanceToPoint(t) {
            return this.normal.dot(t) + this.constant
        }
        distanceToSphere(t) {
            return this.distanceToPoint(t.center) - t.radius
        }
        projectPoint(t, e) {
            return e.copy(t).addScaledVector(this.normal, -this.distanceToPoint(t))
        }
        intersectLine(t, e, s = !0) {
            const n = t.delta(ro),
                i = this.normal.dot(n);
            if (i === 0) return this.distanceToPoint(t.start) === 0 ? e.copy(t.start) : null;
            const o = -(t.start.dot(this.normal) + this.constant) / i;
            return s === !0 && (o < 0 || o > 1) ? null : e.copy(t.start).addScaledVector(n, o)
        }
        intersectsLine(t) {
            const e = this.distanceToPoint(t.start),
                s = this.distanceToPoint(t.end);
            return e < 0 && s > 0 || s < 0 && e > 0
        }
        intersectsBox(t) {
            return t.intersectsPlane(this)
        }
        intersectsSphere(t) {
            return t.intersectsPlane(this)
        }
        coplanarPoint(t) {
            return t.copy(this.normal).multiplyScalar(-this.constant)
        }
        applyMatrix4(t, e) {
            const s = e || Ju.getNormalMatrix(t),
                n = this.coplanarPoint(ro).applyMatrix4(t),
                i = this.normal.applyMatrix3(s).normalize();
            return this.constant = -n.dot(i), this
        }
        translate(t) {
            return this.constant -= t.dot(this.normal), this
        }
        equals(t) {
            return t.normal.equals(this.normal) && t.constant === this.constant
        }
        clone() {
            return new this.constructor().copy(this)
        }
        toJSON() {
            return {
                normal: this.normal.toArray(),
                constant: this.constant
            }
        }
        fromJSON(t) {
            return this.normal.fromArray(t.normal), this.constant = t.constant, this
        }
    }
    let Zu = 0;
    class oo extends rs {
        constructor() {
            super(), this.isMaterial = !0, Object.defineProperty(this, "id", {
                value: Zu++
            }), this.uuid = os(), this.name = "", this.type = "Material", this.blending = 1, this.side = 0, this.vertexColors = !1, this.opacity = 1, this.transparent = !1, this.alphaHash = !1, this.blendSrc = 204, this.blendDst = 205, this.blendEquation = 100, this.blendSrcAlpha = null, this.blendDstAlpha = null, this.blendEquationAlpha = null, this.blendColor = new ae(0, 0, 0), this.blendAlpha = 0, this.depthFunc = 3, this.depthTest = !0, this.depthWrite = !0, this.stencilWriteMask = 255, this.stencilFunc = 519, this.stencilRef = 0, this.stencilFuncMask = 255, this.stencilFail = 7680, this.stencilZFail = 7680, this.stencilZPass = 7680, this.stencilWrite = !1, this.clippingPlanes = null, this.clipIntersection = !1, this.clipShadows = !1, this.shadowSide = null, this.colorWrite = !0, this.precision = null, this.polygonOffset = !1, this.polygonOffsetFactor = 0, this.polygonOffsetUnits = 0, this.dithering = !1, this.alphaToCoverage = !1, this.premultipliedAlpha = !1, this.forceSinglePass = !1, this.allowOverride = !0, this.visible = !0, this.toneMapped = !0, this.userData = {}, this.version = 0, this._alphaTest = 0
        }
        get alphaTest() {
            return this._alphaTest
        }
        set alphaTest(t) {
            this._alphaTest > 0 != t > 0 && this.version++, this._alphaTest = t
        }
        onBeforeRender() {}
        onBeforeCompile() {}
        customProgramCacheKey() {
            return this.onBeforeCompile.toString()
        }
        setValues(t) {
            if (t !== void 0)
                for (const e in t) {
                    const s = t[e];
                    if (s === void 0) {
                        tt(`Material: parameter '${e}' has value of undefined.`);
                        continue
                    }
                    const n = this[e];
                    if (n === void 0) {
                        tt(`Material: '${e}' is not a property of THREE.${this.type}.`);
                        continue
                    }
                    n && n.isColor ? n.set(s) : n && n.isVector2 && s && s.isVector2 || n && n.isEuler && s && s.isEuler || n && n.isVector3 && s && s.isVector3 ? n.copy(s) : this[e] = s
                }
        }
        toJSON(t) {
            const e = t === void 0 || typeof t == "string";
            e && (t = {
                textures: {},
                images: {}
            });
            const s = {
                metadata: {
                    version: 4.7,
                    type: "Material",
                    generator: "Material.toJSON"
                }
            };
            s.uuid = this.uuid, s.type = this.type, s.blending = this.blending, s.side = this.side, s.shadowSide = this.shadowSide, s.vertexColors = this.vertexColors, s.opacity = this.opacity, s.transparent = this.transparent, s.blendSrc = this.blendSrc, s.blendDst = this.blendDst, s.blendEquation = this.blendEquation, s.blendSrcAlpha = this.blendSrcAlpha, s.blendDstAlpha = this.blendDstAlpha, s.blendEquationAlpha = this.blendEquationAlpha, s.blendColor = this.blendColor.getHex(), s.blendAlpha = this.blendAlpha, s.depthFunc = this.depthFunc, s.depthTest = this.depthTest, s.depthWrite = this.depthWrite, s.colorWrite = this.colorWrite, s.clipIntersection = this.clipIntersection, s.clipShadows = this.clipShadows, s.stencilWriteMask = this.stencilWriteMask, s.stencilFunc = this.stencilFunc, s.stencilRef = this.stencilRef, s.stencilFuncMask = this.stencilFuncMask, s.stencilFail = this.stencilFail, s.stencilZFail = this.stencilZFail, s.stencilZPass = this.stencilZPass, s.stencilWrite = this.stencilWrite, s.polygonOffset = this.polygonOffset, s.polygonOffsetFactor = this.polygonOffsetFactor, s.polygonOffsetUnits = this.polygonOffsetUnits, s.dithering = this.dithering, s.alphaTest = this.alphaTest, s.alphaHash = this.alphaHash, s.alphaToCoverage = this.alphaToCoverage, s.premultipliedAlpha = this.premultipliedAlpha, s.forceSinglePass = this.forceSinglePass, s.allowOverride = this.allowOverride, s.visible = this.visible, s.toneMapped = this.toneMapped, s.name = this.name, this.color && this.color.isColor && (s.color = this.color.getHex()), this.roughness !== void 0 && (s.roughness = this.roughness), this.metalness !== void 0 && (s.metalness = this.metalness), this.sheen !== void 0 && (s.sheen = this.sheen), this.sheenColor && this.sheenColor.isColor && (s.sheenColor = this.sheenColor.getHex()), this.sheenRoughness !== void 0 && (s.sheenRoughness = this.sheenRoughness), this.emissive && this.emissive.isColor && (s.emissive = this.emissive.getHex()), this.emissiveIntensity !== void 0 && (s.emissiveIntensity = this.emissiveIntensity), this.specular && this.specular.isColor && (s.specular = this.specular.getHex()), this.specularIntensity !== void 0 && (s.specularIntensity = this.specularIntensity), this.specularColor && this.specularColor.isColor && (s.specularColor = this.specularColor.getHex()), this.shininess !== void 0 && (s.shininess = this.shininess), this.clearcoat !== void 0 && (s.clearcoat = this.clearcoat), this.clearcoatRoughness !== void 0 && (s.clearcoatRoughness = this.clearcoatRoughness), this.diffuseRoughness !== void 0 && (s.diffuseRoughness = this.diffuseRoughness), this.diffuseRoughnessMap && this.diffuseRoughnessMap.isTexture && (s.diffuseRoughnessMap = this.diffuseRoughnessMap.toJSON(t).uuid), this.clearcoatMap && this.clearcoatMap.isTexture && (s.clearcoatMap = this.clearcoatMap.toJSON(t).uuid), this.clearcoatRoughnessMap && this.clearcoatRoughnessMap.isTexture && (s.clearcoatRoughnessMap = this.clearcoatRoughnessMap.toJSON(t).uuid), this.clearcoatNormalMap && this.clearcoatNormalMap.isTexture && (s.clearcoatNormalMap = this.clearcoatNormalMap.toJSON(t).uuid, s.clearcoatNormalScale = this.clearcoatNormalScale.toArray()), this.sheenColorMap && this.sheenColorMap.isTexture && (s.sheenColorMap = this.sheenColorMap.toJSON(t).uuid), this.sheenRoughnessMap && this.sheenRoughnessMap.isTexture && (s.sheenRoughnessMap = this.sheenRoughnessMap.toJSON(t).uuid), this.dispersion !== void 0 && (s.dispersion = this.dispersion), this.retroreflectivity !== void 0 && (s.retroreflectivity = this.retroreflectivity), this.iridescence !== void 0 && (s.iridescence = this.iridescence), this.iridescenceIOR !== void 0 && (s.iridescenceIOR = this.iridescenceIOR), this.iridescenceThicknessMinimum !== void 0 && (s.iridescenceThicknessMinimum = this.iridescenceThicknessMinimum), this.iridescenceThicknessMaximum !== void 0 && (s.iridescenceThicknessMaximum = this.iridescenceThicknessMaximum), this.iridescenceMap && this.iridescenceMap.isTexture && (s.iridescenceMap = this.iridescenceMap.toJSON(t).uuid), this.iridescenceThicknessMap && this.iridescenceThicknessMap.isTexture && (s.iridescenceThicknessMap = this.iridescenceThicknessMap.toJSON(t).uuid), this.anisotropy !== void 0 && (s.anisotropy = this.anisotropy), this.anisotropyRotation !== void 0 && (s.anisotropyRotation = this.anisotropyRotation), this.anisotropyMap && this.anisotropyMap.isTexture && (s.anisotropyMap = this.anisotropyMap.toJSON(t).uuid), this.map && this.map.isTexture && (s.map = this.map.toJSON(t).uuid), this.matcap && this.matcap.isTexture && (s.matcap = this.matcap.toJSON(t).uuid), this.alphaMap && this.alphaMap.isTexture && (s.alphaMap = this.alphaMap.toJSON(t).uuid), this.lightMap && this.lightMap.isTexture && (s.lightMap = this.lightMap.toJSON(t).uuid, s.lightMapIntensity = this.lightMapIntensity), this.aoMap && this.aoMap.isTexture && (s.aoMap = this.aoMap.toJSON(t).uuid, s.aoMapIntensity = this.aoMapIntensity), this.bumpMap && this.bumpMap.isTexture && (s.bumpMap = this.bumpMap.toJSON(t).uuid, s.bumpScale = this.bumpScale), this.normalMap && this.normalMap.isTexture && (s.normalMap = this.normalMap.toJSON(t).uuid, s.normalMapType = this.normalMapType, s.normalScale = this.normalScale.toArray()), this.displacementMap && this.displacementMap.isTexture && (s.displacementMap = this.displacementMap.toJSON(t).uuid, s.displacementScale = this.displacementScale, s.displacementBias = this.displacementBias), this.roughnessMap && this.roughnessMap.isTexture && (s.roughnessMap = this.roughnessMap.toJSON(t).uuid), this.metalnessMap && this.metalnessMap.isTexture && (s.metalnessMap = this.metalnessMap.toJSON(t).uuid), this.emissiveMap && this.emissiveMap.isTexture && (s.emissiveMap = this.emissiveMap.toJSON(t).uuid), this.specularMap && this.specularMap.isTexture && (s.specularMap = this.specularMap.toJSON(t).uuid), this.specularIntensityMap && this.specularIntensityMap.isTexture && (s.specularIntensityMap = this.specularIntensityMap.toJSON(t).uuid), this.specularColorMap && this.specularColorMap.isTexture && (s.specularColorMap = this.specularColorMap.toJSON(t).uuid), this.envMap && this.envMap.isTexture && (s.envMap = this.envMap.toJSON(t).uuid, this.combine !== void 0 && (s.combine = this.combine)), this.envMapRotation !== void 0 && (s.envMapRotation = this.envMapRotation.toArray()), this.envMapIntensity !== void 0 && (s.envMapIntensity = this.envMapIntensity), this.reflectivity !== void 0 && (s.reflectivity = this.reflectivity), this.refractionRatio !== void 0 && (s.refractionRatio = this.refractionRatio), this.gradientMap && this.gradientMap.isTexture && (s.gradientMap = this.gradientMap.toJSON(t).uuid), this.transmission !== void 0 && (s.transmission = this.transmission), this.transmissionMap && this.transmissionMap.isTexture && (s.transmissionMap = this.transmissionMap.toJSON(t).uuid), this.thickness !== void 0 && (s.thickness = this.thickness), this.thicknessMap && this.thicknessMap.isTexture && (s.thicknessMap = this.thicknessMap.toJSON(t).uuid), this.attenuationDistance !== void 0 && (s.attenuationDistance = this.attenuationDistance), this.attenuationColor !== void 0 && (s.attenuationColor = this.attenuationColor.getHex()), this.size !== void 0 && (s.size = this.size), this.sizeAttenuation !== void 0 && (s.sizeAttenuation = this.sizeAttenuation), Array.isArray(this.clippingPlanes) && this.clippingPlanes.length > 0 && (s.clippingPlanes = this.clippingPlanes.map(i => i.toJSON())), this.rotation !== void 0 && (s.rotation = this.rotation), this.depthPacking !== void 0 && (s.depthPacking = this.depthPacking), this.linewidth !== void 0 && (s.linewidth = this.linewidth), this.linecap !== void 0 && (s.linecap = this.linecap), this.linejoin !== void 0 && (s.linejoin = this.linejoin), this.dashSize !== void 0 && (s.dashSize = this.dashSize), this.gapSize !== void 0 && (s.gapSize = this.gapSize), this.scale !== void 0 && (s.scale = this.scale), this.wireframe !== void 0 && (s.wireframe = this.wireframe), this.wireframeLinewidth !== void 0 && (s.wireframeLinewidth = this.wireframeLinewidth), this.wireframeLinecap !== void 0 && (s.wireframeLinecap = this.wireframeLinecap), this.wireframeLinejoin !== void 0 && (s.wireframeLinejoin = this.wireframeLinejoin), this.flatShading !== void 0 && (s.flatShading = this.flatShading), this.fog !== void 0 && (s.fog = this.fog), Object.keys(this.userData).length > 0 && (s.userData = this.userData);

            function n(i) {
                const o = [];
                for (const a in i) {
                    const c = i[a];
                    delete c.metadata, o.push(c)
                }
                return o
            }
            if (e) {
                const i = n(t.textures),
                    o = n(t.images);
                i.length > 0 && (s.textures = i), o.length > 0 && (s.images = o)
            }
            return s
        }
        fromJSON(t, e) {
            if (t.uuid !== void 0 && (this.uuid = t.uuid), t.name !== void 0 && (this.name = t.name), t.color !== void 0 && this.color !== void 0 && this.color.setHex(t.color), t.roughness !== void 0 && (this.roughness = t.roughness), t.metalness !== void 0 && (this.metalness = t.metalness), t.sheen !== void 0 && (this.sheen = t.sheen), t.sheenColor !== void 0 && (this.sheenColor = new ae().setHex(t.sheenColor)), t.sheenRoughness !== void 0 && (this.sheenRoughness = t.sheenRoughness), t.emissive !== void 0 && this.emissive !== void 0 && this.emissive.setHex(t.emissive), t.specular !== void 0 && this.specular !== void 0 && this.specular.setHex(t.specular), t.specularIntensity !== void 0 && (this.specularIntensity = t.specularIntensity), t.specularColor !== void 0 && this.specularColor !== void 0 && this.specularColor.setHex(t.specularColor), t.shininess !== void 0 && (this.shininess = t.shininess), t.clearcoat !== void 0 && (this.clearcoat = t.clearcoat), t.clearcoatRoughness !== void 0 && (this.clearcoatRoughness = t.clearcoatRoughness), t.diffuseRoughness !== void 0 && (this.diffuseRoughness = t.diffuseRoughness), t.dispersion !== void 0 && (this.dispersion = t.dispersion), t.retroreflectivity !== void 0 && (this.retroreflectivity = t.retroreflectivity), t.iridescence !== void 0 && (this.iridescence = t.iridescence), t.iridescenceIOR !== void 0 && (this.iridescenceIOR = t.iridescenceIOR), t.iridescenceThicknessMinimum !== void 0 && (this.iridescenceThicknessMinimum = t.iridescenceThicknessMinimum), t.iridescenceThicknessMaximum !== void 0 && (this.iridescenceThicknessMaximum = t.iridescenceThicknessMaximum), t.iridescenceThicknessRange !== void 0 && (this.iridescenceThicknessMinimum = t.iridescenceThicknessRange[0], this.iridescenceThicknessMaximum = t.iridescenceThicknessRange[1]), t.transmission !== void 0 && (this.transmission = t.transmission), t.thickness !== void 0 && (this.thickness = t.thickness), t.attenuationDistance !== void 0 && (this.attenuationDistance = t.attenuationDistance), t.attenuationColor !== void 0 && this.attenuationColor !== void 0 && this.attenuationColor.setHex(t.attenuationColor), t.anisotropy !== void 0 && (this.anisotropy = t.anisotropy), t.anisotropyRotation !== void 0 && (this.anisotropyRotation = t.anisotropyRotation), t.fog !== void 0 && (this.fog = t.fog), t.flatShading !== void 0 && (this.flatShading = t.flatShading), t.blending !== void 0 && (this.blending = t.blending), t.combine !== void 0 && (this.combine = t.combine), t.side !== void 0 && (this.side = t.side), t.shadowSide !== void 0 && (this.shadowSide = t.shadowSide), t.opacity !== void 0 && (this.opacity = t.opacity), t.transparent !== void 0 && (this.transparent = t.transparent), t.alphaTest !== void 0 && (this.alphaTest = t.alphaTest), t.alphaHash !== void 0 && (this.alphaHash = t.alphaHash), t.depthFunc !== void 0 && (this.depthFunc = t.depthFunc), t.depthTest !== void 0 && (this.depthTest = t.depthTest), t.depthWrite !== void 0 && (this.depthWrite = t.depthWrite), t.colorWrite !== void 0 && (this.colorWrite = t.colorWrite), t.clippingPlanes !== void 0 && (this.clippingPlanes = t.clippingPlanes.map(s => new Ge().fromJSON(s))), t.clipIntersection !== void 0 && (this.clipIntersection = t.clipIntersection), t.clipShadows !== void 0 && (this.clipShadows = t.clipShadows), t.depthPacking !== void 0 && (this.depthPacking = t.depthPacking), t.blendSrc !== void 0 && (this.blendSrc = t.blendSrc), t.blendDst !== void 0 && (this.blendDst = t.blendDst), t.blendEquation !== void 0 && (this.blendEquation = t.blendEquation), t.blendSrcAlpha !== void 0 && (this.blendSrcAlpha = t.blendSrcAlpha), t.blendDstAlpha !== void 0 && (this.blendDstAlpha = t.blendDstAlpha), t.blendEquationAlpha !== void 0 && (this.blendEquationAlpha = t.blendEquationAlpha), t.blendColor !== void 0 && this.blendColor !== void 0 && this.blendColor.setHex(t.blendColor), t.blendAlpha !== void 0 && (this.blendAlpha = t.blendAlpha), t.stencilWriteMask !== void 0 && (this.stencilWriteMask = t.stencilWriteMask), t.stencilFunc !== void 0 && (this.stencilFunc = t.stencilFunc), t.stencilRef !== void 0 && (this.stencilRef = t.stencilRef), t.stencilFuncMask !== void 0 && (this.stencilFuncMask = t.stencilFuncMask), t.stencilFail !== void 0 && (this.stencilFail = t.stencilFail), t.stencilZFail !== void 0 && (this.stencilZFail = t.stencilZFail), t.stencilZPass !== void 0 && (this.stencilZPass = t.stencilZPass), t.stencilWrite !== void 0 && (this.stencilWrite = t.stencilWrite), t.wireframe !== void 0 && (this.wireframe = t.wireframe), t.wireframeLinewidth !== void 0 && (this.wireframeLinewidth = t.wireframeLinewidth), t.wireframeLinecap !== void 0 && (this.wireframeLinecap = t.wireframeLinecap), t.wireframeLinejoin !== void 0 && (this.wireframeLinejoin = t.wireframeLinejoin), t.rotation !== void 0 && (this.rotation = t.rotation), t.linewidth !== void 0 && (this.linewidth = t.linewidth), t.linecap !== void 0 && (this.linecap = t.linecap), t.linejoin !== void 0 && (this.linejoin = t.linejoin), t.dashSize !== void 0 && (this.dashSize = t.dashSize), t.gapSize !== void 0 && (this.gapSize = t.gapSize), t.scale !== void 0 && (this.scale = t.scale), t.polygonOffset !== void 0 && (this.polygonOffset = t.polygonOffset), t.polygonOffsetFactor !== void 0 && (this.polygonOffsetFactor = t.polygonOffsetFactor), t.polygonOffsetUnits !== void 0 && (this.polygonOffsetUnits = t.polygonOffsetUnits), t.dithering !== void 0 && (this.dithering = t.dithering), t.alphaToCoverage !== void 0 && (this.alphaToCoverage = t.alphaToCoverage), t.premultipliedAlpha !== void 0 && (this.premultipliedAlpha = t.premultipliedAlpha), t.forceSinglePass !== void 0 && (this.forceSinglePass = t.forceSinglePass), t.allowOverride !== void 0 && (this.allowOverride = t.allowOverride), t.visible !== void 0 && (this.visible = t.visible), t.toneMapped !== void 0 && (this.toneMapped = t.toneMapped), t.userData !== void 0 && (this.userData = t.userData), t.vertexColors !== void 0 && (typeof t.vertexColors == "number" ? this.vertexColors = t.vertexColors > 0 : this.vertexColors = t.vertexColors), t.size !== void 0 && (this.size = t.size), t.sizeAttenuation !== void 0 && (this.sizeAttenuation = t.sizeAttenuation), t.map !== void 0 && (this.map = e[t.map] || null), t.matcap !== void 0 && (this.matcap = e[t.matcap] || null), t.alphaMap !== void 0 && (this.alphaMap = e[t.alphaMap] || null), t.bumpMap !== void 0 && (this.bumpMap = e[t.bumpMap] || null), t.bumpScale !== void 0 && (this.bumpScale = t.bumpScale), t.normalMap !== void 0 && (this.normalMap = e[t.normalMap] || null), t.normalMapType !== void 0 && (this.normalMapType = t.normalMapType), t.normalScale !== void 0) {
                let s = t.normalScale;
                Array.isArray(s) === !1 && (s = [s, s]), this.normalScale = new j().fromArray(s)
            }
            return t.displacementMap !== void 0 && (this.displacementMap = e[t.displacementMap] || null), t.displacementScale !== void 0 && (this.displacementScale = t.displacementScale), t.displacementBias !== void 0 && (this.displacementBias = t.displacementBias), t.roughnessMap !== void 0 && (this.roughnessMap = e[t.roughnessMap] || null), t.metalnessMap !== void 0 && (this.metalnessMap = e[t.metalnessMap] || null), t.emissiveMap !== void 0 && (this.emissiveMap = e[t.emissiveMap] || null), t.emissiveIntensity !== void 0 && (this.emissiveIntensity = t.emissiveIntensity), t.specularMap !== void 0 && (this.specularMap = e[t.specularMap] || null), t.specularIntensityMap !== void 0 && (this.specularIntensityMap = e[t.specularIntensityMap] || null), t.specularColorMap !== void 0 && (this.specularColorMap = e[t.specularColorMap] || null), t.envMap !== void 0 && (this.envMap = e[t.envMap] || null), t.envMapRotation !== void 0 && this.envMapRotation.fromArray(t.envMapRotation), t.envMapIntensity !== void 0 && (this.envMapIntensity = t.envMapIntensity), t.reflectivity !== void 0 && (this.reflectivity = t.reflectivity), t.refractionRatio !== void 0 && (this.refractionRatio = t.refractionRatio), t.lightMap !== void 0 && (this.lightMap = e[t.lightMap] || null), t.lightMapIntensity !== void 0 && (this.lightMapIntensity = t.lightMapIntensity), t.aoMap !== void 0 && (this.aoMap = e[t.aoMap] || null), t.aoMapIntensity !== void 0 && (this.aoMapIntensity = t.aoMapIntensity), t.gradientMap !== void 0 && (this.gradientMap = e[t.gradientMap] || null), t.clearcoatMap !== void 0 && (this.clearcoatMap = e[t.clearcoatMap] || null), t.clearcoatRoughnessMap !== void 0 && (this.clearcoatRoughnessMap = e[t.clearcoatRoughnessMap] || null), t.clearcoatNormalMap !== void 0 && (this.clearcoatNormalMap = e[t.clearcoatNormalMap] || null), t.clearcoatNormalScale !== void 0 && (this.clearcoatNormalScale = new j().fromArray(t.clearcoatNormalScale)), t.diffuseRoughnessMap !== void 0 && (this.diffuseRoughnessMap = e[t.diffuseRoughnessMap] || null), t.iridescenceMap !== void 0 && (this.iridescenceMap = e[t.iridescenceMap] || null), t.iridescenceThicknessMap !== void 0 && (this.iridescenceThicknessMap = e[t.iridescenceThicknessMap] || null), t.transmissionMap !== void 0 && (this.transmissionMap = e[t.transmissionMap] || null), t.thicknessMap !== void 0 && (this.thicknessMap = e[t.thicknessMap] || null), t.anisotropyMap !== void 0 && (this.anisotropyMap = e[t.anisotropyMap] || null), t.sheenColorMap !== void 0 && (this.sheenColorMap = e[t.sheenColorMap] || null), t.sheenRoughnessMap !== void 0 && (this.sheenRoughnessMap = e[t.sheenRoughnessMap] || null), this
        }
        clone() {
            return new this.constructor().copy(this)
        }
        copy(t) {
            this.name = t.name, this.blending = t.blending, this.side = t.side, this.vertexColors = t.vertexColors, this.opacity = t.opacity, this.transparent = t.transparent, this.blendSrc = t.blendSrc, this.blendDst = t.blendDst, this.blendEquation = t.blendEquation, this.blendSrcAlpha = t.blendSrcAlpha, this.blendDstAlpha = t.blendDstAlpha, this.blendEquationAlpha = t.blendEquationAlpha, this.blendColor.copy(t.blendColor), this.blendAlpha = t.blendAlpha, this.depthFunc = t.depthFunc, this.depthTest = t.depthTest, this.depthWrite = t.depthWrite, this.stencilWriteMask = t.stencilWriteMask, this.stencilFunc = t.stencilFunc, this.stencilRef = t.stencilRef, this.stencilFuncMask = t.stencilFuncMask, this.stencilFail = t.stencilFail, this.stencilZFail = t.stencilZFail, this.stencilZPass = t.stencilZPass, this.stencilWrite = t.stencilWrite;
            const e = t.clippingPlanes;
            let s = null;
            if (e !== null) {
                const n = e.length;
                s = new Array(n);
                for (let i = 0; i !== n; ++i) s[i] = e[i].clone()
            }
            return this.clippingPlanes = s, this.clipIntersection = t.clipIntersection, this.clipShadows = t.clipShadows, this.shadowSide = t.shadowSide, this.colorWrite = t.colorWrite, this.precision = t.precision, this.polygonOffset = t.polygonOffset, this.polygonOffsetFactor = t.polygonOffsetFactor, this.polygonOffsetUnits = t.polygonOffsetUnits, this.dithering = t.dithering, this.alphaTest = t.alphaTest, this.alphaHash = t.alphaHash, this.alphaToCoverage = t.alphaToCoverage, this.premultipliedAlpha = t.premultipliedAlpha, this.forceSinglePass = t.forceSinglePass, this.allowOverride = t.allowOverride, this.visible = t.visible, this.toneMapped = t.toneMapped, this.userData = JSON.parse(JSON.stringify(t.userData)), this
        }
        dispose() {
            this.dispatchEvent({
                type: "dispose"
            })
        }
        set needsUpdate(t) {
            t === !0 && this.version++
        }
    }
    const $e = new S,
        ao = new S,
        _i = new S,
        Fi = new S;
    class co {
        constructor(t = new S, e = new S(0, 0, -1)) {
            this.origin = t, this.direction = e
        }
        set(t, e) {
            return this.origin.copy(t), this.direction.copy(e), this
        }
        copy(t) {
            return this.origin.copy(t.origin), this.direction.copy(t.direction), this
        }
        at(t, e) {
            return e.copy(this.origin).addScaledVector(this.direction, t)
        }
        lookAt(t) {
            return this.direction.copy(t).sub(this.origin).normalize(), this
        }
        recast(t) {
            return this.origin.copy(this.at(t, $e)), this
        }
        closestPointToPoint(t, e) {
            e.subVectors(t, this.origin);
            const s = e.dot(this.direction);
            return s < 0 ? e.copy(this.origin) : e.copy(this.origin).addScaledVector(this.direction, s)
        }
        distanceToPoint(t) {
            return Math.sqrt(this.distanceSqToPoint(t))
        }
        distanceSqToPoint(t) {
            const e = $e.subVectors(t, this.origin).dot(this.direction);
            return e < 0 ? this.origin.distanceToSquared(t) : ($e.copy(this.origin).addScaledVector(this.direction, e), $e.distanceToSquared(t))
        }
        distanceSqToSegment(t, e, s, n) {
            ao.copy(t).add(e).multiplyScalar(.5), _i.copy(e).sub(t).normalize(), Fi.copy(this.origin).sub(ao);
            const i = t.distanceTo(e) * .5,
                o = -this.direction.dot(_i),
                a = Fi.dot(this.direction),
                c = -Fi.dot(_i),
                h = Fi.lengthSq(),
                l = Math.abs(1 - o * o);
            let d, u, p, f;
            if (l > 0)
                if (d = o * c - a, u = o * a - c, f = i * l, d >= 0)
                    if (u >= -f)
                        if (u <= f) {
                            const m = 1 / l;
                            d *= m, u *= m, p = d * (d + o * u + 2 * a) + u * (o * d + u + 2 * c) + h
                        } else u = i, d = Math.max(0, -(o * u + a)), p = -d * d + u * (u + 2 * c) + h;
            else u = -i, d = Math.max(0, -(o * u + a)), p = -d * d + u * (u + 2 * c) + h;
            else u <= -f ? (d = Math.max(0, -(-o * i + a)), u = d > 0 ? -i : Math.min(Math.max(-i, -c), i), p = -d * d + u * (u + 2 * c) + h) : u <= f ? (d = 0, u = Math.min(Math.max(-i, -c), i), p = u * (u + 2 * c) + h) : (d = Math.max(0, -(o * i + a)), u = d > 0 ? i : Math.min(Math.max(-i, -c), i), p = -d * d + u * (u + 2 * c) + h);
            else u = o > 0 ? -i : i, d = Math.max(0, -(o * u + a)), p = -d * d + u * (u + 2 * c) + h;
            return s && s.copy(this.origin).addScaledVector(this.direction, d), n && n.copy(ao).addScaledVector(_i, u), p
        }
        intersectSphere(t, e) {
            if (t.radius < 0) return null;
            $e.subVectors(t.center, this.origin);
            const s = $e.dot(this.direction),
                n = $e.dot($e) - s * s,
                i = t.radius * t.radius;
            if (n > i) return null;
            const o = Math.sqrt(i - n),
                a = s - o,
                c = s + o;
            return c < 0 ? null : a < 0 ? this.at(c, e) : this.at(a, e)
        }
        intersectsSphere(t) {
            return t.radius < 0 ? !1 : this.distanceSqToPoint(t.center) <= t.radius * t.radius
        }
        distanceToPlane(t) {
            const e = t.normal.dot(this.direction);
            if (e === 0) return t.distanceToPoint(this.origin) === 0 ? 0 : null;
            const s = -(this.origin.dot(t.normal) + t.constant) / e;
            return s >= 0 ? s : null
        }
        intersectPlane(t, e) {
            const s = this.distanceToPlane(t);
            return s === null ? null : this.at(s, e)
        }
        intersectsPlane(t) {
            const e = t.distanceToPoint(this.origin);
            return e === 0 || t.normal.dot(this.direction) * e < 0
        }
        intersectBox(t, e) {
            let s, n, i, o, a, c;
            const h = 1 / this.direction.x,
                l = 1 / this.direction.y,
                d = 1 / this.direction.z,
                u = this.origin;
            return h >= 0 ? (s = (t.min.x - u.x) * h, n = (t.max.x - u.x) * h) : (s = (t.max.x - u.x) * h, n = (t.min.x - u.x) * h), l >= 0 ? (i = (t.min.y - u.y) * l, o = (t.max.y - u.y) * l) : (i = (t.max.y - u.y) * l, o = (t.min.y - u.y) * l), s > o || i > n || ((i > s || isNaN(s)) && (s = i), (o < n || isNaN(n)) && (n = o), d >= 0 ? (a = (t.min.z - u.z) * d, c = (t.max.z - u.z) * d) : (a = (t.max.z - u.z) * d, c = (t.min.z - u.z) * d), s > c || a > n) || ((a > s || s !== s) && (s = a), (c < n || n !== n) && (n = c), n < 0) ? null : this.at(s >= 0 ? s : n, e)
        }
        intersectsBox(t) {
            return this.intersectBox(t, $e) !== null
        }
        intersectTriangle(t, e, s, n, i) {
            const o = this.origin,
                a = this.direction,
                c = a.x,
                h = a.y,
                l = a.z,
                d = t.x - o.x,
                u = t.y - o.y,
                p = t.z - o.z,
                f = e.x - o.x,
                m = e.y - o.y,
                y = e.z - o.z,
                x = s.x - o.x,
                g = s.y - o.y,
                w = s.z - o.z,
                M = Math.abs(c),
                T = Math.abs(h),
                N = Math.abs(l);
            let v, A, z, C, F, _, R, I, L, U, et, B;
            if (M >= T && M >= N ? (z = c, _ = d, L = f, B = x, c >= 0 ? (v = h, A = l, C = u, F = p, R = m, I = y, U = g, et = w) : (v = l, A = h, C = p, F = u, R = y, I = m, U = w, et = g)) : T >= N ? (z = h, _ = u, L = m, B = g, h >= 0 ? (v = l, A = c, C = p, F = d, R = y, I = f, U = w, et = x) : (v = c, A = l, C = d, F = p, R = f, I = y, U = x, et = w)) : (z = l, _ = p, L = y, B = w, l >= 0 ? (v = c, A = h, C = d, F = u, R = f, I = m, U = x, et = g) : (v = h, A = c, C = u, F = d, R = m, I = f, U = g, et = x)), z === 0) return null;
            const X = v / z,
                J = A / z,
                st = 1 / z,
                $ = C - X * _,
                gt = F - J * _,
                Rt = R - X * L,
                yt = I - J * L,
                Jt = U - X * B,
                ge = et - J * B,
                ns = Jt * yt - ge * Rt,
                Dt = $ * ge - gt * Jt,
                re = Rt * gt - yt * $;
            if (n) {
                if (ns < 0 || Dt < 0 || re < 0) return null
            } else if ((ns < 0 || Dt < 0 || re < 0) && (ns > 0 || Dt > 0 || re > 0)) return null;
            const ws = ns + Dt + re;
            if (ws === 0) return null;
            const De = st * (ns * _ + Dt * L + re * B);
            return (ws > 0 ? De < 0 : De > 0) ? null : this.at(De / ws, i)
        }
        applyMatrix4(t) {
            return this.origin.applyMatrix4(t), this.direction.transformDirection(t), this
        }
        equals(t) {
            return t.origin.equals(this.origin) && t.direction.equals(this.direction)
        }
        clone() {
            return new this.constructor().copy(this)
        }
    }
    class Ku extends oo {
        constructor(t) {
            super(), this.isMeshBasicMaterial = !0, this.type = "MeshBasicMaterial", this.color = new ae(16777215), this.map = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.specularMap = null, this.alphaMap = null, this.envMap = null, this.envMapRotation = new Pn, this.combine = 0, this.reflectivity = 1, this.refractionRatio = .98, this.wireframe = !1, this.wireframeLinewidth = 1, this.wireframeLinecap = "round", this.wireframeLinejoin = "round", this.fog = !0, this.setValues(t)
        }
        copy(t) {
            return super.copy(t), this.color.copy(t.color), this.map = t.map, this.lightMap = t.lightMap, this.lightMapIntensity = t.lightMapIntensity, this.aoMap = t.aoMap, this.aoMapIntensity = t.aoMapIntensity, this.specularMap = t.specularMap, this.alphaMap = t.alphaMap, this.envMap = t.envMap, this.envMapRotation.copy(t.envMapRotation), this.combine = t.combine, this.reflectivity = t.reflectivity, this.refractionRatio = t.refractionRatio, this.wireframe = t.wireframe, this.wireframeLinewidth = t.wireframeLinewidth, this.wireframeLinecap = t.wireframeLinecap, this.wireframeLinejoin = t.wireframeLinejoin, this.fog = t.fog, this
        }
    }
    const Tc = new ot,
        Ns = new co,
        Pi = new Ci,
        Sc = new S,
        Ei = new S,
        Ri = new S,
        Ii = new S,
        lo = new S,
        Bi = new S,
        Nc = new S,
        Li = new S;
    class Qu extends Lt {
        constructor(t = new sn, e = new Ku) {
            super(), this.isMesh = !0, this.type = "Mesh", this.geometry = t, this.material = e, this.morphTargetDictionary = void 0, this.morphTargetInfluences = void 0, this.count = 1, this.updateMorphTargets()
        }
        copy(t, e) {
            return super.copy(t, e), t.morphTargetInfluences !== void 0 ? this.morphTargetInfluences = t.morphTargetInfluences.slice() : this.morphTargetInfluences = void 0, t.morphTargetDictionary !== void 0 ? this.morphTargetDictionary = Object.assign({}, t.morphTargetDictionary) : this.morphTargetDictionary = void 0, this.material = Array.isArray(t.material) ? t.material.slice() : t.material, this.geometry = t.geometry, this
        }
        updateMorphTargets() {
            const e = this.geometry.morphAttributes,
                s = Object.keys(e);
            if (s.length > 0) {
                const n = e[s[0]];
                if (n !== void 0) {
                    this.morphTargetInfluences = [], this.morphTargetDictionary = {};
                    for (let i = 0, o = n.length; i < o; i++) {
                        const a = n[i].name || String(i);
                        this.morphTargetInfluences.push(0), this.morphTargetDictionary[a] = i
                    }
                }
            }
        }
        getVertexPosition(t, e) {
            const s = this.geometry,
                n = s.attributes.position,
                i = s.morphAttributes.position,
                o = s.morphTargetsRelative;
            e.fromBufferAttribute(n, t);
            const a = this.morphTargetInfluences;
            if (i && a) {
                Bi.set(0, 0, 0);
                for (let c = 0, h = i.length; c < h; c++) {
                    const l = a[c],
                        d = i[c];
                    l !== 0 && (lo.fromBufferAttribute(d, t), o ? Bi.addScaledVector(lo, l) : Bi.addScaledVector(lo.sub(e), l))
                }
                e.add(Bi)
            }
            return e
        }
        intersectsFrustum(t) {
            return t.intersectsObject(this)
        }
        raycast(t, e) {
            const s = this.geometry,
                n = this.material,
                i = this.matrixWorld;
            n !== void 0 && (s.boundingSphere === null && s.computeBoundingSphere(), Pi.copy(s.boundingSphere), Pi.applyMatrix4(i), Ns.copy(t.ray).recast(t.near), !(Pi.containsPoint(Ns.origin) === !1 && (Ns.intersectSphere(Pi, Sc) === null || Ns.origin.distanceToSquared(Sc) > (t.far - t.near) ** 2)) && (Tc.copy(i).invert(), Ns.copy(t.ray).applyMatrix4(Tc), !(s.boundingBox !== null && Ns.intersectsBox(s.boundingBox) === !1) && this._computeIntersections(t, e, Ns)))
        }
        _computeIntersections(t, e, s) {
            let n;
            const i = this.geometry,
                o = this.material,
                a = i.index,
                c = i.attributes.position,
                h = i.attributes.uv,
                l = i.attributes.uv1,
                d = i.attributes.normal,
                u = i.groups,
                p = i.drawRange;
            if (a !== null)
                if (Array.isArray(o))
                    for (let f = 0, m = u.length; f < m; f++) {
                        const y = u[f],
                            x = o[y.materialIndex],
                            g = Math.max(y.start, p.start),
                            w = Math.min(a.count, Math.min(y.start + y.count, p.start + p.count));
                        for (let M = g, T = w; M < T; M += 3) {
                            const N = a.getX(M),
                                v = a.getX(M + 1),
                                A = a.getX(M + 2);
                            n = Vi(this, x, t, s, h, l, d, N, v, A), n && (n.faceIndex = Math.floor(M / 3), n.face.materialIndex = y.materialIndex, e.push(n))
                        }
                    } else {
                        const f = Math.max(0, p.start),
                            m = Math.min(a.count, p.start + p.count);
                        for (let y = f, x = m; y < x; y += 3) {
                            const g = a.getX(y),
                                w = a.getX(y + 1),
                                M = a.getX(y + 2);
                            n = Vi(this, o, t, s, h, l, d, g, w, M), n && (n.faceIndex = Math.floor(y / 3), e.push(n))
                        }
                    } else if (c !== void 0)
                        if (Array.isArray(o))
                            for (let f = 0, m = u.length; f < m; f++) {
                                const y = u[f],
                                    x = o[y.materialIndex],
                                    g = Math.max(y.start, p.start),
                                    w = Math.min(c.count, Math.min(y.start + y.count, p.start + p.count));
                                for (let M = g, T = w; M < T; M += 3) {
                                    const N = M,
                                        v = M + 1,
                                        A = M + 2;
                                    n = Vi(this, x, t, s, h, l, d, N, v, A), n && (n.faceIndex = Math.floor(M / 3), n.face.materialIndex = y.materialIndex, e.push(n))
                                }
                            } else {
                                const f = Math.max(0, p.start),
                                    m = Math.min(c.count, p.start + p.count);
                                for (let y = f, x = m; y < x; y += 3) {
                                    const g = y,
                                        w = y + 1,
                                        M = y + 2;
                                    n = Vi(this, o, t, s, h, l, d, g, w, M), n && (n.faceIndex = Math.floor(y / 3), e.push(n))
                                }
                            }
        }
    }

    function ju(r, t, e, s, n, i, o, a) {
        let c;
        if (t.side === 1 ? c = s.intersectTriangle(o, i, n, !0, a) : c = s.intersectTriangle(n, i, o, t.side === 0, a), c === null) return null;
        Li.copy(a), Li.applyMatrix4(r.matrixWorld);
        const h = e.ray.origin.distanceTo(Li);
        return h < e.near || h > e.far ? null : {
            distance: h,
            point: Li.clone(),
            object: r
        }
    }

    function Vi(r, t, e, s, n, i, o, a, c, h) {
        r.getVertexPosition(a, Ei), r.getVertexPosition(c, Ri), r.getVertexPosition(h, Ii);
        const l = ju(r, t, e, s, Ei, Ri, Ii, Nc);
        if (l) {
            const d = new S;
            It.getBarycoord(Nc, Ei, Ri, Ii, d), n && (l.uv = It.getInterpolatedAttribute(n, a, c, h, d, new j)), i && (l.uv1 = It.getInterpolatedAttribute(i, a, c, h, d, new j)), o && (l.normal = It.getInterpolatedAttribute(o, a, c, h, d, new S), l.normal.dot(s.direction) > 0 && l.normal.multiplyScalar(-1));
            const u = {
                a,
                b: c,
                c: h,
                normal: new S,
                materialIndex: 0
            };
            It.getNormal(Ei, Ri, Ii, u.normal), l.face = u, l.barycoord = d
        }
        return l
    }
    class Ac extends kt {
        constructor(t = null, e = 1, s = 1, n, i, o, a, c, h = 1003, l = 1003, d, u) {
            super(null, o, a, c, h, l, n, i, d, u), this.isDataTexture = !0, this.image = {
                data: t,
                width: e,
                height: s
            }, this.generateMipmaps = !1, this.flipY = !1, this.unpackAlignment = 1
        }
    }
    const As = new Ci,
        td = new j(.5, .5),
        Oi = new S;
    class ed {
        constructor(t = new Ge, e = new Ge, s = new Ge, n = new Ge, i = new Ge, o = new Ge) {
            this.planes = [t, e, s, n, i, o]
        }
        set(t, e, s, n, i, o) {
            const a = this.planes;
            return a[0].copy(t), a[1].copy(e), a[2].copy(s), a[3].copy(n), a[4].copy(i), a[5].copy(o), this
        }
        copy(t) {
            const e = this.planes;
            for (let s = 0; s < 6; s++) e[s].copy(t.planes[s]);
            return this
        }
        setFromProjectionMatrix(t, e = 2e3, s = !1) {
            const n = this.planes,
                i = t.elements,
                o = i[0],
                a = i[1],
                c = i[2],
                h = i[3],
                l = i[4],
                d = i[5],
                u = i[6],
                p = i[7],
                f = i[8],
                m = i[9],
                y = i[10],
                x = i[11],
                g = i[12],
                w = i[13],
                M = i[14],
                T = i[15];
            if (n[0].setComponents(h - o, p - l, x - f, T - g).normalize(), n[1].setComponents(h + o, p + l, x + f, T + g).normalize(), n[2].setComponents(h + a, p + d, x + m, T + w).normalize(), n[3].setComponents(h - a, p - d, x - m, T - w).normalize(), s) n[4].setComponents(c, u, y, M).normalize(), n[5].setComponents(h - c, p - u, x - y, T - M).normalize();
            else if (n[4].setComponents(h - c, p - u, x - y, T - M).normalize(), e === 2e3) n[5].setComponents(h + c, p + u, x + y, T + M).normalize();
            else if (e === 2001) n[5].setComponents(c, u, y, M).normalize();
            else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: " + e);
            return this
        }
        intersectsObject(t) {
            if (t.boundingSphere !== void 0) t.boundingSphere === null && t.computeBoundingSphere(), As.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);
            else {
                const e = t.geometry;
                e.boundingSphere === null && e.computeBoundingSphere(), As.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)
            }
            return this.intersectsSphere(As)
        }
        intersectsSprite(t) {
            As.center.set(0, 0, 0);
            const e = td.distanceTo(t.center);
            return As.radius = .7071067811865476 + e, As.applyMatrix4(t.matrixWorld), this.intersectsSphere(As)
        }
        intersectsSphere(t) {
            const e = this.planes,
                s = t.center,
                n = -t.radius;
            for (let i = 0; i < 6; i++)
                if (e[i].distanceToPoint(s) < n) return !1;
            return !0
        }
        intersectsBox(t) {
            const e = this.planes;
            for (let s = 0; s < 6; s++) {
                const n = e[s];
                if (Oi.x = n.normal.x > 0 ? t.max.x : t.min.x, Oi.y = n.normal.y > 0 ? t.max.y : t.min.y, Oi.z = n.normal.z > 0 ? t.max.z : t.min.z, n.distanceToPoint(Oi) < 0) return !1
            }
            return !0
        }
        containsPoint(t) {
            const e = this.planes;
            for (let s = 0; s < 6; s++)
                if (e[s].distanceToPoint(t) < 0) return !1;
            return !0
        }
        clone() {
            return new this.constructor().copy(this)
        }
    }
    class sd extends kt {
        constructor(t, e) {
            super({
                width: t,
                height: e
            }), this.isFramebufferTexture = !0, this.magFilter = 1003, this.minFilter = 1003, this.generateMipmaps = !1, this.needsUpdate = !0
        }
        copy(t) {
            return super.copy(t), this.source = new Mi(Object.assign({}, t.image)), this
        }
    }
    class nd extends kt {
        constructor(t = [], e = 301, s, n, i, o, a, c, h, l) {
            super(t, e, s, n, i, o, a, c, h, l), this.isCubeTexture = !0, this.flipY = !1
        }
        get images() {
            return this.image
        }
        set images(t) {
            this.image = t
        }
    }
    class Di extends kt {
        constructor(t, e, s = 1014, n, i, o, a = 1003, c = 1003, h, l = 1026, d = 1) {
            if (l !== 1026 && l !== 1027) throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");
            const u = {
                width: t,
                height: e,
                depth: d
            };
            super(u, n, i, o, a, c, l, s, h), this.isDepthTexture = !0, this.flipY = !1, this.generateMipmaps = !1, this.compareFunction = null
        }
        copy(t) {
            return super.copy(t), this.source = new Mi(Object.assign({}, t.image)), this.compareFunction = t.compareFunction, this
        }
        toJSON(t) {
            const e = super.toJSON(t);
            return e.compareFunction = this.compareFunction, e
        }
    }
    class id extends Di {
        constructor(t, e = 1014, s = 301, n, i, o = 1003, a = 1003, c, h = 1026) {
            const l = {
                    width: t,
                    height: t,
                    depth: 1
                },
                d = [l, l, l, l, l, l];
            super(t, t, e, s, n, i, o, a, c, h), this.image = d, this.isCubeDepthTexture = !0, this.isCubeTexture = !0
        }
        get images() {
            return this.image
        }
        set images(t) {
            this.image = t
        }
    }
    class ho extends sn {
        constructor(t = [], e = [], s = 1, n = 0) {
            super(), this.type = "PolyhedronGeometry", this.parameters = {
                vertices: t,
                indices: e,
                radius: s,
                detail: n
            };
            const i = [],
                o = [];
            a(n), h(s), l(), this.setAttribute("position", new tn(i, 3)), this.setAttribute("normal", new tn(i.slice(), 3)), this.setAttribute("uv", new tn(o, 2)), n === 0 ? this.computeVertexNormals() : this.normalizeNormals();

            function a(g) {
                const w = new S,
                    M = new S,
                    T = new S;
                for (let N = 0; N < e.length; N += 3) p(e[N + 0], w), p(e[N + 1], M), p(e[N + 2], T), c(w, M, T, g)
            }

            function c(g, w, M, T) {
                const N = T + 1,
                    v = [];
                for (let A = 0; A <= N; A++) {
                    v[A] = [];
                    const z = g.clone().lerp(M, A / N),
                        C = w.clone().lerp(M, A / N),
                        F = N - A;
                    for (let _ = 0; _ <= F; _++) _ === 0 && A === N ? v[A][_] = z : v[A][_] = z.clone().lerp(C, _ / F)
                }
                for (let A = 0; A < N; A++)
                    for (let z = 0; z < 2 * (N - A) - 1; z++) {
                        const C = Math.floor(z / 2);
                        z % 2 === 0 ? (u(v[A][C + 1]), u(v[A + 1][C]), u(v[A][C])) : (u(v[A][C + 1]), u(v[A + 1][C + 1]), u(v[A + 1][C]))
                    }
            }

            function h(g) {
                const w = new S;
                for (let M = 0; M < i.length; M += 3) w.x = i[M + 0], w.y = i[M + 1], w.z = i[M + 2], w.normalize().multiplyScalar(g), i[M + 0] = w.x, i[M + 1] = w.y, i[M + 2] = w.z
            }

            function l() {
                const g = new S;
                for (let w = 0; w < i.length; w += 3) {
                    g.x = i[w + 0], g.y = i[w + 1], g.z = i[w + 2];
                    const M = y(g) / 2 / Math.PI + .5,
                        T = x(g) / Math.PI + .5;
                    o.push(M, 1 - T)
                }
                f(), d()
            }

            function d() {
                for (let g = 0; g < o.length; g += 6) {
                    const w = o[g + 0],
                        M = o[g + 2],
                        T = o[g + 4],
                        N = Math.max(w, M, T),
                        v = Math.min(w, M, T);
                    N > .9 && v < .1 && (w < .2 && (o[g + 0] += 1), M < .2 && (o[g + 2] += 1), T < .2 && (o[g + 4] += 1))
                }
            }

            function u(g) {
                i.push(g.x, g.y, g.z)
            }

            function p(g, w) {
                const M = g * 3;
                w.x = t[M + 0], w.y = t[M + 1], w.z = t[M + 2]
            }

            function f() {
                const g = new S,
                    w = new S,
                    M = new S,
                    T = new S,
                    N = new j,
                    v = new j,
                    A = new j;
                for (let z = 0, C = 0; z < i.length; z += 9, C += 6) {
                    g.set(i[z + 0], i[z + 1], i[z + 2]), w.set(i[z + 3], i[z + 4], i[z + 5]), M.set(i[z + 6], i[z + 7], i[z + 8]), N.set(o[C + 0], o[C + 1]), v.set(o[C + 2], o[C + 3]), A.set(o[C + 4], o[C + 5]), T.copy(g).add(w).add(M).divideScalar(3);
                    const F = y(T);
                    m(N, C + 0, g, F), m(v, C + 2, w, F), m(A, C + 4, M, F)
                }
            }

            function m(g, w, M, T) {
                T < 0 && g.x === 1 && (o[w] = g.x - 1), M.x === 0 && M.z === 0 && (o[w] = T / 2 / Math.PI + .5)
            }

            function y(g) {
                return Math.atan2(g.z, -g.x)
            }

            function x(g) {
                return Math.atan2(-g.y, Math.sqrt(g.x * g.x + g.z * g.z))
            }
        }
        copy(t) {
            return super.copy(t), this.parameters = Object.assign({}, t.parameters), this
        }
        static fromJSON(t) {
            return new ho(t.vertices, t.indices, t.radius, t.detail)
        }
    }
    class uo extends ho {
        constructor(t = 1, e = 0) {
            const s = (1 + Math.sqrt(5)) / 2,
                n = [-1, s, 0, 1, s, 0, -1, -s, 0, 1, -s, 0, 0, -1, s, 0, 1, s, 0, -1, -s, 0, 1, -s, s, 0, -1, s, 0, 1, -s, 0, -1, -s, 0, 1],
                i = [0, 11, 5, 0, 5, 1, 0, 1, 7, 0, 7, 10, 0, 10, 11, 1, 5, 9, 5, 11, 4, 11, 10, 2, 10, 7, 6, 7, 1, 8, 3, 9, 4, 3, 4, 2, 3, 2, 6, 3, 6, 8, 3, 8, 9, 4, 9, 5, 2, 4, 11, 6, 2, 10, 8, 6, 7, 9, 8, 1];
            super(n, i, t, e), this.type = "IcosahedronGeometry", this.parameters = {
                radius: t,
                detail: e
            }
        }
        static fromJSON(t) {
            return new uo(t.radius, t.detail)
        }
    }
    class vs extends Lt {
        static registerNode(t) {
            this.prototype._lightNode = t
        }
        constructor(t, e = 1) {
            super(), this.isLight = !0, this.type = "Light", this.color = new ae(t), this.intensity = e
        }
        copy(t, e) {
            return super.copy(t, e), this.color.copy(t.color), this.intensity = t.intensity, this
        }
        toJSON(t) {
            const e = super.toJSON(t);
            return e.object.color = this.color.getHex(), e.object.intensity = this.intensity, e
        }
    }
    class vc extends vs {
        constructor(t, e, s) {
            super(t, s), this.isHemisphereLight = !0, this.type = "HemisphereLight", this.position.copy(Lt.DEFAULT_UP), this.updateMatrix(), this.groundColor = new ae(e)
        }
        copy(t, e) {
            return super.copy(t, e), this.groundColor.copy(t.groundColor), this
        }
        toJSON(t) {
            const e = super.toJSON(t);
            return e.object.groundColor = this.groundColor.getHex(), e
        }
    }
    const po = new ot,
        bc = new S,
        zc = new S;
    class fo {
        constructor(t) {
            this.camera = t, this.intensity = 1, this.bias = 0, this.biasNode = null, this.normalBias = 0, this.radius = 1, this.blurSamples = 8, this.mapSize = new j(512, 512), this.mapType = 1009, this.map = null, this.mapPass = null, this.matrix = new ot, this.autoUpdate = !0, this.needsUpdate = !1, this._frustum = new ed, this._frameExtents = new j(1, 1), this._viewportCount = 1, this._viewports = [new oe(0, 0, 1, 1)]
        }
        getViewportCount() {
            return this._viewportCount
        }
        getCamera() {
            return this.camera
        }
        getFrustum() {
            return this._frustum
        }
        updateMatrices(t) {
            const e = this.camera;
            bc.setFromMatrixPosition(t.matrixWorld), e.position.copy(bc), zc.setFromMatrixPosition(t.target.matrixWorld), e.lookAt(zc), e.updateMatrixWorld(), this._updateMatrix(e, this.matrix, this._frustum)
        }
        _updateMatrix(t, e, s, n) {
            po.multiplyMatrices(t.projectionMatrix, t.matrixWorldInverse), s.setFromProjectionMatrix(po, t.coordinateSystem, t.reversedDepth);
            const i = this._frameExtents,
                o = n ? n.z / i.x : 1,
                a = n ? n.w / i.y : 1,
                c = n ? n.x / i.x : 0,
                h = n ? n.y / i.y : 0;
            t.coordinateSystem === 2001 || t.reversedDepth ? e.set(.5 * o, 0, 0, .5 * o + c, 0, .5 * a, 0, .5 * a + h, 0, 0, 1, 0, 0, 0, 0, 1) : e.set(.5 * o, 0, 0, .5 * o + c, 0, .5 * a, 0, .5 * a + h, 0, 0, .5, .5, 0, 0, 0, 1), e.multiply(po)
        }
        getViewport(t) {
            return this._viewports[t]
        }
        getFrameExtents() {
            return this._frameExtents
        }
        dispose() {
            this.map && this.map.dispose(), this.mapPass && this.mapPass.dispose()
        }
        copy(t) {
            return this.camera = t.camera.clone(), this.intensity = t.intensity, this.bias = t.bias, this.radius = t.radius, this.autoUpdate = t.autoUpdate, this.needsUpdate = t.needsUpdate, this.normalBias = t.normalBias, this.blurSamples = t.blurSamples, this.mapSize.copy(t.mapSize), this.mapType = t.mapType, this.biasNode = t.biasNode, this
        }
        clone() {
            return new this.constructor().copy(this)
        }
        toJSON() {
            const t = {};
            return t.intensity = this.intensity, t.bias = this.bias, t.normalBias = this.normalBias, t.radius = this.radius, t.blurSamples = this.blurSamples, t.mapSize = this.mapSize.toArray(), t.mapType = this.mapType, t.camera = this.camera.toJSON(!1).object, delete t.camera.matrix, t
        }
    }
    const ki = new S,
        Ui = new Zt,
        Ce = new S;
    class Cc extends Lt {
        constructor() {
            super(), this.isCamera = !0, this.type = "Camera", this.matrixWorldInverse = new ot, this.projectionMatrix = new ot, this.projectionMatrixInverse = new ot, this.coordinateSystem = 2e3, this._reversedDepth = !1
        }
        get reversedDepth() {
            return this._reversedDepth
        }
        copy(t, e) {
            return super.copy(t, e), this.matrixWorldInverse.copy(t.matrixWorldInverse), this.projectionMatrix.copy(t.projectionMatrix), this.projectionMatrixInverse.copy(t.projectionMatrixInverse), this.coordinateSystem = t.coordinateSystem, this
        }
        getWorldDirection(t) {
            return super.getWorldDirection(t).negate()
        }
        updateMatrixWorld(t) {
            super.updateMatrixWorld(t), this.matrixWorld.decompose(ki, Ui, Ce), Ce.x === 1 && Ce.y === 1 && Ce.z === 1 ? this.matrixWorldInverse.copy(this.matrixWorld).invert() : this.matrixWorldInverse.compose(ki, Ui, Ce.set(1, 1, 1)).invert()
        }
        updateWorldMatrix(t, e, s = !1) {
            super.updateWorldMatrix(t, e, s), this.matrixWorld.decompose(ki, Ui, Ce), Ce.x === 1 && Ce.y === 1 && Ce.z === 1 ? this.matrixWorldInverse.copy(this.matrixWorld).invert() : this.matrixWorldInverse.compose(ki, Ui, Ce.set(1, 1, 1)).invert()
        }
        clone() {
            return new this.constructor().copy(this)
        }
    }
    const us = new S,
        _c = new j,
        Fc = new j;
    class Pc extends Cc {
        constructor(t = 50, e = 1, s = .1, n = 2e3) {
            super(), this.isPerspectiveCamera = !0, this.type = "PerspectiveCamera", this.fov = t, this.zoom = 1, this.near = s, this.far = n, this.focus = 10, this.aspect = e, this.view = null, this.filmGauge = 35, this.filmOffset = 0, this.updateProjectionMatrix()
        }
        copy(t, e) {
            return super.copy(t, e), this.fov = t.fov, this.zoom = t.zoom, this.near = t.near, this.far = t.far, this.focus = t.focus, this.aspect = t.aspect, this.view = t.view === null ? null : Object.assign({}, t.view), this.filmGauge = t.filmGauge, this.filmOffset = t.filmOffset, this
        }
        setFocalLength(t) {
            const e = .5 * this.getFilmHeight() / t;
            this.fov = Ur * 2 * Math.atan(e), this.updateProjectionMatrix()
        }
        getFocalLength() {
            const t = Math.tan(kr * .5 * this.fov);
            return .5 * this.getFilmHeight() / t
        }
        getEffectiveFOV() {
            return Ur * 2 * Math.atan(Math.tan(kr * .5 * this.fov) / this.zoom)
        }
        getFilmWidth() {
            return this.filmGauge * Math.min(this.aspect, 1)
        }
        getFilmHeight() {
            return this.filmGauge / Math.max(this.aspect, 1)
        }
        getViewBounds(t, e, s) {
            us.set(-1, -1, .5).applyMatrix4(this.projectionMatrixInverse), e.set(us.x, us.y).multiplyScalar(-t / us.z), us.set(1, 1, .5).applyMatrix4(this.projectionMatrixInverse), s.set(us.x, us.y).multiplyScalar(-t / us.z)
        }
        getViewSize(t, e) {
            return this.getViewBounds(t, _c, Fc), e.subVectors(Fc, _c)
        }
        setViewOffset(t, e, s, n, i, o) {
            this.aspect = t / e, this.view === null && (this.view = {
                enabled: !0,
                fullWidth: 1,
                fullHeight: 1,
                offsetX: 0,
                offsetY: 0,
                width: 1,
                height: 1
            }), this.view.enabled = !0, this.view.fullWidth = t, this.view.fullHeight = e, this.view.offsetX = s, this.view.offsetY = n, this.view.width = i, this.view.height = o, this.updateProjectionMatrix()
        }
        clearViewOffset() {
            this.view !== null && (this.view.enabled = !1), this.updateProjectionMatrix()
        }
        updateProjectionMatrix() {
            const t = this.near;
            let e = t * Math.tan(kr * .5 * this.fov) / this.zoom,
                s = 2 * e,
                n = this.aspect * s,
                i = -.5 * n;
            const o = this.view;
            if (this.view !== null && this.view.enabled) {
                const c = o.fullWidth,
                    h = o.fullHeight;
                i += o.offsetX * n / c, e -= o.offsetY * s / h, n *= o.width / c, s *= o.height / h
            }
            const a = this.filmOffset;
            a !== 0 && (i += t * a / this.getFilmWidth()), this.projectionMatrix.makePerspective(i, i + n, e, e - s, t, this.far, this.coordinateSystem, this.reversedDepth), this.projectionMatrixInverse.copy(this.projectionMatrix).invert()
        }
        toJSON(t) {
            const e = super.toJSON(t);
            return e.object.fov = this.fov, e.object.zoom = this.zoom, e.object.near = this.near, e.object.far = this.far, e.object.focus = this.focus, e.object.aspect = this.aspect, this.view !== null && (e.object.view = Object.assign({}, this.view)), e.object.filmGauge = this.filmGauge, e.object.filmOffset = this.filmOffset, e
        }
    }
    class rd extends fo {
        constructor() {
            super(new Pc(50, 1, .5, 500)), this.isSpotLightShadow = !0, this.focus = 1, this.aspect = 1
        }
        updateMatrices(t) {
            const e = this.camera,
                s = Ur * 2 * t.angle * this.focus,
                n = this.mapSize.width / this.mapSize.height * this.aspect,
                i = t.distance || e.far;
            (s !== e.fov || n !== e.aspect || i !== e.far) && (e.fov = s, e.aspect = n, e.far = i, e.updateProjectionMatrix()), super.updateMatrices(t)
        }
        copy(t) {
            return super.copy(t), this.focus = t.focus, this.aspect = t.aspect, this
        }
        toJSON() {
            const t = super.toJSON();
            return t.focus = this.focus, t.aspect = this.aspect, t
        }
    }
    class Wi extends vs {
        constructor(t, e, s = 0, n = Math.PI / 3, i = 0, o = 2) {
            super(t, e), this.isSpotLight = !0, this.type = "SpotLight", this.position.copy(Lt.DEFAULT_UP), this.updateMatrix(), this.target = new Lt, this.distance = s, this.angle = n, this.penumbra = i, this.decay = o, this.map = null, this.shadow = new rd
        }
        get power() {
            return this.intensity * Math.PI
        }
        set power(t) {
            this.intensity = t / Math.PI
        }
        dispose() {
            super.dispose(), this.shadow.dispose()
        }
        copy(t, e) {
            return super.copy(t, e), this.distance = t.distance, this.angle = t.angle, this.penumbra = t.penumbra, this.decay = t.decay, this.target = t.target.clone(), this.map = t.map, this.shadow = t.shadow.clone(), this
        }
        toJSON(t) {
            const e = super.toJSON(t);
            return e.object.distance = this.distance, e.object.angle = this.angle, e.object.decay = this.decay, e.object.penumbra = this.penumbra, e.object.target = this.target.uuid, this.map && this.map.isTexture && (e.object.map = this.map.toJSON(t).uuid), e.object.shadow = this.shadow.toJSON(), e
        }
    }
    class od extends fo {
        constructor() {
            super(new Pc(90, 1, .5, 500)), this.isPointLightShadow = !0
        }
    }
    class Ec extends vs {
        constructor(t, e, s = 0, n = 2) {
            super(t, e), this.isPointLight = !0, this.type = "PointLight", this.distance = s, this.decay = n, this.shadow = new od
        }
        get power() {
            return this.intensity * 4 * Math.PI
        }
        set power(t) {
            this.intensity = t / (4 * Math.PI)
        }
        dispose() {
            super.dispose(), this.shadow.dispose()
        }
        copy(t, e) {
            return super.copy(t, e), this.distance = t.distance, this.decay = t.decay, this.shadow = t.shadow.clone(), this
        }
        toJSON(t) {
            const e = super.toJSON(t);
            return e.object.distance = this.distance, e.object.decay = this.decay, e.object.shadow = this.shadow.toJSON(), e
        }
    }
    class Rc extends Cc {
        constructor(t = -1, e = 1, s = 1, n = -1, i = .1, o = 2e3) {
            super(), this.isOrthographicCamera = !0, this.type = "OrthographicCamera", this.zoom = 1, this.view = null, this.left = t, this.right = e, this.top = s, this.bottom = n, this.near = i, this.far = o, this.updateProjectionMatrix()
        }
        copy(t, e) {
            return super.copy(t, e), this.left = t.left, this.right = t.right, this.top = t.top, this.bottom = t.bottom, this.near = t.near, this.far = t.far, this.zoom = t.zoom, this.view = t.view === null ? null : Object.assign({}, t.view), this
        }
        setViewOffset(t, e, s, n, i, o) {
            this.view === null && (this.view = {
                enabled: !0,
                fullWidth: 1,
                fullHeight: 1,
                offsetX: 0,
                offsetY: 0,
                width: 1,
                height: 1
            }), this.view.enabled = !0, this.view.fullWidth = t, this.view.fullHeight = e, this.view.offsetX = s, this.view.offsetY = n, this.view.width = i, this.view.height = o, this.updateProjectionMatrix()
        }
        clearViewOffset() {
            this.view !== null && (this.view.enabled = !1), this.updateProjectionMatrix()
        }
        updateProjectionMatrix() {
            const t = (this.right - this.left) / (2 * this.zoom),
                e = (this.top - this.bottom) / (2 * this.zoom),
                s = (this.right + this.left) / 2,
                n = (this.top + this.bottom) / 2;
            let i = s - t,
                o = s + t,
                a = n + e,
                c = n - e;
            if (this.view !== null && this.view.enabled) {
                const h = (this.right - this.left) / this.view.fullWidth / this.zoom,
                    l = (this.top - this.bottom) / this.view.fullHeight / this.zoom;
                i += h * this.view.offsetX, o = i + h * this.view.width, a -= l * this.view.offsetY, c = a - l * this.view.height
            }
            this.projectionMatrix.makeOrthographic(i, o, a, c, this.near, this.far, this.coordinateSystem, this.reversedDepth), this.projectionMatrixInverse.copy(this.projectionMatrix).invert()
        }
        toJSON(t) {
            const e = super.toJSON(t);
            return e.object.zoom = this.zoom, e.object.left = this.left, e.object.right = this.right, e.object.top = this.top, e.object.bottom = this.bottom, e.object.near = this.near, e.object.far = this.far, this.view !== null && (e.object.view = Object.assign({}, this.view)), e
        }
    }
    class ad extends fo {
        constructor() {
            super(new Rc(-5, 5, 5, -5, .5, 500)), this.isDirectionalLightShadow = !0
        }
    }
    class Ic extends vs {
        constructor(t, e) {
            super(t, e), this.isDirectionalLight = !0, this.type = "DirectionalLight", this.position.copy(Lt.DEFAULT_UP), this.updateMatrix(), this.target = new Lt, this.shadow = new ad
        }
        dispose() {
            super.dispose(), this.shadow.dispose()
        }
        copy(t) {
            return super.copy(t), this.target = t.target.clone(), this.shadow = t.shadow.clone(), this
        }
        toJSON(t) {
            const e = super.toJSON(t);
            return e.object.shadow = this.shadow.toJSON(), e.object.target = this.target.uuid, e
        }
    }
    class Bc extends vs {
        constructor(t, e) {
            super(t, e), this.isAmbientLight = !0, this.type = "AmbientLight"
        }
    }
    class Lc extends vs {
        constructor(t, e, s = 10, n = 10) {
            super(t, e), this.isRectAreaLight = !0, this.type = "RectAreaLight", this.width = s, this.height = n
        }
        get power() {
            return this.intensity * this.width * this.height * Math.PI
        }
        set power(t) {
            this.intensity = t / (this.width * this.height * Math.PI)
        }
        copy(t) {
            return super.copy(t), this.width = t.width, this.height = t.height, this
        }
        toJSON(t) {
            const e = super.toJSON(t);
            return e.object.width = this.width, e.object.height = this.height, e
        }
    }
    class cd {
        constructor() {
            this.isSphericalHarmonics3 = !0, this.coefficients = [];
            for (let t = 0; t < 9; t++) this.coefficients.push(new S)
        }
        set(t) {
            for (let e = 0; e < 9; e++) this.coefficients[e].copy(t[e]);
            return this
        }
        zero() {
            for (let t = 0; t < 9; t++) this.coefficients[t].set(0, 0, 0);
            return this
        }
        getAt(t, e) {
            const s = t.x,
                n = t.y,
                i = t.z,
                o = this.coefficients;
            return e.copy(o[0]).multiplyScalar(.282095), e.addScaledVector(o[1], .488603 * n), e.addScaledVector(o[2], .488603 * i), e.addScaledVector(o[3], .488603 * s), e.addScaledVector(o[4], 1.092548 * (s * n)), e.addScaledVector(o[5], 1.092548 * (n * i)), e.addScaledVector(o[6], .315392 * (3 * i * i - 1)), e.addScaledVector(o[7], 1.092548 * (s * i)), e.addScaledVector(o[8], .546274 * (s * s - n * n)), e
        }
        getIrradianceAt(t, e) {
            const s = t.x,
                n = t.y,
                i = t.z,
                o = this.coefficients;
            return e.copy(o[0]).multiplyScalar(.886227), e.addScaledVector(o[1], 2 * .511664 * n), e.addScaledVector(o[2], 2 * .511664 * i), e.addScaledVector(o[3], 2 * .511664 * s), e.addScaledVector(o[4], 2 * .429043 * s * n), e.addScaledVector(o[5], 2 * .429043 * n * i), e.addScaledVector(o[6], .743125 * i * i - .247708), e.addScaledVector(o[7], 2 * .429043 * s * i), e.addScaledVector(o[8], .429043 * (s * s - n * n)), e
        }
        add(t) {
            for (let e = 0; e < 9; e++) this.coefficients[e].add(t.coefficients[e]);
            return this
        }
        addScaledSH(t, e) {
            for (let s = 0; s < 9; s++) this.coefficients[s].addScaledVector(t.coefficients[s], e);
            return this
        }
        scale(t) {
            for (let e = 0; e < 9; e++) this.coefficients[e].multiplyScalar(t);
            return this
        }
        lerp(t, e) {
            for (let s = 0; s < 9; s++) this.coefficients[s].lerp(t.coefficients[s], e);
            return this
        }
        equals(t) {
            for (let e = 0; e < 9; e++)
                if (!this.coefficients[e].equals(t.coefficients[e])) return !1;
            return !0
        }
        copy(t) {
            return this.set(t.coefficients)
        }
        clone() {
            return new this.constructor().copy(this)
        }
        fromArray(t, e = 0) {
            const s = this.coefficients;
            for (let n = 0; n < 9; n++) s[n].fromArray(t, e + n * 3);
            return this
        }
        toArray(t = [], e = 0) {
            const s = this.coefficients;
            for (let n = 0; n < 9; n++) s[n].toArray(t, e + n * 3);
            return t
        }
        static getBasisAt(t, e) {
            const s = t.x,
                n = t.y,
                i = t.z;
            e[0] = .282095, e[1] = .488603 * n, e[2] = .488603 * i, e[3] = .488603 * s, e[4] = 1.092548 * s * n, e[5] = 1.092548 * n * i, e[6] = .315392 * (3 * i * i - 1), e[7] = 1.092548 * s * i, e[8] = .546274 * (s * s - n * n)
        }
    }
    class Vc extends vs {
        constructor(t = new cd, e = 1) {
            super(void 0, e), this.isLightProbe = !0, this.type = "LightProbe", this.sh = t
        }
        copy(t) {
            return super.copy(t), this.sh.copy(t.sh), this
        }
        toJSON(t) {
            const e = super.toJSON(t);
            return e.object.sh = this.sh.toArray(), e
        }
    }
    const Qa = class Qa {
        constructor(t, e, s, n) {
            this.elements = [1, 0, 0, 1], t !== void 0 && this.set(t, e, s, n)
        }
        identity() {
            return this.set(1, 0, 0, 1), this
        }
        fromArray(t, e = 0) {
            for (let s = 0; s < 4; s++) this.elements[s] = t[s + e];
            return this
        }
        set(t, e, s, n) {
            const i = this.elements;
            return i[0] = t, i[2] = e, i[1] = s, i[3] = n, this
        }
    };
    Qa.prototype.isMatrix2 = !0;
    let mo = Qa;
    const Oc = new S,
        Hi = new S,
        nn = new S,
        rn = new S,
        go = new S,
        ld = new S,
        hd = new S;
    class Xe {
        constructor(t = new S, e = new S) {
            this.start = t, this.end = e
        }
        set(t, e) {
            return this.start.copy(t), this.end.copy(e), this
        }
        copy(t) {
            return this.start.copy(t.start), this.end.copy(t.end), this
        }
        getCenter(t) {
            return t.addVectors(this.start, this.end).multiplyScalar(.5)
        }
        delta(t) {
            return t.subVectors(this.end, this.start)
        }
        distanceSq() {
            return this.start.distanceToSquared(this.end)
        }
        distance() {
            return this.start.distanceTo(this.end)
        }
        at(t, e) {
            return this.delta(e).multiplyScalar(t).add(this.start)
        }
        closestPointToPointParameter(t, e) {
            Oc.subVectors(t, this.start), Hi.subVectors(this.end, this.start);
            const s = Hi.dot(Hi);
            if (s === 0) return 0;
            let i = Hi.dot(Oc) / s;
            return e && (i = K(i, 0, 1)), i
        }
        closestPointToPoint(t, e, s) {
            const n = this.closestPointToPointParameter(t, e);
            return this.delta(s).multiplyScalar(n).add(this.start)
        }
        distanceSqToLine3(t, e = ld, s = hd) {
            const n = 10000000000000001e-32;
            let i, o;
            const a = this.start,
                c = t.start,
                h = this.end,
                l = t.end;
            nn.subVectors(h, a), rn.subVectors(l, c), go.subVectors(a, c);
            const d = nn.dot(nn),
                u = rn.dot(rn),
                p = rn.dot(go);
            if (d <= n && u <= n) return e.copy(a), s.copy(c), e.distanceToSquared(s);
            if (d <= n) i = 0, o = p / u, o = K(o, 0, 1);
            else {
                const f = nn.dot(go);
                if (u <= n) o = 0, i = K(-f / d, 0, 1);
                else {
                    const m = nn.dot(rn),
                        y = d * u - m * m;
                    y !== 0 ? i = K((m * p - f * u) / y, 0, 1) : i = 0, o = (m * i + p) / u, o < 0 ? (o = 0, i = K(-f / d, 0, 1)) : o > 1 && (o = 1, i = K((m - f) / d, 0, 1))
                }
            }
            return e.copy(a).addScaledVector(nn, i), s.copy(c).addScaledVector(rn, o), e.distanceToSquared(s)
        }
        applyMatrix4(t) {
            return this.start.applyMatrix4(t), this.end.applyMatrix4(t), this
        }
        equals(t) {
            return t.start.equals(this.start) && t.end.equals(this.end)
        }
        clone() {
            return new this.constructor().copy(this)
        }
    }
    typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register", {
        detail: {
            revision: ze
        }
    })), typeof window < "u" && (window.__THREE__ ? tt("WARNING: Multiple instances of Three.js being imported.") : window.__THREE__ = ze);
    /**
     * @license
     * Copyright 2010-2026 Three.js Authors
     * SPDX-License-Identifier: MIT
     */
    const on = {
            VERTEX: "vertex"
        },
        nt = {
            NONE: "none",
            FRAME: "frame",
            RENDER: "render",
            OBJECT: "object"
        },
        Vn = {
            READ_ONLY: "readOnly",
            WRITE_ONLY: "writeOnly",
            READ_WRITE: "readWrite"
        };
    [...["fragment", "vertex"]];
    const On = ["x", "y", "z", "w"],
        ud = [/^StackTrace\.js$/, /^TSLCore\.js$/, /^.*Node\.js$/, /^three\.webgpu.*\.js$/];

    function dd(r) {
        const t = /(?:at\s+(.+?)\s+\()?(?:(.+?)@)?([^@\s()]+):(\d+):(\d+)/;
        return r.split(`
`).map(e => {
            const s = e.match(t);
            if (!s) return null;
            const n = s[1] || s[2] || "",
                i = s[3].split("?")[0],
                o = parseInt(s[4], 10),
                a = parseInt(s[5], 10),
                c = i.split("/").pop();
            return {
                fn: n,
                file: c,
                line: o,
                column: a
            }
        }).filter(e => e && !ud.some(s => s.test(e.file)))
    }
    class Te {
        constructor(t = null) {
            this.isStackTrace = !0, this.stack = dd(t || new Error().stack)
        }
        getLocation() {
            if (this.stack.length === 0) return "[Unknown location]";
            const t = this.stack[0],
                e = t.fn;
            return `${e?`"${e}()" at `:""}"${t.file}:${t.line}"`
        }
        getError(t) {
            if (this.stack.length === 0) return t;
            const e = this.stack.map(s => {
                const n = `${s.file}:${s.line}:${s.column}`;
                return s.fn ? `    at ${s.fn} (${n})` : `    at ${n}`
            }).join(`
`);
            return `${t}
${e}`
        }
    }

    function yo(r, t = 0) {
        let e = 3735928559 ^ t,
            s = 1103547991 ^ t;
        if (Array.isArray(r))
            for (let n = 0, i; n < r.length; n++) i = r[n], e = Math.imul(e ^ i, 2654435761), s = Math.imul(s ^ i, 1597334677);
        else
            for (let n = 0, i; n < r.length; n++) i = r.charCodeAt(n), e = Math.imul(e ^ i, 2654435761), s = Math.imul(s ^ i, 1597334677);
        return e = Math.imul(e ^ e >>> 16, 2246822507), e ^= Math.imul(s ^ s >>> 13, 3266489909), s = Math.imul(s ^ s >>> 16, 2246822507), s ^= Math.imul(e ^ e >>> 13, 3266489909), 4294967296 * (2097151 & s) + (e >>> 0)
    }
    const xo = r => yo(r),
        Dc = r => yo(r),
        wo = (...r) => yo(r),
        pd = new Map([
            [1, "float"],
            [2, "vec2"],
            [3, "vec3"],
            [4, "vec4"],
            [9, "mat3"],
            [16, "mat4"]
        ]);

    function kc(r) {
        return pd.get(r)
    }

    function fd(r) {
        if (/float|int|uint|bool/.test(r)) return 1;
        if (/vec2/.test(r)) return 2;
        if (/vec3/.test(r)) return 3;
        if (/vec4/.test(r) || /mat2/.test(r)) return 4;
        if (/mat3/.test(r)) return 9;
        if (/mat4/.test(r)) return 16;
        it(`TSL: Unsupported type: ${r}`, new Te)
    }

    function qi(r) {
        if (r == null) return null;
        const t = typeof r;
        return r.isNode === !0 ? "node" : t === "number" ? "float" : t === "boolean" ? "bool" : t === "string" ? "string" : t === "function" ? "shader" : r.isVector2 === !0 ? "vec2" : r.isVector3 === !0 ? "vec3" : r.isVector4 === !0 ? "vec4" : r.isMatrix2 === !0 ? "mat2" : r.isMatrix3 === !0 ? "mat3" : r.isMatrix4 === !0 ? "mat4" : r.isColor === !0 ? "color" : r instanceof ArrayBuffer ? "ArrayBuffer" : null
    }

    function md(r) {
        if (r.isDepthTexture === !0) return "float";
        const t = r.format;
        let e;
        t === 1028 || t === 1029 || t === 1026 || t === 1027 || t === 1021 ? e = 1 : t === 1030 || t === 1031 ? e = 2 : t === 1022 || t === 1032 ? e = 3 : e = 4;
        let s;
        if (r.type === 1014 ? s = "uint" : r.type === 1013 ? s = "int" : s = "float", e === 1) return s;
        let n = kc(e);
        return s !== "float" && (n = s[0] + n), n
    }

    function Mo(r, ...t) {
        const e = r ? r.slice(-4) : void 0;
        return t.length === 1 && (e === "vec2" ? t = [t[0], t[0]] : e === "vec3" ? t = [t[0], t[0], t[0]] : e === "vec4" && (t = [t[0], t[0], t[0], t[0]])), r === "color" ? new ae(...t) : e === "vec2" ? new j(...t) : e === "vec3" ? new S(...t) : e === "vec4" ? new oe(...t) : e === "mat2" ? new mo(...t) : e === "mat3" ? new $t(...t) : e === "mat4" ? new ot(...t) : r === "bool" ? t[0] || !1 : r === "float" || r === "int" || r === "uint" ? t[0] || 0 : r === "string" ? t[0] || "" : r === "ArrayBuffer" ? xd(t[0]) : null
    }

    function gd(r) {
        let t = "";
        const e = new Uint8Array(r);
        for (let s = 0; s < e.length; s++) t += String.fromCharCode(e[s]);
        return btoa(t)
    }

    function yd(r, t) {
        const e = {
            ...r,
            ...t
        };
        return r.overrideNodes !== void 0 && t.overrideNodes !== void 0 && r.overrideNodes !== t.overrideNodes && (e.overrideNodes = new Map([...r.overrideNodes, ...t.overrideNodes])), e
    }

    function xd(r) {
        return Uint8Array.from(atob(r), t => t.charCodeAt(0)).buffer
    }

    function Uc(r) {
        return r[0] !== void 0 && r[0] !== null && (r[0].isNode || Object.getPrototypeOf(r[0]) !== Object.prototype)
    }
    const wd = {
        analyze: "setup",
        generate: "analyze"
    };
    let Md = 0;
    class k extends rs {
        static get type() {
            return "Node"
        }
        constructor(t = null) {
            super(), this.nodeType = t, this.updateType = nt.NONE, this.updateBeforeType = nt.NONE, this.updateAfterType = nt.NONE, this.version = 0, this.name = "", this.global = !1, this.parents = !1, this.assignable = !1, this.isNode = !0, this._inspectorNode = null, this._cacheKey = null, this._uuid = null, this._cacheKeyVersion = 0, this.id = Md++, this.stackTrace = null, k.captureStackTrace === !0 && (this.stackTrace = new Te)
        }
        isCacheable() {
            return !0
        }
        toAssignable() {
            return this.assignable = !0, this.toStack()
        }
        isAssignable(t) {
            return t.getDataFromNode(this).forceDeclaration === !0 ? !1 : this.assignable
        }
        isAssign(t) {
            return t.getDataFromNode(this).assign
        }
        _updateAssignable(t, e, s = this) {
            const n = t.context.nodeLoop;
            if (e.stack === void 0 && t.buildStage === "setup") e.stack = t.declareBeforeBlock(this);
            else if (this.assignable === !0 && n && t.buildStage === "analyze" && s.isCacheable(t) === !1 && t.isDeterministic(s) === !1) {
                const i = t.activeStacks.indexOf(e.stack),
                    o = t.activeStacks.indexOf(t.getDataFromNode(n).stack);
                i !== -1 && o >= i && (e.forceDeclaration = !0)
            }
        }
        _declaresAssignable() {
            return !0
        }
        _declareVariable(t, e, s, n, i) {
            const o = t.getVarFromNode(this, null, s, void 0, n, !0, i),
                a = t.getPropertyName(o),
                c = n ? t.generateLetStatement(o.type, a, o.count) : t.generateVarStatement(o.type, a, o.count);
            return t.addLineFlowCode(`${c} = ${e}`, this), a
        }
        _isVariable(t, e) {
            return (e.assign === !0 || e.forceDeclaration === !0) && this.getNodeType(t) !== "void"
        }
        _buildVariable(t, e, s) {
            const n = this.getNodeType(t),
                i = t.getVectorType(n);
            if (e.propertyName === void 0) {
                const o = this.generate.length < 2 ? t.format(this.generate(t) || "", n, i) : this.generate(t, i) || "";
                e.propertyName = this._declareVariable(t, o, i, !1, "variable")
            }
            return t.format(e.propertyName, i, s)
        }
        _isFunctionScope() {
            return !1
        }
        _checkFlowBlock(t, e) {
            if (e.flowBlock !== void 0) {
                const {
                    guard: s,
                    parent: n
                } = e.flowBlock, i = s !== void 0 && this._isFunctionScope();
                let o = t.flowBlock;
                for (; o !== null && o !== e.flowBlock && !(i && o.guard === s && o.parent === n);) o = o.parent;
                o === null && (e.flowBlock = void 0, e.propertyName = void 0, e.snippet = void 0, e.generated = void 0)
            }
        }
        _setFlowBlock(t, e, s, n) {
            const i = this.isGlobal(t) === !1 || t.flow.code.length !== n;
            s === !1 && (e.propertyName !== void 0 || e.snippet !== void 0) && i && t.flowBlock !== null && (e.flowBlock = t.flowBlock)
        }
        set needsUpdate(t) {
            t === !0 && this.version++
        }
        get uuid() {
            return this._uuid === null && (this._uuid = os()), this._uuid
        }
        get type() {
            return this.constructor.type
        }
        onUpdate(t, e) {
            return this.updateType = e, this.update = t.bind(this), this
        }
        onFrameUpdate(t) {
            return this.onUpdate(t, nt.FRAME)
        }
        onRenderUpdate(t) {
            return this.onUpdate(t, nt.RENDER)
        }
        onObjectUpdate(t) {
            return this.onUpdate(t, nt.OBJECT)
        }
        onReference(t) {
            return this.updateReference = t.bind(this), this
        }
        updateReference() {
            return this
        }
        isGlobal() {
            return this.global
        }
        getChildren() {
            const t = this._getChildren(),
                e = [];
            for (let s = 0; s < t.length; s++) e.push(t[s].childNode);
            return e
        }
        dispose() {
            this.dispatchEvent({
                type: "dispose"
            })
        }
        traverse(t) {
            t(this);
            for (const e of this.getChildren()) e.traverse(t)
        }
        _getChildren(t = new Set) {
            const e = [];
            t.add(this);
            const s = Object.getOwnPropertyNames(this);
            for (let n = 0; n < s.length; n++) {
                const i = s[n];
                if (i.charCodeAt(0) === 95) continue;
                const o = this[i];
                if (!(o === null || typeof o != "object" && typeof o != "function" || t.has(o))) {
                    if (Array.isArray(o) === !0)
                        for (let a = 0; a < o.length; a++) {
                            const c = o[a];
                            c && c.isNode === !0 && e.push({
                                property: i,
                                index: a,
                                childNode: c
                            })
                        } else if (o && o.isNode === !0) e.push({
                            property: i,
                            childNode: o
                        });
                        else if (o && Object.getPrototypeOf(o) === Object.prototype)
                        for (const a in o) {
                            if (a.startsWith("_") === !0) continue;
                            const c = o[a];
                            c && c.isNode === !0 && e.push({
                                property: i,
                                index: a,
                                childNode: c
                            })
                        }
                }
            }
            return e
        }
        getCacheKey(t = !1, e = null) {
            if (t = t || this.version !== this._cacheKeyVersion, t === !0 || this._cacheKey === null) {
                e === null && (e = new Set);
                const s = [];
                for (const {
                        property: n,
                        childNode: i
                    }
                    of this._getChildren(e)) s.push(xo(n.slice(0, -4)), i.getCacheKey(t, e));
                this._cacheKey = wo(Dc(s), this.customCacheKey()), this._cacheKeyVersion = this.version
            }
            return this._cacheKey
        }
        customCacheKey() {
            return this.id
        }
        getScope() {
            return this
        }
        getHash() {
            return String(this.id)
        }
        getUpdateType() {
            return this.updateType
        }
        getUpdateBeforeType() {
            return this.updateBeforeType
        }
        getUpdateAfterType() {
            return this.updateAfterType
        }
        getElementType(t) {
            const e = this.getNodeType(t);
            return t.getElementType(e)
        }
        getMemberType() {
            return "void"
        }
        getNodeType(t, e = null) {
            const s = t.getDataFromNode(this);
            let n;
            return e !== null ? (s.typeFromOutput = s.typeFromOutput || {}, n = s.typeFromOutput[e], n === void 0 && (n = this.generateNodeType(t, e), s.typeFromOutput[e] = n)) : (n = s.type, n === void 0 && (n = this.generateNodeType(t), s.type = n)), n
        }
        generateNodeType(t, e = null) {
            const s = t.getNodeProperties(this);
            return s.outputNode ? s.outputNode.getNodeType(t, e) : this.nodeType
        }
        getShared(t) {
            const e = this.getHash(t),
                s = t.getNodeFromHash(e);
            let n = null;
            if (s && s !== this) n = s;
            else if (t.context.overrideNodes) {
                const i = t.context.overrideNodes.get(this);
                if (i) {
                    const o = t.getDataFromNode(this),
                        a = o.overrides || (o.overrides = new Map);
                    a.has(i) === !1 ? (a.set(i, null), n = i(t).overrideNode(this, null), a.set(i, n)) : n = a.get(i)
                }
            }
            return n || this
        }
        getArrayCount() {
            return null
        }
        setup(t) {
            const e = t.getNodeProperties(this);
            let s = 0;
            for (const n of this.getChildren()) e["node" + s++] = n;
            return e.outputNode || null
        }
        analyze(t, e = null) {
            const s = t.increaseUsage(this);
            if (this.parents === !0) {
                const n = t.getDataFromNode(this, "any");
                n.stages = n.stages || {}, n.stages[t.shaderStage] = n.stages[t.shaderStage] || [], n.stages[t.shaderStage].push(e)
            }
            if (s === 1) {
                const n = t.getNodeProperties(this);
                for (const i of Object.values(n)) i && i.isNode === !0 && i.build(t, this)
            }
        }
        generate(t, e) {
            const {
                outputNode: s
            } = t.getNodeProperties(this);
            if (s && s.isNode === !0) return s.build(t, e)
        }
        updateBefore() {
            tt("Abstract function.")
        }
        updateAfter() {
            tt("Abstract function.")
        }
        update() {
            tt("Abstract function.")
        }
        _setupInspector(t) {
            this._inspectorNode !== null && t.buildStage === "setup" && t.addNode(this._inspectorNode)
        }
        build(t, e = null) {
            this._setupInspector(t);
            const s = this.getShared(t);
            if (this !== s) return s.build(t, e);
            const n = t.getDataFromNode(this);
            this.assignable === !0 && this._declaresAssignable() && this._updateAssignable(t, n), n.buildStages = n.buildStages || {
                setup: !1,
                analyze: !1,
                generate: !1
            }, n.buildStages[t.buildStage] = !0;
            const i = wd[t.buildStage];
            if (i && n.buildStages[i] !== !0) {
                const c = t.getBuildStage();
                t.setBuildStage(i), this.build(t), t.setBuildStage(c)
            }
            t.addChain(this);
            let o = null;
            const a = t.getBuildStage();
            if (a === "setup") {
                t.addNode(this), this.updateReference(t);
                const c = t.getNodeProperties(this);
                if (c.initialized !== !0) {
                    c.initialized = !0, c.outputNode = this.setup(t) || c.outputNode || null;
                    for (const h of Object.values(c))
                        if (h && h.isNode === !0) {
                            if (h.parents === !0) {
                                const l = t.getNodeProperties(h);
                                l.parents = l.parents || [], l.parents.push(this)
                            }
                            h.build(t)
                        } t.addSequentialNode(this)
                }
                o = c.outputNode
            } else if (a === "analyze") this.analyze(t, e);
            else if (a === "generate") {
                this._checkFlowBlock(t, n);
                const c = n.propertyName !== void 0 || n.snippet !== void 0,
                    h = t.flow.code.length,
                    l = this.isCacheable(t) && t.isReference(e) === !1,
                    d = l ? t.getVectorType(this.getNodeType(t, e)) : null,
                    u = l && d !== "void" && e !== "void" && n.usageCount > 1,
                    p = u ? d : e;
                if (this.assignable === !0 && this._declaresAssignable() && this._isVariable(t, n)) o = this._buildVariable(t, n, e);
                else if (l && n.propertyName !== void 0) o = t.format(n.propertyName, d, e);
                else {
                    if (this.generate.length < 2) {
                        const m = this.getNodeType(t);
                        o = n.snippet, o === void 0 && (n.generated === void 0 ? (n.generated = !0, o = this.generate(t) || "", n.snippet = o) : (tt("Node: Recursion detected.", this), o = "/* Recursion detected. */")), o = t.format(o, m, p)
                    } else o = this.generate(t, p) || "";
                    if (o === "" && p !== null && p !== "void" && p !== "OutputType" && (it(`TSL: Invalid generated code, expected a "${p}".`), o = t.generateConst(p)), u) {
                        const m = this._declareVariable(t, o, d, n.assign !== !0, "cacheVariable");
                        n.snippet = o, n.propertyName = m, o = t.format(m, d, e)
                    }
                }
                this._setFlowBlock(t, n, c, h)
            }
            return t.removeChain(this), o
        }
        getSerializeChildren() {
            return this._getChildren()
        }
        serialize(t) {
            const e = this.getSerializeChildren(),
                s = {};
            for (const {
                    property: n,
                    index: i,
                    childNode: o
                }
                of e) i !== void 0 ? (s[n] === void 0 && (s[n] = Number.isInteger(i) ? [] : {}), s[n][i] = o.toJSON(t.meta).uuid) : s[n] = o.toJSON(t.meta).uuid;
            Object.keys(s).length > 0 && (t.inputNodes = s)
        }
        deserialize(t) {
            if (t.inputNodes !== void 0) {
                const e = t.meta.nodes;
                for (const s in t.inputNodes)
                    if (Array.isArray(t.inputNodes[s])) {
                        const n = [];
                        for (const i of t.inputNodes[s]) n.push(e[i]);
                        this[s] = n
                    } else if (typeof t.inputNodes[s] == "object") {
                    const n = {};
                    for (const i in t.inputNodes[s]) {
                        const o = t.inputNodes[s][i];
                        n[i] = e[o]
                    }
                    this[s] = n
                } else {
                    const n = t.inputNodes[s];
                    this[s] = e[n]
                }
            }
        }
        toJSON(t) {
            const {
                uuid: e,
                type: s
            } = this, n = t === void 0 || typeof t == "string";
            n && (t = {
                textures: {},
                images: {},
                nodes: {}
            });
            let i = t.nodes[e];
            i === void 0 && (i = {
                uuid: e,
                type: s,
                meta: t,
                metadata: {
                    version: 4.7,
                    type: "Node",
                    generator: "Node.toJSON"
                }
            }, n !== !0 && (t.nodes[i.uuid] = i), this.serialize(i), delete i.meta);

            function o(a) {
                const c = [];
                for (const h in a) {
                    const l = a[h];
                    delete l.metadata, c.push(l)
                }
                return c
            }
            if (n) {
                const a = o(t.textures),
                    c = o(t.images),
                    h = o(t.nodes);
                a.length > 0 && (i.textures = a), c.length > 0 && (i.images = c), h.length > 0 && (i.nodes = h)
            }
            return i
        }
    }
    k.captureStackTrace = !1;
    class Dn extends k {
        static get type() {
            return "ArrayElementNode"
        }
        constructor(t, e) {
            super(), this.node = t, this.indexNode = e, this.isArrayElementNode = !0
        }
        isCacheable() {
            return !1
        }
        getScope() {
            return this.node.getScope()
        }
        generateNodeType(t) {
            return this.node.getElementType(t)
        }
        getMemberType(t, e) {
            return this.node.getMemberType(t, e)
        }
        generate(t) {
            const e = this.indexNode.getNodeType(t),
                s = this.node.build(t),
                n = this.indexNode.build(t, !t.isVector(e) && t.isInteger(e) ? e : "uint");
            return `${s}[ ${n} ]`
        }
    }
    class To extends k {
        static get type() {
            return "ConvertNode"
        }
        constructor(t, e) {
            super(), this.node = t, this.convertTo = e
        }
        generateNodeType(t) {
            const e = this.node.getNodeType(t);
            let s = null;
            for (const n of this.convertTo.split("|"))(s === null || t.getTypeLength(e) === t.getTypeLength(n)) && (s = n);
            return s
        }
        serialize(t) {
            super.serialize(t), t.convertTo = this.convertTo
        }
        deserialize(t) {
            super.deserialize(t), this.convertTo = t.convertTo
        }
        generate(t, e) {
            const s = this.node,
                n = this.getNodeType(t),
                i = s.build(t, n);
            return t.format(i, n, e)
        }
    }
    class Td extends k {
        static get type() {
            return "JoinNode"
        }
        constructor(t = [], e = null) {
            super(e), this.nodes = t
        }
        generateNodeType(t) {
            return this.nodeType !== null ? t.getVectorType(this.nodeType) : t.getTypeFromLength(this.nodes.reduce((e, s) => e + t.getTypeLength(s.getNodeType(t)), 0))
        }
        generate(t, e) {
            const s = this.getNodeType(t),
                n = t.getTypeLength(s),
                i = this.nodes,
                o = t.getComponentType(s),
                a = [];
            let c = 0;
            for (const l of i) {
                if (c >= n) {
                    it(`TSL: Length of parameters exceeds maximum length of function '${s}()' type.`, this.stackTrace);
                    break
                }
                let d = l.getNodeType(t),
                    u = t.getTypeLength(d),
                    p;
                if (c + u > n && (it(`TSL: Length of '${s}()' data exceeds maximum length of output type.`, this.stackTrace), u = n - c, d = t.getTypeFromLength(u)), c += u, p = l.build(t, d), t.getComponentType(d) !== o) {
                    const m = t.getTypeFromLength(u, o);
                    p = t.format(p, d, m)
                }
                a.push(p)
            }
            const h = `${t.getType(s)}( ${a.join(", ")} )`;
            return t.format(h, s, e)
        }
    }
    const Sd = On.join("");
    class Nd extends k {
        static get type() {
            return "SplitNode"
        }
        constructor(t, e = "x") {
            super(), this.node = t, this.components = e, this.isSplitNode = !0
        }
        isCacheable() {
            return !1
        }
        getVectorLength() {
            let t = this.components.length;
            for (const e of this.components) t = Math.max(On.indexOf(e) + 1, t);
            return t
        }
        getComponentType(t) {
            return t.getComponentType(this.node.getNodeType(t))
        }
        generateNodeType(t) {
            return t.getTypeFromLength(this.components.length, this.getComponentType(t))
        }
        getScope() {
            return this.node.getScope()
        }
        generate(t, e) {
            const s = this.node,
                n = t.getTypeLength(s.getNodeType(t));
            let i = null;
            if (n > 1) {
                let o = null;
                this.getVectorLength() >= n && (o = t.getTypeFromLength(this.getVectorLength(), this.getComponentType(t)));
                const c = s.build(t, o);
                this.components.length === n && this.components === Sd.slice(0, this.components.length) ? i = t.format(c, o, e) : i = t.format(`${c}.${this.components}`, this.getNodeType(t), e)
            } else i = s.build(t, e);
            return i
        }
        serialize(t) {
            super.serialize(t), t.components = this.components
        }
        deserialize(t) {
            super.deserialize(t), this.components = t.components
        }
    }
    class Ad extends k {
        static get type() {
            return "SetNode"
        }
        constructor(t, e, s) {
            super(), this.sourceNode = t, this.components = e, this.targetNode = s
        }
        generateNodeType(t) {
            return this.sourceNode.getNodeType(t)
        }
        generate(t) {
            const {
                sourceNode: e,
                components: s,
                targetNode: n
            } = this, i = this.getNodeType(t), o = t.getComponentType(n.getNodeType(t)), a = t.getTypeFromLength(s.length, o), c = n.build(t, a), h = e.build(t, i), l = t.getTypeLength(i), d = [];
            for (let u = 0; u < l; u++) {
                const p = On[u];
                p === s[0] ? (d.push(c), u += s.length - 1) : d.push(h + "." + p)
            }
            return `${t.getType(i)}( ${d.join(", ")} )`
        }
    }
    class vd extends k {
        static get type() {
            return "FlipNode"
        }
        constructor(t, e) {
            super(), this.sourceNode = t, this.components = e
        }
        generateNodeType(t) {
            return this.sourceNode.getNodeType(t)
        }
        generate(t) {
            const {
                components: e,
                sourceNode: s
            } = this, n = this.getNodeType(t), i = s.build(t), o = t.getVarFromNode(this), a = t.getPropertyName(o);
            t.addLineFlowCode(a + " = " + i, this);
            const c = t.getTypeLength(n),
                h = [];
            let l = 0;
            for (let d = 0; d < c; d++) {
                const u = On[d];
                u === e[l] ? (h.push("1.0 - " + (a + "." + u)), l++) : h.push(a + "." + u)
            }
            return `${t.getType(n)}( ${h.join(", ")} )`
        }
    }
    class So extends k {
        static get type() {
            return "InputNode"
        }
        constructor(t, e = null) {
            super(e), this.isInputNode = !0, this.value = t, this.precision = null
        }
        isCacheable() {
            return !1
        }
        generateNodeType() {
            return this.nodeType === null ? qi(this.value) : this.nodeType
        }
        getInputType(t) {
            return this.getNodeType(t)
        }
        setPrecision(t) {
            return this.precision = t, this
        }
        serialize(t) {
            super.serialize(t), t.value = this.value, this.value && this.value.toArray && (t.value = this.value.toArray()), t.valueType = qi(this.value), t.nodeType = this.nodeType, t.valueType === "ArrayBuffer" && (t.value = gd(t.value)), t.precision = this.precision
        }
        deserialize(t) {
            super.deserialize(t), this.nodeType = t.nodeType, this.value = Array.isArray(t.value) ? Mo(t.valueType, ...t.value) : t.value, this.precision = t.precision || null, this.value && this.value.fromArray && (this.value = this.value.fromArray(t.value))
        }
        generate() {
            tt("Abstract function.")
        }
    }
    const Wc = /float|u?int/;
    class le extends So {
        static get type() {
            return "ConstNode"
        }
        constructor(t, e = null) {
            super(t, e), this.isConstNode = !0, this.isWeak = !1
        }
        generateConst(t) {
            return t.generateConst(this.getNodeType(t), this.value)
        }
        generate(t, e) {
            const s = this.getNodeType(t);
            if (Wc.test(s) && Wc.test(e)) {
                let n = this.value;
                return s === "int" ? n = Math.trunc(n) : s === "uint" && (n = n >= 0 ? Math.trunc(n) : 0), t.generateConst(e, n)
            }
            return t.format(this.generateConst(t), s, e)
        }
        serialize(t) {
            super.serialize(t), t.isWeak = this.isWeak
        }
        deserialize(t) {
            super.deserialize(t), this.isWeak = t.isWeak === !0
        }
    }
    class bd extends k {
        static get type() {
            return "MemberNode"
        }
        constructor(t, e) {
            super(), this.structNode = t, this.property = e, this.isMemberNode = !0
        }
        isCacheable() {
            return !1
        }
        getScope() {
            return this.structNode.getScope()
        }
        hasMember(t) {
            return this.structNode.isMemberNode && this.structNode.hasMember(t) === !1 ? !1 : this.structNode.getMemberType(t, this.property) !== "void"
        }
        generateNodeType(t) {
            return this.hasMember(t) === !1 ? "float" : this.structNode.getMemberType(t, this.property)
        }
        getMemberType(t, e) {
            if (this.hasMember(t) === !1) return "float";
            const s = this.getNodeType(t);
            return t.getStructTypeNode(s).getMemberType(t, e)
        }
        generate(t) {
            if (this.hasMember(t) === !1) {
                tt(`TSL: Member "${this.property}" does not exist in struct.`, this.stackTrace);
                const s = this.getNodeType(t);
                return t.generateConst(s)
            }
            return this.structNode.build(t) + "." + this.property
        }
    }
    let zd = null;
    const Hc = new WeakMap,
        No = new Map;

    function P(r, t) {
        if (No.has(r)) {
            tt(`TSL: Redefinition of method chaining '${r}'.`);
            return
        }
        if (typeof t != "function") throw new Error(`THREE.TSL: Node element ${r} is not a function`);
        No.set(r, t), r !== "assign" && (k.prototype[r] = function(...e) {
            return this.isStackNode ? this.addToStack(t(...e)) : t(this, ...e)
        }, k.prototype[r + "Assign"] = function(...e) {
            return this.isStackNode ? this.assign(e[0], t(...e)) : this.assign(t(this, ...e))
        })
    }
    const Cd = r => r.replace(/r|s/g, "x").replace(/g|t/g, "y").replace(/b|p/g, "z").replace(/a|q/g, "w"),
        qc = r => Cd(r).split("").sort().join("");
    k.prototype.assign = function(...r) {
        if (this.isStackNode !== !0) return it("TSL: No stack defined for assign operation. Make sure the assign is inside a Fn().", new Te), this;
        {
            const t = No.get("assign");
            return this.addToStack(t(...r))
        }
    }, k.prototype.get = function(r) {
        return new bd(this, r)
    };
    const kn = {},
        Gc = new WeakMap;

    function $c(r) {
        let t = Gc.get(r);
        return t === void 0 && (t = {}, Gc.set(r, t)), t
    }

    function Gi(r, t, e) {
        kn[r] = kn[t] = kn[e] = {
            get() {
                const o = $c(this);
                let a = o[r];
                return a === void 0 && (a = new Nd(this, r), o[r] = a), a
            },
            set(o) {
                this[r].assign(Y(o))
            }
        };
        const s = r.toUpperCase(),
            n = t.toUpperCase(),
            i = e.toUpperCase();
        k.prototype["set" + s] = k.prototype["set" + n] = k.prototype["set" + i] = function(o) {
            const a = qc(r);
            return new Ad(this, a, Y(o))
        }, k.prototype["flip" + s] = k.prototype["flip" + n] = k.prototype["flip" + i] = function() {
            const o = qc(r);
            return new vd(this, o)
        }
    }
    const _e = ["x", "y", "z", "w"],
        Fe = ["r", "g", "b", "a"],
        Pe = ["s", "t", "p", "q"];
    for (let r = 0; r < 4; r++) {
        let t = _e[r],
            e = Fe[r],
            s = Pe[r];
        Gi(t, e, s);
        for (let n = 0; n < 4; n++) {
            t = _e[r] + _e[n], e = Fe[r] + Fe[n], s = Pe[r] + Pe[n], Gi(t, e, s);
            for (let i = 0; i < 4; i++) {
                t = _e[r] + _e[n] + _e[i], e = Fe[r] + Fe[n] + Fe[i], s = Pe[r] + Pe[n] + Pe[i], Gi(t, e, s);
                for (let o = 0; o < 4; o++) t = _e[r] + _e[n] + _e[i] + _e[o], e = Fe[r] + Fe[n] + Fe[i] + Fe[o], s = Pe[r] + Pe[n] + Pe[i] + Pe[o], Gi(t, e, s)
            }
        }
    }
    for (let r = 0; r < 32; r++) kn[r] = {
        get() {
            const t = $c(this);
            let e = t[r];
            return e === void 0 && (e = new Dn(this, new le(r, "uint")), t[r] = e), e
        },
        set(t) {
            this[r].assign(Y(t))
        }
    };
    Object.defineProperties(k.prototype, kn);
    const _d = function(r, t = null) {
            const e = qi(r);
            return e === "node" ? r : t === null && (e === "float" || e === "boolean") || e && e !== "shader" && e !== "string" ? Ji(r, t) : e === "shader" ? r.isFn ? r : O(r) : r
        },
        Fd = function(r, t = null) {
            for (const e in r) r[e] = Y(r[e], t);
            return r
        },
        Pd = function(r, t = null) {
            const e = r.length;
            for (let s = 0; s < e; s++) r[s] = Y(r[s], t);
            return r
        },
        Xc = function(r, t = null, e = null, s = null) {
            function n(l) {
                return s !== null && (Object.assign(l, s), s.assignable === !0 && (l = l.toAssignable())), l
            }
            let i, o = t,
                a, c;

            function h(l) {
                let d;
                return o ? d = /[a-z]/i.test(o) ? o + "()" : o : d = r.type, a !== void 0 && l.length < a ? (it(`TSL: "${d}" parameter length is less than minimum required.`, new Te), l.concat(new Array(a - l.length).fill(0))) : c !== void 0 && l.length > c ? (it(`TSL: "${d}" parameter length exceeds limit.`, new Te), l.slice(0, c)) : l
            }
            return t === null ? i = (...l) => n(new r(...an(h(l)))) : e !== null ? (e = Y(e), i = (...l) => n(new r(t, ...an(h(l)), e))) : i = (...l) => n(new r(t, ...an(h(l)))), i.setParameterLength = (...l) => (l.length === 1 ? a = c = l[0] : l.length === 2 && ([a, c] = l), i), i.setName = l => (o = l, i), i
        },
        Ed = function(r, ...t) {
            return new r(...an(t))
        };
    class Rd extends k {
        constructor(t, e) {
            super(), this.shaderNode = t, this.rawInputs = e, this.isShaderCallNodeInternal = !0
        }
        isCacheable(t) {
            return this.getOutputNode(t).nodes.length === 0
        }
        generateNodeType(t) {
            return this.shaderNode.nodeType || this.getOutputNode(t).getNodeType(t)
        }
        getElementType(t) {
            return this.getOutputNode(t).getElementType(t)
        }
        getMemberType(t, e) {
            return this.getOutputNode(t).getMemberType(t, e)
        }
        call(t) {
            const {
                shaderNode: e,
                rawInputs: s
            } = this, n = t.getNodeProperties(e), i = t.getClosestSubBuild(e.subBuilds) || "", o = i || "default";
            if (n[o]) return n[o];
            const a = t.subBuildFn,
                c = t.fnCall;
            t.subBuildFn = i, t.fnCall = this;
            let h = null;
            const l = e.layout ? t._getLayoutInputs(e, s) : null;
            if (l !== null) {
                const d = e.layout.inputs;
                if (Uc(l)) {
                    const f = l;
                    for (let m = 0; m < d.length; m++) {
                        const y = f[m];
                        y && y.isNode && y.build(t)
                    }
                } else {
                    const f = l[0];
                    for (const m of d) {
                        const y = f[m.name];
                        y && y.isNode && y.build(t)
                    }
                }
                const u = t.buildFunctionNode(e);
                t.addInclude(u);
                const p = Id(l);
                h = u.call(p)
            } else {
                let d = Hc.get(t);
                d === void 0 && (d = new Proxy(t, {
                    get: (y, x, g) => {
                        let w;
                        return Symbol.iterator === x ? w = function*() {
                            yield void 0
                        } : w = Reflect.get(y, x, g), w
                    }
                }), Hc.set(t, d));
                const u = s ? Bd(s) : null,
                    p = Array.isArray(s) ? s.length > 0 : s !== null,
                    f = e.jsFunc,
                    m = p || f.length > 1 ? f(u, d) : f(d);
                h = Y(m)
            }
            return t.subBuildFn = a, t.fnCall = c, e.once && (n[o] = h), h
        }
        setupOutput(t) {
            return t.addStack(), t.stack.outputNode = this.call(t), t.removeStack()
        }
        getOutputNode(t) {
            const e = t.getNodeProperties(this),
                s = t.getSubBuildOutput(this);
            return e[s] = e[s] || this.setupOutput(t), e[s].subBuild = t.getClosestSubBuild(this), e[s]
        }
        generate(t, e) {
            return this.getOutputNode(t).build(t, e) || ""
        }
        build(t, e = null) {
            this._setupInspector(t);
            const s = this.getShared(t);
            if (this !== s) return s.build(t, e);
            let n = null;
            const i = t.getBuildStage(),
                o = t.getNodeProperties(this),
                a = this.assignable === !0 ? t.getDataFromNode(this) : null;
            a !== null && this._updateAssignable(t, a);
            const c = t.getSubBuildOutput(this),
                h = this.getOutputNode(t),
                l = t.fnCall;
            if (t.fnCall = this, i === "setup") {
                const d = t.getSubBuildProperty("initialized", this);
                if (o[d] !== !0 && (o[d] = !0, o[c] = this.getOutputNode(t), o[c].build(t), this.shaderNode.subBuilds))
                    for (const u of t.chaining) {
                        const p = t.getDataFromNode(u, "any");
                        p.subBuilds = p.subBuilds || new Set;
                        for (const f of this.shaderNode.subBuilds) p.subBuilds.add(f)
                    }
                n = o[c]
            } else if (i === "analyze")(a === null || this._isVariable(t, a) === !1 || t.increaseUsage(this) === 1) && h.build(t, e);
            else if (i === "generate")
                if (a !== null && this._isVariable(t, a)) {
                    this._checkFlowBlock(t, a);
                    const d = a.propertyName !== void 0,
                        u = t.flow.code.length;
                    n = this._buildVariable(t, a, e), this._setFlowBlock(t, a, d, u)
                } else n = h.build(t, e) || "";
            return t.fnCall = l, n
        }
    }

    function Id(r) {
        let t;
        return bo(r), Uc(r) ? t = [...r] : t = r[0], t
    }

    function Bd(r) {
        let t = 0;
        return bo(r), new Proxy(r, {
            get: (e, s, n) => {
                let i;
                if (s === "length") return i = r.length, i;
                if (Symbol.iterator === s) i = function*() {
                    for (const o of r) yield o
                };
                else {
                    if (r.length > 0)
                        if (Object.getPrototypeOf(r[0]) === Object.prototype) {
                            const o = r[0];
                            o[s] === void 0 ? i = o[t++] : i = Reflect.get(o, s, n)
                        } else r[0] instanceof k && (r[s] === void 0 ? i = r[t++] : i = Reflect.get(r, s, n));
                    else i = Reflect.get(e, s, n);
                    i = Y(i)
                }
                return i
            }
        })
    }
    class Ld extends k {
        constructor(t, e) {
            super(e), this.jsFunc = t, this.layout = null, this.global = !0, this.once = !1
        }
        isCacheable() {
            return !1
        }
        setLayout(t) {
            return this.layout = t, this
        }
        getLayout() {
            return this.layout
        }
        call(t = null) {
            return new Rd(this, t)
        }
        setup() {
            return this.call()
        }
    }
    const Vd = [!1, !0],
        Od = [0, 1, 2, 3],
        Dd = [-1, -2],
        Yc = [.5, 1.5, 1 / 3, 1e-6, 1e6, Math.PI, Math.PI * 2, 1 / Math.PI, 2 / Math.PI, 1 / (Math.PI * 2), Math.PI / 2],
        Ao = new Map;
    for (const r of Vd) Ao.set(r, new le(r));
    const vo = new Map;
    for (const r of Od) vo.set(r, new le(r, "uint"));
    const $i = new Map;
    for (const r of vo.keys()) $i.set(r, new le(r, "int"));
    for (const r of Dd) $i.set(r, new le(r, "int"));
    const Un = new Map;
    for (const r of $i.keys()) Un.set(r, new le(r));
    for (const r of Yc) Un.set(r, new le(r));
    for (const r of Yc) Un.set(-r, new le(-r));
    const Xi = {
            bool: Ao,
            uint: vo,
            ints: $i,
            float: Un
        },
        Yi = new Map(Ao),
        Ji = (r, t) => {
            if (Yi.has(r)) return Yi.get(r);
            if (r.isNode === !0) return r;
            {
                const e = new le(r, t);
                return e.isWeak = !t && typeof r == "number", e
            }
        };
    for (const r of Un.keys()) Yi.set(r, Ji(r));
    const wt = function(r, t = null) {
        return (...e) => {
            for (const n of e)
                if (n === void 0) return it(`TSL: Invalid parameter for the type "${r}".`, new Te), new le(0, r);
            if ((e.length === 0 || !["bool", "float", "int", "uint"].includes(r) && e.every(n => {
                    const i = typeof n;
                    return i !== "object" && i !== "function"
                })) && (e = [Mo(r, ...e)]), e.length === 1 && t !== null && t.has(e[0])) {
                const n = t.get(e[0]);
                return new le(n.value, n.nodeType).toAssignable()
            }
            if (e.length === 1) {
                const n = e[0],
                    i = Ji(n, r);
                return i.nodeType === r ? i === n ? new To(i, r).toAssignable() : Yi.get(n) === i ? new le(i.value, i.nodeType).toAssignable() : i.toAssignable() : new To(i, r).toAssignable()
            }
            const s = e.map(n => Ji(n));
            return new Td(s, r).toAssignable()
        }
    };

    function kd(r) {
        return r && r.isNode && r.traverse(t => {
            t.isConstNode && (r = t.value)
        }), !!r
    }
    const Ud = r => r != null ? r.nodeType || r.convertTo || (typeof r == "string" ? r : null) : null;

    function Wd(r, t) {
        return new Ld(r, t)
    }
    const Y = (r, t = null) => _d(r, t),
        bo = (r, t = null) => new Fd(r, t),
        an = (r, t = null) => new Pd(r, t),
        Mt = (r, t = null, e = null, s = null) => new Xc(r, t, e, s),
        W = (r, ...t) => new Ed(r, ...t),
        V = (r, t = null, e = null, s = {}) => new Xc(r, t, e, {
            ...s,
            assignable: !0
        });
    let Hd = 0;
    class qd extends k {
        constructor(t, e = null) {
            super();
            let s = null;
            e !== null && (typeof e == "object" ? s = e.return : (typeof e == "string" ? s = e : it("TSL: Invalid layout type.", new Te), e = null)), this.shaderNode = new Wd(t, s), e !== null && this.setLayout(e), this.isFn = !0
        }
        isCacheable() {
            return !1
        }
        setLayout(t) {
            const e = this.shaderNode.nodeType;
            if (typeof t.inputs != "object") {
                const s = {
                    name: "fn" + Hd++,
                    type: e,
                    inputs: []
                };
                for (const n in t) n !== "return" && s.inputs.push({
                    name: n,
                    type: t[n]
                });
                t = s
            }
            return this.shaderNode.setLayout(t), this
        }
        generateNodeType(t) {
            return this.shaderNode.getNodeType(t) || "float"
        }
        call(...t) {
            const e = this.shaderNode.call(t);
            return this.shaderNode.nodeType === "void" ? e.toStack() : e.toAssignable()
        }
        once(t = null) {
            return this.shaderNode.once = !0, this.shaderNode.subBuilds = t, this
        }
        generate(t) {
            const e = this.getNodeType(t);
            return it('TSL: "Fn()" was declared but not invoked. Try calling it like "Fn()( ...params )".', this.stackTrace), t.generateConst(e)
        }
    }

    function O(r, t = null) {
        const e = new qd(r, t);
        return new Proxy(() => {}, {
            apply(s, n, i) {
                return e.call(...i)
            },
            get(s, n, i) {
                return Reflect.get(e, n, i)
            },
            set(s, n, i, o) {
                return Reflect.set(e, n, i, o)
            }
        })
    }
    const jt = (...r) => zd.If(...r);

    function Gd(r) {
        return r
    }
    P("toStack", Gd);
    const $d = new wt("color"),
        D = new wt("float", Xi.float),
        ct = new wt("int", Xi.ints),
        Xd = new wt("uint", Xi.uint),
        Wn = new wt("bool", Xi.bool),
        ft = new wt("vec2"),
        te = new wt("ivec2"),
        Yd = new wt("uvec2"),
        Jd = new wt("bvec2"),
        H = new wt("vec3"),
        Zd = new wt("ivec3"),
        Kd = new wt("uvec3"),
        Qd = new wt("bvec3"),
        Q = new wt("vec4"),
        jd = new wt("ivec4"),
        tp = new wt("uvec4"),
        ep = new wt("bvec4"),
        Jc = new wt("mat2"),
        Ee = new wt("mat3"),
        cn = new wt("mat4");
    P("toColor", $d), P("toFloat", D), P("toInt", ct), P("toUint", Xd), P("toBool", Wn), P("toVec2", ft), P("toIVec2", te), P("toUVec2", Yd), P("toBVec2", Jd), P("toVec3", H), P("toIVec3", Zd), P("toUVec3", Kd), P("toBVec3", Qd), P("toVec4", Q), P("toIVec4", jd), P("toUVec4", tp), P("toBVec4", ep), P("toMat2", Jc), P("toMat3", Ee), P("toMat4", cn);
    const sp = Mt(Dn).setParameterLength(2),
        np = (r, t) => new To(Y(r), t);
    P("element", sp), P("convert", np);
    class ip extends k {
        static get type() {
            return "AssignNode"
        }
        constructor(t, e) {
            super(), this.targetNode = t, this.sourceNode = e, this.isAssignNode = !0
        }
        isCacheable() {
            return !1
        }
        generateNodeType(t, e) {
            return e !== "void" ? this.targetNode.getNodeType(t) : "void"
        }
        needsSplitAssign(t) {
            const {
                targetNode: e
            } = this;
            if (t.isAvailable("swizzleAssign") === !1 && e.isSplitNode && e.components.length > 1) {
                const s = t.getTypeLength(e.node.getNodeType(t));
                return On.join("").slice(0, s) !== e.components
            }
            return !1
        }
        setup(t) {
            const {
                targetNode: e,
                sourceNode: s
            } = this, n = e.getScope(), i = t.getDataFromNode(n);
            i.assign = !0;
            const o = t.getNodeProperties(this);
            o.sourceNode = s, o.targetNode = e.context({
                assign: !0
            })
        }
        generate(t, e) {
            const {
                targetNode: s,
                sourceNode: n
            } = t.getNodeProperties(this), i = this.needsSplitAssign(t), o = s.build(t), a = s.getNodeType(t), c = n.build(t, a), h = n.getNodeType(t), l = t.getDataFromNode(this);
            let d;
            if (l.propertyName !== void 0) e !== "void" && (d = o);
            else if (i) {
                const u = t.getVarFromNode(this, null, a),
                    p = t.getPropertyName(u);
                t.addLineFlowCode(`${p} = ${c}`, this);
                const f = s.node,
                    y = f.node.context({
                        assign: !0
                    }).build(t);
                for (let x = 0; x < f.components.length; x++) {
                    const g = f.components[x];
                    t.addLineFlowCode(`${y}.${g} = ${p}[ ${x} ]`, this)
                }
                e !== "void" && (d = o)
            } else d = `${o} = ${c}`, (e === "void" || h === "void") && (t.addLineFlowCode(d, this), e !== "void" && (d = o));
            return l.propertyName = o, t.format(d, a, e)
        }
    }
    P("assign", Mt(ip).setParameterLength(2));
    class Zc extends k {
        static get type() {
            return "ArrayNode"
        }
        constructor(t, e, s = null) {
            super(t), this.count = e, this.values = s, this.isArrayNode = !0
        }
        getArrayCount() {
            return this.count
        }
        generateNodeType(t) {
            return this.nodeType === null ? this.values[0].getNodeType(t) : this.nodeType
        }
        getElementType(t) {
            return this.getNodeType(t)
        }
        getMemberType(t, e) {
            return this.nodeType === null ? this.values[0].getMemberType(t, e) : super.getMemberType(t, e)
        }
        generate(t) {
            const e = this.getNodeType(t);
            return t.generateArray(e, this.count, this.values)
        }
    }
    const zo = (...r) => {
        let t;
        if (r.length === 1) {
            const e = r[0].map(s => Y(s));
            t = new Zc(null, e.length, e)
        } else {
            const e = r[0],
                s = r[1];
            t = new Zc(e, s)
        }
        return t
    };
    P("toArray", (r, t) => zo(Array(t).fill(r)));
    class Kc extends k {
        static get type() {
            return "UniformGroupNode"
        }
        constructor(t, e = !1, s = 1, n = null) {
            super("string"), this.name = t, this.shared = e, this.order = s, this.updateType = n, this.isUniformGroup = !0
        }
        isCacheable() {
            return !1
        }
        update() {
            this.needsUpdate = !0
        }
        serialize(t) {
            super.serialize(t), t.name = this.name, t.version = this.version, t.shared = this.shared
        }
        deserialize(t) {
            super.deserialize(t), this.name = t.name, this.version = t.version, this.shared = t.shared
        }
    }
    const rp = (r, t = 1, e = null) => new Kc(r, !1, t, e),
        Co = (r, t = 0, e = null) => new Kc(r, !0, t, e);
    nt.FRAME;
    const G = Co("render", 0, nt.RENDER),
        op = rp("object", 1, nt.OBJECT);
    class Hn extends So {
        static get type() {
            return "UniformNode"
        }
        constructor(t, e = null) {
            super(t, e), this.isUniformNode = !0, this.name = "", this.groupNode = op
        }
        setName(t) {
            return this.name = t, this
        }
        label(t) {
            return tt('TSL: "label()" has been deprecated. Use "setName()" instead.', new Te), this.setName(t)
        }
        setGroup(t) {
            return this.groupNode = t, this
        }
        getGroup() {
            return this.groupNode
        }
        getUniformHash(t) {
            return this.getHash(t)
        }
        getSharedNode(t) {
            const e = this.getUniformHash(t);
            let s = t.getNodeFromHash(e);
            return s === void 0 && (t.setHashNode(this, e), s = this), s
        }
        onUpdate(t, e) {
            return t = t.bind(this), super.onUpdate(s => {
                const n = t(s, this);
                n !== void 0 && (this.value = n)
            }, e)
        }
        getInputType(t) {
            let e = super.getInputType(t);
            return e === "bool" && (e = "uint"), e
        }
        generate(t, e) {
            const s = this.getNodeType(t),
                n = this.getSharedNode(t),
                i = n.getInputType(t),
                o = t.getUniformFromNode(n, i, t.shaderStage, this.name || t.context.nodeName),
                a = t.getPropertyName(o);
            t.context.nodeName !== void 0 && delete t.context.nodeName;
            let c = a;
            if (s === "bool") {
                const h = t.getDataFromNode(this);
                let l = h.propertyName;
                if (l === void 0) {
                    const d = t.getVarFromNode(this, null, "bool");
                    l = t.getPropertyName(d), h.propertyName = l, c = t.format(a, i, s), t.addLineFlowCode(`${l} = ${c}`, this)
                }
                c = l
            }
            return t.format(c, s, e)
        }
    }
    const Z = (r, t) => {
        const e = Ud(t || r);
        if (e === r && (r = Mo(e)), r && r.isNode === !0) {
            let s = r.value;
            r.traverse(n => {
                n.isConstNode === !0 && (s = n.value)
            }), r = s
        }
        return new Hn(r, e)
    };
    class ds extends k {
        static get type() {
            return "PropertyNode"
        }
        constructor(t, e = null, s = !1, n = null) {
            super(t), this.name = e, this.varying = s, this.placeholderNode = Y(n), this.isPropertyNode = !0, this.global = !0
        }
        isCacheable() {
            return !1
        }
        getNodeType(t) {
            const e = super.getNodeType(t);
            return e === "output" ? t.getOutputType() : e
        }
        customCacheKey() {
            return xo(this.type + ":" + (this.name || "") + ":" + (this.varying ? "1" : "0"))
        }
        getHash(t) {
            return this.name || super.getHash(t)
        }
        generate(t) {
            let e;
            if (this.varying === !0) e = t.getVaryingFromNode(this, this.name), e.needsInterpolation = !0;
            else if (e = t.getVarFromNode(this, this.name), this.placeholderNode !== null && t.hasWriteUsage(this) === !1) {
                const s = this.placeholderNode.build(t, this.getNodeType(t));
                t.addLineFlowCode(`${t.getPropertyName(e)} = ${s}`, this)
            }
            return t.getPropertyName(e)
        }
    }
    const Ye = (r, t, e = null) => new ds(r, t, !1, e),
        bs = (r, t, e = null) => new ds(r, t, !0, e),
        Xt = W(ds, "vec4", "DiffuseColor"),
        Qc = W(ds, "vec3", "EmissiveColor"),
        _o = W(ds, "output", "Output"),
        Fo = W(ds, "float", "dashSize"),
        jc = W(ds, "float", "gapSize"),
        tl = W(ds, "float", "AmbientOcclusion", !1, 1);
    class ap extends k {
        static get type() {
            return "FunctionCallNode"
        }
        constructor(t = null, e = {}) {
            super(), this.functionNode = t, this.parameters = e
        }
        setParameters(t) {
            return this.parameters = t, this
        }
        getParameters() {
            return this.parameters
        }
        generateNodeType(t) {
            return this.functionNode.getNodeType(t)
        }
        getMemberType(t, e) {
            return this.functionNode.getMemberType(t, e)
        }
        generate(t) {
            const e = [],
                s = this.functionNode,
                n = s.getInputs(t),
                i = this.parameters,
                o = (c, h) => {
                    const l = h.type,
                        d = l === "pointer";
                    let u;
                    return d ? u = "&" + c.build(t) : u = c.build(t, l), u
                };
            if (Array.isArray(i)) {
                if (i.length > n.length) it("TSL: The number of provided parameters exceeds the expected number of inputs in 'Fn()'."), i.length = n.length;
                else if (i.length < n.length)
                    for (it("TSL: The number of provided parameters is less than the expected number of inputs in 'Fn()'."); i.length < n.length;) i.push(D(0));
                for (let c = 0; c < i.length; c++) e.push(o(i[c], n[c]))
            } else
                for (const c of n) {
                    const h = i[c.name];
                    h !== void 0 ? e.push(o(h, c)) : (it(`TSL: Input '${c.name}' not found in 'Fn()'.`), e.push(o(D(0), c)))
                }
            return `${s.build(t,"property")}( ${e.join(", ")} )`
        }
    }
    P("call", (r, ...t) => (t = t.length > 1 || t[0] && t[0].isNode === !0 ? an(t) : bo(t[0]), new ap(Y(r), t)));
    const cp = {
        "==": "equal",
        "!=": "notEqual",
        "<": "lessThan",
        ">": "greaterThan",
        "<=": "lessThanEqual",
        ">=": "greaterThanEqual",
        "%": "mod"
    };
    class ut extends k {
        static get type() {
            return "OperatorNode"
        }
        constructor(t, e, s, ...n) {
            if (super(), n.length > 0) {
                let i = new ut(t, e, s);
                for (let o = 0; o < n.length - 1; o++) i = new ut(t, i, n[o]);
                e = i, s = n[n.length - 1]
            }
            this.op = t, this.aNode = e, this.bNode = s, this.isOperatorNode = !0
        }
        getOperatorMethod(t, e) {
            return t.getMethod(cp[this.op], e)
        }
        generateNodeType(t, e = null) {
            const s = this.op,
                n = this.aNode,
                i = this.bNode,
                o = n.getNodeType(t),
                a = i ? i.getNodeType(t) : null;
            if (o === "void" || a === "void") return e || "void";
            if (s === "~" || s === "&" || s === "|" || s === "^" || s === ">>" || s === "<<") return t.getIntegerType(o);
            if (s === "&&" || s === "||" || s === "^^") return "bool";
            if (s === "!") {
                const c = t.getTypeLength(o);
                return c > 1 ? `bvec${c}` : "bool"
            } else if (s === "==" || s === "!=" || s === "<" || s === ">" || s === "<=" || s === ">=") {
                const c = Math.max(t.getTypeLength(o), t.getTypeLength(a));
                return c > 1 ? `bvec${c}` : "bool"
            } else {
                if (a === null) return o;
                {
                    if (t.isMatrix(o)) {
                        if (t.isScalar(a)) return o;
                        if (t.isVector(a)) return t.getVectorFromMatrix(o);
                        if (t.isMatrix(a)) return o
                    } else if (t.isMatrix(a)) {
                        if (t.isScalar(o)) return a;
                        if (t.isVector(o)) return t.getVectorFromMatrix(a)
                    }
                    const c = t.getTypeLength(a) > t.getTypeLength(o) ? a : o,
                        h = t.getPromotedComponentType(n, i);
                    return t.changeComponentType(c, h)
                }
            }
        }
        generate(t, e) {
            const s = this.op,
                {
                    aNode: n,
                    bNode: i
                } = this,
                o = this.getNodeType(t, e);
            let a = null,
                c = null;
            if (o !== "void")
                if (a = n.getNodeType(t), c = i ? i.getNodeType(t) : null, s === "<" || s === ">" || s === "<=" || s === ">=" || s === "==" || s === "!=") {
                    const u = Math.max(t.getTypeLength(a), t.getTypeLength(c));
                    a = c = t.getTypeFromLength(u, t.getPromotedComponentType(n, i))
                } else s === ">>" || s === "<<" ? (a = o, c = t.changeComponentType(c, "uint")) : t.isMatrix(a) ? t.isScalar(c) ? c = "float" : t.isVector(c) ? c = t.getVectorFromMatrix(a) : t.isMatrix(c) || (a = c = o) : t.isMatrix(c) ? t.isScalar(a) ? a = "float" : t.isVector(a) ? a = t.getVectorFromMatrix(c) : a = c = o : a = c = o;
            else a = c = o;
            const h = n.build(t, a),
                l = i ? i.build(t, c) : null,
                d = t.getFunctionOperator(s);
            if (e !== "void") {
                const u = t.renderer.coordinateSystem === 2e3;
                if (s === "==" || s === "!=" || s === "<" || s === ">" || s === "<=" || s === ">=") return u ? t.isVector(a) ? t.format(`${this.getOperatorMethod(t,e)}( ${h}, ${l} )`, o, e) : t.format(`( ${h} ${s} ${l} )`, o, e) : t.format(`( ${h} ${s} ${l} )`, o, e);
                if (s === "%") return t.isInteger(c) ? t.format(`( ${h} % ${l} )`, o, e) : t.format(`${this.getOperatorMethod(t,o)}( ${h}, ${l} )`, o, e);
                if (s === "!") return u && t.isVector(a) ? t.format(`not( ${h} )`, e) : t.format(`( ${s} ${h} )`, a, e);
                if (s === "~") return t.format(`( ${s} ${h} )`, a, e);
                if (d) return t.format(`${d}( ${h}, ${l} )`, o, e);
                if (t.isMatrix(a) && t.isScalar(c)) return t.format(`( ${l} ${s} ${h} )`, o, e);
                if (t.isScalar(a) && t.isMatrix(c)) return t.format(`${h} ${s} ${l}`, o, e);
                {
                    let p = `( ${h} ${s} ${l} )`;
                    return !u && o === "bool" && t.isVector(a) && t.isVector(c) && (p = `all${p}`), t.format(p, o, e)
                }
            } else if (a !== "void") return d ? t.format(`${d}( ${h}, ${l} )`, o, e) : t.isMatrix(a) && t.isScalar(c) ? t.format(`${l} ${s} ${h}`, o, e) : t.format(`${h} ${s} ${l}`, o, e)
        }
        serialize(t) {
            super.serialize(t), t.op = this.op
        }
        deserialize(t) {
            super.deserialize(t), this.op = t.op
        }
    }
    const Je = V(ut, "+").setParameterLength(2, 1 / 0).setName("add"),
        Se = V(ut, "-").setParameterLength(2, 1 / 0).setName("sub"),
        Ft = V(ut, "*").setParameterLength(2, 1 / 0).setName("mul"),
        Po = V(ut, "/").setParameterLength(2, 1 / 0).setName("div"),
        el = V(ut, "%").setParameterLength(2).setName("mod"),
        lp = V(ut, "==").setParameterLength(2).setName("equal"),
        hp = V(ut, "!=").setParameterLength(2).setName("notEqual"),
        up = V(ut, "<").setParameterLength(2).setName("lessThan"),
        dp = V(ut, ">").setParameterLength(2).setName("greaterThan"),
        pp = V(ut, "<=").setParameterLength(2).setName("lessThanEqual"),
        fp = V(ut, ">=").setParameterLength(2).setName("greaterThanEqual"),
        mp = V(ut, "&&").setParameterLength(2, 1 / 0).setName("and"),
        gp = V(ut, "||").setParameterLength(2, 1 / 0).setName("or"),
        yp = V(ut, "!").setParameterLength(1).setName("not"),
        xp = V(ut, "^^").setParameterLength(2).setName("xor"),
        wp = V(ut, "&").setParameterLength(2).setName("bitAnd"),
        Mp = V(ut, "~").setParameterLength(1).setName("bitNot"),
        Tp = V(ut, "|").setParameterLength(2).setName("bitOr"),
        Sp = V(ut, "^").setParameterLength(2).setName("bitXor"),
        Np = V(ut, "<<").setParameterLength(2).setName("shiftLeft"),
        Ap = V(ut, ">>").setParameterLength(2).setName("shiftRight"),
        vp = O(([r]) => (r.addAssign(1), r)),
        bp = O(([r]) => (r.subAssign(1), r)),
        zp = O(([r]) => {
            const t = ct(r).toConst();
            return r.addAssign(1), t
        }),
        Cp = O(([r]) => {
            const t = ct(r).toConst();
            return r.subAssign(1), t
        });
    P("add", Je), P("sub", Se), P("mul", Ft), P("div", Po), P("mod", el), P("equal", lp), P("notEqual", hp), P("lessThan", up), P("greaterThan", dp), P("lessThanEqual", pp), P("greaterThanEqual", fp), P("and", mp), P("or", gp), P("not", yp), P("xor", xp), P("bitAnd", wp), P("bitNot", Mp), P("bitOr", Tp), P("bitXor", Sp), P("shiftLeft", Np), P("shiftRight", Ap), P("incrementBefore", vp), P("decrementBefore", bp), P("increment", zp), P("decrement", Cp);
    class b extends k {
        static get type() {
            return "MathNode"
        }
        constructor(t, e, s = null, n = null) {
            if (super(), (t === b.MAX || t === b.MIN) && arguments.length > 3) {
                let i = new b(t, e, s);
                for (let o = 3; o < arguments.length - 1; o++) i = new b(t, i, arguments[o]);
                e = i, s = arguments[arguments.length - 1], n = null
            }
            this.method = t, this.aNode = e, this.bNode = s, this.cNode = n, this.isMathNode = !0
        }
        getInputType(t) {
            const e = this.aNode.getNodeType(t),
                s = this.bNode ? this.bNode.getNodeType(t) : null,
                n = this.cNode ? this.cNode.getNodeType(t) : null,
                i = t.isMatrix(e) ? 0 : t.getTypeLength(e),
                o = t.isMatrix(s) ? 0 : t.getTypeLength(s),
                a = t.isMatrix(n) ? 0 : t.getTypeLength(n);
            let c;
            if (i > o && i > a ? c = e : o > a ? c = s : a > i ? c = n : c = e, t.isMatrix(c)) return c;
            const h = _p.has(this.method) ? "float" : t.getPromotedComponentType(this.aNode, this.bNode, this.cNode);
            return t.changeComponentType(c, h)
        }
        generateNodeType(t) {
            const e = this.method;
            return e === b.LENGTH || e === b.DISTANCE || e === b.DOT || e === b.DETERMINANT ? "float" : e === b.CROSS ? "vec3" : e === b.ALL || e === b.ANY ? "bool" : e === b.EQUALS ? t.changeComponentType(this.aNode.getNodeType(t), "bool") : this.getInputType(t)
        }
        setup(t) {
            const {
                aNode: e,
                bNode: s,
                method: n
            } = this;
            let i = null;
            if (n === b.ONE_MINUS) i = Se(1, e);
            else if (n === b.RECIPROCAL) i = Po(D(1), e);
            else if (n === b.DIFFERENCE) i = un(Se(e, s));
            else if (n === b.TRANSFORM_DIRECTION) {
                let o, a;
                t.isMatrix(e.getNodeType(t)) ? (o = e, a = s) : (o = s, a = e), i = Gn(Ft(o, Q(H(a), 0)).xyz)
            }
            return i !== null ? i : super.setup(t)
        }
        generate(t, e) {
            if (t.getNodeProperties(this).outputNode) return super.generate(t, e);
            let n = this.method;
            const i = this.getNodeType(t),
                o = this.getInputType(t),
                a = this.aNode,
                c = this.bNode,
                h = this.cNode,
                l = t.renderer.coordinateSystem;
            if (n === b.NEGATE) return t.format("( - " + a.build(t, o) + " )", i, e);
            {
                const d = [];
                return n === b.CROSS ? d.push(a.build(t, i), c.build(t, i)) : l === 2e3 && n === b.STEP ? d.push(a.build(t, t.getTypeLength(a.getNodeType(t)) === 1 ? "float" : o), c.build(t, o)) : l === 2e3 && (n === b.MIN || n === b.MAX) ? d.push(a.build(t, o), c.build(t, t.getTypeLength(c.getNodeType(t)) === 1 ? t.getComponentType(o) : o)) : n === b.REFRACT ? d.push(a.build(t, o), c.build(t, o), h.build(t, "float")) : n === b.MIX ? d.push(a.build(t, o), c.build(t, o), h.build(t, t.getTypeLength(h.getNodeType(t)) === 1 ? "float" : o)) : (l === 2001 && n === b.ATAN && c !== null && (n = "atan2"), t.shaderStage !== "fragment" && (n === b.DFDX || n === b.DFDY) && (it(`TSL: '${n}' is not supported in the ${t.shaderStage} stage.`, this.stackTrace), n = "/*" + n + "*/"), d.push(a.build(t, o)), c !== null && d.push(c.build(t, o)), h !== null && d.push(h.build(t, o))), t.format(`${t.getMethod(n,i)}( ${d.join(", ")} )`, i, e)
            }
        }
        serialize(t) {
            super.serialize(t), t.method = this.method
        }
        deserialize(t) {
            super.deserialize(t), this.method = t.method
        }
    }
    b.ALL = "all", b.ANY = "any", b.RADIANS = "radians", b.DEGREES = "degrees", b.EXP = "exp", b.EXP2 = "exp2", b.LOG = "log", b.LOG2 = "log2", b.SQRT = "sqrt", b.INVERSE_SQRT = "inversesqrt", b.FLOOR = "floor", b.CEIL = "ceil", b.NORMALIZE = "normalize", b.FRACT = "fract", b.SIN = "sin", b.SINH = "sinh", b.COS = "cos", b.COSH = "cosh", b.TAN = "tan", b.TANH = "tanh", b.ASIN = "asin", b.ASINH = "asinh", b.ACOS = "acos", b.ACOSH = "acosh", b.ATAN = "atan", b.ATANH = "atanh", b.ABS = "abs", b.SIGN = "sign", b.LENGTH = "length", b.NEGATE = "negate", b.ONE_MINUS = "oneMinus", b.DFDX = "dFdx", b.DFDY = "dFdy", b.ROUND = "round", b.RECIPROCAL = "reciprocal", b.TRUNC = "trunc", b.FWIDTH = "fwidth", b.TRANSPOSE = "transpose", b.DETERMINANT = "determinant", b.INVERSE = "inverse", b.EQUALS = "equals", b.MIN = "min", b.MAX = "max", b.STEP = "step", b.REFLECT = "reflect", b.DISTANCE = "distance", b.DIFFERENCE = "difference", b.DOT = "dot", b.CROSS = "cross", b.POW = "pow", b.TRANSFORM_DIRECTION = "transformDirection", b.MIX = "mix", b.CLAMP = "clamp", b.REFRACT = "refract", b.SMOOTHSTEP = "smoothstep", b.FACEFORWARD = "faceforward";
    const _p = new Set([b.RADIANS, b.DEGREES, b.EXP, b.EXP2, b.LOG, b.LOG2, b.SQRT, b.INVERSE_SQRT, b.FLOOR, b.CEIL, b.NORMALIZE, b.FRACT, b.SIN, b.SINH, b.COS, b.COSH, b.TAN, b.TANH, b.ASIN, b.ASINH, b.ACOS, b.ACOSH, b.ATAN, b.ATANH, b.LENGTH, b.DFDX, b.DFDY, b.ROUND, b.TRUNC, b.FWIDTH, b.RECIPROCAL, b.STEP, b.REFLECT, b.DISTANCE, b.DOT, b.CROSS, b.POW, b.MIX, b.REFRACT, b.SMOOTHSTEP, b.FACEFORWARD]),
        Fp = D(1e-6),
        Pp = D(Math.PI),
        Ep = V(b, b.ALL).setParameterLength(1),
        Rp = V(b, b.ANY).setParameterLength(1),
        Ip = V(b, b.RADIANS).setParameterLength(1),
        Bp = V(b, b.DEGREES).setParameterLength(1),
        Lp = V(b, b.EXP).setParameterLength(1),
        Eo = V(b, b.EXP2).setParameterLength(1),
        Vp = V(b, b.LOG).setParameterLength(1),
        ln = V(b, b.LOG2).setParameterLength(1),
        qn = V(b, b.SQRT).setParameterLength(1),
        Op = V(b, b.INVERSE_SQRT).setParameterLength(1),
        Zi = V(b, b.FLOOR).setParameterLength(1),
        sl = V(b, b.CEIL).setParameterLength(1),
        Gn = V(b, b.NORMALIZE).setParameterLength(1),
        hn = V(b, b.FRACT).setParameterLength(1),
        $n = V(b, b.SIN).setParameterLength(1),
        Dp = V(b, b.SINH).setParameterLength(1),
        nl = V(b, b.COS).setParameterLength(1),
        kp = V(b, b.COSH).setParameterLength(1),
        Up = V(b, b.TAN).setParameterLength(1),
        Wp = V(b, b.TANH).setParameterLength(1),
        Hp = V(b, b.ASIN).setParameterLength(1),
        qp = V(b, b.ASINH).setParameterLength(1),
        il = V(b, b.ACOS).setParameterLength(1),
        Gp = V(b, b.ACOSH).setParameterLength(1),
        rl = V(b, b.ATAN).setParameterLength(1, 2),
        $p = V(b, b.ATANH).setParameterLength(1),
        un = V(b, b.ABS).setParameterLength(1),
        ol = V(b, b.SIGN).setParameterLength(1),
        Ki = V(b, b.LENGTH).setParameterLength(1),
        Xp = V(b, b.NEGATE).setParameterLength(1),
        Yp = V(b, b.ONE_MINUS).setParameterLength(1),
        al = V(b, b.DFDX).setParameterLength(1),
        cl = V(b, b.DFDY).setParameterLength(1),
        Jp = V(b, b.ROUND).setParameterLength(1),
        Zp = V(b, b.RECIPROCAL).setParameterLength(1),
        Kp = V(b, b.TRUNC).setParameterLength(1),
        ll = V(b, b.FWIDTH).setParameterLength(1),
        Qp = V(b, b.TRANSPOSE).setParameterLength(1),
        jp = V(b, b.DETERMINANT).setParameterLength(1),
        tf = V(b, b.INVERSE).setParameterLength(1),
        Ro = V(b, b.MIN).setParameterLength(2, 1 / 0),
        zs = V(b, b.MAX).setParameterLength(2, 1 / 0),
        Xn = V(b, b.STEP).setParameterLength(2),
        ef = V(b, b.REFLECT).setParameterLength(2),
        sf = V(b, b.DISTANCE).setParameterLength(2),
        nf = V(b, b.DIFFERENCE).setParameterLength(2),
        Yn = V(b, b.DOT).setParameterLength(2),
        Io = V(b, b.CROSS).setParameterLength(2),
        hl = V(b, b.POW).setParameterLength(2),
        rf = r => Ft(r, r),
        of = r => Ft(r, r, r),
        af = r => Ft(r, r, r, r),
        cf = V(b, b.TRANSFORM_DIRECTION).setParameterLength(2),
        lf = (r, t) => Gn(Ft(t, Q(H(r), 0)).xyz),
        hf = (r, t) => Gn(Q(H(r), 0).mul(t).xyz),
        uf = r => Ft(ol(r), hl(un(r), 1 / 3)),
        df = r => Yn(r, r),
        ee = V(b, b.MIX).setParameterLength(3),
        Jn = (r, t = 0, e = 1) => new b(b.CLAMP, Y(r), Y(t), Y(e)),
        Bo = r => Jn(r),
        pf = V(b, b.REFRACT).setParameterLength(3),
        Cs = V(b, b.SMOOTHSTEP).setParameterLength(3),
        ff = V(b, b.FACEFORWARD).setParameterLength(3),
        mf = O(([r]) => {
            const s = 43758.5453,
                n = Yn(r.xy, ft(12.9898, 78.233)),
                i = el(n, Pp);
            return hn($n(i).mul(s))
        }, {
            uv: "vec2",
            return: "float"
        }),
        gf = (r, t, e) => ee(t, e, r),
        yf = (r, t, e) => Cs(t, e, r),
        xf = (r, t) => Xn(t, r);
    P("all", Ep), P("any", Rp), P("radians", Ip), P("degrees", Bp), P("exp", Lp), P("exp2", Eo), P("log", Vp), P("log2", ln), P("sqrt", qn), P("inverseSqrt", Op), P("floor", Zi), P("ceil", sl), P("normalize", Gn), P("fract", hn), P("sin", $n), P("sinh", Dp), P("cos", nl), P("cosh", kp), P("tan", Up), P("tanh", Wp), P("asin", Hp), P("asinh", qp), P("acos", il), P("acosh", Gp), P("atan", rl), P("atanh", $p), P("abs", un), P("sign", ol), P("length", Ki), P("lengthSq", df), P("negate", Xp), P("oneMinus", Yp), P("dFdx", al), P("dFdy", cl), P("round", Jp), P("reciprocal", Zp), P("trunc", Kp), P("fwidth", ll), P("min", Ro), P("max", zs), P("step", xf), P("reflect", ef), P("distance", sf), P("dot", Yn), P("cross", Io), P("pow", hl), P("pow2", rf), P("pow3", of), P("pow4", af), P("transformDirection", cf), P("transformNormalByViewMatrix", lf), P("transformNormalByInverseViewMatrix", hf), P("mix", gf), P("clamp", Jn), P("refract", pf), P("smoothstep", yf), P("faceForward", ff), P("difference", nf), P("saturate", Bo), P("cbrt", uf), P("transpose", Qp), P("determinant", jp), P("inverse", tf), P("rand", mf);
    class ul extends Error {
        constructor(t, e = null) {
            super(t), this.name = "NodeError", this.stackTrace = e
        }
    }
    class wf extends k {
        static get type() {
            return "ConditionalNode"
        }
        constructor(t, e, s = null) {
            super(), this.condNode = t, this.ifNode = e, this.elseNode = s
        }
        isCacheable() {
            return !1
        }
        generateNodeType(t) {
            const {
                condNode: e,
                ifNode: s,
                elseNode: n
            } = t.getNodeProperties(this);
            if (s === void 0) return t.flowBuildStage(this, "setup"), this.getNodeType(t);
            let i = s.getNodeType(t);
            if (n !== null) {
                const a = n.getNodeType(t);
                t.getTypeLength(a) > t.getTypeLength(i) && (i = a)
            }
            const o = t.getTypeLength(e.getNodeType(t));
            return o > 1 && !t.isReference(i) && (t.getTypeLength(i) === 1 || t.isVector(t.getVectorType(i))) && (i = t.getTypeFromLength(Math.max(o, t.getTypeLength(i)), t.getComponentType(i))), i
        }
        setup(t) {
            const {
                condNode: e,
                ifNode: s,
                elseNode: n
            } = this, i = t.getNodeProperties(this);
            i.condNode = e, i.ifNode = s, i.elseNode = n
        }
        generate(t, e) {
            const s = this.getNodeType(t),
                n = t.getDataFromNode(this);
            if (n.propertyName !== void 0) return t.format(n.propertyName, s, e);
            const {
                condNode: i,
                ifNode: o,
                elseNode: a
            } = t.getNodeProperties(this), c = t.currentFunctionNode, h = e !== "void", l = h ? Ye(s).build(t) : "";
            n.propertyName = l;
            const d = i.getNodeType(t);
            if (t.getTypeLength(d) > 1) {
                const w = t.getVectorType(s);
                if (t.isReference(s) || !t.isVector(w)) throw new ul(`TSL: select() with a vector condition ("${d}") requires scalar or vector values, received "${s}".`, this.stackTrace);
                let M;
                a !== null ? M = a.build(t, s) : M = t.generateConst(s);
                const T = t.changeComponentType(s, "bool"),
                    N = i.build(t, T),
                    v = o.build(t, s),
                    A = t.getVectorSelect(N, v, M, s);
                return h ? (t.addFlowCode(`
${t.tab}${l} = ${A};

`), t.format(l, s, e)) : ""
            }
            const p = i.build(t, "bool");
            if (t.context.uniformFlow && a !== null) {
                const w = o.build(t, s),
                    M = a.build(t, s),
                    T = t.getTernary(p, w, M);
                return t.format(T, s, e)
            }
            t.addFlowCode(`
${t.tab}if ( ${p} ) {

`).addFlowTab();
            const m = t.getDataFromNode(i),
                y = m.propertyName === p && m.assign !== !0 ? p : void 0,
                x = t.flowBlock;
            t.flowBlock = {
                parent: x,
                guard: y
            };
            let g = o.build(t, s);
            if (t.flowBlock = x, g && (h ? g = l + " = " + g + ";" : (g = "return " + g + ";", c === null && (tt("TSL: Return statement used in an inline 'Fn()'. Define a layout struct to allow return values.", this.stackTrace), g = "// " + g))), t.removeFlowTab().addFlowCode(t.tab + "	" + g + `

` + t.tab + "}"), a !== null) {
                t.addFlowCode(` else {

`).addFlowTab(), t.flowBlock = {
                    parent: x,
                    guard: y !== void 0 ? "!" + y : void 0
                };
                let w = a.build(t, s);
                t.flowBlock = x, w && (h ? w = l + " = " + w + ";" : (w = "return " + w + ";", c === null && (tt("TSL: Return statement used in an inline 'Fn()'. Define a layout struct to allow return values.", this.stackTrace), w = "// " + w))), t.removeFlowTab().addFlowCode(t.tab + "	" + w + `

` + t.tab + `}

`)
            } else t.addFlowCode(`

`);
            return t.format(l, s, e)
        }
    }
    const dl = Mt(wf).setParameterLength(2, 3);
    P("select", dl);
    class Lo extends k {
        static get type() {
            return "ContextNode"
        }
        constructor(t = null, e = {}) {
            super(), this.isContextNode = !0, this.node = t, this.value = e
        }
        isCacheable() {
            return !1
        }
        getScope() {
            return this.node.getScope()
        }
        generateNodeType(t) {
            return this.node.getNodeType(t)
        }
        getFlowContextData() {
            let t = {};
            return this.traverse(e => {
                e.isContextNode === !0 && (t = yd(t, e.value))
            }), t
        }
        getMemberType(t, e) {
            return this.node.getMemberType(t, e)
        }
        analyze(t) {
            if (t.increaseUsage(this) === 1) {
                const s = t.addContext(this.value);
                this.node.build(t, this), t.setContext(s)
            }
        }
        setup(t) {
            const e = t.addContext(this.value);
            this.node.build(t), t.setContext(e)
        }
        generate(t, e) {
            const s = t.addContext(this.value),
                n = this.node.build(t, e);
            return t.setContext(s), n
        }
    }
    const _s = (r = null, t = {}) => {
            let e = r;
            return (e === null || e.isNode !== !0) && (t = e || t, e = null), new Lo(e, t)
        },
        Mf = r => _s(r, {
            uniformFlow: !0
        }),
        pl = (r, t) => _s(r, {
            nodeName: t
        });

    function Tf(r, t, e = null) {
        return _s(e, {
            getShadow: ({
                light: s,
                shadowColorNode: n
            }) => t === s ? n.mul(r) : n
        })
    }

    function Sf(r, t = null) {
        return _s(t, {
            getAO: (e, {
                material: s
            }) => s.transparent === !0 ? e : e !== null ? e.mul(r) : r
        })
    }

    function Nf(r, t, e = null) {
        const s = r.max(.001);
        return _s(e, {
            getAO: (n, {
                material: i
            }) => i.transparent === !0 ? n : n !== null ? n.mul(s) : s,
            getGI: (n, {
                material: i
            }) => {
                if (i.transparent === !0) return n;
                const o = t.div(s);
                return n !== null ? n.add(o) : o
            }
        })
    }

    function Af(r, t) {
        return tt('TSL: "label()" has been deprecated. Use "setName()" instead.'), pl(r, t)
    }
    P("context", _s), P("label", Af), P("uniformFlow", Mf), P("setName", pl), P("builtinShadowContext", (r, t, e) => Tf(t, e, r)), P("builtinAOContext", (r, t) => Sf(t, r)), P("builtinGIContext", (r, t, e) => Nf(t, e, r));
    class vf extends k {
        static get type() {
            return "VarNode"
        }
        constructor(t, e = null, s = !1) {
            super(), this.node = t, this.name = e, this.global = !0, this.isVarNode = !0, this.readOnly = s, this.parents = !0, this.assignable = !1
        }
        isCacheable() {
            return !1
        }
        setAssignable(t) {
            return this.assignable = t, this
        }
        getAssignable() {
            return this.assignable
        }
        getMemberType(t, e) {
            return this.node.getMemberType(t, e)
        }
        getElementType(t) {
            return this.node.getElementType(t)
        }
        generateNodeType(t) {
            return this.node.getNodeType(t)
        }
        getArrayCount(t) {
            return this.node.getArrayCount(t)
        }
        _declaresAssignable() {
            return !1
        }
        _isFunctionScope() {
            return this.readOnly === !1 && this.assignable === !1
        }
        build(t, e = null) {
            this._setupInspector(t);
            const s = this.getShared(t);
            if (this !== s) return s.build(t, e);
            const n = t.getDataFromNode(this);
            return this._updateAssignable(t, n, this.node), this.assignable && n.forceDeclaration !== !0 && n.assign !== !0 ? this.node.build(t, e) : super.build(t, e)
        }
        generate(t) {
            const {
                node: e,
                name: s,
                readOnly: n
            } = this, i = this.getNodeType(t);
            if (i == "void") return this.isAssignable(t) !== !0 && it('TSL: ".toVar()" can not be used with void type.', this.stackTrace), e.build(t);
            const o = t.getVectorType(i),
                a = e.build(t, o),
                c = t.getVarFromNode(this, s, o, void 0, n, this.assignable),
                h = t.getPropertyName(c);
            let l = h;
            if (c.readOnly) {
                const d = e.getArrayCount(t);
                l = t.isDeterministic(e) ? t.generateConstStatement(c.type, h, d) : t.generateLetStatement(c.type, h, d)
            } else c.local && (l = t.generateVarStatement(c.type, h, c.count));
            return t.addLineFlowCode(`${l} = ${a}`, this), h
        }
    }
    const fl = Mt(vf),
        bf = (r, t = null) => fl(r, t).toStack(),
        zf = (r, t = null) => fl(r, t, !0).toStack();
    P("toVar", bf), P("toConst", zf);
    class Cf extends k {
        static get type() {
            return "SubBuild"
        }
        constructor(t, e, s = null) {
            super(s), this.node = t, this.name = e, this.isSubBuildNode = !0
        }
        isCacheable() {
            return !1
        }
        generateNodeType(t) {
            if (this.nodeType !== null) return this.nodeType;
            t.addSubBuild(this.name);
            const e = this.node.getNodeType(t);
            return t.removeSubBuild(), e
        }
        build(t, ...e) {
            this._setupInspector(t), t.addSubBuild(this.name);
            const s = this.node.build(t, ...e);
            return t.removeSubBuild(), s
        }
    }
    const Zn = (r, t, e = null) => new Cf(Y(r), t, e);
    class _f extends k {
        static get type() {
            return "VaryingNode"
        }
        constructor(t, e = null) {
            super(), this.node = Zn(t, "VERTEX"), this.name = e, this.isVaryingNode = !0, this.interpolationType = null, this.interpolationSampling = null, this.global = !0
        }
        isCacheable() {
            return !1
        }
        setInterpolation(t, e = null) {
            return this.interpolationType = t, this.interpolationSampling = e, this
        }
        getHash(t) {
            return this.name || super.getHash(t)
        }
        generateNodeType(t) {
            return this.node.getNodeType(t)
        }
        setupVarying(t) {
            const e = t.getNodeProperties(this);
            let s = e.varying;
            if (s === void 0) {
                const n = this.name,
                    i = this.getNodeType(t),
                    o = this.interpolationType,
                    a = this.interpolationSampling;
                e.varying = s = t.getVaryingFromNode(this, n, i, o, a), e.node = Zn(this.node, "VERTEX")
            }
            return s.needsInterpolation || (s.needsInterpolation = t.shaderStage === "fragment"), s
        }
        setup(t) {
            if (t.context.inlineVaryings === !0 && t.shaderStage === "fragment") {
                let e = this.node;
                for (; e.isSubBuildNode === !0;) e = e.node;
                if (e.isIndexNode !== !0 && (e.isAttributeNode !== !0 || e.getContextAttribute(t))) return this.node
            }
            this.setupVarying(t), t.flowNodeFromShaderStage(on.VERTEX, this.node)
        }
        analyze(t) {
            if (t.getNodeProperties(this).outputNode) return super.analyze(t);
            this.setupVarying(t), t.flowNodeFromShaderStage(on.VERTEX, this.node)
        }
        generate(t) {
            const {
                outputNode: e
            } = t.getNodeProperties(this);
            if (e) return e.build(t, this.getNodeType(t));
            const s = t.getSubBuildProperty("property", t.currentStack),
                n = t.getNodeProperties(this),
                i = this.setupVarying(t),
                o = t.shaderStage === on.VERTEX ? t.flowBlock : null;
            if (n[s] !== o) {
                const a = this.getNodeType(t),
                    c = t.getPropertyName(i, on.VERTEX);
                if (t.shaderStage === on.VERTEX) {
                    const h = n.node.build(t, a);
                    t.addLineFlowCode(`${c} = ${h}`, this)
                } else t.flowNodeFromShaderStage(on.VERTEX, n.node, a, c);
                n[s] = o
            }
            return t.getPropertyName(i)
        }
    }
    const ps = Mt(_f).setParameterLength(1, 2),
        Ff = r => ps(r);
    P("toVarying", ps), P("toVertexStage", Ff);
    const Pf = O(([r]) => {
            const t = r.mul(.9478672986).add(.0521327014).pow(2.4),
                e = r.mul(.0773993808),
                s = r.lessThanEqual(.04045);
            return ee(t, e, s)
        }, {
            color: "vec3",
            return: "vec3"
        }),
        Ef = O(([r]) => {
            const t = r.pow(.41666).mul(1.055).sub(.055),
                e = r.mul(12.92),
                s = r.lessThanEqual(.0031308);
            return ee(t, e, s)
        }, {
            color: "vec3",
            return: "vec3"
        }),
        Vo = "WorkingColorSpace",
        Rf = "OutputColorSpace";
    class ml extends k {
        static get type() {
            return "ColorSpaceNode"
        }
        constructor(t, e, s) {
            super("vec4"), this.colorNode = t, this.source = e, this.target = s
        }
        resolveColorSpace(t, e) {
            return e === Vo ? vt.workingColorSpace : e === Rf ? t.context.outputColorSpace || t.renderer.outputColorSpace : e
        }
        setup(t) {
            const {
                colorNode: e
            } = this, s = this.resolveColorSpace(t, this.source), n = this.resolveColorSpace(t, this.target);
            let i = e;
            return vt.enabled === !1 || s === n || !s || !n || (vt.getTransfer(s) === Fn && (i = Q(Pf(i.rgb), i.a)), vt.getPrimaries(s) !== vt.getPrimaries(n) && (i = Q(Ee(vt._getMatrix(new $t, s, n)).mul(i.rgb), i.a)), vt.getTransfer(n) === Fn && (i = Q(Ef(i.rgb), i.a))), i
        }
    }
    const If = (r, t) => new ml(Y(r), Vo, t),
        gl = (r, t) => new ml(Y(r), t, Vo);
    P("workingToColorSpace", If), P("colorSpaceToWorking", gl);
    class yl extends Dn {
        static get type() {
            return "ReferenceElementNode"
        }
        constructor(t, e) {
            super(t, e), this.referenceNode = t, this.isReferenceElementNode = !0
        }
        generateNodeType() {
            return this.referenceNode.uniformType
        }
        generate(t) {
            const e = super.generate(t),
                s = this.referenceNode.getNodeType(t),
                n = this.getNodeType(t);
            return t.format(e, s, n)
        }
    }
    class Bf extends k {
        static get type() {
            return "ReferenceBaseNode"
        }
        constructor(t, e, s = null, n = null) {
            super(), this.property = t, this.uniformType = e, this.object = s, this.count = n, this.properties = t.split("."), this.reference = s, this.node = null, this.group = null, this.updateType = nt.OBJECT
        }
        isCacheable() {
            return !1
        }
        setGroup(t) {
            return this.group = t, this
        }
        element(t) {
            return new yl(this, Y(t))
        }
        setNodeType(t) {
            const e = Z(null, t);
            this.group !== null && e.setGroup(this.group), this.node = e
        }
        generateNodeType(t) {
            return this.node === null && (this.updateReference(t), this.updateValue()), this.node.getNodeType(t)
        }
        getValueFromReference(t = this.reference) {
            const {
                properties: e
            } = this;
            let s = t[e[0]];
            for (let n = 1; n < e.length; n++) s = s[e[n]];
            return s
        }
        updateReference(t) {
            return this.reference = this.object !== null ? this.object : t.object, this.reference
        }
        setup() {
            return this.updateValue(), this.node
        }
        update() {
            this.updateValue()
        }
        updateValue() {
            this.node === null && this.setNodeType(this.uniformType);
            const t = this.getValueFromReference();
            Array.isArray(t) ? this.node.array = t : this.node.value = t
        }
    }
    class Lf extends Bf {
        static get type() {
            return "RendererReferenceNode"
        }
        constructor(t, e, s = null) {
            super(t, e, s), this.renderer = s, this.setGroup(G)
        }
        updateReference(t) {
            return this.reference = this.renderer !== null ? this.renderer : t.renderer, this.reference
        }
    }
    const Vf = (r, t, e = null) => new Lf(r, t, e);
    class Of extends k {
        static get type() {
            return "ToneMappingNode"
        }
        constructor(t, e = kf, s = null) {
            super("vec3"), this._toneMapping = t, this.exposureNode = e, this.colorNode = s
        }
        customCacheKey() {
            return wo(this._toneMapping)
        }
        setToneMapping(t) {
            return this._toneMapping = t, this
        }
        getToneMapping() {
            return this._toneMapping
        }
        setup(t) {
            const e = this.colorNode || t.context.color,
                s = this._toneMapping;
            if (s === 0) return e;
            let n = null;
            const i = t.renderer.library.getToneMappingFunction(s);
            return i !== null ? n = Q(i(e.rgb, this.exposureNode), e.a) : (it("ToneMappingNode: Unsupported Tone Mapping configuration.", s), n = e), n
        }
    }
    const Df = (r, t, e) => new Of(r, Y(t), Y(e)),
        kf = Vf("toneMappingExposure", "float");
    P("toneMapping", (r, t, e) => Df(t, e, r));
    const xl = new WeakMap;

    function wl(r, t) {
        let e = xl.get(r);
        return e === void 0 && (e = new Xu(r, t), xl.set(r, e)), e
    }
    class Ze extends So {
        static get type() {
            return "BufferAttributeNode"
        }
        constructor(t, e = null, s = 0, n = 0) {
            super(t, e), this.isBufferNode = !0, this.bufferType = e, this.bufferStride = s, this.bufferOffset = n, this.usage = 35044, this.instanced = !1, this.attribute = null, this.global = !0, t && t.isBufferAttribute === !0 && t.itemSize <= 4 ? (this.attribute = t, this.usage = t.usage, this.instanced = t.isInstancedBufferAttribute) : t && t.isInterleavedBufferAttribute === !0 && (this.attribute = t, this.usage = t.data.usage)
        }
        getHash(t) {
            let e;
            if (this.bufferStride === 0 && this.bufferOffset === 0) {
                let s = t.globalCache.getData(this.value);
                s === void 0 && (s = {
                    node: this
                }, t.globalCache.setData(this.value, s)), e = s.node.id
            } else e = this.id;
            return String(e)
        }
        generateNodeType(t) {
            return this.bufferType === null && (this.bufferType = t.getTypeFromAttribute(this.attribute)), this.bufferType
        }
        setup(t) {
            if (this.attribute !== null) return;
            const e = this.getNodeType(t),
                s = t.getTypeLength(e),
                n = this.value,
                i = this.bufferStride || s,
                o = this.bufferOffset;
            let a;
            n.isInterleavedBuffer === !0 ? a = n : n.isBufferAttribute === !0 ? a = wl(n.array, i) : a = wl(n, i);
            const c = new Ln(a, s, o);
            a.setUsage(this.usage), this.attribute = c, this.attribute.isInstancedBufferAttribute = this.instanced
        }
        generate(t) {
            const e = this.getNodeType(t),
                s = t.context.nodeName;
            s !== void 0 && delete t.context.nodeName;
            const n = t.getBufferAttributeFromNode(this, e, s),
                i = t.getPropertyName(n);
            let o = null;
            if (t.shaderStage === "vertex" || t.shaderStage === "compute") this.name = i, o = i;
            else {
                let a;
                s && (a = s + "Varying"), o = ps(this, a).build(t, e)
            }
            return o
        }
        getInputType() {
            return "bufferAttribute"
        }
        setUsage(t) {
            return this.usage = t, this.attribute && this.attribute.isBufferAttribute === !0 && (this.attribute.usage = t), this
        }
        setInstanced(t) {
            return this.instanced = t, this
        }
        getObjectAttribute() {
            return this.attribute
        }
    }

    function Oo(r, t = null, e = 0, s = 0, n = 35044, i = !1) {
        return t === "mat3" || t === null && r.itemSize === 9 ? Ee(new Ze(r, "vec3", 9, 0).setUsage(n).setInstanced(i), new Ze(r, "vec3", 9, 3).setUsage(n).setInstanced(i), new Ze(r, "vec3", 9, 6).setUsage(n).setInstanced(i)) : t === "mat4" || t === null && r.itemSize === 16 ? cn(new Ze(r, "vec4", 16, 0).setUsage(n).setInstanced(i), new Ze(r, "vec4", 16, 4).setUsage(n).setInstanced(i), new Ze(r, "vec4", 16, 8).setUsage(n).setInstanced(i), new Ze(r, "vec4", 16, 12).setUsage(n).setInstanced(i)) : new Ze(r, t, e, s).setUsage(n)
    }
    const Ml = (r, t = null, e = 0, s = 0) => Oo(r, t, e, s),
        Tl = (r, t = null, e = 0, s = 0) => Oo(r, t, e, s, 35044, !0),
        Sl = (r, t = null, e = 0, s = 0) => Oo(r, t, e, s, 35048, !0);
    P("toAttribute", r => Ml(r.value, r.bufferType));
    class lt extends k {
        static get type() {
            return "IndexNode"
        }
        constructor(t) {
            super("uint"), this.scope = t, this.isIndexNode = !0
        }
        isCacheable() {
            return !1
        }
        generate(t) {
            const e = this.getNodeType(t),
                s = this.scope;
            let n;
            if (s === lt.VERTEX) n = t.getVertexIndex();
            else if (s === lt.INSTANCE) n = t.getInstanceIndex();
            else if (s === lt.DRAW) n = t.getDrawIndex();
            else if (s === lt.INVOCATION_LOCAL) n = t.getInvocationLocalIndex();
            else if (s === lt.INVOCATION_SUBGROUP) n = t.getInvocationSubgroupIndex();
            else if (s === lt.SUBGROUP) n = t.getSubgroupIndex();
            else throw new Error("THREE.IndexNode: Unknown scope: " + s);
            let i;
            return t.shaderStage === "vertex" || t.shaderStage === "compute" ? i = n : i = ps(this).build(t, e), i
        }
    }
    lt.VERTEX = "vertex", lt.INSTANCE = "instance", lt.SUBGROUP = "subgroup", lt.INVOCATION_LOCAL = "invocationLocal", lt.INVOCATION_SUBGROUP = "invocationSubgroup", lt.DRAW = "draw";
    const Qi = W(lt, lt.VERTEX),
        Fs = W(lt, lt.INSTANCE);
    lt.SUBGROUP, lt.INVOCATION_SUBGROUP, lt.INVOCATION_LOCAL;
    const Uf = W(lt, lt.DRAW);
    class Wf extends k {
        static get type() {
            return "ComputeNode"
        }
        constructor(t, e) {
            super("void"), this.isComputeNode = !0, this.computeNode = t, this.workgroupSize = e, this.count = null, this.dispatchSize = null, this.version = 1, this.name = "", this.onInitFunction = null, this.countNode = null, this.updateBeforeType = nt.FRAME
        }
        isCacheable() {
            return !1
        }
        setName(t) {
            return this.name = t, this
        }
        label(t) {
            return tt('TSL: "label()" has been deprecated. Use "setName()" instead.', new Te), this.setName(t)
        }
        onInit(t) {
            return this.onInitFunction = t, this
        }
        getUpdateBeforeType(t) {
            return t.compute !== this ? this.updateBeforeType : nt.NONE
        }
        updateBefore({
            renderer: t
        }) {
            t.compute(this)
        }
        setup(t) {
            this.count !== null && this.countNode === null && (this.countNode = Z(this.count, "uint").onObjectUpdate(() => this.count));
            const e = this.computeNode.build(t);
            if (e) {
                const s = t.getNodeProperties(this);
                s.outputComputeNode = e.outputNode, e.outputNode = null
            }
            return e
        }
        generate(t, e) {
            const {
                shaderStage: s
            } = t;
            if (s === "compute") {
                const n = this.computeNode.build(t, "void");
                if (n !== "" && t.addLineFlowCode(n, this), this.count !== null && t.allowEarlyReturns === !0) {
                    const i = this.countNode.build(t, "uint"),
                        o = Fs.build(t, "uint");
                    t.flow.code = `${t.tab}if ( ${o} >= ${i} ) { return; }

${t.flow.code}`
                }
            } else {
                const i = t.getNodeProperties(this).outputComputeNode;
                if (i) return i.build(t, e)
            }
        }
    }
    const Nl = (r, t = [64]) => {
        (t.length === 0 || t.length > 3) && it("TSL: compute() workgroupSize must have 1, 2, or 3 elements", new Te);
        for (let e = 0; e < t.length; e++) {
            const s = t[e];
            (typeof s != "number" || s <= 0 || !Number.isInteger(s)) && it(`TSL: compute() workgroupSize element at index [ ${e} ] must be a positive integer`, new Te)
        }
        for (; t.length < 3;) t.push(1);
        return new Wf(Y(r), t)
    };
    P("compute", (r, t, e) => {
        const s = Nl(r, e);
        return typeof t == "number" ? s.count = t : s.dispatchSize = t, s
    }), P("computeKernel", Nl);
    class Hf extends k {
        static get type() {
            return "IsolateNode"
        }
        constructor(t, e = !0) {
            super(), this.node = t, this.parent = e, this.isIsolateNode = !0
        }
        isCacheable() {
            return !1
        }
        generateNodeType(t) {
            const e = t.getCache(),
                s = t.getCacheFromNode(this, this.parent);
            t.setCache(s);
            const n = this.node.getNodeType(t);
            return t.setCache(e), n
        }
        build(t, ...e) {
            this._setupInspector(t);
            const s = t.getCache(),
                n = t.getCacheFromNode(this, this.parent);
            t.setCache(n);
            const i = this.node.build(t, ...e);
            return t.setCache(s), i
        }
        setParent(t) {
            return this.parent = t, this
        }
        getParent() {
            return this.parent
        }
    }
    const Al = r => new Hf(Y(r));

    function qf(r, t = !0) {
        return tt('TSL: "cache()" has been deprecated. Use "isolate()" instead.'), Al(r).setParent(t)
    }
    P("cache", qf), P("isolate", Al);
    class Gf extends k {
        static get type() {
            return "BypassNode"
        }
        constructor(t, e) {
            super(), this.isBypassNode = !0, this.outputNode = t, this.callNode = e
        }
        isCacheable() {
            return !1
        }
        generateNodeType(t) {
            return this.outputNode.getNodeType(t)
        }
        generate(t) {
            const e = this.callNode.build(t, "void");
            return e !== "" && t.addLineFlowCode(e, this), this.outputNode.build(t)
        }
    }
    P("bypass", Mt(Gf).setParameterLength(2));
    const ji = O(([r, t, e, s = D(0), n = D(1), i = Wn(!1)]) => {
        let o = r.sub(t).div(e.sub(t));
        return kd(i) && (o = o.clamp()), o.mul(n.sub(s)).add(s)
    });

    function $f(r, t, e, s = D(0), n = D(1)) {
        return ji(r, t, e, s, n, !0)
    }
    P("remap", ji), P("remapClamp", $f);
    class Xf extends k {
        static get type() {
            return "ExpressionNode"
        }
        constructor(t = "", e = "void") {
            super(e), this.snippet = t
        }
        isCacheable() {
            return !1
        }
        generate(t, e) {
            const s = this.getNodeType(t),
                n = this.snippet;
            if (s === "void") t.addLineFlowCode(n, this);
            else return t.format(n, s, e)
        }
    }
    const fs = Mt(Xf).setParameterLength(1, 2);
    P("discard", r => (r ? dl(r, fs("discard")) : fs("discard")).toStack());
    const vl = O(([r]) => Q(r.rgb.mul(r.a), r.a), {
            color: "vec4",
            return: "vec4"
        }),
        Yf = O(([r]) => r.a.equal(0).select(Q(0), Q(r.rgb.div(r.a), r.a)), {
            color: "vec4",
            return: "vec4"
        });
    class Jf extends k {
        static get type() {
            return "RenderOutputNode"
        }
        constructor(t, e, s) {
            super("vec4"), this.colorNode = t, this._toneMapping = e, this.outputColorSpace = s, this.premultipliedAlpha = !0, this.isRenderOutputNode = !0
        }
        setToneMapping(t) {
            return this._toneMapping = t, this
        }
        getToneMapping() {
            return this._toneMapping
        }
        setup({
            context: t
        }) {
            let e = this.colorNode || t.color;
            e = Q(e.rgb, e.a.clamp(0, 1)), this.premultipliedAlpha === !0 && (e = Yf(e));
            const s = (this._toneMapping !== null ? this._toneMapping : t.toneMapping) || 0,
                n = (this.outputColorSpace !== null ? this.outputColorSpace : t.outputColorSpace) || xi;
            return s !== 0 && (e = e.toneMapping(s)), n !== xi && n !== vt.workingColorSpace && (e = e.workingToColorSpace(n)), this.premultipliedAlpha === !0 && (e = vl(e)), e
        }
    }
    P("renderOutput", (r, t = null, e = null) => new Jf(Y(r), t, e));
    class Zf extends k {
        static get type() {
            return "DebugNode"
        }
        constructor(t, e = null) {
            super(), this.node = t, this.callback = e
        }
        generateNodeType(t) {
            return this.node.getNodeType(t)
        }
        setup(t) {
            return this.node.build(t)
        }
        analyze(t) {
            return this.node.build(t)
        }
        generate(t) {
            const e = this.callback,
                s = this.node.build(t);
            if (e !== null) e(t, s);
            else {
                const n = "--- TSL debug - " + t.shaderStage + " shader ---",
                    i = "-".repeat(n.length);
                let o = "";
                o += "// #" + n + `#
`, o += t.flow.code.replace(/^\t/mg, "") + `
`, o += "/* ... */ " + s + ` /* ... */
`, o += "// #" + i + `#
`, Dr(o)
            }
            return s
        }
    }
    P("debug", (r, t = null) => new Zf(Y(r), t).toStack());
    class Kf extends rs {
        constructor() {
            super(), this._renderer = null, this.currentFrame = null, this.isRunning = !1, this.enabled = !0
        }
        get nodeFrame() {
            return this._renderer._nodes.nodeFrame
        }
        setRenderer(t) {
            return this._renderer = t, this
        }
        getRenderer() {
            return this._renderer
        }
        begin() {
            this.isRunning = !0
        }
        finish() {
            this.isRunning = !1
        }
        inspect() {}
        computeAsync() {}
        beginCompute() {}
        finishCompute() {}
        beginRender() {}
        finishRender() {}
        copyTextureToTexture() {}
        copyFramebufferToTexture() {}
        dispose() {
            this.isRunning === !0 && this.finish(), this.dispatchEvent({
                type: "dispose"
            })
        }
    }
    class Qf extends k {
        static get type() {
            return "InspectorNode"
        }
        constructor(t, e = "", s = null) {
            super(), this.node = t, this.name = e, this.callback = s, this.updateType = nt.FRAME, this.isInspectorNode = !0
        }
        getName() {
            return this.name || this.node.name
        }
        update(t) {
            const {
                renderer: e
            } = t;
            e.backend.isWebGPUBackend !== !0 && e.inspector.constructor !== Kf && Ms('TSL: ".toInspector()" is only available with WebGPU.'), e.inspector.inspect(this)
        }
        generateNodeType(t) {
            return this.node.getNodeType(t)
        }
    }

    function jf(r, t = "", e = null) {
        return r = Y(r), r._inspectorNode = new Qf(r, t, e), r
    }
    P("toInspector", jf);
    class bl extends k {
        static get type() {
            return "AttributeNode"
        }
        constructor(t, e = null) {
            super(e), this.global = !0, this._attributeName = t
        }
        isCacheable() {
            return !1
        }
        getHash(t) {
            return this.getAttributeName(t)
        }
        getContextAttribute(t) {
            const e = t.context.getAttribute;
            return e ? e(this.getAttributeName(t), t) : null
        }
        getShared(t) {
            return this.getContextAttribute(t) || super.getShared(t)
        }
        generateNodeType(t) {
            const e = this.getContextAttribute(t);
            if (e) return e.getNodeType(t);
            let s = this.nodeType;
            if (s === null) {
                const n = this.getAttributeName(t);
                if (t.hasGeometryAttribute(n)) {
                    const i = t.geometry.getAttribute(n);
                    s = t.getTypeFromAttribute(i)
                } else s = "float"
            }
            return s
        }
        setAttributeName(t) {
            return this._attributeName = t, this
        }
        getAttributeName() {
            return this._attributeName
        }
        generate(t) {
            const e = this.getAttributeName(t),
                s = this.getNodeType(t);
            if (t.hasGeometryAttribute(e) === !0) {
                const i = t.geometry.getAttribute(e),
                    o = t.getTypeFromAttribute(i),
                    a = t.getAttribute(e, o);
                return t.shaderStage === "vertex" ? t.format(a.name, o, s) : ps(this).build(t, s)
            } else return tt(`AttributeNode: Vertex attribute "${e}" not found on geometry.`), t.generateConst(s)
        }
        serialize(t) {
            super.serialize(t), t.global = this.global, t._attributeName = this._attributeName
        }
        deserialize(t) {
            super.deserialize(t), this.global = t.global, this._attributeName = t._attributeName
        }
    }
    const Re = (r, t = null) => new bl(r, t);
    class zl extends Lo {
        static get type() {
            return "OverrideContextNode"
        }
        constructor(t, e = null, s = null) {
            const n = {
                overrideNodes: t
            };
            s === "fragment" && (n.inlineVaryings = !0), super(e, n), this.isOverrideContextNode = !0
        }
    }

    function tm(r, t = null, e = null) {
        if (t && t.isNode) {
            const s = t;
            t = () => s
        }
        return new zl(new Map([
            [r, t]
        ]), e)
    }
    P("overrideNode", (r, t, e) => tm(t, e, r));

    function em(r, t = null, e = null) {
        const s = new Map;
        for (const [n, i] of r) {
            let o = null;
            i !== null && (o = typeof i == "function" ? i : () => i, e !== null && (o = sm(n, o, e))), s.set(n, o)
        }
        return new zl(s, t, e)
    }
    P("overrideNodes", (r, t, e) => em(t, r, e));

    function sm(r, t, e) {
        return s => s.shaderStage === e ? t(s) : r
    }
    class nm extends k {
        static get type() {
            return "LoopNode"
        }
        constructor(t = []) {
            super("void"), this.params = t
        }
        isCacheable() {
            return !1
        }
        getVarName(t) {
            return String.fromCharCode(105 + t)
        }
        getProperties(t) {
            const e = t.getNodeProperties(this);
            if (e.stackNode !== void 0) return e;
            const s = {},
                n = this._getInternalParams();
            for (let c = 0, h = n.length - 1; c < h; c++) {
                const l = n[c],
                    d = l.isNode !== !0 && l.name || this.getVarName(c),
                    u = l.isNode !== !0 && l.type || "int";
                s[d] = fs(d, u)
            }
            const i = t.addStack(),
                o = n[n.length - 1](s);
            e.returnsNode = o.context({
                nodeLoop: this,
                nodeBlock: t.createBlock()
            }), e.stackNode = i;
            const a = n[0];
            if (a.isNode !== !0 && typeof a.update == "function") {
                const c = O(a.update)(s);
                e.updateNode = c.context({
                    nodeLoop: this
                })
            }
            return t.removeStack(), e
        }
        _getInternalParams() {
            const t = this.params;
            return typeof t[0] == "function" ? [Wn(!0), t[0]] : t
        }
        setup(t) {
            this.getProperties(t)
        }
        generate(t) {
            const e = this.getProperties(t),
                s = this._getInternalParams(),
                n = e.stackNode;
            for (let a = 0, c = s.length - 1; a < c; a++) {
                const h = s[a];
                let l = !1,
                    d = null,
                    u = null,
                    p = null,
                    f = null,
                    m = null,
                    y = null;
                h.isNode ? h.getNodeType(t) === "bool" ? (l = !0, f = "bool", u = h.build(t, f)) : (f = "int", p = this.getVarName(a), d = "0", u = h.build(t, f), m = "<") : (f = h.type || "int", p = h.name || this.getVarName(a), d = h.start, u = h.end, m = h.condition, y = h.update, typeof d == "number" ? d = t.generateConst(f, d) : d && d.isNode && (d = d.build(t, f)), typeof u == "number" ? u = t.generateConst(f, u) : u && u.isNode && (u = u.build(t, f)), d !== void 0 && u === void 0 ? (d = d + " - 1", u = "0", m = ">=") : u !== void 0 && d === void 0 && (d = "0", m = "<"), m === void 0 && (Number(d) > Number(u) ? m = ">=" : m = "<"));
                let x;
                if (l) x = `while ( ${u} )`;
                else {
                    const g = {
                            start: d,
                            end: u
                        },
                        w = g.start,
                        M = g.end;
                    let T;
                    const N = () => m.includes("<") ? "+=" : "-=";
                    if (y != null) switch (typeof y) {
                        case "function":
                            T = t.flowStagesNode(e.updateNode, "void").code.replace(/\t|;/g, "");
                            break;
                        case "number":
                            T = p + " " + N() + " " + t.generateConst(f, y);
                            break;
                        case "string":
                            T = p + " " + y;
                            break;
                        default:
                            y.isNode ? T = p + " " + N() + " " + y.build(t) : (it("TSL: 'Loop( { update: ... } )' is not a function, string or number.", this.stackTrace), T = "break /* invalid update */")
                    } else f === "int" || f === "uint" ? y = m.includes("<") ? "++" : "--" : y = N() + " 1.", T = p + " " + y;
                    const v = t.getVar(f, p) + " = " + w,
                        A = p + " " + m + " " + M;
                    x = `for ( ${v}; ${A}; ${T} )`
                }
                t.addFlowCode((a === 0 ? `
` : "") + t.tab + x + ` {

`).addFlowTab()
            }
            const i = t.flowBlock;
            t.flowBlock = {
                parent: i
            };
            const o = n.build(t, "void");
            e.returnsNode.build(t, "void"), t.flowBlock = i, t.removeFlowTab().addFlowCode(`
` + t.tab + o);
            for (let a = 0, c = s.length - 1; a < c; a++) t.addFlowCode((a === 0 ? "" : t.tab) + `}

`).removeFlowTab();
            t.addFlowTab()
        }
    }
    const Ke = (...r) => new nm(an(r, "int")).toStack(),
        Cl = new Ci;
    class at extends k {
        static get type() {
            return "Object3DNode"
        }
        constructor(t, e = null) {
            super(), this.scope = t, this.object3d = e, this.updateType = nt.OBJECT, this.uniformNode = new Hn(null)
        }
        isCacheable() {
            return !1
        }
        generateNodeType() {
            const t = this.scope;
            if (t === at.WORLD_MATRIX) return "mat4";
            if (t === at.POSITION || t === at.VIEW_POSITION || t === at.DIRECTION || t === at.SCALE) return "vec3";
            if (t === at.RADIUS) return "float"
        }
        update(t) {
            const e = this.object3d,
                s = this.uniformNode,
                n = this.scope;
            if (n === at.WORLD_MATRIX) s.value = e.matrixWorld;
            else if (n === at.POSITION) s.value = s.value || new S, s.value.setFromMatrixPosition(e.matrixWorld);
            else if (n === at.SCALE) s.value = s.value || new S, s.value.setFromMatrixScale(e.matrixWorld);
            else if (n === at.DIRECTION) s.value = s.value || new S, e.getWorldDirection(s.value);
            else if (n === at.VIEW_POSITION) {
                const i = t.camera;
                s.value = s.value || new S, s.value.setFromMatrixPosition(e.matrixWorld), s.value.applyMatrix4(i.matrixWorldInverse)
            } else if (n === at.RADIUS) {
                const i = t.object.geometry;
                i.boundingSphere === null && i.computeBoundingSphere(), Cl.copy(i.boundingSphere).applyMatrix4(e.matrixWorld), s.value = Cl.radius
            }
        }
        generate(t) {
            const e = this.scope;
            return e === at.WORLD_MATRIX ? this.uniformNode.nodeType = "mat4" : e === at.POSITION || e === at.VIEW_POSITION || e === at.DIRECTION || e === at.SCALE ? this.uniformNode.nodeType = "vec3" : e === at.RADIUS && (this.uniformNode.nodeType = "float"), this.uniformNode.build(t)
        }
        serialize(t) {
            super.serialize(t), t.scope = this.scope
        }
        deserialize(t) {
            super.deserialize(t), this.scope = t.scope
        }
    }
    at.WORLD_MATRIX = "worldMatrix", at.POSITION = "position", at.SCALE = "scale", at.VIEW_POSITION = "viewPosition", at.DIRECTION = "direction", at.RADIUS = "radius";
    class im extends k {
        constructor(t) {
            super("float"), this.name = t, this.isBuiltinNode = !0
        }
        isCacheable() {
            return !1
        }
        generate() {
            return this.name
        }
    }
    const Kn = Mt(im).setParameterLength(1);
    class Do extends Hn {
        static get type() {
            return "BufferNode"
        }
        constructor(t, e, s = 0) {
            super(t, e), this.isBufferNode = !0, this.bufferType = e, this.bufferCount = s, this.updateRanges = []
        }
        addUpdateRange(t, e) {
            this.updateRanges.push({
                start: t,
                count: e
            })
        }
        clearUpdateRanges() {
            this.updateRanges.length = 0
        }
        getElementType(t) {
            return this.getNodeType(t)
        }
        getInputType() {
            return "buffer"
        }
    }
    const _l = (r, t, e) => new Do(r, t, e);
    class rm extends Dn {
        static get type() {
            return "UniformArrayElementNode"
        }
        constructor(t, e) {
            super(t, e), this.isArrayBufferElementNode = !0
        }
        generate(t) {
            const e = super.generate(t),
                s = this.getNodeType(t),
                n = this.node.getPaddedType(t);
            return t.format(e, n, s)
        }
    }
    class om extends Do {
        static get type() {
            return "UniformArrayNode"
        }
        constructor(t, e = null) {
            super(null), this.array = t, this.elementType = e === null ? qi(t[0]) : e, this.updateType = nt.RENDER, this.isArrayBufferNode = !0
        }
        generateNodeType(t) {
            return this.getPaddedType(t)
        }
        getElementType() {
            return this.elementType
        }
        getPaddedType(t) {
            const e = this.elementType;
            let s = "vec4";
            return e === "mat2" ? s = t.renderer.backend.isWebGLBackend === !0 ? "vec4" : "mat2" : /mat/.test(e) === !0 ? s = "mat4" : e.charAt(0) === "i" ? s = "ivec4" : e.charAt(0) === "u" && (s = "uvec4"), s
        }
        update() {
            this.updateBuffer()
        }
        onUpdate(t, e) {
            return t = t.bind(this), super.onUpdate((s, n) => {
                t(s, n), this.updateBuffer()
            }, e)
        }
        updateBuffer() {
            const {
                array: t,
                value: e
            } = this, s = this.elementType;
            if (s === "float" || s === "int" || s === "uint")
                for (let n = 0; n < t.length; n++) {
                    const i = n * 4;
                    e[i] = t[n]
                } else if (s === "color")
                    for (let n = 0; n < t.length; n++) {
                        const i = n * 4,
                            o = t[n];
                        e[i] = o.r, e[i + 1] = o.g, e[i + 2] = o.b || 0
                    } else if (s === "mat2")
                        for (let n = 0; n < t.length; n++) {
                            const i = n * 4,
                                o = t[n];
                            e[i] = o.elements[0], e[i + 1] = o.elements[1], e[i + 2] = o.elements[2], e[i + 3] = o.elements[3]
                        } else if (s === "mat3")
                            for (let n = 0; n < t.length; n++) {
                                const i = n * 16,
                                    o = t[n];
                                e[i] = o.elements[0], e[i + 1] = o.elements[1], e[i + 2] = o.elements[2], e[i + 4] = o.elements[3], e[i + 5] = o.elements[4], e[i + 6] = o.elements[5], e[i + 8] = o.elements[6], e[i + 9] = o.elements[7], e[i + 10] = o.elements[8], e[i + 15] = 1
                            } else if (s === "mat4")
                                for (let n = 0; n < t.length; n++) {
                                    const i = n * 16,
                                        o = t[n];
                                    for (let a = 0; a < o.elements.length; a++) e[i + a] = o.elements[a]
                                } else
                                    for (let n = 0; n < t.length; n++) {
                                        const i = n * 4,
                                            o = t[n];
                                        e[i] = o.x, e[i + 1] = o.y, e[i + 2] = o.z || 0, e[i + 3] = o.w || 0
                                    }
        }
        setup(t) {
            const e = this.array.length,
                s = this.elementType;
            let n = Float32Array;
            const i = this.getPaddedType(t),
                o = t.getTypeLength(i);
            return s.charAt(0) === "i" && (n = Int32Array), s.charAt(0) === "u" && (n = Uint32Array), this.value = new n(e * o), this.bufferCount = e, this.bufferType = i, this.updateBuffer(), super.setup(t)
        }
        element(t) {
            return new rm(this, Y(t))
        }
    }
    const he = (r, t) => new om(r, t);
    let Qn, jn;
    class Tt extends k {
        static get type() {
            return "ScreenNode"
        }
        constructor(t) {
            super(), this.scope = t, this.isViewportNode = !0
        }
        isCacheable() {
            return !1
        }
        generateNodeType() {
            return this.scope === Tt.VIEWPORT ? "vec4" : "vec2"
        }
        update({
            renderer: t
        }) {
            const e = t.getRenderTarget();
            this.scope === Tt.VIEWPORT ? e !== null ? jn.copy(e.viewport) : (t.getViewport(jn), jn.multiplyScalar(t.getPixelRatio())) : e !== null ? (Qn.width = e.width, Qn.height = e.height) : t.getDrawingBufferSize(Qn)
        }
        setup() {
            const t = this.scope;
            let e = null;
            t === Tt.SIZE ? e = Z(Qn || (Qn = new j)).setGroup(G) : t === Tt.VIEWPORT ? e = Z(jn || (jn = new oe)).setGroup(G) : e = ft(dn.div(Fl));
            let s = nt.NONE;
            return (this.scope === Tt.SIZE || this.scope === Tt.VIEWPORT) && (s = nt.RENDER), this.updateType = s, e
        }
        generate(t) {
            if (this.scope === Tt.COORDINATE) {
                let e = t.getFragCoord();
                if (t.isFlipY()) {
                    const s = t.getNodeProperties(Fl).outputNode.build(t);
                    e = `${t.getType("vec2")}( ${e}.x, ${s}.y - ${e}.y )`
                }
                return e
            }
            return super.generate(t)
        }
    }
    Tt.COORDINATE = "coordinate", Tt.VIEWPORT = "viewport", Tt.SIZE = "size", Tt.UV = "uv";
    const am = Z(1).setGroup(G).onRenderUpdate(({
            renderer: r
        }) => r.getPixelRatio()),
        ko = W(Tt, Tt.UV),
        Fl = W(Tt, Tt.SIZE),
        dn = W(Tt, Tt.COORDINATE),
        ti = W(Tt, Tt.VIEWPORT);
    ti.zw, ti.xy;
    const Pl = new WeakMap;

    function tr(r, t, e, s) {
        let n = Pl.get(r);
        n === void 0 && (n = new Map, Pl.set(r, n));
        const i = e + ":" + t.cameras.length;
        let o = n.get(i);
        return o === void 0 && (o = s(t), n.set(i, o)), o
    }
    let Uo = null,
        Wo = null,
        Ho = null,
        qo = null;
    const er = Z(0, "uint").setName("u_cameraIndex").setGroup(Co("cameraIndex")).toVarying("v_cameraIndex"),
        Ps = Z("float").setName("cameraNear").setGroup(G).onRenderUpdate(({
            camera: r
        }) => r.near),
        Es = Z("float").setName("cameraFar").setGroup(G).onRenderUpdate(({
            camera: r
        }) => r.far),
        ms = O(({
            camera: r,
            renderer: t
        }) => {
            let e;
            return r.isArrayCamera && r.cameras.length > 0 ? e = tr(t, r, "cameraProjectionMatrices", n => {
                const i = n.cameras.map(o => o.projectionMatrix);
                return he(i).setGroup(G).setName("cameraProjectionMatrices").onRenderUpdate(({
                    camera: o
                }, a) => {
                    for (let c = 0; c < o.cameras.length; c++) a.array[c] = o.cameras[c].projectionMatrix
                })
            }).element(r.isMultiViewCamera ? Kn("gl_ViewID_OVR") : er) : (Uo === null && (Uo = Z(r.projectionMatrix).setName("cameraProjectionMatrix").setGroup(G).onRenderUpdate(({
                camera: s
            }) => s.projectionMatrix)), e = Uo), e
        }).once()(),
        cm = O(({
            camera: r,
            renderer: t
        }) => {
            let e;
            return r.isArrayCamera && r.cameras.length > 0 ? e = tr(t, r, "cameraProjectionMatricesInverse", n => {
                const i = n.cameras.map(o => o.projectionMatrixInverse);
                return he(i).setGroup(G).setName("cameraProjectionMatricesInverse").onRenderUpdate(({
                    camera: o
                }, a) => {
                    for (let c = 0; c < o.cameras.length; c++) a.array[c] = o.cameras[c].projectionMatrixInverse
                })
            }).element(r.isMultiViewCamera ? Kn("gl_ViewID_OVR") : er) : (Wo === null && (Wo = Z(r.projectionMatrixInverse).setName("cameraProjectionMatrixInverse").setGroup(G).onRenderUpdate(({
                camera: s
            }) => s.projectionMatrixInverse)), e = Wo), e
        }).once()(),
        Rs = O(({
            camera: r,
            renderer: t
        }) => {
            let e;
            return r.isArrayCamera && r.cameras.length > 0 ? e = tr(t, r, "cameraViewMatrices", n => {
                const i = n.cameras.map(o => o.matrixWorldInverse);
                return he(i).setGroup(G).setName("cameraViewMatrices").onRenderUpdate(({
                    camera: o
                }, a) => {
                    for (let c = 0; c < o.cameras.length; c++) a.array[c] = o.cameras[c].matrixWorldInverse
                })
            }).element(r.isMultiViewCamera ? Kn("gl_ViewID_OVR") : er) : (Ho === null && (Ho = Z(r.matrixWorldInverse).setName("cameraViewMatrix").setGroup(G).onRenderUpdate(({
                camera: s
            }) => s.matrixWorldInverse)), e = Ho), e
        }).once()(),
        Go = O(({
            camera: r,
            renderer: t
        }) => {
            let e;
            return r.isArrayCamera && r.cameras.length > 0 ? e = tr(t, r, "cameraWorldMatrices", n => {
                const i = n.cameras.map(o => o.matrixWorld);
                return he(i).setGroup(G).setName("cameraWorldMatrices").onRenderUpdate(({
                    camera: o
                }, a) => {
                    for (let c = 0; c < o.cameras.length; c++) a.array[c] = o.cameras[c].matrixWorld
                })
            }).element(r.isMultiViewCamera ? Kn("gl_ViewID_OVR") : er) : (qo === null && (qo = Z(r.matrixWorld).setName("cameraWorldMatrix").setGroup(G).onRenderUpdate(({
                camera: s
            }) => s.matrixWorld)), e = qo), e
        }).once()();
    class ue extends at {
        static get type() {
            return "ModelNode"
        }
        constructor(t) {
            super(t)
        }
        update(t) {
            this.object3d = t.object, super.update(t)
        }
    }
    ue.DIRECTION;
    const $o = W(ue, ue.WORLD_MATRIX);
    ue.POSITION, ue.SCALE, ue.VIEW_POSITION, ue.RADIUS;
    const lm = Z(new $t).onObjectUpdate(({
            object: r
        }, t) => t.value.getNormalMatrix(r.matrixWorld)),
        sr = O(r => r.context.modelViewMatrix || hm).once()().toVar("modelViewMatrix"),
        hm = Rs.mul($o),
        um = O(r => r.shaderStage !== "fragment" ? (Ms("TSL: `clipSpace` is only available in fragment stage."), Q()) : r.context.clipSpace.toVarying("v_clipSpace")).once()(),
        se = Re("position", "vec3"),
        Ht = se.toVarying("positionLocal"),
        pn = se.toVarying("positionPrevious"),
        Xo = O(r => $o.mul(Ht).xyz.toVarying(r.getSubBuildProperty("v_positionWorld")), "vec3").once(["POSITION"])(),
        qt = O(r => {
            if (r.shaderStage === "fragment" && r.material.vertexNode) {
                const t = cm.mul(um);
                return t.xyz.div(t.w).toVar("positionView")
            }
            return r.context.setupPositionView().toVarying("v_positionView")
        }, "vec3").once(["POSITION", "VERTEX"])(),
        El = O(r => {
            let t;
            return r.camera.isOrthographicCamera ? t = H(0, 0, 1) : t = qt.negate().toVarying("v_positionViewDirection").normalize(), t.toVar("positionViewDirection")
        }, "vec3").once(["POSITION"])(),
        ei = (r = 0) => Re("uv" + (r > 0 ? r : ""), "vec2"),
        Rl = O(([r = ei()]) => {
            const t = r.x.sub(.5).mul(Math.PI * 2),
                e = r.y.sub(.5).mul(Math.PI),
                s = e.cos(),
                n = s.mul(t.cos()),
                i = e.sin(),
                o = s.mul(t.sin());
            return H(n, i, o)
        });
    class dm extends k {
        static get type() {
            return "FrontFacingNode"
        }
        constructor() {
            super("bool"), this.isFrontFacingNode = !0
        }
        isCacheable() {
            return !1
        }
        generate(t) {
            if (t.shaderStage !== "fragment") return "true";
            const {
                material: e
            } = t;
            return e.side === 1 ? "false" : t.getFrontFacing()
        }
    }
    const Il = D(W(dm)).mul(2).sub(1),
        nr = O(([r], {
            material: t
        }) => {
            const e = t.side;
            return e === 1 ? r = r.mul(-1) : e === 2 && (r = r.mul(Il)), r
        }),
        pm = Re("normal", "vec3"),
        Ie = O(r => r.geometry.hasAttribute("normal") === !1 ? (tt('TSL: Vertex attribute "normal" not found on geometry.'), H(0, 1, 0)) : pm, "vec3").once()().toVar("normalLocal"),
        fm = qt.dFdx().cross(qt.dFdy()).normalize().toVar("normalFlat"),
        mm = O(r => {
            let t;
            return r.isFlatShading() ? t = fm : t = Ll(Ie).toVarying("v_normalViewGeometry").normalize(), t
        }, "vec3").once()().toVar("normalViewGeometry"),
        Be = O(r => {
            let t;
            return r.subBuildFn === "NORMAL" || r.subBuildFn === "VERTEX" ? (t = mm, r.isFlatShading() !== !0 && (t = nr(t))) : t = r.context.setupNormal().context({
                getUV: null,
                getTextureLevel: null
            }), t
        }, "vec3").once(["NORMAL", "VERTEX"])().toVar("normalView"),
        Yo = Be.transformNormalByInverseViewMatrix(Rs).toVar("normalWorld"),
        Bl = O(([r, t = $o]) => Ee(t).inverse().transpose().mul(r).normalize());
    P("transformNormal", Bl);
    const Ll = O(([r], t) => {
        const e = t.context.modelNormalViewMatrix;
        return e ? r.transformNormalByViewMatrix(e) : lm.mul(r).transformNormalByViewMatrix(Rs)
    });
    class gm extends Hn {
        static get type() {
            return "MaxMipLevelNode"
        }
        constructor(t) {
            super(0), this._textureNode = t, this.updateType = nt.FRAME
        }
        get textureNode() {
            return this._textureNode
        }
        get texture() {
            return this._textureNode.value
        }
        update() {
            const t = this.texture,
                e = t.images,
                s = e && e.length > 0 ? e[0] && e[0].image || e[0] : t.image;
            if (s && s.width !== void 0) {
                const {
                    width: n,
                    height: i
                } = s;
                this.value = Math.log2(Math.max(n, i))
            }
        }
    }
    const ym = Mt(gm).setParameterLength(1),
        Vl = r => H(r, qn(Bo(D(1).sub(Yn(r, r)))));
    class xm extends k {
        static get type() {
            return "TextureSizeNode"
        }
        constructor(t, e = null) {
            super("uvec2"), this.isTextureSizeNode = !0, this.textureNode = t, this.levelNode = e
        }
        isCacheable() {
            return !1
        }
        generate(t) {
            const e = this.textureNode.build(t, "property"),
                s = this.levelNode === null ? "0" : this.levelNode.build(t, "int"),
                n = t.generateTextureSize(this.textureNode.value, e, s);
            return t.format(n, this.getNodeType(t))
        }
    }
    const Is = Mt(xm).setParameterLength(1, 2),
        Ol = new kt;
    class ir extends Hn {
        static get type() {
            return "TextureNode"
        }
        constructor(t = Ol, e = null, s = null, n = null) {
            super(t), this.isTextureNode = !0, this.uvNode = e, this.levelNode = s, this.biasNode = n, this.compareNode = null, this.depthNode = null, this.gradNode = null, this.gatherNode = null, this.offsetNode = null, this.sampler = !0, this.updateMatrix = !1, this.referenceNode = null, this._mergeable = !0, this._value = t, this._matrixUniform = null, this._flipYUniform = null, this._samplerComparison = !1, this.setUpdateMatrix(e === null)
        }
        set mergeable(t) {
            this.referenceNode ? this.referenceNode.mergeable = t : this._mergeable = t
        }
        get mergeable() {
            return this.referenceNode ? this.referenceNode.mergeable : this._mergeable
        }
        set value(t) {
            this.referenceNode ? this.referenceNode.value = t : this._value = t
        }
        get value() {
            return this.referenceNode ? this.referenceNode.value : this._value
        }
        getUniformHash(t) {
            return this.referenceNode && !this.referenceNode.mergeable ? this.referenceNode.getHash(t) : this._mergeable ? this.value.uuid : this.getHash(t)
        }
        customCacheKey() {
            const {
                type: t,
                minFilter: e,
                magFilter: s
            } = this.value;
            return wo(this.id, t, e, s)
        }
        generateNodeType() {
            return this.gatherNode !== null ? "vec4" : md(this.value)
        }
        getInputType() {
            return "texture"
        }
        getDefaultUV() {
            return ei(this.value.channel)
        }
        updateReference() {
            return this.value
        }
        getTransformedUV(t) {
            return this._getMatrixUniform().mul(H(t, 1)).xy
        }
        _getTransformedGradient(t) {
            return this._getMatrixUniform().mul(H(t, 0)).xy
        }
        _getMatrixUniform() {
            const t = this.getBase();
            return t._matrixUniform === null && (t._matrixUniform = Z(t.value.matrix).onObjectUpdate(() => {
                const e = t.value;
                return e.matrixAutoUpdate === !0 && e.updateMatrix(), e.matrix
            })), t._matrixUniform
        }
        setUpdateMatrix(t) {
            return this.updateMatrix = t, this
        }
        setupUV(t, e) {
            if (t.isFlipY()) {
                const s = this.getBase();
                s._flipYUniform === null && (s._flipYUniform = Z(!1).onObjectUpdate(() => {
                    const n = s.value;
                    return n.image instanceof ImageBitmap && n.flipY === !0 || n.isRenderTargetTexture === !0 || n.isFramebufferTexture === !0 || n.isDepthTexture === !0
                })), e = e.toVar(), this.sampler ? e = s._flipYUniform.select(e.flipY(), e) : e = s._flipYUniform.select(e.setY(ct(Is(this, this.levelNode).y).sub(ct(e.y)).sub(1)), e)
            }
            return e
        }
        setup(t) {
            const e = t.getNodeProperties(this);
            e.referenceNode = this.referenceNode;
            const s = this.value;
            if (!s || s.isTexture !== !0) throw new ul("THREE.TSL: `texture( value )` function expects a valid instance of THREE.Texture().", this.stackTrace);
            const n = O(() => {
                let h = this.uvNode;
                return (h === null || t.context.forceUVContext === !0) && t.context.getUV && (h = t.context.getUV(this, t)), h || (h = this.getDefaultUV()), this.updateMatrix === !0 && (h = this.getTransformedUV(h)), h = this.setupUV(t, h), h
            })();
            let i = this.levelNode;
            i === null && t.context.getTextureLevel && (i = t.context.getTextureLevel(this));
            let o = null,
                a = null;
            if (this.compareNode !== null)
                if (t.renderer.hasCompatibility(sc.TEXTURE_COMPARE)) o = this.compareNode;
                else {
                    const h = s.compareFunction;
                    h === null || h === 513 || h === 515 || h === 516 || h === 518 ? a = this.compareNode : (o = this.compareNode, Ms('TSL: Only "LessCompare", "LessEqualCompare", "GreaterCompare" and "GreaterEqualCompare" are supported for depth texture comparison fallback.'))
                } let c = this.gradNode;
            if (c === null && this.uvNode === null && i === null && this.biasNode === null && this.sampler === !0 && t.context.getTextureGradient) {
                const h = t.context.getTextureGradient(this, t);
                h && (c = this.updateMatrix === !0 ? h.map(l => this._getTransformedGradient(l)) : h)
            }
            e.uvNode = n, e.levelNode = i, e.biasNode = this.biasNode, e.compareNode = o, e.compareStepNode = a, e.gradNode = c, e.gatherNode = this.gatherNode, e.depthNode = this.depthNode, e.offsetNode = this.offsetNode
        }
        generateUV(t, e) {
            return e.build(t, this.sampler === !0 ? "vec2" : "ivec2")
        }
        generateOffset(t, e) {
            return e.build(t, "ivec2")
        }
        generateSnippet(t, e, s, n, i, o, a, c, h, l, d) {
            const u = this.value;
            let p;
            return i ? p = t.generateTextureBias(u, e, s, i, o, l) : c ? p = t.generateTextureGrad(u, e, s, c, o, l) : h ? a ? p = t.generateTextureGatherCompare(u, e, s, a, o, l, d) : p = t.generateTextureGather(u, e, s, h, o, l, d) : a ? p = t.generateTextureCompare(u, e, s, a, o, l) : this.sampler === !1 ? p = t.generateTextureLoad(u, e, s, n, o, l) : n ? p = t.generateTextureLevel(u, e, s, n, o, l) : p = t.generateTexture(u, e, s, o, l), p
        }
        generate(t, e) {
            const s = this.value,
                n = t.getNodeProperties(this),
                i = super.generate(t, "property");
            if ((e === "samplerComparison" || n.compareNode !== null) && (this.getSharedNode(t)._samplerComparison = !0), /^sampler/.test(e)) return i + "_sampler";
            if (t.isReference(e)) return i;
            {
                const o = t.getDataFromNode(this),
                    a = this.getNodeType(t);
                let c = o.propertyName;
                if (c === void 0) {
                    const {
                        uvNode: l,
                        levelNode: d,
                        biasNode: u,
                        compareNode: p,
                        compareStepNode: f,
                        depthNode: m,
                        gradNode: y,
                        gatherNode: x,
                        offsetNode: g
                    } = n, w = this.generateUV(t, l), M = d ? d.build(t, "float") : null, T = u ? u.build(t, "float") : null, N = m ? m.build(t, "int") : null, v = p ? p.build(t, "float") : null, A = f ? f.build(t, "float") : null, z = y ? [y[0].build(t, "vec2"), y[1].build(t, "vec2")] : null, C = x ? x.build(t, "int") : null, F = g ? this.generateOffset(t, g) : null, _ = this.getBase()._flipYUniform, R = _ ? _.build(t, "bool") : null;
                    let I = N;
                    I === null && s.isArrayTexture && this.isTexture3DNode !== !0 && (I = "0");
                    const L = t.getVarFromNode(this);
                    c = t.getPropertyName(L);
                    let U = this.generateSnippet(t, i, w, M, T, I, v, z, C, F, R),
                        et;
                    if (s.isDepthTexture === !0 && C === null ? et = "float" : et = s.type === 1014 ? "uvec4" : s.type === 1013 ? "ivec4" : "vec4", U = t.format(U, et, a), A !== null) {
                        const B = s.compareFunction;
                        B === 516 || B === 518 ? U = Xn(fs(U, a), fs(A, "float")).build(t, a) : U = Xn(fs(A, "float"), fs(U, a)).build(t, a)
                    }
                    t.addLineFlowCode(`${c} = ${U}`, this), o.snippet = U, o.propertyName = c
                }
                let h = c;
                return t.needsToWorkingColorSpace(s) && (h = gl(fs(h, a), s.colorSpace).setup(t).build(t, a)), t.format(h, a, e)
            }
        }
        setSampler(t) {
            return this.sampler = t, this
        }
        getSampler() {
            return this.sampler
        }
        sample(t) {
            const e = this.clone();
            return e.uvNode = Y(t), e.referenceNode = this.getBase(), e
        }
        load(t) {
            return this.sample(t).setSampler(!1)
        }
        blur(t) {
            const e = this.clone();
            e.biasNode = Y(t).mul(ym(e)), e.referenceNode = this.getBase();
            const s = e.value;
            return e.generateMipmaps === !1 && (s && s.generateMipmaps === !1 || s.minFilter === 1003 || s.magFilter === 1003) && (tt("TSL: texture().blur() requires mipmaps and sampling. Use .generateMipmaps=true and .minFilter/.magFilter=THREE.LinearFilter in the Texture."), e.biasNode = null), e
        }
        level(t) {
            const e = this.clone();
            return e.levelNode = Y(t), e.referenceNode = this.getBase(), e
        }
        size(t) {
            return Is(this, t)
        }
        bias(t) {
            const e = this.clone();
            return e.biasNode = Y(t), e.referenceNode = this.getBase(), e
        }
        getBase() {
            return this.referenceNode ? this.referenceNode.getBase() : this
        }
        compare(t) {
            const e = this.clone();
            return e.compareNode = Y(t), e.referenceNode = this.getBase(), e
        }
        grad(t, e) {
            const s = this.clone();
            return s.gradNode = [Y(t), Y(e)], s.referenceNode = this.getBase(), s
        }
        gather(t = 0) {
            const e = this.clone();
            return e.gatherNode = Y(t), e.referenceNode = this.getBase(), e
        }
        isSampleCompare() {
            return this.compareNode !== null || this._samplerComparison === !0
        }
        depth(t) {
            const e = this.clone();
            return e.depthNode = Y(t), e.referenceNode = this.getBase(), e
        }
        offset(t) {
            const e = this.clone();
            return e.offsetNode = Y(t), e.referenceNode = this.getBase(), e
        }
        serialize(t) {
            super.serialize(t), t.value = this.value.toJSON(t.meta).uuid, t.sampler = this.sampler, t.updateMatrix = this.updateMatrix
        }
        deserialize(t) {
            super.deserialize(t), this.value = t.meta.textures[t.value], this.sampler = t.sampler, this.updateMatrix = t.updateMatrix
        }
        clone() {
            const t = new this.constructor(this.value, this.uvNode, this.levelNode, this.biasNode);
            return t.sampler = this.sampler, t.depthNode = this.depthNode, t.compareNode = this.compareNode, t.gradNode = this.gradNode, t.gatherNode = this.gatherNode, t.offsetNode = this.offsetNode, t
        }
    }
    const wm = Mt(ir).setParameterLength(1, 4).setName("texture"),
        Pt = (r = Ol, t = null, e = null, s = null) => {
            let n;
            return r && r.isTextureNode === !0 ? (n = r.clone(), n.referenceNode = r.getBase(), t !== null && (n.uvNode = Y(t)), e !== null && (n.levelNode = Y(e)), s !== null && (n.biasNode = Y(s))) : n = wm(r, t, e, s), n
        },
        Ne = (...r) => Pt(...r).setSampler(!1),
        Bs = new j;
    class Mm extends ir {
        static get type() {
            return "ViewportTextureNode"
        }
        constructor(t = ko, e = null, s = null) {
            let n = null;
            s === null ? (n = new sd, n.minFilter = 1008, s = n) : n = s, super(s, t, e), this.generateMipmaps = !1, this.defaultFramebuffer = n, this.isOutputTextureNode = !0, this.updateBeforeType = nt.RENDER, this._cacheTextures = new WeakMap
        }
        getTextureForReference(t = null) {
            let e, s;
            if (this.referenceNode ? (e = this.referenceNode.defaultFramebuffer, s = this.referenceNode._cacheTextures) : (e = this.defaultFramebuffer, s = this._cacheTextures), t === null) return e;
            if (s.has(t) === !1) {
                const n = e.clone();
                s.set(t, n)
            }
            return s.get(t)
        }
        updateReference(t) {
            const e = t.renderer,
                s = e.getRenderTarget(),
                n = e.getCanvasTarget(),
                i = s || n;
            return this.value = this.getTextureForReference(i), this.value
        }
        updateBefore(t) {
            const e = t.renderer,
                s = e.getRenderTarget(),
                n = e.getCanvasTarget(),
                i = s || n;
            i === null ? e.getDrawingBufferSize(Bs) : i.getDrawingBufferSize ? i.getDrawingBufferSize(Bs) : Bs.set(i.width, i.height);
            const o = this.getTextureForReference(i);
            (o.image.width !== Bs.width || o.image.height !== Bs.height) && (o.image.width = Bs.width, o.image.height = Bs.height, o.needsUpdate = !0);
            const a = o.generateMipmaps;
            o.generateMipmaps = this.generateMipmaps, e.copyFramebufferToTexture(o), o.generateMipmaps = a
        }
        clone() {
            const t = new this.constructor(this.uvNode, this.levelNode, this.value);
            return t.generateMipmaps = this.generateMipmaps, t
        }
    }
    let Jo = null;
    class Tm extends Mm {
        static get type() {
            return "ViewportDepthTextureNode"
        }
        constructor(t = ko, e = null, s = null) {
            s === null && (Jo === null && (Jo = new Di), s = Jo), super(t, e, s)
        }
    }
    const Sm = Mt(Tm).setParameterLength(0, 3);
    class Yt extends k {
        static get type() {
            return "ViewportDepthNode"
        }
        constructor(t, e = null) {
            super("float"), this.scope = t, this.valueNode = e, this.isViewportDepthNode = !0
        }
        isCacheable() {
            return !1
        }
        generate(t) {
            const {
                scope: e
            } = this;
            return e === Yt.DEPTH_BASE ? t.getFragDepth() : super.generate(t)
        }
        setup({
            camera: t
        }) {
            const {
                scope: e
            } = this, s = this.valueNode;
            let n = null;
            if (e === Yt.DEPTH_BASE) s !== null && (n = kl().assign(s));
            else if (e === Yt.DEPTH) t.isOrthographicCamera !== !0 ? n = Am(qt.z, Ps, Es) : n = si(qt.z, Ps, Es);
            else if (e === Yt.LINEAR_DEPTH)
                if (s !== null)
                    if (t.isOrthographicCamera !== !0) {
                        const i = Dl(s, Ps, Es);
                        n = si(i, Ps, Es)
                    } else n = s;
            else n = si(qt.z, Ps, Es);
            return n
        }
    }
    Yt.DEPTH_BASE = "depthBase", Yt.DEPTH = "depth", Yt.LINEAR_DEPTH = "linearDepth";
    const si = (r, t, e) => r.add(t).div(t.sub(e)),
        Nm = O(([r, t, e], s) => s.renderer.reversedDepthBuffer === !0 ? e.sub(t).mul(r).sub(e) : t.sub(e).mul(r).sub(t)),
        Am = (r, t, e) => t.add(r).mul(e).div(e.sub(t).mul(r)),
        Dl = O(([r, t, e], s) => s.renderer.reversedDepthBuffer === !0 ? t.mul(e).div(t.sub(e).mul(r).sub(t)) : t.mul(e).div(e.sub(t).mul(r).sub(e))),
        Zo = (r, t, e) => {
            t = t.max(Fp).toVar();
            const s = ln(r.negate().div(t)),
                n = ln(e.div(t));
            return s.div(n)
        },
        kl = Mt(Yt, Yt.DEPTH_BASE),
        Ul = W(Yt, Yt.DEPTH),
        vm = Mt(Yt, Yt.LINEAR_DEPTH).setParameterLength(0, 1);
    Sm(), Ul.assign = r => kl(r), new ot;
    const bm = new Eu;
    ko.flipX(), bm.depthTexture = new Di(1, 1);
    const zm = Z(0).onReference(({
            material: r
        }) => r).onObjectUpdate(({
            material: r
        }) => r.refractionRatio),
        Cm = El.negate().reflect(Be),
        _m = El.negate().refract(Be, zm),
        Fm = Cm.transformDirection(Go).toVar("reflectVector"),
        Pm = _m.transformDirection(Go).toVar("refractVector"),
        Em = new nd;
    class Rm extends ir {
        static get type() {
            return "CubeTextureNode"
        }
        constructor(t, e = null, s = null, n = null) {
            super(t, e, s, n), this.isCubeTextureNode = !0
        }
        getInputType() {
            return this.value.isDepthTexture === !0 ? "cubeDepthTexture" : "cubeTexture"
        }
        getDefaultUV() {
            const t = this.value;
            return t.mapping === 301 ? Fm : t.mapping === 302 ? Pm : (it('CubeTextureNode: Mapping "%s" not supported.', t.mapping), H(0, 0, 0))
        }
        setUpdateMatrix() {}
        setupUV(t, e) {
            const s = this.value;
            return (t.renderer.coordinateSystem === 2001 || !s.isRenderTargetTexture && !s.isDepthTexture) && (e = H(e.x.negate(), e.yz)), e
        }
        generateUV(t, e) {
            return e.build(t, this.sampler === !0 ? "vec3" : "ivec3")
        }
    }
    const Im = Mt(Rm).setParameterLength(1, 4).setName("cubeTexture"),
        fn = (r = Em, t = null, e = null, s = null) => {
            let n;
            return r && r.isCubeTextureNode === !0 ? (n = r.clone(), n.referenceNode = r, t !== null && (n.uvNode = Y(t)), e !== null && (n.levelNode = Y(e)), s !== null && (n.biasNode = Y(s))) : n = Im(r, t, e, s), n
        };
    class Ko extends k {
        static get type() {
            return "ReferenceNode"
        }
        constructor(t, e, s = null, n = null) {
            super(), this.property = t, this.uniformType = e, this.object = s, this.count = n, this.properties = t.split("."), this.reference = s, this.node = null, this.group = null, this.name = null, this.updateType = nt.OBJECT
        }
        isCacheable() {
            return !1
        }
        element(t) {
            return new yl(this, Y(t))
        }
        setGroup(t) {
            return this.group = t, this
        }
        setName(t) {
            return this.name = t, this
        }
        label(t) {
            return tt('TSL: "label()" has been deprecated. Use "setName()" instead.'), this.setName(t)
        }
        setNodeType(t) {
            let e = null;
            this.count !== null ? e = _l(null, t, this.count) : Array.isArray(this.getValueFromReference()) ? (e = he(null, t), e.updateType = nt.OBJECT) : t === "texture" ? e = Pt(null) : t === "cubeTexture" ? e = fn(null) : e = Z(null, t), this.group !== null && e.setGroup(this.group), this.name !== null && e.setName(this.name), this.node = e
        }
        generateNodeType(t) {
            return this.node === null && (this.updateReference(t), this.updateValue()), this.node.getNodeType(t)
        }
        getValueFromReference(t = this.reference) {
            const {
                properties: e
            } = this;
            let s = t[e[0]];
            for (let n = 1; n < e.length; n++) s = s[e[n]];
            return s
        }
        updateReference(t) {
            return this.reference = this.object !== null ? this.object : t.object, this.reference
        }
        setup() {
            return this.updateValue(), this.node
        }
        update() {
            this.updateValue()
        }
        updateValue() {
            this.node === null && this.setNodeType(this.uniformType);
            const t = this.getValueFromReference();
            Array.isArray(t) ? this.node.array = t : this.node.value = t
        }
    }
    const St = (r, t, e) => new Ko(r, t, e),
        Wl = (r, t, e, s) => new Ko(r, t, s, e);
    class Bm extends Ko {
        static get type() {
            return "MaterialReferenceNode"
        }
        constructor(t, e, s = null) {
            super(t, e, s), this.material = s, this.isMaterialReferenceNode = !0
        }
        updateReference(t) {
            return this.reference = this.material !== null ? this.material : t.material, this.reference
        }
    }
    const mn = (r, t, e = null) => new Bm(r, t, e),
        Hl = ei(),
        Lm = qt.dFdx(),
        Vm = qt.dFdy(),
        ql = Hl.dFdx(),
        Gl = Hl.dFdy(),
        $l = Be,
        Xl = Vm.cross($l),
        Yl = $l.cross(Lm),
        Qo = Xl.mul(ql.x).add(Yl.mul(Gl.x)),
        jo = Xl.mul(ql.y).add(Yl.mul(Gl.y)),
        Jl = Qo.dot(Qo).max(jo.dot(jo)),
        Zl = Jl.equal(0).select(0, Jl.inverseSqrt()),
        Om = Qo.mul(Zl).toVar("tangentViewFrame"),
        Dm = jo.mul(Zl).toVar("bitangentViewFrame"),
        Kl = Re("tangent", "vec4"),
        rr = Kl.xyz.toVar("tangentLocal"),
        Ql = O(r => {
            let t;
            return r.subBuildFn === "VERTEX" || r.geometry.hasAttribute("tangent") ? t = sr.mul(Q(rr, 0)).xyz.toVarying("v_tangentView").normalize() : t = Om, r.isFlatShading() !== !0 && (t = nr(t)), t
        }, "vec3").once(["NORMAL", "VERTEX"])().toVar("tangentView"),
        km = O(([r, t], e) => {
            let s = r.mul(Kl.w).xyz;
            return e.subBuildFn === "NORMAL" && e.isFlatShading() !== !0 && (s = s.toVarying(t)), s
        }).once(["NORMAL"]),
        Um = Ee(Ql, O(r => {
            let t;
            return r.subBuildFn === "VERTEX" || r.geometry.hasAttribute("tangent") ? t = km(Be.cross(Ql), "v_bitangentView").normalize() : t = Dm, r.isFlatShading() !== !0 && (t = nr(t)), t
        }, "vec3").once(["NORMAL", "VERTEX"])().toVar("bitangentView"), Be).toVar("TBNViewMatrix");
    class Wm extends k {
        static get type() {
            return "NormalMapNode"
        }
        constructor(t, e = null) {
            super("vec3"), this.node = t, this.scaleNode = e, this.normalMapType = 0, this.unpackNormalMode = Or
        }
        setup(t) {
            const {
                normalMapType: e,
                scaleNode: s,
                unpackNormalMode: n
            } = this;
            let i = this.node.mul(2).sub(1);
            if (e === 0 ? n === ec ? i = Vl(i.xy) : n === vu ? i = Vl(i.yw) : n !== Or && it(`THREE.NodeMaterial: Unexpected unpack normal mode: ${n}`) : n !== Or && it(`THREE.NodeMaterial: Normal map type '${e}' is not compatible with unpack normal mode '${n}'`), s !== null) {
                let a = s;
                t.isFlatShading() === !0 && (a = nr(a)), i = H(i.xy.mul(a), i.z)
            }
            let o = null;
            return e === 1 ? o = Ll(i) : e === 0 ? o = Um.mul(i).normalize() : (it(`NodeMaterial: Unsupported normal map type: ${e}`), o = Be), o
        }
    }
    const jl = Mt(Wm).setParameterLength(1, 2),
        Hm = O(({
            textureNode: r,
            bumpScale: t
        }) => {
            const e = n => r.isolate().context({
                    getUV: i => n(i.uvNode || ei()),
                    forceUVContext: !0
                }),
                s = D(e(n => n));
            return ft(D(e(n => n.add(n.dFdx()))).sub(s), D(e(n => n.add(n.dFdy()))).sub(s)).mul(t)
        }),
        qm = O(r => {
            const {
                surf_pos: t,
                surf_norm: e,
                dHdxy: s
            } = r, n = t.dFdx().normalize(), i = t.dFdy().normalize(), o = e, a = i.cross(o), c = o.cross(n), h = n.dot(a).mul(Il), l = h.sign().mul(s.x.mul(a).add(s.y.mul(c)));
            return h.abs().mul(e).sub(l).normalize()
        });
    class Gm extends k {
        static get type() {
            return "BumpMapNode"
        }
        constructor(t, e = null, s = Be) {
            super("vec3"), this.textureNode = t, this.scaleNode = e, this.normalNode = s
        }
        setup(t) {
            if (t.material.wireframe === !0) return this.normalNode;
            const e = this.scaleNode !== null ? this.scaleNode : 1,
                s = Hm({
                    textureNode: this.textureNode,
                    bumpScale: e
                });
            return qm({
                surf_pos: qt,
                surf_norm: this.normalNode,
                dHdxy: s
            })
        }
    }
    const $m = Mt(Gm).setParameterLength(1, 3),
        th = new Map;
    class E extends k {
        static get type() {
            return "MaterialNode"
        }
        constructor(t) {
            super(), this.scope = t
        }
        isCacheable() {
            return !1
        }
        getCache(t, e) {
            let s = th.get(t);
            return s === void 0 && (s = mn(t, e), th.set(t, s)), s
        }
        getFloat(t) {
            return this.getCache(t, "float")
        }
        getColor(t) {
            return this.getCache(t, "color")
        }
        getTexture(t) {
            return this.getCache(t === "map" ? "map" : t + "Map", "texture")
        }
        setup(t) {
            const e = t.context.material,
                s = this.scope;
            let n = null;
            if (s === E.COLOR) {
                const i = e.color !== void 0 ? this.getColor(s) : H();
                e.map && e.map.isTexture === !0 ? n = i.mul(this.getTexture("map")) : n = i
            } else if (s === E.OPACITY) {
                const i = this.getFloat(s);
                e.alphaMap && e.alphaMap.isTexture === !0 ? n = i.mul(this.getTexture("alpha")) : n = i
            } else if (s === E.SPECULAR_STRENGTH) e.specularMap && e.specularMap.isTexture === !0 ? n = this.getTexture("specular").r : n = D(1);
            else if (s === E.SPECULAR_INTENSITY) {
                const i = this.getFloat(s);
                e.specularIntensityMap && e.specularIntensityMap.isTexture === !0 ? n = i.mul(this.getTexture(s).a) : n = i
            } else if (s === E.SPECULAR_COLOR) {
                const i = this.getColor(s);
                e.specularColorMap && e.specularColorMap.isTexture === !0 ? n = i.mul(this.getTexture(s).rgb) : n = i
            } else if (s === E.ROUGHNESS) {
                const i = this.getFloat(s);
                e.roughnessMap && e.roughnessMap.isTexture === !0 ? n = i.mul(this.getTexture(s).g) : n = i
            } else if (s === E.DIFFUSE_ROUGHNESS) {
                const i = this.getFloat(s);
                e.diffuseRoughnessMap && e.diffuseRoughnessMap.isTexture === !0 ? n = i.mul(this.getTexture(s).r) : n = i
            } else if (s === E.METALNESS) {
                const i = this.getFloat(s);
                e.metalnessMap && e.metalnessMap.isTexture === !0 ? n = i.mul(this.getTexture(s).b) : n = i
            } else if (s === E.EMISSIVE) {
                const i = this.getFloat("emissiveIntensity"),
                    o = this.getColor(s).mul(i);
                e.emissiveMap && e.emissiveMap.isTexture === !0 ? n = o.mul(this.getTexture(s)) : n = o
            } else if (s === E.NORMAL) e.normalMap ? (n = jl(this.getTexture("normal"), this.getCache("normalScale", "vec2")), n.normalMapType = e.normalMapType, (e.normalMap.format == 1030 || e.normalMap.format == 36285 || e.normalMap.format == 37490) && (n.unpackNormalMode = ec)) : e.bumpMap ? n = $m(this.getTexture("bump").r, this.getFloat("bumpScale")) : n = Be;
            else if (s === E.CLEARCOAT) {
                const i = this.getFloat(s);
                e.clearcoatMap && e.clearcoatMap.isTexture === !0 ? n = i.mul(this.getTexture(s).r) : n = i
            } else if (s === E.CLEARCOAT_ROUGHNESS) {
                const i = this.getFloat(s);
                e.clearcoatRoughnessMap && e.clearcoatRoughnessMap.isTexture === !0 ? n = i.mul(this.getTexture(s).g) : n = i
            } else if (s === E.CLEARCOAT_NORMAL) e.clearcoatNormalMap ? n = jl(this.getTexture(s), this.getCache(s + "Scale", "vec2")) : n = Be;
            else if (s === E.SHEEN) {
                const i = this.getColor("sheenColor").mul(this.getFloat("sheen"));
                e.sheenColorMap && e.sheenColorMap.isTexture === !0 ? n = i.mul(this.getTexture("sheenColor").rgb) : n = i
            } else if (s === E.SHEEN_ROUGHNESS) {
                const i = this.getFloat(s);
                e.sheenRoughnessMap && e.sheenRoughnessMap.isTexture === !0 ? n = i.mul(this.getTexture(s).a) : n = i, n = n.clamp(1e-4, 1)
            } else if (s === E.ANISOTROPY)
                if (e.anisotropyMap && e.anisotropyMap.isTexture === !0) {
                    const i = this.getTexture(s);
                    n = Jc(ni.x, ni.y, ni.y.negate(), ni.x).mul(i.rg.mul(2).sub(ft(1)).normalize().mul(i.b))
                } else n = ni;
            else if (s === E.IRIDESCENCE_THICKNESS) {
                const i = this.getFloat("iridescenceThicknessMaximum");
                if (e.iridescenceThicknessMap) {
                    const o = this.getFloat("iridescenceThicknessMinimum");
                    n = i.sub(o).mul(this.getTexture(s).g).add(o)
                } else n = i
            } else if (s === E.TRANSMISSION) {
                const i = this.getFloat(s);
                e.transmissionMap ? n = i.mul(this.getTexture(s).r) : n = i
            } else if (s === E.THICKNESS) {
                const i = this.getFloat(s);
                e.thicknessMap ? n = i.mul(this.getTexture(s).g) : n = i
            } else if (s === E.IOR) n = this.getFloat(s);
            else if (s === E.LIGHT_MAP) e.lightMap ? n = this.getTexture(s).rgb.mul(this.getFloat("lightMapIntensity")) : n = H(0);
            else if (s === E.AO) e.aoMap ? n = this.getTexture(s).r.sub(1).mul(this.getFloat("aoMapIntensity")).add(1) : n = D(1);
            else if (s === E.LINE_DASH_OFFSET) n = e.dashOffset ? this.getFloat(s) : D(0);
            else {
                const i = this.getNodeType(t);
                n = this.getCache(s, i)
            }
            return n
        }
    }
    E.ALPHA_TEST = "alphaTest", E.COLOR = "color", E.OPACITY = "opacity", E.SHININESS = "shininess", E.SPECULAR = "specular", E.SPECULAR_STRENGTH = "specularStrength", E.SPECULAR_INTENSITY = "specularIntensity", E.SPECULAR_COLOR = "specularColor", E.REFLECTIVITY = "reflectivity", E.ROUGHNESS = "roughness", E.DIFFUSE_ROUGHNESS = "diffuseRoughness", E.METALNESS = "metalness", E.NORMAL = "normal", E.CLEARCOAT = "clearcoat", E.CLEARCOAT_ROUGHNESS = "clearcoatRoughness", E.CLEARCOAT_NORMAL = "clearcoatNormal", E.EMISSIVE = "emissive", E.ROTATION = "rotation", E.SHEEN = "sheen", E.SHEEN_ROUGHNESS = "sheenRoughness", E.ANISOTROPY = "anisotropy", E.IRIDESCENCE = "iridescence", E.IRIDESCENCE_IOR = "iridescenceIOR", E.IRIDESCENCE_THICKNESS = "iridescenceThickness", E.IOR = "ior", E.TRANSMISSION = "transmission", E.THICKNESS = "thickness", E.ATTENUATION_DISTANCE = "attenuationDistance", E.ATTENUATION_COLOR = "attenuationColor", E.LINE_SCALE = "scale", E.LINE_DASH_SIZE = "dashSize", E.LINE_GAP_SIZE = "gapSize", E.LINE_WIDTH = "linewidth", E.LINE_DASH_OFFSET = "dashOffset", E.POINT_SIZE = "size", E.DISPERSION = "dispersion", E.RETROREFLECTIVITY = "retroreflectivity", E.LIGHT_MAP = "light", E.AO = "ao";
    const Xm = W(E, E.ALPHA_TEST),
        Ym = W(E, E.COLOR);
    E.SHININESS;
    const Jm = W(E, E.EMISSIVE),
        Zm = W(E, E.OPACITY);
    E.SPECULAR, E.SPECULAR_INTENSITY, E.SPECULAR_COLOR, E.SPECULAR_STRENGTH, E.REFLECTIVITY, E.ROUGHNESS, E.DIFFUSE_ROUGHNESS, E.METALNESS;
    const Km = W(E, E.NORMAL);
    E.CLEARCOAT, E.CLEARCOAT_ROUGHNESS, E.CLEARCOAT_NORMAL, E.ROTATION, E.SHEEN, E.SHEEN_ROUGHNESS, E.ANISOTROPY, E.IRIDESCENCE, E.IRIDESCENCE_IOR, E.IRIDESCENCE_THICKNESS, E.TRANSMISSION, E.THICKNESS, E.IOR, E.ATTENUATION_DISTANCE, E.ATTENUATION_COLOR;
    const Qm = W(E, E.LINE_SCALE),
        jm = W(E, E.LINE_DASH_SIZE),
        tg = W(E, E.LINE_GAP_SIZE),
        ta = W(E, E.LINE_WIDTH),
        eg = W(E, E.LINE_DASH_OFFSET);
    E.POINT_SIZE, E.DISPERSION, E.RETROREFLECTIVITY;
    const sg = W(E, E.LIGHT_MAP),
        ng = W(E, E.AO),
        ni = Z(new j).onReference(function(r) {
            return r.material
        }).onRenderUpdate(function({
            material: r
        }) {
            this.value.set(r.anisotropy * Math.cos(r.anisotropyRotation), r.anisotropy * Math.sin(r.anisotropyRotation))
        }),
        ig = O(r => r.context.setupModelViewProjection(), "vec4").once()().toVarying("v_modelViewProjection");
    class dt extends k {
        static get type() {
            return "EventNode"
        }
        constructor(t, e) {
            super("void"), this.eventType = t, this.callback = e, t === dt.OBJECT ? this.updateType = nt.OBJECT : t === dt.MATERIAL ? this.updateType = nt.RENDER : t === dt.FRAME ? this.updateType = nt.FRAME : t === dt.AFTER_OBJECT ? this.updateAfterType = nt.OBJECT : t === dt.BEFORE_OBJECT ? this.updateBeforeType = nt.OBJECT : t === dt.BEFORE_MATERIAL ? this.updateBeforeType = nt.RENDER : t === dt.BEFORE_FRAME && (this.updateBeforeType = nt.FRAME)
        }
        isCacheable() {
            return !1
        }
        setup(t) {
            const {
                eventType: e,
                callback: s
            } = this;
            if (e === dt.BEFORE_RENDER_PIPELINE) {
                const n = t.context.onBeforePipelineCallbacks;
                n && n.push(s)
            } else if (e === dt.AFTER_RENDER_PIPELINE) {
                const n = t.context.onAfterPipelineCallbacks;
                n && n.push(s)
            }
            return super.setup(t)
        }
        update(t) {
            this.callback(t)
        }
        updateBefore(t) {
            this.callback(t)
        }
        updateAfter(t) {
            this.callback(t)
        }
    }
    dt.OBJECT = "object", dt.MATERIAL = "material", dt.FRAME = "frame", dt.AFTER_OBJECT = "afterObject", dt.BEFORE_OBJECT = "beforeObject", dt.BEFORE_MATERIAL = "beforeMaterial", dt.BEFORE_FRAME = "beforeFrame", dt.BEFORE_RENDER_PIPELINE = "beforeRenderPipeline", dt.AFTER_RENDER_PIPELINE = "afterRenderPipeline";
    const eh = (r, t) => new dt(r, t).toStack(),
        ii = r => eh(dt.OBJECT, r),
        ea = r => eh(dt.AFTER_OBJECT, r);
    class rg extends Dn {
        static get type() {
            return "StorageArrayElementNode"
        }
        constructor(t, e) {
            super(t, e), this.isStorageArrayElementNode = !0
        }
        set storageBufferNode(t) {
            this.node = t
        }
        get storageBufferNode() {
            return this.node
        }
        getMemberType(t, e) {
            const s = this.storageBufferNode.structTypeNode;
            return s ? s.getMemberType(t, e) : "void"
        }
        setup(t) {
            return t.isAvailable("storageBuffer") === !1 && this.node.isPBO === !0 && t.setupPBO(this.node), super.setup(t)
        }
        generate(t, e) {
            let s;
            const n = t.isContextAssign();
            if (t.isAvailable("storageBuffer") === !1 ? this.node.isPBO === !0 && n !== !0 && (this.node.value.isInstancedBufferAttribute || t.shaderStage !== "compute") ? s = t.generatePBO(this) : s = this.node.build(t) : s = super.generate(t), n !== !0) {
                const i = this.getNodeType(t);
                s = t.format(s, i, e)
            }
            return s
        }
    }
    const og = Mt(rg).setParameterLength(2);
    class ag extends Do {
        static get type() {
            return "StorageBufferNode"
        }
        constructor(t, e = null, s = 0) {
            let n, i = null;
            e && e.isStructTypeNode ? (n = "struct", i = e, (t.isStorageBufferAttribute || t.isStorageInstancedBufferAttribute) && (s = t.count)) : e === null && (t.isStorageBufferAttribute || t.isStorageInstancedBufferAttribute) ? (n = kc(t.itemSize), s = t.count) : n = e, super(t, n, s), this.isStorageBufferNode = !0, this.structTypeNode = i, this.access = Vn.READ_WRITE, this.isAtomic = !1, this.isPBO = !1, this._attribute = null, this._varying = null, this.global = !0, t.isStorageBufferAttribute !== !0 && t.isStorageInstancedBufferAttribute !== !0 && (t.isInstancedBufferAttribute ? t.isStorageInstancedBufferAttribute = !0 : t.isStorageBufferAttribute = !0)
        }
        getHash(t) {
            let e;
            if (this.bufferCount === 0) {
                let s = t.globalCache.getData(this.value);
                s === void 0 && (s = {
                    node: this
                }, t.globalCache.setData(this.value, s)), e = s.node.id
            } else e = this.id;
            return String(e)
        }
        getInputType() {
            return this.value.isIndirectStorageBufferAttribute ? "indirectStorageBuffer" : "storageBuffer"
        }
        element(t) {
            return og(this, t)
        }
        setPBO(t) {
            return this.isPBO = t, this
        }
        getPBO() {
            return this.isPBO
        }
        setAccess(t) {
            return this.access = t, this
        }
        toReadOnly() {
            return this.setAccess(Vn.READ_ONLY)
        }
        setAtomic(t) {
            return this.isAtomic = t, this
        }
        toAtomic() {
            return this.setAtomic(!0)
        }
        getAttributeData() {
            return this._attribute === null && (this._attribute = Ml(this.value), this._varying = ps(this._attribute)), {
                attribute: this._attribute,
                varying: this._varying
            }
        }
        generateNodeType(t) {
            return this.structTypeNode !== null ? this.structTypeNode.getNodeType(t) : super.generateNodeType(t)
        }
        getMemberType(t, e) {
            return this.structTypeNode !== null ? this.structTypeNode.getMemberType(t, e) : "void"
        }
        generate(t) {
            if (this.structTypeNode !== null && this.structTypeNode.build(t), t.isAvailable("storageBuffer") || t.isAvailable("indirectStorageBuffer")) return super.generate(t);
            const {
                attribute: e,
                varying: s
            } = this.getAttributeData(), n = s.build(t);
            return t.registerTransform(n, e), t.format(n, e.getNodeType(t), this.getNodeType(t))
        }
    }
    const sa = (r, t = null, e = 0) => new ag(r, t, e),
        sh = new WeakMap;

    function cg(r, t, e) {
        let s = sh.get(r);
        return s === void 0 && (s = [], sh.set(r, s)), s[e] || (s[e] = new Ln(r, fd(t), e))
    }
    class na extends Ze {
        static get type() {
            return "ReferenceBufferAttributeNode"
        }
        constructor(t, e, s = 0, n = 0) {
            super(null, e, s, n), this.referenceNode = t, this.isReferenceBufferAttributeNode = !0
        }
        getHash() {
            return String(this.id)
        }
        getObjectAttribute(t) {
            const e = this.referenceNode.getAttribute(t);
            return !e || this.bufferStride === 0 ? e : cg(e, this.bufferType, this.bufferOffset)
        }
        setup(t) {
            this.attribute = this.getObjectAttribute(t.object)
        }
    }
    class nh extends k {
        static get type() {
            return "ReferenceAttributeNode"
        }
        constructor(t, e = null, s = null) {
            super(e), this.property = t, this.properties = t.split("."), this.object = s
        }
        getValueFromReference(t) {
            let e = t;
            for (const s of this.properties) {
                if (e == null) break;
                e = e[s]
            }
            return e
        }
        getAttribute(t) {
            return this.getValueFromReference(this.object !== null ? this.object : t)
        }
        generateNodeType(t) {
            if (this.nodeType !== null) return this.nodeType;
            const e = this.getAttribute(t.object);
            return e ? t.getTypeFromAttribute(e) : "float"
        }
        setup(t) {
            const e = this.getAttribute(t.object);
            if (!e) throw new Error(`THREE.ReferenceAttributeNode: Attribute "${this.property}" not found.`);
            const s = this.getNodeType(t);
            if (e.isStorageBufferAttribute === !0 || e.isStorageInstancedBufferAttribute === !0) {
                const n = e.isStorageInstancedBufferAttribute === !0 ? Fs : Qi;
                return sa(e, s, Math.max(e.count, 1)).onObjectUpdate(({
                    object: i
                }) => this.getAttribute(i)).element(n)
            }
            return s === "mat4" ? cn(...[0, 4, 8, 12].map(n => new na(this, "vec4", 16, n))) : s === "mat3" ? Ee(...[0, 3, 6].map(n => new na(this, "vec3", 9, n))) : new na(this, s)
        }
    }
    const ih = (r, t = null, e = null) => new nh(r, t, e),
        or = new WeakMap,
        ar = new WeakMap,
        lg = 8;

    function rh(r, t) {
        let e;
        const s = Math.max(t.count, 1);
        if (t.isStorageInstancedBufferAttribute === !0) e = sa(t, "mat4", s).element(Fs);
        else if (s * 16 * 4 <= r.getUniformBufferLimit()) e = _l(t.array, "mat4", s).element(Fs);
        else {
            const o = t.usage === 35048 ? Sl : Tl,
                a = [0, 4, 8, 12].map(c => o(new Ln(t, 4, c)));
            e = cn(...a)
        }
        return e
    }

    function hg(r, t, e) {
        let s = or.get(r);
        if (s === void 0) {
            const n = t.clone();
            s = {
                previousInstanceMatrix: n,
                node: rh(e, n)
            }, or.set(r, s), r.addEventListener("dispose", ug)
        }
        return s.node
    }

    function ug({
        target: r
    }) {
        or.get(r).previousInstanceMatrix.dispose()
    }

    function oh(r) {
        const t = r.instanceMatrix;
        let e = ar.get(r);
        return (e === void 0 || e.count !== t.count) && (e === void 0 ? r.addEventListener("dispose", ah) : e.dispose(), e = t.clone(), ar.set(r, e)), e
    }

    function ah({
        target: r
    }) {
        r.removeEventListener("dispose", ah), ar.get(r).dispose(), ar.delete(r)
    }
    class dg extends nh {
        static get type() {
            return "PreviousInstanceMatrixNode"
        }
        constructor() {
            super("previousInstanceMatrix", "mat4")
        }
        getValueFromReference(t) {
            return oh(t)
        }
    }

    function pg(r, t) {
        if (t.renderer.isRenderer !== !0) return !1;
        const e = 1 + (r.instanceColor !== null ? 1 : 0) + (t.needsPreviousData() ? 1 : 0);
        return Object.keys(r.geometry.attributes).length + e <= lg
    }

    function ch(r, t, e) {
        const s = t.mul(Ht).xyz;
        if (Ht.assign(s), e !== null && pn.assign(e.mul(pn).xyz), r.hasGeometryAttribute("normal")) {
            const n = Bl(Ie, t);
            Ie.assign(n)
        }
    }
    const cr = bs("vec3", "vInstanceColor"),
        fg = O(([r, t = null], e) => {
            const s = t && t.isStorageInstancedBufferAttribute === !0,
                n = rh(e, r);
            let i = null;
            if (t)
                if (s) i = sa(t, "vec3", Math.max(t.count, 1)).element(Fs);
                else {
                    const a = t.usage === 35048 ? Sl : Tl;
                    i = H(a(t))
                } let o = null;
            if (e.needsPreviousData()) {
                const a = e.object;
                ea(({
                    object: c
                }) => {
                    const {
                        previousInstanceMatrix: h
                    } = or.get(c);
                    h.array.set(r.array), h.version = r.version
                }), o = hg(a, r, e)
            }
            ch(e, n, o), i !== null && cr.assign(i)
        }, "void"),
        mg = O(([r], t) => {
            if (pg(r, t)) {
                let e = null;
                t.needsPreviousData() && (ea(({
                    object: s
                }) => {
                    const n = oh(s);
                    n.array.set(s.instanceMatrix.array), n.version = s.instanceMatrix.version
                }), e = new dg), ch(t, ih("instanceMatrix", "mat4"), e), r.instanceColor !== null && cr.assign(ih("instanceColor", "vec3"))
            } else t.objectSpecific = !0, fg(r.instanceMatrix, r.instanceColor)
        }, "void"),
        gg = O(([r, t]) => {
            const e = ct(Is(Ne(r), 0).x).toConst(),
                s = ct(t),
                n = s.mod(e).toConst(),
                i = s.div(e).toConst();
            return Ne(r, te(n, i))
        }),
        yg = O(([r, t]) => {
            const e = ct(Is(Ne(r), 0).x).toConst(),
                s = ct(t).mod(e).toConst(),
                n = ct(t).div(e).toConst();
            return Ne(r, te(s, n)).x
        });

    function lh(r, t) {
        const e = ct(Is(Ne(r), 0).x).toConst(),
            s = D(t).mul(4).toInt().toConst(),
            n = s.mod(e).toConst(),
            i = s.div(e).toConst();
        return cn(Ne(r, te(n, i)), Ne(r, te(n.add(1), i)), Ne(r, te(n.add(2), i)), Ne(r, te(n.add(3), i)))
    }

    function hh(r) {
        let t = r._previousMatricesTexture;
        if (t === null) {
            const {
                image: e,
                format: s,
                type: n,
                version: i
            } = r._matricesTexture;
            t = new Ac(e.data.slice(), e.width, e.height, s, n), t.version = i, r._previousMatricesTexture = t
        }
        return t
    }
    const ia = bs("vec4", "vBatchColor"),
        xg = bs("uint", "vBatchIndirectId"),
        wg = O(([r], t) => {
            const e = t.getDrawIndex() === null ? Fs : Uf,
                s = yg(r._indirectTexture, ct(e));
            xg.assign(s);
            const n = lh(r._matricesTexture, s),
                i = r._colorsTexture;
            if (i !== null) {
                const l = gg(i, s);
                ia.assign(l)
            }
            const o = Ee(n);
            if (Ht.assign(n.mul(Ht)), t.needsPreviousData()) {
                ea(({
                    object: d
                }) => {
                    const u = hh(d),
                        p = d._matricesTexture;
                    u.version !== p.version && (u.image.data.set(p.image.data), u.version = p.version)
                });
                const l = lh(hh(r), s);
                pn.assign(l.mul(pn).xyz)
            }
            const a = Ie.div(H(o[0].dot(o[0]), o[1].dot(o[1]), o[2].dot(o[2]))),
                c = o.mul(a).xyz;
            Ie.assign(c), t.hasGeometryAttribute("tangent") && rr.mulAssign(o);
            const h = t.renderer.backend.isWebGPUBackend === !0 ? "merged" : "multiDraw";
            ii(({
                object: l,
                camera: d,
                material: u
            }) => {
                l._updateDrawParameters(d, l.geometry, u, h)
            })
        }, "void"),
        uh = new WeakMap;

    function dh(r) {
        return {
            element: t => {
                const e = ct(Is(r).x).toConst(),
                    s = ct(t).mul(4).toConst(),
                    n = s.div(e).toConst(),
                    i = s.sub(n.mul(e)).toConst();
                return cn(r.load(te(i, n)), r.load(te(i.add(1), n)), r.load(te(i.add(2), n)), r.load(te(i.add(3), n)))
            }
        }
    }

    function Mg(r, t) {
        let e;
        if (t.bones.length * 16 * 4 <= r.getUniformBufferLimit()) e = Wl("skeleton.boneMatrices", "mat4", t.bones.length);
        else {
            t.boneTexture === null && t.computeBoneTexture();
            const n = Pt(t.boneTexture);
            ii(({
                object: i
            }) => {
                const o = i.skeleton;
                o.boneTexture === null && o.computeBoneTexture(), n.value = o.boneTexture
            }), e = dh(n)
        }
        return e
    }

    function ph(r, t, e, s, n, i) {
        const o = r.element(n.x),
            a = r.element(n.y),
            c = r.element(n.z),
            h = r.element(n.w),
            l = e.mul(t),
            d = Je(o.mul(i.x).mul(l), a.mul(i.y).mul(l), c.mul(i.z).mul(l), h.mul(i.w).mul(l));
        return s.mul(d).xyz
    }

    function Tg(r, t, e, s, n, i, o) {
        const a = r.element(i.x),
            c = r.element(i.y),
            h = r.element(i.z),
            l = r.element(i.w);
        let d = Je(o.x.mul(a), o.y.mul(c), o.z.mul(h), o.w.mul(l));
        d = n.mul(d).mul(s);
        const u = Ee(d),
            p = u.mul(t),
            f = u.mul(e);
        return {
            skinNormal: p,
            skinTangent: f
        }
    }

    function fh(r) {
        if (r.previousBoneMatrices === null && (r.update(), r.previousBoneMatrices = new Float32Array(r.boneMatrices)), r.previousBoneTexture === null && r.boneTexture !== null) {
            const {
                width: t,
                height: e
            } = r.boneTexture.image;
            r.previousBoneTexture = new Ac(r.previousBoneMatrices, t, e, 1023, 1015), r.previousBoneTexture.needsUpdate = !0
        }
    }

    function Sg(r, t) {
        let e;
        if (fh(t), t.bones.length * 16 * 4 <= r.getUniformBufferLimit()) e = Wl("skeleton.previousBoneMatrices", "mat4", t.bones.length);
        else {
            const n = Pt(t.previousBoneTexture);
            ii(({
                object: i
            }) => {
                n.value = i.skeleton.previousBoneTexture
            }), e = dh(n)
        }
        return e
    }
    const Ng = O(([r], t) => {
            const e = Re("skinIndex", "uvec4"),
                s = Re("skinWeight", "vec4"),
                n = St("bindMatrix", "mat4"),
                i = St("bindMatrixInverse", "mat4"),
                o = Mg(t, r.skeleton),
                a = t.needsPreviousData();
            if (ii(({
                    object: h,
                    frameId: l
                }) => {
                    const d = h.skeleton;
                    a && fh(d), uh.get(d) !== l && (uh.set(d, l), d.previousBoneMatrices !== null && (d.previousBoneMatrices.set(d.boneMatrices), d.previousBoneTexture !== null && (d.previousBoneTexture.needsUpdate = !0)), d.update())
                }), a) {
                const h = Sg(t, r.skeleton),
                    l = ph(h, pn, n, i, e, s);
                pn.assign(l)
            }
            const c = ph(o, Ht, n, i, e, s);
            if (Ht.assign(c), t.hasGeometryAttribute("normal")) {
                const {
                    skinNormal: h,
                    skinTangent: l
                } = Tg(o, Ie, rr, n, i, e, s);
                Ie.assign(h), t.hasGeometryAttribute("tangent") && rr.assign(l)
            }
        }, "void"),
        ra = new WeakMap,
        ne = new oe,
        mh = new WeakMap,
        oa = O(({
            bufferMap: r,
            influence: t,
            stride: e,
            width: s,
            depth: n,
            offset: i
        }) => {
            const o = ct(Qi).mul(e).add(i),
                a = o.div(s),
                c = o.sub(a.mul(s));
            return Ne(r, te(c, a)).depth(n).mul(t)
        }),
        lr = Z(1).onObjectUpdate(({
            object: r
        }) => r.geometry.morphTargetsRelative ? 1 : 1 - r.morphTargetInfluences.reduce((t, e) => t + e, 0)),
        ri = Ye("vec4", "morphColorSum"),
        Ag = O(([r], {
            geometry: t
        }) => t.morphAttributes.color[0].itemSize === 4 ? ps(r.mul(lr).add(ri)) : ps(Q(r.rgb.mul(lr).add(ri.rgb), r.a)));

    function vg(r) {
        const t = r.morphAttributes.position !== void 0,
            e = r.morphAttributes.normal !== void 0,
            s = r.morphAttributes.color !== void 0,
            n = r.morphAttributes.position || r.morphAttributes.normal || r.morphAttributes.color,
            i = n !== void 0 ? n.length : 0;
        let o = ra.get(r);
        if (o === void 0 || o.count !== i) {
            let x = function() {
                m.dispose(), ra.delete(r), r.removeEventListener("dispose", x)
            };
            o !== void 0 && o.texture.dispose();
            const a = r.morphAttributes.position || [],
                c = r.morphAttributes.normal || [],
                h = r.morphAttributes.color || [];
            let l = 0;
            t === !0 && (l = 1), e === !0 && (l = 2), s === !0 && (l = 3);
            let d = r.attributes.position.count * l,
                u = 1;
            const p = 4096;
            d > p && (u = Math.ceil(d / p), d = p);
            const f = new Float32Array(d * u * 4 * i),
                m = new Ru(f, d, u, i);
            m.type = 1015, m.needsUpdate = !0;
            const y = l * 4;
            for (let g = 0; g < i; g++) {
                const w = a[g],
                    M = c[g],
                    T = h[g],
                    N = d * u * 4 * g;
                for (let v = 0; v < w.count; v++) {
                    const A = v * y;
                    t === !0 && (ne.fromBufferAttribute(w, v), f[N + A + 0] = ne.x, f[N + A + 1] = ne.y, f[N + A + 2] = ne.z, f[N + A + 3] = 0), e === !0 && (ne.fromBufferAttribute(M, v), f[N + A + 4] = ne.x, f[N + A + 5] = ne.y, f[N + A + 6] = ne.z, f[N + A + 7] = 0), s === !0 && (ne.fromBufferAttribute(T, v), f[N + A + 8] = ne.x, f[N + A + 9] = ne.y, f[N + A + 10] = ne.z, f[N + A + 11] = T.itemSize === 4 ? ne.w : 1)
                }
            }
            o = {
                count: i,
                texture: m,
                stride: l,
                size: new j(d, u)
            }, ra.set(r, o), r.addEventListener("dispose", x)
        }
        return o
    }
    const bg = O(([r], t) => {
        const {
            geometry: e
        } = r, s = e.morphAttributes.position !== void 0, n = e.hasAttribute("normal") && e.morphAttributes.normal !== void 0, i = t.material.vertexColors === !0 && e.morphAttributes.color !== void 0, o = i === !0 && e.morphAttributes.color[0].itemSize === 4, a = e.morphAttributes.position || e.morphAttributes.normal || e.morphAttributes.color, c = a !== void 0 ? a.length : 0;
        if (c === 0) return;
        r.morphTexture && (t.objectSpecific = !0);
        let h = mh.get(r);
        (h === void 0 || h.count !== c) && (h = {
            influences: r.morphTargetInfluences ? he(r.morphTargetInfluences, "float") : null,
            count: c
        }, mh.set(r, h));
        const {
            influences: l
        } = h, {
            texture: d,
            stride: u,
            size: p
        } = vg(e);
        s === !0 && Ht.mulAssign(lr), n === !0 && Ie.mulAssign(lr), i === !0 && ri.assign(0);
        const f = ct(p.width);
        Ke(c, ({
            i: m
        }) => {
            const y = D(0).toVar();
            r.count > 1 && r.morphTexture !== null && r.morphTexture !== void 0 ? y.assign(Ne(r.morphTexture, te(ct(m).add(1), ct(Fs))).r) : y.assign(l.element(m).toVar()), jt(y.notEqual(0), () => {
                if (s === !0 && Ht.addAssign(oa({
                        bufferMap: d,
                        influence: y,
                        stride: u,
                        width: f,
                        depth: m,
                        offset: ct(0)
                    }).xyz), n === !0 && Ie.addAssign(oa({
                        bufferMap: d,
                        influence: y,
                        stride: u,
                        width: f,
                        depth: m,
                        offset: ct(1)
                    }).xyz), i === !0) {
                    const x = oa({
                        bufferMap: d,
                        influence: y,
                        stride: u,
                        width: f,
                        depth: m,
                        offset: ct(2)
                    });
                    o === !0 ? ri.addAssign(x) : ri.rgb.addAssign(x.rgb)
                }
            })
        }), ii(({
            object: m
        }) => {
            const {
                influences: y
            } = h;
            y && (y.array = m.morphTargetInfluences, y.update())
        })
    }, "void");
    class aa extends k {
        static get type() {
            return "LightingNode"
        }
        constructor() {
            super("vec3"), this.isLightingNode = !0
        }
        isCacheable() {
            return !1
        }
    }
    class zg extends aa {
        static get type() {
            return "AONode"
        }
        constructor(t = null) {
            super(), this.aoNode = t
        }
        setup(t) {
            t.context.ambientOcclusion.mulAssign(this.aoNode)
        }
    }
    class Cg extends Lo {
        static get type() {
            return "LightingContextNode"
        }
        constructor(t, e = null, s = [], n = null, i = null) {
            super(t), this.lightingModel = e, this.materialLightings = s, this.backdropNode = n, this.backdropAlphaNode = i, this._value = null
        }
        getContext() {
            const {
                materialLightings: t,
                backdropNode: e,
                backdropAlphaNode: s
            } = this, n = H().toVar("directDiffuse"), i = H().toVar("directSpecular"), o = H().toVar("indirectDiffuse"), a = H().toVar("indirectSpecular"), c = {
                directDiffuse: n,
                directSpecular: i,
                indirectDiffuse: o,
                indirectSpecular: a
            };
            return {
                radiance: H().toVar("radiance"),
                irradiance: H().toVar("irradiance"),
                iblIrradiance: H().toVar("iblIrradiance"),
                ambientOcclusion: D(1).toVar("ambientOcclusion"),
                reflectedLight: c,
                materialLightings: t,
                backdrop: e,
                backdropAlpha: s
            }
        }
        setup(t) {
            return this.value = this._value || (this._value = this.getContext()), this.value.lightingModel = this.lightingModel || t.context.lightingModel, super.setup(t)
        }
    }
    const _g = Mt(Cg);
    class gh extends aa {
        static get type() {
            return "IrradianceNode"
        }
        constructor(t) {
            super(), this.node = t
        }
        setup(t) {
            t.context.irradiance.addAssign(this.node)
        }
    }
    class de extends k {
        static get type() {
            return "ClippingNode"
        }
        constructor(t = de.DEFAULT) {
            super(), this.scope = t
        }
        isCacheable() {
            return !1
        }
        setup(t) {
            super.setup(t);
            const e = t.clippingContext,
                {
                    intersectionPlanes: s,
                    unionPlanes: n
                } = e;
            return this.hardwareClipping = t.hardwareClipping, this.position = t.camera.isArrayCamera === !0 ? Go.mul(Q(qt, 1)).xyz : qt, this.scope === de.ALPHA_TO_COVERAGE ? this.setupAlphaToCoverage(s, n) : this.scope === de.HARDWARE ? this.setupHardwareClipping(n, t) : this.setupDefault(s, n)
        }
        setupAlphaToCoverage(t, e) {
            return O(() => {
                const s = D().toVar("distanceToPlane"),
                    n = D().toVar("distanceToGradient"),
                    i = D(1).toVar("clipOpacity"),
                    o = e.length;
                if (this.hardwareClipping === !1 && o > 0) {
                    const c = he(e).setGroup(G);
                    Ke(o, ({
                        i: h
                    }) => {
                        const l = c.element(h);
                        s.assign(this.position.dot(l.xyz).negate().add(l.w)), n.assign(s.fwidth().div(2)), i.mulAssign(Cs(n.negate(), n, s))
                    })
                }
                const a = t.length;
                if (a > 0) {
                    const c = he(t).setGroup(G),
                        h = D(1).toVar("intersectionClipOpacity");
                    Ke(a, ({
                        i: l
                    }) => {
                        const d = c.element(l);
                        s.assign(this.position.dot(d.xyz).negate().add(d.w)), n.assign(s.fwidth().div(2)), h.mulAssign(Cs(n.negate(), n, s).oneMinus())
                    }), i.mulAssign(h.oneMinus())
                }
                Xt.a.mulAssign(i), Xt.a.equal(0).discard()
            })()
        }
        setupDefault(t, e) {
            return O(() => {
                const s = e.length;
                if (this.hardwareClipping === !1 && s > 0) {
                    const i = he(e).setGroup(G);
                    Ke(s, ({
                        i: o
                    }) => {
                        const a = i.element(o);
                        this.position.dot(a.xyz).greaterThan(a.w).discard()
                    })
                }
                const n = t.length;
                if (n > 0) {
                    const i = he(t).setGroup(G),
                        o = Wn(!0).toVar("clipped");
                    Ke(n, ({
                        i: a
                    }) => {
                        const c = i.element(a);
                        o.assign(this.position.dot(c.xyz).greaterThan(c.w).and(o))
                    }), o.discard()
                }
            })()
        }
        setupHardwareClipping(t, e) {
            const s = t.length;
            return e.enableHardwareClipping(s), O(() => {
                const n = he(t).setGroup(G),
                    i = Kn(e.getClipDistance());
                Ke(s, ({
                    i: o
                }) => {
                    const a = n.element(o),
                        c = this.position.dot(a.xyz).sub(a.w).negate();
                    i.element(o).assign(c)
                })
            })()
        }
    }
    de.ALPHA_TO_COVERAGE = "alphaToCoverage", de.DEFAULT = "default", de.HARDWARE = "hardware";
    const Fg = () => new de,
        Pg = () => new de(de.ALPHA_TO_COVERAGE),
        Eg = () => new de(de.HARDWARE),
        Rg = ["alphaMap", "alphaTest", "anisotropy", "anisotropyMap", "anisotropyRotation", "aoMap", "aoMapIntensity", "attenuationColor", "attenuationDistance", "bumpMap", "bumpScale", "clearcoat", "clearcoatMap", "clearcoatNormalMap", "clearcoatNormalScale", "clearcoatRoughness", "clearcoatRoughnessMap", "color", "dashOffset", "dashSize", "diffuseRoughness", "diffuseRoughnessMap", "dispersion", "displacementBias", "displacementMap", "displacementScale", "emissive", "emissiveIntensity", "emissiveMap", "envMap", "envMapIntensity", "envMapRotation", "gapSize", "gradientMap", "ior", "iridescence", "iridescenceIOR", "iridescenceMap", "iridescenceThicknessMap", "iridescenceThicknessMaximum", "iridescenceThicknessMinimum", "lightMap", "lightMapIntensity", "linewidth", "map", "matcap", "metalness", "metalnessMap", "normalMap", "normalScale", "opacity", "reflectivity", "refractionRatio", "retroreflectivity", "rotation", "roughness", "roughnessMap", "scale", "sheen", "sheenColor", "sheenColorMap", "sheenRoughness", "sheenRoughnessMap", "shininess", "size", "specular", "specularColor", "specularColorMap", "specularIntensity", "specularIntensityMap", "specularMap", "steps", "thickness", "thicknessMap", "transmission", "transmissionMap", "wireframe"],
        yh = new WeakMap,
        xh = new WeakMap,
        wh = new WeakMap,
        Mh = new WeakMap,
        Th = new WeakMap;
    class Ig {
        constructor(t) {
            this.renderObjects = new WeakMap, this.hasNode = this.containsNode(t), this.hasAnimation = t.object.isSkinnedMesh === !0, this.refreshUniforms = Rg, this.renderId = 0
        }
        firstInitialization(t) {
            return this.renderObjects.has(t) === !1 ? (this.getRenderObjectData(t), !0) : !1
        }
        hasDynamicInstancing(t) {
            return t.isInstancedMesh === !0 && (t.instanceMatrix.usage === 35048 || t.instanceColor !== null && t.instanceColor.usage === 35048)
        }
        needsVelocity(t) {
            const e = t.getMRT();
            return e !== null && e.has("velocity")
        }
        getRenderObjectData(t) {
            let e = this.renderObjects.get(t);
            if (e === void 0) {
                const {
                    geometry: s,
                    object: n
                } = t;
                e = {
                    geometryId: s.id,
                    geometryVersion: this.getGeometryData(s)._version,
                    materialVersion: this.getMaterialData(t.material)._version,
                    attributesDisposeVersion: t._geometries.attributes.disposeVersion,
                    worldMatrix: n.matrixWorld.clone()
                }, n.center && (e.center = n.center.clone()), n.morphTargetInfluences && (e.morphTargetInfluences = n.morphTargetInfluences.slice()), n.isInstancedMesh === !0 && (e.instanceMatrix = n.instanceMatrix, e.instanceMatrixVersion = n.instanceMatrix.version, e.instanceColor = n.instanceColor, e.instanceColorVersion = n.instanceColor !== null ? n.instanceColor.version : null, e.morphTextureVersion = n.morphTexture !== null ? n.morphTexture.version : null), n.isBatchedMesh === !0 && (e.matricesTextureVersion = n._matricesTexture.version, e.colorsTextureVersion = n._colorsTexture !== null ? n._colorsTexture.version : null, e.indirectTextureVersion = n._indirectTexture.version), t.bundle !== null && (e.version = t.bundle.version), e.outputTarget = this.getOutputTarget(t.renderer), e.outputTargetVersion = this.getOutputTargetData(e.outputTarget, t.context)._version;
                const {
                    environment: i,
                    environmentIntensity: o,
                    environmentRotation: a
                } = t.scene;
                e.environmentIntensity = o, e.environmentRotation = a.clone(), e.environmentVersion = i !== null ? this.getTextureData(i)._version : null, e.lights = this.getLightsData(t.lightsNode.getBuiltinLights(), []), this.renderObjects.set(t, e)
            }
            return e
        }
        getOutputTarget(t) {
            const e = t.getRenderTarget();
            return e !== null ? e : t.getOutputRenderTarget() || t.getCanvasTarget()
        }
        getOutputTargetData(t, e) {
            const {
                width: s,
                height: n
            } = e;
            let i = Th.get(t);
            return i === void 0 ? (i = {
                _version: 0,
                width: s,
                height: n
            }, Th.set(t, i)) : (i.width !== s || i.height !== n) && (i.width = s, i.height = n, i._version++), i
        }
        getAttributesData(t) {
            const e = {};
            for (const s in t) {
                const n = t[s];
                e[s] = {
                    id: n.isInterleavedBufferAttribute ? n.data.uuid : n.id,
                    version: n.isInterleavedBufferAttribute ? n.data.version : n.version
                }
            }
            return e
        }
        containsNode(t) {
            const e = t.material;
            for (const s in e)
                if (e[s] && e[s].isNode) return !0;
            return !!(t.context.modelViewMatrix || t.context.modelNormalViewMatrix || t.context.getAO || t.context.getShadow || t.context.getGI)
        }
        getGeometryData(t) {
            let e = wh.get(t);
            return e === void 0 && (e = {
                _renderId: -1,
                _version: 0,
                attributes: this.getAttributesData(t.attributes),
                indexId: t.index ? t.index.id : null,
                indexVersion: t.index ? t.index.version : null,
                drawRange: {
                    start: t.drawRange.start,
                    count: t.drawRange.count
                }
            }, t.addEventListener("dispose", () => {
                e._version++
            }), wh.set(t, e)), e
        }
        getTextureData(t) {
            let e = Mh.get(t);
            if (e === void 0) {
                e = {
                    _version: 0
                };
                const s = () => {
                    e._version++
                };
                t.renderTarget !== null ? t.renderTarget.addEventListener("dispose", s) : t.addEventListener("dispose", s), Mh.set(t, e)
            }
            return e
        }
        getTextureTransformData(t) {
            return {
                offset: t.offset.clone(),
                repeat: t.repeat.clone(),
                center: t.center.clone(),
                rotation: t.rotation,
                matrix: t.matrix.clone()
            }
        }
        equalsTextureTransform(t, e) {
            return e.matrixAutoUpdate === !0 ? t.rotation === e.rotation && t.offset.equals(e.offset) && t.repeat.equals(e.repeat) && t.center.equals(e.center) : t.matrix.equals(e.matrix)
        }
        getMaterialData(t) {
            let e = xh.get(t);
            if (e === void 0) {
                e = {
                    _renderId: -1,
                    _version: 0
                };
                for (const s of this.refreshUniforms) {
                    const n = t[s];
                    n !== void 0 && (n === null ? e[s] = null : typeof n == "object" && n.clone !== void 0 ? n.isTexture === !0 ? e[s] = {
                        id: n.id,
                        version: 0,
                        cacheVersion: this.getTextureData(n)._version,
                        transform: this.getTextureTransformData(n)
                    } : e[s] = n.clone() : e[s] = n)
                }
                xh.set(t, e)
            }
            return e
        }
        equals(t, e, s) {
            const {
                object: n,
                material: i,
                geometry: o
            } = t, a = this.getRenderObjectData(t);
            if (a.worldMatrix.equals(n.matrixWorld) !== !0) return a.worldMatrix.copy(n.matrixWorld), !1;
            const c = this.getMaterialData(t.material);
            if (c._renderId !== s) {
                c._renderId = s;
                let u = !1;
                for (const p in c) {
                    const f = c[p],
                        m = i[p];
                    if (p !== "_renderId" && p !== "_version")
                        if (f === null || m === null || m === void 0) f !== (m === void 0 ? null : m) && (m == null ? c[p] = null : m.isTexture === !0 ? c[p] = {
                            id: m.id,
                            version: m.version,
                            cacheVersion: this.getTextureData(m)._version,
                            transform: this.getTextureTransformData(m)
                        } : typeof m == "object" && m.clone !== void 0 ? c[p] = m.clone() : c[p] = m, u = !0);
                        else if (f.equals !== void 0) f.equals(m) === !1 && (f.copy(m), u = !0);
                    else if (m.isTexture === !0) {
                        const y = this.getTextureData(m);
                        (f.id !== m.id || f.version !== m.version || f.cacheVersion !== y._version || this.equalsTextureTransform(f.transform, m) === !1) && (f.id = m.id, f.version = m.version, f.cacheVersion = y._version, f.transform.offset.copy(m.offset), f.transform.repeat.copy(m.repeat), f.transform.center.copy(m.center), f.transform.rotation = m.rotation, f.transform.matrix.copy(m.matrix), u = !0)
                    } else f !== m && (c[p] = m, u = !0)
                }
                u === !0 && c._version++
            }
            if (a.materialVersion !== c._version) return a.materialVersion = c._version, !1;
            const h = this.getOutputTargetData(a.outputTarget, t.context);
            if (a.outputTargetVersion !== h._version) return a.outputTargetVersion = h._version, !1;
            if (a.geometryId !== o.id) return a.geometryId = o.id, a.geometryVersion = this.getGeometryData(o)._version, !1;
            const l = this.getGeometryData(t.geometry);
            if (l._renderId !== s) {
                l._renderId = s;
                let u = !1;
                const p = o.attributes,
                    f = l.attributes;
                let m = 0,
                    y = 0;
                for (const M in p) m++;
                for (const M in f) {
                    y++;
                    const T = f[M],
                        N = p[M];
                    if (N === void 0) {
                        delete f[M], u = !0;
                        continue
                    }
                    const v = N.isInterleavedBufferAttribute ? N.data.uuid : N.id,
                        A = N.isInterleavedBufferAttribute ? N.data.version : N.version;
                    (T.id !== v || T.version !== A) && (T.id = v, T.version = A, u = !0)
                }
                y !== m && (l.attributes = this.getAttributesData(p), u = !0);
                const x = o.index,
                    g = x ? x.id : null,
                    w = x ? x.version : null;
                (l.indexId !== g || l.indexVersion !== w) && (l.indexId = g, l.indexVersion = w, u = !0), (l.drawRange.start !== o.drawRange.start || l.drawRange.count !== o.drawRange.count) && (l.drawRange.start = o.drawRange.start, l.drawRange.count = o.drawRange.count, u = !0), u === !0 && l._version++
            }
            if (a.geometryVersion !== l._version) return a.geometryVersion = l._version, !1;
            if (a.morphTargetInfluences) {
                let u = !1;
                for (let p = 0; p < a.morphTargetInfluences.length; p++) a.morphTargetInfluences[p] !== n.morphTargetInfluences[p] && (a.morphTargetInfluences[p] = n.morphTargetInfluences[p], u = !0);
                if (u) return !1
            }
            if (n.isInstancedMesh === !0) {
                const u = n.instanceColor !== null ? n.instanceColor.version : null,
                    p = n.morphTexture !== null ? n.morphTexture.version : null;
                if (a.instanceMatrix !== n.instanceMatrix || a.instanceMatrixVersion !== n.instanceMatrix.version || a.instanceColor !== n.instanceColor || a.instanceColorVersion !== u || a.morphTextureVersion !== p) return a.instanceMatrix = n.instanceMatrix, a.instanceMatrixVersion = n.instanceMatrix.version, a.instanceColor = n.instanceColor, a.instanceColorVersion = u, a.morphTextureVersion = p, !1
            }
            if (n.isBatchedMesh === !0) {
                const u = n._colorsTexture !== null ? n._colorsTexture.version : null;
                if (a.matricesTextureVersion !== n._matricesTexture.version || a.colorsTextureVersion !== u || a.indirectTextureVersion !== n._indirectTexture.version) return a.matricesTextureVersion = n._matricesTexture.version, a.colorsTextureVersion = u, a.indirectTextureVersion = n._indirectTexture.version, !1
            }
            if (a.lights)
                for (let u = 0; u < e.length; u++) {
                    const p = a.lights[u],
                        f = e[u];
                    if (p.map !== f.map || p.cacheVersion !== f.cacheVersion || p.shadowMapWidth !== f.shadowMapWidth || p.shadowMapHeight !== f.shadowMapHeight) return p.map = f.map, p.cacheVersion = f.cacheVersion, p.shadowMapWidth = f.shadowMapWidth, p.shadowMapHeight = f.shadowMapHeight, !1
                }
            const d = t.scene;
            if (d.environment !== null && i.envMap === null) {
                const u = this.getTextureData(d.environment)._version;
                if (a.environmentIntensity !== d.environmentIntensity || a.environmentRotation.equals(d.environmentRotation) === !1 || a.environmentVersion !== u) return a.environmentIntensity = d.environmentIntensity, a.environmentRotation.copy(d.environmentRotation), a.environmentVersion = u, !1
            }
            return a.center && a.center.equals(n.center) === !1 ? (a.center.copy(n.center), !1) : (t.bundle !== null && (a.version = t.bundle.version), !0)
        }
        getLightsData(t, e) {
            e.length = 0;
            for (const s of t) {
                let n = null;
                s.isSpotLight === !0 && s.map !== null && (n = {
                    map: s.map.version,
                    cacheVersion: this.getTextureData(s.map)._version
                }), s.castShadow === !0 && s.shadow !== void 0 && (n === null && (n = {}), n.shadowMapWidth = s.shadow.mapSize.width, n.shadowMapHeight = s.shadow.mapSize.height), n !== null && e.push(n)
            }
            return e
        }
        getLights(t, e) {
            let s = yh.get(t);
            return s === void 0 && (s = {
                renderId: -1,
                lightsData: []
            }, yh.set(t, s)), s.renderId === e || (s.renderId = e, this.getLightsData(t.getBuiltinLights(), s.lightsData)), s.lightsData
        }
        hasDisposedAttributes(t, e) {
            const s = t._geometries.attributes;
            for (const i of t.getVertexBuffers())
                if (s.has(i) === !1) return !0;
            const n = t.getIndex();
            return n !== null && s.has(n) === !1 ? !0 : (e.attributesDisposeVersion = s.disposeVersion, !1)
        }
        needsRefresh(t, e) {
            if (this.hasNode || this.hasAnimation || this.hasDynamicInstancing(t.object) || this.firstInitialization(t) || this.needsVelocity(e.renderer)) return Hs.FULL;
            const {
                renderId: s
            } = e;
            let n = Hs.NONE;
            this.renderId !== s && (this.renderId = s, n = Hs.SHARED);
            const i = this.getRenderObjectData(t),
                o = this.getOutputTarget(e.renderer);
            i.outputTarget !== o && (i.outputTarget = o, n = Hs.FULL);
            const a = t._geometries.attributes;
            i.attributesDisposeVersion !== a.disposeVersion && this.hasDisposedAttributes(t, i) && (n = Hs.FULL);
            const c = t.object.static === !0,
                h = t.bundle !== null && t.bundle.static === !0 && i.version === t.bundle.version;
            if (c || h) return n;
            const l = this.getLights(t.lightsNode, s);
            return this.equals(t, l, s) === !1 && (n = Hs.FULL), n
        }
    }
    const Bg = .05,
        Sh = O(([r]) => hn(Ft(1e4, $n(Ft(17, r.x).add(Ft(.1, r.y)))).mul(Je(.1, un($n(Ft(13, r.y).add(r.x)))))), {
            value: "vec2",
            return: "float"
        }),
        Nh = O(([r]) => Sh(ft(Sh(r.xy), r.z)), {
            value: "vec3",
            return: "float"
        }),
        Lg = O(([r]) => {
            const t = zs(Ki(al(r.xyz)), Ki(cl(r.xyz))),
                e = D(1).div(D(Bg).mul(t)).toVar("pixScale"),
                s = ft(Eo(Zi(ln(e))), Eo(sl(ln(e)))),
                n = ft(Nh(Zi(s.x.mul(r.xyz))), Nh(Zi(s.y.mul(r.xyz)))),
                i = hn(ln(e)),
                o = Je(Ft(i.oneMinus(), n.x), Ft(i, n.y)),
                a = Ro(i, i.oneMinus()),
                c = H(o.mul(o).div(Ft(2, a).mul(Se(1, a))), o.sub(Ft(.5, a)).div(Se(1, a)), Se(1, Se(1, o).mul(Se(1, o)).div(Ft(2, a).mul(Se(1, a))))),
                h = o.lessThan(a.oneMinus()).select(o.lessThan(a).select(c.x, c.y), c.z);
            return Jn(h, 1e-6, 1)
        }, {
            position: "vec3",
            return: "float"
        });
    class Vg extends bl {
        static get type() {
            return "VertexColorNode"
        }
        constructor(t) {
            super(null, "vec4"), this.isVertexColorNode = !0, this.index = t
        }
        getAttributeName() {
            const t = this.index;
            return "color" + (t > 0 ? t : "")
        }
        generate(t) {
            const e = this.getAttributeName(t),
                s = t.hasGeometryAttribute(e);
            let n;
            return s === !0 ? n = super.generate(t) : n = t.generateConst(this.nodeType, new oe(1, 1, 1, 1)), n
        }
        serialize(t) {
            super.serialize(t), t.index = this.index
        }
        deserialize(t) {
            super.deserialize(t), this.index = t.index
        }
    }
    const Og = (r = 0) => new Vg(r);
    class ca extends oo {
        static get type() {
            return "NodeMaterial"
        }
        get type() {
            return this.constructor.type
        }
        set type(t) {}
        constructor() {
            super(), this.isNodeMaterial = !0, this.fog = !0, this.lights = !1, this.lightsNode = null, this.envNode = null, this.aoNode = null, this.colorNode = null, this.normalNode = null, this.opacityNode = null, this.backdropNode = null, this.backdropAlphaNode = null, this.alphaTestNode = null, this.maskNode = null, this.maskShadowNode = null, this.positionNode = null, this.geometryNode = null, this.depthNode = null, this.receivedShadowPositionNode = null, this.castShadowPositionNode = null, this.receivedShadowNode = null, this.castShadowNode = null, this.outputNode = null, this.mrtNode = null, this.fragmentNode = null, this.vertexNode = null, this.contextNode = null
        }
        _getNodeChildren() {
            const t = [];
            for (const e of Object.getOwnPropertyNames(this)) {
                if (e.startsWith("_") === !0) continue;
                const s = this[e];
                s && s.isNode === !0 && t.push({
                    property: e,
                    childNode: s
                })
            }
            return t
        }
        customProgramCacheKey() {
            const t = [];
            for (const {
                    property: e,
                    childNode: s
                }
                of this._getNodeChildren()) t.push(xo(e.slice(0, -4)), s.getCacheKey(!0));
            return this.type + Dc(t)
        }
        build(t) {
            this.setup(t)
        }
        setupObserver(t) {
            return new Ig(t)
        }
        setup(t) {
            t.context.setupNormal = () => Zn(this.setupNormal(t), "NORMAL", "vec3"), t.context.setupPositionView = () => this.setupPositionView(t), t.context.setupModelViewProjection = () => this.setupModelViewProjection(t);
            const e = t.renderer,
                s = e.getRenderTarget();
            t.addStack();
            const n = this.setupVertex(t),
                i = Zn(this.vertexNode || n, "VERTEX");
            t.context.clipSpace = i, t.stack.outputNode = i, this.setupHardwareClipping(t), this.geometryNode !== null && (t.stack.outputNode = t.stack.outputNode.bypass(this.geometryNode)), t.addFlow("vertex", t.removeStack()), t.addStack();
            let o;
            const a = this.setupClipping(t);
            if ((this.depthWrite === !0 || this.depthTest === !0) && (s !== null ? s.depthBuffer === !0 && this.setupDepth(t) : e.depth === !0 && this.setupDepth(t)), this.fragmentNode === null) {
                this.setupDiffuseColor(t), this.setupAmbientOcclusion(t), this.setupVariants(t);
                const c = this.setupLighting(t);
                a !== null && t.stack.addToStack(a);
                const h = Q(c, Xt.a).max(0);
                o = this.setupOutput(t, h), _o.assign(o);
                const l = this.outputNode !== null;
                if (l && (o = this.outputNode), t.context.getOutput && (o = t.context.getOutput(o, t)), s !== null) {
                    const d = e.getMRT(),
                        u = this.mrtNode;
                    d !== null ? (l && _o.assign(o), o = d, u !== null && (o = d.merge(u))) : u !== null && (o = u)
                }
            } else {
                let c = this.fragmentNode;
                c.isOutputStructNode !== !0 && (c = c.convert(t.getOutputType())), o = this.setupOutput(t, c)
            }
            t.stack.outputNode = o, t.addFlow("fragment", t.removeStack()), t.observer = this.setupObserver(t)
        }
        setupClipping(t) {
            if (t.clippingContext === null) return null;
            const {
                unionPlanes: e,
                intersectionPlanes: s
            } = t.clippingContext;
            let n = null;
            if (e.length > 0 || s.length > 0) {
                const i = t.renderer.currentSamples;
                this.alphaToCoverage && i > 1 ? n = Pg() : t.stack.addToStack(Fg())
            }
            return n
        }
        setupHardwareClipping(t) {
            if (t.hardwareClipping = !1, t.clippingContext === null) return;
            const e = t.clippingContext.unionPlanes.length;
            e > 0 && e <= 8 && t.isAvailable("clipDistance") && (t.stack.addToStack(Eg()), t.hardwareClipping = !0)
        }
        setupDepth(t) {
            const {
                renderer: e,
                camera: s
            } = t;
            let n = this.depthNode;
            if (n === null) {
                const i = e.getMRT();
                i && i.has("depth") ? n = i.get("depth") : e.logarithmicDepthBuffer === !0 && (s.isOrthographicCamera !== !0 ? n = Zo(qt.z, Ps, Es) : n = si(qt.z, Ps, Es))
            }
            n !== null && Ul.assign(n).toStack()
        }
        setupPositionView() {
            return sr.mul(Ht).xyz
        }
        setupModelViewProjection() {
            return ms.mul(qt)
        }
        setupVertex(t) {
            return t.addStack(), this.setupPosition(t), t.context.position = t.removeStack(), ig
        }
        setupPosition(t) {
            const {
                object: e,
                geometry: s
            } = t;
            if ((s.morphAttributes.position || s.morphAttributes.normal || s.morphAttributes.color) && bg(e), e.isSkinnedMesh === !0 && Ng(e), this.displacementMap) {
                const n = mn("displacementMap", "texture"),
                    i = mn("displacementScale", "float"),
                    o = mn("displacementBias", "float");
                Ht.addAssign(Ie.normalize().mul(n.x.mul(i).add(o)))
            }
            return e.isBatchedMesh && wg(e), e.isInstancedMesh && e.instanceMatrix && e.instanceMatrix.isInstancedBufferAttribute === !0 && mg(e), this.positionNode !== null && Ht.assign(Zn(this.positionNode, "POSITION", "vec3")), Ht
        }
        setupDiffuseColor(t) {
            const {
                object: e,
                geometry: s
            } = t;
            this.maskNode !== null && Wn(this.maskNode).not().discard();
            let n = this.colorNode ? Q(this.colorNode) : Ym,
                i = null;
            this.vertexColors === !0 && s.hasAttribute("color") && (i = Og()), e.instanceColor && (i = i !== null ? i.mul(cr) : cr), e.isBatchedMesh && e._colorsTexture && (i = i !== null ? i.mul(ia) : ia), this.vertexColors === !0 && s.morphAttributes.color !== void 0 && (i = Ag(Q(i !== null ? i : 1))), i !== null && (n = n.mul(i)), Xt.assign(n);
            const o = this.opacityNode ? D(this.opacityNode) : Zm;
            Xt.a.assign(Xt.a.mul(o));
            let a = null;
            (this.alphaTestNode !== null || this.alphaTest > 0) && (a = this.alphaTestNode !== null ? D(this.alphaTestNode) : Xm, this.alphaToCoverage === !0 ? (Xt.a = Cs(a, a.add(ll(Xt.a)), Xt.a), Xt.a.lessThanEqual(0).discard()) : Xt.a.lessThanEqual(a).discard()), this.alphaHash === !0 && Xt.a.lessThan(Lg(Ht)).discard(), t.isOpaque() && Xt.a.assign(1)
        }
        setupVariants() {}
        setupOutgoingLight() {
            return this.lights === !0 ? H(0) : Xt.rgb
        }
        setupNormal() {
            return this.normalNode ? H(this.normalNode) : Km
        }
        setupEnvironment() {
            let t = null;
            return this.envNode ? t = this.envNode : this.envMap && (t = this.envMap.isCubeTexture ? mn("envMap", "cubeTexture") : mn("envMap", "texture")), t
        }
        setupLightMap(t) {
            let e = null;
            return t.material.lightMap && (e = new gh(sg)), e
        }
        setupMaterialLightings(t) {
            const e = [],
                s = this.setupEnvironment(t);
            s && s.isLightingNode && e.push(s);
            const n = this.setupLightMap(t);
            if (n && n.isLightingNode && e.push(n), t.context.ambientOcclusion && e.push(new zg(t.context.ambientOcclusion)), t.context.getGI) {
                const i = t.context.getGI(null, t);
                i !== null && e.push(new gh(i))
            }
            return e
        }
        setupAmbientOcclusion(t) {
            let e = this.aoNode;
            e === null && t.material.aoMap && (e = ng), t.context.getAO && (e = t.context.getAO(e, t)), e !== null && (tl.assign(e), t.context.ambientOcclusion = tl)
        }
        setupLightingModel() {}
        setupLighting(t) {
            const {
                material: e
            } = t, {
                backdropNode: s,
                backdropAlphaNode: n,
                emissiveNode: i
            } = this, o = this.lights === !0 && t.renderer.lighting.enabled, a = o || this.lightsNode !== null, c = o ? this.setupMaterialLightings(t) : [], h = a ? this.lightsNode || t.lightsNode : null;
            let l = this.setupOutgoingLight(t);
            if (h && (c.length > 0 || h.getScope().hasLights)) {
                const d = this.setupLightingModel(t) || null;
                l = _g(h, d, c, s, n)
            } else s !== null && (l = H(n !== null ? ee(l, s, n) : s));
            return (i && i.isNode === !0 || e.emissive && e.emissive.isColor === !0) && (Qc.assign(H(i || Jm)), l = l.add(Qc)), l
        }
        setupFog(t, e) {
            const s = t.fogNode;
            return s && (_o.assign(e), e = Q(s.toVar())), e
        }
        setupPremultipliedAlpha(t, e) {
            return vl(e)
        }
        setupOutput(t, e) {
            return this.fog === !0 && (e = this.setupFog(t, e)), this.premultipliedAlpha === !0 && (e = this.setupPremultipliedAlpha(t, e)), e
        }
        setDefaultValues(t) {
            for (const s in t) {
                const n = t[s];
                this[s] === void 0 && (this[s] = n, n && n.clone && (this[s] = n.clone()))
            }
            const e = Object.getOwnPropertyDescriptors(t.constructor.prototype);
            for (const s in e) Object.getOwnPropertyDescriptor(this.constructor.prototype, s) === void 0 && e[s].get !== void 0 && Object.defineProperty(this.constructor.prototype, s, e[s])
        }
        toJSON(t) {
            const e = t === void 0 || typeof t == "string";
            e && (t = {
                textures: {},
                images: {},
                nodes: {}
            });
            const s = oo.prototype.toJSON.call(this, t);
            s.inputNodes = {};
            for (const {
                    property: i,
                    childNode: o
                }
                of this._getNodeChildren()) s.inputNodes[i] = o.toJSON(t).uuid;

            function n(i) {
                const o = [];
                for (const a in i) {
                    const c = i[a];
                    delete c.metadata, o.push(c)
                }
                return o
            }
            if (e) {
                const i = n(t.textures),
                    o = n(t.images),
                    a = n(t.nodes);
                i.length > 0 && (s.textures = i), o.length > 0 && (s.images = o), a.length > 0 && (s.nodes = a)
            }
            return s
        }
        copy(t) {
            for (let e = Object.getPrototypeOf(this); e !== Object.prototype; e = Object.getPrototypeOf(e)) {
                const s = Object.getOwnPropertyDescriptors(e);
                for (const n in s)
                    if (s[n].set !== void 0 && t[n] !== void 0) {
                        const i = t[n];
                        this[n] && this[n].copy !== void 0 ? this[n].copy(i) : this[n] = i
                    }
            }
            for (const e in this)
                if (!/^(?:is[A-Z]|_)|^(?:id|uuid|version|type|userData|clippingPlanes)$/.test(e) && this[e] !== void 0 && t[e] !== void 0) {
                    const s = t[e];
                    this[e] && this[e].copy !== void 0 ? this[e].copy(s) : this[e] = s
                } return this.clippingPlanes = t.clippingPlanes ? t.clippingPlanes.map(e => e.clone()) : null, this.userData = JSON.parse(JSON.stringify(t.userData)), this
        }
    }
    const la = new Rc(-1, 1, 1, -1, 0, 1);
    class Dg extends sn {
        constructor(t = !1) {
            super();
            const e = t === !1 ? [0, -1, 0, 1, 2, 1] : [0, 2, 0, 0, 2, 0];
            this.setAttribute("position", new tn([-1, 3, 0, -1, -1, 0, 3, -1, 0], 3)), this.setAttribute("uv", new tn(e, 2))
        }
    }
    const kg = new Dg,
        Ug = Q(zo([-1, -1, 3]).element(Qi), zo([3, -1, -1]).element(Qi), 0, 1);
    class Wg extends Qu {
        constructor(t) {
            super(kg, t), this.camera = la, this.isQuadMesh = !0
        }
        async renderAsync(t) {
            Ms('QuadMesh: "renderAsync()" has been deprecated. Use "render()" and "await renderer.init();" when creating the renderer.'), await t.init(), t.render(this, la)
        }
        render(t) {
            const e = this.material.vertexNode;
            this.material.vertexNode = Ug, t.render(this, la), this.material.vertexNode = e
        }
    }

    function Hg(r, t = {}) {
        return t.toneMapping = r.toneMapping, t.toneMappingExposure = r.toneMappingExposure, t.outputColorSpace = r.outputColorSpace, t.renderTarget = r.getRenderTarget(), t.activeCubeFace = r.getActiveCubeFace(), t.activeMipmapLevel = r.getActiveMipmapLevel(), t.renderObjectFunction = r.getRenderObjectFunction(), t.pixelRatio = r.getPixelRatio(), t.mrt = r.getMRT(), t.clearColor = r.getClearColor(t.clearColor || new ae), t.clearAlpha = r.getClearAlpha(), t.autoClear = r.autoClear, t.autoClearColor = r.autoClearColor, t.autoClearDepth = r.autoClearDepth, t.autoClearStencil = r.autoClearStencil, t.opaque = r.opaque, t.transparent = r.transparent, t.scissorTest = r.getScissorTest(), t
    }

    function qg(r, t) {
        return t = Hg(r, t), r.setMRT(null), r.setRenderObjectFunction(null), r.setClearColor(0, 1), r.autoClear = !0, r.autoClearColor = !0, r.autoClearDepth = !0, r.autoClearStencil = !0, r.opaque = !0, r.transparent = !0, t
    }

    function Gg(r, t) {
        r.toneMapping = t.toneMapping, r.toneMappingExposure = t.toneMappingExposure, r.outputColorSpace = t.outputColorSpace, r.setRenderTarget(t.renderTarget, t.activeCubeFace, t.activeMipmapLevel), r.setRenderObjectFunction(t.renderObjectFunction), r.setPixelRatio(t.pixelRatio), r.setMRT(t.mrt), r.setClearColor(t.clearColor, t.clearAlpha), r.autoClear = t.autoClear, r.autoClearColor = t.autoClearColor, r.autoClearDepth = t.autoClearDepth, r.autoClearStencil = t.autoClearStencil, r.opaque = t.opaque, r.transparent = t.transparent, r.setScissorTest(t.scissorTest)
    }

    function $g(r, t = {}) {
        return t.background = r.background, t.backgroundNode = r.backgroundNode, t.overrideMaterial = r.overrideMaterial, t
    }

    function Xg(r, t) {
        return t = $g(r, t), r.background = null, r.backgroundNode = null, r.overrideMaterial = null, t
    }

    function Yg(r, t) {
        r.background = t.background, r.backgroundNode = t.backgroundNode, r.overrideMaterial = t.overrideMaterial
    }

    function Jg(r, t, e) {
        return e = qg(r, e), e = Xg(t, e), e
    }

    function Zg(r, t, e) {
        Gg(r, e), Yg(t, e)
    }
    const Ah = O(([r]) => hn(D(52.9829189).mul(hn(Yn(r, ft(.06711056, .00583715))))), {
            position: "vec2",
            return: "float"
        }),
        gn = O(([r, t, e]) => {
            const s = D(2.399963229728653),
                n = qn(D(r).add(.5).div(D(t))),
                i = D(r).mul(s).add(e);
            return ft(nl(i), $n(i)).mul(n)
        }, {
            sampleIndex: "int",
            samplesCount: "int",
            phi: "float",
            return: "vec2"
        }),
        Kg = O(({
            texture: r,
            uv: t
        }) => {
            const s = H().toVar();
            return jt(t.x.lessThan(1e-4), () => {
                s.assign(H(1, 0, 0))
            }).ElseIf(t.y.lessThan(1e-4), () => {
                s.assign(H(0, 1, 0))
            }).ElseIf(t.z.lessThan(1e-4), () => {
                s.assign(H(0, 0, 1))
            }).ElseIf(t.x.greaterThan(1 - 1e-4), () => {
                s.assign(H(-1, 0, 0))
            }).ElseIf(t.y.greaterThan(1 - 1e-4), () => {
                s.assign(H(0, -1, 0))
            }).ElseIf(t.z.greaterThan(1 - 1e-4), () => {
                s.assign(H(0, 0, -1))
            }).Else(() => {
                const i = r.sample(t.add(H(-.01, 0, 0))).r.sub(r.sample(t.add(H(.01, 0, 0))).r),
                    o = r.sample(t.add(H(0, -.01, 0))).r.sub(r.sample(t.add(H(0, .01, 0))).r),
                    a = r.sample(t.add(H(0, 0, -.01))).r.sub(r.sample(t.add(H(0, 0, .01))).r);
                s.assign(H(i, o, a))
            }), s.normalize()
        });
    class Qg extends ir {
        static get type() {
            return "Texture3DNode"
        }
        constructor(t, e = null, s = null) {
            super(t, e, s), this.isTexture3DNode = !0
        }
        getInputType() {
            return "texture3D"
        }
        getDefaultUV() {
            return H(.5, .5, .5)
        }
        setUpdateMatrix() {}
        generateUV(t, e) {
            return e.build(t, this.sampler === !0 ? "vec3" : "ivec3")
        }
        generateOffset(t, e) {
            return e.build(t, "ivec3")
        }
        normal(t) {
            return Kg({
                texture: this,
                uv: t
            })
        }
    }
    const vh = Mt(Qg).setParameterLength(1, 3);
    H(1.6605, -.1246, -.0182), H(-.5876, 1.1329, -.1006), H(-.0728, -.0083, 1.1187), H(.6274, .0691, .0164), H(.3293, .9195, .088), H(.0433, .0113, .8956);
    class ht extends k {
        static get type() {
            return "CodeNode"
        }
        constructor(t = "", e = [], s = "") {
            super("code"), this.isCodeNode = !0, this.global = !0, this.code = t, this.includes = e, this.language = s
        }
        isCacheable() {
            return !1
        }
        setIncludes(t) {
            return this.includes = t, this
        }
        getIncludes() {
            return this.includes
        }
        generate(t) {
            const e = this.getIncludes(t);
            for (const n of e) n.build(t, "void");
            const s = t.getCodeFromNode(this, this.getNodeType(t));
            return s.code = this.code, s.code
        }
        serialize(t) {
            super.serialize(t), t.code = this.code, t.language = this.language
        }
        deserialize(t) {
            super.deserialize(t), this.code = t.code, this.language = t.language
        }
    }
    let hr;

    function ur(r) {
        hr = hr || new WeakMap;
        let t = hr.get(r);
        return t === void 0 && hr.set(r, t = {}), t
    }

    function ha(r) {
        const t = ur(r);
        return t.shadowMatrix || (t.shadowMatrix = Z("mat4").setGroup(G).onRenderUpdate(e => ((r.castShadow !== !0 || e.renderer.shadowMap.enabled === !1) && (r.shadow.camera.coordinateSystem !== e.camera.coordinateSystem && (r.shadow.camera.coordinateSystem = e.camera.coordinateSystem, r.shadow.camera.updateProjectionMatrix()), r.shadow.updateMatrices(r)), r.shadow.matrix)))
    }

    function jg(r, t = Xo) {
        const e = ha(r).mul(t);
        return e.xyz.div(e.w)
    }

    function ua(r) {
        const t = ur(r);
        return t.position || (t.position = Z(new S).setGroup(G).onRenderUpdate((e, s) => s.value.setFromMatrixPosition(r.matrixWorld)))
    }

    function t0(r) {
        const t = ur(r);
        return t.targetPosition || (t.targetPosition = Z(new S).setGroup(G).onRenderUpdate((e, s) => s.value.setFromMatrixPosition(r.target.matrixWorld)))
    }

    function bh(r) {
        const t = ur(r);
        return t.viewPosition || (t.viewPosition = O(({
            camera: e
        }) => e.isArrayCamera && e.cameras.length > 0 ? Rs.mul(Q(ua(r), 1)).xyz : t.viewPositionUniform || (t.viewPositionUniform = Z(new S).setGroup(G).onRenderUpdate(({
            camera: s
        }, n) => {
            n.value = n.value || new S, n.value.setFromMatrixPosition(r.matrixWorld), n.value.applyMatrix4(s.matrixWorldInverse)
        }))).once()())
    }
    const zh = r => Rs.transformDirection(ua(r).sub(t0(r)));
    Ye("vec3", "totalDiffuse"), Ye("vec3", "totalSpecular"), Ye("vec3", "outgoingLight");
    class e0 {
        constructor() {
            this.weakMaps = {}
        }
        _getWeakMap(t) {
            const e = t.length;
            let s = this.weakMaps[e];
            return s === void 0 && (s = new WeakMap, this.weakMaps[e] = s), s
        }
        get(t) {
            let e = this._getWeakMap(t);
            for (let s = 0; s < t.length - 1; s++)
                if (e = e.get(t[s]), e === void 0) return;
            return e.get(t[t.length - 1])
        }
        set(t, e) {
            let s = this._getWeakMap(t);
            for (let n = 0; n < t.length - 1; n++) {
                const i = t[n];
                s.has(i) === !1 && s.set(i, new WeakMap), s = s.get(i)
            }
            return s.set(t[t.length - 1], e), this
        }
        delete(t) {
            let e = this._getWeakMap(t);
            for (let s = 0; s < t.length - 1; s++)
                if (e = e.get(t[s]), e === void 0) return !1;
            return e.delete(t[t.length - 1])
        }
    }
    const dr = new WeakMap,
        Ch = new e0,
        yn = [],
        s0 = r => {
            let t = dr.get(r);
            return t === void 0 && (t = new ca, t.colorNode = Q(0, 0, 0, 1), t.isShadowPassMaterial = !0, t.name = "ShadowMaterial", t.blending = 0, t.fog = !1, dr.set(r, t)), t
        },
        n0 = r => {
            const t = dr.get(r);
            t !== void 0 && (t.dispose(), dr.delete(r))
        },
        i0 = (r, t, e) => {
            yn[0] = r, yn[1] = t;
            let s = Ch.get(yn);
            return (s === void 0 || s.shadowType !== e) && (s = (n, i, o, a, c, h, l, d, u) => {
                (n.castShadow === !0 || n.receiveShadow && e === 3) && (n.onBeforeShadow(r, n, o, t.camera, a, i.overrideMaterial, h), r.renderObject(n, i, o, a, c, h, l, d, u), n.onAfterShadow(r, n, o, t.camera, a, i.overrideMaterial, h))
            }, s.shadowType = e, Ch.set(yn, s)), yn[0] = null, yn[1] = null, s
        };
    class r0 extends k {
        static get type() {
            return "ShadowBaseNode"
        }
        constructor(t) {
            super(), this.light = t, this.updateBeforeType = nt.RENDER, this.isShadowBaseNode = !0
        }
        isCacheable() {
            return !1
        }
        getShadowMaterial() {
            return s0(this.light)
        }
        disposeShadowMaterial() {
            n0(this.light)
        }
        getShadowRenderObjectFunction(t, e = this.light.shadow) {
            return i0(t, e, t.shadowMap.type)
        }
        setupShadowPosition({
            context: t,
            material: e
        }) {
            _h.assign(e.receivedShadowPositionNode || t.shadowPositionWorld || Xo)
        }
    }
    const _h = Ye("vec3", "shadowPositionWorld"),
        Fh = new WeakMap;

    function o0(r) {
        let t = Fh.get(r);
        return t === void 0 && (t = {
            mapSize: St("mapSize", "vec2", r).setGroup(G),
            radius: St("radius", "float", r).setGroup(G)
        }, Fh.set(r, t)), t
    }
    const a0 = O(({
            depthTexture: r,
            shadowCoord: t,
            depthLayer: e
        }) => {
            let s = Pt(r, t.xy).setName("t_basic");
            return r.isArrayTexture && (s = s.depth(e)), s.compare(t.z)
        }),
        c0 = O(({
            depthTexture: r,
            shadowCoord: t,
            shadow: e,
            depthLayer: s
        }) => {
            const n = (l, d) => {
                    let u = Pt(r, l);
                    return r.isArrayTexture && (u = u.depth(s)), u.compare(d)
                },
                {
                    mapSize: i,
                    radius: o
                } = o0(e),
                a = ft(1).div(i),
                c = o.mul(a),
                h = Ah(dn.xy).mul(6.28318530718);
            return Je(n(t.xy.add(gn(0, 5, h).mul(c)), t.z), n(t.xy.add(gn(1, 5, h).mul(c)), t.z), n(t.xy.add(gn(2, 5, h).mul(c)), t.z), n(t.xy.add(gn(3, 5, h).mul(c)), t.z), n(t.xy.add(gn(4, 5, h).mul(c)), t.z)).mul(1 / 5)
        }),
        l0 = O(({
            depthTexture: r,
            shadowCoord: t,
            depthLayer: e
        }, s) => {
            let n = Pt(r).sample(t.xy);
            r.isArrayTexture && (n = n.depth(e)), n = n.rg;
            const i = n.x,
                o = zs(1e-7, n.y.mul(n.y)),
                a = s.renderer.reversedDepthBuffer ? Xn(i, t.z) : Xn(t.z, i),
                c = D(1).toVar();
            return jt(a.notEqual(1), () => {
                const h = t.z.sub(i);
                let l = o.div(o.add(h.mul(h)));
                l = Jn(Se(l, .3).div(.65)), c.assign(zs(a, l))
            }), c
        }),
        h0 = O(({
            samples: r,
            radius: t,
            size: e,
            shadowPass: s,
            depthLayer: n
        }) => {
            const i = D(0).toVar("meanVertical"),
                o = D(0).toVar("squareMeanVertical"),
                a = r.lessThanEqual(D(1)).select(D(0), D(2).div(r.sub(1))),
                c = r.lessThanEqual(D(1)).select(D(0), D(-1));
            Ke({
                start: ct(0),
                end: ct(r),
                type: "int",
                condition: "<"
            }, ({
                i: l
            }) => {
                const d = c.add(D(l).mul(a));
                let u = s.sample(Je(dn.xy, ft(0, d).mul(t)).div(e));
                s.value.isArrayTexture && (u = u.depth(n)), u = u.x, i.addAssign(u), o.addAssign(u.mul(u))
            }), i.divAssign(r), o.divAssign(r);
            const h = qn(o.sub(i.mul(i)).max(0));
            return ft(i, h)
        }),
        u0 = O(({
            samples: r,
            radius: t,
            size: e,
            shadowPass: s,
            depthLayer: n
        }) => {
            const i = D(0).toVar("meanHorizontal"),
                o = D(0).toVar("squareMeanHorizontal"),
                a = r.lessThanEqual(D(1)).select(D(0), D(2).div(r.sub(1))),
                c = r.lessThanEqual(D(1)).select(D(0), D(-1));
            Ke({
                start: ct(0),
                end: ct(r),
                type: "int",
                condition: "<"
            }, ({
                i: l
            }) => {
                const d = c.add(D(l).mul(a));
                let u = s.sample(Je(dn.xy, ft(d, 0).mul(t)).div(e));
                s.value.isArrayTexture && (u = u.depth(n)), i.addAssign(u.x), o.addAssign(Je(u.y.mul(u.y), u.x.mul(u.x)))
            }), i.divAssign(r), o.divAssign(r);
            const h = qn(o.sub(i.mul(i)).max(0));
            return ft(i, h)
        }),
        d0 = [a0, c0, null, l0];
    let da;
    const pr = new Wg;
    class Ph extends r0 {
        static get type() {
            return "ShadowNode"
        }
        constructor(t, e = null) {
            super(t), this.shadow = e || t.shadow, this.shadowMap = null, this.vsmShadowMapVertical = null, this.vsmShadowMapHorizontal = null, this.vsmMaterialVertical = null, this.vsmMaterialHorizontal = null, this._node = null, this._currentShadowType = null, this._cameraFrameId = new WeakMap, this.isShadowNode = !0, this.depthLayer = 0
        }
        setupShadowFilter(t, {
            filterFn: e,
            depthTexture: s,
            shadowCoord: n,
            shadow: i,
            depthLayer: o
        }) {
            const a = n.x.greaterThanEqual(0).and(n.x.lessThanEqual(1)).and(n.y.greaterThanEqual(0)).and(n.y.lessThanEqual(1)).and(n.z.lessThanEqual(1)),
                c = e({
                    depthTexture: s,
                    shadowCoord: n,
                    shadow: i,
                    depthLayer: o
                });
            return a.select(c, D(1))
        }
        setupShadowCoord(t, e) {
            const {
                shadow: s
            } = this, {
                renderer: n
            } = t, i = s.biasNode || St("bias", "float", s).setGroup(G);
            let o = e,
                a;
            if (s.camera.isOrthographicCamera || n.logarithmicDepthBuffer !== !0) o = o.xyz.div(o.w), a = o.z;
            else {
                const c = o.w;
                o = o.xy.div(c);
                const h = St("near", "float", s.camera).setGroup(G),
                    l = St("far", "float", s.camera).setGroup(G);
                a = Zo(c.negate(), h, l)
            }
            return o = H(o.x, o.y.oneMinus(), n.reversedDepthBuffer ? a.sub(i) : a.add(i)), o
        }
        getShadowFilterFn(t) {
            return d0[t]
        }
        setupRenderTarget(t, e) {
            const s = new Di(t.mapSize.width, t.mapSize.height);
            s.name = "ShadowDepthTexture", s.compareFunction = e.renderer.reversedDepthBuffer ? 518 : 515;
            const n = e.createRenderTarget(t.mapSize.width, t.mapSize.height);
            return n.texture.name = "ShadowMap", n.texture.type = t.mapType, n.depthTexture = s, {
                shadowMap: n,
                depthTexture: s
            }
        }
        setupShadow(t) {
            const {
                renderer: e,
                camera: s
            } = t, {
                light: n,
                shadow: i
            } = this, {
                depthTexture: o,
                shadowMap: a
            } = this.setupRenderTarget(i, t), c = e.shadowMap.type, h = e.hasCompatibility(sc.TEXTURE_COMPARE);
            if (c === 1 && h ? (o.minFilter = 1006, o.magFilter = 1006) : (o.minFilter = 1003, o.magFilter = 1003), i.camera.coordinateSystem = s.coordinateSystem, i.camera._reversedDepth = e.reversedDepthBuffer, i.camera.updateProjectionMatrix(), c === 3 && i.isPointLightShadow !== !0) {
                o.compareFunction = null, a.depth > 1 ? (a._vsmShadowMapVertical || (a._vsmShadowMapVertical = t.createRenderTarget(i.mapSize.width, i.mapSize.height, {
                    format: 1030,
                    type: 1016,
                    depth: a.depth,
                    depthBuffer: !1
                }), a._vsmShadowMapVertical.texture.name = "VSMVertical"), this.vsmShadowMapVertical = a._vsmShadowMapVertical, a._vsmShadowMapHorizontal || (a._vsmShadowMapHorizontal = t.createRenderTarget(i.mapSize.width, i.mapSize.height, {
                    format: 1030,
                    type: 1016,
                    depth: a.depth,
                    depthBuffer: !1
                }), a._vsmShadowMapHorizontal.texture.name = "VSMHorizontal"), this.vsmShadowMapHorizontal = a._vsmShadowMapHorizontal) : (this.vsmShadowMapVertical = t.createRenderTarget(i.mapSize.width, i.mapSize.height, {
                    format: 1030,
                    type: 1016,
                    depthBuffer: !1
                }), this.vsmShadowMapHorizontal = t.createRenderTarget(i.mapSize.width, i.mapSize.height, {
                    format: 1030,
                    type: 1016,
                    depthBuffer: !1
                }));
                let N = Pt(o);
                o.isArrayTexture && (N = N.depth(this.depthLayer));
                let v = Pt(this.vsmShadowMapVertical.texture);
                o.isArrayTexture && (v = v.depth(this.depthLayer));
                const A = St("blurSamples", "float", i).setGroup(G),
                    z = St("radius", "float", i).setGroup(G),
                    C = St("mapSize", "vec2", i).setGroup(G),
                    F = _s(t.getSharedContext());
                let _ = this.vsmMaterialVertical || (this.vsmMaterialVertical = new ca);
                _.contextNode = F, _.fragmentNode = h0({
                    samples: A,
                    radius: z,
                    size: C,
                    shadowPass: N,
                    depthLayer: this.depthLayer
                }), _.name = "VSMVertical", _ = this.vsmMaterialHorizontal || (this.vsmMaterialHorizontal = new ca), _.contextNode = F, _.fragmentNode = u0({
                    samples: A,
                    radius: z,
                    size: C,
                    shadowPass: v,
                    depthLayer: this.depthLayer
                }), _.name = "VSMHorizontal"
            }
            const l = St("intensity", "float", i).setGroup(G),
                d = St("normalBias", "float", i).setGroup(G),
                u = ha(n),
                p = Yo.mul(d);
            let f;
            !e.highPrecision || t.material.receivedShadowPositionNode || t.context.shadowPositionWorld ? f = u.mul(_h.add(p)) : f = Z("mat4").onObjectUpdate(({
                object: v
            }, A) => A.value.multiplyMatrices(u.value, v.matrixWorld)).mul(Ht).add(u.mul(Q(p, 0)));
            const m = this.setupShadowCoord(t, f),
                y = i.filterNode || this.getShadowFilterFn(e.shadowMap.type) || null;
            if (y === null) throw new Error("THREE.WebGPURenderer: Shadow map type not supported yet.");
            const x = c === 3 && i.isPointLightShadow !== !0 ? this.vsmShadowMapHorizontal.texture : o,
                g = this.setupShadowFilter(t, {
                    filterFn: y,
                    shadowTexture: a.texture,
                    depthTexture: x,
                    shadowCoord: m,
                    shadow: i,
                    depthLayer: this.depthLayer
                });
            let w;
            e.shadowMap.transmitted === !0 && (a.texture.isCubeTexture ? w = fn(a.texture, m.xyz) : (w = Pt(a.texture, m), o.isArrayTexture && (w = w.depth(this.depthLayer))));
            let M;
            w ? M = ee(1, g.rgb.mix(w, 1), l.mul(w.a)).toVar() : M = ee(1, g, l).toVar(), this.shadowMap = a, this.shadow.map = a, this.shadow.needsUpdate = !0;
            const T = `${this.light.type} Shadow [ ${this.light.name||"ID: "+this.light.id} ]`;
            return w && w.toInspector(`${T} / Color`, () => this.shadowMap.texture.isCubeTexture ? fn(this.shadowMap.texture, Rl()) : Pt(this.shadowMap.texture)), M.toInspector(`${T} / Depth`, () => {
                const N = St("near", "float", this.shadow.camera),
                    v = St("far", "float", this.shadow.camera);
                let A;
                this.shadowMap.texture.isCubeTexture ? A = fn(this.shadowMap.depthTexture, Rl()).r : A = Pt(this.shadowMap.depthTexture).r;
                let z;
                return this.shadow.camera.isPerspectiveCamera ? z = Dl(A, N, v) : z = Nm(A, N, v), z = si(z, N, v), z.oneMinus()
            })
        }
        setup(t) {
            if (t.renderer.shadowMap.enabled !== !1) return O(() => {
                const e = t.renderer.shadowMap.type;
                this._currentShadowType !== e && (this._reset(), this._node = null);
                let s = this._node;
                return this.setupShadowPosition(t), s === null && (this._node = s = this.setupShadow(t), this._currentShadowType = e), t.material.receivedShadowNode && (s = t.material.receivedShadowNode(s)), s
            })()
        }
        renderShadow(t) {
            const {
                shadow: e,
                shadowMap: s,
                light: n
            } = this, {
                renderer: i,
                scene: o
            } = t;
            e.updateMatrices(n), s.setSize(e.mapSize.width, e.mapSize.height, s.depth);
            const a = o.name;
            o.name = `Shadow Map [ ${n.name||"ID: "+n.id} ]`, i.render(o, e.camera), o.name = a
        }
        updateShadow(t) {
            const {
                shadowMap: e,
                shadow: s
            } = this, {
                renderer: n,
                scene: i,
                camera: o
            } = t, a = n.shadowMap.type, c = s.camera.layers.mask;
            s.camera.layers.mask & 4294967294 || (s.camera.layers.mask = o.layers.mask);
            const h = n.getRenderObjectFunction();
            da = Jg(n, i, da), i.overrideMaterial = this.getShadowMaterial(), n.setRenderObjectFunction(this.getShadowRenderObjectFunction(n, this.shadow || this.light.shadow)), n.setClearColor(0, 0), n.setRenderTarget(e);
            const l = i.matrixWorldAutoUpdate;
            i.matrixWorldAutoUpdate = !1, this.renderShadow(t), i.matrixWorldAutoUpdate = l, n.setRenderObjectFunction(h), a === 3 && s.isPointLightShadow !== !0 && this.vsmPass(n), s.camera.layers.mask = c, Zg(n, i, da)
        }
        vsmPass(t) {
            const {
                shadow: e
            } = this, s = this.shadowMap.depth;
            this.vsmShadowMapVertical.setSize(e.mapSize.width, e.mapSize.height, s), this.vsmShadowMapHorizontal.setSize(e.mapSize.width, e.mapSize.height, s), t.setRenderTarget(this.vsmShadowMapVertical), pr.material = this.vsmMaterialVertical, pr.render(t), t.setRenderTarget(this.vsmShadowMapHorizontal), pr.material = this.vsmMaterialHorizontal, pr.render(t)
        }
        dispose() {
            this._reset(), super.dispose()
        }
        _reset() {
            this._currentShadowType = null, this.disposeShadowMaterial(), this.shadowMap && (this.shadowMap.dispose(), this.shadowMap = null), this.vsmShadowMapVertical !== null && (this.vsmShadowMapVertical.dispose(), this.vsmShadowMapVertical = null, this.vsmMaterialVertical.dispose(), this.vsmMaterialVertical = null), this.vsmShadowMapHorizontal !== null && (this.vsmShadowMapHorizontal.dispose(), this.vsmShadowMapHorizontal = null, this.vsmMaterialHorizontal.dispose(), this.vsmMaterialHorizontal = null)
        }
        updateBefore(t) {
            if (t.renderer._precompilationState !== null) return;
            const {
                shadow: e
            } = this;
            let s = e.needsUpdate || e.autoUpdate;
            s && (this._cameraFrameId.get(t.camera) === t.frameId && (s = !1), this._cameraFrameId.set(t.camera, t.frameId)), s && (this.updateShadow(t), e.needsUpdate = !1)
        }
    }
    const p0 = (r, t) => new Ph(r, t),
        f0 = new ae,
        Eh = new ot,
        oi = new S,
        pa = new S,
        m0 = [new S(-1, 0, 0), new S(1, 0, 0), new S(0, 1, 0), new S(0, -1, 0), new S(0, 0, 1), new S(0, 0, -1)],
        g0 = [new S(0, 1, 0), new S(0, 1, 0), new S(0, 0, -1), new S(0, 0, 1), new S(0, 1, 0), new S(0, 1, 0)],
        y0 = [new S(1, 0, 0), new S(-1, 0, 0), new S(0, 1, 0), new S(0, -1, 0), new S(0, 0, 1), new S(0, 0, -1)],
        x0 = [new S(0, -1, 0), new S(0, -1, 0), new S(0, 0, 1), new S(0, 0, -1), new S(0, -1, 0), new S(0, -1, 0)],
        Rh = (r, t, e, s, n) => {
            const {
                reversedDepthBuffer: i,
                logarithmicDepthBuffer: o
            } = n;
            if (o === !0) return d => Zo(d.mul(r).negate(), t, e).add(s);
            const a = e.sub(t),
                c = t.mul(e).div(a.mul(r));
            let h, l;
            return i === !0 ? (h = t.div(a).add(s).negate().toConst(), l = c.toConst()) : (h = e.div(a).add(s).toConst(), l = c.negate().toConst()), d => h.add(l.div(d))
        },
        w0 = O(({
            depthTexture: r,
            bd3D: t,
            dp: e
        }) => fn(r, t).compare(e)),
        M0 = O(({
            depthTexture: r,
            bd3D: t,
            distance: e,
            shadow: s
        }, n) => {
            const i = St("radius", "float", s).setGroup(G),
                o = St("mapSize", "vec2", s).setGroup(G),
                a = St("near", "float", s.camera).setGroup(G),
                c = St("far", "float", s.camera).setGroup(G),
                h = St("bias", "float", s).setGroup(G),
                l = i.div(o.x).toConst(),
                d = un(t),
                u = Gn(Io(t, d.x.greaterThan(d.z).select(H(0, 1, 0), H(1, 0, 0)))).toConst(),
                p = Io(t, u).toConst(),
                f = Ah(dn.xy).mul(6.28318530718).toConst(),
                m = Rh(e, a, c, h, n.renderer),
                y = D(0).toVar();
            return Ke(5, ({
                i: x
            }) => {
                const g = gn(x, 5, f),
                    w = t.add(u.mul(g.x).add(p.mul(g.y)).mul(l)).toConst(),
                    M = un(w).toConst(),
                    T = zs(M.x, M.y, M.z).toConst();
                y.addAssign(fn(r, w).compare(m(T)))
            }), y.mul(1 / 5)
        }),
        T0 = O(({
            filterFn: r,
            depthTexture: t,
            shadowCoord: e,
            shadow: s
        }, n) => {
            const i = e.xyz.toConst(),
                o = i.abs().toConst(),
                a = o.x.max(o.y).max(o.z),
                c = Z("float").setGroup(G).onRenderUpdate(() => s.camera.near),
                h = Z("float").setGroup(G).onRenderUpdate(() => s.camera.far),
                l = St("bias", "float", s).setGroup(G),
                d = D(1).toVar();
            return jt(a.sub(h).lessThanEqual(0).and(a.sub(c).greaterThanEqual(0)), () => {
                const u = i.normalize(),
                    p = i.length(),
                    m = Rh(p, c, h, l, n.renderer)(a.div(p));
                d.assign(r({
                    depthTexture: t,
                    bd3D: u,
                    dp: m,
                    distance: p,
                    shadow: s
                }))
            }), d
        });
    class S0 extends Ph {
        static get type() {
            return "PointShadowNode"
        }
        constructor(t, e = null) {
            super(t, e)
        }
        getShadowFilterFn(t) {
            return t === 0 ? w0 : M0
        }
        setupShadowCoord(t, e) {
            return e
        }
        setupShadowFilter(t, {
            filterFn: e,
            depthTexture: s,
            shadowCoord: n,
            shadow: i
        }) {
            return T0({
                filterFn: e,
                depthTexture: s,
                shadowCoord: n,
                shadow: i
            })
        }
        setupRenderTarget(t, e) {
            const s = new id(t.mapSize.width);
            s.name = "PointShadowDepthTexture", s.compareFunction = e.renderer.reversedDepthBuffer ? 518 : 515;
            const n = e.createCubeRenderTarget(t.mapSize.width);
            return n.texture.name = "PointShadowMap", n.depthTexture = s, {
                shadowMap: n,
                depthTexture: s
            }
        }
        renderShadow(t) {
            const {
                shadow: e,
                shadowMap: s,
                light: n
            } = this, {
                renderer: i,
                scene: o
            } = t, a = e.camera, c = e.matrix, h = i.coordinateSystem === 2001, l = h ? m0 : y0, d = h ? g0 : x0;
            s.setSize(e.mapSize.width, e.mapSize.width);
            const u = i.autoClear,
                p = i.getClearColor(f0),
                f = i.getClearAlpha();
            i.autoClear = !1, i.setClearColor(e.clearColor, e.clearAlpha);
            for (let m = 0; m < 6; m++) {
                i.setRenderTarget(s, m), i.clear();
                const y = n.distance || a.far;
                y !== a.far && (a.far = y, a.updateProjectionMatrix()), oi.setFromMatrixPosition(n.matrixWorld), a.position.copy(oi), pa.copy(a.position), pa.add(l[m]), a.up.copy(d[m]), a.lookAt(pa), a.updateMatrixWorld(), c.makeTranslation(-oi.x, -oi.y, -oi.z), Eh.multiplyMatrices(a.projectionMatrix, a.matrixWorldInverse), e._frustum.setFromProjectionMatrix(Eh, a.coordinateSystem, a.reversedDepth);
                const x = o.name;
                o.name = `Point Light Shadow [ ${n.name||"ID: "+n.id} ] - Face ${m+1}`, i.render(o, a), o.name = x
            }
            i.autoClear = u, i.setClearColor(p, f)
        }
    }
    const N0 = (r, t) => new S0(r, t);
    class Ls extends aa {
        static get type() {
            return "AnalyticLightNode"
        }
        constructor(t = null) {
            super(), this.light = t, this.color = new ae, this.colorNode = t && t.colorNode || Z(this.color).setGroup(G), this.baseColorNode = null, this.shadowNode = null, this.shadowColorNode = null, this.isAnalyticLightNode = !0, this.updateType = nt.FRAME, t && t.shadow && (this._shadowDisposeListener = () => {
                this.disposeShadow()
            }, t.addEventListener("dispose", this._shadowDisposeListener))
        }
        dispose() {
            this._shadowDisposeListener && this.light.removeEventListener("dispose", this._shadowDisposeListener), super.dispose()
        }
        disposeShadow() {
            this.shadowNode !== null && (this.shadowNode.dispose(), this.shadowNode = null, this.shadowColorNode = null, this.colorNode = this.baseColorNode, this.baseColorNode = null, this.needsUpdate = !0)
        }
        getHash() {
            return this.light.uuid
        }
        getLightVector(t) {
            return bh(this.light).sub(t.context.positionView || qt)
        }
        setupDirect() {}
        setupDirectRectArea() {}
        setupShadowNode() {
            return p0(this.light)
        }
        setupShadow(t) {
            const {
                renderer: e
            } = t;
            if (e.shadowMap.enabled === !1) return;
            let s = this.shadowColorNode;
            if (s === null) {
                const n = this.light.shadow.shadowNode;
                let i;
                n !== void 0 ? i = Y(n) : i = this.setupShadowNode(), this.shadowNode = i, this.shadowColorNode = s = this.colorNode.mul(i), this.baseColorNode = this.colorNode
            }
            t.context.getShadow && (s = t.context.getShadow(this, t)), this.colorNode = s
        }
        setup(t) {
            this.colorNode = this.baseColorNode || this.colorNode, this.light.castShadow ? t.object.receiveShadow && this.setupShadow(t) : this.shadowNode !== null && this.disposeShadow();
            const e = this.setupDirect(t),
                s = this.setupDirectRectArea(t);
            e && t.lightsNode.setupDirectLight(t, this, e), s && t.lightsNode.setupDirectRectAreaLight(t, this, s)
        }
        update() {
            const {
                light: t
            } = this;
            this.color.copy(t.color).multiplyScalar(t.intensity)
        }
    }
    const Ih = O(({
            lightDistance: r,
            cutoffDistance: t,
            decayExponent: e
        }) => {
            const s = r.pow(e).max(.01).reciprocal();
            return t.greaterThan(0).select(s.mul(r.div(t).pow4().oneMinus().clamp().pow2()), s)
        }, {
            lightDistance: "float",
            cutoffDistance: "float",
            decayExponent: "float",
            return: "float"
        }),
        A0 = ({
            color: r,
            lightVector: t,
            cutoffDistance: e,
            decayExponent: s
        }) => {
            const n = t.normalize(),
                i = t.length(),
                o = Ih({
                    lightDistance: i,
                    cutoffDistance: e,
                    decayExponent: s
                }),
                a = r.mul(o);
            return {
                lightDirection: n,
                lightColor: a
            }
        };
    class Bh extends Ls {
        static get type() {
            return "PointLightNode"
        }
        constructor(t = null) {
            super(t), this.cutoffDistanceNode = Z(0).setGroup(G), this.decayExponentNode = Z(2).setGroup(G)
        }
        update(t) {
            const {
                light: e
            } = this;
            super.update(t), this.cutoffDistanceNode.value = e.distance, this.decayExponentNode.value = e.decay
        }
        setupShadowNode() {
            return N0(this.light)
        }
        setupDirect(t) {
            return A0({
                color: this.colorNode,
                lightVector: this.getLightVector(t),
                cutoffDistance: this.cutoffDistanceNode,
                decayExponent: this.decayExponentNode
            })
        }
    }
    const v0 = O(([r, t]) => {
        const e = r.x,
            s = r.y,
            n = r.z;
        let i = t.element(0).mul(.886227);
        return i = i.add(t.element(1).mul(2 * .511664).mul(s)), i = i.add(t.element(2).mul(2 * .511664).mul(n)), i = i.add(t.element(3).mul(2 * .511664).mul(e)), i = i.add(t.element(4).mul(2 * .429043).mul(e).mul(s)), i = i.add(t.element(5).mul(2 * .429043).mul(s).mul(n)), i = i.add(t.element(6).mul(n.mul(n).mul(.743125).sub(.247708))), i = i.add(t.element(7).mul(2 * .429043).mul(e).mul(n)), i = i.add(t.element(8).mul(.429043).mul(Ft(e, e).sub(Ft(s, s)))), i
    });
    /**
     * @license
     * Copyright 2010-2026 Three.js Authors
     * SPDX-License-Identifier: MIT
     */
    const Vs = bs("vec3", "worldStart"),
        fr = bs("vec3", "worldEnd"),
        Lh = bs("float", "lineDistance"),
        Qe = bs("vec4", "worldPos"),
        Vh = O(({
            start: r,
            end: t
        }) => {
            const e = ms.element(2).element(2),
                s = ms.element(3).element(2);
            return e.greaterThan(0).select(s.negate().div(e.add(1)), s.mul(-.5).div(e)).sub(r.z).div(t.z.sub(r.z))
        }, {
            start: "vec4",
            end: "vec4",
            return: "float"
        }),
        b0 = O(({
            p1: r,
            p2: t,
            p3: e,
            p4: s
        }) => {
            const n = r.sub(e),
                i = s.sub(e),
                o = t.sub(r),
                a = n.dot(i),
                c = i.dot(o),
                h = n.dot(o),
                l = i.dot(i),
                u = o.dot(o).mul(l).sub(c.mul(c)),
                f = a.mul(c).sub(h.mul(l)).div(u).clamp(),
                m = a.add(c.mul(f)).div(l).clamp();
            return ft(f, m)
        }, {
            p1: "vec3",
            p2: "vec3",
            p3: "vec3",
            p4: "vec3",
            return: "vec2"
        });
    O(({
        material: r
    }) => {
        const t = r._useDash,
            e = r._useWorldUnits,
            s = Re("instanceStart"),
            n = Re("instanceEnd"),
            i = Q(sr.mul(Q(s, 1))).toVar("start"),
            o = Q(sr.mul(Q(n, 1))).toVar("end");
        let a, c;
        t && (a = D(Re("instanceDistanceStart")).toVar("distanceStart"), c = D(Re("instanceDistanceEnd")).toVar("distanceEnd")), e && (Vs.assign(i.xyz), fr.assign(o.xyz));
        const h = ti.z.div(ti.w),
            l = ms.element(2).element(3).equal(-1);
        if (jt(l, () => {
                jt(i.z.lessThan(0).and(o.z.greaterThan(0)), () => {
                    const x = Vh({
                        start: i,
                        end: o
                    });
                    o.assign(Q(ee(i.xyz, o.xyz, x), o.w)), t && c.assign(ee(a, c, x))
                }).ElseIf(o.z.lessThan(0).and(i.z.greaterThanEqual(0)), () => {
                    const x = Vh({
                        start: o,
                        end: i
                    });
                    i.assign(Q(ee(o.xyz, i.xyz, x), i.w)), t && a.assign(ee(c, a, x))
                })
            }), t) {
            const x = r.dashScaleNode ? D(r.dashScaleNode) : Qm,
                g = r.offsetNode ? D(r.offsetNode) : eg;
            let w = se.y.lessThan(.5).select(x.mul(a), x.mul(c));
            w = w.add(g), Lh.assign(w)
        }
        const d = ms.mul(i),
            u = ms.mul(o),
            p = d.xyz.div(d.w),
            f = u.xyz.div(u.w),
            m = f.xy.sub(p.xy).toVar();
        m.x.assign(m.x.mul(h)), m.assign(m.normalize());
        const y = Q().toVar();
        if (e) {
            const x = o.xyz.sub(i.xyz).normalize(),
                g = l.select(ee(i.xyz, o.xyz, .5).normalize(), H(0, 0, -1)),
                w = x.cross(g).normalize(),
                M = x.cross(w);
            Qe.assign(se.y.lessThan(.5).select(i, o));
            const T = ta.mul(.5);
            Qe.addAssign(Q(se.x.lessThan(0).select(w.mul(T), w.mul(T).negate()), 0)), t || (Qe.addAssign(Q(se.y.lessThan(.5).select(x.mul(T).negate(), x.mul(T)), 0)), Qe.addAssign(Q(M.mul(T), 0)), jt(se.y.greaterThan(1).or(se.y.lessThan(0)), () => {
                Qe.subAssign(Q(M.mul(2).mul(T), 0))
            })), y.assign(ms.mul(Qe));
            const N = H().toVar();
            N.assign(se.y.lessThan(.5).select(p, f)), jt(y.w.greaterThan(0), () => {
                y.z.assign(N.z.mul(y.w))
            })
        } else {
            const x = ft(m.y, m.x.negate()).toVar("offset");
            m.x.assign(m.x.div(h)), x.x.assign(x.x.div(h)), x.assign(se.x.lessThan(0).select(x.negate(), x)), jt(se.y.lessThan(0), () => {
                x.assign(x.sub(m))
            }).ElseIf(se.y.greaterThan(1), () => {
                x.assign(x.add(m))
            }), x.assign(x.mul(ta)), x.assign(x.div(ti.w.div(am))), y.assign(se.y.lessThan(.5).select(d, u)), x.assign(x.mul(y.w)), y.assign(y.add(Q(x, 0, 0)))
        }
        return y
    })(), O(({
        material: r,
        renderer: t
    }) => {
        const e = r._useAlphaToCoverage,
            s = r._useDash,
            n = r._useWorldUnits,
            i = ei();
        if (s) {
            const a = r.dashSizeNode ? D(r.dashSizeNode) : jm,
                c = r.gapSizeNode ? D(r.gapSizeNode) : tg;
            Fo.assign(a), jc.assign(c), i.y.lessThan(-1).or(i.y.greaterThan(1)).discard(), Lh.mod(Fo.add(jc)).greaterThan(Fo).discard()
        }
        const o = D(1).toVar("alpha");
        if (n) {
            const a = D().toVar(),
                c = ms.element(2).element(3).notEqual(-1).toConst();
            jt(c, () => {
                const l = fr.xy.sub(Vs.xy),
                    d = Qe.xy.sub(Vs.xy).dot(l).div(l.dot(l)).clamp();
                a.assign(Vs.xy.add(l.mul(d)).sub(Qe.xy).length())
            }).Else(() => {
                const l = Qe.xyz.normalize().mul(1e5),
                    d = fr.sub(Vs),
                    u = b0({
                        p1: Vs,
                        p2: fr,
                        p3: H(0, 0, 0),
                        p4: l
                    }),
                    p = Vs.add(d.mul(u.x)),
                    f = l.mul(u.y),
                    m = p.sub(f);
                a.assign(m.length())
            });
            const h = a.div(ta);
            if (!s)
                if (e && t.currentSamples > 0) {
                    const l = h.fwidth();
                    o.assign(Cs(l.negate().add(.5), l.add(.5), h).oneMinus())
                } else h.greaterThan(.5).discard()
        } else if (e && t.currentSamples > 0) {
            const a = i.x,
                c = i.y.greaterThan(0).select(i.y.sub(1), i.y.add(1)),
                h = a.mul(a).add(c.mul(c)),
                l = D(h.fwidth()).toVar("dlen");
            jt(i.y.abs().greaterThan(1), () => {
                o.assign(Cs(l.oneMinus(), l.add(1), h).oneMinus())
            })
        } else jt(i.y.abs().greaterThan(1), () => {
            const a = i.x,
                c = i.y.greaterThan(0).select(i.y.sub(1), i.y.add(1));
            a.mul(a).add(c.mul(c)).greaterThan(1).discard()
        });
        return o
    })(), H(.04), D(1), Ye("vec3"), Ye("float"), Ye("vec3");
    class Oh extends Ls {
        static get type() {
            return "AmbientLightNode"
        }
        constructor(t = null) {
            super(t)
        }
        setup({
            context: t
        }) {
            t.irradiance.addAssign(this.colorNode)
        }
    }
    class Dh extends Ls {
        static get type() {
            return "DirectionalLightNode"
        }
        constructor(t = null) {
            super(t)
        }
        setupDirect() {
            const t = this.colorNode;
            return {
                lightDirection: zh(this.light),
                lightColor: t
            }
        }
    }
    class kh extends Ls {
        static get type() {
            return "HemisphereLightNode"
        }
        constructor(t = null) {
            super(t), this.lightPositionNode = ua(t), this.lightDirectionNode = this.lightPositionNode.normalize(), this.groundColorNode = Z(new ae).setGroup(G)
        }
        update(t) {
            const {
                light: e
            } = this;
            super.update(t), this.lightPositionNode.object3d = e, this.groundColorNode.value.copy(e.groundColor).multiplyScalar(e.intensity)
        }
        setup(t) {
            const {
                colorNode: e,
                groundColorNode: s,
                lightDirectionNode: n
            } = this, o = Yo.dot(n).mul(.5).add(.5), a = ee(s, e, o);
            t.context.irradiance.addAssign(a)
        }
    }
    class mr extends Ls {
        static get type() {
            return "SpotLightNode"
        }
        constructor(t = null) {
            super(t), this.coneCosNode = Z(0).setGroup(G), this.penumbraCosNode = Z(0).setGroup(G), this.cutoffDistanceNode = Z(0).setGroup(G), this.decayExponentNode = Z(0).setGroup(G), this.colorNode = Z(this.color).setGroup(G)
        }
        update(t) {
            super.update(t);
            const {
                light: e
            } = this;
            this.coneCosNode.value = Math.cos(e.angle), this.penumbraCosNode.value = Math.cos(e.angle * (1 - e.penumbra)), this.cutoffDistanceNode.value = e.distance, this.decayExponentNode.value = e.decay
        }
        getSpotAttenuation(t, e) {
            const {
                coneCosNode: s,
                penumbraCosNode: n
            } = this;
            return Cs(s, n, e)
        }
        getLightCoord(t) {
            const e = t.getNodeProperties(this);
            let s = e.projectionUV;
            return s === void 0 && (s = jg(this.light, t.context.positionWorld), e.projectionUV = s), s
        }
        setupDirect(t) {
            const {
                colorNode: e,
                cutoffDistanceNode: s,
                decayExponentNode: n,
                light: i
            } = this, o = this.getLightVector(t), a = o.normalize(), c = a.dot(zh(i)), h = this.getSpotAttenuation(t, c), l = o.length(), d = Ih({
                lightDistance: l,
                cutoffDistance: s,
                decayExponent: n
            });
            let u = e.mul(h).mul(d),
                p, f;
            return i.colorNode ? (f = this.getLightCoord(t), p = i.colorNode(f)) : i.map && (f = this.getLightCoord(t), p = Pt(i.map, f.xy).onRenderUpdate(() => i.map)), p && (u = f.mul(2).sub(1).abs().lessThan(1).all().select(u.mul(p), u)), {
                lightColor: u,
                lightDirection: a
            }
        }
    }
    class Uh extends mr {
        static get type() {
            return "IESSpotLightNode"
        }
        constructor(t = null) {
            super(t), this._iesTextureNode = null
        }
        getSpotAttenuation(t, e) {
            const s = this.light.iesMap;
            let n = null;
            if (s && s.isTexture === !0) {
                const i = this.getLightCoord(t).sub(.5);
                this._iesTextureNode = Pt(s);
                const o = D(.5).div(ft(Is(this._iesTextureNode))),
                    a = ji(rl(i.y, i.x), -Math.PI, Math.PI).add(o.y),
                    c = ji(e.acos(), 0, Math.PI, o.x, D(1).sub(o.x));
                n = this._iesTextureNode.sample(ft(c, a)).level(0).r
            } else n = super.getSpotAttenuation(t, e);
            return n
        }
        update(t) {
            super.update(t), this._iesTextureNode !== null && this.light.iesMap && (this._iesTextureNode.value = this.light.iesMap)
        }
    }
    class Wh extends Ls {
        static get type() {
            return "LightProbeNode"
        }
        constructor(t = null) {
            super(t);
            const e = [];
            for (let s = 0; s < 9; s++) e.push(new S);
            this.lightProbe = he(e).setGroup(G)
        }
        update(t) {
            const {
                light: e
            } = this;
            super.update(t);
            for (let s = 0; s < 9; s++) this.lightProbe.array[s].copy(e.sh.coefficients[s]).multiplyScalar(e.intensity)
        }
        setup(t) {
            const e = v0(Yo, this.lightProbe);
            t.context.irradiance.addAssign(e)
        }
    }
    const z0 = O(([r, t]) => {
        const e = r.abs().sub(t);
        return Ki(zs(e, 0)).add(Ro(zs(e.x, e.y), 0))
    }, {
        p: "vec2",
        b: "vec2",
        return: "float"
    });
    class Hh extends mr {
        static get type() {
            return "ProjectorLightNode"
        }
        update(t) {
            super.update(t);
            const e = this.light;
            if (this.penumbraCosNode.value = Math.min(Math.cos(e.angle * (1 - e.penumbra)), .99999), e.aspect === null) {
                let s = 1;
                e.map !== null && (s = e.map.width / e.map.height), e.shadow.aspect = s
            } else e.shadow.aspect = e.aspect
        }
        getSpotAttenuation(t) {
            const e = D(0),
                s = this.penumbraCosNode,
                n = ha(this.light).mul(t.context.positionWorld || Xo);
            return jt(n.w.greaterThan(0), () => {
                const i = n.xyz.div(n.w),
                    o = z0(i.xy.sub(ft(.5)), ft(.5)),
                    a = Po(-1, Se(1, il(s)).sub(1));
                e.assign(Bo(o.mul(-2).mul(a)))
            }), e
        }
    }
    const fa = new ot;
    let ai = null;
    class qh extends Ls {
        static get type() {
            return "RectAreaLightNode"
        }
        constructor(t = null) {
            super(t), this.halfHeight = Z(new S).setGroup(G), this.halfWidth = Z(new S).setGroup(G), this.updateType = nt.RENDER
        }
        update(t) {
            super.update(t);
            const {
                light: e
            } = this;
            fa.extractRotation(e.matrixWorld), this.halfWidth.value.set(e.width * .5, 0, 0), this.halfHeight.value.set(0, e.height * .5, 0), this.halfWidth.value.applyMatrix4(fa), this.halfHeight.value.applyMatrix4(fa)
        }
        setupDirectRectArea(t) {
            let e, s;
            t.isAvailable("float32Filterable") ? (e = Pt(ai.LTC_FLOAT_1), s = Pt(ai.LTC_FLOAT_2)) : (e = Pt(ai.LTC_HALF_1), s = Pt(ai.LTC_HALF_2));
            const {
                colorNode: n,
                light: i
            } = this, o = bh(i), a = Rs.mul(Q(this.halfWidth, 0)).xyz, c = Rs.mul(Q(this.halfHeight, 0)).xyz;
            return {
                lightColor: n,
                lightPosition: o,
                halfWidth: a,
                halfHeight: c,
                ltc_1: e,
                ltc_2: s
            }
        }
        static setLTC(t) {
            ai = t
        }
    }
    new ht(`
vec4 tsl_textureGather( const int comp, sampler2D map, vec2 coord, ivec2 offset, bool flipY ) {
	if ( flipY ) offset.y = - offset.y;
	vec2 size = vec2( textureSize( map, 0 ) );
	vec2 st = floor( coord * size + vec2( offset ) - 0.5 );
	vec4 ij = vec4( st + 0.5, st + 1.5 ) / size.xyxy;
	vec4 ret = vec4(
		textureLod( map, ij.xw, 0.0 )[ comp ],
		textureLod( map, ij.zw, 0.0 )[ comp ],
		textureLod( map, ij.zy, 0.0 )[ comp ],
		textureLod( map, ij.xy, 0.0 )[ comp ]
	);
	return flipY ? ret.wzyx : ret;
}
`), new ht(`
vec4 tsl_textureGather_array( const int comp, sampler2DArray map, vec3 coord, ivec2 offset, bool flipY ) {
	if ( flipY ) offset.y = - offset.y;
	vec2 size = vec2( textureSize( map, 0 ).xy );
	vec2 st = floor( coord.xy * size + vec2( offset ) - 0.5 );
	vec4 ij = vec4( st + 0.5, st + 1.5 ) / size.xyxy;
	vec4 ret = vec4(
		textureLod( map, vec3( ij.xw, coord.z ), 0.0 )[ comp ],
		textureLod( map, vec3( ij.zw, coord.z ), 0.0 )[ comp ],
		textureLod( map, vec3( ij.zy, coord.z ), 0.0 )[ comp ],
		textureLod( map, vec3( ij.xy, coord.z ), 0.0 )[ comp ]
	);
	return flipY ? ret.wzyx : ret;
}
`), new ht(`
vec4 tsl_textureGatherCompare( sampler2DShadow map, vec2 coord, ivec2 offset, float ref, bool flipY ) {
	if ( flipY ) offset.y = - offset.y;
	vec2 size = vec2( textureSize( map, 0 ) );
	vec2 st = floor( coord * size + vec2( offset ) - 0.5 );
	vec4 ij = vec4( st + 0.5, st + 1.5 ) / size.xyxy;
	vec4 ret = vec4(
		textureLod( map, vec3( ij.xw, ref ), 0.0 ),
		textureLod( map, vec3( ij.zw, ref ), 0.0 ),
		textureLod( map, vec3( ij.zy, ref ), 0.0 ),
		textureLod( map, vec3( ij.xy, ref ), 0.0 )
	);
	return flipY ? ret.wzyx : ret;
}
`), new ht(`
vec4 tsl_textureGatherCompare_array( sampler2DArrayShadow map, vec3 coord, ivec2 offset, float ref, bool flipY ) {
	if ( flipY ) offset.y = - offset.y;
	vec2 size = vec2( textureSize( map, 0 ).xy );
	vec2 st = floor( coord.xy * size + vec2( offset ) - 0.5 );
	vec4 ij = vec4( st + 0.5, st + 1.5 ) / size.xyxy;
	vec4 ret = vec4(
		texture( map, vec4( ij.xw, coord.z, ref ) ),
		texture( map, vec4( ij.zw, coord.z, ref ) ),
		texture( map, vec4( ij.zy, coord.z, ref ) ),
		texture( map, vec4( ij.xy, coord.z, ref ) )
	);
	return flipY ? ret.wzyx : ret;
}
`), new ht("uint tsl_packSnorm4x8( vec4 v ) { uvec4 u = uvec4( ivec4( round( clamp( v, -1.0, 1.0 ) * 127.0 ) ) & 0xff ); return u.x | u.y << 8 | u.z << 16 | u.w << 24; }"), new ht("uint tsl_packUnorm4x8( vec4 v ) { uvec4 u = uvec4( round( clamp( v, 0.0, 1.0 ) * 255.0 ) ); return u.x | u.y << 8 | u.z << 16 | u.w << 24; }"), new ht("vec4 tsl_unpackSnorm4x8( uint x ) { return max( vec4( ivec4( x << 24, x << 16, x << 8, x ) >> 24 ) / 127.0, -1.0 ); }"), new ht("vec4 tsl_unpackUnorm4x8( uint x ) { return vec4( uvec4( x, x >> 8, x >> 16, x >> 24 ) & 0xffu ) / 255.0; }");
    const ma = typeof self < "u" && self.GPUShaderStage ? self.GPUShaderStage : {
        VERTEX: 1,
        FRAGMENT: 2,
        COMPUTE: 4
    };
    class C0 {
        constructor() {
            this.texture = null, this.mipLevel = 0, this.origin = {
                x: 0,
                y: 0,
                z: 0
            }, this.aspect = "all"
        }
        reset() {
            this.texture = null, this.mipLevel = 0, this.origin.x = 0, this.origin.y = 0, this.origin.z = 0, this.aspect = "all"
        }
    }
    class _0 extends C0 {
        constructor() {
            super(), this.colorSpace = "srgb", this.premultipliedAlpha = !1
        }
        reset() {
            super.reset(), this.colorSpace = "srgb", this.premultipliedAlpha = !1
        }
    }
    new _0, Vn.READ_ONLY + "", Vn.WRITE_ONLY + "", Vn.READ_WRITE + "", ma.VERTEX, ma.FRAGMENT, ma.COMPUTE, new ht("fn tsl_xor( a : bool, b : bool ) -> bool { return ( a || b ) && !( a && b ); }"), new ht("fn tsl_mod_float( x : f32, y : f32 ) -> f32 { return x - y * floor( x / y ); }"), new ht("fn tsl_mod_vec2( x : vec2f, y : vec2f ) -> vec2f { return x - y * floor( x / y ); }"), new ht("fn tsl_mod_vec3( x : vec3f, y : vec3f ) -> vec3f { return x - y * floor( x / y ); }"), new ht("fn tsl_mod_vec4( x : vec4f, y : vec4f ) -> vec4f { return x - y * floor( x / y ); }"), new ht("fn tsl_equals_bool( a : bool, b : bool ) -> bool { return a == b; }"), new ht("fn tsl_equals_bvec2( a : vec2f, b : vec2f ) -> vec2<bool> { return vec2<bool>( a.x == b.x, a.y == b.y ); }"), new ht("fn tsl_equals_bvec3( a : vec3f, b : vec3f ) -> vec3<bool> { return vec3<bool>( a.x == b.x, a.y == b.y, a.z == b.z ); }"), new ht("fn tsl_equals_bvec4( a : vec4f, b : vec4f ) -> vec4<bool> { return vec4<bool>( a.x == b.x, a.y == b.y, a.z == b.z, a.w == b.w ); }"), new ht("fn tsl_repeatWrapping_float( coord: f32 ) -> f32 { return fract( coord ); }"), new ht("fn tsl_mirrorWrapping_float( coord: f32 ) -> f32 { let mirrored = fract( coord * 0.5 ) * 2.0; return 1.0 - abs( 1.0 - mirrored ); }"), new ht("fn tsl_clampWrapping_float( coord: f32 ) -> f32 { return clamp( coord, 0.0, 1.0 ); }"), new ht(`
fn tsl_inverse_mat2( m : mat2x2<f32> ) -> mat2x2<f32> {

	let det = m[ 0 ][ 0 ] * m[ 1 ][ 1 ] - m[ 0 ][ 1 ] * m[ 1 ][ 0 ];

	return mat2x2<f32>(
		m[ 1 ][ 1 ], - m[ 0 ][ 1 ],
		- m[ 1 ][ 0 ], m[ 0 ][ 0 ]
	) * ( 1.0 / det );

}
`), new ht(`
fn tsl_inverse_mat3( m : mat3x3<f32> ) -> mat3x3<f32> {

	let a00 = m[ 0 ][ 0 ]; let a01 = m[ 0 ][ 1 ]; let a02 = m[ 0 ][ 2 ];
	let a10 = m[ 1 ][ 0 ]; let a11 = m[ 1 ][ 1 ]; let a12 = m[ 1 ][ 2 ];
	let a20 = m[ 2 ][ 0 ]; let a21 = m[ 2 ][ 1 ]; let a22 = m[ 2 ][ 2 ];

	let b01 = a22 * a11 - a12 * a21;
	let b11 = - a22 * a10 + a12 * a20;
	let b21 = a21 * a10 - a11 * a20;

	let det = a00 * b01 + a01 * b11 + a02 * b21;

	return mat3x3<f32>(
		b01, ( - a22 * a01 + a02 * a21 ), ( a12 * a01 - a02 * a11 ),
		b11, ( a22 * a00 - a02 * a20 ), ( - a12 * a00 + a02 * a10 ),
		b21, ( - a21 * a00 + a01 * a20 ), ( a11 * a00 - a01 * a10 )
	) * ( 1.0 / det );

}
`), new ht(`
fn tsl_inverse_mat4( m : mat4x4<f32> ) -> mat4x4<f32> {

	let a00 = m[ 0 ][ 0 ]; let a01 = m[ 0 ][ 1 ]; let a02 = m[ 0 ][ 2 ]; let a03 = m[ 0 ][ 3 ];
	let a10 = m[ 1 ][ 0 ]; let a11 = m[ 1 ][ 1 ]; let a12 = m[ 1 ][ 2 ]; let a13 = m[ 1 ][ 3 ];
	let a20 = m[ 2 ][ 0 ]; let a21 = m[ 2 ][ 1 ]; let a22 = m[ 2 ][ 2 ]; let a23 = m[ 2 ][ 3 ];
	let a30 = m[ 3 ][ 0 ]; let a31 = m[ 3 ][ 1 ]; let a32 = m[ 3 ][ 2 ]; let a33 = m[ 3 ][ 3 ];

	let b00 = a00 * a11 - a01 * a10;
	let b01 = a00 * a12 - a02 * a10;
	let b02 = a00 * a13 - a03 * a10;
	let b03 = a01 * a12 - a02 * a11;
	let b04 = a01 * a13 - a03 * a11;
	let b05 = a02 * a13 - a03 * a12;
	let b06 = a20 * a31 - a21 * a30;
	let b07 = a20 * a32 - a22 * a30;
	let b08 = a20 * a33 - a23 * a30;
	let b09 = a21 * a32 - a22 * a31;
	let b10 = a21 * a33 - a23 * a31;
	let b11 = a22 * a33 - a23 * a32;

	let det = b00 * b11 - b01 * b10 + b02 * b09 + b03 * b08 - b04 * b07 + b05 * b06;

	return mat4x4<f32>(
		a11 * b11 - a12 * b10 + a13 * b09,
		a02 * b10 - a01 * b11 - a03 * b09,
		a31 * b05 - a32 * b04 + a33 * b03,
		a22 * b04 - a21 * b05 - a23 * b03,
		a12 * b08 - a10 * b11 - a13 * b07,
		a00 * b11 - a02 * b08 + a03 * b07,
		a32 * b02 - a30 * b05 - a33 * b01,
		a20 * b05 - a22 * b02 + a23 * b01,
		a10 * b10 - a11 * b08 + a13 * b06,
		a01 * b08 - a00 * b10 - a03 * b06,
		a30 * b04 - a31 * b02 + a33 * b00,
		a21 * b02 - a20 * b04 - a23 * b00,
		a11 * b07 - a10 * b09 - a12 * b06,
		a00 * b09 - a01 * b07 + a02 * b06,
		a31 * b01 - a30 * b03 - a32 * b00,
		a20 * b03 - a21 * b01 + a22 * b00
	) * ( 1.0 / det );

}
`), new ht(`
fn tsl_biquadraticTexture( map : texture_2d<f32>, coord : vec2f, iRes : vec2u, level : u32 ) -> vec4f {

	let res = vec2f( iRes );

	let uvScaled = coord * res;
	let uvWrapping = ( ( uvScaled % res ) + res ) % res;

	// https://www.shadertoy.com/view/WtyXRy

	let uv = uvWrapping - 0.5;
	let iuv = floor( uv );
	let f = fract( uv );

	let rg1 = textureLoad( map, vec2u( iuv + vec2( 0.5, 0.5 ) ) % iRes, level );
	let rg2 = textureLoad( map, vec2u( iuv + vec2( 1.5, 0.5 ) ) % iRes, level );
	let rg3 = textureLoad( map, vec2u( iuv + vec2( 0.5, 1.5 ) ) % iRes, level );
	let rg4 = textureLoad( map, vec2u( iuv + vec2( 1.5, 1.5 ) ) % iRes, level );

	return mix( mix( rg1, rg2, f.x ), mix( rg3, rg4, f.x ), f.y );

}
`), new ht(`
fn tsl_biquadraticTexture_array( map : texture_2d_array<f32>, coord : vec2f, iRes : vec2u, layer : u32, level : u32 ) -> vec4f {

	let res = vec2f( iRes );

	let uvScaled = coord * res;
	let uvWrapping = ( ( uvScaled % res ) + res ) % res;

	// https://www.shadertoy.com/view/WtyXRy

	let uv = uvWrapping - 0.5;
	let iuv = floor( uv );
	let f = fract( uv );

	let rg1 = textureLoad( map, vec2u( iuv + vec2( 0.5, 0.5 ) ) % iRes, layer, level );
	let rg2 = textureLoad( map, vec2u( iuv + vec2( 1.5, 0.5 ) ) % iRes, layer, level );
	let rg3 = textureLoad( map, vec2u( iuv + vec2( 0.5, 1.5 ) ) % iRes, layer, level );
	let rg4 = textureLoad( map, vec2u( iuv + vec2( 1.5, 1.5 ) ) % iRes, layer, level );

	return mix( mix( rg1, rg2, f.x ), mix( rg3, rg4, f.x ), f.y );

}
`);
    const F0 = new Map([
        [Int8Array, ["sint8", "snorm8"]],
        [Uint8Array, ["uint8", "unorm8"]],
        [Int16Array, ["sint16", "snorm16"]],
        [Uint16Array, ["uint16", "unorm16"]],
        [Int32Array, ["sint32"]],
        [Uint32Array, ["uint32"]],
        [Float32Array, ["float32"]]
    ]);
    typeof Float16Array < "u" && F0.set(Float16Array, ["float16"]);
    class Gh extends Wi {
        constructor(t, e, s, n, i, o) {
            super(t, e, s, n, i, o), this.iesMap = null
        }
        copy(t, e) {
            return super.copy(t, e), this.iesMap = t.iesMap, this
        }
    }
    class $h extends Wi {
        constructor(t, e, s, n, i, o) {
            super(t, e, s, n, i, o), this.aspect = null
        }
        copy(t, e) {
            return super.copy(t, e), this.aspect = t.aspect, this
        }
    }
    Ec.registerNode(Bh), Ic.registerNode(Dh), Lc.registerNode(qh), Wi.registerNode(mr), Bc.registerNode(Oh), vc.registerNode(kh), Vc.registerNode(Wh), Gh.registerNode(Uh), $h.registerNode(Hh), Ec.registerNode(Bh), Ic.registerNode(Dh), Lc.registerNode(qh), Wi.registerNode(mr), Bc.registerNode(Oh), vc.registerNode(kh), Vc.registerNode(Wh), Gh.registerNode(Uh), $h.registerNode(Hh);
    class je {
        constructor(t) {
            q(this, "state");
            this.state = t >>> 0
        }
        next() {
            let t = this.state += 1831565813;
            return t = Math.imul(t ^ t >>> 15, t | 1), t ^= t + Math.imul(t ^ t >>> 7, t | 61), ((t ^ t >>> 14) >>> 0) / 4294967296
        }
        range(t, e) {
            return t + (e - t) * this.next()
        }
        int(t, e) {
            return t + Math.floor(this.next() * (e - t + 1))
        }
        gaussian() {
            const t = 1 - this.next(),
                e = this.next();
            return Math.sqrt(-2 * Math.log(t)) * Math.cos(2 * Math.PI * e)
        }
        fork(t) {
            let e = this.state ^ 2654435769;
            for (let s = 0; s < t.length; s++) e = Math.imul(e ^ t.charCodeAt(s), 16777619);
            return new je(e >>> 0)
        }
    }

    function Os(r) {
        let t = 3735928559,
            e = 1103547991;
        for (let s = 0; s < r.length; s++) {
            const n = r.charCodeAt(s);
            t = Math.imul(t ^ n, 2654435761), e = Math.imul(e ^ n, 1597334677)
        }
        return t = Math.imul(t ^ t >>> 16, 2246822507) ^ Math.imul(e ^ e >>> 13, 3266489909), e = Math.imul(e ^ e >>> 16, 2246822507) ^ Math.imul(t ^ t >>> 13, 3266489909), (t ^ e) >>> 0
    }
    const P0 = [
            [1, 1, 0],
            [-1, 1, 0],
            [1, -1, 0],
            [-1, -1, 0],
            [1, 0, 1],
            [-1, 0, 1],
            [1, 0, -1],
            [-1, 0, -1],
            [0, 1, 1],
            [0, -1, 1],
            [0, 1, -1],
            [0, -1, -1]
        ],
        ga = r => r * r * r * (r * (r * 6 - 15) + 10),
        Ds = (r, t, e) => r + (t - r) * e;
    class ya {
        constructor(t) {
            q(this, "perm", new Uint8Array(512));
            const e = new je(t),
                s = new Uint8Array(256);
            for (let n = 0; n < 256; n++) s[n] = n;
            for (let n = 255; n > 0; n--) {
                const i = Math.floor(e.next() * (n + 1)),
                    o = s[n];
                s[n] = s[i], s[i] = o
            }
            for (let n = 0; n < 512; n++) this.perm[n] = s[n & 255]
        }
        grad(t, e, s, n) {
            const i = P0[t % 12];
            return i[0] * e + i[1] * s + i[2] * n
        }
        at(t, e, s) {
            const n = this.perm,
                i = Math.floor(t),
                o = Math.floor(e),
                a = Math.floor(s);
            t -= i, e -= o, s -= a;
            const c = i & 255,
                h = o & 255,
                l = a & 255,
                d = ga(t),
                u = ga(e),
                p = ga(s),
                f = n[c] + h,
                m = n[f] + l,
                y = n[f + 1] + l,
                x = n[c + 1] + h,
                g = n[x] + l,
                w = n[x + 1] + l;
            return Ds(Ds(Ds(this.grad(n[m], t, e, s), this.grad(n[g], t - 1, e, s), d), Ds(this.grad(n[y], t, e - 1, s), this.grad(n[w], t - 1, e - 1, s), d), u), Ds(Ds(this.grad(n[m + 1], t, e, s - 1), this.grad(n[g + 1], t - 1, e, s - 1), d), Ds(this.grad(n[y + 1], t, e - 1, s - 1), this.grad(n[w + 1], t - 1, e - 1, s - 1), d), u), p)
        }
        fbm(t, e, s, n = 4) {
            let i = 0,
                o = .5,
                a = 1;
            for (let c = 0; c < n; c++) i += this.at(t * a, e * a, s * a) * o, a *= 2.03, o *= .5;
            return i
        }
        ridged(t, e, s, n = 4) {
            let i = 0,
                o = .5,
                a = 1;
            for (let c = 0; c < n; c++) {
                const h = 1 - Math.abs(this.at(t * a, e * a, s * a));
                i += h * h * o, a *= 2.1, o *= .5
            }
            return i
        }
    }
    const E0 = (r, t, e, s, n, i) => {
        const o = n * n,
            a = o * n,
            c = (h, l, d, u) => .5 * (2 * l + (-h + d) * n + (2 * h - 5 * l + 4 * d - u) * o + (-h + 3 * l - 3 * d + u) * a);
        return i.set(c(r.x, t.x, e.x, s.x), c(r.y, t.y, e.y, s.y), c(r.z, t.z, e.z, s.z))
    };
    class Xh {
        constructor() {
            q(this, "positions", []);
            q(this, "normals", []);
            q(this, "tangents", []);
            q(this, "uvs", []);
            q(this, "extras", []);
            q(this, "growth", []);
            q(this, "indices", [])
        }
        get vertexCount() {
            return this.positions.length / 3
        }
        add(t) {
            const {
                sides: e,
                perSpan: s
            } = t, n = t.points.length, i = t.tail ? [...t.points, ...t.tail.points] : t.points, o = t.tail ? [...t.radii, ...t.tail.radii] : t.radii, a = t.vScale ?? 1, c = [], h = [], l = i.length;
            for (let B = 0; B < l - 1; B++) {
                const X = i[Math.max(B - 1, 0)],
                    J = i[B],
                    st = i[B + 1],
                    $ = i[Math.min(B + 2, l - 1)];
                for (let gt = 0; gt < s; gt++) {
                    const Rt = gt / s;
                    c.push(E0(X, J, st, $, Rt, new S)), h.push(o[B] + (o[B + 1] - o[B]) * Rt)
                }
            }
            c.push(i[l - 1].clone()), h.push(o[l - 1]);
            const d = t.sink ? 3 : 0;
            if (d) {
                const B = c[0].clone().sub(c[1]).normalize();
                for (let X = 1; X <= d; X++) c.unshift(c[X - 1].clone().addScaledVector(B, t.sink / d)), h.unshift(h[0])
            }
            const u = c.length,
                p = [0];
            for (let B = 1; B < u; B++) p.push(p[B - 1] + c[B].distanceTo(c[B - 1]));
            for (let B = 0; B < u; B++) p[B] -= p[d] ?? 0;
            const f = Math.max(p[d + (n - 1) * s], 1e-6),
                m = [];
            for (let B = 0; B < u; B++) {
                const X = c[Math.max(B - 1, 0)],
                    J = c[Math.min(B + 1, u - 1)];
                m.push(new S().subVectors(J, X).normalize())
            }
            const y = m[0],
                x = new S(0, 1, 0);
            Math.abs(y.y) > .9 && x.set(1, 0, 0), x.sub(y.clone().multiplyScalar(x.dot(y))).normalize();
            const g = [],
                w = [];
            for (let B = 0; B < u; B++) {
                const X = m[B];
                x.sub(X.clone().multiplyScalar(x.dot(X))).normalize(), g.push(x.clone()), w.push(new S().crossVectors(X, x).normalize())
            }
            const M = [];
            for (let B = 0; B < u; B++) {
                const X = m[Math.max(B - 1, 0)],
                    J = m[Math.min(B + 1, u - 1)],
                    st = Math.acos(Math.min(1, Math.max(-1, X.dot(J)))),
                    $ = p[Math.min(B + 1, u - 1)] - p[Math.max(B - 1, 0)];
                M.push(st > 1e-4 ? $ / st : 1 / 0)
            }
            const T = M.map((B, X) => {
                    let J = 1 / 0;
                    for (let st = Math.max(0, X - 2); st <= Math.min(u - 1, X + 2); st++) J = Math.min(J, M[st]);
                    return J * .85
                }),
                N = [0];
            for (let B = 1; B < u; B++) {
                const X = p[B] - p[B - 1],
                    J = Math.PI * (h[B] + h[B - 1]);
                N.push(t.vAround ? N[B - 1] + X * t.vAround / Math.max(J, 1e-4) : p[B] * a)
            }
            const v = N[d];
            for (let B = 0; B < u; B++) N[B] -= v;
            const A = e + 1,
                z = [],
                C = [],
                F = [0, 0, 0],
                _ = this.vertexCount;
            for (let B = 0; B < u; B++) {
                const X = Math.min(1, Math.max(0, p[B]) / f);
                for (let J = 0; J <= e; J++) {
                    const st = J / e,
                        $ = st - (t.twist ?? 0) * X,
                        gt = $ * Math.PI * 2,
                        Rt = g[B].clone().multiplyScalar(Math.cos(gt)).addScaledVector(w[B], Math.sin(gt)),
                        yt = Math.min(t.shape ? t.shape(h[B], $, X, Math.max(0, p[B])) : h[B], T[B]);
                    z.push(c[B].clone().addScaledVector(Rt, yt)), C.push(Rt), this.uvs.push(st, N[B]), t.extra && t.extra($, X, F), this.extras.push(F[0], F[1], F[2]), this.growth.push((t.from ?? 0) + p[B])
                }
            }
            const R = new S,
                I = new S,
                L = new S,
                U = new S,
                et = new S;
            for (let B = 0; B < u; B++)
                for (let X = 0; X <= e; X++) {
                    const J = X % e,
                        st = z[B * A + J],
                        $ = z[B * A + (J + 1) % e],
                        gt = z[B * A + (J - 1 + e) % e],
                        Rt = z[Math.min(B + 1, u - 1) * A + J],
                        yt = z[Math.max(B - 1, 0) * A + J];
                    R.subVectors($, gt), I.subVectors(Rt, yt), L.crossVectors(R, I), L.lengthSq() < 1e-14 && L.copy(C[B * A + J]), L.normalize(), L.dot(C[B * A + J]) < .05 && L.lerp(C[B * A + J], .8).normalize(), this.positions.push(st.x, st.y, st.z), this.normals.push(L.x, L.y, L.z), U.copy(R).addScaledVector(L, -R.dot(L)), U.lengthSq() < 1e-14 && U.copy(w[B]), U.normalize();
                    const Jt = et.crossVectors(L, U).dot(I) < 0 ? -1 : 1;
                    this.tangents.push(U.x, U.y, U.z, Jt)
                }
            for (let B = 0; B < u - 1; B++)
                for (let X = 0; X < e; X++) {
                    const J = _ + B * A + X,
                        st = J + A;
                    this.indices.push(J, J + 1, st, J + 1, st + 1, st)
                }
        }
        build() {
            const t = new sn;
            t.setAttribute("position", new Ct(new Float32Array(this.positions), 3)), t.setAttribute("normal", new Ct(new Float32Array(this.normals), 3)), t.setAttribute("uv", new Ct(new Float32Array(this.uvs), 2)), t.setAttribute("tangent", new Ct(new Float32Array(this.tangents), 4)), t.setAttribute("extra", new Ct(new Float32Array(this.extras), 3)), t.setAttribute("growth", new Ct(new Float32Array(this.growth), 1));
            const e = this.vertexCount;
            return t.setIndex(new Ct(e > 65535 ? new Uint32Array(this.indices) : new Uint16Array(this.indices), 1)), t.computeBoundingSphere(), t.computeBoundingBox(), t
        }
    }
    const R0 = {
            seed: "kaze",
            height: 3.3,
            trunkThickness: .36,
            tapering: .62,
            branchTwist: 1.4,
            gnarliness: .55,
            gravityBend: .55,
            lean: .85,
            branches: 7,
            depth: 3,
            padSize: 1,
            autumn: .25
        },
        Le = new S(0, 1, 0),
        I0 = .42;
    class ci {
        constructor(t, e = 16) {
            q(this, "values", []);
            for (let s = 0; s < e + 3; s++) this.values.push(t.range(-1, 1))
        }
        at(t) {
            const e = Math.max(0, Math.min(.9999, t)) * (this.values.length - 3),
                s = Math.floor(e),
                n = e - s,
                i = n * n * (3 - 2 * n);
            return this.values[s] + (this.values[s + 1] - this.values[s]) * i
        }
    }
    class B0 {
        constructor(t = {}) {
            q(this, "params");
            q(this, "limbs", []);
            q(this, "pads", []);
            q(this, "wood");
            q(this, "woodStarts", []);
            q(this, "needles");
            q(this, "leaves");
            q(this, "foot", new S);
            q(this, "crown", new S);
            q(this, "reach", 0);
            q(this, "rng");
            q(this, "noise");
            this.params = {
                ...R0,
                ...t
            };
            const e = Os(this.params.seed);
            this.rng = new je(e), this.noise = new ya(e ^ 1540483477), this.growSkeleton(), this.wood = this.buildWood();
            const {
                needles: s,
                leaves: n
            } = this.buildFoliage();
            this.needles = s, this.leaves = n
        }
        growSkeleton() {
            const t = this.params,
                e = this.rng.fork("trunk"),
                s = e.range(0, Math.PI * 2),
                n = new S(Math.cos(s), 0, Math.sin(s)),
                i = new S().crossVectors(Le, n),
                o = new ci(e, 8),
                a = new ci(e, 8),
                c = e.range(-.3, .3),
                h = 34,
                l = [new S],
                d = new S,
                u = new S;
            for (let v = 1; v <= h; v++) {
                const A = v / h,
                    z = t.gnarliness,
                    C = Math.cos(Math.PI * (A * 2.3 + c)) * t.lean * 2 * (1 - .4 * A),
                    F = Math.sin(Math.PI * (A * 1.7 + c)) * t.lean * .6,
                    _ = gr(.02, .2, A);
                d.copy(Le).addScaledVector(n, (C + o.at(A) * z * .9) * _).addScaledVector(i, (F + a.at(A) * z * .9) * _).normalize(), u.addScaledVector(d, 1), l.push(u.clone())
            }
            const p = l[h].y,
                f = t.height * .84 / p;
            for (const v of l) v.multiplyScalar(f);
            const m = l.map((v, A) => this.trunkRadius(A / h)),
                y = {
                    points: l,
                    radii: m,
                    level: 0,
                    dead: !1,
                    from: 0
                };
            this.limbs.push(y), this.crown.copy(l[h]), this.growRoots();
            const x = this.rng.fork("limbs"),
                g = t.branches;
            let w = x.range(0, Math.PI * 2);
            const M = Math.floor(x.range(0, Math.min(3, g)));
            for (let v = 0; v < g; v++) {
                const A = .3 + .62 * (v + x.range(.2, .8)) / g;
                w += 2.39996 + x.range(-.4, .4);
                const {
                    point: z,
                    tangent: C
                } = this.along(y, A), F = new S(Math.cos(w), 0, Math.sin(w));
                F.addScaledVector(C, -F.dot(C)).normalize(), F.y += -.25 + A * .35, F.normalize();
                const _ = v === M && x.next() < .85,
                    R = _ ? t.height * x.range(.12, .2) : t.height * (.78 - .5 * A) * x.range(.8, 1.15),
                    I = this.trunkRadius(A) * (_ ? .42 : .55);
                this.growLimb(z, F, R, I, 1, _, x.fork(`l${v}`), this.lengthTo(y, A))
            }
            const T = this.rng.fork("apex");
            for (let v = 0; v < 4; v++) {
                const A = T.range(.86, .97),
                    {
                        point: z
                    } = this.along(y, A),
                    C = v / 4 * Math.PI * 2 + T.range(-.5, .5),
                    F = new S(Math.cos(C), .25, Math.sin(C)).normalize();
                this.growLimb(z, F, t.height * T.range(.12, .2), this.trunkRadius(A) * .5, t.depth, !1, T.fork(`a${v}`), this.lengthTo(y, A), I0)
            }
            const N = this.addPad(this.crown.clone(), t.height * .2, T, this.lengthTo(y, 1));
            this.endIn(y, N)
        }
        trunkRadius(t) {
            const e = this.params,
                s = Math.pow(1 - t, e.tapering * .85) * .72 + .16,
                n = 1 + .75 * Math.exp(-t * 13),
                i = 1 + e.gnarliness * .12 * this.noise.at(t * 7, 3.1, .7);
            return e.trunkThickness * s * n * i
        }
        lengthTo(t, e) {
            const s = t.points,
                n = Math.min(1, Math.max(0, e)) * (s.length - 1);
            let i = t.from;
            for (let a = 0; a < Math.floor(n); a++) i += s[a].distanceTo(s[a + 1]);
            const o = Math.min(Math.floor(n), s.length - 2);
            return i + s[o].distanceTo(s[o + 1]) * (n - Math.floor(n))
        }
        along(t, e) {
            const s = t.points,
                n = Math.min(.9999, Math.max(0, e)) * (s.length - 1),
                i = Math.floor(n),
                o = n - i,
                a = s[i].clone().lerp(s[i + 1], o),
                c = s[i + 1].clone().sub(s[i]).normalize(),
                h = t.radii[i] + (t.radii[i + 1] - t.radii[i]) * o;
            return {
                point: a,
                tangent: c,
                radius: h
            }
        }
        growRoots() {
            const t = this.params,
                e = this.rng.fork("roots"),
                s = e.int(4, 6),
                n = e.range(0, Math.PI * 2);
            for (let i = 0; i < s; i++) {
                const o = n + i / s * Math.PI * 2 + e.range(-.35, .35),
                    a = new S(Math.cos(o), 0, Math.sin(o)),
                    c = a.clone().multiplyScalar(t.trunkThickness * .4).add(new S(0, t.trunkThickness * .5, 0)),
                    h = t.trunkThickness * e.range(2.6, 4.4),
                    l = 9,
                    d = [c],
                    u = [t.trunkThickness * e.range(.42, .6)],
                    p = a.clone().add(new S(0, -.5, 0)).normalize(),
                    f = new ci(e, 5);
                for (let m = 1; m <= l; m++) {
                    const y = m / l;
                    p.y = -.12 - y * .45;
                    const x = f.at(y) * .5 * t.gnarliness;
                    p.applyAxisAngle(Le, x * .25).normalize(), d.push(d[m - 1].clone().addScaledVector(p, h / l)), u.push(u[0] * Math.pow(1 - y, 1.3) * .9 + .006)
                }
                this.limbs.push({
                    points: d,
                    radii: u,
                    level: -1,
                    dead: !1,
                    from: 0
                })
            }
        }
        growLimb(t, e, s, n, i, o, a, c, h = 1) {
            const l = this.params,
                u = Math.max(4, Math.min(22, Math.round(s / (i === 1 ? .13 : .09)))),
                p = e.clone(),
                f = [t.clone()],
                m = [n],
                y = new ci(a, 10),
                x = new ci(a, 10),
                g = new S,
                w = o ? .55 : .18 + (1 - l.tapering) * .3;
            for (let A = 1; A <= u; A++) {
                const z = A / u,
                    C = l.gravityBend * (i === 1 ? .16 : .1);
                if (p.y += -C * (1 - z) * 1.1 + C * 1.6 * z * z, g.crossVectors(p, Le), g.lengthSq() < 1e-6 && g.set(1, 0, 0), g.normalize(), p.addScaledVector(g, y.at(z) * l.gnarliness * .32).addScaledVector(Le, x.at(z) * l.gnarliness * .18).normalize(), Math.abs(p.y) > h) {
                    const F = Math.hypot(p.x, p.z),
                        _ = F > 1e-6 ? Math.sqrt(1 - h ** 2) / F : 0;
                    p.set(p.x * _, Math.sign(p.y) * h, p.z * _), _ === 0 && p.set(g.x, 0, g.z).normalize()
                }
                f.push(f[A - 1].clone().addScaledVector(p, s / u)), m.push(n * (1 - z * (1 - w) * (.6 + l.tapering * .4)))
            }
            if (o) {
                m[u] = n * .15, this.limbs.push({
                    points: f,
                    radii: m,
                    level: i,
                    dead: !0,
                    from: c
                });
                return
            }
            this.limbs.push({
                points: f,
                radii: m,
                level: i,
                dead: !1,
                from: c
            });
            const M = this.limbs[this.limbs.length - 1],
                T = this.lengthTo(M, 1);
            if (i >= l.depth) {
                this.endIn(M, this.addPad(f[u], s * .55 + .12, a, T));
                return
            }
            const N = i === 1 ? a.int(3, 5) : a.int(2, 3);
            let v = a.next() < .5 ? 1 : -1;
            for (let A = 0; A < N; A++) {
                const z = .3 + .62 * (A + a.range(.2, .8)) / N,
                    C = this.along(M, z);
                v = -v;
                const F = C.tangent.clone().applyAxisAngle(Le, v * a.range(.55, 1.15));
                F.y = F.y * .3 + a.range(-.05, .15), F.normalize();
                const _ = s * a.range(.42, .6) * (1 - z * .35);
                this.growLimb(C.point, F, _, C.radius * .62, i + 1, !1, a.fork(`c${A}`), this.lengthTo(M, z))
            }
            this.endIn(M, this.addPad(f[u], s * .32 + .12, a, T))
        }
        endIn(t, e) {
            const s = t.points,
                n = s.length - 1,
                i = s[n],
                o = i.clone().sub(s[n - 1]).normalize(),
                a = new S(o.x, Math.max(0, o.y), o.z);
            a.lengthSq() < 1e-6 && a.copy(Le), a.normalize();
            const c = e.centre.clone().addScaledVector(a, e.radius * .15),
                h = i.clone().addScaledVector(o, e.radius * .15),
                l = u => i.clone().multiplyScalar((1 - u) * (1 - u)).addScaledVector(h, 2 * (1 - u) * u).addScaledVector(c, u * u),
                d = t.radii[n];
            t.pad = e, t.tail = {
                points: [l(.5), l(1)],
                radii: [d * .85, d * .6]
            }
        }
        addPad(t, e, s, n) {
            this.reach = Math.max(this.reach, n);
            const i = this.params,
                o = Math.min(e, .62) * i.padSize * s.range(.85, 1.15),
                a = s.next() < i.autumn,
                c = t.clone().add(new S(0, o * .22, 0)),
                h = {
                    centre: c,
                    radius: o,
                    height: o * s.range(.42, .55),
                    turned: a,
                    growth: n
                };
            this.pads.push(h);
            const l = this.pads.length - 1,
                d = o > .25 ? s.int(2, 4) : 1;
            for (let y = 0; y < d; y++) {
                const x = s.range(0, Math.PI * 2),
                    g = s.range(.35, .75) * o,
                    w = o * s.range(.4, .65);
                this.pads.push({
                    centre: c.clone().add(new S(Math.cos(x) * g, s.range(-.1, .35) * o, Math.sin(x) * g)),
                    radius: w,
                    height: w * s.range(.55, .75),
                    turned: a,
                    growth: n + s.range(.05, .25)
                })
            }
            const u = this.pads.slice(l);
            let p = 0,
                f = 0;
            for (const y of u) {
                const x = y.centre.x - c.x,
                    g = y.centre.z - c.z;
                p = Math.max(p, Math.sqrt(x * x + g * g) + y.radius), f = Math.max(f, Math.abs(y.centre.y - c.y) + y.height)
            }
            const m = {
                centre: c.clone(),
                radius: p,
                height: f
            };
            for (const y of u) y.mass = m;
            return h
        }
        buildWood() {
            const t = this.params,
                e = new Xh,
                s = this.noise,
                n = this.rng.fork("shari").range(0, 1);
            return this.woodStarts = [], this.limbs.forEach((i, o) => {
                this.woodStarts[o] = e.vertexCount;
                const a = i.level === 0,
                    c = i.level === -1,
                    h = a ? 5 : 3,
                    l = a ? 7 : c ? 4 : 5,
                    d = l * (a ? 6 : c || i.level === 1 ? 4 : i.level === 2 ? 2 : 1),
                    u = a ? .15 + t.gnarliness * .18 : c ? .08 : i.dead ? .12 : .05,
                    p = a ? t.branchTwist : t.branchTwist * .3,
                    f = o * 7.31,
                    m = i.points.length;
                e.add({
                    points: i.points,
                    radii: i.radii,
                    tail: i.tail,
                    from: i.from,
                    sides: d,
                    perSpan: h,
                    twist: p,
                    vAround: l,
                    sink: a ? t.trunkThickness : void 0,
                    shape: (y, x, g) => {
                        const w = (x + p * g) * l,
                            M = Math.pow(Math.abs(Math.sin(Math.PI * w)), .45) - .62,
                            T = s.fbm(Math.cos(x * 6.283) * .9 + f, g * m * .35, Math.sin(x * 6.283) * .9, 3) * (a ? .5 : .22),
                            N = a || i.level === 1 ? Math.pow(Math.max(0, s.at(Math.cos(x * 6.283) * 1.6 + f * 2, g * m * .22 + 4.1, Math.sin(x * 6.283) * 1.6) - .25), 2) * (a ? 1.3 : .8) : 0,
                            v = i.level > 0 ? 1 + .3 * Math.exp(-g * 14) : 1;
                        return y * v * (1 + M * u + T * t.gnarliness + N)
                    },
                    extra: (y, x, g) => {
                        let w = i.dead ? 1 : 0;
                        if (a) {
                            const M = Math.cos(Math.PI * 2 * (y + p * x * .9 - n));
                            w = gr(.72, .9, M) * gr(.06, .18, x) * (1 - gr(.6, .78, x))
                        }
                        g[0] = w, g[1] = a ? 0 : c ? .1 : i.level / 4, g[2] = (y + p * x) * l
                    }
                })
            }), e.build()
        }
        buildFoliage() {
            const t = this.rng.fork("foliage"),
                e = [
                    [],
                    [],
                    [],
                    [],
                    [],
                    [],
                    []
                ],
                s = [
                    [],
                    [],
                    [],
                    [],
                    [],
                    [],
                    []
                ],
                n = new Zt,
                i = new S,
                o = new S,
                a = new S,
                c = new Zt;
            for (const l of this.pads) {
                const d = l.radius * l.radius,
                    u = Math.round(260 * d) + 10;
                for (let p = 0; p < u; p++) {
                    const f = t.range(0, Math.PI * 2),
                        m = Math.pow(t.next(), .6) * 1.15 - .25,
                        y = Math.pow(t.next(), .35),
                        x = Math.sqrt(Math.max(0, 1 - m * m));
                    o.set(Math.cos(f) * x, m, Math.sin(f) * x), i.set(o.x * l.radius, o.y * l.height, o.z * l.radius).multiplyScalar(y).add(l.centre);
                    const g = new S(o.x / l.radius, o.y / l.height + .6 / l.height, o.z / l.radius).normalize();
                    a.copy(g).lerp(Le, .45).normalize(), n.setFromUnitVectors(Le, a), c.setFromAxisAngle(Le, t.range(0, Math.PI * 2)), n.multiply(c);
                    const w = l.turned && t.next() < .3,
                        M = w ? s : e,
                        T = w ? t.range(.12, .17) * (.7 + l.radius * .6) : t.range(.16, .26) * (.75 + l.radius * .5);
                    M[0].push(i.x, i.y, i.z), M[1].push(n.x, n.y, n.z, n.w), M[2].push(T), M[3].push(g.x, g.y, g.z), M[4].push(1 - y, t.next()), M[5].push(l.growth + y * .25 * l.radius);
                    const N = l.mass;
                    N ? M[6].push(N.centre.x, N.centre.y, N.centre.z, N.radius, N.height) : M[6].push(0, 0, 0, 0, 0)
                }
            }
            const h = l => ({
                count: l[2].length,
                position: new Float32Array(l[0]),
                rotation: new Float32Array(l[1]),
                scale: new Float32Array(l[2]),
                padNormal: new Float32Array(l[3]),
                shade: new Float32Array(l[4]),
                growth: new Float32Array(l[5]),
                mass: new Float32Array(l[6])
            });
            for (const l of this.limbs) this.reach = Math.max(this.reach, this.lengthTo(l, 1));
            return {
                needles: h(e),
                leaves: h(s)
            }
        }
        dispose() {
            this.wood.dispose()
        }
    }

    function gr(r, t, e) {
        const s = Math.min(1, Math.max(0, (e - r) / (t - r)));
        return s * s * (3 - 2 * s)
    }

    function Yh(r, t, e, s) {
        const n = new Iu(r, t, e, s);
        return n.format = 1028, n.type = 1009, n.minFilter = 1006, n.magFilter = 1006, n.generateMipmaps = !1, n.needsUpdate = !0, n
    }

    function Jh(r) {
        return r.mergeable = !1, r
    }
    const li = 4;
    class xa {
        constructor(t) {
            q(this, "heaps", []);
            q(this, "texture");
            q(this, "min", Z(new S));
            q(this, "size", Z(new S(1, 1, 1)));
            q(this, "node", null);
            q(this, "morph", Z(1));
            q(this, "previous", null);
            q(this, "previousNode", null);
            q(this, "previousMin", Z(new S));
            q(this, "previousSize", Z(new S(1, 1, 1)));
            t && this.build(t)
        }
        static bake(t) {
            const e = new xa(t),
                n = e.texture.image;
            return {
                heaps: e.heaps.map(i => ({
                    centre: [i.centre.x, i.centre.y, i.centre.z],
                    radius: i.radius
                })),
                min: e.min.value.toArray(),
                size: e.size.value.toArray(),
                dims: [n.width, n.height, n.depth],
                data: n.data
            }
        }
        apply(t) {
            this.keepPrevious(), this.heaps = t.heaps.map(e => ({
                centre: new S(...e.centre),
                radius: e.radius
            })), this.min.value.fromArray(t.min), this.size.value.fromArray(t.size), this.texture = Yh(t.data, ...t.dims), this.bind()
        }
        keepPrevious() {
            var e;
            const t = this.texture;
            t && ((e = this.previous) == null || e.dispose(), this.previous = t, this.previousMin.value.copy(this.min.value), this.previousSize.value.copy(this.size.value))
        }
        bind() {
            this.node ? this.node.value = this.texture : this.node = Jh(vh(this.texture));
            const t = this.previous ?? this.texture;
            this.previous || (this.previousMin.value.copy(this.min.value), this.previousSize.value.copy(this.size.value)), this.previousNode ? this.previousNode.value = t : this.previousNode = Jh(vh(t))
        }
        build(t) {
            this.keepPrevious(), this.heaps = [];
            const e = new je(Os(t.seed + "/cloud"));
            this.grow(t, e);
            const [s, n, i] = t.resolution ?? [112, 72, 112], o = new S(1 / 0, 1 / 0, 1 / 0), a = new S(-1 / 0, -1 / 0, -1 / 0);
            for (const c of this.heaps) o.min(c.centre.clone().subScalar(c.radius + 1.5)), a.max(c.centre.clone().addScalar(c.radius + 1.5));
            o.y = Math.max(o.y, t.base - 1.5), this.min.value.copy(o), this.size.value.subVectors(a, o), this.texture = this.bake(s, n, i, t.base), this.bind()
        }
        extent() {
            const t = this.min.value.clone().min(this.previousMin.value),
                e = this.min.value.clone().add(this.size.value).max(this.previousMin.value.clone().add(this.previousSize.value));
            return {
                lo: t,
                hi: e
            }
        }
        grow(t, e) {
            const s = (h, l) => !(t.clear ?? []).some(d => h.distanceTo(d.centre) < d.radius + l * .7),
                n = (h, l) => Math.hypot(h - t.centre.x, l - t.centre.z) > (t.highFrom ?? 1 / 0) ? t.highCeiling ?? t.ceiling : t.ceiling,
                i = (h, l) => h.y + l * .8 <= n(h.x, h.z) && s(h, l);
            for (let h = 0; h < 7; h++) {
                const l = h / 7 * Math.PI * 2 + e.range(-.3, .3),
                    d = h === 0 ? 0 : e.range(.45, .85) * t.spread,
                    u = e.range(.28, .36) * t.spread;
                this.heaps.push({
                    centre: new S(t.centre.x + Math.cos(l) * d, t.base + u * e.range(.35, .6), t.centre.z + Math.sin(l) * d),
                    radius: u
                })
            }
            const a = t.towerCount ?? e.int(5, 7);
            for (let h = 0; h < a; h++) {
                const l = e.range(0, Math.PI * 2),
                    d = e.range(t.towersFrom ?? .25 * t.spread, t.towersTo ?? .8 * t.spread);
                let u = e.range(.22, .3) * t.spread;
                const p = new S(t.centre.x + Math.cos(l) * d, t.base + u, t.centre.z + Math.sin(l) * d),
                    f = t.base + (n(p.x, p.z) - t.base) * e.range(.55, 1);
                for (let m = 0; p.y + u < f && u > .4 && m < 24; m++) s(p, u) && this.heaps.push({
                    centre: p.clone(),
                    radius: u
                }), p.y += u * .75, p.x += e.range(-.25, .25) * u, p.z += e.range(-.25, .25) * u, u *= e.range(.78, .9)
            }
            if (t.shoulder) {
                const h = t.shoulder,
                    [l, d] = h.towards,
                    u = -d,
                    p = l;
                let f = h.radius,
                    m = t.base + f * .8;
                for (let y = 0; m < h.top && y < 30; y++) {
                    const x = (m - t.base) / Math.max(h.top - t.base, .001),
                        g = h.from + (h.to - h.from) * x,
                        w = e.range(-.5, .5) * f;
                    if (this.heaps.push({
                            centre: new S(t.centre.x + l * g + u * w, m, t.centre.z + d * g + p * w),
                            radius: f
                        }), x < .45)
                        for (const M of [-1, 1]) {
                            const T = f * e.range(.7, .95);
                            this.heaps.push({
                                centre: new S(t.centre.x + l * g * 1.05 + u * M * f * 1.1, m - f * .2, t.centre.z + d * g * 1.05 + p * M * f * 1.1),
                                radius: T
                            })
                        }
                    m += f * .55, f = Math.max(f * e.range(.86, .93), .9)
                }
            }
            for (const h of t.towers ?? []) this.heaps.push(h);
            let c = [...this.heaps];
            for (let h = 0; h < 2; h++) {
                const l = [];
                for (const d of c) {
                    const u = h === 0 ? 6 : 4;
                    for (let p = 0; p < u; p++) {
                        const f = e.range(.15, .95),
                            m = e.range(0, Math.PI * 2),
                            y = Math.sqrt(1 - f * f),
                            x = new S(Math.cos(m) * y, f, Math.sin(m) * y),
                            g = d.radius * e.range(.4, .55),
                            w = d.centre.clone().addScaledVector(x, d.radius * e.range(.82, .95));
                        i(w, g) && l.push({
                            centre: w,
                            radius: g
                        })
                    }
                }
                this.heaps.push(...l), c = l
            }
        }
        bake(t, e, s, n) {
            const i = new Float32Array(t * e * s).fill(li),
                o = this.min.value,
                a = this.size.value,
                c = new S(a.x / (t - 1), a.y / (e - 1), a.z / (s - 1)),
                h = .5;
            for (const d of this.heaps) {
                const u = d.radius + 1.6,
                    p = Math.max(0, Math.floor((d.centre.x - u - o.x) / c.x)),
                    f = Math.min(t - 1, Math.ceil((d.centre.x + u - o.x) / c.x)),
                    m = Math.max(0, Math.floor((d.centre.y - u - o.y) / c.y)),
                    y = Math.min(e - 1, Math.ceil((d.centre.y + u - o.y) / c.y)),
                    x = Math.max(0, Math.floor((d.centre.z - u - o.z) / c.z)),
                    g = Math.min(s - 1, Math.ceil((d.centre.z + u - o.z) / c.z));
                for (let w = x; w <= g; w++) {
                    const M = o.z + w * c.z - d.centre.z;
                    for (let T = m; T <= y; T++) {
                        const N = o.y + T * c.y - d.centre.y;
                        for (let v = p; v <= f; v++) {
                            const A = o.x + v * c.x - d.centre.x,
                                z = Math.sqrt(A * A + N * N + M * M) - d.radius,
                                C = v + t * (T + e * w),
                                F = i[C],
                                _ = Math.min(1, Math.max(0, .5 + .5 * (F - z) / h));
                            i[C] = F + (z - F) * _ - h * _ * (1 - _)
                        }
                    }
                }
            }
            const l = new Uint8Array(t * e * s);
            for (let d = 0; d < s; d++)
                for (let u = 0; u < e; u++) {
                    const p = n - (o.y + u * c.y);
                    for (let f = 0; f < t; f++) {
                        const m = f + t * (u + e * d),
                            y = Math.max(i[m], p);
                        l[m] = Math.round(Math.min(1, Math.max(0, (y + li) / (2 * li))) * 255)
                    }
                }
            return Yh(l, t, e, s)
        }
        clearance(t) {
            let e = 1 / 0;
            for (const s of this.heaps) e = Math.min(e, t.distanceTo(s.centre) - s.radius);
            return e
        }
        distanceAt(t) {
            const e = (i, o, a) => i.sample(Jn(t.sub(o).div(a), 0, 1)).level(D(0)).r.mul(2 * li).sub(li),
                s = e(this.node, this.min, this.size),
                n = e(this.previousNode, this.previousMin, this.previousSize);
            return ee(n, s, this.morph)
        }
        dispose() {
            var t;
            (t = this.previous) == null || t.dispose(), this.texture.dispose()
        }
    }
    /**
     * @license
     * Copyright 2010-2026 Three.js Authors
     * SPDX-License-Identifier: MIT
     */
    new $t().set(-1, 0, 0, 0, 1, 0, 0, 0, 1), new $t().set(-1, 0, 0, 0, 1, 0, 0, 0, 1);

    function L0(r, t = 1e-4) {
        t = Math.max(t, Number.EPSILON);
        const e = {},
            s = r.getIndex(),
            n = r.getAttribute("position"),
            i = s ? s.count : n.count;
        let o = 0;
        const a = Object.keys(r.attributes),
            c = [],
            h = new Map,
            l = [],
            d = ["getX", "getY", "getZ", "getW"],
            u = t * .5,
            p = Math.log10(1 / t),
            f = Math.pow(10, p),
            m = u * f;
        for (let x = 0; x < i; x++) {
            const g = s ? s.getX(x) : x;
            let w = "";
            for (let M = 0, T = a.length; M < T; M++) {
                const N = a[M],
                    v = r.getAttribute(N),
                    A = v.itemSize;
                for (let z = 0; z < A; z++) w += `${Math.trunc(v[d[z]](g)*f+m)},`
            }
            w in e ? l.push(e[w]) : (c.push(g), e[w] = o, l.push(o), o++)
        }
        const y = r.clone();
        for (const x in r.attributes) y.setAttribute(x, Zh(r.attributes[x], c, h));
        for (const x in r.morphAttributes) y.morphAttributes[x] = r.morphAttributes[x].map(g => Zh(g, c, h));
        return y.setIndex(l), y
    }

    function Zh(r, t, e = new Map) {
        const s = r.isInterleavedBufferAttribute,
            n = s ? r.data : r,
            i = s ? n.stride : r.itemSize;
        let o = s ? e.get(n) : void 0;
        if (o === void 0) {
            const c = new n.array.constructor(t.length * i);
            for (let h = 0; h < t.length; h++)
                for (let l = 0; l < i; l++) c[h * i + l] = n.array[t[h] * i + l];
            o = s ? new n.constructor(c, i, n.meshPerAttribute) : new r.constructor(c, r.itemSize, r.normalized, r.meshPerAttribute), o.setUsage(n.usage), s && e.set(n, o)
        }
        const a = s ? new r.constructor(o, r.itemSize, r.offset, r.normalized) : o;
        return a.name = r.name, s || (a.gpuType = r.gpuType), a
    }
    const Kh = 0,
        V0 = 1,
        O0 = 2,
        Qh = 2,
        wa = 1.25,
        jh = 1,
        ie = 6 * 4 + 4 + 4,
        Nt = ie / 4,
        tu = 65535,
        yr = Math.pow(2, -24),
        Ma = Symbol("SKIP_GENERATION"),
        eu = {
            strategy: Kh,
            maxDepth: 40,
            targetLeafSize: 10,
            useSharedArrayBuffer: !1,
            setBoundingBox: !0,
            onProgress: null,
            indirect: !1,
            verbose: !0,
            range: null,
            [Ma]: !1
        };

    function pt(r, t, e) {
        return e.min.x = t[r], e.min.y = t[r + 1], e.min.z = t[r + 2], e.max.x = t[r + 3], e.max.y = t[r + 4], e.max.z = t[r + 5], e
    }

    function Ta(r) {
        let t = -1,
            e = -1 / 0;
        for (let s = 0; s < 3; s++) {
            const n = r[s + 3] - r[s];
            n > e && (e = n, t = s)
        }
        return t
    }

    function su(r, t, e) {
        for (let s = 0; s < 3; s++) {
            const n = t[r + 2 * s],
                i = t[r + 2 * s + 1],
                o = n - i,
                a = n + i;
            o < e[s] && (e[s] = o), a > e[s + 3] && (e[s + 3] = a)
        }
    }

    function Sa(r) {
        const t = r[3] - r[0],
            e = r[4] - r[1],
            s = r[5] - r[2];
        return 2 * (t * e + e * s + s * t)
    }

    function mt(r, t) {
        return t[r + 15] === tu
    }

    function Et(r, t) {
        return t[r + 6]
    }

    function Ot(r, t) {
        return t[r + 14]
    }

    function bt(r) {
        return r + Nt
    }

    function zt(r, t) {
        const e = t[r + 6];
        return r + e * Nt
    }

    function Na(r, t) {
        return t[r + 7]
    }

    function u1(r) {
        return r
    }

    function Aa(r, t, e, s, n) {
        let i = 1 / 0,
            o = 1 / 0,
            a = 1 / 0,
            c = -1 / 0,
            h = -1 / 0,
            l = -1 / 0,
            d = 1 / 0,
            u = 1 / 0,
            p = 1 / 0,
            f = -1 / 0,
            m = -1 / 0,
            y = -1 / 0;
        const x = r.offset || 0;
        for (let g = (t - x) * 6, w = (t + e - x) * 6; g < w; g += 6) {
            const M = r[g + 0],
                T = r[g + 1],
                N = M - T,
                v = M + T;
            N < i && (i = N), v > c && (c = v), M < d && (d = M), M > f && (f = M);
            const A = r[g + 2],
                z = r[g + 3],
                C = A - z,
                F = A + z;
            C < o && (o = C), F > h && (h = F), A < u && (u = A), A > m && (m = A);
            const _ = r[g + 4],
                R = r[g + 5],
                I = _ - R,
                L = _ + R;
            I < a && (a = I), L > l && (l = L), _ < p && (p = _), _ > y && (y = _)
        }
        s[0] = i, s[1] = o, s[2] = a, s[3] = c, s[4] = h, s[5] = l, n[0] = d, n[1] = u, n[2] = p, n[3] = f, n[4] = m, n[5] = y
    }
    const Ve = 8,
        va = 8,
        ba = new Int32Array(Ve),
        Oe = new Float32Array(Ve * 6),
        xn = new Float32Array(Ve * 6),
        Ae = new Float32Array(6),
        xr = new Float32Array(6),
        gs = new Int32Array(va),
        nu = new Float32Array(va * 6);

    function D0(r, t, e, s) {
        for (let n = 0; n < 3; n++) {
            const i = t[r + 2 * n],
                o = t[r + 2 * n + 1],
                a = i - o,
                c = i + o;
            a < e[s + n] && (e[s + n] = a), c > e[s + n + 3] && (e[s + n + 3] = c)
        }
    }

    function iu(r, t) {
        const e = r[t + 3] - r[t],
            s = r[t + 4] - r[t + 1],
            n = r[t + 5] - r[t + 2];
        return 2 * (e * s + s * n + n * e)
    }

    function k0(r, t, e, s, n, i) {
        let o = -1,
            a = 0;
        if (i === Kh) o = Ta(t), o !== -1 && (a = (t[o] + t[o + 3]) / 2);
        else if (i === V0) o = Ta(r), o !== -1 && (a = U0(e, s, n, o));
        else if (i === O0) {
            const c = Sa(r);
            let h = wa * n;
            const l = e.offset || 0,
                d = (s - l) * 6,
                u = (s + n - l) * 6;
            for (let p = 0; p < 3; p++) {
                const f = t[p],
                    x = (t[p + 3] - f) / Ve;
                if (n < va) {
                    for (let g = 0; g < n; g++) {
                        const w = d + g * 6,
                            M = e[w + 2 * p];
                        let T = g;
                        for (; T > 0 && e[gs[T - 1] + 2 * p] > M;) gs[T] = gs[T - 1], T--;
                        gs[T] = w
                    }
                    for (let g = 0; g < 3; g++) Ae[g] = 1 / 0, Ae[g + 3] = -1 / 0, xr[g] = 1 / 0, xr[g + 3] = -1 / 0;
                    for (let g = n - 1; g >= 0; g--) su(gs[g], e, xr), nu.set(xr, g * 6);
                    for (let g = 0; g < n - 1; g++) {
                        su(gs[g], e, Ae);
                        const w = e[gs[g + 1] + 2 * p];
                        if (e[gs[g] + 2 * p] === w) continue;
                        const M = g + 1,
                            T = n - M,
                            N = Sa(Ae) / c,
                            v = iu(nu, M * 6) / c,
                            A = jh + wa * (N * M + v * T);
                        A < h && (o = p, h = A, a = w)
                    }
                } else {
                    for (let M = 0; M < Ve; M++) {
                        ba[M] = 0;
                        for (let T = 0; T < 3; T++) Oe[M * 6 + T] = 1 / 0, Oe[M * 6 + T + 3] = -1 / 0
                    }
                    for (let M = d; M < u; M += 6) {
                        let v = ~~((e[M + 2 * p] - f) / x);
                        v >= Ve && (v = Ve - 1), ba[v]++, D0(M, e, Oe, v * 6)
                    }
                    const g = (Ve - 1) * 6;
                    for (let M = 0; M < 6; M++) xn[g + M] = Oe[g + M];
                    for (let M = Ve - 2; M >= 0; M--) {
                        const T = M * 6,
                            N = T + 6;
                        for (let v = 0; v < 3; v++) xn[T + v] = Math.min(Oe[T + v], xn[N + v]), xn[T + v + 3] = Math.max(Oe[T + v + 3], xn[N + v + 3])
                    }
                    let w = 0;
                    for (let M = 0; M < Ve - 1; M++) {
                        const T = M * 6,
                            N = ba[M];
                        if (N !== 0)
                            for (let F = 0; F < 3; F++) w === 0 ? (Ae[F] = Oe[T + F], Ae[F + 3] = Oe[T + F + 3]) : (Ae[F] = Math.min(Ae[F], Oe[T + F]), Ae[F + 3] = Math.max(Ae[F + 3], Oe[T + F + 3]));
                        w += N;
                        let v = 0,
                            A = 0;
                        w !== 0 && (v = Sa(Ae) / c);
                        const z = n - w;
                        z !== 0 && (A = iu(xn, T + 6) / c);
                        const C = jh + wa * (v * w + A * z);
                        C < h && (o = p, h = C, a = f + x + M * x)
                    }
                }
            }
        } else console.warn(`BVH: Invalid build strategy value ${i} used.`);
        return {
            axis: o,
            pos: a
        }
    }

    function U0(r, t, e, s) {
        let n = 0;
        const i = r.offset;
        for (let o = t, a = t + e; o < a; o++) n += r[(o - i) * 6 + s * 2];
        return n / e
    }

    function W0(r, t, e, s, n, i) {
        let o = s,
            a = s + n - 1;
        const c = i.pos,
            h = i.axis * 2,
            l = e.offset || 0;
        for (;;) {
            for (; o <= a && e[(o - l) * 6 + h] < c;) o++;
            for (; o <= a && e[(a - l) * 6 + h] >= c;) a--;
            if (o < a) {
                for (let d = 0; d < t; d++) {
                    let u = r[o * t + d];
                    r[o * t + d] = r[a * t + d], r[a * t + d] = u
                }
                for (let d = 0; d < 6; d++) {
                    const u = o - l,
                        p = a - l,
                        f = e[u * 6 + d];
                    e[u * 6 + d] = e[p * 6 + d], e[p * 6 + d] = f
                }
                o++, a--
            } else return o
        }
    }
    const H0 = Math.pow(2, 32),
        wn = new Float32Array(6),
        wr = new Float32Array(6);

    function q0(r, t, e, s, n, i) {
        const {
            maxDepth: o,
            verbose: a,
            targetLeafSize: c,
            _strictLeafSize: h = 1 / 0,
            strategy: l,
            onProgress: d,
            useSharedArrayBuffer: u = !1
        } = n, p = r.primitiveBuffer, f = r.primitiveBufferStride, m = u ? SharedArrayBuffer : ArrayBuffer, y = new m(ie * Math.max(1, 2 * Math.ceil(s) - 1)), x = new Float32Array(y), g = new Uint32Array(y), w = new Uint16Array(y);
        let M = 0,
            T = !1;
        return Aa(t, e, s, wn, wr), A(e, s, 0), y.slice(0, M * ie);

        function N(z) {
            d && d((z - i.offset) / i.count)
        }

        function v(z, C, F) {
            const _ = z * 2;
            g[z + 6] = C, w[_ + 14] = F, w[_ + 15] = tu, N(C + F)
        }

        function A(z, C, F) {
            const _ = M++,
                R = _ * Nt;
            x.set(wn, R), !T && F >= o && (T = !0, a && console.warn(`BVH: Max depth of ${o} reached when generating BVH. Consider increasing maxDepth.`));
            const I = C > h;
            if (C <= c && !I || F >= o) {
                v(R, z, C);
                return
            }
            const L = k0(wn, wr, t, z, C, l);
            let U = L.axis === -1 ? -1 : W0(p, f, t, z, C, L);
            if (L.axis === -1 || U === z || U === z + C) {
                if (!I) {
                    v(R, z, C);
                    return
                }
                L.axis = Math.max(0, Ta(wn)), U = z + Math.max(1, Math.floor(C / 2))
            }
            g[R + 7] = L.axis;
            const et = U - z;
            Aa(t, z, et, wn, wr), A(z, et, F + 1);
            const B = M - _;
            if (B > H0) throw new Error("MeshBVH: Cannot store relative child node offset greater than 32 bits.");
            g[R + 6] = B;
            const X = C - et;
            Aa(t, U, X, wn, wr), A(U, X, F + 1)
        }
    }

    function G0(r, t) {
        const e = r.getRootRanges(t.range),
            s = e[0],
            n = e[e.length - 1],
            i = {
                offset: s.offset,
                count: n.offset + n.count - s.offset
            },
            o = new Float32Array(6 * i.count);
        o.offset = i.offset, r.computePrimitiveBounds(i.offset, i.count, o), r._roots = e.map(a => q0(r, o, a.offset, a.count, t, i))
    }
    class za {
        constructor(t) {
            this._getNewPrimitive = t, this._primitives = []
        }
        getPrimitive() {
            const t = this._primitives;
            return t.length === 0 ? this._getNewPrimitive() : t.pop()
        }
        releasePrimitive(t) {
            this._primitives.push(t)
        }
    }
    class $0 {
        constructor() {
            this.float32Array = null, this.uint16Array = null, this.uint32Array = null;
            const t = [];
            let e = null;
            this.setBuffer = s => {
                e && t.push(e), e = s, this.float32Array = new Float32Array(s), this.uint16Array = new Uint16Array(s), this.uint32Array = new Uint32Array(s)
            }, this.clearBuffer = () => {
                e = null, this.float32Array = null, this.uint16Array = null, this.uint32Array = null, t.length !== 0 && this.setBuffer(t.pop())
            }
        }
    }
    const rt = new $0;
    let ys, Mn;
    const Tn = [],
        Mr = new za(() => new Ut);

    function X0(r, t, e, s, n, i) {
        ys = Mr.getPrimitive(), Mn = Mr.getPrimitive(), Tn.push(ys, Mn), rt.setBuffer(r._roots[t]);
        const o = Ca(0, r.geometry, e, s, n, i);
        rt.clearBuffer(), Mr.releasePrimitive(ys), Mr.releasePrimitive(Mn), Tn.pop(), Tn.pop();
        const a = Tn.length;
        return a > 0 && (Mn = Tn[a - 1], ys = Tn[a - 2]), o
    }

    function Ca(r, t, e, s, n = null, i = 0, o = 0) {
        const {
            float32Array: a,
            uint16Array: c,
            uint32Array: h
        } = rt;
        let l = r * 2;
        if (mt(l, c)) {
            const u = Et(r, h),
                p = Ot(l, c);
            return pt(r, a, ys), s(u, p, !1, o, i + r / Nt, ys)
        } else {
            let C = function(_) {
                    const {
                        uint16Array: R,
                        uint32Array: I
                    } = rt;
                    let L = _ * 2;
                    for (; !mt(L, R);) _ = bt(_), L = _ * 2;
                    return Et(_, I)
                },
                F = function(_) {
                    const {
                        uint16Array: R,
                        uint32Array: I
                    } = rt;
                    let L = _ * 2;
                    for (; !mt(L, R);) _ = zt(_, I), L = _ * 2;
                    return Et(_, I) + Ot(L, R)
                };
            const u = bt(r),
                p = zt(r, h);
            let f = u,
                m = p,
                y, x, g, w;
            if (n && (g = ys, w = Mn, pt(f, a, g), pt(m, a, w), y = n(g), x = n(w), x < y)) {
                f = p, m = u;
                const _ = y;
                y = x, x = _, g = w
            }
            g || (g = ys, pt(f, a, g));
            const M = mt(f * 2, c),
                T = e(g, M, y, o + 1, i + f / Nt);
            let N;
            if (T === Qh) {
                const _ = C(f),
                    I = F(f) - _;
                N = s(_, I, !0, o + 1, i + f / Nt, g)
            } else N = T && Ca(f, t, e, s, n, i, o + 1);
            if (N) return !0;
            w = Mn, pt(m, a, w);
            const v = mt(m * 2, c),
                A = e(w, v, x, o + 1, i + m / Nt);
            let z;
            if (A === Qh) {
                const _ = C(m),
                    I = F(m) - _;
                z = s(_, I, !0, o + 1, i + m / Nt, w)
            } else z = A && Ca(m, t, e, s, n, i, o + 1);
            return !!z
        }
    }
    const hi = new rt.constructor,
        Tr = new rt.constructor,
        xs = new za(() => new Ut),
        Sn = new Ut,
        Nn = new Ut,
        _a = new Ut,
        Fa = new Ut;
    let Pa = !1;

    function Y0(r, t, e, s) {
        if (Pa) throw new Error("MeshBVH: Recursive calls to bvhcast not supported.");
        Pa = !0;
        const n = r._roots,
            i = t._roots;
        let o, a = 0,
            c = 0;
        const h = new ot().copy(e).invert();
        for (let l = 0, d = n.length; l < d; l++) {
            hi.setBuffer(n[l]), c = 0;
            const u = xs.getPrimitive();
            pt(0, hi.float32Array, u), u.applyMatrix4(h);
            for (let p = 0, f = i.length; p < f && (Tr.setBuffer(i[p]), o = ve(0, 0, e, h, s, a, c, 0, 0, u), Tr.clearBuffer(), c += i[p].byteLength / ie, !o); p++);
            if (xs.releasePrimitive(u), hi.clearBuffer(), a += n[l].byteLength / ie, o) break
        }
        return Pa = !1, o
    }

    function ve(r, t, e, s, n, i = 0, o = 0, a = 0, c = 0, h = null, l = !1) {
        let d, u;
        l ? (d = Tr, u = hi) : (d = hi, u = Tr);
        const p = d.float32Array,
            f = d.uint32Array,
            m = d.uint16Array,
            y = u.float32Array,
            x = u.uint32Array,
            g = u.uint16Array,
            w = r * 2,
            M = t * 2,
            T = mt(w, m),
            N = mt(M, g);
        let v = !1;
        if (N && T) l ? v = n(Et(t, x), Ot(t * 2, g), Et(r, f), Ot(r * 2, m), c, o + t / Nt, a, i + r / Nt) : v = n(Et(r, f), Ot(r * 2, m), Et(t, x), Ot(t * 2, g), a, i + r / Nt, c, o + t / Nt);
        else if (N) {
            const A = xs.getPrimitive();
            pt(t, y, A), A.applyMatrix4(e);
            const z = bt(r),
                C = zt(r, f);
            pt(z, p, Sn), pt(C, p, Nn);
            const F = A.intersectsBox(Sn),
                _ = A.intersectsBox(Nn);
            v = F && ve(t, z, s, e, n, o, i, c, a + 1, A, !l) || _ && ve(t, C, s, e, n, o, i, c, a + 1, A, !l), xs.releasePrimitive(A)
        } else {
            const A = bt(t),
                z = zt(t, x);
            pt(A, y, _a), pt(z, y, Fa);
            const C = h.intersectsBox(_a),
                F = h.intersectsBox(Fa);
            if (C && F) v = ve(r, A, e, s, n, i, o, a, c + 1, h, l) || ve(r, z, e, s, n, i, o, a, c + 1, h, l);
            else if (C)
                if (T) v = ve(r, A, e, s, n, i, o, a, c + 1, h, l);
                else {
                    const _ = xs.getPrimitive();
                    _.copy(_a).applyMatrix4(e);
                    const R = bt(r),
                        I = zt(r, f);
                    pt(R, p, Sn), pt(I, p, Nn);
                    const L = _.intersectsBox(Sn),
                        U = _.intersectsBox(Nn);
                    v = L && ve(A, R, s, e, n, o, i, c, a + 1, _, !l) || U && ve(A, I, s, e, n, o, i, c, a + 1, _, !l), xs.releasePrimitive(_)
                }
            else if (F)
                if (T) v = ve(r, z, e, s, n, i, o, a, c + 1, h, l);
                else {
                    const _ = xs.getPrimitive();
                    _.copy(Fa).applyMatrix4(e);
                    const R = bt(r),
                        I = zt(r, f);
                    pt(R, p, Sn), pt(I, p, Nn);
                    const L = _.intersectsBox(Sn),
                        U = _.intersectsBox(Nn);
                    v = L && ve(z, R, s, e, n, o, i, c, a + 1, _, !l) || U && ve(z, I, s, e, n, o, i, c, a + 1, _, !l), xs.releasePrimitive(_)
                }
        }
        return v
    }
    const Ea = new class {
            constructor() {
                let r = null,
                    t = null,
                    e = null,
                    s = !1;
                this.root = null, this.buffer = null, this.uint32Array = null, this.uint16Array = null, this.setBVH = (i, o) => {
                    if (s) throw new Error("BVHTraversalHelper: cannot call setBVH during an active traversal.");
                    this.root = o, this.buffer = r = i._roots[o], this.uint16Array = e = new Uint16Array(r), this.uint32Array = t = new Uint32Array(r)
                }, this.reset = () => {
                    this.root = null, this.buffer = r = null, this.uint16Array = e = null, this.uint32Array = t = null
                }, this.getRangeStart = i => {
                    let o = i * 2;
                    for (; !mt(o, e);) i = bt(i), o = i * 2;
                    return Et(i, t)
                }, this.getRangeEnd = i => {
                    let o = i * 2;
                    for (; !mt(o, e);) i = zt(i, t), o = i * 2;
                    return Et(i, t) + Ot(o, e)
                };
                const n = (i, o, a) => {
                    const c = o * 2,
                        h = mt(c, e);
                    if (!i(a, h, o) && !h) {
                        const d = bt(o),
                            u = zt(o, t);
                        n(i, d, a + 1), n(i, u, a + 1)
                    }
                };
                this.traverseBuffer = i => {
                    if (s) throw new Error("BVHTraversalHelper: cannot start a traversal during an active traversal.");
                    s = !0;
                    try {
                        n(i, 0, 0)
                    } finally {
                        s = !1
                    }
                }, this.traverse = i => {
                    this.traverseBuffer((o, a, c) => {
                        if (a) {
                            const h = c * 2,
                                l = t[c + 6],
                                d = e[h + 14];
                            return i(o, a, new Float32Array(r, c * 4, 6), l, d)
                        } else {
                            const h = Na(c, t);
                            return i(o, a, new Float32Array(r, c * 4, 6), h)
                        }
                    })
                }
            }
        },
        ru = new Ut,
        An = new Float32Array(6);
    class J0 {
        constructor() {
            this._roots = null, this.primitiveBuffer = null, this.primitiveBufferStride = null
        }
        init(t) {
            t = {
                ...eu,
                ...t
            }, "maxLeafSize" in t && (console.warn('BVH: "maxLeafSize" option has been deprecated. Use "targetLeafSize", instead.'), t = {
                ...t,
                targetLeafSize: t.maxLeafSize
            }), G0(this, t)
        }
        getRootRanges() {
            throw new Error("BVH: getRootRanges() not implemented")
        }
        writePrimitiveBounds() {
            throw new Error("BVH: writePrimitiveBounds() not implemented")
        }
        writePrimitiveRangeBounds(t, e, s, n) {
            let i = 1 / 0,
                o = 1 / 0,
                a = 1 / 0,
                c = -1 / 0,
                h = -1 / 0,
                l = -1 / 0;
            for (let d = t, u = t + e; d < u; d++) {
                this.writePrimitiveBounds(d, An, 0);
                const [p, f, m, y, x, g] = An;
                p < i && (i = p), y > c && (c = y), f < o && (o = f), x > h && (h = x), m < a && (a = m), g > l && (l = g)
            }
            return s[n + 0] = i, s[n + 1] = o, s[n + 2] = a, s[n + 3] = c, s[n + 4] = h, s[n + 5] = l, s
        }
        computePrimitiveBounds(t, e, s) {
            const n = s.offset || 0;
            for (let i = t, o = t + e; i < o; i++) {
                this.writePrimitiveBounds(i, An, 0);
                const [a, c, h, l, d, u] = An, p = (a + l) / 2, f = (c + d) / 2, m = (h + u) / 2, y = (l - a) / 2, x = (d - c) / 2, g = (u - h) / 2, w = (i - n) * 6;
                s[w + 0] = p, s[w + 1] = y + (Math.abs(p) + y) * yr, s[w + 2] = f, s[w + 3] = x + (Math.abs(f) + x) * yr, s[w + 4] = m, s[w + 5] = g + (Math.abs(m) + g) * yr
            }
            return s
        }
        shiftPrimitiveOffsets(t) {
            const e = this._indirectBuffer;
            if (e)
                for (let s = 0, n = e.length; s < n; s++) e[s] += t;
            else {
                const s = this._roots;
                for (let n = 0; n < s.length; n++) {
                    const i = s[n],
                        o = new Uint32Array(i),
                        a = new Uint16Array(i),
                        c = i.byteLength / ie;
                    for (let h = 0; h < c; h++) {
                        const l = Nt * h,
                            d = 2 * l;
                        mt(d, a) && (o[l + 6] += t)
                    }
                }
            }
        }
        traverse(t, e = 0) {
            Ea.setBVH(this, e), Ea.traverse(t), Ea.reset()
        }
        refit() {
            const t = this._roots;
            for (let e = 0, s = t.length; e < s; e++) {
                const n = t[e],
                    i = new Uint32Array(n),
                    o = new Uint16Array(n),
                    a = new Float32Array(n),
                    c = n.byteLength / ie;
                for (let h = c - 1; h >= 0; h--) {
                    const l = h * Nt,
                        d = l * 2;
                    if (mt(d, o)) {
                        const p = Et(l, i),
                            f = Ot(d, o);
                        this.writePrimitiveRangeBounds(p, f, An, 0), a.set(An, l)
                    } else {
                        const p = bt(l),
                            f = zt(l, i);
                        for (let m = 0; m < 3; m++) {
                            const y = a[p + m],
                                x = a[p + m + 3],
                                g = a[f + m],
                                w = a[f + m + 3];
                            a[l + m] = y < g ? y : g, a[l + m + 3] = x > w ? x : w
                        }
                    }
                }
            }
        }
        getBoundingBox(t) {
            return t.makeEmpty(), this._roots.forEach(s => {
                pt(0, new Float32Array(s), ru), t.union(ru)
            }), t
        }
        shapecast(t) {
            let {
                boundsTraverseOrder: e,
                intersectsBounds: s,
                intersectsRange: n,
                intersectsPrimitive: i,
                scratchPrimitive: o,
                iterate: a
            } = t;
            if (n && i) {
                const d = n;
                n = (u, p, f, m, y) => d(u, p, f, m, y) ? !0 : a(u, p, this, i, f, m, o)
            } else n || (i ? n = (d, u, p, f) => a(d, u, this, i, p, f, o) : n = (d, u, p) => p);
            let c = !1,
                h = 0;
            const l = this._roots;
            for (let d = 0, u = l.length; d < u; d++) {
                const p = l[d];
                if (c = X0(this, d, s, n, e, h), c) break;
                h += p.byteLength / ie
            }
            return c
        }
        bvhcast(t, e, s) {
            let {
                intersectsRanges: n
            } = s;
            return Y0(this, t, e, n)
        }
    }

    function Z0() {
        return typeof SharedArrayBuffer < "u"
    }

    function Ra(r) {
        return r.index ? r.index.count : r.attributes.position.count
    }

    function Sr(r) {
        return Ra(r) / 3
    }

    function K0(r, t = ArrayBuffer) {
        return r > 65535 ? new Uint32Array(new t(4 * r)) : new Uint16Array(new t(2 * r))
    }

    function Q0(r, t) {
        if (!r.index) {
            const e = r.attributes.position.count,
                s = t.useSharedArrayBuffer ? SharedArrayBuffer : ArrayBuffer,
                n = K0(e, s);
            r.setIndex(new Ct(n, 1));
            for (let i = 0; i < e; i++) n[i] = i
        }
    }

    function j0(r, t, e) {
        const s = Ra(r) / e,
            n = t || r.drawRange,
            i = n.start / e,
            o = (n.start + n.count) / e,
            a = Math.max(0, i),
            c = Math.min(s, o) - a;
        return {
            offset: Math.floor(a),
            count: Math.floor(c)
        }
    }

    function ty(r, t) {
        return r.groups.map(e => ({
            offset: e.start / t,
            count: e.count / t
        }))
    }

    function ou(r, t, e) {
        const s = j0(r, t, e),
            n = ty(r, e);
        if (!n.length) return [s];
        const i = [],
            o = s.offset,
            a = s.offset + s.count,
            c = Ra(r) / e,
            h = [];
        for (const u of n) {
            const {
                offset: p,
                count: f
            } = u, m = p, y = isFinite(f) ? f : c - p, x = p + y;
            m < a && x > o && (h.push({
                pos: Math.max(o, m),
                isStart: !0
            }), h.push({
                pos: Math.min(a, x),
                isStart: !1
            }))
        }
        h.sort((u, p) => u.pos !== p.pos ? u.pos - p.pos : u.type === "end" ? -1 : 1);
        let l = 0,
            d = null;
        for (const u of h) {
            const p = u.pos;
            l !== 0 && p !== d && i.push({
                offset: d,
                count: p - d
            }), l += u.isStart ? 1 : -1, d = p
        }
        return i
    }

    function ey(r, t) {
        const e = r[r.length - 1],
            s = e.offset + e.count > 2 ** 16,
            n = r.reduce((h, l) => h + l.count, 0),
            i = s ? 4 : 2,
            o = t ? new SharedArrayBuffer(n * i) : new ArrayBuffer(n * i),
            a = s ? new Uint32Array(o) : new Uint16Array(o);
        let c = 0;
        for (let h = 0; h < r.length; h++) {
            const {
                offset: l,
                count: d
            } = r[h];
            for (let u = 0; u < d; u++) a[c + u] = l + u;
            c += d
        }
        return a
    }
    class sy extends J0 {
        get indirect() {
            return !!this._indirectBuffer
        }
        get primitiveStride() {
            return null
        }
        get primitiveBufferStride() {
            return this.indirect ? 1 : this.primitiveStride
        }
        set primitiveBufferStride(t) {}
        get primitiveBuffer() {
            return this.indirect ? this._indirectBuffer : this.geometry.index.array
        }
        set primitiveBuffer(t) {}
        constructor(t, e = {}) {
            if (t.isBufferGeometry) {
                if (t.index && t.index.isInterleavedBufferAttribute) throw new Error("BVH: InterleavedBufferAttribute is not supported for the index attribute.")
            } else throw new Error("BVH: Only BufferGeometries are supported.");
            if (e.useSharedArrayBuffer && !Z0()) throw new Error("BVH: SharedArrayBuffer is not available.");
            super(), this.geometry = t, this.resolvePrimitiveIndex = e.indirect ? s => this._indirectBuffer[s] : s => s, this.primitiveBuffer = null, this.primitiveBufferStride = null, this._indirectBuffer = null, e = {
                ...eu,
                ...e
            }, e[Ma] || this.init(e)
        }
        init(t) {
            const {
                geometry: e,
                primitiveStride: s
            } = this;
            if (t.indirect) {
                const n = ou(e, t.range, s),
                    i = ey(n, t.useSharedArrayBuffer);
                this._indirectBuffer = i
            } else Q0(e, t);
            super.init(t), !e.boundingBox && t.setBoundingBox && (e.boundingBox = this.getBoundingBox(new Ut))
        }
        getRootRanges(t) {
            return this.indirect ? [{
                offset: 0,
                count: this._indirectBuffer.length
            }] : ou(this.geometry, t, this.primitiveStride)
        }
        raycastObject3D() {
            throw new Error("BVH: raycastObject3D() not implemented")
        }
    }
    class ts {
        constructor() {
            this.min = 1 / 0, this.max = -1 / 0
        }
        setFromPointsField(t, e) {
            let s = 1 / 0,
                n = -1 / 0;
            for (let i = 0, o = t.length; i < o; i++) {
                const c = t[i][e];
                s = c < s ? c : s, n = c > n ? c : n
            }
            this.min = s, this.max = n
        }
        setFromPoints(t, e) {
            let s = 1 / 0,
                n = -1 / 0;
            for (let i = 0, o = e.length; i < o; i++) {
                const a = e[i],
                    c = t.dot(a);
                s = c < s ? c : s, n = c > n ? c : n
            }
            this.min = s, this.max = n
        }
        isSeparated(t) {
            return this.min > t.max || t.min > this.max
        }
    }
    ts.prototype.setFromBox = function() {
        const r = new S;
        return function(e, s) {
            const n = s.min,
                i = s.max;
            let o = 1 / 0,
                a = -1 / 0;
            for (let c = 0; c <= 1; c++)
                for (let h = 0; h <= 1; h++)
                    for (let l = 0; l <= 1; l++) {
                        r.x = n.x * c + i.x * (1 - c), r.y = n.y * h + i.y * (1 - h), r.z = n.z * l + i.z * (1 - l);
                        const d = e.dot(r);
                        o = Math.min(d, o), a = Math.max(d, a)
                    }
            this.min = o, this.max = a
        }
    }();
    const ny = function() {
            const r = new S,
                t = new S,
                e = new S;
            return function(n, i, o) {
                const a = n.start,
                    c = r,
                    h = i.start,
                    l = t;
                e.subVectors(a, h), r.subVectors(n.end, n.start), t.subVectors(i.end, i.start);
                const d = e.dot(l),
                    u = l.dot(c),
                    p = l.dot(l),
                    f = e.dot(c),
                    y = c.dot(c) * p - u * u;
                let x, g;
                y !== 0 ? x = (d * u - f * p) / y : x = 0, g = (d + x * u) / p, o.x = x, o.y = g
            }
        }(),
        Ia = function() {
            const r = new j,
                t = new S,
                e = new S;
            return function(n, i, o, a) {
                ny(n, i, r);
                let c = r.x,
                    h = r.y;
                if (c >= 0 && c <= 1 && h >= 0 && h <= 1) {
                    n.at(c, o), i.at(h, a);
                    return
                } else if (c >= 0 && c <= 1) {
                    h < 0 ? i.at(0, a) : i.at(1, a), n.closestPointToPoint(a, !0, o);
                    return
                } else if (h >= 0 && h <= 1) {
                    c < 0 ? n.at(0, o) : n.at(1, o), i.closestPointToPoint(o, !0, a);
                    return
                } else {
                    let l;
                    c < 0 ? l = n.start : l = n.end;
                    let d;
                    h < 0 ? d = i.start : d = i.end;
                    const u = t,
                        p = e;
                    if (n.closestPointToPoint(d, !0, t), i.closestPointToPoint(l, !0, e), u.distanceToSquared(d) <= p.distanceToSquared(l)) {
                        o.copy(u), a.copy(d);
                        return
                    } else {
                        o.copy(l), a.copy(p);
                        return
                    }
                }
            }
        }(),
        iy = function() {
            const r = new S,
                t = new S,
                e = new Ge,
                s = new Xe;
            return function(i, o) {
                const {
                    radius: a,
                    center: c
                } = i, {
                    a: h,
                    b: l,
                    c: d
                } = o;
                if (s.start = h, s.end = l, s.closestPointToPoint(c, !0, r).distanceTo(c) <= a || (s.start = h, s.end = d, s.closestPointToPoint(c, !0, r).distanceTo(c) <= a) || (s.start = l, s.end = d, s.closestPointToPoint(c, !0, r).distanceTo(c) <= a)) return !0;
                const m = o.getPlane(e);
                if (Math.abs(m.distanceToPoint(c)) <= a) {
                    const x = m.projectPoint(c, t);
                    if (o.containsPoint(x)) return !0
                }
                return !1
            }
        }(),
        ry = ["x", "y", "z"],
        es = 1e-15,
        au = es * es;

    function pe(r) {
        return Math.abs(r) < es
    }
    class be extends It {
        constructor(...t) {
            super(...t), this.isExtendedTriangle = !0, this.satAxes = new Array(4).fill().map(() => new S), this.satBounds = new Array(4).fill().map(() => new ts), this.points = [this.a, this.b, this.c], this.plane = new Ge, this.isDegenerateIntoSegment = !1, this.isDegenerateIntoPoint = !1, this.degenerateSegment = new Xe, this.needsUpdate = !0
        }
        intersectsSphere(t) {
            return iy(t, this)
        }
        update() {
            const t = this.a,
                e = this.b,
                s = this.c,
                n = this.points,
                i = this.satAxes,
                o = this.satBounds,
                a = i[0],
                c = o[0];
            this.getNormal(a), c.setFromPoints(a, n);
            const h = i[1],
                l = o[1];
            h.subVectors(t, e), l.setFromPoints(h, n);
            const d = i[2],
                u = o[2];
            d.subVectors(e, s), u.setFromPoints(d, n);
            const p = i[3],
                f = o[3];
            p.subVectors(s, t), f.setFromPoints(p, n);
            const m = h.length(),
                y = d.length(),
                x = p.length();
            this.isDegenerateIntoPoint = !1, this.isDegenerateIntoSegment = !1, m < es ? y < es || x < es ? this.isDegenerateIntoPoint = !0 : (this.isDegenerateIntoSegment = !0, this.degenerateSegment.start.copy(t), this.degenerateSegment.end.copy(s)) : y < es ? x < es ? this.isDegenerateIntoPoint = !0 : (this.isDegenerateIntoSegment = !0, this.degenerateSegment.start.copy(e), this.degenerateSegment.end.copy(t)) : x < es && (this.isDegenerateIntoSegment = !0, this.degenerateSegment.start.copy(s), this.degenerateSegment.end.copy(e)), this.plane.setFromNormalAndCoplanarPoint(a, t), this.needsUpdate = !1
        }
    }
    be.prototype.closestPointToSegment = function() {
        const r = new S,
            t = new S,
            e = new Xe;
        return function(n, i = null, o = null) {
            this.needsUpdate && this.update();
            const {
                start: a,
                end: c
            } = n, h = this.points;
            let l, d = 1 / 0;
            const u = this.plane.distanceToPoint(a),
                p = this.plane.distanceToPoint(c);
            if (u * p < 0 && this.plane.intersectLine(n, r) !== null && this.containsPoint(r)) return i && i.copy(r), o && o.copy(r), 0;
            for (let f = 0; f < 3; f++) {
                const m = (f + 1) % 3;
                e.start.copy(h[f]), e.end.copy(h[m]), Ia(e, n, r, t), l = r.distanceToSquared(t), l < d && (d = l, i && i.copy(r), o && o.copy(t))
            }
            return this.closestPointToPoint(a, r), l = a.distanceToSquared(r), l < d && (d = l, i && i.copy(r), o && o.copy(a)), this.closestPointToPoint(c, r), l = c.distanceToSquared(r), l < d && (d = l, i && i.copy(r), o && o.copy(c)), Math.sqrt(d)
        }
    }(), be.prototype.intersectsTriangle = function() {
        const r = new be,
            t = new ts,
            e = new ts,
            s = new S,
            n = new S,
            i = new S,
            o = new S,
            a = new Xe,
            c = new Xe,
            h = new S,
            l = new j,
            d = new j;

        function u(w, M, T, N) {
            const v = s;
            !w.isDegenerateIntoPoint && !w.isDegenerateIntoSegment ? v.copy(w.plane.normal) : v.copy(M.plane.normal);
            const A = w.satBounds,
                z = w.satAxes;
            for (let _ = 1; _ < 4; _++) {
                const R = A[_],
                    I = z[_];
                if (t.setFromPoints(I, M.points), R.isSeparated(t) || (o.copy(v).cross(I), t.setFromPoints(o, w.points), e.setFromPoints(o, M.points), t.isSeparated(e))) return !1
            }
            const C = M.satBounds,
                F = M.satAxes;
            for (let _ = 1; _ < 4; _++) {
                const R = C[_],
                    I = F[_];
                if (t.setFromPoints(I, w.points), R.isSeparated(t) || (o.crossVectors(v, I), t.setFromPoints(o, w.points), e.setFromPoints(o, M.points), t.isSeparated(e))) return !1
            }
            return T && (N || console.warn("ExtendedTriangle.intersectsTriangle: Triangles are coplanar which does not support an output edge. Setting edge to 0, 0, 0."), T.start.set(0, 0, 0), T.end.set(0, 0, 0)), !0
        }

        function p(w, M, T, N, v, A, z, C, F, _, R) {
            let I = z / (z - C);
            _.x = N + (v - N) * I, R.start.subVectors(M, w).multiplyScalar(I).add(w), I = z / (z - F), _.y = N + (A - N) * I, R.end.subVectors(T, w).multiplyScalar(I).add(w)
        }

        function f(w, M, T, N, v, A, z, C, F, _, R) {
            if (v > 0) p(w.c, w.a, w.b, N, M, T, F, z, C, _, R);
            else if (A > 0) p(w.b, w.a, w.c, T, M, N, C, z, F, _, R);
            else if (C * F > 0 || z != 0) p(w.a, w.b, w.c, M, T, N, z, C, F, _, R);
            else if (C != 0) p(w.b, w.a, w.c, T, M, N, C, z, F, _, R);
            else if (F != 0) p(w.c, w.a, w.b, N, M, T, F, z, C, _, R);
            else return !0;
            return !1
        }

        function m(w, M, T, N) {
            const v = M.degenerateSegment,
                A = w.plane.distanceToPoint(v.start),
                z = w.plane.distanceToPoint(v.end);
            return pe(A) ? pe(z) ? u(w, M, T, N) : (T && (T.start.copy(v.start), T.end.copy(v.start)), w.containsPoint(v.start)) : pe(z) ? (T && (T.start.copy(v.end), T.end.copy(v.end)), w.containsPoint(v.end)) : w.plane.intersectLine(v, s) != null ? (T && (T.start.copy(s), T.end.copy(s)), w.containsPoint(s)) : !1
        }

        function y(w, M, T) {
            const N = M.a;
            return pe(w.plane.distanceToPoint(N)) && w.containsPoint(N) ? (T && (T.start.copy(N), T.end.copy(N)), !0) : !1
        }

        function x(w, M, T) {
            const N = w.degenerateSegment,
                v = M.a;
            return N.closestPointToPoint(v, !0, s), v.distanceToSquared(s) < au ? (T && (T.start.copy(v), T.end.copy(v)), !0) : !1
        }

        function g(w, M, T, N) {
            if (w.isDegenerateIntoSegment)
                if (M.isDegenerateIntoSegment) {
                    const v = w.degenerateSegment,
                        A = M.degenerateSegment,
                        z = n,
                        C = i;
                    v.delta(z), A.delta(C);
                    const F = s.subVectors(A.start, v.start),
                        _ = z.x * C.y - z.y * C.x;
                    if (pe(_)) return !1;
                    const R = (F.x * C.y - F.y * C.x) / _,
                        I = -(z.x * F.y - z.y * F.x) / _;
                    if (R < 0 || R > 1 || I < 0 || I > 1) return !1;
                    const L = v.start.z + z.z * R,
                        U = A.start.z + C.z * I;
                    return pe(L - U) ? (T && (T.start.copy(v.start).addScaledVector(z, R), T.end.copy(v.start).addScaledVector(z, R)), !0) : !1
                } else return M.isDegenerateIntoPoint ? x(w, M, T) : m(M, w, T, N);
            else {
                if (w.isDegenerateIntoPoint) return M.isDegenerateIntoPoint ? M.a.distanceToSquared(w.a) < au ? (T && (T.start.copy(w.a), T.end.copy(w.a)), !0) : !1 : M.isDegenerateIntoSegment ? x(M, w, T) : y(M, w, T);
                if (M.isDegenerateIntoPoint) return y(w, M, T);
                if (M.isDegenerateIntoSegment) return m(w, M, T, N)
            }
        }
        return function(M, T = null, N = !1) {
            this.needsUpdate && this.update(), M.isExtendedTriangle ? M.needsUpdate && M.update() : (r.copy(M), r.update(), M = r);
            const v = g(this, M, T, N);
            if (v !== void 0) return v;
            const A = this.plane,
                z = M.plane;
            let C = z.distanceToPoint(this.a),
                F = z.distanceToPoint(this.b),
                _ = z.distanceToPoint(this.c);
            pe(C) && (C = 0), pe(F) && (F = 0), pe(_) && (_ = 0);
            const R = C * F,
                I = C * _;
            if (R > 0 && I > 0) return !1;
            let L = A.distanceToPoint(M.a),
                U = A.distanceToPoint(M.b),
                et = A.distanceToPoint(M.c);
            pe(L) && (L = 0), pe(U) && (U = 0), pe(et) && (et = 0);
            const B = L * U,
                X = L * et;
            if (B > 0 && X > 0) return !1;
            n.copy(A.normal), i.copy(z.normal);
            const J = n.cross(i);
            let st = 0,
                $ = Math.abs(J.x);
            const gt = Math.abs(J.y);
            gt > $ && ($ = gt, st = 1), Math.abs(J.z) > $ && (st = 2);
            const yt = ry[st],
                Jt = this.a[yt],
                ge = this.b[yt],
                ns = this.c[yt],
                Dt = M.a[yt],
                re = M.b[yt],
                ws = M.c[yt];
            if (f(this, Jt, ge, ns, R, I, C, F, _, l, a)) return u(this, M, T, N);
            if (f(M, Dt, re, ws, B, X, L, U, et, d, c)) return u(this, M, T, N);
            if (l.y < l.x) {
                const De = l.y;
                l.y = l.x, l.x = De, h.copy(a.start), a.start.copy(a.end), a.end.copy(h)
            }
            if (d.y < d.x) {
                const De = d.y;
                d.y = d.x, d.x = De, h.copy(c.start), c.start.copy(c.end), c.end.copy(h)
            }
            return l.y < d.x || d.y < l.x ? !1 : (T && (d.x > l.x ? T.start.copy(c.start) : T.start.copy(a.start), d.y < l.y ? T.end.copy(c.end) : T.end.copy(a.end)), !0)
        }
    }(), be.prototype.distanceToPoint = function() {
        const r = new S;
        return function(e) {
            return this.closestPointToPoint(e, r), e.distanceTo(r)
        }
    }(), be.prototype.distanceToTriangle = function() {
        const r = new S,
            t = new S,
            e = ["a", "b", "c"],
            s = new Xe,
            n = new Xe;
        return function(o, a = null, c = null) {
            const h = a || c ? s : null;
            if (this.intersectsTriangle(o, h, !0)) return (a || c) && (a && h.getCenter(a), c && h.getCenter(c)), 0;
            let l = 1 / 0;
            for (let d = 0; d < 3; d++) {
                let u;
                const p = e[d],
                    f = o[p];
                this.closestPointToPoint(f, r), u = f.distanceToSquared(r), u < l && (l = u, a && a.copy(r), c && c.copy(f));
                const m = this[p];
                o.closestPointToPoint(m, r), u = m.distanceToSquared(r), u < l && (l = u, a && a.copy(m), c && c.copy(r))
            }
            for (let d = 0; d < 3; d++) {
                const u = e[d],
                    p = e[(d + 1) % 3];
                s.set(this[u], this[p]);
                for (let f = 0; f < 3; f++) {
                    const m = e[f],
                        y = e[(f + 1) % 3];
                    n.set(o[m], o[y]), Ia(s, n, r, t);
                    const x = r.distanceToSquared(t);
                    x < l && (l = x, a && a.copy(r), c && c.copy(t))
                }
            }
            return Math.sqrt(l)
        }
    }();
    class Gt {
        constructor(t, e, s) {
            this.isOrientedBox = !0, this.min = new S, this.max = new S, this.matrix = new ot, this.invMatrix = new ot, this.points = new Array(8).fill().map(() => new S), this.satAxes = new Array(3).fill().map(() => new S), this.satBounds = new Array(3).fill().map(() => new ts), this.alignedSatBounds = new Array(3).fill().map(() => new ts), this.needsUpdate = !1, t && this.min.copy(t), e && this.max.copy(e), s && this.matrix.copy(s)
        }
        set(t, e, s) {
            this.min.copy(t), this.max.copy(e), this.matrix.copy(s), this.needsUpdate = !0
        }
        copy(t) {
            this.min.copy(t.min), this.max.copy(t.max), this.matrix.copy(t.matrix), this.needsUpdate = !0
        }
    }
    Gt.prototype.update = function() {
        return function() {
            const t = this.matrix,
                e = this.min,
                s = this.max,
                n = this.points;
            for (let h = 0; h <= 1; h++)
                for (let l = 0; l <= 1; l++)
                    for (let d = 0; d <= 1; d++) {
                        const u = 1 * h | 2 * l | 4 * d,
                            p = n[u];
                        p.x = h ? s.x : e.x, p.y = l ? s.y : e.y, p.z = d ? s.z : e.z, p.applyMatrix4(t)
                    }
            const i = this.satBounds,
                o = this.satAxes,
                a = n[0];
            for (let h = 0; h < 3; h++) {
                const l = o[h],
                    d = i[h],
                    u = 1 << h,
                    p = n[u];
                l.subVectors(a, p), d.setFromPoints(l, n)
            }
            const c = this.alignedSatBounds;
            c[0].setFromPointsField(n, "x"), c[1].setFromPointsField(n, "y"), c[2].setFromPointsField(n, "z"), this.invMatrix.copy(this.matrix).invert(), this.needsUpdate = !1
        }
    }(), Gt.prototype.intersectsBox = function() {
        const r = new ts;
        return function(e) {
            this.needsUpdate && this.update();
            const s = e.min,
                n = e.max,
                i = this.satBounds,
                o = this.satAxes,
                a = this.alignedSatBounds;
            if (r.min = s.x, r.max = n.x, a[0].isSeparated(r) || (r.min = s.y, r.max = n.y, a[1].isSeparated(r)) || (r.min = s.z, r.max = n.z, a[2].isSeparated(r))) return !1;
            for (let c = 0; c < 3; c++) {
                const h = o[c],
                    l = i[c];
                if (r.setFromBox(h, e), l.isSeparated(r)) return !1
            }
            return !0
        }
    }(), Gt.prototype.intersectsTriangle = function() {
        const r = new be,
            t = new Array(3),
            e = new ts,
            s = new ts,
            n = new S;
        return function(o) {
            this.needsUpdate && this.update(), o.isExtendedTriangle ? o.needsUpdate && o.update() : (r.copy(o), r.update(), o = r);
            const a = this.satBounds,
                c = this.satAxes;
            t[0] = o.a, t[1] = o.b, t[2] = o.c;
            for (let u = 0; u < 3; u++) {
                const p = a[u],
                    f = c[u];
                if (e.setFromPoints(f, t), p.isSeparated(e)) return !1
            }
            const h = o.satBounds,
                l = o.satAxes,
                d = this.points;
            for (let u = 0; u < 3; u++) {
                const p = h[u],
                    f = l[u];
                if (e.setFromPoints(f, d), p.isSeparated(e)) return !1
            }
            for (let u = 0; u < 3; u++) {
                const p = c[u];
                for (let f = 0; f < 4; f++) {
                    const m = l[f];
                    if (n.crossVectors(p, m), e.setFromPoints(n, t), s.setFromPoints(n, d), e.isSeparated(s)) return !1
                }
            }
            return !0
        }
    }(), Gt.prototype.closestPointToPoint = function() {
        return function(t, e) {
            return this.needsUpdate && this.update(), e.copy(t).applyMatrix4(this.invMatrix).clamp(this.min, this.max).applyMatrix4(this.matrix), e
        }
    }(), Gt.prototype.distanceToPoint = function() {
        const r = new S;
        return function(e) {
            return this.closestPointToPoint(e, r), e.distanceTo(r)
        }
    }(), Gt.prototype.distanceToBox = function() {
        const r = ["x", "y", "z"],
            t = new Array(12).fill().map(() => new Xe),
            e = new Array(12).fill().map(() => new Xe),
            s = new S,
            n = new S;
        return function(o, a = 0, c = null, h = null) {
            if (this.needsUpdate && this.update(), this.intersectsBox(o)) return (c || h) && (o.getCenter(n), this.closestPointToPoint(n, s), o.closestPointToPoint(s, n), c && c.copy(s), h && h.copy(n)), 0;
            const l = a * a,
                d = o.min,
                u = o.max,
                p = this.points;
            let f = 1 / 0;
            for (let y = 0; y < 8; y++) {
                const x = p[y];
                n.copy(x).clamp(d, u);
                const g = x.distanceToSquared(n);
                if (g < f && (f = g, c && c.copy(x), h && h.copy(n), g < l)) return Math.sqrt(g)
            }
            let m = 0;
            for (let y = 0; y < 3; y++)
                for (let x = 0; x <= 1; x++)
                    for (let g = 0; g <= 1; g++) {
                        const w = (y + 1) % 3,
                            M = (y + 2) % 3,
                            T = x << w | g << M,
                            N = 1 << y | x << w | g << M,
                            v = p[T],
                            A = p[N];
                        t[m].set(v, A);
                        const C = r[y],
                            F = r[w],
                            _ = r[M],
                            R = e[m],
                            I = R.start,
                            L = R.end;
                        I[C] = d[C], I[F] = x ? d[F] : u[F], I[_] = g ? d[_] : u[_], L[C] = u[C], L[F] = x ? d[F] : u[F], L[_] = g ? d[_] : u[_], m++
                    }
            for (let y = 0; y <= 1; y++)
                for (let x = 0; x <= 1; x++)
                    for (let g = 0; g <= 1; g++) {
                        n.x = y ? u.x : d.x, n.y = x ? u.y : d.y, n.z = g ? u.z : d.z, this.closestPointToPoint(n, s);
                        const w = n.distanceToSquared(s);
                        if (w < f && (f = w, c && c.copy(s), h && h.copy(n), w < l)) return Math.sqrt(w)
                    }
            for (let y = 0; y < 12; y++) {
                const x = t[y];
                for (let g = 0; g < 12; g++) {
                    const w = e[g];
                    Ia(x, w, s, n);
                    const M = s.distanceToSquared(n);
                    if (M < f && (f = M, c && c.copy(s), h && h.copy(n), M < l)) return Math.sqrt(M)
                }
            }
            return Math.sqrt(f)
        }
    }();
    class oy extends za {
        constructor() {
            super(() => new be)
        }
    }
    const fe = new oy,
        ui = new S,
        Ba = new S;

    function ay(r, t, e = {}, s = 0, n = 1 / 0) {
        const i = s * s,
            o = n * n;
        let a = 1 / 0,
            c = null;
        if (r.shapecast({
                boundsTraverseOrder: l => (ui.copy(t).clamp(l.min, l.max), ui.distanceToSquared(t)),
                intersectsBounds: (l, d, u) => u < a && u < o,
                intersectsTriangle: (l, d) => {
                    l.closestPointToPoint(t, ui);
                    const u = t.distanceToSquared(ui);
                    return u < a && (Ba.copy(ui), a = u, c = d), u < i
                }
            }), a === 1 / 0) return null;
        const h = Math.sqrt(a);
        return e.point ? e.point.copy(Ba) : e.point = Ba.clone(), e.distance = h, e.faceIndex = c, e
    }
    const Nr = parseInt(ze) >= 169,
        cy = parseInt(ze) <= 161,
        ks = new S,
        Us = new S,
        Ws = new S,
        Ar = new j,
        vr = new j,
        br = new j,
        cu = new S,
        lu = new S,
        hu = new S,
        di = new S;

    function ly(r, t, e, s, n, i, o, a) {
        let c;
        if (i === 1 ? c = r.intersectTriangle(s, e, t, !0, n) : c = r.intersectTriangle(t, e, s, i !== 2, n), c === null) return null;
        const h = r.origin.distanceTo(n);
        return h < o || h > a ? null : {
            distance: h,
            point: n.clone()
        }
    }

    function uu(r, t, e, s, n, i, o, a, c, h, l) {
        ks.fromBufferAttribute(t, i), Us.fromBufferAttribute(t, o), Ws.fromBufferAttribute(t, a);
        const d = ly(r, ks, Us, Ws, di, c, h, l);
        if (d) {
            if (s) {
                Ar.fromBufferAttribute(s, i), vr.fromBufferAttribute(s, o), br.fromBufferAttribute(s, a), d.uv = new j;
                const p = It.getInterpolation(di, ks, Us, Ws, Ar, vr, br, d.uv);
                Nr || (d.uv = p)
            }
            if (n) {
                Ar.fromBufferAttribute(n, i), vr.fromBufferAttribute(n, o), br.fromBufferAttribute(n, a), d.uv1 = new j;
                const p = It.getInterpolation(di, ks, Us, Ws, Ar, vr, br, d.uv1);
                Nr || (d.uv1 = p), cy && (d.uv2 = d.uv1)
            }
            if (e) {
                cu.fromBufferAttribute(e, i), lu.fromBufferAttribute(e, o), hu.fromBufferAttribute(e, a), d.normal = new S;
                const p = It.getInterpolation(di, ks, Us, Ws, cu, lu, hu, d.normal);
                d.normal.dot(r.direction) > 0 && d.normal.multiplyScalar(-1), Nr || (d.normal = p)
            }
            const u = {
                a: i,
                b: o,
                c: a,
                normal: new S,
                materialIndex: 0
            };
            if (It.getNormal(ks, Us, Ws, u.normal), d.face = u, d.faceIndex = i, Nr) {
                const p = new S;
                It.getBarycoord(di, ks, Us, Ws, p), d.barycoord = p
            }
        }
        return d
    }

    function du(r) {
        return r && r.isMaterial ? r.side : r
    }

    function zr(r, t, e, s, n, i, o) {
        const a = s * 3;
        let c = a + 0,
            h = a + 1,
            l = a + 2;
        const {
            index: d,
            groups: u
        } = r;
        r.index && (c = d.getX(c), h = d.getX(h), l = d.getX(l));
        const {
            position: p,
            normal: f,
            uv: m,
            uv1: y
        } = r.attributes;
        if (Array.isArray(t)) {
            const x = s * 3;
            for (let g = 0, w = u.length; g < w; g++) {
                const {
                    start: M,
                    count: T,
                    materialIndex: N
                } = u[g];
                if (x >= M && x < M + T) {
                    const v = du(t[N]),
                        A = uu(e, p, f, m, y, c, h, l, v, i, o);
                    if (A)
                        if (A.faceIndex = s, A.face.materialIndex = N, n) n.push(A);
                        else return A
                }
            }
        } else {
            const x = du(t),
                g = uu(e, p, f, m, y, c, h, l, x, i, o);
            if (g)
                if (g.faceIndex = s, g.face.materialIndex = 0, n) n.push(g);
                else return g
        }
        return null
    }

    function At(r, t, e, s) {
        const n = r.a,
            i = r.b,
            o = r.c;
        let a = t,
            c = t + 1,
            h = t + 2;
        e && (a = e.getX(a), c = e.getX(c), h = e.getX(h)), n.x = s.getX(a), n.y = s.getY(a), n.z = s.getZ(a), i.x = s.getX(c), i.y = s.getY(c), i.z = s.getZ(c), o.x = s.getX(h), o.y = s.getY(h), o.z = s.getZ(h)
    }

    function hy(r, t, e, s, n, i, o, a) {
        const {
            geometry: c,
            _indirectBuffer: h
        } = r;
        for (let l = s, d = s + n; l < d; l++) zr(c, t, e, l, i, o, a)
    }

    function uy(r, t, e, s, n, i, o) {
        const {
            geometry: a,
            _indirectBuffer: c
        } = r;
        let h = 1 / 0,
            l = null;
        for (let d = s, u = s + n; d < u; d++) {
            let p;
            p = zr(a, t, e, d, null, i, o), p && p.distance < h && (l = p, h = p.distance)
        }
        return l
    }

    function dy(r, t, e, s, n, i, o) {
        const {
            geometry: a
        } = e, {
            index: c
        } = a, h = a.attributes.position;
        for (let l = r, d = t + r; l < d; l++) {
            let u;
            if (u = l, At(o, u * 3, c, h), o.needsUpdate = !0, s(o, u, n, i)) return !0
        }
        return !1
    }

    function py(r, t = null) {
        t && Array.isArray(t) && (t = new Set(t));
        const e = r.geometry,
            s = e.index ? e.index.array : null,
            n = e.attributes.position;
        let i, o, a, c, h = 0;
        const l = r._roots;
        for (let u = 0, p = l.length; u < p; u++) i = l[u], o = new Uint32Array(i), a = new Uint16Array(i), c = new Float32Array(i), d(0, h), h += i.byteLength;

        function d(u, p, f = !1) {
            const m = u * 2;
            if (mt(m, a)) {
                const y = Et(u, o),
                    x = Ot(m, a);
                let g = 1 / 0,
                    w = 1 / 0,
                    M = 1 / 0,
                    T = -1 / 0,
                    N = -1 / 0,
                    v = -1 / 0;
                for (let A = 3 * y, z = 3 * (y + x); A < z; A++) {
                    let C = s[A];
                    const F = n.getX(C),
                        _ = n.getY(C),
                        R = n.getZ(C);
                    F < g && (g = F), F > T && (T = F), _ < w && (w = _), _ > N && (N = _), R < M && (M = R), R > v && (v = R)
                }
                return c[u + 0] !== g || c[u + 1] !== w || c[u + 2] !== M || c[u + 3] !== T || c[u + 4] !== N || c[u + 5] !== v ? (c[u + 0] = g, c[u + 1] = w, c[u + 2] = M, c[u + 3] = T, c[u + 4] = N, c[u + 5] = v, !0) : !1
            } else {
                const y = bt(u),
                    x = zt(u, o);
                let g = f,
                    w = !1,
                    M = !1;
                if (t) {
                    if (!g) {
                        const C = y / Nt + p / ie,
                            F = x / Nt + p / ie;
                        w = t.has(C), M = t.has(F), g = !w && !M
                    }
                } else w = !0, M = !0;
                const T = g || w,
                    N = g || M;
                let v = !1;
                T && (v = d(y, p, g));
                let A = !1;
                N && (A = d(x, p, g));
                const z = v || A;
                if (z)
                    for (let C = 0; C < 3; C++) {
                        const F = y + C,
                            _ = x + C,
                            R = c[F],
                            I = c[F + 3],
                            L = c[_],
                            U = c[_ + 3];
                        c[u + C] = R < L ? R : L, c[u + C + 3] = I > U ? I : U
                    }
                return z
            }
        }
    }

    function me(r, t, e, s, n) {
        let i, o, a, c, h, l;
        const d = 1 / e.direction.x,
            u = 1 / e.direction.y,
            p = 1 / e.direction.z,
            f = e.origin.x,
            m = e.origin.y,
            y = e.origin.z;
        let x = t[r],
            g = t[r + 3],
            w = t[r + 1],
            M = t[r + 3 + 1],
            T = t[r + 2],
            N = t[r + 3 + 2];
        return d >= 0 ? (i = (x - f) * d, o = (g - f) * d) : (i = (g - f) * d, o = (x - f) * d), u >= 0 ? (a = (w - m) * u, c = (M - m) * u) : (a = (M - m) * u, c = (w - m) * u), i > c || a > o || ((a > i || isNaN(i)) && (i = a), (c < o || isNaN(o)) && (o = c), p >= 0 ? (h = (T - y) * p, l = (N - y) * p) : (h = (N - y) * p, l = (T - y) * p), i > l || h > o) ? !1 : ((h > i || i !== i) && (i = h), (l < o || o !== o) && (o = l), i <= n && o >= s)
    }

    function fy(r, t, e, s, n, i, o, a) {
        const {
            geometry: c,
            _indirectBuffer: h
        } = r;
        for (let l = s, d = s + n; l < d; l++) {
            let u = h ? h[l] : l;
            zr(c, t, e, u, i, o, a)
        }
    }

    function my(r, t, e, s, n, i, o) {
        const {
            geometry: a,
            _indirectBuffer: c
        } = r;
        let h = 1 / 0,
            l = null;
        for (let d = s, u = s + n; d < u; d++) {
            let p;
            p = zr(a, t, e, c ? c[d] : d, null, i, o), p && p.distance < h && (l = p, h = p.distance)
        }
        return l
    }

    function gy(r, t, e, s, n, i, o) {
        const {
            geometry: a
        } = e, {
            index: c
        } = a, h = a.attributes.position;
        for (let l = r, d = t + r; l < d; l++) {
            let u;
            if (u = e.resolveTriangleIndex(l), At(o, u * 3, c, h), o.needsUpdate = !0, s(o, u, n, i)) return !0
        }
        return !1
    }

    function yy(r, t, e, s, n, i, o) {
        rt.setBuffer(r._roots[t]), me(0, rt.float32Array, s, i, o) && La(0, r, e, s, n, i, o), rt.clearBuffer()
    }

    function La(r, t, e, s, n, i, o) {
        const {
            float32Array: a,
            uint16Array: c,
            uint32Array: h
        } = rt, l = r * 2;
        if (mt(l, c)) {
            const u = Et(r, h),
                p = Ot(l, c);
            hy(t, e, s, u, p, n, i, o)
        } else {
            const u = bt(r);
            me(u, a, s, i, o) && La(u, t, e, s, n, i, o);
            const p = zt(r, h);
            me(p, a, s, i, o) && La(p, t, e, s, n, i, o)
        }
    }
    const xy = ["x", "y", "z"];

    function wy(r, t, e, s, n, i) {
        rt.setBuffer(r._roots[t]);
        let o = null;
        return me(0, rt.float32Array, s, n, i) && (o = Va(0, r, e, s, n, i)), rt.clearBuffer(), o
    }

    function Va(r, t, e, s, n, i) {
        const {
            float32Array: o,
            uint16Array: a,
            uint32Array: c
        } = rt;
        let h = r * 2;
        if (mt(h, a)) {
            const d = Et(r, c),
                u = Ot(h, a);
            return uy(t, e, s, d, u, n, i)
        } else {
            const d = Na(r, c),
                u = xy[d],
                f = s.direction[u] >= 0;
            let m, y;
            f ? (m = bt(r), y = zt(r, c)) : (m = zt(r, c), y = bt(r));
            const g = me(m, o, s, n, i) ? Va(m, t, e, s, n, i) : null;
            if (g) {
                const T = g.point[u];
                if (f ? T <= o[y + d] : T >= o[y + d + 3]) return g
            }
            const M = me(y, o, s, n, i) ? Va(y, t, e, s, n, i) : null;
            return g && M ? g.distance <= M.distance ? g : M : g || M || null
        }
    }
    const Cr = new Ut,
        vn = new be,
        bn = new be,
        pi = new ot,
        pu = new Gt,
        _r = new Gt;

    function My(r, t, e, s) {
        rt.setBuffer(r._roots[t]);
        const n = Oa(0, r, e, s);
        return rt.clearBuffer(), n
    }

    function Oa(r, t, e, s, n = null) {
        const {
            float32Array: i,
            uint16Array: o,
            uint32Array: a
        } = rt;
        let c = r * 2;
        if (n === null && (e.boundingBox || e.computeBoundingBox(), pu.set(e.boundingBox.min, e.boundingBox.max, s), n = pu), mt(c, o)) {
            const l = t.geometry,
                d = l.index,
                u = l.attributes.position,
                p = e.index,
                f = e.attributes.position,
                m = Et(r, a),
                y = Ot(c, o);
            if (pi.copy(s).invert(), e.boundsTree) return pt(r, i, _r), _r.matrix.copy(pi), _r.needsUpdate = !0, e.boundsTree.shapecast({
                intersectsBounds: g => _r.intersectsBox(g),
                intersectsTriangle: g => {
                    g.a.applyMatrix4(s), g.b.applyMatrix4(s), g.c.applyMatrix4(s), g.needsUpdate = !0;
                    for (let w = m * 3, M = (y + m) * 3; w < M; w += 3)
                        if (At(bn, w, d, u), bn.needsUpdate = !0, g.intersectsTriangle(bn)) return !0;
                    return !1
                }
            });
            {
                const x = Sr(e);
                for (let g = m * 3, w = (y + m) * 3; g < w; g += 3) {
                    At(vn, g, d, u), vn.a.applyMatrix4(pi), vn.b.applyMatrix4(pi), vn.c.applyMatrix4(pi), vn.needsUpdate = !0;
                    for (let M = 0, T = x * 3; M < T; M += 3)
                        if (At(bn, M, p, f), bn.needsUpdate = !0, vn.intersectsTriangle(bn)) return !0
                }
            }
        } else {
            const l = bt(r),
                d = zt(r, a);
            return pt(l, i, Cr), !!(n.intersectsBox(Cr) && Oa(l, t, e, s, n) || (pt(d, i, Cr), n.intersectsBox(Cr) && Oa(d, t, e, s, n)))
        }
    }
    const Fr = new ot,
        Da = new Gt,
        fi = new Gt,
        Ty = new S,
        Sy = new S,
        Ny = new S,
        Ay = new S;

    function vy(r, t, e, s = {}, n = {}, i = 0, o = 1 / 0) {
        t.boundingBox || t.computeBoundingBox(), Da.set(t.boundingBox.min, t.boundingBox.max, e), Da.needsUpdate = !0;
        const a = r.geometry,
            c = a.attributes.position,
            h = a.index,
            l = t.attributes.position,
            d = t.index,
            u = fe.getPrimitive(),
            p = fe.getPrimitive();
        let f = Ty,
            m = Sy,
            y = null,
            x = null;
        n && (y = Ny, x = Ay);
        let g = 1 / 0,
            w = null,
            M = null;
        return Fr.copy(e).invert(), fi.matrix.copy(Fr), r.shapecast({
            boundsTraverseOrder: T => Da.distanceToBox(T),
            intersectsBounds: (T, N, v) => v < g && v < o ? (N && (fi.min.copy(T.min), fi.max.copy(T.max), fi.needsUpdate = !0), !0) : !1,
            intersectsRange: (T, N) => {
                if (t.boundsTree) return t.boundsTree.shapecast({
                    boundsTraverseOrder: A => fi.distanceToBox(A),
                    intersectsBounds: (A, z, C) => C < g && C < o,
                    intersectsRange: (A, z) => {
                        for (let C = A, F = A + z; C < F; C++) {
                            At(p, 3 * C, d, l), p.a.applyMatrix4(e), p.b.applyMatrix4(e), p.c.applyMatrix4(e), p.needsUpdate = !0;
                            for (let _ = T, R = T + N; _ < R; _++) {
                                At(u, 3 * _, h, c), u.needsUpdate = !0;
                                const I = u.distanceToTriangle(p, f, y);
                                if (I < g && (m.copy(f), x && x.copy(y), g = I, w = _, M = C), I < i) return !0
                            }
                        }
                    }
                });
                {
                    const v = Sr(t);
                    for (let A = 0, z = v; A < z; A++) {
                        At(p, 3 * A, d, l), p.a.applyMatrix4(e), p.b.applyMatrix4(e), p.c.applyMatrix4(e), p.needsUpdate = !0;
                        for (let C = T, F = T + N; C < F; C++) {
                            At(u, 3 * C, h, c), u.needsUpdate = !0;
                            const _ = u.distanceToTriangle(p, f, y);
                            if (_ < g && (m.copy(f), x && x.copy(y), g = _, w = C, M = A), _ < i) return !0
                        }
                    }
                }
            }
        }), fe.releasePrimitive(u), fe.releasePrimitive(p), g === 1 / 0 ? null : (s.point ? s.point.copy(m) : s.point = m.clone(), s.distance = g, s.faceIndex = w, n && (n.point ? n.point.copy(x) : n.point = x.clone(), n.point.applyMatrix4(Fr), m.applyMatrix4(Fr), n.distance = m.sub(n.point).length(), n.faceIndex = M), s)
    }

    function by(r, t = null) {
        t && Array.isArray(t) && (t = new Set(t));
        const e = r.geometry,
            s = e.index ? e.index.array : null,
            n = e.attributes.position;
        let i, o, a, c, h = 0;
        const l = r._roots;
        for (let u = 0, p = l.length; u < p; u++) i = l[u], o = new Uint32Array(i), a = new Uint16Array(i), c = new Float32Array(i), d(0, h), h += i.byteLength;

        function d(u, p, f = !1) {
            const m = u * 2;
            if (mt(m, a)) {
                const y = Et(u, o),
                    x = Ot(m, a);
                let g = 1 / 0,
                    w = 1 / 0,
                    M = 1 / 0,
                    T = -1 / 0,
                    N = -1 / 0,
                    v = -1 / 0;
                for (let A = y, z = y + x; A < z; A++) {
                    const C = 3 * r.resolveTriangleIndex(A);
                    for (let F = 0; F < 3; F++) {
                        let _ = C + F;
                        _ = s ? s[_] : _;
                        const R = n.getX(_),
                            I = n.getY(_),
                            L = n.getZ(_);
                        R < g && (g = R), R > T && (T = R), I < w && (w = I), I > N && (N = I), L < M && (M = L), L > v && (v = L)
                    }
                }
                return c[u + 0] !== g || c[u + 1] !== w || c[u + 2] !== M || c[u + 3] !== T || c[u + 4] !== N || c[u + 5] !== v ? (c[u + 0] = g, c[u + 1] = w, c[u + 2] = M, c[u + 3] = T, c[u + 4] = N, c[u + 5] = v, !0) : !1
            } else {
                const y = bt(u),
                    x = zt(u, o);
                let g = f,
                    w = !1,
                    M = !1;
                if (t) {
                    if (!g) {
                        const C = y / Nt + p / ie,
                            F = x / Nt + p / ie;
                        w = t.has(C), M = t.has(F), g = !w && !M
                    }
                } else w = !0, M = !0;
                const T = g || w,
                    N = g || M;
                let v = !1;
                T && (v = d(y, p, g));
                let A = !1;
                N && (A = d(x, p, g));
                const z = v || A;
                if (z)
                    for (let C = 0; C < 3; C++) {
                        const F = y + C,
                            _ = x + C,
                            R = c[F],
                            I = c[F + 3],
                            L = c[_],
                            U = c[_ + 3];
                        c[u + C] = R < L ? R : L, c[u + C + 3] = I > U ? I : U
                    }
                return z
            }
        }
    }

    function zy(r, t, e, s, n, i, o) {
        rt.setBuffer(r._roots[t]), me(0, rt.float32Array, s, i, o) && ka(0, r, e, s, n, i, o), rt.clearBuffer()
    }

    function ka(r, t, e, s, n, i, o) {
        const {
            float32Array: a,
            uint16Array: c,
            uint32Array: h
        } = rt, l = r * 2;
        if (mt(l, c)) {
            const u = Et(r, h),
                p = Ot(l, c);
            fy(t, e, s, u, p, n, i, o)
        } else {
            const u = bt(r);
            me(u, a, s, i, o) && ka(u, t, e, s, n, i, o);
            const p = zt(r, h);
            me(p, a, s, i, o) && ka(p, t, e, s, n, i, o)
        }
    }
    const Cy = ["x", "y", "z"];

    function _y(r, t, e, s, n, i) {
        rt.setBuffer(r._roots[t]);
        let o = null;
        return me(0, rt.float32Array, s, n, i) && (o = Ua(0, r, e, s, n, i)), rt.clearBuffer(), o
    }

    function Ua(r, t, e, s, n, i) {
        const {
            float32Array: o,
            uint16Array: a,
            uint32Array: c
        } = rt;
        let h = r * 2;
        if (mt(h, a)) {
            const d = Et(r, c),
                u = Ot(h, a);
            return my(t, e, s, d, u, n, i)
        } else {
            const d = Na(r, c),
                u = Cy[d],
                f = s.direction[u] >= 0;
            let m, y;
            f ? (m = bt(r), y = zt(r, c)) : (m = zt(r, c), y = bt(r));
            const g = me(m, o, s, n, i) ? Ua(m, t, e, s, n, i) : null;
            if (g) {
                const T = g.point[u];
                if (f ? T <= o[y + d] : T >= o[y + d + 3]) return g
            }
            const M = me(y, o, s, n, i) ? Ua(y, t, e, s, n, i) : null;
            return g && M ? g.distance <= M.distance ? g : M : g || M || null
        }
    }
    const Pr = new Ut,
        zn = new be,
        Cn = new be,
        mi = new ot,
        fu = new Gt,
        Er = new Gt;

    function Fy(r, t, e, s) {
        rt.setBuffer(r._roots[t]);
        const n = Wa(0, r, e, s);
        return rt.clearBuffer(), n
    }

    function Wa(r, t, e, s, n = null) {
        const {
            float32Array: i,
            uint16Array: o,
            uint32Array: a
        } = rt;
        let c = r * 2;
        if (n === null && (e.boundingBox || e.computeBoundingBox(), fu.set(e.boundingBox.min, e.boundingBox.max, s), n = fu), mt(c, o)) {
            const l = t.geometry,
                d = l.index,
                u = l.attributes.position,
                p = e.index,
                f = e.attributes.position,
                m = Et(r, a),
                y = Ot(c, o);
            if (mi.copy(s).invert(), e.boundsTree) return pt(r, i, Er), Er.matrix.copy(mi), Er.needsUpdate = !0, e.boundsTree.shapecast({
                intersectsBounds: g => Er.intersectsBox(g),
                intersectsTriangle: g => {
                    g.a.applyMatrix4(s), g.b.applyMatrix4(s), g.c.applyMatrix4(s), g.needsUpdate = !0;
                    for (let w = m, M = y + m; w < M; w++)
                        if (At(Cn, 3 * t.resolveTriangleIndex(w), d, u), Cn.needsUpdate = !0, g.intersectsTriangle(Cn)) return !0;
                    return !1
                }
            });
            {
                const x = Sr(e);
                for (let g = m, w = y + m; g < w; g++) {
                    const M = t.resolveTriangleIndex(g);
                    At(zn, 3 * M, d, u), zn.a.applyMatrix4(mi), zn.b.applyMatrix4(mi), zn.c.applyMatrix4(mi), zn.needsUpdate = !0;
                    for (let T = 0, N = x * 3; T < N; T += 3)
                        if (At(Cn, T, p, f), Cn.needsUpdate = !0, zn.intersectsTriangle(Cn)) return !0
                }
            }
        } else {
            const l = bt(r),
                d = zt(r, a);
            return pt(l, i, Pr), !!(n.intersectsBox(Pr) && Wa(l, t, e, s, n) || (pt(d, i, Pr), n.intersectsBox(Pr) && Wa(d, t, e, s, n)))
        }
    }
    const Rr = new ot,
        Ha = new Gt,
        gi = new Gt,
        Py = new S,
        Ey = new S,
        Ry = new S,
        Iy = new S;

    function By(r, t, e, s = {}, n = {}, i = 0, o = 1 / 0) {
        t.boundingBox || t.computeBoundingBox(), Ha.set(t.boundingBox.min, t.boundingBox.max, e), Ha.needsUpdate = !0;
        const a = r.geometry,
            c = a.attributes.position,
            h = a.index,
            l = t.attributes.position,
            d = t.index,
            u = fe.getPrimitive(),
            p = fe.getPrimitive();
        let f = Py,
            m = Ey,
            y = null,
            x = null;
        n && (y = Ry, x = Iy);
        let g = 1 / 0,
            w = null,
            M = null;
        return Rr.copy(e).invert(), gi.matrix.copy(Rr), r.shapecast({
            boundsTraverseOrder: T => Ha.distanceToBox(T),
            intersectsBounds: (T, N, v) => v < g && v < o ? (N && (gi.min.copy(T.min), gi.max.copy(T.max), gi.needsUpdate = !0), !0) : !1,
            intersectsRange: (T, N) => {
                if (t.boundsTree) {
                    const v = t.boundsTree;
                    return v.shapecast({
                        boundsTraverseOrder: A => gi.distanceToBox(A),
                        intersectsBounds: (A, z, C) => C < g && C < o,
                        intersectsRange: (A, z) => {
                            for (let C = A, F = A + z; C < F; C++) {
                                const _ = v.resolveTriangleIndex(C);
                                At(p, 3 * _, d, l), p.a.applyMatrix4(e), p.b.applyMatrix4(e), p.c.applyMatrix4(e), p.needsUpdate = !0;
                                for (let R = T, I = T + N; R < I; R++) {
                                    const L = r.resolveTriangleIndex(R);
                                    At(u, 3 * L, h, c), u.needsUpdate = !0;
                                    const U = u.distanceToTriangle(p, f, y);
                                    if (U < g && (m.copy(f), x && x.copy(y), g = U, w = R, M = C), U < i) return !0
                                }
                            }
                        }
                    })
                } else {
                    const v = Sr(t);
                    for (let A = 0, z = v; A < z; A++) {
                        At(p, 3 * A, d, l), p.a.applyMatrix4(e), p.b.applyMatrix4(e), p.c.applyMatrix4(e), p.needsUpdate = !0;
                        for (let C = T, F = T + N; C < F; C++) {
                            const _ = r.resolveTriangleIndex(C);
                            At(u, 3 * _, h, c), u.needsUpdate = !0;
                            const R = u.distanceToTriangle(p, f, y);
                            if (R < g && (m.copy(f), x && x.copy(y), g = R, w = C, M = A), R < i) return !0
                        }
                    }
                }
            }
        }), fe.releasePrimitive(u), fe.releasePrimitive(p), g === 1 / 0 ? null : (s.point ? s.point.copy(m) : s.point = m.clone(), s.distance = g, s.faceIndex = w, n && (n.point ? n.point.copy(x) : n.point = x.clone(), n.point.applyMatrix4(Rr), m.applyMatrix4(Rr), n.distance = m.sub(n.point).length(), n.faceIndex = M), s)
    }

    function mu(r, t, e) {
        return r === null ? null : (r.point.applyMatrix4(t.matrixWorld), r.distance = r.point.distanceTo(e.ray.origin), r.object = t, r)
    }
    const Ir = new Gt,
        Br = new co,
        gu = new S,
        yu = new ot,
        xu = new S,
        qa = ["getX", "getY", "getZ"];
    class Lr extends sy {
        static serialize(t, e = {}) {
            e = {
                cloneBuffers: !0,
                ...e
            };
            const s = t.geometry,
                n = t._roots,
                i = t._indirectBuffer,
                o = s.getIndex(),
                a = {
                    version: 1,
                    roots: null,
                    index: null,
                    indirectBuffer: null
                };
            return e.cloneBuffers ? (a.roots = n.map(c => c.slice()), a.index = o ? o.array.slice() : null, a.indirectBuffer = i ? i.slice() : null) : (a.roots = n, a.index = o ? o.array : null, a.indirectBuffer = i), a
        }
        static deserialize(t, e, s = {}) {
            s = {
                setIndex: !0,
                indirect: !!t.indirectBuffer,
                ...s
            };
            const {
                index: n,
                roots: i,
                indirectBuffer: o
            } = t;
            t.version || (console.warn("MeshBVH.deserialize: Serialization format has been changed and will be fixed up. It is recommended to regenerate any stored serialized data."), c(i));
            const a = new Lr(e, {
                ...s,
                [Ma]: !0
            });
            if (a._roots = i, a._indirectBuffer = o || null, s.setIndex) {
                const h = e.getIndex();
                if (h === null) {
                    const l = new Ct(t.index, 1, !1);
                    e.setIndex(l)
                } else h.array !== n && (h.array.set(n), h.needsUpdate = !0)
            }
            return a;

            function c(h) {
                for (let l = 0; l < h.length; l++) {
                    const d = h[l],
                        u = new Uint32Array(d),
                        p = new Uint16Array(d);
                    for (let f = 0, m = d.byteLength / ie; f < m; f++) {
                        const y = Nt * f,
                            x = 2 * y;
                        mt(x, p) || (u[y + 6] = u[y + 6] / Nt - f)
                    }
                }
            }
        }
        get primitiveStride() {
            return 3
        }
        get resolveTriangleIndex() {
            return this.resolvePrimitiveIndex
        }
        constructor(t, e = {}) {
            e.maxLeafTris && (console.warn('MeshBVH: "maxLeafTris" option has been deprecated. Use "targetLeafSize", instead.'), e = {
                ...e,
                targetLeafSize: e.maxLeafTris
            }), super(t, e)
        }
        shiftTriangleOffsets(t) {
            return super.shiftPrimitiveOffsets(t)
        }
        writePrimitiveBounds(t, e, s) {
            const n = this.geometry,
                i = this._indirectBuffer,
                o = n.attributes.position,
                a = n.index ? n.index.array : null,
                h = (i ? i[t] : t) * 3;
            let l = h + 0,
                d = h + 1,
                u = h + 2;
            a && (l = a[l], d = a[d], u = a[u]);
            for (let p = 0; p < 3; p++) {
                const f = o[qa[p]](l),
                    m = o[qa[p]](d),
                    y = o[qa[p]](u);
                let x = f;
                m < x && (x = m), y < x && (x = y);
                let g = f;
                m > g && (g = m), y > g && (g = y), e[s + p] = x, e[s + p + 3] = g
            }
            return e
        }
        computePrimitiveBounds(t, e, s) {
            const n = this.geometry,
                i = this._indirectBuffer,
                o = n.attributes.position,
                a = n.index ? n.index.array : null,
                c = o.normalized;
            if (t < 0 || e + t - s.offset > s.length / 6) throw new Error("MeshBVH: compute triangle bounds range is invalid.");
            const h = o.array,
                l = o.offset || 0;
            let d = 3;
            o.isInterleavedBufferAttribute && (d = o.data.stride);
            const u = ["getX", "getY", "getZ"],
                p = s.offset;
            for (let f = t, m = t + e; f < m; f++) {
                const x = (i ? i[f] : f) * 3,
                    g = (f - p) * 6;
                let w = x + 0,
                    M = x + 1,
                    T = x + 2;
                a && (w = a[w], M = a[M], T = a[T]), c || (w = w * d + l, M = M * d + l, T = T * d + l);
                for (let N = 0; N < 3; N++) {
                    let v, A, z;
                    c ? (v = o[u[N]](w), A = o[u[N]](M), z = o[u[N]](T)) : (v = h[w + N], A = h[M + N], z = h[T + N]);
                    let C = v;
                    A < C && (C = A), z < C && (C = z);
                    let F = v;
                    A > F && (F = A), z > F && (F = z);
                    const _ = (F - C) / 2,
                        R = N * 2;
                    s[g + R + 0] = C + _, s[g + R + 1] = _ + (Math.abs(C) + _) * yr
                }
            }
            return s
        }
        raycastObject3D(t, e, s = []) {
            const {
                material: n
            } = t;
            if (n === void 0) return;
            yu.copy(t.matrixWorld).invert(), Br.copy(e.ray).applyMatrix4(yu), xu.setFromMatrixScale(t.matrixWorld), gu.copy(Br.direction).multiply(xu);
            const i = gu.length(),
                o = e.near / i,
                a = e.far / i;
            if (e.firstHitOnly === !0) {
                let c = this.raycastFirst(Br, n, o, a);
                c = mu(c, t, e), c && s.push(c)
            } else {
                const c = this.raycast(Br, n, o, a);
                for (let h = 0, l = c.length; h < l; h++) {
                    const d = mu(c[h], t, e);
                    d && s.push(d)
                }
            }
            return s
        }
        refit(t = null) {
            return (this.indirect ? by : py)(this, t)
        }
        raycast(t, e = 0, s = 0, n = 1 / 0) {
            const i = this._roots,
                o = [],
                a = this.indirect ? zy : yy;
            for (let c = 0, h = i.length; c < h; c++) a(this, c, e, t, o, s, n);
            return o
        }
        raycastFirst(t, e = 0, s = 0, n = 1 / 0) {
            const i = this._roots;
            let o = null;
            const a = this.indirect ? _y : wy;
            for (let c = 0, h = i.length; c < h; c++) {
                const l = a(this, c, e, t, s, n);
                l != null && (o == null || l.distance < o.distance) && (o = l)
            }
            return o
        }
        intersectsGeometry(t, e) {
            let s = !1;
            const n = this._roots,
                i = this.indirect ? Fy : My;
            for (let o = 0, a = n.length; o < a && (s = i(this, o, t, e), !s); o++);
            return s
        }
        shapecast(t) {
            const e = fe.getPrimitive(),
                s = super.shapecast({
                    ...t,
                    intersectsPrimitive: t.intersectsTriangle,
                    scratchPrimitive: e,
                    iterate: this.indirect ? gy : dy
                });
            return fe.releasePrimitive(e), s
        }
        bvhcast(t, e, s) {
            let {
                intersectsRanges: n,
                intersectsTriangles: i
            } = s;
            const o = fe.getPrimitive(),
                a = this.geometry.index,
                c = this.geometry.attributes.position,
                h = this.indirect ? f => {
                    const m = this.resolveTriangleIndex(f);
                    At(o, m * 3, a, c)
                } : f => {
                    At(o, f * 3, a, c)
                },
                l = fe.getPrimitive(),
                d = t.geometry.index,
                u = t.geometry.attributes.position,
                p = t.indirect ? f => {
                    const m = t.resolveTriangleIndex(f);
                    At(l, m * 3, d, u)
                } : f => {
                    At(l, f * 3, d, u)
                };
            if (i) {
                if (!(t instanceof Lr)) throw new Error('MeshBVH: "intersectsTriangles" callback can only be used with another MeshBVH.');
                const f = (m, y, x, g, w, M, T, N) => {
                    for (let v = x, A = x + g; v < A; v++) {
                        p(v), l.a.applyMatrix4(e), l.b.applyMatrix4(e), l.c.applyMatrix4(e), l.needsUpdate = !0;
                        for (let z = m, C = m + y; z < C; z++)
                            if (h(z), o.needsUpdate = !0, i(o, l, z, v, w, M, T, N)) return !0
                    }
                    return !1
                };
                if (n) {
                    const m = n;
                    n = function(y, x, g, w, M, T, N, v) {
                        return m(y, x, g, w, M, T, N, v) ? !0 : f(y, x, g, w, M, T, N, v)
                    }
                } else n = f
            }
            return super.bvhcast(t, e, {
                intersectsRanges: n
            })
        }
        intersectsBox(t, e) {
            return Ir.set(t.min, t.max, e), Ir.needsUpdate = !0, this.shapecast({
                intersectsBounds: s => Ir.intersectsBox(s),
                intersectsTriangle: s => Ir.intersectsTriangle(s)
            })
        }
        intersectsSphere(t) {
            return this.shapecast({
                intersectsBounds: e => t.intersectsBox(e),
                intersectsTriangle: e => e.intersectsSphere(t)
            })
        }
        closestPointToGeometry(t, e, s = {}, n = {}, i = 0, o = 1 / 0) {
            return (this.indirect ? By : vy)(this, t, e, s, n, i, o)
        }
        closestPointToPoint(t, e = {}, s = 0, n = 1 / 0) {
            return ay(this, t, e, s, n)
        }
    }
    const Ly = new S(0, 1, 0),
        Ga = .011,
        wu = .03;
    class Vy {
        constructor(t, e, s) {
            q(this, "stems");
            q(this, "leaves");
            q(this, "bvh");
            q(this, "ray", new co);
            q(this, "rows");
            q(this, "far", 0);
            q(this, "scale");
            q(this, "rng");
            q(this, "options");
            this.rng = e, this.options = s, this.bvh = new Lr(t, {
                indirect: !0
            }), this.rows = Dy(t);
            const n = t.getAttribute("position"),
                i = new S;
            for (let a = 0; a < n.count; a++) this.centre(n.getY(a), i), this.far = Math.max(this.far, Math.hypot(n.getX(a) - i.x, n.getZ(a) - i.z));
            this.scale = s.radius / 2.1;
            const o = this.grow();
            this.stems = this.tubes(o), this.leaves = this.leaf(o)
        }
        centre(t, e) {
            const {
                y0: s,
                dy: n,
                cx: i,
                cz: o
            } = this.rows, a = Math.min(i.length - 1, Math.max(0, (t - s) / n - .5)), c = Math.floor(a), h = Math.min(i.length - 1, c + 1), l = a - c;
            return e.set(i[c] + (i[h] - i[c]) * l, t, o[c] + (o[h] - o[c]) * l)
        }
        side(t, e) {
            const s = this.centre(t, new S),
                n = new S(Math.cos(e), 0, Math.sin(e));
            return this.ray.origin.copy(s).addScaledVector(n, this.far + .6), this.ray.direction.copy(n).negate(), this.hit()
        }
        rimTop(t) {
            for (let e = .3; e > -1; e -= .01)
                if (this.side(e, t)) return e;
            return null
        }
        under(t, e) {
            return this.ray.origin.set(t, 2, e), this.ray.direction.set(0, -1, 0), this.hit()
        }
        hit() {
            const t = this.bvh.raycastFirst(this.ray, 2);
            if (!t || !t.face) return null;
            const e = t.face.normal.clone();
            return e.dot(this.ray.direction) > 0 && e.negate(), {
                point: t.point.clone(),
                normal: e
            }
        }
        grow() {
            const {
                rng: t
            } = this, e = [], s = Math.max(0, Math.round(this.options.strands));
            if (!s) return e;
            const n = Math.max(1, Math.round(s / 3.2)),
                i = t.range(0, Math.PI * 2);
            let o = 0;
            for (let a = 0; a < n && o < s; a++) {
                const c = i + (a + t.range(.15, .85)) / n * Math.PI * 2,
                    h = n - a,
                    l = Math.max(1, Math.min(s - o, Math.round((s - o) / h + t.range(-1, 1))));
                for (let d = 0; d < l; d++, o++) {
                    const u = c + t.range(-.13, .13),
                        p = this.strand({
                            bearing: u,
                            crack: t.next() < .25 ? t.range(.06, .5) : null,
                            length: (.6 + 2.1 * Math.pow(t.next(), .7)) * this.scale,
                            letGo: t.range(.2, .62),
                            drift: t.range(-.1, .1),
                            radius: .0066 * t.range(.85, 1.15),
                            phase: t.next()
                        });
                    if (!p) continue;
                    e.push(p);
                    const f = t.next() < .25 ? 0 : t.int(1, 2);
                    for (let m = 0; m < f; m++) {
                        const y = this.clingingPoint(p, t.range(.15, .75));
                        if (!y) continue;
                        const x = this.strand({
                            bearing: y.bearing,
                            from: y.point,
                            length: t.range(.18, .6) * this.scale,
                            letGo: t.range(.3, .75),
                            drift: (t.next() < .5 ? -1 : 1) * t.range(.25, .5),
                            radius: p.radius * t.range(.55, .7),
                            phase: t.next()
                        });
                        x && e.push(x)
                    }
                }
            }
            return e
        }
        clingingPoint(t, e) {
            let s = 0;
            for (; s + 1 < t.points.length && t.hang[s + 1] === 0;) s++;
            if (s < 4) return null;
            const n = Math.max(2, Math.min(s - 1, Math.round(s * e))),
                i = t.points[n],
                o = this.centre(i.y, new S);
            return t.out[n].y > .6 ? null : {
                point: i.clone(),
                bearing: Math.atan2(i.z - o.z, i.x - o.x)
            }
        }
        strand(t) {
            const {
                rng: e
            } = this, s = {
                points: [],
                out: [],
                hang: [],
                arc: [],
                phase: t.phase,
                radius: t.radius
            };
            let n = 0,
                i = 0,
                o = -1;
            const a = new S,
                c = new S,
                h = new S,
                l = (w = !1) => {
                    !w && s.points.length && i < wu || (s.points.push(a.clone()), s.out.push(c.clone()), s.hang.push(o < 0 ? 0 : n - o), s.arc.push(n), i = 0)
                },
                d = () => {
                    const w = a.distanceTo(h);
                    n += w, i += w, h.copy(a)
                },
                u = [0, 1, 2].map(() => ({
                    f: e.range(3, 9),
                    a: e.range(.04, .12),
                    o: e.range(0, Math.PI * 2)
                })),
                p = w => u.reduce((M, T) => M + Math.sin(w * T.f + T.o) * T.a, 0);
            let f = t.bearing,
                m;
            if (t.from) {
                a.copy(t.from);
                const w = this.centre(a.y, new S);
                c.set(a.x - w.x, 0, a.z - w.z).normalize(), m = a.y
            } else if (t.crack != null) {
                const w = this.rimTop(f);
                if (w == null) return null;
                m = w - t.crack;
                const M = this.side(m, f);
                if (!M) return null;
                a.copy(M.point).addScaledVector(M.normal, -.012), c.copy(M.normal)
            } else {
                let M = this.options.rim(f) * e.range(.8, .9);
                const T = new S(Math.cos(f), 0, Math.sin(f)),
                    N = this.under(T.x * M, T.z * M);
                if (!N) return null;
                a.copy(N.point).addScaledVector(N.normal, -.012), c.copy(N.normal), h.copy(a), l(!0);
                for (let v = 0; v < 200 && n < t.length; v++) {
                    M += .012;
                    const A = this.under(T.x * M, T.z * M);
                    if (!A || A.normal.y < .45) break;
                    a.copy(A.point).addScaledVector(A.normal, Ga), c.copy(A.normal), d(), l()
                }
                m = a.y
            }
            s.points.length || (h.copy(a), l(!0));
            const y = c.clone();
            let x = 0,
                g = !1;
            for (let w = 0; w < 1500 && n < t.length; w++) {
                m -= .008, f += (t.drift + p(n) * .6) * .008;
                const M = this.side(m, f);
                if (!M) {
                    g = !0;
                    break
                }
                if (y.lerp(M.normal, .25).normalize(), x > .12 && y.y < -t.letGo) {
                    g = !0;
                    break
                }
                a.copy(M.point).addScaledVector(M.normal, Ga), c.copy(y);
                const T = n;
                d(), x += n - T, l()
            }
            if (g && n < t.length) {
                l(!0), o = n;
                const w = s.points.length > 1 ? s.points[s.points.length - 2] : a,
                    M = a.clone().sub(w).normalize();
                M.lengthSq() < .5 && M.set(0, -1, 0);
                const T = new S,
                    N = new S,
                    v = e.range(.05, .1),
                    A = e.range(0, Math.PI * 2);
                for (let z = 0; z < 800 && n < t.length; z++) {
                    const C = n - o,
                        F = 1 - Math.exp(-C / v),
                        _ = M.clone().multiplyScalar(1 - F).add(new S(0, -F, 0));
                    _.x += (Math.sin(C * 7 + A) * .09 + Math.sin(C * 2.3 + A * 2) * .07) * F, _.z += (Math.cos(C * 5 + A) * .09 + Math.cos(C * 1.9 + A * 3) * .07) * F, a.addScaledVector(_.normalize(), .008), this.centre(a.y, T), N.set(a.x - T.x, 0, a.z - T.z);
                    const R = N.length();
                    N.divideScalar(Math.max(R, 1e-6));
                    const I = this.side(a.y, Math.atan2(N.z, N.x));
                    if (c.copy(N), I) {
                        const L = Math.hypot(I.point.x - T.x, I.point.z - T.z) + Ga;
                        R < L && a.set(T.x, a.y, T.z).addScaledVector(N, L)
                    }
                    d(), l()
                }
            }
            return i > wu * .3 && l(!0), s.points.length >= 3 ? s : null
        }
        tubes(t) {
            const e = new Xh;
            for (const s of t) {
                const n = s.arc[s.arc.length - 1] || 1,
                    i = s.arc.map(o => s.radius * (1 - .55 * (o / n)));
                e.add({
                    points: s.points,
                    radii: i,
                    sides: 5,
                    perSpan: 2,
                    vScale: 3,
                    extra: (o, a, c) => {
                        c[0] = Mu(s, a * n), c[1] = s.phase, c[2] = a
                    }
                })
            }
            return e.build()
        }
        leaf(t) {
            const {
                rng: e
            } = this, s = [
                [],
                [],
                [],
                [],
                [],
                []
            ], n = new Zt, i = new ot, o = new S, a = new S, c = new S, h = new S, l = new S, d = new S, u = new S;
            for (const f of t) {
                const m = f.arc[f.arc.length - 1];
                let y = e.next() < .5 ? -1 : 1,
                    x = e.range(.01, .03);
                for (let g = 0; g < 400 && x < m - .012; g++) {
                    const w = x / m,
                        M = Mu(f, x),
                        T = M > 0,
                        N = Tu(f, x),
                        v = (x - f.arc[N]) / Math.max(1e-6, f.arc[N + 1] - f.arc[N]);
                    o.lerpVectors(f.points[N], f.points[N + 1], v), a.lerpVectors(f.out[N], f.out[N + 1], v).normalize(), c.subVectors(f.points[N + 1], f.points[N]).normalize(), h.crossVectors(a, c).normalize();
                    const A = (T ? .05 : .04) * e.range(.85, 1.2);
                    if (x += A, e.next() < .08) continue;
                    const z = e.next() < (T ? .3 : .15),
                        C = Oy(.55, 1, w),
                        F = f.radius * (1 - .55 * w);
                    for (const _ of z ? [y, -y] : [y]) {
                        l.copy(a).addScaledVector(Ly, .45).addScaledVector(h, _ * .25).add(new S(e.range(-.25, .25), e.range(-.2, .2), e.range(-.25, .25))).normalize(), d.set(0, -.75, 0).addScaledVector(h, _ * .55).addScaledVector(a, .2).add(new S(e.range(-.2, .2), e.range(-.15, .15), e.range(-.2, .2))), d.addScaledVector(l, -d.dot(l)).normalize(), u.crossVectors(d, l), i.makeBasis(u, d, l), n.setFromRotationMatrix(i);
                        const R = (.085 - .045 * C * C) * e.range(.82, 1.15) * (T ? .92 : 1) * this.scale;
                        s[0].push(o.x + (h.x * _ * .6 + a.x * .4) * F, o.y + (h.y * _ * .6 + a.y * .4) * F, o.z + (h.z * _ * .6 + a.z * .4) * F), s[1].push(n.x, n.y, n.z, n.w), s[2].push(R);
                        const I = l.clone().add(a).normalize();
                        s[3].push(I.x, I.y, I.z), s[4].push(T ? .05 : .15, e.next()), s[5].push(M, f.phase, w, 0, 0)
                    }
                    y = -y
                }
            }
            const p = s[2].length;
            return {
                count: p,
                position: new Float32Array(s[0]),
                rotation: new Float32Array(s[1]),
                scale: new Float32Array(s[2]),
                padNormal: new Float32Array(s[3]),
                shade: new Float32Array(s[4]),
                growth: new Float32Array(p),
                mass: new Float32Array(s[5])
            }
        }
    }

    function Oy(r, t, e) {
        const s = Math.min(1, Math.max(0, (e - r) / (t - r)));
        return s * s * (3 - 2 * s)
    }

    function Mu(r, t) {
        const e = Tu(r, t),
            s = Math.min(1, Math.max(0, (t - r.arc[e]) / Math.max(1e-6, r.arc[e + 1] - r.arc[e])));
        return r.hang[e] + (r.hang[e + 1] - r.hang[e]) * s
    }

    function Tu(r, t) {
        let e = 0,
            s = r.arc.length - 2;
        for (; e < s;) {
            const n = e + s + 1 >> 1;
            r.arc[n] <= t ? e = n : s = n - 1
        }
        return Math.max(0, Math.min(r.arc.length - 2, e))
    }

    function Dy(r) {
        const t = r.getAttribute("position");
        let e = 1 / 0,
            s = -1 / 0;
        for (let u = 0; u < t.count; u++) e = Math.min(e, t.getY(u)), s = Math.max(s, t.getY(u));
        const n = 160,
            i = e - .01,
            o = (s + .01 - i) / n,
            a = new Float64Array(n),
            c = new Float64Array(n),
            h = new Float64Array(n);
        for (let u = 0; u < t.count; u++) {
            const p = Math.min(n - 1, Math.floor((t.getY(u) - i) / o));
            a[p] += t.getX(u), c[p] += t.getZ(u), h[p]++
        }
        const l = new Float32Array(n),
            d = new Float32Array(n);
        for (let u = 0; u < n; u++) {
            let p = 0,
                f = 0,
                m = 0;
            for (let y = -4; y <= 4; y++) {
                const x = u + y;
                x < 0 || x >= n || !h[x] || (p += a[x], f += c[x], m += h[x])
            }
            l[u] = m ? p / m : 0, d[u] = m ? f / m : 0
        }
        return {
            y0: i,
            dy: o,
            cx: l,
            cz: d
        }
    }
    const ky = {
            seed: "kaze",
            radius: 2.1,
            depth: 1.15,
            roughness: .7,
            vines: 26,
            grass: 9e3,
            clear: .4
        },
        yi = new S(0, 1, 0);
    class Uy {
        constructor(t = {}) {
            q(this, "params");
            q(this, "geometry");
            q(this, "vines");
            q(this, "vineLeaves");
            q(this, "grass");
            q(this, "moss");
            q(this, "bottom");
            q(this, "noise");
            q(this, "rng");
            q(this, "salt");
            q(this, "outline", []);
            q(this, "bend", new S);
            q(this, "topHeight");
            this.params = {
                ...ky,
                ...t
            };
            const e = Os(this.params.seed + "/rock");
            this.rng = new je(e), this.noise = new ya(e ^ 668265261), this.salt = e & 65535;
            const s = this.rng.fork("shape");
            for (let h = 0; h < 9; h++) this.outline.push(s.range(-1, 1));
            const n = s.range(0, Math.PI * 2);
            this.bend.set(Math.cos(n), 0, Math.sin(n)).multiplyScalar(this.params.radius * s.range(.15, .4)), this.topHeight = this.params.radius * .16, this.geometry = this.buildRock();
            let i = 0;
            const o = this.geometry.getAttribute("position");
            for (let h = 0; h < o.count; h++) i = Math.min(i, o.getY(h));
            this.bottom = i, this.grass = this.scatterGrass(), this.moss = this.scatterMoss();
            const {
                vines: a,
                leaves: c
            } = this.buildVines();
            this.vines = a, this.vineLeaves = c
        }
        reach(t) {
            const e = this.outline;
            let s = 1;
            for (let n = 0; n < 3; n++) s += .09 * e[n * 3] * Math.cos((n + 1) * t + e[n * 3 + 1] * 3) * (1 / (n + 1));
            return s * this.params.radius
        }
        shapeAt(t, e) {
            const s = this.params,
                n = this.reach(Math.atan2(t.z, t.x)),
                i = Math.sqrt(Math.max(0, 1 - t.y * t.y)),
                o = this.noise;
            let a, c;
            const h = .1 * n,
                l = this.topHeight * .95 - h;
            if (t.y >= 0) {
                c = Math.pow(i, .4);
                const w = ss(.88, 1, c);
                a = this.topHeight * (1 - .05 * c * c) - h * w * w
            } else {
                const w = -t.y;
                c = (1 - .1 * Math.min(w, .3)) * Math.pow(1 - ss(.22, 1, w), .75), a = l - s.depth * n * w
            }
            if (e.set(t.x / Math.max(i, 1e-4) * c * n, a, t.z / Math.max(i, 1e-4) * c * n), t.y < 0) {
                const w = -t.y;
                e.addScaledVector(this.bend, w * w)
            }
            const d = t.y > 0 ? 1 - ss(0, .2, t.y) : 1,
                u = .75 / s.radius,
                p = o.fbm(e.x * u, e.y * u, e.z * u, 3),
                f = o.ridged(e.x * u * 2.4, e.y * u * 3.1, e.z * u * 2.4, 4),
                m = Wy(e.y * 2.6 + o.at(e.x * .6, 5.3, e.z * .6) * 1.4) - .5,
                y = s.radius * d * s.roughness * (.22 * p + (t.y < 0 ? .22 : .14) * (f - .5) + .06 * m),
                x = new S(e.x, e.y * .35, e.z).normalize();
            e.addScaledVector(x, y);
            const g = d * s.roughness;
            return g > .01 && (this.facet(e, x, 1.3, 1 * g), this.facet(e, x, .5, .8 * g)), t.y > 0 && (e.y += (1 - d) * .05 * o.fbm(e.x * 1.3, .5, e.z * 1.3, 3)), e.y -= this.topHeight, {
                crevice: .5 - f * .5 - p * .4,
                top: 1 - d
            }
        }
        facet(t, e, s, n) {
            const i = Math.floor(t.x / s),
                o = Math.floor(t.y / s),
                a = Math.floor(t.z / s);
            let c = 1 / 0,
                h = 0,
                l = 0,
                d = 0,
                u = 0;
            for (let w = -1; w <= 1; w++)
                for (let M = -1; M <= 1; M++)
                    for (let T = -1; T <= 1; T++) {
                        const N = Hy(i + T, o + M, a + w, this.salt),
                            v = (i + T + N[0]) * s,
                            A = (o + M + N[1]) * s,
                            z = (a + w + N[2]) * s,
                            C = (t.x - v) ** 2 + (t.y - A) ** 2 + (t.z - z) ** 2;
                        C < c && (c = C, h = v, l = A, d = z, u = N[3])
                    }
            const p = .8,
                f = e.x + ($a(u * 13.1) - .5) * p,
                m = e.y + ($a(u * 7.7) - .5) * p,
                y = e.z + ($a(u * 3.3) - .5) * p,
                x = Math.hypot(f, m, y),
                g = ((t.x - h) * f + (t.y - l) * m + (t.z - d) * y) / x;
            g > 0 && t.addScaledVector(new S(f, m, y), -g * n / x)
        }
        buildRock() {
            const t = new uo(1, 110);
            t.deleteAttribute("uv"), t.deleteAttribute("normal");
            const e = L0(t);
            t.dispose();
            const s = e.getAttribute("position"),
                n = new S,
                i = new S,
                o = new Float32Array(s.count * 3);
            for (let h = 0; h < s.count; h++) {
                n.fromBufferAttribute(s, h).normalize();
                const {
                    crevice: l,
                    top: d
                } = this.shapeAt(n, i);
                s.setXYZ(h, i.x, i.y, i.z), o[h * 3] = 0, o[h * 3 + 1] = l, o[h * 3 + 2] = d
            }
            e.computeVertexNormals();
            const a = e.getAttribute("normal"),
                c = this.noise;
            for (let h = 0; h < s.count; h++) {
                const l = s.getX(h),
                    d = s.getY(h),
                    u = s.getZ(h),
                    p = a.getY(h),
                    f = c.fbm(l * 1.7, d * 1.7 + 9, u * 1.7, 3),
                    m = c.fbm(l * 2.2, d * .5, u * 2.2, 2),
                    y = o[h * 3 + 2],
                    x = Math.max(ss(.15, .7, p + f * .6) * ss(-1.1, -.1, d), ss(.05, .3, m) * ss(-1.6, -.2, d) * ss(-.6, .2, p), y);
                o[h * 3] = Math.min(1, x)
            }
            return e.setAttribute("extra", new Ct(o, 3)), e.computeBoundingSphere(), e
        }
        scatterGrass() {
            const t = this.rng.fork("grass"),
                e = this.geometry,
                s = e.getAttribute("position"),
                n = e.getAttribute("normal"),
                i = e.getIndex(),
                o = [],
                a = [];
            let c = 0;
            const h = new S,
                l = new S,
                d = new S;
            for (let x = 0; x < i.count; x += 3) {
                const g = i.getX(x),
                    w = i.getX(x + 1),
                    M = i.getX(x + 2),
                    T = (n.getY(g) + n.getY(w) + n.getY(M)) / 3;
                if (h.fromBufferAttribute(s, g), T < .72 || h.y < -.3) continue;
                l.fromBufferAttribute(s, w).sub(h), d.fromBufferAttribute(s, M).sub(h);
                const N = l.cross(d).length() * .5;
                o.push(x), c += N, a.push(c)
            }
            const u = [
                    [],
                    [],
                    [],
                    [],
                    []
                ],
                p = new Zt,
                f = new Zt,
                m = new S,
                y = new S;
            for (let x = 0; x < this.params.grass && o.length; x++) {
                const g = t.next() * c;
                let w = 0,
                    M = a.length - 1;
                for (; w < M;) {
                    const R = w + M >> 1;
                    a[R] < g ? w = R + 1 : M = R
                }
                const T = o[w];
                let N = t.next(),
                    v = t.next();
                N + v > 1 && (N = 1 - N, v = 1 - v), h.fromBufferAttribute(s, i.getX(T)), l.fromBufferAttribute(s, i.getX(T + 1)), d.fromBufferAttribute(s, i.getX(T + 2)), m.copy(h).multiplyScalar(1 - N - v).addScaledVector(l, N).addScaledVector(d, v);
                const A = Math.hypot(m.x, m.z);
                if (A < this.params.clear * t.range(.8, 1.3)) continue;
                const z = this.noise.fbm(m.x * 2.1, 3.3, m.z * 2.1, 2);
                if (t.next() > Math.min(1, Math.max(.12, .6 + z * 1.3))) continue;
                const C = Math.atan2(m.z, m.x),
                    F = ss(.8, 1, A / this.reach(C)),
                    _ = .15 + .5 * F;
                y.set(t.range(-.25, .25) + Math.cos(C) * _, 1, t.range(-.25, .25) + Math.sin(C) * _).normalize(), p.setFromUnitVectors(yi, y), f.setFromAxisAngle(yi, t.range(0, Math.PI * 2)), p.multiply(f), u[0].push(m.x, m.y - .008, m.z), u[1].push(p.x, p.y, p.z, p.w), u[2].push(t.range(.06, .12) * (1 + Math.max(0, z) * .9) * (1 + F * t.range(.3, 1.1))), u[3].push(0, 1, 0), u[4].push(t.range(0, .25), t.next())
            }
            return Su(u)
        }
        scatterMoss() {
            const t = this.rng.fork("moss"),
                e = this.geometry,
                s = e.getAttribute("position"),
                n = e.getAttribute("normal"),
                i = e.getAttribute("extra"),
                o = e.getIndex(),
                a = [],
                c = [];
            let h = 0;
            const l = new S,
                d = new S,
                u = new S;
            for (let g = 0; g < o.count; g += 3) {
                const w = o.getX(g),
                    M = (i.getX(w) + i.getX(o.getX(g + 1)) + i.getX(o.getX(g + 2))) / 3;
                M < .45 || n.getY(w) < -.3 || (l.fromBufferAttribute(s, w), d.fromBufferAttribute(s, o.getX(g + 1)).sub(l), u.fromBufferAttribute(s, o.getX(g + 2)).sub(l), h += d.cross(u).length() * .5 * M, a.push(g), c.push(h))
            }
            const p = [
                    [],
                    [],
                    [],
                    [],
                    []
                ],
                f = new Zt,
                m = new Zt,
                y = new S,
                x = new S;
            for (let g = 0; g < 4200 && a.length; g++) {
                const w = t.next() * h;
                let M = 0,
                    T = c.length - 1;
                for (; M < T;) {
                    const C = M + T >> 1;
                    c[C] < w ? M = C + 1 : T = C
                }
                const N = a[M];
                let v = t.next(),
                    A = t.next();
                v + A > 1 && (v = 1 - v, A = 1 - A);
                const z = o.getX(N);
                l.fromBufferAttribute(s, z), d.fromBufferAttribute(s, o.getX(N + 1)), u.fromBufferAttribute(s, o.getX(N + 2)), y.copy(l).multiplyScalar(1 - v - A).addScaledVector(d, v).addScaledVector(u, A), !(Math.hypot(y.x, y.z) < this.params.clear) && (x.fromBufferAttribute(n, z).lerp(yi, .35).normalize(), f.setFromUnitVectors(yi, x), m.setFromAxisAngle(yi, t.range(0, Math.PI * 2)), f.multiply(m), p[0].push(y.x, y.y, y.z), p[1].push(f.x, f.y, f.z, f.w), p[2].push(t.range(.035, .07)), p[3].push(x.x, x.y, x.z), p[4].push(.3, t.next()))
            }
            return Su(p)
        }
        buildVines() {
            const t = new Vy(this.geometry, this.rng.fork("vines"), {
                strands: this.params.vines,
                rim: e => this.reach(e),
                radius: this.params.radius
            });
            return {
                vines: t.stems,
                leaves: t.leaves
            }
        }
        dispose() {
            this.geometry.dispose(), this.vines.dispose()
        }
    }

    function Su(r) {
        return {
            count: r[2].length,
            position: new Float32Array(r[0]),
            rotation: new Float32Array(r[1]),
            scale: new Float32Array(r[2]),
            padNormal: new Float32Array(r[3]),
            shade: new Float32Array(r[4]),
            growth: new Float32Array(r[2].length),
            mass: new Float32Array(r[2].length * 5)
        }
    }

    function ss(r, t, e) {
        const s = Math.min(1, Math.max(0, (e - r) / (t - r)));
        return s * s * (3 - 2 * s)
    }

    function Wy(r) {
        const t = r - Math.floor(r);
        return t * t * (3 - 2 * t)
    }
    const $a = r => r - Math.floor(r);

    function Hy(r, t, e, s) {
        let n = Math.imul(r, 2376512323) ^ Math.imul(t, 3625334849) ^ Math.imul(e, 3407524639) ^ s;
        const i = [];
        for (let o = 0; o < 4; o++) n = Math.imul(n ^ n >>> 15, 739982445), n = Math.imul(n ^ n >>> 12, 695872825), n ^= n >>> 15, i.push((n >>> 0) / 4294967296);
        return i
    }
    const qy = "bark";

    function Gy(r, t, e = [], s = []) {
        const n = r.getAttribute("position"),
            i = r.getAttribute("uv"),
            o = new ya(Os(t) ^ 739982445),
            a = n.count,
            c = new Float32Array(a * 4);
        for (let l = 0; l < a; l++) {
            const d = n.getX(l),
                u = n.getY(l),
                p = n.getZ(l),
                f = i.getX(l) * Math.PI * 2,
                m = i.getY(l),
                y = Math.cos(f),
                x = Math.sin(f),
                g = (w, M, T) => o.at(y * w + d * .3 + T, x * w + p * .3, m * M + u * .1);
            c[l * 4] = g(1.3, .11, 0) * .55 + o.fbm(d * 2.3, u * 2.3, p * 2.3, 3) * 1.2, c[l * 4 + 1] = 1 + o.at(d * 1.3 + 3.7, u * 1.3, p * 1.3) * .16 + g(2.1, .3, 11.7) * .1, c[l * 4 + 2] = g(.8, .37, 23.1), c[l * 4 + 3] = g(.8, .37, 37.9)
        }
        const h = $y(r, e, s);
        for (let l = 0; l < a; l++) c[l * 4 + 1] *= 1 - .5 * h[l];
        r.setAttribute(qy, new Ct(c, 4))
    }

    function $y(r, t, e) {
        const s = r.getAttribute("position"),
            n = s.count,
            i = new Float32Array(n);
        if (t.length < 2 || e.length !== t.length) return i;
        const o = t.map(l => {
                let d = 0,
                    u = 0,
                    p = 0;
                for (const y of l.points) d += y.x, u += y.y, p += y.z;
                const f = l.points.length;
                d /= f, u /= f, p /= f;
                let m = 0;
                return l.points.forEach((y, x) => {
                    m = Math.max(m, Math.hypot(y.x - d, y.y - u, y.z - p) + l.radii[x] * 1.8)
                }), {
                    x: d,
                    y: u,
                    z: p,
                    reach: m
                }
            }),
            a = {
                d: 0,
                r: 0
            },
            c = (l, d, u, p) => {
                a.d = 1 / 0;
                for (let f = 0; f < l.points.length - 1; f++) {
                    const m = l.points[f],
                        y = l.points[f + 1],
                        x = y.x - m.x,
                        g = y.y - m.y,
                        w = y.z - m.z,
                        M = x * x + g * g + w * w || 1e-12,
                        T = Math.min(1, Math.max(0, ((d - m.x) * x + (u - m.y) * g + (p - m.z) * w) / M)),
                        N = l.radii[f] + (l.radii[f + 1] - l.radii[f]) * T,
                        v = Math.hypot(d - m.x - x * T, u - m.y - g * T, p - m.z - w * T) - N;
                    v < a.d && (a.d = v, a.r = N)
                }
                return a
            };
        let h = 0;
        for (let l = 0; l < n; l++) {
            for (; h + 1 < e.length && l >= e[h + 1];) h++;
            const d = s.getX(l),
                u = s.getY(l),
                p = s.getZ(l),
                f = c(t[h], d, u, p).r;
            let m = 0;
            for (let y = 0; y < t.length; y++) {
                if (y === h) continue;
                const x = o[y];
                if (Math.hypot(d - x.x, u - x.y, p - x.z) > x.reach + f) continue;
                const {
                    d: g,
                    r: w
                } = c(t[y], d, u, p), M = .8 * Math.min(w, f);
                if (g >= M) continue;
                const T = Math.max(0, g) / M;
                m = Math.max(m, 1 - T * T * (3 - 2 * T))
            }
            i[l] = m
        }
        return i
    }
    const Xy = {
        spread: 10,
        base: -10,
        ceiling: .4,
        shoulder: !1,
        shoulderTop: .2,
        shoulderRadius: 2.6,
        shoulderFrom: 7,
        shoulderTo: 6,
        shoulderTurn: 0,
        climb: !0,
        wreath: 14,
        treeBillows: 16,
        treeBillowsHigh: .62,
        treeBillowSize: .45
    };

    function Yy(r, t) {
        const e = new je(Os(r + "/shoulder")).range(-.35, .35),
            s = Math.atan2(-.97, .26) + e + t.shoulderTurn * Math.PI / 180;
        return [Math.cos(s), Math.sin(s)]
    }
    const Jy = (r, t, e, s) => ({
        seed: r,
        centre: new S(0, 0, 0),
        spread: s.spread,
        base: s.base,
        ceiling: s.ceiling,
        towerCount: 0,
        highCeiling: Math.max(s.ceiling, s.shoulderTop + 3.1),
        highFrom: 4.5,
        shoulder: s.shoulder ? {
            towards: Yy(r, s),
            from: s.shoulderFrom,
            to: s.shoulderTo,
            top: s.shoulderTop,
            radius: s.shoulderRadius
        } : void 0,
        clear: [{
            centre: new S(0, -.4, 0),
            radius: 2.4
        }, {
            centre: new S(0, -2, 0),
            radius: 1.3
        }],
        towers: [{
            centre: new S(.3, -5.6, -.2),
            radius: 3.3
        }, ...s.climb ? [{
            centre: new S(t.x * 1.15, -2.3, t.z * 1.15),
            radius: 1.35
        }, {
            centre: new S(t.x * 1.05, t.y - 1.5, t.z * 1.05),
            radius: 1
        }, {
            centre: new S(t.x * .95, t.y - .65, t.z * .95),
            radius: .6
        }] : [], ...e]
    });

    function Zy(r, t, e, s) {
        const n = new je(Os(r + "/wreath")),
            i = Math.atan2(t.y, t.x),
            o = [];
        let a = 0;
        for (const l of e.pads) a = Math.max(a, l.centre.y);
        const c = Math.max(.5, a * s.treeBillowsHigh),
            h = new S;
        for (let l = 0, d = 0; l < 600 && d < s.treeBillows; l++) {
            const u = i + n.range(-1, 1) * n.range(.4, 2.6),
                p = n.range(.9, 3.2),
                f = n.range(.65, 1.3) * s.treeBillowSize;
            h.set(Math.cos(u) * p, n.range(.4, c), Math.sin(u) * p), !e.pads.some(y => {
                const x = (h.x - y.centre.x) / (y.radius + f * .6),
                    g = (h.y - y.centre.y) / (y.height + f * .6),
                    w = (h.z - y.centre.z) / (y.radius + f * .6);
                return x * x + g * g + w * w < 1
            }) && (o.push({
                centre: h.clone(),
                radius: f
            }), d++)
        }
        for (let l = 0; l < s.wreath; l++) {
            const d = i + n.range(-1, 1) * n.range(.6, 2.2),
                u = n.range(.7, 2.1);
            o.push({
                centre: new S(Math.cos(d) * u, n.range(-.15, .55), Math.sin(d) * u),
                radius: n.range(.32, .62)
            })
        }
        return o
    }

    function Nu(r) {
        let t = r[0],
            e = -1 / 0;
        for (const s of r) {
            const i = Math.hypot(s.centre.x, s.centre.z) * .6 + s.radius - s.centre.y * 1.2;
            s.radius > .2 && i > e && (e = i, t = s)
        }
        return t.centre.clone()
    }

    function Ky(r, t, e = 12, s = .8, n = Xy) {
        var C;
        const i = t.tree.pads;
        let o = 1,
            a = 0,
            c = 0;
        const h = [1 / 0, .15, 1 / 0],
            l = [-1 / 0, -1 / 0, -1 / 0];
        for (const F of i) {
            o = Math.max(o, Math.hypot(F.centre[0], F.centre[2]) + F.radius), a = Math.max(a, F.centre[1] + F.height), c = Math.max(c, F.centre[1]);
            for (let _ = 0; _ < 3; _++) h[_] = Math.min(h[_], F.centre[_] - F.radius), l[_] = Math.max(l[_], F.centre[_] + F.radius)
        }
        h[1] = .15;
        const d = Nu(tx(t)),
            u = Math.max(d.y + .15, c * n.treeBillowsHigh + .5),
            p = [0, 1, 2].map(F => (h[F] + l[F]) / 2),
            f = [1.3, 1.25, 1.3].map((F, _) => (l[_] - h[_]) / 2 * F),
            m = (F, _, R) => _ > u && ((F - p[0]) / f[0]) ** 2 + ((_ - p[1]) / f[1]) ** 2 + ((R - p[2]) / f[2]) ** 2 < 1.2,
            y = [];
        for (const F of i) {
            const [_, R, I] = F.centre, L = F.radius * .75;
            y.push([_, R, I], [_, R + F.height * .6, I], [_, R - F.height * .6, I]);
            for (let U = 0; U < 8; U++) {
                const et = U / 8 * Math.PI * 2;
                y.push([_ + Math.cos(et) * L, R, I + Math.sin(et) * L])
            }
        }
        const x = ((C = t.tree.limbs[0]) == null ? void 0 : C.points) ?? [];
        for (let F = 0; F + 2 < x.length; F += 3) x[F + 1] > .2 && y.push([x[F], x[F + 1], x[F + 2]]);
        const g = t.cloud.heaps.map(F => ({
                x: F.centre[0],
                y: F.centre[1],
                z: F.centre[2],
                r: F.radius + .35
            })),
            w = 72,
            M = new Float64Array(w),
            T = new Float64Array(w);
        for (let F = 0; F < w; F++) {
            const _ = F / w * Math.PI * 2,
                R = Math.sin(_),
                I = Math.cos(_),
                L = -R * e,
                U = -I * e;
            let et = !1;
            for (const $ of g) {
                const gt = $.x * R + $.z * I,
                    Rt = $.x * I - $.z * R,
                    yt = $.x - L,
                    Jt = $.y - s,
                    ge = $.z - U;
                yt * yt + Jt * Jt + ge * ge < ($.r + 1) ** 2 && (et = !0), gt > .25 && Math.abs(Rt) < o + $.r && $.y + $.r > -.3 && $.y < a + .5 && !m($.x, $.y, $.z) && (M[F] += $.r * $.r, T[F] += $.r * $.r * Rt)
            }
            if (et) {
                M[F] -= 1e3;
                continue
            }
            const B = Math.min(s, .2),
                X = Math.max(s, a),
                J = g.filter($ => {
                    const gt = $.x * R + $.z * I,
                        Rt = $.x * I - $.z * R;
                    return gt < o && gt > -e && Math.abs(Rt) < o + $.r && $.y + $.r > B && $.y - $.r < X
                });
            let st = 0;
            for (const [$, gt, Rt] of y) {
                const yt = $ - L,
                    Jt = gt - s,
                    ge = Rt - U,
                    ns = yt * yt + Jt * Jt + ge * ge;
                for (const Dt of J) {
                    const re = ((Dt.x - L) * yt + (Dt.y - s) * Jt + (Dt.z - U) * ge) / ns;
                    if (re <= 0 || re >= .97) continue;
                    const ws = L + yt * re,
                        De = s + Jt * re,
                        Au = U + ge * re;
                    if (!((Dt.x - ws) ** 2 + (Dt.y - De) ** 2 + (Dt.z - Au) ** 2 > Dt.r * Dt.r || m(ws, De, Au))) {
                        st++;
                        break
                    }
                }
            }
            M[F] -= 40 * (st / Math.max(1, y.length))
        }
        const N = Array.from(M, (F, _) => (M[(_ + w - 1) % w] + 2 * F + M[(_ + 1) % w]) / 4),
            v = Math.max(...N),
            A = N.flatMap((F, _) => F >= v - Math.abs(v) / 12 ? [_] : []),
            z = A[Math.floor(new je(Os(r + "/aim")).next() * A.length)];
        return {
            look: z / w * Math.PI * 2,
            cloudSide: Math.sign(T[z]) || 1
        }
    }

    function Xa(r) {
        const t = {};
        for (const [s, n] of Object.entries(r.attributes)) t[s] = {
            array: n.array,
            size: n.itemSize
        };
        const e = r.getIndex();
        return {
            attributes: t,
            index: e ? e.array : null
        }
    }

    function Qy(r) {
        const {
            seed: t,
            shape: e
        } = r, s = new B0({
            ...r.tree,
            seed: t
        });
        Gy(s.wood, t, s.limbs, s.woodStarts);
        const n = Nu(s.pads),
            i = Zy(t, new j(n.x, n.z).normalize(), s, e),
            o = xa.bake(Jy(t, n, i, e)),
            a = new Uy({
                ...r.rock,
                seed: t,
                clear: s.params.trunkThickness * 1.6
            }),
            c = {
                seed: t,
                tree: {
                    wood: Xa(s.wood),
                    needles: s.needles,
                    leaves: s.leaves,
                    pads: s.pads.map(h => ({
                        centre: [h.centre.x, h.centre.y, h.centre.z],
                        radius: h.radius,
                        height: h.height
                    })),
                    reach: s.reach,
                    trunkThickness: s.params.trunkThickness,
                    limbs: s.limbs.map(h => ({
                        points: h.points.flatMap(l => [l.x, l.y, l.z]),
                        radii: [...h.radii]
                    }))
                },
                rock: {
                    geometry: Xa(a.geometry),
                    vines: Xa(a.vines),
                    vineLeaves: a.vineLeaves,
                    grass: a.grass,
                    moss: a.moss,
                    bottom: a.bottom,
                    radius: a.params.radius
                },
                cloud: o
            };
        return r.view && (c.aim = Ky(t, c, r.view.distance, r.view.eye, e)), c
    }

    function jy(r) {
        const t = new Set,
            e = n => {
                for (const i of Object.values(n.attributes)) t.add(i.array.buffer);
                n.index && t.add(n.index.buffer)
            },
            s = n => {
                for (const i of [n.position, n.rotation, n.scale, n.padNormal, n.shade, n.growth, n.mass]) t.add(i.buffer)
            };
        return e(r.tree.wood), e(r.rock.geometry), e(r.rock.vines), s(r.tree.needles), s(r.tree.leaves), s(r.rock.vineLeaves), s(r.rock.grass), s(r.rock.moss), t.add(r.cloud.data.buffer), [...t]
    }

    function tx(r) {
        return r.tree.pads.map(t => ({
            centre: new S(...t.centre),
            radius: t.radius,
            height: t.height,
            turned: !1,
            growth: 0
        }))
    }
    self.onmessage = r => {
        const t = Qy(r.data);
        self.postMessage({
            id: r.data.id,
            grown: t
        }, jy(t))
    }
})();