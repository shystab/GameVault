// @__NO_SIDE_EFFECTS__
function ws(e) {
  const t = /* @__PURE__ */ Object.create(null);
  for (const n of e.split(",")) t[n] = 1;
  return (n) => n in t;
}
const pe = {}, $t = [], tt = () => {
}, Ei = () => !1, Rn = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // uppercase letter
(e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), jn = (e) => e.startsWith("onUpdate:"), we = Object.assign, xs = (e, t) => {
  const n = e.indexOf(t);
  n > -1 && e.splice(n, 1);
}, zr = Object.prototype.hasOwnProperty, ne = (e, t) => zr.call(e, t), q = Array.isArray, yt = (e) => Ft(e) === "[object Map]", Cn = (e) => Ft(e) === "[object Set]", Ns = (e) => Ft(e) === "[object Date]", J = (e) => typeof e == "function", ye = (e) => typeof e == "string", nt = (e) => typeof e == "symbol", ae = (e) => e !== null && typeof e == "object", Ti = (e) => (ae(e) || J(e)) && J(e.then) && J(e.catch), Ai = Object.prototype.toString, Ft = (e) => Ai.call(e), Gr = (e) => Ft(e).slice(8, -1), Oi = (e) => Ft(e) === "[object Object]", ks = (e) => ye(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, qt = /* @__PURE__ */ ws(
  // the leading comma is intentional so empty string "" is also included
  ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
), Yr = 1e4, Dn = (e) => {
  let t = /* @__PURE__ */ Object.create(null), n = 0;
  return ((s) => {
    const i = t[s];
    return i !== void 0 ? i : (++n > Yr && (t = /* @__PURE__ */ Object.create(null), n = 1), t[s] = e(s));
  });
}, Jr = /-\w/g, Oe = /* @__PURE__ */ Dn((e) => e.replace(Jr, (t) => t.slice(1).toUpperCase())), Xr = /\B([A-Z])/g, wt = /* @__PURE__ */ Dn(
  (e) => e.replace(Xr, "-$1").toLowerCase()
), Fn = /* @__PURE__ */ Dn((e) => e.charAt(0).toUpperCase() + e.slice(1)), Gn = /* @__PURE__ */ Dn((e) => e ? `on${Fn(e)}` : ""), et = (e, t) => !Object.is(e, t), Yn = (e, ...t) => {
  for (let n = 0; n < e.length; n++)
    e[n](...t);
}, Pi = (e, t, n, s = !1) => {
  Object.defineProperty(e, t, {
    configurable: !0,
    enumerable: !1,
    writable: s,
    value: n
  });
}, Zr = (e) => {
  const t = parseFloat(e);
  return isNaN(t) ? e : t;
};
let Bs;
const Hn = () => Bs || (Bs = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {});
function cn(e) {
  if (q(e)) {
    const t = {};
    for (let n = 0; n < e.length; n++) {
      const s = e[n], i = ye(s) ? no(s) : cn(s);
      if (i)
        for (const r in i)
          t[r] = i[r];
    }
    return t;
  } else if (ye(e) || ae(e))
    return e;
}
const Qr = /;(?![^(]*\))/g, eo = /:([^]+)/, to = /"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;
function no(e) {
  const t = {};
  return e.replace(to, (n) => n.startsWith("/*") ? "" : n).split(Qr).forEach((n) => {
    if (n) {
      const s = n.split(eo);
      s.length > 1 && (t[s[0].trim()] = s[1].trim());
    }
  }), t;
}
function bt(e) {
  let t = "";
  if (ye(e))
    t = e;
  else if (q(e))
    for (let n = 0; n < e.length; n++) {
      const s = bt(e[n]);
      s && (t += s + " ");
    }
  else if (ae(e))
    for (const n in e)
      e[n] && (t += n + " ");
  return t.trim();
}
const so = "itemscope,allowfullscreen,disablepictureinpicture,disableremoteplayback,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly", io = /* @__PURE__ */ ws(so);
function Li(e) {
  return !!e || e === "";
}
function ro(e, t, n) {
  if (e.length !== t.length) return !1;
  let s = !0;
  for (let i = 0; s && i < e.length; i++)
    s = Nn(e[i], t[i], n);
  return s;
}
function Ks(e, t, n) {
  if (e.size !== t.size) return !1;
  const s = Array.from(t), i = new Uint8Array(s.length);
  for (const r of e) {
    let o = -1;
    for (let l = 0; l < s.length; l++)
      if (!i[l] && Nn(r, s[l], n)) {
        o = l;
        break;
      }
    if (o < 0) return !1;
    i[o] = 1;
  }
  return !0;
}
function oo(e, t, n) {
  let s = yt(e), i = yt(t);
  if (s || i || (s = Cn(e), i = Cn(t), s || i))
    return s && i ? Ks(e, t, n) : !1;
  const r = Object.keys(e).length, o = Object.keys(t).length;
  if (r !== o)
    return !1;
  for (const l in e) {
    const c = ne(e, l), h = ne(t, l);
    if (c && !h || !c && h || !Nn(e[l], t[l], n))
      return !1;
  }
  return Us(e) === Us(t);
}
function Ws(e, t, n, s) {
  n || (n = [/* @__PURE__ */ new Map(), /* @__PURE__ */ new Map()]);
  const [i, r] = n;
  if (i.has(e) || r.has(t))
    return i.get(e) === t && r.get(t) === e;
  i.set(e, t), r.set(t, e);
  const o = s(e, t, n);
  return i.delete(e), r.delete(t), o;
}
function Nn(e, t, n) {
  if (e === t) return !0;
  let s = Ns(e), i = Ns(t);
  return s || i ? s && i ? e.getTime() === t.getTime() : !1 : (s = nt(e), i = nt(t), s || i ? e === t : (s = q(e), i = q(t), s || i ? s && i ? Ws(e, t, n, ro) : !1 : (s = ae(e), i = ae(t), s || i ? !s || !i ? !1 : Ws(e, t, n, oo) : String(e) === String(t))));
}
function Us(e) {
  return Object.getPrototypeOf(e) === null && e[Symbol.toPrimitive] == null && typeof e.toString != "function" && typeof e.valueOf != "function" ? Ft(e) : String(e);
}
const Ii = (e) => !!(e && e.__v_isRef === !0), re = (e) => ye(e) ? e : e == null ? "" : q(e) || ae(e) && (e.toString === Ai || !J(e.toString)) ? Ii(e) ? re(e.value) : JSON.stringify(e, Ri, 2) : String(e), Ri = (e, t) => Ii(t) ? Ri(e, t.value) : yt(t) ? {
  [`Map(${t.size})`]: [...t.entries()].reduce(
    (n, [s, i], r) => (n[Jn(s, r) + " =>"] = i, n),
    {}
  )
} : Cn(t) ? {
  [`Set(${t.size})`]: [...t.values()].map((n) => Jn(n))
} : nt(t) ? Jn(t) : ae(t) && !q(t) && !Oi(t) ? String(t) : t, Jn = (e, t = "") => {
  var n;
  return (
    // Symbol.description in es2019+ so we need to cast here to pass
    // the lib: es2016 check
    nt(e) ? `Symbol(${(n = e.description) != null ? n : t})` : e
  );
};
let _e;
class ji {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t = !1) {
    this.detached = t, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this._warnOnRun = !0, this.__v_skip = !0, !t && _e && (_e.active ? (this.parent = _e, this.index = (_e.scopes || (_e.scopes = [])).push(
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
      const n = _e;
      try {
        return _e = this, t();
      } finally {
        _e = n;
      }
    }
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  on() {
    ++this._on === 1 && (this.prevScope = _e, _e = this);
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  off() {
    if (this._on > 0 && --this._on === 0) {
      if (_e === this)
        _e = this.prevScope;
      else {
        let t = _e;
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
function Di() {
  return _e;
}
function lo(e, t = !1) {
  _e && (_e.active ? _e.cleanups.push(e) : e());
}
let ge;
const Xn = /* @__PURE__ */ new WeakSet();
class Fi {
  constructor(t) {
    this.fn = t, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, _e && (_e.active ? _e.effects.push(this) : this.flags &= -2);
  }
  pause() {
    this.flags |= 64;
  }
  resume() {
    this.flags & 64 && (this.flags &= -65, Xn.has(this) && (Xn.delete(this), this.trigger()));
  }
  /**
   * @internal
   */
  notify() {
    this.flags & 2 && !(this.flags & 32) || this.flags & 8 || Ni(this);
  }
  run() {
    if (!(this.flags & 1))
      return this.fn();
    this.flags |= 2, Vs(this), Bi(this);
    const t = ge, n = Ke;
    ge = this, Ke = !0;
    try {
      return this.fn();
    } finally {
      Ki(this), ge = t, Ke = n, this.flags &= -3;
    }
  }
  stop() {
    if (this.flags & 1) {
      for (let t = this.deps; t; t = t.nextDep)
        Ms(t);
      this.deps = this.depsTail = void 0, Vs(this), this.onStop && this.onStop(), this.flags &= -2;
    }
  }
  trigger() {
    this.flags & 64 ? Xn.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
  }
  /**
   * @internal
   */
  runIfDirty() {
    cs(this) && this.run();
  }
  get dirty() {
    return cs(this);
  }
}
let Hi = 0, zt, Gt;
function Ni(e, t = !1) {
  if (e.flags |= 8, t) {
    e.next = Gt, Gt = e;
    return;
  }
  e.next = zt, zt = e;
}
function Ss() {
  Hi++;
}
function Cs() {
  if (--Hi > 0)
    return;
  if (Gt) {
    let t = Gt;
    for (Gt = void 0; t; ) {
      const n = t.next;
      t.next = void 0, t.flags &= -9, t = n;
    }
  }
  let e;
  for (; zt; ) {
    let t = zt;
    for (zt = void 0; t; ) {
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
function Bi(e) {
  for (let t = e.deps; t; t = t.nextDep)
    t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function Ki(e) {
  let t, n = e.depsTail, s = n;
  for (; s; ) {
    const i = s.prevDep;
    s.version === -1 ? (s === n && (n = i), Ms(s), ao(s)) : t = s, s.dep.activeLink = s.prevActiveLink, s.prevActiveLink = void 0, s = i;
  }
  e.deps = t, e.depsTail = n;
}
function cs(e) {
  for (let t = e.deps; t; t = t.nextDep)
    if (t.dep.version !== t.version || t.dep.computed && (Wi(t.dep.computed) || t.dep.version !== t.version))
      return !0;
  return !!e._dirty;
}
function Wi(e) {
  if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === en) || (e.globalVersion = en, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !cs(e))))
    return;
  e.flags |= 2;
  const t = e.dep, n = ge, s = Ke;
  ge = e, Ke = !0;
  try {
    Bi(e);
    const i = e.fn(e._value);
    (t.version === 0 || et(i, e._value)) && (e.flags |= 128, e._value = i, t.version++);
  } catch (i) {
    throw t.version++, i;
  } finally {
    ge = n, Ke = s, Ki(e), e.flags &= -3;
  }
}
function Ms(e, t = !1) {
  const { dep: n, prevSub: s, nextSub: i } = e;
  if (s && (s.nextSub = i, e.prevSub = void 0), i && (i.prevSub = s, e.nextSub = void 0), n.subs === e && (n.subs = s, !s && n.computed)) {
    n.computed.flags &= -5;
    for (let r = n.computed.deps; r; r = r.nextDep)
      Ms(r, !0);
  }
  !t && !--n.sc && n.map && n.map.delete(n.key);
}
function ao(e) {
  const { prevDep: t, nextDep: n } = e;
  t && (t.nextDep = n, e.prevDep = void 0), n && (n.prevDep = t, e.nextDep = void 0);
}
let Ke = !0;
const Ui = [];
function st() {
  Ui.push(Ke), Ke = !1;
}
function it() {
  const e = Ui.pop();
  Ke = e === void 0 ? !0 : e;
}
function Vs(e) {
  const { cleanup: t } = e;
  if (e.cleanup = void 0, t) {
    const n = ge;
    ge = void 0;
    try {
      t();
    } finally {
      ge = n;
    }
  }
}
let en = 0;
class co {
  constructor(t, n) {
    this.sub = t, this.dep = n, this.version = n.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
  }
}
class $s {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t) {
    this.computed = t, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
  }
  track(t) {
    if (!ge || !Ke || ge === this.computed)
      return;
    let n = this.activeLink;
    if (n === void 0 || n.sub !== ge)
      n = this.activeLink = new co(ge, this), ge.deps ? (n.prevDep = ge.depsTail, ge.depsTail.nextDep = n, ge.depsTail = n) : ge.deps = ge.depsTail = n, Vi(n);
    else if (n.version === -1 && (n.version = this.version, n.nextDep)) {
      const s = n.nextDep;
      s.prevDep = n.prevDep, n.prevDep && (n.prevDep.nextDep = s), n.prevDep = ge.depsTail, n.nextDep = void 0, ge.depsTail.nextDep = n, ge.depsTail = n, ge.deps === n && (ge.deps = s);
    }
    return n;
  }
  trigger(t) {
    this.version++, en++, this.notify(t);
  }
  notify(t) {
    Ss();
    try {
      for (let n = this.subs; n; n = n.prevSub)
        n.sub.notify() && n.sub.dep.notify();
    } finally {
      Cs();
    }
  }
}
function Vi(e) {
  if (e.dep.sc++, e.sub.flags & 4) {
    const t = e.dep.computed;
    if (t && !e.dep.subs) {
      t.flags |= 20;
      for (let s = t.deps; s; s = s.nextDep)
        Vi(s);
    }
    const n = e.dep.subs;
    n !== e && (e.prevSub = n, n && (n.nextSub = e)), e.dep.subs = e;
  }
}
const us = /* @__PURE__ */ new WeakMap(), Et = /* @__PURE__ */ Symbol(
  ""
), fs = /* @__PURE__ */ Symbol(
  ""
), jt = /* @__PURE__ */ Symbol(
  ""
);
function ke(e, t, n) {
  if (Ke && ge) {
    let s = us.get(e);
    s || us.set(e, s = /* @__PURE__ */ new Map());
    let i = s.get(n);
    i || (s.set(n, i = new $s()), i.map = s, i.key = n), i.track();
  }
}
function ut(e, t, n, s, i, r) {
  const o = us.get(e);
  if (!o) {
    en++;
    return;
  }
  const l = (c) => {
    c && c.trigger();
  };
  if (Ss(), t === "clear")
    o.forEach(l);
  else {
    const c = q(e), h = c && ks(n);
    if (c && n === "length") {
      const d = Number(s);
      o.forEach((g, w) => {
        (w === "length" || w === jt || !nt(w) && w >= d) && l(g);
      });
    } else
      switch ((n !== void 0 || o.has(void 0)) && l(o.get(n)), h && l(o.get(jt)), t) {
        case "add":
          c ? h && l(o.get("length")) : (l(o.get(Et)), yt(e) && l(o.get(fs)));
          break;
        case "delete":
          c || (l(o.get(Et)), yt(e) && l(o.get(fs)));
          break;
        case "set":
          yt(e) && l(o.get(Et));
          break;
      }
  }
  Cs();
}
function Ot(e) {
  const t = /* @__PURE__ */ ie(e);
  return t === e || (ke(t, "iterate", jt), /* @__PURE__ */ je(e)) ? t : /* @__PURE__ */ We(e) ? /* @__PURE__ */ dt(e) ? t.map((n) => _t(De(n))) : t.map(_t) : t.map(De);
}
function Bn(e) {
  return ke(e = /* @__PURE__ */ ie(e), "iterate", jt), e;
}
const uo = (e) => _t(De(e));
function ct(e) {
  return /* @__PURE__ */ We(e) ? /* @__PURE__ */ dt(e) ? uo : _t : De;
}
const fo = {
  __proto__: null,
  [Symbol.iterator]() {
    return Zn(this, Symbol.iterator, ct(this));
  },
  concat(...e) {
    return Ot(this).concat(
      ...e.map((t) => q(t) ? Ot(t) : t)
    );
  },
  entries() {
    const e = ct(this);
    return Zn(this, "entries", (t) => (t[1] = e(t[1]), t));
  },
  every(e, t) {
    return lt(this, "every", e, t, void 0, arguments);
  },
  filter(e, t) {
    return lt(
      this,
      "filter",
      e,
      t,
      (n) => n.map(ct(this)),
      arguments
    );
  },
  find(e, t) {
    return lt(
      this,
      "find",
      e,
      t,
      // only the found item is wrapped, so read the flags only then
      (n) => ct(this)(n),
      arguments
    );
  },
  findIndex(e, t) {
    return lt(this, "findIndex", e, t, void 0, arguments);
  },
  findLast(e, t) {
    return lt(
      this,
      "findLast",
      e,
      t,
      // only the found item is wrapped, so read the flags only then
      (n) => ct(this)(n),
      arguments
    );
  },
  findLastIndex(e, t) {
    return lt(this, "findLastIndex", e, t, void 0, arguments);
  },
  // flat, flatMap could benefit from ARRAY_ITERATE but are not straight-forward to implement
  forEach(e, t) {
    return lt(this, "forEach", e, t, void 0, arguments);
  },
  includes(...e) {
    return Qn(this, "includes", e);
  },
  indexOf(...e) {
    return Qn(this, "indexOf", e);
  },
  join(e) {
    return Ot(this).join(e);
  },
  // keys() iterator only reads `length`, no optimization required
  lastIndexOf(...e) {
    return Qn(this, "lastIndexOf", e);
  },
  map(e, t) {
    return lt(this, "map", e, t, void 0, arguments);
  },
  pop() {
    return Ht(this, "pop");
  },
  push(...e) {
    return Ht(this, "push", e);
  },
  reduce(e, ...t) {
    return zs(this, "reduce", e, t);
  },
  reduceRight(e, ...t) {
    return zs(this, "reduceRight", e, t);
  },
  shift() {
    return Ht(this, "shift");
  },
  // slice could use ARRAY_ITERATE but also seems to beg for range tracking
  some(e, t) {
    return lt(this, "some", e, t, void 0, arguments);
  },
  splice(...e) {
    return Ht(this, "splice", e);
  },
  toReversed() {
    return Ot(this).toReversed();
  },
  toSorted(e) {
    return Ot(this).toSorted(e);
  },
  toSpliced(...e) {
    return Ot(this).toSpliced(...e);
  },
  unshift(...e) {
    return Ht(this, "unshift", e);
  },
  values() {
    return Zn(this, "values", ct(this));
  }
};
function Zn(e, t, n) {
  const s = Bn(e), i = s[t], r = i.call(s);
  if (s !== e && !/* @__PURE__ */ je(e)) {
    if (r[Symbol.toStringTag] === "Array Iterator") {
      const o = Object.create(Object.getPrototypeOf(r));
      return o.next = () => qs(r.next(), n), i !== qi[t] && Object.defineProperties(o, {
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
    r._next = r.next, r.next = () => qs(r._next(), n);
  }
  return r;
}
function qs(e, t) {
  return e.done || (e.value = t(e.value)), e;
}
const qi = Array.prototype;
function lt(e, t, n, s, i, r) {
  const o = Bn(e), l = o !== e && !/* @__PURE__ */ je(e), c = o[t];
  if (c !== qi[t]) {
    const g = c.apply(e, r);
    return l ? De(g) : g;
  }
  let h = n;
  if (o !== e)
    if (l) {
      const g = ct(e);
      h = function(w, T) {
        return n.call(this, g(w), T, e);
      };
    } else n.length > 2 && (h = function(g, w) {
      return n.call(this, g, w, e);
    });
  const d = c.call(o, h, s);
  return l && i ? i(d) : d;
}
function zs(e, t, n, s) {
  const i = Bn(e), r = i !== e && !/* @__PURE__ */ je(e);
  let o = n, l = !1;
  if (i !== e)
    if (r) {
      const h = ct(e);
      l = s.length === 0, o = function(d, g, w) {
        return l && (l = !1, d = h(d)), n.call(this, d, h(g), w, e);
      };
    } else n.length > 3 && (o = function(h, d, g) {
      return n.call(this, h, d, g, e);
    });
  const c = i[t](o, ...s);
  return l ? ct(e)(c) : c;
}
function Qn(e, t, n) {
  const s = /* @__PURE__ */ ie(e);
  ke(s, "iterate", jt);
  const i = s[t](...n);
  return (i === -1 || i === !1) && /* @__PURE__ */ Os(n[0]) ? (n[0] = /* @__PURE__ */ ie(n[0]), s[t](...n)) : i;
}
function Ht(e, t, n = []) {
  st(), Ss();
  const s = (/* @__PURE__ */ ie(e))[t].apply(e, n);
  return Cs(), it(), s;
}
const ho = /* @__PURE__ */ ws("__proto__,__v_isRef,__isVue"), zi = /* @__PURE__ */ new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(nt)
);
function po(e) {
  nt(e) || (e = String(e));
  const t = /* @__PURE__ */ ie(this);
  return ke(t, "has", e), t.hasOwnProperty(e);
}
class Gi {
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
      return s === (i ? r ? So : Zi : r ? Xi : Ji).get(t) || // receiver is not the reactive proxy, but has the same prototype
      // this means the receiver is a user proxy of the reactive proxy
      Object.getPrototypeOf(t) === Object.getPrototypeOf(s) ? t : void 0;
    const o = q(t);
    if (!i) {
      let c;
      if (o && (c = fo[n]))
        return c;
      if (n === "hasOwnProperty")
        return po;
    }
    const l = Reflect.get(
      t,
      n,
      // if this is a proxy wrapping a ref, return methods using the raw ref
      // as receiver so that we don't have to call `toRaw` on the ref in all
      // its class methods
      /* @__PURE__ */ Se(t) ? t : s
    );
    if ((nt(n) ? zi.has(n) : ho(n)) || (i || ke(t, "get", n), r))
      return l;
    if (/* @__PURE__ */ Se(l)) {
      const c = o && ks(n) ? l : l.value;
      return i && ae(c) ? /* @__PURE__ */ hs(c) : c;
    }
    return ae(l) ? i ? /* @__PURE__ */ hs(l) : /* @__PURE__ */ Ts(l) : l;
  }
}
class Yi extends Gi {
  constructor(t = !1) {
    super(!1, t);
  }
  set(t, n, s, i) {
    let r = t[n];
    const o = q(t) && ks(n);
    if (!this._isShallow) {
      const h = /* @__PURE__ */ We(r);
      if (!/* @__PURE__ */ je(s) && !/* @__PURE__ */ We(s) && (r = /* @__PURE__ */ ie(r), s = /* @__PURE__ */ ie(s)), !o && /* @__PURE__ */ Se(r) && !/* @__PURE__ */ Se(s))
        return h || (r.value = s), !0;
    }
    const l = o ? Number(n) < t.length : ne(t, n), c = Reflect.set(
      t,
      n,
      s,
      /* @__PURE__ */ Se(t) ? t : i
    );
    return t === /* @__PURE__ */ ie(i) && c && (l ? et(s, r) && ut(t, "set", n, s) : ut(t, "add", n, s)), c;
  }
  deleteProperty(t, n) {
    const s = ne(t, n);
    t[n];
    const i = Reflect.deleteProperty(t, n);
    return i && s && ut(t, "delete", n, void 0), i;
  }
  has(t, n) {
    const s = Reflect.has(t, n);
    return (!nt(n) || !zi.has(n)) && ke(t, "has", n), s;
  }
  ownKeys(t) {
    return ke(
      t,
      "iterate",
      q(t) ? "length" : Et
    ), Reflect.ownKeys(t);
  }
}
class go extends Gi {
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
const mo = /* @__PURE__ */ new Yi(), vo = /* @__PURE__ */ new go(), yo = /* @__PURE__ */ new Yi(!0);
const ds = (e) => e, pn = (e) => Reflect.getPrototypeOf(e);
function bo(e, t, n) {
  return function(...s) {
    const i = this.__v_raw, r = /* @__PURE__ */ ie(i), o = yt(r), l = e === "entries" || e === Symbol.iterator && o, c = e === "keys" && o, h = i[e](...s), d = n ? ds : t ? _t : De;
    return !t && ke(
      r,
      "iterate",
      c ? fs : Et
    ), we(
      // inheriting all iterator properties
      Object.create(h),
      {
        // iterator protocol
        next() {
          const { value: g, done: w } = h.next();
          return w ? { value: g, done: w } : {
            value: l ? [d(g[0]), d(g[1])] : d(g),
            done: w
          };
        }
      }
    );
  };
}
function gn(e) {
  return function(...t) {
    return e === "delete" ? !1 : e === "clear" ? void 0 : this;
  };
}
function _o(e, t) {
  const n = {
    get(i) {
      const r = this.__v_raw, o = /* @__PURE__ */ ie(r), l = /* @__PURE__ */ ie(i);
      e || (et(i, l) && ke(o, "get", i), ke(o, "get", l));
      const { has: c } = pn(o), h = t ? ds : e ? _t : De;
      if (c.call(o, i))
        return h(r.get(i));
      if (c.call(o, l))
        return h(r.get(l));
      r !== o && r.get(i);
    },
    get size() {
      const i = this.__v_raw;
      return !e && ke(/* @__PURE__ */ ie(i), "iterate", Et), i.size;
    },
    has(i) {
      const r = this.__v_raw, o = /* @__PURE__ */ ie(r), l = /* @__PURE__ */ ie(i);
      return e || (et(i, l) && ke(o, "has", i), ke(o, "has", l)), i === l ? r.has(i) : r.has(i) || r.has(l);
    },
    forEach(i, r) {
      const o = this, l = o.__v_raw, c = /* @__PURE__ */ ie(l), h = t ? ds : e ? _t : De;
      return !e && ke(c, "iterate", Et), l.forEach((d, g) => i.call(r, h(d), h(g), o));
    }
  };
  return we(
    n,
    e ? {
      add: gn("add"),
      set: gn("set"),
      delete: gn("delete"),
      clear: gn("clear")
    } : {
      add(i) {
        const r = /* @__PURE__ */ ie(this), o = pn(r), l = /* @__PURE__ */ ie(i), c = !t && !/* @__PURE__ */ je(i) && !/* @__PURE__ */ We(i) ? l : i;
        return o.has.call(r, c) || et(i, c) && o.has.call(r, i) || et(l, c) && o.has.call(r, l) || (r.add(c), ut(r, "add", c, c)), this;
      },
      set(i, r) {
        !t && !/* @__PURE__ */ je(r) && !/* @__PURE__ */ We(r) && (r = /* @__PURE__ */ ie(r));
        const o = /* @__PURE__ */ ie(this), { has: l, get: c } = pn(o);
        let h = l.call(o, i);
        h || (i = /* @__PURE__ */ ie(i), h = l.call(o, i));
        const d = c.call(o, i);
        return o.set(i, r), h ? et(r, d) && ut(o, "set", i, r) : ut(o, "add", i, r), this;
      },
      delete(i) {
        const r = /* @__PURE__ */ ie(this), { has: o, get: l } = pn(r);
        let c = o.call(r, i);
        c || (i = /* @__PURE__ */ ie(i), c = o.call(r, i)), l && l.call(r, i);
        const h = r.delete(i);
        return c && ut(r, "delete", i, void 0), h;
      },
      clear() {
        const i = /* @__PURE__ */ ie(this), r = i.size !== 0, o = i.clear();
        return r && ut(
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
    n[i] = bo(i, e, t);
  }), n;
}
function Es(e, t) {
  const n = _o(e, t);
  return (s, i, r) => i === "__v_isReactive" ? !e : i === "__v_isReadonly" ? e : i === "__v_isShallow" ? t : i === "__v_raw" ? s : Reflect.get(
    ne(n, i) && i in s ? n : s,
    i,
    r
  );
}
const wo = {
  get: /* @__PURE__ */ Es(!1, !1)
}, xo = {
  get: /* @__PURE__ */ Es(!1, !0)
}, ko = {
  get: /* @__PURE__ */ Es(!0, !1)
};
const Ji = /* @__PURE__ */ new WeakMap(), Xi = /* @__PURE__ */ new WeakMap(), Zi = /* @__PURE__ */ new WeakMap(), So = /* @__PURE__ */ new WeakMap();
function Co(e) {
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
function Ts(e) {
  return /* @__PURE__ */ We(e) ? e : As(
    e,
    !1,
    mo,
    wo,
    Ji
  );
}
// @__NO_SIDE_EFFECTS__
function Mo(e) {
  return As(
    e,
    !1,
    yo,
    xo,
    Xi
  );
}
// @__NO_SIDE_EFFECTS__
function hs(e) {
  return As(
    e,
    !0,
    vo,
    ko,
    Zi
  );
}
function As(e, t, n, s, i) {
  if (!ae(e) || e.__v_raw && !(t && e.__v_isReactive) || e.__v_skip || !Object.isExtensible(e))
    return e;
  const r = i.get(e);
  if (r)
    return r;
  const o = Co(Gr(e));
  if (o === 0)
    return e;
  const l = new Proxy(
    e,
    o === 2 ? s : n
  );
  return i.set(e, l), l;
}
// @__NO_SIDE_EFFECTS__
function dt(e) {
  return /* @__PURE__ */ We(e) ? /* @__PURE__ */ dt(e.__v_raw) : !!(e && e.__v_isReactive);
}
// @__NO_SIDE_EFFECTS__
function We(e) {
  return !!(e && e.__v_isReadonly);
}
// @__NO_SIDE_EFFECTS__
function je(e) {
  return !!(e && e.__v_isShallow);
}
// @__NO_SIDE_EFFECTS__
function Os(e) {
  return e ? !!e.__v_raw : !1;
}
// @__NO_SIDE_EFFECTS__
function ie(e) {
  const t = e && e.__v_raw;
  return t ? /* @__PURE__ */ ie(t) : e;
}
function $o(e) {
  return !ne(e, "__v_skip") && Object.isExtensible(e) && Pi(e, "__v_skip", !0), e;
}
const De = (e) => ae(e) ? /* @__PURE__ */ Ts(e) : e, _t = (e) => ae(e) ? /* @__PURE__ */ hs(e) : e;
// @__NO_SIDE_EFFECTS__
function Se(e) {
  return e ? e.__v_isRef === !0 : !1;
}
// @__NO_SIDE_EFFECTS__
function fe(e) {
  return Qi(e, !1);
}
// @__NO_SIDE_EFFECTS__
function Wt(e) {
  return Qi(e, !0);
}
function Qi(e, t) {
  return /* @__PURE__ */ Se(e) ? e : new Eo(e, t);
}
class Eo {
  constructor(t, n) {
    this.dep = new $s(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = n ? t : /* @__PURE__ */ ie(t), this._value = n ? t : De(t), this.__v_isShallow = n;
  }
  get value() {
    return this.dep.track(), this._value;
  }
  set value(t) {
    const n = this._rawValue, s = this.__v_isShallow || /* @__PURE__ */ je(t) || /* @__PURE__ */ We(t);
    t = s ? t : /* @__PURE__ */ ie(t), et(t, n) && (this._rawValue = t, this._value = s ? t : De(t), this.dep.trigger());
  }
}
function Q(e) {
  return /* @__PURE__ */ Se(e) ? e.value : e;
}
const To = {
  get: (e, t, n) => t === "__v_raw" ? e : Q(Reflect.get(e, t, n)),
  set: (e, t, n, s) => {
    const i = e[t];
    return /* @__PURE__ */ Se(i) && !/* @__PURE__ */ Se(n) ? (i.value = n, !0) : Reflect.set(e, t, n, s);
  }
};
function er(e) {
  return /* @__PURE__ */ dt(e) ? e : new Proxy(e, To);
}
class Ao {
  constructor(t, n, s) {
    this.fn = t, this.setter = n, this._value = void 0, this.dep = new $s(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = en - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !n, this.isSSR = s;
  }
  /**
   * @internal
   */
  notify() {
    if (this.flags |= 16, !(this.flags & 8) && // avoid infinite self recursion
    ge !== this)
      return Ni(this, !0), !0;
  }
  get value() {
    const t = this.dep.track();
    return Wi(this), t && (t.version = this.dep.version), this._value;
  }
  set value(t) {
    this.setter && this.setter(t);
  }
}
// @__NO_SIDE_EFFECTS__
function Oo(e, t, n = !1) {
  let s, i;
  return J(e) ? s = e : (s = e.get, i = e.set), new Ao(s, i, n);
}
const mn = {}, Mn = /* @__PURE__ */ new WeakMap();
let Mt;
function Po(e, t = !1, n = Mt) {
  if (n) {
    let s = Mn.get(n);
    s || Mn.set(n, s = []), s.push(e);
  }
}
function Lo(e, t, n = pe) {
  const { immediate: s, deep: i, once: r, scheduler: o, augmentJob: l, call: c, onStop: h } = n, d = (I) => i ? I : /* @__PURE__ */ je(I) || i === !1 || i === 0 ? Je(I, 1) : Je(I);
  let g, w, T, S, C = !1, A = !1;
  if (/* @__PURE__ */ Se(e) ? (w = () => e.value, C = /* @__PURE__ */ je(e)) : /* @__PURE__ */ dt(e) ? (w = () => d(e), C = !0) : q(e) ? (A = !0, C = e.some((I) => /* @__PURE__ */ dt(I) || /* @__PURE__ */ je(I)), w = () => e.map((I) => {
    if (/* @__PURE__ */ Se(I))
      return I.value;
    if (/* @__PURE__ */ dt(I))
      return d(I);
    if (J(I))
      return c ? c(I, 2) : I();
  })) : J(e) ? t ? w = c ? () => c(e, 2) : e : w = () => {
    if (T) {
      st();
      try {
        T();
      } finally {
        it();
      }
    }
    const I = Mt;
    Mt = g;
    try {
      return c ? c(e, 3, [S]) : e(S);
    } finally {
      Mt = I;
    }
  } : w = tt, t && i) {
    const I = w, K = i === !0 ? 1 / 0 : i;
    w = () => Je(I(), A ? K + 1 : K);
  }
  const F = Di(), O = () => {
    g.stop(), F && F.active && xs(F.effects, g);
  };
  let U = !1;
  if (r && t) {
    const I = t;
    t = (...K) => {
      U = !0;
      try {
        return I(...K);
      } finally {
        O();
      }
    };
  }
  let $ = A ? new Array(e.length).fill(mn) : mn;
  const W = (I) => {
    if (!(U || !(g.flags & 1) || !g.dirty && !I))
      if (t) {
        const K = g.run();
        if (I || i || C || (A ? K.some((ee, R) => et(ee, $[R])) : et(K, $))) {
          const ee = Mt;
          st();
          try {
            T && T(), Mt = g;
            const R = [
              K,
              // pass undefined as the old value when it's changed for the first time
              $ === mn ? void 0 : A && $[0] === mn ? [] : $,
              S
            ];
            $ = K, c ? c(t, 3, R) : (
              // @ts-expect-error
              t(...R)
            );
          } finally {
            Mt = ee, it();
          }
        }
      } else
        g.run();
  };
  return l && l(W), g = new Fi(w), g.scheduler = o ? () => o(W, !1) : W, S = (I) => Po(I, !1, g), T = g.onStop = () => {
    const I = Mn.get(g);
    if (I) {
      if (c)
        c(I, 4);
      else
        for (const K of I) K();
      Mn.delete(g);
    }
  }, h && (g.onStop = () => {
    T(), h();
  }), t ? s ? W(!0) : $ = g.run() : o ? o(W.bind(null, !0), !0) : g.run(), O.pause = g.pause.bind(g), O.resume = g.resume.bind(g), O.stop = O, O;
}
function Je(e, t = 1 / 0, n) {
  if (t <= 0 || !ae(e) || e.__v_skip || (n = n || /* @__PURE__ */ new Map(), (n.get(e) || 0) >= t))
    return e;
  if (n.set(e, t), t--, /* @__PURE__ */ Se(e))
    Je(e.value, t, n);
  else if (q(e))
    if (/* @__PURE__ */ dt(e) && !/* @__PURE__ */ We(e) && !/* @__PURE__ */ je(e)) {
      const s = /* @__PURE__ */ ie(e);
      ke(s, "iterate", jt);
      for (let i = 0; i < s.length; i++) {
        const r = s[i];
        Je(/* @__PURE__ */ Se(r) ? r : De(r), t, n);
      }
    } else
      for (let s = 0; s < e.length; s++)
        Je(e[s], t, n);
  else if (Cn(e) || yt(e))
    e.forEach((s) => {
      Je(s, t, n);
    });
  else if (Oi(e)) {
    for (const i in e)
      Je(e[i], t, n);
    const s = /* @__PURE__ */ ie(e);
    for (const i of Object.getOwnPropertySymbols(s))
      Object.prototype.propertyIsEnumerable.call(s, i) && Je(e[i], t, n);
  }
  return e;
}
function un(e, t, n, s) {
  try {
    return s ? e(...s) : e();
  } catch (i) {
    Kn(i, t, n);
  }
}
function Ue(e, t, n, s) {
  if (J(e)) {
    const i = un(e, t, n, s);
    return i && Ti(i) && i.catch((r) => {
      Kn(r, t, n, void 0, !0);
    }), i;
  }
  if (q(e)) {
    const i = [];
    for (let r = 0; r < e.length; r++)
      i.push(Ue(e[r], t, n, s));
    return i;
  }
}
function Kn(e, t, n, s = !0, i = !1) {
  const r = t ? t.vnode : null, { errorHandler: o, throwUnhandledErrorInProduction: l } = t && t.appContext.config || pe;
  if (t) {
    let c = t.parent;
    const h = t.proxy, d = `https://vuejs.org/error-reference/#runtime-${n}`;
    for (; c; ) {
      const g = c.ec;
      if (g && !c.isUnmounted && // Async failures may outlive stopped scopes whose unmount effects
      // are deferred or discarded by Suspense.
      (!i || c.scope.active)) {
        for (let w = 0; w < g.length; w++)
          if (g[w](e, h, d) === !1)
            return;
      }
      c = c.parent;
    }
    if (o) {
      st(), un(o, null, 10, [
        e,
        h,
        d
      ]), it();
      return;
    }
  }
  Io(e, n, r, s, l);
}
function Io(e, t, n, s = !0, i = !1) {
  if (i)
    throw e;
  console.error(e);
}
const Ae = [];
let Be = -1;
const Xe = [];
let mt = null, Pt = 0;
const tr = /* @__PURE__ */ Promise.resolve();
let $n = null;
function Ps(e) {
  const t = $n || tr;
  return e ? t.then(this ? e.bind(this) : e) : t;
}
function Ro(e) {
  let t = Be + 1, n = Ae.length;
  for (; t < n; ) {
    const s = t + n >>> 1, i = Ae[s], r = tn(i);
    r < e || r === e && i.flags & 2 ? t = s + 1 : n = s;
  }
  return t;
}
function Ls(e) {
  if (!(e.flags & 1)) {
    const t = tn(e), n = Ae[Ae.length - 1];
    !n || // fast path when the job id is larger than the tail
    !(e.flags & 2) && t >= tn(n) ? Ae.push(e) : Ae.splice(Ro(t), 0, e), e.flags |= 1, nr();
  }
}
function nr() {
  $n || ($n = tr.then(rr));
}
function jo(e) {
  if (!q(e))
    mt && e.id === -1 ? mt.splice(Pt + 1, 0, e) : e.flags & 1 || (Xe.push(e), e.flags |= 1);
  else
    for (let t = 0; t < e.length; t++)
      Xe.push(e[t]);
  nr();
}
function sr(e, t, n, s = Be + 1) {
  for (; s < Ae.length; s++) {
    const i = Ae[s];
    if (i && i.flags & 2) {
      if (e && i.id !== e.uid || t !== void 0 && !(i.id >= t))
        continue;
      Ae.splice(s, 1), s = e ? s - 1 : Be, i.flags & 4 && (i.flags &= -2), i(), i.flags & 4 || (i.flags &= -2);
    }
  }
}
function ir(e, t, n = 0) {
  if (Xe.length) {
    let s = Xe, i = 0;
    if (t) {
      s = [];
      for (let o = 0; o < Xe.length; o++) {
        const l = Xe[o];
        (l.i !== void 0 ? !l.i || l.i.uid < n : t.has(l)) ? Xe[i++] = l : s.push(l);
      }
    }
    const r = [...new Set(s)].sort((o, l) => tn(o) - tn(l));
    if (Xe.length = i, mt) {
      for (let o = 0; o < r.length; o++)
        mt.push(r[o]);
      return;
    }
    for (mt = r, Pt = 0; Pt < mt.length; Pt++) {
      const o = mt[Pt];
      o.flags & 4 && (o.flags &= -2), o.flags & 8 || o(), o.flags &= -2;
    }
    mt = null, Pt = 0;
  }
}
let es = !1;
function Do(e, t) {
  if (es) {
    e();
    return;
  }
  const n = t === void 0 ? void 0 : new Set(Xe);
  e(), es = !0;
  try {
    sr(void 0, t), ir(void 0, n, t);
  } finally {
    es = !1;
  }
}
const tn = (e) => e.id == null ? e.flags & 2 ? -1 : 1 / 0 : e.id;
function rr(e) {
  try {
    for (Be = 0; Be < Ae.length; Be++) {
      const t = Ae[Be];
      t && !(t.flags & 8) && (t.flags & 4 && (t.flags &= -2), un(
        t,
        t.i,
        t.i ? 15 : 14
      ), t.flags & 4 || (t.flags &= -2));
    }
  } finally {
    for (; Be < Ae.length; Be++) {
      const t = Ae[Be];
      t && (t.flags &= -2);
    }
    Be = -1, Ae.length = 0, ir(), $n = null, (Ae.length || Xe.length) && rr();
  }
}
let Ie = null, or = null;
function En(e) {
  const t = Ie;
  return Ie = e, or = e && e.type.__scopeId || null, t;
}
function Fo(e, t = Ie, n) {
  if (!t || e._n)
    return e;
  const s = (...i) => {
    s._d && On(-1);
    const r = En(t), o = Tt.length;
    let l;
    try {
      l = e(...i);
    } finally {
      for (let c = Tt.length; c > o; c--) Or();
      En(r), s._d && On(1);
    }
    return l;
  };
  return s._n = !0, s._c = !0, s._d = !0, s;
}
function Ho(e, t) {
  if (Ie === null)
    return e;
  const n = zn(Ie), s = e.dirs || (e.dirs = []);
  for (let i = 0; i < t.length; i++) {
    const r = t[i];
    let o = r[0];
    const l = r[1], c = r[2], h = r[3] === void 0 ? pe : r[3];
    o && (J(o) && (o = {
      mounted: o,
      updated: o
    }), o.deep && Je(l), s.push({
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
function St(e, t, n, s) {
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
    o ? c.oldValue = o[l].value : s === "mounted" && c.oldValue !== void 0 && (c = we({}, c, { oldValue: void 0 }));
    let h = c.dir[s];
    h && (st(), Ue(h, n, 8, [
      e.el,
      c,
      i,
      t
    ]), it());
  }
}
function No(e, t) {
  if (Ce) {
    let n = Ce.provides;
    const s = Ce.parent && Ce.parent.provides;
    s === n && (n = Ce.provides = Object.create(s)), n[e] = t;
  }
}
function wn(e, t, n = !1) {
  const s = Nl();
  if (s || It) {
    let i = It ? It._context.provides : s ? s.parent == null || s.ce ? s.vnode.appContext && s.vnode.appContext.provides : s.parent.provides : void 0;
    if (i && e in i)
      return i[e];
    if (arguments.length > 1)
      return n && J(t) ? t.call(s && s.proxy) : t;
  }
}
const Bo = /* @__PURE__ */ Symbol.for("v-scx"), Ko = () => wn(Bo);
function xn(e, t, n) {
  return lr(e, t, n);
}
function lr(e, t, n = pe) {
  const { immediate: s, deep: i, flush: r, once: o } = n, l = we({}, n), c = t && s || !t && r !== "post";
  let h;
  if (ln) {
    if (r === "sync") {
      const S = Ko();
      h = S.__watcherHandles || (S.__watcherHandles = []);
    } else if (!c) {
      const S = () => {
      };
      return S.stop = tt, S.resume = tt, S.pause = tt, S;
    }
  }
  let d = Ce, g;
  if (d && Di() !== d.scope)
    if (d.scope.active) {
      const S = d.scope.run(() => new ji());
      S.run(
        () => lo(
          () => (
            // deferred: the watchers this unmount stops still report to the owner
            Promise.resolve().then(() => {
              d = null, g && (g.i = null);
            })
          )
        )
      ), l.onStop = () => S.stop();
    } else
      d = null;
  l.call = (S, C, A) => Ue(S, d, C, A);
  let w = !1;
  r === "post" ? l.scheduler = (S) => {
    S.i = d, Ee(S, d && d.suspense);
  } : r !== "sync" && (w = !0, l.scheduler = (S, C) => {
    C ? S() : Ls(S);
  }), l.augmentJob = (S) => {
    g = S, t && (S.flags |= 4), w && (S.flags |= 2, d && (S.id = d.uid, S.i = d));
  };
  const T = Lo(e, t, l);
  return ln && (h ? h.push(T) : c && T()), T;
}
function Wo(e, t, n) {
  const s = this.proxy, i = ye(e) ? e.includes(".") ? ar(s, e) : () => s[e] : e.bind(s, s);
  let r;
  J(t) ? r = t : (r = t.handler, n = t);
  const o = fn(this), l = lr(i, r.bind(s), n);
  return o(), l;
}
function ar(e, t) {
  const n = t.split(".");
  return () => {
    let s = e;
    for (let i = 0; i < n.length && s; i++)
      s = s[n[i]];
    return s;
  };
}
const Uo = /* @__PURE__ */ Symbol("_vte"), Wn = (e) => e.__isTeleport, ts = /* @__PURE__ */ Symbol("_leaveCb");
function Vo(e) {
  let t = e[0];
  if (e.length > 1) {
    for (const n of e)
      if (n.type !== Ve) {
        t = n;
        break;
      }
  }
  return t;
}
function cr(e) {
  if (!Is(e))
    return Wn(e.type) && e.children ? Vo(e.children) : e;
  if (e.component)
    return e.component.subTree;
  const { shapeFlag: t, children: n } = e;
  if (n) {
    if (t & 16)
      return n[0];
    if (t & 32 && J(n.default))
      return n.default();
  }
}
function Yt(e, t) {
  if (e.shapeFlag & 6 && e.component) {
    e.transition = t;
    const n = e.component.subTree;
    Yt(
      Wn(n.type) && cr(n) || n,
      t
    );
  } else if (e.shapeFlag & 128) {
    const n = e.suspense;
    if (n) {
      const s = n.isHydrating ? n.pendingBranch : n.activeBranch;
      s && Yt(s, t.clone(s));
    } else
      e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback);
  } else if (e.transition = t, e.type === me && q(e.children)) {
    const n = yr(e.children, !1);
    n && Yt(n, t);
  }
}
function ps(e) {
  if (e.component)
    return ps(e.component.subTree);
  if (e.type === me) {
    const t = q(e.children) && yr(e.children, !1);
    return t ? ps(t) : void 0;
  }
  if (e.type !== Ve)
    return e;
}
// @__NO_SIDE_EFFECTS__
function Un(e, t) {
  return J(e) ? (
    // #8236: extend call and options.name access are considered side-effects
    // by Rollup, so we have to wrap it in a pure-annotated IIFE.
    we({ name: e.name }, t, { setup: e })
  ) : e;
}
function ur(e) {
  e.ids = [e.ids[0] + e.ids[2]++ + "-", 0, 0];
}
function Gs(e, t) {
  let n;
  return !!((n = Object.getOwnPropertyDescriptor(e, t)) && !n.configurable);
}
const Tn = /* @__PURE__ */ new WeakMap();
function Jt(e, t, n, s, i = !1) {
  if (q(e)) {
    e.forEach(
      (C, A) => Jt(
        C,
        t && (q(t) ? t[A] : t),
        n,
        s,
        i
      )
    );
    return;
  }
  if (Xt(s) && !i) {
    s.shapeFlag & 512 && s.type.__asyncResolved && s.component.subTree.component && Jt(e, t, n, s.component.subTree);
    return;
  }
  const r = s.shapeFlag & 4 ? zn(s.component) : s.el, o = i ? null : r, { i: l, r: c } = e, h = t && t.r, d = l.refs === pe ? l.refs = {} : l.refs, g = l.setupState, w = /* @__PURE__ */ ie(g), T = g === pe ? Ei : (C) => Gs(d, C) ? !1 : ne(w, C), S = (C, A) => !(A && Gs(d, A));
  if (h != null && h !== c) {
    if (Ys(t), ye(h))
      d[h] = null, T(h) && (g[h] = null);
    else if (/* @__PURE__ */ Se(h)) {
      const C = t;
      S(h, C.k) && (h.value = null), C.k && (d[C.k] = null);
    }
  }
  if (J(c))
    un(c, l, 12, [o, d]);
  else {
    const C = ye(c), A = /* @__PURE__ */ Se(c);
    if (C || A) {
      const F = () => {
        if (e.f) {
          const O = C ? T(c) ? g[c] : d[c] : S() || !e.k ? c.value : d[e.k];
          if (i)
            q(O) && xs(O, r);
          else if (q(O))
            O.includes(r) || O.push(r);
          else if (C)
            d[c] = [r], T(c) && (g[c] = d[c]);
          else {
            const U = [r];
            S(c, e.k) && (c.value = U), e.k && (d[e.k] = U);
          }
        } else C ? (d[c] = o, T(c) && (g[c] = o)) : A && (S(c, e.k) && (c.value = o), e.k && (d[e.k] = o));
      };
      if (o) {
        const O = () => {
          F(), Tn.delete(e);
        };
        O.id = -1, Tn.set(e, O), Ee(O, n);
      } else
        Ys(e), F();
    }
  }
}
function Ys(e) {
  const t = Tn.get(e);
  t && (t.flags |= 8, Tn.delete(e));
}
Hn().requestIdleCallback;
Hn().cancelIdleCallback;
const Xt = (e) => !!e.type.__asyncLoader, Is = (e) => e.type.__isKeepAlive;
function qo(e, t) {
  fr(e, "a", t);
}
function zo(e, t) {
  fr(e, "da", t);
}
function fr(e, t, n = Ce) {
  const s = e.__wdc || (e.__wdc = () => {
    let i = n;
    for (; i; ) {
      if (i.isDeactivated)
        return;
      i = i.parent;
    }
    return e();
  });
  if (nn(t, s, n), n) {
    let i = n.parent;
    for (; i && i.parent; )
      Is(i.parent.vnode) && Go(s, t, n, i), i = i.parent;
  }
}
function Go(e, t, n, s) {
  const i = nn(
    t,
    e,
    s,
    !0
    /* prepend */
  ), r = nn(
    "um",
    () => xs(s[t], i),
    n
  );
  r.flags = 16;
}
function nn(e, t, n = Ce, s = !1) {
  if (n) {
    const i = n[e] || (n[e] = []), r = t.__weh || (t.__weh = (...o) => {
      st();
      const l = fn(n), c = Ue(t, n, e, o);
      return l(), it(), c;
    });
    return s ? i.unshift(r) : i.push(r), r;
  }
}
const ht = (e) => (t, n = Ce) => {
  (!ln || e === "sp") && nn(e, (...s) => t(...s), n);
}, Yo = ht("bm"), dr = ht("m"), Jo = ht(
  "bu"
), Xo = ht("u"), Zo = ht(
  "bum"
), Qo = ht("um"), el = ht(
  "sp"
), tl = ht("rtg"), nl = ht("rtc");
function sl(e, t = Ce) {
  nn("ec", e, t);
}
const il = "components", hr = /* @__PURE__ */ Symbol.for("v-ndc");
function rl(e) {
  return ye(e) ? ol(il, e, !1) || e : e || hr;
}
function ol(e, t, n = !0, s = !1) {
  const i = Ie || Ce;
  if (i) {
    const r = i.type;
    {
      const l = Vl(
        r,
        !1
      );
      if (l && (l === t || l === Oe(t) || l === Fn(Oe(t))))
        return r;
    }
    const o = (
      // local registration
      // check instance[type] first which is resolved for options API
      Js(i[e] || r[e], t) || // global registration
      Js(i.appContext[e], t)
    );
    return !o && s ? r : o;
  }
}
function Js(e, t) {
  return e && (e[t] || e[Oe(t)] || e[Fn(Oe(t))]);
}
function vt(e, t, n, s) {
  let i;
  const r = n, o = q(e);
  if (o || ye(e)) {
    const l = o && /* @__PURE__ */ dt(e);
    let c = !1, h = !1;
    l && (c = !/* @__PURE__ */ je(e), h = /* @__PURE__ */ We(e), e = Bn(e)), i = new Array(e.length);
    for (let d = 0, g = e.length; d < g; d++)
      i[d] = t(
        c ? h ? _t(De(e[d])) : De(e[d]) : e[d],
        d,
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
  else if (ae(e))
    if (e[Symbol.iterator])
      i = Array.from(
        e,
        (l, c) => t(l, c, void 0, r)
      );
    else {
      const l = Object.keys(e);
      i = new Array(l.length);
      for (let c = 0, h = l.length; c < h; c++) {
        const d = l[c];
        i[c] = t(e[d], d, c, r);
      }
    }
  else
    i = [];
  return i;
}
const gs = (e) => e ? Rr(e) ? zn(e) : gs(e.parent) : null, Zt = (
  // Move PURE marker to new line to workaround compiler discarding it
  // due to type annotation
  /* @__PURE__ */ we(/* @__PURE__ */ Object.create(null), {
    $: (e) => e,
    $el: (e) => e.vnode.el,
    $data: (e) => e.data,
    $props: (e) => e.props,
    $attrs: (e) => e.attrs,
    $slots: (e) => e.slots,
    $refs: (e) => e.refs,
    $parent: (e) => gs(e.parent),
    $root: (e) => gs(e.root),
    $host: (e) => e.ce,
    $emit: (e) => e.emit,
    $options: (e) => gr(e),
    $forceUpdate: (e) => e.f || (e.f = () => {
      Ls(e.update);
    }),
    $nextTick: (e) => e.n || (e.n = Ps.bind(e.proxy)),
    $watch: (e) => Wo.bind(e)
  })
), ns = (e, t) => e !== pe && !e.__isScriptSetup && ne(e, t), ll = {
  get({ _: e }, t) {
    if (t === "__v_skip")
      return !0;
    const { ctx: n, setupState: s, data: i, props: r, accessCache: o, type: l, appContext: c } = e;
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
            return r[t];
        }
      else {
        if (ns(s, t))
          return o[t] = 1, s[t];
        if (i !== pe && ne(i, t))
          return o[t] = 2, i[t];
        if (ne(r, t))
          return o[t] = 3, r[t];
        if (n !== pe && ne(n, t))
          return o[t] = 4, n[t];
        ms && (o[t] = 0);
      }
    }
    const h = Zt[t];
    let d, g;
    if (h)
      return t === "$attrs" && ke(e.attrs, "get", ""), h(e);
    if (
      // css module (injected by vue-loader)
      (d = l.__cssModules) && (d = d[t])
    )
      return d;
    if (n !== pe && ne(n, t))
      return o[t] = 4, n[t];
    if (
      // global properties
      g = c.config.globalProperties, ne(g, t)
    )
      return g[t];
  },
  set({ _: e }, t, n) {
    const { data: s, setupState: i, ctx: r } = e;
    return ns(i, t) ? (i[t] = n, !0) : s !== pe && ne(s, t) ? (s[t] = n, !0) : ne(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (r[t] = n, !0);
  },
  has({
    _: { data: e, setupState: t, accessCache: n, ctx: s, appContext: i, props: r, type: o }
  }, l) {
    let c;
    return !!(n[l] || e !== pe && l[0] !== "$" && ne(e, l) || ns(t, l) || ne(r, l) || ne(s, l) || ne(Zt, l) || ne(i.config.globalProperties, l) || (c = o.__cssModules) && c[l]);
  },
  defineProperty(e, t, n) {
    return n.get != null ? e._.accessCache[t] = 0 : ne(n, "value") && this.set(e, t, n.value, null), Reflect.defineProperty(e, t, n);
  }
};
function Xs(e) {
  return q(e) ? e.reduce(
    (t, n) => (t[n] = null, t),
    {}
  ) : e;
}
let ms = !0;
function al(e) {
  const t = gr(e), n = e.proxy, s = e.ctx;
  ms = !1, t.beforeCreate && Zs(t.beforeCreate, e, "bc");
  const {
    // state
    data: i,
    computed: r,
    methods: o,
    watch: l,
    provide: c,
    inject: h,
    // lifecycle
    created: d,
    beforeMount: g,
    mounted: w,
    beforeUpdate: T,
    updated: S,
    activated: C,
    deactivated: A,
    beforeDestroy: F,
    beforeUnmount: O,
    destroyed: U,
    unmounted: $,
    render: W,
    renderTracked: I,
    renderTriggered: K,
    errorCaptured: ee,
    serverPrefetch: R,
    // public API
    expose: G,
    inheritAttrs: V,
    // assets
    components: se,
    directives: oe,
    filters: X
  } = t;
  if (h && cl(h, s, null), o)
    for (const Z in o) {
      const H = o[Z];
      J(H) && (s[Z] = H.bind(n));
    }
  if (i) {
    const Z = i.call(n, n);
    ae(Z) && (e.data = /* @__PURE__ */ Ts(Z));
  }
  if (ms = !0, r)
    for (const Z in r) {
      const H = r[Z], Me = J(H) ? H.bind(n, n) : J(H.get) ? H.get.bind(n, n) : tt, pt = !J(H) && J(H.set) ? H.set.bind(n) : tt, qe = ft({
        get: Me,
        set: pt
      });
      Object.defineProperty(s, Z, {
        enumerable: !0,
        configurable: !0,
        get: () => qe.value,
        set: (Pe) => qe.value = Pe
      });
    }
  if (l)
    for (const Z in l)
      pr(l[Z], s, n, Z);
  if (c) {
    const Z = J(c) ? c.call(n) : c;
    Reflect.ownKeys(Z).forEach((H) => {
      No(H, Z[H]);
    });
  }
  d && Zs(d, e, "c");
  function L(Z, H) {
    q(H) ? H.forEach((Me) => Z(Me.bind(n))) : H && Z(H.bind(n));
  }
  if (L(Yo, g), L(dr, w), L(Jo, T), L(Xo, S), L(qo, C), L(zo, A), L(sl, ee), L(nl, I), L(tl, K), L(Zo, O), L(Qo, $), L(el, R), q(G))
    if (G.length) {
      const Z = e.exposed || (e.exposed = {});
      G.forEach((H) => {
        Object.defineProperty(Z, H, {
          get: () => n[H],
          set: (Me) => n[H] = Me,
          enumerable: !0
        });
      });
    } else e.exposed || (e.exposed = {});
  W && e.render === tt && (e.render = W), V != null && (e.inheritAttrs = V), se && (e.components = se), oe && (e.directives = oe), R && ur(e);
}
function cl(e, t, n = tt) {
  q(e) && (e = vs(e));
  for (const s in e) {
    const i = e[s];
    let r;
    ae(i) ? "default" in i ? r = wn(
      i.from || s,
      i.default,
      !0
    ) : r = wn(i.from || s) : r = wn(i), /* @__PURE__ */ Se(r) ? Object.defineProperty(t, s, {
      enumerable: !0,
      configurable: !0,
      get: () => r.value,
      set: (o) => r.value = o
    }) : t[s] = r;
  }
}
function Zs(e, t, n) {
  Ue(
    q(e) ? e.map((s) => s.bind(t.proxy)) : e.bind(t.proxy),
    t,
    n
  );
}
function pr(e, t, n, s) {
  let i = s.includes(".") ? ar(n, s) : () => n[s];
  if (ye(e)) {
    const r = t[e];
    J(r) && xn(i, r);
  } else if (J(e))
    xn(i, e.bind(n));
  else if (ae(e))
    if (q(e))
      e.forEach((r) => pr(r, t, n, s));
    else {
      const r = J(e.handler) ? e.handler.bind(n) : t[e.handler];
      J(r) && xn(i, r, e);
    }
}
function gr(e) {
  const t = e.type, { mixins: n, extends: s } = t, {
    mixins: i,
    optionsCache: r,
    config: { optionMergeStrategies: o }
  } = e.appContext, l = r.get(t);
  let c;
  return l ? c = l : !i.length && !n && !s ? c = t : (c = {}, i.length && i.forEach(
    (h) => An(c, h, o, !0)
  ), An(c, t, o)), ae(t) && r.set(t, c), c;
}
function An(e, t, n, s = !1) {
  const { mixins: i, extends: r } = t;
  r && An(e, r, n, !0), i && i.forEach(
    (o) => An(e, o, n, !0)
  );
  for (const o in t)
    if (!(s && o === "expose")) {
      const l = ul[o] || n && n[o];
      e[o] = l ? l(e[o], t[o]) : t[o];
    }
  return e;
}
const ul = {
  data: Qs,
  props: ei,
  emits: ei,
  // objects
  methods: Ut,
  computed: Ut,
  // lifecycle
  beforeCreate: $e,
  created: $e,
  beforeMount: $e,
  mounted: $e,
  beforeUpdate: $e,
  updated: $e,
  beforeDestroy: $e,
  beforeUnmount: $e,
  destroyed: $e,
  unmounted: $e,
  activated: $e,
  deactivated: $e,
  errorCaptured: $e,
  serverPrefetch: $e,
  // assets
  components: Ut,
  directives: Ut,
  // watch
  watch: dl,
  // provide / inject
  provide: Qs,
  inject: fl
};
function Qs(e, t) {
  return t ? e ? function() {
    return we(
      J(e) ? e.call(this, this) : e,
      J(t) ? t.call(this, this) : t
    );
  } : t : e;
}
function fl(e, t) {
  return Ut(vs(e), vs(t));
}
function vs(e) {
  if (q(e)) {
    const t = {};
    for (let n = 0; n < e.length; n++)
      t[e[n]] = e[n];
    return t;
  }
  return e;
}
function $e(e, t) {
  return e ? [...new Set([].concat(e, t))] : t;
}
function Ut(e, t) {
  return e ? we(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function ei(e, t) {
  return e ? q(e) && q(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : we(
    /* @__PURE__ */ Object.create(null),
    Xs(e),
    Xs(t ?? {})
  ) : t;
}
function dl(e, t) {
  if (!e) return t;
  if (!t) return e;
  const n = we(/* @__PURE__ */ Object.create(null), e);
  for (const s in t)
    n[s] = $e(e[s], t[s]);
  return n;
}
function mr() {
  return {
    app: null,
    config: {
      isNativeTag: Ei,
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
let hl = 0;
function pl(e, t) {
  return function(s, i = null) {
    J(s) || (s = we({}, s)), i != null && !ae(i) && (i = null);
    const r = mr(), o = /* @__PURE__ */ new WeakSet(), l = [];
    let c = !1;
    const h = r.app = {
      _uid: hl++,
      _component: s,
      _props: i,
      _container: null,
      _context: r,
      _instance: null,
      version: zl,
      get config() {
        return r.config;
      },
      set config(d) {
      },
      use(d, ...g) {
        return o.has(d) || (d && J(d.install) ? (o.add(d), d.install(h, ...g)) : J(d) && (o.add(d), d(h, ...g))), h;
      },
      mixin(d) {
        return r.mixins.includes(d) || r.mixins.push(d), h;
      },
      component(d, g) {
        return g ? (r.components[d] = g, h) : r.components[d];
      },
      directive(d, g) {
        return g ? (r.directives[d] = g, h) : r.directives[d];
      },
      mount(d, g, w) {
        if (!c) {
          const T = h._ceVNode || Y(s, i);
          return T.appContext = r, w === !0 ? w = "svg" : w === !1 && (w = void 0), e(T, d, w), c = !0, h._container = d, d.__vue_app__ = h, zn(T.component);
        }
      },
      onUnmount(d) {
        l.push(d);
      },
      unmount() {
        c && (Ue(
          l,
          h._instance,
          16
        ), e(null, h._container), delete h._container.__vue_app__);
      },
      provide(d, g) {
        return r.provides[d] = g, h;
      },
      runWithContext(d) {
        const g = It;
        It = h;
        try {
          return d();
        } finally {
          It = g;
        }
      }
    };
    return h;
  };
}
let It = null;
const gl = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${Oe(t)}Modifiers`] || e[`${wt(t)}Modifiers`];
function ml(e, t, ...n) {
  if (e.isUnmounted) return;
  const s = e.vnode.props || pe;
  let i = n;
  const r = t.startsWith("update:"), o = r && gl(s, t.slice(7));
  o && (o.trim && (i = n.map((d) => ye(d) ? d.trim() : d)), o.number && (i = i.map(Zr)));
  let l, c = s[l = Gn(t)] || // also try camelCase event handler (#2249)
  s[l = Gn(Oe(t))];
  !c && r && (c = s[l = Gn(wt(t))]), c && Ue(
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
    e.emitted[l] = !0, Ue(
      h,
      e,
      6,
      i
    );
  }
}
const vl = /* @__PURE__ */ new WeakMap();
function vr(e, t, n = !1) {
  const s = n ? vl : t.emitsCache, i = s.get(e);
  if (i !== void 0)
    return i;
  const r = e.emits;
  let o = {}, l = !1;
  if (!J(e)) {
    const c = (h) => {
      const d = vr(h, t, !0);
      d && (l = !0, we(o, d));
    };
    !n && t.mixins.length && t.mixins.forEach(c), e.extends && c(e.extends), e.mixins && e.mixins.forEach(c);
  }
  return !r && !l ? (ae(e) && s.set(e, null), null) : (q(r) ? r.forEach((c) => o[c] = null) : we(o, r), ae(e) && s.set(e, o), o);
}
function Vn(e, t) {
  return !e || !Rn(t) ? !1 : (t = t.slice(2), t = t === "Once" ? t : t.replace(/Once$/, ""), ne(e, t[0].toLowerCase() + t.slice(1)) || ne(e, wt(t)) || ne(e, t));
}
function ti(e) {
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
    renderCache: d,
    props: g,
    data: w,
    setupState: T,
    ctx: S,
    inheritAttrs: C
  } = e, A = En(e);
  let F, O;
  try {
    if (n.shapeFlag & 4) {
      const $ = i || s, W = $;
      F = Ze(
        h.call(
          W,
          $,
          d,
          g,
          T,
          w,
          S
        )
      ), O = l;
    } else {
      const $ = t;
      F = Ze(
        $.length > 1 ? $(
          g,
          { attrs: l, slots: o, emit: c }
        ) : $(
          g,
          null
        )
      ), O = t.props ? l : yl(l);
    }
  } catch ($) {
    Tt.length = 0, Kn($, e, 1), F = Y(Ve);
  }
  let U = F;
  if (O && C !== !1) {
    const $ = Object.keys(O), { shapeFlag: W } = U;
    $.length && W & 7 && (r && $.some(jn) && (O = bl(
      O,
      r
    )), U = Dt(U, O, !1, !0));
  }
  if (n.dirs && (U = Dt(U, null, !1, !0), U.dirs = U.dirs ? U.dirs.concat(n.dirs) : n.dirs), n.transition) {
    const $ = Wn(U.type) && cr(U) || U;
    Yt($, n.transition);
  }
  return F = U, En(A), F;
}
function yr(e, t = !0) {
  let n;
  for (let s = 0; s < e.length; s++) {
    const i = e[s];
    if (rn(i)) {
      if (i.type !== Ve || i.children === "v-if") {
        if (n)
          return;
        n = i;
      }
    } else
      return;
  }
  return n;
}
const yl = (e) => {
  let t;
  for (const n in e)
    (n === "class" || n === "style" || Rn(n)) && ((t || (t = {}))[n] = e[n]);
  return t;
}, bl = (e, t) => {
  const n = {};
  for (const s in e)
    (!jn(s) || !(s.slice(9) in t)) && (n[s] = e[s]);
  return n;
};
function _l(e, t, n) {
  const { props: s, children: i, component: r } = e, { props: o, children: l, patchFlag: c } = t, h = r.emitsOptions;
  if (t.dirs || t.transition)
    return !0;
  if (n && c >= 0) {
    if (c & 1024)
      return !0;
    if (c & 16)
      return s ? ni(s, o, h) : !!o;
    if (c & 8) {
      const d = t.dynamicProps;
      for (let g = 0; g < d.length; g++) {
        const w = d[g];
        if (br(o, s, w) && !Vn(h, w))
          return !0;
      }
    }
  } else
    return (i || l) && (!l || !l.$stable) ? !0 : s === o ? !1 : s ? o ? ni(s, o, h) : !0 : !!o;
  return !1;
}
function ni(e, t, n) {
  const s = Object.keys(t);
  if (s.length !== Object.keys(e).length)
    return !0;
  for (let i = 0; i < s.length; i++) {
    const r = s[i];
    if (!ne(e, r) || br(t, e, r) && !Vn(n, r))
      return !0;
  }
  return !1;
}
function br(e, t, n) {
  const s = e[n], i = t[n];
  return n === "style" && ae(s) && ae(i) ? !Nn(s, i) : s !== i;
}
function wl({ vnode: e, parent: t, suspense: n }, s) {
  for (; t; ) {
    const i = t.subTree;
    if (i.suspense && i.suspense.activeBranch === e && (i.suspense.vnode.el = i.el = s, e = i), i === e)
      (e = t.vnode).el = s, t = t.parent;
    else
      break;
  }
  n && n.activeBranch === e && (n.vnode.el = s);
}
const _r = {}, wr = () => Object.create(_r), xr = (e) => Object.getPrototypeOf(e) === _r;
function xl(e, t, n, s = !1) {
  const i = {}, r = wr();
  e.propsDefaults = /* @__PURE__ */ Object.create(null), kr(e, t, i, r);
  for (const o in e.propsOptions[0])
    o in i || (i[o] = void 0);
  n ? e.props = s ? i : /* @__PURE__ */ Mo(i) : e.type.props ? e.props = i : e.props = r, e.attrs = r;
}
function kl(e, t, n, s) {
  const {
    props: i,
    attrs: r,
    vnode: { patchFlag: o }
  } = e, l = /* @__PURE__ */ ie(i), [c] = e.propsOptions;
  let h = !1;
  if (
    // always force full diff in dev
    // - #1942 if hmr is enabled with sfc component
    // - vite#872 non-sfc component used by sfc component
    (s || o > 0) && !(o & 16)
  ) {
    if (o & 8) {
      const d = e.vnode.dynamicProps;
      for (let g = 0; g < d.length; g++) {
        let w = d[g];
        if (Vn(e.emitsOptions, w))
          continue;
        const T = t[w];
        if (c)
          if (ne(r, w))
            T !== r[w] && (r[w] = T, h = !0);
          else {
            const S = Oe(w);
            i[S] = ys(
              c,
              l,
              S,
              T,
              e,
              !1
            );
          }
        else
          T !== r[w] && (r[w] = T, h = !0);
      }
    }
  } else {
    kr(e, t, i, r) && (h = !0);
    let d;
    for (const g in l)
      (!t || // for camelCase
      !ne(t, g) && // it's possible the original props was passed in as kebab-case
      // and converted to camelCase (#955)
      ((d = wt(g)) === g || !ne(t, d))) && (c ? n && // for camelCase
      (n[g] !== void 0 || // for kebab-case
      n[d] !== void 0) && (i[g] = ys(
        c,
        l,
        g,
        void 0,
        e,
        !0
      )) : delete i[g]);
    if (r !== l)
      for (const g in r)
        (!t || !ne(t, g)) && (delete r[g], h = !0);
  }
  h && ut(e.attrs, "set", "");
}
function kr(e, t, n, s) {
  const [i, r] = e.propsOptions;
  let o = !1, l;
  if (t)
    for (let c in t) {
      if (qt(c))
        continue;
      const h = t[c];
      let d;
      i && ne(i, d = Oe(c)) ? !r || !r.includes(d) ? n[d] = h : (l || (l = {}))[d] = h : Vn(e.emitsOptions, c) || (!(c in s) || h !== s[c]) && (s[c] = h, o = !0);
    }
  if (r) {
    const c = /* @__PURE__ */ ie(n), h = l || pe;
    for (let d = 0; d < r.length; d++) {
      const g = r[d];
      n[g] = ys(
        i,
        c,
        g,
        h[g],
        e,
        !ne(h, g)
      );
    }
  }
  return o;
}
function ys(e, t, n, s, i, r) {
  const o = e[n];
  if (o != null) {
    const l = ne(o, "default");
    if (l && s === void 0) {
      const c = o.default;
      if (o.type !== Function && !o.skipFactory && J(c)) {
        const { propsDefaults: h } = i;
        if (n in h)
          s = h[n];
        else {
          const d = fn(i);
          s = h[n] = c.call(
            null,
            t
          ), d();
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
    ] && (s === "" || s === wt(n)) && (s = !0));
  }
  return s;
}
const Sl = /* @__PURE__ */ new WeakMap();
function Sr(e, t, n = !1) {
  const s = n ? Sl : t.propsCache, i = s.get(e);
  if (i)
    return i;
  const r = e.props, o = {}, l = [];
  let c = !1;
  if (!J(e)) {
    const d = (g) => {
      c = !0;
      const [w, T] = Sr(g, t, !0);
      we(o, w), T && l.push(...T);
    };
    !n && t.mixins.length && t.mixins.forEach(d), e.extends && d(e.extends), e.mixins && e.mixins.forEach(d);
  }
  if (!r && !c)
    return ae(e) && s.set(e, $t), $t;
  if (q(r))
    for (let d = 0; d < r.length; d++) {
      const g = Oe(r[d]);
      si(g) && (o[g] = pe);
    }
  else if (r)
    for (const d in r) {
      const g = Oe(d);
      if (si(g)) {
        const w = r[d], T = o[g] = q(w) || J(w) ? { type: w } : we({}, w), S = T.type;
        let C = !1, A = !0;
        if (q(S))
          for (let F = 0; F < S.length; ++F) {
            const O = S[F], U = J(O) && O.name;
            if (U === "Boolean") {
              C = !0;
              break;
            } else U === "String" && (A = !1);
          }
        else
          C = J(S) && S.name === "Boolean";
        T[
          0
          /* shouldCast */
        ] = C, T[
          1
          /* shouldCastTrue */
        ] = A, (C || ne(T, "default")) && l.push(g);
      }
    }
  const h = [o, l];
  return ae(e) && s.set(e, h), h;
}
function si(e) {
  return e[0] !== "$" && !qt(e);
}
const Rs = (e) => e === "_" || e === "_ctx" || e === "$stable", js = (e) => q(e) ? e.map(Ze) : [Ze(e)], Cl = (e, t, n) => {
  if (t._n)
    return t;
  const s = Fo((...i) => js(t(...i)), n);
  return s._c = !1, s;
}, Cr = (e, t, n) => {
  const s = e._ctx;
  for (const i in e) {
    if (Rs(i)) continue;
    const r = e[i];
    if (J(r))
      t[i] = Cl(i, r, s);
    else if (r != null) {
      const o = js(r);
      t[i] = () => o;
    }
  }
}, Mr = (e, t) => {
  const n = js(t);
  e.slots.default = () => n;
}, $r = (e, t, n) => {
  for (const s in t)
    (n || !Rs(s)) && (e[s] = t[s]);
}, Ml = (e, t, n) => {
  const s = e.slots = wr();
  if (e.vnode.shapeFlag & 32) {
    const i = t._;
    i ? ($r(s, t, n), n && Pi(s, "_", i, !0)) : Cr(t, s);
  } else t && Mr(e, t);
}, $l = (e, t, n) => {
  const { vnode: s, slots: i } = e;
  let r = !0, o = pe;
  if (s.shapeFlag & 32) {
    const l = t._;
    l ? n && l === 1 ? r = !1 : $r(i, t, n) : (r = !t.$stable, Cr(t, i)), o = t;
  } else t && (Mr(e, t), o = { default: 1 });
  if (r)
    for (const l in i)
      !Rs(l) && o[l] == null && delete i[l];
}, Ee = Ll;
function El(e) {
  return Tl(e);
}
function Tl(e, t) {
  const n = Hn();
  n.__VUE__ = !0;
  const {
    insert: s,
    remove: i,
    patchProp: r,
    createElement: o,
    createText: l,
    createComment: c,
    setText: h,
    setElementText: d,
    parentNode: g,
    nextSibling: w,
    setScopeId: T = tt,
    insertStaticContent: S
  } = e, C = (a, u, p, y = null, b = null, f = null, m = void 0, k = null, E = !!u.dynamicChildren) => {
    if (a === u)
      return;
    a && !Nt(a, u) && (y = kt(a), Pe(a, b, f, !0), a = null), u.patchFlag === -2 && (E = !1, u.dynamicChildren = null), u.dynamicChildren && a && a.dynamicChildren && a.dynamicChildren.hasOnce && (u.dynamicChildren === $t && (u.dynamicChildren = []), u.dynamicChildren.hasOnce = !0);
    const { type: x, ref: D, shapeFlag: P } = u;
    switch (x) {
      case qn:
        A(a, u, p, y);
        break;
      case Ve:
        F(a, u, p, y);
        break;
      case kn:
        a == null && O(u, p, y, m);
        break;
      case me:
        se(
          a,
          u,
          p,
          y,
          b,
          f,
          m,
          k,
          E
        );
        break;
      default:
        P & 1 ? W(
          a,
          u,
          p,
          y,
          b,
          f,
          m,
          k,
          E
        ) : P & 6 ? oe(
          a,
          u,
          p,
          y,
          b,
          f,
          m,
          k,
          E
        ) : (P & 64 || P & 128) && x.process(
          a,
          u,
          p,
          y,
          b,
          f,
          m,
          k,
          E,
          Fe
        );
    }
    D != null && b ? Jt(D, a && a.ref, f, u || a, !u) : D == null && a && a.ref != null && Jt(a.ref, null, f, a, !0);
  }, A = (a, u, p, y) => {
    if (a == null)
      s(
        u.el = l(u.children),
        p,
        y
      );
    else {
      const b = u.el = a.el;
      u.children !== a.children && h(b, u.children);
    }
  }, F = (a, u, p, y) => {
    a == null ? s(
      u.el = c(u.children || ""),
      p,
      y
    ) : u.el = a.el;
  }, O = (a, u, p, y) => {
    [a.el, a.anchor] = S(
      a.children,
      u,
      p,
      y,
      a.el,
      a.anchor
    );
  }, U = ({ el: a, anchor: u }, p, y) => {
    let b;
    for (; a && a !== u; )
      b = w(a), s(a, p, y), a = b;
    s(u, p, y);
  }, $ = ({ el: a, anchor: u }) => {
    let p;
    for (; a && a !== u; )
      p = w(a), i(a), a = p;
    i(u);
  }, W = (a, u, p, y, b, f, m, k, E) => {
    if (u.type === "svg" ? m = "svg" : u.type === "math" && (m = "mathml"), a == null)
      I(
        u,
        p,
        y,
        b,
        f,
        m,
        k,
        E
      );
    else {
      const x = a.el && a.el._isVueCE ? a.el : null;
      try {
        x && x._beginPatch(), R(
          a,
          u,
          b,
          f,
          m,
          k,
          E
        );
      } finally {
        x && x._endPatch();
      }
    }
  }, I = (a, u, p, y, b, f, m, k) => {
    let E, x;
    const { props: D, shapeFlag: P, transition: B, dirs: z } = a;
    if (E = a.el = o(
      a.type,
      f,
      D && D.is,
      D
    ), P & 8 ? d(E, a.children) : P & 16 && ee(
      a.children,
      E,
      null,
      y,
      b,
      ss(a, f),
      m,
      k
    ), z && St(a, null, y, "created"), K(E, a, a.scopeId, m, y), D) {
      for (const de in D)
        de !== "value" && !qt(de) && r(E, de, null, D[de], f, y);
      "value" in D && r(E, "value", null, D.value, f), (x = D.onVnodeBeforeMount) && Ye(x, y, a);
    }
    z && St(a, null, y, "beforeMount");
    const te = Al(b, B);
    te ? B.beforeEnter(E) : B && !B.persisted && (E[Pl] = !0), s(E, u, p), ((x = D && D.onVnodeMounted) || te || z) && Ee(() => {
      x && Ye(x, y, a), te && B.enter(E), z && St(a, null, y, "mounted");
    }, b);
  }, K = (a, u, p, y, b) => {
    if (p && T(a, p), y)
      for (let f = 0; f < y.length; f++)
        T(a, y[f]);
    if (b) {
      let f = b.subTree;
      if (u === f || Ar(f.type) && (f.ssContent === u || f.ssFallback === u)) {
        const m = b.vnode;
        K(
          a,
          m,
          m.scopeId,
          m.slotScopeIds,
          b.parent
        );
      }
    }
  }, ee = (a, u, p, y, b, f, m, k, E = 0) => {
    for (let x = E; x < a.length; x++) {
      const D = a[x] = k ? Qe(a[x]) : Ze(a[x]);
      C(
        null,
        D,
        u,
        p,
        y,
        b,
        f,
        m,
        k
      );
    }
  }, R = (a, u, p, y, b, f, m) => {
    const k = u.el = a.el;
    let { patchFlag: E, dynamicChildren: x, dirs: D } = u;
    E |= a.patchFlag & 16;
    const P = a.props || pe, B = u.props || pe;
    let z;
    if (p && Ct(p, !1), (z = B.onVnodeBeforeUpdate) && Ye(z, p, u, a), D && St(u, a, p, "beforeUpdate"), p && Ct(p, !0), // #6385 the old vnode may be a user-wrapped non-isomorphic block
    // Force full diff when block metadata is unstable.
    x && (!a.dynamicChildren || a.dynamicChildren.length !== x.length) && (E = 0, m = !1, x = null), (P.innerHTML && B.innerHTML == null || P.textContent && B.textContent == null) && d(k, ""), x ? G(
      a.dynamicChildren,
      x,
      k,
      p,
      y,
      ss(u, b),
      f
    ) : m || H(
      a,
      u,
      k,
      null,
      p,
      y,
      ss(u, b),
      f,
      !1
    ), E > 0) {
      if (E & 16)
        V(k, P, B, p, b);
      else if (E & 2 && P.class !== B.class && r(k, "class", null, B.class, b), E & 4 && r(k, "style", P.style, B.style, b), E & 8) {
        const te = u.dynamicProps;
        for (let de = 0; de < te.length; de++) {
          const ce = te[de], be = P[ce], xe = B[ce];
          (xe !== be || ce === "value") && r(k, ce, be, xe, b, p);
        }
      }
      E & 1 && a.children !== u.children && d(k, u.children);
    } else !m && x == null && V(k, P, B, p, b);
    ((z = B.onVnodeUpdated) || D) && Ee(() => {
      z && Ye(z, p, u, a), D && St(u, a, p, "updated");
    }, y);
  }, G = (a, u, p, y, b, f, m) => {
    for (let k = 0; k < u.length; k++) {
      const E = a[k], x = u[k], D = E.el || Qt(E), P = (
        // oldVNode may be an errored async setup() component inside Suspense
        // which will not have a mounted element
        D && // - In the case of a Fragment, we need to provide the actual parent
        // of the Fragment itself so it can move its children.
        (E.type === me || // - In the case of different nodes, there is going to be a replacement
        // which also requires the correct parent container
        !Nt(E, x) || // - In the case of a component, it could contain anything.
        E.shapeFlag & 198) ? g(D) : (
          // In other cases, the parent container is not actually used so we
          // just pass the block element here to avoid a DOM parentNode call.
          p
        )
      );
      C(
        E,
        x,
        P,
        null,
        y,
        b,
        f,
        m,
        !0
      );
    }
  }, V = (a, u, p, y, b) => {
    if (u !== p) {
      if (u !== pe)
        for (const f in u)
          !qt(f) && !(f in p) && r(
            a,
            f,
            u[f],
            null,
            b,
            y
          );
      for (const f in p) {
        if (qt(f)) continue;
        const m = p[f], k = u[f];
        m !== k && f !== "value" && r(a, f, k, m, b, y);
      }
      "value" in p && r(a, "value", u.value, p.value, b);
    }
  }, se = (a, u, p, y, b, f, m, k, E) => {
    const x = u.el = a ? a.el : l(""), D = u.anchor = a ? a.anchor : l("");
    let { patchFlag: P, dynamicChildren: B, slotScopeIds: z } = u;
    z && (k = k ? k.concat(z) : z), a == null ? (s(x, p, y), s(D, p, y), ee(
      // #10007
      // such fragment like `<></>` will be compiled into
      // a fragment which doesn't have a children.
      // In this case fallback to an empty array
      u.children || [],
      p,
      D,
      b,
      f,
      m,
      k,
      E
    )) : P > 0 && P & 64 && B && // #2715 the previous fragment could've been a BAILed one as a result
    // of renderSlot() with no valid children
    a.dynamicChildren && a.dynamicChildren.length === B.length ? (G(
      a.dynamicChildren,
      B,
      p,
      b,
      f,
      m,
      k
    ), // #2080 if the stable fragment has a key, it's a <template v-for> that may
    //  get moved around. Make sure all root level vnodes inherit el.
    // #2134 or if it's a component root, it may also get moved around
    // as the component is being moved.
    (u.key != null || b && u === b.subTree) && Er(
      a,
      u,
      !0
      /* shallow */
    )) : H(
      a,
      u,
      p,
      D,
      b,
      f,
      m,
      k,
      E
    );
  }, oe = (a, u, p, y, b, f, m, k, E) => {
    u.slotScopeIds = k, a == null ? u.shapeFlag & 512 ? b.ctx.activate(
      u,
      p,
      y,
      m,
      E
    ) : X(
      u,
      p,
      y,
      b,
      f,
      m,
      E
    ) : M(a, u, E);
  }, X = (a, u, p, y, b, f, m) => {
    const k = a.component = Hl(
      a,
      y,
      b
    );
    if (Is(a) && (k.ctx.renderer = Fe), Bl(k, !1, m), k.asyncDep) {
      if (b && b.registerDep(
        k,
        L,
        m,
        f
      ), !a.el) {
        const E = k.subTree = Y(Ve);
        F(null, E, u, p), a.placeholder = E.el;
      }
    } else
      L(
        k,
        a,
        u,
        p,
        b,
        f,
        m
      );
  }, M = (a, u, p) => {
    const y = u.component = a.component;
    if (_l(a, u, p))
      if (y.asyncDep && !y.asyncResolved) {
        u.el = a.el, u.placeholder = a.placeholder, Z(y, u, p);
        return;
      } else
        y.next = u, y.update();
    else
      u.el = a.el, u.placeholder = a.placeholder, y.vnode = u;
  }, L = (a, u, p, y, b, f, m) => {
    const k = () => {
      if (a.isMounted) {
        let { next: P, bu: B, u: z, parent: te, vnode: de } = a;
        {
          const ze = Tr(a);
          if (ze) {
            P && (P.el = de.el, Z(a, P, m)), ze.asyncDep.then(() => {
              const ot = () => {
                a.job.flags & 8 || (b && b.pendingBranch ? Ee(ot, b) : x());
              };
              ot.flags = 48, Ee(ot, b);
            });
            return;
          }
        }
        let ce = P, be;
        Ct(a, !1), P ? (P.el = de.el, Z(a, P, m)) : P = de, B && Yn(B), (be = P.props && P.props.onVnodeBeforeUpdate) && Ye(be, te, P, de), Ct(a, !0);
        const xe = ti(a), He = a.subTree;
        a.subTree = xe, C(
          He,
          xe,
          // parent may have changed if it's in a teleport. a root that is a
          // pending async component only has its placeholder comment
          g(
            He.el || Qt(He)
          ),
          // anchor may have changed if it's in a fragment
          kt(He),
          a,
          b,
          f
        ), P.el = xe.el, ce === null && wl(a, xe.el), z && Ee(z, b), (be = P.props && P.props.onVnodeUpdated) && Ee(
          () => Ye(be, te, P, de),
          b
        );
      } else {
        let P;
        const { el: B, props: z } = u, { bm: te, m: de, parent: ce, root: be, type: xe } = a, He = Xt(u);
        Ct(a, !1), te && Yn(te), !He && (P = z && z.onVnodeBeforeMount) && Ye(P, ce, u), Ct(a, !0);
        {
          be.ce && be.ce._hasShadowRoot() && be.ce._injectChildStyle(
            xe,
            a.parent ? a.parent.type : void 0
          );
          const ze = a.subTree = ti(a);
          C(
            null,
            ze,
            p,
            y,
            a,
            b,
            f
          ), u.el = ze.el;
        }
        if (de && Ee(de, b), !He && (P = z && z.onVnodeMounted)) {
          const ze = u;
          Ee(
            () => Ye(P, ce, ze),
            b
          );
        }
        (u.shapeFlag & 256 || ce && Xt(ce.vnode) && ce.vnode.shapeFlag & 256) && a.a && Ee(a.a, b), a.isMounted = !0, u = p = y = null;
      }
    };
    a.scope.on();
    const E = a.effect = new Fi(k);
    a.scope.off();
    const x = a.update = E.run.bind(E), D = a.job = E.runIfDirty.bind(E);
    D.i = a, D.id = a.uid, E.scheduler = () => Ls(D), Ct(a, !0), x();
  }, Z = (a, u, p) => {
    u.component = a;
    const y = a.vnode.props;
    a.vnode = u, a.next = null, kl(a, u.props, y, p), $l(a, u.children, p), st(), sr(a), it();
  }, H = (a, u, p, y, b, f, m, k, E = !1) => {
    const x = a && a.children, D = a ? a.shapeFlag : 0, P = u.children, { patchFlag: B, shapeFlag: z } = u;
    if (B > 0) {
      if (B & 128) {
        pt(
          x,
          P,
          p,
          y,
          b,
          f,
          m,
          k,
          E
        );
        return;
      } else if (B & 256) {
        Me(
          x,
          P,
          p,
          y,
          b,
          f,
          m,
          k,
          E
        );
        return;
      }
    }
    z & 8 ? (D & 16 && xt(x, b, f), P !== x && d(p, P)) : D & 16 ? z & 16 ? pt(
      x,
      P,
      p,
      y,
      b,
      f,
      m,
      k,
      E
    ) : xt(x, b, f, !0) : (D & 8 && d(p, ""), z & 16 && ee(
      P,
      p,
      y,
      b,
      f,
      m,
      k,
      E
    ));
  }, Me = (a, u, p, y, b, f, m, k, E) => {
    a = a || $t, u = u || $t;
    const x = a.length, D = u.length, P = Math.min(x, D);
    let B;
    for (B = 0; B < P; B++) {
      const z = u[B] = E ? Qe(u[B]) : Ze(u[B]);
      C(
        a[B],
        z,
        p,
        null,
        b,
        f,
        m,
        k,
        E
      );
    }
    x > D ? xt(
      a,
      b,
      f,
      !0,
      !1,
      P
    ) : ee(
      u,
      p,
      y,
      b,
      f,
      m,
      k,
      E,
      P
    );
  }, pt = (a, u, p, y, b, f, m, k, E) => {
    let x = 0;
    const D = u.length;
    let P = a.length - 1, B = D - 1;
    for (; x <= P && x <= B; ) {
      const z = a[x], te = u[x] = E ? Qe(u[x]) : Ze(u[x]);
      if (Nt(z, te))
        C(
          z,
          te,
          p,
          null,
          b,
          f,
          m,
          k,
          E
        );
      else
        break;
      x++;
    }
    for (; x <= P && x <= B; ) {
      const z = a[P], te = u[B] = E ? Qe(u[B]) : Ze(u[B]);
      if (Nt(z, te))
        C(
          z,
          te,
          p,
          null,
          b,
          f,
          m,
          k,
          E
        );
      else
        break;
      P--, B--;
    }
    if (x > P) {
      if (x <= B) {
        const z = B + 1, te = z < D ? u[z].el : y;
        for (; x <= B; )
          C(
            null,
            u[x] = E ? Qe(u[x]) : Ze(u[x]),
            p,
            te,
            b,
            f,
            m,
            k,
            E
          ), x++;
      }
    } else if (x > B)
      for (; x <= P; )
        Pe(a[x], b, f, !0), x++;
    else {
      const z = x, te = x, de = /* @__PURE__ */ new Map();
      for (x = te; x <= B; x++) {
        const Le = u[x] = E ? Qe(u[x]) : Ze(u[x]);
        Le.key != null && de.set(Le.key, x);
      }
      let ce, be = 0;
      const xe = B - te + 1;
      let He = !1, ze = 0;
      const ot = new Array(xe);
      for (x = 0; x < xe; x++) ot[x] = 0;
      for (x = z; x <= P; x++) {
        const Le = a[x];
        if (be >= xe) {
          Pe(Le, b, f, !0);
          continue;
        }
        let Ge;
        if (Le.key != null)
          Ge = de.get(Le.key);
        else
          for (ce = te; ce <= B; ce++)
            if (ot[ce - te] === 0 && Nt(Le, u[ce])) {
              Ge = ce;
              break;
            }
        Ge === void 0 ? Pe(Le, b, f, !0) : (ot[Ge - te] = x + 1, Ge >= ze ? ze = Ge : He = !0, C(
          Le,
          u[Ge],
          p,
          null,
          b,
          f,
          m,
          k,
          E
        ), be++);
      }
      const Ds = He ? Ol(ot) : $t;
      for (ce = Ds.length - 1, x = xe - 1; x >= 0; x--) {
        const Le = te + x, Ge = u[Le], Fs = u[Le + 1], Hs = Le + 1 < D ? (
          // #13559, #14173 fallback to el placeholder for unresolved async component
          Fs.el || Qt(Fs)
        ) : y;
        ot[x] === 0 ? C(
          null,
          Ge,
          p,
          Hs,
          b,
          f,
          m,
          k,
          E
        ) : He && (ce < 0 || x !== Ds[ce] ? qe(Ge, p, Hs, 2) : ce--);
      }
    }
  }, qe = (a, u, p, y, b = null) => {
    const { el: f, type: m, transition: k, children: E, shapeFlag: x } = a;
    if (x & 6) {
      qe(a.component.subTree, u, p, y);
      return;
    }
    if (x & 128) {
      a.suspense.move(u, p, y);
      return;
    }
    if (x & 64) {
      m.move(a, u, p, Fe);
      return;
    }
    if (m === me) {
      s(f, u, p);
      for (let P = 0; P < E.length; P++)
        qe(E[P], u, p, y);
      s(a.anchor, u, p);
      return;
    }
    if (m === kn) {
      U(a, u, p);
      return;
    }
    if (y !== 2 && x & 1 && k)
      if (y === 0)
        k.persisted && !f[ts] ? s(f, u, p) : (k.beforeEnter(f), s(f, u, p), Ee(() => k.enter(f), b));
      else {
        const { leave: P, delayLeave: B, afterLeave: z } = k, te = () => {
          a.ctx.isUnmounted ? i(f) : s(f, u, p);
        }, de = () => {
          const ce = f._isLeaving || !!f[ts];
          f._isLeaving && f[ts](
            !0
            /* cancelled */
          ), k.persisted && !ce ? te() : P(f, () => {
            te(), z && z();
          });
        };
        B ? B(f, te, de) : de();
      }
    else
      s(f, u, p);
  }, Pe = (a, u, p, y = !1, b = !1) => {
    const {
      type: f,
      props: m,
      ref: k,
      children: E,
      dynamicChildren: x,
      shapeFlag: D,
      patchFlag: P,
      dirs: B,
      cacheIndex: z,
      memo: te
    } = a;
    if ((P === -2 || x && x.hasOnce) && (b = !1), k != null && (st(), Jt(k, null, p, a, !0), it()), z != null && (!a.ctx || a.ctx === u) && (u.renderCache[z] = void 0), D & 256 && u.ctx.deactivate(a))
      return;
    const de = D & 1 && B, ce = !Xt(a);
    let be;
    if (ce && (be = m && m.onVnodeBeforeUnmount) && Ye(be, u, a), D & 6)
      rt(a.component, p, y);
    else {
      if (D & 128) {
        a.suspense.unmount(p, y);
        return;
      }
      de && St(a, null, u, "beforeUnmount"), D & 64 ? a.type.remove(
        a,
        u,
        p,
        Fe,
        y
      ) : x && // #5154
      // when v-once is used inside a block, setBlockTracking(-1) marks the
      // parent block with hasOnce: true
      // so that it doesn't take the fast path during unmount - otherwise
      // components nested in v-once are never unmounted.
      !x.hasOnce && // #1153: fast path should not be taken for non-stable (v-for) fragments
      (f !== me || P > 0 && P & 64) ? xt(
        x,
        u,
        p,
        !1,
        !0
      ) : (f === me && P & 384 || !b && D & 16) && xt(E, u, p), y && dn(a);
    }
    const xe = te != null && z == null;
    (ce && (be = m && m.onVnodeUnmounted) || de || xe) && Ee(() => {
      be && Ye(be, u, a), de && St(a, null, u, "unmounted"), xe && (a.el = null);
    }, p);
  }, dn = (a) => {
    const { type: u, el: p, anchor: y, transition: b } = a, f = u === me;
    if (f && !b) {
      hn(p, y);
      return;
    }
    if (u === kn) {
      $(a), b && !b.persisted && b.afterLeave && b.afterLeave();
      return;
    }
    const m = f ? ps(a) : a, k = () => {
      f ? g(p) && hn(p, y) : i(p), b && !b.persisted && b.afterLeave && b.afterLeave();
    };
    if (m && m.shapeFlag & 1 && b && !b.persisted) {
      const { leave: E, delayLeave: x } = b, D = m.el, P = () => E(D, k);
      x ? x(D, k, P) : P();
    } else
      k();
  }, hn = (a, u) => {
    let p;
    for (; a !== u; )
      p = w(a), i(a), a = p;
    i(u);
  }, rt = (a, u, p) => {
    const { bum: y, scope: b, job: f, subTree: m, um: k, m: E, a: x } = a;
    ii(E), ii(x), y && Yn(y), b.stop(), f ? (f.flags |= 8, Pe(m, a, u, p)) : m && (m.transition = a.vnode.transition, Pe(m, a, u, p)), k && Ee(k, u);
    const D = () => {
      a.isUnmounted = !0;
    };
    D.flags = 16, Ee(D, u);
  }, xt = (a, u, p, y = !1, b = !1, f = 0) => {
    for (let m = f; m < a.length; m++)
      Pe(a[m], u, p, y, b);
  }, kt = (a) => {
    if (a.shapeFlag & 6)
      return kt(a.component.subTree);
    if (a.shapeFlag & 128)
      return a.suspense.next();
    const u = w(a.anchor || a.el), p = u && u[Uo];
    return p ? w(p) : u;
  }, At = (a, u, p) => {
    const y = a && u._vnode ? void 0 : a && a.component ? a.component.uid : Fl();
    Do(() => {
      a == null ? u._vnode && Pe(u._vnode, null, null, !0) : C(
        u._vnode || null,
        a,
        u,
        null,
        null,
        null,
        p
      ), u._vnode = a;
    }, y);
  }, Fe = {
    p: C,
    um: Pe,
    m: qe,
    r: dn,
    mt: X,
    mc: ee,
    pc: H,
    pbc: G,
    n: kt,
    o: e
  };
  return {
    render: At,
    hydrate: void 0,
    createApp: pl(At)
  };
}
function ss({ type: e, props: t }, n) {
  return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n;
}
function Ct({ effect: e, job: t }, n) {
  n ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function Al(e, t) {
  return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function Er(e, t, n = !1) {
  const s = e.children, i = t.children;
  if (q(s) && q(i))
    for (let r = 0; r < s.length; r++) {
      const o = s[r];
      let l = i[r];
      l.shapeFlag & 1 && !l.dynamicChildren && ((l.patchFlag <= 0 || l.patchFlag === 32) && (l = i[r] = Qe(i[r]), l.el = o.el), !n && l.patchFlag !== -2 && Er(o, l)), l.type === qn && (l.patchFlag === -1 && (l = i[r] = Qe(l)), l.el = o.el), l.type === kn && (l = i[r] = Qe(l), l.el = o.el, l.anchor = o.anchor), l.type === Ve && !l.el && (l.el = o.el);
    }
}
function Ol(e) {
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
function Tr(e) {
  const t = e.subTree.component;
  if (t)
    return t.asyncDep && !t.asyncResolved ? t : Tr(t);
}
function ii(e) {
  if (e)
    for (let t = 0; t < e.length; t++)
      e[t].flags |= 8;
}
function Qt(e) {
  if (e.placeholder)
    return e.placeholder;
  const t = e.component;
  if (t)
    return Qt(t.subTree);
  const n = e.suspense;
  return n && n.activeBranch ? Qt(n.activeBranch) : null;
}
const Ar = (e) => e.__isSuspense, Pl = /* @__PURE__ */ Symbol("_deferredEnter");
function Ll(e, t) {
  t && t.pendingBranch ? q(e) ? t.effects.push(...e) : t.effects.push(e) : jo(e);
}
const me = /* @__PURE__ */ Symbol.for("v-fgt"), qn = /* @__PURE__ */ Symbol.for("v-txt"), Ve = /* @__PURE__ */ Symbol.for("v-cmt"), kn = /* @__PURE__ */ Symbol.for("v-stc"), Tt = [];
let Re = null;
function j(e = !1) {
  Tt.push(Re = e ? null : []);
}
function Or() {
  Tt.pop(), Re = Tt[Tt.length - 1] || null;
}
let sn = 1;
function On(e, t = !1) {
  sn += e, e < 0 && Re && t && (Re.hasOnce = !0);
}
function Pr(e) {
  return e.dynamicChildren = sn > 0 ? Re || $t : null, Or(), sn > 0 && Re && Re.push(e), e;
}
function N(e, t, n, s, i, r) {
  return Pr(
    _(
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
function Lt(e, t, n, s, i) {
  return Pr(
    Y(
      e,
      t,
      n,
      s,
      i,
      !0
    )
  );
}
function rn(e) {
  return e ? e.__v_isVNode === !0 : !1;
}
function Nt(e, t) {
  return e.type === t.type && e.key === t.key;
}
const Lr = ({ key: e }) => e ?? null, Sn = ({
  ref: e,
  ref_key: t,
  ref_for: n
}) => (typeof e == "number" && (e = "" + e), e != null ? ye(e) || /* @__PURE__ */ Se(e) || J(e) ? { i: Ie, r: e, k: t, f: !!n } : e : null);
function _(e, t = null, n = null, s = 0, i = null, r = e === me ? 0 : 1, o = !1, l = !1) {
  const c = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e,
    props: t,
    key: t && Lr(t),
    ref: t && Sn(t),
    scopeId: or,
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
    ctx: Ie
  };
  return l ? (Pn(c, n), r & 128 && e.normalize(c)) : n && (c.shapeFlag |= ye(n) ? 8 : 16), sn > 0 && // avoid a block node from tracking itself
  !o && // has current parent block
  Re && // presence of a patch flag indicates this node needs patching on updates.
  // component nodes also should always be patched, because even if the
  // component doesn't need to update, it needs to persist the instance on to
  // the next vnode so that it can be properly unmounted later.
  (c.patchFlag > 0 || r & 6) && // the EVENTS flag is only for hydration and if it is the only flag, the
  // vnode should not be considered dynamic due to handler caching.
  c.patchFlag !== 32 && Re.push(c), c;
}
const Y = Il;
function Il(e, t = null, n = null, s = 0, i = null, r = !1) {
  if ((!e || e === hr) && (e = Ve), rn(e)) {
    const l = Dt(
      e,
      t,
      !0
      /* mergeRef: true */
    );
    if (n && Pn(l, n), sn > 0 && !r && Re) {
      const c = l.shapeFlag & 6 ? Re.indexOf(e) : -1;
      c > -1 ? Re[c] = l : Re.push(l);
    }
    return l.patchFlag = -2, l;
  }
  if (ql(e) && (e = e.__vccOpts), t) {
    t = Rl(t);
    let { class: l, style: c } = t;
    l && !ye(l) && (t.class = bt(l)), ae(c) && (/* @__PURE__ */ Os(c) && !q(c) && (c = we({}, c)), t.style = cn(c));
  }
  const o = ye(e) ? 1 : Ar(e) ? 128 : Wn(e) ? 64 : ae(e) ? 4 : J(e) ? 2 : 0;
  return _(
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
function Rl(e) {
  return e ? /* @__PURE__ */ Os(e) ? we({}, e) : xr(e) ? we({}, e[Dr] || e) : e : null;
}
function Dt(e, t, n = !1, s = !1) {
  const { props: i, ref: r, patchFlag: o, children: l, transition: c } = e, h = t ? jl(i || {}, t) : i, d = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e.type,
    props: h,
    key: h && Lr(h),
    ref: t && t.ref ? (
      // #2078 in the case of <component :is="vnode" ref="extra"/>
      // if the vnode itself already has a ref, cloneVNode will need to merge
      // the refs so the single vnode can be set on multiple refs
      n && r ? q(r) ? r.concat(Sn(t)) : [r, Sn(t)] : Sn(t)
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
    patchFlag: t && e.type !== me ? o === -1 ? 16 : o | 16 : o,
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
    ssContent: e.ssContent && Dt(e.ssContent),
    ssFallback: e.ssFallback && Dt(e.ssFallback),
    placeholder: e.placeholder,
    el: e.el,
    anchor: e.anchor,
    ctx: e.ctx,
    ce: e.ce,
    cacheIndex: e.cacheIndex
  };
  return c && s && Yt(
    d,
    c.clone(d)
  ), d;
}
function Te(e = " ", t = 0) {
  return Y(qn, null, e, t);
}
function le(e = "", t = !1) {
  return t ? (j(), Lt(Ve, null, e)) : Y(Ve, null, e);
}
function Ze(e) {
  return e == null || typeof e == "boolean" ? Y(Ve) : q(e) ? Y(
    me,
    null,
    // #3666, avoid reference pollution when reusing vnode
    e.slice()
  ) : rn(e) ? Qe(e) : Y(qn, null, String(e));
}
function Qe(e) {
  return e.el === null && e.patchFlag !== -1 || e.memo ? e : Dt(e);
}
function Pn(e, t) {
  let n = 0;
  const { shapeFlag: s } = e;
  if (t == null)
    t = null;
  else if (q(t))
    n = 16;
  else if (typeof t == "object")
    if (s & 65) {
      const i = t.default;
      i && (i._c && (i._d = !1), Pn(e, i()), i._c && (i._d = !0));
      return;
    } else {
      n = 32;
      const i = t._;
      !i && !xr(t) ? t._ctx = Ie : i === 3 && Ie && (Ie.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
    }
  else if (J(t)) {
    if (s & 65) {
      Pn(e, { default: t });
      return;
    }
    t = { default: t, _ctx: Ie }, n = 32;
  } else
    t = String(t), s & 64 ? (n = 16, t = [Te(t)]) : n = 8;
  e.children = t, e.shapeFlag |= n;
}
function jl(...e) {
  const t = {};
  for (let n = 0; n < e.length; n++) {
    const s = e[n];
    for (const i in s)
      if (i === "class")
        t.class !== s.class && (t.class = bt([t.class, s.class]));
      else if (i === "style")
        t.style = cn([t.style, s.style]);
      else if (Rn(i)) {
        const r = t[i], o = s[i];
        o && r !== o && !(q(r) && r.includes(o)) ? t[i] = r ? [].concat(r, o) : o : o == null && r == null && // mergeProps({ 'onUpdate:modelValue': undefined }) should not retain
        // the model listener.
        !jn(i) && (t[i] = o);
      } else i !== "" && (t[i] = s[i]);
  }
  return t;
}
function Ye(e, t, n, s = null) {
  Ue(e, t, 7, [
    n,
    s
  ]);
}
const Dl = /* @__PURE__ */ mr();
let Ir = 0;
function Fl() {
  return Ir;
}
function Hl(e, t, n) {
  const s = e.type, i = (t ? t.appContext : e.appContext) || Dl, r = {
    uid: Ir++,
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
    scope: new ji(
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
    propsOptions: Sr(s, i),
    emitsOptions: vr(s, i),
    // emit
    emit: null,
    // to be set immediately
    emitted: null,
    // props default value
    propsDefaults: pe,
    // inheritAttrs
    inheritAttrs: s.inheritAttrs,
    // state
    ctx: pe,
    data: pe,
    props: pe,
    attrs: pe,
    slots: pe,
    refs: pe,
    setupState: pe,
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
  return r.ctx = { _: r }, r.root = t ? t.root : r, r.emit = ml.bind(null, r), e.ce && e.ce(r), r;
}
let Ce = null;
const Nl = () => Ce || Ie;
let Ln, on;
{
  const e = Hn(), t = (n, s) => {
    let i;
    return (i = e[n]) || (i = e[n] = []), i.push(s), (r) => {
      i.length > 1 ? i.forEach((o) => o(r)) : i[0](r);
    };
  };
  Ln = t(
    "__VUE_INSTANCE_SETTERS__",
    (n) => Ce = n
  ), on = t(
    "__VUE_SSR_SETTERS__",
    (n) => ln = n
  );
}
const fn = (e) => {
  const t = Ce;
  return Ln(e), e.scope.on(), () => {
    e.scope.off(), Ln(t);
  };
}, ri = () => {
  Ce && Ce.scope.off(), Ln(null);
};
function Rr(e) {
  return e.vnode.shapeFlag & 4;
}
let ln = !1;
function Bl(e, t = !1, n = !1) {
  t && on(t);
  const { props: s, children: i } = e.vnode, r = Rr(e);
  xl(e, s, r, t), Ml(e, i, n || t);
  const o = r ? Kl(e, t) : void 0;
  return t && on(!1), o;
}
function Kl(e, t) {
  const n = e.type;
  e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, ll);
  const { setup: s } = n;
  if (s) {
    st();
    const i = e.setupContext = s.length > 1 ? Ul(e) : null, r = fn(e), o = un(
      s,
      e,
      0,
      [
        e.props,
        i
      ]
    ), l = Ti(o);
    if (it(), r(), (l || e.sp) && !Xt(e) && ur(e), l) {
      if (o.then(ri, ri), t)
        return o.then((c) => {
          on(!0);
          try {
            oi(e, c, t);
          } finally {
            on(!1);
          }
        }).catch((c) => {
          Kn(c, e, 0, void 0, !0), e.ssrRender = (h, d) => d("<!---->");
        });
      e.asyncDep = o;
    } else
      oi(e, o);
  } else
    jr(e);
}
function oi(e, t, n) {
  J(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : ae(t) && (e.setupState = er(t)), jr(e);
}
function jr(e, t, n) {
  const s = e.type;
  e.render || (e.render = s.render || tt);
  {
    const i = fn(e);
    st();
    try {
      al(e);
    } finally {
      it(), i();
    }
  }
}
const Dr = /* @__PURE__ */ Symbol(), Wl = {
  get(e, t) {
    return ke(e, "get", ""), t === Dr ? e : e[t];
  }
};
function Ul(e) {
  const t = (n) => {
    e.exposed = n || {};
  };
  return {
    attrs: new Proxy(e.attrs, Wl),
    slots: e.slots,
    emit: e.emit,
    expose: t
  };
}
function zn(e) {
  return e.exposed ? e.exposeProxy || (e.exposeProxy = new Proxy(er($o(e.exposed)), {
    get(t, n) {
      if (n in t)
        return t[n];
      if (n in Zt)
        return Zt[n](e);
    },
    has(t, n) {
      return n in t || n in Zt;
    }
  })) : e.proxy;
}
function Vl(e, t = !0) {
  return J(e) ? e.displayName || e.name : e.name || t && e.__name;
}
function ql(e) {
  return J(e) && "__vccOpts" in e;
}
const ft = (e, t) => /* @__PURE__ */ Oo(e, t, ln);
function bs(e, t, n) {
  try {
    On(-1);
    const s = arguments.length;
    return s === 2 ? ae(t) && !q(t) ? rn(t) ? Y(e, null, [t]) : Y(e, t) : Y(e, null, t) : (s > 3 ? n = Array.prototype.slice.call(arguments, 2) : s === 3 && rn(n) && (n = [n]), Y(e, t, n));
  } finally {
    On(1);
  }
}
const zl = "3.5.48";
let _s;
const li = typeof window < "u" && window.trustedTypes;
if (li)
  try {
    _s = /* @__PURE__ */ li.createPolicy("vue", {
      createHTML: (e) => e
    });
  } catch {
  }
const Fr = _s ? (e) => _s.createHTML(e) : (e) => e, Gl = "http://www.w3.org/2000/svg", Yl = "http://www.w3.org/1998/Math/MathML", at = typeof document < "u" ? document : null, ai = at && /* @__PURE__ */ at.createElement("template"), Jl = {
  insert: (e, t, n) => {
    t.insertBefore(e, n || null);
  },
  remove: (e) => {
    const t = e.parentNode;
    t && t.removeChild(e);
  },
  createElement: (e, t, n, s) => {
    const i = t === "svg" ? at.createElementNS(Gl, e) : t === "mathml" ? at.createElementNS(Yl, e) : n ? at.createElement(e, { is: n }) : at.createElement(e);
    return e === "select" && s && s.multiple != null && i.setAttribute("multiple", s.multiple), i;
  },
  createText: (e) => at.createTextNode(e),
  createComment: (e) => at.createComment(e),
  setText: (e, t) => {
    e.nodeValue = t;
  },
  setElementText: (e, t) => {
    e.textContent = t;
  },
  parentNode: (e) => e.parentNode,
  nextSibling: (e) => e.nextSibling,
  querySelector: (e) => at.querySelector(e),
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
      ai.innerHTML = Fr(
        s === "svg" ? `<svg>${e}</svg>` : s === "mathml" ? `<math>${e}</math>` : e
      );
      const l = ai.content;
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
}, Xl = /* @__PURE__ */ Symbol("_vtc");
function Zl(e, t, n) {
  const s = e[Xl];
  s && (t = (t ? [t, ...s] : [...s]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
}
const In = /* @__PURE__ */ Symbol("_vod"), Hr = /* @__PURE__ */ Symbol("_vsh"), Ql = {
  // used for prop mismatch check during hydration
  name: "show",
  beforeMount(e, { value: t }, n) {
    e[In] = ea(e, n);
    const { transition: s } = n;
    s && t ? s.beforeEnter(e) : Bt(e, t);
  },
  mounted(e, { value: t }, { transition: n }) {
    n && t && n.enter(e);
  },
  updated(e, { value: t, oldValue: n }, { transition: s }) {
    !t != !n && (s ? t ? (s.beforeEnter(e), Bt(e, !0), s.enter(e)) : s.leave(e, () => {
      Bt(e, !1);
    }) : Bt(e, t));
  },
  beforeUnmount(e, { value: t }) {
    Bt(e, t);
  }
};
function Bt(e, t) {
  e.style.display = t ? e[In] : "none", e[Hr] = !t;
}
let vn;
function ea(e, { props: t }) {
  let n = e.style.display;
  const s = t && t.style;
  return n === "none" && s && (Nr(vn || (vn = document.createElement("div")), null, s), n = vn.style.display, vn.style.cssText = ""), n === "none" ? "" : n;
}
const ta = /* @__PURE__ */ Symbol(""), na = /(?:^|;)\s*display\s*:/;
function Nr(e, t, n) {
  const s = e.style, i = ye(n);
  let r = !1;
  if (n && !i) {
    if (t)
      if (ye(t))
        for (const o of t.split(";")) {
          const l = o.slice(0, o.indexOf(":")).trim();
          n[l] == null && Vt(s, l, "");
        }
      else
        for (const o in t)
          n[o] == null && Vt(s, o, "");
    for (const o in n) {
      o === "display" && (r = !0);
      const l = n[o];
      l != null ? ia(
        e,
        o,
        !ye(t) && t ? t[o] : void 0,
        l
      ) || Vt(s, o, l) : Vt(s, o, "");
    }
  } else if (i) {
    if (t !== n) {
      const o = s[ta];
      o && (n += ";" + o), s.cssText = n, r = na.test(n);
    }
  } else t && e.removeAttribute("style");
  In in e && ((!i || t !== n) && (e[In] = r ? s.display : ""), e[Hr] && (s.display = "none"));
}
const yn = /\s*!important$/;
function Vt(e, t, n) {
  if (q(n))
    n.forEach((s) => Vt(e, t, s));
  else if (n == null && (n = ""), t.startsWith("--"))
    yn.test(n) ? e.setProperty(t, n.replace(yn, ""), "important") : e.setProperty(t, n);
  else {
    const s = sa(e, t);
    yn.test(n) ? e.setProperty(
      wt(s),
      n.replace(yn, ""),
      "important"
    ) : e[s] = n;
  }
}
const ci = ["Webkit", "Moz", "ms"], is = {};
function sa(e, t) {
  const n = is[t];
  if (n)
    return n;
  let s = Oe(t);
  if (s !== "filter" && s in e)
    return is[t] = s;
  s = Fn(s);
  for (let i = 0; i < ci.length; i++) {
    const r = ci[i] + s;
    if (r in e)
      return is[t] = r;
  }
  return t;
}
function ia(e, t, n, s) {
  return e.tagName === "TEXTAREA" && (t === "width" || t === "height") && ye(s) && n === s;
}
const ui = "http://www.w3.org/1999/xlink";
function fi(e, t, n, s, i, r = io(t)) {
  s && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(ui, t.slice(6, t.length)) : e.setAttributeNS(ui, t, n) : n == null || r && !Li(n) ? e.removeAttribute(t) : e.setAttribute(
    t,
    r ? "" : nt(n) ? String(n) : n
  );
}
function di(e, t, n, s, i) {
  if (t === "innerHTML" || t === "textContent") {
    n != null && (e[t] = t === "innerHTML" ? Fr(n) : n);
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
    l === "boolean" ? n = Li(n) : n == null && l === "string" ? (n = "", o = !0) : l === "number" && (n = 0, o = !0);
  }
  try {
    e[t] = n;
  } catch {
  }
  o && e.removeAttribute(i || t);
}
function ra(e, t, n, s) {
  e.addEventListener(t, n, s);
}
function oa(e, t, n, s) {
  e.removeEventListener(t, n, s);
}
const hi = /* @__PURE__ */ Symbol("_vei");
function la(e, t, n, s, i = null) {
  const r = e[hi] || (e[hi] = {}), o = r[t];
  if (s && o)
    o.value = s;
  else {
    const [l, c] = ua(t);
    if (s) {
      const h = r[t] = ha(
        s,
        i
      );
      ra(e, l, h, c);
    } else o && (oa(e, l, o, c), r[t] = void 0);
  }
}
const aa = /(Once|Passive|Capture)$/, ca = /^on:?(?:Once|Passive|Capture)$/;
function ua(e) {
  let t, n;
  for (; (n = e.match(aa)) && !ca.test(e); )
    t || (t = {}), e = e.slice(0, e.length - n[1].length), t[n[1].toLowerCase()] = !0;
  return [e[2] === ":" ? e.slice(3) : wt(e.slice(2)), t];
}
let rs = 0;
const fa = /* @__PURE__ */ Promise.resolve(), da = () => rs || (fa.then(() => rs = 0), rs = Date.now());
function ha(e, t) {
  const n = (s) => {
    if (!s._vts)
      s._vts = Date.now();
    else if (s._vts <= n.attached)
      return;
    const i = n.value;
    if (q(i)) {
      const r = s.stopImmediatePropagation;
      s.stopImmediatePropagation = () => {
        r.call(s), s._stopped = !0;
      };
      const o = i.slice(), l = [s];
      for (let c = 0; c < o.length && !s._stopped; c++) {
        const h = o[c];
        h && Ue(
          h,
          t,
          5,
          l
        );
      }
    } else
      Ue(
        i,
        t,
        5,
        [s]
      );
  };
  return n.value = e, n.attached = da(), n;
}
const pi = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // lowercase letter
e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, pa = (e, t, n, s, i, r) => {
  const o = i === "svg";
  t === "class" ? Zl(e, s, o) : t === "style" ? Nr(e, n, s) : Rn(t) ? jn(t) || la(e, t, n, s, r) : (t[0] === "." ? (t = t.slice(1), !0) : t[0] === "^" ? (t = t.slice(1), !1) : ga(e, t, s, o)) ? (di(e, t, s), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && fi(e, t, s, o, r, t !== "value")) : /* #11081 force set props for possible async custom element */ e._isVueCE && // #12408 check if it's declared prop or it's async custom element
  (ma(e, t) || // @ts-expect-error _def is private
  e._def.__asyncLoader && (/[A-Z]/.test(t) || !ye(s))) ? di(e, Oe(t), s, r, t) : (t === "true-value" ? e._trueValue = s : t === "false-value" && (e._falseValue = s), fi(e, t, s, o));
};
function ga(e, t, n, s) {
  if (s)
    return !!(t === "innerHTML" || t === "textContent" || t in e && pi(t) && J(n));
  if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "sandbox" && e.tagName === "IFRAME" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA")
    return !1;
  if (t === "width" || t === "height") {
    const i = e.tagName;
    if (i === "IMG" || i === "VIDEO" || i === "CANVAS" || i === "SOURCE")
      return !1;
  }
  return pi(t) && ye(n) ? !1 : t in e;
}
function ma(e, t) {
  const n = (
    // @ts-expect-error _def is private
    e._def.props
  );
  if (!n)
    return !1;
  const s = Oe(t);
  return Array.isArray(n) ? n.some((i) => Oe(i) === s) : Object.keys(n).some((i) => Oe(i) === s);
}
const va = ["ctrl", "shift", "alt", "meta"], ya = {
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
  exact: (e, t) => va.some((n) => e[`${n}Key`] && !t.includes(n))
}, Rt = (e, t) => {
  if (!e) return e;
  const n = e._withMods || (e._withMods = {}), s = t.join(".");
  return n[s] || (n[s] = ((i, ...r) => {
    for (let o = 0; o < t.length; o++) {
      const l = ya[t[o]];
      if (l && l(i, t)) return;
    }
    return e(i, ...r);
  }));
}, ba = {
  esc: "escape",
  space: " ",
  up: "arrow-up",
  left: "arrow-left",
  right: "arrow-right",
  down: "arrow-down",
  delete: "backspace"
}, gi = (e, t) => {
  const n = e._withKeys || (e._withKeys = {}), s = t.join("."), i = n[s];
  if (i) return i;
  const r = t.some((o) => o === "left" || o === "right");
  return n[s] = ((o) => {
    if (!("key" in o))
      return r ? e(o) : void 0;
    const l = wt(o.key);
    if (t.some(
      (c) => c === l || ba[c] === l
    ))
      return e(o);
  });
}, _a = /* @__PURE__ */ we({ patchProp: pa }, Jl);
let mi;
function wa() {
  return mi || (mi = El(_a));
}
const xa = ((...e) => {
  const t = wa().createApp(...e), { mount: n } = t;
  return t.mount = (s) => {
    const i = Sa(s);
    if (!i) return;
    const r = t._component;
    !J(r) && !r.render && !r.template && (r.template = i.innerHTML), i.nodeType === 1 && (i.textContent = "");
    const o = n(i, !1, ka(i));
    return i instanceof Element && (i.removeAttribute("v-cloak"), i.setAttribute("data-v-app", "")), o;
  }, t;
});
function ka(e) {
  if (e instanceof SVGElement)
    return "svg";
  if (typeof MathMLElement == "function" && e instanceof MathMLElement)
    return "mathml";
}
function Sa(e) {
  return ye(e) ? document.querySelector(e) : e;
}
const vi = (e) => e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), Ca = (e) => e.replace(
  /^([A-Z])|[\s-_]+(\w)/g,
  (t, n, s) => s ? s.toUpperCase() : n.toLowerCase()
), Ma = (e) => {
  const t = Ca(e);
  return t.charAt(0).toUpperCase() + t.slice(1);
}, $a = (...e) => e.filter((t, n, s) => !!t && t.trim() !== "" && s.indexOf(t) === n).join(" ").trim();
var bn = {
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
const Ea = ({ size: e, strokeWidth: t = 2, absoluteStrokeWidth: n, color: s, iconNode: i, name: r, class: o, ...l }, { slots: c }) => bs(
  "svg",
  {
    ...bn,
    width: e || bn.width,
    height: e || bn.height,
    stroke: s || bn.stroke,
    "stroke-width": n ? Number(t) * 24 / Number(e) : t,
    class: $a(
      "lucide",
      ...r ? [`lucide-${vi(Ma(r))}-icon`, `lucide-${vi(r)}`] : ["lucide-icon"]
    ),
    ...l
  },
  [...i.map((h) => bs(...h)), ...c.default ? [c.default()] : []]
);
const ve = (e, t) => (n, { slots: s }) => bs(
  Ea,
  {
    ...n,
    iconNode: t,
    name: e
  },
  s
);
const Ta = ve("arrow-down-wide-narrow", [
  ["path", { d: "m3 16 4 4 4-4", key: "1co6wj" }],
  ["path", { d: "M7 20V4", key: "1yoxec" }],
  ["path", { d: "M11 4h10", key: "1w87gc" }],
  ["path", { d: "M11 8h7", key: "djye34" }],
  ["path", { d: "M11 12h4", key: "q8tih4" }]
]);
const yi = ve("arrow-up-right", [
  ["path", { d: "M7 7h10v10", key: "1tivn9" }],
  ["path", { d: "M7 17 17 7", key: "1vkiza" }]
]);
const Aa = ve("building-2", [
  ["path", { d: "M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z", key: "1b4qmf" }],
  ["path", { d: "M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2", key: "i71pzd" }],
  ["path", { d: "M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2", key: "10jefs" }],
  ["path", { d: "M10 6h4", key: "1itunk" }],
  ["path", { d: "M10 10h4", key: "tcdvrf" }],
  ["path", { d: "M10 14h4", key: "kelpxr" }],
  ["path", { d: "M10 18h4", key: "1ulq68" }]
]);
const Br = ve("chevron-left", [
  ["path", { d: "m15 18-6-6 6-6", key: "1wnfg3" }]
]);
const Kr = ve("chevron-right", [
  ["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]
]);
const bi = ve("eye-off", [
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
const Oa = ve("folder-open", [
  [
    "path",
    {
      d: "m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2",
      key: "usdka0"
    }
  ]
]);
const Pa = ve("folder", [
  [
    "path",
    {
      d: "M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z",
      key: "1kt360"
    }
  ]
]);
const La = ve("gallery-horizontal-end", [
  ["path", { d: "M2 7v10", key: "a2pl2d" }],
  ["path", { d: "M6 5v14", key: "1kq3d7" }],
  ["rect", { width: "12", height: "18", x: "10", y: "3", rx: "2", key: "13i7bc" }]
]);
const Ia = ve("grid-3x3", [
  ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
  ["path", { d: "M3 9h18", key: "1pudct" }],
  ["path", { d: "M3 15h18", key: "5xshup" }],
  ["path", { d: "M9 3v18", key: "fh3hqa" }],
  ["path", { d: "M15 3v18", key: "14nvp0" }]
]);
const Ra = ve("languages", [
  ["path", { d: "m5 8 6 6", key: "1wu5hv" }],
  ["path", { d: "m4 14 6-6 2-3", key: "1k1g8d" }],
  ["path", { d: "M2 5h12", key: "or177f" }],
  ["path", { d: "M7 2h1", key: "1t2jsx" }],
  ["path", { d: "m22 22-5-10-5 10", key: "don7ne" }],
  ["path", { d: "M14 18h6", key: "1m8k6r" }]
]);
const ja = ve("layers", [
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
const _i = ve("library-big", [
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
const Da = ve("minus", [["path", { d: "M5 12h14", key: "1ays0h" }]]);
const Fa = ve("pencil", [
  [
    "path",
    {
      d: "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",
      key: "1a8usu"
    }
  ],
  ["path", { d: "m15 5 4 4", key: "1mk7zo" }]
]);
const os = ve("plus", [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "M12 5v14", key: "s699le" }]
]);
const Ha = ve("refresh-cw", [
  ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
  ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
  ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
  ["path", { d: "M8 16H3v5", key: "1cv678" }]
]);
const Na = ve("scan", [
  ["path", { d: "M3 7V5a2 2 0 0 1 2-2h2", key: "aa7l1z" }],
  ["path", { d: "M17 3h2a2 2 0 0 1 2 2v2", key: "4qcy5o" }],
  ["path", { d: "M21 17v2a2 2 0 0 1-2 2h-2", key: "6vwrx8" }],
  ["path", { d: "M7 21H5a2 2 0 0 1-2-2v-2", key: "ioqczr" }]
]);
const Ba = ve("search", [
  ["path", { d: "m21 21-4.34-4.34", key: "14j7rj" }],
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }]
]);
const Ka = ve("settings-2", [
  ["path", { d: "M14 17H5", key: "gfn3mx" }],
  ["path", { d: "M19 7h-9", key: "6i9tg" }],
  ["circle", { cx: "17", cy: "17", r: "3", key: "18b49y" }],
  ["circle", { cx: "7", cy: "7", r: "3", key: "dfmy0x" }]
]);
const Wa = ve("sliders-horizontal", [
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
const Ua = ve("square", [
  ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }]
]);
const an = ve("x", [
  ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
  ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
]);
const Va = ve("zoom-in", [
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }],
  ["line", { x1: "21", x2: "16.65", y1: "21", y2: "16.65", key: "13gj7c" }],
  ["line", { x1: "11", x2: "11", y1: "8", y2: "14", key: "1vmskp" }],
  ["line", { x1: "8", x2: "14", y1: "11", y2: "11", key: "durymu" }]
]);
const qa = ve("zoom-out", [
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }],
  ["line", { x1: "21", x2: "16.65", y1: "21", y2: "16.65", key: "13gj7c" }],
  ["line", { x1: "8", x2: "14", y1: "11", y2: "11", key: "durymu" }]
]), za = { class: "firm" }, Ga = ["src"], Ya = { class: "monogram" }, Ja = ["src"], Xa = { class: "row" }, Za = {
  key: 0,
  class: "tag firmKind"
}, Qa = { key: 0 }, ec = { key: 1 }, tc = { class: "tools" }, nc = ["href"], sc = ["href"], ic = { class: "row" }, rc = { class: "row" }, oc = ["src"], lc = ["value"], ac = ["value"], cc = { class: "row" }, uc = { role: "alert" }, fc = ["disabled"], dc = /* @__PURE__ */ Un({
  __name: "Studio",
  props: {
    firm: {},
    title: {},
    background: {}
  },
  setup(e) {
    const t = e, n = /* @__PURE__ */ fe(), s = /* @__PURE__ */ fe(!1), i = /* @__PURE__ */ fe(""), r = /* @__PURE__ */ fe(""), o = { company: "公司", circle: "社团", person: "个人", unknown: "未分类" }, l = { dlsite: "DLsite 全部作品", steam: "Steam 开发者页", itch: "itch.io", official: "官网", twitter: "X / Twitter", website: "官网", youtube: "YouTube", pixiv: "Pixiv", ci_en: "Ci-en" }, c = ft(() => o[t.firm.type || ""] || ""), h = ft(() => Object.entries(t.firm.links || {}).filter(([, C]) => /^https?:\/\//i.test(C))), d = ft(() => t.firm.logo ? "data:image/png;base64," + t.firm.logo : ""), g = ft(() => t.firm.aliases?.filter((C) => C !== t.title).join("  ·  "));
    function w() {
      const C = n.value.querySelector("form");
      C.reset(), C.elements.namedItem("desc").value = t.firm.desc || "", C.elements.namedItem("homepage").value = t.firm.homepage || "", r.value = d.value, i.value = "", n.value.showModal();
    }
    async function T(C) {
      const A = C.target.files?.[0];
      if (!A) return;
      if (A.size > 2 * 1024 * 1024) {
        i.value = "图片不能超过 2 MB";
        return;
      }
      const F = new FileReader();
      F.onload = () => {
        r.value = String(F.result), i.value = "";
      }, F.readAsDataURL(A);
    }
    async function S(C) {
      const A = new FormData(C.target), F = { desc: A.get("desc"), homepage: A.get("homepage") };
      r.value !== d.value && (F.logo = r.value.split(",")[1] || ""), s.value = !0;
      try {
        const { id: O, revision: U } = t.firm, $ = await fetch("/api/studio", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: O, expected: U, patch: F }) });
        if (!$.ok) throw Error((await $.json()).error);
        location.reload();
      } catch (O) {
        i.value = String(O), s.value = !1;
      }
    }
    return (C, A) => (j(), N(me, null, [
      _("section", za, [
        e.background ? (j(), N("img", {
          key: 0,
          class: "firmBackdrop",
          src: e.background,
          alt: ""
        }, null, 8, Ga)) : le("", !0),
        _("div", Ya, [
          d.value ? (j(), N("img", {
            key: 0,
            src: d.value,
            alt: ""
          }, null, 8, Ja)) : (j(), N(me, { key: 1 }, [
            Te(re(e.title.slice(0, 1)), 1)
          ], 64))
        ]),
        _("div", null, [
          _("div", Xa, [
            _("span", null, [
              A[2] || (A[2] = _("a", { href: "#/studios" }, "← 全部厂商", -1)),
              c.value ? (j(), N("span", Za, re(c.value), 1)) : le("", !0)
            ]),
            e.firm.revision ? (j(), N("button", {
              key: 0,
              class: "editFirm",
              onClick: w
            }, [
              Y(Q(Fa), { size: 14 }),
              A[3] || (A[3] = Te(" 编辑资料", -1))
            ])) : le("", !0)
          ]),
          g.value ? (j(), N("small", Qa, re(g.value), 1)) : le("", !0),
          e.firm.desc ? (j(), N("p", ec, re(e.firm.desc), 1)) : le("", !0),
          _("div", tc, [
            /^https?:\/\//i.test(e.firm.homepage || "") ? (j(), N("a", {
              key: 0,
              href: e.firm.homepage,
              target: "_blank",
              rel: "noreferrer"
            }, [
              A[4] || (A[4] = Te("官网 ", -1)),
              Y(Q(yi), { size: 14 })
            ], 8, nc)) : le("", !0),
            (j(!0), N(me, null, vt(h.value.filter(([, F]) => F !== e.firm.homepage), ([F, O]) => (j(), N("a", {
              key: F,
              href: O,
              target: "_blank",
              rel: "noreferrer"
            }, [
              Te(re(l[F] || F) + " ", 1),
              Y(Q(yi), { size: 14 })
            ], 8, sc))), 128))
          ])
        ])
      ]),
      _("dialog", {
        ref_key: "edit",
        ref: n,
        class: "firmEditor"
      }, [
        _("form", {
          onSubmit: Rt(S, ["prevent"])
        }, [
          _("div", ic, [
            _("h2", null, re(e.title), 1),
            _("button", {
              type: "button",
              "aria-label": "关闭",
              onClick: A[0] || (A[0] = (F) => n.value?.close())
            }, [
              Y(Q(an))
            ])
          ]),
          _("div", rc, [
            r.value ? (j(), N("img", {
              key: 0,
              src: r.value,
              alt: "标志预览"
            }, null, 8, oc)) : le("", !0),
            _("label", null, [
              A[5] || (A[5] = Te("厂商标志", -1)),
              _("input", {
                type: "file",
                accept: "image/png,image/jpeg,image/webp",
                onChange: T
              }, null, 32)
            ]),
            r.value ? (j(), N("button", {
              key: 1,
              type: "button",
              onClick: A[1] || (A[1] = (F) => r.value = "")
            }, "移除")) : le("", !0)
          ]),
          _("label", null, [
            A[6] || (A[6] = Te("厂商简介", -1)),
            _("textarea", {
              name: "desc",
              rows: "6",
              maxlength: "4000",
              value: e.firm.desc
            }, null, 8, lc)
          ]),
          _("label", null, [
            A[7] || (A[7] = Te("官网", -1)),
            _("input", {
              type: "url",
              name: "homepage",
              value: e.firm.homepage,
              placeholder: "https://"
            }, null, 8, ac)
          ]),
          _("div", cc, [
            _("output", uc, re(i.value), 1),
            _("button", {
              class: "accent",
              disabled: s.value
            }, "保存资料", 8, fc)
          ])
        ], 32)
      ], 512)
    ], 64));
  }
}), hc = ["src"], pc = { class: "row" }, gc = { class: "deck" }, mc = ["aria-label", "onClick"], vc = ["src"], yc = { key: 1 }, bc = {
  class: "caption",
  "aria-live": "polite"
}, _c = { class: "stepper" }, wc = ["disabled"], xc = ["disabled"], kc = /* @__PURE__ */ Un({
  __name: "Shelf",
  props: {
    items: {},
    original: { type: Boolean }
  },
  setup(e, { expose: t }) {
    const n = e, s = /* @__PURE__ */ fe(), i = /* @__PURE__ */ fe(0), r = ft(() => n.items[i.value]), o = (w) => n.original && w.original || w.title, l = ft(() => n.items.map((w, T) => ({ item: w, i: T, d: T - i.value })).filter((w) => Math.abs(w.d) <= 2));
    function c(w) {
      i.value = Math.min(n.items.length - 1, Math.max(0, i.value + w));
    }
    let h = 0;
    function d(w) {
      const T = Math.abs(w.deltaX) > Math.abs(w.deltaY) ? w.deltaX : w.deltaY;
      Math.abs(T) < 3 || performance.now() - h < 240 || (h = performance.now(), c(Math.sign(T)));
    }
    function g() {
      s.value?.close(), location.hash = r.value.url;
    }
    return xn(() => n.items, () => {
      i.value = 0, s.value?.close();
    }), t({ open: () => s.value?.showModal() }), (w, T) => (j(), N("dialog", {
      class: "shelf",
      ref_key: "dialog",
      ref: s,
      "aria-label": "陈列模式",
      onWheel: Rt(d, ["prevent"]),
      onKeydown: [
        T[3] || (T[3] = gi(Rt((S) => c(-1), ["prevent"]), ["left"])),
        T[4] || (T[4] = gi(Rt((S) => c(1), ["prevent"]), ["right"]))
      ]
    }, [
      r.value ? (j(), N(me, { key: 0 }, [
        r.value.cover ? (j(), N("img", {
          key: 0,
          class: "shelfGlow",
          src: r.value.cover,
          alt: ""
        }, null, 8, hc)) : le("", !0),
        _("div", pc, [
          _("span", null, "陈列　 /　 " + re(i.value + 1) + "　·　" + re(e.items.length), 1),
          _("button", {
            "aria-label": "退出陈列",
            onClick: T[0] || (T[0] = (S) => s.value?.close())
          }, [
            Y(Q(an))
          ])
        ]),
        _("div", gc, [
          (j(!0), N(me, null, vt(l.value, ({ item: S, i: C, d: A }) => (j(), N("button", {
            key: S.url,
            class: bt({ center: !A }),
            "aria-label": o(S),
            style: cn({ "--x": Math.sign(A) * (70 + 20 * Math.abs(A)) + "%", "--angle": -Math.sign(A) * 38 + "deg", "--depth": -Math.abs(A) * 16 + "vw", zIndex: 3 - Math.abs(A) }),
            onClick: (F) => A ? c(A) : g()
          }, [
            S.cover ? (j(), N("img", {
              key: 0,
              src: S.cover,
              alt: ""
            }, null, 8, vc)) : (j(), N("span", yc, re(o(S)), 1))
          ], 14, mc))), 128))
        ]),
        _("div", bc, [
          _("h2", null, re(o(r.value)), 1),
          _("p", null, re(r.value.dev), 1)
        ]),
        _("div", _c, [
          _("button", {
            "aria-label": "上一部",
            disabled: !i.value,
            onClick: T[1] || (T[1] = (S) => c(-1))
          }, [
            Y(Q(Br))
          ], 8, wc),
          _("button", {
            class: "accent",
            onClick: g
          }, "查看作品"),
          _("button", {
            "aria-label": "下一部",
            disabled: i.value === e.items.length - 1,
            onClick: T[2] || (T[2] = (S) => c(1))
          }, [
            Y(Q(Kr))
          ], 8, xc)
        ])
      ], 64)) : le("", !0)
    ], 544));
  }
}), Sc = { class: "viewerTop" }, Cc = { "aria-live": "polite" }, Mc = ["disabled"], $c = { key: 1 }, Ec = ["disabled"], Tc = { class: "viewerBody" }, Ac = { key: 0 }, Oc = ["src", "alt"], Pc = ["aria-current", "onClick"], Lc = ["src", "alt"], Ic = /* @__PURE__ */ Un({
  __name: "Viewer",
  setup(e, { expose: t }) {
    const n = /* @__PURE__ */ fe(), s = /* @__PURE__ */ fe(), i = /* @__PURE__ */ fe(), r = /* @__PURE__ */ fe(), o = /* @__PURE__ */ Wt([]), l = /* @__PURE__ */ fe(0), c = /* @__PURE__ */ fe(""), h = /* @__PURE__ */ fe(!1), d = ft(() => o.value[l.value]), g = /* @__PURE__ */ fe(1), w = /* @__PURE__ */ fe(0), T = /* @__PURE__ */ fe(0);
    let S, C;
    function A() {
      g.value = 1, w.value = 0, T.value = 0, C = void 0;
    }
    function F(R, G) {
      const V = i.value, se = s.value;
      if (!V || !se) return;
      const oe = (X, M) => Math.sign(X) * Math.min(Math.abs(X), Math.max(0, M / 2));
      w.value = oe(R, V.clientWidth * g.value - se.clientWidth), T.value = oe(G, V.clientHeight * g.value - se.clientHeight);
    }
    function O(R, G) {
      if (!i.value?.naturalWidth || !s.value) return;
      const V = s.value.getBoundingClientRect(), se = G ? G.clientX - V.left - V.width / 2 : 0, oe = G ? G.clientY - V.top - V.height / 2 : 0, X = g.value;
      g.value = Math.max(1, Math.min(5, X + R)), F(se + (w.value - se) * g.value / X, oe + (T.value - oe) * g.value / X);
    }
    function U(R) {
      R.button || g.value === 1 || (s.value?.setPointerCapture(R.pointerId), C = { id: R.pointerId, x: R.clientX - w.value, y: R.clientY - T.value });
    }
    function $() {
      C = void 0;
    }
    function W(R) {
      C?.id === R.pointerId && F(R.clientX - C.x, R.clientY - C.y);
    }
    async function I(R) {
      o.value.length && (l.value = (R + o.value.length) % o.value.length, A(), h.value = !1, S(l.value), await Ps(), r.value?.children[l.value]?.scrollIntoView({ block: "nearest", inline: "nearest" }));
    }
    function K(R, G, V, se) {
      c.value = R, o.value = G, S = se, I(V), n.value?.showModal();
    }
    function ee(R) {
      if (R.key === "ArrowLeft") I(l.value - 1);
      else if (R.key === "ArrowRight") I(l.value + 1);
      else if (R.key === "+" || R.key === "=") O(0.5);
      else if (R.key === "-") O(-0.5);
      else if (R.key === "0") A();
      else return;
      R.preventDefault();
    }
    return t({ open: K }), (R, G) => (j(), N("dialog", {
      id: "zoom",
      ref_key: "dialog",
      ref: n,
      "aria-label": "作品画廊",
      onKeydown: Rt(ee, ["stop"]),
      onClose: G[8] || (G[8] = (V) => o.value = [])
    }, [
      _("div", Sc, [
        _("strong", null, re(c.value), 1),
        _("small", Cc, re(d.value?.label) + "　" + re(l.value + 1) + " / " + re(o.value.length), 1),
        _("button", {
          "aria-label": "缩小",
          disabled: g.value === 1,
          onClick: G[0] || (G[0] = (V) => O(-0.5))
        }, [
          Y(Q(qa))
        ], 8, Mc),
        _("button", {
          "aria-label": "还原大小",
          title: "还原大小 (0)",
          onClick: A
        }, [
          g.value === 1 ? (j(), Lt(Q(Na), { key: 0 })) : (j(), N("span", $c, re(g.value) + "×", 1))
        ]),
        _("button", {
          "aria-label": "放大",
          disabled: g.value === 5,
          onClick: G[1] || (G[1] = (V) => O(0.5))
        }, [
          Y(Q(Va))
        ], 8, Ec),
        _("button", {
          "aria-label": "关闭大图",
          autofocus: "",
          onClick: G[2] || (G[2] = (V) => n.value?.close())
        }, [
          Y(Q(an))
        ])
      ]),
      _("div", Tc, [
        o.value.length > 1 ? (j(), N("button", {
          key: 0,
          "aria-label": "上一张",
          onClick: G[3] || (G[3] = (V) => I(l.value - 1))
        }, [
          Y(Q(Br))
        ])) : le("", !0),
        _("div", {
          ref_key: "stage",
          ref: s,
          class: bt(["stage", { magnified: g.value > 1 }]),
          onWheel: G[5] || (G[5] = Rt((V) => O(V.deltaY < 0 ? 0.5 : -0.5, V), ["prevent"])),
          onDblclick: G[6] || (G[6] = (V) => g.value === 1 ? O(1, V) : A()),
          onPointerdown: U,
          onPointermove: W,
          onLostpointercapture: $
        }, [
          h.value ? (j(), N("p", Ac, "图片无法加载")) : d.value ? (j(), N("img", {
            ref_key: "image",
            ref: i,
            key: d.value.url,
            src: d.value.url,
            alt: d.value.label,
            draggable: "false",
            style: cn({ transform: "translate(" + w.value + "px," + T.value + "px) scale(" + g.value + ")" }),
            onError: G[4] || (G[4] = (V) => h.value = !0)
          }, null, 44, Oc)) : le("", !0)
        ], 34),
        o.value.length > 1 ? (j(), N("button", {
          key: 1,
          "aria-label": "下一张",
          onClick: G[7] || (G[7] = (V) => I(l.value + 1))
        }, [
          Y(Q(Kr))
        ])) : le("", !0)
      ]),
      o.value.length > 1 ? (j(), N("div", {
        key: 0,
        class: "viewerFilm",
        ref_key: "film",
        ref: r
      }, [
        (j(!0), N(me, null, vt(o.value, (V, se) => (j(), N("button", {
          key: se,
          "aria-current": l.value === se,
          onClick: (oe) => I(se)
        }, [
          _("img", {
            src: V.thumb,
            alt: V.label,
            loading: "lazy"
          }, null, 8, Lc)
        ], 8, Pc))), 128))
      ], 512)) : le("", !0)
    ], 544));
  }
}), Wr = matchMedia("(prefers-reduced-motion: reduce)"), Ur = () => !Wr.matches && !document.documentElement.classList.contains("masked"), ls = /* @__PURE__ */ new WeakMap();
function Rc(e) {
  if (!e?.naturalWidth) return "167 150 240";
  if (ls.has(e)) return ls.get(e);
  const t = document.createElement("canvas");
  t.width = t.height = 12;
  const n = t.getContext("2d");
  n.drawImage(e, 0, 0, 12, 12);
  const s = n.getImageData(0, 0, 12, 12).data, i = [0, 0, 0];
  let r = 0;
  for (let l = 0; l < s.length; l += 4) {
    const c = s.subarray(l, l + 3), h = Math.max(...c), d = (h - Math.min(...c)) * s[l + 3];
    h < 45 || !d || (r += d, c.forEach((g, w) => i[w] += d * g));
  }
  const o = r ? i.map((l) => Math.round(32 + l * 209 / Math.max(...i))).join(" ") : "167 150 240";
  return ls.set(e, o), o;
}
function jc(e) {
  const t = document.createElement("div");
  t.className = "wallGlow", document.querySelector("main").prepend(t);
  let n, s;
  function i() {
    cancelAnimationFrame(s), n?.classList.remove("lit"), n = null, t.classList.remove("lit");
  }
  e.addEventListener("pointermove", (r) => {
    if (!Ur() || r.pointerType === "touch") return i();
    const o = r.target.closest(".game"), l = o?.querySelector(".box");
    if (!l) return i();
    if (n !== l) {
      i(), n = l;
      const c = Rc(l.querySelector(":scope > img"));
      l.style.setProperty("--light", c), t.style.backgroundColor = "rgb(" + c + ")", l.classList.add("lit"), t.classList.add("lit");
    }
    cancelAnimationFrame(s), s = requestAnimationFrame(() => {
      const c = o.getBoundingClientRect(), h = (w) => Math.min(1, Math.max(0, w)), d = h((r.clientX - c.left) / c.width), g = h((r.clientY - c.top) / l.offsetHeight);
      l.style.setProperty("--tiltX", (0.5 - g) * 5 + "deg"), l.style.setProperty("--tiltY", (d - 0.5) * 6 + "deg"), l.style.setProperty("--spot", d * 100 + "% " + g * 100 + "%"), t.style.transform = "translate3d(" + (c.left + c.width / 2) + "px," + (c.top + l.offsetHeight / 2) + "px,0)";
    });
  }), e.addEventListener("pointerleave", i), e.addEventListener("click", i), window.addEventListener("scroll", i, { passive: !0 }), window.addEventListener("blur", i), Wr.addEventListener("change", i);
}
let Kt;
function wi(e, t, n = !1) {
  const s = !!Kt;
  if (Kt?.(), s || !Ur() || !e?.isConnected || e.hash !== location.hash) return;
  const i = e.querySelector(".box > img"), r = t.querySelector(".art img");
  if (!i?.naturalWidth || !r) return;
  const o = r.getBoundingClientRect();
  if (o.bottom < 0 || o.top >= innerHeight || !o.height) return;
  const l = i.parentElement;
  l.classList.add("landing");
  const c = i.getBoundingClientRect();
  if (l.classList.remove("landing"), c.bottom < 0 || c.top > innerHeight || !c.width || !o.width) return;
  const h = i.naturalWidth / i.naturalHeight, d = ($) => Math.min($.width, $.height * h), g = d(c) / d(o);
  if (!Number.isFinite(g) || !g) return;
  const w = c.left + c.width / 2 - o.left - o.width / 2, T = c.top + c.height / 2 - o.top - o.height / 2;
  if (!n && !r.naturalWidth) {
    r.loading = "eager";
    const $ = i.cloneNode();
    $.alt = "", $.loading = "eager", r.after($), r.decode().then(() => $.remove(), () => $.remove());
  }
  const S = (r.naturalWidth ? r : i).cloneNode();
  S.decoding = "sync", S.className = "flyingCover", S.alt = "", S.loading = "eager", Object.assign(S.style, { position: "fixed", left: o.left + "px", top: o.top + "px", width: o.width + "px", height: o.height + "px", pointerEvents: "none", zIndex: 20, objectFit: "contain" }), (n ? document.body : t).append(S);
  const C = [{ transform: "translate(" + w + "px," + T + "px) scale(" + g + ")" }, { transform: "none" }], A = { fill: "both", duration: n ? 230 : 310, easing: "cubic-bezier(.2,.75,.25,1)" }, F = S.animate(n ? C.reverse() : C, A);
  l.classList.add("landing");
  const O = n ? i : r.parentElement;
  O.style.visibility = "hidden";
  function U() {
    Kt === U && (Kt = null, O.style.removeProperty("visibility"), S.remove(), l.classList.remove("landing"), window.removeEventListener("resize", U), t.removeEventListener("scroll", U), t.removeEventListener("close", U));
  }
  Kt = U, window.addEventListener("resize", U), n || (t.addEventListener("scroll", U), t.addEventListener("close", U)), F.finished.then(U, U);
}
const xi = (e) => document.getElementById(e), Vr = {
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
}, qr = /* @__PURE__ */ new Set(["title_cn", "title_jp", "developers", "publishers", "release", "desc"]), ki = [...qr], Si = Object.keys(Vr).filter((e) => !qr.has(e)), Ci = { steam: "Steam", dlsite: "DLsite", itch: "itch.io", official: "官方网站" }, Mi = /* @__PURE__ */ new Set(["aliases", "developers", "publishers", "genres", "langs", "platforms", "sources"]), Dc = (e) => [...new Set(e.split(/\r?\n/).map((t) => t.trim()).filter(Boolean))], $i = (e) => new Promise((t, n) => {
  if (e.size > 8 * 1024 * 1024) return n(Error("封面请小于 8 MB"));
  const s = new FileReader();
  s.onerror = () => n(Error("读取封面失败")), s.onload = () => t(s.result.split(",")[1]), s.readAsDataURL(e);
});
function Fc({ api: e, esc: t, series: n, meta: s, studios: i, href: r }) {
  const o = xi("editor");
  function l(c = null) {
    const h = { ...c, aliases: c?.own_aliases || [], developers: c?.developers || [c?.dev || ""], publishers: c?.publishers || [c?.publisher || ""] }, d = ($, W) => '<option value="">未指定</option>' + $.map(([I, K]) => '<option value="' + t(I) + '" ' + (I === W ? "selected" : "") + ">" + t(K) + "</option>").join(""), g = ($, W) => $ === "series_id" ? '<select name="series_id">' + d(n.map((I) => [I.id, I.name || I.id]), W) + "</select>" : $ === "lookup_id" ? '<select name="lookup_id">' + d(s.lookup_ids.map((I) => [I, I]), W) + "</select>" : Mi.has($) || ["desc", "notes"].includes($) ? '<textarea rows="' + ($ === "desc" ? 4 : 2) + '" name="' + $ + '">' + t(Array.isArray(W) ? W.join(`
`) : W) + "</textarea>" : '<input name="' + $ + '" value="' + t(W) + '" ' + ($ === "title_cn" ? "required" : "") + ">", w = ($) => '<div><label for="edit-' + $ + '">' + Vr[$] + "</label>" + g($, h[$]).replace(" name=", ' id="edit-' + $ + '" name=') + "</div>", T = c?.assets?.cover ? "/img?id=" + encodeURIComponent(c.id) + "&f=" + encodeURIComponent(c.assets.cover) : "";
    o.innerHTML = '<form><div class="row"><h2>' + (c ? "编辑资料" : "添加作品") + '</h2><button type="button" data-close aria-label="关闭">✕</button></div><p>只填标题即可收藏，其余资料按需补充；多项请每行填一项。</p><div class="editLayout"><div class="editCover"><div class="preview"></div><label>选择封面<input type="file" name="cover" accept="image/png,image/jpeg,image/webp"></label><button type="button" hidden class="revert">取消更换</button><small>PNG · JPEG · WebP　≤ 8 MB</small></div><div class="formGrid">' + ki.map(w).join("") + '</div></div><details class="extra"><summary>更多字段</summary><div class="formGrid">' + Si.map(w).join("") + '</div><h3>商店与官网</h3><div class="formGrid">' + Object.entries(Ci).map(([$, W]) => "<label>" + W + '<input type="url" name="url-' + $ + '" value="' + t(c?.links?.[$]) + '"></label>').join("") + '</div></details><footer class="row"><output role="alert"></output><button class="accent">保存到收藏</button></footer></form>';
    const S = o.querySelector("form"), C = S.elements.cover, A = S.querySelector(".preview"), F = S.querySelector(".revert");
    function O($) {
      if (A.textContent = "暂无封面", !$) return;
      const W = new Image();
      W.alt = "封面预览", W.src = $, A.replaceChildren(W);
    }
    O(T), F.onclick = () => {
      C.value = "", F.hidden = !0, S.querySelector("output").textContent = "", O(T);
    }, C.onchange = async () => {
      const $ = C.files[0];
      if (!$) return F.click();
      try {
        const W = await $i($);
        if (C.files[0] !== $) return;
        O("data:" + $.type + ";base64," + W), F.hidden = !1, S.querySelector("output").textContent = "";
      } catch (W) {
        F.click(), S.querySelector("output").textContent = W.message;
      }
    };
    const U = new FormData(S);
    S.onsubmit = async ($) => {
      $.preventDefault();
      const W = S.querySelector(".accent");
      W.disabled = !0;
      const I = new FormData(S), K = {};
      try {
        for (const V of [...ki, ...Si]) {
          const se = I.get(V).trim();
          se !== U.get(V).trim() && (K[V] = Mi.has(V) ? Dc(se) : se);
        }
        if ("developers" in K) {
          K.dev = K.developers.join(", "), K.studio_id = null;
          const V = K.developers[0], se = i.filter((oe) => !oe.id.startsWith("name-") && V && [oe.id, oe.name_cn, oe.name_jp, ...oe.aliases || []].includes(V));
          se.length === 1 && (K.studio_id = se[0].id);
        }
        "publishers" in K && (K.publisher = K.publishers.join(", "));
        for (const V of Object.keys(Ci)) {
          const se = "url-" + V;
          U.get(se) !== I.get(se) && ((K.links ??= {})[V] = I.get(se).trim());
        }
        const ee = I.get("cover"), R = await e("card", {
          action: c ? "edit" : "create",
          id: c?.id,
          expected: c?.revision,
          patch: K,
          cover: ee.size ? await $i(ee) : null
        }), G = new URL(location.href);
        G.hash = r("game", R.id), G.href === location.href || history.replaceState(null, "", G), location.reload();
      } catch (ee) {
        S.querySelector("output").textContent = ee.message, W.disabled = !1;
      }
    }, o.showModal(), o.scrollTop = 0;
  }
  return xi("addCard").onclick = () => l(), l;
}
const _n = new URLSearchParams(location.search).has("desktop"), he = (e) => document.getElementById(e), as = encodeURIComponent, ue = (e) => String(e ?? "").replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;"), Ne = (e, t) => (e || []).map(t).join(""), Hc = (e, t) => /^https?:\/\//i.test(e) ? `<a target="_blank" rel="noopener noreferrer" class="gold" href="${ue(e)}">${ue(t)} ↗</a>` : "";
async function gt(e, t) {
  const n = await fetch("/api/" + e, t ? { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(t) } : {}), s = await n.json();
  if (!n.ok) throw Error(s.error);
  return s;
}
window.onunhandledrejection = (e) => alert(e.reason.message);
async function Nc(e) {
  let [t, n, s, i, r] = await Promise.all("cards studios series groups meta".split(" ").map((v) => gt(v)));
  const o = (v) => new Map(v.map((a) => [a.id, a])), l = o(t), c = o(n), h = (v) => v.name_cn || v.name || v.name_jp || v.title_cn || v.id, d = (v) => c.get(v.studio_id), g = (v) => d(v) ? h(d(v)) : v.dev, w = (v, a) => "#/" + v + "/" + as(a), T = Fc({ api: gt, esc: ue, series: s, meta: r, studios: n, href: w }), S = (v, a, u) => "/" + (u ? "thumb" : "img") + "?id=" + as(v.id) + "&f=" + as(a), C = (v, a = !0) => v?.assets?.cover ? `<img loading="lazy" decoding="async" alt="${ue(h(v))}" src="${S(v, a ? v.thumbs.cover : v.assets.cover, a)}">` : "", A = he("search"), F = he("grid"), O = he("detail"), U = he("options");
  let $ = "", W = "", I = "#/", K = [], ee = 0, R;
  jc(F);
  const G = r.facets, V = n.filter((v) => !v.id.startsWith("name-")), se = { 状态: ["收藏中", "全部", "待确认"], 语言: G.langs, 平台: G.platforms, 评分: ["≥4", "≥3"], 其他: ["显示重复副本", "有 DLC", "有本地副本", "可更新", "已分组"], 类型: G.genres, 厂商: V.map((v) => v.id) };
  U.innerHTML = Ne(Object.entries(se), ([v, a]) => `<h3>${v}</h3>` + Ne(a, (u, p) => `<label><input type="${["状态", "评分"].includes(v) ? "radio" : "checkbox"}" name="${v}" value="${ue(u)}" ${v === "状态" && !p ? "checked" : ""}>${ue(v === "厂商" ? h(c.get(u)) + " · " + c.get(u).card_count : u)}</label>`));
  const oe = [...U.querySelectorAll("input")], X = (v) => v.normalize("NFKC").toLowerCase().replace(/\s+/g, ""), M = (v) => X(JSON.stringify(v)).includes(X(A.value)), L = oe[0];
  he("refresh").onclick = () => location.reload(), he("choose").hidden = !_n, he("choose").onclick = async () => {
    if (confirm("选择一个游戏根目录。只读扫描一级子文件夹，保留旧名片，停用其他根目录的启动。")) {
      he("choose").disabled = !0, he("choose").setAttribute("aria-busy", "true");
      try {
        (await gt("library", {})).changed && location.reload();
      } finally {
        he("choose").disabled = !1, he("choose").removeAttribute("aria-busy");
      }
    }
  };
  function Z() {
    oe.forEach((v) => v.checked = v === L), A.value = "", he("sort").selectedIndex = 0, H();
  }
  function H() {
    const v = { studios: V, series: W ? null : s, groups: i }[$], a = o({ studio: n, series: s, group: i }[$] || []).get(W);
    if (e.firm.value = $ === "studio" ? a : null, e.page.value = { route: $, title: a ? h(a) : { studios: "厂商", series: "系列", groups: "分组" }[$] || "我的收藏", list: !!v, homepage: /^https?:\/\//i.test(a?.homepage) ? a.homepage : "" }, v) {
      e.items.value = v.filter((f) => M(f)).map((f) => {
        const m = f.works || f.ids;
        return {
          id: f.id,
          title: h(f),
          url: w({ studios: "studio", series: "series", groups: "group" }[$], f.id),
          count: m.length,
          color: f.color,
          homepage: /^https?:\/\//i.test(f.homepage) ? f.homepage : null,
          roles: f.roles ? "开发 " + (f.roles.developer?.length || 0) + " · 发行 " + (f.roles.publisher?.length || 0) : f.type,
          pictures: m.map((k) => l.get(k)).filter((k) => k?.assets?.cover).slice(0, 4).map((k) => S(k, k.thumbs.cover, !0))
        };
      });
      return;
    }
    const u = oe.filter((f) => f.checked && f !== oe[0]);
    e.filters.value = u.map((f) => ({ index: oe.indexOf(f), label: f.parentNode.textContent }));
    const p = (f, m) => u.some((k) => k.name === f && k.value === m), y = (f, m) => !u.some((k) => k.name === f) || u.some((k) => k.name === f && m?.includes(k.value));
    K = t.filter((f) => !f.archived && (!W || (a?.works || a?.ids || []).includes(f.id)) && (p("状态", "全部") || (p("状态", "待确认") ? !["verified", "ignored"].includes(f.status) : f.status !== "ignored")) && (!f.duplicate_of || p("其他", "显示重复副本")) && M([f.id, f.title_cn, f.title_jp, f.aliases, f.dev, d(f)?.aliases, g(f), f.genres, f.publisher, f.developers, f.publishers, f.notes, f.lookup, f.clues, f.links_norm]) && y("厂商", f.companies?.map((m) => m.id) || [f.studio_id]) && y("语言", f.langs) && y("平台", f.platforms_norm) && y("类型", f.genres) && (!p("其他", "有 DLC") || f.dlcs?.length) && (!p("其他", "可更新") || f.update_available) && (!p("其他", "有本地副本") || f.copies.some((m) => m.folder_ok)) && (!p("其他", "已分组") || i.some((m) => m.ids.includes(f.id))) && (f.rating || 0) >= (p("评分", "≥4") ? 4 : p("评分", "≥3") ? 3 : 0));
    const b = [null, (f, m) => m.rating - f.rating, (f, m) => String(m.release || "").localeCompare(f.release || ""), (f, m) => h(f).localeCompare(h(m), "zh"), (f, m) => String(m.updated).localeCompare(f.updated), (f, m) => m.size_mb - f.size_mb][he("sort").selectedIndex];
    b && K.sort(b), e.empty.value = !t.length, e.items.value = K.map((f) => ({
      id: f.id,
      url: w("game", f.id),
      title: h(f),
      original: f.title_jp,
      dev: $ === "studio" ? [["developer", "开发"], ["publisher", "发行"]].filter(([m]) => a?.roles?.[m]?.includes(f.id)).map(([, m]) => m).join(" · ") : g(f),
      cover: f.assets?.cover ? S(f, f.thumbs.cover, !0) : null
    }));
  }
  function Me(v) {
    const a = R.assets?.shots || [];
    a.length && (ee = (v + a.length) % a.length, he("shot").innerHTML = `<img alt="截图 ${ee + 1}" src="${S(R, a[ee])}">`, he("shotPosition").textContent = ee + 1 + " / " + a.length, [...he("film").children].forEach((u, p) => u.classList.toggle("active", p === ee)), he("film").scrollLeft = he("film").children[ee].offsetLeft - he("film").children[0].offsetLeft);
  }
  function pt() {
    he("members").innerHTML = Ne(i, (v) => `<label><input type="checkbox" data-group="${ue(v.id)}" ${v.ids.includes(R.id) ? "checked" : ""}>${ue(v.name)}</label>`) + '<button data-op="create">＋ 新建并加入</button>';
  }
  function qe(v, a, u) {
    const p = v.companies?.filter((y) => y.role === a && c.has(y.id)) || [];
    return p.length ? '<div class="company">' + u + "　" + Ne(p, (y) => y.id.startsWith("name-") ? `<span>${ue(h(c.get(y.id)))}</span>` : `<a href="${w("studio", y.id)}">${c.get(y.id).logo ? `<img alt="" src="data:image/png;base64,${ue(c.get(y.id).logo)}">` : ""}${ue(h(c.get(y.id)))}</a>`) + "</div>" : "";
  }
  function Pe(v) {
    try {
      const a = new URL(v).hostname.replace(/^www[.]/, ""), [u, p, y] = a === "store.steampowered.com" ? ["Steam", '<svg viewBox="0 0 24 24" width="20" fill="none" stroke="currentColor" stroke-width="2"><circle cx="16" cy="7" r="5"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="3.5"/><path d="M1 14l7 3m0-4 3-6m0 10 6-5"/></svg>', "steam"] : a === "dlsite.com" ? ["DLsite", "DL", "dlsite"] : a.endsWith(".itch.io") ? ["itch.io", '<svg viewBox="0 0 24 24" width="18" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 8l2-5h14l2 5M4 10v10h16V10M2 8h20M8 16l1-3h6l1 3"/></svg>', "itch"] : [a, "↗", "web"];
      return /^https?:/.test(v) ? `<a class="platform ${y}" title="${ue(a)}" href="${ue(v)}" target="_blank" rel="noopener noreferrer"><b>${p}</b>${u}</a>` : "";
    } catch {
      return "";
    }
  }
  function dn(v) {
    const a = Ne([...new Set(Object.values(v.links_norm || {}))], Pe);
    return a ? '<h3>作品出处</h3><div class="tools">' + a + "</div>" : "";
  }
  function hn(v) {
    const { assets: a, thumbs: u } = R, p = a.cover ? 1 : 0, y = (f, m, k) => ({ url: S(R, f), thumb: S(R, m, !0), label: k }), b = (a.shots || []).map((f, m) => y(f, u.shots[m], "截图 " + (m + 1)));
    p && b.unshift(y(a.cover, u.cover, "封面")), b.length && e.viewer.open(h(R), b, v ? 0 : ee + p, (f) => {
      f >= p && Me(f - p);
    });
  }
  let rt;
  function xt(v) {
    const a = !O.open;
    a && (rt = { y: scrollY, link: [...F.querySelectorAll(".game")].find((m) => m.hash === location.hash) });
    const u = K.indexOf(v);
    R = v;
    const p = t.filter((m) => m !== v && (m.duplicate_of || m.id) === (v.duplicate_of || v.id)), y = v.archived ? -1 : v.copies.findIndex((m) => m.exe_ok), b = v.series_id ? t.filter((m) => m.id !== v.id && m.series_id === v.series_id && !m.archived && !m.duplicate_of && m.status !== "ignored") : [], f = C(v, !1);
    O.innerHTML = `<div class="detailNav"><button data-close>←　返回</button>
    <span>${u >= 0 && K.length > 1 ? u + 1 + " / " + K.length : ""}</span><button id="editCard">编辑资料</button>
    ${_n || v.can_undo ? `<details class="more"><summary aria-label="更多操作">•••</summary><div>
    ${_n && !v.archived ? '<button id="bind">关联目录</button>' : ""}
    ${v.can_undo ? '<button data-card="undo">撤销上次修改</button>' : ""}
    </div></details>` : ""}${K.includes(v) && K.length > 1 ? '<button aria-label="上一部" data-next="-1">‹</button><button aria-label="下一部" data-next="1">›</button>' : ""}</div>
  <div class="hero ${f ? "" : "noCover"}"><div class="haze" aria-hidden="true">${f}</div>
    ${f ? '<button class="art" aria-label="放大封面">' + f + "</button>" : ""}
    <div class="identity">
    <small>${ue([v.release, v.rating != null ? "★ " + v.rating : "", v.sales != null ? "销量 " + v.sales : ""].filter(Boolean).join("　 ·　 "))}</small>
    <h1>${ue(h(v))}</h1><p>${v.title_jp !== h(v) ? ue(v.title_jp) : ""}</p>
    ${qe(v, "developer", "开发商")}${qe(v, "publisher", "发行商")}
    ${v.series_id ? `<a href="${w("series", v.series_id)}">查看系列 →</a>` : ""}
    <p>${Ne([...v.langs || [], ...v.genres || []], (m) => '<span class="tag">' + ue(m) + "</span>")}</p>
    <div class="tools">${y >= 0 ? `<button class="accent" data-run="launch" data-i="${y}">▶　启动游戏</button>` : ""}
    ${v.copies.some((m) => m.folder_ok) ? `<button data-run="folder" data-i="${v.copies.findIndex((m) => m.folder_ok)}">打开目录</button>` : ""}</div>
    </div></div>
  <div class="body"><div>
  ${v.desc ? "<h3>作品简介</h3><p>" + ue(v.desc) + "</p>" : ""}
  ${v.thumbs.shots.length ? `<div class="row shotHeading"><h3>游戏画廊</h3><small id="shotPosition"></small></div><button id="shot" aria-label="放大截图"></button><div class="strip" id="film">${Ne(v.thumbs.shots, (m, k) => `<button data-slide="${k}"><img loading="lazy" alt="第 ${k + 1} 张" src="${S(v, m, !0)}"></button>`)}</div>` : ""}
  <p>${ue(v.notes)}</p>
  ${v.dlcs?.length ? "<h3>DLC · " + v.dlcs.length + "</h3>" : ""}
  ${Ne(v.dlcs, (m) => `<p>${m.local ? "本地已有" : m.local === !1 ? "本地未收录" : "未知"} · ${Hc(m.link, m.title) || ue(m.title)}</p>`)}</div>
  <div>${dn(v)}
  ${b.length ? "<h3>同系列收藏</h3>" + Ne(b, (m) => `<a class="sibling" href="${w("game", m.id)}">${C(m)}<span>${ue(h(m))}</span></a>`) : ""}
  <h3>我的分组</h3><div id="members"></div>
  ${v.copies.length ? `<details><summary>本地副本 · ${v.copies.length}　${ue(v.version_local)}</summary>
  <p>最新 ${ue(v.version_latest || "未知")} · ${v.update_available == null ? "更新未知" : v.update_available ? "可更新" : "无更新"}</p>
  ${Ne(v.copies, (m, k) => `<article><p>${ue(m.path)}<br>${ue(m.exe || "未指定主程序")} · ${ue(m.size_mb ?? "—")} MB · ${ue(m.version || "版本未知")}</p>
  <button data-run="launch" data-i="${k}" ${m.exe_ok ? "" : "disabled"}>启动</button> <button data-run="folder" data-i="${k}" ${m.folder_ok ? "" : "disabled"}>打开目录</button><p>${m.folder_ok ? m.exe_ok ? "" : "主程序不可用" : "目录不可用"}</p></article>`)}
  </details>` : ""}
  ${p.length ? "<h3>同作品其他副本</h3>" + Ne(p, (m) => `<a href="${w("game", m.id)}">${ue(m.id)}</a>`) : ""}
  </div></div>`, e.attachWindow(O), pt(), O.showModal(), Me(0), O.scrollTop = 0, a && wi(rt?.link, O);
  }
  function kt() {
    const [v = "", a = ""] = location.hash.slice(2).split("/");
    if (v === "archive") {
      location.replace("#/");
      return;
    }
    const u = decodeURIComponent(a);
    if (v === "game" && l.has(u)) {
      F.children.length || H(), he("zoom").close(), xt(l.get(u));
      return;
    }
    he("zoom").close(), O.close(), ($ !== v || W !== u) && (A.value = "", oe.forEach((p) => p.checked = p === L), window.scrollTo(0, 0)), $ = v, W = u, I = location.hash || "#/", H();
  }
  O.onclose = () => {
    O.open || (location.hash.startsWith("#/game/") && history.replaceState(null, "", I), rt && location.hash === I && (rt.link?.focus({ preventScroll: !0 }), window.scrollTo(0, rt.y)), rt = null);
  }, O.addEventListener("click", (v) => {
    v.target.closest('a[href^="#/"]') && !v.target.closest("a").hash.startsWith("#/game/") && Z();
  });
  function At() {
    wi(rt?.link, O, !0), O.close();
  }
  O.addEventListener("cancel", (v) => {
    v.preventDefault(), At();
  }), document.querySelectorAll("dialog").forEach((v) => v.addEventListener("click", (a) => {
    a.target === v && (v === O ? At() : v.close());
  })), window.onhashchange = kt, A.oninput = H, he("sort").onchange = U.onchange = H, he("filter").onclick = () => he("sheet").showModal();
  async function Fe(v) {
    i = await gt("groups", v), O.open && pt(), H();
  }
  document.onchange = async (v) => {
    const a = v.target;
    if (a.type === "color" && await Fe({ action: "set_color", id: a.parentNode.dataset.id, color: a.value }), a.dataset.group) try {
      await Fe({ action: a.checked ? "add_game" : "remove_game", id: a.dataset.group, card_id: R.id });
    } finally {
      pt();
    }
  }, document.onclick = async (v) => {
    const a = v.target.closest("button");
    if (!a) return;
    const u = a.dataset;
    if ("close" in u && (a.closest("dialog") === O ? At() : a.closest("dialog").close()), "reset" in u && Z(), "index" in u && (oe[u.index].checked = !1, oe.some((p) => p.name === "状态" && p.checked) || (oe[0].checked = !0), H()), u.next && location.replace(w("game", K[(K.indexOf(R) + Number(u.next) + K.length) % K.length].id)), a.id === "editCard" && T(R), a.id === "bind" && (await gt("bind", { id: R.id })).changed && location.reload(), u.card === "undo" && (await gt("card", { action: u.card, id: R.id, expected: R.revision }), location.reload()), (a.id === "shot" || a.classList.contains("art")) && hn(a.id !== "shot"), u.slide && Me(+u.slide), !(u.run === "launch" && R.status !== "verified" && !confirm(`主程序由扫描推测，请确认路径正确且文件可信。
` + R.copies[+u.i].exe)) && (u.run && await gt("launch", { id: R.id, index: +u.i, action: u.run }), u.op)) {
      const p = u.op, y = a.parentNode.dataset.id || "";
      if (p === "delete") {
        confirm("删除这个分组？游戏和名片会保留。") && await Fe({ action: p, id: y });
        return;
      }
      const b = prompt("分组名称")?.trim();
      if (!b) return;
      await Fe({ action: p, id: y, name: b }), O.open && p === "create" && await Fe({ action: "add_game", id: i.at(-1).id, card_id: R.id });
    }
  }, document.onkeydown = (v) => {
    O.open && !he("zoom").open && !he("editor").open && ["ArrowLeft", "ArrowRight"].includes(v.key) && (v.preventDefault(), Me(ee + (v.key === "ArrowLeft" ? -1 : 1))), !document.querySelector("dialog[open]") && (v.key === "/" && document.activeElement !== A && (v.preventDefault(), A.focus()), v.key === "Escape" && (A.value = "", H()));
  }, kt(), _n && await gt("ready", {});
}
const Bc = {
  key: 1,
  id: "frame",
  class: "frame"
}, Kc = {
  "data-win": "minimize",
  "aria-label": "最小化"
}, Wc = {
  "data-win": "maximize",
  "aria-label": "最大化或还原"
}, Uc = {
  "data-win": "close",
  "aria-label": "关闭"
}, Vc = { "aria-label": "主导航" }, qc = ["href", "aria-label", "title"], zc = { class: "heading" }, Gc = { key: 0 }, Yc = { class: "search" }, Jc = { class: "controls" }, Xc = {
  class: "sort",
  title: "排序"
}, Zc = ["aria-pressed"], Qc = {
  class: "accent",
  popovertarget: "addMenu",
  title: "添加与管理",
  "aria-label": "添加与管理"
}, eu = { id: "addCard" }, tu = { id: "choose" }, nu = { id: "refresh" }, su = {
  key: 0,
  class: "accent",
  "data-op": "create",
  "aria-label": "新建分组",
  title: "新建分组"
}, iu = {
  key: 1,
  id: "chips"
}, ru = ["data-index"], ou = {
  key: 2,
  role: "alert"
}, lu = ["href"], au = {
  key: 0,
  class: "strip"
}, cu = ["src"], uu = ["href"], fu = ["data-id"], du = ["value"], hu = ["href", "title"], pu = { class: "box" }, gu = {
  class: "wash",
  "aria-hidden": "true"
}, mu = ["src"], vu = ["src"], yu = {
  key: 1,
  class: "placeholder"
}, bu = { key: 0 }, _u = {
  key: 2,
  class: "welcome"
}, wu = {
  key: 1,
  "data-op": "create"
}, xu = {
  key: 2,
  "data-reset": ""
}, ku = { class: "row" }, Su = ["aria-checked"], Cu = ["aria-checked"], Mu = { class: "help" }, $u = { class: "row" }, Eu = ["disabled"], Tu = ["value"], Au = { role: "status" }, Ou = /* @__PURE__ */ Un({
  __name: "App",
  setup(e) {
    const t = /* @__PURE__ */ fe(), n = /* @__PURE__ */ Wt(), s = /* @__PURE__ */ fe(), i = /* @__PURE__ */ Wt({ route: "", title: "我的收藏", list: !1, homepage: "" }), r = /* @__PURE__ */ Wt([]), o = /* @__PURE__ */ Wt([]), l = [["", "收藏", _i], ["studios", "厂商", Aa], ["series", "系列", ja], ["groups", "分组", Pa]], c = { studio: "studios", group: "groups" }, h = ft(() => c[i.value.route] ?? i.value.route), d = /* @__PURE__ */ fe(!1), g = /* @__PURE__ */ fe(!1), w = /* @__PURE__ */ fe(""), T = /* @__PURE__ */ fe(), S = /* @__PURE__ */ fe(!1), C = /* @__PURE__ */ fe(!1), A = new URLSearchParams(location.search).has("desktop"), F = (X) => document.getElementById(X);
    async function O(X) {
      const M = await fetch("/api/window", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: X }) });
      if (!M.ok) throw Error("窗口操作失败");
      return M.json();
    }
    function U(X) {
      if (S.value) {
        const M = F("frame").cloneNode(!0);
        M.removeAttribute("id"), X.prepend(M);
      }
    }
    function $(X) {
      C.value = X, document.documentElement.classList.toggle("masked", X);
    }
    const W = /* @__PURE__ */ fe(localStorage.originalTitle === "true");
    async function I() {
      const X = !W.value;
      S.value ? await O(X ? "original" : "translated") : localStorage.originalTitle = String(X), W.value = X;
    }
    const K = /* @__PURE__ */ fe(localStorage.compactDisplay === "true"), ee = /* @__PURE__ */ fe(""), R = /* @__PURE__ */ fe("");
    async function G(X) {
      S.value ? await O(X ? "compact" : "standard") : localStorage.compactDisplay = String(X), K.value = X;
    }
    async function V() {
      T.value?.showModal(), T.value.scrollTop = 0, R.value = "";
      try {
        const X = await fetch("/api/mcp-config");
        if (!X.ok) throw Error();
        ee.value = JSON.stringify(await X.json(), null, 2);
      } catch {
        R.value = "配置读取失败，请查看 README";
      }
    }
    async function se() {
      try {
        await navigator.clipboard.writeText(ee.value), R.value = "已复制";
      } catch {
        T.value?.querySelector("textarea")?.select(), R.value = "请按 Ctrl+C 复制";
      }
    }
    async function oe() {
      const X = !C.value;
      S.value ? await O(X ? "hide" : "show") : localStorage.setItem("privateDisplay", String(X)), $(X);
    }
    return dr(async () => {
      try {
        if (A)
          try {
            const H = await O("init");
            S.value = !0, K.value = !!H.compact, W.value = !!H.original, document.documentElement.classList.add("desktop"), $(H.private);
          } catch {
            $(localStorage.privateDisplay === "true");
          }
        else $(localStorage.privateDisplay === "true");
        const X = (H) => H.target instanceof Element && !!H.target.closest(".drag");
        let M = null, L = !1;
        document.addEventListener("mousedown", (H) => {
          if (!(H.button !== 0 || !X(H))) {
            if (H.detail >= 2) {
              M = null, O("maximize");
              return;
            }
            M = { x: H.screenX, y: H.screenY }, L = !1;
          }
        }), document.addEventListener("mousemove", (H) => {
          !M || L || !(H.buttons & 1) || Math.abs(H.screenX - M.x) + Math.abs(H.screenY - M.y) < 4 || (L = !0, M = null, O("start_dragging"));
        });
        const Z = () => {
          M = null, L = !1;
        };
        document.addEventListener("mouseup", Z), window.addEventListener("blur", Z), document.addEventListener("click", (H) => {
          const Me = H.target.closest("[data-win]")?.dataset.win;
          Me && O(Me);
        }), await Ps(), await Nc({ page: i, firm: n, items: r, empty: d, filters: o, attachWindow: U, viewer: s.value }), g.value = !0;
      } catch (X) {
        w.value = String(X);
      }
    }), (X, M) => (j(), N(me, null, [
      Y(Ic, {
        ref_key: "viewer",
        ref: s
      }, null, 512),
      C.value ? le("", !0) : (j(), Lt(kc, {
        key: 0,
        ref_key: "shelf",
        ref: t,
        items: r.value,
        original: W.value
      }, null, 8, ["items", "original"])),
      S.value ? (j(), N("div", Bc, [
        M[6] || (M[6] = _("div", { class: "drag" }, null, -1)),
        _("button", Kc, [
          Y(Q(Da))
        ]),
        _("button", Wc, [
          Y(Q(Ua))
        ]),
        _("button", Uc, [
          Y(Q(an))
        ])
      ])) : le("", !0),
      _("nav", Vc, [
        (j(), N(me, null, vt(l, ([L, Z, H]) => _("a", {
          key: L,
          href: "#/" + L,
          class: bt({ active: h.value === L }),
          "aria-label": Z,
          title: Z
        }, [
          (j(), Lt(rl(H))),
          _("span", null, re(Z), 1)
        ], 10, qc)), 64)),
        _("button", {
          id: "settings",
          onClick: V,
          "aria-label": "设置",
          title: "设置"
        }, [
          Y(Q(Ka)),
          M[7] || (M[7] = _("span", null, "设置", -1))
        ])
      ]),
      _("main", null, [
        _("header", null, [
          _("div", zc, [
            _("h1", null, re(i.value.title), 1),
            g.value ? (j(), N("small", Gc, re(r.value.length), 1)) : le("", !0)
          ]),
          _("div", Yc, [
            Y(Q(Ba)),
            M[8] || (M[8] = _("input", {
              type: "search",
              id: "search",
              placeholder: "搜索收藏",
              "aria-label": "搜索"
            }, null, -1)),
            M[9] || (M[9] = _("kbd", null, "/", -1))
          ]),
          Ho(_("div", Jc, [
            _("label", Xc, [
              Y(Q(Ta)),
              M[10] || (M[10] = _("select", {
                id: "sort",
                "aria-label": "排序"
              }, [
                _("option", null, "默认排序"),
                _("option", null, "评分最高"),
                _("option", null, "最新发售"),
                _("option", null, "名称"),
                _("option", null, "最近更新"),
                _("option", null, "体积最大")
              ], -1))
            ]),
            _("button", {
              id: "filter",
              title: "筛选",
              "aria-label": "筛选",
              class: bt({ on: o.value.length })
            }, [
              Y(Q(Wa))
            ], 2),
            !C.value && r.value.length ? (j(), N("button", {
              key: 0,
              title: "陈列模式",
              "aria-label": "陈列模式",
              onClick: M[0] || (M[0] = (L) => t.value?.open())
            }, [
              Y(Q(La))
            ])) : le("", !0),
            _("button", {
              class: "density",
              title: "紧凑排列",
              "aria-label": "紧凑排列",
              "aria-pressed": K.value,
              onClick: M[1] || (M[1] = (L) => G(!K.value))
            }, [
              Y(Q(Ia))
            ], 8, Zc),
            _("button", Qc, [
              Y(Q(os))
            ]),
            _("div", {
              id: "addMenu",
              popover: "",
              onClick: M[2] || (M[2] = (L) => L.currentTarget.hidePopover())
            }, [
              _("button", eu, [
                Y(Q(os)),
                M[11] || (M[11] = Te("添加作品", -1))
              ]),
              _("button", tu, [
                Y(Q(Oa)),
                M[12] || (M[12] = Te("选择目录并扫描新增", -1))
              ]),
              _("button", nu, [
                Y(Q(Ha)),
                M[13] || (M[13] = Te("刷新收藏", -1))
              ])
            ])
          ], 512), [
            [Ql, !i.value.list]
          ]),
          i.value.route === "groups" ? (j(), N("button", su, [
            Y(Q(os))
          ])) : le("", !0)
        ]),
        n.value ? (j(), Lt(dc, {
          key: n.value.id,
          firm: n.value,
          title: i.value.title,
          background: C.value ? void 0 : r.value.find((L) => L.cover)?.cover
        }, null, 8, ["firm", "title", "background"])) : le("", !0),
        !i.value.list && o.value.length ? (j(), N("div", iu, [
          (j(!0), N(me, null, vt(o.value, (L) => (j(), N("button", {
            "data-index": L.index,
            key: L.index
          }, re(L.label) + " ×", 9, ru))), 128)),
          M[14] || (M[14] = _("button", { "data-reset": "" }, "重置", -1))
        ])) : le("", !0),
        w.value ? (j(), N("p", ou, re(w.value), 1)) : le("", !0),
        _("section", {
          id: "grid",
          class: bt({ list: i.value.list, compact: K.value && !i.value.list })
        }, [
          i.value.list ? (j(!0), N(me, { key: 0 }, vt(r.value, (L) => (j(), N("article", {
            key: L.id
          }, [
            _("a", {
              href: L.url
            }, [
              L.pictures?.length ? (j(), N("div", au, [
                (j(!0), N(me, null, vt(L.pictures, (Z) => (j(), N("img", {
                  src: Z,
                  loading: "lazy",
                  alt: ""
                }, null, 8, cu))), 256))
              ])) : le("", !0),
              _("h2", null, re(L.title), 1),
              _("small", null, re(L.count) + " 部作品　" + re(L.roles), 1)
            ], 8, lu),
            L.homepage ? (j(), N("a", {
              key: 0,
              href: L.homepage,
              target: "_blank",
              rel: "noreferrer",
              class: "gold"
            }, "官网 ↗", 8, uu)) : le("", !0),
            i.value.route === "groups" ? (j(), N("div", {
              key: 1,
              class: "tools",
              "data-id": L.id
            }, [
              _("input", {
                type: "color",
                "aria-label": "换色",
                value: L.color
              }, null, 8, du),
              M[15] || (M[15] = _("button", { "data-op": "rename" }, "重命名", -1)),
              M[16] || (M[16] = _("button", { "data-op": "delete" }, "删除", -1))
            ], 8, fu)) : le("", !0)
          ]))), 128)) : (j(!0), N(me, { key: 1 }, vt(r.value, (L, Z) => (j(), N("a", {
            class: "game",
            key: L.id,
            href: L.url,
            title: C.value ? void 0 : W.value && L.original || L.title
          }, [
            _("div", pu, [
              L.cover ? (j(), N(me, { key: 0 }, [
                _("div", gu, [
                  _("img", {
                    src: L.cover,
                    alt: "",
                    loading: "lazy"
                  }, null, 8, mu)
                ]),
                _("img", {
                  src: L.cover,
                  alt: "",
                  loading: "lazy",
                  decoding: "async"
                }, null, 8, vu)
              ], 64)) : (j(), N("div", yu, re(L.title), 1)),
              C.value ? (j(), Lt(Q(bi), {
                key: 2,
                class: "veil"
              })) : le("", !0)
            ]),
            _("strong", null, re(C.value ? "藏品 " + String(Z + 1).padStart(2, "0") : W.value && L.original || L.title), 1),
            C.value ? le("", !0) : (j(), N("span", bu, re(L.dev), 1))
          ], 8, hu))), 128)),
          g.value && !r.value.length ? (j(), N("article", _u, [
            Y(Q(_i)),
            _("h2", null, re(d.value ? "收藏第一部作品" : i.value.route === "groups" ? "还没有分组" : "没有匹配的内容"), 1),
            d.value && !i.value.list ? (j(), N(me, { key: 0 }, [
              M[17] || (M[17] = _("p", null, "手动添加作品，或从本地游戏目录开始。", -1)),
              _("button", {
                class: "accent",
                onClick: M[3] || (M[3] = (L) => F("addCard").click())
              }, "添加作品"),
              Q(A) ? (j(), N("button", {
                key: 0,
                onClick: M[4] || (M[4] = (L) => F("choose").click())
              }, "选择目录")) : le("", !0)
            ], 64)) : i.value.route === "groups" ? (j(), N("button", wu, "新建分组")) : (j(), N("button", xu, "清空搜索和筛选"))
          ])) : le("", !0)
        ], 2)
      ]),
      _("dialog", {
        ref_key: "settings",
        ref: T,
        class: "prefs"
      }, [
        _("div", ku, [
          M[18] || (M[18] = _("h2", null, "设置", -1)),
          _("button", {
            onClick: M[5] || (M[5] = (L) => T.value?.close()),
            "aria-label": "关闭设置"
          }, [
            Y(Q(an))
          ])
        ]),
        _("section", null, [
          _("button", {
            role: "switch",
            "aria-checked": W.value,
            onClick: I
          }, [
            Y(Q(Ra)),
            M[19] || (M[19] = Te("优先显示原名", -1)),
            M[20] || (M[20] = _("i", null, null, -1))
          ], 8, Su),
          M[23] || (M[23] = _("p", null, "收藏墙缺少原名时显示收藏标题。", -1)),
          _("button", {
            id: "privacy",
            role: "switch",
            "aria-checked": C.value,
            onClick: oe
          }, [
            Y(Q(bi)),
            M[21] || (M[21] = Te("隐蔽模式", -1)),
            M[22] || (M[22] = _("i", null, null, -1))
          ], 8, Cu),
          M[24] || (M[24] = _("p", null, "隐藏收藏墙的封面和标题，详情仍可查看。", -1))
        ]),
        _("details", Mu, [
          M[31] || (M[31] = _("summary", null, "使用帮助 · GameVault 1.0", -1)),
          _("section", null, [
            _("div", $u, [
              M[25] || (M[25] = _("h3", null, "接入自己的 AI 助手", -1)),
              _("button", {
                disabled: !ee.value,
                onClick: se
              }, "复制 MCP 配置", 8, Eu)
            ]),
            M[29] || (M[29] = _("p", null, "让 Agent 查找作品、补充资料或整理分组。仅浏览收藏无需接入。", -1)),
            _("details", null, [
              M[26] || (M[26] = _("summary", null, "如何连接", -1)),
              M[27] || (M[27] = _("p", null, [
                Te("安装 Python 3.11 或更新版本，在 GameVault 目录运行 "),
                _("code", null, "python -m pip install -r requirements.txt"),
                Te("。将配置合并到支持 stdio 的客户端，必要时将 python 换成解释器绝对路径。")
              ], -1)),
              _("textarea", {
                readonly: "",
                "aria-label": "MCP 配置",
                value: ee.value,
                rows: "7"
              }, null, 8, Tu),
              M[28] || (M[28] = _("p", null, "只连接可信客户端。Agent 能读取和修改名片，资料可能发送给你选择的模型。", -1))
            ]),
            _("small", Au, re(R.value), 1),
            M[30] || (M[30] = _("details", null, [
              _("summary", null, "如何备份"),
              _("p", null, "关闭应用和 Agent 后，复制整个 GameVault 文件夹。游戏本体和存档需单独备份。")
            ], -1))
          ])
        ])
      ], 512)
    ], 64));
  }
});
xa(Ou).mount("#app");
