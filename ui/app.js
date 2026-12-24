// @__NO_SIDE_EFFECTS__
function Ys(e) {
  const t = /* @__PURE__ */ Object.create(null);
  for (const n of e.split(",")) t[n] = 1;
  return (n) => n in t;
}
const _e = {}, Wt = [], gt = () => {
}, fi = () => !1, ls = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // uppercase letter
(e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), is = (e) => e.startsWith("onUpdate:"), Te = Object.assign, Xs = (e, t) => {
  const n = e.indexOf(t);
  n > -1 && e.splice(n, 1);
}, Ho = Object.prototype.hasOwnProperty, ve = (e, t) => Ho.call(e, t), le = Array.isArray, Pt = (e) => sn(e) === "[object Map]", en = (e) => sn(e) === "[object Set]", vl = (e) => sn(e) === "[object Date]", re = (e) => typeof e == "function", Ce = (e) => typeof e == "string", yt = (e) => typeof e == "symbol", me = (e) => e !== null && typeof e == "object", di = (e) => (me(e) || re(e)) && re(e.then) && re(e.catch), pi = Object.prototype.toString, sn = (e) => pi.call(e), Vo = (e) => sn(e).slice(8, -1), hi = (e) => sn(e) === "[object Object]", Zs = (e) => Ce(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, hn = /* @__PURE__ */ Ys(
  // the leading comma is intentional so empty string "" is also included
  ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
), Bo = 1e4, os = (e) => {
  let t = /* @__PURE__ */ Object.create(null), n = 0;
  return ((s) => {
    const l = t[s];
    return l !== void 0 ? l : (++n > Bo && (t = /* @__PURE__ */ Object.create(null), n = 1), t[s] = e(s));
  });
}, Uo = /-\w/g, Ue = /* @__PURE__ */ os((e) => e.replace(Uo, (t) => t.slice(1).toUpperCase())), Ko = /\B([A-Z])/g, jt = /* @__PURE__ */ os(
  (e) => e.replace(Ko, "-$1").toLowerCase()
), rs = /* @__PURE__ */ os((e) => e.charAt(0).toUpperCase() + e.slice(1)), ys = /* @__PURE__ */ os((e) => e ? `on${rs(e)}` : ""), vt = (e, t) => !Object.is(e, t), Bn = (e, ...t) => {
  for (let n = 0; n < e.length; n++)
    e[n](...t);
}, vi = (e, t, n, s = !1) => {
  Object.defineProperty(e, t, {
    configurable: !0,
    enumerable: !1,
    writable: s,
    value: n
  });
}, Qs = (e) => {
  const t = parseFloat(e);
  return isNaN(t) ? e : t;
}, Wo = (e) => {
  const t = Ce(e) ? Number(e) : NaN;
  return isNaN(t) ? e : t;
};
let ml;
const as = () => ml || (ml = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {});
function Mt(e) {
  if (le(e)) {
    const t = {};
    for (let n = 0; n < e.length; n++) {
      const s = e[n], l = Ce(s) ? Jo(s) : Mt(s);
      if (l)
        for (const i in l)
          t[i] = l[i];
    }
    return t;
  } else if (Ce(e) || me(e))
    return e;
}
const qo = /;(?![^(]*\))/g, zo = /:([^]+)/, Go = /"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;
function Jo(e) {
  const t = {};
  return e.replace(Go, (n) => n.startsWith("/*") ? "" : n).split(qo).forEach((n) => {
    if (n) {
      const s = n.split(zo);
      s.length > 1 && (t[s[0].trim()] = s[1].trim());
    }
  }), t;
}
function Be(e) {
  let t = "";
  if (Ce(e))
    t = e;
  else if (le(e))
    for (let n = 0; n < e.length; n++) {
      const s = Be(e[n]);
      s && (t += s + " ");
    }
  else if (me(e))
    for (const n in e)
      e[n] && (t += n + " ");
  return t.trim();
}
const Yo = "itemscope,allowfullscreen,disablepictureinpicture,disableremoteplayback,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly", Xo = /* @__PURE__ */ Ys(Yo);
function mi(e) {
  return !!e || e === "";
}
function Zo(e, t, n) {
  if (e.length !== t.length) return !1;
  let s = !0;
  for (let l = 0; s && l < e.length; l++)
    s = ln(e[l], t[l], n);
  return s;
}
function gl(e, t, n) {
  if (e.size !== t.size) return !1;
  const s = Array.from(t), l = new Uint8Array(s.length);
  for (const i of e) {
    let o = -1;
    for (let r = 0; r < s.length; r++)
      if (!l[r] && ln(i, s[r], n)) {
        o = r;
        break;
      }
    if (o < 0) return !1;
    l[o] = 1;
  }
  return !0;
}
function Qo(e, t, n) {
  let s = Pt(e), l = Pt(t);
  if (s || l || (s = en(e), l = en(t), s || l))
    return s && l ? gl(e, t, n) : !1;
  const i = Object.keys(e).length, o = Object.keys(t).length;
  if (i !== o)
    return !1;
  for (const r in e) {
    const a = ve(e, r), v = ve(t, r);
    if (a && !v || !a && v || !ln(e[r], t[r], n))
      return !1;
  }
  return bl(e) === bl(t);
}
function yl(e, t, n, s) {
  n || (n = [/* @__PURE__ */ new Map(), /* @__PURE__ */ new Map()]);
  const [l, i] = n;
  if (l.has(e) || i.has(t))
    return l.get(e) === t && i.get(t) === e;
  l.set(e, t), i.set(t, e);
  const o = s(e, t, n);
  return l.delete(e), i.delete(t), o;
}
function ln(e, t, n) {
  if (e === t) return !0;
  let s = vl(e), l = vl(t);
  return s || l ? s && l ? e.getTime() === t.getTime() : !1 : (s = yt(e), l = yt(t), s || l ? e === t : (s = le(e), l = le(t), s || l ? s && l ? yl(e, t, n, Zo) : !1 : (s = me(e), l = me(t), s || l ? !s || !l ? !1 : yl(e, t, n, Qo) : String(e) === String(t))));
}
function gi(e, t) {
  return e.findIndex((n) => ln(n, t));
}
function bl(e) {
  return Object.getPrototypeOf(e) === null && e[Symbol.toPrimitive] == null && typeof e.toString != "function" && typeof e.valueOf != "function" ? sn(e) : String(e);
}
const yi = (e) => !!(e && e.__v_isRef === !0), B = (e) => Ce(e) ? e : e == null ? "" : le(e) || me(e) && (e.toString === pi || !re(e.toString)) ? yi(e) ? B(e.value) : JSON.stringify(e, bi, 2) : String(e), bi = (e, t) => yi(t) ? bi(e, t.value) : Pt(t) ? {
  [`Map(${t.size})`]: [...t.entries()].reduce(
    (n, [s, l], i) => (n[bs(s, i) + " =>"] = l, n),
    {}
  )
} : en(t) ? {
  [`Set(${t.size})`]: [...t.values()].map((n) => bs(n))
} : yt(t) ? bs(t) : me(t) && !le(t) && !hi(t) ? String(t) : t, bs = (e, t = "") => {
  var n;
  return (
    // Symbol.description in es2019+ so we need to cast here to pass
    // the lib: es2016 check
    yt(e) ? `Symbol(${(n = e.description) != null ? n : t})` : e
  );
};
let Le;
class _i {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t = !1) {
    this.detached = t, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this._warnOnRun = !0, this.__v_skip = !0, !t && Le && (Le.active ? (this.parent = Le, this.index = (Le.scopes || (Le.scopes = [])).push(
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
        const l = this.scopes.slice();
        for (t = 0, n = l.length; t < n; t++)
          l[t].resume();
      }
      const s = this.effects.slice();
      for (t = 0, n = s.length; t < n; t++)
        s[t].resume();
    }
  }
  run(t) {
    if (this._active) {
      const n = Le;
      try {
        return Le = this, t();
      } finally {
        Le = n;
      }
    }
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  on() {
    ++this._on === 1 && (this.prevScope = Le, Le = this);
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  off() {
    if (this._on > 0 && --this._on === 0) {
      if (Le === this)
        Le = this.prevScope;
      else {
        let t = Le;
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
        const l = this.scopes.slice();
        for (n = 0, s = l.length; n < s; n++)
          l[n].stop(!0);
        this.scopes.length = 0;
      }
      if (!this.detached && this.parent && !t) {
        const l = this.parent.scopes.pop();
        l && l !== this && (this.parent.scopes[this.index] = l, l.index = this.index);
      }
      this.parent = void 0;
    }
  }
}
function ki() {
  return Le;
}
function er(e, t = !1) {
  Le && (Le.active ? Le.cleanups.push(e) : e());
}
let we;
const _s = /* @__PURE__ */ new WeakSet();
class wi {
  constructor(t) {
    this.fn = t, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, Le && (Le.active ? Le.effects.push(this) : this.flags &= -2);
  }
  pause() {
    this.flags |= 64;
  }
  resume() {
    this.flags & 64 && (this.flags &= -65, _s.has(this) && (_s.delete(this), this.trigger()));
  }
  /**
   * @internal
   */
  notify() {
    this.flags & 2 && !(this.flags & 32) || this.flags & 8 || Ci(this);
  }
  run() {
    if (!(this.flags & 1))
      return this.fn();
    this.flags |= 2, _l(this), Si(this);
    const t = we, n = it;
    we = this, it = !0;
    try {
      return this.fn();
    } finally {
      $i(this), we = t, it = n, this.flags &= -3;
    }
  }
  stop() {
    if (this.flags & 1) {
      for (let t = this.deps; t; t = t.nextDep)
        nl(t);
      this.deps = this.depsTail = void 0, _l(this), this.onStop && this.onStop(), this.flags &= -2;
    }
  }
  trigger() {
    this.flags & 64 ? _s.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
  }
  /**
   * @internal
   */
  runIfDirty() {
    js(this) && this.run();
  }
  get dirty() {
    return js(this);
  }
}
let xi = 0, vn, mn;
function Ci(e, t = !1) {
  if (e.flags |= 8, t) {
    e.next = mn, mn = e;
    return;
  }
  e.next = vn, vn = e;
}
function el() {
  xi++;
}
function tl() {
  if (--xi > 0)
    return;
  if (mn) {
    let t = mn;
    for (mn = void 0; t; ) {
      const n = t.next;
      t.next = void 0, t.flags &= -9, t = n;
    }
  }
  let e;
  for (; vn; ) {
    let t = vn;
    for (vn = void 0; t; ) {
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
function Si(e) {
  for (let t = e.deps; t; t = t.nextDep)
    t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function $i(e) {
  let t, n = e.depsTail, s = n;
  for (; s; ) {
    const l = s.prevDep;
    s.version === -1 ? (s === n && (n = l), nl(s), tr(s)) : t = s, s.dep.activeLink = s.prevActiveLink, s.prevActiveLink = void 0, s = l;
  }
  e.deps = t, e.depsTail = n;
}
function js(e) {
  for (let t = e.deps; t; t = t.nextDep)
    if (t.dep.version !== t.version || t.dep.computed && (Mi(t.dep.computed) || t.dep.version !== t.version))
      return !0;
  return !!e._dirty;
}
function Mi(e) {
  if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === xn) || (e.globalVersion = xn, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !js(e))))
    return;
  e.flags |= 2;
  const t = e.dep, n = we, s = it;
  we = e, it = !0;
  try {
    Si(e);
    const l = e.fn(e._value);
    (t.version === 0 || vt(l, e._value)) && (e.flags |= 128, e._value = l, t.version++);
  } catch (l) {
    throw t.version++, l;
  } finally {
    we = n, it = s, $i(e), e.flags &= -3;
  }
}
function nl(e, t = !1) {
  const { dep: n, prevSub: s, nextSub: l } = e;
  if (s && (s.nextSub = l, e.prevSub = void 0), l && (l.prevSub = s, e.nextSub = void 0), n.subs === e && (n.subs = s, !s && n.computed)) {
    n.computed.flags &= -5;
    for (let i = n.computed.deps; i; i = i.nextDep)
      nl(i, !0);
  }
  !t && !--n.sc && n.map && n.map.delete(n.key);
}
function tr(e) {
  const { prevDep: t, nextDep: n } = e;
  t && (t.nextDep = n, e.prevDep = void 0), n && (n.prevDep = t, e.nextDep = void 0);
}
let it = !0;
const Ti = [];
function bt() {
  Ti.push(it), it = !1;
}
function _t() {
  const e = Ti.pop();
  it = e === void 0 ? !0 : e;
}
function _l(e) {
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
let xn = 0;
class nr {
  constructor(t, n) {
    this.sub = t, this.dep = n, this.version = n.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
  }
}
class sl {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t) {
    this.computed = t, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
  }
  track(t) {
    if (!we || !it || we === this.computed)
      return;
    let n = this.activeLink;
    if (n === void 0 || n.sub !== we)
      n = this.activeLink = new nr(we, this), we.deps ? (n.prevDep = we.depsTail, we.depsTail.nextDep = n, we.depsTail = n) : we.deps = we.depsTail = n, Ei(n);
    else if (n.version === -1 && (n.version = this.version, n.nextDep)) {
      const s = n.nextDep;
      s.prevDep = n.prevDep, n.prevDep && (n.prevDep.nextDep = s), n.prevDep = we.depsTail, n.nextDep = void 0, we.depsTail.nextDep = n, we.depsTail = n, we.deps === n && (we.deps = s);
    }
    return n;
  }
  trigger(t) {
    this.version++, xn++, this.notify(t);
  }
  notify(t) {
    el();
    try {
      for (let n = this.subs; n; n = n.prevSub)
        n.sub.notify() && n.sub.dep.notify();
    } finally {
      tl();
    }
  }
}
function Ei(e) {
  if (e.dep.sc++, e.sub.flags & 4) {
    const t = e.dep.computed;
    if (t && !e.dep.subs) {
      t.flags |= 20;
      for (let s = t.deps; s; s = s.nextDep)
        Ei(s);
    }
    const n = e.dep.subs;
    n !== e && (e.prevSub = n, n && (n.nextSub = e)), e.dep.subs = e;
  }
}
const Ds = /* @__PURE__ */ new WeakMap(), zt = /* @__PURE__ */ Symbol(
  ""
), Fs = /* @__PURE__ */ Symbol(
  ""
), tn = /* @__PURE__ */ Symbol(
  ""
);
function Re(e, t, n) {
  if (it && we) {
    let s = Ds.get(e);
    s || Ds.set(e, s = /* @__PURE__ */ new Map());
    let l = s.get(n);
    l || (s.set(n, l = new sl()), l.map = s, l.key = n), l.track();
  }
}
function $t(e, t, n, s, l, i) {
  const o = Ds.get(e);
  if (!o) {
    xn++;
    return;
  }
  const r = (a) => {
    a && a.trigger();
  };
  if (el(), t === "clear")
    o.forEach(r);
  else {
    const a = le(e), v = a && Zs(n);
    if (a && n === "length") {
      const p = Number(s);
      o.forEach((m, k) => {
        (k === "length" || k === tn || !yt(k) && k >= p) && r(m);
      });
    } else
      switch ((n !== void 0 || o.has(void 0)) && r(o.get(n)), v && r(o.get(tn)), t) {
        case "add":
          a ? v && r(o.get("length")) : (r(o.get(zt)), Pt(e) && r(o.get(Fs)));
          break;
        case "delete":
          a || (r(o.get(zt)), Pt(e) && r(o.get(Fs)));
          break;
        case "set":
          Pt(e) && r(o.get(zt));
          break;
      }
  }
  tl();
}
function Yt(e) {
  const t = /* @__PURE__ */ he(e);
  return t === e || (Re(t, "iterate", tn), /* @__PURE__ */ Xe(e)) ? t : /* @__PURE__ */ ot(e) ? /* @__PURE__ */ Tt(e) ? t.map((n) => Ot(Ze(n))) : t.map(Ot) : t.map(Ze);
}
function us(e) {
  return Re(e = /* @__PURE__ */ he(e), "iterate", tn), e;
}
const sr = (e) => Ot(Ze(e));
function St(e) {
  return /* @__PURE__ */ ot(e) ? /* @__PURE__ */ Tt(e) ? sr : Ot : Ze;
}
const lr = {
  __proto__: null,
  [Symbol.iterator]() {
    return ks(this, Symbol.iterator, St(this));
  },
  concat(...e) {
    return Yt(this).concat(
      ...e.map((t) => le(t) ? Yt(t) : t)
    );
  },
  entries() {
    const e = St(this);
    return ks(this, "entries", (t) => (t[1] = e(t[1]), t));
  },
  every(e, t) {
    return wt(this, "every", e, t, void 0, arguments);
  },
  filter(e, t) {
    return wt(
      this,
      "filter",
      e,
      t,
      (n) => n.map(St(this)),
      arguments
    );
  },
  find(e, t) {
    return wt(
      this,
      "find",
      e,
      t,
      // only the found item is wrapped, so read the flags only then
      (n) => St(this)(n),
      arguments
    );
  },
  findIndex(e, t) {
    return wt(this, "findIndex", e, t, void 0, arguments);
  },
  findLast(e, t) {
    return wt(
      this,
      "findLast",
      e,
      t,
      // only the found item is wrapped, so read the flags only then
      (n) => St(this)(n),
      arguments
    );
  },
  findLastIndex(e, t) {
    return wt(this, "findLastIndex", e, t, void 0, arguments);
  },
  // flat, flatMap could benefit from ARRAY_ITERATE but are not straight-forward to implement
  forEach(e, t) {
    return wt(this, "forEach", e, t, void 0, arguments);
  },
  includes(...e) {
    return ws(this, "includes", e);
  },
  indexOf(...e) {
    return ws(this, "indexOf", e);
  },
  join(e) {
    return Yt(this).join(e);
  },
  // keys() iterator only reads `length`, no optimization required
  lastIndexOf(...e) {
    return ws(this, "lastIndexOf", e);
  },
  map(e, t) {
    return wt(this, "map", e, t, void 0, arguments);
  },
  pop() {
    return rn(this, "pop");
  },
  push(...e) {
    return rn(this, "push", e);
  },
  reduce(e, ...t) {
    return wl(this, "reduce", e, t);
  },
  reduceRight(e, ...t) {
    return wl(this, "reduceRight", e, t);
  },
  shift() {
    return rn(this, "shift");
  },
  // slice could use ARRAY_ITERATE but also seems to beg for range tracking
  some(e, t) {
    return wt(this, "some", e, t, void 0, arguments);
  },
  splice(...e) {
    return rn(this, "splice", e);
  },
  toReversed() {
    return Yt(this).toReversed();
  },
  toSorted(e) {
    return Yt(this).toSorted(e);
  },
  toSpliced(...e) {
    return Yt(this).toSpliced(...e);
  },
  unshift(...e) {
    return rn(this, "unshift", e);
  },
  values() {
    return ks(this, "values", St(this));
  }
};
function ks(e, t, n) {
  const s = us(e), l = s[t], i = l.call(s);
  if (s !== e && !/* @__PURE__ */ Xe(e)) {
    if (i[Symbol.toStringTag] === "Array Iterator") {
      const o = Object.create(Object.getPrototypeOf(i));
      return o.next = () => kl(i.next(), n), l !== Ai[t] && Object.defineProperties(o, {
        return: {
          get() {
            const r = i.return;
            return typeof r == "function" ? r.bind(i) : r;
          }
        },
        throw: {
          get() {
            const r = i.throw;
            return typeof r == "function" ? r.bind(i) : r;
          }
        }
      }), o;
    }
    i._next = i.next, i.next = () => kl(i._next(), n);
  }
  return i;
}
function kl(e, t) {
  return e.done || (e.value = t(e.value)), e;
}
const Ai = Array.prototype;
function wt(e, t, n, s, l, i) {
  const o = us(e), r = o !== e && !/* @__PURE__ */ Xe(e), a = o[t];
  if (a !== Ai[t]) {
    const m = a.apply(e, i);
    return r ? Ze(m) : m;
  }
  let v = n;
  if (o !== e)
    if (r) {
      const m = St(e);
      v = function(k, O) {
        return n.call(this, m(k), O, e);
      };
    } else n.length > 2 && (v = function(m, k) {
      return n.call(this, m, k, e);
    });
  const p = a.call(o, v, s);
  return r && l ? l(p) : p;
}
function wl(e, t, n, s) {
  const l = us(e), i = l !== e && !/* @__PURE__ */ Xe(e);
  let o = n, r = !1;
  if (l !== e)
    if (i) {
      const v = St(e);
      r = s.length === 0, o = function(p, m, k) {
        return r && (r = !1, p = v(p)), n.call(this, p, v(m), k, e);
      };
    } else n.length > 3 && (o = function(v, p, m) {
      return n.call(this, v, p, m, e);
    });
  const a = l[t](o, ...s);
  return r ? St(e)(a) : a;
}
function ws(e, t, n) {
  const s = /* @__PURE__ */ he(e);
  Re(s, "iterate", tn);
  const l = s[t](...n);
  return (l === -1 || l === !1) && /* @__PURE__ */ ol(n[0]) ? (n[0] = /* @__PURE__ */ he(n[0]), s[t](...n)) : l;
}
function rn(e, t, n = []) {
  bt(), el();
  const s = (/* @__PURE__ */ he(e))[t].apply(e, n);
  return tl(), _t(), s;
}
const ir = /* @__PURE__ */ Ys("__proto__,__v_isRef,__isVue"), Li = /* @__PURE__ */ new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(yt)
);
function or(e) {
  yt(e) || (e = String(e));
  const t = /* @__PURE__ */ he(this);
  return Re(t, "has", e), t.hasOwnProperty(e);
}
class Pi {
  constructor(t = !1, n = !1) {
    this._isReadonly = t, this._isShallow = n;
  }
  get(t, n, s) {
    if (n === "__v_skip") return t.__v_skip;
    const l = this._isReadonly, i = this._isShallow;
    if (n === "__v_isReactive")
      return !l;
    if (n === "__v_isReadonly")
      return l;
    if (n === "__v_isShallow")
      return i;
    if (n === "__v_raw")
      return s === (l ? i ? mr : ji : i ? Ri : Ii).get(t) || // receiver is not the reactive proxy, but has the same prototype
      // this means the receiver is a user proxy of the reactive proxy
      Object.getPrototypeOf(t) === Object.getPrototypeOf(s) ? t : void 0;
    const o = le(t);
    if (!l) {
      let a;
      if (o && (a = lr[n]))
        return a;
      if (n === "hasOwnProperty")
        return or;
    }
    const r = Reflect.get(
      t,
      n,
      // if this is a proxy wrapping a ref, return methods using the raw ref
      // as receiver so that we don't have to call `toRaw` on the ref in all
      // its class methods
      /* @__PURE__ */ Oe(t) ? t : s
    );
    if ((yt(n) ? Li.has(n) : ir(n)) || (l || Re(t, "get", n), i))
      return r;
    if (/* @__PURE__ */ Oe(r)) {
      const a = o && Zs(n) ? r : r.value;
      return l && me(a) ? /* @__PURE__ */ Hs(a) : a;
    }
    return me(r) ? l ? /* @__PURE__ */ Hs(r) : /* @__PURE__ */ cs(r) : r;
  }
}
class Oi extends Pi {
  constructor(t = !1) {
    super(!1, t);
  }
  set(t, n, s, l) {
    let i = t[n];
    const o = le(t) && Zs(n);
    if (!this._isShallow) {
      const v = /* @__PURE__ */ ot(i);
      if (!/* @__PURE__ */ Xe(s) && !/* @__PURE__ */ ot(s) && (i = /* @__PURE__ */ he(i), s = /* @__PURE__ */ he(s)), !o && /* @__PURE__ */ Oe(i) && !/* @__PURE__ */ Oe(s))
        return v || (i.value = s), !0;
    }
    const r = o ? Number(n) < t.length : ve(t, n), a = Reflect.set(
      t,
      n,
      s,
      /* @__PURE__ */ Oe(t) ? t : l
    );
    return t === /* @__PURE__ */ he(l) && a && (r ? vt(s, i) && $t(t, "set", n, s) : $t(t, "add", n, s)), a;
  }
  deleteProperty(t, n) {
    const s = ve(t, n);
    t[n];
    const l = Reflect.deleteProperty(t, n);
    return l && s && $t(t, "delete", n, void 0), l;
  }
  has(t, n) {
    const s = Reflect.has(t, n);
    return (!yt(n) || !Li.has(n)) && Re(t, "has", n), s;
  }
  ownKeys(t) {
    return Re(
      t,
      "iterate",
      le(t) ? "length" : zt
    ), Reflect.ownKeys(t);
  }
}
class rr extends Pi {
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
const ar = /* @__PURE__ */ new Oi(), ur = /* @__PURE__ */ new rr(), cr = /* @__PURE__ */ new Oi(!0);
const Ns = (e) => e, In = (e) => Reflect.getPrototypeOf(e);
function fr(e, t, n) {
  return function(...s) {
    const l = this.__v_raw, i = /* @__PURE__ */ he(l), o = Pt(i), r = e === "entries" || e === Symbol.iterator && o, a = e === "keys" && o, v = l[e](...s), p = n ? Ns : t ? Ot : Ze;
    return !t && Re(
      i,
      "iterate",
      a ? Fs : zt
    ), Te(
      // inheriting all iterator properties
      Object.create(v),
      {
        // iterator protocol
        next() {
          const { value: m, done: k } = v.next();
          return k ? { value: m, done: k } : {
            value: r ? [p(m[0]), p(m[1])] : p(m),
            done: k
          };
        }
      }
    );
  };
}
function Rn(e) {
  return function(...t) {
    return e === "delete" ? !1 : e === "clear" ? void 0 : this;
  };
}
function dr(e, t) {
  const n = {
    get(l) {
      const i = this.__v_raw, o = /* @__PURE__ */ he(i), r = /* @__PURE__ */ he(l);
      e || (vt(l, r) && Re(o, "get", l), Re(o, "get", r));
      const { has: a } = In(o), v = t ? Ns : e ? Ot : Ze;
      if (a.call(o, l))
        return v(i.get(l));
      if (a.call(o, r))
        return v(i.get(r));
      i !== o && i.get(l);
    },
    get size() {
      const l = this.__v_raw;
      return !e && Re(/* @__PURE__ */ he(l), "iterate", zt), l.size;
    },
    has(l) {
      const i = this.__v_raw, o = /* @__PURE__ */ he(i), r = /* @__PURE__ */ he(l);
      return e || (vt(l, r) && Re(o, "has", l), Re(o, "has", r)), l === r ? i.has(l) : i.has(l) || i.has(r);
    },
    forEach(l, i) {
      const o = this, r = o.__v_raw, a = /* @__PURE__ */ he(r), v = t ? Ns : e ? Ot : Ze;
      return !e && Re(a, "iterate", zt), r.forEach((p, m) => l.call(i, v(p), v(m), o));
    }
  };
  return Te(
    n,
    e ? {
      add: Rn("add"),
      set: Rn("set"),
      delete: Rn("delete"),
      clear: Rn("clear")
    } : {
      add(l) {
        const i = /* @__PURE__ */ he(this), o = In(i), r = /* @__PURE__ */ he(l), a = !t && !/* @__PURE__ */ Xe(l) && !/* @__PURE__ */ ot(l) ? r : l;
        return o.has.call(i, a) || vt(l, a) && o.has.call(i, l) || vt(r, a) && o.has.call(i, r) || (i.add(a), $t(i, "add", a, a)), this;
      },
      set(l, i) {
        !t && !/* @__PURE__ */ Xe(i) && !/* @__PURE__ */ ot(i) && (i = /* @__PURE__ */ he(i));
        const o = /* @__PURE__ */ he(this), { has: r, get: a } = In(o);
        let v = r.call(o, l);
        v || (l = /* @__PURE__ */ he(l), v = r.call(o, l));
        const p = a.call(o, l);
        return o.set(l, i), v ? vt(i, p) && $t(o, "set", l, i) : $t(o, "add", l, i), this;
      },
      delete(l) {
        const i = /* @__PURE__ */ he(this), { has: o, get: r } = In(i);
        let a = o.call(i, l);
        a || (l = /* @__PURE__ */ he(l), a = o.call(i, l)), r && r.call(i, l);
        const v = i.delete(l);
        return a && $t(i, "delete", l, void 0), v;
      },
      clear() {
        const l = /* @__PURE__ */ he(this), i = l.size !== 0, o = l.clear();
        return i && $t(
          l,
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
  ].forEach((l) => {
    n[l] = fr(l, e, t);
  }), n;
}
function ll(e, t) {
  const n = dr(e, t);
  return (s, l, i) => l === "__v_isReactive" ? !e : l === "__v_isReadonly" ? e : l === "__v_isShallow" ? t : l === "__v_raw" ? s : Reflect.get(
    ve(n, l) && l in s ? n : s,
    l,
    i
  );
}
const pr = {
  get: /* @__PURE__ */ ll(!1, !1)
}, hr = {
  get: /* @__PURE__ */ ll(!1, !0)
}, vr = {
  get: /* @__PURE__ */ ll(!0, !1)
};
const Ii = /* @__PURE__ */ new WeakMap(), Ri = /* @__PURE__ */ new WeakMap(), ji = /* @__PURE__ */ new WeakMap(), mr = /* @__PURE__ */ new WeakMap();
function gr(e) {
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
function cs(e) {
  return /* @__PURE__ */ ot(e) ? e : il(
    e,
    !1,
    ar,
    pr,
    Ii
  );
}
// @__NO_SIDE_EFFECTS__
function yr(e) {
  return il(
    e,
    !1,
    cr,
    hr,
    Ri
  );
}
// @__NO_SIDE_EFFECTS__
function Hs(e) {
  return il(
    e,
    !0,
    ur,
    vr,
    ji
  );
}
function il(e, t, n, s, l) {
  if (!me(e) || e.__v_raw && !(t && e.__v_isReactive) || e.__v_skip || !Object.isExtensible(e))
    return e;
  const i = l.get(e);
  if (i)
    return i;
  const o = gr(Vo(e));
  if (o === 0)
    return e;
  const r = new Proxy(
    e,
    o === 2 ? s : n
  );
  return l.set(e, r), r;
}
// @__NO_SIDE_EFFECTS__
function Tt(e) {
  return /* @__PURE__ */ ot(e) ? /* @__PURE__ */ Tt(e.__v_raw) : !!(e && e.__v_isReactive);
}
// @__NO_SIDE_EFFECTS__
function ot(e) {
  return !!(e && e.__v_isReadonly);
}
// @__NO_SIDE_EFFECTS__
function Xe(e) {
  return !!(e && e.__v_isShallow);
}
// @__NO_SIDE_EFFECTS__
function ol(e) {
  return e ? !!e.__v_raw : !1;
}
// @__NO_SIDE_EFFECTS__
function he(e) {
  const t = e && e.__v_raw;
  return t ? /* @__PURE__ */ he(t) : e;
}
function br(e) {
  return !ve(e, "__v_skip") && Object.isExtensible(e) && vi(e, "__v_skip", !0), e;
}
const Ze = (e) => me(e) ? /* @__PURE__ */ cs(e) : e, Ot = (e) => me(e) ? /* @__PURE__ */ Hs(e) : e;
// @__NO_SIDE_EFFECTS__
function Oe(e) {
  return e ? e.__v_isRef === !0 : !1;
}
// @__NO_SIDE_EFFECTS__
function J(e) {
  return Di(e, !1);
}
// @__NO_SIDE_EFFECTS__
function Xt(e) {
  return Di(e, !0);
}
function Di(e, t) {
  return /* @__PURE__ */ Oe(e) ? e : new _r(e, t);
}
class _r {
  constructor(t, n) {
    this.dep = new sl(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = n ? t : /* @__PURE__ */ he(t), this._value = n ? t : Ze(t), this.__v_isShallow = n;
  }
  get value() {
    return this.dep.track(), this._value;
  }
  set value(t) {
    const n = this._rawValue, s = this.__v_isShallow || /* @__PURE__ */ Xe(t) || /* @__PURE__ */ ot(t);
    t = s ? t : /* @__PURE__ */ he(t), vt(t, n) && (this._rawValue = t, this._value = s ? t : Ze(t), this.dep.trigger());
  }
}
function ee(e) {
  return /* @__PURE__ */ Oe(e) ? e.value : e;
}
const kr = {
  get: (e, t, n) => t === "__v_raw" ? e : ee(Reflect.get(e, t, n)),
  set: (e, t, n, s) => {
    const l = e[t];
    return /* @__PURE__ */ Oe(l) && !/* @__PURE__ */ Oe(n) ? (l.value = n, !0) : Reflect.set(e, t, n, s);
  }
};
function Fi(e) {
  return /* @__PURE__ */ Tt(e) ? e : new Proxy(e, kr);
}
class wr {
  constructor(t, n, s) {
    this.fn = t, this.setter = n, this._value = void 0, this.dep = new sl(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = xn - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !n, this.isSSR = s;
  }
  /**
   * @internal
   */
  notify() {
    if (this.flags |= 16, !(this.flags & 8) && // avoid infinite self recursion
    we !== this)
      return Ci(this, !0), !0;
  }
  get value() {
    const t = this.dep.track();
    return Mi(this), t && (t.version = this.dep.version), this._value;
  }
  set value(t) {
    this.setter && this.setter(t);
  }
}
// @__NO_SIDE_EFFECTS__
function xr(e, t, n = !1) {
  let s, l;
  return re(e) ? s = e : (s = e.get, l = e.set), new wr(s, l, n);
}
const jn = {}, Wn = /* @__PURE__ */ new WeakMap();
let Bt;
function Cr(e, t = !1, n = Bt) {
  if (n) {
    let s = Wn.get(n);
    s || Wn.set(n, s = []), s.push(e);
  }
}
function Sr(e, t, n = _e) {
  const { immediate: s, deep: l, once: i, scheduler: o, augmentJob: r, call: a, onStop: v } = n, p = (j) => l ? j : /* @__PURE__ */ Xe(j) || l === !1 || l === 0 ? ct(j, 1) : ct(j);
  let m, k, O, S, L = !1, F = !1;
  if (/* @__PURE__ */ Oe(e) ? (k = () => e.value, L = /* @__PURE__ */ Xe(e)) : /* @__PURE__ */ Tt(e) ? (k = () => p(e), L = !0) : le(e) ? (F = !0, L = e.some((j) => /* @__PURE__ */ Tt(j) || /* @__PURE__ */ Xe(j)), k = () => e.map((j) => {
    if (/* @__PURE__ */ Oe(j))
      return j.value;
    if (/* @__PURE__ */ Tt(j))
      return p(j);
    if (re(j))
      return a ? a(j, 2) : j();
  })) : re(e) ? t ? k = a ? () => a(e, 2) : e : k = () => {
    if (O) {
      bt();
      try {
        O();
      } finally {
        _t();
      }
    }
    const j = Bt;
    Bt = m;
    try {
      return a ? a(e, 3, [S]) : e(S);
    } finally {
      Bt = j;
    }
  } : k = gt, t && l) {
    const j = k, U = l === !0 ? 1 / 0 : l;
    k = () => ct(j(), F ? U + 1 : U);
  }
  const X = ki(), D = () => {
    m.stop(), X && X.active && Xs(X.effects, m);
  };
  let K = !1;
  if (i && t) {
    const j = t;
    t = (...U) => {
      K = !0;
      try {
        return j(...U);
      } finally {
        D();
      }
    };
  }
  let E = F ? new Array(e.length).fill(jn) : jn;
  const z = (j) => {
    if (!(K || !(m.flags & 1) || !m.dirty && !j))
      if (t) {
        const U = m.run();
        if (j || l || L || (F ? U.some((H, I) => vt(H, E[I])) : vt(U, E))) {
          const H = Bt;
          bt();
          try {
            O && O(), Bt = m;
            const I = [
              U,
              // pass undefined as the old value when it's changed for the first time
              E === jn ? void 0 : F && E[0] === jn ? [] : E,
              S
            ];
            E = U, a ? a(t, 3, I) : (
              // @ts-expect-error
              t(...I)
            );
          } finally {
            Bt = H, _t();
          }
        }
      } else
        m.run();
  };
  return r && r(z), m = new wi(k), m.scheduler = o ? () => o(z, !1) : z, S = (j) => Cr(j, !1, m), O = m.onStop = () => {
    const j = Wn.get(m);
    if (j) {
      if (a)
        a(j, 4);
      else
        for (const U of j) U();
      Wn.delete(m);
    }
  }, v && (m.onStop = () => {
    O(), v();
  }), t ? s ? z(!0) : E = m.run() : o ? o(z.bind(null, !0), !0) : m.run(), D.pause = m.pause.bind(m), D.resume = m.resume.bind(m), D.stop = D, D;
}
function ct(e, t = 1 / 0, n) {
  if (t <= 0 || !me(e) || e.__v_skip || (n = n || /* @__PURE__ */ new Map(), (n.get(e) || 0) >= t))
    return e;
  if (n.set(e, t), t--, /* @__PURE__ */ Oe(e))
    ct(e.value, t, n);
  else if (le(e))
    if (/* @__PURE__ */ Tt(e) && !/* @__PURE__ */ ot(e) && !/* @__PURE__ */ Xe(e)) {
      const s = /* @__PURE__ */ he(e);
      Re(s, "iterate", tn);
      for (let l = 0; l < s.length; l++) {
        const i = s[l];
        ct(/* @__PURE__ */ Oe(i) ? i : Ze(i), t, n);
      }
    } else
      for (let s = 0; s < e.length; s++)
        ct(e[s], t, n);
  else if (en(e) || Pt(e))
    e.forEach((s) => {
      ct(s, t, n);
    });
  else if (hi(e)) {
    for (const l in e)
      ct(e[l], t, n);
    const s = /* @__PURE__ */ he(e);
    for (const l of Object.getOwnPropertySymbols(s))
      Object.prototype.propertyIsEnumerable.call(s, l) && ct(e[l], t, n);
  }
  return e;
}
function Pn(e, t, n, s) {
  try {
    return s ? e(...s) : e();
  } catch (l) {
    fs(l, t, n);
  }
}
function tt(e, t, n, s) {
  if (re(e)) {
    const l = Pn(e, t, n, s);
    return l && di(l) && l.catch((i) => {
      fs(i, t, n, void 0, !0);
    }), l;
  }
  if (le(e)) {
    const l = [];
    for (let i = 0; i < e.length; i++)
      l.push(tt(e[i], t, n, s));
    return l;
  }
}
function fs(e, t, n, s = !0, l = !1) {
  const i = t ? t.vnode : null, { errorHandler: o, throwUnhandledErrorInProduction: r } = t && t.appContext.config || _e;
  if (t) {
    let a = t.parent;
    const v = t.proxy, p = `https://vuejs.org/error-reference/#runtime-${n}`;
    for (; a; ) {
      const m = a.ec;
      if (m && !a.isUnmounted && // Async failures may outlive stopped scopes whose unmount effects
      // are deferred or discarded by Suspense.
      (!l || a.scope.active)) {
        for (let k = 0; k < m.length; k++)
          if (m[k](e, v, p) === !1)
            return;
      }
      a = a.parent;
    }
    if (o) {
      bt(), Pn(o, null, 10, [
        e,
        v,
        p
      ]), _t();
      return;
    }
  }
  $r(e, n, i, s, r);
}
function $r(e, t, n, s = !0, l = !1) {
  if (l)
    throw e;
  console.error(e);
}
const Ve = [];
let lt = -1;
const ft = [];
let Lt = null, Zt = 0;
const Ni = /* @__PURE__ */ Promise.resolve();
let qn = null;
function nn(e) {
  const t = qn || Ni;
  return e ? t.then(this ? e.bind(this) : e) : t;
}
function Mr(e) {
  let t = lt + 1, n = Ve.length;
  for (; t < n; ) {
    const s = t + n >>> 1, l = Ve[s], i = Cn(l);
    i < e || i === e && l.flags & 2 ? t = s + 1 : n = s;
  }
  return t;
}
function ds(e) {
  if (!(e.flags & 1)) {
    const t = Cn(e), n = Ve[Ve.length - 1];
    !n || // fast path when the job id is larger than the tail
    !(e.flags & 2) && t >= Cn(n) ? Ve.push(e) : Ve.splice(Mr(t), 0, e), e.flags |= 1, Hi();
  }
}
function Hi() {
  qn || (qn = Ni.then(Ui));
}
function Tr(e) {
  if (!le(e))
    Lt && e.id === -1 ? Lt.splice(Zt + 1, 0, e) : e.flags & 1 || (ft.push(e), e.flags |= 1);
  else
    for (let t = 0; t < e.length; t++)
      ft.push(e[t]);
  Hi();
}
function Vi(e, t, n, s = lt + 1) {
  for (; s < Ve.length; s++) {
    const l = Ve[s];
    if (l && l.flags & 2) {
      if (e && l.id !== e.uid || t !== void 0 && !(l.id >= t))
        continue;
      Ve.splice(s, 1), s = e ? s - 1 : lt, l.flags & 4 && (l.flags &= -2), l(), l.flags & 4 || (l.flags &= -2);
    }
  }
}
function Bi(e, t, n = 0) {
  if (ft.length) {
    let s = ft, l = 0;
    if (t) {
      s = [];
      for (let o = 0; o < ft.length; o++) {
        const r = ft[o];
        (r.i !== void 0 ? !r.i || r.i.uid < n : t.has(r)) ? ft[l++] = r : s.push(r);
      }
    }
    const i = [...new Set(s)].sort((o, r) => Cn(o) - Cn(r));
    if (ft.length = l, Lt) {
      for (let o = 0; o < i.length; o++)
        Lt.push(i[o]);
      return;
    }
    for (Lt = i, Zt = 0; Zt < Lt.length; Zt++) {
      const o = Lt[Zt];
      o.flags & 4 && (o.flags &= -2), o.flags & 8 || o(), o.flags &= -2;
    }
    Lt = null, Zt = 0;
  }
}
let xs = !1;
function Er(e, t) {
  if (xs) {
    e();
    return;
  }
  const n = t === void 0 ? void 0 : new Set(ft);
  e(), xs = !0;
  try {
    Vi(void 0, t), Bi(void 0, n, t);
  } finally {
    xs = !1;
  }
}
const Cn = (e) => e.id == null ? e.flags & 2 ? -1 : 1 / 0 : e.id;
function Ui(e) {
  try {
    for (lt = 0; lt < Ve.length; lt++) {
      const t = Ve[lt];
      t && !(t.flags & 8) && (t.flags & 4 && (t.flags &= -2), Pn(
        t,
        t.i,
        t.i ? 15 : 14
      ), t.flags & 4 || (t.flags &= -2));
    }
  } finally {
    for (; lt < Ve.length; lt++) {
      const t = Ve[lt];
      t && (t.flags &= -2);
    }
    lt = -1, Ve.length = 0, Bi(), qn = null, (Ve.length || ft.length) && Ui();
  }
}
let Je = null, Ki = null;
function zn(e) {
  const t = Je;
  return Je = e, Ki = e && e.type.__scopeId || null, t;
}
function Vs(e, t = Je, n) {
  if (!t || e._n)
    return e;
  const s = (...l) => {
    s._d && Xn(-1);
    const i = zn(t), o = Jt.length;
    let r;
    try {
      r = e(...l);
    } finally {
      for (let a = Jt.length; a > o; a--) yo();
      zn(i), s._d && Xn(1);
    }
    return r;
  };
  return s._n = !0, s._c = !0, s._d = !0, s;
}
function et(e, t) {
  if (Je === null)
    return e;
  const n = gs(Je), s = e.dirs || (e.dirs = []);
  for (let l = 0; l < t.length; l++) {
    const i = t[l];
    let o = i[0];
    const r = i[1], a = i[2], v = i[3] === void 0 ? _e : i[3];
    o && (re(o) && (o = {
      mounted: o,
      updated: o
    }), o.deep && ct(r), s.push({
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
function Dt(e, t, n, s) {
  let l = e;
  if (s === "beforeMount")
    e._mount = e;
  else if (s === "beforeUpdate") {
    const r = t && t._mount;
    r && (r._latest = e, e._mount = r);
  } else if (s === "mounted") {
    const r = e._latest;
    e._mount = e._latest = void 0, r && (l = r, r._mount = void 0);
  }
  const i = l.dirs, o = t && t.dirs;
  for (let r = 0; r < i.length; r++) {
    let a = i[r];
    o ? a.oldValue = o[r].value : s === "mounted" && a.oldValue !== void 0 && (a = Te({}, a, { oldValue: void 0 }));
    let v = a.dir[s];
    v && (bt(), tt(v, n, 8, [
      e.el,
      a,
      l,
      t
    ]), _t());
  }
}
function Ar(e, t) {
  if (je) {
    let n = je.provides;
    const s = je.parent && je.parent.provides;
    s === n && (n = je.provides = Object.create(s)), n[e] = t;
  }
}
function Un(e, t, n = !1) {
  const s = xo();
  if (s || Qt) {
    let l = Qt ? Qt._context.provides : s ? s.parent == null || s.ce ? s.vnode.appContext && s.vnode.appContext.provides : s.parent.provides : void 0;
    if (l && e in l)
      return l[e];
    if (arguments.length > 1)
      return n && re(t) ? t.call(s && s.proxy) : t;
  }
}
const Lr = /* @__PURE__ */ Symbol.for("v-scx"), Pr = () => Un(Lr);
function gn(e, t, n) {
  return Wi(e, t, n);
}
function Wi(e, t, n = _e) {
  const { immediate: s, deep: l, flush: i, once: o } = n, r = Te({}, n), a = t && s || !t && i !== "post";
  let v;
  if (An) {
    if (i === "sync") {
      const S = Pr();
      v = S.__watcherHandles || (S.__watcherHandles = []);
    } else if (!a) {
      const S = () => {
      };
      return S.stop = gt, S.resume = gt, S.pause = gt, S;
    }
  }
  let p = je, m;
  if (p && ki() !== p.scope)
    if (p.scope.active) {
      const S = p.scope.run(() => new _i());
      S.run(
        () => er(
          () => (
            // deferred: the watchers this unmount stops still report to the owner
            Promise.resolve().then(() => {
              p = null, m && (m.i = null);
            })
          )
        )
      ), r.onStop = () => S.stop();
    } else
      p = null;
  r.call = (S, L, F) => tt(S, p, L, F);
  let k = !1;
  i === "post" ? r.scheduler = (S) => {
    S.i = p, He(S, p && p.suspense);
  } : i !== "sync" && (k = !0, r.scheduler = (S, L) => {
    L ? S() : ds(S);
  }), r.augmentJob = (S) => {
    m = S, t && (S.flags |= 4), k && (S.flags |= 2, p && (S.id = p.uid, S.i = p));
  };
  const O = Sr(e, t, r);
  return An && (v ? v.push(O) : a && O()), O;
}
function Or(e, t, n) {
  const s = this.proxy, l = Ce(e) ? e.includes(".") ? qi(s, e) : () => s[e] : e.bind(s, s);
  let i;
  re(t) ? i = t : (i = t.handler, n = t);
  const o = On(this), r = Wi(l, i.bind(s), n);
  return o(), r;
}
function qi(e, t) {
  const n = t.split(".");
  return () => {
    let s = e;
    for (let l = 0; l < n.length && s; l++)
      s = s[n[l]];
    return s;
  };
}
const Ir = /* @__PURE__ */ Symbol("_vte"), ps = (e) => e.__isTeleport, qe = /* @__PURE__ */ Symbol("_leaveCb"), an = /* @__PURE__ */ Symbol("_enterCb");
function Rr() {
  const e = {
    isMounted: !1,
    isLeaving: !1,
    isUnmounting: !1,
    leavingVNodes: /* @__PURE__ */ new Map()
  };
  return rl(() => {
    e.isMounted = !0;
  }), al(() => {
    e.isUnmounting = !0;
  }), e;
}
const Qe = [Function, Array], zi = {
  mode: String,
  appear: Boolean,
  persisted: Boolean,
  // enter
  onBeforeEnter: Qe,
  onEnter: Qe,
  onAfterEnter: Qe,
  onEnterCancelled: Qe,
  // leave
  onBeforeLeave: Qe,
  onLeave: Qe,
  onAfterLeave: Qe,
  onLeaveCancelled: Qe,
  // appear
  onBeforeAppear: Qe,
  onAppear: Qe,
  onAfterAppear: Qe,
  onAppearCancelled: Qe
}, jr = {
  name: "BaseTransition",
  props: zi,
  setup(e, { slots: t }) {
    const n = xo(), s = Rr();
    return () => {
      const l = t.default && Yi(t.default(), !0), i = l && l.length ? Gi(l) : (
        // Keep explicit default-slot conditionals on the same transition path
        // as regular v-if branches, which render a comment placeholder.
        n.subTree ? se() : void 0
      );
      if (!i)
        return;
      const o = /* @__PURE__ */ he(e), { mode: r } = o;
      if (s.isLeaving)
        return Cs(i);
      const a = Gn(i);
      if (!a)
        return Cs(i);
      const v = Bs(
        a,
        o,
        s,
        n
      );
      a.type !== De && Gt(a, v);
      let p = n.subTree && Gn(n.subTree);
      if (p && p.type !== De && !Ut(p, a) && Sn(n.subTree)) {
        let m = Bs(
          p,
          o,
          s,
          n
        );
        if (Gt(p, m), r === "out-in" && a.type !== De)
          return s.isLeaving = !0, m.afterLeave = () => {
            if (s.isLeaving = !1, !(n.job.flags & 8))
              if (n.effect.flags & 2) {
                const k = () => {
                  n.job.flags & 8 || n.update();
                };
                k.i = n, ds(k);
              } else
                n.update();
            delete m.afterLeave, p = void 0;
          }, Cs(i);
        r === "in-out" && a.type !== De ? m.delayLeave = (k, O, S) => {
          const L = Ji(
            s,
            p
          );
          L[String(p.key)] = p, k[qe] = () => {
            O(), k[qe] = void 0, delete v.delayedLeave, delete m.delayLeave, p = void 0;
          }, v.delayedLeave = () => {
            S(), delete v.delayedLeave, delete m.delayLeave, p = void 0;
          };
        } : p = void 0;
      } else p && (p = void 0);
      return i;
    };
  }
};
function Gi(e) {
  let t = e[0];
  if (e.length > 1) {
    for (const n of e)
      if (n.type !== De) {
        t = n;
        break;
      }
  }
  return t;
}
const Dr = jr;
function Ji(e, t) {
  const { leavingVNodes: n } = e;
  let s = n.get(t.type);
  return s || (s = /* @__PURE__ */ Object.create(null), n.set(t.type, s)), s;
}
function Bs(e, t, n, s) {
  const {
    appear: l,
    mode: i,
    persisted: o = !1,
    onBeforeEnter: r,
    onEnter: a,
    onAfterEnter: v,
    onEnterCancelled: p,
    onBeforeLeave: m,
    onLeave: k,
    onAfterLeave: O,
    onLeaveCancelled: S,
    onBeforeAppear: L,
    onAppear: F,
    onAfterAppear: X,
    onAppearCancelled: D
  } = t, K = String(e.key), E = Ji(n, e), z = (H, I) => {
    H && tt(
      H,
      s,
      9,
      I
    );
  }, j = (H, I) => {
    const W = I[1];
    z(H, I), le(H) ? H.every((N) => N.length <= 1) && W() : H.length <= 1 && W();
  }, U = {
    mode: i,
    persisted: o,
    beforeEnter(H) {
      let I = r;
      if (!n.isMounted)
        if (l)
          I = L || r;
        else
          return;
      H[qe] && H[qe](
        !0
        /* cancelled */
      );
      const W = E[K];
      if (W && Ut(e, W)) {
        let N = W.el[qe];
        if (!N) {
          const P = Sn(W);
          N = P && P.el[qe];
        }
        N && N();
      }
      z(I, [H]);
    },
    enter(H) {
      if (H[qe]) {
        U.delayedLeave && U.delayedLeave();
        return;
      }
      let I = a, W = v, N = p;
      if (!n.isMounted)
        if (l)
          I = F || a, W = X || v, N = D || p;
        else
          return;
      let P = !1;
      H[an] = (ce) => {
        P || (P = !0, ce ? z(N, [H]) : z(W, [H]), U.delayedLeave && U.delayedLeave(), H[an] = void 0);
      };
      const Q = H[an].bind(null, !1);
      I ? j(I, [H, Q]) : Q();
    },
    leave(H, I) {
      const W = String(e.key);
      if (H[an] && H[an](
        !0
        /* cancelled */
      ), n.isUnmounting)
        return I();
      z(m, [H]);
      let N = !1;
      H[qe] = (Q) => {
        N || (N = !0, I(), Q ? z(S, [H]) : z(O, [H]), H[qe] = void 0, E[W] === e && delete E[W]);
      };
      const P = H[qe].bind(null, !1);
      E[W] = e, k ? j(k, [H, P]) : P();
    },
    clone(H) {
      const I = Bs(H, t, n, s);
      return I.afterLeave = () => {
        U.afterLeave && U.afterLeave();
      }, I.delayLeave = (W, N, P) => {
        U.delayLeave ? U.delayLeave(W, N, P) : P();
      }, I.delayedLeave = () => {
        U.delayedLeave && U.delayedLeave();
      }, I;
    }
  };
  return U;
}
function Cs(e) {
  if (hs(e))
    return e = It(e), e.children = null, e;
}
function Gn(e) {
  if (!hs(e))
    return ps(e.type) && e.children ? Gi(e.children) : e;
  if (e.component)
    return e.component.subTree;
  const { shapeFlag: t, children: n } = e;
  if (n) {
    if (t & 16)
      return n[0];
    if (t & 32 && re(n.default))
      return n.default();
  }
}
function Gt(e, t) {
  if (e.shapeFlag & 6 && e.component) {
    e.transition = t;
    const n = e.component.subTree;
    Gt(
      ps(n.type) && Gn(n) || n,
      t
    );
  } else if (e.shapeFlag & 128) {
    const n = e.suspense;
    if (n) {
      const s = n.isHydrating ? n.pendingBranch : n.activeBranch;
      s && Gt(s, t.clone(s));
    } else
      e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback);
  } else if (e.transition = t, e.type === fe && le(e.children)) {
    const n = lo(e.children, !1);
    n && Gt(n, t);
  }
}
function Yi(e, t = !1, n) {
  let s = [], l = 0;
  for (let i = 0; i < e.length; i++) {
    let o = e[i];
    const r = n == null ? o.key : String(n) + String(o.key != null ? o.key : i);
    o.type === fe ? (o.patchFlag & 128 && l++, s = s.concat(
      Yi(o.children, t, r)
    )) : (t || o.type !== De) && s.push(r != null ? It(o, { key: r }) : o);
  }
  if (l > 1)
    for (let i = 0; i < s.length; i++)
      s[i].patchFlag = -2;
  return s;
}
function Sn(e) {
  if (e.component)
    return Sn(e.component.subTree);
  if (e.type === fe) {
    const t = le(e.children) && lo(e.children, !1);
    return t ? Sn(t) : void 0;
  }
  if (e.type !== De)
    return e;
}
// @__NO_SIDE_EFFECTS__
function on(e, t) {
  return re(e) ? (
    // #8236: extend call and options.name access are considered side-effects
    // by Rollup, so we have to wrap it in a pure-annotated IIFE.
    Te({ name: e.name }, t, { setup: e })
  ) : e;
}
function Xi(e) {
  e.ids = [e.ids[0] + e.ids[2]++ + "-", 0, 0];
}
function xl(e, t) {
  let n;
  return !!((n = Object.getOwnPropertyDescriptor(e, t)) && !n.configurable);
}
const Jn = /* @__PURE__ */ new WeakMap();
function yn(e, t, n, s, l = !1) {
  if (le(e)) {
    e.forEach(
      (L, F) => yn(
        L,
        t && (le(t) ? t[F] : t),
        n,
        s,
        l
      )
    );
    return;
  }
  if (bn(s) && !l) {
    s.shapeFlag & 512 && s.type.__asyncResolved && s.component.subTree.component && yn(e, t, n, s.component.subTree);
    return;
  }
  const i = s.shapeFlag & 4 ? gs(s.component) : s.el, o = l ? null : i, { i: r, r: a } = e, v = t && t.r, p = r.refs === _e ? r.refs = {} : r.refs, m = r.setupState, k = /* @__PURE__ */ he(m), O = m === _e ? fi : (L) => xl(p, L) ? !1 : ve(k, L), S = (L, F) => !(F && xl(p, F));
  if (v != null && v !== a) {
    if (Cl(t), Ce(v))
      p[v] = null, O(v) && (m[v] = null);
    else if (/* @__PURE__ */ Oe(v)) {
      const L = t;
      S(v, L.k) && (v.value = null), L.k && (p[L.k] = null);
    }
  }
  if (re(a))
    Pn(a, r, 12, [o, p]);
  else {
    const L = Ce(a), F = /* @__PURE__ */ Oe(a);
    if (L || F) {
      const X = () => {
        if (e.f) {
          const D = L ? O(a) ? m[a] : p[a] : S() || !e.k ? a.value : p[e.k];
          if (l)
            le(D) && Xs(D, i);
          else if (le(D))
            D.includes(i) || D.push(i);
          else if (L)
            p[a] = [i], O(a) && (m[a] = p[a]);
          else {
            const K = [i];
            S(a, e.k) && (a.value = K), e.k && (p[e.k] = K);
          }
        } else L ? (p[a] = o, O(a) && (m[a] = o)) : F && (S(a, e.k) && (a.value = o), e.k && (p[e.k] = o));
      };
      if (o) {
        const D = () => {
          X(), Jn.delete(e);
        };
        D.id = -1, Jn.set(e, D), He(D, n);
      } else
        Cl(e), X();
    }
  }
}
function Cl(e) {
  const t = Jn.get(e);
  t && (t.flags |= 8, Jn.delete(e));
}
as().requestIdleCallback;
as().cancelIdleCallback;
const bn = (e) => !!e.type.__asyncLoader, hs = (e) => e.type.__isKeepAlive;
function Fr(e, t) {
  Zi(e, "a", t);
}
function Nr(e, t) {
  Zi(e, "da", t);
}
function Zi(e, t, n = je) {
  const s = e.__wdc || (e.__wdc = () => {
    let l = n;
    for (; l; ) {
      if (l.isDeactivated)
        return;
      l = l.parent;
    }
    return e();
  });
  if ($n(t, s, n), n) {
    let l = n.parent;
    for (; l && l.parent; )
      hs(l.parent.vnode) && Hr(s, t, n, l), l = l.parent;
  }
}
function Hr(e, t, n, s) {
  const l = $n(
    t,
    e,
    s,
    !0
    /* prepend */
  ), i = $n(
    "um",
    () => Xs(s[t], l),
    n
  );
  i.flags = 16;
}
function $n(e, t, n = je, s = !1) {
  if (n) {
    const l = n[e] || (n[e] = []), i = t.__weh || (t.__weh = (...o) => {
      bt();
      const r = On(n), a = tt(t, n, e, o);
      return r(), _t(), a;
    });
    return s ? l.unshift(i) : l.push(i), i;
  }
}
const Et = (e) => (t, n = je) => {
  (!An || e === "sp") && $n(e, (...s) => t(...s), n);
}, Vr = Et("bm"), rl = Et("m"), Br = Et(
  "bu"
), Ur = Et("u"), al = Et(
  "bum"
), Kr = Et("um"), Wr = Et(
  "sp"
), qr = Et("rtg"), zr = Et("rtc");
function Gr(e, t = je) {
  $n("ec", e, t);
}
const Jr = "components", Qi = /* @__PURE__ */ Symbol.for("v-ndc");
function Yr(e) {
  return Ce(e) ? Xr(Jr, e, !1) || e : e || Qi;
}
function Xr(e, t, n = !0, s = !1) {
  const l = Je || je;
  if (l) {
    const i = l.type;
    {
      const r = Ra(
        i,
        !1
      );
      if (r && (r === t || r === Ue(t) || r === rs(Ue(t))))
        return i;
    }
    const o = (
      // local registration
      // check instance[type] first which is resolved for options API
      Sl(l[e] || i[e], t) || // global registration
      Sl(l.appContext[e], t)
    );
    return !o && s ? i : o;
  }
}
function Sl(e, t) {
  return e && (e[t] || e[Ue(t)] || e[rs(Ue(t))]);
}
function Ge(e, t, n, s) {
  let l;
  const i = n, o = le(e);
  if (o || Ce(e)) {
    const r = o && /* @__PURE__ */ Tt(e);
    let a = !1, v = !1;
    r && (a = !/* @__PURE__ */ Xe(e), v = /* @__PURE__ */ ot(e), e = us(e)), l = new Array(e.length);
    for (let p = 0, m = e.length; p < m; p++)
      l[p] = t(
        a ? v ? Ot(Ze(e[p])) : Ze(e[p]) : e[p],
        p,
        void 0,
        i
      );
  } else if (typeof e == "number")
    if (!Number.isInteger(e) || e < 0)
      l = [];
    else {
      l = new Array(e);
      for (let r = 0; r < e; r++)
        l[r] = t(r + 1, r, void 0, i);
    }
  else if (me(e))
    if (e[Symbol.iterator])
      l = Array.from(
        e,
        (r, a) => t(r, a, void 0, i)
      );
    else {
      const r = Object.keys(e);
      l = new Array(r.length);
      for (let a = 0, v = r.length; a < v; a++) {
        const p = r[a];
        l[a] = t(e[p], p, a, i);
      }
    }
  else
    l = [];
  return l;
}
const Us = (e) => e ? Co(e) ? gs(e) : Us(e.parent) : null, _n = (
  // Move PURE marker to new line to workaround compiler discarding it
  // due to type annotation
  /* @__PURE__ */ Te(/* @__PURE__ */ Object.create(null), {
    $: (e) => e,
    $el: (e) => e.vnode.el,
    $data: (e) => e.data,
    $props: (e) => e.props,
    $attrs: (e) => e.attrs,
    $slots: (e) => e.slots,
    $refs: (e) => e.refs,
    $parent: (e) => Us(e.parent),
    $root: (e) => Us(e.root),
    $host: (e) => e.ce,
    $emit: (e) => e.emit,
    $options: (e) => to(e),
    $forceUpdate: (e) => e.f || (e.f = () => {
      ds(e.update);
    }),
    $nextTick: (e) => e.n || (e.n = nn.bind(e.proxy)),
    $watch: (e) => Or.bind(e)
  })
), Ss = (e, t) => e !== _e && !e.__isScriptSetup && ve(e, t), Zr = {
  get({ _: e }, t) {
    if (t === "__v_skip")
      return !0;
    const { ctx: n, setupState: s, data: l, props: i, accessCache: o, type: r, appContext: a } = e;
    if (t[0] !== "$") {
      const k = o[t];
      if (k !== void 0)
        switch (k) {
          case 1:
            return s[t];
          case 2:
            return l[t];
          case 4:
            return n[t];
          case 3:
            return i[t];
        }
      else {
        if (Ss(s, t))
          return o[t] = 1, s[t];
        if (l !== _e && ve(l, t))
          return o[t] = 2, l[t];
        if (ve(i, t))
          return o[t] = 3, i[t];
        if (n !== _e && ve(n, t))
          return o[t] = 4, n[t];
        Ks && (o[t] = 0);
      }
    }
    const v = _n[t];
    let p, m;
    if (v)
      return t === "$attrs" && Re(e.attrs, "get", ""), v(e);
    if (
      // css module (injected by vue-loader)
      (p = r.__cssModules) && (p = p[t])
    )
      return p;
    if (n !== _e && ve(n, t))
      return o[t] = 4, n[t];
    if (
      // global properties
      m = a.config.globalProperties, ve(m, t)
    )
      return m[t];
  },
  set({ _: e }, t, n) {
    const { data: s, setupState: l, ctx: i } = e;
    return Ss(l, t) ? (l[t] = n, !0) : s !== _e && ve(s, t) ? (s[t] = n, !0) : ve(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (i[t] = n, !0);
  },
  has({
    _: { data: e, setupState: t, accessCache: n, ctx: s, appContext: l, props: i, type: o }
  }, r) {
    let a;
    return !!(n[r] || e !== _e && r[0] !== "$" && ve(e, r) || Ss(t, r) || ve(i, r) || ve(s, r) || ve(_n, r) || ve(l.config.globalProperties, r) || (a = o.__cssModules) && a[r]);
  },
  defineProperty(e, t, n) {
    return n.get != null ? e._.accessCache[t] = 0 : ve(n, "value") && this.set(e, t, n.value, null), Reflect.defineProperty(e, t, n);
  }
};
function $l(e) {
  return le(e) ? e.reduce(
    (t, n) => (t[n] = null, t),
    {}
  ) : e;
}
let Ks = !0;
function Qr(e) {
  const t = to(e), n = e.proxy, s = e.ctx;
  Ks = !1, t.beforeCreate && Ml(t.beforeCreate, e, "bc");
  const {
    // state
    data: l,
    computed: i,
    methods: o,
    watch: r,
    provide: a,
    inject: v,
    // lifecycle
    created: p,
    beforeMount: m,
    mounted: k,
    beforeUpdate: O,
    updated: S,
    activated: L,
    deactivated: F,
    beforeDestroy: X,
    beforeUnmount: D,
    destroyed: K,
    unmounted: E,
    render: z,
    renderTracked: j,
    renderTriggered: U,
    errorCaptured: H,
    serverPrefetch: I,
    // public API
    expose: W,
    inheritAttrs: N,
    // assets
    components: P,
    directives: Q,
    filters: ce
  } = t;
  if (v && ea(v, s, null), o)
    for (const ue in o) {
      const ne = o[ue];
      re(ne) && (s[ue] = ne.bind(n));
    }
  if (l) {
    const ue = l.call(n, n);
    me(ue) && (e.data = /* @__PURE__ */ cs(ue));
  }
  if (Ks = !0, i)
    for (const ue in i) {
      const ne = i[ue], xe = re(ne) ? ne.bind(n, n) : re(ne.get) ? ne.get.bind(n, n) : gt, Ee = !re(ne) && re(ne.set) ? ne.set.bind(n) : gt, Pe = Se({
        get: xe,
        set: Ee
      });
      Object.defineProperty(s, ue, {
        enumerable: !0,
        configurable: !0,
        get: () => Pe.value,
        set: ($e) => Pe.value = $e
      });
    }
  if (r)
    for (const ue in r)
      eo(r[ue], s, n, ue);
  if (a) {
    const ue = re(a) ? a.call(n) : a;
    Reflect.ownKeys(ue).forEach((ne) => {
      Ar(ne, ue[ne]);
    });
  }
  p && Ml(p, e, "c");
  function ie(ue, ne) {
    le(ne) ? ne.forEach((xe) => ue(xe.bind(n))) : ne && ue(ne.bind(n));
  }
  if (ie(Vr, m), ie(rl, k), ie(Br, O), ie(Ur, S), ie(Fr, L), ie(Nr, F), ie(Gr, H), ie(zr, j), ie(qr, U), ie(al, D), ie(Kr, E), ie(Wr, I), le(W))
    if (W.length) {
      const ue = e.exposed || (e.exposed = {});
      W.forEach((ne) => {
        Object.defineProperty(ue, ne, {
          get: () => n[ne],
          set: (xe) => n[ne] = xe,
          enumerable: !0
        });
      });
    } else e.exposed || (e.exposed = {});
  z && e.render === gt && (e.render = z), N != null && (e.inheritAttrs = N), P && (e.components = P), Q && (e.directives = Q), I && Xi(e);
}
function ea(e, t, n = gt) {
  le(e) && (e = Ws(e));
  for (const s in e) {
    const l = e[s];
    let i;
    me(l) ? "default" in l ? i = Un(
      l.from || s,
      l.default,
      !0
    ) : i = Un(l.from || s) : i = Un(l), /* @__PURE__ */ Oe(i) ? Object.defineProperty(t, s, {
      enumerable: !0,
      configurable: !0,
      get: () => i.value,
      set: (o) => i.value = o
    }) : t[s] = i;
  }
}
function Ml(e, t, n) {
  tt(
    le(e) ? e.map((s) => s.bind(t.proxy)) : e.bind(t.proxy),
    t,
    n
  );
}
function eo(e, t, n, s) {
  let l = s.includes(".") ? qi(n, s) : () => n[s];
  if (Ce(e)) {
    const i = t[e];
    re(i) && gn(l, i);
  } else if (re(e))
    gn(l, e.bind(n));
  else if (me(e))
    if (le(e))
      e.forEach((i) => eo(i, t, n, s));
    else {
      const i = re(e.handler) ? e.handler.bind(n) : t[e.handler];
      re(i) && gn(l, i, e);
    }
}
function to(e) {
  const t = e.type, { mixins: n, extends: s } = t, {
    mixins: l,
    optionsCache: i,
    config: { optionMergeStrategies: o }
  } = e.appContext, r = i.get(t);
  let a;
  return r ? a = r : !l.length && !n && !s ? a = t : (a = {}, l.length && l.forEach(
    (v) => Yn(a, v, o, !0)
  ), Yn(a, t, o)), me(t) && i.set(t, a), a;
}
function Yn(e, t, n, s = !1) {
  const { mixins: l, extends: i } = t;
  i && Yn(e, i, n, !0), l && l.forEach(
    (o) => Yn(e, o, n, !0)
  );
  for (const o in t)
    if (!(s && o === "expose")) {
      const r = ta[o] || n && n[o];
      e[o] = r ? r(e[o], t[o]) : t[o];
    }
  return e;
}
const ta = {
  data: Tl,
  props: El,
  emits: El,
  // objects
  methods: dn,
  computed: dn,
  // lifecycle
  beforeCreate: Ne,
  created: Ne,
  beforeMount: Ne,
  mounted: Ne,
  beforeUpdate: Ne,
  updated: Ne,
  beforeDestroy: Ne,
  beforeUnmount: Ne,
  destroyed: Ne,
  unmounted: Ne,
  activated: Ne,
  deactivated: Ne,
  errorCaptured: Ne,
  serverPrefetch: Ne,
  // assets
  components: dn,
  directives: dn,
  // watch
  watch: sa,
  // provide / inject
  provide: Tl,
  inject: na
};
function Tl(e, t) {
  return t ? e ? function() {
    return Te(
      re(e) ? e.call(this, this) : e,
      re(t) ? t.call(this, this) : t
    );
  } : t : e;
}
function na(e, t) {
  return dn(Ws(e), Ws(t));
}
function Ws(e) {
  if (le(e)) {
    const t = {};
    for (let n = 0; n < e.length; n++)
      t[e[n]] = e[n];
    return t;
  }
  return e;
}
function Ne(e, t) {
  return e ? [...new Set([].concat(e, t))] : t;
}
function dn(e, t) {
  return e ? Te(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function El(e, t) {
  return e ? le(e) && le(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : Te(
    /* @__PURE__ */ Object.create(null),
    $l(e),
    $l(t ?? {})
  ) : t;
}
function sa(e, t) {
  if (!e) return t;
  if (!t) return e;
  const n = Te(/* @__PURE__ */ Object.create(null), e);
  for (const s in t)
    n[s] = Ne(e[s], t[s]);
  return n;
}
function no() {
  return {
    app: null,
    config: {
      isNativeTag: fi,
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
let la = 0;
function ia(e, t) {
  return function(s, l = null) {
    re(s) || (s = Te({}, s)), l != null && !me(l) && (l = null);
    const i = no(), o = /* @__PURE__ */ new WeakSet(), r = [];
    let a = !1;
    const v = i.app = {
      _uid: la++,
      _component: s,
      _props: l,
      _container: null,
      _context: i,
      _instance: null,
      version: Da,
      get config() {
        return i.config;
      },
      set config(p) {
      },
      use(p, ...m) {
        return o.has(p) || (p && re(p.install) ? (o.add(p), p.install(v, ...m)) : re(p) && (o.add(p), p(v, ...m))), v;
      },
      mixin(p) {
        return i.mixins.includes(p) || i.mixins.push(p), v;
      },
      component(p, m) {
        return m ? (i.components[p] = m, v) : i.components[p];
      },
      directive(p, m) {
        return m ? (i.directives[p] = m, v) : i.directives[p];
      },
      mount(p, m, k) {
        if (!a) {
          const O = v._ceVNode || Z(s, l);
          return O.appContext = i, k === !0 ? k = "svg" : k === !1 && (k = void 0), e(O, p, k), a = !0, v._container = p, p.__vue_app__ = v, gs(O.component);
        }
      },
      onUnmount(p) {
        r.push(p);
      },
      unmount() {
        a && (tt(
          r,
          v._instance,
          16
        ), e(null, v._container), delete v._container.__vue_app__);
      },
      provide(p, m) {
        return i.provides[p] = m, v;
      },
      runWithContext(p) {
        const m = Qt;
        Qt = v;
        try {
          return p();
        } finally {
          Qt = m;
        }
      }
    };
    return v;
  };
}
let Qt = null;
const oa = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${Ue(t)}Modifiers`] || e[`${jt(t)}Modifiers`];
function ra(e, t, ...n) {
  if (e.isUnmounted) return;
  const s = e.vnode.props || _e;
  let l = n;
  const i = t.startsWith("update:"), o = i && oa(s, t.slice(7));
  o && (o.trim && (l = n.map((p) => Ce(p) ? p.trim() : p)), o.number && (l = l.map(Qs)));
  let r, a = s[r = ys(t)] || // also try camelCase event handler (#2249)
  s[r = ys(Ue(t))];
  !a && i && (a = s[r = ys(jt(t))]), a && tt(
    a,
    e,
    6,
    l
  );
  const v = s[r + "Once"];
  if (v) {
    if (!e.emitted)
      e.emitted = {};
    else if (e.emitted[r])
      return;
    e.emitted[r] = !0, tt(
      v,
      e,
      6,
      l
    );
  }
}
const aa = /* @__PURE__ */ new WeakMap();
function so(e, t, n = !1) {
  const s = n ? aa : t.emitsCache, l = s.get(e);
  if (l !== void 0)
    return l;
  const i = e.emits;
  let o = {}, r = !1;
  if (!re(e)) {
    const a = (v) => {
      const p = so(v, t, !0);
      p && (r = !0, Te(o, p));
    };
    !n && t.mixins.length && t.mixins.forEach(a), e.extends && a(e.extends), e.mixins && e.mixins.forEach(a);
  }
  return !i && !r ? (me(e) && s.set(e, null), null) : (le(i) ? i.forEach((a) => o[a] = null) : Te(o, i), me(e) && s.set(e, o), o);
}
function vs(e, t) {
  return !e || !ls(t) ? !1 : (t = t.slice(2), t = t === "Once" ? t : t.replace(/Once$/, ""), ve(e, t[0].toLowerCase() + t.slice(1)) || ve(e, jt(t)) || ve(e, t));
}
function Al(e) {
  const {
    type: t,
    vnode: n,
    proxy: s,
    withProxy: l,
    propsOptions: [i],
    slots: o,
    attrs: r,
    emit: a,
    render: v,
    renderCache: p,
    props: m,
    data: k,
    setupState: O,
    ctx: S,
    inheritAttrs: L
  } = e, F = zn(e);
  let X, D;
  try {
    if (n.shapeFlag & 4) {
      const E = l || s, z = E;
      X = dt(
        v.call(
          z,
          E,
          p,
          m,
          O,
          k,
          S
        )
      ), D = r;
    } else {
      const E = t;
      X = dt(
        E.length > 1 ? E(
          m,
          { attrs: r, slots: o, emit: a }
        ) : E(
          m,
          null
        )
      ), D = t.props ? r : ua(r);
    }
  } catch (E) {
    Jt.length = 0, fs(E, e, 1), X = Z(De);
  }
  let K = X;
  if (D && L !== !1) {
    const E = Object.keys(D), { shapeFlag: z } = K;
    E.length && z & 7 && (i && E.some(is) && (D = ca(
      D,
      i
    )), K = It(K, D, !1, !0));
  }
  if (n.dirs && (K = It(K, null, !1, !0), K.dirs = K.dirs ? K.dirs.concat(n.dirs) : n.dirs), n.transition) {
    const E = ps(K.type) && Gn(K) || K;
    Gt(E, n.transition);
  }
  return X = K, zn(F), X;
}
function lo(e, t = !0) {
  let n;
  for (let s = 0; s < e.length; s++) {
    const l = e[s];
    if (Tn(l)) {
      if (l.type !== De || l.children === "v-if") {
        if (n)
          return;
        n = l;
      }
    } else
      return;
  }
  return n;
}
const ua = (e) => {
  let t;
  for (const n in e)
    (n === "class" || n === "style" || ls(n)) && ((t || (t = {}))[n] = e[n]);
  return t;
}, ca = (e, t) => {
  const n = {};
  for (const s in e)
    (!is(s) || !(s.slice(9) in t)) && (n[s] = e[s]);
  return n;
};
function fa(e, t, n) {
  const { props: s, children: l, component: i } = e, { props: o, children: r, patchFlag: a } = t, v = i.emitsOptions;
  if (t.dirs || t.transition)
    return !0;
  if (n && a >= 0) {
    if (a & 1024)
      return !0;
    if (a & 16)
      return s ? Ll(s, o, v) : !!o;
    if (a & 8) {
      const p = t.dynamicProps;
      for (let m = 0; m < p.length; m++) {
        const k = p[m];
        if (io(o, s, k) && !vs(v, k))
          return !0;
      }
    }
  } else
    return (l || r) && (!r || !r.$stable) ? !0 : s === o ? !1 : s ? o ? Ll(s, o, v) : !0 : !!o;
  return !1;
}
function Ll(e, t, n) {
  const s = Object.keys(t);
  if (s.length !== Object.keys(e).length)
    return !0;
  for (let l = 0; l < s.length; l++) {
    const i = s[l];
    if (!ve(e, i) || io(t, e, i) && !vs(n, i))
      return !0;
  }
  return !1;
}
function io(e, t, n) {
  const s = e[n], l = t[n];
  return n === "style" && me(s) && me(l) ? !ln(s, l) : s !== l;
}
function da({ vnode: e, parent: t, suspense: n }, s) {
  for (; t; ) {
    const l = t.subTree;
    if (l.suspense && l.suspense.activeBranch === e && (l.suspense.vnode.el = l.el = s, e = l), l === e)
      (e = t.vnode).el = s, t = t.parent;
    else
      break;
  }
  n && n.activeBranch === e && (n.vnode.el = s);
}
const oo = {}, ro = () => Object.create(oo), ao = (e) => Object.getPrototypeOf(e) === oo;
function pa(e, t, n, s = !1) {
  const l = {}, i = ro();
  e.propsDefaults = /* @__PURE__ */ Object.create(null), uo(e, t, l, i);
  for (const o in e.propsOptions[0])
    o in l || (l[o] = void 0);
  n ? e.props = s ? l : /* @__PURE__ */ yr(l) : e.type.props ? e.props = l : e.props = i, e.attrs = i;
}
function ha(e, t, n, s) {
  const {
    props: l,
    attrs: i,
    vnode: { patchFlag: o }
  } = e, r = /* @__PURE__ */ he(l), [a] = e.propsOptions;
  let v = !1;
  if (
    // always force full diff in dev
    // - #1942 if hmr is enabled with sfc component
    // - vite#872 non-sfc component used by sfc component
    (s || o > 0) && !(o & 16)
  ) {
    if (o & 8) {
      const p = e.vnode.dynamicProps;
      for (let m = 0; m < p.length; m++) {
        let k = p[m];
        if (vs(e.emitsOptions, k))
          continue;
        const O = t[k];
        if (a)
          if (ve(i, k))
            O !== i[k] && (i[k] = O, v = !0);
          else {
            const S = Ue(k);
            l[S] = qs(
              a,
              r,
              S,
              O,
              e,
              !1
            );
          }
        else
          O !== i[k] && (i[k] = O, v = !0);
      }
    }
  } else {
    uo(e, t, l, i) && (v = !0);
    let p;
    for (const m in r)
      (!t || // for camelCase
      !ve(t, m) && // it's possible the original props was passed in as kebab-case
      // and converted to camelCase (#955)
      ((p = jt(m)) === m || !ve(t, p))) && (a ? n && // for camelCase
      (n[m] !== void 0 || // for kebab-case
      n[p] !== void 0) && (l[m] = qs(
        a,
        r,
        m,
        void 0,
        e,
        !0
      )) : delete l[m]);
    if (i !== r)
      for (const m in i)
        (!t || !ve(t, m)) && (delete i[m], v = !0);
  }
  v && $t(e.attrs, "set", "");
}
function uo(e, t, n, s) {
  const [l, i] = e.propsOptions;
  let o = !1, r;
  if (t)
    for (let a in t) {
      if (hn(a))
        continue;
      const v = t[a];
      let p;
      l && ve(l, p = Ue(a)) ? !i || !i.includes(p) ? n[p] = v : (r || (r = {}))[p] = v : vs(e.emitsOptions, a) || (!(a in s) || v !== s[a]) && (s[a] = v, o = !0);
    }
  if (i) {
    const a = /* @__PURE__ */ he(n), v = r || _e;
    for (let p = 0; p < i.length; p++) {
      const m = i[p];
      n[m] = qs(
        l,
        a,
        m,
        v[m],
        e,
        !ve(v, m)
      );
    }
  }
  return o;
}
function qs(e, t, n, s, l, i) {
  const o = e[n];
  if (o != null) {
    const r = ve(o, "default");
    if (r && s === void 0) {
      const a = o.default;
      if (o.type !== Function && !o.skipFactory && re(a)) {
        const { propsDefaults: v } = l;
        if (n in v)
          s = v[n];
        else {
          const p = On(l);
          s = v[n] = a.call(
            null,
            t
          ), p();
        }
      } else
        s = a;
      l.ce && l.ce._setProp(n, s);
    }
    o[
      0
      /* shouldCast */
    ] && (i && !r ? s = !1 : o[
      1
      /* shouldCastTrue */
    ] && (s === "" || s === jt(n)) && (s = !0));
  }
  return s;
}
const va = /* @__PURE__ */ new WeakMap();
function co(e, t, n = !1) {
  const s = n ? va : t.propsCache, l = s.get(e);
  if (l)
    return l;
  const i = e.props, o = {}, r = [];
  let a = !1;
  if (!re(e)) {
    const p = (m) => {
      a = !0;
      const [k, O] = co(m, t, !0);
      Te(o, k), O && r.push(...O);
    };
    !n && t.mixins.length && t.mixins.forEach(p), e.extends && p(e.extends), e.mixins && e.mixins.forEach(p);
  }
  if (!i && !a)
    return me(e) && s.set(e, Wt), Wt;
  if (le(i))
    for (let p = 0; p < i.length; p++) {
      const m = Ue(i[p]);
      Pl(m) && (o[m] = _e);
    }
  else if (i)
    for (const p in i) {
      const m = Ue(p);
      if (Pl(m)) {
        const k = i[p], O = o[m] = le(k) || re(k) ? { type: k } : Te({}, k), S = O.type;
        let L = !1, F = !0;
        if (le(S))
          for (let X = 0; X < S.length; ++X) {
            const D = S[X], K = re(D) && D.name;
            if (K === "Boolean") {
              L = !0;
              break;
            } else K === "String" && (F = !1);
          }
        else
          L = re(S) && S.name === "Boolean";
        O[
          0
          /* shouldCast */
        ] = L, O[
          1
          /* shouldCastTrue */
        ] = F, (L || ve(O, "default")) && r.push(m);
      }
    }
  const v = [o, r];
  return me(e) && s.set(e, v), v;
}
function Pl(e) {
  return e[0] !== "$" && !hn(e);
}
const ul = (e) => e === "_" || e === "_ctx" || e === "$stable", cl = (e) => le(e) ? e.map(dt) : [dt(e)], ma = (e, t, n) => {
  if (t._n)
    return t;
  const s = Vs((...l) => cl(t(...l)), n);
  return s._c = !1, s;
}, fo = (e, t, n) => {
  const s = e._ctx;
  for (const l in e) {
    if (ul(l)) continue;
    const i = e[l];
    if (re(i))
      t[l] = ma(l, i, s);
    else if (i != null) {
      const o = cl(i);
      t[l] = () => o;
    }
  }
}, po = (e, t) => {
  const n = cl(t);
  e.slots.default = () => n;
}, ho = (e, t, n) => {
  for (const s in t)
    (n || !ul(s)) && (e[s] = t[s]);
}, ga = (e, t, n) => {
  const s = e.slots = ro();
  if (e.vnode.shapeFlag & 32) {
    const l = t._;
    l ? (ho(s, t, n), n && vi(s, "_", l, !0)) : fo(t, s);
  } else t && po(e, t);
}, ya = (e, t, n) => {
  const { vnode: s, slots: l } = e;
  let i = !0, o = _e;
  if (s.shapeFlag & 32) {
    const r = t._;
    r ? n && r === 1 ? i = !1 : ho(l, t, n) : (i = !t.$stable, fo(t, l)), o = t;
  } else t && (po(e, t), o = { default: 1 });
  if (i)
    for (const r in l)
      !ul(r) && o[r] == null && delete l[r];
}, He = Ca;
function ba(e) {
  return _a(e);
}
function _a(e, t) {
  const n = as();
  n.__VUE__ = !0;
  const {
    insert: s,
    remove: l,
    patchProp: i,
    createElement: o,
    createText: r,
    createComment: a,
    setText: v,
    setElementText: p,
    parentNode: m,
    nextSibling: k,
    setScopeId: O = gt,
    insertStaticContent: S
  } = e, L = (u, d, b, T = null, $ = null, g = null, f = void 0, w = null, y = !!d.dynamicChildren) => {
    if (u === d)
      return;
    u && !Ut(u, d) && (T = Y(u), $e(u, $, g, !0), u = null), d.patchFlag === -2 && (y = !1, d.dynamicChildren = null), d.dynamicChildren && u && u.dynamicChildren && u.dynamicChildren.hasOnce && (d.dynamicChildren === Wt && (d.dynamicChildren = []), d.dynamicChildren.hasOnce = !0);
    const { type: h, ref: C, shapeFlag: R } = d;
    switch (h) {
      case ms:
        F(u, d, b, T);
        break;
      case De:
        X(u, d, b, T);
        break;
      case wn:
        u == null && D(d, b, T, f);
        break;
      case fe:
        P(
          u,
          d,
          b,
          T,
          $,
          g,
          f,
          w,
          y
        );
        break;
      default:
        R & 1 ? z(
          u,
          d,
          b,
          T,
          $,
          g,
          f,
          w,
          y
        ) : R & 6 ? Q(
          u,
          d,
          b,
          T,
          $,
          g,
          f,
          w,
          y
        ) : (R & 64 || R & 128) && h.process(
          u,
          d,
          b,
          T,
          $,
          g,
          f,
          w,
          y,
          G
        );
    }
    C != null && $ ? yn(C, u && u.ref, g, d || u, !d) : C == null && u && u.ref != null && yn(u.ref, null, g, u, !0);
  }, F = (u, d, b, T) => {
    if (u == null)
      s(
        d.el = r(d.children),
        b,
        T
      );
    else {
      const $ = d.el = u.el;
      d.children !== u.children && v($, d.children);
    }
  }, X = (u, d, b, T) => {
    u == null ? s(
      d.el = a(d.children || ""),
      b,
      T
    ) : d.el = u.el;
  }, D = (u, d, b, T) => {
    [u.el, u.anchor] = S(
      u.children,
      d,
      b,
      T,
      u.el,
      u.anchor
    );
  }, K = ({ el: u, anchor: d }, b, T) => {
    let $;
    for (; u && u !== d; )
      $ = k(u), s(u, b, T), u = $;
    s(d, b, T);
  }, E = ({ el: u, anchor: d }) => {
    let b;
    for (; u && u !== d; )
      b = k(u), l(u), u = b;
    l(d);
  }, z = (u, d, b, T, $, g, f, w, y) => {
    if (d.type === "svg" ? f = "svg" : d.type === "math" && (f = "mathml"), u == null)
      j(
        d,
        b,
        T,
        $,
        g,
        f,
        w,
        y
      );
    else {
      const h = u.el && u.el._isVueCE ? u.el : null;
      try {
        h && h._beginPatch(), I(
          u,
          d,
          $,
          g,
          f,
          w,
          y
        );
      } finally {
        h && h._endPatch();
      }
    }
  }, j = (u, d, b, T, $, g, f, w) => {
    let y, h;
    const { props: C, shapeFlag: R, transition: te, dirs: oe } = u;
    if (y = u.el = o(
      u.type,
      g,
      C && C.is,
      C
    ), R & 8 ? p(y, u.children) : R & 16 && H(
      u.children,
      y,
      null,
      T,
      $,
      $s(u, g),
      f,
      w
    ), oe && Dt(u, null, T, "created"), U(y, u, u.scopeId, f, T), C) {
      for (const be in C)
        be !== "value" && !hn(be) && i(y, be, null, C[be], g, T);
      "value" in C && i(y, "value", null, C.value, g), (h = C.onVnodeBeforeMount) && ut(h, T, u);
    }
    oe && Dt(u, null, T, "beforeMount");
    const pe = ka($, te);
    pe ? te.beforeEnter(y) : te && !te.persisted && (y[xa] = !0), s(y, d, b), ((h = C && C.onVnodeMounted) || pe || oe) && He(() => {
      h && ut(h, T, u), pe && te.enter(y), oe && Dt(u, null, T, "mounted");
    }, $);
  }, U = (u, d, b, T, $) => {
    if (b && O(u, b), T)
      for (let g = 0; g < T.length; g++)
        O(u, T[g]);
    if ($) {
      let g = $.subTree;
      if (d === g || go(g.type) && (g.ssContent === d || g.ssFallback === d)) {
        const f = $.vnode;
        U(
          u,
          f,
          f.scopeId,
          f.slotScopeIds,
          $.parent
        );
      }
    }
  }, H = (u, d, b, T, $, g, f, w, y = 0) => {
    for (let h = y; h < u.length; h++) {
      const C = u[h] = w ? pt(u[h]) : dt(u[h]);
      L(
        null,
        C,
        d,
        b,
        T,
        $,
        g,
        f,
        w
      );
    }
  }, I = (u, d, b, T, $, g, f) => {
    const w = d.el = u.el;
    let { patchFlag: y, dynamicChildren: h, dirs: C } = d;
    y |= u.patchFlag & 16;
    const R = u.props || _e, te = d.props || _e;
    let oe;
    if (b && Ft(b, !1), (oe = te.onVnodeBeforeUpdate) && ut(oe, b, d, u), C && Dt(d, u, b, "beforeUpdate"), b && Ft(b, !0), // #6385 the old vnode may be a user-wrapped non-isomorphic block
    // Force full diff when block metadata is unstable.
    h && (!u.dynamicChildren || u.dynamicChildren.length !== h.length) && (y = 0, f = !1, h = null), (R.innerHTML && te.innerHTML == null || R.textContent && te.textContent == null) && p(w, ""), h ? W(
      u.dynamicChildren,
      h,
      w,
      b,
      T,
      $s(d, $),
      g
    ) : f || ne(
      u,
      d,
      w,
      null,
      b,
      T,
      $s(d, $),
      g,
      !1
    ), y > 0) {
      if (y & 16)
        N(w, R, te, b, $);
      else if (y & 2 && R.class !== te.class && i(w, "class", null, te.class, $), y & 4 && i(w, "style", R.style, te.style, $), y & 8) {
        const pe = d.dynamicProps;
        for (let be = 0; be < pe.length; be++) {
          const ge = pe[be], Ae = R[ge], Ie = te[ge];
          (Ie !== Ae || ge === "value") && i(w, ge, Ae, Ie, $, b);
        }
      }
      y & 1 && u.children !== d.children && p(w, d.children);
    } else !f && h == null && N(w, R, te, b, $);
    ((oe = te.onVnodeUpdated) || C) && He(() => {
      oe && ut(oe, b, d, u), C && Dt(d, u, b, "updated");
    }, T);
  }, W = (u, d, b, T, $, g, f) => {
    for (let w = 0; w < d.length; w++) {
      const y = u[w], h = d[w], C = y.el || kn(y), R = (
        // oldVNode may be an errored async setup() component inside Suspense
        // which will not have a mounted element
        C && // - In the case of a Fragment, we need to provide the actual parent
        // of the Fragment itself so it can move its children.
        (y.type === fe || // - In the case of different nodes, there is going to be a replacement
        // which also requires the correct parent container
        !Ut(y, h) || // - In the case of a component, it could contain anything.
        y.shapeFlag & 198) ? m(C) : (
          // In other cases, the parent container is not actually used so we
          // just pass the block element here to avoid a DOM parentNode call.
          b
        )
      );
      L(
        y,
        h,
        R,
        null,
        T,
        $,
        g,
        f,
        !0
      );
    }
  }, N = (u, d, b, T, $) => {
    if (d !== b) {
      if (d !== _e)
        for (const g in d)
          !hn(g) && !(g in b) && i(
            u,
            g,
            d[g],
            null,
            $,
            T
          );
      for (const g in b) {
        if (hn(g)) continue;
        const f = b[g], w = d[g];
        f !== w && g !== "value" && i(u, g, w, f, $, T);
      }
      "value" in b && i(u, "value", d.value, b.value, $);
    }
  }, P = (u, d, b, T, $, g, f, w, y) => {
    const h = d.el = u ? u.el : r(""), C = d.anchor = u ? u.anchor : r("");
    let { patchFlag: R, dynamicChildren: te, slotScopeIds: oe } = d;
    oe && (w = w ? w.concat(oe) : oe), u == null ? (s(h, b, T), s(C, b, T), H(
      // #10007
      // such fragment like `<></>` will be compiled into
      // a fragment which doesn't have a children.
      // In this case fallback to an empty array
      d.children || [],
      b,
      C,
      $,
      g,
      f,
      w,
      y
    )) : R > 0 && R & 64 && te && // #2715 the previous fragment could've been a BAILed one as a result
    // of renderSlot() with no valid children
    u.dynamicChildren && u.dynamicChildren.length === te.length ? (W(
      u.dynamicChildren,
      te,
      b,
      $,
      g,
      f,
      w
    ), // #2080 if the stable fragment has a key, it's a <template v-for> that may
    //  get moved around. Make sure all root level vnodes inherit el.
    // #2134 or if it's a component root, it may also get moved around
    // as the component is being moved.
    (d.key != null || $ && d === $.subTree) && vo(
      u,
      d,
      !0
      /* shallow */
    )) : ne(
      u,
      d,
      b,
      C,
      $,
      g,
      f,
      w,
      y
    );
  }, Q = (u, d, b, T, $, g, f, w, y) => {
    d.slotScopeIds = w, u == null ? d.shapeFlag & 512 ? $.ctx.activate(
      d,
      b,
      T,
      f,
      y
    ) : ce(
      d,
      b,
      T,
      $,
      g,
      f,
      y
    ) : ke(u, d, y);
  }, ce = (u, d, b, T, $, g, f) => {
    const w = u.component = Aa(
      u,
      T,
      $
    );
    if (hs(u) && (w.ctx.renderer = G), La(w, !1, f), w.asyncDep) {
      if ($ && $.registerDep(
        w,
        ie,
        f,
        g
      ), !u.el) {
        const y = w.subTree = Z(De);
        X(null, y, d, b), u.placeholder = y.el;
      }
    } else
      ie(
        w,
        u,
        d,
        b,
        $,
        g,
        f
      );
  }, ke = (u, d, b) => {
    const T = d.component = u.component;
    if (fa(u, d, b))
      if (T.asyncDep && !T.asyncResolved) {
        d.el = u.el, d.placeholder = u.placeholder, ue(T, d, b);
        return;
      } else
        T.next = d, T.update();
    else
      d.el = u.el, d.placeholder = u.placeholder, T.vnode = d;
  }, ie = (u, d, b, T, $, g, f) => {
    const w = () => {
      if (u.isMounted) {
        let { next: R, bu: te, u: oe, parent: pe, vnode: be } = u;
        {
          const rt = mo(u);
          if (rt) {
            R && (R.el = be.el, ue(u, R, f)), rt.asyncDep.then(() => {
              const kt = () => {
                u.job.flags & 8 || ($ && $.pendingBranch ? He(kt, $) : h());
              };
              kt.flags = 48, He(kt, $);
            });
            return;
          }
        }
        let ge = R, Ae;
        Ft(u, !1), R ? (R.el = be.el, ue(u, R, f)) : R = be, te && Bn(te), (Ae = R.props && R.props.onVnodeBeforeUpdate) && ut(Ae, pe, R, be), Ft(u, !0);
        const Ie = Al(u), nt = u.subTree;
        u.subTree = Ie, L(
          nt,
          Ie,
          // parent may have changed if it's in a teleport. a root that is a
          // pending async component only has its placeholder comment
          m(
            nt.el || kn(nt)
          ),
          // anchor may have changed if it's in a fragment
          Y(nt),
          u,
          $,
          g
        ), R.el = Ie.el, ge === null && da(u, Ie.el), oe && He(oe, $), (Ae = R.props && R.props.onVnodeUpdated) && He(
          () => ut(Ae, pe, R, be),
          $
        );
      } else {
        let R;
        const { el: te, props: oe } = d, { bm: pe, m: be, parent: ge, root: Ae, type: Ie } = u, nt = bn(d);
        Ft(u, !1), pe && Bn(pe), !nt && (R = oe && oe.onVnodeBeforeMount) && ut(R, ge, d), Ft(u, !0);
        {
          Ae.ce && Ae.ce._hasShadowRoot() && Ae.ce._injectChildStyle(
            Ie,
            u.parent ? u.parent.type : void 0
          );
          const rt = u.subTree = Al(u);
          L(
            null,
            rt,
            b,
            T,
            u,
            $,
            g
          ), d.el = rt.el;
        }
        if (be && He(be, $), !nt && (R = oe && oe.onVnodeMounted)) {
          const rt = d;
          He(
            () => ut(R, ge, rt),
            $
          );
        }
        (d.shapeFlag & 256 || ge && bn(ge.vnode) && ge.vnode.shapeFlag & 256) && u.a && He(u.a, $), u.isMounted = !0, d = b = T = null;
      }
    };
    u.scope.on();
    const y = u.effect = new wi(w);
    u.scope.off();
    const h = u.update = y.run.bind(y), C = u.job = y.runIfDirty.bind(y);
    C.i = u, C.id = u.uid, y.scheduler = () => ds(C), Ft(u, !0), h();
  }, ue = (u, d, b) => {
    d.component = u;
    const T = u.vnode.props;
    u.vnode = d, u.next = null, ha(u, d.props, T, b), ya(u, d.children, b), bt(), Vi(u), _t();
  }, ne = (u, d, b, T, $, g, f, w, y = !1) => {
    const h = u && u.children, C = u ? u.shapeFlag : 0, R = d.children, { patchFlag: te, shapeFlag: oe } = d;
    if (te > 0) {
      if (te & 128) {
        Ee(
          h,
          R,
          b,
          T,
          $,
          g,
          f,
          w,
          y
        );
        return;
      } else if (te & 256) {
        xe(
          h,
          R,
          b,
          T,
          $,
          g,
          f,
          w,
          y
        );
        return;
      }
    }
    oe & 8 ? (C & 16 && q(h, $, g), R !== h && p(b, R)) : C & 16 ? oe & 16 ? Ee(
      h,
      R,
      b,
      T,
      $,
      g,
      f,
      w,
      y
    ) : q(h, $, g, !0) : (C & 8 && p(b, ""), oe & 16 && H(
      R,
      b,
      T,
      $,
      g,
      f,
      w,
      y
    ));
  }, xe = (u, d, b, T, $, g, f, w, y) => {
    u = u || Wt, d = d || Wt;
    const h = u.length, C = d.length, R = Math.min(h, C);
    let te;
    for (te = 0; te < R; te++) {
      const oe = d[te] = y ? pt(d[te]) : dt(d[te]);
      L(
        u[te],
        oe,
        b,
        null,
        $,
        g,
        f,
        w,
        y
      );
    }
    h > C ? q(
      u,
      $,
      g,
      !0,
      !1,
      R
    ) : H(
      d,
      b,
      T,
      $,
      g,
      f,
      w,
      y,
      R
    );
  }, Ee = (u, d, b, T, $, g, f, w, y) => {
    let h = 0;
    const C = d.length;
    let R = u.length - 1, te = C - 1;
    for (; h <= R && h <= te; ) {
      const oe = u[h], pe = d[h] = y ? pt(d[h]) : dt(d[h]);
      if (Ut(oe, pe))
        L(
          oe,
          pe,
          b,
          null,
          $,
          g,
          f,
          w,
          y
        );
      else
        break;
      h++;
    }
    for (; h <= R && h <= te; ) {
      const oe = u[R], pe = d[te] = y ? pt(d[te]) : dt(d[te]);
      if (Ut(oe, pe))
        L(
          oe,
          pe,
          b,
          null,
          $,
          g,
          f,
          w,
          y
        );
      else
        break;
      R--, te--;
    }
    if (h > R) {
      if (h <= te) {
        const oe = te + 1, pe = oe < C ? d[oe].el : T;
        for (; h <= te; )
          L(
            null,
            d[h] = y ? pt(d[h]) : dt(d[h]),
            b,
            pe,
            $,
            g,
            f,
            w,
            y
          ), h++;
      }
    } else if (h > te)
      for (; h <= R; )
        $e(u[h], $, g, !0), h++;
    else {
      const oe = h, pe = h, be = /* @__PURE__ */ new Map();
      for (h = pe; h <= te; h++) {
        const We = d[h] = y ? pt(d[h]) : dt(d[h]);
        We.key != null && be.set(We.key, h);
      }
      let ge, Ae = 0;
      const Ie = te - pe + 1;
      let nt = !1, rt = 0;
      const kt = new Array(Ie);
      for (h = 0; h < Ie; h++) kt[h] = 0;
      for (h = oe; h <= R; h++) {
        const We = u[h];
        if (Ae >= Ie) {
          $e(We, $, g, !0);
          continue;
        }
        let at;
        if (We.key != null)
          at = be.get(We.key);
        else
          for (ge = pe; ge <= te; ge++)
            if (kt[ge - pe] === 0 && Ut(We, d[ge])) {
              at = ge;
              break;
            }
        at === void 0 ? $e(We, $, g, !0) : (kt[at - pe] = h + 1, at >= rt ? rt = at : nt = !0, L(
          We,
          d[at],
          b,
          null,
          $,
          g,
          f,
          w,
          y
        ), Ae++);
      }
      const dl = nt ? wa(kt) : Wt;
      for (ge = dl.length - 1, h = Ie - 1; h >= 0; h--) {
        const We = pe + h, at = d[We], pl = d[We + 1], hl = We + 1 < C ? (
          // #13559, #14173 fallback to el placeholder for unresolved async component
          pl.el || kn(pl)
        ) : T;
        kt[h] === 0 ? L(
          null,
          at,
          b,
          hl,
          $,
          g,
          f,
          w,
          y
        ) : nt && (ge < 0 || h !== dl[ge] ? Pe(at, b, hl, 2) : ge--);
      }
    }
  }, Pe = (u, d, b, T, $ = null) => {
    const { el: g, type: f, transition: w, children: y, shapeFlag: h } = u;
    if (h & 6) {
      Pe(u.component.subTree, d, b, T);
      return;
    }
    if (h & 128) {
      u.suspense.move(d, b, T);
      return;
    }
    if (h & 64) {
      f.move(u, d, b, G);
      return;
    }
    if (f === fe) {
      s(g, d, b);
      for (let R = 0; R < y.length; R++)
        Pe(y[R], d, b, T);
      s(u.anchor, d, b);
      return;
    }
    if (f === wn) {
      K(u, d, b);
      return;
    }
    if (T !== 2 && h & 1 && w)
      if (T === 0)
        w.persisted && !g[qe] ? s(g, d, b) : (w.beforeEnter(g), s(g, d, b), He(() => w.enter(g), $));
      else {
        const { leave: R, delayLeave: te, afterLeave: oe } = w, pe = () => {
          u.ctx.isUnmounted ? l(g) : s(g, d, b);
        }, be = () => {
          const ge = g._isLeaving || !!g[qe];
          g._isLeaving && g[qe](
            !0
            /* cancelled */
          ), w.persisted && !ge ? pe() : R(g, () => {
            pe(), oe && oe();
          });
        };
        te ? te(g, pe, be) : be();
      }
    else
      s(g, d, b);
  }, $e = (u, d, b, T = !1, $ = !1) => {
    const {
      type: g,
      props: f,
      ref: w,
      children: y,
      dynamicChildren: h,
      shapeFlag: C,
      patchFlag: R,
      dirs: te,
      cacheIndex: oe,
      memo: pe
    } = u;
    if ((R === -2 || h && h.hasOnce) && ($ = !1), w != null && (bt(), yn(w, null, b, u, !0), _t()), oe != null && (!u.ctx || u.ctx === d) && (d.renderCache[oe] = void 0), C & 256 && d.ctx.deactivate(u))
      return;
    const be = C & 1 && te, ge = !bn(u);
    let Ae;
    if (ge && (Ae = f && f.onVnodeBeforeUnmount) && ut(Ae, d, u), C & 6)
      V(u.component, b, T);
    else {
      if (C & 128) {
        u.suspense.unmount(b, T);
        return;
      }
      be && Dt(u, null, d, "beforeUnmount"), C & 64 ? u.type.remove(
        u,
        d,
        b,
        G,
        T
      ) : h && // #5154
      // when v-once is used inside a block, setBlockTracking(-1) marks the
      // parent block with hasOnce: true
      // so that it doesn't take the fast path during unmount - otherwise
      // components nested in v-once are never unmounted.
      !h.hasOnce && // #1153: fast path should not be taken for non-stable (v-for) fragments
      (g !== fe || R > 0 && R & 64) ? q(
        h,
        d,
        b,
        !1,
        !0
      ) : (g === fe && R & 384 || !$ && C & 16) && q(y, d, b), T && Ke(u);
    }
    const Ie = pe != null && oe == null;
    (ge && (Ae = f && f.onVnodeUnmounted) || be || Ie) && He(() => {
      Ae && ut(Ae, d, u), be && Dt(u, null, d, "unmounted"), Ie && (u.el = null);
    }, b);
  }, Ke = (u) => {
    const { type: d, el: b, anchor: T, transition: $ } = u, g = d === fe;
    if (g && !$) {
      Fe(b, T);
      return;
    }
    if (d === wn) {
      E(u), $ && !$.persisted && $.afterLeave && $.afterLeave();
      return;
    }
    const f = g ? Sn(u) : u, w = () => {
      g ? m(b) && Fe(b, T) : l(b), $ && !$.persisted && $.afterLeave && $.afterLeave();
    };
    if (f && f.shapeFlag & 1 && $ && !$.persisted) {
      const { leave: y, delayLeave: h } = $, C = f.el, R = () => y(C, w);
      h ? h(C, w, R) : R();
    } else
      w();
  }, Fe = (u, d) => {
    let b;
    for (; u !== d; )
      b = k(u), l(u), u = b;
    l(d);
  }, V = (u, d, b) => {
    const { bum: T, scope: $, job: g, subTree: f, um: w, m: y, a: h } = u;
    Ol(y), Ol(h), T && Bn(T), $.stop(), g ? (g.flags |= 8, $e(f, u, d, b)) : f && (f.transition = u.vnode.transition, $e(f, u, d, b)), w && He(w, d);
    const C = () => {
      u.isUnmounted = !0;
    };
    C.flags = 16, He(C, d);
  }, q = (u, d, b, T = !1, $ = !1, g = 0) => {
    for (let f = g; f < u.length; f++)
      $e(u[f], d, b, T, $);
  }, Y = (u) => {
    if (u.shapeFlag & 6)
      return Y(u.component.subTree);
    if (u.shapeFlag & 128)
      return u.suspense.next();
    const d = k(u.anchor || u.el), b = d && d[Ir];
    return b ? k(b) : d;
  }, x = (u, d, b) => {
    const T = u && d._vnode ? void 0 : u && u.component ? u.component.uid : Ea();
    Er(() => {
      u == null ? d._vnode && $e(d._vnode, null, null, !0) : L(
        d._vnode || null,
        u,
        d,
        null,
        null,
        null,
        b
      ), d._vnode = u;
    }, T);
  }, G = {
    p: L,
    um: $e,
    m: Pe,
    r: Ke,
    mt: ce,
    mc: H,
    pc: ne,
    pbc: W,
    n: Y,
    o: e
  };
  return {
    render: x,
    hydrate: void 0,
    createApp: ia(x)
  };
}
function $s({ type: e, props: t }, n) {
  return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n;
}
function Ft({ effect: e, job: t }, n) {
  n ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function ka(e, t) {
  return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function vo(e, t, n = !1) {
  const s = e.children, l = t.children;
  if (le(s) && le(l))
    for (let i = 0; i < s.length; i++) {
      const o = s[i];
      let r = l[i];
      r.shapeFlag & 1 && !r.dynamicChildren && ((r.patchFlag <= 0 || r.patchFlag === 32) && (r = l[i] = pt(l[i]), r.el = o.el), !n && r.patchFlag !== -2 && vo(o, r)), r.type === ms && (r.patchFlag === -1 && (r = l[i] = pt(r)), r.el = o.el), r.type === wn && (r = l[i] = pt(r), r.el = o.el, r.anchor = o.anchor), r.type === De && !r.el && (r.el = o.el);
    }
}
function wa(e) {
  const t = e.slice(), n = [0];
  let s, l, i, o, r;
  const a = e.length;
  for (s = 0; s < a; s++) {
    const v = e[s];
    if (v !== 0) {
      if (l = n[n.length - 1], e[l] < v) {
        t[s] = l, n.push(s);
        continue;
      }
      for (i = 0, o = n.length - 1; i < o; )
        r = i + o >> 1, e[n[r]] < v ? i = r + 1 : o = r;
      v < e[n[i]] && (i > 0 && (t[s] = n[i - 1]), n[i] = s);
    }
  }
  for (i = n.length, o = n[i - 1]; i-- > 0; )
    n[i] = o, o = t[o];
  return n;
}
function mo(e) {
  const t = e.subTree.component;
  if (t)
    return t.asyncDep && !t.asyncResolved ? t : mo(t);
}
function Ol(e) {
  if (e)
    for (let t = 0; t < e.length; t++)
      e[t].flags |= 8;
}
function kn(e) {
  if (e.placeholder)
    return e.placeholder;
  const t = e.component;
  if (t)
    return kn(t.subTree);
  const n = e.suspense;
  return n && n.activeBranch ? kn(n.activeBranch) : null;
}
const go = (e) => e.__isSuspense, xa = /* @__PURE__ */ Symbol("_deferredEnter");
function Ca(e, t) {
  t && t.pendingBranch ? le(e) ? t.effects.push(...e) : t.effects.push(e) : Tr(e);
}
const fe = /* @__PURE__ */ Symbol.for("v-fgt"), ms = /* @__PURE__ */ Symbol.for("v-txt"), De = /* @__PURE__ */ Symbol.for("v-cmt"), wn = /* @__PURE__ */ Symbol.for("v-stc"), Jt = [];
let Ye = null;
function M(e = !1) {
  Jt.push(Ye = e ? null : []);
}
function yo() {
  Jt.pop(), Ye = Jt[Jt.length - 1] || null;
}
let Mn = 1;
function Xn(e, t = !1) {
  Mn += e, e < 0 && Ye && t && (Ye.hasOnce = !0);
}
function bo(e) {
  return e.dynamicChildren = Mn > 0 ? Ye || Wt : null, yo(), Mn > 0 && Ye && Ye.push(e), e;
}
function A(e, t, n, s, l, i) {
  return bo(
    c(
      e,
      t,
      n,
      s,
      l,
      i,
      !0
    )
  );
}
function mt(e, t, n, s, l) {
  return bo(
    Z(
      e,
      t,
      n,
      s,
      l,
      !0
    )
  );
}
function Tn(e) {
  return e ? e.__v_isVNode === !0 : !1;
}
function Ut(e, t) {
  return e.type === t.type && e.key === t.key;
}
const _o = ({ key: e }) => e ?? null, Kn = ({
  ref: e,
  ref_key: t,
  ref_for: n
}) => (typeof e == "number" && (e = "" + e), e != null ? Ce(e) || /* @__PURE__ */ Oe(e) || re(e) ? { i: Je, r: e, k: t, f: !!n } : e : null);
function c(e, t = null, n = null, s = 0, l = null, i = e === fe ? 0 : 1, o = !1, r = !1) {
  const a = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e,
    props: t,
    key: t && _o(t),
    ref: t && Kn(t),
    scopeId: Ki,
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
    shapeFlag: i,
    patchFlag: s,
    dynamicProps: l,
    dynamicChildren: null,
    appContext: null,
    ctx: Je
  };
  return r ? (Zn(a, n), i & 128 && e.normalize(a)) : n && (a.shapeFlag |= Ce(n) ? 8 : 16), Mn > 0 && // avoid a block node from tracking itself
  !o && // has current parent block
  Ye && // presence of a patch flag indicates this node needs patching on updates.
  // component nodes also should always be patched, because even if the
  // component doesn't need to update, it needs to persist the instance on to
  // the next vnode so that it can be properly unmounted later.
  (a.patchFlag > 0 || i & 6) && // the EVENTS flag is only for hydration and if it is the only flag, the
  // vnode should not be considered dynamic due to handler caching.
  a.patchFlag !== 32 && Ye.push(a), a;
}
const Z = Sa;
function Sa(e, t = null, n = null, s = 0, l = null, i = !1) {
  if ((!e || e === Qi) && (e = De), Tn(e)) {
    const r = It(
      e,
      t,
      !0
      /* mergeRef: true */
    );
    if (n && Zn(r, n), Mn > 0 && !i && Ye) {
      const a = r.shapeFlag & 6 ? Ye.indexOf(e) : -1;
      a > -1 ? Ye[a] = r : Ye.push(r);
    }
    return r.patchFlag = -2, r;
  }
  if (ja(e) && (e = e.__vccOpts), t) {
    t = $a(t);
    let { class: r, style: a } = t;
    r && !Ce(r) && (t.class = Be(r)), me(a) && (/* @__PURE__ */ ol(a) && !le(a) && (a = Te({}, a)), t.style = Mt(a));
  }
  const o = Ce(e) ? 1 : go(e) ? 128 : ps(e) ? 64 : me(e) ? 4 : re(e) ? 2 : 0;
  return c(
    e,
    t,
    n,
    s,
    l,
    o,
    i,
    !0
  );
}
function $a(e) {
  return e ? /* @__PURE__ */ ol(e) ? Te({}, e) : ao(e) ? Te({}, e[$o] || e) : e : null;
}
function It(e, t, n = !1, s = !1) {
  const { props: l, ref: i, patchFlag: o, children: r, transition: a } = e, v = t ? Ma(l || {}, t) : l, p = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e.type,
    props: v,
    key: v && _o(v),
    ref: t && t.ref ? (
      // #2078 in the case of <component :is="vnode" ref="extra"/>
      // if the vnode itself already has a ref, cloneVNode will need to merge
      // the refs so the single vnode can be set on multiple refs
      n && i ? le(i) ? i.concat(Kn(t)) : [i, Kn(t)] : Kn(t)
    ) : i,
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
    patchFlag: t && e.type !== fe ? o === -1 ? 16 : o | 16 : o,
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
    ssContent: e.ssContent && It(e.ssContent),
    ssFallback: e.ssFallback && It(e.ssFallback),
    placeholder: e.placeholder,
    el: e.el,
    anchor: e.anchor,
    ctx: e.ctx,
    ce: e.ce,
    cacheIndex: e.cacheIndex
  };
  return a && s && Gt(
    p,
    a.clone(p)
  ), p;
}
function ae(e = " ", t = 0) {
  return Z(ms, null, e, t);
}
function ko(e, t) {
  const n = Z(wn, null, e);
  return n.staticCount = t, n;
}
function se(e = "", t = !1) {
  return t ? (M(), mt(De, null, e)) : Z(De, null, e);
}
function dt(e) {
  return e == null || typeof e == "boolean" ? Z(De) : le(e) ? Z(
    fe,
    null,
    // #3666, avoid reference pollution when reusing vnode
    e.slice()
  ) : Tn(e) ? pt(e) : Z(ms, null, String(e));
}
function pt(e) {
  return e.el === null && e.patchFlag !== -1 || e.memo ? e : It(e);
}
function Zn(e, t) {
  let n = 0;
  const { shapeFlag: s } = e;
  if (t == null)
    t = null;
  else if (le(t))
    n = 16;
  else if (typeof t == "object")
    if (s & 65) {
      const l = t.default;
      l && (l._c && (l._d = !1), Zn(e, l()), l._c && (l._d = !0));
      return;
    } else {
      n = 32;
      const l = t._;
      !l && !ao(t) ? t._ctx = Je : l === 3 && Je && (Je.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
    }
  else if (re(t)) {
    if (s & 65) {
      Zn(e, { default: t });
      return;
    }
    t = { default: t, _ctx: Je }, n = 32;
  } else
    t = String(t), s & 64 ? (n = 16, t = [ae(t)]) : n = 8;
  e.children = t, e.shapeFlag |= n;
}
function Ma(...e) {
  const t = {};
  for (let n = 0; n < e.length; n++) {
    const s = e[n];
    for (const l in s)
      if (l === "class")
        t.class !== s.class && (t.class = Be([t.class, s.class]));
      else if (l === "style")
        t.style = Mt([t.style, s.style]);
      else if (ls(l)) {
        const i = t[l], o = s[l];
        o && i !== o && !(le(i) && i.includes(o)) ? t[l] = i ? [].concat(i, o) : o : o == null && i == null && // mergeProps({ 'onUpdate:modelValue': undefined }) should not retain
        // the model listener.
        !is(l) && (t[l] = o);
      } else l !== "" && (t[l] = s[l]);
  }
  return t;
}
function ut(e, t, n, s = null) {
  tt(e, t, 7, [
    n,
    s
  ]);
}
const Ta = /* @__PURE__ */ no();
let wo = 0;
function Ea() {
  return wo;
}
function Aa(e, t, n) {
  const s = e.type, l = (t ? t.appContext : e.appContext) || Ta, i = {
    uid: wo++,
    vnode: e,
    type: s,
    parent: t,
    appContext: l,
    root: null,
    // to be immediately set
    next: null,
    subTree: null,
    // will be set synchronously right after creation
    effect: null,
    update: null,
    // will be set synchronously right after creation
    job: null,
    scope: new _i(
      !0
      /* detached */
    ),
    render: null,
    proxy: null,
    exposed: null,
    exposeProxy: null,
    withProxy: null,
    provides: t ? t.provides : Object.create(l.provides),
    ids: t ? t.ids : ["", 0, 0],
    accessCache: null,
    renderCache: [],
    // local resolved assets
    components: null,
    directives: null,
    // resolved props and emits options
    propsOptions: co(s, l),
    emitsOptions: so(s, l),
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
  return i.ctx = { _: i }, i.root = t ? t.root : i, i.emit = ra.bind(null, i), e.ce && e.ce(i), i;
}
let je = null;
const xo = () => je || Je;
let Qn, En;
{
  const e = as(), t = (n, s) => {
    let l;
    return (l = e[n]) || (l = e[n] = []), l.push(s), (i) => {
      l.length > 1 ? l.forEach((o) => o(i)) : l[0](i);
    };
  };
  Qn = t(
    "__VUE_INSTANCE_SETTERS__",
    (n) => je = n
  ), En = t(
    "__VUE_SSR_SETTERS__",
    (n) => An = n
  );
}
const On = (e) => {
  const t = je;
  return Qn(e), e.scope.on(), () => {
    e.scope.off(), Qn(t);
  };
}, Il = () => {
  je && je.scope.off(), Qn(null);
};
function Co(e) {
  return e.vnode.shapeFlag & 4;
}
let An = !1;
function La(e, t = !1, n = !1) {
  t && En(t);
  const { props: s, children: l } = e.vnode, i = Co(e);
  pa(e, s, i, t), ga(e, l, n || t);
  const o = i ? Pa(e, t) : void 0;
  return t && En(!1), o;
}
function Pa(e, t) {
  const n = e.type;
  e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, Zr);
  const { setup: s } = n;
  if (s) {
    bt();
    const l = e.setupContext = s.length > 1 ? Ia(e) : null, i = On(e), o = Pn(
      s,
      e,
      0,
      [
        e.props,
        l
      ]
    ), r = di(o);
    if (_t(), i(), (r || e.sp) && !bn(e) && Xi(e), r) {
      if (o.then(Il, Il), t)
        return o.then((a) => {
          En(!0);
          try {
            Rl(e, a, t);
          } finally {
            En(!1);
          }
        }).catch((a) => {
          fs(a, e, 0, void 0, !0), e.ssrRender = (v, p) => p("<!---->");
        });
      e.asyncDep = o;
    } else
      Rl(e, o);
  } else
    So(e);
}
function Rl(e, t, n) {
  re(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : me(t) && (e.setupState = Fi(t)), So(e);
}
function So(e, t, n) {
  const s = e.type;
  e.render || (e.render = s.render || gt);
  {
    const l = On(e);
    bt();
    try {
      Qr(e);
    } finally {
      _t(), l();
    }
  }
}
const $o = /* @__PURE__ */ Symbol(), Oa = {
  get(e, t) {
    return Re(e, "get", ""), t === $o ? e : e[t];
  }
};
function Ia(e) {
  const t = (n) => {
    e.exposed = n || {};
  };
  return {
    attrs: new Proxy(e.attrs, Oa),
    slots: e.slots,
    emit: e.emit,
    expose: t
  };
}
function gs(e) {
  return e.exposed ? e.exposeProxy || (e.exposeProxy = new Proxy(Fi(br(e.exposed)), {
    get(t, n) {
      if (n in t)
        return t[n];
      if (n in _n)
        return _n[n](e);
    },
    has(t, n) {
      return n in t || n in _n;
    }
  })) : e.proxy;
}
function Ra(e, t = !0) {
  return re(e) ? e.displayName || e.name : e.name || t && e.__name;
}
function ja(e) {
  return re(e) && "__vccOpts" in e;
}
const Se = (e, t) => /* @__PURE__ */ xr(e, t, An);
function es(e, t, n) {
  try {
    Xn(-1);
    const s = arguments.length;
    return s === 2 ? me(t) && !le(t) ? Tn(t) ? Z(e, null, [t]) : Z(e, t) : Z(e, null, t) : (s > 3 ? n = Array.prototype.slice.call(arguments, 2) : s === 3 && Tn(n) && (n = [n]), Z(e, t, n));
  } finally {
    Xn(1);
  }
}
const Da = "3.5.48";
let zs;
const jl = typeof window < "u" && window.trustedTypes;
if (jl)
  try {
    zs = /* @__PURE__ */ jl.createPolicy("vue", {
      createHTML: (e) => e
    });
  } catch {
  }
const Mo = zs ? (e) => zs.createHTML(e) : (e) => e, Fa = "http://www.w3.org/2000/svg", Na = "http://www.w3.org/1998/Math/MathML", Ct = typeof document < "u" ? document : null, Dl = Ct && /* @__PURE__ */ Ct.createElement("template"), Ha = {
  insert: (e, t, n) => {
    t.insertBefore(e, n || null);
  },
  remove: (e) => {
    const t = e.parentNode;
    t && t.removeChild(e);
  },
  createElement: (e, t, n, s) => {
    const l = t === "svg" ? Ct.createElementNS(Fa, e) : t === "mathml" ? Ct.createElementNS(Na, e) : n ? Ct.createElement(e, { is: n }) : Ct.createElement(e);
    return e === "select" && s && s.multiple != null && l.setAttribute("multiple", s.multiple), l;
  },
  createText: (e) => Ct.createTextNode(e),
  createComment: (e) => Ct.createComment(e),
  setText: (e, t) => {
    e.nodeValue = t;
  },
  setElementText: (e, t) => {
    e.textContent = t;
  },
  parentNode: (e) => e.parentNode,
  nextSibling: (e) => e.nextSibling,
  querySelector: (e) => Ct.querySelector(e),
  setScopeId(e, t) {
    e.setAttribute(t, "");
  },
  // __UNSAFE__
  // Reason: innerHTML.
  // Static content here can only come from compiled templates.
  // As long as the user only uses trusted templates, this is safe.
  insertStaticContent(e, t, n, s, l, i) {
    const o = n ? n.previousSibling : t.lastChild;
    if (l && (l === i || l.nextSibling))
      for (; t.insertBefore(l.cloneNode(!0), n), !(l === i || !(l = l.nextSibling)); )
        ;
    else {
      Dl.innerHTML = Mo(
        s === "svg" ? `<svg>${e}</svg>` : s === "mathml" ? `<math>${e}</math>` : e
      );
      const r = Dl.content;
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
}, At = "transition", un = "animation", Ln = /* @__PURE__ */ Symbol("_vtc"), To = {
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
}, Va = /* @__PURE__ */ Te(
  {},
  zi,
  To
), Ba = (e) => (e.displayName = "Transition", e.props = Va, e), Fl = /* @__PURE__ */ Ba(
  (e, { slots: t }) => es(Dr, Ua(e), t)
), Nt = (e, t = []) => {
  le(e) ? e.forEach((n) => n(...t)) : e && e(...t);
}, Nl = (e) => e ? le(e) ? e.some((t) => t.length > 1) : e.length > 1 : !1;
function Ua(e) {
  const t = {};
  for (const P in e)
    P in To || (t[P] = e[P]);
  if (e.css === !1)
    return t;
  const {
    name: n = "v",
    type: s,
    duration: l,
    enterFromClass: i = `${n}-enter-from`,
    enterActiveClass: o = `${n}-enter-active`,
    enterToClass: r = `${n}-enter-to`,
    appearFromClass: a = i,
    appearActiveClass: v = o,
    appearToClass: p = r,
    leaveFromClass: m = `${n}-leave-from`,
    leaveActiveClass: k = `${n}-leave-active`,
    leaveToClass: O = `${n}-leave-to`
  } = e, S = Ka(l), L = S && S[0], F = S && S[1], {
    onBeforeEnter: X,
    onEnter: D,
    onEnterCancelled: K,
    onLeave: E,
    onLeaveCancelled: z,
    onBeforeAppear: j = X,
    onAppear: U = D,
    onAppearCancelled: H = K
  } = t, I = (P, Q, ce, ke) => {
    P._enterResolve = void 0, P._enterCancelled = ke, Ht(P, Q ? p : r), Ht(P, Q ? v : o), ce && ce();
  }, W = (P, Q) => {
    P._leaveResolve = void 0, P._isLeaving = !1, Ht(P, m), Ht(P, O), Ht(P, k), Q && Q();
  }, N = (P) => (Q, ce) => {
    const ke = P ? U : D, ie = () => {
      Q._enterResolve === ie && I(Q, P, ce);
    };
    Q._enterResolve = ie, Nt(ke, [Q, ie]), Hl(() => {
      Ht(Q, P ? a : i), Q._enterResolve === ie && (xt(Q, P ? p : r), Nl(ke) || Vl(Q, s, L, ie));
    });
  };
  return Te(t, {
    onBeforeEnter(P) {
      Nt(X, [P]), xt(P, i), xt(P, o);
    },
    onBeforeAppear(P) {
      Nt(j, [P]), xt(P, a), xt(P, v);
    },
    onEnter: N(!1),
    onAppear: N(!0),
    onLeave(P, Q) {
      P._isLeaving = !0;
      const ce = () => {
        P._leaveResolve === ce && W(P, Q);
      };
      P._leaveResolve = ce, xt(P, m), P._enterCancelled ? (xt(P, k), Kl(P)) : (Kl(P), xt(P, k)), Hl(() => {
        P._leaveResolve === ce && (Ht(P, m), xt(P, O), Nl(E) || Vl(P, s, F, ce));
      }), Nt(E, [P, ce]);
    },
    onEnterCancelled(P) {
      I(P, !1, void 0, !0), Nt(K, [P]);
    },
    onAppearCancelled(P) {
      I(P, !0, void 0, !0), Nt(H, [P]);
    },
    onLeaveCancelled(P) {
      W(P), Nt(z, [P]);
    }
  });
}
function Ka(e) {
  if (e == null)
    return null;
  if (me(e))
    return [Ms(e.enter), Ms(e.leave)];
  {
    const t = Ms(e);
    return [t, t];
  }
}
function Ms(e) {
  return Wo(e);
}
function xt(e, t) {
  t.split(/\s+/).forEach((n) => n && e.classList.add(n)), (e[Ln] || (e[Ln] = /* @__PURE__ */ new Set())).add(t);
}
function Ht(e, t) {
  t.split(/\s+/).forEach((s) => s && e.classList.remove(s));
  const n = e[Ln];
  n && (n.delete(t), n.size || (e[Ln] = void 0));
}
function Hl(e) {
  requestAnimationFrame(() => {
    requestAnimationFrame(e);
  });
}
let Wa = 0;
function Vl(e, t, n, s) {
  const l = e._endId = ++Wa, i = () => {
    l === e._endId && s();
  };
  if (n != null)
    return setTimeout(i, n);
  const { type: o, timeout: r, propCount: a } = qa(e, t);
  if (!o)
    return s();
  const v = o + "end";
  let p = 0;
  const m = () => {
    e.removeEventListener(v, k), i();
  }, k = (O) => {
    O.target === e && ++p >= a && m();
  };
  setTimeout(() => {
    p < a && m();
  }, r + 1), e.addEventListener(v, k);
}
function qa(e, t) {
  const n = window.getComputedStyle(e), s = (S) => (n[S] || "").split(", "), l = s(`${At}Delay`), i = s(`${At}Duration`), o = Bl(l, i), r = s(`${un}Delay`), a = s(`${un}Duration`), v = Bl(r, a);
  let p = null, m = 0, k = 0;
  t === At ? o > 0 && (p = At, m = o, k = i.length) : t === un ? v > 0 && (p = un, m = v, k = a.length) : (m = Math.max(o, v), p = m > 0 ? o > v ? At : un : null, k = p ? p === At ? i.length : a.length : 0);
  const O = p === At && /\b(?:transform|all)(?:,|$)/.test(
    s(`${At}Property`).toString()
  );
  return {
    type: p,
    timeout: m,
    propCount: k,
    hasTransform: O
  };
}
function Bl(e, t) {
  for (; e.length < t.length; )
    e = e.concat(e);
  return Math.max(...t.map((n, s) => Ul(n) + Ul(e[s])));
}
function Ul(e) {
  return e === "auto" ? 0 : Number(e.slice(0, -1).replace(",", ".")) * 1e3;
}
function Kl(e) {
  return (e ? e.ownerDocument : document).body.offsetHeight;
}
function za(e, t, n) {
  const s = e[Ln];
  s && (t = (t ? [t, ...s] : [...s]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
}
const ts = /* @__PURE__ */ Symbol("_vod"), Eo = /* @__PURE__ */ Symbol("_vsh"), Ga = {
  // used for prop mismatch check during hydration
  name: "show",
  beforeMount(e, { value: t }, n) {
    e[ts] = Ja(e, n);
    const { transition: s } = n;
    s && t ? s.beforeEnter(e) : cn(e, t);
  },
  mounted(e, { value: t }, { transition: n }) {
    n && t && n.enter(e);
  },
  updated(e, { value: t, oldValue: n }, { transition: s }) {
    !t != !n && (s ? t ? (s.beforeEnter(e), cn(e, !0), s.enter(e)) : s.leave(e, () => {
      cn(e, !1);
    }) : cn(e, t));
  },
  beforeUnmount(e, { value: t }) {
    cn(e, t);
  }
};
function cn(e, t) {
  e.style.display = t ? e[ts] : "none", e[Eo] = !t;
}
let Dn;
function Ja(e, { props: t }) {
  let n = e.style.display;
  const s = t && t.style;
  return n === "none" && s && (Ao(Dn || (Dn = document.createElement("div")), null, s), n = Dn.style.display, Dn.style.cssText = ""), n === "none" ? "" : n;
}
const Ya = /* @__PURE__ */ Symbol(""), Xa = /(?:^|;)\s*display\s*:/;
function Ao(e, t, n) {
  const s = e.style, l = Ce(n);
  let i = !1;
  if (n && !l) {
    if (t)
      if (Ce(t))
        for (const o of t.split(";")) {
          const r = o.slice(0, o.indexOf(":")).trim();
          n[r] == null && pn(s, r, "");
        }
      else
        for (const o in t)
          n[o] == null && pn(s, o, "");
    for (const o in n) {
      o === "display" && (i = !0);
      const r = n[o];
      r != null ? Qa(
        e,
        o,
        !Ce(t) && t ? t[o] : void 0,
        r
      ) || pn(s, o, r) : pn(s, o, "");
    }
  } else if (l) {
    if (t !== n) {
      const o = s[Ya];
      o && (n += ";" + o), s.cssText = n, i = Xa.test(n);
    }
  } else t && e.removeAttribute("style");
  ts in e && ((!l || t !== n) && (e[ts] = i ? s.display : ""), e[Eo] && (s.display = "none"));
}
const Fn = /\s*!important$/;
function pn(e, t, n) {
  if (le(n))
    n.forEach((s) => pn(e, t, s));
  else if (n == null && (n = ""), t.startsWith("--"))
    Fn.test(n) ? e.setProperty(t, n.replace(Fn, ""), "important") : e.setProperty(t, n);
  else {
    const s = Za(e, t);
    Fn.test(n) ? e.setProperty(
      jt(s),
      n.replace(Fn, ""),
      "important"
    ) : e[s] = n;
  }
}
const Wl = ["Webkit", "Moz", "ms"], Ts = {};
function Za(e, t) {
  const n = Ts[t];
  if (n)
    return n;
  let s = Ue(t);
  if (s !== "filter" && s in e)
    return Ts[t] = s;
  s = rs(s);
  for (let l = 0; l < Wl.length; l++) {
    const i = Wl[l] + s;
    if (i in e)
      return Ts[t] = i;
  }
  return t;
}
function Qa(e, t, n, s) {
  return e.tagName === "TEXTAREA" && (t === "width" || t === "height") && Ce(s) && n === s;
}
const ql = "http://www.w3.org/1999/xlink";
function zl(e, t, n, s, l, i = Xo(t)) {
  s && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(ql, t.slice(6, t.length)) : e.setAttributeNS(ql, t, n) : n == null || i && !mi(n) ? e.removeAttribute(t) : e.setAttribute(
    t,
    i ? "" : yt(n) ? String(n) : n
  );
}
function Gl(e, t, n, s, l) {
  if (t === "innerHTML" || t === "textContent") {
    n != null && (e[t] = t === "innerHTML" ? Mo(n) : n);
    return;
  }
  const i = e.tagName;
  if (t === "value" && i !== "PROGRESS" && // custom elements may use _value internally
  !i.includes("-")) {
    const r = i === "OPTION" ? e.getAttribute("value") || "" : e.value, a = n == null ? (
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
    r === "boolean" ? n = mi(n) : n == null && r === "string" ? (n = "", o = !0) : r === "number" && (n = 0, o = !0);
  }
  try {
    e[t] = n;
  } catch {
  }
  o && e.removeAttribute(l || t);
}
function Kt(e, t, n, s) {
  e.addEventListener(t, n, s);
}
function eu(e, t, n, s) {
  e.removeEventListener(t, n, s);
}
const Jl = /* @__PURE__ */ Symbol("_vei");
function tu(e, t, n, s, l = null) {
  const i = e[Jl] || (e[Jl] = {}), o = i[t];
  if (s && o)
    o.value = s;
  else {
    const [r, a] = lu(t);
    if (s) {
      const v = i[t] = ru(
        s,
        l
      );
      Kt(e, r, v, a);
    } else o && (eu(e, r, o, a), i[t] = void 0);
  }
}
const nu = /(Once|Passive|Capture)$/, su = /^on:?(?:Once|Passive|Capture)$/;
function lu(e) {
  let t, n;
  for (; (n = e.match(nu)) && !su.test(e); )
    t || (t = {}), e = e.slice(0, e.length - n[1].length), t[n[1].toLowerCase()] = !0;
  return [e[2] === ":" ? e.slice(3) : jt(e.slice(2)), t];
}
let Es = 0;
const iu = /* @__PURE__ */ Promise.resolve(), ou = () => Es || (iu.then(() => Es = 0), Es = Date.now());
function ru(e, t) {
  const n = (s) => {
    if (!s._vts)
      s._vts = Date.now();
    else if (s._vts <= n.attached)
      return;
    const l = n.value;
    if (le(l)) {
      const i = s.stopImmediatePropagation;
      s.stopImmediatePropagation = () => {
        i.call(s), s._stopped = !0;
      };
      const o = l.slice(), r = [s];
      for (let a = 0; a < o.length && !s._stopped; a++) {
        const v = o[a];
        v && tt(
          v,
          t,
          5,
          r
        );
      }
    } else
      tt(
        l,
        t,
        5,
        [s]
      );
  };
  return n.value = e, n.attached = ou(), n;
}
const Yl = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // lowercase letter
e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, au = (e, t, n, s, l, i) => {
  const o = l === "svg";
  t === "class" ? za(e, s, o) : t === "style" ? Ao(e, n, s) : ls(t) ? is(t) || tu(e, t, n, s, i) : (t[0] === "." ? (t = t.slice(1), !0) : t[0] === "^" ? (t = t.slice(1), !1) : uu(e, t, s, o)) ? (Gl(e, t, s), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && zl(e, t, s, o, i, t !== "value")) : /* #11081 force set props for possible async custom element */ e._isVueCE && // #12408 check if it's declared prop or it's async custom element
  (cu(e, t) || // @ts-expect-error _def is private
  e._def.__asyncLoader && (/[A-Z]/.test(t) || !Ce(s))) ? Gl(e, Ue(t), s, i, t) : (t === "true-value" ? e._trueValue = s : t === "false-value" && (e._falseValue = s), zl(e, t, s, o));
};
function uu(e, t, n, s) {
  if (s)
    return !!(t === "innerHTML" || t === "textContent" || t in e && Yl(t) && re(n));
  if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "sandbox" && e.tagName === "IFRAME" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA")
    return !1;
  if (t === "width" || t === "height") {
    const l = e.tagName;
    if (l === "IMG" || l === "VIDEO" || l === "CANVAS" || l === "SOURCE")
      return !1;
  }
  return Yl(t) && Ce(n) ? !1 : t in e;
}
function cu(e, t) {
  const n = (
    // @ts-expect-error _def is private
    e._def.props
  );
  if (!n)
    return !1;
  const s = Ue(t);
  return Array.isArray(n) ? n.some((l) => Ue(l) === s) : Object.keys(n).some((l) => Ue(l) === s);
}
const ns = (e) => {
  const t = e.props["onUpdate:modelValue"] || !1;
  return le(t) ? (n) => Bn(t, n) : t;
};
function fu(e) {
  e.target.composing = !0;
}
function Xl(e) {
  const t = e.target;
  t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
const qt = /* @__PURE__ */ Symbol("_assign"), Nn = /* @__PURE__ */ Symbol("_initialValue");
function As(e, t, n) {
  return t && (e = e.trim()), n && (e = Qs(e)), e;
}
const ht = {
  created(e, { modifiers: { lazy: t, trim: n, number: s } }, l) {
    e.parentNode && (e.type === "text" ? e[Nn] = e.defaultValue.replace(/[\r\n]/g, "") : e.type === "textarea" && (e[Nn] = e.defaultValue.replace(/\r\n?/g, `
`))), e[qt] = ns(l);
    const i = s || l.props && l.props.type === "number";
    Kt(e, t ? "change" : "input", (o) => {
      o.target.composing || e[qt](As(e.value, n, i));
    }), (n || i) && Kt(e, "change", () => {
      e.value = As(e.value, n, i);
    }), t || (Kt(e, "compositionstart", fu), Kt(e, "compositionend", Xl), Kt(e, "change", Xl));
  },
  // set value on mounted so it's after min/max for type="range"
  mounted(e, { value: t, modifiers: { trim: n, number: s } }) {
    const l = t ?? "", i = e[Nn];
    delete e[Nn], i !== void 0 && (e.type === "text" || e.type === "textarea") && e.value !== i ? e[qt](As(e.value, n, s)) : e.value = l;
  },
  beforeUpdate(e, { value: t, oldValue: n, modifiers: { lazy: s, trim: l, number: i } }, o) {
    if (e[qt] = ns(o), e.composing) return;
    const r = (i || e.type === "number") && !/^0\d/.test(e.value) ? Qs(e.value) : e.value, a = t ?? "";
    if (r === a)
      return;
    const v = e.getRootNode();
    (v instanceof Document || v instanceof ShadowRoot) && v.activeElement === e && e.type !== "range" && (s && t === n || l && e.value.trim() === a) || (e.value = a);
  }
}, du = {
  // #4096 array checkboxes need to be deep traversed
  deep: !0,
  created(e, t, n) {
    e[qt] = ns(n), Kt(e, "change", () => {
      const s = e._modelValue, l = pu(e), i = e.checked, o = e[qt];
      if (le(s)) {
        const r = gi(s, l), a = r !== -1;
        if (i && !a)
          o(s.concat(l));
        else if (!i && a) {
          const v = [...s];
          v.splice(r, 1), o(v);
        }
      } else if (en(s)) {
        const r = new Set(s);
        i ? r.add(l) : r.delete(l), o(r);
      } else
        o(Lo(e, i));
    });
  },
  // set initial checked on mount to wait for true-value/false-value
  mounted: Zl,
  beforeUpdate(e, t, n) {
    e[qt] = ns(n), Zl(e, t, n);
  }
};
function Zl(e, { value: t, oldValue: n }, s) {
  e._modelValue = t;
  let l;
  if (le(t))
    l = gi(t, s.props.value) > -1;
  else if (en(t))
    l = t.has(s.props.value);
  else {
    if (t === n) return;
    l = ln(t, Lo(e, !0));
  }
  e.checked !== l && (e.checked = l);
}
function pu(e) {
  return "_value" in e ? e._value : e.value;
}
function Lo(e, t) {
  const n = t ? "_trueValue" : "_falseValue";
  return n in e ? e[n] : t;
}
const hu = ["ctrl", "shift", "alt", "meta"], vu = {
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
  exact: (e, t) => hu.some((n) => e[`${n}Key`] && !t.includes(n))
}, ze = (e, t) => {
  if (!e) return e;
  const n = e._withMods || (e._withMods = {}), s = t.join(".");
  return n[s] || (n[s] = ((l, ...i) => {
    for (let o = 0; o < t.length; o++) {
      const r = vu[t[o]];
      if (r && r(l, t)) return;
    }
    return e(l, ...i);
  }));
}, mu = {
  esc: "escape",
  space: " ",
  up: "arrow-up",
  left: "arrow-left",
  right: "arrow-right",
  down: "arrow-down",
  delete: "backspace"
}, Hn = (e, t) => {
  const n = e._withKeys || (e._withKeys = {}), s = t.join("."), l = n[s];
  if (l) return l;
  const i = t.some((o) => o === "left" || o === "right");
  return n[s] = ((o) => {
    if (!("key" in o))
      return i ? e(o) : void 0;
    const r = jt(o.key);
    if (t.some(
      (a) => a === r || mu[a] === r
    ))
      return e(o);
  });
}, gu = /* @__PURE__ */ Te({ patchProp: au }, Ha);
let Ql;
function yu() {
  return Ql || (Ql = ba(gu));
}
const bu = ((...e) => {
  const t = yu().createApp(...e), { mount: n } = t;
  return t.mount = (s) => {
    const l = ku(s);
    if (!l) return;
    const i = t._component;
    !re(i) && !i.render && !i.template && (i.template = l.innerHTML), l.nodeType === 1 && (l.textContent = "");
    const o = n(l, !1, _u(l));
    return l instanceof Element && (l.removeAttribute("v-cloak"), l.setAttribute("data-v-app", "")), o;
  }, t;
});
function _u(e) {
  if (e instanceof SVGElement)
    return "svg";
  if (typeof MathMLElement == "function" && e instanceof MathMLElement)
    return "mathml";
}
function ku(e) {
  return Ce(e) ? document.querySelector(e) : e;
}
const ei = (e) => e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), wu = (e) => e.replace(
  /^([A-Z])|[\s-_]+(\w)/g,
  (t, n, s) => s ? s.toUpperCase() : n.toLowerCase()
), xu = (e) => {
  const t = wu(e);
  return t.charAt(0).toUpperCase() + t.slice(1);
}, Cu = (...e) => e.filter((t, n, s) => !!t && t.trim() !== "" && s.indexOf(t) === n).join(" ").trim();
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
const Su = ({ size: e, strokeWidth: t = 2, absoluteStrokeWidth: n, color: s, iconNode: l, name: i, class: o, ...r }, { slots: a }) => es(
  "svg",
  {
    ...Vn,
    width: e || Vn.width,
    height: e || Vn.height,
    stroke: s || Vn.stroke,
    "stroke-width": n ? Number(t) * 24 / Number(e) : t,
    class: Cu(
      "lucide",
      ...i ? [`lucide-${ei(xu(i))}-icon`, `lucide-${ei(i)}`] : ["lucide-icon"]
    ),
    ...r
  },
  [...l.map((v) => es(...v)), ...a.default ? [a.default()] : []]
);
const de = (e, t) => (n, { slots: s }) => es(
  Su,
  {
    ...n,
    iconNode: t,
    name: e
  },
  s
);
const $u = de("arrow-down-wide-narrow", [
  ["path", { d: "m3 16 4 4 4-4", key: "1co6wj" }],
  ["path", { d: "M7 20V4", key: "1yoxec" }],
  ["path", { d: "M11 4h10", key: "1w87gc" }],
  ["path", { d: "M11 8h7", key: "djye34" }],
  ["path", { d: "M11 12h4", key: "q8tih4" }]
]);
const Ls = de("arrow-right", [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "m12 5 7 7-7 7", key: "xquz4c" }]
]);
const Gs = de("arrow-up-right", [
  ["path", { d: "M7 7h10v10", key: "1tivn9" }],
  ["path", { d: "M7 17 17 7", key: "1vkiza" }]
]);
const Mu = de("building-2", [
  ["path", { d: "M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z", key: "1b4qmf" }],
  ["path", { d: "M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2", key: "i71pzd" }],
  ["path", { d: "M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2", key: "10jefs" }],
  ["path", { d: "M10 6h4", key: "1itunk" }],
  ["path", { d: "M10 10h4", key: "tcdvrf" }],
  ["path", { d: "M10 14h4", key: "kelpxr" }],
  ["path", { d: "M10 18h4", key: "1ulq68" }]
]);
const Po = de("check", [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]);
const Js = de("chevron-left", [
  ["path", { d: "m15 18-6-6 6-6", key: "1wnfg3" }]
]);
const ss = de("chevron-right", [
  ["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]
]);
const ti = de("eye-off", [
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
const Oo = de("file-box", [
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
const fl = de("folder-open", [
  [
    "path",
    {
      d: "m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2",
      key: "usdka0"
    }
  ]
]);
const Tu = de("folder-search", [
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
const Eu = de("folder", [
  [
    "path",
    {
      d: "M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z",
      key: "1kt360"
    }
  ]
]);
const Au = de("gallery-horizontal-end", [
  ["path", { d: "M2 7v10", key: "a2pl2d" }],
  ["path", { d: "M6 5v14", key: "1kq3d7" }],
  ["rect", { width: "12", height: "18", x: "10", y: "3", rx: "2", key: "13i7bc" }]
]);
const Lu = de("grid-3x3", [
  ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
  ["path", { d: "M3 9h18", key: "1pudct" }],
  ["path", { d: "M3 15h18", key: "5xshup" }],
  ["path", { d: "M9 3v18", key: "fh3hqa" }],
  ["path", { d: "M15 3v18", key: "14nvp0" }]
]);
const Pu = de("image-plus", [
  ["path", { d: "M16 5h6", key: "1vod17" }],
  ["path", { d: "M19 2v6", key: "4bpg5p" }],
  ["path", { d: "M21 11.5V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7.5", key: "1ue2ih" }],
  ["path", { d: "m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21", key: "1xmnt7" }],
  ["circle", { cx: "9", cy: "9", r: "2", key: "af1f0g" }]
]);
const Ou = de("languages", [
  ["path", { d: "m5 8 6 6", key: "1wu5hv" }],
  ["path", { d: "m4 14 6-6 2-3", key: "1k1g8d" }],
  ["path", { d: "M2 5h12", key: "or177f" }],
  ["path", { d: "M7 2h1", key: "1t2jsx" }],
  ["path", { d: "m22 22-5-10-5 10", key: "don7ne" }],
  ["path", { d: "M14 18h6", key: "1m8k6r" }]
]);
const Iu = de("layers", [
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
const ni = de("library-big", [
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
const si = de("loader-circle", [
  ["path", { d: "M21 12a9 9 0 1 1-6.219-8.56", key: "13zald" }]
]);
const Ru = de("maximize-2", [
  ["path", { d: "M15 3h6v6", key: "1q9fwt" }],
  ["path", { d: "m21 3-7 7", key: "1l2asr" }],
  ["path", { d: "m3 21 7-7", key: "tjx5ai" }],
  ["path", { d: "M9 21H3v-6", key: "wtvkvv" }]
]);
const ju = de("minimize-2", [
  ["path", { d: "m14 10 7-7", key: "oa77jy" }],
  ["path", { d: "M20 10h-6V4", key: "mjg0md" }],
  ["path", { d: "m3 21 7-7", key: "tjx5ai" }],
  ["path", { d: "M4 14h6v6", key: "rmj7iw" }]
]);
const Du = de("minus", [["path", { d: "M5 12h14", key: "1ays0h" }]]);
const Fu = de("pencil", [
  [
    "path",
    {
      d: "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",
      key: "1a8usu"
    }
  ],
  ["path", { d: "m15 5 4 4", key: "1mk7zo" }]
]);
const Ps = de("plus", [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "M12 5v14", key: "s699le" }]
]);
const Nu = de("refresh-cw", [
  ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
  ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
  ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
  ["path", { d: "M8 16H3v5", key: "1cv678" }]
]);
const Hu = de("rotate-ccw", [
  ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
  ["path", { d: "M3 3v5h5", key: "1xhq8a" }]
]);
const Vu = de("scan", [
  ["path", { d: "M3 7V5a2 2 0 0 1 2-2h2", key: "aa7l1z" }],
  ["path", { d: "M17 3h2a2 2 0 0 1 2 2v2", key: "4qcy5o" }],
  ["path", { d: "M21 17v2a2 2 0 0 1-2 2h-2", key: "6vwrx8" }],
  ["path", { d: "M7 21H5a2 2 0 0 1-2-2v-2", key: "ioqczr" }]
]);
const Bu = de("search", [
  ["path", { d: "m21 21-4.34-4.34", key: "14j7rj" }],
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }]
]);
const Uu = de("settings-2", [
  ["path", { d: "M14 17H5", key: "gfn3mx" }],
  ["path", { d: "M19 7h-9", key: "6i9tg" }],
  ["circle", { cx: "17", cy: "17", r: "3", key: "18b49y" }],
  ["circle", { cx: "7", cy: "7", r: "3", key: "dfmy0x" }]
]);
const Ku = de("sliders-horizontal", [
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
const Io = de("square", [
  ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }]
]);
const Ro = de("terminal", [
  ["path", { d: "M12 19h8", key: "baeox8" }],
  ["path", { d: "m4 17 6-6-6-6", key: "1yngyt" }]
]);
const Wu = de("undo-2", [
  ["path", { d: "M9 14 4 9l5-5", key: "102s5s" }],
  ["path", { d: "M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11", key: "f3b9sd" }]
]);
const qu = de("volume-2", [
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
const zu = de("volume-x", [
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
const Rt = de("x", [
  ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
  ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
]);
const Gu = de("zoom-in", [
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }],
  ["line", { x1: "21", x2: "16.65", y1: "21", y2: "16.65", key: "13gj7c" }],
  ["line", { x1: "11", x2: "11", y1: "8", y2: "14", key: "1vmskp" }],
  ["line", { x1: "8", x2: "14", y1: "11", y2: "11", key: "durymu" }]
]);
const Ju = de("zoom-out", [
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }],
  ["line", { x1: "21", x2: "16.65", y1: "21", y2: "16.65", key: "13gj7c" }],
  ["line", { x1: "8", x2: "14", y1: "11", y2: "11", key: "durymu" }]
]), Yu = { class: "firm" }, Xu = ["src"], Zu = { class: "monogram" }, Qu = ["src"], ec = { class: "row" }, tc = {
  key: 0,
  class: "tag firmKind"
}, nc = { key: 0 }, sc = { key: 1 }, lc = { class: "tools" }, ic = ["href"], oc = ["href"], rc = { class: "row" }, ac = { class: "row" }, uc = ["src"], cc = ["value"], fc = ["value"], dc = { class: "row" }, pc = { role: "alert" }, hc = ["disabled"], vc = /* @__PURE__ */ on({
  __name: "Studio",
  props: {
    firm: {},
    title: {},
    background: {}
  },
  setup(e) {
    const t = e, n = /* @__PURE__ */ J(), s = /* @__PURE__ */ J(!1), l = /* @__PURE__ */ J(""), i = /* @__PURE__ */ J(""), o = { company: "公司", circle: "社团", person: "个人", unknown: "未分类" }, r = { dlsite: "DLsite 全部作品", steam: "Steam 开发者页", itch: "itch.io", official: "官网", twitter: "X / Twitter", website: "官网", youtube: "YouTube", pixiv: "Pixiv", ci_en: "Ci-en" }, a = Se(() => o[t.firm.type || ""] || ""), v = Se(() => Object.entries(t.firm.links || {}).filter(([, L]) => /^https?:\/\//i.test(L))), p = Se(() => t.firm.logo ? "data:image/png;base64," + t.firm.logo : ""), m = Se(() => t.firm.aliases?.filter((L) => L !== t.title).join("  ·  "));
    function k() {
      const L = n.value.querySelector("form");
      L.reset(), L.elements.namedItem("desc").value = t.firm.desc || "", L.elements.namedItem("homepage").value = t.firm.homepage || "", i.value = p.value, l.value = "", n.value.showModal();
    }
    async function O(L) {
      const F = L.target.files?.[0];
      if (!F) return;
      if (F.size > 2 * 1024 * 1024) {
        l.value = "图片不能超过 2 MB";
        return;
      }
      const X = new FileReader();
      X.onload = () => {
        i.value = String(X.result), l.value = "";
      }, X.readAsDataURL(F);
    }
    async function S(L) {
      const F = new FormData(L.target), X = { desc: F.get("desc"), homepage: F.get("homepage") };
      i.value !== p.value && (X.logo = i.value.split(",")[1] || ""), s.value = !0;
      try {
        const { id: D, revision: K } = t.firm, E = await fetch("/api/studio", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: D, expected: K, patch: X }) });
        if (!E.ok) throw Error((await E.json()).error);
        location.reload();
      } catch (D) {
        l.value = String(D), s.value = !1;
      }
    }
    return (L, F) => (M(), A(fe, null, [
      c("section", Yu, [
        e.background ? (M(), A("img", {
          key: 0,
          class: "firmBackdrop",
          src: e.background,
          alt: ""
        }, null, 8, Xu)) : se("", !0),
        c("div", Zu, [
          p.value ? (M(), A("img", {
            key: 0,
            src: p.value,
            alt: ""
          }, null, 8, Qu)) : (M(), A(fe, { key: 1 }, [
            ae(B(e.title.slice(0, 1)), 1)
          ], 64))
        ]),
        c("div", null, [
          c("div", ec, [
            c("span", null, [
              F[2] || (F[2] = c("a", { href: "#/studios" }, "← 全部厂商", -1)),
              a.value ? (M(), A("span", tc, B(a.value), 1)) : se("", !0)
            ]),
            e.firm.revision ? (M(), A("button", {
              key: 0,
              class: "editFirm",
              onClick: k
            }, [
              Z(ee(Fu), { size: 14 }),
              F[3] || (F[3] = ae(" 编辑资料", -1))
            ])) : se("", !0)
          ]),
          m.value ? (M(), A("small", nc, B(m.value), 1)) : se("", !0),
          e.firm.desc ? (M(), A("p", sc, B(e.firm.desc), 1)) : se("", !0),
          c("div", lc, [
            /^https?:\/\//i.test(e.firm.homepage || "") ? (M(), A("a", {
              key: 0,
              href: e.firm.homepage,
              target: "_blank",
              rel: "noreferrer"
            }, [
              F[4] || (F[4] = ae("官网 ", -1)),
              Z(ee(Gs), { size: 14 })
            ], 8, ic)) : se("", !0),
            (M(!0), A(fe, null, Ge(v.value.filter(([, X]) => X !== e.firm.homepage), ([X, D]) => (M(), A("a", {
              key: X,
              href: D,
              target: "_blank",
              rel: "noreferrer"
            }, [
              ae(B(r[X] || X) + " ", 1),
              Z(ee(Gs), { size: 14 })
            ], 8, oc))), 128))
          ])
        ])
      ]),
      c("dialog", {
        ref_key: "edit",
        ref: n,
        class: "firmEditor"
      }, [
        c("form", {
          onSubmit: ze(S, ["prevent"])
        }, [
          c("div", rc, [
            c("h2", null, B(e.title), 1),
            c("button", {
              type: "button",
              "aria-label": "关闭",
              onClick: F[0] || (F[0] = (X) => n.value?.close())
            }, [
              Z(ee(Rt))
            ])
          ]),
          c("div", ac, [
            i.value ? (M(), A("img", {
              key: 0,
              src: i.value,
              alt: "标志预览"
            }, null, 8, uc)) : se("", !0),
            c("label", null, [
              F[5] || (F[5] = ae("厂商标志", -1)),
              c("input", {
                type: "file",
                accept: "image/png,image/jpeg,image/webp",
                onChange: O
              }, null, 32)
            ]),
            i.value ? (M(), A("button", {
              key: 1,
              type: "button",
              onClick: F[1] || (F[1] = (X) => i.value = "")
            }, "移除")) : se("", !0)
          ]),
          c("label", null, [
            F[6] || (F[6] = ae("厂商简介", -1)),
            c("textarea", {
              name: "desc",
              rows: "6",
              maxlength: "4000",
              value: e.firm.desc
            }, null, 8, cc)
          ]),
          c("label", null, [
            F[7] || (F[7] = ae("官网", -1)),
            c("input", {
              type: "url",
              name: "homepage",
              value: e.firm.homepage,
              placeholder: "https://"
            }, null, 8, fc)
          ]),
          c("div", dc, [
            c("output", pc, B(l.value), 1),
            c("button", {
              class: "accent",
              disabled: s.value
            }, "保存资料", 8, hc)
          ])
        ], 32)
      ], 512)
    ], 64));
  }
}), mc = ["src"], gc = ["src", "alt"], yc = {
  key: 2,
  class: "immersivePlaceholder"
}, bc = ["inert"], _c = { class: "immersiveActions" }, kc = ["aria-label", "title", "aria-pressed"], wc = ["inert", "disabled"], xc = ["inert", "disabled"], Cc = ["inert"], Sc = { key: 0 }, $c = ["inert"], Mc = ["disabled"], Tc = ["disabled"], Ec = ["inert"], Ac = {
  class: "immersiveProgress",
  "aria-hidden": "true"
}, Lc = /* @__PURE__ */ on({
  __name: "Shelf",
  props: {
    items: {},
    original: { type: Boolean }
  },
  setup(e, { expose: t }) {
    const n = e, s = /* @__PURE__ */ J(), l = /* @__PURE__ */ J(0), i = /* @__PURE__ */ J(1), o = /* @__PURE__ */ J(!1), r = /* @__PURE__ */ J(!1), a = /* @__PURE__ */ J(!1), v = /* @__PURE__ */ J("1600px"), p = /* @__PURE__ */ J(!0), m = /* @__PURE__ */ J(!1), k = /* @__PURE__ */ J(localStorage.getItem("gamevault-immersive-muted") === "true"), O = Se(() => n.items[l.value]), S = (V) => n.original && V.original || V.title, L = Se(() => {
      if (!O.value) return "";
      const V = O.value.original;
      return V && V !== S(O.value) ? V : O.value.dev || "";
    }), F = (V) => V.art || V.cover || "", X = (V) => String(V).padStart(2, "0"), D = Se(() => i.value > 0 ? "immersive-next" : "immersive-prev");
    let K, E = null, z = !1, j = 0;
    const U = globalThis;
    function H() {
      m.value || (p.value = !0, clearTimeout(K), K = setTimeout(() => {
        p.value = !1;
      }, 3200));
    }
    function I() {
      m.value = p.value, p.value = !m.value, m.value ? clearTimeout(K) : H();
    }
    function W() {
      if (k.value || document.hidden) return null;
      try {
        const V = U.__gvAudio;
        (!V || V.state === "closed") && (U.__gvAudio = new AudioContext());
        const q = U.__gvAudio;
        return q.state === "suspended" && q.resume(), q;
      } catch {
        return null;
      }
    }
    function N(V, q, Y, x = 0) {
      const G = W();
      if (!G) return;
      const _ = G.currentTime + x, u = G.createOscillator(), d = G.createGain();
      u.type = "sine", u.frequency.setValueAtTime(V, _), d.gain.setValueAtTime(1e-4, _), d.gain.exponentialRampToValueAtTime(Y, _ + 0.018), d.gain.exponentialRampToValueAtTime(1e-4, _ + q), u.connect(d).connect(G.destination), u.start(_), u.stop(_ + q + 0.02);
    }
    function P() {
      const V = W();
      if (!V) return;
      const q = Math.floor(V.sampleRate * 0.16), Y = V.createBuffer(1, q, V.sampleRate), x = Y.getChannelData(0);
      for (let b = 0; b < q; b++) x[b] = (Math.random() * 2 - 1) * (1 - b / q);
      const G = V.createBufferSource(), _ = V.createBiquadFilter(), u = V.createGain(), d = V.currentTime;
      G.buffer = Y, _.type = "bandpass", _.Q.value = 0.7, _.frequency.setValueAtTime(i.value > 0 ? 520 : 760, d), _.frequency.exponentialRampToValueAtTime(i.value > 0 ? 920 : 420, d + 0.15), u.gain.setValueAtTime(1e-4, d), u.gain.exponentialRampToValueAtTime(0.018, d + 0.025), u.gain.exponentialRampToValueAtTime(1e-4, d + 0.16), G.connect(_).connect(u).connect(V.destination), G.start(d), N(i.value > 0 ? 196 : 174, 0.13, 0.012, 0.025);
    }
    function Q() {
      k.value = !k.value, localStorage.setItem("gamevault-immersive-muted", String(k.value)), k.value || N(330, 0.16, 0.018), H();
    }
    function ce(V) {
      if (!O.value || V.getAttribute("src") !== F(O.value)) return;
      const q = V.naturalWidth / V.naturalHeight, Y = innerWidth / innerHeight;
      r.value = V.naturalWidth >= 1280 && V.naturalHeight >= 720 && q > 1.35 && q < 2.25 && Math.abs(q - Y) < 0.55, r.value || (v.value = V.naturalWidth < 1100 ? Math.round(Math.min(1080, Math.max(700, V.naturalWidth * 1.85))) + "px" : "1600px"), a.value = !1, o.value = !0;
    }
    function ke(V) {
      !O.value || V.getAttribute("src") !== F(O.value) || (a.value = !0, r.value = !1, o.value = !0);
    }
    function ie(V) {
      const q = Math.min(n.items.length - 1, Math.max(0, l.value + V));
      q !== l.value && (i.value = V > 0 ? 1 : -1, o.value = !1, a.value = !1, l.value = q, P(), H());
    }
    function ue(V) {
      V.button === 0 && (E = { x: V.clientX, y: V.clientY }), H();
    }
    function ne(V) {
      if (!E) return;
      const q = V.clientX - E.x, Y = V.clientY - E.y;
      z = Math.abs(q) > 55 && Math.abs(q) > Math.abs(Y), z && ie(q < 0 ? 1 : -1), E = null;
    }
    function xe() {
      if (z) {
        z = !1;
        return;
      }
      I();
    }
    function Ee(V) {
      const q = Math.abs(V.deltaX) > Math.abs(V.deltaY) ? V.deltaX : V.deltaY;
      Math.abs(q) < 3 || performance.now() - j < 380 || (j = performance.now(), ie(q > 0 ? 1 : -1), H());
    }
    function Pe() {
      O.value && (location.hash = O.value.url);
    }
    function $e(V) {
      const q = V.key.toLowerCase();
      if (q === "h") {
        V.preventDefault(), I();
        return;
      }
      if (q === "m") {
        V.preventDefault(), Q();
        return;
      }
      if (V.key === "Enter" && !V.target.closest("button")) {
        V.preventDefault(), Pe();
        return;
      }
      H();
    }
    async function Ke() {
      l.value = 0, i.value = 1, o.value = !1, a.value = !1, m.value = !1, p.value = !0, s.value?.showModal(), s.value?.focus({ preventScroll: !0 }), await nn();
      const V = s.value?.querySelector(".immersiveArt");
      V?.complete && V.naturalWidth && ce(V), H(), N(220, 0.24, 0.012), N(330, 0.28, 9e-3, 0.055);
    }
    function Fe() {
      clearTimeout(K), m.value = !1, p.value = !0;
      const V = U.__gvAudio;
      V?.state === "running" && V.suspend();
    }
    return gn(() => n.items, () => {
      l.value = 0, s.value?.close();
    }), gn(l, async () => {
      await nn(), requestAnimationFrame(() => {
        (!O.value || !F(O.value)) && (o.value = !0);
      });
    }), al(() => {
      clearTimeout(K);
      const V = U.__gvAudio;
      V?.state === "running" && V.suspend();
    }), t({ open: Ke }), (V, q) => (M(), A("dialog", {
      class: Be(["shelf immersive", { interfaceHidden: !p.value, full: r.value, contain: !r.value }]),
      ref_key: "dialog",
      ref: s,
      tabindex: "-1",
      style: Mt({ "--contain-width": v.value }),
      "aria-label": "全屏浏览",
      onWheel: ze(Ee, ["prevent"]),
      onKeydown: [
        q[7] || (q[7] = Hn(ze((Y) => ie(-1), ["prevent"]), ["left"])),
        q[8] || (q[8] = Hn(ze((Y) => ie(1), ["prevent"]), ["right"])),
        q[9] || (q[9] = Hn(ze((Y) => ie(-e.items.length), ["prevent"]), ["home"])),
        q[10] || (q[10] = Hn(ze((Y) => ie(e.items.length), ["prevent"]), ["end"])),
        $e
      ],
      onPointermove: H,
      onPointerdown: ue,
      onPointerup: ne,
      onPointercancel: q[11] || (q[11] = (Y) => /* @__PURE__ */ Oe(E) ? E.value = null : E = null),
      onClose: Fe
    }, [
      O.value ? (M(), A(fe, { key: 0 }, [
        c("div", {
          class: "immersiveWorld",
          onClick: xe
        }, [
          Z(Fl, { name: D.value }, {
            default: Vs(() => [
              (M(), A("div", {
                class: "immersiveScene",
                key: O.value.url
              }, [
                F(O.value) && !a.value ? (M(), A("img", {
                  key: 0,
                  class: "immersiveHaze",
                  src: F(O.value),
                  alt: "",
                  "aria-hidden": "true"
                }, null, 8, mc)) : se("", !0),
                F(O.value) && !a.value ? (M(), A("img", {
                  key: 1,
                  class: Be(["immersiveArt", { loaded: o.value }]),
                  src: F(O.value),
                  alt: S(O.value),
                  draggable: "false",
                  onLoad: q[0] || (q[0] = (Y) => ce(Y.target)),
                  onError: q[1] || (q[1] = (Y) => ke(Y.target))
                }, null, 42, gc)) : (M(), A("div", yc, B(S(O.value)), 1))
              ]))
            ]),
            _: 1
          }, 8, ["name"])
        ]),
        q[17] || (q[17] = c("div", {
          class: "immersiveShade",
          "aria-hidden": "true"
        }, null, -1)),
        q[18] || (q[18] = c("div", {
          class: "immersiveGrain",
          "aria-hidden": "true"
        }, null, -1)),
        c("header", {
          class: "immersiveTop chrome",
          inert: !p.value
        }, [
          c("div", _c, [
            c("button", {
              class: "soundButton",
              "aria-label": k.value ? "开启音效" : "静音",
              title: k.value ? "开启音效 · M" : "静音 · M",
              "aria-pressed": k.value,
              onClick: ze(Q, ["stop"])
            }, [
              k.value ? (M(), mt(ee(zu), { key: 0 })) : (M(), mt(ee(qu), { key: 1 }))
            ], 8, kc),
            c("button", {
              class: "exitImmersive",
              "aria-label": "返回收藏",
              title: "返回收藏 · Esc",
              onClick: q[2] || (q[2] = (Y) => s.value?.close())
            }, [
              q[12] || (q[12] = ae("返回收藏", -1)),
              Z(ee(Rt))
            ])
          ])
        ], 8, bc),
        c("button", {
          class: "edgeStep previous chrome",
          inert: !p.value,
          "aria-label": "上一部",
          disabled: !l.value,
          onClick: q[3] || (q[3] = ze((Y) => ie(-1), ["stop"]))
        }, [
          Z(ee(Js))
        ], 8, wc),
        c("button", {
          class: "edgeStep next chrome",
          inert: !p.value,
          "aria-label": "下一部",
          disabled: l.value === e.items.length - 1,
          onClick: q[4] || (q[4] = ze((Y) => ie(1), ["stop"]))
        }, [
          Z(ee(ss))
        ], 8, xc),
        Z(Fl, {
          name: D.value,
          mode: "out-in"
        }, {
          default: Vs(() => [
            (M(), A("section", {
              class: "immersiveCaption chrome",
              key: O.value.url,
              inert: !p.value,
              "aria-live": "polite"
            }, [
              c("h1", null, B(S(O.value)), 1),
              L.value ? (M(), A("p", Sc, B(L.value), 1)) : se("", !0),
              c("button", {
                class: "enterWork",
                onClick: Pe
              }, [
                q[13] || (q[13] = c("i", null, null, -1)),
                q[14] || (q[14] = c("span", null, "查看详情", -1)),
                Z(ee(Gs))
              ])
            ], 8, Cc))
          ]),
          _: 1
        }, 8, ["name"]),
        c("aside", {
          class: "immersiveChapter chrome",
          inert: !p.value
        }, [
          c("div", null, [
            c("strong", null, B(X(l.value + 1)), 1),
            c("span", null, "/ " + B(X(e.items.length)), 1)
          ]),
          c("footer", null, [
            c("button", {
              "aria-label": "上一部",
              disabled: !l.value,
              onClick: q[5] || (q[5] = (Y) => ie(-1))
            }, [
              Z(ee(Js))
            ], 8, Mc),
            c("button", {
              "aria-label": "下一部",
              disabled: l.value === e.items.length - 1,
              onClick: q[6] || (q[6] = (Y) => ie(1))
            }, [
              Z(ee(ss))
            ], 8, Tc)
          ])
        ], 8, $c),
        c("footer", {
          class: "immersiveFooter chrome",
          inert: !p.value
        }, [
          q[15] || (q[15] = c("span", { class: "gestureHint" }, "拖曳或方向键切换", -1)),
          c("div", Ac, [
            c("i", {
              style: Mt({ width: (l.value + 1) / e.items.length * 100 + "%" })
            }, null, 4)
          ]),
          q[16] || (q[16] = c("div", { class: "immersiveHints" }, [
            c("span", null, [
              c("kbd", null, "H"),
              ae("隐藏界面")
            ]),
            c("span", null, [
              c("kbd", null, "M"),
              ae("静音")
            ]),
            c("span", null, [
              c("kbd", null, "Esc"),
              ae("返回")
            ])
          ], -1))
        ], 8, Ec)
      ], 64)) : se("", !0)
    ], 38));
  }
}), Pc = { class: "viewerTop" }, Oc = { "aria-live": "polite" }, Ic = ["disabled"], Rc = { key: 1 }, jc = ["disabled"], Dc = { class: "viewerBody" }, Fc = { key: 0 }, Nc = ["src", "alt"], Hc = ["aria-current", "onClick"], Vc = ["src", "alt"], Bc = /* @__PURE__ */ on({
  __name: "Viewer",
  setup(e, { expose: t }) {
    const n = /* @__PURE__ */ J(), s = /* @__PURE__ */ J(), l = /* @__PURE__ */ J(), i = /* @__PURE__ */ J(), o = /* @__PURE__ */ Xt([]), r = /* @__PURE__ */ J(0), a = /* @__PURE__ */ J(""), v = /* @__PURE__ */ J(!1), p = Se(() => o.value[r.value]), m = /* @__PURE__ */ J(1), k = /* @__PURE__ */ J(0), O = /* @__PURE__ */ J(0);
    let S, L;
    function F() {
      m.value = 1, k.value = 0, O.value = 0, L = void 0;
    }
    function X(I, W) {
      const N = l.value, P = s.value;
      if (!N || !P) return;
      const Q = (ce, ke) => Math.sign(ce) * Math.min(Math.abs(ce), Math.max(0, ke / 2));
      k.value = Q(I, N.clientWidth * m.value - P.clientWidth), O.value = Q(W, N.clientHeight * m.value - P.clientHeight);
    }
    function D(I, W) {
      if (!l.value?.naturalWidth || !s.value) return;
      const N = s.value.getBoundingClientRect(), P = W ? W.clientX - N.left - N.width / 2 : 0, Q = W ? W.clientY - N.top - N.height / 2 : 0, ce = m.value;
      m.value = Math.max(1, Math.min(5, ce + I)), X(P + (k.value - P) * m.value / ce, Q + (O.value - Q) * m.value / ce);
    }
    function K(I) {
      I.button || m.value === 1 || (s.value?.setPointerCapture(I.pointerId), L = { id: I.pointerId, x: I.clientX - k.value, y: I.clientY - O.value });
    }
    function E() {
      L = void 0;
    }
    function z(I) {
      L?.id === I.pointerId && X(I.clientX - L.x, I.clientY - L.y);
    }
    async function j(I) {
      o.value.length && (r.value = (I + o.value.length) % o.value.length, F(), v.value = !1, S(r.value), await nn(), i.value?.children[r.value]?.scrollIntoView({ block: "nearest", inline: "nearest" }));
    }
    function U(I, W, N, P) {
      a.value = I, o.value = W, S = P, j(N), n.value?.showModal();
    }
    function H(I) {
      if (I.key === "ArrowLeft") j(r.value - 1);
      else if (I.key === "ArrowRight") j(r.value + 1);
      else if (I.key === "+" || I.key === "=") D(0.5);
      else if (I.key === "-") D(-0.5);
      else if (I.key === "0") F();
      else return;
      I.preventDefault();
    }
    return t({ open: U }), (I, W) => (M(), A("dialog", {
      id: "zoom",
      ref_key: "dialog",
      ref: n,
      "aria-label": "作品画廊",
      onKeydown: ze(H, ["stop"]),
      onClose: W[8] || (W[8] = (N) => o.value = [])
    }, [
      c("div", Pc, [
        c("strong", null, B(a.value), 1),
        c("small", Oc, B(p.value?.label) + "　" + B(r.value + 1) + " / " + B(o.value.length), 1),
        c("button", {
          "aria-label": "缩小",
          disabled: m.value === 1,
          onClick: W[0] || (W[0] = (N) => D(-0.5))
        }, [
          Z(ee(Ju))
        ], 8, Ic),
        c("button", {
          "aria-label": "还原大小",
          title: "还原大小 (0)",
          onClick: F
        }, [
          m.value === 1 ? (M(), mt(ee(Vu), { key: 0 })) : (M(), A("span", Rc, B(m.value) + "×", 1))
        ]),
        c("button", {
          "aria-label": "放大",
          disabled: m.value === 5,
          onClick: W[1] || (W[1] = (N) => D(0.5))
        }, [
          Z(ee(Gu))
        ], 8, jc),
        c("button", {
          "aria-label": "关闭大图",
          autofocus: "",
          onClick: W[2] || (W[2] = (N) => n.value?.close())
        }, [
          Z(ee(Rt))
        ])
      ]),
      c("div", Dc, [
        o.value.length > 1 ? (M(), A("button", {
          key: 0,
          "aria-label": "上一张",
          onClick: W[3] || (W[3] = (N) => j(r.value - 1))
        }, [
          Z(ee(Js))
        ])) : se("", !0),
        c("div", {
          ref_key: "stage",
          ref: s,
          class: Be(["stage", { magnified: m.value > 1 }]),
          onWheel: W[5] || (W[5] = ze((N) => D(N.deltaY < 0 ? 0.5 : -0.5, N), ["prevent"])),
          onDblclick: W[6] || (W[6] = (N) => m.value === 1 ? D(1, N) : F()),
          onPointerdown: K,
          onPointermove: z,
          onLostpointercapture: E
        }, [
          v.value ? (M(), A("p", Fc, "图片无法加载")) : p.value ? (M(), A("img", {
            ref_key: "image",
            ref: l,
            key: p.value.url,
            src: p.value.url,
            alt: p.value.label,
            draggable: "false",
            style: Mt({ transform: "translate(" + k.value + "px," + O.value + "px) scale(" + m.value + ")" }),
            onError: W[4] || (W[4] = (N) => v.value = !0)
          }, null, 44, Nc)) : se("", !0)
        ], 34),
        o.value.length > 1 ? (M(), A("button", {
          key: 1,
          "aria-label": "下一张",
          onClick: W[7] || (W[7] = (N) => j(r.value + 1))
        }, [
          Z(ee(ss))
        ])) : se("", !0)
      ]),
      o.value.length > 1 ? (M(), A("div", {
        key: 0,
        class: "viewerFilm",
        ref_key: "film",
        ref: i
      }, [
        (M(!0), A(fe, null, Ge(o.value, (N, P) => (M(), A("button", {
          key: P,
          "aria-current": r.value === P,
          onClick: (Q) => j(P)
        }, [
          c("img", {
            src: N.thumb,
            alt: N.label,
            loading: "lazy"
          }, null, 8, Vc)
        ], 8, Hc))), 128))
      ], 512)) : se("", !0)
    ], 544));
  }
}), Uc = { class: "impHead" }, Kc = { key: 0 }, Wc = { key: 1 }, qc = { key: 2 }, zc = { key: 3 }, Gc = { key: 4 }, Jc = { key: 5 }, Yc = ["disabled"], Xc = { class: "impBody" }, Zc = { class: "impChoices" }, Qc = { class: "impIcon" }, ef = { class: "impIcon" }, tf = { class: "impIcon" }, nf = {
  key: 0,
  class: "impError",
  role: "alert"
}, sf = { class: "impProgress" }, lf = { class: "impProgressTop" }, of = { class: "impBar" }, rf = {
  key: 0,
  class: "impCurrentName"
}, af = { class: "impRows" }, uf = { class: "impRowMain" }, cf = {
  key: 0,
  class: "impBadge"
}, ff = {
  key: 1,
  class: "impBadge warn"
}, df = { class: "impSummary" }, pf = { key: 0 }, hf = { key: 1 }, vf = {
  key: 2,
  class: "impCheck"
}, mf = { class: "impRows" }, gf = ["onUpdate:modelValue", "aria-label"], yf = { class: "impRowMain" }, bf = { class: "impPath" }, _f = {
  key: 0,
  class: "impError"
}, kf = { class: "impFoot" }, wf = ["disabled"], xf = ["disabled"], Cf = { class: "impProgress" }, Sf = { class: "impProgressTop" }, $f = { class: "impBar" }, Mf = { class: "impGameMeta" }, Tf = { class: "impForm" }, Ef = { class: "impCover" }, Af = { class: "impPreview" }, Lf = ["src"], Pf = { class: "impFields" }, Of = { class: "wide" }, If = { class: "wide" }, Rf = {
  key: 0,
  class: "impError",
  role: "alert"
}, jf = { class: "impFoot" }, Df = ["disabled"], Ff = ["disabled"], Nf = ["disabled"], Hf = { class: "impProgress" }, Vf = { class: "impProgressTop" }, Bf = { class: "impBar" }, Uf = { class: "impLead" }, Kf = { class: "impDone" }, Wf = { class: "impDoneIcon" }, qf = { key: 0 }, zf = { key: 1 }, Gf = /* @__PURE__ */ on({
  __name: "ImportFlow",
  props: {
    desktop: { type: Boolean }
  },
  setup(e, { expose: t }) {
    const n = e, s = /* @__PURE__ */ J(), l = /* @__PURE__ */ J(), i = /* @__PURE__ */ J("choose"), o = /* @__PURE__ */ J("batch"), r = /* @__PURE__ */ J(""), a = /* @__PURE__ */ J([]), v = /* @__PURE__ */ J(0), p = /* @__PURE__ */ J(""), m = /* @__PURE__ */ J(""), k = /* @__PURE__ */ J(!1), O = /* @__PURE__ */ J(0), S = /* @__PURE__ */ J(0), L = /* @__PURE__ */ J(0), F = /* @__PURE__ */ J(!1), X = /* @__PURE__ */ J(""), D = /* @__PURE__ */ J(0), K = /* @__PURE__ */ J(0), E = /* @__PURE__ */ J("");
    let z = 0;
    const j = /* @__PURE__ */ cs({ title_cn: "", title_jp: "", dev: "", release: "", genres: "", desc: "" }), U = /* @__PURE__ */ J(null), H = Se(() => a.value.filter((y) => y.state === "ready")), I = Se(() => a.value.filter((y) => y.state === "ready" && y.included)), W = Se(() => a.value.filter((y) => y.state === "ready" && y.included)), N = Se(() => W.value[D.value]), P = Se(() => a.value.filter((y) => y.state === "existing").length), Q = Se(() => a.value.filter((y) => y.state === "error").length), ce = Se(() => a.value.length ? Math.round(v.value / a.value.length * 100) : 0), ke = Se(() => I.value.length ? Math.round(K.value / I.value.length * 100) : 0);
    function ie() {
      z++, i.value = "choose", o.value = "batch", r.value = "", a.value = [], v.value = 0, p.value = "", m.value = "", k.value = !1, O.value = 0, S.value = 0, L.value = 0, F.value = !1, X.value = "", D.value = 0, K.value = 0, E.value = "", d();
    }
    function ue() {
      ie(), s.value?.showModal(), s.value.scrollTop = 0;
    }
    async function ne(y, h) {
      const C = await fetch("/api/import/" + y, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(h) }), R = await C.json().catch(() => ({ error: "请求失败" }));
      if (!C.ok) throw Error(R.error || "请求失败");
      return R;
    }
    const xe = (y) => [...new Set(y.split(/[\n,，、]/).map((h) => h.trim()).filter(Boolean))];
    async function Ee(y) {
      if (n.desktop) {
        m.value = "";
        try {
          const h = await ne("pick", { mode: y });
          if (!h.path) return;
          if (y === "root") {
            const C = await ne("scan", { folder: h.path });
            if (!C.items.length) {
              m.value = C.skipped ? "没有发现可以导入的游戏文件夹。" : "这个目录里没有子文件夹，可以改用「单个游戏」直接选择。";
              return;
            }
            o.value = "batch", r.value = C.root, a.value = C.items.map((R) => ({
              path: R.path,
              folder: R.folder,
              name: R.name,
              title_cn: R.title_cn,
              title_jp: R.title_jp,
              exe: "",
              exe_name: "",
              size_mb: 0,
              id: R.id,
              registered: R.registered,
              state: R.registered ? "existing" : "pending",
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
          await Pe();
        } catch (h) {
          m.value = h.message || String(h);
        }
      }
    }
    async function Pe() {
      i.value = "probing", v.value = 0, p.value = "", m.value = "";
      const y = ++z, h = a.value;
      for (let C = 0; C < h.length; C++) {
        if (y !== z) return;
        const R = h[C];
        if (R.state === "existing") {
          v.value = C + 1;
          continue;
        }
        p.value = R.name || R.path;
        try {
          const te = await ne("probe", { path: R.path });
          if (y !== z) return;
          Object.assign(R, te), R.state = te.registered ? "existing" : "ready", R.included = !te.registered && (!!te.exe || o.value === "single");
        } catch (te) {
          if (y !== z) return;
          R.state = "error", R.error = te.message, R.included = !1;
        }
        v.value = C + 1;
      }
      y === z && (p.value = "", o.value === "single" && h[0]?.state === "ready" ? Fe() : i.value = "detected");
    }
    function $e() {
      z++, i.value = "choose", a.value = [], v.value = 0, p.value = "";
    }
    function Ke(y) {
      H.value.forEach((h) => h.included = y);
    }
    function Fe() {
      W.value.length && (D.value = 0, V(), E.value = "", i.value = "review");
    }
    function V() {
      const y = N.value;
      y && (j.title_cn = y.title_cn || y.name, j.title_jp = y.title_jp || "", j.dev = "", j.release = "", j.genres = "", j.desc = "", E.value = "", d());
    }
    function q() {
      if (D.value + 1 >= W.value.length) {
        i.value = "done";
        return;
      }
      D.value++, V();
    }
    function Y() {
      k.value || (S.value++, q());
    }
    function x() {
      const y = { title_cn: j.title_cn.trim() };
      j.title_jp.trim() && (y.title_jp = j.title_jp.trim()), j.dev.trim() && (y.dev = j.dev.trim()), j.release.trim() && (y.release = j.release.trim()), j.desc.trim() && (y.desc = j.desc.trim());
      const h = xe(j.genres);
      return h.length && (y.genres = h), y;
    }
    async function G() {
      const y = N.value;
      if (!(!y || k.value)) {
        if (!j.title_cn.trim()) {
          E.value = "请填写收藏标题";
          return;
        }
        k.value = !0, E.value = "";
        try {
          const h = await ne("confirm", {
            path: y.path,
            root: o.value === "batch" ? r.value : void 0,
            patch: x(),
            cover: U.value?.base64 || null
          });
          O.value++, F.value = !0, X.value = h.id, k.value = !1, q();
        } catch (h) {
          E.value = h.message || "导入失败", k.value = !1;
        }
      }
    }
    async function _() {
      const y = I.value;
      if (!y.length) return;
      i.value = "importing", K.value = 0, E.value = "", k.value = !0;
      let h = "";
      for (const C of y) {
        try {
          const R = await ne("confirm", { path: C.path, root: o.value === "batch" ? r.value : void 0, patch: {} });
          O.value++, F.value = !0, h || (h = R.id);
        } catch {
          L.value++;
        }
        K.value++;
      }
      k.value = !1, X.value = h, i.value = "done";
    }
    function u(y) {
      const h = y.target, C = h.files?.[0];
      if (!C) return;
      if (C.size > 8 * 1024 * 1024) {
        E.value = "封面请小于 8 MB", h.value = "";
        return;
      }
      if (!/^image\/(png|jpeg|webp)$/.test(C.type)) {
        E.value = "请选择 PNG、JPEG 或 WebP 图片", h.value = "";
        return;
      }
      const R = new FileReader();
      R.onerror = () => {
        E.value = "读取封面失败";
      }, R.onload = () => {
        const te = String(R.result);
        U.value = { base64: te.split(",")[1], url: te, name: C.name }, E.value = "";
      }, R.readAsDataURL(C), h.value = "";
    }
    function d() {
      U.value = null, l.value && (l.value.value = "");
    }
    function b() {
      if (k.value) return;
      const y = F.value;
      ie(), F.value = y;
    }
    function T() {
      F.value ? (O.value === 1 && X.value && (location.hash = "#/game/" + encodeURIComponent(X.value)), location.reload()) : s.value?.close();
    }
    function $() {
      F.value && location.reload();
    }
    function g(y) {
      y.target !== s.value || k.value || (i.value === "choose" || i.value === "done" || i.value === "detected") && s.value?.close();
    }
    function f(y) {
      return y >= 1024 ? (y / 1024).toFixed(1) + " GB" : y.toFixed(y >= 100 ? 0 : 1) + " MB";
    }
    function w(y) {
      return y.folder || y.path;
    }
    return t({ open: ue }), (y, h) => (M(), A("dialog", {
      ref_key: "dialog",
      ref: s,
      class: "importer",
      "aria-label": "导入游戏",
      onClose: $,
      onClick: g
    }, [
      c("div", Uc, [
        c("div", null, [
          h[14] || (h[14] = c("h2", null, "导入游戏", -1)),
          i.value === "probing" ? (M(), A("small", Kc, "识别本地目录，不会修改游戏文件")) : i.value === "detected" ? (M(), A("small", Wc, "选择要加入收藏的作品")) : i.value === "review" ? (M(), A("small", qc, "确认作品资料，可只填标题")) : i.value === "importing" ? (M(), A("small", zc, "正在写入收藏")) : i.value === "done" ? (M(), A("small", Gc, "导入完成")) : (M(), A("small", Jc, "目录只读，资料保存在 GameVault"))
        ]),
        c("button", {
          type: "button",
          class: "impClose",
          "aria-label": "关闭导入",
          disabled: k.value,
          onClick: h[0] || (h[0] = (C) => s.value?.close())
        }, [
          Z(ee(Rt))
        ], 8, Yc)
      ]),
      c("div", Xc, [
        i.value === "choose" ? (M(), A(fe, { key: 0 }, [
          h[18] || (h[18] = c("p", { class: "impLead" }, "选择一种方式开始。批量导入会识别目录里的游戏文件夹，再交由你逐个确认。", -1)),
          c("div", Zc, [
            c("button", {
              type: "button",
              class: "impChoice primary",
              onClick: h[1] || (h[1] = (C) => Ee("root"))
            }, [
              c("span", Qc, [
                Z(ee(Tu))
              ]),
              h[15] || (h[15] = c("span", null, [
                c("strong", null, "批量导入"),
                c("small", null, "选择游戏库根目录，自动识别下面的游戏文件夹")
              ], -1)),
              Z(ee(Ls))
            ]),
            c("button", {
              type: "button",
              class: "impChoice",
              onClick: h[2] || (h[2] = (C) => Ee("folder"))
            }, [
              c("span", ef, [
                Z(ee(fl))
              ]),
              h[16] || (h[16] = c("span", null, [
                c("strong", null, "选择单个游戏文件夹"),
                c("small", null, "只导入这一部，自动寻找主程序")
              ], -1)),
              Z(ee(Ls))
            ]),
            c("button", {
              type: "button",
              class: "impChoice",
              onClick: h[3] || (h[3] = (C) => Ee("exe"))
            }, [
              c("span", tf, [
                Z(ee(Oo))
              ]),
              h[17] || (h[17] = c("span", null, [
                c("strong", null, "选择 exe 可执行文件"),
                c("small", null, "直接指定游戏主程序，使用它所在的文件夹")
              ], -1)),
              Z(ee(Ls))
            ])
          ]),
          m.value ? (M(), A("p", nf, B(m.value), 1)) : se("", !0)
        ], 64)) : i.value === "probing" ? (M(), A(fe, { key: 1 }, [
          c("div", sf, [
            c("div", lf, [
              c("span", null, "正在识别" + B(o.value === "batch" ? "游戏目录" : "游戏"), 1),
              c("b", null, B(v.value) + " / " + B(a.value.length), 1)
            ]),
            c("div", of, [
              c("i", {
                style: Mt({ width: ce.value + "%" })
              }, null, 4)
            ]),
            p.value ? (M(), A("p", rf, [
              Z(ee(si), { class: "spin" }),
              c("span", null, B(p.value), 1)
            ])) : se("", !0)
          ]),
          c("div", af, [
            (M(!0), A(fe, null, Ge(a.value, (C) => (M(), A("div", {
              key: C.path,
              class: Be(["impRow", C.state])
            }, [
              c("div", uf, [
                c("strong", null, B(C.name || C.path), 1),
                c("small", null, B(C.state === "pending" ? "等待识别" : C.state === "existing" ? "已在收藏" : C.state === "error" ? "识别失败" : (C.exe_name || "未找到主程序") + (C.size_mb ? " · " + f(C.size_mb) : "")), 1)
              ]),
              C.state === "existing" ? (M(), A("span", cf, "已有")) : C.state === "error" ? (M(), A("span", ff, "失败")) : se("", !0)
            ], 2))), 128))
          ]),
          c("div", { class: "impFoot" }, [
            c("button", {
              type: "button",
              onClick: $e
            }, "取消")
          ])
        ], 64)) : i.value === "detected" ? (M(), A(fe, { key: 2 }, [
          c("div", df, [
            c("span", null, [
              c("b", null, B(a.value.length), 1),
              h[19] || (h[19] = ae(" 个文件夹", -1))
            ]),
            c("span", null, [
              c("b", null, B(H.value.length), 1),
              h[20] || (h[20] = ae(" 部待确认", -1))
            ]),
            P.value ? (M(), A("span", pf, [
              c("b", null, B(P.value), 1),
              h[21] || (h[21] = ae(" 部已在收藏", -1))
            ])) : se("", !0),
            Q.value ? (M(), A("span", hf, [
              c("b", null, B(Q.value), 1),
              h[22] || (h[22] = ae(" 个失败", -1))
            ])) : se("", !0),
            o.value === "batch" && H.value.length ? (M(), A("span", vf, [
              c("button", {
                type: "button",
                onClick: h[4] || (h[4] = (C) => Ke(!0))
              }, "全选"),
              c("button", {
                type: "button",
                onClick: h[5] || (h[5] = (C) => Ke(!1))
              }, "全不选")
            ])) : se("", !0)
          ]),
          c("div", mf, [
            (M(!0), A(fe, null, Ge(a.value, (C) => (M(), A("label", {
              key: C.path,
              class: Be(["impRow", [C.state, { picked: C.included }]])
            }, [
              C.state === "ready" ? et((M(), A("input", {
                key: 0,
                type: "checkbox",
                "onUpdate:modelValue": (R) => C.included = R,
                "aria-label": "选择 " + C.name
              }, null, 8, gf)), [
                [du, C.included]
              ]) : (M(), A("span", {
                key: 1,
                class: Be(["impBadge", { warn: C.state === "error" }])
              }, B(C.state === "existing" ? "已在收藏" : "识别失败"), 3)),
              c("div", yf, [
                c("strong", null, B(C.title_cn || C.name), 1),
                c("small", null, B(C.title_jp ? C.title_jp + " · " : "") + B(C.exe_name || (C.state === "error" ? C.error : "未找到主程序")) + B(C.size_mb ? " · " + f(C.size_mb) : ""), 1),
                c("small", bf, B(w(C)), 1)
              ])
            ], 2))), 128))
          ]),
          o.value === "single" && a.value[0]?.state === "existing" ? (M(), A("p", _f, "这部作品已经在收藏中，可以直接关闭或重新选择。")) : se("", !0),
          c("div", kf, [
            c("button", {
              type: "button",
              onClick: b
            }, "重新选择"),
            h[23] || (h[23] = c("span", { class: "impSpacer" }, null, -1)),
            o.value === "batch" ? (M(), A("button", {
              key: 0,
              type: "button",
              disabled: !I.value.length,
              onClick: _
            }, "全部直接导入（" + B(I.value.length) + "）", 9, wf)) : se("", !0),
            c("button", {
              type: "button",
              class: "accent",
              disabled: !W.value.length,
              onClick: Fe
            }, "逐个确认导入（" + B(W.value.length) + "）", 9, xf)
          ])
        ], 64)) : i.value === "review" && N.value ? (M(), A(fe, { key: 3 }, [
          c("div", Cf, [
            c("div", Sf, [
              h[24] || (h[24] = c("span", null, "逐个确认", -1)),
              c("b", null, B(D.value + 1) + " / " + B(W.value.length), 1)
            ]),
            c("div", $f, [
              c("i", {
                style: Mt({ width: Math.round(D.value / W.value.length * 100) + "%" })
              }, null, 4)
            ])
          ]),
          c("div", Mf, [
            c("strong", null, B(N.value.name), 1),
            c("small", null, B(w(N.value)), 1),
            c("small", null, B(N.value.exe_name ? "主程序 " + N.value.exe_name : "未找到主程序，仍可导入后在详情页关联") + B(N.value.size_mb ? " · " + f(N.value.size_mb) : ""), 1)
          ]),
          c("div", Tf, [
            c("div", Ef, [
              c("div", Af, [
                U.value ? (M(), A("img", {
                  key: 0,
                  src: U.value.url,
                  alt: "封面预览"
                }, null, 8, Lf)) : (M(), A(fe, { key: 1 }, [
                  Z(ee(Pu)),
                  h[25] || (h[25] = c("span", null, "可选封面", -1))
                ], 64))
              ]),
              c("button", {
                type: "button",
                class: "impCoverBtn",
                onClick: h[6] || (h[6] = (C) => l.value?.click())
              }, B(U.value ? "更换封面" : "选择封面"), 1),
              U.value ? (M(), A("button", {
                key: 0,
                type: "button",
                class: "impClear",
                onClick: d
              }, "移除")) : se("", !0),
              c("input", {
                ref_key: "fileInput",
                ref: l,
                class: "impFile",
                type: "file",
                accept: "image/png,image/jpeg,image/webp",
                onChange: u
              }, null, 544),
              h[26] || (h[26] = c("small", null, "PNG · JPEG · WebP，小于 8 MB", -1))
            ]),
            c("div", Pf, [
              c("label", null, [
                h[27] || (h[27] = ae("收藏标题", -1)),
                et(c("input", {
                  "onUpdate:modelValue": h[7] || (h[7] = (C) => j.title_cn = C),
                  required: "",
                  maxlength: "200",
                  placeholder: "必填"
                }, null, 512), [
                  [ht, j.title_cn]
                ])
              ]),
              c("label", null, [
                h[28] || (h[28] = ae("原文名", -1)),
                et(c("input", {
                  "onUpdate:modelValue": h[8] || (h[8] = (C) => j.title_jp = C),
                  maxlength: "200",
                  placeholder: "可留空，之后补充"
                }, null, 512), [
                  [ht, j.title_jp]
                ])
              ]),
              c("label", null, [
                h[29] || (h[29] = ae("开发商", -1)),
                et(c("input", {
                  "onUpdate:modelValue": h[9] || (h[9] = (C) => j.dev = C),
                  maxlength: "200",
                  placeholder: "可留空"
                }, null, 512), [
                  [ht, j.dev]
                ])
              ]),
              c("label", null, [
                h[30] || (h[30] = ae("发售日期", -1)),
                et(c("input", {
                  "onUpdate:modelValue": h[10] || (h[10] = (C) => j.release = C),
                  maxlength: "40",
                  placeholder: "如 2024-05-24"
                }, null, 512), [
                  [ht, j.release]
                ])
              ]),
              c("label", Of, [
                h[31] || (h[31] = ae("类型", -1)),
                et(c("input", {
                  "onUpdate:modelValue": h[11] || (h[11] = (C) => j.genres = C),
                  maxlength: "400",
                  placeholder: "用逗号分隔，如 ADV、纯爱"
                }, null, 512), [
                  [ht, j.genres]
                ])
              ]),
              c("label", If, [
                h[32] || (h[32] = ae("作品简介", -1)),
                et(c("textarea", {
                  "onUpdate:modelValue": h[12] || (h[12] = (C) => j.desc = C),
                  rows: "3",
                  maxlength: "4000",
                  placeholder: "可留空，之后在详情页或交给 Agent 补充"
                }, null, 512), [
                  [ht, j.desc]
                ])
              ])
            ])
          ]),
          E.value ? (M(), A("p", Rf, B(E.value), 1)) : se("", !0),
          c("div", jf, [
            c("button", {
              type: "button",
              disabled: k.value,
              onClick: Y
            }, "跳过这部", 8, Df),
            h[33] || (h[33] = c("span", { class: "impSpacer" }, null, -1)),
            c("button", {
              type: "button",
              class: "impGhost",
              disabled: k.value,
              onClick: h[13] || (h[13] = (C) => i.value = "detected")
            }, "返回列表", 8, Ff),
            c("button", {
              type: "button",
              class: "accent",
              disabled: k.value,
              onClick: G
            }, B(k.value ? "导入中…" : "确认并导入"), 9, Nf)
          ])
        ], 64)) : i.value === "importing" ? (M(), A(fe, { key: 4 }, [
          c("div", Hf, [
            c("div", Vf, [
              h[34] || (h[34] = c("span", null, "正在导入收藏", -1)),
              c("b", null, B(K.value) + " / " + B(I.value.length), 1)
            ]),
            c("div", Bf, [
              c("i", {
                style: Mt({ width: ke.value + "%" })
              }, null, 4)
            ])
          ]),
          c("p", Uf, [
            Z(ee(si), { class: "spin" }),
            h[35] || (h[35] = ae(" 正在写入名片与资料，请稍候。", -1))
          ])
        ], 64)) : i.value === "done" ? (M(), A(fe, { key: 5 }, [
          c("div", Kf, [
            c("span", Wf, [
              Z(ee(Po))
            ]),
            c("h3", null, "已导入 " + B(O.value) + " 部作品", 1),
            S.value || L.value ? (M(), A("p", qf, "跳过 " + B(S.value) + " 部" + B(L.value ? "，失败 " + L.value + " 部" : "") + "。其余资料可以稍后在详情页继续补充，或交给你的 Agent。", 1)) : (M(), A("p", zf, "资料可以稍后在详情页继续补充，也可以交给你的 Agent 查询和整理。"))
          ]),
          c("div", { class: "impFoot" }, [
            c("button", {
              type: "button",
              onClick: b
            }, "继续导入"),
            h[36] || (h[36] = c("span", { class: "impSpacer" }, null, -1)),
            c("button", {
              type: "button",
              class: "accent",
              onClick: T
            }, "完成")
          ])
        ], 64)) : se("", !0)
      ])
    ], 544));
  }
}), Jf = { class: "termHead" }, Yf = { class: "termWindowActions" }, Xf = ["aria-label", "title"], Zf = { class: "termStatus" }, Qf = { class: "termLive" }, ed = { class: "termRuntime" }, td = { class: "termScope" }, nd = ["title"], sd = ["disabled"], ld = ["disabled"], id = ["disabled"], od = {
  key: 0,
  class: "termSetup"
}, rd = {
  key: 1,
  class: "termError"
}, ad = { class: "termGlyph" }, ud = { class: "termDetail" }, cd = {
  key: 0,
  class: "termConfirm",
  role: "alert"
}, fd = ["disabled"], dd = ["disabled"], pd = {
  key: 1,
  class: "termError",
  role: "alert"
}, hd = {
  key: 2,
  class: "termDone"
}, vd = ["disabled"], md = ["disabled"], gd = { key: 2 }, yd = {
  key: 2,
  class: "termHelp"
}, bd = {
  key: 3,
  class: "termNotice"
}, _d = {
  key: 4,
  class: "termError",
  role: "alert"
}, kd = { class: "termComposer" }, wd = { class: "termInput" }, xd = ["disabled"], Cd = { class: "termHints" }, Sd = ["disabled"], $d = ["disabled"], Md = /* @__PURE__ */ on({
  __name: "Assistant",
  props: {
    desktop: { type: Boolean },
    count: {}
  },
  emits: ["configure"],
  setup(e, { expose: t, emit: n }) {
    const s = e, l = n, i = /* @__PURE__ */ J(), o = /* @__PURE__ */ J(), r = /* @__PURE__ */ J(), a = /* @__PURE__ */ J(""), v = /* @__PURE__ */ J([]), p = /* @__PURE__ */ J({ configured: !1, has_key: !1, base_url: "", model: "" }), m = /* @__PURE__ */ J(null), k = /* @__PURE__ */ J(!1), O = /* @__PURE__ */ J(!1), S = /* @__PURE__ */ J(""), L = /* @__PURE__ */ J(""), F = /* @__PURE__ */ J(!1), X = /* @__PURE__ */ J(!1), D = /* @__PURE__ */ J(0), K = /* @__PURE__ */ J([]);
    let E = 0, z = null, j = "";
    const U = ["/import", "/scan", "/missing", "/undo", "/clear", "/model", "/help"], H = localStorage.aiTerminalSession || crypto.randomUUID();
    localStorage.aiTerminalSession = H;
    try {
      m.value = JSON.parse(localStorage.aiTerminalScope || "null");
    } catch {
      m.value = null;
    }
    try {
      K.value = JSON.parse(localStorage.aiTerminalHistory || "[]");
    } catch {
      K.value = [];
    }
    E = K.value.length;
    const I = Se(() => v.value.at(-1) || null), W = Se(() => v.value.slice(D.value)), N = Se(() => !!I.value && ["queued", "running", "needs_confirmation"].includes(I.value.status)), P = Se(() => m.value ? { root: "批量根目录", folder: "游戏目录", exe: "EXE 主程序" }[m.value.kind] + " · " + m.value.path : "当前收藏");
    async function Q(g, f) {
      const w = await fetch("/api/assistant/" + g, f === void 0 ? void 0 : {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(f)
      }), y = await w.json().catch(() => ({ error: "助手服务返回无效" }));
      if (!w.ok) throw Error(y.error || "助手请求失败");
      return y;
    }
    async function ce() {
      try {
        p.value = await Q("status");
      } catch (g) {
        S.value = g.message;
      }
    }
    async function ke() {
      try {
        const g = await Q("session?id=" + encodeURIComponent(H));
        v.value = g.jobs || [], D.value = Math.min(D.value, v.value.length), I.value && ["queued", "running", "needs_confirmation"].includes(I.value.status) && ne(I.value.id), await ie();
      } catch (g) {
        S.value = g.message;
      }
    }
    async function ie() {
      await nn(), o.value?.scrollTo({ top: o.value.scrollHeight, behavior: "smooth" });
    }
    function ue(g) {
      const f = v.value.findIndex((w) => w.id === g.id);
      f < 0 ? v.value.push(g) : v.value[f] = g;
    }
    async function ne(g) {
      z && clearTimeout(z), j = g;
      try {
        const f = await Q("job?id=" + encodeURIComponent(g));
        if (j !== g) return;
        ue(f), await ie(), ["queued", "running", "needs_confirmation"].includes(f.status) ? z = setTimeout(() => ne(g), 600) : f.changed.length && (X.value = !0);
      } catch (f) {
        j === g && (S.value = f.message);
      }
    }
    async function xe() {
      S.value = "", L.value = "", i.value?.open || i.value?.showModal(), await Promise.all([ce(), ke()]), r.value?.focus();
    }
    function Ee() {
      D.value = v.value.length, F.value = !1, L.value = "屏幕已清空；会话上下文仍保留。";
    }
    function Pe(g) {
      const f = m.value ? `${m.value.path}（${m.value.kind}）` : "";
      return g === "/import" ? `请导入当前作用域中的作品：${f}。先识别，再按受限流程导入，最后报告资料缺口。` : g === "/scan" ? `请只读扫描并识别当前作用域：${f}，先告诉我发现了什么，不要导入。` : g === "/missing" ? "请检查当前收藏的资料、封面和关联数据缺口，给出简洁报告。" : "";
    }
    async function $e(g) {
      if (g === "/clear") {
        Ee();
        return;
      }
      if (g === "/help") {
        F.value = !F.value;
        return;
      }
      if (g === "/model") {
        L.value = p.value.configured ? `当前模型：${p.value.model} · ${p.value.base_url || "由 LiteLLM 选择供应商接口"}` : "尚未配置模型，请打开模型设置。";
        return;
      }
      if (g === "/undo") {
        await Y();
        return;
      }
      if (g.startsWith("/")) {
        if (!U.includes(g)) {
          L.value = "未知命令。输入 /help 查看可用命令。";
          return;
        }
        if (["/import", "/scan"].includes(g) && !m.value) {
          L.value = "请先使用上方按钮选择目录或 EXE。";
          return;
        }
      }
      if (!p.value.configured) {
        L.value = "请先完成模型配置。";
        return;
      }
      const f = Pe(g) || g;
      k.value = !0, S.value = "", L.value = "", F.value = !1;
      try {
        const w = await Q("run", { message: f, session_id: H, scope: m.value });
        await ke(), await ne(w);
      } catch (w) {
        S.value = w.message;
      } finally {
        k.value = !1;
      }
    }
    async function Ke() {
      const g = a.value.trim();
      !g || k.value || N.value || (K.value = [...K.value.filter((f) => f !== g), g].slice(-50), localStorage.aiTerminalHistory = JSON.stringify(K.value), E = K.value.length, a.value = "", await $e(g));
    }
    async function Fe() {
      if (I.value) {
        k.value = !0, S.value = "";
        try {
          ue(await Q("stop", { id: I.value.id })), L.value = "已请求停止；当前网络请求结束后生效。";
        } catch (g) {
          S.value = g.message;
        } finally {
          k.value = !1;
        }
      }
    }
    async function V() {
      if (I.value) {
        k.value = !0, S.value = "";
        try {
          const g = await Q("retry", { id: I.value.id });
          await ke(), await ne(g);
        } catch (g) {
          S.value = g.message;
        } finally {
          k.value = !1;
        }
      }
    }
    async function q(g) {
      if (I.value) {
        k.value = !0, S.value = "";
        try {
          ue(await Q("confirm", { id: I.value.id, approved: g })), ne(I.value.id);
        } catch (f) {
          S.value = f.message;
        } finally {
          k.value = !1;
        }
      }
    }
    async function Y() {
      const g = I.value;
      if (!(!g || !g.changed.length) && window.confirm("撤销这次任务记录的改动？编辑会逐步回退，新导入的名片会归档，不会删除游戏文件。")) {
        k.value = !0, S.value = "";
        try {
          await Q("undo", { id: g.id }), X.value = !0, await ke(), L.value = "本次任务的已记录改动已撤销。";
        } catch (f) {
          S.value = f.message;
        } finally {
          k.value = !1;
        }
      }
    }
    async function x(g) {
      if (!(!s.desktop || N.value)) {
        S.value = "", L.value = "";
        try {
          const f = await fetch("/api/import/pick", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ mode: g }) }), w = await f.json();
          if (!f.ok) throw Error(w.error || "目录选择失败");
          if (!w.path) return;
          m.value = { path: w.path, kind: g }, localStorage.aiTerminalScope = JSON.stringify(m.value), L.value = "作用域已更新，输入 /scan 可只读识别，输入 /import 可开始导入。";
        } catch (f) {
          S.value = f.message;
        }
      }
    }
    function G() {
      m.value = null, localStorage.removeItem("aiTerminalScope"), L.value = "作用域已切换为当前收藏。";
    }
    function _() {
      i.value?.close(), l("configure");
    }
    function u() {
      i.value?.close();
    }
    function d() {
      X.value && location.reload();
    }
    function b(g) {
      g.target === i.value && u();
    }
    function T(g) {
      if (!g.isComposing) {
        if (g.ctrlKey && g.key.toLowerCase() === "c") {
          g.preventDefault(), N.value ? Fe() : a.value && (a.value = "");
          return;
        }
        if (g.ctrlKey && g.key.toLowerCase() === "l") {
          g.preventDefault(), Ee();
          return;
        }
        if (g.key === "Enter" && !g.shiftKey) {
          g.preventDefault(), Ke();
          return;
        }
        if (g.key === "Tab") {
          const f = U.find((w) => w.startsWith(a.value.trim()) && a.value.trim());
          f && (g.preventDefault(), a.value = f, r.value?.focus());
          return;
        }
        if (g.key === "ArrowUp" && !g.shiftKey) {
          g.preventDefault(), E = Math.max(0, E - 1), a.value = K.value[E] || "";
          return;
        }
        g.key === "ArrowDown" && !g.shiftKey && (g.preventDefault(), E = Math.min(K.value.length, E + 1), a.value = K.value[E] || "");
      }
    }
    function $(g) {
      return g == null || g === "" ? "—" : typeof g == "string" ? g : JSON.stringify(g, null, 2);
    }
    return t({ open: xe }), (g, f) => (M(), A("dialog", {
      ref_key: "dialog",
      ref: i,
      class: Be(["assistant terminalPanel", { expanded: O.value }]),
      "aria-label": "AI 收藏任务终端",
      onClose: d,
      onCancel: ze(u, ["prevent"]),
      onClick: b
    }, [
      c("header", Jf, [
        c("div", null, [
          c("h2", null, [
            Z(ee(Ro)),
            f[7] || (f[7] = ae("GAMEVAULT ", -1)),
            f[8] || (f[8] = c("span", null, "/ AGENT", -1))
          ]),
          f[9] || (f[9] = c("small", null, "smolagents · LiteLLM · 受限收藏工具", -1))
        ]),
        c("div", Yf, [
          c("button", {
            type: "button",
            "aria-label": O.value ? "退出全屏" : "全屏终端",
            title: O.value ? "退出全屏" : "全屏终端",
            onClick: f[0] || (f[0] = (w) => O.value = !O.value)
          }, [
            O.value ? (M(), mt(ee(ju), { key: 0 })) : (M(), mt(ee(Ru), { key: 1 }))
          ], 8, Xf),
          c("button", {
            type: "button",
            "aria-label": "关闭任务终端",
            title: "关闭；任务和会话会保留",
            onClick: u
          }, [
            Z(ee(Rt))
          ])
        ])
      ]),
      c("div", Zf, [
        c("span", Qf, [
          f[10] || (f[10] = c("i", null, null, -1)),
          ae(B(p.value.model || "未配置模型"), 1)
        ]),
        c("span", null, B(e.count) + " 项收藏", 1),
        c("span", ed, B(p.value.runtime?.name || "agent") + " " + B(p.value.runtime?.version || ""), 1)
      ]),
      c("div", td, [
        c("div", null, [
          f[11] || (f[11] = c("small", null, "SCOPE", -1)),
          c("span", { title: P.value }, B(P.value), 9, nd)
        ]),
        c("button", {
          type: "button",
          disabled: !e.desktop || N.value,
          title: "选择单个游戏目录",
          onClick: f[1] || (f[1] = (w) => x("folder"))
        }, [
          Z(ee(fl)),
          f[12] || (f[12] = ae("选择目录", -1))
        ], 8, sd),
        c("button", {
          type: "button",
          disabled: !e.desktop || N.value,
          title: "选择包含多个游戏的一级根目录",
          onClick: f[2] || (f[2] = (w) => x("root"))
        }, "批量根目录", 8, ld),
        c("button", {
          type: "button",
          disabled: !e.desktop || N.value,
          onClick: f[3] || (f[3] = (w) => x("exe"))
        }, [
          Z(ee(Oo)),
          f[13] || (f[13] = ae("选择 EXE", -1))
        ], 8, id),
        m.value ? (M(), A("button", {
          key: 0,
          type: "button",
          class: "termScopeClear",
          title: "清除目录作用域",
          onClick: G
        }, [
          Z(ee(Rt))
        ])) : se("", !0)
      ]),
      c("section", {
        ref_key: "terminal",
        ref: o,
        class: "termLog",
        "aria-label": "终端任务记录",
        "aria-live": "polite"
      }, [
        f[25] || (f[25] = c("div", { class: "termBoot" }, [
          c("span", null, "GameVault collection shell"),
          c("span", null, "输入 /help 查看命令；直接输入中文也可以。")
        ], -1)),
        p.value.configured ? se("", !0) : (M(), A("div", od, [
          f[15] || (f[15] = c("p", null, [
            c("span", null, "!"),
            ae(" agent runtime is not configured")
          ], -1)),
          f[16] || (f[16] = c("p", null, "填写 LiteLLM 模型 ID 和自己的 API Key 后即可使用。入口不会因未配置而消失。", -1)),
          c("button", {
            type: "button",
            onClick: _
          }, [
            f[14] || (f[14] = ae("打开模型设置", -1)),
            Z(ee(ss))
          ])
        ])),
        p.value.runtime && !p.value.runtime.available ? (M(), A("div", rd, "桌面运行时缺少 smolagents，请重新安装依赖或使用完整打包版本。")) : se("", !0),
        (M(!0), A(fe, null, Ge(W.value, (w) => (M(), A(fe, {
          key: w.id
        }, [
          (M(!0), A(fe, null, Ge(w.messages.filter((y) => y.role === "user"), (y, h) => (M(), A("div", {
            key: "u" + h,
            class: "termUser"
          }, [
            f[17] || (f[17] = c("span", null, "›", -1)),
            c("pre", null, B(y.content), 1)
          ]))), 128)),
          (M(!0), A(fe, null, Ge(w.steps, (y, h) => (M(), A("details", {
            key: w.id + "s" + h,
            class: Be(["termStep", y.status])
          }, [
            c("summary", null, [
              c("span", ad, B(y.status === "success" ? "✓" : y.status === "error" ? "✗" : y.status === "waiting" ? "!" : "●"), 1),
              c("b", null, B(y.label), 1),
              c("code", null, B(y.name), 1),
              c("small", null, B(y.summary), 1)
            ]),
            c("div", ud, [
              f[18] || (f[18] = c("label", null, "ARGUMENTS", -1)),
              c("pre", null, B($(y.arguments)), 1),
              f[19] || (f[19] = c("label", null, "RESULT", -1)),
              c("pre", null, B($(y.result)), 1)
            ])
          ], 2))), 128)),
          w.status === "needs_confirmation" && w.confirmation ? (M(), A("div", cd, [
            f[20] || (f[20] = c("strong", null, "需要确认 [Y/n]", -1)),
            c("p", null, B(w.confirmation.summary), 1),
            c("div", null, [
              c("button", {
                type: "button",
                disabled: k.value,
                onClick: f[4] || (f[4] = (y) => q(!0))
              }, "Y / 批准", 8, fd),
              c("button", {
                type: "button",
                disabled: k.value,
                onClick: f[5] || (f[5] = (y) => q(!1))
              }, "n / 拒绝", 8, dd)
            ])
          ])) : se("", !0),
          (M(!0), A(fe, null, Ge(w.messages.filter((y) => y.role === "assistant"), (y, h) => (M(), A("div", {
            key: "a" + h,
            class: "termAnswer"
          }, [
            f[21] || (f[21] = c("span", null, "✓", -1)),
            c("pre", null, B(y.content), 1)
          ]))), 128)),
          w.error ? (M(), A("p", pd, "✗ " + B(w.error), 1)) : se("", !0),
          ["completed", "error", "stopped"].includes(w.status) && (w.changed.length || w.status !== "completed") ? (M(), A("div", hd, [
            w.status !== "completed" ? (M(), A("button", {
              key: 0,
              type: "button",
              disabled: k.value,
              onClick: V
            }, [
              Z(ee(Hu)),
              f[22] || (f[22] = ae("重试", -1))
            ], 8, vd)) : se("", !0),
            w.changed.length ? (M(), A("button", {
              key: 1,
              type: "button",
              disabled: k.value,
              onClick: Y
            }, [
              Z(ee(Wu)),
              f[23] || (f[23] = ae("撤销本次任务", -1))
            ], 8, md)) : se("", !0),
            w.changed.length ? (M(), A("span", gd, B(w.changed.length) + " 项变更已记录", 1)) : se("", !0)
          ])) : se("", !0)
        ], 64))), 128)),
        F.value ? (M(), A("div", yd, [...f[24] || (f[24] = [
          ko("<p>/import <span>导入当前目录或 EXE</span></p><p>/scan <span>只读扫描当前作用域</span></p><p>/missing <span>报告收藏缺口</span></p><p>/undo <span>撤销最近任务</span></p><p>/clear <span>清屏但保留上下文</span></p><p>/model <span>显示模型配置</span></p><p>/help <span>显示此帮助</span></p>", 7)
        ])])) : se("", !0),
        L.value ? (M(), A("p", bd, B(L.value), 1)) : se("", !0),
        S.value ? (M(), A("p", _d, "✗ " + B(S.value), 1)) : se("", !0)
      ], 512),
      c("div", kd, [
        c("div", wd, [
          f[26] || (f[26] = c("span", null, "›", -1)),
          et(c("textarea", {
            ref_key: "input",
            ref: r,
            "onUpdate:modelValue": f[6] || (f[6] = (w) => a.value = w),
            rows: "1",
            maxlength: "12000",
            disabled: !p.value.configured || N.value || k.value,
            "aria-label": "任务终端输入",
            placeholder: "输入任务或 / 命令…",
            onKeydown: T
          }, null, 40, xd), [
            [ht, a.value]
          ]),
          f[27] || (f[27] = c("i", { class: "termCursor" }, null, -1))
        ]),
        c("div", Cd, [
          f[30] || (f[30] = c("span", null, "Enter 发送 · Shift+Enter 换行 · Ctrl+C 停止 · ↑↓ 历史 · Ctrl+L 清屏 · Tab 补全", -1)),
          N.value ? (M(), A("button", {
            key: 0,
            type: "button",
            disabled: k.value,
            onClick: Fe
          }, [
            Z(ee(Io)),
            f[28] || (f[28] = ae("停止", -1))
          ], 8, Sd)) : (M(), A("button", {
            key: 1,
            type: "button",
            disabled: !a.value.trim() || k.value || !p.value.configured,
            onClick: Ke
          }, [
            f[29] || (f[29] = ae("执行", -1)),
            Z(ee(Po))
          ], 8, $d))
        ]),
        f[31] || (f[31] = c("small", null, "资料会发送给所选模型。助手只限收藏相关工具，不是通用 shell；不会写游戏目录、启动程序或自动公开线索。", -1))
      ])
    ], 34));
  }
}), jo = matchMedia("(prefers-reduced-motion: reduce)"), Do = () => !jo.matches && !document.documentElement.classList.contains("masked"), Os = /* @__PURE__ */ new WeakMap();
function Td(e) {
  if (!e?.naturalWidth) return "167 150 240";
  if (Os.has(e)) return Os.get(e);
  const t = document.createElement("canvas");
  t.width = t.height = 12;
  const n = t.getContext("2d");
  n.drawImage(e, 0, 0, 12, 12);
  const s = n.getImageData(0, 0, 12, 12).data, l = [0, 0, 0];
  let i = 0;
  for (let r = 0; r < s.length; r += 4) {
    const a = s.subarray(r, r + 3), v = Math.max(...a), p = (v - Math.min(...a)) * s[r + 3];
    v < 45 || !p || (i += p, a.forEach((m, k) => l[k] += p * m));
  }
  const o = i ? l.map((r) => Math.round(32 + r * 209 / Math.max(...l))).join(" ") : "167 150 240";
  return Os.set(e, o), o;
}
function Ed(e) {
  const t = document.createElement("div");
  t.className = "wallGlow", document.querySelector("main").prepend(t);
  let n, s;
  function l() {
    cancelAnimationFrame(s), n?.classList.remove("lit"), n = null, t.classList.remove("lit");
  }
  e.addEventListener("pointermove", (i) => {
    if (!Do() || i.pointerType === "touch") return l();
    const o = i.target.closest(".game"), r = o?.querySelector(".box");
    if (!r) return l();
    if (n !== r) {
      l(), n = r;
      const a = Td(r.querySelector(":scope > img"));
      r.style.setProperty("--light", a), t.style.backgroundColor = "rgb(" + a + ")", r.classList.add("lit"), t.classList.add("lit");
    }
    cancelAnimationFrame(s), s = requestAnimationFrame(() => {
      const a = o.getBoundingClientRect(), v = (k) => Math.min(1, Math.max(0, k)), p = v((i.clientX - a.left) / a.width), m = v((i.clientY - a.top) / r.offsetHeight);
      r.style.setProperty("--tiltX", (0.5 - m) * 5 + "deg"), r.style.setProperty("--tiltY", (p - 0.5) * 6 + "deg"), r.style.setProperty("--spot", p * 100 + "% " + m * 100 + "%"), t.style.transform = "translate3d(" + (a.left + a.width / 2) + "px," + (a.top + r.offsetHeight / 2) + "px,0)";
    });
  }), e.addEventListener("pointerleave", l), e.addEventListener("click", l), window.addEventListener("scroll", l, { passive: !0 }), window.addEventListener("blur", l), jo.addEventListener("change", l);
}
let fn;
function li(e, t, n = !1) {
  const s = !!fn;
  if (fn?.(), s || !Do() || !e?.isConnected || e.hash !== location.hash) return;
  const l = e.querySelector(".box > img"), i = t.querySelector(".art img");
  if (!l?.naturalWidth || !i) return;
  const o = i.getBoundingClientRect();
  if (o.bottom < 0 || o.top >= innerHeight || !o.height) return;
  const r = l.parentElement;
  r.classList.add("landing");
  const a = l.getBoundingClientRect();
  if (r.classList.remove("landing"), a.bottom < 0 || a.top > innerHeight || !a.width || !o.width) return;
  const v = l.naturalWidth / l.naturalHeight, p = (E) => Math.min(E.width, E.height * v), m = p(a) / p(o);
  if (!Number.isFinite(m) || !m) return;
  const k = a.left + a.width / 2 - o.left - o.width / 2, O = a.top + a.height / 2 - o.top - o.height / 2;
  if (!n && !i.naturalWidth) {
    i.loading = "eager";
    const E = l.cloneNode();
    E.alt = "", E.loading = "eager", i.after(E), i.decode().then(() => E.remove(), () => E.remove());
  }
  const S = (i.naturalWidth ? i : l).cloneNode();
  S.decoding = "sync", S.className = "flyingCover", S.alt = "", S.loading = "eager", Object.assign(S.style, { position: "fixed", left: o.left + "px", top: o.top + "px", width: o.width + "px", height: o.height + "px", pointerEvents: "none", zIndex: 20, objectFit: "contain" }), (n ? document.body : t).append(S);
  const L = [{ transform: "translate(" + k + "px," + O + "px) scale(" + m + ")" }, { transform: "none" }], F = { fill: "both", duration: n ? 230 : 310, easing: "cubic-bezier(.2,.75,.25,1)" }, X = S.animate(n ? L.reverse() : L, F);
  r.classList.add("landing");
  const D = n ? l : i.parentElement;
  D.style.visibility = "hidden";
  function K() {
    fn === K && (fn = null, D.style.removeProperty("visibility"), S.remove(), r.classList.remove("landing"), window.removeEventListener("resize", K), t.removeEventListener("scroll", K), t.removeEventListener("close", K));
  }
  fn = K, window.addEventListener("resize", K), n || (t.addEventListener("scroll", K), t.addEventListener("close", K)), X.finished.then(K, K);
}
const ii = (e) => document.getElementById(e), Fo = {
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
}, No = /* @__PURE__ */ new Set(["title_cn", "title_jp", "developers", "publishers", "release", "desc"]), oi = [...No], ri = Object.keys(Fo).filter((e) => !No.has(e)), ai = { steam: "Steam", dlsite: "DLsite", itch: "itch.io", official: "官方网站" }, ui = /* @__PURE__ */ new Set(["aliases", "developers", "publishers", "genres", "langs", "platforms", "sources"]), Ad = (e) => [...new Set(e.split(/\r?\n/).map((t) => t.trim()).filter(Boolean))], ci = (e) => new Promise((t, n) => {
  if (e.size > 8 * 1024 * 1024) return n(Error("封面请小于 8 MB"));
  const s = new FileReader();
  s.onerror = () => n(Error("读取封面失败")), s.onload = () => t(s.result.split(",")[1]), s.readAsDataURL(e);
});
function Ld({ api: e, esc: t, series: n, meta: s, studios: l, href: i }) {
  const o = ii("editor");
  function r(a = null) {
    const v = { ...a, aliases: a?.own_aliases || [], developers: a?.developers || [a?.dev || ""], publishers: a?.publishers || [a?.publisher || ""] }, p = (E, z) => '<option value="">未指定</option>' + E.map(([j, U]) => '<option value="' + t(j) + '" ' + (j === z ? "selected" : "") + ">" + t(U) + "</option>").join(""), m = (E, z) => E === "series_id" ? '<select name="series_id">' + p(n.map((j) => [j.id, j.name || j.id]), z) + "</select>" : E === "lookup_id" ? '<select name="lookup_id">' + p(s.lookup_ids.map((j) => [j, j]), z) + "</select>" : ui.has(E) || ["desc", "notes"].includes(E) ? '<textarea rows="' + (E === "desc" ? 4 : 2) + '" name="' + E + '">' + t(Array.isArray(z) ? z.join(`
`) : z) + "</textarea>" : '<input name="' + E + '" value="' + t(z) + '" ' + (E === "title_cn" ? "required" : "") + ">", k = (E) => '<div><label for="edit-' + E + '">' + Fo[E] + "</label>" + m(E, v[E]).replace(" name=", ' id="edit-' + E + '" name=') + "</div>", O = a?.assets?.cover ? "/img?id=" + encodeURIComponent(a.id) + "&f=" + encodeURIComponent(a.assets.cover) : "";
    o.innerHTML = '<form><div class="row"><h2>' + (a ? "编辑资料" : "添加作品") + '</h2><button type="button" data-close aria-label="关闭">✕</button></div><p>只填标题即可收藏，其余资料按需补充；多项请每行填一项。</p><div class="editLayout"><div class="editCover"><div class="preview"></div><label>选择封面<input type="file" name="cover" accept="image/png,image/jpeg,image/webp"></label><button type="button" hidden class="revert">取消更换</button><small>PNG · JPEG · WebP　≤ 8 MB</small></div><div class="formGrid">' + oi.map(k).join("") + '</div></div><details class="extra"><summary>更多字段</summary><div class="formGrid">' + ri.map(k).join("") + '</div><h3>商店与官网</h3><div class="formGrid">' + Object.entries(ai).map(([E, z]) => "<label>" + z + '<input type="url" name="url-' + E + '" value="' + t(a?.links?.[E]) + '"></label>').join("") + '</div></details><footer class="row"><output role="alert"></output><button class="accent">保存到收藏</button></footer></form>';
    const S = o.querySelector("form"), L = S.elements.cover, F = S.querySelector(".preview"), X = S.querySelector(".revert");
    function D(E) {
      if (F.textContent = "暂无封面", !E) return;
      const z = new Image();
      z.alt = "封面预览", z.src = E, F.replaceChildren(z);
    }
    D(O), X.onclick = () => {
      L.value = "", X.hidden = !0, S.querySelector("output").textContent = "", D(O);
    }, L.onchange = async () => {
      const E = L.files[0];
      if (!E) return X.click();
      try {
        const z = await ci(E);
        if (L.files[0] !== E) return;
        D("data:" + E.type + ";base64," + z), X.hidden = !1, S.querySelector("output").textContent = "";
      } catch (z) {
        X.click(), S.querySelector("output").textContent = z.message;
      }
    };
    const K = new FormData(S);
    S.onsubmit = async (E) => {
      E.preventDefault();
      const z = S.querySelector(".accent");
      z.disabled = !0;
      const j = new FormData(S), U = {};
      try {
        for (const N of [...oi, ...ri]) {
          const P = j.get(N).trim();
          P !== K.get(N).trim() && (U[N] = ui.has(N) ? Ad(P) : P);
        }
        if ("developers" in U) {
          U.dev = U.developers.join(", "), U.studio_id = null;
          const N = U.developers[0], P = l.filter((Q) => !Q.id.startsWith("name-") && N && [Q.id, Q.name_cn, Q.name_jp, ...Q.aliases || []].includes(N));
          P.length === 1 && (U.studio_id = P[0].id);
        }
        "publishers" in U && (U.publisher = U.publishers.join(", "));
        for (const N of Object.keys(ai)) {
          const P = "url-" + N;
          K.get(P) !== j.get(P) && ((U.links ??= {})[N] = j.get(P).trim());
        }
        const H = j.get("cover"), I = await e("card", {
          action: a ? "edit" : "create",
          id: a?.id,
          expected: a?.revision,
          patch: U,
          cover: H.size ? await ci(H) : null
        }), W = new URL(location.href);
        W.hash = i("game", I.id), W.href === location.href || history.replaceState(null, "", W), location.reload();
      } catch (H) {
        S.querySelector("output").textContent = H.message, z.disabled = !1;
      }
    }, o.showModal(), o.scrollTop = 0;
  }
  return ii("addCard").onclick = () => r(), r;
}
const Is = new URLSearchParams(location.search).has("desktop"), Me = (e) => document.getElementById(e), Rs = encodeURIComponent, ye = (e) => String(e ?? "").replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;"), st = (e, t) => (e || []).map(t).join(""), Pd = (e, t) => /^https?:\/\//i.test(e) ? `<a target="_blank" rel="noopener noreferrer" class="gold" href="${ye(e)}">${ye(t)} ↗</a>` : "";
async function Vt(e, t) {
  const n = await fetch("/api/" + e, t ? { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(t) } : {}), s = await n.json();
  if (!n.ok) throw Error(s.error);
  return s;
}
window.onunhandledrejection = (e) => alert(e.reason.message);
async function Od(e) {
  let [t, n, s, l, i] = await Promise.all("cards studios series groups meta".split(" ").map((_) => Vt(_)));
  const o = (_) => new Map(_.map((u) => [u.id, u])), r = o(t), a = o(n), v = (_) => _.name_cn || _.name || _.name_jp || _.title_cn || _.id, p = (_) => a.get(_.studio_id), m = (_) => p(_) ? v(p(_)) : _.dev, k = (_, u) => "#/" + _ + "/" + Rs(u), O = Ld({ api: Vt, esc: ye, series: s, meta: i, studios: n, href: k }), S = (_, u, d) => "/" + (d ? "thumb" : "img") + "?id=" + Rs(_.id) + "&f=" + Rs(u), L = (_, u = !0) => _?.assets?.cover ? `<img loading="lazy" decoding="async" alt="${ye(v(_))}" src="${S(_, u ? _.thumbs.cover : _.assets.cover, u)}">` : "", F = Me("search"), X = Me("grid"), D = Me("detail"), K = Me("options");
  let E = "", z = "", j = "#/", U = [], H = 0, I;
  Ed(X);
  const W = i.facets, N = n.filter((_) => !_.id.startsWith("name-")), P = { 状态: ["收藏中", "全部", "待确认"], 语言: W.langs, 平台: W.platforms, 评分: ["≥4", "≥3"], 其他: ["显示重复副本", "有 DLC", "有本地副本", "可更新", "已分组"], 类型: W.genres, 厂商: N.map((_) => _.id) };
  K.innerHTML = st(Object.entries(P), ([_, u]) => `<h3>${_}</h3>` + st(u, (d, b) => `<label><input type="${["状态", "评分"].includes(_) ? "radio" : "checkbox"}" name="${_}" value="${ye(d)}" ${_ === "状态" && !b ? "checked" : ""}>${ye(_ === "厂商" ? v(a.get(d)) + " · " + a.get(d).card_count : d)}</label>`));
  const Q = [...K.querySelectorAll("input")], ce = (_) => _.normalize("NFKC").toLowerCase().replace(/\s+/g, ""), ke = (_) => ce(JSON.stringify(_)).includes(ce(F.value)), ie = Q[0];
  Me("refresh").onclick = () => location.reload();
  function ue() {
    Q.forEach((_) => _.checked = _ === ie), F.value = "", Me("sort").selectedIndex = 0, ne();
  }
  function ne() {
    const _ = { studios: N, series: z ? null : s, groups: l }[E], u = o({ studio: n, series: s, group: l }[E] || []).get(z);
    if (e.firm.value = E === "studio" ? u : null, e.page.value = { route: E, title: u ? v(u) : { studios: "厂商", series: "系列", groups: "分组" }[E] || "我的收藏", list: !!_, homepage: /^https?:\/\//i.test(u?.homepage) ? u.homepage : "" }, _) {
      e.items.value = _.filter((f) => ke(f)).map((f) => {
        const w = f.works || f.ids;
        return {
          id: f.id,
          title: v(f),
          url: k({ studios: "studio", series: "series", groups: "group" }[E], f.id),
          count: w.length,
          color: f.color,
          homepage: /^https?:\/\//i.test(f.homepage) ? f.homepage : null,
          roles: f.roles ? "开发 " + (f.roles.developer?.length || 0) + " · 发行 " + (f.roles.publisher?.length || 0) : f.type,
          pictures: w.map((y) => r.get(y)).filter((y) => y?.assets?.cover).slice(0, 4).map((y) => S(y, y.thumbs.cover, !0))
        };
      });
      return;
    }
    const d = Q.filter((f) => f.checked && f !== Q[0]);
    e.filters.value = d.map((f) => ({ index: Q.indexOf(f), label: f.parentNode.textContent }));
    const b = (f, w) => d.some((y) => y.name === f && y.value === w), T = (f, w) => !d.some((y) => y.name === f) || d.some((y) => y.name === f && w?.includes(y.value));
    U = t.filter((f) => !f.archived && (!z || (u?.works || u?.ids || []).includes(f.id)) && (b("状态", "全部") || (b("状态", "待确认") ? !["verified", "ignored"].includes(f.status) : f.status !== "ignored")) && (!f.duplicate_of || b("其他", "显示重复副本")) && ke([f.id, f.title_cn, f.title_jp, f.aliases, f.dev, p(f)?.aliases, m(f), f.genres, f.publisher, f.developers, f.publishers, f.notes, f.lookup, f.clues, f.links_norm]) && T("厂商", f.companies?.map((w) => w.id) || [f.studio_id]) && T("语言", f.langs) && T("平台", f.platforms_norm) && T("类型", f.genres) && (!b("其他", "有 DLC") || f.dlcs?.length) && (!b("其他", "可更新") || f.update_available) && (!b("其他", "有本地副本") || f.copies.some((w) => w.folder_ok)) && (!b("其他", "已分组") || l.some((w) => w.ids.includes(f.id))) && (f.rating || 0) >= (b("评分", "≥4") ? 4 : b("评分", "≥3") ? 3 : 0));
    const $ = [null, (f, w) => w.rating - f.rating, (f, w) => String(w.release || "").localeCompare(f.release || ""), (f, w) => v(f).localeCompare(v(w), "zh"), (f, w) => String(w.updated).localeCompare(f.updated), (f, w) => w.size_mb - f.size_mb][Me("sort").selectedIndex];
    $ && U.sort($);
    const g = (f, w = m(f)) => ({
      id: f.id,
      url: k("game", f.id),
      title: v(f),
      original: f.title_jp,
      dev: w,
      cover: f.assets?.cover ? S(f, f.thumbs.cover, !0) : null,
      art: f.assets?.cover ? S(f, f.assets.cover, !1) : null
    });
    e.collection.value = t.filter((f) => !f.archived && !f.duplicate_of && f.status !== "ignored").map((f) => g(f)), e.empty.value = !t.length, e.items.value = U.map((f) => g(f, E === "studio" ? [["developer", "开发"], ["publisher", "发行"]].filter(([w]) => u?.roles?.[w]?.includes(f.id)).map(([, w]) => w).join(" · ") : m(f)));
  }
  function xe(_) {
    const u = I.assets?.shots || [];
    u.length && (H = (_ + u.length) % u.length, Me("shot").innerHTML = `<img alt="截图 ${H + 1}" src="${S(I, u[H])}">`, Me("shotPosition").textContent = H + 1 + " / " + u.length, [...Me("film").children].forEach((d, b) => d.classList.toggle("active", b === H)), Me("film").scrollLeft = Me("film").children[H].offsetLeft - Me("film").children[0].offsetLeft);
  }
  function Ee() {
    Me("members").innerHTML = st(l, (_) => `<label><input type="checkbox" data-group="${ye(_.id)}" ${_.ids.includes(I.id) ? "checked" : ""}>${ye(_.name)}</label>`) + '<button data-op="create">＋ 新建并加入</button>';
  }
  function Pe(_, u, d) {
    const b = _.companies?.filter((T) => T.role === u && a.has(T.id)) || [];
    return b.length ? '<div class="company">' + d + "　" + st(b, (T) => T.id.startsWith("name-") ? `<span>${ye(v(a.get(T.id)))}</span>` : `<a href="${k("studio", T.id)}">${a.get(T.id).logo ? `<img alt="" src="data:image/png;base64,${ye(a.get(T.id).logo)}">` : ""}${ye(v(a.get(T.id)))}</a>`) + "</div>" : "";
  }
  function $e(_) {
    try {
      const u = new URL(_).hostname.replace(/^www[.]/, ""), [d, b, T] = u === "store.steampowered.com" ? ["Steam", '<svg viewBox="0 0 24 24" width="20" fill="none" stroke="currentColor" stroke-width="2"><circle cx="16" cy="7" r="5"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="3.5"/><path d="M1 14l7 3m0-4 3-6m0 10 6-5"/></svg>', "steam"] : u === "dlsite.com" ? ["DLsite", "DL", "dlsite"] : u.endsWith(".itch.io") ? ["itch.io", '<svg viewBox="0 0 24 24" width="18" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 8l2-5h14l2 5M4 10v10h16V10M2 8h20M8 16l1-3h6l1 3"/></svg>', "itch"] : [u, "↗", "web"];
      return /^https?:/.test(_) ? `<a class="platform ${T}" title="${ye(u)}" href="${ye(_)}" target="_blank" rel="noopener noreferrer"><b>${b}</b>${d}</a>` : "";
    } catch {
      return "";
    }
  }
  function Ke(_) {
    const u = st([...new Set(Object.values(_.links_norm || {}))], $e);
    return u ? '<h3>作品出处</h3><div class="tools">' + u + "</div>" : "";
  }
  function Fe(_) {
    const { assets: u, thumbs: d } = I, b = u.cover ? 1 : 0, T = (g, f, w) => ({ url: S(I, g), thumb: S(I, f, !0), label: w }), $ = (u.shots || []).map((g, f) => T(g, d.shots[f], "截图 " + (f + 1)));
    b && $.unshift(T(u.cover, d.cover, "封面")), $.length && e.viewer.open(v(I), $, _ ? 0 : H + b, (g) => {
      g >= b && xe(g - b);
    });
  }
  let V;
  function q(_) {
    const u = !D.open;
    u && (V = { y: scrollY, link: [...X.querySelectorAll(".game")].find((f) => f.hash === location.hash) });
    const d = U.indexOf(_);
    I = _;
    const b = t.filter((f) => f !== _ && (f.duplicate_of || f.id) === (_.duplicate_of || _.id)), T = _.archived ? -1 : _.copies.findIndex((f) => f.exe_ok), $ = _.series_id ? t.filter((f) => f.id !== _.id && f.series_id === _.series_id && !f.archived && !f.duplicate_of && f.status !== "ignored") : [], g = L(_, !1);
    D.innerHTML = `<div class="detailNav"><button data-close>←　返回</button>
    <span>${d >= 0 && U.length > 1 ? d + 1 + " / " + U.length : ""}</span><button id="editCard">编辑资料</button>
    ${Is || _.can_undo ? `<details class="more"><summary aria-label="更多操作">•••</summary><div>
    ${Is && !_.archived ? '<button id="bind">关联目录</button>' : ""}
    ${_.can_undo ? '<button data-card="undo">撤销上次修改</button>' : ""}
    </div></details>` : ""}${U.includes(_) && U.length > 1 ? '<button aria-label="上一部" data-next="-1">‹</button><button aria-label="下一部" data-next="1">›</button>' : ""}</div>
  <div class="hero ${g ? "" : "noCover"}"><div class="haze" aria-hidden="true">${g}</div>
    ${g ? '<button class="art" aria-label="放大封面">' + g + "</button>" : ""}
    <div class="identity">
    <small class="releaseMeta">${ye([_.release, _.rating != null ? "★ " + _.rating : "", _.sales != null ? "销量 " + _.sales : ""].filter(Boolean).join("　 ·　 "))}</small>
    <h1>${ye(v(_))}</h1><p>${_.title_jp !== v(_) ? ye(_.title_jp) : ""}</p>
    ${Pe(_, "developer", "开发商")}${Pe(_, "publisher", "发行商")}
    ${_.series_id ? `<a href="${k("series", _.series_id)}">查看系列 →</a>` : ""}
    <p>${st([..._.langs || [], ..._.genres || []], (f) => '<span class="tag">' + ye(f) + "</span>")}</p>
    <div class="tools">${T >= 0 ? `<button class="accent" data-run="launch" data-i="${T}">▶　启动游戏</button>` : ""}
    ${_.copies.some((f) => f.folder_ok) ? `<button data-run="folder" data-i="${_.copies.findIndex((f) => f.folder_ok)}">打开目录</button>` : ""}</div>
    </div></div>
  <div class="body"><div>
  ${_.desc ? "<h3>作品简介</h3><p>" + ye(_.desc) + "</p>" : ""}
  ${_.thumbs.shots.length ? `<div class="row shotHeading"><h3>游戏画廊</h3><small id="shotPosition"></small></div><button id="shot" aria-label="放大截图"></button><div class="strip" id="film">${st(_.thumbs.shots, (f, w) => `<button data-slide="${w}"><img loading="lazy" alt="第 ${w + 1} 张" src="${S(_, f, !0)}"></button>`)}</div>` : ""}
  <p>${ye(_.notes)}</p>
  ${_.dlcs?.length ? "<h3>DLC · " + _.dlcs.length + "</h3>" : ""}
  ${st(_.dlcs, (f) => `<p>${f.local ? "本地已有" : f.local === !1 ? "本地未收录" : "未知"} · ${Pd(f.link, f.title) || ye(f.title)}</p>`)}</div>
  <div>${Ke(_)}
  ${$.length ? "<h3>同系列收藏</h3>" + st($, (f) => `<a class="sibling" href="${k("game", f.id)}">${L(f)}<span>${ye(v(f))}</span></a>`) : ""}
  <h3>我的分组</h3><div id="members"></div>
  ${_.copies.length ? `<details><summary>本地副本 · ${_.copies.length}　${ye(_.version_local)}</summary>
  <p>最新 ${ye(_.version_latest || "未知")} · ${_.update_available == null ? "更新未知" : _.update_available ? "可更新" : "无更新"}</p>
  ${st(_.copies, (f, w) => `<article><p>${ye(f.path)}<br>${ye(f.exe || "未指定主程序")} · ${ye(f.size_mb ?? "—")} MB · ${ye(f.version || "版本未知")}</p>
  <button data-run="launch" data-i="${w}" ${f.exe_ok ? "" : "disabled"}>启动</button> <button data-run="folder" data-i="${w}" ${f.folder_ok ? "" : "disabled"}>打开目录</button><p>${f.folder_ok ? f.exe_ok ? "" : "主程序不可用" : "目录不可用"}</p></article>`)}
  </details>` : ""}
  ${b.length ? "<h3>同作品其他副本</h3>" + st(b, (f) => `<a href="${k("game", f.id)}">${ye(f.id)}</a>`) : ""}
  </div></div>`, e.attachWindow(D), Ee(), D.showModal(), xe(0), D.scrollTop = 0, u && li(V?.link, D);
  }
  function Y() {
    const [_ = "", u = ""] = location.hash.slice(2).split("/");
    if (_ === "archive") {
      location.replace("#/");
      return;
    }
    const d = decodeURIComponent(u);
    if (_ === "game" && r.has(d)) {
      X.children.length || ne(), Me("zoom").close(), q(r.get(d));
      return;
    }
    Me("zoom").close(), D.close(), (E !== _ || z !== d) && (F.value = "", Q.forEach((b) => b.checked = b === ie), window.scrollTo(0, 0)), E = _, z = d, j = location.hash || "#/", ne();
  }
  D.onclose = () => {
    D.open || (location.hash.startsWith("#/game/") && history.replaceState(null, "", j), V && location.hash === j && (V.link?.focus({ preventScroll: !0 }), window.scrollTo(0, V.y)), V = null);
  }, D.addEventListener("click", (_) => {
    _.target.closest('a[href^="#/"]') && !_.target.closest("a").hash.startsWith("#/game/") && ue();
  });
  function x() {
    li(V?.link, D, !0), D.close();
  }
  D.addEventListener("cancel", (_) => {
    _.preventDefault(), x();
  }), document.querySelectorAll("dialog").forEach((_) => _.addEventListener("click", (u) => {
    u.target === _ && (_ === D ? x() : _.close());
  })), window.onhashchange = Y, F.oninput = ne, Me("sort").onchange = K.onchange = ne, Me("filter").onclick = () => Me("sheet").showModal();
  async function G(_) {
    l = await Vt("groups", _), D.open && Ee(), ne();
  }
  document.onchange = async (_) => {
    const u = _.target;
    if (u.type === "color" && await G({ action: "set_color", id: u.parentNode.dataset.id, color: u.value }), u.dataset.group) try {
      await G({ action: u.checked ? "add_game" : "remove_game", id: u.dataset.group, card_id: I.id });
    } finally {
      Ee();
    }
  }, document.onclick = async (_) => {
    const u = _.target.closest("button");
    if (!u) return;
    const d = u.dataset;
    if ("close" in d && (u.closest("dialog") === D ? x() : u.closest("dialog").close()), "reset" in d && ue(), "index" in d && (Q[d.index].checked = !1, Q.some((b) => b.name === "状态" && b.checked) || (Q[0].checked = !0), ne()), d.next && location.replace(k("game", U[(U.indexOf(I) + Number(d.next) + U.length) % U.length].id)), u.id === "editCard" && O(I), u.id === "bind" && (await Vt("bind", { id: I.id })).changed && location.reload(), d.card === "undo" && (await Vt("card", { action: d.card, id: I.id, expected: I.revision }), location.reload()), (u.id === "shot" || u.classList.contains("art")) && Fe(u.id !== "shot"), d.slide && xe(+d.slide), !(d.run === "launch" && I.status !== "verified" && !confirm(`主程序由扫描推测，请确认路径正确且文件可信。
` + I.copies[+d.i].exe)) && (d.run && await Vt("launch", { id: I.id, index: +d.i, action: d.run }), d.op)) {
      const b = d.op, T = u.parentNode.dataset.id || "";
      if (b === "delete") {
        confirm("删除这个分组？游戏和名片会保留。") && await G({ action: b, id: T });
        return;
      }
      const $ = prompt("分组名称")?.trim();
      if (!$) return;
      await G({ action: b, id: T, name: $ }), D.open && b === "create" && await G({ action: "add_game", id: l.at(-1).id, card_id: I.id });
    }
  }, document.onkeydown = (_) => {
    D.open && !Me("zoom").open && !Me("editor").open && ["ArrowLeft", "ArrowRight"].includes(_.key) && (_.preventDefault(), xe(H + (_.key === "ArrowLeft" ? -1 : 1))), !document.querySelector("dialog[open]") && (_.key === "/" && document.activeElement !== F && (_.preventDefault(), F.focus()), _.key === "Escape" && (F.value = "", ne()));
  }, Y(), Is && await Vt("ready", {});
}
const Id = {
  key: 1,
  id: "frame",
  class: "frame"
}, Rd = {
  "data-win": "minimize",
  "aria-label": "最小化"
}, jd = {
  "data-win": "maximize",
  "aria-label": "最大化或还原"
}, Dd = {
  "data-win": "close",
  "aria-label": "关闭"
}, Fd = { "aria-label": "主导航" }, Nd = ["href", "aria-label", "title"], Hd = { class: "heading" }, Vd = { class: "titleLine" }, Bd = {
  key: 0,
  class: "count"
}, Ud = { class: "search" }, Kd = { class: "controls" }, Wd = {
  class: "sort",
  title: "排序"
}, qd = ["aria-pressed"], zd = {
  class: "accent",
  popovertarget: "addMenu",
  title: "添加与管理",
  "aria-label": "添加与管理"
}, Gd = { id: "addCard" }, Jd = { id: "refresh" }, Yd = {
  key: 0,
  class: "accent",
  "data-op": "create",
  "aria-label": "新建分组",
  title: "新建分组"
}, Xd = {
  key: 1,
  id: "chips"
}, Zd = ["data-index"], Qd = {
  key: 2,
  role: "alert"
}, ep = ["href"], tp = {
  key: 0,
  class: "strip"
}, np = ["src"], sp = ["href"], lp = ["data-id"], ip = ["value"], op = ["href", "title"], rp = { class: "box" }, ap = {
  class: "wash",
  "aria-hidden": "true"
}, up = ["src"], cp = ["src"], fp = {
  key: 1,
  class: "placeholder"
}, dp = { class: "gameTitle" }, pp = { key: 0 }, hp = {
  key: 2,
  class: "welcome"
}, vp = {
  key: 1,
  "data-op": "create"
}, mp = {
  key: 2,
  "data-reset": ""
}, gp = { class: "row prefsHead" }, yp = ["aria-checked"], bp = ["aria-checked"], _p = { class: "aiSettings" }, kp = ["placeholder"], wp = { class: "row" }, xp = ["disabled"], Cp = ["disabled"], Sp = { role: "status" }, $p = { class: "help" }, Mp = { class: "row" }, Tp = ["disabled"], Ep = { role: "status" }, Ap = ["value"], Lp = /* @__PURE__ */ on({
  __name: "App",
  setup(e) {
    const t = /* @__PURE__ */ J(), n = /* @__PURE__ */ Xt(), s = /* @__PURE__ */ J(), l = /* @__PURE__ */ J(), i = /* @__PURE__ */ J(), o = /* @__PURE__ */ Xt({ route: "", title: "我的收藏", list: !1, homepage: "" }), r = /* @__PURE__ */ Xt([]), a = /* @__PURE__ */ Xt([]), v = /* @__PURE__ */ Xt([]), p = [["", "收藏", ni], ["studios", "厂商", Mu], ["series", "系列", Iu], ["groups", "分组", Eu]], m = { studio: "studios", group: "groups" }, k = Se(() => m[o.value.route] ?? o.value.route), O = /* @__PURE__ */ J(!1), S = /* @__PURE__ */ J(!1), L = /* @__PURE__ */ J(""), F = /* @__PURE__ */ J(), X = /* @__PURE__ */ J(!1), D = /* @__PURE__ */ J(!1), K = new URLSearchParams(location.search).has("desktop"), E = (Y) => document.getElementById(Y);
    async function z(Y) {
      const x = await fetch("/api/window", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: Y }) });
      if (!x.ok) throw Error("窗口操作失败");
      return x.json();
    }
    function j(Y) {
      if (X.value) {
        const x = E("frame").cloneNode(!0);
        x.removeAttribute("id"), Y.prepend(x);
      }
    }
    function U(Y) {
      D.value = Y, document.documentElement.classList.toggle("masked", Y);
    }
    const H = /* @__PURE__ */ J(localStorage.originalTitle === "true");
    async function I() {
      const Y = !H.value;
      X.value ? await z(Y ? "original" : "translated") : localStorage.originalTitle = String(Y), H.value = Y;
    }
    const W = /* @__PURE__ */ J(localStorage.compactDisplay === "true"), N = /* @__PURE__ */ J(""), P = /* @__PURE__ */ J(""), Q = /* @__PURE__ */ J(!1), ce = /* @__PURE__ */ J(!1), ke = /* @__PURE__ */ J(""), ie = /* @__PURE__ */ J(""), ue = /* @__PURE__ */ J(""), ne = /* @__PURE__ */ J(""), xe = /* @__PURE__ */ J(!1);
    async function Ee() {
      try {
        const Y = await fetch("/api/assistant/status");
        if (!Y.ok) throw Error();
        const x = await Y.json();
        Q.value = !!x.configured, ce.value = !!x.has_key, ke.value = x.base_url || "", ie.value = x.model || "";
      } catch {
        Q.value = !1;
      }
    }
    async function Pe() {
      xe.value = !0, ne.value = "";
      try {
        const Y = await fetch("/api/assistant/config", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ base_url: ke.value, model: ie.value, api_key: ue.value }) }), x = await Y.json();
        if (!Y.ok) throw Error(x.error || "保存失败");
        ue.value = "", Q.value = !!x.configured, ce.value = !!x.has_key, ne.value = x.configured ? "已保存，可以使用内置助手" : "已保存；填写 API Key 后可启用";
      } catch (Y) {
        ne.value = Y.message;
      } finally {
        xe.value = !1;
      }
    }
    async function $e() {
      if (window.confirm("停用内置助手并清除本地保存的 API Key？")) {
        xe.value = !0, ne.value = "";
        try {
          const Y = await fetch("/api/assistant/config", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ clear: !0 }) }), x = await Y.json();
          if (!Y.ok) throw Error(x.error || "停用失败");
          ue.value = "", Q.value = !1, ce.value = !1, ne.value = "已停用并清除 Key";
        } catch (Y) {
          ne.value = Y.message;
        } finally {
          xe.value = !1;
        }
      }
    }
    async function Ke(Y) {
      X.value ? await z(Y ? "compact" : "standard") : localStorage.compactDisplay = String(Y), W.value = Y;
    }
    async function Fe() {
      P.value = "", ne.value = "", ue.value = "", await Ee(), F.value?.showModal(), F.value.scrollTop = 0;
      try {
        const Y = await fetch("/api/mcp-config");
        if (!Y.ok) throw Error();
        N.value = JSON.stringify(await Y.json(), null, 2);
      } catch {
        P.value = "配置读取失败，请查看 README";
      }
    }
    async function V() {
      try {
        await navigator.clipboard.writeText(N.value), P.value = "已复制";
      } catch {
        F.value?.querySelector("textarea")?.select(), P.value = "请按 Ctrl+C 复制";
      }
    }
    async function q() {
      const Y = !D.value;
      X.value ? await z(Y ? "hide" : "show") : localStorage.setItem("privateDisplay", String(Y)), U(Y);
    }
    return rl(async () => {
      try {
        if (Ee(), K)
          try {
            const u = await z("init");
            X.value = !0, W.value = !!u.compact, H.value = !!u.original, document.documentElement.classList.add("desktop"), U(u.private);
          } catch {
            U(localStorage.privateDisplay === "true");
          }
        else U(localStorage.privateDisplay === "true");
        const Y = (u) => u.target instanceof Element && !!u.target.closest(".drag");
        let x = null, G = !1;
        document.addEventListener("mousedown", (u) => {
          if (!(u.button !== 0 || !Y(u))) {
            if (u.detail >= 2) {
              x = null, z("maximize");
              return;
            }
            x = { x: u.screenX, y: u.screenY }, G = !1;
          }
        }), document.addEventListener("mousemove", (u) => {
          !x || G || !(u.buttons & 1) || Math.abs(u.screenX - x.x) + Math.abs(u.screenY - x.y) < 4 || (G = !0, x = null, z("start_dragging"));
        });
        const _ = () => {
          x = null, G = !1;
        };
        document.addEventListener("mouseup", _), window.addEventListener("blur", _), document.addEventListener("click", (u) => {
          const d = u.target.closest("[data-win]")?.dataset.win;
          d && z(d);
        }), await nn(), await Od({ page: o, firm: n, items: r, collection: a, empty: O, filters: v, attachWindow: j, viewer: s.value }), S.value = !0;
      } catch (Y) {
        L.value = String(Y);
      }
    }), (Y, x) => (M(), A(fe, null, [
      Z(Bc, {
        ref_key: "viewer",
        ref: s
      }, null, 512),
      Z(Md, {
        ref_key: "assistant",
        ref: i,
        desktop: ee(K),
        count: a.value.length,
        onConfigure: Fe
      }, null, 8, ["desktop", "count"]),
      Z(Gf, {
        ref_key: "importer",
        ref: l,
        desktop: ee(K)
      }, null, 8, ["desktop"]),
      D.value ? se("", !0) : (M(), mt(Lc, {
        key: 0,
        ref_key: "shelf",
        ref: t,
        items: r.value,
        original: H.value
      }, null, 8, ["items", "original"])),
      X.value ? (M(), A("div", Id, [
        x[11] || (x[11] = c("div", { class: "drag" }, null, -1)),
        c("button", Rd, [
          Z(ee(Du))
        ]),
        c("button", jd, [
          Z(ee(Io))
        ]),
        c("button", Dd, [
          Z(ee(Rt))
        ])
      ])) : se("", !0),
      c("nav", Fd, [
        x[14] || (x[14] = c("a", {
          class: "brand",
          href: "#/",
          "aria-label": "GameVault 首页",
          title: "GameVault"
        }, [
          c("b", null, "GV")
        ], -1)),
        x[15] || (x[15] = c("span", {
          class: "navRule",
          "aria-hidden": "true"
        }, null, -1)),
        (M(), A(fe, null, Ge(p, ([G, _, u]) => c("a", {
          key: G,
          href: "#/" + G,
          class: Be({ active: k.value === G }),
          "aria-label": _,
          title: _
        }, [
          (M(), mt(Yr(u))),
          c("span", null, B(_), 1)
        ], 10, Nd)), 64)),
        c("button", {
          id: "assistant",
          "aria-label": "助手 / 任务终端",
          title: "助手 / 任务终端",
          onClick: x[0] || (x[0] = (G) => i.value?.open())
        }, [
          Z(ee(Ro)),
          x[12] || (x[12] = c("span", null, "终端", -1))
        ]),
        c("button", {
          id: "settings",
          onClick: Fe,
          "aria-label": "设置",
          title: "设置"
        }, [
          Z(ee(Uu)),
          x[13] || (x[13] = c("span", null, "设置", -1))
        ])
      ]),
      c("main", null, [
        c("header", null, [
          c("div", Hd, [
            c("div", Vd, [
              c("h1", null, B(o.value.title), 1),
              S.value ? (M(), A("span", Bd, B(String(r.value.length).padStart(2, "0")), 1)) : se("", !0)
            ])
          ]),
          c("div", Ud, [
            Z(ee(Bu)),
            x[16] || (x[16] = c("input", {
              type: "search",
              id: "search",
              placeholder: "搜索收藏",
              "aria-label": "搜索"
            }, null, -1)),
            x[17] || (x[17] = c("kbd", null, "/", -1))
          ]),
          et(c("div", Kd, [
            c("label", Wd, [
              Z(ee($u)),
              x[18] || (x[18] = c("select", {
                id: "sort",
                "aria-label": "排序"
              }, [
                c("option", null, "默认排序"),
                c("option", null, "评分最高"),
                c("option", null, "最新发售"),
                c("option", null, "名称"),
                c("option", null, "最近更新"),
                c("option", null, "体积最大")
              ], -1))
            ]),
            c("button", {
              id: "filter",
              title: "筛选",
              "aria-label": "筛选",
              class: Be({ on: v.value.length })
            }, [
              Z(ee(Ku))
            ], 2),
            !D.value && r.value.length ? (M(), A("button", {
              key: 0,
              class: "shelfEntry",
              title: "全屏浏览",
              "aria-label": "全屏浏览",
              onClick: x[1] || (x[1] = (G) => t.value?.open())
            }, [
              Z(ee(Au)),
              x[19] || (x[19] = c("span", null, "全屏", -1))
            ])) : se("", !0),
            c("button", {
              class: "density",
              title: "紧凑排列",
              "aria-label": "紧凑排列",
              "aria-pressed": W.value,
              onClick: x[2] || (x[2] = (G) => Ke(!W.value))
            }, [
              Z(ee(Lu))
            ], 8, qd),
            c("button", zd, [
              Z(ee(Ps))
            ]),
            c("div", {
              id: "addMenu",
              popover: "",
              onClick: x[4] || (x[4] = (G) => G.currentTarget.hidePopover())
            }, [
              ee(K) ? (M(), A("button", {
                key: 0,
                id: "importGames",
                onClick: x[3] || (x[3] = (G) => l.value?.open())
              }, [
                Z(ee(fl)),
                x[20] || (x[20] = ae("导入游戏…", -1))
              ])) : se("", !0),
              c("button", Gd, [
                Z(ee(Ps)),
                x[21] || (x[21] = ae("添加作品", -1))
              ]),
              c("button", Jd, [
                Z(ee(Nu)),
                x[22] || (x[22] = ae("刷新收藏", -1))
              ])
            ])
          ], 512), [
            [Ga, !o.value.list]
          ]),
          o.value.route === "groups" ? (M(), A("button", Yd, [
            Z(ee(Ps))
          ])) : se("", !0)
        ]),
        n.value ? (M(), mt(vc, {
          key: n.value.id,
          firm: n.value,
          title: o.value.title,
          background: D.value ? void 0 : r.value.find((G) => G.cover)?.cover
        }, null, 8, ["firm", "title", "background"])) : se("", !0),
        !o.value.list && v.value.length ? (M(), A("div", Xd, [
          (M(!0), A(fe, null, Ge(v.value, (G) => (M(), A("button", {
            "data-index": G.index,
            key: G.index
          }, B(G.label) + " ×", 9, Zd))), 128)),
          x[23] || (x[23] = c("button", { "data-reset": "" }, "重置", -1))
        ])) : se("", !0),
        L.value ? (M(), A("p", Qd, B(L.value), 1)) : se("", !0),
        c("section", {
          id: "grid",
          class: Be({ list: o.value.list, compact: W.value && !o.value.list })
        }, [
          o.value.list ? (M(!0), A(fe, { key: 0 }, Ge(r.value, (G) => (M(), A("article", {
            key: G.id
          }, [
            c("a", {
              href: G.url
            }, [
              G.pictures?.length ? (M(), A("div", tp, [
                (M(!0), A(fe, null, Ge(G.pictures, (_) => (M(), A("img", {
                  src: _,
                  loading: "lazy",
                  alt: ""
                }, null, 8, np))), 256))
              ])) : se("", !0),
              c("h2", null, B(G.title), 1),
              c("small", null, B(G.count) + " 部作品　" + B(G.roles), 1)
            ], 8, ep),
            G.homepage ? (M(), A("a", {
              key: 0,
              href: G.homepage,
              target: "_blank",
              rel: "noreferrer",
              class: "gold"
            }, "官网 ↗", 8, sp)) : se("", !0),
            o.value.route === "groups" ? (M(), A("div", {
              key: 1,
              class: "tools",
              "data-id": G.id
            }, [
              c("input", {
                type: "color",
                "aria-label": "换色",
                value: G.color
              }, null, 8, ip),
              x[24] || (x[24] = c("button", { "data-op": "rename" }, "重命名", -1)),
              x[25] || (x[25] = c("button", { "data-op": "delete" }, "删除", -1))
            ], 8, lp)) : se("", !0)
          ]))), 128)) : (M(!0), A(fe, { key: 1 }, Ge(r.value, (G, _) => (M(), A("a", {
            class: "game",
            key: G.id,
            href: G.url,
            title: D.value ? void 0 : H.value && G.original || G.title
          }, [
            c("div", rp, [
              G.cover ? (M(), A(fe, { key: 0 }, [
                c("div", ap, [
                  c("img", {
                    src: G.cover,
                    alt: "",
                    loading: "lazy"
                  }, null, 8, up)
                ]),
                c("img", {
                  src: G.cover,
                  alt: "",
                  loading: "lazy",
                  decoding: "async"
                }, null, 8, cp)
              ], 64)) : (M(), A("div", fp, B(G.title), 1)),
              D.value ? (M(), mt(ee(ti), {
                key: 2,
                class: "veil"
              })) : se("", !0)
            ]),
            c("div", dp, [
              c("strong", null, B(D.value ? "藏品 " + String(_ + 1).padStart(2, "0") : H.value && G.original || G.title), 1),
              c("small", null, B(String(_ + 1).padStart(2, "0")), 1)
            ]),
            D.value ? se("", !0) : (M(), A("span", pp, B(G.dev), 1))
          ], 8, op))), 128)),
          S.value && !r.value.length ? (M(), A("article", hp, [
            Z(ee(ni)),
            c("h2", null, B(O.value ? "收藏第一部作品" : o.value.route === "groups" ? "还没有分组" : "没有匹配的内容"), 1),
            O.value && !o.value.list ? (M(), A(fe, { key: 0 }, [
              x[26] || (x[26] = c("p", null, "从本地游戏目录导入，或手动添加作品。", -1)),
              ee(K) ? (M(), A("button", {
                key: 0,
                class: "accent",
                onClick: x[5] || (x[5] = (G) => l.value?.open())
              }, "导入游戏")) : se("", !0),
              c("button", {
                class: Be({ accent: !ee(K) }),
                onClick: x[6] || (x[6] = (G) => E("addCard").click())
              }, "添加作品", 2)
            ], 64)) : o.value.route === "groups" ? (M(), A("button", vp, "新建分组")) : (M(), A("button", mp, "清空搜索和筛选"))
          ])) : se("", !0)
        ], 2)
      ]),
      c("dialog", {
        ref_key: "settings",
        ref: F,
        class: "prefs"
      }, [
        c("div", gp, [
          x[27] || (x[27] = c("h2", null, "设置", -1)),
          c("button", {
            type: "button",
            onClick: x[7] || (x[7] = (G) => F.value?.close()),
            "aria-label": "关闭设置"
          }, [
            Z(ee(Rt))
          ])
        ]),
        c("section", null, [
          c("button", {
            role: "switch",
            "aria-checked": H.value,
            onClick: I
          }, [
            Z(ee(Ou)),
            x[28] || (x[28] = ae("优先显示原名", -1)),
            x[29] || (x[29] = c("i", null, null, -1))
          ], 8, yp),
          x[32] || (x[32] = c("p", null, "收藏墙缺少原名时显示收藏标题。", -1)),
          c("button", {
            id: "privacy",
            role: "switch",
            "aria-checked": D.value,
            onClick: q
          }, [
            Z(ee(ti)),
            x[30] || (x[30] = ae("隐蔽模式", -1)),
            x[31] || (x[31] = c("i", null, null, -1))
          ], 8, bp),
          x[33] || (x[33] = c("p", null, "隐藏收藏墙的封面和标题，详情仍可查看。", -1))
        ]),
        c("details", _p, [
          x[39] || (x[39] = c("summary", null, "内置 AI 助手（可选）", -1)),
          c("form", {
            class: "aiConfig",
            onSubmit: ze(Pe, ["prevent"])
          }, [
            x[37] || (x[37] = c("p", null, "由 smolagents 的 LiteLLM 模型层适配供应商。可填写 DeepSeek、OpenAI 或其他 LiteLLM 模型 ID；自定义 OpenAI 兼容服务可再填写接口地址。作品资料和本地路径会发送给你选择的模型。", -1)),
            c("label", null, [
              x[34] || (x[34] = ae("接口地址（可选）", -1)),
              et(c("input", {
                "onUpdate:modelValue": x[8] || (x[8] = (G) => ke.value = G),
                type: "url",
                maxlength: "2048",
                placeholder: "https://your-openai-compatible-endpoint/v1"
              }, null, 512), [
                [ht, ke.value]
              ])
            ]),
            c("label", null, [
              x[35] || (x[35] = ae("LiteLLM 模型 ID", -1)),
              et(c("input", {
                "onUpdate:modelValue": x[9] || (x[9] = (G) => ie.value = G),
                required: "",
                maxlength: "200",
                placeholder: "deepseek/deepseek-chat 或 openai/gpt-4o"
              }, null, 512), [
                [ht, ie.value]
              ])
            ]),
            c("label", null, [
              x[36] || (x[36] = ae("API Key", -1)),
              et(c("input", {
                "onUpdate:modelValue": x[10] || (x[10] = (G) => ue.value = G),
                type: "password",
                autocomplete: "new-password",
                maxlength: "512",
                placeholder: ce.value ? "留空保留已保存的 Key" : "输入自己的 API Key"
              }, null, 8, kp), [
                [ht, ue.value]
              ])
            ]),
            x[38] || (x[38] = c("small", null, "Key 只保存在本目录的 ai.private.json，不回显、不进入日志或发布包。", -1)),
            c("div", wp, [
              c("button", {
                class: "accent",
                type: "submit",
                disabled: xe.value
              }, "保存配置", 8, xp),
              ce.value ? (M(), A("button", {
                key: 0,
                type: "button",
                disabled: xe.value,
                onClick: $e
              }, "停用并清除 Key", 8, Cp)) : se("", !0)
            ]),
            c("small", Sp, B(ne.value), 1)
          ], 32)
        ]),
        c("details", $p, [
          x[48] || (x[48] = c("summary", null, "使用帮助 · GameVault 1.0", -1)),
          c("section", null, [
            x[43] || (x[43] = ko("<h3>导入游戏</h3><p>点击收藏页右上角的 ＋ 选择「导入游戏…」。可以批量识别游戏库根目录下的文件夹，识别完成后逐个确认并补充标题、简介和封面；也可以直接选择单个游戏文件夹或 <code>.exe</code> 主程序。导入只读取游戏目录，不会写入或移动游戏文件。</p><p>列表里没有出现的游戏，可以用「添加作品」手动收藏；已有作品可在详情页「关联目录」绑定本地副本。</p><h3>浏览与快捷键</h3><ul><li><kbd>/</kbd> 搜索，<kbd>Esc</kbd> 清空搜索或关闭当前窗口。</li><li>详情页用 <kbd>←</kbd> <kbd>→</kbd> 切换画廊截图。</li><li>全屏浏览中用方向键、滚轮或拖拽切换作品，<kbd>H</kbd> 隐藏界面，<kbd>M</kbd> 静音，<kbd>Esc</kbd> 返回收藏。</li></ul><h3>使用 AI 整理收藏</h3><p>左侧“终端”始终可见。未配置时可在终端里打开模型设置；填写 LiteLLM 模型 ID 与自己的 API Key 后，可用自然语言或 / 命令导入作品、补资料、整理分组和报告缺口。支持目录／EXE 作用域、多轮会话、停止、重试和任务撤销。助手只提供受限收藏工具，不是通用 shell。</p><p>也可以通过 MCP 把收藏交给外部 Agent。内置助手和 DSH 插件使用同一套受限写入能力，不自动公开私人资料。</p>", 8)),
            c("div", Mp, [
              c("button", {
                disabled: !N.value,
                onClick: V
              }, "复制 MCP 配置", 8, Tp),
              c("small", Ep, B(P.value), 1)
            ]),
            c("details", null, [
              x[40] || (x[40] = c("summary", null, "如何连接", -1)),
              x[41] || (x[41] = c("p", null, [
                ae("安装 Python 3.11 或更新版本，在 GameVault 目录运行 "),
                c("code", null, "python -m pip install -r requirements.txt"),
                ae("。把下面的配置合并到支持 stdio 的 MCP 客户端，必要时将 python 换成解释器绝对路径。完整字段与工具约定见目录中的 AGENT.md。")
              ], -1)),
              c("textarea", {
                readonly: "",
                "aria-label": "MCP 配置",
                value: N.value,
                rows: "7"
              }, null, 8, Ap),
              x[42] || (x[42] = c("p", null, "只连接可信客户端。Agent 能读取和修改名片，资料可能发送给你选择的模型。", -1))
            ]),
            x[44] || (x[44] = c("h3", null, "备份与迁移", -1)),
            x[45] || (x[45] = c("p", null, "关闭应用和 Agent 后，复制整个 GameVault 文件夹即可保留名片、封面和分组。游戏本体和存档不在这里，需要单独备份。", -1)),
            x[46] || (x[46] = c("h3", null, "常见问题", -1)),
            x[47] || (x[47] = c("ul", null, [
              c("li", null, "导入后没有「启动游戏」按钮：没有识别到主程序。可以重新用 exe 导入，或在详情页「关联目录」里指定。"),
              c("li", null, "游戏提示目录不可用：检查游戏是否被移动，或重新关联本地目录。"),
              c("li", null, "标题、简介或封面缺失：在详情页「编辑资料」补充，或交给 Agent 用 MCP 查询后补全。")
            ], -1))
          ])
        ])
      ], 512)
    ], 64));
  }
});
bu(Lp).mount("#app");
