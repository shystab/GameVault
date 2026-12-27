// @__NO_SIDE_EFFECTS__
function si(e) {
  const t = /* @__PURE__ */ Object.create(null);
  for (const n of e.split(",")) t[n] = 1;
  return (n) => n in t;
}
const be = {}, Kt = [], ht = () => {
}, bl = () => !1, as = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // uppercase letter
(e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), us = (e) => e.startsWith("onUpdate:"), Ce = Object.assign, ii = (e, t) => {
  const n = e.indexOf(t);
  n > -1 && e.splice(n, 1);
}, Wo = Object.prototype.hasOwnProperty, de = (e, t) => Wo.call(e, t), ee = Array.isArray, Ot = (e) => rn(e) === "[object Map]", ln = (e) => rn(e) === "[object Set]", ki = (e) => rn(e) === "[object Date]", le = (e) => typeof e == "function", we = (e) => typeof e == "string", gt = (e) => typeof e == "symbol", ge = (e) => e !== null && typeof e == "object", _l = (e) => (ge(e) || le(e)) && le(e.then) && le(e.catch), wl = Object.prototype.toString, rn = (e) => wl.call(e), zo = (e) => rn(e).slice(8, -1), kl = (e) => rn(e) === "[object Object]", li = (e) => we(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, yn = /* @__PURE__ */ si(
  // the leading comma is intentional so empty string "" is also included
  ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
), Ko = 1e4, cs = (e) => {
  let t = /* @__PURE__ */ Object.create(null), n = 0;
  return ((s) => {
    const i = t[s];
    return i !== void 0 ? i : (++n > Ko && (t = /* @__PURE__ */ Object.create(null), n = 1), t[s] = e(s));
  });
}, Go = /-\w/g, Fe = /* @__PURE__ */ cs((e) => e.replace(Go, (t) => t.slice(1).toUpperCase())), Jo = /\B([A-Z])/g, Rt = /* @__PURE__ */ cs(
  (e) => e.replace(Jo, "-$1").toLowerCase()
), fs = /* @__PURE__ */ cs((e) => e.charAt(0).toUpperCase() + e.slice(1)), ks = /* @__PURE__ */ cs((e) => e ? `on${fs(e)}` : ""), pt = (e, t) => !Object.is(e, t), Kn = (e, ...t) => {
  for (let n = 0; n < e.length; n++)
    e[n](...t);
}, xl = (e, t, n, s = !1) => {
  Object.defineProperty(e, t, {
    configurable: !0,
    enumerable: !1,
    writable: s,
    value: n
  });
}, oi = (e) => {
  const t = parseFloat(e);
  return isNaN(t) ? e : t;
}, Yo = (e) => {
  const t = we(e) ? Number(e) : NaN;
  return isNaN(t) ? e : t;
};
let xi;
const ds = () => xi || (xi = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {});
function Mt(e) {
  if (ee(e)) {
    const t = {};
    for (let n = 0; n < e.length; n++) {
      const s = e[n], i = we(s) ? er(s) : Mt(s);
      if (i)
        for (const l in i)
          t[l] = i[l];
    }
    return t;
  } else if (we(e) || ge(e))
    return e;
}
const Xo = /;(?![^(]*\))/g, Zo = /:([^]+)/, Qo = /"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;
function er(e) {
  const t = {};
  return e.replace(Qo, (n) => n.startsWith("/*") ? "" : n).split(Xo).forEach((n) => {
    if (n) {
      const s = n.split(Zo);
      s.length > 1 && (t[s[0].trim()] = s[1].trim());
    }
  }), t;
}
function Be(e) {
  let t = "";
  if (we(e))
    t = e;
  else if (ee(e))
    for (let n = 0; n < e.length; n++) {
      const s = Be(e[n]);
      s && (t += s + " ");
    }
  else if (ge(e))
    for (const n in e)
      e[n] && (t += n + " ");
  return t.trim();
}
const tr = "itemscope,allowfullscreen,disablepictureinpicture,disableremoteplayback,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly", nr = /* @__PURE__ */ si(tr);
function Cl(e) {
  return !!e || e === "";
}
function sr(e, t, n) {
  if (e.length !== t.length) return !1;
  let s = !0;
  for (let i = 0; s && i < e.length; i++)
    s = an(e[i], t[i], n);
  return s;
}
function Ci(e, t, n) {
  if (e.size !== t.size) return !1;
  const s = Array.from(t), i = new Uint8Array(s.length);
  for (const l of e) {
    let o = -1;
    for (let r = 0; r < s.length; r++)
      if (!i[r] && an(l, s[r], n)) {
        o = r;
        break;
      }
    if (o < 0) return !1;
    i[o] = 1;
  }
  return !0;
}
function ir(e, t, n) {
  let s = Ot(e), i = Ot(t);
  if (s || i || (s = ln(e), i = ln(t), s || i))
    return s && i ? Ci(e, t, n) : !1;
  const l = Object.keys(e).length, o = Object.keys(t).length;
  if (l !== o)
    return !1;
  for (const r in e) {
    const a = de(e, r), g = de(t, r);
    if (a && !g || !a && g || !an(e[r], t[r], n))
      return !1;
  }
  return $i(e) === $i(t);
}
function Si(e, t, n, s) {
  n || (n = [/* @__PURE__ */ new Map(), /* @__PURE__ */ new Map()]);
  const [i, l] = n;
  if (i.has(e) || l.has(t))
    return i.get(e) === t && l.get(t) === e;
  i.set(e, t), l.set(t, e);
  const o = s(e, t, n);
  return i.delete(e), l.delete(t), o;
}
function an(e, t, n) {
  if (e === t) return !0;
  let s = ki(e), i = ki(t);
  return s || i ? s && i ? e.getTime() === t.getTime() : !1 : (s = gt(e), i = gt(t), s || i ? e === t : (s = ee(e), i = ee(t), s || i ? s && i ? Si(e, t, n, sr) : !1 : (s = ge(e), i = ge(t), s || i ? !s || !i ? !1 : Si(e, t, n, ir) : String(e) === String(t))));
}
function Sl(e, t) {
  return e.findIndex((n) => an(n, t));
}
function $i(e) {
  return Object.getPrototypeOf(e) === null && e[Symbol.toPrimitive] == null && typeof e.toString != "function" && typeof e.valueOf != "function" ? rn(e) : String(e);
}
const $l = (e) => !!(e && e.__v_isRef === !0), G = (e) => we(e) ? e : e == null ? "" : ee(e) || ge(e) && (e.toString === wl || !le(e.toString)) ? $l(e) ? G(e.value) : JSON.stringify(e, Ml, 2) : String(e), Ml = (e, t) => $l(t) ? Ml(e, t.value) : Ot(t) ? {
  [`Map(${t.size})`]: [...t.entries()].reduce(
    (n, [s, i], l) => (n[xs(s, l) + " =>"] = i, n),
    {}
  )
} : ln(t) ? {
  [`Set(${t.size})`]: [...t.values()].map((n) => xs(n))
} : gt(t) ? xs(t) : ge(t) && !ee(t) && !kl(t) ? String(t) : t, xs = (e, t = "") => {
  var n;
  return (
    // Symbol.description in es2019+ so we need to cast here to pass
    // the lib: es2016 check
    gt(e) ? `Symbol(${(n = e.description) != null ? n : t})` : e
  );
};
let $e;
class El {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t = !1) {
    this.detached = t, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this._warnOnRun = !0, this.__v_skip = !0, !t && $e && ($e.active ? (this.parent = $e, this.index = ($e.scopes || ($e.scopes = [])).push(
      this
    ) - 1) : (this._active = !1, this._warnOnRun = !1));
  }
  get active() {
    return this._active;
  }
  pause() {
    if (this._active) {
      this._isPaused = !0;
      let t, n;
      if (this.scopes) {
        const s = this.scopes.slice();
        for (t = 0, n = s.length; t < n; t++)
          s[t].pause();
      }
      for (t = 0, n = this.effects.length; t < n; t++)
        this.effects[t].pause();
    }
  }
  /**
   * Resumes the effect scope, including all child scopes and effects.
   */
  resume() {
    if (this._active && this._isPaused) {
      this._isPaused = !1;
      let t, n;
      if (this.scopes) {
        const i = this.scopes.slice();
        for (t = 0, n = i.length; t < n; t++)
          i[t].resume();
      }
      const s = this.effects.slice();
      for (t = 0, n = s.length; t < n; t++)
        s[t].resume();
    }
  }
  run(t) {
    if (this._active) {
      const n = $e;
      try {
        return $e = this, t();
      } finally {
        $e = n;
      }
    }
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  on() {
    ++this._on === 1 && (this.prevScope = $e, $e = this);
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  off() {
    if (this._on > 0 && --this._on === 0) {
      if ($e === this)
        $e = this.prevScope;
      else {
        let t = $e;
        for (; t; ) {
          if (t.prevScope === this) {
            t.prevScope = this.prevScope;
            break;
          }
          t = t.prevScope;
        }
      }
      this.prevScope = void 0;
    }
  }
  stop(t) {
    if (this._active) {
      this._active = !1;
      let n, s;
      for (n = 0, s = this.effects.length; n < s; n++)
        this.effects[n].stop();
      for (this.effects.length = 0, n = 0, s = this.cleanups.length; n < s; n++)
        this.cleanups[n]();
      if (this.cleanups.length = 0, this.scopes) {
        const i = this.scopes.slice();
        for (n = 0, s = i.length; n < s; n++)
          i[n].stop(!0);
        this.scopes.length = 0;
      }
      if (!this.detached && this.parent && !t) {
        const i = this.parent.scopes.pop();
        i && i !== this && (this.parent.scopes[this.index] = i, i.index = this.index);
      }
      this.parent = void 0;
    }
  }
}
function Tl() {
  return $e;
}
function lr(e, t = !1) {
  $e && ($e.active ? $e.cleanups.push(e) : e());
}
let _e;
const Cs = /* @__PURE__ */ new WeakSet();
class Al {
  constructor(t) {
    this.fn = t, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, $e && ($e.active ? $e.effects.push(this) : this.flags &= -2);
  }
  pause() {
    this.flags |= 64;
  }
  resume() {
    this.flags & 64 && (this.flags &= -65, Cs.has(this) && (Cs.delete(this), this.trigger()));
  }
  /**
   * @internal
   */
  notify() {
    this.flags & 2 && !(this.flags & 32) || this.flags & 8 || Pl(this);
  }
  run() {
    if (!(this.flags & 1))
      return this.fn();
    this.flags |= 2, Mi(this), Ol(this);
    const t = _e, n = tt;
    _e = this, tt = !0;
    try {
      return this.fn();
    } finally {
      Il(this), _e = t, tt = n, this.flags &= -3;
    }
  }
  stop() {
    if (this.flags & 1) {
      for (let t = this.deps; t; t = t.nextDep)
        ui(t);
      this.deps = this.depsTail = void 0, Mi(this), this.onStop && this.onStop(), this.flags &= -2;
    }
  }
  trigger() {
    this.flags & 64 ? Cs.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
  }
  /**
   * @internal
   */
  runIfDirty() {
    Vs(this) && this.run();
  }
  get dirty() {
    return Vs(this);
  }
}
let Ll = 0, bn, _n;
function Pl(e, t = !1) {
  if (e.flags |= 8, t) {
    e.next = _n, _n = e;
    return;
  }
  e.next = bn, bn = e;
}
function ri() {
  Ll++;
}
function ai() {
  if (--Ll > 0)
    return;
  if (_n) {
    let t = _n;
    for (_n = void 0; t; ) {
      const n = t.next;
      t.next = void 0, t.flags &= -9, t = n;
    }
  }
  let e;
  for (; bn; ) {
    let t = bn;
    for (bn = void 0; t; ) {
      const n = t.next;
      if (t.next = void 0, t.flags &= -9, t.flags & 1)
        try {
          t.trigger();
        } catch (s) {
          e || (e = s);
        }
      t = n;
    }
  }
  if (e) throw e;
}
function Ol(e) {
  for (let t = e.deps; t; t = t.nextDep)
    t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function Il(e) {
  let t, n = e.depsTail, s = n;
  for (; s; ) {
    const i = s.prevDep;
    s.version === -1 ? (s === n && (n = i), ui(s), or(s)) : t = s, s.dep.activeLink = s.prevActiveLink, s.prevActiveLink = void 0, s = i;
  }
  e.deps = t, e.depsTail = n;
}
function Vs(e) {
  for (let t = e.deps; t; t = t.nextDep)
    if (t.dep.version !== t.version || t.dep.computed && (jl(t.dep.computed) || t.dep.version !== t.version))
      return !0;
  return !!e._dirty;
}
function jl(e) {
  if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === $n) || (e.globalVersion = $n, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !Vs(e))))
    return;
  e.flags |= 2;
  const t = e.dep, n = _e, s = tt;
  _e = e, tt = !0;
  try {
    Ol(e);
    const i = e.fn(e._value);
    (t.version === 0 || pt(i, e._value)) && (e.flags |= 128, e._value = i, t.version++);
  } catch (i) {
    throw t.version++, i;
  } finally {
    _e = n, tt = s, Il(e), e.flags &= -3;
  }
}
function ui(e, t = !1) {
  const { dep: n, prevSub: s, nextSub: i } = e;
  if (s && (s.nextSub = i, e.prevSub = void 0), i && (i.prevSub = s, e.nextSub = void 0), n.subs === e && (n.subs = s, !s && n.computed)) {
    n.computed.flags &= -5;
    for (let l = n.computed.deps; l; l = l.nextDep)
      ui(l, !0);
  }
  !t && !--n.sc && n.map && n.map.delete(n.key);
}
function or(e) {
  const { prevDep: t, nextDep: n } = e;
  t && (t.nextDep = n, e.prevDep = void 0), n && (n.prevDep = t, e.nextDep = void 0);
}
let tt = !0;
const Rl = [];
function vt() {
  Rl.push(tt), tt = !1;
}
function mt() {
  const e = Rl.pop();
  tt = e === void 0 ? !0 : e;
}
function Mi(e) {
  const { cleanup: t } = e;
  if (e.cleanup = void 0, t) {
    const n = _e;
    _e = void 0;
    try {
      t();
    } finally {
      _e = n;
    }
  }
}
let $n = 0;
class rr {
  constructor(t, n) {
    this.sub = t, this.dep = n, this.version = n.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
  }
}
class ci {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t) {
    this.computed = t, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
  }
  track(t) {
    if (!_e || !tt || _e === this.computed)
      return;
    let n = this.activeLink;
    if (n === void 0 || n.sub !== _e)
      n = this.activeLink = new rr(_e, this), _e.deps ? (n.prevDep = _e.depsTail, _e.depsTail.nextDep = n, _e.depsTail = n) : _e.deps = _e.depsTail = n, Fl(n);
    else if (n.version === -1 && (n.version = this.version, n.nextDep)) {
      const s = n.nextDep;
      s.prevDep = n.prevDep, n.prevDep && (n.prevDep.nextDep = s), n.prevDep = _e.depsTail, n.nextDep = void 0, _e.depsTail.nextDep = n, _e.depsTail = n, _e.deps === n && (_e.deps = s);
    }
    return n;
  }
  trigger(t) {
    this.version++, $n++, this.notify(t);
  }
  notify(t) {
    ri();
    try {
      for (let n = this.subs; n; n = n.prevSub)
        n.sub.notify() && n.sub.dep.notify();
    } finally {
      ai();
    }
  }
}
function Fl(e) {
  if (e.dep.sc++, e.sub.flags & 4) {
    const t = e.dep.computed;
    if (t && !e.dep.subs) {
      t.flags |= 20;
      for (let s = t.deps; s; s = s.nextDep)
        Fl(s);
    }
    const n = e.dep.subs;
    n !== e && (e.prevSub = n, n && (n.nextSub = e)), e.dep.subs = e;
  }
}
const Hs = /* @__PURE__ */ new WeakMap(), Jt = /* @__PURE__ */ Symbol(
  ""
), Bs = /* @__PURE__ */ Symbol(
  ""
), on = /* @__PURE__ */ Symbol(
  ""
);
function Ae(e, t, n) {
  if (tt && _e) {
    let s = Hs.get(e);
    s || Hs.set(e, s = /* @__PURE__ */ new Map());
    let i = s.get(n);
    i || (s.set(n, i = new ci()), i.map = s, i.key = n), i.track();
  }
}
function St(e, t, n, s, i, l) {
  const o = Hs.get(e);
  if (!o) {
    $n++;
    return;
  }
  const r = (a) => {
    a && a.trigger();
  };
  if (ri(), t === "clear")
    o.forEach(r);
  else {
    const a = ee(e), g = a && li(n);
    if (a && n === "length") {
      const c = Number(s);
      o.forEach((m, w) => {
        (w === "length" || w === on || !gt(w) && w >= c) && r(m);
      });
    } else
      switch ((n !== void 0 || o.has(void 0)) && r(o.get(n)), g && r(o.get(on)), t) {
        case "add":
          a ? g && r(o.get("length")) : (r(o.get(Jt)), Ot(e) && r(o.get(Bs)));
          break;
        case "delete":
          a || (r(o.get(Jt)), Ot(e) && r(o.get(Bs)));
          break;
        case "set":
          Ot(e) && r(o.get(Jt));
          break;
      }
  }
  ai();
}
function Qt(e) {
  const t = /* @__PURE__ */ fe(e);
  return t === e || (Ae(t, "iterate", on), /* @__PURE__ */ We(e)) ? t : /* @__PURE__ */ nt(e) ? /* @__PURE__ */ Et(e) ? t.map((n) => It(ze(n))) : t.map(It) : t.map(ze);
}
function ps(e) {
  return Ae(e = /* @__PURE__ */ fe(e), "iterate", on), e;
}
const ar = (e) => It(ze(e));
function Ct(e) {
  return /* @__PURE__ */ nt(e) ? /* @__PURE__ */ Et(e) ? ar : It : ze;
}
const ur = {
  __proto__: null,
  [Symbol.iterator]() {
    return Ss(this, Symbol.iterator, Ct(this));
  },
  concat(...e) {
    return Qt(this).concat(
      ...e.map((t) => ee(t) ? Qt(t) : t)
    );
  },
  entries() {
    const e = Ct(this);
    return Ss(this, "entries", (t) => (t[1] = e(t[1]), t));
  },
  every(e, t) {
    return _t(this, "every", e, t, void 0, arguments);
  },
  filter(e, t) {
    return _t(
      this,
      "filter",
      e,
      t,
      (n) => n.map(Ct(this)),
      arguments
    );
  },
  find(e, t) {
    return _t(
      this,
      "find",
      e,
      t,
      // only the found item is wrapped, so read the flags only then
      (n) => Ct(this)(n),
      arguments
    );
  },
  findIndex(e, t) {
    return _t(this, "findIndex", e, t, void 0, arguments);
  },
  findLast(e, t) {
    return _t(
      this,
      "findLast",
      e,
      t,
      // only the found item is wrapped, so read the flags only then
      (n) => Ct(this)(n),
      arguments
    );
  },
  findLastIndex(e, t) {
    return _t(this, "findLastIndex", e, t, void 0, arguments);
  },
  // flat, flatMap could benefit from ARRAY_ITERATE but are not straight-forward to implement
  forEach(e, t) {
    return _t(this, "forEach", e, t, void 0, arguments);
  },
  includes(...e) {
    return $s(this, "includes", e);
  },
  indexOf(...e) {
    return $s(this, "indexOf", e);
  },
  join(e) {
    return Qt(this).join(e);
  },
  // keys() iterator only reads `length`, no optimization required
  lastIndexOf(...e) {
    return $s(this, "lastIndexOf", e);
  },
  map(e, t) {
    return _t(this, "map", e, t, void 0, arguments);
  },
  pop() {
    return cn(this, "pop");
  },
  push(...e) {
    return cn(this, "push", e);
  },
  reduce(e, ...t) {
    return Ti(this, "reduce", e, t);
  },
  reduceRight(e, ...t) {
    return Ti(this, "reduceRight", e, t);
  },
  shift() {
    return cn(this, "shift");
  },
  // slice could use ARRAY_ITERATE but also seems to beg for range tracking
  some(e, t) {
    return _t(this, "some", e, t, void 0, arguments);
  },
  splice(...e) {
    return cn(this, "splice", e);
  },
  toReversed() {
    return Qt(this).toReversed();
  },
  toSorted(e) {
    return Qt(this).toSorted(e);
  },
  toSpliced(...e) {
    return Qt(this).toSpliced(...e);
  },
  unshift(...e) {
    return cn(this, "unshift", e);
  },
  values() {
    return Ss(this, "values", Ct(this));
  }
};
function Ss(e, t, n) {
  const s = ps(e), i = s[t], l = i.call(s);
  if (s !== e && !/* @__PURE__ */ We(e)) {
    if (l[Symbol.toStringTag] === "Array Iterator") {
      const o = Object.create(Object.getPrototypeOf(l));
      return o.next = () => Ei(l.next(), n), i !== Dl[t] && Object.defineProperties(o, {
        return: {
          get() {
            const r = l.return;
            return typeof r == "function" ? r.bind(l) : r;
          }
        },
        throw: {
          get() {
            const r = l.throw;
            return typeof r == "function" ? r.bind(l) : r;
          }
        }
      }), o;
    }
    l._next = l.next, l.next = () => Ei(l._next(), n);
  }
  return l;
}
function Ei(e, t) {
  return e.done || (e.value = t(e.value)), e;
}
const Dl = Array.prototype;
function _t(e, t, n, s, i, l) {
  const o = ps(e), r = o !== e && !/* @__PURE__ */ We(e), a = o[t];
  if (a !== Dl[t]) {
    const m = a.apply(e, l);
    return r ? ze(m) : m;
  }
  let g = n;
  if (o !== e)
    if (r) {
      const m = Ct(e);
      g = function(w, P) {
        return n.call(this, m(w), P, e);
      };
    } else n.length > 2 && (g = function(m, w) {
      return n.call(this, m, w, e);
    });
  const c = a.call(o, g, s);
  return r && i ? i(c) : c;
}
function Ti(e, t, n, s) {
  const i = ps(e), l = i !== e && !/* @__PURE__ */ We(e);
  let o = n, r = !1;
  if (i !== e)
    if (l) {
      const g = Ct(e);
      r = s.length === 0, o = function(c, m, w) {
        return r && (r = !1, c = g(c)), n.call(this, c, g(m), w, e);
      };
    } else n.length > 3 && (o = function(g, c, m) {
      return n.call(this, g, c, m, e);
    });
  const a = i[t](o, ...s);
  return r ? Ct(e)(a) : a;
}
function $s(e, t, n) {
  const s = /* @__PURE__ */ fe(e);
  Ae(s, "iterate", on);
  const i = s[t](...n);
  return (i === -1 || i === !1) && /* @__PURE__ */ pi(n[0]) ? (n[0] = /* @__PURE__ */ fe(n[0]), s[t](...n)) : i;
}
function cn(e, t, n = []) {
  vt(), ri();
  const s = (/* @__PURE__ */ fe(e))[t].apply(e, n);
  return ai(), mt(), s;
}
const cr = /* @__PURE__ */ si("__proto__,__v_isRef,__isVue"), Nl = /* @__PURE__ */ new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(gt)
);
function fr(e) {
  gt(e) || (e = String(e));
  const t = /* @__PURE__ */ fe(this);
  return Ae(t, "has", e), t.hasOwnProperty(e);
}
class Vl {
  constructor(t = !1, n = !1) {
    this._isReadonly = t, this._isShallow = n;
  }
  get(t, n, s) {
    if (n === "__v_skip") return t.__v_skip;
    const i = this._isReadonly, l = this._isShallow;
    if (n === "__v_isReactive")
      return !i;
    if (n === "__v_isReadonly")
      return i;
    if (n === "__v_isShallow")
      return l;
    if (n === "__v_raw")
      return s === (i ? l ? wr : Ul : l ? ql : Bl).get(t) || // receiver is not the reactive proxy, but has the same prototype
      // this means the receiver is a user proxy of the reactive proxy
      Object.getPrototypeOf(t) === Object.getPrototypeOf(s) ? t : void 0;
    const o = ee(t);
    if (!i) {
      let a;
      if (o && (a = ur[n]))
        return a;
      if (n === "hasOwnProperty")
        return fr;
    }
    const r = Reflect.get(
      t,
      n,
      // if this is a proxy wrapping a ref, return methods using the raw ref
      // as receiver so that we don't have to call `toRaw` on the ref in all
      // its class methods
      /* @__PURE__ */ Ee(t) ? t : s
    );
    if ((gt(n) ? Nl.has(n) : cr(n)) || (i || Ae(t, "get", n), l))
      return r;
    if (/* @__PURE__ */ Ee(r)) {
      const a = o && li(n) ? r : r.value;
      return i && ge(a) ? /* @__PURE__ */ Us(a) : a;
    }
    return ge(r) ? i ? /* @__PURE__ */ Us(r) : /* @__PURE__ */ hs(r) : r;
  }
}
class Hl extends Vl {
  constructor(t = !1) {
    super(!1, t);
  }
  set(t, n, s, i) {
    let l = t[n];
    const o = ee(t) && li(n);
    if (!this._isShallow) {
      const g = /* @__PURE__ */ nt(l);
      if (!/* @__PURE__ */ We(s) && !/* @__PURE__ */ nt(s) && (l = /* @__PURE__ */ fe(l), s = /* @__PURE__ */ fe(s)), !o && /* @__PURE__ */ Ee(l) && !/* @__PURE__ */ Ee(s))
        return g || (l.value = s), !0;
    }
    const r = o ? Number(n) < t.length : de(t, n), a = Reflect.set(
      t,
      n,
      s,
      /* @__PURE__ */ Ee(t) ? t : i
    );
    return t === /* @__PURE__ */ fe(i) && a && (r ? pt(s, l) && St(t, "set", n, s) : St(t, "add", n, s)), a;
  }
  deleteProperty(t, n) {
    const s = de(t, n);
    t[n];
    const i = Reflect.deleteProperty(t, n);
    return i && s && St(t, "delete", n, void 0), i;
  }
  has(t, n) {
    const s = Reflect.has(t, n);
    return (!gt(n) || !Nl.has(n)) && Ae(t, "has", n), s;
  }
  ownKeys(t) {
    return Ae(
      t,
      "iterate",
      ee(t) ? "length" : Jt
    ), Reflect.ownKeys(t);
  }
}
class dr extends Vl {
  constructor(t = !1) {
    super(!0, t);
  }
  set(t, n) {
    return !0;
  }
  deleteProperty(t, n) {
    return !0;
  }
}
const pr = /* @__PURE__ */ new Hl(), hr = /* @__PURE__ */ new dr(), gr = /* @__PURE__ */ new Hl(!0);
const qs = (e) => e, Dn = (e) => Reflect.getPrototypeOf(e);
function vr(e, t, n) {
  return function(...s) {
    const i = this.__v_raw, l = /* @__PURE__ */ fe(i), o = Ot(l), r = e === "entries" || e === Symbol.iterator && o, a = e === "keys" && o, g = i[e](...s), c = n ? qs : t ? It : ze;
    return !t && Ae(
      l,
      "iterate",
      a ? Bs : Jt
    ), Ce(
      // inheriting all iterator properties
      Object.create(g),
      {
        // iterator protocol
        next() {
          const { value: m, done: w } = g.next();
          return w ? { value: m, done: w } : {
            value: r ? [c(m[0]), c(m[1])] : c(m),
            done: w
          };
        }
      }
    );
  };
}
function Nn(e) {
  return function(...t) {
    return e === "delete" ? !1 : e === "clear" ? void 0 : this;
  };
}
function mr(e, t) {
  const n = {
    get(i) {
      const l = this.__v_raw, o = /* @__PURE__ */ fe(l), r = /* @__PURE__ */ fe(i);
      e || (pt(i, r) && Ae(o, "get", i), Ae(o, "get", r));
      const { has: a } = Dn(o), g = t ? qs : e ? It : ze;
      if (a.call(o, i))
        return g(l.get(i));
      if (a.call(o, r))
        return g(l.get(r));
      l !== o && l.get(i);
    },
    get size() {
      const i = this.__v_raw;
      return !e && Ae(/* @__PURE__ */ fe(i), "iterate", Jt), i.size;
    },
    has(i) {
      const l = this.__v_raw, o = /* @__PURE__ */ fe(l), r = /* @__PURE__ */ fe(i);
      return e || (pt(i, r) && Ae(o, "has", i), Ae(o, "has", r)), i === r ? l.has(i) : l.has(i) || l.has(r);
    },
    forEach(i, l) {
      const o = this, r = o.__v_raw, a = /* @__PURE__ */ fe(r), g = t ? qs : e ? It : ze;
      return !e && Ae(a, "iterate", Jt), r.forEach((c, m) => i.call(l, g(c), g(m), o));
    }
  };
  return Ce(
    n,
    e ? {
      add: Nn("add"),
      set: Nn("set"),
      delete: Nn("delete"),
      clear: Nn("clear")
    } : {
      add(i) {
        const l = /* @__PURE__ */ fe(this), o = Dn(l), r = /* @__PURE__ */ fe(i), a = !t && !/* @__PURE__ */ We(i) && !/* @__PURE__ */ nt(i) ? r : i;
        return o.has.call(l, a) || pt(i, a) && o.has.call(l, i) || pt(r, a) && o.has.call(l, r) || (l.add(a), St(l, "add", a, a)), this;
      },
      set(i, l) {
        !t && !/* @__PURE__ */ We(l) && !/* @__PURE__ */ nt(l) && (l = /* @__PURE__ */ fe(l));
        const o = /* @__PURE__ */ fe(this), { has: r, get: a } = Dn(o);
        let g = r.call(o, i);
        g || (i = /* @__PURE__ */ fe(i), g = r.call(o, i));
        const c = a.call(o, i);
        return o.set(i, l), g ? pt(l, c) && St(o, "set", i, l) : St(o, "add", i, l), this;
      },
      delete(i) {
        const l = /* @__PURE__ */ fe(this), { has: o, get: r } = Dn(l);
        let a = o.call(l, i);
        a || (i = /* @__PURE__ */ fe(i), a = o.call(l, i)), r && r.call(l, i);
        const g = l.delete(i);
        return a && St(l, "delete", i, void 0), g;
      },
      clear() {
        const i = /* @__PURE__ */ fe(this), l = i.size !== 0, o = i.clear();
        return l && St(
          i,
          "clear",
          void 0,
          void 0
        ), o;
      }
    }
  ), [
    "keys",
    "values",
    "entries",
    Symbol.iterator
  ].forEach((i) => {
    n[i] = vr(i, e, t);
  }), n;
}
function fi(e, t) {
  const n = mr(e, t);
  return (s, i, l) => i === "__v_isReactive" ? !e : i === "__v_isReadonly" ? e : i === "__v_isShallow" ? t : i === "__v_raw" ? s : Reflect.get(
    de(n, i) && i in s ? n : s,
    i,
    l
  );
}
const yr = {
  get: /* @__PURE__ */ fi(!1, !1)
}, br = {
  get: /* @__PURE__ */ fi(!1, !0)
}, _r = {
  get: /* @__PURE__ */ fi(!0, !1)
};
const Bl = /* @__PURE__ */ new WeakMap(), ql = /* @__PURE__ */ new WeakMap(), Ul = /* @__PURE__ */ new WeakMap(), wr = /* @__PURE__ */ new WeakMap();
function kr(e) {
  switch (e) {
    case "Object":
    case "Array":
      return 1;
    case "Map":
    case "Set":
    case "WeakMap":
    case "WeakSet":
      return 2;
    default:
      return 0;
  }
}
// @__NO_SIDE_EFFECTS__
function hs(e) {
  return /* @__PURE__ */ nt(e) ? e : di(
    e,
    !1,
    pr,
    yr,
    Bl
  );
}
// @__NO_SIDE_EFFECTS__
function xr(e) {
  return di(
    e,
    !1,
    gr,
    br,
    ql
  );
}
// @__NO_SIDE_EFFECTS__
function Us(e) {
  return di(
    e,
    !0,
    hr,
    _r,
    Ul
  );
}
function di(e, t, n, s, i) {
  if (!ge(e) || e.__v_raw && !(t && e.__v_isReactive) || e.__v_skip || !Object.isExtensible(e))
    return e;
  const l = i.get(e);
  if (l)
    return l;
  const o = kr(zo(e));
  if (o === 0)
    return e;
  const r = new Proxy(
    e,
    o === 2 ? s : n
  );
  return i.set(e, r), r;
}
// @__NO_SIDE_EFFECTS__
function Et(e) {
  return /* @__PURE__ */ nt(e) ? /* @__PURE__ */ Et(e.__v_raw) : !!(e && e.__v_isReactive);
}
// @__NO_SIDE_EFFECTS__
function nt(e) {
  return !!(e && e.__v_isReadonly);
}
// @__NO_SIDE_EFFECTS__
function We(e) {
  return !!(e && e.__v_isShallow);
}
// @__NO_SIDE_EFFECTS__
function pi(e) {
  return e ? !!e.__v_raw : !1;
}
// @__NO_SIDE_EFFECTS__
function fe(e) {
  const t = e && e.__v_raw;
  return t ? /* @__PURE__ */ fe(t) : e;
}
function Cr(e) {
  return !de(e, "__v_skip") && Object.isExtensible(e) && xl(e, "__v_skip", !0), e;
}
const ze = (e) => ge(e) ? /* @__PURE__ */ hs(e) : e, It = (e) => ge(e) ? /* @__PURE__ */ Us(e) : e;
// @__NO_SIDE_EFFECTS__
function Ee(e) {
  return e ? e.__v_isRef === !0 : !1;
}
// @__NO_SIDE_EFFECTS__
function X(e) {
  return Wl(e, !1);
}
// @__NO_SIDE_EFFECTS__
function en(e) {
  return Wl(e, !0);
}
function Wl(e, t) {
  return /* @__PURE__ */ Ee(e) ? e : new Sr(e, t);
}
class Sr {
  constructor(t, n) {
    this.dep = new ci(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = n ? t : /* @__PURE__ */ fe(t), this._value = n ? t : ze(t), this.__v_isShallow = n;
  }
  get value() {
    return this.dep.track(), this._value;
  }
  set value(t) {
    const n = this._rawValue, s = this.__v_isShallow || /* @__PURE__ */ We(t) || /* @__PURE__ */ nt(t);
    t = s ? t : /* @__PURE__ */ fe(t), pt(t, n) && (this._rawValue = t, this._value = s ? t : ze(t), this.dep.trigger());
  }
}
function Z(e) {
  return /* @__PURE__ */ Ee(e) ? e.value : e;
}
const $r = {
  get: (e, t, n) => t === "__v_raw" ? e : Z(Reflect.get(e, t, n)),
  set: (e, t, n, s) => {
    const i = e[t];
    return /* @__PURE__ */ Ee(i) && !/* @__PURE__ */ Ee(n) ? (i.value = n, !0) : Reflect.set(e, t, n, s);
  }
};
function zl(e) {
  return /* @__PURE__ */ Et(e) ? e : new Proxy(e, $r);
}
class Mr {
  constructor(t, n, s) {
    this.fn = t, this.setter = n, this._value = void 0, this.dep = new ci(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = $n - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !n, this.isSSR = s;
  }
  /**
   * @internal
   */
  notify() {
    if (this.flags |= 16, !(this.flags & 8) && // avoid infinite self recursion
    _e !== this)
      return Pl(this, !0), !0;
  }
  get value() {
    const t = this.dep.track();
    return jl(this), t && (t.version = this.dep.version), this._value;
  }
  set value(t) {
    this.setter && this.setter(t);
  }
}
// @__NO_SIDE_EFFECTS__
function Er(e, t, n = !1) {
  let s, i;
  return le(e) ? s = e : (s = e.get, i = e.set), new Mr(s, i, n);
}
const Vn = {}, Yn = /* @__PURE__ */ new WeakMap();
let Ht;
function Tr(e, t = !1, n = Ht) {
  if (n) {
    let s = Yn.get(n);
    s || Yn.set(n, s = []), s.push(e);
  }
}
function Ar(e, t, n = be) {
  const { immediate: s, deep: i, once: l, scheduler: o, augmentJob: r, call: a, onStop: g } = n, c = (V) => i ? V : /* @__PURE__ */ We(V) || i === !1 || i === 0 ? ut(V, 1) : ut(V);
  let m, w, P, L, I = !1, M = !1;
  if (/* @__PURE__ */ Ee(e) ? (w = () => e.value, I = /* @__PURE__ */ We(e)) : /* @__PURE__ */ Et(e) ? (w = () => c(e), I = !0) : ee(e) ? (M = !0, I = e.some((V) => /* @__PURE__ */ Et(V) || /* @__PURE__ */ We(V)), w = () => e.map((V) => {
    if (/* @__PURE__ */ Ee(V))
      return V.value;
    if (/* @__PURE__ */ Et(V))
      return c(V);
    if (le(V))
      return a ? a(V, 2) : V();
  })) : le(e) ? t ? w = a ? () => a(e, 2) : e : w = () => {
    if (P) {
      vt();
      try {
        P();
      } finally {
        mt();
      }
    }
    const V = Ht;
    Ht = m;
    try {
      return a ? a(e, 3, [L]) : e(L);
    } finally {
      Ht = V;
    }
  } : w = ht, t && i) {
    const V = w, U = i === !0 ? 1 / 0 : i;
    w = () => ut(V(), M ? U + 1 : U);
  }
  const B = Tl(), N = () => {
    m.stop(), B && B.active && ii(B.effects, m);
  };
  let W = !1;
  if (l && t) {
    const V = t;
    t = (...U) => {
      W = !0;
      try {
        return V(...U);
      } finally {
        N();
      }
    };
  }
  let F = M ? new Array(e.length).fill(Vn) : Vn;
  const ne = (V) => {
    if (!(W || !(m.flags & 1) || !m.dirty && !V))
      if (t) {
        const U = m.run();
        if (V || i || I || (M ? U.some((O, $) => pt(O, F[$])) : pt(U, F))) {
          const O = Ht;
          vt();
          try {
            P && P(), Ht = m;
            const $ = [
              U,
              // pass undefined as the old value when it's changed for the first time
              F === Vn ? void 0 : M && F[0] === Vn ? [] : F,
              L
            ];
            F = U, a ? a(t, 3, $) : (
              // @ts-expect-error
              t(...$)
            );
          } finally {
            Ht = O, mt();
          }
        }
      } else
        m.run();
  };
  return r && r(ne), m = new Al(w), m.scheduler = o ? () => o(ne, !1) : ne, L = (V) => Tr(V, !1, m), P = m.onStop = () => {
    const V = Yn.get(m);
    if (V) {
      if (a)
        a(V, 4);
      else
        for (const U of V) U();
      Yn.delete(m);
    }
  }, g && (m.onStop = () => {
    P(), g();
  }), t ? s ? ne(!0) : F = m.run() : o ? o(ne.bind(null, !0), !0) : m.run(), N.pause = m.pause.bind(m), N.resume = m.resume.bind(m), N.stop = N, N;
}
function ut(e, t = 1 / 0, n) {
  if (t <= 0 || !ge(e) || e.__v_skip || (n = n || /* @__PURE__ */ new Map(), (n.get(e) || 0) >= t))
    return e;
  if (n.set(e, t), t--, /* @__PURE__ */ Ee(e))
    ut(e.value, t, n);
  else if (ee(e))
    if (/* @__PURE__ */ Et(e) && !/* @__PURE__ */ nt(e) && !/* @__PURE__ */ We(e)) {
      const s = /* @__PURE__ */ fe(e);
      Ae(s, "iterate", on);
      for (let i = 0; i < s.length; i++) {
        const l = s[i];
        ut(/* @__PURE__ */ Ee(l) ? l : ze(l), t, n);
      }
    } else
      for (let s = 0; s < e.length; s++)
        ut(e[s], t, n);
  else if (ln(e) || Ot(e))
    e.forEach((s) => {
      ut(s, t, n);
    });
  else if (kl(e)) {
    for (const i in e)
      ut(e[i], t, n);
    const s = /* @__PURE__ */ fe(e);
    for (const i of Object.getOwnPropertySymbols(s))
      Object.prototype.propertyIsEnumerable.call(s, i) && ut(e[i], t, n);
  }
  return e;
}
function Rn(e, t, n, s) {
  try {
    return s ? e(...s) : e();
  } catch (i) {
    gs(i, t, n);
  }
}
function Je(e, t, n, s) {
  if (le(e)) {
    const i = Rn(e, t, n, s);
    return i && _l(i) && i.catch((l) => {
      gs(l, t, n, void 0, !0);
    }), i;
  }
  if (ee(e)) {
    const i = [];
    for (let l = 0; l < e.length; l++)
      i.push(Je(e[l], t, n, s));
    return i;
  }
}
function gs(e, t, n, s = !0, i = !1) {
  const l = t ? t.vnode : null, { errorHandler: o, throwUnhandledErrorInProduction: r } = t && t.appContext.config || be;
  if (t) {
    let a = t.parent;
    const g = t.proxy, c = `https://vuejs.org/error-reference/#runtime-${n}`;
    for (; a; ) {
      const m = a.ec;
      if (m && !a.isUnmounted && // Async failures may outlive stopped scopes whose unmount effects
      // are deferred or discarded by Suspense.
      (!i || a.scope.active)) {
        for (let w = 0; w < m.length; w++)
          if (m[w](e, g, c) === !1)
            return;
      }
      a = a.parent;
    }
    if (o) {
      vt(), Rn(o, null, 10, [
        e,
        g,
        c
      ]), mt();
      return;
    }
  }
  Lr(e, n, l, s, r);
}
function Lr(e, t, n, s = !0, i = !1) {
  if (i)
    throw e;
  console.error(e);
}
const Re = [];
let Qe = -1;
const ct = [];
let Pt = null, tn = 0;
const Kl = /* @__PURE__ */ Promise.resolve();
let Xn = null;
function Mn(e) {
  const t = Xn || Kl;
  return e ? t.then(this ? e.bind(this) : e) : t;
}
function Pr(e) {
  let t = Qe + 1, n = Re.length;
  for (; t < n; ) {
    const s = t + n >>> 1, i = Re[s], l = En(i);
    l < e || l === e && i.flags & 2 ? t = s + 1 : n = s;
  }
  return t;
}
function vs(e) {
  if (!(e.flags & 1)) {
    const t = En(e), n = Re[Re.length - 1];
    !n || // fast path when the job id is larger than the tail
    !(e.flags & 2) && t >= En(n) ? Re.push(e) : Re.splice(Pr(t), 0, e), e.flags |= 1, Gl();
  }
}
function Gl() {
  Xn || (Xn = Kl.then(Xl));
}
function Or(e) {
  if (!ee(e))
    Pt && e.id === -1 ? Pt.splice(tn + 1, 0, e) : e.flags & 1 || (ct.push(e), e.flags |= 1);
  else
    for (let t = 0; t < e.length; t++)
      ct.push(e[t]);
  Gl();
}
function Jl(e, t, n, s = Qe + 1) {
  for (; s < Re.length; s++) {
    const i = Re[s];
    if (i && i.flags & 2) {
      if (e && i.id !== e.uid || t !== void 0 && !(i.id >= t))
        continue;
      Re.splice(s, 1), s = e ? s - 1 : Qe, i.flags & 4 && (i.flags &= -2), i(), i.flags & 4 || (i.flags &= -2);
    }
  }
}
function Yl(e, t, n = 0) {
  if (ct.length) {
    let s = ct, i = 0;
    if (t) {
      s = [];
      for (let o = 0; o < ct.length; o++) {
        const r = ct[o];
        (r.i !== void 0 ? !r.i || r.i.uid < n : t.has(r)) ? ct[i++] = r : s.push(r);
      }
    }
    const l = [...new Set(s)].sort((o, r) => En(o) - En(r));
    if (ct.length = i, Pt) {
      for (let o = 0; o < l.length; o++)
        Pt.push(l[o]);
      return;
    }
    for (Pt = l, tn = 0; tn < Pt.length; tn++) {
      const o = Pt[tn];
      o.flags & 4 && (o.flags &= -2), o.flags & 8 || o(), o.flags &= -2;
    }
    Pt = null, tn = 0;
  }
}
let Ms = !1;
function Ir(e, t) {
  if (Ms) {
    e();
    return;
  }
  const n = t === void 0 ? void 0 : new Set(ct);
  e(), Ms = !0;
  try {
    Jl(void 0, t), Yl(void 0, n, t);
  } finally {
    Ms = !1;
  }
}
const En = (e) => e.id == null ? e.flags & 2 ? -1 : 1 / 0 : e.id;
function Xl(e) {
  try {
    for (Qe = 0; Qe < Re.length; Qe++) {
      const t = Re[Qe];
      t && !(t.flags & 8) && (t.flags & 4 && (t.flags &= -2), Rn(
        t,
        t.i,
        t.i ? 15 : 14
      ), t.flags & 4 || (t.flags &= -2));
    }
  } finally {
    for (; Qe < Re.length; Qe++) {
      const t = Re[Qe];
      t && (t.flags &= -2);
    }
    Qe = -1, Re.length = 0, Yl(), Xn = null, (Re.length || ct.length) && Xl();
  }
}
let qe = null, Zl = null;
function Zn(e) {
  const t = qe;
  return qe = e, Zl = e && e.type.__scopeId || null, t;
}
function Ws(e, t = qe, n) {
  if (!t || e._n)
    return e;
  const s = (...i) => {
    s._d && ns(-1);
    const l = Zn(t), o = Xt.length;
    let r;
    try {
      r = e(...i);
    } finally {
      for (let a = Xt.length; a > o; a--) Mo();
      Zn(l), s._d && ns(1);
    }
    return r;
  };
  return s._n = !0, s._c = !0, s._d = !0, s;
}
function kt(e, t) {
  if (qe === null)
    return e;
  const n = ws(qe), s = e.dirs || (e.dirs = []);
  for (let i = 0; i < t.length; i++) {
    const l = t[i];
    let o = l[0];
    const r = l[1], a = l[2], g = l[3] === void 0 ? be : l[3];
    o && (le(o) && (o = {
      mounted: o,
      updated: o
    }), o.deep && ut(r), s.push({
      dir: o,
      instance: n,
      value: r,
      oldValue: void 0,
      arg: a,
      modifiers: g
    }));
  }
  return e;
}
function Ft(e, t, n, s) {
  let i = e;
  if (s === "beforeMount")
    e._mount = e;
  else if (s === "beforeUpdate") {
    const r = t && t._mount;
    r && (r._latest = e, e._mount = r);
  } else if (s === "mounted") {
    const r = e._latest;
    e._mount = e._latest = void 0, r && (i = r, r._mount = void 0);
  }
  const l = i.dirs, o = t && t.dirs;
  for (let r = 0; r < l.length; r++) {
    let a = l[r];
    o ? a.oldValue = o[r].value : s === "mounted" && a.oldValue !== void 0 && (a = Ce({}, a, { oldValue: void 0 }));
    let g = a.dir[s];
    g && (vt(), Je(g, n, 8, [
      e.el,
      a,
      i,
      t
    ]), mt());
  }
}
function jr(e, t) {
  if (Oe) {
    let n = Oe.provides;
    const s = Oe.parent && Oe.parent.provides;
    s === n && (n = Oe.provides = Object.create(s)), n[e] = t;
  }
}
function Gn(e, t, n = !1) {
  const s = Lo();
  if (s || sn) {
    let i = sn ? sn._context.provides : s ? s.parent == null || s.ce ? s.vnode.appContext && s.vnode.appContext.provides : s.parent.provides : void 0;
    if (i && e in i)
      return i[e];
    if (arguments.length > 1)
      return n && le(t) ? t.call(s && s.proxy) : t;
  }
}
const Rr = /* @__PURE__ */ Symbol.for("v-scx"), Fr = () => Gn(Rr);
function nn(e, t, n) {
  return Ql(e, t, n);
}
function Ql(e, t, n = be) {
  const { immediate: s, deep: i, flush: l, once: o } = n, r = Ce({}, n), a = t && s || !t && l !== "post";
  let g;
  if (In) {
    if (l === "sync") {
      const L = Fr();
      g = L.__watcherHandles || (L.__watcherHandles = []);
    } else if (!a) {
      const L = () => {
      };
      return L.stop = ht, L.resume = ht, L.pause = ht, L;
    }
  }
  let c = Oe, m;
  if (c && Tl() !== c.scope)
    if (c.scope.active) {
      const L = c.scope.run(() => new El());
      L.run(
        () => lr(
          () => (
            // deferred: the watchers this unmount stops still report to the owner
            Promise.resolve().then(() => {
              c = null, m && (m.i = null);
            })
          )
        )
      ), r.onStop = () => L.stop();
    } else
      c = null;
  r.call = (L, I, M) => Je(L, c, I, M);
  let w = !1;
  l === "post" ? r.scheduler = (L) => {
    L.i = c, Le(L, c && c.suspense);
  } : l !== "sync" && (w = !0, r.scheduler = (L, I) => {
    I ? L() : vs(L);
  }), r.augmentJob = (L) => {
    m = L, t && (L.flags |= 4), w && (L.flags |= 2, c && (L.id = c.uid, L.i = c));
  };
  const P = Ar(e, t, r);
  return In && (g ? g.push(P) : a && P()), P;
}
function Dr(e, t, n) {
  const s = this.proxy, i = we(e) ? e.includes(".") ? eo(s, e) : () => s[e] : e.bind(s, s);
  let l;
  le(t) ? l = t : (l = t.handler, n = t);
  const o = Fn(this), r = Ql(i, l.bind(s), n);
  return o(), r;
}
function eo(e, t) {
  const n = t.split(".");
  return () => {
    let s = e;
    for (let i = 0; i < n.length && s; i++)
      s = s[n[i]];
    return s;
  };
}
const Lt = /* @__PURE__ */ new WeakMap(), to = /* @__PURE__ */ Symbol("_vte"), ms = (e) => e.__isTeleport, Ut = (e) => e && (e.disabled || e.disabled === ""), Nr = (e) => e && (e.defer || e.defer === ""), Ai = (e) => typeof SVGElement < "u" && e instanceof SVGElement, Li = (e) => typeof MathMLElement == "function" && e instanceof MathMLElement, zs = (e, t) => {
  const n = e && e.to;
  return we(n) ? t ? t(n) : null : n;
}, Vr = {
  name: "Teleport",
  __isTeleport: !0,
  process(e, t, n, s, i, l, o, r, a, g) {
    const {
      mc: c,
      pc: m,
      pbc: w,
      o: { insert: P, querySelector: L, createText: I, createComment: M, parentNode: B }
    } = g, N = Ut(t.props);
    let { dynamicChildren: W } = t;
    const F = (U, O, $) => {
      U.shapeFlag & 16 && c(
        U.children,
        O,
        $,
        i,
        l,
        o,
        r,
        a
      );
    }, ne = (U = t) => {
      const O = Ut(U.props), $ = U.target = zs(U.props, L), j = Ks($, U, I, P);
      $ && (o !== "svg" && Ai($) ? o = "svg" : o !== "mathml" && Li($) && (o = "mathml"), i && i.isCE && (i.ce._teleportTargets || (i.ce._teleportTargets = /* @__PURE__ */ new Set())).add($), O || (F(U, $, j), gn(U, !1)));
    }, V = (U) => {
      const O = () => {
        if (Lt.get(U) === O) {
          if (Lt.delete(U), Ut(U.props)) {
            const $ = B(U.el) || n;
            F(U, $, U.anchor), gn(U, !0);
          }
          ne(U);
        }
      };
      Lt.set(U, O), Le(O, l);
    };
    if (e == null) {
      const U = t.el = I(""), O = t.anchor = I("");
      if (P(U, n, s), P(O, n, s), Nr(t.props) || l && l.pendingBranch) {
        V(t);
        return;
      }
      N && (F(t, n, O), gn(t, !0)), ne();
    } else {
      t.el = e.el;
      const U = t.anchor = e.anchor, O = Lt.get(e);
      if (O) {
        O.flags |= 8, Lt.delete(e), V(t);
        return;
      }
      t.targetStart = e.targetStart;
      const $ = t.target = e.target, j = t.targetAnchor = e.targetAnchor, A = Ut(e.props), T = A ? n : $, te = A ? U : j;
      if (o === "svg" || Ai($) ? o = "svg" : (o === "mathml" || Li($)) && (o = "mathml"), W ? (w(
        e.dynamicChildren,
        W,
        T,
        i,
        l,
        o,
        r
      ), yi(e, t, !0)) : a || m(
        e,
        t,
        T,
        te,
        i,
        l,
        o,
        r,
        !1
      ), N)
        A ? t.props && e.props && t.props.to !== e.props.to && (t.props.to = e.props.to) : Hn(
          t,
          n,
          U,
          g,
          1
        );
      else if ((t.props && t.props.to) !== (e.props && e.props.to)) {
        const se = zs(t.props, L);
        se && (t.target = se, Hn(
          t,
          se,
          null,
          g,
          0
        ));
      } else A && Hn(
        t,
        $,
        j,
        g,
        1
      );
      gn(t, N);
    }
  },
  remove(e, t, n, { um: s, o: { remove: i } }, l) {
    const {
      shapeFlag: o,
      children: r,
      anchor: a,
      targetStart: g,
      targetAnchor: c,
      target: m,
      props: w
    } = e, P = Ut(w), L = l || !P, I = Lt.get(e);
    if (I && (I.flags |= 8, Lt.delete(e)), m && (i(g), i(c)), l && i(a), !I && (P || m) && o & 16)
      for (let M = 0; M < r.length; M++) {
        const B = r[M];
        s(
          B,
          t,
          n,
          L,
          !!B.dynamicChildren
        );
      }
  },
  move: Hn,
  hydrate: Hr
};
function Hn(e, t, n, { o: { insert: s }, m: i }, l = 2) {
  l === 0 && (e.targetStart && s(e.targetStart, t, n), s(e.targetAnchor, t, n), n = e.targetAnchor);
  const { el: o, anchor: r, shapeFlag: a, children: g, props: c } = e, m = l === 2;
  if (m && s(o, t, n), !Lt.has(e) && (!m || Ut(c)) && a & 16)
    for (let w = 0; w < g.length; w++)
      i(
        g[w],
        t,
        n,
        2
      );
  m && s(r, t, n);
}
function Hr(e, t, n, s, i, l, {
  o: { nextSibling: o, parentNode: r, querySelector: a, insert: g, createText: c }
}, m) {
  function w(M, B) {
    let N = B;
    for (; N; ) {
      if (N && N.nodeType === 8) {
        if (N.data === "teleport start anchor")
          t.targetStart = N;
        else if (N.data === "teleport anchor") {
          t.targetAnchor = N, M._lpa = t.targetAnchor && o(t.targetAnchor);
          break;
        }
      }
      N = o(N);
    }
  }
  function P(M, B) {
    B.anchor = m(
      o(M),
      B,
      r(M),
      n,
      s,
      i,
      l
    );
  }
  const L = t.target = zs(
    t.props,
    a
  ), I = Ut(t.props);
  if (L) {
    const M = L._lpa || L.firstChild;
    if (t.shapeFlag & 16)
      if (I)
        w(L, M), P(e, t), t.targetAnchor || Ks(
          L,
          t,
          c,
          g,
          // if target is the same as the main view, insert anchors before current node
          // to avoid hydrating mismatch
          r(e) === L ? e : null
        );
      else {
        t.anchor = o(e), w(L, M);
        const B = !!t.targetAnchor;
        B || Ks(L, t, c, g), m(
          // #15937 without SSR anchors, mount instead of hydrating unrelated nodes.
          B ? M && o(M) : null,
          t,
          L,
          n,
          s,
          i,
          l,
          t.targetAnchor
        );
      }
    gn(t, I);
  } else I && t.shapeFlag & 16 && (P(e, t), t.targetStart = e, t.targetAnchor = o(e));
  return t.anchor && o(t.anchor);
}
const Br = Vr;
function gn(e, t) {
  const n = e.ctx;
  n && n.ut && (t ? n.ut(e.el, e.anchor) : n.ut(e.targetStart, e.targetAnchor));
}
function Ks(e, t, n, s, i = null) {
  const l = t.targetStart = n(""), o = t.targetAnchor = n("");
  return l[to] = o, e && (s(l, e, i), s(o, e, i)), o;
}
const He = /* @__PURE__ */ Symbol("_leaveCb"), fn = /* @__PURE__ */ Symbol("_enterCb");
function qr() {
  const e = {
    isMounted: !1,
    isLeaving: !1,
    isUnmounting: !1,
    leavingVNodes: /* @__PURE__ */ new Map()
  };
  return hi(() => {
    e.isMounted = !0;
  }), gi(() => {
    e.isUnmounting = !0;
  }), e;
}
const Ge = [Function, Array], no = {
  mode: String,
  appear: Boolean,
  persisted: Boolean,
  // enter
  onBeforeEnter: Ge,
  onEnter: Ge,
  onAfterEnter: Ge,
  onEnterCancelled: Ge,
  // leave
  onBeforeLeave: Ge,
  onLeave: Ge,
  onAfterLeave: Ge,
  onLeaveCancelled: Ge,
  // appear
  onBeforeAppear: Ge,
  onAppear: Ge,
  onAfterAppear: Ge,
  onAppearCancelled: Ge
}, Ur = {
  name: "BaseTransition",
  props: no,
  setup(e, { slots: t }) {
    const n = Lo(), s = qr();
    return () => {
      const i = t.default && lo(t.default(), !0), l = i && i.length ? so(i) : (
        // Keep explicit default-slot conditionals on the same transition path
        // as regular v-if branches, which render a comment placeholder.
        n.subTree ? ie() : void 0
      );
      if (!l)
        return;
      const o = /* @__PURE__ */ fe(e), { mode: r } = o;
      if (s.isLeaving)
        return Es(l);
      const a = Qn(l);
      if (!a)
        return Es(l);
      const g = Gs(
        a,
        o,
        s,
        n
      );
      a.type !== Ie && Yt(a, g);
      let c = n.subTree && Qn(n.subTree);
      if (c && c.type !== Ie && !Wt(c, a) && Tn(n.subTree)) {
        let m = Gs(
          c,
          o,
          s,
          n
        );
        if (Yt(c, m), r === "out-in" && a.type !== Ie)
          return s.isLeaving = !0, m.afterLeave = () => {
            if (s.isLeaving = !1, !(n.job.flags & 8))
              if (n.effect.flags & 2) {
                const w = () => {
                  n.job.flags & 8 || n.update();
                };
                w.i = n, vs(w);
              } else
                n.update();
            delete m.afterLeave, c = void 0;
          }, Es(l);
        r === "in-out" && a.type !== Ie ? m.delayLeave = (w, P, L) => {
          const I = io(
            s,
            c
          );
          I[String(c.key)] = c, w[He] = () => {
            P(), w[He] = void 0, delete g.delayedLeave, delete m.delayLeave, c = void 0;
          }, g.delayedLeave = () => {
            L(), delete g.delayedLeave, delete m.delayLeave, c = void 0;
          };
        } : c = void 0;
      } else c && (c = void 0);
      return l;
    };
  }
};
function so(e) {
  let t = e[0];
  if (e.length > 1) {
    for (const n of e)
      if (n.type !== Ie) {
        t = n;
        break;
      }
  }
  return t;
}
const Wr = Ur;
function io(e, t) {
  const { leavingVNodes: n } = e;
  let s = n.get(t.type);
  return s || (s = /* @__PURE__ */ Object.create(null), n.set(t.type, s)), s;
}
function Gs(e, t, n, s) {
  const {
    appear: i,
    mode: l,
    persisted: o = !1,
    onBeforeEnter: r,
    onEnter: a,
    onAfterEnter: g,
    onEnterCancelled: c,
    onBeforeLeave: m,
    onLeave: w,
    onAfterLeave: P,
    onLeaveCancelled: L,
    onBeforeAppear: I,
    onAppear: M,
    onAfterAppear: B,
    onAppearCancelled: N
  } = t, W = String(e.key), F = io(n, e), ne = (O, $) => {
    O && Je(
      O,
      s,
      9,
      $
    );
  }, V = (O, $) => {
    const j = $[1];
    ne(O, $), ee(O) ? O.every((A) => A.length <= 1) && j() : O.length <= 1 && j();
  }, U = {
    mode: l,
    persisted: o,
    beforeEnter(O) {
      let $ = r;
      if (!n.isMounted)
        if (i)
          $ = I || r;
        else
          return;
      O[He] && O[He](
        !0
        /* cancelled */
      );
      const j = F[W];
      if (j && Wt(e, j)) {
        let A = j.el[He];
        if (!A) {
          const T = Tn(j);
          A = T && T.el[He];
        }
        A && A();
      }
      ne($, [O]);
    },
    enter(O) {
      if (O[He]) {
        U.delayedLeave && U.delayedLeave();
        return;
      }
      let $ = a, j = g, A = c;
      if (!n.isMounted)
        if (i)
          $ = M || a, j = B || g, A = N || c;
        else
          return;
      let T = !1;
      O[fn] = (se) => {
        T || (T = !0, se ? ne(A, [O]) : ne(j, [O]), U.delayedLeave && U.delayedLeave(), O[fn] = void 0);
      };
      const te = O[fn].bind(null, !1);
      $ ? V($, [O, te]) : te();
    },
    leave(O, $) {
      const j = String(e.key);
      if (O[fn] && O[fn](
        !0
        /* cancelled */
      ), n.isUnmounting)
        return $();
      ne(m, [O]);
      let A = !1;
      O[He] = (te) => {
        A || (A = !0, $(), te ? ne(L, [O]) : ne(P, [O]), O[He] = void 0, F[j] === e && delete F[j]);
      };
      const T = O[He].bind(null, !1);
      F[j] = e, w ? V(w, [O, T]) : T();
    },
    clone(O) {
      const $ = Gs(O, t, n, s);
      return $.afterLeave = () => {
        U.afterLeave && U.afterLeave();
      }, $.delayLeave = (j, A, T) => {
        U.delayLeave ? U.delayLeave(j, A, T) : T();
      }, $.delayedLeave = () => {
        U.delayedLeave && U.delayedLeave();
      }, $;
    }
  };
  return U;
}
function Es(e) {
  if (ys(e))
    return e = jt(e), e.children = null, e;
}
function Qn(e) {
  if (!ys(e))
    return ms(e.type) && e.children ? so(e.children) : e;
  if (e.component)
    return e.component.subTree;
  const { shapeFlag: t, children: n } = e;
  if (n) {
    if (t & 16)
      return n[0];
    if (t & 32 && le(n.default))
      return n.default();
  }
}
function Yt(e, t) {
  if (e.shapeFlag & 6 && e.component) {
    e.transition = t;
    const n = e.component.subTree;
    Yt(
      ms(n.type) && Qn(n) || n,
      t
    );
  } else if (e.shapeFlag & 128) {
    const n = e.suspense;
    if (n) {
      const s = n.isHydrating ? n.pendingBranch : n.activeBranch;
      s && Yt(s, t.clone(s));
    } else
      e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback);
  } else if (e.transition = t, e.type === ae && ee(e.children)) {
    const n = go(e.children, !1);
    n && Yt(n, t);
  }
}
function lo(e, t = !1, n) {
  let s = [], i = 0;
  for (let l = 0; l < e.length; l++) {
    let o = e[l];
    const r = n == null ? o.key : String(n) + String(o.key != null ? o.key : l);
    o.type === ae ? (o.patchFlag & 128 && i++, s = s.concat(
      lo(o.children, t, r)
    )) : (t || o.type !== Ie) && s.push(r != null ? jt(o, { key: r }) : o);
  }
  if (i > 1)
    for (let l = 0; l < s.length; l++)
      s[l].patchFlag = -2;
  return s;
}
function Tn(e) {
  if (e.component)
    return Tn(e.component.subTree);
  if (e.type === ae) {
    const t = ee(e.children) && go(e.children, !1);
    return t ? Tn(t) : void 0;
  }
  if (e.type !== Ie)
    return e;
}
// @__NO_SIDE_EFFECTS__
function un(e, t) {
  return le(e) ? (
    // #8236: extend call and options.name access are considered side-effects
    // by Rollup, so we have to wrap it in a pure-annotated IIFE.
    Ce({ name: e.name }, t, { setup: e })
  ) : e;
}
function oo(e) {
  e.ids = [e.ids[0] + e.ids[2]++ + "-", 0, 0];
}
function Pi(e, t) {
  let n;
  return !!((n = Object.getOwnPropertyDescriptor(e, t)) && !n.configurable);
}
const es = /* @__PURE__ */ new WeakMap();
function wn(e, t, n, s, i = !1) {
  if (ee(e)) {
    e.forEach(
      (I, M) => wn(
        I,
        t && (ee(t) ? t[M] : t),
        n,
        s,
        i
      )
    );
    return;
  }
  if (kn(s) && !i) {
    s.shapeFlag & 512 && s.type.__asyncResolved && s.component.subTree.component && wn(e, t, n, s.component.subTree);
    return;
  }
  const l = s.shapeFlag & 4 ? ws(s.component) : s.el, o = i ? null : l, { i: r, r: a } = e, g = t && t.r, c = r.refs === be ? r.refs = {} : r.refs, m = r.setupState, w = /* @__PURE__ */ fe(m), P = m === be ? bl : (I) => Pi(c, I) ? !1 : de(w, I), L = (I, M) => !(M && Pi(c, M));
  if (g != null && g !== a) {
    if (Oi(t), we(g))
      c[g] = null, P(g) && (m[g] = null);
    else if (/* @__PURE__ */ Ee(g)) {
      const I = t;
      L(g, I.k) && (g.value = null), I.k && (c[I.k] = null);
    }
  }
  if (le(a))
    Rn(a, r, 12, [o, c]);
  else {
    const I = we(a), M = /* @__PURE__ */ Ee(a);
    if (I || M) {
      const B = () => {
        if (e.f) {
          const N = I ? P(a) ? m[a] : c[a] : L() || !e.k ? a.value : c[e.k];
          if (i)
            ee(N) && ii(N, l);
          else if (ee(N))
            N.includes(l) || N.push(l);
          else if (I)
            c[a] = [l], P(a) && (m[a] = c[a]);
          else {
            const W = [l];
            L(a, e.k) && (a.value = W), e.k && (c[e.k] = W);
          }
        } else I ? (c[a] = o, P(a) && (m[a] = o)) : M && (L(a, e.k) && (a.value = o), e.k && (c[e.k] = o));
      };
      if (o) {
        const N = () => {
          B(), es.delete(e);
        };
        N.id = -1, es.set(e, N), Le(N, n);
      } else
        Oi(e), B();
    }
  }
}
function Oi(e) {
  const t = es.get(e);
  t && (t.flags |= 8, es.delete(e));
}
ds().requestIdleCallback;
ds().cancelIdleCallback;
const kn = (e) => !!e.type.__asyncLoader, ys = (e) => e.type.__isKeepAlive;
function zr(e, t) {
  ro(e, "a", t);
}
function Kr(e, t) {
  ro(e, "da", t);
}
function ro(e, t, n = Oe) {
  const s = e.__wdc || (e.__wdc = () => {
    let i = n;
    for (; i; ) {
      if (i.isDeactivated)
        return;
      i = i.parent;
    }
    return e();
  });
  if (An(t, s, n), n) {
    let i = n.parent;
    for (; i && i.parent; )
      ys(i.parent.vnode) && Gr(s, t, n, i), i = i.parent;
  }
}
function Gr(e, t, n, s) {
  const i = An(
    t,
    e,
    s,
    !0
    /* prepend */
  ), l = An(
    "um",
    () => ii(s[t], i),
    n
  );
  l.flags = 16;
}
function An(e, t, n = Oe, s = !1) {
  if (n) {
    const i = n[e] || (n[e] = []), l = t.__weh || (t.__weh = (...o) => {
      vt();
      const r = Fn(n), a = Je(t, n, e, o);
      return r(), mt(), a;
    });
    return s ? i.unshift(l) : i.push(l), l;
  }
}
const Tt = (e) => (t, n = Oe) => {
  (!In || e === "sp") && An(e, (...s) => t(...s), n);
}, Jr = Tt("bm"), hi = Tt("m"), Yr = Tt(
  "bu"
), Xr = Tt("u"), gi = Tt(
  "bum"
), ao = Tt("um"), Zr = Tt(
  "sp"
), Qr = Tt("rtg"), ea = Tt("rtc");
function ta(e, t = Oe) {
  An("ec", e, t);
}
const na = "components", uo = /* @__PURE__ */ Symbol.for("v-ndc");
function sa(e) {
  return we(e) ? ia(na, e, !1) || e : e || uo;
}
function ia(e, t, n = !0, s = !1) {
  const i = qe || Oe;
  if (i) {
    const l = i.type;
    {
      const r = qa(
        l,
        !1
      );
      if (r && (r === t || r === Fe(t) || r === fs(Fe(t))))
        return l;
    }
    const o = (
      // local registration
      // check instance[type] first which is resolved for options API
      Ii(i[e] || l[e], t) || // global registration
      Ii(i.appContext[e], t)
    );
    return !o && s ? l : o;
  }
}
function Ii(e, t) {
  return e && (e[t] || e[Fe(t)] || e[fs(Fe(t))]);
}
function et(e, t, n, s) {
  let i;
  const l = n, o = ee(e);
  if (o || we(e)) {
    const r = o && /* @__PURE__ */ Et(e);
    let a = !1, g = !1;
    r && (a = !/* @__PURE__ */ We(e), g = /* @__PURE__ */ nt(e), e = ps(e)), i = new Array(e.length);
    for (let c = 0, m = e.length; c < m; c++)
      i[c] = t(
        a ? g ? It(ze(e[c])) : ze(e[c]) : e[c],
        c,
        void 0,
        l
      );
  } else if (typeof e == "number")
    if (!Number.isInteger(e) || e < 0)
      i = [];
    else {
      i = new Array(e);
      for (let r = 0; r < e; r++)
        i[r] = t(r + 1, r, void 0, l);
    }
  else if (ge(e))
    if (e[Symbol.iterator])
      i = Array.from(
        e,
        (r, a) => t(r, a, void 0, l)
      );
    else {
      const r = Object.keys(e);
      i = new Array(r.length);
      for (let a = 0, g = r.length; a < g; a++) {
        const c = r[a];
        i[a] = t(e[c], c, a, l);
      }
    }
  else
    i = [];
  return i;
}
const Js = (e) => e ? Po(e) ? ws(e) : Js(e.parent) : null, xn = (
  // Move PURE marker to new line to workaround compiler discarding it
  // due to type annotation
  /* @__PURE__ */ Ce(/* @__PURE__ */ Object.create(null), {
    $: (e) => e,
    $el: (e) => e.vnode.el,
    $data: (e) => e.data,
    $props: (e) => e.props,
    $attrs: (e) => e.attrs,
    $slots: (e) => e.slots,
    $refs: (e) => e.refs,
    $parent: (e) => Js(e.parent),
    $root: (e) => Js(e.root),
    $host: (e) => e.ce,
    $emit: (e) => e.emit,
    $options: (e) => fo(e),
    $forceUpdate: (e) => e.f || (e.f = () => {
      vs(e.update);
    }),
    $nextTick: (e) => e.n || (e.n = Mn.bind(e.proxy)),
    $watch: (e) => Dr.bind(e)
  })
), Ts = (e, t) => e !== be && !e.__isScriptSetup && de(e, t), la = {
  get({ _: e }, t) {
    if (t === "__v_skip")
      return !0;
    const { ctx: n, setupState: s, data: i, props: l, accessCache: o, type: r, appContext: a } = e;
    if (t[0] !== "$") {
      const w = o[t];
      if (w !== void 0)
        switch (w) {
          case 1:
            return s[t];
          case 2:
            return i[t];
          case 4:
            return n[t];
          case 3:
            return l[t];
        }
      else {
        if (Ts(s, t))
          return o[t] = 1, s[t];
        if (i !== be && de(i, t))
          return o[t] = 2, i[t];
        if (de(l, t))
          return o[t] = 3, l[t];
        if (n !== be && de(n, t))
          return o[t] = 4, n[t];
        Ys && (o[t] = 0);
      }
    }
    const g = xn[t];
    let c, m;
    if (g)
      return t === "$attrs" && Ae(e.attrs, "get", ""), g(e);
    if (
      // css module (injected by vue-loader)
      (c = r.__cssModules) && (c = c[t])
    )
      return c;
    if (n !== be && de(n, t))
      return o[t] = 4, n[t];
    if (
      // global properties
      m = a.config.globalProperties, de(m, t)
    )
      return m[t];
  },
  set({ _: e }, t, n) {
    const { data: s, setupState: i, ctx: l } = e;
    return Ts(i, t) ? (i[t] = n, !0) : s !== be && de(s, t) ? (s[t] = n, !0) : de(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (l[t] = n, !0);
  },
  has({
    _: { data: e, setupState: t, accessCache: n, ctx: s, appContext: i, props: l, type: o }
  }, r) {
    let a;
    return !!(n[r] || e !== be && r[0] !== "$" && de(e, r) || Ts(t, r) || de(l, r) || de(s, r) || de(xn, r) || de(i.config.globalProperties, r) || (a = o.__cssModules) && a[r]);
  },
  defineProperty(e, t, n) {
    return n.get != null ? e._.accessCache[t] = 0 : de(n, "value") && this.set(e, t, n.value, null), Reflect.defineProperty(e, t, n);
  }
};
function ji(e) {
  return ee(e) ? e.reduce(
    (t, n) => (t[n] = null, t),
    {}
  ) : e;
}
let Ys = !0;
function oa(e) {
  const t = fo(e), n = e.proxy, s = e.ctx;
  Ys = !1, t.beforeCreate && Ri(t.beforeCreate, e, "bc");
  const {
    // state
    data: i,
    computed: l,
    methods: o,
    watch: r,
    provide: a,
    inject: g,
    // lifecycle
    created: c,
    beforeMount: m,
    mounted: w,
    beforeUpdate: P,
    updated: L,
    activated: I,
    deactivated: M,
    beforeDestroy: B,
    beforeUnmount: N,
    destroyed: W,
    unmounted: F,
    render: ne,
    renderTracked: V,
    renderTriggered: U,
    errorCaptured: O,
    serverPrefetch: $,
    // public API
    expose: j,
    inheritAttrs: A,
    // assets
    components: T,
    directives: te,
    filters: se
  } = t;
  if (g && ra(g, s, null), o)
    for (const E in o) {
      const q = o[E];
      le(q) && (s[E] = q.bind(n));
    }
  if (i) {
    const E = i.call(n, n);
    ge(E) && (e.data = /* @__PURE__ */ hs(E));
  }
  if (Ys = !0, l)
    for (const E in l) {
      const q = l[E], Q = le(q) ? q.bind(n, n) : le(q.get) ? q.get.bind(n, n) : ht, K = !le(q) && le(q.set) ? q.set.bind(n) : ht, re = Me({
        get: Q,
        set: K
      });
      Object.defineProperty(s, E, {
        enumerable: !0,
        configurable: !0,
        get: () => re.value,
        set: (ke) => re.value = ke
      });
    }
  if (r)
    for (const E in r)
      co(r[E], s, n, E);
  if (a) {
    const E = le(a) ? a.call(n) : a;
    Reflect.ownKeys(E).forEach((q) => {
      jr(q, E[q]);
    });
  }
  c && Ri(c, e, "c");
  function z(E, q) {
    ee(q) ? q.forEach((Q) => E(Q.bind(n))) : q && E(q.bind(n));
  }
  if (z(Jr, m), z(hi, w), z(Yr, P), z(Xr, L), z(zr, I), z(Kr, M), z(ta, O), z(ea, V), z(Qr, U), z(gi, N), z(ao, F), z(Zr, $), ee(j))
    if (j.length) {
      const E = e.exposed || (e.exposed = {});
      j.forEach((q) => {
        Object.defineProperty(E, q, {
          get: () => n[q],
          set: (Q) => n[q] = Q,
          enumerable: !0
        });
      });
    } else e.exposed || (e.exposed = {});
  ne && e.render === ht && (e.render = ne), A != null && (e.inheritAttrs = A), T && (e.components = T), te && (e.directives = te), $ && oo(e);
}
function ra(e, t, n = ht) {
  ee(e) && (e = Xs(e));
  for (const s in e) {
    const i = e[s];
    let l;
    ge(i) ? "default" in i ? l = Gn(
      i.from || s,
      i.default,
      !0
    ) : l = Gn(i.from || s) : l = Gn(i), /* @__PURE__ */ Ee(l) ? Object.defineProperty(t, s, {
      enumerable: !0,
      configurable: !0,
      get: () => l.value,
      set: (o) => l.value = o
    }) : t[s] = l;
  }
}
function Ri(e, t, n) {
  Je(
    ee(e) ? e.map((s) => s.bind(t.proxy)) : e.bind(t.proxy),
    t,
    n
  );
}
function co(e, t, n, s) {
  let i = s.includes(".") ? eo(n, s) : () => n[s];
  if (we(e)) {
    const l = t[e];
    le(l) && nn(i, l);
  } else if (le(e))
    nn(i, e.bind(n));
  else if (ge(e))
    if (ee(e))
      e.forEach((l) => co(l, t, n, s));
    else {
      const l = le(e.handler) ? e.handler.bind(n) : t[e.handler];
      le(l) && nn(i, l, e);
    }
}
function fo(e) {
  const t = e.type, { mixins: n, extends: s } = t, {
    mixins: i,
    optionsCache: l,
    config: { optionMergeStrategies: o }
  } = e.appContext, r = l.get(t);
  let a;
  return r ? a = r : !i.length && !n && !s ? a = t : (a = {}, i.length && i.forEach(
    (g) => ts(a, g, o, !0)
  ), ts(a, t, o)), ge(t) && l.set(t, a), a;
}
function ts(e, t, n, s = !1) {
  const { mixins: i, extends: l } = t;
  l && ts(e, l, n, !0), i && i.forEach(
    (o) => ts(e, o, n, !0)
  );
  for (const o in t)
    if (!(s && o === "expose")) {
      const r = aa[o] || n && n[o];
      e[o] = r ? r(e[o], t[o]) : t[o];
    }
  return e;
}
const aa = {
  data: Fi,
  props: Di,
  emits: Di,
  // objects
  methods: vn,
  computed: vn,
  // lifecycle
  beforeCreate: je,
  created: je,
  beforeMount: je,
  mounted: je,
  beforeUpdate: je,
  updated: je,
  beforeDestroy: je,
  beforeUnmount: je,
  destroyed: je,
  unmounted: je,
  activated: je,
  deactivated: je,
  errorCaptured: je,
  serverPrefetch: je,
  // assets
  components: vn,
  directives: vn,
  // watch
  watch: ca,
  // provide / inject
  provide: Fi,
  inject: ua
};
function Fi(e, t) {
  return t ? e ? function() {
    return Ce(
      le(e) ? e.call(this, this) : e,
      le(t) ? t.call(this, this) : t
    );
  } : t : e;
}
function ua(e, t) {
  return vn(Xs(e), Xs(t));
}
function Xs(e) {
  if (ee(e)) {
    const t = {};
    for (let n = 0; n < e.length; n++)
      t[e[n]] = e[n];
    return t;
  }
  return e;
}
function je(e, t) {
  return e ? [...new Set([].concat(e, t))] : t;
}
function vn(e, t) {
  return e ? Ce(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function Di(e, t) {
  return e ? ee(e) && ee(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : Ce(
    /* @__PURE__ */ Object.create(null),
    ji(e),
    ji(t ?? {})
  ) : t;
}
function ca(e, t) {
  if (!e) return t;
  if (!t) return e;
  const n = Ce(/* @__PURE__ */ Object.create(null), e);
  for (const s in t)
    n[s] = je(e[s], t[s]);
  return n;
}
function po() {
  return {
    app: null,
    config: {
      isNativeTag: bl,
      performance: !1,
      globalProperties: {},
      optionMergeStrategies: {},
      errorHandler: void 0,
      warnHandler: void 0,
      compilerOptions: {}
    },
    mixins: [],
    components: {},
    directives: {},
    provides: /* @__PURE__ */ Object.create(null),
    optionsCache: /* @__PURE__ */ new WeakMap(),
    propsCache: /* @__PURE__ */ new WeakMap(),
    emitsCache: /* @__PURE__ */ new WeakMap()
  };
}
let fa = 0;
function da(e, t) {
  return function(s, i = null) {
    le(s) || (s = Ce({}, s)), i != null && !ge(i) && (i = null);
    const l = po(), o = /* @__PURE__ */ new WeakSet(), r = [];
    let a = !1;
    const g = l.app = {
      _uid: fa++,
      _component: s,
      _props: i,
      _container: null,
      _context: l,
      _instance: null,
      version: Wa,
      get config() {
        return l.config;
      },
      set config(c) {
      },
      use(c, ...m) {
        return o.has(c) || (c && le(c.install) ? (o.add(c), c.install(g, ...m)) : le(c) && (o.add(c), c(g, ...m))), g;
      },
      mixin(c) {
        return l.mixins.includes(c) || l.mixins.push(c), g;
      },
      component(c, m) {
        return m ? (l.components[c] = m, g) : l.components[c];
      },
      directive(c, m) {
        return m ? (l.directives[c] = m, g) : l.directives[c];
      },
      mount(c, m, w) {
        if (!a) {
          const P = g._ceVNode || J(s, i);
          return P.appContext = l, w === !0 ? w = "svg" : w === !1 && (w = void 0), e(P, c, w), a = !0, g._container = c, c.__vue_app__ = g, ws(P.component);
        }
      },
      onUnmount(c) {
        r.push(c);
      },
      unmount() {
        a && (Je(
          r,
          g._instance,
          16
        ), e(null, g._container), delete g._container.__vue_app__);
      },
      provide(c, m) {
        return l.provides[c] = m, g;
      },
      runWithContext(c) {
        const m = sn;
        sn = g;
        try {
          return c();
        } finally {
          sn = m;
        }
      }
    };
    return g;
  };
}
let sn = null;
const pa = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${Fe(t)}Modifiers`] || e[`${Rt(t)}Modifiers`];
function ha(e, t, ...n) {
  if (e.isUnmounted) return;
  const s = e.vnode.props || be;
  let i = n;
  const l = t.startsWith("update:"), o = l && pa(s, t.slice(7));
  o && (o.trim && (i = n.map((c) => we(c) ? c.trim() : c)), o.number && (i = i.map(oi)));
  let r, a = s[r = ks(t)] || // also try camelCase event handler (#2249)
  s[r = ks(Fe(t))];
  !a && l && (a = s[r = ks(Rt(t))]), a && Je(
    a,
    e,
    6,
    i
  );
  const g = s[r + "Once"];
  if (g) {
    if (!e.emitted)
      e.emitted = {};
    else if (e.emitted[r])
      return;
    e.emitted[r] = !0, Je(
      g,
      e,
      6,
      i
    );
  }
}
const ga = /* @__PURE__ */ new WeakMap();
function ho(e, t, n = !1) {
  const s = n ? ga : t.emitsCache, i = s.get(e);
  if (i !== void 0)
    return i;
  const l = e.emits;
  let o = {}, r = !1;
  if (!le(e)) {
    const a = (g) => {
      const c = ho(g, t, !0);
      c && (r = !0, Ce(o, c));
    };
    !n && t.mixins.length && t.mixins.forEach(a), e.extends && a(e.extends), e.mixins && e.mixins.forEach(a);
  }
  return !l && !r ? (ge(e) && s.set(e, null), null) : (ee(l) ? l.forEach((a) => o[a] = null) : Ce(o, l), ge(e) && s.set(e, o), o);
}
function bs(e, t) {
  return !e || !as(t) ? !1 : (t = t.slice(2), t = t === "Once" ? t : t.replace(/Once$/, ""), de(e, t[0].toLowerCase() + t.slice(1)) || de(e, Rt(t)) || de(e, t));
}
function Ni(e) {
  const {
    type: t,
    vnode: n,
    proxy: s,
    withProxy: i,
    propsOptions: [l],
    slots: o,
    attrs: r,
    emit: a,
    render: g,
    renderCache: c,
    props: m,
    data: w,
    setupState: P,
    ctx: L,
    inheritAttrs: I
  } = e, M = Zn(e);
  let B, N;
  try {
    if (n.shapeFlag & 4) {
      const F = i || s, ne = F;
      B = ft(
        g.call(
          ne,
          F,
          c,
          m,
          P,
          w,
          L
        )
      ), N = r;
    } else {
      const F = t;
      B = ft(
        F.length > 1 ? F(
          m,
          { attrs: r, slots: o, emit: a }
        ) : F(
          m,
          null
        )
      ), N = t.props ? r : va(r);
    }
  } catch (F) {
    Xt.length = 0, gs(F, e, 1), B = J(Ie);
  }
  let W = B;
  if (N && I !== !1) {
    const F = Object.keys(N), { shapeFlag: ne } = W;
    F.length && ne & 7 && (l && F.some(us) && (N = ma(
      N,
      l
    )), W = jt(W, N, !1, !0));
  }
  if (n.dirs && (W = jt(W, null, !1, !0), W.dirs = W.dirs ? W.dirs.concat(n.dirs) : n.dirs), n.transition) {
    const F = ms(W.type) && Qn(W) || W;
    Yt(F, n.transition);
  }
  return B = W, Zn(M), B;
}
function go(e, t = !0) {
  let n;
  for (let s = 0; s < e.length; s++) {
    const i = e[s];
    if (Pn(i)) {
      if (i.type !== Ie || i.children === "v-if") {
        if (n)
          return;
        n = i;
      }
    } else
      return;
  }
  return n;
}
const va = (e) => {
  let t;
  for (const n in e)
    (n === "class" || n === "style" || as(n)) && ((t || (t = {}))[n] = e[n]);
  return t;
}, ma = (e, t) => {
  const n = {};
  for (const s in e)
    (!us(s) || !(s.slice(9) in t)) && (n[s] = e[s]);
  return n;
};
function ya(e, t, n) {
  const { props: s, children: i, component: l } = e, { props: o, children: r, patchFlag: a } = t, g = l.emitsOptions;
  if (t.dirs || t.transition)
    return !0;
  if (n && a >= 0) {
    if (a & 1024)
      return !0;
    if (a & 16)
      return s ? Vi(s, o, g) : !!o;
    if (a & 8) {
      const c = t.dynamicProps;
      for (let m = 0; m < c.length; m++) {
        const w = c[m];
        if (vo(o, s, w) && !bs(g, w))
          return !0;
      }
    }
  } else
    return (i || r) && (!r || !r.$stable) ? !0 : s === o ? !1 : s ? o ? Vi(s, o, g) : !0 : !!o;
  return !1;
}
function Vi(e, t, n) {
  const s = Object.keys(t);
  if (s.length !== Object.keys(e).length)
    return !0;
  for (let i = 0; i < s.length; i++) {
    const l = s[i];
    if (!de(e, l) || vo(t, e, l) && !bs(n, l))
      return !0;
  }
  return !1;
}
function vo(e, t, n) {
  const s = e[n], i = t[n];
  return n === "style" && ge(s) && ge(i) ? !an(s, i) : s !== i;
}
function ba({ vnode: e, parent: t, suspense: n }, s) {
  for (; t; ) {
    const i = t.subTree;
    if (i.suspense && i.suspense.activeBranch === e && (i.suspense.vnode.el = i.el = s, e = i), i === e)
      (e = t.vnode).el = s, t = t.parent;
    else
      break;
  }
  n && n.activeBranch === e && (n.vnode.el = s);
}
const mo = {}, yo = () => Object.create(mo), bo = (e) => Object.getPrototypeOf(e) === mo;
function _a(e, t, n, s = !1) {
  const i = {}, l = yo();
  e.propsDefaults = /* @__PURE__ */ Object.create(null), _o(e, t, i, l);
  for (const o in e.propsOptions[0])
    o in i || (i[o] = void 0);
  n ? e.props = s ? i : /* @__PURE__ */ xr(i) : e.type.props ? e.props = i : e.props = l, e.attrs = l;
}
function wa(e, t, n, s) {
  const {
    props: i,
    attrs: l,
    vnode: { patchFlag: o }
  } = e, r = /* @__PURE__ */ fe(i), [a] = e.propsOptions;
  let g = !1;
  if (
    // always force full diff in dev
    // - #1942 if hmr is enabled with sfc component
    // - vite#872 non-sfc component used by sfc component
    (s || o > 0) && !(o & 16)
  ) {
    if (o & 8) {
      const c = e.vnode.dynamicProps;
      for (let m = 0; m < c.length; m++) {
        let w = c[m];
        if (bs(e.emitsOptions, w))
          continue;
        const P = t[w];
        if (a)
          if (de(l, w))
            P !== l[w] && (l[w] = P, g = !0);
          else {
            const L = Fe(w);
            i[L] = Zs(
              a,
              r,
              L,
              P,
              e,
              !1
            );
          }
        else
          P !== l[w] && (l[w] = P, g = !0);
      }
    }
  } else {
    _o(e, t, i, l) && (g = !0);
    let c;
    for (const m in r)
      (!t || // for camelCase
      !de(t, m) && // it's possible the original props was passed in as kebab-case
      // and converted to camelCase (#955)
      ((c = Rt(m)) === m || !de(t, c))) && (a ? n && // for camelCase
      (n[m] !== void 0 || // for kebab-case
      n[c] !== void 0) && (i[m] = Zs(
        a,
        r,
        m,
        void 0,
        e,
        !0
      )) : delete i[m]);
    if (l !== r)
      for (const m in l)
        (!t || !de(t, m)) && (delete l[m], g = !0);
  }
  g && St(e.attrs, "set", "");
}
function _o(e, t, n, s) {
  const [i, l] = e.propsOptions;
  let o = !1, r;
  if (t)
    for (let a in t) {
      if (yn(a))
        continue;
      const g = t[a];
      let c;
      i && de(i, c = Fe(a)) ? !l || !l.includes(c) ? n[c] = g : (r || (r = {}))[c] = g : bs(e.emitsOptions, a) || (!(a in s) || g !== s[a]) && (s[a] = g, o = !0);
    }
  if (l) {
    const a = /* @__PURE__ */ fe(n), g = r || be;
    for (let c = 0; c < l.length; c++) {
      const m = l[c];
      n[m] = Zs(
        i,
        a,
        m,
        g[m],
        e,
        !de(g, m)
      );
    }
  }
  return o;
}
function Zs(e, t, n, s, i, l) {
  const o = e[n];
  if (o != null) {
    const r = de(o, "default");
    if (r && s === void 0) {
      const a = o.default;
      if (o.type !== Function && !o.skipFactory && le(a)) {
        const { propsDefaults: g } = i;
        if (n in g)
          s = g[n];
        else {
          const c = Fn(i);
          s = g[n] = a.call(
            null,
            t
          ), c();
        }
      } else
        s = a;
      i.ce && i.ce._setProp(n, s);
    }
    o[
      0
      /* shouldCast */
    ] && (l && !r ? s = !1 : o[
      1
      /* shouldCastTrue */
    ] && (s === "" || s === Rt(n)) && (s = !0));
  }
  return s;
}
const ka = /* @__PURE__ */ new WeakMap();
function wo(e, t, n = !1) {
  const s = n ? ka : t.propsCache, i = s.get(e);
  if (i)
    return i;
  const l = e.props, o = {}, r = [];
  let a = !1;
  if (!le(e)) {
    const c = (m) => {
      a = !0;
      const [w, P] = wo(m, t, !0);
      Ce(o, w), P && r.push(...P);
    };
    !n && t.mixins.length && t.mixins.forEach(c), e.extends && c(e.extends), e.mixins && e.mixins.forEach(c);
  }
  if (!l && !a)
    return ge(e) && s.set(e, Kt), Kt;
  if (ee(l))
    for (let c = 0; c < l.length; c++) {
      const m = Fe(l[c]);
      Hi(m) && (o[m] = be);
    }
  else if (l)
    for (const c in l) {
      const m = Fe(c);
      if (Hi(m)) {
        const w = l[c], P = o[m] = ee(w) || le(w) ? { type: w } : Ce({}, w), L = P.type;
        let I = !1, M = !0;
        if (ee(L))
          for (let B = 0; B < L.length; ++B) {
            const N = L[B], W = le(N) && N.name;
            if (W === "Boolean") {
              I = !0;
              break;
            } else W === "String" && (M = !1);
          }
        else
          I = le(L) && L.name === "Boolean";
        P[
          0
          /* shouldCast */
        ] = I, P[
          1
          /* shouldCastTrue */
        ] = M, (I || de(P, "default")) && r.push(m);
      }
    }
  const g = [o, r];
  return ge(e) && s.set(e, g), g;
}
function Hi(e) {
  return e[0] !== "$" && !yn(e);
}
const vi = (e) => e === "_" || e === "_ctx" || e === "$stable", mi = (e) => ee(e) ? e.map(ft) : [ft(e)], xa = (e, t, n) => {
  if (t._n)
    return t;
  const s = Ws((...i) => mi(t(...i)), n);
  return s._c = !1, s;
}, ko = (e, t, n) => {
  const s = e._ctx;
  for (const i in e) {
    if (vi(i)) continue;
    const l = e[i];
    if (le(l))
      t[i] = xa(i, l, s);
    else if (l != null) {
      const o = mi(l);
      t[i] = () => o;
    }
  }
}, xo = (e, t) => {
  const n = mi(t);
  e.slots.default = () => n;
}, Co = (e, t, n) => {
  for (const s in t)
    (n || !vi(s)) && (e[s] = t[s]);
}, Ca = (e, t, n) => {
  const s = e.slots = yo();
  if (e.vnode.shapeFlag & 32) {
    const i = t._;
    i ? (Co(s, t, n), n && xl(s, "_", i, !0)) : ko(t, s);
  } else t && xo(e, t);
}, Sa = (e, t, n) => {
  const { vnode: s, slots: i } = e;
  let l = !0, o = be;
  if (s.shapeFlag & 32) {
    const r = t._;
    r ? n && r === 1 ? l = !1 : Co(i, t, n) : (l = !t.$stable, ko(t, i)), o = t;
  } else t && (xo(e, t), o = { default: 1 });
  if (l)
    for (const r in i)
      !vi(r) && o[r] == null && delete i[r];
}, Le = La;
function $a(e) {
  return Ma(e);
}
function Ma(e, t) {
  const n = ds();
  n.__VUE__ = !0;
  const {
    insert: s,
    remove: i,
    patchProp: l,
    createElement: o,
    createText: r,
    createComment: a,
    setText: g,
    setElementText: c,
    parentNode: m,
    nextSibling: w,
    setScopeId: P = ht,
    insertStaticContent: L
  } = e, I = (p, u, y, S = null, d = null, b = null, C = void 0, k = null, _ = !!u.dynamicChildren) => {
    if (p === u)
      return;
    p && !Wt(p, u) && (S = it(p), ke(p, d, b, !0), p = null), u.patchFlag === -2 && (_ = !1, u.dynamicChildren = null), u.dynamicChildren && p && p.dynamicChildren && p.dynamicChildren.hasOnce && (u.dynamicChildren === Kt && (u.dynamicChildren = []), u.dynamicChildren.hasOnce = !0);
    const { type: v, ref: x, shapeFlag: h } = u;
    switch (v) {
      case _s:
        M(p, u, y, S);
        break;
      case Ie:
        B(p, u, y, S);
        break;
      case Sn:
        p == null && N(u, y, S, C);
        break;
      case ae:
        T(
          p,
          u,
          y,
          S,
          d,
          b,
          C,
          k,
          _
        );
        break;
      default:
        h & 1 ? ne(
          p,
          u,
          y,
          S,
          d,
          b,
          C,
          k,
          _
        ) : h & 6 ? te(
          p,
          u,
          y,
          S,
          d,
          b,
          C,
          k,
          _
        ) : (h & 64 || h & 128) && v.process(
          p,
          u,
          y,
          S,
          d,
          b,
          C,
          k,
          _,
          Ye
        );
    }
    x != null && d ? wn(x, p && p.ref, b, u || p, !u) : x == null && p && p.ref != null && wn(p.ref, null, b, p, !0);
  }, M = (p, u, y, S) => {
    if (p == null)
      s(
        u.el = r(u.children),
        y,
        S
      );
    else {
      const d = u.el = p.el;
      u.children !== p.children && g(d, u.children);
    }
  }, B = (p, u, y, S) => {
    p == null ? s(
      u.el = a(u.children || ""),
      y,
      S
    ) : u.el = p.el;
  }, N = (p, u, y, S) => {
    [p.el, p.anchor] = L(
      p.children,
      u,
      y,
      S,
      p.el,
      p.anchor
    );
  }, W = ({ el: p, anchor: u }, y, S) => {
    let d;
    for (; p && p !== u; )
      d = w(p), s(p, y, S), p = d;
    s(u, y, S);
  }, F = ({ el: p, anchor: u }) => {
    let y;
    for (; p && p !== u; )
      y = w(p), i(p), p = y;
    i(u);
  }, ne = (p, u, y, S, d, b, C, k, _) => {
    if (u.type === "svg" ? C = "svg" : u.type === "math" && (C = "mathml"), p == null)
      V(
        u,
        y,
        S,
        d,
        b,
        C,
        k,
        _
      );
    else {
      const v = p.el && p.el._isVueCE ? p.el : null;
      try {
        v && v._beginPatch(), $(
          p,
          u,
          d,
          b,
          C,
          k,
          _
        );
      } finally {
        v && v._endPatch();
      }
    }
  }, V = (p, u, y, S, d, b, C, k) => {
    let _, v;
    const { props: x, shapeFlag: h, transition: D, dirs: Y } = p;
    if (_ = p.el = o(
      p.type,
      b,
      x && x.is,
      x
    ), h & 8 ? c(_, p.children) : h & 16 && O(
      p.children,
      _,
      null,
      S,
      d,
      As(p, b),
      C,
      k
    ), Y && Ft(p, null, S, "created"), U(_, p, p.scopeId, C, S), x) {
      for (const pe in x)
        pe !== "value" && !yn(pe) && l(_, pe, null, x[pe], b, S);
      "value" in x && l(_, "value", null, x.value, b), (v = x.onVnodeBeforeMount) && rt(v, S, p);
    }
    Y && Ft(p, null, S, "beforeMount");
    const ce = Ea(d, D);
    ce ? D.beforeEnter(_) : D && !D.persisted && (_[Aa] = !0), s(_, u, y), ((v = x && x.onVnodeMounted) || ce || Y) && Le(() => {
      v && rt(v, S, p), ce && D.enter(_), Y && Ft(p, null, S, "mounted");
    }, d);
  }, U = (p, u, y, S, d) => {
    if (y && P(p, y), S)
      for (let b = 0; b < S.length; b++)
        P(p, S[b]);
    if (d) {
      let b = d.subTree;
      if (u === b || $o(b.type) && (b.ssContent === u || b.ssFallback === u)) {
        const C = d.vnode;
        U(
          p,
          C,
          C.scopeId,
          C.slotScopeIds,
          d.parent
        );
      }
    }
  }, O = (p, u, y, S, d, b, C, k, _ = 0) => {
    for (let v = _; v < p.length; v++) {
      const x = p[v] = k ? dt(p[v]) : ft(p[v]);
      I(
        null,
        x,
        u,
        y,
        S,
        d,
        b,
        C,
        k
      );
    }
  }, $ = (p, u, y, S, d, b, C) => {
    const k = u.el = p.el;
    let { patchFlag: _, dynamicChildren: v, dirs: x } = u;
    _ |= p.patchFlag & 16;
    const h = p.props || be, D = u.props || be;
    let Y;
    if (y && Dt(y, !1), (Y = D.onVnodeBeforeUpdate) && rt(Y, y, u, p), x && Ft(u, p, y, "beforeUpdate"), y && Dt(y, !0), // #6385 the old vnode may be a user-wrapped non-isomorphic block
    // Force full diff when block metadata is unstable.
    v && (!p.dynamicChildren || p.dynamicChildren.length !== v.length) && (_ = 0, C = !1, v = null), (h.innerHTML && D.innerHTML == null || h.textContent && D.textContent == null) && c(k, ""), v ? j(
      p.dynamicChildren,
      v,
      k,
      y,
      S,
      As(u, d),
      b
    ) : C || q(
      p,
      u,
      k,
      null,
      y,
      S,
      As(u, d),
      b,
      !1
    ), _ > 0) {
      if (_ & 16)
        A(k, h, D, y, d);
      else if (_ & 2 && h.class !== D.class && l(k, "class", null, D.class, d), _ & 4 && l(k, "style", h.style, D.style, d), _ & 8) {
        const ce = u.dynamicProps;
        for (let pe = 0; pe < ce.length; pe++) {
          const me = ce[pe], Se = h[me], Te = D[me];
          (Te !== Se || me === "value") && l(k, me, Se, Te, d, y);
        }
      }
      _ & 1 && p.children !== u.children && c(k, u.children);
    } else !C && v == null && A(k, h, D, y, d);
    ((Y = D.onVnodeUpdated) || x) && Le(() => {
      Y && rt(Y, y, u, p), x && Ft(u, p, y, "updated");
    }, S);
  }, j = (p, u, y, S, d, b, C) => {
    for (let k = 0; k < u.length; k++) {
      const _ = p[k], v = u[k], x = _.el || Cn(_), h = (
        // oldVNode may be an errored async setup() component inside Suspense
        // which will not have a mounted element
        x && // - In the case of a Fragment, we need to provide the actual parent
        // of the Fragment itself so it can move its children.
        (_.type === ae || // - In the case of different nodes, there is going to be a replacement
        // which also requires the correct parent container
        !Wt(_, v) || // - In the case of a component, it could contain anything.
        _.shapeFlag & 198) ? m(x) : (
          // In other cases, the parent container is not actually used so we
          // just pass the block element here to avoid a DOM parentNode call.
          y
        )
      );
      I(
        _,
        v,
        h,
        null,
        S,
        d,
        b,
        C,
        !0
      );
    }
  }, A = (p, u, y, S, d) => {
    if (u !== y) {
      if (u !== be)
        for (const b in u)
          !yn(b) && !(b in y) && l(
            p,
            b,
            u[b],
            null,
            d,
            S
          );
      for (const b in y) {
        if (yn(b)) continue;
        const C = y[b], k = u[b];
        C !== k && b !== "value" && l(p, b, k, C, d, S);
      }
      "value" in y && l(p, "value", u.value, y.value, d);
    }
  }, T = (p, u, y, S, d, b, C, k, _) => {
    const v = u.el = p ? p.el : r(""), x = u.anchor = p ? p.anchor : r("");
    let { patchFlag: h, dynamicChildren: D, slotScopeIds: Y } = u;
    Y && (k = k ? k.concat(Y) : Y), p == null ? (s(v, y, S), s(x, y, S), O(
      // #10007
      // such fragment like `<></>` will be compiled into
      // a fragment which doesn't have a children.
      // In this case fallback to an empty array
      u.children || [],
      y,
      x,
      d,
      b,
      C,
      k,
      _
    )) : h > 0 && h & 64 && D && // #2715 the previous fragment could've been a BAILed one as a result
    // of renderSlot() with no valid children
    p.dynamicChildren && p.dynamicChildren.length === D.length ? (j(
      p.dynamicChildren,
      D,
      y,
      d,
      b,
      C,
      k
    ), // #2080 if the stable fragment has a key, it's a <template v-for> that may
    //  get moved around. Make sure all root level vnodes inherit el.
    // #2134 or if it's a component root, it may also get moved around
    // as the component is being moved.
    (u.key != null || d && u === d.subTree) && yi(
      p,
      u,
      !0
      /* shallow */
    )) : q(
      p,
      u,
      y,
      x,
      d,
      b,
      C,
      k,
      _
    );
  }, te = (p, u, y, S, d, b, C, k, _) => {
    u.slotScopeIds = k, p == null ? u.shapeFlag & 512 ? d.ctx.activate(
      u,
      y,
      S,
      C,
      _
    ) : se(
      u,
      y,
      S,
      d,
      b,
      C,
      _
    ) : oe(p, u, _);
  }, se = (p, u, y, S, d, b, C) => {
    const k = p.component = Da(
      p,
      S,
      d
    );
    if (ys(p) && (k.ctx.renderer = Ye), Na(k, !1, C), k.asyncDep) {
      if (d && d.registerDep(
        k,
        z,
        C,
        b
      ), !p.el) {
        const _ = k.subTree = J(Ie);
        B(null, _, u, y), p.placeholder = _.el;
      }
    } else
      z(
        k,
        p,
        u,
        y,
        d,
        b,
        C
      );
  }, oe = (p, u, y) => {
    const S = u.component = p.component;
    if (ya(p, u, y))
      if (S.asyncDep && !S.asyncResolved) {
        u.el = p.el, u.placeholder = p.placeholder, E(S, u, y);
        return;
      } else
        S.next = u, S.update();
    else
      u.el = p.el, u.placeholder = p.placeholder, S.vnode = u;
  }, z = (p, u, y, S, d, b, C) => {
    const k = () => {
      if (p.isMounted) {
        let { next: h, bu: D, u: Y, parent: ce, vnode: pe } = p;
        {
          const lt = So(p);
          if (lt) {
            h && (h.el = pe.el, E(p, h, C)), lt.asyncDep.then(() => {
              const bt = () => {
                p.job.flags & 8 || (d && d.pendingBranch ? Le(bt, d) : v());
              };
              bt.flags = 48, Le(bt, d);
            });
            return;
          }
        }
        let me = h, Se;
        Dt(p, !1), h ? (h.el = pe.el, E(p, h, C)) : h = pe, D && Kn(D), (Se = h.props && h.props.onVnodeBeforeUpdate) && rt(Se, ce, h, pe), Dt(p, !0);
        const Te = Ni(p), Xe = p.subTree;
        p.subTree = Te, I(
          Xe,
          Te,
          // parent may have changed if it's in a teleport. a root that is a
          // pending async component only has its placeholder comment
          m(
            Xe.el || Cn(Xe)
          ),
          // anchor may have changed if it's in a fragment
          it(Xe),
          p,
          d,
          b
        ), h.el = Te.el, me === null && ba(p, Te.el), Y && Le(Y, d), (Se = h.props && h.props.onVnodeUpdated) && Le(
          () => rt(Se, ce, h, pe),
          d
        );
      } else {
        let h;
        const { el: D, props: Y } = u, { bm: ce, m: pe, parent: me, root: Se, type: Te } = p, Xe = kn(u);
        Dt(p, !1), ce && Kn(ce), !Xe && (h = Y && Y.onVnodeBeforeMount) && rt(h, me, u), Dt(p, !0);
        {
          Se.ce && Se.ce._hasShadowRoot() && Se.ce._injectChildStyle(
            Te,
            p.parent ? p.parent.type : void 0
          );
          const lt = p.subTree = Ni(p);
          I(
            null,
            lt,
            y,
            S,
            p,
            d,
            b
          ), u.el = lt.el;
        }
        if (pe && Le(pe, d), !Xe && (h = Y && Y.onVnodeMounted)) {
          const lt = u;
          Le(
            () => rt(h, me, lt),
            d
          );
        }
        (u.shapeFlag & 256 || me && kn(me.vnode) && me.vnode.shapeFlag & 256) && p.a && Le(p.a, d), p.isMounted = !0, u = y = S = null;
      }
    };
    p.scope.on();
    const _ = p.effect = new Al(k);
    p.scope.off();
    const v = p.update = _.run.bind(_), x = p.job = _.runIfDirty.bind(_);
    x.i = p, x.id = p.uid, _.scheduler = () => vs(x), Dt(p, !0), v();
  }, E = (p, u, y) => {
    u.component = p;
    const S = p.vnode.props;
    p.vnode = u, p.next = null, wa(p, u.props, S, y), Sa(p, u.children, y), vt(), Jl(p), mt();
  }, q = (p, u, y, S, d, b, C, k, _ = !1) => {
    const v = p && p.children, x = p ? p.shapeFlag : 0, h = u.children, { patchFlag: D, shapeFlag: Y } = u;
    if (D > 0) {
      if (D & 128) {
        K(
          v,
          h,
          y,
          S,
          d,
          b,
          C,
          k,
          _
        );
        return;
      } else if (D & 256) {
        Q(
          v,
          h,
          y,
          S,
          d,
          b,
          C,
          k,
          _
        );
        return;
      }
    }
    Y & 8 ? (x & 16 && Ne(v, d, b), h !== v && c(y, h)) : x & 16 ? Y & 16 ? K(
      v,
      h,
      y,
      S,
      d,
      b,
      C,
      k,
      _
    ) : Ne(v, d, b, !0) : (x & 8 && c(y, ""), Y & 16 && O(
      h,
      y,
      S,
      d,
      b,
      C,
      k,
      _
    ));
  }, Q = (p, u, y, S, d, b, C, k, _) => {
    p = p || Kt, u = u || Kt;
    const v = p.length, x = u.length, h = Math.min(v, x);
    let D;
    for (D = 0; D < h; D++) {
      const Y = u[D] = _ ? dt(u[D]) : ft(u[D]);
      I(
        p[D],
        Y,
        y,
        null,
        d,
        b,
        C,
        k,
        _
      );
    }
    v > x ? Ne(
      p,
      d,
      b,
      !0,
      !1,
      h
    ) : O(
      u,
      y,
      S,
      d,
      b,
      C,
      k,
      _,
      h
    );
  }, K = (p, u, y, S, d, b, C, k, _) => {
    let v = 0;
    const x = u.length;
    let h = p.length - 1, D = x - 1;
    for (; v <= h && v <= D; ) {
      const Y = p[v], ce = u[v] = _ ? dt(u[v]) : ft(u[v]);
      if (Wt(Y, ce))
        I(
          Y,
          ce,
          y,
          null,
          d,
          b,
          C,
          k,
          _
        );
      else
        break;
      v++;
    }
    for (; v <= h && v <= D; ) {
      const Y = p[h], ce = u[D] = _ ? dt(u[D]) : ft(u[D]);
      if (Wt(Y, ce))
        I(
          Y,
          ce,
          y,
          null,
          d,
          b,
          C,
          k,
          _
        );
      else
        break;
      h--, D--;
    }
    if (v > h) {
      if (v <= D) {
        const Y = D + 1, ce = Y < x ? u[Y].el : S;
        for (; v <= D; )
          I(
            null,
            u[v] = _ ? dt(u[v]) : ft(u[v]),
            y,
            ce,
            d,
            b,
            C,
            k,
            _
          ), v++;
      }
    } else if (v > D)
      for (; v <= h; )
        ke(p[v], d, b, !0), v++;
    else {
      const Y = v, ce = v, pe = /* @__PURE__ */ new Map();
      for (v = ce; v <= D; v++) {
        const Ve = u[v] = _ ? dt(u[v]) : ft(u[v]);
        Ve.key != null && pe.set(Ve.key, v);
      }
      let me, Se = 0;
      const Te = D - ce + 1;
      let Xe = !1, lt = 0;
      const bt = new Array(Te);
      for (v = 0; v < Te; v++) bt[v] = 0;
      for (v = Y; v <= h; v++) {
        const Ve = p[v];
        if (Se >= Te) {
          ke(Ve, d, b, !0);
          continue;
        }
        let ot;
        if (Ve.key != null)
          ot = pe.get(Ve.key);
        else
          for (me = ce; me <= D; me++)
            if (bt[me - ce] === 0 && Wt(Ve, u[me])) {
              ot = me;
              break;
            }
        ot === void 0 ? ke(Ve, d, b, !0) : (bt[ot - ce] = v + 1, ot >= lt ? lt = ot : Xe = !0, I(
          Ve,
          u[ot],
          y,
          null,
          d,
          b,
          C,
          k,
          _
        ), Se++);
      }
      const bi = Xe ? Ta(bt) : Kt;
      for (me = bi.length - 1, v = Te - 1; v >= 0; v--) {
        const Ve = ce + v, ot = u[Ve], _i = u[Ve + 1], wi = Ve + 1 < x ? (
          // #13559, #14173 fallback to el placeholder for unresolved async component
          _i.el || Cn(_i)
        ) : S;
        bt[v] === 0 ? I(
          null,
          ot,
          y,
          wi,
          d,
          b,
          C,
          k,
          _
        ) : Xe && (me < 0 || v !== bi[me] ? re(ot, y, wi, 2) : me--);
      }
    }
  }, re = (p, u, y, S, d = null) => {
    const { el: b, type: C, transition: k, children: _, shapeFlag: v } = p;
    if (v & 6) {
      re(p.component.subTree, u, y, S);
      return;
    }
    if (v & 128) {
      p.suspense.move(u, y, S);
      return;
    }
    if (v & 64) {
      C.move(p, u, y, Ye);
      return;
    }
    if (C === ae) {
      s(b, u, y);
      for (let h = 0; h < _.length; h++)
        re(_[h], u, y, S);
      s(p.anchor, u, y);
      return;
    }
    if (C === Sn) {
      W(p, u, y);
      return;
    }
    if (S !== 2 && v & 1 && k)
      if (S === 0)
        k.persisted && !b[He] ? s(b, u, y) : (k.beforeEnter(b), s(b, u, y), Le(() => k.enter(b), d));
      else {
        const { leave: h, delayLeave: D, afterLeave: Y } = k, ce = () => {
          p.ctx.isUnmounted ? i(b) : s(b, u, y);
        }, pe = () => {
          const me = b._isLeaving || !!b[He];
          b._isLeaving && b[He](
            !0
            /* cancelled */
          ), k.persisted && !me ? ce() : h(b, () => {
            ce(), Y && Y();
          });
        };
        D ? D(b, ce, pe) : pe();
      }
    else
      s(b, u, y);
  }, ke = (p, u, y, S = !1, d = !1) => {
    const {
      type: b,
      props: C,
      ref: k,
      children: _,
      dynamicChildren: v,
      shapeFlag: x,
      patchFlag: h,
      dirs: D,
      cacheIndex: Y,
      memo: ce
    } = p;
    if ((h === -2 || v && v.hasOnce) && (d = !1), k != null && (vt(), wn(k, null, y, p, !0), mt()), Y != null && (!p.ctx || p.ctx === u) && (u.renderCache[Y] = void 0), x & 256 && u.ctx.deactivate(p))
      return;
    const pe = x & 1 && D, me = !kn(p);
    let Se;
    if (me && (Se = C && C.onVnodeBeforeUnmount) && rt(Se, u, p), x & 6)
      st(p.component, y, S);
    else {
      if (x & 128) {
        p.suspense.unmount(y, S);
        return;
      }
      pe && Ft(p, null, u, "beforeUnmount"), x & 64 ? p.type.remove(
        p,
        u,
        y,
        Ye,
        S
      ) : v && // #5154
      // when v-once is used inside a block, setBlockTracking(-1) marks the
      // parent block with hasOnce: true
      // so that it doesn't take the fast path during unmount - otherwise
      // components nested in v-once are never unmounted.
      !v.hasOnce && // #1153: fast path should not be taken for non-stable (v-for) fragments
      (b !== ae || h > 0 && h & 64) ? Ne(
        v,
        u,
        y,
        !1,
        !0
      ) : (b === ae && h & 384 || !d && x & 16) && Ne(_, u, y), S && ve(p);
    }
    const Te = ce != null && Y == null;
    (me && (Se = C && C.onVnodeUnmounted) || pe || Te) && Le(() => {
      Se && rt(Se, u, p), pe && Ft(p, null, u, "unmounted"), Te && (p.el = null);
    }, y);
  }, ve = (p) => {
    const { type: u, el: y, anchor: S, transition: d } = p, b = u === ae;
    if (b && !d) {
      De(y, S);
      return;
    }
    if (u === Sn) {
      F(p), d && !d.persisted && d.afterLeave && d.afterLeave();
      return;
    }
    const C = b ? Tn(p) : p, k = () => {
      b ? m(y) && De(y, S) : i(y), d && !d.persisted && d.afterLeave && d.afterLeave();
    };
    if (C && C.shapeFlag & 1 && d && !d.persisted) {
      const { leave: _, delayLeave: v } = d, x = C.el, h = () => _(x, k);
      v ? v(x, k, h) : h();
    } else
      k();
  }, De = (p, u) => {
    let y;
    for (; p !== u; )
      y = w(p), i(p), p = y;
    i(u);
  }, st = (p, u, y) => {
    const { bum: S, scope: d, job: b, subTree: C, um: k, m: _, a: v } = p;
    Bi(_), Bi(v), S && Kn(S), d.stop(), b ? (b.flags |= 8, ke(C, p, u, y)) : C && (C.transition = p.vnode.transition, ke(C, p, u, y)), k && Le(k, u);
    const x = () => {
      p.isUnmounted = !0;
    };
    x.flags = 16, Le(x, u);
  }, Ne = (p, u, y, S = !1, d = !1, b = 0) => {
    for (let C = b; C < p.length; C++)
      ke(p[C], u, y, S, d);
  }, it = (p) => {
    if (p.shapeFlag & 6)
      return it(p.component.subTree);
    if (p.shapeFlag & 128)
      return p.suspense.next();
    const u = w(p.anchor || p.el), y = u && u[to];
    return y ? w(y) : u;
  }, yt = (p, u, y) => {
    const S = p && u._vnode ? void 0 : p && p.component ? p.component.uid : Fa();
    Ir(() => {
      p == null ? u._vnode && ke(u._vnode, null, null, !0) : I(
        u._vnode || null,
        p,
        u,
        null,
        null,
        null,
        y
      ), u._vnode = p;
    }, S);
  }, Ye = {
    p: I,
    um: ke,
    m: re,
    r: ve,
    mt: se,
    mc: O,
    pc: q,
    pbc: j,
    n: it,
    o: e
  };
  return {
    render: yt,
    hydrate: void 0,
    createApp: da(yt)
  };
}
function As({ type: e, props: t }, n) {
  return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n;
}
function Dt({ effect: e, job: t }, n) {
  n ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function Ea(e, t) {
  return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function yi(e, t, n = !1) {
  const s = e.children, i = t.children;
  if (ee(s) && ee(i))
    for (let l = 0; l < s.length; l++) {
      const o = s[l];
      let r = i[l];
      r.shapeFlag & 1 && !r.dynamicChildren && ((r.patchFlag <= 0 || r.patchFlag === 32) && (r = i[l] = dt(i[l]), r.el = o.el), !n && r.patchFlag !== -2 && yi(o, r)), r.type === _s && (r.patchFlag === -1 && (r = i[l] = dt(r)), r.el = o.el), r.type === Sn && (r = i[l] = dt(r), r.el = o.el, r.anchor = o.anchor), r.type === Ie && !r.el && (r.el = o.el);
    }
}
function Ta(e) {
  const t = e.slice(), n = [0];
  let s, i, l, o, r;
  const a = e.length;
  for (s = 0; s < a; s++) {
    const g = e[s];
    if (g !== 0) {
      if (i = n[n.length - 1], e[i] < g) {
        t[s] = i, n.push(s);
        continue;
      }
      for (l = 0, o = n.length - 1; l < o; )
        r = l + o >> 1, e[n[r]] < g ? l = r + 1 : o = r;
      g < e[n[l]] && (l > 0 && (t[s] = n[l - 1]), n[l] = s);
    }
  }
  for (l = n.length, o = n[l - 1]; l-- > 0; )
    n[l] = o, o = t[o];
  return n;
}
function So(e) {
  const t = e.subTree.component;
  if (t)
    return t.asyncDep && !t.asyncResolved ? t : So(t);
}
function Bi(e) {
  if (e)
    for (let t = 0; t < e.length; t++)
      e[t].flags |= 8;
}
function Cn(e) {
  if (e.placeholder)
    return e.placeholder;
  const t = e.component;
  if (t)
    return Cn(t.subTree);
  const n = e.suspense;
  return n && n.activeBranch ? Cn(n.activeBranch) : null;
}
const $o = (e) => e.__isSuspense, Aa = /* @__PURE__ */ Symbol("_deferredEnter");
function La(e, t) {
  t && t.pendingBranch ? ee(e) ? t.effects.push(...e) : t.effects.push(e) : Or(e);
}
const ae = /* @__PURE__ */ Symbol.for("v-fgt"), _s = /* @__PURE__ */ Symbol.for("v-txt"), Ie = /* @__PURE__ */ Symbol.for("v-cmt"), Sn = /* @__PURE__ */ Symbol.for("v-stc"), Xt = [];
let Ue = null;
function R(e = !1) {
  Xt.push(Ue = e ? null : []);
}
function Mo() {
  Xt.pop(), Ue = Xt[Xt.length - 1] || null;
}
let Ln = 1;
function ns(e, t = !1) {
  Ln += e, e < 0 && Ue && t && (Ue.hasOnce = !0);
}
function Eo(e) {
  return e.dynamicChildren = Ln > 0 ? Ue || Kt : null, Mo(), Ln > 0 && Ue && Ue.push(e), e;
}
function H(e, t, n, s, i, l) {
  return Eo(
    f(
      e,
      t,
      n,
      s,
      i,
      l,
      !0
    )
  );
}
function $t(e, t, n, s, i) {
  return Eo(
    J(
      e,
      t,
      n,
      s,
      i,
      !0
    )
  );
}
function Pn(e) {
  return e ? e.__v_isVNode === !0 : !1;
}
function Wt(e, t) {
  return e.type === t.type && e.key === t.key;
}
const To = ({ key: e }) => e ?? null, Jn = ({
  ref: e,
  ref_key: t,
  ref_for: n
}) => (typeof e == "number" && (e = "" + e), e != null ? we(e) || /* @__PURE__ */ Ee(e) || le(e) ? { i: qe, r: e, k: t, f: !!n } : e : null);
function f(e, t = null, n = null, s = 0, i = null, l = e === ae ? 0 : 1, o = !1, r = !1) {
  const a = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e,
    props: t,
    key: t && To(t),
    ref: t && Jn(t),
    scopeId: Zl,
    slotScopeIds: null,
    children: n,
    component: null,
    suspense: null,
    ssContent: null,
    ssFallback: null,
    dirs: null,
    transition: null,
    el: null,
    anchor: null,
    target: null,
    targetStart: null,
    targetAnchor: null,
    staticCount: 0,
    shapeFlag: l,
    patchFlag: s,
    dynamicProps: i,
    dynamicChildren: null,
    appContext: null,
    ctx: qe
  };
  return r ? (ss(a, n), l & 128 && e.normalize(a)) : n && (a.shapeFlag |= we(n) ? 8 : 16), Ln > 0 && // avoid a block node from tracking itself
  !o && // has current parent block
  Ue && // presence of a patch flag indicates this node needs patching on updates.
  // component nodes also should always be patched, because even if the
  // component doesn't need to update, it needs to persist the instance on to
  // the next vnode so that it can be properly unmounted later.
  (a.patchFlag > 0 || l & 6) && // the EVENTS flag is only for hydration and if it is the only flag, the
  // vnode should not be considered dynamic due to handler caching.
  a.patchFlag !== 32 && Ue.push(a), a;
}
const J = Pa;
function Pa(e, t = null, n = null, s = 0, i = null, l = !1) {
  if ((!e || e === uo) && (e = Ie), Pn(e)) {
    const r = jt(
      e,
      t,
      !0
      /* mergeRef: true */
    );
    if (n && ss(r, n), Ln > 0 && !l && Ue) {
      const a = r.shapeFlag & 6 ? Ue.indexOf(e) : -1;
      a > -1 ? Ue[a] = r : Ue.push(r);
    }
    return r.patchFlag = -2, r;
  }
  if (Ua(e) && (e = e.__vccOpts), t) {
    t = Oa(t);
    let { class: r, style: a } = t;
    r && !we(r) && (t.class = Be(r)), ge(a) && (/* @__PURE__ */ pi(a) && !ee(a) && (a = Ce({}, a)), t.style = Mt(a));
  }
  const o = we(e) ? 1 : $o(e) ? 128 : ms(e) ? 64 : ge(e) ? 4 : le(e) ? 2 : 0;
  return f(
    e,
    t,
    n,
    s,
    i,
    o,
    l,
    !0
  );
}
function Oa(e) {
  return e ? /* @__PURE__ */ pi(e) ? Ce({}, e) : bo(e) ? Ce({}, e[Io] || e) : e : null;
}
function jt(e, t, n = !1, s = !1) {
  const { props: i, ref: l, patchFlag: o, children: r, transition: a } = e, g = t ? ja(i || {}, t) : i, c = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e.type,
    props: g,
    key: g && To(g),
    ref: t && t.ref ? (
      // #2078 in the case of <component :is="vnode" ref="extra"/>
      // if the vnode itself already has a ref, cloneVNode will need to merge
      // the refs so the single vnode can be set on multiple refs
      n && l ? ee(l) ? l.concat(Jn(t)) : [l, Jn(t)] : Jn(t)
    ) : l,
    scopeId: e.scopeId,
    slotScopeIds: e.slotScopeIds,
    children: r,
    target: e.target,
    targetStart: e.targetStart,
    targetAnchor: e.targetAnchor,
    staticCount: e.staticCount,
    shapeFlag: e.shapeFlag,
    // if the vnode is cloned with extra props, we can no longer assume its
    // existing patch flag to be reliable and need to add the FULL_PROPS flag.
    // note: preserve flag for fragments since they use the flag for children
    // fast paths only.
    patchFlag: t && e.type !== ae ? o === -1 ? 16 : o | 16 : o,
    dynamicProps: e.dynamicProps,
    dynamicChildren: e.dynamicChildren,
    appContext: e.appContext,
    dirs: e.dirs,
    transition: a,
    // These should technically only be non-null on mounted VNodes. However,
    // they *should* be copied for kept-alive vnodes. So we just always copy
    // them since them being non-null during a mount doesn't affect the logic as
    // they will simply be overwritten.
    component: e.component,
    suspense: e.suspense,
    ssContent: e.ssContent && jt(e.ssContent),
    ssFallback: e.ssFallback && jt(e.ssFallback),
    placeholder: e.placeholder,
    el: e.el,
    anchor: e.anchor,
    ctx: e.ctx,
    ce: e.ce,
    cacheIndex: e.cacheIndex
  };
  return a && s && Yt(
    c,
    a.clone(c)
  ), c;
}
function he(e = " ", t = 0) {
  return J(_s, null, e, t);
}
function Ia(e, t) {
  const n = J(Sn, null, e);
  return n.staticCount = t, n;
}
function ie(e = "", t = !1) {
  return t ? (R(), $t(Ie, null, e)) : J(Ie, null, e);
}
function ft(e) {
  return e == null || typeof e == "boolean" ? J(Ie) : ee(e) ? J(
    ae,
    null,
    // #3666, avoid reference pollution when reusing vnode
    e.slice()
  ) : Pn(e) ? dt(e) : J(_s, null, String(e));
}
function dt(e) {
  return e.el === null && e.patchFlag !== -1 || e.memo ? e : jt(e);
}
function ss(e, t) {
  let n = 0;
  const { shapeFlag: s } = e;
  if (t == null)
    t = null;
  else if (ee(t))
    n = 16;
  else if (typeof t == "object")
    if (s & 65) {
      const i = t.default;
      i && (i._c && (i._d = !1), ss(e, i()), i._c && (i._d = !0));
      return;
    } else {
      n = 32;
      const i = t._;
      !i && !bo(t) ? t._ctx = qe : i === 3 && qe && (qe.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
    }
  else if (le(t)) {
    if (s & 65) {
      ss(e, { default: t });
      return;
    }
    t = { default: t, _ctx: qe }, n = 32;
  } else
    t = String(t), s & 64 ? (n = 16, t = [he(t)]) : n = 8;
  e.children = t, e.shapeFlag |= n;
}
function ja(...e) {
  const t = {};
  for (let n = 0; n < e.length; n++) {
    const s = e[n];
    for (const i in s)
      if (i === "class")
        t.class !== s.class && (t.class = Be([t.class, s.class]));
      else if (i === "style")
        t.style = Mt([t.style, s.style]);
      else if (as(i)) {
        const l = t[i], o = s[i];
        o && l !== o && !(ee(l) && l.includes(o)) ? t[i] = l ? [].concat(l, o) : o : o == null && l == null && // mergeProps({ 'onUpdate:modelValue': undefined }) should not retain
        // the model listener.
        !us(i) && (t[i] = o);
      } else i !== "" && (t[i] = s[i]);
  }
  return t;
}
function rt(e, t, n, s = null) {
  Je(e, t, 7, [
    n,
    s
  ]);
}
const Ra = /* @__PURE__ */ po();
let Ao = 0;
function Fa() {
  return Ao;
}
function Da(e, t, n) {
  const s = e.type, i = (t ? t.appContext : e.appContext) || Ra, l = {
    uid: Ao++,
    vnode: e,
    type: s,
    parent: t,
    appContext: i,
    root: null,
    // to be immediately set
    next: null,
    subTree: null,
    // will be set synchronously right after creation
    effect: null,
    update: null,
    // will be set synchronously right after creation
    job: null,
    scope: new El(
      !0
      /* detached */
    ),
    render: null,
    proxy: null,
    exposed: null,
    exposeProxy: null,
    withProxy: null,
    provides: t ? t.provides : Object.create(i.provides),
    ids: t ? t.ids : ["", 0, 0],
    accessCache: null,
    renderCache: [],
    // local resolved assets
    components: null,
    directives: null,
    // resolved props and emits options
    propsOptions: wo(s, i),
    emitsOptions: ho(s, i),
    // emit
    emit: null,
    // to be set immediately
    emitted: null,
    // props default value
    propsDefaults: be,
    // inheritAttrs
    inheritAttrs: s.inheritAttrs,
    // state
    ctx: be,
    data: be,
    props: be,
    attrs: be,
    slots: be,
    refs: be,
    setupState: be,
    setupContext: null,
    // suspense related
    suspense: n,
    suspenseId: n ? n.pendingId : 0,
    asyncDep: null,
    asyncResolved: !1,
    // lifecycle hooks
    // not using enums here because it results in computed properties
    isMounted: !1,
    isUnmounted: !1,
    isDeactivated: !1,
    bc: null,
    c: null,
    bm: null,
    m: null,
    bu: null,
    u: null,
    um: null,
    bum: null,
    da: null,
    a: null,
    rtg: null,
    rtc: null,
    ec: null,
    sp: null
  };
  return l.ctx = { _: l }, l.root = t ? t.root : l, l.emit = ha.bind(null, l), e.ce && e.ce(l), l;
}
let Oe = null;
const Lo = () => Oe || qe;
let is, On;
{
  const e = ds(), t = (n, s) => {
    let i;
    return (i = e[n]) || (i = e[n] = []), i.push(s), (l) => {
      i.length > 1 ? i.forEach((o) => o(l)) : i[0](l);
    };
  };
  is = t(
    "__VUE_INSTANCE_SETTERS__",
    (n) => Oe = n
  ), On = t(
    "__VUE_SSR_SETTERS__",
    (n) => In = n
  );
}
const Fn = (e) => {
  const t = Oe;
  return is(e), e.scope.on(), () => {
    e.scope.off(), is(t);
  };
}, qi = () => {
  Oe && Oe.scope.off(), is(null);
};
function Po(e) {
  return e.vnode.shapeFlag & 4;
}
let In = !1;
function Na(e, t = !1, n = !1) {
  t && On(t);
  const { props: s, children: i } = e.vnode, l = Po(e);
  _a(e, s, l, t), Ca(e, i, n || t);
  const o = l ? Va(e, t) : void 0;
  return t && On(!1), o;
}
function Va(e, t) {
  const n = e.type;
  e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, la);
  const { setup: s } = n;
  if (s) {
    vt();
    const i = e.setupContext = s.length > 1 ? Ba(e) : null, l = Fn(e), o = Rn(
      s,
      e,
      0,
      [
        e.props,
        i
      ]
    ), r = _l(o);
    if (mt(), l(), (r || e.sp) && !kn(e) && oo(e), r) {
      if (o.then(qi, qi), t)
        return o.then((a) => {
          On(!0);
          try {
            Ui(e, a, t);
          } finally {
            On(!1);
          }
        }).catch((a) => {
          gs(a, e, 0, void 0, !0), e.ssrRender = (g, c) => c("<!---->");
        });
      e.asyncDep = o;
    } else
      Ui(e, o);
  } else
    Oo(e);
}
function Ui(e, t, n) {
  le(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : ge(t) && (e.setupState = zl(t)), Oo(e);
}
function Oo(e, t, n) {
  const s = e.type;
  e.render || (e.render = s.render || ht);
  {
    const i = Fn(e);
    vt();
    try {
      oa(e);
    } finally {
      mt(), i();
    }
  }
}
const Io = /* @__PURE__ */ Symbol(), Ha = {
  get(e, t) {
    return Ae(e, "get", ""), t === Io ? e : e[t];
  }
};
function Ba(e) {
  const t = (n) => {
    e.exposed = n || {};
  };
  return {
    attrs: new Proxy(e.attrs, Ha),
    slots: e.slots,
    emit: e.emit,
    expose: t
  };
}
function ws(e) {
  return e.exposed ? e.exposeProxy || (e.exposeProxy = new Proxy(zl(Cr(e.exposed)), {
    get(t, n) {
      if (n in t)
        return t[n];
      if (n in xn)
        return xn[n](e);
    },
    has(t, n) {
      return n in t || n in xn;
    }
  })) : e.proxy;
}
function qa(e, t = !0) {
  return le(e) ? e.displayName || e.name : e.name || t && e.__name;
}
function Ua(e) {
  return le(e) && "__vccOpts" in e;
}
const Me = (e, t) => /* @__PURE__ */ Er(e, t, In);
function ls(e, t, n) {
  try {
    ns(-1);
    const s = arguments.length;
    return s === 2 ? ge(t) && !ee(t) ? Pn(t) ? J(e, null, [t]) : J(e, t) : J(e, null, t) : (s > 3 ? n = Array.prototype.slice.call(arguments, 2) : s === 3 && Pn(n) && (n = [n]), J(e, t, n));
  } finally {
    ns(1);
  }
}
const Wa = "3.5.48";
let Qs;
const Wi = typeof window < "u" && window.trustedTypes;
if (Wi)
  try {
    Qs = /* @__PURE__ */ Wi.createPolicy("vue", {
      createHTML: (e) => e
    });
  } catch {
  }
const jo = Qs ? (e) => Qs.createHTML(e) : (e) => e, za = "http://www.w3.org/2000/svg", Ka = "http://www.w3.org/1998/Math/MathML", xt = typeof document < "u" ? document : null, zi = xt && /* @__PURE__ */ xt.createElement("template"), Ga = {
  insert: (e, t, n) => {
    t.insertBefore(e, n || null);
  },
  remove: (e) => {
    const t = e.parentNode;
    t && t.removeChild(e);
  },
  createElement: (e, t, n, s) => {
    const i = t === "svg" ? xt.createElementNS(za, e) : t === "mathml" ? xt.createElementNS(Ka, e) : n ? xt.createElement(e, { is: n }) : xt.createElement(e);
    return e === "select" && s && s.multiple != null && i.setAttribute("multiple", s.multiple), i;
  },
  createText: (e) => xt.createTextNode(e),
  createComment: (e) => xt.createComment(e),
  setText: (e, t) => {
    e.nodeValue = t;
  },
  setElementText: (e, t) => {
    e.textContent = t;
  },
  parentNode: (e) => e.parentNode,
  nextSibling: (e) => e.nextSibling,
  querySelector: (e) => xt.querySelector(e),
  setScopeId(e, t) {
    e.setAttribute(t, "");
  },
  // __UNSAFE__
  // Reason: innerHTML.
  // Static content here can only come from compiled templates.
  // As long as the user only uses trusted templates, this is safe.
  insertStaticContent(e, t, n, s, i, l) {
    const o = n ? n.previousSibling : t.lastChild;
    if (i && (i === l || i.nextSibling))
      for (; t.insertBefore(i.cloneNode(!0), n), !(i === l || !(i = i.nextSibling)); )
        ;
    else {
      zi.innerHTML = jo(
        s === "svg" ? `<svg>${e}</svg>` : s === "mathml" ? `<math>${e}</math>` : e
      );
      const r = zi.content;
      if (s === "svg" || s === "mathml") {
        const a = r.firstChild;
        for (; a.firstChild; )
          r.appendChild(a.firstChild);
        r.removeChild(a);
      }
      t.insertBefore(r, n);
    }
    return [
      // first
      o ? o.nextSibling : t.firstChild,
      // last
      n ? n.previousSibling : t.lastChild
    ];
  }
}, At = "transition", dn = "animation", jn = /* @__PURE__ */ Symbol("_vtc"), Ro = {
  name: String,
  type: String,
  css: {
    type: Boolean,
    default: !0
  },
  duration: [String, Number, Object],
  enterFromClass: String,
  enterActiveClass: String,
  enterToClass: String,
  appearFromClass: String,
  appearActiveClass: String,
  appearToClass: String,
  leaveFromClass: String,
  leaveActiveClass: String,
  leaveToClass: String
}, Ja = /* @__PURE__ */ Ce(
  {},
  no,
  Ro
), Ya = (e) => (e.displayName = "Transition", e.props = Ja, e), Ki = /* @__PURE__ */ Ya(
  (e, { slots: t }) => ls(Wr, Xa(e), t)
), Nt = (e, t = []) => {
  ee(e) ? e.forEach((n) => n(...t)) : e && e(...t);
}, Gi = (e) => e ? ee(e) ? e.some((t) => t.length > 1) : e.length > 1 : !1;
function Xa(e) {
  const t = {};
  for (const T in e)
    T in Ro || (t[T] = e[T]);
  if (e.css === !1)
    return t;
  const {
    name: n = "v",
    type: s,
    duration: i,
    enterFromClass: l = `${n}-enter-from`,
    enterActiveClass: o = `${n}-enter-active`,
    enterToClass: r = `${n}-enter-to`,
    appearFromClass: a = l,
    appearActiveClass: g = o,
    appearToClass: c = r,
    leaveFromClass: m = `${n}-leave-from`,
    leaveActiveClass: w = `${n}-leave-active`,
    leaveToClass: P = `${n}-leave-to`
  } = e, L = Za(i), I = L && L[0], M = L && L[1], {
    onBeforeEnter: B,
    onEnter: N,
    onEnterCancelled: W,
    onLeave: F,
    onLeaveCancelled: ne,
    onBeforeAppear: V = B,
    onAppear: U = N,
    onAppearCancelled: O = W
  } = t, $ = (T, te, se, oe) => {
    T._enterResolve = void 0, T._enterCancelled = oe, Vt(T, te ? c : r), Vt(T, te ? g : o), se && se();
  }, j = (T, te) => {
    T._leaveResolve = void 0, T._isLeaving = !1, Vt(T, m), Vt(T, P), Vt(T, w), te && te();
  }, A = (T) => (te, se) => {
    const oe = T ? U : N, z = () => {
      te._enterResolve === z && $(te, T, se);
    };
    te._enterResolve = z, Nt(oe, [te, z]), Ji(() => {
      Vt(te, T ? a : l), te._enterResolve === z && (wt(te, T ? c : r), Gi(oe) || Yi(te, s, I, z));
    });
  };
  return Ce(t, {
    onBeforeEnter(T) {
      Nt(B, [T]), wt(T, l), wt(T, o);
    },
    onBeforeAppear(T) {
      Nt(V, [T]), wt(T, a), wt(T, g);
    },
    onEnter: A(!1),
    onAppear: A(!0),
    onLeave(T, te) {
      T._isLeaving = !0;
      const se = () => {
        T._leaveResolve === se && j(T, te);
      };
      T._leaveResolve = se, wt(T, m), T._enterCancelled ? (wt(T, w), Qi(T)) : (Qi(T), wt(T, w)), Ji(() => {
        T._leaveResolve === se && (Vt(T, m), wt(T, P), Gi(F) || Yi(T, s, M, se));
      }), Nt(F, [T, se]);
    },
    onEnterCancelled(T) {
      $(T, !1, void 0, !0), Nt(W, [T]);
    },
    onAppearCancelled(T) {
      $(T, !0, void 0, !0), Nt(O, [T]);
    },
    onLeaveCancelled(T) {
      j(T), Nt(ne, [T]);
    }
  });
}
function Za(e) {
  if (e == null)
    return null;
  if (ge(e))
    return [Ls(e.enter), Ls(e.leave)];
  {
    const t = Ls(e);
    return [t, t];
  }
}
function Ls(e) {
  return Yo(e);
}
function wt(e, t) {
  t.split(/\s+/).forEach((n) => n && e.classList.add(n)), (e[jn] || (e[jn] = /* @__PURE__ */ new Set())).add(t);
}
function Vt(e, t) {
  t.split(/\s+/).forEach((s) => s && e.classList.remove(s));
  const n = e[jn];
  n && (n.delete(t), n.size || (e[jn] = void 0));
}
function Ji(e) {
  requestAnimationFrame(() => {
    requestAnimationFrame(e);
  });
}
let Qa = 0;
function Yi(e, t, n, s) {
  const i = e._endId = ++Qa, l = () => {
    i === e._endId && s();
  };
  if (n != null)
    return setTimeout(l, n);
  const { type: o, timeout: r, propCount: a } = eu(e, t);
  if (!o)
    return s();
  const g = o + "end";
  let c = 0;
  const m = () => {
    e.removeEventListener(g, w), l();
  }, w = (P) => {
    P.target === e && ++c >= a && m();
  };
  setTimeout(() => {
    c < a && m();
  }, r + 1), e.addEventListener(g, w);
}
function eu(e, t) {
  const n = window.getComputedStyle(e), s = (L) => (n[L] || "").split(", "), i = s(`${At}Delay`), l = s(`${At}Duration`), o = Xi(i, l), r = s(`${dn}Delay`), a = s(`${dn}Duration`), g = Xi(r, a);
  let c = null, m = 0, w = 0;
  t === At ? o > 0 && (c = At, m = o, w = l.length) : t === dn ? g > 0 && (c = dn, m = g, w = a.length) : (m = Math.max(o, g), c = m > 0 ? o > g ? At : dn : null, w = c ? c === At ? l.length : a.length : 0);
  const P = c === At && /\b(?:transform|all)(?:,|$)/.test(
    s(`${At}Property`).toString()
  );
  return {
    type: c,
    timeout: m,
    propCount: w,
    hasTransform: P
  };
}
function Xi(e, t) {
  for (; e.length < t.length; )
    e = e.concat(e);
  return Math.max(...t.map((n, s) => Zi(n) + Zi(e[s])));
}
function Zi(e) {
  return e === "auto" ? 0 : Number(e.slice(0, -1).replace(",", ".")) * 1e3;
}
function Qi(e) {
  return (e ? e.ownerDocument : document).body.offsetHeight;
}
function tu(e, t, n) {
  const s = e[jn];
  s && (t = (t ? [t, ...s] : [...s]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
}
const os = /* @__PURE__ */ Symbol("_vod"), Fo = /* @__PURE__ */ Symbol("_vsh"), nu = {
  // used for prop mismatch check during hydration
  name: "show",
  beforeMount(e, { value: t }, n) {
    e[os] = su(e, n);
    const { transition: s } = n;
    s && t ? s.beforeEnter(e) : pn(e, t);
  },
  mounted(e, { value: t }, { transition: n }) {
    n && t && n.enter(e);
  },
  updated(e, { value: t, oldValue: n }, { transition: s }) {
    !t != !n && (s ? t ? (s.beforeEnter(e), pn(e, !0), s.enter(e)) : s.leave(e, () => {
      pn(e, !1);
    }) : pn(e, t));
  },
  beforeUnmount(e, { value: t }) {
    pn(e, t);
  }
};
function pn(e, t) {
  e.style.display = t ? e[os] : "none", e[Fo] = !t;
}
let Bn;
function su(e, { props: t }) {
  let n = e.style.display;
  const s = t && t.style;
  return n === "none" && s && (Do(Bn || (Bn = document.createElement("div")), null, s), n = Bn.style.display, Bn.style.cssText = ""), n === "none" ? "" : n;
}
const iu = /* @__PURE__ */ Symbol(""), lu = /(?:^|;)\s*display\s*:/;
function Do(e, t, n) {
  const s = e.style, i = we(n);
  let l = !1;
  if (n && !i) {
    if (t)
      if (we(t))
        for (const o of t.split(";")) {
          const r = o.slice(0, o.indexOf(":")).trim();
          n[r] == null && mn(s, r, "");
        }
      else
        for (const o in t)
          n[o] == null && mn(s, o, "");
    for (const o in n) {
      o === "display" && (l = !0);
      const r = n[o];
      r != null ? ru(
        e,
        o,
        !we(t) && t ? t[o] : void 0,
        r
      ) || mn(s, o, r) : mn(s, o, "");
    }
  } else if (i) {
    if (t !== n) {
      const o = s[iu];
      o && (n += ";" + o), s.cssText = n, l = lu.test(n);
    }
  } else t && e.removeAttribute("style");
  os in e && ((!i || t !== n) && (e[os] = l ? s.display : ""), e[Fo] && (s.display = "none"));
}
const qn = /\s*!important$/;
function mn(e, t, n) {
  if (ee(n))
    n.forEach((s) => mn(e, t, s));
  else if (n == null && (n = ""), t.startsWith("--"))
    qn.test(n) ? e.setProperty(t, n.replace(qn, ""), "important") : e.setProperty(t, n);
  else {
    const s = ou(e, t);
    qn.test(n) ? e.setProperty(
      Rt(s),
      n.replace(qn, ""),
      "important"
    ) : e[s] = n;
  }
}
const el = ["Webkit", "Moz", "ms"], Ps = {};
function ou(e, t) {
  const n = Ps[t];
  if (n)
    return n;
  let s = Fe(t);
  if (s !== "filter" && s in e)
    return Ps[t] = s;
  s = fs(s);
  for (let i = 0; i < el.length; i++) {
    const l = el[i] + s;
    if (l in e)
      return Ps[t] = l;
  }
  return t;
}
function ru(e, t, n, s) {
  return e.tagName === "TEXTAREA" && (t === "width" || t === "height") && we(s) && n === s;
}
const tl = "http://www.w3.org/1999/xlink";
function nl(e, t, n, s, i, l = nr(t)) {
  s && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(tl, t.slice(6, t.length)) : e.setAttributeNS(tl, t, n) : n == null || l && !Cl(n) ? e.removeAttribute(t) : e.setAttribute(
    t,
    l ? "" : gt(n) ? String(n) : n
  );
}
function sl(e, t, n, s, i) {
  if (t === "innerHTML" || t === "textContent") {
    n != null && (e[t] = t === "innerHTML" ? jo(n) : n);
    return;
  }
  const l = e.tagName;
  if (t === "value" && l !== "PROGRESS" && // custom elements may use _value internally
  !l.includes("-")) {
    const r = l === "OPTION" ? e.getAttribute("value") || "" : e.value, a = n == null ? (
      // #11647: value should be set as empty string for null and undefined,
      // but <input type="checkbox"> should be set as 'on'.
      e.type === "checkbox" ? "on" : ""
    ) : String(n);
    (r !== a || !("_value" in e)) && (e.value = a), n == null && e.removeAttribute(t), e._value = n;
    return;
  }
  let o = !1;
  if (n === "" || n == null) {
    const r = typeof e[t];
    r === "boolean" ? n = Cl(n) : n == null && r === "string" ? (n = "", o = !0) : r === "number" && (n = 0, o = !0);
  }
  try {
    e[t] = n;
  } catch {
  }
  o && e.removeAttribute(i || t);
}
function zt(e, t, n, s) {
  e.addEventListener(t, n, s);
}
function au(e, t, n, s) {
  e.removeEventListener(t, n, s);
}
const il = /* @__PURE__ */ Symbol("_vei");
function uu(e, t, n, s, i = null) {
  const l = e[il] || (e[il] = {}), o = l[t];
  if (s && o)
    o.value = s;
  else {
    const [r, a] = du(t);
    if (s) {
      const g = l[t] = gu(
        s,
        i
      );
      zt(e, r, g, a);
    } else o && (au(e, r, o, a), l[t] = void 0);
  }
}
const cu = /(Once|Passive|Capture)$/, fu = /^on:?(?:Once|Passive|Capture)$/;
function du(e) {
  let t, n;
  for (; (n = e.match(cu)) && !fu.test(e); )
    t || (t = {}), e = e.slice(0, e.length - n[1].length), t[n[1].toLowerCase()] = !0;
  return [e[2] === ":" ? e.slice(3) : Rt(e.slice(2)), t];
}
let Os = 0;
const pu = /* @__PURE__ */ Promise.resolve(), hu = () => Os || (pu.then(() => Os = 0), Os = Date.now());
function gu(e, t) {
  const n = (s) => {
    if (!s._vts)
      s._vts = Date.now();
    else if (s._vts <= n.attached)
      return;
    const i = n.value;
    if (ee(i)) {
      const l = s.stopImmediatePropagation;
      s.stopImmediatePropagation = () => {
        l.call(s), s._stopped = !0;
      };
      const o = i.slice(), r = [s];
      for (let a = 0; a < o.length && !s._stopped; a++) {
        const g = o[a];
        g && Je(
          g,
          t,
          5,
          r
        );
      }
    } else
      Je(
        i,
        t,
        5,
        [s]
      );
  };
  return n.value = e, n.attached = hu(), n;
}
const ll = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // lowercase letter
e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, vu = (e, t, n, s, i, l) => {
  const o = i === "svg";
  t === "class" ? tu(e, s, o) : t === "style" ? Do(e, n, s) : as(t) ? us(t) || uu(e, t, n, s, l) : (t[0] === "." ? (t = t.slice(1), !0) : t[0] === "^" ? (t = t.slice(1), !1) : mu(e, t, s, o)) ? (sl(e, t, s), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && nl(e, t, s, o, l, t !== "value")) : /* #11081 force set props for possible async custom element */ e._isVueCE && // #12408 check if it's declared prop or it's async custom element
  (yu(e, t) || // @ts-expect-error _def is private
  e._def.__asyncLoader && (/[A-Z]/.test(t) || !we(s))) ? sl(e, Fe(t), s, l, t) : (t === "true-value" ? e._trueValue = s : t === "false-value" && (e._falseValue = s), nl(e, t, s, o));
};
function mu(e, t, n, s) {
  if (s)
    return !!(t === "innerHTML" || t === "textContent" || t in e && ll(t) && le(n));
  if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "sandbox" && e.tagName === "IFRAME" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA")
    return !1;
  if (t === "width" || t === "height") {
    const i = e.tagName;
    if (i === "IMG" || i === "VIDEO" || i === "CANVAS" || i === "SOURCE")
      return !1;
  }
  return ll(t) && we(n) ? !1 : t in e;
}
function yu(e, t) {
  const n = (
    // @ts-expect-error _def is private
    e._def.props
  );
  if (!n)
    return !1;
  const s = Fe(t);
  return Array.isArray(n) ? n.some((i) => Fe(i) === s) : Object.keys(n).some((i) => Fe(i) === s);
}
const rs = (e) => {
  const t = e.props["onUpdate:modelValue"] || !1;
  return ee(t) ? (n) => Kn(t, n) : t;
};
function bu(e) {
  e.target.composing = !0;
}
function ol(e) {
  const t = e.target;
  t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
const Gt = /* @__PURE__ */ Symbol("_assign"), Un = /* @__PURE__ */ Symbol("_initialValue");
function Is(e, t, n) {
  return t && (e = e.trim()), n && (e = oi(e)), e;
}
const Bt = {
  created(e, { modifiers: { lazy: t, trim: n, number: s } }, i) {
    e.parentNode && (e.type === "text" ? e[Un] = e.defaultValue.replace(/[\r\n]/g, "") : e.type === "textarea" && (e[Un] = e.defaultValue.replace(/\r\n?/g, `
`))), e[Gt] = rs(i);
    const l = s || i.props && i.props.type === "number";
    zt(e, t ? "change" : "input", (o) => {
      o.target.composing || e[Gt](Is(e.value, n, l));
    }), (n || l) && zt(e, "change", () => {
      e.value = Is(e.value, n, l);
    }), t || (zt(e, "compositionstart", bu), zt(e, "compositionend", ol), zt(e, "change", ol));
  },
  // set value on mounted so it's after min/max for type="range"
  mounted(e, { value: t, modifiers: { trim: n, number: s } }) {
    const i = t ?? "", l = e[Un];
    delete e[Un], l !== void 0 && (e.type === "text" || e.type === "textarea") && e.value !== l ? e[Gt](Is(e.value, n, s)) : e.value = i;
  },
  beforeUpdate(e, { value: t, oldValue: n, modifiers: { lazy: s, trim: i, number: l } }, o) {
    if (e[Gt] = rs(o), e.composing) return;
    const r = (l || e.type === "number") && !/^0\d/.test(e.value) ? oi(e.value) : e.value, a = t ?? "";
    if (r === a)
      return;
    const g = e.getRootNode();
    (g instanceof Document || g instanceof ShadowRoot) && g.activeElement === e && e.type !== "range" && (s && t === n || i && e.value.trim() === a) || (e.value = a);
  }
}, _u = {
  // #4096 array checkboxes need to be deep traversed
  deep: !0,
  created(e, t, n) {
    e[Gt] = rs(n), zt(e, "change", () => {
      const s = e._modelValue, i = wu(e), l = e.checked, o = e[Gt];
      if (ee(s)) {
        const r = Sl(s, i), a = r !== -1;
        if (l && !a)
          o(s.concat(i));
        else if (!l && a) {
          const g = [...s];
          g.splice(r, 1), o(g);
        }
      } else if (ln(s)) {
        const r = new Set(s);
        l ? r.add(i) : r.delete(i), o(r);
      } else
        o(No(e, l));
    });
  },
  // set initial checked on mount to wait for true-value/false-value
  mounted: rl,
  beforeUpdate(e, t, n) {
    e[Gt] = rs(n), rl(e, t, n);
  }
};
function rl(e, { value: t, oldValue: n }, s) {
  e._modelValue = t;
  let i;
  if (ee(t))
    i = Sl(t, s.props.value) > -1;
  else if (ln(t))
    i = t.has(s.props.value);
  else {
    if (t === n) return;
    i = an(t, No(e, !0));
  }
  e.checked !== i && (e.checked = i);
}
function wu(e) {
  return "_value" in e ? e._value : e.value;
}
function No(e, t) {
  const n = t ? "_trueValue" : "_falseValue";
  return n in e ? e[n] : t;
}
const ku = ["ctrl", "shift", "alt", "meta"], xu = {
  stop: (e) => e.stopPropagation(),
  prevent: (e) => e.preventDefault(),
  self: (e) => e.target !== e.currentTarget,
  ctrl: (e) => !e.ctrlKey,
  shift: (e) => !e.shiftKey,
  alt: (e) => !e.altKey,
  meta: (e) => !e.metaKey,
  left: (e) => "button" in e && e.button !== 0,
  middle: (e) => "button" in e && e.button !== 1,
  right: (e) => "button" in e && e.button !== 2,
  exact: (e, t) => ku.some((n) => e[`${n}Key`] && !t.includes(n))
}, Pe = (e, t) => {
  if (!e) return e;
  const n = e._withMods || (e._withMods = {}), s = t.join(".");
  return n[s] || (n[s] = ((i, ...l) => {
    for (let o = 0; o < t.length; o++) {
      const r = xu[t[o]];
      if (r && r(i, t)) return;
    }
    return e(i, ...l);
  }));
}, Cu = {
  esc: "escape",
  space: " ",
  up: "arrow-up",
  left: "arrow-left",
  right: "arrow-right",
  down: "arrow-down",
  delete: "backspace"
}, qt = (e, t) => {
  const n = e._withKeys || (e._withKeys = {}), s = t.join("."), i = n[s];
  if (i) return i;
  const l = t.some((o) => o === "left" || o === "right");
  return n[s] = ((o) => {
    if (!("key" in o))
      return l ? e(o) : void 0;
    const r = Rt(o.key);
    if (t.some(
      (a) => a === r || Cu[a] === r
    ))
      return e(o);
  });
}, Su = /* @__PURE__ */ Ce({ patchProp: vu }, Ga);
let al;
function $u() {
  return al || (al = $a(Su));
}
const Mu = ((...e) => {
  const t = $u().createApp(...e), { mount: n } = t;
  return t.mount = (s) => {
    const i = Tu(s);
    if (!i) return;
    const l = t._component;
    !le(l) && !l.render && !l.template && (l.template = i.innerHTML), i.nodeType === 1 && (i.textContent = "");
    const o = n(i, !1, Eu(i));
    return i instanceof Element && (i.removeAttribute("v-cloak"), i.setAttribute("data-v-app", "")), o;
  }, t;
});
function Eu(e) {
  if (e instanceof SVGElement)
    return "svg";
  if (typeof MathMLElement == "function" && e instanceof MathMLElement)
    return "mathml";
}
function Tu(e) {
  return we(e) ? document.querySelector(e) : e;
}
const ul = (e) => e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), Au = (e) => e.replace(
  /^([A-Z])|[\s-_]+(\w)/g,
  (t, n, s) => s ? s.toUpperCase() : n.toLowerCase()
), Lu = (e) => {
  const t = Au(e);
  return t.charAt(0).toUpperCase() + t.slice(1);
}, Pu = (...e) => e.filter((t, n, s) => !!t && t.trim() !== "" && s.indexOf(t) === n).join(" ").trim();
var Wn = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  "stroke-width": 2,
  "stroke-linecap": "round",
  "stroke-linejoin": "round"
};
const Ou = ({ size: e, strokeWidth: t = 2, absoluteStrokeWidth: n, color: s, iconNode: i, name: l, class: o, ...r }, { slots: a }) => ls(
  "svg",
  {
    ...Wn,
    width: e || Wn.width,
    height: e || Wn.height,
    stroke: s || Wn.stroke,
    "stroke-width": n ? Number(t) * 24 / Number(e) : t,
    class: Pu(
      "lucide",
      ...l ? [`lucide-${ul(Lu(l))}-icon`, `lucide-${ul(l)}`] : ["lucide-icon"]
    ),
    ...r
  },
  [...i.map((g) => ls(...g)), ...a.default ? [a.default()] : []]
);
const ue = (e, t) => (n, { slots: s }) => ls(
  Ou,
  {
    ...n,
    iconNode: t,
    name: e
  },
  s
);
const Iu = ue("arrow-down-wide-narrow", [
  ["path", { d: "m3 16 4 4 4-4", key: "1co6wj" }],
  ["path", { d: "M7 20V4", key: "1yoxec" }],
  ["path", { d: "M11 4h10", key: "1w87gc" }],
  ["path", { d: "M11 8h7", key: "djye34" }],
  ["path", { d: "M11 12h4", key: "q8tih4" }]
]);
const js = ue("arrow-right", [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "m12 5 7 7-7 7", key: "xquz4c" }]
]);
const ei = ue("arrow-up-right", [
  ["path", { d: "M7 7h10v10", key: "1tivn9" }],
  ["path", { d: "M7 17 17 7", key: "1vkiza" }]
]);
const ju = ue("building-2", [
  ["path", { d: "M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z", key: "1b4qmf" }],
  ["path", { d: "M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2", key: "i71pzd" }],
  ["path", { d: "M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2", key: "10jefs" }],
  ["path", { d: "M10 6h4", key: "1itunk" }],
  ["path", { d: "M10 10h4", key: "tcdvrf" }],
  ["path", { d: "M10 14h4", key: "kelpxr" }],
  ["path", { d: "M10 18h4", key: "1ulq68" }]
]);
const Ru = ue("check", [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]);
const Fu = ue("chevron-down", [
  ["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]
]);
const ti = ue("chevron-left", [
  ["path", { d: "m15 18-6-6 6-6", key: "1wnfg3" }]
]);
const Du = ue("chevron-up", [
  ["path", { d: "m18 15-6-6-6 6", key: "153udz" }]
]);
const ni = ue("chevron-right", [
  ["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]
]);
const cl = ue("eye-off", [
  [
    "path",
    {
      d: "M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49",
      key: "ct8e1f"
    }
  ],
  ["path", { d: "M14.084 14.158a3 3 0 0 1-4.242-4.242", key: "151rxh" }],
  [
    "path",
    {
      d: "M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143",
      key: "13bj9a"
    }
  ],
  ["path", { d: "m2 2 20 20", key: "1ooewy" }]
]);
const Nu = ue("file-box", [
  ["path", { d: "M14.5 22H18a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v4", key: "16lz6z" }],
  ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
  [
    "path",
    {
      d: "M3 13.1a2 2 0 0 0-1 1.76v3.24a2 2 0 0 0 .97 1.78L6 21.7a2 2 0 0 0 2.03.01L11 19.9a2 2 0 0 0 1-1.76V14.9a2 2 0 0 0-.97-1.78L8 11.3a2 2 0 0 0-2.03-.01Z",
      key: "99pj1s"
    }
  ],
  ["path", { d: "M7 17v5", key: "1yj1jh" }],
  ["path", { d: "M11.7 14.2 7 17l-4.7-2.8", key: "1yk8tc" }]
]);
const Vo = ue("folder-open", [
  [
    "path",
    {
      d: "m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2",
      key: "usdka0"
    }
  ]
]);
const Vu = ue("folder-search", [
  [
    "path",
    {
      d: "M10.7 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v4.1",
      key: "1bw5m7"
    }
  ],
  ["path", { d: "m21 21-1.9-1.9", key: "1g2n9r" }],
  ["circle", { cx: "17", cy: "17", r: "3", key: "18b49y" }]
]);
const Hu = ue("folder", [
  [
    "path",
    {
      d: "M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z",
      key: "1kt360"
    }
  ]
]);
const Bu = ue("gallery-horizontal-end", [
  ["path", { d: "M2 7v10", key: "a2pl2d" }],
  ["path", { d: "M6 5v14", key: "1kq3d7" }],
  ["rect", { width: "12", height: "18", x: "10", y: "3", rx: "2", key: "13i7bc" }]
]);
const qu = ue("grid-3x3", [
  ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
  ["path", { d: "M3 9h18", key: "1pudct" }],
  ["path", { d: "M3 15h18", key: "5xshup" }],
  ["path", { d: "M9 3v18", key: "fh3hqa" }],
  ["path", { d: "M15 3v18", key: "14nvp0" }]
]);
const Uu = ue("image-plus", [
  ["path", { d: "M16 5h6", key: "1vod17" }],
  ["path", { d: "M19 2v6", key: "4bpg5p" }],
  ["path", { d: "M21 11.5V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7.5", key: "1ue2ih" }],
  ["path", { d: "m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21", key: "1xmnt7" }],
  ["circle", { cx: "9", cy: "9", r: "2", key: "af1f0g" }]
]);
const Wu = ue("languages", [
  ["path", { d: "m5 8 6 6", key: "1wu5hv" }],
  ["path", { d: "m4 14 6-6 2-3", key: "1k1g8d" }],
  ["path", { d: "M2 5h12", key: "or177f" }],
  ["path", { d: "M7 2h1", key: "1t2jsx" }],
  ["path", { d: "m22 22-5-10-5 10", key: "don7ne" }],
  ["path", { d: "M14 18h6", key: "1m8k6r" }]
]);
const zu = ue("layers", [
  [
    "path",
    {
      d: "M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",
      key: "zw3jo"
    }
  ],
  [
    "path",
    {
      d: "M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",
      key: "1wduqc"
    }
  ],
  [
    "path",
    {
      d: "M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",
      key: "kqbvx6"
    }
  ]
]);
const fl = ue("library-big", [
  ["rect", { width: "8", height: "18", x: "3", y: "3", rx: "1", key: "oynpb5" }],
  ["path", { d: "M7 3v18", key: "bbkbws" }],
  [
    "path",
    {
      d: "M20.4 18.9c.2.5-.1 1.1-.6 1.3l-1.9.7c-.5.2-1.1-.1-1.3-.6L11.1 5.1c-.2-.5.1-1.1.6-1.3l1.9-.7c.5-.2 1.1.1 1.3.6Z",
      key: "1qboyk"
    }
  ]
]);
const dl = ue("loader-circle", [
  ["path", { d: "M21 12a9 9 0 1 1-6.219-8.56", key: "13zald" }]
]);
const Ku = ue("minus", [["path", { d: "M5 12h14", key: "1ays0h" }]]);
const Gu = ue("pencil", [
  [
    "path",
    {
      d: "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",
      key: "1a8usu"
    }
  ],
  ["path", { d: "m15 5 4 4", key: "1mk7zo" }]
]);
const Rs = ue("plus", [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "M12 5v14", key: "s699le" }]
]);
const Ju = ue("refresh-cw", [
  ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
  ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
  ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
  ["path", { d: "M8 16H3v5", key: "1cv678" }]
]);
const Yu = ue("scan", [
  ["path", { d: "M3 7V5a2 2 0 0 1 2-2h2", key: "aa7l1z" }],
  ["path", { d: "M17 3h2a2 2 0 0 1 2 2v2", key: "4qcy5o" }],
  ["path", { d: "M21 17v2a2 2 0 0 1-2 2h-2", key: "6vwrx8" }],
  ["path", { d: "M7 21H5a2 2 0 0 1-2-2v-2", key: "ioqczr" }]
]);
const Xu = ue("search", [
  ["path", { d: "m21 21-4.34-4.34", key: "14j7rj" }],
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }]
]);
const Zu = ue("settings-2", [
  ["path", { d: "M14 17H5", key: "gfn3mx" }],
  ["path", { d: "M19 7h-9", key: "6i9tg" }],
  ["circle", { cx: "17", cy: "17", r: "3", key: "18b49y" }],
  ["circle", { cx: "7", cy: "7", r: "3", key: "dfmy0x" }]
]);
const Qu = ue("sliders-horizontal", [
  ["line", { x1: "21", x2: "14", y1: "4", y2: "4", key: "obuewd" }],
  ["line", { x1: "10", x2: "3", y1: "4", y2: "4", key: "1q6298" }],
  ["line", { x1: "21", x2: "12", y1: "12", y2: "12", key: "1iu8h1" }],
  ["line", { x1: "8", x2: "3", y1: "12", y2: "12", key: "ntss68" }],
  ["line", { x1: "21", x2: "16", y1: "20", y2: "20", key: "14d8ph" }],
  ["line", { x1: "12", x2: "3", y1: "20", y2: "20", key: "m0wm8r" }],
  ["line", { x1: "14", x2: "14", y1: "2", y2: "6", key: "14e1ph" }],
  ["line", { x1: "8", x2: "8", y1: "10", y2: "14", key: "1i6ji0" }],
  ["line", { x1: "16", x2: "16", y1: "18", y2: "22", key: "1lctlv" }]
]);
const ec = ue("square", [
  ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }]
]);
const tc = ue("terminal", [
  ["path", { d: "M12 19h8", key: "baeox8" }],
  ["path", { d: "m4 17 6-6-6-6", key: "1yngyt" }]
]);
const nc = ue("volume-2", [
  [
    "path",
    {
      d: "M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",
      key: "uqj9uw"
    }
  ],
  ["path", { d: "M16 9a5 5 0 0 1 0 6", key: "1q6k2b" }],
  ["path", { d: "M19.364 18.364a9 9 0 0 0 0-12.728", key: "ijwkga" }]
]);
const sc = ue("volume-x", [
  [
    "path",
    {
      d: "M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",
      key: "uqj9uw"
    }
  ],
  ["line", { x1: "22", x2: "16", y1: "9", y2: "15", key: "1ewh16" }],
  ["line", { x1: "16", x2: "22", y1: "9", y2: "15", key: "5ykzw1" }]
]);
const Zt = ue("x", [
  ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
  ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
]);
const ic = ue("zoom-in", [
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }],
  ["line", { x1: "21", x2: "16.65", y1: "21", y2: "16.65", key: "13gj7c" }],
  ["line", { x1: "11", x2: "11", y1: "8", y2: "14", key: "1vmskp" }],
  ["line", { x1: "8", x2: "14", y1: "11", y2: "11", key: "durymu" }]
]);
const lc = ue("zoom-out", [
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }],
  ["line", { x1: "21", x2: "16.65", y1: "21", y2: "16.65", key: "13gj7c" }],
  ["line", { x1: "8", x2: "14", y1: "11", y2: "11", key: "durymu" }]
]);
function oc(e, t) {
  let n, s, i = 0, l = 500, o = !1;
  const r = /* @__PURE__ */ new Map();
  function a() {
    if (o = !0, n) return;
    clearTimeout(s);
    const c = new WebSocket("ws://" + location.host + "/api/assistant/ws");
    n = c, c.onmessage = (m) => {
      const w = JSON.parse(m.data);
      if (w.type === "session" || w.type === "job") {
        l = 500, e(w);
        return;
      }
      const P = r.get(w.seq);
      P && (clearTimeout(P.timer), r.delete(w.seq), w.error ? P.reject(Error(w.error)) : P.resolve(w.result));
    }, c.onclose = () => {
      if (c === n) {
        n = null;
        for (const m of r.values())
          clearTimeout(m.timer), m.reject(Error("连接中断，正在恢复任务状态"));
        r.clear(), o && (t(), s = setTimeout(a, l), l = Math.min(l * 2, 1e4));
      }
    };
  }
  function g(c, m) {
    return n?.readyState !== WebSocket.OPEN ? null : new Promise((w, P) => {
      const L = ++i, I = setTimeout(() => {
        r.delete(L), P(Error("请求超时，请核对任务状态")), n?.close();
      }, 3e4);
      r.set(L, { resolve: w, reject: P, timer: I }), n.send(JSON.stringify({ seq: L, action: c, body: m }));
    });
  }
  return {
    connect: a,
    send: g,
    online: () => n?.readyState === WebSocket.OPEN,
    close() {
      o = !1, clearTimeout(s), n?.close();
    }
  };
}
const rc = { class: "row prefsHead" }, ac = { key: 0 }, uc = ["onKeydown"], cc = { class: "row" }, fc = ["disabled"], dc = /* @__PURE__ */ un({
  __name: "AgentEntry",
  setup(e) {
    const t = /* @__PURE__ */ X(), n = /* @__PURE__ */ X(""), s = /* @__PURE__ */ X(""), i = /* @__PURE__ */ X(""), l = /* @__PURE__ */ X([]), o = oc((g) => {
      g.type === "session" ? (i.value = g.session_id, l.value = g.jobs) : l.value = [...l.value.filter((c) => c.id !== g.job.id), g.job].slice(-12);
    }, () => {
      i.value = "";
    });
    async function r() {
      t.value?.showModal(), s.value = "", (await fetch("/api/assistant/status").then((c) => c.json()).catch(() => null))?.runtime?.available && t.value?.open && o.connect();
    }
    async function a() {
      if (n.value.trim())
        try {
          i.value && o.online() ? (await o.send("run", { message: n.value, session_id: i.value }), n.value = "") : (await navigator.clipboard.writeText(n.value), s.value = "已复制，请粘贴到已接入 GameVault 的外部助手。");
        } catch (g) {
          s.value = String(g);
        }
    }
    return ao(() => o.close()), (g, c) => (R(), H(ae, null, [
      f("button", {
        id: "assistant",
        title: "助手",
        "aria-label": "助手",
        onClick: r
      }, [
        J(Z(tc)),
        c[3] || (c[3] = f("span", null, "助手", -1))
      ]),
      (R(), $t(Br, { to: "body" }, [
        f("dialog", {
          class: "prefs liteChat",
          ref_key: "panel",
          ref: t,
          onClose: c[2] || (c[2] = (m) => {
            Z(o).close(), i.value = "";
          })
        }, [
          f("div", rc, [
            c[4] || (c[4] = f("h2", null, "收藏助手", -1)),
            f("button", {
              "aria-label": "关闭助手",
              onClick: c[0] || (c[0] = (m) => t.value?.close())
            }, [
              J(Z(Zt))
            ])
          ]),
          i.value ? ie("", !0) : (R(), H("p", ac, "轻量版使用外部助手。在设置里复制 MCP 配置接入，或使用 AI 版直接对话。")),
          (R(!0), H(ae, null, et(l.value, (m) => (R(), H("div", {
            key: m.id
          }, [
            (R(!0), H(ae, null, et(m.messages.filter((w) => w.role !== "tool"), (w) => (R(), H("p", null, G(w.content), 1))), 256)),
            f("small", null, G(m.error || m.status), 1)
          ]))), 128)),
          kt(f("textarea", {
            "onUpdate:modelValue": c[1] || (c[1] = (m) => n.value = m),
            rows: "5",
            placeholder: "想查找或整理什么？",
            onKeydown: qt(Pe(a, ["ctrl", "prevent"]), ["enter"])
          }, null, 40, uc), [
            [Bt, n.value]
          ]),
          f("div", cc, [
            f("button", {
              class: "accent",
              disabled: !n.value.trim(),
              onClick: a
            }, G(i.value ? "发送" : "复制问题"), 9, fc),
            f("small", null, G(s.value), 1)
          ])
        ], 544)
      ]))
    ], 64));
  }
}), pc = { class: "firm" }, hc = ["src"], gc = { class: "monogram" }, vc = ["src"], mc = { class: "row" }, yc = {
  key: 0,
  class: "tag firmKind"
}, bc = { key: 0 }, _c = { key: 1 }, wc = { class: "tools" }, kc = ["href"], xc = ["href"], Cc = { class: "row" }, Sc = { class: "row" }, $c = ["src"], Mc = ["value"], Ec = ["value"], Tc = { class: "row" }, Ac = { role: "alert" }, Lc = ["disabled"], Pc = /* @__PURE__ */ un({
  __name: "Studio",
  props: {
    firm: {},
    title: {},
    background: {}
  },
  setup(e) {
    const t = e, n = /* @__PURE__ */ X(), s = /* @__PURE__ */ X(!1), i = /* @__PURE__ */ X(""), l = /* @__PURE__ */ X(""), o = { company: "公司", circle: "社团", person: "个人", unknown: "未分类" }, r = { dlsite: "DLsite 全部作品", steam: "Steam 开发者页", itch: "itch.io", official: "官网", twitter: "X / Twitter", website: "官网", youtube: "YouTube", pixiv: "Pixiv", ci_en: "Ci-en" }, a = Me(() => o[t.firm.type || ""] || ""), g = Me(() => Object.entries(t.firm.links || {}).filter(([, I]) => /^https?:\/\//i.test(I))), c = Me(() => t.firm.logo ? "data:image/png;base64," + t.firm.logo : ""), m = Me(() => t.firm.aliases?.filter((I) => I !== t.title).join("  ·  "));
    function w() {
      const I = n.value.querySelector("form");
      I.reset(), I.elements.namedItem("desc").value = t.firm.desc || "", I.elements.namedItem("homepage").value = t.firm.homepage || "", l.value = c.value, i.value = "", n.value.showModal();
    }
    async function P(I) {
      const M = I.target.files?.[0];
      if (!M) return;
      if (M.size > 2 * 1024 * 1024) {
        i.value = "图片不能超过 2 MB";
        return;
      }
      const B = new FileReader();
      B.onload = () => {
        l.value = String(B.result), i.value = "";
      }, B.readAsDataURL(M);
    }
    async function L(I) {
      const M = new FormData(I.target), B = { desc: M.get("desc"), homepage: M.get("homepage") };
      l.value !== c.value && (B.logo = l.value.split(",")[1] || ""), s.value = !0;
      try {
        const { id: N, revision: W } = t.firm, F = await fetch("/api/studio", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: N, expected: W, patch: B }) });
        if (!F.ok) throw Error((await F.json()).error);
        n.value?.close(), s.value = !1, window.dispatchEvent(new Event("vault-changed"));
      } catch (N) {
        i.value = String(N), s.value = !1;
      }
    }
    return (I, M) => (R(), H(ae, null, [
      f("section", pc, [
        e.background ? (R(), H("img", {
          key: 0,
          class: "firmBackdrop",
          src: e.background,
          alt: ""
        }, null, 8, hc)) : ie("", !0),
        f("div", gc, [
          c.value ? (R(), H("img", {
            key: 0,
            src: c.value,
            alt: ""
          }, null, 8, vc)) : (R(), H(ae, { key: 1 }, [
            he(G(e.title.slice(0, 1)), 1)
          ], 64))
        ]),
        f("div", null, [
          f("div", mc, [
            f("span", null, [
              M[2] || (M[2] = f("a", { href: "#/studios" }, "← 全部厂商", -1)),
              a.value ? (R(), H("span", yc, G(a.value), 1)) : ie("", !0)
            ]),
            e.firm.revision ? (R(), H("button", {
              key: 0,
              class: "editFirm",
              onClick: w
            }, [
              J(Z(Gu), { size: 14 }),
              M[3] || (M[3] = he(" 编辑资料", -1))
            ])) : ie("", !0)
          ]),
          m.value ? (R(), H("small", bc, G(m.value), 1)) : ie("", !0),
          e.firm.desc ? (R(), H("p", _c, G(e.firm.desc), 1)) : ie("", !0),
          f("div", wc, [
            /^https?:\/\//i.test(e.firm.homepage || "") ? (R(), H("a", {
              key: 0,
              href: e.firm.homepage,
              target: "_blank",
              rel: "noreferrer"
            }, [
              M[4] || (M[4] = he("官网 ", -1)),
              J(Z(ei), { size: 14 })
            ], 8, kc)) : ie("", !0),
            (R(!0), H(ae, null, et(g.value.filter(([, B]) => B !== e.firm.homepage), ([B, N]) => (R(), H("a", {
              key: B,
              href: N,
              target: "_blank",
              rel: "noreferrer"
            }, [
              he(G(r[B] || B) + " ", 1),
              J(Z(ei), { size: 14 })
            ], 8, xc))), 128))
          ])
        ])
      ]),
      f("dialog", {
        ref_key: "edit",
        ref: n,
        class: "firmEditor"
      }, [
        f("form", {
          onSubmit: Pe(L, ["prevent"])
        }, [
          f("div", Cc, [
            f("h2", null, G(e.title), 1),
            f("button", {
              type: "button",
              "aria-label": "关闭",
              onClick: M[0] || (M[0] = (B) => n.value?.close())
            }, [
              J(Z(Zt))
            ])
          ]),
          f("div", Sc, [
            l.value ? (R(), H("img", {
              key: 0,
              src: l.value,
              alt: "标志预览"
            }, null, 8, $c)) : ie("", !0),
            f("label", null, [
              M[5] || (M[5] = he("厂商标志", -1)),
              f("input", {
                type: "file",
                accept: "image/png,image/jpeg,image/webp",
                onChange: P
              }, null, 32)
            ]),
            l.value ? (R(), H("button", {
              key: 1,
              type: "button",
              onClick: M[1] || (M[1] = (B) => l.value = "")
            }, "移除")) : ie("", !0)
          ]),
          f("label", null, [
            M[6] || (M[6] = he("厂商简介", -1)),
            f("textarea", {
              name: "desc",
              rows: "6",
              maxlength: "4000",
              value: e.firm.desc
            }, null, 8, Mc)
          ]),
          f("label", null, [
            M[7] || (M[7] = he("官网", -1)),
            f("input", {
              type: "url",
              name: "homepage",
              value: e.firm.homepage,
              placeholder: "https://"
            }, null, 8, Ec)
          ]),
          f("div", Tc, [
            f("output", Ac, G(i.value), 1),
            f("button", {
              class: "accent",
              disabled: s.value
            }, "保存资料", 8, Lc)
          ])
        ], 32)
      ], 512)
    ], 64));
  }
}), Oc = ["src"], Ic = ["src", "alt"], jc = {
  key: 2,
  class: "immersivePlaceholder"
}, Rc = ["inert"], Fc = { class: "immersiveActions" }, Dc = {
  key: 0,
  class: "shotSwitch"
}, Nc = ["aria-label", "title", "aria-pressed"], Vc = ["inert", "disabled"], Hc = ["inert", "disabled"], Bc = ["inert"], qc = { key: 0 }, Uc = ["inert"], Wc = ["disabled"], zc = ["disabled"], Kc = ["inert"], Gc = { class: "gestureHint" }, Jc = {
  class: "immersiveProgress",
  "aria-hidden": "true"
}, Yc = /* @__PURE__ */ un({
  __name: "Shelf",
  props: {
    items: {},
    original: { type: Boolean },
    native: { type: Boolean },
    command: { type: Function }
  },
  setup(e, { expose: t }) {
    const n = e, s = /* @__PURE__ */ X(), i = /* @__PURE__ */ X(0), l = /* @__PURE__ */ X(1), o = /* @__PURE__ */ X(!1), r = /* @__PURE__ */ X(!1), a = /* @__PURE__ */ X(!1), g = /* @__PURE__ */ X("1600px"), c = /* @__PURE__ */ X(!0), m = /* @__PURE__ */ X(!1), w = /* @__PURE__ */ X(localStorage.getItem("gamevault-immersive-muted") === "true"), P = Me(() => n.items[i.value]), L = (u) => n.original && u.original || u.title, I = Me(() => {
      if (!P.value) return "";
      const u = P.value.original;
      return u && u !== L(P.value) ? u : P.value.dev || "";
    }), M = /* @__PURE__ */ X(0), B = Me(() => P.value ? [...new Set([P.value.art || P.value.cover, ...P.value.shots || []].filter(Boolean))] : []), N = () => B.value[M.value] || "";
    function W(u) {
      B.value.length < 2 || (l.value = u, M.value = (M.value + u + B.value.length) % B.value.length, oe());
    }
    let F = Promise.resolve(), ne = !1;
    function V(u) {
      n.native ? F = F.then(() => n.command(u ? "fullscreen" : "windowed")).then(() => {
      }).catch(() => {
      }) : u && !document.fullscreenElement ? (ne = !0, document.documentElement.requestFullscreen?.().catch(() => {
        ne = !1;
      })) : !u && ne && document.fullscreenElement && (ne = !1, document.exitFullscreen().catch(() => {
      }));
    }
    function U() {
      const u = s.value?.querySelector(".immersiveArt.loaded");
      u?.naturalWidth && re(u);
    }
    const O = (u) => String(u).padStart(2, "0"), $ = Me(() => l.value > 0 ? "immersive-next" : "immersive-prev");
    let j, A = null, T = !1, te = 0;
    const se = globalThis;
    function oe() {
      m.value || (c.value = !0, clearTimeout(j), j = setTimeout(() => {
        c.value = !1;
      }, 3200));
    }
    function z() {
      m.value = c.value, c.value = !m.value, m.value ? clearTimeout(j) : oe();
    }
    function E() {
      if (w.value || document.hidden) return null;
      try {
        const u = se.__gvAudio;
        (!u || u.state === "closed") && (se.__gvAudio = new AudioContext());
        const y = se.__gvAudio;
        return y.state === "suspended" && y.resume(), y;
      } catch {
        return null;
      }
    }
    function q(u, y, S, d = 0) {
      const b = E();
      if (!b) return;
      const C = b.currentTime + d, k = b.createOscillator(), _ = b.createGain();
      k.type = "sine", k.frequency.setValueAtTime(u, C), _.gain.setValueAtTime(1e-4, C), _.gain.exponentialRampToValueAtTime(S, C + 0.018), _.gain.exponentialRampToValueAtTime(1e-4, C + y), k.connect(_).connect(b.destination), k.start(C), k.stop(C + y + 0.02);
    }
    function Q() {
      const u = E();
      if (!u) return;
      const y = Math.floor(u.sampleRate * 0.16), S = u.createBuffer(1, y, u.sampleRate), d = S.getChannelData(0);
      for (let v = 0; v < y; v++) d[v] = (Math.random() * 2 - 1) * (1 - v / y);
      const b = u.createBufferSource(), C = u.createBiquadFilter(), k = u.createGain(), _ = u.currentTime;
      b.buffer = S, C.type = "bandpass", C.Q.value = 0.7, C.frequency.setValueAtTime(l.value > 0 ? 520 : 760, _), C.frequency.exponentialRampToValueAtTime(l.value > 0 ? 920 : 420, _ + 0.15), k.gain.setValueAtTime(1e-4, _), k.gain.exponentialRampToValueAtTime(0.018, _ + 0.025), k.gain.exponentialRampToValueAtTime(1e-4, _ + 0.16), b.connect(C).connect(k).connect(u.destination), b.start(_), q(l.value > 0 ? 196 : 174, 0.13, 0.012, 0.025);
    }
    function K() {
      w.value = !w.value, localStorage.setItem("gamevault-immersive-muted", String(w.value)), w.value || q(330, 0.16, 0.018), oe();
    }
    function re(u) {
      if (!P.value || u.getAttribute("src") !== N()) return;
      const y = u.naturalWidth / u.naturalHeight, S = innerWidth / innerHeight;
      r.value = u.naturalWidth >= 1280 && u.naturalHeight >= 720 && y > 1.35 && y < 2.25 && Math.abs(y - S) < 0.55, r.value || (g.value = u.naturalWidth < 1100 ? Math.round(Math.min(1080, Math.max(700, u.naturalWidth * 1.85))) + "px" : "1600px"), a.value = !1, o.value = !0;
    }
    function ke(u) {
      !P.value || u.getAttribute("src") !== N() || (a.value = !0, r.value = !1, o.value = !0);
    }
    function ve(u) {
      const y = Math.min(n.items.length - 1, Math.max(0, i.value + u));
      y !== i.value && (l.value = u > 0 ? 1 : -1, o.value = !1, a.value = !1, M.value = 0, i.value = y, Q(), oe());
    }
    function De(u) {
      u.button === 0 && (A = { x: u.clientX, y: u.clientY }), oe();
    }
    function st(u) {
      if (!A) return;
      const y = u.clientX - A.x, S = u.clientY - A.y;
      T = Math.abs(y) > 55 && Math.abs(y) > Math.abs(S), T ? ve(y < 0 ? 1 : -1) : Math.abs(S) > 55 && B.value.length > 1 && (T = !0, W(S < 0 ? 1 : -1)), A = null;
    }
    function Ne() {
      if (T) {
        T = !1;
        return;
      }
      z();
    }
    function it(u) {
      const y = Math.abs(u.deltaX) > Math.abs(u.deltaY) ? u.deltaX : u.deltaY;
      Math.abs(y) < 3 || performance.now() - te < 380 || (te = performance.now(), ve(y > 0 ? 1 : -1), oe());
    }
    function yt() {
      const u = P.value?.url;
      u && (s.value?.close(), location.hash === u ? window.dispatchEvent(new Event("hashchange")) : location.hash = u);
    }
    function Ye(u) {
      const y = u.key.toLowerCase();
      if (y === "h") {
        u.preventDefault(), z();
        return;
      }
      if (y === "m") {
        u.preventDefault(), K();
        return;
      }
      if (u.key === "Enter" && !u.target.closest("button")) {
        u.preventDefault(), yt();
        return;
      }
      oe();
    }
    async function Ke(u) {
      if (!n.items.length || s.value?.open) return;
      M.value = 0, V(!0), window.addEventListener("resize", U);
      const y = u ? n.items.findIndex((d) => d.id === u) : -1;
      i.value = y >= 0 ? y : 0, l.value = 1, o.value = !1, a.value = !1, m.value = !1, c.value = !0, s.value?.showModal(), s.value?.focus({ preventScroll: !0 }), await Mn();
      const S = s.value?.querySelector(".immersiveArt");
      S?.complete && S.naturalWidth && re(S), oe(), q(220, 0.24, 0.012), q(330, 0.28, 9e-3, 0.055);
    }
    function p() {
      V(!1), window.removeEventListener("resize", U), clearTimeout(j), m.value = !1, c.value = !0;
      const u = se.__gvAudio;
      u?.state === "running" && u.suspend();
    }
    return nn(() => n.items, () => {
      i.value = 0, M.value = 0, s.value?.close();
    }), nn(N, () => {
      a.value = !1, o.value = !1;
    }, { flush: "sync" }), nn(i, async () => {
      await Mn(), requestAnimationFrame(() => {
        (!P.value || !N()) && (o.value = !0);
      });
    }), gi(() => {
      s.value?.open && p(), clearTimeout(j);
      const u = se.__gvAudio;
      u?.state === "running" && u.suspend();
    }), t({ open: Ke }), (u, y) => (R(), H("dialog", {
      class: Be(["shelf immersive", { interfaceHidden: !c.value, full: r.value, contain: !r.value }]),
      ref_key: "dialog",
      ref: s,
      tabindex: "-1",
      style: Mt({ "--contain-width": g.value }),
      "aria-label": "全屏浏览",
      onWheel: Pe(it, ["prevent"]),
      onKeydown: [
        y[9] || (y[9] = qt(Pe((S) => W(-1), ["prevent"]), ["up"])),
        y[10] || (y[10] = qt(Pe((S) => W(1), ["prevent"]), ["down"])),
        y[11] || (y[11] = qt(Pe((S) => ve(-1), ["prevent"]), ["left"])),
        y[12] || (y[12] = qt(Pe((S) => ve(1), ["prevent"]), ["right"])),
        y[13] || (y[13] = qt(Pe((S) => ve(-e.items.length), ["prevent"]), ["home"])),
        y[14] || (y[14] = qt(Pe((S) => ve(e.items.length), ["prevent"]), ["end"])),
        Ye
      ],
      onPointermove: oe,
      onPointerdown: De,
      onPointerup: st,
      onPointercancel: y[15] || (y[15] = (S) => /* @__PURE__ */ Ee(A) ? A.value = null : A = null),
      onClose: p
    }, [
      P.value ? (R(), H(ae, { key: 0 }, [
        f("div", {
          class: "immersiveWorld",
          onClick: Ne
        }, [
          J(Ki, { name: $.value }, {
            default: Ws(() => [
              (R(), H("div", {
                class: "immersiveScene",
                key: P.value.url + N()
              }, [
                N() && !a.value ? (R(), H("img", {
                  key: 0,
                  class: "immersiveHaze",
                  src: N(),
                  alt: "",
                  "aria-hidden": "true"
                }, null, 8, Oc)) : ie("", !0),
                N() && !a.value ? (R(), H("img", {
                  key: 1,
                  class: Be(["immersiveArt", { loaded: o.value }]),
                  src: N(),
                  alt: L(P.value),
                  draggable: "false",
                  onLoad: y[0] || (y[0] = (S) => re(S.target)),
                  onError: y[1] || (y[1] = (S) => ke(S.target))
                }, null, 42, Ic)) : (R(), H("div", jc, G(L(P.value)), 1))
              ]))
            ]),
            _: 1
          }, 8, ["name"])
        ]),
        y[20] || (y[20] = f("div", {
          class: "immersiveShade",
          "aria-hidden": "true"
        }, null, -1)),
        y[21] || (y[21] = f("div", {
          class: "immersiveGrain",
          "aria-hidden": "true"
        }, null, -1)),
        f("header", {
          class: "immersiveTop chrome",
          inert: !c.value
        }, [
          f("div", Fc, [
            B.value.length > 1 ? (R(), H("div", Dc, [
              f("button", {
                title: "上一张 · ↑",
                "aria-label": "上一张作品图片",
                onClick: y[2] || (y[2] = Pe((S) => W(-1), ["stop"]))
              }, [
                J(Z(Du))
              ]),
              f("span", null, G(M.value === 0 && P.value.art ? "封面" : "截图") + " " + G(M.value + 1) + " / " + G(B.value.length), 1),
              f("button", {
                title: "下一张 · ↓",
                "aria-label": "下一张作品图片",
                onClick: y[3] || (y[3] = Pe((S) => W(1), ["stop"]))
              }, [
                J(Z(Fu))
              ])
            ])) : ie("", !0),
            f("button", {
              class: "soundButton",
              "aria-label": w.value ? "开启音效" : "静音",
              title: w.value ? "开启音效 · M" : "静音 · M",
              "aria-pressed": w.value,
              onClick: Pe(K, ["stop"])
            }, [
              w.value ? (R(), $t(Z(sc), { key: 0 })) : (R(), $t(Z(nc), { key: 1 }))
            ], 8, Nc),
            f("button", {
              class: "exitImmersive",
              "aria-label": "返回收藏",
              title: "返回收藏 · Esc",
              onClick: y[4] || (y[4] = (S) => s.value?.close())
            }, [
              y[16] || (y[16] = he("返回收藏", -1)),
              J(Z(Zt))
            ])
          ])
        ], 8, Rc),
        f("button", {
          class: "edgeStep previous chrome",
          inert: !c.value,
          "aria-label": "上一部",
          disabled: !i.value,
          onClick: y[5] || (y[5] = Pe((S) => ve(-1), ["stop"]))
        }, [
          J(Z(ti))
        ], 8, Vc),
        f("button", {
          class: "edgeStep next chrome",
          inert: !c.value,
          "aria-label": "下一部",
          disabled: i.value === e.items.length - 1,
          onClick: y[6] || (y[6] = Pe((S) => ve(1), ["stop"]))
        }, [
          J(Z(ni))
        ], 8, Hc),
        J(Ki, {
          name: $.value,
          mode: "out-in"
        }, {
          default: Ws(() => [
            (R(), H("section", {
              class: "immersiveCaption chrome",
              key: P.value.url,
              inert: !c.value,
              "aria-live": "polite"
            }, [
              f("h1", null, G(L(P.value)), 1),
              I.value ? (R(), H("p", qc, G(I.value), 1)) : ie("", !0),
              f("button", {
                class: "enterWork",
                onClick: yt
              }, [
                y[17] || (y[17] = f("i", null, null, -1)),
                y[18] || (y[18] = f("span", null, "查看详情", -1)),
                J(Z(ei))
              ])
            ], 8, Bc))
          ]),
          _: 1
        }, 8, ["name"]),
        f("aside", {
          class: "immersiveChapter chrome",
          inert: !c.value
        }, [
          f("div", null, [
            f("strong", null, G(O(i.value + 1)), 1),
            f("span", null, "/ " + G(O(e.items.length)), 1)
          ]),
          f("footer", null, [
            f("button", {
              "aria-label": "上一部",
              disabled: !i.value,
              onClick: y[7] || (y[7] = (S) => ve(-1))
            }, [
              J(Z(ti))
            ], 8, Wc),
            f("button", {
              "aria-label": "下一部",
              disabled: i.value === e.items.length - 1,
              onClick: y[8] || (y[8] = (S) => ve(1))
            }, [
              J(Z(ni))
            ], 8, zc)
          ])
        ], 8, Uc),
        f("footer", {
          class: "immersiveFooter chrome",
          inert: !c.value
        }, [
          f("span", Gc, "← → 作品　" + G(B.value.length > 1 ? "↑ ↓ 图片" : ""), 1),
          f("div", Jc, [
            f("i", {
              style: Mt({ width: (i.value + 1) / e.items.length * 100 + "%" })
            }, null, 4)
          ]),
          y[19] || (y[19] = f("div", { class: "immersiveHints" }, [
            f("span", null, [
              f("kbd", null, "H"),
              he("隐藏界面")
            ]),
            f("span", null, [
              f("kbd", null, "M"),
              he("静音")
            ]),
            f("span", null, [
              f("kbd", null, "Esc"),
              he("返回")
            ])
          ], -1))
        ], 8, Kc)
      ], 64)) : ie("", !0)
    ], 38));
  }
}), Xc = { class: "viewerTop" }, Zc = { "aria-live": "polite" }, Qc = ["disabled"], ef = { key: 1 }, tf = ["disabled"], nf = { class: "viewerBody" }, sf = { key: 0 }, lf = ["src", "alt"], of = ["aria-current", "onClick"], rf = ["src", "alt"], af = /* @__PURE__ */ un({
  __name: "Viewer",
  setup(e, { expose: t }) {
    const n = /* @__PURE__ */ X(), s = /* @__PURE__ */ X(), i = /* @__PURE__ */ X(), l = /* @__PURE__ */ X(), o = /* @__PURE__ */ en([]), r = /* @__PURE__ */ X(0), a = /* @__PURE__ */ X(""), g = /* @__PURE__ */ X(!1), c = Me(() => o.value[r.value]), m = /* @__PURE__ */ X(1), w = /* @__PURE__ */ X(0), P = /* @__PURE__ */ X(0);
    let L, I;
    function M() {
      m.value = 1, w.value = 0, P.value = 0, I = void 0;
    }
    function B($, j) {
      const A = i.value, T = s.value;
      if (!A || !T) return;
      const te = (se, oe) => Math.sign(se) * Math.min(Math.abs(se), Math.max(0, oe / 2));
      w.value = te($, A.clientWidth * m.value - T.clientWidth), P.value = te(j, A.clientHeight * m.value - T.clientHeight);
    }
    function N($, j) {
      if (!i.value?.naturalWidth || !s.value) return;
      const A = s.value.getBoundingClientRect(), T = j ? j.clientX - A.left - A.width / 2 : 0, te = j ? j.clientY - A.top - A.height / 2 : 0, se = m.value;
      m.value = Math.max(1, Math.min(5, se + $)), B(T + (w.value - T) * m.value / se, te + (P.value - te) * m.value / se);
    }
    function W($) {
      $.button || m.value === 1 || (s.value?.setPointerCapture($.pointerId), I = { id: $.pointerId, x: $.clientX - w.value, y: $.clientY - P.value });
    }
    function F() {
      I = void 0;
    }
    function ne($) {
      I?.id === $.pointerId && B($.clientX - I.x, $.clientY - I.y);
    }
    async function V($) {
      o.value.length && (r.value = ($ + o.value.length) % o.value.length, M(), g.value = !1, L(r.value), await Mn(), l.value?.children[r.value]?.scrollIntoView({ block: "nearest", inline: "nearest" }));
    }
    function U($, j, A, T) {
      a.value = $, o.value = j, L = T, V(A), n.value?.showModal();
    }
    function O($) {
      if ($.key === "ArrowLeft") V(r.value - 1);
      else if ($.key === "ArrowRight") V(r.value + 1);
      else if ($.key === "+" || $.key === "=") N(0.5);
      else if ($.key === "-") N(-0.5);
      else if ($.key === "0") M();
      else return;
      $.preventDefault();
    }
    return t({ open: U }), ($, j) => (R(), H("dialog", {
      id: "zoom",
      ref_key: "dialog",
      ref: n,
      "aria-label": "作品画廊",
      onKeydown: Pe(O, ["stop"]),
      onClose: j[8] || (j[8] = (A) => o.value = [])
    }, [
      f("div", Xc, [
        f("strong", null, G(a.value), 1),
        f("small", Zc, G(c.value?.label) + "　" + G(r.value + 1) + " / " + G(o.value.length), 1),
        f("button", {
          "aria-label": "缩小",
          disabled: m.value === 1,
          onClick: j[0] || (j[0] = (A) => N(-0.5))
        }, [
          J(Z(lc))
        ], 8, Qc),
        f("button", {
          "aria-label": "还原大小",
          title: "还原大小 (0)",
          onClick: M
        }, [
          m.value === 1 ? (R(), $t(Z(Yu), { key: 0 })) : (R(), H("span", ef, G(m.value) + "×", 1))
        ]),
        f("button", {
          "aria-label": "放大",
          disabled: m.value === 5,
          onClick: j[1] || (j[1] = (A) => N(0.5))
        }, [
          J(Z(ic))
        ], 8, tf),
        f("button", {
          "aria-label": "关闭大图",
          autofocus: "",
          onClick: j[2] || (j[2] = (A) => n.value?.close())
        }, [
          J(Z(Zt))
        ])
      ]),
      f("div", nf, [
        o.value.length > 1 ? (R(), H("button", {
          key: 0,
          "aria-label": "上一张",
          onClick: j[3] || (j[3] = (A) => V(r.value - 1))
        }, [
          J(Z(ti))
        ])) : ie("", !0),
        f("div", {
          ref_key: "stage",
          ref: s,
          class: Be(["stage", { magnified: m.value > 1 }]),
          onWheel: j[5] || (j[5] = Pe((A) => N(A.deltaY < 0 ? 0.5 : -0.5, A), ["prevent"])),
          onDblclick: j[6] || (j[6] = (A) => m.value === 1 ? N(1, A) : M()),
          onPointerdown: W,
          onPointermove: ne,
          onLostpointercapture: F
        }, [
          g.value ? (R(), H("p", sf, "图片无法加载")) : c.value ? (R(), H("img", {
            ref_key: "image",
            ref: i,
            key: c.value.url,
            src: c.value.url,
            alt: c.value.label,
            draggable: "false",
            style: Mt({ transform: "translate(" + w.value + "px," + P.value + "px) scale(" + m.value + ")" }),
            onError: j[4] || (j[4] = (A) => g.value = !0)
          }, null, 44, lf)) : ie("", !0)
        ], 34),
        o.value.length > 1 ? (R(), H("button", {
          key: 1,
          "aria-label": "下一张",
          onClick: j[7] || (j[7] = (A) => V(r.value + 1))
        }, [
          J(Z(ni))
        ])) : ie("", !0)
      ]),
      o.value.length > 1 ? (R(), H("div", {
        key: 0,
        class: "viewerFilm",
        ref_key: "film",
        ref: l
      }, [
        (R(!0), H(ae, null, et(o.value, (A, T) => (R(), H("button", {
          key: T,
          "aria-current": r.value === T,
          onClick: (te) => V(T)
        }, [
          f("img", {
            src: A.thumb,
            alt: A.label,
            loading: "lazy"
          }, null, 8, rf)
        ], 8, of))), 128))
      ], 512)) : ie("", !0)
    ], 544));
  }
}), uf = { class: "impHead" }, cf = { key: 0 }, ff = { key: 1 }, df = { key: 2 }, pf = { key: 3 }, hf = { key: 4 }, gf = { key: 5 }, vf = ["disabled"], mf = { class: "impBody" }, yf = { class: "impChoices" }, bf = { class: "impIcon" }, _f = { class: "impIcon" }, wf = { class: "impIcon" }, kf = {
  key: 0,
  class: "impError",
  role: "alert"
}, xf = { class: "impProgress" }, Cf = { class: "impProgressTop" }, Sf = { class: "impBar" }, $f = {
  key: 0,
  class: "impCurrentName"
}, Mf = { class: "impRows" }, Ef = { class: "impRowMain" }, Tf = {
  key: 0,
  class: "impBadge"
}, Af = {
  key: 1,
  class: "impBadge warn"
}, Lf = { class: "impSummary" }, Pf = { key: 0 }, Of = { key: 1 }, If = {
  key: 2,
  class: "impCheck"
}, jf = { class: "impRows" }, Rf = ["onUpdate:modelValue", "aria-label"], Ff = { class: "impRowMain" }, Df = { class: "impPath" }, Nf = {
  key: 0,
  class: "impError"
}, Vf = { class: "impFoot" }, Hf = ["disabled"], Bf = ["disabled"], qf = { class: "impProgress" }, Uf = { class: "impProgressTop" }, Wf = { class: "impBar" }, zf = { class: "impGameMeta" }, Kf = { class: "impForm" }, Gf = { class: "impCover" }, Jf = { class: "impPreview" }, Yf = ["src"], Xf = { class: "impFields" }, Zf = { class: "wide" }, Qf = { class: "wide" }, ed = {
  key: 0,
  class: "impError",
  role: "alert"
}, td = { class: "impFoot" }, nd = ["disabled"], sd = ["disabled"], id = ["disabled"], ld = { class: "impProgress" }, od = { class: "impProgressTop" }, rd = { class: "impBar" }, ad = { class: "impLead" }, ud = { class: "impDone" }, cd = { class: "impDoneIcon" }, fd = { key: 0 }, dd = { key: 1 }, pd = /* @__PURE__ */ un({
  __name: "ImportFlow",
  props: {
    desktop: { type: Boolean }
  },
  setup(e, { expose: t }) {
    const n = e, s = /* @__PURE__ */ X(), i = /* @__PURE__ */ X(), l = /* @__PURE__ */ X("choose"), o = /* @__PURE__ */ X("batch"), r = /* @__PURE__ */ X(""), a = /* @__PURE__ */ X([]), g = /* @__PURE__ */ X(0), c = /* @__PURE__ */ X(""), m = /* @__PURE__ */ X(""), w = /* @__PURE__ */ X(!1), P = /* @__PURE__ */ X(0), L = /* @__PURE__ */ X(0), I = /* @__PURE__ */ X(0), M = /* @__PURE__ */ X(!1), B = /* @__PURE__ */ X(""), N = /* @__PURE__ */ X(0), W = /* @__PURE__ */ X(0), F = /* @__PURE__ */ X("");
    let ne = 0;
    const V = /* @__PURE__ */ hs({ title_cn: "", title_jp: "", dev: "", release: "", genres: "", desc: "" }), U = /* @__PURE__ */ X(null), O = Me(() => a.value.filter((_) => _.state === "ready")), $ = Me(() => a.value.filter((_) => _.state === "ready" && _.included)), j = Me(() => a.value.filter((_) => _.state === "ready" && _.included)), A = Me(() => j.value[N.value]), T = Me(() => a.value.filter((_) => _.state === "existing").length), te = Me(() => a.value.filter((_) => _.state === "error").length), se = Me(() => a.value.length ? Math.round(g.value / a.value.length * 100) : 0), oe = Me(() => $.value.length ? Math.round(W.value / $.value.length * 100) : 0);
    function z() {
      ne++, l.value = "choose", o.value = "batch", r.value = "", a.value = [], g.value = 0, c.value = "", m.value = "", w.value = !1, P.value = 0, L.value = 0, I.value = 0, M.value = !1, B.value = "", N.value = 0, W.value = 0, F.value = "", u();
    }
    function E() {
      z(), s.value?.showModal(), s.value.scrollTop = 0;
    }
    async function q(_, v) {
      const x = await fetch("/api/import/" + _, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(v) }), h = await x.json().catch(() => ({ error: "请求失败" }));
      if (!x.ok) throw Error(h.error || "请求失败");
      return h;
    }
    const Q = (_) => [...new Set(_.split(/[\n,，、]/).map((v) => v.trim()).filter(Boolean))];
    async function K(_) {
      if (n.desktop) {
        m.value = "";
        try {
          const v = await q("pick", { mode: _ });
          if (!v.path) return;
          if (_ === "root") {
            const x = await q("scan", { folder: v.path });
            if (!x.items.length) {
              m.value = x.skipped ? "没有发现可以导入的游戏文件夹。" : "这个目录里没有子文件夹，可以改用「单个游戏」直接选择。";
              return;
            }
            o.value = "batch", r.value = x.root, a.value = x.items.map((h) => ({
              path: h.path,
              folder: h.folder,
              name: h.name,
              title_cn: h.title_cn,
              title_jp: h.title_jp,
              exe: "",
              exe_name: "",
              size_mb: 0,
              id: h.id,
              registered: h.registered,
              state: h.registered ? "existing" : "pending",
              included: !1
            }));
          } else
            o.value = "single", r.value = "", a.value = [{
              path: v.path,
              folder: "",
              name: "",
              title_cn: "",
              title_jp: "",
              exe: "",
              exe_name: "",
              size_mb: 0,
              id: "",
              state: "pending",
              included: !0
            }];
          await re();
        } catch (v) {
          m.value = v.message || String(v);
        }
      }
    }
    async function re() {
      l.value = "probing", g.value = 0, c.value = "", m.value = "";
      const _ = ++ne, v = a.value;
      for (let x = 0; x < v.length; x++) {
        if (_ !== ne) return;
        const h = v[x];
        if (h.state === "existing") {
          g.value = x + 1;
          continue;
        }
        c.value = h.name || h.path;
        try {
          const D = await q("probe", { path: h.path });
          if (_ !== ne) return;
          Object.assign(h, D), h.state = D.registered ? "existing" : "ready", h.included = !D.registered && (!!D.exe || o.value === "single");
        } catch (D) {
          if (_ !== ne) return;
          h.state = "error", h.error = D.message, h.included = !1;
        }
        g.value = x + 1;
      }
      _ === ne && (c.value = "", o.value === "single" && v[0]?.state === "ready" ? De() : l.value = "detected");
    }
    function ke() {
      ne++, l.value = "choose", a.value = [], g.value = 0, c.value = "";
    }
    function ve(_) {
      O.value.forEach((v) => v.included = _);
    }
    function De() {
      j.value.length && (N.value = 0, st(), F.value = "", l.value = "review");
    }
    function st() {
      const _ = A.value;
      _ && (V.title_cn = _.title_cn || _.name, V.title_jp = _.title_jp || "", V.dev = "", V.release = "", V.genres = "", V.desc = "", F.value = "", u());
    }
    function Ne() {
      if (N.value + 1 >= j.value.length) {
        l.value = "done";
        return;
      }
      N.value++, st();
    }
    function it() {
      w.value || (L.value++, Ne());
    }
    function yt() {
      const _ = { title_cn: V.title_cn.trim() };
      V.title_jp.trim() && (_.title_jp = V.title_jp.trim()), V.dev.trim() && (_.dev = V.dev.trim()), V.release.trim() && (_.release = V.release.trim()), V.desc.trim() && (_.desc = V.desc.trim());
      const v = Q(V.genres);
      return v.length && (_.genres = v), _;
    }
    async function Ye() {
      const _ = A.value;
      if (!(!_ || w.value)) {
        if (!V.title_cn.trim()) {
          F.value = "请填写收藏标题";
          return;
        }
        w.value = !0, F.value = "";
        try {
          const v = await q("confirm", {
            path: _.path,
            root: o.value === "batch" ? r.value : void 0,
            patch: yt(),
            cover: U.value?.base64 || null
          });
          P.value++, M.value = !0, B.value = v.id, w.value = !1, Ne();
        } catch (v) {
          F.value = v.message || "导入失败", w.value = !1;
        }
      }
    }
    async function Ke() {
      const _ = $.value;
      if (!_.length) return;
      l.value = "importing", W.value = 0, F.value = "", w.value = !0;
      let v = "";
      for (const x of _) {
        try {
          const h = await q("confirm", { path: x.path, root: o.value === "batch" ? r.value : void 0, patch: {} });
          P.value++, M.value = !0, v || (v = h.id);
        } catch {
          I.value++;
        }
        W.value++;
      }
      w.value = !1, B.value = v, l.value = "done";
    }
    function p(_) {
      const v = _.target, x = v.files?.[0];
      if (!x) return;
      if (x.size > 8 * 1024 * 1024) {
        F.value = "封面请小于 8 MB", v.value = "";
        return;
      }
      if (!/^image\/(png|jpeg|webp)$/.test(x.type)) {
        F.value = "请选择 PNG、JPEG 或 WebP 图片", v.value = "";
        return;
      }
      const h = new FileReader();
      h.onerror = () => {
        F.value = "读取封面失败";
      }, h.onload = () => {
        const D = String(h.result);
        U.value = { base64: D.split(",")[1], url: D, name: x.name }, F.value = "";
      }, h.readAsDataURL(x), v.value = "";
    }
    function u() {
      U.value = null, i.value && (i.value.value = "");
    }
    function y() {
      if (w.value) return;
      const _ = M.value;
      z(), M.value = _;
    }
    function S() {
      s.value?.close();
    }
    function d() {
      M.value && (M.value = !1, window.dispatchEvent(new CustomEvent("vault-imported", { detail: P.value === 1 ? B.value : null })));
    }
    function b(_) {
      _.target !== s.value || w.value || (l.value === "choose" || l.value === "done" || l.value === "detected") && s.value?.close();
    }
    function C(_) {
      return _ >= 1024 ? (_ / 1024).toFixed(1) + " GB" : _.toFixed(_ >= 100 ? 0 : 1) + " MB";
    }
    function k(_) {
      return _.folder || _.path;
    }
    return t({ open: E }), (_, v) => (R(), H("dialog", {
      ref_key: "dialog",
      ref: s,
      class: "importer",
      "aria-label": "导入游戏",
      onClose: d,
      onClick: b
    }, [
      f("div", uf, [
        f("div", null, [
          v[14] || (v[14] = f("h2", null, "导入游戏", -1)),
          l.value === "probing" ? (R(), H("small", cf, "识别本地目录，不会修改游戏文件")) : l.value === "detected" ? (R(), H("small", ff, "选择要加入收藏的作品")) : l.value === "review" ? (R(), H("small", df, "确认作品资料，可只填标题")) : l.value === "importing" ? (R(), H("small", pf, "正在写入收藏")) : l.value === "done" ? (R(), H("small", hf, "导入完成")) : (R(), H("small", gf, "目录只读，资料保存在 GameVault"))
        ]),
        f("button", {
          type: "button",
          class: "impClose",
          "aria-label": "关闭导入",
          disabled: w.value,
          onClick: v[0] || (v[0] = (x) => s.value?.close())
        }, [
          J(Z(Zt))
        ], 8, vf)
      ]),
      f("div", mf, [
        l.value === "choose" ? (R(), H(ae, { key: 0 }, [
          v[18] || (v[18] = f("p", { class: "impLead" }, "选择一种方式开始。批量导入会识别目录里的游戏文件夹，再交由你逐个确认。", -1)),
          f("div", yf, [
            f("button", {
              type: "button",
              class: "impChoice primary",
              onClick: v[1] || (v[1] = (x) => K("root"))
            }, [
              f("span", bf, [
                J(Z(Vu))
              ]),
              v[15] || (v[15] = f("span", null, [
                f("strong", null, "批量导入"),
                f("small", null, "选择游戏库根目录，自动识别下面的游戏文件夹")
              ], -1)),
              J(Z(js))
            ]),
            f("button", {
              type: "button",
              class: "impChoice",
              onClick: v[2] || (v[2] = (x) => K("folder"))
            }, [
              f("span", _f, [
                J(Z(Vo))
              ]),
              v[16] || (v[16] = f("span", null, [
                f("strong", null, "选择单个游戏文件夹"),
                f("small", null, "只导入这一部，自动寻找主程序")
              ], -1)),
              J(Z(js))
            ]),
            f("button", {
              type: "button",
              class: "impChoice",
              onClick: v[3] || (v[3] = (x) => K("exe"))
            }, [
              f("span", wf, [
                J(Z(Nu))
              ]),
              v[17] || (v[17] = f("span", null, [
                f("strong", null, "选择 exe 可执行文件"),
                f("small", null, "直接指定游戏主程序，使用它所在的文件夹")
              ], -1)),
              J(Z(js))
            ])
          ]),
          m.value ? (R(), H("p", kf, G(m.value), 1)) : ie("", !0)
        ], 64)) : l.value === "probing" ? (R(), H(ae, { key: 1 }, [
          f("div", xf, [
            f("div", Cf, [
              f("span", null, "正在识别" + G(o.value === "batch" ? "游戏目录" : "游戏"), 1),
              f("b", null, G(g.value) + " / " + G(a.value.length), 1)
            ]),
            f("div", Sf, [
              f("i", {
                style: Mt({ width: se.value + "%" })
              }, null, 4)
            ]),
            c.value ? (R(), H("p", $f, [
              J(Z(dl), { class: "spin" }),
              f("span", null, G(c.value), 1)
            ])) : ie("", !0)
          ]),
          f("div", Mf, [
            (R(!0), H(ae, null, et(a.value, (x) => (R(), H("div", {
              key: x.path,
              class: Be(["impRow", x.state])
            }, [
              f("div", Ef, [
                f("strong", null, G(x.name || x.path), 1),
                f("small", null, G(x.state === "pending" ? "等待识别" : x.state === "existing" ? "已在收藏" : x.state === "error" ? "识别失败" : (x.exe_name || "未找到主程序") + (x.size_mb ? " · " + C(x.size_mb) : "")), 1)
              ]),
              x.state === "existing" ? (R(), H("span", Tf, "已有")) : x.state === "error" ? (R(), H("span", Af, "失败")) : ie("", !0)
            ], 2))), 128))
          ]),
          f("div", { class: "impFoot" }, [
            f("button", {
              type: "button",
              onClick: ke
            }, "取消")
          ])
        ], 64)) : l.value === "detected" ? (R(), H(ae, { key: 2 }, [
          f("div", Lf, [
            f("span", null, [
              f("b", null, G(a.value.length), 1),
              v[19] || (v[19] = he(" 个文件夹", -1))
            ]),
            f("span", null, [
              f("b", null, G(O.value.length), 1),
              v[20] || (v[20] = he(" 部待确认", -1))
            ]),
            T.value ? (R(), H("span", Pf, [
              f("b", null, G(T.value), 1),
              v[21] || (v[21] = he(" 部已在收藏", -1))
            ])) : ie("", !0),
            te.value ? (R(), H("span", Of, [
              f("b", null, G(te.value), 1),
              v[22] || (v[22] = he(" 个失败", -1))
            ])) : ie("", !0),
            o.value === "batch" && O.value.length ? (R(), H("span", If, [
              f("button", {
                type: "button",
                onClick: v[4] || (v[4] = (x) => ve(!0))
              }, "全选"),
              f("button", {
                type: "button",
                onClick: v[5] || (v[5] = (x) => ve(!1))
              }, "全不选")
            ])) : ie("", !0)
          ]),
          f("div", jf, [
            (R(!0), H(ae, null, et(a.value, (x) => (R(), H("label", {
              key: x.path,
              class: Be(["impRow", [x.state, { picked: x.included }]])
            }, [
              x.state === "ready" ? kt((R(), H("input", {
                key: 0,
                type: "checkbox",
                "onUpdate:modelValue": (h) => x.included = h,
                "aria-label": "选择 " + x.name
              }, null, 8, Rf)), [
                [_u, x.included]
              ]) : (R(), H("span", {
                key: 1,
                class: Be(["impBadge", { warn: x.state === "error" }])
              }, G(x.state === "existing" ? "已在收藏" : "识别失败"), 3)),
              f("div", Ff, [
                f("strong", null, G(x.title_cn || x.name), 1),
                f("small", null, G(x.title_jp ? x.title_jp + " · " : "") + G(x.exe_name || (x.state === "error" ? x.error : "未找到主程序")) + G(x.size_mb ? " · " + C(x.size_mb) : ""), 1),
                f("small", Df, G(k(x)), 1)
              ])
            ], 2))), 128))
          ]),
          o.value === "single" && a.value[0]?.state === "existing" ? (R(), H("p", Nf, "这部作品已经在收藏中，可以直接关闭或重新选择。")) : ie("", !0),
          f("div", Vf, [
            f("button", {
              type: "button",
              onClick: y
            }, "重新选择"),
            v[23] || (v[23] = f("span", { class: "impSpacer" }, null, -1)),
            o.value === "batch" ? (R(), H("button", {
              key: 0,
              type: "button",
              disabled: !$.value.length,
              onClick: Ke
            }, "全部直接导入（" + G($.value.length) + "）", 9, Hf)) : ie("", !0),
            f("button", {
              type: "button",
              class: "accent",
              disabled: !j.value.length,
              onClick: De
            }, "逐个确认导入（" + G(j.value.length) + "）", 9, Bf)
          ])
        ], 64)) : l.value === "review" && A.value ? (R(), H(ae, { key: 3 }, [
          f("div", qf, [
            f("div", Uf, [
              v[24] || (v[24] = f("span", null, "逐个确认", -1)),
              f("b", null, G(N.value + 1) + " / " + G(j.value.length), 1)
            ]),
            f("div", Wf, [
              f("i", {
                style: Mt({ width: Math.round(N.value / j.value.length * 100) + "%" })
              }, null, 4)
            ])
          ]),
          f("div", zf, [
            f("strong", null, G(A.value.name), 1),
            f("small", null, G(k(A.value)), 1),
            f("small", null, G(A.value.exe_name ? "主程序 " + A.value.exe_name : "未找到主程序，仍可导入后在详情页关联") + G(A.value.size_mb ? " · " + C(A.value.size_mb) : ""), 1)
          ]),
          f("div", Kf, [
            f("div", Gf, [
              f("div", Jf, [
                U.value ? (R(), H("img", {
                  key: 0,
                  src: U.value.url,
                  alt: "封面预览"
                }, null, 8, Yf)) : (R(), H(ae, { key: 1 }, [
                  J(Z(Uu)),
                  v[25] || (v[25] = f("span", null, "可选封面", -1))
                ], 64))
              ]),
              f("button", {
                type: "button",
                class: "impCoverBtn",
                onClick: v[6] || (v[6] = (x) => i.value?.click())
              }, G(U.value ? "更换封面" : "选择封面"), 1),
              U.value ? (R(), H("button", {
                key: 0,
                type: "button",
                class: "impClear",
                onClick: u
              }, "移除")) : ie("", !0),
              f("input", {
                ref_key: "fileInput",
                ref: i,
                class: "impFile",
                type: "file",
                accept: "image/png,image/jpeg,image/webp",
                onChange: p
              }, null, 544),
              v[26] || (v[26] = f("small", null, "PNG · JPEG · WebP，小于 8 MB", -1))
            ]),
            f("div", Xf, [
              f("label", null, [
                v[27] || (v[27] = he("收藏标题", -1)),
                kt(f("input", {
                  "onUpdate:modelValue": v[7] || (v[7] = (x) => V.title_cn = x),
                  required: "",
                  maxlength: "200",
                  placeholder: "必填"
                }, null, 512), [
                  [Bt, V.title_cn]
                ])
              ]),
              f("label", null, [
                v[28] || (v[28] = he("原文名", -1)),
                kt(f("input", {
                  "onUpdate:modelValue": v[8] || (v[8] = (x) => V.title_jp = x),
                  maxlength: "200",
                  placeholder: "可留空，之后补充"
                }, null, 512), [
                  [Bt, V.title_jp]
                ])
              ]),
              f("label", null, [
                v[29] || (v[29] = he("开发商", -1)),
                kt(f("input", {
                  "onUpdate:modelValue": v[9] || (v[9] = (x) => V.dev = x),
                  maxlength: "200",
                  placeholder: "可留空"
                }, null, 512), [
                  [Bt, V.dev]
                ])
              ]),
              f("label", null, [
                v[30] || (v[30] = he("发售日期", -1)),
                kt(f("input", {
                  "onUpdate:modelValue": v[10] || (v[10] = (x) => V.release = x),
                  maxlength: "40",
                  placeholder: "如 2024-05-24"
                }, null, 512), [
                  [Bt, V.release]
                ])
              ]),
              f("label", Zf, [
                v[31] || (v[31] = he("类型", -1)),
                kt(f("input", {
                  "onUpdate:modelValue": v[11] || (v[11] = (x) => V.genres = x),
                  maxlength: "400",
                  placeholder: "用逗号分隔，如 ADV、纯爱"
                }, null, 512), [
                  [Bt, V.genres]
                ])
              ]),
              f("label", Qf, [
                v[32] || (v[32] = he("作品简介", -1)),
                kt(f("textarea", {
                  "onUpdate:modelValue": v[12] || (v[12] = (x) => V.desc = x),
                  rows: "3",
                  maxlength: "4000",
                  placeholder: "可留空，之后在详情页或交给 Agent 补充"
                }, null, 512), [
                  [Bt, V.desc]
                ])
              ])
            ])
          ]),
          F.value ? (R(), H("p", ed, G(F.value), 1)) : ie("", !0),
          f("div", td, [
            f("button", {
              type: "button",
              disabled: w.value,
              onClick: it
            }, "跳过这部", 8, nd),
            v[33] || (v[33] = f("span", { class: "impSpacer" }, null, -1)),
            f("button", {
              type: "button",
              class: "impGhost",
              disabled: w.value,
              onClick: v[13] || (v[13] = (x) => l.value = "detected")
            }, "返回列表", 8, sd),
            f("button", {
              type: "button",
              class: "accent",
              disabled: w.value,
              onClick: Ye
            }, G(w.value ? "导入中…" : "确认并导入"), 9, id)
          ])
        ], 64)) : l.value === "importing" ? (R(), H(ae, { key: 4 }, [
          f("div", ld, [
            f("div", od, [
              v[34] || (v[34] = f("span", null, "正在导入收藏", -1)),
              f("b", null, G(W.value) + " / " + G($.value.length), 1)
            ]),
            f("div", rd, [
              f("i", {
                style: Mt({ width: oe.value + "%" })
              }, null, 4)
            ])
          ]),
          f("p", ad, [
            J(Z(dl), { class: "spin" }),
            v[35] || (v[35] = he(" 正在写入名片与资料，请稍候。", -1))
          ])
        ], 64)) : l.value === "done" ? (R(), H(ae, { key: 5 }, [
          f("div", ud, [
            f("span", cd, [
              J(Z(Ru))
            ]),
            f("h3", null, "已导入 " + G(P.value) + " 部作品", 1),
            L.value || I.value ? (R(), H("p", fd, "跳过 " + G(L.value) + " 部" + G(I.value ? "，失败 " + I.value + " 部" : "") + "。其余资料可以稍后在详情页继续补充，或交给你的 Agent。", 1)) : (R(), H("p", dd, "资料可以稍后在详情页继续补充，也可以交给你的 Agent 查询和整理。"))
          ]),
          f("div", { class: "impFoot" }, [
            f("button", {
              type: "button",
              onClick: y
            }, "继续导入"),
            v[36] || (v[36] = f("span", { class: "impSpacer" }, null, -1)),
            f("button", {
              type: "button",
              class: "accent",
              onClick: S
            }, "完成")
          ])
        ], 64)) : ie("", !0)
      ])
    ], 544));
  }
}), Ho = matchMedia("(prefers-reduced-motion: reduce)"), Bo = () => !Ho.matches && !document.documentElement.classList.contains("masked"), Fs = /* @__PURE__ */ new WeakMap();
function hd(e) {
  if (!e?.naturalWidth) return "167 150 240";
  if (Fs.has(e)) return Fs.get(e);
  const t = document.createElement("canvas");
  t.width = t.height = 12;
  const n = t.getContext("2d");
  n.drawImage(e, 0, 0, 12, 12);
  const s = n.getImageData(0, 0, 12, 12).data, i = [0, 0, 0];
  let l = 0;
  for (let r = 0; r < s.length; r += 4) {
    const a = s.subarray(r, r + 3), g = Math.max(...a), c = (g - Math.min(...a)) * s[r + 3];
    g < 45 || !c || (l += c, a.forEach((m, w) => i[w] += c * m));
  }
  const o = l ? i.map((r) => Math.round(32 + r * 209 / Math.max(...i))).join(" ") : "167 150 240";
  return Fs.set(e, o), o;
}
function gd(e) {
  const t = document.createElement("div");
  t.className = "wallGlow", document.querySelector("main").prepend(t);
  let n, s;
  function i() {
    cancelAnimationFrame(s), n?.classList.remove("lit"), n = null, t.classList.remove("lit");
  }
  e.addEventListener("pointermove", (l) => {
    if (!Bo() || l.pointerType === "touch") return i();
    const o = l.target.closest(".game"), r = o?.querySelector(".box");
    if (!r) return i();
    if (n !== r) {
      i(), n = r;
      const a = hd(r.querySelector(":scope > img"));
      r.style.setProperty("--light", a), t.style.backgroundColor = "rgb(" + a + ")", r.classList.add("lit"), t.classList.add("lit");
    }
    cancelAnimationFrame(s), s = requestAnimationFrame(() => {
      const a = o.getBoundingClientRect(), g = (w) => Math.min(1, Math.max(0, w)), c = g((l.clientX - a.left) / a.width), m = g((l.clientY - a.top) / r.offsetHeight);
      r.style.setProperty("--tiltX", (0.5 - m) * 5 + "deg"), r.style.setProperty("--tiltY", (c - 0.5) * 6 + "deg"), r.style.setProperty("--spot", c * 100 + "% " + m * 100 + "%"), t.style.transform = "translate3d(" + (a.left + a.width / 2) + "px," + (a.top + r.offsetHeight / 2) + "px,0)";
    });
  }), e.addEventListener("pointerleave", i), e.addEventListener("click", i), window.addEventListener("scroll", i, { passive: !0 }), window.addEventListener("blur", i), Ho.addEventListener("change", i);
}
let hn;
function pl(e, t, n = !1) {
  const s = !!hn;
  if (hn?.(), s || !Bo() || !e?.isConnected || e.hash !== location.hash) return;
  const i = e.querySelector(".box > img"), l = t.querySelector(".art img");
  if (!i?.naturalWidth || !l) return;
  const o = l.getBoundingClientRect();
  if (o.bottom < 0 || o.top >= innerHeight || !o.height) return;
  const r = i.parentElement;
  r.classList.add("landing");
  const a = i.getBoundingClientRect();
  if (r.classList.remove("landing"), a.bottom < 0 || a.top > innerHeight || !a.width || !o.width) return;
  const g = i.naturalWidth / i.naturalHeight, c = (F) => Math.min(F.width, F.height * g), m = c(a) / c(o);
  if (!Number.isFinite(m) || !m) return;
  const w = a.left + a.width / 2 - o.left - o.width / 2, P = a.top + a.height / 2 - o.top - o.height / 2;
  if (!n && !l.naturalWidth) {
    l.loading = "eager";
    const F = i.cloneNode();
    F.alt = "", F.loading = "eager", l.after(F), l.decode().then(() => F.remove(), () => F.remove());
  }
  const L = (l.naturalWidth ? l : i).cloneNode();
  L.decoding = "sync", L.className = "flyingCover", L.alt = "", L.loading = "eager", Object.assign(L.style, { position: "fixed", left: o.left + "px", top: o.top + "px", width: o.width + "px", height: o.height + "px", pointerEvents: "none", zIndex: 20, objectFit: "contain" }), (n ? document.body : t).append(L);
  const I = [{ transform: "translate(" + w + "px," + P + "px) scale(" + m + ")" }, { transform: "none" }], M = { fill: "both", duration: n ? 230 : 310, easing: "cubic-bezier(.2,.75,.25,1)" }, B = L.animate(n ? I.reverse() : I, M);
  r.classList.add("landing");
  const N = n ? i : l.parentElement;
  N.style.visibility = "hidden";
  function W() {
    hn === W && (hn = null, N.style.removeProperty("visibility"), L.remove(), r.classList.remove("landing"), window.removeEventListener("resize", W), t.removeEventListener("scroll", W), t.removeEventListener("close", W));
  }
  hn = W, window.addEventListener("resize", W), n || (t.addEventListener("scroll", W), t.addEventListener("close", W)), B.finished.then(W, W);
}
const hl = (e) => document.getElementById(e), qo = {
  title_cn: "收藏标题",
  title_jp: "原文名",
  developers: "开发商",
  publishers: "发行商",
  release: "发售日期",
  desc: "作品简介",
  aliases: "别名",
  genres: "类型",
  langs: "官方语言",
  platforms: "平台",
  series_id: "系列",
  notes: "个人备注",
  sources: "资料来源",
  lookup_id: "已确认的 GameLookup 条目"
}, Uo = /* @__PURE__ */ new Set(["title_cn", "title_jp", "developers", "publishers", "release", "desc"]), gl = [...Uo], vl = Object.keys(qo).filter((e) => !Uo.has(e)), ml = { steam: "Steam", dlsite: "DLsite", itch: "itch.io", official: "官方网站" }, yl = /* @__PURE__ */ new Set(["aliases", "developers", "publishers", "genres", "langs", "platforms", "sources"]), vd = (e) => [...new Set(e.split(/\r?\n/).map((t) => t.trim()).filter(Boolean))], Ds = (e) => new Promise((t, n) => {
  if (e.size > 8 * 1024 * 1024) return n(Error("封面请小于 8 MB"));
  const s = new FileReader();
  s.onerror = () => n(Error("读取封面失败")), s.onload = () => t(s.result.split(",")[1]), s.readAsDataURL(e);
});
function md({ api: e, esc: t, series: n, meta: s, studios: i, href: l, refresh: o }) {
  const r = hl("editor");
  function a(g = null, c = !1) {
    const m = { ...g, aliases: g?.own_aliases || [], developers: g?.developers || [g?.dev || ""], publishers: g?.publishers || [g?.publisher || ""] }, w = (O, $) => '<option value="">未指定</option>' + O.map(([j, A]) => '<option value="' + t(j) + '" ' + (j === $ ? "selected" : "") + ">" + t(A) + "</option>").join(""), P = (O, $) => O === "series_id" ? '<select name="series_id">' + w(n.map((j) => [j.id, j.name || j.id]), $) + "</select>" : O === "lookup_id" ? '<select name="lookup_id">' + w(s.lookup_ids.map((j) => [j, j]), $) + "</select>" : yl.has(O) || ["desc", "notes"].includes(O) ? '<textarea rows="' + (O === "desc" ? 4 : 2) + '" name="' + O + '">' + t(Array.isArray($) ? $.join(`
`) : $) + "</textarea>" : '<input name="' + O + '" value="' + t($) + '" ' + (O === "title_cn" ? "required" : "") + ">", L = (O) => '<div><label for="edit-' + O + '">' + qo[O] + "</label>" + P(O, m[O]).replace(" name=", ' id="edit-' + O + '" name=') + "</div>";
    let I = g?.assets?.cover ? "/img?id=" + encodeURIComponent(g.id) + "&f=" + encodeURIComponent(g.assets.cover) : "";
    r.innerHTML = '<form><div class="row"><h2>' + (g ? "编辑资料" : "添加作品") + '</h2><button type="button" data-close aria-label="关闭">✕</button></div><p>只填标题即可收藏，其余资料按需补充；多项请每行填一项。</p><div class="editLayout"><div class="editCover"><div class="preview"></div><label>选择封面<input type="file" name="cover" accept="image/png,image/jpeg,image/webp"></label><button type="button" hidden class="revert">取消更换</button><small>PNG · JPEG · WebP　≤ 8 MB</small></div><div class="formGrid">' + gl.map(L).join("") + "</div></div>" + (g ? '<div class="galleryEdit"><div class="row"><h3>游戏画廊</h3><label class="galleryAdd">添加截图<input type="file" id="galleryAdd" multiple accept="image/png,image/jpeg,image/webp"></label></div><div class="galleryGrid"></div><input type="file" hidden id="replaceShot" accept="image/png,image/jpeg,image/webp"><small>拖动调整顺序。图片操作立即保存，可撤销；移出画廊会保留已设为封面的图片。</small></div>' : "") + '<details class="extra"><summary>更多字段</summary><div class="formGrid">' + vl.map(L).join("") + '</div><h3>商店与官网</h3><div class="formGrid">' + Object.entries(ml).map(([O, $]) => "<label>" + $ + '<input type="url" name="url-' + O + '" value="' + t(g?.links?.[O]) + '"></label>').join("") + '</div></details><footer class="row"><output role="alert"></output><button class="accent">保存到收藏</button></footer></form>';
    const M = r.querySelector("form"), B = M.elements.cover, N = M.querySelector(".preview"), W = M.querySelector(".revert");
    function F(O) {
      if (N.textContent = "暂无封面", !O) return;
      const $ = new Image();
      $.alt = "封面预览", $.src = O, N.replaceChildren($);
    }
    if (F(I), W.onclick = () => {
      B.value = "", W.hidden = !0, M.querySelector("output").textContent = "", F(I);
    }, B.onchange = async () => {
      const O = B.files[0];
      if (!O) return W.click();
      try {
        const $ = await Ds(O);
        if (B.files[0] !== O) return;
        F("data:" + O.type + ";base64," + $), W.hidden = !1, M.querySelector("output").textContent = "";
      } catch ($) {
        W.click(), M.querySelector("output").textContent = $.message;
      }
    }, g && M.querySelector(".galleryEdit")) {
      let E = function(Q, K) {
        const re = [...T.shots];
        Q === K || Q < 0 || Q >= re.length || K < 0 || K >= re.length || (re.splice(K, 0, re.splice(Q, 1)[0]), z({ order: re }));
      }, q = function() {
        $.innerHTML = (T.shots || []).map((Q, K) => '<figure draggable="true" data-index="' + K + '"><img draggable="false" loading="lazy" alt="截图 ' + (K + 1) + '" src="' + t(oe(Q)) + '"><figcaption><button type="button" data-act="cover" ' + (T.cover === Q ? "disabled>当前封面" : ">设为封面") + '</button><button type="button" data-act="replace">替换</button><button type="button" data-act="remove">移出</button></figcaption><div class="moveShot"><button type="button" aria-label="前移" data-act="left" ' + (K ? "" : "disabled") + '>←</button><button type="button" aria-label="后移" data-act="right" ' + (K === T.shots.length - 1 ? "disabled" : "") + ">→</button></div></figure>").join("");
      };
      var V = E, U = q;
      const O = M.querySelector("output"), $ = M.querySelector(".galleryGrid"), j = M.querySelector("#replaceShot");
      let A = g.revision, T = g.assets || {}, te, se;
      const oe = (Q) => "/img?id=" + encodeURIComponent(g.id) + "&f=" + encodeURIComponent(Q) + "&v=" + A, z = async (Q) => {
        if (!M.dataset.writing) {
          M.dataset.writing = "1", O.textContent = "正在保存…";
          try {
            const K = await e("gallery", { id: g.id, expected: A, ...Q });
            A = K.revision, T = K.assets, g = { ...g, revision: A, assets: T }, I = T.cover ? oe(T.cover) : "", (Q.cover || !B.files.length) && W.click(), q(), O.textContent = "图片已保存", window.dispatchEvent(new Event("vault-changed"));
          } catch (K) {
            O.textContent = K.message;
          } finally {
            delete M.dataset.writing;
          }
        }
      };
      q(), $.onclick = (Q) => {
        const K = Q.target.closest("button")?.dataset.act;
        if (!K) return;
        const re = Number(Q.target.closest("figure").dataset.index), ke = T.shots[re];
        K === "cover" && z({ cover: ke }), K === "remove" && confirm("从画廊移出这张截图？") && z({ remove: [ke] }), K === "replace" && (te = ke, j.click()), (K === "left" || K === "right") && E(re, re + (K === "left" ? -1 : 1));
      }, $.ondragstart = (Q) => {
        se = Number(Q.target.closest("figure").dataset.index), Q.dataTransfer.setData("text/plain", String(se));
      }, $.ondragend = () => {
        se = null;
      }, $.ondragover = (Q) => {
        se != null && Q.preventDefault();
      }, $.ondrop = (Q) => {
        Q.preventDefault();
        const K = Q.target.closest("figure");
        se != null && K && E(se, Number(K.dataset.index));
      }, j.onchange = M.querySelector("#galleryAdd").onchange = async (Q) => {
        const K = Array.from(Q.target.files);
        if (Q.target.value = "", !!K.length)
          try {
            if (K.length > 16 || K.reduce((ke, ve) => ke + ve.size, 0) > 44e6) throw Error("请分批添加，每批最多 16 张、总计 44 MB");
            const re = await Promise.all(K.map(Ds));
            await z(Q.target === j ? { add: re, replace: te } : { add: re });
          } catch (re) {
            O.textContent = re.message;
          }
      };
    }
    const ne = new FormData(M);
    M.onsubmit = async (O) => {
      if (O.preventDefault(), M.dataset.writing) return;
      const $ = M.querySelector(".accent");
      $.disabled = !0;
      const j = new FormData(M), A = {};
      try {
        for (const oe of [...gl, ...vl]) {
          const z = j.get(oe).trim();
          z !== ne.get(oe).trim() && (A[oe] = yl.has(oe) ? vd(z) : z);
        }
        if ("developers" in A) {
          A.dev = A.developers.join(", "), A.studio_id = null;
          const oe = A.developers[0], z = i.filter((E) => !E.id.startsWith("name-") && oe && [E.id, E.name_cn, E.name_jp, ...E.aliases || []].includes(oe));
          z.length === 1 && (A.studio_id = z[0].id);
        }
        "publishers" in A && (A.publisher = A.publishers.join(", "));
        for (const oe of Object.keys(ml)) {
          const z = "url-" + oe;
          ne.get(z) !== j.get(z) && ((A.links ??= {})[oe] = j.get(z).trim());
        }
        const T = j.get("cover"), te = await e("card", {
          action: g ? "edit" : "create",
          id: g?.id,
          expected: g?.revision,
          patch: A,
          cover: T.size ? await Ds(T) : null
        });
        r.close(), await o(!0);
        const se = l("game", te.id);
        location.hash !== se && (location.hash = se);
      } catch (T) {
        M.querySelector("output").textContent = T.message, $.disabled = !1;
      }
    }, r.showModal(), r.scrollTop = 0, c && M.querySelector(".galleryEdit")?.scrollIntoView({ block: "start" });
  }
  return hl("addCard").onclick = () => a(), a;
}
const Ns = new URLSearchParams(location.search).has("desktop"), xe = (e) => document.getElementById(e), zn = encodeURIComponent, ye = (e) => String(e ?? "").replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;"), Ze = (e, t) => (e || []).map(t).join(""), yd = (e, t) => /^https?:\/\//i.test(e) ? `<a target="_blank" rel="noopener noreferrer" class="gold" href="${ye(e)}">${ye(t)} ↗</a>` : "";
async function at(e, t) {
  const n = await fetch("/api/" + e, t ? { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(t) } : {}), s = await n.json();
  if (!n.ok) throw Error(s.error);
  return s;
}
window.onunhandledrejection = (e) => alert(e.reason.message);
async function bd(e) {
  const t = () => Promise.all("cards studios series groups meta".split(" ").map((d) => at(d)));
  let n = (await at("changes").catch(() => null))?.stamp, [s, i, l, o, r] = await t(), a = (d) => new Map(d.map((b) => [b.id, b])), g = a(s), c = a(i);
  const m = (d) => d.name_cn || d.name || d.name_jp || d.title_cn || d.id, w = (d) => c.get(d.studio_id), P = (d) => w(d) ? m(w(d)) : d.dev, L = (d, b) => "#/" + d + "/" + zn(b), I = md({ api: at, esc: ye, series: l, meta: r, studios: i, href: L, refresh: K }), M = (d, b, C) => "/" + (C ? "thumb" : "img") + "?id=" + zn(d.id) + "&f=" + zn(b) + "&v=" + zn(d.revision || n), B = (d, b = !0) => d?.assets?.cover ? `<img loading="lazy" decoding="async" alt="${ye(m(d))}" src="${M(d, b ? d.thumbs.cover : d.assets.cover, b)}">` : "", N = xe("search"), W = xe("grid"), F = xe("detail"), ne = xe("options");
  let V = "", U = "", O = "#/", $ = [], j = 0, A;
  gd(W);
  let T = [], te, se;
  function oe() {
    const d = new Set(T.filter((k) => k.checked).map((k) => JSON.stringify([k.name, k.value]))), b = r.facets;
    se = i.filter((k) => !k.id.startsWith("name-"));
    const C = { 状态: ["收藏中", "全部", "待确认"], 语言: b.langs, 平台: b.platforms, 评分: ["≥4", "≥3"], 其他: ["显示重复副本", "有 DLC", "有本地副本", "可更新", "已分组"], 类型: b.genres, 厂商: se.map((k) => k.id) };
    ne.innerHTML = Ze(Object.entries(C), ([k, _]) => `<h3>${k}</h3>` + Ze(_, (v, x) => `<label><input type="${["状态", "评分"].includes(k) ? "radio" : "checkbox"}" name="${k}" value="${ye(v)}" ${k === "状态" && !x ? "checked" : ""}>${ye(k === "厂商" ? m(c.get(v)) + " · " + c.get(v).card_count : v)}</label>`)), T = [...ne.querySelectorAll("input")], te = T[0];
    for (const k of T) d.has(JSON.stringify([k.name, k.value])) && (k.checked = !0);
  }
  oe();
  const z = (d) => d.normalize("NFKC").toLowerCase().replace(/\s+/g, ""), E = (d) => z(JSON.stringify(d)).includes(z(N.value));
  e.saveSort || (xe("sort").selectedIndex = Number(localStorage.wallSort) || 0);
  let q = Promise.resolve();
  const Q = () => document.querySelector("#editor[open],#zoom[open],.firmEditor[open],.shelf[open],.importer[open]");
  function K(d = !1) {
    const b = q.then(async () => {
      if (!d && Q()) return;
      const C = (await at("changes").catch(() => null))?.stamp;
      if (!d && (!C || C === n)) return;
      const [k, _, v, x, h] = await t();
      if (!d && Q()) return;
      s = k, i.splice(0, i.length, ..._), l.splice(0, l.length, ...v), o = x, Object.assign(r, h), g = a(s), c = a(i), n = C;
      const D = window.scrollY;
      if (oe(), ve(), window.scrollTo(0, D), F.open && A) {
        const Y = F.scrollTop, ce = j, pe = g.get(A.id);
        pe ? (p(pe), De(ce), F.scrollTop = Y) : F.close();
      }
    });
    return q = b.catch(() => {
    }), b;
  }
  const re = () => {
    document.hidden || K().catch(() => {
    });
  };
  n !== void 0 && (setInterval(re, 4e3), window.addEventListener("focus", re), document.addEventListener("visibilitychange", re), window.addEventListener("vault-changed", re), document.addEventListener("close", re, !0), window.addEventListener("vault-imported", async (d) => {
    await K(!0), d.detail && (location.hash = L("game", d.detail));
  })), xe("refresh").onclick = async () => {
    n !== void 0 && await at("refresh", {}), await K(!0);
  };
  function ke() {
    T.forEach((d) => d.checked = d === te), N.value = "", xe("sort").selectedIndex = 0, ve();
  }
  function ve() {
    const d = { studios: se, series: U ? null : l, groups: o }[V], b = a({ studio: i, series: l, group: o }[V] || []).get(U);
    if (e.firm.value = V === "studio" ? b : null, e.page.value = { route: V, title: b ? m(b) : { studios: "厂商", series: "系列", groups: "分组" }[V] || "我的收藏", list: !!d, homepage: /^https?:\/\//i.test(b?.homepage) ? b.homepage : "" }, d) {
      e.items.value = d.filter((h) => E(h)).map((h) => {
        const D = h.works || h.ids;
        return {
          id: h.id,
          title: m(h),
          url: L({ studios: "studio", series: "series", groups: "group" }[V], h.id),
          count: D.length,
          color: h.color,
          homepage: /^https?:\/\//i.test(h.homepage) ? h.homepage : null,
          roles: h.roles ? "开发 " + (h.roles.developer?.length || 0) + " · 发行 " + (h.roles.publisher?.length || 0) : h.type,
          pictures: D.map((Y) => g.get(Y)).filter((Y) => Y?.assets?.cover).slice(0, 4).map((Y) => M(Y, Y.thumbs.cover, !0))
        };
      });
      return;
    }
    const C = T.filter((h) => h.checked && h !== T[0]);
    e.filters.value = C.map((h) => ({ index: T.indexOf(h), label: h.parentNode.textContent }));
    const k = (h, D) => C.some((Y) => Y.name === h && Y.value === D), _ = (h, D) => !C.some((Y) => Y.name === h) || C.some((Y) => Y.name === h && D?.includes(Y.value));
    $ = s.filter((h) => !h.archived && (!U || (b?.works || b?.ids || []).includes(h.id)) && (k("状态", "全部") || (k("状态", "待确认") ? !["verified", "ignored"].includes(h.status) : h.status !== "ignored")) && (!h.duplicate_of || k("其他", "显示重复副本")) && E([h.id, h.title_cn, h.title_jp, h.aliases, h.dev, w(h)?.aliases, P(h), h.genres, h.publisher, h.developers, h.publishers, h.notes, h.lookup, h.clues, h.links_norm]) && _("厂商", h.companies?.map((D) => D.id) || [h.studio_id]) && _("语言", h.langs) && _("平台", h.platforms_norm) && _("类型", h.genres) && (!k("其他", "有 DLC") || h.dlcs?.length) && (!k("其他", "可更新") || h.update_available) && (!k("其他", "有本地副本") || h.copies.some((D) => D.folder_ok)) && (!k("其他", "已分组") || o.some((D) => D.ids.includes(h.id))) && (h.rating || 0) >= (k("评分", "≥4") ? 4 : k("评分", "≥3") ? 3 : 0));
    const v = [null, (h, D) => D.rating - h.rating, (h, D) => String(D.release || "").localeCompare(h.release || ""), (h, D) => m(h).localeCompare(m(D), "zh"), (h, D) => String(D.updated).localeCompare(h.updated), (h, D) => D.size_mb - h.size_mb][xe("sort").selectedIndex];
    v && $.sort(v);
    const x = (h, D = P(h)) => ({
      id: h.id,
      url: L("game", h.id),
      title: m(h),
      original: h.title_jp,
      dev: D,
      shots: (h.assets?.shots || []).map((Y) => M(h, Y, !1)),
      cover: h.assets?.cover ? M(h, h.thumbs.cover, !0) : null,
      art: h.assets?.cover ? M(h, h.assets.cover, !1) : null
    });
    e.collection.value = s.filter((h) => !h.archived && !h.duplicate_of && h.status !== "ignored").map((h) => x(h)), e.empty.value = !s.length, e.items.value = $.map((h) => x(h, V === "studio" ? [["developer", "开发"], ["publisher", "发行"]].filter(([D]) => b?.roles?.[D]?.includes(h.id)).map(([, D]) => D).join(" · ") : P(h)));
  }
  function De(d) {
    const b = A.assets?.shots || [];
    b.length && (j = (d + b.length) % b.length, xe("shot").innerHTML = `<img alt="截图 ${j + 1}" src="${M(A, b[j])}">`, xe("shotPosition").textContent = j + 1 + " / " + b.length, [...xe("film").children].forEach((C, k) => C.classList.toggle("active", k === j)), xe("film").scrollLeft = xe("film").children[j].offsetLeft - xe("film").children[0].offsetLeft);
  }
  function st() {
    xe("members").innerHTML = Ze(o, (d) => `<label><input type="checkbox" data-group="${ye(d.id)}" ${d.ids.includes(A.id) ? "checked" : ""}>${ye(d.name)}</label>`) + '<button data-op="create">＋ 新建并加入</button>';
  }
  function Ne(d, b, C) {
    const k = d.companies?.filter((_) => _.role === b && c.has(_.id)) || [];
    return k.length ? '<div class="company">' + C + "　" + Ze(k, (_) => _.id.startsWith("name-") ? `<span>${ye(m(c.get(_.id)))}</span>` : `<a href="${L("studio", _.id)}">${c.get(_.id).logo ? `<img alt="" src="data:image/png;base64,${ye(c.get(_.id).logo)}">` : ""}${ye(m(c.get(_.id)))}</a>`) + "</div>" : "";
  }
  function it(d) {
    try {
      const b = new URL(d).hostname.replace(/^www[.]/, ""), [C, k, _] = b === "store.steampowered.com" ? ["Steam", '<svg viewBox="0 0 24 24" width="20" fill="none" stroke="currentColor" stroke-width="2"><circle cx="16" cy="7" r="5"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="3.5"/><path d="M1 14l7 3m0-4 3-6m0 10 6-5"/></svg>', "steam"] : b === "dlsite.com" ? ["DLsite", "DL", "dlsite"] : b.endsWith(".itch.io") ? ["itch.io", '<svg viewBox="0 0 24 24" width="18" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 8l2-5h14l2 5M4 10v10h16V10M2 8h20M8 16l1-3h6l1 3"/></svg>', "itch"] : [b, "↗", "web"];
      return /^https?:/.test(d) ? `<a class="platform ${_}" title="${ye(b)}" href="${ye(d)}" target="_blank" rel="noopener noreferrer"><b>${k}</b>${C}</a>` : "";
    } catch {
      return "";
    }
  }
  function yt(d) {
    const b = Ze([...new Set(Object.values(d.links_norm || {}))], it);
    return b ? '<h3>作品出处</h3><div class="tools">' + b + "</div>" : "";
  }
  function Ye(d) {
    const { assets: b, thumbs: C } = A, k = b.cover ? 1 : 0, _ = (x, h, D) => ({ url: M(A, x), thumb: M(A, h, !0), label: D }), v = (b.shots || []).map((x, h) => _(x, C.shots[h], "截图 " + (h + 1)));
    k && v.unshift(_(b.cover, C.cover, "封面")), v.length && e.viewer.open(m(A), v, d ? 0 : j + k, (x) => {
      x >= k && De(x - k);
    });
  }
  let Ke;
  function p(d) {
    const b = !F.open;
    b && (Ke = { y: scrollY, link: [...W.querySelectorAll(".game")].find((h) => h.hash === location.hash) });
    const C = $.indexOf(d);
    A = d;
    const k = s.filter((h) => h !== d && (h.duplicate_of || h.id) === (d.duplicate_of || d.id)), _ = d.archived ? -1 : d.copies.findIndex((h) => h.exe_ok), v = d.series_id ? s.filter((h) => h.id !== d.id && h.series_id === d.series_id && !h.archived && !h.duplicate_of && h.status !== "ignored") : [], x = B(d, !1);
    F.innerHTML = `<div class="detailNav"><button data-close>←　返回</button>
    <span>${C >= 0 && $.length > 1 ? C + 1 + " / " + $.length : ""}</span><button id="editCard">编辑资料</button>${e.shelf() && C >= 0 ? '<button id="shelfFromDetail">全屏浏览</button>' : ""}
    ${Ns || d.can_undo ? `<details class="more"><summary aria-label="更多操作">•••</summary><div>
    ${Ns && !d.archived ? '<button id="bind">关联目录</button>' : ""}
    ${d.can_undo ? '<button data-card="undo">撤销上次修改</button>' : ""}
    </div></details>` : ""}${$.includes(d) && $.length > 1 ? '<button aria-label="上一部" data-next="-1">‹</button><button aria-label="下一部" data-next="1">›</button>' : ""}</div>
  <div class="hero ${x ? "" : "noCover"}"><div class="haze" aria-hidden="true">${x}</div>
    ${x ? '<button class="art" aria-label="放大封面">' + x + "</button>" : ""}
    <div class="identity">
    <small class="releaseMeta">${ye([d.release, d.rating != null ? "★ " + d.rating : "", d.sales != null ? "销量 " + d.sales : ""].filter(Boolean).join("　 ·　 "))}</small>
    <h1>${ye(m(d))}</h1><p>${d.title_jp !== m(d) ? ye(d.title_jp) : ""}</p>
    ${Ne(d, "developer", "开发商")}${Ne(d, "publisher", "发行商")}
    ${d.series_id ? `<a href="${L("series", d.series_id)}">查看系列 →</a>` : ""}
    <p>${Ze([...d.langs || [], ...d.genres || []], (h) => '<span class="tag">' + ye(h) + "</span>")}</p>
    <div class="tools">${_ >= 0 ? `<button class="accent" data-run="launch" data-i="${_}">▶　启动游戏</button>` : ""}
    ${d.copies.some((h) => h.folder_ok) ? `<button data-run="folder" data-i="${d.copies.findIndex((h) => h.folder_ok)}">打开目录</button>` : ""}</div>
    </div></div>
  <div class="body"><div>
  ${d.desc ? "<h3>作品简介</h3><p>" + ye(d.desc) + "</p>" : ""}
  <div class="row shotHeading"><h3>游戏画廊</h3><small id="shotPosition"></small><button id="manageShots">管理图片</button></div>
  ${d.thumbs.shots.length ? `<button id="shot" aria-label="放大截图"></button><div class="strip" id="film">${Ze(d.thumbs.shots, (h, D) => `<button data-slide="${D}"><img loading="lazy" alt="第 ${D + 1} 张" src="${M(d, h, !0)}"></button>`)}</div>` : ""}
  <p>${ye(d.notes)}</p>
  ${d.dlcs?.length ? "<h3>DLC · " + d.dlcs.length + "</h3>" : ""}
  ${Ze(d.dlcs, (h) => `<p>${h.local ? "本地已有" : h.local === !1 ? "本地未收录" : "未知"} · ${yd(h.link, h.title) || ye(h.title)}</p>`)}</div>
  <div>${yt(d)}
  ${v.length ? "<h3>同系列收藏</h3>" + Ze(v, (h) => `<a class="sibling" href="${L("game", h.id)}">${B(h)}<span>${ye(m(h))}</span></a>`) : ""}
  <h3>我的分组</h3><div id="members"></div>
  ${d.copies.length ? `<details><summary>本地副本 · ${d.copies.length}　${ye(d.version_local)}</summary>
  <p>最新 ${ye(d.version_latest || "未知")} · ${d.update_available == null ? "更新未知" : d.update_available ? "可更新" : "无更新"}</p>
  ${Ze(d.copies, (h, D) => `<article><p>${ye(h.path)}<br>${ye(h.exe || "未指定主程序")} · ${ye(h.size_mb ?? "—")} MB · ${ye(h.version || "版本未知")}</p>
  <button data-run="launch" data-i="${D}" ${h.exe_ok ? "" : "disabled"}>启动</button> <button data-run="folder" data-i="${D}" ${h.folder_ok ? "" : "disabled"}>打开目录</button><p>${h.folder_ok ? h.exe_ok ? "" : "主程序不可用" : "目录不可用"}</p></article>`)}
  </details>` : ""}
  ${k.length ? "<h3>同作品其他副本</h3>" + Ze(k, (h) => `<a href="${L("game", h.id)}">${ye(h.id)}</a>`) : ""}
  </div></div>`, e.attachWindow(F), st(), F.showModal(), De(0), F.scrollTop = 0, b && pl(Ke?.link, F);
  }
  function u() {
    const [d = "", b = ""] = location.hash.slice(2).split("/");
    if (d === "archive") {
      location.replace("#/");
      return;
    }
    const C = decodeURIComponent(b);
    if (d === "game" && g.has(C)) {
      W.children.length || ve(), xe("zoom").close(), p(g.get(C));
      return;
    }
    xe("zoom").close(), F.close(), (V !== d || U !== C) && (N.value = "", T.forEach((k) => k.checked = k === te), window.scrollTo(0, 0)), V = d, U = C, O = location.hash || "#/", ve();
  }
  F.onclose = () => {
    F.open || (location.hash.startsWith("#/game/") && history.replaceState(null, "", O), Ke && location.hash === O && (Ke.link?.focus({ preventScroll: !0 }), window.scrollTo(0, Ke.y)), Ke = null);
  }, F.addEventListener("click", (d) => {
    d.target.closest('a[href^="#/"]') && !d.target.closest("a").hash.startsWith("#/game/") && ke();
  });
  function y() {
    pl(Ke?.link, F, !0), F.close();
  }
  F.addEventListener("cancel", (d) => {
    d.preventDefault(), y();
  }), document.querySelectorAll("dialog").forEach((d) => d.addEventListener("click", (b) => {
    b.target === d && (d === F ? y() : d.close());
  })), window.onhashchange = u, N.oninput = ve, ne.onchange = ve, xe("sort").onchange = () => {
    const d = xe("sort").selectedIndex;
    e.saveSort ? e.saveSort(d) : localStorage.wallSort = String(d), ve();
  }, xe("filter").onclick = () => xe("sheet").showModal();
  async function S(d) {
    o = await at("groups", d), F.open && st(), ve();
  }
  document.onchange = async (d) => {
    const b = d.target;
    if (b.type === "color" && await S({ action: "set_color", id: b.parentNode.dataset.id, color: b.value }), b.dataset.group) try {
      await S({ action: b.checked ? "add_game" : "remove_game", id: b.dataset.group, card_id: A.id });
    } finally {
      st();
    }
  }, document.onclick = async (d) => {
    const b = d.target.closest("button");
    if (!b) return;
    const C = b.dataset;
    if ("close" in C && (b.closest("dialog") === F ? y() : b.closest("dialog").close()), "reset" in C && ke(), "index" in C && (T[C.index].checked = !1, T.some((k) => k.name === "状态" && k.checked) || (T[0].checked = !0), ve()), C.next && location.replace(L("game", $[($.indexOf(A) + Number(C.next) + $.length) % $.length].id)), (b.id === "editCard" || b.id === "manageShots") && I(A, b.id === "manageShots"), b.id === "shelfFromDetail" && (F.close(), e.shelf()?.open(A.id)), b.id === "bind" && (await at("bind", { id: A.id })).changed && await K(!0), C.card === "undo" && (await at("card", { action: C.card, id: A.id, expected: A.revision }), await K(!0)), (b.id === "shot" || b.classList.contains("art")) && Ye(b.id !== "shot"), C.slide && De(+C.slide), !(C.run === "launch" && A.status !== "verified" && !confirm(`主程序由扫描推测，请确认路径正确且文件可信。
` + A.copies[+C.i].exe)) && (C.run && await at("launch", { id: A.id, index: +C.i, action: C.run }), C.op)) {
      const k = C.op, _ = b.parentNode.dataset.id || "";
      if (k === "delete") {
        confirm("删除这个分组？游戏和名片会保留。") && await S({ action: k, id: _ });
        return;
      }
      const v = prompt("分组名称")?.trim();
      if (!v) return;
      await S({ action: k, id: _, name: v }), F.open && k === "create" && await S({ action: "add_game", id: o.at(-1).id, card_id: A.id });
    }
  }, document.onkeydown = (d) => {
    F.open && !xe("zoom").open && !xe("editor").open && ["ArrowLeft", "ArrowRight"].includes(d.key) && (d.preventDefault(), De(j + (d.key === "ArrowLeft" ? -1 : 1))), !document.querySelector("dialog[open]") && (d.key === "/" && document.activeElement !== N && (d.preventDefault(), N.focus()), d.key === "Escape" && (N.value = "", ve()));
  }, u(), Ns && await at("ready", {});
}
const _d = {
  key: 1,
  id: "frame",
  class: "frame"
}, wd = {
  "data-win": "minimize",
  "aria-label": "最小化"
}, kd = {
  "data-win": "maximize",
  "aria-label": "最大化或还原"
}, xd = {
  "data-win": "close",
  "aria-label": "关闭"
}, Cd = { "aria-label": "主导航" }, Sd = ["href", "aria-label", "title"], $d = { class: "heading" }, Md = { class: "titleLine" }, Ed = {
  key: 0,
  class: "count"
}, Td = { class: "search" }, Ad = { class: "controls" }, Ld = {
  class: "sort",
  title: "排序"
}, Pd = ["aria-pressed"], Od = {
  class: "accent",
  popovertarget: "addMenu",
  title: "添加与管理",
  "aria-label": "添加与管理"
}, Id = { id: "addCard" }, jd = { id: "refresh" }, Rd = {
  key: 0,
  class: "accent",
  "data-op": "create",
  "aria-label": "新建分组",
  title: "新建分组"
}, Fd = {
  key: 1,
  id: "chips"
}, Dd = ["data-index"], Nd = {
  key: 2,
  role: "alert"
}, Vd = ["href"], Hd = {
  key: 0,
  class: "strip"
}, Bd = ["src"], qd = ["href"], Ud = ["data-id"], Wd = ["value"], zd = ["href", "title"], Kd = { class: "box" }, Gd = {
  class: "wash",
  "aria-hidden": "true"
}, Jd = ["src"], Yd = ["src"], Xd = {
  key: 1,
  class: "placeholder"
}, Zd = { class: "gameTitle" }, Qd = { key: 0 }, ep = {
  key: 2,
  class: "welcome"
}, tp = {
  key: 1,
  "data-op": "create"
}, np = {
  key: 2,
  "data-reset": ""
}, sp = { class: "row prefsHead" }, ip = ["aria-checked"], lp = ["aria-checked"], op = { class: "help" }, rp = { class: "row" }, ap = ["disabled"], up = { role: "status" }, cp = ["value"], fp = /* @__PURE__ */ un({
  __name: "App",
  setup(e) {
    const t = /* @__PURE__ */ X(), n = /* @__PURE__ */ en(), s = /* @__PURE__ */ X(), i = /* @__PURE__ */ X(), l = /* @__PURE__ */ en({ route: "", title: "我的收藏", list: !1, homepage: "" }), o = /* @__PURE__ */ en([]), r = /* @__PURE__ */ en([]), a = /* @__PURE__ */ en([]), g = [["", "收藏", fl], ["studios", "厂商", ju], ["series", "系列", zu], ["groups", "分组", Hu]], c = { studio: "studios", group: "groups" }, m = Me(() => c[l.value.route] ?? l.value.route), w = /* @__PURE__ */ X(!1), P = /* @__PURE__ */ X(!1), L = /* @__PURE__ */ X(""), I = /* @__PURE__ */ X(), M = /* @__PURE__ */ X(!1), B = /* @__PURE__ */ X(!1), N = new URLSearchParams(location.search).has("desktop"), W = (z) => document.getElementById(z);
    async function F(z) {
      const E = await fetch("/api/window", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: z }) });
      if (!E.ok) throw Error("窗口操作失败");
      return E.json();
    }
    function ne(z) {
      if (M.value) {
        const E = W("frame").cloneNode(!0);
        E.removeAttribute("id"), z.prepend(E);
      }
    }
    function V(z) {
      B.value = z, document.documentElement.classList.toggle("masked", z);
    }
    const U = /* @__PURE__ */ X(localStorage.originalTitle === "true");
    async function O() {
      const z = !U.value;
      M.value ? await F(z ? "original" : "translated") : localStorage.originalTitle = String(z), U.value = z;
    }
    const $ = /* @__PURE__ */ X(localStorage.compactDisplay === "true"), j = /* @__PURE__ */ X(""), A = /* @__PURE__ */ X("");
    async function T(z) {
      M.value ? await F(z ? "compact" : "standard") : localStorage.compactDisplay = String(z), $.value = z;
    }
    async function te() {
      I.value?.showModal(), I.value.scrollTop = 0, A.value = "";
      try {
        const z = await fetch("/api/mcp-config");
        if (!z.ok) throw Error();
        j.value = JSON.stringify(await z.json(), null, 2);
      } catch {
        A.value = "配置读取失败，请查看 README";
      }
    }
    async function se() {
      try {
        await navigator.clipboard.writeText(j.value), A.value = "已复制";
      } catch {
        I.value?.querySelector("textarea")?.select(), A.value = "请按 Ctrl+C 复制";
      }
    }
    async function oe() {
      const z = !B.value;
      M.value ? await F(z ? "hide" : "show") : localStorage.setItem("privateDisplay", String(z)), V(z);
    }
    return hi(async () => {
      try {
        if (N)
          try {
            const K = await F("init");
            M.value = !0, W("sort").selectedIndex = Number(K.sort) || 0, $.value = !!K.compact, U.value = !!K.original, document.documentElement.classList.add("desktop"), V(K.private);
          } catch {
            V(localStorage.privateDisplay === "true");
          }
        else V(localStorage.privateDisplay === "true");
        const z = (K) => K.target instanceof Element && !!K.target.closest(".drag");
        let E = null, q = !1;
        document.addEventListener("mousedown", (K) => {
          if (!(K.button !== 0 || !z(K))) {
            if (K.detail >= 2) {
              E = null, F("maximize");
              return;
            }
            E = { x: K.screenX, y: K.screenY }, q = !1;
          }
        }), document.addEventListener("mousemove", (K) => {
          !E || q || !(K.buttons & 1) || Math.abs(K.screenX - E.x) + Math.abs(K.screenY - E.y) < 4 || (q = !0, E = null, F("start_dragging"));
        });
        const Q = () => {
          E = null, q = !1;
        };
        document.addEventListener("mouseup", Q), window.addEventListener("blur", Q), document.addEventListener("click", (K) => {
          const re = K.target.closest("[data-win]")?.dataset.win;
          re && F(re);
        }), await Mn(), await bd({
          page: l,
          firm: n,
          items: o,
          collection: r,
          empty: w,
          filters: a,
          attachWindow: ne,
          viewer: s.value,
          shelf: () => t.value,
          saveSort: M.value ? (K) => F("sort:" + K) : null
        }), P.value = !0;
      } catch (z) {
        L.value = String(z);
      }
    }), (z, E) => (R(), H(ae, null, [
      J(af, {
        ref_key: "viewer",
        ref: s
      }, null, 512),
      J(pd, {
        ref_key: "importer",
        ref: i,
        desktop: Z(N)
      }, null, 8, ["desktop"]),
      B.value ? ie("", !0) : (R(), $t(Yc, {
        key: 0,
        ref_key: "shelf",
        ref: t,
        native: M.value,
        command: F,
        items: o.value,
        original: U.value
      }, null, 8, ["native", "items", "original"])),
      M.value ? (R(), H("div", _d, [
        E[7] || (E[7] = f("div", { class: "drag" }, null, -1)),
        f("button", wd, [
          J(Z(Ku))
        ]),
        f("button", kd, [
          J(Z(ec))
        ]),
        f("button", xd, [
          J(Z(Zt))
        ])
      ])) : ie("", !0),
      f("nav", Cd, [
        E[9] || (E[9] = f("a", {
          class: "brand",
          href: "#/",
          "aria-label": "GameVault 首页",
          title: "GameVault"
        }, [
          f("b", null, "GV")
        ], -1)),
        E[10] || (E[10] = f("span", {
          class: "navRule",
          "aria-hidden": "true"
        }, null, -1)),
        (R(), H(ae, null, et(g, ([q, Q, K]) => f("a", {
          key: q,
          href: "#/" + q,
          class: Be({ active: m.value === q }),
          "aria-label": Q,
          title: Q
        }, [
          (R(), $t(sa(K))),
          f("span", null, G(Q), 1)
        ], 10, Sd)), 64)),
        J(dc),
        f("button", {
          id: "settings",
          onClick: te,
          "aria-label": "设置",
          title: "设置"
        }, [
          J(Z(Zu)),
          E[8] || (E[8] = f("span", null, "设置", -1))
        ])
      ]),
      f("main", null, [
        f("header", null, [
          f("div", $d, [
            f("div", Md, [
              f("h1", null, G(l.value.title), 1),
              P.value ? (R(), H("span", Ed, G(String(o.value.length).padStart(2, "0")), 1)) : ie("", !0)
            ])
          ]),
          f("div", Td, [
            J(Z(Xu)),
            E[11] || (E[11] = f("input", {
              type: "search",
              id: "search",
              placeholder: "搜索收藏",
              "aria-label": "搜索"
            }, null, -1)),
            E[12] || (E[12] = f("kbd", null, "/", -1))
          ]),
          kt(f("div", Ad, [
            f("label", Ld, [
              J(Z(Iu)),
              E[13] || (E[13] = f("select", {
                id: "sort",
                "aria-label": "排序"
              }, [
                f("option", null, "默认排序"),
                f("option", null, "评分最高"),
                f("option", null, "最新发售"),
                f("option", null, "名称"),
                f("option", null, "最近更新"),
                f("option", null, "体积最大")
              ], -1))
            ]),
            f("button", {
              id: "filter",
              title: "筛选",
              "aria-label": "筛选",
              class: Be({ on: a.value.length })
            }, [
              J(Z(Qu))
            ], 2),
            !B.value && o.value.length ? (R(), H("button", {
              key: 0,
              class: "shelfEntry",
              title: "全屏浏览",
              "aria-label": "全屏浏览",
              onClick: E[0] || (E[0] = (q) => t.value?.open())
            }, [
              J(Z(Bu)),
              E[14] || (E[14] = f("span", null, "全屏", -1))
            ])) : ie("", !0),
            f("button", {
              class: "density",
              title: "紧凑排列",
              "aria-label": "紧凑排列",
              "aria-pressed": $.value,
              onClick: E[1] || (E[1] = (q) => T(!$.value))
            }, [
              J(Z(qu))
            ], 8, Pd),
            f("button", Od, [
              J(Z(Rs))
            ]),
            f("div", {
              id: "addMenu",
              popover: "",
              onClick: E[3] || (E[3] = (q) => q.currentTarget.hidePopover())
            }, [
              Z(N) ? (R(), H("button", {
                key: 0,
                id: "importGames",
                onClick: E[2] || (E[2] = (q) => i.value?.open())
              }, [
                J(Z(Vo)),
                E[15] || (E[15] = he("导入游戏…", -1))
              ])) : ie("", !0),
              f("button", Id, [
                J(Z(Rs)),
                E[16] || (E[16] = he("添加作品", -1))
              ]),
              f("button", jd, [
                J(Z(Ju)),
                E[17] || (E[17] = he("刷新收藏", -1))
              ])
            ])
          ], 512), [
            [nu, !l.value.list]
          ]),
          l.value.route === "groups" ? (R(), H("button", Rd, [
            J(Z(Rs))
          ])) : ie("", !0)
        ]),
        n.value ? (R(), $t(Pc, {
          key: n.value.id,
          firm: n.value,
          title: l.value.title,
          background: B.value ? void 0 : o.value.find((q) => q.cover)?.cover
        }, null, 8, ["firm", "title", "background"])) : ie("", !0),
        !l.value.list && a.value.length ? (R(), H("div", Fd, [
          (R(!0), H(ae, null, et(a.value, (q) => (R(), H("button", {
            "data-index": q.index,
            key: q.index
          }, G(q.label) + " ×", 9, Dd))), 128)),
          E[18] || (E[18] = f("button", { "data-reset": "" }, "重置", -1))
        ])) : ie("", !0),
        L.value ? (R(), H("p", Nd, G(L.value), 1)) : ie("", !0),
        f("section", {
          id: "grid",
          class: Be({ list: l.value.list, compact: $.value && !l.value.list })
        }, [
          l.value.list ? (R(!0), H(ae, { key: 0 }, et(o.value, (q) => (R(), H("article", {
            key: q.id
          }, [
            f("a", {
              href: q.url
            }, [
              q.pictures?.length ? (R(), H("div", Hd, [
                (R(!0), H(ae, null, et(q.pictures, (Q) => (R(), H("img", {
                  src: Q,
                  loading: "lazy",
                  alt: ""
                }, null, 8, Bd))), 256))
              ])) : ie("", !0),
              f("h2", null, G(q.title), 1),
              f("small", null, G(q.count) + " 部作品　" + G(q.roles), 1)
            ], 8, Vd),
            q.homepage ? (R(), H("a", {
              key: 0,
              href: q.homepage,
              target: "_blank",
              rel: "noreferrer",
              class: "gold"
            }, "官网 ↗", 8, qd)) : ie("", !0),
            l.value.route === "groups" ? (R(), H("div", {
              key: 1,
              class: "tools",
              "data-id": q.id
            }, [
              f("input", {
                type: "color",
                "aria-label": "换色",
                value: q.color
              }, null, 8, Wd),
              E[19] || (E[19] = f("button", { "data-op": "rename" }, "重命名", -1)),
              E[20] || (E[20] = f("button", { "data-op": "delete" }, "删除", -1))
            ], 8, Ud)) : ie("", !0)
          ]))), 128)) : (R(!0), H(ae, { key: 1 }, et(o.value, (q, Q) => (R(), H("a", {
            class: "game",
            key: q.id,
            href: q.url,
            title: B.value ? void 0 : U.value && q.original || q.title
          }, [
            f("div", Kd, [
              q.cover ? (R(), H(ae, { key: 0 }, [
                f("div", Gd, [
                  f("img", {
                    src: q.cover,
                    alt: "",
                    loading: "lazy"
                  }, null, 8, Jd)
                ]),
                f("img", {
                  src: q.cover,
                  alt: "",
                  loading: "lazy",
                  decoding: "async"
                }, null, 8, Yd)
              ], 64)) : (R(), H("div", Xd, G(q.title), 1)),
              B.value ? (R(), $t(Z(cl), {
                key: 2,
                class: "veil"
              })) : ie("", !0)
            ]),
            f("div", Zd, [
              f("strong", null, G(B.value ? "藏品 " + String(Q + 1).padStart(2, "0") : U.value && q.original || q.title), 1),
              f("small", null, G(String(Q + 1).padStart(2, "0")), 1)
            ]),
            B.value ? ie("", !0) : (R(), H("span", Qd, G(q.dev), 1))
          ], 8, zd))), 128)),
          P.value && !o.value.length ? (R(), H("article", ep, [
            J(Z(fl)),
            f("h2", null, G(w.value ? "收藏第一部作品" : l.value.route === "groups" ? "还没有分组" : "没有匹配的内容"), 1),
            w.value && !l.value.list ? (R(), H(ae, { key: 0 }, [
              E[21] || (E[21] = f("p", null, "从本地游戏目录导入，或手动添加作品。", -1)),
              Z(N) ? (R(), H("button", {
                key: 0,
                class: "accent",
                onClick: E[4] || (E[4] = (q) => i.value?.open())
              }, "导入游戏")) : ie("", !0),
              f("button", {
                class: Be({ accent: !Z(N) }),
                onClick: E[5] || (E[5] = (q) => W("addCard").click())
              }, "添加作品", 2)
            ], 64)) : l.value.route === "groups" ? (R(), H("button", tp, "新建分组")) : (R(), H("button", np, "清空搜索和筛选"))
          ])) : ie("", !0)
        ], 2)
      ]),
      f("dialog", {
        ref_key: "settings",
        ref: I,
        class: "prefs"
      }, [
        f("div", sp, [
          E[22] || (E[22] = f("h2", null, "设置", -1)),
          f("button", {
            type: "button",
            onClick: E[6] || (E[6] = (q) => I.value?.close()),
            "aria-label": "关闭设置"
          }, [
            J(Z(Zt))
          ])
        ]),
        f("section", null, [
          f("button", {
            role: "switch",
            "aria-checked": U.value,
            onClick: O
          }, [
            J(Z(Wu)),
            E[23] || (E[23] = he("优先显示原名", -1)),
            E[24] || (E[24] = f("i", null, null, -1))
          ], 8, ip),
          E[27] || (E[27] = f("p", null, "收藏墙缺少原名时显示收藏标题。", -1)),
          f("button", {
            id: "privacy",
            role: "switch",
            "aria-checked": B.value,
            onClick: oe
          }, [
            J(Z(cl)),
            E[25] || (E[25] = he("隐蔽模式", -1)),
            E[26] || (E[26] = f("i", null, null, -1))
          ], 8, lp),
          E[28] || (E[28] = f("p", null, "隐藏收藏墙的封面和标题，详情仍可查看。", -1))
        ]),
        f("details", op, [
          E[37] || (E[37] = f("summary", null, "使用帮助 · GameVault 1.0", -1)),
          f("section", null, [
            E[32] || (E[32] = Ia("<h3>导入游戏</h3><p>点击收藏页右上角的 ＋ 选择「导入游戏…」。可以批量识别游戏库根目录下的文件夹，识别完成后逐个确认并补充标题、简介和封面；也可以直接选择单个游戏文件夹或 <code>.exe</code> 主程序。导入只读取游戏目录，不会写入或移动游戏文件。</p><p>列表里没有出现的游戏，可以用「添加作品」手动收藏；已有作品可在详情页「关联目录」绑定本地副本。</p><h3>浏览与快捷键</h3><ul><li><kbd>/</kbd> 搜索，<kbd>Esc</kbd> 清空搜索或关闭当前窗口。</li><li>详情页用 <kbd>←</kbd> <kbd>→</kbd> 切换画廊截图。</li><li>全屏浏览中用方向键、滚轮或拖拽切换作品，<kbd>H</kbd> 隐藏界面，<kbd>M</kbd> 静音，<kbd>Esc</kbd> 返回收藏。</li></ul><h3>接入自己的 AI 助手</h3><p>GameVault 不内置模型和聊天框。通过 MCP 把收藏交给你的 Agent，可以查找作品、补充资料、整理分组、查看内容缺口或起草公共线索。</p>", 7)),
            f("div", rp, [
              f("button", {
                disabled: !j.value,
                onClick: se
              }, "复制 MCP 配置", 8, ap),
              f("small", up, G(A.value), 1)
            ]),
            f("details", null, [
              E[29] || (E[29] = f("summary", null, "如何连接", -1)),
              E[30] || (E[30] = f("p", null, [
                he("安装 Python 3.11 或更新版本，在 GameVault 目录运行 "),
                f("code", null, "python -m pip install -r requirements.txt"),
                he("。把下面的配置合并到支持 stdio 的 MCP 客户端，必要时将 python 换成解释器绝对路径。完整字段与工具约定见目录中的 AGENT.md。")
              ], -1)),
              f("textarea", {
                readonly: "",
                "aria-label": "MCP 配置",
                value: j.value,
                rows: "7"
              }, null, 8, cp),
              E[31] || (E[31] = f("p", null, "只连接可信客户端。Agent 能读取和修改名片，资料可能发送给你选择的模型。", -1))
            ]),
            E[33] || (E[33] = f("h3", null, "备份与迁移", -1)),
            E[34] || (E[34] = f("p", null, "关闭应用和 Agent 后，复制整个 GameVault 文件夹即可保留名片、封面和分组。游戏本体和存档不在这里，需要单独备份。", -1)),
            E[35] || (E[35] = f("h3", null, "常见问题", -1)),
            E[36] || (E[36] = f("ul", null, [
              f("li", null, "导入后没有「启动游戏」按钮：没有识别到主程序。可以重新用 exe 导入，或在详情页「关联目录」里指定。"),
              f("li", null, "游戏提示目录不可用：检查游戏是否被移动，或重新关联本地目录。"),
              f("li", null, "标题、简介或封面缺失：在详情页「编辑资料」补充，或交给 Agent 用 MCP 查询后补全。")
            ], -1))
          ])
        ])
      ], 512)
    ], 64));
  }
});
Mu(fp).mount("#app");
