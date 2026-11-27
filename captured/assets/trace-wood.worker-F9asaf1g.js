(function() {
    "use strict";
    /**
     * @license
     * Copyright 2010-2026 Three.js Authors
     * SPDX-License-Identifier: MIT
     */
    const te = "187",
        ye = "";

    function pe(y) {
        for (let t = y.length - 1; t >= 0; --t)
            if (y[t] >= 65535) return !0;
        return !1
    }

    function ee(y) {
        return document.createElementNS("http://www.w3.org/1999/xhtml", y)
    }
    const ie = {};

    function se(y) {
        const t = y[0];
        if (typeof t == "string" && t.startsWith("TSL:")) {
            const e = y[1];
            e && e.isStackTrace ? y[0] += " " + e.getLocation() : y[1] = 'Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'
        }
        return y
    }

    function G(...y) {
        y = se(y);
        const t = "THREE." + y.shift();
        {
            const e = y[0];
            e && e.isStackTrace ? console.warn(e.getError(t)) : console.warn(t, ...y)
        }
    }

    function nt(...y) {
        y = se(y);
        const t = "THREE." + y.shift();
        {
            const e = y[0];
            e && e.isStackTrace ? console.error(e.getError(t)) : console.error(t, ...y)
        }
    }

    function Nt(...y) {
        const t = y.join(" ");
        t in ie || (ie[t] = !0, G(...y))
    }
    class Bt {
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
                for (let n = 0, h = s.length; n < h; n++) s[n].call(this, t);
                t.target = null
            }
        }
    }
    const q = ["00", "01", "02", "03", "04", "05", "06", "07", "08", "09", "0a", "0b", "0c", "0d", "0e", "0f", "10", "11", "12", "13", "14", "15", "16", "17", "18", "19", "1a", "1b", "1c", "1d", "1e", "1f", "20", "21", "22", "23", "24", "25", "26", "27", "28", "29", "2a", "2b", "2c", "2d", "2e", "2f", "30", "31", "32", "33", "34", "35", "36", "37", "38", "39", "3a", "3b", "3c", "3d", "3e", "3f", "40", "41", "42", "43", "44", "45", "46", "47", "48", "49", "4a", "4b", "4c", "4d", "4e", "4f", "50", "51", "52", "53", "54", "55", "56", "57", "58", "59", "5a", "5b", "5c", "5d", "5e", "5f", "60", "61", "62", "63", "64", "65", "66", "67", "68", "69", "6a", "6b", "6c", "6d", "6e", "6f", "70", "71", "72", "73", "74", "75", "76", "77", "78", "79", "7a", "7b", "7c", "7d", "7e", "7f", "80", "81", "82", "83", "84", "85", "86", "87", "88", "89", "8a", "8b", "8c", "8d", "8e", "8f", "90", "91", "92", "93", "94", "95", "96", "97", "98", "99", "9a", "9b", "9c", "9d", "9e", "9f", "a0", "a1", "a2", "a3", "a4", "a5", "a6", "a7", "a8", "a9", "aa", "ab", "ac", "ad", "ae", "af", "b0", "b1", "b2", "b3", "b4", "b5", "b6", "b7", "b8", "b9", "ba", "bb", "bc", "bd", "be", "bf", "c0", "c1", "c2", "c3", "c4", "c5", "c6", "c7", "c8", "c9", "ca", "cb", "cc", "cd", "ce", "cf", "d0", "d1", "d2", "d3", "d4", "d5", "d6", "d7", "d8", "d9", "da", "db", "dc", "dd", "de", "df", "e0", "e1", "e2", "e3", "e4", "e5", "e6", "e7", "e8", "e9", "ea", "eb", "ec", "ed", "ee", "ef", "f0", "f1", "f2", "f3", "f4", "f5", "f6", "f7", "f8", "f9", "fa", "fb", "fc", "fd", "fe", "ff"];

    function kt() {
        const y = Math.random() * 4294967295 | 0,
            t = Math.random() * 4294967295 | 0,
            e = Math.random() * 4294967295 | 0,
            i = Math.random() * 4294967295 | 0;
        return (q[y & 255] + q[y >> 8 & 255] + q[y >> 16 & 255] + q[y >> 24 & 255] + "-" + q[t & 255] + q[t >> 8 & 255] + "-" + q[t >> 16 & 15 | 64] + q[t >> 24 & 255] + "-" + q[e & 63 | 128] + q[e >> 8 & 255] + "-" + q[e >> 16 & 255] + q[e >> 24 & 255] + q[i & 255] + q[i >> 8 & 255] + q[i >> 16 & 255] + q[i >> 24 & 255]).toLowerCase()
    }

    function O(y, t, e) {
        return Math.max(t, Math.min(e, y))
    }

    function Wt(y) {
        switch (y.constructor) {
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

    function xe(y, t) {
        if (t.constructor === Float32Array) return y;
        const e = Wt(t);
        if (e === void 0) throw new Error("THREE.MathUtils: Invalid component type.");
        return Math.max(y / e, -1)
    }

    function fe(y, t) {
        if (t.constructor === Float32Array) return y;
        const e = Wt(t);
        if (e === void 0) throw new Error("THREE.MathUtils: Invalid component type.");
        return Math.round(y * e)
    }
    const jt = class jt {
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
            return this.x = O(this.x, t.x, e.x), this.y = O(this.y, t.y, e.y), this
        }
        clampScalar(t, e) {
            return this.x = O(this.x, t, e), this.y = O(this.y, t, e), this
        }
        clampLength(t, e) {
            const i = this.length();
            return this.divideScalar(i || 1).multiplyScalar(O(i, t, e))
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
            return Math.acos(O(i, -1, 1))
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
                h = this.y - t.y;
            return this.x = n * i - h * s + t.x, this.y = n * s + h * i + t.y, this
        }
        random() {
            return this.x = Math.random(), this.y = Math.random(), this
        }*[Symbol.iterator]() {
            yield this.x, yield this.y
        }
    };
    jt.prototype.isVector2 = !0;
    let J = jt;
    class gt {
        constructor(t = 0, e = 0, i = 0, s = 1) {
            this.isQuaternion = !0, this._x = t, this._y = e, this._z = i, this._w = s
        }
        static slerpFlat(t, e, i, s, n, h, a) {
            let o = i[s + 0],
                r = i[s + 1],
                u = i[s + 2],
                l = i[s + 3],
                d = n[h + 0],
                c = n[h + 1],
                m = n[h + 2],
                p = n[h + 3];
            if (l !== p || o !== d || r !== c || u !== m) {
                let b = o * d + r * c + u * m + l * p;
                b < 0 && (d = -d, c = -c, m = -m, p = -p, b = -b);
                let g = 1 - a;
                if (b < .9995) {
                    const k = Math.acos(b),
                        R = Math.sin(k);
                    g = Math.sin(g * k) / R, a = Math.sin(a * k) / R, o = o * g + d * a, r = r * g + c * a, u = u * g + m * a, l = l * g + p * a
                } else {
                    o = o * g + d * a, r = r * g + c * a, u = u * g + m * a, l = l * g + p * a;
                    const k = 1 / Math.sqrt(o * o + r * r + u * u + l * l);
                    o *= k, r *= k, u *= k, l *= k
                }
            }
            t[e] = o, t[e + 1] = r, t[e + 2] = u, t[e + 3] = l
        }
        static multiplyQuaternionsFlat(t, e, i, s, n, h) {
            const a = i[s],
                o = i[s + 1],
                r = i[s + 2],
                u = i[s + 3],
                l = n[h],
                d = n[h + 1],
                c = n[h + 2],
                m = n[h + 3];
            return t[e] = a * m + u * l + o * c - r * d, t[e + 1] = o * m + u * d + r * l - a * c, t[e + 2] = r * m + u * c + a * d - o * l, t[e + 3] = u * m - a * l - o * d - r * c, t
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
                h = t._order,
                a = Math.cos,
                o = Math.sin,
                r = a(i / 2),
                u = a(s / 2),
                l = a(n / 2),
                d = o(i / 2),
                c = o(s / 2),
                m = o(n / 2);
            switch (h) {
                case "XYZ":
                    this._x = d * u * l + r * c * m, this._y = r * c * l - d * u * m, this._z = r * u * m + d * c * l, this._w = r * u * l - d * c * m;
                    break;
                case "YXZ":
                    this._x = d * u * l + r * c * m, this._y = r * c * l - d * u * m, this._z = r * u * m - d * c * l, this._w = r * u * l + d * c * m;
                    break;
                case "ZXY":
                    this._x = d * u * l - r * c * m, this._y = r * c * l + d * u * m, this._z = r * u * m + d * c * l, this._w = r * u * l - d * c * m;
                    break;
                case "ZYX":
                    this._x = d * u * l - r * c * m, this._y = r * c * l + d * u * m, this._z = r * u * m - d * c * l, this._w = r * u * l + d * c * m;
                    break;
                case "YZX":
                    this._x = d * u * l + r * c * m, this._y = r * c * l + d * u * m, this._z = r * u * m - d * c * l, this._w = r * u * l - d * c * m;
                    break;
                case "XZY":
                    this._x = d * u * l - r * c * m, this._y = r * c * l - d * u * m, this._z = r * u * m + d * c * l, this._w = r * u * l + d * c * m;
                    break;
                default:
                    G("Quaternion: .setFromEuler() encountered an unknown order: " + h)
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
                h = e[1],
                a = e[5],
                o = e[9],
                r = e[2],
                u = e[6],
                l = e[10],
                d = i + a + l;
            if (d > 0) {
                const c = .5 / Math.sqrt(d + 1);
                this._w = .25 / c, this._x = (u - o) * c, this._y = (n - r) * c, this._z = (h - s) * c
            } else if (i > a && i > l) {
                const c = 2 * Math.sqrt(1 + i - a - l);
                this._w = (u - o) / c, this._x = .25 * c, this._y = (s + h) / c, this._z = (n + r) / c
            } else if (a > l) {
                const c = 2 * Math.sqrt(1 + a - i - l);
                this._w = (n - r) / c, this._x = (s + h) / c, this._y = .25 * c, this._z = (o + u) / c
            } else {
                const c = 2 * Math.sqrt(1 + l - i - a);
                this._w = (h - s) / c, this._x = (n + r) / c, this._y = (o + u) / c, this._z = .25 * c
            }
            return this._onChangeCallback(), this
        }
        setFromUnitVectors(t, e) {
            let i = t.dot(e) + 1;
            return i < 1e-8 ? (i = 0, Math.abs(t.x) > Math.abs(t.z) ? (this._x = -t.y, this._y = t.x, this._z = 0, this._w = i) : (this._x = 0, this._y = -t.z, this._z = t.y, this._w = i)) : (this._x = t.y * e.z - t.z * e.y, this._y = t.z * e.x - t.x * e.z, this._z = t.x * e.y - t.y * e.x, this._w = i), this.normalize()
        }
        angleTo(t) {
            return 2 * Math.acos(Math.abs(O(this.dot(t), -1, 1)))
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
                h = t._w,
                a = e._x,
                o = e._y,
                r = e._z,
                u = e._w;
            return this._x = i * u + h * a + s * r - n * o, this._y = s * u + h * o + n * a - i * r, this._z = n * u + h * r + i * o - s * a, this._w = h * u - i * a - s * o - n * r, this._onChangeCallback(), this
        }
        slerp(t, e) {
            let i = t._x,
                s = t._y,
                n = t._z,
                h = t._w,
                a = this.dot(t);
            a < 0 && (i = -i, s = -s, n = -n, h = -h, a = -a);
            let o = 1 - e;
            if (a < .9995) {
                const r = Math.acos(a),
                    u = Math.sin(r);
                o = Math.sin(o * r) / u, e = Math.sin(e * r) / u, this._x = this._x * o + i * e, this._y = this._y * o + s * e, this._z = this._z * o + n * e, this._w = this._w * o + h * e, this._onChangeCallback()
            } else this._x = this._x * o + i * e, this._y = this._y * o + s * e, this._z = this._z * o + n * e, this._w = this._w * o + h * e, this.normalize();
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
    const Ht = class Ht {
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
            return this.applyQuaternion(ne.setFromEuler(t))
        }
        applyAxisAngle(t, e) {
            return this.applyQuaternion(ne.setFromAxisAngle(t, e))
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
                h = 1 / (n[3] * e + n[7] * i + n[11] * s + n[15]);
            return this.x = (n[0] * e + n[4] * i + n[8] * s + n[12]) * h, this.y = (n[1] * e + n[5] * i + n[9] * s + n[13]) * h, this.z = (n[2] * e + n[6] * i + n[10] * s + n[14]) * h, this
        }
        applyQuaternion(t) {
            const e = this.x,
                i = this.y,
                s = this.z,
                n = t.x,
                h = t.y,
                a = t.z,
                o = t.w,
                r = 2 * (h * s - a * i),
                u = 2 * (a * e - n * s),
                l = 2 * (n * i - h * e);
            return this.x = e + o * r + h * l - a * u, this.y = i + o * u + a * r - n * l, this.z = s + o * l + n * u - h * r, this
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
            return this.x = O(this.x, t.x, e.x), this.y = O(this.y, t.y, e.y), this.z = O(this.z, t.z, e.z), this
        }
        clampScalar(t, e) {
            return this.x = O(this.x, t, e), this.y = O(this.y, t, e), this.z = O(this.z, t, e), this
        }
        clampLength(t, e) {
            const i = this.length();
            return this.divideScalar(i || 1).multiplyScalar(O(i, t, e))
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
                h = e.x,
                a = e.y,
                o = e.z;
            return this.x = s * o - n * a, this.y = n * h - i * o, this.z = i * a - s * h, this
        }
        projectOnVector(t) {
            const e = t.lengthSq();
            if (e === 0) return this.set(0, 0, 0);
            const i = t.dot(this) / e;
            return this.copy(t).multiplyScalar(i)
        }
        projectOnPlane(t) {
            return qt.copy(this).projectOnVector(t), this.sub(qt)
        }
        reflect(t) {
            return this.sub(qt.copy(t).multiplyScalar(2 * this.dot(t)))
        }
        angleTo(t) {
            const e = Math.sqrt(this.lengthSq() * t.lengthSq());
            if (e === 0) return Math.PI / 2;
            const i = this.dot(t) / e;
            return Math.acos(O(i, -1, 1))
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
    Ht.prototype.isVector3 = !0;
    let f = Ht;
    const qt = new f,
        ne = new gt,
        $t = class $t {
            constructor(t, e, i, s, n, h, a, o, r) {
                this.elements = [1, 0, 0, 0, 1, 0, 0, 0, 1], t !== void 0 && this.set(t, e, i, s, n, h, a, o, r)
            }
            set(t, e, i, s, n, h, a, o, r) {
                const u = this.elements;
                return u[0] = t, u[1] = s, u[2] = a, u[3] = e, u[4] = n, u[5] = o, u[6] = i, u[7] = h, u[8] = r, this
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
                    h = i[0],
                    a = i[3],
                    o = i[6],
                    r = i[1],
                    u = i[4],
                    l = i[7],
                    d = i[2],
                    c = i[5],
                    m = i[8],
                    p = s[0],
                    b = s[3],
                    g = s[6],
                    k = s[1],
                    R = s[4],
                    A = s[7],
                    T = s[2],
                    w = s[5],
                    B = s[8];
                return n[0] = h * p + a * k + o * T, n[3] = h * b + a * R + o * w, n[6] = h * g + a * A + o * B, n[1] = r * p + u * k + l * T, n[4] = r * b + u * R + l * w, n[7] = r * g + u * A + l * B, n[2] = d * p + c * k + m * T, n[5] = d * b + c * R + m * w, n[8] = d * g + c * A + m * B, this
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
                    h = t[4],
                    a = t[5],
                    o = t[6],
                    r = t[7],
                    u = t[8];
                return e * h * u - e * a * r - i * n * u + i * a * o + s * n * r - s * h * o
            }
            invert() {
                const t = this.elements,
                    e = t[0],
                    i = t[1],
                    s = t[2],
                    n = t[3],
                    h = t[4],
                    a = t[5],
                    o = t[6],
                    r = t[7],
                    u = t[8],
                    l = u * h - a * r,
                    d = a * o - u * n,
                    c = r * n - h * o,
                    m = e * l + i * d + s * c;
                if (m === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0);
                const p = 1 / m;
                return t[0] = l * p, t[1] = (s * r - u * i) * p, t[2] = (a * i - s * h) * p, t[3] = d * p, t[4] = (u * e - s * o) * p, t[5] = (s * n - a * e) * p, t[6] = c * p, t[7] = (i * o - r * e) * p, t[8] = (h * e - i * n) * p, this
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
            setUvTransform(t, e, i, s, n, h, a) {
                const o = Math.cos(n),
                    r = Math.sin(n);
                return this.set(i * o, i * r, -i * (o * h + r * a) + h + t, -s * r, s * o, -s * (-r * h + o * a) + a + e, 0, 0, 1), this
            }
            scale(t, e) {
                return Nt("Matrix3: .scale() is deprecated. Use .makeScale() instead."), this.premultiply(Dt.makeScale(t, e)), this
            }
            rotate(t) {
                return Nt("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."), this.premultiply(Dt.makeRotation(-t)), this
            }
            translate(t, e) {
                return Nt("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."), this.premultiply(Dt.makeTranslation(t, e)), this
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
    $t.prototype.isMatrix3 = !0;
    let ot = $t;
    const Dt = new ot;

    function Vt(y) {
        return y < .04045 ? y * .0773993808 : Math.pow(y * .9478672986 + .0521327014, 2.4)
    }
    let ut;
    class ge {
        static getDataURL(t, e = "image/png") {
            if (/^data:/i.test(t.src) || typeof HTMLCanvasElement > "u") return t.src;
            let i;
            if (t instanceof HTMLCanvasElement) i = t;
            else {
                ut === void 0 && (ut = ee("canvas")), ut.width = t.width, ut.height = t.height;
                const s = ut.getContext("2d");
                t instanceof ImageData ? s.putImageData(t, 0, 0) : s.drawImage(t, 0, 0, t.width, t.height), i = ut
            }
            return i.toDataURL(e)
        }
        static sRGBToLinear(t) {
            if (typeof HTMLImageElement < "u" && t instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && t instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && t instanceof ImageBitmap) {
                const e = ee("canvas");
                e.width = t.width, e.height = t.height;
                const i = e.getContext("2d");
                i.drawImage(t, 0, 0, t.width, t.height);
                const s = i.getImageData(0, 0, t.width, t.height),
                    n = s.data;
                for (let h = 0; h < n.length; h++) n[h] = Vt(n[h] / 255) * 255;
                return i.putImageData(s, 0, 0), e
            } else if (t.data) {
                const e = t.data.slice(0);
                for (let i = 0; i < e.length; i++) e instanceof Uint8Array || e instanceof Uint8ClampedArray ? e[i] = Math.floor(Vt(e[i] / 255) * 255) : e[i] = Vt(e[i]);
                return {
                    data: e,
                    width: t.width,
                    height: t.height
                }
            } else return G("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."), t
        }
    }
    let _e = 0;
    class be {
        constructor(t = null) {
            this.isTextureSource = !0, Object.defineProperty(this, "id", {
                value: _e++
            }), this.uuid = kt(), this.data = t, this.dataReady = !0, this.version = 0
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
                    for (let h = 0, a = s.length; h < a; h++) s[h].isDataTexture ? n.push(Lt(s[h].image)) : n.push(Lt(s[h]))
                } else n = Lt(s);
                i.url = n
            }
            return e || (t.images[this.uuid] = i), i
        }
    }

    function Lt(y) {
        return typeof HTMLImageElement < "u" && y instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && y instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && y instanceof ImageBitmap ? ge.getDataURL(y) : y.data ? {
            data: Array.from(y.data),
            width: y.width,
            height: y.height,
            type: y.data.constructor.name
        } : (G("Texture: Unable to serialize Texture."), {})
    }
    let ze = 0;
    const Xt = new f;
    class rt extends Bt {
        constructor(t = rt.DEFAULT_IMAGE, e = rt.DEFAULT_MAPPING, i = 1001, s = 1001, n = 1006, h = 1008, a = 1023, o = 1009, r = rt.DEFAULT_ANISOTROPY, u = ye) {
            super(), this.isTexture = !0, Object.defineProperty(this, "id", {
                value: ze++
            }), this.uuid = kt(), this.name = "", this.source = new be(t), this.mipmaps = [], this.mapping = e, this.channel = 0, this.wrapS = i, this.wrapT = s, this.magFilter = n, this.minFilter = h, this.anisotropy = r, this.format = a, this.internalFormat = null, this.type = o, this.offset = new J(0, 0), this.repeat = new J(1, 1), this.center = new J(0, 0), this.rotation = 0, this.matrixAutoUpdate = !0, this.matrix = new ot, this.generateMipmaps = !0, this.mipmapsAutoUpdate = !0, this.premultiplyAlpha = !1, this.flipY = !0, this.unpackAlignment = 4, this.colorSpace = u, this.userData = {}, this.updateRanges = [], this.version = 0, this.onUpdate = null, this.renderTarget = null, this.isRenderTargetTexture = !1, this.isArrayTexture = !!(t && t.depth && t.depth > 1), this.pmremVersion = 0, this.isPMREMTexture = !1, this.normalized = !1
        }
        get width() {
            return this.source.getSize(Xt).x
        }
        get height() {
            return this.source.getSize(Xt).y
        }
        get depth() {
            return this.source.getSize(Xt).z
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
                    G(`Texture.setValues(): parameter '${e}' has value of undefined.`);
                    continue
                }
                const s = this[e];
                if (s === void 0) {
                    G(`Texture.setValues(): property '${e}' does not exist.`);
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
    rt.DEFAULT_IMAGE = null, rt.DEFAULT_MAPPING = 300, rt.DEFAULT_ANISOTROPY = 1;
    const Pt = class Pt {
        constructor(t, e, i, s, n, h, a, o, r, u, l, d, c, m, p, b) {
            this.elements = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1], t !== void 0 && this.set(t, e, i, s, n, h, a, o, r, u, l, d, c, m, p, b)
        }
        set(t, e, i, s, n, h, a, o, r, u, l, d, c, m, p, b) {
            const g = this.elements;
            return g[0] = t, g[4] = e, g[8] = i, g[12] = s, g[1] = n, g[5] = h, g[9] = a, g[13] = o, g[2] = r, g[6] = u, g[10] = l, g[14] = d, g[3] = c, g[7] = m, g[11] = p, g[15] = b, this
        }
        identity() {
            return this.set(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1), this
        }
        clone() {
            return new Pt().fromArray(this.elements)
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
                s = 1 / lt.setFromMatrixColumn(t, 0).length(),
                n = 1 / lt.setFromMatrixColumn(t, 1).length(),
                h = 1 / lt.setFromMatrixColumn(t, 2).length();
            return e[0] = i[0] * s, e[1] = i[1] * s, e[2] = i[2] * s, e[3] = 0, e[4] = i[4] * n, e[5] = i[5] * n, e[6] = i[6] * n, e[7] = 0, e[8] = i[8] * h, e[9] = i[9] * h, e[10] = i[10] * h, e[11] = 0, e[12] = 0, e[13] = 0, e[14] = 0, e[15] = 1, this
        }
        makeRotationFromEuler(t) {
            const e = this.elements,
                i = t.x,
                s = t.y,
                n = t.z,
                h = Math.cos(i),
                a = Math.sin(i),
                o = Math.cos(s),
                r = Math.sin(s),
                u = Math.cos(n),
                l = Math.sin(n);
            if (t.order === "XYZ") {
                const d = h * u,
                    c = h * l,
                    m = a * u,
                    p = a * l;
                e[0] = o * u, e[4] = -o * l, e[8] = r, e[1] = c + m * r, e[5] = d - p * r, e[9] = -a * o, e[2] = p - d * r, e[6] = m + c * r, e[10] = h * o
            } else if (t.order === "YXZ") {
                const d = o * u,
                    c = o * l,
                    m = r * u,
                    p = r * l;
                e[0] = d + p * a, e[4] = m * a - c, e[8] = h * r, e[1] = h * l, e[5] = h * u, e[9] = -a, e[2] = c * a - m, e[6] = p + d * a, e[10] = h * o
            } else if (t.order === "ZXY") {
                const d = o * u,
                    c = o * l,
                    m = r * u,
                    p = r * l;
                e[0] = d - p * a, e[4] = -h * l, e[8] = m + c * a, e[1] = c + m * a, e[5] = h * u, e[9] = p - d * a, e[2] = -h * r, e[6] = a, e[10] = h * o
            } else if (t.order === "ZYX") {
                const d = h * u,
                    c = h * l,
                    m = a * u,
                    p = a * l;
                e[0] = o * u, e[4] = m * r - c, e[8] = d * r + p, e[1] = o * l, e[5] = p * r + d, e[9] = c * r - m, e[2] = -r, e[6] = a * o, e[10] = h * o
            } else if (t.order === "YZX") {
                const d = h * o,
                    c = h * r,
                    m = a * o,
                    p = a * r;
                e[0] = o * u, e[4] = p - d * l, e[8] = m * l + c, e[1] = l, e[5] = h * u, e[9] = -a * u, e[2] = -r * u, e[6] = c * l + m, e[10] = d - p * l
            } else if (t.order === "XZY") {
                const d = h * o,
                    c = h * r,
                    m = a * o,
                    p = a * r;
                e[0] = o * u, e[4] = -l, e[8] = r * u, e[1] = d * l + p, e[5] = h * u, e[9] = c * l - m, e[2] = m * l - c, e[6] = a * u, e[10] = p * l + d
            }
            return e[3] = 0, e[7] = 0, e[11] = 0, e[12] = 0, e[13] = 0, e[14] = 0, e[15] = 1, this
        }
        makeRotationFromQuaternion(t) {
            return this.compose(Me, t, we)
        }
        lookAt(t, e, i) {
            const s = this.elements;
            return V.subVectors(t, e), V.lengthSq() === 0 && (V.z = 1), V.normalize(), Q.crossVectors(i, V), Q.lengthSq() === 0 && (Math.abs(i.z) === 1 ? V.x += 1e-4 : V.z += 1e-4, V.normalize(), Q.crossVectors(i, V)), Q.normalize(), Et.crossVectors(V, Q), s[0] = Q.x, s[4] = Et.x, s[8] = V.x, s[1] = Q.y, s[5] = Et.y, s[9] = V.y, s[2] = Q.z, s[6] = Et.z, s[10] = V.z, this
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
                h = i[0],
                a = i[4],
                o = i[8],
                r = i[12],
                u = i[1],
                l = i[5],
                d = i[9],
                c = i[13],
                m = i[2],
                p = i[6],
                b = i[10],
                g = i[14],
                k = i[3],
                R = i[7],
                A = i[11],
                T = i[15],
                w = s[0],
                B = s[4],
                U = s[8],
                M = s[12],
                x = s[1],
                z = s[5],
                S = s[9],
                F = s[13],
                C = s[2],
                _ = s[6],
                E = s[10],
                I = s[14],
                D = s[3],
                P = s[7],
                it = s[11],
                st = s[15];
            return n[0] = h * w + a * x + o * C + r * D, n[4] = h * B + a * z + o * _ + r * P, n[8] = h * U + a * S + o * E + r * it, n[12] = h * M + a * F + o * I + r * st, n[1] = u * w + l * x + d * C + c * D, n[5] = u * B + l * z + d * _ + c * P, n[9] = u * U + l * S + d * E + c * it, n[13] = u * M + l * F + d * I + c * st, n[2] = m * w + p * x + b * C + g * D, n[6] = m * B + p * z + b * _ + g * P, n[10] = m * U + p * S + b * E + g * it, n[14] = m * M + p * F + b * I + g * st, n[3] = k * w + R * x + A * C + T * D, n[7] = k * B + R * z + A * _ + T * P, n[11] = k * U + R * S + A * E + T * it, n[15] = k * M + R * F + A * I + T * st, this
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
                h = t[1],
                a = t[5],
                o = t[9],
                r = t[13],
                u = t[2],
                l = t[6],
                d = t[10],
                c = t[14],
                m = t[3],
                p = t[7],
                b = t[11],
                g = t[15],
                k = o * c - r * d,
                R = a * c - r * l,
                A = a * d - o * l,
                T = h * c - r * u,
                w = h * d - o * u,
                B = h * l - a * u;
            return e * (p * k - b * R + g * A) - i * (m * k - b * T + g * w) + s * (m * R - p * T + g * B) - n * (m * A - p * w + b * B)
        }
        determinantAffine() {
            const t = this.elements,
                e = t[0],
                i = t[4],
                s = t[8],
                n = t[1],
                h = t[5],
                a = t[9],
                o = t[2],
                r = t[6],
                u = t[10];
            return e * (h * u - a * r) - i * (n * u - a * o) + s * (n * r - h * o)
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
                h = t[4],
                a = t[5],
                o = t[6],
                r = t[7],
                u = t[8],
                l = t[9],
                d = t[10],
                c = t[11],
                m = t[12],
                p = t[13],
                b = t[14],
                g = t[15],
                k = e * a - i * h,
                R = e * o - s * h,
                A = e * r - n * h,
                T = i * o - s * a,
                w = i * r - n * a,
                B = s * r - n * o,
                U = u * p - l * m,
                M = u * b - d * m,
                x = u * g - c * m,
                z = l * b - d * p,
                S = l * g - c * p,
                F = d * g - c * b,
                C = k * F - R * S + A * z + T * x - w * M + B * U;
            if (C === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
            const _ = 1 / C;
            return t[0] = (a * F - o * S + r * z) * _, t[1] = (s * S - i * F - n * z) * _, t[2] = (p * B - b * w + g * T) * _, t[3] = (d * w - l * B - c * T) * _, t[4] = (o * x - h * F - r * M) * _, t[5] = (e * F - s * x + n * M) * _, t[6] = (b * A - m * B - g * R) * _, t[7] = (u * B - d * A + c * R) * _, t[8] = (h * S - a * x + r * U) * _, t[9] = (i * x - e * S - n * U) * _, t[10] = (m * w - p * A + g * k) * _, t[11] = (l * A - u * w - c * k) * _, t[12] = (a * M - h * z - o * U) * _, t[13] = (e * z - i * M + s * U) * _, t[14] = (p * R - m * T - b * k) * _, t[15] = (u * T - l * R + d * k) * _, this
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
                h = t.x,
                a = t.y,
                o = t.z,
                r = n * h,
                u = n * a;
            return this.set(r * h + i, r * a - s * o, r * o + s * a, 0, r * a + s * o, u * a + i, u * o - s * h, 0, r * o - s * a, u * o + s * h, n * o * o + i, 0, 0, 0, 0, 1), this
        }
        makeScale(t, e, i) {
            return this.set(t, 0, 0, 0, 0, e, 0, 0, 0, 0, i, 0, 0, 0, 0, 1), this
        }
        makeShear(t, e, i, s, n, h) {
            return this.set(1, i, n, 0, t, 1, h, 0, e, s, 1, 0, 0, 0, 0, 1), this
        }
        compose(t, e, i) {
            const s = this.elements,
                n = e._x,
                h = e._y,
                a = e._z,
                o = e._w,
                r = n + n,
                u = h + h,
                l = a + a,
                d = n * r,
                c = n * u,
                m = n * l,
                p = h * u,
                b = h * l,
                g = a * l,
                k = o * r,
                R = o * u,
                A = o * l,
                T = i.x,
                w = i.y,
                B = i.z;
            return s[0] = (1 - (p + g)) * T, s[1] = (c + A) * T, s[2] = (m - R) * T, s[3] = 0, s[4] = (c - A) * w, s[5] = (1 - (d + g)) * w, s[6] = (b + k) * w, s[7] = 0, s[8] = (m + R) * B, s[9] = (b - k) * B, s[10] = (1 - (d + p)) * B, s[11] = 0, s[12] = t.x, s[13] = t.y, s[14] = t.z, s[15] = 1, this
        }
        decompose(t, e, i) {
            const s = this.elements;
            t.x = s[12], t.y = s[13], t.z = s[14];
            const n = this.determinantAffine();
            if (n === 0) return i.set(1, 1, 1), e.identity(), this;
            let h = lt.set(s[0], s[1], s[2]).length();
            const a = lt.set(s[4], s[5], s[6]).length(),
                o = lt.set(s[8], s[9], s[10]).length();
            n < 0 && (h = -h), Y.copy(this);
            const r = 1 / h,
                u = 1 / a,
                l = 1 / o;
            return Y.elements[0] *= r, Y.elements[1] *= r, Y.elements[2] *= r, Y.elements[4] *= u, Y.elements[5] *= u, Y.elements[6] *= u, Y.elements[8] *= l, Y.elements[9] *= l, Y.elements[10] *= l, e.setFromRotationMatrix(Y), i.x = h, i.y = a, i.z = o, this
        }
        makePerspective(t, e, i, s, n, h, a = 2e3, o = !1) {
            const r = this.elements,
                u = 2 * n / (e - t),
                l = 2 * n / (i - s),
                d = (e + t) / (e - t),
                c = (i + s) / (i - s);
            let m, p;
            if (o) m = n / (h - n), p = h * n / (h - n);
            else if (a === 2e3) m = -(h + n) / (h - n), p = -2 * h * n / (h - n);
            else if (a === 2001) m = -h / (h - n), p = -h * n / (h - n);
            else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: " + a);
            return r[0] = u, r[4] = 0, r[8] = d, r[12] = 0, r[1] = 0, r[5] = l, r[9] = c, r[13] = 0, r[2] = 0, r[6] = 0, r[10] = m, r[14] = p, r[3] = 0, r[7] = 0, r[11] = -1, r[15] = 0, this
        }
        makeOrthographic(t, e, i, s, n, h, a = 2e3, o = !1) {
            const r = this.elements,
                u = 2 / (e - t),
                l = 2 / (i - s),
                d = -(e + t) / (e - t),
                c = -(i + s) / (i - s);
            let m, p;
            if (o) m = 1 / (h - n), p = h / (h - n);
            else if (a === 2e3) m = -2 / (h - n), p = -(h + n) / (h - n);
            else if (a === 2001) m = -1 / (h - n), p = -n / (h - n);
            else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: " + a);
            return r[0] = u, r[4] = 0, r[8] = 0, r[12] = d, r[1] = 0, r[5] = l, r[9] = 0, r[13] = c, r[2] = 0, r[6] = 0, r[10] = m, r[14] = p, r[3] = 0, r[7] = 0, r[11] = 0, r[15] = 1, this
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
    Pt.prototype.isMatrix4 = !0;
    let j = Pt;
    const lt = new f,
        Y = new j,
        Me = new f(0, 0, 0),
        we = new f(1, 1, 1),
        Q = new f,
        Et = new f,
        V = new f,
        re = new j,
        he = new gt;
    class Ct {
        constructor(t = 0, e = 0, i = 0, s = Ct.DEFAULT_ORDER) {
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
                h = s[4],
                a = s[8],
                o = s[1],
                r = s[5],
                u = s[9],
                l = s[2],
                d = s[6],
                c = s[10];
            switch (e) {
                case "XYZ":
                    this._y = Math.asin(O(a, -1, 1)), Math.abs(a) < .9999999 ? (this._x = Math.atan2(-u, c), this._z = Math.atan2(-h, n)) : (this._x = Math.atan2(d, r), this._z = 0);
                    break;
                case "YXZ":
                    this._x = Math.asin(-O(u, -1, 1)), Math.abs(u) < .9999999 ? (this._y = Math.atan2(a, c), this._z = Math.atan2(o, r)) : (this._y = Math.atan2(-l, n), this._z = 0);
                    break;
                case "ZXY":
                    this._x = Math.asin(O(d, -1, 1)), Math.abs(d) < .9999999 ? (this._y = Math.atan2(-l, c), this._z = Math.atan2(-h, r)) : (this._y = 0, this._z = Math.atan2(o, n));
                    break;
                case "ZYX":
                    this._y = Math.asin(-O(l, -1, 1)), Math.abs(l) < .9999999 ? (this._x = Math.atan2(d, c), this._z = Math.atan2(o, n)) : (this._x = 0, this._z = Math.atan2(-h, r));
                    break;
                case "YZX":
                    this._z = Math.asin(O(o, -1, 1)), Math.abs(o) < .9999999 ? (this._x = Math.atan2(-u, r), this._y = Math.atan2(-l, n)) : (this._x = 0, this._y = Math.atan2(a, c));
                    break;
                case "XZY":
                    this._z = Math.asin(-O(h, -1, 1)), Math.abs(h) < .9999999 ? (this._x = Math.atan2(d, r), this._y = Math.atan2(a, n)) : (this._x = Math.atan2(-u, c), this._y = 0);
                    break;
                default:
                    G("Euler: .setFromRotationMatrix() encountered an unknown order: " + e)
            }
            return this._order = e, i === !0 && this._onChangeCallback(), this
        }
        setFromQuaternion(t, e, i) {
            return re.makeRotationFromQuaternion(t), this.setFromRotationMatrix(re, e, i)
        }
        setFromVector3(t, e = this._order) {
            return this.set(t.x, t.y, t.z, e)
        }
        reorder(t) {
            return he.setFromEuler(this), this.setFromQuaternion(he, t)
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
    Ct.DEFAULT_ORDER = "XYZ";
    class Ae {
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
    let Se = 0;
    const ae = new f,
        ct = new gt,
        H = new j,
        Rt = new f,
        _t = new f,
        Te = new f,
        Be = new gt,
        oe = new f(1, 0, 0),
        ue = new f(0, 1, 0),
        le = new f(0, 0, 1),
        ce = {
            type: "added"
        },
        ke = {
            type: "removed"
        },
        dt = {
            type: "childadded",
            child: null
        },
        Yt = {
            type: "childremoved",
            child: null
        };
    class K extends Bt {
        constructor() {
            super(), this.isObject3D = !0, Object.defineProperty(this, "id", {
                value: Se++
            }), this.uuid = kt(), this.name = "", this.type = "Object3D", this.parent = null, this.children = [], this.up = K.DEFAULT_UP.clone();
            const t = new f,
                e = new Ct,
                i = new gt,
                s = new f(1, 1, 1);

            function n() {
                i.setFromEuler(e, !1)
            }

            function h() {
                e.setFromQuaternion(i, void 0, !1)
            }
            e._onChange(n), i._onChange(h), Object.defineProperties(this, {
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
                    value: new j
                },
                normalMatrix: {
                    value: new ot
                }
            }), this.matrix = new j, this.matrixWorld = new j, this.matrixAutoUpdate = K.DEFAULT_MATRIX_AUTO_UPDATE, this.matrixWorldAutoUpdate = K.DEFAULT_MATRIX_WORLD_AUTO_UPDATE, this.matrixWorldNeedsUpdate = !1, this.layers = new Ae, this.visible = !0, this.castShadow = !1, this.receiveShadow = !1, this.frustumCulled = !0, this.renderOrder = 0, this.animations = [], this.customDepthMaterial = void 0, this.customDistanceMaterial = void 0, this.static = !1, this.userData = {}, this.pivot = null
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
            return ct.setFromAxisAngle(t, e), this.quaternion.multiply(ct), this
        }
        rotateOnWorldAxis(t, e) {
            return ct.setFromAxisAngle(t, e), this.quaternion.premultiply(ct), this
        }
        rotateX(t) {
            return this.rotateOnAxis(oe, t)
        }
        rotateY(t) {
            return this.rotateOnAxis(ue, t)
        }
        rotateZ(t) {
            return this.rotateOnAxis(le, t)
        }
        translateOnAxis(t, e) {
            return ae.copy(t).applyQuaternion(this.quaternion), this.position.add(ae.multiplyScalar(e)), this
        }
        translateX(t) {
            return this.translateOnAxis(oe, t)
        }
        translateY(t) {
            return this.translateOnAxis(ue, t)
        }
        translateZ(t) {
            return this.translateOnAxis(le, t)
        }
        localToWorld(t) {
            return this.updateWorldMatrix(!0, !1), t.applyMatrix4(this.matrixWorld)
        }
        worldToLocal(t) {
            return this.updateWorldMatrix(!0, !1), t.applyMatrix4(H.copy(this.matrixWorld).invert())
        }
        lookAt(t, e, i) {
            t.isVector3 ? Rt.copy(t) : Rt.set(t, e, i);
            const s = this.parent;
            this.updateWorldMatrix(!0, !1), _t.setFromMatrixPosition(this.matrixWorld), this.isCamera || this.isLight ? H.lookAt(_t, Rt, this.up) : H.lookAt(Rt, _t, this.up), this.quaternion.setFromRotationMatrix(H), s && (H.extractRotation(s.matrixWorld), ct.setFromRotationMatrix(H), this.quaternion.premultiply(ct.invert()))
        }
        add(t) {
            if (arguments.length > 1) {
                for (let e = 0; e < arguments.length; e++) this.add(arguments[e]);
                return this
            }
            return t === this ? (nt("Object3D.add: object can't be added as a child of itself.", t), this) : (t && t.isObject3D ? (t.removeFromParent(), t.parent = this, this.children.push(t), t.dispatchEvent(ce), dt.child = t, this.dispatchEvent(dt), dt.child = null) : nt("Object3D.add: object not an instance of THREE.Object3D.", t), this)
        }
        remove(t) {
            if (arguments.length > 1) {
                for (let i = 0; i < arguments.length; i++) this.remove(arguments[i]);
                return this
            }
            const e = this.children.indexOf(t);
            return e !== -1 && (t.parent = null, this.children.splice(e, 1), t.dispatchEvent(ke), Yt.child = t, this.dispatchEvent(Yt), Yt.child = null), this
        }
        removeFromParent() {
            const t = this.parent;
            return t !== null && t.remove(this), this
        }
        clear() {
            return this.remove(...this.children)
        }
        attach(t) {
            return this.updateWorldMatrix(!0, !1), H.copy(this.matrixWorld).invert(), t.parent !== null && (t.parent.updateWorldMatrix(!0, !1), H.multiply(t.parent.matrixWorld)), t.applyMatrix4(H), t.removeFromParent(), t.parent = this, this.children.push(t), t.updateWorldMatrix(!1, !0), t.dispatchEvent(ce), dt.child = t, this.dispatchEvent(dt), dt.child = null, this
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
                const h = this.children[i].getObjectByProperty(t, e);
                if (h !== void 0) return h
            }
        }
        getObjectsByProperty(t, e, i = []) {
            this[t] === e && i.push(this);
            const s = this.children;
            for (let n = 0, h = s.length; n < h; n++) s[n].getObjectsByProperty(t, e, i);
            return i
        }
        getWorldPosition(t) {
            return this.updateWorldMatrix(!0, !1), t.setFromMatrixPosition(this.matrixWorld)
        }
        getWorldQuaternion(t) {
            return this.updateWorldMatrix(!0, !1), this.matrixWorld.decompose(_t, t, Te), t
        }
        getWorldScale(t) {
            return this.updateWorldMatrix(!0, !1), this.matrixWorld.decompose(_t, Be, t), t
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
                for (let h = 0, a = n.length; h < a; h++) n[h].updateWorldMatrix(!1, !0, i)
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
                        for (let r = 0, u = o.length; r < u; r++) {
                            const l = o[r];
                            n(t.shapes, l)
                        } else n(t.shapes, o)
                }
            }
            if (this.isSkinnedMesh && (s.bindMode = this.bindMode, s.bindMatrix = this.bindMatrix.toArray(), this.skeleton !== void 0 && (n(t.skeletons, this.skeleton), s.skeleton = this.skeleton.uuid)), this.material !== void 0)
                if (Array.isArray(this.material)) {
                    const a = [];
                    for (let o = 0, r = this.material.length; o < r; o++) a.push(n(t.materials, this.material[o]));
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
                const a = h(t.geometries),
                    o = h(t.materials),
                    r = h(t.textures),
                    u = h(t.images),
                    l = h(t.shapes),
                    d = h(t.skeletons),
                    c = h(t.animations),
                    m = h(t.nodes);
                a.length > 0 && (i.geometries = a), o.length > 0 && (i.materials = o), r.length > 0 && (i.textures = r), u.length > 0 && (i.images = u), l.length > 0 && (i.shapes = l), d.length > 0 && (i.skeletons = d), c.length > 0 && (i.animations = c), m.length > 0 && (i.nodes = m)
            }
            return i.object = s, i;

            function h(a) {
                const o = [];
                for (const r in a) {
                    const u = a[r];
                    delete u.metadata, o.push(u)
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
    K.DEFAULT_UP = new f(0, 1, 0), K.DEFAULT_MATRIX_AUTO_UPDATE = !0, K.DEFAULT_MATRIX_WORLD_AUTO_UPDATE = !0;
    class bt {
        constructor(t = new f(1 / 0, 1 / 0, 1 / 0), e = new f(-1 / 0, -1 / 0, -1 / 0)) {
            this.isBox3 = !0, this.min = t, this.max = e
        }
        set(t, e) {
            return this.min.copy(t), this.max.copy(e), this
        }
        setFromArray(t) {
            this.makeEmpty();
            for (let e = 0, i = t.length; e < i; e += 3) this.expandByPoint(v.fromArray(t, e));
            return this
        }
        setFromBufferAttribute(t) {
            this.makeEmpty();
            for (let e = 0, i = t.count; e < i; e++) this.expandByPoint(v.fromBufferAttribute(t, e));
            return this
        }
        setFromPoints(t) {
            this.makeEmpty();
            for (let e = 0, i = t.length; e < i; e++) this.expandByPoint(t[e]);
            return this
        }
        setFromCenterAndSize(t, e) {
            const i = v.copy(e).multiplyScalar(.5);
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
                    for (let h = 0, a = n.count; h < a; h++) t.isMesh === !0 ? t.getVertexPosition(h, v) : v.fromBufferAttribute(n, h), v.applyMatrix4(t.matrixWorld), this.expandByPoint(v);
                else t.boundingBox !== void 0 ? (t.boundingBox === null && t.computeBoundingBox(), Ft.copy(t.boundingBox)) : (i.boundingBox === null && i.computeBoundingBox(), Ft.copy(i.boundingBox)), Ft.applyMatrix4(t.matrixWorld), this.union(Ft)
            }
            const s = t.children;
            for (let n = 0, h = s.length; n < h; n++) this.expandByObject(s[n], e);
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
            return this.clampPoint(t.center, v), v.distanceToSquared(t.center) <= t.radius * t.radius
        }
        intersectsPlane(t) {
            let e, i;
            return t.normal.x > 0 ? (e = t.normal.x * this.min.x, i = t.normal.x * this.max.x) : (e = t.normal.x * this.max.x, i = t.normal.x * this.min.x), t.normal.y > 0 ? (e += t.normal.y * this.min.y, i += t.normal.y * this.max.y) : (e += t.normal.y * this.max.y, i += t.normal.y * this.min.y), t.normal.z > 0 ? (e += t.normal.z * this.min.z, i += t.normal.z * this.max.z) : (e += t.normal.z * this.max.z, i += t.normal.z * this.min.z), e <= -t.constant && i >= -t.constant
        }
        intersectsTriangle(t) {
            if (this.isEmpty()) return !1;
            this.getCenter(zt), Ut.subVectors(this.max, zt), mt.subVectors(t.a, zt), yt.subVectors(t.b, zt), pt.subVectors(t.c, zt), tt.subVectors(yt, mt), et.subVectors(pt, yt), ht.subVectors(mt, pt);
            let e = [0, -tt.z, tt.y, 0, -et.z, et.y, 0, -ht.z, ht.y, tt.z, 0, -tt.x, et.z, 0, -et.x, ht.z, 0, -ht.x, -tt.y, tt.x, 0, -et.y, et.x, 0, -ht.y, ht.x, 0];
            return !vt(e, mt, yt, pt, Ut) || (e = [1, 0, 0, 0, 1, 0, 0, 0, 1], !vt(e, mt, yt, pt, Ut)) ? !1 : (It.crossVectors(tt, et), e = [It.x, It.y, It.z], vt(e, mt, yt, pt, Ut))
        }
        clampPoint(t, e) {
            return e.copy(t).clamp(this.min, this.max)
        }
        distanceToPoint(t) {
            return this.clampPoint(t, v).distanceTo(t)
        }
        getBoundingSphere(t) {
            return this.isEmpty() ? t.makeEmpty() : (this.getCenter(t.center), t.radius = this.getSize(v).length() * .5), t
        }
        intersect(t) {
            return this.min.max(t.min), this.max.min(t.max), this.isEmpty() && this.makeEmpty(), this
        }
        union(t) {
            return this.min.min(t.min), this.max.max(t.max), this
        }
        applyMatrix4(t) {
            return this.isEmpty() ? this : ($[0].set(this.min.x, this.min.y, this.min.z).applyMatrix4(t), $[1].set(this.min.x, this.min.y, this.max.z).applyMatrix4(t), $[2].set(this.min.x, this.max.y, this.min.z).applyMatrix4(t), $[3].set(this.min.x, this.max.y, this.max.z).applyMatrix4(t), $[4].set(this.max.x, this.min.y, this.min.z).applyMatrix4(t), $[5].set(this.max.x, this.min.y, this.max.z).applyMatrix4(t), $[6].set(this.max.x, this.max.y, this.min.z).applyMatrix4(t), $[7].set(this.max.x, this.max.y, this.max.z).applyMatrix4(t), this.setFromPoints($), this)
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
    const $ = [new f, new f, new f, new f, new f, new f, new f, new f],
        v = new f,
        Ft = new bt,
        mt = new f,
        yt = new f,
        pt = new f,
        tt = new f,
        et = new f,
        ht = new f,
        zt = new f,
        Ut = new f,
        It = new f,
        at = new f;

    function vt(y, t, e, i, s) {
        for (let n = 0, h = y.length - 3; n <= h; n += 3) {
            at.fromArray(y, n);
            const a = s.x * Math.abs(at.x) + s.y * Math.abs(at.y) + s.z * Math.abs(at.z),
                o = t.dot(at),
                r = e.dot(at),
                u = i.dot(at);
            if (Math.max(-Math.max(o, r, u), Math.min(o, r, u)) > a) return !1
        }
        return !0
    }
    const N = new f,
        Ot = new J;
    let Ee = 0;
    class Z extends Bt {
        constructor(t, e, i = !1) {
            if (super(), Array.isArray(t)) throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");
            this.isBufferAttribute = !0, Object.defineProperty(this, "id", {
                value: Ee++
            }), this.name = "", this.array = t, this.itemSize = e, this.count = t !== void 0 ? t.length / e : 0, this.normalized = i, this.usage = 35044, this.updateRanges = [], this.gpuType = 1015, this.version = 0, this._normalizationScale = t !== void 0 ? Wt(t) : void 0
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
                for (let e = 0, i = this.count; e < i; e++) Ot.fromBufferAttribute(this, e), Ot.applyMatrix3(t), this.setXY(e, Ot.x, Ot.y);
            else if (this.itemSize === 3)
                for (let e = 0, i = this.count; e < i; e++) N.fromBufferAttribute(this, e), N.applyMatrix3(t), this.setXYZ(e, N.x, N.y, N.z);
            return this
        }
        applyMatrix4(t) {
            for (let e = 0, i = this.count; e < i; e++) N.fromBufferAttribute(this, e), N.applyMatrix4(t), this.setXYZ(e, N.x, N.y, N.z);
            return this
        }
        applyNormalMatrix(t) {
            for (let e = 0, i = this.count; e < i; e++) N.fromBufferAttribute(this, e), N.applyNormalMatrix(t), this.setXYZ(e, N.x, N.y, N.z);
            return this
        }
        transformDirection(t) {
            for (let e = 0, i = this.count; e < i; e++) N.fromBufferAttribute(this, e), N.transformDirection(t), this.setXYZ(e, N.x, N.y, N.z);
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
            return e !== void 0 ? Math.max(t / e, -1) : xe(t, this.array)
        }
        _normalize(t) {
            const e = this._normalizationScale;
            return e !== void 0 ? Math.round(t * e) : fe(t, this.array)
        }
    }
    class Ce extends Z {
        constructor(t, e, i) {
            super(new Uint16Array(t), e, i)
        }
    }
    class Re extends Z {
        constructor(t, e, i) {
            super(new Uint32Array(t), e, i)
        }
    }
    class Fe extends Z {
        constructor(t, e, i) {
            super(new Float32Array(t), e, i)
        }
    }
    const Ue = new bt,
        Mt = new f,
        Zt = new f;
    class Ie {
        constructor(t = new f, e = -1) {
            this.isSphere = !0, this.center = t, this.radius = e
        }
        set(t, e) {
            return this.center.copy(t), this.radius = e, this
        }
        setFromPoints(t, e) {
            const i = this.center;
            e !== void 0 ? i.copy(e) : Ue.setFromPoints(t).getCenter(i);
            let s = 0;
            for (let n = 0, h = t.length; n < h; n++) s = Math.max(s, i.distanceToSquared(t[n]));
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
            Mt.subVectors(t, this.center);
            const e = Mt.lengthSq();
            if (e > this.radius * this.radius) {
                const i = Math.sqrt(e),
                    s = (i - this.radius) * .5;
                this.center.addScaledVector(Mt, s / i), this.radius += s
            }
            return this
        }
        union(t) {
            return t.isEmpty() ? this : this.isEmpty() ? (this.copy(t), this) : (this.center.equals(t.center) === !0 ? this.radius = Math.max(this.radius, t.radius) : (Zt.subVectors(t.center, this.center).setLength(t.radius), this.expandByPoint(Mt.copy(t.center).add(Zt)), this.expandByPoint(Mt.copy(t.center).sub(Zt))), this)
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
    let Oe = 0;
    const X = new j,
        Gt = new K,
        xt = new f,
        L = new bt,
        wt = new bt,
        W = new f;
    class At extends Bt {
        constructor() {
            super(), this.isBufferGeometry = !0, Object.defineProperty(this, "id", {
                value: Oe++
            }), this.uuid = kt(), this.name = "", this.type = "BufferGeometry", this.index = null, this.indirect = null, this.indirectOffset = 0, this.attributes = {}, this.morphAttributes = {}, this.morphTargetsRelative = !1, this.groups = [], this.boundingBox = null, this.boundingSphere = null, this.drawRange = {
                start: 0,
                count: 1 / 0
            }, this.userData = {}, this._transformed = !1
        }
        getIndex() {
            return this.index
        }
        setIndex(t) {
            return Array.isArray(t) ? this.index = new(pe(t) ? Re : Ce)(t, 1) : this.index = t, this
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
                const n = new ot().getNormalMatrix(t);
                i.applyNormalMatrix(n), i.needsUpdate = !0
            }
            const s = this.attributes.tangent;
            return s !== void 0 && (s.transformDirection(t), s.needsUpdate = !0), this.boundingBox !== null && this.computeBoundingBox(), this.boundingSphere !== null && this.computeBoundingSphere(), this._transformed = !0, this
        }
        applyQuaternion(t) {
            return X.makeRotationFromQuaternion(t), this.applyMatrix4(X), this
        }
        rotateX(t) {
            return X.makeRotationX(t), this.applyMatrix4(X), this
        }
        rotateY(t) {
            return X.makeRotationY(t), this.applyMatrix4(X), this
        }
        rotateZ(t) {
            return X.makeRotationZ(t), this.applyMatrix4(X), this
        }
        translate(t, e, i) {
            return X.makeTranslation(t, e, i), this.applyMatrix4(X), this
        }
        scale(t, e, i) {
            return X.makeScale(t, e, i), this.applyMatrix4(X), this
        }
        lookAt(t) {
            return Gt.lookAt(t), Gt.updateMatrix(), this.applyMatrix4(Gt.matrix), this
        }
        center() {
            return this.computeBoundingBox(), this.boundingBox.getCenter(xt).negate(), this.translate(xt.x, xt.y, xt.z), this
        }
        setFromPoints(t) {
            const e = this.getAttribute("position");
            if (e === void 0) {
                const i = [];
                for (let s = 0, n = t.length; s < n; s++) {
                    const h = t[s];
                    i.push(h.x, h.y, h.z || 0)
                }
                this.setAttribute("position", new Fe(i, 3))
            } else {
                const i = Math.min(t.length, e.count);
                for (let s = 0; s < i; s++) {
                    const n = t[s];
                    e.setXYZ(s, n.x, n.y, n.z || 0)
                }
                t.length > e.count && G("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."), e.needsUpdate = !0
            }
            return this
        }
        computeBoundingBox() {
            this.boundingBox === null && (this.boundingBox = new bt);
            const t = this.attributes.position,
                e = this.morphAttributes.position;
            if (t && t.isGLBufferAttribute) {
                nt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.", this), this.boundingBox.set(new f(-1 / 0, -1 / 0, -1 / 0), new f(1 / 0, 1 / 0, 1 / 0));
                return
            }
            if (t !== void 0) {
                if (this.boundingBox.setFromBufferAttribute(t), e)
                    for (let i = 0, s = e.length; i < s; i++) {
                        const n = e[i];
                        L.setFromBufferAttribute(n), this.morphTargetsRelative ? (W.addVectors(this.boundingBox.min, L.min), this.boundingBox.expandByPoint(W), W.addVectors(this.boundingBox.max, L.max), this.boundingBox.expandByPoint(W)) : (this.boundingBox.expandByPoint(L.min), this.boundingBox.expandByPoint(L.max))
                    }
            } else this.boundingBox.makeEmpty();
            (isNaN(this.boundingBox.min.x) || isNaN(this.boundingBox.min.y) || isNaN(this.boundingBox.min.z)) && nt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.', this)
        }
        computeBoundingSphere() {
            this.boundingSphere === null && (this.boundingSphere = new Ie);
            const t = this.attributes.position,
                e = this.morphAttributes.position;
            if (t && t.isGLBufferAttribute) {
                nt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.", this), this.boundingSphere.set(new f, 1 / 0);
                return
            }
            if (t) {
                const i = this.boundingSphere.center;
                if (L.setFromBufferAttribute(t), e)
                    for (let n = 0, h = e.length; n < h; n++) {
                        const a = e[n];
                        wt.setFromBufferAttribute(a), this.morphTargetsRelative ? (W.addVectors(L.min, wt.min), L.expandByPoint(W), W.addVectors(L.max, wt.max), L.expandByPoint(W)) : (L.expandByPoint(wt.min), L.expandByPoint(wt.max))
                    }
                L.getCenter(i);
                let s = 0;
                for (let n = 0, h = t.count; n < h; n++) W.fromBufferAttribute(t, n), s = Math.max(s, i.distanceToSquared(W));
                if (e)
                    for (let n = 0, h = e.length; n < h; n++) {
                        const a = e[n],
                            o = this.morphTargetsRelative;
                        for (let r = 0, u = a.count; r < u; r++) W.fromBufferAttribute(a, r), o && (xt.fromBufferAttribute(t, r), W.add(xt)), s = Math.max(s, i.distanceToSquared(W))
                    }
                this.boundingSphere.radius = Math.sqrt(s), isNaN(this.boundingSphere.radius) && nt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.', this)
            }
        }
        computeTangents() {
            const t = this.index,
                e = this.attributes;
            if (t === null || e.position === void 0 || e.normal === void 0 || e.uv === void 0) {
                nt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");
                return
            }
            const i = e.position,
                s = e.normal,
                n = e.uv;
            let h = this.getAttribute("tangent");
            (h === void 0 || h.count !== i.count) && (h = new Z(new Float32Array(4 * i.count), 4), this.setAttribute("tangent", h));
            const a = [],
                o = [],
                r = new Uint8Array(i.count);
            for (let M = 0; M < i.count; M++) a[M] = new f, o[M] = new f;
            const u = new f,
                l = new f,
                d = new f,
                c = new J,
                m = new J,
                p = new J,
                b = new f,
                g = new f;

            function k(M, x, z) {
                r[M] = r[x] = r[z] = 1, u.fromBufferAttribute(i, M), l.fromBufferAttribute(i, x), d.fromBufferAttribute(i, z), c.fromBufferAttribute(n, M), m.fromBufferAttribute(n, x), p.fromBufferAttribute(n, z), l.sub(u), d.sub(u), m.sub(c), p.sub(c);
                const S = 1 / (m.x * p.y - p.x * m.y);
                isFinite(S) && (b.copy(l).multiplyScalar(p.y).addScaledVector(d, -m.y).multiplyScalar(S), g.copy(d).multiplyScalar(m.x).addScaledVector(l, -p.x).multiplyScalar(S), a[M].add(b), a[x].add(b), a[z].add(b), o[M].add(g), o[x].add(g), o[z].add(g))
            }
            let R = this.groups;
            R.length === 0 && (R = [{
                start: 0,
                count: t.count
            }]);
            for (let M = 0, x = R.length; M < x; ++M) {
                const z = R[M],
                    S = z.start,
                    F = z.count;
                for (let C = S, _ = S + F; C < _; C += 3) k(t.getX(C + 0), t.getX(C + 1), t.getX(C + 2))
            }
            const A = new f,
                T = new f,
                w = new f,
                B = new f;

            function U(M) {
                w.fromBufferAttribute(s, M), B.copy(w);
                const x = a[M];
                A.copy(x), A.sub(w.multiplyScalar(w.dot(x))).normalize(), T.crossVectors(B, x);
                const S = T.dot(o[M]) < 0 ? -1 : 1;
                h.setXYZW(M, A.x, A.y, A.z, S)
            }
            for (let M = 0, x = i.count; M < x; ++M) r[M] && U(M);
            this._transformed = !0
        }
        computeVertexNormals() {
            const t = this.index,
                e = this.getAttribute("position");
            if (e !== void 0) {
                let i = this.getAttribute("normal");
                if (i === void 0 || i.count !== e.count) i = new Z(new Float32Array(e.count * 3), 3), this.setAttribute("normal", i);
                else
                    for (let d = 0, c = i.count; d < c; d++) i.setXYZ(d, 0, 0, 0);
                const s = new f,
                    n = new f,
                    h = new f,
                    a = new f,
                    o = new f,
                    r = new f,
                    u = new f,
                    l = new f;
                if (t)
                    for (let d = 0, c = t.count; d < c; d += 3) {
                        const m = t.getX(d + 0),
                            p = t.getX(d + 1),
                            b = t.getX(d + 2);
                        s.fromBufferAttribute(e, m), n.fromBufferAttribute(e, p), h.fromBufferAttribute(e, b), u.subVectors(h, n), l.subVectors(s, n), u.cross(l), a.fromBufferAttribute(i, m), o.fromBufferAttribute(i, p), r.fromBufferAttribute(i, b), a.add(u), o.add(u), r.add(u), i.setXYZ(m, a.x, a.y, a.z), i.setXYZ(p, o.x, o.y, o.z), i.setXYZ(b, r.x, r.y, r.z)
                    } else
                        for (let d = 0, c = e.count; d < c; d += 3) s.fromBufferAttribute(e, d + 0), n.fromBufferAttribute(e, d + 1), h.fromBufferAttribute(e, d + 2), u.subVectors(h, n), l.subVectors(s, n), u.cross(l), i.setXYZ(d + 0, u.x, u.y, u.z), i.setXYZ(d + 1, u.x, u.y, u.z), i.setXYZ(d + 2, u.x, u.y, u.z);
                this.normalizeNormals(), i.needsUpdate = !0
            }
        }
        normalizeNormals() {
            const t = this.attributes.normal;
            for (let e = 0, i = t.count; e < i; e++) W.fromBufferAttribute(t, e), W.normalize(), t.setXYZ(e, W.x, W.y, W.z)
        }
        toNonIndexed() {
            function t(a, o) {
                const r = a.array,
                    u = a.itemSize,
                    l = a.normalized,
                    d = new r.constructor(o.length * u);
                let c = 0,
                    m = 0;
                for (let p = 0, b = o.length; p < b; p++) {
                    a.isInterleavedBufferAttribute ? c = o[p] * a.data.stride + a.offset : c = o[p] * u;
                    for (let g = 0; g < u; g++) d[m++] = r[c++]
                }
                return new Z(d, u, l)
            }
            if (this.index === null) return G("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."), this;
            const e = new At,
                i = this.index.array,
                s = this.attributes;
            for (const a in s) {
                const o = s[a],
                    r = t(o, i);
                e.setAttribute(a, r)
            }
            const n = this.morphAttributes;
            for (const a in n) {
                const o = [],
                    r = n[a];
                for (let u = 0, l = r.length; u < l; u++) {
                    const d = r[u],
                        c = t(d, i);
                    o.push(c)
                }
                e.morphAttributes[a] = o
            }
            e.morphTargetsRelative = this.morphTargetsRelative;
            const h = this.groups;
            for (let a = 0, o = h.length; a < o; a++) {
                const r = h[a];
                e.addGroup(r.start, r.count, r.materialIndex)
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
                for (const r in o) o[r] !== void 0 && (t[r] = o[r]);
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
                const r = i[o];
                t.data.attributes[o] = r.toJSON(t.data)
            }
            const s = {};
            let n = !1;
            for (const o in this.morphAttributes) {
                const r = this.morphAttributes[o],
                    u = [];
                for (let l = 0, d = r.length; l < d; l++) {
                    const c = r[l];
                    u.push(c.toJSON(t.data))
                }
                u.length > 0 && (s[o] = u, n = !0)
            }
            n && (t.data.morphAttributes = s, t.data.morphTargetsRelative = this.morphTargetsRelative);
            const h = this.groups;
            h.length > 0 && (t.data.groups = JSON.parse(JSON.stringify(h)));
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
            for (const r in s) {
                const u = s[r];
                this.setAttribute(r, u.clone(e))
            }
            const n = t.morphAttributes;
            for (const r in n) {
                const u = [],
                    l = n[r];
                for (let d = 0, c = l.length; d < c; d++) u.push(l[d].clone(e));
                this.morphAttributes[r] = u
            }
            this.morphTargetsRelative = t.morphTargetsRelative;
            const h = t.groups;
            for (let r = 0, u = h.length; r < u; r++) {
                const l = h[r];
                this.addGroup(l.start, l.count, l.materialIndex)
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
    typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register", {
        detail: {
            revision: te
        }
    })), typeof window < "u" && (window.__THREE__ ? G("WARNING: Multiple instances of Three.js being imported.") : window.__THREE__ = te);
    const Jt = .75;

    function Pe(y, t) {
        const e = y.getIndex();
        if (!e || t < 2) return y.clone();
        const i = y.getAttribute("position"),
            s = y.getAttribute("normal"),
            n = Object.keys(y.attributes),
            h = n.map(x => y.getAttribute(x)),
            a = h.map(x => x.itemSize),
            o = i.count,
            r = e.count / 3,
            u = r * 3 * (t - 1),
            l = r * (t - 1) * (t - 2) / 2,
            d = o + u + l,
            c = a.map(x => new Float32Array(d * x)),
            m = h.map(x => x.array);
        for (let x = 0; x < m.length; x++) c[x].set(m[x].subarray(0, o * a[x]));
        const p = i.array,
            b = s.array,
            g = c[n.indexOf("position")];
        let k = o;
        const R = (x, z, S, F) => (z - p[x * 3]) * b[x * 3] + (S - p[x * 3 + 1]) * b[x * 3 + 1] + (F - p[x * 3 + 2]) * b[x * 3 + 2],
            A = (x, z, S, F, C, _) => {
                const E = k++;
                for (let St = 0; St < m.length; St++) {
                    const Tt = a[St],
                        De = c[St],
                        Kt = m[St];
                    for (let ft = 0; ft < Tt; ft++) De[E * Tt + ft] = F * Kt[x * Tt + ft] + C * Kt[z * Tt + ft] + _ * Kt[S * Tt + ft]
                }
                const I = g[E * 3],
                    D = g[E * 3 + 1],
                    P = g[E * 3 + 2],
                    it = R(x, I, D, P) * F * Jt,
                    st = R(z, I, D, P) * C * Jt,
                    Qt = R(S, I, D, P) * _ * Jt;
                return g[E * 3] = I - it * b[x * 3] - st * b[z * 3] - Qt * b[S * 3], g[E * 3 + 1] = D - it * b[x * 3 + 1] - st * b[z * 3 + 1] - Qt * b[S * 3 + 1], g[E * 3 + 2] = P - it * b[x * 3 + 2] - st * b[z * 3 + 2] - Qt * b[S * 3 + 2], E
            },
            T = new Map,
            w = (x, z, S) => {
                const F = Math.min(x, z),
                    C = Math.max(x, z),
                    _ = F === x ? S : t - S,
                    E = (F * o + C) * t + _;
                let I = T.get(E);
                return I === void 0 && (I = A(F, C, C, 1 - _ / t, _ / t, 0), T.set(E, I)), I
            },
            B = [],
            U = [];
        for (let x = 0; x < r; x++) {
            const z = e.getX(x * 3),
                S = e.getX(x * 3 + 1),
                F = e.getX(x * 3 + 2);
            U.length = 0;
            for (let _ = 0; _ <= t; _++)
                for (let E = 0; E <= _; E++) {
                    const I = (_ - E) / t,
                        D = E / t;
                    let P;
                    _ === 0 ? P = z : _ === t && E === 0 ? P = S : _ === t && E === t ? P = F : E === 0 ? P = w(z, S, _) : E === _ ? P = w(z, F, _) : _ === t ? P = w(S, F, E) : P = A(z, S, F, 1 - I - D, I, D), U.push(P)
                }
            const C = _ => _ * (_ + 1) / 2;
            for (let _ = 0; _ < t; _++)
                for (let E = 0; E <= _; E++) {
                    const I = U[C(_) + E],
                        D = U[C(_ + 1) + E],
                        P = U[C(_ + 1) + E + 1];
                    B.push(I, D, P), E < _ && B.push(I, P, U[C(_) + E + 1])
                }
        }
        const M = new At;
        return n.forEach((x, z) => {
            const S = c[z].subarray(0, k * a[z]);
            (x === "normal" || x === "tangent") && Ne(S, a[z], o), M.setAttribute(x, new Z(S, a[z]))
        }), M.setIndex(B), M
    }

    function Ne(y, t, e) {
        for (let i = e * t; i < y.length; i += t) {
            const s = Math.hypot(y[i], y[i + 1], y[i + 2]) || 1;
            y[i] /= s, y[i + 1] /= s, y[i + 2] /= s
        }
    }

    function We(y, t, e, i) {
        const s = y.getIndex(),
            n = y.getAttribute(t),
            h = Object.keys(y.attributes),
            a = h.map(A => y.getAttribute(A)),
            o = a.map(A => A.itemSize),
            r = n.count,
            u = A => n.array[A * n.itemSize + e] - i,
            l = o.map(() => []);
        let d = r;
        const c = new Map,
            m = (A, T) => {
                const w = Math.min(A, T),
                    B = Math.max(A, T),
                    U = w * r + B;
                let M = c.get(U);
                if (M === void 0) {
                    const x = u(w) / (u(w) - u(B));
                    a.forEach((z, S) => {
                        const F = o[S];
                        for (let C = 0; C < F; C++) l[S].push(z.array[w * F + C] * (1 - x) + z.array[B * F + C] * x)
                    }), M = d++, c.set(U, M)
                }
                return M
            },
            p = [],
            b = [];
        for (let A = 0; A < s.count; A += 3) {
            const T = [s.getX(A), s.getX(A + 1), s.getX(A + 2)],
                w = T.map(_ => u(_) >= 0);
            if (w[0] === w[1] && w[1] === w[2]) {
                (w[0] ? b : p).push(T[0], T[1], T[2]);
                continue
            }
            const B = w[0] === w[1] ? 2 : w[0] === w[2] ? 1 : 0,
                U = T[B],
                M = T[(B + 1) % 3],
                x = T[(B + 2) % 3],
                z = m(U, M),
                S = m(U, x),
                F = w[B] ? b : p,
                C = w[B] ? p : b;
            F.push(U, z, S), C.push(z, M, x, z, x, S)
        }
        const g = d,
            k = new Int32Array(g),
            R = A => {
                k.fill(-1);
                const T = new Int32Array(g);
                let w = 0;
                const B = new Uint32Array(A.length);
                for (let M = 0; M < A.length; M++) {
                    const x = A[M];
                    k[x] < 0 && (k[x] = w, T[w++] = x), B[M] = k[x]
                }
                const U = new At;
                return h.forEach((M, x) => {
                    const z = o[x],
                        S = a[x].array,
                        F = l[x],
                        C = new Float32Array(w * z);
                    for (let _ = 0; _ < w; _++) {
                        const E = T[_];
                        if (E < r)
                            for (let I = 0; I < z; I++) C[_ * z + I] = S[E * z + I];
                        else
                            for (let I = 0; I < z; I++) C[_ * z + I] = F[(E - r) * z + I]
                    }
                    U.setAttribute(M, new Z(C, z))
                }), U.setIndex(new Z(B, 1)), U
            };
        return {
            below: R(p),
            above: R(b)
        }
    }

    function de(y, t = !1) {
        const e = {};
        for (const [s, n] of Object.entries(y.attributes)) {
            const h = n.array;
            e[s] = {
                array: t ? h.slice() : h,
                size: n.itemSize
            }
        }
        const i = y.getIndex().array;
        return {
            attributes: e,
            index: t ? i.slice() : i
        }
    }

    function qe(y) {
        const t = new At;
        for (const [e, i] of Object.entries(y.attributes)) t.setAttribute(e, new Z(i.array, i.size));
        return t.setIndex(new Z(y.index, 1)), t
    }

    function me(y) {
        return [y.index.buffer, ...Object.values(y.attributes).map(t => t.array.buffer)]
    }
    self.onmessage = y => {
        const {
            id: t,
            level: e,
            wood: i
        } = y.data, s = Pe(qe(i), e), {
            below: n,
            above: h
        } = We(s, "extra", 0, .5), a = de(n), o = de(h);
        self.postMessage({
            id: t,
            bark: a,
            dead: o
        }, [...me(a), ...me(o)])
    }
})();