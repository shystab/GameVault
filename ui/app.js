// @__NO_SIDE_EFFECTS__
function Bs(e) {
  const t = /* @__PURE__ */ Object.create(null);
  for (const n of e.split(",")) t[n] = 1;
  return (n) => n in t;
}
const ye = {}, Ft = [], ut = () => {
}, Zi = () => !1, Yn = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // uppercase letter
(e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), Jn = (e) => e.startsWith("onUpdate:"), Ce = Object.assign, Vs = (e, t) => {
  const n = e.indexOf(t);
  n > -1 && e.splice(n, 1);
}, _o = Object.prototype.hasOwnProperty, ae = (e, t) => _o.call(e, t), X = Array.isArray, Tt = (e) => Jt(e) === "[object Map]", Dn = (e) => Jt(e) === "[object Set]", ri = (e) => Jt(e) === "[object Date]", te = (e) => typeof e == "function", xe = (e) => typeof e == "string", ft = (e) => typeof e == "symbol", he = (e) => e !== null && typeof e == "object", Qi = (e) => (he(e) || te(e)) && te(e.then) && te(e.catch), er = Object.prototype.toString, Jt = (e) => er.call(e), wo = (e) => Jt(e).slice(8, -1), tr = (e) => Jt(e) === "[object Object]", Ws = (e) => xe(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, rn = /* @__PURE__ */ Bs(
  // the leading comma is intentional so empty string "" is also included
  ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
), xo = 1e4, Xn = (e) => {
  let t = /* @__PURE__ */ Object.create(null), n = 0;
  return ((s) => {
    const i = t[s];
    return i !== void 0 ? i : (++n > xo && (t = /* @__PURE__ */ Object.create(null), n = 1), t[s] = e(s));
  });
}, ko = /-\w/g, De = /* @__PURE__ */ Xn((e) => e.replace(ko, (t) => t.slice(1).toUpperCase())), Co = /\B([A-Z])/g, At = /* @__PURE__ */ Xn(
  (e) => e.replace(Co, "-$1").toLowerCase()
), Zn = /* @__PURE__ */ Xn((e) => e.charAt(0).toUpperCase() + e.slice(1)), us = /* @__PURE__ */ Xn((e) => e ? `on${Zn(e)}` : ""), at = (e, t) => !Object.is(e, t), fs = (e, ...t) => {
  for (let n = 0; n < e.length; n++)
    e[n](...t);
}, nr = (e, t, n, s = !1) => {
  Object.defineProperty(e, t, {
    configurable: !0,
    enumerable: !1,
    writable: s,
    value: n
  });
}, So = (e) => {
  const t = parseFloat(e);
  return isNaN(t) ? e : t;
}, Mo = (e) => {
  const t = xe(e) ? Number(e) : NaN;
  return isNaN(t) ? e : t;
};
let oi;
const Qn = () => oi || (oi = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {});
function Gt(e) {
  if (X(e)) {
    const t = {};
    for (let n = 0; n < e.length; n++) {
      const s = e[n], i = xe(s) ? Ao(s) : Gt(s);
      if (i)
        for (const r in i)
          t[r] = i[r];
    }
    return t;
  } else if (xe(e) || he(e))
    return e;
}
const To = /;(?![^(]*\))/g, $o = /:([^]+)/, Eo = /"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;
function Ao(e) {
  const t = {};
  return e.replace(Eo, (n) => n.startsWith("/*") ? "" : n).split(To).forEach((n) => {
    if (n) {
      const s = n.split($o);
      s.length > 1 && (t[s[0].trim()] = s[1].trim());
    }
  }), t;
}
function _t(e) {
  let t = "";
  if (xe(e))
    t = e;
  else if (X(e))
    for (let n = 0; n < e.length; n++) {
      const s = _t(e[n]);
      s && (t += s + " ");
    }
  else if (he(e))
    for (const n in e)
      e[n] && (t += n + " ");
  return t.trim();
}
const Lo = "itemscope,allowfullscreen,disablepictureinpicture,disableremoteplayback,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly", Oo = /* @__PURE__ */ Bs(Lo);
function sr(e) {
  return !!e || e === "";
}
function Po(e, t, n) {
  if (e.length !== t.length) return !1;
  let s = !0;
  for (let i = 0; s && i < e.length; i++)
    s = es(e[i], t[i], n);
  return s;
}
function li(e, t, n) {
  if (e.size !== t.size) return !1;
  const s = Array.from(t), i = new Uint8Array(s.length);
  for (const r of e) {
    let o = -1;
    for (let l = 0; l < s.length; l++)
      if (!i[l] && es(r, s[l], n)) {
        o = l;
        break;
      }
    if (o < 0) return !1;
    i[o] = 1;
  }
  return !0;
}
function Ro(e, t, n) {
  let s = Tt(e), i = Tt(t);
  if (s || i || (s = Dn(e), i = Dn(t), s || i))
    return s && i ? li(e, t, n) : !1;
  const r = Object.keys(e).length, o = Object.keys(t).length;
  if (r !== o)
    return !1;
  for (const l in e) {
    const c = ae(e, l), h = ae(t, l);
    if (c && !h || !c && h || !es(e[l], t[l], n))
      return !1;
  }
  return ci(e) === ci(t);
}
function ai(e, t, n, s) {
  n || (n = [/* @__PURE__ */ new Map(), /* @__PURE__ */ new Map()]);
  const [i, r] = n;
  if (i.has(e) || r.has(t))
    return i.get(e) === t && r.get(t) === e;
  i.set(e, t), r.set(t, e);
  const o = s(e, t, n);
  return i.delete(e), r.delete(t), o;
}
function es(e, t, n) {
  if (e === t) return !0;
  let s = ri(e), i = ri(t);
  return s || i ? s && i ? e.getTime() === t.getTime() : !1 : (s = ft(e), i = ft(t), s || i ? e === t : (s = X(e), i = X(t), s || i ? s && i ? ai(e, t, n, Po) : !1 : (s = he(e), i = he(t), s || i ? !s || !i ? !1 : ai(e, t, n, Ro) : String(e) === String(t))));
}
function ci(e) {
  return Object.getPrototypeOf(e) === null && e[Symbol.toPrimitive] == null && typeof e.toString != "function" && typeof e.valueOf != "function" ? Jt(e) : String(e);
}
const ir = (e) => !!(e && e.__v_isRef === !0), ce = (e) => xe(e) ? e : e == null ? "" : X(e) || he(e) && (e.toString === er || !te(e.toString)) ? ir(e) ? ce(e.value) : JSON.stringify(e, rr, 2) : String(e), rr = (e, t) => ir(t) ? rr(e, t.value) : Tt(t) ? {
  [`Map(${t.size})`]: [...t.entries()].reduce(
    (n, [s, i], r) => (n[ds(s, r) + " =>"] = i, n),
    {}
  )
} : Dn(t) ? {
  [`Set(${t.size})`]: [...t.values()].map((n) => ds(n))
} : ft(t) ? ds(t) : he(t) && !X(t) && !tr(t) ? String(t) : t, ds = (e, t = "") => {
  var n;
  return (
    // Symbol.description in es2019+ so we need to cast here to pass
    // the lib: es2016 check
    ft(e) ? `Symbol(${(n = e.description) != null ? n : t})` : e
  );
};
let Me;
class or {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t = !1) {
    this.detached = t, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this._warnOnRun = !0, this.__v_skip = !0, !t && Me && (Me.active ? (this.parent = Me, this.index = (Me.scopes || (Me.scopes = [])).push(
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
      const n = Me;
      try {
        return Me = this, t();
      } finally {
        Me = n;
      }
    }
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  on() {
    ++this._on === 1 && (this.prevScope = Me, Me = this);
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  off() {
    if (this._on > 0 && --this._on === 0) {
      if (Me === this)
        Me = this.prevScope;
      else {
        let t = Me;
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
function lr() {
  return Me;
}
function Io(e, t = !1) {
  Me && (Me.active ? Me.cleanups.push(e) : e());
}
let _e;
const hs = /* @__PURE__ */ new WeakSet();
class ar {
  constructor(t) {
    this.fn = t, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, Me && (Me.active ? Me.effects.push(this) : this.flags &= -2);
  }
  pause() {
    this.flags |= 64;
  }
  resume() {
    this.flags & 64 && (this.flags &= -65, hs.has(this) && (hs.delete(this), this.trigger()));
  }
  /**
   * @internal
   */
  notify() {
    this.flags & 2 && !(this.flags & 32) || this.flags & 8 || ur(this);
  }
  run() {
    if (!(this.flags & 1))
      return this.fn();
    this.flags |= 2, ui(this), fr(this);
    const t = _e, n = Ze;
    _e = this, Ze = !0;
    try {
      return this.fn();
    } finally {
      dr(this), _e = t, Ze = n, this.flags &= -3;
    }
  }
  stop() {
    if (this.flags & 1) {
      for (let t = this.deps; t; t = t.nextDep)
        Us(t);
      this.deps = this.depsTail = void 0, ui(this), this.onStop && this.onStop(), this.flags &= -2;
    }
  }
  trigger() {
    this.flags & 64 ? hs.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
  }
  /**
   * @internal
   */
  runIfDirty() {
    Ms(this) && this.run();
  }
  get dirty() {
    return Ms(this);
  }
}
let cr = 0, on, ln;
function ur(e, t = !1) {
  if (e.flags |= 8, t) {
    e.next = ln, ln = e;
    return;
  }
  e.next = on, on = e;
}
function qs() {
  cr++;
}
function Ks() {
  if (--cr > 0)
    return;
  if (ln) {
    let t = ln;
    for (ln = void 0; t; ) {
      const n = t.next;
      t.next = void 0, t.flags &= -9, t = n;
    }
  }
  let e;
  for (; on; ) {
    let t = on;
    for (on = void 0; t; ) {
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
function fr(e) {
  for (let t = e.deps; t; t = t.nextDep)
    t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function dr(e) {
  let t, n = e.depsTail, s = n;
  for (; s; ) {
    const i = s.prevDep;
    s.version === -1 ? (s === n && (n = i), Us(s), jo(s)) : t = s, s.dep.activeLink = s.prevActiveLink, s.prevActiveLink = void 0, s = i;
  }
  e.deps = t, e.depsTail = n;
}
function Ms(e) {
  for (let t = e.deps; t; t = t.nextDep)
    if (t.dep.version !== t.version || t.dep.computed && (hr(t.dep.computed) || t.dep.version !== t.version))
      return !0;
  return !!e._dirty;
}
function hr(e) {
  if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === hn) || (e.globalVersion = hn, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !Ms(e))))
    return;
  e.flags |= 2;
  const t = e.dep, n = _e, s = Ze;
  _e = e, Ze = !0;
  try {
    fr(e);
    const i = e.fn(e._value);
    (t.version === 0 || at(i, e._value)) && (e.flags |= 128, e._value = i, t.version++);
  } catch (i) {
    throw t.version++, i;
  } finally {
    _e = n, Ze = s, dr(e), e.flags &= -3;
  }
}
function Us(e, t = !1) {
  const { dep: n, prevSub: s, nextSub: i } = e;
  if (s && (s.nextSub = i, e.prevSub = void 0), i && (i.prevSub = s, e.nextSub = void 0), n.subs === e && (n.subs = s, !s && n.computed)) {
    n.computed.flags &= -5;
    for (let r = n.computed.deps; r; r = r.nextDep)
      Us(r, !0);
  }
  !t && !--n.sc && n.map && n.map.delete(n.key);
}
function jo(e) {
  const { prevDep: t, nextDep: n } = e;
  t && (t.nextDep = n, e.prevDep = void 0), n && (n.prevDep = t, e.nextDep = void 0);
}
let Ze = !0;
const pr = [];
function dt() {
  pr.push(Ze), Ze = !1;
}
function ht() {
  const e = pr.pop();
  Ze = e === void 0 ? !0 : e;
}
function ui(e) {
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
let hn = 0;
class Do {
  constructor(t, n) {
    this.sub = t, this.dep = n, this.version = n.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
  }
}
class zs {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t) {
    this.computed = t, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
  }
  track(t) {
    if (!_e || !Ze || _e === this.computed)
      return;
    let n = this.activeLink;
    if (n === void 0 || n.sub !== _e)
      n = this.activeLink = new Do(_e, this), _e.deps ? (n.prevDep = _e.depsTail, _e.depsTail.nextDep = n, _e.depsTail = n) : _e.deps = _e.depsTail = n, gr(n);
    else if (n.version === -1 && (n.version = this.version, n.nextDep)) {
      const s = n.nextDep;
      s.prevDep = n.prevDep, n.prevDep && (n.prevDep.nextDep = s), n.prevDep = _e.depsTail, n.nextDep = void 0, _e.depsTail.nextDep = n, _e.depsTail = n, _e.deps === n && (_e.deps = s);
    }
    return n;
  }
  trigger(t) {
    this.version++, hn++, this.notify(t);
  }
  notify(t) {
    qs();
    try {
      for (let n = this.subs; n; n = n.prevSub)
        n.sub.notify() && n.sub.dep.notify();
    } finally {
      Ks();
    }
  }
}
function gr(e) {
  if (e.dep.sc++, e.sub.flags & 4) {
    const t = e.dep.computed;
    if (t && !e.dep.subs) {
      t.flags |= 20;
      for (let s = t.deps; s; s = s.nextDep)
        gr(s);
    }
    const n = e.dep.subs;
    n !== e && (e.prevSub = n, n && (n.nextSub = e)), e.dep.subs = e;
  }
}
const Ts = /* @__PURE__ */ new WeakMap(), Ht = /* @__PURE__ */ Symbol(
  ""
), $s = /* @__PURE__ */ Symbol(
  ""
), Yt = /* @__PURE__ */ Symbol(
  ""
);
function Ae(e, t, n) {
  if (Ze && _e) {
    let s = Ts.get(e);
    s || Ts.set(e, s = /* @__PURE__ */ new Map());
    let i = s.get(n);
    i || (s.set(n, i = new zs()), i.map = s, i.key = n), i.track();
  }
}
function bt(e, t, n, s, i, r) {
  const o = Ts.get(e);
  if (!o) {
    hn++;
    return;
  }
  const l = (c) => {
    c && c.trigger();
  };
  if (qs(), t === "clear")
    o.forEach(l);
  else {
    const c = X(e), h = c && Ws(n);
    if (c && n === "length") {
      const f = Number(s);
      o.forEach((p, y) => {
        (y === "length" || y === Yt || !ft(y) && y >= f) && l(p);
      });
    } else
      switch ((n !== void 0 || o.has(void 0)) && l(o.get(n)), h && l(o.get(Yt)), t) {
        case "add":
          c ? h && l(o.get("length")) : (l(o.get(Ht)), Tt(e) && l(o.get($s)));
          break;
        case "delete":
          c || (l(o.get(Ht)), Tt(e) && l(o.get($s)));
          break;
        case "set":
          Tt(e) && l(o.get(Ht));
          break;
      }
  }
  Ks();
}
function qt(e) {
  const t = /* @__PURE__ */ le(e);
  return t === e || (Ae(t, "iterate", Yt), /* @__PURE__ */ qe(e)) ? t : /* @__PURE__ */ Qe(e) ? /* @__PURE__ */ wt(e) ? t.map((n) => $t(Ke(n))) : t.map($t) : t.map(Ke);
}
function ts(e) {
  return Ae(e = /* @__PURE__ */ le(e), "iterate", Yt), e;
}
const Fo = (e) => $t(Ke(e));
function yt(e) {
  return /* @__PURE__ */ Qe(e) ? /* @__PURE__ */ wt(e) ? Fo : $t : Ke;
}
const Ho = {
  __proto__: null,
  [Symbol.iterator]() {
    return ps(this, Symbol.iterator, yt(this));
  },
  concat(...e) {
    return qt(this).concat(
      ...e.map((t) => X(t) ? qt(t) : t)
    );
  },
  entries() {
    const e = yt(this);
    return ps(this, "entries", (t) => (t[1] = e(t[1]), t));
  },
  every(e, t) {
    return gt(this, "every", e, t, void 0, arguments);
  },
  filter(e, t) {
    return gt(
      this,
      "filter",
      e,
      t,
      (n) => n.map(yt(this)),
      arguments
    );
  },
  find(e, t) {
    return gt(
      this,
      "find",
      e,
      t,
      // only the found item is wrapped, so read the flags only then
      (n) => yt(this)(n),
      arguments
    );
  },
  findIndex(e, t) {
    return gt(this, "findIndex", e, t, void 0, arguments);
  },
  findLast(e, t) {
    return gt(
      this,
      "findLast",
      e,
      t,
      // only the found item is wrapped, so read the flags only then
      (n) => yt(this)(n),
      arguments
    );
  },
  findLastIndex(e, t) {
    return gt(this, "findLastIndex", e, t, void 0, arguments);
  },
  // flat, flatMap could benefit from ARRAY_ITERATE but are not straight-forward to implement
  forEach(e, t) {
    return gt(this, "forEach", e, t, void 0, arguments);
  },
  includes(...e) {
    return gs(this, "includes", e);
  },
  indexOf(...e) {
    return gs(this, "indexOf", e);
  },
  join(e) {
    return qt(this).join(e);
  },
  // keys() iterator only reads `length`, no optimization required
  lastIndexOf(...e) {
    return gs(this, "lastIndexOf", e);
  },
  map(e, t) {
    return gt(this, "map", e, t, void 0, arguments);
  },
  pop() {
    return Xt(this, "pop");
  },
  push(...e) {
    return Xt(this, "push", e);
  },
  reduce(e, ...t) {
    return di(this, "reduce", e, t);
  },
  reduceRight(e, ...t) {
    return di(this, "reduceRight", e, t);
  },
  shift() {
    return Xt(this, "shift");
  },
  // slice could use ARRAY_ITERATE but also seems to beg for range tracking
  some(e, t) {
    return gt(this, "some", e, t, void 0, arguments);
  },
  splice(...e) {
    return Xt(this, "splice", e);
  },
  toReversed() {
    return qt(this).toReversed();
  },
  toSorted(e) {
    return qt(this).toSorted(e);
  },
  toSpliced(...e) {
    return qt(this).toSpliced(...e);
  },
  unshift(...e) {
    return Xt(this, "unshift", e);
  },
  values() {
    return ps(this, "values", yt(this));
  }
};
function ps(e, t, n) {
  const s = ts(e), i = s[t], r = i.call(s);
  if (s !== e && !/* @__PURE__ */ qe(e)) {
    if (r[Symbol.toStringTag] === "Array Iterator") {
      const o = Object.create(Object.getPrototypeOf(r));
      return o.next = () => fi(r.next(), n), i !== mr[t] && Object.defineProperties(o, {
        return: {
          get() {
            const l = r.return;
            return typeof l == "function" ? l.bind(r) : l;
          }
        },
        throw: {
          get() {
            const l = r.throw;
            return typeof l == "function" ? l.bind(r) : l;
          }
        }
      }), o;
    }
    r._next = r.next, r.next = () => fi(r._next(), n);
  }
  return r;
}
function fi(e, t) {
  return e.done || (e.value = t(e.value)), e;
}
const mr = Array.prototype;
function gt(e, t, n, s, i, r) {
  const o = ts(e), l = o !== e && !/* @__PURE__ */ qe(e), c = o[t];
  if (c !== mr[t]) {
    const p = c.apply(e, r);
    return l ? Ke(p) : p;
  }
  let h = n;
  if (o !== e)
    if (l) {
      const p = yt(e);
      h = function(y, E) {
        return n.call(this, p(y), E, e);
      };
    } else n.length > 2 && (h = function(p, y) {
      return n.call(this, p, y, e);
    });
  const f = c.call(o, h, s);
  return l && i ? i(f) : f;
}
function di(e, t, n, s) {
  const i = ts(e), r = i !== e && !/* @__PURE__ */ qe(e);
  let o = n, l = !1;
  if (i !== e)
    if (r) {
      const h = yt(e);
      l = s.length === 0, o = function(f, p, y) {
        return l && (l = !1, f = h(f)), n.call(this, f, h(p), y, e);
      };
    } else n.length > 3 && (o = function(h, f, p) {
      return n.call(this, h, f, p, e);
    });
  const c = i[t](o, ...s);
  return l ? yt(e)(c) : c;
}
function gs(e, t, n) {
  const s = /* @__PURE__ */ le(e);
  Ae(s, "iterate", Yt);
  const i = s[t](...n);
  return (i === -1 || i === !1) && /* @__PURE__ */ Xs(n[0]) ? (n[0] = /* @__PURE__ */ le(n[0]), s[t](...n)) : i;
}
function Xt(e, t, n = []) {
  dt(), qs();
  const s = (/* @__PURE__ */ le(e))[t].apply(e, n);
  return Ks(), ht(), s;
}
const No = /* @__PURE__ */ Bs("__proto__,__v_isRef,__isVue"), vr = /* @__PURE__ */ new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(ft)
);
function Bo(e) {
  ft(e) || (e = String(e));
  const t = /* @__PURE__ */ le(this);
  return Ae(t, "has", e), t.hasOwnProperty(e);
}
class yr {
  constructor(t = !1, n = !1) {
    this._isReadonly = t, this._isShallow = n;
  }
  get(t, n, s) {
    if (n === "__v_skip") return t.__v_skip;
    const i = this._isReadonly, r = this._isShallow;
    if (n === "__v_isReactive")
      return !i;
    if (n === "__v_isReadonly")
      return i;
    if (n === "__v_isShallow")
      return r;
    if (n === "__v_raw")
      return s === (i ? r ? Xo : xr : r ? wr : _r).get(t) || // receiver is not the reactive proxy, but has the same prototype
      // this means the receiver is a user proxy of the reactive proxy
      Object.getPrototypeOf(t) === Object.getPrototypeOf(s) ? t : void 0;
    const o = X(t);
    if (!i) {
      let c;
      if (o && (c = Ho[n]))
        return c;
      if (n === "hasOwnProperty")
        return Bo;
    }
    const l = Reflect.get(
      t,
      n,
      // if this is a proxy wrapping a ref, return methods using the raw ref
      // as receiver so that we don't have to call `toRaw` on the ref in all
      // its class methods
      /* @__PURE__ */ $e(t) ? t : s
    );
    if ((ft(n) ? vr.has(n) : No(n)) || (i || Ae(t, "get", n), r))
      return l;
    if (/* @__PURE__ */ $e(l)) {
      const c = o && Ws(n) ? l : l.value;
      return i && he(c) ? /* @__PURE__ */ As(c) : c;
    }
    return he(l) ? i ? /* @__PURE__ */ As(l) : /* @__PURE__ */ Ys(l) : l;
  }
}
class br extends yr {
  constructor(t = !1) {
    super(!1, t);
  }
  set(t, n, s, i) {
    let r = t[n];
    const o = X(t) && Ws(n);
    if (!this._isShallow) {
      const h = /* @__PURE__ */ Qe(r);
      if (!/* @__PURE__ */ qe(s) && !/* @__PURE__ */ Qe(s) && (r = /* @__PURE__ */ le(r), s = /* @__PURE__ */ le(s)), !o && /* @__PURE__ */ $e(r) && !/* @__PURE__ */ $e(s))
        return h || (r.value = s), !0;
    }
    const l = o ? Number(n) < t.length : ae(t, n), c = Reflect.set(
      t,
      n,
      s,
      /* @__PURE__ */ $e(t) ? t : i
    );
    return t === /* @__PURE__ */ le(i) && c && (l ? at(s, r) && bt(t, "set", n, s) : bt(t, "add", n, s)), c;
  }
  deleteProperty(t, n) {
    const s = ae(t, n);
    t[n];
    const i = Reflect.deleteProperty(t, n);
    return i && s && bt(t, "delete", n, void 0), i;
  }
  has(t, n) {
    const s = Reflect.has(t, n);
    return (!ft(n) || !vr.has(n)) && Ae(t, "has", n), s;
  }
  ownKeys(t) {
    return Ae(
      t,
      "iterate",
      X(t) ? "length" : Ht
    ), Reflect.ownKeys(t);
  }
}
class Vo extends yr {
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
const Wo = /* @__PURE__ */ new br(), qo = /* @__PURE__ */ new Vo(), Ko = /* @__PURE__ */ new br(!0);
const Es = (e) => e, Mn = (e) => Reflect.getPrototypeOf(e);
function Uo(e, t, n) {
  return function(...s) {
    const i = this.__v_raw, r = /* @__PURE__ */ le(i), o = Tt(r), l = e === "entries" || e === Symbol.iterator && o, c = e === "keys" && o, h = i[e](...s), f = n ? Es : t ? $t : Ke;
    return !t && Ae(
      r,
      "iterate",
      c ? $s : Ht
    ), Ce(
      // inheriting all iterator properties
      Object.create(h),
      {
        // iterator protocol
        next() {
          const { value: p, done: y } = h.next();
          return y ? { value: p, done: y } : {
            value: l ? [f(p[0]), f(p[1])] : f(p),
            done: y
          };
        }
      }
    );
  };
}
function Tn(e) {
  return function(...t) {
    return e === "delete" ? !1 : e === "clear" ? void 0 : this;
  };
}
function zo(e, t) {
  const n = {
    get(i) {
      const r = this.__v_raw, o = /* @__PURE__ */ le(r), l = /* @__PURE__ */ le(i);
      e || (at(i, l) && Ae(o, "get", i), Ae(o, "get", l));
      const { has: c } = Mn(o), h = t ? Es : e ? $t : Ke;
      if (c.call(o, i))
        return h(r.get(i));
      if (c.call(o, l))
        return h(r.get(l));
      r !== o && r.get(i);
    },
    get size() {
      const i = this.__v_raw;
      return !e && Ae(/* @__PURE__ */ le(i), "iterate", Ht), i.size;
    },
    has(i) {
      const r = this.__v_raw, o = /* @__PURE__ */ le(r), l = /* @__PURE__ */ le(i);
      return e || (at(i, l) && Ae(o, "has", i), Ae(o, "has", l)), i === l ? r.has(i) : r.has(i) || r.has(l);
    },
    forEach(i, r) {
      const o = this, l = o.__v_raw, c = /* @__PURE__ */ le(l), h = t ? Es : e ? $t : Ke;
      return !e && Ae(c, "iterate", Ht), l.forEach((f, p) => i.call(r, h(f), h(p), o));
    }
  };
  return Ce(
    n,
    e ? {
      add: Tn("add"),
      set: Tn("set"),
      delete: Tn("delete"),
      clear: Tn("clear")
    } : {
      add(i) {
        const r = /* @__PURE__ */ le(this), o = Mn(r), l = /* @__PURE__ */ le(i), c = !t && !/* @__PURE__ */ qe(i) && !/* @__PURE__ */ Qe(i) ? l : i;
        return o.has.call(r, c) || at(i, c) && o.has.call(r, i) || at(l, c) && o.has.call(r, l) || (r.add(c), bt(r, "add", c, c)), this;
      },
      set(i, r) {
        !t && !/* @__PURE__ */ qe(r) && !/* @__PURE__ */ Qe(r) && (r = /* @__PURE__ */ le(r));
        const o = /* @__PURE__ */ le(this), { has: l, get: c } = Mn(o);
        let h = l.call(o, i);
        h || (i = /* @__PURE__ */ le(i), h = l.call(o, i));
        const f = c.call(o, i);
        return o.set(i, r), h ? at(r, f) && bt(o, "set", i, r) : bt(o, "add", i, r), this;
      },
      delete(i) {
        const r = /* @__PURE__ */ le(this), { has: o, get: l } = Mn(r);
        let c = o.call(r, i);
        c || (i = /* @__PURE__ */ le(i), c = o.call(r, i)), l && l.call(r, i);
        const h = r.delete(i);
        return c && bt(r, "delete", i, void 0), h;
      },
      clear() {
        const i = /* @__PURE__ */ le(this), r = i.size !== 0, o = i.clear();
        return r && bt(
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
    n[i] = Uo(i, e, t);
  }), n;
}
function Gs(e, t) {
  const n = zo(e, t);
  return (s, i, r) => i === "__v_isReactive" ? !e : i === "__v_isReadonly" ? e : i === "__v_isShallow" ? t : i === "__v_raw" ? s : Reflect.get(
    ae(n, i) && i in s ? n : s,
    i,
    r
  );
}
const Go = {
  get: /* @__PURE__ */ Gs(!1, !1)
}, Yo = {
  get: /* @__PURE__ */ Gs(!1, !0)
}, Jo = {
  get: /* @__PURE__ */ Gs(!0, !1)
};
const _r = /* @__PURE__ */ new WeakMap(), wr = /* @__PURE__ */ new WeakMap(), xr = /* @__PURE__ */ new WeakMap(), Xo = /* @__PURE__ */ new WeakMap();
function Zo(e) {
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
function Ys(e) {
  return /* @__PURE__ */ Qe(e) ? e : Js(
    e,
    !1,
    Wo,
    Go,
    _r
  );
}
// @__NO_SIDE_EFFECTS__
function Qo(e) {
  return Js(
    e,
    !1,
    Ko,
    Yo,
    wr
  );
}
// @__NO_SIDE_EFFECTS__
function As(e) {
  return Js(
    e,
    !0,
    qo,
    Jo,
    xr
  );
}
function Js(e, t, n, s, i) {
  if (!he(e) || e.__v_raw && !(t && e.__v_isReactive) || e.__v_skip || !Object.isExtensible(e))
    return e;
  const r = i.get(e);
  if (r)
    return r;
  const o = Zo(wo(e));
  if (o === 0)
    return e;
  const l = new Proxy(
    e,
    o === 2 ? s : n
  );
  return i.set(e, l), l;
}
// @__NO_SIDE_EFFECTS__
function wt(e) {
  return /* @__PURE__ */ Qe(e) ? /* @__PURE__ */ wt(e.__v_raw) : !!(e && e.__v_isReactive);
}
// @__NO_SIDE_EFFECTS__
function Qe(e) {
  return !!(e && e.__v_isReadonly);
}
// @__NO_SIDE_EFFECTS__
function qe(e) {
  return !!(e && e.__v_isShallow);
}
// @__NO_SIDE_EFFECTS__
function Xs(e) {
  return e ? !!e.__v_raw : !1;
}
// @__NO_SIDE_EFFECTS__
function le(e) {
  const t = e && e.__v_raw;
  return t ? /* @__PURE__ */ le(t) : e;
}
function el(e) {
  return !ae(e, "__v_skip") && Object.isExtensible(e) && nr(e, "__v_skip", !0), e;
}
const Ke = (e) => he(e) ? /* @__PURE__ */ Ys(e) : e, $t = (e) => he(e) ? /* @__PURE__ */ As(e) : e;
// @__NO_SIDE_EFFECTS__
function $e(e) {
  return e ? e.__v_isRef === !0 : !1;
}
// @__NO_SIDE_EFFECTS__
function ie(e) {
  return kr(e, !1);
}
// @__NO_SIDE_EFFECTS__
function Kt(e) {
  return kr(e, !0);
}
function kr(e, t) {
  return /* @__PURE__ */ $e(e) ? e : new tl(e, t);
}
class tl {
  constructor(t, n) {
    this.dep = new zs(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = n ? t : /* @__PURE__ */ le(t), this._value = n ? t : Ke(t), this.__v_isShallow = n;
  }
  get value() {
    return this.dep.track(), this._value;
  }
  set value(t) {
    const n = this._rawValue, s = this.__v_isShallow || /* @__PURE__ */ qe(t) || /* @__PURE__ */ Qe(t);
    t = s ? t : /* @__PURE__ */ le(t), at(t, n) && (this._rawValue = t, this._value = s ? t : Ke(t), this.dep.trigger());
  }
}
function se(e) {
  return /* @__PURE__ */ $e(e) ? e.value : e;
}
const nl = {
  get: (e, t, n) => t === "__v_raw" ? e : se(Reflect.get(e, t, n)),
  set: (e, t, n, s) => {
    const i = e[t];
    return /* @__PURE__ */ $e(i) && !/* @__PURE__ */ $e(n) ? (i.value = n, !0) : Reflect.set(e, t, n, s);
  }
};
function Cr(e) {
  return /* @__PURE__ */ wt(e) ? e : new Proxy(e, nl);
}
class sl {
  constructor(t, n, s) {
    this.fn = t, this.setter = n, this._value = void 0, this.dep = new zs(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = hn - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !n, this.isSSR = s;
  }
  /**
   * @internal
   */
  notify() {
    if (this.flags |= 16, !(this.flags & 8) && // avoid infinite self recursion
    _e !== this)
      return ur(this, !0), !0;
  }
  get value() {
    const t = this.dep.track();
    return hr(this), t && (t.version = this.dep.version), this._value;
  }
  set value(t) {
    this.setter && this.setter(t);
  }
}
// @__NO_SIDE_EFFECTS__
function il(e, t, n = !1) {
  let s, i;
  return te(e) ? s = e : (s = e.get, i = e.set), new sl(s, i, n);
}
const $n = {}, Fn = /* @__PURE__ */ new WeakMap();
let It;
function rl(e, t = !1, n = It) {
  if (n) {
    let s = Fn.get(n);
    s || Fn.set(n, s = []), s.push(e);
  }
}
function ol(e, t, n = ye) {
  const { immediate: s, deep: i, once: r, scheduler: o, augmentJob: l, call: c, onStop: h } = n, f = (I) => i ? I : /* @__PURE__ */ qe(I) || i === !1 || i === 0 ? it(I, 1) : it(I);
  let p, y, E, C, A = !1, L = !1;
  if (/* @__PURE__ */ $e(e) ? (y = () => e.value, A = /* @__PURE__ */ qe(e)) : /* @__PURE__ */ wt(e) ? (y = () => f(e), A = !0) : X(e) ? (L = !0, A = e.some((I) => /* @__PURE__ */ wt(I) || /* @__PURE__ */ qe(I)), y = () => e.map((I) => {
    if (/* @__PURE__ */ $e(I))
      return I.value;
    if (/* @__PURE__ */ wt(I))
      return f(I);
    if (te(I))
      return c ? c(I, 2) : I();
  })) : te(e) ? t ? y = c ? () => c(e, 2) : e : y = () => {
    if (E) {
      dt();
      try {
        E();
      } finally {
        ht();
      }
    }
    const I = It;
    It = p;
    try {
      return c ? c(e, 3, [C]) : e(C);
    } finally {
      It = I;
    }
  } : y = ut, t && i) {
    const I = y, V = i === !0 ? 1 / 0 : i;
    y = () => it(I(), L ? V + 1 : V);
  }
  const U = lr(), P = () => {
    p.stop(), U && U.active && Vs(U.effects, p);
  };
  let W = !1;
  if (r && t) {
    const I = t;
    t = (...V) => {
      W = !0;
      try {
        return I(...V);
      } finally {
        P();
      }
    };
  }
  let T = L ? new Array(e.length).fill($n) : $n;
  const K = (I) => {
    if (!(W || !(p.flags & 1) || !p.dirty && !I))
      if (t) {
        const V = p.run();
        if (I || i || A || (L ? V.some((j, O) => at(j, T[O])) : at(V, T))) {
          const j = It;
          dt();
          try {
            E && E(), It = p;
            const O = [
              V,
              // pass undefined as the old value when it's changed for the first time
              T === $n ? void 0 : L && T[0] === $n ? [] : T,
              C
            ];
            T = V, c ? c(t, 3, O) : (
              // @ts-expect-error
              t(...O)
            );
          } finally {
            It = j, ht();
          }
        }
      } else
        p.run();
  };
  return l && l(K), p = new ar(y), p.scheduler = o ? () => o(K, !1) : K, C = (I) => rl(I, !1, p), E = p.onStop = () => {
    const I = Fn.get(p);
    if (I) {
      if (c)
        c(I, 4);
      else
        for (const V of I) V();
      Fn.delete(p);
    }
  }, h && (p.onStop = () => {
    E(), h();
  }), t ? s ? K(!0) : T = p.run() : o ? o(K.bind(null, !0), !0) : p.run(), P.pause = p.pause.bind(p), P.resume = p.resume.bind(p), P.stop = P, P;
}
function it(e, t = 1 / 0, n) {
  if (t <= 0 || !he(e) || e.__v_skip || (n = n || /* @__PURE__ */ new Map(), (n.get(e) || 0) >= t))
    return e;
  if (n.set(e, t), t--, /* @__PURE__ */ $e(e))
    it(e.value, t, n);
  else if (X(e))
    if (/* @__PURE__ */ wt(e) && !/* @__PURE__ */ Qe(e) && !/* @__PURE__ */ qe(e)) {
      const s = /* @__PURE__ */ le(e);
      Ae(s, "iterate", Yt);
      for (let i = 0; i < s.length; i++) {
        const r = s[i];
        it(/* @__PURE__ */ $e(r) ? r : Ke(r), t, n);
      }
    } else
      for (let s = 0; s < e.length; s++)
        it(e[s], t, n);
  else if (Dn(e) || Tt(e))
    e.forEach((s) => {
      it(s, t, n);
    });
  else if (tr(e)) {
    for (const i in e)
      it(e[i], t, n);
    const s = /* @__PURE__ */ le(e);
    for (const i of Object.getOwnPropertySymbols(s))
      Object.prototype.propertyIsEnumerable.call(s, i) && it(e[i], t, n);
  }
  return e;
}
function Cn(e, t, n, s) {
  try {
    return s ? e(...s) : e();
  } catch (i) {
    ns(i, t, n);
  }
}
function ze(e, t, n, s) {
  if (te(e)) {
    const i = Cn(e, t, n, s);
    return i && Qi(i) && i.catch((r) => {
      ns(r, t, n, void 0, !0);
    }), i;
  }
  if (X(e)) {
    const i = [];
    for (let r = 0; r < e.length; r++)
      i.push(ze(e[r], t, n, s));
    return i;
  }
}
function ns(e, t, n, s = !0, i = !1) {
  const r = t ? t.vnode : null, { errorHandler: o, throwUnhandledErrorInProduction: l } = t && t.appContext.config || ye;
  if (t) {
    let c = t.parent;
    const h = t.proxy, f = `https://vuejs.org/error-reference/#runtime-${n}`;
    for (; c; ) {
      const p = c.ec;
      if (p && !c.isUnmounted && // Async failures may outlive stopped scopes whose unmount effects
      // are deferred or discarded by Suspense.
      (!i || c.scope.active)) {
        for (let y = 0; y < p.length; y++)
          if (p[y](e, h, f) === !1)
            return;
      }
      c = c.parent;
    }
    if (o) {
      dt(), Cn(o, null, 10, [
        e,
        h,
        f
      ]), ht();
      return;
    }
  }
  ll(e, n, r, s, l);
}
function ll(e, t, n, s = !0, i = !1) {
  if (i)
    throw e;
  console.error(e);
}
const je = [];
let Je = -1;
const rt = [];
let St = null, Ut = 0;
const Sr = /* @__PURE__ */ Promise.resolve();
let Hn = null;
function pn(e) {
  const t = Hn || Sr;
  return e ? t.then(this ? e.bind(this) : e) : t;
}
function al(e) {
  let t = Je + 1, n = je.length;
  for (; t < n; ) {
    const s = t + n >>> 1, i = je[s], r = gn(i);
    r < e || r === e && i.flags & 2 ? t = s + 1 : n = s;
  }
  return t;
}
function ss(e) {
  if (!(e.flags & 1)) {
    const t = gn(e), n = je[je.length - 1];
    !n || // fast path when the job id is larger than the tail
    !(e.flags & 2) && t >= gn(n) ? je.push(e) : je.splice(al(t), 0, e), e.flags |= 1, Mr();
  }
}
function Mr() {
  Hn || (Hn = Sr.then(Er));
}
function cl(e) {
  if (!X(e))
    St && e.id === -1 ? St.splice(Ut + 1, 0, e) : e.flags & 1 || (rt.push(e), e.flags |= 1);
  else
    for (let t = 0; t < e.length; t++)
      rt.push(e[t]);
  Mr();
}
function Tr(e, t, n, s = Je + 1) {
  for (; s < je.length; s++) {
    const i = je[s];
    if (i && i.flags & 2) {
      if (e && i.id !== e.uid || t !== void 0 && !(i.id >= t))
        continue;
      je.splice(s, 1), s = e ? s - 1 : Je, i.flags & 4 && (i.flags &= -2), i(), i.flags & 4 || (i.flags &= -2);
    }
  }
}
function $r(e, t, n = 0) {
  if (rt.length) {
    let s = rt, i = 0;
    if (t) {
      s = [];
      for (let o = 0; o < rt.length; o++) {
        const l = rt[o];
        (l.i !== void 0 ? !l.i || l.i.uid < n : t.has(l)) ? rt[i++] = l : s.push(l);
      }
    }
    const r = [...new Set(s)].sort((o, l) => gn(o) - gn(l));
    if (rt.length = i, St) {
      for (let o = 0; o < r.length; o++)
        St.push(r[o]);
      return;
    }
    for (St = r, Ut = 0; Ut < St.length; Ut++) {
      const o = St[Ut];
      o.flags & 4 && (o.flags &= -2), o.flags & 8 || o(), o.flags &= -2;
    }
    St = null, Ut = 0;
  }
}
let ms = !1;
function ul(e, t) {
  if (ms) {
    e();
    return;
  }
  const n = t === void 0 ? void 0 : new Set(rt);
  e(), ms = !0;
  try {
    Tr(void 0, t), $r(void 0, n, t);
  } finally {
    ms = !1;
  }
}
const gn = (e) => e.id == null ? e.flags & 2 ? -1 : 1 / 0 : e.id;
function Er(e) {
  try {
    for (Je = 0; Je < je.length; Je++) {
      const t = je[Je];
      t && !(t.flags & 8) && (t.flags & 4 && (t.flags &= -2), Cn(
        t,
        t.i,
        t.i ? 15 : 14
      ), t.flags & 4 || (t.flags &= -2));
    }
  } finally {
    for (; Je < je.length; Je++) {
      const t = je[Je];
      t && (t.flags &= -2);
    }
    Je = -1, je.length = 0, $r(), Hn = null, (je.length || rt.length) && Er();
  }
}
let Ve = null, Ar = null;
function Nn(e) {
  const t = Ve;
  return Ve = e, Ar = e && e.type.__scopeId || null, t;
}
function Ls(e, t = Ve, n) {
  if (!t || e._n)
    return e;
  const s = (...i) => {
    s._d && qn(-1);
    const r = Nn(t), o = Bt.length;
    let l;
    try {
      l = e(...i);
    } finally {
      for (let c = Bt.length; c > o; c--) so();
      Nn(r), s._d && qn(1);
    }
    return l;
  };
  return s._n = !0, s._c = !0, s._d = !0, s;
}
function fl(e, t) {
  if (Ve === null)
    return e;
  const n = cs(Ve), s = e.dirs || (e.dirs = []);
  for (let i = 0; i < t.length; i++) {
    const r = t[i];
    let o = r[0];
    const l = r[1], c = r[2], h = r[3] === void 0 ? ye : r[3];
    o && (te(o) && (o = {
      mounted: o,
      updated: o
    }), o.deep && it(l), s.push({
      dir: o,
      instance: n,
      value: l,
      oldValue: void 0,
      arg: c,
      modifiers: h
    }));
  }
  return e;
}
function Lt(e, t, n, s) {
  let i = e;
  if (s === "beforeMount")
    e._mount = e;
  else if (s === "beforeUpdate") {
    const l = t && t._mount;
    l && (l._latest = e, e._mount = l);
  } else if (s === "mounted") {
    const l = e._latest;
    e._mount = e._latest = void 0, l && (i = l, l._mount = void 0);
  }
  const r = i.dirs, o = t && t.dirs;
  for (let l = 0; l < r.length; l++) {
    let c = r[l];
    o ? c.oldValue = o[l].value : s === "mounted" && c.oldValue !== void 0 && (c = Ce({}, c, { oldValue: void 0 }));
    let h = c.dir[s];
    h && (dt(), ze(h, n, 8, [
      e.el,
      c,
      i,
      t
    ]), ht());
  }
}
function dl(e, t) {
  if (Le) {
    let n = Le.provides;
    const s = Le.parent && Le.parent.provides;
    s === n && (n = Le.provides = Object.create(s)), n[e] = t;
  }
}
function Rn(e, t, n = !1) {
  const s = lo();
  if (s || zt) {
    let i = zt ? zt._context.provides : s ? s.parent == null || s.ce ? s.vnode.appContext && s.vnode.appContext.provides : s.parent.provides : void 0;
    if (i && e in i)
      return i[e];
    if (arguments.length > 1)
      return n && te(t) ? t.call(s && s.proxy) : t;
  }
}
const hl = /* @__PURE__ */ Symbol.for("v-scx"), pl = () => Rn(hl);
function an(e, t, n) {
  return Lr(e, t, n);
}
function Lr(e, t, n = ye) {
  const { immediate: s, deep: i, flush: r, once: o } = n, l = Ce({}, n), c = t && s || !t && r !== "post";
  let h;
  if (wn) {
    if (r === "sync") {
      const C = pl();
      h = C.__watcherHandles || (C.__watcherHandles = []);
    } else if (!c) {
      const C = () => {
      };
      return C.stop = ut, C.resume = ut, C.pause = ut, C;
    }
  }
  let f = Le, p;
  if (f && lr() !== f.scope)
    if (f.scope.active) {
      const C = f.scope.run(() => new or());
      C.run(
        () => Io(
          () => (
            // deferred: the watchers this unmount stops still report to the owner
            Promise.resolve().then(() => {
              f = null, p && (p.i = null);
            })
          )
        )
      ), l.onStop = () => C.stop();
    } else
      f = null;
  l.call = (C, A, L) => ze(C, f, A, L);
  let y = !1;
  r === "post" ? l.scheduler = (C) => {
    C.i = f, Ie(C, f && f.suspense);
  } : r !== "sync" && (y = !0, l.scheduler = (C, A) => {
    A ? C() : ss(C);
  }), l.augmentJob = (C) => {
    p = C, t && (C.flags |= 4), y && (C.flags |= 2, f && (C.id = f.uid, C.i = f));
  };
  const E = ol(e, t, l);
  return wn && (h ? h.push(E) : c && E()), E;
}
function gl(e, t, n) {
  const s = this.proxy, i = xe(e) ? e.includes(".") ? Or(s, e) : () => s[e] : e.bind(s, s);
  let r;
  te(t) ? r = t : (r = t.handler, n = t);
  const o = Sn(this), l = Lr(i, r.bind(s), n);
  return o(), l;
}
function Or(e, t) {
  const n = t.split(".");
  return () => {
    let s = e;
    for (let i = 0; i < n.length && s; i++)
      s = s[n[i]];
    return s;
  };
}
const ml = /* @__PURE__ */ Symbol("_vte"), is = (e) => e.__isTeleport, Be = /* @__PURE__ */ Symbol("_leaveCb"), Zt = /* @__PURE__ */ Symbol("_enterCb");
function vl() {
  const e = {
    isMounted: !1,
    isLeaving: !1,
    isUnmounting: !1,
    leavingVNodes: /* @__PURE__ */ new Map()
  };
  return Zs(() => {
    e.isMounted = !0;
  }), Qs(() => {
    e.isUnmounting = !0;
  }), e;
}
const Ue = [Function, Array], Pr = {
  mode: String,
  appear: Boolean,
  persisted: Boolean,
  // enter
  onBeforeEnter: Ue,
  onEnter: Ue,
  onAfterEnter: Ue,
  onEnterCancelled: Ue,
  // leave
  onBeforeLeave: Ue,
  onLeave: Ue,
  onAfterLeave: Ue,
  onLeaveCancelled: Ue,
  // appear
  onBeforeAppear: Ue,
  onAppear: Ue,
  onAfterAppear: Ue,
  onAppearCancelled: Ue
}, yl = {
  name: "BaseTransition",
  props: Pr,
  setup(e, { slots: t }) {
    const n = lo(), s = vl();
    return () => {
      const i = t.default && jr(t.default(), !0), r = i && i.length ? Rr(i) : (
        // Keep explicit default-slot conditionals on the same transition path
        // as regular v-if branches, which render a comment placeholder.
        n.subTree ? fe() : void 0
      );
      if (!r)
        return;
      const o = /* @__PURE__ */ le(e), { mode: l } = o;
      if (s.isLeaving)
        return vs(r);
      const c = Bn(r);
      if (!c)
        return vs(r);
      const h = Os(
        c,
        o,
        s,
        n
      );
      c.type !== Oe && Nt(c, h);
      let f = n.subTree && Bn(n.subTree);
      if (f && f.type !== Oe && !Dt(f, c) && mn(n.subTree)) {
        let p = Os(
          f,
          o,
          s,
          n
        );
        if (Nt(f, p), l === "out-in" && c.type !== Oe)
          return s.isLeaving = !0, p.afterLeave = () => {
            if (s.isLeaving = !1, !(n.job.flags & 8))
              if (n.effect.flags & 2) {
                const y = () => {
                  n.job.flags & 8 || n.update();
                };
                y.i = n, ss(y);
              } else
                n.update();
            delete p.afterLeave, f = void 0;
          }, vs(r);
        l === "in-out" && c.type !== Oe ? p.delayLeave = (y, E, C) => {
          const A = Ir(
            s,
            f
          );
          A[String(f.key)] = f, y[Be] = () => {
            E(), y[Be] = void 0, delete h.delayedLeave, delete p.delayLeave, f = void 0;
          }, h.delayedLeave = () => {
            C(), delete h.delayedLeave, delete p.delayLeave, f = void 0;
          };
        } : f = void 0;
      } else f && (f = void 0);
      return r;
    };
  }
};
function Rr(e) {
  let t = e[0];
  if (e.length > 1) {
    for (const n of e)
      if (n.type !== Oe) {
        t = n;
        break;
      }
  }
  return t;
}
const bl = yl;
function Ir(e, t) {
  const { leavingVNodes: n } = e;
  let s = n.get(t.type);
  return s || (s = /* @__PURE__ */ Object.create(null), n.set(t.type, s)), s;
}
function Os(e, t, n, s) {
  const {
    appear: i,
    mode: r,
    persisted: o = !1,
    onBeforeEnter: l,
    onEnter: c,
    onAfterEnter: h,
    onEnterCancelled: f,
    onBeforeLeave: p,
    onLeave: y,
    onAfterLeave: E,
    onLeaveCancelled: C,
    onBeforeAppear: A,
    onAppear: L,
    onAfterAppear: U,
    onAppearCancelled: P
  } = t, W = String(e.key), T = Ir(n, e), K = (j, O) => {
    j && ze(
      j,
      s,
      9,
      O
    );
  }, I = (j, O) => {
    const N = O[1];
    K(j, O), X(j) ? j.every((B) => B.length <= 1) && N() : j.length <= 1 && N();
  }, V = {
    mode: r,
    persisted: o,
    beforeEnter(j) {
      let O = l;
      if (!n.isMounted)
        if (i)
          O = A || l;
        else
          return;
      j[Be] && j[Be](
        !0
        /* cancelled */
      );
      const N = T[W];
      if (N && Dt(e, N)) {
        let B = N.el[Be];
        if (!B) {
          const M = mn(N);
          B = M && M.el[Be];
        }
        B && B();
      }
      K(O, [j]);
    },
    enter(j) {
      if (j[Be]) {
        V.delayedLeave && V.delayedLeave();
        return;
      }
      let O = c, N = h, B = f;
      if (!n.isMounted)
        if (i)
          O = L || c, N = U || h, B = P || f;
        else
          return;
      let M = !1;
      j[Zt] = (ue) => {
        M || (M = !0, ue ? K(B, [j]) : K(N, [j]), V.delayedLeave && V.delayedLeave(), j[Zt] = void 0);
      };
      const J = j[Zt].bind(null, !1);
      O ? I(O, [j, J]) : J();
    },
    leave(j, O) {
      const N = String(e.key);
      if (j[Zt] && j[Zt](
        !0
        /* cancelled */
      ), n.isUnmounting)
        return O();
      K(p, [j]);
      let B = !1;
      j[Be] = (J) => {
        B || (B = !0, O(), J ? K(C, [j]) : K(E, [j]), j[Be] = void 0, T[N] === e && delete T[N]);
      };
      const M = j[Be].bind(null, !1);
      T[N] = e, y ? I(y, [j, M]) : M();
    },
    clone(j) {
      const O = Os(j, t, n, s);
      return O.afterLeave = () => {
        V.afterLeave && V.afterLeave();
      }, O.delayLeave = (N, B, M) => {
        V.delayLeave ? V.delayLeave(N, B, M) : M();
      }, O.delayedLeave = () => {
        V.delayedLeave && V.delayedLeave();
      }, O;
    }
  };
  return V;
}
function vs(e) {
  if (os(e))
    return e = Et(e), e.children = null, e;
}
function Bn(e) {
  if (!os(e))
    return is(e.type) && e.children ? Rr(e.children) : e;
  if (e.component)
    return e.component.subTree;
  const { shapeFlag: t, children: n } = e;
  if (n) {
    if (t & 16)
      return n[0];
    if (t & 32 && te(n.default))
      return n.default();
  }
}
function Nt(e, t) {
  if (e.shapeFlag & 6 && e.component) {
    e.transition = t;
    const n = e.component.subTree;
    Nt(
      is(n.type) && Bn(n) || n,
      t
    );
  } else if (e.shapeFlag & 128) {
    const n = e.suspense;
    if (n) {
      const s = n.isHydrating ? n.pendingBranch : n.activeBranch;
      s && Nt(s, t.clone(s));
    } else
      e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback);
  } else if (e.transition = t, e.type === we && X(e.children)) {
    const n = qr(e.children, !1);
    n && Nt(n, t);
  }
}
function jr(e, t = !1, n) {
  let s = [], i = 0;
  for (let r = 0; r < e.length; r++) {
    let o = e[r];
    const l = n == null ? o.key : String(n) + String(o.key != null ? o.key : r);
    o.type === we ? (o.patchFlag & 128 && i++, s = s.concat(
      jr(o.children, t, l)
    )) : (t || o.type !== Oe) && s.push(l != null ? Et(o, { key: l }) : o);
  }
  if (i > 1)
    for (let r = 0; r < s.length; r++)
      s[r].patchFlag = -2;
  return s;
}
function mn(e) {
  if (e.component)
    return mn(e.component.subTree);
  if (e.type === we) {
    const t = X(e.children) && qr(e.children, !1);
    return t ? mn(t) : void 0;
  }
  if (e.type !== Oe)
    return e;
}
// @__NO_SIDE_EFFECTS__
function rs(e, t) {
  return te(e) ? (
    // #8236: extend call and options.name access are considered side-effects
    // by Rollup, so we have to wrap it in a pure-annotated IIFE.
    Ce({ name: e.name }, t, { setup: e })
  ) : e;
}
function Dr(e) {
  e.ids = [e.ids[0] + e.ids[2]++ + "-", 0, 0];
}
function hi(e, t) {
  let n;
  return !!((n = Object.getOwnPropertyDescriptor(e, t)) && !n.configurable);
}
const Vn = /* @__PURE__ */ new WeakMap();
function cn(e, t, n, s, i = !1) {
  if (X(e)) {
    e.forEach(
      (A, L) => cn(
        A,
        t && (X(t) ? t[L] : t),
        n,
        s,
        i
      )
    );
    return;
  }
  if (un(s) && !i) {
    s.shapeFlag & 512 && s.type.__asyncResolved && s.component.subTree.component && cn(e, t, n, s.component.subTree);
    return;
  }
  const r = s.shapeFlag & 4 ? cs(s.component) : s.el, o = i ? null : r, { i: l, r: c } = e, h = t && t.r, f = l.refs === ye ? l.refs = {} : l.refs, p = l.setupState, y = /* @__PURE__ */ le(p), E = p === ye ? Zi : (A) => hi(f, A) ? !1 : ae(y, A), C = (A, L) => !(L && hi(f, L));
  if (h != null && h !== c) {
    if (pi(t), xe(h))
      f[h] = null, E(h) && (p[h] = null);
    else if (/* @__PURE__ */ $e(h)) {
      const A = t;
      C(h, A.k) && (h.value = null), A.k && (f[A.k] = null);
    }
  }
  if (te(c))
    Cn(c, l, 12, [o, f]);
  else {
    const A = xe(c), L = /* @__PURE__ */ $e(c);
    if (A || L) {
      const U = () => {
        if (e.f) {
          const P = A ? E(c) ? p[c] : f[c] : C() || !e.k ? c.value : f[e.k];
          if (i)
            X(P) && Vs(P, r);
          else if (X(P))
            P.includes(r) || P.push(r);
          else if (A)
            f[c] = [r], E(c) && (p[c] = f[c]);
          else {
            const W = [r];
            C(c, e.k) && (c.value = W), e.k && (f[e.k] = W);
          }
        } else A ? (f[c] = o, E(c) && (p[c] = o)) : L && (C(c, e.k) && (c.value = o), e.k && (f[e.k] = o));
      };
      if (o) {
        const P = () => {
          U(), Vn.delete(e);
        };
        P.id = -1, Vn.set(e, P), Ie(P, n);
      } else
        pi(e), U();
    }
  }
}
function pi(e) {
  const t = Vn.get(e);
  t && (t.flags |= 8, Vn.delete(e));
}
Qn().requestIdleCallback;
Qn().cancelIdleCallback;
const un = (e) => !!e.type.__asyncLoader, os = (e) => e.type.__isKeepAlive;
function _l(e, t) {
  Fr(e, "a", t);
}
function wl(e, t) {
  Fr(e, "da", t);
}
function Fr(e, t, n = Le) {
  const s = e.__wdc || (e.__wdc = () => {
    let i = n;
    for (; i; ) {
      if (i.isDeactivated)
        return;
      i = i.parent;
    }
    return e();
  });
  if (vn(t, s, n), n) {
    let i = n.parent;
    for (; i && i.parent; )
      os(i.parent.vnode) && xl(s, t, n, i), i = i.parent;
  }
}
function xl(e, t, n, s) {
  const i = vn(
    t,
    e,
    s,
    !0
    /* prepend */
  ), r = vn(
    "um",
    () => Vs(s[t], i),
    n
  );
  r.flags = 16;
}
function vn(e, t, n = Le, s = !1) {
  if (n) {
    const i = n[e] || (n[e] = []), r = t.__weh || (t.__weh = (...o) => {
      dt();
      const l = Sn(n), c = ze(t, n, e, o);
      return l(), ht(), c;
    });
    return s ? i.unshift(r) : i.push(r), r;
  }
}
const xt = (e) => (t, n = Le) => {
  (!wn || e === "sp") && vn(e, (...s) => t(...s), n);
}, kl = xt("bm"), Zs = xt("m"), Cl = xt(
  "bu"
), Sl = xt("u"), Qs = xt(
  "bum"
), Ml = xt("um"), Tl = xt(
  "sp"
), $l = xt("rtg"), El = xt("rtc");
function Al(e, t = Le) {
  vn("ec", e, t);
}
const Ll = "components", Hr = /* @__PURE__ */ Symbol.for("v-ndc");
function Ol(e) {
  return xe(e) ? Pl(Ll, e, !1) || e : e || Hr;
}
function Pl(e, t, n = !0, s = !1) {
  const i = Ve || Le;
  if (i) {
    const r = i.type;
    {
      const l = va(
        r,
        !1
      );
      if (l && (l === t || l === De(t) || l === Zn(De(t))))
        return r;
    }
    const o = (
      // local registration
      // check instance[type] first which is resolved for options API
      gi(i[e] || r[e], t) || // global registration
      gi(i.appContext[e], t)
    );
    return !o && s ? r : o;
  }
}
function gi(e, t) {
  return e && (e[t] || e[De(t)] || e[Zn(De(t))]);
}
function jt(e, t, n, s) {
  let i;
  const r = n, o = X(e);
  if (o || xe(e)) {
    const l = o && /* @__PURE__ */ wt(e);
    let c = !1, h = !1;
    l && (c = !/* @__PURE__ */ qe(e), h = /* @__PURE__ */ Qe(e), e = ts(e)), i = new Array(e.length);
    for (let f = 0, p = e.length; f < p; f++)
      i[f] = t(
        c ? h ? $t(Ke(e[f])) : Ke(e[f]) : e[f],
        f,
        void 0,
        r
      );
  } else if (typeof e == "number")
    if (!Number.isInteger(e) || e < 0)
      i = [];
    else {
      i = new Array(e);
      for (let l = 0; l < e; l++)
        i[l] = t(l + 1, l, void 0, r);
    }
  else if (he(e))
    if (e[Symbol.iterator])
      i = Array.from(
        e,
        (l, c) => t(l, c, void 0, r)
      );
    else {
      const l = Object.keys(e);
      i = new Array(l.length);
      for (let c = 0, h = l.length; c < h; c++) {
        const f = l[c];
        i[c] = t(e[f], f, c, r);
      }
    }
  else
    i = [];
  return i;
}
const Ps = (e) => e ? ao(e) ? cs(e) : Ps(e.parent) : null, fn = (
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
    $parent: (e) => Ps(e.parent),
    $root: (e) => Ps(e.root),
    $host: (e) => e.ce,
    $emit: (e) => e.emit,
    $options: (e) => Br(e),
    $forceUpdate: (e) => e.f || (e.f = () => {
      ss(e.update);
    }),
    $nextTick: (e) => e.n || (e.n = pn.bind(e.proxy)),
    $watch: (e) => gl.bind(e)
  })
), ys = (e, t) => e !== ye && !e.__isScriptSetup && ae(e, t), Rl = {
  get({ _: e }, t) {
    if (t === "__v_skip")
      return !0;
    const { ctx: n, setupState: s, data: i, props: r, accessCache: o, type: l, appContext: c } = e;
    if (t[0] !== "$") {
      const y = o[t];
      if (y !== void 0)
        switch (y) {
          case 1:
            return s[t];
          case 2:
            return i[t];
          case 4:
            return n[t];
          case 3:
            return r[t];
        }
      else {
        if (ys(s, t))
          return o[t] = 1, s[t];
        if (i !== ye && ae(i, t))
          return o[t] = 2, i[t];
        if (ae(r, t))
          return o[t] = 3, r[t];
        if (n !== ye && ae(n, t))
          return o[t] = 4, n[t];
        Rs && (o[t] = 0);
      }
    }
    const h = fn[t];
    let f, p;
    if (h)
      return t === "$attrs" && Ae(e.attrs, "get", ""), h(e);
    if (
      // css module (injected by vue-loader)
      (f = l.__cssModules) && (f = f[t])
    )
      return f;
    if (n !== ye && ae(n, t))
      return o[t] = 4, n[t];
    if (
      // global properties
      p = c.config.globalProperties, ae(p, t)
    )
      return p[t];
  },
  set({ _: e }, t, n) {
    const { data: s, setupState: i, ctx: r } = e;
    return ys(i, t) ? (i[t] = n, !0) : s !== ye && ae(s, t) ? (s[t] = n, !0) : ae(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (r[t] = n, !0);
  },
  has({
    _: { data: e, setupState: t, accessCache: n, ctx: s, appContext: i, props: r, type: o }
  }, l) {
    let c;
    return !!(n[l] || e !== ye && l[0] !== "$" && ae(e, l) || ys(t, l) || ae(r, l) || ae(s, l) || ae(fn, l) || ae(i.config.globalProperties, l) || (c = o.__cssModules) && c[l]);
  },
  defineProperty(e, t, n) {
    return n.get != null ? e._.accessCache[t] = 0 : ae(n, "value") && this.set(e, t, n.value, null), Reflect.defineProperty(e, t, n);
  }
};
function mi(e) {
  return X(e) ? e.reduce(
    (t, n) => (t[n] = null, t),
    {}
  ) : e;
}
let Rs = !0;
function Il(e) {
  const t = Br(e), n = e.proxy, s = e.ctx;
  Rs = !1, t.beforeCreate && vi(t.beforeCreate, e, "bc");
  const {
    // state
    data: i,
    computed: r,
    methods: o,
    watch: l,
    provide: c,
    inject: h,
    // lifecycle
    created: f,
    beforeMount: p,
    mounted: y,
    beforeUpdate: E,
    updated: C,
    activated: A,
    deactivated: L,
    beforeDestroy: U,
    beforeUnmount: P,
    destroyed: W,
    unmounted: T,
    render: K,
    renderTracked: I,
    renderTriggered: V,
    errorCaptured: j,
    serverPrefetch: O,
    // public API
    expose: N,
    inheritAttrs: B,
    // assets
    components: M,
    directives: J,
    filters: ue
  } = t;
  if (h && jl(h, s, null), o)
    for (const D in o) {
      const Z = o[D];
      te(Z) && (s[D] = Z.bind(n));
    }
  if (i) {
    const D = i.call(n, n);
    he(D) && (e.data = /* @__PURE__ */ Ys(D));
  }
  if (Rs = !0, r)
    for (const D in r) {
      const Z = r[D], re = te(Z) ? Z.bind(n, n) : te(Z.get) ? Z.get.bind(n, n) : ut, Fe = !te(Z) && te(Z.set) ? Z.set.bind(n) : ut, He = ct({
        get: re,
        set: Fe
      });
      Object.defineProperty(s, D, {
        enumerable: !0,
        configurable: !0,
        get: () => He.value,
        set: (Pe) => He.value = Pe
      });
    }
  if (l)
    for (const D in l)
      Nr(l[D], s, n, D);
  if (c) {
    const D = te(c) ? c.call(n) : c;
    Reflect.ownKeys(D).forEach((Z) => {
      dl(Z, D[Z]);
    });
  }
  f && vi(f, e, "c");
  function w(D, Z) {
    X(Z) ? Z.forEach((re) => D(re.bind(n))) : Z && D(Z.bind(n));
  }
  if (w(kl, p), w(Zs, y), w(Cl, E), w(Sl, C), w(_l, A), w(wl, L), w(Al, j), w(El, I), w($l, V), w(Qs, P), w(Ml, T), w(Tl, O), X(N))
    if (N.length) {
      const D = e.exposed || (e.exposed = {});
      N.forEach((Z) => {
        Object.defineProperty(D, Z, {
          get: () => n[Z],
          set: (re) => n[Z] = re,
          enumerable: !0
        });
      });
    } else e.exposed || (e.exposed = {});
  K && e.render === ut && (e.render = K), B != null && (e.inheritAttrs = B), M && (e.components = M), J && (e.directives = J), O && Dr(e);
}
function jl(e, t, n = ut) {
  X(e) && (e = Is(e));
  for (const s in e) {
    const i = e[s];
    let r;
    he(i) ? "default" in i ? r = Rn(
      i.from || s,
      i.default,
      !0
    ) : r = Rn(i.from || s) : r = Rn(i), /* @__PURE__ */ $e(r) ? Object.defineProperty(t, s, {
      enumerable: !0,
      configurable: !0,
      get: () => r.value,
      set: (o) => r.value = o
    }) : t[s] = r;
  }
}
function vi(e, t, n) {
  ze(
    X(e) ? e.map((s) => s.bind(t.proxy)) : e.bind(t.proxy),
    t,
    n
  );
}
function Nr(e, t, n, s) {
  let i = s.includes(".") ? Or(n, s) : () => n[s];
  if (xe(e)) {
    const r = t[e];
    te(r) && an(i, r);
  } else if (te(e))
    an(i, e.bind(n));
  else if (he(e))
    if (X(e))
      e.forEach((r) => Nr(r, t, n, s));
    else {
      const r = te(e.handler) ? e.handler.bind(n) : t[e.handler];
      te(r) && an(i, r, e);
    }
}
function Br(e) {
  const t = e.type, { mixins: n, extends: s } = t, {
    mixins: i,
    optionsCache: r,
    config: { optionMergeStrategies: o }
  } = e.appContext, l = r.get(t);
  let c;
  return l ? c = l : !i.length && !n && !s ? c = t : (c = {}, i.length && i.forEach(
    (h) => Wn(c, h, o, !0)
  ), Wn(c, t, o)), he(t) && r.set(t, c), c;
}
function Wn(e, t, n, s = !1) {
  const { mixins: i, extends: r } = t;
  r && Wn(e, r, n, !0), i && i.forEach(
    (o) => Wn(e, o, n, !0)
  );
  for (const o in t)
    if (!(s && o === "expose")) {
      const l = Dl[o] || n && n[o];
      e[o] = l ? l(e[o], t[o]) : t[o];
    }
  return e;
}
const Dl = {
  data: yi,
  props: bi,
  emits: bi,
  // objects
  methods: nn,
  computed: nn,
  // lifecycle
  beforeCreate: Re,
  created: Re,
  beforeMount: Re,
  mounted: Re,
  beforeUpdate: Re,
  updated: Re,
  beforeDestroy: Re,
  beforeUnmount: Re,
  destroyed: Re,
  unmounted: Re,
  activated: Re,
  deactivated: Re,
  errorCaptured: Re,
  serverPrefetch: Re,
  // assets
  components: nn,
  directives: nn,
  // watch
  watch: Hl,
  // provide / inject
  provide: yi,
  inject: Fl
};
function yi(e, t) {
  return t ? e ? function() {
    return Ce(
      te(e) ? e.call(this, this) : e,
      te(t) ? t.call(this, this) : t
    );
  } : t : e;
}
function Fl(e, t) {
  return nn(Is(e), Is(t));
}
function Is(e) {
  if (X(e)) {
    const t = {};
    for (let n = 0; n < e.length; n++)
      t[e[n]] = e[n];
    return t;
  }
  return e;
}
function Re(e, t) {
  return e ? [...new Set([].concat(e, t))] : t;
}
function nn(e, t) {
  return e ? Ce(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function bi(e, t) {
  return e ? X(e) && X(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : Ce(
    /* @__PURE__ */ Object.create(null),
    mi(e),
    mi(t ?? {})
  ) : t;
}
function Hl(e, t) {
  if (!e) return t;
  if (!t) return e;
  const n = Ce(/* @__PURE__ */ Object.create(null), e);
  for (const s in t)
    n[s] = Re(e[s], t[s]);
  return n;
}
function Vr() {
  return {
    app: null,
    config: {
      isNativeTag: Zi,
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
let Nl = 0;
function Bl(e, t) {
  return function(s, i = null) {
    te(s) || (s = Ce({}, s)), i != null && !he(i) && (i = null);
    const r = Vr(), o = /* @__PURE__ */ new WeakSet(), l = [];
    let c = !1;
    const h = r.app = {
      _uid: Nl++,
      _component: s,
      _props: i,
      _container: null,
      _context: r,
      _instance: null,
      version: ba,
      get config() {
        return r.config;
      },
      set config(f) {
      },
      use(f, ...p) {
        return o.has(f) || (f && te(f.install) ? (o.add(f), f.install(h, ...p)) : te(f) && (o.add(f), f(h, ...p))), h;
      },
      mixin(f) {
        return r.mixins.includes(f) || r.mixins.push(f), h;
      },
      component(f, p) {
        return p ? (r.components[f] = p, h) : r.components[f];
      },
      directive(f, p) {
        return p ? (r.directives[f] = p, h) : r.directives[f];
      },
      mount(f, p, y) {
        if (!c) {
          const E = h._ceVNode || Q(s, i);
          return E.appContext = r, y === !0 ? y = "svg" : y === !1 && (y = void 0), e(E, f, y), c = !0, h._container = f, f.__vue_app__ = h, cs(E.component);
        }
      },
      onUnmount(f) {
        l.push(f);
      },
      unmount() {
        c && (ze(
          l,
          h._instance,
          16
        ), e(null, h._container), delete h._container.__vue_app__);
      },
      provide(f, p) {
        return r.provides[f] = p, h;
      },
      runWithContext(f) {
        const p = zt;
        zt = h;
        try {
          return f();
        } finally {
          zt = p;
        }
      }
    };
    return h;
  };
}
let zt = null;
const Vl = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${De(t)}Modifiers`] || e[`${At(t)}Modifiers`];
function Wl(e, t, ...n) {
  if (e.isUnmounted) return;
  const s = e.vnode.props || ye;
  let i = n;
  const r = t.startsWith("update:"), o = r && Vl(s, t.slice(7));
  o && (o.trim && (i = n.map((f) => xe(f) ? f.trim() : f)), o.number && (i = i.map(So)));
  let l, c = s[l = us(t)] || // also try camelCase event handler (#2249)
  s[l = us(De(t))];
  !c && r && (c = s[l = us(At(t))]), c && ze(
    c,
    e,
    6,
    i
  );
  const h = s[l + "Once"];
  if (h) {
    if (!e.emitted)
      e.emitted = {};
    else if (e.emitted[l])
      return;
    e.emitted[l] = !0, ze(
      h,
      e,
      6,
      i
    );
  }
}
const ql = /* @__PURE__ */ new WeakMap();
function Wr(e, t, n = !1) {
  const s = n ? ql : t.emitsCache, i = s.get(e);
  if (i !== void 0)
    return i;
  const r = e.emits;
  let o = {}, l = !1;
  if (!te(e)) {
    const c = (h) => {
      const f = Wr(h, t, !0);
      f && (l = !0, Ce(o, f));
    };
    !n && t.mixins.length && t.mixins.forEach(c), e.extends && c(e.extends), e.mixins && e.mixins.forEach(c);
  }
  return !r && !l ? (he(e) && s.set(e, null), null) : (X(r) ? r.forEach((c) => o[c] = null) : Ce(o, r), he(e) && s.set(e, o), o);
}
function ls(e, t) {
  return !e || !Yn(t) ? !1 : (t = t.slice(2), t = t === "Once" ? t : t.replace(/Once$/, ""), ae(e, t[0].toLowerCase() + t.slice(1)) || ae(e, At(t)) || ae(e, t));
}
function _i(e) {
  const {
    type: t,
    vnode: n,
    proxy: s,
    withProxy: i,
    propsOptions: [r],
    slots: o,
    attrs: l,
    emit: c,
    render: h,
    renderCache: f,
    props: p,
    data: y,
    setupState: E,
    ctx: C,
    inheritAttrs: A
  } = e, L = Nn(e);
  let U, P;
  try {
    if (n.shapeFlag & 4) {
      const T = i || s, K = T;
      U = ot(
        h.call(
          K,
          T,
          f,
          p,
          E,
          y,
          C
        )
      ), P = l;
    } else {
      const T = t;
      U = ot(
        T.length > 1 ? T(
          p,
          { attrs: l, slots: o, emit: c }
        ) : T(
          p,
          null
        )
      ), P = t.props ? l : Kl(l);
    }
  } catch (T) {
    Bt.length = 0, ns(T, e, 1), U = Q(Oe);
  }
  let W = U;
  if (P && A !== !1) {
    const T = Object.keys(P), { shapeFlag: K } = W;
    T.length && K & 7 && (r && T.some(Jn) && (P = Ul(
      P,
      r
    )), W = Et(W, P, !1, !0));
  }
  if (n.dirs && (W = Et(W, null, !1, !0), W.dirs = W.dirs ? W.dirs.concat(n.dirs) : n.dirs), n.transition) {
    const T = is(W.type) && Bn(W) || W;
    Nt(T, n.transition);
  }
  return U = W, Nn(L), U;
}
function qr(e, t = !0) {
  let n;
  for (let s = 0; s < e.length; s++) {
    const i = e[s];
    if (bn(i)) {
      if (i.type !== Oe || i.children === "v-if") {
        if (n)
          return;
        n = i;
      }
    } else
      return;
  }
  return n;
}
const Kl = (e) => {
  let t;
  for (const n in e)
    (n === "class" || n === "style" || Yn(n)) && ((t || (t = {}))[n] = e[n]);
  return t;
}, Ul = (e, t) => {
  const n = {};
  for (const s in e)
    (!Jn(s) || !(s.slice(9) in t)) && (n[s] = e[s]);
  return n;
};
function zl(e, t, n) {
  const { props: s, children: i, component: r } = e, { props: o, children: l, patchFlag: c } = t, h = r.emitsOptions;
  if (t.dirs || t.transition)
    return !0;
  if (n && c >= 0) {
    if (c & 1024)
      return !0;
    if (c & 16)
      return s ? wi(s, o, h) : !!o;
    if (c & 8) {
      const f = t.dynamicProps;
      for (let p = 0; p < f.length; p++) {
        const y = f[p];
        if (Kr(o, s, y) && !ls(h, y))
          return !0;
      }
    }
  } else
    return (i || l) && (!l || !l.$stable) ? !0 : s === o ? !1 : s ? o ? wi(s, o, h) : !0 : !!o;
  return !1;
}
function wi(e, t, n) {
  const s = Object.keys(t);
  if (s.length !== Object.keys(e).length)
    return !0;
  for (let i = 0; i < s.length; i++) {
    const r = s[i];
    if (!ae(e, r) || Kr(t, e, r) && !ls(n, r))
      return !0;
  }
  return !1;
}
function Kr(e, t, n) {
  const s = e[n], i = t[n];
  return n === "style" && he(s) && he(i) ? !es(s, i) : s !== i;
}
function Gl({ vnode: e, parent: t, suspense: n }, s) {
  for (; t; ) {
    const i = t.subTree;
    if (i.suspense && i.suspense.activeBranch === e && (i.suspense.vnode.el = i.el = s, e = i), i === e)
      (e = t.vnode).el = s, t = t.parent;
    else
      break;
  }
  n && n.activeBranch === e && (n.vnode.el = s);
}
const Ur = {}, zr = () => Object.create(Ur), Gr = (e) => Object.getPrototypeOf(e) === Ur;
function Yl(e, t, n, s = !1) {
  const i = {}, r = zr();
  e.propsDefaults = /* @__PURE__ */ Object.create(null), Yr(e, t, i, r);
  for (const o in e.propsOptions[0])
    o in i || (i[o] = void 0);
  n ? e.props = s ? i : /* @__PURE__ */ Qo(i) : e.type.props ? e.props = i : e.props = r, e.attrs = r;
}
function Jl(e, t, n, s) {
  const {
    props: i,
    attrs: r,
    vnode: { patchFlag: o }
  } = e, l = /* @__PURE__ */ le(i), [c] = e.propsOptions;
  let h = !1;
  if (
    // always force full diff in dev
    // - #1942 if hmr is enabled with sfc component
    // - vite#872 non-sfc component used by sfc component
    (s || o > 0) && !(o & 16)
  ) {
    if (o & 8) {
      const f = e.vnode.dynamicProps;
      for (let p = 0; p < f.length; p++) {
        let y = f[p];
        if (ls(e.emitsOptions, y))
          continue;
        const E = t[y];
        if (c)
          if (ae(r, y))
            E !== r[y] && (r[y] = E, h = !0);
          else {
            const C = De(y);
            i[C] = js(
              c,
              l,
              C,
              E,
              e,
              !1
            );
          }
        else
          E !== r[y] && (r[y] = E, h = !0);
      }
    }
  } else {
    Yr(e, t, i, r) && (h = !0);
    let f;
    for (const p in l)
      (!t || // for camelCase
      !ae(t, p) && // it's possible the original props was passed in as kebab-case
      // and converted to camelCase (#955)
      ((f = At(p)) === p || !ae(t, f))) && (c ? n && // for camelCase
      (n[p] !== void 0 || // for kebab-case
      n[f] !== void 0) && (i[p] = js(
        c,
        l,
        p,
        void 0,
        e,
        !0
      )) : delete i[p]);
    if (r !== l)
      for (const p in r)
        (!t || !ae(t, p)) && (delete r[p], h = !0);
  }
  h && bt(e.attrs, "set", "");
}
function Yr(e, t, n, s) {
  const [i, r] = e.propsOptions;
  let o = !1, l;
  if (t)
    for (let c in t) {
      if (rn(c))
        continue;
      const h = t[c];
      let f;
      i && ae(i, f = De(c)) ? !r || !r.includes(f) ? n[f] = h : (l || (l = {}))[f] = h : ls(e.emitsOptions, c) || (!(c in s) || h !== s[c]) && (s[c] = h, o = !0);
    }
  if (r) {
    const c = /* @__PURE__ */ le(n), h = l || ye;
    for (let f = 0; f < r.length; f++) {
      const p = r[f];
      n[p] = js(
        i,
        c,
        p,
        h[p],
        e,
        !ae(h, p)
      );
    }
  }
  return o;
}
function js(e, t, n, s, i, r) {
  const o = e[n];
  if (o != null) {
    const l = ae(o, "default");
    if (l && s === void 0) {
      const c = o.default;
      if (o.type !== Function && !o.skipFactory && te(c)) {
        const { propsDefaults: h } = i;
        if (n in h)
          s = h[n];
        else {
          const f = Sn(i);
          s = h[n] = c.call(
            null,
            t
          ), f();
        }
      } else
        s = c;
      i.ce && i.ce._setProp(n, s);
    }
    o[
      0
      /* shouldCast */
    ] && (r && !l ? s = !1 : o[
      1
      /* shouldCastTrue */
    ] && (s === "" || s === At(n)) && (s = !0));
  }
  return s;
}
const Xl = /* @__PURE__ */ new WeakMap();
function Jr(e, t, n = !1) {
  const s = n ? Xl : t.propsCache, i = s.get(e);
  if (i)
    return i;
  const r = e.props, o = {}, l = [];
  let c = !1;
  if (!te(e)) {
    const f = (p) => {
      c = !0;
      const [y, E] = Jr(p, t, !0);
      Ce(o, y), E && l.push(...E);
    };
    !n && t.mixins.length && t.mixins.forEach(f), e.extends && f(e.extends), e.mixins && e.mixins.forEach(f);
  }
  if (!r && !c)
    return he(e) && s.set(e, Ft), Ft;
  if (X(r))
    for (let f = 0; f < r.length; f++) {
      const p = De(r[f]);
      xi(p) && (o[p] = ye);
    }
  else if (r)
    for (const f in r) {
      const p = De(f);
      if (xi(p)) {
        const y = r[f], E = o[p] = X(y) || te(y) ? { type: y } : Ce({}, y), C = E.type;
        let A = !1, L = !0;
        if (X(C))
          for (let U = 0; U < C.length; ++U) {
            const P = C[U], W = te(P) && P.name;
            if (W === "Boolean") {
              A = !0;
              break;
            } else W === "String" && (L = !1);
          }
        else
          A = te(C) && C.name === "Boolean";
        E[
          0
          /* shouldCast */
        ] = A, E[
          1
          /* shouldCastTrue */
        ] = L, (A || ae(E, "default")) && l.push(p);
      }
    }
  const h = [o, l];
  return he(e) && s.set(e, h), h;
}
function xi(e) {
  return e[0] !== "$" && !rn(e);
}
const ei = (e) => e === "_" || e === "_ctx" || e === "$stable", ti = (e) => X(e) ? e.map(ot) : [ot(e)], Zl = (e, t, n) => {
  if (t._n)
    return t;
  const s = Ls((...i) => ti(t(...i)), n);
  return s._c = !1, s;
}, Xr = (e, t, n) => {
  const s = e._ctx;
  for (const i in e) {
    if (ei(i)) continue;
    const r = e[i];
    if (te(r))
      t[i] = Zl(i, r, s);
    else if (r != null) {
      const o = ti(r);
      t[i] = () => o;
    }
  }
}, Zr = (e, t) => {
  const n = ti(t);
  e.slots.default = () => n;
}, Qr = (e, t, n) => {
  for (const s in t)
    (n || !ei(s)) && (e[s] = t[s]);
}, Ql = (e, t, n) => {
  const s = e.slots = zr();
  if (e.vnode.shapeFlag & 32) {
    const i = t._;
    i ? (Qr(s, t, n), n && nr(s, "_", i, !0)) : Xr(t, s);
  } else t && Zr(e, t);
}, ea = (e, t, n) => {
  const { vnode: s, slots: i } = e;
  let r = !0, o = ye;
  if (s.shapeFlag & 32) {
    const l = t._;
    l ? n && l === 1 ? r = !1 : Qr(i, t, n) : (r = !t.$stable, Xr(t, i)), o = t;
  } else t && (Zr(e, t), o = { default: 1 });
  if (r)
    for (const l in i)
      !ei(l) && o[l] == null && delete i[l];
}, Ie = oa;
function ta(e) {
  return na(e);
}
function na(e, t) {
  const n = Qn();
  n.__VUE__ = !0;
  const {
    insert: s,
    remove: i,
    patchProp: r,
    createElement: o,
    createText: l,
    createComment: c,
    setText: h,
    setElementText: f,
    parentNode: p,
    nextSibling: y,
    setScopeId: E = ut,
    insertStaticContent: C
  } = e, A = (a, u, g, b = null, _ = null, x = null, d = void 0, k = null, $ = !!u.dynamicChildren) => {
    if (a === u)
      return;
    a && !Dt(a, u) && (b = de(a), Pe(a, _, x, !0), a = null), u.patchFlag === -2 && ($ = !1, u.dynamicChildren = null), u.dynamicChildren && a && a.dynamicChildren && a.dynamicChildren.hasOnce && (u.dynamicChildren === Ft && (u.dynamicChildren = []), u.dynamicChildren.hasOnce = !0);
    const { type: S, ref: z, shapeFlag: H } = u;
    switch (S) {
      case as:
        L(a, u, g, b);
        break;
      case Oe:
        U(a, u, g, b);
        break;
      case In:
        a == null && P(u, g, b, d);
        break;
      case we:
        M(
          a,
          u,
          g,
          b,
          _,
          x,
          d,
          k,
          $
        );
        break;
      default:
        H & 1 ? K(
          a,
          u,
          g,
          b,
          _,
          x,
          d,
          k,
          $
        ) : H & 6 ? J(
          a,
          u,
          g,
          b,
          _,
          x,
          d,
          k,
          $
        ) : (H & 64 || H & 128) && S.process(
          a,
          u,
          g,
          b,
          _,
          x,
          d,
          k,
          $,
          ke
        );
    }
    z != null && _ ? cn(z, a && a.ref, x, u || a, !u) : z == null && a && a.ref != null && cn(a.ref, null, x, a, !0);
  }, L = (a, u, g, b) => {
    if (a == null)
      s(
        u.el = l(u.children),
        g,
        b
      );
    else {
      const _ = u.el = a.el;
      u.children !== a.children && h(_, u.children);
    }
  }, U = (a, u, g, b) => {
    a == null ? s(
      u.el = c(u.children || ""),
      g,
      b
    ) : u.el = a.el;
  }, P = (a, u, g, b) => {
    [a.el, a.anchor] = C(
      a.children,
      u,
      g,
      b,
      a.el,
      a.anchor
    );
  }, W = ({ el: a, anchor: u }, g, b) => {
    let _;
    for (; a && a !== u; )
      _ = y(a), s(a, g, b), a = _;
    s(u, g, b);
  }, T = ({ el: a, anchor: u }) => {
    let g;
    for (; a && a !== u; )
      g = y(a), i(a), a = g;
    i(u);
  }, K = (a, u, g, b, _, x, d, k, $) => {
    if (u.type === "svg" ? d = "svg" : u.type === "math" && (d = "mathml"), a == null)
      I(
        u,
        g,
        b,
        _,
        x,
        d,
        k,
        $
      );
    else {
      const S = a.el && a.el._isVueCE ? a.el : null;
      try {
        S && S._beginPatch(), O(
          a,
          u,
          _,
          x,
          d,
          k,
          $
        );
      } finally {
        S && S._endPatch();
      }
    }
  }, I = (a, u, g, b, _, x, d, k) => {
    let $, S;
    const { props: z, shapeFlag: H, transition: Y, dirs: ee } = a;
    if ($ = a.el = o(
      a.type,
      x,
      z && z.is,
      z
    ), H & 8 ? f($, a.children) : H & 16 && j(
      a.children,
      $,
      null,
      b,
      _,
      bs(a, x),
      d,
      k
    ), ee && Lt(a, null, b, "created"), V($, a, a.scopeId, d, b), z) {
      for (const me in z)
        me !== "value" && !rn(me) && r($, me, null, z[me], x, b);
      "value" in z && r($, "value", null, z.value, x), (S = z.onVnodeBeforeMount) && st(S, b, a);
    }
    ee && Lt(a, null, b, "beforeMount");
    const oe = sa(_, Y);
    oe ? Y.beforeEnter($) : Y && !Y.persisted && ($[ra] = !0), s($, u, g), ((S = z && z.onVnodeMounted) || oe || ee) && Ie(() => {
      S && st(S, b, a), oe && Y.enter($), ee && Lt(a, null, b, "mounted");
    }, _);
  }, V = (a, u, g, b, _) => {
    if (g && E(a, g), b)
      for (let x = 0; x < b.length; x++)
        E(a, b[x]);
    if (_) {
      let x = _.subTree;
      if (u === x || no(x.type) && (x.ssContent === u || x.ssFallback === u)) {
        const d = _.vnode;
        V(
          a,
          d,
          d.scopeId,
          d.slotScopeIds,
          _.parent
        );
      }
    }
  }, j = (a, u, g, b, _, x, d, k, $ = 0) => {
    for (let S = $; S < a.length; S++) {
      const z = a[S] = k ? lt(a[S]) : ot(a[S]);
      A(
        null,
        z,
        u,
        g,
        b,
        _,
        x,
        d,
        k
      );
    }
  }, O = (a, u, g, b, _, x, d) => {
    const k = u.el = a.el;
    let { patchFlag: $, dynamicChildren: S, dirs: z } = u;
    $ |= a.patchFlag & 16;
    const H = a.props || ye, Y = u.props || ye;
    let ee;
    if (g && Ot(g, !1), (ee = Y.onVnodeBeforeUpdate) && st(ee, g, u, a), z && Lt(u, a, g, "beforeUpdate"), g && Ot(g, !0), // #6385 the old vnode may be a user-wrapped non-isomorphic block
    // Force full diff when block metadata is unstable.
    S && (!a.dynamicChildren || a.dynamicChildren.length !== S.length) && ($ = 0, d = !1, S = null), (H.innerHTML && Y.innerHTML == null || H.textContent && Y.textContent == null) && f(k, ""), S ? N(
      a.dynamicChildren,
      S,
      k,
      g,
      b,
      bs(u, _),
      x
    ) : d || Z(
      a,
      u,
      k,
      null,
      g,
      b,
      bs(u, _),
      x,
      !1
    ), $ > 0) {
      if ($ & 16)
        B(k, H, Y, g, _);
      else if ($ & 2 && H.class !== Y.class && r(k, "class", null, Y.class, _), $ & 4 && r(k, "style", H.style, Y.style, _), $ & 8) {
        const oe = u.dynamicProps;
        for (let me = 0; me < oe.length; me++) {
          const pe = oe[me], Se = H[pe], Ee = Y[pe];
          (Ee !== Se || pe === "value") && r(k, pe, Se, Ee, _, g);
        }
      }
      $ & 1 && a.children !== u.children && f(k, u.children);
    } else !d && S == null && B(k, H, Y, g, _);
    ((ee = Y.onVnodeUpdated) || z) && Ie(() => {
      ee && st(ee, g, u, a), z && Lt(u, a, g, "updated");
    }, b);
  }, N = (a, u, g, b, _, x, d) => {
    for (let k = 0; k < u.length; k++) {
      const $ = a[k], S = u[k], z = $.el || dn($), H = (
        // oldVNode may be an errored async setup() component inside Suspense
        // which will not have a mounted element
        z && // - In the case of a Fragment, we need to provide the actual parent
        // of the Fragment itself so it can move its children.
        ($.type === we || // - In the case of different nodes, there is going to be a replacement
        // which also requires the correct parent container
        !Dt($, S) || // - In the case of a component, it could contain anything.
        $.shapeFlag & 198) ? p(z) : (
          // In other cases, the parent container is not actually used so we
          // just pass the block element here to avoid a DOM parentNode call.
          g
        )
      );
      A(
        $,
        S,
        H,
        null,
        b,
        _,
        x,
        d,
        !0
      );
    }
  }, B = (a, u, g, b, _) => {
    if (u !== g) {
      if (u !== ye)
        for (const x in u)
          !rn(x) && !(x in g) && r(
            a,
            x,
            u[x],
            null,
            _,
            b
          );
      for (const x in g) {
        if (rn(x)) continue;
        const d = g[x], k = u[x];
        d !== k && x !== "value" && r(a, x, k, d, _, b);
      }
      "value" in g && r(a, "value", u.value, g.value, _);
    }
  }, M = (a, u, g, b, _, x, d, k, $) => {
    const S = u.el = a ? a.el : l(""), z = u.anchor = a ? a.anchor : l("");
    let { patchFlag: H, dynamicChildren: Y, slotScopeIds: ee } = u;
    ee && (k = k ? k.concat(ee) : ee), a == null ? (s(S, g, b), s(z, g, b), j(
      // #10007
      // such fragment like `<></>` will be compiled into
      // a fragment which doesn't have a children.
      // In this case fallback to an empty array
      u.children || [],
      g,
      z,
      _,
      x,
      d,
      k,
      $
    )) : H > 0 && H & 64 && Y && // #2715 the previous fragment could've been a BAILed one as a result
    // of renderSlot() with no valid children
    a.dynamicChildren && a.dynamicChildren.length === Y.length ? (N(
      a.dynamicChildren,
      Y,
      g,
      _,
      x,
      d,
      k
    ), // #2080 if the stable fragment has a key, it's a <template v-for> that may
    //  get moved around. Make sure all root level vnodes inherit el.
    // #2134 or if it's a component root, it may also get moved around
    // as the component is being moved.
    (u.key != null || _ && u === _.subTree) && eo(
      a,
      u,
      !0
      /* shallow */
    )) : Z(
      a,
      u,
      g,
      z,
      _,
      x,
      d,
      k,
      $
    );
  }, J = (a, u, g, b, _, x, d, k, $) => {
    u.slotScopeIds = k, a == null ? u.shapeFlag & 512 ? _.ctx.activate(
      u,
      g,
      b,
      d,
      $
    ) : ue(
      u,
      g,
      b,
      _,
      x,
      d,
      $
    ) : ne(a, u, $);
  }, ue = (a, u, g, b, _, x, d) => {
    const k = a.component = da(
      a,
      b,
      _
    );
    if (os(a) && (k.ctx.renderer = ke), ha(k, !1, d), k.asyncDep) {
      if (_ && _.registerDep(
        k,
        w,
        d,
        x
      ), !a.el) {
        const $ = k.subTree = Q(Oe);
        U(null, $, u, g), a.placeholder = $.el;
      }
    } else
      w(
        k,
        a,
        u,
        g,
        _,
        x,
        d
      );
  }, ne = (a, u, g) => {
    const b = u.component = a.component;
    if (zl(a, u, g))
      if (b.asyncDep && !b.asyncResolved) {
        u.el = a.el, u.placeholder = a.placeholder, D(b, u, g);
        return;
      } else
        b.next = u, b.update();
    else
      u.el = a.el, u.placeholder = a.placeholder, b.vnode = u;
  }, w = (a, u, g, b, _, x, d) => {
    const k = () => {
      if (a.isMounted) {
        let { next: H, bu: Y, u: ee, parent: oe, vnode: me } = a;
        {
          const tt = to(a);
          if (tt) {
            H && (H.el = me.el, D(a, H, d)), tt.asyncDep.then(() => {
              const pt = () => {
                a.job.flags & 8 || (_ && _.pendingBranch ? Ie(pt, _) : S());
              };
              pt.flags = 48, Ie(pt, _);
            });
            return;
          }
        }
        let pe = H, Se;
        Ot(a, !1), H ? (H.el = me.el, D(a, H, d)) : H = me, Y && fs(Y), (Se = H.props && H.props.onVnodeBeforeUpdate) && st(Se, oe, H, me), Ot(a, !0);
        const Ee = _i(a), Ge = a.subTree;
        a.subTree = Ee, A(
          Ge,
          Ee,
          // parent may have changed if it's in a teleport. a root that is a
          // pending async component only has its placeholder comment
          p(
            Ge.el || dn(Ge)
          ),
          // anchor may have changed if it's in a fragment
          de(Ge),
          a,
          _,
          x
        ), H.el = Ee.el, pe === null && Gl(a, Ee.el), ee && Ie(ee, _), (Se = H.props && H.props.onVnodeUpdated) && Ie(
          () => st(Se, oe, H, me),
          _
        );
      } else {
        let H;
        const { el: Y, props: ee } = u, { bm: oe, m: me, parent: pe, root: Se, type: Ee } = a, Ge = un(u);
        Ot(a, !1), oe && fs(oe), !Ge && (H = ee && ee.onVnodeBeforeMount) && st(H, pe, u), Ot(a, !0);
        {
          Se.ce && Se.ce._hasShadowRoot() && Se.ce._injectChildStyle(
            Ee,
            a.parent ? a.parent.type : void 0
          );
          const tt = a.subTree = _i(a);
          A(
            null,
            tt,
            g,
            b,
            a,
            _,
            x
          ), u.el = tt.el;
        }
        if (me && Ie(me, _), !Ge && (H = ee && ee.onVnodeMounted)) {
          const tt = u;
          Ie(
            () => st(H, pe, tt),
            _
          );
        }
        (u.shapeFlag & 256 || pe && un(pe.vnode) && pe.vnode.shapeFlag & 256) && a.a && Ie(a.a, _), a.isMounted = !0, u = g = b = null;
      }
    };
    a.scope.on();
    const $ = a.effect = new ar(k);
    a.scope.off();
    const S = a.update = $.run.bind($), z = a.job = $.runIfDirty.bind($);
    z.i = a, z.id = a.uid, $.scheduler = () => ss(z), Ot(a, !0), S();
  }, D = (a, u, g) => {
    u.component = a;
    const b = a.vnode.props;
    a.vnode = u, a.next = null, Jl(a, u.props, b, g), ea(a, u.children, g), dt(), Tr(a), ht();
  }, Z = (a, u, g, b, _, x, d, k, $ = !1) => {
    const S = a && a.children, z = a ? a.shapeFlag : 0, H = u.children, { patchFlag: Y, shapeFlag: ee } = u;
    if (Y > 0) {
      if (Y & 128) {
        Fe(
          S,
          H,
          g,
          b,
          _,
          x,
          d,
          k,
          $
        );
        return;
      } else if (Y & 256) {
        re(
          S,
          H,
          g,
          b,
          _,
          x,
          d,
          k,
          $
        );
        return;
      }
    }
    ee & 8 ? (z & 16 && F(S, _, x), H !== S && f(g, H)) : z & 16 ? ee & 16 ? Fe(
      S,
      H,
      g,
      b,
      _,
      x,
      d,
      k,
      $
    ) : F(S, _, x, !0) : (z & 8 && f(g, ""), ee & 16 && j(
      H,
      g,
      b,
      _,
      x,
      d,
      k,
      $
    ));
  }, re = (a, u, g, b, _, x, d, k, $) => {
    a = a || Ft, u = u || Ft;
    const S = a.length, z = u.length, H = Math.min(S, z);
    let Y;
    for (Y = 0; Y < H; Y++) {
      const ee = u[Y] = $ ? lt(u[Y]) : ot(u[Y]);
      A(
        a[Y],
        ee,
        g,
        null,
        _,
        x,
        d,
        k,
        $
      );
    }
    S > z ? F(
      a,
      _,
      x,
      !0,
      !1,
      H
    ) : j(
      u,
      g,
      b,
      _,
      x,
      d,
      k,
      $,
      H
    );
  }, Fe = (a, u, g, b, _, x, d, k, $) => {
    let S = 0;
    const z = u.length;
    let H = a.length - 1, Y = z - 1;
    for (; S <= H && S <= Y; ) {
      const ee = a[S], oe = u[S] = $ ? lt(u[S]) : ot(u[S]);
      if (Dt(ee, oe))
        A(
          ee,
          oe,
          g,
          null,
          _,
          x,
          d,
          k,
          $
        );
      else
        break;
      S++;
    }
    for (; S <= H && S <= Y; ) {
      const ee = a[H], oe = u[Y] = $ ? lt(u[Y]) : ot(u[Y]);
      if (Dt(ee, oe))
        A(
          ee,
          oe,
          g,
          null,
          _,
          x,
          d,
          k,
          $
        );
      else
        break;
      H--, Y--;
    }
    if (S > H) {
      if (S <= Y) {
        const ee = Y + 1, oe = ee < z ? u[ee].el : b;
        for (; S <= Y; )
          A(
            null,
            u[S] = $ ? lt(u[S]) : ot(u[S]),
            g,
            oe,
            _,
            x,
            d,
            k,
            $
          ), S++;
      }
    } else if (S > Y)
      for (; S <= H; )
        Pe(a[S], _, x, !0), S++;
    else {
      const ee = S, oe = S, me = /* @__PURE__ */ new Map();
      for (S = oe; S <= Y; S++) {
        const Ne = u[S] = $ ? lt(u[S]) : ot(u[S]);
        Ne.key != null && me.set(Ne.key, S);
      }
      let pe, Se = 0;
      const Ee = Y - oe + 1;
      let Ge = !1, tt = 0;
      const pt = new Array(Ee);
      for (S = 0; S < Ee; S++) pt[S] = 0;
      for (S = ee; S <= H; S++) {
        const Ne = a[S];
        if (Se >= Ee) {
          Pe(Ne, _, x, !0);
          continue;
        }
        let nt;
        if (Ne.key != null)
          nt = me.get(Ne.key);
        else
          for (pe = oe; pe <= Y; pe++)
            if (pt[pe - oe] === 0 && Dt(Ne, u[pe])) {
              nt = pe;
              break;
            }
        nt === void 0 ? Pe(Ne, _, x, !0) : (pt[nt - oe] = S + 1, nt >= tt ? tt = nt : Ge = !0, A(
          Ne,
          u[nt],
          g,
          null,
          _,
          x,
          d,
          k,
          $
        ), Se++);
      }
      const ni = Ge ? ia(pt) : Ft;
      for (pe = ni.length - 1, S = Ee - 1; S >= 0; S--) {
        const Ne = oe + S, nt = u[Ne], si = u[Ne + 1], ii = Ne + 1 < z ? (
          // #13559, #14173 fallback to el placeholder for unresolved async component
          si.el || dn(si)
        ) : b;
        pt[S] === 0 ? A(
          null,
          nt,
          g,
          ii,
          _,
          x,
          d,
          k,
          $
        ) : Ge && (pe < 0 || S !== ni[pe] ? He(nt, g, ii, 2) : pe--);
      }
    }
  }, He = (a, u, g, b, _ = null) => {
    const { el: x, type: d, transition: k, children: $, shapeFlag: S } = a;
    if (S & 6) {
      He(a.component.subTree, u, g, b);
      return;
    }
    if (S & 128) {
      a.suspense.move(u, g, b);
      return;
    }
    if (S & 64) {
      d.move(a, u, g, ke);
      return;
    }
    if (d === we) {
      s(x, u, g);
      for (let H = 0; H < $.length; H++)
        He($[H], u, g, b);
      s(a.anchor, u, g);
      return;
    }
    if (d === In) {
      W(a, u, g);
      return;
    }
    if (b !== 2 && S & 1 && k)
      if (b === 0)
        k.persisted && !x[Be] ? s(x, u, g) : (k.beforeEnter(x), s(x, u, g), Ie(() => k.enter(x), _));
      else {
        const { leave: H, delayLeave: Y, afterLeave: ee } = k, oe = () => {
          a.ctx.isUnmounted ? i(x) : s(x, u, g);
        }, me = () => {
          const pe = x._isLeaving || !!x[Be];
          x._isLeaving && x[Be](
            !0
            /* cancelled */
          ), k.persisted && !pe ? oe() : H(x, () => {
            oe(), ee && ee();
          });
        };
        Y ? Y(x, oe, me) : me();
      }
    else
      s(x, u, g);
  }, Pe = (a, u, g, b = !1, _ = !1) => {
    const {
      type: x,
      props: d,
      ref: k,
      children: $,
      dynamicChildren: S,
      shapeFlag: z,
      patchFlag: H,
      dirs: Y,
      cacheIndex: ee,
      memo: oe
    } = a;
    if ((H === -2 || S && S.hasOnce) && (_ = !1), k != null && (dt(), cn(k, null, g, a, !0), ht()), ee != null && (!a.ctx || a.ctx === u) && (u.renderCache[ee] = void 0), z & 256 && u.ctx.deactivate(a))
      return;
    const me = z & 1 && Y, pe = !un(a);
    let Se;
    if (pe && (Se = d && d.onVnodeBeforeUnmount) && st(Se, u, a), z & 6)
      R(a.component, g, b);
    else {
      if (z & 128) {
        a.suspense.unmount(g, b);
        return;
      }
      me && Lt(a, null, u, "beforeUnmount"), z & 64 ? a.type.remove(
        a,
        u,
        g,
        ke,
        b
      ) : S && // #5154
      // when v-once is used inside a block, setBlockTracking(-1) marks the
      // parent block with hasOnce: true
      // so that it doesn't take the fast path during unmount - otherwise
      // components nested in v-once are never unmounted.
      !S.hasOnce && // #1153: fast path should not be taken for non-stable (v-for) fragments
      (x !== we || H > 0 && H & 64) ? F(
        S,
        u,
        g,
        !1,
        !0
      ) : (x === we && H & 384 || !_ && z & 16) && F($, u, g), b && Vt(a);
    }
    const Ee = oe != null && ee == null;
    (pe && (Se = d && d.onVnodeUnmounted) || me || Ee) && Ie(() => {
      Se && st(Se, u, a), me && Lt(a, null, u, "unmounted"), Ee && (a.el = null);
    }, g);
  }, Vt = (a) => {
    const { type: u, el: g, anchor: b, transition: _ } = a, x = u === we;
    if (x && !_) {
      Wt(g, b);
      return;
    }
    if (u === In) {
      T(a), _ && !_.persisted && _.afterLeave && _.afterLeave();
      return;
    }
    const d = x ? mn(a) : a, k = () => {
      x ? p(g) && Wt(g, b) : i(g), _ && !_.persisted && _.afterLeave && _.afterLeave();
    };
    if (d && d.shapeFlag & 1 && _ && !_.persisted) {
      const { leave: $, delayLeave: S } = _, z = d.el, H = () => $(z, k);
      S ? S(z, k, H) : H();
    } else
      k();
  }, Wt = (a, u) => {
    let g;
    for (; a !== u; )
      g = y(a), i(a), a = g;
    i(u);
  }, R = (a, u, g) => {
    const { bum: b, scope: _, job: x, subTree: d, um: k, m: $, a: S } = a;
    ki($), ki(S), b && fs(b), _.stop(), x ? (x.flags |= 8, Pe(d, a, u, g)) : d && (d.transition = a.vnode.transition, Pe(d, a, u, g)), k && Ie(k, u);
    const z = () => {
      a.isUnmounted = !0;
    };
    z.flags = 16, Ie(z, u);
  }, F = (a, u, g, b = !1, _ = !1, x = 0) => {
    for (let d = x; d < a.length; d++)
      Pe(a[d], u, g, b, _);
  }, de = (a) => {
    if (a.shapeFlag & 6)
      return de(a.component.subTree);
    if (a.shapeFlag & 128)
      return a.suspense.next();
    const u = y(a.anchor || a.el), g = u && u[ml];
    return g ? y(g) : u;
  }, et = (a, u, g) => {
    const b = a && u._vnode ? void 0 : a && a.component ? a.component.uid : fa();
    ul(() => {
      a == null ? u._vnode && Pe(u._vnode, null, null, !0) : A(
        u._vnode || null,
        a,
        u,
        null,
        null,
        null,
        g
      ), u._vnode = a;
    }, b);
  }, ke = {
    p: A,
    um: Pe,
    m: He,
    r: Vt,
    mt: ue,
    mc: j,
    pc: Z,
    pbc: N,
    n: de,
    o: e
  };
  return {
    render: et,
    hydrate: void 0,
    createApp: Bl(et)
  };
}
function bs({ type: e, props: t }, n) {
  return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n;
}
function Ot({ effect: e, job: t }, n) {
  n ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function sa(e, t) {
  return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function eo(e, t, n = !1) {
  const s = e.children, i = t.children;
  if (X(s) && X(i))
    for (let r = 0; r < s.length; r++) {
      const o = s[r];
      let l = i[r];
      l.shapeFlag & 1 && !l.dynamicChildren && ((l.patchFlag <= 0 || l.patchFlag === 32) && (l = i[r] = lt(i[r]), l.el = o.el), !n && l.patchFlag !== -2 && eo(o, l)), l.type === as && (l.patchFlag === -1 && (l = i[r] = lt(l)), l.el = o.el), l.type === In && (l = i[r] = lt(l), l.el = o.el, l.anchor = o.anchor), l.type === Oe && !l.el && (l.el = o.el);
    }
}
function ia(e) {
  const t = e.slice(), n = [0];
  let s, i, r, o, l;
  const c = e.length;
  for (s = 0; s < c; s++) {
    const h = e[s];
    if (h !== 0) {
      if (i = n[n.length - 1], e[i] < h) {
        t[s] = i, n.push(s);
        continue;
      }
      for (r = 0, o = n.length - 1; r < o; )
        l = r + o >> 1, e[n[l]] < h ? r = l + 1 : o = l;
      h < e[n[r]] && (r > 0 && (t[s] = n[r - 1]), n[r] = s);
    }
  }
  for (r = n.length, o = n[r - 1]; r-- > 0; )
    n[r] = o, o = t[o];
  return n;
}
function to(e) {
  const t = e.subTree.component;
  if (t)
    return t.asyncDep && !t.asyncResolved ? t : to(t);
}
function ki(e) {
  if (e)
    for (let t = 0; t < e.length; t++)
      e[t].flags |= 8;
}
function dn(e) {
  if (e.placeholder)
    return e.placeholder;
  const t = e.component;
  if (t)
    return dn(t.subTree);
  const n = e.suspense;
  return n && n.activeBranch ? dn(n.activeBranch) : null;
}
const no = (e) => e.__isSuspense, ra = /* @__PURE__ */ Symbol("_deferredEnter");
function oa(e, t) {
  t && t.pendingBranch ? X(e) ? t.effects.push(...e) : t.effects.push(e) : cl(e);
}
const we = /* @__PURE__ */ Symbol.for("v-fgt"), as = /* @__PURE__ */ Symbol.for("v-txt"), Oe = /* @__PURE__ */ Symbol.for("v-cmt"), In = /* @__PURE__ */ Symbol.for("v-stc"), Bt = [];
let We = null;
function q(e = !1) {
  Bt.push(We = e ? null : []);
}
function so() {
  Bt.pop(), We = Bt[Bt.length - 1] || null;
}
let yn = 1;
function qn(e, t = !1) {
  yn += e, e < 0 && We && t && (We.hasOnce = !0);
}
function io(e) {
  return e.dynamicChildren = yn > 0 ? We || Ft : null, so(), yn > 0 && We && We.push(e), e;
}
function G(e, t, n, s, i, r) {
  return io(
    v(
      e,
      t,
      n,
      s,
      i,
      r,
      !0
    )
  );
}
function Mt(e, t, n, s, i) {
  return io(
    Q(
      e,
      t,
      n,
      s,
      i,
      !0
    )
  );
}
function bn(e) {
  return e ? e.__v_isVNode === !0 : !1;
}
function Dt(e, t) {
  return e.type === t.type && e.key === t.key;
}
const ro = ({ key: e }) => e ?? null, jn = ({
  ref: e,
  ref_key: t,
  ref_for: n
}) => (typeof e == "number" && (e = "" + e), e != null ? xe(e) || /* @__PURE__ */ $e(e) || te(e) ? { i: Ve, r: e, k: t, f: !!n } : e : null);
function v(e, t = null, n = null, s = 0, i = null, r = e === we ? 0 : 1, o = !1, l = !1) {
  const c = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e,
    props: t,
    key: t && ro(t),
    ref: t && jn(t),
    scopeId: Ar,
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
    shapeFlag: r,
    patchFlag: s,
    dynamicProps: i,
    dynamicChildren: null,
    appContext: null,
    ctx: Ve
  };
  return l ? (Kn(c, n), r & 128 && e.normalize(c)) : n && (c.shapeFlag |= xe(n) ? 8 : 16), yn > 0 && // avoid a block node from tracking itself
  !o && // has current parent block
  We && // presence of a patch flag indicates this node needs patching on updates.
  // component nodes also should always be patched, because even if the
  // component doesn't need to update, it needs to persist the instance on to
  // the next vnode so that it can be properly unmounted later.
  (c.patchFlag > 0 || r & 6) && // the EVENTS flag is only for hydration and if it is the only flag, the
  // vnode should not be considered dynamic due to handler caching.
  c.patchFlag !== 32 && We.push(c), c;
}
const Q = la;
function la(e, t = null, n = null, s = 0, i = null, r = !1) {
  if ((!e || e === Hr) && (e = Oe), bn(e)) {
    const l = Et(
      e,
      t,
      !0
      /* mergeRef: true */
    );
    if (n && Kn(l, n), yn > 0 && !r && We) {
      const c = l.shapeFlag & 6 ? We.indexOf(e) : -1;
      c > -1 ? We[c] = l : We.push(l);
    }
    return l.patchFlag = -2, l;
  }
  if (ya(e) && (e = e.__vccOpts), t) {
    t = aa(t);
    let { class: l, style: c } = t;
    l && !xe(l) && (t.class = _t(l)), he(c) && (/* @__PURE__ */ Xs(c) && !X(c) && (c = Ce({}, c)), t.style = Gt(c));
  }
  const o = xe(e) ? 1 : no(e) ? 128 : is(e) ? 64 : he(e) ? 4 : te(e) ? 2 : 0;
  return v(
    e,
    t,
    n,
    s,
    i,
    o,
    r,
    !0
  );
}
function aa(e) {
  return e ? /* @__PURE__ */ Xs(e) ? Ce({}, e) : Gr(e) ? Ce({}, e[uo] || e) : e : null;
}
function Et(e, t, n = !1, s = !1) {
  const { props: i, ref: r, patchFlag: o, children: l, transition: c } = e, h = t ? ca(i || {}, t) : i, f = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e.type,
    props: h,
    key: h && ro(h),
    ref: t && t.ref ? (
      // #2078 in the case of <component :is="vnode" ref="extra"/>
      // if the vnode itself already has a ref, cloneVNode will need to merge
      // the refs so the single vnode can be set on multiple refs
      n && r ? X(r) ? r.concat(jn(t)) : [r, jn(t)] : jn(t)
    ) : r,
    scopeId: e.scopeId,
    slotScopeIds: e.slotScopeIds,
    children: l,
    target: e.target,
    targetStart: e.targetStart,
    targetAnchor: e.targetAnchor,
    staticCount: e.staticCount,
    shapeFlag: e.shapeFlag,
    // if the vnode is cloned with extra props, we can no longer assume its
    // existing patch flag to be reliable and need to add the FULL_PROPS flag.
    // note: preserve flag for fragments since they use the flag for children
    // fast paths only.
    patchFlag: t && e.type !== we ? o === -1 ? 16 : o | 16 : o,
    dynamicProps: e.dynamicProps,
    dynamicChildren: e.dynamicChildren,
    appContext: e.appContext,
    dirs: e.dirs,
    transition: c,
    // These should technically only be non-null on mounted VNodes. However,
    // they *should* be copied for kept-alive vnodes. So we just always copy
    // them since them being non-null during a mount doesn't affect the logic as
    // they will simply be overwritten.
    component: e.component,
    suspense: e.suspense,
    ssContent: e.ssContent && Et(e.ssContent),
    ssFallback: e.ssFallback && Et(e.ssFallback),
    placeholder: e.placeholder,
    el: e.el,
    anchor: e.anchor,
    ctx: e.ctx,
    ce: e.ce,
    cacheIndex: e.cacheIndex
  };
  return c && s && Nt(
    f,
    c.clone(f)
  ), f;
}
function Te(e = " ", t = 0) {
  return Q(as, null, e, t);
}
function fe(e = "", t = !1) {
  return t ? (q(), Mt(Oe, null, e)) : Q(Oe, null, e);
}
function ot(e) {
  return e == null || typeof e == "boolean" ? Q(Oe) : X(e) ? Q(
    we,
    null,
    // #3666, avoid reference pollution when reusing vnode
    e.slice()
  ) : bn(e) ? lt(e) : Q(as, null, String(e));
}
function lt(e) {
  return e.el === null && e.patchFlag !== -1 || e.memo ? e : Et(e);
}
function Kn(e, t) {
  let n = 0;
  const { shapeFlag: s } = e;
  if (t == null)
    t = null;
  else if (X(t))
    n = 16;
  else if (typeof t == "object")
    if (s & 65) {
      const i = t.default;
      i && (i._c && (i._d = !1), Kn(e, i()), i._c && (i._d = !0));
      return;
    } else {
      n = 32;
      const i = t._;
      !i && !Gr(t) ? t._ctx = Ve : i === 3 && Ve && (Ve.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
    }
  else if (te(t)) {
    if (s & 65) {
      Kn(e, { default: t });
      return;
    }
    t = { default: t, _ctx: Ve }, n = 32;
  } else
    t = String(t), s & 64 ? (n = 16, t = [Te(t)]) : n = 8;
  e.children = t, e.shapeFlag |= n;
}
function ca(...e) {
  const t = {};
  for (let n = 0; n < e.length; n++) {
    const s = e[n];
    for (const i in s)
      if (i === "class")
        t.class !== s.class && (t.class = _t([t.class, s.class]));
      else if (i === "style")
        t.style = Gt([t.style, s.style]);
      else if (Yn(i)) {
        const r = t[i], o = s[i];
        o && r !== o && !(X(r) && r.includes(o)) ? t[i] = r ? [].concat(r, o) : o : o == null && r == null && // mergeProps({ 'onUpdate:modelValue': undefined }) should not retain
        // the model listener.
        !Jn(i) && (t[i] = o);
      } else i !== "" && (t[i] = s[i]);
  }
  return t;
}
function st(e, t, n, s = null) {
  ze(e, t, 7, [
    n,
    s
  ]);
}
const ua = /* @__PURE__ */ Vr();
let oo = 0;
function fa() {
  return oo;
}
function da(e, t, n) {
  const s = e.type, i = (t ? t.appContext : e.appContext) || ua, r = {
    uid: oo++,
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
    scope: new or(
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
    propsOptions: Jr(s, i),
    emitsOptions: Wr(s, i),
    // emit
    emit: null,
    // to be set immediately
    emitted: null,
    // props default value
    propsDefaults: ye,
    // inheritAttrs
    inheritAttrs: s.inheritAttrs,
    // state
    ctx: ye,
    data: ye,
    props: ye,
    attrs: ye,
    slots: ye,
    refs: ye,
    setupState: ye,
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
  return r.ctx = { _: r }, r.root = t ? t.root : r, r.emit = Wl.bind(null, r), e.ce && e.ce(r), r;
}
let Le = null;
const lo = () => Le || Ve;
let Un, _n;
{
  const e = Qn(), t = (n, s) => {
    let i;
    return (i = e[n]) || (i = e[n] = []), i.push(s), (r) => {
      i.length > 1 ? i.forEach((o) => o(r)) : i[0](r);
    };
  };
  Un = t(
    "__VUE_INSTANCE_SETTERS__",
    (n) => Le = n
  ), _n = t(
    "__VUE_SSR_SETTERS__",
    (n) => wn = n
  );
}
const Sn = (e) => {
  const t = Le;
  return Un(e), e.scope.on(), () => {
    e.scope.off(), Un(t);
  };
}, Ci = () => {
  Le && Le.scope.off(), Un(null);
};
function ao(e) {
  return e.vnode.shapeFlag & 4;
}
let wn = !1;
function ha(e, t = !1, n = !1) {
  t && _n(t);
  const { props: s, children: i } = e.vnode, r = ao(e);
  Yl(e, s, r, t), Ql(e, i, n || t);
  const o = r ? pa(e, t) : void 0;
  return t && _n(!1), o;
}
function pa(e, t) {
  const n = e.type;
  e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, Rl);
  const { setup: s } = n;
  if (s) {
    dt();
    const i = e.setupContext = s.length > 1 ? ma(e) : null, r = Sn(e), o = Cn(
      s,
      e,
      0,
      [
        e.props,
        i
      ]
    ), l = Qi(o);
    if (ht(), r(), (l || e.sp) && !un(e) && Dr(e), l) {
      if (o.then(Ci, Ci), t)
        return o.then((c) => {
          _n(!0);
          try {
            Si(e, c, t);
          } finally {
            _n(!1);
          }
        }).catch((c) => {
          ns(c, e, 0, void 0, !0), e.ssrRender = (h, f) => f("<!---->");
        });
      e.asyncDep = o;
    } else
      Si(e, o);
  } else
    co(e);
}
function Si(e, t, n) {
  te(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : he(t) && (e.setupState = Cr(t)), co(e);
}
function co(e, t, n) {
  const s = e.type;
  e.render || (e.render = s.render || ut);
  {
    const i = Sn(e);
    dt();
    try {
      Il(e);
    } finally {
      ht(), i();
    }
  }
}
const uo = /* @__PURE__ */ Symbol(), ga = {
  get(e, t) {
    return Ae(e, "get", ""), t === uo ? e : e[t];
  }
};
function ma(e) {
  const t = (n) => {
    e.exposed = n || {};
  };
  return {
    attrs: new Proxy(e.attrs, ga),
    slots: e.slots,
    emit: e.emit,
    expose: t
  };
}
function cs(e) {
  return e.exposed ? e.exposeProxy || (e.exposeProxy = new Proxy(Cr(el(e.exposed)), {
    get(t, n) {
      if (n in t)
        return t[n];
      if (n in fn)
        return fn[n](e);
    },
    has(t, n) {
      return n in t || n in fn;
    }
  })) : e.proxy;
}
function va(e, t = !0) {
  return te(e) ? e.displayName || e.name : e.name || t && e.__name;
}
function ya(e) {
  return te(e) && "__vccOpts" in e;
}
const ct = (e, t) => /* @__PURE__ */ il(e, t, wn);
function zn(e, t, n) {
  try {
    qn(-1);
    const s = arguments.length;
    return s === 2 ? he(t) && !X(t) ? bn(t) ? Q(e, null, [t]) : Q(e, t) : Q(e, null, t) : (s > 3 ? n = Array.prototype.slice.call(arguments, 2) : s === 3 && bn(n) && (n = [n]), Q(e, t, n));
  } finally {
    qn(1);
  }
}
const ba = "3.5.48";
let Ds;
const Mi = typeof window < "u" && window.trustedTypes;
if (Mi)
  try {
    Ds = /* @__PURE__ */ Mi.createPolicy("vue", {
      createHTML: (e) => e
    });
  } catch {
  }
const fo = Ds ? (e) => Ds.createHTML(e) : (e) => e, _a = "http://www.w3.org/2000/svg", wa = "http://www.w3.org/1998/Math/MathML", vt = typeof document < "u" ? document : null, Ti = vt && /* @__PURE__ */ vt.createElement("template"), xa = {
  insert: (e, t, n) => {
    t.insertBefore(e, n || null);
  },
  remove: (e) => {
    const t = e.parentNode;
    t && t.removeChild(e);
  },
  createElement: (e, t, n, s) => {
    const i = t === "svg" ? vt.createElementNS(_a, e) : t === "mathml" ? vt.createElementNS(wa, e) : n ? vt.createElement(e, { is: n }) : vt.createElement(e);
    return e === "select" && s && s.multiple != null && i.setAttribute("multiple", s.multiple), i;
  },
  createText: (e) => vt.createTextNode(e),
  createComment: (e) => vt.createComment(e),
  setText: (e, t) => {
    e.nodeValue = t;
  },
  setElementText: (e, t) => {
    e.textContent = t;
  },
  parentNode: (e) => e.parentNode,
  nextSibling: (e) => e.nextSibling,
  querySelector: (e) => vt.querySelector(e),
  setScopeId(e, t) {
    e.setAttribute(t, "");
  },
  // __UNSAFE__
  // Reason: innerHTML.
  // Static content here can only come from compiled templates.
  // As long as the user only uses trusted templates, this is safe.
  insertStaticContent(e, t, n, s, i, r) {
    const o = n ? n.previousSibling : t.lastChild;
    if (i && (i === r || i.nextSibling))
      for (; t.insertBefore(i.cloneNode(!0), n), !(i === r || !(i = i.nextSibling)); )
        ;
    else {
      Ti.innerHTML = fo(
        s === "svg" ? `<svg>${e}</svg>` : s === "mathml" ? `<math>${e}</math>` : e
      );
      const l = Ti.content;
      if (s === "svg" || s === "mathml") {
        const c = l.firstChild;
        for (; c.firstChild; )
          l.appendChild(c.firstChild);
        l.removeChild(c);
      }
      t.insertBefore(l, n);
    }
    return [
      // first
      o ? o.nextSibling : t.firstChild,
      // last
      n ? n.previousSibling : t.lastChild
    ];
  }
}, kt = "transition", Qt = "animation", xn = /* @__PURE__ */ Symbol("_vtc"), ho = {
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
}, ka = /* @__PURE__ */ Ce(
  {},
  Pr,
  ho
), Ca = (e) => (e.displayName = "Transition", e.props = ka, e), $i = /* @__PURE__ */ Ca(
  (e, { slots: t }) => zn(bl, Sa(e), t)
), Pt = (e, t = []) => {
  X(e) ? e.forEach((n) => n(...t)) : e && e(...t);
}, Ei = (e) => e ? X(e) ? e.some((t) => t.length > 1) : e.length > 1 : !1;
function Sa(e) {
  const t = {};
  for (const M in e)
    M in ho || (t[M] = e[M]);
  if (e.css === !1)
    return t;
  const {
    name: n = "v",
    type: s,
    duration: i,
    enterFromClass: r = `${n}-enter-from`,
    enterActiveClass: o = `${n}-enter-active`,
    enterToClass: l = `${n}-enter-to`,
    appearFromClass: c = r,
    appearActiveClass: h = o,
    appearToClass: f = l,
    leaveFromClass: p = `${n}-leave-from`,
    leaveActiveClass: y = `${n}-leave-active`,
    leaveToClass: E = `${n}-leave-to`
  } = e, C = Ma(i), A = C && C[0], L = C && C[1], {
    onBeforeEnter: U,
    onEnter: P,
    onEnterCancelled: W,
    onLeave: T,
    onLeaveCancelled: K,
    onBeforeAppear: I = U,
    onAppear: V = P,
    onAppearCancelled: j = W
  } = t, O = (M, J, ue, ne) => {
    M._enterResolve = void 0, M._enterCancelled = ne, Rt(M, J ? f : l), Rt(M, J ? h : o), ue && ue();
  }, N = (M, J) => {
    M._leaveResolve = void 0, M._isLeaving = !1, Rt(M, p), Rt(M, E), Rt(M, y), J && J();
  }, B = (M) => (J, ue) => {
    const ne = M ? V : P, w = () => {
      J._enterResolve === w && O(J, M, ue);
    };
    J._enterResolve = w, Pt(ne, [J, w]), Ai(() => {
      Rt(J, M ? c : r), J._enterResolve === w && (mt(J, M ? f : l), Ei(ne) || Li(J, s, A, w));
    });
  };
  return Ce(t, {
    onBeforeEnter(M) {
      Pt(U, [M]), mt(M, r), mt(M, o);
    },
    onBeforeAppear(M) {
      Pt(I, [M]), mt(M, c), mt(M, h);
    },
    onEnter: B(!1),
    onAppear: B(!0),
    onLeave(M, J) {
      M._isLeaving = !0;
      const ue = () => {
        M._leaveResolve === ue && N(M, J);
      };
      M._leaveResolve = ue, mt(M, p), M._enterCancelled ? (mt(M, y), Ri(M)) : (Ri(M), mt(M, y)), Ai(() => {
        M._leaveResolve === ue && (Rt(M, p), mt(M, E), Ei(T) || Li(M, s, L, ue));
      }), Pt(T, [M, ue]);
    },
    onEnterCancelled(M) {
      O(M, !1, void 0, !0), Pt(W, [M]);
    },
    onAppearCancelled(M) {
      O(M, !0, void 0, !0), Pt(j, [M]);
    },
    onLeaveCancelled(M) {
      N(M), Pt(K, [M]);
    }
  });
}
function Ma(e) {
  if (e == null)
    return null;
  if (he(e))
    return [_s(e.enter), _s(e.leave)];
  {
    const t = _s(e);
    return [t, t];
  }
}
function _s(e) {
  return Mo(e);
}
function mt(e, t) {
  t.split(/\s+/).forEach((n) => n && e.classList.add(n)), (e[xn] || (e[xn] = /* @__PURE__ */ new Set())).add(t);
}
function Rt(e, t) {
  t.split(/\s+/).forEach((s) => s && e.classList.remove(s));
  const n = e[xn];
  n && (n.delete(t), n.size || (e[xn] = void 0));
}
function Ai(e) {
  requestAnimationFrame(() => {
    requestAnimationFrame(e);
  });
}
let Ta = 0;
function Li(e, t, n, s) {
  const i = e._endId = ++Ta, r = () => {
    i === e._endId && s();
  };
  if (n != null)
    return setTimeout(r, n);
  const { type: o, timeout: l, propCount: c } = $a(e, t);
  if (!o)
    return s();
  const h = o + "end";
  let f = 0;
  const p = () => {
    e.removeEventListener(h, y), r();
  }, y = (E) => {
    E.target === e && ++f >= c && p();
  };
  setTimeout(() => {
    f < c && p();
  }, l + 1), e.addEventListener(h, y);
}
function $a(e, t) {
  const n = window.getComputedStyle(e), s = (C) => (n[C] || "").split(", "), i = s(`${kt}Delay`), r = s(`${kt}Duration`), o = Oi(i, r), l = s(`${Qt}Delay`), c = s(`${Qt}Duration`), h = Oi(l, c);
  let f = null, p = 0, y = 0;
  t === kt ? o > 0 && (f = kt, p = o, y = r.length) : t === Qt ? h > 0 && (f = Qt, p = h, y = c.length) : (p = Math.max(o, h), f = p > 0 ? o > h ? kt : Qt : null, y = f ? f === kt ? r.length : c.length : 0);
  const E = f === kt && /\b(?:transform|all)(?:,|$)/.test(
    s(`${kt}Property`).toString()
  );
  return {
    type: f,
    timeout: p,
    propCount: y,
    hasTransform: E
  };
}
function Oi(e, t) {
  for (; e.length < t.length; )
    e = e.concat(e);
  return Math.max(...t.map((n, s) => Pi(n) + Pi(e[s])));
}
function Pi(e) {
  return e === "auto" ? 0 : Number(e.slice(0, -1).replace(",", ".")) * 1e3;
}
function Ri(e) {
  return (e ? e.ownerDocument : document).body.offsetHeight;
}
function Ea(e, t, n) {
  const s = e[xn];
  s && (t = (t ? [t, ...s] : [...s]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
}
const Gn = /* @__PURE__ */ Symbol("_vod"), po = /* @__PURE__ */ Symbol("_vsh"), Aa = {
  // used for prop mismatch check during hydration
  name: "show",
  beforeMount(e, { value: t }, n) {
    e[Gn] = La(e, n);
    const { transition: s } = n;
    s && t ? s.beforeEnter(e) : en(e, t);
  },
  mounted(e, { value: t }, { transition: n }) {
    n && t && n.enter(e);
  },
  updated(e, { value: t, oldValue: n }, { transition: s }) {
    !t != !n && (s ? t ? (s.beforeEnter(e), en(e, !0), s.enter(e)) : s.leave(e, () => {
      en(e, !1);
    }) : en(e, t));
  },
  beforeUnmount(e, { value: t }) {
    en(e, t);
  }
};
function en(e, t) {
  e.style.display = t ? e[Gn] : "none", e[po] = !t;
}
let En;
function La(e, { props: t }) {
  let n = e.style.display;
  const s = t && t.style;
  return n === "none" && s && (go(En || (En = document.createElement("div")), null, s), n = En.style.display, En.style.cssText = ""), n === "none" ? "" : n;
}
const Oa = /* @__PURE__ */ Symbol(""), Pa = /(?:^|;)\s*display\s*:/;
function go(e, t, n) {
  const s = e.style, i = xe(n);
  let r = !1;
  if (n && !i) {
    if (t)
      if (xe(t))
        for (const o of t.split(";")) {
          const l = o.slice(0, o.indexOf(":")).trim();
          n[l] == null && sn(s, l, "");
        }
      else
        for (const o in t)
          n[o] == null && sn(s, o, "");
    for (const o in n) {
      o === "display" && (r = !0);
      const l = n[o];
      l != null ? Ia(
        e,
        o,
        !xe(t) && t ? t[o] : void 0,
        l
      ) || sn(s, o, l) : sn(s, o, "");
    }
  } else if (i) {
    if (t !== n) {
      const o = s[Oa];
      o && (n += ";" + o), s.cssText = n, r = Pa.test(n);
    }
  } else t && e.removeAttribute("style");
  Gn in e && ((!i || t !== n) && (e[Gn] = r ? s.display : ""), e[po] && (s.display = "none"));
}
const An = /\s*!important$/;
function sn(e, t, n) {
  if (X(n))
    n.forEach((s) => sn(e, t, s));
  else if (n == null && (n = ""), t.startsWith("--"))
    An.test(n) ? e.setProperty(t, n.replace(An, ""), "important") : e.setProperty(t, n);
  else {
    const s = Ra(e, t);
    An.test(n) ? e.setProperty(
      At(s),
      n.replace(An, ""),
      "important"
    ) : e[s] = n;
  }
}
const Ii = ["Webkit", "Moz", "ms"], ws = {};
function Ra(e, t) {
  const n = ws[t];
  if (n)
    return n;
  let s = De(t);
  if (s !== "filter" && s in e)
    return ws[t] = s;
  s = Zn(s);
  for (let i = 0; i < Ii.length; i++) {
    const r = Ii[i] + s;
    if (r in e)
      return ws[t] = r;
  }
  return t;
}
function Ia(e, t, n, s) {
  return e.tagName === "TEXTAREA" && (t === "width" || t === "height") && xe(s) && n === s;
}
const ji = "http://www.w3.org/1999/xlink";
function Di(e, t, n, s, i, r = Oo(t)) {
  s && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(ji, t.slice(6, t.length)) : e.setAttributeNS(ji, t, n) : n == null || r && !sr(n) ? e.removeAttribute(t) : e.setAttribute(
    t,
    r ? "" : ft(n) ? String(n) : n
  );
}
function Fi(e, t, n, s, i) {
  if (t === "innerHTML" || t === "textContent") {
    n != null && (e[t] = t === "innerHTML" ? fo(n) : n);
    return;
  }
  const r = e.tagName;
  if (t === "value" && r !== "PROGRESS" && // custom elements may use _value internally
  !r.includes("-")) {
    const l = r === "OPTION" ? e.getAttribute("value") || "" : e.value, c = n == null ? (
      // #11647: value should be set as empty string for null and undefined,
      // but <input type="checkbox"> should be set as 'on'.
      e.type === "checkbox" ? "on" : ""
    ) : String(n);
    (l !== c || !("_value" in e)) && (e.value = c), n == null && e.removeAttribute(t), e._value = n;
    return;
  }
  let o = !1;
  if (n === "" || n == null) {
    const l = typeof e[t];
    l === "boolean" ? n = sr(n) : n == null && l === "string" ? (n = "", o = !0) : l === "number" && (n = 0, o = !0);
  }
  try {
    e[t] = n;
  } catch {
  }
  o && e.removeAttribute(i || t);
}
function ja(e, t, n, s) {
  e.addEventListener(t, n, s);
}
function Da(e, t, n, s) {
  e.removeEventListener(t, n, s);
}
const Hi = /* @__PURE__ */ Symbol("_vei");
function Fa(e, t, n, s, i = null) {
  const r = e[Hi] || (e[Hi] = {}), o = r[t];
  if (s && o)
    o.value = s;
  else {
    const [l, c] = Ba(t);
    if (s) {
      const h = r[t] = qa(
        s,
        i
      );
      ja(e, l, h, c);
    } else o && (Da(e, l, o, c), r[t] = void 0);
  }
}
const Ha = /(Once|Passive|Capture)$/, Na = /^on:?(?:Once|Passive|Capture)$/;
function Ba(e) {
  let t, n;
  for (; (n = e.match(Ha)) && !Na.test(e); )
    t || (t = {}), e = e.slice(0, e.length - n[1].length), t[n[1].toLowerCase()] = !0;
  return [e[2] === ":" ? e.slice(3) : At(e.slice(2)), t];
}
let xs = 0;
const Va = /* @__PURE__ */ Promise.resolve(), Wa = () => xs || (Va.then(() => xs = 0), xs = Date.now());
function qa(e, t) {
  const n = (s) => {
    if (!s._vts)
      s._vts = Date.now();
    else if (s._vts <= n.attached)
      return;
    const i = n.value;
    if (X(i)) {
      const r = s.stopImmediatePropagation;
      s.stopImmediatePropagation = () => {
        r.call(s), s._stopped = !0;
      };
      const o = i.slice(), l = [s];
      for (let c = 0; c < o.length && !s._stopped; c++) {
        const h = o[c];
        h && ze(
          h,
          t,
          5,
          l
        );
      }
    } else
      ze(
        i,
        t,
        5,
        [s]
      );
  };
  return n.value = e, n.attached = Wa(), n;
}
const Ni = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // lowercase letter
e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, Ka = (e, t, n, s, i, r) => {
  const o = i === "svg";
  t === "class" ? Ea(e, s, o) : t === "style" ? go(e, n, s) : Yn(t) ? Jn(t) || Fa(e, t, n, s, r) : (t[0] === "." ? (t = t.slice(1), !0) : t[0] === "^" ? (t = t.slice(1), !1) : Ua(e, t, s, o)) ? (Fi(e, t, s), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && Di(e, t, s, o, r, t !== "value")) : /* #11081 force set props for possible async custom element */ e._isVueCE && // #12408 check if it's declared prop or it's async custom element
  (za(e, t) || // @ts-expect-error _def is private
  e._def.__asyncLoader && (/[A-Z]/.test(t) || !xe(s))) ? Fi(e, De(t), s, r, t) : (t === "true-value" ? e._trueValue = s : t === "false-value" && (e._falseValue = s), Di(e, t, s, o));
};
function Ua(e, t, n, s) {
  if (s)
    return !!(t === "innerHTML" || t === "textContent" || t in e && Ni(t) && te(n));
  if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "sandbox" && e.tagName === "IFRAME" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA")
    return !1;
  if (t === "width" || t === "height") {
    const i = e.tagName;
    if (i === "IMG" || i === "VIDEO" || i === "CANVAS" || i === "SOURCE")
      return !1;
  }
  return Ni(t) && xe(n) ? !1 : t in e;
}
function za(e, t) {
  const n = (
    // @ts-expect-error _def is private
    e._def.props
  );
  if (!n)
    return !1;
  const s = De(t);
  return Array.isArray(n) ? n.some((i) => De(i) === s) : Object.keys(n).some((i) => De(i) === s);
}
const Ga = ["ctrl", "shift", "alt", "meta"], Ya = {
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
  exact: (e, t) => Ga.some((n) => e[`${n}Key`] && !t.includes(n))
}, Xe = (e, t) => {
  if (!e) return e;
  const n = e._withMods || (e._withMods = {}), s = t.join(".");
  return n[s] || (n[s] = ((i, ...r) => {
    for (let o = 0; o < t.length; o++) {
      const l = Ya[t[o]];
      if (l && l(i, t)) return;
    }
    return e(i, ...r);
  }));
}, Ja = {
  esc: "escape",
  space: " ",
  up: "arrow-up",
  left: "arrow-left",
  right: "arrow-right",
  down: "arrow-down",
  delete: "backspace"
}, Ln = (e, t) => {
  const n = e._withKeys || (e._withKeys = {}), s = t.join("."), i = n[s];
  if (i) return i;
  const r = t.some((o) => o === "left" || o === "right");
  return n[s] = ((o) => {
    if (!("key" in o))
      return r ? e(o) : void 0;
    const l = At(o.key);
    if (t.some(
      (c) => c === l || Ja[c] === l
    ))
      return e(o);
  });
}, Xa = /* @__PURE__ */ Ce({ patchProp: Ka }, xa);
let Bi;
function Za() {
  return Bi || (Bi = ta(Xa));
}
const Qa = ((...e) => {
  const t = Za().createApp(...e), { mount: n } = t;
  return t.mount = (s) => {
    const i = tc(s);
    if (!i) return;
    const r = t._component;
    !te(r) && !r.render && !r.template && (r.template = i.innerHTML), i.nodeType === 1 && (i.textContent = "");
    const o = n(i, !1, ec(i));
    return i instanceof Element && (i.removeAttribute("v-cloak"), i.setAttribute("data-v-app", "")), o;
  }, t;
});
function ec(e) {
  if (e instanceof SVGElement)
    return "svg";
  if (typeof MathMLElement == "function" && e instanceof MathMLElement)
    return "mathml";
}
function tc(e) {
  return xe(e) ? document.querySelector(e) : e;
}
const Vi = (e) => e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), nc = (e) => e.replace(
  /^([A-Z])|[\s-_]+(\w)/g,
  (t, n, s) => s ? s.toUpperCase() : n.toLowerCase()
), sc = (e) => {
  const t = nc(e);
  return t.charAt(0).toUpperCase() + t.slice(1);
}, ic = (...e) => e.filter((t, n, s) => !!t && t.trim() !== "" && s.indexOf(t) === n).join(" ").trim();
var On = {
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
const rc = ({ size: e, strokeWidth: t = 2, absoluteStrokeWidth: n, color: s, iconNode: i, name: r, class: o, ...l }, { slots: c }) => zn(
  "svg",
  {
    ...On,
    width: e || On.width,
    height: e || On.height,
    stroke: s || On.stroke,
    "stroke-width": n ? Number(t) * 24 / Number(e) : t,
    class: ic(
      "lucide",
      ...r ? [`lucide-${Vi(sc(r))}-icon`, `lucide-${Vi(r)}`] : ["lucide-icon"]
    ),
    ...l
  },
  [...i.map((h) => zn(...h)), ...c.default ? [c.default()] : []]
);
const be = (e, t) => (n, { slots: s }) => zn(
  rc,
  {
    ...n,
    iconNode: t,
    name: e
  },
  s
);
const oc = be("arrow-down-wide-narrow", [
  ["path", { d: "m3 16 4 4 4-4", key: "1co6wj" }],
  ["path", { d: "M7 20V4", key: "1yoxec" }],
  ["path", { d: "M11 4h10", key: "1w87gc" }],
  ["path", { d: "M11 8h7", key: "djye34" }],
  ["path", { d: "M11 12h4", key: "q8tih4" }]
]);
const Fs = be("arrow-up-right", [
  ["path", { d: "M7 7h10v10", key: "1tivn9" }],
  ["path", { d: "M7 17 17 7", key: "1vkiza" }]
]);
const lc = be("building-2", [
  ["path", { d: "M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z", key: "1b4qmf" }],
  ["path", { d: "M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2", key: "i71pzd" }],
  ["path", { d: "M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2", key: "10jefs" }],
  ["path", { d: "M10 6h4", key: "1itunk" }],
  ["path", { d: "M10 10h4", key: "tcdvrf" }],
  ["path", { d: "M10 14h4", key: "kelpxr" }],
  ["path", { d: "M10 18h4", key: "1ulq68" }]
]);
const Hs = be("chevron-left", [
  ["path", { d: "m15 18-6-6 6-6", key: "1wnfg3" }]
]);
const Ns = be("chevron-right", [
  ["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]
]);
const Wi = be("eye-off", [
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
const ac = be("folder-open", [
  [
    "path",
    {
      d: "m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2",
      key: "usdka0"
    }
  ]
]);
const cc = be("folder", [
  [
    "path",
    {
      d: "M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z",
      key: "1kt360"
    }
  ]
]);
const uc = be("gallery-horizontal-end", [
  ["path", { d: "M2 7v10", key: "a2pl2d" }],
  ["path", { d: "M6 5v14", key: "1kq3d7" }],
  ["rect", { width: "12", height: "18", x: "10", y: "3", rx: "2", key: "13i7bc" }]
]);
const fc = be("grid-3x3", [
  ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
  ["path", { d: "M3 9h18", key: "1pudct" }],
  ["path", { d: "M3 15h18", key: "5xshup" }],
  ["path", { d: "M9 3v18", key: "fh3hqa" }],
  ["path", { d: "M15 3v18", key: "14nvp0" }]
]);
const dc = be("languages", [
  ["path", { d: "m5 8 6 6", key: "1wu5hv" }],
  ["path", { d: "m4 14 6-6 2-3", key: "1k1g8d" }],
  ["path", { d: "M2 5h12", key: "or177f" }],
  ["path", { d: "M7 2h1", key: "1t2jsx" }],
  ["path", { d: "m22 22-5-10-5 10", key: "don7ne" }],
  ["path", { d: "M14 18h6", key: "1m8k6r" }]
]);
const hc = be("layers", [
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
const qi = be("library-big", [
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
const pc = be("minus", [["path", { d: "M5 12h14", key: "1ays0h" }]]);
const gc = be("pencil", [
  [
    "path",
    {
      d: "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",
      key: "1a8usu"
    }
  ],
  ["path", { d: "m15 5 4 4", key: "1mk7zo" }]
]);
const ks = be("plus", [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "M12 5v14", key: "s699le" }]
]);
const mc = be("refresh-cw", [
  ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
  ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
  ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
  ["path", { d: "M8 16H3v5", key: "1cv678" }]
]);
const vc = be("scan", [
  ["path", { d: "M3 7V5a2 2 0 0 1 2-2h2", key: "aa7l1z" }],
  ["path", { d: "M17 3h2a2 2 0 0 1 2 2v2", key: "4qcy5o" }],
  ["path", { d: "M21 17v2a2 2 0 0 1-2 2h-2", key: "6vwrx8" }],
  ["path", { d: "M7 21H5a2 2 0 0 1-2-2v-2", key: "ioqczr" }]
]);
const yc = be("search", [
  ["path", { d: "m21 21-4.34-4.34", key: "14j7rj" }],
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }]
]);
const bc = be("settings-2", [
  ["path", { d: "M14 17H5", key: "gfn3mx" }],
  ["path", { d: "M19 7h-9", key: "6i9tg" }],
  ["circle", { cx: "17", cy: "17", r: "3", key: "18b49y" }],
  ["circle", { cx: "7", cy: "7", r: "3", key: "dfmy0x" }]
]);
const _c = be("sliders-horizontal", [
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
const wc = be("square", [
  ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }]
]);
const xc = be("volume-2", [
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
const kc = be("volume-x", [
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
const kn = be("x", [
  ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
  ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
]);
const Cc = be("zoom-in", [
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }],
  ["line", { x1: "21", x2: "16.65", y1: "21", y2: "16.65", key: "13gj7c" }],
  ["line", { x1: "11", x2: "11", y1: "8", y2: "14", key: "1vmskp" }],
  ["line", { x1: "8", x2: "14", y1: "11", y2: "11", key: "durymu" }]
]);
const Sc = be("zoom-out", [
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }],
  ["line", { x1: "21", x2: "16.65", y1: "21", y2: "16.65", key: "13gj7c" }],
  ["line", { x1: "8", x2: "14", y1: "11", y2: "11", key: "durymu" }]
]), Mc = { class: "firm" }, Tc = ["src"], $c = { class: "monogram" }, Ec = ["src"], Ac = { class: "row" }, Lc = {
  key: 0,
  class: "tag firmKind"
}, Oc = { key: 0 }, Pc = { key: 1 }, Rc = { class: "tools" }, Ic = ["href"], jc = ["href"], Dc = { class: "row" }, Fc = { class: "row" }, Hc = ["src"], Nc = ["value"], Bc = ["value"], Vc = { class: "row" }, Wc = { role: "alert" }, qc = ["disabled"], Kc = /* @__PURE__ */ rs({
  __name: "Studio",
  props: {
    firm: {},
    title: {},
    background: {}
  },
  setup(e) {
    const t = e, n = /* @__PURE__ */ ie(), s = /* @__PURE__ */ ie(!1), i = /* @__PURE__ */ ie(""), r = /* @__PURE__ */ ie(""), o = { company: "公司", circle: "社团", person: "个人", unknown: "未分类" }, l = { dlsite: "DLsite 全部作品", steam: "Steam 开发者页", itch: "itch.io", official: "官网", twitter: "X / Twitter", website: "官网", youtube: "YouTube", pixiv: "Pixiv", ci_en: "Ci-en" }, c = ct(() => o[t.firm.type || ""] || ""), h = ct(() => Object.entries(t.firm.links || {}).filter(([, A]) => /^https?:\/\//i.test(A))), f = ct(() => t.firm.logo ? "data:image/png;base64," + t.firm.logo : ""), p = ct(() => t.firm.aliases?.filter((A) => A !== t.title).join("  ·  "));
    function y() {
      const A = n.value.querySelector("form");
      A.reset(), A.elements.namedItem("desc").value = t.firm.desc || "", A.elements.namedItem("homepage").value = t.firm.homepage || "", r.value = f.value, i.value = "", n.value.showModal();
    }
    async function E(A) {
      const L = A.target.files?.[0];
      if (!L) return;
      if (L.size > 2 * 1024 * 1024) {
        i.value = "图片不能超过 2 MB";
        return;
      }
      const U = new FileReader();
      U.onload = () => {
        r.value = String(U.result), i.value = "";
      }, U.readAsDataURL(L);
    }
    async function C(A) {
      const L = new FormData(A.target), U = { desc: L.get("desc"), homepage: L.get("homepage") };
      r.value !== f.value && (U.logo = r.value.split(",")[1] || ""), s.value = !0;
      try {
        const { id: P, revision: W } = t.firm, T = await fetch("/api/studio", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: P, expected: W, patch: U }) });
        if (!T.ok) throw Error((await T.json()).error);
        location.reload();
      } catch (P) {
        i.value = String(P), s.value = !1;
      }
    }
    return (A, L) => (q(), G(we, null, [
      v("section", Mc, [
        e.background ? (q(), G("img", {
          key: 0,
          class: "firmBackdrop",
          src: e.background,
          alt: ""
        }, null, 8, Tc)) : fe("", !0),
        v("div", $c, [
          f.value ? (q(), G("img", {
            key: 0,
            src: f.value,
            alt: ""
          }, null, 8, Ec)) : (q(), G(we, { key: 1 }, [
            Te(ce(e.title.slice(0, 1)), 1)
          ], 64))
        ]),
        v("div", null, [
          v("div", Ac, [
            v("span", null, [
              L[2] || (L[2] = v("a", { href: "#/studios" }, "← 全部厂商", -1)),
              c.value ? (q(), G("span", Lc, ce(c.value), 1)) : fe("", !0)
            ]),
            e.firm.revision ? (q(), G("button", {
              key: 0,
              class: "editFirm",
              onClick: y
            }, [
              Q(se(gc), { size: 14 }),
              L[3] || (L[3] = Te(" 编辑资料", -1))
            ])) : fe("", !0)
          ]),
          p.value ? (q(), G("small", Oc, ce(p.value), 1)) : fe("", !0),
          e.firm.desc ? (q(), G("p", Pc, ce(e.firm.desc), 1)) : fe("", !0),
          v("div", Rc, [
            /^https?:\/\//i.test(e.firm.homepage || "") ? (q(), G("a", {
              key: 0,
              href: e.firm.homepage,
              target: "_blank",
              rel: "noreferrer"
            }, [
              L[4] || (L[4] = Te("官网 ", -1)),
              Q(se(Fs), { size: 14 })
            ], 8, Ic)) : fe("", !0),
            (q(!0), G(we, null, jt(h.value.filter(([, U]) => U !== e.firm.homepage), ([U, P]) => (q(), G("a", {
              key: U,
              href: P,
              target: "_blank",
              rel: "noreferrer"
            }, [
              Te(ce(l[U] || U) + " ", 1),
              Q(se(Fs), { size: 14 })
            ], 8, jc))), 128))
          ])
        ])
      ]),
      v("dialog", {
        ref_key: "edit",
        ref: n,
        class: "firmEditor"
      }, [
        v("form", {
          onSubmit: Xe(C, ["prevent"])
        }, [
          v("div", Dc, [
            v("h2", null, ce(e.title), 1),
            v("button", {
              type: "button",
              "aria-label": "关闭",
              onClick: L[0] || (L[0] = (U) => n.value?.close())
            }, [
              Q(se(kn))
            ])
          ]),
          v("div", Fc, [
            r.value ? (q(), G("img", {
              key: 0,
              src: r.value,
              alt: "标志预览"
            }, null, 8, Hc)) : fe("", !0),
            v("label", null, [
              L[5] || (L[5] = Te("厂商标志", -1)),
              v("input", {
                type: "file",
                accept: "image/png,image/jpeg,image/webp",
                onChange: E
              }, null, 32)
            ]),
            r.value ? (q(), G("button", {
              key: 1,
              type: "button",
              onClick: L[1] || (L[1] = (U) => r.value = "")
            }, "移除")) : fe("", !0)
          ]),
          v("label", null, [
            L[6] || (L[6] = Te("厂商简介", -1)),
            v("textarea", {
              name: "desc",
              rows: "6",
              maxlength: "4000",
              value: e.firm.desc
            }, null, 8, Nc)
          ]),
          v("label", null, [
            L[7] || (L[7] = Te("官网", -1)),
            v("input", {
              type: "url",
              name: "homepage",
              value: e.firm.homepage,
              placeholder: "https://"
            }, null, 8, Bc)
          ]),
          v("div", Vc, [
            v("output", Wc, ce(i.value), 1),
            v("button", {
              class: "accent",
              disabled: s.value
            }, "保存资料", 8, qc)
          ])
        ], 32)
      ], 512)
    ], 64));
  }
}), Uc = ["src"], zc = ["src", "alt"], Gc = {
  key: 2,
  class: "immersivePlaceholder"
}, Yc = ["inert"], Jc = { class: "immersiveActions" }, Xc = ["aria-label", "title", "aria-pressed"], Zc = ["inert", "disabled"], Qc = ["inert", "disabled"], eu = ["inert"], tu = { key: 0 }, nu = ["inert"], su = ["disabled"], iu = ["disabled"], ru = ["inert"], ou = {
  class: "immersiveProgress",
  "aria-hidden": "true"
}, lu = /* @__PURE__ */ rs({
  __name: "Shelf",
  props: {
    items: {},
    original: { type: Boolean }
  },
  setup(e, { expose: t }) {
    const n = e, s = /* @__PURE__ */ ie(), i = /* @__PURE__ */ ie(0), r = /* @__PURE__ */ ie(1), o = /* @__PURE__ */ ie(!1), l = /* @__PURE__ */ ie(!1), c = /* @__PURE__ */ ie(!1), h = /* @__PURE__ */ ie("1600px"), f = /* @__PURE__ */ ie(!0), p = /* @__PURE__ */ ie(!1), y = /* @__PURE__ */ ie(localStorage.getItem("gamevault-immersive-muted") === "true"), E = ct(() => n.items[i.value]), C = (R) => n.original && R.original || R.title, A = ct(() => {
      if (!E.value) return "";
      const R = E.value.original;
      return R && R !== C(E.value) ? R : E.value.dev || "";
    }), L = (R) => R.art || R.cover || "", U = (R) => String(R).padStart(2, "0"), P = ct(() => r.value > 0 ? "immersive-next" : "immersive-prev");
    let W, T = null, K = !1, I = 0;
    const V = globalThis;
    function j() {
      p.value || (f.value = !0, clearTimeout(W), W = setTimeout(() => {
        f.value = !1;
      }, 3200));
    }
    function O() {
      p.value = f.value, f.value = !p.value, p.value ? clearTimeout(W) : j();
    }
    function N() {
      if (y.value || document.hidden) return null;
      try {
        const R = V.__gvAudio;
        (!R || R.state === "closed") && (V.__gvAudio = new AudioContext());
        const F = V.__gvAudio;
        return F.state === "suspended" && F.resume(), F;
      } catch {
        return null;
      }
    }
    function B(R, F, de, et = 0) {
      const ke = N();
      if (!ke) return;
      const m = ke.currentTime + et, a = ke.createOscillator(), u = ke.createGain();
      a.type = "sine", a.frequency.setValueAtTime(R, m), u.gain.setValueAtTime(1e-4, m), u.gain.exponentialRampToValueAtTime(de, m + 0.018), u.gain.exponentialRampToValueAtTime(1e-4, m + F), a.connect(u).connect(ke.destination), a.start(m), a.stop(m + F + 0.02);
    }
    function M() {
      const R = N();
      if (!R) return;
      const F = Math.floor(R.sampleRate * 0.16), de = R.createBuffer(1, F, R.sampleRate), et = de.getChannelData(0);
      for (let g = 0; g < F; g++) et[g] = (Math.random() * 2 - 1) * (1 - g / F);
      const ke = R.createBufferSource(), m = R.createBiquadFilter(), a = R.createGain(), u = R.currentTime;
      ke.buffer = de, m.type = "bandpass", m.Q.value = 0.7, m.frequency.setValueAtTime(r.value > 0 ? 520 : 760, u), m.frequency.exponentialRampToValueAtTime(r.value > 0 ? 920 : 420, u + 0.15), a.gain.setValueAtTime(1e-4, u), a.gain.exponentialRampToValueAtTime(0.018, u + 0.025), a.gain.exponentialRampToValueAtTime(1e-4, u + 0.16), ke.connect(m).connect(a).connect(R.destination), ke.start(u), B(r.value > 0 ? 196 : 174, 0.13, 0.012, 0.025);
    }
    function J() {
      y.value = !y.value, localStorage.setItem("gamevault-immersive-muted", String(y.value)), y.value || B(330, 0.16, 0.018), j();
    }
    function ue(R) {
      if (!E.value || R.getAttribute("src") !== L(E.value)) return;
      const F = R.naturalWidth / R.naturalHeight, de = innerWidth / innerHeight;
      l.value = R.naturalWidth >= 1280 && R.naturalHeight >= 720 && F > 1.35 && F < 2.25 && Math.abs(F - de) < 0.55, l.value || (h.value = R.naturalWidth < 1100 ? Math.round(Math.min(1080, Math.max(700, R.naturalWidth * 1.85))) + "px" : "1600px"), c.value = !1, o.value = !0;
    }
    function ne(R) {
      !E.value || R.getAttribute("src") !== L(E.value) || (c.value = !0, l.value = !1, o.value = !0);
    }
    function w(R) {
      const F = Math.min(n.items.length - 1, Math.max(0, i.value + R));
      F !== i.value && (r.value = R > 0 ? 1 : -1, o.value = !1, c.value = !1, i.value = F, M(), j());
    }
    function D(R) {
      R.button === 0 && (T = { x: R.clientX, y: R.clientY }), j();
    }
    function Z(R) {
      if (!T) return;
      const F = R.clientX - T.x, de = R.clientY - T.y;
      K = Math.abs(F) > 55 && Math.abs(F) > Math.abs(de), K && w(F < 0 ? 1 : -1), T = null;
    }
    function re() {
      if (K) {
        K = !1;
        return;
      }
      O();
    }
    function Fe(R) {
      const F = Math.abs(R.deltaX) > Math.abs(R.deltaY) ? R.deltaX : R.deltaY;
      Math.abs(F) < 3 || performance.now() - I < 380 || (I = performance.now(), w(F > 0 ? 1 : -1), j());
    }
    function He() {
      E.value && (location.hash = E.value.url);
    }
    function Pe(R) {
      const F = R.key.toLowerCase();
      if (F === "h") {
        R.preventDefault(), O();
        return;
      }
      if (F === "m") {
        R.preventDefault(), J();
        return;
      }
      if (R.key === "Enter" && !R.target.closest("button")) {
        R.preventDefault(), He();
        return;
      }
      j();
    }
    async function Vt() {
      i.value = 0, r.value = 1, o.value = !1, c.value = !1, p.value = !1, f.value = !0, s.value?.showModal(), s.value?.focus({ preventScroll: !0 }), await pn();
      const R = s.value?.querySelector(".immersiveArt");
      R?.complete && R.naturalWidth && ue(R), j(), B(220, 0.24, 0.012), B(330, 0.28, 9e-3, 0.055);
    }
    function Wt() {
      clearTimeout(W), p.value = !1, f.value = !0;
      const R = V.__gvAudio;
      R?.state === "running" && R.suspend();
    }
    return an(() => n.items, () => {
      i.value = 0, s.value?.close();
    }), an(i, async () => {
      await pn(), requestAnimationFrame(() => {
        (!E.value || !L(E.value)) && (o.value = !0);
      });
    }), Qs(() => {
      clearTimeout(W);
      const R = V.__gvAudio;
      R?.state === "running" && R.suspend();
    }), t({ open: Vt }), (R, F) => (q(), G("dialog", {
      class: _t(["shelf immersive", { interfaceHidden: !f.value, full: l.value, contain: !l.value }]),
      ref_key: "dialog",
      ref: s,
      tabindex: "-1",
      style: Gt({ "--contain-width": h.value }),
      "aria-label": "全屏浏览",
      onWheel: Xe(Fe, ["prevent"]),
      onKeydown: [
        F[7] || (F[7] = Ln(Xe((de) => w(-1), ["prevent"]), ["left"])),
        F[8] || (F[8] = Ln(Xe((de) => w(1), ["prevent"]), ["right"])),
        F[9] || (F[9] = Ln(Xe((de) => w(-e.items.length), ["prevent"]), ["home"])),
        F[10] || (F[10] = Ln(Xe((de) => w(e.items.length), ["prevent"]), ["end"])),
        Pe
      ],
      onPointermove: j,
      onPointerdown: D,
      onPointerup: Z,
      onPointercancel: F[11] || (F[11] = (de) => /* @__PURE__ */ $e(T) ? T.value = null : T = null),
      onClose: Wt
    }, [
      E.value ? (q(), G(we, { key: 0 }, [
        v("div", {
          class: "immersiveWorld",
          onClick: re
        }, [
          Q($i, { name: P.value }, {
            default: Ls(() => [
              (q(), G("div", {
                class: "immersiveScene",
                key: E.value.url
              }, [
                L(E.value) && !c.value ? (q(), G("img", {
                  key: 0,
                  class: "immersiveHaze",
                  src: L(E.value),
                  alt: "",
                  "aria-hidden": "true"
                }, null, 8, Uc)) : fe("", !0),
                L(E.value) && !c.value ? (q(), G("img", {
                  key: 1,
                  class: _t(["immersiveArt", { loaded: o.value }]),
                  src: L(E.value),
                  alt: C(E.value),
                  draggable: "false",
                  onLoad: F[0] || (F[0] = (de) => ue(de.target)),
                  onError: F[1] || (F[1] = (de) => ne(de.target))
                }, null, 42, zc)) : (q(), G("div", Gc, ce(C(E.value)), 1))
              ]))
            ]),
            _: 1
          }, 8, ["name"])
        ]),
        F[17] || (F[17] = v("div", {
          class: "immersiveShade",
          "aria-hidden": "true"
        }, null, -1)),
        F[18] || (F[18] = v("div", {
          class: "immersiveGrain",
          "aria-hidden": "true"
        }, null, -1)),
        v("header", {
          class: "immersiveTop chrome",
          inert: !f.value
        }, [
          v("div", Jc, [
            v("button", {
              class: "soundButton",
              "aria-label": y.value ? "开启音效" : "静音",
              title: y.value ? "开启音效 · M" : "静音 · M",
              "aria-pressed": y.value,
              onClick: Xe(J, ["stop"])
            }, [
              y.value ? (q(), Mt(se(kc), { key: 0 })) : (q(), Mt(se(xc), { key: 1 }))
            ], 8, Xc),
            v("button", {
              class: "exitImmersive",
              "aria-label": "返回收藏",
              title: "返回收藏 · Esc",
              onClick: F[2] || (F[2] = (de) => s.value?.close())
            }, [
              F[12] || (F[12] = Te("返回收藏", -1)),
              Q(se(kn))
            ])
          ])
        ], 8, Yc),
        v("button", {
          class: "edgeStep previous chrome",
          inert: !f.value,
          "aria-label": "上一部",
          disabled: !i.value,
          onClick: F[3] || (F[3] = Xe((de) => w(-1), ["stop"]))
        }, [
          Q(se(Hs))
        ], 8, Zc),
        v("button", {
          class: "edgeStep next chrome",
          inert: !f.value,
          "aria-label": "下一部",
          disabled: i.value === e.items.length - 1,
          onClick: F[4] || (F[4] = Xe((de) => w(1), ["stop"]))
        }, [
          Q(se(Ns))
        ], 8, Qc),
        Q($i, {
          name: P.value,
          mode: "out-in"
        }, {
          default: Ls(() => [
            (q(), G("section", {
              class: "immersiveCaption chrome",
              key: E.value.url,
              inert: !f.value,
              "aria-live": "polite"
            }, [
              v("h1", null, ce(C(E.value)), 1),
              A.value ? (q(), G("p", tu, ce(A.value), 1)) : fe("", !0),
              v("button", {
                class: "enterWork",
                onClick: He
              }, [
                F[13] || (F[13] = v("i", null, null, -1)),
                F[14] || (F[14] = v("span", null, "查看详情", -1)),
                Q(se(Fs))
              ])
            ], 8, eu))
          ]),
          _: 1
        }, 8, ["name"]),
        v("aside", {
          class: "immersiveChapter chrome",
          inert: !f.value
        }, [
          v("div", null, [
            v("strong", null, ce(U(i.value + 1)), 1),
            v("span", null, "/ " + ce(U(e.items.length)), 1)
          ]),
          v("footer", null, [
            v("button", {
              "aria-label": "上一部",
              disabled: !i.value,
              onClick: F[5] || (F[5] = (de) => w(-1))
            }, [
              Q(se(Hs))
            ], 8, su),
            v("button", {
              "aria-label": "下一部",
              disabled: i.value === e.items.length - 1,
              onClick: F[6] || (F[6] = (de) => w(1))
            }, [
              Q(se(Ns))
            ], 8, iu)
          ])
        ], 8, nu),
        v("footer", {
          class: "immersiveFooter chrome",
          inert: !f.value
        }, [
          F[15] || (F[15] = v("span", { class: "gestureHint" }, "拖曳或方向键切换", -1)),
          v("div", ou, [
            v("i", {
              style: Gt({ width: (i.value + 1) / e.items.length * 100 + "%" })
            }, null, 4)
          ]),
          F[16] || (F[16] = v("div", { class: "immersiveHints" }, [
            v("span", null, [
              v("kbd", null, "H"),
              Te("隐藏界面")
            ]),
            v("span", null, [
              v("kbd", null, "M"),
              Te("静音")
            ]),
            v("span", null, [
              v("kbd", null, "Esc"),
              Te("返回")
            ])
          ], -1))
        ], 8, ru)
      ], 64)) : fe("", !0)
    ], 38));
  }
}), au = { class: "viewerTop" }, cu = { "aria-live": "polite" }, uu = ["disabled"], fu = { key: 1 }, du = ["disabled"], hu = { class: "viewerBody" }, pu = { key: 0 }, gu = ["src", "alt"], mu = ["aria-current", "onClick"], vu = ["src", "alt"], yu = /* @__PURE__ */ rs({
  __name: "Viewer",
  setup(e, { expose: t }) {
    const n = /* @__PURE__ */ ie(), s = /* @__PURE__ */ ie(), i = /* @__PURE__ */ ie(), r = /* @__PURE__ */ ie(), o = /* @__PURE__ */ Kt([]), l = /* @__PURE__ */ ie(0), c = /* @__PURE__ */ ie(""), h = /* @__PURE__ */ ie(!1), f = ct(() => o.value[l.value]), p = /* @__PURE__ */ ie(1), y = /* @__PURE__ */ ie(0), E = /* @__PURE__ */ ie(0);
    let C, A;
    function L() {
      p.value = 1, y.value = 0, E.value = 0, A = void 0;
    }
    function U(O, N) {
      const B = i.value, M = s.value;
      if (!B || !M) return;
      const J = (ue, ne) => Math.sign(ue) * Math.min(Math.abs(ue), Math.max(0, ne / 2));
      y.value = J(O, B.clientWidth * p.value - M.clientWidth), E.value = J(N, B.clientHeight * p.value - M.clientHeight);
    }
    function P(O, N) {
      if (!i.value?.naturalWidth || !s.value) return;
      const B = s.value.getBoundingClientRect(), M = N ? N.clientX - B.left - B.width / 2 : 0, J = N ? N.clientY - B.top - B.height / 2 : 0, ue = p.value;
      p.value = Math.max(1, Math.min(5, ue + O)), U(M + (y.value - M) * p.value / ue, J + (E.value - J) * p.value / ue);
    }
    function W(O) {
      O.button || p.value === 1 || (s.value?.setPointerCapture(O.pointerId), A = { id: O.pointerId, x: O.clientX - y.value, y: O.clientY - E.value });
    }
    function T() {
      A = void 0;
    }
    function K(O) {
      A?.id === O.pointerId && U(O.clientX - A.x, O.clientY - A.y);
    }
    async function I(O) {
      o.value.length && (l.value = (O + o.value.length) % o.value.length, L(), h.value = !1, C(l.value), await pn(), r.value?.children[l.value]?.scrollIntoView({ block: "nearest", inline: "nearest" }));
    }
    function V(O, N, B, M) {
      c.value = O, o.value = N, C = M, I(B), n.value?.showModal();
    }
    function j(O) {
      if (O.key === "ArrowLeft") I(l.value - 1);
      else if (O.key === "ArrowRight") I(l.value + 1);
      else if (O.key === "+" || O.key === "=") P(0.5);
      else if (O.key === "-") P(-0.5);
      else if (O.key === "0") L();
      else return;
      O.preventDefault();
    }
    return t({ open: V }), (O, N) => (q(), G("dialog", {
      id: "zoom",
      ref_key: "dialog",
      ref: n,
      "aria-label": "作品画廊",
      onKeydown: Xe(j, ["stop"]),
      onClose: N[8] || (N[8] = (B) => o.value = [])
    }, [
      v("div", au, [
        v("strong", null, ce(c.value), 1),
        v("small", cu, ce(f.value?.label) + "　" + ce(l.value + 1) + " / " + ce(o.value.length), 1),
        v("button", {
          "aria-label": "缩小",
          disabled: p.value === 1,
          onClick: N[0] || (N[0] = (B) => P(-0.5))
        }, [
          Q(se(Sc))
        ], 8, uu),
        v("button", {
          "aria-label": "还原大小",
          title: "还原大小 (0)",
          onClick: L
        }, [
          p.value === 1 ? (q(), Mt(se(vc), { key: 0 })) : (q(), G("span", fu, ce(p.value) + "×", 1))
        ]),
        v("button", {
          "aria-label": "放大",
          disabled: p.value === 5,
          onClick: N[1] || (N[1] = (B) => P(0.5))
        }, [
          Q(se(Cc))
        ], 8, du),
        v("button", {
          "aria-label": "关闭大图",
          autofocus: "",
          onClick: N[2] || (N[2] = (B) => n.value?.close())
        }, [
          Q(se(kn))
        ])
      ]),
      v("div", hu, [
        o.value.length > 1 ? (q(), G("button", {
          key: 0,
          "aria-label": "上一张",
          onClick: N[3] || (N[3] = (B) => I(l.value - 1))
        }, [
          Q(se(Hs))
        ])) : fe("", !0),
        v("div", {
          ref_key: "stage",
          ref: s,
          class: _t(["stage", { magnified: p.value > 1 }]),
          onWheel: N[5] || (N[5] = Xe((B) => P(B.deltaY < 0 ? 0.5 : -0.5, B), ["prevent"])),
          onDblclick: N[6] || (N[6] = (B) => p.value === 1 ? P(1, B) : L()),
          onPointerdown: W,
          onPointermove: K,
          onLostpointercapture: T
        }, [
          h.value ? (q(), G("p", pu, "图片无法加载")) : f.value ? (q(), G("img", {
            ref_key: "image",
            ref: i,
            key: f.value.url,
            src: f.value.url,
            alt: f.value.label,
            draggable: "false",
            style: Gt({ transform: "translate(" + y.value + "px," + E.value + "px) scale(" + p.value + ")" }),
            onError: N[4] || (N[4] = (B) => h.value = !0)
          }, null, 44, gu)) : fe("", !0)
        ], 34),
        o.value.length > 1 ? (q(), G("button", {
          key: 1,
          "aria-label": "下一张",
          onClick: N[7] || (N[7] = (B) => I(l.value + 1))
        }, [
          Q(se(Ns))
        ])) : fe("", !0)
      ]),
      o.value.length > 1 ? (q(), G("div", {
        key: 0,
        class: "viewerFilm",
        ref_key: "film",
        ref: r
      }, [
        (q(!0), G(we, null, jt(o.value, (B, M) => (q(), G("button", {
          key: M,
          "aria-current": l.value === M,
          onClick: (J) => I(M)
        }, [
          v("img", {
            src: B.thumb,
            alt: B.label,
            loading: "lazy"
          }, null, 8, vu)
        ], 8, mu))), 128))
      ], 512)) : fe("", !0)
    ], 544));
  }
}), mo = matchMedia("(prefers-reduced-motion: reduce)"), vo = () => !mo.matches && !document.documentElement.classList.contains("masked"), Cs = /* @__PURE__ */ new WeakMap();
function bu(e) {
  if (!e?.naturalWidth) return "167 150 240";
  if (Cs.has(e)) return Cs.get(e);
  const t = document.createElement("canvas");
  t.width = t.height = 12;
  const n = t.getContext("2d");
  n.drawImage(e, 0, 0, 12, 12);
  const s = n.getImageData(0, 0, 12, 12).data, i = [0, 0, 0];
  let r = 0;
  for (let l = 0; l < s.length; l += 4) {
    const c = s.subarray(l, l + 3), h = Math.max(...c), f = (h - Math.min(...c)) * s[l + 3];
    h < 45 || !f || (r += f, c.forEach((p, y) => i[y] += f * p));
  }
  const o = r ? i.map((l) => Math.round(32 + l * 209 / Math.max(...i))).join(" ") : "167 150 240";
  return Cs.set(e, o), o;
}
function _u(e) {
  const t = document.createElement("div");
  t.className = "wallGlow", document.querySelector("main").prepend(t);
  let n, s;
  function i() {
    cancelAnimationFrame(s), n?.classList.remove("lit"), n = null, t.classList.remove("lit");
  }
  e.addEventListener("pointermove", (r) => {
    if (!vo() || r.pointerType === "touch") return i();
    const o = r.target.closest(".game"), l = o?.querySelector(".box");
    if (!l) return i();
    if (n !== l) {
      i(), n = l;
      const c = bu(l.querySelector(":scope > img"));
      l.style.setProperty("--light", c), t.style.backgroundColor = "rgb(" + c + ")", l.classList.add("lit"), t.classList.add("lit");
    }
    cancelAnimationFrame(s), s = requestAnimationFrame(() => {
      const c = o.getBoundingClientRect(), h = (y) => Math.min(1, Math.max(0, y)), f = h((r.clientX - c.left) / c.width), p = h((r.clientY - c.top) / l.offsetHeight);
      l.style.setProperty("--tiltX", (0.5 - p) * 5 + "deg"), l.style.setProperty("--tiltY", (f - 0.5) * 6 + "deg"), l.style.setProperty("--spot", f * 100 + "% " + p * 100 + "%"), t.style.transform = "translate3d(" + (c.left + c.width / 2) + "px," + (c.top + l.offsetHeight / 2) + "px,0)";
    });
  }), e.addEventListener("pointerleave", i), e.addEventListener("click", i), window.addEventListener("scroll", i, { passive: !0 }), window.addEventListener("blur", i), mo.addEventListener("change", i);
}
let tn;
function Ki(e, t, n = !1) {
  const s = !!tn;
  if (tn?.(), s || !vo() || !e?.isConnected || e.hash !== location.hash) return;
  const i = e.querySelector(".box > img"), r = t.querySelector(".art img");
  if (!i?.naturalWidth || !r) return;
  const o = r.getBoundingClientRect();
  if (o.bottom < 0 || o.top >= innerHeight || !o.height) return;
  const l = i.parentElement;
  l.classList.add("landing");
  const c = i.getBoundingClientRect();
  if (l.classList.remove("landing"), c.bottom < 0 || c.top > innerHeight || !c.width || !o.width) return;
  const h = i.naturalWidth / i.naturalHeight, f = (T) => Math.min(T.width, T.height * h), p = f(c) / f(o);
  if (!Number.isFinite(p) || !p) return;
  const y = c.left + c.width / 2 - o.left - o.width / 2, E = c.top + c.height / 2 - o.top - o.height / 2;
  if (!n && !r.naturalWidth) {
    r.loading = "eager";
    const T = i.cloneNode();
    T.alt = "", T.loading = "eager", r.after(T), r.decode().then(() => T.remove(), () => T.remove());
  }
  const C = (r.naturalWidth ? r : i).cloneNode();
  C.decoding = "sync", C.className = "flyingCover", C.alt = "", C.loading = "eager", Object.assign(C.style, { position: "fixed", left: o.left + "px", top: o.top + "px", width: o.width + "px", height: o.height + "px", pointerEvents: "none", zIndex: 20, objectFit: "contain" }), (n ? document.body : t).append(C);
  const A = [{ transform: "translate(" + y + "px," + E + "px) scale(" + p + ")" }, { transform: "none" }], L = { fill: "both", duration: n ? 230 : 310, easing: "cubic-bezier(.2,.75,.25,1)" }, U = C.animate(n ? A.reverse() : A, L);
  l.classList.add("landing");
  const P = n ? i : r.parentElement;
  P.style.visibility = "hidden";
  function W() {
    tn === W && (tn = null, P.style.removeProperty("visibility"), C.remove(), l.classList.remove("landing"), window.removeEventListener("resize", W), t.removeEventListener("scroll", W), t.removeEventListener("close", W));
  }
  tn = W, window.addEventListener("resize", W), n || (t.addEventListener("scroll", W), t.addEventListener("close", W)), U.finished.then(W, W);
}
const Ui = (e) => document.getElementById(e), yo = {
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
}, bo = /* @__PURE__ */ new Set(["title_cn", "title_jp", "developers", "publishers", "release", "desc"]), zi = [...bo], Gi = Object.keys(yo).filter((e) => !bo.has(e)), Yi = { steam: "Steam", dlsite: "DLsite", itch: "itch.io", official: "官方网站" }, Ji = /* @__PURE__ */ new Set(["aliases", "developers", "publishers", "genres", "langs", "platforms", "sources"]), wu = (e) => [...new Set(e.split(/\r?\n/).map((t) => t.trim()).filter(Boolean))], Xi = (e) => new Promise((t, n) => {
  if (e.size > 8 * 1024 * 1024) return n(Error("封面请小于 8 MB"));
  const s = new FileReader();
  s.onerror = () => n(Error("读取封面失败")), s.onload = () => t(s.result.split(",")[1]), s.readAsDataURL(e);
});
function xu({ api: e, esc: t, series: n, meta: s, studios: i, href: r }) {
  const o = Ui("editor");
  function l(c = null) {
    const h = { ...c, aliases: c?.own_aliases || [], developers: c?.developers || [c?.dev || ""], publishers: c?.publishers || [c?.publisher || ""] }, f = (T, K) => '<option value="">未指定</option>' + T.map(([I, V]) => '<option value="' + t(I) + '" ' + (I === K ? "selected" : "") + ">" + t(V) + "</option>").join(""), p = (T, K) => T === "series_id" ? '<select name="series_id">' + f(n.map((I) => [I.id, I.name || I.id]), K) + "</select>" : T === "lookup_id" ? '<select name="lookup_id">' + f(s.lookup_ids.map((I) => [I, I]), K) + "</select>" : Ji.has(T) || ["desc", "notes"].includes(T) ? '<textarea rows="' + (T === "desc" ? 4 : 2) + '" name="' + T + '">' + t(Array.isArray(K) ? K.join(`
`) : K) + "</textarea>" : '<input name="' + T + '" value="' + t(K) + '" ' + (T === "title_cn" ? "required" : "") + ">", y = (T) => '<div><label for="edit-' + T + '">' + yo[T] + "</label>" + p(T, h[T]).replace(" name=", ' id="edit-' + T + '" name=') + "</div>", E = c?.assets?.cover ? "/img?id=" + encodeURIComponent(c.id) + "&f=" + encodeURIComponent(c.assets.cover) : "";
    o.innerHTML = '<form><div class="row"><h2>' + (c ? "编辑资料" : "添加作品") + '</h2><button type="button" data-close aria-label="关闭">✕</button></div><p>只填标题即可收藏，其余资料按需补充；多项请每行填一项。</p><div class="editLayout"><div class="editCover"><div class="preview"></div><label>选择封面<input type="file" name="cover" accept="image/png,image/jpeg,image/webp"></label><button type="button" hidden class="revert">取消更换</button><small>PNG · JPEG · WebP　≤ 8 MB</small></div><div class="formGrid">' + zi.map(y).join("") + '</div></div><details class="extra"><summary>更多字段</summary><div class="formGrid">' + Gi.map(y).join("") + '</div><h3>商店与官网</h3><div class="formGrid">' + Object.entries(Yi).map(([T, K]) => "<label>" + K + '<input type="url" name="url-' + T + '" value="' + t(c?.links?.[T]) + '"></label>').join("") + '</div></details><footer class="row"><output role="alert"></output><button class="accent">保存到收藏</button></footer></form>';
    const C = o.querySelector("form"), A = C.elements.cover, L = C.querySelector(".preview"), U = C.querySelector(".revert");
    function P(T) {
      if (L.textContent = "暂无封面", !T) return;
      const K = new Image();
      K.alt = "封面预览", K.src = T, L.replaceChildren(K);
    }
    P(E), U.onclick = () => {
      A.value = "", U.hidden = !0, C.querySelector("output").textContent = "", P(E);
    }, A.onchange = async () => {
      const T = A.files[0];
      if (!T) return U.click();
      try {
        const K = await Xi(T);
        if (A.files[0] !== T) return;
        P("data:" + T.type + ";base64," + K), U.hidden = !1, C.querySelector("output").textContent = "";
      } catch (K) {
        U.click(), C.querySelector("output").textContent = K.message;
      }
    };
    const W = new FormData(C);
    C.onsubmit = async (T) => {
      T.preventDefault();
      const K = C.querySelector(".accent");
      K.disabled = !0;
      const I = new FormData(C), V = {};
      try {
        for (const B of [...zi, ...Gi]) {
          const M = I.get(B).trim();
          M !== W.get(B).trim() && (V[B] = Ji.has(B) ? wu(M) : M);
        }
        if ("developers" in V) {
          V.dev = V.developers.join(", "), V.studio_id = null;
          const B = V.developers[0], M = i.filter((J) => !J.id.startsWith("name-") && B && [J.id, J.name_cn, J.name_jp, ...J.aliases || []].includes(B));
          M.length === 1 && (V.studio_id = M[0].id);
        }
        "publishers" in V && (V.publisher = V.publishers.join(", "));
        for (const B of Object.keys(Yi)) {
          const M = "url-" + B;
          W.get(M) !== I.get(M) && ((V.links ??= {})[B] = I.get(M).trim());
        }
        const j = I.get("cover"), O = await e("card", {
          action: c ? "edit" : "create",
          id: c?.id,
          expected: c?.revision,
          patch: V,
          cover: j.size ? await Xi(j) : null
        }), N = new URL(location.href);
        N.hash = r("game", O.id), N.href === location.href || history.replaceState(null, "", N), location.reload();
      } catch (j) {
        C.querySelector("output").textContent = j.message, K.disabled = !1;
      }
    }, o.showModal(), o.scrollTop = 0;
  }
  return Ui("addCard").onclick = () => l(), l;
}
const Pn = new URLSearchParams(location.search).has("desktop"), ve = (e) => document.getElementById(e), Ss = encodeURIComponent, ge = (e) => String(e ?? "").replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;"), Ye = (e, t) => (e || []).map(t).join(""), ku = (e, t) => /^https?:\/\//i.test(e) ? `<a target="_blank" rel="noopener noreferrer" class="gold" href="${ge(e)}">${ge(t)} ↗</a>` : "";
async function Ct(e, t) {
  const n = await fetch("/api/" + e, t ? { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(t) } : {}), s = await n.json();
  if (!n.ok) throw Error(s.error);
  return s;
}
window.onunhandledrejection = (e) => alert(e.reason.message);
async function Cu(e) {
  let [t, n, s, i, r] = await Promise.all("cards studios series groups meta".split(" ").map((m) => Ct(m)));
  const o = (m) => new Map(m.map((a) => [a.id, a])), l = o(t), c = o(n), h = (m) => m.name_cn || m.name || m.name_jp || m.title_cn || m.id, f = (m) => c.get(m.studio_id), p = (m) => f(m) ? h(f(m)) : m.dev, y = (m, a) => "#/" + m + "/" + Ss(a), E = xu({ api: Ct, esc: ge, series: s, meta: r, studios: n, href: y }), C = (m, a, u) => "/" + (u ? "thumb" : "img") + "?id=" + Ss(m.id) + "&f=" + Ss(a), A = (m, a = !0) => m?.assets?.cover ? `<img loading="lazy" decoding="async" alt="${ge(h(m))}" src="${C(m, a ? m.thumbs.cover : m.assets.cover, a)}">` : "", L = ve("search"), U = ve("grid"), P = ve("detail"), W = ve("options");
  let T = "", K = "", I = "#/", V = [], j = 0, O;
  _u(U);
  const N = r.facets, B = n.filter((m) => !m.id.startsWith("name-")), M = { 状态: ["收藏中", "全部", "待确认"], 语言: N.langs, 平台: N.platforms, 评分: ["≥4", "≥3"], 其他: ["显示重复副本", "有 DLC", "有本地副本", "可更新", "已分组"], 类型: N.genres, 厂商: B.map((m) => m.id) };
  W.innerHTML = Ye(Object.entries(M), ([m, a]) => `<h3>${m}</h3>` + Ye(a, (u, g) => `<label><input type="${["状态", "评分"].includes(m) ? "radio" : "checkbox"}" name="${m}" value="${ge(u)}" ${m === "状态" && !g ? "checked" : ""}>${ge(m === "厂商" ? h(c.get(u)) + " · " + c.get(u).card_count : u)}</label>`));
  const J = [...W.querySelectorAll("input")], ue = (m) => m.normalize("NFKC").toLowerCase().replace(/\s+/g, ""), ne = (m) => ue(JSON.stringify(m)).includes(ue(L.value)), w = J[0];
  ve("refresh").onclick = () => location.reload(), ve("choose").hidden = !Pn, ve("choose").onclick = async () => {
    if (confirm("选择一个游戏根目录。只读扫描一级子文件夹，保留旧名片，停用其他根目录的启动。")) {
      ve("choose").disabled = !0, ve("choose").setAttribute("aria-busy", "true");
      try {
        (await Ct("library", {})).changed && location.reload();
      } finally {
        ve("choose").disabled = !1, ve("choose").removeAttribute("aria-busy");
      }
    }
  };
  function D() {
    J.forEach((m) => m.checked = m === w), L.value = "", ve("sort").selectedIndex = 0, Z();
  }
  function Z() {
    const m = { studios: B, series: K ? null : s, groups: i }[T], a = o({ studio: n, series: s, group: i }[T] || []).get(K);
    if (e.firm.value = T === "studio" ? a : null, e.page.value = { route: T, title: a ? h(a) : { studios: "厂商", series: "系列", groups: "分组" }[T] || "我的收藏", list: !!m, homepage: /^https?:\/\//i.test(a?.homepage) ? a.homepage : "" }, m) {
      e.items.value = m.filter((d) => ne(d)).map((d) => {
        const k = d.works || d.ids;
        return {
          id: d.id,
          title: h(d),
          url: y({ studios: "studio", series: "series", groups: "group" }[T], d.id),
          count: k.length,
          color: d.color,
          homepage: /^https?:\/\//i.test(d.homepage) ? d.homepage : null,
          roles: d.roles ? "开发 " + (d.roles.developer?.length || 0) + " · 发行 " + (d.roles.publisher?.length || 0) : d.type,
          pictures: k.map(($) => l.get($)).filter(($) => $?.assets?.cover).slice(0, 4).map(($) => C($, $.thumbs.cover, !0))
        };
      });
      return;
    }
    const u = J.filter((d) => d.checked && d !== J[0]);
    e.filters.value = u.map((d) => ({ index: J.indexOf(d), label: d.parentNode.textContent }));
    const g = (d, k) => u.some(($) => $.name === d && $.value === k), b = (d, k) => !u.some(($) => $.name === d) || u.some(($) => $.name === d && k?.includes($.value));
    V = t.filter((d) => !d.archived && (!K || (a?.works || a?.ids || []).includes(d.id)) && (g("状态", "全部") || (g("状态", "待确认") ? !["verified", "ignored"].includes(d.status) : d.status !== "ignored")) && (!d.duplicate_of || g("其他", "显示重复副本")) && ne([d.id, d.title_cn, d.title_jp, d.aliases, d.dev, f(d)?.aliases, p(d), d.genres, d.publisher, d.developers, d.publishers, d.notes, d.lookup, d.clues, d.links_norm]) && b("厂商", d.companies?.map((k) => k.id) || [d.studio_id]) && b("语言", d.langs) && b("平台", d.platforms_norm) && b("类型", d.genres) && (!g("其他", "有 DLC") || d.dlcs?.length) && (!g("其他", "可更新") || d.update_available) && (!g("其他", "有本地副本") || d.copies.some((k) => k.folder_ok)) && (!g("其他", "已分组") || i.some((k) => k.ids.includes(d.id))) && (d.rating || 0) >= (g("评分", "≥4") ? 4 : g("评分", "≥3") ? 3 : 0));
    const _ = [null, (d, k) => k.rating - d.rating, (d, k) => String(k.release || "").localeCompare(d.release || ""), (d, k) => h(d).localeCompare(h(k), "zh"), (d, k) => String(k.updated).localeCompare(d.updated), (d, k) => k.size_mb - d.size_mb][ve("sort").selectedIndex];
    _ && V.sort(_);
    const x = (d, k = p(d)) => ({
      id: d.id,
      url: y("game", d.id),
      title: h(d),
      original: d.title_jp,
      dev: k,
      cover: d.assets?.cover ? C(d, d.thumbs.cover, !0) : null,
      art: d.assets?.cover ? C(d, d.assets.cover, !1) : null
    });
    e.collection.value = t.filter((d) => !d.archived && !d.duplicate_of && d.status !== "ignored").map((d) => x(d)), e.empty.value = !t.length, e.items.value = V.map((d) => x(d, T === "studio" ? [["developer", "开发"], ["publisher", "发行"]].filter(([k]) => a?.roles?.[k]?.includes(d.id)).map(([, k]) => k).join(" · ") : p(d)));
  }
  function re(m) {
    const a = O.assets?.shots || [];
    a.length && (j = (m + a.length) % a.length, ve("shot").innerHTML = `<img alt="截图 ${j + 1}" src="${C(O, a[j])}">`, ve("shotPosition").textContent = j + 1 + " / " + a.length, [...ve("film").children].forEach((u, g) => u.classList.toggle("active", g === j)), ve("film").scrollLeft = ve("film").children[j].offsetLeft - ve("film").children[0].offsetLeft);
  }
  function Fe() {
    ve("members").innerHTML = Ye(i, (m) => `<label><input type="checkbox" data-group="${ge(m.id)}" ${m.ids.includes(O.id) ? "checked" : ""}>${ge(m.name)}</label>`) + '<button data-op="create">＋ 新建并加入</button>';
  }
  function He(m, a, u) {
    const g = m.companies?.filter((b) => b.role === a && c.has(b.id)) || [];
    return g.length ? '<div class="company">' + u + "　" + Ye(g, (b) => b.id.startsWith("name-") ? `<span>${ge(h(c.get(b.id)))}</span>` : `<a href="${y("studio", b.id)}">${c.get(b.id).logo ? `<img alt="" src="data:image/png;base64,${ge(c.get(b.id).logo)}">` : ""}${ge(h(c.get(b.id)))}</a>`) + "</div>" : "";
  }
  function Pe(m) {
    try {
      const a = new URL(m).hostname.replace(/^www[.]/, ""), [u, g, b] = a === "store.steampowered.com" ? ["Steam", '<svg viewBox="0 0 24 24" width="20" fill="none" stroke="currentColor" stroke-width="2"><circle cx="16" cy="7" r="5"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="3.5"/><path d="M1 14l7 3m0-4 3-6m0 10 6-5"/></svg>', "steam"] : a === "dlsite.com" ? ["DLsite", "DL", "dlsite"] : a.endsWith(".itch.io") ? ["itch.io", '<svg viewBox="0 0 24 24" width="18" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 8l2-5h14l2 5M4 10v10h16V10M2 8h20M8 16l1-3h6l1 3"/></svg>', "itch"] : [a, "↗", "web"];
      return /^https?:/.test(m) ? `<a class="platform ${b}" title="${ge(a)}" href="${ge(m)}" target="_blank" rel="noopener noreferrer"><b>${g}</b>${u}</a>` : "";
    } catch {
      return "";
    }
  }
  function Vt(m) {
    const a = Ye([...new Set(Object.values(m.links_norm || {}))], Pe);
    return a ? '<h3>作品出处</h3><div class="tools">' + a + "</div>" : "";
  }
  function Wt(m) {
    const { assets: a, thumbs: u } = O, g = a.cover ? 1 : 0, b = (x, d, k) => ({ url: C(O, x), thumb: C(O, d, !0), label: k }), _ = (a.shots || []).map((x, d) => b(x, u.shots[d], "截图 " + (d + 1)));
    g && _.unshift(b(a.cover, u.cover, "封面")), _.length && e.viewer.open(h(O), _, m ? 0 : j + g, (x) => {
      x >= g && re(x - g);
    });
  }
  let R;
  function F(m) {
    const a = !P.open;
    a && (R = { y: scrollY, link: [...U.querySelectorAll(".game")].find((d) => d.hash === location.hash) });
    const u = V.indexOf(m);
    O = m;
    const g = t.filter((d) => d !== m && (d.duplicate_of || d.id) === (m.duplicate_of || m.id)), b = m.archived ? -1 : m.copies.findIndex((d) => d.exe_ok), _ = m.series_id ? t.filter((d) => d.id !== m.id && d.series_id === m.series_id && !d.archived && !d.duplicate_of && d.status !== "ignored") : [], x = A(m, !1);
    P.innerHTML = `<div class="detailNav"><button data-close>←　返回</button>
    <span>${u >= 0 && V.length > 1 ? u + 1 + " / " + V.length : ""}</span><button id="editCard">编辑资料</button>
    ${Pn || m.can_undo ? `<details class="more"><summary aria-label="更多操作">•••</summary><div>
    ${Pn && !m.archived ? '<button id="bind">关联目录</button>' : ""}
    ${m.can_undo ? '<button data-card="undo">撤销上次修改</button>' : ""}
    </div></details>` : ""}${V.includes(m) && V.length > 1 ? '<button aria-label="上一部" data-next="-1">‹</button><button aria-label="下一部" data-next="1">›</button>' : ""}</div>
  <div class="hero ${x ? "" : "noCover"}"><div class="haze" aria-hidden="true">${x}</div>
    ${x ? '<button class="art" aria-label="放大封面">' + x + "</button>" : ""}
    <div class="identity">
    <small class="releaseMeta">${ge([m.release, m.rating != null ? "★ " + m.rating : "", m.sales != null ? "销量 " + m.sales : ""].filter(Boolean).join("　 ·　 "))}</small>
    <h1>${ge(h(m))}</h1><p>${m.title_jp !== h(m) ? ge(m.title_jp) : ""}</p>
    ${He(m, "developer", "开发商")}${He(m, "publisher", "发行商")}
    ${m.series_id ? `<a href="${y("series", m.series_id)}">查看系列 →</a>` : ""}
    <p>${Ye([...m.langs || [], ...m.genres || []], (d) => '<span class="tag">' + ge(d) + "</span>")}</p>
    <div class="tools">${b >= 0 ? `<button class="accent" data-run="launch" data-i="${b}">▶　启动游戏</button>` : ""}
    ${m.copies.some((d) => d.folder_ok) ? `<button data-run="folder" data-i="${m.copies.findIndex((d) => d.folder_ok)}">打开目录</button>` : ""}</div>
    </div></div>
  <div class="body"><div>
  ${m.desc ? "<h3>作品简介</h3><p>" + ge(m.desc) + "</p>" : ""}
  ${m.thumbs.shots.length ? `<div class="row shotHeading"><h3>游戏画廊</h3><small id="shotPosition"></small></div><button id="shot" aria-label="放大截图"></button><div class="strip" id="film">${Ye(m.thumbs.shots, (d, k) => `<button data-slide="${k}"><img loading="lazy" alt="第 ${k + 1} 张" src="${C(m, d, !0)}"></button>`)}</div>` : ""}
  <p>${ge(m.notes)}</p>
  ${m.dlcs?.length ? "<h3>DLC · " + m.dlcs.length + "</h3>" : ""}
  ${Ye(m.dlcs, (d) => `<p>${d.local ? "本地已有" : d.local === !1 ? "本地未收录" : "未知"} · ${ku(d.link, d.title) || ge(d.title)}</p>`)}</div>
  <div>${Vt(m)}
  ${_.length ? "<h3>同系列收藏</h3>" + Ye(_, (d) => `<a class="sibling" href="${y("game", d.id)}">${A(d)}<span>${ge(h(d))}</span></a>`) : ""}
  <h3>我的分组</h3><div id="members"></div>
  ${m.copies.length ? `<details><summary>本地副本 · ${m.copies.length}　${ge(m.version_local)}</summary>
  <p>最新 ${ge(m.version_latest || "未知")} · ${m.update_available == null ? "更新未知" : m.update_available ? "可更新" : "无更新"}</p>
  ${Ye(m.copies, (d, k) => `<article><p>${ge(d.path)}<br>${ge(d.exe || "未指定主程序")} · ${ge(d.size_mb ?? "—")} MB · ${ge(d.version || "版本未知")}</p>
  <button data-run="launch" data-i="${k}" ${d.exe_ok ? "" : "disabled"}>启动</button> <button data-run="folder" data-i="${k}" ${d.folder_ok ? "" : "disabled"}>打开目录</button><p>${d.folder_ok ? d.exe_ok ? "" : "主程序不可用" : "目录不可用"}</p></article>`)}
  </details>` : ""}
  ${g.length ? "<h3>同作品其他副本</h3>" + Ye(g, (d) => `<a href="${y("game", d.id)}">${ge(d.id)}</a>`) : ""}
  </div></div>`, e.attachWindow(P), Fe(), P.showModal(), re(0), P.scrollTop = 0, a && Ki(R?.link, P);
  }
  function de() {
    const [m = "", a = ""] = location.hash.slice(2).split("/");
    if (m === "archive") {
      location.replace("#/");
      return;
    }
    const u = decodeURIComponent(a);
    if (m === "game" && l.has(u)) {
      U.children.length || Z(), ve("zoom").close(), F(l.get(u));
      return;
    }
    ve("zoom").close(), P.close(), (T !== m || K !== u) && (L.value = "", J.forEach((g) => g.checked = g === w), window.scrollTo(0, 0)), T = m, K = u, I = location.hash || "#/", Z();
  }
  P.onclose = () => {
    P.open || (location.hash.startsWith("#/game/") && history.replaceState(null, "", I), R && location.hash === I && (R.link?.focus({ preventScroll: !0 }), window.scrollTo(0, R.y)), R = null);
  }, P.addEventListener("click", (m) => {
    m.target.closest('a[href^="#/"]') && !m.target.closest("a").hash.startsWith("#/game/") && D();
  });
  function et() {
    Ki(R?.link, P, !0), P.close();
  }
  P.addEventListener("cancel", (m) => {
    m.preventDefault(), et();
  }), document.querySelectorAll("dialog").forEach((m) => m.addEventListener("click", (a) => {
    a.target === m && (m === P ? et() : m.close());
  })), window.onhashchange = de, L.oninput = Z, ve("sort").onchange = W.onchange = Z, ve("filter").onclick = () => ve("sheet").showModal();
  async function ke(m) {
    i = await Ct("groups", m), P.open && Fe(), Z();
  }
  document.onchange = async (m) => {
    const a = m.target;
    if (a.type === "color" && await ke({ action: "set_color", id: a.parentNode.dataset.id, color: a.value }), a.dataset.group) try {
      await ke({ action: a.checked ? "add_game" : "remove_game", id: a.dataset.group, card_id: O.id });
    } finally {
      Fe();
    }
  }, document.onclick = async (m) => {
    const a = m.target.closest("button");
    if (!a) return;
    const u = a.dataset;
    if ("close" in u && (a.closest("dialog") === P ? et() : a.closest("dialog").close()), "reset" in u && D(), "index" in u && (J[u.index].checked = !1, J.some((g) => g.name === "状态" && g.checked) || (J[0].checked = !0), Z()), u.next && location.replace(y("game", V[(V.indexOf(O) + Number(u.next) + V.length) % V.length].id)), a.id === "editCard" && E(O), a.id === "bind" && (await Ct("bind", { id: O.id })).changed && location.reload(), u.card === "undo" && (await Ct("card", { action: u.card, id: O.id, expected: O.revision }), location.reload()), (a.id === "shot" || a.classList.contains("art")) && Wt(a.id !== "shot"), u.slide && re(+u.slide), !(u.run === "launch" && O.status !== "verified" && !confirm(`主程序由扫描推测，请确认路径正确且文件可信。
` + O.copies[+u.i].exe)) && (u.run && await Ct("launch", { id: O.id, index: +u.i, action: u.run }), u.op)) {
      const g = u.op, b = a.parentNode.dataset.id || "";
      if (g === "delete") {
        confirm("删除这个分组？游戏和名片会保留。") && await ke({ action: g, id: b });
        return;
      }
      const _ = prompt("分组名称")?.trim();
      if (!_) return;
      await ke({ action: g, id: b, name: _ }), P.open && g === "create" && await ke({ action: "add_game", id: i.at(-1).id, card_id: O.id });
    }
  }, document.onkeydown = (m) => {
    P.open && !ve("zoom").open && !ve("editor").open && ["ArrowLeft", "ArrowRight"].includes(m.key) && (m.preventDefault(), re(j + (m.key === "ArrowLeft" ? -1 : 1))), !document.querySelector("dialog[open]") && (m.key === "/" && document.activeElement !== L && (m.preventDefault(), L.focus()), m.key === "Escape" && (L.value = "", Z()));
  }, de(), Pn && await Ct("ready", {});
}
const Su = {
  key: 1,
  id: "frame",
  class: "frame"
}, Mu = {
  "data-win": "minimize",
  "aria-label": "最小化"
}, Tu = {
  "data-win": "maximize",
  "aria-label": "最大化或还原"
}, $u = {
  "data-win": "close",
  "aria-label": "关闭"
}, Eu = { "aria-label": "主导航" }, Au = ["href", "aria-label", "title"], Lu = { class: "heading" }, Ou = { class: "titleLine" }, Pu = {
  key: 0,
  class: "count"
}, Ru = { class: "search" }, Iu = { class: "controls" }, ju = {
  class: "sort",
  title: "排序"
}, Du = ["aria-pressed"], Fu = {
  class: "accent",
  popovertarget: "addMenu",
  title: "添加与管理",
  "aria-label": "添加与管理"
}, Hu = { id: "addCard" }, Nu = { id: "choose" }, Bu = { id: "refresh" }, Vu = {
  key: 0,
  class: "accent",
  "data-op": "create",
  "aria-label": "新建分组",
  title: "新建分组"
}, Wu = {
  key: 1,
  id: "chips"
}, qu = ["data-index"], Ku = {
  key: 2,
  role: "alert"
}, Uu = ["href"], zu = {
  key: 0,
  class: "strip"
}, Gu = ["src"], Yu = ["href"], Ju = ["data-id"], Xu = ["value"], Zu = ["href", "title"], Qu = { class: "box" }, ef = {
  class: "wash",
  "aria-hidden": "true"
}, tf = ["src"], nf = ["src"], sf = {
  key: 1,
  class: "placeholder"
}, rf = { class: "gameTitle" }, of = { key: 0 }, lf = {
  key: 2,
  class: "welcome"
}, af = {
  key: 1,
  "data-op": "create"
}, cf = {
  key: 2,
  "data-reset": ""
}, uf = { class: "row" }, ff = ["aria-checked"], df = ["aria-checked"], hf = { class: "help" }, pf = { class: "row" }, gf = ["disabled"], mf = ["value"], vf = { role: "status" }, yf = /* @__PURE__ */ rs({
  __name: "App",
  setup(e) {
    const t = /* @__PURE__ */ ie(), n = /* @__PURE__ */ Kt(), s = /* @__PURE__ */ ie(), i = /* @__PURE__ */ Kt({ route: "", title: "我的收藏", list: !1, homepage: "" }), r = /* @__PURE__ */ Kt([]), o = /* @__PURE__ */ Kt([]), l = /* @__PURE__ */ Kt([]), c = [["", "收藏", qi], ["studios", "厂商", lc], ["series", "系列", hc], ["groups", "分组", cc]], h = { studio: "studios", group: "groups" }, f = ct(() => h[i.value.route] ?? i.value.route), p = /* @__PURE__ */ ie(!1), y = /* @__PURE__ */ ie(!1), E = /* @__PURE__ */ ie(""), C = /* @__PURE__ */ ie(), A = /* @__PURE__ */ ie(!1), L = /* @__PURE__ */ ie(!1), U = new URLSearchParams(location.search).has("desktop"), P = (ne) => document.getElementById(ne);
    async function W(ne) {
      const w = await fetch("/api/window", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: ne }) });
      if (!w.ok) throw Error("窗口操作失败");
      return w.json();
    }
    function T(ne) {
      if (A.value) {
        const w = P("frame").cloneNode(!0);
        w.removeAttribute("id"), ne.prepend(w);
      }
    }
    function K(ne) {
      L.value = ne, document.documentElement.classList.toggle("masked", ne);
    }
    const I = /* @__PURE__ */ ie(localStorage.originalTitle === "true");
    async function V() {
      const ne = !I.value;
      A.value ? await W(ne ? "original" : "translated") : localStorage.originalTitle = String(ne), I.value = ne;
    }
    const j = /* @__PURE__ */ ie(localStorage.compactDisplay === "true"), O = /* @__PURE__ */ ie(""), N = /* @__PURE__ */ ie("");
    async function B(ne) {
      A.value ? await W(ne ? "compact" : "standard") : localStorage.compactDisplay = String(ne), j.value = ne;
    }
    async function M() {
      C.value?.showModal(), C.value.scrollTop = 0, N.value = "";
      try {
        const ne = await fetch("/api/mcp-config");
        if (!ne.ok) throw Error();
        O.value = JSON.stringify(await ne.json(), null, 2);
      } catch {
        N.value = "配置读取失败，请查看 README";
      }
    }
    async function J() {
      try {
        await navigator.clipboard.writeText(O.value), N.value = "已复制";
      } catch {
        C.value?.querySelector("textarea")?.select(), N.value = "请按 Ctrl+C 复制";
      }
    }
    async function ue() {
      const ne = !L.value;
      A.value ? await W(ne ? "hide" : "show") : localStorage.setItem("privateDisplay", String(ne)), K(ne);
    }
    return Zs(async () => {
      try {
        if (U)
          try {
            const re = await W("init");
            A.value = !0, j.value = !!re.compact, I.value = !!re.original, document.documentElement.classList.add("desktop"), K(re.private);
          } catch {
            K(localStorage.privateDisplay === "true");
          }
        else K(localStorage.privateDisplay === "true");
        const ne = (re) => re.target instanceof Element && !!re.target.closest(".drag");
        let w = null, D = !1;
        document.addEventListener("mousedown", (re) => {
          if (!(re.button !== 0 || !ne(re))) {
            if (re.detail >= 2) {
              w = null, W("maximize");
              return;
            }
            w = { x: re.screenX, y: re.screenY }, D = !1;
          }
        }), document.addEventListener("mousemove", (re) => {
          !w || D || !(re.buttons & 1) || Math.abs(re.screenX - w.x) + Math.abs(re.screenY - w.y) < 4 || (D = !0, w = null, W("start_dragging"));
        });
        const Z = () => {
          w = null, D = !1;
        };
        document.addEventListener("mouseup", Z), window.addEventListener("blur", Z), document.addEventListener("click", (re) => {
          const Fe = re.target.closest("[data-win]")?.dataset.win;
          Fe && W(Fe);
        }), await pn(), await Cu({ page: i, firm: n, items: r, collection: o, empty: p, filters: l, attachWindow: T, viewer: s.value }), y.value = !0;
      } catch (ne) {
        E.value = String(ne);
      }
    }), (ne, w) => (q(), G(we, null, [
      Q(yu, {
        ref_key: "viewer",
        ref: s
      }, null, 512),
      L.value ? fe("", !0) : (q(), Mt(lu, {
        key: 0,
        ref_key: "shelf",
        ref: t,
        items: r.value,
        original: I.value
      }, null, 8, ["items", "original"])),
      A.value ? (q(), G("div", Su, [
        w[6] || (w[6] = v("div", { class: "drag" }, null, -1)),
        v("button", Mu, [
          Q(se(pc))
        ]),
        v("button", Tu, [
          Q(se(wc))
        ]),
        v("button", $u, [
          Q(se(kn))
        ])
      ])) : fe("", !0),
      v("nav", Eu, [
        w[8] || (w[8] = v("a", {
          class: "brand",
          href: "#/",
          "aria-label": "GameVault 首页",
          title: "GameVault"
        }, [
          v("b", null, "GV")
        ], -1)),
        w[9] || (w[9] = v("span", {
          class: "navRule",
          "aria-hidden": "true"
        }, null, -1)),
        (q(), G(we, null, jt(c, ([D, Z, re]) => v("a", {
          key: D,
          href: "#/" + D,
          class: _t({ active: f.value === D }),
          "aria-label": Z,
          title: Z
        }, [
          (q(), Mt(Ol(re))),
          v("span", null, ce(Z), 1)
        ], 10, Au)), 64)),
        v("button", {
          id: "settings",
          onClick: M,
          "aria-label": "设置",
          title: "设置"
        }, [
          Q(se(bc)),
          w[7] || (w[7] = v("span", null, "设置", -1))
        ])
      ]),
      v("main", null, [
        v("header", null, [
          v("div", Lu, [
            v("div", Ou, [
              v("h1", null, ce(i.value.title), 1),
              y.value ? (q(), G("span", Pu, ce(String(r.value.length).padStart(2, "0")), 1)) : fe("", !0)
            ])
          ]),
          v("div", Ru, [
            Q(se(yc)),
            w[10] || (w[10] = v("input", {
              type: "search",
              id: "search",
              placeholder: "搜索收藏",
              "aria-label": "搜索"
            }, null, -1)),
            w[11] || (w[11] = v("kbd", null, "/", -1))
          ]),
          fl(v("div", Iu, [
            v("label", ju, [
              Q(se(oc)),
              w[12] || (w[12] = v("select", {
                id: "sort",
                "aria-label": "排序"
              }, [
                v("option", null, "默认排序"),
                v("option", null, "评分最高"),
                v("option", null, "最新发售"),
                v("option", null, "名称"),
                v("option", null, "最近更新"),
                v("option", null, "体积最大")
              ], -1))
            ]),
            v("button", {
              id: "filter",
              title: "筛选",
              "aria-label": "筛选",
              class: _t({ on: l.value.length })
            }, [
              Q(se(_c))
            ], 2),
            !L.value && r.value.length ? (q(), G("button", {
              key: 0,
              class: "shelfEntry",
              title: "全屏浏览",
              "aria-label": "全屏浏览",
              onClick: w[0] || (w[0] = (D) => t.value?.open())
            }, [
              Q(se(uc)),
              w[13] || (w[13] = v("span", null, "全屏", -1))
            ])) : fe("", !0),
            v("button", {
              class: "density",
              title: "紧凑排列",
              "aria-label": "紧凑排列",
              "aria-pressed": j.value,
              onClick: w[1] || (w[1] = (D) => B(!j.value))
            }, [
              Q(se(fc))
            ], 8, Du),
            v("button", Fu, [
              Q(se(ks))
            ]),
            v("div", {
              id: "addMenu",
              popover: "",
              onClick: w[2] || (w[2] = (D) => D.currentTarget.hidePopover())
            }, [
              v("button", Hu, [
                Q(se(ks)),
                w[14] || (w[14] = Te("添加作品", -1))
              ]),
              v("button", Nu, [
                Q(se(ac)),
                w[15] || (w[15] = Te("选择目录并扫描新增", -1))
              ]),
              v("button", Bu, [
                Q(se(mc)),
                w[16] || (w[16] = Te("刷新收藏", -1))
              ])
            ])
          ], 512), [
            [Aa, !i.value.list]
          ]),
          i.value.route === "groups" ? (q(), G("button", Vu, [
            Q(se(ks))
          ])) : fe("", !0)
        ]),
        n.value ? (q(), Mt(Kc, {
          key: n.value.id,
          firm: n.value,
          title: i.value.title,
          background: L.value ? void 0 : r.value.find((D) => D.cover)?.cover
        }, null, 8, ["firm", "title", "background"])) : fe("", !0),
        !i.value.list && l.value.length ? (q(), G("div", Wu, [
          (q(!0), G(we, null, jt(l.value, (D) => (q(), G("button", {
            "data-index": D.index,
            key: D.index
          }, ce(D.label) + " ×", 9, qu))), 128)),
          w[17] || (w[17] = v("button", { "data-reset": "" }, "重置", -1))
        ])) : fe("", !0),
        E.value ? (q(), G("p", Ku, ce(E.value), 1)) : fe("", !0),
        v("section", {
          id: "grid",
          class: _t({ list: i.value.list, compact: j.value && !i.value.list })
        }, [
          i.value.list ? (q(!0), G(we, { key: 0 }, jt(r.value, (D) => (q(), G("article", {
            key: D.id
          }, [
            v("a", {
              href: D.url
            }, [
              D.pictures?.length ? (q(), G("div", zu, [
                (q(!0), G(we, null, jt(D.pictures, (Z) => (q(), G("img", {
                  src: Z,
                  loading: "lazy",
                  alt: ""
                }, null, 8, Gu))), 256))
              ])) : fe("", !0),
              v("h2", null, ce(D.title), 1),
              v("small", null, ce(D.count) + " 部作品　" + ce(D.roles), 1)
            ], 8, Uu),
            D.homepage ? (q(), G("a", {
              key: 0,
              href: D.homepage,
              target: "_blank",
              rel: "noreferrer",
              class: "gold"
            }, "官网 ↗", 8, Yu)) : fe("", !0),
            i.value.route === "groups" ? (q(), G("div", {
              key: 1,
              class: "tools",
              "data-id": D.id
            }, [
              v("input", {
                type: "color",
                "aria-label": "换色",
                value: D.color
              }, null, 8, Xu),
              w[18] || (w[18] = v("button", { "data-op": "rename" }, "重命名", -1)),
              w[19] || (w[19] = v("button", { "data-op": "delete" }, "删除", -1))
            ], 8, Ju)) : fe("", !0)
          ]))), 128)) : (q(!0), G(we, { key: 1 }, jt(r.value, (D, Z) => (q(), G("a", {
            class: "game",
            key: D.id,
            href: D.url,
            title: L.value ? void 0 : I.value && D.original || D.title
          }, [
            v("div", Qu, [
              D.cover ? (q(), G(we, { key: 0 }, [
                v("div", ef, [
                  v("img", {
                    src: D.cover,
                    alt: "",
                    loading: "lazy"
                  }, null, 8, tf)
                ]),
                v("img", {
                  src: D.cover,
                  alt: "",
                  loading: "lazy",
                  decoding: "async"
                }, null, 8, nf)
              ], 64)) : (q(), G("div", sf, ce(D.title), 1)),
              L.value ? (q(), Mt(se(Wi), {
                key: 2,
                class: "veil"
              })) : fe("", !0)
            ]),
            v("div", rf, [
              v("strong", null, ce(L.value ? "藏品 " + String(Z + 1).padStart(2, "0") : I.value && D.original || D.title), 1),
              v("small", null, ce(String(Z + 1).padStart(2, "0")), 1)
            ]),
            L.value ? fe("", !0) : (q(), G("span", of, ce(D.dev), 1))
          ], 8, Zu))), 128)),
          y.value && !r.value.length ? (q(), G("article", lf, [
            Q(se(qi)),
            v("h2", null, ce(p.value ? "收藏第一部作品" : i.value.route === "groups" ? "还没有分组" : "没有匹配的内容"), 1),
            p.value && !i.value.list ? (q(), G(we, { key: 0 }, [
              w[20] || (w[20] = v("p", null, "手动添加作品，或从本地游戏目录开始。", -1)),
              v("button", {
                class: "accent",
                onClick: w[3] || (w[3] = (D) => P("addCard").click())
              }, "添加作品"),
              se(U) ? (q(), G("button", {
                key: 0,
                onClick: w[4] || (w[4] = (D) => P("choose").click())
              }, "选择目录")) : fe("", !0)
            ], 64)) : i.value.route === "groups" ? (q(), G("button", af, "新建分组")) : (q(), G("button", cf, "清空搜索和筛选"))
          ])) : fe("", !0)
        ], 2)
      ]),
      v("dialog", {
        ref_key: "settings",
        ref: C,
        class: "prefs"
      }, [
        v("div", uf, [
          w[21] || (w[21] = v("h2", null, "设置", -1)),
          v("button", {
            onClick: w[5] || (w[5] = (D) => C.value?.close()),
            "aria-label": "关闭设置"
          }, [
            Q(se(kn))
          ])
        ]),
        v("section", null, [
          v("button", {
            role: "switch",
            "aria-checked": I.value,
            onClick: V
          }, [
            Q(se(dc)),
            w[22] || (w[22] = Te("优先显示原名", -1)),
            w[23] || (w[23] = v("i", null, null, -1))
          ], 8, ff),
          w[26] || (w[26] = v("p", null, "收藏墙缺少原名时显示收藏标题。", -1)),
          v("button", {
            id: "privacy",
            role: "switch",
            "aria-checked": L.value,
            onClick: ue
          }, [
            Q(se(Wi)),
            w[24] || (w[24] = Te("隐蔽模式", -1)),
            w[25] || (w[25] = v("i", null, null, -1))
          ], 8, df),
          w[27] || (w[27] = v("p", null, "隐藏收藏墙的封面和标题，详情仍可查看。", -1))
        ]),
        v("details", hf, [
          w[34] || (w[34] = v("summary", null, "使用帮助 · GameVault 1.0", -1)),
          v("section", null, [
            v("div", pf, [
              w[28] || (w[28] = v("h3", null, "接入自己的 AI 助手", -1)),
              v("button", {
                disabled: !O.value,
                onClick: J
              }, "复制 MCP 配置", 8, gf)
            ]),
            w[32] || (w[32] = v("p", null, "让 Agent 查找作品、补充资料或整理分组。仅浏览收藏无需接入。", -1)),
            v("details", null, [
              w[29] || (w[29] = v("summary", null, "如何连接", -1)),
              w[30] || (w[30] = v("p", null, [
                Te("安装 Python 3.11 或更新版本，在 GameVault 目录运行 "),
                v("code", null, "python -m pip install -r requirements.txt"),
                Te("。将配置合并到支持 stdio 的客户端，必要时将 python 换成解释器绝对路径。")
              ], -1)),
              v("textarea", {
                readonly: "",
                "aria-label": "MCP 配置",
                value: O.value,
                rows: "7"
              }, null, 8, mf),
              w[31] || (w[31] = v("p", null, "只连接可信客户端。Agent 能读取和修改名片，资料可能发送给你选择的模型。", -1))
            ]),
            v("small", vf, ce(N.value), 1),
            w[33] || (w[33] = v("details", null, [
              v("summary", null, "如何备份"),
              v("p", null, "关闭应用和 Agent 后，复制整个 GameVault 文件夹。游戏本体和存档需单独备份。")
            ], -1))
          ])
        ])
      ], 512)
    ], 64));
  }
});
Qa(yf).mount("#app");
