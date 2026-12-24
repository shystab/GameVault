// @__NO_SIDE_EFFECTS__
function Js(e) {
  const t = /* @__PURE__ */ Object.create(null);
  for (const n of e.split(",")) t[n] = 1;
  return (n) => n in t;
}
const _e = {}, Ut = [], ft = () => {
}, cl = () => !1, ss = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // uppercase letter
(e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), is = (e) => e.startsWith("onUpdate:"), Se = Object.assign, Xs = (e, t) => {
  const n = e.indexOf(t);
  n > -1 && e.splice(n, 1);
}, Io = Object.prototype.hasOwnProperty, fe = (e, t) => Io.call(e, t), ne = Array.isArray, Lt = (e) => nn(e) === "[object Map]", Qt = (e) => nn(e) === "[object Set]", hi = (e) => nn(e) === "[object Date]", ie = (e) => typeof e == "function", xe = (e) => typeof e == "string", dt = (e) => typeof e == "symbol", ve = (e) => e !== null && typeof e == "object", fl = (e) => (ve(e) || ie(e)) && ie(e.then) && ie(e.catch), dl = Object.prototype.toString, nn = (e) => dl.call(e), jo = (e) => nn(e).slice(8, -1), pl = (e) => nn(e) === "[object Object]", Zs = (e) => xe(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, dn = /* @__PURE__ */ Js(
  // the leading comma is intentional so empty string "" is also included
  ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
), Fo = 1e4, ls = (e) => {
  let t = /* @__PURE__ */ Object.create(null), n = 0;
  return ((s) => {
    const i = t[s];
    return i !== void 0 ? i : (++n > Fo && (t = /* @__PURE__ */ Object.create(null), n = 1), t[s] = e(s));
  });
}, Do = /-\w/g, He = /* @__PURE__ */ ls((e) => e.replace(Do, (t) => t.slice(1).toUpperCase())), No = /\B([A-Z])/g, Rt = /* @__PURE__ */ ls(
  (e) => e.replace(No, "-$1").toLowerCase()
), os = /* @__PURE__ */ ls((e) => e.charAt(0).toUpperCase() + e.slice(1)), ms = /* @__PURE__ */ ls((e) => e ? `on${os(e)}` : ""), ct = (e, t) => !Object.is(e, t), Bn = (e, ...t) => {
  for (let n = 0; n < e.length; n++)
    e[n](...t);
}, hl = (e, t, n, s = !1) => {
  Object.defineProperty(e, t, {
    configurable: !0,
    enumerable: !1,
    writable: s,
    value: n
  });
}, Qs = (e) => {
  const t = parseFloat(e);
  return isNaN(t) ? e : t;
}, Ho = (e) => {
  const t = xe(e) ? Number(e) : NaN;
  return isNaN(t) ? e : t;
};
let vi;
const rs = () => vi || (vi = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {});
function Ct(e) {
  if (ne(e)) {
    const t = {};
    for (let n = 0; n < e.length; n++) {
      const s = e[n], i = xe(s) ? Wo(s) : Ct(s);
      if (i)
        for (const l in i)
          t[l] = i[l];
    }
    return t;
  } else if (xe(e) || ve(e))
    return e;
}
const Vo = /;(?![^(]*\))/g, Bo = /:([^]+)/, Uo = /"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;
function Wo(e) {
  const t = {};
  return e.replace(Uo, (n) => n.startsWith("/*") ? "" : n).split(Vo).forEach((n) => {
    if (n) {
      const s = n.split(Bo);
      s.length > 1 && (t[s[0].trim()] = s[1].trim());
    }
  }), t;
}
function Ue(e) {
  let t = "";
  if (xe(e))
    t = e;
  else if (ne(e))
    for (let n = 0; n < e.length; n++) {
      const s = Ue(e[n]);
      s && (t += s + " ");
    }
  else if (ve(e))
    for (const n in e)
      e[n] && (t += n + " ");
  return t.trim();
}
const zo = "itemscope,allowfullscreen,disablepictureinpicture,disableremoteplayback,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly", qo = /* @__PURE__ */ Js(zo);
function vl(e) {
  return !!e || e === "";
}
function Ko(e, t, n) {
  if (e.length !== t.length) return !1;
  let s = !0;
  for (let i = 0; s && i < e.length; i++)
    s = sn(e[i], t[i], n);
  return s;
}
function gi(e, t, n) {
  if (e.size !== t.size) return !1;
  const s = Array.from(t), i = new Uint8Array(s.length);
  for (const l of e) {
    let o = -1;
    for (let r = 0; r < s.length; r++)
      if (!i[r] && sn(l, s[r], n)) {
        o = r;
        break;
      }
    if (o < 0) return !1;
    i[o] = 1;
  }
  return !0;
}
function Go(e, t, n) {
  let s = Lt(e), i = Lt(t);
  if (s || i || (s = Qt(e), i = Qt(t), s || i))
    return s && i ? gi(e, t, n) : !1;
  const l = Object.keys(e).length, o = Object.keys(t).length;
  if (l !== o)
    return !1;
  for (const r in e) {
    const a = fe(e, r), v = fe(t, r);
    if (a && !v || !a && v || !sn(e[r], t[r], n))
      return !1;
  }
  return yi(e) === yi(t);
}
function mi(e, t, n, s) {
  n || (n = [/* @__PURE__ */ new Map(), /* @__PURE__ */ new Map()]);
  const [i, l] = n;
  if (i.has(e) || l.has(t))
    return i.get(e) === t && l.get(t) === e;
  i.set(e, t), l.set(t, e);
  const o = s(e, t, n);
  return i.delete(e), l.delete(t), o;
}
function sn(e, t, n) {
  if (e === t) return !0;
  let s = hi(e), i = hi(t);
  return s || i ? s && i ? e.getTime() === t.getTime() : !1 : (s = dt(e), i = dt(t), s || i ? e === t : (s = ne(e), i = ne(t), s || i ? s && i ? mi(e, t, n, Ko) : !1 : (s = ve(e), i = ve(t), s || i ? !s || !i ? !1 : mi(e, t, n, Go) : String(e) === String(t))));
}
function gl(e, t) {
  return e.findIndex((n) => sn(n, t));
}
function yi(e) {
  return Object.getPrototypeOf(e) === null && e[Symbol.toPrimitive] == null && typeof e.toString != "function" && typeof e.valueOf != "function" ? nn(e) : String(e);
}
const ml = (e) => !!(e && e.__v_isRef === !0), X = (e) => xe(e) ? e : e == null ? "" : ne(e) || ve(e) && (e.toString === dl || !ie(e.toString)) ? ml(e) ? X(e.value) : JSON.stringify(e, yl, 2) : String(e), yl = (e, t) => ml(t) ? yl(e, t.value) : Lt(t) ? {
  [`Map(${t.size})`]: [...t.entries()].reduce(
    (n, [s, i], l) => (n[ys(s, l) + " =>"] = i, n),
    {}
  )
} : Qt(t) ? {
  [`Set(${t.size})`]: [...t.values()].map((n) => ys(n))
} : dt(t) ? ys(t) : ve(t) && !ne(t) && !pl(t) ? String(t) : t, ys = (e, t = "") => {
  var n;
  return (
    // Symbol.description in es2019+ so we need to cast here to pass
    // the lib: es2016 check
    dt(e) ? `Symbol(${(n = e.description) != null ? n : t})` : e
  );
};
let Me;
class bl {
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
function _l() {
  return Me;
}
function Yo(e, t = !1) {
  Me && (Me.active ? Me.cleanups.push(e) : e());
}
let we;
const bs = /* @__PURE__ */ new WeakSet();
class wl {
  constructor(t) {
    this.fn = t, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, Me && (Me.active ? Me.effects.push(this) : this.flags &= -2);
  }
  pause() {
    this.flags |= 64;
  }
  resume() {
    this.flags & 64 && (this.flags &= -65, bs.has(this) && (bs.delete(this), this.trigger()));
  }
  /**
   * @internal
   */
  notify() {
    this.flags & 2 && !(this.flags & 32) || this.flags & 8 || kl(this);
  }
  run() {
    if (!(this.flags & 1))
      return this.fn();
    this.flags |= 2, bi(this), Cl(this);
    const t = we, n = tt;
    we = this, tt = !0;
    try {
      return this.fn();
    } finally {
      Sl(this), we = t, tt = n, this.flags &= -3;
    }
  }
  stop() {
    if (this.flags & 1) {
      for (let t = this.deps; t; t = t.nextDep)
        ni(t);
      this.deps = this.depsTail = void 0, bi(this), this.onStop && this.onStop(), this.flags &= -2;
    }
  }
  trigger() {
    this.flags & 64 ? bs.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
  }
  /**
   * @internal
   */
  runIfDirty() {
    Is(this) && this.run();
  }
  get dirty() {
    return Is(this);
  }
}
let xl = 0, pn, hn;
function kl(e, t = !1) {
  if (e.flags |= 8, t) {
    e.next = hn, hn = e;
    return;
  }
  e.next = pn, pn = e;
}
function ei() {
  xl++;
}
function ti() {
  if (--xl > 0)
    return;
  if (hn) {
    let t = hn;
    for (hn = void 0; t; ) {
      const n = t.next;
      t.next = void 0, t.flags &= -9, t = n;
    }
  }
  let e;
  for (; pn; ) {
    let t = pn;
    for (pn = void 0; t; ) {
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
function Cl(e) {
  for (let t = e.deps; t; t = t.nextDep)
    t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function Sl(e) {
  let t, n = e.depsTail, s = n;
  for (; s; ) {
    const i = s.prevDep;
    s.version === -1 ? (s === n && (n = i), ni(s), Jo(s)) : t = s, s.dep.activeLink = s.prevActiveLink, s.prevActiveLink = void 0, s = i;
  }
  e.deps = t, e.depsTail = n;
}
function Is(e) {
  for (let t = e.deps; t; t = t.nextDep)
    if (t.dep.version !== t.version || t.dep.computed && ($l(t.dep.computed) || t.dep.version !== t.version))
      return !0;
  return !!e._dirty;
}
function $l(e) {
  if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === wn) || (e.globalVersion = wn, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !Is(e))))
    return;
  e.flags |= 2;
  const t = e.dep, n = we, s = tt;
  we = e, tt = !0;
  try {
    Cl(e);
    const i = e.fn(e._value);
    (t.version === 0 || ct(i, e._value)) && (e.flags |= 128, e._value = i, t.version++);
  } catch (i) {
    throw t.version++, i;
  } finally {
    we = n, tt = s, Sl(e), e.flags &= -3;
  }
}
function ni(e, t = !1) {
  const { dep: n, prevSub: s, nextSub: i } = e;
  if (s && (s.nextSub = i, e.prevSub = void 0), i && (i.prevSub = s, e.nextSub = void 0), n.subs === e && (n.subs = s, !s && n.computed)) {
    n.computed.flags &= -5;
    for (let l = n.computed.deps; l; l = l.nextDep)
      ni(l, !0);
  }
  !t && !--n.sc && n.map && n.map.delete(n.key);
}
function Jo(e) {
  const { prevDep: t, nextDep: n } = e;
  t && (t.nextDep = n, e.prevDep = void 0), n && (n.prevDep = t, e.nextDep = void 0);
}
let tt = !0;
const Ml = [];
function pt() {
  Ml.push(tt), tt = !1;
}
function ht() {
  const e = Ml.pop();
  tt = e === void 0 ? !0 : e;
}
function bi(e) {
  const { cleanup: t } = e;
  if (e.cleanup = void 0, t) {
    const n = we;
    we = void 0;
    try {
      t();
    } finally {
      we = n;
    }
  }
}
let wn = 0;
class Xo {
  constructor(t, n) {
    this.sub = t, this.dep = n, this.version = n.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
  }
}
class si {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t) {
    this.computed = t, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
  }
  track(t) {
    if (!we || !tt || we === this.computed)
      return;
    let n = this.activeLink;
    if (n === void 0 || n.sub !== we)
      n = this.activeLink = new Xo(we, this), we.deps ? (n.prevDep = we.depsTail, we.depsTail.nextDep = n, we.depsTail = n) : we.deps = we.depsTail = n, Tl(n);
    else if (n.version === -1 && (n.version = this.version, n.nextDep)) {
      const s = n.nextDep;
      s.prevDep = n.prevDep, n.prevDep && (n.prevDep.nextDep = s), n.prevDep = we.depsTail, n.nextDep = void 0, we.depsTail.nextDep = n, we.depsTail = n, we.deps === n && (we.deps = s);
    }
    return n;
  }
  trigger(t) {
    this.version++, wn++, this.notify(t);
  }
  notify(t) {
    ei();
    try {
      for (let n = this.subs; n; n = n.prevSub)
        n.sub.notify() && n.sub.dep.notify();
    } finally {
      ti();
    }
  }
}
function Tl(e) {
  if (e.dep.sc++, e.sub.flags & 4) {
    const t = e.dep.computed;
    if (t && !e.dep.subs) {
      t.flags |= 20;
      for (let s = t.deps; s; s = s.nextDep)
        Tl(s);
    }
    const n = e.dep.subs;
    n !== e && (e.prevSub = n, n && (n.nextSub = e)), e.dep.subs = e;
  }
}
const js = /* @__PURE__ */ new WeakMap(), zt = /* @__PURE__ */ Symbol(
  ""
), Fs = /* @__PURE__ */ Symbol(
  ""
), en = /* @__PURE__ */ Symbol(
  ""
);
function Re(e, t, n) {
  if (tt && we) {
    let s = js.get(e);
    s || js.set(e, s = /* @__PURE__ */ new Map());
    let i = s.get(n);
    i || (s.set(n, i = new si()), i.map = s, i.key = n), i.track();
  }
}
function xt(e, t, n, s, i, l) {
  const o = js.get(e);
  if (!o) {
    wn++;
    return;
  }
  const r = (a) => {
    a && a.trigger();
  };
  if (ei(), t === "clear")
    o.forEach(r);
  else {
    const a = ne(e), v = a && Zs(n);
    if (a && n === "length") {
      const d = Number(s);
      o.forEach((g, _) => {
        (_ === "length" || _ === en || !dt(_) && _ >= d) && r(g);
      });
    } else
      switch ((n !== void 0 || o.has(void 0)) && r(o.get(n)), v && r(o.get(en)), t) {
        case "add":
          a ? v && r(o.get("length")) : (r(o.get(zt)), Lt(e) && r(o.get(Fs)));
          break;
        case "delete":
          a || (r(o.get(zt)), Lt(e) && r(o.get(Fs)));
          break;
        case "set":
          Lt(e) && r(o.get(zt));
          break;
      }
  }
  ti();
}
function Gt(e) {
  const t = /* @__PURE__ */ ce(e);
  return t === e || (Re(t, "iterate", en), /* @__PURE__ */ qe(e)) ? t : /* @__PURE__ */ nt(e) ? /* @__PURE__ */ St(e) ? t.map((n) => Pt(Ke(n))) : t.map(Pt) : t.map(Ke);
}
function as(e) {
  return Re(e = /* @__PURE__ */ ce(e), "iterate", en), e;
}
const Zo = (e) => Pt(Ke(e));
function wt(e) {
  return /* @__PURE__ */ nt(e) ? /* @__PURE__ */ St(e) ? Zo : Pt : Ke;
}
const Qo = {
  __proto__: null,
  [Symbol.iterator]() {
    return _s(this, Symbol.iterator, wt(this));
  },
  concat(...e) {
    return Gt(this).concat(
      ...e.map((t) => ne(t) ? Gt(t) : t)
    );
  },
  entries() {
    const e = wt(this);
    return _s(this, "entries", (t) => (t[1] = e(t[1]), t));
  },
  every(e, t) {
    return yt(this, "every", e, t, void 0, arguments);
  },
  filter(e, t) {
    return yt(
      this,
      "filter",
      e,
      t,
      (n) => n.map(wt(this)),
      arguments
    );
  },
  find(e, t) {
    return yt(
      this,
      "find",
      e,
      t,
      // only the found item is wrapped, so read the flags only then
      (n) => wt(this)(n),
      arguments
    );
  },
  findIndex(e, t) {
    return yt(this, "findIndex", e, t, void 0, arguments);
  },
  findLast(e, t) {
    return yt(
      this,
      "findLast",
      e,
      t,
      // only the found item is wrapped, so read the flags only then
      (n) => wt(this)(n),
      arguments
    );
  },
  findLastIndex(e, t) {
    return yt(this, "findLastIndex", e, t, void 0, arguments);
  },
  // flat, flatMap could benefit from ARRAY_ITERATE but are not straight-forward to implement
  forEach(e, t) {
    return yt(this, "forEach", e, t, void 0, arguments);
  },
  includes(...e) {
    return ws(this, "includes", e);
  },
  indexOf(...e) {
    return ws(this, "indexOf", e);
  },
  join(e) {
    return Gt(this).join(e);
  },
  // keys() iterator only reads `length`, no optimization required
  lastIndexOf(...e) {
    return ws(this, "lastIndexOf", e);
  },
  map(e, t) {
    return yt(this, "map", e, t, void 0, arguments);
  },
  pop() {
    return ln(this, "pop");
  },
  push(...e) {
    return ln(this, "push", e);
  },
  reduce(e, ...t) {
    return wi(this, "reduce", e, t);
  },
  reduceRight(e, ...t) {
    return wi(this, "reduceRight", e, t);
  },
  shift() {
    return ln(this, "shift");
  },
  // slice could use ARRAY_ITERATE but also seems to beg for range tracking
  some(e, t) {
    return yt(this, "some", e, t, void 0, arguments);
  },
  splice(...e) {
    return ln(this, "splice", e);
  },
  toReversed() {
    return Gt(this).toReversed();
  },
  toSorted(e) {
    return Gt(this).toSorted(e);
  },
  toSpliced(...e) {
    return Gt(this).toSpliced(...e);
  },
  unshift(...e) {
    return ln(this, "unshift", e);
  },
  values() {
    return _s(this, "values", wt(this));
  }
};
function _s(e, t, n) {
  const s = as(e), i = s[t], l = i.call(s);
  if (s !== e && !/* @__PURE__ */ qe(e)) {
    if (l[Symbol.toStringTag] === "Array Iterator") {
      const o = Object.create(Object.getPrototypeOf(l));
      return o.next = () => _i(l.next(), n), i !== El[t] && Object.defineProperties(o, {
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
    l._next = l.next, l.next = () => _i(l._next(), n);
  }
  return l;
}
function _i(e, t) {
  return e.done || (e.value = t(e.value)), e;
}
const El = Array.prototype;
function yt(e, t, n, s, i, l) {
  const o = as(e), r = o !== e && !/* @__PURE__ */ qe(e), a = o[t];
  if (a !== El[t]) {
    const g = a.apply(e, l);
    return r ? Ke(g) : g;
  }
  let v = n;
  if (o !== e)
    if (r) {
      const g = wt(e);
      v = function(_, P) {
        return n.call(this, g(_), P, e);
      };
    } else n.length > 2 && (v = function(g, _) {
      return n.call(this, g, _, e);
    });
  const d = a.call(o, v, s);
  return r && i ? i(d) : d;
}
function wi(e, t, n, s) {
  const i = as(e), l = i !== e && !/* @__PURE__ */ qe(e);
  let o = n, r = !1;
  if (i !== e)
    if (l) {
      const v = wt(e);
      r = s.length === 0, o = function(d, g, _) {
        return r && (r = !1, d = v(d)), n.call(this, d, v(g), _, e);
      };
    } else n.length > 3 && (o = function(v, d, g) {
      return n.call(this, v, d, g, e);
    });
  const a = i[t](o, ...s);
  return r ? wt(e)(a) : a;
}
function ws(e, t, n) {
  const s = /* @__PURE__ */ ce(e);
  Re(s, "iterate", en);
  const i = s[t](...n);
  return (i === -1 || i === !1) && /* @__PURE__ */ oi(n[0]) ? (n[0] = /* @__PURE__ */ ce(n[0]), s[t](...n)) : i;
}
function ln(e, t, n = []) {
  pt(), ei();
  const s = (/* @__PURE__ */ ce(e))[t].apply(e, n);
  return ti(), ht(), s;
}
const er = /* @__PURE__ */ Js("__proto__,__v_isRef,__isVue"), Al = /* @__PURE__ */ new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(dt)
);
function tr(e) {
  dt(e) || (e = String(e));
  const t = /* @__PURE__ */ ce(this);
  return Re(t, "has", e), t.hasOwnProperty(e);
}
class Ll {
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
      return s === (i ? l ? fr : Il : l ? Rl : Ol).get(t) || // receiver is not the reactive proxy, but has the same prototype
      // this means the receiver is a user proxy of the reactive proxy
      Object.getPrototypeOf(t) === Object.getPrototypeOf(s) ? t : void 0;
    const o = ne(t);
    if (!i) {
      let a;
      if (o && (a = Qo[n]))
        return a;
      if (n === "hasOwnProperty")
        return tr;
    }
    const r = Reflect.get(
      t,
      n,
      // if this is a proxy wrapping a ref, return methods using the raw ref
      // as receiver so that we don't have to call `toRaw` on the ref in all
      // its class methods
      /* @__PURE__ */ Le(t) ? t : s
    );
    if ((dt(n) ? Al.has(n) : er(n)) || (i || Re(t, "get", n), l))
      return r;
    if (/* @__PURE__ */ Le(r)) {
      const a = o && Zs(n) ? r : r.value;
      return i && ve(a) ? /* @__PURE__ */ Ns(a) : a;
    }
    return ve(r) ? i ? /* @__PURE__ */ Ns(r) : /* @__PURE__ */ us(r) : r;
  }
}
class Pl extends Ll {
  constructor(t = !1) {
    super(!1, t);
  }
  set(t, n, s, i) {
    let l = t[n];
    const o = ne(t) && Zs(n);
    if (!this._isShallow) {
      const v = /* @__PURE__ */ nt(l);
      if (!/* @__PURE__ */ qe(s) && !/* @__PURE__ */ nt(s) && (l = /* @__PURE__ */ ce(l), s = /* @__PURE__ */ ce(s)), !o && /* @__PURE__ */ Le(l) && !/* @__PURE__ */ Le(s))
        return v || (l.value = s), !0;
    }
    const r = o ? Number(n) < t.length : fe(t, n), a = Reflect.set(
      t,
      n,
      s,
      /* @__PURE__ */ Le(t) ? t : i
    );
    return t === /* @__PURE__ */ ce(i) && a && (r ? ct(s, l) && xt(t, "set", n, s) : xt(t, "add", n, s)), a;
  }
  deleteProperty(t, n) {
    const s = fe(t, n);
    t[n];
    const i = Reflect.deleteProperty(t, n);
    return i && s && xt(t, "delete", n, void 0), i;
  }
  has(t, n) {
    const s = Reflect.has(t, n);
    return (!dt(n) || !Al.has(n)) && Re(t, "has", n), s;
  }
  ownKeys(t) {
    return Re(
      t,
      "iterate",
      ne(t) ? "length" : zt
    ), Reflect.ownKeys(t);
  }
}
class nr extends Ll {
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
const sr = /* @__PURE__ */ new Pl(), ir = /* @__PURE__ */ new nr(), lr = /* @__PURE__ */ new Pl(!0);
const Ds = (e) => e, Rn = (e) => Reflect.getPrototypeOf(e);
function or(e, t, n) {
  return function(...s) {
    const i = this.__v_raw, l = /* @__PURE__ */ ce(i), o = Lt(l), r = e === "entries" || e === Symbol.iterator && o, a = e === "keys" && o, v = i[e](...s), d = n ? Ds : t ? Pt : Ke;
    return !t && Re(
      l,
      "iterate",
      a ? Fs : zt
    ), Se(
      // inheriting all iterator properties
      Object.create(v),
      {
        // iterator protocol
        next() {
          const { value: g, done: _ } = v.next();
          return _ ? { value: g, done: _ } : {
            value: r ? [d(g[0]), d(g[1])] : d(g),
            done: _
          };
        }
      }
    );
  };
}
function In(e) {
  return function(...t) {
    return e === "delete" ? !1 : e === "clear" ? void 0 : this;
  };
}
function rr(e, t) {
  const n = {
    get(i) {
      const l = this.__v_raw, o = /* @__PURE__ */ ce(l), r = /* @__PURE__ */ ce(i);
      e || (ct(i, r) && Re(o, "get", i), Re(o, "get", r));
      const { has: a } = Rn(o), v = t ? Ds : e ? Pt : Ke;
      if (a.call(o, i))
        return v(l.get(i));
      if (a.call(o, r))
        return v(l.get(r));
      l !== o && l.get(i);
    },
    get size() {
      const i = this.__v_raw;
      return !e && Re(/* @__PURE__ */ ce(i), "iterate", zt), i.size;
    },
    has(i) {
      const l = this.__v_raw, o = /* @__PURE__ */ ce(l), r = /* @__PURE__ */ ce(i);
      return e || (ct(i, r) && Re(o, "has", i), Re(o, "has", r)), i === r ? l.has(i) : l.has(i) || l.has(r);
    },
    forEach(i, l) {
      const o = this, r = o.__v_raw, a = /* @__PURE__ */ ce(r), v = t ? Ds : e ? Pt : Ke;
      return !e && Re(a, "iterate", zt), r.forEach((d, g) => i.call(l, v(d), v(g), o));
    }
  };
  return Se(
    n,
    e ? {
      add: In("add"),
      set: In("set"),
      delete: In("delete"),
      clear: In("clear")
    } : {
      add(i) {
        const l = /* @__PURE__ */ ce(this), o = Rn(l), r = /* @__PURE__ */ ce(i), a = !t && !/* @__PURE__ */ qe(i) && !/* @__PURE__ */ nt(i) ? r : i;
        return o.has.call(l, a) || ct(i, a) && o.has.call(l, i) || ct(r, a) && o.has.call(l, r) || (l.add(a), xt(l, "add", a, a)), this;
      },
      set(i, l) {
        !t && !/* @__PURE__ */ qe(l) && !/* @__PURE__ */ nt(l) && (l = /* @__PURE__ */ ce(l));
        const o = /* @__PURE__ */ ce(this), { has: r, get: a } = Rn(o);
        let v = r.call(o, i);
        v || (i = /* @__PURE__ */ ce(i), v = r.call(o, i));
        const d = a.call(o, i);
        return o.set(i, l), v ? ct(l, d) && xt(o, "set", i, l) : xt(o, "add", i, l), this;
      },
      delete(i) {
        const l = /* @__PURE__ */ ce(this), { has: o, get: r } = Rn(l);
        let a = o.call(l, i);
        a || (i = /* @__PURE__ */ ce(i), a = o.call(l, i)), r && r.call(l, i);
        const v = l.delete(i);
        return a && xt(l, "delete", i, void 0), v;
      },
      clear() {
        const i = /* @__PURE__ */ ce(this), l = i.size !== 0, o = i.clear();
        return l && xt(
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
    n[i] = or(i, e, t);
  }), n;
}
function ii(e, t) {
  const n = rr(e, t);
  return (s, i, l) => i === "__v_isReactive" ? !e : i === "__v_isReadonly" ? e : i === "__v_isShallow" ? t : i === "__v_raw" ? s : Reflect.get(
    fe(n, i) && i in s ? n : s,
    i,
    l
  );
}
const ar = {
  get: /* @__PURE__ */ ii(!1, !1)
}, ur = {
  get: /* @__PURE__ */ ii(!1, !0)
}, cr = {
  get: /* @__PURE__ */ ii(!0, !1)
};
const Ol = /* @__PURE__ */ new WeakMap(), Rl = /* @__PURE__ */ new WeakMap(), Il = /* @__PURE__ */ new WeakMap(), fr = /* @__PURE__ */ new WeakMap();
function dr(e) {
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
function us(e) {
  return /* @__PURE__ */ nt(e) ? e : li(
    e,
    !1,
    sr,
    ar,
    Ol
  );
}
// @__NO_SIDE_EFFECTS__
function pr(e) {
  return li(
    e,
    !1,
    lr,
    ur,
    Rl
  );
}
// @__NO_SIDE_EFFECTS__
function Ns(e) {
  return li(
    e,
    !0,
    ir,
    cr,
    Il
  );
}
function li(e, t, n, s, i) {
  if (!ve(e) || e.__v_raw && !(t && e.__v_isReactive) || e.__v_skip || !Object.isExtensible(e))
    return e;
  const l = i.get(e);
  if (l)
    return l;
  const o = dr(jo(e));
  if (o === 0)
    return e;
  const r = new Proxy(
    e,
    o === 2 ? s : n
  );
  return i.set(e, r), r;
}
// @__NO_SIDE_EFFECTS__
function St(e) {
  return /* @__PURE__ */ nt(e) ? /* @__PURE__ */ St(e.__v_raw) : !!(e && e.__v_isReactive);
}
// @__NO_SIDE_EFFECTS__
function nt(e) {
  return !!(e && e.__v_isReadonly);
}
// @__NO_SIDE_EFFECTS__
function qe(e) {
  return !!(e && e.__v_isShallow);
}
// @__NO_SIDE_EFFECTS__
function oi(e) {
  return e ? !!e.__v_raw : !1;
}
// @__NO_SIDE_EFFECTS__
function ce(e) {
  const t = e && e.__v_raw;
  return t ? /* @__PURE__ */ ce(t) : e;
}
function hr(e) {
  return !fe(e, "__v_skip") && Object.isExtensible(e) && hl(e, "__v_skip", !0), e;
}
const Ke = (e) => ve(e) ? /* @__PURE__ */ us(e) : e, Pt = (e) => ve(e) ? /* @__PURE__ */ Ns(e) : e;
// @__NO_SIDE_EFFECTS__
function Le(e) {
  return e ? e.__v_isRef === !0 : !1;
}
// @__NO_SIDE_EFFECTS__
function ee(e) {
  return jl(e, !1);
}
// @__NO_SIDE_EFFECTS__
function Jt(e) {
  return jl(e, !0);
}
function jl(e, t) {
  return /* @__PURE__ */ Le(e) ? e : new vr(e, t);
}
class vr {
  constructor(t, n) {
    this.dep = new si(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = n ? t : /* @__PURE__ */ ce(t), this._value = n ? t : Ke(t), this.__v_isShallow = n;
  }
  get value() {
    return this.dep.track(), this._value;
  }
  set value(t) {
    const n = this._rawValue, s = this.__v_isShallow || /* @__PURE__ */ qe(t) || /* @__PURE__ */ nt(t);
    t = s ? t : /* @__PURE__ */ ce(t), ct(t, n) && (this._rawValue = t, this._value = s ? t : Ke(t), this.dep.trigger());
  }
}
function te(e) {
  return /* @__PURE__ */ Le(e) ? e.value : e;
}
const gr = {
  get: (e, t, n) => t === "__v_raw" ? e : te(Reflect.get(e, t, n)),
  set: (e, t, n, s) => {
    const i = e[t];
    return /* @__PURE__ */ Le(i) && !/* @__PURE__ */ Le(n) ? (i.value = n, !0) : Reflect.set(e, t, n, s);
  }
};
function Fl(e) {
  return /* @__PURE__ */ St(e) ? e : new Proxy(e, gr);
}
class mr {
  constructor(t, n, s) {
    this.fn = t, this.setter = n, this._value = void 0, this.dep = new si(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = wn - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !n, this.isSSR = s;
  }
  /**
   * @internal
   */
  notify() {
    if (this.flags |= 16, !(this.flags & 8) && // avoid infinite self recursion
    we !== this)
      return kl(this, !0), !0;
  }
  get value() {
    const t = this.dep.track();
    return $l(this), t && (t.version = this.dep.version), this._value;
  }
  set value(t) {
    this.setter && this.setter(t);
  }
}
// @__NO_SIDE_EFFECTS__
function yr(e, t, n = !1) {
  let s, i;
  return ie(e) ? s = e : (s = e.get, i = e.set), new mr(s, i, n);
}
const jn = {}, zn = /* @__PURE__ */ new WeakMap();
let Ht;
function br(e, t = !1, n = Ht) {
  if (n) {
    let s = zn.get(n);
    s || zn.set(n, s = []), s.push(e);
  }
}
function _r(e, t, n = _e) {
  const { immediate: s, deep: i, once: l, scheduler: o, augmentJob: r, call: a, onStop: v } = n, d = (A) => i ? A : /* @__PURE__ */ qe(A) || i === !1 || i === 0 ? ot(A, 1) : ot(A);
  let g, _, P, T, R = !1, j = !1;
  if (/* @__PURE__ */ Le(e) ? (_ = () => e.value, R = /* @__PURE__ */ qe(e)) : /* @__PURE__ */ St(e) ? (_ = () => d(e), R = !0) : ne(e) ? (j = !0, R = e.some((A) => /* @__PURE__ */ St(A) || /* @__PURE__ */ qe(A)), _ = () => e.map((A) => {
    if (/* @__PURE__ */ Le(A))
      return A.value;
    if (/* @__PURE__ */ St(A))
      return d(A);
    if (ie(A))
      return a ? a(A, 2) : A();
  })) : ie(e) ? t ? _ = a ? () => a(e, 2) : e : _ = () => {
    if (P) {
      pt();
      try {
        P();
      } finally {
        ht();
      }
    }
    const A = Ht;
    Ht = g;
    try {
      return a ? a(e, 3, [T]) : e(T);
    } finally {
      Ht = A;
    }
  } : _ = ft, t && i) {
    const A = _, V = i === !0 ? 1 / 0 : i;
    _ = () => ot(A(), j ? V + 1 : V);
  }
  const q = _l(), F = () => {
    g.stop(), q && q.active && Xs(q.effects, g);
  };
  let G = !1;
  if (l && t) {
    const A = t;
    t = (...V) => {
      G = !0;
      try {
        return A(...V);
      } finally {
        F();
      }
    };
  }
  let M = j ? new Array(e.length).fill(jn) : jn;
  const K = (A) => {
    if (!(G || !(g.flags & 1) || !g.dirty && !A))
      if (t) {
        const V = g.run();
        if (A || i || R || (j ? V.some((W, I) => ct(W, M[I])) : ct(V, M))) {
          const W = Ht;
          pt();
          try {
            P && P(), Ht = g;
            const I = [
              V,
              // pass undefined as the old value when it's changed for the first time
              M === jn ? void 0 : j && M[0] === jn ? [] : M,
              T
            ];
            M = V, a ? a(t, 3, I) : (
              // @ts-expect-error
              t(...I)
            );
          } finally {
            Ht = W, ht();
          }
        }
      } else
        g.run();
  };
  return r && r(K), g = new wl(_), g.scheduler = o ? () => o(K, !1) : K, T = (A) => br(A, !1, g), P = g.onStop = () => {
    const A = zn.get(g);
    if (A) {
      if (a)
        a(A, 4);
      else
        for (const V of A) V();
      zn.delete(g);
    }
  }, v && (g.onStop = () => {
    P(), v();
  }), t ? s ? K(!0) : M = g.run() : o ? o(K.bind(null, !0), !0) : g.run(), F.pause = g.pause.bind(g), F.resume = g.resume.bind(g), F.stop = F, F;
}
function ot(e, t = 1 / 0, n) {
  if (t <= 0 || !ve(e) || e.__v_skip || (n = n || /* @__PURE__ */ new Map(), (n.get(e) || 0) >= t))
    return e;
  if (n.set(e, t), t--, /* @__PURE__ */ Le(e))
    ot(e.value, t, n);
  else if (ne(e))
    if (/* @__PURE__ */ St(e) && !/* @__PURE__ */ nt(e) && !/* @__PURE__ */ qe(e)) {
      const s = /* @__PURE__ */ ce(e);
      Re(s, "iterate", en);
      for (let i = 0; i < s.length; i++) {
        const l = s[i];
        ot(/* @__PURE__ */ Le(l) ? l : Ke(l), t, n);
      }
    } else
      for (let s = 0; s < e.length; s++)
        ot(e[s], t, n);
  else if (Qt(e) || Lt(e))
    e.forEach((s) => {
      ot(s, t, n);
    });
  else if (pl(e)) {
    for (const i in e)
      ot(e[i], t, n);
    const s = /* @__PURE__ */ ce(e);
    for (const i of Object.getOwnPropertySymbols(s))
      Object.prototype.propertyIsEnumerable.call(s, i) && ot(e[i], t, n);
  }
  return e;
}
function Ln(e, t, n, s) {
  try {
    return s ? e(...s) : e();
  } catch (i) {
    cs(i, t, n);
  }
}
function Je(e, t, n, s) {
  if (ie(e)) {
    const i = Ln(e, t, n, s);
    return i && fl(i) && i.catch((l) => {
      cs(l, t, n, void 0, !0);
    }), i;
  }
  if (ne(e)) {
    const i = [];
    for (let l = 0; l < e.length; l++)
      i.push(Je(e[l], t, n, s));
    return i;
  }
}
function cs(e, t, n, s = !0, i = !1) {
  const l = t ? t.vnode : null, { errorHandler: o, throwUnhandledErrorInProduction: r } = t && t.appContext.config || _e;
  if (t) {
    let a = t.parent;
    const v = t.proxy, d = `https://vuejs.org/error-reference/#runtime-${n}`;
    for (; a; ) {
      const g = a.ec;
      if (g && !a.isUnmounted && // Async failures may outlive stopped scopes whose unmount effects
      // are deferred or discarded by Suspense.
      (!i || a.scope.active)) {
        for (let _ = 0; _ < g.length; _++)
          if (g[_](e, v, d) === !1)
            return;
      }
      a = a.parent;
    }
    if (o) {
      pt(), Ln(o, null, 10, [
        e,
        v,
        d
      ]), ht();
      return;
    }
  }
  wr(e, n, l, s, r);
}
function wr(e, t, n, s = !0, i = !1) {
  if (i)
    throw e;
  console.error(e);
}
const Ne = [];
let Qe = -1;
const rt = [];
let Et = null, Xt = 0;
const Dl = /* @__PURE__ */ Promise.resolve();
let qn = null;
function xn(e) {
  const t = qn || Dl;
  return e ? t.then(this ? e.bind(this) : e) : t;
}
function xr(e) {
  let t = Qe + 1, n = Ne.length;
  for (; t < n; ) {
    const s = t + n >>> 1, i = Ne[s], l = kn(i);
    l < e || l === e && i.flags & 2 ? t = s + 1 : n = s;
  }
  return t;
}
function fs(e) {
  if (!(e.flags & 1)) {
    const t = kn(e), n = Ne[Ne.length - 1];
    !n || // fast path when the job id is larger than the tail
    !(e.flags & 2) && t >= kn(n) ? Ne.push(e) : Ne.splice(xr(t), 0, e), e.flags |= 1, Nl();
  }
}
function Nl() {
  qn || (qn = Dl.then(Bl));
}
function kr(e) {
  if (!ne(e))
    Et && e.id === -1 ? Et.splice(Xt + 1, 0, e) : e.flags & 1 || (rt.push(e), e.flags |= 1);
  else
    for (let t = 0; t < e.length; t++)
      rt.push(e[t]);
  Nl();
}
function Hl(e, t, n, s = Qe + 1) {
  for (; s < Ne.length; s++) {
    const i = Ne[s];
    if (i && i.flags & 2) {
      if (e && i.id !== e.uid || t !== void 0 && !(i.id >= t))
        continue;
      Ne.splice(s, 1), s = e ? s - 1 : Qe, i.flags & 4 && (i.flags &= -2), i(), i.flags & 4 || (i.flags &= -2);
    }
  }
}
function Vl(e, t, n = 0) {
  if (rt.length) {
    let s = rt, i = 0;
    if (t) {
      s = [];
      for (let o = 0; o < rt.length; o++) {
        const r = rt[o];
        (r.i !== void 0 ? !r.i || r.i.uid < n : t.has(r)) ? rt[i++] = r : s.push(r);
      }
    }
    const l = [...new Set(s)].sort((o, r) => kn(o) - kn(r));
    if (rt.length = i, Et) {
      for (let o = 0; o < l.length; o++)
        Et.push(l[o]);
      return;
    }
    for (Et = l, Xt = 0; Xt < Et.length; Xt++) {
      const o = Et[Xt];
      o.flags & 4 && (o.flags &= -2), o.flags & 8 || o(), o.flags &= -2;
    }
    Et = null, Xt = 0;
  }
}
let xs = !1;
function Cr(e, t) {
  if (xs) {
    e();
    return;
  }
  const n = t === void 0 ? void 0 : new Set(rt);
  e(), xs = !0;
  try {
    Hl(void 0, t), Vl(void 0, n, t);
  } finally {
    xs = !1;
  }
}
const kn = (e) => e.id == null ? e.flags & 2 ? -1 : 1 / 0 : e.id;
function Bl(e) {
  try {
    for (Qe = 0; Qe < Ne.length; Qe++) {
      const t = Ne[Qe];
      t && !(t.flags & 8) && (t.flags & 4 && (t.flags &= -2), Ln(
        t,
        t.i,
        t.i ? 15 : 14
      ), t.flags & 4 || (t.flags &= -2));
    }
  } finally {
    for (; Qe < Ne.length; Qe++) {
      const t = Ne[Qe];
      t && (t.flags &= -2);
    }
    Qe = -1, Ne.length = 0, Vl(), qn = null, (Ne.length || rt.length) && Bl();
  }
}
let We = null, Ul = null;
function Kn(e) {
  const t = We;
  return We = e, Ul = e && e.type.__scopeId || null, t;
}
function Hs(e, t = We, n) {
  if (!t || e._n)
    return e;
  const s = (...i) => {
    s._d && Xn(-1);
    const l = Kn(t), o = Kt.length;
    let r;
    try {
      r = e(...i);
    } finally {
      for (let a = Kt.length; a > o; a--) mo();
      Kn(l), s._d && Xn(1);
    }
    return r;
  };
  return s._n = !0, s._c = !0, s._d = !0, s;
}
function Tt(e, t) {
  if (We === null)
    return e;
  const n = gs(We), s = e.dirs || (e.dirs = []);
  for (let i = 0; i < t.length; i++) {
    const l = t[i];
    let o = l[0];
    const r = l[1], a = l[2], v = l[3] === void 0 ? _e : l[3];
    o && (ie(o) && (o = {
      mounted: o,
      updated: o
    }), o.deep && ot(r), s.push({
      dir: o,
      instance: n,
      value: r,
      oldValue: void 0,
      arg: a,
      modifiers: v
    }));
  }
  return e;
}
function It(e, t, n, s) {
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
    o ? a.oldValue = o[r].value : s === "mounted" && a.oldValue !== void 0 && (a = Se({}, a, { oldValue: void 0 }));
    let v = a.dir[s];
    v && (pt(), Je(v, n, 8, [
      e.el,
      a,
      i,
      t
    ]), ht());
  }
}
function Sr(e, t) {
  if (Ie) {
    let n = Ie.provides;
    const s = Ie.parent && Ie.parent.provides;
    s === n && (n = Ie.provides = Object.create(s)), n[e] = t;
  }
}
function Un(e, t, n = !1) {
  const s = wo();
  if (s || Zt) {
    let i = Zt ? Zt._context.provides : s ? s.parent == null || s.ce ? s.vnode.appContext && s.vnode.appContext.provides : s.parent.provides : void 0;
    if (i && e in i)
      return i[e];
    if (arguments.length > 1)
      return n && ie(t) ? t.call(s && s.proxy) : t;
  }
}
const $r = /* @__PURE__ */ Symbol.for("v-scx"), Mr = () => Un($r);
function vn(e, t, n) {
  return Wl(e, t, n);
}
function Wl(e, t, n = _e) {
  const { immediate: s, deep: i, flush: l, once: o } = n, r = Se({}, n), a = t && s || !t && l !== "post";
  let v;
  if (En) {
    if (l === "sync") {
      const T = Mr();
      v = T.__watcherHandles || (T.__watcherHandles = []);
    } else if (!a) {
      const T = () => {
      };
      return T.stop = ft, T.resume = ft, T.pause = ft, T;
    }
  }
  let d = Ie, g;
  if (d && _l() !== d.scope)
    if (d.scope.active) {
      const T = d.scope.run(() => new bl());
      T.run(
        () => Yo(
          () => (
            // deferred: the watchers this unmount stops still report to the owner
            Promise.resolve().then(() => {
              d = null, g && (g.i = null);
            })
          )
        )
      ), r.onStop = () => T.stop();
    } else
      d = null;
  r.call = (T, R, j) => Je(T, d, R, j);
  let _ = !1;
  l === "post" ? r.scheduler = (T) => {
    T.i = d, De(T, d && d.suspense);
  } : l !== "sync" && (_ = !0, r.scheduler = (T, R) => {
    R ? T() : fs(T);
  }), r.augmentJob = (T) => {
    g = T, t && (T.flags |= 4), _ && (T.flags |= 2, d && (T.id = d.uid, T.i = d));
  };
  const P = _r(e, t, r);
  return En && (v ? v.push(P) : a && P()), P;
}
function Tr(e, t, n) {
  const s = this.proxy, i = xe(e) ? e.includes(".") ? zl(s, e) : () => s[e] : e.bind(s, s);
  let l;
  ie(t) ? l = t : (l = t.handler, n = t);
  const o = On(this), r = Wl(i, l.bind(s), n);
  return o(), r;
}
function zl(e, t) {
  const n = t.split(".");
  return () => {
    let s = e;
    for (let i = 0; i < n.length && s; i++)
      s = s[n[i]];
    return s;
  };
}
const Er = /* @__PURE__ */ Symbol("_vte"), ds = (e) => e.__isTeleport, Be = /* @__PURE__ */ Symbol("_leaveCb"), on = /* @__PURE__ */ Symbol("_enterCb");
function Ar() {
  const e = {
    isMounted: !1,
    isLeaving: !1,
    isUnmounting: !1,
    leavingVNodes: /* @__PURE__ */ new Map()
  };
  return ri(() => {
    e.isMounted = !0;
  }), ai(() => {
    e.isUnmounting = !0;
  }), e;
}
const Ye = [Function, Array], ql = {
  mode: String,
  appear: Boolean,
  persisted: Boolean,
  // enter
  onBeforeEnter: Ye,
  onEnter: Ye,
  onAfterEnter: Ye,
  onEnterCancelled: Ye,
  // leave
  onBeforeLeave: Ye,
  onLeave: Ye,
  onAfterLeave: Ye,
  onLeaveCancelled: Ye,
  // appear
  onBeforeAppear: Ye,
  onAppear: Ye,
  onAfterAppear: Ye,
  onAppearCancelled: Ye
}, Lr = {
  name: "BaseTransition",
  props: ql,
  setup(e, { slots: t }) {
    const n = wo(), s = Ar();
    return () => {
      const i = t.default && Yl(t.default(), !0), l = i && i.length ? Kl(i) : (
        // Keep explicit default-slot conditionals on the same transition path
        // as regular v-if branches, which render a comment placeholder.
        n.subTree ? le() : void 0
      );
      if (!l)
        return;
      const o = /* @__PURE__ */ ce(e), { mode: r } = o;
      if (s.isLeaving)
        return ks(l);
      const a = Gn(l);
      if (!a)
        return ks(l);
      const v = Vs(
        a,
        o,
        s,
        n
      );
      a.type !== je && qt(a, v);
      let d = n.subTree && Gn(n.subTree);
      if (d && d.type !== je && !Vt(d, a) && Cn(n.subTree)) {
        let g = Vs(
          d,
          o,
          s,
          n
        );
        if (qt(d, g), r === "out-in" && a.type !== je)
          return s.isLeaving = !0, g.afterLeave = () => {
            if (s.isLeaving = !1, !(n.job.flags & 8))
              if (n.effect.flags & 2) {
                const _ = () => {
                  n.job.flags & 8 || n.update();
                };
                _.i = n, fs(_);
              } else
                n.update();
            delete g.afterLeave, d = void 0;
          }, ks(l);
        r === "in-out" && a.type !== je ? g.delayLeave = (_, P, T) => {
          const R = Gl(
            s,
            d
          );
          R[String(d.key)] = d, _[Be] = () => {
            P(), _[Be] = void 0, delete v.delayedLeave, delete g.delayLeave, d = void 0;
          }, v.delayedLeave = () => {
            T(), delete v.delayedLeave, delete g.delayLeave, d = void 0;
          };
        } : d = void 0;
      } else d && (d = void 0);
      return l;
    };
  }
};
function Kl(e) {
  let t = e[0];
  if (e.length > 1) {
    for (const n of e)
      if (n.type !== je) {
        t = n;
        break;
      }
  }
  return t;
}
const Pr = Lr;
function Gl(e, t) {
  const { leavingVNodes: n } = e;
  let s = n.get(t.type);
  return s || (s = /* @__PURE__ */ Object.create(null), n.set(t.type, s)), s;
}
function Vs(e, t, n, s) {
  const {
    appear: i,
    mode: l,
    persisted: o = !1,
    onBeforeEnter: r,
    onEnter: a,
    onAfterEnter: v,
    onEnterCancelled: d,
    onBeforeLeave: g,
    onLeave: _,
    onAfterLeave: P,
    onLeaveCancelled: T,
    onBeforeAppear: R,
    onAppear: j,
    onAfterAppear: q,
    onAppearCancelled: F
  } = t, G = String(e.key), M = Gl(n, e), K = (W, I) => {
    W && Je(
      W,
      s,
      9,
      I
    );
  }, A = (W, I) => {
    const U = I[1];
    K(W, I), ne(W) ? W.every((H) => H.length <= 1) && U() : W.length <= 1 && U();
  }, V = {
    mode: l,
    persisted: o,
    beforeEnter(W) {
      let I = r;
      if (!n.isMounted)
        if (i)
          I = R || r;
        else
          return;
      W[Be] && W[Be](
        !0
        /* cancelled */
      );
      const U = M[G];
      if (U && Vt(e, U)) {
        let H = U.el[Be];
        if (!H) {
          const L = Cn(U);
          H = L && L.el[Be];
        }
        H && H();
      }
      K(I, [W]);
    },
    enter(W) {
      if (W[Be]) {
        V.delayedLeave && V.delayedLeave();
        return;
      }
      let I = a, U = v, H = d;
      if (!n.isMounted)
        if (i)
          I = j || a, U = q || v, H = F || d;
        else
          return;
      let L = !1;
      W[on] = (ae) => {
        L || (L = !0, ae ? K(H, [W]) : K(U, [W]), V.delayedLeave && V.delayedLeave(), W[on] = void 0);
      };
      const Q = W[on].bind(null, !1);
      I ? A(I, [W, Q]) : Q();
    },
    leave(W, I) {
      const U = String(e.key);
      if (W[on] && W[on](
        !0
        /* cancelled */
      ), n.isUnmounting)
        return I();
      K(g, [W]);
      let H = !1;
      W[Be] = (Q) => {
        H || (H = !0, I(), Q ? K(T, [W]) : K(P, [W]), W[Be] = void 0, M[U] === e && delete M[U]);
      };
      const L = W[Be].bind(null, !1);
      M[U] = e, _ ? A(_, [W, L]) : L();
    },
    clone(W) {
      const I = Vs(W, t, n, s);
      return I.afterLeave = () => {
        V.afterLeave && V.afterLeave();
      }, I.delayLeave = (U, H, L) => {
        V.delayLeave ? V.delayLeave(U, H, L) : L();
      }, I.delayedLeave = () => {
        V.delayedLeave && V.delayedLeave();
      }, I;
    }
  };
  return V;
}
function ks(e) {
  if (ps(e))
    return e = Ot(e), e.children = null, e;
}
function Gn(e) {
  if (!ps(e))
    return ds(e.type) && e.children ? Kl(e.children) : e;
  if (e.component)
    return e.component.subTree;
  const { shapeFlag: t, children: n } = e;
  if (n) {
    if (t & 16)
      return n[0];
    if (t & 32 && ie(n.default))
      return n.default();
  }
}
function qt(e, t) {
  if (e.shapeFlag & 6 && e.component) {
    e.transition = t;
    const n = e.component.subTree;
    qt(
      ds(n.type) && Gn(n) || n,
      t
    );
  } else if (e.shapeFlag & 128) {
    const n = e.suspense;
    if (n) {
      const s = n.isHydrating ? n.pendingBranch : n.activeBranch;
      s && qt(s, t.clone(s));
    } else
      e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback);
  } else if (e.transition = t, e.type === re && ne(e.children)) {
    const n = so(e.children, !1);
    n && qt(n, t);
  }
}
function Yl(e, t = !1, n) {
  let s = [], i = 0;
  for (let l = 0; l < e.length; l++) {
    let o = e[l];
    const r = n == null ? o.key : String(n) + String(o.key != null ? o.key : l);
    o.type === re ? (o.patchFlag & 128 && i++, s = s.concat(
      Yl(o.children, t, r)
    )) : (t || o.type !== je) && s.push(r != null ? Ot(o, { key: r }) : o);
  }
  if (i > 1)
    for (let l = 0; l < s.length; l++)
      s[l].patchFlag = -2;
  return s;
}
function Cn(e) {
  if (e.component)
    return Cn(e.component.subTree);
  if (e.type === re) {
    const t = ne(e.children) && so(e.children, !1);
    return t ? Cn(t) : void 0;
  }
  if (e.type !== je)
    return e;
}
// @__NO_SIDE_EFFECTS__
function Pn(e, t) {
  return ie(e) ? (
    // #8236: extend call and options.name access are considered side-effects
    // by Rollup, so we have to wrap it in a pure-annotated IIFE.
    Se({ name: e.name }, t, { setup: e })
  ) : e;
}
function Jl(e) {
  e.ids = [e.ids[0] + e.ids[2]++ + "-", 0, 0];
}
function xi(e, t) {
  let n;
  return !!((n = Object.getOwnPropertyDescriptor(e, t)) && !n.configurable);
}
const Yn = /* @__PURE__ */ new WeakMap();
function gn(e, t, n, s, i = !1) {
  if (ne(e)) {
    e.forEach(
      (R, j) => gn(
        R,
        t && (ne(t) ? t[j] : t),
        n,
        s,
        i
      )
    );
    return;
  }
  if (mn(s) && !i) {
    s.shapeFlag & 512 && s.type.__asyncResolved && s.component.subTree.component && gn(e, t, n, s.component.subTree);
    return;
  }
  const l = s.shapeFlag & 4 ? gs(s.component) : s.el, o = i ? null : l, { i: r, r: a } = e, v = t && t.r, d = r.refs === _e ? r.refs = {} : r.refs, g = r.setupState, _ = /* @__PURE__ */ ce(g), P = g === _e ? cl : (R) => xi(d, R) ? !1 : fe(_, R), T = (R, j) => !(j && xi(d, j));
  if (v != null && v !== a) {
    if (ki(t), xe(v))
      d[v] = null, P(v) && (g[v] = null);
    else if (/* @__PURE__ */ Le(v)) {
      const R = t;
      T(v, R.k) && (v.value = null), R.k && (d[R.k] = null);
    }
  }
  if (ie(a))
    Ln(a, r, 12, [o, d]);
  else {
    const R = xe(a), j = /* @__PURE__ */ Le(a);
    if (R || j) {
      const q = () => {
        if (e.f) {
          const F = R ? P(a) ? g[a] : d[a] : T() || !e.k ? a.value : d[e.k];
          if (i)
            ne(F) && Xs(F, l);
          else if (ne(F))
            F.includes(l) || F.push(l);
          else if (R)
            d[a] = [l], P(a) && (g[a] = d[a]);
          else {
            const G = [l];
            T(a, e.k) && (a.value = G), e.k && (d[e.k] = G);
          }
        } else R ? (d[a] = o, P(a) && (g[a] = o)) : j && (T(a, e.k) && (a.value = o), e.k && (d[e.k] = o));
      };
      if (o) {
        const F = () => {
          q(), Yn.delete(e);
        };
        F.id = -1, Yn.set(e, F), De(F, n);
      } else
        ki(e), q();
    }
  }
}
function ki(e) {
  const t = Yn.get(e);
  t && (t.flags |= 8, Yn.delete(e));
}
rs().requestIdleCallback;
rs().cancelIdleCallback;
const mn = (e) => !!e.type.__asyncLoader, ps = (e) => e.type.__isKeepAlive;
function Or(e, t) {
  Xl(e, "a", t);
}
function Rr(e, t) {
  Xl(e, "da", t);
}
function Xl(e, t, n = Ie) {
  const s = e.__wdc || (e.__wdc = () => {
    let i = n;
    for (; i; ) {
      if (i.isDeactivated)
        return;
      i = i.parent;
    }
    return e();
  });
  if (Sn(t, s, n), n) {
    let i = n.parent;
    for (; i && i.parent; )
      ps(i.parent.vnode) && Ir(s, t, n, i), i = i.parent;
  }
}
function Ir(e, t, n, s) {
  const i = Sn(
    t,
    e,
    s,
    !0
    /* prepend */
  ), l = Sn(
    "um",
    () => Xs(s[t], i),
    n
  );
  l.flags = 16;
}
function Sn(e, t, n = Ie, s = !1) {
  if (n) {
    const i = n[e] || (n[e] = []), l = t.__weh || (t.__weh = (...o) => {
      pt();
      const r = On(n), a = Je(t, n, e, o);
      return r(), ht(), a;
    });
    return s ? i.unshift(l) : i.push(l), l;
  }
}
const $t = (e) => (t, n = Ie) => {
  (!En || e === "sp") && Sn(e, (...s) => t(...s), n);
}, jr = $t("bm"), ri = $t("m"), Fr = $t(
  "bu"
), Dr = $t("u"), ai = $t(
  "bum"
), Nr = $t("um"), Hr = $t(
  "sp"
), Vr = $t("rtg"), Br = $t("rtc");
function Ur(e, t = Ie) {
  Sn("ec", e, t);
}
const Wr = "components", Zl = /* @__PURE__ */ Symbol.for("v-ndc");
function zr(e) {
  return xe(e) ? qr(Wr, e, !1) || e : e || Zl;
}
function qr(e, t, n = !0, s = !1) {
  const i = We || Ie;
  if (i) {
    const l = i.type;
    {
      const r = La(
        l,
        !1
      );
      if (r && (r === t || r === He(t) || r === os(He(t))))
        return l;
    }
    const o = (
      // local registration
      // check instance[type] first which is resolved for options API
      Ci(i[e] || l[e], t) || // global registration
      Ci(i.appContext[e], t)
    );
    return !o && s ? l : o;
  }
}
function Ci(e, t) {
  return e && (e[t] || e[He(t)] || e[os(He(t))]);
}
function kt(e, t, n, s) {
  let i;
  const l = n, o = ne(e);
  if (o || xe(e)) {
    const r = o && /* @__PURE__ */ St(e);
    let a = !1, v = !1;
    r && (a = !/* @__PURE__ */ qe(e), v = /* @__PURE__ */ nt(e), e = as(e)), i = new Array(e.length);
    for (let d = 0, g = e.length; d < g; d++)
      i[d] = t(
        a ? v ? Pt(Ke(e[d])) : Ke(e[d]) : e[d],
        d,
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
  else if (ve(e))
    if (e[Symbol.iterator])
      i = Array.from(
        e,
        (r, a) => t(r, a, void 0, l)
      );
    else {
      const r = Object.keys(e);
      i = new Array(r.length);
      for (let a = 0, v = r.length; a < v; a++) {
        const d = r[a];
        i[a] = t(e[d], d, a, l);
      }
    }
  else
    i = [];
  return i;
}
const Bs = (e) => e ? xo(e) ? gs(e) : Bs(e.parent) : null, yn = (
  // Move PURE marker to new line to workaround compiler discarding it
  // due to type annotation
  /* @__PURE__ */ Se(/* @__PURE__ */ Object.create(null), {
    $: (e) => e,
    $el: (e) => e.vnode.el,
    $data: (e) => e.data,
    $props: (e) => e.props,
    $attrs: (e) => e.attrs,
    $slots: (e) => e.slots,
    $refs: (e) => e.refs,
    $parent: (e) => Bs(e.parent),
    $root: (e) => Bs(e.root),
    $host: (e) => e.ce,
    $emit: (e) => e.emit,
    $options: (e) => eo(e),
    $forceUpdate: (e) => e.f || (e.f = () => {
      fs(e.update);
    }),
    $nextTick: (e) => e.n || (e.n = xn.bind(e.proxy)),
    $watch: (e) => Tr.bind(e)
  })
), Cs = (e, t) => e !== _e && !e.__isScriptSetup && fe(e, t), Kr = {
  get({ _: e }, t) {
    if (t === "__v_skip")
      return !0;
    const { ctx: n, setupState: s, data: i, props: l, accessCache: o, type: r, appContext: a } = e;
    if (t[0] !== "$") {
      const _ = o[t];
      if (_ !== void 0)
        switch (_) {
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
        if (Cs(s, t))
          return o[t] = 1, s[t];
        if (i !== _e && fe(i, t))
          return o[t] = 2, i[t];
        if (fe(l, t))
          return o[t] = 3, l[t];
        if (n !== _e && fe(n, t))
          return o[t] = 4, n[t];
        Us && (o[t] = 0);
      }
    }
    const v = yn[t];
    let d, g;
    if (v)
      return t === "$attrs" && Re(e.attrs, "get", ""), v(e);
    if (
      // css module (injected by vue-loader)
      (d = r.__cssModules) && (d = d[t])
    )
      return d;
    if (n !== _e && fe(n, t))
      return o[t] = 4, n[t];
    if (
      // global properties
      g = a.config.globalProperties, fe(g, t)
    )
      return g[t];
  },
  set({ _: e }, t, n) {
    const { data: s, setupState: i, ctx: l } = e;
    return Cs(i, t) ? (i[t] = n, !0) : s !== _e && fe(s, t) ? (s[t] = n, !0) : fe(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (l[t] = n, !0);
  },
  has({
    _: { data: e, setupState: t, accessCache: n, ctx: s, appContext: i, props: l, type: o }
  }, r) {
    let a;
    return !!(n[r] || e !== _e && r[0] !== "$" && fe(e, r) || Cs(t, r) || fe(l, r) || fe(s, r) || fe(yn, r) || fe(i.config.globalProperties, r) || (a = o.__cssModules) && a[r]);
  },
  defineProperty(e, t, n) {
    return n.get != null ? e._.accessCache[t] = 0 : fe(n, "value") && this.set(e, t, n.value, null), Reflect.defineProperty(e, t, n);
  }
};
function Si(e) {
  return ne(e) ? e.reduce(
    (t, n) => (t[n] = null, t),
    {}
  ) : e;
}
let Us = !0;
function Gr(e) {
  const t = eo(e), n = e.proxy, s = e.ctx;
  Us = !1, t.beforeCreate && $i(t.beforeCreate, e, "bc");
  const {
    // state
    data: i,
    computed: l,
    methods: o,
    watch: r,
    provide: a,
    inject: v,
    // lifecycle
    created: d,
    beforeMount: g,
    mounted: _,
    beforeUpdate: P,
    updated: T,
    activated: R,
    deactivated: j,
    beforeDestroy: q,
    beforeUnmount: F,
    destroyed: G,
    unmounted: M,
    render: K,
    renderTracked: A,
    renderTriggered: V,
    errorCaptured: W,
    serverPrefetch: I,
    // public API
    expose: U,
    inheritAttrs: H,
    // assets
    components: L,
    directives: Q,
    filters: ae
  } = t;
  if (v && Yr(v, s, null), o)
    for (const C in o) {
      const N = o[C];
      ie(N) && (s[C] = N.bind(n));
    }
  if (i) {
    const C = i.call(n, n);
    ve(C) && (e.data = /* @__PURE__ */ us(C));
  }
  if (Us = !0, l)
    for (const C in l) {
      const N = l[C], ge = ie(N) ? N.bind(n, n) : ie(N.get) ? N.get.bind(n, n) : ft, oe = !ie(N) && ie(N.set) ? N.set.bind(n) : ft, Ee = Ae({
        get: ge,
        set: oe
      });
      Object.defineProperty(s, C, {
        enumerable: !0,
        configurable: !0,
        get: () => Ee.value,
        set: (Pe) => Ee.value = Pe
      });
    }
  if (r)
    for (const C in r)
      Ql(r[C], s, n, C);
  if (a) {
    const C = ie(a) ? a.call(n) : a;
    Reflect.ownKeys(C).forEach((N) => {
      Sr(N, C[N]);
    });
  }
  d && $i(d, e, "c");
  function Y(C, N) {
    ne(N) ? N.forEach((ge) => C(ge.bind(n))) : N && C(N.bind(n));
  }
  if (Y(jr, g), Y(ri, _), Y(Fr, P), Y(Dr, T), Y(Or, R), Y(Rr, j), Y(Ur, W), Y(Br, A), Y(Vr, V), Y(ai, F), Y(Nr, M), Y(Hr, I), ne(U))
    if (U.length) {
      const C = e.exposed || (e.exposed = {});
      U.forEach((N) => {
        Object.defineProperty(C, N, {
          get: () => n[N],
          set: (ge) => n[N] = ge,
          enumerable: !0
        });
      });
    } else e.exposed || (e.exposed = {});
  K && e.render === ft && (e.render = K), H != null && (e.inheritAttrs = H), L && (e.components = L), Q && (e.directives = Q), I && Jl(e);
}
function Yr(e, t, n = ft) {
  ne(e) && (e = Ws(e));
  for (const s in e) {
    const i = e[s];
    let l;
    ve(i) ? "default" in i ? l = Un(
      i.from || s,
      i.default,
      !0
    ) : l = Un(i.from || s) : l = Un(i), /* @__PURE__ */ Le(l) ? Object.defineProperty(t, s, {
      enumerable: !0,
      configurable: !0,
      get: () => l.value,
      set: (o) => l.value = o
    }) : t[s] = l;
  }
}
function $i(e, t, n) {
  Je(
    ne(e) ? e.map((s) => s.bind(t.proxy)) : e.bind(t.proxy),
    t,
    n
  );
}
function Ql(e, t, n, s) {
  let i = s.includes(".") ? zl(n, s) : () => n[s];
  if (xe(e)) {
    const l = t[e];
    ie(l) && vn(i, l);
  } else if (ie(e))
    vn(i, e.bind(n));
  else if (ve(e))
    if (ne(e))
      e.forEach((l) => Ql(l, t, n, s));
    else {
      const l = ie(e.handler) ? e.handler.bind(n) : t[e.handler];
      ie(l) && vn(i, l, e);
    }
}
function eo(e) {
  const t = e.type, { mixins: n, extends: s } = t, {
    mixins: i,
    optionsCache: l,
    config: { optionMergeStrategies: o }
  } = e.appContext, r = l.get(t);
  let a;
  return r ? a = r : !i.length && !n && !s ? a = t : (a = {}, i.length && i.forEach(
    (v) => Jn(a, v, o, !0)
  ), Jn(a, t, o)), ve(t) && l.set(t, a), a;
}
function Jn(e, t, n, s = !1) {
  const { mixins: i, extends: l } = t;
  l && Jn(e, l, n, !0), i && i.forEach(
    (o) => Jn(e, o, n, !0)
  );
  for (const o in t)
    if (!(s && o === "expose")) {
      const r = Jr[o] || n && n[o];
      e[o] = r ? r(e[o], t[o]) : t[o];
    }
  return e;
}
const Jr = {
  data: Mi,
  props: Ti,
  emits: Ti,
  // objects
  methods: cn,
  computed: cn,
  // lifecycle
  beforeCreate: Fe,
  created: Fe,
  beforeMount: Fe,
  mounted: Fe,
  beforeUpdate: Fe,
  updated: Fe,
  beforeDestroy: Fe,
  beforeUnmount: Fe,
  destroyed: Fe,
  unmounted: Fe,
  activated: Fe,
  deactivated: Fe,
  errorCaptured: Fe,
  serverPrefetch: Fe,
  // assets
  components: cn,
  directives: cn,
  // watch
  watch: Zr,
  // provide / inject
  provide: Mi,
  inject: Xr
};
function Mi(e, t) {
  return t ? e ? function() {
    return Se(
      ie(e) ? e.call(this, this) : e,
      ie(t) ? t.call(this, this) : t
    );
  } : t : e;
}
function Xr(e, t) {
  return cn(Ws(e), Ws(t));
}
function Ws(e) {
  if (ne(e)) {
    const t = {};
    for (let n = 0; n < e.length; n++)
      t[e[n]] = e[n];
    return t;
  }
  return e;
}
function Fe(e, t) {
  return e ? [...new Set([].concat(e, t))] : t;
}
function cn(e, t) {
  return e ? Se(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function Ti(e, t) {
  return e ? ne(e) && ne(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : Se(
    /* @__PURE__ */ Object.create(null),
    Si(e),
    Si(t ?? {})
  ) : t;
}
function Zr(e, t) {
  if (!e) return t;
  if (!t) return e;
  const n = Se(/* @__PURE__ */ Object.create(null), e);
  for (const s in t)
    n[s] = Fe(e[s], t[s]);
  return n;
}
function to() {
  return {
    app: null,
    config: {
      isNativeTag: cl,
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
let Qr = 0;
function ea(e, t) {
  return function(s, i = null) {
    ie(s) || (s = Se({}, s)), i != null && !ve(i) && (i = null);
    const l = to(), o = /* @__PURE__ */ new WeakSet(), r = [];
    let a = !1;
    const v = l.app = {
      _uid: Qr++,
      _component: s,
      _props: i,
      _container: null,
      _context: l,
      _instance: null,
      version: Oa,
      get config() {
        return l.config;
      },
      set config(d) {
      },
      use(d, ...g) {
        return o.has(d) || (d && ie(d.install) ? (o.add(d), d.install(v, ...g)) : ie(d) && (o.add(d), d(v, ...g))), v;
      },
      mixin(d) {
        return l.mixins.includes(d) || l.mixins.push(d), v;
      },
      component(d, g) {
        return g ? (l.components[d] = g, v) : l.components[d];
      },
      directive(d, g) {
        return g ? (l.directives[d] = g, v) : l.directives[d];
      },
      mount(d, g, _) {
        if (!a) {
          const P = v._ceVNode || Z(s, i);
          return P.appContext = l, _ === !0 ? _ = "svg" : _ === !1 && (_ = void 0), e(P, d, _), a = !0, v._container = d, d.__vue_app__ = v, gs(P.component);
        }
      },
      onUnmount(d) {
        r.push(d);
      },
      unmount() {
        a && (Je(
          r,
          v._instance,
          16
        ), e(null, v._container), delete v._container.__vue_app__);
      },
      provide(d, g) {
        return l.provides[d] = g, v;
      },
      runWithContext(d) {
        const g = Zt;
        Zt = v;
        try {
          return d();
        } finally {
          Zt = g;
        }
      }
    };
    return v;
  };
}
let Zt = null;
const ta = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${He(t)}Modifiers`] || e[`${Rt(t)}Modifiers`];
function na(e, t, ...n) {
  if (e.isUnmounted) return;
  const s = e.vnode.props || _e;
  let i = n;
  const l = t.startsWith("update:"), o = l && ta(s, t.slice(7));
  o && (o.trim && (i = n.map((d) => xe(d) ? d.trim() : d)), o.number && (i = i.map(Qs)));
  let r, a = s[r = ms(t)] || // also try camelCase event handler (#2249)
  s[r = ms(He(t))];
  !a && l && (a = s[r = ms(Rt(t))]), a && Je(
    a,
    e,
    6,
    i
  );
  const v = s[r + "Once"];
  if (v) {
    if (!e.emitted)
      e.emitted = {};
    else if (e.emitted[r])
      return;
    e.emitted[r] = !0, Je(
      v,
      e,
      6,
      i
    );
  }
}
const sa = /* @__PURE__ */ new WeakMap();
function no(e, t, n = !1) {
  const s = n ? sa : t.emitsCache, i = s.get(e);
  if (i !== void 0)
    return i;
  const l = e.emits;
  let o = {}, r = !1;
  if (!ie(e)) {
    const a = (v) => {
      const d = no(v, t, !0);
      d && (r = !0, Se(o, d));
    };
    !n && t.mixins.length && t.mixins.forEach(a), e.extends && a(e.extends), e.mixins && e.mixins.forEach(a);
  }
  return !l && !r ? (ve(e) && s.set(e, null), null) : (ne(l) ? l.forEach((a) => o[a] = null) : Se(o, l), ve(e) && s.set(e, o), o);
}
function hs(e, t) {
  return !e || !ss(t) ? !1 : (t = t.slice(2), t = t === "Once" ? t : t.replace(/Once$/, ""), fe(e, t[0].toLowerCase() + t.slice(1)) || fe(e, Rt(t)) || fe(e, t));
}
function Ei(e) {
  const {
    type: t,
    vnode: n,
    proxy: s,
    withProxy: i,
    propsOptions: [l],
    slots: o,
    attrs: r,
    emit: a,
    render: v,
    renderCache: d,
    props: g,
    data: _,
    setupState: P,
    ctx: T,
    inheritAttrs: R
  } = e, j = Kn(e);
  let q, F;
  try {
    if (n.shapeFlag & 4) {
      const M = i || s, K = M;
      q = at(
        v.call(
          K,
          M,
          d,
          g,
          P,
          _,
          T
        )
      ), F = r;
    } else {
      const M = t;
      q = at(
        M.length > 1 ? M(
          g,
          { attrs: r, slots: o, emit: a }
        ) : M(
          g,
          null
        )
      ), F = t.props ? r : ia(r);
    }
  } catch (M) {
    Kt.length = 0, cs(M, e, 1), q = Z(je);
  }
  let G = q;
  if (F && R !== !1) {
    const M = Object.keys(F), { shapeFlag: K } = G;
    M.length && K & 7 && (l && M.some(is) && (F = la(
      F,
      l
    )), G = Ot(G, F, !1, !0));
  }
  if (n.dirs && (G = Ot(G, null, !1, !0), G.dirs = G.dirs ? G.dirs.concat(n.dirs) : n.dirs), n.transition) {
    const M = ds(G.type) && Gn(G) || G;
    qt(M, n.transition);
  }
  return q = G, Kn(j), q;
}
function so(e, t = !0) {
  let n;
  for (let s = 0; s < e.length; s++) {
    const i = e[s];
    if (Mn(i)) {
      if (i.type !== je || i.children === "v-if") {
        if (n)
          return;
        n = i;
      }
    } else
      return;
  }
  return n;
}
const ia = (e) => {
  let t;
  for (const n in e)
    (n === "class" || n === "style" || ss(n)) && ((t || (t = {}))[n] = e[n]);
  return t;
}, la = (e, t) => {
  const n = {};
  for (const s in e)
    (!is(s) || !(s.slice(9) in t)) && (n[s] = e[s]);
  return n;
};
function oa(e, t, n) {
  const { props: s, children: i, component: l } = e, { props: o, children: r, patchFlag: a } = t, v = l.emitsOptions;
  if (t.dirs || t.transition)
    return !0;
  if (n && a >= 0) {
    if (a & 1024)
      return !0;
    if (a & 16)
      return s ? Ai(s, o, v) : !!o;
    if (a & 8) {
      const d = t.dynamicProps;
      for (let g = 0; g < d.length; g++) {
        const _ = d[g];
        if (io(o, s, _) && !hs(v, _))
          return !0;
      }
    }
  } else
    return (i || r) && (!r || !r.$stable) ? !0 : s === o ? !1 : s ? o ? Ai(s, o, v) : !0 : !!o;
  return !1;
}
function Ai(e, t, n) {
  const s = Object.keys(t);
  if (s.length !== Object.keys(e).length)
    return !0;
  for (let i = 0; i < s.length; i++) {
    const l = s[i];
    if (!fe(e, l) || io(t, e, l) && !hs(n, l))
      return !0;
  }
  return !1;
}
function io(e, t, n) {
  const s = e[n], i = t[n];
  return n === "style" && ve(s) && ve(i) ? !sn(s, i) : s !== i;
}
function ra({ vnode: e, parent: t, suspense: n }, s) {
  for (; t; ) {
    const i = t.subTree;
    if (i.suspense && i.suspense.activeBranch === e && (i.suspense.vnode.el = i.el = s, e = i), i === e)
      (e = t.vnode).el = s, t = t.parent;
    else
      break;
  }
  n && n.activeBranch === e && (n.vnode.el = s);
}
const lo = {}, oo = () => Object.create(lo), ro = (e) => Object.getPrototypeOf(e) === lo;
function aa(e, t, n, s = !1) {
  const i = {}, l = oo();
  e.propsDefaults = /* @__PURE__ */ Object.create(null), ao(e, t, i, l);
  for (const o in e.propsOptions[0])
    o in i || (i[o] = void 0);
  n ? e.props = s ? i : /* @__PURE__ */ pr(i) : e.type.props ? e.props = i : e.props = l, e.attrs = l;
}
function ua(e, t, n, s) {
  const {
    props: i,
    attrs: l,
    vnode: { patchFlag: o }
  } = e, r = /* @__PURE__ */ ce(i), [a] = e.propsOptions;
  let v = !1;
  if (
    // always force full diff in dev
    // - #1942 if hmr is enabled with sfc component
    // - vite#872 non-sfc component used by sfc component
    (s || o > 0) && !(o & 16)
  ) {
    if (o & 8) {
      const d = e.vnode.dynamicProps;
      for (let g = 0; g < d.length; g++) {
        let _ = d[g];
        if (hs(e.emitsOptions, _))
          continue;
        const P = t[_];
        if (a)
          if (fe(l, _))
            P !== l[_] && (l[_] = P, v = !0);
          else {
            const T = He(_);
            i[T] = zs(
              a,
              r,
              T,
              P,
              e,
              !1
            );
          }
        else
          P !== l[_] && (l[_] = P, v = !0);
      }
    }
  } else {
    ao(e, t, i, l) && (v = !0);
    let d;
    for (const g in r)
      (!t || // for camelCase
      !fe(t, g) && // it's possible the original props was passed in as kebab-case
      // and converted to camelCase (#955)
      ((d = Rt(g)) === g || !fe(t, d))) && (a ? n && // for camelCase
      (n[g] !== void 0 || // for kebab-case
      n[d] !== void 0) && (i[g] = zs(
        a,
        r,
        g,
        void 0,
        e,
        !0
      )) : delete i[g]);
    if (l !== r)
      for (const g in l)
        (!t || !fe(t, g)) && (delete l[g], v = !0);
  }
  v && xt(e.attrs, "set", "");
}
function ao(e, t, n, s) {
  const [i, l] = e.propsOptions;
  let o = !1, r;
  if (t)
    for (let a in t) {
      if (dn(a))
        continue;
      const v = t[a];
      let d;
      i && fe(i, d = He(a)) ? !l || !l.includes(d) ? n[d] = v : (r || (r = {}))[d] = v : hs(e.emitsOptions, a) || (!(a in s) || v !== s[a]) && (s[a] = v, o = !0);
    }
  if (l) {
    const a = /* @__PURE__ */ ce(n), v = r || _e;
    for (let d = 0; d < l.length; d++) {
      const g = l[d];
      n[g] = zs(
        i,
        a,
        g,
        v[g],
        e,
        !fe(v, g)
      );
    }
  }
  return o;
}
function zs(e, t, n, s, i, l) {
  const o = e[n];
  if (o != null) {
    const r = fe(o, "default");
    if (r && s === void 0) {
      const a = o.default;
      if (o.type !== Function && !o.skipFactory && ie(a)) {
        const { propsDefaults: v } = i;
        if (n in v)
          s = v[n];
        else {
          const d = On(i);
          s = v[n] = a.call(
            null,
            t
          ), d();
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
const ca = /* @__PURE__ */ new WeakMap();
function uo(e, t, n = !1) {
  const s = n ? ca : t.propsCache, i = s.get(e);
  if (i)
    return i;
  const l = e.props, o = {}, r = [];
  let a = !1;
  if (!ie(e)) {
    const d = (g) => {
      a = !0;
      const [_, P] = uo(g, t, !0);
      Se(o, _), P && r.push(...P);
    };
    !n && t.mixins.length && t.mixins.forEach(d), e.extends && d(e.extends), e.mixins && e.mixins.forEach(d);
  }
  if (!l && !a)
    return ve(e) && s.set(e, Ut), Ut;
  if (ne(l))
    for (let d = 0; d < l.length; d++) {
      const g = He(l[d]);
      Li(g) && (o[g] = _e);
    }
  else if (l)
    for (const d in l) {
      const g = He(d);
      if (Li(g)) {
        const _ = l[d], P = o[g] = ne(_) || ie(_) ? { type: _ } : Se({}, _), T = P.type;
        let R = !1, j = !0;
        if (ne(T))
          for (let q = 0; q < T.length; ++q) {
            const F = T[q], G = ie(F) && F.name;
            if (G === "Boolean") {
              R = !0;
              break;
            } else G === "String" && (j = !1);
          }
        else
          R = ie(T) && T.name === "Boolean";
        P[
          0
          /* shouldCast */
        ] = R, P[
          1
          /* shouldCastTrue */
        ] = j, (R || fe(P, "default")) && r.push(g);
      }
    }
  const v = [o, r];
  return ve(e) && s.set(e, v), v;
}
function Li(e) {
  return e[0] !== "$" && !dn(e);
}
const ui = (e) => e === "_" || e === "_ctx" || e === "$stable", ci = (e) => ne(e) ? e.map(at) : [at(e)], fa = (e, t, n) => {
  if (t._n)
    return t;
  const s = Hs((...i) => ci(t(...i)), n);
  return s._c = !1, s;
}, co = (e, t, n) => {
  const s = e._ctx;
  for (const i in e) {
    if (ui(i)) continue;
    const l = e[i];
    if (ie(l))
      t[i] = fa(i, l, s);
    else if (l != null) {
      const o = ci(l);
      t[i] = () => o;
    }
  }
}, fo = (e, t) => {
  const n = ci(t);
  e.slots.default = () => n;
}, po = (e, t, n) => {
  for (const s in t)
    (n || !ui(s)) && (e[s] = t[s]);
}, da = (e, t, n) => {
  const s = e.slots = oo();
  if (e.vnode.shapeFlag & 32) {
    const i = t._;
    i ? (po(s, t, n), n && hl(s, "_", i, !0)) : co(t, s);
  } else t && fo(e, t);
}, pa = (e, t, n) => {
  const { vnode: s, slots: i } = e;
  let l = !0, o = _e;
  if (s.shapeFlag & 32) {
    const r = t._;
    r ? n && r === 1 ? l = !1 : po(i, t, n) : (l = !t.$stable, co(t, i)), o = t;
  } else t && (fo(e, t), o = { default: 1 });
  if (l)
    for (const r in i)
      !ui(r) && o[r] == null && delete i[r];
}, De = ba;
function ha(e) {
  return va(e);
}
function va(e, t) {
  const n = rs();
  n.__VUE__ = !0;
  const {
    insert: s,
    remove: i,
    patchProp: l,
    createElement: o,
    createText: r,
    createComment: a,
    setText: v,
    setElementText: d,
    parentNode: g,
    nextSibling: _,
    setScopeId: P = ft,
    insertStaticContent: T
  } = e, R = (u, c, m, x = null, k = null, S = null, p = void 0, $ = null, b = !!c.dynamicChildren) => {
    if (u === c)
      return;
    u && !Vt(u, c) && (x = pe(u), Pe(u, k, S, !0), u = null), c.patchFlag === -2 && (b = !1, c.dynamicChildren = null), c.dynamicChildren && u && u.dynamicChildren && u.dynamicChildren.hasOnce && (c.dynamicChildren === Ut && (c.dynamicChildren = []), c.dynamicChildren.hasOnce = !0);
    const { type: h, ref: w, shapeFlag: E } = c;
    switch (h) {
      case vs:
        j(u, c, m, x);
        break;
      case je:
        q(u, c, m, x);
        break;
      case _n:
        u == null && F(c, m, x, p);
        break;
      case re:
        L(
          u,
          c,
          m,
          x,
          k,
          S,
          p,
          $,
          b
        );
        break;
      default:
        E & 1 ? K(
          u,
          c,
          m,
          x,
          k,
          S,
          p,
          $,
          b
        ) : E & 6 ? Q(
          u,
          c,
          m,
          x,
          k,
          S,
          p,
          $,
          b
        ) : (E & 64 || E & 128) && h.process(
          u,
          c,
          m,
          x,
          k,
          S,
          p,
          $,
          b,
          ke
        );
    }
    w != null && k ? gn(w, u && u.ref, S, c || u, !c) : w == null && u && u.ref != null && gn(u.ref, null, S, u, !0);
  }, j = (u, c, m, x) => {
    if (u == null)
      s(
        c.el = r(c.children),
        m,
        x
      );
    else {
      const k = c.el = u.el;
      c.children !== u.children && v(k, c.children);
    }
  }, q = (u, c, m, x) => {
    u == null ? s(
      c.el = a(c.children || ""),
      m,
      x
    ) : c.el = u.el;
  }, F = (u, c, m, x) => {
    [u.el, u.anchor] = T(
      u.children,
      c,
      m,
      x,
      u.el,
      u.anchor
    );
  }, G = ({ el: u, anchor: c }, m, x) => {
    let k;
    for (; u && u !== c; )
      k = _(u), s(u, m, x), u = k;
    s(c, m, x);
  }, M = ({ el: u, anchor: c }) => {
    let m;
    for (; u && u !== c; )
      m = _(u), i(u), u = m;
    i(c);
  }, K = (u, c, m, x, k, S, p, $, b) => {
    if (c.type === "svg" ? p = "svg" : c.type === "math" && (p = "mathml"), u == null)
      A(
        c,
        m,
        x,
        k,
        S,
        p,
        $,
        b
      );
    else {
      const h = u.el && u.el._isVueCE ? u.el : null;
      try {
        h && h._beginPatch(), I(
          u,
          c,
          k,
          S,
          p,
          $,
          b
        );
      } finally {
        h && h._endPatch();
      }
    }
  }, A = (u, c, m, x, k, S, p, $) => {
    let b, h;
    const { props: w, shapeFlag: E, transition: J, dirs: se } = u;
    if (b = u.el = o(
      u.type,
      S,
      w && w.is,
      w
    ), E & 8 ? d(b, u.children) : E & 16 && W(
      u.children,
      b,
      null,
      x,
      k,
      Ss(u, S),
      p,
      $
    ), se && It(u, null, x, "created"), V(b, u, u.scopeId, p, x), w) {
      for (const be in w)
        be !== "value" && !dn(be) && l(b, be, null, w[be], S, x);
      "value" in w && l(b, "value", null, w.value, S), (h = w.onVnodeBeforeMount) && lt(h, x, u);
    }
    se && It(u, null, x, "beforeMount");
    const ue = ga(k, J);
    ue ? J.beforeEnter(b) : J && !J.persisted && (b[ya] = !0), s(b, c, m), ((h = w && w.onVnodeMounted) || ue || se) && De(() => {
      h && lt(h, x, u), ue && J.enter(b), se && It(u, null, x, "mounted");
    }, k);
  }, V = (u, c, m, x, k) => {
    if (m && P(u, m), x)
      for (let S = 0; S < x.length; S++)
        P(u, x[S]);
    if (k) {
      let S = k.subTree;
      if (c === S || go(S.type) && (S.ssContent === c || S.ssFallback === c)) {
        const p = k.vnode;
        V(
          u,
          p,
          p.scopeId,
          p.slotScopeIds,
          k.parent
        );
      }
    }
  }, W = (u, c, m, x, k, S, p, $, b = 0) => {
    for (let h = b; h < u.length; h++) {
      const w = u[h] = $ ? ut(u[h]) : at(u[h]);
      R(
        null,
        w,
        c,
        m,
        x,
        k,
        S,
        p,
        $
      );
    }
  }, I = (u, c, m, x, k, S, p) => {
    const $ = c.el = u.el;
    let { patchFlag: b, dynamicChildren: h, dirs: w } = c;
    b |= u.patchFlag & 16;
    const E = u.props || _e, J = c.props || _e;
    let se;
    if (m && jt(m, !1), (se = J.onVnodeBeforeUpdate) && lt(se, m, c, u), w && It(c, u, m, "beforeUpdate"), m && jt(m, !0), // #6385 the old vnode may be a user-wrapped non-isomorphic block
    // Force full diff when block metadata is unstable.
    h && (!u.dynamicChildren || u.dynamicChildren.length !== h.length) && (b = 0, p = !1, h = null), (E.innerHTML && J.innerHTML == null || E.textContent && J.textContent == null) && d($, ""), h ? U(
      u.dynamicChildren,
      h,
      $,
      m,
      x,
      Ss(c, k),
      S
    ) : p || N(
      u,
      c,
      $,
      null,
      m,
      x,
      Ss(c, k),
      S,
      !1
    ), b > 0) {
      if (b & 16)
        H($, E, J, m, k);
      else if (b & 2 && E.class !== J.class && l($, "class", null, J.class, k), b & 4 && l($, "style", E.style, J.style, k), b & 8) {
        const ue = c.dynamicProps;
        for (let be = 0; be < ue.length; be++) {
          const me = ue[be], $e = E[me], Oe = J[me];
          (Oe !== $e || me === "value") && l($, me, $e, Oe, k, m);
        }
      }
      b & 1 && u.children !== c.children && d($, c.children);
    } else !p && h == null && H($, E, J, m, k);
    ((se = J.onVnodeUpdated) || w) && De(() => {
      se && lt(se, m, c, u), w && It(c, u, m, "updated");
    }, x);
  }, U = (u, c, m, x, k, S, p) => {
    for (let $ = 0; $ < c.length; $++) {
      const b = u[$], h = c[$], w = b.el || bn(b), E = (
        // oldVNode may be an errored async setup() component inside Suspense
        // which will not have a mounted element
        w && // - In the case of a Fragment, we need to provide the actual parent
        // of the Fragment itself so it can move its children.
        (b.type === re || // - In the case of different nodes, there is going to be a replacement
        // which also requires the correct parent container
        !Vt(b, h) || // - In the case of a component, it could contain anything.
        b.shapeFlag & 198) ? g(w) : (
          // In other cases, the parent container is not actually used so we
          // just pass the block element here to avoid a DOM parentNode call.
          m
        )
      );
      R(
        b,
        h,
        E,
        null,
        x,
        k,
        S,
        p,
        !0
      );
    }
  }, H = (u, c, m, x, k) => {
    if (c !== m) {
      if (c !== _e)
        for (const S in c)
          !dn(S) && !(S in m) && l(
            u,
            S,
            c[S],
            null,
            k,
            x
          );
      for (const S in m) {
        if (dn(S)) continue;
        const p = m[S], $ = c[S];
        p !== $ && S !== "value" && l(u, S, $, p, k, x);
      }
      "value" in m && l(u, "value", c.value, m.value, k);
    }
  }, L = (u, c, m, x, k, S, p, $, b) => {
    const h = c.el = u ? u.el : r(""), w = c.anchor = u ? u.anchor : r("");
    let { patchFlag: E, dynamicChildren: J, slotScopeIds: se } = c;
    se && ($ = $ ? $.concat(se) : se), u == null ? (s(h, m, x), s(w, m, x), W(
      // #10007
      // such fragment like `<></>` will be compiled into
      // a fragment which doesn't have a children.
      // In this case fallback to an empty array
      c.children || [],
      m,
      w,
      k,
      S,
      p,
      $,
      b
    )) : E > 0 && E & 64 && J && // #2715 the previous fragment could've been a BAILed one as a result
    // of renderSlot() with no valid children
    u.dynamicChildren && u.dynamicChildren.length === J.length ? (U(
      u.dynamicChildren,
      J,
      m,
      k,
      S,
      p,
      $
    ), // #2080 if the stable fragment has a key, it's a <template v-for> that may
    //  get moved around. Make sure all root level vnodes inherit el.
    // #2134 or if it's a component root, it may also get moved around
    // as the component is being moved.
    (c.key != null || k && c === k.subTree) && ho(
      u,
      c,
      !0
      /* shallow */
    )) : N(
      u,
      c,
      m,
      w,
      k,
      S,
      p,
      $,
      b
    );
  }, Q = (u, c, m, x, k, S, p, $, b) => {
    c.slotScopeIds = $, u == null ? c.shapeFlag & 512 ? k.ctx.activate(
      c,
      m,
      x,
      p,
      b
    ) : ae(
      c,
      m,
      x,
      k,
      S,
      p,
      b
    ) : Te(u, c, b);
  }, ae = (u, c, m, x, k, S, p) => {
    const $ = u.component = $a(
      u,
      x,
      k
    );
    if (ps(u) && ($.ctx.renderer = ke), Ma($, !1, p), $.asyncDep) {
      if (k && k.registerDep(
        $,
        Y,
        p,
        S
      ), !u.el) {
        const b = $.subTree = Z(je);
        q(null, b, c, m), u.placeholder = b.el;
      }
    } else
      Y(
        $,
        u,
        c,
        m,
        k,
        S,
        p
      );
  }, Te = (u, c, m) => {
    const x = c.component = u.component;
    if (oa(u, c, m))
      if (x.asyncDep && !x.asyncResolved) {
        c.el = u.el, c.placeholder = u.placeholder, C(x, c, m);
        return;
      } else
        x.next = c, x.update();
    else
      c.el = u.el, c.placeholder = u.placeholder, x.vnode = c;
  }, Y = (u, c, m, x, k, S, p) => {
    const $ = () => {
      if (u.isMounted) {
        let { next: E, bu: J, u: se, parent: ue, vnode: be } = u;
        {
          const st = vo(u);
          if (st) {
            E && (E.el = be.el, C(u, E, p)), st.asyncDep.then(() => {
              const mt = () => {
                u.job.flags & 8 || (k && k.pendingBranch ? De(mt, k) : h());
              };
              mt.flags = 48, De(mt, k);
            });
            return;
          }
        }
        let me = E, $e;
        jt(u, !1), E ? (E.el = be.el, C(u, E, p)) : E = be, J && Bn(J), ($e = E.props && E.props.onVnodeBeforeUpdate) && lt($e, ue, E, be), jt(u, !0);
        const Oe = Ei(u), Xe = u.subTree;
        u.subTree = Oe, R(
          Xe,
          Oe,
          // parent may have changed if it's in a teleport. a root that is a
          // pending async component only has its placeholder comment
          g(
            Xe.el || bn(Xe)
          ),
          // anchor may have changed if it's in a fragment
          pe(Xe),
          u,
          k,
          S
        ), E.el = Oe.el, me === null && ra(u, Oe.el), se && De(se, k), ($e = E.props && E.props.onVnodeUpdated) && De(
          () => lt($e, ue, E, be),
          k
        );
      } else {
        let E;
        const { el: J, props: se } = c, { bm: ue, m: be, parent: me, root: $e, type: Oe } = u, Xe = mn(c);
        jt(u, !1), ue && Bn(ue), !Xe && (E = se && se.onVnodeBeforeMount) && lt(E, me, c), jt(u, !0);
        {
          $e.ce && $e.ce._hasShadowRoot() && $e.ce._injectChildStyle(
            Oe,
            u.parent ? u.parent.type : void 0
          );
          const st = u.subTree = Ei(u);
          R(
            null,
            st,
            m,
            x,
            u,
            k,
            S
          ), c.el = st.el;
        }
        if (be && De(be, k), !Xe && (E = se && se.onVnodeMounted)) {
          const st = c;
          De(
            () => lt(E, me, st),
            k
          );
        }
        (c.shapeFlag & 256 || me && mn(me.vnode) && me.vnode.shapeFlag & 256) && u.a && De(u.a, k), u.isMounted = !0, c = m = x = null;
      }
    };
    u.scope.on();
    const b = u.effect = new wl($);
    u.scope.off();
    const h = u.update = b.run.bind(b), w = u.job = b.runIfDirty.bind(b);
    w.i = u, w.id = u.uid, b.scheduler = () => fs(w), jt(u, !0), h();
  }, C = (u, c, m) => {
    c.component = u;
    const x = u.vnode.props;
    u.vnode = c, u.next = null, ua(u, c.props, x, m), pa(u, c.children, m), pt(), Hl(u), ht();
  }, N = (u, c, m, x, k, S, p, $, b = !1) => {
    const h = u && u.children, w = u ? u.shapeFlag : 0, E = c.children, { patchFlag: J, shapeFlag: se } = c;
    if (J > 0) {
      if (J & 128) {
        oe(
          h,
          E,
          m,
          x,
          k,
          S,
          p,
          $,
          b
        );
        return;
      } else if (J & 256) {
        ge(
          h,
          E,
          m,
          x,
          k,
          S,
          p,
          $,
          b
        );
        return;
      }
    }
    se & 8 ? (w & 16 && z(h, k, S), E !== h && d(m, E)) : w & 16 ? se & 16 ? oe(
      h,
      E,
      m,
      x,
      k,
      S,
      p,
      $,
      b
    ) : z(h, k, S, !0) : (w & 8 && d(m, ""), se & 16 && W(
      E,
      m,
      x,
      k,
      S,
      p,
      $,
      b
    ));
  }, ge = (u, c, m, x, k, S, p, $, b) => {
    u = u || Ut, c = c || Ut;
    const h = u.length, w = c.length, E = Math.min(h, w);
    let J;
    for (J = 0; J < E; J++) {
      const se = c[J] = b ? ut(c[J]) : at(c[J]);
      R(
        u[J],
        se,
        m,
        null,
        k,
        S,
        p,
        $,
        b
      );
    }
    h > w ? z(
      u,
      k,
      S,
      !0,
      !1,
      E
    ) : W(
      c,
      m,
      x,
      k,
      S,
      p,
      $,
      b,
      E
    );
  }, oe = (u, c, m, x, k, S, p, $, b) => {
    let h = 0;
    const w = c.length;
    let E = u.length - 1, J = w - 1;
    for (; h <= E && h <= J; ) {
      const se = u[h], ue = c[h] = b ? ut(c[h]) : at(c[h]);
      if (Vt(se, ue))
        R(
          se,
          ue,
          m,
          null,
          k,
          S,
          p,
          $,
          b
        );
      else
        break;
      h++;
    }
    for (; h <= E && h <= J; ) {
      const se = u[E], ue = c[J] = b ? ut(c[J]) : at(c[J]);
      if (Vt(se, ue))
        R(
          se,
          ue,
          m,
          null,
          k,
          S,
          p,
          $,
          b
        );
      else
        break;
      E--, J--;
    }
    if (h > E) {
      if (h <= J) {
        const se = J + 1, ue = se < w ? c[se].el : x;
        for (; h <= J; )
          R(
            null,
            c[h] = b ? ut(c[h]) : at(c[h]),
            m,
            ue,
            k,
            S,
            p,
            $,
            b
          ), h++;
      }
    } else if (h > J)
      for (; h <= E; )
        Pe(u[h], k, S, !0), h++;
    else {
      const se = h, ue = h, be = /* @__PURE__ */ new Map();
      for (h = ue; h <= J; h++) {
        const Ve = c[h] = b ? ut(c[h]) : at(c[h]);
        Ve.key != null && be.set(Ve.key, h);
      }
      let me, $e = 0;
      const Oe = J - ue + 1;
      let Xe = !1, st = 0;
      const mt = new Array(Oe);
      for (h = 0; h < Oe; h++) mt[h] = 0;
      for (h = se; h <= E; h++) {
        const Ve = u[h];
        if ($e >= Oe) {
          Pe(Ve, k, S, !0);
          continue;
        }
        let it;
        if (Ve.key != null)
          it = be.get(Ve.key);
        else
          for (me = ue; me <= J; me++)
            if (mt[me - ue] === 0 && Vt(Ve, c[me])) {
              it = me;
              break;
            }
        it === void 0 ? Pe(Ve, k, S, !0) : (mt[it - ue] = h + 1, it >= st ? st = it : Xe = !0, R(
          Ve,
          c[it],
          m,
          null,
          k,
          S,
          p,
          $,
          b
        ), $e++);
      }
      const fi = Xe ? ma(mt) : Ut;
      for (me = fi.length - 1, h = Oe - 1; h >= 0; h--) {
        const Ve = ue + h, it = c[Ve], di = c[Ve + 1], pi = Ve + 1 < w ? (
          // #13559, #14173 fallback to el placeholder for unresolved async component
          di.el || bn(di)
        ) : x;
        mt[h] === 0 ? R(
          null,
          it,
          m,
          pi,
          k,
          S,
          p,
          $,
          b
        ) : Xe && (me < 0 || h !== fi[me] ? Ee(it, m, pi, 2) : me--);
      }
    }
  }, Ee = (u, c, m, x, k = null) => {
    const { el: S, type: p, transition: $, children: b, shapeFlag: h } = u;
    if (h & 6) {
      Ee(u.component.subTree, c, m, x);
      return;
    }
    if (h & 128) {
      u.suspense.move(c, m, x);
      return;
    }
    if (h & 64) {
      p.move(u, c, m, ke);
      return;
    }
    if (p === re) {
      s(S, c, m);
      for (let E = 0; E < b.length; E++)
        Ee(b[E], c, m, x);
      s(u.anchor, c, m);
      return;
    }
    if (p === _n) {
      G(u, c, m);
      return;
    }
    if (x !== 2 && h & 1 && $)
      if (x === 0)
        $.persisted && !S[Be] ? s(S, c, m) : ($.beforeEnter(S), s(S, c, m), De(() => $.enter(S), k));
      else {
        const { leave: E, delayLeave: J, afterLeave: se } = $, ue = () => {
          u.ctx.isUnmounted ? i(S) : s(S, c, m);
        }, be = () => {
          const me = S._isLeaving || !!S[Be];
          S._isLeaving && S[Be](
            !0
            /* cancelled */
          ), $.persisted && !me ? ue() : E(S, () => {
            ue(), se && se();
          });
        };
        J ? J(S, ue, be) : be();
      }
    else
      s(S, c, m);
  }, Pe = (u, c, m, x = !1, k = !1) => {
    const {
      type: S,
      props: p,
      ref: $,
      children: b,
      dynamicChildren: h,
      shapeFlag: w,
      patchFlag: E,
      dirs: J,
      cacheIndex: se,
      memo: ue
    } = u;
    if ((E === -2 || h && h.hasOnce) && (k = !1), $ != null && (pt(), gn($, null, m, u, !0), ht()), se != null && (!u.ctx || u.ctx === c) && (c.renderCache[se] = void 0), w & 256 && c.ctx.deactivate(u))
      return;
    const be = w & 1 && J, me = !mn(u);
    let $e;
    if (me && ($e = p && p.onVnodeBeforeUnmount) && lt($e, c, u), w & 6)
      B(u.component, m, x);
    else {
      if (w & 128) {
        u.suspense.unmount(m, x);
        return;
      }
      be && It(u, null, c, "beforeUnmount"), w & 64 ? u.type.remove(
        u,
        c,
        m,
        ke,
        x
      ) : h && // #5154
      // when v-once is used inside a block, setBlockTracking(-1) marks the
      // parent block with hasOnce: true
      // so that it doesn't take the fast path during unmount - otherwise
      // components nested in v-once are never unmounted.
      !h.hasOnce && // #1153: fast path should not be taken for non-stable (v-for) fragments
      (S !== re || E > 0 && E & 64) ? z(
        h,
        c,
        m,
        !1,
        !0
      ) : (S === re && E & 384 || !k && w & 16) && z(b, c, m), x && vt(u);
    }
    const Oe = ue != null && se == null;
    (me && ($e = p && p.onVnodeUnmounted) || be || Oe) && De(() => {
      $e && lt($e, c, u), be && It(u, null, c, "unmounted"), Oe && (u.el = null);
    }, m);
  }, vt = (u) => {
    const { type: c, el: m, anchor: x, transition: k } = u, S = c === re;
    if (S && !k) {
      gt(m, x);
      return;
    }
    if (c === _n) {
      M(u), k && !k.persisted && k.afterLeave && k.afterLeave();
      return;
    }
    const p = S ? Cn(u) : u, $ = () => {
      S ? g(m) && gt(m, x) : i(m), k && !k.persisted && k.afterLeave && k.afterLeave();
    };
    if (p && p.shapeFlag & 1 && k && !k.persisted) {
      const { leave: b, delayLeave: h } = k, w = p.el, E = () => b(w, $);
      h ? h(w, $, E) : E();
    } else
      $();
  }, gt = (u, c) => {
    let m;
    for (; u !== c; )
      m = _(u), i(u), u = m;
    i(c);
  }, B = (u, c, m) => {
    const { bum: x, scope: k, job: S, subTree: p, um: $, m: b, a: h } = u;
    Pi(b), Pi(h), x && Bn(x), k.stop(), S ? (S.flags |= 8, Pe(p, u, c, m)) : p && (p.transition = u.vnode.transition, Pe(p, u, c, m)), $ && De($, c);
    const w = () => {
      u.isUnmounted = !0;
    };
    w.flags = 16, De(w, c);
  }, z = (u, c, m, x = !1, k = !1, S = 0) => {
    for (let p = S; p < u.length; p++)
      Pe(u[p], c, m, x, k);
  }, pe = (u) => {
    if (u.shapeFlag & 6)
      return pe(u.component.subTree);
    if (u.shapeFlag & 128)
      return u.suspense.next();
    const c = _(u.anchor || u.el), m = c && c[Er];
    return m ? _(m) : c;
  }, Ge = (u, c, m) => {
    const x = u && c._vnode ? void 0 : u && u.component ? u.component.uid : Sa();
    Cr(() => {
      u == null ? c._vnode && Pe(c._vnode, null, null, !0) : R(
        c._vnode || null,
        u,
        c,
        null,
        null,
        null,
        m
      ), c._vnode = u;
    }, x);
  }, ke = {
    p: R,
    um: Pe,
    m: Ee,
    r: vt,
    mt: ae,
    mc: W,
    pc: N,
    pbc: U,
    n: pe,
    o: e
  };
  return {
    render: Ge,
    hydrate: void 0,
    createApp: ea(Ge)
  };
}
function Ss({ type: e, props: t }, n) {
  return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n;
}
function jt({ effect: e, job: t }, n) {
  n ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function ga(e, t) {
  return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function ho(e, t, n = !1) {
  const s = e.children, i = t.children;
  if (ne(s) && ne(i))
    for (let l = 0; l < s.length; l++) {
      const o = s[l];
      let r = i[l];
      r.shapeFlag & 1 && !r.dynamicChildren && ((r.patchFlag <= 0 || r.patchFlag === 32) && (r = i[l] = ut(i[l]), r.el = o.el), !n && r.patchFlag !== -2 && ho(o, r)), r.type === vs && (r.patchFlag === -1 && (r = i[l] = ut(r)), r.el = o.el), r.type === _n && (r = i[l] = ut(r), r.el = o.el, r.anchor = o.anchor), r.type === je && !r.el && (r.el = o.el);
    }
}
function ma(e) {
  const t = e.slice(), n = [0];
  let s, i, l, o, r;
  const a = e.length;
  for (s = 0; s < a; s++) {
    const v = e[s];
    if (v !== 0) {
      if (i = n[n.length - 1], e[i] < v) {
        t[s] = i, n.push(s);
        continue;
      }
      for (l = 0, o = n.length - 1; l < o; )
        r = l + o >> 1, e[n[r]] < v ? l = r + 1 : o = r;
      v < e[n[l]] && (l > 0 && (t[s] = n[l - 1]), n[l] = s);
    }
  }
  for (l = n.length, o = n[l - 1]; l-- > 0; )
    n[l] = o, o = t[o];
  return n;
}
function vo(e) {
  const t = e.subTree.component;
  if (t)
    return t.asyncDep && !t.asyncResolved ? t : vo(t);
}
function Pi(e) {
  if (e)
    for (let t = 0; t < e.length; t++)
      e[t].flags |= 8;
}
function bn(e) {
  if (e.placeholder)
    return e.placeholder;
  const t = e.component;
  if (t)
    return bn(t.subTree);
  const n = e.suspense;
  return n && n.activeBranch ? bn(n.activeBranch) : null;
}
const go = (e) => e.__isSuspense, ya = /* @__PURE__ */ Symbol("_deferredEnter");
function ba(e, t) {
  t && t.pendingBranch ? ne(e) ? t.effects.push(...e) : t.effects.push(e) : kr(e);
}
const re = /* @__PURE__ */ Symbol.for("v-fgt"), vs = /* @__PURE__ */ Symbol.for("v-txt"), je = /* @__PURE__ */ Symbol.for("v-cmt"), _n = /* @__PURE__ */ Symbol.for("v-stc"), Kt = [];
let ze = null;
function O(e = !1) {
  Kt.push(ze = e ? null : []);
}
function mo() {
  Kt.pop(), ze = Kt[Kt.length - 1] || null;
}
let $n = 1;
function Xn(e, t = !1) {
  $n += e, e < 0 && ze && t && (ze.hasOnce = !0);
}
function yo(e) {
  return e.dynamicChildren = $n > 0 ? ze || Ut : null, mo(), $n > 0 && ze && ze.push(e), e;
}
function D(e, t, n, s, i, l) {
  return yo(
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
function At(e, t, n, s, i) {
  return yo(
    Z(
      e,
      t,
      n,
      s,
      i,
      !0
    )
  );
}
function Mn(e) {
  return e ? e.__v_isVNode === !0 : !1;
}
function Vt(e, t) {
  return e.type === t.type && e.key === t.key;
}
const bo = ({ key: e }) => e ?? null, Wn = ({
  ref: e,
  ref_key: t,
  ref_for: n
}) => (typeof e == "number" && (e = "" + e), e != null ? xe(e) || /* @__PURE__ */ Le(e) || ie(e) ? { i: We, r: e, k: t, f: !!n } : e : null);
function f(e, t = null, n = null, s = 0, i = null, l = e === re ? 0 : 1, o = !1, r = !1) {
  const a = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e,
    props: t,
    key: t && bo(t),
    ref: t && Wn(t),
    scopeId: Ul,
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
    ctx: We
  };
  return r ? (Zn(a, n), l & 128 && e.normalize(a)) : n && (a.shapeFlag |= xe(n) ? 8 : 16), $n > 0 && // avoid a block node from tracking itself
  !o && // has current parent block
  ze && // presence of a patch flag indicates this node needs patching on updates.
  // component nodes also should always be patched, because even if the
  // component doesn't need to update, it needs to persist the instance on to
  // the next vnode so that it can be properly unmounted later.
  (a.patchFlag > 0 || l & 6) && // the EVENTS flag is only for hydration and if it is the only flag, the
  // vnode should not be considered dynamic due to handler caching.
  a.patchFlag !== 32 && ze.push(a), a;
}
const Z = _a;
function _a(e, t = null, n = null, s = 0, i = null, l = !1) {
  if ((!e || e === Zl) && (e = je), Mn(e)) {
    const r = Ot(
      e,
      t,
      !0
      /* mergeRef: true */
    );
    if (n && Zn(r, n), $n > 0 && !l && ze) {
      const a = r.shapeFlag & 6 ? ze.indexOf(e) : -1;
      a > -1 ? ze[a] = r : ze.push(r);
    }
    return r.patchFlag = -2, r;
  }
  if (Pa(e) && (e = e.__vccOpts), t) {
    t = wa(t);
    let { class: r, style: a } = t;
    r && !xe(r) && (t.class = Ue(r)), ve(a) && (/* @__PURE__ */ oi(a) && !ne(a) && (a = Se({}, a)), t.style = Ct(a));
  }
  const o = xe(e) ? 1 : go(e) ? 128 : ds(e) ? 64 : ve(e) ? 4 : ie(e) ? 2 : 0;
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
function wa(e) {
  return e ? /* @__PURE__ */ oi(e) ? Se({}, e) : ro(e) ? Se({}, e[Co] || e) : e : null;
}
function Ot(e, t, n = !1, s = !1) {
  const { props: i, ref: l, patchFlag: o, children: r, transition: a } = e, v = t ? ka(i || {}, t) : i, d = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e.type,
    props: v,
    key: v && bo(v),
    ref: t && t.ref ? (
      // #2078 in the case of <component :is="vnode" ref="extra"/>
      // if the vnode itself already has a ref, cloneVNode will need to merge
      // the refs so the single vnode can be set on multiple refs
      n && l ? ne(l) ? l.concat(Wn(t)) : [l, Wn(t)] : Wn(t)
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
    patchFlag: t && e.type !== re ? o === -1 ? 16 : o | 16 : o,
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
    ssContent: e.ssContent && Ot(e.ssContent),
    ssFallback: e.ssFallback && Ot(e.ssFallback),
    placeholder: e.placeholder,
    el: e.el,
    anchor: e.anchor,
    ctx: e.ctx,
    ce: e.ce,
    cacheIndex: e.cacheIndex
  };
  return a && s && qt(
    d,
    a.clone(d)
  ), d;
}
function he(e = " ", t = 0) {
  return Z(vs, null, e, t);
}
function xa(e, t) {
  const n = Z(_n, null, e);
  return n.staticCount = t, n;
}
function le(e = "", t = !1) {
  return t ? (O(), At(je, null, e)) : Z(je, null, e);
}
function at(e) {
  return e == null || typeof e == "boolean" ? Z(je) : ne(e) ? Z(
    re,
    null,
    // #3666, avoid reference pollution when reusing vnode
    e.slice()
  ) : Mn(e) ? ut(e) : Z(vs, null, String(e));
}
function ut(e) {
  return e.el === null && e.patchFlag !== -1 || e.memo ? e : Ot(e);
}
function Zn(e, t) {
  let n = 0;
  const { shapeFlag: s } = e;
  if (t == null)
    t = null;
  else if (ne(t))
    n = 16;
  else if (typeof t == "object")
    if (s & 65) {
      const i = t.default;
      i && (i._c && (i._d = !1), Zn(e, i()), i._c && (i._d = !0));
      return;
    } else {
      n = 32;
      const i = t._;
      !i && !ro(t) ? t._ctx = We : i === 3 && We && (We.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
    }
  else if (ie(t)) {
    if (s & 65) {
      Zn(e, { default: t });
      return;
    }
    t = { default: t, _ctx: We }, n = 32;
  } else
    t = String(t), s & 64 ? (n = 16, t = [he(t)]) : n = 8;
  e.children = t, e.shapeFlag |= n;
}
function ka(...e) {
  const t = {};
  for (let n = 0; n < e.length; n++) {
    const s = e[n];
    for (const i in s)
      if (i === "class")
        t.class !== s.class && (t.class = Ue([t.class, s.class]));
      else if (i === "style")
        t.style = Ct([t.style, s.style]);
      else if (ss(i)) {
        const l = t[i], o = s[i];
        o && l !== o && !(ne(l) && l.includes(o)) ? t[i] = l ? [].concat(l, o) : o : o == null && l == null && // mergeProps({ 'onUpdate:modelValue': undefined }) should not retain
        // the model listener.
        !is(i) && (t[i] = o);
      } else i !== "" && (t[i] = s[i]);
  }
  return t;
}
function lt(e, t, n, s = null) {
  Je(e, t, 7, [
    n,
    s
  ]);
}
const Ca = /* @__PURE__ */ to();
let _o = 0;
function Sa() {
  return _o;
}
function $a(e, t, n) {
  const s = e.type, i = (t ? t.appContext : e.appContext) || Ca, l = {
    uid: _o++,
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
    scope: new bl(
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
    propsOptions: uo(s, i),
    emitsOptions: no(s, i),
    // emit
    emit: null,
    // to be set immediately
    emitted: null,
    // props default value
    propsDefaults: _e,
    // inheritAttrs
    inheritAttrs: s.inheritAttrs,
    // state
    ctx: _e,
    data: _e,
    props: _e,
    attrs: _e,
    slots: _e,
    refs: _e,
    setupState: _e,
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
  return l.ctx = { _: l }, l.root = t ? t.root : l, l.emit = na.bind(null, l), e.ce && e.ce(l), l;
}
let Ie = null;
const wo = () => Ie || We;
let Qn, Tn;
{
  const e = rs(), t = (n, s) => {
    let i;
    return (i = e[n]) || (i = e[n] = []), i.push(s), (l) => {
      i.length > 1 ? i.forEach((o) => o(l)) : i[0](l);
    };
  };
  Qn = t(
    "__VUE_INSTANCE_SETTERS__",
    (n) => Ie = n
  ), Tn = t(
    "__VUE_SSR_SETTERS__",
    (n) => En = n
  );
}
const On = (e) => {
  const t = Ie;
  return Qn(e), e.scope.on(), () => {
    e.scope.off(), Qn(t);
  };
}, Oi = () => {
  Ie && Ie.scope.off(), Qn(null);
};
function xo(e) {
  return e.vnode.shapeFlag & 4;
}
let En = !1;
function Ma(e, t = !1, n = !1) {
  t && Tn(t);
  const { props: s, children: i } = e.vnode, l = xo(e);
  aa(e, s, l, t), da(e, i, n || t);
  const o = l ? Ta(e, t) : void 0;
  return t && Tn(!1), o;
}
function Ta(e, t) {
  const n = e.type;
  e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, Kr);
  const { setup: s } = n;
  if (s) {
    pt();
    const i = e.setupContext = s.length > 1 ? Aa(e) : null, l = On(e), o = Ln(
      s,
      e,
      0,
      [
        e.props,
        i
      ]
    ), r = fl(o);
    if (ht(), l(), (r || e.sp) && !mn(e) && Jl(e), r) {
      if (o.then(Oi, Oi), t)
        return o.then((a) => {
          Tn(!0);
          try {
            Ri(e, a, t);
          } finally {
            Tn(!1);
          }
        }).catch((a) => {
          cs(a, e, 0, void 0, !0), e.ssrRender = (v, d) => d("<!---->");
        });
      e.asyncDep = o;
    } else
      Ri(e, o);
  } else
    ko(e);
}
function Ri(e, t, n) {
  ie(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : ve(t) && (e.setupState = Fl(t)), ko(e);
}
function ko(e, t, n) {
  const s = e.type;
  e.render || (e.render = s.render || ft);
  {
    const i = On(e);
    pt();
    try {
      Gr(e);
    } finally {
      ht(), i();
    }
  }
}
const Co = /* @__PURE__ */ Symbol(), Ea = {
  get(e, t) {
    return Re(e, "get", ""), t === Co ? e : e[t];
  }
};
function Aa(e) {
  const t = (n) => {
    e.exposed = n || {};
  };
  return {
    attrs: new Proxy(e.attrs, Ea),
    slots: e.slots,
    emit: e.emit,
    expose: t
  };
}
function gs(e) {
  return e.exposed ? e.exposeProxy || (e.exposeProxy = new Proxy(Fl(hr(e.exposed)), {
    get(t, n) {
      if (n in t)
        return t[n];
      if (n in yn)
        return yn[n](e);
    },
    has(t, n) {
      return n in t || n in yn;
    }
  })) : e.proxy;
}
function La(e, t = !0) {
  return ie(e) ? e.displayName || e.name : e.name || t && e.__name;
}
function Pa(e) {
  return ie(e) && "__vccOpts" in e;
}
const Ae = (e, t) => /* @__PURE__ */ yr(e, t, En);
function es(e, t, n) {
  try {
    Xn(-1);
    const s = arguments.length;
    return s === 2 ? ve(t) && !ne(t) ? Mn(t) ? Z(e, null, [t]) : Z(e, t) : Z(e, null, t) : (s > 3 ? n = Array.prototype.slice.call(arguments, 2) : s === 3 && Mn(n) && (n = [n]), Z(e, t, n));
  } finally {
    Xn(1);
  }
}
const Oa = "3.5.48";
let qs;
const Ii = typeof window < "u" && window.trustedTypes;
if (Ii)
  try {
    qs = /* @__PURE__ */ Ii.createPolicy("vue", {
      createHTML: (e) => e
    });
  } catch {
  }
const So = qs ? (e) => qs.createHTML(e) : (e) => e, Ra = "http://www.w3.org/2000/svg", Ia = "http://www.w3.org/1998/Math/MathML", _t = typeof document < "u" ? document : null, ji = _t && /* @__PURE__ */ _t.createElement("template"), ja = {
  insert: (e, t, n) => {
    t.insertBefore(e, n || null);
  },
  remove: (e) => {
    const t = e.parentNode;
    t && t.removeChild(e);
  },
  createElement: (e, t, n, s) => {
    const i = t === "svg" ? _t.createElementNS(Ra, e) : t === "mathml" ? _t.createElementNS(Ia, e) : n ? _t.createElement(e, { is: n }) : _t.createElement(e);
    return e === "select" && s && s.multiple != null && i.setAttribute("multiple", s.multiple), i;
  },
  createText: (e) => _t.createTextNode(e),
  createComment: (e) => _t.createComment(e),
  setText: (e, t) => {
    e.nodeValue = t;
  },
  setElementText: (e, t) => {
    e.textContent = t;
  },
  parentNode: (e) => e.parentNode,
  nextSibling: (e) => e.nextSibling,
  querySelector: (e) => _t.querySelector(e),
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
      ji.innerHTML = So(
        s === "svg" ? `<svg>${e}</svg>` : s === "mathml" ? `<math>${e}</math>` : e
      );
      const r = ji.content;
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
}, Mt = "transition", rn = "animation", An = /* @__PURE__ */ Symbol("_vtc"), $o = {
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
}, Fa = /* @__PURE__ */ Se(
  {},
  ql,
  $o
), Da = (e) => (e.displayName = "Transition", e.props = Fa, e), Fi = /* @__PURE__ */ Da(
  (e, { slots: t }) => es(Pr, Na(e), t)
), Ft = (e, t = []) => {
  ne(e) ? e.forEach((n) => n(...t)) : e && e(...t);
}, Di = (e) => e ? ne(e) ? e.some((t) => t.length > 1) : e.length > 1 : !1;
function Na(e) {
  const t = {};
  for (const L in e)
    L in $o || (t[L] = e[L]);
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
    appearActiveClass: v = o,
    appearToClass: d = r,
    leaveFromClass: g = `${n}-leave-from`,
    leaveActiveClass: _ = `${n}-leave-active`,
    leaveToClass: P = `${n}-leave-to`
  } = e, T = Ha(i), R = T && T[0], j = T && T[1], {
    onBeforeEnter: q,
    onEnter: F,
    onEnterCancelled: G,
    onLeave: M,
    onLeaveCancelled: K,
    onBeforeAppear: A = q,
    onAppear: V = F,
    onAppearCancelled: W = G
  } = t, I = (L, Q, ae, Te) => {
    L._enterResolve = void 0, L._enterCancelled = Te, Dt(L, Q ? d : r), Dt(L, Q ? v : o), ae && ae();
  }, U = (L, Q) => {
    L._leaveResolve = void 0, L._isLeaving = !1, Dt(L, g), Dt(L, P), Dt(L, _), Q && Q();
  }, H = (L) => (Q, ae) => {
    const Te = L ? V : F, Y = () => {
      Q._enterResolve === Y && I(Q, L, ae);
    };
    Q._enterResolve = Y, Ft(Te, [Q, Y]), Ni(() => {
      Dt(Q, L ? a : l), Q._enterResolve === Y && (bt(Q, L ? d : r), Di(Te) || Hi(Q, s, R, Y));
    });
  };
  return Se(t, {
    onBeforeEnter(L) {
      Ft(q, [L]), bt(L, l), bt(L, o);
    },
    onBeforeAppear(L) {
      Ft(A, [L]), bt(L, a), bt(L, v);
    },
    onEnter: H(!1),
    onAppear: H(!0),
    onLeave(L, Q) {
      L._isLeaving = !0;
      const ae = () => {
        L._leaveResolve === ae && U(L, Q);
      };
      L._leaveResolve = ae, bt(L, g), L._enterCancelled ? (bt(L, _), Ui(L)) : (Ui(L), bt(L, _)), Ni(() => {
        L._leaveResolve === ae && (Dt(L, g), bt(L, P), Di(M) || Hi(L, s, j, ae));
      }), Ft(M, [L, ae]);
    },
    onEnterCancelled(L) {
      I(L, !1, void 0, !0), Ft(G, [L]);
    },
    onAppearCancelled(L) {
      I(L, !0, void 0, !0), Ft(W, [L]);
    },
    onLeaveCancelled(L) {
      U(L), Ft(K, [L]);
    }
  });
}
function Ha(e) {
  if (e == null)
    return null;
  if (ve(e))
    return [$s(e.enter), $s(e.leave)];
  {
    const t = $s(e);
    return [t, t];
  }
}
function $s(e) {
  return Ho(e);
}
function bt(e, t) {
  t.split(/\s+/).forEach((n) => n && e.classList.add(n)), (e[An] || (e[An] = /* @__PURE__ */ new Set())).add(t);
}
function Dt(e, t) {
  t.split(/\s+/).forEach((s) => s && e.classList.remove(s));
  const n = e[An];
  n && (n.delete(t), n.size || (e[An] = void 0));
}
function Ni(e) {
  requestAnimationFrame(() => {
    requestAnimationFrame(e);
  });
}
let Va = 0;
function Hi(e, t, n, s) {
  const i = e._endId = ++Va, l = () => {
    i === e._endId && s();
  };
  if (n != null)
    return setTimeout(l, n);
  const { type: o, timeout: r, propCount: a } = Ba(e, t);
  if (!o)
    return s();
  const v = o + "end";
  let d = 0;
  const g = () => {
    e.removeEventListener(v, _), l();
  }, _ = (P) => {
    P.target === e && ++d >= a && g();
  };
  setTimeout(() => {
    d < a && g();
  }, r + 1), e.addEventListener(v, _);
}
function Ba(e, t) {
  const n = window.getComputedStyle(e), s = (T) => (n[T] || "").split(", "), i = s(`${Mt}Delay`), l = s(`${Mt}Duration`), o = Vi(i, l), r = s(`${rn}Delay`), a = s(`${rn}Duration`), v = Vi(r, a);
  let d = null, g = 0, _ = 0;
  t === Mt ? o > 0 && (d = Mt, g = o, _ = l.length) : t === rn ? v > 0 && (d = rn, g = v, _ = a.length) : (g = Math.max(o, v), d = g > 0 ? o > v ? Mt : rn : null, _ = d ? d === Mt ? l.length : a.length : 0);
  const P = d === Mt && /\b(?:transform|all)(?:,|$)/.test(
    s(`${Mt}Property`).toString()
  );
  return {
    type: d,
    timeout: g,
    propCount: _,
    hasTransform: P
  };
}
function Vi(e, t) {
  for (; e.length < t.length; )
    e = e.concat(e);
  return Math.max(...t.map((n, s) => Bi(n) + Bi(e[s])));
}
function Bi(e) {
  return e === "auto" ? 0 : Number(e.slice(0, -1).replace(",", ".")) * 1e3;
}
function Ui(e) {
  return (e ? e.ownerDocument : document).body.offsetHeight;
}
function Ua(e, t, n) {
  const s = e[An];
  s && (t = (t ? [t, ...s] : [...s]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
}
const ts = /* @__PURE__ */ Symbol("_vod"), Mo = /* @__PURE__ */ Symbol("_vsh"), Wa = {
  // used for prop mismatch check during hydration
  name: "show",
  beforeMount(e, { value: t }, n) {
    e[ts] = za(e, n);
    const { transition: s } = n;
    s && t ? s.beforeEnter(e) : an(e, t);
  },
  mounted(e, { value: t }, { transition: n }) {
    n && t && n.enter(e);
  },
  updated(e, { value: t, oldValue: n }, { transition: s }) {
    !t != !n && (s ? t ? (s.beforeEnter(e), an(e, !0), s.enter(e)) : s.leave(e, () => {
      an(e, !1);
    }) : an(e, t));
  },
  beforeUnmount(e, { value: t }) {
    an(e, t);
  }
};
function an(e, t) {
  e.style.display = t ? e[ts] : "none", e[Mo] = !t;
}
let Fn;
function za(e, { props: t }) {
  let n = e.style.display;
  const s = t && t.style;
  return n === "none" && s && (To(Fn || (Fn = document.createElement("div")), null, s), n = Fn.style.display, Fn.style.cssText = ""), n === "none" ? "" : n;
}
const qa = /* @__PURE__ */ Symbol(""), Ka = /(?:^|;)\s*display\s*:/;
function To(e, t, n) {
  const s = e.style, i = xe(n);
  let l = !1;
  if (n && !i) {
    if (t)
      if (xe(t))
        for (const o of t.split(";")) {
          const r = o.slice(0, o.indexOf(":")).trim();
          n[r] == null && fn(s, r, "");
        }
      else
        for (const o in t)
          n[o] == null && fn(s, o, "");
    for (const o in n) {
      o === "display" && (l = !0);
      const r = n[o];
      r != null ? Ya(
        e,
        o,
        !xe(t) && t ? t[o] : void 0,
        r
      ) || fn(s, o, r) : fn(s, o, "");
    }
  } else if (i) {
    if (t !== n) {
      const o = s[qa];
      o && (n += ";" + o), s.cssText = n, l = Ka.test(n);
    }
  } else t && e.removeAttribute("style");
  ts in e && ((!i || t !== n) && (e[ts] = l ? s.display : ""), e[Mo] && (s.display = "none"));
}
const Dn = /\s*!important$/;
function fn(e, t, n) {
  if (ne(n))
    n.forEach((s) => fn(e, t, s));
  else if (n == null && (n = ""), t.startsWith("--"))
    Dn.test(n) ? e.setProperty(t, n.replace(Dn, ""), "important") : e.setProperty(t, n);
  else {
    const s = Ga(e, t);
    Dn.test(n) ? e.setProperty(
      Rt(s),
      n.replace(Dn, ""),
      "important"
    ) : e[s] = n;
  }
}
const Wi = ["Webkit", "Moz", "ms"], Ms = {};
function Ga(e, t) {
  const n = Ms[t];
  if (n)
    return n;
  let s = He(t);
  if (s !== "filter" && s in e)
    return Ms[t] = s;
  s = os(s);
  for (let i = 0; i < Wi.length; i++) {
    const l = Wi[i] + s;
    if (l in e)
      return Ms[t] = l;
  }
  return t;
}
function Ya(e, t, n, s) {
  return e.tagName === "TEXTAREA" && (t === "width" || t === "height") && xe(s) && n === s;
}
const zi = "http://www.w3.org/1999/xlink";
function qi(e, t, n, s, i, l = qo(t)) {
  s && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(zi, t.slice(6, t.length)) : e.setAttributeNS(zi, t, n) : n == null || l && !vl(n) ? e.removeAttribute(t) : e.setAttribute(
    t,
    l ? "" : dt(n) ? String(n) : n
  );
}
function Ki(e, t, n, s, i) {
  if (t === "innerHTML" || t === "textContent") {
    n != null && (e[t] = t === "innerHTML" ? So(n) : n);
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
    r === "boolean" ? n = vl(n) : n == null && r === "string" ? (n = "", o = !0) : r === "number" && (n = 0, o = !0);
  }
  try {
    e[t] = n;
  } catch {
  }
  o && e.removeAttribute(i || t);
}
function Bt(e, t, n, s) {
  e.addEventListener(t, n, s);
}
function Ja(e, t, n, s) {
  e.removeEventListener(t, n, s);
}
const Gi = /* @__PURE__ */ Symbol("_vei");
function Xa(e, t, n, s, i = null) {
  const l = e[Gi] || (e[Gi] = {}), o = l[t];
  if (s && o)
    o.value = s;
  else {
    const [r, a] = eu(t);
    if (s) {
      const v = l[t] = su(
        s,
        i
      );
      Bt(e, r, v, a);
    } else o && (Ja(e, r, o, a), l[t] = void 0);
  }
}
const Za = /(Once|Passive|Capture)$/, Qa = /^on:?(?:Once|Passive|Capture)$/;
function eu(e) {
  let t, n;
  for (; (n = e.match(Za)) && !Qa.test(e); )
    t || (t = {}), e = e.slice(0, e.length - n[1].length), t[n[1].toLowerCase()] = !0;
  return [e[2] === ":" ? e.slice(3) : Rt(e.slice(2)), t];
}
let Ts = 0;
const tu = /* @__PURE__ */ Promise.resolve(), nu = () => Ts || (tu.then(() => Ts = 0), Ts = Date.now());
function su(e, t) {
  const n = (s) => {
    if (!s._vts)
      s._vts = Date.now();
    else if (s._vts <= n.attached)
      return;
    const i = n.value;
    if (ne(i)) {
      const l = s.stopImmediatePropagation;
      s.stopImmediatePropagation = () => {
        l.call(s), s._stopped = !0;
      };
      const o = i.slice(), r = [s];
      for (let a = 0; a < o.length && !s._stopped; a++) {
        const v = o[a];
        v && Je(
          v,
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
  return n.value = e, n.attached = nu(), n;
}
const Yi = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // lowercase letter
e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, iu = (e, t, n, s, i, l) => {
  const o = i === "svg";
  t === "class" ? Ua(e, s, o) : t === "style" ? To(e, n, s) : ss(t) ? is(t) || Xa(e, t, n, s, l) : (t[0] === "." ? (t = t.slice(1), !0) : t[0] === "^" ? (t = t.slice(1), !1) : lu(e, t, s, o)) ? (Ki(e, t, s), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && qi(e, t, s, o, l, t !== "value")) : /* #11081 force set props for possible async custom element */ e._isVueCE && // #12408 check if it's declared prop or it's async custom element
  (ou(e, t) || // @ts-expect-error _def is private
  e._def.__asyncLoader && (/[A-Z]/.test(t) || !xe(s))) ? Ki(e, He(t), s, l, t) : (t === "true-value" ? e._trueValue = s : t === "false-value" && (e._falseValue = s), qi(e, t, s, o));
};
function lu(e, t, n, s) {
  if (s)
    return !!(t === "innerHTML" || t === "textContent" || t in e && Yi(t) && ie(n));
  if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "sandbox" && e.tagName === "IFRAME" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA")
    return !1;
  if (t === "width" || t === "height") {
    const i = e.tagName;
    if (i === "IMG" || i === "VIDEO" || i === "CANVAS" || i === "SOURCE")
      return !1;
  }
  return Yi(t) && xe(n) ? !1 : t in e;
}
function ou(e, t) {
  const n = (
    // @ts-expect-error _def is private
    e._def.props
  );
  if (!n)
    return !1;
  const s = He(t);
  return Array.isArray(n) ? n.some((i) => He(i) === s) : Object.keys(n).some((i) => He(i) === s);
}
const ns = (e) => {
  const t = e.props["onUpdate:modelValue"] || !1;
  return ne(t) ? (n) => Bn(t, n) : t;
};
function ru(e) {
  e.target.composing = !0;
}
function Ji(e) {
  const t = e.target;
  t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
const Wt = /* @__PURE__ */ Symbol("_assign"), Nn = /* @__PURE__ */ Symbol("_initialValue");
function Es(e, t, n) {
  return t && (e = e.trim()), n && (e = Qs(e)), e;
}
const Yt = {
  created(e, { modifiers: { lazy: t, trim: n, number: s } }, i) {
    e.parentNode && (e.type === "text" ? e[Nn] = e.defaultValue.replace(/[\r\n]/g, "") : e.type === "textarea" && (e[Nn] = e.defaultValue.replace(/\r\n?/g, `
`))), e[Wt] = ns(i);
    const l = s || i.props && i.props.type === "number";
    Bt(e, t ? "change" : "input", (o) => {
      o.target.composing || e[Wt](Es(e.value, n, l));
    }), (n || l) && Bt(e, "change", () => {
      e.value = Es(e.value, n, l);
    }), t || (Bt(e, "compositionstart", ru), Bt(e, "compositionend", Ji), Bt(e, "change", Ji));
  },
  // set value on mounted so it's after min/max for type="range"
  mounted(e, { value: t, modifiers: { trim: n, number: s } }) {
    const i = t ?? "", l = e[Nn];
    delete e[Nn], l !== void 0 && (e.type === "text" || e.type === "textarea") && e.value !== l ? e[Wt](Es(e.value, n, s)) : e.value = i;
  },
  beforeUpdate(e, { value: t, oldValue: n, modifiers: { lazy: s, trim: i, number: l } }, o) {
    if (e[Wt] = ns(o), e.composing) return;
    const r = (l || e.type === "number") && !/^0\d/.test(e.value) ? Qs(e.value) : e.value, a = t ?? "";
    if (r === a)
      return;
    const v = e.getRootNode();
    (v instanceof Document || v instanceof ShadowRoot) && v.activeElement === e && e.type !== "range" && (s && t === n || i && e.value.trim() === a) || (e.value = a);
  }
}, au = {
  // #4096 array checkboxes need to be deep traversed
  deep: !0,
  created(e, t, n) {
    e[Wt] = ns(n), Bt(e, "change", () => {
      const s = e._modelValue, i = uu(e), l = e.checked, o = e[Wt];
      if (ne(s)) {
        const r = gl(s, i), a = r !== -1;
        if (l && !a)
          o(s.concat(i));
        else if (!l && a) {
          const v = [...s];
          v.splice(r, 1), o(v);
        }
      } else if (Qt(s)) {
        const r = new Set(s);
        l ? r.add(i) : r.delete(i), o(r);
      } else
        o(Eo(e, l));
    });
  },
  // set initial checked on mount to wait for true-value/false-value
  mounted: Xi,
  beforeUpdate(e, t, n) {
    e[Wt] = ns(n), Xi(e, t, n);
  }
};
function Xi(e, { value: t, oldValue: n }, s) {
  e._modelValue = t;
  let i;
  if (ne(t))
    i = gl(t, s.props.value) > -1;
  else if (Qt(t))
    i = t.has(s.props.value);
  else {
    if (t === n) return;
    i = sn(t, Eo(e, !0));
  }
  e.checked !== i && (e.checked = i);
}
function uu(e) {
  return "_value" in e ? e._value : e.value;
}
function Eo(e, t) {
  const n = t ? "_trueValue" : "_falseValue";
  return n in e ? e[n] : t;
}
const cu = ["ctrl", "shift", "alt", "meta"], fu = {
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
  exact: (e, t) => cu.some((n) => e[`${n}Key`] && !t.includes(n))
}, et = (e, t) => {
  if (!e) return e;
  const n = e._withMods || (e._withMods = {}), s = t.join(".");
  return n[s] || (n[s] = ((i, ...l) => {
    for (let o = 0; o < t.length; o++) {
      const r = fu[t[o]];
      if (r && r(i, t)) return;
    }
    return e(i, ...l);
  }));
}, du = {
  esc: "escape",
  space: " ",
  up: "arrow-up",
  left: "arrow-left",
  right: "arrow-right",
  down: "arrow-down",
  delete: "backspace"
}, Hn = (e, t) => {
  const n = e._withKeys || (e._withKeys = {}), s = t.join("."), i = n[s];
  if (i) return i;
  const l = t.some((o) => o === "left" || o === "right");
  return n[s] = ((o) => {
    if (!("key" in o))
      return l ? e(o) : void 0;
    const r = Rt(o.key);
    if (t.some(
      (a) => a === r || du[a] === r
    ))
      return e(o);
  });
}, pu = /* @__PURE__ */ Se({ patchProp: iu }, ja);
let Zi;
function hu() {
  return Zi || (Zi = ha(pu));
}
const vu = ((...e) => {
  const t = hu().createApp(...e), { mount: n } = t;
  return t.mount = (s) => {
    const i = mu(s);
    if (!i) return;
    const l = t._component;
    !ie(l) && !l.render && !l.template && (l.template = i.innerHTML), i.nodeType === 1 && (i.textContent = "");
    const o = n(i, !1, gu(i));
    return i instanceof Element && (i.removeAttribute("v-cloak"), i.setAttribute("data-v-app", "")), o;
  }, t;
});
function gu(e) {
  if (e instanceof SVGElement)
    return "svg";
  if (typeof MathMLElement == "function" && e instanceof MathMLElement)
    return "mathml";
}
function mu(e) {
  return xe(e) ? document.querySelector(e) : e;
}
const Qi = (e) => e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), yu = (e) => e.replace(
  /^([A-Z])|[\s-_]+(\w)/g,
  (t, n, s) => s ? s.toUpperCase() : n.toLowerCase()
), bu = (e) => {
  const t = yu(e);
  return t.charAt(0).toUpperCase() + t.slice(1);
}, _u = (...e) => e.filter((t, n, s) => !!t && t.trim() !== "" && s.indexOf(t) === n).join(" ").trim();
var Vn = {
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
const wu = ({ size: e, strokeWidth: t = 2, absoluteStrokeWidth: n, color: s, iconNode: i, name: l, class: o, ...r }, { slots: a }) => es(
  "svg",
  {
    ...Vn,
    width: e || Vn.width,
    height: e || Vn.height,
    stroke: s || Vn.stroke,
    "stroke-width": n ? Number(t) * 24 / Number(e) : t,
    class: _u(
      "lucide",
      ...l ? [`lucide-${Qi(bu(l))}-icon`, `lucide-${Qi(l)}`] : ["lucide-icon"]
    ),
    ...r
  },
  [...i.map((v) => es(...v)), ...a.default ? [a.default()] : []]
);
const de = (e, t) => (n, { slots: s }) => es(
  wu,
  {
    ...n,
    iconNode: t,
    name: e
  },
  s
);
const xu = de("arrow-down-wide-narrow", [
  ["path", { d: "m3 16 4 4 4-4", key: "1co6wj" }],
  ["path", { d: "M7 20V4", key: "1yoxec" }],
  ["path", { d: "M11 4h10", key: "1w87gc" }],
  ["path", { d: "M11 8h7", key: "djye34" }],
  ["path", { d: "M11 12h4", key: "q8tih4" }]
]);
const As = de("arrow-right", [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "m12 5 7 7-7 7", key: "xquz4c" }]
]);
const Ks = de("arrow-up-right", [
  ["path", { d: "M7 7h10v10", key: "1tivn9" }],
  ["path", { d: "M7 17 17 7", key: "1vkiza" }]
]);
const ku = de("building-2", [
  ["path", { d: "M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z", key: "1b4qmf" }],
  ["path", { d: "M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2", key: "i71pzd" }],
  ["path", { d: "M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2", key: "10jefs" }],
  ["path", { d: "M10 6h4", key: "1itunk" }],
  ["path", { d: "M10 10h4", key: "tcdvrf" }],
  ["path", { d: "M10 14h4", key: "kelpxr" }],
  ["path", { d: "M10 18h4", key: "1ulq68" }]
]);
const Cu = de("check", [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]);
const Gs = de("chevron-left", [
  ["path", { d: "m15 18-6-6 6-6", key: "1wnfg3" }]
]);
const Ys = de("chevron-right", [
  ["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]
]);
const el = de("eye-off", [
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
const Su = de("file-box", [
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
const Ao = de("folder-open", [
  [
    "path",
    {
      d: "m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2",
      key: "usdka0"
    }
  ]
]);
const $u = de("folder-search", [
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
const Mu = de("folder", [
  [
    "path",
    {
      d: "M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z",
      key: "1kt360"
    }
  ]
]);
const Tu = de("gallery-horizontal-end", [
  ["path", { d: "M2 7v10", key: "a2pl2d" }],
  ["path", { d: "M6 5v14", key: "1kq3d7" }],
  ["rect", { width: "12", height: "18", x: "10", y: "3", rx: "2", key: "13i7bc" }]
]);
const Eu = de("grid-3x3", [
  ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
  ["path", { d: "M3 9h18", key: "1pudct" }],
  ["path", { d: "M3 15h18", key: "5xshup" }],
  ["path", { d: "M9 3v18", key: "fh3hqa" }],
  ["path", { d: "M15 3v18", key: "14nvp0" }]
]);
const Au = de("image-plus", [
  ["path", { d: "M16 5h6", key: "1vod17" }],
  ["path", { d: "M19 2v6", key: "4bpg5p" }],
  ["path", { d: "M21 11.5V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7.5", key: "1ue2ih" }],
  ["path", { d: "m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21", key: "1xmnt7" }],
  ["circle", { cx: "9", cy: "9", r: "2", key: "af1f0g" }]
]);
const Lu = de("languages", [
  ["path", { d: "m5 8 6 6", key: "1wu5hv" }],
  ["path", { d: "m4 14 6-6 2-3", key: "1k1g8d" }],
  ["path", { d: "M2 5h12", key: "or177f" }],
  ["path", { d: "M7 2h1", key: "1t2jsx" }],
  ["path", { d: "m22 22-5-10-5 10", key: "don7ne" }],
  ["path", { d: "M14 18h6", key: "1m8k6r" }]
]);
const Pu = de("layers", [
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
const tl = de("library-big", [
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
const nl = de("loader-circle", [
  ["path", { d: "M21 12a9 9 0 1 1-6.219-8.56", key: "13zald" }]
]);
const Ou = de("minus", [["path", { d: "M5 12h14", key: "1ays0h" }]]);
const Ru = de("pencil", [
  [
    "path",
    {
      d: "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",
      key: "1a8usu"
    }
  ],
  ["path", { d: "m15 5 4 4", key: "1mk7zo" }]
]);
const Ls = de("plus", [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "M12 5v14", key: "s699le" }]
]);
const Iu = de("refresh-cw", [
  ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
  ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
  ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
  ["path", { d: "M8 16H3v5", key: "1cv678" }]
]);
const ju = de("scan", [
  ["path", { d: "M3 7V5a2 2 0 0 1 2-2h2", key: "aa7l1z" }],
  ["path", { d: "M17 3h2a2 2 0 0 1 2 2v2", key: "4qcy5o" }],
  ["path", { d: "M21 17v2a2 2 0 0 1-2 2h-2", key: "6vwrx8" }],
  ["path", { d: "M7 21H5a2 2 0 0 1-2-2v-2", key: "ioqczr" }]
]);
const Fu = de("search", [
  ["path", { d: "m21 21-4.34-4.34", key: "14j7rj" }],
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }]
]);
const Du = de("settings-2", [
  ["path", { d: "M14 17H5", key: "gfn3mx" }],
  ["path", { d: "M19 7h-9", key: "6i9tg" }],
  ["circle", { cx: "17", cy: "17", r: "3", key: "18b49y" }],
  ["circle", { cx: "7", cy: "7", r: "3", key: "dfmy0x" }]
]);
const Nu = de("sliders-horizontal", [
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
const Hu = de("square", [
  ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }]
]);
const Vu = de("volume-2", [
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
const Bu = de("volume-x", [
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
const tn = de("x", [
  ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
  ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
]);
const Uu = de("zoom-in", [
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }],
  ["line", { x1: "21", x2: "16.65", y1: "21", y2: "16.65", key: "13gj7c" }],
  ["line", { x1: "11", x2: "11", y1: "8", y2: "14", key: "1vmskp" }],
  ["line", { x1: "8", x2: "14", y1: "11", y2: "11", key: "durymu" }]
]);
const Wu = de("zoom-out", [
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }],
  ["line", { x1: "21", x2: "16.65", y1: "21", y2: "16.65", key: "13gj7c" }],
  ["line", { x1: "8", x2: "14", y1: "11", y2: "11", key: "durymu" }]
]), zu = { class: "firm" }, qu = ["src"], Ku = { class: "monogram" }, Gu = ["src"], Yu = { class: "row" }, Ju = {
  key: 0,
  class: "tag firmKind"
}, Xu = { key: 0 }, Zu = { key: 1 }, Qu = { class: "tools" }, ec = ["href"], tc = ["href"], nc = { class: "row" }, sc = { class: "row" }, ic = ["src"], lc = ["value"], oc = ["value"], rc = { class: "row" }, ac = { role: "alert" }, uc = ["disabled"], cc = /* @__PURE__ */ Pn({
  __name: "Studio",
  props: {
    firm: {},
    title: {},
    background: {}
  },
  setup(e) {
    const t = e, n = /* @__PURE__ */ ee(), s = /* @__PURE__ */ ee(!1), i = /* @__PURE__ */ ee(""), l = /* @__PURE__ */ ee(""), o = { company: "公司", circle: "社团", person: "个人", unknown: "未分类" }, r = { dlsite: "DLsite 全部作品", steam: "Steam 开发者页", itch: "itch.io", official: "官网", twitter: "X / Twitter", website: "官网", youtube: "YouTube", pixiv: "Pixiv", ci_en: "Ci-en" }, a = Ae(() => o[t.firm.type || ""] || ""), v = Ae(() => Object.entries(t.firm.links || {}).filter(([, R]) => /^https?:\/\//i.test(R))), d = Ae(() => t.firm.logo ? "data:image/png;base64," + t.firm.logo : ""), g = Ae(() => t.firm.aliases?.filter((R) => R !== t.title).join("  ·  "));
    function _() {
      const R = n.value.querySelector("form");
      R.reset(), R.elements.namedItem("desc").value = t.firm.desc || "", R.elements.namedItem("homepage").value = t.firm.homepage || "", l.value = d.value, i.value = "", n.value.showModal();
    }
    async function P(R) {
      const j = R.target.files?.[0];
      if (!j) return;
      if (j.size > 2 * 1024 * 1024) {
        i.value = "图片不能超过 2 MB";
        return;
      }
      const q = new FileReader();
      q.onload = () => {
        l.value = String(q.result), i.value = "";
      }, q.readAsDataURL(j);
    }
    async function T(R) {
      const j = new FormData(R.target), q = { desc: j.get("desc"), homepage: j.get("homepage") };
      l.value !== d.value && (q.logo = l.value.split(",")[1] || ""), s.value = !0;
      try {
        const { id: F, revision: G } = t.firm, M = await fetch("/api/studio", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: F, expected: G, patch: q }) });
        if (!M.ok) throw Error((await M.json()).error);
        location.reload();
      } catch (F) {
        i.value = String(F), s.value = !1;
      }
    }
    return (R, j) => (O(), D(re, null, [
      f("section", zu, [
        e.background ? (O(), D("img", {
          key: 0,
          class: "firmBackdrop",
          src: e.background,
          alt: ""
        }, null, 8, qu)) : le("", !0),
        f("div", Ku, [
          d.value ? (O(), D("img", {
            key: 0,
            src: d.value,
            alt: ""
          }, null, 8, Gu)) : (O(), D(re, { key: 1 }, [
            he(X(e.title.slice(0, 1)), 1)
          ], 64))
        ]),
        f("div", null, [
          f("div", Yu, [
            f("span", null, [
              j[2] || (j[2] = f("a", { href: "#/studios" }, "← 全部厂商", -1)),
              a.value ? (O(), D("span", Ju, X(a.value), 1)) : le("", !0)
            ]),
            e.firm.revision ? (O(), D("button", {
              key: 0,
              class: "editFirm",
              onClick: _
            }, [
              Z(te(Ru), { size: 14 }),
              j[3] || (j[3] = he(" 编辑资料", -1))
            ])) : le("", !0)
          ]),
          g.value ? (O(), D("small", Xu, X(g.value), 1)) : le("", !0),
          e.firm.desc ? (O(), D("p", Zu, X(e.firm.desc), 1)) : le("", !0),
          f("div", Qu, [
            /^https?:\/\//i.test(e.firm.homepage || "") ? (O(), D("a", {
              key: 0,
              href: e.firm.homepage,
              target: "_blank",
              rel: "noreferrer"
            }, [
              j[4] || (j[4] = he("官网 ", -1)),
              Z(te(Ks), { size: 14 })
            ], 8, ec)) : le("", !0),
            (O(!0), D(re, null, kt(v.value.filter(([, q]) => q !== e.firm.homepage), ([q, F]) => (O(), D("a", {
              key: q,
              href: F,
              target: "_blank",
              rel: "noreferrer"
            }, [
              he(X(r[q] || q) + " ", 1),
              Z(te(Ks), { size: 14 })
            ], 8, tc))), 128))
          ])
        ])
      ]),
      f("dialog", {
        ref_key: "edit",
        ref: n,
        class: "firmEditor"
      }, [
        f("form", {
          onSubmit: et(T, ["prevent"])
        }, [
          f("div", nc, [
            f("h2", null, X(e.title), 1),
            f("button", {
              type: "button",
              "aria-label": "关闭",
              onClick: j[0] || (j[0] = (q) => n.value?.close())
            }, [
              Z(te(tn))
            ])
          ]),
          f("div", sc, [
            l.value ? (O(), D("img", {
              key: 0,
              src: l.value,
              alt: "标志预览"
            }, null, 8, ic)) : le("", !0),
            f("label", null, [
              j[5] || (j[5] = he("厂商标志", -1)),
              f("input", {
                type: "file",
                accept: "image/png,image/jpeg,image/webp",
                onChange: P
              }, null, 32)
            ]),
            l.value ? (O(), D("button", {
              key: 1,
              type: "button",
              onClick: j[1] || (j[1] = (q) => l.value = "")
            }, "移除")) : le("", !0)
          ]),
          f("label", null, [
            j[6] || (j[6] = he("厂商简介", -1)),
            f("textarea", {
              name: "desc",
              rows: "6",
              maxlength: "4000",
              value: e.firm.desc
            }, null, 8, lc)
          ]),
          f("label", null, [
            j[7] || (j[7] = he("官网", -1)),
            f("input", {
              type: "url",
              name: "homepage",
              value: e.firm.homepage,
              placeholder: "https://"
            }, null, 8, oc)
          ]),
          f("div", rc, [
            f("output", ac, X(i.value), 1),
            f("button", {
              class: "accent",
              disabled: s.value
            }, "保存资料", 8, uc)
          ])
        ], 32)
      ], 512)
    ], 64));
  }
}), fc = ["src"], dc = ["src", "alt"], pc = {
  key: 2,
  class: "immersivePlaceholder"
}, hc = ["inert"], vc = { class: "immersiveActions" }, gc = ["aria-label", "title", "aria-pressed"], mc = ["inert", "disabled"], yc = ["inert", "disabled"], bc = ["inert"], _c = { key: 0 }, wc = ["inert"], xc = ["disabled"], kc = ["disabled"], Cc = ["inert"], Sc = {
  class: "immersiveProgress",
  "aria-hidden": "true"
}, $c = /* @__PURE__ */ Pn({
  __name: "Shelf",
  props: {
    items: {},
    original: { type: Boolean }
  },
  setup(e, { expose: t }) {
    const n = e, s = /* @__PURE__ */ ee(), i = /* @__PURE__ */ ee(0), l = /* @__PURE__ */ ee(1), o = /* @__PURE__ */ ee(!1), r = /* @__PURE__ */ ee(!1), a = /* @__PURE__ */ ee(!1), v = /* @__PURE__ */ ee("1600px"), d = /* @__PURE__ */ ee(!0), g = /* @__PURE__ */ ee(!1), _ = /* @__PURE__ */ ee(localStorage.getItem("gamevault-immersive-muted") === "true"), P = Ae(() => n.items[i.value]), T = (B) => n.original && B.original || B.title, R = Ae(() => {
      if (!P.value) return "";
      const B = P.value.original;
      return B && B !== T(P.value) ? B : P.value.dev || "";
    }), j = (B) => B.art || B.cover || "", q = (B) => String(B).padStart(2, "0"), F = Ae(() => l.value > 0 ? "immersive-next" : "immersive-prev");
    let G, M = null, K = !1, A = 0;
    const V = globalThis;
    function W() {
      g.value || (d.value = !0, clearTimeout(G), G = setTimeout(() => {
        d.value = !1;
      }, 3200));
    }
    function I() {
      g.value = d.value, d.value = !g.value, g.value ? clearTimeout(G) : W();
    }
    function U() {
      if (_.value || document.hidden) return null;
      try {
        const B = V.__gvAudio;
        (!B || B.state === "closed") && (V.__gvAudio = new AudioContext());
        const z = V.__gvAudio;
        return z.state === "suspended" && z.resume(), z;
      } catch {
        return null;
      }
    }
    function H(B, z, pe, Ge = 0) {
      const ke = U();
      if (!ke) return;
      const y = ke.currentTime + Ge, u = ke.createOscillator(), c = ke.createGain();
      u.type = "sine", u.frequency.setValueAtTime(B, y), c.gain.setValueAtTime(1e-4, y), c.gain.exponentialRampToValueAtTime(pe, y + 0.018), c.gain.exponentialRampToValueAtTime(1e-4, y + z), u.connect(c).connect(ke.destination), u.start(y), u.stop(y + z + 0.02);
    }
    function L() {
      const B = U();
      if (!B) return;
      const z = Math.floor(B.sampleRate * 0.16), pe = B.createBuffer(1, z, B.sampleRate), Ge = pe.getChannelData(0);
      for (let m = 0; m < z; m++) Ge[m] = (Math.random() * 2 - 1) * (1 - m / z);
      const ke = B.createBufferSource(), y = B.createBiquadFilter(), u = B.createGain(), c = B.currentTime;
      ke.buffer = pe, y.type = "bandpass", y.Q.value = 0.7, y.frequency.setValueAtTime(l.value > 0 ? 520 : 760, c), y.frequency.exponentialRampToValueAtTime(l.value > 0 ? 920 : 420, c + 0.15), u.gain.setValueAtTime(1e-4, c), u.gain.exponentialRampToValueAtTime(0.018, c + 0.025), u.gain.exponentialRampToValueAtTime(1e-4, c + 0.16), ke.connect(y).connect(u).connect(B.destination), ke.start(c), H(l.value > 0 ? 196 : 174, 0.13, 0.012, 0.025);
    }
    function Q() {
      _.value = !_.value, localStorage.setItem("gamevault-immersive-muted", String(_.value)), _.value || H(330, 0.16, 0.018), W();
    }
    function ae(B) {
      if (!P.value || B.getAttribute("src") !== j(P.value)) return;
      const z = B.naturalWidth / B.naturalHeight, pe = innerWidth / innerHeight;
      r.value = B.naturalWidth >= 1280 && B.naturalHeight >= 720 && z > 1.35 && z < 2.25 && Math.abs(z - pe) < 0.55, r.value || (v.value = B.naturalWidth < 1100 ? Math.round(Math.min(1080, Math.max(700, B.naturalWidth * 1.85))) + "px" : "1600px"), a.value = !1, o.value = !0;
    }
    function Te(B) {
      !P.value || B.getAttribute("src") !== j(P.value) || (a.value = !0, r.value = !1, o.value = !0);
    }
    function Y(B) {
      const z = Math.min(n.items.length - 1, Math.max(0, i.value + B));
      z !== i.value && (l.value = B > 0 ? 1 : -1, o.value = !1, a.value = !1, i.value = z, L(), W());
    }
    function C(B) {
      B.button === 0 && (M = { x: B.clientX, y: B.clientY }), W();
    }
    function N(B) {
      if (!M) return;
      const z = B.clientX - M.x, pe = B.clientY - M.y;
      K = Math.abs(z) > 55 && Math.abs(z) > Math.abs(pe), K && Y(z < 0 ? 1 : -1), M = null;
    }
    function ge() {
      if (K) {
        K = !1;
        return;
      }
      I();
    }
    function oe(B) {
      const z = Math.abs(B.deltaX) > Math.abs(B.deltaY) ? B.deltaX : B.deltaY;
      Math.abs(z) < 3 || performance.now() - A < 380 || (A = performance.now(), Y(z > 0 ? 1 : -1), W());
    }
    function Ee() {
      P.value && (location.hash = P.value.url);
    }
    function Pe(B) {
      const z = B.key.toLowerCase();
      if (z === "h") {
        B.preventDefault(), I();
        return;
      }
      if (z === "m") {
        B.preventDefault(), Q();
        return;
      }
      if (B.key === "Enter" && !B.target.closest("button")) {
        B.preventDefault(), Ee();
        return;
      }
      W();
    }
    async function vt() {
      i.value = 0, l.value = 1, o.value = !1, a.value = !1, g.value = !1, d.value = !0, s.value?.showModal(), s.value?.focus({ preventScroll: !0 }), await xn();
      const B = s.value?.querySelector(".immersiveArt");
      B?.complete && B.naturalWidth && ae(B), W(), H(220, 0.24, 0.012), H(330, 0.28, 9e-3, 0.055);
    }
    function gt() {
      clearTimeout(G), g.value = !1, d.value = !0;
      const B = V.__gvAudio;
      B?.state === "running" && B.suspend();
    }
    return vn(() => n.items, () => {
      i.value = 0, s.value?.close();
    }), vn(i, async () => {
      await xn(), requestAnimationFrame(() => {
        (!P.value || !j(P.value)) && (o.value = !0);
      });
    }), ai(() => {
      clearTimeout(G);
      const B = V.__gvAudio;
      B?.state === "running" && B.suspend();
    }), t({ open: vt }), (B, z) => (O(), D("dialog", {
      class: Ue(["shelf immersive", { interfaceHidden: !d.value, full: r.value, contain: !r.value }]),
      ref_key: "dialog",
      ref: s,
      tabindex: "-1",
      style: Ct({ "--contain-width": v.value }),
      "aria-label": "全屏浏览",
      onWheel: et(oe, ["prevent"]),
      onKeydown: [
        z[7] || (z[7] = Hn(et((pe) => Y(-1), ["prevent"]), ["left"])),
        z[8] || (z[8] = Hn(et((pe) => Y(1), ["prevent"]), ["right"])),
        z[9] || (z[9] = Hn(et((pe) => Y(-e.items.length), ["prevent"]), ["home"])),
        z[10] || (z[10] = Hn(et((pe) => Y(e.items.length), ["prevent"]), ["end"])),
        Pe
      ],
      onPointermove: W,
      onPointerdown: C,
      onPointerup: N,
      onPointercancel: z[11] || (z[11] = (pe) => /* @__PURE__ */ Le(M) ? M.value = null : M = null),
      onClose: gt
    }, [
      P.value ? (O(), D(re, { key: 0 }, [
        f("div", {
          class: "immersiveWorld",
          onClick: ge
        }, [
          Z(Fi, { name: F.value }, {
            default: Hs(() => [
              (O(), D("div", {
                class: "immersiveScene",
                key: P.value.url
              }, [
                j(P.value) && !a.value ? (O(), D("img", {
                  key: 0,
                  class: "immersiveHaze",
                  src: j(P.value),
                  alt: "",
                  "aria-hidden": "true"
                }, null, 8, fc)) : le("", !0),
                j(P.value) && !a.value ? (O(), D("img", {
                  key: 1,
                  class: Ue(["immersiveArt", { loaded: o.value }]),
                  src: j(P.value),
                  alt: T(P.value),
                  draggable: "false",
                  onLoad: z[0] || (z[0] = (pe) => ae(pe.target)),
                  onError: z[1] || (z[1] = (pe) => Te(pe.target))
                }, null, 42, dc)) : (O(), D("div", pc, X(T(P.value)), 1))
              ]))
            ]),
            _: 1
          }, 8, ["name"])
        ]),
        z[17] || (z[17] = f("div", {
          class: "immersiveShade",
          "aria-hidden": "true"
        }, null, -1)),
        z[18] || (z[18] = f("div", {
          class: "immersiveGrain",
          "aria-hidden": "true"
        }, null, -1)),
        f("header", {
          class: "immersiveTop chrome",
          inert: !d.value
        }, [
          f("div", vc, [
            f("button", {
              class: "soundButton",
              "aria-label": _.value ? "开启音效" : "静音",
              title: _.value ? "开启音效 · M" : "静音 · M",
              "aria-pressed": _.value,
              onClick: et(Q, ["stop"])
            }, [
              _.value ? (O(), At(te(Bu), { key: 0 })) : (O(), At(te(Vu), { key: 1 }))
            ], 8, gc),
            f("button", {
              class: "exitImmersive",
              "aria-label": "返回收藏",
              title: "返回收藏 · Esc",
              onClick: z[2] || (z[2] = (pe) => s.value?.close())
            }, [
              z[12] || (z[12] = he("返回收藏", -1)),
              Z(te(tn))
            ])
          ])
        ], 8, hc),
        f("button", {
          class: "edgeStep previous chrome",
          inert: !d.value,
          "aria-label": "上一部",
          disabled: !i.value,
          onClick: z[3] || (z[3] = et((pe) => Y(-1), ["stop"]))
        }, [
          Z(te(Gs))
        ], 8, mc),
        f("button", {
          class: "edgeStep next chrome",
          inert: !d.value,
          "aria-label": "下一部",
          disabled: i.value === e.items.length - 1,
          onClick: z[4] || (z[4] = et((pe) => Y(1), ["stop"]))
        }, [
          Z(te(Ys))
        ], 8, yc),
        Z(Fi, {
          name: F.value,
          mode: "out-in"
        }, {
          default: Hs(() => [
            (O(), D("section", {
              class: "immersiveCaption chrome",
              key: P.value.url,
              inert: !d.value,
              "aria-live": "polite"
            }, [
              f("h1", null, X(T(P.value)), 1),
              R.value ? (O(), D("p", _c, X(R.value), 1)) : le("", !0),
              f("button", {
                class: "enterWork",
                onClick: Ee
              }, [
                z[13] || (z[13] = f("i", null, null, -1)),
                z[14] || (z[14] = f("span", null, "查看详情", -1)),
                Z(te(Ks))
              ])
            ], 8, bc))
          ]),
          _: 1
        }, 8, ["name"]),
        f("aside", {
          class: "immersiveChapter chrome",
          inert: !d.value
        }, [
          f("div", null, [
            f("strong", null, X(q(i.value + 1)), 1),
            f("span", null, "/ " + X(q(e.items.length)), 1)
          ]),
          f("footer", null, [
            f("button", {
              "aria-label": "上一部",
              disabled: !i.value,
              onClick: z[5] || (z[5] = (pe) => Y(-1))
            }, [
              Z(te(Gs))
            ], 8, xc),
            f("button", {
              "aria-label": "下一部",
              disabled: i.value === e.items.length - 1,
              onClick: z[6] || (z[6] = (pe) => Y(1))
            }, [
              Z(te(Ys))
            ], 8, kc)
          ])
        ], 8, wc),
        f("footer", {
          class: "immersiveFooter chrome",
          inert: !d.value
        }, [
          z[15] || (z[15] = f("span", { class: "gestureHint" }, "拖曳或方向键切换", -1)),
          f("div", Sc, [
            f("i", {
              style: Ct({ width: (i.value + 1) / e.items.length * 100 + "%" })
            }, null, 4)
          ]),
          z[16] || (z[16] = f("div", { class: "immersiveHints" }, [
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
        ], 8, Cc)
      ], 64)) : le("", !0)
    ], 38));
  }
}), Mc = { class: "viewerTop" }, Tc = { "aria-live": "polite" }, Ec = ["disabled"], Ac = { key: 1 }, Lc = ["disabled"], Pc = { class: "viewerBody" }, Oc = { key: 0 }, Rc = ["src", "alt"], Ic = ["aria-current", "onClick"], jc = ["src", "alt"], Fc = /* @__PURE__ */ Pn({
  __name: "Viewer",
  setup(e, { expose: t }) {
    const n = /* @__PURE__ */ ee(), s = /* @__PURE__ */ ee(), i = /* @__PURE__ */ ee(), l = /* @__PURE__ */ ee(), o = /* @__PURE__ */ Jt([]), r = /* @__PURE__ */ ee(0), a = /* @__PURE__ */ ee(""), v = /* @__PURE__ */ ee(!1), d = Ae(() => o.value[r.value]), g = /* @__PURE__ */ ee(1), _ = /* @__PURE__ */ ee(0), P = /* @__PURE__ */ ee(0);
    let T, R;
    function j() {
      g.value = 1, _.value = 0, P.value = 0, R = void 0;
    }
    function q(I, U) {
      const H = i.value, L = s.value;
      if (!H || !L) return;
      const Q = (ae, Te) => Math.sign(ae) * Math.min(Math.abs(ae), Math.max(0, Te / 2));
      _.value = Q(I, H.clientWidth * g.value - L.clientWidth), P.value = Q(U, H.clientHeight * g.value - L.clientHeight);
    }
    function F(I, U) {
      if (!i.value?.naturalWidth || !s.value) return;
      const H = s.value.getBoundingClientRect(), L = U ? U.clientX - H.left - H.width / 2 : 0, Q = U ? U.clientY - H.top - H.height / 2 : 0, ae = g.value;
      g.value = Math.max(1, Math.min(5, ae + I)), q(L + (_.value - L) * g.value / ae, Q + (P.value - Q) * g.value / ae);
    }
    function G(I) {
      I.button || g.value === 1 || (s.value?.setPointerCapture(I.pointerId), R = { id: I.pointerId, x: I.clientX - _.value, y: I.clientY - P.value });
    }
    function M() {
      R = void 0;
    }
    function K(I) {
      R?.id === I.pointerId && q(I.clientX - R.x, I.clientY - R.y);
    }
    async function A(I) {
      o.value.length && (r.value = (I + o.value.length) % o.value.length, j(), v.value = !1, T(r.value), await xn(), l.value?.children[r.value]?.scrollIntoView({ block: "nearest", inline: "nearest" }));
    }
    function V(I, U, H, L) {
      a.value = I, o.value = U, T = L, A(H), n.value?.showModal();
    }
    function W(I) {
      if (I.key === "ArrowLeft") A(r.value - 1);
      else if (I.key === "ArrowRight") A(r.value + 1);
      else if (I.key === "+" || I.key === "=") F(0.5);
      else if (I.key === "-") F(-0.5);
      else if (I.key === "0") j();
      else return;
      I.preventDefault();
    }
    return t({ open: V }), (I, U) => (O(), D("dialog", {
      id: "zoom",
      ref_key: "dialog",
      ref: n,
      "aria-label": "作品画廊",
      onKeydown: et(W, ["stop"]),
      onClose: U[8] || (U[8] = (H) => o.value = [])
    }, [
      f("div", Mc, [
        f("strong", null, X(a.value), 1),
        f("small", Tc, X(d.value?.label) + "　" + X(r.value + 1) + " / " + X(o.value.length), 1),
        f("button", {
          "aria-label": "缩小",
          disabled: g.value === 1,
          onClick: U[0] || (U[0] = (H) => F(-0.5))
        }, [
          Z(te(Wu))
        ], 8, Ec),
        f("button", {
          "aria-label": "还原大小",
          title: "还原大小 (0)",
          onClick: j
        }, [
          g.value === 1 ? (O(), At(te(ju), { key: 0 })) : (O(), D("span", Ac, X(g.value) + "×", 1))
        ]),
        f("button", {
          "aria-label": "放大",
          disabled: g.value === 5,
          onClick: U[1] || (U[1] = (H) => F(0.5))
        }, [
          Z(te(Uu))
        ], 8, Lc),
        f("button", {
          "aria-label": "关闭大图",
          autofocus: "",
          onClick: U[2] || (U[2] = (H) => n.value?.close())
        }, [
          Z(te(tn))
        ])
      ]),
      f("div", Pc, [
        o.value.length > 1 ? (O(), D("button", {
          key: 0,
          "aria-label": "上一张",
          onClick: U[3] || (U[3] = (H) => A(r.value - 1))
        }, [
          Z(te(Gs))
        ])) : le("", !0),
        f("div", {
          ref_key: "stage",
          ref: s,
          class: Ue(["stage", { magnified: g.value > 1 }]),
          onWheel: U[5] || (U[5] = et((H) => F(H.deltaY < 0 ? 0.5 : -0.5, H), ["prevent"])),
          onDblclick: U[6] || (U[6] = (H) => g.value === 1 ? F(1, H) : j()),
          onPointerdown: G,
          onPointermove: K,
          onLostpointercapture: M
        }, [
          v.value ? (O(), D("p", Oc, "图片无法加载")) : d.value ? (O(), D("img", {
            ref_key: "image",
            ref: i,
            key: d.value.url,
            src: d.value.url,
            alt: d.value.label,
            draggable: "false",
            style: Ct({ transform: "translate(" + _.value + "px," + P.value + "px) scale(" + g.value + ")" }),
            onError: U[4] || (U[4] = (H) => v.value = !0)
          }, null, 44, Rc)) : le("", !0)
        ], 34),
        o.value.length > 1 ? (O(), D("button", {
          key: 1,
          "aria-label": "下一张",
          onClick: U[7] || (U[7] = (H) => A(r.value + 1))
        }, [
          Z(te(Ys))
        ])) : le("", !0)
      ]),
      o.value.length > 1 ? (O(), D("div", {
        key: 0,
        class: "viewerFilm",
        ref_key: "film",
        ref: l
      }, [
        (O(!0), D(re, null, kt(o.value, (H, L) => (O(), D("button", {
          key: L,
          "aria-current": r.value === L,
          onClick: (Q) => A(L)
        }, [
          f("img", {
            src: H.thumb,
            alt: H.label,
            loading: "lazy"
          }, null, 8, jc)
        ], 8, Ic))), 128))
      ], 512)) : le("", !0)
    ], 544));
  }
}), Dc = { class: "impHead" }, Nc = { key: 0 }, Hc = { key: 1 }, Vc = { key: 2 }, Bc = { key: 3 }, Uc = { key: 4 }, Wc = { key: 5 }, zc = ["disabled"], qc = { class: "impBody" }, Kc = { class: "impChoices" }, Gc = { class: "impIcon" }, Yc = { class: "impIcon" }, Jc = { class: "impIcon" }, Xc = {
  key: 0,
  class: "impError",
  role: "alert"
}, Zc = { class: "impProgress" }, Qc = { class: "impProgressTop" }, ef = { class: "impBar" }, tf = {
  key: 0,
  class: "impCurrentName"
}, nf = { class: "impRows" }, sf = { class: "impRowMain" }, lf = {
  key: 0,
  class: "impBadge"
}, of = {
  key: 1,
  class: "impBadge warn"
}, rf = { class: "impSummary" }, af = { key: 0 }, uf = { key: 1 }, cf = {
  key: 2,
  class: "impCheck"
}, ff = { class: "impRows" }, df = ["onUpdate:modelValue", "aria-label"], pf = { class: "impRowMain" }, hf = { class: "impPath" }, vf = {
  key: 0,
  class: "impError"
}, gf = { class: "impFoot" }, mf = ["disabled"], yf = ["disabled"], bf = { class: "impProgress" }, _f = { class: "impProgressTop" }, wf = { class: "impBar" }, xf = { class: "impGameMeta" }, kf = { class: "impForm" }, Cf = { class: "impCover" }, Sf = { class: "impPreview" }, $f = ["src"], Mf = { class: "impFields" }, Tf = { class: "wide" }, Ef = { class: "wide" }, Af = {
  key: 0,
  class: "impError",
  role: "alert"
}, Lf = { class: "impFoot" }, Pf = ["disabled"], Of = ["disabled"], Rf = ["disabled"], If = { class: "impProgress" }, jf = { class: "impProgressTop" }, Ff = { class: "impBar" }, Df = { class: "impLead" }, Nf = { class: "impDone" }, Hf = { class: "impDoneIcon" }, Vf = { key: 0 }, Bf = { key: 1 }, Uf = /* @__PURE__ */ Pn({
  __name: "ImportFlow",
  props: {
    desktop: { type: Boolean }
  },
  setup(e, { expose: t }) {
    const n = e, s = /* @__PURE__ */ ee(), i = /* @__PURE__ */ ee(), l = /* @__PURE__ */ ee("choose"), o = /* @__PURE__ */ ee("batch"), r = /* @__PURE__ */ ee(""), a = /* @__PURE__ */ ee([]), v = /* @__PURE__ */ ee(0), d = /* @__PURE__ */ ee(""), g = /* @__PURE__ */ ee(""), _ = /* @__PURE__ */ ee(!1), P = /* @__PURE__ */ ee(0), T = /* @__PURE__ */ ee(0), R = /* @__PURE__ */ ee(0), j = /* @__PURE__ */ ee(!1), q = /* @__PURE__ */ ee(""), F = /* @__PURE__ */ ee(0), G = /* @__PURE__ */ ee(0), M = /* @__PURE__ */ ee("");
    let K = 0;
    const A = /* @__PURE__ */ us({ title_cn: "", title_jp: "", dev: "", release: "", genres: "", desc: "" }), V = /* @__PURE__ */ ee(null), W = Ae(() => a.value.filter((b) => b.state === "ready")), I = Ae(() => a.value.filter((b) => b.state === "ready" && b.included)), U = Ae(() => a.value.filter((b) => b.state === "ready" && b.included)), H = Ae(() => U.value[F.value]), L = Ae(() => a.value.filter((b) => b.state === "existing").length), Q = Ae(() => a.value.filter((b) => b.state === "error").length), ae = Ae(() => a.value.length ? Math.round(v.value / a.value.length * 100) : 0), Te = Ae(() => I.value.length ? Math.round(G.value / I.value.length * 100) : 0);
    function Y() {
      K++, l.value = "choose", o.value = "batch", r.value = "", a.value = [], v.value = 0, d.value = "", g.value = "", _.value = !1, P.value = 0, T.value = 0, R.value = 0, j.value = !1, q.value = "", F.value = 0, G.value = 0, M.value = "", c();
    }
    function C() {
      Y(), s.value?.showModal(), s.value.scrollTop = 0;
    }
    async function N(b, h) {
      const w = await fetch("/api/import/" + b, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(h) }), E = await w.json().catch(() => ({ error: "请求失败" }));
      if (!w.ok) throw Error(E.error || "请求失败");
      return E;
    }
    const ge = (b) => [...new Set(b.split(/[\n,，、]/).map((h) => h.trim()).filter(Boolean))];
    async function oe(b) {
      if (n.desktop) {
        g.value = "";
        try {
          const h = await N("pick", { mode: b });
          if (!h.path) return;
          if (b === "root") {
            const w = await N("scan", { folder: h.path });
            if (!w.items.length) {
              g.value = w.skipped ? "没有发现可以导入的游戏文件夹。" : "这个目录里没有子文件夹，可以改用「单个游戏」直接选择。";
              return;
            }
            o.value = "batch", r.value = w.root, a.value = w.items.map((E) => ({
              path: E.path,
              folder: E.folder,
              name: E.name,
              title_cn: E.title_cn,
              title_jp: E.title_jp,
              exe: "",
              exe_name: "",
              size_mb: 0,
              id: E.id,
              registered: E.registered,
              state: E.registered ? "existing" : "pending",
              included: !1
            }));
          } else
            o.value = "single", r.value = "", a.value = [{
              path: h.path,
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
          await Ee();
        } catch (h) {
          g.value = h.message || String(h);
        }
      }
    }
    async function Ee() {
      l.value = "probing", v.value = 0, d.value = "", g.value = "";
      const b = ++K, h = a.value;
      for (let w = 0; w < h.length; w++) {
        if (b !== K) return;
        const E = h[w];
        if (E.state === "existing") {
          v.value = w + 1;
          continue;
        }
        d.value = E.name || E.path;
        try {
          const J = await N("probe", { path: E.path });
          if (b !== K) return;
          Object.assign(E, J), E.state = J.registered ? "existing" : "ready", E.included = !J.registered && (!!J.exe || o.value === "single");
        } catch (J) {
          if (b !== K) return;
          E.state = "error", E.error = J.message, E.included = !1;
        }
        v.value = w + 1;
      }
      b === K && (d.value = "", o.value === "single" && h[0]?.state === "ready" ? gt() : l.value = "detected");
    }
    function Pe() {
      K++, l.value = "choose", a.value = [], v.value = 0, d.value = "";
    }
    function vt(b) {
      W.value.forEach((h) => h.included = b);
    }
    function gt() {
      U.value.length && (F.value = 0, B(), M.value = "", l.value = "review");
    }
    function B() {
      const b = H.value;
      b && (A.title_cn = b.title_cn || b.name, A.title_jp = b.title_jp || "", A.dev = "", A.release = "", A.genres = "", A.desc = "", M.value = "", c());
    }
    function z() {
      if (F.value + 1 >= U.value.length) {
        l.value = "done";
        return;
      }
      F.value++, B();
    }
    function pe() {
      _.value || (T.value++, z());
    }
    function Ge() {
      const b = { title_cn: A.title_cn.trim() };
      A.title_jp.trim() && (b.title_jp = A.title_jp.trim()), A.dev.trim() && (b.dev = A.dev.trim()), A.release.trim() && (b.release = A.release.trim()), A.desc.trim() && (b.desc = A.desc.trim());
      const h = ge(A.genres);
      return h.length && (b.genres = h), b;
    }
    async function ke() {
      const b = H.value;
      if (!(!b || _.value)) {
        if (!A.title_cn.trim()) {
          M.value = "请填写收藏标题";
          return;
        }
        _.value = !0, M.value = "";
        try {
          const h = await N("confirm", {
            path: b.path,
            root: o.value === "batch" ? r.value : void 0,
            patch: Ge(),
            cover: V.value?.base64 || null
          });
          P.value++, j.value = !0, q.value = h.id, _.value = !1, z();
        } catch (h) {
          M.value = h.message || "导入失败", _.value = !1;
        }
      }
    }
    async function y() {
      const b = I.value;
      if (!b.length) return;
      l.value = "importing", G.value = 0, M.value = "", _.value = !0;
      let h = "";
      for (const w of b) {
        try {
          const E = await N("confirm", { path: w.path, root: o.value === "batch" ? r.value : void 0, patch: {} });
          P.value++, j.value = !0, h || (h = E.id);
        } catch {
          R.value++;
        }
        G.value++;
      }
      _.value = !1, q.value = h, l.value = "done";
    }
    function u(b) {
      const h = b.target, w = h.files?.[0];
      if (!w) return;
      if (w.size > 8 * 1024 * 1024) {
        M.value = "封面请小于 8 MB", h.value = "";
        return;
      }
      if (!/^image\/(png|jpeg|webp)$/.test(w.type)) {
        M.value = "请选择 PNG、JPEG 或 WebP 图片", h.value = "";
        return;
      }
      const E = new FileReader();
      E.onerror = () => {
        M.value = "读取封面失败";
      }, E.onload = () => {
        const J = String(E.result);
        V.value = { base64: J.split(",")[1], url: J, name: w.name }, M.value = "";
      }, E.readAsDataURL(w), h.value = "";
    }
    function c() {
      V.value = null, i.value && (i.value.value = "");
    }
    function m() {
      if (_.value) return;
      const b = j.value;
      Y(), j.value = b;
    }
    function x() {
      j.value ? (P.value === 1 && q.value && (location.hash = "#/game/" + encodeURIComponent(q.value)), location.reload()) : s.value?.close();
    }
    function k() {
      j.value && location.reload();
    }
    function S(b) {
      b.target !== s.value || _.value || (l.value === "choose" || l.value === "done" || l.value === "detected") && s.value?.close();
    }
    function p(b) {
      return b >= 1024 ? (b / 1024).toFixed(1) + " GB" : b.toFixed(b >= 100 ? 0 : 1) + " MB";
    }
    function $(b) {
      return b.folder || b.path;
    }
    return t({ open: C }), (b, h) => (O(), D("dialog", {
      ref_key: "dialog",
      ref: s,
      class: "importer",
      "aria-label": "导入游戏",
      onClose: k,
      onClick: S
    }, [
      f("div", Dc, [
        f("div", null, [
          h[14] || (h[14] = f("h2", null, "导入游戏", -1)),
          l.value === "probing" ? (O(), D("small", Nc, "识别本地目录，不会修改游戏文件")) : l.value === "detected" ? (O(), D("small", Hc, "选择要加入收藏的作品")) : l.value === "review" ? (O(), D("small", Vc, "确认作品资料，可只填标题")) : l.value === "importing" ? (O(), D("small", Bc, "正在写入收藏")) : l.value === "done" ? (O(), D("small", Uc, "导入完成")) : (O(), D("small", Wc, "目录只读，资料保存在 GameVault"))
        ]),
        f("button", {
          type: "button",
          class: "impClose",
          "aria-label": "关闭导入",
          disabled: _.value,
          onClick: h[0] || (h[0] = (w) => s.value?.close())
        }, [
          Z(te(tn))
        ], 8, zc)
      ]),
      f("div", qc, [
        l.value === "choose" ? (O(), D(re, { key: 0 }, [
          h[18] || (h[18] = f("p", { class: "impLead" }, "选择一种方式开始。批量导入会识别目录里的游戏文件夹，再交由你逐个确认。", -1)),
          f("div", Kc, [
            f("button", {
              type: "button",
              class: "impChoice primary",
              onClick: h[1] || (h[1] = (w) => oe("root"))
            }, [
              f("span", Gc, [
                Z(te($u))
              ]),
              h[15] || (h[15] = f("span", null, [
                f("strong", null, "批量导入"),
                f("small", null, "选择游戏库根目录，自动识别下面的游戏文件夹")
              ], -1)),
              Z(te(As))
            ]),
            f("button", {
              type: "button",
              class: "impChoice",
              onClick: h[2] || (h[2] = (w) => oe("folder"))
            }, [
              f("span", Yc, [
                Z(te(Ao))
              ]),
              h[16] || (h[16] = f("span", null, [
                f("strong", null, "选择单个游戏文件夹"),
                f("small", null, "只导入这一部，自动寻找主程序")
              ], -1)),
              Z(te(As))
            ]),
            f("button", {
              type: "button",
              class: "impChoice",
              onClick: h[3] || (h[3] = (w) => oe("exe"))
            }, [
              f("span", Jc, [
                Z(te(Su))
              ]),
              h[17] || (h[17] = f("span", null, [
                f("strong", null, "选择 exe 可执行文件"),
                f("small", null, "直接指定游戏主程序，使用它所在的文件夹")
              ], -1)),
              Z(te(As))
            ])
          ]),
          g.value ? (O(), D("p", Xc, X(g.value), 1)) : le("", !0)
        ], 64)) : l.value === "probing" ? (O(), D(re, { key: 1 }, [
          f("div", Zc, [
            f("div", Qc, [
              f("span", null, "正在识别" + X(o.value === "batch" ? "游戏目录" : "游戏"), 1),
              f("b", null, X(v.value) + " / " + X(a.value.length), 1)
            ]),
            f("div", ef, [
              f("i", {
                style: Ct({ width: ae.value + "%" })
              }, null, 4)
            ]),
            d.value ? (O(), D("p", tf, [
              Z(te(nl), { class: "spin" }),
              f("span", null, X(d.value), 1)
            ])) : le("", !0)
          ]),
          f("div", nf, [
            (O(!0), D(re, null, kt(a.value, (w) => (O(), D("div", {
              key: w.path,
              class: Ue(["impRow", w.state])
            }, [
              f("div", sf, [
                f("strong", null, X(w.name || w.path), 1),
                f("small", null, X(w.state === "pending" ? "等待识别" : w.state === "existing" ? "已在收藏" : w.state === "error" ? "识别失败" : (w.exe_name || "未找到主程序") + (w.size_mb ? " · " + p(w.size_mb) : "")), 1)
              ]),
              w.state === "existing" ? (O(), D("span", lf, "已有")) : w.state === "error" ? (O(), D("span", of, "失败")) : le("", !0)
            ], 2))), 128))
          ]),
          f("div", { class: "impFoot" }, [
            f("button", {
              type: "button",
              onClick: Pe
            }, "取消")
          ])
        ], 64)) : l.value === "detected" ? (O(), D(re, { key: 2 }, [
          f("div", rf, [
            f("span", null, [
              f("b", null, X(a.value.length), 1),
              h[19] || (h[19] = he(" 个文件夹", -1))
            ]),
            f("span", null, [
              f("b", null, X(W.value.length), 1),
              h[20] || (h[20] = he(" 部待确认", -1))
            ]),
            L.value ? (O(), D("span", af, [
              f("b", null, X(L.value), 1),
              h[21] || (h[21] = he(" 部已在收藏", -1))
            ])) : le("", !0),
            Q.value ? (O(), D("span", uf, [
              f("b", null, X(Q.value), 1),
              h[22] || (h[22] = he(" 个失败", -1))
            ])) : le("", !0),
            o.value === "batch" && W.value.length ? (O(), D("span", cf, [
              f("button", {
                type: "button",
                onClick: h[4] || (h[4] = (w) => vt(!0))
              }, "全选"),
              f("button", {
                type: "button",
                onClick: h[5] || (h[5] = (w) => vt(!1))
              }, "全不选")
            ])) : le("", !0)
          ]),
          f("div", ff, [
            (O(!0), D(re, null, kt(a.value, (w) => (O(), D("label", {
              key: w.path,
              class: Ue(["impRow", [w.state, { picked: w.included }]])
            }, [
              w.state === "ready" ? Tt((O(), D("input", {
                key: 0,
                type: "checkbox",
                "onUpdate:modelValue": (E) => w.included = E,
                "aria-label": "选择 " + w.name
              }, null, 8, df)), [
                [au, w.included]
              ]) : (O(), D("span", {
                key: 1,
                class: Ue(["impBadge", { warn: w.state === "error" }])
              }, X(w.state === "existing" ? "已在收藏" : "识别失败"), 3)),
              f("div", pf, [
                f("strong", null, X(w.title_cn || w.name), 1),
                f("small", null, X(w.title_jp ? w.title_jp + " · " : "") + X(w.exe_name || (w.state === "error" ? w.error : "未找到主程序")) + X(w.size_mb ? " · " + p(w.size_mb) : ""), 1),
                f("small", hf, X($(w)), 1)
              ])
            ], 2))), 128))
          ]),
          o.value === "single" && a.value[0]?.state === "existing" ? (O(), D("p", vf, "这部作品已经在收藏中，可以直接关闭或重新选择。")) : le("", !0),
          f("div", gf, [
            f("button", {
              type: "button",
              onClick: m
            }, "重新选择"),
            h[23] || (h[23] = f("span", { class: "impSpacer" }, null, -1)),
            o.value === "batch" ? (O(), D("button", {
              key: 0,
              type: "button",
              disabled: !I.value.length,
              onClick: y
            }, "全部直接导入（" + X(I.value.length) + "）", 9, mf)) : le("", !0),
            f("button", {
              type: "button",
              class: "accent",
              disabled: !U.value.length,
              onClick: gt
            }, "逐个确认导入（" + X(U.value.length) + "）", 9, yf)
          ])
        ], 64)) : l.value === "review" && H.value ? (O(), D(re, { key: 3 }, [
          f("div", bf, [
            f("div", _f, [
              h[24] || (h[24] = f("span", null, "逐个确认", -1)),
              f("b", null, X(F.value + 1) + " / " + X(U.value.length), 1)
            ]),
            f("div", wf, [
              f("i", {
                style: Ct({ width: Math.round(F.value / U.value.length * 100) + "%" })
              }, null, 4)
            ])
          ]),
          f("div", xf, [
            f("strong", null, X(H.value.name), 1),
            f("small", null, X($(H.value)), 1),
            f("small", null, X(H.value.exe_name ? "主程序 " + H.value.exe_name : "未找到主程序，仍可导入后在详情页关联") + X(H.value.size_mb ? " · " + p(H.value.size_mb) : ""), 1)
          ]),
          f("div", kf, [
            f("div", Cf, [
              f("div", Sf, [
                V.value ? (O(), D("img", {
                  key: 0,
                  src: V.value.url,
                  alt: "封面预览"
                }, null, 8, $f)) : (O(), D(re, { key: 1 }, [
                  Z(te(Au)),
                  h[25] || (h[25] = f("span", null, "可选封面", -1))
                ], 64))
              ]),
              f("button", {
                type: "button",
                class: "impCoverBtn",
                onClick: h[6] || (h[6] = (w) => i.value?.click())
              }, X(V.value ? "更换封面" : "选择封面"), 1),
              V.value ? (O(), D("button", {
                key: 0,
                type: "button",
                class: "impClear",
                onClick: c
              }, "移除")) : le("", !0),
              f("input", {
                ref_key: "fileInput",
                ref: i,
                class: "impFile",
                type: "file",
                accept: "image/png,image/jpeg,image/webp",
                onChange: u
              }, null, 544),
              h[26] || (h[26] = f("small", null, "PNG · JPEG · WebP，小于 8 MB", -1))
            ]),
            f("div", Mf, [
              f("label", null, [
                h[27] || (h[27] = he("收藏标题", -1)),
                Tt(f("input", {
                  "onUpdate:modelValue": h[7] || (h[7] = (w) => A.title_cn = w),
                  required: "",
                  maxlength: "200",
                  placeholder: "必填"
                }, null, 512), [
                  [Yt, A.title_cn]
                ])
              ]),
              f("label", null, [
                h[28] || (h[28] = he("原文名", -1)),
                Tt(f("input", {
                  "onUpdate:modelValue": h[8] || (h[8] = (w) => A.title_jp = w),
                  maxlength: "200",
                  placeholder: "可留空，之后补充"
                }, null, 512), [
                  [Yt, A.title_jp]
                ])
              ]),
              f("label", null, [
                h[29] || (h[29] = he("开发商", -1)),
                Tt(f("input", {
                  "onUpdate:modelValue": h[9] || (h[9] = (w) => A.dev = w),
                  maxlength: "200",
                  placeholder: "可留空"
                }, null, 512), [
                  [Yt, A.dev]
                ])
              ]),
              f("label", null, [
                h[30] || (h[30] = he("发售日期", -1)),
                Tt(f("input", {
                  "onUpdate:modelValue": h[10] || (h[10] = (w) => A.release = w),
                  maxlength: "40",
                  placeholder: "如 2024-05-24"
                }, null, 512), [
                  [Yt, A.release]
                ])
              ]),
              f("label", Tf, [
                h[31] || (h[31] = he("类型", -1)),
                Tt(f("input", {
                  "onUpdate:modelValue": h[11] || (h[11] = (w) => A.genres = w),
                  maxlength: "400",
                  placeholder: "用逗号分隔，如 ADV、纯爱"
                }, null, 512), [
                  [Yt, A.genres]
                ])
              ]),
              f("label", Ef, [
                h[32] || (h[32] = he("作品简介", -1)),
                Tt(f("textarea", {
                  "onUpdate:modelValue": h[12] || (h[12] = (w) => A.desc = w),
                  rows: "3",
                  maxlength: "4000",
                  placeholder: "可留空，之后在详情页或交给 Agent 补充"
                }, null, 512), [
                  [Yt, A.desc]
                ])
              ])
            ])
          ]),
          M.value ? (O(), D("p", Af, X(M.value), 1)) : le("", !0),
          f("div", Lf, [
            f("button", {
              type: "button",
              disabled: _.value,
              onClick: pe
            }, "跳过这部", 8, Pf),
            h[33] || (h[33] = f("span", { class: "impSpacer" }, null, -1)),
            f("button", {
              type: "button",
              class: "impGhost",
              disabled: _.value,
              onClick: h[13] || (h[13] = (w) => l.value = "detected")
            }, "返回列表", 8, Of),
            f("button", {
              type: "button",
              class: "accent",
              disabled: _.value,
              onClick: ke
            }, X(_.value ? "导入中…" : "确认并导入"), 9, Rf)
          ])
        ], 64)) : l.value === "importing" ? (O(), D(re, { key: 4 }, [
          f("div", If, [
            f("div", jf, [
              h[34] || (h[34] = f("span", null, "正在导入收藏", -1)),
              f("b", null, X(G.value) + " / " + X(I.value.length), 1)
            ]),
            f("div", Ff, [
              f("i", {
                style: Ct({ width: Te.value + "%" })
              }, null, 4)
            ])
          ]),
          f("p", Df, [
            Z(te(nl), { class: "spin" }),
            h[35] || (h[35] = he(" 正在写入名片与资料，请稍候。", -1))
          ])
        ], 64)) : l.value === "done" ? (O(), D(re, { key: 5 }, [
          f("div", Nf, [
            f("span", Hf, [
              Z(te(Cu))
            ]),
            f("h3", null, "已导入 " + X(P.value) + " 部作品", 1),
            T.value || R.value ? (O(), D("p", Vf, "跳过 " + X(T.value) + " 部" + X(R.value ? "，失败 " + R.value + " 部" : "") + "。其余资料可以稍后在详情页继续补充，或交给你的 Agent。", 1)) : (O(), D("p", Bf, "资料可以稍后在详情页继续补充，也可以交给你的 Agent 查询和整理。"))
          ]),
          f("div", { class: "impFoot" }, [
            f("button", {
              type: "button",
              onClick: m
            }, "继续导入"),
            h[36] || (h[36] = f("span", { class: "impSpacer" }, null, -1)),
            f("button", {
              type: "button",
              class: "accent",
              onClick: x
            }, "完成")
          ])
        ], 64)) : le("", !0)
      ])
    ], 544));
  }
}), Lo = matchMedia("(prefers-reduced-motion: reduce)"), Po = () => !Lo.matches && !document.documentElement.classList.contains("masked"), Ps = /* @__PURE__ */ new WeakMap();
function Wf(e) {
  if (!e?.naturalWidth) return "167 150 240";
  if (Ps.has(e)) return Ps.get(e);
  const t = document.createElement("canvas");
  t.width = t.height = 12;
  const n = t.getContext("2d");
  n.drawImage(e, 0, 0, 12, 12);
  const s = n.getImageData(0, 0, 12, 12).data, i = [0, 0, 0];
  let l = 0;
  for (let r = 0; r < s.length; r += 4) {
    const a = s.subarray(r, r + 3), v = Math.max(...a), d = (v - Math.min(...a)) * s[r + 3];
    v < 45 || !d || (l += d, a.forEach((g, _) => i[_] += d * g));
  }
  const o = l ? i.map((r) => Math.round(32 + r * 209 / Math.max(...i))).join(" ") : "167 150 240";
  return Ps.set(e, o), o;
}
function zf(e) {
  const t = document.createElement("div");
  t.className = "wallGlow", document.querySelector("main").prepend(t);
  let n, s;
  function i() {
    cancelAnimationFrame(s), n?.classList.remove("lit"), n = null, t.classList.remove("lit");
  }
  e.addEventListener("pointermove", (l) => {
    if (!Po() || l.pointerType === "touch") return i();
    const o = l.target.closest(".game"), r = o?.querySelector(".box");
    if (!r) return i();
    if (n !== r) {
      i(), n = r;
      const a = Wf(r.querySelector(":scope > img"));
      r.style.setProperty("--light", a), t.style.backgroundColor = "rgb(" + a + ")", r.classList.add("lit"), t.classList.add("lit");
    }
    cancelAnimationFrame(s), s = requestAnimationFrame(() => {
      const a = o.getBoundingClientRect(), v = (_) => Math.min(1, Math.max(0, _)), d = v((l.clientX - a.left) / a.width), g = v((l.clientY - a.top) / r.offsetHeight);
      r.style.setProperty("--tiltX", (0.5 - g) * 5 + "deg"), r.style.setProperty("--tiltY", (d - 0.5) * 6 + "deg"), r.style.setProperty("--spot", d * 100 + "% " + g * 100 + "%"), t.style.transform = "translate3d(" + (a.left + a.width / 2) + "px," + (a.top + r.offsetHeight / 2) + "px,0)";
    });
  }), e.addEventListener("pointerleave", i), e.addEventListener("click", i), window.addEventListener("scroll", i, { passive: !0 }), window.addEventListener("blur", i), Lo.addEventListener("change", i);
}
let un;
function sl(e, t, n = !1) {
  const s = !!un;
  if (un?.(), s || !Po() || !e?.isConnected || e.hash !== location.hash) return;
  const i = e.querySelector(".box > img"), l = t.querySelector(".art img");
  if (!i?.naturalWidth || !l) return;
  const o = l.getBoundingClientRect();
  if (o.bottom < 0 || o.top >= innerHeight || !o.height) return;
  const r = i.parentElement;
  r.classList.add("landing");
  const a = i.getBoundingClientRect();
  if (r.classList.remove("landing"), a.bottom < 0 || a.top > innerHeight || !a.width || !o.width) return;
  const v = i.naturalWidth / i.naturalHeight, d = (M) => Math.min(M.width, M.height * v), g = d(a) / d(o);
  if (!Number.isFinite(g) || !g) return;
  const _ = a.left + a.width / 2 - o.left - o.width / 2, P = a.top + a.height / 2 - o.top - o.height / 2;
  if (!n && !l.naturalWidth) {
    l.loading = "eager";
    const M = i.cloneNode();
    M.alt = "", M.loading = "eager", l.after(M), l.decode().then(() => M.remove(), () => M.remove());
  }
  const T = (l.naturalWidth ? l : i).cloneNode();
  T.decoding = "sync", T.className = "flyingCover", T.alt = "", T.loading = "eager", Object.assign(T.style, { position: "fixed", left: o.left + "px", top: o.top + "px", width: o.width + "px", height: o.height + "px", pointerEvents: "none", zIndex: 20, objectFit: "contain" }), (n ? document.body : t).append(T);
  const R = [{ transform: "translate(" + _ + "px," + P + "px) scale(" + g + ")" }, { transform: "none" }], j = { fill: "both", duration: n ? 230 : 310, easing: "cubic-bezier(.2,.75,.25,1)" }, q = T.animate(n ? R.reverse() : R, j);
  r.classList.add("landing");
  const F = n ? i : l.parentElement;
  F.style.visibility = "hidden";
  function G() {
    un === G && (un = null, F.style.removeProperty("visibility"), T.remove(), r.classList.remove("landing"), window.removeEventListener("resize", G), t.removeEventListener("scroll", G), t.removeEventListener("close", G));
  }
  un = G, window.addEventListener("resize", G), n || (t.addEventListener("scroll", G), t.addEventListener("close", G)), q.finished.then(G, G);
}
const il = (e) => document.getElementById(e), Oo = {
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
}, Ro = /* @__PURE__ */ new Set(["title_cn", "title_jp", "developers", "publishers", "release", "desc"]), ll = [...Ro], ol = Object.keys(Oo).filter((e) => !Ro.has(e)), rl = { steam: "Steam", dlsite: "DLsite", itch: "itch.io", official: "官方网站" }, al = /* @__PURE__ */ new Set(["aliases", "developers", "publishers", "genres", "langs", "platforms", "sources"]), qf = (e) => [...new Set(e.split(/\r?\n/).map((t) => t.trim()).filter(Boolean))], ul = (e) => new Promise((t, n) => {
  if (e.size > 8 * 1024 * 1024) return n(Error("封面请小于 8 MB"));
  const s = new FileReader();
  s.onerror = () => n(Error("读取封面失败")), s.onload = () => t(s.result.split(",")[1]), s.readAsDataURL(e);
});
function Kf({ api: e, esc: t, series: n, meta: s, studios: i, href: l }) {
  const o = il("editor");
  function r(a = null) {
    const v = { ...a, aliases: a?.own_aliases || [], developers: a?.developers || [a?.dev || ""], publishers: a?.publishers || [a?.publisher || ""] }, d = (M, K) => '<option value="">未指定</option>' + M.map(([A, V]) => '<option value="' + t(A) + '" ' + (A === K ? "selected" : "") + ">" + t(V) + "</option>").join(""), g = (M, K) => M === "series_id" ? '<select name="series_id">' + d(n.map((A) => [A.id, A.name || A.id]), K) + "</select>" : M === "lookup_id" ? '<select name="lookup_id">' + d(s.lookup_ids.map((A) => [A, A]), K) + "</select>" : al.has(M) || ["desc", "notes"].includes(M) ? '<textarea rows="' + (M === "desc" ? 4 : 2) + '" name="' + M + '">' + t(Array.isArray(K) ? K.join(`
`) : K) + "</textarea>" : '<input name="' + M + '" value="' + t(K) + '" ' + (M === "title_cn" ? "required" : "") + ">", _ = (M) => '<div><label for="edit-' + M + '">' + Oo[M] + "</label>" + g(M, v[M]).replace(" name=", ' id="edit-' + M + '" name=') + "</div>", P = a?.assets?.cover ? "/img?id=" + encodeURIComponent(a.id) + "&f=" + encodeURIComponent(a.assets.cover) : "";
    o.innerHTML = '<form><div class="row"><h2>' + (a ? "编辑资料" : "添加作品") + '</h2><button type="button" data-close aria-label="关闭">✕</button></div><p>只填标题即可收藏，其余资料按需补充；多项请每行填一项。</p><div class="editLayout"><div class="editCover"><div class="preview"></div><label>选择封面<input type="file" name="cover" accept="image/png,image/jpeg,image/webp"></label><button type="button" hidden class="revert">取消更换</button><small>PNG · JPEG · WebP　≤ 8 MB</small></div><div class="formGrid">' + ll.map(_).join("") + '</div></div><details class="extra"><summary>更多字段</summary><div class="formGrid">' + ol.map(_).join("") + '</div><h3>商店与官网</h3><div class="formGrid">' + Object.entries(rl).map(([M, K]) => "<label>" + K + '<input type="url" name="url-' + M + '" value="' + t(a?.links?.[M]) + '"></label>').join("") + '</div></details><footer class="row"><output role="alert"></output><button class="accent">保存到收藏</button></footer></form>';
    const T = o.querySelector("form"), R = T.elements.cover, j = T.querySelector(".preview"), q = T.querySelector(".revert");
    function F(M) {
      if (j.textContent = "暂无封面", !M) return;
      const K = new Image();
      K.alt = "封面预览", K.src = M, j.replaceChildren(K);
    }
    F(P), q.onclick = () => {
      R.value = "", q.hidden = !0, T.querySelector("output").textContent = "", F(P);
    }, R.onchange = async () => {
      const M = R.files[0];
      if (!M) return q.click();
      try {
        const K = await ul(M);
        if (R.files[0] !== M) return;
        F("data:" + M.type + ";base64," + K), q.hidden = !1, T.querySelector("output").textContent = "";
      } catch (K) {
        q.click(), T.querySelector("output").textContent = K.message;
      }
    };
    const G = new FormData(T);
    T.onsubmit = async (M) => {
      M.preventDefault();
      const K = T.querySelector(".accent");
      K.disabled = !0;
      const A = new FormData(T), V = {};
      try {
        for (const H of [...ll, ...ol]) {
          const L = A.get(H).trim();
          L !== G.get(H).trim() && (V[H] = al.has(H) ? qf(L) : L);
        }
        if ("developers" in V) {
          V.dev = V.developers.join(", "), V.studio_id = null;
          const H = V.developers[0], L = i.filter((Q) => !Q.id.startsWith("name-") && H && [Q.id, Q.name_cn, Q.name_jp, ...Q.aliases || []].includes(H));
          L.length === 1 && (V.studio_id = L[0].id);
        }
        "publishers" in V && (V.publisher = V.publishers.join(", "));
        for (const H of Object.keys(rl)) {
          const L = "url-" + H;
          G.get(L) !== A.get(L) && ((V.links ??= {})[H] = A.get(L).trim());
        }
        const W = A.get("cover"), I = await e("card", {
          action: a ? "edit" : "create",
          id: a?.id,
          expected: a?.revision,
          patch: V,
          cover: W.size ? await ul(W) : null
        }), U = new URL(location.href);
        U.hash = l("game", I.id), U.href === location.href || history.replaceState(null, "", U), location.reload();
      } catch (W) {
        T.querySelector("output").textContent = W.message, K.disabled = !1;
      }
    }, o.showModal(), o.scrollTop = 0;
  }
  return il("addCard").onclick = () => r(), r;
}
const Os = new URLSearchParams(location.search).has("desktop"), Ce = (e) => document.getElementById(e), Rs = encodeURIComponent, ye = (e) => String(e ?? "").replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;"), Ze = (e, t) => (e || []).map(t).join(""), Gf = (e, t) => /^https?:\/\//i.test(e) ? `<a target="_blank" rel="noopener noreferrer" class="gold" href="${ye(e)}">${ye(t)} ↗</a>` : "";
async function Nt(e, t) {
  const n = await fetch("/api/" + e, t ? { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(t) } : {}), s = await n.json();
  if (!n.ok) throw Error(s.error);
  return s;
}
window.onunhandledrejection = (e) => alert(e.reason.message);
async function Yf(e) {
  let [t, n, s, i, l] = await Promise.all("cards studios series groups meta".split(" ").map((y) => Nt(y)));
  const o = (y) => new Map(y.map((u) => [u.id, u])), r = o(t), a = o(n), v = (y) => y.name_cn || y.name || y.name_jp || y.title_cn || y.id, d = (y) => a.get(y.studio_id), g = (y) => d(y) ? v(d(y)) : y.dev, _ = (y, u) => "#/" + y + "/" + Rs(u), P = Kf({ api: Nt, esc: ye, series: s, meta: l, studios: n, href: _ }), T = (y, u, c) => "/" + (c ? "thumb" : "img") + "?id=" + Rs(y.id) + "&f=" + Rs(u), R = (y, u = !0) => y?.assets?.cover ? `<img loading="lazy" decoding="async" alt="${ye(v(y))}" src="${T(y, u ? y.thumbs.cover : y.assets.cover, u)}">` : "", j = Ce("search"), q = Ce("grid"), F = Ce("detail"), G = Ce("options");
  let M = "", K = "", A = "#/", V = [], W = 0, I;
  zf(q);
  const U = l.facets, H = n.filter((y) => !y.id.startsWith("name-")), L = { 状态: ["收藏中", "全部", "待确认"], 语言: U.langs, 平台: U.platforms, 评分: ["≥4", "≥3"], 其他: ["显示重复副本", "有 DLC", "有本地副本", "可更新", "已分组"], 类型: U.genres, 厂商: H.map((y) => y.id) };
  G.innerHTML = Ze(Object.entries(L), ([y, u]) => `<h3>${y}</h3>` + Ze(u, (c, m) => `<label><input type="${["状态", "评分"].includes(y) ? "radio" : "checkbox"}" name="${y}" value="${ye(c)}" ${y === "状态" && !m ? "checked" : ""}>${ye(y === "厂商" ? v(a.get(c)) + " · " + a.get(c).card_count : c)}</label>`));
  const Q = [...G.querySelectorAll("input")], ae = (y) => y.normalize("NFKC").toLowerCase().replace(/\s+/g, ""), Te = (y) => ae(JSON.stringify(y)).includes(ae(j.value)), Y = Q[0];
  Ce("refresh").onclick = () => location.reload();
  function C() {
    Q.forEach((y) => y.checked = y === Y), j.value = "", Ce("sort").selectedIndex = 0, N();
  }
  function N() {
    const y = { studios: H, series: K ? null : s, groups: i }[M], u = o({ studio: n, series: s, group: i }[M] || []).get(K);
    if (e.firm.value = M === "studio" ? u : null, e.page.value = { route: M, title: u ? v(u) : { studios: "厂商", series: "系列", groups: "分组" }[M] || "我的收藏", list: !!y, homepage: /^https?:\/\//i.test(u?.homepage) ? u.homepage : "" }, y) {
      e.items.value = y.filter((p) => Te(p)).map((p) => {
        const $ = p.works || p.ids;
        return {
          id: p.id,
          title: v(p),
          url: _({ studios: "studio", series: "series", groups: "group" }[M], p.id),
          count: $.length,
          color: p.color,
          homepage: /^https?:\/\//i.test(p.homepage) ? p.homepage : null,
          roles: p.roles ? "开发 " + (p.roles.developer?.length || 0) + " · 发行 " + (p.roles.publisher?.length || 0) : p.type,
          pictures: $.map((b) => r.get(b)).filter((b) => b?.assets?.cover).slice(0, 4).map((b) => T(b, b.thumbs.cover, !0))
        };
      });
      return;
    }
    const c = Q.filter((p) => p.checked && p !== Q[0]);
    e.filters.value = c.map((p) => ({ index: Q.indexOf(p), label: p.parentNode.textContent }));
    const m = (p, $) => c.some((b) => b.name === p && b.value === $), x = (p, $) => !c.some((b) => b.name === p) || c.some((b) => b.name === p && $?.includes(b.value));
    V = t.filter((p) => !p.archived && (!K || (u?.works || u?.ids || []).includes(p.id)) && (m("状态", "全部") || (m("状态", "待确认") ? !["verified", "ignored"].includes(p.status) : p.status !== "ignored")) && (!p.duplicate_of || m("其他", "显示重复副本")) && Te([p.id, p.title_cn, p.title_jp, p.aliases, p.dev, d(p)?.aliases, g(p), p.genres, p.publisher, p.developers, p.publishers, p.notes, p.lookup, p.clues, p.links_norm]) && x("厂商", p.companies?.map(($) => $.id) || [p.studio_id]) && x("语言", p.langs) && x("平台", p.platforms_norm) && x("类型", p.genres) && (!m("其他", "有 DLC") || p.dlcs?.length) && (!m("其他", "可更新") || p.update_available) && (!m("其他", "有本地副本") || p.copies.some(($) => $.folder_ok)) && (!m("其他", "已分组") || i.some(($) => $.ids.includes(p.id))) && (p.rating || 0) >= (m("评分", "≥4") ? 4 : m("评分", "≥3") ? 3 : 0));
    const k = [null, (p, $) => $.rating - p.rating, (p, $) => String($.release || "").localeCompare(p.release || ""), (p, $) => v(p).localeCompare(v($), "zh"), (p, $) => String($.updated).localeCompare(p.updated), (p, $) => $.size_mb - p.size_mb][Ce("sort").selectedIndex];
    k && V.sort(k);
    const S = (p, $ = g(p)) => ({
      id: p.id,
      url: _("game", p.id),
      title: v(p),
      original: p.title_jp,
      dev: $,
      cover: p.assets?.cover ? T(p, p.thumbs.cover, !0) : null,
      art: p.assets?.cover ? T(p, p.assets.cover, !1) : null
    });
    e.collection.value = t.filter((p) => !p.archived && !p.duplicate_of && p.status !== "ignored").map((p) => S(p)), e.empty.value = !t.length, e.items.value = V.map((p) => S(p, M === "studio" ? [["developer", "开发"], ["publisher", "发行"]].filter(([$]) => u?.roles?.[$]?.includes(p.id)).map(([, $]) => $).join(" · ") : g(p)));
  }
  function ge(y) {
    const u = I.assets?.shots || [];
    u.length && (W = (y + u.length) % u.length, Ce("shot").innerHTML = `<img alt="截图 ${W + 1}" src="${T(I, u[W])}">`, Ce("shotPosition").textContent = W + 1 + " / " + u.length, [...Ce("film").children].forEach((c, m) => c.classList.toggle("active", m === W)), Ce("film").scrollLeft = Ce("film").children[W].offsetLeft - Ce("film").children[0].offsetLeft);
  }
  function oe() {
    Ce("members").innerHTML = Ze(i, (y) => `<label><input type="checkbox" data-group="${ye(y.id)}" ${y.ids.includes(I.id) ? "checked" : ""}>${ye(y.name)}</label>`) + '<button data-op="create">＋ 新建并加入</button>';
  }
  function Ee(y, u, c) {
    const m = y.companies?.filter((x) => x.role === u && a.has(x.id)) || [];
    return m.length ? '<div class="company">' + c + "　" + Ze(m, (x) => x.id.startsWith("name-") ? `<span>${ye(v(a.get(x.id)))}</span>` : `<a href="${_("studio", x.id)}">${a.get(x.id).logo ? `<img alt="" src="data:image/png;base64,${ye(a.get(x.id).logo)}">` : ""}${ye(v(a.get(x.id)))}</a>`) + "</div>" : "";
  }
  function Pe(y) {
    try {
      const u = new URL(y).hostname.replace(/^www[.]/, ""), [c, m, x] = u === "store.steampowered.com" ? ["Steam", '<svg viewBox="0 0 24 24" width="20" fill="none" stroke="currentColor" stroke-width="2"><circle cx="16" cy="7" r="5"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="3.5"/><path d="M1 14l7 3m0-4 3-6m0 10 6-5"/></svg>', "steam"] : u === "dlsite.com" ? ["DLsite", "DL", "dlsite"] : u.endsWith(".itch.io") ? ["itch.io", '<svg viewBox="0 0 24 24" width="18" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 8l2-5h14l2 5M4 10v10h16V10M2 8h20M8 16l1-3h6l1 3"/></svg>', "itch"] : [u, "↗", "web"];
      return /^https?:/.test(y) ? `<a class="platform ${x}" title="${ye(u)}" href="${ye(y)}" target="_blank" rel="noopener noreferrer"><b>${m}</b>${c}</a>` : "";
    } catch {
      return "";
    }
  }
  function vt(y) {
    const u = Ze([...new Set(Object.values(y.links_norm || {}))], Pe);
    return u ? '<h3>作品出处</h3><div class="tools">' + u + "</div>" : "";
  }
  function gt(y) {
    const { assets: u, thumbs: c } = I, m = u.cover ? 1 : 0, x = (S, p, $) => ({ url: T(I, S), thumb: T(I, p, !0), label: $ }), k = (u.shots || []).map((S, p) => x(S, c.shots[p], "截图 " + (p + 1)));
    m && k.unshift(x(u.cover, c.cover, "封面")), k.length && e.viewer.open(v(I), k, y ? 0 : W + m, (S) => {
      S >= m && ge(S - m);
    });
  }
  let B;
  function z(y) {
    const u = !F.open;
    u && (B = { y: scrollY, link: [...q.querySelectorAll(".game")].find((p) => p.hash === location.hash) });
    const c = V.indexOf(y);
    I = y;
    const m = t.filter((p) => p !== y && (p.duplicate_of || p.id) === (y.duplicate_of || y.id)), x = y.archived ? -1 : y.copies.findIndex((p) => p.exe_ok), k = y.series_id ? t.filter((p) => p.id !== y.id && p.series_id === y.series_id && !p.archived && !p.duplicate_of && p.status !== "ignored") : [], S = R(y, !1);
    F.innerHTML = `<div class="detailNav"><button data-close>←　返回</button>
    <span>${c >= 0 && V.length > 1 ? c + 1 + " / " + V.length : ""}</span><button id="editCard">编辑资料</button>
    ${Os || y.can_undo ? `<details class="more"><summary aria-label="更多操作">•••</summary><div>
    ${Os && !y.archived ? '<button id="bind">关联目录</button>' : ""}
    ${y.can_undo ? '<button data-card="undo">撤销上次修改</button>' : ""}
    </div></details>` : ""}${V.includes(y) && V.length > 1 ? '<button aria-label="上一部" data-next="-1">‹</button><button aria-label="下一部" data-next="1">›</button>' : ""}</div>
  <div class="hero ${S ? "" : "noCover"}"><div class="haze" aria-hidden="true">${S}</div>
    ${S ? '<button class="art" aria-label="放大封面">' + S + "</button>" : ""}
    <div class="identity">
    <small class="releaseMeta">${ye([y.release, y.rating != null ? "★ " + y.rating : "", y.sales != null ? "销量 " + y.sales : ""].filter(Boolean).join("　 ·　 "))}</small>
    <h1>${ye(v(y))}</h1><p>${y.title_jp !== v(y) ? ye(y.title_jp) : ""}</p>
    ${Ee(y, "developer", "开发商")}${Ee(y, "publisher", "发行商")}
    ${y.series_id ? `<a href="${_("series", y.series_id)}">查看系列 →</a>` : ""}
    <p>${Ze([...y.langs || [], ...y.genres || []], (p) => '<span class="tag">' + ye(p) + "</span>")}</p>
    <div class="tools">${x >= 0 ? `<button class="accent" data-run="launch" data-i="${x}">▶　启动游戏</button>` : ""}
    ${y.copies.some((p) => p.folder_ok) ? `<button data-run="folder" data-i="${y.copies.findIndex((p) => p.folder_ok)}">打开目录</button>` : ""}</div>
    </div></div>
  <div class="body"><div>
  ${y.desc ? "<h3>作品简介</h3><p>" + ye(y.desc) + "</p>" : ""}
  ${y.thumbs.shots.length ? `<div class="row shotHeading"><h3>游戏画廊</h3><small id="shotPosition"></small></div><button id="shot" aria-label="放大截图"></button><div class="strip" id="film">${Ze(y.thumbs.shots, (p, $) => `<button data-slide="${$}"><img loading="lazy" alt="第 ${$ + 1} 张" src="${T(y, p, !0)}"></button>`)}</div>` : ""}
  <p>${ye(y.notes)}</p>
  ${y.dlcs?.length ? "<h3>DLC · " + y.dlcs.length + "</h3>" : ""}
  ${Ze(y.dlcs, (p) => `<p>${p.local ? "本地已有" : p.local === !1 ? "本地未收录" : "未知"} · ${Gf(p.link, p.title) || ye(p.title)}</p>`)}</div>
  <div>${vt(y)}
  ${k.length ? "<h3>同系列收藏</h3>" + Ze(k, (p) => `<a class="sibling" href="${_("game", p.id)}">${R(p)}<span>${ye(v(p))}</span></a>`) : ""}
  <h3>我的分组</h3><div id="members"></div>
  ${y.copies.length ? `<details><summary>本地副本 · ${y.copies.length}　${ye(y.version_local)}</summary>
  <p>最新 ${ye(y.version_latest || "未知")} · ${y.update_available == null ? "更新未知" : y.update_available ? "可更新" : "无更新"}</p>
  ${Ze(y.copies, (p, $) => `<article><p>${ye(p.path)}<br>${ye(p.exe || "未指定主程序")} · ${ye(p.size_mb ?? "—")} MB · ${ye(p.version || "版本未知")}</p>
  <button data-run="launch" data-i="${$}" ${p.exe_ok ? "" : "disabled"}>启动</button> <button data-run="folder" data-i="${$}" ${p.folder_ok ? "" : "disabled"}>打开目录</button><p>${p.folder_ok ? p.exe_ok ? "" : "主程序不可用" : "目录不可用"}</p></article>`)}
  </details>` : ""}
  ${m.length ? "<h3>同作品其他副本</h3>" + Ze(m, (p) => `<a href="${_("game", p.id)}">${ye(p.id)}</a>`) : ""}
  </div></div>`, e.attachWindow(F), oe(), F.showModal(), ge(0), F.scrollTop = 0, u && sl(B?.link, F);
  }
  function pe() {
    const [y = "", u = ""] = location.hash.slice(2).split("/");
    if (y === "archive") {
      location.replace("#/");
      return;
    }
    const c = decodeURIComponent(u);
    if (y === "game" && r.has(c)) {
      q.children.length || N(), Ce("zoom").close(), z(r.get(c));
      return;
    }
    Ce("zoom").close(), F.close(), (M !== y || K !== c) && (j.value = "", Q.forEach((m) => m.checked = m === Y), window.scrollTo(0, 0)), M = y, K = c, A = location.hash || "#/", N();
  }
  F.onclose = () => {
    F.open || (location.hash.startsWith("#/game/") && history.replaceState(null, "", A), B && location.hash === A && (B.link?.focus({ preventScroll: !0 }), window.scrollTo(0, B.y)), B = null);
  }, F.addEventListener("click", (y) => {
    y.target.closest('a[href^="#/"]') && !y.target.closest("a").hash.startsWith("#/game/") && C();
  });
  function Ge() {
    sl(B?.link, F, !0), F.close();
  }
  F.addEventListener("cancel", (y) => {
    y.preventDefault(), Ge();
  }), document.querySelectorAll("dialog").forEach((y) => y.addEventListener("click", (u) => {
    u.target === y && (y === F ? Ge() : y.close());
  })), window.onhashchange = pe, j.oninput = N, Ce("sort").onchange = G.onchange = N, Ce("filter").onclick = () => Ce("sheet").showModal();
  async function ke(y) {
    i = await Nt("groups", y), F.open && oe(), N();
  }
  document.onchange = async (y) => {
    const u = y.target;
    if (u.type === "color" && await ke({ action: "set_color", id: u.parentNode.dataset.id, color: u.value }), u.dataset.group) try {
      await ke({ action: u.checked ? "add_game" : "remove_game", id: u.dataset.group, card_id: I.id });
    } finally {
      oe();
    }
  }, document.onclick = async (y) => {
    const u = y.target.closest("button");
    if (!u) return;
    const c = u.dataset;
    if ("close" in c && (u.closest("dialog") === F ? Ge() : u.closest("dialog").close()), "reset" in c && C(), "index" in c && (Q[c.index].checked = !1, Q.some((m) => m.name === "状态" && m.checked) || (Q[0].checked = !0), N()), c.next && location.replace(_("game", V[(V.indexOf(I) + Number(c.next) + V.length) % V.length].id)), u.id === "editCard" && P(I), u.id === "bind" && (await Nt("bind", { id: I.id })).changed && location.reload(), c.card === "undo" && (await Nt("card", { action: c.card, id: I.id, expected: I.revision }), location.reload()), (u.id === "shot" || u.classList.contains("art")) && gt(u.id !== "shot"), c.slide && ge(+c.slide), !(c.run === "launch" && I.status !== "verified" && !confirm(`主程序由扫描推测，请确认路径正确且文件可信。
` + I.copies[+c.i].exe)) && (c.run && await Nt("launch", { id: I.id, index: +c.i, action: c.run }), c.op)) {
      const m = c.op, x = u.parentNode.dataset.id || "";
      if (m === "delete") {
        confirm("删除这个分组？游戏和名片会保留。") && await ke({ action: m, id: x });
        return;
      }
      const k = prompt("分组名称")?.trim();
      if (!k) return;
      await ke({ action: m, id: x, name: k }), F.open && m === "create" && await ke({ action: "add_game", id: i.at(-1).id, card_id: I.id });
    }
  }, document.onkeydown = (y) => {
    F.open && !Ce("zoom").open && !Ce("editor").open && ["ArrowLeft", "ArrowRight"].includes(y.key) && (y.preventDefault(), ge(W + (y.key === "ArrowLeft" ? -1 : 1))), !document.querySelector("dialog[open]") && (y.key === "/" && document.activeElement !== j && (y.preventDefault(), j.focus()), y.key === "Escape" && (j.value = "", N()));
  }, pe(), Os && await Nt("ready", {});
}
const Jf = {
  key: 1,
  id: "frame",
  class: "frame"
}, Xf = {
  "data-win": "minimize",
  "aria-label": "最小化"
}, Zf = {
  "data-win": "maximize",
  "aria-label": "最大化或还原"
}, Qf = {
  "data-win": "close",
  "aria-label": "关闭"
}, ed = { "aria-label": "主导航" }, td = ["href", "aria-label", "title"], nd = { class: "heading" }, sd = { class: "titleLine" }, id = {
  key: 0,
  class: "count"
}, ld = { class: "search" }, od = { class: "controls" }, rd = {
  class: "sort",
  title: "排序"
}, ad = ["aria-pressed"], ud = {
  class: "accent",
  popovertarget: "addMenu",
  title: "添加与管理",
  "aria-label": "添加与管理"
}, cd = { id: "addCard" }, fd = { id: "refresh" }, dd = {
  key: 0,
  class: "accent",
  "data-op": "create",
  "aria-label": "新建分组",
  title: "新建分组"
}, pd = {
  key: 1,
  id: "chips"
}, hd = ["data-index"], vd = {
  key: 2,
  role: "alert"
}, gd = ["href"], md = {
  key: 0,
  class: "strip"
}, yd = ["src"], bd = ["href"], _d = ["data-id"], wd = ["value"], xd = ["href", "title"], kd = { class: "box" }, Cd = {
  class: "wash",
  "aria-hidden": "true"
}, Sd = ["src"], $d = ["src"], Md = {
  key: 1,
  class: "placeholder"
}, Td = { class: "gameTitle" }, Ed = { key: 0 }, Ad = {
  key: 2,
  class: "welcome"
}, Ld = {
  key: 1,
  "data-op": "create"
}, Pd = {
  key: 2,
  "data-reset": ""
}, Od = { class: "row prefsHead" }, Rd = ["aria-checked"], Id = ["aria-checked"], jd = { class: "help" }, Fd = { class: "row" }, Dd = ["disabled"], Nd = { role: "status" }, Hd = ["value"], Vd = /* @__PURE__ */ Pn({
  __name: "App",
  setup(e) {
    const t = /* @__PURE__ */ ee(), n = /* @__PURE__ */ Jt(), s = /* @__PURE__ */ ee(), i = /* @__PURE__ */ ee(), l = /* @__PURE__ */ Jt({ route: "", title: "我的收藏", list: !1, homepage: "" }), o = /* @__PURE__ */ Jt([]), r = /* @__PURE__ */ Jt([]), a = /* @__PURE__ */ Jt([]), v = [["", "收藏", tl], ["studios", "厂商", ku], ["series", "系列", Pu], ["groups", "分组", Mu]], d = { studio: "studios", group: "groups" }, g = Ae(() => d[l.value.route] ?? l.value.route), _ = /* @__PURE__ */ ee(!1), P = /* @__PURE__ */ ee(!1), T = /* @__PURE__ */ ee(""), R = /* @__PURE__ */ ee(), j = /* @__PURE__ */ ee(!1), q = /* @__PURE__ */ ee(!1), F = new URLSearchParams(location.search).has("desktop"), G = (Y) => document.getElementById(Y);
    async function M(Y) {
      const C = await fetch("/api/window", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: Y }) });
      if (!C.ok) throw Error("窗口操作失败");
      return C.json();
    }
    function K(Y) {
      if (j.value) {
        const C = G("frame").cloneNode(!0);
        C.removeAttribute("id"), Y.prepend(C);
      }
    }
    function A(Y) {
      q.value = Y, document.documentElement.classList.toggle("masked", Y);
    }
    const V = /* @__PURE__ */ ee(localStorage.originalTitle === "true");
    async function W() {
      const Y = !V.value;
      j.value ? await M(Y ? "original" : "translated") : localStorage.originalTitle = String(Y), V.value = Y;
    }
    const I = /* @__PURE__ */ ee(localStorage.compactDisplay === "true"), U = /* @__PURE__ */ ee(""), H = /* @__PURE__ */ ee("");
    async function L(Y) {
      j.value ? await M(Y ? "compact" : "standard") : localStorage.compactDisplay = String(Y), I.value = Y;
    }
    async function Q() {
      R.value?.showModal(), R.value.scrollTop = 0, H.value = "";
      try {
        const Y = await fetch("/api/mcp-config");
        if (!Y.ok) throw Error();
        U.value = JSON.stringify(await Y.json(), null, 2);
      } catch {
        H.value = "配置读取失败，请查看 README";
      }
    }
    async function ae() {
      try {
        await navigator.clipboard.writeText(U.value), H.value = "已复制";
      } catch {
        R.value?.querySelector("textarea")?.select(), H.value = "请按 Ctrl+C 复制";
      }
    }
    async function Te() {
      const Y = !q.value;
      j.value ? await M(Y ? "hide" : "show") : localStorage.setItem("privateDisplay", String(Y)), A(Y);
    }
    return ri(async () => {
      try {
        if (F)
          try {
            const oe = await M("init");
            j.value = !0, I.value = !!oe.compact, V.value = !!oe.original, document.documentElement.classList.add("desktop"), A(oe.private);
          } catch {
            A(localStorage.privateDisplay === "true");
          }
        else A(localStorage.privateDisplay === "true");
        const Y = (oe) => oe.target instanceof Element && !!oe.target.closest(".drag");
        let C = null, N = !1;
        document.addEventListener("mousedown", (oe) => {
          if (!(oe.button !== 0 || !Y(oe))) {
            if (oe.detail >= 2) {
              C = null, M("maximize");
              return;
            }
            C = { x: oe.screenX, y: oe.screenY }, N = !1;
          }
        }), document.addEventListener("mousemove", (oe) => {
          !C || N || !(oe.buttons & 1) || Math.abs(oe.screenX - C.x) + Math.abs(oe.screenY - C.y) < 4 || (N = !0, C = null, M("start_dragging"));
        });
        const ge = () => {
          C = null, N = !1;
        };
        document.addEventListener("mouseup", ge), window.addEventListener("blur", ge), document.addEventListener("click", (oe) => {
          const Ee = oe.target.closest("[data-win]")?.dataset.win;
          Ee && M(Ee);
        }), await xn(), await Yf({ page: l, firm: n, items: o, collection: r, empty: _, filters: a, attachWindow: K, viewer: s.value }), P.value = !0;
      } catch (Y) {
        T.value = String(Y);
      }
    }), (Y, C) => (O(), D(re, null, [
      Z(Fc, {
        ref_key: "viewer",
        ref: s
      }, null, 512),
      Z(Uf, {
        ref_key: "importer",
        ref: i,
        desktop: te(F)
      }, null, 8, ["desktop"]),
      q.value ? le("", !0) : (O(), At($c, {
        key: 0,
        ref_key: "shelf",
        ref: t,
        items: o.value,
        original: V.value
      }, null, 8, ["items", "original"])),
      j.value ? (O(), D("div", Jf, [
        C[7] || (C[7] = f("div", { class: "drag" }, null, -1)),
        f("button", Xf, [
          Z(te(Ou))
        ]),
        f("button", Zf, [
          Z(te(Hu))
        ]),
        f("button", Qf, [
          Z(te(tn))
        ])
      ])) : le("", !0),
      f("nav", ed, [
        C[9] || (C[9] = f("a", {
          class: "brand",
          href: "#/",
          "aria-label": "GameVault 首页",
          title: "GameVault"
        }, [
          f("b", null, "GV")
        ], -1)),
        C[10] || (C[10] = f("span", {
          class: "navRule",
          "aria-hidden": "true"
        }, null, -1)),
        (O(), D(re, null, kt(v, ([N, ge, oe]) => f("a", {
          key: N,
          href: "#/" + N,
          class: Ue({ active: g.value === N }),
          "aria-label": ge,
          title: ge
        }, [
          (O(), At(zr(oe))),
          f("span", null, X(ge), 1)
        ], 10, td)), 64)),
        f("button", {
          id: "settings",
          onClick: Q,
          "aria-label": "设置",
          title: "设置"
        }, [
          Z(te(Du)),
          C[8] || (C[8] = f("span", null, "设置", -1))
        ])
      ]),
      f("main", null, [
        f("header", null, [
          f("div", nd, [
            f("div", sd, [
              f("h1", null, X(l.value.title), 1),
              P.value ? (O(), D("span", id, X(String(o.value.length).padStart(2, "0")), 1)) : le("", !0)
            ])
          ]),
          f("div", ld, [
            Z(te(Fu)),
            C[11] || (C[11] = f("input", {
              type: "search",
              id: "search",
              placeholder: "搜索收藏",
              "aria-label": "搜索"
            }, null, -1)),
            C[12] || (C[12] = f("kbd", null, "/", -1))
          ]),
          Tt(f("div", od, [
            f("label", rd, [
              Z(te(xu)),
              C[13] || (C[13] = f("select", {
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
              class: Ue({ on: a.value.length })
            }, [
              Z(te(Nu))
            ], 2),
            !q.value && o.value.length ? (O(), D("button", {
              key: 0,
              class: "shelfEntry",
              title: "全屏浏览",
              "aria-label": "全屏浏览",
              onClick: C[0] || (C[0] = (N) => t.value?.open())
            }, [
              Z(te(Tu)),
              C[14] || (C[14] = f("span", null, "全屏", -1))
            ])) : le("", !0),
            f("button", {
              class: "density",
              title: "紧凑排列",
              "aria-label": "紧凑排列",
              "aria-pressed": I.value,
              onClick: C[1] || (C[1] = (N) => L(!I.value))
            }, [
              Z(te(Eu))
            ], 8, ad),
            f("button", ud, [
              Z(te(Ls))
            ]),
            f("div", {
              id: "addMenu",
              popover: "",
              onClick: C[3] || (C[3] = (N) => N.currentTarget.hidePopover())
            }, [
              te(F) ? (O(), D("button", {
                key: 0,
                id: "importGames",
                onClick: C[2] || (C[2] = (N) => i.value?.open())
              }, [
                Z(te(Ao)),
                C[15] || (C[15] = he("导入游戏…", -1))
              ])) : le("", !0),
              f("button", cd, [
                Z(te(Ls)),
                C[16] || (C[16] = he("添加作品", -1))
              ]),
              f("button", fd, [
                Z(te(Iu)),
                C[17] || (C[17] = he("刷新收藏", -1))
              ])
            ])
          ], 512), [
            [Wa, !l.value.list]
          ]),
          l.value.route === "groups" ? (O(), D("button", dd, [
            Z(te(Ls))
          ])) : le("", !0)
        ]),
        n.value ? (O(), At(cc, {
          key: n.value.id,
          firm: n.value,
          title: l.value.title,
          background: q.value ? void 0 : o.value.find((N) => N.cover)?.cover
        }, null, 8, ["firm", "title", "background"])) : le("", !0),
        !l.value.list && a.value.length ? (O(), D("div", pd, [
          (O(!0), D(re, null, kt(a.value, (N) => (O(), D("button", {
            "data-index": N.index,
            key: N.index
          }, X(N.label) + " ×", 9, hd))), 128)),
          C[18] || (C[18] = f("button", { "data-reset": "" }, "重置", -1))
        ])) : le("", !0),
        T.value ? (O(), D("p", vd, X(T.value), 1)) : le("", !0),
        f("section", {
          id: "grid",
          class: Ue({ list: l.value.list, compact: I.value && !l.value.list })
        }, [
          l.value.list ? (O(!0), D(re, { key: 0 }, kt(o.value, (N) => (O(), D("article", {
            key: N.id
          }, [
            f("a", {
              href: N.url
            }, [
              N.pictures?.length ? (O(), D("div", md, [
                (O(!0), D(re, null, kt(N.pictures, (ge) => (O(), D("img", {
                  src: ge,
                  loading: "lazy",
                  alt: ""
                }, null, 8, yd))), 256))
              ])) : le("", !0),
              f("h2", null, X(N.title), 1),
              f("small", null, X(N.count) + " 部作品　" + X(N.roles), 1)
            ], 8, gd),
            N.homepage ? (O(), D("a", {
              key: 0,
              href: N.homepage,
              target: "_blank",
              rel: "noreferrer",
              class: "gold"
            }, "官网 ↗", 8, bd)) : le("", !0),
            l.value.route === "groups" ? (O(), D("div", {
              key: 1,
              class: "tools",
              "data-id": N.id
            }, [
              f("input", {
                type: "color",
                "aria-label": "换色",
                value: N.color
              }, null, 8, wd),
              C[19] || (C[19] = f("button", { "data-op": "rename" }, "重命名", -1)),
              C[20] || (C[20] = f("button", { "data-op": "delete" }, "删除", -1))
            ], 8, _d)) : le("", !0)
          ]))), 128)) : (O(!0), D(re, { key: 1 }, kt(o.value, (N, ge) => (O(), D("a", {
            class: "game",
            key: N.id,
            href: N.url,
            title: q.value ? void 0 : V.value && N.original || N.title
          }, [
            f("div", kd, [
              N.cover ? (O(), D(re, { key: 0 }, [
                f("div", Cd, [
                  f("img", {
                    src: N.cover,
                    alt: "",
                    loading: "lazy"
                  }, null, 8, Sd)
                ]),
                f("img", {
                  src: N.cover,
                  alt: "",
                  loading: "lazy",
                  decoding: "async"
                }, null, 8, $d)
              ], 64)) : (O(), D("div", Md, X(N.title), 1)),
              q.value ? (O(), At(te(el), {
                key: 2,
                class: "veil"
              })) : le("", !0)
            ]),
            f("div", Td, [
              f("strong", null, X(q.value ? "藏品 " + String(ge + 1).padStart(2, "0") : V.value && N.original || N.title), 1),
              f("small", null, X(String(ge + 1).padStart(2, "0")), 1)
            ]),
            q.value ? le("", !0) : (O(), D("span", Ed, X(N.dev), 1))
          ], 8, xd))), 128)),
          P.value && !o.value.length ? (O(), D("article", Ad, [
            Z(te(tl)),
            f("h2", null, X(_.value ? "收藏第一部作品" : l.value.route === "groups" ? "还没有分组" : "没有匹配的内容"), 1),
            _.value && !l.value.list ? (O(), D(re, { key: 0 }, [
              C[21] || (C[21] = f("p", null, "从本地游戏目录导入，或手动添加作品。", -1)),
              te(F) ? (O(), D("button", {
                key: 0,
                class: "accent",
                onClick: C[4] || (C[4] = (N) => i.value?.open())
              }, "导入游戏")) : le("", !0),
              f("button", {
                class: Ue({ accent: !te(F) }),
                onClick: C[5] || (C[5] = (N) => G("addCard").click())
              }, "添加作品", 2)
            ], 64)) : l.value.route === "groups" ? (O(), D("button", Ld, "新建分组")) : (O(), D("button", Pd, "清空搜索和筛选"))
          ])) : le("", !0)
        ], 2)
      ]),
      f("dialog", {
        ref_key: "settings",
        ref: R,
        class: "prefs"
      }, [
        f("div", Od, [
          C[22] || (C[22] = f("h2", null, "设置", -1)),
          f("button", {
            type: "button",
            onClick: C[6] || (C[6] = (N) => R.value?.close()),
            "aria-label": "关闭设置"
          }, [
            Z(te(tn))
          ])
        ]),
        f("section", null, [
          f("button", {
            role: "switch",
            "aria-checked": V.value,
            onClick: W
          }, [
            Z(te(Lu)),
            C[23] || (C[23] = he("优先显示原名", -1)),
            C[24] || (C[24] = f("i", null, null, -1))
          ], 8, Rd),
          C[27] || (C[27] = f("p", null, "收藏墙缺少原名时显示收藏标题。", -1)),
          f("button", {
            id: "privacy",
            role: "switch",
            "aria-checked": q.value,
            onClick: Te
          }, [
            Z(te(el)),
            C[25] || (C[25] = he("隐蔽模式", -1)),
            C[26] || (C[26] = f("i", null, null, -1))
          ], 8, Id),
          C[28] || (C[28] = f("p", null, "隐藏收藏墙的封面和标题，详情仍可查看。", -1))
        ]),
        f("details", jd, [
          C[37] || (C[37] = f("summary", null, "使用帮助 · GameVault 1.0", -1)),
          f("section", null, [
            C[32] || (C[32] = xa("<h3>导入游戏</h3><p>点击收藏页右上角的 ＋ 选择「导入游戏…」。可以批量识别游戏库根目录下的文件夹，识别完成后逐个确认并补充标题、简介和封面；也可以直接选择单个游戏文件夹或 <code>.exe</code> 主程序。导入只读取游戏目录，不会写入或移动游戏文件。</p><p>列表里没有出现的游戏，可以用「添加作品」手动收藏；已有作品可在详情页「关联目录」绑定本地副本。</p><h3>浏览与快捷键</h3><ul><li><kbd>/</kbd> 搜索，<kbd>Esc</kbd> 清空搜索或关闭当前窗口。</li><li>详情页用 <kbd>←</kbd> <kbd>→</kbd> 切换画廊截图。</li><li>全屏浏览中用方向键、滚轮或拖拽切换作品，<kbd>H</kbd> 隐藏界面，<kbd>M</kbd> 静音，<kbd>Esc</kbd> 返回收藏。</li></ul><h3>接入自己的 AI 助手</h3><p>GameVault 不内置模型和聊天框。通过 MCP 把收藏交给你的 Agent，可以查找作品、补充资料、整理分组、查看内容缺口或起草公共线索。</p>", 7)),
            f("div", Fd, [
              f("button", {
                disabled: !U.value,
                onClick: ae
              }, "复制 MCP 配置", 8, Dd),
              f("small", Nd, X(H.value), 1)
            ]),
            f("details", null, [
              C[29] || (C[29] = f("summary", null, "如何连接", -1)),
              C[30] || (C[30] = f("p", null, [
                he("安装 Python 3.11 或更新版本，在 GameVault 目录运行 "),
                f("code", null, "python -m pip install -r requirements.txt"),
                he("。把下面的配置合并到支持 stdio 的 MCP 客户端，必要时将 python 换成解释器绝对路径。完整字段与工具约定见目录中的 AGENT.md。")
              ], -1)),
              f("textarea", {
                readonly: "",
                "aria-label": "MCP 配置",
                value: U.value,
                rows: "7"
              }, null, 8, Hd),
              C[31] || (C[31] = f("p", null, "只连接可信客户端。Agent 能读取和修改名片，资料可能发送给你选择的模型。", -1))
            ]),
            C[33] || (C[33] = f("h3", null, "备份与迁移", -1)),
            C[34] || (C[34] = f("p", null, "关闭应用和 Agent 后，复制整个 GameVault 文件夹即可保留名片、封面和分组。游戏本体和存档不在这里，需要单独备份。", -1)),
            C[35] || (C[35] = f("h3", null, "常见问题", -1)),
            C[36] || (C[36] = f("ul", null, [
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
vu(Vd).mount("#app");
