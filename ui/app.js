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
}, Bo = Object.prototype.hasOwnProperty, he = (e, t) => Bo.call(e, t), te = Array.isArray, jt = (e) => on(e) === "[object Map]", At = (e) => on(e) === "[object Set]", gl = (e) => on(e) === "[object Date]", oe = (e) => typeof e == "function", $e = (e) => typeof e == "string", bt = (e) => typeof e == "symbol", ve = (e) => e !== null && typeof e == "object", vi = (e) => (ve(e) || oe(e)) && oe(e.then) && oe(e.catch), mi = Object.prototype.toString, on = (e) => mi.call(e), Uo = (e) => on(e).slice(8, -1), gi = (e) => on(e) === "[object Object]", el = (e) => $e(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, vn = /* @__PURE__ */ Zs(
  // the leading comma is intentional so empty string "" is also included
  ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
), Ko = 1e4, as = (e) => {
  let t = /* @__PURE__ */ Object.create(null), n = 0;
  return ((s) => {
    const l = t[s];
    return l !== void 0 ? l : (++n > Ko && (t = /* @__PURE__ */ Object.create(null), n = 1), t[s] = e(s));
  });
}, Wo = /-\w/g, We = /* @__PURE__ */ as((e) => e.replace(Wo, (t) => t.slice(1).toUpperCase())), zo = /\B([A-Z])/g, Vt = /* @__PURE__ */ as(
  (e) => e.replace(zo, "-$1").toLowerCase()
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
}, qo = (e) => {
  const t = $e(e) ? Number(e) : NaN;
  return isNaN(t) ? e : t;
};
let yl;
const cs = () => yl || (yl = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {});
function Tt(e) {
  if (te(e)) {
    const t = {};
    for (let n = 0; n < e.length; n++) {
      const s = e[n], l = $e(s) ? Xo(s) : Tt(s);
      if (l)
        for (const i in l)
          t[i] = l[i];
    }
    return t;
  } else if ($e(e) || ve(e))
    return e;
}
const Go = /;(?![^(]*\))/g, Jo = /:([^]+)/, Yo = /"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;
function Xo(e) {
  const t = {};
  return e.replace(Yo, (n) => n.startsWith("/*") ? "" : n).split(Go).forEach((n) => {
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
  else if (te(e))
    for (let n = 0; n < e.length; n++) {
      const s = Ke(e[n]);
      s && (t += s + " ");
    }
  else if (ve(e))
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
    const u = he(e, r), g = he(t, r);
    if (u && !g || !u && g || !Lt(e[r], t[r], n))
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
  return s || l ? s && l ? e.getTime() === t.getTime() : !1 : (s = bt(e), l = bt(t), s || l ? e === t : (s = te(e), l = te(t), s || l ? s && l ? _l(e, t, n, er) : !1 : (s = ve(e), l = ve(t), s || l ? !s || !l ? !1 : _l(e, t, n, tr) : String(e) === String(t))));
}
function tl(e, t) {
  return e.findIndex((n) => Lt(n, t));
}
function kl(e) {
  return Object.getPrototypeOf(e) === null && e[Symbol.toPrimitive] == null && typeof e.toString != "function" && typeof e.valueOf != "function" ? on(e) : String(e);
}
const _i = (e) => !!(e && e.__v_isRef === !0), N = (e) => $e(e) ? e : e == null ? "" : te(e) || ve(e) && (e.toString === mi || !oe(e.toString)) ? _i(e) ? N(e.value) : JSON.stringify(e, ki, 2) : String(e), ki = (e, t) => _i(t) ? ki(e, t.value) : jt(t) ? {
  [`Map(${t.size})`]: [...t.entries()].reduce(
    (n, [s, l], i) => (n[ks(s, i) + " =>"] = l, n),
    {}
  )
} : At(t) ? {
  [`Set(${t.size})`]: [...t.values()].map((n) => ks(n))
} : bt(t) ? ks(t) : ve(t) && !te(t) && !gi(t) ? String(t) : t, ks = (e, t = "") => {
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
  const r = (u) => {
    u && u.trigger();
  };
  if (nl(), t === "clear")
    o.forEach(r);
  else {
    const u = te(e), g = u && el(n);
    if (u && n === "length") {
      const h = Number(s);
      o.forEach((y, k) => {
        (k === "length" || k === sn || !bt(k) && k >= h) && r(y);
      });
    } else
      switch ((n !== void 0 || o.has(void 0)) && r(o.get(n)), g && r(o.get(sn)), t) {
        case "add":
          u ? g && r(o.get("length")) : (r(o.get(Jt)), jt(e) && r(o.get(Vs)));
          break;
        case "delete":
          u || (r(o.get(Jt)), jt(e) && r(o.get(Vs)));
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
      ...e.map((t) => te(t) ? Qt(t) : t)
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
  const o = fs(e), r = o !== e && !/* @__PURE__ */ Ze(e), u = o[t];
  if (u !== Pi[t]) {
    const y = u.apply(e, i);
    return r ? Qe(y) : y;
  }
  let g = n;
  if (o !== e)
    if (r) {
      const y = $t(e);
      g = function(k, O) {
        return n.call(this, y(k), O, e);
      };
    } else n.length > 2 && (g = function(y, k) {
      return n.call(this, y, k, e);
    });
  const h = u.call(o, g, s);
  return r && l ? l(h) : h;
}
function Cl(e, t, n, s) {
  const l = fs(e), i = l !== e && !/* @__PURE__ */ Ze(e);
  let o = n, r = !1;
  if (l !== e)
    if (i) {
      const g = $t(e);
      r = s.length === 0, o = function(h, y, k) {
        return r && (r = !1, h = g(h)), n.call(this, h, g(y), k, e);
      };
    } else n.length > 3 && (o = function(g, h, y) {
      return n.call(this, g, h, y, e);
    });
  const u = l[t](o, ...s);
  return r ? $t(e)(u) : u;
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
    const o = te(t);
    if (!l) {
      let u;
      if (o && (u = or[n]))
        return u;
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
      const u = o && el(n) ? r : r.value;
      return l && ve(u) ? /* @__PURE__ */ Bs(u) : u;
    }
    return ve(r) ? l ? /* @__PURE__ */ Bs(r) : /* @__PURE__ */ ds(r) : r;
  }
}
class Ri extends Ii {
  constructor(t = !1) {
    super(!1, t);
  }
  set(t, n, s, l) {
    let i = t[n];
    const o = te(t) && el(n);
    if (!this._isShallow) {
      const g = /* @__PURE__ */ ot(i);
      if (!/* @__PURE__ */ Ze(s) && !/* @__PURE__ */ ot(s) && (i = /* @__PURE__ */ pe(i), s = /* @__PURE__ */ pe(s)), !o && /* @__PURE__ */ Ie(i) && !/* @__PURE__ */ Ie(s))
        return g || (i.value = s), !0;
    }
    const r = o ? Number(n) < t.length : he(t, n), u = Reflect.set(
      t,
      n,
      s,
      /* @__PURE__ */ Ie(t) ? t : l
    );
    return t === /* @__PURE__ */ pe(l) && u && (r ? vt(s, i) && Mt(t, "set", n, s) : Mt(t, "add", n, s)), u;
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
      te(t) ? "length" : Jt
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
    const l = this.__v_raw, i = /* @__PURE__ */ pe(l), o = jt(i), r = e === "entries" || e === Symbol.iterator && o, u = e === "keys" && o, g = l[e](...s), h = n ? Hs : t ? Dt : Qe;
    return !t && De(
      i,
      "iterate",
      u ? Vs : Jt
    ), Ae(
      // inheriting all iterator properties
      Object.create(g),
      {
        // iterator protocol
        next() {
          const { value: y, done: k } = g.next();
          return k ? { value: y, done: k } : {
            value: r ? [h(y[0]), h(y[1])] : h(y),
            done: k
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
      const { has: u } = Dn(o), g = t ? Hs : e ? Dt : Qe;
      if (u.call(o, l))
        return g(i.get(l));
      if (u.call(o, r))
        return g(i.get(r));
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
      const o = this, r = o.__v_raw, u = /* @__PURE__ */ pe(r), g = t ? Hs : e ? Dt : Qe;
      return !e && De(u, "iterate", Jt), r.forEach((h, y) => l.call(i, g(h), g(y), o));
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
        const i = /* @__PURE__ */ pe(this), o = Dn(i), r = /* @__PURE__ */ pe(l), u = !t && !/* @__PURE__ */ Ze(l) && !/* @__PURE__ */ ot(l) ? r : l;
        return o.has.call(i, u) || vt(l, u) && o.has.call(i, l) || vt(r, u) && o.has.call(i, r) || (i.add(u), Mt(i, "add", u, u)), this;
      },
      set(l, i) {
        !t && !/* @__PURE__ */ Ze(i) && !/* @__PURE__ */ ot(i) && (i = /* @__PURE__ */ pe(i));
        const o = /* @__PURE__ */ pe(this), { has: r, get: u } = Dn(o);
        let g = r.call(o, l);
        g || (l = /* @__PURE__ */ pe(l), g = r.call(o, l));
        const h = u.call(o, l);
        return o.set(l, i), g ? vt(i, h) && Mt(o, "set", l, i) : Mt(o, "add", l, i), this;
      },
      delete(l) {
        const i = /* @__PURE__ */ pe(this), { has: o, get: r } = Dn(i);
        let u = o.call(i, l);
        u || (l = /* @__PURE__ */ pe(l), u = o.call(i, l)), r && r.call(i, l);
        const g = i.delete(l);
        return u && Mt(i, "delete", l, void 0), g;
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
  if (!ve(e) || e.__v_raw && !(t && e.__v_isReactive) || e.__v_skip || !Object.isExtensible(e))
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
const Qe = (e) => ve(e) ? /* @__PURE__ */ ds(e) : e, Dt = (e) => ve(e) ? /* @__PURE__ */ Bs(e) : e;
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
function X(e) {
  return /* @__PURE__ */ Ie(e) ? e.value : e;
}
const xr = {
  get: (e, t, n) => t === "__v_raw" ? e : X(Reflect.get(e, t, n)),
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
let zt;
function $r(e, t = !1, n = zt) {
  if (n) {
    let s = Gn.get(n);
    s || Gn.set(n, s = []), s.push(e);
  }
}
function Mr(e, t, n = we) {
  const { immediate: s, deep: l, once: i, scheduler: o, augmentJob: r, call: u, onStop: g } = n, h = (R) => l ? R : /* @__PURE__ */ Ze(R) || l === !1 || l === 0 ? ct(R, 1) : ct(R);
  let y, k, O, S, A = !1, D = !1;
  if (/* @__PURE__ */ Ie(e) ? (k = () => e.value, A = /* @__PURE__ */ Ze(e)) : /* @__PURE__ */ Et(e) ? (k = () => h(e), A = !0) : te(e) ? (D = !0, A = e.some((R) => /* @__PURE__ */ Et(R) || /* @__PURE__ */ Ze(R)), k = () => e.map((R) => {
    if (/* @__PURE__ */ Ie(R))
      return R.value;
    if (/* @__PURE__ */ Et(R))
      return h(R);
    if (oe(R))
      return u ? u(R, 2) : R();
  })) : oe(e) ? t ? k = u ? () => u(e, 2) : e : k = () => {
    if (O) {
      _t();
      try {
        O();
      } finally {
        kt();
      }
    }
    const R = zt;
    zt = y;
    try {
      return u ? u(e, 3, [S]) : e(S);
    } finally {
      zt = R;
    }
  } : k = yt, t && l) {
    const R = k, B = l === !0 ? 1 / 0 : l;
    k = () => ct(R(), D ? B + 1 : B);
  }
  const G = xi(), j = () => {
    y.stop(), G && G.active && Qs(G.effects, y);
  };
  let K = !1;
  if (i && t) {
    const R = t;
    t = (...B) => {
      K = !0;
      try {
        return R(...B);
      } finally {
        j();
      }
    };
  }
  let T = D ? new Array(e.length).fill(Nn) : Nn;
  const q = (R) => {
    if (!(K || !(y.flags & 1) || !y.dirty && !R))
      if (t) {
        const B = y.run();
        if (R || l || A || (D ? B.some((H, I) => vt(H, T[I])) : vt(B, T))) {
          const H = zt;
          _t();
          try {
            O && O(), zt = y;
            const I = [
              B,
              // pass undefined as the old value when it's changed for the first time
              T === Nn ? void 0 : D && T[0] === Nn ? [] : T,
              S
            ];
            T = B, u ? u(t, 3, I) : (
              // @ts-expect-error
              t(...I)
            );
          } finally {
            zt = H, kt();
          }
        }
      } else
        y.run();
  };
  return r && r(q), y = new Ci(k), y.scheduler = o ? () => o(q, !1) : q, S = (R) => $r(R, !1, y), O = y.onStop = () => {
    const R = Gn.get(y);
    if (R) {
      if (u)
        u(R, 4);
      else
        for (const B of R) B();
      Gn.delete(y);
    }
  }, g && (y.onStop = () => {
    O(), g();
  }), t ? s ? q(!0) : T = y.run() : o ? o(q.bind(null, !0), !0) : y.run(), j.pause = y.pause.bind(y), j.resume = y.resume.bind(y), j.stop = j, j;
}
function ct(e, t = 1 / 0, n) {
  if (t <= 0 || !ve(e) || e.__v_skip || (n = n || /* @__PURE__ */ new Map(), (n.get(e) || 0) >= t))
    return e;
  if (n.set(e, t), t--, /* @__PURE__ */ Ie(e))
    ct(e.value, t, n);
  else if (te(e))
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
  if (te(e)) {
    const l = [];
    for (let i = 0; i < e.length; i++)
      l.push(tt(e[i], t, n, s));
    return l;
  }
}
function ps(e, t, n, s = !0, l = !1) {
  const i = t ? t.vnode : null, { errorHandler: o, throwUnhandledErrorInProduction: r } = t && t.appContext.config || we;
  if (t) {
    let u = t.parent;
    const g = t.proxy, h = `https://vuejs.org/error-reference/#runtime-${n}`;
    for (; u; ) {
      const y = u.ec;
      if (y && !u.isUnmounted && // Async failures may outlive stopped scopes whose unmount effects
      // are deferred or discarded by Suspense.
      (!l || u.scope.active)) {
        for (let k = 0; k < y.length; k++)
          if (y[k](e, g, h) === !1)
            return;
      }
      u = u.parent;
    }
    if (o) {
      _t(), Rn(o, null, 10, [
        e,
        g,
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
  if (!te(e))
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
let Ye = null, zi = null;
function Yn(e) {
  const t = Ye;
  return Ye = e, zi = e && e.type.__scopeId || null, t;
}
function Us(e, t = Ye, n) {
  if (!t || e._n)
    return e;
  const s = (...l) => {
    s._d && es(-1);
    const i = Yn(t), o = Xt.length;
    let r;
    try {
      r = e(...l);
    } finally {
      for (let u = Xt.length; u > o; u--) _o();
      Yn(i), s._d && es(1);
    }
    return r;
  };
  return s._n = !0, s._c = !0, s._d = !0, s;
}
function Je(e, t) {
  if (Ye === null)
    return e;
  const n = bs(Ye), s = e.dirs || (e.dirs = []);
  for (let l = 0; l < t.length; l++) {
    const i = t[l];
    let o = i[0];
    const r = i[1], u = i[2], g = i[3] === void 0 ? we : i[3];
    o && (oe(o) && (o = {
      mounted: o,
      updated: o
    }), o.deep && ct(r), s.push({
      dir: o,
      instance: n,
      value: r,
      oldValue: void 0,
      arg: u,
      modifiers: g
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
    let u = i[r];
    o ? u.oldValue = o[r].value : s === "mounted" && u.oldValue !== void 0 && (u = Ae({}, u, { oldValue: void 0 }));
    let g = u.dir[s];
    g && (_t(), tt(g, n, 8, [
      e.el,
      u,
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
function zn(e, t, n = !1) {
  const s = So();
  if (s || nn) {
    let l = nn ? nn._context.provides : s ? s.parent == null || s.ce ? s.vnode.appContext && s.vnode.appContext.provides : s.parent.provides : void 0;
    if (l && e in l)
      return l[e];
    if (arguments.length > 1)
      return n && oe(t) ? t.call(s && s.proxy) : t;
  }
}
const Or = /* @__PURE__ */ Symbol.for("v-scx"), Ir = () => zn(Or);
function yn(e, t, n) {
  return qi(e, t, n);
}
function qi(e, t, n = we) {
  const { immediate: s, deep: l, flush: i, once: o } = n, r = Ae({}, n), u = t && s || !t && i !== "post";
  let g;
  if (Ln) {
    if (i === "sync") {
      const S = Ir();
      g = S.__watcherHandles || (S.__watcherHandles = []);
    } else if (!u) {
      const S = () => {
      };
      return S.stop = yt, S.resume = yt, S.pause = yt, S;
    }
  }
  let h = Fe, y;
  if (h && xi() !== h.scope)
    if (h.scope.active) {
      const S = h.scope.run(() => new wi());
      S.run(
        () => nr(
          () => (
            // deferred: the watchers this unmount stops still report to the owner
            Promise.resolve().then(() => {
              h = null, y && (y.i = null);
            })
          )
        )
      ), r.onStop = () => S.stop();
    } else
      h = null;
  r.call = (S, A, D) => tt(S, h, A, D);
  let k = !1;
  i === "post" ? r.scheduler = (S) => {
    S.i = h, He(S, h && h.suspense);
  } : i !== "sync" && (k = !0, r.scheduler = (S, A) => {
    A ? S() : hs(S);
  }), r.augmentJob = (S) => {
    y = S, t && (S.flags |= 4), k && (S.flags |= 2, h && (S.id = h.uid, S.i = h));
  };
  const O = Mr(e, t, r);
  return Ln && (g ? g.push(O) : u && O()), O;
}
function Rr(e, t, n) {
  const s = this.proxy, l = $e(e) ? e.includes(".") ? Gi(s, e) : () => s[e] : e.bind(s, s);
  let i;
  oe(t) ? i = t : (i = t.handler, n = t);
  const o = jn(this), r = qi(l, i.bind(s), n);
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
const jr = /* @__PURE__ */ Symbol("_vte"), vs = (e) => e.__isTeleport, qe = /* @__PURE__ */ Symbol("_leaveCb"), un = /* @__PURE__ */ Symbol("_enterCb");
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
      const l = t.default && Zi(t.default(), !0), i = l && l.length ? Yi(l) : (
        // Keep explicit default-slot conditionals on the same transition path
        // as regular v-if branches, which render a comment placeholder.
        n.subTree ? ee() : void 0
      );
      if (!i)
        return;
      const o = /* @__PURE__ */ pe(e), { mode: r } = o;
      if (s.isLeaving)
        return $s(i);
      const u = Xn(i);
      if (!u)
        return $s(i);
      const g = Ks(
        u,
        o,
        s,
        n
      );
      u.type !== Ne && Yt(u, g);
      let h = n.subTree && Xn(n.subTree);
      if (h && h.type !== Ne && !qt(h, u) && $n(n.subTree)) {
        let y = Ks(
          h,
          o,
          s,
          n
        );
        if (Yt(h, y), r === "out-in" && u.type !== Ne)
          return s.isLeaving = !0, y.afterLeave = () => {
            if (s.isLeaving = !1, !(n.job.flags & 8))
              if (n.effect.flags & 2) {
                const k = () => {
                  n.job.flags & 8 || n.update();
                };
                k.i = n, hs(k);
              } else
                n.update();
            delete y.afterLeave, h = void 0;
          }, $s(i);
        r === "in-out" && u.type !== Ne ? y.delayLeave = (k, O, S) => {
          const A = Xi(
            s,
            h
          );
          A[String(h.key)] = h, k[qe] = () => {
            O(), k[qe] = void 0, delete g.delayedLeave, delete y.delayLeave, h = void 0;
          }, g.delayedLeave = () => {
            S(), delete g.delayedLeave, delete y.delayLeave, h = void 0;
          };
        } : h = void 0;
      } else h && (h = void 0);
      return i;
    };
  }
};
function Yi(e) {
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
function Xi(e, t) {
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
    onEnter: u,
    onAfterEnter: g,
    onEnterCancelled: h,
    onBeforeLeave: y,
    onLeave: k,
    onAfterLeave: O,
    onLeaveCancelled: S,
    onBeforeAppear: A,
    onAppear: D,
    onAfterAppear: G,
    onAppearCancelled: j
  } = t, K = String(e.key), T = Xi(n, e), q = (H, I) => {
    H && tt(
      H,
      s,
      9,
      I
    );
  }, R = (H, I) => {
    const W = I[1];
    q(H, I), te(H) ? H.every((F) => F.length <= 1) && W() : H.length <= 1 && W();
  }, B = {
    mode: i,
    persisted: o,
    beforeEnter(H) {
      let I = r;
      if (!n.isMounted)
        if (l)
          I = A || r;
        else
          return;
      H[qe] && H[qe](
        !0
        /* cancelled */
      );
      const W = T[K];
      if (W && qt(e, W)) {
        let F = W.el[qe];
        if (!F) {
          const L = $n(W);
          F = L && L.el[qe];
        }
        F && F();
      }
      q(I, [H]);
    },
    enter(H) {
      if (H[qe]) {
        B.delayedLeave && B.delayedLeave();
        return;
      }
      let I = u, W = g, F = h;
      if (!n.isMounted)
        if (l)
          I = D || u, W = G || g, F = j || h;
        else
          return;
      let L = !1;
      H[un] = (ae) => {
        L || (L = !0, ae ? q(F, [H]) : q(W, [H]), B.delayedLeave && B.delayedLeave(), H[un] = void 0);
      };
      const Y = H[un].bind(null, !1);
      I ? R(I, [H, Y]) : Y();
    },
    leave(H, I) {
      const W = String(e.key);
      if (H[un] && H[un](
        !0
        /* cancelled */
      ), n.isUnmounting)
        return I();
      q(y, [H]);
      let F = !1;
      H[qe] = (Y) => {
        F || (F = !0, I(), Y ? q(S, [H]) : q(O, [H]), H[qe] = void 0, T[W] === e && delete T[W]);
      };
      const L = H[qe].bind(null, !1);
      T[W] = e, k ? R(k, [H, L]) : L();
    },
    clone(H) {
      const I = Ks(H, t, n, s);
      return I.afterLeave = () => {
        B.afterLeave && B.afterLeave();
      }, I.delayLeave = (W, F, L) => {
        B.delayLeave ? B.delayLeave(W, F, L) : L();
      }, I.delayedLeave = () => {
        B.delayedLeave && B.delayedLeave();
      }, I;
    }
  };
  return B;
}
function $s(e) {
  if (ms(e))
    return e = Ft(e), e.children = null, e;
}
function Xn(e) {
  if (!ms(e))
    return vs(e.type) && e.children ? Yi(e.children) : e;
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
function Yt(e, t) {
  if (e.shapeFlag & 6 && e.component) {
    e.transition = t;
    const n = e.component.subTree;
    Yt(
      vs(n.type) && Xn(n) || n,
      t
    );
  } else if (e.shapeFlag & 128) {
    const n = e.suspense;
    if (n) {
      const s = n.isHydrating ? n.pendingBranch : n.activeBranch;
      s && Yt(s, t.clone(s));
    } else
      e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback);
  } else if (e.transition = t, e.type === re && te(e.children)) {
    const n = oo(e.children, !1);
    n && Yt(n, t);
  }
}
function Zi(e, t = !1, n) {
  let s = [], l = 0;
  for (let i = 0; i < e.length; i++) {
    let o = e[i];
    const r = n == null ? o.key : String(n) + String(o.key != null ? o.key : i);
    o.type === re ? (o.patchFlag & 128 && l++, s = s.concat(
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
  if (e.type === re) {
    const t = te(e.children) && oo(e.children, !1);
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
  if (te(e)) {
    e.forEach(
      (A, D) => bn(
        A,
        t && (te(t) ? t[D] : t),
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
  const i = s.shapeFlag & 4 ? bs(s.component) : s.el, o = l ? null : i, { i: r, r: u } = e, g = t && t.r, h = r.refs === we ? r.refs = {} : r.refs, y = r.setupState, k = /* @__PURE__ */ pe(y), O = y === we ? hi : (A) => Sl(h, A) ? !1 : he(k, A), S = (A, D) => !(D && Sl(h, D));
  if (g != null && g !== u) {
    if ($l(t), $e(g))
      h[g] = null, O(g) && (y[g] = null);
    else if (/* @__PURE__ */ Ie(g)) {
      const A = t;
      S(g, A.k) && (g.value = null), A.k && (h[A.k] = null);
    }
  }
  if (oe(u))
    Rn(u, r, 12, [o, h]);
  else {
    const A = $e(u), D = /* @__PURE__ */ Ie(u);
    if (A || D) {
      const G = () => {
        if (e.f) {
          const j = A ? O(u) ? y[u] : h[u] : S() || !e.k ? u.value : h[e.k];
          if (l)
            te(j) && Qs(j, i);
          else if (te(j))
            j.includes(i) || j.push(i);
          else if (A)
            h[u] = [i], O(u) && (y[u] = h[u]);
          else {
            const K = [i];
            S(u, e.k) && (u.value = K), e.k && (h[e.k] = K);
          }
        } else A ? (h[u] = o, O(u) && (y[u] = o)) : D && (S(u, e.k) && (u.value = o), e.k && (h[e.k] = o));
      };
      if (o) {
        const j = () => {
          G(), Zn.delete(e);
        };
        j.id = -1, Zn.set(e, j), He(j, n);
      } else
        $l(e), G();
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
      const r = jn(n), u = tt(t, n, e, o);
      return r(), kt(), u;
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
), zr = Pt("um"), qr = Pt(
  "sp"
), Gr = Pt("rtg"), Jr = Pt("rtc");
function Yr(e, t = Fe) {
  Mn("ec", e, t);
}
const Xr = "components", to = /* @__PURE__ */ Symbol.for("v-ndc");
function Zr(e) {
  return $e(e) ? Qr(Xr, e, !1) || e : e || to;
}
function Qr(e, t, n = !0, s = !1) {
  const l = Ye || Fe;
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
  const i = n, o = te(e);
  if (o || $e(e)) {
    const r = o && /* @__PURE__ */ Et(e);
    let u = !1, g = !1;
    r && (u = !/* @__PURE__ */ Ze(e), g = /* @__PURE__ */ ot(e), e = fs(e)), l = new Array(e.length);
    for (let h = 0, y = e.length; h < y; h++)
      l[h] = t(
        u ? g ? Dt(Qe(e[h])) : Qe(e[h]) : e[h],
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
  else if (ve(e))
    if (e[Symbol.iterator])
      l = Array.from(
        e,
        (r, u) => t(r, u, void 0, i)
      );
    else {
      const r = Object.keys(e);
      l = new Array(r.length);
      for (let u = 0, g = r.length; u < g; u++) {
        const h = r[u];
        l[u] = t(e[h], h, u, i);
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
    const { ctx: n, setupState: s, data: l, props: i, accessCache: o, type: r, appContext: u } = e;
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
        if (Ms(s, t))
          return o[t] = 1, s[t];
        if (l !== we && he(l, t))
          return o[t] = 2, l[t];
        if (he(i, t))
          return o[t] = 3, i[t];
        if (n !== we && he(n, t))
          return o[t] = 4, n[t];
        zs && (o[t] = 0);
      }
    }
    const g = kn[t];
    let h, y;
    if (g)
      return t === "$attrs" && De(e.attrs, "get", ""), g(e);
    if (
      // css module (injected by vue-loader)
      (h = r.__cssModules) && (h = h[t])
    )
      return h;
    if (n !== we && he(n, t))
      return o[t] = 4, n[t];
    if (
      // global properties
      y = u.config.globalProperties, he(y, t)
    )
      return y[t];
  },
  set({ _: e }, t, n) {
    const { data: s, setupState: l, ctx: i } = e;
    return Ms(l, t) ? (l[t] = n, !0) : s !== we && he(s, t) ? (s[t] = n, !0) : he(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (i[t] = n, !0);
  },
  has({
    _: { data: e, setupState: t, accessCache: n, ctx: s, appContext: l, props: i, type: o }
  }, r) {
    let u;
    return !!(n[r] || e !== we && r[0] !== "$" && he(e, r) || Ms(t, r) || he(i, r) || he(s, r) || he(kn, r) || he(l.config.globalProperties, r) || (u = o.__cssModules) && u[r]);
  },
  defineProperty(e, t, n) {
    return n.get != null ? e._.accessCache[t] = 0 : he(n, "value") && this.set(e, t, n.value, null), Reflect.defineProperty(e, t, n);
  }
};
function Tl(e) {
  return te(e) ? e.reduce(
    (t, n) => (t[n] = null, t),
    {}
  ) : e;
}
let zs = !0;
function ta(e) {
  const t = so(e), n = e.proxy, s = e.ctx;
  zs = !1, t.beforeCreate && El(t.beforeCreate, e, "bc");
  const {
    // state
    data: l,
    computed: i,
    methods: o,
    watch: r,
    provide: u,
    inject: g,
    // lifecycle
    created: h,
    beforeMount: y,
    mounted: k,
    beforeUpdate: O,
    updated: S,
    activated: A,
    deactivated: D,
    beforeDestroy: G,
    beforeUnmount: j,
    destroyed: K,
    unmounted: T,
    render: q,
    renderTracked: R,
    renderTriggered: B,
    errorCaptured: H,
    serverPrefetch: I,
    // public API
    expose: W,
    inheritAttrs: F,
    // assets
    components: L,
    directives: Y,
    filters: ae
  } = t;
  if (g && na(g, s, null), o)
    for (const le in o) {
      const Q = o[le];
      oe(Q) && (s[le] = Q.bind(n));
    }
  if (l) {
    const le = l.call(n, n);
    ve(le) && (e.data = /* @__PURE__ */ ds(le));
  }
  if (zs = !0, i)
    for (const le in i) {
      const Q = i[le], be = oe(Q) ? Q.bind(n, n) : oe(Q.get) ? Q.get.bind(n, n) : yt, fe = !oe(Q) && oe(Q.set) ? Q.set.bind(n) : yt, xe = Te({
        get: be,
        set: fe
      });
      Object.defineProperty(s, le, {
        enumerable: !0,
        configurable: !0,
        get: () => xe.value,
        set: (Se) => xe.value = Se
      });
    }
  if (r)
    for (const le in r)
      no(r[le], s, n, le);
  if (u) {
    const le = oe(u) ? u.call(n) : u;
    Reflect.ownKeys(le).forEach((Q) => {
      Pr(Q, le[Q]);
    });
  }
  h && El(h, e, "c");
  function ne(le, Q) {
    te(Q) ? Q.forEach((be) => le(be.bind(n))) : Q && le(Q.bind(n));
  }
  if (ne(Ur, y), ne(ul, k), ne(Kr, O), ne(Wr, S), ne(Vr, A), ne(Hr, D), ne(Yr, H), ne(Jr, R), ne(Gr, B), ne(cl, j), ne(zr, T), ne(qr, I), te(W))
    if (W.length) {
      const le = e.exposed || (e.exposed = {});
      W.forEach((Q) => {
        Object.defineProperty(le, Q, {
          get: () => n[Q],
          set: (be) => n[Q] = be,
          enumerable: !0
        });
      });
    } else e.exposed || (e.exposed = {});
  q && e.render === yt && (e.render = q), F != null && (e.inheritAttrs = F), L && (e.components = L), Y && (e.directives = Y), I && Qi(e);
}
function na(e, t, n = yt) {
  te(e) && (e = qs(e));
  for (const s in e) {
    const l = e[s];
    let i;
    ve(l) ? "default" in l ? i = zn(
      l.from || s,
      l.default,
      !0
    ) : i = zn(l.from || s) : i = zn(l), /* @__PURE__ */ Ie(i) ? Object.defineProperty(t, s, {
      enumerable: !0,
      configurable: !0,
      get: () => i.value,
      set: (o) => i.value = o
    }) : t[s] = i;
  }
}
function El(e, t, n) {
  tt(
    te(e) ? e.map((s) => s.bind(t.proxy)) : e.bind(t.proxy),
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
  else if (ve(e))
    if (te(e))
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
  let u;
  return r ? u = r : !l.length && !n && !s ? u = t : (u = {}, l.length && l.forEach(
    (g) => Qn(u, g, o, !0)
  ), Qn(u, t, o)), ve(t) && i.set(t, u), u;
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
  return pn(qs(e), qs(t));
}
function qs(e) {
  if (te(e)) {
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
  return e ? te(e) && te(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : Ae(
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
    oe(s) || (s = Ae({}, s)), l != null && !ve(l) && (l = null);
    const i = lo(), o = /* @__PURE__ */ new WeakSet(), r = [];
    let u = !1;
    const g = i.app = {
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
      use(h, ...y) {
        return o.has(h) || (h && oe(h.install) ? (o.add(h), h.install(g, ...y)) : oe(h) && (o.add(h), h(g, ...y))), g;
      },
      mixin(h) {
        return i.mixins.includes(h) || i.mixins.push(h), g;
      },
      component(h, y) {
        return y ? (i.components[h] = y, g) : i.components[h];
      },
      directive(h, y) {
        return y ? (i.directives[h] = y, g) : i.directives[h];
      },
      mount(h, y, k) {
        if (!u) {
          const O = g._ceVNode || J(s, l);
          return O.appContext = i, k === !0 ? k = "svg" : k === !1 && (k = void 0), e(O, h, k), u = !0, g._container = h, h.__vue_app__ = g, bs(O.component);
        }
      },
      onUnmount(h) {
        r.push(h);
      },
      unmount() {
        u && (tt(
          r,
          g._instance,
          16
        ), e(null, g._container), delete g._container.__vue_app__);
      },
      provide(h, y) {
        return i.provides[h] = y, g;
      },
      runWithContext(h) {
        const y = nn;
        nn = g;
        try {
          return h();
        } finally {
          nn = y;
        }
      }
    };
    return g;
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
  let r, u = s[r = _s(t)] || // also try camelCase event handler (#2249)
  s[r = _s(We(t))];
  !u && i && (u = s[r = _s(Vt(t))]), u && tt(
    u,
    e,
    6,
    l
  );
  const g = s[r + "Once"];
  if (g) {
    if (!e.emitted)
      e.emitted = {};
    else if (e.emitted[r])
      return;
    e.emitted[r] = !0, tt(
      g,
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
    const u = (g) => {
      const h = io(g, t, !0);
      h && (r = !0, Ae(o, h));
    };
    !n && t.mixins.length && t.mixins.forEach(u), e.extends && u(e.extends), e.mixins && e.mixins.forEach(u);
  }
  return !i && !r ? (ve(e) && s.set(e, null), null) : (te(i) ? i.forEach((u) => o[u] = null) : Ae(o, i), ve(e) && s.set(e, o), o);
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
    emit: u,
    render: g,
    renderCache: h,
    props: y,
    data: k,
    setupState: O,
    ctx: S,
    inheritAttrs: A
  } = e, D = Yn(e);
  let G, j;
  try {
    if (n.shapeFlag & 4) {
      const T = l || s, q = T;
      G = dt(
        g.call(
          q,
          T,
          h,
          y,
          O,
          k,
          S
        )
      ), j = r;
    } else {
      const T = t;
      G = dt(
        T.length > 1 ? T(
          y,
          { attrs: r, slots: o, emit: u }
        ) : T(
          y,
          null
        )
      ), j = t.props ? r : fa(r);
    }
  } catch (T) {
    Xt.length = 0, ps(T, e, 1), G = J(Ne);
  }
  let K = G;
  if (j && A !== !1) {
    const T = Object.keys(j), { shapeFlag: q } = K;
    T.length && q & 7 && (i && T.some(rs) && (j = da(
      j,
      i
    )), K = Ft(K, j, !1, !0));
  }
  if (n.dirs && (K = Ft(K, null, !1, !0), K.dirs = K.dirs ? K.dirs.concat(n.dirs) : n.dirs), n.transition) {
    const T = vs(K.type) && Xn(K) || K;
    Yt(T, n.transition);
  }
  return G = K, Yn(D), G;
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
  const { props: s, children: l, component: i } = e, { props: o, children: r, patchFlag: u } = t, g = i.emitsOptions;
  if (t.dirs || t.transition)
    return !0;
  if (n && u >= 0) {
    if (u & 1024)
      return !0;
    if (u & 16)
      return s ? Ol(s, o, g) : !!o;
    if (u & 8) {
      const h = t.dynamicProps;
      for (let y = 0; y < h.length; y++) {
        const k = h[y];
        if (ro(o, s, k) && !gs(g, k))
          return !0;
      }
    }
  } else
    return (l || r) && (!r || !r.$stable) ? !0 : s === o ? !1 : s ? o ? Ol(s, o, g) : !0 : !!o;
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
  return n === "style" && ve(s) && ve(l) ? !Lt(s, l) : s !== l;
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
  } = e, r = /* @__PURE__ */ pe(l), [u] = e.propsOptions;
  let g = !1;
  if (
    // always force full diff in dev
    // - #1942 if hmr is enabled with sfc component
    // - vite#872 non-sfc component used by sfc component
    (s || o > 0) && !(o & 16)
  ) {
    if (o & 8) {
      const h = e.vnode.dynamicProps;
      for (let y = 0; y < h.length; y++) {
        let k = h[y];
        if (gs(e.emitsOptions, k))
          continue;
        const O = t[k];
        if (u)
          if (he(i, k))
            O !== i[k] && (i[k] = O, g = !0);
          else {
            const S = We(k);
            l[S] = Gs(
              u,
              r,
              S,
              O,
              e,
              !1
            );
          }
        else
          O !== i[k] && (i[k] = O, g = !0);
      }
    }
  } else {
    fo(e, t, l, i) && (g = !0);
    let h;
    for (const y in r)
      (!t || // for camelCase
      !he(t, y) && // it's possible the original props was passed in as kebab-case
      // and converted to camelCase (#955)
      ((h = Vt(y)) === y || !he(t, h))) && (u ? n && // for camelCase
      (n[y] !== void 0 || // for kebab-case
      n[h] !== void 0) && (l[y] = Gs(
        u,
        r,
        y,
        void 0,
        e,
        !0
      )) : delete l[y]);
    if (i !== r)
      for (const y in i)
        (!t || !he(t, y)) && (delete i[y], g = !0);
  }
  g && Mt(e.attrs, "set", "");
}
function fo(e, t, n, s) {
  const [l, i] = e.propsOptions;
  let o = !1, r;
  if (t)
    for (let u in t) {
      if (vn(u))
        continue;
      const g = t[u];
      let h;
      l && he(l, h = We(u)) ? !i || !i.includes(h) ? n[h] = g : (r || (r = {}))[h] = g : gs(e.emitsOptions, u) || (!(u in s) || g !== s[u]) && (s[u] = g, o = !0);
    }
  if (i) {
    const u = /* @__PURE__ */ pe(n), g = r || we;
    for (let h = 0; h < i.length; h++) {
      const y = i[h];
      n[y] = Gs(
        l,
        u,
        y,
        g[y],
        e,
        !he(g, y)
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
      const u = o.default;
      if (o.type !== Function && !o.skipFactory && oe(u)) {
        const { propsDefaults: g } = l;
        if (n in g)
          s = g[n];
        else {
          const h = jn(l);
          s = g[n] = u.call(
            null,
            t
          ), h();
        }
      } else
        s = u;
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
  let u = !1;
  if (!oe(e)) {
    const h = (y) => {
      u = !0;
      const [k, O] = po(y, t, !0);
      Ae(o, k), O && r.push(...O);
    };
    !n && t.mixins.length && t.mixins.forEach(h), e.extends && h(e.extends), e.mixins && e.mixins.forEach(h);
  }
  if (!i && !u)
    return ve(e) && s.set(e, Gt), Gt;
  if (te(i))
    for (let h = 0; h < i.length; h++) {
      const y = We(i[h]);
      Il(y) && (o[y] = we);
    }
  else if (i)
    for (const h in i) {
      const y = We(h);
      if (Il(y)) {
        const k = i[h], O = o[y] = te(k) || oe(k) ? { type: k } : Ae({}, k), S = O.type;
        let A = !1, D = !0;
        if (te(S))
          for (let G = 0; G < S.length; ++G) {
            const j = S[G], K = oe(j) && j.name;
            if (K === "Boolean") {
              A = !0;
              break;
            } else K === "String" && (D = !1);
          }
        else
          A = oe(S) && S.name === "Boolean";
        O[
          0
          /* shouldCast */
        ] = A, O[
          1
          /* shouldCastTrue */
        ] = D, (A || he(O, "default")) && r.push(y);
      }
    }
  const g = [o, r];
  return ve(e) && s.set(e, g), g;
}
function Il(e) {
  return e[0] !== "$" && !vn(e);
}
const fl = (e) => e === "_" || e === "_ctx" || e === "$stable", dl = (e) => te(e) ? e.map(dt) : [dt(e)], ya = (e, t, n) => {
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
    createComment: u,
    setText: g,
    setElementText: h,
    parentNode: y,
    nextSibling: k,
    setScopeId: O = yt,
    insertStaticContent: S
  } = e, A = (f, p, _, $ = null, M = null, b = null, a = void 0, d = null, v = !!p.dynamicChildren) => {
    if (f === p)
      return;
    f && !qt(f, p) && ($ = ce(f), Se(f, M, b, !0), f = null), p.patchFlag === -2 && (v = !1, p.dynamicChildren = null), p.dynamicChildren && f && f.dynamicChildren && f.dynamicChildren.hasOnce && (p.dynamicChildren === Gt && (p.dynamicChildren = []), p.dynamicChildren.hasOnce = !0);
    const { type: m, ref: x, shapeFlag: P } = p;
    switch (m) {
      case ys:
        D(f, p, _, $);
        break;
      case Ne:
        G(f, p, _, $);
        break;
      case xn:
        f == null && j(p, _, $, a);
        break;
      case re:
        L(
          f,
          p,
          _,
          $,
          M,
          b,
          a,
          d,
          v
        );
        break;
      default:
        P & 1 ? q(
          f,
          p,
          _,
          $,
          M,
          b,
          a,
          d,
          v
        ) : P & 6 ? Y(
          f,
          p,
          _,
          $,
          M,
          b,
          a,
          d,
          v
        ) : (P & 64 || P & 128) && m.process(
          f,
          p,
          _,
          $,
          M,
          b,
          a,
          d,
          v,
          _e
        );
    }
    x != null && M ? bn(x, f && f.ref, b, p || f, !p) : x == null && f && f.ref != null && bn(f.ref, null, b, f, !0);
  }, D = (f, p, _, $) => {
    if (f == null)
      s(
        p.el = r(p.children),
        _,
        $
      );
    else {
      const M = p.el = f.el;
      p.children !== f.children && g(M, p.children);
    }
  }, G = (f, p, _, $) => {
    f == null ? s(
      p.el = u(p.children || ""),
      _,
      $
    ) : p.el = f.el;
  }, j = (f, p, _, $) => {
    [f.el, f.anchor] = S(
      f.children,
      p,
      _,
      $,
      f.el,
      f.anchor
    );
  }, K = ({ el: f, anchor: p }, _, $) => {
    let M;
    for (; f && f !== p; )
      M = k(f), s(f, _, $), f = M;
    s(p, _, $);
  }, T = ({ el: f, anchor: p }) => {
    let _;
    for (; f && f !== p; )
      _ = k(f), l(f), f = _;
    l(p);
  }, q = (f, p, _, $, M, b, a, d, v) => {
    if (p.type === "svg" ? a = "svg" : p.type === "math" && (a = "mathml"), f == null)
      R(
        p,
        _,
        $,
        M,
        b,
        a,
        d,
        v
      );
    else {
      const m = f.el && f.el._isVueCE ? f.el : null;
      try {
        m && m._beginPatch(), I(
          f,
          p,
          M,
          b,
          a,
          d,
          v
        );
      } finally {
        m && m._endPatch();
      }
    }
  }, R = (f, p, _, $, M, b, a, d) => {
    let v, m;
    const { props: x, shapeFlag: P, transition: Z, dirs: se } = f;
    if (v = f.el = o(
      f.type,
      b,
      x && x.is,
      x
    ), P & 8 ? h(v, f.children) : P & 16 && H(
      f.children,
      v,
      null,
      $,
      M,
      Ts(f, b),
      a,
      d
    ), se && Ht(f, null, $, "created"), B(v, f, f.scopeId, a, $), x) {
      for (const ke in x)
        ke !== "value" && !vn(ke) && i(v, ke, null, x[ke], b, $);
      "value" in x && i(v, "value", null, x.value, b), (m = x.onVnodeBeforeMount) && ut(m, $, f);
    }
    se && Ht(f, null, $, "beforeMount");
    const de = xa(M, Z);
    de ? Z.beforeEnter(v) : Z && !Z.persisted && (v[Sa] = !0), s(v, p, _), ((m = x && x.onVnodeMounted) || de || se) && He(() => {
      m && ut(m, $, f), de && Z.enter(v), se && Ht(f, null, $, "mounted");
    }, M);
  }, B = (f, p, _, $, M) => {
    if (_ && O(f, _), $)
      for (let b = 0; b < $.length; b++)
        O(f, $[b]);
    if (M) {
      let b = M.subTree;
      if (p === b || bo(b.type) && (b.ssContent === p || b.ssFallback === p)) {
        const a = M.vnode;
        B(
          f,
          a,
          a.scopeId,
          a.slotScopeIds,
          M.parent
        );
      }
    }
  }, H = (f, p, _, $, M, b, a, d, v = 0) => {
    for (let m = v; m < f.length; m++) {
      const x = f[m] = d ? pt(f[m]) : dt(f[m]);
      A(
        null,
        x,
        p,
        _,
        $,
        M,
        b,
        a,
        d
      );
    }
  }, I = (f, p, _, $, M, b, a) => {
    const d = p.el = f.el;
    let { patchFlag: v, dynamicChildren: m, dirs: x } = p;
    v |= f.patchFlag & 16;
    const P = f.props || we, Z = p.props || we;
    let se;
    if (_ && Bt(_, !1), (se = Z.onVnodeBeforeUpdate) && ut(se, _, p, f), x && Ht(p, f, _, "beforeUpdate"), _ && Bt(_, !0), // #6385 the old vnode may be a user-wrapped non-isomorphic block
    // Force full diff when block metadata is unstable.
    m && (!f.dynamicChildren || f.dynamicChildren.length !== m.length) && (v = 0, a = !1, m = null), (P.innerHTML && Z.innerHTML == null || P.textContent && Z.textContent == null) && h(d, ""), m ? W(
      f.dynamicChildren,
      m,
      d,
      _,
      $,
      Ts(p, M),
      b
    ) : a || Q(
      f,
      p,
      d,
      null,
      _,
      $,
      Ts(p, M),
      b,
      !1
    ), v > 0) {
      if (v & 16)
        F(d, P, Z, _, M);
      else if (v & 2 && P.class !== Z.class && i(d, "class", null, Z.class, M), v & 4 && i(d, "style", P.style, Z.style, M), v & 8) {
        const de = p.dynamicProps;
        for (let ke = 0; ke < de.length; ke++) {
          const ge = de[ke], Le = P[ge], je = Z[ge];
          (je !== Le || ge === "value") && i(d, ge, Le, je, M, _);
        }
      }
      v & 1 && f.children !== p.children && h(d, p.children);
    } else !a && m == null && F(d, P, Z, _, M);
    ((se = Z.onVnodeUpdated) || x) && He(() => {
      se && ut(se, _, p, f), x && Ht(p, f, _, "updated");
    }, $);
  }, W = (f, p, _, $, M, b, a) => {
    for (let d = 0; d < p.length; d++) {
      const v = f[d], m = p[d], x = v.el || wn(v), P = (
        // oldVNode may be an errored async setup() component inside Suspense
        // which will not have a mounted element
        x && // - In the case of a Fragment, we need to provide the actual parent
        // of the Fragment itself so it can move its children.
        (v.type === re || // - In the case of different nodes, there is going to be a replacement
        // which also requires the correct parent container
        !qt(v, m) || // - In the case of a component, it could contain anything.
        v.shapeFlag & 198) ? y(x) : (
          // In other cases, the parent container is not actually used so we
          // just pass the block element here to avoid a DOM parentNode call.
          _
        )
      );
      A(
        v,
        m,
        P,
        null,
        $,
        M,
        b,
        a,
        !0
      );
    }
  }, F = (f, p, _, $, M) => {
    if (p !== _) {
      if (p !== we)
        for (const b in p)
          !vn(b) && !(b in _) && i(
            f,
            b,
            p[b],
            null,
            M,
            $
          );
      for (const b in _) {
        if (vn(b)) continue;
        const a = _[b], d = p[b];
        a !== d && b !== "value" && i(f, b, d, a, M, $);
      }
      "value" in _ && i(f, "value", p.value, _.value, M);
    }
  }, L = (f, p, _, $, M, b, a, d, v) => {
    const m = p.el = f ? f.el : r(""), x = p.anchor = f ? f.anchor : r("");
    let { patchFlag: P, dynamicChildren: Z, slotScopeIds: se } = p;
    se && (d = d ? d.concat(se) : se), f == null ? (s(m, _, $), s(x, _, $), H(
      // #10007
      // such fragment like `<></>` will be compiled into
      // a fragment which doesn't have a children.
      // In this case fallback to an empty array
      p.children || [],
      _,
      x,
      M,
      b,
      a,
      d,
      v
    )) : P > 0 && P & 64 && Z && // #2715 the previous fragment could've been a BAILed one as a result
    // of renderSlot() with no valid children
    f.dynamicChildren && f.dynamicChildren.length === Z.length ? (W(
      f.dynamicChildren,
      Z,
      _,
      M,
      b,
      a,
      d
    ), // #2080 if the stable fragment has a key, it's a <template v-for> that may
    //  get moved around. Make sure all root level vnodes inherit el.
    // #2134 or if it's a component root, it may also get moved around
    // as the component is being moved.
    (p.key != null || M && p === M.subTree) && go(
      f,
      p,
      !0
      /* shallow */
    )) : Q(
      f,
      p,
      _,
      x,
      M,
      b,
      a,
      d,
      v
    );
  }, Y = (f, p, _, $, M, b, a, d, v) => {
    p.slotScopeIds = d, f == null ? p.shapeFlag & 512 ? M.ctx.activate(
      p,
      _,
      $,
      a,
      v
    ) : ae(
      p,
      _,
      $,
      M,
      b,
      a,
      v
    ) : me(f, p, v);
  }, ae = (f, p, _, $, M, b, a) => {
    const d = f.component = Pa(
      f,
      $,
      M
    );
    if (ms(f) && (d.ctx.renderer = _e), Oa(d, !1, a), d.asyncDep) {
      if (M && M.registerDep(
        d,
        ne,
        a,
        b
      ), !f.el) {
        const v = d.subTree = J(Ne);
        G(null, v, p, _), f.placeholder = v.el;
      }
    } else
      ne(
        d,
        f,
        p,
        _,
        M,
        b,
        a
      );
  }, me = (f, p, _) => {
    const $ = p.component = f.component;
    if (pa(f, p, _))
      if ($.asyncDep && !$.asyncResolved) {
        p.el = f.el, p.placeholder = f.placeholder, le($, p, _);
        return;
      } else
        $.next = p, $.update();
    else
      p.el = f.el, p.placeholder = f.placeholder, $.vnode = p;
  }, ne = (f, p, _, $, M, b, a) => {
    const d = () => {
      if (f.isMounted) {
        let { next: P, bu: Z, u: se, parent: de, vnode: ke } = f;
        {
          const rt = yo(f);
          if (rt) {
            P && (P.el = ke.el, le(f, P, a)), rt.asyncDep.then(() => {
              const wt = () => {
                f.job.flags & 8 || (M && M.pendingBranch ? He(wt, M) : m());
              };
              wt.flags = 48, He(wt, M);
            });
            return;
          }
        }
        let ge = P, Le;
        Bt(f, !1), P ? (P.el = ke.el, le(f, P, a)) : P = ke, Z && Wn(Z), (Le = P.props && P.props.onVnodeBeforeUpdate) && ut(Le, de, P, ke), Bt(f, !0);
        const je = Pl(f), nt = f.subTree;
        f.subTree = je, A(
          nt,
          je,
          // parent may have changed if it's in a teleport. a root that is a
          // pending async component only has its placeholder comment
          y(
            nt.el || wn(nt)
          ),
          // anchor may have changed if it's in a fragment
          ce(nt),
          f,
          M,
          b
        ), P.el = je.el, ge === null && ha(f, je.el), se && He(se, M), (Le = P.props && P.props.onVnodeUpdated) && He(
          () => ut(Le, de, P, ke),
          M
        );
      } else {
        let P;
        const { el: Z, props: se } = p, { bm: de, m: ke, parent: ge, root: Le, type: je } = f, nt = _n(p);
        Bt(f, !1), de && Wn(de), !nt && (P = se && se.onVnodeBeforeMount) && ut(P, ge, p), Bt(f, !0);
        {
          Le.ce && Le.ce._hasShadowRoot() && Le.ce._injectChildStyle(
            je,
            f.parent ? f.parent.type : void 0
          );
          const rt = f.subTree = Pl(f);
          A(
            null,
            rt,
            _,
            $,
            f,
            M,
            b
          ), p.el = rt.el;
        }
        if (ke && He(ke, M), !nt && (P = se && se.onVnodeMounted)) {
          const rt = p;
          He(
            () => ut(P, ge, rt),
            M
          );
        }
        (p.shapeFlag & 256 || ge && _n(ge.vnode) && ge.vnode.shapeFlag & 256) && f.a && He(f.a, M), f.isMounted = !0, p = _ = $ = null;
      }
    };
    f.scope.on();
    const v = f.effect = new Ci(d);
    f.scope.off();
    const m = f.update = v.run.bind(v), x = f.job = v.runIfDirty.bind(v);
    x.i = f, x.id = f.uid, v.scheduler = () => hs(x), Bt(f, !0), m();
  }, le = (f, p, _) => {
    p.component = f;
    const $ = f.vnode.props;
    f.vnode = p, f.next = null, ma(f, p.props, $, _), _a(f, p.children, _), _t(), Ui(f), kt();
  }, Q = (f, p, _, $, M, b, a, d, v = !1) => {
    const m = f && f.children, x = f ? f.shapeFlag : 0, P = p.children, { patchFlag: Z, shapeFlag: se } = p;
    if (Z > 0) {
      if (Z & 128) {
        fe(
          m,
          P,
          _,
          $,
          M,
          b,
          a,
          d,
          v
        );
        return;
      } else if (Z & 256) {
        be(
          m,
          P,
          _,
          $,
          M,
          b,
          a,
          d,
          v
        );
        return;
      }
    }
    se & 8 ? (x & 16 && z(m, M, b), P !== m && h(_, P)) : x & 16 ? se & 16 ? fe(
      m,
      P,
      _,
      $,
      M,
      b,
      a,
      d,
      v
    ) : z(m, M, b, !0) : (x & 8 && h(_, ""), se & 16 && H(
      P,
      _,
      $,
      M,
      b,
      a,
      d,
      v
    ));
  }, be = (f, p, _, $, M, b, a, d, v) => {
    f = f || Gt, p = p || Gt;
    const m = f.length, x = p.length, P = Math.min(m, x);
    let Z;
    for (Z = 0; Z < P; Z++) {
      const se = p[Z] = v ? pt(p[Z]) : dt(p[Z]);
      A(
        f[Z],
        se,
        _,
        null,
        M,
        b,
        a,
        d,
        v
      );
    }
    m > x ? z(
      f,
      M,
      b,
      !0,
      !1,
      P
    ) : H(
      p,
      _,
      $,
      M,
      b,
      a,
      d,
      v,
      P
    );
  }, fe = (f, p, _, $, M, b, a, d, v) => {
    let m = 0;
    const x = p.length;
    let P = f.length - 1, Z = x - 1;
    for (; m <= P && m <= Z; ) {
      const se = f[m], de = p[m] = v ? pt(p[m]) : dt(p[m]);
      if (qt(se, de))
        A(
          se,
          de,
          _,
          null,
          M,
          b,
          a,
          d,
          v
        );
      else
        break;
      m++;
    }
    for (; m <= P && m <= Z; ) {
      const se = f[P], de = p[Z] = v ? pt(p[Z]) : dt(p[Z]);
      if (qt(se, de))
        A(
          se,
          de,
          _,
          null,
          M,
          b,
          a,
          d,
          v
        );
      else
        break;
      P--, Z--;
    }
    if (m > P) {
      if (m <= Z) {
        const se = Z + 1, de = se < x ? p[se].el : $;
        for (; m <= Z; )
          A(
            null,
            p[m] = v ? pt(p[m]) : dt(p[m]),
            _,
            de,
            M,
            b,
            a,
            d,
            v
          ), m++;
      }
    } else if (m > Z)
      for (; m <= P; )
        Se(f[m], M, b, !0), m++;
    else {
      const se = m, de = m, ke = /* @__PURE__ */ new Map();
      for (m = de; m <= Z; m++) {
        const ze = p[m] = v ? pt(p[m]) : dt(p[m]);
        ze.key != null && ke.set(ze.key, m);
      }
      let ge, Le = 0;
      const je = Z - de + 1;
      let nt = !1, rt = 0;
      const wt = new Array(je);
      for (m = 0; m < je; m++) wt[m] = 0;
      for (m = se; m <= P; m++) {
        const ze = f[m];
        if (Le >= je) {
          Se(ze, M, b, !0);
          continue;
        }
        let at;
        if (ze.key != null)
          at = ke.get(ze.key);
        else
          for (ge = de; ge <= Z; ge++)
            if (wt[ge - de] === 0 && qt(ze, p[ge])) {
              at = ge;
              break;
            }
        at === void 0 ? Se(ze, M, b, !0) : (wt[at - de] = m + 1, at >= rt ? rt = at : nt = !0, A(
          ze,
          p[at],
          _,
          null,
          M,
          b,
          a,
          d,
          v
        ), Le++);
      }
      const hl = nt ? Ca(wt) : Gt;
      for (ge = hl.length - 1, m = je - 1; m >= 0; m--) {
        const ze = de + m, at = p[ze], vl = p[ze + 1], ml = ze + 1 < x ? (
          // #13559, #14173 fallback to el placeholder for unresolved async component
          vl.el || wn(vl)
        ) : $;
        wt[m] === 0 ? A(
          null,
          at,
          _,
          ml,
          M,
          b,
          a,
          d,
          v
        ) : nt && (ge < 0 || m !== hl[ge] ? xe(at, _, ml, 2) : ge--);
      }
    }
  }, xe = (f, p, _, $, M = null) => {
    const { el: b, type: a, transition: d, children: v, shapeFlag: m } = f;
    if (m & 6) {
      xe(f.component.subTree, p, _, $);
      return;
    }
    if (m & 128) {
      f.suspense.move(p, _, $);
      return;
    }
    if (m & 64) {
      a.move(f, p, _, _e);
      return;
    }
    if (a === re) {
      s(b, p, _);
      for (let P = 0; P < v.length; P++)
        xe(v[P], p, _, $);
      s(f.anchor, p, _);
      return;
    }
    if (a === xn) {
      K(f, p, _);
      return;
    }
    if ($ !== 2 && m & 1 && d)
      if ($ === 0)
        d.persisted && !b[qe] ? s(b, p, _) : (d.beforeEnter(b), s(b, p, _), He(() => d.enter(b), M));
      else {
        const { leave: P, delayLeave: Z, afterLeave: se } = d, de = () => {
          f.ctx.isUnmounted ? l(b) : s(b, p, _);
        }, ke = () => {
          const ge = b._isLeaving || !!b[qe];
          b._isLeaving && b[qe](
            !0
            /* cancelled */
          ), d.persisted && !ge ? de() : P(b, () => {
            de(), se && se();
          });
        };
        Z ? Z(b, de, ke) : ke();
      }
    else
      s(b, p, _);
  }, Se = (f, p, _, $ = !1, M = !1) => {
    const {
      type: b,
      props: a,
      ref: d,
      children: v,
      dynamicChildren: m,
      shapeFlag: x,
      patchFlag: P,
      dirs: Z,
      cacheIndex: se,
      memo: de
    } = f;
    if ((P === -2 || m && m.hasOnce) && (M = !1), d != null && (_t(), bn(d, null, _, f, !0), kt()), se != null && (!f.ctx || f.ctx === p) && (p.renderCache[se] = void 0), x & 256 && p.ctx.deactivate(f))
      return;
    const ke = x & 1 && Z, ge = !_n(f);
    let Le;
    if (ge && (Le = a && a.onVnodeBeforeUnmount) && ut(Le, p, f), x & 6)
      V(f.component, _, $);
    else {
      if (x & 128) {
        f.suspense.unmount(_, $);
        return;
      }
      ke && Ht(f, null, p, "beforeUnmount"), x & 64 ? f.type.remove(
        f,
        p,
        _,
        _e,
        $
      ) : m && // #5154
      // when v-once is used inside a block, setBlockTracking(-1) marks the
      // parent block with hasOnce: true
      // so that it doesn't take the fast path during unmount - otherwise
      // components nested in v-once are never unmounted.
      !m.hasOnce && // #1153: fast path should not be taken for non-stable (v-for) fragments
      (b !== re || P > 0 && P & 64) ? z(
        m,
        p,
        _,
        !1,
        !0
      ) : (b === re && P & 384 || !M && x & 16) && z(v, p, _), $ && Re(f);
    }
    const je = de != null && se == null;
    (ge && (Le = a && a.onVnodeUnmounted) || ke || je) && He(() => {
      Le && ut(Le, p, f), ke && Ht(f, null, p, "unmounted"), je && (f.el = null);
    }, _);
  }, Re = (f) => {
    const { type: p, el: _, anchor: $, transition: M } = f, b = p === re;
    if (b && !M) {
      Me(_, $);
      return;
    }
    if (p === xn) {
      T(f), M && !M.persisted && M.afterLeave && M.afterLeave();
      return;
    }
    const a = b ? $n(f) : f, d = () => {
      b ? y(_) && Me(_, $) : l(_), M && !M.persisted && M.afterLeave && M.afterLeave();
    };
    if (a && a.shapeFlag & 1 && M && !M.persisted) {
      const { leave: v, delayLeave: m } = M, x = a.el, P = () => v(x, d);
      m ? m(x, d, P) : P();
    } else
      d();
  }, Me = (f, p) => {
    let _;
    for (; f !== p; )
      _ = k(f), l(f), f = _;
    l(p);
  }, V = (f, p, _) => {
    const { bum: $, scope: M, job: b, subTree: a, um: d, m: v, a: m } = f;
    Rl(v), Rl(m), $ && Wn($), M.stop(), b ? (b.flags |= 8, Se(a, f, p, _)) : a && (a.transition = f.vnode.transition, Se(a, f, p, _)), d && He(d, p);
    const x = () => {
      f.isUnmounted = !0;
    };
    x.flags = 16, He(x, p);
  }, z = (f, p, _, $ = !1, M = !1, b = 0) => {
    for (let a = b; a < f.length; a++)
      Se(f[a], p, _, $, M);
  }, ce = (f) => {
    if (f.shapeFlag & 6)
      return ce(f.component.subTree);
    if (f.shapeFlag & 128)
      return f.suspense.next();
    const p = k(f.anchor || f.el), _ = p && p[jr];
    return _ ? k(_) : p;
  }, Oe = (f, p, _) => {
    const $ = f && p._vnode ? void 0 : f && f.component ? f.component.uid : La();
    Lr(() => {
      f == null ? p._vnode && Se(p._vnode, null, null, !0) : A(
        p._vnode || null,
        f,
        p,
        null,
        null,
        null,
        _
      ), p._vnode = f;
    }, $);
  }, _e = {
    p: A,
    um: Se,
    m: xe,
    r: Re,
    mt: ae,
    mc: H,
    pc: Q,
    pbc: W,
    n: ce,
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
  if (te(s) && te(l))
    for (let i = 0; i < s.length; i++) {
      const o = s[i];
      let r = l[i];
      r.shapeFlag & 1 && !r.dynamicChildren && ((r.patchFlag <= 0 || r.patchFlag === 32) && (r = l[i] = pt(l[i]), r.el = o.el), !n && r.patchFlag !== -2 && go(o, r)), r.type === ys && (r.patchFlag === -1 && (r = l[i] = pt(r)), r.el = o.el), r.type === xn && (r = l[i] = pt(r), r.el = o.el, r.anchor = o.anchor), r.type === Ne && !r.el && (r.el = o.el);
    }
}
function Ca(e) {
  const t = e.slice(), n = [0];
  let s, l, i, o, r;
  const u = e.length;
  for (s = 0; s < u; s++) {
    const g = e[s];
    if (g !== 0) {
      if (l = n[n.length - 1], e[l] < g) {
        t[s] = l, n.push(s);
        continue;
      }
      for (i = 0, o = n.length - 1; i < o; )
        r = i + o >> 1, e[n[r]] < g ? i = r + 1 : o = r;
      g < e[n[i]] && (i > 0 && (t[s] = n[i - 1]), n[i] = s);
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
  t && t.pendingBranch ? te(e) ? t.effects.push(...e) : t.effects.push(e) : Ar(e);
}
const re = /* @__PURE__ */ Symbol.for("v-fgt"), ys = /* @__PURE__ */ Symbol.for("v-txt"), Ne = /* @__PURE__ */ Symbol.for("v-cmt"), xn = /* @__PURE__ */ Symbol.for("v-stc"), Xt = [];
let Xe = null;
function C(e = !1) {
  Xt.push(Xe = e ? null : []);
}
function _o() {
  Xt.pop(), Xe = Xt[Xt.length - 1] || null;
}
let Tn = 1;
function es(e, t = !1) {
  Tn += e, e < 0 && Xe && t && (Xe.hasOnce = !0);
}
function ko(e) {
  return e.dynamicChildren = Tn > 0 ? Xe || Gt : null, _o(), Tn > 0 && Xe && Xe.push(e), e;
}
function E(e, t, n, s, l, i) {
  return ko(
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
  return ko(
    J(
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
function qt(e, t) {
  return e.type === t.type && e.key === t.key;
}
const wo = ({ key: e }) => e ?? null, qn = ({
  ref: e,
  ref_key: t,
  ref_for: n
}) => (typeof e == "number" && (e = "" + e), e != null ? $e(e) || /* @__PURE__ */ Ie(e) || oe(e) ? { i: Ye, r: e, k: t, f: !!n } : e : null);
function c(e, t = null, n = null, s = 0, l = null, i = e === re ? 0 : 1, o = !1, r = !1) {
  const u = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e,
    props: t,
    key: t && wo(t),
    ref: t && qn(t),
    scopeId: zi,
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
    ctx: Ye
  };
  return r ? (ts(u, n), i & 128 && e.normalize(u)) : n && (u.shapeFlag |= $e(n) ? 8 : 16), Tn > 0 && // avoid a block node from tracking itself
  !o && // has current parent block
  Xe && // presence of a patch flag indicates this node needs patching on updates.
  // component nodes also should always be patched, because even if the
  // component doesn't need to update, it needs to persist the instance on to
  // the next vnode so that it can be properly unmounted later.
  (u.patchFlag > 0 || i & 6) && // the EVENTS flag is only for hydration and if it is the only flag, the
  // vnode should not be considered dynamic due to handler caching.
  u.patchFlag !== 32 && Xe.push(u), u;
}
const J = Ma;
function Ma(e, t = null, n = null, s = 0, l = null, i = !1) {
  if ((!e || e === to) && (e = Ne), En(e)) {
    const r = Ft(
      e,
      t,
      !0
      /* mergeRef: true */
    );
    if (n && ts(r, n), Tn > 0 && !i && Xe) {
      const u = r.shapeFlag & 6 ? Xe.indexOf(e) : -1;
      u > -1 ? Xe[u] = r : Xe.push(r);
    }
    return r.patchFlag = -2, r;
  }
  if (Fa(e) && (e = e.__vccOpts), t) {
    t = Ta(t);
    let { class: r, style: u } = t;
    r && !$e(r) && (t.class = Ke(r)), ve(u) && (/* @__PURE__ */ al(u) && !te(u) && (u = Ae({}, u)), t.style = Tt(u));
  }
  const o = $e(e) ? 1 : bo(e) ? 128 : vs(e) ? 64 : ve(e) ? 4 : oe(e) ? 2 : 0;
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
function Ta(e) {
  return e ? /* @__PURE__ */ al(e) ? Ae({}, e) : co(e) ? Ae({}, e[To] || e) : e : null;
}
function Ft(e, t, n = !1, s = !1) {
  const { props: l, ref: i, patchFlag: o, children: r, transition: u } = e, g = t ? Ea(l || {}, t) : l, h = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e.type,
    props: g,
    key: g && wo(g),
    ref: t && t.ref ? (
      // #2078 in the case of <component :is="vnode" ref="extra"/>
      // if the vnode itself already has a ref, cloneVNode will need to merge
      // the refs so the single vnode can be set on multiple refs
      n && i ? te(i) ? i.concat(qn(t)) : [i, qn(t)] : qn(t)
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
    patchFlag: t && e.type !== re ? o === -1 ? 16 : o | 16 : o,
    dynamicProps: e.dynamicProps,
    dynamicChildren: e.dynamicChildren,
    appContext: e.appContext,
    dirs: e.dirs,
    transition: u,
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
  return u && s && Yt(
    h,
    u.clone(h)
  ), h;
}
function ie(e = " ", t = 0) {
  return J(ys, null, e, t);
}
function xo(e, t) {
  const n = J(xn, null, e);
  return n.staticCount = t, n;
}
function ee(e = "", t = !1) {
  return t ? (C(), mt(Ne, null, e)) : J(Ne, null, e);
}
function dt(e) {
  return e == null || typeof e == "boolean" ? J(Ne) : te(e) ? J(
    re,
    null,
    // #3666, avoid reference pollution when reusing vnode
    e.slice()
  ) : En(e) ? pt(e) : J(ys, null, String(e));
}
function pt(e) {
  return e.el === null && e.patchFlag !== -1 || e.memo ? e : Ft(e);
}
function ts(e, t) {
  let n = 0;
  const { shapeFlag: s } = e;
  if (t == null)
    t = null;
  else if (te(t))
    n = 16;
  else if (typeof t == "object")
    if (s & 65) {
      const l = t.default;
      l && (l._c && (l._d = !1), ts(e, l()), l._c && (l._d = !0));
      return;
    } else {
      n = 32;
      const l = t._;
      !l && !co(t) ? t._ctx = Ye : l === 3 && Ye && (Ye.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
    }
  else if (oe(t)) {
    if (s & 65) {
      ts(e, { default: t });
      return;
    }
    t = { default: t, _ctx: Ye }, n = 32;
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
        o && i !== o && !(te(i) && i.includes(o)) ? t[l] = i ? [].concat(i, o) : o : o == null && i == null && // mergeProps({ 'onUpdate:modelValue': undefined }) should not retain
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
const So = () => Fe || Ye;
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
        return o.then((u) => {
          An(!0);
          try {
            Dl(e, u, t);
          } finally {
            An(!1);
          }
        }).catch((u) => {
          ps(u, e, 0, void 0, !0), e.ssrRender = (g, h) => h("<!---->");
        });
      e.asyncDep = o;
    } else
      Dl(e, o);
  } else
    Mo(e);
}
function Dl(e, t, n) {
  oe(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : ve(t) && (e.setupState = Vi(t)), Mo(e);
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
const Te = (e, t) => /* @__PURE__ */ Sr(e, t, Ln);
function ss(e, t, n) {
  try {
    es(-1);
    const s = arguments.length;
    return s === 2 ? ve(t) && !te(t) ? En(t) ? J(e, null, [t]) : J(e, t) : J(e, null, t) : (s > 3 ? n = Array.prototype.slice.call(arguments, 2) : s === 3 && En(n) && (n = [n]), J(e, t, n));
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
        const u = r.firstChild;
        for (; u.firstChild; )
          r.appendChild(u.firstChild);
        r.removeChild(u);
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
  te(e) ? e.forEach((n) => n(...t)) : e && e(...t);
}, Hl = (e) => e ? te(e) ? e.some((t) => t.length > 1) : e.length > 1 : !1;
function Wa(e) {
  const t = {};
  for (const L in e)
    L in Ao || (t[L] = e[L]);
  if (e.css === !1)
    return t;
  const {
    name: n = "v",
    type: s,
    duration: l,
    enterFromClass: i = `${n}-enter-from`,
    enterActiveClass: o = `${n}-enter-active`,
    enterToClass: r = `${n}-enter-to`,
    appearFromClass: u = i,
    appearActiveClass: g = o,
    appearToClass: h = r,
    leaveFromClass: y = `${n}-leave-from`,
    leaveActiveClass: k = `${n}-leave-active`,
    leaveToClass: O = `${n}-leave-to`
  } = e, S = za(l), A = S && S[0], D = S && S[1], {
    onBeforeEnter: G,
    onEnter: j,
    onEnterCancelled: K,
    onLeave: T,
    onLeaveCancelled: q,
    onBeforeAppear: R = G,
    onAppear: B = j,
    onAppearCancelled: H = K
  } = t, I = (L, Y, ae, me) => {
    L._enterResolve = void 0, L._enterCancelled = me, Kt(L, Y ? h : r), Kt(L, Y ? g : o), ae && ae();
  }, W = (L, Y) => {
    L._leaveResolve = void 0, L._isLeaving = !1, Kt(L, y), Kt(L, O), Kt(L, k), Y && Y();
  }, F = (L) => (Y, ae) => {
    const me = L ? B : j, ne = () => {
      Y._enterResolve === ne && I(Y, L, ae);
    };
    Y._enterResolve = ne, Ut(me, [Y, ne]), Bl(() => {
      Kt(Y, L ? u : i), Y._enterResolve === ne && (Ct(Y, L ? h : r), Hl(me) || Ul(Y, s, A, ne));
    });
  };
  return Ae(t, {
    onBeforeEnter(L) {
      Ut(G, [L]), Ct(L, i), Ct(L, o);
    },
    onBeforeAppear(L) {
      Ut(R, [L]), Ct(L, u), Ct(L, g);
    },
    onEnter: F(!1),
    onAppear: F(!0),
    onLeave(L, Y) {
      L._isLeaving = !0;
      const ae = () => {
        L._leaveResolve === ae && W(L, Y);
      };
      L._leaveResolve = ae, Ct(L, y), L._enterCancelled ? (Ct(L, k), zl(L)) : (zl(L), Ct(L, k)), Bl(() => {
        L._leaveResolve === ae && (Kt(L, y), Ct(L, O), Hl(T) || Ul(L, s, D, ae));
      }), Ut(T, [L, ae]);
    },
    onEnterCancelled(L) {
      I(L, !1, void 0, !0), Ut(K, [L]);
    },
    onAppearCancelled(L) {
      I(L, !0, void 0, !0), Ut(H, [L]);
    },
    onLeaveCancelled(L) {
      W(L), Ut(q, [L]);
    }
  });
}
function za(e) {
  if (e == null)
    return null;
  if (ve(e))
    return [Es(e.enter), Es(e.leave)];
  {
    const t = Es(e);
    return [t, t];
  }
}
function Es(e) {
  return qo(e);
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
let qa = 0;
function Ul(e, t, n, s) {
  const l = e._endId = ++qa, i = () => {
    l === e._endId && s();
  };
  if (n != null)
    return setTimeout(i, n);
  const { type: o, timeout: r, propCount: u } = Ga(e, t);
  if (!o)
    return s();
  const g = o + "end";
  let h = 0;
  const y = () => {
    e.removeEventListener(g, k), i();
  }, k = (O) => {
    O.target === e && ++h >= u && y();
  };
  setTimeout(() => {
    h < u && y();
  }, r + 1), e.addEventListener(g, k);
}
function Ga(e, t) {
  const n = window.getComputedStyle(e), s = (S) => (n[S] || "").split(", "), l = s(`${Ot}Delay`), i = s(`${Ot}Duration`), o = Kl(l, i), r = s(`${cn}Delay`), u = s(`${cn}Duration`), g = Kl(r, u);
  let h = null, y = 0, k = 0;
  t === Ot ? o > 0 && (h = Ot, y = o, k = i.length) : t === cn ? g > 0 && (h = cn, y = g, k = u.length) : (y = Math.max(o, g), h = y > 0 ? o > g ? Ot : cn : null, k = h ? h === Ot ? i.length : u.length : 0);
  const O = h === Ot && /\b(?:transform|all)(?:,|$)/.test(
    s(`${Ot}Property`).toString()
  );
  return {
    type: h,
    timeout: y,
    propCount: k,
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
function zl(e) {
  return (e ? e.ownerDocument : document).body.offsetHeight;
}
function Ja(e, t, n) {
  const s = e[Pn];
  s && (t = (t ? [t, ...s] : [...s]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
}
const ls = /* @__PURE__ */ Symbol("_vod"), Lo = /* @__PURE__ */ Symbol("_vsh"), Ya = {
  // used for prop mismatch check during hydration
  name: "show",
  beforeMount(e, { value: t }, n) {
    e[ls] = Xa(e, n);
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
function Xa(e, { props: t }) {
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
  if (te(n))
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
const ql = ["Webkit", "Moz", "ms"], As = {};
function eu(e, t) {
  const n = As[t];
  if (n)
    return n;
  let s = We(t);
  if (s !== "filter" && s in e)
    return As[t] = s;
  s = us(s);
  for (let l = 0; l < ql.length; l++) {
    const i = ql[l] + s;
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
function Yl(e, t, n, s, l) {
  if (t === "innerHTML" || t === "textContent") {
    n != null && (e[t] = t === "innerHTML" ? Eo(n) : n);
    return;
  }
  const i = e.tagName;
  if (t === "value" && i !== "PROGRESS" && // custom elements may use _value internally
  !i.includes("-")) {
    const r = i === "OPTION" ? e.getAttribute("value") || "" : e.value, u = n == null ? (
      // #11647: value should be set as empty string for null and undefined,
      // but <input type="checkbox"> should be set as 'on'.
      e.type === "checkbox" ? "on" : ""
    ) : String(n);
    (r !== u || !("_value" in e)) && (e.value = u), n == null && e.removeAttribute(t), e._value = n;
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
const Xl = /* @__PURE__ */ Symbol("_vei");
function su(e, t, n, s, l = null) {
  const i = e[Xl] || (e[Xl] = {}), o = i[t];
  if (s && o)
    o.value = s;
  else {
    const [r, u] = ou(t);
    if (s) {
      const g = i[t] = uu(
        s,
        l
      );
      Rt(e, r, g, u);
    } else o && (nu(e, r, o, u), i[t] = void 0);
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
    if (te(l)) {
      const i = s.stopImmediatePropagation;
      s.stopImmediatePropagation = () => {
        i.call(s), s._stopped = !0;
      };
      const o = l.slice(), r = [s];
      for (let u = 0; u < o.length && !s._stopped; u++) {
        const g = o[u];
        g && tt(
          g,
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
  t === "class" ? Ja(e, s, o) : t === "style" ? Po(e, n, s) : os(t) ? rs(t) || su(e, t, n, s, i) : (t[0] === "." ? (t = t.slice(1), !0) : t[0] === "^" ? (t = t.slice(1), !1) : fu(e, t, s, o)) ? (Yl(e, t, s), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && Jl(e, t, s, o, i, t !== "value")) : /* #11081 force set props for possible async custom element */ e._isVueCE && // #12408 check if it's declared prop or it's async custom element
  (du(e, t) || // @ts-expect-error _def is private
  e._def.__asyncLoader && (/[A-Z]/.test(t) || !$e(s))) ? Yl(e, We(t), s, i, t) : (t === "true-value" ? e._trueValue = s : t === "false-value" && (e._falseValue = s), Jl(e, t, s, o));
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
  return te(t) ? (n) => Wn(t, n) : t;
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
    const r = (i || e.type === "number") && !/^0\d/.test(e.value) ? In(e.value) : e.value, u = t ?? "";
    if (r === u)
      return;
    const g = e.getRootNode();
    (g instanceof Document || g instanceof ShadowRoot) && g.activeElement === e && e.type !== "range" && (s && t === n || l && e.value.trim() === u) || (e.value = u);
  }
}, hu = {
  // #4096 array checkboxes need to be deep traversed
  deep: !0,
  created(e, t, n) {
    e[gt] = ln(n), Rt(e, "change", () => {
      const s = e._modelValue, l = On(e), i = e.checked, o = e[gt];
      if (te(s)) {
        const r = tl(s, l), u = r !== -1;
        if (i && !u)
          o(s.concat(l));
        else if (!i && u) {
          const g = [...s];
          g.splice(r, 1), o(g);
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
  if (te(t))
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
      const l = Array.prototype.filter.call(e.options, (u) => u.selected).map(
        (u) => n ? In(On(u)) : On(u)
      ), i = e.multiple, o = i ? At(e._modelValue) ? new Set(l) : l : l[0], r = e._pendingValue = [
        i,
        i ? te(o) ? l.slice() : l : o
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
  if (!n || te(e)) return Lt(e, t);
  if (At(e)) {
    if (e.size !== t.length) return !1;
    for (const s of t)
      if (!e.has(s)) return !1;
    return !0;
  }
  return !1;
}
function ti(e, t, n = !1) {
  const s = e.multiple, l = te(t);
  if (!(s && !l && !At(t))) {
    for (let i = 0, o = e.options.length; i < o; i++) {
      const r = e.options[i], u = On(r);
      if (s)
        if (l) {
          const g = typeof u;
          g === "string" || g === "number" ? r.selected = t.some((h) => String(h) === String(u)) : r.selected = tl(t, u) > -1;
        } else
          r.selected = t.has(u) || n && typeof u == "string" && t.has(In(u));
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
      (u) => u === r || bu[u] === r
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
const Tu = ({ size: e, strokeWidth: t = 2, absoluteStrokeWidth: n, color: s, iconNode: l, name: i, class: o, ...r }, { slots: u }) => ss(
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
  [...l.map((g) => ss(...g)), ...u.default ? [u.default()] : []]
);
const ue = (e, t) => (n, { slots: s }) => ss(
  Tu,
  {
    ...n,
    iconNode: t,
    name: e
  },
  s
);
const Eu = ue("arrow-down-wide-narrow", [
  ["path", { d: "m3 16 4 4 4-4", key: "1co6wj" }],
  ["path", { d: "M7 20V4", key: "1yoxec" }],
  ["path", { d: "M11 4h10", key: "1w87gc" }],
  ["path", { d: "M11 8h7", key: "djye34" }],
  ["path", { d: "M11 12h4", key: "q8tih4" }]
]);
const Os = ue("arrow-right", [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "m12 5 7 7-7 7", key: "xquz4c" }]
]);
const Ys = ue("arrow-up-right", [
  ["path", { d: "M7 7h10v10", key: "1tivn9" }],
  ["path", { d: "M7 17 17 7", key: "1vkiza" }]
]);
const Au = ue("building-2", [
  ["path", { d: "M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z", key: "1b4qmf" }],
  ["path", { d: "M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2", key: "i71pzd" }],
  ["path", { d: "M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2", key: "10jefs" }],
  ["path", { d: "M10 6h4", key: "1itunk" }],
  ["path", { d: "M10 10h4", key: "tcdvrf" }],
  ["path", { d: "M10 14h4", key: "kelpxr" }],
  ["path", { d: "M10 18h4", key: "1ulq68" }]
]);
const Io = ue("check", [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]);
const Xs = ue("chevron-left", [
  ["path", { d: "m15 18-6-6 6-6", key: "1wnfg3" }]
]);
const is = ue("chevron-right", [
  ["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]
]);
const li = ue("eye-off", [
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
const Ro = ue("file-box", [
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
const pl = ue("folder-open", [
  [
    "path",
    {
      d: "m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2",
      key: "usdka0"
    }
  ]
]);
const Lu = ue("folder-search", [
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
const Pu = ue("folder", [
  [
    "path",
    {
      d: "M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z",
      key: "1kt360"
    }
  ]
]);
const Ou = ue("gallery-horizontal-end", [
  ["path", { d: "M2 7v10", key: "a2pl2d" }],
  ["path", { d: "M6 5v14", key: "1kq3d7" }],
  ["rect", { width: "12", height: "18", x: "10", y: "3", rx: "2", key: "13i7bc" }]
]);
const Iu = ue("grid-3x3", [
  ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
  ["path", { d: "M3 9h18", key: "1pudct" }],
  ["path", { d: "M3 15h18", key: "5xshup" }],
  ["path", { d: "M9 3v18", key: "fh3hqa" }],
  ["path", { d: "M15 3v18", key: "14nvp0" }]
]);
const Ru = ue("image-plus", [
  ["path", { d: "M16 5h6", key: "1vod17" }],
  ["path", { d: "M19 2v6", key: "4bpg5p" }],
  ["path", { d: "M21 11.5V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7.5", key: "1ue2ih" }],
  ["path", { d: "m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21", key: "1xmnt7" }],
  ["circle", { cx: "9", cy: "9", r: "2", key: "af1f0g" }]
]);
const ju = ue("languages", [
  ["path", { d: "m5 8 6 6", key: "1wu5hv" }],
  ["path", { d: "m4 14 6-6 2-3", key: "1k1g8d" }],
  ["path", { d: "M2 5h12", key: "or177f" }],
  ["path", { d: "M7 2h1", key: "1t2jsx" }],
  ["path", { d: "m22 22-5-10-5 10", key: "don7ne" }],
  ["path", { d: "M14 18h6", key: "1m8k6r" }]
]);
const Du = ue("layers", [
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
const ii = ue("library-big", [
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
const oi = ue("loader-circle", [
  ["path", { d: "M21 12a9 9 0 1 1-6.219-8.56", key: "13zald" }]
]);
const Fu = ue("maximize-2", [
  ["path", { d: "M15 3h6v6", key: "1q9fwt" }],
  ["path", { d: "m21 3-7 7", key: "1l2asr" }],
  ["path", { d: "m3 21 7-7", key: "tjx5ai" }],
  ["path", { d: "M9 21H3v-6", key: "wtvkvv" }]
]);
const Nu = ue("minimize-2", [
  ["path", { d: "m14 10 7-7", key: "oa77jy" }],
  ["path", { d: "M20 10h-6V4", key: "mjg0md" }],
  ["path", { d: "m3 21 7-7", key: "tjx5ai" }],
  ["path", { d: "M4 14h6v6", key: "rmj7iw" }]
]);
const Vu = ue("minus", [["path", { d: "M5 12h14", key: "1ays0h" }]]);
const Hu = ue("pencil", [
  [
    "path",
    {
      d: "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",
      key: "1a8usu"
    }
  ],
  ["path", { d: "m15 5 4 4", key: "1mk7zo" }]
]);
const Is = ue("plus", [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "M12 5v14", key: "s699le" }]
]);
const Bu = ue("refresh-cw", [
  ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
  ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
  ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
  ["path", { d: "M8 16H3v5", key: "1cv678" }]
]);
const Uu = ue("rotate-ccw", [
  ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
  ["path", { d: "M3 3v5h5", key: "1xhq8a" }]
]);
const Ku = ue("scan", [
  ["path", { d: "M3 7V5a2 2 0 0 1 2-2h2", key: "aa7l1z" }],
  ["path", { d: "M17 3h2a2 2 0 0 1 2 2v2", key: "4qcy5o" }],
  ["path", { d: "M21 17v2a2 2 0 0 1-2 2h-2", key: "6vwrx8" }],
  ["path", { d: "M7 21H5a2 2 0 0 1-2-2v-2", key: "ioqczr" }]
]);
const Wu = ue("search", [
  ["path", { d: "m21 21-4.34-4.34", key: "14j7rj" }],
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }]
]);
const zu = ue("settings-2", [
  ["path", { d: "M14 17H5", key: "gfn3mx" }],
  ["path", { d: "M19 7h-9", key: "6i9tg" }],
  ["circle", { cx: "17", cy: "17", r: "3", key: "18b49y" }],
  ["circle", { cx: "7", cy: "7", r: "3", key: "dfmy0x" }]
]);
const qu = ue("sliders-horizontal", [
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
const jo = ue("square", [
  ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }]
]);
const Do = ue("terminal", [
  ["path", { d: "M12 19h8", key: "baeox8" }],
  ["path", { d: "m4 17 6-6-6-6", key: "1yngyt" }]
]);
const Gu = ue("undo-2", [
  ["path", { d: "M9 14 4 9l5-5", key: "102s5s" }],
  ["path", { d: "M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11", key: "f3b9sd" }]
]);
const Ju = ue("volume-2", [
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
const Yu = ue("volume-x", [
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
const Nt = ue("x", [
  ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
  ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
]);
const Xu = ue("zoom-in", [
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }],
  ["line", { x1: "21", x2: "16.65", y1: "21", y2: "16.65", key: "13gj7c" }],
  ["line", { x1: "11", x2: "11", y1: "8", y2: "14", key: "1vmskp" }],
  ["line", { x1: "8", x2: "14", y1: "11", y2: "11", key: "durymu" }]
]);
const Zu = ue("zoom-out", [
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
    const t = e, n = /* @__PURE__ */ U(), s = /* @__PURE__ */ U(!1), l = /* @__PURE__ */ U(""), i = /* @__PURE__ */ U(""), o = { company: "公司", circle: "社团", person: "个人", unknown: "未分类" }, r = { dlsite: "DLsite 全部作品", steam: "Steam 开发者页", itch: "itch.io", official: "官网", twitter: "X / Twitter", website: "官网", youtube: "YouTube", pixiv: "Pixiv", ci_en: "Ci-en" }, u = Te(() => o[t.firm.type || ""] || ""), g = Te(() => Object.entries(t.firm.links || {}).filter(([, A]) => /^https?:\/\//i.test(A))), h = Te(() => t.firm.logo ? "data:image/png;base64," + t.firm.logo : ""), y = Te(() => t.firm.aliases?.filter((A) => A !== t.title).join("  ·  "));
    function k() {
      const A = n.value.querySelector("form");
      A.reset(), A.elements.namedItem("desc").value = t.firm.desc || "", A.elements.namedItem("homepage").value = t.firm.homepage || "", i.value = h.value, l.value = "", n.value.showModal();
    }
    async function O(A) {
      const D = A.target.files?.[0];
      if (!D) return;
      if (D.size > 2 * 1024 * 1024) {
        l.value = "图片不能超过 2 MB";
        return;
      }
      const G = new FileReader();
      G.onload = () => {
        i.value = String(G.result), l.value = "";
      }, G.readAsDataURL(D);
    }
    async function S(A) {
      const D = new FormData(A.target), G = { desc: D.get("desc"), homepage: D.get("homepage") };
      i.value !== h.value && (G.logo = i.value.split(",")[1] || ""), s.value = !0;
      try {
        const { id: j, revision: K } = t.firm, T = await fetch("/api/studio", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: j, expected: K, patch: G }) });
        if (!T.ok) throw Error((await T.json()).error);
        location.reload();
      } catch (j) {
        l.value = String(j), s.value = !1;
      }
    }
    return (A, D) => (C(), E(re, null, [
      c("section", Qu, [
        e.background ? (C(), E("img", {
          key: 0,
          class: "firmBackdrop",
          src: e.background,
          alt: ""
        }, null, 8, ec)) : ee("", !0),
        c("div", tc, [
          h.value ? (C(), E("img", {
            key: 0,
            src: h.value,
            alt: ""
          }, null, 8, nc)) : (C(), E(re, { key: 1 }, [
            ie(N(e.title.slice(0, 1)), 1)
          ], 64))
        ]),
        c("div", null, [
          c("div", sc, [
            c("span", null, [
              D[2] || (D[2] = c("a", { href: "#/studios" }, "← 全部厂商", -1)),
              u.value ? (C(), E("span", lc, N(u.value), 1)) : ee("", !0)
            ]),
            e.firm.revision ? (C(), E("button", {
              key: 0,
              class: "editFirm",
              onClick: k
            }, [
              J(X(Hu), { size: 14 }),
              D[3] || (D[3] = ie(" 编辑资料", -1))
            ])) : ee("", !0)
          ]),
          y.value ? (C(), E("small", ic, N(y.value), 1)) : ee("", !0),
          e.firm.desc ? (C(), E("p", oc, N(e.firm.desc), 1)) : ee("", !0),
          c("div", rc, [
            /^https?:\/\//i.test(e.firm.homepage || "") ? (C(), E("a", {
              key: 0,
              href: e.firm.homepage,
              target: "_blank",
              rel: "noreferrer"
            }, [
              D[4] || (D[4] = ie("官网 ", -1)),
              J(X(Ys), { size: 14 })
            ], 8, ac)) : ee("", !0),
            (C(!0), E(re, null, Be(g.value.filter(([, G]) => G !== e.firm.homepage), ([G, j]) => (C(), E("a", {
              key: G,
              href: j,
              target: "_blank",
              rel: "noreferrer"
            }, [
              ie(N(r[G] || G) + " ", 1),
              J(X(Ys), { size: 14 })
            ], 8, uc))), 128))
          ])
        ])
      ]),
      c("dialog", {
        ref_key: "edit",
        ref: n,
        class: "firmEditor"
      }, [
        c("form", {
          onSubmit: Ge(S, ["prevent"])
        }, [
          c("div", cc, [
            c("h2", null, N(e.title), 1),
            c("button", {
              type: "button",
              "aria-label": "关闭",
              onClick: D[0] || (D[0] = (G) => n.value?.close())
            }, [
              J(X(Nt))
            ])
          ]),
          c("div", fc, [
            i.value ? (C(), E("img", {
              key: 0,
              src: i.value,
              alt: "标志预览"
            }, null, 8, dc)) : ee("", !0),
            c("label", null, [
              D[5] || (D[5] = ie("厂商标志", -1)),
              c("input", {
                type: "file",
                accept: "image/png,image/jpeg,image/webp",
                onChange: O
              }, null, 32)
            ]),
            i.value ? (C(), E("button", {
              key: 1,
              type: "button",
              onClick: D[1] || (D[1] = (G) => i.value = "")
            }, "移除")) : ee("", !0)
          ]),
          c("label", null, [
            D[6] || (D[6] = ie("厂商简介", -1)),
            c("textarea", {
              name: "desc",
              rows: "6",
              maxlength: "4000",
              value: e.firm.desc
            }, null, 8, pc)
          ]),
          c("label", null, [
            D[7] || (D[7] = ie("官网", -1)),
            c("input", {
              type: "url",
              name: "homepage",
              value: e.firm.homepage,
              placeholder: "https://"
            }, null, 8, hc)
          ]),
          c("div", vc, [
            c("output", mc, N(l.value), 1),
            c("button", {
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
    const n = e, s = /* @__PURE__ */ U(), l = /* @__PURE__ */ U(0), i = /* @__PURE__ */ U(1), o = /* @__PURE__ */ U(!1), r = /* @__PURE__ */ U(!1), u = /* @__PURE__ */ U(!1), g = /* @__PURE__ */ U("1600px"), h = /* @__PURE__ */ U(!0), y = /* @__PURE__ */ U(!1), k = /* @__PURE__ */ U(localStorage.getItem("gamevault-immersive-muted") === "true"), O = Te(() => n.items[l.value]), S = (V) => n.original && V.original || V.title, A = Te(() => {
      if (!O.value) return "";
      const V = O.value.original;
      return V && V !== S(O.value) ? V : O.value.dev || "";
    }), D = (V) => V.art || V.cover || "", G = (V) => String(V).padStart(2, "0"), j = Te(() => i.value > 0 ? "immersive-next" : "immersive-prev");
    let K, T = null, q = !1, R = 0;
    const B = globalThis;
    function H() {
      y.value || (h.value = !0, clearTimeout(K), K = setTimeout(() => {
        h.value = !1;
      }, 3200));
    }
    function I() {
      y.value = h.value, h.value = !y.value, y.value ? clearTimeout(K) : H();
    }
    function W() {
      if (k.value || document.hidden) return null;
      try {
        const V = B.__gvAudio;
        (!V || V.state === "closed") && (B.__gvAudio = new AudioContext());
        const z = B.__gvAudio;
        return z.state === "suspended" && z.resume(), z;
      } catch {
        return null;
      }
    }
    function F(V, z, ce, Oe = 0) {
      const _e = W();
      if (!_e) return;
      const w = _e.currentTime + Oe, f = _e.createOscillator(), p = _e.createGain();
      f.type = "sine", f.frequency.setValueAtTime(V, w), p.gain.setValueAtTime(1e-4, w), p.gain.exponentialRampToValueAtTime(ce, w + 0.018), p.gain.exponentialRampToValueAtTime(1e-4, w + z), f.connect(p).connect(_e.destination), f.start(w), f.stop(w + z + 0.02);
    }
    function L() {
      const V = W();
      if (!V) return;
      const z = Math.floor(V.sampleRate * 0.16), ce = V.createBuffer(1, z, V.sampleRate), Oe = ce.getChannelData(0);
      for (let _ = 0; _ < z; _++) Oe[_] = (Math.random() * 2 - 1) * (1 - _ / z);
      const _e = V.createBufferSource(), w = V.createBiquadFilter(), f = V.createGain(), p = V.currentTime;
      _e.buffer = ce, w.type = "bandpass", w.Q.value = 0.7, w.frequency.setValueAtTime(i.value > 0 ? 520 : 760, p), w.frequency.exponentialRampToValueAtTime(i.value > 0 ? 920 : 420, p + 0.15), f.gain.setValueAtTime(1e-4, p), f.gain.exponentialRampToValueAtTime(0.018, p + 0.025), f.gain.exponentialRampToValueAtTime(1e-4, p + 0.16), _e.connect(w).connect(f).connect(V.destination), _e.start(p), F(i.value > 0 ? 196 : 174, 0.13, 0.012, 0.025);
    }
    function Y() {
      k.value = !k.value, localStorage.setItem("gamevault-immersive-muted", String(k.value)), k.value || F(330, 0.16, 0.018), H();
    }
    function ae(V) {
      if (!O.value || V.getAttribute("src") !== D(O.value)) return;
      const z = V.naturalWidth / V.naturalHeight, ce = innerWidth / innerHeight;
      r.value = V.naturalWidth >= 1280 && V.naturalHeight >= 720 && z > 1.35 && z < 2.25 && Math.abs(z - ce) < 0.55, r.value || (g.value = V.naturalWidth < 1100 ? Math.round(Math.min(1080, Math.max(700, V.naturalWidth * 1.85))) + "px" : "1600px"), u.value = !1, o.value = !0;
    }
    function me(V) {
      !O.value || V.getAttribute("src") !== D(O.value) || (u.value = !0, r.value = !1, o.value = !0);
    }
    function ne(V) {
      const z = Math.min(n.items.length - 1, Math.max(0, l.value + V));
      z !== l.value && (i.value = V > 0 ? 1 : -1, o.value = !1, u.value = !1, l.value = z, L(), H());
    }
    function le(V) {
      V.button === 0 && (T = { x: V.clientX, y: V.clientY }), H();
    }
    function Q(V) {
      if (!T) return;
      const z = V.clientX - T.x, ce = V.clientY - T.y;
      q = Math.abs(z) > 55 && Math.abs(z) > Math.abs(ce), q && ne(z < 0 ? 1 : -1), T = null;
    }
    function be() {
      if (q) {
        q = !1;
        return;
      }
      I();
    }
    function fe(V) {
      const z = Math.abs(V.deltaX) > Math.abs(V.deltaY) ? V.deltaX : V.deltaY;
      Math.abs(z) < 3 || performance.now() - R < 380 || (R = performance.now(), ne(z > 0 ? 1 : -1), H());
    }
    function xe() {
      O.value && (location.hash = O.value.url);
    }
    function Se(V) {
      const z = V.key.toLowerCase();
      if (z === "h") {
        V.preventDefault(), I();
        return;
      }
      if (z === "m") {
        V.preventDefault(), Y();
        return;
      }
      if (V.key === "Enter" && !V.target.closest("button")) {
        V.preventDefault(), xe();
        return;
      }
      H();
    }
    async function Re() {
      l.value = 0, i.value = 1, o.value = !1, u.value = !1, y.value = !1, h.value = !0, s.value?.showModal(), s.value?.focus({ preventScroll: !0 }), await Zt();
      const V = s.value?.querySelector(".immersiveArt");
      V?.complete && V.naturalWidth && ae(V), H(), F(220, 0.24, 0.012), F(330, 0.28, 9e-3, 0.055);
    }
    function Me() {
      clearTimeout(K), y.value = !1, h.value = !0;
      const V = B.__gvAudio;
      V?.state === "running" && V.suspend();
    }
    return yn(() => n.items, () => {
      l.value = 0, s.value?.close();
    }), yn(l, async () => {
      await Zt(), requestAnimationFrame(() => {
        (!O.value || !D(O.value)) && (o.value = !0);
      });
    }), cl(() => {
      clearTimeout(K);
      const V = B.__gvAudio;
      V?.state === "running" && V.suspend();
    }), t({ open: Re }), (V, z) => (C(), E("dialog", {
      class: Ke(["shelf immersive", { interfaceHidden: !h.value, full: r.value, contain: !r.value }]),
      ref_key: "dialog",
      ref: s,
      tabindex: "-1",
      style: Tt({ "--contain-width": g.value }),
      "aria-label": "全屏浏览",
      onWheel: Ge(fe, ["prevent"]),
      onKeydown: [
        z[7] || (z[7] = Un(Ge((ce) => ne(-1), ["prevent"]), ["left"])),
        z[8] || (z[8] = Un(Ge((ce) => ne(1), ["prevent"]), ["right"])),
        z[9] || (z[9] = Un(Ge((ce) => ne(-e.items.length), ["prevent"]), ["home"])),
        z[10] || (z[10] = Un(Ge((ce) => ne(e.items.length), ["prevent"]), ["end"])),
        Se
      ],
      onPointermove: H,
      onPointerdown: le,
      onPointerup: Q,
      onPointercancel: z[11] || (z[11] = (ce) => /* @__PURE__ */ Ie(T) ? T.value = null : T = null),
      onClose: Me
    }, [
      O.value ? (C(), E(re, { key: 0 }, [
        c("div", {
          class: "immersiveWorld",
          onClick: be
        }, [
          J(Vl, { name: j.value }, {
            default: Us(() => [
              (C(), E("div", {
                class: "immersiveScene",
                key: O.value.url
              }, [
                D(O.value) && !u.value ? (C(), E("img", {
                  key: 0,
                  class: "immersiveHaze",
                  src: D(O.value),
                  alt: "",
                  "aria-hidden": "true"
                }, null, 8, bc)) : ee("", !0),
                D(O.value) && !u.value ? (C(), E("img", {
                  key: 1,
                  class: Ke(["immersiveArt", { loaded: o.value }]),
                  src: D(O.value),
                  alt: S(O.value),
                  draggable: "false",
                  onLoad: z[0] || (z[0] = (ce) => ae(ce.target)),
                  onError: z[1] || (z[1] = (ce) => me(ce.target))
                }, null, 42, _c)) : (C(), E("div", kc, N(S(O.value)), 1))
              ]))
            ]),
            _: 1
          }, 8, ["name"])
        ]),
        z[17] || (z[17] = c("div", {
          class: "immersiveShade",
          "aria-hidden": "true"
        }, null, -1)),
        z[18] || (z[18] = c("div", {
          class: "immersiveGrain",
          "aria-hidden": "true"
        }, null, -1)),
        c("header", {
          class: "immersiveTop chrome",
          inert: !h.value
        }, [
          c("div", xc, [
            c("button", {
              class: "soundButton",
              "aria-label": k.value ? "开启音效" : "静音",
              title: k.value ? "开启音效 · M" : "静音 · M",
              "aria-pressed": k.value,
              onClick: Ge(Y, ["stop"])
            }, [
              k.value ? (C(), mt(X(Yu), { key: 0 })) : (C(), mt(X(Ju), { key: 1 }))
            ], 8, Cc),
            c("button", {
              class: "exitImmersive",
              "aria-label": "返回收藏",
              title: "返回收藏 · Esc",
              onClick: z[2] || (z[2] = (ce) => s.value?.close())
            }, [
              z[12] || (z[12] = ie("返回收藏", -1)),
              J(X(Nt))
            ])
          ])
        ], 8, wc),
        c("button", {
          class: "edgeStep previous chrome",
          inert: !h.value,
          "aria-label": "上一部",
          disabled: !l.value,
          onClick: z[3] || (z[3] = Ge((ce) => ne(-1), ["stop"]))
        }, [
          J(X(Xs))
        ], 8, Sc),
        c("button", {
          class: "edgeStep next chrome",
          inert: !h.value,
          "aria-label": "下一部",
          disabled: l.value === e.items.length - 1,
          onClick: z[4] || (z[4] = Ge((ce) => ne(1), ["stop"]))
        }, [
          J(X(is))
        ], 8, $c),
        J(Vl, {
          name: j.value,
          mode: "out-in"
        }, {
          default: Us(() => [
            (C(), E("section", {
              class: "immersiveCaption chrome",
              key: O.value.url,
              inert: !h.value,
              "aria-live": "polite"
            }, [
              c("h1", null, N(S(O.value)), 1),
              A.value ? (C(), E("p", Tc, N(A.value), 1)) : ee("", !0),
              c("button", {
                class: "enterWork",
                onClick: xe
              }, [
                z[13] || (z[13] = c("i", null, null, -1)),
                z[14] || (z[14] = c("span", null, "查看详情", -1)),
                J(X(Ys))
              ])
            ], 8, Mc))
          ]),
          _: 1
        }, 8, ["name"]),
        c("aside", {
          class: "immersiveChapter chrome",
          inert: !h.value
        }, [
          c("div", null, [
            c("strong", null, N(G(l.value + 1)), 1),
            c("span", null, "/ " + N(G(e.items.length)), 1)
          ]),
          c("footer", null, [
            c("button", {
              "aria-label": "上一部",
              disabled: !l.value,
              onClick: z[5] || (z[5] = (ce) => ne(-1))
            }, [
              J(X(Xs))
            ], 8, Ac),
            c("button", {
              "aria-label": "下一部",
              disabled: l.value === e.items.length - 1,
              onClick: z[6] || (z[6] = (ce) => ne(1))
            }, [
              J(X(is))
            ], 8, Lc)
          ])
        ], 8, Ec),
        c("footer", {
          class: "immersiveFooter chrome",
          inert: !h.value
        }, [
          z[15] || (z[15] = c("span", { class: "gestureHint" }, "拖曳或方向键切换", -1)),
          c("div", Oc, [
            c("i", {
              style: Tt({ width: (l.value + 1) / e.items.length * 100 + "%" })
            }, null, 4)
          ]),
          z[16] || (z[16] = c("div", { class: "immersiveHints" }, [
            c("span", null, [
              c("kbd", null, "H"),
              ie("隐藏界面")
            ]),
            c("span", null, [
              c("kbd", null, "M"),
              ie("静音")
            ]),
            c("span", null, [
              c("kbd", null, "Esc"),
              ie("返回")
            ])
          ], -1))
        ], 8, Pc)
      ], 64)) : ee("", !0)
    ], 38));
  }
}), Rc = { class: "viewerTop" }, jc = { "aria-live": "polite" }, Dc = ["disabled"], Fc = { key: 1 }, Nc = ["disabled"], Vc = { class: "viewerBody" }, Hc = { key: 0 }, Bc = ["src", "alt"], Uc = ["aria-current", "onClick"], Kc = ["src", "alt"], Wc = /* @__PURE__ */ rn({
  __name: "Viewer",
  setup(e, { expose: t }) {
    const n = /* @__PURE__ */ U(), s = /* @__PURE__ */ U(), l = /* @__PURE__ */ U(), i = /* @__PURE__ */ U(), o = /* @__PURE__ */ en([]), r = /* @__PURE__ */ U(0), u = /* @__PURE__ */ U(""), g = /* @__PURE__ */ U(!1), h = Te(() => o.value[r.value]), y = /* @__PURE__ */ U(1), k = /* @__PURE__ */ U(0), O = /* @__PURE__ */ U(0);
    let S, A;
    function D() {
      y.value = 1, k.value = 0, O.value = 0, A = void 0;
    }
    function G(I, W) {
      const F = l.value, L = s.value;
      if (!F || !L) return;
      const Y = (ae, me) => Math.sign(ae) * Math.min(Math.abs(ae), Math.max(0, me / 2));
      k.value = Y(I, F.clientWidth * y.value - L.clientWidth), O.value = Y(W, F.clientHeight * y.value - L.clientHeight);
    }
    function j(I, W) {
      if (!l.value?.naturalWidth || !s.value) return;
      const F = s.value.getBoundingClientRect(), L = W ? W.clientX - F.left - F.width / 2 : 0, Y = W ? W.clientY - F.top - F.height / 2 : 0, ae = y.value;
      y.value = Math.max(1, Math.min(5, ae + I)), G(L + (k.value - L) * y.value / ae, Y + (O.value - Y) * y.value / ae);
    }
    function K(I) {
      I.button || y.value === 1 || (s.value?.setPointerCapture(I.pointerId), A = { id: I.pointerId, x: I.clientX - k.value, y: I.clientY - O.value });
    }
    function T() {
      A = void 0;
    }
    function q(I) {
      A?.id === I.pointerId && G(I.clientX - A.x, I.clientY - A.y);
    }
    async function R(I) {
      o.value.length && (r.value = (I + o.value.length) % o.value.length, D(), g.value = !1, S(r.value), await Zt(), i.value?.children[r.value]?.scrollIntoView({ block: "nearest", inline: "nearest" }));
    }
    function B(I, W, F, L) {
      u.value = I, o.value = W, S = L, R(F), n.value?.showModal();
    }
    function H(I) {
      if (I.key === "ArrowLeft") R(r.value - 1);
      else if (I.key === "ArrowRight") R(r.value + 1);
      else if (I.key === "+" || I.key === "=") j(0.5);
      else if (I.key === "-") j(-0.5);
      else if (I.key === "0") D();
      else return;
      I.preventDefault();
    }
    return t({ open: B }), (I, W) => (C(), E("dialog", {
      id: "zoom",
      ref_key: "dialog",
      ref: n,
      "aria-label": "作品画廊",
      onKeydown: Ge(H, ["stop"]),
      onClose: W[8] || (W[8] = (F) => o.value = [])
    }, [
      c("div", Rc, [
        c("strong", null, N(u.value), 1),
        c("small", jc, N(h.value?.label) + "　" + N(r.value + 1) + " / " + N(o.value.length), 1),
        c("button", {
          "aria-label": "缩小",
          disabled: y.value === 1,
          onClick: W[0] || (W[0] = (F) => j(-0.5))
        }, [
          J(X(Zu))
        ], 8, Dc),
        c("button", {
          "aria-label": "还原大小",
          title: "还原大小 (0)",
          onClick: D
        }, [
          y.value === 1 ? (C(), mt(X(Ku), { key: 0 })) : (C(), E("span", Fc, N(y.value) + "×", 1))
        ]),
        c("button", {
          "aria-label": "放大",
          disabled: y.value === 5,
          onClick: W[1] || (W[1] = (F) => j(0.5))
        }, [
          J(X(Xu))
        ], 8, Nc),
        c("button", {
          "aria-label": "关闭大图",
          autofocus: "",
          onClick: W[2] || (W[2] = (F) => n.value?.close())
        }, [
          J(X(Nt))
        ])
      ]),
      c("div", Vc, [
        o.value.length > 1 ? (C(), E("button", {
          key: 0,
          "aria-label": "上一张",
          onClick: W[3] || (W[3] = (F) => R(r.value - 1))
        }, [
          J(X(Xs))
        ])) : ee("", !0),
        c("div", {
          ref_key: "stage",
          ref: s,
          class: Ke(["stage", { magnified: y.value > 1 }]),
          onWheel: W[5] || (W[5] = Ge((F) => j(F.deltaY < 0 ? 0.5 : -0.5, F), ["prevent"])),
          onDblclick: W[6] || (W[6] = (F) => y.value === 1 ? j(1, F) : D()),
          onPointerdown: K,
          onPointermove: q,
          onLostpointercapture: T
        }, [
          g.value ? (C(), E("p", Hc, "图片无法加载")) : h.value ? (C(), E("img", {
            ref_key: "image",
            ref: l,
            key: h.value.url,
            src: h.value.url,
            alt: h.value.label,
            draggable: "false",
            style: Tt({ transform: "translate(" + k.value + "px," + O.value + "px) scale(" + y.value + ")" }),
            onError: W[4] || (W[4] = (F) => g.value = !0)
          }, null, 44, Bc)) : ee("", !0)
        ], 34),
        o.value.length > 1 ? (C(), E("button", {
          key: 1,
          "aria-label": "下一张",
          onClick: W[7] || (W[7] = (F) => R(r.value + 1))
        }, [
          J(X(is))
        ])) : ee("", !0)
      ]),
      o.value.length > 1 ? (C(), E("div", {
        key: 0,
        class: "viewerFilm",
        ref_key: "film",
        ref: i
      }, [
        (C(!0), E(re, null, Be(o.value, (F, L) => (C(), E("button", {
          key: L,
          "aria-current": r.value === L,
          onClick: (Y) => R(L)
        }, [
          c("img", {
            src: F.thumb,
            alt: F.label,
            loading: "lazy"
          }, null, 8, Kc)
        ], 8, Uc))), 128))
      ], 512)) : ee("", !0)
    ], 544));
  }
}), zc = { class: "impHead" }, qc = { key: 0 }, Gc = { key: 1 }, Jc = { key: 2 }, Yc = { key: 3 }, Xc = { key: 4 }, Zc = { key: 5 }, Qc = ["disabled"], ef = { class: "impBody" }, tf = { class: "impChoices" }, nf = { class: "impIcon" }, sf = { class: "impIcon" }, lf = { class: "impIcon" }, of = {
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
}, Nf = { class: "impFoot" }, Vf = ["disabled"], Hf = ["disabled"], Bf = ["disabled"], Uf = { class: "impProgress" }, Kf = { class: "impProgressTop" }, Wf = { class: "impBar" }, zf = { class: "impLead" }, qf = { class: "impDone" }, Gf = { class: "impDoneIcon" }, Jf = { key: 0 }, Yf = { key: 1 }, Xf = /* @__PURE__ */ rn({
  __name: "ImportFlow",
  props: {
    desktop: { type: Boolean }
  },
  setup(e, { expose: t }) {
    const n = e, s = /* @__PURE__ */ U(), l = /* @__PURE__ */ U(), i = /* @__PURE__ */ U("choose"), o = /* @__PURE__ */ U("batch"), r = /* @__PURE__ */ U(""), u = /* @__PURE__ */ U([]), g = /* @__PURE__ */ U(0), h = /* @__PURE__ */ U(""), y = /* @__PURE__ */ U(""), k = /* @__PURE__ */ U(!1), O = /* @__PURE__ */ U(0), S = /* @__PURE__ */ U(0), A = /* @__PURE__ */ U(0), D = /* @__PURE__ */ U(!1), G = /* @__PURE__ */ U(""), j = /* @__PURE__ */ U(0), K = /* @__PURE__ */ U(0), T = /* @__PURE__ */ U("");
    let q = 0;
    const R = /* @__PURE__ */ ds({ title_cn: "", title_jp: "", dev: "", release: "", genres: "", desc: "" }), B = /* @__PURE__ */ U(null), H = Te(() => u.value.filter((v) => v.state === "ready")), I = Te(() => u.value.filter((v) => v.state === "ready" && v.included)), W = Te(() => u.value.filter((v) => v.state === "ready" && v.included)), F = Te(() => W.value[j.value]), L = Te(() => u.value.filter((v) => v.state === "existing").length), Y = Te(() => u.value.filter((v) => v.state === "error").length), ae = Te(() => u.value.length ? Math.round(g.value / u.value.length * 100) : 0), me = Te(() => I.value.length ? Math.round(K.value / I.value.length * 100) : 0);
    function ne() {
      q++, i.value = "choose", o.value = "batch", r.value = "", u.value = [], g.value = 0, h.value = "", y.value = "", k.value = !1, O.value = 0, S.value = 0, A.value = 0, D.value = !1, G.value = "", j.value = 0, K.value = 0, T.value = "", p();
    }
    function le() {
      ne(), s.value?.showModal(), s.value.scrollTop = 0;
    }
    async function Q(v, m) {
      const x = await fetch("/api/import/" + v, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(m) }), P = await x.json().catch(() => ({ error: "请求失败" }));
      if (!x.ok) throw Error(P.error || "请求失败");
      return P;
    }
    const be = (v) => [...new Set(v.split(/[\n,，、]/).map((m) => m.trim()).filter(Boolean))];
    async function fe(v) {
      if (n.desktop) {
        y.value = "";
        try {
          const m = await Q("pick", { mode: v });
          if (!m.path) return;
          if (v === "root") {
            const x = await Q("scan", { folder: m.path });
            if (!x.items.length) {
              y.value = x.skipped ? "没有发现可以导入的游戏文件夹。" : "这个目录里没有子文件夹，可以改用「单个游戏」直接选择。";
              return;
            }
            o.value = "batch", r.value = x.root, u.value = x.items.map((P) => ({
              path: P.path,
              folder: P.folder,
              name: P.name,
              title_cn: P.title_cn,
              title_jp: P.title_jp,
              exe: "",
              exe_name: "",
              size_mb: 0,
              id: P.id,
              registered: P.registered,
              state: P.registered ? "existing" : "pending",
              included: !1
            }));
          } else
            o.value = "single", r.value = "", u.value = [{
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
          await xe();
        } catch (m) {
          y.value = m.message || String(m);
        }
      }
    }
    async function xe() {
      i.value = "probing", g.value = 0, h.value = "", y.value = "";
      const v = ++q, m = u.value;
      for (let x = 0; x < m.length; x++) {
        if (v !== q) return;
        const P = m[x];
        if (P.state === "existing") {
          g.value = x + 1;
          continue;
        }
        h.value = P.name || P.path;
        try {
          const Z = await Q("probe", { path: P.path });
          if (v !== q) return;
          Object.assign(P, Z), P.state = Z.registered ? "existing" : "ready", P.included = !Z.registered && (!!Z.exe || o.value === "single");
        } catch (Z) {
          if (v !== q) return;
          P.state = "error", P.error = Z.message, P.included = !1;
        }
        g.value = x + 1;
      }
      v === q && (h.value = "", o.value === "single" && m[0]?.state === "ready" ? Me() : i.value = "detected");
    }
    function Se() {
      q++, i.value = "choose", u.value = [], g.value = 0, h.value = "";
    }
    function Re(v) {
      H.value.forEach((m) => m.included = v);
    }
    function Me() {
      W.value.length && (j.value = 0, V(), T.value = "", i.value = "review");
    }
    function V() {
      const v = F.value;
      v && (R.title_cn = v.title_cn || v.name, R.title_jp = v.title_jp || "", R.dev = "", R.release = "", R.genres = "", R.desc = "", T.value = "", p());
    }
    function z() {
      if (j.value + 1 >= W.value.length) {
        i.value = "done";
        return;
      }
      j.value++, V();
    }
    function ce() {
      k.value || (S.value++, z());
    }
    function Oe() {
      const v = { title_cn: R.title_cn.trim() };
      R.title_jp.trim() && (v.title_jp = R.title_jp.trim()), R.dev.trim() && (v.dev = R.dev.trim()), R.release.trim() && (v.release = R.release.trim()), R.desc.trim() && (v.desc = R.desc.trim());
      const m = be(R.genres);
      return m.length && (v.genres = m), v;
    }
    async function _e() {
      const v = F.value;
      if (!(!v || k.value)) {
        if (!R.title_cn.trim()) {
          T.value = "请填写收藏标题";
          return;
        }
        k.value = !0, T.value = "";
        try {
          const m = await Q("confirm", {
            path: v.path,
            root: o.value === "batch" ? r.value : void 0,
            patch: Oe(),
            cover: B.value?.base64 || null
          });
          O.value++, D.value = !0, G.value = m.id, k.value = !1, z();
        } catch (m) {
          T.value = m.message || "导入失败", k.value = !1;
        }
      }
    }
    async function w() {
      const v = I.value;
      if (!v.length) return;
      i.value = "importing", K.value = 0, T.value = "", k.value = !0;
      let m = "";
      for (const x of v) {
        try {
          const P = await Q("confirm", { path: x.path, root: o.value === "batch" ? r.value : void 0, patch: {} });
          O.value++, D.value = !0, m || (m = P.id);
        } catch {
          A.value++;
        }
        K.value++;
      }
      k.value = !1, G.value = m, i.value = "done";
    }
    function f(v) {
      const m = v.target, x = m.files?.[0];
      if (!x) return;
      if (x.size > 8 * 1024 * 1024) {
        T.value = "封面请小于 8 MB", m.value = "";
        return;
      }
      if (!/^image\/(png|jpeg|webp)$/.test(x.type)) {
        T.value = "请选择 PNG、JPEG 或 WebP 图片", m.value = "";
        return;
      }
      const P = new FileReader();
      P.onerror = () => {
        T.value = "读取封面失败";
      }, P.onload = () => {
        const Z = String(P.result);
        B.value = { base64: Z.split(",")[1], url: Z, name: x.name }, T.value = "";
      }, P.readAsDataURL(x), m.value = "";
    }
    function p() {
      B.value = null, l.value && (l.value.value = "");
    }
    function _() {
      if (k.value) return;
      const v = D.value;
      ne(), D.value = v;
    }
    function $() {
      D.value ? (O.value === 1 && G.value && (location.hash = "#/game/" + encodeURIComponent(G.value)), location.reload()) : s.value?.close();
    }
    function M() {
      D.value && location.reload();
    }
    function b(v) {
      v.target !== s.value || k.value || (i.value === "choose" || i.value === "done" || i.value === "detected") && s.value?.close();
    }
    function a(v) {
      return v >= 1024 ? (v / 1024).toFixed(1) + " GB" : v.toFixed(v >= 100 ? 0 : 1) + " MB";
    }
    function d(v) {
      return v.folder || v.path;
    }
    return t({ open: le }), (v, m) => (C(), E("dialog", {
      ref_key: "dialog",
      ref: s,
      class: "importer",
      "aria-label": "导入游戏",
      onClose: M,
      onClick: b
    }, [
      c("div", zc, [
        c("div", null, [
          m[14] || (m[14] = c("h2", null, "导入游戏", -1)),
          i.value === "probing" ? (C(), E("small", qc, "识别本地目录，不会修改游戏文件")) : i.value === "detected" ? (C(), E("small", Gc, "选择要加入收藏的作品")) : i.value === "review" ? (C(), E("small", Jc, "确认作品资料，可只填标题")) : i.value === "importing" ? (C(), E("small", Yc, "正在写入收藏")) : i.value === "done" ? (C(), E("small", Xc, "导入完成")) : (C(), E("small", Zc, "目录只读，资料保存在 GameVault"))
        ]),
        c("button", {
          type: "button",
          class: "impClose",
          "aria-label": "关闭导入",
          disabled: k.value,
          onClick: m[0] || (m[0] = (x) => s.value?.close())
        }, [
          J(X(Nt))
        ], 8, Qc)
      ]),
      c("div", ef, [
        i.value === "choose" ? (C(), E(re, { key: 0 }, [
          m[18] || (m[18] = c("p", { class: "impLead" }, "选择一种方式开始。批量导入会识别目录里的游戏文件夹，再交由你逐个确认。", -1)),
          c("div", tf, [
            c("button", {
              type: "button",
              class: "impChoice primary",
              onClick: m[1] || (m[1] = (x) => fe("root"))
            }, [
              c("span", nf, [
                J(X(Lu))
              ]),
              m[15] || (m[15] = c("span", null, [
                c("strong", null, "批量导入"),
                c("small", null, "选择游戏库根目录，自动识别下面的游戏文件夹")
              ], -1)),
              J(X(Os))
            ]),
            c("button", {
              type: "button",
              class: "impChoice",
              onClick: m[2] || (m[2] = (x) => fe("folder"))
            }, [
              c("span", sf, [
                J(X(pl))
              ]),
              m[16] || (m[16] = c("span", null, [
                c("strong", null, "选择单个游戏文件夹"),
                c("small", null, "只导入这一部，自动寻找主程序")
              ], -1)),
              J(X(Os))
            ]),
            c("button", {
              type: "button",
              class: "impChoice",
              onClick: m[3] || (m[3] = (x) => fe("exe"))
            }, [
              c("span", lf, [
                J(X(Ro))
              ]),
              m[17] || (m[17] = c("span", null, [
                c("strong", null, "选择 exe 可执行文件"),
                c("small", null, "直接指定游戏主程序，使用它所在的文件夹")
              ], -1)),
              J(X(Os))
            ])
          ]),
          y.value ? (C(), E("p", of, N(y.value), 1)) : ee("", !0)
        ], 64)) : i.value === "probing" ? (C(), E(re, { key: 1 }, [
          c("div", rf, [
            c("div", af, [
              c("span", null, "正在识别" + N(o.value === "batch" ? "游戏目录" : "游戏"), 1),
              c("b", null, N(g.value) + " / " + N(u.value.length), 1)
            ]),
            c("div", uf, [
              c("i", {
                style: Tt({ width: ae.value + "%" })
              }, null, 4)
            ]),
            h.value ? (C(), E("p", cf, [
              J(X(oi), { class: "spin" }),
              c("span", null, N(h.value), 1)
            ])) : ee("", !0)
          ]),
          c("div", ff, [
            (C(!0), E(re, null, Be(u.value, (x) => (C(), E("div", {
              key: x.path,
              class: Ke(["impRow", x.state])
            }, [
              c("div", df, [
                c("strong", null, N(x.name || x.path), 1),
                c("small", null, N(x.state === "pending" ? "等待识别" : x.state === "existing" ? "已在收藏" : x.state === "error" ? "识别失败" : (x.exe_name || "未找到主程序") + (x.size_mb ? " · " + a(x.size_mb) : "")), 1)
              ]),
              x.state === "existing" ? (C(), E("span", pf, "已有")) : x.state === "error" ? (C(), E("span", hf, "失败")) : ee("", !0)
            ], 2))), 128))
          ]),
          c("div", { class: "impFoot" }, [
            c("button", {
              type: "button",
              onClick: Se
            }, "取消")
          ])
        ], 64)) : i.value === "detected" ? (C(), E(re, { key: 2 }, [
          c("div", vf, [
            c("span", null, [
              c("b", null, N(u.value.length), 1),
              m[19] || (m[19] = ie(" 个文件夹", -1))
            ]),
            c("span", null, [
              c("b", null, N(H.value.length), 1),
              m[20] || (m[20] = ie(" 部待确认", -1))
            ]),
            L.value ? (C(), E("span", mf, [
              c("b", null, N(L.value), 1),
              m[21] || (m[21] = ie(" 部已在收藏", -1))
            ])) : ee("", !0),
            Y.value ? (C(), E("span", gf, [
              c("b", null, N(Y.value), 1),
              m[22] || (m[22] = ie(" 个失败", -1))
            ])) : ee("", !0),
            o.value === "batch" && H.value.length ? (C(), E("span", yf, [
              c("button", {
                type: "button",
                onClick: m[4] || (m[4] = (x) => Re(!0))
              }, "全选"),
              c("button", {
                type: "button",
                onClick: m[5] || (m[5] = (x) => Re(!1))
              }, "全不选")
            ])) : ee("", !0)
          ]),
          c("div", bf, [
            (C(!0), E(re, null, Be(u.value, (x) => (C(), E("label", {
              key: x.path,
              class: Ke(["impRow", [x.state, { picked: x.included }]])
            }, [
              x.state === "ready" ? Je((C(), E("input", {
                key: 0,
                type: "checkbox",
                "onUpdate:modelValue": (P) => x.included = P,
                "aria-label": "选择 " + x.name
              }, null, 8, _f)), [
                [hu, x.included]
              ]) : (C(), E("span", {
                key: 1,
                class: Ke(["impBadge", { warn: x.state === "error" }])
              }, N(x.state === "existing" ? "已在收藏" : "识别失败"), 3)),
              c("div", kf, [
                c("strong", null, N(x.title_cn || x.name), 1),
                c("small", null, N(x.title_jp ? x.title_jp + " · " : "") + N(x.exe_name || (x.state === "error" ? x.error : "未找到主程序")) + N(x.size_mb ? " · " + a(x.size_mb) : ""), 1),
                c("small", wf, N(d(x)), 1)
              ])
            ], 2))), 128))
          ]),
          o.value === "single" && u.value[0]?.state === "existing" ? (C(), E("p", xf, "这部作品已经在收藏中，可以直接关闭或重新选择。")) : ee("", !0),
          c("div", Cf, [
            c("button", {
              type: "button",
              onClick: _
            }, "重新选择"),
            m[23] || (m[23] = c("span", { class: "impSpacer" }, null, -1)),
            o.value === "batch" ? (C(), E("button", {
              key: 0,
              type: "button",
              disabled: !I.value.length,
              onClick: w
            }, "全部直接导入（" + N(I.value.length) + "）", 9, Sf)) : ee("", !0),
            c("button", {
              type: "button",
              class: "accent",
              disabled: !W.value.length,
              onClick: Me
            }, "逐个确认导入（" + N(W.value.length) + "）", 9, $f)
          ])
        ], 64)) : i.value === "review" && F.value ? (C(), E(re, { key: 3 }, [
          c("div", Mf, [
            c("div", Tf, [
              m[24] || (m[24] = c("span", null, "逐个确认", -1)),
              c("b", null, N(j.value + 1) + " / " + N(W.value.length), 1)
            ]),
            c("div", Ef, [
              c("i", {
                style: Tt({ width: Math.round(j.value / W.value.length * 100) + "%" })
              }, null, 4)
            ])
          ]),
          c("div", Af, [
            c("strong", null, N(F.value.name), 1),
            c("small", null, N(d(F.value)), 1),
            c("small", null, N(F.value.exe_name ? "主程序 " + F.value.exe_name : "未找到主程序，仍可导入后在详情页关联") + N(F.value.size_mb ? " · " + a(F.value.size_mb) : ""), 1)
          ]),
          c("div", Lf, [
            c("div", Pf, [
              c("div", Of, [
                B.value ? (C(), E("img", {
                  key: 0,
                  src: B.value.url,
                  alt: "封面预览"
                }, null, 8, If)) : (C(), E(re, { key: 1 }, [
                  J(X(Ru)),
                  m[25] || (m[25] = c("span", null, "可选封面", -1))
                ], 64))
              ]),
              c("button", {
                type: "button",
                class: "impCoverBtn",
                onClick: m[6] || (m[6] = (x) => l.value?.click())
              }, N(B.value ? "更换封面" : "选择封面"), 1),
              B.value ? (C(), E("button", {
                key: 0,
                type: "button",
                class: "impClear",
                onClick: p
              }, "移除")) : ee("", !0),
              c("input", {
                ref_key: "fileInput",
                ref: l,
                class: "impFile",
                type: "file",
                accept: "image/png,image/jpeg,image/webp",
                onChange: f
              }, null, 544),
              m[26] || (m[26] = c("small", null, "PNG · JPEG · WebP，小于 8 MB", -1))
            ]),
            c("div", Rf, [
              c("label", null, [
                m[27] || (m[27] = ie("收藏标题", -1)),
                Je(c("input", {
                  "onUpdate:modelValue": m[7] || (m[7] = (x) => R.title_cn = x),
                  required: "",
                  maxlength: "200",
                  placeholder: "必填"
                }, null, 512), [
                  [ht, R.title_cn]
                ])
              ]),
              c("label", null, [
                m[28] || (m[28] = ie("原文名", -1)),
                Je(c("input", {
                  "onUpdate:modelValue": m[8] || (m[8] = (x) => R.title_jp = x),
                  maxlength: "200",
                  placeholder: "可留空，之后补充"
                }, null, 512), [
                  [ht, R.title_jp]
                ])
              ]),
              c("label", null, [
                m[29] || (m[29] = ie("开发商", -1)),
                Je(c("input", {
                  "onUpdate:modelValue": m[9] || (m[9] = (x) => R.dev = x),
                  maxlength: "200",
                  placeholder: "可留空"
                }, null, 512), [
                  [ht, R.dev]
                ])
              ]),
              c("label", null, [
                m[30] || (m[30] = ie("发售日期", -1)),
                Je(c("input", {
                  "onUpdate:modelValue": m[10] || (m[10] = (x) => R.release = x),
                  maxlength: "40",
                  placeholder: "如 2024-05-24"
                }, null, 512), [
                  [ht, R.release]
                ])
              ]),
              c("label", jf, [
                m[31] || (m[31] = ie("类型", -1)),
                Je(c("input", {
                  "onUpdate:modelValue": m[11] || (m[11] = (x) => R.genres = x),
                  maxlength: "400",
                  placeholder: "用逗号分隔，如 ADV、纯爱"
                }, null, 512), [
                  [ht, R.genres]
                ])
              ]),
              c("label", Df, [
                m[32] || (m[32] = ie("作品简介", -1)),
                Je(c("textarea", {
                  "onUpdate:modelValue": m[12] || (m[12] = (x) => R.desc = x),
                  rows: "3",
                  maxlength: "4000",
                  placeholder: "可留空，之后在详情页或交给 Agent 补充"
                }, null, 512), [
                  [ht, R.desc]
                ])
              ])
            ])
          ]),
          T.value ? (C(), E("p", Ff, N(T.value), 1)) : ee("", !0),
          c("div", Nf, [
            c("button", {
              type: "button",
              disabled: k.value,
              onClick: ce
            }, "跳过这部", 8, Vf),
            m[33] || (m[33] = c("span", { class: "impSpacer" }, null, -1)),
            c("button", {
              type: "button",
              class: "impGhost",
              disabled: k.value,
              onClick: m[13] || (m[13] = (x) => i.value = "detected")
            }, "返回列表", 8, Hf),
            c("button", {
              type: "button",
              class: "accent",
              disabled: k.value,
              onClick: _e
            }, N(k.value ? "导入中…" : "确认并导入"), 9, Bf)
          ])
        ], 64)) : i.value === "importing" ? (C(), E(re, { key: 4 }, [
          c("div", Uf, [
            c("div", Kf, [
              m[34] || (m[34] = c("span", null, "正在导入收藏", -1)),
              c("b", null, N(K.value) + " / " + N(I.value.length), 1)
            ]),
            c("div", Wf, [
              c("i", {
                style: Tt({ width: me.value + "%" })
              }, null, 4)
            ])
          ]),
          c("p", zf, [
            J(X(oi), { class: "spin" }),
            m[35] || (m[35] = ie(" 正在写入名片与资料，请稍候。", -1))
          ])
        ], 64)) : i.value === "done" ? (C(), E(re, { key: 5 }, [
          c("div", qf, [
            c("span", Gf, [
              J(X(Io))
            ]),
            c("h3", null, "已导入 " + N(O.value) + " 部作品", 1),
            S.value || A.value ? (C(), E("p", Jf, "跳过 " + N(S.value) + " 部" + N(A.value ? "，失败 " + A.value + " 部" : "") + "。其余资料可以稍后在详情页继续补充，或交给你的 Agent。", 1)) : (C(), E("p", Yf, "资料可以稍后在详情页继续补充，也可以交给你的 Agent 查询和整理。"))
          ]),
          c("div", { class: "impFoot" }, [
            c("button", {
              type: "button",
              onClick: _
            }, "继续导入"),
            m[36] || (m[36] = c("span", { class: "impSpacer" }, null, -1)),
            c("button", {
              type: "button",
              class: "accent",
              onClick: $
            }, "完成")
          ])
        ], 64)) : ee("", !0)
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
}, Cd = { class: "termComposer" }, Sd = { class: "termInput" }, $d = ["disabled"], Md = { class: "termHints" }, Td = ["disabled"], Ed = ["disabled"], Ad = /* @__PURE__ */ rn({
  __name: "Assistant",
  props: {
    desktop: { type: Boolean },
    count: {}
  },
  emits: ["configure"],
  setup(e, { expose: t, emit: n }) {
    const s = e, l = n, i = /* @__PURE__ */ U(), o = /* @__PURE__ */ U(), r = /* @__PURE__ */ U(), u = /* @__PURE__ */ U(""), g = /* @__PURE__ */ U([]), h = /* @__PURE__ */ U({ configured: !1, has_key: !1, base_url: "", model: "" }), y = /* @__PURE__ */ U(null), k = /* @__PURE__ */ U(!1), O = /* @__PURE__ */ U(!1), S = /* @__PURE__ */ U(""), A = /* @__PURE__ */ U(""), D = /* @__PURE__ */ U(!1), G = /* @__PURE__ */ U(!1), j = /* @__PURE__ */ U(0), K = /* @__PURE__ */ U([]);
    let T = 0, q = null, R = "";
    const B = ["/import", "/scan", "/missing", "/undo", "/clear", "/model", "/help"], H = localStorage.aiTerminalSession || crypto.randomUUID();
    localStorage.aiTerminalSession = H;
    try {
      y.value = JSON.parse(localStorage.aiTerminalScope || "null");
    } catch {
      y.value = null;
    }
    try {
      K.value = JSON.parse(localStorage.aiTerminalHistory || "[]");
    } catch {
      K.value = [];
    }
    T = K.value.length;
    const I = Te(() => g.value.at(-1) || null), W = Te(() => g.value.slice(j.value)), F = Te(() => !!I.value && ["queued", "running", "needs_confirmation"].includes(I.value.status)), L = Te(() => y.value ? { root: "批量根目录", folder: "游戏目录", exe: "EXE 主程序" }[y.value.kind] + " · " + y.value.path : "当前收藏");
    async function Y(b, a) {
      const d = await fetch("/api/assistant/" + b, a === void 0 ? void 0 : {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(a)
      }), v = await d.json().catch(() => ({ error: "助手服务返回无效" }));
      if (!d.ok) throw Error(v.error || "助手请求失败");
      return v;
    }
    async function ae() {
      try {
        h.value = await Y("status");
      } catch (b) {
        S.value = b.message;
      }
    }
    async function me() {
      try {
        const b = await Y("session?id=" + encodeURIComponent(H));
        g.value = b.jobs || [], j.value = Math.min(j.value, g.value.length), I.value && ["queued", "running", "needs_confirmation"].includes(I.value.status) && Q(I.value.id), await ne();
      } catch (b) {
        S.value = b.message;
      }
    }
    async function ne() {
      await Zt(), o.value?.scrollTo({ top: o.value.scrollHeight, behavior: "smooth" });
    }
    function le(b) {
      const a = g.value.findIndex((d) => d.id === b.id);
      a < 0 ? g.value.push(b) : g.value[a] = b;
    }
    async function Q(b) {
      q && clearTimeout(q), R = b;
      try {
        const a = await Y("job?id=" + encodeURIComponent(b));
        if (R !== b) return;
        le(a), await ne(), ["queued", "running", "needs_confirmation"].includes(a.status) ? q = setTimeout(() => Q(b), 600) : a.changed.length && (G.value = !0);
      } catch (a) {
        R === b && (S.value = a.message);
      }
    }
    async function be() {
      S.value = "", A.value = "", i.value?.open || i.value?.showModal(), await Promise.all([ae(), me()]), r.value?.focus();
    }
    function fe() {
      j.value = g.value.length, D.value = !1, A.value = "屏幕已清空；会话上下文仍保留。";
    }
    function xe(b) {
      const a = y.value ? `${y.value.path}（${y.value.kind}）` : "";
      return b === "/import" ? `请导入当前作用域中的作品：${a}。先识别，再按受限流程导入，最后报告资料缺口。` : b === "/scan" ? `请只读扫描并识别当前作用域：${a}，先告诉我发现了什么，不要导入。` : b === "/missing" ? "请检查当前收藏的资料、封面和关联数据缺口，给出简洁报告。" : "";
    }
    async function Se(b) {
      if (b === "/clear") {
        fe();
        return;
      }
      if (b === "/help") {
        D.value = !D.value;
        return;
      }
      if (b === "/model") {
        A.value = h.value.configured ? `当前模型：${h.value.model} · ${h.value.base_url || "默认接口"}` : "尚未配置模型，请打开模型设置。";
        return;
      }
      if (b === "/undo") {
        await ce();
        return;
      }
      if (b.startsWith("/")) {
        if (!B.includes(b)) {
          A.value = "未知命令。输入 /help 查看可用命令。";
          return;
        }
        if (["/import", "/scan"].includes(b) && !y.value) {
          A.value = "请先使用上方按钮选择目录或 EXE。";
          return;
        }
      }
      if (!h.value.configured) {
        A.value = "请先完成模型配置。";
        return;
      }
      const a = xe(b) || b;
      k.value = !0, S.value = "", A.value = "", D.value = !1;
      try {
        const d = await Y("run", { message: a, session_id: H, scope: y.value });
        await me(), await Q(d);
      } catch (d) {
        S.value = d.message;
      } finally {
        k.value = !1;
      }
    }
    async function Re() {
      const b = u.value.trim();
      !b || k.value || F.value || (K.value = [...K.value.filter((a) => a !== b), b].slice(-50), localStorage.aiTerminalHistory = JSON.stringify(K.value), T = K.value.length, u.value = "", await Se(b));
    }
    async function Me() {
      if (I.value) {
        k.value = !0, S.value = "";
        try {
          le(await Y("stop", { id: I.value.id })), A.value = "已请求停止；当前网络请求结束后生效。";
        } catch (b) {
          S.value = b.message;
        } finally {
          k.value = !1;
        }
      }
    }
    async function V() {
      if (I.value) {
        k.value = !0, S.value = "";
        try {
          const b = await Y("retry", { id: I.value.id });
          await me(), await Q(b);
        } catch (b) {
          S.value = b.message;
        } finally {
          k.value = !1;
        }
      }
    }
    async function z(b) {
      if (I.value) {
        k.value = !0, S.value = "";
        try {
          le(await Y("confirm", { id: I.value.id, approved: b })), Q(I.value.id);
        } catch (a) {
          S.value = a.message;
        } finally {
          k.value = !1;
        }
      }
    }
    async function ce() {
      const b = I.value;
      if (!(!b || !b.changed.length) && window.confirm("撤销这次任务记录的改动？编辑会逐步回退，新导入的名片会归档，不会删除游戏文件。")) {
        k.value = !0, S.value = "";
        try {
          await Y("undo", { id: b.id }), G.value = !0, await me(), A.value = "本次任务的已记录改动已撤销。";
        } catch (a) {
          S.value = a.message;
        } finally {
          k.value = !1;
        }
      }
    }
    async function Oe(b) {
      if (!(!s.desktop || F.value)) {
        S.value = "", A.value = "";
        try {
          const a = await fetch("/api/import/pick", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ mode: b }) }), d = await a.json();
          if (!a.ok) throw Error(d.error || "目录选择失败");
          if (!d.path) return;
          y.value = { path: d.path, kind: b }, localStorage.aiTerminalScope = JSON.stringify(y.value), A.value = "作用域已更新，输入 /scan 可只读识别，输入 /import 可开始导入。";
        } catch (a) {
          S.value = a.message;
        }
      }
    }
    function _e() {
      y.value = null, localStorage.removeItem("aiTerminalScope"), A.value = "作用域已切换为当前收藏。";
    }
    function w() {
      i.value?.close(), l("configure");
    }
    function f() {
      i.value?.close();
    }
    function p() {
      G.value && location.reload();
    }
    function _(b) {
      b.target === i.value && f();
    }
    function $(b) {
      if (!b.isComposing) {
        if (b.ctrlKey && b.key.toLowerCase() === "c") {
          b.preventDefault(), F.value ? Me() : u.value && (u.value = "");
          return;
        }
        if (b.ctrlKey && b.key.toLowerCase() === "l") {
          b.preventDefault(), fe();
          return;
        }
        if (b.key === "Enter" && !b.shiftKey) {
          b.preventDefault(), Re();
          return;
        }
        if (b.key === "Tab") {
          const a = B.find((d) => d.startsWith(u.value.trim()) && u.value.trim());
          a && (b.preventDefault(), u.value = a, r.value?.focus());
          return;
        }
        if (b.key === "ArrowUp" && !b.shiftKey) {
          b.preventDefault(), T = Math.max(0, T - 1), u.value = K.value[T] || "";
          return;
        }
        b.key === "ArrowDown" && !b.shiftKey && (b.preventDefault(), T = Math.min(K.value.length, T + 1), u.value = K.value[T] || "");
      }
    }
    function M(b) {
      return b == null || b === "" ? "—" : typeof b == "string" ? b : JSON.stringify(b, null, 2);
    }
    return t({ open: be }), (b, a) => (C(), E("dialog", {
      ref_key: "dialog",
      ref: i,
      class: Ke(["assistant terminalPanel", { expanded: O.value }]),
      "aria-label": "AI 收藏任务终端",
      onClose: p,
      onCancel: Ge(f, ["prevent"]),
      onClick: _
    }, [
      c("header", Zf, [
        c("div", null, [
          c("h2", null, [
            J(X(Do)),
            a[7] || (a[7] = ie("GAMEVAULT ", -1)),
            a[8] || (a[8] = c("span", null, "/ AGENT", -1))
          ]),
          a[9] || (a[9] = c("small", null, "smolagents · LiteLLM · 受限收藏工具", -1))
        ]),
        c("div", Qf, [
          c("button", {
            type: "button",
            "aria-label": O.value ? "退出全屏" : "全屏终端",
            title: O.value ? "退出全屏" : "全屏终端",
            onClick: a[0] || (a[0] = (d) => O.value = !O.value)
          }, [
            O.value ? (C(), mt(X(Nu), { key: 0 })) : (C(), mt(X(Fu), { key: 1 }))
          ], 8, ed),
          c("button", {
            type: "button",
            "aria-label": "关闭任务终端",
            title: "关闭；任务和会话会保留",
            onClick: f
          }, [
            J(X(Nt))
          ])
        ])
      ]),
      c("div", td, [
        c("span", nd, [
          a[10] || (a[10] = c("i", null, null, -1)),
          ie(N(h.value.model || "未配置模型"), 1)
        ]),
        c("span", null, N(e.count) + " 项收藏", 1),
        c("span", sd, N(h.value.runtime?.name || "agent") + " " + N(h.value.runtime?.version || ""), 1)
      ]),
      c("div", ld, [
        c("div", null, [
          a[11] || (a[11] = c("small", null, "SCOPE", -1)),
          c("span", { title: L.value }, N(L.value), 9, id)
        ]),
        c("button", {
          type: "button",
          disabled: !e.desktop || F.value,
          title: "选择单个游戏目录",
          onClick: a[1] || (a[1] = (d) => Oe("folder"))
        }, [
          J(X(pl)),
          a[12] || (a[12] = ie("选择目录", -1))
        ], 8, od),
        c("button", {
          type: "button",
          disabled: !e.desktop || F.value,
          title: "选择包含多个游戏的一级根目录",
          onClick: a[2] || (a[2] = (d) => Oe("root"))
        }, "批量根目录", 8, rd),
        c("button", {
          type: "button",
          disabled: !e.desktop || F.value,
          onClick: a[3] || (a[3] = (d) => Oe("exe"))
        }, [
          J(X(Ro)),
          a[13] || (a[13] = ie("选择 EXE", -1))
        ], 8, ad),
        y.value ? (C(), E("button", {
          key: 0,
          type: "button",
          class: "termScopeClear",
          title: "清除目录作用域",
          onClick: _e
        }, [
          J(X(Nt))
        ])) : ee("", !0)
      ]),
      c("section", {
        ref_key: "terminal",
        ref: o,
        class: "termLog",
        "aria-label": "终端任务记录",
        "aria-live": "polite"
      }, [
        a[25] || (a[25] = c("div", { class: "termBoot" }, [
          c("span", null, "GameVault collection shell"),
          c("span", null, "输入 /help 查看命令；直接输入中文也可以。")
        ], -1)),
        h.value.configured ? ee("", !0) : (C(), E("div", ud, [
          a[15] || (a[15] = c("p", null, [
            c("span", null, "!"),
            ie(" agent runtime is not configured")
          ], -1)),
          a[16] || (a[16] = c("p", null, "在设置中选好服务商、填写自己的 API Key 并选择模型后即可使用。入口不会因未配置而消失。", -1)),
          c("button", {
            type: "button",
            onClick: w
          }, [
            a[14] || (a[14] = ie("打开模型设置", -1)),
            J(X(is))
          ])
        ])),
        h.value.runtime && !h.value.runtime.available ? (C(), E("div", cd, "桌面运行时缺少 smolagents，请重新安装依赖或使用完整打包版本。")) : ee("", !0),
        (C(!0), E(re, null, Be(W.value, (d) => (C(), E(re, {
          key: d.id
        }, [
          (C(!0), E(re, null, Be(d.messages.filter((v) => v.role === "user"), (v, m) => (C(), E("div", {
            key: "u" + m,
            class: "termUser"
          }, [
            a[17] || (a[17] = c("span", null, "›", -1)),
            c("pre", null, N(v.content), 1)
          ]))), 128)),
          (C(!0), E(re, null, Be(d.steps, (v, m) => (C(), E("details", {
            key: d.id + "s" + m,
            class: Ke(["termStep", v.status])
          }, [
            c("summary", null, [
              c("span", fd, N(v.status === "success" ? "✓" : v.status === "error" ? "✗" : v.status === "waiting" ? "!" : "●"), 1),
              c("b", null, N(v.label), 1),
              c("code", null, N(v.name), 1),
              c("small", null, N(v.summary), 1)
            ]),
            c("div", dd, [
              a[18] || (a[18] = c("label", null, "ARGUMENTS", -1)),
              c("pre", null, N(M(v.arguments)), 1),
              a[19] || (a[19] = c("label", null, "RESULT", -1)),
              c("pre", null, N(M(v.result)), 1)
            ])
          ], 2))), 128)),
          d.status === "needs_confirmation" && d.confirmation ? (C(), E("div", pd, [
            a[20] || (a[20] = c("strong", null, "需要确认 [Y/n]", -1)),
            c("p", null, N(d.confirmation.summary), 1),
            c("div", null, [
              c("button", {
                type: "button",
                disabled: k.value,
                onClick: a[4] || (a[4] = (v) => z(!0))
              }, "Y / 批准", 8, hd),
              c("button", {
                type: "button",
                disabled: k.value,
                onClick: a[5] || (a[5] = (v) => z(!1))
              }, "n / 拒绝", 8, vd)
            ])
          ])) : ee("", !0),
          (C(!0), E(re, null, Be(d.messages.filter((v) => v.role === "assistant"), (v, m) => (C(), E("div", {
            key: "a" + m,
            class: "termAnswer"
          }, [
            a[21] || (a[21] = c("span", null, "✓", -1)),
            c("pre", null, N(v.content), 1)
          ]))), 128)),
          d.error ? (C(), E("p", md, "✗ " + N(d.error), 1)) : ee("", !0),
          ["completed", "error", "stopped"].includes(d.status) && (d.changed.length || d.status !== "completed") ? (C(), E("div", gd, [
            d.status !== "completed" ? (C(), E("button", {
              key: 0,
              type: "button",
              disabled: k.value,
              onClick: V
            }, [
              J(X(Uu)),
              a[22] || (a[22] = ie("重试", -1))
            ], 8, yd)) : ee("", !0),
            d.changed.length ? (C(), E("button", {
              key: 1,
              type: "button",
              disabled: k.value,
              onClick: ce
            }, [
              J(X(Gu)),
              a[23] || (a[23] = ie("撤销本次任务", -1))
            ], 8, bd)) : ee("", !0),
            d.changed.length ? (C(), E("span", _d, N(d.changed.length) + " 项变更已记录", 1)) : ee("", !0)
          ])) : ee("", !0)
        ], 64))), 128)),
        D.value ? (C(), E("div", kd, [...a[24] || (a[24] = [
          xo("<p>/import <span>导入当前目录或 EXE</span></p><p>/scan <span>只读扫描当前作用域</span></p><p>/missing <span>报告收藏缺口</span></p><p>/undo <span>撤销最近任务</span></p><p>/clear <span>清屏但保留上下文</span></p><p>/model <span>显示模型配置</span></p><p>/help <span>显示此帮助</span></p>", 7)
        ])])) : ee("", !0),
        A.value ? (C(), E("p", wd, N(A.value), 1)) : ee("", !0),
        S.value ? (C(), E("p", xd, "✗ " + N(S.value), 1)) : ee("", !0)
      ], 512),
      c("div", Cd, [
        c("div", Sd, [
          a[26] || (a[26] = c("span", null, "›", -1)),
          Je(c("textarea", {
            ref_key: "input",
            ref: r,
            "onUpdate:modelValue": a[6] || (a[6] = (d) => u.value = d),
            rows: "1",
            maxlength: "12000",
            disabled: !h.value.configured || F.value || k.value,
            "aria-label": "任务终端输入",
            placeholder: "输入任务或 / 命令…",
            onKeydown: $
          }, null, 40, $d), [
            [ht, u.value]
          ]),
          a[27] || (a[27] = c("i", { class: "termCursor" }, null, -1))
        ]),
        c("div", Md, [
          a[30] || (a[30] = c("span", null, "Enter 发送 · Shift+Enter 换行 · Ctrl+C 停止 · ↑↓ 历史 · Ctrl+L 清屏 · Tab 补全", -1)),
          F.value ? (C(), E("button", {
            key: 0,
            type: "button",
            disabled: k.value,
            onClick: Me
          }, [
            J(X(jo)),
            a[28] || (a[28] = ie("停止", -1))
          ], 8, Td)) : (C(), E("button", {
            key: 1,
            type: "button",
            disabled: !u.value.trim() || k.value || !h.value.configured,
            onClick: Re
          }, [
            a[29] || (a[29] = ie("执行", -1)),
            J(X(Io))
          ], 8, Ed))
        ]),
        a[31] || (a[31] = c("small", null, "资料会发送给所选模型。助手只限收藏相关工具，不是通用 shell；不会写游戏目录、启动程序或自动公开线索。", -1))
      ])
    ], 34));
  }
}), Fo = matchMedia("(prefers-reduced-motion: reduce)"), No = () => !Fo.matches && !document.documentElement.classList.contains("masked"), Rs = /* @__PURE__ */ new WeakMap();
function Ld(e) {
  if (!e?.naturalWidth) return "167 150 240";
  if (Rs.has(e)) return Rs.get(e);
  const t = document.createElement("canvas");
  t.width = t.height = 12;
  const n = t.getContext("2d");
  n.drawImage(e, 0, 0, 12, 12);
  const s = n.getImageData(0, 0, 12, 12).data, l = [0, 0, 0];
  let i = 0;
  for (let r = 0; r < s.length; r += 4) {
    const u = s.subarray(r, r + 3), g = Math.max(...u), h = (g - Math.min(...u)) * s[r + 3];
    g < 45 || !h || (i += h, u.forEach((y, k) => l[k] += h * y));
  }
  const o = i ? l.map((r) => Math.round(32 + r * 209 / Math.max(...l))).join(" ") : "167 150 240";
  return Rs.set(e, o), o;
}
function Pd(e) {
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
      const u = Ld(r.querySelector(":scope > img"));
      r.style.setProperty("--light", u), t.style.backgroundColor = "rgb(" + u + ")", r.classList.add("lit"), t.classList.add("lit");
    }
    cancelAnimationFrame(s), s = requestAnimationFrame(() => {
      const u = o.getBoundingClientRect(), g = (k) => Math.min(1, Math.max(0, k)), h = g((i.clientX - u.left) / u.width), y = g((i.clientY - u.top) / r.offsetHeight);
      r.style.setProperty("--tiltX", (0.5 - y) * 5 + "deg"), r.style.setProperty("--tiltY", (h - 0.5) * 6 + "deg"), r.style.setProperty("--spot", h * 100 + "% " + y * 100 + "%"), t.style.transform = "translate3d(" + (u.left + u.width / 2) + "px," + (u.top + r.offsetHeight / 2) + "px,0)";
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
  const u = l.getBoundingClientRect();
  if (r.classList.remove("landing"), u.bottom < 0 || u.top > innerHeight || !u.width || !o.width) return;
  const g = l.naturalWidth / l.naturalHeight, h = (T) => Math.min(T.width, T.height * g), y = h(u) / h(o);
  if (!Number.isFinite(y) || !y) return;
  const k = u.left + u.width / 2 - o.left - o.width / 2, O = u.top + u.height / 2 - o.top - o.height / 2;
  if (!n && !i.naturalWidth) {
    i.loading = "eager";
    const T = l.cloneNode();
    T.alt = "", T.loading = "eager", i.after(T), i.decode().then(() => T.remove(), () => T.remove());
  }
  const S = (i.naturalWidth ? i : l).cloneNode();
  S.decoding = "sync", S.className = "flyingCover", S.alt = "", S.loading = "eager", Object.assign(S.style, { position: "fixed", left: o.left + "px", top: o.top + "px", width: o.width + "px", height: o.height + "px", pointerEvents: "none", zIndex: 20, objectFit: "contain" }), (n ? document.body : t).append(S);
  const A = [{ transform: "translate(" + k + "px," + O + "px) scale(" + y + ")" }, { transform: "none" }], D = { fill: "both", duration: n ? 230 : 310, easing: "cubic-bezier(.2,.75,.25,1)" }, G = S.animate(n ? A.reverse() : A, D);
  r.classList.add("landing");
  const j = n ? l : i.parentElement;
  j.style.visibility = "hidden";
  function K() {
    dn === K && (dn = null, j.style.removeProperty("visibility"), S.remove(), r.classList.remove("landing"), window.removeEventListener("resize", K), t.removeEventListener("scroll", K), t.removeEventListener("close", K));
  }
  dn = K, window.addEventListener("resize", K), n || (t.addEventListener("scroll", K), t.addEventListener("close", K)), G.finished.then(K, K);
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
}, Ho = /* @__PURE__ */ new Set(["title_cn", "title_jp", "developers", "publishers", "release", "desc"]), ui = [...Ho], ci = Object.keys(Vo).filter((e) => !Ho.has(e)), fi = { steam: "Steam", dlsite: "DLsite", itch: "itch.io", official: "官方网站" }, di = /* @__PURE__ */ new Set(["aliases", "developers", "publishers", "genres", "langs", "platforms", "sources"]), Od = (e) => [...new Set(e.split(/\r?\n/).map((t) => t.trim()).filter(Boolean))], pi = (e) => new Promise((t, n) => {
  if (e.size > 8 * 1024 * 1024) return n(Error("封面请小于 8 MB"));
  const s = new FileReader();
  s.onerror = () => n(Error("读取封面失败")), s.onload = () => t(s.result.split(",")[1]), s.readAsDataURL(e);
});
function Id({ api: e, esc: t, series: n, meta: s, studios: l, href: i }) {
  const o = ai("editor");
  function r(u = null) {
    const g = { ...u, aliases: u?.own_aliases || [], developers: u?.developers || [u?.dev || ""], publishers: u?.publishers || [u?.publisher || ""] }, h = (T, q) => '<option value="">未指定</option>' + T.map(([R, B]) => '<option value="' + t(R) + '" ' + (R === q ? "selected" : "") + ">" + t(B) + "</option>").join(""), y = (T, q) => T === "series_id" ? '<select name="series_id">' + h(n.map((R) => [R.id, R.name || R.id]), q) + "</select>" : T === "lookup_id" ? '<select name="lookup_id">' + h(s.lookup_ids.map((R) => [R, R]), q) + "</select>" : di.has(T) || ["desc", "notes"].includes(T) ? '<textarea rows="' + (T === "desc" ? 4 : 2) + '" name="' + T + '">' + t(Array.isArray(q) ? q.join(`
`) : q) + "</textarea>" : '<input name="' + T + '" value="' + t(q) + '" ' + (T === "title_cn" ? "required" : "") + ">", k = (T) => '<div><label for="edit-' + T + '">' + Vo[T] + "</label>" + y(T, g[T]).replace(" name=", ' id="edit-' + T + '" name=') + "</div>", O = u?.assets?.cover ? "/img?id=" + encodeURIComponent(u.id) + "&f=" + encodeURIComponent(u.assets.cover) : "";
    o.innerHTML = '<form><div class="row"><h2>' + (u ? "编辑资料" : "添加作品") + '</h2><button type="button" data-close aria-label="关闭">✕</button></div><p>只填标题即可收藏，其余资料按需补充；多项请每行填一项。</p><div class="editLayout"><div class="editCover"><div class="preview"></div><label>选择封面<input type="file" name="cover" accept="image/png,image/jpeg,image/webp"></label><button type="button" hidden class="revert">取消更换</button><small>PNG · JPEG · WebP　≤ 8 MB</small></div><div class="formGrid">' + ui.map(k).join("") + '</div></div><details class="extra"><summary>更多字段</summary><div class="formGrid">' + ci.map(k).join("") + '</div><h3>商店与官网</h3><div class="formGrid">' + Object.entries(fi).map(([T, q]) => "<label>" + q + '<input type="url" name="url-' + T + '" value="' + t(u?.links?.[T]) + '"></label>').join("") + '</div></details><footer class="row"><output role="alert"></output><button class="accent">保存到收藏</button></footer></form>';
    const S = o.querySelector("form"), A = S.elements.cover, D = S.querySelector(".preview"), G = S.querySelector(".revert");
    function j(T) {
      if (D.textContent = "暂无封面", !T) return;
      const q = new Image();
      q.alt = "封面预览", q.src = T, D.replaceChildren(q);
    }
    j(O), G.onclick = () => {
      A.value = "", G.hidden = !0, S.querySelector("output").textContent = "", j(O);
    }, A.onchange = async () => {
      const T = A.files[0];
      if (!T) return G.click();
      try {
        const q = await pi(T);
        if (A.files[0] !== T) return;
        j("data:" + T.type + ";base64," + q), G.hidden = !1, S.querySelector("output").textContent = "";
      } catch (q) {
        G.click(), S.querySelector("output").textContent = q.message;
      }
    };
    const K = new FormData(S);
    S.onsubmit = async (T) => {
      T.preventDefault();
      const q = S.querySelector(".accent");
      q.disabled = !0;
      const R = new FormData(S), B = {};
      try {
        for (const F of [...ui, ...ci]) {
          const L = R.get(F).trim();
          L !== K.get(F).trim() && (B[F] = di.has(F) ? Od(L) : L);
        }
        if ("developers" in B) {
          B.dev = B.developers.join(", "), B.studio_id = null;
          const F = B.developers[0], L = l.filter((Y) => !Y.id.startsWith("name-") && F && [Y.id, Y.name_cn, Y.name_jp, ...Y.aliases || []].includes(F));
          L.length === 1 && (B.studio_id = L[0].id);
        }
        "publishers" in B && (B.publisher = B.publishers.join(", "));
        for (const F of Object.keys(fi)) {
          const L = "url-" + F;
          K.get(L) !== R.get(L) && ((B.links ??= {})[F] = R.get(L).trim());
        }
        const H = R.get("cover"), I = await e("card", {
          action: u ? "edit" : "create",
          id: u?.id,
          expected: u?.revision,
          patch: B,
          cover: H.size ? await pi(H) : null
        }), W = new URL(location.href);
        W.hash = i("game", I.id), W.href === location.href || history.replaceState(null, "", W), location.reload();
      } catch (H) {
        S.querySelector("output").textContent = H.message, q.disabled = !1;
      }
    }, o.showModal(), o.scrollTop = 0;
  }
  return ai("addCard").onclick = () => r(), r;
}
const js = new URLSearchParams(location.search).has("desktop"), Ee = (e) => document.getElementById(e), Ds = encodeURIComponent, ye = (e) => String(e ?? "").replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;"), st = (e, t) => (e || []).map(t).join(""), Rd = (e, t) => /^https?:\/\//i.test(e) ? `<a target="_blank" rel="noopener noreferrer" class="gold" href="${ye(e)}">${ye(t)} ↗</a>` : "";
async function Wt(e, t) {
  const n = await fetch("/api/" + e, t ? { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(t) } : {}), s = await n.json();
  if (!n.ok) throw Error(s.error);
  return s;
}
window.onunhandledrejection = (e) => alert(e.reason.message);
async function jd(e) {
  let [t, n, s, l, i] = await Promise.all("cards studios series groups meta".split(" ").map((w) => Wt(w)));
  const o = (w) => new Map(w.map((f) => [f.id, f])), r = o(t), u = o(n), g = (w) => w.name_cn || w.name || w.name_jp || w.title_cn || w.id, h = (w) => u.get(w.studio_id), y = (w) => h(w) ? g(h(w)) : w.dev, k = (w, f) => "#/" + w + "/" + Ds(f), O = Id({ api: Wt, esc: ye, series: s, meta: i, studios: n, href: k }), S = (w, f, p) => "/" + (p ? "thumb" : "img") + "?id=" + Ds(w.id) + "&f=" + Ds(f), A = (w, f = !0) => w?.assets?.cover ? `<img loading="lazy" decoding="async" alt="${ye(g(w))}" src="${S(w, f ? w.thumbs.cover : w.assets.cover, f)}">` : "", D = Ee("search"), G = Ee("grid"), j = Ee("detail"), K = Ee("options");
  let T = "", q = "", R = "#/", B = [], H = 0, I;
  Pd(G);
  const W = i.facets, F = n.filter((w) => !w.id.startsWith("name-")), L = { 状态: ["收藏中", "全部", "待确认"], 语言: W.langs, 平台: W.platforms, 评分: ["≥4", "≥3"], 其他: ["显示重复副本", "有 DLC", "有本地副本", "可更新", "已分组"], 类型: W.genres, 厂商: F.map((w) => w.id) };
  K.innerHTML = st(Object.entries(L), ([w, f]) => `<h3>${w}</h3>` + st(f, (p, _) => `<label><input type="${["状态", "评分"].includes(w) ? "radio" : "checkbox"}" name="${w}" value="${ye(p)}" ${w === "状态" && !_ ? "checked" : ""}>${ye(w === "厂商" ? g(u.get(p)) + " · " + u.get(p).card_count : p)}</label>`));
  const Y = [...K.querySelectorAll("input")], ae = (w) => w.normalize("NFKC").toLowerCase().replace(/\s+/g, ""), me = (w) => ae(JSON.stringify(w)).includes(ae(D.value)), ne = Y[0];
  Ee("refresh").onclick = () => location.reload();
  function le() {
    Y.forEach((w) => w.checked = w === ne), D.value = "", Ee("sort").selectedIndex = 0, Q();
  }
  function Q() {
    const w = { studios: F, series: q ? null : s, groups: l }[T], f = o({ studio: n, series: s, group: l }[T] || []).get(q);
    if (e.firm.value = T === "studio" ? f : null, e.page.value = { route: T, title: f ? g(f) : { studios: "厂商", series: "系列", groups: "分组" }[T] || "我的收藏", list: !!w, homepage: /^https?:\/\//i.test(f?.homepage) ? f.homepage : "" }, w) {
      e.items.value = w.filter((a) => me(a)).map((a) => {
        const d = a.works || a.ids;
        return {
          id: a.id,
          title: g(a),
          url: k({ studios: "studio", series: "series", groups: "group" }[T], a.id),
          count: d.length,
          color: a.color,
          homepage: /^https?:\/\//i.test(a.homepage) ? a.homepage : null,
          roles: a.roles ? "开发 " + (a.roles.developer?.length || 0) + " · 发行 " + (a.roles.publisher?.length || 0) : a.type,
          pictures: d.map((v) => r.get(v)).filter((v) => v?.assets?.cover).slice(0, 4).map((v) => S(v, v.thumbs.cover, !0))
        };
      });
      return;
    }
    const p = Y.filter((a) => a.checked && a !== Y[0]);
    e.filters.value = p.map((a) => ({ index: Y.indexOf(a), label: a.parentNode.textContent }));
    const _ = (a, d) => p.some((v) => v.name === a && v.value === d), $ = (a, d) => !p.some((v) => v.name === a) || p.some((v) => v.name === a && d?.includes(v.value));
    B = t.filter((a) => !a.archived && (!q || (f?.works || f?.ids || []).includes(a.id)) && (_("状态", "全部") || (_("状态", "待确认") ? !["verified", "ignored"].includes(a.status) : a.status !== "ignored")) && (!a.duplicate_of || _("其他", "显示重复副本")) && me([a.id, a.title_cn, a.title_jp, a.aliases, a.dev, h(a)?.aliases, y(a), a.genres, a.publisher, a.developers, a.publishers, a.notes, a.lookup, a.clues, a.links_norm]) && $("厂商", a.companies?.map((d) => d.id) || [a.studio_id]) && $("语言", a.langs) && $("平台", a.platforms_norm) && $("类型", a.genres) && (!_("其他", "有 DLC") || a.dlcs?.length) && (!_("其他", "可更新") || a.update_available) && (!_("其他", "有本地副本") || a.copies.some((d) => d.folder_ok)) && (!_("其他", "已分组") || l.some((d) => d.ids.includes(a.id))) && (a.rating || 0) >= (_("评分", "≥4") ? 4 : _("评分", "≥3") ? 3 : 0));
    const M = [null, (a, d) => d.rating - a.rating, (a, d) => String(d.release || "").localeCompare(a.release || ""), (a, d) => g(a).localeCompare(g(d), "zh"), (a, d) => String(d.updated).localeCompare(a.updated), (a, d) => d.size_mb - a.size_mb][Ee("sort").selectedIndex];
    M && B.sort(M);
    const b = (a, d = y(a)) => ({
      id: a.id,
      url: k("game", a.id),
      title: g(a),
      original: a.title_jp,
      dev: d,
      cover: a.assets?.cover ? S(a, a.thumbs.cover, !0) : null,
      art: a.assets?.cover ? S(a, a.assets.cover, !1) : null
    });
    e.collection.value = t.filter((a) => !a.archived && !a.duplicate_of && a.status !== "ignored").map((a) => b(a)), e.empty.value = !t.length, e.items.value = B.map((a) => b(a, T === "studio" ? [["developer", "开发"], ["publisher", "发行"]].filter(([d]) => f?.roles?.[d]?.includes(a.id)).map(([, d]) => d).join(" · ") : y(a)));
  }
  function be(w) {
    const f = I.assets?.shots || [];
    f.length && (H = (w + f.length) % f.length, Ee("shot").innerHTML = `<img alt="截图 ${H + 1}" src="${S(I, f[H])}">`, Ee("shotPosition").textContent = H + 1 + " / " + f.length, [...Ee("film").children].forEach((p, _) => p.classList.toggle("active", _ === H)), Ee("film").scrollLeft = Ee("film").children[H].offsetLeft - Ee("film").children[0].offsetLeft);
  }
  function fe() {
    Ee("members").innerHTML = st(l, (w) => `<label><input type="checkbox" data-group="${ye(w.id)}" ${w.ids.includes(I.id) ? "checked" : ""}>${ye(w.name)}</label>`) + '<button data-op="create">＋ 新建并加入</button>';
  }
  function xe(w, f, p) {
    const _ = w.companies?.filter(($) => $.role === f && u.has($.id)) || [];
    return _.length ? '<div class="company">' + p + "　" + st(_, ($) => $.id.startsWith("name-") ? `<span>${ye(g(u.get($.id)))}</span>` : `<a href="${k("studio", $.id)}">${u.get($.id).logo ? `<img alt="" src="data:image/png;base64,${ye(u.get($.id).logo)}">` : ""}${ye(g(u.get($.id)))}</a>`) + "</div>" : "";
  }
  function Se(w) {
    try {
      const f = new URL(w).hostname.replace(/^www[.]/, ""), [p, _, $] = f === "store.steampowered.com" ? ["Steam", '<svg viewBox="0 0 24 24" width="20" fill="none" stroke="currentColor" stroke-width="2"><circle cx="16" cy="7" r="5"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="3.5"/><path d="M1 14l7 3m0-4 3-6m0 10 6-5"/></svg>', "steam"] : f === "dlsite.com" ? ["DLsite", "DL", "dlsite"] : f.endsWith(".itch.io") ? ["itch.io", '<svg viewBox="0 0 24 24" width="18" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 8l2-5h14l2 5M4 10v10h16V10M2 8h20M8 16l1-3h6l1 3"/></svg>', "itch"] : [f, "↗", "web"];
      return /^https?:/.test(w) ? `<a class="platform ${$}" title="${ye(f)}" href="${ye(w)}" target="_blank" rel="noopener noreferrer"><b>${_}</b>${p}</a>` : "";
    } catch {
      return "";
    }
  }
  function Re(w) {
    const f = st([...new Set(Object.values(w.links_norm || {}))], Se);
    return f ? '<h3>作品出处</h3><div class="tools">' + f + "</div>" : "";
  }
  function Me(w) {
    const { assets: f, thumbs: p } = I, _ = f.cover ? 1 : 0, $ = (b, a, d) => ({ url: S(I, b), thumb: S(I, a, !0), label: d }), M = (f.shots || []).map((b, a) => $(b, p.shots[a], "截图 " + (a + 1)));
    _ && M.unshift($(f.cover, p.cover, "封面")), M.length && e.viewer.open(g(I), M, w ? 0 : H + _, (b) => {
      b >= _ && be(b - _);
    });
  }
  let V;
  function z(w) {
    const f = !j.open;
    f && (V = { y: scrollY, link: [...G.querySelectorAll(".game")].find((a) => a.hash === location.hash) });
    const p = B.indexOf(w);
    I = w;
    const _ = t.filter((a) => a !== w && (a.duplicate_of || a.id) === (w.duplicate_of || w.id)), $ = w.archived ? -1 : w.copies.findIndex((a) => a.exe_ok), M = w.series_id ? t.filter((a) => a.id !== w.id && a.series_id === w.series_id && !a.archived && !a.duplicate_of && a.status !== "ignored") : [], b = A(w, !1);
    j.innerHTML = `<div class="detailNav"><button data-close>←　返回</button>
    <span>${p >= 0 && B.length > 1 ? p + 1 + " / " + B.length : ""}</span><button id="editCard">编辑资料</button>
    ${js || w.can_undo ? `<details class="more"><summary aria-label="更多操作">•••</summary><div>
    ${js && !w.archived ? '<button id="bind">关联目录</button>' : ""}
    ${w.can_undo ? '<button data-card="undo">撤销上次修改</button>' : ""}
    </div></details>` : ""}${B.includes(w) && B.length > 1 ? '<button aria-label="上一部" data-next="-1">‹</button><button aria-label="下一部" data-next="1">›</button>' : ""}</div>
  <div class="hero ${b ? "" : "noCover"}"><div class="haze" aria-hidden="true">${b}</div>
    ${b ? '<button class="art" aria-label="放大封面">' + b + "</button>" : ""}
    <div class="identity">
    <small class="releaseMeta">${ye([w.release, w.rating != null ? "★ " + w.rating : "", w.sales != null ? "销量 " + w.sales : ""].filter(Boolean).join("　 ·　 "))}</small>
    <h1>${ye(g(w))}</h1><p>${w.title_jp !== g(w) ? ye(w.title_jp) : ""}</p>
    ${xe(w, "developer", "开发商")}${xe(w, "publisher", "发行商")}
    ${w.series_id ? `<a href="${k("series", w.series_id)}">查看系列 →</a>` : ""}
    <p>${st([...w.langs || [], ...w.genres || []], (a) => '<span class="tag">' + ye(a) + "</span>")}</p>
    <div class="tools">${$ >= 0 ? `<button class="accent" data-run="launch" data-i="${$}">▶　启动游戏</button>` : ""}
    ${w.copies.some((a) => a.folder_ok) ? `<button data-run="folder" data-i="${w.copies.findIndex((a) => a.folder_ok)}">打开目录</button>` : ""}</div>
    </div></div>
  <div class="body"><div>
  ${w.desc ? "<h3>作品简介</h3><p>" + ye(w.desc) + "</p>" : ""}
  ${w.thumbs.shots.length ? `<div class="row shotHeading"><h3>游戏画廊</h3><small id="shotPosition"></small></div><button id="shot" aria-label="放大截图"></button><div class="strip" id="film">${st(w.thumbs.shots, (a, d) => `<button data-slide="${d}"><img loading="lazy" alt="第 ${d + 1} 张" src="${S(w, a, !0)}"></button>`)}</div>` : ""}
  <p>${ye(w.notes)}</p>
  ${w.dlcs?.length ? "<h3>DLC · " + w.dlcs.length + "</h3>" : ""}
  ${st(w.dlcs, (a) => `<p>${a.local ? "本地已有" : a.local === !1 ? "本地未收录" : "未知"} · ${Rd(a.link, a.title) || ye(a.title)}</p>`)}</div>
  <div>${Re(w)}
  ${M.length ? "<h3>同系列收藏</h3>" + st(M, (a) => `<a class="sibling" href="${k("game", a.id)}">${A(a)}<span>${ye(g(a))}</span></a>`) : ""}
  <h3>我的分组</h3><div id="members"></div>
  ${w.copies.length ? `<details><summary>本地副本 · ${w.copies.length}　${ye(w.version_local)}</summary>
  <p>最新 ${ye(w.version_latest || "未知")} · ${w.update_available == null ? "更新未知" : w.update_available ? "可更新" : "无更新"}</p>
  ${st(w.copies, (a, d) => `<article><p>${ye(a.path)}<br>${ye(a.exe || "未指定主程序")} · ${ye(a.size_mb ?? "—")} MB · ${ye(a.version || "版本未知")}</p>
  <button data-run="launch" data-i="${d}" ${a.exe_ok ? "" : "disabled"}>启动</button> <button data-run="folder" data-i="${d}" ${a.folder_ok ? "" : "disabled"}>打开目录</button><p>${a.folder_ok ? a.exe_ok ? "" : "主程序不可用" : "目录不可用"}</p></article>`)}
  </details>` : ""}
  ${_.length ? "<h3>同作品其他副本</h3>" + st(_, (a) => `<a href="${k("game", a.id)}">${ye(a.id)}</a>`) : ""}
  </div></div>`, e.attachWindow(j), fe(), j.showModal(), be(0), j.scrollTop = 0, f && ri(V?.link, j);
  }
  function ce() {
    const [w = "", f = ""] = location.hash.slice(2).split("/");
    if (w === "archive") {
      location.replace("#/");
      return;
    }
    const p = decodeURIComponent(f);
    if (w === "game" && r.has(p)) {
      G.children.length || Q(), Ee("zoom").close(), z(r.get(p));
      return;
    }
    Ee("zoom").close(), j.close(), (T !== w || q !== p) && (D.value = "", Y.forEach((_) => _.checked = _ === ne), window.scrollTo(0, 0)), T = w, q = p, R = location.hash || "#/", Q();
  }
  j.onclose = () => {
    j.open || (location.hash.startsWith("#/game/") && history.replaceState(null, "", R), V && location.hash === R && (V.link?.focus({ preventScroll: !0 }), window.scrollTo(0, V.y)), V = null);
  }, j.addEventListener("click", (w) => {
    w.target.closest('a[href^="#/"]') && !w.target.closest("a").hash.startsWith("#/game/") && le();
  });
  function Oe() {
    ri(V?.link, j, !0), j.close();
  }
  j.addEventListener("cancel", (w) => {
    w.preventDefault(), Oe();
  }), document.querySelectorAll("dialog").forEach((w) => w.addEventListener("click", (f) => {
    f.target === w && (w === j ? Oe() : w.close());
  })), window.onhashchange = ce, D.oninput = Q, Ee("sort").onchange = K.onchange = Q, Ee("filter").onclick = () => Ee("sheet").showModal();
  async function _e(w) {
    l = await Wt("groups", w), j.open && fe(), Q();
  }
  document.onchange = async (w) => {
    const f = w.target;
    if (f.type === "color" && await _e({ action: "set_color", id: f.parentNode.dataset.id, color: f.value }), f.dataset.group) try {
      await _e({ action: f.checked ? "add_game" : "remove_game", id: f.dataset.group, card_id: I.id });
    } finally {
      fe();
    }
  }, document.onclick = async (w) => {
    const f = w.target.closest("button");
    if (!f) return;
    const p = f.dataset;
    if ("close" in p && (f.closest("dialog") === j ? Oe() : f.closest("dialog").close()), "reset" in p && le(), "index" in p && (Y[p.index].checked = !1, Y.some((_) => _.name === "状态" && _.checked) || (Y[0].checked = !0), Q()), p.next && location.replace(k("game", B[(B.indexOf(I) + Number(p.next) + B.length) % B.length].id)), f.id === "editCard" && O(I), f.id === "bind" && (await Wt("bind", { id: I.id })).changed && location.reload(), p.card === "undo" && (await Wt("card", { action: p.card, id: I.id, expected: I.revision }), location.reload()), (f.id === "shot" || f.classList.contains("art")) && Me(f.id !== "shot"), p.slide && be(+p.slide), !(p.run === "launch" && I.status !== "verified" && !confirm(`主程序由扫描推测，请确认路径正确且文件可信。
` + I.copies[+p.i].exe)) && (p.run && await Wt("launch", { id: I.id, index: +p.i, action: p.run }), p.op)) {
      const _ = p.op, $ = f.parentNode.dataset.id || "";
      if (_ === "delete") {
        confirm("删除这个分组？游戏和名片会保留。") && await _e({ action: _, id: $ });
        return;
      }
      const M = prompt("分组名称")?.trim();
      if (!M) return;
      await _e({ action: _, id: $, name: M }), j.open && _ === "create" && await _e({ action: "add_game", id: l.at(-1).id, card_id: I.id });
    }
  }, document.onkeydown = (w) => {
    j.open && !Ee("zoom").open && !Ee("editor").open && ["ArrowLeft", "ArrowRight"].includes(w.key) && (w.preventDefault(), be(H + (w.key === "ArrowLeft" ? -1 : 1))), !document.querySelector("dialog[open]") && (w.key === "/" && document.activeElement !== D && (w.preventDefault(), D.focus()), w.key === "Escape" && (D.value = "", Q()));
  }, ce(), js && await Wt("ready", {});
}
const Dd = {
  key: 1,
  id: "frame",
  class: "frame"
}, Fd = {
  "data-win": "minimize",
  "aria-label": "最小化"
}, Nd = {
  "data-win": "maximize",
  "aria-label": "最大化或还原"
}, Vd = {
  "data-win": "close",
  "aria-label": "关闭"
}, Hd = { "aria-label": "主导航" }, Bd = ["href", "aria-label", "title"], Ud = { class: "heading" }, Kd = { class: "titleLine" }, Wd = {
  key: 0,
  class: "count"
}, zd = { class: "search" }, qd = { class: "controls" }, Gd = {
  class: "sort",
  title: "排序"
}, Jd = ["aria-pressed"], Yd = {
  class: "accent",
  popovertarget: "addMenu",
  title: "添加与管理",
  "aria-label": "添加与管理"
}, Xd = { id: "addCard" }, Zd = { id: "refresh" }, Qd = {
  key: 0,
  class: "accent",
  "data-op": "create",
  "aria-label": "新建分组",
  title: "新建分组"
}, ep = {
  key: 1,
  id: "chips"
}, tp = ["data-index"], np = {
  key: 2,
  role: "alert"
}, sp = ["href"], lp = {
  key: 0,
  class: "strip"
}, ip = ["src"], op = ["href"], rp = ["data-id"], ap = ["value"], up = ["href", "title"], cp = { class: "box" }, fp = {
  class: "wash",
  "aria-hidden": "true"
}, dp = ["src"], pp = ["src"], hp = {
  key: 1,
  class: "placeholder"
}, vp = { class: "gameTitle" }, mp = { key: 0 }, gp = {
  key: 2,
  class: "welcome"
}, yp = {
  key: 1,
  "data-op": "create"
}, bp = {
  key: 2,
  "data-reset": ""
}, _p = { class: "row prefsHead" }, kp = ["aria-checked"], wp = ["aria-checked"], xp = { class: "aiSettings" }, Cp = ["value"], Sp = ["placeholder"], $p = ["placeholder"], Mp = { class: "aiModelRow" }, Tp = { id: "aiModelOptions" }, Ep = ["value"], Ap = ["disabled"], Lp = { key: 0 }, Pp = { class: "row" }, Op = ["disabled"], Ip = ["disabled"], Rp = ["disabled"], jp = { role: "status" }, Dp = { class: "help" }, Fp = { class: "row" }, Np = ["disabled"], Vp = { role: "status" }, Hp = ["value"], Bp = /* @__PURE__ */ rn({
  __name: "App",
  setup(e) {
    const t = /* @__PURE__ */ U(), n = /* @__PURE__ */ en(), s = /* @__PURE__ */ U(), l = /* @__PURE__ */ U(), i = /* @__PURE__ */ U(), o = /* @__PURE__ */ en({ route: "", title: "我的收藏", list: !1, homepage: "" }), r = /* @__PURE__ */ en([]), u = /* @__PURE__ */ en([]), g = /* @__PURE__ */ en([]), h = [["", "收藏", ii], ["studios", "厂商", Au], ["series", "系列", Du], ["groups", "分组", Pu]], y = { studio: "studios", group: "groups" }, k = Te(() => y[o.value.route] ?? o.value.route), O = /* @__PURE__ */ U(!1), S = /* @__PURE__ */ U(!1), A = /* @__PURE__ */ U(""), D = /* @__PURE__ */ U(), G = /* @__PURE__ */ U(!1), j = /* @__PURE__ */ U(!1), K = new URLSearchParams(location.search).has("desktop"), T = (a) => document.getElementById(a);
    async function q(a) {
      const d = await fetch("/api/window", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: a }) });
      if (!d.ok) throw Error("窗口操作失败");
      return d.json();
    }
    function R(a) {
      if (G.value) {
        const d = T("frame").cloneNode(!0);
        d.removeAttribute("id"), a.prepend(d);
      }
    }
    function B(a) {
      j.value = a, document.documentElement.classList.toggle("masked", a);
    }
    const H = /* @__PURE__ */ U(localStorage.originalTitle === "true");
    async function I() {
      const a = !H.value;
      G.value ? await q(a ? "original" : "translated") : localStorage.originalTitle = String(a), H.value = a;
    }
    const W = /* @__PURE__ */ U(localStorage.compactDisplay === "true"), F = /* @__PURE__ */ U(""), L = /* @__PURE__ */ U(""), Y = [{ id: "deepseek", label: "DeepSeek", base: "https://api.deepseek.com" }, { id: "openai", label: "OpenAI", base: "https://api.openai.com/v1" }, { id: "openrouter", label: "OpenRouter", base: "https://openrouter.ai/api/v1" }, { id: "custom", label: "自定义（OpenAI 兼容）", base: "" }], ae = /* @__PURE__ */ U(!1), me = /* @__PURE__ */ U(!1), ne = /* @__PURE__ */ U(""), le = /* @__PURE__ */ U(""), Q = /* @__PURE__ */ U("deepseek"), be = /* @__PURE__ */ U(""), fe = /* @__PURE__ */ U(""), xe = /* @__PURE__ */ U(!1), Se = /* @__PURE__ */ U(!1), Re = /* @__PURE__ */ U(!1), Me = /* @__PURE__ */ U([]);
    function V(a) {
      return Y.find((d) => d.id === a)?.base || "";
    }
    function z(a, d) {
      const v = (a || "").toLowerCase(), m = (d || "").toLowerCase();
      return v.includes("deepseek.com") ? "deepseek" : v.includes("openai.com") ? "openai" : v.includes("openrouter.ai") ? "openrouter" : m.startsWith("deepseek/") ? "deepseek" : m.startsWith("openai/") ? "openai" : m.startsWith("openrouter/") ? "openrouter" : a ? "custom" : "deepseek";
    }
    function ce() {
      ne.value = V(Q.value), Me.value = [], fe.value = "";
    }
    async function Oe() {
      try {
        const a = await fetch("/api/assistant/status");
        if (!a.ok) throw Error();
        const d = await a.json();
        ae.value = !!d.configured, me.value = !!d.has_key, ne.value = d.base_url || "", le.value = d.model || "", !ne.value && !le.value && !me.value ? (Q.value = "deepseek", ne.value = V("deepseek")) : Q.value = z(ne.value, le.value);
      } catch {
        ae.value = !1;
      }
    }
    async function _e() {
      Re.value = !0, fe.value = "正在读取模型列表…";
      try {
        const a = await fetch("/api/assistant/models", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ base_url: ne.value, api_key: be.value }) }), d = await a.json();
        if (!a.ok) throw Error(d.error || "读取模型失败");
        Me.value = Array.isArray(d.models) ? d.models : [], fe.value = Me.value.length ? `已读取 ${Me.value.length} 个模型，可在输入框中选择` : "服务商返回了空模型列表，可直接输入模型名";
      } catch (a) {
        fe.value = a.message;
      } finally {
        Re.value = !1;
      }
    }
    async function w() {
      if (!le.value.trim()) {
        fe.value = "请先选择或填写模型";
        return;
      }
      Se.value = !0, fe.value = "正在测试连接…";
      try {
        const a = await fetch("/api/assistant/test", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ base_url: ne.value, model: le.value, api_key: be.value }) }), d = await a.json();
        if (!a.ok) throw Error(d.error || "测试失败");
        fe.value = "连接成功，模型可用";
      } catch (a) {
        fe.value = a.message;
      } finally {
        Se.value = !1;
      }
    }
    async function f() {
      xe.value = !0, fe.value = "";
      try {
        const a = await fetch("/api/assistant/config", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ base_url: ne.value, model: le.value, api_key: be.value }) }), d = await a.json();
        if (!a.ok) throw Error(d.error || "保存失败");
        be.value = "", ae.value = !!d.configured, me.value = !!d.has_key, fe.value = d.configured ? "已保存，可以使用内置助手" : "已保存；填写 API Key 后可启用";
      } catch (a) {
        fe.value = a.message;
      } finally {
        xe.value = !1;
      }
    }
    async function p() {
      if (window.confirm("停用内置助手并清除本地保存的 API Key？")) {
        xe.value = !0, fe.value = "";
        try {
          const a = await fetch("/api/assistant/config", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ clear: !0 }) }), d = await a.json();
          if (!a.ok) throw Error(d.error || "停用失败");
          be.value = "", ae.value = !1, me.value = !1, Me.value = [], Q.value = "deepseek", ne.value = V("deepseek"), le.value = "", fe.value = "已停用并清除 Key";
        } catch (a) {
          fe.value = a.message;
        } finally {
          xe.value = !1;
        }
      }
    }
    async function _(a) {
      G.value ? await q(a ? "compact" : "standard") : localStorage.compactDisplay = String(a), W.value = a;
    }
    async function $() {
      L.value = "", fe.value = "", be.value = "", Me.value = [], await Oe(), D.value?.showModal(), D.value.scrollTop = 0;
      try {
        const a = await fetch("/api/mcp-config");
        if (!a.ok) throw Error();
        F.value = JSON.stringify(await a.json(), null, 2);
      } catch {
        L.value = "配置读取失败，请查看 README";
      }
    }
    async function M() {
      try {
        await navigator.clipboard.writeText(F.value), L.value = "已复制";
      } catch {
        D.value?.querySelector("textarea")?.select(), L.value = "请按 Ctrl+C 复制";
      }
    }
    async function b() {
      const a = !j.value;
      G.value ? await q(a ? "hide" : "show") : localStorage.setItem("privateDisplay", String(a)), B(a);
    }
    return ul(async () => {
      try {
        if (Oe(), K)
          try {
            const x = await q("init");
            G.value = !0, W.value = !!x.compact, H.value = !!x.original, document.documentElement.classList.add("desktop"), B(x.private);
          } catch {
            B(localStorage.privateDisplay === "true");
          }
        else B(localStorage.privateDisplay === "true");
        const a = (x) => x.target instanceof Element && !!x.target.closest(".drag");
        let d = null, v = !1;
        document.addEventListener("mousedown", (x) => {
          if (!(x.button !== 0 || !a(x))) {
            if (x.detail >= 2) {
              d = null, q("maximize");
              return;
            }
            d = { x: x.screenX, y: x.screenY }, v = !1;
          }
        }), document.addEventListener("mousemove", (x) => {
          !d || v || !(x.buttons & 1) || Math.abs(x.screenX - d.x) + Math.abs(x.screenY - d.y) < 4 || (v = !0, d = null, q("start_dragging"));
        });
        const m = () => {
          d = null, v = !1;
        };
        document.addEventListener("mouseup", m), window.addEventListener("blur", m), document.addEventListener("click", (x) => {
          const P = x.target.closest("[data-win]")?.dataset.win;
          P && q(P);
        }), await Zt(), await jd({ page: o, firm: n, items: r, collection: u, empty: O, filters: g, attachWindow: R, viewer: s.value }), S.value = !0;
      } catch (a) {
        A.value = String(a);
      }
    }), (a, d) => (C(), E(re, null, [
      J(Wc, {
        ref_key: "viewer",
        ref: s
      }, null, 512),
      J(Ad, {
        ref_key: "assistant",
        ref: i,
        desktop: X(K),
        count: u.value.length,
        onConfigure: $
      }, null, 8, ["desktop", "count"]),
      J(Xf, {
        ref_key: "importer",
        ref: l,
        desktop: X(K)
      }, null, 8, ["desktop"]),
      j.value ? ee("", !0) : (C(), mt(Ic, {
        key: 0,
        ref_key: "shelf",
        ref: t,
        items: r.value,
        original: H.value
      }, null, 8, ["items", "original"])),
      G.value ? (C(), E("div", Dd, [
        d[12] || (d[12] = c("div", { class: "drag" }, null, -1)),
        c("button", Fd, [
          J(X(Vu))
        ]),
        c("button", Nd, [
          J(X(jo))
        ]),
        c("button", Vd, [
          J(X(Nt))
        ])
      ])) : ee("", !0),
      c("nav", Hd, [
        d[15] || (d[15] = c("a", {
          class: "brand",
          href: "#/",
          "aria-label": "GameVault 首页",
          title: "GameVault"
        }, [
          c("b", null, "GV")
        ], -1)),
        d[16] || (d[16] = c("span", {
          class: "navRule",
          "aria-hidden": "true"
        }, null, -1)),
        (C(), E(re, null, Be(h, ([v, m, x]) => c("a", {
          key: v,
          href: "#/" + v,
          class: Ke({ active: k.value === v }),
          "aria-label": m,
          title: m
        }, [
          (C(), mt(Zr(x))),
          c("span", null, N(m), 1)
        ], 10, Bd)), 64)),
        c("button", {
          id: "assistant",
          "aria-label": "助手 / 任务终端",
          title: "助手 / 任务终端",
          onClick: d[0] || (d[0] = (v) => i.value?.open())
        }, [
          J(X(Do)),
          d[13] || (d[13] = c("span", null, "终端", -1))
        ]),
        c("button", {
          id: "settings",
          onClick: $,
          "aria-label": "设置",
          title: "设置"
        }, [
          J(X(zu)),
          d[14] || (d[14] = c("span", null, "设置", -1))
        ])
      ]),
      c("main", null, [
        c("header", null, [
          c("div", Ud, [
            c("div", Kd, [
              c("h1", null, N(o.value.title), 1),
              S.value ? (C(), E("span", Wd, N(String(r.value.length).padStart(2, "0")), 1)) : ee("", !0)
            ])
          ]),
          c("div", zd, [
            J(X(Wu)),
            d[17] || (d[17] = c("input", {
              type: "search",
              id: "search",
              placeholder: "搜索收藏",
              "aria-label": "搜索"
            }, null, -1)),
            d[18] || (d[18] = c("kbd", null, "/", -1))
          ]),
          Je(c("div", qd, [
            c("label", Gd, [
              J(X(Eu)),
              d[19] || (d[19] = c("select", {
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
              class: Ke({ on: g.value.length })
            }, [
              J(X(qu))
            ], 2),
            !j.value && r.value.length ? (C(), E("button", {
              key: 0,
              class: "shelfEntry",
              title: "全屏浏览",
              "aria-label": "全屏浏览",
              onClick: d[1] || (d[1] = (v) => t.value?.open())
            }, [
              J(X(Ou)),
              d[20] || (d[20] = c("span", null, "全屏", -1))
            ])) : ee("", !0),
            c("button", {
              class: "density",
              title: "紧凑排列",
              "aria-label": "紧凑排列",
              "aria-pressed": W.value,
              onClick: d[2] || (d[2] = (v) => _(!W.value))
            }, [
              J(X(Iu))
            ], 8, Jd),
            c("button", Yd, [
              J(X(Is))
            ]),
            c("div", {
              id: "addMenu",
              popover: "",
              onClick: d[4] || (d[4] = (v) => v.currentTarget.hidePopover())
            }, [
              X(K) ? (C(), E("button", {
                key: 0,
                id: "importGames",
                onClick: d[3] || (d[3] = (v) => l.value?.open())
              }, [
                J(X(pl)),
                d[21] || (d[21] = ie("导入游戏…", -1))
              ])) : ee("", !0),
              c("button", Xd, [
                J(X(Is)),
                d[22] || (d[22] = ie("添加作品", -1))
              ]),
              c("button", Zd, [
                J(X(Bu)),
                d[23] || (d[23] = ie("刷新收藏", -1))
              ])
            ])
          ], 512), [
            [Ya, !o.value.list]
          ]),
          o.value.route === "groups" ? (C(), E("button", Qd, [
            J(X(Is))
          ])) : ee("", !0)
        ]),
        n.value ? (C(), mt(yc, {
          key: n.value.id,
          firm: n.value,
          title: o.value.title,
          background: j.value ? void 0 : r.value.find((v) => v.cover)?.cover
        }, null, 8, ["firm", "title", "background"])) : ee("", !0),
        !o.value.list && g.value.length ? (C(), E("div", ep, [
          (C(!0), E(re, null, Be(g.value, (v) => (C(), E("button", {
            "data-index": v.index,
            key: v.index
          }, N(v.label) + " ×", 9, tp))), 128)),
          d[24] || (d[24] = c("button", { "data-reset": "" }, "重置", -1))
        ])) : ee("", !0),
        A.value ? (C(), E("p", np, N(A.value), 1)) : ee("", !0),
        c("section", {
          id: "grid",
          class: Ke({ list: o.value.list, compact: W.value && !o.value.list })
        }, [
          o.value.list ? (C(!0), E(re, { key: 0 }, Be(r.value, (v) => (C(), E("article", {
            key: v.id
          }, [
            c("a", {
              href: v.url
            }, [
              v.pictures?.length ? (C(), E("div", lp, [
                (C(!0), E(re, null, Be(v.pictures, (m) => (C(), E("img", {
                  src: m,
                  loading: "lazy",
                  alt: ""
                }, null, 8, ip))), 256))
              ])) : ee("", !0),
              c("h2", null, N(v.title), 1),
              c("small", null, N(v.count) + " 部作品　" + N(v.roles), 1)
            ], 8, sp),
            v.homepage ? (C(), E("a", {
              key: 0,
              href: v.homepage,
              target: "_blank",
              rel: "noreferrer",
              class: "gold"
            }, "官网 ↗", 8, op)) : ee("", !0),
            o.value.route === "groups" ? (C(), E("div", {
              key: 1,
              class: "tools",
              "data-id": v.id
            }, [
              c("input", {
                type: "color",
                "aria-label": "换色",
                value: v.color
              }, null, 8, ap),
              d[25] || (d[25] = c("button", { "data-op": "rename" }, "重命名", -1)),
              d[26] || (d[26] = c("button", { "data-op": "delete" }, "删除", -1))
            ], 8, rp)) : ee("", !0)
          ]))), 128)) : (C(!0), E(re, { key: 1 }, Be(r.value, (v, m) => (C(), E("a", {
            class: "game",
            key: v.id,
            href: v.url,
            title: j.value ? void 0 : H.value && v.original || v.title
          }, [
            c("div", cp, [
              v.cover ? (C(), E(re, { key: 0 }, [
                c("div", fp, [
                  c("img", {
                    src: v.cover,
                    alt: "",
                    loading: "lazy"
                  }, null, 8, dp)
                ]),
                c("img", {
                  src: v.cover,
                  alt: "",
                  loading: "lazy",
                  decoding: "async"
                }, null, 8, pp)
              ], 64)) : (C(), E("div", hp, N(v.title), 1)),
              j.value ? (C(), mt(X(li), {
                key: 2,
                class: "veil"
              })) : ee("", !0)
            ]),
            c("div", vp, [
              c("strong", null, N(j.value ? "藏品 " + String(m + 1).padStart(2, "0") : H.value && v.original || v.title), 1),
              c("small", null, N(String(m + 1).padStart(2, "0")), 1)
            ]),
            j.value ? ee("", !0) : (C(), E("span", mp, N(v.dev), 1))
          ], 8, up))), 128)),
          S.value && !r.value.length ? (C(), E("article", gp, [
            J(X(ii)),
            c("h2", null, N(O.value ? "收藏第一部作品" : o.value.route === "groups" ? "还没有分组" : "没有匹配的内容"), 1),
            O.value && !o.value.list ? (C(), E(re, { key: 0 }, [
              d[27] || (d[27] = c("p", null, "从本地游戏目录导入，或手动添加作品。", -1)),
              X(K) ? (C(), E("button", {
                key: 0,
                class: "accent",
                onClick: d[5] || (d[5] = (v) => l.value?.open())
              }, "导入游戏")) : ee("", !0),
              c("button", {
                class: Ke({ accent: !X(K) }),
                onClick: d[6] || (d[6] = (v) => T("addCard").click())
              }, "添加作品", 2)
            ], 64)) : o.value.route === "groups" ? (C(), E("button", yp, "新建分组")) : (C(), E("button", bp, "清空搜索和筛选"))
          ])) : ee("", !0)
        ], 2)
      ]),
      c("dialog", {
        ref_key: "settings",
        ref: D,
        class: "prefs"
      }, [
        c("div", _p, [
          d[28] || (d[28] = c("h2", null, "设置", -1)),
          c("button", {
            type: "button",
            onClick: d[7] || (d[7] = (v) => D.value?.close()),
            "aria-label": "关闭设置"
          }, [
            J(X(Nt))
          ])
        ]),
        c("section", null, [
          c("button", {
            role: "switch",
            "aria-checked": H.value,
            onClick: I
          }, [
            J(X(ju)),
            d[29] || (d[29] = ie("优先显示原名", -1)),
            d[30] || (d[30] = c("i", null, null, -1))
          ], 8, kp),
          d[33] || (d[33] = c("p", null, "收藏墙缺少原名时显示收藏标题。", -1)),
          c("button", {
            id: "privacy",
            role: "switch",
            "aria-checked": j.value,
            onClick: b
          }, [
            J(X(li)),
            d[31] || (d[31] = ie("隐蔽模式", -1)),
            d[32] || (d[32] = c("i", null, null, -1))
          ], 8, wp),
          d[34] || (d[34] = c("p", null, "隐藏收藏墙的封面和标题，详情仍可查看。", -1))
        ]),
        c("details", xp, [
          d[41] || (d[41] = c("summary", null, "内置 AI 助手（可选）", -1)),
          c("form", {
            class: "aiConfig",
            onSubmit: Ge(f, ["prevent"])
          }, [
            d[39] || (d[39] = c("p", null, "选择服务商并填入自己的 API Key，模型可以自动读取。DeepSeek、OpenAI 或其他 OpenAI 兼容接口都可以；作品资料和本地路径会发送给你选择的模型。", -1)),
            c("label", null, [
              d[35] || (d[35] = ie("服务商", -1)),
              Je(c("select", {
                "onUpdate:modelValue": d[8] || (d[8] = (v) => Q.value = v),
                onChange: ce
              }, [
                (C(), E(re, null, Be(Y, (v) => c("option", {
                  key: v.id,
                  value: v.id
                }, N(v.label), 9, Cp)), 64))
              ], 544), [
                [vu, Q.value]
              ])
            ]),
            c("label", null, [
              d[36] || (d[36] = ie("接口地址", -1)),
              Je(c("input", {
                "onUpdate:modelValue": d[9] || (d[9] = (v) => ne.value = v),
                type: "url",
                maxlength: "2048",
                placeholder: Q.value === "custom" ? "https://your-provider.example/v1" : "默认接口地址"
              }, null, 8, Sp), [
                [ht, ne.value]
              ])
            ]),
            c("label", null, [
              d[37] || (d[37] = ie("API Key", -1)),
              Je(c("input", {
                "onUpdate:modelValue": d[10] || (d[10] = (v) => be.value = v),
                type: "password",
                autocomplete: "new-password",
                maxlength: "512",
                placeholder: me.value ? "已保存（留空保持不变）" : "输入自己的 API Key"
              }, null, 8, $p), [
                [ht, be.value]
              ])
            ]),
            c("label", null, [
              d[38] || (d[38] = ie("模型 ", -1)),
              c("div", Mp, [
                Je(c("input", {
                  "onUpdate:modelValue": d[11] || (d[11] = (v) => le.value = v),
                  list: "aiModelOptions",
                  required: "",
                  maxlength: "200",
                  placeholder: "可手动输入，或点右侧读取模型列表"
                }, null, 512), [
                  [ht, le.value]
                ]),
                c("datalist", Tp, [
                  (C(!0), E(re, null, Be(Me.value, (v) => (C(), E("option", {
                    key: v.id,
                    value: v.id
                  }, N(v.name || v.id), 9, Ep))), 128))
                ]),
                c("button", {
                  type: "button",
                  disabled: Re.value || xe.value,
                  onClick: _e
                }, N(Re.value ? "读取中…" : "读取模型"), 9, Ap)
              ])
            ]),
            Me.value.length ? (C(), E("small", Lp, "已读取 " + N(Me.value.length) + " 个模型，可从列表选择；不需要手动加服务商前缀。", 1)) : ee("", !0),
            d[40] || (d[40] = c("small", null, "Key 只保存在本目录的 ai.private.json，不回显、不进入日志或发布包。", -1)),
            c("div", Pp, [
              c("button", {
                class: "accent",
                type: "submit",
                disabled: xe.value || Se.value
              }, "保存配置", 8, Op),
              c("button", {
                type: "button",
                disabled: xe.value || Se.value || !le.value.trim(),
                onClick: w
              }, N(Se.value ? "测试中…" : "测试连接"), 9, Ip),
              me.value ? (C(), E("button", {
                key: 0,
                type: "button",
                disabled: xe.value,
                onClick: p
              }, "停用并清除 Key", 8, Rp)) : ee("", !0)
            ]),
            c("small", jp, N(fe.value), 1)
          ], 32)
        ]),
        c("details", Dp, [
          d[50] || (d[50] = c("summary", null, "使用帮助 · GameVault 1.0", -1)),
          c("section", null, [
            d[45] || (d[45] = xo("<h3>导入游戏</h3><p>点击收藏页右上角的 ＋ 选择「导入游戏…」。可以批量识别游戏库根目录下的文件夹，识别完成后逐个确认并补充标题、简介和封面；也可以直接选择单个游戏文件夹或 <code>.exe</code> 主程序。导入只读取游戏目录，不会写入或移动游戏文件。</p><p>列表里没有出现的游戏，可以用「添加作品」手动收藏；已有作品可在详情页「关联目录」绑定本地副本。</p><h3>浏览与快捷键</h3><ul><li><kbd>/</kbd> 搜索，<kbd>Esc</kbd> 清空搜索或关闭当前窗口。</li><li>详情页用 <kbd>←</kbd> <kbd>→</kbd> 切换画廊截图。</li><li>全屏浏览中用方向键、滚轮或拖拽切换作品，<kbd>H</kbd> 隐藏界面，<kbd>M</kbd> 静音，<kbd>Esc</kbd> 返回收藏。</li></ul><h3>使用 AI 整理收藏</h3><p>左侧“终端”始终可见。未配置时可在终端里打开模型设置；填写 LiteLLM 模型 ID 与自己的 API Key 后，可用自然语言或 / 命令导入作品、补资料、整理分组和报告缺口。支持目录／EXE 作用域、多轮会话、停止、重试和任务撤销。助手只提供受限收藏工具，不是通用 shell。</p><p>也可以通过 MCP 把收藏交给外部 Agent。内置助手和 DSH 插件使用同一套受限写入能力，不自动公开私人资料。</p>", 8)),
            c("div", Fp, [
              c("button", {
                disabled: !F.value,
                onClick: M
              }, "复制 MCP 配置", 8, Np),
              c("small", Vp, N(L.value), 1)
            ]),
            c("details", null, [
              d[42] || (d[42] = c("summary", null, "如何连接", -1)),
              d[43] || (d[43] = c("p", null, [
                ie("安装 Python 3.11 或更新版本，在 GameVault 目录运行 "),
                c("code", null, "python -m pip install -r requirements.txt"),
                ie("。把下面的配置合并到支持 stdio 的 MCP 客户端，必要时将 python 换成解释器绝对路径。完整字段与工具约定见目录中的 AGENT.md。")
              ], -1)),
              c("textarea", {
                readonly: "",
                "aria-label": "MCP 配置",
                value: F.value,
                rows: "7"
              }, null, 8, Hp),
              d[44] || (d[44] = c("p", null, "只连接可信客户端。Agent 能读取和修改名片，资料可能发送给你选择的模型。", -1))
            ]),
            d[46] || (d[46] = c("h3", null, "备份与迁移", -1)),
            d[47] || (d[47] = c("p", null, "关闭应用和 Agent 后，复制整个 GameVault 文件夹即可保留名片、封面和分组。游戏本体和存档不在这里，需要单独备份。", -1)),
            d[48] || (d[48] = c("h3", null, "常见问题", -1)),
            d[49] || (d[49] = c("ul", null, [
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
wu(Bp).mount("#app");
