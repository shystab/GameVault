// @__NO_SIDE_EFFECTS__
function il(e) {
  const t = /* @__PURE__ */ Object.create(null);
  for (const n of e.split(",")) t[n] = 1;
  return (n) => n in t;
}
const $e = {}, tn = [], St = () => {
}, bi = () => !1, ps = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // uppercase letter
(e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), hs = (e) => e.startsWith("onUpdate:"), Re = Object.assign, ol = (e, t) => {
  const n = e.indexOf(t);
  n > -1 && e.splice(n, 1);
}, Go = Object.prototype.hasOwnProperty, _e = (e, t) => Go.call(e, t), re = Array.isArray, qt = (e) => pn(e) === "[object Map]", Ft = (e) => pn(e) === "[object Set]", xl = (e) => pn(e) === "[object Date]", pe = (e) => typeof e == "function", Ae = (e) => typeof e == "string", Mt = (e) => typeof e == "symbol", xe = (e) => e !== null && typeof e == "object", _i = (e) => (xe(e) || pe(e)) && pe(e.then) && pe(e.catch), wi = Object.prototype.toString, pn = (e) => wi.call(e), Jo = (e) => pn(e).slice(8, -1), ki = (e) => pn(e) === "[object Object]", rl = (e) => Ae(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, kn = /* @__PURE__ */ il(
  // the leading comma is intentional so empty string "" is also included
  ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
), Yo = 1e4, vs = (e) => {
  let t = /* @__PURE__ */ Object.create(null), n = 0;
  return ((s) => {
    const l = t[s];
    return l !== void 0 ? l : (++n > Yo && (t = /* @__PURE__ */ Object.create(null), n = 1), t[s] = e(s));
  });
}, Xo = /-\w/g, et = /* @__PURE__ */ vs((e) => e.replace(Xo, (t) => t.slice(1).toUpperCase())), Zo = /\B([A-Z])/g, Gt = /* @__PURE__ */ vs(
  (e) => e.replace(Zo, "-$1").toLowerCase()
), ms = /* @__PURE__ */ vs((e) => e.charAt(0).toUpperCase() + e.slice(1)), Ms = /* @__PURE__ */ vs((e) => e ? `on${ms(e)}` : ""), kt = (e, t) => !Object.is(e, t), Zn = (e, ...t) => {
  for (let n = 0; n < e.length; n++)
    e[n](...t);
}, xi = (e, t, n, s = !1) => {
  Object.defineProperty(e, t, {
    configurable: !0,
    enumerable: !1,
    writable: s,
    value: n
  });
}, Vn = (e) => {
  const t = parseFloat(e);
  return isNaN(t) ? e : t;
}, Qo = (e) => {
  const t = Ae(e) ? Number(e) : NaN;
  return isNaN(t) ? e : t;
};
let Cl;
const gs = () => Cl || (Cl = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {});
function $t(e) {
  if (re(e)) {
    const t = {};
    for (let n = 0; n < e.length; n++) {
      const s = e[n], l = Ae(s) ? sr(s) : $t(s);
      if (l)
        for (const i in l)
          t[i] = l[i];
    }
    return t;
  } else if (Ae(e) || xe(e))
    return e;
}
const er = /;(?![^(]*\))/g, tr = /:([^]+)/, nr = /"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;
function sr(e) {
  const t = {};
  return e.replace(nr, (n) => n.startsWith("/*") ? "" : n).split(er).forEach((n) => {
    if (n) {
      const s = n.split(tr);
      s.length > 1 && (t[s[0].trim()] = s[1].trim());
    }
  }), t;
}
function We(e) {
  let t = "";
  if (Ae(e))
    t = e;
  else if (re(e))
    for (let n = 0; n < e.length; n++) {
      const s = We(e[n]);
      s && (t += s + " ");
    }
  else if (xe(e))
    for (const n in e)
      e[n] && (t += n + " ");
  return t.trim();
}
const lr = "itemscope,allowfullscreen,disablepictureinpicture,disableremoteplayback,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly", ir = /* @__PURE__ */ il(lr);
function Ci(e) {
  return !!e || e === "";
}
function or(e, t, n) {
  if (e.length !== t.length) return !1;
  let s = !0;
  for (let l = 0; s && l < e.length; l++)
    s = Nt(e[l], t[l], n);
  return s;
}
function Sl(e, t, n) {
  if (e.size !== t.size) return !1;
  const s = Array.from(t), l = new Uint8Array(s.length);
  for (const i of e) {
    let o = -1;
    for (let r = 0; r < s.length; r++)
      if (!l[r] && Nt(i, s[r], n)) {
        o = r;
        break;
      }
    if (o < 0) return !1;
    l[o] = 1;
  }
  return !0;
}
function rr(e, t, n) {
  let s = qt(e), l = qt(t);
  if (s || l || (s = Ft(e), l = Ft(t), s || l))
    return s && l ? Sl(e, t, n) : !1;
  const i = Object.keys(e).length, o = Object.keys(t).length;
  if (i !== o)
    return !1;
  for (const r in e) {
    const u = _e(e, r), g = _e(t, r);
    if (u && !g || !u && g || !Nt(e[r], t[r], n))
      return !1;
  }
  return Ml(e) === Ml(t);
}
function $l(e, t, n, s) {
  n || (n = [/* @__PURE__ */ new Map(), /* @__PURE__ */ new Map()]);
  const [l, i] = n;
  if (l.has(e) || i.has(t))
    return l.get(e) === t && i.get(t) === e;
  l.set(e, t), i.set(t, e);
  const o = s(e, t, n);
  return l.delete(e), i.delete(t), o;
}
function Nt(e, t, n) {
  if (e === t) return !0;
  let s = xl(e), l = xl(t);
  return s || l ? s && l ? e.getTime() === t.getTime() : !1 : (s = Mt(e), l = Mt(t), s || l ? e === t : (s = re(e), l = re(t), s || l ? s && l ? $l(e, t, n, or) : !1 : (s = xe(e), l = xe(t), s || l ? !s || !l ? !1 : $l(e, t, n, rr) : String(e) === String(t))));
}
function al(e, t) {
  return e.findIndex((n) => Nt(n, t));
}
function Ml(e) {
  return Object.getPrototypeOf(e) === null && e[Symbol.toPrimitive] == null && typeof e.toString != "function" && typeof e.valueOf != "function" ? pn(e) : String(e);
}
const Si = (e) => !!(e && e.__v_isRef === !0), B = (e) => Ae(e) ? e : e == null ? "" : re(e) || xe(e) && (e.toString === wi || !pe(e.toString)) ? Si(e) ? B(e.value) : JSON.stringify(e, $i, 2) : String(e), $i = (e, t) => Si(t) ? $i(e, t.value) : qt(t) ? {
  [`Map(${t.size})`]: [...t.entries()].reduce(
    (n, [s, l], i) => (n[Es(s, i) + " =>"] = l, n),
    {}
  )
} : Ft(t) ? {
  [`Set(${t.size})`]: [...t.values()].map((n) => Es(n))
} : Mt(t) ? Es(t) : xe(t) && !re(t) && !ki(t) ? String(t) : t, Es = (e, t = "") => {
  var n;
  return (
    // Symbol.description in es2019+ so we need to cast here to pass
    // the lib: es2016 check
    Mt(e) ? `Symbol(${(n = e.description) != null ? n : t})` : e
  );
};
let je;
class Mi {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t = !1) {
    this.detached = t, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this._warnOnRun = !0, this.__v_skip = !0, !t && je && (je.active ? (this.parent = je, this.index = (je.scopes || (je.scopes = [])).push(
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
      const n = je;
      try {
        return je = this, t();
      } finally {
        je = n;
      }
    }
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  on() {
    ++this._on === 1 && (this.prevScope = je, je = this);
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  off() {
    if (this._on > 0 && --this._on === 0) {
      if (je === this)
        je = this.prevScope;
      else {
        let t = je;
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
function Ei() {
  return je;
}
function ar(e, t = !1) {
  je && (je.active ? je.cleanups.push(e) : e());
}
let Me;
const Ts = /* @__PURE__ */ new WeakSet();
class Ti {
  constructor(t) {
    this.fn = t, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, je && (je.active ? je.effects.push(this) : this.flags &= -2);
  }
  pause() {
    this.flags |= 64;
  }
  resume() {
    this.flags & 64 && (this.flags &= -65, Ts.has(this) && (Ts.delete(this), this.trigger()));
  }
  /**
   * @internal
   */
  notify() {
    this.flags & 2 && !(this.flags & 32) || this.flags & 8 || Pi(this);
  }
  run() {
    if (!(this.flags & 1))
      return this.fn();
    this.flags |= 2, El(this), Li(this);
    const t = Me, n = ht;
    Me = this, ht = !0;
    try {
      return this.fn();
    } finally {
      Oi(this), Me = t, ht = n, this.flags &= -3;
    }
  }
  stop() {
    if (this.flags & 1) {
      for (let t = this.deps; t; t = t.nextDep)
        fl(t);
      this.deps = this.depsTail = void 0, El(this), this.onStop && this.onStop(), this.flags &= -2;
    }
  }
  trigger() {
    this.flags & 64 ? Ts.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
  }
  /**
   * @internal
   */
  runIfDirty() {
    Ks(this) && this.run();
  }
  get dirty() {
    return Ks(this);
  }
}
let Ai = 0, xn, Cn;
function Pi(e, t = !1) {
  if (e.flags |= 8, t) {
    e.next = Cn, Cn = e;
    return;
  }
  e.next = xn, xn = e;
}
function ul() {
  Ai++;
}
function cl() {
  if (--Ai > 0)
    return;
  if (Cn) {
    let t = Cn;
    for (Cn = void 0; t; ) {
      const n = t.next;
      t.next = void 0, t.flags &= -9, t = n;
    }
  }
  let e;
  for (; xn; ) {
    let t = xn;
    for (xn = void 0; t; ) {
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
function Li(e) {
  for (let t = e.deps; t; t = t.nextDep)
    t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function Oi(e) {
  let t, n = e.depsTail, s = n;
  for (; s; ) {
    const l = s.prevDep;
    s.version === -1 ? (s === n && (n = l), fl(s), ur(s)) : t = s, s.dep.activeLink = s.prevActiveLink, s.prevActiveLink = void 0, s = l;
  }
  e.deps = t, e.depsTail = n;
}
function Ks(e) {
  for (let t = e.deps; t; t = t.nextDep)
    if (t.dep.version !== t.version || t.dep.computed && (Ri(t.dep.computed) || t.dep.version !== t.version))
      return !0;
  return !!e._dirty;
}
function Ri(e) {
  if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === An) || (e.globalVersion = An, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !Ks(e))))
    return;
  e.flags |= 2;
  const t = e.dep, n = Me, s = ht;
  Me = e, ht = !0;
  try {
    Li(e);
    const l = e.fn(e._value);
    (t.version === 0 || kt(l, e._value)) && (e.flags |= 128, e._value = l, t.version++);
  } catch (l) {
    throw t.version++, l;
  } finally {
    Me = n, ht = s, Oi(e), e.flags &= -3;
  }
}
function fl(e, t = !1) {
  const { dep: n, prevSub: s, nextSub: l } = e;
  if (s && (s.nextSub = l, e.prevSub = void 0), l && (l.prevSub = s, e.nextSub = void 0), n.subs === e && (n.subs = s, !s && n.computed)) {
    n.computed.flags &= -5;
    for (let i = n.computed.deps; i; i = i.nextDep)
      fl(i, !0);
  }
  !t && !--n.sc && n.map && n.map.delete(n.key);
}
function ur(e) {
  const { prevDep: t, nextDep: n } = e;
  t && (t.nextDep = n, e.prevDep = void 0), n && (n.prevDep = t, e.nextDep = void 0);
}
let ht = !0;
const Ii = [];
function Et() {
  Ii.push(ht), ht = !1;
}
function Tt() {
  const e = Ii.pop();
  ht = e === void 0 ? !0 : e;
}
function El(e) {
  const { cleanup: t } = e;
  if (e.cleanup = void 0, t) {
    const n = Me;
    Me = void 0;
    try {
      t();
    } finally {
      Me = n;
    }
  }
}
let An = 0;
class cr {
  constructor(t, n) {
    this.sub = t, this.dep = n, this.version = n.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
  }
}
class dl {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t) {
    this.computed = t, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
  }
  track(t) {
    if (!Me || !ht || Me === this.computed)
      return;
    let n = this.activeLink;
    if (n === void 0 || n.sub !== Me)
      n = this.activeLink = new cr(Me, this), Me.deps ? (n.prevDep = Me.depsTail, Me.depsTail.nextDep = n, Me.depsTail = n) : Me.deps = Me.depsTail = n, Di(n);
    else if (n.version === -1 && (n.version = this.version, n.nextDep)) {
      const s = n.nextDep;
      s.prevDep = n.prevDep, n.prevDep && (n.prevDep.nextDep = s), n.prevDep = Me.depsTail, n.nextDep = void 0, Me.depsTail.nextDep = n, Me.depsTail = n, Me.deps === n && (Me.deps = s);
    }
    return n;
  }
  trigger(t) {
    this.version++, An++, this.notify(t);
  }
  notify(t) {
    ul();
    try {
      for (let n = this.subs; n; n = n.prevSub)
        n.sub.notify() && n.sub.dep.notify();
    } finally {
      cl();
    }
  }
}
function Di(e) {
  if (e.dep.sc++, e.sub.flags & 4) {
    const t = e.dep.computed;
    if (t && !e.dep.subs) {
      t.flags |= 20;
      for (let s = t.deps; s; s = s.nextDep)
        Di(s);
    }
    const n = e.dep.subs;
    n !== e && (e.prevSub = n, n && (n.nextSub = e)), e.dep.subs = e;
  }
}
const Ws = /* @__PURE__ */ new WeakMap(), nn = /* @__PURE__ */ Symbol(
  ""
), zs = /* @__PURE__ */ Symbol(
  ""
), fn = /* @__PURE__ */ Symbol(
  ""
);
function Ue(e, t, n) {
  if (ht && Me) {
    let s = Ws.get(e);
    s || Ws.set(e, s = /* @__PURE__ */ new Map());
    let l = s.get(n);
    l || (s.set(n, l = new dl()), l.map = s, l.key = n), l.track();
  }
}
function Rt(e, t, n, s, l, i) {
  const o = Ws.get(e);
  if (!o) {
    An++;
    return;
  }
  const r = (u) => {
    u && u.trigger();
  };
  if (ul(), t === "clear")
    o.forEach(r);
  else {
    const u = re(e), g = u && rl(n);
    if (u && n === "length") {
      const v = Number(s);
      o.forEach((b, x) => {
        (x === "length" || x === fn || !Mt(x) && x >= v) && r(b);
      });
    } else
      switch ((n !== void 0 || o.has(void 0)) && r(o.get(n)), g && r(o.get(fn)), t) {
        case "add":
          u ? g && r(o.get("length")) : (r(o.get(nn)), qt(e) && r(o.get(zs)));
          break;
        case "delete":
          u || (r(o.get(nn)), qt(e) && r(o.get(zs)));
          break;
        case "set":
          qt(e) && r(o.get(nn));
          break;
      }
  }
  cl();
}
function on(e) {
  const t = /* @__PURE__ */ be(e);
  return t === e || (Ue(t, "iterate", fn), /* @__PURE__ */ it(e)) ? t : /* @__PURE__ */ vt(e) ? /* @__PURE__ */ It(e) ? t.map((n) => Wt(ot(n))) : t.map(Wt) : t.map(ot);
}
function ys(e) {
  return Ue(e = /* @__PURE__ */ be(e), "iterate", fn), e;
}
const fr = (e) => Wt(ot(e));
function Ot(e) {
  return /* @__PURE__ */ vt(e) ? /* @__PURE__ */ It(e) ? fr : Wt : ot;
}
const dr = {
  __proto__: null,
  [Symbol.iterator]() {
    return As(this, Symbol.iterator, Ot(this));
  },
  concat(...e) {
    return on(this).concat(
      ...e.map((t) => re(t) ? on(t) : t)
    );
  },
  entries() {
    const e = Ot(this);
    return As(this, "entries", (t) => (t[1] = e(t[1]), t));
  },
  every(e, t) {
    return At(this, "every", e, t, void 0, arguments);
  },
  filter(e, t) {
    return At(
      this,
      "filter",
      e,
      t,
      (n) => n.map(Ot(this)),
      arguments
    );
  },
  find(e, t) {
    return At(
      this,
      "find",
      e,
      t,
      // only the found item is wrapped, so read the flags only then
      (n) => Ot(this)(n),
      arguments
    );
  },
  findIndex(e, t) {
    return At(this, "findIndex", e, t, void 0, arguments);
  },
  findLast(e, t) {
    return At(
      this,
      "findLast",
      e,
      t,
      // only the found item is wrapped, so read the flags only then
      (n) => Ot(this)(n),
      arguments
    );
  },
  findLastIndex(e, t) {
    return At(this, "findLastIndex", e, t, void 0, arguments);
  },
  // flat, flatMap could benefit from ARRAY_ITERATE but are not straight-forward to implement
  forEach(e, t) {
    return At(this, "forEach", e, t, void 0, arguments);
  },
  includes(...e) {
    return Ps(this, "includes", e);
  },
  indexOf(...e) {
    return Ps(this, "indexOf", e);
  },
  join(e) {
    return on(this).join(e);
  },
  // keys() iterator only reads `length`, no optimization required
  lastIndexOf(...e) {
    return Ps(this, "lastIndexOf", e);
  },
  map(e, t) {
    return At(this, "map", e, t, void 0, arguments);
  },
  pop() {
    return vn(this, "pop");
  },
  push(...e) {
    return vn(this, "push", e);
  },
  reduce(e, ...t) {
    return Al(this, "reduce", e, t);
  },
  reduceRight(e, ...t) {
    return Al(this, "reduceRight", e, t);
  },
  shift() {
    return vn(this, "shift");
  },
  // slice could use ARRAY_ITERATE but also seems to beg for range tracking
  some(e, t) {
    return At(this, "some", e, t, void 0, arguments);
  },
  splice(...e) {
    return vn(this, "splice", e);
  },
  toReversed() {
    return on(this).toReversed();
  },
  toSorted(e) {
    return on(this).toSorted(e);
  },
  toSpliced(...e) {
    return on(this).toSpliced(...e);
  },
  unshift(...e) {
    return vn(this, "unshift", e);
  },
  values() {
    return As(this, "values", Ot(this));
  }
};
function As(e, t, n) {
  const s = ys(e), l = s[t], i = l.call(s);
  if (s !== e && !/* @__PURE__ */ it(e)) {
    if (i[Symbol.toStringTag] === "Array Iterator") {
      const o = Object.create(Object.getPrototypeOf(i));
      return o.next = () => Tl(i.next(), n), l !== ji[t] && Object.defineProperties(o, {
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
    i._next = i.next, i.next = () => Tl(i._next(), n);
  }
  return i;
}
function Tl(e, t) {
  return e.done || (e.value = t(e.value)), e;
}
const ji = Array.prototype;
function At(e, t, n, s, l, i) {
  const o = ys(e), r = o !== e && !/* @__PURE__ */ it(e), u = o[t];
  if (u !== ji[t]) {
    const b = u.apply(e, i);
    return r ? ot(b) : b;
  }
  let g = n;
  if (o !== e)
    if (r) {
      const b = Ot(e);
      g = function(x, F) {
        return n.call(this, b(x), F, e);
      };
    } else n.length > 2 && (g = function(b, x) {
      return n.call(this, b, x, e);
    });
  const v = u.call(o, g, s);
  return r && l ? l(v) : v;
}
function Al(e, t, n, s) {
  const l = ys(e), i = l !== e && !/* @__PURE__ */ it(e);
  let o = n, r = !1;
  if (l !== e)
    if (i) {
      const g = Ot(e);
      r = s.length === 0, o = function(v, b, x) {
        return r && (r = !1, v = g(v)), n.call(this, v, g(b), x, e);
      };
    } else n.length > 3 && (o = function(g, v, b) {
      return n.call(this, g, v, b, e);
    });
  const u = l[t](o, ...s);
  return r ? Ot(e)(u) : u;
}
function Ps(e, t, n) {
  const s = /* @__PURE__ */ be(e);
  Ue(s, "iterate", fn);
  const l = s[t](...n);
  return (l === -1 || l === !1) && /* @__PURE__ */ vl(n[0]) ? (n[0] = /* @__PURE__ */ be(n[0]), s[t](...n)) : l;
}
function vn(e, t, n = []) {
  Et(), ul();
  const s = (/* @__PURE__ */ be(e))[t].apply(e, n);
  return cl(), Tt(), s;
}
const pr = /* @__PURE__ */ il("__proto__,__v_isRef,__isVue"), Fi = /* @__PURE__ */ new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(Mt)
);
function hr(e) {
  Mt(e) || (e = String(e));
  const t = /* @__PURE__ */ be(this);
  return Ue(t, "has", e), t.hasOwnProperty(e);
}
class Ni {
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
      return s === (l ? i ? Cr : Ui : i ? Bi : Hi).get(t) || // receiver is not the reactive proxy, but has the same prototype
      // this means the receiver is a user proxy of the reactive proxy
      Object.getPrototypeOf(t) === Object.getPrototypeOf(s) ? t : void 0;
    const o = re(t);
    if (!l) {
      let u;
      if (o && (u = dr[n]))
        return u;
      if (n === "hasOwnProperty")
        return hr;
    }
    const r = Reflect.get(
      t,
      n,
      // if this is a proxy wrapping a ref, return methods using the raw ref
      // as receiver so that we don't have to call `toRaw` on the ref in all
      // its class methods
      /* @__PURE__ */ He(t) ? t : s
    );
    if ((Mt(n) ? Fi.has(n) : pr(n)) || (l || Ue(t, "get", n), i))
      return r;
    if (/* @__PURE__ */ He(r)) {
      const u = o && rl(n) ? r : r.value;
      return l && xe(u) ? /* @__PURE__ */ Js(u) : u;
    }
    return xe(r) ? l ? /* @__PURE__ */ Js(r) : /* @__PURE__ */ bs(r) : r;
  }
}
class Vi extends Ni {
  constructor(t = !1) {
    super(!1, t);
  }
  set(t, n, s, l) {
    let i = t[n];
    const o = re(t) && rl(n);
    if (!this._isShallow) {
      const g = /* @__PURE__ */ vt(i);
      if (!/* @__PURE__ */ it(s) && !/* @__PURE__ */ vt(s) && (i = /* @__PURE__ */ be(i), s = /* @__PURE__ */ be(s)), !o && /* @__PURE__ */ He(i) && !/* @__PURE__ */ He(s))
        return g || (i.value = s), !0;
    }
    const r = o ? Number(n) < t.length : _e(t, n), u = Reflect.set(
      t,
      n,
      s,
      /* @__PURE__ */ He(t) ? t : l
    );
    return t === /* @__PURE__ */ be(l) && u && (r ? kt(s, i) && Rt(t, "set", n, s) : Rt(t, "add", n, s)), u;
  }
  deleteProperty(t, n) {
    const s = _e(t, n);
    t[n];
    const l = Reflect.deleteProperty(t, n);
    return l && s && Rt(t, "delete", n, void 0), l;
  }
  has(t, n) {
    const s = Reflect.has(t, n);
    return (!Mt(n) || !Fi.has(n)) && Ue(t, "has", n), s;
  }
  ownKeys(t) {
    return Ue(
      t,
      "iterate",
      re(t) ? "length" : nn
    ), Reflect.ownKeys(t);
  }
}
class vr extends Ni {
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
const mr = /* @__PURE__ */ new Vi(), gr = /* @__PURE__ */ new vr(), yr = /* @__PURE__ */ new Vi(!0);
const Gs = (e) => e, qn = (e) => Reflect.getPrototypeOf(e);
function br(e, t, n) {
  return function(...s) {
    const l = this.__v_raw, i = /* @__PURE__ */ be(l), o = qt(i), r = e === "entries" || e === Symbol.iterator && o, u = e === "keys" && o, g = l[e](...s), v = n ? Gs : t ? Wt : ot;
    return !t && Ue(
      i,
      "iterate",
      u ? zs : nn
    ), Re(
      // inheriting all iterator properties
      Object.create(g),
      {
        // iterator protocol
        next() {
          const { value: b, done: x } = g.next();
          return x ? { value: b, done: x } : {
            value: r ? [v(b[0]), v(b[1])] : v(b),
            done: x
          };
        }
      }
    );
  };
}
function Kn(e) {
  return function(...t) {
    return e === "delete" ? !1 : e === "clear" ? void 0 : this;
  };
}
function _r(e, t) {
  const n = {
    get(l) {
      const i = this.__v_raw, o = /* @__PURE__ */ be(i), r = /* @__PURE__ */ be(l);
      e || (kt(l, r) && Ue(o, "get", l), Ue(o, "get", r));
      const { has: u } = qn(o), g = t ? Gs : e ? Wt : ot;
      if (u.call(o, l))
        return g(i.get(l));
      if (u.call(o, r))
        return g(i.get(r));
      i !== o && i.get(l);
    },
    get size() {
      const l = this.__v_raw;
      return !e && Ue(/* @__PURE__ */ be(l), "iterate", nn), l.size;
    },
    has(l) {
      const i = this.__v_raw, o = /* @__PURE__ */ be(i), r = /* @__PURE__ */ be(l);
      return e || (kt(l, r) && Ue(o, "has", l), Ue(o, "has", r)), l === r ? i.has(l) : i.has(l) || i.has(r);
    },
    forEach(l, i) {
      const o = this, r = o.__v_raw, u = /* @__PURE__ */ be(r), g = t ? Gs : e ? Wt : ot;
      return !e && Ue(u, "iterate", nn), r.forEach((v, b) => l.call(i, g(v), g(b), o));
    }
  };
  return Re(
    n,
    e ? {
      add: Kn("add"),
      set: Kn("set"),
      delete: Kn("delete"),
      clear: Kn("clear")
    } : {
      add(l) {
        const i = /* @__PURE__ */ be(this), o = qn(i), r = /* @__PURE__ */ be(l), u = !t && !/* @__PURE__ */ it(l) && !/* @__PURE__ */ vt(l) ? r : l;
        return o.has.call(i, u) || kt(l, u) && o.has.call(i, l) || kt(r, u) && o.has.call(i, r) || (i.add(u), Rt(i, "add", u, u)), this;
      },
      set(l, i) {
        !t && !/* @__PURE__ */ it(i) && !/* @__PURE__ */ vt(i) && (i = /* @__PURE__ */ be(i));
        const o = /* @__PURE__ */ be(this), { has: r, get: u } = qn(o);
        let g = r.call(o, l);
        g || (l = /* @__PURE__ */ be(l), g = r.call(o, l));
        const v = u.call(o, l);
        return o.set(l, i), g ? kt(i, v) && Rt(o, "set", l, i) : Rt(o, "add", l, i), this;
      },
      delete(l) {
        const i = /* @__PURE__ */ be(this), { has: o, get: r } = qn(i);
        let u = o.call(i, l);
        u || (l = /* @__PURE__ */ be(l), u = o.call(i, l)), r && r.call(i, l);
        const g = i.delete(l);
        return u && Rt(i, "delete", l, void 0), g;
      },
      clear() {
        const l = /* @__PURE__ */ be(this), i = l.size !== 0, o = l.clear();
        return i && Rt(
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
    n[l] = br(l, e, t);
  }), n;
}
function pl(e, t) {
  const n = _r(e, t);
  return (s, l, i) => l === "__v_isReactive" ? !e : l === "__v_isReadonly" ? e : l === "__v_isShallow" ? t : l === "__v_raw" ? s : Reflect.get(
    _e(n, l) && l in s ? n : s,
    l,
    i
  );
}
const wr = {
  get: /* @__PURE__ */ pl(!1, !1)
}, kr = {
  get: /* @__PURE__ */ pl(!1, !0)
}, xr = {
  get: /* @__PURE__ */ pl(!0, !1)
};
const Hi = /* @__PURE__ */ new WeakMap(), Bi = /* @__PURE__ */ new WeakMap(), Ui = /* @__PURE__ */ new WeakMap(), Cr = /* @__PURE__ */ new WeakMap();
function Sr(e) {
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
function bs(e) {
  return /* @__PURE__ */ vt(e) ? e : hl(
    e,
    !1,
    mr,
    wr,
    Hi
  );
}
// @__NO_SIDE_EFFECTS__
function $r(e) {
  return hl(
    e,
    !1,
    yr,
    kr,
    Bi
  );
}
// @__NO_SIDE_EFFECTS__
function Js(e) {
  return hl(
    e,
    !0,
    gr,
    xr,
    Ui
  );
}
function hl(e, t, n, s, l) {
  if (!xe(e) || e.__v_raw && !(t && e.__v_isReactive) || e.__v_skip || !Object.isExtensible(e))
    return e;
  const i = l.get(e);
  if (i)
    return i;
  const o = Sr(Jo(e));
  if (o === 0)
    return e;
  const r = new Proxy(
    e,
    o === 2 ? s : n
  );
  return l.set(e, r), r;
}
// @__NO_SIDE_EFFECTS__
function It(e) {
  return /* @__PURE__ */ vt(e) ? /* @__PURE__ */ It(e.__v_raw) : !!(e && e.__v_isReactive);
}
// @__NO_SIDE_EFFECTS__
function vt(e) {
  return !!(e && e.__v_isReadonly);
}
// @__NO_SIDE_EFFECTS__
function it(e) {
  return !!(e && e.__v_isShallow);
}
// @__NO_SIDE_EFFECTS__
function vl(e) {
  return e ? !!e.__v_raw : !1;
}
// @__NO_SIDE_EFFECTS__
function be(e) {
  const t = e && e.__v_raw;
  return t ? /* @__PURE__ */ be(t) : e;
}
function Mr(e) {
  return !_e(e, "__v_skip") && Object.isExtensible(e) && xi(e, "__v_skip", !0), e;
}
const ot = (e) => xe(e) ? /* @__PURE__ */ bs(e) : e, Wt = (e) => xe(e) ? /* @__PURE__ */ Js(e) : e;
// @__NO_SIDE_EFFECTS__
function He(e) {
  return e ? e.__v_isRef === !0 : !1;
}
// @__NO_SIDE_EFFECTS__
function q(e) {
  return qi(e, !1);
}
// @__NO_SIDE_EFFECTS__
function an(e) {
  return qi(e, !0);
}
function qi(e, t) {
  return /* @__PURE__ */ He(e) ? e : new Er(e, t);
}
class Er {
  constructor(t, n) {
    this.dep = new dl(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = n ? t : /* @__PURE__ */ be(t), this._value = n ? t : ot(t), this.__v_isShallow = n;
  }
  get value() {
    return this.dep.track(), this._value;
  }
  set value(t) {
    const n = this._rawValue, s = this.__v_isShallow || /* @__PURE__ */ it(t) || /* @__PURE__ */ vt(t);
    t = s ? t : /* @__PURE__ */ be(t), kt(t, n) && (this._rawValue = t, this._value = s ? t : ot(t), this.dep.trigger());
  }
}
function Y(e) {
  return /* @__PURE__ */ He(e) ? e.value : e;
}
const Tr = {
  get: (e, t, n) => t === "__v_raw" ? e : Y(Reflect.get(e, t, n)),
  set: (e, t, n, s) => {
    const l = e[t];
    return /* @__PURE__ */ He(l) && !/* @__PURE__ */ He(n) ? (l.value = n, !0) : Reflect.set(e, t, n, s);
  }
};
function Ki(e) {
  return /* @__PURE__ */ It(e) ? e : new Proxy(e, Tr);
}
class Ar {
  constructor(t, n, s) {
    this.fn = t, this.setter = n, this._value = void 0, this.dep = new dl(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = An - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !n, this.isSSR = s;
  }
  /**
   * @internal
   */
  notify() {
    if (this.flags |= 16, !(this.flags & 8) && // avoid infinite self recursion
    Me !== this)
      return Pi(this, !0), !0;
  }
  get value() {
    const t = this.dep.track();
    return Ri(this), t && (t.version = this.dep.version), this._value;
  }
  set value(t) {
    this.setter && this.setter(t);
  }
}
// @__NO_SIDE_EFFECTS__
function Pr(e, t, n = !1) {
  let s, l;
  return pe(e) ? s = e : (s = e.get, l = e.set), new Ar(s, l, n);
}
const Wn = {}, ts = /* @__PURE__ */ new WeakMap();
let Qt;
function Lr(e, t = !1, n = Qt) {
  if (n) {
    let s = ts.get(n);
    s || ts.set(n, s = []), s.push(e);
  }
}
function Or(e, t, n = $e) {
  const { immediate: s, deep: l, once: i, scheduler: o, augmentJob: r, call: u, onStop: g } = n, v = (U) => l ? U : /* @__PURE__ */ it(U) || l === !1 || l === 0 ? yt(U, 1) : yt(U);
  let b, x, F, N, H = !1, A = !1;
  if (/* @__PURE__ */ He(e) ? (x = () => e.value, H = /* @__PURE__ */ it(e)) : /* @__PURE__ */ It(e) ? (x = () => v(e), H = !0) : re(e) ? (A = !0, H = e.some((U) => /* @__PURE__ */ It(U) || /* @__PURE__ */ it(U)), x = () => e.map((U) => {
    if (/* @__PURE__ */ He(U))
      return U.value;
    if (/* @__PURE__ */ It(U))
      return v(U);
    if (pe(U))
      return u ? u(U, 2) : U();
  })) : pe(e) ? t ? x = u ? () => u(e, 2) : e : x = () => {
    if (F) {
      Et();
      try {
        F();
      } finally {
        Tt();
      }
    }
    const U = Qt;
    Qt = b;
    try {
      return u ? u(e, 3, [N]) : e(N);
    } finally {
      Qt = U;
    }
  } : x = St, t && l) {
    const U = x, te = l === !0 ? 1 / 0 : l;
    x = () => yt(U(), A ? te + 1 : te);
  }
  const K = Ei(), I = () => {
    b.stop(), K && K.active && ol(K.effects, b);
  };
  let z = !1;
  if (i && t) {
    const U = t;
    t = (...te) => {
      z = !0;
      try {
        return U(...te);
      } finally {
        I();
      }
    };
  }
  let R = A ? new Array(e.length).fill(Wn) : Wn;
  const J = (U) => {
    if (!(z || !(b.flags & 1) || !b.dirty && !U))
      if (t) {
        const te = b.run();
        if (U || l || H || (A ? te.some((V, O) => kt(V, R[O])) : kt(te, R))) {
          const V = Qt;
          Et();
          try {
            F && F(), Qt = b;
            const O = [
              te,
              // pass undefined as the old value when it's changed for the first time
              R === Wn ? void 0 : A && R[0] === Wn ? [] : R,
              N
            ];
            R = te, u ? u(t, 3, O) : (
              // @ts-expect-error
              t(...O)
            );
          } finally {
            Qt = V, Tt();
          }
        }
      } else
        b.run();
  };
  return r && r(J), b = new Ti(x), b.scheduler = o ? () => o(J, !1) : J, N = (U) => Lr(U, !1, b), F = b.onStop = () => {
    const U = ts.get(b);
    if (U) {
      if (u)
        u(U, 4);
      else
        for (const te of U) te();
      ts.delete(b);
    }
  }, g && (b.onStop = () => {
    F(), g();
  }), t ? s ? J(!0) : R = b.run() : o ? o(J.bind(null, !0), !0) : b.run(), I.pause = b.pause.bind(b), I.resume = b.resume.bind(b), I.stop = I, I;
}
function yt(e, t = 1 / 0, n) {
  if (t <= 0 || !xe(e) || e.__v_skip || (n = n || /* @__PURE__ */ new Map(), (n.get(e) || 0) >= t))
    return e;
  if (n.set(e, t), t--, /* @__PURE__ */ He(e))
    yt(e.value, t, n);
  else if (re(e))
    if (/* @__PURE__ */ It(e) && !/* @__PURE__ */ vt(e) && !/* @__PURE__ */ it(e)) {
      const s = /* @__PURE__ */ be(e);
      Ue(s, "iterate", fn);
      for (let l = 0; l < s.length; l++) {
        const i = s[l];
        yt(/* @__PURE__ */ He(i) ? i : ot(i), t, n);
      }
    } else
      for (let s = 0; s < e.length; s++)
        yt(e[s], t, n);
  else if (Ft(e) || qt(e))
    e.forEach((s) => {
      yt(s, t, n);
    });
  else if (ki(e)) {
    for (const l in e)
      yt(e[l], t, n);
    const s = /* @__PURE__ */ be(e);
    for (const l of Object.getOwnPropertySymbols(s))
      Object.prototype.propertyIsEnumerable.call(s, l) && yt(e[l], t, n);
  }
  return e;
}
function Hn(e, t, n, s) {
  try {
    return s ? e(...s) : e();
  } catch (l) {
    _s(l, t, n);
  }
}
function ct(e, t, n, s) {
  if (pe(e)) {
    const l = Hn(e, t, n, s);
    return l && _i(l) && l.catch((i) => {
      _s(i, t, n, void 0, !0);
    }), l;
  }
  if (re(e)) {
    const l = [];
    for (let i = 0; i < e.length; i++)
      l.push(ct(e[i], t, n, s));
    return l;
  }
}
function _s(e, t, n, s = !0, l = !1) {
  const i = t ? t.vnode : null, { errorHandler: o, throwUnhandledErrorInProduction: r } = t && t.appContext.config || $e;
  if (t) {
    let u = t.parent;
    const g = t.proxy, v = `https://vuejs.org/error-reference/#runtime-${n}`;
    for (; u; ) {
      const b = u.ec;
      if (b && !u.isUnmounted && // Async failures may outlive stopped scopes whose unmount effects
      // are deferred or discarded by Suspense.
      (!l || u.scope.active)) {
        for (let x = 0; x < b.length; x++)
          if (b[x](e, g, v) === !1)
            return;
      }
      u = u.parent;
    }
    if (o) {
      Et(), Hn(o, null, 10, [
        e,
        g,
        v
      ]), Tt();
      return;
    }
  }
  Rr(e, n, i, s, r);
}
function Rr(e, t, n, s = !0, l = !1) {
  if (l)
    throw e;
  console.error(e);
}
const Qe = [];
let pt = -1;
const bt = [];
let Bt = null, un = 0;
const Wi = /* @__PURE__ */ Promise.resolve();
let ns = null;
function Dt(e) {
  const t = ns || Wi;
  return e ? t.then(this ? e.bind(this) : e) : t;
}
function Ir(e) {
  let t = pt + 1, n = Qe.length;
  for (; t < n; ) {
    const s = t + n >>> 1, l = Qe[s], i = Pn(l);
    i < e || i === e && l.flags & 2 ? t = s + 1 : n = s;
  }
  return t;
}
function ws(e) {
  if (!(e.flags & 1)) {
    const t = Pn(e), n = Qe[Qe.length - 1];
    !n || // fast path when the job id is larger than the tail
    !(e.flags & 2) && t >= Pn(n) ? Qe.push(e) : Qe.splice(Ir(t), 0, e), e.flags |= 1, zi();
  }
}
function zi() {
  ns || (ns = Wi.then(Yi));
}
function Dr(e) {
  if (!re(e))
    Bt && e.id === -1 ? Bt.splice(un + 1, 0, e) : e.flags & 1 || (bt.push(e), e.flags |= 1);
  else
    for (let t = 0; t < e.length; t++)
      bt.push(e[t]);
  zi();
}
function Gi(e, t, n, s = pt + 1) {
  for (; s < Qe.length; s++) {
    const l = Qe[s];
    if (l && l.flags & 2) {
      if (e && l.id !== e.uid || t !== void 0 && !(l.id >= t))
        continue;
      Qe.splice(s, 1), s = e ? s - 1 : pt, l.flags & 4 && (l.flags &= -2), l(), l.flags & 4 || (l.flags &= -2);
    }
  }
}
function Ji(e, t, n = 0) {
  if (bt.length) {
    let s = bt, l = 0;
    if (t) {
      s = [];
      for (let o = 0; o < bt.length; o++) {
        const r = bt[o];
        (r.i !== void 0 ? !r.i || r.i.uid < n : t.has(r)) ? bt[l++] = r : s.push(r);
      }
    }
    const i = [...new Set(s)].sort((o, r) => Pn(o) - Pn(r));
    if (bt.length = l, Bt) {
      for (let o = 0; o < i.length; o++)
        Bt.push(i[o]);
      return;
    }
    for (Bt = i, un = 0; un < Bt.length; un++) {
      const o = Bt[un];
      o.flags & 4 && (o.flags &= -2), o.flags & 8 || o(), o.flags &= -2;
    }
    Bt = null, un = 0;
  }
}
let Ls = !1;
function jr(e, t) {
  if (Ls) {
    e();
    return;
  }
  const n = t === void 0 ? void 0 : new Set(bt);
  e(), Ls = !0;
  try {
    Gi(void 0, t), Ji(void 0, n, t);
  } finally {
    Ls = !1;
  }
}
const Pn = (e) => e.id == null ? e.flags & 2 ? -1 : 1 / 0 : e.id;
function Yi(e) {
  try {
    for (pt = 0; pt < Qe.length; pt++) {
      const t = Qe[pt];
      t && !(t.flags & 8) && (t.flags & 4 && (t.flags &= -2), Hn(
        t,
        t.i,
        t.i ? 15 : 14
      ), t.flags & 4 || (t.flags &= -2));
    }
  } finally {
    for (; pt < Qe.length; pt++) {
      const t = Qe[pt];
      t && (t.flags &= -2);
    }
    pt = -1, Qe.length = 0, Ji(), ns = null, (Qe.length || bt.length) && Yi();
  }
}
let st = null, Xi = null;
function ss(e) {
  const t = st;
  return st = e, Xi = e && e.type.__scopeId || null, t;
}
function Ys(e, t = st, n) {
  if (!t || e._n)
    return e;
  const s = (...l) => {
    s._d && rs(-1);
    const i = ss(t), o = ln.length;
    let r;
    try {
      r = e(...l);
    } finally {
      for (let u = ln.length; u > o; u--) $o();
      ss(i), s._d && rs(1);
    }
    return r;
  };
  return s._n = !0, s._c = !0, s._d = !0, s;
}
function Ze(e, t) {
  if (st === null)
    return e;
  const n = $s(st), s = e.dirs || (e.dirs = []);
  for (let l = 0; l < t.length; l++) {
    const i = t[l];
    let o = i[0];
    const r = i[1], u = i[2], g = i[3] === void 0 ? $e : i[3];
    o && (pe(o) && (o = {
      mounted: o,
      updated: o
    }), o.deep && yt(r), s.push({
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
function Jt(e, t, n, s) {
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
    o ? u.oldValue = o[r].value : s === "mounted" && u.oldValue !== void 0 && (u = Re({}, u, { oldValue: void 0 }));
    let g = u.dir[s];
    g && (Et(), ct(g, n, 8, [
      e.el,
      u,
      l,
      t
    ]), Tt());
  }
}
function Fr(e, t) {
  if (Ke) {
    let n = Ke.provides;
    const s = Ke.parent && Ke.parent.provides;
    s === n && (n = Ke.provides = Object.create(s)), n[e] = t;
  }
}
function Qn(e, t, n = !1) {
  const s = Ao();
  if (s || cn) {
    let l = cn ? cn._context.provides : s ? s.parent == null || s.ce ? s.vnode.appContext && s.vnode.appContext.provides : s.parent.provides : void 0;
    if (l && e in l)
      return l[e];
    if (arguments.length > 1)
      return n && pe(t) ? t.call(s && s.proxy) : t;
  }
}
const Nr = /* @__PURE__ */ Symbol.for("v-scx"), Vr = () => Qn(Nr);
function Kt(e, t, n) {
  return Zi(e, t, n);
}
function Zi(e, t, n = $e) {
  const { immediate: s, deep: l, flush: i, once: o } = n, r = Re({}, n), u = t && s || !t && i !== "post";
  let g;
  if (jn) {
    if (i === "sync") {
      const N = Vr();
      g = N.__watcherHandles || (N.__watcherHandles = []);
    } else if (!u) {
      const N = () => {
      };
      return N.stop = St, N.resume = St, N.pause = St, N;
    }
  }
  let v = Ke, b;
  if (v && Ei() !== v.scope)
    if (v.scope.active) {
      const N = v.scope.run(() => new Mi());
      N.run(
        () => ar(
          () => (
            // deferred: the watchers this unmount stops still report to the owner
            Promise.resolve().then(() => {
              v = null, b && (b.i = null);
            })
          )
        )
      ), r.onStop = () => N.stop();
    } else
      v = null;
  r.call = (N, H, A) => ct(N, v, H, A);
  let x = !1;
  i === "post" ? r.scheduler = (N) => {
    N.i = v, Xe(N, v && v.suspense);
  } : i !== "sync" && (x = !0, r.scheduler = (N, H) => {
    H ? N() : ws(N);
  }), r.augmentJob = (N) => {
    b = N, t && (N.flags |= 4), x && (N.flags |= 2, v && (N.id = v.uid, N.i = v));
  };
  const F = Or(e, t, r);
  return jn && (g ? g.push(F) : u && F()), F;
}
function Hr(e, t, n) {
  const s = this.proxy, l = Ae(e) ? e.includes(".") ? Qi(s, e) : () => s[e] : e.bind(s, s);
  let i;
  pe(t) ? i = t : (i = t.handler, n = t);
  const o = Bn(this), r = Zi(l, i.bind(s), n);
  return o(), r;
}
function Qi(e, t) {
  const n = t.split(".");
  return () => {
    let s = e;
    for (let l = 0; l < n.length && s; l++)
      s = s[n[l]];
    return s;
  };
}
const Br = /* @__PURE__ */ Symbol("_vte"), ks = (e) => e.__isTeleport, nt = /* @__PURE__ */ Symbol("_leaveCb"), mn = /* @__PURE__ */ Symbol("_enterCb");
function Ur() {
  const e = {
    isMounted: !1,
    isLeaving: !1,
    isUnmounting: !1,
    leavingVNodes: /* @__PURE__ */ new Map()
  };
  return ml(() => {
    e.isMounted = !0;
  }), gl(() => {
    e.isUnmounting = !0;
  }), e;
}
const at = [Function, Array], eo = {
  mode: String,
  appear: Boolean,
  persisted: Boolean,
  // enter
  onBeforeEnter: at,
  onEnter: at,
  onAfterEnter: at,
  onEnterCancelled: at,
  // leave
  onBeforeLeave: at,
  onLeave: at,
  onAfterLeave: at,
  onLeaveCancelled: at,
  // appear
  onBeforeAppear: at,
  onAppear: at,
  onAfterAppear: at,
  onAppearCancelled: at
}, qr = {
  name: "BaseTransition",
  props: eo,
  setup(e, { slots: t }) {
    const n = Ao(), s = Ur();
    return () => {
      const l = t.default && so(t.default(), !0), i = l && l.length ? to(l) : (
        // Keep explicit default-slot conditionals on the same transition path
        // as regular v-if branches, which render a comment placeholder.
        n.subTree ? X() : void 0
      );
      if (!i)
        return;
      const o = /* @__PURE__ */ be(e), { mode: r } = o;
      if (s.isLeaving)
        return Os(i);
      const u = ls(i);
      if (!u)
        return Os(i);
      const g = Xs(
        u,
        o,
        s,
        n
      );
      u.type !== ze && sn(u, g);
      let v = n.subTree && ls(n.subTree);
      if (v && v.type !== ze && !en(v, u) && Ln(n.subTree)) {
        let b = Xs(
          v,
          o,
          s,
          n
        );
        if (sn(v, b), r === "out-in" && u.type !== ze)
          return s.isLeaving = !0, b.afterLeave = () => {
            if (s.isLeaving = !1, !(n.job.flags & 8))
              if (n.effect.flags & 2) {
                const x = () => {
                  n.job.flags & 8 || n.update();
                };
                x.i = n, ws(x);
              } else
                n.update();
            delete b.afterLeave, v = void 0;
          }, Os(i);
        r === "in-out" && u.type !== ze ? b.delayLeave = (x, F, N) => {
          const H = no(
            s,
            v
          );
          H[String(v.key)] = v, x[nt] = () => {
            F(), x[nt] = void 0, delete g.delayedLeave, delete b.delayLeave, v = void 0;
          }, g.delayedLeave = () => {
            N(), delete g.delayedLeave, delete b.delayLeave, v = void 0;
          };
        } : v = void 0;
      } else v && (v = void 0);
      return i;
    };
  }
};
function to(e) {
  let t = e[0];
  if (e.length > 1) {
    for (const n of e)
      if (n.type !== ze) {
        t = n;
        break;
      }
  }
  return t;
}
const Kr = qr;
function no(e, t) {
  const { leavingVNodes: n } = e;
  let s = n.get(t.type);
  return s || (s = /* @__PURE__ */ Object.create(null), n.set(t.type, s)), s;
}
function Xs(e, t, n, s) {
  const {
    appear: l,
    mode: i,
    persisted: o = !1,
    onBeforeEnter: r,
    onEnter: u,
    onAfterEnter: g,
    onEnterCancelled: v,
    onBeforeLeave: b,
    onLeave: x,
    onAfterLeave: F,
    onLeaveCancelled: N,
    onBeforeAppear: H,
    onAppear: A,
    onAfterAppear: K,
    onAppearCancelled: I
  } = t, z = String(e.key), R = no(n, e), J = (V, O) => {
    V && ct(
      V,
      s,
      9,
      O
    );
  }, U = (V, O) => {
    const D = O[1];
    J(V, O), re(V) ? V.every((L) => L.length <= 1) && D() : V.length <= 1 && D();
  }, te = {
    mode: i,
    persisted: o,
    beforeEnter(V) {
      let O = r;
      if (!n.isMounted)
        if (l)
          O = H || r;
        else
          return;
      V[nt] && V[nt](
        !0
        /* cancelled */
      );
      const D = R[z];
      if (D && en(e, D)) {
        let L = D.el[nt];
        if (!L) {
          const T = Ln(D);
          L = T && T.el[nt];
        }
        L && L();
      }
      J(O, [V]);
    },
    enter(V) {
      if (V[nt]) {
        te.delayedLeave && te.delayedLeave();
        return;
      }
      let O = u, D = g, L = v;
      if (!n.isMounted)
        if (l)
          O = A || u, D = K || g, L = I || v;
        else
          return;
      let T = !1;
      V[mn] = (oe) => {
        T || (T = !0, oe ? J(L, [V]) : J(D, [V]), te.delayedLeave && te.delayedLeave(), V[mn] = void 0);
      };
      const ae = V[mn].bind(null, !1);
      O ? U(O, [V, ae]) : ae();
    },
    leave(V, O) {
      const D = String(e.key);
      if (V[mn] && V[mn](
        !0
        /* cancelled */
      ), n.isUnmounting)
        return O();
      J(b, [V]);
      let L = !1;
      V[nt] = (ae) => {
        L || (L = !0, O(), ae ? J(N, [V]) : J(F, [V]), V[nt] = void 0, R[D] === e && delete R[D]);
      };
      const T = V[nt].bind(null, !1);
      R[D] = e, x ? U(x, [V, T]) : T();
    },
    clone(V) {
      const O = Xs(V, t, n, s);
      return O.afterLeave = () => {
        te.afterLeave && te.afterLeave();
      }, O.delayLeave = (D, L, T) => {
        te.delayLeave ? te.delayLeave(D, L, T) : T();
      }, O.delayedLeave = () => {
        te.delayedLeave && te.delayedLeave();
      }, O;
    }
  };
  return te;
}
function Os(e) {
  if (xs(e))
    return e = zt(e), e.children = null, e;
}
function ls(e) {
  if (!xs(e))
    return ks(e.type) && e.children ? to(e.children) : e;
  if (e.component)
    return e.component.subTree;
  const { shapeFlag: t, children: n } = e;
  if (n) {
    if (t & 16)
      return n[0];
    if (t & 32 && pe(n.default))
      return n.default();
  }
}
function sn(e, t) {
  if (e.shapeFlag & 6 && e.component) {
    e.transition = t;
    const n = e.component.subTree;
    sn(
      ks(n.type) && ls(n) || n,
      t
    );
  } else if (e.shapeFlag & 128) {
    const n = e.suspense;
    if (n) {
      const s = n.isHydrating ? n.pendingBranch : n.activeBranch;
      s && sn(s, t.clone(s));
    } else
      e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback);
  } else if (e.transition = t, e.type === de && re(e.children)) {
    const n = po(e.children, !1);
    n && sn(n, t);
  }
}
function so(e, t = !1, n) {
  let s = [], l = 0;
  for (let i = 0; i < e.length; i++) {
    let o = e[i];
    const r = n == null ? o.key : String(n) + String(o.key != null ? o.key : i);
    o.type === de ? (o.patchFlag & 128 && l++, s = s.concat(
      so(o.children, t, r)
    )) : (t || o.type !== ze) && s.push(r != null ? zt(o, { key: r }) : o);
  }
  if (l > 1)
    for (let i = 0; i < s.length; i++)
      s[i].patchFlag = -2;
  return s;
}
function Ln(e) {
  if (e.component)
    return Ln(e.component.subTree);
  if (e.type === de) {
    const t = re(e.children) && po(e.children, !1);
    return t ? Ln(t) : void 0;
  }
  if (e.type !== ze)
    return e;
}
// @__NO_SIDE_EFFECTS__
function hn(e, t) {
  return pe(e) ? (
    // #8236: extend call and options.name access are considered side-effects
    // by Rollup, so we have to wrap it in a pure-annotated IIFE.
    Re({ name: e.name }, t, { setup: e })
  ) : e;
}
function lo(e) {
  e.ids = [e.ids[0] + e.ids[2]++ + "-", 0, 0];
}
function Pl(e, t) {
  let n;
  return !!((n = Object.getOwnPropertyDescriptor(e, t)) && !n.configurable);
}
const is = /* @__PURE__ */ new WeakMap();
function Sn(e, t, n, s, l = !1) {
  if (re(e)) {
    e.forEach(
      (H, A) => Sn(
        H,
        t && (re(t) ? t[A] : t),
        n,
        s,
        l
      )
    );
    return;
  }
  if ($n(s) && !l) {
    s.shapeFlag & 512 && s.type.__asyncResolved && s.component.subTree.component && Sn(e, t, n, s.component.subTree);
    return;
  }
  const i = s.shapeFlag & 4 ? $s(s.component) : s.el, o = l ? null : i, { i: r, r: u } = e, g = t && t.r, v = r.refs === $e ? r.refs = {} : r.refs, b = r.setupState, x = /* @__PURE__ */ be(b), F = b === $e ? bi : (H) => Pl(v, H) ? !1 : _e(x, H), N = (H, A) => !(A && Pl(v, A));
  if (g != null && g !== u) {
    if (Ll(t), Ae(g))
      v[g] = null, F(g) && (b[g] = null);
    else if (/* @__PURE__ */ He(g)) {
      const H = t;
      N(g, H.k) && (g.value = null), H.k && (v[H.k] = null);
    }
  }
  if (pe(u))
    Hn(u, r, 12, [o, v]);
  else {
    const H = Ae(u), A = /* @__PURE__ */ He(u);
    if (H || A) {
      const K = () => {
        if (e.f) {
          const I = H ? F(u) ? b[u] : v[u] : N() || !e.k ? u.value : v[e.k];
          if (l)
            re(I) && ol(I, i);
          else if (re(I))
            I.includes(i) || I.push(i);
          else if (H)
            v[u] = [i], F(u) && (b[u] = v[u]);
          else {
            const z = [i];
            N(u, e.k) && (u.value = z), e.k && (v[e.k] = z);
          }
        } else H ? (v[u] = o, F(u) && (b[u] = o)) : A && (N(u, e.k) && (u.value = o), e.k && (v[e.k] = o));
      };
      if (o) {
        const I = () => {
          K(), is.delete(e);
        };
        I.id = -1, is.set(e, I), Xe(I, n);
      } else
        Ll(e), K();
    }
  }
}
function Ll(e) {
  const t = is.get(e);
  t && (t.flags |= 8, is.delete(e));
}
gs().requestIdleCallback;
gs().cancelIdleCallback;
const $n = (e) => !!e.type.__asyncLoader, xs = (e) => e.type.__isKeepAlive;
function Wr(e, t) {
  io(e, "a", t);
}
function zr(e, t) {
  io(e, "da", t);
}
function io(e, t, n = Ke) {
  const s = e.__wdc || (e.__wdc = () => {
    let l = n;
    for (; l; ) {
      if (l.isDeactivated)
        return;
      l = l.parent;
    }
    return e();
  });
  if (On(t, s, n), n) {
    let l = n.parent;
    for (; l && l.parent; )
      xs(l.parent.vnode) && Gr(s, t, n, l), l = l.parent;
  }
}
function Gr(e, t, n, s) {
  const l = On(
    t,
    e,
    s,
    !0
    /* prepend */
  ), i = On(
    "um",
    () => ol(s[t], l),
    n
  );
  i.flags = 16;
}
function On(e, t, n = Ke, s = !1) {
  if (n) {
    const l = n[e] || (n[e] = []), i = t.__weh || (t.__weh = (...o) => {
      Et();
      const r = Bn(n), u = ct(t, n, e, o);
      return r(), Tt(), u;
    });
    return s ? l.unshift(i) : l.push(i), i;
  }
}
const Vt = (e) => (t, n = Ke) => {
  (!jn || e === "sp") && On(e, (...s) => t(...s), n);
}, Jr = Vt("bm"), ml = Vt("m"), Yr = Vt(
  "bu"
), Xr = Vt("u"), gl = Vt(
  "bum"
), oo = Vt("um"), Zr = Vt(
  "sp"
), Qr = Vt("rtg"), ea = Vt("rtc");
function ta(e, t = Ke) {
  On("ec", e, t);
}
const na = "components", ro = /* @__PURE__ */ Symbol.for("v-ndc");
function sa(e) {
  return Ae(e) ? la(na, e, !1) || e : e || ro;
}
function la(e, t, n = !0, s = !1) {
  const l = st || Ke;
  if (l) {
    const i = l.type;
    {
      const r = Ua(
        i,
        !1
      );
      if (r && (r === t || r === et(t) || r === ms(et(t))))
        return i;
    }
    const o = (
      // local registration
      // check instance[type] first which is resolved for options API
      Ol(l[e] || i[e], t) || // global registration
      Ol(l.appContext[e], t)
    );
    return !o && s ? i : o;
  }
}
function Ol(e, t) {
  return e && (e[t] || e[et(t)] || e[ms(et(t))]);
}
function Ve(e, t, n, s) {
  let l;
  const i = n, o = re(e);
  if (o || Ae(e)) {
    const r = o && /* @__PURE__ */ It(e);
    let u = !1, g = !1;
    r && (u = !/* @__PURE__ */ it(e), g = /* @__PURE__ */ vt(e), e = ys(e)), l = new Array(e.length);
    for (let v = 0, b = e.length; v < b; v++)
      l[v] = t(
        u ? g ? Wt(ot(e[v])) : ot(e[v]) : e[v],
        v,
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
  else if (xe(e))
    if (e[Symbol.iterator])
      l = Array.from(
        e,
        (r, u) => t(r, u, void 0, i)
      );
    else {
      const r = Object.keys(e);
      l = new Array(r.length);
      for (let u = 0, g = r.length; u < g; u++) {
        const v = r[u];
        l[u] = t(e[v], v, u, i);
      }
    }
  else
    l = [];
  return l;
}
const Zs = (e) => e ? Po(e) ? $s(e) : Zs(e.parent) : null, Mn = (
  // Move PURE marker to new line to workaround compiler discarding it
  // due to type annotation
  /* @__PURE__ */ Re(/* @__PURE__ */ Object.create(null), {
    $: (e) => e,
    $el: (e) => e.vnode.el,
    $data: (e) => e.data,
    $props: (e) => e.props,
    $attrs: (e) => e.attrs,
    $slots: (e) => e.slots,
    $refs: (e) => e.refs,
    $parent: (e) => Zs(e.parent),
    $root: (e) => Zs(e.root),
    $host: (e) => e.ce,
    $emit: (e) => e.emit,
    $options: (e) => uo(e),
    $forceUpdate: (e) => e.f || (e.f = () => {
      ws(e.update);
    }),
    $nextTick: (e) => e.n || (e.n = Dt.bind(e.proxy)),
    $watch: (e) => Hr.bind(e)
  })
), Rs = (e, t) => e !== $e && !e.__isScriptSetup && _e(e, t), ia = {
  get({ _: e }, t) {
    if (t === "__v_skip")
      return !0;
    const { ctx: n, setupState: s, data: l, props: i, accessCache: o, type: r, appContext: u } = e;
    if (t[0] !== "$") {
      const x = o[t];
      if (x !== void 0)
        switch (x) {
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
        if (Rs(s, t))
          return o[t] = 1, s[t];
        if (l !== $e && _e(l, t))
          return o[t] = 2, l[t];
        if (_e(i, t))
          return o[t] = 3, i[t];
        if (n !== $e && _e(n, t))
          return o[t] = 4, n[t];
        Qs && (o[t] = 0);
      }
    }
    const g = Mn[t];
    let v, b;
    if (g)
      return t === "$attrs" && Ue(e.attrs, "get", ""), g(e);
    if (
      // css module (injected by vue-loader)
      (v = r.__cssModules) && (v = v[t])
    )
      return v;
    if (n !== $e && _e(n, t))
      return o[t] = 4, n[t];
    if (
      // global properties
      b = u.config.globalProperties, _e(b, t)
    )
      return b[t];
  },
  set({ _: e }, t, n) {
    const { data: s, setupState: l, ctx: i } = e;
    return Rs(l, t) ? (l[t] = n, !0) : s !== $e && _e(s, t) ? (s[t] = n, !0) : _e(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (i[t] = n, !0);
  },
  has({
    _: { data: e, setupState: t, accessCache: n, ctx: s, appContext: l, props: i, type: o }
  }, r) {
    let u;
    return !!(n[r] || e !== $e && r[0] !== "$" && _e(e, r) || Rs(t, r) || _e(i, r) || _e(s, r) || _e(Mn, r) || _e(l.config.globalProperties, r) || (u = o.__cssModules) && u[r]);
  },
  defineProperty(e, t, n) {
    return n.get != null ? e._.accessCache[t] = 0 : _e(n, "value") && this.set(e, t, n.value, null), Reflect.defineProperty(e, t, n);
  }
};
function Rl(e) {
  return re(e) ? e.reduce(
    (t, n) => (t[n] = null, t),
    {}
  ) : e;
}
let Qs = !0;
function oa(e) {
  const t = uo(e), n = e.proxy, s = e.ctx;
  Qs = !1, t.beforeCreate && Il(t.beforeCreate, e, "bc");
  const {
    // state
    data: l,
    computed: i,
    methods: o,
    watch: r,
    provide: u,
    inject: g,
    // lifecycle
    created: v,
    beforeMount: b,
    mounted: x,
    beforeUpdate: F,
    updated: N,
    activated: H,
    deactivated: A,
    beforeDestroy: K,
    beforeUnmount: I,
    destroyed: z,
    unmounted: R,
    render: J,
    renderTracked: U,
    renderTriggered: te,
    errorCaptured: V,
    serverPrefetch: O,
    // public API
    expose: D,
    inheritAttrs: L,
    // assets
    components: T,
    directives: ae,
    filters: oe
  } = t;
  if (g && ra(g, s, null), o)
    for (const le in o) {
      const ee = o[le];
      pe(ee) && (s[le] = ee.bind(n));
    }
  if (l) {
    const le = l.call(n, n);
    xe(le) && (e.data = /* @__PURE__ */ bs(le));
  }
  if (Qs = !0, i)
    for (const le in i) {
      const ee = i[le], ne = pe(ee) ? ee.bind(n, n) : pe(ee.get) ? ee.get.bind(n, n) : St, se = !pe(ee) && pe(ee.set) ? ee.set.bind(n) : St, ue = Te({
        get: ne,
        set: se
      });
      Object.defineProperty(s, le, {
        enumerable: !0,
        configurable: !0,
        get: () => ue.value,
        set: (ge) => ue.value = ge
      });
    }
  if (r)
    for (const le in r)
      ao(r[le], s, n, le);
  if (u) {
    const le = pe(u) ? u.call(n) : u;
    Reflect.ownKeys(le).forEach((ee) => {
      Fr(ee, le[ee]);
    });
  }
  v && Il(v, e, "c");
  function Q(le, ee) {
    re(ee) ? ee.forEach((ne) => le(ne.bind(n))) : ee && le(ee.bind(n));
  }
  if (Q(Jr, b), Q(ml, x), Q(Yr, F), Q(Xr, N), Q(Wr, H), Q(zr, A), Q(ta, V), Q(ea, U), Q(Qr, te), Q(gl, I), Q(oo, R), Q(Zr, O), re(D))
    if (D.length) {
      const le = e.exposed || (e.exposed = {});
      D.forEach((ee) => {
        Object.defineProperty(le, ee, {
          get: () => n[ee],
          set: (ne) => n[ee] = ne,
          enumerable: !0
        });
      });
    } else e.exposed || (e.exposed = {});
  J && e.render === St && (e.render = J), L != null && (e.inheritAttrs = L), T && (e.components = T), ae && (e.directives = ae), O && lo(e);
}
function ra(e, t, n = St) {
  re(e) && (e = el(e));
  for (const s in e) {
    const l = e[s];
    let i;
    xe(l) ? "default" in l ? i = Qn(
      l.from || s,
      l.default,
      !0
    ) : i = Qn(l.from || s) : i = Qn(l), /* @__PURE__ */ He(i) ? Object.defineProperty(t, s, {
      enumerable: !0,
      configurable: !0,
      get: () => i.value,
      set: (o) => i.value = o
    }) : t[s] = i;
  }
}
function Il(e, t, n) {
  ct(
    re(e) ? e.map((s) => s.bind(t.proxy)) : e.bind(t.proxy),
    t,
    n
  );
}
function ao(e, t, n, s) {
  let l = s.includes(".") ? Qi(n, s) : () => n[s];
  if (Ae(e)) {
    const i = t[e];
    pe(i) && Kt(l, i);
  } else if (pe(e))
    Kt(l, e.bind(n));
  else if (xe(e))
    if (re(e))
      e.forEach((i) => ao(i, t, n, s));
    else {
      const i = pe(e.handler) ? e.handler.bind(n) : t[e.handler];
      pe(i) && Kt(l, i, e);
    }
}
function uo(e) {
  const t = e.type, { mixins: n, extends: s } = t, {
    mixins: l,
    optionsCache: i,
    config: { optionMergeStrategies: o }
  } = e.appContext, r = i.get(t);
  let u;
  return r ? u = r : !l.length && !n && !s ? u = t : (u = {}, l.length && l.forEach(
    (g) => os(u, g, o, !0)
  ), os(u, t, o)), xe(t) && i.set(t, u), u;
}
function os(e, t, n, s = !1) {
  const { mixins: l, extends: i } = t;
  i && os(e, i, n, !0), l && l.forEach(
    (o) => os(e, o, n, !0)
  );
  for (const o in t)
    if (!(s && o === "expose")) {
      const r = aa[o] || n && n[o];
      e[o] = r ? r(e[o], t[o]) : t[o];
    }
  return e;
}
const aa = {
  data: Dl,
  props: jl,
  emits: jl,
  // objects
  methods: _n,
  computed: _n,
  // lifecycle
  beforeCreate: Ye,
  created: Ye,
  beforeMount: Ye,
  mounted: Ye,
  beforeUpdate: Ye,
  updated: Ye,
  beforeDestroy: Ye,
  beforeUnmount: Ye,
  destroyed: Ye,
  unmounted: Ye,
  activated: Ye,
  deactivated: Ye,
  errorCaptured: Ye,
  serverPrefetch: Ye,
  // assets
  components: _n,
  directives: _n,
  // watch
  watch: ca,
  // provide / inject
  provide: Dl,
  inject: ua
};
function Dl(e, t) {
  return t ? e ? function() {
    return Re(
      pe(e) ? e.call(this, this) : e,
      pe(t) ? t.call(this, this) : t
    );
  } : t : e;
}
function ua(e, t) {
  return _n(el(e), el(t));
}
function el(e) {
  if (re(e)) {
    const t = {};
    for (let n = 0; n < e.length; n++)
      t[e[n]] = e[n];
    return t;
  }
  return e;
}
function Ye(e, t) {
  return e ? [...new Set([].concat(e, t))] : t;
}
function _n(e, t) {
  return e ? Re(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function jl(e, t) {
  return e ? re(e) && re(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : Re(
    /* @__PURE__ */ Object.create(null),
    Rl(e),
    Rl(t ?? {})
  ) : t;
}
function ca(e, t) {
  if (!e) return t;
  if (!t) return e;
  const n = Re(/* @__PURE__ */ Object.create(null), e);
  for (const s in t)
    n[s] = Ye(e[s], t[s]);
  return n;
}
function co() {
  return {
    app: null,
    config: {
      isNativeTag: bi,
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
  return function(s, l = null) {
    pe(s) || (s = Re({}, s)), l != null && !xe(l) && (l = null);
    const i = co(), o = /* @__PURE__ */ new WeakSet(), r = [];
    let u = !1;
    const g = i.app = {
      _uid: fa++,
      _component: s,
      _props: l,
      _container: null,
      _context: i,
      _instance: null,
      version: Ka,
      get config() {
        return i.config;
      },
      set config(v) {
      },
      use(v, ...b) {
        return o.has(v) || (v && pe(v.install) ? (o.add(v), v.install(g, ...b)) : pe(v) && (o.add(v), v(g, ...b))), g;
      },
      mixin(v) {
        return i.mixins.includes(v) || i.mixins.push(v), g;
      },
      component(v, b) {
        return b ? (i.components[v] = b, g) : i.components[v];
      },
      directive(v, b) {
        return b ? (i.directives[v] = b, g) : i.directives[v];
      },
      mount(v, b, x) {
        if (!u) {
          const F = g._ceVNode || G(s, l);
          return F.appContext = i, x === !0 ? x = "svg" : x === !1 && (x = void 0), e(F, v, x), u = !0, g._container = v, v.__vue_app__ = g, $s(F.component);
        }
      },
      onUnmount(v) {
        r.push(v);
      },
      unmount() {
        u && (ct(
          r,
          g._instance,
          16
        ), e(null, g._container), delete g._container.__vue_app__);
      },
      provide(v, b) {
        return i.provides[v] = b, g;
      },
      runWithContext(v) {
        const b = cn;
        cn = g;
        try {
          return v();
        } finally {
          cn = b;
        }
      }
    };
    return g;
  };
}
let cn = null;
const pa = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${et(t)}Modifiers`] || e[`${Gt(t)}Modifiers`];
function ha(e, t, ...n) {
  if (e.isUnmounted) return;
  const s = e.vnode.props || $e;
  let l = n;
  const i = t.startsWith("update:"), o = i && pa(s, t.slice(7));
  o && (o.trim && (l = n.map((v) => Ae(v) ? v.trim() : v)), o.number && (l = l.map(Vn)));
  let r, u = s[r = Ms(t)] || // also try camelCase event handler (#2249)
  s[r = Ms(et(t))];
  !u && i && (u = s[r = Ms(Gt(t))]), u && ct(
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
    e.emitted[r] = !0, ct(
      g,
      e,
      6,
      l
    );
  }
}
const va = /* @__PURE__ */ new WeakMap();
function fo(e, t, n = !1) {
  const s = n ? va : t.emitsCache, l = s.get(e);
  if (l !== void 0)
    return l;
  const i = e.emits;
  let o = {}, r = !1;
  if (!pe(e)) {
    const u = (g) => {
      const v = fo(g, t, !0);
      v && (r = !0, Re(o, v));
    };
    !n && t.mixins.length && t.mixins.forEach(u), e.extends && u(e.extends), e.mixins && e.mixins.forEach(u);
  }
  return !i && !r ? (xe(e) && s.set(e, null), null) : (re(i) ? i.forEach((u) => o[u] = null) : Re(o, i), xe(e) && s.set(e, o), o);
}
function Cs(e, t) {
  return !e || !ps(t) ? !1 : (t = t.slice(2), t = t === "Once" ? t : t.replace(/Once$/, ""), _e(e, t[0].toLowerCase() + t.slice(1)) || _e(e, Gt(t)) || _e(e, t));
}
function Fl(e) {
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
    renderCache: v,
    props: b,
    data: x,
    setupState: F,
    ctx: N,
    inheritAttrs: H
  } = e, A = ss(e);
  let K, I;
  try {
    if (n.shapeFlag & 4) {
      const R = l || s, J = R;
      K = _t(
        g.call(
          J,
          R,
          v,
          b,
          F,
          x,
          N
        )
      ), I = r;
    } else {
      const R = t;
      K = _t(
        R.length > 1 ? R(
          b,
          { attrs: r, slots: o, emit: u }
        ) : R(
          b,
          null
        )
      ), I = t.props ? r : ma(r);
    }
  } catch (R) {
    ln.length = 0, _s(R, e, 1), K = G(ze);
  }
  let z = K;
  if (I && H !== !1) {
    const R = Object.keys(I), { shapeFlag: J } = z;
    R.length && J & 7 && (i && R.some(hs) && (I = ga(
      I,
      i
    )), z = zt(z, I, !1, !0));
  }
  if (n.dirs && (z = zt(z, null, !1, !0), z.dirs = z.dirs ? z.dirs.concat(n.dirs) : n.dirs), n.transition) {
    const R = ks(z.type) && ls(z) || z;
    sn(R, n.transition);
  }
  return K = z, ss(A), K;
}
function po(e, t = !0) {
  let n;
  for (let s = 0; s < e.length; s++) {
    const l = e[s];
    if (In(l)) {
      if (l.type !== ze || l.children === "v-if") {
        if (n)
          return;
        n = l;
      }
    } else
      return;
  }
  return n;
}
const ma = (e) => {
  let t;
  for (const n in e)
    (n === "class" || n === "style" || ps(n)) && ((t || (t = {}))[n] = e[n]);
  return t;
}, ga = (e, t) => {
  const n = {};
  for (const s in e)
    (!hs(s) || !(s.slice(9) in t)) && (n[s] = e[s]);
  return n;
};
function ya(e, t, n) {
  const { props: s, children: l, component: i } = e, { props: o, children: r, patchFlag: u } = t, g = i.emitsOptions;
  if (t.dirs || t.transition)
    return !0;
  if (n && u >= 0) {
    if (u & 1024)
      return !0;
    if (u & 16)
      return s ? Nl(s, o, g) : !!o;
    if (u & 8) {
      const v = t.dynamicProps;
      for (let b = 0; b < v.length; b++) {
        const x = v[b];
        if (ho(o, s, x) && !Cs(g, x))
          return !0;
      }
    }
  } else
    return (l || r) && (!r || !r.$stable) ? !0 : s === o ? !1 : s ? o ? Nl(s, o, g) : !0 : !!o;
  return !1;
}
function Nl(e, t, n) {
  const s = Object.keys(t);
  if (s.length !== Object.keys(e).length)
    return !0;
  for (let l = 0; l < s.length; l++) {
    const i = s[l];
    if (!_e(e, i) || ho(t, e, i) && !Cs(n, i))
      return !0;
  }
  return !1;
}
function ho(e, t, n) {
  const s = e[n], l = t[n];
  return n === "style" && xe(s) && xe(l) ? !Nt(s, l) : s !== l;
}
function ba({ vnode: e, parent: t, suspense: n }, s) {
  for (; t; ) {
    const l = t.subTree;
    if (l.suspense && l.suspense.activeBranch === e && (l.suspense.vnode.el = l.el = s, e = l), l === e)
      (e = t.vnode).el = s, t = t.parent;
    else
      break;
  }
  n && n.activeBranch === e && (n.vnode.el = s);
}
const vo = {}, mo = () => Object.create(vo), go = (e) => Object.getPrototypeOf(e) === vo;
function _a(e, t, n, s = !1) {
  const l = {}, i = mo();
  e.propsDefaults = /* @__PURE__ */ Object.create(null), yo(e, t, l, i);
  for (const o in e.propsOptions[0])
    o in l || (l[o] = void 0);
  n ? e.props = s ? l : /* @__PURE__ */ $r(l) : e.type.props ? e.props = l : e.props = i, e.attrs = i;
}
function wa(e, t, n, s) {
  const {
    props: l,
    attrs: i,
    vnode: { patchFlag: o }
  } = e, r = /* @__PURE__ */ be(l), [u] = e.propsOptions;
  let g = !1;
  if (
    // always force full diff in dev
    // - #1942 if hmr is enabled with sfc component
    // - vite#872 non-sfc component used by sfc component
    (s || o > 0) && !(o & 16)
  ) {
    if (o & 8) {
      const v = e.vnode.dynamicProps;
      for (let b = 0; b < v.length; b++) {
        let x = v[b];
        if (Cs(e.emitsOptions, x))
          continue;
        const F = t[x];
        if (u)
          if (_e(i, x))
            F !== i[x] && (i[x] = F, g = !0);
          else {
            const N = et(x);
            l[N] = tl(
              u,
              r,
              N,
              F,
              e,
              !1
            );
          }
        else
          F !== i[x] && (i[x] = F, g = !0);
      }
    }
  } else {
    yo(e, t, l, i) && (g = !0);
    let v;
    for (const b in r)
      (!t || // for camelCase
      !_e(t, b) && // it's possible the original props was passed in as kebab-case
      // and converted to camelCase (#955)
      ((v = Gt(b)) === b || !_e(t, v))) && (u ? n && // for camelCase
      (n[b] !== void 0 || // for kebab-case
      n[v] !== void 0) && (l[b] = tl(
        u,
        r,
        b,
        void 0,
        e,
        !0
      )) : delete l[b]);
    if (i !== r)
      for (const b in i)
        (!t || !_e(t, b)) && (delete i[b], g = !0);
  }
  g && Rt(e.attrs, "set", "");
}
function yo(e, t, n, s) {
  const [l, i] = e.propsOptions;
  let o = !1, r;
  if (t)
    for (let u in t) {
      if (kn(u))
        continue;
      const g = t[u];
      let v;
      l && _e(l, v = et(u)) ? !i || !i.includes(v) ? n[v] = g : (r || (r = {}))[v] = g : Cs(e.emitsOptions, u) || (!(u in s) || g !== s[u]) && (s[u] = g, o = !0);
    }
  if (i) {
    const u = /* @__PURE__ */ be(n), g = r || $e;
    for (let v = 0; v < i.length; v++) {
      const b = i[v];
      n[b] = tl(
        l,
        u,
        b,
        g[b],
        e,
        !_e(g, b)
      );
    }
  }
  return o;
}
function tl(e, t, n, s, l, i) {
  const o = e[n];
  if (o != null) {
    const r = _e(o, "default");
    if (r && s === void 0) {
      const u = o.default;
      if (o.type !== Function && !o.skipFactory && pe(u)) {
        const { propsDefaults: g } = l;
        if (n in g)
          s = g[n];
        else {
          const v = Bn(l);
          s = g[n] = u.call(
            null,
            t
          ), v();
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
    ] && (s === "" || s === Gt(n)) && (s = !0));
  }
  return s;
}
const ka = /* @__PURE__ */ new WeakMap();
function bo(e, t, n = !1) {
  const s = n ? ka : t.propsCache, l = s.get(e);
  if (l)
    return l;
  const i = e.props, o = {}, r = [];
  let u = !1;
  if (!pe(e)) {
    const v = (b) => {
      u = !0;
      const [x, F] = bo(b, t, !0);
      Re(o, x), F && r.push(...F);
    };
    !n && t.mixins.length && t.mixins.forEach(v), e.extends && v(e.extends), e.mixins && e.mixins.forEach(v);
  }
  if (!i && !u)
    return xe(e) && s.set(e, tn), tn;
  if (re(i))
    for (let v = 0; v < i.length; v++) {
      const b = et(i[v]);
      Vl(b) && (o[b] = $e);
    }
  else if (i)
    for (const v in i) {
      const b = et(v);
      if (Vl(b)) {
        const x = i[v], F = o[b] = re(x) || pe(x) ? { type: x } : Re({}, x), N = F.type;
        let H = !1, A = !0;
        if (re(N))
          for (let K = 0; K < N.length; ++K) {
            const I = N[K], z = pe(I) && I.name;
            if (z === "Boolean") {
              H = !0;
              break;
            } else z === "String" && (A = !1);
          }
        else
          H = pe(N) && N.name === "Boolean";
        F[
          0
          /* shouldCast */
        ] = H, F[
          1
          /* shouldCastTrue */
        ] = A, (H || _e(F, "default")) && r.push(b);
      }
    }
  const g = [o, r];
  return xe(e) && s.set(e, g), g;
}
function Vl(e) {
  return e[0] !== "$" && !kn(e);
}
const yl = (e) => e === "_" || e === "_ctx" || e === "$stable", bl = (e) => re(e) ? e.map(_t) : [_t(e)], xa = (e, t, n) => {
  if (t._n)
    return t;
  const s = Ys((...l) => bl(t(...l)), n);
  return s._c = !1, s;
}, _o = (e, t, n) => {
  const s = e._ctx;
  for (const l in e) {
    if (yl(l)) continue;
    const i = e[l];
    if (pe(i))
      t[l] = xa(l, i, s);
    else if (i != null) {
      const o = bl(i);
      t[l] = () => o;
    }
  }
}, wo = (e, t) => {
  const n = bl(t);
  e.slots.default = () => n;
}, ko = (e, t, n) => {
  for (const s in t)
    (n || !yl(s)) && (e[s] = t[s]);
}, Ca = (e, t, n) => {
  const s = e.slots = mo();
  if (e.vnode.shapeFlag & 32) {
    const l = t._;
    l ? (ko(s, t, n), n && xi(s, "_", l, !0)) : _o(t, s);
  } else t && wo(e, t);
}, Sa = (e, t, n) => {
  const { vnode: s, slots: l } = e;
  let i = !0, o = $e;
  if (s.shapeFlag & 32) {
    const r = t._;
    r ? n && r === 1 ? i = !1 : ko(l, t, n) : (i = !t.$stable, _o(t, l)), o = t;
  } else t && (wo(e, t), o = { default: 1 });
  if (i)
    for (const r in l)
      !yl(r) && o[r] == null && delete l[r];
}, Xe = Pa;
function $a(e) {
  return Ma(e);
}
function Ma(e, t) {
  const n = gs();
  n.__VUE__ = !0;
  const {
    insert: s,
    remove: l,
    patchProp: i,
    createElement: o,
    createText: r,
    createComment: u,
    setText: g,
    setElementText: v,
    parentNode: b,
    nextSibling: x,
    setScopeId: F = St,
    insertStaticContent: N
  } = e, H = (m, d, y, $ = null, h = null, w = null, C = void 0, _ = null, c = !!d.dynamicChildren) => {
    if (m === d)
      return;
    m && !en(m, d) && ($ = Ge(m), ge(m, h, w, !0), m = null), d.patchFlag === -2 && (c = !1, d.dynamicChildren = null), d.dynamicChildren && m && m.dynamicChildren && m.dynamicChildren.hasOnce && (d.dynamicChildren === tn && (d.dynamicChildren = []), d.dynamicChildren.hasOnce = !0);
    const { type: f, ref: k, shapeFlag: p } = d;
    switch (f) {
      case Ss:
        A(m, d, y, $);
        break;
      case ze:
        K(m, d, y, $);
        break;
      case Tn:
        m == null && I(d, y, $, C);
        break;
      case de:
        T(
          m,
          d,
          y,
          $,
          h,
          w,
          C,
          _,
          c
        );
        break;
      default:
        p & 1 ? J(
          m,
          d,
          y,
          $,
          h,
          w,
          C,
          _,
          c
        ) : p & 6 ? ae(
          m,
          d,
          y,
          $,
          h,
          w,
          C,
          _,
          c
        ) : (p & 64 || p & 128) && f.process(
          m,
          d,
          y,
          $,
          h,
          w,
          C,
          _,
          c,
          Ne
        );
    }
    k != null && h ? Sn(k, m && m.ref, w, d || m, !d) : k == null && m && m.ref != null && Sn(m.ref, null, w, m, !0);
  }, A = (m, d, y, $) => {
    if (m == null)
      s(
        d.el = r(d.children),
        y,
        $
      );
    else {
      const h = d.el = m.el;
      d.children !== m.children && g(h, d.children);
    }
  }, K = (m, d, y, $) => {
    m == null ? s(
      d.el = u(d.children || ""),
      y,
      $
    ) : d.el = m.el;
  }, I = (m, d, y, $) => {
    [m.el, m.anchor] = N(
      m.children,
      d,
      y,
      $,
      m.el,
      m.anchor
    );
  }, z = ({ el: m, anchor: d }, y, $) => {
    let h;
    for (; m && m !== d; )
      h = x(m), s(m, y, $), m = h;
    s(d, y, $);
  }, R = ({ el: m, anchor: d }) => {
    let y;
    for (; m && m !== d; )
      y = x(m), l(m), m = y;
    l(d);
  }, J = (m, d, y, $, h, w, C, _, c) => {
    if (d.type === "svg" ? C = "svg" : d.type === "math" && (C = "mathml"), m == null)
      U(
        d,
        y,
        $,
        h,
        w,
        C,
        _,
        c
      );
    else {
      const f = m.el && m.el._isVueCE ? m.el : null;
      try {
        f && f._beginPatch(), O(
          m,
          d,
          h,
          w,
          C,
          _,
          c
        );
      } finally {
        f && f._endPatch();
      }
    }
  }, U = (m, d, y, $, h, w, C, _) => {
    let c, f;
    const { props: k, shapeFlag: p, transition: j, dirs: Z } = m;
    if (c = m.el = o(
      m.type,
      w,
      k && k.is,
      k
    ), p & 8 ? v(c, m.children) : p & 16 && V(
      m.children,
      c,
      null,
      $,
      h,
      Is(m, w),
      C,
      _
    ), Z && Jt(m, null, $, "created"), te(c, m, m.scopeId, C, $), k) {
      for (const ye in k)
        ye !== "value" && !kn(ye) && i(c, ye, null, k[ye], w, $);
      "value" in k && i(c, "value", null, k.value, w), (f = k.onVnodeBeforeMount) && mt(f, $, m);
    }
    Z && Jt(m, null, $, "beforeMount");
    const ve = Ea(h, j);
    ve ? j.beforeEnter(c) : j && !j.persisted && (c[Aa] = !0), s(c, d, y), ((f = k && k.onVnodeMounted) || ve || Z) && Xe(() => {
      f && mt(f, $, m), ve && j.enter(c), Z && Jt(m, null, $, "mounted");
    }, h);
  }, te = (m, d, y, $, h) => {
    if (y && F(m, y), $)
      for (let w = 0; w < $.length; w++)
        F(m, $[w]);
    if (h) {
      let w = h.subTree;
      if (d === w || So(w.type) && (w.ssContent === d || w.ssFallback === d)) {
        const C = h.vnode;
        te(
          m,
          C,
          C.scopeId,
          C.slotScopeIds,
          h.parent
        );
      }
    }
  }, V = (m, d, y, $, h, w, C, _, c = 0) => {
    for (let f = c; f < m.length; f++) {
      const k = m[f] = _ ? wt(m[f]) : _t(m[f]);
      H(
        null,
        k,
        d,
        y,
        $,
        h,
        w,
        C,
        _
      );
    }
  }, O = (m, d, y, $, h, w, C) => {
    const _ = d.el = m.el;
    let { patchFlag: c, dynamicChildren: f, dirs: k } = d;
    c |= m.patchFlag & 16;
    const p = m.props || $e, j = d.props || $e;
    let Z;
    if (y && Yt(y, !1), (Z = j.onVnodeBeforeUpdate) && mt(Z, y, d, m), k && Jt(d, m, y, "beforeUpdate"), y && Yt(y, !0), // #6385 the old vnode may be a user-wrapped non-isomorphic block
    // Force full diff when block metadata is unstable.
    f && (!m.dynamicChildren || m.dynamicChildren.length !== f.length) && (c = 0, C = !1, f = null), (p.innerHTML && j.innerHTML == null || p.textContent && j.textContent == null) && v(_, ""), f ? D(
      m.dynamicChildren,
      f,
      _,
      y,
      $,
      Is(d, h),
      w
    ) : C || ee(
      m,
      d,
      _,
      null,
      y,
      $,
      Is(d, h),
      w,
      !1
    ), c > 0) {
      if (c & 16)
        L(_, p, j, y, h);
      else if (c & 2 && p.class !== j.class && i(_, "class", null, j.class, h), c & 4 && i(_, "style", p.style, j.style, h), c & 8) {
        const ve = d.dynamicProps;
        for (let ye = 0; ye < ve.length; ye++) {
          const we = ve[ye], Oe = p[we], De = j[we];
          (De !== Oe || we === "value") && i(_, we, Oe, De, h, y);
        }
      }
      c & 1 && m.children !== d.children && v(_, d.children);
    } else !C && f == null && L(_, p, j, y, h);
    ((Z = j.onVnodeUpdated) || k) && Xe(() => {
      Z && mt(Z, y, d, m), k && Jt(d, m, y, "updated");
    }, $);
  }, D = (m, d, y, $, h, w, C) => {
    for (let _ = 0; _ < d.length; _++) {
      const c = m[_], f = d[_], k = c.el || En(c), p = (
        // oldVNode may be an errored async setup() component inside Suspense
        // which will not have a mounted element
        k && // - In the case of a Fragment, we need to provide the actual parent
        // of the Fragment itself so it can move its children.
        (c.type === de || // - In the case of different nodes, there is going to be a replacement
        // which also requires the correct parent container
        !en(c, f) || // - In the case of a component, it could contain anything.
        c.shapeFlag & 198) ? b(k) : (
          // In other cases, the parent container is not actually used so we
          // just pass the block element here to avoid a DOM parentNode call.
          y
        )
      );
      H(
        c,
        f,
        p,
        null,
        $,
        h,
        w,
        C,
        !0
      );
    }
  }, L = (m, d, y, $, h) => {
    if (d !== y) {
      if (d !== $e)
        for (const w in d)
          !kn(w) && !(w in y) && i(
            m,
            w,
            d[w],
            null,
            h,
            $
          );
      for (const w in y) {
        if (kn(w)) continue;
        const C = y[w], _ = d[w];
        C !== _ && w !== "value" && i(m, w, _, C, h, $);
      }
      "value" in y && i(m, "value", d.value, y.value, h);
    }
  }, T = (m, d, y, $, h, w, C, _, c) => {
    const f = d.el = m ? m.el : r(""), k = d.anchor = m ? m.anchor : r("");
    let { patchFlag: p, dynamicChildren: j, slotScopeIds: Z } = d;
    Z && (_ = _ ? _.concat(Z) : Z), m == null ? (s(f, y, $), s(k, y, $), V(
      // #10007
      // such fragment like `<></>` will be compiled into
      // a fragment which doesn't have a children.
      // In this case fallback to an empty array
      d.children || [],
      y,
      k,
      h,
      w,
      C,
      _,
      c
    )) : p > 0 && p & 64 && j && // #2715 the previous fragment could've been a BAILed one as a result
    // of renderSlot() with no valid children
    m.dynamicChildren && m.dynamicChildren.length === j.length ? (D(
      m.dynamicChildren,
      j,
      y,
      h,
      w,
      C,
      _
    ), // #2080 if the stable fragment has a key, it's a <template v-for> that may
    //  get moved around. Make sure all root level vnodes inherit el.
    // #2134 or if it's a component root, it may also get moved around
    // as the component is being moved.
    (d.key != null || h && d === h.subTree) && xo(
      m,
      d,
      !0
      /* shallow */
    )) : ee(
      m,
      d,
      y,
      k,
      h,
      w,
      C,
      _,
      c
    );
  }, ae = (m, d, y, $, h, w, C, _, c) => {
    d.slotScopeIds = _, m == null ? d.shapeFlag & 512 ? h.ctx.activate(
      d,
      y,
      $,
      C,
      c
    ) : oe(
      d,
      y,
      $,
      h,
      w,
      C,
      c
    ) : fe(m, d, c);
  }, oe = (m, d, y, $, h, w, C) => {
    const _ = m.component = Fa(
      m,
      $,
      h
    );
    if (xs(m) && (_.ctx.renderer = Ne), Na(_, !1, C), _.asyncDep) {
      if (h && h.registerDep(
        _,
        Q,
        C,
        w
      ), !m.el) {
        const c = _.subTree = G(ze);
        K(null, c, d, y), m.placeholder = c.el;
      }
    } else
      Q(
        _,
        m,
        d,
        y,
        h,
        w,
        C
      );
  }, fe = (m, d, y) => {
    const $ = d.component = m.component;
    if (ya(m, d, y))
      if ($.asyncDep && !$.asyncResolved) {
        d.el = m.el, d.placeholder = m.placeholder, le($, d, y);
        return;
      } else
        $.next = d, $.update();
    else
      d.el = m.el, d.placeholder = m.placeholder, $.vnode = d;
  }, Q = (m, d, y, $, h, w, C) => {
    const _ = () => {
      if (m.isMounted) {
        let { next: p, bu: j, u: Z, parent: ve, vnode: ye } = m;
        {
          const rt = Co(m);
          if (rt) {
            p && (p.el = ye.el, le(m, p, C)), rt.asyncDep.then(() => {
              const ft = () => {
                m.job.flags & 8 || (h && h.pendingBranch ? Xe(ft, h) : f());
              };
              ft.flags = 48, Xe(ft, h);
            });
            return;
          }
        }
        let we = p, Oe;
        Yt(m, !1), p ? (p.el = ye.el, le(m, p, C)) : p = ye, j && Zn(j), (Oe = p.props && p.props.onVnodeBeforeUpdate) && mt(Oe, ve, p, ye), Yt(m, !0);
        const De = Fl(m), Je = m.subTree;
        m.subTree = De, H(
          Je,
          De,
          // parent may have changed if it's in a teleport. a root that is a
          // pending async component only has its placeholder comment
          b(
            Je.el || En(Je)
          ),
          // anchor may have changed if it's in a fragment
          Ge(Je),
          m,
          h,
          w
        ), p.el = De.el, we === null && ba(m, De.el), Z && Xe(Z, h), (Oe = p.props && p.props.onVnodeUpdated) && Xe(
          () => mt(Oe, ve, p, ye),
          h
        );
      } else {
        let p;
        const { el: j, props: Z } = d, { bm: ve, m: ye, parent: we, root: Oe, type: De } = m, Je = $n(d);
        Yt(m, !1), ve && Zn(ve), !Je && (p = Z && Z.onVnodeBeforeMount) && mt(p, we, d), Yt(m, !0);
        {
          Oe.ce && Oe.ce._hasShadowRoot() && Oe.ce._injectChildStyle(
            De,
            m.parent ? m.parent.type : void 0
          );
          const rt = m.subTree = Fl(m);
          H(
            null,
            rt,
            y,
            $,
            m,
            h,
            w
          ), d.el = rt.el;
        }
        if (ye && Xe(ye, h), !Je && (p = Z && Z.onVnodeMounted)) {
          const rt = d;
          Xe(
            () => mt(p, we, rt),
            h
          );
        }
        (d.shapeFlag & 256 || we && $n(we.vnode) && we.vnode.shapeFlag & 256) && m.a && Xe(m.a, h), m.isMounted = !0, d = y = $ = null;
      }
    };
    m.scope.on();
    const c = m.effect = new Ti(_);
    m.scope.off();
    const f = m.update = c.run.bind(c), k = m.job = c.runIfDirty.bind(c);
    k.i = m, k.id = m.uid, c.scheduler = () => ws(k), Yt(m, !0), f();
  }, le = (m, d, y) => {
    d.component = m;
    const $ = m.vnode.props;
    m.vnode = d, m.next = null, wa(m, d.props, $, y), Sa(m, d.children, y), Et(), Gi(m), Tt();
  }, ee = (m, d, y, $, h, w, C, _, c = !1) => {
    const f = m && m.children, k = m ? m.shapeFlag : 0, p = d.children, { patchFlag: j, shapeFlag: Z } = d;
    if (j > 0) {
      if (j & 128) {
        se(
          f,
          p,
          y,
          $,
          h,
          w,
          C,
          _,
          c
        );
        return;
      } else if (j & 256) {
        ne(
          f,
          p,
          y,
          $,
          h,
          w,
          C,
          _,
          c
        );
        return;
      }
    }
    Z & 8 ? (k & 16 && Ce(f, h, w), p !== f && v(y, p)) : k & 16 ? Z & 16 ? se(
      f,
      p,
      y,
      $,
      h,
      w,
      C,
      _,
      c
    ) : Ce(f, h, w, !0) : (k & 8 && v(y, ""), Z & 16 && V(
      p,
      y,
      $,
      h,
      w,
      C,
      _,
      c
    ));
  }, ne = (m, d, y, $, h, w, C, _, c) => {
    m = m || tn, d = d || tn;
    const f = m.length, k = d.length, p = Math.min(f, k);
    let j;
    for (j = 0; j < p; j++) {
      const Z = d[j] = c ? wt(d[j]) : _t(d[j]);
      H(
        m[j],
        Z,
        y,
        null,
        h,
        w,
        C,
        _,
        c
      );
    }
    f > k ? Ce(
      m,
      h,
      w,
      !0,
      !1,
      p
    ) : V(
      d,
      y,
      $,
      h,
      w,
      C,
      _,
      c,
      p
    );
  }, se = (m, d, y, $, h, w, C, _, c) => {
    let f = 0;
    const k = d.length;
    let p = m.length - 1, j = k - 1;
    for (; f <= p && f <= j; ) {
      const Z = m[f], ve = d[f] = c ? wt(d[f]) : _t(d[f]);
      if (en(Z, ve))
        H(
          Z,
          ve,
          y,
          null,
          h,
          w,
          C,
          _,
          c
        );
      else
        break;
      f++;
    }
    for (; f <= p && f <= j; ) {
      const Z = m[p], ve = d[j] = c ? wt(d[j]) : _t(d[j]);
      if (en(Z, ve))
        H(
          Z,
          ve,
          y,
          null,
          h,
          w,
          C,
          _,
          c
        );
      else
        break;
      p--, j--;
    }
    if (f > p) {
      if (f <= j) {
        const Z = j + 1, ve = Z < k ? d[Z].el : $;
        for (; f <= j; )
          H(
            null,
            d[f] = c ? wt(d[f]) : _t(d[f]),
            y,
            ve,
            h,
            w,
            C,
            _,
            c
          ), f++;
      }
    } else if (f > j)
      for (; f <= p; )
        ge(m[f], h, w, !0), f++;
    else {
      const Z = f, ve = f, ye = /* @__PURE__ */ new Map();
      for (f = ve; f <= j; f++) {
        const Be = d[f] = c ? wt(d[f]) : _t(d[f]);
        Be.key != null && ye.set(Be.key, f);
      }
      let we, Oe = 0;
      const De = j - ve + 1;
      let Je = !1, rt = 0;
      const ft = new Array(De);
      for (f = 0; f < De; f++) ft[f] = 0;
      for (f = Z; f <= p; f++) {
        const Be = m[f];
        if (Oe >= De) {
          ge(Be, h, w, !0);
          continue;
        }
        let E;
        if (Be.key != null)
          E = ye.get(Be.key);
        else
          for (we = ve; we <= j; we++)
            if (ft[we - ve] === 0 && en(Be, d[we])) {
              E = we;
              break;
            }
        E === void 0 ? ge(Be, h, w, !0) : (ft[E - ve] = f + 1, E >= rt ? rt = E : Je = !0, H(
          Be,
          d[E],
          y,
          null,
          h,
          w,
          C,
          _,
          c
        ), Oe++);
      }
      const Un = Je ? Ta(ft) : tn;
      for (we = Un.length - 1, f = De - 1; f >= 0; f--) {
        const Be = ve + f, E = d[Be], P = d[Be + 1], W = Be + 1 < k ? (
          // #13559, #14173 fallback to el placeholder for unresolved async component
          P.el || En(P)
        ) : $;
        ft[f] === 0 ? H(
          null,
          E,
          y,
          W,
          h,
          w,
          C,
          _,
          c
        ) : Je && (we < 0 || f !== Un[we] ? ue(E, y, W, 2) : we--);
      }
    }
  }, ue = (m, d, y, $, h = null) => {
    const { el: w, type: C, transition: _, children: c, shapeFlag: f } = m;
    if (f & 6) {
      ue(m.component.subTree, d, y, $);
      return;
    }
    if (f & 128) {
      m.suspense.move(d, y, $);
      return;
    }
    if (f & 64) {
      C.move(m, d, y, Ne);
      return;
    }
    if (C === de) {
      s(w, d, y);
      for (let p = 0; p < c.length; p++)
        ue(c[p], d, y, $);
      s(m.anchor, d, y);
      return;
    }
    if (C === Tn) {
      z(m, d, y);
      return;
    }
    if ($ !== 2 && f & 1 && _)
      if ($ === 0)
        _.persisted && !w[nt] ? s(w, d, y) : (_.beforeEnter(w), s(w, d, y), Xe(() => _.enter(w), h));
      else {
        const { leave: p, delayLeave: j, afterLeave: Z } = _, ve = () => {
          m.ctx.isUnmounted ? l(w) : s(w, d, y);
        }, ye = () => {
          const we = w._isLeaving || !!w[nt];
          w._isLeaving && w[nt](
            !0
            /* cancelled */
          ), _.persisted && !we ? ve() : p(w, () => {
            ve(), Z && Z();
          });
        };
        j ? j(w, ve, ye) : ye();
      }
    else
      s(w, d, y);
  }, ge = (m, d, y, $ = !1, h = !1) => {
    const {
      type: w,
      props: C,
      ref: _,
      children: c,
      dynamicChildren: f,
      shapeFlag: k,
      patchFlag: p,
      dirs: j,
      cacheIndex: Z,
      memo: ve
    } = m;
    if ((p === -2 || f && f.hasOnce) && (h = !1), _ != null && (Et(), Sn(_, null, y, m, !0), Tt()), Z != null && (!m.ctx || m.ctx === d) && (d.renderCache[Z] = void 0), k & 256 && d.ctx.deactivate(m))
      return;
    const ye = k & 1 && j, we = !$n(m);
    let Oe;
    if (we && (Oe = C && C.onVnodeBeforeUnmount) && mt(Oe, d, m), k & 6)
      Ee(m.component, y, $);
    else {
      if (k & 128) {
        m.suspense.unmount(y, $);
        return;
      }
      ye && Jt(m, null, d, "beforeUnmount"), k & 64 ? m.type.remove(
        m,
        d,
        y,
        Ne,
        $
      ) : f && // #5154
      // when v-once is used inside a block, setBlockTracking(-1) marks the
      // parent block with hasOnce: true
      // so that it doesn't take the fast path during unmount - otherwise
      // components nested in v-once are never unmounted.
      !f.hasOnce && // #1153: fast path should not be taken for non-stable (v-for) fragments
      (w !== de || p > 0 && p & 64) ? Ce(
        f,
        d,
        y,
        !1,
        !0
      ) : (w === de && p & 384 || !h && k & 16) && Ce(c, d, y), $ && me(m);
    }
    const De = ve != null && Z == null;
    (we && (Oe = C && C.onVnodeUnmounted) || ye || De) && Xe(() => {
      Oe && mt(Oe, d, m), ye && Jt(m, null, d, "unmounted"), De && (m.el = null);
    }, y);
  }, me = (m) => {
    const { type: d, el: y, anchor: $, transition: h } = m, w = d === de;
    if (w && !h) {
      Ie(y, $);
      return;
    }
    if (d === Tn) {
      R(m), h && !h.persisted && h.afterLeave && h.afterLeave();
      return;
    }
    const C = w ? Ln(m) : m, _ = () => {
      w ? b(y) && Ie(y, $) : l(y), h && !h.persisted && h.afterLeave && h.afterLeave();
    };
    if (C && C.shapeFlag & 1 && h && !h.persisted) {
      const { leave: c, delayLeave: f } = h, k = C.el, p = () => c(k, _);
      f ? f(k, _, p) : p();
    } else
      _();
  }, Ie = (m, d) => {
    let y;
    for (; m !== d; )
      y = x(m), l(m), m = y;
    l(d);
  }, Ee = (m, d, y) => {
    const { bum: $, scope: h, job: w, subTree: C, um: _, m: c, a: f } = m;
    Hl(c), Hl(f), $ && Zn($), h.stop(), w ? (w.flags |= 8, ge(C, m, d, y)) : C && (C.transition = m.vnode.transition, ge(C, m, d, y)), _ && Xe(_, d);
    const k = () => {
      m.isUnmounted = !0;
    };
    k.flags = 16, Xe(k, d);
  }, Ce = (m, d, y, $ = !1, h = !1, w = 0) => {
    for (let C = w; C < m.length; C++)
      ge(m[C], d, y, $, h);
  }, Ge = (m) => {
    if (m.shapeFlag & 6)
      return Ge(m.component.subTree);
    if (m.shapeFlag & 128)
      return m.suspense.next();
    const d = x(m.anchor || m.el), y = d && d[Br];
    return y ? x(y) : d;
  }, ke = (m, d, y) => {
    const $ = m && d._vnode ? void 0 : m && m.component ? m.component.uid : ja();
    jr(() => {
      m == null ? d._vnode && ge(d._vnode, null, null, !0) : H(
        d._vnode || null,
        m,
        d,
        null,
        null,
        null,
        y
      ), d._vnode = m;
    }, $);
  }, Ne = {
    p: H,
    um: ge,
    m: ue,
    r: me,
    mt: oe,
    mc: V,
    pc: ee,
    pbc: D,
    n: Ge,
    o: e
  };
  return {
    render: ke,
    hydrate: void 0,
    createApp: da(ke)
  };
}
function Is({ type: e, props: t }, n) {
  return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n;
}
function Yt({ effect: e, job: t }, n) {
  n ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function Ea(e, t) {
  return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function xo(e, t, n = !1) {
  const s = e.children, l = t.children;
  if (re(s) && re(l))
    for (let i = 0; i < s.length; i++) {
      const o = s[i];
      let r = l[i];
      r.shapeFlag & 1 && !r.dynamicChildren && ((r.patchFlag <= 0 || r.patchFlag === 32) && (r = l[i] = wt(l[i]), r.el = o.el), !n && r.patchFlag !== -2 && xo(o, r)), r.type === Ss && (r.patchFlag === -1 && (r = l[i] = wt(r)), r.el = o.el), r.type === Tn && (r = l[i] = wt(r), r.el = o.el, r.anchor = o.anchor), r.type === ze && !r.el && (r.el = o.el);
    }
}
function Ta(e) {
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
function Co(e) {
  const t = e.subTree.component;
  if (t)
    return t.asyncDep && !t.asyncResolved ? t : Co(t);
}
function Hl(e) {
  if (e)
    for (let t = 0; t < e.length; t++)
      e[t].flags |= 8;
}
function En(e) {
  if (e.placeholder)
    return e.placeholder;
  const t = e.component;
  if (t)
    return En(t.subTree);
  const n = e.suspense;
  return n && n.activeBranch ? En(n.activeBranch) : null;
}
const So = (e) => e.__isSuspense, Aa = /* @__PURE__ */ Symbol("_deferredEnter");
function Pa(e, t) {
  t && t.pendingBranch ? re(e) ? t.effects.push(...e) : t.effects.push(e) : Dr(e);
}
const de = /* @__PURE__ */ Symbol.for("v-fgt"), Ss = /* @__PURE__ */ Symbol.for("v-txt"), ze = /* @__PURE__ */ Symbol.for("v-cmt"), Tn = /* @__PURE__ */ Symbol.for("v-stc"), ln = [];
let lt = null;
function S(e = !1) {
  ln.push(lt = e ? null : []);
}
function $o() {
  ln.pop(), lt = ln[ln.length - 1] || null;
}
let Rn = 1;
function rs(e, t = !1) {
  Rn += e, e < 0 && lt && t && (lt.hasOnce = !0);
}
function Mo(e) {
  return e.dynamicChildren = Rn > 0 ? lt || tn : null, $o(), Rn > 0 && lt && lt.push(e), e;
}
function M(e, t, n, s, l, i) {
  return Mo(
    a(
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
function xt(e, t, n, s, l) {
  return Mo(
    G(
      e,
      t,
      n,
      s,
      l,
      !0
    )
  );
}
function In(e) {
  return e ? e.__v_isVNode === !0 : !1;
}
function en(e, t) {
  return e.type === t.type && e.key === t.key;
}
const Eo = ({ key: e }) => e ?? null, es = ({
  ref: e,
  ref_key: t,
  ref_for: n
}) => (typeof e == "number" && (e = "" + e), e != null ? Ae(e) || /* @__PURE__ */ He(e) || pe(e) ? { i: st, r: e, k: t, f: !!n } : e : null);
function a(e, t = null, n = null, s = 0, l = null, i = e === de ? 0 : 1, o = !1, r = !1) {
  const u = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e,
    props: t,
    key: t && Eo(t),
    ref: t && es(t),
    scopeId: Xi,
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
    ctx: st
  };
  return r ? (as(u, n), i & 128 && e.normalize(u)) : n && (u.shapeFlag |= Ae(n) ? 8 : 16), Rn > 0 && // avoid a block node from tracking itself
  !o && // has current parent block
  lt && // presence of a patch flag indicates this node needs patching on updates.
  // component nodes also should always be patched, because even if the
  // component doesn't need to update, it needs to persist the instance on to
  // the next vnode so that it can be properly unmounted later.
  (u.patchFlag > 0 || i & 6) && // the EVENTS flag is only for hydration and if it is the only flag, the
  // vnode should not be considered dynamic due to handler caching.
  u.patchFlag !== 32 && lt.push(u), u;
}
const G = La;
function La(e, t = null, n = null, s = 0, l = null, i = !1) {
  if ((!e || e === ro) && (e = ze), In(e)) {
    const r = zt(
      e,
      t,
      !0
      /* mergeRef: true */
    );
    if (n && as(r, n), Rn > 0 && !i && lt) {
      const u = r.shapeFlag & 6 ? lt.indexOf(e) : -1;
      u > -1 ? lt[u] = r : lt.push(r);
    }
    return r.patchFlag = -2, r;
  }
  if (qa(e) && (e = e.__vccOpts), t) {
    t = Oa(t);
    let { class: r, style: u } = t;
    r && !Ae(r) && (t.class = We(r)), xe(u) && (/* @__PURE__ */ vl(u) && !re(u) && (u = Re({}, u)), t.style = $t(u));
  }
  const o = Ae(e) ? 1 : So(e) ? 128 : ks(e) ? 64 : xe(e) ? 4 : pe(e) ? 2 : 0;
  return a(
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
function Oa(e) {
  return e ? /* @__PURE__ */ vl(e) ? Re({}, e) : go(e) ? Re({}, e[Oo] || e) : e : null;
}
function zt(e, t, n = !1, s = !1) {
  const { props: l, ref: i, patchFlag: o, children: r, transition: u } = e, g = t ? Ia(l || {}, t) : l, v = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e.type,
    props: g,
    key: g && Eo(g),
    ref: t && t.ref ? (
      // #2078 in the case of <component :is="vnode" ref="extra"/>
      // if the vnode itself already has a ref, cloneVNode will need to merge
      // the refs so the single vnode can be set on multiple refs
      n && i ? re(i) ? i.concat(es(t)) : [i, es(t)] : es(t)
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
    patchFlag: t && e.type !== de ? o === -1 ? 16 : o | 16 : o,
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
    ssContent: e.ssContent && zt(e.ssContent),
    ssFallback: e.ssFallback && zt(e.ssFallback),
    placeholder: e.placeholder,
    el: e.el,
    anchor: e.anchor,
    ctx: e.ctx,
    ce: e.ce,
    cacheIndex: e.cacheIndex
  };
  return u && s && sn(
    v,
    u.clone(v)
  ), v;
}
function ce(e = " ", t = 0) {
  return G(Ss, null, e, t);
}
function Ra(e, t) {
  const n = G(Tn, null, e);
  return n.staticCount = t, n;
}
function X(e = "", t = !1) {
  return t ? (S(), xt(ze, null, e)) : G(ze, null, e);
}
function _t(e) {
  return e == null || typeof e == "boolean" ? G(ze) : re(e) ? G(
    de,
    null,
    // #3666, avoid reference pollution when reusing vnode
    e.slice()
  ) : In(e) ? wt(e) : G(Ss, null, String(e));
}
function wt(e) {
  return e.el === null && e.patchFlag !== -1 || e.memo ? e : zt(e);
}
function as(e, t) {
  let n = 0;
  const { shapeFlag: s } = e;
  if (t == null)
    t = null;
  else if (re(t))
    n = 16;
  else if (typeof t == "object")
    if (s & 65) {
      const l = t.default;
      l && (l._c && (l._d = !1), as(e, l()), l._c && (l._d = !0));
      return;
    } else {
      n = 32;
      const l = t._;
      !l && !go(t) ? t._ctx = st : l === 3 && st && (st.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
    }
  else if (pe(t)) {
    if (s & 65) {
      as(e, { default: t });
      return;
    }
    t = { default: t, _ctx: st }, n = 32;
  } else
    t = String(t), s & 64 ? (n = 16, t = [ce(t)]) : n = 8;
  e.children = t, e.shapeFlag |= n;
}
function Ia(...e) {
  const t = {};
  for (let n = 0; n < e.length; n++) {
    const s = e[n];
    for (const l in s)
      if (l === "class")
        t.class !== s.class && (t.class = We([t.class, s.class]));
      else if (l === "style")
        t.style = $t([t.style, s.style]);
      else if (ps(l)) {
        const i = t[l], o = s[l];
        o && i !== o && !(re(i) && i.includes(o)) ? t[l] = i ? [].concat(i, o) : o : o == null && i == null && // mergeProps({ 'onUpdate:modelValue': undefined }) should not retain
        // the model listener.
        !hs(l) && (t[l] = o);
      } else l !== "" && (t[l] = s[l]);
  }
  return t;
}
function mt(e, t, n, s = null) {
  ct(e, t, 7, [
    n,
    s
  ]);
}
const Da = /* @__PURE__ */ co();
let To = 0;
function ja() {
  return To;
}
function Fa(e, t, n) {
  const s = e.type, l = (t ? t.appContext : e.appContext) || Da, i = {
    uid: To++,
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
    scope: new Mi(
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
    propsOptions: bo(s, l),
    emitsOptions: fo(s, l),
    // emit
    emit: null,
    // to be set immediately
    emitted: null,
    // props default value
    propsDefaults: $e,
    // inheritAttrs
    inheritAttrs: s.inheritAttrs,
    // state
    ctx: $e,
    data: $e,
    props: $e,
    attrs: $e,
    slots: $e,
    refs: $e,
    setupState: $e,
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
  return i.ctx = { _: i }, i.root = t ? t.root : i, i.emit = ha.bind(null, i), e.ce && e.ce(i), i;
}
let Ke = null;
const Ao = () => Ke || st;
let us, Dn;
{
  const e = gs(), t = (n, s) => {
    let l;
    return (l = e[n]) || (l = e[n] = []), l.push(s), (i) => {
      l.length > 1 ? l.forEach((o) => o(i)) : l[0](i);
    };
  };
  us = t(
    "__VUE_INSTANCE_SETTERS__",
    (n) => Ke = n
  ), Dn = t(
    "__VUE_SSR_SETTERS__",
    (n) => jn = n
  );
}
const Bn = (e) => {
  const t = Ke;
  return us(e), e.scope.on(), () => {
    e.scope.off(), us(t);
  };
}, Bl = () => {
  Ke && Ke.scope.off(), us(null);
};
function Po(e) {
  return e.vnode.shapeFlag & 4;
}
let jn = !1;
function Na(e, t = !1, n = !1) {
  t && Dn(t);
  const { props: s, children: l } = e.vnode, i = Po(e);
  _a(e, s, i, t), Ca(e, l, n || t);
  const o = i ? Va(e, t) : void 0;
  return t && Dn(!1), o;
}
function Va(e, t) {
  const n = e.type;
  e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, ia);
  const { setup: s } = n;
  if (s) {
    Et();
    const l = e.setupContext = s.length > 1 ? Ba(e) : null, i = Bn(e), o = Hn(
      s,
      e,
      0,
      [
        e.props,
        l
      ]
    ), r = _i(o);
    if (Tt(), i(), (r || e.sp) && !$n(e) && lo(e), r) {
      if (o.then(Bl, Bl), t)
        return o.then((u) => {
          Dn(!0);
          try {
            Ul(e, u, t);
          } finally {
            Dn(!1);
          }
        }).catch((u) => {
          _s(u, e, 0, void 0, !0), e.ssrRender = (g, v) => v("<!---->");
        });
      e.asyncDep = o;
    } else
      Ul(e, o);
  } else
    Lo(e);
}
function Ul(e, t, n) {
  pe(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : xe(t) && (e.setupState = Ki(t)), Lo(e);
}
function Lo(e, t, n) {
  const s = e.type;
  e.render || (e.render = s.render || St);
  {
    const l = Bn(e);
    Et();
    try {
      oa(e);
    } finally {
      Tt(), l();
    }
  }
}
const Oo = /* @__PURE__ */ Symbol(), Ha = {
  get(e, t) {
    return Ue(e, "get", ""), t === Oo ? e : e[t];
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
function $s(e) {
  return e.exposed ? e.exposeProxy || (e.exposeProxy = new Proxy(Ki(Mr(e.exposed)), {
    get(t, n) {
      if (n in t)
        return t[n];
      if (n in Mn)
        return Mn[n](e);
    },
    has(t, n) {
      return n in t || n in Mn;
    }
  })) : e.proxy;
}
function Ua(e, t = !0) {
  return pe(e) ? e.displayName || e.name : e.name || t && e.__name;
}
function qa(e) {
  return pe(e) && "__vccOpts" in e;
}
const Te = (e, t) => /* @__PURE__ */ Pr(e, t, jn);
function cs(e, t, n) {
  try {
    rs(-1);
    const s = arguments.length;
    return s === 2 ? xe(t) && !re(t) ? In(t) ? G(e, null, [t]) : G(e, t) : G(e, null, t) : (s > 3 ? n = Array.prototype.slice.call(arguments, 2) : s === 3 && In(n) && (n = [n]), G(e, t, n));
  } finally {
    rs(1);
  }
}
const Ka = "3.5.48";
let nl;
const ql = typeof window < "u" && window.trustedTypes;
if (ql)
  try {
    nl = /* @__PURE__ */ ql.createPolicy("vue", {
      createHTML: (e) => e
    });
  } catch {
  }
const Ro = nl ? (e) => nl.createHTML(e) : (e) => e, Wa = "http://www.w3.org/2000/svg", za = "http://www.w3.org/1998/Math/MathML", Lt = typeof document < "u" ? document : null, Kl = Lt && /* @__PURE__ */ Lt.createElement("template"), Ga = {
  insert: (e, t, n) => {
    t.insertBefore(e, n || null);
  },
  remove: (e) => {
    const t = e.parentNode;
    t && t.removeChild(e);
  },
  createElement: (e, t, n, s) => {
    const l = t === "svg" ? Lt.createElementNS(Wa, e) : t === "mathml" ? Lt.createElementNS(za, e) : n ? Lt.createElement(e, { is: n }) : Lt.createElement(e);
    return e === "select" && s && s.multiple != null && l.setAttribute("multiple", s.multiple), l;
  },
  createText: (e) => Lt.createTextNode(e),
  createComment: (e) => Lt.createComment(e),
  setText: (e, t) => {
    e.nodeValue = t;
  },
  setElementText: (e, t) => {
    e.textContent = t;
  },
  parentNode: (e) => e.parentNode,
  nextSibling: (e) => e.nextSibling,
  querySelector: (e) => Lt.querySelector(e),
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
      Kl.innerHTML = Ro(
        s === "svg" ? `<svg>${e}</svg>` : s === "mathml" ? `<math>${e}</math>` : e
      );
      const r = Kl.content;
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
}, Ht = "transition", gn = "animation", Fn = /* @__PURE__ */ Symbol("_vtc"), Io = {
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
}, Ja = /* @__PURE__ */ Re(
  {},
  eo,
  Io
), Ya = (e) => (e.displayName = "Transition", e.props = Ja, e), Wl = /* @__PURE__ */ Ya(
  (e, { slots: t }) => cs(Kr, Xa(e), t)
), Xt = (e, t = []) => {
  re(e) ? e.forEach((n) => n(...t)) : e && e(...t);
}, zl = (e) => e ? re(e) ? e.some((t) => t.length > 1) : e.length > 1 : !1;
function Xa(e) {
  const t = {};
  for (const T in e)
    T in Io || (t[T] = e[T]);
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
    appearToClass: v = r,
    leaveFromClass: b = `${n}-leave-from`,
    leaveActiveClass: x = `${n}-leave-active`,
    leaveToClass: F = `${n}-leave-to`
  } = e, N = Za(l), H = N && N[0], A = N && N[1], {
    onBeforeEnter: K,
    onEnter: I,
    onEnterCancelled: z,
    onLeave: R,
    onLeaveCancelled: J,
    onBeforeAppear: U = K,
    onAppear: te = I,
    onAppearCancelled: V = z
  } = t, O = (T, ae, oe, fe) => {
    T._enterResolve = void 0, T._enterCancelled = fe, Zt(T, ae ? v : r), Zt(T, ae ? g : o), oe && oe();
  }, D = (T, ae) => {
    T._leaveResolve = void 0, T._isLeaving = !1, Zt(T, b), Zt(T, F), Zt(T, x), ae && ae();
  }, L = (T) => (ae, oe) => {
    const fe = T ? te : I, Q = () => {
      ae._enterResolve === Q && O(ae, T, oe);
    };
    ae._enterResolve = Q, Xt(fe, [ae, Q]), Gl(() => {
      Zt(ae, T ? u : i), ae._enterResolve === Q && (Pt(ae, T ? v : r), zl(fe) || Jl(ae, s, H, Q));
    });
  };
  return Re(t, {
    onBeforeEnter(T) {
      Xt(K, [T]), Pt(T, i), Pt(T, o);
    },
    onBeforeAppear(T) {
      Xt(U, [T]), Pt(T, u), Pt(T, g);
    },
    onEnter: L(!1),
    onAppear: L(!0),
    onLeave(T, ae) {
      T._isLeaving = !0;
      const oe = () => {
        T._leaveResolve === oe && D(T, ae);
      };
      T._leaveResolve = oe, Pt(T, b), T._enterCancelled ? (Pt(T, x), Zl(T)) : (Zl(T), Pt(T, x)), Gl(() => {
        T._leaveResolve === oe && (Zt(T, b), Pt(T, F), zl(R) || Jl(T, s, A, oe));
      }), Xt(R, [T, oe]);
    },
    onEnterCancelled(T) {
      O(T, !1, void 0, !0), Xt(z, [T]);
    },
    onAppearCancelled(T) {
      O(T, !0, void 0, !0), Xt(V, [T]);
    },
    onLeaveCancelled(T) {
      D(T), Xt(J, [T]);
    }
  });
}
function Za(e) {
  if (e == null)
    return null;
  if (xe(e))
    return [Ds(e.enter), Ds(e.leave)];
  {
    const t = Ds(e);
    return [t, t];
  }
}
function Ds(e) {
  return Qo(e);
}
function Pt(e, t) {
  t.split(/\s+/).forEach((n) => n && e.classList.add(n)), (e[Fn] || (e[Fn] = /* @__PURE__ */ new Set())).add(t);
}
function Zt(e, t) {
  t.split(/\s+/).forEach((s) => s && e.classList.remove(s));
  const n = e[Fn];
  n && (n.delete(t), n.size || (e[Fn] = void 0));
}
function Gl(e) {
  requestAnimationFrame(() => {
    requestAnimationFrame(e);
  });
}
let Qa = 0;
function Jl(e, t, n, s) {
  const l = e._endId = ++Qa, i = () => {
    l === e._endId && s();
  };
  if (n != null)
    return setTimeout(i, n);
  const { type: o, timeout: r, propCount: u } = eu(e, t);
  if (!o)
    return s();
  const g = o + "end";
  let v = 0;
  const b = () => {
    e.removeEventListener(g, x), i();
  }, x = (F) => {
    F.target === e && ++v >= u && b();
  };
  setTimeout(() => {
    v < u && b();
  }, r + 1), e.addEventListener(g, x);
}
function eu(e, t) {
  const n = window.getComputedStyle(e), s = (N) => (n[N] || "").split(", "), l = s(`${Ht}Delay`), i = s(`${Ht}Duration`), o = Yl(l, i), r = s(`${gn}Delay`), u = s(`${gn}Duration`), g = Yl(r, u);
  let v = null, b = 0, x = 0;
  t === Ht ? o > 0 && (v = Ht, b = o, x = i.length) : t === gn ? g > 0 && (v = gn, b = g, x = u.length) : (b = Math.max(o, g), v = b > 0 ? o > g ? Ht : gn : null, x = v ? v === Ht ? i.length : u.length : 0);
  const F = v === Ht && /\b(?:transform|all)(?:,|$)/.test(
    s(`${Ht}Property`).toString()
  );
  return {
    type: v,
    timeout: b,
    propCount: x,
    hasTransform: F
  };
}
function Yl(e, t) {
  for (; e.length < t.length; )
    e = e.concat(e);
  return Math.max(...t.map((n, s) => Xl(n) + Xl(e[s])));
}
function Xl(e) {
  return e === "auto" ? 0 : Number(e.slice(0, -1).replace(",", ".")) * 1e3;
}
function Zl(e) {
  return (e ? e.ownerDocument : document).body.offsetHeight;
}
function tu(e, t, n) {
  const s = e[Fn];
  s && (t = (t ? [t, ...s] : [...s]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
}
const fs = /* @__PURE__ */ Symbol("_vod"), Do = /* @__PURE__ */ Symbol("_vsh"), nu = {
  // used for prop mismatch check during hydration
  name: "show",
  beforeMount(e, { value: t }, n) {
    e[fs] = su(e, n);
    const { transition: s } = n;
    s && t ? s.beforeEnter(e) : yn(e, t);
  },
  mounted(e, { value: t }, { transition: n }) {
    n && t && n.enter(e);
  },
  updated(e, { value: t, oldValue: n }, { transition: s }) {
    !t != !n && (s ? t ? (s.beforeEnter(e), yn(e, !0), s.enter(e)) : s.leave(e, () => {
      yn(e, !1);
    }) : yn(e, t));
  },
  beforeUnmount(e, { value: t }) {
    yn(e, t);
  }
};
function yn(e, t) {
  e.style.display = t ? e[fs] : "none", e[Do] = !t;
}
let zn;
function su(e, { props: t }) {
  let n = e.style.display;
  const s = t && t.style;
  return n === "none" && s && (jo(zn || (zn = document.createElement("div")), null, s), n = zn.style.display, zn.style.cssText = ""), n === "none" ? "" : n;
}
const lu = /* @__PURE__ */ Symbol(""), iu = /(?:^|;)\s*display\s*:/;
function jo(e, t, n) {
  const s = e.style, l = Ae(n);
  let i = !1;
  if (n && !l) {
    if (t)
      if (Ae(t))
        for (const o of t.split(";")) {
          const r = o.slice(0, o.indexOf(":")).trim();
          n[r] == null && wn(s, r, "");
        }
      else
        for (const o in t)
          n[o] == null && wn(s, o, "");
    for (const o in n) {
      o === "display" && (i = !0);
      const r = n[o];
      r != null ? ru(
        e,
        o,
        !Ae(t) && t ? t[o] : void 0,
        r
      ) || wn(s, o, r) : wn(s, o, "");
    }
  } else if (l) {
    if (t !== n) {
      const o = s[lu];
      o && (n += ";" + o), s.cssText = n, i = iu.test(n);
    }
  } else t && e.removeAttribute("style");
  fs in e && ((!l || t !== n) && (e[fs] = i ? s.display : ""), e[Do] && (s.display = "none"));
}
const Gn = /\s*!important$/;
function wn(e, t, n) {
  if (re(n))
    n.forEach((s) => wn(e, t, s));
  else if (n == null && (n = ""), t.startsWith("--"))
    Gn.test(n) ? e.setProperty(t, n.replace(Gn, ""), "important") : e.setProperty(t, n);
  else {
    const s = ou(e, t);
    Gn.test(n) ? e.setProperty(
      Gt(s),
      n.replace(Gn, ""),
      "important"
    ) : e[s] = n;
  }
}
const Ql = ["Webkit", "Moz", "ms"], js = {};
function ou(e, t) {
  const n = js[t];
  if (n)
    return n;
  let s = et(t);
  if (s !== "filter" && s in e)
    return js[t] = s;
  s = ms(s);
  for (let l = 0; l < Ql.length; l++) {
    const i = Ql[l] + s;
    if (i in e)
      return js[t] = i;
  }
  return t;
}
function ru(e, t, n, s) {
  return e.tagName === "TEXTAREA" && (t === "width" || t === "height") && Ae(s) && n === s;
}
const ei = "http://www.w3.org/1999/xlink";
function ti(e, t, n, s, l, i = ir(t)) {
  s && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(ei, t.slice(6, t.length)) : e.setAttributeNS(ei, t, n) : n == null || i && !Ci(n) ? e.removeAttribute(t) : e.setAttribute(
    t,
    i ? "" : Mt(n) ? String(n) : n
  );
}
function ni(e, t, n, s, l) {
  if (t === "innerHTML" || t === "textContent") {
    n != null && (e[t] = t === "innerHTML" ? Ro(n) : n);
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
    r === "boolean" ? n = Ci(n) : n == null && r === "string" ? (n = "", o = !0) : r === "number" && (n = 0, o = !0);
  }
  try {
    e[t] = n;
  } catch {
  }
  o && e.removeAttribute(l || t);
}
function Ut(e, t, n, s) {
  e.addEventListener(t, n, s);
}
function au(e, t, n, s) {
  e.removeEventListener(t, n, s);
}
const si = /* @__PURE__ */ Symbol("_vei");
function uu(e, t, n, s, l = null) {
  const i = e[si] || (e[si] = {}), o = i[t];
  if (s && o)
    o.value = s;
  else {
    const [r, u] = du(t);
    if (s) {
      const g = i[t] = vu(
        s,
        l
      );
      Ut(e, r, g, u);
    } else o && (au(e, r, o, u), i[t] = void 0);
  }
}
const cu = /(Once|Passive|Capture)$/, fu = /^on:?(?:Once|Passive|Capture)$/;
function du(e) {
  let t, n;
  for (; (n = e.match(cu)) && !fu.test(e); )
    t || (t = {}), e = e.slice(0, e.length - n[1].length), t[n[1].toLowerCase()] = !0;
  return [e[2] === ":" ? e.slice(3) : Gt(e.slice(2)), t];
}
let Fs = 0;
const pu = /* @__PURE__ */ Promise.resolve(), hu = () => Fs || (pu.then(() => Fs = 0), Fs = Date.now());
function vu(e, t) {
  const n = (s) => {
    if (!s._vts)
      s._vts = Date.now();
    else if (s._vts <= n.attached)
      return;
    const l = n.value;
    if (re(l)) {
      const i = s.stopImmediatePropagation;
      s.stopImmediatePropagation = () => {
        i.call(s), s._stopped = !0;
      };
      const o = l.slice(), r = [s];
      for (let u = 0; u < o.length && !s._stopped; u++) {
        const g = o[u];
        g && ct(
          g,
          t,
          5,
          r
        );
      }
    } else
      ct(
        l,
        t,
        5,
        [s]
      );
  };
  return n.value = e, n.attached = hu(), n;
}
const li = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // lowercase letter
e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, mu = (e, t, n, s, l, i) => {
  const o = l === "svg";
  t === "class" ? tu(e, s, o) : t === "style" ? jo(e, n, s) : ps(t) ? hs(t) || uu(e, t, n, s, i) : (t[0] === "." ? (t = t.slice(1), !0) : t[0] === "^" ? (t = t.slice(1), !1) : gu(e, t, s, o)) ? (ni(e, t, s), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && ti(e, t, s, o, i, t !== "value")) : /* #11081 force set props for possible async custom element */ e._isVueCE && // #12408 check if it's declared prop or it's async custom element
  (yu(e, t) || // @ts-expect-error _def is private
  e._def.__asyncLoader && (/[A-Z]/.test(t) || !Ae(s))) ? ni(e, et(t), s, i, t) : (t === "true-value" ? e._trueValue = s : t === "false-value" && (e._falseValue = s), ti(e, t, s, o));
};
function gu(e, t, n, s) {
  if (s)
    return !!(t === "innerHTML" || t === "textContent" || t in e && li(t) && pe(n));
  if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "sandbox" && e.tagName === "IFRAME" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA")
    return !1;
  if (t === "width" || t === "height") {
    const l = e.tagName;
    if (l === "IMG" || l === "VIDEO" || l === "CANVAS" || l === "SOURCE")
      return !1;
  }
  return li(t) && Ae(n) ? !1 : t in e;
}
function yu(e, t) {
  const n = (
    // @ts-expect-error _def is private
    e._def.props
  );
  if (!n)
    return !1;
  const s = et(t);
  return Array.isArray(n) ? n.some((l) => et(l) === s) : Object.keys(n).some((l) => et(l) === s);
}
const dn = (e) => {
  const t = e.props["onUpdate:modelValue"] || !1;
  return re(t) ? (n) => Zn(t, n) : t;
};
function bu(e) {
  e.target.composing = !0;
}
function ii(e) {
  const t = e.target;
  t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
const Ct = /* @__PURE__ */ Symbol("_assign"), Jn = /* @__PURE__ */ Symbol("_initialValue");
function Ns(e, t, n) {
  return t && (e = e.trim()), n && (e = Vn(e)), e;
}
const ut = {
  created(e, { modifiers: { lazy: t, trim: n, number: s } }, l) {
    e.parentNode && (e.type === "text" ? e[Jn] = e.defaultValue.replace(/[\r\n]/g, "") : e.type === "textarea" && (e[Jn] = e.defaultValue.replace(/\r\n?/g, `
`))), e[Ct] = dn(l);
    const i = s || l.props && l.props.type === "number";
    Ut(e, t ? "change" : "input", (o) => {
      o.target.composing || e[Ct](Ns(e.value, n, i));
    }), (n || i) && Ut(e, "change", () => {
      e.value = Ns(e.value, n, i);
    }), t || (Ut(e, "compositionstart", bu), Ut(e, "compositionend", ii), Ut(e, "change", ii));
  },
  // set value on mounted so it's after min/max for type="range"
  mounted(e, { value: t, modifiers: { trim: n, number: s } }) {
    const l = t ?? "", i = e[Jn];
    delete e[Jn], i !== void 0 && (e.type === "text" || e.type === "textarea") && e.value !== i ? e[Ct](Ns(e.value, n, s)) : e.value = l;
  },
  beforeUpdate(e, { value: t, oldValue: n, modifiers: { lazy: s, trim: l, number: i } }, o) {
    if (e[Ct] = dn(o), e.composing) return;
    const r = (i || e.type === "number") && !/^0\d/.test(e.value) ? Vn(e.value) : e.value, u = t ?? "";
    if (r === u)
      return;
    const g = e.getRootNode();
    (g instanceof Document || g instanceof ShadowRoot) && g.activeElement === e && e.type !== "range" && (s && t === n || l && e.value.trim() === u) || (e.value = u);
  }
}, _u = {
  // #4096 array checkboxes need to be deep traversed
  deep: !0,
  created(e, t, n) {
    e[Ct] = dn(n), Ut(e, "change", () => {
      const s = e._modelValue, l = Nn(e), i = e.checked, o = e[Ct];
      if (re(s)) {
        const r = al(s, l), u = r !== -1;
        if (i && !u)
          o(s.concat(l));
        else if (!i && u) {
          const g = [...s];
          g.splice(r, 1), o(g);
        }
      } else if (Ft(s)) {
        const r = new Set(s);
        i ? r.add(l) : r.delete(l), o(r);
      } else
        o(Fo(e, i));
    });
  },
  // set initial checked on mount to wait for true-value/false-value
  mounted: oi,
  beforeUpdate(e, t, n) {
    e[Ct] = dn(n), oi(e, t, n);
  }
};
function oi(e, { value: t, oldValue: n }, s) {
  e._modelValue = t;
  let l;
  if (re(t))
    l = al(t, s.props.value) > -1;
  else if (Ft(t))
    l = t.has(s.props.value);
  else {
    if (t === n) return;
    l = Nt(t, Fo(e, !0));
  }
  e.checked !== l && (e.checked = l);
}
const wu = {
  // <select multiple> value need to be deep traversed
  deep: !0,
  created(e, { value: t, modifiers: { number: n } }, s) {
    e._modelValue = t, Ut(e, "change", () => {
      const l = Array.prototype.filter.call(e.options, (u) => u.selected).map(
        (u) => n ? Vn(Nn(u)) : Nn(u)
      ), i = e.multiple, o = i ? Ft(e._modelValue) ? new Set(l) : l : l[0], r = e._pendingValue = [
        i,
        i ? re(o) ? l.slice() : l : o
      ];
      try {
        e[Ct](o);
      } finally {
        Dt(() => {
          e._pendingValue === r && (e._pendingValue = void 0);
        });
      }
    }), e[Ct] = dn(s);
  },
  // set value in mounted & updated because <select> relies on its children
  // <option>s.
  mounted(e, { value: t, modifiers: { number: n } }) {
    ri(e, t, n);
  },
  beforeUpdate(e, { value: t }, n) {
    e._modelValue = t, e[Ct] = dn(n);
  },
  updated(e, { value: t, modifiers: { number: n } }) {
    const s = e._pendingValue;
    e._pendingValue = void 0, (!s || s[0] !== e.multiple || !ku(t, s[1], s[0])) && ri(e, t, n);
  }
};
function ku(e, t, n) {
  if (!n || re(e)) return Nt(e, t);
  if (Ft(e)) {
    if (e.size !== t.length) return !1;
    for (const s of t)
      if (!e.has(s)) return !1;
    return !0;
  }
  return !1;
}
function ri(e, t, n = !1) {
  const s = e.multiple, l = re(t);
  if (!(s && !l && !Ft(t))) {
    for (let i = 0, o = e.options.length; i < o; i++) {
      const r = e.options[i], u = Nn(r);
      if (s)
        if (l) {
          const g = typeof u;
          g === "string" || g === "number" ? r.selected = t.some((v) => String(v) === String(u)) : r.selected = al(t, u) > -1;
        } else
          r.selected = t.has(u) || n && typeof u == "string" && t.has(Vn(u));
      else if (Nt(Nn(r), t)) {
        e.selectedIndex !== i && (e.selectedIndex = i);
        return;
      }
    }
    !s && e.selectedIndex !== -1 && (e.selectedIndex = -1);
  }
}
function Nn(e) {
  return "_value" in e ? e._value : e.value;
}
function Fo(e, t) {
  const n = t ? "_trueValue" : "_falseValue";
  return n in e ? e[n] : t;
}
const xu = ["ctrl", "shift", "alt", "meta"], Cu = {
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
  exact: (e, t) => xu.some((n) => e[`${n}Key`] && !t.includes(n))
}, Fe = (e, t) => {
  if (!e) return e;
  const n = e._withMods || (e._withMods = {}), s = t.join(".");
  return n[s] || (n[s] = ((l, ...i) => {
    for (let o = 0; o < t.length; o++) {
      const r = Cu[t[o]];
      if (r && r(l, t)) return;
    }
    return e(l, ...i);
  }));
}, Su = {
  esc: "escape",
  space: " ",
  up: "arrow-up",
  left: "arrow-left",
  right: "arrow-right",
  down: "arrow-down",
  delete: "backspace"
}, rn = (e, t) => {
  const n = e._withKeys || (e._withKeys = {}), s = t.join("."), l = n[s];
  if (l) return l;
  const i = t.some((o) => o === "left" || o === "right");
  return n[s] = ((o) => {
    if (!("key" in o))
      return i ? e(o) : void 0;
    const r = Gt(o.key);
    if (t.some(
      (u) => u === r || Su[u] === r
    ))
      return e(o);
  });
}, $u = /* @__PURE__ */ Re({ patchProp: mu }, Ga);
let ai;
function Mu() {
  return ai || (ai = $a($u));
}
const Eu = ((...e) => {
  const t = Mu().createApp(...e), { mount: n } = t;
  return t.mount = (s) => {
    const l = Au(s);
    if (!l) return;
    const i = t._component;
    !pe(i) && !i.render && !i.template && (i.template = l.innerHTML), l.nodeType === 1 && (l.textContent = "");
    const o = n(l, !1, Tu(l));
    return l instanceof Element && (l.removeAttribute("v-cloak"), l.setAttribute("data-v-app", "")), o;
  }, t;
});
function Tu(e) {
  if (e instanceof SVGElement)
    return "svg";
  if (typeof MathMLElement == "function" && e instanceof MathMLElement)
    return "mathml";
}
function Au(e) {
  return Ae(e) ? document.querySelector(e) : e;
}
const ui = (e) => e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), Pu = (e) => e.replace(
  /^([A-Z])|[\s-_]+(\w)/g,
  (t, n, s) => s ? s.toUpperCase() : n.toLowerCase()
), Lu = (e) => {
  const t = Pu(e);
  return t.charAt(0).toUpperCase() + t.slice(1);
}, Ou = (...e) => e.filter((t, n, s) => !!t && t.trim() !== "" && s.indexOf(t) === n).join(" ").trim();
var Yn = {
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
const Ru = ({ size: e, strokeWidth: t = 2, absoluteStrokeWidth: n, color: s, iconNode: l, name: i, class: o, ...r }, { slots: u }) => cs(
  "svg",
  {
    ...Yn,
    width: e || Yn.width,
    height: e || Yn.height,
    stroke: s || Yn.stroke,
    "stroke-width": n ? Number(t) * 24 / Number(e) : t,
    class: Ou(
      "lucide",
      ...i ? [`lucide-${ui(Lu(i))}-icon`, `lucide-${ui(i)}`] : ["lucide-icon"]
    ),
    ...r
  },
  [...l.map((g) => cs(...g)), ...u.default ? [u.default()] : []]
);
const he = (e, t) => (n, { slots: s }) => cs(
  Ru,
  {
    ...n,
    iconNode: t,
    name: e
  },
  s
);
const Iu = he("arrow-down-wide-narrow", [
  ["path", { d: "m3 16 4 4 4-4", key: "1co6wj" }],
  ["path", { d: "M7 20V4", key: "1yoxec" }],
  ["path", { d: "M11 4h10", key: "1w87gc" }],
  ["path", { d: "M11 8h7", key: "djye34" }],
  ["path", { d: "M11 12h4", key: "q8tih4" }]
]);
const Vs = he("arrow-right", [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "m12 5 7 7-7 7", key: "xquz4c" }]
]);
const sl = he("arrow-up-right", [
  ["path", { d: "M7 7h10v10", key: "1tivn9" }],
  ["path", { d: "M7 17 17 7", key: "1vkiza" }]
]);
const Du = he("building-2", [
  ["path", { d: "M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z", key: "1b4qmf" }],
  ["path", { d: "M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2", key: "i71pzd" }],
  ["path", { d: "M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2", key: "10jefs" }],
  ["path", { d: "M10 6h4", key: "1itunk" }],
  ["path", { d: "M10 10h4", key: "tcdvrf" }],
  ["path", { d: "M10 14h4", key: "kelpxr" }],
  ["path", { d: "M10 18h4", key: "1ulq68" }]
]);
const No = he("check", [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]);
const ju = he("chevron-down", [
  ["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]
]);
const ll = he("chevron-left", [
  ["path", { d: "m15 18-6-6 6-6", key: "1wnfg3" }]
]);
const Fu = he("chevron-up", [
  ["path", { d: "m18 15-6-6-6 6", key: "153udz" }]
]);
const ds = he("chevron-right", [
  ["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]
]);
const ci = he("eye-off", [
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
const Vo = he("file-box", [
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
const _l = he("folder-open", [
  [
    "path",
    {
      d: "m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2",
      key: "usdka0"
    }
  ]
]);
const Nu = he("folder-search", [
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
const Vu = he("folder", [
  [
    "path",
    {
      d: "M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z",
      key: "1kt360"
    }
  ]
]);
const Hu = he("gallery-horizontal-end", [
  ["path", { d: "M2 7v10", key: "a2pl2d" }],
  ["path", { d: "M6 5v14", key: "1kq3d7" }],
  ["rect", { width: "12", height: "18", x: "10", y: "3", rx: "2", key: "13i7bc" }]
]);
const Bu = he("grid-3x3", [
  ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
  ["path", { d: "M3 9h18", key: "1pudct" }],
  ["path", { d: "M3 15h18", key: "5xshup" }],
  ["path", { d: "M9 3v18", key: "fh3hqa" }],
  ["path", { d: "M15 3v18", key: "14nvp0" }]
]);
const Ho = he("image-plus", [
  ["path", { d: "M16 5h6", key: "1vod17" }],
  ["path", { d: "M19 2v6", key: "4bpg5p" }],
  ["path", { d: "M21 11.5V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7.5", key: "1ue2ih" }],
  ["path", { d: "m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21", key: "1xmnt7" }],
  ["circle", { cx: "9", cy: "9", r: "2", key: "af1f0g" }]
]);
const Uu = he("languages", [
  ["path", { d: "m5 8 6 6", key: "1wu5hv" }],
  ["path", { d: "m4 14 6-6 2-3", key: "1k1g8d" }],
  ["path", { d: "M2 5h12", key: "or177f" }],
  ["path", { d: "M7 2h1", key: "1t2jsx" }],
  ["path", { d: "m22 22-5-10-5 10", key: "don7ne" }],
  ["path", { d: "M14 18h6", key: "1m8k6r" }]
]);
const qu = he("layers", [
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
const fi = he("library-big", [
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
const di = he("loader-circle", [
  ["path", { d: "M21 12a9 9 0 1 1-6.219-8.56", key: "13zald" }]
]);
const Ku = he("maximize-2", [
  ["path", { d: "M15 3h6v6", key: "1q9fwt" }],
  ["path", { d: "m21 3-7 7", key: "1l2asr" }],
  ["path", { d: "m3 21 7-7", key: "tjx5ai" }],
  ["path", { d: "M9 21H3v-6", key: "wtvkvv" }]
]);
const Wu = he("minimize-2", [
  ["path", { d: "m14 10 7-7", key: "oa77jy" }],
  ["path", { d: "M20 10h-6V4", key: "mjg0md" }],
  ["path", { d: "m3 21 7-7", key: "tjx5ai" }],
  ["path", { d: "M4 14h6v6", key: "rmj7iw" }]
]);
const zu = he("minus", [["path", { d: "M5 12h14", key: "1ays0h" }]]);
const Gu = he("pencil", [
  [
    "path",
    {
      d: "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",
      key: "1a8usu"
    }
  ],
  ["path", { d: "m15 5 4 4", key: "1mk7zo" }]
]);
const Hs = he("plus", [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "M12 5v14", key: "s699le" }]
]);
const Ju = he("refresh-cw", [
  ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
  ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
  ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
  ["path", { d: "M8 16H3v5", key: "1cv678" }]
]);
const Yu = he("rotate-ccw", [
  ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
  ["path", { d: "M3 3v5h5", key: "1xhq8a" }]
]);
const Xu = he("scan", [
  ["path", { d: "M3 7V5a2 2 0 0 1 2-2h2", key: "aa7l1z" }],
  ["path", { d: "M17 3h2a2 2 0 0 1 2 2v2", key: "4qcy5o" }],
  ["path", { d: "M21 17v2a2 2 0 0 1-2 2h-2", key: "6vwrx8" }],
  ["path", { d: "M7 21H5a2 2 0 0 1-2-2v-2", key: "ioqczr" }]
]);
const Zu = he("search", [
  ["path", { d: "m21 21-4.34-4.34", key: "14j7rj" }],
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }]
]);
const Qu = he("settings-2", [
  ["path", { d: "M14 17H5", key: "gfn3mx" }],
  ["path", { d: "M19 7h-9", key: "6i9tg" }],
  ["circle", { cx: "17", cy: "17", r: "3", key: "18b49y" }],
  ["circle", { cx: "7", cy: "7", r: "3", key: "dfmy0x" }]
]);
const ec = he("sliders-horizontal", [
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
const Bo = he("square", [
  ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }]
]);
const Uo = he("terminal", [
  ["path", { d: "M12 19h8", key: "baeox8" }],
  ["path", { d: "m4 17 6-6-6-6", key: "1yngyt" }]
]);
const tc = he("undo-2", [
  ["path", { d: "M9 14 4 9l5-5", key: "102s5s" }],
  ["path", { d: "M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11", key: "f3b9sd" }]
]);
const nc = he("volume-2", [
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
const sc = he("volume-x", [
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
const jt = he("x", [
  ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
  ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
]);
const lc = he("zoom-in", [
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }],
  ["line", { x1: "21", x2: "16.65", y1: "21", y2: "16.65", key: "13gj7c" }],
  ["line", { x1: "11", x2: "11", y1: "8", y2: "14", key: "1vmskp" }],
  ["line", { x1: "8", x2: "14", y1: "11", y2: "11", key: "durymu" }]
]);
const ic = he("zoom-out", [
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }],
  ["line", { x1: "21", x2: "16.65", y1: "21", y2: "16.65", key: "13gj7c" }],
  ["line", { x1: "8", x2: "14", y1: "11", y2: "11", key: "durymu" }]
]), oc = { class: "firm" }, rc = ["src"], ac = { class: "monogram" }, uc = ["src"], cc = { class: "row" }, fc = {
  key: 0,
  class: "tag firmKind"
}, dc = { key: 0 }, pc = { key: 1 }, hc = { class: "tools" }, vc = ["href"], mc = ["href"], gc = { class: "row" }, yc = { class: "row" }, bc = ["src"], _c = ["value"], wc = ["value"], kc = { class: "row" }, xc = { role: "alert" }, Cc = ["disabled"], Sc = /* @__PURE__ */ hn({
  __name: "Studio",
  props: {
    firm: {},
    title: {},
    background: {}
  },
  setup(e) {
    const t = e, n = /* @__PURE__ */ q(), s = /* @__PURE__ */ q(!1), l = /* @__PURE__ */ q(""), i = /* @__PURE__ */ q(""), o = { company: "公司", circle: "社团", person: "个人", unknown: "未分类" }, r = { dlsite: "DLsite 全部作品", steam: "Steam 开发者页", itch: "itch.io", official: "官网", twitter: "X / Twitter", website: "官网", youtube: "YouTube", pixiv: "Pixiv", ci_en: "Ci-en" }, u = Te(() => o[t.firm.type || ""] || ""), g = Te(() => Object.entries(t.firm.links || {}).filter(([, H]) => /^https?:\/\//i.test(H))), v = Te(() => t.firm.logo ? "data:image/png;base64," + t.firm.logo : ""), b = Te(() => t.firm.aliases?.filter((H) => H !== t.title).join("  ·  "));
    function x() {
      const H = n.value.querySelector("form");
      H.reset(), H.elements.namedItem("desc").value = t.firm.desc || "", H.elements.namedItem("homepage").value = t.firm.homepage || "", i.value = v.value, l.value = "", n.value.showModal();
    }
    async function F(H) {
      const A = H.target.files?.[0];
      if (!A) return;
      if (A.size > 2 * 1024 * 1024) {
        l.value = "图片不能超过 2 MB";
        return;
      }
      const K = new FileReader();
      K.onload = () => {
        i.value = String(K.result), l.value = "";
      }, K.readAsDataURL(A);
    }
    async function N(H) {
      const A = new FormData(H.target), K = { desc: A.get("desc"), homepage: A.get("homepage") };
      i.value !== v.value && (K.logo = i.value.split(",")[1] || ""), s.value = !0;
      try {
        const { id: I, revision: z } = t.firm, R = await fetch("/api/studio", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: I, expected: z, patch: K }) });
        if (!R.ok) throw Error((await R.json()).error);
        n.value?.close(), s.value = !1, window.dispatchEvent(new Event("vault-changed"));
      } catch (I) {
        l.value = String(I), s.value = !1;
      }
    }
    return (H, A) => (S(), M(de, null, [
      a("section", oc, [
        e.background ? (S(), M("img", {
          key: 0,
          class: "firmBackdrop",
          src: e.background,
          alt: ""
        }, null, 8, rc)) : X("", !0),
        a("div", ac, [
          v.value ? (S(), M("img", {
            key: 0,
            src: v.value,
            alt: ""
          }, null, 8, uc)) : (S(), M(de, { key: 1 }, [
            ce(B(e.title.slice(0, 1)), 1)
          ], 64))
        ]),
        a("div", null, [
          a("div", cc, [
            a("span", null, [
              A[2] || (A[2] = a("a", { href: "#/studios" }, "← 全部厂商", -1)),
              u.value ? (S(), M("span", fc, B(u.value), 1)) : X("", !0)
            ]),
            e.firm.revision ? (S(), M("button", {
              key: 0,
              class: "editFirm",
              onClick: x
            }, [
              G(Y(Gu), { size: 14 }),
              A[3] || (A[3] = ce(" 编辑资料", -1))
            ])) : X("", !0)
          ]),
          b.value ? (S(), M("small", dc, B(b.value), 1)) : X("", !0),
          e.firm.desc ? (S(), M("p", pc, B(e.firm.desc), 1)) : X("", !0),
          a("div", hc, [
            /^https?:\/\//i.test(e.firm.homepage || "") ? (S(), M("a", {
              key: 0,
              href: e.firm.homepage,
              target: "_blank",
              rel: "noreferrer"
            }, [
              A[4] || (A[4] = ce("官网 ", -1)),
              G(Y(sl), { size: 14 })
            ], 8, vc)) : X("", !0),
            (S(!0), M(de, null, Ve(g.value.filter(([, K]) => K !== e.firm.homepage), ([K, I]) => (S(), M("a", {
              key: K,
              href: I,
              target: "_blank",
              rel: "noreferrer"
            }, [
              ce(B(r[K] || K) + " ", 1),
              G(Y(sl), { size: 14 })
            ], 8, mc))), 128))
          ])
        ])
      ]),
      a("dialog", {
        ref_key: "edit",
        ref: n,
        class: "firmEditor"
      }, [
        a("form", {
          onSubmit: Fe(N, ["prevent"])
        }, [
          a("div", gc, [
            a("h2", null, B(e.title), 1),
            a("button", {
              type: "button",
              "aria-label": "关闭",
              onClick: A[0] || (A[0] = (K) => n.value?.close())
            }, [
              G(Y(jt))
            ])
          ]),
          a("div", yc, [
            i.value ? (S(), M("img", {
              key: 0,
              src: i.value,
              alt: "标志预览"
            }, null, 8, bc)) : X("", !0),
            a("label", null, [
              A[5] || (A[5] = ce("厂商标志", -1)),
              a("input", {
                type: "file",
                accept: "image/png,image/jpeg,image/webp",
                onChange: F
              }, null, 32)
            ]),
            i.value ? (S(), M("button", {
              key: 1,
              type: "button",
              onClick: A[1] || (A[1] = (K) => i.value = "")
            }, "移除")) : X("", !0)
          ]),
          a("label", null, [
            A[6] || (A[6] = ce("厂商简介", -1)),
            a("textarea", {
              name: "desc",
              rows: "6",
              maxlength: "4000",
              value: e.firm.desc
            }, null, 8, _c)
          ]),
          a("label", null, [
            A[7] || (A[7] = ce("官网", -1)),
            a("input", {
              type: "url",
              name: "homepage",
              value: e.firm.homepage,
              placeholder: "https://"
            }, null, 8, wc)
          ]),
          a("div", kc, [
            a("output", xc, B(l.value), 1),
            a("button", {
              class: "accent",
              disabled: s.value
            }, "保存资料", 8, Cc)
          ])
        ], 32)
      ], 512)
    ], 64));
  }
}), $c = ["src"], Mc = ["src", "alt"], Ec = {
  key: 2,
  class: "immersivePlaceholder"
}, Tc = ["inert"], Ac = { class: "immersiveActions" }, Pc = {
  key: 0,
  class: "shotSwitch"
}, Lc = ["aria-label", "title", "aria-pressed"], Oc = ["inert", "disabled"], Rc = ["inert", "disabled"], Ic = ["inert"], Dc = { key: 0 }, jc = ["inert"], Fc = ["disabled"], Nc = ["disabled"], Vc = ["inert"], Hc = { class: "gestureHint" }, Bc = {
  class: "immersiveProgress",
  "aria-hidden": "true"
}, Uc = /* @__PURE__ */ hn({
  __name: "Shelf",
  props: {
    items: {},
    original: { type: Boolean },
    native: { type: Boolean },
    command: { type: Function }
  },
  setup(e, { expose: t }) {
    const n = e, s = /* @__PURE__ */ q(), l = /* @__PURE__ */ q(0), i = /* @__PURE__ */ q(1), o = /* @__PURE__ */ q(!1), r = /* @__PURE__ */ q(!1), u = /* @__PURE__ */ q(!1), g = /* @__PURE__ */ q("1600px"), v = /* @__PURE__ */ q(!0), b = /* @__PURE__ */ q(!1), x = /* @__PURE__ */ q(localStorage.getItem("gamevault-immersive-muted") === "true"), F = Te(() => n.items[l.value]), N = (d) => n.original && d.original || d.title, H = Te(() => {
      if (!F.value) return "";
      const d = F.value.original;
      return d && d !== N(F.value) ? d : F.value.dev || "";
    }), A = /* @__PURE__ */ q(0), K = Te(() => F.value ? [...new Set([F.value.art || F.value.cover, ...F.value.shots || []].filter(Boolean))] : []), I = () => K.value[A.value] || "";
    function z(d) {
      K.value.length < 2 || (i.value = d, A.value = (A.value + d + K.value.length) % K.value.length, fe());
    }
    let R = Promise.resolve(), J = !1;
    function U(d) {
      n.native ? R = R.then(() => n.command(d ? "fullscreen" : "windowed")).then(() => {
      }).catch(() => {
      }) : d && !document.fullscreenElement ? (J = !0, document.documentElement.requestFullscreen?.().catch(() => {
        J = !1;
      })) : !d && J && document.fullscreenElement && (J = !1, document.exitFullscreen().catch(() => {
      }));
    }
    function te() {
      const d = s.value?.querySelector(".immersiveArt.loaded");
      d?.naturalWidth && ue(d);
    }
    const V = (d) => String(d).padStart(2, "0"), O = Te(() => i.value > 0 ? "immersive-next" : "immersive-prev");
    let D, L = null, T = !1, ae = 0;
    const oe = globalThis;
    function fe() {
      b.value || (v.value = !0, clearTimeout(D), D = setTimeout(() => {
        v.value = !1;
      }, 3200));
    }
    function Q() {
      b.value = v.value, v.value = !b.value, b.value ? clearTimeout(D) : fe();
    }
    function le() {
      if (x.value || document.hidden) return null;
      try {
        const d = oe.__gvAudio;
        (!d || d.state === "closed") && (oe.__gvAudio = new AudioContext());
        const y = oe.__gvAudio;
        return y.state === "suspended" && y.resume(), y;
      } catch {
        return null;
      }
    }
    function ee(d, y, $, h = 0) {
      const w = le();
      if (!w) return;
      const C = w.currentTime + h, _ = w.createOscillator(), c = w.createGain();
      _.type = "sine", _.frequency.setValueAtTime(d, C), c.gain.setValueAtTime(1e-4, C), c.gain.exponentialRampToValueAtTime($, C + 0.018), c.gain.exponentialRampToValueAtTime(1e-4, C + y), _.connect(c).connect(w.destination), _.start(C), _.stop(C + y + 0.02);
    }
    function ne() {
      const d = le();
      if (!d) return;
      const y = Math.floor(d.sampleRate * 0.16), $ = d.createBuffer(1, y, d.sampleRate), h = $.getChannelData(0);
      for (let f = 0; f < y; f++) h[f] = (Math.random() * 2 - 1) * (1 - f / y);
      const w = d.createBufferSource(), C = d.createBiquadFilter(), _ = d.createGain(), c = d.currentTime;
      w.buffer = $, C.type = "bandpass", C.Q.value = 0.7, C.frequency.setValueAtTime(i.value > 0 ? 520 : 760, c), C.frequency.exponentialRampToValueAtTime(i.value > 0 ? 920 : 420, c + 0.15), _.gain.setValueAtTime(1e-4, c), _.gain.exponentialRampToValueAtTime(0.018, c + 0.025), _.gain.exponentialRampToValueAtTime(1e-4, c + 0.16), w.connect(C).connect(_).connect(d.destination), w.start(c), ee(i.value > 0 ? 196 : 174, 0.13, 0.012, 0.025);
    }
    function se() {
      x.value = !x.value, localStorage.setItem("gamevault-immersive-muted", String(x.value)), x.value || ee(330, 0.16, 0.018), fe();
    }
    function ue(d) {
      if (!F.value || d.getAttribute("src") !== I()) return;
      const y = d.naturalWidth / d.naturalHeight, $ = innerWidth / innerHeight;
      r.value = d.naturalWidth >= 1280 && d.naturalHeight >= 720 && y > 1.35 && y < 2.25 && Math.abs(y - $) < 0.55, r.value || (g.value = d.naturalWidth < 1100 ? Math.round(Math.min(1080, Math.max(700, d.naturalWidth * 1.85))) + "px" : "1600px"), u.value = !1, o.value = !0;
    }
    function ge(d) {
      !F.value || d.getAttribute("src") !== I() || (u.value = !0, r.value = !1, o.value = !0);
    }
    function me(d) {
      const y = Math.min(n.items.length - 1, Math.max(0, l.value + d));
      y !== l.value && (i.value = d > 0 ? 1 : -1, o.value = !1, u.value = !1, A.value = 0, l.value = y, ne(), fe());
    }
    function Ie(d) {
      d.button === 0 && (L = { x: d.clientX, y: d.clientY }), fe();
    }
    function Ee(d) {
      if (!L) return;
      const y = d.clientX - L.x, $ = d.clientY - L.y;
      T = Math.abs(y) > 55 && Math.abs(y) > Math.abs($), T ? me(y < 0 ? 1 : -1) : Math.abs($) > 55 && K.value.length > 1 && (T = !0, z($ < 0 ? 1 : -1)), L = null;
    }
    function Ce() {
      if (T) {
        T = !1;
        return;
      }
      Q();
    }
    function Ge(d) {
      const y = Math.abs(d.deltaX) > Math.abs(d.deltaY) ? d.deltaX : d.deltaY;
      Math.abs(y) < 3 || performance.now() - ae < 380 || (ae = performance.now(), me(y > 0 ? 1 : -1), fe());
    }
    function ke() {
      const d = F.value?.url;
      d && (s.value?.close(), location.hash === d ? window.dispatchEvent(new Event("hashchange")) : location.hash = d);
    }
    function Ne(d) {
      const y = d.key.toLowerCase();
      if (y === "h") {
        d.preventDefault(), Q();
        return;
      }
      if (y === "m") {
        d.preventDefault(), se();
        return;
      }
      if (d.key === "Enter" && !d.target.closest("button")) {
        d.preventDefault(), ke();
        return;
      }
      fe();
    }
    async function Pe(d) {
      if (!n.items.length || s.value?.open) return;
      A.value = 0, U(!0), window.addEventListener("resize", te);
      const y = d ? n.items.findIndex((h) => h.id === d) : -1;
      l.value = y >= 0 ? y : 0, i.value = 1, o.value = !1, u.value = !1, b.value = !1, v.value = !0, s.value?.showModal(), s.value?.focus({ preventScroll: !0 }), await Dt();
      const $ = s.value?.querySelector(".immersiveArt");
      $?.complete && $.naturalWidth && ue($), fe(), ee(220, 0.24, 0.012), ee(330, 0.28, 9e-3, 0.055);
    }
    function m() {
      U(!1), window.removeEventListener("resize", te), clearTimeout(D), b.value = !1, v.value = !0;
      const d = oe.__gvAudio;
      d?.state === "running" && d.suspend();
    }
    return Kt(() => n.items, () => {
      l.value = 0, A.value = 0, s.value?.close();
    }), Kt(I, () => {
      u.value = !1, o.value = !1;
    }, { flush: "sync" }), Kt(l, async () => {
      await Dt(), requestAnimationFrame(() => {
        (!F.value || !I()) && (o.value = !0);
      });
    }), gl(() => {
      s.value?.open && m(), clearTimeout(D);
      const d = oe.__gvAudio;
      d?.state === "running" && d.suspend();
    }), t({ open: Pe }), (d, y) => (S(), M("dialog", {
      class: We(["shelf immersive", { interfaceHidden: !v.value, full: r.value, contain: !r.value }]),
      ref_key: "dialog",
      ref: s,
      tabindex: "-1",
      style: $t({ "--contain-width": g.value }),
      "aria-label": "全屏浏览",
      onWheel: Fe(Ge, ["prevent"]),
      onKeydown: [
        y[9] || (y[9] = rn(Fe(($) => z(-1), ["prevent"]), ["up"])),
        y[10] || (y[10] = rn(Fe(($) => z(1), ["prevent"]), ["down"])),
        y[11] || (y[11] = rn(Fe(($) => me(-1), ["prevent"]), ["left"])),
        y[12] || (y[12] = rn(Fe(($) => me(1), ["prevent"]), ["right"])),
        y[13] || (y[13] = rn(Fe(($) => me(-e.items.length), ["prevent"]), ["home"])),
        y[14] || (y[14] = rn(Fe(($) => me(e.items.length), ["prevent"]), ["end"])),
        Ne
      ],
      onPointermove: fe,
      onPointerdown: Ie,
      onPointerup: Ee,
      onPointercancel: y[15] || (y[15] = ($) => /* @__PURE__ */ He(L) ? L.value = null : L = null),
      onClose: m
    }, [
      F.value ? (S(), M(de, { key: 0 }, [
        a("div", {
          class: "immersiveWorld",
          onClick: Ce
        }, [
          G(Wl, { name: O.value }, {
            default: Ys(() => [
              (S(), M("div", {
                class: "immersiveScene",
                key: F.value.url + I()
              }, [
                I() && !u.value ? (S(), M("img", {
                  key: 0,
                  class: "immersiveHaze",
                  src: I(),
                  alt: "",
                  "aria-hidden": "true"
                }, null, 8, $c)) : X("", !0),
                I() && !u.value ? (S(), M("img", {
                  key: 1,
                  class: We(["immersiveArt", { loaded: o.value }]),
                  src: I(),
                  alt: N(F.value),
                  draggable: "false",
                  onLoad: y[0] || (y[0] = ($) => ue($.target)),
                  onError: y[1] || (y[1] = ($) => ge($.target))
                }, null, 42, Mc)) : (S(), M("div", Ec, B(N(F.value)), 1))
              ]))
            ]),
            _: 1
          }, 8, ["name"])
        ]),
        y[20] || (y[20] = a("div", {
          class: "immersiveShade",
          "aria-hidden": "true"
        }, null, -1)),
        y[21] || (y[21] = a("div", {
          class: "immersiveGrain",
          "aria-hidden": "true"
        }, null, -1)),
        a("header", {
          class: "immersiveTop chrome",
          inert: !v.value
        }, [
          a("div", Ac, [
            K.value.length > 1 ? (S(), M("div", Pc, [
              a("button", {
                title: "上一张 · ↑",
                "aria-label": "上一张作品图片",
                onClick: y[2] || (y[2] = Fe(($) => z(-1), ["stop"]))
              }, [
                G(Y(Fu))
              ]),
              a("span", null, B(A.value === 0 && F.value.art ? "封面" : "截图") + " " + B(A.value + 1) + " / " + B(K.value.length), 1),
              a("button", {
                title: "下一张 · ↓",
                "aria-label": "下一张作品图片",
                onClick: y[3] || (y[3] = Fe(($) => z(1), ["stop"]))
              }, [
                G(Y(ju))
              ])
            ])) : X("", !0),
            a("button", {
              class: "soundButton",
              "aria-label": x.value ? "开启音效" : "静音",
              title: x.value ? "开启音效 · M" : "静音 · M",
              "aria-pressed": x.value,
              onClick: Fe(se, ["stop"])
            }, [
              x.value ? (S(), xt(Y(sc), { key: 0 })) : (S(), xt(Y(nc), { key: 1 }))
            ], 8, Lc),
            a("button", {
              class: "exitImmersive",
              "aria-label": "返回收藏",
              title: "返回收藏 · Esc",
              onClick: y[4] || (y[4] = ($) => s.value?.close())
            }, [
              y[16] || (y[16] = ce("返回收藏", -1)),
              G(Y(jt))
            ])
          ])
        ], 8, Tc),
        a("button", {
          class: "edgeStep previous chrome",
          inert: !v.value,
          "aria-label": "上一部",
          disabled: !l.value,
          onClick: y[5] || (y[5] = Fe(($) => me(-1), ["stop"]))
        }, [
          G(Y(ll))
        ], 8, Oc),
        a("button", {
          class: "edgeStep next chrome",
          inert: !v.value,
          "aria-label": "下一部",
          disabled: l.value === e.items.length - 1,
          onClick: y[6] || (y[6] = Fe(($) => me(1), ["stop"]))
        }, [
          G(Y(ds))
        ], 8, Rc),
        G(Wl, {
          name: O.value,
          mode: "out-in"
        }, {
          default: Ys(() => [
            (S(), M("section", {
              class: "immersiveCaption chrome",
              key: F.value.url,
              inert: !v.value,
              "aria-live": "polite"
            }, [
              a("h1", null, B(N(F.value)), 1),
              H.value ? (S(), M("p", Dc, B(H.value), 1)) : X("", !0),
              a("button", {
                class: "enterWork",
                onClick: ke
              }, [
                y[17] || (y[17] = a("i", null, null, -1)),
                y[18] || (y[18] = a("span", null, "查看详情", -1)),
                G(Y(sl))
              ])
            ], 8, Ic))
          ]),
          _: 1
        }, 8, ["name"]),
        a("aside", {
          class: "immersiveChapter chrome",
          inert: !v.value
        }, [
          a("div", null, [
            a("strong", null, B(V(l.value + 1)), 1),
            a("span", null, "/ " + B(V(e.items.length)), 1)
          ]),
          a("footer", null, [
            a("button", {
              "aria-label": "上一部",
              disabled: !l.value,
              onClick: y[7] || (y[7] = ($) => me(-1))
            }, [
              G(Y(ll))
            ], 8, Fc),
            a("button", {
              "aria-label": "下一部",
              disabled: l.value === e.items.length - 1,
              onClick: y[8] || (y[8] = ($) => me(1))
            }, [
              G(Y(ds))
            ], 8, Nc)
          ])
        ], 8, jc),
        a("footer", {
          class: "immersiveFooter chrome",
          inert: !v.value
        }, [
          a("span", Hc, "← → 作品　" + B(K.value.length > 1 ? "↑ ↓ 图片" : ""), 1),
          a("div", Bc, [
            a("i", {
              style: $t({ width: (l.value + 1) / e.items.length * 100 + "%" })
            }, null, 4)
          ]),
          y[19] || (y[19] = a("div", { class: "immersiveHints" }, [
            a("span", null, [
              a("kbd", null, "H"),
              ce("隐藏界面")
            ]),
            a("span", null, [
              a("kbd", null, "M"),
              ce("静音")
            ]),
            a("span", null, [
              a("kbd", null, "Esc"),
              ce("返回")
            ])
          ], -1))
        ], 8, Vc)
      ], 64)) : X("", !0)
    ], 38));
  }
}), qc = { class: "viewerTop" }, Kc = { "aria-live": "polite" }, Wc = ["disabled"], zc = { key: 1 }, Gc = ["disabled"], Jc = { class: "viewerBody" }, Yc = { key: 0 }, Xc = ["src", "alt"], Zc = ["aria-current", "onClick"], Qc = ["src", "alt"], ef = /* @__PURE__ */ hn({
  __name: "Viewer",
  setup(e, { expose: t }) {
    const n = /* @__PURE__ */ q(), s = /* @__PURE__ */ q(), l = /* @__PURE__ */ q(), i = /* @__PURE__ */ q(), o = /* @__PURE__ */ an([]), r = /* @__PURE__ */ q(0), u = /* @__PURE__ */ q(""), g = /* @__PURE__ */ q(!1), v = Te(() => o.value[r.value]), b = /* @__PURE__ */ q(1), x = /* @__PURE__ */ q(0), F = /* @__PURE__ */ q(0);
    let N, H;
    function A() {
      b.value = 1, x.value = 0, F.value = 0, H = void 0;
    }
    function K(O, D) {
      const L = l.value, T = s.value;
      if (!L || !T) return;
      const ae = (oe, fe) => Math.sign(oe) * Math.min(Math.abs(oe), Math.max(0, fe / 2));
      x.value = ae(O, L.clientWidth * b.value - T.clientWidth), F.value = ae(D, L.clientHeight * b.value - T.clientHeight);
    }
    function I(O, D) {
      if (!l.value?.naturalWidth || !s.value) return;
      const L = s.value.getBoundingClientRect(), T = D ? D.clientX - L.left - L.width / 2 : 0, ae = D ? D.clientY - L.top - L.height / 2 : 0, oe = b.value;
      b.value = Math.max(1, Math.min(5, oe + O)), K(T + (x.value - T) * b.value / oe, ae + (F.value - ae) * b.value / oe);
    }
    function z(O) {
      O.button || b.value === 1 || (s.value?.setPointerCapture(O.pointerId), H = { id: O.pointerId, x: O.clientX - x.value, y: O.clientY - F.value });
    }
    function R() {
      H = void 0;
    }
    function J(O) {
      H?.id === O.pointerId && K(O.clientX - H.x, O.clientY - H.y);
    }
    async function U(O) {
      o.value.length && (r.value = (O + o.value.length) % o.value.length, A(), g.value = !1, N(r.value), await Dt(), i.value?.children[r.value]?.scrollIntoView({ block: "nearest", inline: "nearest" }));
    }
    function te(O, D, L, T) {
      u.value = O, o.value = D, N = T, U(L), n.value?.showModal();
    }
    function V(O) {
      if (O.key === "ArrowLeft") U(r.value - 1);
      else if (O.key === "ArrowRight") U(r.value + 1);
      else if (O.key === "+" || O.key === "=") I(0.5);
      else if (O.key === "-") I(-0.5);
      else if (O.key === "0") A();
      else return;
      O.preventDefault();
    }
    return t({ open: te }), (O, D) => (S(), M("dialog", {
      id: "zoom",
      ref_key: "dialog",
      ref: n,
      "aria-label": "作品画廊",
      onKeydown: Fe(V, ["stop"]),
      onClose: D[8] || (D[8] = (L) => o.value = [])
    }, [
      a("div", qc, [
        a("strong", null, B(u.value), 1),
        a("small", Kc, B(v.value?.label) + "　" + B(r.value + 1) + " / " + B(o.value.length), 1),
        a("button", {
          "aria-label": "缩小",
          disabled: b.value === 1,
          onClick: D[0] || (D[0] = (L) => I(-0.5))
        }, [
          G(Y(ic))
        ], 8, Wc),
        a("button", {
          "aria-label": "还原大小",
          title: "还原大小 (0)",
          onClick: A
        }, [
          b.value === 1 ? (S(), xt(Y(Xu), { key: 0 })) : (S(), M("span", zc, B(b.value) + "×", 1))
        ]),
        a("button", {
          "aria-label": "放大",
          disabled: b.value === 5,
          onClick: D[1] || (D[1] = (L) => I(0.5))
        }, [
          G(Y(lc))
        ], 8, Gc),
        a("button", {
          "aria-label": "关闭大图",
          autofocus: "",
          onClick: D[2] || (D[2] = (L) => n.value?.close())
        }, [
          G(Y(jt))
        ])
      ]),
      a("div", Jc, [
        o.value.length > 1 ? (S(), M("button", {
          key: 0,
          "aria-label": "上一张",
          onClick: D[3] || (D[3] = (L) => U(r.value - 1))
        }, [
          G(Y(ll))
        ])) : X("", !0),
        a("div", {
          ref_key: "stage",
          ref: s,
          class: We(["stage", { magnified: b.value > 1 }]),
          onWheel: D[5] || (D[5] = Fe((L) => I(L.deltaY < 0 ? 0.5 : -0.5, L), ["prevent"])),
          onDblclick: D[6] || (D[6] = (L) => b.value === 1 ? I(1, L) : A()),
          onPointerdown: z,
          onPointermove: J,
          onLostpointercapture: R
        }, [
          g.value ? (S(), M("p", Yc, "图片无法加载")) : v.value ? (S(), M("img", {
            ref_key: "image",
            ref: l,
            key: v.value.url,
            src: v.value.url,
            alt: v.value.label,
            draggable: "false",
            style: $t({ transform: "translate(" + x.value + "px," + F.value + "px) scale(" + b.value + ")" }),
            onError: D[4] || (D[4] = (L) => g.value = !0)
          }, null, 44, Xc)) : X("", !0)
        ], 34),
        o.value.length > 1 ? (S(), M("button", {
          key: 1,
          "aria-label": "下一张",
          onClick: D[7] || (D[7] = (L) => U(r.value + 1))
        }, [
          G(Y(ds))
        ])) : X("", !0)
      ]),
      o.value.length > 1 ? (S(), M("div", {
        key: 0,
        class: "viewerFilm",
        ref_key: "film",
        ref: i
      }, [
        (S(!0), M(de, null, Ve(o.value, (L, T) => (S(), M("button", {
          key: T,
          "aria-current": r.value === T,
          onClick: (ae) => U(T)
        }, [
          a("img", {
            src: L.thumb,
            alt: L.label,
            loading: "lazy"
          }, null, 8, Qc)
        ], 8, Zc))), 128))
      ], 512)) : X("", !0)
    ], 544));
  }
}), tf = { class: "impHead" }, nf = { key: 0 }, sf = { key: 1 }, lf = { key: 2 }, of = { key: 3 }, rf = { key: 4 }, af = { key: 5 }, uf = ["disabled"], cf = { class: "impBody" }, ff = { class: "impChoices" }, df = { class: "impIcon" }, pf = { class: "impIcon" }, hf = { class: "impIcon" }, vf = {
  key: 0,
  class: "impError",
  role: "alert"
}, mf = { class: "impProgress" }, gf = { class: "impProgressTop" }, yf = { class: "impBar" }, bf = {
  key: 0,
  class: "impCurrentName"
}, _f = { class: "impRows" }, wf = { class: "impRowMain" }, kf = {
  key: 0,
  class: "impBadge"
}, xf = {
  key: 1,
  class: "impBadge warn"
}, Cf = { class: "impSummary" }, Sf = { key: 0 }, $f = { key: 1 }, Mf = {
  key: 2,
  class: "impCheck"
}, Ef = { class: "impRows" }, Tf = ["onUpdate:modelValue", "aria-label"], Af = { class: "impRowMain" }, Pf = { class: "impPath" }, Lf = {
  key: 0,
  class: "impError"
}, Of = { class: "impFoot" }, Rf = ["disabled"], If = ["disabled"], Df = { class: "impProgress" }, jf = { class: "impProgressTop" }, Ff = { class: "impBar" }, Nf = { class: "impGameMeta" }, Vf = { class: "impForm" }, Hf = { class: "impCover" }, Bf = { class: "impPreview" }, Uf = ["src"], qf = { class: "impFields" }, Kf = { class: "wide" }, Wf = { class: "wide" }, zf = {
  key: 0,
  class: "impError",
  role: "alert"
}, Gf = { class: "impFoot" }, Jf = ["disabled"], Yf = ["disabled"], Xf = ["disabled"], Zf = { class: "impProgress" }, Qf = { class: "impProgressTop" }, ed = { class: "impBar" }, td = { class: "impLead" }, nd = { class: "impDone" }, sd = { class: "impDoneIcon" }, ld = { key: 0 }, id = { key: 1 }, od = /* @__PURE__ */ hn({
  __name: "ImportFlow",
  props: {
    desktop: { type: Boolean }
  },
  setup(e, { expose: t }) {
    const n = e, s = /* @__PURE__ */ q(), l = /* @__PURE__ */ q(), i = /* @__PURE__ */ q("choose"), o = /* @__PURE__ */ q("batch"), r = /* @__PURE__ */ q(""), u = /* @__PURE__ */ q([]), g = /* @__PURE__ */ q(0), v = /* @__PURE__ */ q(""), b = /* @__PURE__ */ q(""), x = /* @__PURE__ */ q(!1), F = /* @__PURE__ */ q(0), N = /* @__PURE__ */ q(0), H = /* @__PURE__ */ q(0), A = /* @__PURE__ */ q(!1), K = /* @__PURE__ */ q(""), I = /* @__PURE__ */ q(0), z = /* @__PURE__ */ q(0), R = /* @__PURE__ */ q("");
    let J = 0;
    const U = /* @__PURE__ */ bs({ title_cn: "", title_jp: "", dev: "", release: "", genres: "", desc: "" }), te = /* @__PURE__ */ q(null), V = Te(() => u.value.filter((c) => c.state === "ready")), O = Te(() => u.value.filter((c) => c.state === "ready" && c.included)), D = Te(() => u.value.filter((c) => c.state === "ready" && c.included)), L = Te(() => D.value[I.value]), T = Te(() => u.value.filter((c) => c.state === "existing").length), ae = Te(() => u.value.filter((c) => c.state === "error").length), oe = Te(() => u.value.length ? Math.round(g.value / u.value.length * 100) : 0), fe = Te(() => O.value.length ? Math.round(z.value / O.value.length * 100) : 0);
    function Q() {
      J++, i.value = "choose", o.value = "batch", r.value = "", u.value = [], g.value = 0, v.value = "", b.value = "", x.value = !1, F.value = 0, N.value = 0, H.value = 0, A.value = !1, K.value = "", I.value = 0, z.value = 0, R.value = "", d();
    }
    function le() {
      Q(), s.value?.showModal(), s.value.scrollTop = 0;
    }
    async function ee(c, f) {
      const k = await fetch("/api/import/" + c, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(f) }), p = await k.json().catch(() => ({ error: "请求失败" }));
      if (!k.ok) throw Error(p.error || "请求失败");
      return p;
    }
    const ne = (c) => [...new Set(c.split(/[\n,，、]/).map((f) => f.trim()).filter(Boolean))];
    async function se(c) {
      if (n.desktop) {
        b.value = "";
        try {
          const f = await ee("pick", { mode: c });
          if (!f.path) return;
          if (c === "root") {
            const k = await ee("scan", { folder: f.path });
            if (!k.items.length) {
              b.value = k.skipped ? "没有发现可以导入的游戏文件夹。" : "这个目录里没有子文件夹，可以改用「单个游戏」直接选择。";
              return;
            }
            o.value = "batch", r.value = k.root, u.value = k.items.map((p) => ({
              path: p.path,
              folder: p.folder,
              name: p.name,
              title_cn: p.title_cn,
              title_jp: p.title_jp,
              exe: "",
              exe_name: "",
              size_mb: 0,
              id: p.id,
              registered: p.registered,
              state: p.registered ? "existing" : "pending",
              included: !1
            }));
          } else
            o.value = "single", r.value = "", u.value = [{
              path: f.path,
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
          await ue();
        } catch (f) {
          b.value = f.message || String(f);
        }
      }
    }
    async function ue() {
      i.value = "probing", g.value = 0, v.value = "", b.value = "";
      const c = ++J, f = u.value;
      for (let k = 0; k < f.length; k++) {
        if (c !== J) return;
        const p = f[k];
        if (p.state === "existing") {
          g.value = k + 1;
          continue;
        }
        v.value = p.name || p.path;
        try {
          const j = await ee("probe", { path: p.path });
          if (c !== J) return;
          Object.assign(p, j), p.state = j.registered ? "existing" : "ready", p.included = !j.registered && (!!j.exe || o.value === "single");
        } catch (j) {
          if (c !== J) return;
          p.state = "error", p.error = j.message, p.included = !1;
        }
        g.value = k + 1;
      }
      c === J && (v.value = "", o.value === "single" && f[0]?.state === "ready" ? Ie() : i.value = "detected");
    }
    function ge() {
      J++, i.value = "choose", u.value = [], g.value = 0, v.value = "";
    }
    function me(c) {
      V.value.forEach((f) => f.included = c);
    }
    function Ie() {
      D.value.length && (I.value = 0, Ee(), R.value = "", i.value = "review");
    }
    function Ee() {
      const c = L.value;
      c && (U.title_cn = c.title_cn || c.name, U.title_jp = c.title_jp || "", U.dev = "", U.release = "", U.genres = "", U.desc = "", R.value = "", d());
    }
    function Ce() {
      if (I.value + 1 >= D.value.length) {
        i.value = "done";
        return;
      }
      I.value++, Ee();
    }
    function Ge() {
      x.value || (N.value++, Ce());
    }
    function ke() {
      const c = { title_cn: U.title_cn.trim() };
      U.title_jp.trim() && (c.title_jp = U.title_jp.trim()), U.dev.trim() && (c.dev = U.dev.trim()), U.release.trim() && (c.release = U.release.trim()), U.desc.trim() && (c.desc = U.desc.trim());
      const f = ne(U.genres);
      return f.length && (c.genres = f), c;
    }
    async function Ne() {
      const c = L.value;
      if (!(!c || x.value)) {
        if (!U.title_cn.trim()) {
          R.value = "请填写收藏标题";
          return;
        }
        x.value = !0, R.value = "";
        try {
          const f = await ee("confirm", {
            path: c.path,
            root: o.value === "batch" ? r.value : void 0,
            patch: ke(),
            cover: te.value?.base64 || null
          });
          F.value++, A.value = !0, K.value = f.id, x.value = !1, Ce();
        } catch (f) {
          R.value = f.message || "导入失败", x.value = !1;
        }
      }
    }
    async function Pe() {
      const c = O.value;
      if (!c.length) return;
      i.value = "importing", z.value = 0, R.value = "", x.value = !0;
      let f = "";
      for (const k of c) {
        try {
          const p = await ee("confirm", { path: k.path, root: o.value === "batch" ? r.value : void 0, patch: {} });
          F.value++, A.value = !0, f || (f = p.id);
        } catch {
          H.value++;
        }
        z.value++;
      }
      x.value = !1, K.value = f, i.value = "done";
    }
    function m(c) {
      const f = c.target, k = f.files?.[0];
      if (!k) return;
      if (k.size > 8 * 1024 * 1024) {
        R.value = "封面请小于 8 MB", f.value = "";
        return;
      }
      if (!/^image\/(png|jpeg|webp)$/.test(k.type)) {
        R.value = "请选择 PNG、JPEG 或 WebP 图片", f.value = "";
        return;
      }
      const p = new FileReader();
      p.onerror = () => {
        R.value = "读取封面失败";
      }, p.onload = () => {
        const j = String(p.result);
        te.value = { base64: j.split(",")[1], url: j, name: k.name }, R.value = "";
      }, p.readAsDataURL(k), f.value = "";
    }
    function d() {
      te.value = null, l.value && (l.value.value = "");
    }
    function y() {
      if (x.value) return;
      const c = A.value;
      Q(), A.value = c;
    }
    function $() {
      s.value?.close();
    }
    function h() {
      A.value && (A.value = !1, window.dispatchEvent(new CustomEvent("vault-imported", { detail: F.value === 1 ? K.value : null })));
    }
    function w(c) {
      c.target !== s.value || x.value || (i.value === "choose" || i.value === "done" || i.value === "detected") && s.value?.close();
    }
    function C(c) {
      return c >= 1024 ? (c / 1024).toFixed(1) + " GB" : c.toFixed(c >= 100 ? 0 : 1) + " MB";
    }
    function _(c) {
      return c.folder || c.path;
    }
    return t({ open: le }), (c, f) => (S(), M("dialog", {
      ref_key: "dialog",
      ref: s,
      class: "importer",
      "aria-label": "导入游戏",
      onClose: h,
      onClick: w
    }, [
      a("div", tf, [
        a("div", null, [
          f[14] || (f[14] = a("h2", null, "导入游戏", -1)),
          i.value === "probing" ? (S(), M("small", nf, "识别本地目录，不会修改游戏文件")) : i.value === "detected" ? (S(), M("small", sf, "选择要加入收藏的作品")) : i.value === "review" ? (S(), M("small", lf, "确认作品资料，可只填标题")) : i.value === "importing" ? (S(), M("small", of, "正在写入收藏")) : i.value === "done" ? (S(), M("small", rf, "导入完成")) : (S(), M("small", af, "目录只读，资料保存在 GameVault"))
        ]),
        a("button", {
          type: "button",
          class: "impClose",
          "aria-label": "关闭导入",
          disabled: x.value,
          onClick: f[0] || (f[0] = (k) => s.value?.close())
        }, [
          G(Y(jt))
        ], 8, uf)
      ]),
      a("div", cf, [
        i.value === "choose" ? (S(), M(de, { key: 0 }, [
          f[18] || (f[18] = a("p", { class: "impLead" }, "选择一种方式开始。批量导入会识别目录里的游戏文件夹，再交由你逐个确认。", -1)),
          a("div", ff, [
            a("button", {
              type: "button",
              class: "impChoice primary",
              onClick: f[1] || (f[1] = (k) => se("root"))
            }, [
              a("span", df, [
                G(Y(Nu))
              ]),
              f[15] || (f[15] = a("span", null, [
                a("strong", null, "批量导入"),
                a("small", null, "选择游戏库根目录，自动识别下面的游戏文件夹")
              ], -1)),
              G(Y(Vs))
            ]),
            a("button", {
              type: "button",
              class: "impChoice",
              onClick: f[2] || (f[2] = (k) => se("folder"))
            }, [
              a("span", pf, [
                G(Y(_l))
              ]),
              f[16] || (f[16] = a("span", null, [
                a("strong", null, "选择单个游戏文件夹"),
                a("small", null, "只导入这一部，自动寻找主程序")
              ], -1)),
              G(Y(Vs))
            ]),
            a("button", {
              type: "button",
              class: "impChoice",
              onClick: f[3] || (f[3] = (k) => se("exe"))
            }, [
              a("span", hf, [
                G(Y(Vo))
              ]),
              f[17] || (f[17] = a("span", null, [
                a("strong", null, "选择 exe 可执行文件"),
                a("small", null, "直接指定游戏主程序，使用它所在的文件夹")
              ], -1)),
              G(Y(Vs))
            ])
          ]),
          b.value ? (S(), M("p", vf, B(b.value), 1)) : X("", !0)
        ], 64)) : i.value === "probing" ? (S(), M(de, { key: 1 }, [
          a("div", mf, [
            a("div", gf, [
              a("span", null, "正在识别" + B(o.value === "batch" ? "游戏目录" : "游戏"), 1),
              a("b", null, B(g.value) + " / " + B(u.value.length), 1)
            ]),
            a("div", yf, [
              a("i", {
                style: $t({ width: oe.value + "%" })
              }, null, 4)
            ]),
            v.value ? (S(), M("p", bf, [
              G(Y(di), { class: "spin" }),
              a("span", null, B(v.value), 1)
            ])) : X("", !0)
          ]),
          a("div", _f, [
            (S(!0), M(de, null, Ve(u.value, (k) => (S(), M("div", {
              key: k.path,
              class: We(["impRow", k.state])
            }, [
              a("div", wf, [
                a("strong", null, B(k.name || k.path), 1),
                a("small", null, B(k.state === "pending" ? "等待识别" : k.state === "existing" ? "已在收藏" : k.state === "error" ? "识别失败" : (k.exe_name || "未找到主程序") + (k.size_mb ? " · " + C(k.size_mb) : "")), 1)
              ]),
              k.state === "existing" ? (S(), M("span", kf, "已有")) : k.state === "error" ? (S(), M("span", xf, "失败")) : X("", !0)
            ], 2))), 128))
          ]),
          a("div", { class: "impFoot" }, [
            a("button", {
              type: "button",
              onClick: ge
            }, "取消")
          ])
        ], 64)) : i.value === "detected" ? (S(), M(de, { key: 2 }, [
          a("div", Cf, [
            a("span", null, [
              a("b", null, B(u.value.length), 1),
              f[19] || (f[19] = ce(" 个文件夹", -1))
            ]),
            a("span", null, [
              a("b", null, B(V.value.length), 1),
              f[20] || (f[20] = ce(" 部待确认", -1))
            ]),
            T.value ? (S(), M("span", Sf, [
              a("b", null, B(T.value), 1),
              f[21] || (f[21] = ce(" 部已在收藏", -1))
            ])) : X("", !0),
            ae.value ? (S(), M("span", $f, [
              a("b", null, B(ae.value), 1),
              f[22] || (f[22] = ce(" 个失败", -1))
            ])) : X("", !0),
            o.value === "batch" && V.value.length ? (S(), M("span", Mf, [
              a("button", {
                type: "button",
                onClick: f[4] || (f[4] = (k) => me(!0))
              }, "全选"),
              a("button", {
                type: "button",
                onClick: f[5] || (f[5] = (k) => me(!1))
              }, "全不选")
            ])) : X("", !0)
          ]),
          a("div", Ef, [
            (S(!0), M(de, null, Ve(u.value, (k) => (S(), M("label", {
              key: k.path,
              class: We(["impRow", [k.state, { picked: k.included }]])
            }, [
              k.state === "ready" ? Ze((S(), M("input", {
                key: 0,
                type: "checkbox",
                "onUpdate:modelValue": (p) => k.included = p,
                "aria-label": "选择 " + k.name
              }, null, 8, Tf)), [
                [_u, k.included]
              ]) : (S(), M("span", {
                key: 1,
                class: We(["impBadge", { warn: k.state === "error" }])
              }, B(k.state === "existing" ? "已在收藏" : "识别失败"), 3)),
              a("div", Af, [
                a("strong", null, B(k.title_cn || k.name), 1),
                a("small", null, B(k.title_jp ? k.title_jp + " · " : "") + B(k.exe_name || (k.state === "error" ? k.error : "未找到主程序")) + B(k.size_mb ? " · " + C(k.size_mb) : ""), 1),
                a("small", Pf, B(_(k)), 1)
              ])
            ], 2))), 128))
          ]),
          o.value === "single" && u.value[0]?.state === "existing" ? (S(), M("p", Lf, "这部作品已经在收藏中，可以直接关闭或重新选择。")) : X("", !0),
          a("div", Of, [
            a("button", {
              type: "button",
              onClick: y
            }, "重新选择"),
            f[23] || (f[23] = a("span", { class: "impSpacer" }, null, -1)),
            o.value === "batch" ? (S(), M("button", {
              key: 0,
              type: "button",
              disabled: !O.value.length,
              onClick: Pe
            }, "全部直接导入（" + B(O.value.length) + "）", 9, Rf)) : X("", !0),
            a("button", {
              type: "button",
              class: "accent",
              disabled: !D.value.length,
              onClick: Ie
            }, "逐个确认导入（" + B(D.value.length) + "）", 9, If)
          ])
        ], 64)) : i.value === "review" && L.value ? (S(), M(de, { key: 3 }, [
          a("div", Df, [
            a("div", jf, [
              f[24] || (f[24] = a("span", null, "逐个确认", -1)),
              a("b", null, B(I.value + 1) + " / " + B(D.value.length), 1)
            ]),
            a("div", Ff, [
              a("i", {
                style: $t({ width: Math.round(I.value / D.value.length * 100) + "%" })
              }, null, 4)
            ])
          ]),
          a("div", Nf, [
            a("strong", null, B(L.value.name), 1),
            a("small", null, B(_(L.value)), 1),
            a("small", null, B(L.value.exe_name ? "主程序 " + L.value.exe_name : "未找到主程序，仍可导入后在详情页关联") + B(L.value.size_mb ? " · " + C(L.value.size_mb) : ""), 1)
          ]),
          a("div", Vf, [
            a("div", Hf, [
              a("div", Bf, [
                te.value ? (S(), M("img", {
                  key: 0,
                  src: te.value.url,
                  alt: "封面预览"
                }, null, 8, Uf)) : (S(), M(de, { key: 1 }, [
                  G(Y(Ho)),
                  f[25] || (f[25] = a("span", null, "可选封面", -1))
                ], 64))
              ]),
              a("button", {
                type: "button",
                class: "impCoverBtn",
                onClick: f[6] || (f[6] = (k) => l.value?.click())
              }, B(te.value ? "更换封面" : "选择封面"), 1),
              te.value ? (S(), M("button", {
                key: 0,
                type: "button",
                class: "impClear",
                onClick: d
              }, "移除")) : X("", !0),
              a("input", {
                ref_key: "fileInput",
                ref: l,
                class: "impFile",
                type: "file",
                accept: "image/png,image/jpeg,image/webp",
                onChange: m
              }, null, 544),
              f[26] || (f[26] = a("small", null, "PNG · JPEG · WebP，小于 8 MB", -1))
            ]),
            a("div", qf, [
              a("label", null, [
                f[27] || (f[27] = ce("收藏标题", -1)),
                Ze(a("input", {
                  "onUpdate:modelValue": f[7] || (f[7] = (k) => U.title_cn = k),
                  required: "",
                  maxlength: "200",
                  placeholder: "必填"
                }, null, 512), [
                  [ut, U.title_cn]
                ])
              ]),
              a("label", null, [
                f[28] || (f[28] = ce("原文名", -1)),
                Ze(a("input", {
                  "onUpdate:modelValue": f[8] || (f[8] = (k) => U.title_jp = k),
                  maxlength: "200",
                  placeholder: "可留空，之后补充"
                }, null, 512), [
                  [ut, U.title_jp]
                ])
              ]),
              a("label", null, [
                f[29] || (f[29] = ce("开发商", -1)),
                Ze(a("input", {
                  "onUpdate:modelValue": f[9] || (f[9] = (k) => U.dev = k),
                  maxlength: "200",
                  placeholder: "可留空"
                }, null, 512), [
                  [ut, U.dev]
                ])
              ]),
              a("label", null, [
                f[30] || (f[30] = ce("发售日期", -1)),
                Ze(a("input", {
                  "onUpdate:modelValue": f[10] || (f[10] = (k) => U.release = k),
                  maxlength: "40",
                  placeholder: "如 2024-05-24"
                }, null, 512), [
                  [ut, U.release]
                ])
              ]),
              a("label", Kf, [
                f[31] || (f[31] = ce("类型", -1)),
                Ze(a("input", {
                  "onUpdate:modelValue": f[11] || (f[11] = (k) => U.genres = k),
                  maxlength: "400",
                  placeholder: "用逗号分隔，如 ADV、纯爱"
                }, null, 512), [
                  [ut, U.genres]
                ])
              ]),
              a("label", Wf, [
                f[32] || (f[32] = ce("作品简介", -1)),
                Ze(a("textarea", {
                  "onUpdate:modelValue": f[12] || (f[12] = (k) => U.desc = k),
                  rows: "3",
                  maxlength: "4000",
                  placeholder: "可留空，之后在详情页或交给 Agent 补充"
                }, null, 512), [
                  [ut, U.desc]
                ])
              ])
            ])
          ]),
          R.value ? (S(), M("p", zf, B(R.value), 1)) : X("", !0),
          a("div", Gf, [
            a("button", {
              type: "button",
              disabled: x.value,
              onClick: Ge
            }, "跳过这部", 8, Jf),
            f[33] || (f[33] = a("span", { class: "impSpacer" }, null, -1)),
            a("button", {
              type: "button",
              class: "impGhost",
              disabled: x.value,
              onClick: f[13] || (f[13] = (k) => i.value = "detected")
            }, "返回列表", 8, Yf),
            a("button", {
              type: "button",
              class: "accent",
              disabled: x.value,
              onClick: Ne
            }, B(x.value ? "导入中…" : "确认并导入"), 9, Xf)
          ])
        ], 64)) : i.value === "importing" ? (S(), M(de, { key: 4 }, [
          a("div", Zf, [
            a("div", Qf, [
              f[34] || (f[34] = a("span", null, "正在导入收藏", -1)),
              a("b", null, B(z.value) + " / " + B(O.value.length), 1)
            ]),
            a("div", ed, [
              a("i", {
                style: $t({ width: fe.value + "%" })
              }, null, 4)
            ])
          ]),
          a("p", td, [
            G(Y(di), { class: "spin" }),
            f[35] || (f[35] = ce(" 正在写入名片与资料，请稍候。", -1))
          ])
        ], 64)) : i.value === "done" ? (S(), M(de, { key: 5 }, [
          a("div", nd, [
            a("span", sd, [
              G(Y(No))
            ]),
            a("h3", null, "已导入 " + B(F.value) + " 部作品", 1),
            N.value || H.value ? (S(), M("p", ld, "跳过 " + B(N.value) + " 部" + B(H.value ? "，失败 " + H.value + " 部" : "") + "。其余资料可以稍后在详情页继续补充，或交给你的 Agent。", 1)) : (S(), M("p", id, "资料可以稍后在详情页继续补充，也可以交给你的 Agent 查询和整理。"))
          ]),
          a("div", { class: "impFoot" }, [
            a("button", {
              type: "button",
              onClick: y
            }, "继续导入"),
            f[36] || (f[36] = a("span", { class: "impSpacer" }, null, -1)),
            a("button", {
              type: "button",
              class: "accent",
              onClick: $
            }, "完成")
          ])
        ], 64)) : X("", !0)
      ])
    ], 544));
  }
});
function rd(e, t) {
  let n, s, l = 0, i = 500, o = !1;
  const r = /* @__PURE__ */ new Map();
  function u() {
    if (o = !0, n) return;
    clearTimeout(s);
    const v = new WebSocket("ws://" + location.host + "/api/assistant/ws");
    n = v, v.onmessage = (b) => {
      const x = JSON.parse(b.data);
      if (x.type === "session" || x.type === "job") {
        i = 500, e(x);
        return;
      }
      const F = r.get(x.seq);
      F && (clearTimeout(F.timer), r.delete(x.seq), x.error ? F.reject(Error(x.error)) : F.resolve(x.result));
    }, v.onclose = () => {
      if (v === n) {
        n = null;
        for (const b of r.values())
          clearTimeout(b.timer), b.reject(Error("连接中断，正在恢复任务状态"));
        r.clear(), o && (t(), s = setTimeout(u, i), i = Math.min(i * 2, 1e4));
      }
    };
  }
  function g(v, b) {
    return n?.readyState !== WebSocket.OPEN ? null : new Promise((x, F) => {
      const N = ++l, H = setTimeout(() => {
        r.delete(N), F(Error("请求超时，请核对任务状态")), n?.close();
      }, 3e4);
      r.set(N, { resolve: x, reject: F, timer: H }), n.send(JSON.stringify({ seq: N, action: v, body: b }));
    });
  }
  return {
    connect: u,
    send: g,
    online: () => n?.readyState === WebSocket.OPEN,
    close() {
      o = !1, clearTimeout(s), n?.close();
    }
  };
}
const ad = { class: "termHead" }, ud = { class: "termWindowActions" }, cd = ["aria-label", "title"], fd = { class: "termStatus" }, dd = { class: "termLive" }, pd = ["title"], hd = { class: "termScope" }, vd = ["title"], md = ["disabled"], gd = ["disabled"], yd = ["disabled"], bd = ["disabled"], _d = {
  key: 0,
  class: "termBoot"
}, wd = {
  key: 1,
  class: "termSetup"
}, kd = {
  key: 2,
  class: "termError"
}, xd = {
  key: 0,
  class: "termNotice"
}, Cd = {
  key: 1,
  class: "imageCandidates",
  open: ""
}, Sd = { class: "candidateGrid" }, $d = ["href"], Md = ["src"], Ed = ["href"], Td = ["href"], Ad = {
  key: 2,
  class: "termNotice"
}, Pd = {
  key: 3,
  class: "termProgress"
}, Ld = {
  key: 4,
  class: "termTrace"
}, Od = { key: 0 }, Rd = { class: "termGlyph" }, Id = { class: "termDetail" }, Dd = {
  key: 5,
  class: "termConfirm",
  role: "alert"
}, jd = { key: 0 }, Fd = ["disabled"], Nd = ["disabled"], Vd = {
  key: 6,
  class: "termError",
  role: "alert"
}, Hd = {
  key: 7,
  class: "termDone"
}, Bd = ["disabled", "onClick"], Ud = ["disabled", "onClick"], qd = { key: 2 }, Kd = {
  key: 3,
  class: "termHelp"
}, Wd = {
  key: 4,
  class: "termNotice"
}, zd = {
  key: 5,
  class: "termError",
  role: "alert"
}, Gd = { class: "termComposer" }, Jd = {
  key: 0,
  class: "termMenu",
  role: "listbox",
  "aria-label": "命令"
}, Yd = ["aria-selected", "onClick"], Xd = { key: 0 }, Zd = {
  key: 1,
  class: "pictureTag"
}, Qd = { class: "termInput" }, ep = ["disabled"], tp = ["disabled", "title"], np = { class: "termHints" }, sp = ["disabled"], lp = ["disabled"], ip = /* @__PURE__ */ hn({
  __name: "Assistant",
  props: {
    desktop: { type: Boolean },
    count: {}
  },
  emits: ["configure"],
  setup(e, { expose: t, emit: n }) {
    const s = e, l = n, i = /* @__PURE__ */ q(), o = /* @__PURE__ */ q(), r = /* @__PURE__ */ q(), u = /* @__PURE__ */ q(""), g = /* @__PURE__ */ q(null), v = /* @__PURE__ */ q();
    function b(E) {
      if (!(!E || ke.value || I.value)) {
        if (!["image/png", "image/jpeg", "image/webp"].includes(E.type) || E.size > 6e6) {
          R.value = "请选择不超过 6 MB 的 PNG、JPEG 或 WebP 图片。", w();
          return;
        }
        g.value = E, R.value = "", J.value = "", r.value?.focus();
      }
    }
    function x(E) {
      const P = E.clipboardData?.files[0];
      P && (E.preventDefault(), b(P));
    }
    function F(E) {
      return new Promise((P, W) => {
        const ie = new FileReader();
        ie.onload = () => P(String(ie.result).split(",")[1]), ie.onerror = () => W(Error("无法读取图片")), ie.readAsDataURL(E);
      });
    }
    function N(E) {
      return E.steps.filter((P) => P.name === "image_search").flatMap((P) => (P.result?.candidates || []).filter((ie) => /^https?:\/\//i.test(ie.source) && /^https?:\/\//i.test(ie.image))).slice(0, 8);
    }
    const H = /* @__PURE__ */ q([]), A = /* @__PURE__ */ q({ configured: !1, has_key: !1, base_url: "", model: "" }), K = /* @__PURE__ */ q(null), I = /* @__PURE__ */ q(!1), z = /* @__PURE__ */ q(!1), R = /* @__PURE__ */ q(""), J = /* @__PURE__ */ q(""), U = /* @__PURE__ */ q(!1), te = /* @__PURE__ */ q(!1), V = /* @__PURE__ */ q(0), O = /* @__PURE__ */ q(""), D = /* @__PURE__ */ q([]);
    let L = 0, T = null, ae = 0;
    const oe = {
      "/scan": "只读识别所选目录或 EXE",
      "/import": "导入所选作品",
      "/missing": "查看收藏缺少哪些资料",
      "/new": "开始新对话",
      "/clear": "清屏，保留上下文",
      "/undo": "撤销最近任务的改动",
      "/model": "查看当前模型",
      "/help": "查看快捷键与命令"
    }, fe = Object.keys(oe), Q = /* @__PURE__ */ q(0), le = /* @__PURE__ */ q(!1), ee = /* @__PURE__ */ q(Math.min(23, Math.max(13, Number(localStorage.terminalFont) || 16))), ne = Te(() => {
      const E = u.value.trim();
      return !le.value && E.startsWith("/") && !fe.includes(E) ? fe.filter((P) => P.startsWith(E)) : [];
    });
    Kt(u, () => {
      Q.value = 0, le.value = !1;
    }, { flush: "sync" });
    function se(E) {
      u.value = "", f(E);
    }
    function ue() {
      ee.value = 16, localStorage.terminalFont = "16";
    }
    function ge(E) {
      if (!E.isComposing) {
        if (E.key === "Escape" && ne.value.length) {
          E.preventDefault(), E.stopPropagation(), le.value = !0;
          return;
        }
        !E.ctrlKey && !E.metaKey || (["=", "+", "-", "0"].includes(E.key) && (E.preventDefault(), E.stopPropagation(), ee.value = E.key === "0" ? 16 : Math.max(13, Math.min(23, ee.value + (E.key === "-" ? -1 : 1))), localStorage.terminalFont = String(ee.value)), E.key.toLowerCase() === "c" && ke.value && !window.getSelection()?.toString() && (E.preventDefault(), E.stopPropagation(), j()));
      }
    }
    const me = {
      browser: "正在浏览网页",
      image: "正在查看图片",
      files: "正在处理文件",
      skill: "正在查阅技能说明",
      vault_query: "正在筛选收藏",
      image_view: "正在辨认截图中的文字和画面",
      image_search: "正在查找图片出处",
      mcp_list: "正在查看已允许的外部工具",
      mcp_call: "正在等待外部工具返回",
      web_search: "正在搜索公开资料",
      web_fetch: "正在阅读网页",
      find_game: "正在比对作品线索",
      steam_probe: "正在核对 Steam 商店页",
      dlsite_probe: "正在核对 DLsite 商品页",
      vault_missing: "正在检查收藏缺少哪些资料",
      vault_identify: "正在识别本地作品",
      import_scan: "正在扫描所选目录",
      import_probe: "正在识别游戏文件",
      import_confirm: "正在导入作品",
      vault_card: "正在处理作品名片",
      vault_get: "正在读取名片",
      vault_list: "正在查找收藏"
    };
    function Ie(E) {
      const P = E.steps.at(-1);
      if (!P) return "正在准备回复…";
      const W = [...E.steps].reverse().find((qe) => qe.status === "success");
      let ie = "";
      if (W) {
        const qe = W.result;
        if (W.name === "web_search" && Array.isArray(qe)) ie = "找到 " + qe.length + " 条网页线索";
        else if (W.name === "web_fetch" && qe?.title) ie = (qe.notice ? "读到页面标题" : "已阅读") + "《" + String(qe.title).slice(0, 54) + "》";
        else if (W.name === "import_scan" && typeof qe?.total == "number") ie = "发现 " + qe.total + " 个游戏目录";
        else if (W.name === "vault_missing") ie = "已检查收藏资料";
        else if (W.name === "import_probe") ie = qe?.exe_name ? "找到主程序 " + qe.exe_name : "暂未识别出主程序";
        else if (W.name === "import_confirm" && Array.isArray(qe?.ids)) ie = "已导入 " + qe.ids.length + " 部作品";
        else if (W.name === "vault_card" && qe?.dry_run) ie = "已生成名片预览，尚未保存";
        else if (W.name === "find_game" && Array.isArray(qe)) {
          const wl = qe.filter((kl) => kl && !kl.error).length;
          ie = wl ? "找到 " + wl + " 个候选作品" : "暂时没有匹配的作品";
        }
      }
      const tt = P.status === "running" ? me[P.name] || "正在处理" + P.label : P.status === "error" ? "这一步没成功，正在检查原因" : "正在整理结果";
      return ie ? ie + "，" + tt : tt;
    }
    const Ee = /* @__PURE__ */ q("");
    try {
      K.value = JSON.parse(localStorage.aiTerminalScope || "null");
    } catch {
      K.value = null;
    }
    const Ce = Te(() => H.value.at(-1) || null), Ge = Te(() => H.value.slice(V.value));
    Kt(() => !I.value && !["queued", "running", "needs_confirmation"].includes(Ce.value?.status || ""), (E) => {
      E && i.value?.open && Dt(() => r.value?.focus({ preventScroll: !0 }));
    });
    const ke = Te(() => !!Ce.value && ["queued", "running", "needs_confirmation"].includes(Ce.value.status)), Ne = Te(() => K.value ? { root: "批量根目录", folder: "游戏目录", exe: "EXE 主程序" }[K.value.kind] + " · " + K.value.path : "当前收藏");
    async function Pe(E, P) {
      if (P !== void 0) {
        const tt = h.send(E, P);
        if (tt) return tt;
      }
      const W = await fetch("/api/assistant/" + E, P === void 0 ? void 0 : {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(P)
      }), ie = await W.json().catch(() => ({ error: "助手服务返回无效" }));
      if (!W.ok) throw Error(ie.error || "助手请求失败");
      return ie;
    }
    async function m() {
      try {
        A.value = await Pe("status");
      } catch (E) {
        R.value = E.message;
      }
    }
    function d(E) {
      Ee.value !== E.session_id && (D.value = E.jobs.flatMap((P) => P.messages.filter((W) => W.role === "user").map((W) => W.content)), L = D.value.length, O.value = ""), Ee.value = E.session_id, H.value = E.jobs, V.value = O.value ? H.value.findIndex((P) => P.id === O.value) + 1 : 0;
    }
    async function y() {
      const E = ae;
      try {
        const P = await Pe("session");
        ae === E && d(P), $(), await w();
      } catch (P) {
        R.value = P.message, $();
      }
    }
    function $() {
      T && clearTimeout(T), !h.online() && ke.value && (T = setTimeout(y, 1800));
    }
    const h = rd((E) => {
      ae++, T && clearTimeout(T);
      const P = o.value, W = !P || P.scrollHeight - P.scrollTop - P.clientHeight < 72;
      E.type === "session" ? d(E) : E.job.session_id === Ee.value && C(E.job), !ke.value && Ce.value?.changed.length && (te.value = !0, window.dispatchEvent(new Event("vault-changed"))), W && w();
    }, $);
    oo(() => {
      h.close(), T && clearTimeout(T);
    });
    async function w() {
      await Dt(), o.value?.scrollTo({ top: o.value.scrollHeight, behavior: "smooth" });
    }
    function C(E) {
      const P = H.value.findIndex((W) => W.id === E.id);
      P < 0 ? H.value.push(E) : H.value[P] = E;
    }
    async function _() {
      R.value = "", J.value = "", i.value?.open || i.value?.showModal(), h.connect(), await Promise.all([m(), y()]), r.value?.focus();
    }
    function c() {
      O.value = Ce.value?.id || "", V.value = H.value.length, U.value = !1, J.value = "屏幕已清空；会话上下文仍保留。";
    }
    async function f(E) {
      if (E === "/new") {
        await k();
        return;
      }
      if (E === "/clear") {
        c();
        return;
      }
      if (E === "/help") {
        U.value = !U.value, await w();
        return;
      }
      if (E === "/model") {
        J.value = A.value.configured ? `当前模型：${A.value.model} · ${A.value.base_url || "默认接口"}` : "尚未配置模型，请打开模型设置。";
        return;
      }
      if (E === "/undo") {
        await ye();
        return;
      }
      if (E.startsWith("/")) {
        if (!fe.includes(E)) {
          J.value = "未知命令。输入 /help 查看可用命令。";
          return;
        }
        if (["/import", "/scan"].includes(E) && !K.value) {
          J.value = "请先使用上方按钮选择目录或 EXE。";
          return;
        }
      }
      if (!A.value.configured) {
        J.value = "请先完成模型配置。";
        return;
      }
      const P = E;
      I.value = !0, R.value = "", J.value = "", U.value = !1;
      try {
        const W = g.value ? await F(g.value) : void 0;
        await Pe("run", { message: P, session_id: Ee.value || void 0, scope: K.value, image: W }), g.value = null, h.online() || await y();
      } catch (W) {
        R.value = W.message;
      } finally {
        I.value = !1;
      }
    }
    async function k() {
      if (!(ke.value || I.value)) {
        I.value = !0;
        try {
          d(await Pe("new", {})), g.value = null, u.value = "", D.value = [], L = 0, J.value = "已开始新会话", R.value = "", U.value = !1, r.value?.focus();
        } catch (E) {
          R.value = E.message;
        } finally {
          I.value = !1;
        }
      }
    }
    async function p() {
      const E = u.value.trim() || (g.value ? "请识别这张截图中的游戏，给出线索，不要写入。" : "");
      if (!(!E || I.value || ke.value)) {
        if (ne.value.length) {
          u.value = "", await f(ne.value[Q.value]);
          return;
        }
        D.value = [...D.value.filter((P) => P !== E), E].slice(-50), L = D.value.length, u.value = "", await f(E), ke.value || await w();
      }
    }
    async function j() {
      if (Ce.value) {
        I.value = !0, R.value = "";
        try {
          C(await Pe("stop", { id: Ce.value.id })), J.value = "已请求停止；当前网络请求结束后生效。";
        } catch (E) {
          R.value = E.message;
        } finally {
          I.value = !1;
        }
      }
    }
    async function Z(E) {
      if (!ke.value) {
        I.value = !0, R.value = "";
        try {
          await Pe("retry", { id: E.id }), h.online() || await y();
        } catch (P) {
          R.value = P.message;
        } finally {
          I.value = !1;
        }
      }
    }
    async function ve(E) {
      if (Ce.value) {
        I.value = !0, R.value = "";
        try {
          C(await Pe("confirm", { id: Ce.value.id, approved: E })), $();
        } catch (P) {
          R.value = P.message;
        } finally {
          I.value = !1;
        }
      }
    }
    async function ye(E = Ce.value) {
      if (!ke.value) {
        if (!E || !E.changed.length) {
          J.value = "这次任务没有可撤销的改动。";
          return;
        }
        if (window.confirm("撤销这次任务记录的改动？编辑会逐步回退，新导入的名片会归档，不会删除游戏文件。")) {
          I.value = !0, R.value = "";
          try {
            await Pe("undo", { id: E.id }), te.value = !0, await y(), J.value = "本次任务的已记录改动已撤销。";
          } catch (P) {
            R.value = P.message;
          } finally {
            I.value = !1;
          }
        }
      }
    }
    async function we(E) {
      if (!(!s.desktop || ke.value)) {
        R.value = "", J.value = "";
        try {
          const P = await fetch("/api/import/pick", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ mode: E }) }), W = await P.json();
          if (!P.ok) throw Error(W.error || "目录选择失败");
          if (!W.path) return;
          K.value = { path: W.path, kind: E }, localStorage.aiTerminalScope = JSON.stringify(K.value), J.value = "作用域已更新，输入 /scan 可只读识别，输入 /import 可开始导入。";
        } catch (P) {
          R.value = P.message;
        }
      }
    }
    function Oe() {
      K.value = null, localStorage.removeItem("aiTerminalScope"), J.value = "作用域已切换为当前收藏。";
    }
    function De() {
      i.value?.close(), l("configure");
    }
    function Je() {
      i.value?.close();
    }
    function rt() {
      g.value = null, te.value && (te.value = !1, window.dispatchEvent(new Event("vault-changed")));
    }
    function ft(E) {
      E.target === i.value && Je();
    }
    function Un(E) {
      if (!E.isComposing) {
        if (ne.value.length && !E.shiftKey) {
          if (["ArrowDown", "ArrowUp"].includes(E.key)) {
            E.preventDefault(), Q.value = (Q.value + (E.key === "ArrowDown" ? 1 : -1) + ne.value.length) % ne.value.length, Dt(() => i.value?.querySelector(".termMenu .chosen")?.scrollIntoView({ block: "nearest" }));
            return;
          }
          if (E.key === "Tab" || E.key === "Enter") {
            E.preventDefault(), se(ne.value[Q.value]);
            return;
          }
        }
        if (E.ctrlKey && E.key.toLowerCase() === "c") {
          if (r.value?.selectionStart !== r.value?.selectionEnd || window.getSelection()?.toString()) return;
          E.preventDefault(), ke.value ? j() : u.value && (u.value = "");
          return;
        }
        if (E.ctrlKey && E.key.toLowerCase() === "l") {
          E.preventDefault(), u.value = "", c();
          return;
        }
        if (E.key === "Enter" && !E.shiftKey) {
          E.preventDefault(), p();
          return;
        }
        if (E.key !== "Tab" && !u.value.includes(`
`)) {
          if (E.key === "ArrowUp" && !E.shiftKey) {
            E.preventDefault(), L = Math.max(0, L - 1), u.value = D.value[L] || "";
            return;
          }
          E.key === "ArrowDown" && !E.shiftKey && (E.preventDefault(), L = Math.min(D.value.length, L + 1), u.value = D.value[L] || "");
        }
      }
    }
    function Be(E) {
      return E == null || E === "" ? "—" : typeof E == "string" ? E : JSON.stringify(E, null, 2);
    }
    return t({ open: _ }), (E, P) => (S(), M("dialog", {
      ref_key: "dialog",
      ref: i,
      class: We(["assistant terminalPanel", { expanded: z.value }]),
      onDragover: P[11] || (P[11] = Fe(() => {
      }, ["prevent"])),
      onDrop: P[12] || (P[12] = Fe((W) => b(W.dataTransfer?.files[0]), ["prevent"])),
      style: $t({ "--term-size": ee.value + "px" }),
      onKeydownCapture: ge,
      "aria-label": "AI 收藏任务终端",
      onClose: rt,
      onCancel: Fe(Je, ["prevent"]),
      onClick: ft
    }, [
      a("header", ad, [
        a("div", null, [
          a("h2", null, [
            G(Y(Uo)),
            P[13] || (P[13] = ce("GAMEVAULT ", -1)),
            P[14] || (P[14] = a("span", null, "/ AGENT", -1))
          ]),
          P[15] || (P[15] = a("small", null, "输入 / 查看命令 · Ctrl 加减键调整字号", -1))
        ]),
        a("div", ud, [
          a("button", {
            class: "termFont",
            title: "重置字号 Ctrl+0",
            onClick: ue
          }, B(ee.value) + "px", 1),
          a("button", {
            type: "button",
            "aria-label": z.value ? "退出全屏" : "全屏终端",
            title: z.value ? "退出全屏" : "全屏终端",
            onClick: P[0] || (P[0] = (W) => z.value = !z.value)
          }, [
            z.value ? (S(), xt(Y(Wu), { key: 0 })) : (S(), xt(Y(Ku), { key: 1 }))
          ], 8, cd),
          a("button", {
            type: "button",
            "aria-label": "关闭任务终端",
            title: "关闭；任务和会话会保留",
            onClick: Je
          }, [
            G(Y(jt))
          ])
        ])
      ]),
      a("div", fd, [
        a("span", dd, [
          P[16] || (P[16] = a("i", null, null, -1)),
          ce(B(A.value.model || "未配置模型"), 1)
        ]),
        a("span", null, B(e.count) + " 项收藏", 1),
        a("span", {
          class: "termRuntime",
          title: A.value.runtime?.name + " " + (A.value.runtime?.version || "")
        }, "/new 新对话", 8, pd)
      ]),
      a("div", hd, [
        a("div", null, [
          P[17] || (P[17] = a("small", null, "SCOPE", -1)),
          a("span", { title: Ne.value }, B(Ne.value), 9, vd)
        ]),
        a("button", {
          type: "button",
          disabled: !e.desktop || ke.value,
          title: "选择单个游戏目录",
          onClick: P[1] || (P[1] = (W) => we("folder"))
        }, [
          G(Y(_l)),
          P[18] || (P[18] = ce("选择目录", -1))
        ], 8, md),
        a("button", {
          type: "button",
          disabled: !e.desktop || ke.value,
          title: "选择包含多个游戏的一级根目录",
          onClick: P[2] || (P[2] = (W) => we("root"))
        }, "批量根目录", 8, gd),
        a("button", {
          type: "button",
          disabled: !e.desktop || ke.value,
          onClick: P[3] || (P[3] = (W) => we("exe"))
        }, [
          G(Y(Vo)),
          P[19] || (P[19] = ce("选择 EXE", -1))
        ], 8, yd),
        K.value ? (S(), M("button", {
          key: 0,
          type: "button",
          class: "termScopeClear",
          disabled: ke.value,
          title: "清除目录作用域",
          onClick: Oe
        }, [
          G(Y(jt))
        ], 8, bd)) : X("", !0)
      ]),
      a("section", {
        ref_key: "terminal",
        ref: o,
        class: "termLog",
        "aria-label": "终端任务记录",
        "aria-live": "polite"
      }, [
        !Ge.value.length && A.value.configured && !J.value ? (S(), M("div", _d, [...P[20] || (P[20] = [
          a("span", null, "想找哪部游戏？", -1),
          a("span", null, "可以直接描述你记得的线索，或选个目录让我看看。", -1)
        ])])) : X("", !0),
        A.value.configured ? X("", !0) : (S(), M("div", wd, [
          P[22] || (P[22] = a("p", null, [
            a("span", null, "!"),
            ce(" 先连接一个模型")
          ], -1)),
          P[23] || (P[23] = a("p", null, "在设置中选好服务商、填写自己的 API Key 并选择模型后即可使用。", -1)),
          a("button", {
            type: "button",
            onClick: De
          }, [
            P[21] || (P[21] = ce("打开模型设置", -1)),
            G(Y(ds))
          ])
        ])),
        A.value.runtime && !A.value.runtime.available ? (S(), M("div", kd, "桌面运行时缺少 smolagents，请重新安装依赖或使用完整打包版本。")) : X("", !0),
        (S(!0), M(de, null, Ve(Ge.value, (W) => (S(), M(de, {
          key: W.id
        }, [
          (S(!0), M(de, null, Ve(W.messages.filter((ie) => ie.role === "user"), (ie, tt) => (S(), M("div", {
            key: "u" + tt,
            class: "termUser"
          }, [
            P[24] || (P[24] = a("span", null, "›", -1)),
            a("pre", null, B(ie.content), 1)
          ]))), 128)),
          W.has_image ? (S(), M("p", xd, "附图 · 原图未保存在对话中")) : X("", !0),
          N(W).length ? (S(), M("details", Cd, [
            a("summary", null, B(N(W).length) + " 张候选图片 · 点击图片查看出处", 1),
            a("div", Sd, [
              (S(!0), M(de, null, Ve(N(W), (ie, tt) => (S(), M("figure", {
                key: tt,
                class: "candidateCard"
              }, [
                a("a", {
                  href: ie.source,
                  target: "_blank",
                  rel: "noopener noreferrer"
                }, [
                  a("img", {
                    src: "/api/assistant/image?url=" + encodeURIComponent(ie.image),
                    loading: "lazy",
                    referrerpolicy: "no-referrer",
                    alt: ""
                  }, null, 8, Md)
                ], 8, $d),
                a("figcaption", null, [
                  a("a", {
                    href: ie.source,
                    target: "_blank",
                    rel: "noopener noreferrer"
                  }, B(ie.title || "来源页") + " ↗", 9, Ed),
                  a("a", {
                    href: ie.image,
                    target: "_blank",
                    rel: "noopener noreferrer"
                  }, "原图 ↗", 8, Td)
                ])
              ]))), 128))
            ])
          ])) : X("", !0),
          W.compacted ? (S(), M("p", Ad, "对话较长，已保留最近几轮的问答节选。")) : X("", !0),
          ["queued", "running"].includes(W.status) ? (S(), M("p", Pd, B(Ie(W)), 1)) : X("", !0),
          W.steps.length ? (S(), M("details", Ld, [
            a("summary", null, [
              ce(B(W.steps.length) + " 步操作", 1),
              W.steps.some((ie) => ie.status === "error") ? (S(), M("span", Od, " · " + B(W.steps.filter((ie) => ie.status === "error").length) + " 步未成功", 1)) : X("", !0)
            ]),
            (S(!0), M(de, null, Ve(W.steps, (ie, tt) => (S(), M("details", {
              key: W.id + "s" + tt,
              class: We(["termStep", ie.status])
            }, [
              a("summary", null, [
                a("span", Rd, B(ie.status === "success" ? "✓" : ie.status === "error" ? "✗" : ie.status === "waiting" ? "!" : "●"), 1),
                a("b", null, B(ie.label), 1),
                a("small", null, B(ie.summary), 1)
              ]),
              a("div", Id, [
                P[25] || (P[25] = a("label", null, "工具", -1)),
                a("pre", null, B(ie.name), 1),
                P[26] || (P[26] = a("label", null, "调用参数", -1)),
                a("pre", null, B(Be(ie.arguments)), 1),
                P[27] || (P[27] = a("label", null, "返回结果", -1)),
                a("pre", null, B(Be(ie.result)), 1)
              ])
            ], 2))), 128))
          ])) : X("", !0),
          W.status === "needs_confirmation" && W.confirmation ? (S(), M("div", Dd, [
            P[28] || (P[28] = a("strong", null, "需要确认 [Y/n]", -1)),
            a("p", null, B(W.confirmation.summary), 1),
            W.confirmation.details?.service ? (S(), M("pre", jd, B(Be(W.confirmation.details)), 1)) : X("", !0),
            a("div", null, [
              a("button", {
                type: "button",
                disabled: I.value,
                onClick: P[4] || (P[4] = (ie) => ve(!0))
              }, "Y / 批准", 8, Fd),
              a("button", {
                type: "button",
                disabled: I.value,
                onClick: P[5] || (P[5] = (ie) => ve(!1))
              }, "n / 拒绝", 8, Nd)
            ])
          ])) : X("", !0),
          (S(!0), M(de, null, Ve(W.messages.filter((ie) => ie.role === "assistant"), (ie, tt) => (S(), M("div", {
            key: "a" + tt,
            class: "termAnswer"
          }, [
            P[29] || (P[29] = a("span", null, "✓", -1)),
            a("pre", null, B(ie.content), 1)
          ]))), 128)),
          W.error ? (S(), M("p", Vd, "✗ " + B(W.error), 1)) : X("", !0),
          ["completed", "error", "stopped"].includes(W.status) && (W.changed.length || W.status !== "completed") ? (S(), M("div", Hd, [
            W.status !== "completed" && !W.has_image ? (S(), M("button", {
              key: 0,
              type: "button",
              disabled: I.value,
              onClick: (ie) => Z(W)
            }, [
              G(Y(Yu)),
              P[30] || (P[30] = ce("重试", -1))
            ], 8, Bd)) : X("", !0),
            W.changed.length ? (S(), M("button", {
              key: 1,
              type: "button",
              disabled: I.value,
              onClick: (ie) => ye(W)
            }, [
              G(Y(tc)),
              P[31] || (P[31] = ce("撤销本次任务", -1))
            ], 8, Ud)) : X("", !0),
            W.changed.length ? (S(), M("span", qd, B(W.changed.length) + " 项变更已记录", 1)) : X("", !0)
          ])) : X("", !0)
        ], 64))), 128)),
        U.value ? (S(), M("div", Kd, [
          (S(!0), M(de, null, Ve(Y(fe), (W) => (S(), M("p", { key: W }, [
            ce(B(W), 1),
            a("span", null, B(oe[W]), 1)
          ]))), 128)),
          P[32] || (P[32] = a("p", null, [
            ce("Ctrl+L"),
            a("span", null, "清屏"),
            ce("　Ctrl+0"),
            a("span", null, "重置字号")
          ], -1))
        ])) : X("", !0),
        J.value ? (S(), M("p", Wd, B(J.value), 1)) : X("", !0),
        R.value ? (S(), M("p", zd, "✗ " + B(R.value), 1)) : X("", !0)
      ], 512),
      a("div", Gd, [
        ne.value.length ? (S(), M("div", Jd, [
          (S(!0), M(de, null, Ve(ne.value, (W, ie) => (S(), M("button", {
            key: W,
            type: "button",
            role: "option",
            "aria-selected": ie === Q.value,
            class: We({ chosen: ie === Q.value }),
            onMousedown: P[6] || (P[6] = Fe(() => {
            }, ["prevent"])),
            onClick: (tt) => se(W)
          }, [
            a("b", null, B(W), 1),
            a("span", null, B(oe[W]), 1),
            Q.value === ie ? (S(), M("small", Xd, "Tab")) : X("", !0)
          ], 42, Yd))), 128))
        ])) : X("", !0),
        g.value ? (S(), M("div", Zd, [
          a("span", null, B(g.value.name) + " · 由当前模型识别", 1),
          a("button", {
            type: "button",
            "aria-label": "移除截图",
            onClick: P[7] || (P[7] = (W) => g.value = null)
          }, [
            G(Y(jt))
          ])
        ])) : X("", !0),
        a("input", {
          ref_key: "picker",
          ref: v,
          type: "file",
          accept: "image/jpeg,image/png,image/webp",
          hidden: "",
          onChange: P[8] || (P[8] = (W) => {
            b(v.value?.files?.[0]), v.value && (v.value.value = "");
          })
        }, null, 544),
        a("div", Qd, [
          P[33] || (P[33] = a("span", null, "›", -1)),
          Ze(a("textarea", {
            onPaste: x,
            ref_key: "input",
            ref: r,
            "onUpdate:modelValue": P[9] || (P[9] = (W) => u.value = W),
            rows: "1",
            maxlength: "12000",
            disabled: !A.value.configured || ke.value || I.value,
            "aria-label": "任务终端输入",
            placeholder: "直接提问，或输入 / 选择命令",
            onKeydown: Un
          }, null, 40, ep), [
            [ut, u.value]
          ]),
          A.value.configured ? (S(), M("button", {
            key: 0,
            class: "attachShot",
            type: "button",
            disabled: ke.value || I.value,
            title: A.value.vision_model ? "附加截图，也可粘贴" : "设置截图识别",
            "aria-label": "附加截图",
            onClick: P[10] || (P[10] = (W) => A.value.vision_model ? v.value?.click() : De())
          }, [
            G(Y(Ho))
          ], 8, tp)) : X("", !0)
        ]),
        a("div", np, [
          a("span", null, B(ke.value ? "Ctrl+C 停止" : ne.value.length ? "↑↓ 选择 · Tab 补全 · Esc 收起" : "Enter 发送 · Shift+Enter 换行 · ↑↓ 历史"), 1),
          ke.value ? (S(), M("button", {
            key: 0,
            type: "button",
            disabled: I.value,
            onClick: j
          }, [
            G(Y(Bo)),
            P[34] || (P[34] = ce("停止", -1))
          ], 8, sp)) : (S(), M("button", {
            key: 1,
            type: "button",
            disabled: !u.value.trim() && !g.value || I.value || !A.value.configured,
            onClick: p
          }, [
            P[35] || (P[35] = ce("发送", -1)),
            G(Y(No))
          ], 8, lp))
        ]),
        P[36] || (P[36] = a("small", null, "对话和工具结果会发送给所选模型。游戏目录只读。", -1))
      ])
    ], 38));
  }
}), qo = matchMedia("(prefers-reduced-motion: reduce)"), Ko = () => !qo.matches && !document.documentElement.classList.contains("masked"), Bs = /* @__PURE__ */ new WeakMap();
function op(e) {
  if (!e?.naturalWidth) return "167 150 240";
  if (Bs.has(e)) return Bs.get(e);
  const t = document.createElement("canvas");
  t.width = t.height = 12;
  const n = t.getContext("2d");
  n.drawImage(e, 0, 0, 12, 12);
  const s = n.getImageData(0, 0, 12, 12).data, l = [0, 0, 0];
  let i = 0;
  for (let r = 0; r < s.length; r += 4) {
    const u = s.subarray(r, r + 3), g = Math.max(...u), v = (g - Math.min(...u)) * s[r + 3];
    g < 45 || !v || (i += v, u.forEach((b, x) => l[x] += v * b));
  }
  const o = i ? l.map((r) => Math.round(32 + r * 209 / Math.max(...l))).join(" ") : "167 150 240";
  return Bs.set(e, o), o;
}
function rp(e) {
  const t = document.createElement("div");
  t.className = "wallGlow", document.querySelector("main").prepend(t);
  let n, s;
  function l() {
    cancelAnimationFrame(s), n?.classList.remove("lit"), n = null, t.classList.remove("lit");
  }
  e.addEventListener("pointermove", (i) => {
    if (!Ko() || i.pointerType === "touch") return l();
    const o = i.target.closest(".game"), r = o?.querySelector(".box");
    if (!r) return l();
    if (n !== r) {
      l(), n = r;
      const u = op(r.querySelector(":scope > img"));
      r.style.setProperty("--light", u), t.style.backgroundColor = "rgb(" + u + ")", r.classList.add("lit"), t.classList.add("lit");
    }
    cancelAnimationFrame(s), s = requestAnimationFrame(() => {
      const u = o.getBoundingClientRect(), g = (x) => Math.min(1, Math.max(0, x)), v = g((i.clientX - u.left) / u.width), b = g((i.clientY - u.top) / r.offsetHeight);
      r.style.setProperty("--tiltX", (0.5 - b) * 5 + "deg"), r.style.setProperty("--tiltY", (v - 0.5) * 6 + "deg"), r.style.setProperty("--spot", v * 100 + "% " + b * 100 + "%"), t.style.transform = "translate3d(" + (u.left + u.width / 2) + "px," + (u.top + r.offsetHeight / 2) + "px,0)";
    });
  }), e.addEventListener("pointerleave", l), e.addEventListener("click", l), window.addEventListener("scroll", l, { passive: !0 }), window.addEventListener("blur", l), qo.addEventListener("change", l);
}
let bn;
function pi(e, t, n = !1) {
  const s = !!bn;
  if (bn?.(), s || !Ko() || !e?.isConnected || e.hash !== location.hash) return;
  const l = e.querySelector(".box > img"), i = t.querySelector(".art img");
  if (!l?.naturalWidth || !i) return;
  const o = i.getBoundingClientRect();
  if (o.bottom < 0 || o.top >= innerHeight || !o.height) return;
  const r = l.parentElement;
  r.classList.add("landing");
  const u = l.getBoundingClientRect();
  if (r.classList.remove("landing"), u.bottom < 0 || u.top > innerHeight || !u.width || !o.width) return;
  const g = l.naturalWidth / l.naturalHeight, v = (R) => Math.min(R.width, R.height * g), b = v(u) / v(o);
  if (!Number.isFinite(b) || !b) return;
  const x = u.left + u.width / 2 - o.left - o.width / 2, F = u.top + u.height / 2 - o.top - o.height / 2;
  if (!n && !i.naturalWidth) {
    i.loading = "eager";
    const R = l.cloneNode();
    R.alt = "", R.loading = "eager", i.after(R), i.decode().then(() => R.remove(), () => R.remove());
  }
  const N = (i.naturalWidth ? i : l).cloneNode();
  N.decoding = "sync", N.className = "flyingCover", N.alt = "", N.loading = "eager", Object.assign(N.style, { position: "fixed", left: o.left + "px", top: o.top + "px", width: o.width + "px", height: o.height + "px", pointerEvents: "none", zIndex: 20, objectFit: "contain" }), (n ? document.body : t).append(N);
  const H = [{ transform: "translate(" + x + "px," + F + "px) scale(" + b + ")" }, { transform: "none" }], A = { fill: "both", duration: n ? 230 : 310, easing: "cubic-bezier(.2,.75,.25,1)" }, K = N.animate(n ? H.reverse() : H, A);
  r.classList.add("landing");
  const I = n ? l : i.parentElement;
  I.style.visibility = "hidden";
  function z() {
    bn === z && (bn = null, I.style.removeProperty("visibility"), N.remove(), r.classList.remove("landing"), window.removeEventListener("resize", z), t.removeEventListener("scroll", z), t.removeEventListener("close", z));
  }
  bn = z, window.addEventListener("resize", z), n || (t.addEventListener("scroll", z), t.addEventListener("close", z)), K.finished.then(z, z);
}
const hi = (e) => document.getElementById(e), Wo = {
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
}, zo = /* @__PURE__ */ new Set(["title_cn", "title_jp", "developers", "publishers", "release", "desc"]), vi = [...zo], mi = Object.keys(Wo).filter((e) => !zo.has(e)), gi = { steam: "Steam", dlsite: "DLsite", itch: "itch.io", official: "官方网站" }, yi = /* @__PURE__ */ new Set(["aliases", "developers", "publishers", "genres", "langs", "platforms", "sources"]), ap = (e) => [...new Set(e.split(/\r?\n/).map((t) => t.trim()).filter(Boolean))], Us = (e) => new Promise((t, n) => {
  if (e.size > 8 * 1024 * 1024) return n(Error("封面请小于 8 MB"));
  const s = new FileReader();
  s.onerror = () => n(Error("读取封面失败")), s.onload = () => t(s.result.split(",")[1]), s.readAsDataURL(e);
});
function up({ api: e, esc: t, series: n, meta: s, studios: l, href: i, refresh: o }) {
  const r = hi("editor");
  function u(g = null, v = !1) {
    const b = { ...g, aliases: g?.own_aliases || [], developers: g?.developers || [g?.dev || ""], publishers: g?.publishers || [g?.publisher || ""] }, x = (V, O) => '<option value="">未指定</option>' + V.map(([D, L]) => '<option value="' + t(D) + '" ' + (D === O ? "selected" : "") + ">" + t(L) + "</option>").join(""), F = (V, O) => V === "series_id" ? '<select name="series_id">' + x(n.map((D) => [D.id, D.name || D.id]), O) + "</select>" : V === "lookup_id" ? '<select name="lookup_id">' + x(s.lookup_ids.map((D) => [D, D]), O) + "</select>" : yi.has(V) || ["desc", "notes"].includes(V) ? '<textarea rows="' + (V === "desc" ? 4 : 2) + '" name="' + V + '">' + t(Array.isArray(O) ? O.join(`
`) : O) + "</textarea>" : '<input name="' + V + '" value="' + t(O) + '" ' + (V === "title_cn" ? "required" : "") + ">", N = (V) => '<div><label for="edit-' + V + '">' + Wo[V] + "</label>" + F(V, b[V]).replace(" name=", ' id="edit-' + V + '" name=') + "</div>";
    let H = g?.assets?.cover ? "/img?id=" + encodeURIComponent(g.id) + "&f=" + encodeURIComponent(g.assets.cover) : "";
    r.innerHTML = '<form><div class="row"><h2>' + (g ? "编辑资料" : "添加作品") + '</h2><button type="button" data-close aria-label="关闭">✕</button></div><p>只填标题即可收藏，其余资料按需补充；多项请每行填一项。</p><div class="editLayout"><div class="editCover"><div class="preview"></div><label>选择封面<input type="file" name="cover" accept="image/png,image/jpeg,image/webp"></label><button type="button" hidden class="revert">取消更换</button><small>PNG · JPEG · WebP　≤ 8 MB</small></div><div class="formGrid">' + vi.map(N).join("") + "</div></div>" + (g ? '<div class="galleryEdit"><div class="row"><h3>游戏画廊</h3><label class="galleryAdd">添加截图<input type="file" id="galleryAdd" multiple accept="image/png,image/jpeg,image/webp"></label></div><div class="galleryGrid"></div><input type="file" hidden id="replaceShot" accept="image/png,image/jpeg,image/webp"><small>拖动调整顺序。图片操作立即保存，可撤销；移出画廊会保留已设为封面的图片。</small></div>' : "") + '<details class="extra"><summary>更多字段</summary><div class="formGrid">' + mi.map(N).join("") + '</div><h3>商店与官网</h3><div class="formGrid">' + Object.entries(gi).map(([V, O]) => "<label>" + O + '<input type="url" name="url-' + V + '" value="' + t(g?.links?.[V]) + '"></label>').join("") + '</div></details><footer class="row"><output role="alert"></output><button class="accent">保存到收藏</button></footer></form>';
    const A = r.querySelector("form"), K = A.elements.cover, I = A.querySelector(".preview"), z = A.querySelector(".revert");
    function R(V) {
      if (I.textContent = "暂无封面", !V) return;
      const O = new Image();
      O.alt = "封面预览", O.src = V, I.replaceChildren(O);
    }
    if (R(H), z.onclick = () => {
      K.value = "", z.hidden = !0, A.querySelector("output").textContent = "", R(H);
    }, K.onchange = async () => {
      const V = K.files[0];
      if (!V) return z.click();
      try {
        const O = await Us(V);
        if (K.files[0] !== V) return;
        R("data:" + V.type + ";base64," + O), z.hidden = !1, A.querySelector("output").textContent = "";
      } catch (O) {
        z.click(), A.querySelector("output").textContent = O.message;
      }
    }, g && A.querySelector(".galleryEdit")) {
      let le = function(ne, se) {
        const ue = [...T.shots];
        ne === se || ne < 0 || ne >= ue.length || se < 0 || se >= ue.length || (ue.splice(se, 0, ue.splice(ne, 1)[0]), Q({ order: ue }));
      }, ee = function() {
        O.innerHTML = (T.shots || []).map((ne, se) => '<figure draggable="true" data-index="' + se + '"><img draggable="false" loading="lazy" alt="截图 ' + (se + 1) + '" src="' + t(fe(ne)) + '"><figcaption><button type="button" data-act="cover" ' + (T.cover === ne ? "disabled>当前封面" : ">设为封面") + '</button><button type="button" data-act="replace">替换</button><button type="button" data-act="remove">移出</button></figcaption><div class="moveShot"><button type="button" aria-label="前移" data-act="left" ' + (se ? "" : "disabled") + '>←</button><button type="button" aria-label="后移" data-act="right" ' + (se === T.shots.length - 1 ? "disabled" : "") + ">→</button></div></figure>").join("");
      };
      var U = le, te = ee;
      const V = A.querySelector("output"), O = A.querySelector(".galleryGrid"), D = A.querySelector("#replaceShot");
      let L = g.revision, T = g.assets || {}, ae, oe;
      const fe = (ne) => "/img?id=" + encodeURIComponent(g.id) + "&f=" + encodeURIComponent(ne) + "&v=" + L, Q = async (ne) => {
        if (!A.dataset.writing) {
          A.dataset.writing = "1", V.textContent = "正在保存…";
          try {
            const se = await e("gallery", { id: g.id, expected: L, ...ne });
            L = se.revision, T = se.assets, g = { ...g, revision: L, assets: T }, H = T.cover ? fe(T.cover) : "", (ne.cover || !K.files.length) && z.click(), ee(), V.textContent = "图片已保存", window.dispatchEvent(new Event("vault-changed"));
          } catch (se) {
            V.textContent = se.message;
          } finally {
            delete A.dataset.writing;
          }
        }
      };
      ee(), O.onclick = (ne) => {
        const se = ne.target.closest("button")?.dataset.act;
        if (!se) return;
        const ue = Number(ne.target.closest("figure").dataset.index), ge = T.shots[ue];
        se === "cover" && Q({ cover: ge }), se === "remove" && confirm("从画廊移出这张截图？") && Q({ remove: [ge] }), se === "replace" && (ae = ge, D.click()), (se === "left" || se === "right") && le(ue, ue + (se === "left" ? -1 : 1));
      }, O.ondragstart = (ne) => {
        oe = Number(ne.target.closest("figure").dataset.index), ne.dataTransfer.setData("text/plain", String(oe));
      }, O.ondragend = () => {
        oe = null;
      }, O.ondragover = (ne) => {
        oe != null && ne.preventDefault();
      }, O.ondrop = (ne) => {
        ne.preventDefault();
        const se = ne.target.closest("figure");
        oe != null && se && le(oe, Number(se.dataset.index));
      }, D.onchange = A.querySelector("#galleryAdd").onchange = async (ne) => {
        const se = Array.from(ne.target.files);
        if (ne.target.value = "", !!se.length)
          try {
            if (se.length > 16 || se.reduce((ge, me) => ge + me.size, 0) > 44e6) throw Error("请分批添加，每批最多 16 张、总计 44 MB");
            const ue = await Promise.all(se.map(Us));
            await Q(ne.target === D ? { add: ue, replace: ae } : { add: ue });
          } catch (ue) {
            V.textContent = ue.message;
          }
      };
    }
    const J = new FormData(A);
    A.onsubmit = async (V) => {
      if (V.preventDefault(), A.dataset.writing) return;
      const O = A.querySelector(".accent");
      O.disabled = !0;
      const D = new FormData(A), L = {};
      try {
        for (const fe of [...vi, ...mi]) {
          const Q = D.get(fe).trim();
          Q !== J.get(fe).trim() && (L[fe] = yi.has(fe) ? ap(Q) : Q);
        }
        if ("developers" in L) {
          L.dev = L.developers.join(", "), L.studio_id = null;
          const fe = L.developers[0], Q = l.filter((le) => !le.id.startsWith("name-") && fe && [le.id, le.name_cn, le.name_jp, ...le.aliases || []].includes(fe));
          Q.length === 1 && (L.studio_id = Q[0].id);
        }
        "publishers" in L && (L.publisher = L.publishers.join(", "));
        for (const fe of Object.keys(gi)) {
          const Q = "url-" + fe;
          J.get(Q) !== D.get(Q) && ((L.links ??= {})[fe] = D.get(Q).trim());
        }
        const T = D.get("cover"), ae = await e("card", {
          action: g ? "edit" : "create",
          id: g?.id,
          expected: g?.revision,
          patch: L,
          cover: T.size ? await Us(T) : null
        });
        r.close(), await o(!0);
        const oe = i("game", ae.id);
        location.hash !== oe && (location.hash = oe);
      } catch (T) {
        A.querySelector("output").textContent = T.message, O.disabled = !1;
      }
    }, r.showModal(), r.scrollTop = 0, v && A.querySelector(".galleryEdit")?.scrollIntoView({ block: "start" });
  }
  return hi("addCard").onclick = () => u(), u;
}
const qs = new URLSearchParams(location.search).has("desktop"), Le = (e) => document.getElementById(e), Xn = encodeURIComponent, Se = (e) => String(e ?? "").replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;"), dt = (e, t) => (e || []).map(t).join(""), cp = (e, t) => /^https?:\/\//i.test(e) ? `<a target="_blank" rel="noopener noreferrer" class="gold" href="${Se(e)}">${Se(t)} ↗</a>` : "";
async function gt(e, t) {
  const n = await fetch("/api/" + e, t ? { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(t) } : {}), s = await n.json();
  if (!n.ok) throw Error(s.error);
  return s;
}
window.onunhandledrejection = (e) => alert(e.reason.message);
async function fp(e) {
  const t = () => Promise.all("cards studios series groups meta".split(" ").map((h) => gt(h)));
  let n = (await gt("changes").catch(() => null))?.stamp, [s, l, i, o, r] = await t(), u = (h) => new Map(h.map((w) => [w.id, w])), g = u(s), v = u(l);
  const b = (h) => h.name_cn || h.name || h.name_jp || h.title_cn || h.id, x = (h) => v.get(h.studio_id), F = (h) => x(h) ? b(x(h)) : h.dev, N = (h, w) => "#/" + h + "/" + Xn(w), H = up({ api: gt, esc: Se, series: i, meta: r, studios: l, href: N, refresh: se }), A = (h, w, C) => "/" + (C ? "thumb" : "img") + "?id=" + Xn(h.id) + "&f=" + Xn(w) + "&v=" + Xn(h.revision || n), K = (h, w = !0) => h?.assets?.cover ? `<img loading="lazy" decoding="async" alt="${Se(b(h))}" src="${A(h, w ? h.thumbs.cover : h.assets.cover, w)}">` : "", I = Le("search"), z = Le("grid"), R = Le("detail"), J = Le("options");
  let U = "", te = "", V = "#/", O = [], D = 0, L;
  rp(z);
  let T = [], ae, oe;
  function fe() {
    const h = new Set(T.filter((_) => _.checked).map((_) => JSON.stringify([_.name, _.value]))), w = r.facets;
    oe = l.filter((_) => !_.id.startsWith("name-"));
    const C = { 状态: ["收藏中", "全部", "待确认"], 语言: w.langs, 平台: w.platforms, 评分: ["≥4", "≥3"], 其他: ["显示重复副本", "有 DLC", "有本地副本", "可更新", "已分组"], 类型: w.genres, 厂商: oe.map((_) => _.id) };
    J.innerHTML = dt(Object.entries(C), ([_, c]) => `<h3>${_}</h3>` + dt(c, (f, k) => `<label><input type="${["状态", "评分"].includes(_) ? "radio" : "checkbox"}" name="${_}" value="${Se(f)}" ${_ === "状态" && !k ? "checked" : ""}>${Se(_ === "厂商" ? b(v.get(f)) + " · " + v.get(f).card_count : f)}</label>`)), T = [...J.querySelectorAll("input")], ae = T[0];
    for (const _ of T) h.has(JSON.stringify([_.name, _.value])) && (_.checked = !0);
  }
  fe();
  const Q = (h) => h.normalize("NFKC").toLowerCase().replace(/\s+/g, ""), le = (h) => Q(JSON.stringify(h)).includes(Q(I.value));
  e.saveSort || (Le("sort").selectedIndex = Number(localStorage.wallSort) || 0);
  let ee = Promise.resolve();
  const ne = () => document.querySelector("#editor[open],#zoom[open],.firmEditor[open],.shelf[open],.importer[open]");
  function se(h = !1) {
    const w = ee.then(async () => {
      if (!h && ne()) return;
      const C = (await gt("changes").catch(() => null))?.stamp;
      if (!h && (!C || C === n)) return;
      const [_, c, f, k, p] = await t();
      if (!h && ne()) return;
      s = _, l.splice(0, l.length, ...c), i.splice(0, i.length, ...f), o = k, Object.assign(r, p), g = u(s), v = u(l), n = C;
      const j = window.scrollY;
      if (fe(), me(), window.scrollTo(0, j), R.open && L) {
        const Z = R.scrollTop, ve = D, ye = g.get(L.id);
        ye ? (m(ye), Ie(ve), R.scrollTop = Z) : R.close();
      }
    });
    return ee = w.catch(() => {
    }), w;
  }
  const ue = () => {
    document.hidden || se().catch(() => {
    });
  };
  n !== void 0 && (setInterval(ue, 4e3), window.addEventListener("focus", ue), document.addEventListener("visibilitychange", ue), window.addEventListener("vault-changed", ue), document.addEventListener("close", ue, !0), window.addEventListener("vault-imported", async (h) => {
    await se(!0), h.detail && (location.hash = N("game", h.detail));
  })), Le("refresh").onclick = async () => {
    n !== void 0 && await gt("refresh", {}), await se(!0);
  };
  function ge() {
    T.forEach((h) => h.checked = h === ae), I.value = "", Le("sort").selectedIndex = 0, me();
  }
  function me() {
    const h = { studios: oe, series: te ? null : i, groups: o }[U], w = u({ studio: l, series: i, group: o }[U] || []).get(te);
    if (e.firm.value = U === "studio" ? w : null, e.page.value = { route: U, title: w ? b(w) : { studios: "厂商", series: "系列", groups: "分组" }[U] || "我的收藏", list: !!h, homepage: /^https?:\/\//i.test(w?.homepage) ? w.homepage : "" }, h) {
      e.items.value = h.filter((p) => le(p)).map((p) => {
        const j = p.works || p.ids;
        return {
          id: p.id,
          title: b(p),
          url: N({ studios: "studio", series: "series", groups: "group" }[U], p.id),
          count: j.length,
          color: p.color,
          homepage: /^https?:\/\//i.test(p.homepage) ? p.homepage : null,
          roles: p.roles ? "开发 " + (p.roles.developer?.length || 0) + " · 发行 " + (p.roles.publisher?.length || 0) : p.type,
          pictures: j.map((Z) => g.get(Z)).filter((Z) => Z?.assets?.cover).slice(0, 4).map((Z) => A(Z, Z.thumbs.cover, !0))
        };
      });
      return;
    }
    const C = T.filter((p) => p.checked && p !== T[0]);
    e.filters.value = C.map((p) => ({ index: T.indexOf(p), label: p.parentNode.textContent }));
    const _ = (p, j) => C.some((Z) => Z.name === p && Z.value === j), c = (p, j) => !C.some((Z) => Z.name === p) || C.some((Z) => Z.name === p && j?.includes(Z.value));
    O = s.filter((p) => !p.archived && (!te || (w?.works || w?.ids || []).includes(p.id)) && (_("状态", "全部") || (_("状态", "待确认") ? !["verified", "ignored"].includes(p.status) : p.status !== "ignored")) && (!p.duplicate_of || _("其他", "显示重复副本")) && le([p.id, p.title_cn, p.title_jp, p.aliases, p.dev, x(p)?.aliases, F(p), p.genres, p.publisher, p.developers, p.publishers, p.notes, p.lookup, p.clues, p.links_norm]) && c("厂商", p.companies?.map((j) => j.id) || [p.studio_id]) && c("语言", p.langs) && c("平台", p.platforms_norm) && c("类型", p.genres) && (!_("其他", "有 DLC") || p.dlcs?.length) && (!_("其他", "可更新") || p.update_available) && (!_("其他", "有本地副本") || p.copies.some((j) => j.folder_ok)) && (!_("其他", "已分组") || o.some((j) => j.ids.includes(p.id))) && (p.rating || 0) >= (_("评分", "≥4") ? 4 : _("评分", "≥3") ? 3 : 0));
    const f = [null, (p, j) => j.rating - p.rating, (p, j) => String(j.release || "").localeCompare(p.release || ""), (p, j) => b(p).localeCompare(b(j), "zh"), (p, j) => String(j.updated).localeCompare(p.updated), (p, j) => j.size_mb - p.size_mb][Le("sort").selectedIndex];
    f && O.sort(f);
    const k = (p, j = F(p)) => ({
      id: p.id,
      url: N("game", p.id),
      title: b(p),
      original: p.title_jp,
      dev: j,
      shots: (p.assets?.shots || []).map((Z) => A(p, Z, !1)),
      cover: p.assets?.cover ? A(p, p.thumbs.cover, !0) : null,
      art: p.assets?.cover ? A(p, p.assets.cover, !1) : null
    });
    e.collection.value = s.filter((p) => !p.archived && !p.duplicate_of && p.status !== "ignored").map((p) => k(p)), e.empty.value = !s.length, e.items.value = O.map((p) => k(p, U === "studio" ? [["developer", "开发"], ["publisher", "发行"]].filter(([j]) => w?.roles?.[j]?.includes(p.id)).map(([, j]) => j).join(" · ") : F(p)));
  }
  function Ie(h) {
    const w = L.assets?.shots || [];
    w.length && (D = (h + w.length) % w.length, Le("shot").innerHTML = `<img alt="截图 ${D + 1}" src="${A(L, w[D])}">`, Le("shotPosition").textContent = D + 1 + " / " + w.length, [...Le("film").children].forEach((C, _) => C.classList.toggle("active", _ === D)), Le("film").scrollLeft = Le("film").children[D].offsetLeft - Le("film").children[0].offsetLeft);
  }
  function Ee() {
    Le("members").innerHTML = dt(o, (h) => `<label><input type="checkbox" data-group="${Se(h.id)}" ${h.ids.includes(L.id) ? "checked" : ""}>${Se(h.name)}</label>`) + '<button data-op="create">＋ 新建并加入</button>';
  }
  function Ce(h, w, C) {
    const _ = h.companies?.filter((c) => c.role === w && v.has(c.id)) || [];
    return _.length ? '<div class="company">' + C + "　" + dt(_, (c) => c.id.startsWith("name-") ? `<span>${Se(b(v.get(c.id)))}</span>` : `<a href="${N("studio", c.id)}">${v.get(c.id).logo ? `<img alt="" src="data:image/png;base64,${Se(v.get(c.id).logo)}">` : ""}${Se(b(v.get(c.id)))}</a>`) + "</div>" : "";
  }
  function Ge(h) {
    try {
      const w = new URL(h).hostname.replace(/^www[.]/, ""), [C, _, c] = w === "store.steampowered.com" ? ["Steam", '<svg viewBox="0 0 24 24" width="20" fill="none" stroke="currentColor" stroke-width="2"><circle cx="16" cy="7" r="5"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="3.5"/><path d="M1 14l7 3m0-4 3-6m0 10 6-5"/></svg>', "steam"] : w === "dlsite.com" ? ["DLsite", "DL", "dlsite"] : w.endsWith(".itch.io") ? ["itch.io", '<svg viewBox="0 0 24 24" width="18" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 8l2-5h14l2 5M4 10v10h16V10M2 8h20M8 16l1-3h6l1 3"/></svg>', "itch"] : [w, "↗", "web"];
      return /^https?:/.test(h) ? `<a class="platform ${c}" title="${Se(w)}" href="${Se(h)}" target="_blank" rel="noopener noreferrer"><b>${_}</b>${C}</a>` : "";
    } catch {
      return "";
    }
  }
  function ke(h) {
    const w = dt([...new Set(Object.values(h.links_norm || {}))], Ge);
    return w ? '<h3>作品出处</h3><div class="tools">' + w + "</div>" : "";
  }
  function Ne(h) {
    const { assets: w, thumbs: C } = L, _ = w.cover ? 1 : 0, c = (k, p, j) => ({ url: A(L, k), thumb: A(L, p, !0), label: j }), f = (w.shots || []).map((k, p) => c(k, C.shots[p], "截图 " + (p + 1)));
    _ && f.unshift(c(w.cover, C.cover, "封面")), f.length && e.viewer.open(b(L), f, h ? 0 : D + _, (k) => {
      k >= _ && Ie(k - _);
    });
  }
  let Pe;
  function m(h) {
    const w = !R.open;
    w && (Pe = { y: scrollY, link: [...z.querySelectorAll(".game")].find((p) => p.hash === location.hash) });
    const C = O.indexOf(h);
    L = h;
    const _ = s.filter((p) => p !== h && (p.duplicate_of || p.id) === (h.duplicate_of || h.id)), c = h.archived ? -1 : h.copies.findIndex((p) => p.exe_ok), f = h.series_id ? s.filter((p) => p.id !== h.id && p.series_id === h.series_id && !p.archived && !p.duplicate_of && p.status !== "ignored") : [], k = K(h, !1);
    R.innerHTML = `<div class="detailNav"><button data-close>←　返回</button>
    <span>${C >= 0 && O.length > 1 ? C + 1 + " / " + O.length : ""}</span><button id="editCard">编辑资料</button>${e.shelf() && C >= 0 ? '<button id="shelfFromDetail">全屏浏览</button>' : ""}
    ${qs || h.can_undo ? `<details class="more"><summary aria-label="更多操作">•••</summary><div>
    ${qs && !h.archived ? '<button id="bind">关联目录</button>' : ""}
    ${h.can_undo ? '<button data-card="undo">撤销上次修改</button>' : ""}
    </div></details>` : ""}${O.includes(h) && O.length > 1 ? '<button aria-label="上一部" data-next="-1">‹</button><button aria-label="下一部" data-next="1">›</button>' : ""}</div>
  <div class="hero ${k ? "" : "noCover"}"><div class="haze" aria-hidden="true">${k}</div>
    ${k ? '<button class="art" aria-label="放大封面">' + k + "</button>" : ""}
    <div class="identity">
    <small class="releaseMeta">${Se([h.release, h.rating != null ? "★ " + h.rating : "", h.sales != null ? "销量 " + h.sales : ""].filter(Boolean).join("　 ·　 "))}</small>
    <h1>${Se(b(h))}</h1><p>${h.title_jp !== b(h) ? Se(h.title_jp) : ""}</p>
    ${Ce(h, "developer", "开发商")}${Ce(h, "publisher", "发行商")}
    ${h.series_id ? `<a href="${N("series", h.series_id)}">查看系列 →</a>` : ""}
    <p>${dt([...h.langs || [], ...h.genres || []], (p) => '<span class="tag">' + Se(p) + "</span>")}</p>
    <div class="tools">${c >= 0 ? `<button class="accent" data-run="launch" data-i="${c}">▶　启动游戏</button>` : ""}
    ${h.copies.some((p) => p.folder_ok) ? `<button data-run="folder" data-i="${h.copies.findIndex((p) => p.folder_ok)}">打开目录</button>` : ""}</div>
    </div></div>
  <div class="body"><div>
  ${h.desc ? "<h3>作品简介</h3><p>" + Se(h.desc) + "</p>" : ""}
  <div class="row shotHeading"><h3>游戏画廊</h3><small id="shotPosition"></small><button id="manageShots">管理图片</button></div>
  ${h.thumbs.shots.length ? `<button id="shot" aria-label="放大截图"></button><div class="strip" id="film">${dt(h.thumbs.shots, (p, j) => `<button data-slide="${j}"><img loading="lazy" alt="第 ${j + 1} 张" src="${A(h, p, !0)}"></button>`)}</div>` : ""}
  <p>${Se(h.notes)}</p>
  ${h.dlcs?.length ? "<h3>DLC · " + h.dlcs.length + "</h3>" : ""}
  ${dt(h.dlcs, (p) => `<p>${p.local ? "本地已有" : p.local === !1 ? "本地未收录" : "未知"} · ${cp(p.link, p.title) || Se(p.title)}</p>`)}</div>
  <div>${ke(h)}
  ${f.length ? "<h3>同系列收藏</h3>" + dt(f, (p) => `<a class="sibling" href="${N("game", p.id)}">${K(p)}<span>${Se(b(p))}</span></a>`) : ""}
  <h3>我的分组</h3><div id="members"></div>
  ${h.copies.length ? `<details><summary>本地副本 · ${h.copies.length}　${Se(h.version_local)}</summary>
  <p>最新 ${Se(h.version_latest || "未知")} · ${h.update_available == null ? "更新未知" : h.update_available ? "可更新" : "无更新"}</p>
  ${dt(h.copies, (p, j) => `<article><p>${Se(p.path)}<br>${Se(p.exe || "未指定主程序")} · ${Se(p.size_mb ?? "—")} MB · ${Se(p.version || "版本未知")}</p>
  <button data-run="launch" data-i="${j}" ${p.exe_ok ? "" : "disabled"}>启动</button> <button data-run="folder" data-i="${j}" ${p.folder_ok ? "" : "disabled"}>打开目录</button><p>${p.folder_ok ? p.exe_ok ? "" : "主程序不可用" : "目录不可用"}</p></article>`)}
  </details>` : ""}
  ${_.length ? "<h3>同作品其他副本</h3>" + dt(_, (p) => `<a href="${N("game", p.id)}">${Se(p.id)}</a>`) : ""}
  </div></div>`, e.attachWindow(R), Ee(), R.showModal(), Ie(0), R.scrollTop = 0, w && pi(Pe?.link, R);
  }
  function d() {
    const [h = "", w = ""] = location.hash.slice(2).split("/");
    if (h === "archive") {
      location.replace("#/");
      return;
    }
    const C = decodeURIComponent(w);
    if (h === "game" && g.has(C)) {
      z.children.length || me(), Le("zoom").close(), m(g.get(C));
      return;
    }
    Le("zoom").close(), R.close(), (U !== h || te !== C) && (I.value = "", T.forEach((_) => _.checked = _ === ae), window.scrollTo(0, 0)), U = h, te = C, V = location.hash || "#/", me();
  }
  R.onclose = () => {
    R.open || (location.hash.startsWith("#/game/") && history.replaceState(null, "", V), Pe && location.hash === V && (Pe.link?.focus({ preventScroll: !0 }), window.scrollTo(0, Pe.y)), Pe = null);
  }, R.addEventListener("click", (h) => {
    h.target.closest('a[href^="#/"]') && !h.target.closest("a").hash.startsWith("#/game/") && ge();
  });
  function y() {
    pi(Pe?.link, R, !0), R.close();
  }
  R.addEventListener("cancel", (h) => {
    h.preventDefault(), y();
  }), document.querySelectorAll("dialog").forEach((h) => h.addEventListener("click", (w) => {
    w.target === h && (h === R ? y() : h.close());
  })), window.onhashchange = d, I.oninput = me, J.onchange = me, Le("sort").onchange = () => {
    const h = Le("sort").selectedIndex;
    e.saveSort ? e.saveSort(h) : localStorage.wallSort = String(h), me();
  }, Le("filter").onclick = () => Le("sheet").showModal();
  async function $(h) {
    o = await gt("groups", h), R.open && Ee(), me();
  }
  document.onchange = async (h) => {
    const w = h.target;
    if (w.type === "color" && await $({ action: "set_color", id: w.parentNode.dataset.id, color: w.value }), w.dataset.group) try {
      await $({ action: w.checked ? "add_game" : "remove_game", id: w.dataset.group, card_id: L.id });
    } finally {
      Ee();
    }
  }, document.onclick = async (h) => {
    const w = h.target.closest("button");
    if (!w) return;
    const C = w.dataset;
    if ("close" in C && (w.closest("dialog") === R ? y() : w.closest("dialog").close()), "reset" in C && ge(), "index" in C && (T[C.index].checked = !1, T.some((_) => _.name === "状态" && _.checked) || (T[0].checked = !0), me()), C.next && location.replace(N("game", O[(O.indexOf(L) + Number(C.next) + O.length) % O.length].id)), (w.id === "editCard" || w.id === "manageShots") && H(L, w.id === "manageShots"), w.id === "shelfFromDetail" && (R.close(), e.shelf()?.open(L.id)), w.id === "bind" && (await gt("bind", { id: L.id })).changed && await se(!0), C.card === "undo" && (await gt("card", { action: C.card, id: L.id, expected: L.revision }), await se(!0)), (w.id === "shot" || w.classList.contains("art")) && Ne(w.id !== "shot"), C.slide && Ie(+C.slide), !(C.run === "launch" && L.status !== "verified" && !confirm(`主程序由扫描推测，请确认路径正确且文件可信。
` + L.copies[+C.i].exe)) && (C.run && await gt("launch", { id: L.id, index: +C.i, action: C.run }), C.op)) {
      const _ = C.op, c = w.parentNode.dataset.id || "";
      if (_ === "delete") {
        confirm("删除这个分组？游戏和名片会保留。") && await $({ action: _, id: c });
        return;
      }
      const f = prompt("分组名称")?.trim();
      if (!f) return;
      await $({ action: _, id: c, name: f }), R.open && _ === "create" && await $({ action: "add_game", id: o.at(-1).id, card_id: L.id });
    }
  }, document.onkeydown = (h) => {
    R.open && !Le("zoom").open && !Le("editor").open && ["ArrowLeft", "ArrowRight"].includes(h.key) && (h.preventDefault(), Ie(D + (h.key === "ArrowLeft" ? -1 : 1))), !document.querySelector("dialog[open]") && (h.key === "/" && document.activeElement !== I && (h.preventDefault(), I.focus()), h.key === "Escape" && (I.value = "", me()));
  }, d(), qs && await gt("ready", {});
}
const dp = {
  key: 1,
  id: "frame",
  class: "frame"
}, pp = {
  "data-win": "minimize",
  "aria-label": "最小化"
}, hp = {
  "data-win": "maximize",
  "aria-label": "最大化或还原"
}, vp = {
  "data-win": "close",
  "aria-label": "关闭"
}, mp = { "aria-label": "主导航" }, gp = ["href", "aria-label", "title"], yp = { class: "heading" }, bp = { class: "titleLine" }, _p = {
  key: 0,
  class: "count"
}, wp = { class: "search" }, kp = { class: "controls" }, xp = {
  class: "sort",
  title: "排序"
}, Cp = ["aria-pressed"], Sp = {
  class: "accent",
  popovertarget: "addMenu",
  title: "添加与管理",
  "aria-label": "添加与管理"
}, $p = { id: "addCard" }, Mp = { id: "refresh" }, Ep = {
  key: 0,
  class: "accent",
  "data-op": "create",
  "aria-label": "新建分组",
  title: "新建分组"
}, Tp = {
  key: 1,
  id: "chips"
}, Ap = ["data-index"], Pp = {
  key: 2,
  role: "alert"
}, Lp = ["href"], Op = {
  key: 0,
  class: "strip"
}, Rp = ["src"], Ip = ["href"], Dp = ["data-id"], jp = ["value"], Fp = ["href", "title"], Np = { class: "box" }, Vp = {
  class: "wash",
  "aria-hidden": "true"
}, Hp = ["src"], Bp = ["src"], Up = {
  key: 1,
  class: "placeholder"
}, qp = { class: "gameTitle" }, Kp = { key: 0 }, Wp = {
  key: 2,
  class: "welcome"
}, zp = {
  key: 1,
  "data-op": "create"
}, Gp = {
  key: 2,
  "data-reset": ""
}, Jp = { class: "row prefsHead" }, Yp = ["aria-checked"], Xp = ["aria-checked"], Zp = { class: "aiSettings" }, Qp = ["value"], eh = ["placeholder"], th = ["placeholder"], nh = { class: "aiModelRow" }, sh = { id: "aiModelOptions" }, lh = ["value"], ih = ["disabled"], oh = { key: 0 }, rh = { class: "optionalAI" }, ah = { class: "row" }, uh = ["disabled"], ch = ["disabled"], fh = ["disabled"], dh = { role: "status" }, ph = { class: "help" }, hh = { class: "row" }, vh = ["disabled"], mh = { role: "status" }, gh = ["value"], yh = /* @__PURE__ */ hn({
  __name: "App",
  setup(e) {
    const t = /* @__PURE__ */ q(), n = /* @__PURE__ */ an(), s = /* @__PURE__ */ q(), l = /* @__PURE__ */ q(), i = /* @__PURE__ */ q(), o = /* @__PURE__ */ an({ route: "", title: "我的收藏", list: !1, homepage: "" }), r = /* @__PURE__ */ an([]), u = /* @__PURE__ */ an([]), g = /* @__PURE__ */ an([]), v = [["", "收藏", fi], ["studios", "厂商", Du], ["series", "系列", qu], ["groups", "分组", Vu]], b = { studio: "studios", group: "groups" }, x = Te(() => b[o.value.route] ?? o.value.route), F = /* @__PURE__ */ q(!1), N = /* @__PURE__ */ q(!1), H = /* @__PURE__ */ q(""), A = /* @__PURE__ */ q(), K = /* @__PURE__ */ q(!1), I = /* @__PURE__ */ q(!1), z = new URLSearchParams(location.search).has("desktop"), R = (_) => document.getElementById(_);
    async function J(_) {
      const c = await fetch("/api/window", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: _ }) });
      if (!c.ok) throw Error("窗口操作失败");
      return c.json();
    }
    function U(_) {
      if (K.value) {
        const c = R("frame").cloneNode(!0);
        c.removeAttribute("id"), _.prepend(c);
      }
    }
    function te(_) {
      I.value = _, document.documentElement.classList.toggle("masked", _);
    }
    const V = /* @__PURE__ */ q(localStorage.originalTitle === "true");
    async function O() {
      const _ = !V.value;
      K.value ? await J(_ ? "original" : "translated") : localStorage.originalTitle = String(_), V.value = _;
    }
    const D = /* @__PURE__ */ q(localStorage.compactDisplay === "true"), L = /* @__PURE__ */ q(""), T = /* @__PURE__ */ q(""), ae = [{ id: "deepseek", label: "DeepSeek", base: "https://api.deepseek.com" }, { id: "openai", label: "OpenAI", base: "https://api.openai.com/v1" }, { id: "openrouter", label: "OpenRouter", base: "https://openrouter.ai/api/v1" }, { id: "custom", label: "自定义（OpenAI 兼容）", base: "" }], oe = /* @__PURE__ */ q({ mcp_url: "", mcp_tools: "" }), fe = /* @__PURE__ */ q(!1), Q = /* @__PURE__ */ q(!1), le = /* @__PURE__ */ q(""), ee = /* @__PURE__ */ q(""), ne = /* @__PURE__ */ q("deepseek"), se = /* @__PURE__ */ q(""), ue = /* @__PURE__ */ q(""), ge = /* @__PURE__ */ q(!1), me = /* @__PURE__ */ q(!1), Ie = /* @__PURE__ */ q(!1), Ee = /* @__PURE__ */ q([]);
    function Ce(_) {
      return ae.find((c) => c.id === _)?.base || "";
    }
    function Ge(_, c) {
      const f = (_ || "").toLowerCase(), k = (c || "").toLowerCase();
      return f.includes("deepseek.com") ? "deepseek" : f.includes("openai.com") ? "openai" : f.includes("openrouter.ai") ? "openrouter" : k.startsWith("deepseek/") ? "deepseek" : k.startsWith("openai/") ? "openai" : k.startsWith("openrouter/") ? "openrouter" : _ ? "custom" : "deepseek";
    }
    function ke() {
      le.value = Ce(ne.value), Ee.value = [], ue.value = "";
    }
    async function Ne() {
      try {
        const _ = await fetch("/api/assistant/status");
        if (!_.ok) throw Error();
        const c = await _.json();
        oe.value = { mcp_url: c.mcp_url || "", mcp_tools: c.mcp_tools || "" }, fe.value = !!c.configured, Q.value = !!c.has_key, le.value = c.base_url || "", ee.value = c.model || "", !le.value && !ee.value && !Q.value ? (ne.value = "deepseek", le.value = Ce("deepseek")) : ne.value = Ge(le.value, ee.value);
      } catch {
        fe.value = !1;
      }
    }
    async function Pe() {
      Ie.value = !0, ue.value = "正在读取模型列表…";
      try {
        const _ = await fetch("/api/assistant/models", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ base_url: le.value, api_key: se.value }) }), c = await _.json();
        if (!_.ok) throw Error(c.error || "读取模型失败");
        Ee.value = Array.isArray(c.models) ? c.models : [], ue.value = Ee.value.length ? `已读取 ${Ee.value.length} 个模型，可在输入框中选择` : "服务商返回了空模型列表，可直接输入模型名";
      } catch (_) {
        ue.value = _.message;
      } finally {
        Ie.value = !1;
      }
    }
    async function m() {
      if (!ee.value.trim()) {
        ue.value = "请先选择或填写模型";
        return;
      }
      me.value = !0, ue.value = "正在测试连接…";
      try {
        const _ = await fetch("/api/assistant/test", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ base_url: le.value, model: ee.value, api_key: se.value }) }), c = await _.json();
        if (!_.ok) throw Error(c.error || "测试失败");
        ue.value = "连接成功，模型可用";
      } catch (_) {
        ue.value = _.message;
      } finally {
        me.value = !1;
      }
    }
    async function d() {
      ge.value = !0, ue.value = "";
      try {
        const _ = await fetch("/api/assistant/config", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...oe.value, base_url: le.value, model: ee.value, api_key: se.value }) }), c = await _.json();
        if (!_.ok) throw Error(c.error || "保存失败");
        await Ne(), se.value = "", fe.value = !!c.configured, Q.value = !!c.has_key, ue.value = c.configured ? "已保存，可以使用内置助手" : "已保存；填写 API Key 后可启用";
      } catch (_) {
        ue.value = _.message;
      } finally {
        ge.value = !1;
      }
    }
    async function y() {
      if (window.confirm("停用内置助手并清除本地保存的 API Key？")) {
        ge.value = !0, ue.value = "";
        try {
          const _ = await fetch("/api/assistant/config", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ clear: !0 }) }), c = await _.json();
          if (!_.ok) throw Error(c.error || "停用失败");
          await Ne(), se.value = "", fe.value = !1, Q.value = !1, Ee.value = [], ne.value = "deepseek", le.value = Ce("deepseek"), ee.value = "", ue.value = "已停用并清除 Key";
        } catch (_) {
          ue.value = _.message;
        } finally {
          ge.value = !1;
        }
      }
    }
    async function $(_) {
      K.value ? await J(_ ? "compact" : "standard") : localStorage.compactDisplay = String(_), D.value = _;
    }
    async function h() {
      T.value = "", ue.value = "", se.value = "", Ee.value = [], await Ne(), A.value?.showModal(), A.value.scrollTop = 0;
      try {
        const _ = await fetch("/api/mcp-config");
        if (!_.ok) throw Error();
        L.value = JSON.stringify(await _.json(), null, 2);
      } catch {
        T.value = "配置读取失败，请查看 README";
      }
    }
    async function w() {
      try {
        await navigator.clipboard.writeText(L.value), T.value = "已复制";
      } catch {
        A.value?.querySelector("textarea")?.select(), T.value = "请按 Ctrl+C 复制";
      }
    }
    async function C() {
      const _ = !I.value;
      K.value ? await J(_ ? "hide" : "show") : localStorage.setItem("privateDisplay", String(_)), te(_);
    }
    return ml(async () => {
      try {
        if (Ne(), z)
          try {
            const p = await J("init");
            K.value = !0, R("sort").selectedIndex = Number(p.sort) || 0, D.value = !!p.compact, V.value = !!p.original, document.documentElement.classList.add("desktop"), te(p.private);
          } catch {
            te(localStorage.privateDisplay === "true");
          }
        else te(localStorage.privateDisplay === "true");
        const _ = (p) => p.target instanceof Element && !!p.target.closest(".drag");
        let c = null, f = !1;
        document.addEventListener("mousedown", (p) => {
          if (!(p.button !== 0 || !_(p))) {
            if (p.detail >= 2) {
              c = null, J("maximize");
              return;
            }
            c = { x: p.screenX, y: p.screenY }, f = !1;
          }
        }), document.addEventListener("mousemove", (p) => {
          !c || f || !(p.buttons & 1) || Math.abs(p.screenX - c.x) + Math.abs(p.screenY - c.y) < 4 || (f = !0, c = null, J("start_dragging"));
        });
        const k = () => {
          c = null, f = !1;
        };
        document.addEventListener("mouseup", k), window.addEventListener("blur", k), document.addEventListener("click", (p) => {
          const j = p.target.closest("[data-win]")?.dataset.win;
          j && J(j);
        }), await Dt(), await fp({
          page: o,
          firm: n,
          items: r,
          collection: u,
          empty: F,
          filters: g,
          attachWindow: U,
          viewer: s.value,
          shelf: () => t.value,
          saveSort: K.value ? (p) => J("sort:" + p) : null
        }), N.value = !0;
      } catch (_) {
        H.value = String(_);
      }
    }), (_, c) => (S(), M(de, null, [
      G(ef, {
        ref_key: "viewer",
        ref: s
      }, null, 512),
      G(ip, {
        ref_key: "assistant",
        ref: i,
        desktop: Y(z),
        count: u.value.length,
        onConfigure: h
      }, null, 8, ["desktop", "count"]),
      G(od, {
        ref_key: "importer",
        ref: l,
        desktop: Y(z)
      }, null, 8, ["desktop"]),
      I.value ? X("", !0) : (S(), xt(Uc, {
        key: 0,
        ref_key: "shelf",
        ref: t,
        native: K.value,
        command: J,
        items: r.value,
        original: V.value
      }, null, 8, ["native", "items", "original"])),
      K.value ? (S(), M("div", dp, [
        c[14] || (c[14] = a("div", { class: "drag" }, null, -1)),
        a("button", pp, [
          G(Y(zu))
        ]),
        a("button", hp, [
          G(Y(Bo))
        ]),
        a("button", vp, [
          G(Y(jt))
        ])
      ])) : X("", !0),
      a("nav", mp, [
        c[17] || (c[17] = a("a", {
          class: "brand",
          href: "#/",
          "aria-label": "GameVault 首页",
          title: "GameVault"
        }, [
          a("b", null, "GV")
        ], -1)),
        c[18] || (c[18] = a("span", {
          class: "navRule",
          "aria-hidden": "true"
        }, null, -1)),
        (S(), M(de, null, Ve(v, ([f, k, p]) => a("a", {
          key: f,
          href: "#/" + f,
          class: We({ active: x.value === f }),
          "aria-label": k,
          title: k
        }, [
          (S(), xt(sa(p))),
          a("span", null, B(k), 1)
        ], 10, gp)), 64)),
        a("button", {
          id: "assistant",
          "aria-label": "助手 / 任务终端",
          title: "助手 / 任务终端",
          onClick: c[0] || (c[0] = (f) => i.value?.open())
        }, [
          G(Y(Uo)),
          c[15] || (c[15] = a("span", null, "终端", -1))
        ]),
        a("button", {
          id: "settings",
          onClick: h,
          "aria-label": "设置",
          title: "设置"
        }, [
          G(Y(Qu)),
          c[16] || (c[16] = a("span", null, "设置", -1))
        ])
      ]),
      a("main", null, [
        a("header", null, [
          a("div", yp, [
            a("div", bp, [
              a("h1", null, B(o.value.title), 1),
              N.value ? (S(), M("span", _p, B(String(r.value.length).padStart(2, "0")), 1)) : X("", !0)
            ])
          ]),
          a("div", wp, [
            G(Y(Zu)),
            c[19] || (c[19] = a("input", {
              type: "search",
              id: "search",
              placeholder: "搜索收藏",
              "aria-label": "搜索"
            }, null, -1)),
            c[20] || (c[20] = a("kbd", null, "/", -1))
          ]),
          Ze(a("div", kp, [
            a("label", xp, [
              G(Y(Iu)),
              c[21] || (c[21] = a("select", {
                id: "sort",
                "aria-label": "排序"
              }, [
                a("option", null, "默认排序"),
                a("option", null, "评分最高"),
                a("option", null, "最新发售"),
                a("option", null, "名称"),
                a("option", null, "最近更新"),
                a("option", null, "体积最大")
              ], -1))
            ]),
            a("button", {
              id: "filter",
              title: "筛选",
              "aria-label": "筛选",
              class: We({ on: g.value.length })
            }, [
              G(Y(ec))
            ], 2),
            !I.value && r.value.length ? (S(), M("button", {
              key: 0,
              class: "shelfEntry",
              title: "全屏浏览",
              "aria-label": "全屏浏览",
              onClick: c[1] || (c[1] = (f) => t.value?.open())
            }, [
              G(Y(Hu)),
              c[22] || (c[22] = a("span", null, "全屏", -1))
            ])) : X("", !0),
            a("button", {
              class: "density",
              title: "紧凑排列",
              "aria-label": "紧凑排列",
              "aria-pressed": D.value,
              onClick: c[2] || (c[2] = (f) => $(!D.value))
            }, [
              G(Y(Bu))
            ], 8, Cp),
            a("button", Sp, [
              G(Y(Hs))
            ]),
            a("div", {
              id: "addMenu",
              popover: "",
              onClick: c[4] || (c[4] = (f) => f.currentTarget.hidePopover())
            }, [
              Y(z) ? (S(), M("button", {
                key: 0,
                id: "importGames",
                onClick: c[3] || (c[3] = (f) => l.value?.open())
              }, [
                G(Y(_l)),
                c[23] || (c[23] = ce("导入游戏…", -1))
              ])) : X("", !0),
              a("button", $p, [
                G(Y(Hs)),
                c[24] || (c[24] = ce("添加作品", -1))
              ]),
              a("button", Mp, [
                G(Y(Ju)),
                c[25] || (c[25] = ce("刷新收藏", -1))
              ])
            ])
          ], 512), [
            [nu, !o.value.list]
          ]),
          o.value.route === "groups" ? (S(), M("button", Ep, [
            G(Y(Hs))
          ])) : X("", !0)
        ]),
        n.value ? (S(), xt(Sc, {
          key: n.value.id,
          firm: n.value,
          title: o.value.title,
          background: I.value ? void 0 : r.value.find((f) => f.cover)?.cover
        }, null, 8, ["firm", "title", "background"])) : X("", !0),
        !o.value.list && g.value.length ? (S(), M("div", Tp, [
          (S(!0), M(de, null, Ve(g.value, (f) => (S(), M("button", {
            "data-index": f.index,
            key: f.index
          }, B(f.label) + " ×", 9, Ap))), 128)),
          c[26] || (c[26] = a("button", { "data-reset": "" }, "重置", -1))
        ])) : X("", !0),
        H.value ? (S(), M("p", Pp, B(H.value), 1)) : X("", !0),
        a("section", {
          id: "grid",
          class: We({ list: o.value.list, compact: D.value && !o.value.list })
        }, [
          o.value.list ? (S(!0), M(de, { key: 0 }, Ve(r.value, (f) => (S(), M("article", {
            key: f.id
          }, [
            a("a", {
              href: f.url
            }, [
              f.pictures?.length ? (S(), M("div", Op, [
                (S(!0), M(de, null, Ve(f.pictures, (k) => (S(), M("img", {
                  src: k,
                  loading: "lazy",
                  alt: ""
                }, null, 8, Rp))), 256))
              ])) : X("", !0),
              a("h2", null, B(f.title), 1),
              a("small", null, B(f.count) + " 部作品　" + B(f.roles), 1)
            ], 8, Lp),
            f.homepage ? (S(), M("a", {
              key: 0,
              href: f.homepage,
              target: "_blank",
              rel: "noreferrer",
              class: "gold"
            }, "官网 ↗", 8, Ip)) : X("", !0),
            o.value.route === "groups" ? (S(), M("div", {
              key: 1,
              class: "tools",
              "data-id": f.id
            }, [
              a("input", {
                type: "color",
                "aria-label": "换色",
                value: f.color
              }, null, 8, jp),
              c[27] || (c[27] = a("button", { "data-op": "rename" }, "重命名", -1)),
              c[28] || (c[28] = a("button", { "data-op": "delete" }, "删除", -1))
            ], 8, Dp)) : X("", !0)
          ]))), 128)) : (S(!0), M(de, { key: 1 }, Ve(r.value, (f, k) => (S(), M("a", {
            class: "game",
            key: f.id,
            href: f.url,
            title: I.value ? void 0 : V.value && f.original || f.title
          }, [
            a("div", Np, [
              f.cover ? (S(), M(de, { key: 0 }, [
                a("div", Vp, [
                  a("img", {
                    src: f.cover,
                    alt: "",
                    loading: "lazy"
                  }, null, 8, Hp)
                ]),
                a("img", {
                  src: f.cover,
                  alt: "",
                  loading: "lazy",
                  decoding: "async"
                }, null, 8, Bp)
              ], 64)) : (S(), M("div", Up, B(f.title), 1)),
              I.value ? (S(), xt(Y(ci), {
                key: 2,
                class: "veil"
              })) : X("", !0)
            ]),
            a("div", qp, [
              a("strong", null, B(I.value ? "藏品 " + String(k + 1).padStart(2, "0") : V.value && f.original || f.title), 1),
              a("small", null, B(String(k + 1).padStart(2, "0")), 1)
            ]),
            I.value ? X("", !0) : (S(), M("span", Kp, B(f.dev), 1))
          ], 8, Fp))), 128)),
          N.value && !r.value.length ? (S(), M("article", Wp, [
            G(Y(fi)),
            a("h2", null, B(F.value ? "收藏第一部作品" : o.value.route === "groups" ? "还没有分组" : "没有匹配的内容"), 1),
            F.value && !o.value.list ? (S(), M(de, { key: 0 }, [
              c[29] || (c[29] = a("p", null, "从本地游戏目录导入，或手动添加作品。", -1)),
              Y(z) ? (S(), M("button", {
                key: 0,
                class: "accent",
                onClick: c[5] || (c[5] = (f) => l.value?.open())
              }, "导入游戏")) : X("", !0),
              a("button", {
                class: We({ accent: !Y(z) }),
                onClick: c[6] || (c[6] = (f) => R("addCard").click())
              }, "添加作品", 2)
            ], 64)) : o.value.route === "groups" ? (S(), M("button", zp, "新建分组")) : (S(), M("button", Gp, "清空搜索和筛选"))
          ])) : X("", !0)
        ], 2)
      ]),
      a("dialog", {
        ref_key: "settings",
        ref: A,
        class: "prefs"
      }, [
        a("div", Jp, [
          c[30] || (c[30] = a("h2", null, "设置", -1)),
          a("button", {
            type: "button",
            onClick: c[7] || (c[7] = (f) => A.value?.close()),
            "aria-label": "关闭设置"
          }, [
            G(Y(jt))
          ])
        ]),
        a("section", null, [
          a("button", {
            role: "switch",
            "aria-checked": V.value,
            onClick: O
          }, [
            G(Y(Uu)),
            c[31] || (c[31] = ce("优先显示原名", -1)),
            c[32] || (c[32] = a("i", null, null, -1))
          ], 8, Yp),
          c[35] || (c[35] = a("p", null, "收藏墙缺少原名时显示收藏标题。", -1)),
          a("button", {
            id: "privacy",
            role: "switch",
            "aria-checked": I.value,
            onClick: C
          }, [
            G(Y(ci)),
            c[33] || (c[33] = ce("隐蔽模式", -1)),
            c[34] || (c[34] = a("i", null, null, -1))
          ], 8, Xp),
          c[36] || (c[36] = a("p", null, "隐藏收藏墙的封面和标题，详情仍可查看。", -1))
        ]),
        a("details", Zp, [
          c[48] || (c[48] = a("summary", null, "内置 AI 助手（可选）", -1)),
          a("form", {
            class: "aiConfig",
            onSubmit: Fe(d, ["prevent"])
          }, [
            c[46] || (c[46] = a("p", null, "选择服务商并填入自己的 API Key，模型可以自动读取。DeepSeek、OpenAI 或其他 OpenAI 兼容接口都可以；作品资料和本地路径会发送给你选择的模型。", -1)),
            a("label", null, [
              c[37] || (c[37] = ce("服务商", -1)),
              Ze(a("select", {
                "onUpdate:modelValue": c[8] || (c[8] = (f) => ne.value = f),
                onChange: ke
              }, [
                (S(), M(de, null, Ve(ae, (f) => a("option", {
                  key: f.id,
                  value: f.id
                }, B(f.label), 9, Qp)), 64))
              ], 544), [
                [wu, ne.value]
              ])
            ]),
            a("label", null, [
              c[38] || (c[38] = ce("接口地址", -1)),
              Ze(a("input", {
                "onUpdate:modelValue": c[9] || (c[9] = (f) => le.value = f),
                type: "url",
                maxlength: "2048",
                placeholder: ne.value === "custom" ? "https://your-provider.example/v1" : "默认接口地址"
              }, null, 8, eh), [
                [ut, le.value]
              ])
            ]),
            a("label", null, [
              c[39] || (c[39] = ce("API Key", -1)),
              Ze(a("input", {
                "onUpdate:modelValue": c[10] || (c[10] = (f) => se.value = f),
                type: "password",
                autocomplete: "new-password",
                maxlength: "512",
                placeholder: Q.value ? "已保存（留空保持不变）" : "输入自己的 API Key"
              }, null, 8, th), [
                [ut, se.value]
              ])
            ]),
            a("label", null, [
              c[40] || (c[40] = ce("模型 ", -1)),
              a("div", nh, [
                Ze(a("input", {
                  "onUpdate:modelValue": c[11] || (c[11] = (f) => ee.value = f),
                  list: "aiModelOptions",
                  required: "",
                  maxlength: "200",
                  placeholder: "可手动输入，或点右侧读取模型列表"
                }, null, 512), [
                  [ut, ee.value]
                ]),
                a("datalist", sh, [
                  (S(!0), M(de, null, Ve(Ee.value, (f) => (S(), M("option", {
                    key: f.id,
                    value: f.id
                  }, B(f.name || f.id), 9, lh))), 128))
                ]),
                a("button", {
                  type: "button",
                  disabled: Ie.value || ge.value,
                  onClick: Pe
                }, B(Ie.value ? "读取中…" : "读取模型"), 9, ih)
              ])
            ]),
            Ee.value.length ? (S(), M("small", oh, "已读取 " + B(Ee.value.length) + " 个模型，可从列表选择；不需要手动加服务商前缀。", 1)) : X("", !0),
            a("details", rh, [
              c[43] || (c[43] = a("summary", null, "外部 MCP 工具", -1)),
              c[44] || (c[44] = a("p", null, "仅连接受信任的 Streamable HTTP 服务。助手可读取已选工具的说明，调用前会展示参数并请求确认。外部操作无法撤销。", -1)),
              a("label", null, [
                c[41] || (c[41] = ce("服务地址", -1)),
                Ze(a("input", {
                  type: "url",
                  "onUpdate:modelValue": c[12] || (c[12] = (f) => oe.value.mcp_url = f),
                  placeholder: "http://127.0.0.1:8000/mcp"
                }, null, 512), [
                  [
                    ut,
                    oe.value.mcp_url,
                    void 0,
                    { trim: !0 }
                  ]
                ])
              ]),
              a("label", null, [
                c[42] || (c[42] = ce("允许的工具", -1)),
                Ze(a("input", {
                  "onUpdate:modelValue": c[13] || (c[13] = (f) => oe.value.mcp_tools = f),
                  placeholder: "以逗号分隔工具名"
                }, null, 512), [
                  [
                    ut,
                    oe.value.mcp_tools,
                    void 0,
                    { trim: !0 }
                  ]
                ])
              ]),
              c[45] || (c[45] = a("small", null, "地址和工具名都清空后保存即可停用。", -1))
            ]),
            c[47] || (c[47] = a("small", null, "Key 只保存在本目录的 ai.private.json，不回显、不进入日志或发布包。", -1)),
            a("div", ah, [
              a("button", {
                class: "accent",
                type: "submit",
                disabled: ge.value || me.value
              }, "保存配置", 8, uh),
              a("button", {
                type: "button",
                disabled: ge.value || me.value || !ee.value.trim(),
                onClick: m
              }, B(me.value ? "测试中…" : "测试连接"), 9, ch),
              Q.value ? (S(), M("button", {
                key: 0,
                type: "button",
                disabled: ge.value,
                onClick: y
              }, "停用并清除 Key", 8, fh)) : X("", !0)
            ]),
            a("small", dh, B(ue.value), 1)
          ], 32)
        ]),
        a("details", ph, [
          c[57] || (c[57] = a("summary", null, "使用帮助 · GameVault 1.0", -1)),
          a("section", null, [
            c[52] || (c[52] = Ra("<h3>导入游戏</h3><p>点击收藏页右上角的 ＋ 选择「导入游戏…」。可以批量识别游戏库根目录下的文件夹，识别完成后逐个确认并补充标题、简介和封面；也可以直接选择单个游戏文件夹或 <code>.exe</code> 主程序。导入只读取游戏目录，不会写入或移动游戏文件。</p><p>列表里没有出现的游戏，可以用「添加作品」手动收藏；已有作品可在详情页「关联目录」绑定本地副本。</p><h3>浏览与快捷键</h3><ul><li><kbd>/</kbd> 搜索，<kbd>Esc</kbd> 清空搜索或关闭当前窗口。</li><li>详情页用 <kbd>←</kbd> <kbd>→</kbd> 切换画廊截图。</li><li>全屏浏览中用方向键、滚轮或拖拽切换作品，<kbd>H</kbd> 隐藏界面，<kbd>M</kbd> 静音，<kbd>Esc</kbd> 返回收藏。</li></ul><h3>使用 AI 整理收藏</h3><p>左侧“终端”始终可见。未配置时可在终端里打开模型设置；填写 LiteLLM 模型 ID 与自己的 API Key 后，可用自然语言或 / 命令导入作品、补资料、整理分组和报告缺口。支持目录／EXE 作用域、多轮会话、停止、重试和任务撤销。助手可运行 PowerShell 和 Python。游戏目录只读是助手规则，系统不强制隔离。</p><p>也可以通过 MCP 把收藏交给外部 Agent。内置助手和 DSH 插件使用同一套受限写入能力，不自动公开私人资料。</p>", 8)),
            a("div", hh, [
              a("button", {
                disabled: !L.value,
                onClick: w
              }, "复制 MCP 配置", 8, vh),
              a("small", mh, B(T.value), 1)
            ]),
            a("details", null, [
              c[49] || (c[49] = a("summary", null, "如何连接", -1)),
              c[50] || (c[50] = a("p", null, [
                ce("安装 Python 3.11 或更新版本，在 GameVault 目录运行 "),
                a("code", null, "python -m pip install -r requirements.txt"),
                ce("。把下面的配置合并到支持 stdio 的 MCP 客户端，必要时将 python 换成解释器绝对路径。完整字段与工具约定见目录中的 AGENT.md。")
              ], -1)),
              a("textarea", {
                readonly: "",
                "aria-label": "MCP 配置",
                value: L.value,
                rows: "7"
              }, null, 8, gh),
              c[51] || (c[51] = a("p", null, "只连接可信客户端。Agent 能读取和修改名片，资料可能发送给你选择的模型。", -1))
            ]),
            c[53] || (c[53] = a("h3", null, "备份与迁移", -1)),
            c[54] || (c[54] = a("p", null, "关闭应用和 Agent 后，复制整个 GameVault 文件夹即可保留名片、封面和分组。游戏本体和存档不在这里，需要单独备份。", -1)),
            c[55] || (c[55] = a("h3", null, "常见问题", -1)),
            c[56] || (c[56] = a("ul", null, [
              a("li", null, "导入后没有「启动游戏」按钮：没有识别到主程序。可以重新用 exe 导入，或在详情页「关联目录」里指定。"),
              a("li", null, "游戏提示目录不可用：检查游戏是否被移动，或重新关联本地目录。"),
              a("li", null, "标题、简介或封面缺失：在详情页「编辑资料」补充，或交给 Agent 用 MCP 查询后补全。")
            ], -1))
          ])
        ])
      ], 512)
    ], 64));
  }
});
Eu(yh).mount("#app");
