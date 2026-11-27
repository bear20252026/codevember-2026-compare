(function() {
    "use strict";
    /**
     * @license
     * Copyright 2010-2026 Three.js Authors
     * SPDX-License-Identifier: MIT
     */
    const Ue = "187",
        Gs = "";

    function Qs(f) {
        for (let t = f.length - 1; t >= 0; --t)
            if (f[t] >= 65535) return !0;
        return !1
    }

    function ms(f) {
        return document.createElementNS("http://www.w3.org/1999/xhtml", f)
    }
    const ys = {};

    function ps(f) {
        const t = f[0];
        if (typeof t == "string" && t.startsWith("TSL:")) {
            const e = f[1];
            e && e.isStackTrace ? f[0] += " " + e.getLocation() : f[1] = 'Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'
        }
        return f
    }

    function yt(...f) {
        f = ps(f);
        const t = "THREE." + f.shift();
        {
            const e = f[0];
            e && e.isStackTrace ? console.warn(e.getError(t)) : console.warn(t, ...f)
        }
    }

    function Lt(...f) {
        f = ps(f);
        const t = "THREE." + f.shift();
        {
            const e = f[0];
            e && e.isStackTrace ? console.error(e.getError(t)) : console.error(t, ...f)
        }
    }

    function yi(...f) {
        const t = f.join(" ");
        t in ys || (ys[t] = !0, yt(...f))
    }
    class Ie {
        addEventListener(t, e) {
            this._listeners === void 0 && (this._listeners = {});
            const i = this._listeners;
            i[t] === void 0 && (i[t] = []), i[t].indexOf(e) === -1 && i[t].push(e)
        }
        hasEventListener(t, e) {
            const i = this._listeners;
            return i === void 0 ? !1 : i[t] !== void 0 && i[t].indexOf(e) !== -1
        }
        removeEventListener(t, e) {
            const i = this._listeners;
            if (i === void 0) return;
            const s = i[t];
            if (s !== void 0) {
                const n = s.indexOf(e);
                n !== -1 && s.splice(n, 1)
            }
        }
        dispatchEvent(t) {
            const e = this._listeners;
            if (e === void 0) return;
            const i = e[t.type];
            if (i !== void 0) {
                t.target = this;
                const s = i.slice(0);
                for (let n = 0, r = s.length; n < r; n++) s[n].call(this, t);
                t.target = null
            }
        }
    }
    const J = ["00", "01", "02", "03", "04", "05", "06", "07", "08", "09", "0a", "0b", "0c", "0d", "0e", "0f", "10", "11", "12", "13", "14", "15", "16", "17", "18", "19", "1a", "1b", "1c", "1d", "1e", "1f", "20", "21", "22", "23", "24", "25", "26", "27", "28", "29", "2a", "2b", "2c", "2d", "2e", "2f", "30", "31", "32", "33", "34", "35", "36", "37", "38", "39", "3a", "3b", "3c", "3d", "3e", "3f", "40", "41", "42", "43", "44", "45", "46", "47", "48", "49", "4a", "4b", "4c", "4d", "4e", "4f", "50", "51", "52", "53", "54", "55", "56", "57", "58", "59", "5a", "5b", "5c", "5d", "5e", "5f", "60", "61", "62", "63", "64", "65", "66", "67", "68", "69", "6a", "6b", "6c", "6d", "6e", "6f", "70", "71", "72", "73", "74", "75", "76", "77", "78", "79", "7a", "7b", "7c", "7d", "7e", "7f", "80", "81", "82", "83", "84", "85", "86", "87", "88", "89", "8a", "8b", "8c", "8d", "8e", "8f", "90", "91", "92", "93", "94", "95", "96", "97", "98", "99", "9a", "9b", "9c", "9d", "9e", "9f", "a0", "a1", "a2", "a3", "a4", "a5", "a6", "a7", "a8", "a9", "aa", "ab", "ac", "ad", "ae", "af", "b0", "b1", "b2", "b3", "b4", "b5", "b6", "b7", "b8", "b9", "ba", "bb", "bc", "bd", "be", "bf", "c0", "c1", "c2", "c3", "c4", "c5", "c6", "c7", "c8", "c9", "ca", "cb", "cc", "cd", "ce", "cf", "d0", "d1", "d2", "d3", "d4", "d5", "d6", "d7", "d8", "d9", "da", "db", "dc", "dd", "de", "df", "e0", "e1", "e2", "e3", "e4", "e5", "e6", "e7", "e8", "e9", "ea", "eb", "ec", "ed", "ee", "ef", "f0", "f1", "f2", "f3", "f4", "f5", "f6", "f7", "f8", "f9", "fa", "fb", "fc", "fd", "fe", "ff"];

    function Ve() {
        const f = Math.random() * 4294967295 | 0,
            t = Math.random() * 4294967295 | 0,
            e = Math.random() * 4294967295 | 0,
            i = Math.random() * 4294967295 | 0;
        return (J[f & 255] + J[f >> 8 & 255] + J[f >> 16 & 255] + J[f >> 24 & 255] + "-" + J[t & 255] + J[t >> 8 & 255] + "-" + J[t >> 16 & 15 | 64] + J[t >> 24 & 255] + "-" + J[e & 63 | 128] + J[e >> 8 & 255] + "-" + J[e >> 16 & 255] + J[e >> 24 & 255] + J[i & 255] + J[i >> 8 & 255] + J[i >> 16 & 255] + J[i >> 24 & 255]).toLowerCase()
    }

    function U(f, t, e) {
        return Math.max(t, Math.min(e, f))
    }

    function pi(f) {
        switch (f.constructor) {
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

    function js(f, t) {
        if (t.constructor === Float32Array) return f;
        const e = pi(t);
        if (e === void 0) throw new Error("THREE.MathUtils: Invalid component type.");
        return Math.max(f / e, -1)
    }

    function Ks(f, t) {
        if (t.constructor === Float32Array) return f;
        const e = pi(t);
        if (e === void 0) throw new Error("THREE.MathUtils: Invalid component type.");
        return Math.round(f * e)
    }
    const hs = class hs {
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
                i = this.y,
                s = t.elements;
            return this.x = s[0] * e + s[3] * i + s[6], this.y = s[1] * e + s[4] * i + s[7], this
        }
        min(t) {
            return this.x = Math.min(this.x, t.x), this.y = Math.min(this.y, t.y), this
        }
        max(t) {
            return this.x = Math.max(this.x, t.x), this.y = Math.max(this.y, t.y), this
        }
        clamp(t, e) {
            return this.x = U(this.x, t.x, e.x), this.y = U(this.y, t.y, e.y), this
        }
        clampScalar(t, e) {
            return this.x = U(this.x, t, e), this.y = U(this.y, t, e), this
        }
        clampLength(t, e) {
            const i = this.length();
            return this.divideScalar(i || 1).multiplyScalar(U(i, t, e))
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
            const i = this.dot(t) / e;
            return Math.acos(U(i, -1, 1))
        }
        distanceTo(t) {
            return Math.sqrt(this.distanceToSquared(t))
        }
        distanceToSquared(t) {
            const e = this.x - t.x,
                i = this.y - t.y;
            return e * e + i * i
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
        lerpVectors(t, e, i) {
            return this.x = t.x + (e.x - t.x) * i, this.y = t.y + (e.y - t.y) * i, this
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
            const i = Math.cos(e),
                s = Math.sin(e),
                n = this.x - t.x,
                r = this.y - t.y;
            return this.x = n * i - r * s + t.x, this.y = n * s + r * i + t.y, this
        }
        random() {
            return this.x = Math.random(), this.y = Math.random(), this
        }*[Symbol.iterator]() {
            yield this.x, yield this.y
        }
    };
    hs.prototype.isVector2 = !0;
    let Z = hs;
    class ge {
        constructor(t = 0, e = 0, i = 0, s = 1) {
            this.isQuaternion = !0, this._x = t, this._y = e, this._z = i, this._w = s
        }
        static slerpFlat(t, e, i, s, n, r, a) {
            let o = i[s + 0],
                c = i[s + 1],
                h = i[s + 2],
                u = i[s + 3],
                l = n[r + 0],
                d = n[r + 1],
                m = n[r + 2],
                y = n[r + 3];
            if (u !== y || o !== l || c !== d || h !== m) {
                let z = o * l + c * d + h * m + u * y;
                z < 0 && (l = -l, d = -d, m = -m, y = -y, z = -z);
                let w = 1 - a;
                if (z < .9995) {
                    const p = Math.acos(z),
                        g = Math.sin(p);
                    w = Math.sin(w * p) / g, a = Math.sin(a * p) / g, o = o * w + l * a, c = c * w + d * a, h = h * w + m * a, u = u * w + y * a
                } else {
                    o = o * w + l * a, c = c * w + d * a, h = h * w + m * a, u = u * w + y * a;
                    const p = 1 / Math.sqrt(o * o + c * c + h * h + u * u);
                    o *= p, c *= p, h *= p, u *= p
                }
            }
            t[e] = o, t[e + 1] = c, t[e + 2] = h, t[e + 3] = u
        }
        static multiplyQuaternionsFlat(t, e, i, s, n, r) {
            const a = i[s],
                o = i[s + 1],
                c = i[s + 2],
                h = i[s + 3],
                u = n[r],
                l = n[r + 1],
                d = n[r + 2],
                m = n[r + 3];
            return t[e] = a * m + h * u + o * d - c * l, t[e + 1] = o * m + h * l + c * u - a * d, t[e + 2] = c * m + h * d + a * l - o * u, t[e + 3] = h * m - a * u - o * l - c * d, t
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
        set(t, e, i, s) {
            return this._x = t, this._y = e, this._z = i, this._w = s, this._onChangeCallback(), this
        }
        clone() {
            return new this.constructor(this._x, this._y, this._z, this._w)
        }
        copy(t) {
            return this._x = t.x, this._y = t.y, this._z = t.z, this._w = t.w, this._onChangeCallback(), this
        }
        setFromEuler(t, e = !0) {
            const i = t._x,
                s = t._y,
                n = t._z,
                r = t._order,
                a = Math.cos,
                o = Math.sin,
                c = a(i / 2),
                h = a(s / 2),
                u = a(n / 2),
                l = o(i / 2),
                d = o(s / 2),
                m = o(n / 2);
            switch (r) {
                case "XYZ":
                    this._x = l * h * u + c * d * m, this._y = c * d * u - l * h * m, this._z = c * h * m + l * d * u, this._w = c * h * u - l * d * m;
                    break;
                case "YXZ":
                    this._x = l * h * u + c * d * m, this._y = c * d * u - l * h * m, this._z = c * h * m - l * d * u, this._w = c * h * u + l * d * m;
                    break;
                case "ZXY":
                    this._x = l * h * u - c * d * m, this._y = c * d * u + l * h * m, this._z = c * h * m + l * d * u, this._w = c * h * u - l * d * m;
                    break;
                case "ZYX":
                    this._x = l * h * u - c * d * m, this._y = c * d * u + l * h * m, this._z = c * h * m - l * d * u, this._w = c * h * u + l * d * m;
                    break;
                case "YZX":
                    this._x = l * h * u + c * d * m, this._y = c * d * u + l * h * m, this._z = c * h * m - l * d * u, this._w = c * h * u - l * d * m;
                    break;
                case "XZY":
                    this._x = l * h * u - c * d * m, this._y = c * d * u - l * h * m, this._z = c * h * m + l * d * u, this._w = c * h * u + l * d * m;
                    break;
                default:
                    yt("Quaternion: .setFromEuler() encountered an unknown order: " + r)
            }
            return e === !0 && this._onChangeCallback(), this
        }
        setFromAxisAngle(t, e) {
            const i = e / 2,
                s = Math.sin(i);
            return this._x = t.x * s, this._y = t.y * s, this._z = t.z * s, this._w = Math.cos(i), this._onChangeCallback(), this
        }
        setFromRotationMatrix(t) {
            const e = t.elements,
                i = e[0],
                s = e[4],
                n = e[8],
                r = e[1],
                a = e[5],
                o = e[9],
                c = e[2],
                h = e[6],
                u = e[10],
                l = i + a + u;
            if (l > 0) {
                const d = .5 / Math.sqrt(l + 1);
                this._w = .25 / d, this._x = (h - o) * d, this._y = (n - c) * d, this._z = (r - s) * d
            } else if (i > a && i > u) {
                const d = 2 * Math.sqrt(1 + i - a - u);
                this._w = (h - o) / d, this._x = .25 * d, this._y = (s + r) / d, this._z = (n + c) / d
            } else if (a > u) {
                const d = 2 * Math.sqrt(1 + a - i - u);
                this._w = (n - c) / d, this._x = (s + r) / d, this._y = .25 * d, this._z = (o + h) / d
            } else {
                const d = 2 * Math.sqrt(1 + u - i - a);
                this._w = (r - s) / d, this._x = (n + c) / d, this._y = (o + h) / d, this._z = .25 * d
            }
            return this._onChangeCallback(), this
        }
        setFromUnitVectors(t, e) {
            let i = t.dot(e) + 1;
            return i < 1e-8 ? (i = 0, Math.abs(t.x) > Math.abs(t.z) ? (this._x = -t.y, this._y = t.x, this._z = 0, this._w = i) : (this._x = 0, this._y = -t.z, this._z = t.y, this._w = i)) : (this._x = t.y * e.z - t.z * e.y, this._y = t.z * e.x - t.x * e.z, this._z = t.x * e.y - t.y * e.x, this._w = i), this.normalize()
        }
        angleTo(t) {
            return 2 * Math.acos(Math.abs(U(this.dot(t), -1, 1)))
        }
        rotateTowards(t, e) {
            const i = this.angleTo(t);
            if (i === 0) return this;
            const s = Math.min(1, e / i);
            return this.slerp(t, s), this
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
            const i = t._x,
                s = t._y,
                n = t._z,
                r = t._w,
                a = e._x,
                o = e._y,
                c = e._z,
                h = e._w;
            return this._x = i * h + r * a + s * c - n * o, this._y = s * h + r * o + n * a - i * c, this._z = n * h + r * c + i * o - s * a, this._w = r * h - i * a - s * o - n * c, this._onChangeCallback(), this
        }
        slerp(t, e) {
            let i = t._x,
                s = t._y,
                n = t._z,
                r = t._w,
                a = this.dot(t);
            a < 0 && (i = -i, s = -s, n = -n, r = -r, a = -a);
            let o = 1 - e;
            if (a < .9995) {
                const c = Math.acos(a),
                    h = Math.sin(c);
                o = Math.sin(o * c) / h, e = Math.sin(e * c) / h, this._x = this._x * o + i * e, this._y = this._y * o + s * e, this._z = this._z * o + n * e, this._w = this._w * o + r * e, this._onChangeCallback()
            } else this._x = this._x * o + i * e, this._y = this._y * o + s * e, this._z = this._z * o + n * e, this._w = this._w * o + r * e, this.normalize();
            return this
        }
        slerpQuaternions(t, e, i) {
            return this.copy(t).slerp(e, i)
        }
        random() {
            const t = 2 * Math.PI * Math.random(),
                e = 2 * Math.PI * Math.random(),
                i = Math.random(),
                s = Math.sqrt(1 - i),
                n = Math.sqrt(i);
            return this.set(s * Math.sin(t), s * Math.cos(t), n * Math.sin(e), n * Math.cos(e))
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
    const ls = class ls {
        constructor(t = 0, e = 0, i = 0) {
            this.x = t, this.y = e, this.z = i
        }
        set(t, e, i) {
            return i === void 0 && (i = this.z), this.x = t, this.y = e, this.z = i, this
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
            return this.applyQuaternion(xs.setFromEuler(t))
        }
        applyAxisAngle(t, e) {
            return this.applyQuaternion(xs.setFromAxisAngle(t, e))
        }
        applyMatrix3(t) {
            const e = this.x,
                i = this.y,
                s = this.z,
                n = t.elements;
            return this.x = n[0] * e + n[3] * i + n[6] * s, this.y = n[1] * e + n[4] * i + n[7] * s, this.z = n[2] * e + n[5] * i + n[8] * s, this
        }
        applyNormalMatrix(t) {
            return this.applyMatrix3(t).normalize()
        }
        applyMatrix4(t) {
            const e = this.x,
                i = this.y,
                s = this.z,
                n = t.elements,
                r = 1 / (n[3] * e + n[7] * i + n[11] * s + n[15]);
            return this.x = (n[0] * e + n[4] * i + n[8] * s + n[12]) * r, this.y = (n[1] * e + n[5] * i + n[9] * s + n[13]) * r, this.z = (n[2] * e + n[6] * i + n[10] * s + n[14]) * r, this
        }
        applyQuaternion(t) {
            const e = this.x,
                i = this.y,
                s = this.z,
                n = t.x,
                r = t.y,
                a = t.z,
                o = t.w,
                c = 2 * (r * s - a * i),
                h = 2 * (a * e - n * s),
                u = 2 * (n * i - r * e);
            return this.x = e + o * c + r * u - a * h, this.y = i + o * h + a * c - n * u, this.z = s + o * u + n * h - r * c, this
        }
        project(t) {
            return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)
        }
        unproject(t) {
            return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)
        }
        transformDirection(t) {
            const e = this.x,
                i = this.y,
                s = this.z,
                n = t.elements;
            return this.x = n[0] * e + n[4] * i + n[8] * s, this.y = n[1] * e + n[5] * i + n[9] * s, this.z = n[2] * e + n[6] * i + n[10] * s, this.normalize()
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
            return this.x = U(this.x, t.x, e.x), this.y = U(this.y, t.y, e.y), this.z = U(this.z, t.z, e.z), this
        }
        clampScalar(t, e) {
            return this.x = U(this.x, t, e), this.y = U(this.y, t, e), this.z = U(this.z, t, e), this
        }
        clampLength(t, e) {
            const i = this.length();
            return this.divideScalar(i || 1).multiplyScalar(U(i, t, e))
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
        lerpVectors(t, e, i) {
            return this.x = t.x + (e.x - t.x) * i, this.y = t.y + (e.y - t.y) * i, this.z = t.z + (e.z - t.z) * i, this
        }
        cross(t) {
            return this.crossVectors(this, t)
        }
        crossVectors(t, e) {
            const i = t.x,
                s = t.y,
                n = t.z,
                r = e.x,
                a = e.y,
                o = e.z;
            return this.x = s * o - n * a, this.y = n * r - i * o, this.z = i * a - s * r, this
        }
        projectOnVector(t) {
            const e = t.lengthSq();
            if (e === 0) return this.set(0, 0, 0);
            const i = t.dot(this) / e;
            return this.copy(t).multiplyScalar(i)
        }
        projectOnPlane(t) {
            return xi.copy(this).projectOnVector(t), this.sub(xi)
        }
        reflect(t) {
            return this.sub(xi.copy(t).multiplyScalar(2 * this.dot(t)))
        }
        angleTo(t) {
            const e = Math.sqrt(this.lengthSq() * t.lengthSq());
            if (e === 0) return Math.PI / 2;
            const i = this.dot(t) / e;
            return Math.acos(U(i, -1, 1))
        }
        distanceTo(t) {
            return Math.sqrt(this.distanceToSquared(t))
        }
        distanceToSquared(t) {
            const e = this.x - t.x,
                i = this.y - t.y,
                s = this.z - t.z;
            return e * e + i * i + s * s
        }
        manhattanDistanceTo(t) {
            return Math.abs(this.x - t.x) + Math.abs(this.y - t.y) + Math.abs(this.z - t.z)
        }
        setFromSpherical(t) {
            return this.setFromSphericalCoords(t.radius, t.phi, t.theta)
        }
        setFromSphericalCoords(t, e, i) {
            const s = Math.sin(e) * t;
            return this.x = s * Math.sin(i), this.y = Math.cos(e) * t, this.z = s * Math.cos(i), this
        }
        setFromCylindrical(t) {
            return this.setFromCylindricalCoords(t.radius, t.theta, t.y)
        }
        setFromCylindricalCoords(t, e, i) {
            return this.x = t * Math.sin(e), this.y = i, this.z = t * Math.cos(e), this
        }
        setFromMatrixPosition(t) {
            const e = t.elements;
            return this.x = e[12], this.y = e[13], this.z = e[14], this
        }
        setFromMatrixScale(t) {
            const e = this.setFromMatrixColumn(t, 0).length(),
                i = this.setFromMatrixColumn(t, 1).length(),
                s = this.setFromMatrixColumn(t, 2).length();
            return this.x = e, this.y = i, this.z = s, this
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
                i = Math.sqrt(1 - e * e);
            return this.x = i * Math.cos(t), this.y = e, this.z = i * Math.sin(t), this
        }*[Symbol.iterator]() {
            yield this.x, yield this.y, yield this.z
        }
    };
    ls.prototype.isVector3 = !0;
    let A = ls;
    const xi = new A,
        xs = new ge,
        us = class us {
            constructor(t, e, i, s, n, r, a, o, c) {
                this.elements = [1, 0, 0, 0, 1, 0, 0, 0, 1], t !== void 0 && this.set(t, e, i, s, n, r, a, o, c)
            }
            set(t, e, i, s, n, r, a, o, c) {
                const h = this.elements;
                return h[0] = t, h[1] = s, h[2] = a, h[3] = e, h[4] = n, h[5] = o, h[6] = i, h[7] = r, h[8] = c, this
            }
            identity() {
                return this.set(1, 0, 0, 0, 1, 0, 0, 0, 1), this
            }
            copy(t) {
                const e = this.elements,
                    i = t.elements;
                return e[0] = i[0], e[1] = i[1], e[2] = i[2], e[3] = i[3], e[4] = i[4], e[5] = i[5], e[6] = i[6], e[7] = i[7], e[8] = i[8], this
            }
            extractBasis(t, e, i) {
                return t.setFromMatrix3Column(this, 0), e.setFromMatrix3Column(this, 1), i.setFromMatrix3Column(this, 2), this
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
                const i = t.elements,
                    s = e.elements,
                    n = this.elements,
                    r = i[0],
                    a = i[3],
                    o = i[6],
                    c = i[1],
                    h = i[4],
                    u = i[7],
                    l = i[2],
                    d = i[5],
                    m = i[8],
                    y = s[0],
                    z = s[3],
                    w = s[6],
                    p = s[1],
                    g = s[4],
                    x = s[7],
                    _ = s[2],
                    B = s[5],
                    b = s[8];
                return n[0] = r * y + a * p + o * _, n[3] = r * z + a * g + o * B, n[6] = r * w + a * x + o * b, n[1] = c * y + h * p + u * _, n[4] = c * z + h * g + u * B, n[7] = c * w + h * x + u * b, n[2] = l * y + d * p + m * _, n[5] = l * z + d * g + m * B, n[8] = l * w + d * x + m * b, this
            }
            multiplyScalar(t) {
                const e = this.elements;
                return e[0] *= t, e[3] *= t, e[6] *= t, e[1] *= t, e[4] *= t, e[7] *= t, e[2] *= t, e[5] *= t, e[8] *= t, this
            }
            determinant() {
                const t = this.elements,
                    e = t[0],
                    i = t[1],
                    s = t[2],
                    n = t[3],
                    r = t[4],
                    a = t[5],
                    o = t[6],
                    c = t[7],
                    h = t[8];
                return e * r * h - e * a * c - i * n * h + i * a * o + s * n * c - s * r * o
            }
            invert() {
                const t = this.elements,
                    e = t[0],
                    i = t[1],
                    s = t[2],
                    n = t[3],
                    r = t[4],
                    a = t[5],
                    o = t[6],
                    c = t[7],
                    h = t[8],
                    u = h * r - a * c,
                    l = a * o - h * n,
                    d = c * n - r * o,
                    m = e * u + i * l + s * d;
                if (m === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0);
                const y = 1 / m;
                return t[0] = u * y, t[1] = (s * c - h * i) * y, t[2] = (a * i - s * r) * y, t[3] = l * y, t[4] = (h * e - s * o) * y, t[5] = (s * n - a * e) * y, t[6] = d * y, t[7] = (i * o - c * e) * y, t[8] = (r * e - i * n) * y, this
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
            setUvTransform(t, e, i, s, n, r, a) {
                const o = Math.cos(n),
                    c = Math.sin(n);
                return this.set(i * o, i * c, -i * (o * r + c * a) + r + t, -s * c, s * o, -s * (-c * r + o * a) + a + e, 0, 0, 1), this
            }
            scale(t, e) {
                return yi("Matrix3: .scale() is deprecated. Use .makeScale() instead."), this.premultiply(gi.makeScale(t, e)), this
            }
            rotate(t) {
                return yi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."), this.premultiply(gi.makeRotation(-t)), this
            }
            translate(t, e) {
                return yi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."), this.premultiply(gi.makeTranslation(t, e)), this
            }
            makeTranslation(t, e) {
                return t.isVector2 ? this.set(1, 0, t.x, 0, 1, t.y, 0, 0, 1) : this.set(1, 0, t, 0, 1, e, 0, 0, 1), this
            }
            makeRotation(t) {
                const e = Math.cos(t),
                    i = Math.sin(t);
                return this.set(e, -i, 0, i, e, 0, 0, 0, 1), this
            }
            makeScale(t, e) {
                return this.set(t, 0, 0, 0, e, 0, 0, 0, 1), this
            }
            equals(t) {
                const e = this.elements,
                    i = t.elements;
                for (let s = 0; s < 9; s++)
                    if (e[s] !== i[s]) return !1;
                return !0
            }
            fromArray(t, e = 0) {
                for (let i = 0; i < 9; i++) this.elements[i] = t[i + e];
                return this
            }
            toArray(t = [], e = 0) {
                const i = this.elements;
                return t[e] = i[0], t[e + 1] = i[1], t[e + 2] = i[2], t[e + 3] = i[3], t[e + 4] = i[4], t[e + 5] = i[5], t[e + 6] = i[6], t[e + 7] = i[7], t[e + 8] = i[8], t
            }
            clone() {
                return new this.constructor().fromArray(this.elements)
            }
        };
    us.prototype.isMatrix3 = !0;
    let zt = us;
    const gi = new zt;

    function wi(f) {
        return f < .04045 ? f * .0773993808 : Math.pow(f * .9478672986 + .0521327014, 2.4)
    }
    let $t;
    class tn {
        static getDataURL(t, e = "image/png") {
            if (/^data:/i.test(t.src) || typeof HTMLCanvasElement > "u") return t.src;
            let i;
            if (t instanceof HTMLCanvasElement) i = t;
            else {
                $t === void 0 && ($t = ms("canvas")), $t.width = t.width, $t.height = t.height;
                const s = $t.getContext("2d");
                t instanceof ImageData ? s.putImageData(t, 0, 0) : s.drawImage(t, 0, 0, t.width, t.height), i = $t
            }
            return i.toDataURL(e)
        }
        static sRGBToLinear(t) {
            if (typeof HTMLImageElement < "u" && t instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && t instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && t instanceof ImageBitmap) {
                const e = ms("canvas");
                e.width = t.width, e.height = t.height;
                const i = e.getContext("2d");
                i.drawImage(t, 0, 0, t.width, t.height);
                const s = i.getImageData(0, 0, t.width, t.height),
                    n = s.data;
                for (let r = 0; r < n.length; r++) n[r] = wi(n[r] / 255) * 255;
                return i.putImageData(s, 0, 0), e
            } else if (t.data) {
                const e = t.data.slice(0);
                for (let i = 0; i < e.length; i++) e instanceof Uint8Array || e instanceof Uint8ClampedArray ? e[i] = Math.floor(wi(e[i] / 255) * 255) : e[i] = wi(e[i]);
                return {
                    data: e,
                    width: t.width,
                    height: t.height
                }
            } else return yt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."), t
        }
    }
    let en = 0;
    class sn {
        constructor(t = null) {
            this.isTextureSource = !0, Object.defineProperty(this, "id", {
                value: en++
            }), this.uuid = Ve(), this.data = t, this.dataReady = !0, this.version = 0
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
            const i = {
                    uuid: this.uuid,
                    url: ""
                },
                s = this.data;
            if (s !== null) {
                let n;
                if (Array.isArray(s)) {
                    n = [];
                    for (let r = 0, a = s.length; r < a; r++) s[r].isDataTexture ? n.push(zi(s[r].image)) : n.push(zi(s[r]))
                } else n = zi(s);
                i.url = n
            }
            return e || (t.images[this.uuid] = i), i
        }
    }

    function zi(f) {
        return typeof HTMLImageElement < "u" && f instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && f instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && f instanceof ImageBitmap ? tn.getDataURL(f) : f.data ? {
            data: Array.from(f.data),
            width: f.width,
            height: f.height,
            type: f.data.constructor.name
        } : (yt("Texture: Unable to serialize Texture."), {})
    }
    let nn = 0;
    const _i = new A;
    class Nt extends Ie {
        constructor(t = Nt.DEFAULT_IMAGE, e = Nt.DEFAULT_MAPPING, i = 1001, s = 1001, n = 1006, r = 1008, a = 1023, o = 1009, c = Nt.DEFAULT_ANISOTROPY, h = Gs) {
            super(), this.isTexture = !0, Object.defineProperty(this, "id", {
                value: nn++
            }), this.uuid = Ve(), this.name = "", this.source = new sn(t), this.mipmaps = [], this.mapping = e, this.channel = 0, this.wrapS = i, this.wrapT = s, this.magFilter = n, this.minFilter = r, this.anisotropy = c, this.format = a, this.internalFormat = null, this.type = o, this.offset = new Z(0, 0), this.repeat = new Z(1, 1), this.center = new Z(0, 0), this.rotation = 0, this.matrixAutoUpdate = !0, this.matrix = new zt, this.generateMipmaps = !0, this.mipmapsAutoUpdate = !0, this.premultiplyAlpha = !1, this.flipY = !0, this.unpackAlignment = 4, this.colorSpace = h, this.userData = {}, this.updateRanges = [], this.version = 0, this.onUpdate = null, this.renderTarget = null, this.isRenderTargetTexture = !1, this.isArrayTexture = !!(t && t.depth && t.depth > 1), this.pmremVersion = 0, this.isPMREMTexture = !1, this.normalized = !1
        }
        get width() {
            return this.source.getSize(_i).x
        }
        get height() {
            return this.source.getSize(_i).y
        }
        get depth() {
            return this.source.getSize(_i).z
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
                const i = t[e];
                if (i === void 0) {
                    yt(`Texture.setValues(): parameter '${e}' has value of undefined.`);
                    continue
                }
                const s = this[e];
                if (s === void 0) {
                    yt(`Texture.setValues(): property '${e}' does not exist.`);
                    continue
                }
                s && i && s.isVector2 && i.isVector2 || s && i && s.isVector3 && i.isVector3 || s && i && s.isMatrix3 && i.isMatrix3 ? s.copy(i) : this[e] = i
            }
        }
        toJSON(t) {
            const e = t === void 0 || typeof t == "string";
            if (!e && t.textures[this.uuid] !== void 0) return t.textures[this.uuid];
            const i = {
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
            return Object.keys(this.userData).length > 0 && (i.userData = this.userData), e || (t.textures[this.uuid] = i), i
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
    Nt.DEFAULT_IMAGE = null, Nt.DEFAULT_MAPPING = 300, Nt.DEFAULT_ANISOTROPY = 1;
    const fs = class fs {
        constructor(t = 0, e = 0, i = 0, s = 1) {
            this.x = t, this.y = e, this.z = i, this.w = s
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
        set(t, e, i, s) {
            return this.x = t, this.y = e, this.z = i, this.w = s, this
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
                i = this.y,
                s = this.z,
                n = this.w,
                r = t.elements;
            return this.x = r[0] * e + r[4] * i + r[8] * s + r[12] * n, this.y = r[1] * e + r[5] * i + r[9] * s + r[13] * n, this.z = r[2] * e + r[6] * i + r[10] * s + r[14] * n, this.w = r[3] * e + r[7] * i + r[11] * s + r[15] * n, this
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
            let e, i, s, n;
            const o = t.elements,
                c = o[0],
                h = o[4],
                u = o[8],
                l = o[1],
                d = o[5],
                m = o[9],
                y = o[2],
                z = o[6],
                w = o[10];
            if (Math.abs(h - l) < .01 && Math.abs(u - y) < .01 && Math.abs(m - z) < .01) {
                if (Math.abs(h + l) < .1 && Math.abs(u + y) < .1 && Math.abs(m + z) < .1 && Math.abs(c + d + w - 3) < .1) return this.set(1, 0, 0, 0), this;
                e = Math.PI;
                const g = (c + 1) / 2,
                    x = (d + 1) / 2,
                    _ = (w + 1) / 2,
                    B = (h + l) / 4,
                    b = (u + y) / 4,
                    P = (m + z) / 4;
                return g > x && g > _ ? g < .01 ? (i = 0, s = .707106781, n = .707106781) : (i = Math.sqrt(g), s = B / i, n = b / i) : x > _ ? x < .01 ? (i = .707106781, s = 0, n = .707106781) : (s = Math.sqrt(x), i = B / s, n = P / s) : _ < .01 ? (i = .707106781, s = .707106781, n = 0) : (n = Math.sqrt(_), i = b / n, s = P / n), this.set(i, s, n, e), this
            }
            let p = Math.sqrt((z - m) * (z - m) + (u - y) * (u - y) + (l - h) * (l - h));
            return Math.abs(p) < .001 && (p = 1), this.x = (z - m) / p, this.y = (u - y) / p, this.z = (l - h) / p, this.w = Math.acos((c + d + w - 1) / 2), this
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
            return this.x = U(this.x, t.x, e.x), this.y = U(this.y, t.y, e.y), this.z = U(this.z, t.z, e.z), this.w = U(this.w, t.w, e.w), this
        }
        clampScalar(t, e) {
            return this.x = U(this.x, t, e), this.y = U(this.y, t, e), this.z = U(this.z, t, e), this.w = U(this.w, t, e), this
        }
        clampLength(t, e) {
            const i = this.length();
            return this.divideScalar(i || 1).multiplyScalar(U(i, t, e))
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
        lerpVectors(t, e, i) {
            return this.x = t.x + (e.x - t.x) * i, this.y = t.y + (e.y - t.y) * i, this.z = t.z + (e.z - t.z) * i, this.w = t.w + (e.w - t.w) * i, this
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
    fs.prototype.isVector4 = !0;
    let we = fs;
    const fi = class fi {
        constructor(t, e, i, s, n, r, a, o, c, h, u, l, d, m, y, z) {
            this.elements = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1], t !== void 0 && this.set(t, e, i, s, n, r, a, o, c, h, u, l, d, m, y, z)
        }
        set(t, e, i, s, n, r, a, o, c, h, u, l, d, m, y, z) {
            const w = this.elements;
            return w[0] = t, w[4] = e, w[8] = i, w[12] = s, w[1] = n, w[5] = r, w[9] = a, w[13] = o, w[2] = c, w[6] = h, w[10] = u, w[14] = l, w[3] = d, w[7] = m, w[11] = y, w[15] = z, this
        }
        identity() {
            return this.set(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1), this
        }
        clone() {
            return new fi().fromArray(this.elements)
        }
        copy(t) {
            const e = this.elements,
                i = t.elements;
            return e[0] = i[0], e[1] = i[1], e[2] = i[2], e[3] = i[3], e[4] = i[4], e[5] = i[5], e[6] = i[6], e[7] = i[7], e[8] = i[8], e[9] = i[9], e[10] = i[10], e[11] = i[11], e[12] = i[12], e[13] = i[13], e[14] = i[14], e[15] = i[15], this
        }
        copyPosition(t) {
            const e = this.elements,
                i = t.elements;
            return e[12] = i[12], e[13] = i[13], e[14] = i[14], this
        }
        setFromMatrix3(t) {
            const e = t.elements;
            return this.set(e[0], e[3], e[6], 0, e[1], e[4], e[7], 0, e[2], e[5], e[8], 0, 0, 0, 0, 1), this
        }
        extractBasis(t, e, i) {
            return this.determinantAffine() === 0 ? (t.set(1, 0, 0), e.set(0, 1, 0), i.set(0, 0, 1), this) : (t.setFromMatrixColumn(this, 0), e.setFromMatrixColumn(this, 1), i.setFromMatrixColumn(this, 2), this)
        }
        makeBasis(t, e, i) {
            return this.set(t.x, e.x, i.x, 0, t.y, e.y, i.y, 0, t.z, e.z, i.z, 0, 0, 0, 0, 1), this
        }
        extractRotation(t) {
            if (t.determinantAffine() === 0) return this.identity();
            const e = this.elements,
                i = t.elements,
                s = 1 / Jt.setFromMatrixColumn(t, 0).length(),
                n = 1 / Jt.setFromMatrixColumn(t, 1).length(),
                r = 1 / Jt.setFromMatrixColumn(t, 2).length();
            return e[0] = i[0] * s, e[1] = i[1] * s, e[2] = i[2] * s, e[3] = 0, e[4] = i[4] * n, e[5] = i[5] * n, e[6] = i[6] * n, e[7] = 0, e[8] = i[8] * r, e[9] = i[9] * r, e[10] = i[10] * r, e[11] = 0, e[12] = 0, e[13] = 0, e[14] = 0, e[15] = 1, this
        }
        makeRotationFromEuler(t) {
            const e = this.elements,
                i = t.x,
                s = t.y,
                n = t.z,
                r = Math.cos(i),
                a = Math.sin(i),
                o = Math.cos(s),
                c = Math.sin(s),
                h = Math.cos(n),
                u = Math.sin(n);
            if (t.order === "XYZ") {
                const l = r * h,
                    d = r * u,
                    m = a * h,
                    y = a * u;
                e[0] = o * h, e[4] = -o * u, e[8] = c, e[1] = d + m * c, e[5] = l - y * c, e[9] = -a * o, e[2] = y - l * c, e[6] = m + d * c, e[10] = r * o
            } else if (t.order === "YXZ") {
                const l = o * h,
                    d = o * u,
                    m = c * h,
                    y = c * u;
                e[0] = l + y * a, e[4] = m * a - d, e[8] = r * c, e[1] = r * u, e[5] = r * h, e[9] = -a, e[2] = d * a - m, e[6] = y + l * a, e[10] = r * o
            } else if (t.order === "ZXY") {
                const l = o * h,
                    d = o * u,
                    m = c * h,
                    y = c * u;
                e[0] = l - y * a, e[4] = -r * u, e[8] = m + d * a, e[1] = d + m * a, e[5] = r * h, e[9] = y - l * a, e[2] = -r * c, e[6] = a, e[10] = r * o
            } else if (t.order === "ZYX") {
                const l = r * h,
                    d = r * u,
                    m = a * h,
                    y = a * u;
                e[0] = o * h, e[4] = m * c - d, e[8] = l * c + y, e[1] = o * u, e[5] = y * c + l, e[9] = d * c - m, e[2] = -c, e[6] = a * o, e[10] = r * o
            } else if (t.order === "YZX") {
                const l = r * o,
                    d = r * c,
                    m = a * o,
                    y = a * c;
                e[0] = o * h, e[4] = y - l * u, e[8] = m * u + d, e[1] = u, e[5] = r * h, e[9] = -a * h, e[2] = -c * h, e[6] = d * u + m, e[10] = l - y * u
            } else if (t.order === "XZY") {
                const l = r * o,
                    d = r * c,
                    m = a * o,
                    y = a * c;
                e[0] = o * h, e[4] = -u, e[8] = c * h, e[1] = l * u + y, e[5] = r * h, e[9] = d * u - m, e[2] = m * u - d, e[6] = a * h, e[10] = y * u + l
            }
            return e[3] = 0, e[7] = 0, e[11] = 0, e[12] = 0, e[13] = 0, e[14] = 0, e[15] = 1, this
        }
        makeRotationFromQuaternion(t) {
            return this.compose(rn, t, on)
        }
        lookAt(t, e, i) {
            const s = this.elements;
            return tt.subVectors(t, e), tt.lengthSq() === 0 && (tt.z = 1), tt.normalize(), Ct.crossVectors(i, tt), Ct.lengthSq() === 0 && (Math.abs(i.z) === 1 ? tt.x += 1e-4 : tt.z += 1e-4, tt.normalize(), Ct.crossVectors(i, tt)), Ct.normalize(), Le.crossVectors(tt, Ct), s[0] = Ct.x, s[4] = Le.x, s[8] = tt.x, s[1] = Ct.y, s[5] = Le.y, s[9] = tt.y, s[2] = Ct.z, s[6] = Le.z, s[10] = tt.z, this
        }
        multiply(t) {
            return this.multiplyMatrices(this, t)
        }
        premultiply(t) {
            return this.multiplyMatrices(t, this)
        }
        multiplyMatrices(t, e) {
            const i = t.elements,
                s = e.elements,
                n = this.elements,
                r = i[0],
                a = i[4],
                o = i[8],
                c = i[12],
                h = i[1],
                u = i[5],
                l = i[9],
                d = i[13],
                m = i[2],
                y = i[6],
                z = i[10],
                w = i[14],
                p = i[3],
                g = i[7],
                x = i[11],
                _ = i[15],
                B = s[0],
                b = s[4],
                P = s[8],
                T = s[12],
                M = s[1],
                E = s[5],
                S = s[9],
                C = s[13],
                F = s[2],
                R = s[6],
                k = s[10],
                N = s[14],
                $ = s[3],
                K = s[7],
                ct = s[11],
                wt = s[15];
            return n[0] = r * B + a * M + o * F + c * $, n[4] = r * b + a * E + o * R + c * K, n[8] = r * P + a * S + o * k + c * ct, n[12] = r * T + a * C + o * N + c * wt, n[1] = h * B + u * M + l * F + d * $, n[5] = h * b + u * E + l * R + d * K, n[9] = h * P + u * S + l * k + d * ct, n[13] = h * T + u * C + l * N + d * wt, n[2] = m * B + y * M + z * F + w * $, n[6] = m * b + y * E + z * R + w * K, n[10] = m * P + y * S + z * k + w * ct, n[14] = m * T + y * C + z * N + w * wt, n[3] = p * B + g * M + x * F + _ * $, n[7] = p * b + g * E + x * R + _ * K, n[11] = p * P + g * S + x * k + _ * ct, n[15] = p * T + g * C + x * N + _ * wt, this
        }
        multiplyScalar(t) {
            const e = this.elements;
            return e[0] *= t, e[4] *= t, e[8] *= t, e[12] *= t, e[1] *= t, e[5] *= t, e[9] *= t, e[13] *= t, e[2] *= t, e[6] *= t, e[10] *= t, e[14] *= t, e[3] *= t, e[7] *= t, e[11] *= t, e[15] *= t, this
        }
        determinant() {
            const t = this.elements,
                e = t[0],
                i = t[4],
                s = t[8],
                n = t[12],
                r = t[1],
                a = t[5],
                o = t[9],
                c = t[13],
                h = t[2],
                u = t[6],
                l = t[10],
                d = t[14],
                m = t[3],
                y = t[7],
                z = t[11],
                w = t[15],
                p = o * d - c * l,
                g = a * d - c * u,
                x = a * l - o * u,
                _ = r * d - c * h,
                B = r * l - o * h,
                b = r * u - a * h;
            return e * (y * p - z * g + w * x) - i * (m * p - z * _ + w * B) + s * (m * g - y * _ + w * b) - n * (m * x - y * B + z * b)
        }
        determinantAffine() {
            const t = this.elements,
                e = t[0],
                i = t[4],
                s = t[8],
                n = t[1],
                r = t[5],
                a = t[9],
                o = t[2],
                c = t[6],
                h = t[10];
            return e * (r * h - a * c) - i * (n * h - a * o) + s * (n * c - r * o)
        }
        transpose() {
            const t = this.elements;
            let e;
            return e = t[1], t[1] = t[4], t[4] = e, e = t[2], t[2] = t[8], t[8] = e, e = t[6], t[6] = t[9], t[9] = e, e = t[3], t[3] = t[12], t[12] = e, e = t[7], t[7] = t[13], t[13] = e, e = t[11], t[11] = t[14], t[14] = e, this
        }
        setPosition(t, e, i) {
            const s = this.elements;
            return t.isVector3 ? (s[12] = t.x, s[13] = t.y, s[14] = t.z) : (s[12] = t, s[13] = e, s[14] = i), this
        }
        invert() {
            const t = this.elements,
                e = t[0],
                i = t[1],
                s = t[2],
                n = t[3],
                r = t[4],
                a = t[5],
                o = t[6],
                c = t[7],
                h = t[8],
                u = t[9],
                l = t[10],
                d = t[11],
                m = t[12],
                y = t[13],
                z = t[14],
                w = t[15],
                p = e * a - i * r,
                g = e * o - s * r,
                x = e * c - n * r,
                _ = i * o - s * a,
                B = i * c - n * a,
                b = s * c - n * o,
                P = h * y - u * m,
                T = h * z - l * m,
                M = h * w - d * m,
                E = u * z - l * y,
                S = u * w - d * y,
                C = l * w - d * z,
                F = p * C - g * S + x * E + _ * M - B * T + b * P;
            if (F === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
            const R = 1 / F;
            return t[0] = (a * C - o * S + c * E) * R, t[1] = (s * S - i * C - n * E) * R, t[2] = (y * b - z * B + w * _) * R, t[3] = (l * B - u * b - d * _) * R, t[4] = (o * M - r * C - c * T) * R, t[5] = (e * C - s * M + n * T) * R, t[6] = (z * x - m * b - w * g) * R, t[7] = (h * b - l * x + d * g) * R, t[8] = (r * S - a * M + c * P) * R, t[9] = (i * M - e * S - n * P) * R, t[10] = (m * B - y * x + w * p) * R, t[11] = (u * x - h * B - d * p) * R, t[12] = (a * T - r * E - o * P) * R, t[13] = (e * E - i * T + s * P) * R, t[14] = (y * g - m * _ - z * p) * R, t[15] = (h * _ - u * g + l * p) * R, this
        }
        scale(t) {
            const e = this.elements,
                i = t.x,
                s = t.y,
                n = t.z;
            return e[0] *= i, e[4] *= s, e[8] *= n, e[1] *= i, e[5] *= s, e[9] *= n, e[2] *= i, e[6] *= s, e[10] *= n, e[3] *= i, e[7] *= s, e[11] *= n, this
        }
        getMaxScaleOnAxis() {
            const t = this.elements,
                e = t[0] * t[0] + t[1] * t[1] + t[2] * t[2],
                i = t[4] * t[4] + t[5] * t[5] + t[6] * t[6],
                s = t[8] * t[8] + t[9] * t[9] + t[10] * t[10];
            return Math.sqrt(Math.max(e, i, s))
        }
        makeTranslation(t, e, i) {
            return t.isVector3 ? this.set(1, 0, 0, t.x, 0, 1, 0, t.y, 0, 0, 1, t.z, 0, 0, 0, 1) : this.set(1, 0, 0, t, 0, 1, 0, e, 0, 0, 1, i, 0, 0, 0, 1), this
        }
        makeRotationX(t) {
            const e = Math.cos(t),
                i = Math.sin(t);
            return this.set(1, 0, 0, 0, 0, e, -i, 0, 0, i, e, 0, 0, 0, 0, 1), this
        }
        makeRotationY(t) {
            const e = Math.cos(t),
                i = Math.sin(t);
            return this.set(e, 0, i, 0, 0, 1, 0, 0, -i, 0, e, 0, 0, 0, 0, 1), this
        }
        makeRotationZ(t) {
            const e = Math.cos(t),
                i = Math.sin(t);
            return this.set(e, -i, 0, 0, i, e, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1), this
        }
        makeRotationAxis(t, e) {
            const i = Math.cos(e),
                s = Math.sin(e),
                n = 1 - i,
                r = t.x,
                a = t.y,
                o = t.z,
                c = n * r,
                h = n * a;
            return this.set(c * r + i, c * a - s * o, c * o + s * a, 0, c * a + s * o, h * a + i, h * o - s * r, 0, c * o - s * a, h * o + s * r, n * o * o + i, 0, 0, 0, 0, 1), this
        }
        makeScale(t, e, i) {
            return this.set(t, 0, 0, 0, 0, e, 0, 0, 0, 0, i, 0, 0, 0, 0, 1), this
        }
        makeShear(t, e, i, s, n, r) {
            return this.set(1, i, n, 0, t, 1, r, 0, e, s, 1, 0, 0, 0, 0, 1), this
        }
        compose(t, e, i) {
            const s = this.elements,
                n = e._x,
                r = e._y,
                a = e._z,
                o = e._w,
                c = n + n,
                h = r + r,
                u = a + a,
                l = n * c,
                d = n * h,
                m = n * u,
                y = r * h,
                z = r * u,
                w = a * u,
                p = o * c,
                g = o * h,
                x = o * u,
                _ = i.x,
                B = i.y,
                b = i.z;
            return s[0] = (1 - (y + w)) * _, s[1] = (d + x) * _, s[2] = (m - g) * _, s[3] = 0, s[4] = (d - x) * B, s[5] = (1 - (l + w)) * B, s[6] = (z + p) * B, s[7] = 0, s[8] = (m + g) * b, s[9] = (z - p) * b, s[10] = (1 - (l + y)) * b, s[11] = 0, s[12] = t.x, s[13] = t.y, s[14] = t.z, s[15] = 1, this
        }
        decompose(t, e, i) {
            const s = this.elements;
            t.x = s[12], t.y = s[13], t.z = s[14];
            const n = this.determinantAffine();
            if (n === 0) return i.set(1, 1, 1), e.identity(), this;
            let r = Jt.set(s[0], s[1], s[2]).length();
            const a = Jt.set(s[4], s[5], s[6]).length(),
                o = Jt.set(s[8], s[9], s[10]).length();
            n < 0 && (r = -r), ht.copy(this);
            const c = 1 / r,
                h = 1 / a,
                u = 1 / o;
            return ht.elements[0] *= c, ht.elements[1] *= c, ht.elements[2] *= c, ht.elements[4] *= h, ht.elements[5] *= h, ht.elements[6] *= h, ht.elements[8] *= u, ht.elements[9] *= u, ht.elements[10] *= u, e.setFromRotationMatrix(ht), i.x = r, i.y = a, i.z = o, this
        }
        makePerspective(t, e, i, s, n, r, a = 2e3, o = !1) {
            const c = this.elements,
                h = 2 * n / (e - t),
                u = 2 * n / (i - s),
                l = (e + t) / (e - t),
                d = (i + s) / (i - s);
            let m, y;
            if (o) m = n / (r - n), y = r * n / (r - n);
            else if (a === 2e3) m = -(r + n) / (r - n), y = -2 * r * n / (r - n);
            else if (a === 2001) m = -r / (r - n), y = -r * n / (r - n);
            else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: " + a);
            return c[0] = h, c[4] = 0, c[8] = l, c[12] = 0, c[1] = 0, c[5] = u, c[9] = d, c[13] = 0, c[2] = 0, c[6] = 0, c[10] = m, c[14] = y, c[3] = 0, c[7] = 0, c[11] = -1, c[15] = 0, this
        }
        makeOrthographic(t, e, i, s, n, r, a = 2e3, o = !1) {
            const c = this.elements,
                h = 2 / (e - t),
                u = 2 / (i - s),
                l = -(e + t) / (e - t),
                d = -(i + s) / (i - s);
            let m, y;
            if (o) m = 1 / (r - n), y = r / (r - n);
            else if (a === 2e3) m = -2 / (r - n), y = -(r + n) / (r - n);
            else if (a === 2001) m = -1 / (r - n), y = -n / (r - n);
            else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: " + a);
            return c[0] = h, c[4] = 0, c[8] = 0, c[12] = l, c[1] = 0, c[5] = u, c[9] = 0, c[13] = d, c[2] = 0, c[6] = 0, c[10] = m, c[14] = y, c[3] = 0, c[7] = 0, c[11] = 0, c[15] = 1, this
        }
        equals(t) {
            const e = this.elements,
                i = t.elements;
            for (let s = 0; s < 16; s++)
                if (e[s] !== i[s]) return !1;
            return !0
        }
        fromArray(t, e = 0) {
            for (let i = 0; i < 16; i++) this.elements[i] = t[i + e];
            return this
        }
        toArray(t = [], e = 0) {
            const i = this.elements;
            return t[e] = i[0], t[e + 1] = i[1], t[e + 2] = i[2], t[e + 3] = i[3], t[e + 4] = i[4], t[e + 5] = i[5], t[e + 6] = i[6], t[e + 7] = i[7], t[e + 8] = i[8], t[e + 9] = i[9], t[e + 10] = i[10], t[e + 11] = i[11], t[e + 12] = i[12], t[e + 13] = i[13], t[e + 14] = i[14], t[e + 15] = i[15], t
        }
    };
    fi.prototype.isMatrix4 = !0;
    let H = fi;
    const Jt = new A,
        ht = new H,
        rn = new A(0, 0, 0),
        on = new A(1, 1, 1),
        Ct = new A,
        Le = new A,
        tt = new A,
        gs = new H,
        ws = new ge;
    class Ne {
        constructor(t = 0, e = 0, i = 0, s = Ne.DEFAULT_ORDER) {
            this.isEuler = !0, this._x = t, this._y = e, this._z = i, this._order = s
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
        set(t, e, i, s = this._order) {
            return this._x = t, this._y = e, this._z = i, this._order = s, this._onChangeCallback(), this
        }
        clone() {
            return new this.constructor(this._x, this._y, this._z, this._order)
        }
        copy(t) {
            return this._x = t._x, this._y = t._y, this._z = t._z, this._order = t._order, this._onChangeCallback(), this
        }
        setFromRotationMatrix(t, e = this._order, i = !0) {
            const s = t.elements,
                n = s[0],
                r = s[4],
                a = s[8],
                o = s[1],
                c = s[5],
                h = s[9],
                u = s[2],
                l = s[6],
                d = s[10];
            switch (e) {
                case "XYZ":
                    this._y = Math.asin(U(a, -1, 1)), Math.abs(a) < .9999999 ? (this._x = Math.atan2(-h, d), this._z = Math.atan2(-r, n)) : (this._x = Math.atan2(l, c), this._z = 0);
                    break;
                case "YXZ":
                    this._x = Math.asin(-U(h, -1, 1)), Math.abs(h) < .9999999 ? (this._y = Math.atan2(a, d), this._z = Math.atan2(o, c)) : (this._y = Math.atan2(-u, n), this._z = 0);
                    break;
                case "ZXY":
                    this._x = Math.asin(U(l, -1, 1)), Math.abs(l) < .9999999 ? (this._y = Math.atan2(-u, d), this._z = Math.atan2(-r, c)) : (this._y = 0, this._z = Math.atan2(o, n));
                    break;
                case "ZYX":
                    this._y = Math.asin(-U(u, -1, 1)), Math.abs(u) < .9999999 ? (this._x = Math.atan2(l, d), this._z = Math.atan2(o, n)) : (this._x = 0, this._z = Math.atan2(-r, c));
                    break;
                case "YZX":
                    this._z = Math.asin(U(o, -1, 1)), Math.abs(o) < .9999999 ? (this._x = Math.atan2(-h, c), this._y = Math.atan2(-u, n)) : (this._x = 0, this._y = Math.atan2(a, d));
                    break;
                case "XZY":
                    this._z = Math.asin(-U(r, -1, 1)), Math.abs(r) < .9999999 ? (this._x = Math.atan2(l, c), this._y = Math.atan2(a, n)) : (this._x = Math.atan2(-h, d), this._y = 0);
                    break;
                default:
                    yt("Euler: .setFromRotationMatrix() encountered an unknown order: " + e)
            }
            return this._order = e, i === !0 && this._onChangeCallback(), this
        }
        setFromQuaternion(t, e, i) {
            return gs.makeRotationFromQuaternion(t), this.setFromRotationMatrix(gs, e, i)
        }
        setFromVector3(t, e = this._order) {
            return this.set(t.x, t.y, t.z, e)
        }
        reorder(t) {
            return ws.setFromEuler(this), this.setFromQuaternion(ws, t)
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
    Ne.DEFAULT_ORDER = "XYZ";
    class an {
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
    let cn = 0;
    const zs = new A,
        Gt = new ge,
        _t = new H,
        qe = new A,
        ze = new A,
        hn = new A,
        ln = new ge,
        _s = new A(1, 0, 0),
        bs = new A(0, 1, 0),
        Ms = new A(0, 0, 1),
        As = {
            type: "added"
        },
        un = {
            type: "removed"
        },
        Qt = {
            type: "childadded",
            child: null
        },
        bi = {
            type: "childremoved",
            child: null
        };
    class Ft extends Ie {
        constructor() {
            super(), this.isObject3D = !0, Object.defineProperty(this, "id", {
                value: cn++
            }), this.uuid = Ve(), this.name = "", this.type = "Object3D", this.parent = null, this.children = [], this.up = Ft.DEFAULT_UP.clone();
            const t = new A,
                e = new Ne,
                i = new ge,
                s = new A(1, 1, 1);

            function n() {
                i.setFromEuler(e, !1)
            }

            function r() {
                e.setFromQuaternion(i, void 0, !1)
            }
            e._onChange(n), i._onChange(r), Object.defineProperties(this, {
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
                    value: i
                },
                scale: {
                    configurable: !0,
                    enumerable: !0,
                    value: s
                },
                modelViewMatrix: {
                    value: new H
                },
                normalMatrix: {
                    value: new zt
                }
            }), this.matrix = new H, this.matrixWorld = new H, this.matrixAutoUpdate = Ft.DEFAULT_MATRIX_AUTO_UPDATE, this.matrixWorldAutoUpdate = Ft.DEFAULT_MATRIX_WORLD_AUTO_UPDATE, this.matrixWorldNeedsUpdate = !1, this.layers = new an, this.visible = !0, this.castShadow = !1, this.receiveShadow = !1, this.frustumCulled = !0, this.renderOrder = 0, this.animations = [], this.customDepthMaterial = void 0, this.customDistanceMaterial = void 0, this.static = !1, this.userData = {}, this.pivot = null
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
            return Gt.setFromAxisAngle(t, e), this.quaternion.multiply(Gt), this
        }
        rotateOnWorldAxis(t, e) {
            return Gt.setFromAxisAngle(t, e), this.quaternion.premultiply(Gt), this
        }
        rotateX(t) {
            return this.rotateOnAxis(_s, t)
        }
        rotateY(t) {
            return this.rotateOnAxis(bs, t)
        }
        rotateZ(t) {
            return this.rotateOnAxis(Ms, t)
        }
        translateOnAxis(t, e) {
            return zs.copy(t).applyQuaternion(this.quaternion), this.position.add(zs.multiplyScalar(e)), this
        }
        translateX(t) {
            return this.translateOnAxis(_s, t)
        }
        translateY(t) {
            return this.translateOnAxis(bs, t)
        }
        translateZ(t) {
            return this.translateOnAxis(Ms, t)
        }
        localToWorld(t) {
            return this.updateWorldMatrix(!0, !1), t.applyMatrix4(this.matrixWorld)
        }
        worldToLocal(t) {
            return this.updateWorldMatrix(!0, !1), t.applyMatrix4(_t.copy(this.matrixWorld).invert())
        }
        lookAt(t, e, i) {
            t.isVector3 ? qe.copy(t) : qe.set(t, e, i);
            const s = this.parent;
            this.updateWorldMatrix(!0, !1), ze.setFromMatrixPosition(this.matrixWorld), this.isCamera || this.isLight ? _t.lookAt(ze, qe, this.up) : _t.lookAt(qe, ze, this.up), this.quaternion.setFromRotationMatrix(_t), s && (_t.extractRotation(s.matrixWorld), Gt.setFromRotationMatrix(_t), this.quaternion.premultiply(Gt.invert()))
        }
        add(t) {
            if (arguments.length > 1) {
                for (let e = 0; e < arguments.length; e++) this.add(arguments[e]);
                return this
            }
            return t === this ? (Lt("Object3D.add: object can't be added as a child of itself.", t), this) : (t && t.isObject3D ? (t.removeFromParent(), t.parent = this, this.children.push(t), t.dispatchEvent(As), Qt.child = t, this.dispatchEvent(Qt), Qt.child = null) : Lt("Object3D.add: object not an instance of THREE.Object3D.", t), this)
        }
        remove(t) {
            if (arguments.length > 1) {
                for (let i = 0; i < arguments.length; i++) this.remove(arguments[i]);
                return this
            }
            const e = this.children.indexOf(t);
            return e !== -1 && (t.parent = null, this.children.splice(e, 1), t.dispatchEvent(un), bi.child = t, this.dispatchEvent(bi), bi.child = null), this
        }
        removeFromParent() {
            const t = this.parent;
            return t !== null && t.remove(this), this
        }
        clear() {
            return this.remove(...this.children)
        }
        attach(t) {
            return this.updateWorldMatrix(!0, !1), _t.copy(this.matrixWorld).invert(), t.parent !== null && (t.parent.updateWorldMatrix(!0, !1), _t.multiply(t.parent.matrixWorld)), t.applyMatrix4(_t), t.removeFromParent(), t.parent = this, this.children.push(t), t.updateWorldMatrix(!1, !0), t.dispatchEvent(As), Qt.child = t, this.dispatchEvent(Qt), Qt.child = null, this
        }
        getObjectById(t) {
            return this.getObjectByProperty("id", t)
        }
        getObjectByName(t) {
            return this.getObjectByProperty("name", t)
        }
        getObjectByProperty(t, e) {
            if (this[t] === e) return this;
            for (let i = 0, s = this.children.length; i < s; i++) {
                const r = this.children[i].getObjectByProperty(t, e);
                if (r !== void 0) return r
            }
        }
        getObjectsByProperty(t, e, i = []) {
            this[t] === e && i.push(this);
            const s = this.children;
            for (let n = 0, r = s.length; n < r; n++) s[n].getObjectsByProperty(t, e, i);
            return i
        }
        getWorldPosition(t) {
            return this.updateWorldMatrix(!0, !1), t.setFromMatrixPosition(this.matrixWorld)
        }
        getWorldQuaternion(t) {
            return this.updateWorldMatrix(!0, !1), this.matrixWorld.decompose(ze, t, hn), t
        }
        getWorldScale(t) {
            return this.updateWorldMatrix(!0, !1), this.matrixWorld.decompose(ze, ln, t), t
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
            for (let i = 0, s = e.length; i < s; i++) e[i].traverse(t)
        }
        traverseVisible(t) {
            if (this.visible === !1) return;
            t(this);
            const e = this.children;
            for (let i = 0, s = e.length; i < s; i++) e[i].traverseVisible(t)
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
                    i = t.y,
                    s = t.z,
                    n = this.matrix.elements;
                n[12] += e - n[0] * e - n[4] * i - n[8] * s, n[13] += i - n[1] * e - n[5] * i - n[9] * s, n[14] += s - n[2] * e - n[6] * i - n[10] * s
            }
            this.matrixWorldNeedsUpdate = !0
        }
        updateMatrixWorld(t) {
            this.matrixAutoUpdate && this.updateMatrix(), (this.matrixWorldNeedsUpdate || t) && (this.matrixWorldAutoUpdate === !0 && (this.parent === null ? this.matrixWorld.copy(this.matrix) : this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix)), this.matrixWorldNeedsUpdate = !1, t = !0);
            const e = this.children;
            for (let i = 0, s = e.length; i < s; i++) e[i].updateMatrixWorld(t)
        }
        updateWorldMatrix(t, e, i = !1) {
            const s = this.parent;
            if (t === !0 && s !== null && s.updateWorldMatrix(!0, !1), this.matrixAutoUpdate && this.updateMatrix(), (this.matrixWorldNeedsUpdate || i) && (this.matrixWorldAutoUpdate === !0 && (this.parent === null ? this.matrixWorld.copy(this.matrix) : this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix)), this.matrixWorldNeedsUpdate = !1, i = !0), e === !0) {
                const n = this.children;
                for (let r = 0, a = n.length; r < a; r++) n[r].updateWorldMatrix(!1, !0, i)
            }
        }
        toJSON(t) {
            const e = t === void 0 || typeof t == "string",
                i = {};
            e && (t = {
                geometries: {},
                materials: {},
                textures: {},
                images: {},
                shapes: {},
                skeletons: {},
                animations: {},
                nodes: {}
            }, i.metadata = {
                version: 4.7,
                type: "Object",
                generator: "Object3D.toJSON"
            });
            const s = {};
            s.uuid = this.uuid, s.type = this.type, s.name = this.name, s.castShadow = this.castShadow, s.receiveShadow = this.receiveShadow, s.visible = this.visible, s.frustumCulled = this.frustumCulled, s.renderOrder = this.renderOrder, s.static = this.static, s.matrixAutoUpdate = this.matrixAutoUpdate, Object.keys(this.userData).length > 0 && (s.userData = this.userData), s.layers = this.layers.mask, s.matrix = this.matrix.toArray(), s.up = this.up.toArray(), this.pivot !== null && (s.pivot = this.pivot.toArray()), this.morphTargetDictionary !== void 0 && (s.morphTargetDictionary = Object.assign({}, this.morphTargetDictionary)), this.morphTargetInfluences !== void 0 && (s.morphTargetInfluences = this.morphTargetInfluences.slice()), this.isInstancedMesh && (s.type = "InstancedMesh", s.count = this.count, s.instanceMatrix = this.instanceMatrix.toJSON(), this.instanceColor !== null && (s.instanceColor = this.instanceColor.toJSON())), this.isBatchedMesh && (s.type = "BatchedMesh", s.perObjectFrustumCulled = this.perObjectFrustumCulled, s.sortObjects = this.sortObjects, s.drawRanges = this._drawRanges, s.reservedRanges = this._reservedRanges, s.geometryInfo = this._geometryInfo.map(a => ({
                ...a,
                boundingBox: a.boundingBox ? a.boundingBox.toJSON() : void 0,
                boundingSphere: a.boundingSphere ? a.boundingSphere.toJSON() : void 0
            })), s.instanceInfo = this._instanceInfo.map(a => ({
                ...a
            })), s.availableInstanceIds = this._availableInstanceIds.slice(), s.availableGeometryIds = this._availableGeometryIds.slice(), s.nextIndexStart = this._nextIndexStart, s.nextVertexStart = this._nextVertexStart, s.geometryCount = this._geometryCount, s.maxInstanceCount = this._maxInstanceCount, s.maxVertexCount = this._maxVertexCount, s.maxIndexCount = this._maxIndexCount, s.geometryInitialized = this._geometryInitialized, s.matricesTexture = this._matricesTexture.toJSON(t), s.indirectTexture = this._indirectTexture.toJSON(t), this._colorsTexture !== null && (s.colorsTexture = this._colorsTexture.toJSON(t)), this.boundingSphere !== null && (s.boundingSphere = this.boundingSphere.toJSON()), this.boundingBox !== null && (s.boundingBox = this.boundingBox.toJSON()));

            function n(a, o) {
                return a[o.uuid] === void 0 && (a[o.uuid] = o.toJSON(t)), o.uuid
            }
            if (this.isScene) this.background && (this.background.isColor ? s.background = this.background.toJSON() : this.background.isTexture && (s.background = this.background.toJSON(t).uuid)), this.environment && this.environment.isTexture && this.environment.isRenderTargetTexture !== !0 && (s.environment = this.environment.toJSON(t).uuid);
            else if (this.isMesh || this.isLine || this.isPoints) {
                s.geometry = n(t.geometries, this.geometry);
                const a = this.geometry.parameters;
                if (a !== void 0 && a.shapes !== void 0) {
                    const o = a.shapes;
                    if (Array.isArray(o))
                        for (let c = 0, h = o.length; c < h; c++) {
                            const u = o[c];
                            n(t.shapes, u)
                        } else n(t.shapes, o)
                }
            }
            if (this.isSkinnedMesh && (s.bindMode = this.bindMode, s.bindMatrix = this.bindMatrix.toArray(), this.skeleton !== void 0 && (n(t.skeletons, this.skeleton), s.skeleton = this.skeleton.uuid)), this.material !== void 0)
                if (Array.isArray(this.material)) {
                    const a = [];
                    for (let o = 0, c = this.material.length; o < c; o++) a.push(n(t.materials, this.material[o]));
                    s.material = a
                } else s.material = n(t.materials, this.material);
            if (this.children.length > 0) {
                s.children = [];
                for (let a = 0; a < this.children.length; a++) s.children.push(this.children[a].toJSON(t).object)
            }
            if (this.animations.length > 0) {
                s.animations = [];
                for (let a = 0; a < this.animations.length; a++) {
                    const o = this.animations[a];
                    s.animations.push(n(t.animations, o))
                }
            }
            if (e) {
                const a = r(t.geometries),
                    o = r(t.materials),
                    c = r(t.textures),
                    h = r(t.images),
                    u = r(t.shapes),
                    l = r(t.skeletons),
                    d = r(t.animations),
                    m = r(t.nodes);
                a.length > 0 && (i.geometries = a), o.length > 0 && (i.materials = o), c.length > 0 && (i.textures = c), h.length > 0 && (i.images = h), u.length > 0 && (i.shapes = u), l.length > 0 && (i.skeletons = l), d.length > 0 && (i.animations = d), m.length > 0 && (i.nodes = m)
            }
            return i.object = s, i;

            function r(a) {
                const o = [];
                for (const c in a) {
                    const h = a[c];
                    delete h.metadata, o.push(h)
                }
                return o
            }
        }
        clone(t) {
            return new this.constructor().copy(this, t)
        }
        copy(t, e = !0) {
            if (this.name = t.name, this.up.copy(t.up), this.position.copy(t.position), this.rotation.order = t.rotation.order, this.quaternion.copy(t.quaternion), this.scale.copy(t.scale), this.pivot = t.pivot !== null ? t.pivot.clone() : null, this.matrix.copy(t.matrix), this.matrixWorld.copy(t.matrixWorld), this.matrixAutoUpdate = t.matrixAutoUpdate, this.matrixWorldAutoUpdate = t.matrixWorldAutoUpdate, this.matrixWorldNeedsUpdate = t.matrixWorldNeedsUpdate, this.layers.mask = t.layers.mask, this.visible = t.visible, this.castShadow = t.castShadow, this.receiveShadow = t.receiveShadow, this.frustumCulled = t.frustumCulled, this.renderOrder = t.renderOrder, this.static = t.static, this.animations = t.animations.slice(), this.userData = JSON.parse(JSON.stringify(t.userData)), e === !0)
                for (let i = 0; i < t.children.length; i++) {
                    const s = t.children[i];
                    this.add(s.clone())
                }
            return this
        }
        dispose() {
            this.dispatchEvent({
                type: "dispose"
            })
        }
    }
    Ft.DEFAULT_UP = new A(0, 1, 0), Ft.DEFAULT_MATRIX_AUTO_UPDATE = !0, Ft.DEFAULT_MATRIX_WORLD_AUTO_UPDATE = !0;
    const lt = new A,
        bt = new A,
        Mi = new A,
        Mt = new A,
        jt = new A,
        Kt = new A,
        Ss = new A,
        Ai = new A,
        Si = new A,
        Ti = new A,
        Bi = new we,
        Pi = new we,
        Ei = new we;
    class st {
        constructor(t = new A, e = new A, i = new A) {
            this.a = t, this.b = e, this.c = i
        }
        static getNormal(t, e, i, s) {
            s.subVectors(i, e), lt.subVectors(t, e), s.cross(lt);
            const n = s.lengthSq();
            return n > 0 ? s.multiplyScalar(1 / Math.sqrt(n)) : s.set(0, 0, 0)
        }
        static getBarycoord(t, e, i, s, n) {
            lt.subVectors(s, e), bt.subVectors(i, e), Mi.subVectors(t, e);
            const r = lt.dot(lt),
                a = lt.dot(bt),
                o = lt.dot(Mi),
                c = bt.dot(bt),
                h = bt.dot(Mi),
                u = r * c - a * a;
            if (u === 0) return n.set(0, 0, 0), null;
            const l = 1 / u,
                d = (c * o - a * h) * l,
                m = (r * h - a * o) * l;
            return n.set(1 - d - m, m, d)
        }
        static containsPoint(t, e, i, s) {
            return this.getBarycoord(t, e, i, s, Mt) === null ? !1 : Mt.x >= 0 && Mt.y >= 0 && Mt.x + Mt.y <= 1
        }
        static getInterpolation(t, e, i, s, n, r, a, o) {
            return this.getBarycoord(t, e, i, s, Mt) === null ? (o.x = 0, o.y = 0, "z" in o && (o.z = 0), "w" in o && (o.w = 0), null) : (o.setScalar(0), o.addScaledVector(n, Mt.x), o.addScaledVector(r, Mt.y), o.addScaledVector(a, Mt.z), o)
        }
        static getInterpolatedAttribute(t, e, i, s, n, r) {
            return Bi.setScalar(0), Pi.setScalar(0), Ei.setScalar(0), Bi.fromBufferAttribute(t, e), Pi.fromBufferAttribute(t, i), Ei.fromBufferAttribute(t, s), r.setScalar(0), r.addScaledVector(Bi, n.x), r.addScaledVector(Pi, n.y), r.addScaledVector(Ei, n.z), r
        }
        static isFrontFacing(t, e, i, s) {
            return lt.subVectors(i, e), bt.subVectors(t, e), lt.cross(bt).dot(s) < 0
        }
        set(t, e, i) {
            return this.a.copy(t), this.b.copy(e), this.c.copy(i), this
        }
        setFromPointsAndIndices(t, e, i, s) {
            return this.a.copy(t[e]), this.b.copy(t[i]), this.c.copy(t[s]), this
        }
        setFromAttributeAndIndices(t, e, i, s) {
            return this.a.fromBufferAttribute(t, e), this.b.fromBufferAttribute(t, i), this.c.fromBufferAttribute(t, s), this
        }
        clone() {
            return new this.constructor().copy(this)
        }
        copy(t) {
            return this.a.copy(t.a), this.b.copy(t.b), this.c.copy(t.c), this
        }
        getArea() {
            return lt.subVectors(this.c, this.b), bt.subVectors(this.a, this.b), lt.cross(bt).length() * .5
        }
        getMidpoint(t) {
            return t.addVectors(this.a, this.b).add(this.c).multiplyScalar(1 / 3)
        }
        getNormal(t) {
            return st.getNormal(this.a, this.b, this.c, t)
        }
        getPlane(t) {
            return t.setFromCoplanarPoints(this.a, this.b, this.c)
        }
        getBarycoord(t, e) {
            return st.getBarycoord(t, this.a, this.b, this.c, e)
        }
        getInterpolation(t, e, i, s, n) {
            return st.getInterpolation(t, this.a, this.b, this.c, e, i, s, n)
        }
        containsPoint(t) {
            return st.containsPoint(t, this.a, this.b, this.c)
        }
        isFrontFacing(t) {
            return st.isFrontFacing(this.a, this.b, this.c, t)
        }
        intersectsBox(t) {
            return t.intersectsTriangle(this)
        }
        closestPointToPoint(t, e) {
            const i = this.a,
                s = this.b,
                n = this.c;
            let r, a;
            jt.subVectors(s, i), Kt.subVectors(n, i), Ai.subVectors(t, i);
            const o = jt.dot(Ai),
                c = Kt.dot(Ai);
            if (o <= 0 && c <= 0) return e.copy(i);
            Si.subVectors(t, s);
            const h = jt.dot(Si),
                u = Kt.dot(Si);
            if (h >= 0 && u <= h) return e.copy(s);
            const l = o * u - h * c;
            if (l <= 0 && o >= 0 && h <= 0 && o - h > 0) return r = o / (o - h), e.copy(i).addScaledVector(jt, r);
            Ti.subVectors(t, n);
            const d = jt.dot(Ti),
                m = Kt.dot(Ti);
            if (m >= 0 && d <= m) return e.copy(n);
            const y = d * c - o * m;
            if (y <= 0 && c >= 0 && m <= 0) return a = c / (c - m), e.copy(i).addScaledVector(Kt, a);
            const z = h * m - d * u;
            if (z <= 0 && u - h >= 0 && d - m >= 0) return Ss.subVectors(n, s), a = (u - h) / (u - h + (d - m)), e.copy(s).addScaledVector(Ss, a);
            const w = 1 / (z + y + l);
            return r = y * w, a = l * w, e.copy(i).addScaledVector(jt, r).addScaledVector(Kt, a)
        }
        equals(t) {
            return t.a.equals(this.a) && t.b.equals(this.b) && t.c.equals(this.c)
        }
    }
    class Q {
        constructor(t = new A(1 / 0, 1 / 0, 1 / 0), e = new A(-1 / 0, -1 / 0, -1 / 0)) {
            this.isBox3 = !0, this.min = t, this.max = e
        }
        set(t, e) {
            return this.min.copy(t), this.max.copy(e), this
        }
        setFromArray(t) {
            this.makeEmpty();
            for (let e = 0, i = t.length; e < i; e += 3) this.expandByPoint(ut.fromArray(t, e));
            return this
        }
        setFromBufferAttribute(t) {
            this.makeEmpty();
            for (let e = 0, i = t.count; e < i; e++) this.expandByPoint(ut.fromBufferAttribute(t, e));
            return this
        }
        setFromPoints(t) {
            this.makeEmpty();
            for (let e = 0, i = t.length; e < i; e++) this.expandByPoint(t[e]);
            return this
        }
        setFromCenterAndSize(t, e) {
            const i = ut.copy(e).multiplyScalar(.5);
            return this.min.copy(t).sub(i), this.max.copy(t).add(i), this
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
            const i = t.geometry;
            if (i !== void 0) {
                const n = i.getAttribute("position");
                if (e === !0 && n !== void 0 && t.isInstancedMesh !== !0 && t.isBatchedMesh !== !0)
                    for (let r = 0, a = n.count; r < a; r++) t.isMesh === !0 ? t.getVertexPosition(r, ut) : ut.fromBufferAttribute(n, r), ut.applyMatrix4(t.matrixWorld), this.expandByPoint(ut);
                else t.boundingBox !== void 0 ? (t.boundingBox === null && t.computeBoundingBox(), De.copy(t.boundingBox)) : (i.boundingBox === null && i.computeBoundingBox(), De.copy(i.boundingBox)), De.applyMatrix4(t.matrixWorld), this.union(De)
            }
            const s = t.children;
            for (let n = 0, r = s.length; n < r; n++) this.expandByObject(s[n], e);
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
            return this.clampPoint(t.center, ut), ut.distanceToSquared(t.center) <= t.radius * t.radius
        }
        intersectsPlane(t) {
            let e, i;
            return t.normal.x > 0 ? (e = t.normal.x * this.min.x, i = t.normal.x * this.max.x) : (e = t.normal.x * this.max.x, i = t.normal.x * this.min.x), t.normal.y > 0 ? (e += t.normal.y * this.min.y, i += t.normal.y * this.max.y) : (e += t.normal.y * this.max.y, i += t.normal.y * this.min.y), t.normal.z > 0 ? (e += t.normal.z * this.min.z, i += t.normal.z * this.max.z) : (e += t.normal.z * this.max.z, i += t.normal.z * this.min.z), e <= -t.constant && i >= -t.constant
        }
        intersectsTriangle(t) {
            if (this.isEmpty()) return !1;
            this.getCenter(_e), ve.subVectors(this.max, _e), te.subVectors(t.a, _e), ee.subVectors(t.b, _e), ie.subVectors(t.c, _e), Rt.subVectors(ee, te), kt.subVectors(ie, ee), qt.subVectors(te, ie);
            let e = [0, -Rt.z, Rt.y, 0, -kt.z, kt.y, 0, -qt.z, qt.y, Rt.z, 0, -Rt.x, kt.z, 0, -kt.x, qt.z, 0, -qt.x, -Rt.y, Rt.x, 0, -kt.y, kt.x, 0, -qt.y, qt.x, 0];
            return !Ci(e, te, ee, ie, ve) || (e = [1, 0, 0, 0, 1, 0, 0, 0, 1], !Ci(e, te, ee, ie, ve)) ? !1 : (Oe.crossVectors(Rt, kt), e = [Oe.x, Oe.y, Oe.z], Ci(e, te, ee, ie, ve))
        }
        clampPoint(t, e) {
            return e.copy(t).clamp(this.min, this.max)
        }
        distanceToPoint(t) {
            return this.clampPoint(t, ut).distanceTo(t)
        }
        getBoundingSphere(t) {
            return this.isEmpty() ? t.makeEmpty() : (this.getCenter(t.center), t.radius = this.getSize(ut).length() * .5), t
        }
        intersect(t) {
            return this.min.max(t.min), this.max.min(t.max), this.isEmpty() && this.makeEmpty(), this
        }
        union(t) {
            return this.min.min(t.min), this.max.max(t.max), this
        }
        applyMatrix4(t) {
            return this.isEmpty() ? this : (At[0].set(this.min.x, this.min.y, this.min.z).applyMatrix4(t), At[1].set(this.min.x, this.min.y, this.max.z).applyMatrix4(t), At[2].set(this.min.x, this.max.y, this.min.z).applyMatrix4(t), At[3].set(this.min.x, this.max.y, this.max.z).applyMatrix4(t), At[4].set(this.max.x, this.min.y, this.min.z).applyMatrix4(t), At[5].set(this.max.x, this.min.y, this.max.z).applyMatrix4(t), At[6].set(this.max.x, this.max.y, this.min.z).applyMatrix4(t), At[7].set(this.max.x, this.max.y, this.max.z).applyMatrix4(t), this.setFromPoints(At), this)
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
    const At = [new A, new A, new A, new A, new A, new A, new A, new A],
        ut = new A,
        De = new Q,
        te = new A,
        ee = new A,
        ie = new A,
        Rt = new A,
        kt = new A,
        qt = new A,
        _e = new A,
        ve = new A,
        Oe = new A,
        Dt = new A;

    function Ci(f, t, e, i, s) {
        for (let n = 0, r = f.length - 3; n <= r; n += 3) {
            Dt.fromArray(f, n);
            const a = s.x * Math.abs(Dt.x) + s.y * Math.abs(Dt.y) + s.z * Math.abs(Dt.z),
                o = t.dot(Dt),
                c = e.dot(Dt),
                h = i.dot(Dt);
            if (Math.max(-Math.max(o, c, h), Math.min(o, c, h)) > a) return !1
        }
        return !0
    }
    const q = new A,
        We = new Z;
    let fn = 0;
    class pt extends Ie {
        constructor(t, e, i = !1) {
            if (super(), Array.isArray(t)) throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");
            this.isBufferAttribute = !0, Object.defineProperty(this, "id", {
                value: fn++
            }), this.name = "", this.array = t, this.itemSize = e, this.count = t !== void 0 ? t.length / e : 0, this.normalized = i, this.usage = 35044, this.updateRanges = [], this.gpuType = 1015, this.version = 0, this._normalizationScale = t !== void 0 ? pi(t) : void 0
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
        copyAt(t, e, i) {
            t *= this.itemSize, i *= e.itemSize;
            for (let s = 0, n = this.itemSize; s < n; s++) this.array[t + s] = e.array[i + s];
            return this
        }
        copyArray(t) {
            return this.array.set(t), this
        }
        applyMatrix3(t) {
            if (this.itemSize === 2)
                for (let e = 0, i = this.count; e < i; e++) We.fromBufferAttribute(this, e), We.applyMatrix3(t), this.setXY(e, We.x, We.y);
            else if (this.itemSize === 3)
                for (let e = 0, i = this.count; e < i; e++) q.fromBufferAttribute(this, e), q.applyMatrix3(t), this.setXYZ(e, q.x, q.y, q.z);
            return this
        }
        applyMatrix4(t) {
            for (let e = 0, i = this.count; e < i; e++) q.fromBufferAttribute(this, e), q.applyMatrix4(t), this.setXYZ(e, q.x, q.y, q.z);
            return this
        }
        applyNormalMatrix(t) {
            for (let e = 0, i = this.count; e < i; e++) q.fromBufferAttribute(this, e), q.applyNormalMatrix(t), this.setXYZ(e, q.x, q.y, q.z);
            return this
        }
        transformDirection(t) {
            for (let e = 0, i = this.count; e < i; e++) q.fromBufferAttribute(this, e), q.transformDirection(t), this.setXYZ(e, q.x, q.y, q.z);
            return this
        }
        set(t, e = 0) {
            return this.array.set(t, e), this
        }
        getComponent(t, e) {
            let i = this.array[t * this.itemSize + e];
            return this.normalized && (i = this._denormalize(i)), i
        }
        setComponent(t, e, i) {
            return this.normalized && (i = this._normalize(i)), this.array[t * this.itemSize + e] = i, this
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
        setXY(t, e, i) {
            return t *= this.itemSize, this.normalized && (e = this._normalize(e), i = this._normalize(i)), this.array[t + 0] = e, this.array[t + 1] = i, this
        }
        setXYZ(t, e, i, s) {
            return t *= this.itemSize, this.normalized && (e = this._normalize(e), i = this._normalize(i), s = this._normalize(s)), this.array[t + 0] = e, this.array[t + 1] = i, this.array[t + 2] = s, this
        }
        setXYZW(t, e, i, s, n) {
            return t *= this.itemSize, this.normalized && (e = this._normalize(e), i = this._normalize(i), s = this._normalize(s), n = this._normalize(n)), this.array[t + 0] = e, this.array[t + 1] = i, this.array[t + 2] = s, this.array[t + 3] = n, this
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
            return e !== void 0 ? Math.max(t / e, -1) : js(t, this.array)
        }
        _normalize(t) {
            const e = this._normalizationScale;
            return e !== void 0 ? Math.round(t * e) : Ks(t, this.array)
        }
    }
    class dn extends pt {
        constructor(t, e, i) {
            super(new Uint16Array(t), e, i)
        }
    }
    class mn extends pt {
        constructor(t, e, i) {
            super(new Uint32Array(t), e, i)
        }
    }
    class yn extends pt {
        constructor(t, e, i) {
            super(new Float32Array(t), e, i)
        }
    }
    const pn = new Q,
        be = new A,
        Fi = new A;
    class xn {
        constructor(t = new A, e = -1) {
            this.isSphere = !0, this.center = t, this.radius = e
        }
        set(t, e) {
            return this.center.copy(t), this.radius = e, this
        }
        setFromPoints(t, e) {
            const i = this.center;
            e !== void 0 ? i.copy(e) : pn.setFromPoints(t).getCenter(i);
            let s = 0;
            for (let n = 0, r = t.length; n < r; n++) s = Math.max(s, i.distanceToSquared(t[n]));
            return this.radius = Math.sqrt(s), this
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
            const i = this.center.distanceToSquared(t);
            return e.copy(t), i > this.radius * this.radius && (e.sub(this.center).normalize(), e.multiplyScalar(this.radius).add(this.center)), e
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
            be.subVectors(t, this.center);
            const e = be.lengthSq();
            if (e > this.radius * this.radius) {
                const i = Math.sqrt(e),
                    s = (i - this.radius) * .5;
                this.center.addScaledVector(be, s / i), this.radius += s
            }
            return this
        }
        union(t) {
            return t.isEmpty() ? this : this.isEmpty() ? (this.copy(t), this) : (this.center.equals(t.center) === !0 ? this.radius = Math.max(this.radius, t.radius) : (Fi.subVectors(t.center, this.center).setLength(t.radius), this.expandByPoint(be.copy(t.center).add(Fi)), this.expandByPoint(be.copy(t.center).sub(Fi))), this)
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
    let gn = 0;
    const nt = new H,
        Ri = new Ft,
        se = new A,
        et = new Q,
        Me = new Q,
        X = new A;
    class ki extends Ie {
        constructor() {
            super(), this.isBufferGeometry = !0, Object.defineProperty(this, "id", {
                value: gn++
            }), this.uuid = Ve(), this.name = "", this.type = "BufferGeometry", this.index = null, this.indirect = null, this.indirectOffset = 0, this.attributes = {}, this.morphAttributes = {}, this.morphTargetsRelative = !1, this.groups = [], this.boundingBox = null, this.boundingSphere = null, this.drawRange = {
                start: 0,
                count: 1 / 0
            }, this.userData = {}, this._transformed = !1
        }
        getIndex() {
            return this.index
        }
        setIndex(t) {
            return Array.isArray(t) ? this.index = new(Qs(t) ? mn : dn)(t, 1) : this.index = t, this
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
        addGroup(t, e, i = 0) {
            this.groups.push({
                start: t,
                count: e,
                materialIndex: i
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
            const i = this.attributes.normal;
            if (i !== void 0) {
                const n = new zt().getNormalMatrix(t);
                i.applyNormalMatrix(n), i.needsUpdate = !0
            }
            const s = this.attributes.tangent;
            return s !== void 0 && (s.transformDirection(t), s.needsUpdate = !0), this.boundingBox !== null && this.computeBoundingBox(), this.boundingSphere !== null && this.computeBoundingSphere(), this._transformed = !0, this
        }
        applyQuaternion(t) {
            return nt.makeRotationFromQuaternion(t), this.applyMatrix4(nt), this
        }
        rotateX(t) {
            return nt.makeRotationX(t), this.applyMatrix4(nt), this
        }
        rotateY(t) {
            return nt.makeRotationY(t), this.applyMatrix4(nt), this
        }
        rotateZ(t) {
            return nt.makeRotationZ(t), this.applyMatrix4(nt), this
        }
        translate(t, e, i) {
            return nt.makeTranslation(t, e, i), this.applyMatrix4(nt), this
        }
        scale(t, e, i) {
            return nt.makeScale(t, e, i), this.applyMatrix4(nt), this
        }
        lookAt(t) {
            return Ri.lookAt(t), Ri.updateMatrix(), this.applyMatrix4(Ri.matrix), this
        }
        center() {
            return this.computeBoundingBox(), this.boundingBox.getCenter(se).negate(), this.translate(se.x, se.y, se.z), this
        }
        setFromPoints(t) {
            const e = this.getAttribute("position");
            if (e === void 0) {
                const i = [];
                for (let s = 0, n = t.length; s < n; s++) {
                    const r = t[s];
                    i.push(r.x, r.y, r.z || 0)
                }
                this.setAttribute("position", new yn(i, 3))
            } else {
                const i = Math.min(t.length, e.count);
                for (let s = 0; s < i; s++) {
                    const n = t[s];
                    e.setXYZ(s, n.x, n.y, n.z || 0)
                }
                t.length > e.count && yt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."), e.needsUpdate = !0
            }
            return this
        }
        computeBoundingBox() {
            this.boundingBox === null && (this.boundingBox = new Q);
            const t = this.attributes.position,
                e = this.morphAttributes.position;
            if (t && t.isGLBufferAttribute) {
                Lt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.", this), this.boundingBox.set(new A(-1 / 0, -1 / 0, -1 / 0), new A(1 / 0, 1 / 0, 1 / 0));
                return
            }
            if (t !== void 0) {
                if (this.boundingBox.setFromBufferAttribute(t), e)
                    for (let i = 0, s = e.length; i < s; i++) {
                        const n = e[i];
                        et.setFromBufferAttribute(n), this.morphTargetsRelative ? (X.addVectors(this.boundingBox.min, et.min), this.boundingBox.expandByPoint(X), X.addVectors(this.boundingBox.max, et.max), this.boundingBox.expandByPoint(X)) : (this.boundingBox.expandByPoint(et.min), this.boundingBox.expandByPoint(et.max))
                    }
            } else this.boundingBox.makeEmpty();
            (isNaN(this.boundingBox.min.x) || isNaN(this.boundingBox.min.y) || isNaN(this.boundingBox.min.z)) && Lt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.', this)
        }
        computeBoundingSphere() {
            this.boundingSphere === null && (this.boundingSphere = new xn);
            const t = this.attributes.position,
                e = this.morphAttributes.position;
            if (t && t.isGLBufferAttribute) {
                Lt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.", this), this.boundingSphere.set(new A, 1 / 0);
                return
            }
            if (t) {
                const i = this.boundingSphere.center;
                if (et.setFromBufferAttribute(t), e)
                    for (let n = 0, r = e.length; n < r; n++) {
                        const a = e[n];
                        Me.setFromBufferAttribute(a), this.morphTargetsRelative ? (X.addVectors(et.min, Me.min), et.expandByPoint(X), X.addVectors(et.max, Me.max), et.expandByPoint(X)) : (et.expandByPoint(Me.min), et.expandByPoint(Me.max))
                    }
                et.getCenter(i);
                let s = 0;
                for (let n = 0, r = t.count; n < r; n++) X.fromBufferAttribute(t, n), s = Math.max(s, i.distanceToSquared(X));
                if (e)
                    for (let n = 0, r = e.length; n < r; n++) {
                        const a = e[n],
                            o = this.morphTargetsRelative;
                        for (let c = 0, h = a.count; c < h; c++) X.fromBufferAttribute(a, c), o && (se.fromBufferAttribute(t, c), X.add(se)), s = Math.max(s, i.distanceToSquared(X))
                    }
                this.boundingSphere.radius = Math.sqrt(s), isNaN(this.boundingSphere.radius) && Lt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.', this)
            }
        }
        computeTangents() {
            const t = this.index,
                e = this.attributes;
            if (t === null || e.position === void 0 || e.normal === void 0 || e.uv === void 0) {
                Lt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");
                return
            }
            const i = e.position,
                s = e.normal,
                n = e.uv;
            let r = this.getAttribute("tangent");
            (r === void 0 || r.count !== i.count) && (r = new pt(new Float32Array(4 * i.count), 4), this.setAttribute("tangent", r));
            const a = [],
                o = [],
                c = new Uint8Array(i.count);
            for (let T = 0; T < i.count; T++) a[T] = new A, o[T] = new A;
            const h = new A,
                u = new A,
                l = new A,
                d = new Z,
                m = new Z,
                y = new Z,
                z = new A,
                w = new A;

            function p(T, M, E) {
                c[T] = c[M] = c[E] = 1, h.fromBufferAttribute(i, T), u.fromBufferAttribute(i, M), l.fromBufferAttribute(i, E), d.fromBufferAttribute(n, T), m.fromBufferAttribute(n, M), y.fromBufferAttribute(n, E), u.sub(h), l.sub(h), m.sub(d), y.sub(d);
                const S = 1 / (m.x * y.y - y.x * m.y);
                isFinite(S) && (z.copy(u).multiplyScalar(y.y).addScaledVector(l, -m.y).multiplyScalar(S), w.copy(l).multiplyScalar(m.x).addScaledVector(u, -y.x).multiplyScalar(S), a[T].add(z), a[M].add(z), a[E].add(z), o[T].add(w), o[M].add(w), o[E].add(w))
            }
            let g = this.groups;
            g.length === 0 && (g = [{
                start: 0,
                count: t.count
            }]);
            for (let T = 0, M = g.length; T < M; ++T) {
                const E = g[T],
                    S = E.start,
                    C = E.count;
                for (let F = S, R = S + C; F < R; F += 3) p(t.getX(F + 0), t.getX(F + 1), t.getX(F + 2))
            }
            const x = new A,
                _ = new A,
                B = new A,
                b = new A;

            function P(T) {
                B.fromBufferAttribute(s, T), b.copy(B);
                const M = a[T];
                x.copy(M), x.sub(B.multiplyScalar(B.dot(M))).normalize(), _.crossVectors(b, M);
                const S = _.dot(o[T]) < 0 ? -1 : 1;
                r.setXYZW(T, x.x, x.y, x.z, S)
            }
            for (let T = 0, M = i.count; T < M; ++T) c[T] && P(T);
            this._transformed = !0
        }
        computeVertexNormals() {
            const t = this.index,
                e = this.getAttribute("position");
            if (e !== void 0) {
                let i = this.getAttribute("normal");
                if (i === void 0 || i.count !== e.count) i = new pt(new Float32Array(e.count * 3), 3), this.setAttribute("normal", i);
                else
                    for (let l = 0, d = i.count; l < d; l++) i.setXYZ(l, 0, 0, 0);
                const s = new A,
                    n = new A,
                    r = new A,
                    a = new A,
                    o = new A,
                    c = new A,
                    h = new A,
                    u = new A;
                if (t)
                    for (let l = 0, d = t.count; l < d; l += 3) {
                        const m = t.getX(l + 0),
                            y = t.getX(l + 1),
                            z = t.getX(l + 2);
                        s.fromBufferAttribute(e, m), n.fromBufferAttribute(e, y), r.fromBufferAttribute(e, z), h.subVectors(r, n), u.subVectors(s, n), h.cross(u), a.fromBufferAttribute(i, m), o.fromBufferAttribute(i, y), c.fromBufferAttribute(i, z), a.add(h), o.add(h), c.add(h), i.setXYZ(m, a.x, a.y, a.z), i.setXYZ(y, o.x, o.y, o.z), i.setXYZ(z, c.x, c.y, c.z)
                    } else
                        for (let l = 0, d = e.count; l < d; l += 3) s.fromBufferAttribute(e, l + 0), n.fromBufferAttribute(e, l + 1), r.fromBufferAttribute(e, l + 2), h.subVectors(r, n), u.subVectors(s, n), h.cross(u), i.setXYZ(l + 0, h.x, h.y, h.z), i.setXYZ(l + 1, h.x, h.y, h.z), i.setXYZ(l + 2, h.x, h.y, h.z);
                this.normalizeNormals(), i.needsUpdate = !0
            }
        }
        normalizeNormals() {
            const t = this.attributes.normal;
            for (let e = 0, i = t.count; e < i; e++) X.fromBufferAttribute(t, e), X.normalize(), t.setXYZ(e, X.x, X.y, X.z)
        }
        toNonIndexed() {
            function t(a, o) {
                const c = a.array,
                    h = a.itemSize,
                    u = a.normalized,
                    l = new c.constructor(o.length * h);
                let d = 0,
                    m = 0;
                for (let y = 0, z = o.length; y < z; y++) {
                    a.isInterleavedBufferAttribute ? d = o[y] * a.data.stride + a.offset : d = o[y] * h;
                    for (let w = 0; w < h; w++) l[m++] = c[d++]
                }
                return new pt(l, h, u)
            }
            if (this.index === null) return yt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."), this;
            const e = new ki,
                i = this.index.array,
                s = this.attributes;
            for (const a in s) {
                const o = s[a],
                    c = t(o, i);
                e.setAttribute(a, c)
            }
            const n = this.morphAttributes;
            for (const a in n) {
                const o = [],
                    c = n[a];
                for (let h = 0, u = c.length; h < u; h++) {
                    const l = c[h],
                        d = t(l, i);
                    o.push(d)
                }
                e.morphAttributes[a] = o
            }
            e.morphTargetsRelative = this.morphTargetsRelative;
            const r = this.groups;
            for (let a = 0, o = r.length; a < o; a++) {
                const c = r[a];
                e.addGroup(c.start, c.count, c.materialIndex)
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
                const o = this.parameters;
                for (const c in o) o[c] !== void 0 && (t[c] = o[c]);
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
            const i = this.attributes;
            for (const o in i) {
                const c = i[o];
                t.data.attributes[o] = c.toJSON(t.data)
            }
            const s = {};
            let n = !1;
            for (const o in this.morphAttributes) {
                const c = this.morphAttributes[o],
                    h = [];
                for (let u = 0, l = c.length; u < l; u++) {
                    const d = c[u];
                    h.push(d.toJSON(t.data))
                }
                h.length > 0 && (s[o] = h, n = !0)
            }
            n && (t.data.morphAttributes = s, t.data.morphTargetsRelative = this.morphTargetsRelative);
            const r = this.groups;
            r.length > 0 && (t.data.groups = JSON.parse(JSON.stringify(r)));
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
            const i = t.index;
            i !== null && this.setIndex(i.clone());
            const s = t.attributes;
            for (const c in s) {
                const h = s[c];
                this.setAttribute(c, h.clone(e))
            }
            const n = t.morphAttributes;
            for (const c in n) {
                const h = [],
                    u = n[c];
                for (let l = 0, d = u.length; l < d; l++) h.push(u[l].clone(e));
                this.morphAttributes[c] = h
            }
            this.morphTargetsRelative = t.morphTargetsRelative;
            const r = t.groups;
            for (let c = 0, h = r.length; c < h; c++) {
                const u = r[c];
                this.addGroup(u.start, u.count, u.materialIndex)
            }
            const a = t.boundingBox;
            a !== null && (this.boundingBox = a.clone());
            const o = t.boundingSphere;
            return o !== null && (this.boundingSphere = o.clone()), this.drawRange.start = t.drawRange.start, this.drawRange.count = t.drawRange.count, this.userData = t.userData, this._transformed = t._transformed, this
        }
        dispose() {
            this.dispatchEvent({
                type: "dispose"
            })
        }
    }
    const Ui = new A,
        wn = new A,
        zn = new zt;
    class Ts {
        constructor(t = new A(1, 0, 0), e = 0) {
            this.isPlane = !0, this.normal = t, this.constant = e
        }
        set(t, e) {
            return this.normal.copy(t), this.constant = e, this
        }
        setComponents(t, e, i, s) {
            return this.normal.set(t, e, i), this.constant = s, this
        }
        setFromNormalAndCoplanarPoint(t, e) {
            return this.normal.copy(t), this.constant = -e.dot(this.normal), this
        }
        setFromCoplanarPoints(t, e, i) {
            const s = Ui.subVectors(i, e).cross(wn.subVectors(t, e)).normalize();
            return this.setFromNormalAndCoplanarPoint(s, t), this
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
        intersectLine(t, e, i = !0) {
            const s = t.delta(Ui),
                n = this.normal.dot(s);
            if (n === 0) return this.distanceToPoint(t.start) === 0 ? e.copy(t.start) : null;
            const r = -(t.start.dot(this.normal) + this.constant) / n;
            return i === !0 && (r < 0 || r > 1) ? null : e.copy(t.start).addScaledVector(s, r)
        }
        intersectsLine(t) {
            const e = this.distanceToPoint(t.start),
                i = this.distanceToPoint(t.end);
            return e < 0 && i > 0 || i < 0 && e > 0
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
            const i = e || zn.getNormalMatrix(t),
                s = this.coplanarPoint(Ui).applyMatrix4(t),
                n = this.normal.applyMatrix3(i).normalize();
            return this.constant = -s.dot(n), this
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
    const St = new A,
        Ii = new A,
        Xe = new A,
        Ye = new A;
    class _n {
        constructor(t = new A, e = new A(0, 0, -1)) {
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
            return this.origin.copy(this.at(t, St)), this
        }
        closestPointToPoint(t, e) {
            e.subVectors(t, this.origin);
            const i = e.dot(this.direction);
            return i < 0 ? e.copy(this.origin) : e.copy(this.origin).addScaledVector(this.direction, i)
        }
        distanceToPoint(t) {
            return Math.sqrt(this.distanceSqToPoint(t))
        }
        distanceSqToPoint(t) {
            const e = St.subVectors(t, this.origin).dot(this.direction);
            return e < 0 ? this.origin.distanceToSquared(t) : (St.copy(this.origin).addScaledVector(this.direction, e), St.distanceToSquared(t))
        }
        distanceSqToSegment(t, e, i, s) {
            Ii.copy(t).add(e).multiplyScalar(.5), Xe.copy(e).sub(t).normalize(), Ye.copy(this.origin).sub(Ii);
            const n = t.distanceTo(e) * .5,
                r = -this.direction.dot(Xe),
                a = Ye.dot(this.direction),
                o = -Ye.dot(Xe),
                c = Ye.lengthSq(),
                h = Math.abs(1 - r * r);
            let u, l, d, m;
            if (h > 0)
                if (u = r * o - a, l = r * a - o, m = n * h, u >= 0)
                    if (l >= -m)
                        if (l <= m) {
                            const y = 1 / h;
                            u *= y, l *= y, d = u * (u + r * l + 2 * a) + l * (r * u + l + 2 * o) + c
                        } else l = n, u = Math.max(0, -(r * l + a)), d = -u * u + l * (l + 2 * o) + c;
            else l = -n, u = Math.max(0, -(r * l + a)), d = -u * u + l * (l + 2 * o) + c;
            else l <= -m ? (u = Math.max(0, -(-r * n + a)), l = u > 0 ? -n : Math.min(Math.max(-n, -o), n), d = -u * u + l * (l + 2 * o) + c) : l <= m ? (u = 0, l = Math.min(Math.max(-n, -o), n), d = l * (l + 2 * o) + c) : (u = Math.max(0, -(r * n + a)), l = u > 0 ? n : Math.min(Math.max(-n, -o), n), d = -u * u + l * (l + 2 * o) + c);
            else l = r > 0 ? -n : n, u = Math.max(0, -(r * l + a)), d = -u * u + l * (l + 2 * o) + c;
            return i && i.copy(this.origin).addScaledVector(this.direction, u), s && s.copy(Ii).addScaledVector(Xe, l), d
        }
        intersectSphere(t, e) {
            if (t.radius < 0) return null;
            St.subVectors(t.center, this.origin);
            const i = St.dot(this.direction),
                s = St.dot(St) - i * i,
                n = t.radius * t.radius;
            if (s > n) return null;
            const r = Math.sqrt(n - s),
                a = i - r,
                o = i + r;
            return o < 0 ? null : a < 0 ? this.at(o, e) : this.at(a, e)
        }
        intersectsSphere(t) {
            return t.radius < 0 ? !1 : this.distanceSqToPoint(t.center) <= t.radius * t.radius
        }
        distanceToPlane(t) {
            const e = t.normal.dot(this.direction);
            if (e === 0) return t.distanceToPoint(this.origin) === 0 ? 0 : null;
            const i = -(this.origin.dot(t.normal) + t.constant) / e;
            return i >= 0 ? i : null
        }
        intersectPlane(t, e) {
            const i = this.distanceToPlane(t);
            return i === null ? null : this.at(i, e)
        }
        intersectsPlane(t) {
            const e = t.distanceToPoint(this.origin);
            return e === 0 || t.normal.dot(this.direction) * e < 0
        }
        intersectBox(t, e) {
            let i, s, n, r, a, o;
            const c = 1 / this.direction.x,
                h = 1 / this.direction.y,
                u = 1 / this.direction.z,
                l = this.origin;
            return c >= 0 ? (i = (t.min.x - l.x) * c, s = (t.max.x - l.x) * c) : (i = (t.max.x - l.x) * c, s = (t.min.x - l.x) * c), h >= 0 ? (n = (t.min.y - l.y) * h, r = (t.max.y - l.y) * h) : (n = (t.max.y - l.y) * h, r = (t.min.y - l.y) * h), i > r || n > s || ((n > i || isNaN(i)) && (i = n), (r < s || isNaN(s)) && (s = r), u >= 0 ? (a = (t.min.z - l.z) * u, o = (t.max.z - l.z) * u) : (a = (t.max.z - l.z) * u, o = (t.min.z - l.z) * u), i > o || a > s) || ((a > i || i !== i) && (i = a), (o < s || s !== s) && (s = o), s < 0) ? null : this.at(i >= 0 ? i : s, e)
        }
        intersectsBox(t) {
            return this.intersectBox(t, St) !== null
        }
        intersectTriangle(t, e, i, s, n) {
            const r = this.origin,
                a = this.direction,
                o = a.x,
                c = a.y,
                h = a.z,
                u = t.x - r.x,
                l = t.y - r.y,
                d = t.z - r.z,
                m = e.x - r.x,
                y = e.y - r.y,
                z = e.z - r.z,
                w = i.x - r.x,
                p = i.y - r.y,
                g = i.z - r.z,
                x = Math.abs(o),
                _ = Math.abs(c),
                B = Math.abs(h);
            let b, P, T, M, E, S, C, F, R, k, N, $;
            if (x >= _ && x >= B ? (T = o, S = u, R = m, $ = w, o >= 0 ? (b = c, P = h, M = l, E = d, C = y, F = z, k = p, N = g) : (b = h, P = c, M = d, E = l, C = z, F = y, k = g, N = p)) : _ >= B ? (T = c, S = l, R = y, $ = p, c >= 0 ? (b = h, P = o, M = d, E = u, C = z, F = m, k = g, N = w) : (b = o, P = h, M = u, E = d, C = m, F = z, k = w, N = g)) : (T = h, S = d, R = z, $ = g, h >= 0 ? (b = o, P = c, M = u, E = l, C = m, F = y, k = w, N = p) : (b = c, P = o, M = l, E = u, C = y, F = m, k = p, N = w)), T === 0) return null;
            const K = b / T,
                ct = P / T,
                wt = 1 / T,
                xe = M - K * S,
                Re = E - ct * S,
                ds = C - K * R,
                Et = F - ct * R,
                di = k - K * $,
                mi = N - ct * $,
                Xt = di * Et - mi * ds,
                Yt = xe * mi - Re * di,
                Zt = ds * Re - Et * xe;
            if (s) {
                if (Xt < 0 || Yt < 0 || Zt < 0) return null
            } else if ((Xt < 0 || Yt < 0 || Zt < 0) && (Xt > 0 || Yt > 0 || Zt > 0)) return null;
            const ke = Xt + Yt + Zt;
            if (ke === 0) return null;
            const Ht = wt * (Xt * S + Yt * R + Zt * $);
            return (ke > 0 ? Ht < 0 : Ht > 0) ? null : this.at(Ht / ke, n)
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
    const Bs = new A,
        Ze = new A,
        ne = new A,
        re = new A,
        Vi = new A,
        bn = new A,
        Mn = new A;
    class Tt {
        constructor(t = new A, e = new A) {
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
            Bs.subVectors(t, this.start), Ze.subVectors(this.end, this.start);
            const i = Ze.dot(Ze);
            if (i === 0) return 0;
            let n = Ze.dot(Bs) / i;
            return e && (n = U(n, 0, 1)), n
        }
        closestPointToPoint(t, e, i) {
            const s = this.closestPointToPointParameter(t, e);
            return this.delta(i).multiplyScalar(s).add(this.start)
        }
        distanceSqToLine3(t, e = bn, i = Mn) {
            const s = 10000000000000001e-32;
            let n, r;
            const a = this.start,
                o = t.start,
                c = this.end,
                h = t.end;
            ne.subVectors(c, a), re.subVectors(h, o), Vi.subVectors(a, o);
            const u = ne.dot(ne),
                l = re.dot(re),
                d = re.dot(Vi);
            if (u <= s && l <= s) return e.copy(a), i.copy(o), e.distanceToSquared(i);
            if (u <= s) n = 0, r = d / l, r = U(r, 0, 1);
            else {
                const m = ne.dot(Vi);
                if (l <= s) r = 0, n = U(-m / u, 0, 1);
                else {
                    const y = ne.dot(re),
                        z = u * l - y * y;
                    z !== 0 ? n = U((y * d - m * l) / z, 0, 1) : n = 0, r = (y * n + d) / l, r < 0 ? (r = 0, n = U(-m / u, 0, 1)) : r > 1 && (r = 1, n = U((y - m) / u, 0, 1))
                }
            }
            return e.copy(a).addScaledVector(ne, n), i.copy(o).addScaledVector(re, r), e.distanceToSquared(i)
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
            revision: Ue
        }
    })), typeof window < "u" && (window.__THREE__ ? yt("WARNING: Multiple instances of Three.js being imported.") : window.__THREE__ = Ue);
    /**
     * @license
     * Copyright 2010-2026 Three.js Authors
     * SPDX-License-Identifier: MIT
     */
    new zt().set(-1, 0, 0, 0, 1, 0, 0, 0, 1), new zt().set(-1, 0, 0, 0, 1, 0, 0, 0, 1);
    const Ps = 0,
        An = 1,
        Sn = 2,
        Es = 2,
        Li = 1.25,
        Cs = 1,
        it = 6 * 4 + 4 + 4,
        D = it / 4,
        Fs = 65535,
        He = Math.pow(2, -24),
        Ni = Symbol("SKIP_GENERATION"),
        Rs = {
            strategy: Ps,
            maxDepth: 40,
            targetLeafSize: 10,
            useSharedArrayBuffer: !1,
            setBoundingBox: !0,
            onProgress: null,
            indirect: !1,
            verbose: !0,
            range: null,
            [Ni]: !1
        };
    class Bt {
        constructor() {
            this.min = 1 / 0, this.max = -1 / 0
        }
        setFromPointsField(t, e) {
            let i = 1 / 0,
                s = -1 / 0;
            for (let n = 0, r = t.length; n < r; n++) {
                const o = t[n][e];
                i = o < i ? o : i, s = o > s ? o : s
            }
            this.min = i, this.max = s
        }
        setFromPoints(t, e) {
            let i = 1 / 0,
                s = -1 / 0;
            for (let n = 0, r = e.length; n < r; n++) {
                const a = e[n],
                    o = t.dot(a);
                i = o < i ? o : i, s = o > s ? o : s
            }
            this.min = i, this.max = s
        }
        isSeparated(t) {
            return this.min > t.max || t.min > this.max
        }
    }
    Bt.prototype.setFromBox = function() {
        const f = new A;
        return function(e, i) {
            const s = i.min,
                n = i.max;
            let r = 1 / 0,
                a = -1 / 0;
            for (let o = 0; o <= 1; o++)
                for (let c = 0; c <= 1; c++)
                    for (let h = 0; h <= 1; h++) {
                        f.x = s.x * o + n.x * (1 - o), f.y = s.y * c + n.y * (1 - c), f.z = s.z * h + n.z * (1 - h);
                        const u = e.dot(f);
                        r = Math.min(u, r), a = Math.max(u, a)
                    }
            this.min = r, this.max = a
        }
    }();
    const Tn = function() {
            const f = new A,
                t = new A,
                e = new A;
            return function(s, n, r) {
                const a = s.start,
                    o = f,
                    c = n.start,
                    h = t;
                e.subVectors(a, c), f.subVectors(s.end, s.start), t.subVectors(n.end, n.start);
                const u = e.dot(h),
                    l = h.dot(o),
                    d = h.dot(h),
                    m = e.dot(o),
                    z = o.dot(o) * d - l * l;
                let w, p;
                z !== 0 ? w = (u * l - m * d) / z : w = 0, p = (u + w * l) / d, r.x = w, r.y = p
            }
        }(),
        qi = function() {
            const f = new Z,
                t = new A,
                e = new A;
            return function(s, n, r, a) {
                Tn(s, n, f);
                let o = f.x,
                    c = f.y;
                if (o >= 0 && o <= 1 && c >= 0 && c <= 1) {
                    s.at(o, r), n.at(c, a);
                    return
                } else if (o >= 0 && o <= 1) {
                    c < 0 ? n.at(0, a) : n.at(1, a), s.closestPointToPoint(a, !0, r);
                    return
                } else if (c >= 0 && c <= 1) {
                    o < 0 ? s.at(0, r) : s.at(1, r), n.closestPointToPoint(r, !0, a);
                    return
                } else {
                    let h;
                    o < 0 ? h = s.start : h = s.end;
                    let u;
                    c < 0 ? u = n.start : u = n.end;
                    const l = t,
                        d = e;
                    if (s.closestPointToPoint(u, !0, t), n.closestPointToPoint(h, !0, e), l.distanceToSquared(u) <= d.distanceToSquared(h)) {
                        r.copy(l), a.copy(u);
                        return
                    } else {
                        r.copy(h), a.copy(d);
                        return
                    }
                }
            }
        }(),
        Bn = function() {
            const f = new A,
                t = new A,
                e = new Ts,
                i = new Tt;
            return function(n, r) {
                const {
                    radius: a,
                    center: o
                } = n, {
                    a: c,
                    b: h,
                    c: u
                } = r;
                if (i.start = c, i.end = h, i.closestPointToPoint(o, !0, f).distanceTo(o) <= a || (i.start = c, i.end = u, i.closestPointToPoint(o, !0, f).distanceTo(o) <= a) || (i.start = h, i.end = u, i.closestPointToPoint(o, !0, f).distanceTo(o) <= a)) return !0;
                const y = r.getPlane(e);
                if (Math.abs(y.distanceToPoint(o)) <= a) {
                    const w = y.projectPoint(o, t);
                    if (r.containsPoint(w)) return !0
                }
                return !1
            }
        }(),
        Pn = ["x", "y", "z"],
        Pt = 1e-15,
        ks = Pt * Pt;

    function rt(f) {
        return Math.abs(f) < Pt
    }
    class ft extends st {
        constructor(...t) {
            super(...t), this.isExtendedTriangle = !0, this.satAxes = new Array(4).fill().map(() => new A), this.satBounds = new Array(4).fill().map(() => new Bt), this.points = [this.a, this.b, this.c], this.plane = new Ts, this.isDegenerateIntoSegment = !1, this.isDegenerateIntoPoint = !1, this.degenerateSegment = new Tt, this.needsUpdate = !0
        }
        intersectsSphere(t) {
            return Bn(t, this)
        }
        update() {
            const t = this.a,
                e = this.b,
                i = this.c,
                s = this.points,
                n = this.satAxes,
                r = this.satBounds,
                a = n[0],
                o = r[0];
            this.getNormal(a), o.setFromPoints(a, s);
            const c = n[1],
                h = r[1];
            c.subVectors(t, e), h.setFromPoints(c, s);
            const u = n[2],
                l = r[2];
            u.subVectors(e, i), l.setFromPoints(u, s);
            const d = n[3],
                m = r[3];
            d.subVectors(i, t), m.setFromPoints(d, s);
            const y = c.length(),
                z = u.length(),
                w = d.length();
            this.isDegenerateIntoPoint = !1, this.isDegenerateIntoSegment = !1, y < Pt ? z < Pt || w < Pt ? this.isDegenerateIntoPoint = !0 : (this.isDegenerateIntoSegment = !0, this.degenerateSegment.start.copy(t), this.degenerateSegment.end.copy(i)) : z < Pt ? w < Pt ? this.isDegenerateIntoPoint = !0 : (this.isDegenerateIntoSegment = !0, this.degenerateSegment.start.copy(e), this.degenerateSegment.end.copy(t)) : w < Pt && (this.isDegenerateIntoSegment = !0, this.degenerateSegment.start.copy(i), this.degenerateSegment.end.copy(e)), this.plane.setFromNormalAndCoplanarPoint(a, t), this.needsUpdate = !1
        }
    }
    ft.prototype.closestPointToSegment = function() {
        const f = new A,
            t = new A,
            e = new Tt;
        return function(s, n = null, r = null) {
            this.needsUpdate && this.update();
            const {
                start: a,
                end: o
            } = s, c = this.points;
            let h, u = 1 / 0;
            const l = this.plane.distanceToPoint(a),
                d = this.plane.distanceToPoint(o);
            if (l * d < 0 && this.plane.intersectLine(s, f) !== null && this.containsPoint(f)) return n && n.copy(f), r && r.copy(f), 0;
            for (let m = 0; m < 3; m++) {
                const y = (m + 1) % 3;
                e.start.copy(c[m]), e.end.copy(c[y]), qi(e, s, f, t), h = f.distanceToSquared(t), h < u && (u = h, n && n.copy(f), r && r.copy(t))
            }
            return this.closestPointToPoint(a, f), h = a.distanceToSquared(f), h < u && (u = h, n && n.copy(f), r && r.copy(a)), this.closestPointToPoint(o, f), h = o.distanceToSquared(f), h < u && (u = h, n && n.copy(f), r && r.copy(o)), Math.sqrt(u)
        }
    }(), ft.prototype.intersectsTriangle = function() {
        const f = new ft,
            t = new Bt,
            e = new Bt,
            i = new A,
            s = new A,
            n = new A,
            r = new A,
            a = new Tt,
            o = new Tt,
            c = new A,
            h = new Z,
            u = new Z;

        function l(g, x, _, B) {
            const b = i;
            !g.isDegenerateIntoPoint && !g.isDegenerateIntoSegment ? b.copy(g.plane.normal) : b.copy(x.plane.normal);
            const P = g.satBounds,
                T = g.satAxes;
            for (let S = 1; S < 4; S++) {
                const C = P[S],
                    F = T[S];
                if (t.setFromPoints(F, x.points), C.isSeparated(t) || (r.copy(b).cross(F), t.setFromPoints(r, g.points), e.setFromPoints(r, x.points), t.isSeparated(e))) return !1
            }
            const M = x.satBounds,
                E = x.satAxes;
            for (let S = 1; S < 4; S++) {
                const C = M[S],
                    F = E[S];
                if (t.setFromPoints(F, g.points), C.isSeparated(t) || (r.crossVectors(b, F), t.setFromPoints(r, g.points), e.setFromPoints(r, x.points), t.isSeparated(e))) return !1
            }
            return _ && (B || console.warn("ExtendedTriangle.intersectsTriangle: Triangles are coplanar which does not support an output edge. Setting edge to 0, 0, 0."), _.start.set(0, 0, 0), _.end.set(0, 0, 0)), !0
        }

        function d(g, x, _, B, b, P, T, M, E, S, C) {
            let F = T / (T - M);
            S.x = B + (b - B) * F, C.start.subVectors(x, g).multiplyScalar(F).add(g), F = T / (T - E), S.y = B + (P - B) * F, C.end.subVectors(_, g).multiplyScalar(F).add(g)
        }

        function m(g, x, _, B, b, P, T, M, E, S, C) {
            if (b > 0) d(g.c, g.a, g.b, B, x, _, E, T, M, S, C);
            else if (P > 0) d(g.b, g.a, g.c, _, x, B, M, T, E, S, C);
            else if (M * E > 0 || T != 0) d(g.a, g.b, g.c, x, _, B, T, M, E, S, C);
            else if (M != 0) d(g.b, g.a, g.c, _, x, B, M, T, E, S, C);
            else if (E != 0) d(g.c, g.a, g.b, B, x, _, E, T, M, S, C);
            else return !0;
            return !1
        }

        function y(g, x, _, B) {
            const b = x.degenerateSegment,
                P = g.plane.distanceToPoint(b.start),
                T = g.plane.distanceToPoint(b.end);
            return rt(P) ? rt(T) ? l(g, x, _, B) : (_ && (_.start.copy(b.start), _.end.copy(b.start)), g.containsPoint(b.start)) : rt(T) ? (_ && (_.start.copy(b.end), _.end.copy(b.end)), g.containsPoint(b.end)) : g.plane.intersectLine(b, i) != null ? (_ && (_.start.copy(i), _.end.copy(i)), g.containsPoint(i)) : !1
        }

        function z(g, x, _) {
            const B = x.a;
            return rt(g.plane.distanceToPoint(B)) && g.containsPoint(B) ? (_ && (_.start.copy(B), _.end.copy(B)), !0) : !1
        }

        function w(g, x, _) {
            const B = g.degenerateSegment,
                b = x.a;
            return B.closestPointToPoint(b, !0, i), b.distanceToSquared(i) < ks ? (_ && (_.start.copy(b), _.end.copy(b)), !0) : !1
        }

        function p(g, x, _, B) {
            if (g.isDegenerateIntoSegment)
                if (x.isDegenerateIntoSegment) {
                    const b = g.degenerateSegment,
                        P = x.degenerateSegment,
                        T = s,
                        M = n;
                    b.delta(T), P.delta(M);
                    const E = i.subVectors(P.start, b.start),
                        S = T.x * M.y - T.y * M.x;
                    if (rt(S)) return !1;
                    const C = (E.x * M.y - E.y * M.x) / S,
                        F = -(T.x * E.y - T.y * E.x) / S;
                    if (C < 0 || C > 1 || F < 0 || F > 1) return !1;
                    const R = b.start.z + T.z * C,
                        k = P.start.z + M.z * F;
                    return rt(R - k) ? (_ && (_.start.copy(b.start).addScaledVector(T, C), _.end.copy(b.start).addScaledVector(T, C)), !0) : !1
                } else return x.isDegenerateIntoPoint ? w(g, x, _) : y(x, g, _, B);
            else {
                if (g.isDegenerateIntoPoint) return x.isDegenerateIntoPoint ? x.a.distanceToSquared(g.a) < ks ? (_ && (_.start.copy(g.a), _.end.copy(g.a)), !0) : !1 : x.isDegenerateIntoSegment ? w(x, g, _) : z(x, g, _);
                if (x.isDegenerateIntoPoint) return z(g, x, _);
                if (x.isDegenerateIntoSegment) return y(g, x, _, B)
            }
        }
        return function(x, _ = null, B = !1) {
            this.needsUpdate && this.update(), x.isExtendedTriangle ? x.needsUpdate && x.update() : (f.copy(x), f.update(), x = f);
            const b = p(this, x, _, B);
            if (b !== void 0) return b;
            const P = this.plane,
                T = x.plane;
            let M = T.distanceToPoint(this.a),
                E = T.distanceToPoint(this.b),
                S = T.distanceToPoint(this.c);
            rt(M) && (M = 0), rt(E) && (E = 0), rt(S) && (S = 0);
            const C = M * E,
                F = M * S;
            if (C > 0 && F > 0) return !1;
            let R = P.distanceToPoint(x.a),
                k = P.distanceToPoint(x.b),
                N = P.distanceToPoint(x.c);
            rt(R) && (R = 0), rt(k) && (k = 0), rt(N) && (N = 0);
            const $ = R * k,
                K = R * N;
            if ($ > 0 && K > 0) return !1;
            s.copy(P.normal), n.copy(T.normal);
            const ct = s.cross(n);
            let wt = 0,
                xe = Math.abs(ct.x);
            const Re = Math.abs(ct.y);
            Re > xe && (xe = Re, wt = 1), Math.abs(ct.z) > xe && (wt = 2);
            const Et = Pn[wt],
                di = this.a[Et],
                mi = this.b[Et],
                Xt = this.c[Et],
                Yt = x.a[Et],
                Zt = x.b[Et],
                ke = x.c[Et];
            if (m(this, di, mi, Xt, C, F, M, E, S, h, a)) return l(this, x, _, B);
            if (m(x, Yt, Zt, ke, $, K, R, k, N, u, o)) return l(this, x, _, B);
            if (h.y < h.x) {
                const Ht = h.y;
                h.y = h.x, h.x = Ht, c.copy(a.start), a.start.copy(a.end), a.end.copy(c)
            }
            if (u.y < u.x) {
                const Ht = u.y;
                u.y = u.x, u.x = Ht, c.copy(o.start), o.start.copy(o.end), o.end.copy(c)
            }
            return h.y < u.x || u.y < h.x ? !1 : (_ && (u.x > h.x ? _.start.copy(o.start) : _.start.copy(a.start), u.y < h.y ? _.end.copy(o.end) : _.end.copy(a.end)), !0)
        }
    }(), ft.prototype.distanceToPoint = function() {
        const f = new A;
        return function(e) {
            return this.closestPointToPoint(e, f), e.distanceTo(f)
        }
    }(), ft.prototype.distanceToTriangle = function() {
        const f = new A,
            t = new A,
            e = ["a", "b", "c"],
            i = new Tt,
            s = new Tt;
        return function(r, a = null, o = null) {
            const c = a || o ? i : null;
            if (this.intersectsTriangle(r, c, !0)) return (a || o) && (a && c.getCenter(a), o && c.getCenter(o)), 0;
            let h = 1 / 0;
            for (let u = 0; u < 3; u++) {
                let l;
                const d = e[u],
                    m = r[d];
                this.closestPointToPoint(m, f), l = m.distanceToSquared(f), l < h && (h = l, a && a.copy(f), o && o.copy(m));
                const y = this[d];
                r.closestPointToPoint(y, f), l = y.distanceToSquared(f), l < h && (h = l, a && a.copy(y), o && o.copy(f))
            }
            for (let u = 0; u < 3; u++) {
                const l = e[u],
                    d = e[(u + 1) % 3];
                i.set(this[l], this[d]);
                for (let m = 0; m < 3; m++) {
                    const y = e[m],
                        z = e[(m + 1) % 3];
                    s.set(r[y], r[z]), qi(i, s, f, t);
                    const w = f.distanceToSquared(t);
                    w < h && (h = w, a && a.copy(f), o && o.copy(t))
                }
            }
            return Math.sqrt(h)
        }
    }();
    class j {
        constructor(t, e, i) {
            this.isOrientedBox = !0, this.min = new A, this.max = new A, this.matrix = new H, this.invMatrix = new H, this.points = new Array(8).fill().map(() => new A), this.satAxes = new Array(3).fill().map(() => new A), this.satBounds = new Array(3).fill().map(() => new Bt), this.alignedSatBounds = new Array(3).fill().map(() => new Bt), this.needsUpdate = !1, t && this.min.copy(t), e && this.max.copy(e), i && this.matrix.copy(i)
        }
        set(t, e, i) {
            this.min.copy(t), this.max.copy(e), this.matrix.copy(i), this.needsUpdate = !0
        }
        copy(t) {
            this.min.copy(t.min), this.max.copy(t.max), this.matrix.copy(t.matrix), this.needsUpdate = !0
        }
    }
    j.prototype.update = function() {
        return function() {
            const t = this.matrix,
                e = this.min,
                i = this.max,
                s = this.points;
            for (let c = 0; c <= 1; c++)
                for (let h = 0; h <= 1; h++)
                    for (let u = 0; u <= 1; u++) {
                        const l = 1 * c | 2 * h | 4 * u,
                            d = s[l];
                        d.x = c ? i.x : e.x, d.y = h ? i.y : e.y, d.z = u ? i.z : e.z, d.applyMatrix4(t)
                    }
            const n = this.satBounds,
                r = this.satAxes,
                a = s[0];
            for (let c = 0; c < 3; c++) {
                const h = r[c],
                    u = n[c],
                    l = 1 << c,
                    d = s[l];
                h.subVectors(a, d), u.setFromPoints(h, s)
            }
            const o = this.alignedSatBounds;
            o[0].setFromPointsField(s, "x"), o[1].setFromPointsField(s, "y"), o[2].setFromPointsField(s, "z"), this.invMatrix.copy(this.matrix).invert(), this.needsUpdate = !1
        }
    }(), j.prototype.intersectsBox = function() {
        const f = new Bt;
        return function(e) {
            this.needsUpdate && this.update();
            const i = e.min,
                s = e.max,
                n = this.satBounds,
                r = this.satAxes,
                a = this.alignedSatBounds;
            if (f.min = i.x, f.max = s.x, a[0].isSeparated(f) || (f.min = i.y, f.max = s.y, a[1].isSeparated(f)) || (f.min = i.z, f.max = s.z, a[2].isSeparated(f))) return !1;
            for (let o = 0; o < 3; o++) {
                const c = r[o],
                    h = n[o];
                if (f.setFromBox(c, e), h.isSeparated(f)) return !1
            }
            return !0
        }
    }(), j.prototype.intersectsTriangle = function() {
        const f = new ft,
            t = new Array(3),
            e = new Bt,
            i = new Bt,
            s = new A;
        return function(r) {
            this.needsUpdate && this.update(), r.isExtendedTriangle ? r.needsUpdate && r.update() : (f.copy(r), f.update(), r = f);
            const a = this.satBounds,
                o = this.satAxes;
            t[0] = r.a, t[1] = r.b, t[2] = r.c;
            for (let l = 0; l < 3; l++) {
                const d = a[l],
                    m = o[l];
                if (e.setFromPoints(m, t), d.isSeparated(e)) return !1
            }
            const c = r.satBounds,
                h = r.satAxes,
                u = this.points;
            for (let l = 0; l < 3; l++) {
                const d = c[l],
                    m = h[l];
                if (e.setFromPoints(m, u), d.isSeparated(e)) return !1
            }
            for (let l = 0; l < 3; l++) {
                const d = o[l];
                for (let m = 0; m < 4; m++) {
                    const y = h[m];
                    if (s.crossVectors(d, y), e.setFromPoints(s, t), i.setFromPoints(s, u), e.isSeparated(i)) return !1
                }
            }
            return !0
        }
    }(), j.prototype.closestPointToPoint = function() {
        return function(t, e) {
            return this.needsUpdate && this.update(), e.copy(t).applyMatrix4(this.invMatrix).clamp(this.min, this.max).applyMatrix4(this.matrix), e
        }
    }(), j.prototype.distanceToPoint = function() {
        const f = new A;
        return function(e) {
            return this.closestPointToPoint(e, f), e.distanceTo(f)
        }
    }(), j.prototype.distanceToBox = function() {
        const f = ["x", "y", "z"],
            t = new Array(12).fill().map(() => new Tt),
            e = new Array(12).fill().map(() => new Tt),
            i = new A,
            s = new A;
        return function(r, a = 0, o = null, c = null) {
            if (this.needsUpdate && this.update(), this.intersectsBox(r)) return (o || c) && (r.getCenter(s), this.closestPointToPoint(s, i), r.closestPointToPoint(i, s), o && o.copy(i), c && c.copy(s)), 0;
            const h = a * a,
                u = r.min,
                l = r.max,
                d = this.points;
            let m = 1 / 0;
            for (let z = 0; z < 8; z++) {
                const w = d[z];
                s.copy(w).clamp(u, l);
                const p = w.distanceToSquared(s);
                if (p < m && (m = p, o && o.copy(w), c && c.copy(s), p < h)) return Math.sqrt(p)
            }
            let y = 0;
            for (let z = 0; z < 3; z++)
                for (let w = 0; w <= 1; w++)
                    for (let p = 0; p <= 1; p++) {
                        const g = (z + 1) % 3,
                            x = (z + 2) % 3,
                            _ = w << g | p << x,
                            B = 1 << z | w << g | p << x,
                            b = d[_],
                            P = d[B];
                        t[y].set(b, P);
                        const M = f[z],
                            E = f[g],
                            S = f[x],
                            C = e[y],
                            F = C.start,
                            R = C.end;
                        F[M] = u[M], F[E] = w ? u[E] : l[E], F[S] = p ? u[S] : l[S], R[M] = l[M], R[E] = w ? u[E] : l[E], R[S] = p ? u[S] : l[S], y++
                    }
            for (let z = 0; z <= 1; z++)
                for (let w = 0; w <= 1; w++)
                    for (let p = 0; p <= 1; p++) {
                        s.x = z ? l.x : u.x, s.y = w ? l.y : u.y, s.z = p ? l.z : u.z, this.closestPointToPoint(s, i);
                        const g = s.distanceToSquared(i);
                        if (g < m && (m = g, o && o.copy(i), c && c.copy(s), g < h)) return Math.sqrt(g)
                    }
            for (let z = 0; z < 12; z++) {
                const w = t[z];
                for (let p = 0; p < 12; p++) {
                    const g = e[p];
                    qi(w, g, i, s);
                    const x = i.distanceToSquared(s);
                    if (x < m && (m = x, o && o.copy(i), c && c.copy(s), x < h)) return Math.sqrt(x)
                }
            }
            return Math.sqrt(m)
        }
    }();
    class Di {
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
    class En extends Di {
        constructor() {
            super(() => new ft)
        }
    }
    const ot = new En,
        Ae = new A,
        vi = new A;

    function Cn(f, t, e = {}, i = 0, s = 1 / 0) {
        const n = i * i,
            r = s * s;
        let a = 1 / 0,
            o = null;
        if (f.shapecast({
                boundsTraverseOrder: h => (Ae.copy(t).clamp(h.min, h.max), Ae.distanceToSquared(t)),
                intersectsBounds: (h, u, l) => l < a && l < r,
                intersectsTriangle: (h, u) => {
                    h.closestPointToPoint(t, Ae);
                    const l = t.distanceToSquared(Ae);
                    return l < a && (vi.copy(Ae), a = l, o = u), l < n
                }
            }), a === 1 / 0) return null;
        const c = Math.sqrt(a);
        return e.point ? e.point.copy(vi) : e.point = vi.clone(), e.distance = c, e.faceIndex = o, e
    }

    function L(f, t) {
        return t[f + 15] === Fs
    }

    function Y(f, t) {
        return t[f + 6]
    }

    function G(f, t) {
        return t[f + 14]
    }

    function O(f) {
        return f + D
    }

    function W(f, t) {
        const e = t[f + 6];
        return f + e * D
    }

    function Oi(f, t) {
        return t[f + 7]
    }

    function Dr(f) {
        return f
    }
    const $e = parseInt(Ue) >= 169,
        Fn = parseInt(Ue) <= 161,
        vt = new A,
        Ot = new A,
        Wt = new A,
        Je = new Z,
        Ge = new Z,
        Qe = new Z,
        Us = new A,
        Is = new A,
        Vs = new A,
        Se = new A;

    function Rn(f, t, e, i, s, n, r, a) {
        let o;
        if (n === 1 ? o = f.intersectTriangle(i, e, t, !0, s) : o = f.intersectTriangle(t, e, i, n !== 2, s), o === null) return null;
        const c = f.origin.distanceTo(s);
        return c < r || c > a ? null : {
            distance: c,
            point: s.clone()
        }
    }

    function Ls(f, t, e, i, s, n, r, a, o, c, h) {
        vt.fromBufferAttribute(t, n), Ot.fromBufferAttribute(t, r), Wt.fromBufferAttribute(t, a);
        const u = Rn(f, vt, Ot, Wt, Se, o, c, h);
        if (u) {
            if (i) {
                Je.fromBufferAttribute(i, n), Ge.fromBufferAttribute(i, r), Qe.fromBufferAttribute(i, a), u.uv = new Z;
                const d = st.getInterpolation(Se, vt, Ot, Wt, Je, Ge, Qe, u.uv);
                $e || (u.uv = d)
            }
            if (s) {
                Je.fromBufferAttribute(s, n), Ge.fromBufferAttribute(s, r), Qe.fromBufferAttribute(s, a), u.uv1 = new Z;
                const d = st.getInterpolation(Se, vt, Ot, Wt, Je, Ge, Qe, u.uv1);
                $e || (u.uv1 = d), Fn && (u.uv2 = u.uv1)
            }
            if (e) {
                Us.fromBufferAttribute(e, n), Is.fromBufferAttribute(e, r), Vs.fromBufferAttribute(e, a), u.normal = new A;
                const d = st.getInterpolation(Se, vt, Ot, Wt, Us, Is, Vs, u.normal);
                u.normal.dot(f.direction) > 0 && u.normal.multiplyScalar(-1), $e || (u.normal = d)
            }
            const l = {
                a: n,
                b: r,
                c: a,
                normal: new A,
                materialIndex: 0
            };
            if (st.getNormal(vt, Ot, Wt, l.normal), u.face = l, u.faceIndex = n, $e) {
                const d = new A;
                st.getBarycoord(Se, vt, Ot, Wt, d), u.barycoord = d
            }
        }
        return u
    }

    function Ns(f) {
        return f && f.isMaterial ? f.side : f
    }

    function je(f, t, e, i, s, n, r) {
        const a = i * 3;
        let o = a + 0,
            c = a + 1,
            h = a + 2;
        const {
            index: u,
            groups: l
        } = f;
        f.index && (o = u.getX(o), c = u.getX(c), h = u.getX(h));
        const {
            position: d,
            normal: m,
            uv: y,
            uv1: z
        } = f.attributes;
        if (Array.isArray(t)) {
            const w = i * 3;
            for (let p = 0, g = l.length; p < g; p++) {
                const {
                    start: x,
                    count: _,
                    materialIndex: B
                } = l[p];
                if (w >= x && w < x + _) {
                    const b = Ns(t[B]),
                        P = Ls(e, d, m, y, z, o, c, h, b, n, r);
                    if (P)
                        if (P.faceIndex = i, P.face.materialIndex = B, s) s.push(P);
                        else return P
                }
            }
        } else {
            const w = Ns(t),
                p = Ls(e, d, m, y, z, o, c, h, w, n, r);
            if (p)
                if (p.faceIndex = i, p.face.materialIndex = 0, s) s.push(p);
                else return p
        }
        return null
    }

    function v(f, t, e, i) {
        const s = f.a,
            n = f.b,
            r = f.c;
        let a = t,
            o = t + 1,
            c = t + 2;
        e && (a = e.getX(a), o = e.getX(o), c = e.getX(c)), s.x = i.getX(a), s.y = i.getY(a), s.z = i.getZ(a), n.x = i.getX(o), n.y = i.getY(o), n.z = i.getZ(o), r.x = i.getX(c), r.y = i.getY(c), r.z = i.getZ(c)
    }

    function kn(f, t, e, i, s, n, r, a) {
        const {
            geometry: o,
            _indirectBuffer: c
        } = f;
        for (let h = i, u = i + s; h < u; h++) je(o, t, e, h, n, r, a)
    }

    function Un(f, t, e, i, s, n, r) {
        const {
            geometry: a,
            _indirectBuffer: o
        } = f;
        let c = 1 / 0,
            h = null;
        for (let u = i, l = i + s; u < l; u++) {
            let d;
            d = je(a, t, e, u, null, n, r), d && d.distance < c && (h = d, c = d.distance)
        }
        return h
    }

    function In(f, t, e, i, s, n, r) {
        const {
            geometry: a
        } = e, {
            index: o
        } = a, c = a.attributes.position;
        for (let h = f, u = t + f; h < u; h++) {
            let l;
            if (l = h, v(r, l * 3, o, c), r.needsUpdate = !0, i(r, l, s, n)) return !0
        }
        return !1
    }

    function Vn(f, t = null) {
        t && Array.isArray(t) && (t = new Set(t));
        const e = f.geometry,
            i = e.index ? e.index.array : null,
            s = e.attributes.position;
        let n, r, a, o, c = 0;
        const h = f._roots;
        for (let l = 0, d = h.length; l < d; l++) n = h[l], r = new Uint32Array(n), a = new Uint16Array(n), o = new Float32Array(n), u(0, c), c += n.byteLength;

        function u(l, d, m = !1) {
            const y = l * 2;
            if (L(y, a)) {
                const z = Y(l, r),
                    w = G(y, a);
                let p = 1 / 0,
                    g = 1 / 0,
                    x = 1 / 0,
                    _ = -1 / 0,
                    B = -1 / 0,
                    b = -1 / 0;
                for (let P = 3 * z, T = 3 * (z + w); P < T; P++) {
                    let M = i[P];
                    const E = s.getX(M),
                        S = s.getY(M),
                        C = s.getZ(M);
                    E < p && (p = E), E > _ && (_ = E), S < g && (g = S), S > B && (B = S), C < x && (x = C), C > b && (b = C)
                }
                return o[l + 0] !== p || o[l + 1] !== g || o[l + 2] !== x || o[l + 3] !== _ || o[l + 4] !== B || o[l + 5] !== b ? (o[l + 0] = p, o[l + 1] = g, o[l + 2] = x, o[l + 3] = _, o[l + 4] = B, o[l + 5] = b, !0) : !1
            } else {
                const z = O(l),
                    w = W(l, r);
                let p = m,
                    g = !1,
                    x = !1;
                if (t) {
                    if (!p) {
                        const M = z / D + d / it,
                            E = w / D + d / it;
                        g = t.has(M), x = t.has(E), p = !g && !x
                    }
                } else g = !0, x = !0;
                const _ = p || g,
                    B = p || x;
                let b = !1;
                _ && (b = u(z, d, p));
                let P = !1;
                B && (P = u(w, d, p));
                const T = b || P;
                if (T)
                    for (let M = 0; M < 3; M++) {
                        const E = z + M,
                            S = w + M,
                            C = o[E],
                            F = o[E + 3],
                            R = o[S],
                            k = o[S + 3];
                        o[l + M] = C < R ? C : R, o[l + M + 3] = F > k ? F : k
                    }
                return T
            }
        }
    }

    function at(f, t, e, i, s) {
        let n, r, a, o, c, h;
        const u = 1 / e.direction.x,
            l = 1 / e.direction.y,
            d = 1 / e.direction.z,
            m = e.origin.x,
            y = e.origin.y,
            z = e.origin.z;
        let w = t[f],
            p = t[f + 3],
            g = t[f + 1],
            x = t[f + 3 + 1],
            _ = t[f + 2],
            B = t[f + 3 + 2];
        return u >= 0 ? (n = (w - m) * u, r = (p - m) * u) : (n = (p - m) * u, r = (w - m) * u), l >= 0 ? (a = (g - y) * l, o = (x - y) * l) : (a = (x - y) * l, o = (g - y) * l), n > o || a > r || ((a > n || isNaN(n)) && (n = a), (o < r || isNaN(r)) && (r = o), d >= 0 ? (c = (_ - z) * d, h = (B - z) * d) : (c = (B - z) * d, h = (_ - z) * d), n > h || c > r) ? !1 : ((c > n || n !== n) && (n = c), (h < r || r !== r) && (r = h), n <= s && r >= i)
    }
    class Ln {
        constructor() {
            this.float32Array = null, this.uint16Array = null, this.uint32Array = null;
            const t = [];
            let e = null;
            this.setBuffer = i => {
                e && t.push(e), e = i, this.float32Array = new Float32Array(i), this.uint16Array = new Uint16Array(i), this.uint32Array = new Uint32Array(i)
            }, this.clearBuffer = () => {
                e = null, this.float32Array = null, this.uint16Array = null, this.uint32Array = null, t.length !== 0 && this.setBuffer(t.pop())
            }
        }
    }
    const I = new Ln;

    function Nn(f, t, e, i, s, n, r, a) {
        const {
            geometry: o,
            _indirectBuffer: c
        } = f;
        for (let h = i, u = i + s; h < u; h++) {
            let l = c ? c[h] : h;
            je(o, t, e, l, n, r, a)
        }
    }

    function qn(f, t, e, i, s, n, r) {
        const {
            geometry: a,
            _indirectBuffer: o
        } = f;
        let c = 1 / 0,
            h = null;
        for (let u = i, l = i + s; u < l; u++) {
            let d;
            d = je(a, t, e, o ? o[u] : u, null, n, r), d && d.distance < c && (h = d, c = d.distance)
        }
        return h
    }

    function Dn(f, t, e, i, s, n, r) {
        const {
            geometry: a
        } = e, {
            index: o
        } = a, c = a.attributes.position;
        for (let h = f, u = t + f; h < u; h++) {
            let l;
            if (l = e.resolveTriangleIndex(h), v(r, l * 3, o, c), r.needsUpdate = !0, i(r, l, s, n)) return !0
        }
        return !1
    }

    function vn(f, t, e, i, s, n, r) {
        I.setBuffer(f._roots[t]), at(0, I.float32Array, i, n, r) && Wi(0, f, e, i, s, n, r), I.clearBuffer()
    }

    function Wi(f, t, e, i, s, n, r) {
        const {
            float32Array: a,
            uint16Array: o,
            uint32Array: c
        } = I, h = f * 2;
        if (L(h, o)) {
            const l = Y(f, c),
                d = G(h, o);
            kn(t, e, i, l, d, s, n, r)
        } else {
            const l = O(f);
            at(l, a, i, n, r) && Wi(l, t, e, i, s, n, r);
            const d = W(f, c);
            at(d, a, i, n, r) && Wi(d, t, e, i, s, n, r)
        }
    }
    const On = ["x", "y", "z"];

    function Wn(f, t, e, i, s, n) {
        I.setBuffer(f._roots[t]);
        let r = null;
        return at(0, I.float32Array, i, s, n) && (r = Xi(0, f, e, i, s, n)), I.clearBuffer(), r
    }

    function Xi(f, t, e, i, s, n) {
        const {
            float32Array: r,
            uint16Array: a,
            uint32Array: o
        } = I;
        let c = f * 2;
        if (L(c, a)) {
            const u = Y(f, o),
                l = G(c, a);
            return Un(t, e, i, u, l, s, n)
        } else {
            const u = Oi(f, o),
                l = On[u],
                m = i.direction[l] >= 0;
            let y, z;
            m ? (y = O(f), z = W(f, o)) : (y = W(f, o), z = O(f));
            const p = at(y, r, i, s, n) ? Xi(y, t, e, i, s, n) : null;
            if (p) {
                const _ = p.point[l];
                if (m ? _ <= r[z + u] : _ >= r[z + u + 3]) return p
            }
            const x = at(z, r, i, s, n) ? Xi(z, t, e, i, s, n) : null;
            return p && x ? p.distance <= x.distance ? p : x : p || x || null
        }
    }

    function V(f, t, e) {
        return e.min.x = t[f], e.min.y = t[f + 1], e.min.z = t[f + 2], e.max.x = t[f + 3], e.max.y = t[f + 4], e.max.z = t[f + 5], e
    }

    function Yi(f) {
        let t = -1,
            e = -1 / 0;
        for (let i = 0; i < 3; i++) {
            const s = f[i + 3] - f[i];
            s > e && (e = s, t = i)
        }
        return t
    }

    function qs(f, t, e) {
        for (let i = 0; i < 3; i++) {
            const s = t[f + 2 * i],
                n = t[f + 2 * i + 1],
                r = s - n,
                a = s + n;
            r < e[i] && (e[i] = r), a > e[i + 3] && (e[i + 3] = a)
        }
    }

    function Zi(f) {
        const t = f[3] - f[0],
            e = f[4] - f[1],
            i = f[5] - f[2];
        return 2 * (t * e + e * i + i * t)
    }

    function Hi(f) {
        return f.index ? f.index.count : f.attributes.position.count
    }

    function Ke(f) {
        return Hi(f) / 3
    }

    function Xn(f, t = ArrayBuffer) {
        return f > 65535 ? new Uint32Array(new t(4 * f)) : new Uint16Array(new t(2 * f))
    }

    function Yn(f, t) {
        if (!f.index) {
            const e = f.attributes.position.count,
                i = t.useSharedArrayBuffer ? SharedArrayBuffer : ArrayBuffer,
                s = Xn(e, i);
            f.setIndex(new pt(s, 1));
            for (let n = 0; n < e; n++) s[n] = n
        }
    }

    function Zn(f, t, e) {
        const i = Hi(f) / e,
            s = t || f.drawRange,
            n = s.start / e,
            r = (s.start + s.count) / e,
            a = Math.max(0, n),
            o = Math.min(i, r) - a;
        return {
            offset: Math.floor(a),
            count: Math.floor(o)
        }
    }

    function Hn(f, t) {
        return f.groups.map(e => ({
            offset: e.start / t,
            count: e.count / t
        }))
    }

    function Ds(f, t, e) {
        const i = Zn(f, t, e),
            s = Hn(f, e);
        if (!s.length) return [i];
        const n = [],
            r = i.offset,
            a = i.offset + i.count,
            o = Hi(f) / e,
            c = [];
        for (const l of s) {
            const {
                offset: d,
                count: m
            } = l, y = d, z = isFinite(m) ? m : o - d, w = d + z;
            y < a && w > r && (c.push({
                pos: Math.max(r, y),
                isStart: !0
            }), c.push({
                pos: Math.min(a, w),
                isStart: !1
            }))
        }
        c.sort((l, d) => l.pos !== d.pos ? l.pos - d.pos : l.type === "end" ? -1 : 1);
        let h = 0,
            u = null;
        for (const l of c) {
            const d = l.pos;
            h !== 0 && d !== u && n.push({
                offset: u,
                count: d - u
            }), h += l.isStart ? 1 : -1, u = d
        }
        return n
    }
    const ti = new Q,
        oe = new ft,
        ae = new ft,
        Te = new H,
        vs = new j,
        ei = new j;

    function $n(f, t, e, i) {
        I.setBuffer(f._roots[t]);
        const s = $i(0, f, e, i);
        return I.clearBuffer(), s
    }

    function $i(f, t, e, i, s = null) {
        const {
            float32Array: n,
            uint16Array: r,
            uint32Array: a
        } = I;
        let o = f * 2;
        if (s === null && (e.boundingBox || e.computeBoundingBox(), vs.set(e.boundingBox.min, e.boundingBox.max, i), s = vs), L(o, r)) {
            const h = t.geometry,
                u = h.index,
                l = h.attributes.position,
                d = e.index,
                m = e.attributes.position,
                y = Y(f, a),
                z = G(o, r);
            if (Te.copy(i).invert(), e.boundsTree) return V(f, n, ei), ei.matrix.copy(Te), ei.needsUpdate = !0, e.boundsTree.shapecast({
                intersectsBounds: p => ei.intersectsBox(p),
                intersectsTriangle: p => {
                    p.a.applyMatrix4(i), p.b.applyMatrix4(i), p.c.applyMatrix4(i), p.needsUpdate = !0;
                    for (let g = y * 3, x = (z + y) * 3; g < x; g += 3)
                        if (v(ae, g, u, l), ae.needsUpdate = !0, p.intersectsTriangle(ae)) return !0;
                    return !1
                }
            });
            {
                const w = Ke(e);
                for (let p = y * 3, g = (z + y) * 3; p < g; p += 3) {
                    v(oe, p, u, l), oe.a.applyMatrix4(Te), oe.b.applyMatrix4(Te), oe.c.applyMatrix4(Te), oe.needsUpdate = !0;
                    for (let x = 0, _ = w * 3; x < _; x += 3)
                        if (v(ae, x, d, m), ae.needsUpdate = !0, oe.intersectsTriangle(ae)) return !0
                }
            }
        } else {
            const h = O(f),
                u = W(f, a);
            return V(h, n, ti), !!(s.intersectsBox(ti) && $i(h, t, e, i, s) || (V(u, n, ti), s.intersectsBox(ti) && $i(u, t, e, i, s)))
        }
    }
    const ii = new H,
        Ji = new j,
        Be = new j,
        Jn = new A,
        Gn = new A,
        Qn = new A,
        jn = new A;

    function Kn(f, t, e, i = {}, s = {}, n = 0, r = 1 / 0) {
        t.boundingBox || t.computeBoundingBox(), Ji.set(t.boundingBox.min, t.boundingBox.max, e), Ji.needsUpdate = !0;
        const a = f.geometry,
            o = a.attributes.position,
            c = a.index,
            h = t.attributes.position,
            u = t.index,
            l = ot.getPrimitive(),
            d = ot.getPrimitive();
        let m = Jn,
            y = Gn,
            z = null,
            w = null;
        s && (z = Qn, w = jn);
        let p = 1 / 0,
            g = null,
            x = null;
        return ii.copy(e).invert(), Be.matrix.copy(ii), f.shapecast({
            boundsTraverseOrder: _ => Ji.distanceToBox(_),
            intersectsBounds: (_, B, b) => b < p && b < r ? (B && (Be.min.copy(_.min), Be.max.copy(_.max), Be.needsUpdate = !0), !0) : !1,
            intersectsRange: (_, B) => {
                if (t.boundsTree) return t.boundsTree.shapecast({
                    boundsTraverseOrder: P => Be.distanceToBox(P),
                    intersectsBounds: (P, T, M) => M < p && M < r,
                    intersectsRange: (P, T) => {
                        for (let M = P, E = P + T; M < E; M++) {
                            v(d, 3 * M, u, h), d.a.applyMatrix4(e), d.b.applyMatrix4(e), d.c.applyMatrix4(e), d.needsUpdate = !0;
                            for (let S = _, C = _ + B; S < C; S++) {
                                v(l, 3 * S, c, o), l.needsUpdate = !0;
                                const F = l.distanceToTriangle(d, m, z);
                                if (F < p && (y.copy(m), w && w.copy(z), p = F, g = S, x = M), F < n) return !0
                            }
                        }
                    }
                });
                {
                    const b = Ke(t);
                    for (let P = 0, T = b; P < T; P++) {
                        v(d, 3 * P, u, h), d.a.applyMatrix4(e), d.b.applyMatrix4(e), d.c.applyMatrix4(e), d.needsUpdate = !0;
                        for (let M = _, E = _ + B; M < E; M++) {
                            v(l, 3 * M, c, o), l.needsUpdate = !0;
                            const S = l.distanceToTriangle(d, m, z);
                            if (S < p && (y.copy(m), w && w.copy(z), p = S, g = M, x = P), S < n) return !0
                        }
                    }
                }
            }
        }), ot.releasePrimitive(l), ot.releasePrimitive(d), p === 1 / 0 ? null : (i.point ? i.point.copy(y) : i.point = y.clone(), i.distance = p, i.faceIndex = g, s && (s.point ? s.point.copy(w) : s.point = w.clone(), s.point.applyMatrix4(ii), y.applyMatrix4(ii), s.distance = y.sub(s.point).length(), s.faceIndex = x), i)
    }

    function tr(f, t = null) {
        t && Array.isArray(t) && (t = new Set(t));
        const e = f.geometry,
            i = e.index ? e.index.array : null,
            s = e.attributes.position;
        let n, r, a, o, c = 0;
        const h = f._roots;
        for (let l = 0, d = h.length; l < d; l++) n = h[l], r = new Uint32Array(n), a = new Uint16Array(n), o = new Float32Array(n), u(0, c), c += n.byteLength;

        function u(l, d, m = !1) {
            const y = l * 2;
            if (L(y, a)) {
                const z = Y(l, r),
                    w = G(y, a);
                let p = 1 / 0,
                    g = 1 / 0,
                    x = 1 / 0,
                    _ = -1 / 0,
                    B = -1 / 0,
                    b = -1 / 0;
                for (let P = z, T = z + w; P < T; P++) {
                    const M = 3 * f.resolveTriangleIndex(P);
                    for (let E = 0; E < 3; E++) {
                        let S = M + E;
                        S = i ? i[S] : S;
                        const C = s.getX(S),
                            F = s.getY(S),
                            R = s.getZ(S);
                        C < p && (p = C), C > _ && (_ = C), F < g && (g = F), F > B && (B = F), R < x && (x = R), R > b && (b = R)
                    }
                }
                return o[l + 0] !== p || o[l + 1] !== g || o[l + 2] !== x || o[l + 3] !== _ || o[l + 4] !== B || o[l + 5] !== b ? (o[l + 0] = p, o[l + 1] = g, o[l + 2] = x, o[l + 3] = _, o[l + 4] = B, o[l + 5] = b, !0) : !1
            } else {
                const z = O(l),
                    w = W(l, r);
                let p = m,
                    g = !1,
                    x = !1;
                if (t) {
                    if (!p) {
                        const M = z / D + d / it,
                            E = w / D + d / it;
                        g = t.has(M), x = t.has(E), p = !g && !x
                    }
                } else g = !0, x = !0;
                const _ = p || g,
                    B = p || x;
                let b = !1;
                _ && (b = u(z, d, p));
                let P = !1;
                B && (P = u(w, d, p));
                const T = b || P;
                if (T)
                    for (let M = 0; M < 3; M++) {
                        const E = z + M,
                            S = w + M,
                            C = o[E],
                            F = o[E + 3],
                            R = o[S],
                            k = o[S + 3];
                        o[l + M] = C < R ? C : R, o[l + M + 3] = F > k ? F : k
                    }
                return T
            }
        }
    }

    function er(f, t, e, i, s, n, r) {
        I.setBuffer(f._roots[t]), at(0, I.float32Array, i, n, r) && Gi(0, f, e, i, s, n, r), I.clearBuffer()
    }

    function Gi(f, t, e, i, s, n, r) {
        const {
            float32Array: a,
            uint16Array: o,
            uint32Array: c
        } = I, h = f * 2;
        if (L(h, o)) {
            const l = Y(f, c),
                d = G(h, o);
            Nn(t, e, i, l, d, s, n, r)
        } else {
            const l = O(f);
            at(l, a, i, n, r) && Gi(l, t, e, i, s, n, r);
            const d = W(f, c);
            at(d, a, i, n, r) && Gi(d, t, e, i, s, n, r)
        }
    }
    const ir = ["x", "y", "z"];

    function sr(f, t, e, i, s, n) {
        I.setBuffer(f._roots[t]);
        let r = null;
        return at(0, I.float32Array, i, s, n) && (r = Qi(0, f, e, i, s, n)), I.clearBuffer(), r
    }

    function Qi(f, t, e, i, s, n) {
        const {
            float32Array: r,
            uint16Array: a,
            uint32Array: o
        } = I;
        let c = f * 2;
        if (L(c, a)) {
            const u = Y(f, o),
                l = G(c, a);
            return qn(t, e, i, u, l, s, n)
        } else {
            const u = Oi(f, o),
                l = ir[u],
                m = i.direction[l] >= 0;
            let y, z;
            m ? (y = O(f), z = W(f, o)) : (y = W(f, o), z = O(f));
            const p = at(y, r, i, s, n) ? Qi(y, t, e, i, s, n) : null;
            if (p) {
                const _ = p.point[l];
                if (m ? _ <= r[z + u] : _ >= r[z + u + 3]) return p
            }
            const x = at(z, r, i, s, n) ? Qi(z, t, e, i, s, n) : null;
            return p && x ? p.distance <= x.distance ? p : x : p || x || null
        }
    }
    const si = new Q,
        ce = new ft,
        he = new ft,
        Pe = new H,
        Os = new j,
        ni = new j;

    function nr(f, t, e, i) {
        I.setBuffer(f._roots[t]);
        const s = ji(0, f, e, i);
        return I.clearBuffer(), s
    }

    function ji(f, t, e, i, s = null) {
        const {
            float32Array: n,
            uint16Array: r,
            uint32Array: a
        } = I;
        let o = f * 2;
        if (s === null && (e.boundingBox || e.computeBoundingBox(), Os.set(e.boundingBox.min, e.boundingBox.max, i), s = Os), L(o, r)) {
            const h = t.geometry,
                u = h.index,
                l = h.attributes.position,
                d = e.index,
                m = e.attributes.position,
                y = Y(f, a),
                z = G(o, r);
            if (Pe.copy(i).invert(), e.boundsTree) return V(f, n, ni), ni.matrix.copy(Pe), ni.needsUpdate = !0, e.boundsTree.shapecast({
                intersectsBounds: p => ni.intersectsBox(p),
                intersectsTriangle: p => {
                    p.a.applyMatrix4(i), p.b.applyMatrix4(i), p.c.applyMatrix4(i), p.needsUpdate = !0;
                    for (let g = y, x = z + y; g < x; g++)
                        if (v(he, 3 * t.resolveTriangleIndex(g), u, l), he.needsUpdate = !0, p.intersectsTriangle(he)) return !0;
                    return !1
                }
            });
            {
                const w = Ke(e);
                for (let p = y, g = z + y; p < g; p++) {
                    const x = t.resolveTriangleIndex(p);
                    v(ce, 3 * x, u, l), ce.a.applyMatrix4(Pe), ce.b.applyMatrix4(Pe), ce.c.applyMatrix4(Pe), ce.needsUpdate = !0;
                    for (let _ = 0, B = w * 3; _ < B; _ += 3)
                        if (v(he, _, d, m), he.needsUpdate = !0, ce.intersectsTriangle(he)) return !0
                }
            }
        } else {
            const h = O(f),
                u = W(f, a);
            return V(h, n, si), !!(s.intersectsBox(si) && ji(h, t, e, i, s) || (V(u, n, si), s.intersectsBox(si) && ji(u, t, e, i, s)))
        }
    }
    const ri = new H,
        Ki = new j,
        Ee = new j,
        rr = new A,
        or = new A,
        ar = new A,
        cr = new A;

    function hr(f, t, e, i = {}, s = {}, n = 0, r = 1 / 0) {
        t.boundingBox || t.computeBoundingBox(), Ki.set(t.boundingBox.min, t.boundingBox.max, e), Ki.needsUpdate = !0;
        const a = f.geometry,
            o = a.attributes.position,
            c = a.index,
            h = t.attributes.position,
            u = t.index,
            l = ot.getPrimitive(),
            d = ot.getPrimitive();
        let m = rr,
            y = or,
            z = null,
            w = null;
        s && (z = ar, w = cr);
        let p = 1 / 0,
            g = null,
            x = null;
        return ri.copy(e).invert(), Ee.matrix.copy(ri), f.shapecast({
            boundsTraverseOrder: _ => Ki.distanceToBox(_),
            intersectsBounds: (_, B, b) => b < p && b < r ? (B && (Ee.min.copy(_.min), Ee.max.copy(_.max), Ee.needsUpdate = !0), !0) : !1,
            intersectsRange: (_, B) => {
                if (t.boundsTree) {
                    const b = t.boundsTree;
                    return b.shapecast({
                        boundsTraverseOrder: P => Ee.distanceToBox(P),
                        intersectsBounds: (P, T, M) => M < p && M < r,
                        intersectsRange: (P, T) => {
                            for (let M = P, E = P + T; M < E; M++) {
                                const S = b.resolveTriangleIndex(M);
                                v(d, 3 * S, u, h), d.a.applyMatrix4(e), d.b.applyMatrix4(e), d.c.applyMatrix4(e), d.needsUpdate = !0;
                                for (let C = _, F = _ + B; C < F; C++) {
                                    const R = f.resolveTriangleIndex(C);
                                    v(l, 3 * R, c, o), l.needsUpdate = !0;
                                    const k = l.distanceToTriangle(d, m, z);
                                    if (k < p && (y.copy(m), w && w.copy(z), p = k, g = C, x = M), k < n) return !0
                                }
                            }
                        }
                    })
                } else {
                    const b = Ke(t);
                    for (let P = 0, T = b; P < T; P++) {
                        v(d, 3 * P, u, h), d.a.applyMatrix4(e), d.b.applyMatrix4(e), d.c.applyMatrix4(e), d.needsUpdate = !0;
                        for (let M = _, E = _ + B; M < E; M++) {
                            const S = f.resolveTriangleIndex(M);
                            v(l, 3 * S, c, o), l.needsUpdate = !0;
                            const C = l.distanceToTriangle(d, m, z);
                            if (C < p && (y.copy(m), w && w.copy(z), p = C, g = M, x = P), C < n) return !0
                        }
                    }
                }
            }
        }), ot.releasePrimitive(l), ot.releasePrimitive(d), p === 1 / 0 ? null : (i.point ? i.point.copy(y) : i.point = y.clone(), i.distance = p, i.faceIndex = g, s && (s.point ? s.point.copy(w) : s.point = w.clone(), s.point.applyMatrix4(ri), y.applyMatrix4(ri), s.distance = y.sub(s.point).length(), s.faceIndex = x), i)
    }

    function Ws(f, t, e) {
        return f === null ? null : (f.point.applyMatrix4(t.matrixWorld), f.distance = f.point.distanceTo(e.ray.origin), f.object = t, f)
    }

    function lr() {
        return typeof SharedArrayBuffer < "u"
    }

    function ts(f, t, e, i, s) {
        let n = 1 / 0,
            r = 1 / 0,
            a = 1 / 0,
            o = -1 / 0,
            c = -1 / 0,
            h = -1 / 0,
            u = 1 / 0,
            l = 1 / 0,
            d = 1 / 0,
            m = -1 / 0,
            y = -1 / 0,
            z = -1 / 0;
        const w = f.offset || 0;
        for (let p = (t - w) * 6, g = (t + e - w) * 6; p < g; p += 6) {
            const x = f[p + 0],
                _ = f[p + 1],
                B = x - _,
                b = x + _;
            B < n && (n = B), b > o && (o = b), x < u && (u = x), x > m && (m = x);
            const P = f[p + 2],
                T = f[p + 3],
                M = P - T,
                E = P + T;
            M < r && (r = M), E > c && (c = E), P < l && (l = P), P > y && (y = P);
            const S = f[p + 4],
                C = f[p + 5],
                F = S - C,
                R = S + C;
            F < a && (a = F), R > h && (h = R), S < d && (d = S), S > z && (z = S)
        }
        i[0] = n, i[1] = r, i[2] = a, i[3] = o, i[4] = c, i[5] = h, s[0] = u, s[1] = l, s[2] = d, s[3] = m, s[4] = y, s[5] = z
    }
    const xt = 8,
        es = 8,
        is = new Int32Array(xt),
        gt = new Float32Array(xt * 6),
        le = new Float32Array(xt * 6),
        dt = new Float32Array(6),
        oi = new Float32Array(6),
        Ut = new Int32Array(es),
        Xs = new Float32Array(es * 6);

    function ur(f, t, e, i) {
        for (let s = 0; s < 3; s++) {
            const n = t[f + 2 * s],
                r = t[f + 2 * s + 1],
                a = n - r,
                o = n + r;
            a < e[i + s] && (e[i + s] = a), o > e[i + s + 3] && (e[i + s + 3] = o)
        }
    }

    function Ys(f, t) {
        const e = f[t + 3] - f[t],
            i = f[t + 4] - f[t + 1],
            s = f[t + 5] - f[t + 2];
        return 2 * (e * i + i * s + s * e)
    }

    function fr(f, t, e, i, s, n) {
        let r = -1,
            a = 0;
        if (n === Ps) r = Yi(t), r !== -1 && (a = (t[r] + t[r + 3]) / 2);
        else if (n === An) r = Yi(f), r !== -1 && (a = dr(e, i, s, r));
        else if (n === Sn) {
            const o = Zi(f);
            let c = Li * s;
            const h = e.offset || 0,
                u = (i - h) * 6,
                l = (i + s - h) * 6;
            for (let d = 0; d < 3; d++) {
                const m = t[d],
                    w = (t[d + 3] - m) / xt;
                if (s < es) {
                    for (let p = 0; p < s; p++) {
                        const g = u + p * 6,
                            x = e[g + 2 * d];
                        let _ = p;
                        for (; _ > 0 && e[Ut[_ - 1] + 2 * d] > x;) Ut[_] = Ut[_ - 1], _--;
                        Ut[_] = g
                    }
                    for (let p = 0; p < 3; p++) dt[p] = 1 / 0, dt[p + 3] = -1 / 0, oi[p] = 1 / 0, oi[p + 3] = -1 / 0;
                    for (let p = s - 1; p >= 0; p--) qs(Ut[p], e, oi), Xs.set(oi, p * 6);
                    for (let p = 0; p < s - 1; p++) {
                        qs(Ut[p], e, dt);
                        const g = e[Ut[p + 1] + 2 * d];
                        if (e[Ut[p] + 2 * d] === g) continue;
                        const x = p + 1,
                            _ = s - x,
                            B = Zi(dt) / o,
                            b = Ys(Xs, x * 6) / o,
                            P = Cs + Li * (B * x + b * _);
                        P < c && (r = d, c = P, a = g)
                    }
                } else {
                    for (let x = 0; x < xt; x++) {
                        is[x] = 0;
                        for (let _ = 0; _ < 3; _++) gt[x * 6 + _] = 1 / 0, gt[x * 6 + _ + 3] = -1 / 0
                    }
                    for (let x = u; x < l; x += 6) {
                        let b = ~~((e[x + 2 * d] - m) / w);
                        b >= xt && (b = xt - 1), is[b]++, ur(x, e, gt, b * 6)
                    }
                    const p = (xt - 1) * 6;
                    for (let x = 0; x < 6; x++) le[p + x] = gt[p + x];
                    for (let x = xt - 2; x >= 0; x--) {
                        const _ = x * 6,
                            B = _ + 6;
                        for (let b = 0; b < 3; b++) le[_ + b] = Math.min(gt[_ + b], le[B + b]), le[_ + b + 3] = Math.max(gt[_ + b + 3], le[B + b + 3])
                    }
                    let g = 0;
                    for (let x = 0; x < xt - 1; x++) {
                        const _ = x * 6,
                            B = is[x];
                        if (B !== 0)
                            for (let E = 0; E < 3; E++) g === 0 ? (dt[E] = gt[_ + E], dt[E + 3] = gt[_ + E + 3]) : (dt[E] = Math.min(dt[E], gt[_ + E]), dt[E + 3] = Math.max(dt[E + 3], gt[_ + E + 3]));
                        g += B;
                        let b = 0,
                            P = 0;
                        g !== 0 && (b = Zi(dt) / o);
                        const T = s - g;
                        T !== 0 && (P = Ys(le, _ + 6) / o);
                        const M = Cs + Li * (b * g + P * T);
                        M < c && (r = d, c = M, a = m + w + x * w)
                    }
                }
            }
        } else console.warn(`BVH: Invalid build strategy value ${n} used.`);
        return {
            axis: r,
            pos: a
        }
    }

    function dr(f, t, e, i) {
        let s = 0;
        const n = f.offset;
        for (let r = t, a = t + e; r < a; r++) s += f[(r - n) * 6 + i * 2];
        return s / e
    }

    function mr(f, t, e, i, s, n) {
        let r = i,
            a = i + s - 1;
        const o = n.pos,
            c = n.axis * 2,
            h = e.offset || 0;
        for (;;) {
            for (; r <= a && e[(r - h) * 6 + c] < o;) r++;
            for (; r <= a && e[(a - h) * 6 + c] >= o;) a--;
            if (r < a) {
                for (let u = 0; u < t; u++) {
                    let l = f[r * t + u];
                    f[r * t + u] = f[a * t + u], f[a * t + u] = l
                }
                for (let u = 0; u < 6; u++) {
                    const l = r - h,
                        d = a - h,
                        m = e[l * 6 + u];
                    e[l * 6 + u] = e[d * 6 + u], e[d * 6 + u] = m
                }
                r++, a--
            } else return r
        }
    }
    const yr = Math.pow(2, 32),
        ue = new Float32Array(6),
        ai = new Float32Array(6);

    function pr(f, t, e, i, s, n) {
        const {
            maxDepth: r,
            verbose: a,
            targetLeafSize: o,
            _strictLeafSize: c = 1 / 0,
            strategy: h,
            onProgress: u,
            useSharedArrayBuffer: l = !1
        } = s, d = f.primitiveBuffer, m = f.primitiveBufferStride, y = l ? SharedArrayBuffer : ArrayBuffer, z = new y(it * Math.max(1, 2 * Math.ceil(i) - 1)), w = new Float32Array(z), p = new Uint32Array(z), g = new Uint16Array(z);
        let x = 0,
            _ = !1;
        return ts(t, e, i, ue, ai), P(e, i, 0), z.slice(0, x * it);

        function B(T) {
            u && u((T - n.offset) / n.count)
        }

        function b(T, M, E) {
            const S = T * 2;
            p[T + 6] = M, g[S + 14] = E, g[S + 15] = Fs, B(M + E)
        }

        function P(T, M, E) {
            const S = x++,
                C = S * D;
            w.set(ue, C), !_ && E >= r && (_ = !0, a && console.warn(`BVH: Max depth of ${r} reached when generating BVH. Consider increasing maxDepth.`));
            const F = M > c;
            if (M <= o && !F || E >= r) {
                b(C, T, M);
                return
            }
            const R = fr(ue, ai, t, T, M, h);
            let k = R.axis === -1 ? -1 : mr(d, m, t, T, M, R);
            if (R.axis === -1 || k === T || k === T + M) {
                if (!F) {
                    b(C, T, M);
                    return
                }
                R.axis = Math.max(0, Yi(ue)), k = T + Math.max(1, Math.floor(M / 2))
            }
            p[C + 7] = R.axis;
            const N = k - T;
            ts(t, T, N, ue, ai), P(T, N, E + 1);
            const $ = x - S;
            if ($ > yr) throw new Error("MeshBVH: Cannot store relative child node offset greater than 32 bits.");
            p[C + 6] = $;
            const K = M - N;
            ts(t, k, K, ue, ai), P(k, K, E + 1)
        }
    }

    function xr(f, t) {
        const e = f.getRootRanges(t.range),
            i = e[0],
            s = e[e.length - 1],
            n = {
                offset: i.offset,
                count: s.offset + s.count - i.offset
            },
            r = new Float32Array(6 * n.count);
        r.offset = n.offset, f.computePrimitiveBounds(n.offset, n.count, r), f._roots = e.map(a => pr(f, r, a.offset, a.count, t, n))
    }
    let It, fe;
    const de = [],
        ci = new Di(() => new Q);

    function gr(f, t, e, i, s, n) {
        It = ci.getPrimitive(), fe = ci.getPrimitive(), de.push(It, fe), I.setBuffer(f._roots[t]);
        const r = ss(0, f.geometry, e, i, s, n);
        I.clearBuffer(), ci.releasePrimitive(It), ci.releasePrimitive(fe), de.pop(), de.pop();
        const a = de.length;
        return a > 0 && (fe = de[a - 1], It = de[a - 2]), r
    }

    function ss(f, t, e, i, s = null, n = 0, r = 0) {
        const {
            float32Array: a,
            uint16Array: o,
            uint32Array: c
        } = I;
        let h = f * 2;
        if (L(h, o)) {
            const l = Y(f, c),
                d = G(h, o);
            return V(f, a, It), i(l, d, !1, r, n + f / D, It)
        } else {
            let M = function(S) {
                    const {
                        uint16Array: C,
                        uint32Array: F
                    } = I;
                    let R = S * 2;
                    for (; !L(R, C);) S = O(S), R = S * 2;
                    return Y(S, F)
                },
                E = function(S) {
                    const {
                        uint16Array: C,
                        uint32Array: F
                    } = I;
                    let R = S * 2;
                    for (; !L(R, C);) S = W(S, F), R = S * 2;
                    return Y(S, F) + G(R, C)
                };
            const l = O(f),
                d = W(f, c);
            let m = l,
                y = d,
                z, w, p, g;
            if (s && (p = It, g = fe, V(m, a, p), V(y, a, g), z = s(p), w = s(g), w < z)) {
                m = d, y = l;
                const S = z;
                z = w, w = S, p = g
            }
            p || (p = It, V(m, a, p));
            const x = L(m * 2, o),
                _ = e(p, x, z, r + 1, n + m / D);
            let B;
            if (_ === Es) {
                const S = M(m),
                    F = E(m) - S;
                B = i(S, F, !0, r + 1, n + m / D, p)
            } else B = _ && ss(m, t, e, i, s, n, r + 1);
            if (B) return !0;
            g = fe, V(y, a, g);
            const b = L(y * 2, o),
                P = e(g, b, w, r + 1, n + y / D);
            let T;
            if (P === Es) {
                const S = M(y),
                    F = E(y) - S;
                T = i(S, F, !0, r + 1, n + y / D, g)
            } else T = P && ss(y, t, e, i, s, n, r + 1);
            return !!T
        }
    }
    const Ce = new I.constructor,
        hi = new I.constructor,
        Vt = new Di(() => new Q),
        me = new Q,
        ye = new Q,
        ns = new Q,
        rs = new Q;
    let os = !1;

    function wr(f, t, e, i) {
        if (os) throw new Error("MeshBVH: Recursive calls to bvhcast not supported.");
        os = !0;
        const s = f._roots,
            n = t._roots;
        let r, a = 0,
            o = 0;
        const c = new H().copy(e).invert();
        for (let h = 0, u = s.length; h < u; h++) {
            Ce.setBuffer(s[h]), o = 0;
            const l = Vt.getPrimitive();
            V(0, Ce.float32Array, l), l.applyMatrix4(c);
            for (let d = 0, m = n.length; d < m && (hi.setBuffer(n[d]), r = mt(0, 0, e, c, i, a, o, 0, 0, l), hi.clearBuffer(), o += n[d].byteLength / it, !r); d++);
            if (Vt.releasePrimitive(l), Ce.clearBuffer(), a += s[h].byteLength / it, r) break
        }
        return os = !1, r
    }

    function mt(f, t, e, i, s, n = 0, r = 0, a = 0, o = 0, c = null, h = !1) {
        let u, l;
        h ? (u = hi, l = Ce) : (u = Ce, l = hi);
        const d = u.float32Array,
            m = u.uint32Array,
            y = u.uint16Array,
            z = l.float32Array,
            w = l.uint32Array,
            p = l.uint16Array,
            g = f * 2,
            x = t * 2,
            _ = L(g, y),
            B = L(x, p);
        let b = !1;
        if (B && _) h ? b = s(Y(t, w), G(t * 2, p), Y(f, m), G(f * 2, y), o, r + t / D, a, n + f / D) : b = s(Y(f, m), G(f * 2, y), Y(t, w), G(t * 2, p), a, n + f / D, o, r + t / D);
        else if (B) {
            const P = Vt.getPrimitive();
            V(t, z, P), P.applyMatrix4(e);
            const T = O(f),
                M = W(f, m);
            V(T, d, me), V(M, d, ye);
            const E = P.intersectsBox(me),
                S = P.intersectsBox(ye);
            b = E && mt(t, T, i, e, s, r, n, o, a + 1, P, !h) || S && mt(t, M, i, e, s, r, n, o, a + 1, P, !h), Vt.releasePrimitive(P)
        } else {
            const P = O(t),
                T = W(t, w);
            V(P, z, ns), V(T, z, rs);
            const M = c.intersectsBox(ns),
                E = c.intersectsBox(rs);
            if (M && E) b = mt(f, P, e, i, s, n, r, a, o + 1, c, h) || mt(f, T, e, i, s, n, r, a, o + 1, c, h);
            else if (M)
                if (_) b = mt(f, P, e, i, s, n, r, a, o + 1, c, h);
                else {
                    const S = Vt.getPrimitive();
                    S.copy(ns).applyMatrix4(e);
                    const C = O(f),
                        F = W(f, m);
                    V(C, d, me), V(F, d, ye);
                    const R = S.intersectsBox(me),
                        k = S.intersectsBox(ye);
                    b = R && mt(P, C, i, e, s, r, n, o, a + 1, S, !h) || k && mt(P, F, i, e, s, r, n, o, a + 1, S, !h), Vt.releasePrimitive(S)
                }
            else if (E)
                if (_) b = mt(f, T, e, i, s, n, r, a, o + 1, c, h);
                else {
                    const S = Vt.getPrimitive();
                    S.copy(rs).applyMatrix4(e);
                    const C = O(f),
                        F = W(f, m);
                    V(C, d, me), V(F, d, ye);
                    const R = S.intersectsBox(me),
                        k = S.intersectsBox(ye);
                    b = R && mt(T, C, i, e, s, r, n, o, a + 1, S, !h) || k && mt(T, F, i, e, s, r, n, o, a + 1, S, !h), Vt.releasePrimitive(S)
                }
        }
        return b
    }
    const as = new class {
            constructor() {
                let f = null,
                    t = null,
                    e = null,
                    i = !1;
                this.root = null, this.buffer = null, this.uint32Array = null, this.uint16Array = null, this.setBVH = (n, r) => {
                    if (i) throw new Error("BVHTraversalHelper: cannot call setBVH during an active traversal.");
                    this.root = r, this.buffer = f = n._roots[r], this.uint16Array = e = new Uint16Array(f), this.uint32Array = t = new Uint32Array(f)
                }, this.reset = () => {
                    this.root = null, this.buffer = f = null, this.uint16Array = e = null, this.uint32Array = t = null
                }, this.getRangeStart = n => {
                    let r = n * 2;
                    for (; !L(r, e);) n = O(n), r = n * 2;
                    return Y(n, t)
                }, this.getRangeEnd = n => {
                    let r = n * 2;
                    for (; !L(r, e);) n = W(n, t), r = n * 2;
                    return Y(n, t) + G(r, e)
                };
                const s = (n, r, a) => {
                    const o = r * 2,
                        c = L(o, e);
                    if (!n(a, c, r) && !c) {
                        const u = O(r),
                            l = W(r, t);
                        s(n, u, a + 1), s(n, l, a + 1)
                    }
                };
                this.traverseBuffer = n => {
                    if (i) throw new Error("BVHTraversalHelper: cannot start a traversal during an active traversal.");
                    i = !0;
                    try {
                        s(n, 0, 0)
                    } finally {
                        i = !1
                    }
                }, this.traverse = n => {
                    this.traverseBuffer((r, a, o) => {
                        if (a) {
                            const c = o * 2,
                                h = t[o + 6],
                                u = e[c + 14];
                            return n(r, a, new Float32Array(f, o * 4, 6), h, u)
                        } else {
                            const c = Oi(o, t);
                            return n(r, a, new Float32Array(f, o * 4, 6), c)
                        }
                    })
                }
            }
        },
        Zs = new Q,
        pe = new Float32Array(6);
    class zr {
        constructor() {
            this._roots = null, this.primitiveBuffer = null, this.primitiveBufferStride = null
        }
        init(t) {
            t = {
                ...Rs,
                ...t
            }, "maxLeafSize" in t && (console.warn('BVH: "maxLeafSize" option has been deprecated. Use "targetLeafSize", instead.'), t = {
                ...t,
                targetLeafSize: t.maxLeafSize
            }), xr(this, t)
        }
        getRootRanges() {
            throw new Error("BVH: getRootRanges() not implemented")
        }
        writePrimitiveBounds() {
            throw new Error("BVH: writePrimitiveBounds() not implemented")
        }
        writePrimitiveRangeBounds(t, e, i, s) {
            let n = 1 / 0,
                r = 1 / 0,
                a = 1 / 0,
                o = -1 / 0,
                c = -1 / 0,
                h = -1 / 0;
            for (let u = t, l = t + e; u < l; u++) {
                this.writePrimitiveBounds(u, pe, 0);
                const [d, m, y, z, w, p] = pe;
                d < n && (n = d), z > o && (o = z), m < r && (r = m), w > c && (c = w), y < a && (a = y), p > h && (h = p)
            }
            return i[s + 0] = n, i[s + 1] = r, i[s + 2] = a, i[s + 3] = o, i[s + 4] = c, i[s + 5] = h, i
        }
        computePrimitiveBounds(t, e, i) {
            const s = i.offset || 0;
            for (let n = t, r = t + e; n < r; n++) {
                this.writePrimitiveBounds(n, pe, 0);
                const [a, o, c, h, u, l] = pe, d = (a + h) / 2, m = (o + u) / 2, y = (c + l) / 2, z = (h - a) / 2, w = (u - o) / 2, p = (l - c) / 2, g = (n - s) * 6;
                i[g + 0] = d, i[g + 1] = z + (Math.abs(d) + z) * He, i[g + 2] = m, i[g + 3] = w + (Math.abs(m) + w) * He, i[g + 4] = y, i[g + 5] = p + (Math.abs(y) + p) * He
            }
            return i
        }
        shiftPrimitiveOffsets(t) {
            const e = this._indirectBuffer;
            if (e)
                for (let i = 0, s = e.length; i < s; i++) e[i] += t;
            else {
                const i = this._roots;
                for (let s = 0; s < i.length; s++) {
                    const n = i[s],
                        r = new Uint32Array(n),
                        a = new Uint16Array(n),
                        o = n.byteLength / it;
                    for (let c = 0; c < o; c++) {
                        const h = D * c,
                            u = 2 * h;
                        L(u, a) && (r[h + 6] += t)
                    }
                }
            }
        }
        traverse(t, e = 0) {
            as.setBVH(this, e), as.traverse(t), as.reset()
        }
        refit() {
            const t = this._roots;
            for (let e = 0, i = t.length; e < i; e++) {
                const s = t[e],
                    n = new Uint32Array(s),
                    r = new Uint16Array(s),
                    a = new Float32Array(s),
                    o = s.byteLength / it;
                for (let c = o - 1; c >= 0; c--) {
                    const h = c * D,
                        u = h * 2;
                    if (L(u, r)) {
                        const d = Y(h, n),
                            m = G(u, r);
                        this.writePrimitiveRangeBounds(d, m, pe, 0), a.set(pe, h)
                    } else {
                        const d = O(h),
                            m = W(h, n);
                        for (let y = 0; y < 3; y++) {
                            const z = a[d + y],
                                w = a[d + y + 3],
                                p = a[m + y],
                                g = a[m + y + 3];
                            a[h + y] = z < p ? z : p, a[h + y + 3] = w > g ? w : g
                        }
                    }
                }
            }
        }
        getBoundingBox(t) {
            return t.makeEmpty(), this._roots.forEach(i => {
                V(0, new Float32Array(i), Zs), t.union(Zs)
            }), t
        }
        shapecast(t) {
            let {
                boundsTraverseOrder: e,
                intersectsBounds: i,
                intersectsRange: s,
                intersectsPrimitive: n,
                scratchPrimitive: r,
                iterate: a
            } = t;
            if (s && n) {
                const u = s;
                s = (l, d, m, y, z) => u(l, d, m, y, z) ? !0 : a(l, d, this, n, m, y, r)
            } else s || (n ? s = (u, l, d, m) => a(u, l, this, n, d, m, r) : s = (u, l, d) => d);
            let o = !1,
                c = 0;
            const h = this._roots;
            for (let u = 0, l = h.length; u < l; u++) {
                const d = h[u];
                if (o = gr(this, u, i, s, e, c), o) break;
                c += d.byteLength / it
            }
            return o
        }
        bvhcast(t, e, i) {
            let {
                intersectsRanges: s
            } = i;
            return wr(this, t, e, s)
        }
    }

    function _r(f, t) {
        const e = f[f.length - 1],
            i = e.offset + e.count > 2 ** 16,
            s = f.reduce((c, h) => c + h.count, 0),
            n = i ? 4 : 2,
            r = t ? new SharedArrayBuffer(s * n) : new ArrayBuffer(s * n),
            a = i ? new Uint32Array(r) : new Uint16Array(r);
        let o = 0;
        for (let c = 0; c < f.length; c++) {
            const {
                offset: h,
                count: u
            } = f[c];
            for (let l = 0; l < u; l++) a[o + l] = h + l;
            o += u
        }
        return a
    }
    class br extends zr {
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
            if (e.useSharedArrayBuffer && !lr()) throw new Error("BVH: SharedArrayBuffer is not available.");
            super(), this.geometry = t, this.resolvePrimitiveIndex = e.indirect ? i => this._indirectBuffer[i] : i => i, this.primitiveBuffer = null, this.primitiveBufferStride = null, this._indirectBuffer = null, e = {
                ...Rs,
                ...e
            }, e[Ni] || this.init(e)
        }
        init(t) {
            const {
                geometry: e,
                primitiveStride: i
            } = this;
            if (t.indirect) {
                const s = Ds(e, t.range, i),
                    n = _r(s, t.useSharedArrayBuffer);
                this._indirectBuffer = n
            } else Yn(e, t);
            super.init(t), !e.boundingBox && t.setBoundingBox && (e.boundingBox = this.getBoundingBox(new Q))
        }
        getRootRanges(t) {
            return this.indirect ? [{
                offset: 0,
                count: this._indirectBuffer.length
            }] : Ds(this.geometry, t, this.primitiveStride)
        }
        raycastObject3D() {
            throw new Error("BVH: raycastObject3D() not implemented")
        }
    }
    const li = new j,
        ui = new _n,
        Hs = new A,
        $s = new H,
        Js = new A,
        cs = ["getX", "getY", "getZ"];
    class Fe extends br {
        static serialize(t, e = {}) {
            e = {
                cloneBuffers: !0,
                ...e
            };
            const i = t.geometry,
                s = t._roots,
                n = t._indirectBuffer,
                r = i.getIndex(),
                a = {
                    version: 1,
                    roots: null,
                    index: null,
                    indirectBuffer: null
                };
            return e.cloneBuffers ? (a.roots = s.map(o => o.slice()), a.index = r ? r.array.slice() : null, a.indirectBuffer = n ? n.slice() : null) : (a.roots = s, a.index = r ? r.array : null, a.indirectBuffer = n), a
        }
        static deserialize(t, e, i = {}) {
            i = {
                setIndex: !0,
                indirect: !!t.indirectBuffer,
                ...i
            };
            const {
                index: s,
                roots: n,
                indirectBuffer: r
            } = t;
            t.version || (console.warn("MeshBVH.deserialize: Serialization format has been changed and will be fixed up. It is recommended to regenerate any stored serialized data."), o(n));
            const a = new Fe(e, {
                ...i,
                [Ni]: !0
            });
            if (a._roots = n, a._indirectBuffer = r || null, i.setIndex) {
                const c = e.getIndex();
                if (c === null) {
                    const h = new pt(t.index, 1, !1);
                    e.setIndex(h)
                } else c.array !== s && (c.array.set(s), c.needsUpdate = !0)
            }
            return a;

            function o(c) {
                for (let h = 0; h < c.length; h++) {
                    const u = c[h],
                        l = new Uint32Array(u),
                        d = new Uint16Array(u);
                    for (let m = 0, y = u.byteLength / it; m < y; m++) {
                        const z = D * m,
                            w = 2 * z;
                        L(w, d) || (l[z + 6] = l[z + 6] / D - m)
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
        writePrimitiveBounds(t, e, i) {
            const s = this.geometry,
                n = this._indirectBuffer,
                r = s.attributes.position,
                a = s.index ? s.index.array : null,
                c = (n ? n[t] : t) * 3;
            let h = c + 0,
                u = c + 1,
                l = c + 2;
            a && (h = a[h], u = a[u], l = a[l]);
            for (let d = 0; d < 3; d++) {
                const m = r[cs[d]](h),
                    y = r[cs[d]](u),
                    z = r[cs[d]](l);
                let w = m;
                y < w && (w = y), z < w && (w = z);
                let p = m;
                y > p && (p = y), z > p && (p = z), e[i + d] = w, e[i + d + 3] = p
            }
            return e
        }
        computePrimitiveBounds(t, e, i) {
            const s = this.geometry,
                n = this._indirectBuffer,
                r = s.attributes.position,
                a = s.index ? s.index.array : null,
                o = r.normalized;
            if (t < 0 || e + t - i.offset > i.length / 6) throw new Error("MeshBVH: compute triangle bounds range is invalid.");
            const c = r.array,
                h = r.offset || 0;
            let u = 3;
            r.isInterleavedBufferAttribute && (u = r.data.stride);
            const l = ["getX", "getY", "getZ"],
                d = i.offset;
            for (let m = t, y = t + e; m < y; m++) {
                const w = (n ? n[m] : m) * 3,
                    p = (m - d) * 6;
                let g = w + 0,
                    x = w + 1,
                    _ = w + 2;
                a && (g = a[g], x = a[x], _ = a[_]), o || (g = g * u + h, x = x * u + h, _ = _ * u + h);
                for (let B = 0; B < 3; B++) {
                    let b, P, T;
                    o ? (b = r[l[B]](g), P = r[l[B]](x), T = r[l[B]](_)) : (b = c[g + B], P = c[x + B], T = c[_ + B]);
                    let M = b;
                    P < M && (M = P), T < M && (M = T);
                    let E = b;
                    P > E && (E = P), T > E && (E = T);
                    const S = (E - M) / 2,
                        C = B * 2;
                    i[p + C + 0] = M + S, i[p + C + 1] = S + (Math.abs(M) + S) * He
                }
            }
            return i
        }
        raycastObject3D(t, e, i = []) {
            const {
                material: s
            } = t;
            if (s === void 0) return;
            $s.copy(t.matrixWorld).invert(), ui.copy(e.ray).applyMatrix4($s), Js.setFromMatrixScale(t.matrixWorld), Hs.copy(ui.direction).multiply(Js);
            const n = Hs.length(),
                r = e.near / n,
                a = e.far / n;
            if (e.firstHitOnly === !0) {
                let o = this.raycastFirst(ui, s, r, a);
                o = Ws(o, t, e), o && i.push(o)
            } else {
                const o = this.raycast(ui, s, r, a);
                for (let c = 0, h = o.length; c < h; c++) {
                    const u = Ws(o[c], t, e);
                    u && i.push(u)
                }
            }
            return i
        }
        refit(t = null) {
            return (this.indirect ? tr : Vn)(this, t)
        }
        raycast(t, e = 0, i = 0, s = 1 / 0) {
            const n = this._roots,
                r = [],
                a = this.indirect ? er : vn;
            for (let o = 0, c = n.length; o < c; o++) a(this, o, e, t, r, i, s);
            return r
        }
        raycastFirst(t, e = 0, i = 0, s = 1 / 0) {
            const n = this._roots;
            let r = null;
            const a = this.indirect ? sr : Wn;
            for (let o = 0, c = n.length; o < c; o++) {
                const h = a(this, o, e, t, i, s);
                h != null && (r == null || h.distance < r.distance) && (r = h)
            }
            return r
        }
        intersectsGeometry(t, e) {
            let i = !1;
            const s = this._roots,
                n = this.indirect ? nr : $n;
            for (let r = 0, a = s.length; r < a && (i = n(this, r, t, e), !i); r++);
            return i
        }
        shapecast(t) {
            const e = ot.getPrimitive(),
                i = super.shapecast({
                    ...t,
                    intersectsPrimitive: t.intersectsTriangle,
                    scratchPrimitive: e,
                    iterate: this.indirect ? Dn : In
                });
            return ot.releasePrimitive(e), i
        }
        bvhcast(t, e, i) {
            let {
                intersectsRanges: s,
                intersectsTriangles: n
            } = i;
            const r = ot.getPrimitive(),
                a = this.geometry.index,
                o = this.geometry.attributes.position,
                c = this.indirect ? m => {
                    const y = this.resolveTriangleIndex(m);
                    v(r, y * 3, a, o)
                } : m => {
                    v(r, m * 3, a, o)
                },
                h = ot.getPrimitive(),
                u = t.geometry.index,
                l = t.geometry.attributes.position,
                d = t.indirect ? m => {
                    const y = t.resolveTriangleIndex(m);
                    v(h, y * 3, u, l)
                } : m => {
                    v(h, m * 3, u, l)
                };
            if (n) {
                if (!(t instanceof Fe)) throw new Error('MeshBVH: "intersectsTriangles" callback can only be used with another MeshBVH.');
                const m = (y, z, w, p, g, x, _, B) => {
                    for (let b = w, P = w + p; b < P; b++) {
                        d(b), h.a.applyMatrix4(e), h.b.applyMatrix4(e), h.c.applyMatrix4(e), h.needsUpdate = !0;
                        for (let T = y, M = y + z; T < M; T++)
                            if (c(T), r.needsUpdate = !0, n(r, h, T, b, g, x, _, B)) return !0
                    }
                    return !1
                };
                if (s) {
                    const y = s;
                    s = function(z, w, p, g, x, _, B, b) {
                        return y(z, w, p, g, x, _, B, b) ? !0 : m(z, w, p, g, x, _, B, b)
                    }
                } else s = m
            }
            return super.bvhcast(t, e, {
                intersectsRanges: s
            })
        }
        intersectsBox(t, e) {
            return li.set(t.min, t.max, e), li.needsUpdate = !0, this.shapecast({
                intersectsBounds: i => li.intersectsBox(i),
                intersectsTriangle: i => li.intersectsTriangle(i)
            })
        }
        intersectsSphere(t) {
            return this.shapecast({
                intersectsBounds: e => t.intersectsBox(e),
                intersectsTriangle: e => e.intersectsSphere(t)
            })
        }
        closestPointToGeometry(t, e, i = {}, s = {}, n = 0, r = 1 / 0) {
            return (this.indirect ? hr : Kn)(this, t, e, i, s, n, r)
        }
        closestPointToPoint(t, e = {}, i = 0, s = 1 / 0) {
            return Cn(this, t, e, i, s)
        }
    }
    self.onmessage = ({
        data: f
    }) => {
        let t = -1;

        function e(r) {
            r = Math.min(r, 1);
            const a = performance.now();
            a - t >= 10 && r !== 1 && (self.postMessage({
                error: null,
                serialized: null,
                position: null,
                progress: r
            }), t = a)
        }
        const {
            index: i,
            position: s,
            options: n
        } = f;
        try {
            const r = new ki;
            if (r.setAttribute("position", new pt(s, 3, !1)), i && r.setIndex(new pt(i, 1, !1)), n.includedProgressCallback && (n.onProgress = e), n.groups) {
                const h = n.groups;
                for (const u in h) {
                    const l = h[u];
                    r.addGroup(l.start, l.count, l.materialIndex)
                }
            }
            const a = new Fe(r, n),
                o = Fe.serialize(a, {
                    copyIndexBuffer: !1
                });
            let c = [s.buffer, ...o.roots];
            o.index && c.push(o.index.buffer), c = c.filter(h => typeof SharedArrayBuffer > "u" || !(h instanceof SharedArrayBuffer)), a._indirectBuffer && c.push(o.indirectBuffer.buffer), self.postMessage({
                error: null,
                serialized: o,
                position: s,
                progress: 1
            }, c)
        } catch (r) {
            self.postMessage({
                error: r,
                serialized: null,
                position: null,
                progress: 1
            })
        }
    }
})();