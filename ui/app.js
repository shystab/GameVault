// @__NO_SIDE_EFFECTS__
function Zs(e) {
  const t = /* @__PURE__ */ Object.create(null);
  for (const n of e.split(",")) t[n] = 1;
  return (n) => n in t;
}
const we = {}, Gt = [], yt = () => {
}, hi = () => !1, os = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // uppercase letter
(e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), rs = (e) => e.startsWith("onUpdate:"), Ae = Object.assign, Qs = (e, t) => {
  const n = e.indexOf(t);
  n > -1 && e.splice(n, 1);
}, Bo = Object.prototype.hasOwnProperty, he = (e, t) => Bo.call(e, t), se = Array.isArray, jt = (e) => on(e) === "[object Map]", At = (e) => on(e) === "[object Set]", gl = (e) => on(e) === "[object Date]", oe = (e) => typeof e == "function", $e = (e) => typeof e == "string", bt = (e) => typeof e == "symbol", me = (e) => e !== null && typeof e == "object", vi = (e) => (me(e) || oe(e)) && oe(e.then) && oe(e.catch), mi = Object.prototype.toString, on = (e) => mi.call(e), Uo = (e) => on(e).slice(8, -1), gi = (e) => on(e) === "[object Object]", el = (e) => $e(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, vn = /* @__PURE__ */ Zs(
  // the leading comma is intentional so empty string "" is also included
  ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
), Ko = 1e4, as = (e) => {
  let t = /* @__PURE__ */ Object.create(null), n = 0;
  return ((s) => {
    const l = t[s];
    return l !== void 0 ? l : (++n > Ko && (t = /* @__PURE__ */ Object.create(null), n = 1), t[s] = e(s));
  });
}, Wo = /-\w/g, We = /* @__PURE__ */ as((e) => e.replace(Wo, (t) => t.slice(1).toUpperCase())), qo = /\B([A-Z])/g, Vt = /* @__PURE__ */ as(
  (e) => e.replace(qo, "-$1").toLowerCase()
), us = /* @__PURE__ */ as((e) => e.charAt(0).toUpperCase() + e.slice(1)), _s = /* @__PURE__ */ as((e) => e ? `on${us(e)}` : ""), vt = (e, t) => !Object.is(e, t), Wn = (e, ...t) => {
  for (let n = 0; n < e.length; n++)
    e[n](...t);
}, yi = (e, t, n, s = !1) => {
  Object.defineProperty(e, t, {
    configurable: !0,
    enumerable: !1,
    writable: s,
    value: n
  });
}, In = (e) => {
  const t = parseFloat(e);
  return isNaN(t) ? e : t;
}, zo = (e) => {
  const t = $e(e) ? Number(e) : NaN;
  return isNaN(t) ? e : t;
};
let yl;
const cs = () => yl || (yl = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {});
function Tt(e) {
  if (se(e)) {
    const t = {};
    for (let n = 0; n < e.length; n++) {
      const s = e[n], l = $e(s) ? Yo(s) : Tt(s);
      if (l)
        for (const i in l)
          t[i] = l[i];
    }
    return t;
  } else if ($e(e) || me(e))
    return e;
}
const Go = /;(?![^(]*\))/g, Jo = /:([^]+)/, Xo = /"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;
function Yo(e) {
  const t = {};
  return e.replace(Xo, (n) => n.startsWith("/*") ? "" : n).split(Go).forEach((n) => {
    if (n) {
      const s = n.split(Jo);
      s.length > 1 && (t[s[0].trim()] = s[1].trim());
    }
  }), t;
}
function Ke(e) {
  let t = "";
  if ($e(e))
    t = e;
  else if (se(e))
    for (let n = 0; n < e.length; n++) {
      const s = Ke(e[n]);
      s && (t += s + " ");
    }
  else if (me(e))
    for (const n in e)
      e[n] && (t += n + " ");
  return t.trim();
}
const Zo = "itemscope,allowfullscreen,disablepictureinpicture,disableremoteplayback,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly", Qo = /* @__PURE__ */ Zs(Zo);
function bi(e) {
  return !!e || e === "";
}
function er(e, t, n) {
  if (e.length !== t.length) return !1;
  let s = !0;
  for (let l = 0; s && l < e.length; l++)
    s = Lt(e[l], t[l], n);
  return s;
}
function bl(e, t, n) {
  if (e.size !== t.size) return !1;
  const s = Array.from(t), l = new Uint8Array(s.length);
  for (const i of e) {
    let o = -1;
    for (let r = 0; r < s.length; r++)
      if (!l[r] && Lt(i, s[r], n)) {
        o = r;
        break;
      }
    if (o < 0) return !1;
    l[o] = 1;
  }
  return !0;
}
function tr(e, t, n) {
  let s = jt(e), l = jt(t);
  if (s || l || (s = At(e), l = At(t), s || l))
    return s && l ? bl(e, t, n) : !1;
  const i = Object.keys(e).length, o = Object.keys(t).length;
  if (i !== o)
    return !1;
  for (const r in e) {
    const a = he(e, r), y = he(t, r);
    if (a && !y || !a && y || !Lt(e[r], t[r], n))
      return !1;
  }
  return kl(e) === kl(t);
}
function _l(e, t, n, s) {
  n || (n = [/* @__PURE__ */ new Map(), /* @__PURE__ */ new Map()]);
  const [l, i] = n;
  if (l.has(e) || i.has(t))
    return l.get(e) === t && i.get(t) === e;
  l.set(e, t), i.set(t, e);
  const o = s(e, t, n);
  return l.delete(e), i.delete(t), o;
}
function Lt(e, t, n) {
  if (e === t) return !0;
  let s = gl(e), l = gl(t);
  return s || l ? s && l ? e.getTime() === t.getTime() : !1 : (s = bt(e), l = bt(t), s || l ? e === t : (s = se(e), l = se(t), s || l ? s && l ? _l(e, t, n, er) : !1 : (s = me(e), l = me(t), s || l ? !s || !l ? !1 : _l(e, t, n, tr) : String(e) === String(t))));
}
function tl(e, t) {
  return e.findIndex((n) => Lt(n, t));
}
function kl(e) {
  return Object.getPrototypeOf(e) === null && e[Symbol.toPrimitive] == null && typeof e.toString != "function" && typeof e.valueOf != "function" ? on(e) : String(e);
}
const _i = (e) => !!(e && e.__v_isRef === !0), H = (e) => $e(e) ? e : e == null ? "" : se(e) || me(e) && (e.toString === mi || !oe(e.toString)) ? _i(e) ? H(e.value) : JSON.stringify(e, ki, 2) : String(e), ki = (e, t) => _i(t) ? ki(e, t.value) : jt(t) ? {
  [`Map(${t.size})`]: [...t.entries()].reduce(
    (n, [s, l], i) => (n[ks(s, i) + " =>"] = l, n),
    {}
  )
} : At(t) ? {
  [`Set(${t.size})`]: [...t.values()].map((n) => ks(n))
} : bt(t) ? ks(t) : me(t) && !se(t) && !gi(t) ? String(t) : t, ks = (e, t = "") => {
  var n;
  return (
    // Symbol.description in es2019+ so we need to cast here to pass
    // the lib: es2016 check
    bt(e) ? `Symbol(${(n = e.description) != null ? n : t})` : e
  );
};
let Pe;
class wi {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t = !1) {
    this.detached = t, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this._warnOnRun = !0, this.__v_skip = !0, !t && Pe && (Pe.active ? (this.parent = Pe, this.index = (Pe.scopes || (Pe.scopes = [])).push(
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
      const n = Pe;
      try {
        return Pe = this, t();
      } finally {
        Pe = n;
      }
    }
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  on() {
    ++this._on === 1 && (this.prevScope = Pe, Pe = this);
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  off() {
    if (this._on > 0 && --this._on === 0) {
      if (Pe === this)
        Pe = this.prevScope;
      else {
        let t = Pe;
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
function xi() {
  return Pe;
}
function nr(e, t = !1) {
  Pe && (Pe.active ? Pe.cleanups.push(e) : e());
}
let Ce;
const ws = /* @__PURE__ */ new WeakSet();
class Ci {
  constructor(t) {
    this.fn = t, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, Pe && (Pe.active ? Pe.effects.push(this) : this.flags &= -2);
  }
  pause() {
    this.flags |= 64;
  }
  resume() {
    this.flags & 64 && (this.flags &= -65, ws.has(this) && (ws.delete(this), this.trigger()));
  }
  /**
   * @internal
   */
  notify() {
    this.flags & 2 && !(this.flags & 32) || this.flags & 8 || $i(this);
  }
  run() {
    if (!(this.flags & 1))
      return this.fn();
    this.flags |= 2, wl(this), Mi(this);
    const t = Ce, n = it;
    Ce = this, it = !0;
    try {
      return this.fn();
    } finally {
      Ti(this), Ce = t, it = n, this.flags &= -3;
    }
  }
  stop() {
    if (this.flags & 1) {
      for (let t = this.deps; t; t = t.nextDep)
        ll(t);
      this.deps = this.depsTail = void 0, wl(this), this.onStop && this.onStop(), this.flags &= -2;
    }
  }
  trigger() {
    this.flags & 64 ? ws.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
  }
  /**
   * @internal
   */
  runIfDirty() {
    Fs(this) && this.run();
  }
  get dirty() {
    return Fs(this);
  }
}
let Si = 0, mn, gn;
function $i(e, t = !1) {
  if (e.flags |= 8, t) {
    e.next = gn, gn = e;
    return;
  }
  e.next = mn, mn = e;
}
function nl() {
  Si++;
}
function sl() {
  if (--Si > 0)
    return;
  if (gn) {
    let t = gn;
    for (gn = void 0; t; ) {
      const n = t.next;
      t.next = void 0, t.flags &= -9, t = n;
    }
  }
  let e;
  for (; mn; ) {
    let t = mn;
    for (mn = void 0; t; ) {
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
function Mi(e) {
  for (let t = e.deps; t; t = t.nextDep)
    t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function Ti(e) {
  let t, n = e.depsTail, s = n;
  for (; s; ) {
    const l = s.prevDep;
    s.version === -1 ? (s === n && (n = l), ll(s), sr(s)) : t = s, s.dep.activeLink = s.prevActiveLink, s.prevActiveLink = void 0, s = l;
  }
  e.deps = t, e.depsTail = n;
}
function Fs(e) {
  for (let t = e.deps; t; t = t.nextDep)
    if (t.dep.version !== t.version || t.dep.computed && (Ei(t.dep.computed) || t.dep.version !== t.version))
      return !0;
  return !!e._dirty;
}
function Ei(e) {
  if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === Cn) || (e.globalVersion = Cn, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !Fs(e))))
    return;
  e.flags |= 2;
  const t = e.dep, n = Ce, s = it;
  Ce = e, it = !0;
  try {
    Mi(e);
    const l = e.fn(e._value);
    (t.version === 0 || vt(l, e._value)) && (e.flags |= 128, e._value = l, t.version++);
  } catch (l) {
    throw t.version++, l;
  } finally {
    Ce = n, it = s, Ti(e), e.flags &= -3;
  }
}
function ll(e, t = !1) {
  const { dep: n, prevSub: s, nextSub: l } = e;
  if (s && (s.nextSub = l, e.prevSub = void 0), l && (l.prevSub = s, e.nextSub = void 0), n.subs === e && (n.subs = s, !s && n.computed)) {
    n.computed.flags &= -5;
    for (let i = n.computed.deps; i; i = i.nextDep)
      ll(i, !0);
  }
  !t && !--n.sc && n.map && n.map.delete(n.key);
}
function sr(e) {
  const { prevDep: t, nextDep: n } = e;
  t && (t.nextDep = n, e.prevDep = void 0), n && (n.prevDep = t, e.nextDep = void 0);
}
let it = !0;
const Ai = [];
function _t() {
  Ai.push(it), it = !1;
}
function kt() {
  const e = Ai.pop();
  it = e === void 0 ? !0 : e;
}
function wl(e) {
  const { cleanup: t } = e;
  if (e.cleanup = void 0, t) {
    const n = Ce;
    Ce = void 0;
    try {
      t();
    } finally {
      Ce = n;
    }
  }
}
let Cn = 0;
class lr {
  constructor(t, n) {
    this.sub = t, this.dep = n, this.version = n.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
  }
}
class il {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t) {
    this.computed = t, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
  }
  track(t) {
    if (!Ce || !it || Ce === this.computed)
      return;
    let n = this.activeLink;
    if (n === void 0 || n.sub !== Ce)
      n = this.activeLink = new lr(Ce, this), Ce.deps ? (n.prevDep = Ce.depsTail, Ce.depsTail.nextDep = n, Ce.depsTail = n) : Ce.deps = Ce.depsTail = n, Li(n);
    else if (n.version === -1 && (n.version = this.version, n.nextDep)) {
      const s = n.nextDep;
      s.prevDep = n.prevDep, n.prevDep && (n.prevDep.nextDep = s), n.prevDep = Ce.depsTail, n.nextDep = void 0, Ce.depsTail.nextDep = n, Ce.depsTail = n, Ce.deps === n && (Ce.deps = s);
    }
    return n;
  }
  trigger(t) {
    this.version++, Cn++, this.notify(t);
  }
  notify(t) {
    nl();
    try {
      for (let n = this.subs; n; n = n.prevSub)
        n.sub.notify() && n.sub.dep.notify();
    } finally {
      sl();
    }
  }
}
function Li(e) {
  if (e.dep.sc++, e.sub.flags & 4) {
    const t = e.dep.computed;
    if (t && !e.dep.subs) {
      t.flags |= 20;
      for (let s = t.deps; s; s = s.nextDep)
        Li(s);
    }
    const n = e.dep.subs;
    n !== e && (e.prevSub = n, n && (n.nextSub = e)), e.dep.subs = e;
  }
}
const Ns = /* @__PURE__ */ new WeakMap(), Jt = /* @__PURE__ */ Symbol(
  ""
), Vs = /* @__PURE__ */ Symbol(
  ""
), sn = /* @__PURE__ */ Symbol(
  ""
);
function De(e, t, n) {
  if (it && Ce) {
    let s = Ns.get(e);
    s || Ns.set(e, s = /* @__PURE__ */ new Map());
    let l = s.get(n);
    l || (s.set(n, l = new il()), l.map = s, l.key = n), l.track();
  }
}
function Mt(e, t, n, s, l, i) {
  const o = Ns.get(e);
  if (!o) {
    Cn++;
    return;
  }
  const r = (a) => {
    a && a.trigger();
  };
  if (nl(), t === "clear")
    o.forEach(r);
  else {
    const a = se(e), y = a && el(n);
    if (a && n === "length") {
      const h = Number(s);
      o.forEach((_, w) => {
        (w === "length" || w === sn || !bt(w) && w >= h) && r(_);
      });
    } else
      switch ((n !== void 0 || o.has(void 0)) && r(o.get(n)), y && r(o.get(sn)), t) {
        case "add":
          a ? y && r(o.get("length")) : (r(o.get(Jt)), jt(e) && r(o.get(Vs)));
          break;
        case "delete":
          a || (r(o.get(Jt)), jt(e) && r(o.get(Vs)));
          break;
        case "set":
          jt(e) && r(o.get(Jt));
          break;
      }
  }
  sl();
}
function Qt(e) {
  const t = /* @__PURE__ */ pe(e);
  return t === e || (De(t, "iterate", sn), /* @__PURE__ */ Ze(e)) ? t : /* @__PURE__ */ ot(e) ? /* @__PURE__ */ Et(e) ? t.map((n) => Dt(Qe(n))) : t.map(Dt) : t.map(Qe);
}
function fs(e) {
  return De(e = /* @__PURE__ */ pe(e), "iterate", sn), e;
}
const ir = (e) => Dt(Qe(e));
function $t(e) {
  return /* @__PURE__ */ ot(e) ? /* @__PURE__ */ Et(e) ? ir : Dt : Qe;
}
const or = {
  __proto__: null,
  [Symbol.iterator]() {
    return xs(this, Symbol.iterator, $t(this));
  },
  concat(...e) {
    return Qt(this).concat(
      ...e.map((t) => se(t) ? Qt(t) : t)
    );
  },
  entries() {
    const e = $t(this);
    return xs(this, "entries", (t) => (t[1] = e(t[1]), t));
  },
  every(e, t) {
    return xt(this, "every", e, t, void 0, arguments);
  },
  filter(e, t) {
    return xt(
      this,
      "filter",
      e,
      t,
      (n) => n.map($t(this)),
      arguments
    );
  },
  find(e, t) {
    return xt(
      this,
      "find",
      e,
      t,
      // only the found item is wrapped, so read the flags only then
      (n) => $t(this)(n),
      arguments
    );
  },
  findIndex(e, t) {
    return xt(this, "findIndex", e, t, void 0, arguments);
  },
  findLast(e, t) {
    return xt(
      this,
      "findLast",
      e,
      t,
      // only the found item is wrapped, so read the flags only then
      (n) => $t(this)(n),
      arguments
    );
  },
  findLastIndex(e, t) {
    return xt(this, "findLastIndex", e, t, void 0, arguments);
  },
  // flat, flatMap could benefit from ARRAY_ITERATE but are not straight-forward to implement
  forEach(e, t) {
    return xt(this, "forEach", e, t, void 0, arguments);
  },
  includes(...e) {
    return Cs(this, "includes", e);
  },
  indexOf(...e) {
    return Cs(this, "indexOf", e);
  },
  join(e) {
    return Qt(this).join(e);
  },
  // keys() iterator only reads `length`, no optimization required
  lastIndexOf(...e) {
    return Cs(this, "lastIndexOf", e);
  },
  map(e, t) {
    return xt(this, "map", e, t, void 0, arguments);
  },
  pop() {
    return an(this, "pop");
  },
  push(...e) {
    return an(this, "push", e);
  },
  reduce(e, ...t) {
    return Cl(this, "reduce", e, t);
  },
  reduceRight(e, ...t) {
    return Cl(this, "reduceRight", e, t);
  },
  shift() {
    return an(this, "shift");
  },
  // slice could use ARRAY_ITERATE but also seems to beg for range tracking
  some(e, t) {
    return xt(this, "some", e, t, void 0, arguments);
  },
  splice(...e) {
    return an(this, "splice", e);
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
    return an(this, "unshift", e);
  },
  values() {
    return xs(this, "values", $t(this));
  }
};
function xs(e, t, n) {
  const s = fs(e), l = s[t], i = l.call(s);
  if (s !== e && !/* @__PURE__ */ Ze(e)) {
    if (i[Symbol.toStringTag] === "Array Iterator") {
      const o = Object.create(Object.getPrototypeOf(i));
      return o.next = () => xl(i.next(), n), l !== Pi[t] && Object.defineProperties(o, {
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
    i._next = i.next, i.next = () => xl(i._next(), n);
  }
  return i;
}
function xl(e, t) {
  return e.done || (e.value = t(e.value)), e;
}
const Pi = Array.prototype;
function xt(e, t, n, s, l, i) {
  const o = fs(e), r = o !== e && !/* @__PURE__ */ Ze(e), a = o[t];
  if (a !== Pi[t]) {
    const _ = a.apply(e, i);
    return r ? Qe(_) : _;
  }
  let y = n;
  if (o !== e)
    if (r) {
      const _ = $t(e);
      y = function(w, O) {
        return n.call(this, _(w), O, e);
      };
    } else n.length > 2 && (y = function(_, w) {
      return n.call(this, _, w, e);
    });
  const h = a.call(o, y, s);
  return r && l ? l(h) : h;
}
function Cl(e, t, n, s) {
  const l = fs(e), i = l !== e && !/* @__PURE__ */ Ze(e);
  let o = n, r = !1;
  if (l !== e)
    if (i) {
      const y = $t(e);
      r = s.length === 0, o = function(h, _, w) {
        return r && (r = !1, h = y(h)), n.call(this, h, y(_), w, e);
      };
    } else n.length > 3 && (o = function(y, h, _) {
      return n.call(this, y, h, _, e);
    });
  const a = l[t](o, ...s);
  return r ? $t(e)(a) : a;
}
function Cs(e, t, n) {
  const s = /* @__PURE__ */ pe(e);
  De(s, "iterate", sn);
  const l = s[t](...n);
  return (l === -1 || l === !1) && /* @__PURE__ */ al(n[0]) ? (n[0] = /* @__PURE__ */ pe(n[0]), s[t](...n)) : l;
}
function an(e, t, n = []) {
  _t(), nl();
  const s = (/* @__PURE__ */ pe(e))[t].apply(e, n);
  return sl(), kt(), s;
}
const rr = /* @__PURE__ */ Zs("__proto__,__v_isRef,__isVue"), Oi = /* @__PURE__ */ new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(bt)
);
function ar(e) {
  bt(e) || (e = String(e));
  const t = /* @__PURE__ */ pe(this);
  return De(t, "has", e), t.hasOwnProperty(e);
}
class Ii {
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
      return s === (l ? i ? yr : Fi : i ? Di : ji).get(t) || // receiver is not the reactive proxy, but has the same prototype
      // this means the receiver is a user proxy of the reactive proxy
      Object.getPrototypeOf(t) === Object.getPrototypeOf(s) ? t : void 0;
    const o = se(t);
    if (!l) {
      let a;
      if (o && (a = or[n]))
        return a;
      if (n === "hasOwnProperty")
        return ar;
    }
    const r = Reflect.get(
      t,
      n,
      // if this is a proxy wrapping a ref, return methods using the raw ref
      // as receiver so that we don't have to call `toRaw` on the ref in all
      // its class methods
      /* @__PURE__ */ Ie(t) ? t : s
    );
    if ((bt(n) ? Oi.has(n) : rr(n)) || (l || De(t, "get", n), i))
      return r;
    if (/* @__PURE__ */ Ie(r)) {
      const a = o && el(n) ? r : r.value;
      return l && me(a) ? /* @__PURE__ */ Bs(a) : a;
    }
    return me(r) ? l ? /* @__PURE__ */ Bs(r) : /* @__PURE__ */ ds(r) : r;
  }
}
class Ri extends Ii {
  constructor(t = !1) {
    super(!1, t);
  }
  set(t, n, s, l) {
    let i = t[n];
    const o = se(t) && el(n);
    if (!this._isShallow) {
      const y = /* @__PURE__ */ ot(i);
      if (!/* @__PURE__ */ Ze(s) && !/* @__PURE__ */ ot(s) && (i = /* @__PURE__ */ pe(i), s = /* @__PURE__ */ pe(s)), !o && /* @__PURE__ */ Ie(i) && !/* @__PURE__ */ Ie(s))
        return y || (i.value = s), !0;
    }
    const r = o ? Number(n) < t.length : he(t, n), a = Reflect.set(
      t,
      n,
      s,
      /* @__PURE__ */ Ie(t) ? t : l
    );
    return t === /* @__PURE__ */ pe(l) && a && (r ? vt(s, i) && Mt(t, "set", n, s) : Mt(t, "add", n, s)), a;
  }
  deleteProperty(t, n) {
    const s = he(t, n);
    t[n];
    const l = Reflect.deleteProperty(t, n);
    return l && s && Mt(t, "delete", n, void 0), l;
  }
  has(t, n) {
    const s = Reflect.has(t, n);
    return (!bt(n) || !Oi.has(n)) && De(t, "has", n), s;
  }
  ownKeys(t) {
    return De(
      t,
      "iterate",
      se(t) ? "length" : Jt
    ), Reflect.ownKeys(t);
  }
}
class ur extends Ii {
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
const cr = /* @__PURE__ */ new Ri(), fr = /* @__PURE__ */ new ur(), dr = /* @__PURE__ */ new Ri(!0);
const Hs = (e) => e, Dn = (e) => Reflect.getPrototypeOf(e);
function pr(e, t, n) {
  return function(...s) {
    const l = this.__v_raw, i = /* @__PURE__ */ pe(l), o = jt(i), r = e === "entries" || e === Symbol.iterator && o, a = e === "keys" && o, y = l[e](...s), h = n ? Hs : t ? Dt : Qe;
    return !t && De(
      i,
      "iterate",
      a ? Vs : Jt
    ), Ae(
      // inheriting all iterator properties
      Object.create(y),
      {
        // iterator protocol
        next() {
          const { value: _, done: w } = y.next();
          return w ? { value: _, done: w } : {
            value: r ? [h(_[0]), h(_[1])] : h(_),
            done: w
          };
        }
      }
    );
  };
}
function Fn(e) {
  return function(...t) {
    return e === "delete" ? !1 : e === "clear" ? void 0 : this;
  };
}
function hr(e, t) {
  const n = {
    get(l) {
      const i = this.__v_raw, o = /* @__PURE__ */ pe(i), r = /* @__PURE__ */ pe(l);
      e || (vt(l, r) && De(o, "get", l), De(o, "get", r));
      const { has: a } = Dn(o), y = t ? Hs : e ? Dt : Qe;
      if (a.call(o, l))
        return y(i.get(l));
      if (a.call(o, r))
        return y(i.get(r));
      i !== o && i.get(l);
    },
    get size() {
      const l = this.__v_raw;
      return !e && De(/* @__PURE__ */ pe(l), "iterate", Jt), l.size;
    },
    has(l) {
      const i = this.__v_raw, o = /* @__PURE__ */ pe(i), r = /* @__PURE__ */ pe(l);
      return e || (vt(l, r) && De(o, "has", l), De(o, "has", r)), l === r ? i.has(l) : i.has(l) || i.has(r);
    },
    forEach(l, i) {
      const o = this, r = o.__v_raw, a = /* @__PURE__ */ pe(r), y = t ? Hs : e ? Dt : Qe;
      return !e && De(a, "iterate", Jt), r.forEach((h, _) => l.call(i, y(h), y(_), o));
    }
  };
  return Ae(
    n,
    e ? {
      add: Fn("add"),
      set: Fn("set"),
      delete: Fn("delete"),
      clear: Fn("clear")
    } : {
      add(l) {
        const i = /* @__PURE__ */ pe(this), o = Dn(i), r = /* @__PURE__ */ pe(l), a = !t && !/* @__PURE__ */ Ze(l) && !/* @__PURE__ */ ot(l) ? r : l;
        return o.has.call(i, a) || vt(l, a) && o.has.call(i, l) || vt(r, a) && o.has.call(i, r) || (i.add(a), Mt(i, "add", a, a)), this;
      },
      set(l, i) {
        !t && !/* @__PURE__ */ Ze(i) && !/* @__PURE__ */ ot(i) && (i = /* @__PURE__ */ pe(i));
        const o = /* @__PURE__ */ pe(this), { has: r, get: a } = Dn(o);
        let y = r.call(o, l);
        y || (l = /* @__PURE__ */ pe(l), y = r.call(o, l));
        const h = a.call(o, l);
        return o.set(l, i), y ? vt(i, h) && Mt(o, "set", l, i) : Mt(o, "add", l, i), this;
      },
      delete(l) {
        const i = /* @__PURE__ */ pe(this), { has: o, get: r } = Dn(i);
        let a = o.call(i, l);
        a || (l = /* @__PURE__ */ pe(l), a = o.call(i, l)), r && r.call(i, l);
        const y = i.delete(l);
        return a && Mt(i, "delete", l, void 0), y;
      },
      clear() {
        const l = /* @__PURE__ */ pe(this), i = l.size !== 0, o = l.clear();
        return i && Mt(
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
    n[l] = pr(l, e, t);
  }), n;
}
function ol(e, t) {
  const n = hr(e, t);
  return (s, l, i) => l === "__v_isReactive" ? !e : l === "__v_isReadonly" ? e : l === "__v_isShallow" ? t : l === "__v_raw" ? s : Reflect.get(
    he(n, l) && l in s ? n : s,
    l,
    i
  );
}
const vr = {
  get: /* @__PURE__ */ ol(!1, !1)
}, mr = {
  get: /* @__PURE__ */ ol(!1, !0)
}, gr = {
  get: /* @__PURE__ */ ol(!0, !1)
};
const ji = /* @__PURE__ */ new WeakMap(), Di = /* @__PURE__ */ new WeakMap(), Fi = /* @__PURE__ */ new WeakMap(), yr = /* @__PURE__ */ new WeakMap();
function br(e) {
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
function ds(e) {
  return /* @__PURE__ */ ot(e) ? e : rl(
    e,
    !1,
    cr,
    vr,
    ji
  );
}
// @__NO_SIDE_EFFECTS__
function _r(e) {
  return rl(
    e,
    !1,
    dr,
    mr,
    Di
  );
}
// @__NO_SIDE_EFFECTS__
function Bs(e) {
  return rl(
    e,
    !0,
    fr,
    gr,
    Fi
  );
}
function rl(e, t, n, s, l) {
  if (!me(e) || e.__v_raw && !(t && e.__v_isReactive) || e.__v_skip || !Object.isExtensible(e))
    return e;
  const i = l.get(e);
  if (i)
    return i;
  const o = br(Uo(e));
  if (o === 0)
    return e;
  const r = new Proxy(
    e,
    o === 2 ? s : n
  );
  return l.set(e, r), r;
}
// @__NO_SIDE_EFFECTS__
function Et(e) {
  return /* @__PURE__ */ ot(e) ? /* @__PURE__ */ Et(e.__v_raw) : !!(e && e.__v_isReactive);
}
// @__NO_SIDE_EFFECTS__
function ot(e) {
  return !!(e && e.__v_isReadonly);
}
// @__NO_SIDE_EFFECTS__
function Ze(e) {
  return !!(e && e.__v_isShallow);
}
// @__NO_SIDE_EFFECTS__
function al(e) {
  return e ? !!e.__v_raw : !1;
}
// @__NO_SIDE_EFFECTS__
function pe(e) {
  const t = e && e.__v_raw;
  return t ? /* @__PURE__ */ pe(t) : e;
}
function kr(e) {
  return !he(e, "__v_skip") && Object.isExtensible(e) && yi(e, "__v_skip", !0), e;
}
const Qe = (e) => me(e) ? /* @__PURE__ */ ds(e) : e, Dt = (e) => me(e) ? /* @__PURE__ */ Bs(e) : e;
// @__NO_SIDE_EFFECTS__
function Ie(e) {
  return e ? e.__v_isRef === !0 : !1;
}
// @__NO_SIDE_EFFECTS__
function U(e) {
  return Ni(e, !1);
}
// @__NO_SIDE_EFFECTS__
function en(e) {
  return Ni(e, !0);
}
function Ni(e, t) {
  return /* @__PURE__ */ Ie(e) ? e : new wr(e, t);
}
class wr {
  constructor(t, n) {
    this.dep = new il(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = n ? t : /* @__PURE__ */ pe(t), this._value = n ? t : Qe(t), this.__v_isShallow = n;
  }
  get value() {
    return this.dep.track(), this._value;
  }
  set value(t) {
    const n = this._rawValue, s = this.__v_isShallow || /* @__PURE__ */ Ze(t) || /* @__PURE__ */ ot(t);
    t = s ? t : /* @__PURE__ */ pe(t), vt(t, n) && (this._rawValue = t, this._value = s ? t : Qe(t), this.dep.trigger());
  }
}
function Z(e) {
  return /* @__PURE__ */ Ie(e) ? e.value : e;
}
const xr = {
  get: (e, t, n) => t === "__v_raw" ? e : Z(Reflect.get(e, t, n)),
  set: (e, t, n, s) => {
    const l = e[t];
    return /* @__PURE__ */ Ie(l) && !/* @__PURE__ */ Ie(n) ? (l.value = n, !0) : Reflect.set(e, t, n, s);
  }
};
function Vi(e) {
  return /* @__PURE__ */ Et(e) ? e : new Proxy(e, xr);
}
class Cr {
  constructor(t, n, s) {
    this.fn = t, this.setter = n, this._value = void 0, this.dep = new il(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = Cn - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !n, this.isSSR = s;
  }
  /**
   * @internal
   */
  notify() {
    if (this.flags |= 16, !(this.flags & 8) && // avoid infinite self recursion
    Ce !== this)
      return $i(this, !0), !0;
  }
  get value() {
    const t = this.dep.track();
    return Ei(this), t && (t.version = this.dep.version), this._value;
  }
  set value(t) {
    this.setter && this.setter(t);
  }
}
// @__NO_SIDE_EFFECTS__
function Sr(e, t, n = !1) {
  let s, l;
  return oe(e) ? s = e : (s = e.get, l = e.set), new Cr(s, l, n);
}
const Nn = {}, Gn = /* @__PURE__ */ new WeakMap();
let qt;
function $r(e, t = !1, n = qt) {
  if (n) {
    let s = Gn.get(n);
    s || Gn.set(n, s = []), s.push(e);
  }
}
function Mr(e, t, n = we) {
  const { immediate: s, deep: l, once: i, scheduler: o, augmentJob: r, call: a, onStop: y } = n, h = (j) => l ? j : /* @__PURE__ */ Ze(j) || l === !1 || l === 0 ? ct(j, 1) : ct(j);
  let _, w, O, S, L = !1, F = !1;
  if (/* @__PURE__ */ Ie(e) ? (w = () => e.value, L = /* @__PURE__ */ Ze(e)) : /* @__PURE__ */ Et(e) ? (w = () => h(e), L = !0) : se(e) ? (F = !0, L = e.some((j) => /* @__PURE__ */ Et(j) || /* @__PURE__ */ Ze(j)), w = () => e.map((j) => {
    if (/* @__PURE__ */ Ie(j))
      return j.value;
    if (/* @__PURE__ */ Et(j))
      return h(j);
    if (oe(j))
      return a ? a(j, 2) : j();
  })) : oe(e) ? t ? w = a ? () => a(e, 2) : e : w = () => {
    if (O) {
      _t();
      try {
        O();
      } finally {
        kt();
      }
    }
    const j = qt;
    qt = _;
    try {
      return a ? a(e, 3, [S]) : e(S);
    } finally {
      qt = j;
    }
  } : w = yt, t && l) {
    const j = w, K = l === !0 ? 1 / 0 : l;
    w = () => ct(j(), F ? K + 1 : K);
  }
  const J = xi(), D = () => {
    _.stop(), J && J.active && Qs(J.effects, _);
  };
  let z = !1;
  if (i && t) {
    const j = t;
    t = (...K) => {
      z = !0;
      try {
        return j(...K);
      } finally {
        D();
      }
    };
  }
  let E = F ? new Array(e.length).fill(Nn) : Nn;
  const G = (j) => {
    if (!(z || !(_.flags & 1) || !_.dirty && !j))
      if (t) {
        const K = _.run();
        if (j || l || L || (F ? K.some((N, R) => vt(N, E[R])) : vt(K, E))) {
          const N = qt;
          _t();
          try {
            O && O(), qt = _;
            const R = [
              K,
              // pass undefined as the old value when it's changed for the first time
              E === Nn ? void 0 : F && E[0] === Nn ? [] : E,
              S
            ];
            E = K, a ? a(t, 3, R) : (
              // @ts-expect-error
              t(...R)
            );
          } finally {
            qt = N, kt();
          }
        }
      } else
        _.run();
  };
  return r && r(G), _ = new Ci(w), _.scheduler = o ? () => o(G, !1) : G, S = (j) => $r(j, !1, _), O = _.onStop = () => {
    const j = Gn.get(_);
    if (j) {
      if (a)
        a(j, 4);
      else
        for (const K of j) K();
      Gn.delete(_);
    }
  }, y && (_.onStop = () => {
    O(), y();
  }), t ? s ? G(!0) : E = _.run() : o ? o(G.bind(null, !0), !0) : _.run(), D.pause = _.pause.bind(_), D.resume = _.resume.bind(_), D.stop = D, D;
}
function ct(e, t = 1 / 0, n) {
  if (t <= 0 || !me(e) || e.__v_skip || (n = n || /* @__PURE__ */ new Map(), (n.get(e) || 0) >= t))
    return e;
  if (n.set(e, t), t--, /* @__PURE__ */ Ie(e))
    ct(e.value, t, n);
  else if (se(e))
    if (/* @__PURE__ */ Et(e) && !/* @__PURE__ */ ot(e) && !/* @__PURE__ */ Ze(e)) {
      const s = /* @__PURE__ */ pe(e);
      De(s, "iterate", sn);
      for (let l = 0; l < s.length; l++) {
        const i = s[l];
        ct(/* @__PURE__ */ Ie(i) ? i : Qe(i), t, n);
      }
    } else
      for (let s = 0; s < e.length; s++)
        ct(e[s], t, n);
  else if (At(e) || jt(e))
    e.forEach((s) => {
      ct(s, t, n);
    });
  else if (gi(e)) {
    for (const l in e)
      ct(e[l], t, n);
    const s = /* @__PURE__ */ pe(e);
    for (const l of Object.getOwnPropertySymbols(s))
      Object.prototype.propertyIsEnumerable.call(s, l) && ct(e[l], t, n);
  }
  return e;
}
function Rn(e, t, n, s) {
  try {
    return s ? e(...s) : e();
  } catch (l) {
    ps(l, t, n);
  }
}
function tt(e, t, n, s) {
  if (oe(e)) {
    const l = Rn(e, t, n, s);
    return l && vi(l) && l.catch((i) => {
      ps(i, t, n, void 0, !0);
    }), l;
  }
  if (se(e)) {
    const l = [];
    for (let i = 0; i < e.length; i++)
      l.push(tt(e[i], t, n, s));
    return l;
  }
}
function ps(e, t, n, s = !0, l = !1) {
  const i = t ? t.vnode : null, { errorHandler: o, throwUnhandledErrorInProduction: r } = t && t.appContext.config || we;
  if (t) {
    let a = t.parent;
    const y = t.proxy, h = `https://vuejs.org/error-reference/#runtime-${n}`;
    for (; a; ) {
      const _ = a.ec;
      if (_ && !a.isUnmounted && // Async failures may outlive stopped scopes whose unmount effects
      // are deferred or discarded by Suspense.
      (!l || a.scope.active)) {
        for (let w = 0; w < _.length; w++)
          if (_[w](e, y, h) === !1)
            return;
      }
      a = a.parent;
    }
    if (o) {
      _t(), Rn(o, null, 10, [
        e,
        y,
        h
      ]), kt();
      return;
    }
  }
  Tr(e, n, i, s, r);
}
function Tr(e, t, n, s = !0, l = !1) {
  if (l)
    throw e;
  console.error(e);
}
const Ue = [];
let lt = -1;
const ft = [];
let It = null, tn = 0;
const Hi = /* @__PURE__ */ Promise.resolve();
let Jn = null;
function Zt(e) {
  const t = Jn || Hi;
  return e ? t.then(this ? e.bind(this) : e) : t;
}
function Er(e) {
  let t = lt + 1, n = Ue.length;
  for (; t < n; ) {
    const s = t + n >>> 1, l = Ue[s], i = Sn(l);
    i < e || i === e && l.flags & 2 ? t = s + 1 : n = s;
  }
  return t;
}
function hs(e) {
  if (!(e.flags & 1)) {
    const t = Sn(e), n = Ue[Ue.length - 1];
    !n || // fast path when the job id is larger than the tail
    !(e.flags & 2) && t >= Sn(n) ? Ue.push(e) : Ue.splice(Er(t), 0, e), e.flags |= 1, Bi();
  }
}
function Bi() {
  Jn || (Jn = Hi.then(Wi));
}
function Ar(e) {
  if (!se(e))
    It && e.id === -1 ? It.splice(tn + 1, 0, e) : e.flags & 1 || (ft.push(e), e.flags |= 1);
  else
    for (let t = 0; t < e.length; t++)
      ft.push(e[t]);
  Bi();
}
function Ui(e, t, n, s = lt + 1) {
  for (; s < Ue.length; s++) {
    const l = Ue[s];
    if (l && l.flags & 2) {
      if (e && l.id !== e.uid || t !== void 0 && !(l.id >= t))
        continue;
      Ue.splice(s, 1), s = e ? s - 1 : lt, l.flags & 4 && (l.flags &= -2), l(), l.flags & 4 || (l.flags &= -2);
    }
  }
}
function Ki(e, t, n = 0) {
  if (ft.length) {
    let s = ft, l = 0;
    if (t) {
      s = [];
      for (let o = 0; o < ft.length; o++) {
        const r = ft[o];
        (r.i !== void 0 ? !r.i || r.i.uid < n : t.has(r)) ? ft[l++] = r : s.push(r);
      }
    }
    const i = [...new Set(s)].sort((o, r) => Sn(o) - Sn(r));
    if (ft.length = l, It) {
      for (let o = 0; o < i.length; o++)
        It.push(i[o]);
      return;
    }
    for (It = i, tn = 0; tn < It.length; tn++) {
      const o = It[tn];
      o.flags & 4 && (o.flags &= -2), o.flags & 8 || o(), o.flags &= -2;
    }
    It = null, tn = 0;
  }
}
let Ss = !1;
function Lr(e, t) {
  if (Ss) {
    e();
    return;
  }
  const n = t === void 0 ? void 0 : new Set(ft);
  e(), Ss = !0;
  try {
    Ui(void 0, t), Ki(void 0, n, t);
  } finally {
    Ss = !1;
  }
}
const Sn = (e) => e.id == null ? e.flags & 2 ? -1 : 1 / 0 : e.id;
function Wi(e) {
  try {
    for (lt = 0; lt < Ue.length; lt++) {
      const t = Ue[lt];
      t && !(t.flags & 8) && (t.flags & 4 && (t.flags &= -2), Rn(
        t,
        t.i,
        t.i ? 15 : 14
      ), t.flags & 4 || (t.flags &= -2));
    }
  } finally {
    for (; lt < Ue.length; lt++) {
      const t = Ue[lt];
      t && (t.flags &= -2);
    }
    lt = -1, Ue.length = 0, Ki(), Jn = null, (Ue.length || ft.length) && Wi();
  }
}
let Xe = null, qi = null;
function Xn(e) {
  const t = Xe;
  return Xe = e, qi = e && e.type.__scopeId || null, t;
}
function Us(e, t = Xe, n) {
  if (!t || e._n)
    return e;
  const s = (...l) => {
    s._d && es(-1);
    const i = Xn(t), o = Yt.length;
    let r;
    try {
      r = e(...l);
    } finally {
      for (let a = Yt.length; a > o; a--) _o();
      Xn(i), s._d && es(1);
    }
    return r;
  };
  return s._n = !0, s._c = !0, s._d = !0, s;
}
function Je(e, t) {
  if (Xe === null)
    return e;
  const n = bs(Xe), s = e.dirs || (e.dirs = []);
  for (let l = 0; l < t.length; l++) {
    const i = t[l];
    let o = i[0];
    const r = i[1], a = i[2], y = i[3] === void 0 ? we : i[3];
    o && (oe(o) && (o = {
      mounted: o,
      updated: o
    }), o.deep && ct(r), s.push({
      dir: o,
      instance: n,
      value: r,
      oldValue: void 0,
      arg: a,
      modifiers: y
    }));
  }
  return e;
}
function Ht(e, t, n, s) {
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
    o ? a.oldValue = o[r].value : s === "mounted" && a.oldValue !== void 0 && (a = Ae({}, a, { oldValue: void 0 }));
    let y = a.dir[s];
    y && (_t(), tt(y, n, 8, [
      e.el,
      a,
      l,
      t
    ]), kt());
  }
}
function Pr(e, t) {
  if (Fe) {
    let n = Fe.provides;
    const s = Fe.parent && Fe.parent.provides;
    s === n && (n = Fe.provides = Object.create(s)), n[e] = t;
  }
}
function qn(e, t, n = !1) {
  const s = So();
  if (s || nn) {
    let l = nn ? nn._context.provides : s ? s.parent == null || s.ce ? s.vnode.appContext && s.vnode.appContext.provides : s.parent.provides : void 0;
    if (l && e in l)
      return l[e];
    if (arguments.length > 1)
      return n && oe(t) ? t.call(s && s.proxy) : t;
  }
}
const Or = /* @__PURE__ */ Symbol.for("v-scx"), Ir = () => qn(Or);
function yn(e, t, n) {
  return zi(e, t, n);
}
function zi(e, t, n = we) {
  const { immediate: s, deep: l, flush: i, once: o } = n, r = Ae({}, n), a = t && s || !t && i !== "post";
  let y;
  if (Ln) {
    if (i === "sync") {
      const S = Ir();
      y = S.__watcherHandles || (S.__watcherHandles = []);
    } else if (!a) {
      const S = () => {
      };
      return S.stop = yt, S.resume = yt, S.pause = yt, S;
    }
  }
  let h = Fe, _;
  if (h && xi() !== h.scope)
    if (h.scope.active) {
      const S = h.scope.run(() => new wi());
      S.run(
        () => nr(
          () => (
            // deferred: the watchers this unmount stops still report to the owner
            Promise.resolve().then(() => {
              h = null, _ && (_.i = null);
            })
          )
        )
      ), r.onStop = () => S.stop();
    } else
      h = null;
  r.call = (S, L, F) => tt(S, h, L, F);
  let w = !1;
  i === "post" ? r.scheduler = (S) => {
    S.i = h, He(S, h && h.suspense);
  } : i !== "sync" && (w = !0, r.scheduler = (S, L) => {
    L ? S() : hs(S);
  }), r.augmentJob = (S) => {
    _ = S, t && (S.flags |= 4), w && (S.flags |= 2, h && (S.id = h.uid, S.i = h));
  };
  const O = Mr(e, t, r);
  return Ln && (y ? y.push(O) : a && O()), O;
}
function Rr(e, t, n) {
  const s = this.proxy, l = $e(e) ? e.includes(".") ? Gi(s, e) : () => s[e] : e.bind(s, s);
  let i;
  oe(t) ? i = t : (i = t.handler, n = t);
  const o = jn(this), r = zi(l, i.bind(s), n);
  return o(), r;
}
function Gi(e, t) {
  const n = t.split(".");
  return () => {
    let s = e;
    for (let l = 0; l < n.length && s; l++)
      s = s[n[l]];
    return s;
  };
}
const jr = /* @__PURE__ */ Symbol("_vte"), vs = (e) => e.__isTeleport, ze = /* @__PURE__ */ Symbol("_leaveCb"), un = /* @__PURE__ */ Symbol("_enterCb");
function Dr() {
  const e = {
    isMounted: !1,
    isLeaving: !1,
    isUnmounting: !1,
    leavingVNodes: /* @__PURE__ */ new Map()
  };
  return ul(() => {
    e.isMounted = !0;
  }), cl(() => {
    e.isUnmounting = !0;
  }), e;
}
const et = [Function, Array], Ji = {
  mode: String,
  appear: Boolean,
  persisted: Boolean,
  // enter
  onBeforeEnter: et,
  onEnter: et,
  onAfterEnter: et,
  onEnterCancelled: et,
  // leave
  onBeforeLeave: et,
  onLeave: et,
  onAfterLeave: et,
  onLeaveCancelled: et,
  // appear
  onBeforeAppear: et,
  onAppear: et,
  onAfterAppear: et,
  onAppearCancelled: et
}, Fr = {
  name: "BaseTransition",
  props: Ji,
  setup(e, { slots: t }) {
    const n = So(), s = Dr();
    return () => {
      const l = t.default && Zi(t.default(), !0), i = l && l.length ? Xi(l) : (
        // Keep explicit default-slot conditionals on the same transition path
        // as regular v-if branches, which render a comment placeholder.
        n.subTree ? te() : void 0
      );
      if (!i)
        return;
      const o = /* @__PURE__ */ pe(e), { mode: r } = o;
      if (s.isLeaving)
        return $s(i);
      const a = Yn(i);
      if (!a)
        return $s(i);
      const y = Ks(
        a,
        o,
        s,
        n
      );
      a.type !== Ne && Xt(a, y);
      let h = n.subTree && Yn(n.subTree);
      if (h && h.type !== Ne && !zt(h, a) && $n(n.subTree)) {
        let _ = Ks(
          h,
          o,
          s,
          n
        );
        if (Xt(h, _), r === "out-in" && a.type !== Ne)
          return s.isLeaving = !0, _.afterLeave = () => {
            if (s.isLeaving = !1, !(n.job.flags & 8))
              if (n.effect.flags & 2) {
                const w = () => {
                  n.job.flags & 8 || n.update();
                };
                w.i = n, hs(w);
              } else
                n.update();
            delete _.afterLeave, h = void 0;
          }, $s(i);
        r === "in-out" && a.type !== Ne ? _.delayLeave = (w, O, S) => {
          const L = Yi(
            s,
            h
          );
          L[String(h.key)] = h, w[ze] = () => {
            O(), w[ze] = void 0, delete y.delayedLeave, delete _.delayLeave, h = void 0;
          }, y.delayedLeave = () => {
            S(), delete y.delayedLeave, delete _.delayLeave, h = void 0;
          };
        } : h = void 0;
      } else h && (h = void 0);
      return i;
    };
  }
};
function Xi(e) {
  let t = e[0];
  if (e.length > 1) {
    for (const n of e)
      if (n.type !== Ne) {
        t = n;
        break;
      }
  }
  return t;
}
const Nr = Fr;
function Yi(e, t) {
  const { leavingVNodes: n } = e;
  let s = n.get(t.type);
  return s || (s = /* @__PURE__ */ Object.create(null), n.set(t.type, s)), s;
}
function Ks(e, t, n, s) {
  const {
    appear: l,
    mode: i,
    persisted: o = !1,
    onBeforeEnter: r,
    onEnter: a,
    onAfterEnter: y,
    onEnterCancelled: h,
    onBeforeLeave: _,
    onLeave: w,
    onAfterLeave: O,
    onLeaveCancelled: S,
    onBeforeAppear: L,
    onAppear: F,
    onAfterAppear: J,
    onAppearCancelled: D
  } = t, z = String(e.key), E = Yi(n, e), G = (N, R) => {
    N && tt(
      N,
      s,
      9,
      R
    );
  }, j = (N, R) => {
    const W = R[1];
    G(N, R), se(N) ? N.every((B) => B.length <= 1) && W() : N.length <= 1 && W();
  }, K = {
    mode: i,
    persisted: o,
    beforeEnter(N) {
      let R = r;
      if (!n.isMounted)
        if (l)
          R = L || r;
        else
          return;
      N[ze] && N[ze](
        !0
        /* cancelled */
      );
      const W = E[z];
      if (W && zt(e, W)) {
        let B = W.el[ze];
        if (!B) {
          const I = $n(W);
          B = I && I.el[ze];
        }
        B && B();
      }
      G(R, [N]);
    },
    enter(N) {
      if (N[ze]) {
        K.delayedLeave && K.delayedLeave();
        return;
      }
      let R = a, W = y, B = h;
      if (!n.isMounted)
        if (l)
          R = F || a, W = J || y, B = D || h;
        else
          return;
      let I = !1;
      N[un] = (le) => {
        I || (I = !0, le ? G(B, [N]) : G(W, [N]), K.delayedLeave && K.delayedLeave(), N[un] = void 0);
      };
      const Q = N[un].bind(null, !1);
      R ? j(R, [N, Q]) : Q();
    },
    leave(N, R) {
      const W = String(e.key);
      if (N[un] && N[un](
        !0
        /* cancelled */
      ), n.isUnmounting)
        return R();
      G(_, [N]);
      let B = !1;
      N[ze] = (Q) => {
        B || (B = !0, R(), Q ? G(S, [N]) : G(O, [N]), N[ze] = void 0, E[W] === e && delete E[W]);
      };
      const I = N[ze].bind(null, !1);
      E[W] = e, w ? j(w, [N, I]) : I();
    },
    clone(N) {
      const R = Ks(N, t, n, s);
      return R.afterLeave = () => {
        K.afterLeave && K.afterLeave();
      }, R.delayLeave = (W, B, I) => {
        K.delayLeave ? K.delayLeave(W, B, I) : I();
      }, R.delayedLeave = () => {
        K.delayedLeave && K.delayedLeave();
      }, R;
    }
  };
  return K;
}
function $s(e) {
  if (ms(e))
    return e = Ft(e), e.children = null, e;
}
function Yn(e) {
  if (!ms(e))
    return vs(e.type) && e.children ? Xi(e.children) : e;
  if (e.component)
    return e.component.subTree;
  const { shapeFlag: t, children: n } = e;
  if (n) {
    if (t & 16)
      return n[0];
    if (t & 32 && oe(n.default))
      return n.default();
  }
}
function Xt(e, t) {
  if (e.shapeFlag & 6 && e.component) {
    e.transition = t;
    const n = e.component.subTree;
    Xt(
      vs(n.type) && Yn(n) || n,
      t
    );
  } else if (e.shapeFlag & 128) {
    const n = e.suspense;
    if (n) {
      const s = n.isHydrating ? n.pendingBranch : n.activeBranch;
      s && Xt(s, t.clone(s));
    } else
      e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback);
  } else if (e.transition = t, e.type === ue && se(e.children)) {
    const n = oo(e.children, !1);
    n && Xt(n, t);
  }
}
function Zi(e, t = !1, n) {
  let s = [], l = 0;
  for (let i = 0; i < e.length; i++) {
    let o = e[i];
    const r = n == null ? o.key : String(n) + String(o.key != null ? o.key : i);
    o.type === ue ? (o.patchFlag & 128 && l++, s = s.concat(
      Zi(o.children, t, r)
    )) : (t || o.type !== Ne) && s.push(r != null ? Ft(o, { key: r }) : o);
  }
  if (l > 1)
    for (let i = 0; i < s.length; i++)
      s[i].patchFlag = -2;
  return s;
}
function $n(e) {
  if (e.component)
    return $n(e.component.subTree);
  if (e.type === ue) {
    const t = se(e.children) && oo(e.children, !1);
    return t ? $n(t) : void 0;
  }
  if (e.type !== Ne)
    return e;
}
// @__NO_SIDE_EFFECTS__
function rn(e, t) {
  return oe(e) ? (
    // #8236: extend call and options.name access are considered side-effects
    // by Rollup, so we have to wrap it in a pure-annotated IIFE.
    Ae({ name: e.name }, t, { setup: e })
  ) : e;
}
function Qi(e) {
  e.ids = [e.ids[0] + e.ids[2]++ + "-", 0, 0];
}
function Sl(e, t) {
  let n;
  return !!((n = Object.getOwnPropertyDescriptor(e, t)) && !n.configurable);
}
const Zn = /* @__PURE__ */ new WeakMap();
function bn(e, t, n, s, l = !1) {
  if (se(e)) {
    e.forEach(
      (L, F) => bn(
        L,
        t && (se(t) ? t[F] : t),
        n,
        s,
        l
      )
    );
    return;
  }
  if (_n(s) && !l) {
    s.shapeFlag & 512 && s.type.__asyncResolved && s.component.subTree.component && bn(e, t, n, s.component.subTree);
    return;
  }
  const i = s.shapeFlag & 4 ? bs(s.component) : s.el, o = l ? null : i, { i: r, r: a } = e, y = t && t.r, h = r.refs === we ? r.refs = {} : r.refs, _ = r.setupState, w = /* @__PURE__ */ pe(_), O = _ === we ? hi : (L) => Sl(h, L) ? !1 : he(w, L), S = (L, F) => !(F && Sl(h, F));
  if (y != null && y !== a) {
    if ($l(t), $e(y))
      h[y] = null, O(y) && (_[y] = null);
    else if (/* @__PURE__ */ Ie(y)) {
      const L = t;
      S(y, L.k) && (y.value = null), L.k && (h[L.k] = null);
    }
  }
  if (oe(a))
    Rn(a, r, 12, [o, h]);
  else {
    const L = $e(a), F = /* @__PURE__ */ Ie(a);
    if (L || F) {
      const J = () => {
        if (e.f) {
          const D = L ? O(a) ? _[a] : h[a] : S() || !e.k ? a.value : h[e.k];
          if (l)
            se(D) && Qs(D, i);
          else if (se(D))
            D.includes(i) || D.push(i);
          else if (L)
            h[a] = [i], O(a) && (_[a] = h[a]);
          else {
            const z = [i];
            S(a, e.k) && (a.value = z), e.k && (h[e.k] = z);
          }
        } else L ? (h[a] = o, O(a) && (_[a] = o)) : F && (S(a, e.k) && (a.value = o), e.k && (h[e.k] = o));
      };
      if (o) {
        const D = () => {
          J(), Zn.delete(e);
        };
        D.id = -1, Zn.set(e, D), He(D, n);
      } else
        $l(e), J();
    }
  }
}
function $l(e) {
  const t = Zn.get(e);
  t && (t.flags |= 8, Zn.delete(e));
}
cs().requestIdleCallback;
cs().cancelIdleCallback;
const _n = (e) => !!e.type.__asyncLoader, ms = (e) => e.type.__isKeepAlive;
function Vr(e, t) {
  eo(e, "a", t);
}
function Hr(e, t) {
  eo(e, "da", t);
}
function eo(e, t, n = Fe) {
  const s = e.__wdc || (e.__wdc = () => {
    let l = n;
    for (; l; ) {
      if (l.isDeactivated)
        return;
      l = l.parent;
    }
    return e();
  });
  if (Mn(t, s, n), n) {
    let l = n.parent;
    for (; l && l.parent; )
      ms(l.parent.vnode) && Br(s, t, n, l), l = l.parent;
  }
}
function Br(e, t, n, s) {
  const l = Mn(
    t,
    e,
    s,
    !0
    /* prepend */
  ), i = Mn(
    "um",
    () => Qs(s[t], l),
    n
  );
  i.flags = 16;
}
function Mn(e, t, n = Fe, s = !1) {
  if (n) {
    const l = n[e] || (n[e] = []), i = t.__weh || (t.__weh = (...o) => {
      _t();
      const r = jn(n), a = tt(t, n, e, o);
      return r(), kt(), a;
    });
    return s ? l.unshift(i) : l.push(i), i;
  }
}
const Pt = (e) => (t, n = Fe) => {
  (!Ln || e === "sp") && Mn(e, (...s) => t(...s), n);
}, Ur = Pt("bm"), ul = Pt("m"), Kr = Pt(
  "bu"
), Wr = Pt("u"), cl = Pt(
  "bum"
), qr = Pt("um"), zr = Pt(
  "sp"
), Gr = Pt("rtg"), Jr = Pt("rtc");
function Xr(e, t = Fe) {
  Mn("ec", e, t);
}
const Yr = "components", to = /* @__PURE__ */ Symbol.for("v-ndc");
function Zr(e) {
  return $e(e) ? Qr(Yr, e, !1) || e : e || to;
}
function Qr(e, t, n = !0, s = !1) {
  const l = Xe || Fe;
  if (l) {
    const i = l.type;
    {
      const r = Da(
        i,
        !1
      );
      if (r && (r === t || r === We(t) || r === us(We(t))))
        return i;
    }
    const o = (
      // local registration
      // check instance[type] first which is resolved for options API
      Ml(l[e] || i[e], t) || // global registration
      Ml(l.appContext[e], t)
    );
    return !o && s ? i : o;
  }
}
function Ml(e, t) {
  return e && (e[t] || e[We(t)] || e[us(We(t))]);
}
function Be(e, t, n, s) {
  let l;
  const i = n, o = se(e);
  if (o || $e(e)) {
    const r = o && /* @__PURE__ */ Et(e);
    let a = !1, y = !1;
    r && (a = !/* @__PURE__ */ Ze(e), y = /* @__PURE__ */ ot(e), e = fs(e)), l = new Array(e.length);
    for (let h = 0, _ = e.length; h < _; h++)
      l[h] = t(
        a ? y ? Dt(Qe(e[h])) : Qe(e[h]) : e[h],
        h,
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
      for (let a = 0, y = r.length; a < y; a++) {
        const h = r[a];
        l[a] = t(e[h], h, a, i);
      }
    }
  else
    l = [];
  return l;
}
const Ws = (e) => e ? $o(e) ? bs(e) : Ws(e.parent) : null, kn = (
  // Move PURE marker to new line to workaround compiler discarding it
  // due to type annotation
  /* @__PURE__ */ Ae(/* @__PURE__ */ Object.create(null), {
    $: (e) => e,
    $el: (e) => e.vnode.el,
    $data: (e) => e.data,
    $props: (e) => e.props,
    $attrs: (e) => e.attrs,
    $slots: (e) => e.slots,
    $refs: (e) => e.refs,
    $parent: (e) => Ws(e.parent),
    $root: (e) => Ws(e.root),
    $host: (e) => e.ce,
    $emit: (e) => e.emit,
    $options: (e) => so(e),
    $forceUpdate: (e) => e.f || (e.f = () => {
      hs(e.update);
    }),
    $nextTick: (e) => e.n || (e.n = Zt.bind(e.proxy)),
    $watch: (e) => Rr.bind(e)
  })
), Ms = (e, t) => e !== we && !e.__isScriptSetup && he(e, t), ea = {
  get({ _: e }, t) {
    if (t === "__v_skip")
      return !0;
    const { ctx: n, setupState: s, data: l, props: i, accessCache: o, type: r, appContext: a } = e;
    if (t[0] !== "$") {
      const w = o[t];
      if (w !== void 0)
        switch (w) {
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
        if (Ms(s, t))
          return o[t] = 1, s[t];
        if (l !== we && he(l, t))
          return o[t] = 2, l[t];
        if (he(i, t))
          return o[t] = 3, i[t];
        if (n !== we && he(n, t))
          return o[t] = 4, n[t];
        qs && (o[t] = 0);
      }
    }
    const y = kn[t];
    let h, _;
    if (y)
      return t === "$attrs" && De(e.attrs, "get", ""), y(e);
    if (
      // css module (injected by vue-loader)
      (h = r.__cssModules) && (h = h[t])
    )
      return h;
    if (n !== we && he(n, t))
      return o[t] = 4, n[t];
    if (
      // global properties
      _ = a.config.globalProperties, he(_, t)
    )
      return _[t];
  },
  set({ _: e }, t, n) {
    const { data: s, setupState: l, ctx: i } = e;
    return Ms(l, t) ? (l[t] = n, !0) : s !== we && he(s, t) ? (s[t] = n, !0) : he(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (i[t] = n, !0);
  },
  has({
    _: { data: e, setupState: t, accessCache: n, ctx: s, appContext: l, props: i, type: o }
  }, r) {
    let a;
    return !!(n[r] || e !== we && r[0] !== "$" && he(e, r) || Ms(t, r) || he(i, r) || he(s, r) || he(kn, r) || he(l.config.globalProperties, r) || (a = o.__cssModules) && a[r]);
  },
  defineProperty(e, t, n) {
    return n.get != null ? e._.accessCache[t] = 0 : he(n, "value") && this.set(e, t, n.value, null), Reflect.defineProperty(e, t, n);
  }
};
function Tl(e) {
  return se(e) ? e.reduce(
    (t, n) => (t[n] = null, t),
    {}
  ) : e;
}
let qs = !0;
function ta(e) {
  const t = so(e), n = e.proxy, s = e.ctx;
  qs = !1, t.beforeCreate && El(t.beforeCreate, e, "bc");
  const {
    // state
    data: l,
    computed: i,
    methods: o,
    watch: r,
    provide: a,
    inject: y,
    // lifecycle
    created: h,
    beforeMount: _,
    mounted: w,
    beforeUpdate: O,
    updated: S,
    activated: L,
    deactivated: F,
    beforeDestroy: J,
    beforeUnmount: D,
    destroyed: z,
    unmounted: E,
    render: G,
    renderTracked: j,
    renderTriggered: K,
    errorCaptured: N,
    serverPrefetch: R,
    // public API
    expose: W,
    inheritAttrs: B,
    // assets
    components: I,
    directives: Q,
    filters: le
  } = t;
  if (y && na(y, s, null), o)
    for (const re in o) {
      const ne = o[re];
      oe(ne) && (s[re] = ne.bind(n));
    }
  if (l) {
    const re = l.call(n, n);
    me(re) && (e.data = /* @__PURE__ */ ds(re));
  }
  if (qs = !0, i)
    for (const re in i) {
      const ne = i[re], ge = oe(ne) ? ne.bind(n, n) : oe(ne.get) ? ne.get.bind(n, n) : yt, de = !oe(ne) && oe(ne.set) ? ne.set.bind(n) : yt, ve = Me({
        get: ge,
        set: de
      });
      Object.defineProperty(s, re, {
        enumerable: !0,
        configurable: !0,
        get: () => ve.value,
        set: (Se) => ve.value = Se
      });
    }
  if (r)
    for (const re in r)
      no(r[re], s, n, re);
  if (a) {
    const re = oe(a) ? a.call(n) : a;
    Reflect.ownKeys(re).forEach((ne) => {
      Pr(ne, re[ne]);
    });
  }
  h && El(h, e, "c");
  function ee(re, ne) {
    se(ne) ? ne.forEach((ge) => re(ge.bind(n))) : ne && re(ne.bind(n));
  }
  if (ee(Ur, _), ee(ul, w), ee(Kr, O), ee(Wr, S), ee(Vr, L), ee(Hr, F), ee(Xr, N), ee(Jr, j), ee(Gr, K), ee(cl, D), ee(qr, E), ee(zr, R), se(W))
    if (W.length) {
      const re = e.exposed || (e.exposed = {});
      W.forEach((ne) => {
        Object.defineProperty(re, ne, {
          get: () => n[ne],
          set: (ge) => n[ne] = ge,
          enumerable: !0
        });
      });
    } else e.exposed || (e.exposed = {});
  G && e.render === yt && (e.render = G), B != null && (e.inheritAttrs = B), I && (e.components = I), Q && (e.directives = Q), R && Qi(e);
}
function na(e, t, n = yt) {
  se(e) && (e = zs(e));
  for (const s in e) {
    const l = e[s];
    let i;
    me(l) ? "default" in l ? i = qn(
      l.from || s,
      l.default,
      !0
    ) : i = qn(l.from || s) : i = qn(l), /* @__PURE__ */ Ie(i) ? Object.defineProperty(t, s, {
      enumerable: !0,
      configurable: !0,
      get: () => i.value,
      set: (o) => i.value = o
    }) : t[s] = i;
  }
}
function El(e, t, n) {
  tt(
    se(e) ? e.map((s) => s.bind(t.proxy)) : e.bind(t.proxy),
    t,
    n
  );
}
function no(e, t, n, s) {
  let l = s.includes(".") ? Gi(n, s) : () => n[s];
  if ($e(e)) {
    const i = t[e];
    oe(i) && yn(l, i);
  } else if (oe(e))
    yn(l, e.bind(n));
  else if (me(e))
    if (se(e))
      e.forEach((i) => no(i, t, n, s));
    else {
      const i = oe(e.handler) ? e.handler.bind(n) : t[e.handler];
      oe(i) && yn(l, i, e);
    }
}
function so(e) {
  const t = e.type, { mixins: n, extends: s } = t, {
    mixins: l,
    optionsCache: i,
    config: { optionMergeStrategies: o }
  } = e.appContext, r = i.get(t);
  let a;
  return r ? a = r : !l.length && !n && !s ? a = t : (a = {}, l.length && l.forEach(
    (y) => Qn(a, y, o, !0)
  ), Qn(a, t, o)), me(t) && i.set(t, a), a;
}
function Qn(e, t, n, s = !1) {
  const { mixins: l, extends: i } = t;
  i && Qn(e, i, n, !0), l && l.forEach(
    (o) => Qn(e, o, n, !0)
  );
  for (const o in t)
    if (!(s && o === "expose")) {
      const r = sa[o] || n && n[o];
      e[o] = r ? r(e[o], t[o]) : t[o];
    }
  return e;
}
const sa = {
  data: Al,
  props: Ll,
  emits: Ll,
  // objects
  methods: pn,
  computed: pn,
  // lifecycle
  beforeCreate: Ve,
  created: Ve,
  beforeMount: Ve,
  mounted: Ve,
  beforeUpdate: Ve,
  updated: Ve,
  beforeDestroy: Ve,
  beforeUnmount: Ve,
  destroyed: Ve,
  unmounted: Ve,
  activated: Ve,
  deactivated: Ve,
  errorCaptured: Ve,
  serverPrefetch: Ve,
  // assets
  components: pn,
  directives: pn,
  // watch
  watch: ia,
  // provide / inject
  provide: Al,
  inject: la
};
function Al(e, t) {
  return t ? e ? function() {
    return Ae(
      oe(e) ? e.call(this, this) : e,
      oe(t) ? t.call(this, this) : t
    );
  } : t : e;
}
function la(e, t) {
  return pn(zs(e), zs(t));
}
function zs(e) {
  if (se(e)) {
    const t = {};
    for (let n = 0; n < e.length; n++)
      t[e[n]] = e[n];
    return t;
  }
  return e;
}
function Ve(e, t) {
  return e ? [...new Set([].concat(e, t))] : t;
}
function pn(e, t) {
  return e ? Ae(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function Ll(e, t) {
  return e ? se(e) && se(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : Ae(
    /* @__PURE__ */ Object.create(null),
    Tl(e),
    Tl(t ?? {})
  ) : t;
}
function ia(e, t) {
  if (!e) return t;
  if (!t) return e;
  const n = Ae(/* @__PURE__ */ Object.create(null), e);
  for (const s in t)
    n[s] = Ve(e[s], t[s]);
  return n;
}
function lo() {
  return {
    app: null,
    config: {
      isNativeTag: hi,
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
let oa = 0;
function ra(e, t) {
  return function(s, l = null) {
    oe(s) || (s = Ae({}, s)), l != null && !me(l) && (l = null);
    const i = lo(), o = /* @__PURE__ */ new WeakSet(), r = [];
    let a = !1;
    const y = i.app = {
      _uid: oa++,
      _component: s,
      _props: l,
      _container: null,
      _context: i,
      _instance: null,
      version: Na,
      get config() {
        return i.config;
      },
      set config(h) {
      },
      use(h, ..._) {
        return o.has(h) || (h && oe(h.install) ? (o.add(h), h.install(y, ..._)) : oe(h) && (o.add(h), h(y, ..._))), y;
      },
      mixin(h) {
        return i.mixins.includes(h) || i.mixins.push(h), y;
      },
      component(h, _) {
        return _ ? (i.components[h] = _, y) : i.components[h];
      },
      directive(h, _) {
        return _ ? (i.directives[h] = _, y) : i.directives[h];
      },
      mount(h, _, w) {
        if (!a) {
          const O = y._ceVNode || X(s, l);
          return O.appContext = i, w === !0 ? w = "svg" : w === !1 && (w = void 0), e(O, h, w), a = !0, y._container = h, h.__vue_app__ = y, bs(O.component);
        }
      },
      onUnmount(h) {
        r.push(h);
      },
      unmount() {
        a && (tt(
          r,
          y._instance,
          16
        ), e(null, y._container), delete y._container.__vue_app__);
      },
      provide(h, _) {
        return i.provides[h] = _, y;
      },
      runWithContext(h) {
        const _ = nn;
        nn = y;
        try {
          return h();
        } finally {
          nn = _;
        }
      }
    };
    return y;
  };
}
let nn = null;
const aa = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${We(t)}Modifiers`] || e[`${Vt(t)}Modifiers`];
function ua(e, t, ...n) {
  if (e.isUnmounted) return;
  const s = e.vnode.props || we;
  let l = n;
  const i = t.startsWith("update:"), o = i && aa(s, t.slice(7));
  o && (o.trim && (l = n.map((h) => $e(h) ? h.trim() : h)), o.number && (l = l.map(In)));
  let r, a = s[r = _s(t)] || // also try camelCase event handler (#2249)
  s[r = _s(We(t))];
  !a && i && (a = s[r = _s(Vt(t))]), a && tt(
    a,
    e,
    6,
    l
  );
  const y = s[r + "Once"];
  if (y) {
    if (!e.emitted)
      e.emitted = {};
    else if (e.emitted[r])
      return;
    e.emitted[r] = !0, tt(
      y,
      e,
      6,
      l
    );
  }
}
const ca = /* @__PURE__ */ new WeakMap();
function io(e, t, n = !1) {
  const s = n ? ca : t.emitsCache, l = s.get(e);
  if (l !== void 0)
    return l;
  const i = e.emits;
  let o = {}, r = !1;
  if (!oe(e)) {
    const a = (y) => {
      const h = io(y, t, !0);
      h && (r = !0, Ae(o, h));
    };
    !n && t.mixins.length && t.mixins.forEach(a), e.extends && a(e.extends), e.mixins && e.mixins.forEach(a);
  }
  return !i && !r ? (me(e) && s.set(e, null), null) : (se(i) ? i.forEach((a) => o[a] = null) : Ae(o, i), me(e) && s.set(e, o), o);
}
function gs(e, t) {
  return !e || !os(t) ? !1 : (t = t.slice(2), t = t === "Once" ? t : t.replace(/Once$/, ""), he(e, t[0].toLowerCase() + t.slice(1)) || he(e, Vt(t)) || he(e, t));
}
function Pl(e) {
  const {
    type: t,
    vnode: n,
    proxy: s,
    withProxy: l,
    propsOptions: [i],
    slots: o,
    attrs: r,
    emit: a,
    render: y,
    renderCache: h,
    props: _,
    data: w,
    setupState: O,
    ctx: S,
    inheritAttrs: L
  } = e, F = Xn(e);
  let J, D;
  try {
    if (n.shapeFlag & 4) {
      const E = l || s, G = E;
      J = dt(
        y.call(
          G,
          E,
          h,
          _,
          O,
          w,
          S
        )
      ), D = r;
    } else {
      const E = t;
      J = dt(
        E.length > 1 ? E(
          _,
          { attrs: r, slots: o, emit: a }
        ) : E(
          _,
          null
        )
      ), D = t.props ? r : fa(r);
    }
  } catch (E) {
    Yt.length = 0, ps(E, e, 1), J = X(Ne);
  }
  let z = J;
  if (D && L !== !1) {
    const E = Object.keys(D), { shapeFlag: G } = z;
    E.length && G & 7 && (i && E.some(rs) && (D = da(
      D,
      i
    )), z = Ft(z, D, !1, !0));
  }
  if (n.dirs && (z = Ft(z, null, !1, !0), z.dirs = z.dirs ? z.dirs.concat(n.dirs) : n.dirs), n.transition) {
    const E = vs(z.type) && Yn(z) || z;
    Xt(E, n.transition);
  }
  return J = z, Xn(F), J;
}
function oo(e, t = !0) {
  let n;
  for (let s = 0; s < e.length; s++) {
    const l = e[s];
    if (En(l)) {
      if (l.type !== Ne || l.children === "v-if") {
        if (n)
          return;
        n = l;
      }
    } else
      return;
  }
  return n;
}
const fa = (e) => {
  let t;
  for (const n in e)
    (n === "class" || n === "style" || os(n)) && ((t || (t = {}))[n] = e[n]);
  return t;
}, da = (e, t) => {
  const n = {};
  for (const s in e)
    (!rs(s) || !(s.slice(9) in t)) && (n[s] = e[s]);
  return n;
};
function pa(e, t, n) {
  const { props: s, children: l, component: i } = e, { props: o, children: r, patchFlag: a } = t, y = i.emitsOptions;
  if (t.dirs || t.transition)
    return !0;
  if (n && a >= 0) {
    if (a & 1024)
      return !0;
    if (a & 16)
      return s ? Ol(s, o, y) : !!o;
    if (a & 8) {
      const h = t.dynamicProps;
      for (let _ = 0; _ < h.length; _++) {
        const w = h[_];
        if (ro(o, s, w) && !gs(y, w))
          return !0;
      }
    }
  } else
    return (l || r) && (!r || !r.$stable) ? !0 : s === o ? !1 : s ? o ? Ol(s, o, y) : !0 : !!o;
  return !1;
}
function Ol(e, t, n) {
  const s = Object.keys(t);
  if (s.length !== Object.keys(e).length)
    return !0;
  for (let l = 0; l < s.length; l++) {
    const i = s[l];
    if (!he(e, i) || ro(t, e, i) && !gs(n, i))
      return !0;
  }
  return !1;
}
function ro(e, t, n) {
  const s = e[n], l = t[n];
  return n === "style" && me(s) && me(l) ? !Lt(s, l) : s !== l;
}
function ha({ vnode: e, parent: t, suspense: n }, s) {
  for (; t; ) {
    const l = t.subTree;
    if (l.suspense && l.suspense.activeBranch === e && (l.suspense.vnode.el = l.el = s, e = l), l === e)
      (e = t.vnode).el = s, t = t.parent;
    else
      break;
  }
  n && n.activeBranch === e && (n.vnode.el = s);
}
const ao = {}, uo = () => Object.create(ao), co = (e) => Object.getPrototypeOf(e) === ao;
function va(e, t, n, s = !1) {
  const l = {}, i = uo();
  e.propsDefaults = /* @__PURE__ */ Object.create(null), fo(e, t, l, i);
  for (const o in e.propsOptions[0])
    o in l || (l[o] = void 0);
  n ? e.props = s ? l : /* @__PURE__ */ _r(l) : e.type.props ? e.props = l : e.props = i, e.attrs = i;
}
function ma(e, t, n, s) {
  const {
    props: l,
    attrs: i,
    vnode: { patchFlag: o }
  } = e, r = /* @__PURE__ */ pe(l), [a] = e.propsOptions;
  let y = !1;
  if (
    // always force full diff in dev
    // - #1942 if hmr is enabled with sfc component
    // - vite#872 non-sfc component used by sfc component
    (s || o > 0) && !(o & 16)
  ) {
    if (o & 8) {
      const h = e.vnode.dynamicProps;
      for (let _ = 0; _ < h.length; _++) {
        let w = h[_];
        if (gs(e.emitsOptions, w))
          continue;
        const O = t[w];
        if (a)
          if (he(i, w))
            O !== i[w] && (i[w] = O, y = !0);
          else {
            const S = We(w);
            l[S] = Gs(
              a,
              r,
              S,
              O,
              e,
              !1
            );
          }
        else
          O !== i[w] && (i[w] = O, y = !0);
      }
    }
  } else {
    fo(e, t, l, i) && (y = !0);
    let h;
    for (const _ in r)
      (!t || // for camelCase
      !he(t, _) && // it's possible the original props was passed in as kebab-case
      // and converted to camelCase (#955)
      ((h = Vt(_)) === _ || !he(t, h))) && (a ? n && // for camelCase
      (n[_] !== void 0 || // for kebab-case
      n[h] !== void 0) && (l[_] = Gs(
        a,
        r,
        _,
        void 0,
        e,
        !0
      )) : delete l[_]);
    if (i !== r)
      for (const _ in i)
        (!t || !he(t, _)) && (delete i[_], y = !0);
  }
  y && Mt(e.attrs, "set", "");
}
function fo(e, t, n, s) {
  const [l, i] = e.propsOptions;
  let o = !1, r;
  if (t)
    for (let a in t) {
      if (vn(a))
        continue;
      const y = t[a];
      let h;
      l && he(l, h = We(a)) ? !i || !i.includes(h) ? n[h] = y : (r || (r = {}))[h] = y : gs(e.emitsOptions, a) || (!(a in s) || y !== s[a]) && (s[a] = y, o = !0);
    }
  if (i) {
    const a = /* @__PURE__ */ pe(n), y = r || we;
    for (let h = 0; h < i.length; h++) {
      const _ = i[h];
      n[_] = Gs(
        l,
        a,
        _,
        y[_],
        e,
        !he(y, _)
      );
    }
  }
  return o;
}
function Gs(e, t, n, s, l, i) {
  const o = e[n];
  if (o != null) {
    const r = he(o, "default");
    if (r && s === void 0) {
      const a = o.default;
      if (o.type !== Function && !o.skipFactory && oe(a)) {
        const { propsDefaults: y } = l;
        if (n in y)
          s = y[n];
        else {
          const h = jn(l);
          s = y[n] = a.call(
            null,
            t
          ), h();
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
    ] && (s === "" || s === Vt(n)) && (s = !0));
  }
  return s;
}
const ga = /* @__PURE__ */ new WeakMap();
function po(e, t, n = !1) {
  const s = n ? ga : t.propsCache, l = s.get(e);
  if (l)
    return l;
  const i = e.props, o = {}, r = [];
  let a = !1;
  if (!oe(e)) {
    const h = (_) => {
      a = !0;
      const [w, O] = po(_, t, !0);
      Ae(o, w), O && r.push(...O);
    };
    !n && t.mixins.length && t.mixins.forEach(h), e.extends && h(e.extends), e.mixins && e.mixins.forEach(h);
  }
  if (!i && !a)
    return me(e) && s.set(e, Gt), Gt;
  if (se(i))
    for (let h = 0; h < i.length; h++) {
      const _ = We(i[h]);
      Il(_) && (o[_] = we);
    }
  else if (i)
    for (const h in i) {
      const _ = We(h);
      if (Il(_)) {
        const w = i[h], O = o[_] = se(w) || oe(w) ? { type: w } : Ae({}, w), S = O.type;
        let L = !1, F = !0;
        if (se(S))
          for (let J = 0; J < S.length; ++J) {
            const D = S[J], z = oe(D) && D.name;
            if (z === "Boolean") {
              L = !0;
              break;
            } else z === "String" && (F = !1);
          }
        else
          L = oe(S) && S.name === "Boolean";
        O[
          0
          /* shouldCast */
        ] = L, O[
          1
          /* shouldCastTrue */
        ] = F, (L || he(O, "default")) && r.push(_);
      }
    }
  const y = [o, r];
  return me(e) && s.set(e, y), y;
}
function Il(e) {
  return e[0] !== "$" && !vn(e);
}
const fl = (e) => e === "_" || e === "_ctx" || e === "$stable", dl = (e) => se(e) ? e.map(dt) : [dt(e)], ya = (e, t, n) => {
  if (t._n)
    return t;
  const s = Us((...l) => dl(t(...l)), n);
  return s._c = !1, s;
}, ho = (e, t, n) => {
  const s = e._ctx;
  for (const l in e) {
    if (fl(l)) continue;
    const i = e[l];
    if (oe(i))
      t[l] = ya(l, i, s);
    else if (i != null) {
      const o = dl(i);
      t[l] = () => o;
    }
  }
}, vo = (e, t) => {
  const n = dl(t);
  e.slots.default = () => n;
}, mo = (e, t, n) => {
  for (const s in t)
    (n || !fl(s)) && (e[s] = t[s]);
}, ba = (e, t, n) => {
  const s = e.slots = uo();
  if (e.vnode.shapeFlag & 32) {
    const l = t._;
    l ? (mo(s, t, n), n && yi(s, "_", l, !0)) : ho(t, s);
  } else t && vo(e, t);
}, _a = (e, t, n) => {
  const { vnode: s, slots: l } = e;
  let i = !0, o = we;
  if (s.shapeFlag & 32) {
    const r = t._;
    r ? n && r === 1 ? i = !1 : mo(l, t, n) : (i = !t.$stable, ho(t, l)), o = t;
  } else t && (vo(e, t), o = { default: 1 });
  if (i)
    for (const r in l)
      !fl(r) && o[r] == null && delete l[r];
}, He = $a;
function ka(e) {
  return wa(e);
}
function wa(e, t) {
  const n = cs();
  n.__VUE__ = !0;
  const {
    insert: s,
    remove: l,
    patchProp: i,
    createElement: o,
    createText: r,
    createComment: a,
    setText: y,
    setElementText: h,
    parentNode: _,
    nextSibling: w,
    setScopeId: O = yt,
    insertStaticContent: S
  } = e, L = (c, d, k, $ = null, M = null, T = null, f = void 0, p = null, g = !!d.dynamicChildren) => {
    if (c === d)
      return;
    c && !zt(c, d) && ($ = fe(c), Se(c, M, T, !0), c = null), d.patchFlag === -2 && (g = !1, d.dynamicChildren = null), d.dynamicChildren && c && c.dynamicChildren && c.dynamicChildren.hasOnce && (d.dynamicChildren === Gt && (d.dynamicChildren = []), d.dynamicChildren.hasOnce = !0);
    const { type: m, ref: v, shapeFlag: b } = d;
    switch (m) {
      case ys:
        F(c, d, k, $);
        break;
      case Ne:
        J(c, d, k, $);
        break;
      case xn:
        c == null && D(d, k, $, f);
        break;
      case ue:
        I(
          c,
          d,
          k,
          $,
          M,
          T,
          f,
          p,
          g
        );
        break;
      default:
        b & 1 ? G(
          c,
          d,
          k,
          $,
          M,
          T,
          f,
          p,
          g
        ) : b & 6 ? Q(
          c,
          d,
          k,
          $,
          M,
          T,
          f,
          p,
          g
        ) : (b & 64 || b & 128) && m.process(
          c,
          d,
          k,
          $,
          M,
          T,
          f,
          p,
          g,
          ye
        );
    }
    v != null && M ? bn(v, c && c.ref, T, d || c, !d) : v == null && c && c.ref != null && bn(c.ref, null, T, c, !0);
  }, F = (c, d, k, $) => {
    if (c == null)
      s(
        d.el = r(d.children),
        k,
        $
      );
    else {
      const M = d.el = c.el;
      d.children !== c.children && y(M, d.children);
    }
  }, J = (c, d, k, $) => {
    c == null ? s(
      d.el = a(d.children || ""),
      k,
      $
    ) : d.el = c.el;
  }, D = (c, d, k, $) => {
    [c.el, c.anchor] = S(
      c.children,
      d,
      k,
      $,
      c.el,
      c.anchor
    );
  }, z = ({ el: c, anchor: d }, k, $) => {
    let M;
    for (; c && c !== d; )
      M = w(c), s(c, k, $), c = M;
    s(d, k, $);
  }, E = ({ el: c, anchor: d }) => {
    let k;
    for (; c && c !== d; )
      k = w(c), l(c), c = k;
    l(d);
  }, G = (c, d, k, $, M, T, f, p, g) => {
    if (d.type === "svg" ? f = "svg" : d.type === "math" && (f = "mathml"), c == null)
      j(
        d,
        k,
        $,
        M,
        T,
        f,
        p,
        g
      );
    else {
      const m = c.el && c.el._isVueCE ? c.el : null;
      try {
        m && m._beginPatch(), R(
          c,
          d,
          M,
          T,
          f,
          p,
          g
        );
      } finally {
        m && m._endPatch();
      }
    }
  }, j = (c, d, k, $, M, T, f, p) => {
    let g, m;
    const { props: v, shapeFlag: b, transition: P, dirs: Y } = c;
    if (g = c.el = o(
      c.type,
      T,
      v && v.is,
      v
    ), b & 8 ? h(g, c.children) : b & 16 && N(
      c.children,
      g,
      null,
      $,
      M,
      Ts(c, T),
      f,
      p
    ), Y && Ht(c, null, $, "created"), K(g, c, c.scopeId, f, $), v) {
      for (const ke in v)
        ke !== "value" && !vn(ke) && i(g, ke, null, v[ke], T, $);
      "value" in v && i(g, "value", null, v.value, T), (m = v.onVnodeBeforeMount) && ut(m, $, c);
    }
    Y && Ht(c, null, $, "beforeMount");
    const ae = xa(M, P);
    ae ? P.beforeEnter(g) : P && !P.persisted && (g[Sa] = !0), s(g, d, k), ((m = v && v.onVnodeMounted) || ae || Y) && He(() => {
      m && ut(m, $, c), ae && P.enter(g), Y && Ht(c, null, $, "mounted");
    }, M);
  }, K = (c, d, k, $, M) => {
    if (k && O(c, k), $)
      for (let T = 0; T < $.length; T++)
        O(c, $[T]);
    if (M) {
      let T = M.subTree;
      if (d === T || bo(T.type) && (T.ssContent === d || T.ssFallback === d)) {
        const f = M.vnode;
        K(
          c,
          f,
          f.scopeId,
          f.slotScopeIds,
          M.parent
        );
      }
    }
  }, N = (c, d, k, $, M, T, f, p, g = 0) => {
    for (let m = g; m < c.length; m++) {
      const v = c[m] = p ? pt(c[m]) : dt(c[m]);
      L(
        null,
        v,
        d,
        k,
        $,
        M,
        T,
        f,
        p
      );
    }
  }, R = (c, d, k, $, M, T, f) => {
    const p = d.el = c.el;
    let { patchFlag: g, dynamicChildren: m, dirs: v } = d;
    g |= c.patchFlag & 16;
    const b = c.props || we, P = d.props || we;
    let Y;
    if (k && Bt(k, !1), (Y = P.onVnodeBeforeUpdate) && ut(Y, k, d, c), v && Ht(d, c, k, "beforeUpdate"), k && Bt(k, !0), // #6385 the old vnode may be a user-wrapped non-isomorphic block
    // Force full diff when block metadata is unstable.
    m && (!c.dynamicChildren || c.dynamicChildren.length !== m.length) && (g = 0, f = !1, m = null), (b.innerHTML && P.innerHTML == null || b.textContent && P.textContent == null) && h(p, ""), m ? W(
      c.dynamicChildren,
      m,
      p,
      k,
      $,
      Ts(d, M),
      T
    ) : f || ne(
      c,
      d,
      p,
      null,
      k,
      $,
      Ts(d, M),
      T,
      !1
    ), g > 0) {
      if (g & 16)
        B(p, b, P, k, M);
      else if (g & 2 && b.class !== P.class && i(p, "class", null, P.class, M), g & 4 && i(p, "style", b.style, P.style, M), g & 8) {
        const ae = d.dynamicProps;
        for (let ke = 0; ke < ae.length; ke++) {
          const be = ae[ke], Le = b[be], je = P[be];
          (je !== Le || be === "value") && i(p, be, Le, je, M, k);
        }
      }
      g & 1 && c.children !== d.children && h(p, d.children);
    } else !f && m == null && B(p, b, P, k, M);
    ((Y = P.onVnodeUpdated) || v) && He(() => {
      Y && ut(Y, k, d, c), v && Ht(d, c, k, "updated");
    }, $);
  }, W = (c, d, k, $, M, T, f) => {
    for (let p = 0; p < d.length; p++) {
      const g = c[p], m = d[p], v = g.el || wn(g), b = (
        // oldVNode may be an errored async setup() component inside Suspense
        // which will not have a mounted element
        v && // - In the case of a Fragment, we need to provide the actual parent
        // of the Fragment itself so it can move its children.
        (g.type === ue || // - In the case of different nodes, there is going to be a replacement
        // which also requires the correct parent container
        !zt(g, m) || // - In the case of a component, it could contain anything.
        g.shapeFlag & 198) ? _(v) : (
          // In other cases, the parent container is not actually used so we
          // just pass the block element here to avoid a DOM parentNode call.
          k
        )
      );
      L(
        g,
        m,
        b,
        null,
        $,
        M,
        T,
        f,
        !0
      );
    }
  }, B = (c, d, k, $, M) => {
    if (d !== k) {
      if (d !== we)
        for (const T in d)
          !vn(T) && !(T in k) && i(
            c,
            T,
            d[T],
            null,
            M,
            $
          );
      for (const T in k) {
        if (vn(T)) continue;
        const f = k[T], p = d[T];
        f !== p && T !== "value" && i(c, T, p, f, M, $);
      }
      "value" in k && i(c, "value", d.value, k.value, M);
    }
  }, I = (c, d, k, $, M, T, f, p, g) => {
    const m = d.el = c ? c.el : r(""), v = d.anchor = c ? c.anchor : r("");
    let { patchFlag: b, dynamicChildren: P, slotScopeIds: Y } = d;
    Y && (p = p ? p.concat(Y) : Y), c == null ? (s(m, k, $), s(v, k, $), N(
      // #10007
      // such fragment like `<></>` will be compiled into
      // a fragment which doesn't have a children.
      // In this case fallback to an empty array
      d.children || [],
      k,
      v,
      M,
      T,
      f,
      p,
      g
    )) : b > 0 && b & 64 && P && // #2715 the previous fragment could've been a BAILed one as a result
    // of renderSlot() with no valid children
    c.dynamicChildren && c.dynamicChildren.length === P.length ? (W(
      c.dynamicChildren,
      P,
      k,
      M,
      T,
      f,
      p
    ), // #2080 if the stable fragment has a key, it's a <template v-for> that may
    //  get moved around. Make sure all root level vnodes inherit el.
    // #2134 or if it's a component root, it may also get moved around
    // as the component is being moved.
    (d.key != null || M && d === M.subTree) && go(
      c,
      d,
      !0
      /* shallow */
    )) : ne(
      c,
      d,
      k,
      v,
      M,
      T,
      f,
      p,
      g
    );
  }, Q = (c, d, k, $, M, T, f, p, g) => {
    d.slotScopeIds = p, c == null ? d.shapeFlag & 512 ? M.ctx.activate(
      d,
      k,
      $,
      f,
      g
    ) : le(
      d,
      k,
      $,
      M,
      T,
      f,
      g
    ) : xe(c, d, g);
  }, le = (c, d, k, $, M, T, f) => {
    const p = c.component = Pa(
      c,
      $,
      M
    );
    if (ms(c) && (p.ctx.renderer = ye), Oa(p, !1, f), p.asyncDep) {
      if (M && M.registerDep(
        p,
        ee,
        f,
        T
      ), !c.el) {
        const g = p.subTree = X(Ne);
        J(null, g, d, k), c.placeholder = g.el;
      }
    } else
      ee(
        p,
        c,
        d,
        k,
        M,
        T,
        f
      );
  }, xe = (c, d, k) => {
    const $ = d.component = c.component;
    if (pa(c, d, k))
      if ($.asyncDep && !$.asyncResolved) {
        d.el = c.el, d.placeholder = c.placeholder, re($, d, k);
        return;
      } else
        $.next = d, $.update();
    else
      d.el = c.el, d.placeholder = c.placeholder, $.vnode = d;
  }, ee = (c, d, k, $, M, T, f) => {
    const p = () => {
      if (c.isMounted) {
        let { next: b, bu: P, u: Y, parent: ae, vnode: ke } = c;
        {
          const rt = yo(c);
          if (rt) {
            b && (b.el = ke.el, re(c, b, f)), rt.asyncDep.then(() => {
              const wt = () => {
                c.job.flags & 8 || (M && M.pendingBranch ? He(wt, M) : m());
              };
              wt.flags = 48, He(wt, M);
            });
            return;
          }
        }
        let be = b, Le;
        Bt(c, !1), b ? (b.el = ke.el, re(c, b, f)) : b = ke, P && Wn(P), (Le = b.props && b.props.onVnodeBeforeUpdate) && ut(Le, ae, b, ke), Bt(c, !0);
        const je = Pl(c), nt = c.subTree;
        c.subTree = je, L(
          nt,
          je,
          // parent may have changed if it's in a teleport. a root that is a
          // pending async component only has its placeholder comment
          _(
            nt.el || wn(nt)
          ),
          // anchor may have changed if it's in a fragment
          fe(nt),
          c,
          M,
          T
        ), b.el = je.el, be === null && ha(c, je.el), Y && He(Y, M), (Le = b.props && b.props.onVnodeUpdated) && He(
          () => ut(Le, ae, b, ke),
          M
        );
      } else {
        let b;
        const { el: P, props: Y } = d, { bm: ae, m: ke, parent: be, root: Le, type: je } = c, nt = _n(d);
        Bt(c, !1), ae && Wn(ae), !nt && (b = Y && Y.onVnodeBeforeMount) && ut(b, be, d), Bt(c, !0);
        {
          Le.ce && Le.ce._hasShadowRoot() && Le.ce._injectChildStyle(
            je,
            c.parent ? c.parent.type : void 0
          );
          const rt = c.subTree = Pl(c);
          L(
            null,
            rt,
            k,
            $,
            c,
            M,
            T
          ), d.el = rt.el;
        }
        if (ke && He(ke, M), !nt && (b = Y && Y.onVnodeMounted)) {
          const rt = d;
          He(
            () => ut(b, be, rt),
            M
          );
        }
        (d.shapeFlag & 256 || be && _n(be.vnode) && be.vnode.shapeFlag & 256) && c.a && He(c.a, M), c.isMounted = !0, d = k = $ = null;
      }
    };
    c.scope.on();
    const g = c.effect = new Ci(p);
    c.scope.off();
    const m = c.update = g.run.bind(g), v = c.job = g.runIfDirty.bind(g);
    v.i = c, v.id = c.uid, g.scheduler = () => hs(v), Bt(c, !0), m();
  }, re = (c, d, k) => {
    d.component = c;
    const $ = c.vnode.props;
    c.vnode = d, c.next = null, ma(c, d.props, $, k), _a(c, d.children, k), _t(), Ui(c), kt();
  }, ne = (c, d, k, $, M, T, f, p, g = !1) => {
    const m = c && c.children, v = c ? c.shapeFlag : 0, b = d.children, { patchFlag: P, shapeFlag: Y } = d;
    if (P > 0) {
      if (P & 128) {
        de(
          m,
          b,
          k,
          $,
          M,
          T,
          f,
          p,
          g
        );
        return;
      } else if (P & 256) {
        ge(
          m,
          b,
          k,
          $,
          M,
          T,
          f,
          p,
          g
        );
        return;
      }
    }
    Y & 8 ? (v & 16 && q(m, M, T), b !== m && h(k, b)) : v & 16 ? Y & 16 ? de(
      m,
      b,
      k,
      $,
      M,
      T,
      f,
      p,
      g
    ) : q(m, M, T, !0) : (v & 8 && h(k, ""), Y & 16 && N(
      b,
      k,
      $,
      M,
      T,
      f,
      p,
      g
    ));
  }, ge = (c, d, k, $, M, T, f, p, g) => {
    c = c || Gt, d = d || Gt;
    const m = c.length, v = d.length, b = Math.min(m, v);
    let P;
    for (P = 0; P < b; P++) {
      const Y = d[P] = g ? pt(d[P]) : dt(d[P]);
      L(
        c[P],
        Y,
        k,
        null,
        M,
        T,
        f,
        p,
        g
      );
    }
    m > v ? q(
      c,
      M,
      T,
      !0,
      !1,
      b
    ) : N(
      d,
      k,
      $,
      M,
      T,
      f,
      p,
      g,
      b
    );
  }, de = (c, d, k, $, M, T, f, p, g) => {
    let m = 0;
    const v = d.length;
    let b = c.length - 1, P = v - 1;
    for (; m <= b && m <= P; ) {
      const Y = c[m], ae = d[m] = g ? pt(d[m]) : dt(d[m]);
      if (zt(Y, ae))
        L(
          Y,
          ae,
          k,
          null,
          M,
          T,
          f,
          p,
          g
        );
      else
        break;
      m++;
    }
    for (; m <= b && m <= P; ) {
      const Y = c[b], ae = d[P] = g ? pt(d[P]) : dt(d[P]);
      if (zt(Y, ae))
        L(
          Y,
          ae,
          k,
          null,
          M,
          T,
          f,
          p,
          g
        );
      else
        break;
      b--, P--;
    }
    if (m > b) {
      if (m <= P) {
        const Y = P + 1, ae = Y < v ? d[Y].el : $;
        for (; m <= P; )
          L(
            null,
            d[m] = g ? pt(d[m]) : dt(d[m]),
            k,
            ae,
            M,
            T,
            f,
            p,
            g
          ), m++;
      }
    } else if (m > P)
      for (; m <= b; )
        Se(c[m], M, T, !0), m++;
    else {
      const Y = m, ae = m, ke = /* @__PURE__ */ new Map();
      for (m = ae; m <= P; m++) {
        const qe = d[m] = g ? pt(d[m]) : dt(d[m]);
        qe.key != null && ke.set(qe.key, m);
      }
      let be, Le = 0;
      const je = P - ae + 1;
      let nt = !1, rt = 0;
      const wt = new Array(je);
      for (m = 0; m < je; m++) wt[m] = 0;
      for (m = Y; m <= b; m++) {
        const qe = c[m];
        if (Le >= je) {
          Se(qe, M, T, !0);
          continue;
        }
        let at;
        if (qe.key != null)
          at = ke.get(qe.key);
        else
          for (be = ae; be <= P; be++)
            if (wt[be - ae] === 0 && zt(qe, d[be])) {
              at = be;
              break;
            }
        at === void 0 ? Se(qe, M, T, !0) : (wt[at - ae] = m + 1, at >= rt ? rt = at : nt = !0, L(
          qe,
          d[at],
          k,
          null,
          M,
          T,
          f,
          p,
          g
        ), Le++);
      }
      const hl = nt ? Ca(wt) : Gt;
      for (be = hl.length - 1, m = je - 1; m >= 0; m--) {
        const qe = ae + m, at = d[qe], vl = d[qe + 1], ml = qe + 1 < v ? (
          // #13559, #14173 fallback to el placeholder for unresolved async component
          vl.el || wn(vl)
        ) : $;
        wt[m] === 0 ? L(
          null,
          at,
          k,
          ml,
          M,
          T,
          f,
          p,
          g
        ) : nt && (be < 0 || m !== hl[be] ? ve(at, k, ml, 2) : be--);
      }
    }
  }, ve = (c, d, k, $, M = null) => {
    const { el: T, type: f, transition: p, children: g, shapeFlag: m } = c;
    if (m & 6) {
      ve(c.component.subTree, d, k, $);
      return;
    }
    if (m & 128) {
      c.suspense.move(d, k, $);
      return;
    }
    if (m & 64) {
      f.move(c, d, k, ye);
      return;
    }
    if (f === ue) {
      s(T, d, k);
      for (let b = 0; b < g.length; b++)
        ve(g[b], d, k, $);
      s(c.anchor, d, k);
      return;
    }
    if (f === xn) {
      z(c, d, k);
      return;
    }
    if ($ !== 2 && m & 1 && p)
      if ($ === 0)
        p.persisted && !T[ze] ? s(T, d, k) : (p.beforeEnter(T), s(T, d, k), He(() => p.enter(T), M));
      else {
        const { leave: b, delayLeave: P, afterLeave: Y } = p, ae = () => {
          c.ctx.isUnmounted ? l(T) : s(T, d, k);
        }, ke = () => {
          const be = T._isLeaving || !!T[ze];
          T._isLeaving && T[ze](
            !0
            /* cancelled */
          ), p.persisted && !be ? ae() : b(T, () => {
            ae(), Y && Y();
          });
        };
        P ? P(T, ae, ke) : ke();
      }
    else
      s(T, d, k);
  }, Se = (c, d, k, $ = !1, M = !1) => {
    const {
      type: T,
      props: f,
      ref: p,
      children: g,
      dynamicChildren: m,
      shapeFlag: v,
      patchFlag: b,
      dirs: P,
      cacheIndex: Y,
      memo: ae
    } = c;
    if ((b === -2 || m && m.hasOnce) && (M = !1), p != null && (_t(), bn(p, null, k, c, !0), kt()), Y != null && (!c.ctx || c.ctx === d) && (d.renderCache[Y] = void 0), v & 256 && d.ctx.deactivate(c))
      return;
    const ke = v & 1 && P, be = !_n(c);
    let Le;
    if (be && (Le = f && f.onVnodeBeforeUnmount) && ut(Le, d, c), v & 6)
      V(c.component, k, $);
    else {
      if (v & 128) {
        c.suspense.unmount(k, $);
        return;
      }
      ke && Ht(c, null, d, "beforeUnmount"), v & 64 ? c.type.remove(
        c,
        d,
        k,
        ye,
        $
      ) : m && // #5154
      // when v-once is used inside a block, setBlockTracking(-1) marks the
      // parent block with hasOnce: true
      // so that it doesn't take the fast path during unmount - otherwise
      // components nested in v-once are never unmounted.
      !m.hasOnce && // #1153: fast path should not be taken for non-stable (v-for) fragments
      (T !== ue || b > 0 && b & 64) ? q(
        m,
        d,
        k,
        !1,
        !0
      ) : (T === ue && b & 384 || !M && v & 16) && q(g, d, k), $ && Re(c);
    }
    const je = ae != null && Y == null;
    (be && (Le = f && f.onVnodeUnmounted) || ke || je) && He(() => {
      Le && ut(Le, d, c), ke && Ht(c, null, d, "unmounted"), je && (c.el = null);
    }, k);
  }, Re = (c) => {
    const { type: d, el: k, anchor: $, transition: M } = c, T = d === ue;
    if (T && !M) {
      Te(k, $);
      return;
    }
    if (d === xn) {
      E(c), M && !M.persisted && M.afterLeave && M.afterLeave();
      return;
    }
    const f = T ? $n(c) : c, p = () => {
      T ? _(k) && Te(k, $) : l(k), M && !M.persisted && M.afterLeave && M.afterLeave();
    };
    if (f && f.shapeFlag & 1 && M && !M.persisted) {
      const { leave: g, delayLeave: m } = M, v = f.el, b = () => g(v, p);
      m ? m(v, p, b) : b();
    } else
      p();
  }, Te = (c, d) => {
    let k;
    for (; c !== d; )
      k = w(c), l(c), c = k;
    l(d);
  }, V = (c, d, k) => {
    const { bum: $, scope: M, job: T, subTree: f, um: p, m: g, a: m } = c;
    Rl(g), Rl(m), $ && Wn($), M.stop(), T ? (T.flags |= 8, Se(f, c, d, k)) : f && (f.transition = c.vnode.transition, Se(f, c, d, k)), p && He(p, d);
    const v = () => {
      c.isUnmounted = !0;
    };
    v.flags = 16, He(v, d);
  }, q = (c, d, k, $ = !1, M = !1, T = 0) => {
    for (let f = T; f < c.length; f++)
      Se(c[f], d, k, $, M);
  }, fe = (c) => {
    if (c.shapeFlag & 6)
      return fe(c.component.subTree);
    if (c.shapeFlag & 128)
      return c.suspense.next();
    const d = w(c.anchor || c.el), k = d && d[jr];
    return k ? w(k) : d;
  }, Oe = (c, d, k) => {
    const $ = c && d._vnode ? void 0 : c && c.component ? c.component.uid : La();
    Lr(() => {
      c == null ? d._vnode && Se(d._vnode, null, null, !0) : L(
        d._vnode || null,
        c,
        d,
        null,
        null,
        null,
        k
      ), d._vnode = c;
    }, $);
  }, ye = {
    p: L,
    um: Se,
    m: ve,
    r: Re,
    mt: le,
    mc: N,
    pc: ne,
    pbc: W,
    n: fe,
    o: e
  };
  return {
    render: Oe,
    hydrate: void 0,
    createApp: ra(Oe)
  };
}
function Ts({ type: e, props: t }, n) {
  return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n;
}
function Bt({ effect: e, job: t }, n) {
  n ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function xa(e, t) {
  return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function go(e, t, n = !1) {
  const s = e.children, l = t.children;
  if (se(s) && se(l))
    for (let i = 0; i < s.length; i++) {
      const o = s[i];
      let r = l[i];
      r.shapeFlag & 1 && !r.dynamicChildren && ((r.patchFlag <= 0 || r.patchFlag === 32) && (r = l[i] = pt(l[i]), r.el = o.el), !n && r.patchFlag !== -2 && go(o, r)), r.type === ys && (r.patchFlag === -1 && (r = l[i] = pt(r)), r.el = o.el), r.type === xn && (r = l[i] = pt(r), r.el = o.el, r.anchor = o.anchor), r.type === Ne && !r.el && (r.el = o.el);
    }
}
function Ca(e) {
  const t = e.slice(), n = [0];
  let s, l, i, o, r;
  const a = e.length;
  for (s = 0; s < a; s++) {
    const y = e[s];
    if (y !== 0) {
      if (l = n[n.length - 1], e[l] < y) {
        t[s] = l, n.push(s);
        continue;
      }
      for (i = 0, o = n.length - 1; i < o; )
        r = i + o >> 1, e[n[r]] < y ? i = r + 1 : o = r;
      y < e[n[i]] && (i > 0 && (t[s] = n[i - 1]), n[i] = s);
    }
  }
  for (i = n.length, o = n[i - 1]; i-- > 0; )
    n[i] = o, o = t[o];
  return n;
}
function yo(e) {
  const t = e.subTree.component;
  if (t)
    return t.asyncDep && !t.asyncResolved ? t : yo(t);
}
function Rl(e) {
  if (e)
    for (let t = 0; t < e.length; t++)
      e[t].flags |= 8;
}
function wn(e) {
  if (e.placeholder)
    return e.placeholder;
  const t = e.component;
  if (t)
    return wn(t.subTree);
  const n = e.suspense;
  return n && n.activeBranch ? wn(n.activeBranch) : null;
}
const bo = (e) => e.__isSuspense, Sa = /* @__PURE__ */ Symbol("_deferredEnter");
function $a(e, t) {
  t && t.pendingBranch ? se(e) ? t.effects.push(...e) : t.effects.push(e) : Ar(e);
}
const ue = /* @__PURE__ */ Symbol.for("v-fgt"), ys = /* @__PURE__ */ Symbol.for("v-txt"), Ne = /* @__PURE__ */ Symbol.for("v-cmt"), xn = /* @__PURE__ */ Symbol.for("v-stc"), Yt = [];
let Ye = null;
function C(e = !1) {
  Yt.push(Ye = e ? null : []);
}
function _o() {
  Yt.pop(), Ye = Yt[Yt.length - 1] || null;
}
let Tn = 1;
function es(e, t = !1) {
  Tn += e, e < 0 && Ye && t && (Ye.hasOnce = !0);
}
function ko(e) {
  return e.dynamicChildren = Tn > 0 ? Ye || Gt : null, _o(), Tn > 0 && Ye && Ye.push(e), e;
}
function A(e, t, n, s, l, i) {
  return ko(
    u(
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
  return ko(
    X(
      e,
      t,
      n,
      s,
      l,
      !0
    )
  );
}
function En(e) {
  return e ? e.__v_isVNode === !0 : !1;
}
function zt(e, t) {
  return e.type === t.type && e.key === t.key;
}
const wo = ({ key: e }) => e ?? null, zn = ({
  ref: e,
  ref_key: t,
  ref_for: n
}) => (typeof e == "number" && (e = "" + e), e != null ? $e(e) || /* @__PURE__ */ Ie(e) || oe(e) ? { i: Xe, r: e, k: t, f: !!n } : e : null);
function u(e, t = null, n = null, s = 0, l = null, i = e === ue ? 0 : 1, o = !1, r = !1) {
  const a = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e,
    props: t,
    key: t && wo(t),
    ref: t && zn(t),
    scopeId: qi,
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
    ctx: Xe
  };
  return r ? (ts(a, n), i & 128 && e.normalize(a)) : n && (a.shapeFlag |= $e(n) ? 8 : 16), Tn > 0 && // avoid a block node from tracking itself
  !o && // has current parent block
  Ye && // presence of a patch flag indicates this node needs patching on updates.
  // component nodes also should always be patched, because even if the
  // component doesn't need to update, it needs to persist the instance on to
  // the next vnode so that it can be properly unmounted later.
  (a.patchFlag > 0 || i & 6) && // the EVENTS flag is only for hydration and if it is the only flag, the
  // vnode should not be considered dynamic due to handler caching.
  a.patchFlag !== 32 && Ye.push(a), a;
}
const X = Ma;
function Ma(e, t = null, n = null, s = 0, l = null, i = !1) {
  if ((!e || e === to) && (e = Ne), En(e)) {
    const r = Ft(
      e,
      t,
      !0
      /* mergeRef: true */
    );
    if (n && ts(r, n), Tn > 0 && !i && Ye) {
      const a = r.shapeFlag & 6 ? Ye.indexOf(e) : -1;
      a > -1 ? Ye[a] = r : Ye.push(r);
    }
    return r.patchFlag = -2, r;
  }
  if (Fa(e) && (e = e.__vccOpts), t) {
    t = Ta(t);
    let { class: r, style: a } = t;
    r && !$e(r) && (t.class = Ke(r)), me(a) && (/* @__PURE__ */ al(a) && !se(a) && (a = Ae({}, a)), t.style = Tt(a));
  }
  const o = $e(e) ? 1 : bo(e) ? 128 : vs(e) ? 64 : me(e) ? 4 : oe(e) ? 2 : 0;
  return u(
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
function Ta(e) {
  return e ? /* @__PURE__ */ al(e) ? Ae({}, e) : co(e) ? Ae({}, e[To] || e) : e : null;
}
function Ft(e, t, n = !1, s = !1) {
  const { props: l, ref: i, patchFlag: o, children: r, transition: a } = e, y = t ? Ea(l || {}, t) : l, h = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e.type,
    props: y,
    key: y && wo(y),
    ref: t && t.ref ? (
      // #2078 in the case of <component :is="vnode" ref="extra"/>
      // if the vnode itself already has a ref, cloneVNode will need to merge
      // the refs so the single vnode can be set on multiple refs
      n && i ? se(i) ? i.concat(zn(t)) : [i, zn(t)] : zn(t)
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
    patchFlag: t && e.type !== ue ? o === -1 ? 16 : o | 16 : o,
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
    ssContent: e.ssContent && Ft(e.ssContent),
    ssFallback: e.ssFallback && Ft(e.ssFallback),
    placeholder: e.placeholder,
    el: e.el,
    anchor: e.anchor,
    ctx: e.ctx,
    ce: e.ce,
    cacheIndex: e.cacheIndex
  };
  return a && s && Xt(
    h,
    a.clone(h)
  ), h;
}
function ie(e = " ", t = 0) {
  return X(ys, null, e, t);
}
function xo(e, t) {
  const n = X(xn, null, e);
  return n.staticCount = t, n;
}
function te(e = "", t = !1) {
  return t ? (C(), mt(Ne, null, e)) : X(Ne, null, e);
}
function dt(e) {
  return e == null || typeof e == "boolean" ? X(Ne) : se(e) ? X(
    ue,
    null,
    // #3666, avoid reference pollution when reusing vnode
    e.slice()
  ) : En(e) ? pt(e) : X(ys, null, String(e));
}
function pt(e) {
  return e.el === null && e.patchFlag !== -1 || e.memo ? e : Ft(e);
}
function ts(e, t) {
  let n = 0;
  const { shapeFlag: s } = e;
  if (t == null)
    t = null;
  else if (se(t))
    n = 16;
  else if (typeof t == "object")
    if (s & 65) {
      const l = t.default;
      l && (l._c && (l._d = !1), ts(e, l()), l._c && (l._d = !0));
      return;
    } else {
      n = 32;
      const l = t._;
      !l && !co(t) ? t._ctx = Xe : l === 3 && Xe && (Xe.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
    }
  else if (oe(t)) {
    if (s & 65) {
      ts(e, { default: t });
      return;
    }
    t = { default: t, _ctx: Xe }, n = 32;
  } else
    t = String(t), s & 64 ? (n = 16, t = [ie(t)]) : n = 8;
  e.children = t, e.shapeFlag |= n;
}
function Ea(...e) {
  const t = {};
  for (let n = 0; n < e.length; n++) {
    const s = e[n];
    for (const l in s)
      if (l === "class")
        t.class !== s.class && (t.class = Ke([t.class, s.class]));
      else if (l === "style")
        t.style = Tt([t.style, s.style]);
      else if (os(l)) {
        const i = t[l], o = s[l];
        o && i !== o && !(se(i) && i.includes(o)) ? t[l] = i ? [].concat(i, o) : o : o == null && i == null && // mergeProps({ 'onUpdate:modelValue': undefined }) should not retain
        // the model listener.
        !rs(l) && (t[l] = o);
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
const Aa = /* @__PURE__ */ lo();
let Co = 0;
function La() {
  return Co;
}
function Pa(e, t, n) {
  const s = e.type, l = (t ? t.appContext : e.appContext) || Aa, i = {
    uid: Co++,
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
    scope: new wi(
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
    propsOptions: po(s, l),
    emitsOptions: io(s, l),
    // emit
    emit: null,
    // to be set immediately
    emitted: null,
    // props default value
    propsDefaults: we,
    // inheritAttrs
    inheritAttrs: s.inheritAttrs,
    // state
    ctx: we,
    data: we,
    props: we,
    attrs: we,
    slots: we,
    refs: we,
    setupState: we,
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
  return i.ctx = { _: i }, i.root = t ? t.root : i, i.emit = ua.bind(null, i), e.ce && e.ce(i), i;
}
let Fe = null;
const So = () => Fe || Xe;
let ns, An;
{
  const e = cs(), t = (n, s) => {
    let l;
    return (l = e[n]) || (l = e[n] = []), l.push(s), (i) => {
      l.length > 1 ? l.forEach((o) => o(i)) : l[0](i);
    };
  };
  ns = t(
    "__VUE_INSTANCE_SETTERS__",
    (n) => Fe = n
  ), An = t(
    "__VUE_SSR_SETTERS__",
    (n) => Ln = n
  );
}
const jn = (e) => {
  const t = Fe;
  return ns(e), e.scope.on(), () => {
    e.scope.off(), ns(t);
  };
}, jl = () => {
  Fe && Fe.scope.off(), ns(null);
};
function $o(e) {
  return e.vnode.shapeFlag & 4;
}
let Ln = !1;
function Oa(e, t = !1, n = !1) {
  t && An(t);
  const { props: s, children: l } = e.vnode, i = $o(e);
  va(e, s, i, t), ba(e, l, n || t);
  const o = i ? Ia(e, t) : void 0;
  return t && An(!1), o;
}
function Ia(e, t) {
  const n = e.type;
  e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, ea);
  const { setup: s } = n;
  if (s) {
    _t();
    const l = e.setupContext = s.length > 1 ? ja(e) : null, i = jn(e), o = Rn(
      s,
      e,
      0,
      [
        e.props,
        l
      ]
    ), r = vi(o);
    if (kt(), i(), (r || e.sp) && !_n(e) && Qi(e), r) {
      if (o.then(jl, jl), t)
        return o.then((a) => {
          An(!0);
          try {
            Dl(e, a, t);
          } finally {
            An(!1);
          }
        }).catch((a) => {
          ps(a, e, 0, void 0, !0), e.ssrRender = (y, h) => h("<!---->");
        });
      e.asyncDep = o;
    } else
      Dl(e, o);
  } else
    Mo(e);
}
function Dl(e, t, n) {
  oe(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : me(t) && (e.setupState = Vi(t)), Mo(e);
}
function Mo(e, t, n) {
  const s = e.type;
  e.render || (e.render = s.render || yt);
  {
    const l = jn(e);
    _t();
    try {
      ta(e);
    } finally {
      kt(), l();
    }
  }
}
const To = /* @__PURE__ */ Symbol(), Ra = {
  get(e, t) {
    return De(e, "get", ""), t === To ? e : e[t];
  }
};
function ja(e) {
  const t = (n) => {
    e.exposed = n || {};
  };
  return {
    attrs: new Proxy(e.attrs, Ra),
    slots: e.slots,
    emit: e.emit,
    expose: t
  };
}
function bs(e) {
  return e.exposed ? e.exposeProxy || (e.exposeProxy = new Proxy(Vi(kr(e.exposed)), {
    get(t, n) {
      if (n in t)
        return t[n];
      if (n in kn)
        return kn[n](e);
    },
    has(t, n) {
      return n in t || n in kn;
    }
  })) : e.proxy;
}
function Da(e, t = !0) {
  return oe(e) ? e.displayName || e.name : e.name || t && e.__name;
}
function Fa(e) {
  return oe(e) && "__vccOpts" in e;
}
const Me = (e, t) => /* @__PURE__ */ Sr(e, t, Ln);
function ss(e, t, n) {
  try {
    es(-1);
    const s = arguments.length;
    return s === 2 ? me(t) && !se(t) ? En(t) ? X(e, null, [t]) : X(e, t) : X(e, null, t) : (s > 3 ? n = Array.prototype.slice.call(arguments, 2) : s === 3 && En(n) && (n = [n]), X(e, t, n));
  } finally {
    es(1);
  }
}
const Na = "3.5.48";
let Js;
const Fl = typeof window < "u" && window.trustedTypes;
if (Fl)
  try {
    Js = /* @__PURE__ */ Fl.createPolicy("vue", {
      createHTML: (e) => e
    });
  } catch {
  }
const Eo = Js ? (e) => Js.createHTML(e) : (e) => e, Va = "http://www.w3.org/2000/svg", Ha = "http://www.w3.org/1998/Math/MathML", St = typeof document < "u" ? document : null, Nl = St && /* @__PURE__ */ St.createElement("template"), Ba = {
  insert: (e, t, n) => {
    t.insertBefore(e, n || null);
  },
  remove: (e) => {
    const t = e.parentNode;
    t && t.removeChild(e);
  },
  createElement: (e, t, n, s) => {
    const l = t === "svg" ? St.createElementNS(Va, e) : t === "mathml" ? St.createElementNS(Ha, e) : n ? St.createElement(e, { is: n }) : St.createElement(e);
    return e === "select" && s && s.multiple != null && l.setAttribute("multiple", s.multiple), l;
  },
  createText: (e) => St.createTextNode(e),
  createComment: (e) => St.createComment(e),
  setText: (e, t) => {
    e.nodeValue = t;
  },
  setElementText: (e, t) => {
    e.textContent = t;
  },
  parentNode: (e) => e.parentNode,
  nextSibling: (e) => e.nextSibling,
  querySelector: (e) => St.querySelector(e),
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
      Nl.innerHTML = Eo(
        s === "svg" ? `<svg>${e}</svg>` : s === "mathml" ? `<math>${e}</math>` : e
      );
      const r = Nl.content;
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
}, Ot = "transition", cn = "animation", Pn = /* @__PURE__ */ Symbol("_vtc"), Ao = {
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
}, Ua = /* @__PURE__ */ Ae(
  {},
  Ji,
  Ao
), Ka = (e) => (e.displayName = "Transition", e.props = Ua, e), Vl = /* @__PURE__ */ Ka(
  (e, { slots: t }) => ss(Nr, Wa(e), t)
), Ut = (e, t = []) => {
  se(e) ? e.forEach((n) => n(...t)) : e && e(...t);
}, Hl = (e) => e ? se(e) ? e.some((t) => t.length > 1) : e.length > 1 : !1;
function Wa(e) {
  const t = {};
  for (const I in e)
    I in Ao || (t[I] = e[I]);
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
    appearActiveClass: y = o,
    appearToClass: h = r,
    leaveFromClass: _ = `${n}-leave-from`,
    leaveActiveClass: w = `${n}-leave-active`,
    leaveToClass: O = `${n}-leave-to`
  } = e, S = qa(l), L = S && S[0], F = S && S[1], {
    onBeforeEnter: J,
    onEnter: D,
    onEnterCancelled: z,
    onLeave: E,
    onLeaveCancelled: G,
    onBeforeAppear: j = J,
    onAppear: K = D,
    onAppearCancelled: N = z
  } = t, R = (I, Q, le, xe) => {
    I._enterResolve = void 0, I._enterCancelled = xe, Kt(I, Q ? h : r), Kt(I, Q ? y : o), le && le();
  }, W = (I, Q) => {
    I._leaveResolve = void 0, I._isLeaving = !1, Kt(I, _), Kt(I, O), Kt(I, w), Q && Q();
  }, B = (I) => (Q, le) => {
    const xe = I ? K : D, ee = () => {
      Q._enterResolve === ee && R(Q, I, le);
    };
    Q._enterResolve = ee, Ut(xe, [Q, ee]), Bl(() => {
      Kt(Q, I ? a : i), Q._enterResolve === ee && (Ct(Q, I ? h : r), Hl(xe) || Ul(Q, s, L, ee));
    });
  };
  return Ae(t, {
    onBeforeEnter(I) {
      Ut(J, [I]), Ct(I, i), Ct(I, o);
    },
    onBeforeAppear(I) {
      Ut(j, [I]), Ct(I, a), Ct(I, y);
    },
    onEnter: B(!1),
    onAppear: B(!0),
    onLeave(I, Q) {
      I._isLeaving = !0;
      const le = () => {
        I._leaveResolve === le && W(I, Q);
      };
      I._leaveResolve = le, Ct(I, _), I._enterCancelled ? (Ct(I, w), ql(I)) : (ql(I), Ct(I, w)), Bl(() => {
        I._leaveResolve === le && (Kt(I, _), Ct(I, O), Hl(E) || Ul(I, s, F, le));
      }), Ut(E, [I, le]);
    },
    onEnterCancelled(I) {
      R(I, !1, void 0, !0), Ut(z, [I]);
    },
    onAppearCancelled(I) {
      R(I, !0, void 0, !0), Ut(N, [I]);
    },
    onLeaveCancelled(I) {
      W(I), Ut(G, [I]);
    }
  });
}
function qa(e) {
  if (e == null)
    return null;
  if (me(e))
    return [Es(e.enter), Es(e.leave)];
  {
    const t = Es(e);
    return [t, t];
  }
}
function Es(e) {
  return zo(e);
}
function Ct(e, t) {
  t.split(/\s+/).forEach((n) => n && e.classList.add(n)), (e[Pn] || (e[Pn] = /* @__PURE__ */ new Set())).add(t);
}
function Kt(e, t) {
  t.split(/\s+/).forEach((s) => s && e.classList.remove(s));
  const n = e[Pn];
  n && (n.delete(t), n.size || (e[Pn] = void 0));
}
function Bl(e) {
  requestAnimationFrame(() => {
    requestAnimationFrame(e);
  });
}
let za = 0;
function Ul(e, t, n, s) {
  const l = e._endId = ++za, i = () => {
    l === e._endId && s();
  };
  if (n != null)
    return setTimeout(i, n);
  const { type: o, timeout: r, propCount: a } = Ga(e, t);
  if (!o)
    return s();
  const y = o + "end";
  let h = 0;
  const _ = () => {
    e.removeEventListener(y, w), i();
  }, w = (O) => {
    O.target === e && ++h >= a && _();
  };
  setTimeout(() => {
    h < a && _();
  }, r + 1), e.addEventListener(y, w);
}
function Ga(e, t) {
  const n = window.getComputedStyle(e), s = (S) => (n[S] || "").split(", "), l = s(`${Ot}Delay`), i = s(`${Ot}Duration`), o = Kl(l, i), r = s(`${cn}Delay`), a = s(`${cn}Duration`), y = Kl(r, a);
  let h = null, _ = 0, w = 0;
  t === Ot ? o > 0 && (h = Ot, _ = o, w = i.length) : t === cn ? y > 0 && (h = cn, _ = y, w = a.length) : (_ = Math.max(o, y), h = _ > 0 ? o > y ? Ot : cn : null, w = h ? h === Ot ? i.length : a.length : 0);
  const O = h === Ot && /\b(?:transform|all)(?:,|$)/.test(
    s(`${Ot}Property`).toString()
  );
  return {
    type: h,
    timeout: _,
    propCount: w,
    hasTransform: O
  };
}
function Kl(e, t) {
  for (; e.length < t.length; )
    e = e.concat(e);
  return Math.max(...t.map((n, s) => Wl(n) + Wl(e[s])));
}
function Wl(e) {
  return e === "auto" ? 0 : Number(e.slice(0, -1).replace(",", ".")) * 1e3;
}
function ql(e) {
  return (e ? e.ownerDocument : document).body.offsetHeight;
}
function Ja(e, t, n) {
  const s = e[Pn];
  s && (t = (t ? [t, ...s] : [...s]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
}
const ls = /* @__PURE__ */ Symbol("_vod"), Lo = /* @__PURE__ */ Symbol("_vsh"), Xa = {
  // used for prop mismatch check during hydration
  name: "show",
  beforeMount(e, { value: t }, n) {
    e[ls] = Ya(e, n);
    const { transition: s } = n;
    s && t ? s.beforeEnter(e) : fn(e, t);
  },
  mounted(e, { value: t }, { transition: n }) {
    n && t && n.enter(e);
  },
  updated(e, { value: t, oldValue: n }, { transition: s }) {
    !t != !n && (s ? t ? (s.beforeEnter(e), fn(e, !0), s.enter(e)) : s.leave(e, () => {
      fn(e, !1);
    }) : fn(e, t));
  },
  beforeUnmount(e, { value: t }) {
    fn(e, t);
  }
};
function fn(e, t) {
  e.style.display = t ? e[ls] : "none", e[Lo] = !t;
}
let Vn;
function Ya(e, { props: t }) {
  let n = e.style.display;
  const s = t && t.style;
  return n === "none" && s && (Po(Vn || (Vn = document.createElement("div")), null, s), n = Vn.style.display, Vn.style.cssText = ""), n === "none" ? "" : n;
}
const Za = /* @__PURE__ */ Symbol(""), Qa = /(?:^|;)\s*display\s*:/;
function Po(e, t, n) {
  const s = e.style, l = $e(n);
  let i = !1;
  if (n && !l) {
    if (t)
      if ($e(t))
        for (const o of t.split(";")) {
          const r = o.slice(0, o.indexOf(":")).trim();
          n[r] == null && hn(s, r, "");
        }
      else
        for (const o in t)
          n[o] == null && hn(s, o, "");
    for (const o in n) {
      o === "display" && (i = !0);
      const r = n[o];
      r != null ? tu(
        e,
        o,
        !$e(t) && t ? t[o] : void 0,
        r
      ) || hn(s, o, r) : hn(s, o, "");
    }
  } else if (l) {
    if (t !== n) {
      const o = s[Za];
      o && (n += ";" + o), s.cssText = n, i = Qa.test(n);
    }
  } else t && e.removeAttribute("style");
  ls in e && ((!l || t !== n) && (e[ls] = i ? s.display : ""), e[Lo] && (s.display = "none"));
}
const Hn = /\s*!important$/;
function hn(e, t, n) {
  if (se(n))
    n.forEach((s) => hn(e, t, s));
  else if (n == null && (n = ""), t.startsWith("--"))
    Hn.test(n) ? e.setProperty(t, n.replace(Hn, ""), "important") : e.setProperty(t, n);
  else {
    const s = eu(e, t);
    Hn.test(n) ? e.setProperty(
      Vt(s),
      n.replace(Hn, ""),
      "important"
    ) : e[s] = n;
  }
}
const zl = ["Webkit", "Moz", "ms"], As = {};
function eu(e, t) {
  const n = As[t];
  if (n)
    return n;
  let s = We(t);
  if (s !== "filter" && s in e)
    return As[t] = s;
  s = us(s);
  for (let l = 0; l < zl.length; l++) {
    const i = zl[l] + s;
    if (i in e)
      return As[t] = i;
  }
  return t;
}
function tu(e, t, n, s) {
  return e.tagName === "TEXTAREA" && (t === "width" || t === "height") && $e(s) && n === s;
}
const Gl = "http://www.w3.org/1999/xlink";
function Jl(e, t, n, s, l, i = Qo(t)) {
  s && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(Gl, t.slice(6, t.length)) : e.setAttributeNS(Gl, t, n) : n == null || i && !bi(n) ? e.removeAttribute(t) : e.setAttribute(
    t,
    i ? "" : bt(n) ? String(n) : n
  );
}
function Xl(e, t, n, s, l) {
  if (t === "innerHTML" || t === "textContent") {
    n != null && (e[t] = t === "innerHTML" ? Eo(n) : n);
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
    r === "boolean" ? n = bi(n) : n == null && r === "string" ? (n = "", o = !0) : r === "number" && (n = 0, o = !0);
  }
  try {
    e[t] = n;
  } catch {
  }
  o && e.removeAttribute(l || t);
}
function Rt(e, t, n, s) {
  e.addEventListener(t, n, s);
}
function nu(e, t, n, s) {
  e.removeEventListener(t, n, s);
}
const Yl = /* @__PURE__ */ Symbol("_vei");
function su(e, t, n, s, l = null) {
  const i = e[Yl] || (e[Yl] = {}), o = i[t];
  if (s && o)
    o.value = s;
  else {
    const [r, a] = ou(t);
    if (s) {
      const y = i[t] = uu(
        s,
        l
      );
      Rt(e, r, y, a);
    } else o && (nu(e, r, o, a), i[t] = void 0);
  }
}
const lu = /(Once|Passive|Capture)$/, iu = /^on:?(?:Once|Passive|Capture)$/;
function ou(e) {
  let t, n;
  for (; (n = e.match(lu)) && !iu.test(e); )
    t || (t = {}), e = e.slice(0, e.length - n[1].length), t[n[1].toLowerCase()] = !0;
  return [e[2] === ":" ? e.slice(3) : Vt(e.slice(2)), t];
}
let Ls = 0;
const ru = /* @__PURE__ */ Promise.resolve(), au = () => Ls || (ru.then(() => Ls = 0), Ls = Date.now());
function uu(e, t) {
  const n = (s) => {
    if (!s._vts)
      s._vts = Date.now();
    else if (s._vts <= n.attached)
      return;
    const l = n.value;
    if (se(l)) {
      const i = s.stopImmediatePropagation;
      s.stopImmediatePropagation = () => {
        i.call(s), s._stopped = !0;
      };
      const o = l.slice(), r = [s];
      for (let a = 0; a < o.length && !s._stopped; a++) {
        const y = o[a];
        y && tt(
          y,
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
  return n.value = e, n.attached = au(), n;
}
const Zl = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // lowercase letter
e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, cu = (e, t, n, s, l, i) => {
  const o = l === "svg";
  t === "class" ? Ja(e, s, o) : t === "style" ? Po(e, n, s) : os(t) ? rs(t) || su(e, t, n, s, i) : (t[0] === "." ? (t = t.slice(1), !0) : t[0] === "^" ? (t = t.slice(1), !1) : fu(e, t, s, o)) ? (Xl(e, t, s), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && Jl(e, t, s, o, i, t !== "value")) : /* #11081 force set props for possible async custom element */ e._isVueCE && // #12408 check if it's declared prop or it's async custom element
  (du(e, t) || // @ts-expect-error _def is private
  e._def.__asyncLoader && (/[A-Z]/.test(t) || !$e(s))) ? Xl(e, We(t), s, i, t) : (t === "true-value" ? e._trueValue = s : t === "false-value" && (e._falseValue = s), Jl(e, t, s, o));
};
function fu(e, t, n, s) {
  if (s)
    return !!(t === "innerHTML" || t === "textContent" || t in e && Zl(t) && oe(n));
  if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "sandbox" && e.tagName === "IFRAME" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA")
    return !1;
  if (t === "width" || t === "height") {
    const l = e.tagName;
    if (l === "IMG" || l === "VIDEO" || l === "CANVAS" || l === "SOURCE")
      return !1;
  }
  return Zl(t) && $e(n) ? !1 : t in e;
}
function du(e, t) {
  const n = (
    // @ts-expect-error _def is private
    e._def.props
  );
  if (!n)
    return !1;
  const s = We(t);
  return Array.isArray(n) ? n.some((l) => We(l) === s) : Object.keys(n).some((l) => We(l) === s);
}
const ln = (e) => {
  const t = e.props["onUpdate:modelValue"] || !1;
  return se(t) ? (n) => Wn(t, n) : t;
};
function pu(e) {
  e.target.composing = !0;
}
function Ql(e) {
  const t = e.target;
  t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
const gt = /* @__PURE__ */ Symbol("_assign"), Bn = /* @__PURE__ */ Symbol("_initialValue");
function Ps(e, t, n) {
  return t && (e = e.trim()), n && (e = In(e)), e;
}
const ht = {
  created(e, { modifiers: { lazy: t, trim: n, number: s } }, l) {
    e.parentNode && (e.type === "text" ? e[Bn] = e.defaultValue.replace(/[\r\n]/g, "") : e.type === "textarea" && (e[Bn] = e.defaultValue.replace(/\r\n?/g, `
`))), e[gt] = ln(l);
    const i = s || l.props && l.props.type === "number";
    Rt(e, t ? "change" : "input", (o) => {
      o.target.composing || e[gt](Ps(e.value, n, i));
    }), (n || i) && Rt(e, "change", () => {
      e.value = Ps(e.value, n, i);
    }), t || (Rt(e, "compositionstart", pu), Rt(e, "compositionend", Ql), Rt(e, "change", Ql));
  },
  // set value on mounted so it's after min/max for type="range"
  mounted(e, { value: t, modifiers: { trim: n, number: s } }) {
    const l = t ?? "", i = e[Bn];
    delete e[Bn], i !== void 0 && (e.type === "text" || e.type === "textarea") && e.value !== i ? e[gt](Ps(e.value, n, s)) : e.value = l;
  },
  beforeUpdate(e, { value: t, oldValue: n, modifiers: { lazy: s, trim: l, number: i } }, o) {
    if (e[gt] = ln(o), e.composing) return;
    const r = (i || e.type === "number") && !/^0\d/.test(e.value) ? In(e.value) : e.value, a = t ?? "";
    if (r === a)
      return;
    const y = e.getRootNode();
    (y instanceof Document || y instanceof ShadowRoot) && y.activeElement === e && e.type !== "range" && (s && t === n || l && e.value.trim() === a) || (e.value = a);
  }
}, hu = {
  // #4096 array checkboxes need to be deep traversed
  deep: !0,
  created(e, t, n) {
    e[gt] = ln(n), Rt(e, "change", () => {
      const s = e._modelValue, l = On(e), i = e.checked, o = e[gt];
      if (se(s)) {
        const r = tl(s, l), a = r !== -1;
        if (i && !a)
          o(s.concat(l));
        else if (!i && a) {
          const y = [...s];
          y.splice(r, 1), o(y);
        }
      } else if (At(s)) {
        const r = new Set(s);
        i ? r.add(l) : r.delete(l), o(r);
      } else
        o(Oo(e, i));
    });
  },
  // set initial checked on mount to wait for true-value/false-value
  mounted: ei,
  beforeUpdate(e, t, n) {
    e[gt] = ln(n), ei(e, t, n);
  }
};
function ei(e, { value: t, oldValue: n }, s) {
  e._modelValue = t;
  let l;
  if (se(t))
    l = tl(t, s.props.value) > -1;
  else if (At(t))
    l = t.has(s.props.value);
  else {
    if (t === n) return;
    l = Lt(t, Oo(e, !0));
  }
  e.checked !== l && (e.checked = l);
}
const vu = {
  // <select multiple> value need to be deep traversed
  deep: !0,
  created(e, { value: t, modifiers: { number: n } }, s) {
    e._modelValue = t, Rt(e, "change", () => {
      const l = Array.prototype.filter.call(e.options, (a) => a.selected).map(
        (a) => n ? In(On(a)) : On(a)
      ), i = e.multiple, o = i ? At(e._modelValue) ? new Set(l) : l : l[0], r = e._pendingValue = [
        i,
        i ? se(o) ? l.slice() : l : o
      ];
      try {
        e[gt](o);
      } finally {
        Zt(() => {
          e._pendingValue === r && (e._pendingValue = void 0);
        });
      }
    }), e[gt] = ln(s);
  },
  // set value in mounted & updated because <select> relies on its children
  // <option>s.
  mounted(e, { value: t, modifiers: { number: n } }) {
    ti(e, t, n);
  },
  beforeUpdate(e, { value: t }, n) {
    e._modelValue = t, e[gt] = ln(n);
  },
  updated(e, { value: t, modifiers: { number: n } }) {
    const s = e._pendingValue;
    e._pendingValue = void 0, (!s || s[0] !== e.multiple || !mu(t, s[1], s[0])) && ti(e, t, n);
  }
};
function mu(e, t, n) {
  if (!n || se(e)) return Lt(e, t);
  if (At(e)) {
    if (e.size !== t.length) return !1;
    for (const s of t)
      if (!e.has(s)) return !1;
    return !0;
  }
  return !1;
}
function ti(e, t, n = !1) {
  const s = e.multiple, l = se(t);
  if (!(s && !l && !At(t))) {
    for (let i = 0, o = e.options.length; i < o; i++) {
      const r = e.options[i], a = On(r);
      if (s)
        if (l) {
          const y = typeof a;
          y === "string" || y === "number" ? r.selected = t.some((h) => String(h) === String(a)) : r.selected = tl(t, a) > -1;
        } else
          r.selected = t.has(a) || n && typeof a == "string" && t.has(In(a));
      else if (Lt(On(r), t)) {
        e.selectedIndex !== i && (e.selectedIndex = i);
        return;
      }
    }
    !s && e.selectedIndex !== -1 && (e.selectedIndex = -1);
  }
}
function On(e) {
  return "_value" in e ? e._value : e.value;
}
function Oo(e, t) {
  const n = t ? "_trueValue" : "_falseValue";
  return n in e ? e[n] : t;
}
const gu = ["ctrl", "shift", "alt", "meta"], yu = {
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
  exact: (e, t) => gu.some((n) => e[`${n}Key`] && !t.includes(n))
}, Ge = (e, t) => {
  if (!e) return e;
  const n = e._withMods || (e._withMods = {}), s = t.join(".");
  return n[s] || (n[s] = ((l, ...i) => {
    for (let o = 0; o < t.length; o++) {
      const r = yu[t[o]];
      if (r && r(l, t)) return;
    }
    return e(l, ...i);
  }));
}, bu = {
  esc: "escape",
  space: " ",
  up: "arrow-up",
  left: "arrow-left",
  right: "arrow-right",
  down: "arrow-down",
  delete: "backspace"
}, Un = (e, t) => {
  const n = e._withKeys || (e._withKeys = {}), s = t.join("."), l = n[s];
  if (l) return l;
  const i = t.some((o) => o === "left" || o === "right");
  return n[s] = ((o) => {
    if (!("key" in o))
      return i ? e(o) : void 0;
    const r = Vt(o.key);
    if (t.some(
      (a) => a === r || bu[a] === r
    ))
      return e(o);
  });
}, _u = /* @__PURE__ */ Ae({ patchProp: cu }, Ba);
let ni;
function ku() {
  return ni || (ni = ka(_u));
}
const wu = ((...e) => {
  const t = ku().createApp(...e), { mount: n } = t;
  return t.mount = (s) => {
    const l = Cu(s);
    if (!l) return;
    const i = t._component;
    !oe(i) && !i.render && !i.template && (i.template = l.innerHTML), l.nodeType === 1 && (l.textContent = "");
    const o = n(l, !1, xu(l));
    return l instanceof Element && (l.removeAttribute("v-cloak"), l.setAttribute("data-v-app", "")), o;
  }, t;
});
function xu(e) {
  if (e instanceof SVGElement)
    return "svg";
  if (typeof MathMLElement == "function" && e instanceof MathMLElement)
    return "mathml";
}
function Cu(e) {
  return $e(e) ? document.querySelector(e) : e;
}
const si = (e) => e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), Su = (e) => e.replace(
  /^([A-Z])|[\s-_]+(\w)/g,
  (t, n, s) => s ? s.toUpperCase() : n.toLowerCase()
), $u = (e) => {
  const t = Su(e);
  return t.charAt(0).toUpperCase() + t.slice(1);
}, Mu = (...e) => e.filter((t, n, s) => !!t && t.trim() !== "" && s.indexOf(t) === n).join(" ").trim();
var Kn = {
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
const Tu = ({ size: e, strokeWidth: t = 2, absoluteStrokeWidth: n, color: s, iconNode: l, name: i, class: o, ...r }, { slots: a }) => ss(
  "svg",
  {
    ...Kn,
    width: e || Kn.width,
    height: e || Kn.height,
    stroke: s || Kn.stroke,
    "stroke-width": n ? Number(t) * 24 / Number(e) : t,
    class: Mu(
      "lucide",
      ...i ? [`lucide-${si($u(i))}-icon`, `lucide-${si(i)}`] : ["lucide-icon"]
    ),
    ...r
  },
  [...l.map((y) => ss(...y)), ...a.default ? [a.default()] : []]
);
const ce = (e, t) => (n, { slots: s }) => ss(
  Tu,
  {
    ...n,
    iconNode: t,
    name: e
  },
  s
);
const Eu = ce("arrow-down-wide-narrow", [
  ["path", { d: "m3 16 4 4 4-4", key: "1co6wj" }],
  ["path", { d: "M7 20V4", key: "1yoxec" }],
  ["path", { d: "M11 4h10", key: "1w87gc" }],
  ["path", { d: "M11 8h7", key: "djye34" }],
  ["path", { d: "M11 12h4", key: "q8tih4" }]
]);
const Os = ce("arrow-right", [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "m12 5 7 7-7 7", key: "xquz4c" }]
]);
const Xs = ce("arrow-up-right", [
  ["path", { d: "M7 7h10v10", key: "1tivn9" }],
  ["path", { d: "M7 17 17 7", key: "1vkiza" }]
]);
const Au = ce("building-2", [
  ["path", { d: "M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z", key: "1b4qmf" }],
  ["path", { d: "M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2", key: "i71pzd" }],
  ["path", { d: "M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2", key: "10jefs" }],
  ["path", { d: "M10 6h4", key: "1itunk" }],
  ["path", { d: "M10 10h4", key: "tcdvrf" }],
  ["path", { d: "M10 14h4", key: "kelpxr" }],
  ["path", { d: "M10 18h4", key: "1ulq68" }]
]);
const Io = ce("check", [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]);
const Ys = ce("chevron-left", [
  ["path", { d: "m15 18-6-6 6-6", key: "1wnfg3" }]
]);
const is = ce("chevron-right", [
  ["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]
]);
const li = ce("eye-off", [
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
const Ro = ce("file-box", [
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
const pl = ce("folder-open", [
  [
    "path",
    {
      d: "m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2",
      key: "usdka0"
    }
  ]
]);
const Lu = ce("folder-search", [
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
const Pu = ce("folder", [
  [
    "path",
    {
      d: "M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z",
      key: "1kt360"
    }
  ]
]);
const Ou = ce("gallery-horizontal-end", [
  ["path", { d: "M2 7v10", key: "a2pl2d" }],
  ["path", { d: "M6 5v14", key: "1kq3d7" }],
  ["rect", { width: "12", height: "18", x: "10", y: "3", rx: "2", key: "13i7bc" }]
]);
const Iu = ce("grid-3x3", [
  ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
  ["path", { d: "M3 9h18", key: "1pudct" }],
  ["path", { d: "M3 15h18", key: "5xshup" }],
  ["path", { d: "M9 3v18", key: "fh3hqa" }],
  ["path", { d: "M15 3v18", key: "14nvp0" }]
]);
const Ru = ce("image-plus", [
  ["path", { d: "M16 5h6", key: "1vod17" }],
  ["path", { d: "M19 2v6", key: "4bpg5p" }],
  ["path", { d: "M21 11.5V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7.5", key: "1ue2ih" }],
  ["path", { d: "m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21", key: "1xmnt7" }],
  ["circle", { cx: "9", cy: "9", r: "2", key: "af1f0g" }]
]);
const ju = ce("languages", [
  ["path", { d: "m5 8 6 6", key: "1wu5hv" }],
  ["path", { d: "m4 14 6-6 2-3", key: "1k1g8d" }],
  ["path", { d: "M2 5h12", key: "or177f" }],
  ["path", { d: "M7 2h1", key: "1t2jsx" }],
  ["path", { d: "m22 22-5-10-5 10", key: "don7ne" }],
  ["path", { d: "M14 18h6", key: "1m8k6r" }]
]);
const Du = ce("layers", [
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
const ii = ce("library-big", [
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
const oi = ce("loader-circle", [
  ["path", { d: "M21 12a9 9 0 1 1-6.219-8.56", key: "13zald" }]
]);
const Fu = ce("maximize-2", [
  ["path", { d: "M15 3h6v6", key: "1q9fwt" }],
  ["path", { d: "m21 3-7 7", key: "1l2asr" }],
  ["path", { d: "m3 21 7-7", key: "tjx5ai" }],
  ["path", { d: "M9 21H3v-6", key: "wtvkvv" }]
]);
const Nu = ce("minimize-2", [
  ["path", { d: "m14 10 7-7", key: "oa77jy" }],
  ["path", { d: "M20 10h-6V4", key: "mjg0md" }],
  ["path", { d: "m3 21 7-7", key: "tjx5ai" }],
  ["path", { d: "M4 14h6v6", key: "rmj7iw" }]
]);
const Vu = ce("minus", [["path", { d: "M5 12h14", key: "1ays0h" }]]);
const Hu = ce("pencil", [
  [
    "path",
    {
      d: "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",
      key: "1a8usu"
    }
  ],
  ["path", { d: "m15 5 4 4", key: "1mk7zo" }]
]);
const Is = ce("plus", [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "M12 5v14", key: "s699le" }]
]);
const Bu = ce("refresh-cw", [
  ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
  ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
  ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
  ["path", { d: "M8 16H3v5", key: "1cv678" }]
]);
const Uu = ce("rotate-ccw", [
  ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
  ["path", { d: "M3 3v5h5", key: "1xhq8a" }]
]);
const Ku = ce("scan", [
  ["path", { d: "M3 7V5a2 2 0 0 1 2-2h2", key: "aa7l1z" }],
  ["path", { d: "M17 3h2a2 2 0 0 1 2 2v2", key: "4qcy5o" }],
  ["path", { d: "M21 17v2a2 2 0 0 1-2 2h-2", key: "6vwrx8" }],
  ["path", { d: "M7 21H5a2 2 0 0 1-2-2v-2", key: "ioqczr" }]
]);
const Wu = ce("search", [
  ["path", { d: "m21 21-4.34-4.34", key: "14j7rj" }],
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }]
]);
const qu = ce("settings-2", [
  ["path", { d: "M14 17H5", key: "gfn3mx" }],
  ["path", { d: "M19 7h-9", key: "6i9tg" }],
  ["circle", { cx: "17", cy: "17", r: "3", key: "18b49y" }],
  ["circle", { cx: "7", cy: "7", r: "3", key: "dfmy0x" }]
]);
const zu = ce("sliders-horizontal", [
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
const jo = ce("square", [
  ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }]
]);
const Do = ce("terminal", [
  ["path", { d: "M12 19h8", key: "baeox8" }],
  ["path", { d: "m4 17 6-6-6-6", key: "1yngyt" }]
]);
const Gu = ce("undo-2", [
  ["path", { d: "M9 14 4 9l5-5", key: "102s5s" }],
  ["path", { d: "M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11", key: "f3b9sd" }]
]);
const Ju = ce("volume-2", [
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
const Xu = ce("volume-x", [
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
const Nt = ce("x", [
  ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
  ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
]);
const Yu = ce("zoom-in", [
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }],
  ["line", { x1: "21", x2: "16.65", y1: "21", y2: "16.65", key: "13gj7c" }],
  ["line", { x1: "11", x2: "11", y1: "8", y2: "14", key: "1vmskp" }],
  ["line", { x1: "8", x2: "14", y1: "11", y2: "11", key: "durymu" }]
]);
const Zu = ce("zoom-out", [
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }],
  ["line", { x1: "21", x2: "16.65", y1: "21", y2: "16.65", key: "13gj7c" }],
  ["line", { x1: "8", x2: "14", y1: "11", y2: "11", key: "durymu" }]
]), Qu = { class: "firm" }, ec = ["src"], tc = { class: "monogram" }, nc = ["src"], sc = { class: "row" }, lc = {
  key: 0,
  class: "tag firmKind"
}, ic = { key: 0 }, oc = { key: 1 }, rc = { class: "tools" }, ac = ["href"], uc = ["href"], cc = { class: "row" }, fc = { class: "row" }, dc = ["src"], pc = ["value"], hc = ["value"], vc = { class: "row" }, mc = { role: "alert" }, gc = ["disabled"], yc = /* @__PURE__ */ rn({
  __name: "Studio",
  props: {
    firm: {},
    title: {},
    background: {}
  },
  setup(e) {
    const t = e, n = /* @__PURE__ */ U(), s = /* @__PURE__ */ U(!1), l = /* @__PURE__ */ U(""), i = /* @__PURE__ */ U(""), o = { company: "公司", circle: "社团", person: "个人", unknown: "未分类" }, r = { dlsite: "DLsite 全部作品", steam: "Steam 开发者页", itch: "itch.io", official: "官网", twitter: "X / Twitter", website: "官网", youtube: "YouTube", pixiv: "Pixiv", ci_en: "Ci-en" }, a = Me(() => o[t.firm.type || ""] || ""), y = Me(() => Object.entries(t.firm.links || {}).filter(([, L]) => /^https?:\/\//i.test(L))), h = Me(() => t.firm.logo ? "data:image/png;base64," + t.firm.logo : ""), _ = Me(() => t.firm.aliases?.filter((L) => L !== t.title).join("  ·  "));
    function w() {
      const L = n.value.querySelector("form");
      L.reset(), L.elements.namedItem("desc").value = t.firm.desc || "", L.elements.namedItem("homepage").value = t.firm.homepage || "", i.value = h.value, l.value = "", n.value.showModal();
    }
    async function O(L) {
      const F = L.target.files?.[0];
      if (!F) return;
      if (F.size > 2 * 1024 * 1024) {
        l.value = "图片不能超过 2 MB";
        return;
      }
      const J = new FileReader();
      J.onload = () => {
        i.value = String(J.result), l.value = "";
      }, J.readAsDataURL(F);
    }
    async function S(L) {
      const F = new FormData(L.target), J = { desc: F.get("desc"), homepage: F.get("homepage") };
      i.value !== h.value && (J.logo = i.value.split(",")[1] || ""), s.value = !0;
      try {
        const { id: D, revision: z } = t.firm, E = await fetch("/api/studio", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: D, expected: z, patch: J }) });
        if (!E.ok) throw Error((await E.json()).error);
        location.reload();
      } catch (D) {
        l.value = String(D), s.value = !1;
      }
    }
    return (L, F) => (C(), A(ue, null, [
      u("section", Qu, [
        e.background ? (C(), A("img", {
          key: 0,
          class: "firmBackdrop",
          src: e.background,
          alt: ""
        }, null, 8, ec)) : te("", !0),
        u("div", tc, [
          h.value ? (C(), A("img", {
            key: 0,
            src: h.value,
            alt: ""
          }, null, 8, nc)) : (C(), A(ue, { key: 1 }, [
            ie(H(e.title.slice(0, 1)), 1)
          ], 64))
        ]),
        u("div", null, [
          u("div", sc, [
            u("span", null, [
              F[2] || (F[2] = u("a", { href: "#/studios" }, "← 全部厂商", -1)),
              a.value ? (C(), A("span", lc, H(a.value), 1)) : te("", !0)
            ]),
            e.firm.revision ? (C(), A("button", {
              key: 0,
              class: "editFirm",
              onClick: w
            }, [
              X(Z(Hu), { size: 14 }),
              F[3] || (F[3] = ie(" 编辑资料", -1))
            ])) : te("", !0)
          ]),
          _.value ? (C(), A("small", ic, H(_.value), 1)) : te("", !0),
          e.firm.desc ? (C(), A("p", oc, H(e.firm.desc), 1)) : te("", !0),
          u("div", rc, [
            /^https?:\/\//i.test(e.firm.homepage || "") ? (C(), A("a", {
              key: 0,
              href: e.firm.homepage,
              target: "_blank",
              rel: "noreferrer"
            }, [
              F[4] || (F[4] = ie("官网 ", -1)),
              X(Z(Xs), { size: 14 })
            ], 8, ac)) : te("", !0),
            (C(!0), A(ue, null, Be(y.value.filter(([, J]) => J !== e.firm.homepage), ([J, D]) => (C(), A("a", {
              key: J,
              href: D,
              target: "_blank",
              rel: "noreferrer"
            }, [
              ie(H(r[J] || J) + " ", 1),
              X(Z(Xs), { size: 14 })
            ], 8, uc))), 128))
          ])
        ])
      ]),
      u("dialog", {
        ref_key: "edit",
        ref: n,
        class: "firmEditor"
      }, [
        u("form", {
          onSubmit: Ge(S, ["prevent"])
        }, [
          u("div", cc, [
            u("h2", null, H(e.title), 1),
            u("button", {
              type: "button",
              "aria-label": "关闭",
              onClick: F[0] || (F[0] = (J) => n.value?.close())
            }, [
              X(Z(Nt))
            ])
          ]),
          u("div", fc, [
            i.value ? (C(), A("img", {
              key: 0,
              src: i.value,
              alt: "标志预览"
            }, null, 8, dc)) : te("", !0),
            u("label", null, [
              F[5] || (F[5] = ie("厂商标志", -1)),
              u("input", {
                type: "file",
                accept: "image/png,image/jpeg,image/webp",
                onChange: O
              }, null, 32)
            ]),
            i.value ? (C(), A("button", {
              key: 1,
              type: "button",
              onClick: F[1] || (F[1] = (J) => i.value = "")
            }, "移除")) : te("", !0)
          ]),
          u("label", null, [
            F[6] || (F[6] = ie("厂商简介", -1)),
            u("textarea", {
              name: "desc",
              rows: "6",
              maxlength: "4000",
              value: e.firm.desc
            }, null, 8, pc)
          ]),
          u("label", null, [
            F[7] || (F[7] = ie("官网", -1)),
            u("input", {
              type: "url",
              name: "homepage",
              value: e.firm.homepage,
              placeholder: "https://"
            }, null, 8, hc)
          ]),
          u("div", vc, [
            u("output", mc, H(l.value), 1),
            u("button", {
              class: "accent",
              disabled: s.value
            }, "保存资料", 8, gc)
          ])
        ], 32)
      ], 512)
    ], 64));
  }
}), bc = ["src"], _c = ["src", "alt"], kc = {
  key: 2,
  class: "immersivePlaceholder"
}, wc = ["inert"], xc = { class: "immersiveActions" }, Cc = ["aria-label", "title", "aria-pressed"], Sc = ["inert", "disabled"], $c = ["inert", "disabled"], Mc = ["inert"], Tc = { key: 0 }, Ec = ["inert"], Ac = ["disabled"], Lc = ["disabled"], Pc = ["inert"], Oc = {
  class: "immersiveProgress",
  "aria-hidden": "true"
}, Ic = /* @__PURE__ */ rn({
  __name: "Shelf",
  props: {
    items: {},
    original: { type: Boolean }
  },
  setup(e, { expose: t }) {
    const n = e, s = /* @__PURE__ */ U(), l = /* @__PURE__ */ U(0), i = /* @__PURE__ */ U(1), o = /* @__PURE__ */ U(!1), r = /* @__PURE__ */ U(!1), a = /* @__PURE__ */ U(!1), y = /* @__PURE__ */ U("1600px"), h = /* @__PURE__ */ U(!0), _ = /* @__PURE__ */ U(!1), w = /* @__PURE__ */ U(localStorage.getItem("gamevault-immersive-muted") === "true"), O = Me(() => n.items[l.value]), S = (V) => n.original && V.original || V.title, L = Me(() => {
      if (!O.value) return "";
      const V = O.value.original;
      return V && V !== S(O.value) ? V : O.value.dev || "";
    }), F = (V) => V.art || V.cover || "", J = (V) => String(V).padStart(2, "0"), D = Me(() => i.value > 0 ? "immersive-next" : "immersive-prev");
    let z, E = null, G = !1, j = 0;
    const K = globalThis;
    function N() {
      _.value || (h.value = !0, clearTimeout(z), z = setTimeout(() => {
        h.value = !1;
      }, 3200));
    }
    function R() {
      _.value = h.value, h.value = !_.value, _.value ? clearTimeout(z) : N();
    }
    function W() {
      if (w.value || document.hidden) return null;
      try {
        const V = K.__gvAudio;
        (!V || V.state === "closed") && (K.__gvAudio = new AudioContext());
        const q = K.__gvAudio;
        return q.state === "suspended" && q.resume(), q;
      } catch {
        return null;
      }
    }
    function B(V, q, fe, Oe = 0) {
      const ye = W();
      if (!ye) return;
      const x = ye.currentTime + Oe, c = ye.createOscillator(), d = ye.createGain();
      c.type = "sine", c.frequency.setValueAtTime(V, x), d.gain.setValueAtTime(1e-4, x), d.gain.exponentialRampToValueAtTime(fe, x + 0.018), d.gain.exponentialRampToValueAtTime(1e-4, x + q), c.connect(d).connect(ye.destination), c.start(x), c.stop(x + q + 0.02);
    }
    function I() {
      const V = W();
      if (!V) return;
      const q = Math.floor(V.sampleRate * 0.16), fe = V.createBuffer(1, q, V.sampleRate), Oe = fe.getChannelData(0);
      for (let k = 0; k < q; k++) Oe[k] = (Math.random() * 2 - 1) * (1 - k / q);
      const ye = V.createBufferSource(), x = V.createBiquadFilter(), c = V.createGain(), d = V.currentTime;
      ye.buffer = fe, x.type = "bandpass", x.Q.value = 0.7, x.frequency.setValueAtTime(i.value > 0 ? 520 : 760, d), x.frequency.exponentialRampToValueAtTime(i.value > 0 ? 920 : 420, d + 0.15), c.gain.setValueAtTime(1e-4, d), c.gain.exponentialRampToValueAtTime(0.018, d + 0.025), c.gain.exponentialRampToValueAtTime(1e-4, d + 0.16), ye.connect(x).connect(c).connect(V.destination), ye.start(d), B(i.value > 0 ? 196 : 174, 0.13, 0.012, 0.025);
    }
    function Q() {
      w.value = !w.value, localStorage.setItem("gamevault-immersive-muted", String(w.value)), w.value || B(330, 0.16, 0.018), N();
    }
    function le(V) {
      if (!O.value || V.getAttribute("src") !== F(O.value)) return;
      const q = V.naturalWidth / V.naturalHeight, fe = innerWidth / innerHeight;
      r.value = V.naturalWidth >= 1280 && V.naturalHeight >= 720 && q > 1.35 && q < 2.25 && Math.abs(q - fe) < 0.55, r.value || (y.value = V.naturalWidth < 1100 ? Math.round(Math.min(1080, Math.max(700, V.naturalWidth * 1.85))) + "px" : "1600px"), a.value = !1, o.value = !0;
    }
    function xe(V) {
      !O.value || V.getAttribute("src") !== F(O.value) || (a.value = !0, r.value = !1, o.value = !0);
    }
    function ee(V) {
      const q = Math.min(n.items.length - 1, Math.max(0, l.value + V));
      q !== l.value && (i.value = V > 0 ? 1 : -1, o.value = !1, a.value = !1, l.value = q, I(), N());
    }
    function re(V) {
      V.button === 0 && (E = { x: V.clientX, y: V.clientY }), N();
    }
    function ne(V) {
      if (!E) return;
      const q = V.clientX - E.x, fe = V.clientY - E.y;
      G = Math.abs(q) > 55 && Math.abs(q) > Math.abs(fe), G && ee(q < 0 ? 1 : -1), E = null;
    }
    function ge() {
      if (G) {
        G = !1;
        return;
      }
      R();
    }
    function de(V) {
      const q = Math.abs(V.deltaX) > Math.abs(V.deltaY) ? V.deltaX : V.deltaY;
      Math.abs(q) < 3 || performance.now() - j < 380 || (j = performance.now(), ee(q > 0 ? 1 : -1), N());
    }
    function ve() {
      O.value && (location.hash = O.value.url);
    }
    function Se(V) {
      const q = V.key.toLowerCase();
      if (q === "h") {
        V.preventDefault(), R();
        return;
      }
      if (q === "m") {
        V.preventDefault(), Q();
        return;
      }
      if (V.key === "Enter" && !V.target.closest("button")) {
        V.preventDefault(), ve();
        return;
      }
      N();
    }
    async function Re() {
      l.value = 0, i.value = 1, o.value = !1, a.value = !1, _.value = !1, h.value = !0, s.value?.showModal(), s.value?.focus({ preventScroll: !0 }), await Zt();
      const V = s.value?.querySelector(".immersiveArt");
      V?.complete && V.naturalWidth && le(V), N(), B(220, 0.24, 0.012), B(330, 0.28, 9e-3, 0.055);
    }
    function Te() {
      clearTimeout(z), _.value = !1, h.value = !0;
      const V = K.__gvAudio;
      V?.state === "running" && V.suspend();
    }
    return yn(() => n.items, () => {
      l.value = 0, s.value?.close();
    }), yn(l, async () => {
      await Zt(), requestAnimationFrame(() => {
        (!O.value || !F(O.value)) && (o.value = !0);
      });
    }), cl(() => {
      clearTimeout(z);
      const V = K.__gvAudio;
      V?.state === "running" && V.suspend();
    }), t({ open: Re }), (V, q) => (C(), A("dialog", {
      class: Ke(["shelf immersive", { interfaceHidden: !h.value, full: r.value, contain: !r.value }]),
      ref_key: "dialog",
      ref: s,
      tabindex: "-1",
      style: Tt({ "--contain-width": y.value }),
      "aria-label": "全屏浏览",
      onWheel: Ge(de, ["prevent"]),
      onKeydown: [
        q[7] || (q[7] = Un(Ge((fe) => ee(-1), ["prevent"]), ["left"])),
        q[8] || (q[8] = Un(Ge((fe) => ee(1), ["prevent"]), ["right"])),
        q[9] || (q[9] = Un(Ge((fe) => ee(-e.items.length), ["prevent"]), ["home"])),
        q[10] || (q[10] = Un(Ge((fe) => ee(e.items.length), ["prevent"]), ["end"])),
        Se
      ],
      onPointermove: N,
      onPointerdown: re,
      onPointerup: ne,
      onPointercancel: q[11] || (q[11] = (fe) => /* @__PURE__ */ Ie(E) ? E.value = null : E = null),
      onClose: Te
    }, [
      O.value ? (C(), A(ue, { key: 0 }, [
        u("div", {
          class: "immersiveWorld",
          onClick: ge
        }, [
          X(Vl, { name: D.value }, {
            default: Us(() => [
              (C(), A("div", {
                class: "immersiveScene",
                key: O.value.url
              }, [
                F(O.value) && !a.value ? (C(), A("img", {
                  key: 0,
                  class: "immersiveHaze",
                  src: F(O.value),
                  alt: "",
                  "aria-hidden": "true"
                }, null, 8, bc)) : te("", !0),
                F(O.value) && !a.value ? (C(), A("img", {
                  key: 1,
                  class: Ke(["immersiveArt", { loaded: o.value }]),
                  src: F(O.value),
                  alt: S(O.value),
                  draggable: "false",
                  onLoad: q[0] || (q[0] = (fe) => le(fe.target)),
                  onError: q[1] || (q[1] = (fe) => xe(fe.target))
                }, null, 42, _c)) : (C(), A("div", kc, H(S(O.value)), 1))
              ]))
            ]),
            _: 1
          }, 8, ["name"])
        ]),
        q[17] || (q[17] = u("div", {
          class: "immersiveShade",
          "aria-hidden": "true"
        }, null, -1)),
        q[18] || (q[18] = u("div", {
          class: "immersiveGrain",
          "aria-hidden": "true"
        }, null, -1)),
        u("header", {
          class: "immersiveTop chrome",
          inert: !h.value
        }, [
          u("div", xc, [
            u("button", {
              class: "soundButton",
              "aria-label": w.value ? "开启音效" : "静音",
              title: w.value ? "开启音效 · M" : "静音 · M",
              "aria-pressed": w.value,
              onClick: Ge(Q, ["stop"])
            }, [
              w.value ? (C(), mt(Z(Xu), { key: 0 })) : (C(), mt(Z(Ju), { key: 1 }))
            ], 8, Cc),
            u("button", {
              class: "exitImmersive",
              "aria-label": "返回收藏",
              title: "返回收藏 · Esc",
              onClick: q[2] || (q[2] = (fe) => s.value?.close())
            }, [
              q[12] || (q[12] = ie("返回收藏", -1)),
              X(Z(Nt))
            ])
          ])
        ], 8, wc),
        u("button", {
          class: "edgeStep previous chrome",
          inert: !h.value,
          "aria-label": "上一部",
          disabled: !l.value,
          onClick: q[3] || (q[3] = Ge((fe) => ee(-1), ["stop"]))
        }, [
          X(Z(Ys))
        ], 8, Sc),
        u("button", {
          class: "edgeStep next chrome",
          inert: !h.value,
          "aria-label": "下一部",
          disabled: l.value === e.items.length - 1,
          onClick: q[4] || (q[4] = Ge((fe) => ee(1), ["stop"]))
        }, [
          X(Z(is))
        ], 8, $c),
        X(Vl, {
          name: D.value,
          mode: "out-in"
        }, {
          default: Us(() => [
            (C(), A("section", {
              class: "immersiveCaption chrome",
              key: O.value.url,
              inert: !h.value,
              "aria-live": "polite"
            }, [
              u("h1", null, H(S(O.value)), 1),
              L.value ? (C(), A("p", Tc, H(L.value), 1)) : te("", !0),
              u("button", {
                class: "enterWork",
                onClick: ve
              }, [
                q[13] || (q[13] = u("i", null, null, -1)),
                q[14] || (q[14] = u("span", null, "查看详情", -1)),
                X(Z(Xs))
              ])
            ], 8, Mc))
          ]),
          _: 1
        }, 8, ["name"]),
        u("aside", {
          class: "immersiveChapter chrome",
          inert: !h.value
        }, [
          u("div", null, [
            u("strong", null, H(J(l.value + 1)), 1),
            u("span", null, "/ " + H(J(e.items.length)), 1)
          ]),
          u("footer", null, [
            u("button", {
              "aria-label": "上一部",
              disabled: !l.value,
              onClick: q[5] || (q[5] = (fe) => ee(-1))
            }, [
              X(Z(Ys))
            ], 8, Ac),
            u("button", {
              "aria-label": "下一部",
              disabled: l.value === e.items.length - 1,
              onClick: q[6] || (q[6] = (fe) => ee(1))
            }, [
              X(Z(is))
            ], 8, Lc)
          ])
        ], 8, Ec),
        u("footer", {
          class: "immersiveFooter chrome",
          inert: !h.value
        }, [
          q[15] || (q[15] = u("span", { class: "gestureHint" }, "拖曳或方向键切换", -1)),
          u("div", Oc, [
            u("i", {
              style: Tt({ width: (l.value + 1) / e.items.length * 100 + "%" })
            }, null, 4)
          ]),
          q[16] || (q[16] = u("div", { class: "immersiveHints" }, [
            u("span", null, [
              u("kbd", null, "H"),
              ie("隐藏界面")
            ]),
            u("span", null, [
              u("kbd", null, "M"),
              ie("静音")
            ]),
            u("span", null, [
              u("kbd", null, "Esc"),
              ie("返回")
            ])
          ], -1))
        ], 8, Pc)
      ], 64)) : te("", !0)
    ], 38));
  }
}), Rc = { class: "viewerTop" }, jc = { "aria-live": "polite" }, Dc = ["disabled"], Fc = { key: 1 }, Nc = ["disabled"], Vc = { class: "viewerBody" }, Hc = { key: 0 }, Bc = ["src", "alt"], Uc = ["aria-current", "onClick"], Kc = ["src", "alt"], Wc = /* @__PURE__ */ rn({
  __name: "Viewer",
  setup(e, { expose: t }) {
    const n = /* @__PURE__ */ U(), s = /* @__PURE__ */ U(), l = /* @__PURE__ */ U(), i = /* @__PURE__ */ U(), o = /* @__PURE__ */ en([]), r = /* @__PURE__ */ U(0), a = /* @__PURE__ */ U(""), y = /* @__PURE__ */ U(!1), h = Me(() => o.value[r.value]), _ = /* @__PURE__ */ U(1), w = /* @__PURE__ */ U(0), O = /* @__PURE__ */ U(0);
    let S, L;
    function F() {
      _.value = 1, w.value = 0, O.value = 0, L = void 0;
    }
    function J(R, W) {
      const B = l.value, I = s.value;
      if (!B || !I) return;
      const Q = (le, xe) => Math.sign(le) * Math.min(Math.abs(le), Math.max(0, xe / 2));
      w.value = Q(R, B.clientWidth * _.value - I.clientWidth), O.value = Q(W, B.clientHeight * _.value - I.clientHeight);
    }
    function D(R, W) {
      if (!l.value?.naturalWidth || !s.value) return;
      const B = s.value.getBoundingClientRect(), I = W ? W.clientX - B.left - B.width / 2 : 0, Q = W ? W.clientY - B.top - B.height / 2 : 0, le = _.value;
      _.value = Math.max(1, Math.min(5, le + R)), J(I + (w.value - I) * _.value / le, Q + (O.value - Q) * _.value / le);
    }
    function z(R) {
      R.button || _.value === 1 || (s.value?.setPointerCapture(R.pointerId), L = { id: R.pointerId, x: R.clientX - w.value, y: R.clientY - O.value });
    }
    function E() {
      L = void 0;
    }
    function G(R) {
      L?.id === R.pointerId && J(R.clientX - L.x, R.clientY - L.y);
    }
    async function j(R) {
      o.value.length && (r.value = (R + o.value.length) % o.value.length, F(), y.value = !1, S(r.value), await Zt(), i.value?.children[r.value]?.scrollIntoView({ block: "nearest", inline: "nearest" }));
    }
    function K(R, W, B, I) {
      a.value = R, o.value = W, S = I, j(B), n.value?.showModal();
    }
    function N(R) {
      if (R.key === "ArrowLeft") j(r.value - 1);
      else if (R.key === "ArrowRight") j(r.value + 1);
      else if (R.key === "+" || R.key === "=") D(0.5);
      else if (R.key === "-") D(-0.5);
      else if (R.key === "0") F();
      else return;
      R.preventDefault();
    }
    return t({ open: K }), (R, W) => (C(), A("dialog", {
      id: "zoom",
      ref_key: "dialog",
      ref: n,
      "aria-label": "作品画廊",
      onKeydown: Ge(N, ["stop"]),
      onClose: W[8] || (W[8] = (B) => o.value = [])
    }, [
      u("div", Rc, [
        u("strong", null, H(a.value), 1),
        u("small", jc, H(h.value?.label) + "　" + H(r.value + 1) + " / " + H(o.value.length), 1),
        u("button", {
          "aria-label": "缩小",
          disabled: _.value === 1,
          onClick: W[0] || (W[0] = (B) => D(-0.5))
        }, [
          X(Z(Zu))
        ], 8, Dc),
        u("button", {
          "aria-label": "还原大小",
          title: "还原大小 (0)",
          onClick: F
        }, [
          _.value === 1 ? (C(), mt(Z(Ku), { key: 0 })) : (C(), A("span", Fc, H(_.value) + "×", 1))
        ]),
        u("button", {
          "aria-label": "放大",
          disabled: _.value === 5,
          onClick: W[1] || (W[1] = (B) => D(0.5))
        }, [
          X(Z(Yu))
        ], 8, Nc),
        u("button", {
          "aria-label": "关闭大图",
          autofocus: "",
          onClick: W[2] || (W[2] = (B) => n.value?.close())
        }, [
          X(Z(Nt))
        ])
      ]),
      u("div", Vc, [
        o.value.length > 1 ? (C(), A("button", {
          key: 0,
          "aria-label": "上一张",
          onClick: W[3] || (W[3] = (B) => j(r.value - 1))
        }, [
          X(Z(Ys))
        ])) : te("", !0),
        u("div", {
          ref_key: "stage",
          ref: s,
          class: Ke(["stage", { magnified: _.value > 1 }]),
          onWheel: W[5] || (W[5] = Ge((B) => D(B.deltaY < 0 ? 0.5 : -0.5, B), ["prevent"])),
          onDblclick: W[6] || (W[6] = (B) => _.value === 1 ? D(1, B) : F()),
          onPointerdown: z,
          onPointermove: G,
          onLostpointercapture: E
        }, [
          y.value ? (C(), A("p", Hc, "图片无法加载")) : h.value ? (C(), A("img", {
            ref_key: "image",
            ref: l,
            key: h.value.url,
            src: h.value.url,
            alt: h.value.label,
            draggable: "false",
            style: Tt({ transform: "translate(" + w.value + "px," + O.value + "px) scale(" + _.value + ")" }),
            onError: W[4] || (W[4] = (B) => y.value = !0)
          }, null, 44, Bc)) : te("", !0)
        ], 34),
        o.value.length > 1 ? (C(), A("button", {
          key: 1,
          "aria-label": "下一张",
          onClick: W[7] || (W[7] = (B) => j(r.value + 1))
        }, [
          X(Z(is))
        ])) : te("", !0)
      ]),
      o.value.length > 1 ? (C(), A("div", {
        key: 0,
        class: "viewerFilm",
        ref_key: "film",
        ref: i
      }, [
        (C(!0), A(ue, null, Be(o.value, (B, I) => (C(), A("button", {
          key: I,
          "aria-current": r.value === I,
          onClick: (Q) => j(I)
        }, [
          u("img", {
            src: B.thumb,
            alt: B.label,
            loading: "lazy"
          }, null, 8, Kc)
        ], 8, Uc))), 128))
      ], 512)) : te("", !0)
    ], 544));
  }
}), qc = { class: "impHead" }, zc = { key: 0 }, Gc = { key: 1 }, Jc = { key: 2 }, Xc = { key: 3 }, Yc = { key: 4 }, Zc = { key: 5 }, Qc = ["disabled"], ef = { class: "impBody" }, tf = { class: "impChoices" }, nf = { class: "impIcon" }, sf = { class: "impIcon" }, lf = { class: "impIcon" }, of = {
  key: 0,
  class: "impError",
  role: "alert"
}, rf = { class: "impProgress" }, af = { class: "impProgressTop" }, uf = { class: "impBar" }, cf = {
  key: 0,
  class: "impCurrentName"
}, ff = { class: "impRows" }, df = { class: "impRowMain" }, pf = {
  key: 0,
  class: "impBadge"
}, hf = {
  key: 1,
  class: "impBadge warn"
}, vf = { class: "impSummary" }, mf = { key: 0 }, gf = { key: 1 }, yf = {
  key: 2,
  class: "impCheck"
}, bf = { class: "impRows" }, _f = ["onUpdate:modelValue", "aria-label"], kf = { class: "impRowMain" }, wf = { class: "impPath" }, xf = {
  key: 0,
  class: "impError"
}, Cf = { class: "impFoot" }, Sf = ["disabled"], $f = ["disabled"], Mf = { class: "impProgress" }, Tf = { class: "impProgressTop" }, Ef = { class: "impBar" }, Af = { class: "impGameMeta" }, Lf = { class: "impForm" }, Pf = { class: "impCover" }, Of = { class: "impPreview" }, If = ["src"], Rf = { class: "impFields" }, jf = { class: "wide" }, Df = { class: "wide" }, Ff = {
  key: 0,
  class: "impError",
  role: "alert"
}, Nf = { class: "impFoot" }, Vf = ["disabled"], Hf = ["disabled"], Bf = ["disabled"], Uf = { class: "impProgress" }, Kf = { class: "impProgressTop" }, Wf = { class: "impBar" }, qf = { class: "impLead" }, zf = { class: "impDone" }, Gf = { class: "impDoneIcon" }, Jf = { key: 0 }, Xf = { key: 1 }, Yf = /* @__PURE__ */ rn({
  __name: "ImportFlow",
  props: {
    desktop: { type: Boolean }
  },
  setup(e, { expose: t }) {
    const n = e, s = /* @__PURE__ */ U(), l = /* @__PURE__ */ U(), i = /* @__PURE__ */ U("choose"), o = /* @__PURE__ */ U("batch"), r = /* @__PURE__ */ U(""), a = /* @__PURE__ */ U([]), y = /* @__PURE__ */ U(0), h = /* @__PURE__ */ U(""), _ = /* @__PURE__ */ U(""), w = /* @__PURE__ */ U(!1), O = /* @__PURE__ */ U(0), S = /* @__PURE__ */ U(0), L = /* @__PURE__ */ U(0), F = /* @__PURE__ */ U(!1), J = /* @__PURE__ */ U(""), D = /* @__PURE__ */ U(0), z = /* @__PURE__ */ U(0), E = /* @__PURE__ */ U("");
    let G = 0;
    const j = /* @__PURE__ */ ds({ title_cn: "", title_jp: "", dev: "", release: "", genres: "", desc: "" }), K = /* @__PURE__ */ U(null), N = Me(() => a.value.filter((g) => g.state === "ready")), R = Me(() => a.value.filter((g) => g.state === "ready" && g.included)), W = Me(() => a.value.filter((g) => g.state === "ready" && g.included)), B = Me(() => W.value[D.value]), I = Me(() => a.value.filter((g) => g.state === "existing").length), Q = Me(() => a.value.filter((g) => g.state === "error").length), le = Me(() => a.value.length ? Math.round(y.value / a.value.length * 100) : 0), xe = Me(() => R.value.length ? Math.round(z.value / R.value.length * 100) : 0);
    function ee() {
      G++, i.value = "choose", o.value = "batch", r.value = "", a.value = [], y.value = 0, h.value = "", _.value = "", w.value = !1, O.value = 0, S.value = 0, L.value = 0, F.value = !1, J.value = "", D.value = 0, z.value = 0, E.value = "", d();
    }
    function re() {
      ee(), s.value?.showModal(), s.value.scrollTop = 0;
    }
    async function ne(g, m) {
      const v = await fetch("/api/import/" + g, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(m) }), b = await v.json().catch(() => ({ error: "请求失败" }));
      if (!v.ok) throw Error(b.error || "请求失败");
      return b;
    }
    const ge = (g) => [...new Set(g.split(/[\n,，、]/).map((m) => m.trim()).filter(Boolean))];
    async function de(g) {
      if (n.desktop) {
        _.value = "";
        try {
          const m = await ne("pick", { mode: g });
          if (!m.path) return;
          if (g === "root") {
            const v = await ne("scan", { folder: m.path });
            if (!v.items.length) {
              _.value = v.skipped ? "没有发现可以导入的游戏文件夹。" : "这个目录里没有子文件夹，可以改用「单个游戏」直接选择。";
              return;
            }
            o.value = "batch", r.value = v.root, a.value = v.items.map((b) => ({
              path: b.path,
              folder: b.folder,
              name: b.name,
              title_cn: b.title_cn,
              title_jp: b.title_jp,
              exe: "",
              exe_name: "",
              size_mb: 0,
              id: b.id,
              registered: b.registered,
              state: b.registered ? "existing" : "pending",
              included: !1
            }));
          } else
            o.value = "single", r.value = "", a.value = [{
              path: m.path,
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
          await ve();
        } catch (m) {
          _.value = m.message || String(m);
        }
      }
    }
    async function ve() {
      i.value = "probing", y.value = 0, h.value = "", _.value = "";
      const g = ++G, m = a.value;
      for (let v = 0; v < m.length; v++) {
        if (g !== G) return;
        const b = m[v];
        if (b.state === "existing") {
          y.value = v + 1;
          continue;
        }
        h.value = b.name || b.path;
        try {
          const P = await ne("probe", { path: b.path });
          if (g !== G) return;
          Object.assign(b, P), b.state = P.registered ? "existing" : "ready", b.included = !P.registered && (!!P.exe || o.value === "single");
        } catch (P) {
          if (g !== G) return;
          b.state = "error", b.error = P.message, b.included = !1;
        }
        y.value = v + 1;
      }
      g === G && (h.value = "", o.value === "single" && m[0]?.state === "ready" ? Te() : i.value = "detected");
    }
    function Se() {
      G++, i.value = "choose", a.value = [], y.value = 0, h.value = "";
    }
    function Re(g) {
      N.value.forEach((m) => m.included = g);
    }
    function Te() {
      W.value.length && (D.value = 0, V(), E.value = "", i.value = "review");
    }
    function V() {
      const g = B.value;
      g && (j.title_cn = g.title_cn || g.name, j.title_jp = g.title_jp || "", j.dev = "", j.release = "", j.genres = "", j.desc = "", E.value = "", d());
    }
    function q() {
      if (D.value + 1 >= W.value.length) {
        i.value = "done";
        return;
      }
      D.value++, V();
    }
    function fe() {
      w.value || (S.value++, q());
    }
    function Oe() {
      const g = { title_cn: j.title_cn.trim() };
      j.title_jp.trim() && (g.title_jp = j.title_jp.trim()), j.dev.trim() && (g.dev = j.dev.trim()), j.release.trim() && (g.release = j.release.trim()), j.desc.trim() && (g.desc = j.desc.trim());
      const m = ge(j.genres);
      return m.length && (g.genres = m), g;
    }
    async function ye() {
      const g = B.value;
      if (!(!g || w.value)) {
        if (!j.title_cn.trim()) {
          E.value = "请填写收藏标题";
          return;
        }
        w.value = !0, E.value = "";
        try {
          const m = await ne("confirm", {
            path: g.path,
            root: o.value === "batch" ? r.value : void 0,
            patch: Oe(),
            cover: K.value?.base64 || null
          });
          O.value++, F.value = !0, J.value = m.id, w.value = !1, q();
        } catch (m) {
          E.value = m.message || "导入失败", w.value = !1;
        }
      }
    }
    async function x() {
      const g = R.value;
      if (!g.length) return;
      i.value = "importing", z.value = 0, E.value = "", w.value = !0;
      let m = "";
      for (const v of g) {
        try {
          const b = await ne("confirm", { path: v.path, root: o.value === "batch" ? r.value : void 0, patch: {} });
          O.value++, F.value = !0, m || (m = b.id);
        } catch {
          L.value++;
        }
        z.value++;
      }
      w.value = !1, J.value = m, i.value = "done";
    }
    function c(g) {
      const m = g.target, v = m.files?.[0];
      if (!v) return;
      if (v.size > 8 * 1024 * 1024) {
        E.value = "封面请小于 8 MB", m.value = "";
        return;
      }
      if (!/^image\/(png|jpeg|webp)$/.test(v.type)) {
        E.value = "请选择 PNG、JPEG 或 WebP 图片", m.value = "";
        return;
      }
      const b = new FileReader();
      b.onerror = () => {
        E.value = "读取封面失败";
      }, b.onload = () => {
        const P = String(b.result);
        K.value = { base64: P.split(",")[1], url: P, name: v.name }, E.value = "";
      }, b.readAsDataURL(v), m.value = "";
    }
    function d() {
      K.value = null, l.value && (l.value.value = "");
    }
    function k() {
      if (w.value) return;
      const g = F.value;
      ee(), F.value = g;
    }
    function $() {
      F.value ? (O.value === 1 && J.value && (location.hash = "#/game/" + encodeURIComponent(J.value)), location.reload()) : s.value?.close();
    }
    function M() {
      F.value && location.reload();
    }
    function T(g) {
      g.target !== s.value || w.value || (i.value === "choose" || i.value === "done" || i.value === "detected") && s.value?.close();
    }
    function f(g) {
      return g >= 1024 ? (g / 1024).toFixed(1) + " GB" : g.toFixed(g >= 100 ? 0 : 1) + " MB";
    }
    function p(g) {
      return g.folder || g.path;
    }
    return t({ open: re }), (g, m) => (C(), A("dialog", {
      ref_key: "dialog",
      ref: s,
      class: "importer",
      "aria-label": "导入游戏",
      onClose: M,
      onClick: T
    }, [
      u("div", qc, [
        u("div", null, [
          m[14] || (m[14] = u("h2", null, "导入游戏", -1)),
          i.value === "probing" ? (C(), A("small", zc, "识别本地目录，不会修改游戏文件")) : i.value === "detected" ? (C(), A("small", Gc, "选择要加入收藏的作品")) : i.value === "review" ? (C(), A("small", Jc, "确认作品资料，可只填标题")) : i.value === "importing" ? (C(), A("small", Xc, "正在写入收藏")) : i.value === "done" ? (C(), A("small", Yc, "导入完成")) : (C(), A("small", Zc, "目录只读，资料保存在 GameVault"))
        ]),
        u("button", {
          type: "button",
          class: "impClose",
          "aria-label": "关闭导入",
          disabled: w.value,
          onClick: m[0] || (m[0] = (v) => s.value?.close())
        }, [
          X(Z(Nt))
        ], 8, Qc)
      ]),
      u("div", ef, [
        i.value === "choose" ? (C(), A(ue, { key: 0 }, [
          m[18] || (m[18] = u("p", { class: "impLead" }, "选择一种方式开始。批量导入会识别目录里的游戏文件夹，再交由你逐个确认。", -1)),
          u("div", tf, [
            u("button", {
              type: "button",
              class: "impChoice primary",
              onClick: m[1] || (m[1] = (v) => de("root"))
            }, [
              u("span", nf, [
                X(Z(Lu))
              ]),
              m[15] || (m[15] = u("span", null, [
                u("strong", null, "批量导入"),
                u("small", null, "选择游戏库根目录，自动识别下面的游戏文件夹")
              ], -1)),
              X(Z(Os))
            ]),
            u("button", {
              type: "button",
              class: "impChoice",
              onClick: m[2] || (m[2] = (v) => de("folder"))
            }, [
              u("span", sf, [
                X(Z(pl))
              ]),
              m[16] || (m[16] = u("span", null, [
                u("strong", null, "选择单个游戏文件夹"),
                u("small", null, "只导入这一部，自动寻找主程序")
              ], -1)),
              X(Z(Os))
            ]),
            u("button", {
              type: "button",
              class: "impChoice",
              onClick: m[3] || (m[3] = (v) => de("exe"))
            }, [
              u("span", lf, [
                X(Z(Ro))
              ]),
              m[17] || (m[17] = u("span", null, [
                u("strong", null, "选择 exe 可执行文件"),
                u("small", null, "直接指定游戏主程序，使用它所在的文件夹")
              ], -1)),
              X(Z(Os))
            ])
          ]),
          _.value ? (C(), A("p", of, H(_.value), 1)) : te("", !0)
        ], 64)) : i.value === "probing" ? (C(), A(ue, { key: 1 }, [
          u("div", rf, [
            u("div", af, [
              u("span", null, "正在识别" + H(o.value === "batch" ? "游戏目录" : "游戏"), 1),
              u("b", null, H(y.value) + " / " + H(a.value.length), 1)
            ]),
            u("div", uf, [
              u("i", {
                style: Tt({ width: le.value + "%" })
              }, null, 4)
            ]),
            h.value ? (C(), A("p", cf, [
              X(Z(oi), { class: "spin" }),
              u("span", null, H(h.value), 1)
            ])) : te("", !0)
          ]),
          u("div", ff, [
            (C(!0), A(ue, null, Be(a.value, (v) => (C(), A("div", {
              key: v.path,
              class: Ke(["impRow", v.state])
            }, [
              u("div", df, [
                u("strong", null, H(v.name || v.path), 1),
                u("small", null, H(v.state === "pending" ? "等待识别" : v.state === "existing" ? "已在收藏" : v.state === "error" ? "识别失败" : (v.exe_name || "未找到主程序") + (v.size_mb ? " · " + f(v.size_mb) : "")), 1)
              ]),
              v.state === "existing" ? (C(), A("span", pf, "已有")) : v.state === "error" ? (C(), A("span", hf, "失败")) : te("", !0)
            ], 2))), 128))
          ]),
          u("div", { class: "impFoot" }, [
            u("button", {
              type: "button",
              onClick: Se
            }, "取消")
          ])
        ], 64)) : i.value === "detected" ? (C(), A(ue, { key: 2 }, [
          u("div", vf, [
            u("span", null, [
              u("b", null, H(a.value.length), 1),
              m[19] || (m[19] = ie(" 个文件夹", -1))
            ]),
            u("span", null, [
              u("b", null, H(N.value.length), 1),
              m[20] || (m[20] = ie(" 部待确认", -1))
            ]),
            I.value ? (C(), A("span", mf, [
              u("b", null, H(I.value), 1),
              m[21] || (m[21] = ie(" 部已在收藏", -1))
            ])) : te("", !0),
            Q.value ? (C(), A("span", gf, [
              u("b", null, H(Q.value), 1),
              m[22] || (m[22] = ie(" 个失败", -1))
            ])) : te("", !0),
            o.value === "batch" && N.value.length ? (C(), A("span", yf, [
              u("button", {
                type: "button",
                onClick: m[4] || (m[4] = (v) => Re(!0))
              }, "全选"),
              u("button", {
                type: "button",
                onClick: m[5] || (m[5] = (v) => Re(!1))
              }, "全不选")
            ])) : te("", !0)
          ]),
          u("div", bf, [
            (C(!0), A(ue, null, Be(a.value, (v) => (C(), A("label", {
              key: v.path,
              class: Ke(["impRow", [v.state, { picked: v.included }]])
            }, [
              v.state === "ready" ? Je((C(), A("input", {
                key: 0,
                type: "checkbox",
                "onUpdate:modelValue": (b) => v.included = b,
                "aria-label": "选择 " + v.name
              }, null, 8, _f)), [
                [hu, v.included]
              ]) : (C(), A("span", {
                key: 1,
                class: Ke(["impBadge", { warn: v.state === "error" }])
              }, H(v.state === "existing" ? "已在收藏" : "识别失败"), 3)),
              u("div", kf, [
                u("strong", null, H(v.title_cn || v.name), 1),
                u("small", null, H(v.title_jp ? v.title_jp + " · " : "") + H(v.exe_name || (v.state === "error" ? v.error : "未找到主程序")) + H(v.size_mb ? " · " + f(v.size_mb) : ""), 1),
                u("small", wf, H(p(v)), 1)
              ])
            ], 2))), 128))
          ]),
          o.value === "single" && a.value[0]?.state === "existing" ? (C(), A("p", xf, "这部作品已经在收藏中，可以直接关闭或重新选择。")) : te("", !0),
          u("div", Cf, [
            u("button", {
              type: "button",
              onClick: k
            }, "重新选择"),
            m[23] || (m[23] = u("span", { class: "impSpacer" }, null, -1)),
            o.value === "batch" ? (C(), A("button", {
              key: 0,
              type: "button",
              disabled: !R.value.length,
              onClick: x
            }, "全部直接导入（" + H(R.value.length) + "）", 9, Sf)) : te("", !0),
            u("button", {
              type: "button",
              class: "accent",
              disabled: !W.value.length,
              onClick: Te
            }, "逐个确认导入（" + H(W.value.length) + "）", 9, $f)
          ])
        ], 64)) : i.value === "review" && B.value ? (C(), A(ue, { key: 3 }, [
          u("div", Mf, [
            u("div", Tf, [
              m[24] || (m[24] = u("span", null, "逐个确认", -1)),
              u("b", null, H(D.value + 1) + " / " + H(W.value.length), 1)
            ]),
            u("div", Ef, [
              u("i", {
                style: Tt({ width: Math.round(D.value / W.value.length * 100) + "%" })
              }, null, 4)
            ])
          ]),
          u("div", Af, [
            u("strong", null, H(B.value.name), 1),
            u("small", null, H(p(B.value)), 1),
            u("small", null, H(B.value.exe_name ? "主程序 " + B.value.exe_name : "未找到主程序，仍可导入后在详情页关联") + H(B.value.size_mb ? " · " + f(B.value.size_mb) : ""), 1)
          ]),
          u("div", Lf, [
            u("div", Pf, [
              u("div", Of, [
                K.value ? (C(), A("img", {
                  key: 0,
                  src: K.value.url,
                  alt: "封面预览"
                }, null, 8, If)) : (C(), A(ue, { key: 1 }, [
                  X(Z(Ru)),
                  m[25] || (m[25] = u("span", null, "可选封面", -1))
                ], 64))
              ]),
              u("button", {
                type: "button",
                class: "impCoverBtn",
                onClick: m[6] || (m[6] = (v) => l.value?.click())
              }, H(K.value ? "更换封面" : "选择封面"), 1),
              K.value ? (C(), A("button", {
                key: 0,
                type: "button",
                class: "impClear",
                onClick: d
              }, "移除")) : te("", !0),
              u("input", {
                ref_key: "fileInput",
                ref: l,
                class: "impFile",
                type: "file",
                accept: "image/png,image/jpeg,image/webp",
                onChange: c
              }, null, 544),
              m[26] || (m[26] = u("small", null, "PNG · JPEG · WebP，小于 8 MB", -1))
            ]),
            u("div", Rf, [
              u("label", null, [
                m[27] || (m[27] = ie("收藏标题", -1)),
                Je(u("input", {
                  "onUpdate:modelValue": m[7] || (m[7] = (v) => j.title_cn = v),
                  required: "",
                  maxlength: "200",
                  placeholder: "必填"
                }, null, 512), [
                  [ht, j.title_cn]
                ])
              ]),
              u("label", null, [
                m[28] || (m[28] = ie("原文名", -1)),
                Je(u("input", {
                  "onUpdate:modelValue": m[8] || (m[8] = (v) => j.title_jp = v),
                  maxlength: "200",
                  placeholder: "可留空，之后补充"
                }, null, 512), [
                  [ht, j.title_jp]
                ])
              ]),
              u("label", null, [
                m[29] || (m[29] = ie("开发商", -1)),
                Je(u("input", {
                  "onUpdate:modelValue": m[9] || (m[9] = (v) => j.dev = v),
                  maxlength: "200",
                  placeholder: "可留空"
                }, null, 512), [
                  [ht, j.dev]
                ])
              ]),
              u("label", null, [
                m[30] || (m[30] = ie("发售日期", -1)),
                Je(u("input", {
                  "onUpdate:modelValue": m[10] || (m[10] = (v) => j.release = v),
                  maxlength: "40",
                  placeholder: "如 2024-05-24"
                }, null, 512), [
                  [ht, j.release]
                ])
              ]),
              u("label", jf, [
                m[31] || (m[31] = ie("类型", -1)),
                Je(u("input", {
                  "onUpdate:modelValue": m[11] || (m[11] = (v) => j.genres = v),
                  maxlength: "400",
                  placeholder: "用逗号分隔，如 ADV、纯爱"
                }, null, 512), [
                  [ht, j.genres]
                ])
              ]),
              u("label", Df, [
                m[32] || (m[32] = ie("作品简介", -1)),
                Je(u("textarea", {
                  "onUpdate:modelValue": m[12] || (m[12] = (v) => j.desc = v),
                  rows: "3",
                  maxlength: "4000",
                  placeholder: "可留空，之后在详情页或交给 Agent 补充"
                }, null, 512), [
                  [ht, j.desc]
                ])
              ])
            ])
          ]),
          E.value ? (C(), A("p", Ff, H(E.value), 1)) : te("", !0),
          u("div", Nf, [
            u("button", {
              type: "button",
              disabled: w.value,
              onClick: fe
            }, "跳过这部", 8, Vf),
            m[33] || (m[33] = u("span", { class: "impSpacer" }, null, -1)),
            u("button", {
              type: "button",
              class: "impGhost",
              disabled: w.value,
              onClick: m[13] || (m[13] = (v) => i.value = "detected")
            }, "返回列表", 8, Hf),
            u("button", {
              type: "button",
              class: "accent",
              disabled: w.value,
              onClick: ye
            }, H(w.value ? "导入中…" : "确认并导入"), 9, Bf)
          ])
        ], 64)) : i.value === "importing" ? (C(), A(ue, { key: 4 }, [
          u("div", Uf, [
            u("div", Kf, [
              m[34] || (m[34] = u("span", null, "正在导入收藏", -1)),
              u("b", null, H(z.value) + " / " + H(R.value.length), 1)
            ]),
            u("div", Wf, [
              u("i", {
                style: Tt({ width: xe.value + "%" })
              }, null, 4)
            ])
          ]),
          u("p", qf, [
            X(Z(oi), { class: "spin" }),
            m[35] || (m[35] = ie(" 正在写入名片与资料，请稍候。", -1))
          ])
        ], 64)) : i.value === "done" ? (C(), A(ue, { key: 5 }, [
          u("div", zf, [
            u("span", Gf, [
              X(Z(Io))
            ]),
            u("h3", null, "已导入 " + H(O.value) + " 部作品", 1),
            S.value || L.value ? (C(), A("p", Jf, "跳过 " + H(S.value) + " 部" + H(L.value ? "，失败 " + L.value + " 部" : "") + "。其余资料可以稍后在详情页继续补充，或交给你的 Agent。", 1)) : (C(), A("p", Xf, "资料可以稍后在详情页继续补充，也可以交给你的 Agent 查询和整理。"))
          ]),
          u("div", { class: "impFoot" }, [
            u("button", {
              type: "button",
              onClick: k
            }, "继续导入"),
            m[36] || (m[36] = u("span", { class: "impSpacer" }, null, -1)),
            u("button", {
              type: "button",
              class: "accent",
              onClick: $
            }, "完成")
          ])
        ], 64)) : te("", !0)
      ])
    ], 544));
  }
}), Zf = { class: "termHead" }, Qf = { class: "termWindowActions" }, ed = ["aria-label", "title"], td = { class: "termStatus" }, nd = { class: "termLive" }, sd = { class: "termRuntime" }, ld = { class: "termScope" }, id = ["title"], od = ["disabled"], rd = ["disabled"], ad = ["disabled"], ud = {
  key: 0,
  class: "termSetup"
}, cd = {
  key: 1,
  class: "termError"
}, fd = { class: "termGlyph" }, dd = { class: "termDetail" }, pd = {
  key: 0,
  class: "termConfirm",
  role: "alert"
}, hd = ["disabled"], vd = ["disabled"], md = {
  key: 1,
  class: "termError",
  role: "alert"
}, gd = {
  key: 2,
  class: "termDone"
}, yd = ["disabled"], bd = ["disabled"], _d = { key: 2 }, kd = {
  key: 2,
  class: "termHelp"
}, wd = {
  key: 3,
  class: "termNotice"
}, xd = {
  key: 4,
  class: "termError",
  role: "alert"
}, Cd = { class: "termQuick" }, Sd = ["disabled"], $d = ["disabled"], Md = ["disabled"], Td = ["disabled"], Ed = { class: "termComposer" }, Ad = { class: "termInput" }, Ld = ["disabled"], Pd = { class: "termHints" }, Od = ["disabled"], Id = ["disabled"], Rd = /* @__PURE__ */ rn({
  __name: "Assistant",
  props: {
    desktop: { type: Boolean },
    count: {}
  },
  emits: ["configure"],
  setup(e, { expose: t, emit: n }) {
    const s = e, l = n, i = /* @__PURE__ */ U(), o = /* @__PURE__ */ U(), r = /* @__PURE__ */ U(), a = /* @__PURE__ */ U(""), y = /* @__PURE__ */ U([]), h = /* @__PURE__ */ U({ configured: !1, has_key: !1, base_url: "", model: "" }), _ = /* @__PURE__ */ U(null), w = /* @__PURE__ */ U(!1), O = /* @__PURE__ */ U(!1), S = /* @__PURE__ */ U(""), L = /* @__PURE__ */ U(""), F = /* @__PURE__ */ U(!1), J = /* @__PURE__ */ U(!1), D = /* @__PURE__ */ U(0), z = /* @__PURE__ */ U([]);
    let E = 0, G = null, j = "";
    const K = ["/import", "/scan", "/missing", "/undo", "/clear", "/model", "/help"], N = /* @__PURE__ */ U(localStorage.aiTerminalSession || crypto.randomUUID());
    localStorage.aiTerminalSession = N.value;
    try {
      _.value = JSON.parse(localStorage.aiTerminalScope || "null");
    } catch {
      _.value = null;
    }
    try {
      z.value = JSON.parse(localStorage.aiTerminalHistory || "[]");
    } catch {
      z.value = [];
    }
    E = z.value.length;
    const R = Me(() => y.value.at(-1) || null), W = Me(() => y.value.slice(D.value));
    function B() {
      return "aiTerminalJobs:" + N.value;
    }
    function I() {
      try {
        const v = JSON.parse(localStorage.getItem(B()) || "[]");
        return Array.isArray(v) ? v.filter((b) => b && typeof b.id == "string").map((b) => ["queued", "running", "needs_confirmation"].includes(b.status) ? { ...b, status: "stopped", error: "应用已重启，任务已中断", confirmation: null } : b) : [];
      } catch {
        return [];
      }
    }
    function Q() {
      try {
        localStorage.setItem(B(), JSON.stringify(W.value.slice(-12)));
      } catch {
      }
    }
    const le = Me(() => !!R.value && ["queued", "running", "needs_confirmation"].includes(R.value.status)), xe = Me(() => _.value ? { root: "批量根目录", folder: "游戏目录", exe: "EXE 主程序" }[_.value.kind] + " · " + _.value.path : "当前收藏");
    async function ee(v, b) {
      const P = await fetch("/api/assistant/" + v, b === void 0 ? void 0 : {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(b)
      }), Y = await P.json().catch(() => ({ error: "助手服务返回无效" }));
      if (!P.ok) throw Error(Y.error || "助手请求失败");
      return Y;
    }
    async function re() {
      try {
        h.value = await ee("status");
      } catch (v) {
        S.value = v.message;
      }
    }
    async function ne() {
      try {
        let v = [];
        try {
          v = (await ee("session?id=" + encodeURIComponent(N.value))).jobs || [];
        } catch {
        }
        const P = [...I().filter((Y) => !v.some((ae) => ae.id === Y.id)), ...v].sort((Y, ae) => String(Y.created_at || "").localeCompare(String(ae.created_at || "")));
        y.value = P.slice(-12), D.value = Math.min(D.value, y.value.length), R.value && ["queued", "running", "needs_confirmation"].includes(R.value.status) && ve(R.value.id), Q(), await ge();
      } catch (v) {
        S.value = v.message;
      }
    }
    async function ge() {
      await Zt(), o.value?.scrollTo({ top: o.value.scrollHeight, behavior: "smooth" });
    }
    function de(v) {
      const b = y.value.findIndex((P) => P.id === v.id);
      b < 0 ? y.value.push(v) : y.value[b] = v, Q();
    }
    async function ve(v) {
      G && clearTimeout(G), j = v;
      try {
        const b = await ee("job?id=" + encodeURIComponent(v));
        if (j !== v) return;
        de(b), await ge(), ["queued", "running", "needs_confirmation"].includes(b.status) ? G = setTimeout(() => ve(v), 600) : b.changed.length && (J.value = !0);
      } catch (b) {
        j === v && (S.value = b.message);
      }
    }
    async function Se() {
      S.value = "", L.value = "", i.value?.open || i.value?.showModal(), await Promise.all([re(), ne()]), r.value?.focus();
    }
    function Re() {
      D.value = y.value.length, F.value = !1, L.value = "屏幕已清空；会话上下文仍保留。";
    }
    function Te(v) {
      const b = _.value ? `${_.value.path}（${_.value.kind}）` : "";
      return v === "/import" ? `请导入当前作用域中的作品：${b}。先识别，再按受限流程导入，最后报告资料缺口。` : v === "/scan" ? `请只读扫描并识别当前作用域：${b}，先告诉我发现了什么，不要导入。` : v === "/missing" ? "请检查当前收藏的资料、封面和关联数据缺口，给出简洁报告。" : "";
    }
    async function V(v) {
      if (v === "/clear") {
        Re();
        return;
      }
      if (v === "/help") {
        F.value = !F.value;
        return;
      }
      if (v === "/model") {
        L.value = h.value.configured ? `当前模型：${h.value.model} · ${h.value.base_url || "默认接口"}` : "尚未配置模型，请打开模型设置。";
        return;
      }
      if (v === "/undo") {
        await d();
        return;
      }
      if (v.startsWith("/")) {
        if (!K.includes(v)) {
          L.value = "未知命令。输入 /help 查看可用命令。";
          return;
        }
        if (["/import", "/scan"].includes(v) && !_.value) {
          L.value = "请先使用上方按钮选择目录或 EXE。";
          return;
        }
      }
      if (!h.value.configured) {
        L.value = "请先完成模型配置。";
        return;
      }
      const b = Te(v) || v;
      w.value = !0, S.value = "", L.value = "", F.value = !1;
      try {
        const P = await ee("run", { message: b, session_id: N.value, scope: _.value });
        await ne(), await ve(P);
      } catch (P) {
        S.value = P.message;
      } finally {
        w.value = !1;
      }
    }
    async function q(v) {
      if (!(!h.value.configured || le.value || w.value)) {
        if (["/import", "/scan"].includes(v) && !_.value) {
          L.value = "请先使用上方按钮选择目录或 EXE。";
          return;
        }
        a.value = "", await V(v);
      }
    }
    function fe() {
      le.value || w.value || (N.value = crypto.randomUUID(), localStorage.aiTerminalSession = N.value, y.value = [], D.value = 0, L.value = "已开始新会话", S.value = "", F.value = !1, J.value = !1);
    }
    async function Oe() {
      const v = a.value.trim();
      !v || w.value || le.value || (z.value = [...z.value.filter((b) => b !== v), v].slice(-50), localStorage.aiTerminalHistory = JSON.stringify(z.value), E = z.value.length, a.value = "", await V(v));
    }
    async function ye() {
      if (R.value) {
        w.value = !0, S.value = "";
        try {
          de(await ee("stop", { id: R.value.id })), L.value = "已请求停止；当前网络请求结束后生效。";
        } catch (v) {
          S.value = v.message;
        } finally {
          w.value = !1;
        }
      }
    }
    async function x() {
      if (R.value) {
        w.value = !0, S.value = "";
        try {
          const v = await ee("retry", { id: R.value.id });
          await ne(), await ve(v);
        } catch (v) {
          S.value = v.message;
        } finally {
          w.value = !1;
        }
      }
    }
    async function c(v) {
      if (R.value) {
        w.value = !0, S.value = "";
        try {
          de(await ee("confirm", { id: R.value.id, approved: v })), ve(R.value.id);
        } catch (b) {
          S.value = b.message;
        } finally {
          w.value = !1;
        }
      }
    }
    async function d() {
      const v = R.value;
      if (!(!v || !v.changed.length) && window.confirm("撤销这次任务记录的改动？编辑会逐步回退，新导入的名片会归档，不会删除游戏文件。")) {
        w.value = !0, S.value = "";
        try {
          await ee("undo", { id: v.id }), J.value = !0, await ne(), L.value = "本次任务的已记录改动已撤销。";
        } catch (b) {
          S.value = b.message;
        } finally {
          w.value = !1;
        }
      }
    }
    async function k(v) {
      if (!(!s.desktop || le.value)) {
        S.value = "", L.value = "";
        try {
          const b = await fetch("/api/import/pick", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ mode: v }) }), P = await b.json();
          if (!b.ok) throw Error(P.error || "目录选择失败");
          if (!P.path) return;
          _.value = { path: P.path, kind: v }, localStorage.aiTerminalScope = JSON.stringify(_.value), L.value = "作用域已更新，输入 /scan 可只读识别，输入 /import 可开始导入。";
        } catch (b) {
          S.value = b.message;
        }
      }
    }
    function $() {
      _.value = null, localStorage.removeItem("aiTerminalScope"), L.value = "作用域已切换为当前收藏。";
    }
    function M() {
      i.value?.close(), l("configure");
    }
    function T() {
      i.value?.close();
    }
    function f() {
      J.value && location.reload();
    }
    function p(v) {
      v.target === i.value && T();
    }
    function g(v) {
      if (!v.isComposing) {
        if (v.ctrlKey && v.key.toLowerCase() === "c") {
          v.preventDefault(), le.value ? ye() : a.value && (a.value = "");
          return;
        }
        if (v.ctrlKey && v.key.toLowerCase() === "l") {
          v.preventDefault(), Re();
          return;
        }
        if (v.key === "Enter" && !v.shiftKey) {
          v.preventDefault(), Oe();
          return;
        }
        if (v.key === "Tab") {
          const b = K.find((P) => P.startsWith(a.value.trim()) && a.value.trim());
          b && (v.preventDefault(), a.value = b, r.value?.focus());
          return;
        }
        if (v.key === "ArrowUp" && !v.shiftKey) {
          v.preventDefault(), E = Math.max(0, E - 1), a.value = z.value[E] || "";
          return;
        }
        v.key === "ArrowDown" && !v.shiftKey && (v.preventDefault(), E = Math.min(z.value.length, E + 1), a.value = z.value[E] || "");
      }
    }
    function m(v) {
      return v == null || v === "" ? "—" : typeof v == "string" ? v : JSON.stringify(v, null, 2);
    }
    return t({ open: Se }), (v, b) => (C(), A("dialog", {
      ref_key: "dialog",
      ref: i,
      class: Ke(["assistant terminalPanel", { expanded: O.value }]),
      "aria-label": "AI 收藏任务终端",
      onClose: f,
      onCancel: Ge(T, ["prevent"]),
      onClick: p
    }, [
      u("header", Zf, [
        u("div", null, [
          u("h2", null, [
            X(Z(Do)),
            b[10] || (b[10] = ie("GAMEVAULT ", -1)),
            b[11] || (b[11] = u("span", null, "/ AGENT", -1))
          ]),
          b[12] || (b[12] = u("small", null, "smolagents · LiteLLM · 受限收藏工具", -1))
        ]),
        u("div", Qf, [
          u("button", {
            type: "button",
            "aria-label": O.value ? "退出全屏" : "全屏终端",
            title: O.value ? "退出全屏" : "全屏终端",
            onClick: b[0] || (b[0] = (P) => O.value = !O.value)
          }, [
            O.value ? (C(), mt(Z(Nu), { key: 0 })) : (C(), mt(Z(Fu), { key: 1 }))
          ], 8, ed),
          u("button", {
            type: "button",
            "aria-label": "关闭任务终端",
            title: "关闭；任务和会话会保留",
            onClick: T
          }, [
            X(Z(Nt))
          ])
        ])
      ]),
      u("div", td, [
        u("span", nd, [
          b[13] || (b[13] = u("i", null, null, -1)),
          ie(H(h.value.model || "未配置模型"), 1)
        ]),
        u("span", null, H(e.count) + " 项收藏", 1),
        u("span", sd, H(h.value.runtime?.name || "agent") + " " + H(h.value.runtime?.version || ""), 1)
      ]),
      u("div", ld, [
        u("div", null, [
          b[14] || (b[14] = u("small", null, "SCOPE", -1)),
          u("span", { title: xe.value }, H(xe.value), 9, id)
        ]),
        u("button", {
          type: "button",
          disabled: !e.desktop || le.value,
          title: "选择单个游戏目录",
          onClick: b[1] || (b[1] = (P) => k("folder"))
        }, [
          X(Z(pl)),
          b[15] || (b[15] = ie("选择目录", -1))
        ], 8, od),
        u("button", {
          type: "button",
          disabled: !e.desktop || le.value,
          title: "选择包含多个游戏的一级根目录",
          onClick: b[2] || (b[2] = (P) => k("root"))
        }, "批量根目录", 8, rd),
        u("button", {
          type: "button",
          disabled: !e.desktop || le.value,
          onClick: b[3] || (b[3] = (P) => k("exe"))
        }, [
          X(Z(Ro)),
          b[16] || (b[16] = ie("选择 EXE", -1))
        ], 8, ad),
        _.value ? (C(), A("button", {
          key: 0,
          type: "button",
          class: "termScopeClear",
          title: "清除目录作用域",
          onClick: $
        }, [
          X(Z(Nt))
        ])) : te("", !0)
      ]),
      u("section", {
        ref_key: "terminal",
        ref: o,
        class: "termLog",
        "aria-label": "终端任务记录",
        "aria-live": "polite"
      }, [
        b[29] || (b[29] = u("div", { class: "termBoot" }, [
          u("span", null, "GameVault collection shell"),
          u("span", null, "输入 /help 查看命令；直接输入中文也可以。")
        ], -1)),
        h.value.configured ? te("", !0) : (C(), A("div", ud, [
          b[18] || (b[18] = u("p", null, [
            u("span", null, "!"),
            ie(" agent runtime is not configured")
          ], -1)),
          b[19] || (b[19] = u("p", null, "在设置中选好服务商、填写自己的 API Key 并选择模型后即可使用。入口不会因未配置而消失。", -1)),
          u("button", {
            type: "button",
            onClick: M
          }, [
            b[17] || (b[17] = ie("打开模型设置", -1)),
            X(Z(is))
          ])
        ])),
        h.value.runtime && !h.value.runtime.available ? (C(), A("div", cd, "桌面运行时缺少 smolagents，请重新安装依赖或使用完整打包版本。")) : te("", !0),
        (C(!0), A(ue, null, Be(W.value, (P) => (C(), A(ue, {
          key: P.id
        }, [
          (C(!0), A(ue, null, Be(P.messages.filter((Y) => Y.role === "user"), (Y, ae) => (C(), A("div", {
            key: "u" + ae,
            class: "termUser"
          }, [
            b[20] || (b[20] = u("span", null, "›", -1)),
            u("pre", null, H(Y.content), 1)
          ]))), 128)),
          (C(!0), A(ue, null, Be(P.steps, (Y, ae) => (C(), A("details", {
            key: P.id + "s" + ae,
            class: Ke(["termStep", Y.status])
          }, [
            u("summary", null, [
              u("span", fd, H(Y.status === "success" ? "✓" : Y.status === "error" ? "✗" : Y.status === "waiting" ? "!" : "●"), 1),
              u("b", null, H(Y.label), 1),
              u("small", null, H(Y.summary), 1)
            ]),
            u("div", dd, [
              b[21] || (b[21] = u("label", null, "工具", -1)),
              u("pre", null, H(Y.name), 1),
              b[22] || (b[22] = u("label", null, "调用参数", -1)),
              u("pre", null, H(m(Y.arguments)), 1),
              b[23] || (b[23] = u("label", null, "返回结果", -1)),
              u("pre", null, H(m(Y.result)), 1)
            ])
          ], 2))), 128)),
          P.status === "needs_confirmation" && P.confirmation ? (C(), A("div", pd, [
            b[24] || (b[24] = u("strong", null, "需要确认 [Y/n]", -1)),
            u("p", null, H(P.confirmation.summary), 1),
            u("div", null, [
              u("button", {
                type: "button",
                disabled: w.value,
                onClick: b[4] || (b[4] = (Y) => c(!0))
              }, "Y / 批准", 8, hd),
              u("button", {
                type: "button",
                disabled: w.value,
                onClick: b[5] || (b[5] = (Y) => c(!1))
              }, "n / 拒绝", 8, vd)
            ])
          ])) : te("", !0),
          (C(!0), A(ue, null, Be(P.messages.filter((Y) => Y.role === "assistant"), (Y, ae) => (C(), A("div", {
            key: "a" + ae,
            class: "termAnswer"
          }, [
            b[25] || (b[25] = u("span", null, "✓", -1)),
            u("pre", null, H(Y.content), 1)
          ]))), 128)),
          P.error ? (C(), A("p", md, "✗ " + H(P.error), 1)) : te("", !0),
          ["completed", "error", "stopped"].includes(P.status) && (P.changed.length || P.status !== "completed") ? (C(), A("div", gd, [
            P.status !== "completed" ? (C(), A("button", {
              key: 0,
              type: "button",
              disabled: w.value,
              onClick: x
            }, [
              X(Z(Uu)),
              b[26] || (b[26] = ie("重试", -1))
            ], 8, yd)) : te("", !0),
            P.changed.length ? (C(), A("button", {
              key: 1,
              type: "button",
              disabled: w.value,
              onClick: d
            }, [
              X(Z(Gu)),
              b[27] || (b[27] = ie("撤销本次任务", -1))
            ], 8, bd)) : te("", !0),
            P.changed.length ? (C(), A("span", _d, H(P.changed.length) + " 项变更已记录", 1)) : te("", !0)
          ])) : te("", !0)
        ], 64))), 128)),
        F.value ? (C(), A("div", kd, [...b[28] || (b[28] = [
          xo("<p>/import <span>导入当前目录或 EXE</span></p><p>/scan <span>只读扫描当前作用域</span></p><p>/missing <span>报告收藏缺口</span></p><p>/undo <span>撤销最近任务</span></p><p>/clear <span>清屏但保留上下文</span></p><p>/model <span>显示模型配置</span></p><p>/help <span>显示此帮助</span></p>", 7)
        ])])) : te("", !0),
        L.value ? (C(), A("p", wd, H(L.value), 1)) : te("", !0),
        S.value ? (C(), A("p", xd, "✗ " + H(S.value), 1)) : te("", !0)
      ], 512),
      u("div", Cd, [
        u("button", {
          type: "button",
          disabled: !h.value.configured || le.value || w.value,
          onClick: b[6] || (b[6] = (P) => q("/scan"))
        }, "扫描当前目录", 8, Sd),
        u("button", {
          type: "button",
          disabled: !h.value.configured || le.value || w.value,
          onClick: b[7] || (b[7] = (P) => q("/import"))
        }, "导入并补全", 8, $d),
        u("button", {
          type: "button",
          disabled: !h.value.configured || le.value || w.value,
          onClick: b[8] || (b[8] = (P) => q("/missing"))
        }, "检查缺口", 8, Md),
        u("button", {
          type: "button",
          disabled: le.value || w.value,
          onClick: fe
        }, "新会话", 8, Td)
      ]),
      u("div", Ed, [
        u("div", Ad, [
          b[30] || (b[30] = u("span", null, "›", -1)),
          Je(u("textarea", {
            ref_key: "input",
            ref: r,
            "onUpdate:modelValue": b[9] || (b[9] = (P) => a.value = P),
            rows: "1",
            maxlength: "12000",
            disabled: !h.value.configured || le.value || w.value,
            "aria-label": "任务终端输入",
            placeholder: "输入任务或 / 命令…",
            onKeydown: g
          }, null, 40, Ld), [
            [ht, a.value]
          ]),
          b[31] || (b[31] = u("i", { class: "termCursor" }, null, -1))
        ]),
        u("div", Pd, [
          b[34] || (b[34] = u("span", null, "Enter 发送 · Shift+Enter 换行 · Ctrl+C 停止 · ↑↓ 历史 · Ctrl+L 清屏 · Tab 补全", -1)),
          le.value ? (C(), A("button", {
            key: 0,
            type: "button",
            disabled: w.value,
            onClick: ye
          }, [
            X(Z(jo)),
            b[32] || (b[32] = ie("停止", -1))
          ], 8, Od)) : (C(), A("button", {
            key: 1,
            type: "button",
            disabled: !a.value.trim() || w.value || !h.value.configured,
            onClick: Oe
          }, [
            b[33] || (b[33] = ie("执行", -1)),
            X(Z(Io))
          ], 8, Id))
        ]),
        b[35] || (b[35] = u("small", null, "资料会发送给所选模型。助手只限收藏相关工具，不是通用 shell；不会写游戏目录、启动程序或自动公开线索。", -1))
      ])
    ], 34));
  }
}), Fo = matchMedia("(prefers-reduced-motion: reduce)"), No = () => !Fo.matches && !document.documentElement.classList.contains("masked"), Rs = /* @__PURE__ */ new WeakMap();
function jd(e) {
  if (!e?.naturalWidth) return "167 150 240";
  if (Rs.has(e)) return Rs.get(e);
  const t = document.createElement("canvas");
  t.width = t.height = 12;
  const n = t.getContext("2d");
  n.drawImage(e, 0, 0, 12, 12);
  const s = n.getImageData(0, 0, 12, 12).data, l = [0, 0, 0];
  let i = 0;
  for (let r = 0; r < s.length; r += 4) {
    const a = s.subarray(r, r + 3), y = Math.max(...a), h = (y - Math.min(...a)) * s[r + 3];
    y < 45 || !h || (i += h, a.forEach((_, w) => l[w] += h * _));
  }
  const o = i ? l.map((r) => Math.round(32 + r * 209 / Math.max(...l))).join(" ") : "167 150 240";
  return Rs.set(e, o), o;
}
function Dd(e) {
  const t = document.createElement("div");
  t.className = "wallGlow", document.querySelector("main").prepend(t);
  let n, s;
  function l() {
    cancelAnimationFrame(s), n?.classList.remove("lit"), n = null, t.classList.remove("lit");
  }
  e.addEventListener("pointermove", (i) => {
    if (!No() || i.pointerType === "touch") return l();
    const o = i.target.closest(".game"), r = o?.querySelector(".box");
    if (!r) return l();
    if (n !== r) {
      l(), n = r;
      const a = jd(r.querySelector(":scope > img"));
      r.style.setProperty("--light", a), t.style.backgroundColor = "rgb(" + a + ")", r.classList.add("lit"), t.classList.add("lit");
    }
    cancelAnimationFrame(s), s = requestAnimationFrame(() => {
      const a = o.getBoundingClientRect(), y = (w) => Math.min(1, Math.max(0, w)), h = y((i.clientX - a.left) / a.width), _ = y((i.clientY - a.top) / r.offsetHeight);
      r.style.setProperty("--tiltX", (0.5 - _) * 5 + "deg"), r.style.setProperty("--tiltY", (h - 0.5) * 6 + "deg"), r.style.setProperty("--spot", h * 100 + "% " + _ * 100 + "%"), t.style.transform = "translate3d(" + (a.left + a.width / 2) + "px," + (a.top + r.offsetHeight / 2) + "px,0)";
    });
  }), e.addEventListener("pointerleave", l), e.addEventListener("click", l), window.addEventListener("scroll", l, { passive: !0 }), window.addEventListener("blur", l), Fo.addEventListener("change", l);
}
let dn;
function ri(e, t, n = !1) {
  const s = !!dn;
  if (dn?.(), s || !No() || !e?.isConnected || e.hash !== location.hash) return;
  const l = e.querySelector(".box > img"), i = t.querySelector(".art img");
  if (!l?.naturalWidth || !i) return;
  const o = i.getBoundingClientRect();
  if (o.bottom < 0 || o.top >= innerHeight || !o.height) return;
  const r = l.parentElement;
  r.classList.add("landing");
  const a = l.getBoundingClientRect();
  if (r.classList.remove("landing"), a.bottom < 0 || a.top > innerHeight || !a.width || !o.width) return;
  const y = l.naturalWidth / l.naturalHeight, h = (E) => Math.min(E.width, E.height * y), _ = h(a) / h(o);
  if (!Number.isFinite(_) || !_) return;
  const w = a.left + a.width / 2 - o.left - o.width / 2, O = a.top + a.height / 2 - o.top - o.height / 2;
  if (!n && !i.naturalWidth) {
    i.loading = "eager";
    const E = l.cloneNode();
    E.alt = "", E.loading = "eager", i.after(E), i.decode().then(() => E.remove(), () => E.remove());
  }
  const S = (i.naturalWidth ? i : l).cloneNode();
  S.decoding = "sync", S.className = "flyingCover", S.alt = "", S.loading = "eager", Object.assign(S.style, { position: "fixed", left: o.left + "px", top: o.top + "px", width: o.width + "px", height: o.height + "px", pointerEvents: "none", zIndex: 20, objectFit: "contain" }), (n ? document.body : t).append(S);
  const L = [{ transform: "translate(" + w + "px," + O + "px) scale(" + _ + ")" }, { transform: "none" }], F = { fill: "both", duration: n ? 230 : 310, easing: "cubic-bezier(.2,.75,.25,1)" }, J = S.animate(n ? L.reverse() : L, F);
  r.classList.add("landing");
  const D = n ? l : i.parentElement;
  D.style.visibility = "hidden";
  function z() {
    dn === z && (dn = null, D.style.removeProperty("visibility"), S.remove(), r.classList.remove("landing"), window.removeEventListener("resize", z), t.removeEventListener("scroll", z), t.removeEventListener("close", z));
  }
  dn = z, window.addEventListener("resize", z), n || (t.addEventListener("scroll", z), t.addEventListener("close", z)), J.finished.then(z, z);
}
const ai = (e) => document.getElementById(e), Vo = {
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
}, Ho = /* @__PURE__ */ new Set(["title_cn", "title_jp", "developers", "publishers", "release", "desc"]), ui = [...Ho], ci = Object.keys(Vo).filter((e) => !Ho.has(e)), fi = { steam: "Steam", dlsite: "DLsite", itch: "itch.io", official: "官方网站" }, di = /* @__PURE__ */ new Set(["aliases", "developers", "publishers", "genres", "langs", "platforms", "sources"]), Fd = (e) => [...new Set(e.split(/\r?\n/).map((t) => t.trim()).filter(Boolean))], pi = (e) => new Promise((t, n) => {
  if (e.size > 8 * 1024 * 1024) return n(Error("封面请小于 8 MB"));
  const s = new FileReader();
  s.onerror = () => n(Error("读取封面失败")), s.onload = () => t(s.result.split(",")[1]), s.readAsDataURL(e);
});
function Nd({ api: e, esc: t, series: n, meta: s, studios: l, href: i }) {
  const o = ai("editor");
  function r(a = null) {
    const y = { ...a, aliases: a?.own_aliases || [], developers: a?.developers || [a?.dev || ""], publishers: a?.publishers || [a?.publisher || ""] }, h = (E, G) => '<option value="">未指定</option>' + E.map(([j, K]) => '<option value="' + t(j) + '" ' + (j === G ? "selected" : "") + ">" + t(K) + "</option>").join(""), _ = (E, G) => E === "series_id" ? '<select name="series_id">' + h(n.map((j) => [j.id, j.name || j.id]), G) + "</select>" : E === "lookup_id" ? '<select name="lookup_id">' + h(s.lookup_ids.map((j) => [j, j]), G) + "</select>" : di.has(E) || ["desc", "notes"].includes(E) ? '<textarea rows="' + (E === "desc" ? 4 : 2) + '" name="' + E + '">' + t(Array.isArray(G) ? G.join(`
`) : G) + "</textarea>" : '<input name="' + E + '" value="' + t(G) + '" ' + (E === "title_cn" ? "required" : "") + ">", w = (E) => '<div><label for="edit-' + E + '">' + Vo[E] + "</label>" + _(E, y[E]).replace(" name=", ' id="edit-' + E + '" name=') + "</div>", O = a?.assets?.cover ? "/img?id=" + encodeURIComponent(a.id) + "&f=" + encodeURIComponent(a.assets.cover) : "";
    o.innerHTML = '<form><div class="row"><h2>' + (a ? "编辑资料" : "添加作品") + '</h2><button type="button" data-close aria-label="关闭">✕</button></div><p>只填标题即可收藏，其余资料按需补充；多项请每行填一项。</p><div class="editLayout"><div class="editCover"><div class="preview"></div><label>选择封面<input type="file" name="cover" accept="image/png,image/jpeg,image/webp"></label><button type="button" hidden class="revert">取消更换</button><small>PNG · JPEG · WebP　≤ 8 MB</small></div><div class="formGrid">' + ui.map(w).join("") + '</div></div><details class="extra"><summary>更多字段</summary><div class="formGrid">' + ci.map(w).join("") + '</div><h3>商店与官网</h3><div class="formGrid">' + Object.entries(fi).map(([E, G]) => "<label>" + G + '<input type="url" name="url-' + E + '" value="' + t(a?.links?.[E]) + '"></label>').join("") + '</div></details><footer class="row"><output role="alert"></output><button class="accent">保存到收藏</button></footer></form>';
    const S = o.querySelector("form"), L = S.elements.cover, F = S.querySelector(".preview"), J = S.querySelector(".revert");
    function D(E) {
      if (F.textContent = "暂无封面", !E) return;
      const G = new Image();
      G.alt = "封面预览", G.src = E, F.replaceChildren(G);
    }
    D(O), J.onclick = () => {
      L.value = "", J.hidden = !0, S.querySelector("output").textContent = "", D(O);
    }, L.onchange = async () => {
      const E = L.files[0];
      if (!E) return J.click();
      try {
        const G = await pi(E);
        if (L.files[0] !== E) return;
        D("data:" + E.type + ";base64," + G), J.hidden = !1, S.querySelector("output").textContent = "";
      } catch (G) {
        J.click(), S.querySelector("output").textContent = G.message;
      }
    };
    const z = new FormData(S);
    S.onsubmit = async (E) => {
      E.preventDefault();
      const G = S.querySelector(".accent");
      G.disabled = !0;
      const j = new FormData(S), K = {};
      try {
        for (const B of [...ui, ...ci]) {
          const I = j.get(B).trim();
          I !== z.get(B).trim() && (K[B] = di.has(B) ? Fd(I) : I);
        }
        if ("developers" in K) {
          K.dev = K.developers.join(", "), K.studio_id = null;
          const B = K.developers[0], I = l.filter((Q) => !Q.id.startsWith("name-") && B && [Q.id, Q.name_cn, Q.name_jp, ...Q.aliases || []].includes(B));
          I.length === 1 && (K.studio_id = I[0].id);
        }
        "publishers" in K && (K.publisher = K.publishers.join(", "));
        for (const B of Object.keys(fi)) {
          const I = "url-" + B;
          z.get(I) !== j.get(I) && ((K.links ??= {})[B] = j.get(I).trim());
        }
        const N = j.get("cover"), R = await e("card", {
          action: a ? "edit" : "create",
          id: a?.id,
          expected: a?.revision,
          patch: K,
          cover: N.size ? await pi(N) : null
        }), W = new URL(location.href);
        W.hash = i("game", R.id), W.href === location.href || history.replaceState(null, "", W), location.reload();
      } catch (N) {
        S.querySelector("output").textContent = N.message, G.disabled = !1;
      }
    }, o.showModal(), o.scrollTop = 0;
  }
  return ai("addCard").onclick = () => r(), r;
}
const js = new URLSearchParams(location.search).has("desktop"), Ee = (e) => document.getElementById(e), Ds = encodeURIComponent, _e = (e) => String(e ?? "").replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;"), st = (e, t) => (e || []).map(t).join(""), Vd = (e, t) => /^https?:\/\//i.test(e) ? `<a target="_blank" rel="noopener noreferrer" class="gold" href="${_e(e)}">${_e(t)} ↗</a>` : "";
async function Wt(e, t) {
  const n = await fetch("/api/" + e, t ? { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(t) } : {}), s = await n.json();
  if (!n.ok) throw Error(s.error);
  return s;
}
window.onunhandledrejection = (e) => alert(e.reason.message);
async function Hd(e) {
  let [t, n, s, l, i] = await Promise.all("cards studios series groups meta".split(" ").map((x) => Wt(x)));
  const o = (x) => new Map(x.map((c) => [c.id, c])), r = o(t), a = o(n), y = (x) => x.name_cn || x.name || x.name_jp || x.title_cn || x.id, h = (x) => a.get(x.studio_id), _ = (x) => h(x) ? y(h(x)) : x.dev, w = (x, c) => "#/" + x + "/" + Ds(c), O = Nd({ api: Wt, esc: _e, series: s, meta: i, studios: n, href: w }), S = (x, c, d) => "/" + (d ? "thumb" : "img") + "?id=" + Ds(x.id) + "&f=" + Ds(c), L = (x, c = !0) => x?.assets?.cover ? `<img loading="lazy" decoding="async" alt="${_e(y(x))}" src="${S(x, c ? x.thumbs.cover : x.assets.cover, c)}">` : "", F = Ee("search"), J = Ee("grid"), D = Ee("detail"), z = Ee("options");
  let E = "", G = "", j = "#/", K = [], N = 0, R;
  Dd(J);
  const W = i.facets, B = n.filter((x) => !x.id.startsWith("name-")), I = { 状态: ["收藏中", "全部", "待确认"], 语言: W.langs, 平台: W.platforms, 评分: ["≥4", "≥3"], 其他: ["显示重复副本", "有 DLC", "有本地副本", "可更新", "已分组"], 类型: W.genres, 厂商: B.map((x) => x.id) };
  z.innerHTML = st(Object.entries(I), ([x, c]) => `<h3>${x}</h3>` + st(c, (d, k) => `<label><input type="${["状态", "评分"].includes(x) ? "radio" : "checkbox"}" name="${x}" value="${_e(d)}" ${x === "状态" && !k ? "checked" : ""}>${_e(x === "厂商" ? y(a.get(d)) + " · " + a.get(d).card_count : d)}</label>`));
  const Q = [...z.querySelectorAll("input")], le = (x) => x.normalize("NFKC").toLowerCase().replace(/\s+/g, ""), xe = (x) => le(JSON.stringify(x)).includes(le(F.value)), ee = Q[0];
  Ee("refresh").onclick = () => location.reload();
  function re() {
    Q.forEach((x) => x.checked = x === ee), F.value = "", Ee("sort").selectedIndex = 0, ne();
  }
  function ne() {
    const x = { studios: B, series: G ? null : s, groups: l }[E], c = o({ studio: n, series: s, group: l }[E] || []).get(G);
    if (e.firm.value = E === "studio" ? c : null, e.page.value = { route: E, title: c ? y(c) : { studios: "厂商", series: "系列", groups: "分组" }[E] || "我的收藏", list: !!x, homepage: /^https?:\/\//i.test(c?.homepage) ? c.homepage : "" }, x) {
      e.items.value = x.filter((f) => xe(f)).map((f) => {
        const p = f.works || f.ids;
        return {
          id: f.id,
          title: y(f),
          url: w({ studios: "studio", series: "series", groups: "group" }[E], f.id),
          count: p.length,
          color: f.color,
          homepage: /^https?:\/\//i.test(f.homepage) ? f.homepage : null,
          roles: f.roles ? "开发 " + (f.roles.developer?.length || 0) + " · 发行 " + (f.roles.publisher?.length || 0) : f.type,
          pictures: p.map((g) => r.get(g)).filter((g) => g?.assets?.cover).slice(0, 4).map((g) => S(g, g.thumbs.cover, !0))
        };
      });
      return;
    }
    const d = Q.filter((f) => f.checked && f !== Q[0]);
    e.filters.value = d.map((f) => ({ index: Q.indexOf(f), label: f.parentNode.textContent }));
    const k = (f, p) => d.some((g) => g.name === f && g.value === p), $ = (f, p) => !d.some((g) => g.name === f) || d.some((g) => g.name === f && p?.includes(g.value));
    K = t.filter((f) => !f.archived && (!G || (c?.works || c?.ids || []).includes(f.id)) && (k("状态", "全部") || (k("状态", "待确认") ? !["verified", "ignored"].includes(f.status) : f.status !== "ignored")) && (!f.duplicate_of || k("其他", "显示重复副本")) && xe([f.id, f.title_cn, f.title_jp, f.aliases, f.dev, h(f)?.aliases, _(f), f.genres, f.publisher, f.developers, f.publishers, f.notes, f.lookup, f.clues, f.links_norm]) && $("厂商", f.companies?.map((p) => p.id) || [f.studio_id]) && $("语言", f.langs) && $("平台", f.platforms_norm) && $("类型", f.genres) && (!k("其他", "有 DLC") || f.dlcs?.length) && (!k("其他", "可更新") || f.update_available) && (!k("其他", "有本地副本") || f.copies.some((p) => p.folder_ok)) && (!k("其他", "已分组") || l.some((p) => p.ids.includes(f.id))) && (f.rating || 0) >= (k("评分", "≥4") ? 4 : k("评分", "≥3") ? 3 : 0));
    const M = [null, (f, p) => p.rating - f.rating, (f, p) => String(p.release || "").localeCompare(f.release || ""), (f, p) => y(f).localeCompare(y(p), "zh"), (f, p) => String(p.updated).localeCompare(f.updated), (f, p) => p.size_mb - f.size_mb][Ee("sort").selectedIndex];
    M && K.sort(M);
    const T = (f, p = _(f)) => ({
      id: f.id,
      url: w("game", f.id),
      title: y(f),
      original: f.title_jp,
      dev: p,
      cover: f.assets?.cover ? S(f, f.thumbs.cover, !0) : null,
      art: f.assets?.cover ? S(f, f.assets.cover, !1) : null
    });
    e.collection.value = t.filter((f) => !f.archived && !f.duplicate_of && f.status !== "ignored").map((f) => T(f)), e.empty.value = !t.length, e.items.value = K.map((f) => T(f, E === "studio" ? [["developer", "开发"], ["publisher", "发行"]].filter(([p]) => c?.roles?.[p]?.includes(f.id)).map(([, p]) => p).join(" · ") : _(f)));
  }
  function ge(x) {
    const c = R.assets?.shots || [];
    c.length && (N = (x + c.length) % c.length, Ee("shot").innerHTML = `<img alt="截图 ${N + 1}" src="${S(R, c[N])}">`, Ee("shotPosition").textContent = N + 1 + " / " + c.length, [...Ee("film").children].forEach((d, k) => d.classList.toggle("active", k === N)), Ee("film").scrollLeft = Ee("film").children[N].offsetLeft - Ee("film").children[0].offsetLeft);
  }
  function de() {
    Ee("members").innerHTML = st(l, (x) => `<label><input type="checkbox" data-group="${_e(x.id)}" ${x.ids.includes(R.id) ? "checked" : ""}>${_e(x.name)}</label>`) + '<button data-op="create">＋ 新建并加入</button>';
  }
  function ve(x, c, d) {
    const k = x.companies?.filter(($) => $.role === c && a.has($.id)) || [];
    return k.length ? '<div class="company">' + d + "　" + st(k, ($) => $.id.startsWith("name-") ? `<span>${_e(y(a.get($.id)))}</span>` : `<a href="${w("studio", $.id)}">${a.get($.id).logo ? `<img alt="" src="data:image/png;base64,${_e(a.get($.id).logo)}">` : ""}${_e(y(a.get($.id)))}</a>`) + "</div>" : "";
  }
  function Se(x) {
    try {
      const c = new URL(x).hostname.replace(/^www[.]/, ""), [d, k, $] = c === "store.steampowered.com" ? ["Steam", '<svg viewBox="0 0 24 24" width="20" fill="none" stroke="currentColor" stroke-width="2"><circle cx="16" cy="7" r="5"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="3.5"/><path d="M1 14l7 3m0-4 3-6m0 10 6-5"/></svg>', "steam"] : c === "dlsite.com" ? ["DLsite", "DL", "dlsite"] : c.endsWith(".itch.io") ? ["itch.io", '<svg viewBox="0 0 24 24" width="18" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 8l2-5h14l2 5M4 10v10h16V10M2 8h20M8 16l1-3h6l1 3"/></svg>', "itch"] : [c, "↗", "web"];
      return /^https?:/.test(x) ? `<a class="platform ${$}" title="${_e(c)}" href="${_e(x)}" target="_blank" rel="noopener noreferrer"><b>${k}</b>${d}</a>` : "";
    } catch {
      return "";
    }
  }
  function Re(x) {
    const c = st([...new Set(Object.values(x.links_norm || {}))], Se);
    return c ? '<h3>作品出处</h3><div class="tools">' + c + "</div>" : "";
  }
  function Te(x) {
    const { assets: c, thumbs: d } = R, k = c.cover ? 1 : 0, $ = (T, f, p) => ({ url: S(R, T), thumb: S(R, f, !0), label: p }), M = (c.shots || []).map((T, f) => $(T, d.shots[f], "截图 " + (f + 1)));
    k && M.unshift($(c.cover, d.cover, "封面")), M.length && e.viewer.open(y(R), M, x ? 0 : N + k, (T) => {
      T >= k && ge(T - k);
    });
  }
  let V;
  function q(x) {
    const c = !D.open;
    c && (V = { y: scrollY, link: [...J.querySelectorAll(".game")].find((f) => f.hash === location.hash) });
    const d = K.indexOf(x);
    R = x;
    const k = t.filter((f) => f !== x && (f.duplicate_of || f.id) === (x.duplicate_of || x.id)), $ = x.archived ? -1 : x.copies.findIndex((f) => f.exe_ok), M = x.series_id ? t.filter((f) => f.id !== x.id && f.series_id === x.series_id && !f.archived && !f.duplicate_of && f.status !== "ignored") : [], T = L(x, !1);
    D.innerHTML = `<div class="detailNav"><button data-close>←　返回</button>
    <span>${d >= 0 && K.length > 1 ? d + 1 + " / " + K.length : ""}</span><button id="editCard">编辑资料</button>
    ${js || x.can_undo ? `<details class="more"><summary aria-label="更多操作">•••</summary><div>
    ${js && !x.archived ? '<button id="bind">关联目录</button>' : ""}
    ${x.can_undo ? '<button data-card="undo">撤销上次修改</button>' : ""}
    </div></details>` : ""}${K.includes(x) && K.length > 1 ? '<button aria-label="上一部" data-next="-1">‹</button><button aria-label="下一部" data-next="1">›</button>' : ""}</div>
  <div class="hero ${T ? "" : "noCover"}"><div class="haze" aria-hidden="true">${T}</div>
    ${T ? '<button class="art" aria-label="放大封面">' + T + "</button>" : ""}
    <div class="identity">
    <small class="releaseMeta">${_e([x.release, x.rating != null ? "★ " + x.rating : "", x.sales != null ? "销量 " + x.sales : ""].filter(Boolean).join("　 ·　 "))}</small>
    <h1>${_e(y(x))}</h1><p>${x.title_jp !== y(x) ? _e(x.title_jp) : ""}</p>
    ${ve(x, "developer", "开发商")}${ve(x, "publisher", "发行商")}
    ${x.series_id ? `<a href="${w("series", x.series_id)}">查看系列 →</a>` : ""}
    <p>${st([...x.langs || [], ...x.genres || []], (f) => '<span class="tag">' + _e(f) + "</span>")}</p>
    <div class="tools">${$ >= 0 ? `<button class="accent" data-run="launch" data-i="${$}">▶　启动游戏</button>` : ""}
    ${x.copies.some((f) => f.folder_ok) ? `<button data-run="folder" data-i="${x.copies.findIndex((f) => f.folder_ok)}">打开目录</button>` : ""}</div>
    </div></div>
  <div class="body"><div>
  ${x.desc ? "<h3>作品简介</h3><p>" + _e(x.desc) + "</p>" : ""}
  ${x.thumbs.shots.length ? `<div class="row shotHeading"><h3>游戏画廊</h3><small id="shotPosition"></small></div><button id="shot" aria-label="放大截图"></button><div class="strip" id="film">${st(x.thumbs.shots, (f, p) => `<button data-slide="${p}"><img loading="lazy" alt="第 ${p + 1} 张" src="${S(x, f, !0)}"></button>`)}</div>` : ""}
  <p>${_e(x.notes)}</p>
  ${x.dlcs?.length ? "<h3>DLC · " + x.dlcs.length + "</h3>" : ""}
  ${st(x.dlcs, (f) => `<p>${f.local ? "本地已有" : f.local === !1 ? "本地未收录" : "未知"} · ${Vd(f.link, f.title) || _e(f.title)}</p>`)}</div>
  <div>${Re(x)}
  ${M.length ? "<h3>同系列收藏</h3>" + st(M, (f) => `<a class="sibling" href="${w("game", f.id)}">${L(f)}<span>${_e(y(f))}</span></a>`) : ""}
  <h3>我的分组</h3><div id="members"></div>
  ${x.copies.length ? `<details><summary>本地副本 · ${x.copies.length}　${_e(x.version_local)}</summary>
  <p>最新 ${_e(x.version_latest || "未知")} · ${x.update_available == null ? "更新未知" : x.update_available ? "可更新" : "无更新"}</p>
  ${st(x.copies, (f, p) => `<article><p>${_e(f.path)}<br>${_e(f.exe || "未指定主程序")} · ${_e(f.size_mb ?? "—")} MB · ${_e(f.version || "版本未知")}</p>
  <button data-run="launch" data-i="${p}" ${f.exe_ok ? "" : "disabled"}>启动</button> <button data-run="folder" data-i="${p}" ${f.folder_ok ? "" : "disabled"}>打开目录</button><p>${f.folder_ok ? f.exe_ok ? "" : "主程序不可用" : "目录不可用"}</p></article>`)}
  </details>` : ""}
  ${k.length ? "<h3>同作品其他副本</h3>" + st(k, (f) => `<a href="${w("game", f.id)}">${_e(f.id)}</a>`) : ""}
  </div></div>`, e.attachWindow(D), de(), D.showModal(), ge(0), D.scrollTop = 0, c && ri(V?.link, D);
  }
  function fe() {
    const [x = "", c = ""] = location.hash.slice(2).split("/");
    if (x === "archive") {
      location.replace("#/");
      return;
    }
    const d = decodeURIComponent(c);
    if (x === "game" && r.has(d)) {
      J.children.length || ne(), Ee("zoom").close(), q(r.get(d));
      return;
    }
    Ee("zoom").close(), D.close(), (E !== x || G !== d) && (F.value = "", Q.forEach((k) => k.checked = k === ee), window.scrollTo(0, 0)), E = x, G = d, j = location.hash || "#/", ne();
  }
  D.onclose = () => {
    D.open || (location.hash.startsWith("#/game/") && history.replaceState(null, "", j), V && location.hash === j && (V.link?.focus({ preventScroll: !0 }), window.scrollTo(0, V.y)), V = null);
  }, D.addEventListener("click", (x) => {
    x.target.closest('a[href^="#/"]') && !x.target.closest("a").hash.startsWith("#/game/") && re();
  });
  function Oe() {
    ri(V?.link, D, !0), D.close();
  }
  D.addEventListener("cancel", (x) => {
    x.preventDefault(), Oe();
  }), document.querySelectorAll("dialog").forEach((x) => x.addEventListener("click", (c) => {
    c.target === x && (x === D ? Oe() : x.close());
  })), window.onhashchange = fe, F.oninput = ne, Ee("sort").onchange = z.onchange = ne, Ee("filter").onclick = () => Ee("sheet").showModal();
  async function ye(x) {
    l = await Wt("groups", x), D.open && de(), ne();
  }
  document.onchange = async (x) => {
    const c = x.target;
    if (c.type === "color" && await ye({ action: "set_color", id: c.parentNode.dataset.id, color: c.value }), c.dataset.group) try {
      await ye({ action: c.checked ? "add_game" : "remove_game", id: c.dataset.group, card_id: R.id });
    } finally {
      de();
    }
  }, document.onclick = async (x) => {
    const c = x.target.closest("button");
    if (!c) return;
    const d = c.dataset;
    if ("close" in d && (c.closest("dialog") === D ? Oe() : c.closest("dialog").close()), "reset" in d && re(), "index" in d && (Q[d.index].checked = !1, Q.some((k) => k.name === "状态" && k.checked) || (Q[0].checked = !0), ne()), d.next && location.replace(w("game", K[(K.indexOf(R) + Number(d.next) + K.length) % K.length].id)), c.id === "editCard" && O(R), c.id === "bind" && (await Wt("bind", { id: R.id })).changed && location.reload(), d.card === "undo" && (await Wt("card", { action: d.card, id: R.id, expected: R.revision }), location.reload()), (c.id === "shot" || c.classList.contains("art")) && Te(c.id !== "shot"), d.slide && ge(+d.slide), !(d.run === "launch" && R.status !== "verified" && !confirm(`主程序由扫描推测，请确认路径正确且文件可信。
` + R.copies[+d.i].exe)) && (d.run && await Wt("launch", { id: R.id, index: +d.i, action: d.run }), d.op)) {
      const k = d.op, $ = c.parentNode.dataset.id || "";
      if (k === "delete") {
        confirm("删除这个分组？游戏和名片会保留。") && await ye({ action: k, id: $ });
        return;
      }
      const M = prompt("分组名称")?.trim();
      if (!M) return;
      await ye({ action: k, id: $, name: M }), D.open && k === "create" && await ye({ action: "add_game", id: l.at(-1).id, card_id: R.id });
    }
  }, document.onkeydown = (x) => {
    D.open && !Ee("zoom").open && !Ee("editor").open && ["ArrowLeft", "ArrowRight"].includes(x.key) && (x.preventDefault(), ge(N + (x.key === "ArrowLeft" ? -1 : 1))), !document.querySelector("dialog[open]") && (x.key === "/" && document.activeElement !== F && (x.preventDefault(), F.focus()), x.key === "Escape" && (F.value = "", ne()));
  }, fe(), js && await Wt("ready", {});
}
const Bd = {
  key: 1,
  id: "frame",
  class: "frame"
}, Ud = {
  "data-win": "minimize",
  "aria-label": "最小化"
}, Kd = {
  "data-win": "maximize",
  "aria-label": "最大化或还原"
}, Wd = {
  "data-win": "close",
  "aria-label": "关闭"
}, qd = { "aria-label": "主导航" }, zd = ["href", "aria-label", "title"], Gd = { class: "heading" }, Jd = { class: "titleLine" }, Xd = {
  key: 0,
  class: "count"
}, Yd = { class: "search" }, Zd = { class: "controls" }, Qd = {
  class: "sort",
  title: "排序"
}, ep = ["aria-pressed"], tp = {
  class: "accent",
  popovertarget: "addMenu",
  title: "添加与管理",
  "aria-label": "添加与管理"
}, np = { id: "addCard" }, sp = { id: "refresh" }, lp = {
  key: 0,
  class: "accent",
  "data-op": "create",
  "aria-label": "新建分组",
  title: "新建分组"
}, ip = {
  key: 1,
  id: "chips"
}, op = ["data-index"], rp = {
  key: 2,
  role: "alert"
}, ap = ["href"], up = {
  key: 0,
  class: "strip"
}, cp = ["src"], fp = ["href"], dp = ["data-id"], pp = ["value"], hp = ["href", "title"], vp = { class: "box" }, mp = {
  class: "wash",
  "aria-hidden": "true"
}, gp = ["src"], yp = ["src"], bp = {
  key: 1,
  class: "placeholder"
}, _p = { class: "gameTitle" }, kp = { key: 0 }, wp = {
  key: 2,
  class: "welcome"
}, xp = {
  key: 1,
  "data-op": "create"
}, Cp = {
  key: 2,
  "data-reset": ""
}, Sp = { class: "row prefsHead" }, $p = ["aria-checked"], Mp = ["aria-checked"], Tp = { class: "aiSettings" }, Ep = ["value"], Ap = ["placeholder"], Lp = ["placeholder"], Pp = { class: "aiModelRow" }, Op = { id: "aiModelOptions" }, Ip = ["value"], Rp = ["disabled"], jp = { key: 0 }, Dp = { class: "row" }, Fp = ["disabled"], Np = ["disabled"], Vp = ["disabled"], Hp = { role: "status" }, Bp = { class: "help" }, Up = { class: "row" }, Kp = ["disabled"], Wp = { role: "status" }, qp = ["value"], zp = /* @__PURE__ */ rn({
  __name: "App",
  setup(e) {
    const t = /* @__PURE__ */ U(), n = /* @__PURE__ */ en(), s = /* @__PURE__ */ U(), l = /* @__PURE__ */ U(), i = /* @__PURE__ */ U(), o = /* @__PURE__ */ en({ route: "", title: "我的收藏", list: !1, homepage: "" }), r = /* @__PURE__ */ en([]), a = /* @__PURE__ */ en([]), y = /* @__PURE__ */ en([]), h = [["", "收藏", ii], ["studios", "厂商", Au], ["series", "系列", Du], ["groups", "分组", Pu]], _ = { studio: "studios", group: "groups" }, w = Me(() => _[o.value.route] ?? o.value.route), O = /* @__PURE__ */ U(!1), S = /* @__PURE__ */ U(!1), L = /* @__PURE__ */ U(""), F = /* @__PURE__ */ U(), J = /* @__PURE__ */ U(!1), D = /* @__PURE__ */ U(!1), z = new URLSearchParams(location.search).has("desktop"), E = (f) => document.getElementById(f);
    async function G(f) {
      const p = await fetch("/api/window", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: f }) });
      if (!p.ok) throw Error("窗口操作失败");
      return p.json();
    }
    function j(f) {
      if (J.value) {
        const p = E("frame").cloneNode(!0);
        p.removeAttribute("id"), f.prepend(p);
      }
    }
    function K(f) {
      D.value = f, document.documentElement.classList.toggle("masked", f);
    }
    const N = /* @__PURE__ */ U(localStorage.originalTitle === "true");
    async function R() {
      const f = !N.value;
      J.value ? await G(f ? "original" : "translated") : localStorage.originalTitle = String(f), N.value = f;
    }
    const W = /* @__PURE__ */ U(localStorage.compactDisplay === "true"), B = /* @__PURE__ */ U(""), I = /* @__PURE__ */ U(""), Q = [{ id: "deepseek", label: "DeepSeek", base: "https://api.deepseek.com" }, { id: "openai", label: "OpenAI", base: "https://api.openai.com/v1" }, { id: "openrouter", label: "OpenRouter", base: "https://openrouter.ai/api/v1" }, { id: "custom", label: "自定义（OpenAI 兼容）", base: "" }], le = /* @__PURE__ */ U(!1), xe = /* @__PURE__ */ U(!1), ee = /* @__PURE__ */ U(""), re = /* @__PURE__ */ U(""), ne = /* @__PURE__ */ U("deepseek"), ge = /* @__PURE__ */ U(""), de = /* @__PURE__ */ U(""), ve = /* @__PURE__ */ U(!1), Se = /* @__PURE__ */ U(!1), Re = /* @__PURE__ */ U(!1), Te = /* @__PURE__ */ U([]);
    function V(f) {
      return Q.find((p) => p.id === f)?.base || "";
    }
    function q(f, p) {
      const g = (f || "").toLowerCase(), m = (p || "").toLowerCase();
      return g.includes("deepseek.com") ? "deepseek" : g.includes("openai.com") ? "openai" : g.includes("openrouter.ai") ? "openrouter" : m.startsWith("deepseek/") ? "deepseek" : m.startsWith("openai/") ? "openai" : m.startsWith("openrouter/") ? "openrouter" : f ? "custom" : "deepseek";
    }
    function fe() {
      ee.value = V(ne.value), Te.value = [], de.value = "";
    }
    async function Oe() {
      try {
        const f = await fetch("/api/assistant/status");
        if (!f.ok) throw Error();
        const p = await f.json();
        le.value = !!p.configured, xe.value = !!p.has_key, ee.value = p.base_url || "", re.value = p.model || "", !ee.value && !re.value && !xe.value ? (ne.value = "deepseek", ee.value = V("deepseek")) : ne.value = q(ee.value, re.value);
      } catch {
        le.value = !1;
      }
    }
    async function ye() {
      Re.value = !0, de.value = "正在读取模型列表…";
      try {
        const f = await fetch("/api/assistant/models", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ base_url: ee.value, api_key: ge.value }) }), p = await f.json();
        if (!f.ok) throw Error(p.error || "读取模型失败");
        Te.value = Array.isArray(p.models) ? p.models : [], de.value = Te.value.length ? `已读取 ${Te.value.length} 个模型，可在输入框中选择` : "服务商返回了空模型列表，可直接输入模型名";
      } catch (f) {
        de.value = f.message;
      } finally {
        Re.value = !1;
      }
    }
    async function x() {
      if (!re.value.trim()) {
        de.value = "请先选择或填写模型";
        return;
      }
      Se.value = !0, de.value = "正在测试连接…";
      try {
        const f = await fetch("/api/assistant/test", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ base_url: ee.value, model: re.value, api_key: ge.value }) }), p = await f.json();
        if (!f.ok) throw Error(p.error || "测试失败");
        de.value = "连接成功，模型可用";
      } catch (f) {
        de.value = f.message;
      } finally {
        Se.value = !1;
      }
    }
    async function c() {
      ve.value = !0, de.value = "";
      try {
        const f = await fetch("/api/assistant/config", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ base_url: ee.value, model: re.value, api_key: ge.value }) }), p = await f.json();
        if (!f.ok) throw Error(p.error || "保存失败");
        ge.value = "", le.value = !!p.configured, xe.value = !!p.has_key, de.value = p.configured ? "已保存，可以使用内置助手" : "已保存；填写 API Key 后可启用";
      } catch (f) {
        de.value = f.message;
      } finally {
        ve.value = !1;
      }
    }
    async function d() {
      if (window.confirm("停用内置助手并清除本地保存的 API Key？")) {
        ve.value = !0, de.value = "";
        try {
          const f = await fetch("/api/assistant/config", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ clear: !0 }) }), p = await f.json();
          if (!f.ok) throw Error(p.error || "停用失败");
          ge.value = "", le.value = !1, xe.value = !1, Te.value = [], ne.value = "deepseek", ee.value = V("deepseek"), re.value = "", de.value = "已停用并清除 Key";
        } catch (f) {
          de.value = f.message;
        } finally {
          ve.value = !1;
        }
      }
    }
    async function k(f) {
      J.value ? await G(f ? "compact" : "standard") : localStorage.compactDisplay = String(f), W.value = f;
    }
    async function $() {
      I.value = "", de.value = "", ge.value = "", Te.value = [], await Oe(), F.value?.showModal(), F.value.scrollTop = 0;
      try {
        const f = await fetch("/api/mcp-config");
        if (!f.ok) throw Error();
        B.value = JSON.stringify(await f.json(), null, 2);
      } catch {
        I.value = "配置读取失败，请查看 README";
      }
    }
    async function M() {
      try {
        await navigator.clipboard.writeText(B.value), I.value = "已复制";
      } catch {
        F.value?.querySelector("textarea")?.select(), I.value = "请按 Ctrl+C 复制";
      }
    }
    async function T() {
      const f = !D.value;
      J.value ? await G(f ? "hide" : "show") : localStorage.setItem("privateDisplay", String(f)), K(f);
    }
    return ul(async () => {
      try {
        if (Oe(), z)
          try {
            const v = await G("init");
            J.value = !0, W.value = !!v.compact, N.value = !!v.original, document.documentElement.classList.add("desktop"), K(v.private);
          } catch {
            K(localStorage.privateDisplay === "true");
          }
        else K(localStorage.privateDisplay === "true");
        const f = (v) => v.target instanceof Element && !!v.target.closest(".drag");
        let p = null, g = !1;
        document.addEventListener("mousedown", (v) => {
          if (!(v.button !== 0 || !f(v))) {
            if (v.detail >= 2) {
              p = null, G("maximize");
              return;
            }
            p = { x: v.screenX, y: v.screenY }, g = !1;
          }
        }), document.addEventListener("mousemove", (v) => {
          !p || g || !(v.buttons & 1) || Math.abs(v.screenX - p.x) + Math.abs(v.screenY - p.y) < 4 || (g = !0, p = null, G("start_dragging"));
        });
        const m = () => {
          p = null, g = !1;
        };
        document.addEventListener("mouseup", m), window.addEventListener("blur", m), document.addEventListener("click", (v) => {
          const b = v.target.closest("[data-win]")?.dataset.win;
          b && G(b);
        }), await Zt(), await Hd({ page: o, firm: n, items: r, collection: a, empty: O, filters: y, attachWindow: j, viewer: s.value }), S.value = !0;
      } catch (f) {
        L.value = String(f);
      }
    }), (f, p) => (C(), A(ue, null, [
      X(Wc, {
        ref_key: "viewer",
        ref: s
      }, null, 512),
      X(Rd, {
        ref_key: "assistant",
        ref: i,
        desktop: Z(z),
        count: a.value.length,
        onConfigure: $
      }, null, 8, ["desktop", "count"]),
      X(Yf, {
        ref_key: "importer",
        ref: l,
        desktop: Z(z)
      }, null, 8, ["desktop"]),
      D.value ? te("", !0) : (C(), mt(Ic, {
        key: 0,
        ref_key: "shelf",
        ref: t,
        items: r.value,
        original: N.value
      }, null, 8, ["items", "original"])),
      J.value ? (C(), A("div", Bd, [
        p[12] || (p[12] = u("div", { class: "drag" }, null, -1)),
        u("button", Ud, [
          X(Z(Vu))
        ]),
        u("button", Kd, [
          X(Z(jo))
        ]),
        u("button", Wd, [
          X(Z(Nt))
        ])
      ])) : te("", !0),
      u("nav", qd, [
        p[15] || (p[15] = u("a", {
          class: "brand",
          href: "#/",
          "aria-label": "GameVault 首页",
          title: "GameVault"
        }, [
          u("b", null, "GV")
        ], -1)),
        p[16] || (p[16] = u("span", {
          class: "navRule",
          "aria-hidden": "true"
        }, null, -1)),
        (C(), A(ue, null, Be(h, ([g, m, v]) => u("a", {
          key: g,
          href: "#/" + g,
          class: Ke({ active: w.value === g }),
          "aria-label": m,
          title: m
        }, [
          (C(), mt(Zr(v))),
          u("span", null, H(m), 1)
        ], 10, zd)), 64)),
        u("button", {
          id: "assistant",
          "aria-label": "助手 / 任务终端",
          title: "助手 / 任务终端",
          onClick: p[0] || (p[0] = (g) => i.value?.open())
        }, [
          X(Z(Do)),
          p[13] || (p[13] = u("span", null, "终端", -1))
        ]),
        u("button", {
          id: "settings",
          onClick: $,
          "aria-label": "设置",
          title: "设置"
        }, [
          X(Z(qu)),
          p[14] || (p[14] = u("span", null, "设置", -1))
        ])
      ]),
      u("main", null, [
        u("header", null, [
          u("div", Gd, [
            u("div", Jd, [
              u("h1", null, H(o.value.title), 1),
              S.value ? (C(), A("span", Xd, H(String(r.value.length).padStart(2, "0")), 1)) : te("", !0)
            ])
          ]),
          u("div", Yd, [
            X(Z(Wu)),
            p[17] || (p[17] = u("input", {
              type: "search",
              id: "search",
              placeholder: "搜索收藏",
              "aria-label": "搜索"
            }, null, -1)),
            p[18] || (p[18] = u("kbd", null, "/", -1))
          ]),
          Je(u("div", Zd, [
            u("label", Qd, [
              X(Z(Eu)),
              p[19] || (p[19] = u("select", {
                id: "sort",
                "aria-label": "排序"
              }, [
                u("option", null, "默认排序"),
                u("option", null, "评分最高"),
                u("option", null, "最新发售"),
                u("option", null, "名称"),
                u("option", null, "最近更新"),
                u("option", null, "体积最大")
              ], -1))
            ]),
            u("button", {
              id: "filter",
              title: "筛选",
              "aria-label": "筛选",
              class: Ke({ on: y.value.length })
            }, [
              X(Z(zu))
            ], 2),
            !D.value && r.value.length ? (C(), A("button", {
              key: 0,
              class: "shelfEntry",
              title: "全屏浏览",
              "aria-label": "全屏浏览",
              onClick: p[1] || (p[1] = (g) => t.value?.open())
            }, [
              X(Z(Ou)),
              p[20] || (p[20] = u("span", null, "全屏", -1))
            ])) : te("", !0),
            u("button", {
              class: "density",
              title: "紧凑排列",
              "aria-label": "紧凑排列",
              "aria-pressed": W.value,
              onClick: p[2] || (p[2] = (g) => k(!W.value))
            }, [
              X(Z(Iu))
            ], 8, ep),
            u("button", tp, [
              X(Z(Is))
            ]),
            u("div", {
              id: "addMenu",
              popover: "",
              onClick: p[4] || (p[4] = (g) => g.currentTarget.hidePopover())
            }, [
              Z(z) ? (C(), A("button", {
                key: 0,
                id: "importGames",
                onClick: p[3] || (p[3] = (g) => l.value?.open())
              }, [
                X(Z(pl)),
                p[21] || (p[21] = ie("导入游戏…", -1))
              ])) : te("", !0),
              u("button", np, [
                X(Z(Is)),
                p[22] || (p[22] = ie("添加作品", -1))
              ]),
              u("button", sp, [
                X(Z(Bu)),
                p[23] || (p[23] = ie("刷新收藏", -1))
              ])
            ])
          ], 512), [
            [Xa, !o.value.list]
          ]),
          o.value.route === "groups" ? (C(), A("button", lp, [
            X(Z(Is))
          ])) : te("", !0)
        ]),
        n.value ? (C(), mt(yc, {
          key: n.value.id,
          firm: n.value,
          title: o.value.title,
          background: D.value ? void 0 : r.value.find((g) => g.cover)?.cover
        }, null, 8, ["firm", "title", "background"])) : te("", !0),
        !o.value.list && y.value.length ? (C(), A("div", ip, [
          (C(!0), A(ue, null, Be(y.value, (g) => (C(), A("button", {
            "data-index": g.index,
            key: g.index
          }, H(g.label) + " ×", 9, op))), 128)),
          p[24] || (p[24] = u("button", { "data-reset": "" }, "重置", -1))
        ])) : te("", !0),
        L.value ? (C(), A("p", rp, H(L.value), 1)) : te("", !0),
        u("section", {
          id: "grid",
          class: Ke({ list: o.value.list, compact: W.value && !o.value.list })
        }, [
          o.value.list ? (C(!0), A(ue, { key: 0 }, Be(r.value, (g) => (C(), A("article", {
            key: g.id
          }, [
            u("a", {
              href: g.url
            }, [
              g.pictures?.length ? (C(), A("div", up, [
                (C(!0), A(ue, null, Be(g.pictures, (m) => (C(), A("img", {
                  src: m,
                  loading: "lazy",
                  alt: ""
                }, null, 8, cp))), 256))
              ])) : te("", !0),
              u("h2", null, H(g.title), 1),
              u("small", null, H(g.count) + " 部作品　" + H(g.roles), 1)
            ], 8, ap),
            g.homepage ? (C(), A("a", {
              key: 0,
              href: g.homepage,
              target: "_blank",
              rel: "noreferrer",
              class: "gold"
            }, "官网 ↗", 8, fp)) : te("", !0),
            o.value.route === "groups" ? (C(), A("div", {
              key: 1,
              class: "tools",
              "data-id": g.id
            }, [
              u("input", {
                type: "color",
                "aria-label": "换色",
                value: g.color
              }, null, 8, pp),
              p[25] || (p[25] = u("button", { "data-op": "rename" }, "重命名", -1)),
              p[26] || (p[26] = u("button", { "data-op": "delete" }, "删除", -1))
            ], 8, dp)) : te("", !0)
          ]))), 128)) : (C(!0), A(ue, { key: 1 }, Be(r.value, (g, m) => (C(), A("a", {
            class: "game",
            key: g.id,
            href: g.url,
            title: D.value ? void 0 : N.value && g.original || g.title
          }, [
            u("div", vp, [
              g.cover ? (C(), A(ue, { key: 0 }, [
                u("div", mp, [
                  u("img", {
                    src: g.cover,
                    alt: "",
                    loading: "lazy"
                  }, null, 8, gp)
                ]),
                u("img", {
                  src: g.cover,
                  alt: "",
                  loading: "lazy",
                  decoding: "async"
                }, null, 8, yp)
              ], 64)) : (C(), A("div", bp, H(g.title), 1)),
              D.value ? (C(), mt(Z(li), {
                key: 2,
                class: "veil"
              })) : te("", !0)
            ]),
            u("div", _p, [
              u("strong", null, H(D.value ? "藏品 " + String(m + 1).padStart(2, "0") : N.value && g.original || g.title), 1),
              u("small", null, H(String(m + 1).padStart(2, "0")), 1)
            ]),
            D.value ? te("", !0) : (C(), A("span", kp, H(g.dev), 1))
          ], 8, hp))), 128)),
          S.value && !r.value.length ? (C(), A("article", wp, [
            X(Z(ii)),
            u("h2", null, H(O.value ? "收藏第一部作品" : o.value.route === "groups" ? "还没有分组" : "没有匹配的内容"), 1),
            O.value && !o.value.list ? (C(), A(ue, { key: 0 }, [
              p[27] || (p[27] = u("p", null, "从本地游戏目录导入，或手动添加作品。", -1)),
              Z(z) ? (C(), A("button", {
                key: 0,
                class: "accent",
                onClick: p[5] || (p[5] = (g) => l.value?.open())
              }, "导入游戏")) : te("", !0),
              u("button", {
                class: Ke({ accent: !Z(z) }),
                onClick: p[6] || (p[6] = (g) => E("addCard").click())
              }, "添加作品", 2)
            ], 64)) : o.value.route === "groups" ? (C(), A("button", xp, "新建分组")) : (C(), A("button", Cp, "清空搜索和筛选"))
          ])) : te("", !0)
        ], 2)
      ]),
      u("dialog", {
        ref_key: "settings",
        ref: F,
        class: "prefs"
      }, [
        u("div", Sp, [
          p[28] || (p[28] = u("h2", null, "设置", -1)),
          u("button", {
            type: "button",
            onClick: p[7] || (p[7] = (g) => F.value?.close()),
            "aria-label": "关闭设置"
          }, [
            X(Z(Nt))
          ])
        ]),
        u("section", null, [
          u("button", {
            role: "switch",
            "aria-checked": N.value,
            onClick: R
          }, [
            X(Z(ju)),
            p[29] || (p[29] = ie("优先显示原名", -1)),
            p[30] || (p[30] = u("i", null, null, -1))
          ], 8, $p),
          p[33] || (p[33] = u("p", null, "收藏墙缺少原名时显示收藏标题。", -1)),
          u("button", {
            id: "privacy",
            role: "switch",
            "aria-checked": D.value,
            onClick: T
          }, [
            X(Z(li)),
            p[31] || (p[31] = ie("隐蔽模式", -1)),
            p[32] || (p[32] = u("i", null, null, -1))
          ], 8, Mp),
          p[34] || (p[34] = u("p", null, "隐藏收藏墙的封面和标题，详情仍可查看。", -1))
        ]),
        u("details", Tp, [
          p[41] || (p[41] = u("summary", null, "内置 AI 助手（可选）", -1)),
          u("form", {
            class: "aiConfig",
            onSubmit: Ge(c, ["prevent"])
          }, [
            p[39] || (p[39] = u("p", null, "选择服务商并填入自己的 API Key，模型可以自动读取。DeepSeek、OpenAI 或其他 OpenAI 兼容接口都可以；作品资料和本地路径会发送给你选择的模型。", -1)),
            u("label", null, [
              p[35] || (p[35] = ie("服务商", -1)),
              Je(u("select", {
                "onUpdate:modelValue": p[8] || (p[8] = (g) => ne.value = g),
                onChange: fe
              }, [
                (C(), A(ue, null, Be(Q, (g) => u("option", {
                  key: g.id,
                  value: g.id
                }, H(g.label), 9, Ep)), 64))
              ], 544), [
                [vu, ne.value]
              ])
            ]),
            u("label", null, [
              p[36] || (p[36] = ie("接口地址", -1)),
              Je(u("input", {
                "onUpdate:modelValue": p[9] || (p[9] = (g) => ee.value = g),
                type: "url",
                maxlength: "2048",
                placeholder: ne.value === "custom" ? "https://your-provider.example/v1" : "默认接口地址"
              }, null, 8, Ap), [
                [ht, ee.value]
              ])
            ]),
            u("label", null, [
              p[37] || (p[37] = ie("API Key", -1)),
              Je(u("input", {
                "onUpdate:modelValue": p[10] || (p[10] = (g) => ge.value = g),
                type: "password",
                autocomplete: "new-password",
                maxlength: "512",
                placeholder: xe.value ? "已保存（留空保持不变）" : "输入自己的 API Key"
              }, null, 8, Lp), [
                [ht, ge.value]
              ])
            ]),
            u("label", null, [
              p[38] || (p[38] = ie("模型 ", -1)),
              u("div", Pp, [
                Je(u("input", {
                  "onUpdate:modelValue": p[11] || (p[11] = (g) => re.value = g),
                  list: "aiModelOptions",
                  required: "",
                  maxlength: "200",
                  placeholder: "可手动输入，或点右侧读取模型列表"
                }, null, 512), [
                  [ht, re.value]
                ]),
                u("datalist", Op, [
                  (C(!0), A(ue, null, Be(Te.value, (g) => (C(), A("option", {
                    key: g.id,
                    value: g.id
                  }, H(g.name || g.id), 9, Ip))), 128))
                ]),
                u("button", {
                  type: "button",
                  disabled: Re.value || ve.value,
                  onClick: ye
                }, H(Re.value ? "读取中…" : "读取模型"), 9, Rp)
              ])
            ]),
            Te.value.length ? (C(), A("small", jp, "已读取 " + H(Te.value.length) + " 个模型，可从列表选择；不需要手动加服务商前缀。", 1)) : te("", !0),
            p[40] || (p[40] = u("small", null, "Key 只保存在本目录的 ai.private.json，不回显、不进入日志或发布包。", -1)),
            u("div", Dp, [
              u("button", {
                class: "accent",
                type: "submit",
                disabled: ve.value || Se.value
              }, "保存配置", 8, Fp),
              u("button", {
                type: "button",
                disabled: ve.value || Se.value || !re.value.trim(),
                onClick: x
              }, H(Se.value ? "测试中…" : "测试连接"), 9, Np),
              xe.value ? (C(), A("button", {
                key: 0,
                type: "button",
                disabled: ve.value,
                onClick: d
              }, "停用并清除 Key", 8, Vp)) : te("", !0)
            ]),
            u("small", Hp, H(de.value), 1)
          ], 32)
        ]),
        u("details", Bp, [
          p[50] || (p[50] = u("summary", null, "使用帮助 · GameVault 1.0", -1)),
          u("section", null, [
            p[45] || (p[45] = xo("<h3>导入游戏</h3><p>点击收藏页右上角的 ＋ 选择「导入游戏…」。可以批量识别游戏库根目录下的文件夹，识别完成后逐个确认并补充标题、简介和封面；也可以直接选择单个游戏文件夹或 <code>.exe</code> 主程序。导入只读取游戏目录，不会写入或移动游戏文件。</p><p>列表里没有出现的游戏，可以用「添加作品」手动收藏；已有作品可在详情页「关联目录」绑定本地副本。</p><h3>浏览与快捷键</h3><ul><li><kbd>/</kbd> 搜索，<kbd>Esc</kbd> 清空搜索或关闭当前窗口。</li><li>详情页用 <kbd>←</kbd> <kbd>→</kbd> 切换画廊截图。</li><li>全屏浏览中用方向键、滚轮或拖拽切换作品，<kbd>H</kbd> 隐藏界面，<kbd>M</kbd> 静音，<kbd>Esc</kbd> 返回收藏。</li></ul><h3>使用 AI 整理收藏</h3><p>左侧“终端”始终可见。未配置时可在终端里打开模型设置；填写 LiteLLM 模型 ID 与自己的 API Key 后，可用自然语言或 / 命令导入作品、补资料、整理分组和报告缺口。支持目录／EXE 作用域、多轮会话、停止、重试和任务撤销。助手只提供受限收藏工具，不是通用 shell。</p><p>也可以通过 MCP 把收藏交给外部 Agent。内置助手和 DSH 插件使用同一套受限写入能力，不自动公开私人资料。</p>", 8)),
            u("div", Up, [
              u("button", {
                disabled: !B.value,
                onClick: M
              }, "复制 MCP 配置", 8, Kp),
              u("small", Wp, H(I.value), 1)
            ]),
            u("details", null, [
              p[42] || (p[42] = u("summary", null, "如何连接", -1)),
              p[43] || (p[43] = u("p", null, [
                ie("安装 Python 3.11 或更新版本，在 GameVault 目录运行 "),
                u("code", null, "python -m pip install -r requirements.txt"),
                ie("。把下面的配置合并到支持 stdio 的 MCP 客户端，必要时将 python 换成解释器绝对路径。完整字段与工具约定见目录中的 AGENT.md。")
              ], -1)),
              u("textarea", {
                readonly: "",
                "aria-label": "MCP 配置",
                value: B.value,
                rows: "7"
              }, null, 8, qp),
              p[44] || (p[44] = u("p", null, "只连接可信客户端。Agent 能读取和修改名片，资料可能发送给你选择的模型。", -1))
            ]),
            p[46] || (p[46] = u("h3", null, "备份与迁移", -1)),
            p[47] || (p[47] = u("p", null, "关闭应用和 Agent 后，复制整个 GameVault 文件夹即可保留名片、封面和分组。游戏本体和存档不在这里，需要单独备份。", -1)),
            p[48] || (p[48] = u("h3", null, "常见问题", -1)),
            p[49] || (p[49] = u("ul", null, [
              u("li", null, "导入后没有「启动游戏」按钮：没有识别到主程序。可以重新用 exe 导入，或在详情页「关联目录」里指定。"),
              u("li", null, "游戏提示目录不可用：检查游戏是否被移动，或重新关联本地目录。"),
              u("li", null, "标题、简介或封面缺失：在详情页「编辑资料」补充，或交给 Agent 用 MCP 查询后补全。")
            ], -1))
          ])
        ])
      ], 512)
    ], 64));
  }
});
wu(zp).mount("#app");
